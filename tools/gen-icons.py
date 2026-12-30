"""生成应用图标：深胡桃机身 + 黄铜唱片环 + 黑直臂圆盘唱头（LacquerMusic）

输出：app-icon.png(1024) 与 src-tauri/icons 下的 Windows / macOS 所需尺寸。
"""
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src-tauri", "icons")
os.makedirs(OUT, exist_ok=True)

S = 1024


def radial(size, center, radius, stops):
    """径向渐变：stops 为 [(pos, (r,g,b,a)), ...]，pos 0..1。"""
    yy, xx = np.mgrid[0:size, 0:size].astype(np.float32)
    dist = np.sqrt((xx - center[0]) ** 2 + (yy - center[1]) ** 2) / radius
    t = np.clip(dist, 0, 1)
    out = np.zeros((size, size, 4), np.float32)
    for i in range(len(stops) - 1):
        p0, c0 = stops[i]
        p1, c1 = stops[i + 1]
        m = (t >= p0) & (t <= p1)
        k = np.zeros_like(t)
        k[m] = (t[m] - p0) / max(p1 - p0, 1e-6)
        for ch in range(4):
            out[..., ch][m] = c0[ch] + (c1[ch] - c0[ch]) * k[m]
    return Image.fromarray(out.clip(0, 255).astype(np.uint8), "RGBA")


# ---------- 机身底：深胡桃木 ----------
bg = radial(S, (S * 0.34, S * 0.22), S * 1.15, [
    (0.0, (72, 45, 24, 255)),
    (0.45, (48, 29, 15, 255)),
    (1.0, (22, 13, 7, 255)),
])
# 竖向拉丝
brush = np.random.default_rng(11).normal(0, 3.2, S).astype(np.float32)
lines = np.repeat(brush[None, :], S, axis=0)
alpha_t = np.clip(16 + lines * 6, 0, 56)
tex = np.stack([
    np.full((S, S), 255.0), np.full((S, S), 208.0), np.full((S, S), 150.0), alpha_t,
], axis=-1)
bg = Image.alpha_composite(bg, Image.fromarray(tex.clip(0, 255).astype(np.uint8), "RGBA"))

mask = Image.new("L", (S, S), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.225), fill=255)
img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
img.paste(bg, (0, 0), mask)

cx = cy = S * 0.5
R = S * 0.365

# ---------- 唱片 ----------
disc = radial(S, (cx - R * 0.22, cy - R * 0.26), R * 2.0, [
    (0.0, (44, 41, 36, 255)),
    (0.42, (26, 24, 21, 255)),
    (0.78, (15, 14, 13, 255)),
    (1.0, (9, 9, 9, 255)),
])
# 只保留圆内（disc 的 alpha 是整幅 255，必须用圆形蒙版裁剪）
discMask = Image.new("L", (S, S), 0)
ImageDraw.Draw(discMask).ellipse([cx - R, cy - R, cx + R, cy + R], fill=255)
img.paste(disc, (0, 0), discMask)

d = ImageDraw.Draw(img)
# 纹路
for i in range(1, 25):
    rr = R * (0.42 + 0.024 * i)
    if rr < R * 0.975:
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr],
                  outline=(66, 61, 51, 52), width=max(2, int(S * 0.0032)))
# 黄铜外环
d.ellipse([cx - R, cy - R, cx + R, cy + R], outline=(198, 158, 92, 255), width=int(S * 0.016))
d.ellipse([cx - R * 0.985, cy - R * 0.985, cx + R * 0.985, cy + R * 0.985],
          outline=(120, 92, 52, 160), width=int(S * 0.005))

# 中心标签：黄铜底 + 深色轴孔
lr = S * 0.125
d.ellipse([cx - lr, cy - lr, cx + lr, cy + lr], fill=(196, 152, 84, 255))
d.ellipse([cx - lr * 0.96, cy - lr * 0.96, cx + lr * 0.96, cy + lr * 0.96],
          outline=(238, 205, 150, 190), width=int(S * 0.005))
