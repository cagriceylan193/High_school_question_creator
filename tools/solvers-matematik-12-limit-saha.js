// Matematik · questions/matematik-12-limit-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// limitler, noktaya iki yandan çok yaklaşılarak ya da x çok büyük alınarak sayısal bulunur
const lim = (g, a, h = 1e-5) => (g(a - h) + g(a + h)) / 2;
const son = (g) => 2 * g(2e6) - g(1e6);
const par = (P) => (x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0] || i === P.length - 1) return P[i - 1][1] + ((x - P[i - 1][0]) * (P[i][1] - P[i - 1][1])) / (P[i][0] - P[i - 1][0]); };
const top = (a, r, n = 4000) => { let t = 0; for (let i = 0; i < n; i++) { t += a; a *= r; } return t; };
S["mat-12-limit-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(lim((x) => (x * x + s.b) / (x - s.c), s.a), 4);
  if (s.kurgu === 2) return yuv(lim((x) => (s.k * (x ** 3 - s.a ** 3)) / (x - s.a), s.a, 1e-4), 3);
  if (s.kurgu === 3) { const T = [-0.01, 0.01].map((t) => s.L + s.m * t); return yuv((T[0] + T[1]) / 2, 6); }
  if (s.kurgu === 4) return yuv(kok((a) => s.k * (s.p - 1e-9) + a - (s.b - s.p - 1e-9), -500, 500), 4);
  return yuv(kok((g) => s.p * g + s.h - (s.p * s.g + s.h), -500, 500), 4);
};
S["mat-12-limit-saha-orta"] = (s) => {
  if (s.kurgu === 1) return 1 * lim((x) => (s.k * (x - s.a)) / (s.a * x) / (x - s.a), s.a, 1e-6);
  if (s.kurgu === 2) return yuv(son((x) => (Math.sqrt(s.a ** 2 * x * x + s.b) + s.c * x) / (s.d * x + s.e)), 5);
  if (s.kurgu === 3) { let t = 0; for (let x = -60; x <= 60; x++) if (x * x - (s.a + s.b) * x + s.a * s.b === 0) t += x; return t; }
  if (s.kurgu === 4) { const q = s.p + s.d, g = par([[0, s.z], [s.p, q], [q, s.r], [q + 2, s.r + (s.r > 6 ? -2 : 2)]]); return yuv(lim((x) => g(g(x)), s.p, 1e-9), 4); }
  return yuv(top(s.s, s.r / 100), 3);
};
S["mat-12-limit-saha-zor"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => 1 / ((x + s.a) * (Math.sqrt(x + s.c ** 2 - s.a) + s.c)); return (g(s.a - 1e-6) + g(s.a + 1e-6)) / 2; }
  if (s.kurgu === 2) { const t = 1e-5, c = Math.hypot(s.a, t); return s.k / (c + s.a); }
  if (s.kurgu === 3) { for (let n = 0; n < 2000; n++) { const m = (s.a * s.a + n) / s.a, g = (x) => (x * x - m * x + n) / (x * x - (2 * s.a + s.d) * x + s.a * (s.a + s.d)); if (Math.abs(lim(g, s.a, 1e-3) - s.g) < 1e-3) return n; } }
  if (s.kurgu === 4) return yuv(son((x) => ((s.a - s.k * s.c) * x + s.b) / (x + s.c)), 4);
  return yuv(top((s.a / 2) ** 2, 1 / 4, 80), 4);
};
S["yazili-mat-12-limit-saha"] = { parts: {
  0: (s) => yuv([() => { const x = s.F * (s.k + 1); return kok((y) => 1 / x + 1 / y - 1 / s.F, 1, 1e5); }, () => s.p ** 2 / (2 * s.m), () => { let k = s.s; for (let i = 1; i < s.n; i++) k /= 2; return k; }, () => { let A = 0; for (let i = 0; i < 2; i++) A = (A * s.r) / 100 + s.D; return A; }, () => { const V = 10 * s.v0, x = V * s.k; return 2 / (1 / V + 1 / x); }][s.kurgu - 1](), 3),
  1: (s) => yuv([() => { const y = (x) => 1 / (1 / s.F - 1 / x); return 2 * y(2e8) - y(1e8); }, () => { const g = (x) => (x * x) / (2 * s.m); return (g(s.p) - g(s.p - 1e-6)) / 1e-6; }, () => top(s.s, 0.5, 80), () => { let A = 0; for (let i = 0; i < 400; i++) A = (A * s.r) / 100 + s.D; return A; }, () => { const V = 10 * s.v0, g = (x) => 2 / (1 / V + 1 / x); return 2 * g(2e8) - g(1e8); }][s.kurgu - 1](), 3),
  2: (s) => yuv([() => kok((x) => (s.F * x) / (x - s.F) - s.F * (s.q + 1), s.F + 1e-6, 1e5), () => { const e = turev((x) => (x * x) / (2 * s.m), s.p); return s.p ** 2 / (2 * s.m) + s.q * e; }, () => top(s.s ** 2, 0.25, 80), () => { let A = 0; for (let i = 0; i < 400; i++) A = ((A + s.D) * s.r) / 100; return A; }, () => { const V = 10 * s.v0; return kok((x) => 2 / (1 / V + 1 / x) - (2 * V) / (s.q + 1), 1e-6, 1e4); }][s.kurgu - 1](), 3),
} };
module.exports = S;
