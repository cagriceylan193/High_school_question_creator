// Matematik · questions/matematik-12-turev-uygulama.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// türev sayısal fark oranıyla, en büyük ve en küçük değerler tarama ile bulunur
const enKucukD = (g, a, b) => g(enBuyuk((x) => -g(x), a, b)), enBuyukD = (g, a, b) => g(enBuyuk(g, a, b));
S["mat-12-degisim-orani-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(turev((r) => 3 * r * r, s.r), 3);
  if (s.kurgu === 2) return yuv(turev((x) => x ** 3, s.a), 3);
  if (s.kurgu === 3) return (s.B - s.A) / (s.q - s.p);
  if (s.kurgu === 4) return yuv(turev((t) => s.a + s.b * t - s.c * t * t, s.t), 3);
  return yuv(turev((x) => s.a + s.b * x + (x * x) / s.d, s.q), 3);
};
S["mat-12-turev-model-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(enBuyukD((t) => s.h0 + s.b * t - 5 * t * t, 0, 30), 3);
  if (s.kurgu === 2) return yuv(enKucukD((x) => s.c + integral((t) => 2 * s.a * (t - s.p), 0, x, 20), 0, 20), 3);
  if (s.kurgu === 3) { const g = (x) => x * x + s.c; return yuv(g(s.p) - s.p * turev(g, s.p), 3); }
  if (s.kurgu === 4) return yuv(enKucukD((x) => x ** 3 - 3 * s.p * s.p * x + s.c, 0, 20), 3);
  return yuv(enKucukD((x) => (s.S - x) ** 2 + s.a * x * x, 0, s.S), 3);
};
S["mat-12-ekstremum-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(enKucukD((x) => (x + 2 * s.a) * (s.A / x + 2 * s.b), 0.5, 200), 3);
  if (s.kurgu === 2) return yuv(enBuyukD((x) => 3 * x * x * s.H * (1 - x / s.R), 0, s.R), 3);
  if (s.kurgu === 3) return yuv(enKucukD((t) => Math.hypot(s.d - s.U * t, s.W * t), 0, s.d / s.U), 3);
  if (s.kurgu === 4) return yuv(enBuyuk((x) => -(s.c * Math.hypot(s.a, x) + s.p * (3 * s.a - x)), 0, 3 * s.a), 1);
  const g = (x) => s.a * x * x, P = -s.a * s.q * s.q, t = kok((x) => g(x) - x * turev(g, x) - P, 0.01, 50); return yuv((2 * t * (g(t) - P)) / 2, 2);
};
S["yazili-mat-12-turev-inceleme"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(turev((t) => s.h0 + s.b * t - 5 * t * t, s.t), 3) : s.kurgu === 2 ? s.F * s.N : s.kurgu === 3 ? yuv(enBuyukD((t) => t ** 3 - (3 * (s.p + s.q) * t * t) / 2 + 3 * s.p * s.q * t + s.c + s.q ** 3, 0, (s.p + s.q) / 2), 3) : s.kurgu === 4 ? s.x * (s.w - s.x - s.x) : s.x * (s.b - s.m * s.x)),
  1: (s) => (s.kurgu === 1 ? yuv(enBuyuk((t) => s.b * t - 5 * t * t, 0, 20), 3) : s.kurgu === 2 ? yuv(enBuyuk((x) => (s.F + x) * (s.N - s.c * x), 0, 60), 3) : s.kurgu === 3 ? yuv(enKucukD((t) => t ** 3 - (3 * (s.p + s.q) * t * t) / 2 + 3 * s.p * s.q * t + s.c + s.q ** 3, (s.p + s.q) / 2, s.q + 2), 3) : s.kurgu === 4 ? yuv(enBuyuk((x) => x * (s.w - 2 * x), 0, s.w / 2), 3) : yuv(enBuyuk((x) => x * (s.b - s.m * x), 0, s.a), 3)),
  2: (s) => { if (s.kurgu === 1) return yuv(enBuyukD((t) => s.h0 + s.b * t - 5 * t * t, 0, 20), 3); if (s.kurgu === 2) return yuv(enBuyukD((x) => (s.F + x) * (s.N - s.c * x), 0, 60), 3); if (s.kurgu === 3) { const g = (t) => t ** 3 - (3 * (s.p + s.q) * t * t) / 2 + 3 * s.p * s.q * t; let c = 0; for (let t = 0; t < s.q + 2; t += 0.01) if (g(t + 0.01) < g(t)) c++; return Math.round(c / 100); } if (s.kurgu === 4) return yuv(enBuyukD((x) => x * (s.w - 2 * x), 0, s.w / 2), 3); return yuv(enBuyukD((x) => x * (s.b - s.m * x), 0, s.a), 3); },
} };
module.exports = S;
