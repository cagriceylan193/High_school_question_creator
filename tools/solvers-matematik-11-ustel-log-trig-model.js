// Matematik · 11. sınıf üstel ve logaritmik dönüşümler ile trigonometrik model denklemleri
// (questions/matematik-11-ustel-log-trig-model.js) için bağımsız çözümler: fonksiyonları sayısal olarak değerlendirip
// asimptotu çok büyük |x| değerlerinden, eksen kesişimlerini ve ters değerleri ince taramayla, eşitsizlikteki tam sayıları
// tek tek deneyerek, trigonometrik modellerde istenen anı 0,001 adımlı zaman taramasıyla bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e4) / 1e4;
const kok = (g, a, b, h, kacinci) => { let o = g(a), say = 0; for (let x = a + h; x <= b + 1e-9; x += h) { const y = g(x); if (Math.abs(y) < 1e-9 || o * y < 0) { say++; if (say === kacinci) return yuv(Math.abs(y) < 1e-9 ? x : x - h / 2); if (Math.abs(y) < 1e-9) x += h; } o = y; } return NaN; };
S["mat-11-ustel-donusum"] = (s) => {
  const kk = s.kurgu || 1, f = (x) => Math.pow(s.a, x - s.h) + s.k;
  if (kk === 1) return yuv(f(s.h + 2));
  if (kk === 2) return yuv(f(0));
  if (kk === 3) { const asim = Math.round(f(-60) * 1e6) / 1e6; let hh = NaN; for (let i = -600; i <= 600; i++) { const x = i / 100; if (Math.abs(f(x) - asim - 1) < 1e-9) { hh = Math.round(x); break; } } return hh + asim; }
  if (kk === 4) { const g = (x) => -f(x); return yuv(Math.round(g(-60) * 1e6) / 1e6); }
  const N = (t) => s.N0 * Math.pow(2, t / s.d); return yuv(N(3 * s.d));
};
S["mat-11-log-donusum"] = (s) => {
  const kk = s.kurgu || 1, f = (x) => Math.log(x - s.h) / Math.log(s.a) + s.k;
  if (kk === 1) return yuv(f(s.h + s.a * s.a));
  if (kk === 2) return kok(f, s.h + 1e-6, s.h + 50, 0.0005, 1) !== kok(f, s.h + 1e-6, s.h + 50, 0.0005, 1) ? NaN : Math.round(kok(f, s.h + 1e-6, s.h + 50, 0.0005, 1));
  if (kk === 3) { for (let i = 1; i <= 50000; i++) { const x = s.h + i / 1000; if (Math.abs(f(x) - (s.k + 2)) < 1e-9) return yuv(x); } return NaN; }
  if (kk === 4) { let say = 0; for (let x = s.h + 1; x <= s.h + 200; x++) if (f(x) <= s.k + s.m + 1e-12) say++; return say; }
  const L = (I) => 10 * Math.log10(I); return yuv(L(Math.pow(10, s.L1 / 10) * Math.pow(10, s.m)) - L(Math.pow(10, s.L1 / 10)));
};
const rad = (d) => (d * Math.PI) / 180;
const an = (g, son, kacinci) => { let say = 0, onceki = g(0); for (let i = 1; i <= son * 1000; i++) { const t = i / 1000, y = g(t); if (Math.abs(y) < 1e-9 || onceki * y < 0) { say++; if (say === kacinci) return Math.round(t * 100) / 100; } onceki = y; } return NaN; };
S["mat-11-trig-model-anlam"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return Math.round(an((t) => s.c - s.r * Math.cos(rad((360 * t) / s.T)) - s.c, s.T, s.i));
  if (kk === 2) return Math.round(an((t) => s.c + 2 * s.A * Math.sin(rad((360 * t) / s.P)) - (s.c + s.A), s.P, 2));
  if (kk === 3) { let en = 0, d = Infinity; for (let t = 1; t <= 12; t++) { const v = s.c + s.A * Math.sin(rad(30 * (t - s.s))); if (v < d - 1e-9) { d = v; en = t; } } return en; }
  if (kk === 4) { let en = 0, d = Infinity; for (let i = 1; i <= s.T * 1000; i++) { const t = i / 1000, v = s.A * Math.sin(rad((360 * t) / s.T)); if (v < d - 1e-12) { d = v; en = t; } } return Math.round(en); }
  for (let i = Math.round(s.s * 1000); i <= 24000; i++) { const t = i / 1000; if (s.c + 2 * s.A * Math.cos(rad(15 * (t - s.s))) <= s.c - s.A + 1e-9) return Math.round(t); }
  return NaN;
};
module.exports = S;
