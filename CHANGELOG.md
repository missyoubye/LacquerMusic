## Unreleased

- **合成层去常驻**：`#stage` 与机壳 `.deck` 原来常驻 `will-change: transform`，等于在 GPU 里
  永久各留一张完整尺寸纹理；舞台的缩放只在窗口尺寸变化时发生，机壳右移有 0.62 s 的 transform
  过渡，两者都由合成器临时提升即可，因此去掉常驻声明（另删掉一处 12px 小字上无意义的一条）。
  实测主界面合成层 20 → 18、带纹理层 16 → 14、纹理面积 8.8 → 7.8 Mpx；抽屉打开 31 → 27 层、
  25 → 23 层、12.8 → 10.7 Mpx。
- **次界面不再每帧重采样滤镜**：抽屉的专辑背景原来用 `blur(28px)` 盖住 0.92 Mpx 的舞台，
  转盘每转一帧就要重算一次；改成把封面压成 28 px 小图再拉满整幅，靠双线性放大出同样的虚化，
  这张滤镜层直接消失。同时去掉均衡器底部工具条的 `backdrop-filter`（换更实的半透明底）、
  封套扇面里最前面那张多余的 `blur(0px)`，并把封套子件压平，避免每张封套多开三层。
  实测：抽屉打开时滤镜面 15 → 12、滤镜面积 1.39 → 0.37 Mpx，合成层 31 层 / 纹理面积 12.8 Mpx 不变，
  抽屉界面截图像素差为 0。

# Changelog

## Unreleased

Materials, third pass: the balance knob stops being a CSS drawing.

- **EQ knob cut from a photographed plate**: the domed CSS cap never read as a
  turned metal part on a 140px disc. The knob face is now a real brass knob
  photographed from above, cropped to the measured centre (204, 204) and radius
  199 with a 1.6px feathered alpha edge, and painted 1:1 into a 600px plate
  (`assets/knob/knob-face.webp`). The «ROTATE» legend that came with the photo is
  removed by a polar blurred patch, then the grain is repaired from a clean band
  above it so no smudge is left behind. The domed cap, collar, step ring and the
  CSS rim light are switched off; the engraved `Equalizer`, the green capsule
  LED and the 1–4 step ring keep sitting on top of the plate.
- **Flat top edge fixed**: the previous plate was cropped as a square from (2, 2)
  while the disc's real edge wanders between 192 and 201.5px by angle, so the top
  rim ran outside the crop and the round mask sliced it into a straight line. The
  crop now follows the measured centre and radius, and the same alpha edge feeds
  all three skins.
- **Brass reaches the rest of the machine**: two plates are derived from the same
  photograph — `brass-flat.webp`, with the wide step shading divided out radially
  so only the turn grain and the specular remain, and `brass-strip.webp`, the
  outer ring unwrapped into a 1500×200 strip for rectangular parts. They carry the
  arm bearing and its brass ball, the counterweight, the cartridge and the
  record's centre label; the label keeps each cover's own hue and saturation and
  takes its lightness from the plate. `plate-turned.webp` is gone.
- **Machined highlight on the arm tube**: the tube was one flat gradient. A
  nine-stop `armSpecGrad` now runs along its length through three stacked passes
  — a 12px blurred bloom, a 4.4px specular line and a 1.5px core — so the tube
  catches light where it turns.
- **Nameplate in cocoa leather**: the turned brass plate is replaced by a leather
  pad, its grain rendered at 1:1 for the 596×72 plate (`leather-cafe.webp`) — the
  cell walls are found from the gap between the nearest and second-nearest seed
  distances, then motting, a horizontal crease and fine grain are stacked on top.
  A wax-thread stitch runs 8.5px inside the edge (dashed SVG rect, 8/6.4 pitch,
  round caps, one stitch-shadow), and the signature is hot-stamped cream rather
  than engraved dark, which would have sunk into the leather. Empty, hover and
  editing states follow the new surface.

## 0.3.1 - 2026-12-31

First release with built packages — installer, portable zip and source zip —
published on the Releases page.

- **Spectrum drops below the signature**: the nameplate columns went from a 0.66
  wash to 0.24, so they no longer compete with the hot-stamped wordmark. The bars
  are 30 columns of 5px cells with a 2px gap, screen-blended, and the auto gain
  now follows the peak instead of the mean with an extra power curve, which
  widens the gap between loud and quiet passages. The per-column reflection is
  gone: on a 72px plate it always read as a second row of lamps on the stitching.
