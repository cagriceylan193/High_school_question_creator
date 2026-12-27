// Matematik · questions/matematik-12-turev-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// türevler sayısal, en büyük değerler taramayla, teğetin ikinci kesişimi kök aramayla bulunur
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]];
const T = (g, x) => { const h = 1e-4 * Math.max(1, Math.abs(x)); return (8 * (g(x + h) - g(x - h)) - (g(x + 2 * h) - g(x - 2 * h))) / (12 * h); };
S["mat-12-turev-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(T((x) => s.k * x * x + s.m * x, s.a), 5);
  if (s.kurgu === 2) return yuv(T((x) => (s.b * x * x + s.a) / x, s.c), 9);
  if (s.kurgu === 3) { const g = (x) => s.m * x + s.n; return yuv(g(s.p) + T(g, s.p), 5); }
  if (s.kurgu === 4) { const t = s.a + s.b; return yuv(kok((v) => s.d - v * (t - s.a), 0, 1e3), 4); }
  return yuv(kok((x) => T((t) => s.a * t * t + s.b * t, x) - (2 * s.a * s.x + s.b), 0, 50), 4);
};
S["mat-12-turev-saha-orta"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => (x * x) / s.k, p = (s.k * s.m) / 2, e = -1 / T(g, p); return yuv(g(p) - e * p, 4); }
  if (s.kurgu === 2) return yuv(T((x) => (x - s.a) * (x - s.b) * (x - s.c), s.a), 4);
  if (s.kurgu === 3) { const [p, q] = U[s.i - 1]; return yuv(T((x) => Math.sqrt(x * x + (s.k * q) ** 2), s.k * p), 9); }
  if (s.kurgu === 4) { const g = (a) => a * a * (3 * s.k - 2 * a); return yuv(g(enBuyuk(g, 0, 1.5 * s.k)), 3); }
  return yuv(T((t) => (s.a + s.u * t) * (s.b - s.w * t), 0), 5);
};
S["mat-12-turev-saha-zor"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => x ** 3 - s.b * x * x + s.c * x, m = 3 * s.p ** 2 - 2 * s.b * s.p + s.c, d = (x) => (g(x) - g(s.p) - m * (x - s.p)) / (x - s.p) ** 2; return yuv(kok(d, s.p + 0.01, 100), 3); }
  if (s.kurgu === 2) { const V = 3 * s.r ** 3, A = (r) => 3 * r * r + (2 * V) / r; return yuv(A(enBuyuk((r) => -A(r), 0.5, 40)) * s.c, 2); }
  if (s.kurgu === 3) { let n = 0; for (let a = -60; a <= 60; a++) { const x = -a / 3; if (3 * x * x + 2 * a * x + s.b >= -1e-9) n++; } return n; }
  if (s.kurgu === 4) { const [p, q, r] = U[s.i - 1]; return yuv(T((t) => Math.hypot(s.k * q, s.k * p + s.w * r * t), 0), 5); }
  return yuv(enBuyuk((x) => s.k * (x - s.b) * (x - s.b - 3 * s.m) ** 2, s.b, s.b + 3 * s.m), 3);
};
const elma = (s) => (x) => { let v = s.k * (s.N + 2 * s.g); for (let i = 0; i < x; i++) v -= s.k; return (s.N + x) * v; };
const enX = (g, a, b) => { let m = a; for (let x = a; x <= b; x++) if (g(x) > g(m) + 1e-9) m = x; return m; };
const kub = (s) => (t) => s.a - s.k * t, vazo = (s) => (x) => s.b * x - (s.a * x + (x * x) / s.k), eg = (s) => (x) => x ** 3 - 3 * s.p * s.p * x;
S["yazili-mat-12-turev-saha"] = { parts: {
  0: (s) => yuv([() => elma(s)(s.x), () => s.k * (s.T - 0) ** 2, () => { const g = eg(s); return g(enBuyuk(g, -2 * s.p, 0)); }, () => -T((t) => kub(s)(t) ** 3, s.t), () => vazo(s)(s.x)][s.kurgu - 1](), 3),
  1: (s) => yuv([() => enX(elma(s), 0, 60), () => -T((t) => s.k * (s.T - t) ** 2, s.t), () => { const g = eg(s), a = enBuyuk(g, -2 * s.p, 0), b = enBuyuk((x) => -g(x), 0, 2 * s.p); return (g(b) - g(a)) / (b - a); }, () => -T((t) => 6 * kub(s)(t) ** 2, s.t), () => enBuyuk(vazo(s), 0, 400)][s.kurgu - 1](), 3),
  2: (s) => yuv([() => elma(s)(enX(elma(s), 0, 60)), () => (s.k * s.T ** 2) / s.T, () => T(eg(s), s.x), () => kok((t) => kub(s)(t) ** 3 - s.a ** 3 / 8, 0, s.a / s.k), () => { const g = vazo(s); return g(enBuyuk(g, 0, 400)); }][s.kurgu - 1](), 3),
} };
module.exports = S;
