// Matematik · questions/matematik-11-trig-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// açılar gerçek dönme / koordinatla kurularak, kökler taranarak, toplamlar terim terim hesaplanır
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [35, 12, 37], [9, 40, 41], [40, 9, 41], [28, 45, 53], [45, 28, 53], [33, 56, 65], [56, 33, 65]];
const G = [[13, 15, 14], [15, 13, 14], [10, 17, 21], [17, 10, 21], [20, 13, 21], [13, 20, 21], [17, 25, 28], [25, 17, 28]], F = [[3, 8], [5, 8], [7, 15], [8, 15], [5, 21], [16, 21]];
const D = Math.PI / 180, uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const kokler = (h, a, b, n = 40000) => { const r = []; for (let i = 0; i < n; i++) { const x = a + ((b - a) * (i + 0.137)) / n, z = x + (b - a) / n; if (z <= b + (b - a) / n && h(x) * h(z) < 0) r.push(kok(h, x, z)); } return r; };
S["mat-11-trig-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) { let d = 0; for (let i = 0; i < s.t; i++) d += (s.n / 60) * 360; return yuv(d, 6); }
  if (s.kurgu === 2) return yuv((s.k * Math.PI) / s.n / D, 6);
  const [p, q, c] = U[(s.i || 1) - 1];
  if (s.kurgu === 3) return yuv(kok((y) => (q / c) * y - p / c, 0, 99), 9);
  if (s.kurgu === 4) { const b = kok((b) => (s.M - b) * -1 + b - s.m, -99, 99); return yuv((s.M - b) * Math.cos(90 * D) + b, 6); }
  return yuv(s.k * c * Math.sin(Math.asin(p / c)), 6);
};
S["mat-11-trig-atolye-orta"] = (s) => {
  const [p, q, c] = U[(s.i || 1) - 1];
  if (s.kurgu === 1) { const L = s.k * c; return yuv(L * Math.sin(90 * D) - L * Math.sin(Math.asin(p / c)), 6); }
  if (s.kurgu === 2) return kokler((x) => Math.sin(s.b * x) - Math.cos(s.b * x), 0, s.n * Math.PI).length;
  if (s.kurgu === 3) { let t = 0; for (let a = s.a; a <= 90 - s.a; a++) t += Math.sin(a * D) ** 2; return yuv(t, 6); }
  if (s.kurgu === 4) { let x = s.N; while (x >= s.P) x -= s.P; return s.a * x + s.b; }
  { const r = s.k * p, L = s.k * c, B = (t) => kok((x) => uz([x, 0], [r * Math.cos(t), r * Math.sin(t)]) - L, r * Math.cos(t), 999); return yuv(B(0) - B(90 * D), 5); }
};
S["mat-11-trig-atolye-zor"] = (s) => {
  const [p, q, c] = U[(s.i || 1) - 1];
  if (s.kurgu === 1) { const a = s.k * s.m * s.m, b = s.k * s.m * s.n, A = kok((t) => Math.sin(2 * t) / b - Math.sin(t) / a, 0.01, 60 * D - 1e-6); return yuv((a * Math.sin(3 * A)) / Math.sin(A), 4); }
  if (s.kurgu === 2) { const t = Math.PI - Math.asin(p / c), b = c * s.m; return yuv(uz([s.s, 0], [b * Math.cos(t), b * Math.sin(t)]) ** 2, 5); }
  if (s.kurgu === 3) return yuv(kokler((x) => Math.sin(s.b * x) - 1 / s.r, 0, 2 * s.n * Math.PI).reduce((a, b) => a + b, 0) / Math.PI, 4);
  if (s.kurgu === 4) return yuv(kok((h) => uz([0, -h / Math.tan(45 * D)], [h / (p / q), 0]) - s.k * c, 0.001, 9999), 4);
  { const x = kok((x) => s.a / (1 - Math.sin(x)) + s.a / (1 + Math.sin(x)) - 2 * s.a * s.k, 0, 89.9 * D); return yuv(Math.tan(x) ** 2, 4); }
};
S["yazili-mat-11-trig-atolye"] = { parts: (() => {
  const t = (s) => U[s.i - 1], a = (s) => Math.asin(t(s)[0] / t(s)[2]), L = (s) => s.k * t(s)[2];
  const yol = (R, d) => (3 * 2 * R * d) / 360;
  const cam = (s) => { const [c, b, a] = G[s.j - 1].map((x) => x * s.k), x = kok((x) => c * c - x * x - (b * b - (a - x) ** 2), -999, 999); return { a, c, x, h: Math.sqrt(c * c - x * x) }; };
  return {
    0: (s) => yuv([() => L(s) * Math.sin(a(s)), () => L(s) * Math.sin(a(s)), () => yol(s.R, s.t), () => cam(s).x / cam(s).c, () => 360 / s.P][s.kurgu - 1](), 6),
    1: (s) => yuv([() => L(s) * Math.cos(a(s)), () => L(s) * Math.cos(a(s)) + s.b, () => integral((r) => yol(r, s.t), s.r, s.R), () => (cam(s).a * cam(s).h) / 2, () => kok((x) => (360 / s.P) * x - 60, 0, 99)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => L(s) * Math.cos(a(s)) * s.w, () => uz([L(s), 0], [s.b * Math.cos(60 * D), s.b * Math.sin(60 * D)]) ** 2, () => yol(s.R, s.t) + yol(s.r, s.t) + 2 * (s.R - s.r), () => cam(s).h, () => { const [x, z] = F[s.j - 1]; return uz([s.k * z, 0], [s.k * x * Math.cos(60 * D), s.k * x * Math.sin(60 * D)]); }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
