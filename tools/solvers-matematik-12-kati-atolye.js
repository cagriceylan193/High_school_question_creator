// Matematik · questions/matematik-12-kati-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// hacimler kesit alanlarının sayısal toplamıyla, uzunluklar arama ile bulunur (π = 3)
const UU = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [10, 24, 26], [15, 20, 25], [20, 15, 25]];
const koni = (r, h) => integral((x) => 3 * ((r * x) / h) ** 2, 0, h);
S["mat-12-kati-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((a) => 14 * a - 14 * s.a, 0, 100) ** 3, 3);
  if (s.kurgu === 2) { const r = kok((t) => 2 * 3 * t - 6 * s.r, 0, 100); return yuv(3 * r * r * s.h, 3); }
  if (s.kurgu === 3) return [s.a, s.b].reduce((t, v) => t + v + s.h + v + s.h, 0) + s.k;
  if (s.kurgu === 4) return yuv(koni(s.r, s.p) + koni(s.r, s.q), 3);
  return yuv(kureYuz(s.r) / 2 - s.k, 2);
};
// küre yüzeyi: hacmin yarıçapa göre türevi
function kureYuz(r) { const V = (R) => integral((x) => 3 * (R * R - x * x), -R, R), e = 1e-3; return (V(r + e) - V(r - e)) / (2 * e); }
S["mat-12-kati-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const [a, h] = UU[s.i - 1]; return yuv(4 * 2 * a * s.c + 4 * a * Math.hypot(a, h), 3); }
  if (s.kurgu === 2) { const r = s.a / 2; return yuv(s.a * s.a * s.h - 3 * r * r * s.h, 3); }
  if (s.kurgu === 3) return yuv(kok((x) => 3 * (2 * s.p) ** 2 * (s.h - x) - 3 * (2 * s.q) ** 2 * x, 0, 100), 4);
  if (s.kurgu === 4) return yuv((2 * 3 * s.r * s.L) / 2 + 2 * ((3 * s.r * s.r) / 2), 3);
  return yuv(kok((k) => k / s.d - s.a / s.H, 0, 100) ** 2, 3);
};
S["mat-12-kati-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { const [a, , c] = UU[s.i - 1], R = c - s.r, D = c + a; return yuv(kok((h) => Math.hypot(D - R - s.r, h - R - s.r) - R - s.r, R + s.r, 200), 4); }
  if (s.kurgu === 2) { const [a, b] = UU[s.i - 1], l = s.k * a, m = s.k * b, t = (2 * Math.PI * (l / 4)) / l; return yuv(Math.hypot(l - m * Math.cos(t), m * Math.sin(t)), 4); }
  if (s.kurgu === 3) { const d = (A, B, C, D) => { const v = (P) => P.map((k, i) => k - A[i]), [p, q, r] = [v(B), v(C), v(D)]; return Math.abs(p[0] * (q[1] * r[2] - q[2] * r[1]) - p[1] * (q[0] * r[2] - q[2] * r[0]) + p[2] * (q[0] * r[1] - q[1] * r[0])) / 6; }, a = s.a; return yuv(s.k * d([0, 0, 0], [a, a, 0], [a, 0, a], [0, a, a]), 3); }
  if (s.kurgu === 4) { const [a, b] = UU[s.i - 1].map((v) => v * s.k), c = Math.hypot(a, b), h = (a * b) / c, p = Math.sqrt(a * a - h * h); return yuv(koni(h, p) + koni(h, c - p), 3); }
  const V = (x) => integral((t) => ((s.w * t) / s.H) * s.L, 0, x), Q = (s.w * s.L * (s.q ** 2 - s.p ** 2)) / (2 * s.H); return yuv(kok((x) => V(x) - V(s.p) - Q, s.p, s.H), 4);
};
const uc = (s) => koni(s.r, s.h), top3 = (r) => integral((x) => 3 * (r * r - x * x), -r, r), ic = (s) => [s.a, s.b, s.c].reduce((t, v) => t * (v - s.t - s.t), 1);
S["yazili-mat-12-kati-atolye"] = { parts: {
  0: (s) => yuv([() => (3 * (s.k * s.r) ** 2 * s.h) / 10, () => uc(s), () => 3 * s.R * s.R * s.H, () => (UU[s.i - 1][0] * UU[s.i - 1][1] * s.c) / 2, () => ic(s)][s.kurgu - 1](), 3),
  1: (s) => yuv([() => kok((x) => 3 * s.r ** 2 * x - 3 * (s.k * s.r) ** 2 * s.h, 0, 5000), () => 3 * s.r ** 2 * (s.L - s.h) + uc(s), () => s.m * top3(s.r), () => Math.hypot(UU[s.i - 1][0], UU[s.i - 1][1]) * s.c, () => s.a * s.b * s.c - ic(s)][s.kurgu - 1](), 3),
  2: (s) => yuv([() => kok((x) => (s.k * s.r) ** 2 * x - s.r ** 2 * s.k ** 2 * s.z, 0, 100), () => 3 * s.r ** 2 * s.h - uc(s), () => { let n = 0; while ((n + 1) * s.m * top3(s.r) <= 3 * s.R * s.R * s.H + 1e-3) n++; return n; }, () => { const [a, b] = UU[s.i - 1]; return 2 * ((a * b) / 2) + a * s.c + b * s.c + Math.hypot(a, b) * s.c; }, () => [[s.a, s.b], [s.b, s.c], [s.a, s.c]].reduce((t, [p, q]) => t + p * q + q * p, 0)][s.kurgu - 1](), 3),
} };
module.exports = S;
