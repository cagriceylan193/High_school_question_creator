// Matematik · questions/matematik-12-kati-duzenek.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// hacimler ince dilimlerin toplamı, yüzey ve yollar sayısal hesapla bulunur (π yerine 3)
const UC = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [4, 3, 5], [12, 5, 13], [15, 8, 17]];
const T3 = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [4, 4, 7], [2, 6, 9], [6, 6, 7], [3, 4, 12], [2, 5, 14], [2, 10, 11], [1, 12, 12], [8, 9, 12]];
const KY = [[4, 3, 5, 1], [12, 5, 13, 3], [24, 7, 25, 6], [40, 9, 41, 10], [60, 32, 68, 15], [20, 15, 25, 5], [28, 21, 35, 7], [36, 15, 39, 9], [36, 27, 45, 9], [60, 11, 61, 15], [60, 25, 65, 15], [44, 33, 55, 11], [16, 12, 20, 4], [8, 6, 10, 2]];
const dilim = (A, a, b) => { const h = (b - a) / 2; let t = 0; for (const [x, w] of [[-Math.sqrt(0.6), 5 / 9], [0, 8 / 9], [Math.sqrt(0.6), 5 / 9]]) t += w * A(a + h + h * x); return t * h; };
S["mat-12-kati-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) { const D = s.a * Math.sqrt(3), a = kok((x) => Math.hypot(x, x, x) - D, 0, 99); return yuv(a ** 3, 3); }
  if (s.kurgu === 2) { const [p, , r] = UC[s.i - 1]; return yuv(kok((h) => Math.hypot(h, s.k * p) - s.k * r, 0, 999), 4); }
  if (s.kurgu === 3) return yuv(kok((h) => s.c * h - s.c * s.h, 0, 999), 4);
  if (s.kurgu === 4) return yuv(dilim((y) => (s.b + ((s.a - s.b) * y) / s.h) * s.L, 0, s.h), 4);
  { let V = 0, E = 0, F = 2; for (let i = 0; i < s.n; i++) { V += 2; E += 3; F += 1; } return V + E + F; }
};
S["mat-12-kati-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { const A = (x) => x * x, u = dilim(A, 0, 1); return yuv((s.V * dilim(A, s.m - 1, s.m)) / u, 4); }
  if (s.kurgu === 2) { const r = Math.hypot(s.a / 2, s.b / 2, s.c / 2); return yuv(4 * 3 * r * r, 4); }
  if (s.kurgu === 3) { let V = 0; for (let i = 0; i < s.t * 60; i++) V += 3 * s.r * s.r * s.w; return yuv(V / 1000, 4); }
  if (s.kurgu === 4) { const a = 2 * s.r + s.e; return 5 * a * a + (a * a - 3 * s.r * s.r) + (4 * 3 * s.r * s.r) / 2; }
  { const [p, q, r] = UC[s.i - 1].map((x) => x * s.k), x0 = (q * q) / r, h = Math.sqrt(q * q - x0 * x0); return yuv(dilim((x) => 3 * ((h * x) / x0) ** 2, 0, x0) + dilim((x) => 3 * ((h * (r - x)) / (r - x0)) ** 2, x0, r), 4); }
};
S["mat-12-kati-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) { const [p, , c] = UC[s.i - 1], r = s.k * c, R = s.k * (p + c), g = kok((t) => Math.hypot(2 * R - 2 * r, t) - 2 * r, 0, 2 * r); return yuv(2 * r + g, 4); }
  if (s.kurgu === 2) { const [l, m, , r] = KY[s.i - 1].map((x) => x * s.k), t = (2 * Math.PI * r) / l; return yuv(Math.hypot(l - m * Math.cos(t), m * Math.sin(t)), 4); }
  if (s.kurgu === 3) { const a = kok((x) => Math.hypot(x, x, x) - 2 * s.R, 0, 999); return yuv(6 * a * a, 3); }
  if (s.kurgu === 4) { const [, q, c] = UC[s.i - 1], r = s.k * c, d = s.k * (c - q), x = kok((x) => r - Math.sqrt(Math.max(0, r * r - x * x)) - d, 0, r); return yuv(2 * x * s.L, 3); }
  { const [a, b, c] = T3[s.i - 1].map((x) => x * s.k); return yuv(Math.hypot(a, b, c), 5); }
};
S["yazili-mat-12-kati-duzenek"] = { parts: {
  0: (s) => yuv([() => ((3 * s.r * s.r) / 2) * s.L, () => (4 * 3 * s.r * s.r) / 2, () => dilim(() => s.a * s.b, 0, s.c), () => dilim((x) => ((s.a * x) / s.h) ** 2, 0, s.h), () => dilim(() => 3 * s.R * s.R, 0, s.h) + dilim(() => 3 * s.r * s.r, 0, s.g)][s.kurgu - 1](), 3),
  1: (s) => yuv([() => { let V = ((3 * s.r * s.r) / 2) * s.L, n = 0; while (V > 1e-6) { V -= s.n; n++; } return n; }, () => 2 * 3 * s.r * s.h, () => kok((L) => 3 * (s.r / 1000) ** 2 * L * 1e6 - s.a * s.b * s.c, 0, 1e5), () => (s.h / s.n) * 100, () => 3 * s.r * s.r + 3 * (s.R - s.r) * (s.R + s.r)][s.kurgu - 1](), 4),
  2: (s) => yuv([() => ((2 * 3 * s.r) / 2) * s.L, () => dilim(() => 3 * s.r * s.r, 0, s.h) + dilim((x) => 3 * (s.r * s.r - x * x), 0, s.r), () => (s.a * s.b * s.c) / (3 * (s.r / 2) ** 2) / ((s.a * s.b * s.c) / (3 * s.r * s.r)), () => ((s.a * s.a * s.h) / 3 / s.n ** 3) * 1e6, () => 3 * s.R * s.R + 6 * s.R * s.h + 6 * s.r * s.g][s.kurgu - 1](), 3),
} };
module.exports = S;