- **Dial counts from 0**: the numbers under the equalizer knob read 0/1/2/3 so
  they line up with the four presets (`0 直通 / 1 / 2 / 3`); the toast follows.
- **Memory becomes a switch**: the process tree sat at 400–500 MB, almost all of
  it Chromium's runtime multiplied across browser, renderer and GPU processes,
  and tightening V8 heap, cache and tiling flags changed nothing (404 MB). The
  single-process WebView folds the renderer and GPU threads into the browser
  process and measures 295 MB, but it also made the platter and the drawer
  stutter, so it ships as **低内存模式** in Settings → 外观, default off. The
  remaining flags are the ones that only help: a 256/32 V8 heap instead of the
  96/8 that provoked a GC pass per frame, and no low-resolution tiling or GPU
  memory budget, neither of which moved the footprint. `STEF_WEB_ARGS` still
  appends extra switches for measurements without a rebuild.

Second pass on the 0.3.0 chassis: layout, type, materials and copy.

- **Skin names**: the three themes now read 深胡桃 / 星墨金 / 雪花砂
  (deep walnut / star ink gold / frosted silver) in the settings list and the
  about chips, with matching i18n entries.
- **Layout (plan B)**: panel re-set to 364×740 at x=812; wordmark, dot-matrix
  display, mini keys, knob anchor, step LEDs, switches, transport, fader,
  progress groove, favourite and queue all re-anchored on a 24px baseline grid.
  The bottom row now holds three equal 54×52 keys (favourite / queue / waveform).
  Platter scaled to 596px, tonearm shifted left 154px, leaving 31px of clearance
  between the counterweight and the panel edge.
- **Brass nameplate**: a lathe-turned brass plate (596×72, the width of the
  platter) sits under the round «我的» key, which overlaps its head. The plate is
  turned around the platter spindle so no turning centre ever shows, carries a
  milled border groove 9px in from the edge, and the default line
  «听雨入木 留声成纹» (the two halves spaced, not comma-joined) is engraved 34px deep-on-brass. The plate itself only
  displays it: the signature is typed under Settings → Appearance → «铭牌签名»,
  previews live, saves on Enter or blur, 24-character cap, persisted through
  `bridge.saveSettings({ signature })` — clicking the plate no longer edits it.
- **Waveform on the plate**: a new key in the bottom row toggles a light
  76-bar waveform that is soft-lighted straight onto the nameplate; state is
  persisted through `bridge.saveSettings({ wave })` and `localStorage`. The bars
  are driven by the live spectrum: a 40-band RBJ band-pass bank
  (`src-tauri/src/specbank.rs`) tapped after the EQ through a rodio source
  (`src-tauri/src/spectrum.rs`), published as `audio_spectrum` and smoothed plus
  auto-gained in the UI thread; browser builds analyse the media element instead.
- **Accent colour reaches the panel again**: the redesign had hard-coded brass
  gradients over the progress fill, the progress head and the fader fill, so the
  seven accent presets changed nothing. Those rules now derive their colours from
  `--accent` with `color-mix`, and the "on" states of the settings buttons, the
  playback-mode keys and the letter index follow it too; the first preset is the
  original brass, so the default look is unchanged.
- **Lyric colour and typeface**: two new rows under Settings → Appearance. Eight
  lyric colours (off-white … sprout green) drive `--lyric-col`, with the active
  line lifted one step through `--lyric-col-active`; four typefaces drive
  `--lyric-font` — system sans, LXGW WenKai, Noto Sans SC and Zhi Mang Xing.
  Both new faces are OFL 1.1, subset to GB2312 plus Latin and punctuation with
  `pyftsubset` (1.6MB and 1.1MB of woff2) and shipped inside the bundle, so the
  lyrics never reach for the network.
- **Lyrics stay on the black**: the fan is now centred on the platter's centre
  (the CSS scale had moved the disc but not the fan) and clipped by a ring mask
  that excludes the centre label and everything outside the strobe dots, so the
  artwork in the middle is never covered.
