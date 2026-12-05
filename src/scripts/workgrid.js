// Selected work: word filters + two staggered columns, with a FLIP animation on filter change.
const EASE = "cubic-bezier(.2,.7,.2,1)";

export function initWorkGrid(root) {
  if (!root) return;
  const cols = [...root.querySelectorAll(".wg-col")];
  const tabs = [...root.querySelectorAll(".wg-tab")];
  const cards = [...root.querySelectorAll(".card")].sort((a, b) => a.dataset.i - b.dataset.i);
  let active = "All";

  const layout = () => {
    const shown = cards.filter((c) => active === "All" || c.dataset.cat === active);
    cards.forEach((c) => c.classList.toggle("hide", !shown.includes(c)));
    shown.forEach((c, i) => { c.style.order = String(i); cols[i % 2].appendChild(c); });
    return shown;
  };

  const choose = (t) => {
    if (t === active) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const before = new Map(cards.filter((c) => !c.classList.contains("hide")).map((c) => [c, c.getBoundingClientRect()]));
    active = t;
    tabs.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.f === t)));
    const shown = layout();
    if (reduce) return;
    let i = 0;
    shown.forEach((el) => {
      const a = before.get(el), b = el.getBoundingClientRect();
      if (a) el.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: "none" }], { duration: 560, easing: EASE });
      else el.animate([{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: i++ * 60, easing: EASE, fill: "backwards" });
    });
  };
  tabs.forEach((b) => b.addEventListener("click", () => choose(b.dataset.f)));
  layout();
}
