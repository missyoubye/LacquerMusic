# Changelog

## 0.3.0 - 2026-12-31

Full visual rebuild and rebrand as **LacquerMusic (漆木唱盘)**.

- **Name pinned**: window title, tray tooltip and menu, About page, exports and CI
  artifact names now say `LacquerMusic`. The home-screen wordmark is part of the
  hardware look, so the double-click rename entry is removed and the signature
  plate is read-only. Bundle identifier and on-disk data directory stay as
  `com.stefmusic.player` / `StefMusic` so existing libraries survive.
- **New style layer `app/styles/redesign.css`** (loaded after `theme.css`, every
  selector scoped under `#stage`) carrying the whole 0.3 look: three chassis
  materials with brass inlays, a thicker platter with a square-dot strobe ring,
  black carbon tonearm with a disc headshell and brass bearing, knurled brass
  knobs, pill switches with brass caps and indicator lines, squircle transport
  keys, brass fader handle, capped progress groove, and a dark control sub-panel.
- **Layout**: every control on the right-hand panel repositioned (wordmark,
  dot-matrix display, fullscreen / EQ keys, knob and step LEDs, three switches,
  transport, fader, progress, favorite, queue); the old `theme.css` material layer
  that fought this design was removed.
- **Ivory skin dropped**: only `walnut` (deep walnut, new default), `dark`
  (graphite) and `silver` (brushed aluminium) remain; an old saved `white` value
  now falls back to `walnut` through a whitelist in `applyTheme()`.
- **"Cabinet" is now "drawer"** in every UI string and translation key; shelves,
  drag-and-drop, organize mode and drawer-scoped advance are untouched. Sleeves
  gained a cardboard frame with a brass inlay.
- **Preferences** regrouped into Appearance / Library / Playback / Lyrics / Notes
  with two-column cards, full-width dropdowns and buttons, brass group rules and
  a styled scrollbar; entries were renamed to match the new vocabulary.
- **Fullscreen** is now a brass picture frame with an inner hairline.
- **About page**: rebuilt intro card and runtime table, a single repository link
  (this repo), and an optional support block that shows
  `app/assets/support/reward.png` when present.
- **Icons regenerated** in walnut and brass (`tools/gen-icons.py`); the script's
  full-canvas disc paste bug that flattened the chassis to graphite was fixed.
- **Docs**: README / README.en rewritten with three theme previews and the new
  screen shots under `docs/screenshots/`.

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
