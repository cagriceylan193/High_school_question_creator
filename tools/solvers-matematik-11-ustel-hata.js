// Matematik · questions/matematik-11-ustel-hata.js için bağımsız çözümler: büyüme adım adım benzetilir, üsler tekrarlı
// çarpımla bulunur, bilinmeyenler deneme/tarama ile aranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// b üzeri n (tam sayı n): tekrarlı çarpım
const ku = (b, n) => { let y = 1; for (let i = 0; i < Math.abs(n); i++) y *= b; return n < 0 ? 1 / y : y; };

S["mat-11-ustel-hata-kolay"] = (s) => {
  if (s.kurgu === 1) { const N = 50 * s.m; let g = N, o = N; for (let i = 0; i < s.n; i++) { g += g; o += N; } return g - o; }
  if (s.kurgu === 2) return ku(s.b, s.p + s.n) - ku(s.b, s.p) - ku(s.b, s.n);
  if (s.kurgu === 3) { let en = 0; for (let x = s.p; x <= s.p + s.d; x++) en = Math.max(en, ku(1 / s.b, x)); return yuv(en / ku(1 / s.b, s.p + s.d), 4); }
  if (s.kurgu === 4) { let fark = 8 * s.k, o = s.R + 8 * s.k; for (let i = 0; i < s.n; i++) { fark /= 2; o /= 2; } return s.R + fark - o; }
  { for (let M0 = 1; M0 < 100000; M0++) { let y = M0; for (let i = 0; i < s.n + 1; i++) y *= s.r; if (y === s.a * ku(s.r, s.n + 1)) { let z = M0; for (let i = 0; i < s.n; i++) z *= s.r; return z; } } }
};
S["mat-11-ustel-hata-orta"] = (s) => {
  if (s.kurgu === 1) { const yanlis = s.j * (100 + 2 * s.p); for (let P = 1; P < 100000; P++) if (Math.abs(P * (1 + (2 * s.p) / 100) - yanlis) < 1e-6) { let N = P; for (let i = 0; i < 2; i++) N += (N * s.p) / 100; return yuv(N); } }
  if (s.kurgu === 2) { for (let x = 0; x < 200; x++) { let T = 0; for (let i = 0; i < s.b; i++) T += ku(s.b, x); if (T === ku(s.b, s.b * s.w)) return x; } }
  if (s.kurgu === 3) { let a = 0; for (let t = 1; t < 100; t++) { let c = 0; for (let x = 1; x <= s.M; x++) if (x < t) c++; if (c === s.s) { a = t; break; } } let c = 0; for (let x = 1; x <= s.M; x++) if (ku(1 / s.b, x) < ku(1 / s.b, a)) c++; return c; }
  if (s.kurgu === 4) { let m = s.k * ku(2, s.n), h = 0; while (m > s.k) { m /= 2; h++; } return (s.n * s.j * ku(2, s.n)) / h; }
  { for (let c = -50; c < 100; c++) if (ku(s.b, 0) + c === s.w) return ku(s.b, s.n) + c; }
};
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const i = Math.sign(g(a)); for (let n = 0; n < 200; n++) { const m = (a + b) / 2; if (Math.sign(g(m)) === i) a = m; else b = m; } return (a + b) / 2; };
S["mat-11-ustel-hata-zor"] = (s) => {
  if (s.kurgu === 1) { const x = kok((t) => Math.pow(s.b, t + s.n) - Math.pow(s.b, t) - Math.pow(s.b, s.m), -30, 30); return Math.pow(s.b, x + s.n); }
  if (s.kurgu === 2) { let g = 1, o = 1, t = 0; while (!(g > s.k * o)) { g *= s.r; o += s.r - 1; t += s.h; } return t; }
  if (s.kurgu === 3) {
    const t = 6 * s.h, hA = s.h, hB = (s.i + 1) * s.h, W = [9, 17][s.i - 1] * s.j, ort = (hA + hB) / 2;
    const gercek = 2 * kok((m) => m * (Math.pow(0.5, t / hA) + Math.pow(0.5, t / hB)) - W, 0, 1e7), ogr = kok((m) => m * Math.pow(0.5, t / ort) - W, 0, 1e7);
    return yuv(ogr - gercek, 4);
  }
  if (s.kurgu === 4) { const F = s.k * ku(s.a, 3), G = s.a * ku(s.k, 3); for (let k = 1; k <= 60; k++) for (let a = 1; a <= 60; a++) if (k * ku(a, 3) === F && a * ku(k, 3) === G) return k * ku(a, 2); }
  {
    const us = (x) => (s.q - s.p) * x + s.p * s.q; let og = 0, dg = 0;
    for (let x = -s.L; x <= s.L; x++) { if (x * x > us(x)) og++; if (Math.pow(1 / s.b, (x * x - us(x))) > 1) dg++; }
    return og - dg;
  }
};
module.exports = S;
