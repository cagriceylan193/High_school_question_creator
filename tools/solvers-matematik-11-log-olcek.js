// Matematik · questions/matematik-11-log-olcek.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// üstel süreçler adım adım çoğaltılır, denklemler sayısal çözülür, tam sayılar tek tek sayılır
const kat = (x, c, n) => { for (let i = 0; i < n; i++) x *= c; return x; };
const us = (b, N) => { let k = 0, x = 1; while (x < N * (1 - 1e-9)) { x *= b; k++; } return k; };
S["mat-11-log-olcek-kolay"] = (s) => {
  if (s.kurgu === 1) { const x = kok((x) => s.b ** x - s.c, 0, 9); return yuv(s.b ** (x + s.k), 4); }
  if (s.kurgu === 2) return us(s.b, kat(kat(1, s.b, s.p), s.b, s.q));
  if (s.kurgu === 3) return kat(s.c, (s.c * s.b) / s.c, s.n);
  if (s.kurgu === 4) { let m = s.s * 2 ** s.k; for (let t = 0; t < s.k * s.t; t += s.t) m /= 2; return m; }
  for (let x = s.a + 1; x < 5000; x++) if (us(s.b, x - s.a) === s.k && kat(1, s.b, s.k) === x - s.a) return x; return NaN;
};
S["mat-11-log-model-orta"] = (s) => {
  if (s.kurgu === 1) { let x = 1n; for (let i = 0; i < s.n; i++) x *= s.i === 1 ? 2n : 3n; return String(x).length; }
  if (s.kurgu === 2) return yuv(10 * Math.log10(kat(10 ** s.m, 10, s.k)), 6);
  if (s.kurgu === 3) { const g = (x) => Math.log(x) / Math.log(s.b); return yuv(integral((x) => g(s.x1) + ((g(s.x2) - g(s.x1)) * (x - s.x1)) / (s.x2 - s.x1), s.x1, s.x2), 4); }
  if (s.kurgu === 4) { let p = s.P; for (let i = 0; i < s.n; i++) p += (p * s.r) / 100; return yuv(p, 4); }
  const A = kat(1, s.b, s.k); return yuv(Math.log((kat(1, s.b, s.p) * A) / kat(1, s.b, s.q)) / Math.log(s.b), 6);
};
S["mat-11-log-model-zor"] = (s) => {
  if (s.kurgu === 1) { let t = 0; for (let x = 1; x <= 1000; x++) { const L = Math.log(x) / Math.log(s.b); if (Math.abs(L * L - (s.p + s.q) * L + s.p * s.q) < 1e-9) t += x; } return t; }
  if (s.kurgu === 2) return yuv(kok((t) => s.M * 2 ** (t / s.h) - s.N * 2 ** ((2 * t) / s.h), 0.01, 200), 4);
  if (s.kurgu === 3) { let n = 0; for (let x = -10; x < 2000; x++) { const L = x > s.a ? Math.log(x - s.a) / Math.log(s.b) : NaN; if (L >= s.m - 1e-9 && L < s.k - 1e-9) n++; }; return n; }
  if (s.kurgu === 4) { const c = 1.3, a = c ** s.p, b = c ** s.q; return Math.log(a ** s.m * b ** s.n) / Math.log(a * b); }
  return yuv(kok((y) => y * s.b - y - s.d * s.b ** s.p, 0, 99999), 3);
};
S["yazili-mat-11-log-olcek"] = { parts: {
  0: (s) => (s.kurgu === 1 ? us(10, 10 ** s.b / 10 ** s.a) : s.kurgu === 2 ? kat(32 * s.m, 0.5, s.n) : s.kurgu === 3 ? us(s.b, s.b ** s.k + s.a - s.a) + s.c : s.kurgu === 4 ? s.V + (s.V * s.r) / 100 : yuv(10 ** s.b / 10 ** s.a, 3)),
  1: (s) => (s.kurgu === 1 ? yuv(10 * Math.log10(10 ** s.a * 10 ** s.k), 6) : s.kurgu === 2 ? (() => { let m = 32 * s.m, t = 0; while (m > (32 * s.m) / 2 ** s.k) { m /= 2; t += s.h; } return t; })() : s.kurgu === 3 ? (() => { for (let x = -5; x < 50; x++) if (Number.isFinite(Math.log(x - s.a))) return x; return NaN; })() : s.kurgu === 4 ? (() => { let p = s.V; for (let i = 0; i < s.n; i++) p += (p * s.r) / 100; return yuv(p, 4); })() : yuv(Math.log10(10 ** s.p * 10 ** s.a), 6)),
  2: (s) => (s.kurgu === 1 ? yuv(10 * Math.log10(10 ** s.b / 100), 6) : s.kurgu === 2 ? 32 * s.m - kat(32 * s.m, 0.5, s.k) : s.kurgu === 3 ? yuv(kok((x) => Math.log(x - s.a) / Math.log(s.b) + s.c - (s.c + s.z), s.a + 0.01, 900), 3) : s.kurgu === 4 ? yuv(((100 + s.r) * (100 + s.r)) / 100 - 100, 6) : yuv(Math.log10(10 ** s.b / 10), 6)),
} };
module.exports = S;
