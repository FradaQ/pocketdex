# 口袋图鉴

> **简体中文** · **[Read in English →](docs/en/README.md)**

**打开就是一台红色手持图鉴。**

口袋图鉴是一个中文优先的学习项目。用手机对准玩具、卡牌或插画上的宝可梦，小屏从取景器切换为彩色图鉴，显示识别结果并播放普通话简介。首次识别会点亮对应条目，收藏则用来标记喜欢的宝可梦。

![口袋图鉴的像素图标、红白球、取景框和绿色发现徽章](docs/design/pocketdex-icons-and-motifs-pixel-v5.png)

## 品牌设计

| 元素 | 口袋图鉴的设计 |
| --- | --- |
| **机身与小屏** | 红色铺满手机屏幕，米白屏框嵌在机身里，绿色主键负责扫描。小屏在待机、取景和结果之间切换。 |
| **图标与装饰** | 红白像素球是图鉴的装饰标记。四角取景框和扫线对应识别过程。首次发现用绿色圆徽章和小像素勾反馈。 |
| **中英文像素字体** | 中文使用 Fusion Pixel，英文和图鉴编号使用 Silkscreen。卡片、按钮和设备屏显使用像素字，注释与长文使用常规字体。 |
| **配色** | 图鉴红 `#E11734`、米白 `#F2E6D4`、扫描绿 `#256039` 和镜头蓝 `#148ACC`。色板包含状态色和界面面积的建议比例。 |

![口袋图鉴的中英文像素字体样张](docs/design/mock-typography-pixel.png)

[设计系统展示页](docs/design/components-preview.html) · [直达像素图标库](docs/design/components-preview.html#icon-library) · [完整设计规范](docs/zh-CN/design-system.md)

在本地打开 `docs/design/components-preview.html` 可试按扫描和收藏、测试输入状态，并查看对齐和间距。网页预览依赖同目录下的 `fonts/`，克隆仓库后可离线查看。预览使用示例数据。

## 产品与工程

此公开仓库用于手机网页版、演示和项目文档。微信小程序将使用单独的私有代码库，两端计划沿用相同的设计、流程和图鉴数据定义。首版范围为 10 种宝可梦，后续计划扩展到关都地区的 151 种。

| 文档 | 内容 |
| --- | --- |
| [产品规格](docs/zh-CN/product-spec.md) | 首版范围、扫描体验、界面与验收 |
| [架构设计](docs/zh-CN/architecture.md) | 技术边界、数据、音频和隐私 |
| [工程计划](docs/zh-CN/engineering-plan.md) | 平台依赖、里程碑与真机验证 |
| [仓库协作指引](AGENTS.md) | 开发约定、文档语言与验证要求 |

当前提供设计系统、交互组件预览和手机网页扫描演示。真实识别、普通话朗读与微信端仍在规划中。欢迎通过[问题反馈](https://github.com/FradaQ/pocketdex/issues)提出建议，也可以提交合并请求，改进设计、文档或网页版。

## 运行扫描演示

[打开手机网页演示](https://pocketdex-scan-demo.frada-qin.chatgpt.site)。

需要 Node.js 22 或更新版本。在项目根目录执行：

```bash
npm ci
npm run typecheck
npm run build
npm run preview
```

使用终端显示的预览地址。默认本机地址为 `http://127.0.0.1:4173`。从「模拟目标」选择一种宝可梦，按「扫描」，再按「模拟扫描」。首次结果会点亮本机发现记录。相机预览为可选功能，画面只留在浏览器内。手机跨设备测试请使用受信任的 HTTPS 地址。

另开终端运行 `npm run api`，可访问 `http://127.0.0.1:8787/health` 检查 Node.js 服务状态。
