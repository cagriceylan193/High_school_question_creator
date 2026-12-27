// Matematik · questions/matematik-12-limit-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// limitler, noktaya çok yakın değerlerin iki yandan ortalamasıyla sayısal bulunur
const lim = (g, a, d = 4, h = 1e-4) => yuv((g(a + h) + g(a - h)) / 2, d);
const sag = (g, a, h = 1e-7) => g(a + h), sol = (g, a, h = 1e-7) => g(a - h);
const tarife = (s) => (x) => { let t = 0; const alt = Math.min(x, s.T); t += alt * s.p; if (x > s.T) t += (x - s.T) * s.q; return t; };
S["mat-12-limit-ilk-adim"] = (s) => {
  if (s.kurgu === 1) return lim((x) => x * x + s.b * x + s.c, s.a);
  if (s.kurgu === 2) return [s.L, s.d].reduce((a, b) => a + b);
  if (s.kurgu === 3) return lim((x) => s.m * (s.p + x) - s.n * (s.q - 2 * x), 0);
  if (s.kurgu === 4) return lim((x) => (x * x + (s.b - s.a) * x - s.a * s.b) / (x - s.a), s.a);
  return sag((t) => (t <= 1 ? s.A : s.A + s.B * Math.ceil(t - 1)), s.n);
};
S["mat-12-limit-uygulama"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((c) => s.q * s.T - c - sol(tarife(s), s.T, 1e-9), 0, 9000), 3);
  if (s.kurgu === 2) return lim((x) => (Math.sqrt(x + s.a) - s.b) / (x - s.c), s.c, 7);
  if (s.kurgu === 3) { const g = (t) => s.k * t * t + s.b * t; return lim((h) => (g(s.a + h) - g(s.a)) / h, 0); }
  if (s.kurgu === 4) { const { p, q, r } = s, g = (x) => (x <= p ? 2 + x / p : x === q ? 6.6 : x < r ? 5 + 0.09 * (x - q) ** 2 : 2.4 + 0.25 * (x - r)); let t = 0; for (let x = 1; x < 10; x++) if (Math.abs(sag(g, x) - g(x)) > 0.01 || Math.abs(sol(g, x) - g(x)) > 0.01) t += x; return t; }
  return lim((x) => (x ** 3 - s.a ** 3) / (x * x - s.a * s.a), s.a, 3);
};
S["mat-12-limit-iki-adim-zor"] = (s) => {
  if (s.kurgu === 1) { for (let m = -60; m <= 60; m++) for (let n = -200; n <= 200; n++) if (m * s.p - n === s.p ** 2 && m * s.q - n === s.c) return m + n; return NaN; }
  if (s.kurgu === 2) { for (let m = -30; m <= 30; m++) for (let n = -30; n <= 30; n++) { const g = (x) => (x - s.r) * (m * x + n); if (m && g(0) === -s.r * s.n && Math.abs(lim((x) => g(x) / (x - s.r), s.r) - s.L) < 1e-3) return g(s.s); } return NaN; }
  if (s.kurgu === 3) { const q = (t) => { const y = (t * t) / s.k; return kok((q) => q * q - t * t - (y - q) ** 2, 0, 1000); }; return yuv(q(0.01), 2); }
  if (s.kurgu === 4) return lim((x) => (Math.sqrt(x + s.b) - s.c) / (Math.sqrt(x + s.d) - s.e), s.a, 8);
  return yuv(kok((k) => (s.S * s.h + k) / s.B - s.h, 0, 5000), 4);
};
S["yazili-mat-12-limit-inceleme"] = { parts: {
  0: (s) => (s.kurgu === 1 ? s.q - s.d : s.kurgu === 2 ? (s.c * s.c - (s.a + s.b) * s.c + s.a * s.b) / (s.c - s.a) : s.kurgu === 3 ? s.k * (s.a + 1) ** 2 - s.k * s.a ** 2 : s.kurgu === 4 ? lim(tarife(s), s.T, 2, 1e-6) : (s.c * s.r * s.t) / (s.V + s.r * s.t)),
  1: (s) => (s.kurgu === 1 ? s.p + s.d : s.kurgu === 2 ? lim((x) => (x * x - (s.a + s.b) * x + s.a * s.b) / (x - s.a), s.a) : s.kurgu === 3 ? yuv((s.k * (s.a + 0.1) ** 2 - s.k * s.a ** 2) / 0.1, 6) : s.kurgu === 4 ? tarife(s)(s.x) : yuv((s.c * s.r * 1e9) / (s.V + s.r * 1e9), 3)),
  2: (s) => (s.kurgu === 1 ? s.q - s.p : s.kurgu === 2 ? lim((x) => (x * (x * x - (s.a + s.b) * x + s.a * s.b)) / (x - s.a), s.a) : s.kurgu === 3 ? lim((h) => (s.k * (s.a + h) ** 2 - s.k * s.a ** 2) / h, 0) : s.kurgu === 4 ? yuv(tarife(s)(1e9) / 1e9, 4) : yuv(((s.c * s.r * 1e-7) / (s.V + s.r * 1e-7)) / 1e-7, 4)),
} };
module.exports = S;
