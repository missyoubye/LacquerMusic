<div align="center">

# LacquerMusic

**A vinyl turntable that actually plays your music.**
The whole stack is written and tuned for this project; every material on the chassis is drawn from scratch — no bitmap skins.

`Tauri 2` · `Zero-build · ES Modules` · `Windows / macOS / Linux` · `12 built-in tracks` · `MIT`

</div>

---

## What it is · 这是什么

LacquerMusic is a local-first desktop music player shaped like a physical turntable: walnut deck, brass inlays, knurled knobs, a straight tonearm with a disc headshell. The record really spins, and lyrics slide out of the label along a fan-shaped arc. Albums live in drawers — one drawer is one sequence, and playback can continue in drawer order.

- **Works offline.** Library, covers, lyrics, preferences and listening stats stay on your machine. Only when you turn on online lyrics does the current title and artist leave the app.
- **No runtime to install.** The UI is plain HTML / CSS / ES Modules — no bundler, no build step. The shell is Tauri 2; decoding and system media control go through Rust and Web Audio.
- **Not a skin.** Platter, tonearm, cartridge, knobs, dot display, fader and nameplate are drawn with CSS gradients, inner shadows and SVG. All three skins recompute their materials rather than recolour a picture.

---

## Materials · 界面材质

| Material | Where | How |
| --- | --- | --- |
| **Walnut · 胡桃木** | Deck | Layered wood gradients plus fine grain noise, edges darkened for depth |
| **Brass · 黄铜** | Wordmark, knobs, cartridge, nameplate, spectrum bars, stamped note | Brushed linear gradients with opposed rim highlights; engraving comes from paired drop shadows |
| **Aluminium · 拉丝铝** | Tonearm, headshell, fader cap | Periodic light/dark banding fakes a lathe finish; the specular band shifts with the view |
| **Graphite · 石墨** | Dark skin, sub-panel | Desaturated charcoal with a faint cool light so brass pops |

The three skins (walnut / graphite / aluminium) are not colour swaps: brass reads warm and bright on walnut, cold and sharp on graphite, and turns to older copper on aluminium — where the nameplate switches from bright engraving to a debossed cut.

---

## Pain points solved · 解决的痛点

| Problem | Symptom | Now |
| --- | --- | --- |
| Panel overflow | "Previous" pushed past the sub-panel edge, the knob tick ring covered a switch, the counterweight squeezed against the panel | Panel re-set to 364×740 at x=812; 17 controls re-anchored on a 24px baseline grid, all inside and non-overlapping |
| Empty lower deck | Everything below the transport keys was bare wood | A **lathe-turned brass plate** (596×72, the platter's width, tucked under the round «我的» key): milled border groove, engraved handwriting, click to edit, Enter to save; the third key soft-lights a waveform straight onto it |
| Blank library on static hosting | Serving the folder with any plain static server showed an empty library | The browser probes the scan endpoint and falls back to the built-in library, so it plays out of the box |
| Demo tracks half-registered | Twelve audio files on disk, only three in the playlist | Manifest matches files one-to-one: 12 tracks grouped into 4 records, visible in the drawer |
| Fuzzy stats | "Plays today / this week" read like counts but meant duration; the chart was generic orange blocks | Renamed **Overview**, cards now read as listening time, and the chart became **grooved spectrum bars**: a milled slot with a brass level |
| Flat stylus | A grey dot at the arm end | New cartridge: titanium shell, brass body, two mounting screws, hair-thin cantilever with a white tip, side finger lift |
| Clashing favourites cover | A pink glass heart on walnut looked pasted on | Dark brass plate: embossed heart, brushed metal, lathe-turned rings |

---

## Controls · 操作

| Action | Key / gesture |
| --- | --- |
| Play / pause | `Space` |
| Previous / next | `←` `→` |
| Volume / seek | Wheel over the fader or the groove, or drag |
| Drawer / back to current / edit album | `X` `C` `V` |
| My screen | `Z` |
| Equalizer | `4` |
| Immersive fullscreen | `F` |
| Nameplate | Click the brass plate on the lower deck, `Enter` saves, `Esc` cancels |
| Waveform on plate | Third key in the bottom row: soft-lights a light waveform onto the plate |

---

## Getting started · 快速开始

**1. Just look at it (Windows, zero dependencies)** — unzip anywhere, run `preview-server.ps1` in PowerShell, open `http://127.0.0.1:4310/`. No Node required.

**2. Run from source (Node)**

```bash
node serve.mjs --port 4310      # then open http://127.0.0.1:4310/
```

**3. Build the desktop app (Rust toolchain)**

```bash
npx @tauri-apps/cli@2 build
```

Bundles land in `src-tauri/target/release/bundle/`; the GitHub Actions workflow produces the Windows installer.

---

## Built-in tracks · 内置曲目

The 12 demo tracks are synthesised by `tools/gen-demo-media.py` in this repository (numpy, 22.05kHz mono), and the covers are drawn by the same script with Pillow. Both are original assets of this project and free to redistribute.

| Record | Tracks |
| --- | --- |
| 木纹集 · Grain | 松脂微光 · 灯下木纹 · 木屑与光 |
| 雨漆 · Rain Lacquer | 雨落漆盘 · 屋檐滴水 · 深褐天空 |
| 针与尘 · Needle & Dust | 铜针与尘 · 慢速黄昏 · 静止的转盘 |
| 归零 · Zero | 旧巷回声 · 午夜刻痕 · 归零 |

---

## Plugin interface · 插件接口

A thin plugin layer is planned:

- **Source providers** plug in above `app/src/bridge.js`; no UI change.
- **Visual plugins** can inject renderers for the platter, nameplate and dot display.
- **Stats export** hands listening data over as JSON.
- **Theme packs** ship as one material variable set plus a JSON file — no CSS edits.

The contract stays backward compatible: with no plugin present the player behaves exactly as built in.

---

## Layout · 目录结构

```
app/                  UI layer (HTML / CSS / ES Modules, zero build)
  index.html          chassis skeleton
  styles/             device / views / theme / redesign
  src/                player / queue / eq / lyrics / bridge / nameplate …
  assets/fonts/       two OFL handwriting faces (subset) for the nameplate
  assets/demo/        the 12 built-in tracks and their covers
src-tauri/            shell (Rust: window, scanning, media keys, SMTC)
tools/                generators for tracks, covers, icons and the wood texture
docs/                 specification and design notes
```

---

## License · 许可

MIT, see [LICENSE](LICENSE). Third-party notices are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

<div align="center"><sub>Rain into wood, sound into grain.</sub></div>
