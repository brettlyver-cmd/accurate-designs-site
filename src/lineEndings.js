// Native balancing handles short text. For longer body copy, try a
// narrower measure only when the final line is visibly short.
function balanced(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const lines = Array.from(range.getClientRects()).filter(r => r.width > 0);
  if (lines.length < 2) return true;
  const last = lines.at(-1);
  if (last.width < .7 * lines.at(-2).width) return false;
  const words = [...node.data.matchAll(/\S+/g)];
  if (words.length < 3) return false;
  range.setStart(node, words.at(-3).index);
  return range.getClientRects().length === 1;
}

export function watchLineEndings() {
  let pending, stopped = false;
  const selector = "main p, main li, main blockquote, footer p, .footer-contact-note";
  function adjust() {
    const blocks = [...document.querySelectorAll(selector)].filter(el =>
      el.childNodes.length === 1 && el.firstChild.nodeType === Node.TEXT_NODE
      && el.textContent.trim().split(/\s+/).length >= 6);
    for (const block of blocks) block.style.removeProperty("--copy-inset");
    const candidates = blocks.filter(el => {
      const style = getComputedStyle(el);
      return !parseFloat(style.paddingLeft) && !parseFloat(style.paddingRight)
        && el.clientWidth > 180 && !balanced(el.firstChild);
    }).map(el => ({ el, width: el.clientWidth }));
    // Batch writes before reads. Preserve the original width if no fit works.
    let left = candidates;
    for (let step = 1; left.length && step <= 10; step++) {
      for (const { el, width } of left)
        el.style.setProperty("--copy-inset", Math.round(width * step / 100) + "px");
      left = left.filter(({ el }) => !balanced(el.firstChild));
    }
    for (const { el } of left) el.style.removeProperty("--copy-inset");
  }
  function schedule() {
    if (stopped) return;
    clearTimeout(pending);
    pending = setTimeout(adjust, 100);
  }
  document.fonts.ready.then(schedule);
  window.addEventListener("resize", schedule);
  return () => {
    stopped = true;
    clearTimeout(pending);
    window.removeEventListener("resize", schedule);
  };
}
