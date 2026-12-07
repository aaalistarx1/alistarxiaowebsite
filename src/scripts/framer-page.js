// Behaviour Framer's runtime used to provide on converted project pages.

// Appear effects: fade up once on screen.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const els = [...document.querySelectorAll("[data-appear]")];
if (!reduce) {
  els.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(24px)"; el.style.transition = "opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)"; });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.style.opacity = "1"; e.target.style.transform = "none"; io.unobserve(e.target);
  }), { threshold: 0.1 });
  els.forEach((el) => io.observe(el));
}

// Videos: play while on screen.
const vio = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting) { v.muted = true; v.play().catch(() => {}); } else v.pause();
}), { threshold: 0.2 });
document.querySelectorAll(".fr-page video, .cs video").forEach((v) => vio.observe(v));

// Floating section tabs with one progress line (port of the Framer SectionProgressBar component).
const SECTIONS = {


  "ar-sephora": { ids: "spectacles,architecture,lens-studio,features", names: "Design for Spectacles,System Architecture,Figma to Lens Studio,Features", gap: 28 },
  "story-bricks": { ids: "problem,experience,principles,visual,outcome", names: "Problem,Experience,Design principles,Visual design,Outcome", gap: 28 },
  pocketpal: { ids: "context,problem,research,concept,pocketpal,pocketmentor,final", names: "Context,Problem,Research,Concept,PocketPal,PocketMentor,Final design", gap: 22 },
};
const slug = location.pathname.replace(/\/$/, "").split("/").pop();
const own = document.querySelector("[data-spb]");
const cfg = own ? JSON.parse(own.dataset.spb) : SECTIONS[slug];
if (cfg) {
  const ids = cfg.ids.split(","), names = cfg.names.split(",");
  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", "Sections");
  nav.className = "spb";
  nav.innerHTML = `<div class="spb-row" style="gap:${cfg.gap}px">${ids.map((id, i) => `<a href="#${id}">${names[i] || id}</a>`).join("")}</div><div class="spb-track"><div class="spb-bar"></div></div>`;
  document.body.appendChild(nav);
  const row = nav.querySelector(".spb-row"), bar = nav.querySelector(".spb-bar"), links = [...row.children];
  row.addEventListener("click", (e) => {
    const a = e.target.closest("a"); if (!a) return;
    e.preventDefault();
    document.getElementById(a.getAttribute("href").slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  const a = { target: 0, current: 0, raf: 0 };
  let index = -1, frame = 0;
  const tick = () => {
    a.current += (a.target - a.current) * 0.12;
    if (Math.abs(a.target - a.current) < 0.0005) a.current = a.target;
    bar.style.transform = `scaleX(${a.current})`;
    a.raf = a.current === a.target ? 0 : requestAnimationFrame(tick);
  };
  const update = () => {
    frame = 0;
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const line = innerHeight * 0.4;
    let i = 0;
    els.forEach((el, n) => { if (el.getBoundingClientRect().top < line) i = n; });
    const first = els[0].getBoundingClientRect().top, last = els[els.length - 1].getBoundingClientRect().bottom;
    nav.classList.toggle("on", first <= line && last > line);
    if (i !== index) {
      index = i;
      links.forEach((l, n) => l.classList.toggle("cur", n === i));
      const el = links[i];
      if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
    }
    a.target = Math.min(1, Math.max(0, (line - first) / Math.max(1, last - first)));
    if (!a.raf) a.raf = requestAnimationFrame(tick);
  };
  const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
  update();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
}

// Converted Framer pages clip "Next Project" at its line box, cutting the descender of the j.
document.querySelectorAll(".fr-page a").forEach((a) => {
  if (a.textContent.trim() !== "Next Project") return;
  let e = a.parentElement;
  for (let i = 0; i < 6 && e && !e.matches("main, body"); i++, e = e.parentElement) {
    if (getComputedStyle(e).overflow !== "visible") e.style.overflow = "visible";
  }
});
