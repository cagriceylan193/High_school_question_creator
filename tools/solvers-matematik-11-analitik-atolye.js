// Matematik · questions/matematik-11-analitik-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// koordinatlar kökler ikiye bölmeyle, uzunluk ve alanlar ölçülerek, sayılar tek tek denenerek bulunur
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 9, 15]], TG = [[3, 4, 3], [4, 3, 2], [5, 12, 5], [8, 15, 4], [12, 35, 6], [7, 24, 7]];
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const dUz = (P, A, B) => Math.abs((B[0] - A[0]) * (P[1] - A[1]) - (B[1] - A[1]) * (P[0] - A[0])) / uz(A, B);
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
S["mat-11-analitik-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => x - s.c - (s.c - s.a), -99, 99), 4);
  if (s.kurgu === 2) return yuv(kok((x) => s.k * s.p - (x * s.p) / s.q, 0.01, 1e5), 4);
  if (s.kurgu === 3) { const F = (x) => x * x + s.b * s.b - 2 * s.a * x - 2 * s.b * s.b + s.a * s.a + s.b * s.b - s.r * s.r; return yuv(kok(F, s.a, s.a + 99) - s.a, 4); }
  if (s.kurgu === 4) return yuv(kok((k) => s.m * s.p + k * s.q - (s.m * s.p + s.k * s.q), -999, 999), 4);
  { const [p, q] = U[s.i - 1], A = [s.a, s.b], B = [s.a + p + s.t, s.b + q - s.w], C = [s.a + p - s.t, s.b + q + s.w]; return yuv(uz(A, [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]), 4); }
};
S["mat-11-analitik-atolye-orta"] = (s) => {
  const [p, q] = U[(s.i || 1) - 1];
  if (s.kurgu === 1) { const T = [s.k * p, s.k * q]; return yuv(kok((x) => (x - T[0]) * T[0] + (0 - T[1]) * T[1], 0, 1e4), 4); }
  if (s.kurgu === 2) { const c = s.k * p * q; return yuv(uz([kok((x) => q * x - c, 0, 1e4), 0], [0, kok((y) => p * y - c, 0, 1e4)]), 4); }
  if (s.kurgu === 3) { const x = kok((x) => x + s.a + s.c * x - (s.x + s.a + s.c * s.x), 0, 99); return yuv(Math.abs(x + s.a - s.m * x), 4); }
  if (s.kurgu === 4) { let n = 0; for (let k = -2000; k <= 2000; k++) { const a = p * p + q * q, D = (2 * k * p) ** 2 - 4 * a * (k * k - q * q * s.r * s.r); if (D > 0) n++; } return n; }
  { const { a, b } = s, A = [a, b], C = [a + s.p, b + s.q], M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], v = [A[0] - M[0], A[1] - M[1]]; return yuv(alan([A, [M[0] - v[1], M[1] + v[0]], C, [M[0] + v[1], M[1] - v[0]]]), 4); }
};
S["mat-11-analitik-atolye-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => s.R * s.R - x * x - (s.r * s.r - (x - s.d) ** 2), -999, 999), 4);
  if (s.kurgu === 2) { const [p, q] = U[s.i - 1], A = [s.k * p, 0], B = [0, s.k * q]; return yuv(kok((t) => t - dUz([0, t], A, B), 0, s.k * q), 4); }
  if (s.kurgu === 3) { const [p, q, t] = TG[s.i - 1], h = s.k * t; return yuv(kok((r) => dUz([h, r], [0, 0], [q, p]) - r, 0.001, (h * p) / q), 4); }
  if (s.kurgu === 4) return yuv(kok((y) => uz([0, y], [-s.a, 0]) ** 2 + uz([0, y], [s.a, 0]) ** 2 - 2 * (s.a * s.a + s.r * s.r), 0, 999), 4);
  { const x = kok((x) => s.m * x + s.n * x - s.c, 0, 999), b = kok((x) => -s.n * x + s.c, 0, 999); return yuv(alan([[0, 0], [b, 0], [x, s.m * x]]), 4); }
};
S["yazili-mat-11-analitik-atolye"] = { parts: (() => {
  const ev = (s) => { const [p, q] = U[s.i - 1], w = 2 * s.k * p, y = s.h + ((w / 2) * q) / p; return [[0, 0], [w, 0], [w, s.h], [w / 2, y], [0, s.h]]; };
  const P = (s, t) => { const [p, q] = U[s.i - 1]; return [s.a + p * t, s.b + q * t]; };
  const kp = (s) => { const [p, q] = U[s.i - 1]; return [[s.m * p - s.t * q, s.m * q + s.t * p], [s.m * p + s.t * q, s.m * q - s.t * p]]; };
  const pk = (s) => { const A = [s.a, s.b], B = [s.a + s.p, s.b + s.q], C = [B[0] + s.r, B[1] + s.s]; return [A, B, C, [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]]; };
  const AB = (s) => { const [p, q] = U[s.i - 1]; return uz([0, 0], [s.k * p, s.k * q]); }, var1 = (s) => kok((t) => P(s, t)[0] - (s.a + U[s.i - 1][0] * s.t), 0, 999);
  return {
    0: (s) => yuv([() => ev(s)[3][1], () => uz(P(s, 1), P(s, 2)), () => (kp(s)[0][0] + kp(s)[1][0]) / 2, () => pk(s)[3][0] + pk(s)[3][1], () => AB(s)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => uz(ev(s)[3], ev(s)[4]), () => var1(s), () => uz(...kp(s)), () => alan(pk(s)), () => kok((x) => x + s.r - AB(s), 0, 999)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => alan(ev(s)), () => P(s, var1(s))[1], () => dUz([0, 0], ...kp(s)), () => (pk(s)[1][0] + pk(s)[3][0]) / 2, () => { const L = AB(s); let n = 0; for (let i = 0; i < 1000 * L; i++) { const t = (i + 0.5) / 1000; if (t <= s.r && L - t <= s.z) n++; } return Math.round(n / 1000); }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
