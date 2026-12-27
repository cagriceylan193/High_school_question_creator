// Matematik · 9. sınıf bilimsel gösterim, niceleyiciler ve koşullu algoritmalar
// (questions/matematik-9-bilimsel-niceleyici-algoritma.js) için bağımsız çözümler: sayıları BigInt ile tam olarak çarpıp
// yazarak basamakları ve üssü sayarak; kümenin her elemanını önermelerde tek tek deneyerek; algoritmaları adım adım
// çalıştırarak.
"use strict";
const S = {};
const big = (a, e) => BigInt(a) * 10n ** BigInt(e);
const usBul = (sayi) => String(sayi).length - 1;
S["mat-9-bilimsel-islem"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return usBul(big(s.a, s.m) * big(s.b, s.n));
  if (kk === 2) { const v = (s.a * Math.pow(10, s.m)) / (s.b * Math.pow(10, s.n)); return Math.floor(Math.log10(v) + 1e-9); }
  if (kk === 3) return Number(big(s.a, s.m) / big(s.b, s.n));
  if (kk === 4) return String(big(s.a, s.m) * big(s.b, s.n)).length;
  const esik = 10n ** BigInt(s.k);
  return [[s.a1, s.e1], [s.a2, s.e2], [s.a3, s.e3], [s.a4, s.e4]].filter(([a, e]) => big(a, e) > esik).length;
};
const A = (n) => Array.from({ length: n }, (_, i) => i + 1);
S["mat-9-niceleyici"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    const K = A(s.n);
    const I = K.every((x) => x + s.a > s.b), II = K.some((x) => x * x === s.c), III = K.every((x) => 2 * x <= s.d), IV = K.some((x) => x % s.e === 0);
    return [I, II, III, IV].filter(Boolean).length;
  }
  if (kk === 2) return A(s.n).filter((x) => x * x - (s.r1 + s.r2) * x + s.r1 * s.r2 <= 0).length;
  if (kk === 3) return A(s.n).filter((x) => !(x > s.k)).length;
  if (kk === 4) return A(s.n).filter((x) => x % 2 === 0 && x > s.k).length;
  return A(s.n).filter((x) => !(x <= s.a) || x % 2 === 1).length;
};
S["mat-9-algoritma-kosul"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let od; if (s.T >= s.L) od = s.T; else od = s.T + s.k; return od; }
  if (kk === 2) { const not = (p) => (p >= 85 ? 5 : p >= 70 ? 4 : p >= 55 ? 3 : p >= 45 ? 2 : 1); return [s.s1, s.s2, s.s3, s.s4].map(not).reduce((a, b) => a + b, 0); }
  if (kk === 3) { let n = s.n, adim = 0; while (n !== 1) { n = n % 2 === 0 ? n / 2 : 3 * n + 1; adim++; } return adim; }
  if (kk === 4) { let b = s.B; for (let y = 0; y < 2; y++) b = b < s.E ? b * 1.1 : b * 1.05; return Math.round(b * 1e6) / 1e6; }
  const rs = (c) => String(c).split("").reduce((a, d) => a + Number(d), 0);
  return [s.c1, s.c2, s.c3, s.c4, s.c5].filter((c) => c > 500 && rs(c) % 2 === 0).length;
};
module.exports = S;
