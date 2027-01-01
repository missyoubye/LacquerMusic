// 开发用：在运行中的 WebView2 里放一段 demo 音频，确认音频链路没被进程模型改坏。
// 用法：node tools/cdp-audio.mjs <port>
const port = process.argv[2] || "9336";
const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const target = list.find((t) => t.type === "page");
if (!target) {
  console.error("no page target");
  process.exit(2);
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
let seq = 0;
const pending = new Map();
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id);
    pending.delete(m.id);
    m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result);
  }
};
await new Promise((r) => (ws.onopen = r));
await send("Runtime.enable");
const evalJs = async (expression) =>
  (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;

const result = await evalJs(`(async () => {
  const a = new Audio();
  a.src = 'assets/demo/audio/01-resin-glow.wav';
  a.volume = 0.2;
  let err = '';
  try { await a.play(); } catch (e) { err = String(e && e.message || e); }
  await new Promise(r => setTimeout(r, 1500));
  const t = a.currentTime;
  a.pause();
  return JSON.stringify({ played: t > 0.3, currentTime: +t.toFixed(2), err });
})()`);
console.log("audio probe:", result);
process.exit(0);
