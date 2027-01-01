// Matematik · questions/matematik-11-log-geometri.js için bağımsız çözümler: eğri noktaları ikiye bölmeyle bulunur,
// uzunluklar koordinat farkından, alanlar köşe koordinatlarından ölçülür; basamak ve yürüyüş adım adım toplanır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
const lg = (b, x) => Math.log(x) / Math.log(b);
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

S["mat-11-log-geometri-kolay"] = (s) => {
  if (s.kurgu === 1) { const xD = kok((x) => lg(s.b, x - s.h) - s.s, s.h + 1e-9, s.h + 10000); return yuv(xD + s.s, 5); }
  if (s.kurgu === 2) { const t = Math.pow(s.b, s.n) + s.c, x = kok((v) => Math.pow(s.b, v) + s.c - t, 0, 20); return yuv(alan([0, 0], [x, t], [0, t]), 5); }
  if (s.kurgu === 3) { const x1 = s.b ** s.p, x2 = s.b ** (s.p + s.d), y1 = lg(s.b, x1), y2 = lg(s.b, x2); return yuv(alan([x1, y1], [x2, y1], [x2, y2], [x1, y2]), 5); }
  if (s.kurgu === 4) { const A = [s.p, Math.pow(s.b, s.p) + s.c], B = [A[1], A[0]], k = Math.hypot(A[0] - B[0], A[1] - B[1]); return yuv((k * k) / 2, 5); }
  { const xa = kok((x) => lg(s.b, x - s.h) - s.n, s.h + 1e-9, 1e5), xb = kok((x) => lg(s.b, -x - s.h) - s.n, -1e5, -s.h - 1e-9); return yuv(xa - xb, 5); }
};
S["mat-11-log-geometri-orta"] = (s) => {
  if (s.kurgu === 1) { const olc = (k) => { const a = kok((x) => Math.pow(s.b, x) - k, -60, 60), c = kok((x) => Math.pow(s.b, -x / s.r) - k, -200, 200); return alan([c, 0], [a, 0], [a, k], [c, k]); }; return yuv(kok((k) => olc(k) - s.S, 1.000001, 100000), 5); }
  if (s.kurgu === 2) { const olc = (a) => alan([a, s.b ** a], [a + s.d, s.b ** a], [a + s.d, s.b ** (a + s.d)]); return yuv(kok((a) => olc(a) - s.S, -5, 20) + s.d, 5); }
  if (s.kurgu === 3) return yuv(kok((x) => lg(s.b, x + s.c) - lg(s.b, x) - s.k, 1e-6, 1e6), 5);
  if (s.kurgu === 4) { const d = kok((v) => { const a = kok((x) => s.c * Math.pow(s.b, x) - v, -60, 60); return s.c * Math.pow(s.b, a + v - s.d) - v; }, 0.5 * s.d, 2 * s.d); const a = kok((x) => s.c * Math.pow(s.b, x) - d, -60, 60); return yuv(a + d, 5); }
  { const y = (x) => lg(s.b, x) + s.c, x = kok((v) => 2 * (v + y(v)) - s.P, 1, 1e5); return yuv(alan([0, 0], [x, 0], [x, y(x)], [0, y(x)]), 4); }
};
S["mat-11-log-geometri-zor"] = (s) => {
  if (s.kurgu === 1) { const xa = kok((x) => Math.pow(s.b, x) - (s.s - x), -5, 30), xb = kok((x) => lg(s.b, x) - (s.s - x), 1e-9, 1e4); return yuv(alan([0, 0], [xa, s.s - xa], [xb, s.s - xb]), 4); }
  if (s.kurgu === 2) { const g = (x) => Math.pow(s.B, x) - (s.S * Math.pow(s.b, x) - s.P), kokler = []; let prev = g(-1.0137); for (let i = 1; i <= 8000; i++) { const x = -1.0137 + i * 0.001, v = g(x); if (Math.sign(v) !== Math.sign(prev)) kokler.push(kok(g, x - 0.001, x)); prev = v; } const [a, c] = kokler; return yuv(alan([a, 0], [c, 0], [c, Math.pow(s.B, c)], [a, Math.pow(s.B, a)]), 4); }
  if (s.kurgu === 3) { let t = 0; for (let k = 1; k <= s.n; k++) { const x1 = s.b ** k, x2 = s.b ** (k + 1), y = s.h * lg(s.b, x1); t += alan([x1, 0], [x2, 0], [x2, y], [x1, y]); } return yuv(t, 4); }
  if (s.kurgu === 4) { let x = s.a, y = lg(s.b, x), yol = 0; for (let i = 0; i < s.n; i++) { const ust = lg(s.b, x) + s.d; yol += ust - y; const X = kok((v) => lg(s.b, v) - ust, x, 1e7); yol += X - x; x = X; y = ust; } return yuv(yol, 4); }
  { const xa = kok((x) => lg(s.b, x) - s.p, 0.5, 1e5), xb = kok((x) => lg(s.b, x) - s.q, 0.5, 1e5), My = (s.p + s.q) / 2, xc = kok((x) => lg(s.b, x) - My, 0.5, 1e5); return yuv((xa + xb) / 2 - xc, 5); }
};
S["yazili-mat-11-log-geometri"] = { parts: (() => {
  const kablo = (s) => (x) => s.c * (Math.pow(2, x / s.d) + Math.pow(2, -x / s.d));
  const fg = (s) => { const D = s.b ** (s.i + s.j) - s.b ** s.i, f = (x) => Math.pow(s.b, x), g = (x) => Math.pow(s.b, x) - D, y = s.b ** s.i, A = [kok((x) => f(x) - y, -5, 30), y], B = [kok((x) => g(x) - y, -5, 30), y]; return { f, g, A, B, C: [B[0], f(B[0])] }; };
  const inen = (s) => (x) => s.s * (Math.pow(s.b, s.m) - Math.pow(s.b, x));
  const iki = (s) => { const f = (x) => lg(s.b, x), g = (x) => lg(s.b, x - s.h) + s.a, x = kok((v) => g(v) - f(v), s.h + 1e-9, 1e5), R = kok(g, s.h + 1e-12, s.h + 2), Q = kok(f, 0.01, 50); return { x, R, Q, P: [x, f(x)] }; };
  const kare = (s) => { const y = (x) => s.t * lg(s.b, x - s.h); return Array.from({ length: s.n }, (_, i) => { const a = s.b ** (i + 1) + s.h; return [a, y(a)]; }); };
  return {
    0: (s) => yuv([() => kablo(s)(0), () => fg(s).B[0] - fg(s).A[0], () => inen(s)(0), () => iki(s).x, () => kare(s)[s.n - 1][1]][s.kurgu - 1](), 6),
    1: (s) => yuv([() => kablo(s)(s.n * s.d), () => fg(s).f(s.p) - fg(s).g(s.p), () => kok(inen(s), -5, 30), () => iki(s).R, () => { const k = kare(s); return k[s.n - 1][0] - (k[s.n - 2][0] + k[s.n - 2][1]); }][s.kurgu - 1](), 6),
    2: (s) => yuv([() => { const h = kablo(s), y = s.c * (Math.pow(2, s.m) + Math.pow(2, -s.m)); return kok((x) => h(x) - y, 0, 100); }, () => { const p = fg(s); return alan(p.A, p.B, p.C); }, () => { const y = inen(s)(s.p); return alan([0, 0], [s.p, 0], [s.p, y], [0, y]); }, () => { const p = iki(s); return alan([p.Q, 0], [p.R, 0], p.P); }, () => kare(s).reduce((t, [, k]) => t + k * k, 0)][s.kurgu - 1](), 6),
  };
})() };
module.exports = S;
