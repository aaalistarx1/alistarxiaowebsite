// Hero light cursor (port of the Framer GlowTrail component).
// Desktop with a mouse: a ghost light wanders and drops film photos; once the visitor moves, it follows the pointer.
// Tablet, phone and touch screens: photos develop one by one around the name (contact sheet).

const GLOW = "radial-gradient(closest-side, rgba(255,252,246,1.000) 0%, rgba(255,252,246,0.996) 7%, rgba(255,252,246,0.984) 14%, rgba(255,252,246,0.953) 21%, rgba(255,252,246,0.902) 29%, rgba(255,252,246,0.831) 36%, rgba(255,252,246,0.744) 43%, rgba(255,252,246,0.642) 50%, rgba(255,252,246,0.524) 57%, rgba(255,252,246,0.415) 64%, rgba(255,252,246,0.301) 71%, rgba(255,252,246,0.201) 79%, rgba(255,252,246,0.114) 86%, rgba(255,252,246,0.045) 93%, rgba(255,252,246,0.000) 100%)";
const IMG_W = 245, IMG_H = 170, GAP = 90, VISIBLE_FOR = 0.9, SIZE = 16, STRENGTH = 1, GHOST_SPEED = 1, RETURN_AFTER = 4, SHEET_W = 120, SHEET_BELOW = 1000;

const n1 = (x) => Math.sin(x * 1.7) + Math.sin(x * 2.9 + 1.3) * 0.6 + Math.sin(x * 0.7 + 2.1) * 0.8;

export function buildLight(light) {
  const d = SIZE;
  const layer = (w, extra = "") => `<div style="position:absolute;left:50%;top:50%;width:${w}px;height:${w}px;transform:translate(-50%,-50%);border-radius:50%;background-image:${GLOW};${extra}"></div>`;
  light.innerHTML =
    `<div style="position:absolute;left:50%;top:50%;width:${d * 11}px;height:${d * 11}px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side, rgba(255,250,240,.07), rgba(255,250,240,.025) 50%, transparent)"></div>` +
    layer(d * 5, "opacity:.22") +
    layer(d * 1.6, "opacity:.5;filter:sepia(1) saturate(5) hue-rotate(-14deg);transform:translate(-50%,-50%) translate(1.5px,1px)") +
    layer(d * 1.5, "opacity:.42;filter:sepia(1) saturate(5) hue-rotate(170deg);transform:translate(-50%,-50%) translate(-1.5px,-1px)") +
    layer(d);
}

