"""从 1024 主图派生应用图标（LacquerMusic / 漆音）

走的是设计与成品分离的做法：`tools/icon-source.png` 是主图，由 `tools/icon.html`
在无头浏览器里按 1024 渲染得到 —— 真实胡桃木照片铺底、CSS 同心纹黑胶、
车削黄铜 demo 封面当盘心标签、SVG 唱臂（滚花配重柱、黄铜唱头、悬臂针尖），
机壳倒角、唱片厚度与落影都做在源文件里。

本脚本只做派生：输出 src-tauri/icons 下 Windows / macOS 所需尺寸。
"""
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src-tauri", "icons")
SRC = os.path.join(ROOT, "tools", "icon-source.png")
MAC = os.path.join(ROOT, "tools", "icon-source-mac.png")

os.makedirs(OUT, exist_ok=True)
img = Image.open(SRC).convert("RGBA")

for size, name in [(512, "icon.png"), (256, "128x128@2x.png"), (128, "128x128.png"),
                   (64, "64x64.png"), (32, "32x32.png")]:
    img.resize((size, size), Image.LANCZOS).save(os.path.join(OUT, name))

img.resize((256, 256), Image.LANCZOS).save(
    os.path.join(OUT, "icon.ico"),
    sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
)
# macOS 的图标四周要留白（系统不裁切），所以 icns 用 0.82 缩放的独立主图。
mac = Image.open(MAC).convert("RGBA") if os.path.exists(MAC) else img
try:
    mac.resize((1024, 1024), Image.LANCZOS).save(os.path.join(OUT, "icon.icns"), format="ICNS")
except Exception as e:  # Pillow 的 ICNS 写入只在部分版本可用
    print("icns skipped:", e)

print("icons done:", sorted(os.listdir(OUT)))
