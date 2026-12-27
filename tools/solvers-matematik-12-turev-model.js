// Matematik · questions/matematik-12-turev-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// türevler fark oranıyla, en iyi değerler taramayla, bağlı hızlar küçük zaman adımıyla sayısal bulunur
S["mat-12-turev-kural-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(turev((x) => s.a * x ** 3 + s.b * x, s.c), 4);
  if (s.kurgu === 2) return yuv(turev((x) => (s.p + s.m * (x - s.a)) * (s.q + s.n * (x - s.a)), s.a), 4);
  if (s.kurgu === 3) { const d = (x) => s.c + (x * s.q) / s.p; return d(1) - d(0); }
  if (s.kurgu === 4) return yuv(turev((t) => s.a * t ** 3 + s.b * t * t, s.t), 4);
  return yuv(turev((x) => (s.a * x + s.b) ** 2, s.c), 4);
};
S["mat-12-turev-teget-orta"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => s.a / x, m = turev(g, s.p, 1e-5), y0 = g(s.p) - m * s.p; return yuv((y0 * (-y0 / m)) / 2, 3); }
  if (s.kurgu === 2) { const g = (x) => -(x ** 3) + 3 * (s.p + s.g) * x * x - 3 * s.p * s.q * x + s.c; let n = 0; for (let i = 0; i < 4000; i++) { const x = i / 100; if (g(x + 0.01) > g(x) + 1e-9) n++; } return Math.round(n / 100); }
  if (s.kurgu === 3) return yuv(turev((x) => { const g = s.b + s.m * (x - s.a); return 5 + s.n * (g - s.b); }, s.a), 4);
  if (s.kurgu === 4) { const A = kok((A) => 3 * s.p ** 2 - 2 * A * s.p - (3 * s.q ** 2 - 2 * A * s.q), -200, 200); return yuv(2 * A * s.p - 3 * s.p ** 2, 5); }
  return yuv(turev((t) => (s.a + s.w * t) ** 2, 0), 5);
};
S["mat-12-turev-optimum-zor"] = (s) => {
  if (s.kurgu === 1) { const V = (x) => x * (s.a - 2 * x) ** 2; return yuv(V(enBuyuk(V, 0, s.a / 2)), 4); }
  if (s.kurgu === 2) { const A = (x) => 2 * x * (s.h - s.a * x * x); return yuv(A(enBuyuk(A, 0, Math.sqrt(s.h / s.a))), 4); }
  if (s.kurgu === 3) return yuv(-100 * turev((t) => Math.sqrt(s.L ** 2 - (s.x + (s.w / 100) * t) ** 2), 0), 4);
  if (s.kurgu === 4) return yuv(enBuyuk((v) => -(s.F + (v * v) / s.k) / v, 5, 400), 2);
  const A = (x) => x * (s.L - (s.m + 1) * x); return yuv(A(enBuyuk(A, 0, s.L / (s.m + 1))), 4);
};
const F1 = (s) => (x) => x ** 3 - 3 * s.a * s.a * x + s.c, N1 = (s) => (t) => s.k * t * t * (3 * s.b - t);
S["yazili-mat-12-turev-degisim"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(enBuyuk((x) => -F1(s)(x), 0, 12), 3) : s.kurgu === 2 ? yuv(enBuyuk(N1(s), 0, 3 * s.b), 3) : s.kurgu === 3 ? (4 * s.m ** 3) / s.n / s.n : s.kurgu === 4 ? yuv(turev((t) => s.V * t - (s.a / 2) * t * t, s.t), 5) : yuv(integral((x) => 3 * (s.r * s.r - x * x), -s.r, s.r), 4)),
  1: (s) => { if (s.kurgu === 1) return yuv(F1(s)(enBuyuk(F1(s), -12, 0)), 4); if (s.kurgu === 2) return yuv(N1(s)(enBuyuk(N1(s), 0, 3 * s.b)), 3); if (s.kurgu === 3) return yuv(enBuyuk((a) => -(a * a + (4 * a * 4 * s.m ** 3) / (a * a)), 0.5, 80), 3); if (s.kurgu === 4) return yuv(enBuyuk((t) => s.V * t - (s.a / 2) * t * t, 0, 60), 3); return yuv(turev((t) => 12 * (s.w * t) ** 2, s.t), 4); },
  2: (s) => { if (s.kurgu === 1) return yuv(turev(F1(s), s.b), 4); if (s.kurgu === 2) { const h = (t) => turev(N1(s), t); return yuv(h(enBuyuk(h, 0, 3 * s.b)), 2); } if (s.kurgu === 3) { const Q = (a) => a * a + (4 * a * 4 * s.m ** 3) / (a * a); return yuv(Q(enBuyuk((a) => -Q(a), 0.5, 80)), 4); } if (s.kurgu === 4) return yuv(integral((t) => s.V - s.a * t, 0, s.T), 5); return yuv(turev((t) => 4 * (s.w * t) ** 3, s.t), 3); },
} };
module.exports = S;
