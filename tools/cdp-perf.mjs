// node cdp-perf.mjs <port> <out.png>
// 量三件事：转盘转动 3 秒内屏幕外发帧数（screencast 帧率）、主线程 rAF 节奏、
// 长动画帧（LoAF）计数，顺手截一张图确认界面还在。
const port = process.argv[2] || "9337";
const out = process.argv[3] || "/tmp/perf.png";

const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const target = list.find((t) => t.type === "page");
if (!target) {
  console.error("no page target");
  process.exit(2);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
let seq = 0;
const pending = new Map();
let frames = 0;
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
ws.onmessage = async (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id);
    pending.delete(m.id);
    m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result);
    return;
  }
  if (m.method === "Page.screencastFrame") {
    frames++;
    ws.send(JSON.stringify({ id: ++seq, method: "Page.screencastFrameAck", params: { sessionId: m.params.sessionId } }));
  }
};
await new Promise((r) => (ws.onopen = r));
await send("Page.enable");
await send("Runtime.enable");

const evalJs = async (expression) =>
  (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;

// 开始播放，让转盘真的转起来
console.log("state:", await evalJs(`(()=>{document.querySelector('#btnPlay').click();return 'clicked'})()`));
await new Promise((r) => setTimeout(r, 1200));

const stats = await evalJs(`(async () => {
  const long = [];
  let po = null;
  try {
    po = new PerformanceObserver((l) => { for (const e of l.getEntries()) long.push(Math.round(e.duration)); });
    po.observe({ type: 'long-animation-frame' });
  } catch (e) {}
  const gaps = []; let last = performance.now();
  const tick = (t) => { gaps.push(t - last); last = t; if (gaps.length < 200) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  await new Promise(r => setTimeout(r, 3000));
  try { po && po.disconnect(); } catch (e) {}
  const s = [...gaps].sort((a, b) => a - b);
  const p = (q) => +(s[Math.min(s.length - 1, Math.floor(s.length * q))] || 0).toFixed(1);
  return JSON.stringify({
    rafCount: gaps.length,
    rafAvg: +(gaps.reduce((a, b) => a + b, 0) / Math.max(1, gaps.length)).toFixed(1),
    rafP95: p(0.95),
    rafMax: +Math.max(...gaps).toFixed(1),
    longFrames: long.length,
    longWorst: long.length ? Math.max(...long) : 0,
  });
})()`);
console.log("main thread:", stats);

frames = 0;
await send("Page.startScreencast", { format: "jpeg", quality: 35, maxWidth: 960, maxHeight: 720, everyNthFrame: 1 });
await new Promise((r) => setTimeout(r, 3000));
await send("Page.stopScreencast");
console.log("screencast frames in 3s:", frames, "≈", (frames / 3).toFixed(1), "fps");

const shot = await send("Page.captureScreenshot", { format: "png" });
const fs = await import("node:fs");
fs.writeFileSync(out, Buffer.from(shot.data, "base64"));
console.log("saved", out);
process.exit(0);
