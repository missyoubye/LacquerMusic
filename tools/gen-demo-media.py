"""
生成演示用音频与封面（无外部依赖，只用到 numpy + Pillow）。
产物：
  app/assets/demo/audio/*.wav   16-bit 单声道 22.05k
  app/assets/demo/covers/*.webp 600x600 抽象封面
"""
import os
import wave
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(ROOT, "app", "assets", "demo", "audio")
COVER_DIR = os.path.join(ROOT, "app", "assets", "demo", "covers")
os.makedirs(AUDIO_DIR, exist_ok=True)
os.makedirs(COVER_DIR, exist_ok=True)

SR = 22050


def adsr(n, a=0.08, d=0.12, s=0.7, r=0.35):
    env = np.ones(n) * s
    ai, di, ri = int(n * a), int(n * d), int(n * r)
    ai = max(ai, 1); di = max(di, 1); ri = max(ri, 1)
    env[:ai] = np.linspace(0, 1, ai)
    env[ai:ai + di] = np.linspace(1, s, len(env[ai:ai + di]))
    env[-ri:] = np.linspace(env[-ri], 0, ri)
    return env


def note(freq, dur, amp=0.22, wave_type="sine"):
    n = int(SR * dur)
    t = np.arange(n) / SR
    if wave_type == "sine":
        w = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 2 * t) + 0.12 * np.sin(2 * np.pi * freq * 3 * t)
    else:
        w = np.sin(2 * np.pi * freq * t) + 0.18 * np.sin(2 * np.pi * freq * 2 * t)
    return w * adsr(n) * amp


def midi_hz(m):
    return 440.0 * (2 ** ((m - 69) / 12))


CHORDS = {
    "Am": [57, 60, 64], "F": [53, 57, 60], "C": [48, 52, 55], "G": [55, 59, 62],
    "Dm": [50, 53, 57], "Em": [52, 55, 59], "A": [57, 61, 64], "E": [52, 56, 59],
}


def build(prog, bars=8, bpm=84, seed=0, pad=True):
    rng = np.random.default_rng(seed)
    beat = 60.0 / bpm
    bar = beat * 4
    total = int(SR * bar * bars) + SR // 2
    out = np.zeros(total)
    for b in range(bars):
        name = prog[b % len(prog)]
        notes = CHORDS[name]
        t0 = int(SR * b * bar)
        # pad
        if pad:
            for k, m in enumerate(notes):
                seg = note(midi_hz(m), bar * 1.05, amp=0.10, wave_type="sine")
                out[t0:t0 + len(seg)] += seg[:max(0, min(len(seg), total - t0))]
        # arpeggio
        pattern = [0, 1, 2, 1, 2, 0, 1, 2]
        for i, idx in enumerate(pattern):
            m = notes[idx] + 12
            seg = note(midi_hz(m), beat * 0.55, amp=0.16, wave_type="pluck")
            s0 = t0 + int(SR * i * beat / 2)
            out[s0:s0 + len(seg)] += seg[:max(0, min(len(seg), total - s0))]
        # bass
        bs = note(midi_hz(notes[0] - 12), beat * 1.8, amp=0.2, wave_type="sine")
        out[t0:t0 + len(bs)] += bs[:max(0, min(len(bs), total - t0))]
    # gentle room noise
    out += rng.normal(0, 0.0015, total)
    out /= max(1e-9, np.abs(out).max()) * 1.15
    # fade edges
    f = int(SR * 0.6)
    out[:f] *= np.linspace(0, 1, f)
    out[-f:] *= np.linspace(1, 0, f)
    return out


ARTIST = "漆木工坊"

