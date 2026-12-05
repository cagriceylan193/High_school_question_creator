// Soru aileleri 2 (questions/fizik-aile2.js) için bağımsız çözümler: şablonun kapalı formüllerini kullanmaz;
// durumu sayısal olarak benzetir (hareket denklemi integrali, vektör toplamı, kuvvet dengesi, kinematik adım adım).
"use strict";
const PI3 = 3; // sınıf kuralı: BHH sorularında π = 3

// x'' = -w2·x denklemini (yarım adım Verlet) integre eder; x(0)=A, v(0)=0. Dönüş: {T (π=3 ölçeğinde), vmax, amax}
function shm(A, w2) {
  const dt = 2e-5; let x = A, v = 0, t = 0, vmax = 0, amax = 0, ilk = null;
  let a = -w2 * x;
  for (let i = 0; i < 3e6; i++) {
    v += 0.5 * a * dt; x += v * dt; a = -w2 * x; v += 0.5 * a * dt; t += dt;
    vmax = Math.max(vmax, Math.abs(v)); amax = Math.max(amax, Math.abs(a));
    if (ilk === null && x <= 0) ilk = t;               // ilk sıfır geçişi = T/4
    if (ilk !== null && t > ilk * 1.2) break;
  }
  const T = 4 * ilk;
  return { T: T * PI3 / Math.PI, vmax, amax };           // gerçek π ile bulunan periyot π = 3 kuralına ölçeklenir
}
const S = {};
S["fiz12-bhh-periyot-yay-sarkac-temel"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return shm(1, s.k / s.m).T;
  if (k === 2) { const kk = 10 / (s.xcm / 100); return shm(1, kk).T; }            // m·g = k·x → k/m = g/x
  if (k === 3) return shm(1, 10 / s.L).T;
  if (k === 4) return shm(1, 1.6 / s.L).T;
  return s.t / s.n;
};
S["fiz12-bhh-maks-hiz-ivme-temel"] = (s) => {
  const k = s.kurgu;
  const wOfT = (T) => 2 * PI3 / T;
  if (k === 1) return shm(s.A, wOfT(s.T) ** 2).vmax;
  if (k === 2) return shm(s.A, s.k / s.m).vmax;
  if (k === 3) return shm(s.A / 100, wOfT(s.T) ** 2).amax;
  if (k === 4) return shm(s.A, wOfT(s.T) ** 2).vmax;
  return shm(s.A / 100, s.wv ** 2).amax;
};
module.exports = S;
