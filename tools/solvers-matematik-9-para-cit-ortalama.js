// Matematik · para üstü, çit ve direkler, eksik değer ve ortalama (questions/matematik-9-para-cit-ortalama.js) için
// bağımsız çözümler: parayı kuruşa çevirip tam sayılarla hesaplayarak; direkleri çit boyunca metre metre ilerleyip tek
// tek dikerek; ortalamada eksik değeri 0'dan başlayıp deneyerek ve değerleri tek tek toplayarak.
"use strict";
const S = {};
const kr = (tl) => Math.round(tl * 100);
S["mat-9-para-ustu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return (kr(s.B) - kr(s.p1) - kr(s.p2)) / 100;
  if (kk === 2) { let t = 0; for (let i = 0; i < s.q; i++) t += kr(s.u); return (kr(s.B) - t) / 100; }
  if (kk === 3) return (kr(s.B) - Math.round(kr(s.u) * s.w)) / 100;
  if (kk === 4) return (s.a * 100 + s.b * 50 + s.c * 25) / 100;
  return kr(s.Tt) / s.n / 100;
};
const diz = (L, d, kapali) => { let n = 0; for (let x = 0; x <= L + 1e-9; x += d) n++; return kapali ? n - 1 : n; };
S["mat-9-cit-direk"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return diz(s.L, s.d, false);
  if (kk === 2) return diz(2 * (s.a + s.b), s.d, true);
  if (kk === 3) return 2 * diz(s.L, s.d, false);
  if (kk === 4) return diz(s.C, s.d, true);
  for (let d = 1; d <= s.L; d++) if (diz(s.L, d, false) === s.n) return d; return NaN;
};
S["mat-9-eksik-ortalama"] = (s) => {
  const kk = s.kurgu || 1, ort = (d) => d.reduce((a, b) => a + b, 0) / d.length;
  if (kk === 1) { for (let c = 0; c <= 100; c++) if (ort([s.a, s.b, c, s.c, s.e]) === s.M) return c; return NaN; }
  if (kk === 2) { const M2 = ort([s.a, s.b, s.c, s.e]) + 2; for (let e = 0; e <= 200; e++) if (Math.abs(ort([s.a, s.b, s.c, s.e, e]) - M2) < 1e-9) return e; return NaN; }
  if (kk === 3) return ort([s.a, s.b, s.c, s.e, s.g]);
  if (kk === 4) return ort([s.a, s.b, s.v, s.c, s.e]);
  const hepsi = [...Array(s.n1).fill(s.m1), ...Array(s.n2).fill(s.m2)]; return ort(hepsi);
};
module.exports = S;
