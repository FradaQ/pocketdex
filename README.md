# 口袋图鉴 · PocketDex

> **简体中文** · **[Read in English →](docs/en/README.md)**

**打开就是一台红色手持图鉴。**

PocketDex 是一个中文优先的私人学习项目。用手机对准玩具、卡牌或插画上的宝可梦，小屏从取景器切换为彩色图鉴，显示识别结果并播放普通话简介。首次识别会点亮对应条目，收藏则用来标记喜欢的宝可梦。

![PocketDex 的像素图标、红白球、取景框和绿色发现徽章](docs/design/pocketdex-icons-and-motifs-pixel-v4.png)

## 品牌设计 / Brand & Design

| 元素 | PocketDex 的设计 |
| --- | --- |
| **机身与小屏** | 红色铺满手机屏幕，米白屏框嵌在机身里，绿色主键负责扫描。小屏在待机、取景和结果之间切换。 |
| **图标与装饰** | 红白像素球是图鉴的装饰标记。四角取景框和扫线对应识别过程。首次发现用绿色圆徽章和小像素勾反馈。 |
| **中英文像素字体** | 中文使用 Fusion Pixel，英文和图鉴编号使用 Silkscreen。卡片、按钮和设备屏显使用像素字，注释与长文使用常规字体。 |
| **配色** | 图鉴红 `#E11734`、米白 `#F2E6D4`、扫描绿 `#256039` 和镜头蓝 `#148ACC`。色板包含状态色和界面面积的建议比例。 |

![PocketDex 的中英文像素字体样张](docs/design/mock-typography-pixel.png)

[完整品牌与设计规范](docs/zh-CN/design-system.md) · [查看色板和配色比例](docs/design/pocketdex-color-palette-pixel.png) · [下载组件预览 HTML](docs/design/components-preview.html)

在本地打开 `docs/design/components-preview.html` 可试按扫描和收藏、测试输入状态，并查看对齐和间距。网页预览依赖同目录下的 `fonts/`，克隆仓库后可离线查看。预览使用示例数据。

## 产品与工程 / Product & Engineering

此公开仓库用于手机网页版（H5）、Demo 和项目文档。微信小程序将使用单独的私有代码库，两端计划沿用相同的设计、流程和图鉴数据定义。首版范围为 10 种宝可梦，后续计划扩展到关都地区的 151 种。

| 文档 | 内容 |
| --- | --- |
| [产品规格 / Product Specification](docs/zh-CN/product-spec.md) | 首版范围、扫描体验、界面与验收 |
| [架构设计 / Architecture](docs/zh-CN/architecture.md) | 技术边界、数据、音频和隐私 |
| [工程计划 / Engineering Plan](docs/zh-CN/engineering-plan.md) | 平台依赖、里程碑与真机验证 |
| [仓库协作指引 / Repository Guidelines](AGENTS.md) | 开发约定、文档语言与验证要求 |

当前阶段已完成设计系统和交互预览。相机识别、普通话朗读与微信端仍在规划中。欢迎通过 [Issue](https://github.com/FradaQ/pocketdex/issues) 反馈或通过 Pull Request 提交设计、文档和 Web 改进。
