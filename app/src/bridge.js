/**
 * 平台桥接层：浏览器（开发）与 Tauri（桌面）共用同一套接口。
 * 新增在线音源时只需在这里加一个 provider。
 */

const T = globalThis.__TAURI__;
export const isDesktop = Boolean(T);

const invoke = (cmd, args) => T.core.invoke(cmd, args);

/* 封面走自定义协议 stefmedia://（Rust 端按需读文件并带缓存头） */
const mediaUrl = (p) => {
  if (!p) return null;
  if (!T) return p;
  const enc = encodeURIComponent(p);
  return /Windows/i.test(navigator.userAgent)
    ? `http://stefmedia.localhost/audio?p=${enc}`
    : `stefmedia://localhost/audio?p=${enc}`;
};

/* 内置演示曲目：桌面端未选择音乐文件夹时使用，
 * 浏览器里静态托管（无扫描接口）时也回落到这一套，避免空白曲库。 */
const DEMO = [
  { title: "松脂微光", artist: "漆木工坊", album: "木纹集", cover: "01", src: "01-resin-glow.wav" },
  { title: "灯下木纹", artist: "漆木工坊", album: "木纹集", cover: "02", src: "02-grain-lamplight.wav" },
  { title: "木屑与光", artist: "漆木工坊", album: "木纹集", cover: "03", src: "03-sawdust-light.wav" },
  { title: "雨落漆盘", artist: "漆木工坊", album: "雨漆", cover: "04", src: "04-rain-on-lacquer.wav" },
  { title: "屋檐滴水", artist: "漆木工坊", album: "雨漆", cover: "05", src: "05-eaves-drip.wav" },
  { title: "深褐天空", artist: "漆木工坊", album: "雨漆", cover: "06", src: "06-umber-sky.wav" },
  { title: "铜针与尘", artist: "漆木工坊", album: "针与尘", cover: "07", src: "07-brass-needle.wav" },
  { title: "慢速黄昏", artist: "漆木工坊", album: "针与尘", cover: "08", src: "08-slow-dusk.wav" },
  { title: "静止的转盘", artist: "漆木工坊", album: "针与尘", cover: "09", src: "09-still-platter.wav" },
  { title: "旧巷回声", artist: "漆木工坊", album: "归零", cover: "10", src: "10-alley-echo.wav" },
  { title: "午夜刻痕", artist: "漆木工坊", album: "归零", cover: "11", src: "11-midnight-etch.wav" },
  { title: "归零", artist: "漆木工坊", album: "归零", cover: "12", src: "12-return-to-zero.wav" },
];

function demoItems() {
  const base = new URL("../assets/demo/", import.meta.url);
  return DEMO.map((d, i) => ({
    id: `demo${i}`,
    title: d.title,
    artist: d.artist,
    album: d.album,
    cover: new URL(`covers/${d.cover}.webp`, base).href,
    src: new URL(`audio/${d.src}`, base).href,
    duration: null,
    demo: true,
  }));
}

