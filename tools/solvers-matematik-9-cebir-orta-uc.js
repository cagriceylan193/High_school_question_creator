// Matematik · 9. sınıf orta cebir (questions/matematik-9-cebir-orta-uc.js) için bağımsız çözümler:
// denklemleri x'i küçük adımlarla tarayarak, eşitsizlikleri tam sayıları tek tek deneyerek, ifadeleri değişkenleri yerine koyarak hesaplar.
"use strict";
const S = {};
const kok = (f) => { for (let x = -500; x <= 20000; x++) if (Math.abs(f(x)) < 1e-9) return x; return NaN; };
const tamlar = (f) => { const L = []; for (let x = -300; x <= 300; x++) if (f(x)) L.push(x); return L; };
S["mat-9-paydali-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kok((x) => x / s.a + x / s.b - s.c);
  if (k === 2) return kok((x) => s.pa * x / s.qa - s.pb * x / s.qb - s.e);
  if (k === 3) return kok((x) => x / 2 + x / 3 - s.c);
  if (k === 4) return kok((x) => s.a * (x - s.b) - s.c * (x + s.d) - s.e);
  return kok((x) => s.b * (x + s.a) - (s.c * x + s.d));
};
S["mat-9-esitsizlik-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return Math.max(...tamlar((x) => s.a * x - s.b < s.c * x + s.d));
  if (k === 2) return Math.min(...tamlar((x) => (x + s.a) / s.b >= s.c));
  if (k === 3) return tamlar((x) => -s.a < 2 * x + 1 && 2 * x + 1 <= s.b).reduce((t, x) => t + x, 0);
  if (k === 4) return Math.max(...tamlar((x) => x > 0 && 2 * x + 2 * (x + s.d) <= s.P));
  return tamlar((x) => 2 * x - 3 > s.a && x + 4 <= s.b).length;
};
S["mat-9-ifade-deger"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return 2 * s.a - 3 * s.b + s.a * s.b;
  if (k === 2) { const x = s.k; return s.p * (x + s.q) - s.r * (x - s.s); }
  if (k === 3) { let t = 0; for (let a = 0; a <= s.ab; a++) { t = a * s.c + (s.ab - a) * s.c; } return t; }
  if (k === 4) { const x = s.y + s.d; return 3 * x - 2 * s.y; }
  return kok((x) => 2 * (x + s.a) + 2 * (2 * x - s.b) - s.P);
};
module.exports = S;
