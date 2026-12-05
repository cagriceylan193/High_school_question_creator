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

// ---- Dalga: SI birimlere çevirip λ·f = c; yol farkı = |d2 − d1| (SI) / λ ----
const C = 3e8;
S["fiz12-dalga-em-dalga-boyu-frekans"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return C / (s.fr * 1e6);                       // m
  if (k === 2) return (C / (s.fg * 1e9)) * 100;               // cm
  if (k === 3) return C / (s.ln * 1e-9) / 1e14;               // 10¹⁴ Hz
  if (k === 4) return C * s.t / 1e3 / 1e3;                    // bin km (m → km → bin km)
  return (s.l / C) / 1e-8;                                    // 10⁻⁸ s
};
S["fiz12-dalga-girisim-yol-farki-lambda"] = (s) => {
  const k = s.kurgu;
  if (k === 5) return s.d1 + s.N * s.l;                       // ters: d2 = d1 + N·λ
  if (k === 3) return ((s.N * s.l / 1000) * 1e-6) / (s.l * 1e-9);      // yol farkı µm → m, λ nm → m
  const lamb = k === 4 ? C / (s.fr * 1e6) : s.l;
  // iki dalganın P'deki faz farkı (2π birimi): dalga sayısı ile yol farkından
  const faz = (2 * Math.PI * (s.d2 - s.d1)) / lamb;
  return Math.round((faz / (2 * Math.PI)) * 1e9) / 1e9;
};

// ---- Basınç: kuvvet dengesi ve alan SI'da adım adım (g = 10) ----
const G = 10, cm2m2 = (a) => a * 1e-4;
S["fiz9-basinc-kati-ust-uste-devirme"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N = (s.m1 + s.m2) * G; return N / cm2m2(s.A); }
  if (k === 2) { const W = s.m * G; return W / (cm2m2(s.b * s.c)) - W / (cm2m2(s.a * s.b)); }
  if (k === 3) { const pL = (s.m2 * G) / cm2m2(s.A2), pT = ((s.m1 + s.m2) * G) / cm2m2(s.A1); return pT / pL; }
  if (k === 4) { const N = s.m * G - s.T; return N / cm2m2(s.A); }
  return ((s.m + s.b) * G) / cm2m2(s.A);
};
S["fiz9-basinc-sivi-katmanli-kap"] = (s) => {
  const k = s.kurgu, rho = (g) => g * 1000, cm = (x) => x / 100;
  if (k === 1) return rho(s.d) * G * cm(s.h1) + rho(1) * G * cm(s.h2);
  if (k === 2) return (1e5 + rho(1) * G * s.h) / 1e3;                      // kPa
  if (k === 3) { // ara yüzeyde basınç eşitliği: ρy·g·hy = ρs·g·hs → ρy
    const Ps = rho(1) * G * cm(s.hw); return Ps / (G * cm(s.ho));
  }
  if (k === 4) { const P = (s.m * G) / cm2m2(s.A2); return P * cm2m2(s.A1); }  // Pascal: küçük pistondaki kuvvet
  const P = rho(1) * G * cm(s.h); return P * cm2m2(s.L * s.W);
};
module.exports = S;
