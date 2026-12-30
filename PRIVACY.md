# Privacy

LacquerMusic 是本地优先的应用：不做遥测、不做统计上报、没有账号系统。

LacquerMusic is local-first. It does not include telemetry, analytics or an account
system. It does not include telemetry, analytics or an account
system.

## Local data

Depending on the build, data is stored in one of these locations:

- Portable Windows build: next to `LacquerMusic.exe`
- Installed Windows build: `%LOCALAPPDATA%\com.missyoubye.lacquer`
- macOS: `~/Library/Application Support/com.missyoubye.lacquer`
- Linux: `$XDG_DATA_HOME/com.missyoubye.lacquer` or `~/.local/share/com.missyoubye.lacquer`

This includes:

- `settings.json` (music folders, skin, volume, GPU preference, window size)
- `cover-cache/` and its thumbnail cache
- `webview-data/` (WebView2 profile data)
- Browser local storage used for favourites, playlists, statistics, language and
  interface preferences

Music files themselves are never copied into the app directory. The app only
stores their paths and metadata.

## Online lyrics

Online lyrics are optional. When enabled, the current track title and artist
may be sent to one of these services:

- LRCLIB (`lrclib.net`)
- lyrics.ovh (`api.lyrics.ovh`)
- vkeys (`api.vkeys.cn`), for NetEase/QQ Music lyric lookup
- a custom lyric source URL configured by the user

If online lyrics are disabled, the app only reads local `.lrc` files and
embedded lyrics.

## External links

The About page links to GitHub (the repository, this privacy note and the changelog). Opening a link uses the system browser. The app does not run
a web server or expose your library to the network.

## Deletion

To remove local app data, close LacquerMusic and delete the relevant
`%LOCALAPPDATA%\com.missyoubye.lacquer` or portable data directory. Uninstalling the
application does not automatically delete user data.

## Contact

For privacy questions, open an issue on the project repository.
