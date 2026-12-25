// Matematik · 10. sınıf trigonometri uygulamaları (questions/matematik-10-trig-uygulama.js) için bağımsız çözümler:
// açıyı verilen orandan ters fonksiyonla bulup dik üçgeni koordinatla kurarak kenarları uzaklıkla ölçerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const UC = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]];
S["mat-10-trig-uygulama"] = (s) => {
  const kk = s.kurgu || 1, [a, b, c] = UC[s.i - 1];
  if (kk === 1 || kk === 4) { const al = Math.atan(a / b), d = s.k * b; const h = d * Math.tan(al); return yuv(kk === 1 ? h : h - s.e0); }
  if (kk === 2) { const al = Math.asin(a / c), h = s.k * a; return yuv(h / Math.sin(al)); }
  if (kk === 3) { const al = Math.acos(b / c), L = s.k * c; return yuv(L * Math.cos(al)); }
  const al = Math.asin(a / c), L = s.k * c; return yuv(L * Math.sin(al));
};
module.exports = S;
