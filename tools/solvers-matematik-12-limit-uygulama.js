// Matematik · questions/matematik-12-limit-uygulama.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// limitler, noktaya iki yandan yaklaşan değerlerle (Richardson ile iyileştirilerek) sayısal hesaplanır; bilinmeyenler sayısal çözümle bulunur
const sag = (g, a, h = 1e-3) => (g(a + h) * 1 - 6 * g(a + h / 2) + 8 * g(a + h / 4)) / 3;
const sol = (g, a, h = 1e-3) => sag((x) => g(2 * a - x), a, h);
const lim = (g, a, h = 1e-3) => (sag(g, a, h) + sol(g, a, h)) / 2;
const son = (g) => sag((u) => g(1 / u), 0, 1e-4); // x → ∞
S["mat-12-limit-uygulama-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(son((x) => (s.a * x + s.b) / (s.c * x + s.d)), 3);
  if (s.kurgu === 2) return yuv(lim((x) => ((x + s.a) ** 2 - s.a * s.a) / x, 0), 4);
  if (s.kurgu === 3) { const f = (x) => (x < s.p ? s.a * x + s.b : x * x + s.c); return yuv(sol(f, s.p) + sag(f, s.p), 4); }
  if (s.kurgu === 4) return yuv(sag((x) => Math.abs(x - s.a) / (x - s.a) + s.k * x, s.a), 4);
  return yuv(kok((k) => sol((x) => k * x + s.b, s.p) - sag((x) => x * x + s.d, s.p), -50, 50), 4);
};
S["mat-12-limit-uygulama-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.m * x * x + s.n * x; return yuv(lim((x) => (f(x) - f(s.a)) / (x - s.a), s.a), 4); }
  if (s.kurgu === 2) return yuv(lim((x) => (x * x - (s.a + s.b) * x + s.a * s.b) / (x * x - (s.a + s.c) * x + s.a * s.c), s.a), 4);
  if (s.kurgu === 3) return yuv(lim((x) => (s.k * x) / (Math.sqrt(x + s.b * s.b) - s.b), 0, 1e-2), 3);
  if (s.kurgu === 4) { const r = kok((r) => lim((x) => ((x - s.a) * (x - r)) / (x - s.a), s.a) - s.g, -100, 100); return yuv(s.a * r, 3); }
  const n = 4000; return yuv((n * 2 * s.r * Math.sin(Math.PI / n) * s.p) / Math.PI, 3);
};
S["mat-12-limit-uygulama-zor"] = (s) => {
  if (s.kurgu === 1) { const m = -3 * s.a * s.a, n = -(s.a ** 3 + m * s.a); return yuv(lim((x) => (x ** 3 + m * x + n) / (x - s.a) ** 2, s.a, 0.1), 4); }
  if (s.kurgu === 2) { const T = (t) => s.A + s.B / (t + 1), E = yuv(son(T), 4); for (let t = 0; ; t++) if (T(t) - E < s.d) return t; }
  if (s.kurgu === 3) return yuv(lim((x) => (x * x - s.a * s.a) / (Math.sqrt(x + s.b) - s.c), s.a, 1e-2), 2);
  if (s.kurgu === 4) { const f = (x) => (s.k * (x * x - s.p * s.p)) / Math.abs(x - s.p); return yuv(sag(f, s.p) - sol(f, s.p), 4); }
  return yuv(son((x) => Math.sqrt(x * x + s.a * x + s.b) - x), 3);
};
S["yazili-mat-12-limit-uygulama"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(lim((t) => (100 * t) / (t + s.a), s.t), 5) : s.kurgu === 2 ? yuv(sol((x) => (x <= s.T ? s.F + s.r * x : s.F + s.G + s.s * x), s.T), 3) : s.kurgu === 3 ? yuv(((s.a + s.x) / (s.b + s.x)) * 100, 5) : s.kurgu === 4 ? yuv(lim((x) => (x * x - (s.a + s.b) * x + s.a * s.b) / (x - s.a), s.a), 4) : yuv((s.K * (2 * s.a) ** 2) / ((2 * s.a) ** 2 + s.a * s.a), 5)),
  1: (s) => (s.kurgu === 1 ? yuv(kok((t) => (100 * t) / (t + s.a) - s.p, 0, 5000), 4) : s.kurgu === 2 ? yuv(sag((x) => (x <= s.T ? s.F + s.r * x : s.F + s.G + s.s * x), s.T), 3) : s.kurgu === 3 ? yuv(kok((x) => (100 * (s.a + x)) / (s.b + x) - s.p, 0, 5000), 4) : s.kurgu === 4 ? yuv((s.t * s.t - (s.a + s.b) * s.t + s.a * s.b) / (s.t - s.a), 5) : yuv(son((t) => (s.K * t * t) / (t * t + s.a * s.a)), 2)),
  2: (s) => { if (s.kurgu === 1) return yuv(son((t) => (100 * t) / (t + s.a)), 2); if (s.kurgu === 2) { const f = (x) => (x <= s.T ? s.F + s.r * x : s.F + s.G + s.s * x); return yuv(sag(f, s.T) - sol(f, s.T), 3); } if (s.kurgu === 3) return yuv(son((x) => (100 * (s.a + x)) / (s.b + x)), 2); if (s.kurgu === 4) return yuv(kok((x) => x * x - (s.a + s.b) * x + s.a * s.b - s.c * (x - s.a), s.c + s.b < s.a ? -100 : s.a + 0.5, s.c + s.b < s.a ? s.a - 0.5 : 200), 4); return yuv(kok((t) => (t * t) / (t * t + s.a * s.a) - 0.5, 0, 200), 4); },
} };
module.exports = S;
