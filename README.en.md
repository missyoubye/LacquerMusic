<div align="center">

# LacquerMusic

**A turntable for your desktop: press play, the record spins, the needle drops.**
Walnut, brass, stitched leather, the turning record and the lyrics sliding out of the label are all stacked up in this one layer of the UI; the brass takes its light from a few photographed plates, and the warmth belongs to each skin.

`Tauri 2` · `Zero-build · ES Modules` · `Windows / macOS / Linux` · `12 built-in tracks` · `MIT`

[![简体中文](https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-README-b98d4a?style=for-the-badge&labelColor=2b1d12)](README.md)
[![English](https://img.shields.io/badge/English-CURRENT-b98d4a?style=for-the-badge&labelColor=2b1d12)](README.en.md)

</div>

---

## What it is · 这是什么

LacquerMusic is a local-first desktop music player shaped like a physical turntable: walnut deck, brass inlays, knurled knobs, a straight tonearm with a disc headshell. The record really spins, and lyrics slide out of the label along a fan-shaped arc. Albums live in drawers — one drawer is one sequence, and playback can continue in drawer order.

- **Works offline.** Library, covers, lyrics, preferences and listening stats stay on your machine. Only when you turn on online lyrics does the current title and artist leave the app.
- **No runtime to install.** The UI is plain HTML / CSS / ES Modules — no bundler, no build step. The shell is Tauri 2; decoding and system media control go through Rust and Web Audio.
- **Materials are stacked.** Platter, tonearm, dot display, fader and gold-foil seal are laid layer by layer with CSS gradients, inner shadows and SVG, and each of the three skins recomputes brightness and direction instead of recolouring one picture. Parts that need real grain — the knob face, the brass label at the record's centre, the leather nameplate — take their light from a few photographed brass plates and a generated leather grain; colour temperature still comes from the skin underneath.

---

## Screenshots · 界面

| Deep Walnut · 深胡桃 (default) | Star Ink Gold · 星墨金 | Frosted Silver · 雪花砂 |
| --- | --- | --- |
| [![Walnut](docs/screenshots/main.jpg)](docs/screenshots/main.jpg) | [![Graphite](docs/screenshots/theme-dark.jpg)](docs/screenshots/theme-dark.jpg) | [![Aluminium](docs/screenshots/theme-silver.jpg)](docs/screenshots/theme-silver.jpg) |

The right-hand panel is one continuous control axis: dot display → knurled volume knob → three mini switches (shuffle / loop / single) → transport keys → progress groove → three equal function keys. The volume fader and its H / 75 / M / 25 / L scale sit on their own column to the right of that axis. Along the lower deck runs a 596-wide cocoa leather nameplate with a wax-thread stitch around its edge, and the gold-foil certification seal tucks in beside its right end — the number at the centre of the seal is the running version.

---

## Areas · 功能分区

| Drawer (library) | Overview (listening stats) |
| --- | --- |
| [![Drawer](docs/screenshots/cabinet.jpg)](docs/screenshots/cabinet.jpg) | [![Overview](docs/screenshots/stats.jpg)](docs/screenshots/stats.jpg) |
| Records live in drawers, one drawer is one sequence; the four round keys below are search, queue, gesture and new | All four cards read as listening time; the chart is milled grooved spectrum bars with a brass level |

| Settings | About |
| --- | --- |
| [![Settings](docs/screenshots/settings.jpg)](docs/screenshots/settings.jpg) | [![About](docs/screenshots/about.jpg)](docs/screenshots/about.jpg) |
| Appearance (theme / language / accent), library paths, playback behaviour and the cover cache location | Version, runtime and what changed in this release; the four chips at the bottom are the skin names |

| Equalizer | Immersive fullscreen |
| --- | --- |
| [![Equalizer](docs/screenshots/eq.jpg)](docs/screenshots/eq.jpg) | [![Fullscreen](docs/screenshots/fullscreen.jpg)](docs/screenshots/fullscreen.jpg) |
| Eight bands, band 0 is pass-through, the other three store three presets | Native window fullscreen with the chassis material extended: wood or brushed metal covers the whole screen, the chassis outline disappears and the controls float on it |

### The signature nameplate

Along the lower deck runs a 596×72 cocoa leather pad, exactly as wide as the platter and tucked under the round «我的» key: a fine grain, a wax-thread stitch running 8.5px inside the edge, and a hot-stamped handwriting line — «听雨入木 留声成纹» by default.

- **Where to edit it**: Settings → Appearance → «Nameplate signature»; the plate previews as you type, `Enter` or leaving the field saves, 24 characters max, and clearing it restores the default line. The plate itself only displays the text, so it cannot be edited by accident. The signature is persisted with the settings and survives a skin switch.
- **Width follows the text**: spacing and size tighten as the line grows, so it never crowds the stitch.
- **Stamped, not engraved**: the line is cream and pressed into the leather, because dark ink disappears on cocoa brown; the editing state lifts the pad about one step and turns the text near-white, and the empty state keeps only a translucent hint.

### Fullscreen is one slab, not a blurred cover collage

Press `F` (or the small key on the lower right) and the window goes native fullscreen, after which **the current skin's material is extended across the whole screen**:

- Deep walnut becomes one continuous wood grain, star ink gold one graphite sheet, frosted silver one brushed aluminium panel — grain runs to the very edges while the chassis frame, corner radius and drop shadow all step aside, so there is no "machine inside a window" boundary
- Platter and panel scale up to fill the screen height (the 1200×868 layout is scaled by height); on a wider screen the extra space at the sides is the same material, not empty padding and not a blurred backdrop
- The chassis's fine grain layer moves up to cover the full screen, and the lighting keeps the chassis's diagonal highlight, so no seam shows on any skin

### The waveform sits inside the plate

The right-hand key of the bottom row toggles the **audio waveform**: 30 segmented LED columns are composited onto the leather with `screen`, sitting under the engraving at no more than a faint wash — no extra floating panel, no obscured text, no change to the plate's size. Click again to put it away; the state is saved with the settings.

The bar heights are not a drawn pattern but **the spectrum of the track that is playing**: 40 band-pass bands spread 55Hz–16kHz on a log scale and are mapped onto the 30 columns, each built from 5px cells with a 2px gap so it reads as a segmented meter; they rise fast and fall slow, and the auto gain follows the peak with an extra power curve so a loud track does not flatten into one row and a quiet one still shows movement. The native build taps the playback engine (`src-tauri/src/specbank.rs`, `spectrum.rs`, the `audio_spectrum` command); the browser preview analyses the `<audio>` element directly. On pause the bars settle back to the engraved baseline.

[![Nameplate and waveform](docs/screenshots/nameplate.jpg)](docs/screenshots/nameplate.jpg)

---

### Lyric colour and typeface

Two controls under Settings → Appearance, both scoped to the lyrics on the platter — nothing else in the interface changes:

- **Lyric colour**: eight presets (off-white / white / warm gold / celadon / mist blue / lotus pink / soft violet / sprout green); the line being sung is lifted one step brighter so it reads ahead of the rest.
- **Lyric typeface**: system sans (default, no extra weight), LXGW WenKai, Noto Sans SC, or Zhi Mang Xing (handwriting).

The two new faces are subset to the GB2312 common characters plus Latin and punctuation — 1.6MB and 1.1MB of woff2, both shipped inside the app and never fetched from the network. Both are SIL Open Font License 1.1; the licence texts sit in `app/assets/fonts/`.

### Accent colour

The seven presets under Settings → Appearance → Accent now tint the progress fill, the progress head's glow, the volume fader fill, the "on" state of the settings buttons, the playback-mode keys and the letter-index selection. The first preset is the original brass, so the default look is unchanged; the wood and metal of the chassis never follow it.

## Three themes · 三套主题

| Theme | Ground | Character | How to switch |
| --- | --- | --- | --- |
| **Deep Walnut · 深胡桃** | Warm walnut grain | Brass reads warm and bright, the nameplate is cocoa leather ringed by a wax stitch; closest to a real vintage deck | Default |
| **Star Ink Gold · 星墨金** | Desaturated charcoal with a cool gold light | Brass turns cold and sharp; the dot display and spectrum bars pop in the dark | Settings → Skin, or press `Z` |
| **Frosted Silver · 雪花砂** | Vertical sandblasted aluminium | Brass ages into copper; the seal switches to an ink-stamp treatment | Same |

These are not colour swaps of one image: grain, lathe marks and brushed banding are separate material layers, and every control re-balances its highlight direction, inner-shadow strength and metal temperature per skin. The gold seal alone uses `screen` blending on wood but `multiply` on bright aluminium, otherwise it would wash out.

---

## Materials · 界面材质

| Material | Where | How |
| --- | --- | --- |
| **Walnut · 胡桃木** | Deck | Layered wood gradients plus fine grain noise, edges darkened for depth |
| **Brass · 黄铜** | Wordmark, knobs, cartridge, platter label, spectrum bars, gold seal | The knob and the label take plates cut from one photographed brass part; the rest is brushed gradients with opposed rim highlights, engraving from paired drop shadows |
| **Leather · 皮革** | Nameplate face | Grain rendered 1:1 (Voronoi walls, low-frequency mottling, creases) with a wax-thread stitch around the edge; the line is stamped cream rather than engraved |
| **Aluminium · 拉丝铝** | Tonearm, headshell, fader cap | Periodic light/dark banding fakes a lathe finish; the specular band shifts with the view |
| **Graphite · 石墨** | Ground of the star ink gold skin, sub-panels | Desaturated charcoal with a faint cool light so brass pops |

The three skins (deep walnut / star ink gold / frosted silver) are not colour swaps: brass reads warm and bright on deep walnut, cold and sharp on star ink gold, and turns to older copper on aluminium; the leather pad stays the same one across all three skins and only shifts its catch-light and lettering with the ground.

---

## Pain points solved · 解决的痛点

| Problem | Symptom | Now |
| --- | --- | --- |
| Panel overflow | "Previous" pushed past the sub-panel edge, the knob tick ring covered a switch, the counterweight squeezed against the panel | Panel re-set to 364×740 at x=812; 17 controls re-anchored on a 24px baseline grid, all inside and non-overlapping |
| Empty lower deck | Everything below the transport keys was bare wood | A **leather pad** (596×72, the platter's width, tucked under the round «我的» key): cocoa grain, a wax-thread stitch, a hot-stamped cream line, typed under Settings and previewed live; the third key soft-lights a waveform straight onto it |
| Loose right-hand column | Groove, fader and the three keys each aligned to a different centre line | Groove and keys share one 228-wide column and one centre line; the three keys are equal at 54×52; the fader moves out to its own column with H / 75 / M / 25 / L flipped to its right |
| Dead corner on the chassis | A triangular patch of bare wood between the nameplate and the side panel | A **gold-foil certification seal** is stamped there: pure ink, no emboss or drop shadow, ringed with `LACQUER · MUSIC / CERTIFIED`, its centre reading `APP_VERSION` so it follows every release |
| Blank library on static hosting | Serving the folder with any plain static server showed an empty library | The browser probes the scan endpoint and falls back to the built-in library, so it plays out of the box |
| Demo tracks half-registered | Twelve audio files on disk, only three in the playlist | Manifest matches files one-to-one: 12 tracks grouped into 4 records, visible in the drawer |
| Fuzzy stats | "Plays today / this week" read like counts but meant duration; the chart was generic orange blocks | Renamed **Overview**, cards now read as listening time, and the chart became **grooved spectrum bars**: a milled slot with a brass level |
| Flat stylus | A grey dot at the arm end | New cartridge: titanium shell, brass body, two mounting screws, hair-thin cantilever with a white tip, side finger lift |
| Clashing favourites cover | A pink glass heart on walnut looked pasted on | Dark brass plate: embossed heart, brushed metal, lathe-turned rings |
| Karaoke tags leaking into lyrics | Only the first timestamp of a multi-stamp line was stripped, and metadata such as `[ar:]` was painted onto the platter | Parser rebuilt: loop-strip every leading timestamp, skip metadata, strip inline tags globally, and merge word-by-word lines into whole lines before layout |

---

## Engineering notes · 工程实现

### Karaoke lyric parsing

The lyric parser is implemented in `app/src/lyrics.js`:

- Entry point `parseLrc`: **loops** over every leading timestamp (a line carrying several no longer keeps the extras), skips metadata rows such as `[ar:]` `[ti:]` `[al:]` `[by:]`, and strips inline tags globally.
- `parseLyricText` / `mergeCharLines` / `stripYrcMarks`: word-by-word (YRC-style) rows are **merged into whole lines along the time axis** before layout, and per-word marks are removed, so a song renders identically whether it arrives as plain LRC or as karaoke timing.
- The render side simply calls this parser from `app/src/main.js`; timestamps are no longer painted on the platter as lyric text.
- Lyrics stay on the black: the fan's centre coincides with the platter's centre, and a ring-shaped mask cuts everything inside the centre label and outside the strobe dots, so words only ever appear on the black vinyl and never cover the artwork in the middle.
- Radial type: inside one line the characters nearest the label are the smallest and grow outward, so each line reads as if it were radiating along the record's radius; a line that would run too wide is scaled down as a whole so it never crosses the strobe dots.

### The record turns

- The entire disc — black vinyl, centre label, spindle — turns together, `stefSpin` at one revolution per six seconds, close to how a 33⅓ rpm record reads.
- The black ring is nothing but concentric grooves, so rotating it changes no pixel at all. A layer built only from light turns with the disc (`#stage .vinyl-marks` in `app/styles/redesign.css`): the reflection of a lamp at 74°, plus two off-centre soft patches, kept between the centre label and the strobe dots. No scratches, no dust — nothing with a hard edge sits on the record. The static `.sheen` stays fixed: it is the light source, not part of the record.

### Windows SMTC integration

- The system media control module `src-tauri/src/smtc.rs`, built against the Windows SMTC interface, is wrapped entirely in `#[cfg(windows)]` so macOS and Linux builds are unaffected; `Cargo.toml` gains `windows = "0.59"`.
- Title, artist, album, artwork, position and playback state are pushed to the system media card (lock screen, volume flyout, taskbar thumbnail), and system media-key callbacks are received.
- System-side play / pause and previous / next are wired through; fast-forward and rewind are **deliberately disabled** so they cannot fight the player's own seek logic.
- The `CommandManager` auto-takeover is turned off: all four commands are forced to "always enabled", both `ButtonPressed` and command events are subscribed as two channels with a 250 ms de-duplication for the same key, and the event permissions are declared in `src-tauri/capabilities/default.json`.

### Cover auto-fill and cache

- Fetching only starts when a track has **no cover at all** (neither embedded nor a same-folder image); tracks with an embedded cover return at the entry point without a request, so existing art is never overwritten. The cover source follows the lyric source, with domestic-first ordering.
- A backend download command stores the fetched image in a local cache, so a given track is fetched once and reused. The "online covers" setting defaults to *fill missing only* and can be switched off.
- The cache directory defaults to `cover-cache` inside the install directory; the installer hook `src-tauri/windows/hooks.nsh` grants regular-user write access there, so it still works when the app lives under `Program Files`.
- The settings page gains a "cover cache location" row showing the effective path, with *Choose…* to point elsewhere and *Restore default* to revert. Cache files are named by a **path hash** (16 hex digits + `.img`) and their format is sniffed from the file header; deleting the folder clears the cache.

### Windows packaging automation

- The Windows packaging pipeline lives in `.github/workflows/windows.yml` and calls the official Tauri CLI on a Windows runner: `npx --yes @tauri-apps/cli@2 build --bundles nsis`, producing an NSIS installer plus a portable exe, uploaded as workflow artifacts.
- Builds are not code-signed, so Windows shows a warning on first install.

### Files involved

| Area | Files |
| --- | --- |
| Lyrics | `app/src/lyrics.js` (parser), `app/src/main.js` (render side call) |
| Covers | `app/src/bridge.js` (download API), `app/src/main.js` (auto-fill + settings), `app/index.html`, `app/styles/views.css` (settings row) |
| Backend | `src-tauri/src/lib.rs` (download command, cache dir), `src-tauri/src/smtc.rs` (system media control), `src-tauri/Cargo.toml` / `Cargo.lock` (`ureq`, `windows`) |
| Packaging | `.github/workflows/windows.yml` (packaging), `src-tauri/tauri.conf.json`, `src-tauri/windows/hooks.nsh` (install permissions) |
| Permissions | `src-tauri/capabilities/default.json` (event permissions) |
| Icons | `src-tauri/icons/*` |

### Verification

`cargo check --locked` and the Windows build both pass in CI; on a real Windows install, karaoke lyrics, the system media card, cover auto-fill and cache-directory writes were all verified.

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
| Nameplate | Settings → Appearance → «Nameplate signature», `Enter` or leaving the field saves |
| Waveform on plate | Third key in the bottom row: soft-lights a waveform onto the plate, its bars following the playing track's spectrum |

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
  assets/textures/    gold-ink and the seal vector layer, plus brass and leather plates
  assets/knob/        brass plate for the knob face
src-tauri/            shell (Rust: window, scanning, media keys, SMTC)
tools/                generators for tracks, covers, icons and the wood texture
docs/                 specification, design notes and screenshots
```

---

## Acknowledgements · 致谢

This project started from the open-source [Stefaniio/StefMusic](https://github.com/Stefaniio/StefMusic) — a skeuomorphic turntable that really plays. Thanks to its author for open-sourcing the idea and for setting the craft direction.

The code here is essentially a rewrite: the interface is drawn layer by layer with CSS gradients, inner shadows and SVG, all three skins recompute their own materials, and the tonearm and platter, leather nameplate and gold-foil seal, word-by-word lyric parsing, Windows system media controls, cover auto-fill with its cache, and the packaging pipeline are all implemented anew. Same subject, different implementation. The original author's licence and credit are retained in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

## License · 许可

MIT, see [LICENSE](LICENSE). Third-party notices are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

---

## Support · 赞赏

No network calls, no price tag, no ads. If this turntable has played a lot of
records for you, you can buy its author a drink:

<div align="center">

<img src="docs/reward/wechat-reward.jpg" width="260" alt="WeChat reward code">

<sub>Scan in WeChat, any amount · thank you (つ≧▽≦)つ</sub>

</div>

<div align="center">

**English** ｜ [简体中文版 →](README.md)

<sub>Rain into wood, sound into grain.</sub>

</div>
