// Matematik · questions/matematik-12-turev-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// türev formülü kullanılmadan: sayısal türev, tarama ile en büyük/en küçük, kök sayma
const enK = (g, a, b) => enBuyuk((t) => -g(t), a, b);
S["mat-12-turev-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(turev((x) => s.a * Math.sqrt(x), s.c * s.c), 4);
  if (s.kurgu === 2) { const g = (t) => s.a * t * t; return yuv((g(s.c + s.h) - g(s.c)) / s.h, 5); }
  if (s.kurgu === 3) return yuv(enK((x) => s.a * x * x - 2 * s.a * s.p * x + s.c, -50, 50), 3);
  if (s.kurgu === 4) { let n = 0; for (let x = -9.9995; x < 30; x += 0.001) if ((x - s.p) * (s.q - x) > 0) n++; return yuv(n / 1000, 2); }
  return yuv(turev((x) => s.k * (s.p * x + 3) + s.m * (s.q * x * 1 + 7) - s.k * s.m, s.a), 4);
};
S["mat-12-turev-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => turev((t) => s.a * t * t + s.b * t, x) - (2 * s.a * s.x + s.b), -100, 100), 3);
  if (s.kurgu === 2) return yuv(kok((t) => turev((z) => s.a * z * z, t) - 2 * s.a * s.t, 0, 100), 3);
  if (s.kurgu === 3) return yuv(enBuyuk((t) => (s.a * t) / (t * t + s.b * s.b), 0, 60), 3);
  if (s.kurgu === 4) { const g = (x) => x * x * (3 * s.k - x); return yuv(g(enBuyuk(g, 0, 3 * s.k)), 3); }
  const g = (x) => x ** 3 - 3 * s.p * x * x + s.c; return yuv(g(enBuyuk(g, -s.p, s.p)) - g(enK(g, s.p, 3 * s.p - 0.001)), 3);
};
S["mat-12-turev-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => (x - s.a) ** 2 + s.k * x; return yuv(g(enK(g, 0, 50)), 4); }
  if (s.kurgu === 2) { const q = s.p + s.d, g = (x) => 2 * x ** 3 - 3 * (s.p + q) * x * x + 6 * s.p * q * x, U = g(enBuyuk(g, s.p - s.d / 2, q)), A = g(enK(g, s.p, q + s.d / 2)); let n = 0; for (let k = Math.floor(A) - 2; k <= U + 2; k++) if (k > A + 1e-6 && k < U - 1e-6) n++; return n; }
  if (s.kurgu === 3) { const g = (r) => { const h = (14 * s.k - 5 * r) / 2; return 2 * r * h + 1.5 * r * r; }; return yuv(g(enBuyuk(g, 0, (14 * s.k) / 5)), 3); }
  if (s.kurgu === 4) { const u = (t) => kok((z) => (z - s.w * t) * s.H - z * s.h, 0, 1e5); return yuv((u(3) - u(1)) / 2, 3); }
  const V = (h) => ((s.R * h) / s.H) ** 2 * h; const Q = 3 * ((s.R * s.h) / s.H) ** 2 * s.y0, h = (t) => kok((z) => V(z) - V(s.h) - Q * t, 0, 200); return yuv((h(1e-4) - h(-1e-4)) / 2e-4, 3);
};
S["yazili-mat-12-turev-gunluk"] = { parts: {
  0: (s) => yuv([() => turev((t) => t ** 3 - 3 * (s.p + s.d) * t * t + 3 * s.p * (s.p + 2 * s.d) * t, 0), () => { const x = Array(4).fill(s.t), b = 6 * s.k - x.reduce((p, q) => p + q, 0); return s.t * s.t * b; }, () => turev((x) => s.a * x * x, 2 * s.m), () => s.h * s.t + (s.h * s.q * s.q) / s.t, () => { const D = s.L ** 3 / s.H; return (3 * s.L * s.L * s.L - 2 * s.L ** 3) / D; }][s.kurgu - 1](), 3),
  1: (s) => yuv([() => { const g = (t) => t ** 3 - 3 * (s.p + s.d) * t * t + 3 * s.p * (s.p + 2 * s.d) * t; return enK(g, s.p, 40) - enBuyuk(g, 0, s.p + s.d); }, () => enBuyuk((x) => x * x * (6 * s.k - 4 * x), 0, 1.5 * s.k), () => { const g = (x) => s.a * x * x, p = 2 * s.m, e = turev(g, p); return kok((x) => g(p) + e * (x - p), -50, 50); }, () => enK((x) => s.h * x + (s.h * s.q * s.q) / x, 1, 100), () => enBuyuk((x) => (6 * s.L * x - 6 * x * x) / (s.L ** 3 / s.H), 0, s.L)][s.kurgu - 1](), 3),
  2: (s) => yuv([() => { const g = (t) => t ** 3 - 3 * (s.p + s.d) * t * t + 3 * s.p * (s.p + 2 * s.d) * t; return g(enBuyuk(g, 0, s.p + s.d)) - g(enK(g, s.p, 40)); }, () => { const g = (x) => x * x * (6 * s.k - 4 * x); return g(enBuyuk(g, 0, 1.5 * s.k)); }, () => { const g = (x) => s.a * x * x, p = 2 * s.m, e = turev(g, p), y = g(p) - e * p; return Math.abs((kok((x) => g(p) + e * (x - p), -50, 50) * y) / 2); }, () => { const g = (x) => s.h * x + (s.h * s.q * s.q) / x; return g(enK(g, 1, 100)); }, () => { const D = s.L ** 3 / s.H; return turev((x) => (3 * s.L * x * x - 2 * x ** 3) / D, s.L / 2); }][s.kurgu - 1](), 4),
} };
module.exports = S;