- **App icon redrawn**: the old icon was a flat vector disc on a wooden
  square, with a thin tonearm and an abstract label mark. The new one is built
  from the app's own materials — the walnut photograph behind the tile, CSS
  grooves on black lacquer, the turned-brass demo cover as the label, and the
  tonearm with a knurled counterweight and a proper headshell — so the icon
  reads as the same machine at 1024 and still resolves at 32. `icon.ico` (7
  sizes), `icon.icns`, `icon.png`, `128x128@2x`, `128x128`, `64x64` and the
  tray's `32x32` are all derived from one 1024 master.
- **Icon proportions and depth**: on the first pass the arm stopped halfway
  across the record and the counterweight sat far out on the wood, which read as
  a deformed stub. The arm now measures 1.1 × the record radius and runs from a
  bearing at 1.14 R to a stylus half a radius out, so the shell lands beside the
  label the way the earlier vector did, and the platter grew back to fill the
  tile. The tile kept a bevel (lit top-left edge, shadowed bottom-right), the
  record gained a 9px edge that shows below it, the counterweight is drawn as a
  cylinder with a separate side, and the cartridge is a bevelled brass block.
  `tools/icon.html` is the master render (run it through a headless browser at
  1024) and `tools/gen-icons.py` derives every size from `tools/icon-source.png`.
  The old set also carried opaque white in its rounded corners, because the page
  had no transparent backdrop; corners are transparent now.
- **Nameplate grain matched to the disc**: the plate ground was a
  `repeating-radial-gradient` with a 5.6px period, which read as a few heavy
  arcs across 72px of plate. It is now a single 1192×144 turned-brass texture
  (`assets/textures/plate-turned.webp`, rendered offline at 3.4px / 1.7px
  tool-mark periods around a centre 7200px above the plate, with an uneven
  spindle speed, radial scuff noise and a specular sweep), with the brass run
  baked into the image so the plate keeps its existing colours. The two radial
  gradients that add the top-left sheen and the right-end falloff stay in CSS.
- **Plate highlight dialled back**: the top-left sheen plus the brightest step
  of the brass run read as a blown patch behind the signature. The highlight
  stops in the baked texture were pulled down about 8%, the specular amplitude
  halved and the CSS sheen layer cut from 0.26 to 0.12 alpha; the plate keeps
  its colours, the hot spot just stops glowing.
- **The record reads as turning**: only the centre label used to move, because
  the black ring is concentric grooves and its rotation is invisible. A layer
  inside the ring now turns with the disc (`#stage .vinyl-marks`), built only
  from light: a 74° lamp reflection plus two off-centre soft patches on a
  slightly dished surface, masked to stay between the label and the strobe
  dots. No scratches, no dust. The static `.sheen` remains the light source.
- **EQ knob reads as a knob**: the balance knob on the right-hand panel was a
  pale flat cap sitting inside a collar, which read as a dish sunk into the
  sub-panel. Its cap is now domed — specular up at 38% 21%, the brass falling to
  a dark rim by the bottom right — and it sits on a dark cylinder wall that drops
  a short shadow right and down instead of the old engraved ring. The turned
  rings on the cap stay, at two-thirds their earlier strength, so they follow the
  lighting rather than flattening it. The round menu / «我的» / drawer buttons are
  untouched.
- **Gold-foil certification seal**: the note ornament was replaced for good by
  a gold-ink seal printed onto the deck at 661/724 (114×114, rotated −6°), with
  no emboss and no drop shadow: a texture-driven ink layer masked by the seal
  vector (`screen` on walnut/graphite, `multiply` on aluminium) and two separate
  DOM text layers for the centre version and the sub-label. The centre number is
  fed from `APP_VERSION`, so it follows every release, and the disc label art was
  rebuilt from a brushed-brass plate while keeping each cover's own hue.
- **Tonearm shadow**: the cast shadow under the tube was a single hard-edged
  stroke offset down-right, which read as a grey strip lying beside the arm. It
  is now two paths — a wide ambient layer (44px, blurred 9) and a tighter
  contact layer (26px, blurred 4) — both masked by a horizontal gradient that
  fades to nothing over 42px away from the tube, so light reads as coming from
  the upper left and the arm lands on the deck as a penumbra. The offsets are
  baked into the path data rather than set through `transform`, because a mask
  on the element is resolved in its own translated space — with `transform` the
  fade started ~12px too far right and both layers sat at full strength where
  the tube meets the deck, which read as solid black. A 1.6px cream rim light on
  the tube's shaded edge keeps the arm from merging with its own shadow. Both
  filters are static and re-use the tube's angle, so playback still rotates a
  cached raster rather than re-running the blur.
