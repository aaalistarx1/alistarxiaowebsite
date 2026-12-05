// AI Project Garden card: the same pixel tree as aaalistarx1.github.io/AIProjectTree (seed 7, same palette and geometry).
const COLORS = ["#3d2f28", "#5f5768", "#1b1918", "#8b7864", "#b4c17a", "#8aa45d"];
const MOSS = 4, MOSS2 = 5, PROJECTS = 6;
const SLUGS = ["poetree", "your-ride", "ink-bloom", "dontpatme", "philips-x-pa", "polara"];
const FOLDER = "M1 3.2V13.4c0 .3.3.6.6.6h13.8c.3 0 .6-.3.6-.6V4.6c0-.3-.3-.6-.6-.6H7.6L6 2.2H1.6c-.3 0-.6.3-.6.6z";
const TYPE = '12px "Courier Prime", "Courier New", ui-monospace, monospace';
const L = 2250, SP = 340, X0 = 250, SPEED = 2.2;

function buildTree() {
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const trunkY = (x) => 10 * Math.sin(x / 170) + 6 * Math.sin(x / 53 + 1.3);
  const polyline = (fn, n) => { const p = []; for (let i = 0; i <= n; i++) p.push(fn(i / n)); return p; };
  const measure = (pts) => { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return c; };
  const at = (pts, cum, s) => {
    let i = 1;
    while (i < cum.length - 1 && cum[i] < s) i++;
    const t = (s - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
    const a = pts[i - 1], b = pts[i];
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[0] - a[0], b[1] - a[1]];
  };
  const qbez = (a, c, b) => (t) => [
    (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
    (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
  ];
  const trunkPts = polyline((t) => [-40 + t * (L + 40), trunkY(-40 + t * (L + 40))], 180);
  const proj = Array.from({ length: PROJECTS }, (_, i) => {
    const dir = i % 2 ? 1 : -1, ax = X0 + i * SP, a = [ax, trunkY(ax)];
    const node = [ax + 150, dir * 235];
    return { i, dir, ax, a, node, pts: polyline(qbez(a, [ax + 18, dir * 150], node), 40) };
  });
  const dots = COLORS.map(() => []);
  let maxB = 0;
  const push = (ci, x, y, b) => { dots[ci].push(x, y, b); if (b > maxB) maxB = b; };
  const grow = (pts, o) => {
    const cum = measure(pts), len = cum[cum.length - 1];
    const tip = o.tip ?? 0.18, hot = o.hot || [];
    for (let s = 0; s < len; s += 2.4) {
      const t = s / len, [x, y, dx, dy] = at(pts, cum, s), m = Math.hypot(dx, dy) || 1, nx = -dy / m, ny = dx / m;
      const w = o.w0 + (o.w1 - o.w0) * Math.pow(t, 0.8), birth = o.delay + s / o.speed;
      if (t > 1 - tip) {
        const k = (t - (1 - tip)) / tip;
        if (rnd() < 0.62 - k * 0.35 && hash(Math.floor(s / (4 + k * 10)) + o.sd) > 0.3)
          push(rnd() < 0.5 ? 2 : 1, x + gauss() * 1.2, y + gauss() * 1.2, birth + rnd() * 0.15);
        if (rnd() < 0.05 * (1 - k)) push(MOSS, x + gauss() * 4, y + gauss() * 4, birth + 0.4 + rnd() * 0.5);
        continue;
      }
      if (w < 4 && hash(Math.floor(s / 16) + o.sd) > 0.9) continue;
      const n = Math.max(1, Math.round(w * 0.62 * (0.6 + rnd() * 0.8)));
      for (let k = 0; k < n; k++) {
        const spread = rnd() < 0.2 ? 2 : 1, off = (rnd() * 2 - 1) * (w / 2) * spread;
        const r = rnd(), ci = r < 0.42 ? 0 : r < 0.72 ? 1 : r < 0.93 ? 2 : 3;
        push(ci, x + nx * off + gauss() * 0.8, y + ny * off + gauss() * 0.8, birth + rnd() * 0.18);
      }
      let d = 1e9;
      hot.forEach((h) => { d = Math.min(d, Math.hypot(x - h[0], y - h[1])); });
      const pm = (o.moss ?? 0.5) * Math.exp(-d / 75) * Math.pow(1 - t, 1.2) + 0.03 * (1 - t);
      if (rnd() < pm) {
        const c = 1 + Math.floor(rnd() * 3);
        for (let k = 0; k < c; k++)
          push(rnd() < 0.82 ? MOSS : MOSS2, x + nx * (rnd() * 2 - 1) * (w * 0.8 + 5) + gauss() * 2, y + ny * (rnd() * 2 - 1) * (w * 0.8 + 5) + gauss() * 2, birth + 0.5 + rnd() * 0.7);
      }
    }
    return len;
  };
  const clump = (x, y, r, n, delay) => {
    for (let k = 0; k < n; k++) {
      const a = rnd() * 6.283, d = Math.pow(rnd(), 0.7) * r;
      push(rnd() < 0.8 ? MOSS : MOSS2, x + Math.cos(a) * d * 1.3, y + Math.sin(a) * d * 0.8, delay + rnd() * 0.9 + (d / r) * 0.5);
    }
  };
  const twig = (x, y, ang, len, delay, sd) => {
    const c = [x + Math.cos(ang) * len * 0.5 + gauss() * 10, y + Math.sin(ang) * len * 0.5 + gauss() * 10], e = [x + Math.cos(ang) * len, y + Math.sin(ang) * len];
    grow(polyline(qbez([x, y], c, e), 14), { w0: 2.6, w1: 0.6, speed: 150, delay, tip: 0.45, moss: 0.3, hot: [[x, y]], sd });
  };
  const TS = 0.5, TSP = 360, reachT = (x) => TS + (x + 40) / TSP;
  grow(trunkPts, { w0: 8, w1: 3.2, speed: TSP, delay: TS, tip: 0.07, moss: 0.9, hot: [[0, 0], ...proj.map((p) => p.a)], sd: 1 });
  clump(0, 0, 18, 110, TS + 0.3);
  for (let k = 0; k < 11; k++) {
    const x = 80 + k * 205 + rnd() * 60;
    twig(x, trunkY(x), (rnd() < 0.5 ? -1 : 1) * (0.7 + rnd() * 0.9) + (rnd() < 0.5 ? 0 : 3.14) * 0, 50 + rnd() * 60, reachT(x) + 0.2, 20 + k);
  }
  proj.forEach((p) => {
    const st = reachT(p.ax);
    const len = grow(p.pts, { w0: 5, w1: 2.4, speed: 190, delay: st, tip: 0.04, moss: 1, hot: [p.a, p.node], sd: 40 + p.i });
    clump(p.node[0], p.node[1], 14, 70, st + len / 190 + 0.2);
    clump(p.a[0], p.a[1] + p.dir * 6, 12, 45, st + 0.3);
    twig(p.pts[22][0], p.pts[22][1], p.dir * (1.2 + rnd() * 0.5) + (rnd() < 0.5 ? 0.6 : -0.9), 40 + rnd() * 40, st + 1, 60 + p.i);
  });
  const labels = proj.map((p) => ({ x: p.node[0], y: p.node[1], t: reachT(p.ax) + measure(p.pts).slice(-1)[0] / 190 + 0.1, text: SLUGS[p.i] + "/", folder: true }));
  labels.unshift({ x: -6, y: 34, t: TS + 0.2, text: "alistar & claude/", folder: false });
  return { dots, maxB, labels };
}

export function initGarden(c, card) {
  if (!c) return;
  const b = c.parentElement;
  const tree = buildTree();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0, start = -1, age = 0, running = false, mx = 0;
  const cam = { x: 0, tx: 0 };
  const geo = () => {
    const W = b.clientWidth, H = b.clientHeight;
    const z = Math.min(0.62, (H - 16) / 600);
    const view = W / z, left = -70 + view / 2, right = Math.max(left, L + 60 - view / 2);
    return { W, H, z, left, right };
  };
  const path = new Path2D(FOLDER);
  const draw = () => {
    const { W, H, z, left, right } = geo(), DPR = Math.min(2, devicePixelRatio || 1);
    if (!W || !H) return;
    if (c.width !== Math.round(W * DPR) || c.height !== Math.round(H * DPR)) { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); }
    cam.tx = left + (right - left) * mx;
    const ctx = c.getContext("2d");
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const cx = cam.x, Pz = Math.max(2, Math.round(3.4 * z));
    for (let ci = 0; ci < COLORS.length; ci++) {
      const d = tree.dots[ci];
      ctx.fillStyle = COLORS[ci];
      ctx.globalAlpha = ci >= MOSS ? 0.92 : 1;
      for (let j = 0; j < d.length; j += 3) {
        if (d[j + 2] > age) continue;
        const sx = W / 2 + (d[j] - cx) * z, sy = H / 2 + d[j + 1] * z;
        if (sx < -4 || sx > W + 4) continue;
        ctx.fillRect(Math.floor(sx / Pz) * Pz, Math.floor(sy / Pz) * Pz, Pz, Pz);
      }
    }
    ctx.globalAlpha = 1;
    ctx.font = TYPE;
    ctx.textBaseline = "middle";
    tree.labels.forEach((l) => {
      if (l.t > age) return;
      const sx = Math.round(W / 2 + (l.x - cx) * z), sy = Math.round(H / 2 + l.y * z);
      let x = sx - 6;
      if (l.folder) {
        ctx.save();
        ctx.translate(x, sy - 7.5);
        ctx.fillStyle = "#fff"; ctx.strokeStyle = "#23211e"; ctx.lineWidth = 1; ctx.lineJoin = "round";
        ctx.fill(path); ctx.stroke(path);
        ctx.restore();
        x += 17 + 6;
      }
      ctx.fillStyle = "#23211e";
      ctx.globalAlpha = l.folder ? 1 : 0.6;
      ctx.fillText(l.text, x + 3, sy + 0.5);
      ctx.globalAlpha = 1;
    });
  };
  const loop = (t) => {
    if (start < 0) start = t;
    age = Math.max(age, ((t - start) / 1000) * SPEED);
    cam.x += (cam.tx - cam.x) * 0.06;
    draw();
    if (age < tree.maxB || Math.abs(cam.tx - cam.x) > 0.5) raf = requestAnimationFrame(loop);
    else running = false;
  };
  const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(loop); } };
  const g0 = geo();
  cam.x = cam.tx = g0.left;
  if (reduce) { age = 1e9; draw(); }
  else {
    draw();
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); kick(); } }, { threshold: 0.35 });
    io.observe(b);
  }
  card?.addEventListener("pointermove", (e) => {
    const r = b.getBoundingClientRect();
    mx = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    if (reduce) { const g = geo(); cam.x = g.left + (g.right - g.left) * mx; draw(); } else kick();
  });
  new ResizeObserver(() => {
    const g = geo();
    cam.tx = g.left + (g.right - g.left) * mx;
    if (!running) { cam.x = cam.tx; draw(); }
  }).observe(b);
}
