// Matematik · questions/matematik-11-log-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// logaritmalar tanımından (kök arayarak / çarparak), sayımlar tek tek, en büyük değer taranarak bulunur
const lg = (b, x) => kok((t) => Math.pow(b, t) - x, -40, 40);
S["mat-11-log-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) { let e = 1; for (let i = 0; i < s.k; i++) e *= s.c; let x = 1; for (let i = 0; i < e; i++) x *= s.b; return x; }
  if (s.kurgu === 2) return yuv(kok((x) => Math.log(s.p) + Math.log(s.q) - Math.log(s.r) - Math.log(x), 0.01, 1e4), 6);
  if (s.kurgu === 3) return yuv(s.c * kok((a) => s.c * a * a - s.c * s.b * s.b, 0, 999), 6);
  if (s.kurgu === 4) { let a = 1, g = s.n; while (a > 1 / Math.pow(2, s.k) + 1e-12) { a /= 2; g--; } return g; }
  return yuv(kok((x) => x * Math.log(Math.pow(s.b, s.m)) - Math.log(Math.pow(s.b, s.n)), -50, 50), 9);
};
const LM = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30];
S["mat-11-log-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { let c = s.c; for (let i = s.b; i < Math.pow(s.b, s.k); i++) c *= Math.log(i + 1) / Math.log(i); return yuv(c, 5); }
  if (s.kurgu === 2) return yuv(kok((x) => Math.pow(s.c, Math.log(x) / Math.log(s.b)) + Math.pow(x, Math.log(s.c) / Math.log(s.b)) - 2 * Math.pow(s.c, s.k), 1, 1e5), 3);
  if (s.kurgu === 3) { let N = Math.pow(2, s.e - 1) + 20 * s.z, n = 0; while (N > 0) { n++; N = Math.floor(N / 2); } return n; }
  if (s.kurgu === 4) { const x = Math.pow(s.b, s.k), A = [x, lg(s.b, x)], B = [x, lg(1 / s.b, x)]; return yuv(Math.abs((A[0] - 1) * B[1] - (B[0] - 1) * A[1]) / 2, 4); }
  { const q = 1 - [10, 20, 40][s.j - 1] / 100; let I = 1, n = 0; while (I >= 1 / LM[s.i - 1] - 1e-12) { I *= q; n++; } return n; }
};
S["mat-11-log-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let x = -99; x < 99; x++) if (x - s.a > 0 && x - s.a !== 1 && s.a + s.d - x > 0) n++; return n; }
  if (s.kurgu === 2) { const B = 2, N = Math.pow(B, s.q), A = Math.pow(N, 1 / s.p); return yuv(kok((x) => x * Math.log(A * B) - Math.log(N), 0, 99), 6); }
  if (s.kurgu === 3) { const F = (t) => (Math.log(Math.pow(s.b, s.m) * Math.pow(s.b, t)) / Math.log(s.b)) * (Math.log(Math.pow(s.b, s.n) / Math.pow(s.b, t)) / Math.log(s.b)); let e = -1e9; for (let i = -2000; i <= 2000; i++) e = Math.max(e, F(i / 200)); return yuv(e, 4); }
  if (s.kurgu === 4) { let t = 0; for (let i = 1; i <= Math.pow(s.b, s.k) + s.e; i++) { let j = 0, p = s.b; while (p <= i) { p *= s.b; j++; } t += j; } return t; }
  { const L = (x) => Math.log(x) / Math.log(s.b), h = (x) => { const c = kok((t) => L(t) + s.k - L(x), 1e-9, x); return x - c - s.k; }; return yuv(kok(h, 0.001, 99), 9); }
};
S["yazili-mat-11-log-atolye"] = { parts: {
  0: (s) => yuv([() => { let N = Math.pow(2, s.k), n = 0; while (N > 1) { N /= 2; n++; } return n; }, () => kok((t) => s.r * t - 72, 0, 99), () => { let x = s.r; for (let i = 0; i < s.n; i++) x *= s.q * s.q; return x; }, () => s.a - 8 * s.j * Math.pow(2, 0), () => { let L = s.k * Math.pow(3, s.m); for (let i = 0; i < s.n; i++) L /= 3; return L; }][s.kurgu - 1](), 4),
  1: (s) => yuv([() => { let N = Math.pow(2, s.k), t = 0; while (N > 1) { N /= 2; t += N; } return t; }, () => { let P = 10 * s.P; for (let i = 0; i < s.k; i++) P += P; return P; }, () => s.r * kok((a) => a * a - s.q * s.q, 0, 99), () => s.a - 8 * s.j * Math.pow(2, -(s.n * s.h) / s.h), () => { let b = 0, k = 1; for (let i = 0; i < s.n; i++) { b = k; k *= 8; } return b; }][s.kurgu - 1](), 4),
  2: (s) => yuv([() => (Math.pow(2, s.k) / 2 / s.c) * s.z, () => { let P = 10 * s.P, t = 0; while (P < 10 * s.P * Math.pow(2, s.m) - 1e-9) { P *= 2; t += 72 / s.r; } return t; }, () => kok((t) => t * Math.log(s.q * s.q) - Math.log(Math.pow(s.q, 2 * s.m + 1)), 0, 99), () => kok((t) => 8 * s.j * Math.pow(2, -t / s.h) - (8 * s.j) / Math.pow(2, s.m), 0, 200), () => { let L = s.k * Math.pow(3, s.m), n = 0; while (L > s.k) { L /= 3; n++; } return n; }][s.kurgu - 1](), 4),
} };
module.exports = S;
