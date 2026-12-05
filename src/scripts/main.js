import Lenis from "lenis";
import { initGlow } from "./glow.js";
import { initWorkGrid } from "./workgrid.js";
import { initGarden } from "./garden.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDesktop = () => innerWidth >= 1200;

/* Smooth scroll (Framer "Smooth Scroll", intensity 5) */
if (!reduce) {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  const strip = (p) => p.replace(/\/$/, "");
  const home = strip(import.meta.env.BASE_URL);
  document.querySelectorAll('a[href*="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const [path, id] = a.getAttribute("href").split("#");
      const el = document.getElementById(id);
      if (!el || (path && strip(path) !== home) || strip(location.pathname) !== home) return;
      e.preventDefault();
      lenis.scrollTo(id === "hero" ? 0 : el);
    });
  });
}

/* Intro: logo mask steps, then tagline, header and light trail */
const hero = document.getElementById("hero");
const hdr = document.getElementById("hdr");
const desktop = isDesktop();
const steps = desktop ? [[400, 2], [1200, 3]] : [[300, 2], [800, 3], [1400, 4]];
const endAt = desktop ? 2100 : 1400;
if (reduce) {
  hero.dataset.step = desktop ? "3" : "4";
  hero.classList.add("end");
  hdr.classList.add("in");
} else {
  hero.dataset.step = "1";
  steps.forEach(([t, s]) => setTimeout(() => (hero.dataset.step = String(s)), t));
  setTimeout(() => { hero.classList.add("end"); hdr.classList.add("in"); }, endAt);
}
initGlow({
  hero,
  photos: document.getElementById("glowPhotos"),
  light: document.getElementById("glowLight"),
  images: window.__FILM || [],
  startAt: reduce ? 0 : endAt,
});

initWorkGrid(document.getElementById("workGrid"));
initGarden(document.getElementById("gardenCanvas"), document.querySelector(".gc"));

/* About appear effect: fade up 30px once half visible */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }), { threshold: 0.5 });
document.querySelectorAll(".reveal").forEach((el) => (reduce ? el.classList.add("on") : io.observe(el)));
