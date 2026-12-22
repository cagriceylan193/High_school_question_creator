// Matematik · 12. sınıf tablodan limit ve anlık hız (questions/matematik-12-turev-sekil.js) için bağımsız çözümler:
// fonksiyonu noktanın çok yakınında (±1e-7) hesaplayıp yuvarlayarak limiti bularak, türevi merkezi farkla, ortalama
// hızı kiriş eğimiyle ve hızın sıfırlandığı anı ikiye bölme ile bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e5) / 1e5;
const lim = (f, a, yon) => yuv(f(a + yon * 1e-7));
const tur = (f, t) => (f(t + 1e-6) - f(t - 1e-6)) / 2e-6;
S["mat-12-limit-tablo"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const f = (x) => s.L + (x - s.a) * s.m; return lim(f, s.a, -1); }
  if (kk === 2) return lim((x) => s.L1 + (x - s.a), s.a, -1) + lim((x) => s.L2 + (x - s.a), s.a, 1);
  if (kk === 3) return lim((x) => s.L + 2 * (x - s.a), s.a, 1) - s.c;
  if (kk === 4) { const f = (x) => (x * x - s.a * s.a) / (x - s.a); return yuv((lim(f, s.a, -1) + lim(f, s.a, 1)) / 2); }
  const f = (x) => s.L - (x - s.a); return s.k * lim(f, s.a, 1) + s.mm;
};
S["mat-12-konum-turev"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 4) { const h = (t) => -t * t + 2 * s.h * t; let lo = 0, hi = 2 * s.h; for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; if (tur(h, m) > 0) lo = m; else hi = m; } return yuv(lo); }
  const p = (t) => s.c * t * t, v = yuv(tur(p, s.t0)), ort = (p(s.t0) - p(0)) / s.t0;
  if (kk === 1 || kk === 3) return v;
  if (kk === 2) return ort;
  return yuv(v - ort);
};
module.exports = S;
