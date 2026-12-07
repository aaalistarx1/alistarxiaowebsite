// Film strip: Previous/Next and arrow keys move the strip; clicking a frame opens it full screen.
const strip = document.getElementById("strip");
const step = (d) => strip.scrollBy({ left: d * strip.clientWidth * 0.8, behavior: "smooth" });
document.getElementById("flPrev").addEventListener("click", () => step(-1));
document.getElementById("flNext").addEventListener("click", () => step(1));

// A plain mouse wheel scrolls the strip sideways while the pointer is over it.
// The wheel is slowed down and eased so photos glide past instead of jumping.
const WHEEL_SPEED = 0.35, EASE = 0.08;
let target = null, raf = 0;
const glide = () => {
  if (target === null) { raf = 0; return; }
  const d = target - strip.scrollLeft;
  if (Math.abs(d) < 0.5) { strip.scrollLeft = target; target = null; raf = 0; return; }
  strip.scrollLeft += d * EASE;
  raf = requestAnimationFrame(glide);
};
strip.addEventListener("wheel", (e) => {
  if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const max = strip.scrollWidth - strip.clientWidth;
  const from = target ?? strip.scrollLeft;
  if ((e.deltaY < 0 && from <= 0) || (e.deltaY > 0 && from >= max - 1)) return;
  e.preventDefault();
  const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
  target = Math.max(0, Math.min(max, from + dy * WHEEL_SPEED));
  if (!raf) raf = requestAnimationFrame(glide);
}, { passive: false });

const srcs = window.__FILMSRC || [];
const lb = document.getElementById("lb"), img = document.getElementById("lbImg"), numEl = document.getElementById("lbNum");
let cur = 0;
const pad = (i) => String(i + 1).padStart(2, "0");
const show = (i) => {
  cur = (i + srcs.length) % srcs.length;
  img.src = srcs[cur];
  img.alt = `Film photo ${pad(cur)}`;
  numEl.textContent = `${pad(cur)} / ${srcs.length}`;
};
strip.addEventListener("click", (e) => {
  const b = e.target.closest(".fr-ph");
  if (!b) return;
  show(+b.dataset.i);
  lb.hidden = false;
});
const close = () => { lb.hidden = true; strip.querySelector(`[data-i="${cur}"]`)?.scrollIntoView({ inline: "start", block: "nearest" }); };
document.getElementById("lbPrev").addEventListener("click", () => show(cur - 1));
document.getElementById("lbNext").addEventListener("click", () => show(cur + 1));
document.getElementById("lbClose").addEventListener("click", close);
lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
addEventListener("keydown", (e) => {
  if (!lb.hidden) {
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "Escape") close();
    return;
  }
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
});