d.ellipse([cx - lr * 0.3, cy - lr * 0.3, cx + lr * 0.3, cy + lr * 0.3], fill=(22, 19, 15, 255))
d.ellipse([cx - lr * 0.12, cy - lr * 0.12, cx + lr * 0.12, cy + lr * 0.12], fill=(245, 226, 190, 255))

# ---------- 唱臂（右上轴座斜入唱盘） ----------
px, py = S * 0.792, S * 0.196
tx, ty = S * 0.596, S * 0.548
d.line([px, py, tx, ty], fill=(16, 14, 12, 255), width=int(S * 0.030))
d.line([px, py, tx, ty], fill=(44, 39, 33, 255), width=int(S * 0.022))
d.line([px - S * 0.004, py - S * 0.004, tx - S * 0.004, ty - S * 0.004],
       fill=(238, 210, 160, 150), width=int(S * 0.006))
# 轴座：黄铜
d.ellipse([px - S * 0.088, py - S * 0.088, px + S * 0.088, py + S * 0.088], fill=(26, 22, 17, 255))
d.ellipse([px - S * 0.088, py - S * 0.088, px + S * 0.088, py + S * 0.088],
          outline=(150, 116, 62, 255), width=int(S * 0.008))
d.ellipse([px - S * 0.062, py - S * 0.062, px + S * 0.062, py + S * 0.062], fill=(122, 92, 50, 255))
d.ellipse([px - S * 0.054, py - S * 0.054, px + S * 0.054, py + S * 0.054], fill=(196, 152, 84, 255))
d.ellipse([px - S * 0.030, py - S * 0.030, px + S * 0.030, py + S * 0.030], fill=(240, 212, 162, 255))

# 唱头：沿臂向的小块
import math
ang = math.atan2(ty - py, tx - px) + math.pi / 2
L, W = S * 0.075, S * 0.042
hr = S * 0.048
d.ellipse([tx - hr, ty - hr, tx + hr, ty + hr], fill=(20, 18, 15, 255))
d.ellipse([tx - hr, ty - hr, tx + hr, ty + hr], outline=(196, 158, 96, 255), width=int(S * 0.006))
d.ellipse([tx - hr * 0.46, ty - hr * 0.46, tx + hr * 0.46, ty + hr * 0.46], fill=(214, 172, 104, 255))
# 唱针
d.line([tx, ty + hr * 0.5, tx - S * 0.004, ty + S * 0.042], fill=(236, 224, 198, 235), width=int(S * 0.007))

# 顶部高光
glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
ImageDraw.Draw(glow).ellipse([-S * 0.35, -S * 0.6, S * 1.0, S * 0.3], fill=(255, 246, 226, 26))
img = Image.alpha_composite(img, glow.filter(ImageFilter.GaussianBlur(70)))

# 描边收边
edge = Image.new("RGBA", (S, S), (0, 0, 0, 0))
ImageDraw.Draw(edge).rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.225),
                                      outline=(232, 200, 148, 60), width=int(S * 0.004))
img = Image.alpha_composite(img, edge)
img.putalpha(mask)

img.save(os.path.join(ROOT, "app-icon.png"))
for size, name in [(512, "icon.png"), (256, "128x128@2x.png"), (128, "128x128.png"),
                   (64, "64x64.png"), (32, "32x32.png")]:
    img.resize((size, size), Image.LANCZOS).save(os.path.join(OUT, name))

img.resize((256, 256), Image.LANCZOS).save(
    os.path.join(OUT, "icon.ico"),
    sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
)
try:
    img.save(os.path.join(OUT, "icon.icns"), format="ICNS")
except Exception as e:  # Pillow 的 ICNS 写入只在部分版本可用
    print("icns skipped:", e)
print("icons done:", sorted(os.listdir(OUT)))
