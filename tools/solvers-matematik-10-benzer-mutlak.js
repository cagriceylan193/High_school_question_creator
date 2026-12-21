// Matematik · 9-10. sınıf benzer cisimler ve sayı doğrusunda mutlak değer (questions/matematik-10-benzer-mutlak.js) için
// bağımsız çözümler: büyük cismin ayrıtlarını tek tek büyütüp hacmi ve yüzey alanını yeniden hesaplayarak, mutlak değer
// sorularını tam sayıları tek tek deneyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const hacim = (a, b, c) => a * b * c, yuzey = (a, b, c) => 2 * (a * b + b * c + c * a);
S["mat-10-benzer-cisim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return hacim(s.k * s.a, s.k * s.b, s.k * s.c);
  if (kk === 2) return yuzey(s.k * s.a, s.k * s.b, s.k * s.c);
  if (kk === 3) { for (let r = 1; r <= 20; r++) if (Math.abs(r ** 3 - s.k ** 3) < 1e-9) return r * s.h; return NaN; }
  if (kk === 4) return hacim(s.k, s.k, s.k) / hacim(1, 1, 1);
  return yuv((s.p * yuzey(3 * s.k, 2 * s.k, 2 * s.k)) / yuzey(3, 2, 2));
};
const tamlar = (kosul) => { const out = []; for (let x = -100; x <= 100; x++) if (kosul(x)) out.push(x); return out; };
S["mat-9-mutlak-dogru"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return tamlar((x) => Math.abs(x - s.a) <= s.b).length;
  if (kk === 2) return tamlar((x) => Math.abs(x - s.a) < s.b).length;
  if (kk === 3) return tamlar((x) => Math.abs(x - s.a) <= s.b).reduce((t, x) => t + x, 0);
  if (kk === 4) { const q = s.p + s.w; for (let r = 0; r <= 50; r += 0.5) for (let m = -50; m <= 50; m += 0.5) if (m - r === s.p && m + r === q) return r; return NaN; }
  return tamlar((x) => Math.abs(x - s.a) === s.b).reduce((t, x) => t + x, 0);
};
module.exports = S;