- **Platter raised / arm shortened**: the platter sits 40px higher (126–722) so
  the deck reads less crowded, the tonearm tube and elbow were shortened by the
  same 40px, and `ARM_MIN` was re-derived (12°→15°) so the stylus still lands
  inside the record edge.
  Two OFL handwriting faces ship as woff2 subsets: Zhi Mang Xing (GB2312 subset,
  2.2MB) and Dancing Script (Latin subset, 42KB), both at regular weight only.
- **New cartridge**: titanium headshell with an inset window, brass cartridge
  body, two mounting screws, hair-thin cantilever, white stylus tip and a side
  finger lift.
- **Traces page**: the stats page is now «听痕» (EN: Traces); the four cards read
  as listening time; the chart became grooved spectrum bars (milled slot + brass
  level, per-skin gradients). Card labels, range options and the empty state
  were rewritten to match.
- **Favourites cover**: the pink glass heart is replaced by a dark brass plate
  with an embossed heart, brushed metal and lathe-turned rings.
- **Library fix**: twelve demo tracks exist on disk but only three were listed;
  the manifest now matches the files one-to-one, and the browser build falls
  back to the built-in library when no scan endpoint answers (plain static
  hosting used to show an empty library).
- **Demo media**: tracks and covers regenerated by `tools/gen-demo-media.py`
  under the project's own titles (4 records, 12 tracks), warm walnut/brass
  palettes, 22.05kHz mono to keep the repo light.
- **Copy**: README, README.en, changelog, privacy note, about page and package
  metadata rewritten in the project's own voice; the app version is 0.3.1 and
  the bundle identifier is `com.missyoubye.lacquer`.

## 0.3.0 - 2026-12-31

Full visual rebuild and rename to **LacquerMusic (漆音)**.

- **Name pinned**: window title, tray tooltip and menu, About page, exports and CI
  artifact names all say `LacquerMusic`. The home-screen wordmark is part of the
  hardware look, so the double-click rename entry is gone.
- **New style layer `app/styles/redesign.css`** (loaded after `theme.css`, every
  selector scoped under `#stage`): three chassis materials with brass inlays, a
  thicker platter with a square-dot strobe ring, a black carbon tonearm with a
  disc headshell and brass bearing, knurled brass knobs, pill switches with brass
  caps, squircle transport keys, a brass fader handle, a capped progress groove
  and a dark control sub-panel.
- **Layout**: every control on the right-hand panel repositioned; the older
  material layer that fought this design was removed.
- **Skins**: walnut (deep walnut, new default), graphite and brushed aluminium.
  The ivory skin was dropped.
- **"Cabinet" is now "drawer"** in every UI string and translation key; shelves,
  drag-and-drop, organise mode and drawer-scoped advance are untouched.
- **Preferences** regrouped into Appearance / Library / Playback / Lyrics / Notes.
- **Fullscreen** is a brass picture frame with an inner hairline.
- **About page**: rebuilt intro card and runtime table, one repository link, and
  an optional support block.
- **Icons regenerated** in walnut and brass by `tools/gen-icons.py`.

## 0.2.0 - 2026-12-30

Rebranded and re-skinned as **EchoDeck (回声唱盘)**.

- Renamed everywhere users can see it: window title, tray menu and tooltip,
  About page, exports (`EchoDeck-userdata-*.json`) and CI artifact names.
  `productName` is now `EchoDeck`; the bundle identifier and the on-disk data
  directory are intentionally unchanged so existing libraries, cabinets and
  preferences survive the upgrade.
- New material layer in `app/styles/theme.css`: four chassis finishes (brushed
  graphite / deep walnut / brushed aluminium / ivory) on top of the existing
  skins, a slim machined brass inlay around the platter, brass spindle,
  counterweight, arm base and knob rings, champagne transport buttons, fader
  knob, round buttons and toggle caps (chrome variants are kept for the pale
  skins), an amber-brass accent (`#d98a35`) replacing rose red, a darkened
  vinyl with warm reflections, engraved serif signature plate, and a dot-matrix
  display with a copper bezel, a glass reflection and a light-on-dark variant
  for the pale skins.
