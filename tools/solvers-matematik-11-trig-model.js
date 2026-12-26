// Matematik · questions/matematik-11-trig-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// koordinatla kurma, tarama ve sayma ile
const RAD = Math.PI / 180;
const uzk = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const kos = (r, t) => [r * Math.cos(t * RAD), r * Math.sin(t * RAD)];
const cokgenAlan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
S["mat-11-trig-ilk-adim"] = (s) => {
  if (s.kurgu === 1) { let a = 0; for (let i = 0; i < s.t; i++) a += 360 / 60; return a; }
  if (s.kurgu === 2) return (s.M - s.m) / 2;
  if (s.kurgu === 3) return yuv(100 * s.c * s.k * Math.sin(Math.asin(s.p / s.c)), 4);
  if (s.kurgu === 4) return yuv(((s.t * RAD * s.R) / s.r) / RAD, 4);
  return (s.x2 - s.x1) / s.n;
};
S["mat-11-trig-alan-uzunluk"] = (s) => {
  if (s.kurgu === 1) { const D = kos(s.b, s.t); return yuv(cokgenAlan([[0, 0], [s.a, 0], [s.a + D[0], D[1]], D]), 4); }
  if (s.kurgu === 2) return yuv(cokgenAlan(Array.from({ length: 12 }, (_, i) => kos(s.r, 30 * i))), 4);
  if (s.kurgu === 3) { const T = 2 * Math.PI * s.n, g = (x) => Math.sin(s.b * x) - 0.5, N = 200003; let c = 0; for (let i = 0; i < N; i++) if (g((i * T) / N) * g(((i + 1) * T) / N) < 0) c++; return c; }
  if (s.kurgu === 4) return yuv(uzk(kos(s.p * s.k, 30), kos(s.q * s.k, 90)), 4);
  const R = kok((r) => 2 * r * Math.sin(30 * RAD) - s.a, 0.01, 500); return yuv(3 * R * R, 3);
};
S["mat-11-trig-iki-adim-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((h) => h / (s.p / s.q) - h / (s.r / s.s) - s.d, 0, 5000), 4);
  if (s.kurgu === 2) { const B = kos(s.a, 210), C = kos(s.b, 330), t = B[0] / (B[0] - C[0]); return yuv(-(B[1] + t * (C[1] - B[1])), 4); }
  if (s.kurgu === 3) { const d = uzk([s.p * s.k, 0], kos(s.q * s.k, 60)); return yuv(kok((x) => uzk([s.m * s.k, 0], kos(x, 120)) - d, 0, 500), 4); }
  if (s.kurgu === 4) { const t = s.n === 2 && s.s > 0 ? 1 : kok((x) => x + s.s / x - s.n, 1, 100); return yuv(t ** 3 + s.s / t ** 3, 2); }
  let b = -1e9; for (let i = 0; i <= 3600; i++) { const x = (i / 10) * RAD; b = Math.max(b, Math.cos(x) ** 2 + s.p * Math.sin(x) + s.q); } return yuv(b, 4);
};
const ferris = (s, t) => s.c + s.r - s.r * Math.cos((2 * Math.PI * t) / s.P);
S["yazili-mat-11-periyodik-model"] = { parts: {
  0: (s) => { if (s.kurgu === 1) return yuv(ferris(s, enBuyuk((t) => ferris(s, t), 0, s.P)), 3); if (s.kurgu === 2) { const h = (t) => s.d + s.a * Math.sin((Math.PI * t) / 6); return yuv(h(enBuyuk((t) => -h(t), 0, 12)), 3); } if (s.kurgu === 3) return yuv(enBuyuk((t) => Math.sin((Math.PI * (t - 9)) / 12), 0, 24), 3); if (s.kurgu === 4) return yuv(s.r - s.r * Math.cos(60 * RAD), 4); let c = 0; const g = (t) => Math.sin((2 * Math.PI * (t + 0.013)) / s.P); for (let i = 0; i < 6000; i++) if (g(i / 100) < 0 && g((i + 1) / 100) >= 0) c++; return c; },
  1: (s) => (s.kurgu === 1 ? yuv(kok((t) => ferris(s, t) - s.c - s.r, 0, s.P / 2), 3) : s.kurgu === 2 ? yuv(s.d + s.a * Math.sin(Math.PI / 6), 4) : s.kurgu === 3 ? s.d + s.a - (s.d - s.a) : s.kurgu === 4 ? yuv(s.r - s.r * Math.cos(Math.PI), 4) : s.d + s.a - (s.d - s.a)),
  2: (s) => (s.kurgu === 1 ? yuv(ferris(s, s.P / 3), 4) : s.kurgu === 2 ? yuv(enBuyuk((t) => -Math.sin((Math.PI * t) / 6), 0, 12), 3) : s.kurgu === 3 ? yuv(s.d + s.a * Math.sin((Math.PI * 2) / 12), 4) : s.kurgu === 4 ? yuv((s.n * 2 * 3 * s.r) / 100, 4) : yuv(((60 / s.P) * (s.a + s.a)) / 1000, 4)),
} };
module.exports = S;
