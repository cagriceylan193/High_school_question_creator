// Matematik · indirim etiketi, kaplarda kesir, tarif ölçekleme (questions/matematik-9-indirim-kap-tarif.js) için bağımsız
// çözümler: fiyatı kuruşa çevirip indirimleri sırayla uygulayarak (orandaki indirimi 1'er puan deneyerek); kabı
// mililitre mililitre hesaplayarak (kesirleri ortak paydada toplayarak); tarifi kişi başına indirip yeniden çarparak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const indir = (kurus, r) => Math.round((kurus * (100 - r)) / 100);
S["mat-9-indirim-etiket"] = (s) => {
  const kk = s.kurgu || 1, P = s.P * 100;
  if (kk === 1) return indir(P, s.r) / 100;
  if (kk === 2) return indir(indir(P, s.r1), s.r2) / 100;
  if (kk === 3) { const N = indir(P, s.r); for (let r = 1; r < 100; r++) if (indir(P, r) === N) return r; return NaN; }
  if (kk === 4) return indir(Math.round((P * (100 + s.r)) / 100), s.r) / 100;
  let t = 0; for (let i = 1; i <= s.n; i++) if (i % 3 !== 0) t += P; return t / 100;
};
S["mat-9-kap-kesir"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return (s.C * 1000 * s.a) / s.b / 1000;
  if (kk === 2) return (s.a + s.c) / s.b;
  if (kk === 3) { const bolme = (s.W * 1000) / s.a; return (bolme * s.b) / 1000; }
  if (kk === 4) { const bolme = (s.V * 1000) / (s.a - s.c); return (bolme * s.b) / 1000; }
  let ml = 0, n = 0; const C = s.C * 1000, g = Math.round(s.g * 1000); while (ml < C) { ml += g; n++; } return n;
};
S["mat-9-tarif-olcek"] = (s) => {
  const kk = s.kurgu || 1, kb = (m) => m / s.p;
  if (kk === 1) return yuv(kb(s.F) * s.q);
  if (kk === 2) { const X = (s.F * s.q) / s.p; for (let n = 1; n < 200; n++) if (Math.abs(kb(s.F) * n - X) < 1e-9) return n; return NaN; }
  if (kk === 3) return yuv(kb(s.E) * s.q);
  if (kk === 4) return yuv((kb(s.F) + kb(s.Sk) + kb(s.B)) * s.q);
  return yuv(((kb(s.F) * s.q) / 1000) * s.u);
};
module.exports = S;
