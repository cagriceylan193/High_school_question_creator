// Matematik · kâr-zarar, ortalama hız, işçi problemleri (questions/matematik-9-kar-hiz-isci.js) için bağımsız çözümler:
// fiyatları kuruş kuruş deneyerek; yolculuğu dakikalık adımlarla yürütüp yol ve süreyi toplayarak; işi gün gün işçi-gün
// olarak azaltarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-9-kar-zarar"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(s.m + (s.m * s.p) / 100);
  if (kk === 2) { for (let p = 0; p <= 500; p++) if (Math.abs(s.m + (s.m * p) / 100 - s.s) < 1e-9) return p; return NaN; }
  if (kk === 3) { for (let k = 1; k <= 1000000; k++) { const m = k / 100; if (Math.abs(m + (m * s.p) / 100 - s.s) < 1e-9) return yuv(m); } return NaN; }
  if (kk === 4) return yuv(s.m - (s.m - (s.m * s.p) / 100));
  return yuv(s.m + (s.m * s.p) / 100 + (s.m - (s.m * s.q) / 100) - 2 * s.m);
};
// dakikalık yolculuk: parçalar [[yol veya süre, hız]]
const yolculuk = (par) => { let yol = 0, dk = 0; for (const [sure, hiz] of par) for (let i = 0; i < Math.round(sure * 60); i++) { yol += hiz / 60; dk++; } return { yol, saat: dk / 60 }; };
S["mat-9-ortalama-hiz"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 2) { const r = yolculuk([[s.D / s.v1, s.v1], [s.D / s.v2, s.v2]]); return kk === 1 ? yuv(r.yol / r.saat) : yuv(r.saat); }
  if (kk === 3) { const r = yolculuk([[s.t1, s.v1], [s.t2, s.v2]]); return yuv(r.yol / r.saat); }
  if (kk === 4) { const D = s.v1 * 1000; for (let v = 1; v <= 500; v++) { const t = D / s.v1 + D / v; if (Math.abs((2 * D) / t - s.A) < 1e-9) return v; } return NaN; }
  const r = yolculuk([[s.t1, s.v1], [s.r, 0], [s.t2, s.v2]]); return yuv(r.yol / r.saat);
};
const gun = (is, ekip) => { let kalan = is, g = 0; while (kalan > 1e-9 && g < 10000) { kalan -= ekip(g); g++; } return g; };
S["mat-9-isci-gun"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return gun(s.n * s.d, () => s.m);
  if (kk === 2) { for (let w = 1; w <= 1000; w++) if (gun(s.n * s.d, () => w) === s.e && s.n * s.d === w * s.e) return w; return NaN; }
  if (kk === 3) return gun(s.n * s.d, (g) => (g < s.k ? s.n : s.n + s.j)) - s.k;
  if (kk === 4) { const birim = s.P / (s.mm * s.h); let u = 0; for (let m = 0; m < s.q; m++) for (let h = 0; h < s.rr; h++) u += birim; return yuv(u); }
  return gun(s.n * s.d, (g) => (g < s.k ? s.n : s.n - s.j)) - s.k;
};
module.exports = S;
