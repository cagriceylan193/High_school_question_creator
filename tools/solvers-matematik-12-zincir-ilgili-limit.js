// Matematik · zincir kuralı, bağlı değişim hızları, sonsuzda limit (questions/matematik-12-zincir-ilgili-limit.js) için
// bağımsız çözümler: türevi çok küçük adımlarla sayısal olarak alarak (tablo kurgusunda g ve f'yi verilen değer ve
// eğimlerle doğrusal kurarak); şekli çok kısa bir zaman adımında değiştirip ölçüyü yeniden hesaplayarak; modeli çok
// büyük zamanlarda değerlendirerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
const tur = (fn, x) => { const h = 1e-6; return (fn(x + h) - fn(x - h)) / (2 * h); };
S["mat-12-zincir-kurali"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(tur((x) => Math.pow(s.a * x + s.b, s.n), s.x0));
  if (kk === 2) { const g = (x) => s.p + s.q * (x - s.x0), f = (u) => s.r * (u - s.p); return yuv(tur((x) => f(g(x)), s.x0)); }
  if (kk === 3) { const f = (u) => s.r * (u - s.c * s.c); return yuv(tur((x) => f(x * x), s.c)); }
  if (kk === 4) return yuv(tur((x) => Math.sqrt(s.a * x + s.b), s.x0));
  return yuv(tur((x) => Math.pow(x * x + s.c, 3), 1));
};
const dt = 1e-6;
S["mat-12-ilgili-oran"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv((Math.pow(s.s + s.r * dt, 2) - Math.pow(s.s - s.r * dt, 2)) / (2 * dt));
  if (kk === 2) return yuv((3 * Math.pow(s.R + s.r * dt, 2) - 3 * Math.pow(s.R - s.r * dt, 2)) / (2 * dt));
  if (kk === 3) { const L = 5 * s.k, y = (x) => Math.sqrt(L * L - x * x), x0 = 3 * s.k; return yuv(-(y(x0 + s.v * dt) - y(x0 - s.v * dt)) / (2 * dt)); }
  if (kk === 4) return yuv((Math.pow(s.s + s.r * dt, 3) - Math.pow(s.s - s.r * dt, 3)) / (2 * dt));
  const uz = (t) => Math.hypot(3 * s.u * t, 4 * s.u * t); return yuv((uz(2 + dt) - uz(2 - dt)) / (2 * dt));
};
const buyuk = 1e9;
S["mat-12-limit-sonsuz-model"] = (s) => {
  const kk = s.kurgu || 1, t = buyuk;
  if (kk === 1) return yuv((s.a * t) / (t + s.b));
  if (kk === 2) return yuv((s.A * t + s.c) / (s.B * t + s.d));
  if (kk === 3) return yuv(s.K - s.m / (t + 1));
  if (kk === 4) return yuv((s.F + s.p * t) / t);
  return yuv((s.a * t * t + s.b) / (s.c * t * t + t));
};
module.exports = S;
