// Matematik · questions/matematik-11-veri-sacilim.js için bağımsız çözümler: doğrular iki düğümden kurulur,
// kesişimler ikiye bölmeyle aranır, noktalar tek tek sayılır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((t, x) => t + x, 0);
const ort = (l) => top(l) / l.length;
const dogru = (P, Q) => { const e = (Q[1] - P[1]) / (Q[0] - P[0]); return { e, f: (x) => P[1] + e * (x - P[0]) }; };
const kok = (g, a, b) => { const is = Math.sign(g(a)); for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === is) a = m; else b = m; } return (a + b) / 2; };
const ON = [[1, 2, -1, -1, 0, 2, 1, 2], [-2, 0, -1, -2, 1, 1, -2, -1], [-1, 0, 1, -1, 0, -1, -1, -1], [2, -1, 2, 2, 0, 2, 0, 1], [0, -2, -2, 2, 1, -2, 2, 2], [2, 0, 1, 0, 2, 2, -2, 0], [0, 1, 1, 0, 0, 0, -1, 0], [0, 0, 0, 0, -1, -2, 2, 0], [-2, 0, 0, 2, 0, 2, 1, 0], [1, 0, -1, 0, -2, 0, 0, -1], [2, 0, -1, 1, 1, 2, -1, 1], [1, -1, 1, -1, 2, -2, 2, 0]];
const AR = [[1, -1, 1, 1, 0], [-1, 1, -1, -1, 0], [2, -1, 1, 1, 0], [-2, 1, -1, -1, 0], [1, 1, -1, 0, 0], [-1, -1, 1, 0, 0], [1, 2, -1, 1, 0], [-1, -2, 1, -1, 0]];
const DG = [[-2, -1, 1, 2], [-1, -2, 2, 1], [-2, 0, 0, 2], [-3, 0, 1, 2], [-2, -1, 0, 3], [-1, -1, 1, 1]];
const GR = [[2, 1, 1, 0, -1, -2, 1, -2], [1, 2, -1, 2, -2, -1, -1, -2], [2, -1, 2, 1, 1, -2, -2, -1], [1, 1, 2, -2, -1, -1, -2, 2], [3, 1, -1, 1, -1, -2, 1, -2], [1, 2, 1, 2, -3, 1, -1, -1]];
S["mat-11-veri-sacilim-kolay"] = (s) => {
  if (s.kurgu === 1) { const g = (x, y) => [x * s.sx, y * s.sy]; const t = dogru(g(1, 1 + s.b), g(7, 7 + s.b)), p = dogru(g(2, s.b + 1), g(2 + s.d, 2 + s.d + s.b + s.e)); return yuv(p.e - t.e); }
  if (s.kurgu === 2) { const d = dogru([2, (2 + s.b) * s.sy], [8, (8 + s.b) * s.sy]), P = d.f(s.px) + s.r * s.sy; let y = d.f(s.px) - (P - d.f(s.px)); return yuv(y); }
  if (s.kurgu === 3) { const A = dogru([0, s.a * s.sy], [8, (8 + s.a) * s.sy]), B = dogru([0, s.c * s.sy], [8, (4 + s.c) * s.sy]); return yuv(A.f(s.X) - B.f(s.X)); }
  if (s.kurgu === 4) return ON[s.i - 1].map((t, j) => [(j + 2) * s.sx, (j + 2 + t) * s.sx]).filter(([on, son]) => son > on).length;
  { const taban = s.S - s.h1 * s.u, y4 = taban + (s.S - taban) * s.k; return yuv(y4 / s.S); }
};
S["mat-11-veri-sacilim-orta"] = (s) => {
  if (s.kurgu === 1) { const P = AR[s.i - 1].map((e, j) => [j + 1, (j + 1 + s.b + e) * s.sy]), d = dogru([6, (6 + s.b) * s.sy], [9, (9 + s.b) * s.sy]); const g = (y) => { const l = [...P, [s.X, y]]; return ort(l.map((p) => p[1])) - d.f(ort(l.map((p) => p[0]))); }; return yuv(kok(g, -2000, 3000), 5); }
  if (s.kurgu === 2) { const d = dogru([0, s.b], [2, 2 * s.m + s.b]), P = [s.px, d.f(s.px) + s.z * s.dv], x0 = kok((x) => d.f(x) - P[1], -100, 100), A = [P[0], d.f(P[0])], B = [x0, P[1]]; return yuv(Math.abs((A[0] - P[0]) * (B[1] - P[1]) - (B[0] - P[0]) * (A[1] - P[1])) / 2, 4); }
  if (s.kurgu === 3) { const A = dogru([0, (s.b + s.d) * s.sy], [s.sx, (s.m + s.b + s.d) * s.sy]), B = dogru([0, s.b * s.sy], [s.sx, (s.m + s.b) * s.sy]), y = 9 * s.sy; return yuv(kok((x) => B.f(x) - y, -200, 500) - kok((x) => A.f(x) - y, -200, 500), 5); }
  if (s.kurgu === 4) { const A = dogru([0.5 * 0, 0], [3 * s.a1, 3 * s.b1]), B = dogru([0, 0], [3 * s.a2, 3 * s.b2]); return yuv(B.e / A.e, 5); }
  { const P = [1, 2, 4, 5].map((x, j) => [x, (s.gy + DG[s.i - 1][j]) * s.sy]), G = [ort(P.map((p) => p[0])), ort(P.map((p) => p[1]))], d = dogru(G, [7, (s.gy + 4 * s.m) * s.sy]); return yuv(d.f(s.X), 5); }
};
S["mat-11-veri-sacilim-zor"] = (s) => {
  if (s.kurgu === 1) { const B = dogru([s.b * s.sx, 0], [(s.b + 4) * s.sx, 4 * s.sy]), T = dogru([0, s.c * s.sy], [4 * s.sx, (s.c - 4 * s.k) * s.sy]); return yuv(kok((x) => T.f(x) - B.f(x), 0, 100), 5); }
  if (s.kurgu === 2) { const d = dogru([0, s.b * s.u], [8 * s.u, (8 * s.m + s.b) * s.u]); return yuv(kok((x) => x - d.f(x) - s.S * s.u, 0, 1000), 5); }
  if (s.kurgu === 3) { const d = dogru([0, s.b * 10], [8 * s.sx, (8 * s.m + s.b) * 10]), P = [s.px * s.sx, s.px * (s.m + s.b / s.x) * 10], k = P[1] / P[0]; return yuv(kok((x) => d.f(x) / x - k, 0.01, 1000), 5); }
  if (s.kurgu === 4) { const A = dogru([0, s.p * s.s], [s.s, (1 + s.p) * s.s]), B = dogru([0, s.q * s.s], [2 * s.s, (2 * s.mb + s.q) * s.s]), x = kok((t) => A.f(t) - s.R * s.s, -500, 1000); return yuv(B.f(x), 5); }
  { const d = dogru([0, s.b * 10], [2 * s.sx, (2 * s.m + s.b) * 10]); return yuv(kok((x) => d.f(x) - s.k * d.f(s.x1 * s.sx), 0, 2000), 5); }
};
S["yazili-mat-11-veri-sacilim"] = { parts: (() => {
  const kl = (s) => dogru([0, s.n * s.sy], [4 * s.sx, (4 * s.m + s.n) * s.sy]);
  const tel = (s) => dogru([0, s.b * s.sy], [4 * s.sx, (4 * s.m + s.b) * s.sy]);
  const kay = (s) => { const e = [[1, -1, -1, 1], [-1, 1, 1, -1], [1, 0, 0, -1], [-1, 0, 0, 1]][s.i - 1]; return [2, 4, 6, 8].map((x, k) => [x, (s.m * x + s.b + s.d + e[k]) * s.sy]); };
  const depo = (s) => GR[s.i - 1].map((e, j) => { const x = j < 4 ? 2 * j + 1 : 2 * (j - 4) + 2; return { x, y: (x + s.b + e) * s.sy, t: (x + s.b) * s.sy, sabah: j < 4 }; });
  const art = (s, sabah) => ort(depo(s).filter((p) => p.sabah === sabah).map((p) => p.y - p.t));
  const sim = (s) => { const d = dogru([0, s.c * s.sy], [s.gx, (s.m * s.gx + s.c) * s.sy]), G = [s.gx, d.f(s.gx)], P = [s.px, d.f(s.px) + s.r * s.sy]; return { d, G, Q: [2 * G[0] - P[0], 2 * G[1] - P[1]] }; };
  return {
    0: (s) => yuv([() => kl(s).e, () => tel(s).e, () => ort(kay(s).map((p) => p[1])), () => depo(s).filter((p) => !p.sabah && p.y > p.t).length, () => sim(s).G[1]][s.kurgu - 1](), 4),
    1: (s) => yuv([() => { const d = kl(s); return 1 / d.e; }, () => s.r * s.sy, () => ort(kay(s).map((p) => p[1])) - (5 * s.m + s.b) * s.sy, () => art(s, true), () => sim(s).Q[1]][s.kurgu - 1](), 4),
    2: (s) => yuv([() => kok((y) => kl(s).f(0) + 0 * y + kl(s).e * y, -500, 500), () => { const d = tel(s), up = Math.min(10, (12 - s.b - s.r) / s.m), px = Math.max(1, Math.round((up * (s.j + 0.5)) / 6)) * s.sx, hedef = d.f(px) + s.r * s.sy; return kok((x) => d.f(x) - hedef, -500, 2000) - px; }, () => { const G = [ort(kay(s).map((p) => p[0])), ort(kay(s).map((p) => p[1]))], e = s.m * s.sy; return G[1] - e * G[0]; }, () => art(s, true) - art(s, false), () => { const o = sim(s); return o.Q[1] - o.d.f(o.Q[0]); }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
