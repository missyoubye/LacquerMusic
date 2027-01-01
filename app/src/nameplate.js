/**
 * 铭牌签名：机身下沿的暗刻铜字。
 * 只负责显示，签名在「设置 → 外观 → 铭牌签名」里录入；
 * 纯文本写入（不用 innerHTML），长度上限 24 字，落盘到 settings.signature。
 */
const KEY = "lacquer.signature";
const WAVE_KEY = "lacquer.wave";
const DEFAULT_TEXT = "听雨入木 留声成纹";
const MAX_CHARS = 24;

const chars = (v) => [...v];

export function mountNameplate({ bridge, settings, audio } = {}) {
  const wrap = document.getElementById("nameplate");
  const txt = document.getElementById("npText");
  const tip = document.getElementById("npTip");
  const wave = document.getElementById("npWave");
  const waveBtn = document.getElementById("btnWave");
  if (!wrap || !txt) return null;

  /* 铭牌里的频谱柱：固定 30 根，柱身由 5px 小格子堆成；
   * 初始那组确定性起伏就是没在播放时的“刻痕底子”，低频厚、高频薄。 */
  if (wave && !wave.childElementCount) {
    const n = 30;
    const BASE0 = 5;
    const SPAN0 = 44;
    let seed = 9;
    for (let i = 0; i < n; i++) {
      seed = (seed * 1103515245 + 12345) % 2147483647;
      const r = Math.abs(seed % 1000) / 1000;
      const t = i / (n - 1);
      // 走势：低频一侧整体偏高，高频一侧收薄，峰谷之间留出明显落差
      const slope = 0.34 + 0.66 * Math.pow(1 - t, 1.1);
      const lvl = Math.min(1, Math.pow(r, 1.5) * 1.05 * slope);
      const bar = document.createElement("i");
      bar.style.height = Math.round(BASE0 + lvl * SPAN0) + "px";
      wave.appendChild(bar);
    }
  }

  /* ---------------- 频谱跟随音乐 ---------------- */
  const bars = wave ? [...wave.children] : [];
  const N = bars.length;
  const BASE = 5; // 最矮的柱高
  const SPAN = 44; // 柱高可变化的范围
  const idleLevel = bars.map((b) => Math.min(1, (parseFloat(b.style.height) - BASE) / SPAN));
  let cur = idleLevel.slice();
  let raf = 0;
  let latest = null; // Rust 引擎推来的频段电平
  let agc = 1; // 自动增益：让不同响度的曲子都能把柱子撑满又不撞顶
  let lastPoll = 0;
  let lastIdle = 0;
  let timer = 0;
  let audioCtx = null;
  let analyser = null;
  let fft = null;

  const lerpBands = (src) => {
    // 40 段 → 76 根：按对数位置插值，边界各取半格，柱子不会跳格
    const m = src.length;
    return bars.map((_, i) => {
      const p = (i / Math.max(1, N - 1)) * (m - 1);
      const a = Math.floor(p);
      const b = Math.min(m - 1, a + 1);
      return src[a] * (1 - (p - a)) + src[b] * (p - a);
    });
  };

  const ensureAnalyser = () => {
    if (analyser || !audio || audio.sourceMode !== "native") return analyser;
    const el = audio.element;
    if (!el) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
      const src = audioCtx.createMediaElementSource(el);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.7;
      fft = new Uint8Array(analyser.frequencyBinCount);
      src.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch (err) {
      console.warn("[nameplate] 频谱分析不可用", err);
      analyser = null;
      audioCtx = null;
    }
    return analyser;
  };

  const nativeBands = () => {
    if (!ensureAnalyser()) return null;
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    analyser.getByteFrequencyData(fft);
    const sr = audioCtx.sampleRate || 44100;
    const binHz = sr / 2 / fft.length;
    const lo = 55;
    const hi = Math.min(16000, sr * 0.45);
    const out = [];
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const f = lo * Math.pow(hi / lo, t);
      const bin = Math.max(1, Math.min(fft.length - 1, Math.round(f / binHz)));
      // 每根柱子取邻近两三格的平均，读数更稳
      let sum = 0;
      let n = 0;
      for (let k = bin - 1; k <= bin + 1; k++) {
        if (k >= 0 && k < fft.length) {
          sum += fft[k];
          n++;
        }
      }
      out.push(n ? sum / n / 255 : 0);
    }
    return out;
  };

  /* 自动增益：按整排的峰值推增益（起得快、落得慢），让最高那根稳定吊在
   * 满格附近；随后用一道幂次把中低电平压下去 —— 相邻两柱的高低差就出来了，
   * 不会像原来那样挤成一片差不多高的矮墙。 */
  const applyAgc = (levels) => {
    let peak = 0;
    for (let i = 0; i < levels.length; i++) {
      if (levels[i] > peak) peak = levels[i];
    }
    if (peak > 0.004) {
      const want = Math.min(3.4, Math.max(0.3, 0.9 / peak));
      agc += (want - agc) * (want > agc ? 0.32 : 0.045);
    }
    for (let i = 0; i < levels.length; i++) {
      const v = Math.min(1, levels[i] * agc);
      levels[i] = Math.max(0, Math.min(1, Math.pow(v, 1.4) * 1.05));
    }
    return levels;
  };

  const tick = (ts) => {
    raf = requestAnimationFrame(tick);
    const playing = !!audio && !audio.paused;
    let target = idleLevel;

    if (playing) {
      if (audio.sourceMode === "native") {
        const bands = nativeBands();
        if (bands) target = applyAgc(bands);
      } else {
        if (ts - lastPoll > 60) {
          lastPoll = ts;
          audio.spectrum().then((v) => {
            if (Array.isArray(v) && v.length) latest = v;
          });
        }
        if (latest) target = applyAgc(lerpBands(latest));
      }
    }

    let dirty = false;
    for (let i = 0; i < N; i++) {
      const goal = Math.max(0, Math.min(1, target[i] || 0));
      const k = goal > cur[i] ? 0.55 : 0.16;
      const next = cur[i] + (goal - cur[i]) * k;
      if (Math.abs(next - cur[i]) > 0.002) {
        cur[i] = next;
        dirty = true;
      }
      bars[i].style.height = Math.round(BASE + cur[i] * SPAN) + "px";
    }
    if (!dirty && !playing) lastIdle = (lastIdle || 0) + 1;
    else lastIdle = 0;
    // 连着几帧没变化就降到低频轮询，省电但不会停死（播放器没有 play 事件可等）
    if (lastIdle > 30 && !playing) {
      cancelAnimationFrame(raf);
      raf = 0;
      timer = setTimeout(startMeter, 400);
    }
  };

  const startMeter = () => {
    if (timer) {
      clearTimeout(timer);
      timer = 0;
    }
    if (!waveOn || !N || raf) return;
    raf = requestAnimationFrame(tick);
  };
  const stopMeter = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (timer) {
      clearTimeout(timer);
      timer = 0;
    }
  };

  let waveOn = false;
  const applyWave = (on) => {
    waveOn = !!on;
    if (waveOn) {
      startMeter();
    } else {
      stopMeter();
      cur = idleLevel.slice();
      bars.forEach((b, i) => {
        b.style.height = Math.round(BASE + idleLevel[i] * SPAN) + "px";
      });
    }
    wrap.classList.toggle("wave-on", waveOn);
    waveBtn?.classList.toggle("is-on", waveOn);
    waveBtn?.setAttribute("aria-pressed", waveOn ? "true" : "false");
  };
  const persistWave = async (on) => {
    try {
      localStorage.setItem(WAVE_KEY, on ? "1" : "0");
    } catch {}
    try {
      await bridge?.saveSettings?.({ wave: on });
    } catch {}
  };

  let committed = "";

  const normalize = (v) => String(v || "").replace(/\s+/g, " ").trim();

  const apply = (value) => {
    const v = normalize(value);
    committed = v;
    txt.textContent = v;
    wrap.classList.toggle("is-empty", !v);
    wrap.classList.toggle("is-long", chars(v).length > 12);
  };

  const persist = async (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    try {
      await bridge?.saveSettings?.({ signature: value });
    } catch {}
  };

  const saved = settings && typeof settings.signature === "string" ? settings.signature : "";
  let initial = normalize(saved);
  if (!initial) {
    try {
      initial = normalize(localStorage.getItem(KEY) || "");
    } catch {}
  }
  apply(initial || DEFAULT_TEXT);
  // 已落盘的值（与「正在显示的值」区分：录入时铭牌是即时预览，落盘只在提交时发生）
  let persisted = initial;

  let waveSaved = settings && typeof settings.wave === "boolean" ? settings.wave : null;
  if (waveSaved === null) {
    try {
      const raw = localStorage.getItem(WAVE_KEY);
      waveSaved = raw === null ? true : raw === "1";
    } catch {}
  }
  applyWave(waveSaved);

  /* 签名录入在设置页：这里只接收值并落盘 */
  const setSignature = (value) => {
    let v = normalize(value);
    if (chars(v).length > MAX_CHARS) v = chars(v).slice(0, MAX_CHARS).join("");
    apply(v || DEFAULT_TEXT);
    if (v !== persisted) {
      persisted = v;
      persist(v);
    }
    return v;
  };

  const input = document.getElementById("mineSignature");
  if (input) {
    input.value = initial || "";
    input.addEventListener("input", () => {
      // 边打边看：铭牌即时预览，落盘留到 change / blur / 回车
      const raw = chars(input.value).slice(0, MAX_CHARS).join("");
      if (raw !== input.value) input.value = raw;
      apply(normalize(raw) || DEFAULT_TEXT);
    });
    input.addEventListener("change", () => setSignature(input.value));
    input.addEventListener("blur", () => setSignature(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        setSignature(input.value);
        input.blur();
      }
    });
  }

  const setWave = (on) => {
    applyWave(on);
    persistWave(waveOn);
  };

  /* 播放 / 暂停：分析器要等用户手势之后再开，避免被自动播放策略拦住 */
  audio?.addEventListener?.("play", () => {
    if (audio.sourceMode === "native") {
      ensureAnalyser();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
    }
    startMeter();
  });
  for (const ev of ["timeupdate", "loadedmetadata", "pause", "ended"]) {
    audio?.addEventListener?.(ev, startMeter);
  }

  waveBtn?.addEventListener("click", () => setWave(!waveOn));

  return {
    apply,
    setSignature,
    setWave,
    toggleWave: () => setWave(!waveOn),
    get waveOn() { return waveOn; },
    get value() { return committed; },
  };
}
