// Film strip: Previous/Next and arrow keys move the strip; clicking a frame opens it full screen.
const strip = document.getElementById("strip");
const step = (d) => strip.scrollBy({ left: d * strip.clientWidth * 0.8, behavior: "smooth" });
document.getElementById("flPrev").addEventListener("click", () => step(-1));
document.getElementById("flNext").addEventListener("click", () => step(1));

// A plain mouse wheel scrolls the strip sideways while the pointer is over it.
strip.addEventListener("wheel", (e) => {
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  const max = strip.scrollWidth - strip.clientWidth;
  if ((e.deltaY < 0 && strip.scrollLeft <= 0) || (e.deltaY > 0 && strip.scrollLeft >= max - 1)) return;
  e.preventDefault();
  strip.scrollBy({ left: e.deltaY });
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
