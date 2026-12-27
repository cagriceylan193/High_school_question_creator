// Matematik · questions/matematik-12-kati-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// hacimler dik kesit alanlarının toplanmasıyla, yüzeyler tek tek yüzlerle, uzunluklar açınımla bulunur (π = 3)
const U = [[3, 4, 5], [6, 8, 10], [9, 12, 15], [12, 16, 20], [15, 20, 25], [5, 12, 13], [8, 15, 17], [10, 24, 26], [7, 24, 25], [18, 24, 30]];
const don = (g, a, b, n = 2000) => integral((x) => 3 * g(x) ** 2, a, b, n); // y = g(x) eğrisinin x ekseni çevresinde dönmesi
const kure = (R) => don((x) => Math.sqrt(Math.max(0, R * R - x * x)), -R, R, 400);
S["mat-12-kati-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((t) => s.Q * t - s.a * s.b * s.c, 0, 1e5), 4);
  if (s.kurgu === 2) return yuv(don(() => s.a, 0, s.b), 4);
  if (s.kurgu === 3) { let y = 0; for (let i = 0; i < s.n; i++) y += [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 2], [0, 3]].filter(([d]) => !(d && i + d >= 0 && i + d < s.n)).length * s.a * s.a; return y; }
  if (s.kurgu === 4) return yuv(kok((R) => kure(R) - s.n ** 3 * kure(s.t), 0, 200), 3);
  return yuv(3 * kok((r) => 12 * r * r - 12 * s.k * s.k, 0, 999) ** 2, 4);
};
S["mat-12-kati-saha-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(don(() => s.t, 0, s.h) + don((x) => s.t * (1 - x / s.k), 0, s.k), 4);
  if (s.kurgu === 2) return yuv(kok((L) => L * 100 * (s.d / 10) - 3 * s.R * s.R + 3 * s.t * s.t, 0, 1e6), 4);
  if (s.kurgu === 3) return yuv(kok((x) => 3 * s.R * s.R * x - s.n * 4 * s.t ** 3, 0, 1e4), 4);
  if (s.kurgu === 4) return yuv(2 * integral((x) => 3 * (s.t * s.t - ((s.t * x) / (s.h / 2)) ** 2), 0, s.h / 2, 200), 4);
  const [p, q] = U[s.i - 1]; return yuv(Math.hypot(p, q) * s.c, 4);
};
S["mat-12-kati-saha-zor"] = (s) => {
  if (s.kurgu === 1) { const [p, q] = U[s.i - 1].map((t) => t * s.k), c = Math.hypot(p, q), A = Math.asin(q / c); const g = (x) => Math.min(x * Math.tan(A), ((c - x) * p) / q); const m = kok((x) => x * Math.tan(A) - ((c - x) * p) / q, 0, c); return yuv(don(g, 0, m) + don(g, m, c), 3); }
  if (s.kurgu === 2) { // düşey dilimler: x uzaklığında yükseklik doğrusal değişir; alan ve hacim oranı dairenin gerçek alanıyla kurulur
    const N = 2000; let A = 0, V = 0; for (let i = 0; i < N; i++) { const t = (Math.PI * (i + 0.5)) / N, x = s.t * Math.cos(t), w = 2 * s.t * Math.sin(t) * s.t * Math.sin(t); A += w; V += w * (s.b + ((s.a - s.b) * (x + s.t)) / (2 * s.t)); } return yuv((V / A) * 3 * s.t * s.t, 3); }
  if (s.kurgu === 3) { const a = kok((a) => Math.hypot(a / 2, a / 2, s.h) - s.R, 0, 2 * s.R); return yuv(a * a * s.h, 3); }
  if (s.kurgu === 4) { let t = 0; const R = (2 * s.m) / s.n; for (let i = 0; i < s.n; i++) t += Math.hypot(2 * 3 * R, (s.w * s.m) / s.n); return yuv(t, 4); }
  return yuv(integral((x) => (s.a + ((s.b - s.a) * x) / s.h) ** 2, 0, s.h, 100), 4);
};
S["yazili-mat-12-kati-saha"] = { parts: {
  0: (s) => yuv([() => don(() => s.t, 0, s.h) / s.n, () => s.a ** 3 + s.b ** 3 + s.c ** 3, () => { let V = 0; for (let i = 0; i < s.L - 2 * s.x; i++) for (let j = 0; j < s.W - 2 * s.x; j++) V += s.x; return V; }, () => { const [p, q] = U[s.i - 1].map((t) => t * s.k); return don((x) => (p * x) / q, 0, q); }, () => kure(s.t)][s.kurgu - 1](), 2),
  1: (s) => yuv([() => 3 * s.t * s.t + 2 * 3 * s.t * s.h, () => [s.a, s.b, s.c].reduce((t, e) => t + 5 * e * e, 0) - s.b * s.b - s.c * s.c, () => { const a = s.L - 2 * s.x, b = s.W - 2 * s.x; return a * b + 2 * a * s.x + 2 * b * s.x; }, () => { const [p, q] = U[s.i - 1].map((t) => t * s.k); return don((x) => (q * x) / p, 0, p); }, () => kure(s.t * s.k) / kure(s.t)][s.kurgu - 1](), 2),
  2: (s) => yuv([() => s.t * s.h + s.t * s.h, () => { const A = [s.a, s.b, s.c].reduce((t, e) => t + 6 * e * e, 0), Y = 4 * (s.a ** 2 + s.b ** 2 + s.c ** 2) + s.a ** 2 + (s.a ** 2 - s.b ** 2) + (s.b ** 2 - s.c ** 2) + s.c ** 2; return A - Y; }, () => { const a = s.L - 2 * s.x, b = s.W - 2 * s.x; return a + b + a + b; }, () => { const [p, q] = U[s.i - 1].map((t) => t * s.k), l = Math.hypot(p, q); return integral((x) => 6 * ((p * x) / q) * (l / q), 0, q, 200); }, () => (kure(s.t) + kure(s.t * s.k)) * s.d][s.kurgu - 1](), 2),
} };
module.exports = S;
