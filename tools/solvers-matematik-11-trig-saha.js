// Matematik · questions/matematik-11-trig-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// uzunluk, açı ve alanlar koordinatlarla kurulup ölçülür; bilinmeyen açılar sayısal çözümle bulunur
const D = Math.PI / 180, uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]), yon = (P, r, t) => [P[0] + r * Math.cos(t * D), P[1] + r * Math.sin(t * D)];
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
S["mat-11-trig-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return kok((x) => x * 180 - 10 * s.n, 0, 10);
  if (s.kurgu === 2) return yuv(kok((x) => Math.cos(x * D) - Math.sin(s.a * D), 0, 90), 4);
  if (s.kurgu === 3) { const t = kok((t) => Math.sin(t) - s.a / s.c, 0, Math.PI / 2); return +Math.tan(t).toFixed(9); }
  if (s.kurgu === 4) { const g = (x) => Math.tan(s.b * x * D); for (let p = 1; p <= 1800; p++) { const q = p / 10; if ([1.3, 2.1, 0.7].every((x) => Math.abs(g(x) - g(x + q)) < 1e-6)) return q; } }
  return yuv(alan([[0, 0], [s.b, 0], yon([0, 0], s.a, 30)]), 5);
};
S["mat-11-trig-saha-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(s.a * Math.sin(150 * D) + s.b * Math.cos(60 * D) - s.c * Math.cos(120 * D), 5);
  if (s.kurgu === 2) { const h = kok((c) => c * (s.q / 10) * 0 + c - s.a, 0, 1000) * (s.q / 10); return yuv(h / (s.p / 10), 5); } // ortak yükseklik: |BC| sin B = |AC| sin A
  if (s.kurgu === 3) { const x = kok((x) => Math.sin(x) + Math.cos(x) - s.p / s.q, 0, Math.PI / 4); return +(Math.sin(x) * Math.cos(x)).toFixed(9); }
  if (s.kurgu === 4) return yuv(s.h / Math.tan(Math.atan2(s.a, s.b)), 5);
  return yuv(s.H + yon([0, 0], s.L, 90 - 6 * s.t)[1], 5);
};
S["mat-11-trig-saha-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(uz([0, 0], yon([s.a, 0], s.b, 60)), 5);
  if (s.kurgu === 2) { const x = kok((x) => Math.sqrt(Math.max(0, s.c * s.c - x * x)) ** 2 + (s.a - x) ** 2 - s.b * s.b, -s.c, s.c), y = Math.sqrt(s.c * s.c - x * x); return yuv(uz([x, y], [s.a / 2, 0]), 4); }
  if (s.kurgu === 3) { const t = Math.atan2(s.p, s.q); return +(Math.cos(t) ** 4 - Math.sin(t) ** 4).toFixed(9); }
  if (s.kurgu === 4) return yuv(alan([[-0.3 * s.p, 0], yon([0, 0], -0.6 * s.q, 30), [0.7 * s.p, 0], yon([0, 0], 0.4 * s.q, 30)]), 5);
  return yuv(s.d * Math.tan(Math.atan2(s.b, s.c)) - s.d * Math.tan(Math.atan2(s.a, s.c)), 5);
};
S["yazili-mat-11-trig-saha"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(yon([0, s.H], s.L, 30)[1], 5) : s.kurgu === 2 ? +Math.cos(kok((t) => s.l * Math.sin(t) - s.x, 0, Math.PI / 2)).toFixed(9) : s.kurgu === 3 ? Math.max(...Array.from({ length: 121 }, (_, i) => yuv(12 + s.A * Math.sin((Math.PI * i) / 60), 6))) : s.kurgu === 4 ? +Math.sin(Math.atan2(s.b, -s.a)).toFixed(9) : yuv(yon([0, 0], s.l, Math.asin(s.h / s.l) / D)[1], 5)),
  1: (s) => (s.kurgu === 1 ? Math.min(...Array.from({ length: 360 }, (_, t) => yuv(yon([0, s.H], s.L, t)[1], 5))) : s.kurgu === 2 ? yuv(s.l - s.l * Math.cos(kok((t) => s.l * Math.sin(t) - s.x, 0, Math.PI / 2)), 5) : s.kurgu === 3 ? yuv(12 + s.A * Math.sin((Math.PI * s.m) / 6), 5) : s.kurgu === 4 ? (() => { const t = Math.atan2(s.b, -s.a); return +(Math.sin(t) - Math.cos(t)).toFixed(9); })() : (() => { const a = Math.asin(s.h / s.l) / D; return yuv(uz(yon([0, 0], s.l, a), yon([2 * s.l, 0], s.l, 180 - a)), 5); })()),
  2: (s) => { if (s.kurgu === 1) return yuv((s.n * integral(() => s.L, 0, 6)) / 60, 5); if (s.kurgu === 2) return yuv(s.l - s.l * Math.cos(60 * D), 5); if (s.kurgu === 3) { let m = 99, k = 0; for (let i = 0; i < 120; i++) { const g = 12 + s.A * Math.sin((Math.PI * i) / 60); if (g < m - 1e-9) { m = g; k = i / 10; } } return k; } if (s.kurgu === 4) return +Math.tan(Math.PI - Math.atan2(s.b, -s.a)).toFixed(9); return yuv(uz(yon([0, 0], s.l, 60), yon([2 * s.l, 0], s.l, 120)), 5); },
} };
module.exports = S;
