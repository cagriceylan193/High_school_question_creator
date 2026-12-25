// Matematik · 9. sınıf sayı doğrusu ve kesir modelleri (questions/matematik-9-sayi-model.js) için bağımsız çözümler:
// sayı doğrusunda başlangıçtan çentik çentik ilerleyerek ve kesir modelindeki boyalı parçaları tek tek sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e9) / 1e9;
const ilerle = (bas, adim, k) => { let v = bas; for (let i = 0; i < k; i++) v += adim; return v; };
S["mat-9-sayi-dogrusu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(ilerle(s.a, 1 / s.n, s.k));
  if (kk === 2) return yuv(ilerle(s.a, (2 * s.h) / (2 * s.n), s.k));
  if (kk === 3) return yuv(ilerle(0, 0.1, s.m) - ilerle(0, 0.1, s.k));
  if (kk === 4) { const n = 2 * (s.a + s.b); return yuv(ilerle(-s.a, (s.a + s.b) / n, s.k)); }
  const R = ilerle(s.a, 1 / (2 * s.n), s.k), Sx = ilerle(s.a, 1 / (2 * s.n), s.m); return yuv((R + Sx) / 2);
};
const parcalar = (N, boyali) => { const p = []; for (let i = 0; i < N; i++) p.push(i < boyali ? 1 : 0); return p; };
S["mat-9-kesir-model"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const p = parcalar(s.sat * s.sut, s.p); return p.filter((x) => x).length / p.length; }
  if (kk === 2) { const p = parcalar(s.n, s.p); return p.filter((x) => x).length / p.length; }
  if (kk === 3) { const p = parcalar(s.sat * s.sut, s.p + s.q); return p.filter((x) => x).length / p.length; }
  if (kk === 4) { const p = parcalar(s.n, s.p + s.q); return p.filter((x) => !x).length / p.length; }
  const p = parcalar(s.n, s.p), uzun = (s.n * s.u) / p.length; return p.filter((x) => x).length * uzun;
};
module.exports = S;
