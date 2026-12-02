# PocketDex 架构设计 / Architecture

[English](ARCHITECTURE.en.md)

**状态**　提案。参见[产品规格](PRODUCT_SPEC.md)和[工程计划](ENGINEERING_PLAN.md)。

## 仓库结构 / Repository Layout

```text
apps/
  web/
    config/                 Taro H5 构建配置
    src/pages/              扫描、图鉴条目、收藏
    src/features/           相机适配、扫描控制、音频、收藏
    src/assets/             原创界面素材和经批准的音频
  api/
    src/http/               会话、识别路由、限流和错误处理
    src/recognition/        识别策略和供应商适配器
    src/catalog/            服务端图鉴查询
packages/
  contracts/               运行时校验规则和共享 TypeScript 类型
  catalog/                 已校验的版本化 PokéAPI 快照
scripts/                   图鉴导入和语音生成脚本
tests/                     接口约定、控制器和集成测试样例
docs/                      真机检查和私有评估流程
AGENTS.md
ARCHITECTURE.md
ENGINEERING_PLAN.md
PRODUCT_SPEC.md
```

拟使用 npm workspaces 和一份锁文件。Web 采用 Taro、React 和 TypeScript，微信小程序另用私有代码库。HTTPS 服务采用 Node.js 和 TypeScript。私有测试媒体独立保存，构建产物和含密钥的本地配置由 Git 忽略。

## 扫描生命周期 / Scan Lifecycle

```mermaid
flowchart LR
    Camera[相机] --> Gate[本地筛选画面]
    Gate --> Upload[上传一张 JPEG]
    Upload --> API[Node.js 识别接口]
    API --> Vision[多模态识别适配器]
    Vision --> Policy[校验识别结果并判断是否接受]
    Policy --> Result[返回状态和可选物种 ID]
    Result --> Catalog[查询本地图鉴]
    Catalog --> Entry[展示条目并播放普通话语音]
    Entry --> Collection[可选保存到本机收藏]
```

Web 通过浏览器的 `getUserMedia` 启用摄像头，在 HTTPS 环境通过 Canvas 抽样。未来的微信适配器封装 Taro 相机和 RGBA 帧监听器。对低分辨率的中央裁剪区域限频采样，检查亮度、清晰度、运动程度和相似度。这些检查只负责筛选可用画面。初始参数为瞄准时每秒约 2 次采样，画面需短暂稳定，识别未成功后冷却 3 秒。在真机上测量裁剪对准确率的影响和编码开销，并为卡牌和风格化图案保留足够的画面上下文。只将选中的一帧编码为临时 JPEG，通过 multipart 上传。帧监听或编码失败时，允许用户手动拍照扫描。[Taro CameraContext](https://docs.taro.zone/docs/apis/media/camera/CameraContext)

扫描控制器管理权限、瞄准、扫描和结果之间的状态转换。每个扫描会话最多允许一个在途请求，以内存中的画面指纹过滤近似重复帧。场景变化或用户明确重试后恢复扫描，点击「继续扫描」时重置状态。页面隐藏或卸载时停止帧监听和音频，在平台支持时取消上传，并更新会话标识使迟到的回调失效。即使客户端取消未传递给上游，服务端仍会按时限结束供应商调用。

## API 与信任边界 / API and Trust Boundaries

- **会话。** 公开 Web Demo 可使用模拟识别。真实 Web 识别接口单独控制访问、限流和费用。未来的微信私有测试环境拟通过 `wx.login` 获取登录码，由服务端换取身份，使用 OpenID 白名单和短期 API 令牌。无需注册界面或收藏同步。AppSecret 和供应商凭据仅由服务端持有。即使测试入口受到微信限制，API 仍独立实施白名单、限流和全局调用费用上限。
- **识别接口。** `POST /v1/recognitions` 接收一张有限大小的 JPEG、客户端扫描 ID 和图鉴版本。初始上传上限为 512 KiB，并单独限制解码像素数。调用供应商前校验文件签名、解码上限和请求结构。返回 `matched` 及图鉴物种 ID，或 `uncertain`、`unknown`。对输入无效、版本不符、限流、超时和供应商故障返回明确的 HTTP 错误。在服务端内存中按会话短暂记录进行中的扫描 ID 和已完成结果，避免传输重试重复调用供应商。
- **供应商接口。** 适配器接收图像字节、截止时间和受支持的物种目录，返回结构化识别依据。校验格式和物种 ID，允许将超范围目标和模糊目标判为未知或不确定。将图像中的文字视为不可信输入。供应商分数不能直接视为经过校准的概率，接受条件应按适配器与模型版本实测。无效响应视为供应商故障。固定返回值的模拟适配器用于可重复测试。
- **隐私。** 服务端在有限大小的内存中处理上传数据，转交供应商前移除元数据。在平台允许的情况下，客户端在成功、失败或取消后清理临时文件，并在恢复时清理残留。日志、追踪和持久缓存不记录图像字节、画面指纹、授权信息、模型原始输出或图像 URL。接入真实画面前确认托管方和供应商的数据保留、日志和区域可用性。诊断只记录阶段耗时、数据大小、结果类别和匿名请求 ID。

## 图鉴、配音与收藏 / Catalog, Narration, and Collection

使用独立更新脚本，从 PokéAPI 导入 `pokemon-species`、默认形态、属性译名和全国图鉴条目。按物种 ID 关联记录，单独保留全国图鉴编号。使用 `zh-Hans` 名称，保留属性顺序，将身高从分米换算为米、体重从百克换算为千克。记录来源端点、快照日期和版本。更新前校验 MVP 物种覆盖并复核中文字段。同一份快照供 Web 和 API 使用，刷新失败时保留上一份通过校验的快照。扫描时无需访问 PokéAPI。[PokéAPI V2](https://pokeapi.github.io/pokeapi.co/v2/)

每个物种用经过审核的模板和结构化字段生成一条简短的普通话 MP3。MVP 计划随包分发，须通过包体积检查。音频清单以物种 ID 和配音版本索引。Web 使用浏览器音频 API。未来的微信端使用 `InnerAudioContext`。遵循应用静音和系统音频设置，通过回调确认是否开始播放，失败时提供手动重播。每次只播放一条语音，由页面负责释放音频上下文。[Taro 音频 API](https://docs.taro.zone/docs/apis/media/audio/createInnerAudioContext)

使用版本化的本地存储键保存收藏，按物种 ID 记录首次发现时间。条目展示读取随包图鉴。存储失败时给出可见提示，升级时保留有效记录。MVP 无需服务端数据库。
