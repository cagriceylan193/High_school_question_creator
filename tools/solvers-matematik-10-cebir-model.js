// Matematik · 10. sınıf alan modeli ve orantı grafikleri (questions/matematik-10-cebir-model.js) için bağımsız çözümler:
// dikdörtgeni dört parçaya ayırıp alanları tek tek toplayarak, orantı sabitini grafiğin verilen noktasından bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const parca = (x, a, b) => [x * x, a * x, b * x, a * b];
S["mat-10-alan-modeli"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const p1 = parca(1, s.a, s.b), p0 = parca(0, s.a, s.b); return yuv(p1[1] + p1[2] - p0[1] - p0[2]); }
  if (kk === 2) return yuv(parca(0, s.a, s.b)[3]);
  if (kk === 3) {
    const sum = s.a + s.b, prod = s.a * s.b; let u = 0;
    for (let p = 1; p <= sum; p++) if (p * (sum - p) === prod) u = Math.max(u, p, sum - p);
    return yuv(s.k + u);
  }
  if (kk === 4) return yuv(parca(s.k, s.a, s.a).reduce((t, v) => t + v, 0));
  const dis = parca(s.k, 2 * s.a, 2 * s.b).reduce((t, v) => t + v, 0);
  return yuv(dis - s.k * s.k);
};
S["mat-10-orantili-grafik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const m = s.b / s.a; return yuv(m * s.a * s.t); }
  if (kk === 2) { const c = s.a * s.b; return yuv(c / s.c); }
  if (kk === 3) { const c = s.w1 * s.g1; return yuv(c / s.w2); }
  if (kk === 4) { const fiyat = s.b / s.a; return yuv((s.t * s.b) / fiyat); }
  const A = (s.vA * s.t0) / s.t0, B = (s.vB * s.t0) / s.t0; return yuv(Math.abs(A * s.T1 - B * s.T1));
};
module.exports = S;