export function initGlow({ hero, photos: el, light, images, startAt }) {
  if (!el || !images.length) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touch = matchMedia("(hover: none)").matches;
  const wantSheet = () => innerWidth < 1200 || touch || el.clientWidth < SHEET_BELOW;
  buildLight(light);

  let mode = null; // "sheet" | "trail"
  let stop = () => {};

  const runSheet = () => {
    const spots = [[0.27, 0.2], [0.73, 0.28], [0.12, 0.5], [0.88, 0.52], [0.27, 0.73], [0.73, 0.8]];
    const timers = [], imgs = [];
    let n = 0, iv = 0;
    const w = SHEET_W, h = Math.round(SHEET_W * (IMG_H / IMG_W));
    const setOn = (im, on) => {
      im.style.opacity = on ? "1" : "0";
      im.style.filter = on ? "none" : "blur(3px) brightness(.5)";
      im.style.transform = on ? "translate(-50%,-50%) scale(1)" : "translate(-50%,-50%) scale(.97)";
    };
    spots.forEach((sp, k) => {
      const im = document.createElement("img");
      im.src = images[n++ % images.length];
      im.alt = "";
      Object.assign(im.style, {
        position: "absolute", left: sp[0] * 100 + "%", top: sp[1] * 100 + "%", width: w + "px", height: h + "px",
        objectFit: "cover", pointerEvents: "none", transition: "opacity .7s ease, filter .7s ease, transform .7s ease",
      });
      setOn(im, false);
      el.appendChild(im);
      imgs.push(im);
      timers.push(setTimeout(() => setOn(im, true), reduce ? 30 : 300 + k * 520));
    });
    if (!reduce) {
      let k = 0;
      timers.push(setTimeout(() => {
        iv = setInterval(() => {
          const im = imgs[k++ % imgs.length];
          setOn(im, false);
          timers.push(setTimeout(() => { im.src = images[n++ % images.length]; setOn(im, true); }, 800));
        }, 2200);
      }, 3900));
    }
    return () => { timers.forEach(clearTimeout); clearInterval(iv); imgs.forEach((im) => im.remove()); };
  };

  const runTrail = () => {
    if (reduce) return () => {};
    const S = { x: -999, y: -999, vx: 0, vy: 0, mode: "ghost", ux: 0, uy: 0, t0: performance.now(), on: false, hide: false };
    let raf = 0, lastDrop = null, i = Math.floor(Math.random() * 100), awayTimer = 0;
    const drop = (x, y) => {
      const im = document.createElement("img");
      im.src = images[i++ % images.length];
      im.alt = "";
      Object.assign(im.style, {
        position: "absolute", left: x + "px", top: y + "px", width: IMG_W + "px", height: IMG_H + "px",
        objectFit: "cover", pointerEvents: "none", opacity: "0", transform: "translate(-50%,-50%) scale(.96)",
        filter: "blur(2px) brightness(.8)", transition: "opacity .45s, transform .45s, filter .45s",
      });
      el.appendChild(im);
      requestAnimationFrame(() => { im.style.opacity = "1"; im.style.transform = "translate(-50%,-50%) scale(1)"; im.style.filter = "none"; });
      setTimeout(() => {
        im.style.transition = "opacity .8s, filter .8s";
        im.style.opacity = "0";
        im.style.filter = "blur(3px) brightness(.6)";
        setTimeout(() => im.remove(), 850);
      }, VISIBLE_FOR * 1000);
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      if (inside) {
        S.ux = x; S.uy = y;
        const t = e.target;
        S.hide = !(t && t.closest && t.closest("a,button,input,textarea,[role=button]"));
        if (S.mode !== "user") { S.mode = "user"; lastDrop = null; }
        clearTimeout(awayTimer);
      } else if (S.mode === "user") {
        S.mode = "away"; lastDrop = null; S.hide = false;
        awayTimer = setTimeout(() => { if (S.mode === "away") { S.mode = "ghost"; S.t0 = performance.now(); S.x = -999; } }, RETURN_AFTER * 1000);
      }
    };
    const tick = (now) => {
      const W = el.clientWidth, H = el.clientHeight;
      const s = ((now - S.t0) / 1000) * GHOST_SPEED;
      let tx = S.x, ty = S.y, k = 0.02, c = 0.16;
      if (S.mode === "ghost") { tx = W * (0.5 + (0.38 * n1(s * 0.42)) / 2.4); ty = H * (0.5 + (0.32 * n1(s * 0.42 + 9)) / 2.4); }
      else if (S.mode === "user") { tx = S.ux; ty = S.uy; k = 0.45; c = 0.55; }
      if (S.x < -900) { S.x = tx; S.y = ty; S.vx = 0; S.vy = 0; }
      S.vx = (S.vx + (tx - S.x) * k) * (1 - c);
      S.vy = (S.vy + (ty - S.y) * k) * (1 - c);
      S.x += S.vx; S.y += S.vy;
      S.on = S.mode !== "away";
      // hero scrolled away: nothing to draw
      const visible = hero.getBoundingClientRect().bottom > 0;
      if (visible && S.on && Math.hypot(S.vx, S.vy) > 0.5) {
        if (!lastDrop || Math.hypot(S.x - lastDrop[0], S.y - lastDrop[1]) > GAP) { drop(S.x, S.y); lastDrop = [S.x, S.y]; }
      }
      const want = S.mode === "user" && S.hide ? "none" : "";
      if (document.body.style.cursor !== want) document.body.style.cursor = want;
      S.sc = (S.sc || 1) + (((S.mode === "user" && !S.hide) ? 1.8 : 1) - (S.sc || 1)) * 0.25;
      light.style.transform = `translate(${S.x}px, ${S.y}px) scale(${S.sc})`;
      light.style.opacity = S.on && S.x > -900 ? String(STRENGTH) : "0";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf); clearTimeout(awayTimer);
      removeEventListener("pointermove", onMove);
      document.body.style.cursor = "";
      light.style.opacity = "0";
      el.querySelectorAll("img").forEach((im) => im.remove());
    };
  };

  const sync = () => {
    const next = wantSheet() ? "sheet" : "trail";
    if (next === mode) return;
    stop();
    mode = next;
    stop = next === "sheet" ? runSheet() : runTrail();
  };
  setTimeout(() => {
    sync();
    let rt = 0;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(sync, 200); });
  }, startAt);
}
