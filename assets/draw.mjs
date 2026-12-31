// Draws the profile's line figures, light and dark:  node assets/draw.mjs <hairline kernel.js>
// Style and geometry helpers: Hairline by Lucas Marques, github.com/lucasmarkes/hairline
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const HL = vm.runInNewContext(readFileSync(process.argv[2], "utf8") + ";HL", { performance, console });
const { Cam, fit, proj, facing, rings, prism, circ, ringAt, hull, poly, open, run, seg } = HL;
const THEMES = {
  light: { ground: "#ffffff", hi: "#c2410c", sil: "#3d444d", lo: "#b4bcc6", name: "#1f2328" },
  dark: { ground: "#0d1117", hi: "#ffa657", sil: "#b1bac4", lo: "#4a525c", name: "#f0f6fc" },
};

/** A scene: solids are painted in the order they are added, so add far to near (ascending x + y). */
function scene(S, pts, cx, cy) {
  const C = Cam(45, 0.5, S);
  fit(C, pts, cx, cy);
  const P = proj(C), front = facing(C), out = [];
  const path = (d, cls) => `<path d="${d}" class="${cls}"/>`;
  const wrap = (s, delay) => out.push(delay == null ? s : `<g class="w" style="animation-delay:${delay}ms">${s}</g>`);
  return {
    out, P,
    box(x0, y0, x1, y1, z0, z1, { r = 2, b = 1, cls = "sil", delay, marks = [] } = {}) {
      const [ring, inner] = rings(x0, y0, x1, y1, r, b), p = prism(P, front, ring, inner, z0, z1);
      wrap(path(p.sil, cls) + path(p.crease, "nf lo") + marks.map(([a, c, k]) => path(seg(P(...a), P(...c)), "nf " + (k || "lo"))).join(""), delay);
    },
    /** A turned solid: a cone from radius r0 at z0 to r1 at z1. */
    turn(x, y, r0, z0, r1, z1, cls = "sil") {
      const at = (r, z) => ringAt(P, circ(r, 40).map((q) => ({ ...q, u: q.u + x, v: q.v + y })), z);
      out.push(path(poly(hull(at(r0, z0).concat(at(r1, z1)))), cls));
    },
    ball(x, y, z, r, cls = "sil") { const [a, b] = P(x, y, z); out.push(`<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${r * S}" class="${cls}"/>`); },
    line(pts3, cls) { out.push(path(open(pts3.map((q) => P(...q))), "nf " + cls)); },
  };
}

// ---- the figures ----
const dens = (x, s1, s2) => Math.exp(-0.5 * (x / (x < 0 ? s1 : s2)) ** 2); // two-piece normal, mode at 0
const Q = 1.645; // each side's 90% cut, so the interval is [-Q s1, Q s2]

/** The dissertation: a skewed distribution, its peak bright, its uneven 90% interval on the rail in front. */
function skew(S, cx, cy, n = 27, wave = true) {
  const s1 = 1, s2 = 2.4, lo = -2.6, hi = 6.4, G = 9.4, D = 30, H = 98, X = (v) => ((v - lo) / (hi - lo)) * (n - 1) * G;
  const s = scene(S, [[0, 0, 0], [n * G, D + 24, 0], [0, D + 24, 0], [n * G, 0, 0], [X(0), 0, H + 9]], cx, cy);
  const mode = Math.round(X(0) / G);
  for (let i = 0; i < n; i++) {
    const v = i === mode ? 0 : lo + (i / (n - 1)) * (hi - lo), inside = v >= -Q * s1 && v <= Q * s2;
    s.box(i * G, 0, i * G + 6.6, D, 0, 5 + H * dens(v, s1, s2), { r: 1.8, b: 1.1, cls: i === mode ? "hi" : inside ? "sil" : "lo", delay: wave ? Math.abs(i - mode) * 55 : undefined });
  }
  const y = D + 17, a = X(-Q * s1) + 3.3, b = X(Q * s2) + 3.3;
  s.line([[0, y, 0], [(n - 1) * G + 6.6, y, 0]], "lo");
  s.line([[a, y, 0], [b, y, 0]], "hi");
  for (const e of [a, b]) s.line([[e, y - 6, 0], [e, y + 6, 0]], "hi");
  return s.out.join("");
}

/** Router: a prompt block feeding a row of skill plates, one of them pulled up. */
function router() {
  const s = scene(2.3, [[0, 0, 0], [102, 112, 0], [0, 112, 0], [102, 0, 0], [0, 0, 9]], 200, 140);
  for (let i = 0; i < 4; i++) {
    const on = i === 2, z = on ? 20 : 0, x = i * 27;
    if (on) s.line([[x + 10, 50, 0], [x + 10, 97, 0], [34, 97, 0]], "hi");
    s.box(x, 0, x + 20, 50, z, z + 9, { r: 5, b: 1.6, cls: on ? "hi" : "sil" });
  }
  s.box(2, 82, 36, 112, 0, 14, { r: 6, b: 1.8 });
  return s.out.join("");
}