export const bridge = {
  async settings() {
    if (!T) return {};
    try {
      return await invoke("load_settings");
    } catch {
      return {};
    }
  },

  async saveSettings(patch) {
    if (!T) return;
    const cur = await bridge.settings();
    await invoke("save_settings", { settings: { ...cur, ...patch } });
  },

  async saveUserData(content, filename) {
    if (!T) return null;
    try {
      return await invoke("save_user_data", { content, filename });
    } catch {
      return null;
    }
  },

  async pickFolder() {
    if (!T) return null;
    try {
      return await invoke("pick_folder");
    } catch {
      return null;
    }
  },

  /* 封面缓存目录：默认在安装目录的 cover-cache，可自定义 */
  async coverCachePath() {
    if (!T) return "";
    try {
      return await invoke("cover_cache_path");
    } catch {
      return "";
    }
  },

  async pickCoverDir() {
    if (!T) return null;
    try {
      return await invoke("pick_cover_dir");
    } catch {
      return null;
    }
  },

  openCoverDir() {
    if (!T) return;
    invoke("open_cover_dir").catch(() => {});
  },

  async trackLyrics(path) {
    if (!T || !path) return null;
    try {
      return await invoke("track_lyrics", { path });
    } catch {
      return null;
    }
  },

  /* 下载在线封面到本机缓存；返回可直接显示的地址与真实文件路径 */
  async fetchCover(id, url) {
    if (!T || !id || !url) return null;
    try {
      const path = await invoke("fetch_cover", { id, url });
      return path ? { path, url: mediaUrl(path) } : null;
    } catch {
      return null;
    }
  },

  openUrl(url) {
    if (T) {
      return invoke("open_url", { url }).catch(() => {
        const native = globalThis.__TAURI_INTERNALS__;
        if (native?.invoke) return native.invoke("open_url", { url });
        window.open(url, "_blank", "noopener");
      });
    }
    window.open(url, "_blank", "noopener");
  },

  /** 返回曲目列表。桌面端优先扫描设置里的音乐目录，否则用内置演示曲。 */
  async library() {
    if (!T) {
      // 本地开发服务器提供 /api/tracks；纯静态托管时没有该接口，回落到内置曲库
      try {
        const res = await fetch("/api/tracks");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data?.items) && data.items.length) return data.items;
        }
      } catch {}
      return demoItems();
    }
    const s = await bridge.settings();
    const dirs = Array.isArray(s.music_dirs) && s.music_dirs.length
      ? s.music_dirs
      : s.music_dir
        ? [s.music_dir]
        : [];
    if (dirs.length) {
      try {
        const tracks = await invoke("scan_library", { dirs });
        return tracks.map((t) => {
          const isUrl = /^https?:|^data:|^blob:|^stefmedia:/.test(t.cover || "");
          return {
            ...t,
            // 原始本地封面路径：系统媒体 UI 的缩略图要用真实文件路径，不能用 stefmedia:// URL
            coverPath: isUrl ? null : t.cover || null,
            src: mediaUrl(t.src),
            cover: isUrl ? t.cover : mediaUrl(t.cover),
            duration: t.duration ?? null,
            lyrics: t.lyrics ?? null,
          };
        });
      } catch (err) {
        console.warn("scan failed", err);
      }
    }
    return demoItems();
  },

  window(action) {
    if (!T) return Promise.resolve();
    const map = { minimize: "win_min", tray: "win_hide_to_tray", close: "win_close" };
    const cmd = map[action];
    return cmd ? invoke(cmd) : Promise.resolve();
  },

  drag() {
    if (!T) return;
    invoke("win_drag").catch(() => {});
  },

  setTopmost(on) {
    if (!T) return;
    invoke("win_set_topmost", { on }).catch(() => {});
  },

  setFullscreen(on) {
    if (!T) return Promise.resolve();
    return invoke("win_set_fullscreen", { on }).catch(() => {});
  },

  /* ---------- 系统媒体控制（Windows SMTC） ---------- */
  /* 只负责把状态发给 Rust；真实 WinRT 调用在 smtc.rs 里，浏览器里自动空转 */
  smtc: {
    meta(m) {
      if (!T || !m) return;
      invoke("smtc_meta", {
        title: m.title || "",
        artist: m.artist || "",
        album: m.album || "",
        cover: m.cover || null,
      }).catch(() => {});
    },
    playing(on) {
      if (!T) return;
      invoke("smtc_playing", { playing: !!on }).catch(() => {});
    },
    timeline(pos, dur) {
      if (!T) return;
      invoke("smtc_timeline", { pos: Number(pos) || 0, dur: Number(dur) || 0 }).catch(() => {});
    },
  },

  /* 订阅系统媒体键（播放/暂停/上一首/下一首/停止），返回取消订阅函数 */
  onSmtcControl(fn) {
    const ev = T && T.event;
    if (!ev || typeof fn !== "function") return () => {};
    let un = null;
    ev
      .listen("smtc-control", (e) => fn(e.payload))
      .then((f) => {
        un = f;
      })
      .catch(() => {});
    return () => {
      try { if (un) un(); } catch {}
    };
  },
};
