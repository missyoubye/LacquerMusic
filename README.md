<div align="center">

# LacquerMusic · 漆音

**一台真的能放歌的黑胶唱机。**
底层架构与界面材质逐层新绘，没有一处是贴图拼出来的。

`Tauri 2` · `零构建 · ES Module` · `Windows / macOS / Linux` · `12 首内置曲目` · `MIT`

[![简体中文](https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-%E5%BD%93%E5%89%8D-b98d4a?style=for-the-badge&labelColor=2b1d12)](README.md)
[![English](https://img.shields.io/badge/English-README-b98d4a?style=for-the-badge&labelColor=2b1d12)](README.en.md)

</div>

---

## 这是什么 · WHAT IT IS

LacquerMusic 是一个本地优先的桌面音乐播放器，机壳做成一台拟物黑胶唱机：胡桃木面板、黄铜嵌线、刻纹旋钮、直臂配圆盘唱头；唱片会真的转起来，歌词沿着扇面从盘心淌出来。曲库按「抽屉」归置，一抽屉一序列，可以按抽屉顺序续播。

- **不联网也能用**：曲库、封面、歌词、偏好、收听统计全部落在本机；只有你主动启用在线歌词时，才把当前歌名与歌手发出去。
- **不装运行时**：界面是原生 HTML / CSS / ES Module，没有打包器、没有构建步骤；外壳用 Tauri 2，音频解码与系统媒体控制走 Rust 与 Web Audio。
- **不是皮肤**：唱盘、唱臂、唱头、旋钮、点阵屏、推子、铭牌、烫金印章全部由 CSS 渐变、内阴影和 SVG 现画，三套皮肤各自重算材质，不是调个色号。

---

## 界面 · SCREENSHOTS

| 深胡桃 · DEEP WALNUT（默认） | 星墨金 · STAR INK GOLD | 雪花砂 · FROSTED SILVER |
| --- | --- | --- |
| [![深胡桃](docs/screenshots/main.jpg)](docs/screenshots/main.jpg) | [![星墨金](docs/screenshots/theme-dark.jpg)](docs/screenshots/theme-dark.jpg) | [![雪花砂](docs/screenshots/theme-silver.jpg)](docs/screenshots/theme-silver.jpg) |

机身右侧自上而下是一条完整的控制轴：点阵屏 → 刻纹音量旋钮 → 随机 / 循环 / 单曲三枚拨钮 → 传输键 → 进度槽 → 三颗等大功能键；音量推子与它的 H / 75 / M / 25 / L 档位标记整体独立在轴右侧。下沿一条 596 宽的黄铜铭牌，铭牌右端贴着机身的烫金认证章——章心那行数字就是当前版本号。

---

## 功能分区 · AREAS

| 抽屉（曲库） | 听痕（收听统计） |
| --- | --- |
| [![抽屉](docs/screenshots/cabinet.jpg)](docs/screenshots/cabinet.jpg) | [![听痕](docs/screenshots/stats.jpg)](docs/screenshots/stats.jpg) |
| 曲集按抽屉归置，一抽屉一序列；底排四枚圆钮是搜索、播放列表、手势与新建 | 四张卡片统一为收听时长，柱状图是磨出来的凹槽频谱柱 + 黄铜液面 |

| 设置 | 关于本软件 |
| --- | --- |
| [![设置](docs/screenshots/settings.jpg)](docs/screenshots/settings.jpg) | [![关于](docs/screenshots/about.jpg)](docs/screenshots/about.jpg) |
| 外观（主题 / 语言 / 强调色）、曲库路径、播放行为、封面缓存位置等集中在此 | 版本、运行环境与本版改动清单；页底四枚芯片就是三套皮肤名 |

| 均衡器 | 沉浸全屏 |
| --- | --- |
| [![均衡器](docs/screenshots/eq.jpg)](docs/screenshots/eq.jpg) | [![沉浸全屏](docs/screenshots/fullscreen.jpg)](docs/screenshots/fullscreen.jpg) |
| 8 段推子，0 档直通，其余三档可存三套预设 | 原生窗口全屏 + 机壳材质延展：木纹或砂面铺满整块屏幕，机身描边隐去，控件贴着屏面浮着 |

### 签名铭牌

机身下沿是一块 596×72 的黄铜铭牌，正好与唱盘同宽，压在「我的」圆钮下面：车花车削出的底纹、内缩一道刻槽、凹刻的手写签名，默认文案「听雨入木，留声成纹」。

- **可改**：单击铭牌即进入刻字，回车落盘、`Esc` 放弃，上限 24 字；留空则回到默认文案。签名随设置持久化，换肤后仍在。
- **按字长自适应**：字多时铭牌内的字距与字号自动收，不会顶到刻槽。
- **凹刻不是贴字**：三套皮肤各自配金属色与阴影方向，深胡桃上是亮刻，星墨金上偏冷，雪花砂上转成深凹。

### 全屏是整块木头，不是封面模糊底

按 `F`（或右下那颗小键）进全屏时，走的是原生窗口全屏，然后把**当前皮肤的材质延展到屏幕四边**：

- 深胡桃是整块木纹、星墨金是整块石墨、雪花砂是整张砂面铝，木纹/砂纹一直铺到屏幕边缘，机壳外框、圆角、投影全部让位，看不到"窗口里放了一台机器"的边界
- 唱盘与面板等比放大到贴满屏高（1200×868 的版面按高度缩放），屏幕更宽时两侧多出来的是同一块材质，不是留白也不是虚化背景
- 机壳原来那层细噪点颗粒移到整屏统一铺，打光方向沿用机壳的斜向高光，接缝处在任何皮肤下都看不出来

| 全屏 · 深胡桃 |
| --- |
| [![全屏](docs/screenshots/fullscreen.jpg)](docs/screenshots/fullscreen.jpg) |

### 音频波形就压在铭牌里

底部三键最右那颗是「音频波形」开关：打开后一条 76 段轻波形以 soft-light 直接压在铭牌牌面上，和刻字同层，不开浮层、不遮字、不改变铭牌尺寸；再点一次收起，状态随设置保存。

[![铭牌与波形](docs/screenshots/nameplate.jpg)](docs/screenshots/nameplate.jpg)

---

## 三套主题 · THEMES

| 主题 | 底色 | 气质 | 换法 |
| --- | --- | --- | --- |
| **深胡桃 · DEEP WALNUT** | 暖胡桃木纹 | 黄铜偏暖亮，铭牌刻字为「亮刻」，最接近老式唱机的观感 | 默认 |
| **星墨金 · STAR INK GOLD** | 低饱和炭灰 + 冷金光 | 黄铜转冷而锐，暗场里点阵屏与频谱柱更跳 | 设置 → 皮肤，或 `Z` 我的界面 |
| **雪花砂 · FROSTED SILVER** | 竖向砂面亮铝 | 黄铜转沉成老铜，铭牌与印章改为「凹刻 / 印泥」质感 | 同上 |

三套皮肤不是同一张图换色号：木纹、车削纹、拉丝条纹是各自重算的材质层；同一个控件在不同皮肤下的高光方向、内阴影强度、金属色温都要重新配平，烫金印章在木纹上用叠加（screen）、在亮铝上改用正片叠底（multiply）才不会发白。

---

## 界面材质 · MATERIALS

| 材质 | 落地位置 | 做法 |
| --- | --- | --- |
| **胡桃木 · WALNUT** | 机壳底色 | 木纹分层渐变 + 极细噪点，四周压暗做出机身厚度 |
| **黄铜 · BRASS** | 字标、旋钮、唱头、铭牌、频谱柱、烫金印章 | 拉丝线性渐变 + 上下缘反差高光；凹刻靠双向外阴影咬出来 |
| **拉丝铝 · ALUMINIUM** | 唱臂、唱头壳、推子帽 | 周期性明暗条纹模拟车削纹，高光带随视角偏移 |
| **石墨 · GRAPHITE** | 星墨金皮肤底、子面板底 | 低饱和深灰 + 一点冷光，让黄铜跳出来 |

三套皮肤（深胡桃 / 星墨金 / 雪花砂）不是换色：深胡桃上黄铜偏暖亮，星墨金上黄铜偏冷而锐，雪花砂上黄铜转成沉一点的老铜，铭牌字也从「亮刻」变成「凹刻」。

---

## 解决的痛点 · PAIN POINTS SOLVED

| 过去的问题 | 症状 | 现在 |
| --- | --- | --- |
| 面板越界、松紧不均 | 「上一曲」压过子面板左边线，旋钮刻度环盖住开关，唱臂配重和面板挤成一条缝 | 面板重定为 364×740、自 812 起，17 个控件按 24px 基线网格重新锚点，全部落在面板内且互不相交 |
| 下沿一大片空木 | 传输键以下全是空地，机身像没做完 | 装一块**黄铜铭牌**（596×72，与唱盘同宽，压在「我的」圆钮下面）：车花底、内缩刻槽、凹刻手写签名，单击即可改，回车落盘；第三颗键还能把轻波形叠进牌面 |
| 右侧控制轴松散 | 进度条、推子、三颗功能键各自对齐，中线互不重合 | 进度槽与三键同宽（228）并共用一条中线；三键等大 54×52；推子整体外移到轴右侧，档位字母翻到推子右边 |
| 机体角落空着 | 铭牌右端与右侧面板之间是一块三角形空木 | 盖一枚**烫金认证章**：纯油墨印刷、无浮雕无落影，环字 `LACQUER · MUSIC / CERTIFIED`，章心版本号读 `APP_VERSION`，升版本自动跟着变 |
| 静态托管白屏 / 空曲库 | 用任何普通静态服务器打开，曲库空着，一片黑 | 浏览器侧先探扫描接口，没有接口就自动回落到内置曲库，双击即有声 |
| 演示曲目登记不全 | 目录里躺着 12 个音频，播放清单只认 3 首 | 清单与文件一一对应，12 首按 4 张曲集归置，抽屉里看得见、点得响 |
| 统计口径含混 | 「今日播放 / 本周播放」读着像次数，其实是时长；柱状图还是通用橙色方块 | 更名**听痕**，四张卡片统一为收听时长，柱状图改为**凹槽频谱柱**：磨出来的深槽 + 黄铜液面 |
| 唱针太平淡 | 臂头就一枚灰点，看不出是唱头 | 重建唱头：钛壳壳体 + 黄铜唱头本体 + 两颗固定螺丝 + 发丝级针杆与白光针尖 + 侧向指拨杆 |
| 「我的喜欢」跳色 | 粉色玻璃心贴在胡桃木上，像另一个 App 的封面 | 换暗黄铜铭牌：压出的浮雕心、拉丝金属、车削细圈 |
| 逐字歌词露标签 | 一行多个时间标签只剥掉第一个，`[ar:]` 一类元信息被当正文画在盘面上 | 解析层重做：循环剥离行首全部时间标签、跳过元信息、全局剥离行内标签，逐字行先合并成整行再排版 |

---

## 工程实现 · ENGINEERING NOTES

### 逐字歌词解析

歌词解析开发编写在 `app/src/lyrics.js`：

- 解析入口 `parseLrc`：**循环**剥离行首的全部时间标签（一行挂多个时间戳不再漏掉），跳过 `[ar:]` `[ti:]` `[al:]` `[by:]` 等元信息行，并对行内标签做全局剥离。
- `parseLyricText` / `mergeCharLines` / `stripYrcMarks` 三件套：把逐字（YRC 一类）行按时间轴**合并成整行**再参与排版，清掉逐字标记，使同一首歌在整行 LRC 与逐字歌词两种输入下显示一致。
- 展示侧只由 `app/src/main.js` 调用这套解析器，时间标签当正文渲染的问题不再出现。

### Windows 系统媒体控制（SMTC）

- 系统媒体控制模块 `src-tauri/src/smtc.rs` 按 Windows 的 SMTC 接口开发编写，整模块以 `#[cfg(windows)]` 包裹，macOS 与 Linux 构建不受影响；`Cargo.toml` 引入 `windows = "0.59"`。
- 把标题、歌手、专辑、封面、进度与播放状态推送到系统媒体卡片（锁屏、音量面板、任务栏缩略图），并接收系统媒体键回调。
- 系统侧的播放 / 暂停、上一曲 / 下一曲已接通；快进 / 快退按钮**主动禁用**，避免与播放器自身的 seek 逻辑冲突。
- 关掉 `CommandManager` 的自动接管，四个命令强制「始终启用」，`ButtonPressed` 与命令事件**双通路订阅**，同名按键 250ms 去重；事件权限写在 `src-tauri/capabilities/default.json`。

### 封面自动补全与缓存

- 仅在歌曲**完全没有封面**（内嵌与同目录图片都没有）时才发起抓取；命中内嵌封面的曲目在入口直接返回，不发请求、不覆盖已有封面。封面源跟随歌词源，国内优先。
- 后端增加一条下载命令，把抓到的图落到本地缓存，同一首歌抓一次长期复用。设置项「在线封面」默认「仅缺失时自动补全」，可改为关闭。
- 缓存目录默认为安装目录下的 `cover-cache`：安装钩子 `src-tauri/windows/hooks.nsh` 为该目录授予普通用户写权限，即使装到 `Program Files` 也能写入。
- 设置页增加「封面缓存位置」一项，显示实际生效路径，可「选择…」指向其它文件夹或「恢复默认」。缓存文件按**路径哈希**命名（16 位十六进制 + `.img`），格式靠文件头判断；删掉整个目录即可清空重抓。

### Windows 打包自动化

- Windows 打包流水线开发编写在 `.github/workflows/windows.yml`：在 Windows runner 上调用 Tauri 官方 CLI，命令为 `npx --yes @tauri-apps/cli@2 build --bundles nsis`，产出 NSIS 安装包与免安装 exe，并作为 Actions 工件上传。
- 目前未做代码签名，首次安装时系统会给出提示。

### 涉及文件

| 模块 | 开发涉及文件 |
| --- | --- |
| 歌词 | `app/src/lyrics.js`（解析器）、`app/src/main.js`（展示侧调用） |
| 封面 | `app/src/bridge.js`（下载接口）、`app/src/main.js`（自动补全与设置联动）、`app/index.html`、`app/styles/views.css`（设置项） |
| 后端 | `src-tauri/src/lib.rs`（下载命令与缓存目录）、`src-tauri/src/smtc.rs`（系统媒体控制）、`src-tauri/Cargo.toml` 与 `Cargo.lock`（`ureq`、`windows` 依赖） |
| 打包 | `.github/workflows/windows.yml`（打包流水线）、`src-tauri/tauri.conf.json`、`src-tauri/windows/hooks.nsh`（安装授权） |
| 权限 | `src-tauri/capabilities/default.json`（事件权限） |
| 图标 | `src-tauri/icons/*` |

### 验证

CI 中的 `cargo check --locked` 与 Windows 构建均已通过；安装包在 Windows 上实测逐字歌词、系统媒体卡片、封面补全与缓存目录读写均正常。

---

## 操作 · CONTROLS

| 操作 | 键 / 手势 |
| --- | --- |
| 播放 / 暂停 | `空格` |
| 上一首 / 下一首 | `←` `→` |
| 音量 / 进度 | 在推子或进度条上滚轮、拖动 |
| 抽屉 / 回到当前 / 编辑专辑 | `X` `C` `V` |
| 我的界面 | `Z` |
| 均衡器 | `4` |
| 沉浸全屏 | `F` |
| 铭牌签名 | 单击机身下沿那块黄铜铭牌，回车保存，`Esc` 放弃 |
| 铭牌波形 | 底部第三颗键：把轻波形叠进铭牌，再点收起 |

---

## 快速开始 · GETTING STARTED

**一、只想看看界面（Windows，零依赖）**

源码解压到任意目录，右键 `preview-server.ps1` → 用 PowerShell 运行，再打开 `http://127.0.0.1:4310/`。不需要 Node，也不需要装任何东西。

**二、源码运行（需要 Node）**

```bash
node serve.mjs --port 4310      # 然后打开 http://127.0.0.1:4310/
```

**三、打成桌面应用（需要 Rust 工具链）**

```bash
npx @tauri-apps/cli@2 build
```

产物在 `src-tauri/target/release/bundle/`。也可以直接跑仓库里的 GitHub Actions 工作流，拿 Windows 安装包。

---

## 内置曲目 · BUILT-IN TRACKS

12 首曲目由本仓库的 `tools/gen-demo-media.py` 现场合成（numpy 生成，22.05kHz 单声道），封面同一个脚本用 Pillow 画，都是本项目自有素材，可自由分发。

| 曲集 | 曲目 |
| --- | --- |
| 木纹集 | 松脂微光 · 灯下木纹 · 木屑与光 |
| 雨漆 | 雨落漆盘 · 屋檐滴水 · 深褐天空 |
| 针与尘 | 铜针与尘 · 慢速黄昏 · 静止的转盘 |
| 归零 | 旧巷回声 · 午夜刻痕 · 归零 |

---

## 插件接口 · PLUGIN ROADMAP

后续版本会开一层薄插件接口，方向已经定好：

- **音源 provider**：接外部音源，界面不用改一行，全部走 `app/src/bridge.js` 这一层。
- **视觉插件**：唱盘、铭牌、点阵屏文案支持外部渲染函数注入。
- **统计导出**：收听数据以 JSON 交给脚本，绘图交给插件。
- **主题包**：一份材质变量 + 一张 JSON 就能加皮肤，不必动 CSS 源文件。

接口保持向后兼容：插件缺失时按内置行为运行，不会白屏。

---

## 目录结构 · LAYOUT

```
app/                  界面层（HTML / CSS / ES Module，零构建）
  index.html          机身骨架
  styles/             device / views / theme / redesign 四层样式
  src/                player / queue / eq / lyrics / bridge / nameplate …
  assets/fonts/       铭牌用的两款 OFL 手写体（子集）
  assets/demo/        内置 12 首曲目与封面
  assets/textures/    烫金油墨与印章矢量层
src-tauri/            外壳（Rust：窗口、扫描、媒体键、SMTC）
tools/                曲目、封面、图标、木纹贴图的生成脚本
docs/                 规格、设计说明与界面截图
```

---

## 许可 · LICENSE

MIT，见 [LICENSE](LICENSE)。第三方依赖声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

<div align="center">

[English version →](README.en.md) ｜ **简体中文**

<sub>听雨入木，留声成纹。</sub>

</div>