- Regenerated the icon set in graphite and brass (`tools/gen-icons.py` now also
  writes `128x128@2x.png`, `64x64.png` and `icon.icns`).
- The signature plate defaults to `EchoDeck`; double-clicking it still lets you
  type your own name.

## 0.1.4 - 2026-12-30

The "Support" page became an "About this software" page; the tipping block is gone.

- The third page of the "Mine" panel (`V`) is now **关于 / About** instead of 支持,
  showing the app version (read from Tauri at runtime, with a bundled fallback),
  runtime info, links to the repository / upstream / privacy note / changelog, and
  the author credits.
- The voluntary tipping card, the WeChat reward QR image and its expand / collapse
  control were removed; no tipping, paid or unlock entry exists anywhere in the UI.
  The unused `assets/support/wechat-reward-*.png` files are left in place for
  historical reasons and are no longer referenced.
- The context menu entry, the `V` shortcut, the page-switch knob index and the
  shortcut guide all point at the renamed page; `?minePage=about` still works for
  debugging.
- English strings were updated accordingly; `src-tauri/tauri.conf.json` and
  `src-tauri/Cargo.toml` now report 0.1.4.

## 0.1.3 - 2026-12-30

Cabinet-aware album advance, plus a one-track / list repeat choice.

- New "Album advance" setting (`stef.albumScope`): `cabinet` walks the albums of
  the current cabinet in shelf order and wraps back to the cabinet's first album
  without ever crossing into another cabinet; `cabinetNext` chains cabinets (last
  cabinet wraps to the first); `library` keeps the previous global album order.
  Empty albums, such as "Favorites" with nothing liked yet, are skipped instead of
  stalling playback at the head of a cabinet.
- The silver repeat switch keeps its single job (repeat on / off). The repeat
  arrow beside it is now clickable and switches between one-track repeat and list
  repeat (repeat the current album), with a `1` badge for one-track repeat; it
  never changes the switch state. `stef.repeatMode` is persisted, and the choice
  is mirrored by the U / C / P buttons of the playlist view (C = repeat on + list).
- `S.repeat` used to mean both "repeat enabled" and "repeat one track"; the two
  are now separate, so turning list repeat on no longer restarts the same track.
  `stef.albumMode` is persisted as well.
- The decision logic lives in `app/src/queue.js` as a pure function, covered by
  `app/tests/queue.test.mjs`.

## 0.1.2 - 2026-12-29

Album-ordered playback queue and library robustness pass.

- Library scanning now orders tracks album-first (album -> disc -> track), so
  albums stored in one folder no longer interleave during non-shuffle playback,
  and the album play modes (next album / repeat album / stop) work as intended.
- Track IDs now come from a tag fingerprint (title / artist / album / duration)
  instead of the file path, so renaming or moving a file no longer loses cover
  cache, favourites or play statistics. Files without tags still fall back to
  the path hash.
- M4A (MP4) demuxing enabled via symphonia `isomp4` + `alac`; OGG container and
  PCM decoding also enabled. Opus removed from scanned extensions because
  symphonia 0.5 ships no Opus decoder (it used to be scanned but never played).
- Rust unit tests for album ordering and ID generation; CI now runs `cargo test`
  and `cargo clippy`, plus a dependency-free frontend test.
- Added a Linux build workflow (deb + AppImage).

## 0.1.1 - 2026-12-28

Windows media-key integration and cover improvements.

- System media transport controls (SMTC): transport buttons, metadata and
  timeline are reported to the Windows media UI, and media keys drive playback.
- Automatic online cover fetch on playback; embedded covers are never
  overwritten, and the cover source follows the lyric source priority.
- New icon set: matte silver chassis redraw, supplied from 16 to 256 px with
  each size rendered independently.

## 0.1.0 - 2026-12-06

Initial public source snapshot.

- Tauri v2 desktop shell and native Rust audio playback.
- Local library scanning, multi-folder support and demo fallback library.
- Turntable UI, vinyl colours, album cabinet, playlist and fullscreen modes.
- Global search, favourites, statistics, lyric view and online lyric sources.
- Chinese / English UI.
- Dark, white, walnut and silver skins.
- Cover thumbnails, lazy loading, lazy local lyrics and search result limiting.
- Optional GPU acceleration setting and remembered window size.
- Windows per-machine NSIS installer and portable ZIP release artifacts.
