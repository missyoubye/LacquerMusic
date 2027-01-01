// 开发用：连上运行中的 WebView2 远程调试端口，把页面截一张图。
// 用法：node tools/cdp-shot.mjs <port> <out.png>
const port = process.argv[2] || "9333";
const out = process.argv[3] || "shot.png";

const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const target = list.find((t) => t.type === "page");
if (!target) {
  console.error("no page target", JSON.stringify(list));
  process.exit(2);
}
console.log("target:", target.title, target.url);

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
await send("Page.enable");
const info = await send("Runtime.evaluate", {
  expression: "JSON.stringify({nodes: document.querySelectorAll('*').length, title: document.title, audio: !!document.querySelector('audio'), w: innerWidth, h: innerHeight})",
  returnByValue: true,
});
console.log("page info:", info.result.value);
const shot = await send("Page.captureScreenshot", { format: "png" });
const fs = await import("node:fs");
fs.writeFileSync(out, Buffer.from(shot.data, "base64"));
console.log("saved", out);
process.exit(0);
