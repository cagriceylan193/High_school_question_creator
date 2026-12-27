// Matematik · questions/matematik-11-log-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// üsler tekrarlı çarpmayla, logaritmalar ikiye bölmeyle, basamaklar tam sayı aritmetiğiyle bulunur
const ust = (b, n) => { let t = 1; for (let i = 0; i < n; i++) t *= b; return t; };
const lg = (b, N) => kok((x) => Math.exp(x * Math.log(b)) - N, -5, 40);
S["mat-11-log-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(Math.pow(s.b, s.k + lg(s.b, s.p)), 4);
  if (s.kurgu === 2) return ust(s.b, s.p) / ust(s.b, s.q);
  if (s.kurgu === 3) return yuv(1 / ust(1 / s.b, s.n) + s.c, 6);
  if (s.kurgu === 4) return yuv(Math.exp(Math.log(s.p) + s.k * Math.log(s.q)), 5);
  let t = s.t; for (let i = 0; i < s.k; i++) t += t; return t;
};
S["mat-11-log-saha-orta"] = (s) => {
  if (s.kurgu === 1) { const a = 2, b = Math.exp((s.p * Math.log(a)) / s.q); return (s.n * Math.log(b)) / Math.log(a); }
  if (s.kurgu === 2) { const N = ust(s.b, s.k - 1) * (s.b * s.b + 1); return yuv(kok((x) => s.b ** (x + 1) + s.b ** (x - 1) - N, 0, 30), 6); }
  if (s.kurgu === 3) { let t = 0; for (let i = 0; i < s.n; i++) t += s.c * s.b ** i; return t; }
  if (s.kurgu === 4) { let P = s.P, h = 0; while (P > s.P / ust(2, s.k) + 1e-9) { P /= 2; h += s.h; } return yuv(h, 4); }
  let n = 0; for (let x = -200; x <= 200; x++) if (x * x + s.p * (s.p + s.d) <= (2 * s.p + s.d) * x) n++; return n;
};
S["mat-11-log-saha-zor"] = (s) => {
  if (s.kurgu === 1) { const T = (s.k * s.k + 1) / s.k, t = kok((x) => x + 1 / x - T, 1, 50); return yuv(s.m * t + s.n, 5); }
  if (s.kurgu === 2) return String(4n ** BigInt(s.m + s.d) * 25n ** BigInt(s.m)).length;
  if (s.kurgu === 3) { const T = s.p + s.q, C = s.p * s.q, t = kok((x) => x * (T - x) - C, T / 2, T); return yuv(s.b ** t, 3); }
  if (s.kurgu === 4) { const y = ust(s.b, s.p) + s.c, A = [s.p, y], B = [y, s.p], d = Math.hypot(A[0] - B[0], A[1] - B[1]); return yuv((d * d) / 2, 4); }
  let v = 0; for (let i = 0; i < s.n; i++) v = v / 2 + s.D; return yuv(v, 6);
};
const kes = (s) => { const c = ust(s.b, s.k), f = (x) => s.b ** x - c; return { f, P: f(0), R: kok(f, -5, 20) }; };
const hanoi = (n) => (n === 0 ? 0 : 2 * hanoi(n - 1) + 1);
S["yazili-mat-11-log-saha"] = { parts: {
  0: (s) => yuv([() => { let w = s.W; for (let i = 0; i < s.z; i++) w /= 2; return w; }, () => { let w = s.I; for (let i = 0; i < s.n; i++) w /= 2; return w; }, () => { let t = 0; for (let i = 0; i < s.p; i++) t += s.L * 0.301; for (let i = 0; i < s.q; i++) t += s.L * 0.477; return t; }, () => s.s * hanoi(s.n), () => { const k = kes(s); return Math.abs(k.P * k.R) / 2; }][s.kurgu - 1](), 6),
  1: (s) => yuv([() => s.W ** 2 / (s.W / ust(2, s.j)) ** 2, () => { let n = 0, x = 1; while (x > 1 / ust(2, s.k) + 1e-12) { x /= 2; n++; } return n; }, () => s.L * 0.301, () => { let n = 0; while (hanoi(n) < ust(2, s.m) - 1) n++; return n; }, () => kes(s).f(s.m)][s.kurgu - 1](), 6),
  2: (s) => yuv([() => { let w = s.W, z = 0; while (w >= 3) { w /= 2; z++; } return z; }, () => s.n * 10 * 0.301, () => s.L * Math.log10(ust(10, s.k)), () => (hanoi(7 + s.r) + 1) / (hanoi(7) + 1), () => { const k = kes(s), N = ust(s.b, s.e) - ust(s.b, s.k); return kok((x) => k.f(x) - N, -5, 20); }][s.kurgu - 1](), 5),
} };
module.exports = S;
