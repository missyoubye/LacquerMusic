[English](README.en.md) | **中文**

# LacquerMusic · 漆木唱盘

LacquerMusic（漆木唱盘）是一个**本地优先**的桌面音乐播放器，界面是一台拟物黑胶唱机：胡桃木机壳、黄铜嵌线、刻纹旋钮、直臂圆盘唱头、点阵显示屏和扇形歌词视图。技术栈是 Tauri v2、一个轻量 Rust 音频引擎，以及零构建步骤的 HTML / CSS / ES Module 前端。界面以中文为主，内置中英切换。

本项目基于开源项目 [Stefaniio/StefMusic](https://github.com/Stefaniio/StefMusic) 修改而来，是它的个人改进版，现已整机重做视觉并按新名字独立维护。上游那台唱机、那套播放器骨架、那些交互细节都出自原作者与上游贡献者之手，谨在此致谢。上游采用 MIT 许可，版权归原作者所有。

**本仓库不提供任何二进制下载**——没有安装包、绿色版或 Release 附件，唯一发布形式是源码。想在本地使用，请按《从源码构建》一节自行编译。

<p align="center">
  <img src="app-icon.png" alt="LacquerMusic 应用图标" width="200">
</p>

## 应用图标

图标为本项目重制：深胡桃木机壳、黄铜唱片外环与黄铜中心标签、黑色直臂配圆盘唱头，右上角是黄铜配重。主图 1024×1024、背景透明、主体铺满画布。生成脚本见 `tools/gen-icons.py`。

| 256 px | 128 px | 32 px |
|:---:|:---:|:---:|
| ![256](src-tauri/icons/128x128@2x.png) | ![128](src-tauri/icons/128x128.png) | ![32](src-tauri/icons/32x32.png) |

各尺寸独立渲染，小尺寸主动简化细节；Windows 使用 `src-tauri/icons/icon.ico` 的 7 帧（16 / 24 / 32 / 48 / 64 / 128 / 256）。

## 三套皮肤

默认是**深胡桃**，另有石墨与拉丝铝。三套皮肤共用同一套控件几何，只换机壳材质、金属色与文字对比：唱盘、频闪点环、唱臂、旋钮、开关、传输键、推子全部按材质重新调过明暗。

| 深胡桃（默认） | 石墨 | 拉丝铝 |
|:---:|:---:|:---:|
| ![深胡桃](docs/screenshots/theme-walnut.jpg) | ![石墨](docs/screenshots/theme-dark.jpg) | ![拉丝铝](docs/screenshots/theme-silver.jpg) |

## 界面预览

| 抽屉（专辑归置） | 播放列表 |
|:---:|:---:|
| ![抽屉](docs/screenshots/cabinet.jpg) | ![播放列表](docs/screenshots/list.jpg) |

| 设置 | 关于 |
|:---:|:---:|
| ![设置](docs/screenshots/settings.jpg) | ![关于](docs/screenshots/about.jpg) |

![全屏](docs/screenshots/fullscreen.jpg)

## 本分支相对上游的改动

### 0.3.0：整机重做

- **机壳与材质**：三套材质底纹（深胡桃 / 石墨 / 拉丝铝），机壳四周压黄铜嵌线；右侧控制区做成独立深色子面板，与机壳之间留一道黄铜细缝。
- **唱盘与唱片**：盘体加厚、外沿改黄铜细环 + 一圈方点频闪环；唱片纹路重新叠了高光与暗部，中心标签覆一层极淡黄铜釉，让封面取色始终落进暖调。
- **唱臂**：直臂改黑碳管 + 暖高光，轴座是大圆盘配黄铜轴承，配重改滚花黄铜柱；**唱头改成圆盘形**（黑胶盘 + 黄铜内圈 + 黄铜触点），不再是长条头壳。
- **控件**：旋钮改黄铜滚花柱体、顶面车纹、一根黑色指示条；开关改横排药丸槽 + 黄铜圆帽（帽上一道指示刻线）；传输键改 squircle、内嵌黄铜细边；推子改黄铜手柄 + 深槽轨道；进度槽两端收铜口。
- **布局重排**：字标、点阵屏、全屏 / 均衡器小键、旋钮与档位灯、三只开关、传输键、推子、进度条、喜欢、队列全部重新定位，不再是上游那套坐标。
- **点阵屏**：加宽、改深铜压边与玻璃反光，标题 13px 走马灯、时间行独立。
- **抽屉**：界面文案从「柜子」改称「抽屉」，隔层、拖拽、整理模式与续播逻辑保持不变；封套加了硬纸壳边框与黄铜嵌边。
- **设置页**：重新分组为外观 / 曲库 / 播放 / 歌词 / 说明，条目改成双列卡片、下拉与按钮满宽，文案重写并与新皮肤、抽屉、播放范围对齐。
- **全屏**：改黄铜画框 + 内嵌细线，四角弧度与机壳一致。
- **品牌**：软件名改为 LacquerMusic，界面字标为衬线大写 `LACQUER` / `MUSIC` 两行；**名字固定在界面上**，双击改名的入口已移除。关于页只保留本仓库一个地址。
- **移除象牙白皮肤**：只保留深胡桃 / 石墨 / 拉丝铝三套，旧存档里的白皮肤自动回落到深胡桃。
- **关于页赞赏位**：可以放作者自己的收款码（`app/assets/support/reward.png`），缺图时整块隐藏。

### 0.2.0 及更早

- **歌词修复**：逐字歌词的行内时间标签曾被当成正文渲染到界面；现在解析阶段统一剥离，并把逐字行合并为整句，`[mm:ss.xxx]` 与 `[mm:ss:xx]` 两种写法都兼容。
- **Windows 系统媒体控制**：接入 SMTC，系统音量弹窗、任务栏缩略图播放条与键盘媒体键都能控制播放，并显示标题、艺人、专辑、封面与进度。
- **播放时自动补全封面**：曲目缺封面时按当前歌词源抓取并缓存，**已有内嵌封面不会被覆盖**。
- **按专辑播放**：曲库按专辑聚拢，专辑内按碟号与音轨号排序；「下一张 / 循环本专辑 / 播完停」三档生效。
- **抽屉内顺序续播**：设置里可选「专辑播放范围」——本抽屉循环、跨抽屉顺序，或全库顺序；空专辑（如还没收藏歌曲的「我的喜欢」）自动跳过。
- **单曲 / 列表循环可选**：银色开关只管「循环开 / 关」；左边的循环箭头可点，在单曲循环与列表循环之间切换，单曲时带 `1` 角标。循环方式与列表界面的 U / C / P 共用同一状态。
- **媒体控制不再落盘日志**：早期版本会写 `smtc.log` 诊断文件，现已移除。

## 功能特性

- 转盘式播放：黑胶配色、唱臂、点阵显示屏与扇形歌词视图。
- 本地曲库扫描，支持多个音乐文件夹。
- 抽屉视图：拖拽整理、排序、重命名、删除、多选与专门的整理模式。
- 播放列表视图：键盘导航、专辑封面、模糊专辑背景、字母索引轨。
- 全局搜索：跨抽屉检索曲目，支持键盘导航。
- 收藏、播放统计、上次播放状态持久化，以及用户数据导入导出。
- 内置皮肤：深胡桃（默认）、石墨、拉丝铝。
- 中文 / 英文界面切换。
- 可选的在线歌词，来源为 LRCLIB、lyrics.ovh 与 vkeys。
- 可选的 GPU 加速开关：核显上 GPU 合成会占用可观的共享内存，关闭可降低占用。
- 窗口尺寸记忆，系统托盘最小化。

## 支持的音频格式

曲库扫描识别这些扩展名：

```text
mp3  flac  wav  ogg  m4a  aac  opus
```

实际解码支持要窄一些：

| 格式 | 状态 |
|---|---|
| MP3 | 支持 |
| FLAC | 支持 |
| WAV / PCM / ADPCM | 常见文件支持 |
| OGG Vorbis | 支持 |
| AAC（ADTS `.aac`） | 支持 |
| M4A | 仅扫描，MP4 demuxer 当前未启用 |
| Opus | 仅扫描，未内置 Opus 解码器 |

WAV / OGG 容器里的少见编码可能放不出来。文件出现在曲库里却无法播放，属于已知限制，不是界面故障。

## 从源码构建

### 前置条件

- Windows 10/11
- Rust stable，MSVC 工具链
- Visual Studio Build Tools / C++ 工作负载
- Node.js 18+ 与 pnpm
- WebView2 运行时

### 浏览器预览

```bash
node serve.mjs --port 4310
```

打开 `http://127.0.0.1:4310`。加 `?nofx` 关闭动画，加 `?skin=walnut|dark|silver` 预览皮肤。

### 桌面端开发

```bash
pnpm dlx @tauri-apps/cli@2 dev
```

### Windows 安装包

```bash
pnpm dlx @tauri-apps/cli@2 build --bundles nsis
```

输出在 `src-tauri/target/release/bundle/nsis/`。NSIS 使用 `installMode: "perMachine"`，安装需要管理员授权（UAC）。

### macOS 构建

需在 Mac 或 macOS 的 GitHub Actions 运行器上进行，产出 Intel + Apple Silicon 通用 DMG：

```bash
npx --yes @tauri-apps/cli@2 build --bundles dmg --target universal-apple-darwin
```

仓库内含 macOS 构建工作流（`.github/workflows/macos.yml`），可从 Actions 页手动触发，并把 `.dmg` 作为 artifact 上传。

### Linux 构建

先安装 WebKitGTK、libappindicator、librsvg、patchelf 与 ALSA 开发包，然后：

```bash
npx --yes @tauri-apps/cli@2 build --bundles deb,appimage
```

Linux 打包的验证程度低于 Windows 与 macOS。自行构建的产物**默认没有代码签名**，Windows 首次运行可能弹出 SmartScreen 提示。

## 数据存放位置

安装目录对普通用户只读时，运行时数据存放在：

```text
%LOCALAPPDATA%\StefMusic
```

macOS 为 `~/Library/Application Support/StefMusic`，Linux 为 `$XDG_DATA_HOME/StefMusic` 或 `~/.local/share/StefMusic`。目录名沿用上游的 `StefMusic`，是为了升级后不丢原有收藏、统计与偏好。

## 隐私

LacquerMusic 没有任何遥测，也不会把音乐文件上传到任何地方。默认情况下，曲库路径、收藏、统计和偏好都留在你自己的电脑上。可选的在线歌词会把当前曲目的标题与艺人发送给你选择的歌词服务商，细节见 [PRIVACY.md](PRIVACY.md)。

## 已知限制

- M4A 的解复用与 Opus 解码尚未完成，相关文件会被扫描到曲库里但可能放不出声。
- Linux 支持未经验证，仓库目前也不发布经过测试的 Linux 构建。
- 系统托盘最小化在 Windows 11 上仍是实验特性：新托盘图标可能进入任务栏隐藏图标区（`^`）。
- 单窗口 Tauri 应用，`main.js` 体量偏大，欢迎继续重构。
- 当前版本 `0.3.0`，不是稳定的 1.x 发布。

## 致谢

- 上游项目 [Stefaniio/StefMusic](https://github.com/Stefaniio/StefMusic) 及其作者与贡献者，本项目的一切基础都来自他们。
- Tauri、Symphonia、rodio、lofty、image、rfd 以及 Rust 生态。
- 演示音频与封面由 `tools/` 下的脚本生成。

## 许可

MIT，见 [LICENSE](LICENSE)。本项目保留上游的原始版权声明。第三方依赖声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
