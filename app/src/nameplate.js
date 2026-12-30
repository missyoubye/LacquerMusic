/**
 * 铭牌签名：机身下沿的暗刻铜字，单击进入编辑。
 * 纯文本写入（不用 innerHTML），长度上限 24 字，落盘到 settings.signature。
 */
const KEY = "lacquer.signature";
const DEFAULT_TEXT = "听雨入木，留声成纹";
const MAX_CHARS = 24;

const chars = (v) => [...v];

export function mountNameplate({ bridge, settings } = {}) {
  const wrap = document.getElementById("nameplate");
  const txt = document.getElementById("npText");
  const tip = document.getElementById("npTip");
  if (!wrap || !txt) return null;

  let committed = "";
  let raf = 0;

  const normalize = (v) => String(v || "").replace(/\s+/g, " ").trim();

  const apply = (value) => {
    const v = normalize(value);
    committed = v;
    txt.textContent = v;
    wrap.classList.toggle("is-empty", !v);
    wrap.classList.toggle("is-long", chars(v).length > 12);
  };

  const read = () => normalize(txt.textContent);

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

  const setTip = (text) => {
    if (tip) tip.textContent = text;
  };

  const enter = () => {
    if (wrap.classList.contains("is-editing")) return;
    wrap.classList.add("is-editing");
    txt.setAttribute("contenteditable", "plaintext-only");
    txt.focus({ preventScroll: true });
    const range = document.createRange();
    range.selectNodeContents(txt);
    const sel = window.getSelection();
    if (sel) {
      sel.removeAllRanges();
      sel.addRange(range);
    }
    setTip("回车保存 · Esc 取消");
  };

  const leave = (save) => {
    if (!wrap.classList.contains("is-editing")) return;
    wrap.classList.remove("is-editing");
    txt.removeAttribute("contenteditable");
    const prev = committed;
    let value = read();
    if (!save) value = prev;
    if (chars(value).length > MAX_CHARS) value = chars(value).slice(0, MAX_CHARS).join("");
    apply(value);
    if (save && value !== prev) persist(value);
    setTip("单击可刻字");
    if (value && value === prev && save) apply(value);
  };

  wrap.addEventListener("pointerdown", (e) => {
    if (wrap.classList.contains("is-editing")) return;
    e.preventDefault();
    enter();
  });

  txt.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      leave(true);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => txt.blur());
    } else if (e.key === "Escape") {
      e.preventDefault();
      leave(false);
    }
  });

  txt.addEventListener("blur", () => leave(true));

  txt.addEventListener("input", () => {
    if (chars(read()).length > MAX_CHARS) {
      const cut = chars(read()).slice(0, MAX_CHARS).join("");
      txt.textContent = cut;
      const sel = window.getSelection();
      if (sel) {
        const range = document.createRange();
        range.selectNodeContents(txt);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  });

  return { apply, get value() { return committed; } };
}
