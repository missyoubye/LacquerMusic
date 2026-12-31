/* UI translation layer.
 * Song titles, artist names, album names and user-created drawer names are
 * deliberately not translated; only interface chrome goes through this map. */

export const LANG_KEY = "stef.lang";

export function getInitialLang() {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "zh";
  } catch {
    return "zh";
  }
}

export const EN = {
  // Search
  "全局搜索": "Global Search",
  "搜索所有抽屉里的歌曲、歌手、专辑": "Search songs, artists and albums in all drawers",
  "没有找到匹配的歌曲": "No matching songs",
  "抽屉里还没有歌曲": "No songs in the drawers yet",
  "↑ / ↓ 选择 · Enter 播放第一首 · Esc 退出": "↑ / ↓ Select · Enter Play first · Esc Close",
  "最近常听": "Recently played",
  "检索本专辑歌曲": "Search this album",

  // Playlist / drawer
  "播放列表": "Playlist",
  "抽屉": "Drawer",
  "全部专辑": "All albums",
  "添加乐库": "Add library",
  "整理抽屉": "Organize drawer",
  "进入这个抽屉": "Open this drawer",
  "在底部新建抽屉": "New drawer at bottom",
  "重命名抽屉": "Rename drawer",
  "删除这个抽屉": "Delete drawer",
  "回到当前播放": "Back to current track",
  "编辑当前专辑": "Edit album",
  "播完此专辑，播放下一专辑": "Play next album after this one",
  "此专辑循环": "Loop this album",
  "列表循环：此专辑播完从头再来": "List repeat: restart this album after its last track",
  "循环方式：单曲循环": "Repeat mode: one track",
  "循环方式：列表循环": "Repeat mode: list",
  "播完此专辑，按播放范围播下一张": "Next album after this one, following the album advance scope",
  "播完此专辑停止": "Stop after this album",
  "我的喜欢": "Favorites",

  // Mine
  "听痕": "Traces",
  "今日收听": "Today",
  "本周收听": "This week",
  "本月收听": "This month",
  "本年收听": "This year",

  "收听时长": "Listening time",
  "本周": "This week",
  "本年": "This year",
  "历年": "All years",
  "设置": "Settings",
  "灰白": "Off white",
  "纯白": "White",
  "暖金": "Warm gold",
  "青瓷": "Celadon",
  "雾蓝": "Mist blue",
  "藕粉": "Lotus pink",
  "淡紫": "Soft violet",
  "芽绿": "Sprout green",
  "歌词颜色": "Lyric color",
  "歌词字体": "Lyric font",
  "系统黑体": "System sans",
  "霞鹜文楷": "LXGW WenKai",
  "思源黑体": "Noto Sans SC",
  "志莽行书": "Zhi Mang Xing",
  "歌词沿唱片半径排布；颜色与字体只作用于盘面上的歌词，不改界面其他文字。":
    "Lyrics run along the record's radius; colour and typeface apply to the lyrics only, nothing else in the interface.",
  "铭牌签名": "Nameplate signature",
  "机身下沿黄铜铭牌上的手写签名，最多 24 字；留空恢复默认文案。": "The handwritten line engraved on the brass plate along the lower deck — 24 characters max, clear it to restore the default.",
  "在设置里留下你的签名": "Your signature — set it in Settings",
  "听雨入木，留声成纹": "听雨入木，留声成纹",
  "最常播放": "Most played",
  "还没有收听记录": "No play history yet",

  // Settings
  "语言 / Language": "Language",
  "音乐库位置": "Music library",
  "添加文件夹": "Add folder",
  "皮肤": "Theme",
  "曜石黑": "Obsidian",
  "深胡桃": "Deep Walnut",
  "星墨金": "Star Ink Gold",
  "雪花砂": "Frosted Silver",
  "银灰": "Silver",
  "强调色": "Accent",
  "内存优化": "Memory saver",
  "GPU 加速": "GPU acceleration",
  "开启后动画更流畅，但内存/显存占用更高；关闭可降低占用。更改后需重启应用。集成显卡会共享系统内存，任务管理器中可能表现为更高内存。": "Enabled: smoother animation but higher RAM/VRAM use. Disabled: lower memory use, less smooth animation. Restart required. Integrated GPUs share system RAM, which may appear as higher process memory in Task Manager.",
  "擦擦音效": "Scratch sound",
  "搓碟音效": "Scratch sound",
  "未选择": "Not selected",
  "默认": "Default",
  "简化唱片封面": "Simplified record label",
  "播放淡入淡出": "Playback fade",
  "次界面专辑背景": "Album background",
  "显示抽屉内专辑名称": "Show album names in drawers",
  "在线歌词": "Online lyrics",
  "关闭": "Close",
  "无内置歌词时使用": "When no embedded lyrics",
  "全部使用": "Always",
  "歌词源": "Lyrics source",
  "自动（国内源优先）": "Auto (CN sources first)",
  "网易云音乐（vkeys）": "NetEase (vkeys)",
  "QQ音乐（vkeys）": "QQ Music (vkeys)",
  "在线歌词会缓存到本机，已下载的歌词断网也能显示。": "Online lyrics are cached locally and remain available offline.",
  "自定义歌词源": "Custom lyrics sources",
  "添加": "Add",
  "保存": "Save",
  "取消": "Cancel",
  "随机播放范围": "Shuffle scope",
  "当前专辑内": "This album",
  "当前隔层内": "This shelf",
  "整个音乐库": "Entire library",
  "专辑播放范围": "Album advance",
  "同抽屉循环（不出本抽屉）": "Same drawer only",
  "跨抽屉顺序播放": "Drawer by drawer",
  "全部专辑顺序": "Whole library",
  "「播完此专辑播下一张」按这里的范围续播：同抽屉循环只在本抽屉里按顺序走，播完回到本抽屉第一张；跨抽屉顺序会一个抽屉接着一个抽屉，最后一个抽屉播完回到第一个。单曲循环 / 列表循环时不受影响。":
    "\"Play next album\" follows this scope: Same drawer only walks the albums of the current drawer and wraps back to its first album; Drawer by drawer moves on to the next drawer and wraps from the last one back to the first. Single-track and list repeat ignore it.",
  "窗口置顶": "Always on top",
  "开启": "On",
  "用户数据": "User data",
  "导出用户数据": "Export user data",
  "导出": "Export",
  "导入用户数据": "Import user data",
  "导入": "Import",
  "清空用户数据": "Clear user data",
  "清空": "Clear",
  "快捷键": "Shortcuts",
  "快捷键说明（点击展开）": "Shortcut guide (click to expand)",
  "已开启": "On",
  "已关闭": "Off",

  // About
  "作者": "Authors",
  "关于本软件": "About",
  "关于": "About",
  "运行信息": "Runtime",
  "应用版本": "App version",
  "运行环境": "Environment",
  "界面技术": "UI stack",
  "音频引擎": "Audio engine",
  "开源许可": "License",
  "源码仓库": "Source repository",
  "隐私说明": "Privacy",
  "更新日志": "Changelog",
  "复制仓库链接": "Copy repository link",
  "作者与致谢": "Authors & credits",
  "AI 辅助开发": "AI-assisted development",
  "本地优先的黑胶唱机式桌面播放器：胡桃木机身、黄铜嵌线与刻纹控件，唱盘、唱臂、点阵显示屏与扇形歌词，支持抽屉整理与按抽屉顺序续播。": "A local-first desktop player shaped like a vinyl turntable: walnut chassis, brass inlays and knurled controls, with a platter, tonearm, dot-matrix display, a fan-shaped lyric view, album drawers and drawer-scoped album advance.",
  "歌词、曲库与界面偏好默认保存在本机；启用在线歌词时，仅把当前歌曲的歌名和歌手发送给所选歌词服务。全部功能在本机可用：无账号、无内购、无解锁。": "Lyrics, library and UI preferences stay on this machine. When online lyrics are enabled, only the current title and artist are sent to the chosen lyrics provider. Every feature runs locally: no account, no in-app purchase, no unlock.",
  "零构建 · HTML / CSS / ES Module": "No build step · HTML / CSS / ES Module",
  "链接": "Links",
  "LacquerMusic · 拟物风格黑胶唱机": "LacquerMusic · A skeuomorphic turntable player",

  // Window / main controls
  "播放列表 (Tab)": "Playlist (Tab)",
  "我的 (Z)": "Mine (Z)",
  "全局搜索 (Z)": "Global Search (Z)",
  "最小化": "Minimize",
  "上一首 (Q / PgUp)": "Previous (Q / PgUp)",
  "播放 / 暂停 (Space)": "Play / Pause (Space)",
  "下一首 (E / PgDn)": "Next (E / PgDn)",
  "喜欢 (B)": "Like (B)",
  "循环播放 (G)": "Repeat (G)",
  "单曲循环 / 列表循环之间切换（循环开关打开后生效）（G）": "Switch between one track and list repeat, active once the repeat switch is on (G)",
  "循环：单曲循环（G）": "Repeat: one track (G)",
  "循环：单曲循环（循环已关）（G）": "Repeat: one track (repeat off) (G)",
  "循环：列表循环（循环已关）（G）": "Repeat: list (repeat off) (G)",
  "循环：列表循环（G）": "Repeat: list (G)",
  "随机播放 (R)": "Shuffle (R)",
  "歌词 (F)": "Lyrics (F)",
  "均衡器 (4)": "Equalizer (4)",
  "回到当前播放 (C)": "Back to current (C)",
  "抽屉 (X)": "Drawer (X)",
  "编辑当前专辑 (V)": "Edit album (V)",
  "双击自动滚动歌名": "Double-click to scroll the title",

  // Dialogs / misc
  "确定": "Confirm",
  "退出我的 / 抽屉 / 取消编辑": "Exit Mine / Drawer / Cancel editing",
  "我的页面": "Mine",
  "正在播放": "Now playing",
  "未播放": "Not playing",
  "未知歌曲": "Unknown song",
  "未知歌手": "Unknown artist",
  "未知专辑": "Unknown album",
  "专辑": "Album",
  "歌手": "Artist",
  "赞赏支持": "Support the author",
  "如果这个软件帮到了你，可以扫码请作者喝一杯；赞赏完全自愿，不影响任何功能。":
    "If this app is useful to you, you can buy the author a coffee — tipping is entirely optional and unlocks nothing.",
};

const PATTERNS = [
  [/^最近常听 · (\d+) 首$/, (m) => `Recently played · ${m[1]} songs`],
  [/^(\d+) 首$/, (m) => `${m[1]} songs`],
  [/^(\d+) 次$/, (m) => `${m[1]} plays`],
  [/^(\d+) 张抽屉 · (\d+) 张专辑$/, (m) => `${m[1]} drawers · ${m[2]} albums`],
  [/^(\d+) 张专辑$/, (m) => `${m[1]} albums`],
  [/^隔层 (\d+)$/, (m) => `Shelf ${m[1]}`],
];

export function translateString(value) {
  if (!value) return value;
  const lead = value.match(/^\s*/)?.[0] || "";
  const tail = value.match(/\s*$/)?.[0] || "";
  const core = value.trim();
  if (!core) return value;
  const exact = EN[core];
  if (exact) return `${lead}${exact}${tail}`;
  for (const [re, fn] of PATTERNS) {
    const m = core.match(re);
    if (m) return `${lead}${fn(m)}${tail}`;
  }
  return value;
}
