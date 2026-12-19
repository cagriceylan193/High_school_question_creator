// Matematik · Rasyonel sayılar 2 ve çok adımlı problemler (questions/matematik-rasyonel2.js) için bağımsız çözümler:
// devirli sayıyı çok basamakla yazıp yaklaşık değerden kesri bularak, toplamları terim terim, problemleri adım adım yürüterek.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
// Ondalık yazımı (çok basamaklı) verilen sayıya en yakın, paydası küçük kesri bulur
const kesirBul = (v) => { for (let q = 1; q <= 2000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-12) return p / q; } return NaN; };
const devirli = (tam, bas, devir) => Number(`${tam}.${bas}${String(devir).repeat(Math.ceil(16 / String(devir).length))}`);
S["mat-tyt-devirli-ondalik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kesirBul(devirli(0, "", `${s.a}${s.b}`));
  if (k === 2) return kesirBul(devirli(0, `${s.a}`, `${s.b}`));
  if (k === 3) return kesirBul(devirli(s.c, "", `${s.a}`));
  if (k === 4) return kesirBul(devirli(0, "", `${s.a}`) + devirli(0, "", `${s.b}`));
  return kesirBul(1 / devirli(0, "", `${s.a}`));
};
S["mat-tyt-sadelesen-toplam"] = (s) => {
  const k = s.kurgu || 1;
  let t;
  if (k === 1) { t = 0; for (let i = 1; i <= s.n; i++) t += 1 / (i * (i + 1)); }
  else if (k === 2) { t = 1; for (let i = 2; i <= s.n; i++) t *= 1 - 1 / i; }
  else if (k === 3) { t = 1; for (let i = 2; i <= s.n; i++) t *= 1 + 1 / i; }
  else if (k === 4) { t = 0; for (let i = 1; i <= s.m; i += 2) t += 1 / (i * (i + 2)); }
  else { let kalan = 1; for (let i = 0; i < s.n; i++) kalan -= kalan / 2; t = 1 - kalan; }
  return kesirBul(t);
};
S["mat-tyt-cok-adimli-problem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let f = 1000; f -= (f * s.p) / 100; f -= (f * s.q) / 100; return ((1000 - f) / 1000) * 100; }
  if (k === 2) { for (let c = 1; c <= 100; c++) if (eq(s.a * c + s.n, s.b * (c + s.n))) return c; return NaN; }
  if (k === 3) { // dakika dakika yürüt
    let xa = 0, xb = s.D, dk = 0; const va = s.v1 / 60, vb = s.v2 / 60;
    while (xa < xb - 1e-9) { xa += va; xb -= vb; dk++; }
    let dk2 = 0; while (xa < s.D - 1e-9) { xa += va; dk2++; } return dk2 / 60;
  }
  if (k === 4) { let su = 0, dk = 0; while (su < 1 - 1e-9) { su += 1 / (s.a * 60) - 1 / (s.b * 60); dk++; if (dk > 1e6) return NaN; } return dk / 60; }
  const seker = (s.A * s.p) / 100 + (s.B * s.q) / 100; return (seker / (s.A + s.B + s.W)) * 100;
};
module.exports = S;
