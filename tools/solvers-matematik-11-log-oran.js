// Matematik · questions/matematik-11-log-oran.js için bağımsız çözümler: taban ve üs ikiye bölmeyle bulunur, tam sayılar tek tek denenip sayılır,
// basamaklar BigInt ile yazdırılarak sayılır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const E = 1e-9;
const lg = (b, x) => Math.log(x) / Math.log(b);
const kok = (g, lo, hi) => { let a = lo, b = hi; const i = Math.sign(g(a)) || 1; for (let n = 0; n < 200; n++) { const m = (a + b) / 2; if (Math.sign(g(m)) === i) a = m; else b = m; } return (a + b) / 2; };
const basamak = (taban, us) => (BigInt(taban) ** BigInt(us)).toString().length;

S["mat-11-log-oran-kolay"] = (s) => {
  if (s.kurgu === 1) { const t = 37; return yuv(kok((a) => lg(s.b, t) / lg(a, t) - s.p / s.q, 1.01, 1e5), 4); }
  if (s.kurgu === 2) { const f = (x) => Math.log(x); return yuv(kok((x) => f(x) - f(s.r) - (f(s.q) - f(s.p)), 1, 1e6), 4); }
  if (s.kurgu === 3) { const a = kok((z) => lg(z, s.A) - (s.p * s.t) / 10, 1.0000001, 1e9); return yuv(lg(a, s.B), 5); }
  if (s.kurgu === 4) { const alan = (x) => x * lg(7, x); return yuv(alan(s.R) / alan(s.P), 5); }
  { const x = 1.7, y = kok((z) => s.n * Math.log(z) - s.m * Math.log(x), 1.0001, 100); return yuv(lg(x, y) + lg(y, x), 6); }
};
S["mat-11-log-oran-orta"] = (s) => {
  if (s.kurgu === 1) { const t = kok((z) => lg(s.b, s.b ** (s.p * z) * s.b ** (s.q * z)) - s.k * (s.p + s.q), 0, 20); return yuv(s.b ** (s.q * t), 4); }
  if (s.kurgu === 2) { const A = Math.log(s.A), C = Math.log(s.A * s.r ** (s.m + s.n)); return yuv(Math.exp(kok((z) => (z - A) / (C - z) - s.m / s.n, A + E, C - E)), 4); }
  if (s.kurgu === 3) { const oran = (h) => { const xa = s.b ** h, xb = (s.b ** s.k) ** h; return (xb - xa) / xa; }; return yuv(kok((h) => oran(h) - s.r, 0.01, 12), 5); }
  if (s.kurgu === 4) { const hedef = basamak(10 ** s.a, s.n) / basamak(10 ** s.b, s.n); const L = []; for (let n = 1; n <= 200; n++) if (Math.abs(basamak(10 ** s.a, n) / basamak(10 ** s.b, n) - hedef) < 1e-12) L.push(n); return L.length === 1 ? L[0] : NaN; }
  { const egK = (s.c * s.p) / s.c, egL = (s.c * s.q) / s.c; let t = 0; while (2 ** (egK * t) < 2 ** s.m - 0.5) t++; return Math.round(2 ** (egL * t)); }
};
S["mat-11-log-oran-zor"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let y = 3; y <= s.N; y++) { const x = Math.round(Math.exp((Math.log(y) * s.p) / s.q)); if (x > 1 && x < y && BigInt(x) ** BigInt(s.q) === BigInt(y) ** BigInt(s.p)) n++; } return n; }
  if (s.kurgu === 2) { const u = 1, v = (u * Math.log(s.X1)) / Math.log(s.Y1); return yuv(Math.exp((u * Math.log(s.X2)) / v), 4); }
  if (s.kurgu === 3) { const n = kok((z) => (s.x2 / s.x1) ** z - s.y2 / s.y1, 0.01, 10), k = s.y1 / s.x1 ** n; return yuv(k * s.x3 ** n, 4); }
  if (s.kurgu === 4) { const f = (x) => lg(s.b, x); const xa = kok((x) => f(s.r * x) - s.r * f(x), 1.0000001, 1e4); return yuv(f(xa), 11); }
  { let n = 0; const c = s.c ** s.d; for (let x = 2; x <= 20000; x++) if (lg(s.c, x) / lg(s.c, c * x) < s.k / (s.k + s.m) - E) n++; return n; }
};
S["yazili-mat-11-log-oran"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const t = kok((z) => s.p * z + s.q * z + s.r * z - s.s * (s.p + s.q + s.r), 0, 20); return yuv(2 ** (s.p * t), 5); }
    if (s.kurgu === 2) { const x = s.x0 * 2 ** s.m; return yuv((s.k * s.m) / lg(2, x / s.x0), 5); }
    if (s.kurgu === 3) { const k = 2 ** s.c; return yuv(k * 1 ** (s.n / s.m), 5); }
    if (s.kurgu === 4) { let kat = 1; for (let t = s.h; t <= s.T; t += s.h) kat *= 2; return kat; }
    return basamak(10 ** s.a, s.n);
  },
  1: (s) => {
    if (s.kurgu === 1) { const a = 2 ** (s.s * s.p), c = 2 ** (s.s * s.r); return yuv(lg(a, c), 12); }
    if (s.kurgu === 2) { const S1 = (x) => s.k * lg(2, x / s.x0); return yuv(kok((c) => S1(c * 100) - S1(100) - s.d * s.k, 1.01, 100), 5); }
    if (s.kurgu === 3) { const y = (x) => 2 ** s.c * x ** (s.n / s.m); return yuv(y(7 * 2 ** (s.m * s.i)) / y(7), 5); }
    if (s.kurgu === 4) { const z = ((s.s + 2) / s.w) * s.T; return Math.round(2 ** z); }
    { for (let m = 1; m < 500; m++) if (basamak(10 ** s.b, m) === basamak(10 ** s.a, s.n)) return m; return NaN; }
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(2 ** (s.s * s.r) / 2 ** (s.s * s.q), 6);
    if (s.kurgu === 2) { const S1 = (x) => s.k * lg(2, x / s.x0); return yuv(S1(s.x0 * 2 ** s.n) / S1(s.x0 * 2 ** s.m), 12); }
    if (s.kurgu === 3) { const x = 2 ** (s.m * s.j), y = 2 ** s.c * x ** (s.n / s.m); return yuv(Math.log(y) / Math.log(x), 12); }
    if (s.kurgu === 4) { for (let t = 1; t <= 2000; t++) if (Math.abs(((s.s + 2) / s.w) * t - t / s.h - s.e) < 1e-9) return t; return NaN; }
    return yuv(basamak(10 ** s.a, 2 * s.n) / basamak(10 ** s.a, s.n), 12);
  },
} };
module.exports = S;
