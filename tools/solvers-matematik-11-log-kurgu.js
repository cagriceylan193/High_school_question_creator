// Matematik · questions/matematik-11-log-kurgu.js için bağımsız çözümler: kapalı formül yerine tarama, sayma ve sayısal kök bulma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const lg = (b, x) => Math.log(x) / Math.log(b);
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const UC = [[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [8, 15], [15, 8], [9, 12], [12, 9], [7, 24], [24, 7], [12, 16], [16, 12], [20, 21], [21, 20]];

S["mat-11-log-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) { const [a, c] = UC[s.i - 1]; return yuv(Math.hypot(a, c), 5); }
  if (s.kurgu === 2) { const q = (s.m - s.p) * s.x - s.n; return yuv(kok((x) => lg(s.b, s.m * x - s.n) - lg(s.b, s.p * x + q), s.n / s.m + 1e-9, 1e4), 5); }
  if (s.kurgu === 3) return yuv(kok((x) => lg(s.b ** s.m, s.b ** x) - s.k, 0, 200), 5);
  if (s.kurgu === 4) return Math.round((s.b ** s.m) ** lg(s.b, s.n));
  return yuv(kok((x) => s.a ** (s.m * x - s.k) - s.c ** (s.m * x - s.k), -20, 40), 6);
};
S["mat-11-log-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((a) => lg(a, s.p * s.a ** s.k) - lg(a, s.p) - s.k, 1.01, 100), 4);
  if (s.kurgu === 2) { let t = 0; for (let m = -5; m <= 6000; m++) { let n = 0; for (let x = 1; x <= 40; x++) if (m - s.b ** x > 0) n++; if (n === s.k) t++; } return t; }
  if (s.kurgu === 3) { const x1 = s.b ** s.i, om = (2 * s.i + s.d) / 2; return yuv(kok((x) => (lg(s.b, x1) + lg(s.b, x)) / 2 - om, x1, 1e6), 4); }
  if (s.kurgu === 4) { let v = 1, z = 0; const b = [2, 3, 5, 6][s.i - 1]; for (let k = 0; k < s.n; k++) { v /= b; while (v < 0.1) { v *= 10; z++; } } return z; }
  const m = (s.b ** s.i + s.b ** s.j) / 2, k = (s.b ** s.j - s.b ** s.i) / 2, g = (x) => Math.abs(s.b ** x - m) - k, dip = Math.log(m) / Math.log(s.b);
  return yuv(kok(g, -3, dip) + kok(g, dip, 20), 4);
};
S["mat-11-log-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { const B = s.c ** s.m, dc = (s.m - 1) * s.t, h = kok((y) => lg(s.c, y) - lg(B, y) - dc, 1 + 1e-9, 1e8); return Math.round(h * dc); }
  if (s.kurgu === 2) { const k = s.h / 10, t = kok((x) => Math.exp(x) - Math.exp(-x) - k, 0, 10); return yuv(Math.exp(3 * t) - Math.exp(-3 * t), 3); }
  if (s.kurgu === 3) { let n = 0; for (let x = 2; x <= 30000; x++) if (lg(1 / s.b, lg(s.c, x)) >= -s.k - 1e-9) n++; return n; }
  if (s.kurgu === 4) { const [a, b] = [[2, 3], [2, 5], [3, 5]][s.q - 1], N1 = a ** s.x * b ** s.z, N2 = b ** s.x * a ** s.z; for (let x = -15; x <= 15; x++) for (let y = -15; y <= 15; y++) if (Math.abs(a ** x * b ** y - N1) < 1e-6 && Math.abs(b ** x * a ** y - N2) < 1e-6) return x * y; return NaN; }
  const DA = [[2, 2], [2, 4], [2, 8], [3, 3], [4, 2], [4, 4], [4, 8], [9, 3], [9, 9], [16, 4], [25, 5], [5, 5], [6, 6], [7, 7], [36, 6], [49, 7], [8, 8]];
  const [b, d] = DA[s.i - 1], g = (x) => -(x - s.p) * (x - s.p - 2 * d);
  let en = -Infinity, n = 0;
  for (let i = 0; i <= 4000; i++) { const x = s.p + (2 * d * i) / 4000; if (g(x) > 0) en = Math.max(en, lg(b, g(x))); }
  for (let x = -100; x <= 100; x++) if (g(x) > 0) n++;
  return yuv(en + n, 4);
};
S["yazili-mat-11-log-kurgu"] = { parts: {
  0: (s) => [() => s.c * s.b ** s.k, () => yuv(kok((x) => s.b ** x - s.b ** (2 * s.m - x), -10, 20), 5), () => yuv(-lg(2, 1 / 2 ** s.k), 6), () => yuv(Math.log10(1 + 1 / s.d), 3), () => yuv(Math.min(...Array.from({ length: 4001 }, (_, i) => s.c * (2 ** (i / 1000 - 2) + 2 ** (2 - i / 1000)))), 6)][s.kurgu - 1](),
  1: (s) => [() => yuv((s.c * s.b ** s.k - s.c * s.b ** 0) / (s.k - 0), 6), () => s.b ** kok((x) => s.b ** x - s.b ** (2 * s.m - x), -10, 20), () => yuv(kok((D) => -lg(2, D) + s.m, 1e-6, 1e6), 6), () => {
    const L = [[4, 7], [2, 3], [3, 5], [5, 9], [1, 3], [2, 5], [3, 8], [1, 2], [4, 5], [6, 8], [1, 8], [1, 4]][s.j - 1];
    let t = 0; for (let d = L[0]; d <= L[1]; d++) t += Math.log10(1 + 1 / d); return yuv(t, 3);
  }, () => yuv(s.c * (2 ** s.k + 2 ** -s.k), 3)][s.kurgu - 1](),
  2: (s) => [() => { const P = [[0, 0], [s.k, 0], [s.k, s.c * s.b ** s.k], [0, s.c]]; let a = 0; P.forEach(([x, y], i) => { const [u, v] = P[(i + 1) % 4]; a += x * v - u * y; }); return yuv(Math.abs(a) / 2, 1); }, () => yuv(s.b ** (s.m + s.e) - s.b ** (2 * s.m - (s.m + s.e)), 6), () => yuv(2 ** s.m / (1 / 2 ** s.k), 6), () => Math.round(1000 * s.N * Math.round(Math.log10(2) * 1000) / 1000), () => { const h = s.c * (2 ** s.m + 2 ** -s.m), f = (x) => s.c * (2 ** x + 2 ** -x) - h; return yuv(kok(f, 0, 20) - kok(f, -20, 0), 5); }][s.kurgu - 1](),
} };
module.exports = S;
