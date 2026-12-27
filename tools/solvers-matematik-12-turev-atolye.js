// Matematik · questions/matematik-12-turev-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// türevler sayısal alınır; en büyük / en küçük değerler taranarak, kökler ikiye bölmeyle bulunur
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [20, 21, 29], [21, 20, 29], [7, 24, 25], [24, 7, 25]];
const enk = (g, a, b) => enBuyuk((x) => -g(x), a, b);
S["mat-12-turev-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(turev((x) => s.c - (s.k * s.p ** 3) / (x * x), s.p), 4);
  if (s.kurgu === 2) return yuv(kok((x) => turev((t) => s.a * t * t - (2 * s.a * s.p - 1) * t + s.c, x) - 1, 0, 99), 4);
  if (s.kurgu === 3) return yuv(turev((x) => (x * x + s.a) * (s.b * x + s.c), s.p), 4);
  if (s.kurgu === 4) { let y = s.A; for (let i = 0; i < 10; i++) y += (s.B * s.h) / 10; return yuv(y, 4); }
  return yuv(turev((x) => (x * s.k * x) / 2, s.p), 4);
};
S["mat-12-turev-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const p = s.a + s.g, q = s.m * s.g, e = q / (p - s.a), F = (x) => q + e * (x - p) + 0.3 * (x - p) ** 2; return yuv(turev((x) => x * F(x), p), 4); }
  if (s.kurgu === 2) return yuv(s.a + s.b + s.c + integral((x) => 2 * s.a * x + s.b, 1, s.p, 100), 4);
  if (s.kurgu === 3) { const A = (x) => x * (s.b - (s.b * x) / s.a); return yuv(A(enBuyuk(A, 0, s.a)), 3); }
  if (s.kurgu === 4) { const F = (x) => s.a * x * x + s.a * s.k * s.k, t = enk((x) => F(x) / x, 0.05, 20); return yuv(F(t) / t, 3); }
  { const [p, q] = U[s.i - 1]; return yuv(turev((t) => Math.hypot(s.k * p, s.k * q + s.w * t), 0), 4); }
};
S["mat-12-turev-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { const V = (h) => (s.R * s.R - (h - s.R) ** 2) * h; return yuv(enBuyuk(V, s.R, 2 * s.R), 3); }
  if (s.kurgu === 2) { const [p, q] = U[s.i - 1], b = s.k * p - s.a, c = s.k * q, L = (x) => Math.hypot(x, s.a) + Math.hypot(c - x, b); return yuv(L(enk(L, 0, c)), 4); }
  if (s.kurgu === 3) { // y = x² eğrisinin teğeti ikinci parabolü tek noktada kessin: ayırıcı sıfır
    const D = (e) => (2 * s.m + e) ** 2 - 4 * (s.m * s.m + s.m * s.g + (e * e) / 4); return yuv(kok(D, 0, 999), 4); }
  if (s.kurgu === 4) { const V = (h) => (s.L * ((s.W * h) / s.H) * h) / 2, q = (s.z * s.L * s.W * s.h) / s.H, der = (v) => kok((h) => V(h) - v, 0, 2 * s.H), v0 = V(s.h); return yuv(turev((t) => der(v0 + q * t), 0, 1e-4), 4); }
  { const F = (x) => s.k * x ** 3 - 3 * s.k * s.p * s.p * x; return yuv(-F(enk(F, 0, 20)), 3); }
};
S["yazili-mat-12-turev-atolye"] = { parts: (() => {
  const N = (s) => (x) => x * x - s.a, kes = (F, p) => kok((x) => F(p) + turev(F, p) * (x - p), -999, 999);
  const Y = (s) => (t) => (s.q * t * t * (3 * s.T - t)) / (3 * s.T * s.T), V = (s) => (r) => 3 * r * r * (3 * s.k - r), W = (s) => (x) => x ** 4 - 2 * s.a * s.a * x * x + s.a ** 4 + s.c;
  const G = (s) => (x) => 2 * x * s.c * s.p + 2 * ((s.p * s.q * s.m * s.m) / x) * s.c * s.q;
  return {
    0: (s) => yuv([() => turev(N(s), s.p), () => turev(Y(s), s.t), () => V(s)(s.t), () => enk(W(s), 0, 10), () => G(s)(s.t)][s.kurgu - 1](), 3),
    1: (s) => yuv([() => kes(N(s), s.p), () => kok((t) => turev(Y(s), t), 1, 10 * s.T), () => enBuyuk(V(s), 0, 3 * s.k), () => W(s)(0) - W(s)(enk(W(s), 0, 10)), () => enk(G(s), 0.5, 100)][s.kurgu - 1](), 3),
    2: (s) => yuv([() => kes(N(s), s.b), () => { const y = Y(s); return y(kok((t) => turev(y, t), 1, 10 * s.T)); }, () => V(s)(enBuyuk(V(s), 0, 3 * s.k)), () => turev(W(s), s.p), () => G(s)(enk(G(s), 0.5, 100))][s.kurgu - 1](), 3),
  };
})() };
module.exports = S;