TRACKS = [
    ("01-resin-glow.wav", "松脂微光", "木纹集", ["Am", "F", "C", "G"], 82, 1),
    ("02-grain-lamplight.wav", "灯下木纹", "木纹集", ["Dm", "Am", "Em", "G"], 74, 2),
    ("03-sawdust-light.wav", "木屑与光", "木纹集", ["C", "Am", "F", "G"], 88, 3),
    ("04-rain-on-lacquer.wav", "雨落漆盘", "雨漆", ["Em", "C", "G", "Dm"], 70, 4),
    ("05-eaves-drip.wav", "屋檐滴水", "雨漆", ["F", "C", "Dm", "Am"], 66, 5),
    ("06-umber-sky.wav", "深褐天空", "雨漆", ["Am", "Em", "F", "G"], 62, 6),
    ("07-brass-needle.wav", "铜针与尘", "针与尘", ["Dm", "G", "C", "Am"], 92, 7),
    ("08-slow-dusk.wav", "慢速黄昏", "针与尘", ["C", "Am", "F", "G"], 68, 8),
    ("09-still-platter.wav", "静止的转盘", "针与尘", ["Em", "A", "Dm", "E"], 58, 9),
    ("10-alley-echo.wav", "旧巷回声", "归零", ["Am", "Dm", "E", "Am"], 76, 10),
    ("11-midnight-etch.wav", "午夜刻痕", "归零", ["F", "Dm", "C", "Am"], 84, 11),
    ("12-return-to-zero.wav", "归零", "归零", ["G", "Em", "C", "Dm"], 64, 12),
]

for i, (fname, title, album, prog, bpm, seed) in enumerate(TRACKS):
    sig = build(prog, bars=6, bpm=bpm, seed=seed)
    pcm = np.clip(sig * 32767, -32768, 32767).astype("<i2")
    path = os.path.join(AUDIO_DIR, fname)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("audio", fname, title, round(len(sig) / SR, 2), "s")


def cover(idx, c1, c2, accent):
    W = 600
    img = Image.new("RGB", (W, W))
    d = ImageDraw.Draw(img)
    for y in range(W):
        t = y / W
        col = tuple(int(c1[k] + (c2[k] - c1[k]) * t) for k in range(3))
        d.line([(0, y), (W, y)], fill=col)
    # soft blobs
    blob = Image.new("RGB", (W, W), (0, 0, 0))
    bd = ImageDraw.Draw(blob)
    rng = np.random.default_rng(idx + 7)
    for _ in range(7):
        x, y = int(rng.uniform(0, W)), int(rng.uniform(0, W))
        r = int(rng.uniform(90, 260))
        c = tuple(int(v) for v in accent)
        bd.ellipse([x - r, y - r, x + r, y + r], fill=c)
    blob = blob.filter(ImageFilter.GaussianBlur(70))
    img = Image.blend(img, blob, 0.45)
    # grain
    arr = np.array(img).astype(np.int16)
    arr += rng.normal(0, 7, arr.shape).astype(np.int16)
    img = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    img = img.filter(ImageFilter.GaussianBlur(0.4))
    # vignette
    vig = Image.new("L", (W, W), 0)
    vd = ImageDraw.Draw(vig)
    vd.ellipse([-W * 0.25, -W * 0.25, W * 1.25, W * 1.25], fill=255)
    vig = vig.filter(ImageFilter.GaussianBlur(120))
    black = Image.new("RGB", (W, W), (0, 0, 0))
    img = Image.composite(img, black, vig)
    path = os.path.join(COVER_DIR, f"{idx + 1:02d}.webp")
    img.save(path, "WEBP", quality=82, method=6)
    print("cover", path)


cover(0, (34, 22, 12), (96, 64, 34), (150, 104, 52))
cover(1, (40, 26, 14), (110, 76, 40), (170, 126, 66))
cover(2, (30, 20, 12), (88, 62, 38), (132, 96, 54))
cover(3, (26, 28, 24), (72, 84, 70), (108, 132, 100))
cover(4, (22, 26, 24), (66, 78, 68), (96, 120, 92))
cover(5, (30, 24, 18), (92, 76, 54), (140, 108, 70))
cover(6, (36, 28, 16), (118, 90, 52), (176, 134, 74))
cover(7, (34, 26, 18), (104, 82, 54), (158, 118, 68))
cover(8, (28, 24, 20), (84, 76, 64), (124, 108, 86))
cover(9, (32, 22, 16), (98, 70, 46), (156, 108, 62))
cover(10, (24, 20, 16), (74, 64, 50), (112, 96, 70))
cover(11, (38, 24, 14), (112, 72, 40), (178, 128, 64))
print("done")
