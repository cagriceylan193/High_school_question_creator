// Matematik · questions/matematik-12-rasyonel-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// denklemler ikiye bölmeyle çözülür, tam sayı soruları denenerek sayılır, süreler benzetimle ölçülür
S["mat-12-rasyonel-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((A) => 1 / A + 1 / (s.k * A) - 1 / s.c, 0.01, 999), 5);
  if (s.kurgu === 2) { const f = (x) => (x * x + (s.a + s.b) * x + s.a * s.b) / (x + s.a); return yuv((f(-s.a + 1e-4) + f(-s.a - 1e-4)) / 2, 4); }
  if (s.kurgu === 3) return yuv((s.t * s.t - s.a * s.a) / (s.t * s.t + s.a * s.t), 9);
  if (s.kurgu === 4) { const N = (s.x * s.m * s.k) / (s.m - 1); return yuv(kok((x) => N / x - N / (s.m * x) - s.k, 0.1, 9999), 4); }
  return yuv(kok((x) => s.a / x / (s.b / (x * x)) - s.c, 0.001, 9999), 5);
};
const UC = [[9,12,18],[10,12,15],[10,15,18],[12,15,20],[14,15,35],[15,21,35],[16,20,48],[18,20,36],[20,21,28],[18,24,36],[20,24,30],[21,24,28],[20,30,36],[21,28,36],[21,28,60],[21,35,42],[24,30,40],[24,28,56],[24,35,40],[26,39,52],[27,36,54],[30,36,45],[30,45,54]];
S["mat-12-rasyonel-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const M = 10 * s.w * s.g, t = (M * s.h * s.d) / 100; return yuv(kok((x) => (100 * t) / (M - x) - s.g * s.d, 0, M - 0.001), 4); }
  if (s.kurgu === 2) return yuv(kok((v) => (s.m * s.k) / (v + s.w) - (s.n * s.k) / (v - s.w), s.w + 0.01, 99999), 3);
  if (s.kurgu === 3) { const L = (s.n * s.x * (s.x + s.d)) / s.d; return yuv(kok((x) => L / x - L / (x + s.d) - s.n, 0.01, 9999), 4); }
  if (s.kurgu === 4) { const h = (x) => x + (s.p * s.q) / x - (s.p + s.q), o = Math.sqrt(s.p * s.q), a = kok(h, 0.01, o), b = kok(h, o, 999); return yuv((a - b) ** 2 + ((s.p * s.q) / a - (s.p * s.q) / b) ** 2, 4); }
  { const [a, b, c] = UC[s.i - 1], A = kok((A) => 1 / a - A + (1 / c - A) - 1 / b, -9, 9), B = 1 / a - A, C = 1 / c - A; return yuv(1 / (A + B + C), 5); }
};
S["mat-12-rasyonel-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { const n = 2 ** s.a * 3 ** s.b * 5 ** s.c; let t = 0; for (let x = n + 1; x <= n + n * n; x++) if ((n * x) % (x - n) === 0) t++; return t; }
  if (s.kurgu === 2) { const c = 2 ** s.i * 3 ** s.j * 5 ** s.l - s.a * s.a - s.a * s.b; let t = 0; for (let x = -3000; x <= 3000; x++) if (x !== s.a && (x * x + s.b * x + c) % (x - s.a) === 0) t++; return t; }
  if (s.kurgu === 3) { let x = 1; for (let i = 0; i < 4000; i++) x = s.p - s.q + (s.p * s.q) / x; return yuv(x, 5); }
  if (s.kurgu === 4) { const t = (120 * s.L * s.k) / (s.k * s.k - s.w * s.w) / 60; return yuv(kok((v) => s.L / (v - s.w) + s.L / (v + s.w) - t, s.w + 1e-6, 9999), 3); }
  { const x = s.a + 1.7, y = (s.b * x + s.c) / (x - s.a), lim = (s.b * 1e9 + s.c) / (1e9 - s.a); return yuv((x - s.a) * (y - lim), 3); }
};
const SR = [[17, 399], [20, 144], [34, 99], [68, 24], [68, 48]];
S["yazili-mat-12-rasyonel-atolye"] = { parts: (() => {
  const F = (s) => SR[s.i - 1][1] * s.m, V = (s) => SR[s.i - 1][0];
  return {
    0: (s) => yuv([() => (s.n * s.N) / s.x, () => (s.D / s.a) * 100, () => { let t = s.s; for (let i = 0; i < s.T; i++) t += 1 / s.n; return t; }, () => kok((a) => (24 * a) / (12 * s.g) - s.k, 0, 9999), () => kok((y) => (y * (340 - V(s))) / 340 - F(s), 0, 9999)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => { let t = 0; for (let i = 0; i < 10; i++) t += ((s.N / s.x) * s.c) / 100; return t; }, () => (100 * s.D) / s.a - (100 * s.D) / (s.a + s.d), () => { for (let n = 1; n < 999; n++) if (Math.abs(s.s + s.T / n - (s.s + s.T / s.m)) < 1e-9) return n; }, () => { const a = (12 * s.g * s.k) / 24; return kok((x) => (24 * (a + x)) / (12 * s.g + x) - s.h, 0, 99999); }, () => kok((y) => (y * (340 + V(s))) / 340 - F(s), 0, 9999)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { for (let x = 5; x < 60; x++) if (Math.abs(s.N / x - s.N / s.z) < 1e-9) return x; }, () => kok((x) => (100 * s.D) / x - (100 * s.D) / s.z, 0.1, 99), () => s.s + s.T / 1e9, () => { const a = (12 * s.g * s.k) / 24; return kok((x) => (24 * a) / (12 * s.g + x) - s.u, 0, 99999); }, () => kok((x) => 340 / (340 - x) - 340 / (340 - s.z), 0, 300)][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
