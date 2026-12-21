// Matematik · art arda yüzde, paketleme ve kalan, süre çizelgesi (questions/matematik-9-yuzde-kalan-sure.js) için
// bağımsız çözümler: fiyatı adım adım değiştirip başlangıç değerlerini deneyerek; ürünleri tek tek kutulara koyarak ve
// sayıları sırayla deneyerek; saati dakika dakika ilerleterek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const yuzde = (x, p) => x + (x * p) / 100;
S["mat-9-yuzde-ardisik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(yuzde(yuzde(s.P, s.a), -s.b));
  if (kk === 2) return yuv(yuzde(yuzde(s.P, s.a), -s.a));
  if (kk === 3) return yuv(yuzde(yuzde(100, s.a), s.b) - 100);
  if (kk === 4) { for (let x = 1; x <= 100000; x++) if (Math.abs(yuzde(x, s.a) - s.N) < 1e-9) return x; return NaN; }
  return yuv(100 - yuzde(yuzde(100, -s.a), -s.b));
};
const paketle = (n, k) => { let kutu = 0, el = 0; for (let i = 0; i < n; i++) { el++; if (el === k) { kutu++; el = 0; } } return { kutu, kalan: el }; };
S["mat-9-kalan-paketleme"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return paketle(s.n, s.k).kalan;
  if (kk === 2) return paketle(s.n, s.k).kutu;
  if (kk === 3) { for (let n = 2; n < 10000; n++) if (paketle(n, s.a).kalan === s.r && paketle(n, s.b).kalan === s.r && n > s.r) return n; return NaN; }
  if (kk === 4) { const p = paketle(s.n, s.k); return p.kutu + (p.kalan > 0 ? 1 : 0); }
  for (let n = 0; n < 10000; n++) { const p = paketle(n, s.k); if (p.kutu === s.q && p.kalan === s.r) return n; } return NaN;
};
// "H:M" saatlerinden dakika saymak
const say = (bas, son) => { let t = bas, d = 0; while (t < son) { t++; d++; } return d; };
S["mat-9-sure-cizelge"] = (s) => {
  const kk = s.kurgu || 1, dk = (H, M) => H * 60 + M;
  if (kk === 1) return say(dk(s.H1, s.M1), dk(s.H2, s.M2));
  if (kk === 2) { let n = 0; for (let t = dk(s.H1, s.M1); t <= dk(s.H2, s.M2); t += s.ar) n++; return n; }
  if (kk === 3) return 2 * (s.FH * 60 + s.FM) + s.ara;
  if (kk === 4) return say(dk(s.H1, s.M1), dk(s.H2, s.M2)) - s.s1 - s.s3;
  return yuv((5 * (say(dk(s.H1, s.M1), dk(s.H2, s.M2)) - s.mola)) / 60);
};
module.exports = S;
