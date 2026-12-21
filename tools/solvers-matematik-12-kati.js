// Matematik · 12. sınıf katı cisimler (questions/matematik-12-kati.js) için bağımsız çözümler:
// açınımı yüzlerine ayırıp alanları tek tek toplayarak, koni açınımında yay uzunluğunu açıyı tarayarak eşleyerek,
// hacimleri yükseklik boyunca ince dilimlerin toplamı olarak alıp aktarılan sıvının yüksekliğini bularak (π = 3).
"use strict";
const S = {};
const PI = 3;
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const dilim = (kesitAlani, h, n = 20000) => { let v = 0; for (let i = 0; i < n; i++) v += kesitAlani(((i + 0.5) * h) / n) * (h / n); return v; };
S["mat-12-kati-acilim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const kare = (6 * s.a * s.a) / 6; for (let a = 0.5; a <= 100; a += 0.5) if (a * a === kare) return a; return NaN; }
  if (k === 2) { const yuz = [[s.a, s.b], [s.a, s.b], [s.a, s.c], [s.a, s.c], [s.b, s.c], [s.b, s.c]]; return yuz.reduce((t, [p, q]) => t + p * q, 0); }
  if (k === 3) return 2 * PI * s.r;
  if (k === 4) { const l = s.r * s.k; for (let t = 1; t <= 360; t++) if (Math.abs(2 * PI * l * (t / 360) - 2 * PI * s.r) < 1e-9) return t; return NaN; }
  const ucgen = (s.a * s.s) / 2; return s.a * s.a + 4 * ucgen;
};
S["mat-12-sivi-aktarma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(dilim(() => PI * s.r * s.r, s.h1) / (s.a * s.b));
  if (k === 2) return yuv(dilim(() => s.a * s.b, s.h1) / (PI * s.r * s.r));
  if (k === 3) return yuv(dilim(() => s.a * s.a, s.a) / (s.b * s.c));
  if (k === 4) return yuv((s.n * dilim((z) => PI * (s.R * s.R - (z - s.R) * (z - s.R)), 2 * s.R)) / (PI * s.r * s.r));
  return yuv(dilim((z) => PI * (s.r * (1 - z / s.h)) ** 2, s.h) / (PI * s.r * s.r));
};
module.exports = S;
