**English** | [中文](README.md)

# LacquerMusic

LacquerMusic is a **local-first** desktop music player whose interface is a physical vinyl turntable: a walnut chassis, brass inlays, knurled knobs, a straight tonearm with a disc-shaped headshell, a dot-matrix display, and a fan-shaped lyrics view. It is built on Tauri v2, a lightweight Rust audio engine, and a zero-build HTML / CSS / ES-modules frontend. The interface is primarily in Chinese, with a built-in Chinese/English toggle.

This project is a modified fork of the open-source project [Stefaniio/StefMusic](https://github.com/Stefaniio/StefMusic) — a personal improved edition whose whole look has been rebuilt and which is now maintained under its own name. The turntable, the player skeleton, and all the interaction details come from the original author and the upstream contributors, to whom we extend our thanks. The upstream project is MIT licensed, with copyright held by the original author.

**This repository provides no binary downloads** — no installers, no portable builds, no Release assets. It is distributed as source only. To use it on your machine, compile it yourself as described in "Building from source".

## App icon

The icon was remastered for this project: a deep walnut chassis, a brass outer rim with a brass center label, a black straight arm ending in a disc headshell, and a brass counterweight at the upper right. The master artwork is 1024×1024 with a fully transparent background and a subject that fills the canvas. Source: `tools/gen-icons.py`.

| 256 px | 128 px | 32 px |
| --- | --- | --- |
| ![256](src-tauri/icons/128x128@2x.png) | ![128](src-tauri/icons/128x128.png) | ![32](src-tauri/icons/32x32.png) |

Each size is rendered independently, with details simplified at smaller sizes. On Windows, the 7 frames of `src-tauri/icons/icon.ico` are used (16 / 24 / 32 / 48 / 64 / 128 / 256).

## Three skins

**Deep walnut** is the default, plus graphite and brushed aluminium. All three share the same control geometry and only swap chassis material, metal tint, and text contrast: platter, strobe ring, tonearm, knobs, switches, transport keys, and the fader were all re-lighted per material.

| Deep walnut (default) | Graphite | Brushed aluminium |
| --- | --- | --- |
| ![Walnut](docs/screenshots/theme-walnut.jpg) | ![Graphite](docs/screenshots/theme-dark.jpg) | ![Aluminium](docs/screenshots/theme-silver.jpg) |

## Interface preview

| Drawers (album storage) | Playlist |
| --- | --- |
| ![Drawers](docs/screenshots/cabinet.jpg) | ![Playlist](docs/screenshots/list.jpg) |

| Preferences | About |
| --- | --- |
| ![Preferences](docs/screenshots/settings.jpg) | ![About](docs/screenshots/about.jpg) |

![Fullscreen](docs/screenshots/fullscreen.jpg)

## Changes in this branch relative to upstream

### 0.3.0 — full redesign

- **Chassis and materials**: three material finishes (deep walnut / graphite / brushed aluminium) with brass inlays around the case; the right-hand control area became its own dark sub-panel separated from the case by a thin brass seam.
- **Platter and record**: a thicker platter with a brass outer ring and a square-dot strobe ring; record grooves re-lit with highlights and shadows; the center label carries a faint brass glaze so cover-derived colors always land in the warm range.
- **Tonearm**: the straight arm is now a black carbon tube with a warm highlight, a large disc pivot with a brass bearing, and a knurled brass counterweight; the **headshell is a disc** (black vinyl puck, brass inner ring, brass contact) instead of the old long shell.
- **Controls**: knobs are knurled brass cylinders with a turned top face and one black indicator bar; switches are pill slots with brass caps carrying an indicator line; transport keys are squircles with a brass hairline; the fader got a brass handle over a deep channel; the progress groove is capped in brass.
- **Layout**: wordmark, dot-matrix display, fullscreen / EQ keys, knob with step LEDs, the three switches, transport, fader, progress bar, favorite, and queue were all repositioned.
- **Dot-matrix display**: wider, with a deep-copper bezel and glass reflection; the title marquees at 13px and the time row is independent.
- **Drawers**: every UI string now says "drawer" instead of "cabinet"; shelves, drag-and-drop, organize mode, and advance logic are unchanged. Sleeves gained a cardboard frame with a brass inlay.
- **Preferences**: regrouped into Appearance / Library / Playback / Lyrics / Notes, with two-column cards, full-width dropdowns and buttons, and copy aligned to the new skins, drawers, and playback range.
- **Fullscreen**: a brass picture frame with an inner hairline, corner radius matching the case.
- **Branding**: the app is now LacquerMusic, with a serif wordmark set in two lines, `LACQUER` / `MUSIC`. **The name is pinned** — the double-click rename entry is gone. The About page lists one repository URL only.
- **Ivory skin removed**: only walnut / graphite / aluminium remain; an old saved ivory choice falls back to walnut.
- **About-page support slot**: drop the author's own payment QR at `app/assets/support/reward.png` to show it; the block hides itself when the image is missing.

### 0.2.0 and earlier

- **Lyrics fix**: inline timestamp tags in word-by-word lyrics used to be rendered as body text; parsing now strips them and merges per-character lines into whole lines, supporting both `[mm:ss.xxx]` and `[mm:ss:xx]`.
- **Windows system media controls**: SMTC integration. The system volume popup, taskbar thumbnail transport bar, and keyboard media keys control playback and show title, artist, album, cover, and progress.
- **Automatic cover fill**: missing covers are fetched from the current lyrics source and cached; **existing embedded covers are never overwritten**.
- **Album-ordered playback**: tracks are grouped by album and sorted by disc and track number; the "next album / loop this album / stop after this album" modes work as intended.
- **Drawer-scoped advance**: an "Album advance" setting offers same-drawer loop, drawer-by-drawer chain, or whole-library order; empty albums (e.g. Favorites with nothing liked yet) are skipped.
- **One-track / list repeat**: the silver switch only turns repeat on and off; the repeat arrow beside it switches between one-track and list repeat, with a `1` badge for one-track. It stays in sync with the U / C / P buttons in the playlist view.
- **No more on-disk media-control log**: early SMTC builds wrote `smtc.log`; this has been removed.

## Features

- Turntable-style playback: vinyl palette, tonearm, dot-matrix display, and a fan-shaped lyrics view.
- Local library scanning with support for multiple music folders.
- Drawer view: drag-and-drop organization, sorting, renaming, deletion, multi-select, and a dedicated organize mode.
- Playlist view: keyboard navigation, album art, a blurred album background, and a letter index rail.
- Global search across drawers with keyboard navigation.
- Favorites, play statistics, last-played state persistence, and user data import/export.
- Built-in skins: deep walnut (default), graphite, brushed aluminium.
- Chinese / English interface toggle.
- Optional online lyrics from LRCLIB, lyrics.ovh, and vkeys.
- Optional GPU acceleration setting: GPU compositing on integrated graphics consumes shared memory; turning it off reduces usage.
- Window-size memory and system-tray minimization.

## Supported audio formats

Library scanning recognizes these extensions:

`mp3  flac  wav  ogg  m4a  aac  opus`

Actual decoding support is narrower:

| Format | Status |
| --- | --- |
| MP3 | Supported |
| FLAC | Supported |
| WAV / PCM / ADPCM | Common files supported |
| OGG Vorbis | Supported |
| AAC (ADTS `.aac`) | Supported |
| M4A | Scanned only; the MP4 demuxer is not currently enabled |
| Opus | Scanned only; no built-in Opus decoder |

Rare codecs inside WAV / OGG containers may fail to play. A file that shows up in the library but won't play is a known limitation, not an interface bug.

## Building from source

### Prerequisites

- Windows 10/11
- Rust stable, MSVC toolchain
- Visual Studio Build Tools / C++ workload
- Node.js 18+ and pnpm
- WebView2 runtime

### Browser preview

`node serve.mjs --port 4310`

Open `http://127.0.0.1:4310`. Add `?nofx` to disable animations, or `?skin=walnut|dark|silver` to preview a skin.

### Desktop development

`pnpm dlx @tauri-apps/cli@2 dev`

### Windows installer

`pnpm dlx @tauri-apps/cli@2 build --bundles nsis`

The installer is output to `src-tauri/target/release/bundle/nsis/`. The NSIS configuration uses `installMode: "perMachine"`, so installation requires administrator authorization (UAC).

### macOS build

A macOS build must run on a Mac or a macOS GitHub Actions runner, producing a universal Intel + Apple Silicon DMG:

`npx --yes @tauri-apps/cli@2 build --bundles dmg --target universal-apple-darwin`

The repository includes a macOS build workflow (`.github/workflows/macos.yml`), triggerable from the Actions page, which uploads the `.dmg` as an artifact.

### Linux build

Best done on Linux or an Ubuntu GitHub Actions runner. Install WebKitGTK, libappindicator, librsvg, patchelf, and ALSA development packages first, then:

`npx --yes @tauri-apps/cli@2 build --bundles deb,appimage`

Linux packaging is less thoroughly verified than Windows and macOS. Builds you produce yourself have **no code signing by default**, and Windows may show a SmartScreen prompt on first run.

## Where data is stored

When the install directory is read-only for a regular user, runtime data is stored in:

`%LOCALAPPDATA%\StefMusic`

On macOS it lives in `~/Library/Application Support/StefMusic`; on Linux in `$XDG_DATA_HOME/StefMusic` or `~/.local/share/StefMusic`. The folder name keeps the upstream `StefMusic` so existing favorites, statistics, and preferences survive the rebrand.

## Privacy

LacquerMusic has no telemetry and never uploads your music files anywhere. By default, library paths, favorites, statistics, and preferences stay on your own computer. The optional online lyrics feature sends the current track's title and artist to the lyrics provider you choose; see [PRIVACY.md](PRIVACY.md).

## Known limitations

- M4A demuxing and Opus decoding are not yet complete, so those files are scanned into the library but may not play.
- Linux support is unverified, and the repository publishes no tested Linux build.
- System tray minimization is still experimental on Windows 11: the tray icon may land in the hidden-icon area (`^`) instead of the visible tray.
- Single-window Tauri app with a large `main.js`; further refactoring is welcome.
- This is version `0.3.0`, not a stable 1.x release.

## Acknowledgements

- The upstream project [Stefaniio/StefMusic](https://github.com/Stefaniio/StefMusic) and its author and contributors; everything here is built on their work.
- Tauri, Symphonia, rodio, lofty, image, rfd, and the Rust ecosystem.
- Demo audio and covers are generated by the scripts under `tools/`.

## License

MIT, see [LICENSE](LICENSE). This project retains the upstream original copyright notice. Third-party dependency notices are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
