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
module.exports = S;