/** Stat-arb: two price ridges side by side; the one bar where the gap leaves its band is bright. */
function pairs() {
  const n = 9, G = 13, s = scene(2.05, [[0, 0, 0], [n * G, 70, 0], [0, 70, 0], [n * G, 0, 0], [0, 0, 50]], 200, 144);
  const a = [46, 51, 55, 52, 57, 61, 58, 62, 60], b = [12, 16, 19, 17, 22, 46, 23, 26, 25];
  for (let i = 0; i < n; i++) s.box(i * G, 0, i * G + 9, 18, 0, a[i], { r: 2.2 });
  for (let i = 0; i < n; i++) s.box(i * G, 52, i * G + 9, 70, 0, b[i], { r: 2.2, cls: i === 5 ? "hi" : "sil" });
  return s.out.join("");
}

/** Chess Odds: a corner of a board, one pawn bright and one not. */
function chess() {
  const q = 26, s = scene(2.15, [[0, 0, -6], [4 * q, 4 * q, -6], [0, 4 * q, 0], [4 * q, 0, 0], [q, q, 44]], 200, 140);
  s.box(-3, -3, 4 * q + 3, 4 * q + 3, -8, 0, { r: 5, b: 2.4 });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) {
    const [ring] = rings(i * q + 1.5, j * q + 1.5, (i + 1) * q - 1.5, (j + 1) * q - 1.5, 2, 1);
    s.out.push(`<path d="${poly(ringAt(s.P, ring, 0))}" class="lo"/>`);
  }
  const pawn = (x, y, c) => { s.turn(x, y, 10, 0, 9, 5, c); s.turn(x, y, 7, 5, 3.6, 21, c); s.turn(x, y, 6.2, 21, 6.2, 23, c); s.ball(x, y, 30, 6.4, c); };
  pawn(q * 2.5, q * 0.5, "sil"); pawn(q * 1.5, q * 2.5, "hi");
  return s.out.join("");
}

/** Fed RAG: a stack of filings, one sheet drawn out, its key line bright. */
function rag() {
  const s = scene(2.3, [[0, 0, 0], [84, 118, 0], [84, 0, 0], [0, 118, 0], [0, 0, 62]], 200, 134);
  const sheet = (y, z, on) => s.box(0, y, 84, y + 92, z, z + 5, { r: 5, b: 1.8, cls: on ? "hi" : "sil",
    marks: [14, 26, 38, 50, 62, 74].map((v, i) => [[12, y + v, z + 5], [i % 3 === 2 ? 48 : 72, y + v, z + 5], on && i === 3 ? "hi" : "lo"]) });
  for (let i = 0; i < 3; i++) sheet(0, i * 10, false);
  sheet(28, 34, true);
  return s.out.join("");
}

/** Playground: three methods' intervals on one scale; the narrowest is bright. */
function intervals() {
  const s = scene(2.05, [[0, 0, 0], [130, 100, 0], [0, 100, 0], [130, 0, 0], [30, 0, 26]], 200, 140);
  [[0, 130], [8, 126], [20, 116]].forEach(([a, b], i) => {
    const y = i * 38, c = i === 2 ? "hi" : "sil";
    s.box(a, y, b, y + 24, 0, 12, { r: 8, b: 2, cls: c });
    s.box(44, y + 4, 53, y + 20, 12, 25, { r: 3, cls: c });
  });
  return s.out.join("");
}

// ---- writing ----
const css = (t) => `path,circle{fill:${t.ground};stroke:${t.sil};stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}` +
  `.lo{stroke:${t.lo};stroke-width:1.1}.hi{stroke:${t.hi};stroke-width:2}.nf{fill:none}.dash{stroke-dasharray:3 5}` +
  `.w{animation:w 9s cubic-bezier(.32,.72,0,1) infinite}@keyframes w{0%,14%,100%{transform:none}5%{transform:translateY(-9px)}}@media (prefers-reduced-motion:reduce){.w{animation:none}}` +
  `text{font:600 82px -apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif;letter-spacing:-2.4px;fill:${t.name}}`;
const save = (name, w, h, body) => {
  for (const [k, t] of Object.entries(THEMES))
    writeFileSync(fileURLToPath(new URL(`${name}-${k}.svg`, import.meta.url)), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><style>${css(t)}</style>${body}</svg>\n`);
};
save("banner", 1280, 420, `<text x="4" y="196">Timothée</text><text x="4" y="284">Maurin</text>` + skew(2.28, 880, 226));
for (const [n, f] of Object.entries({ router, pairs, chess, rag, intervals })) save(n, 400, 280, f());
