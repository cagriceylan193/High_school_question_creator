// questions/fizik-p32.js için bağımsız çözümler: şablonun formüllerini kullanmaz; durumu gerçek yük/uzaklık değerleriyle benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const KC = 9e9;

// Coulomb oranı: kuvveti önce gerçek yüklerle (q = r·√(F/k)) kurar, sonra durumu değiştirip yeniden hesaplar (mN)
const kurCoulomb = (F0mN, r0cm) => { const r0 = r0cm / 100, q = r0 * Math.sqrt((F0mN * 1e-3) / KC); return { q1: q, q2: q, r: r0 }; };
const coul = (q1, q2, r) => (KC * q1 * q2) / (r * r);
S["fiz11-coulomb-oran-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const c = kurCoulomb(s.F0, s.r); return coul(c.q1, c.q2, c.r * s.n) * 1e3; }
  if (k === 2) { const c = kurCoulomb(s.F0, s.r); return coul(c.q1 * s.a, c.q2, c.r * s.b) * 1e3; }
  if (k === 3) { const c = kurCoulomb(s.F0, s.r); return coul(c.q1 * s.n, c.q2 * s.n, c.r) * 1e3; }
  if (k === 4) { const c = kurCoulomb(s.F0, s.r); return coul(c.q1 / s.a, c.q2, c.r / s.b) * 1e3; }
  const c = kurCoulomb(s.F0, s.r1); return coul(c.q1, c.q2, s.r2 / 100) * 1e3;
};

// Temas: yükler eşitlenir (ortalama), sonra kuvvet C ve m cinsinden hesaplanır (N)
const temas = (qa, qb) => { const top = qa + qb; return [top / 2, top / 2]; };
S["fiz11-coulomb-temas-kolay"] = (s) => {
  const k = s.kurgu, uc = 1e-6;
  if (k === 1) { const [a, b] = temas(s.q1 * uc, s.q2 * uc); return coul(a, b, s.r / 100); }
  if (k === 2) { const [a, b] = temas(s.q1 * uc, -s.q2 * uc); return coul(a, b, s.r / 100); }
  if (k === 3) { const [a, b] = temas(s.Q * uc, 0); return coul(a, b, s.r / 100); }
  if (k === 4) { // F1'den q² k'yı bul: önce k·q² / r² = F1 / (a b) → temas sonrası
    const kq2r2 = s.F1 / (s.a * s.b); const [a, b] = temas(s.a, s.b); return kq2r2 * a * b;
  }
  const [a, b] = temas(s.q1 * uc, s.q2 * uc); return coul(a, b, (s.n * s.r) / 100);
};

// Üç yük: kuvvet vektörleri işaretli (x ekseni) toplanır; yükler nC/μC ve uzunluklar metre cinsinden SI'ye çevrilir
// konum x [m], yük q [C]: hedef yüke diğerlerinin etkisi (işaretli, + = sağa)
const xKuv = (xs, qs, hedef) => { let t = 0; for (let j = 0; j < xs.length; j++) { if (j === hedef) continue; const dx = xs[hedef] - xs[j]; t += (KC * qs[hedef] * qs[j] * Math.sign(dx)) / (dx * dx); } return t; };
S["fiz11-coulomb-uc-yuk-kolay"] = (s) => {
  const k = s.kurgu, uc = 1e-6;
  if (k === 1) return Math.abs(xKuv([0, s.d1 / 100, (s.d1 + s.d2) / 100], [s.qa * uc, s.qb * uc, s.qc * uc], 1));
  if (k === 2) return Math.abs(xKuv([0, s.d1 / 100, (s.d1 + s.d2) / 100], [s.qa * uc, s.qb * uc, -s.qc * uc], 1));
  if (k === 3) return Math.abs(xKuv([0, s.d / 100, (2 * s.d) / 100], [s.q1 * uc, s.qb * uc, s.q2 * uc], 1));
  if (k === 4) return Math.abs(xKuv([0, s.d1 / 100, (s.d1 + s.d2) / 100], [s.qa * uc, -s.qb * uc, s.qc * uc], 0));
  return Math.abs(xKuv([0, s.d1 / 1000, (s.d1 + s.d2) / 1000], [s.qa * 1e-9, -s.qb * 1e-9, s.qc * 1e-9], 1)) * 1e3;
};

// Güç: potansiyel enerji kazancı adım adım toplanır (g = 10); sabit hızlı çekmede sürtünme dengesinden F bulunur
const G = 10;
S["fiz11-enerji-guc-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let E = 0; const N = 2000, dh = s.h / N; for (let i = 0; i < N; i++) E += s.m * G * dh; return E / s.t / 1000; } // kW
  if (k === 2) { const dh = s.v * 1; return (s.m * G * dh) / 1 / 1000; }                                                            // 1 s'de yükselme → kW
  if (k === 3) { let E = 0; for (let i = 0; i < s.n; i++) E += s.m * G * (s.hb / 100); return E / s.t; }                         // basamak basamak
  if (k === 4) { const V = s.V / 1000, rho = 1000; return (rho * V * G * s.h) / s.t; }                                            // m³ ve yoğunluk
  const N = s.m * G, fs = s.mu * N; return (fs * s.x) / s.t;
};

// Verim: yararlı enerji / verilen enerji (g = 10); k4'te kayıp ayrıca hesaplanıp çıkarılır
S["fiz11-enerji-verim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const yarar = s.m * G * s.h, verilen = s.E * 1000; return (yarar / verilen) * 100; }
  if (k === 2) return ((s.P - s.Q) / s.P) * 100;
  if (k === 3) { const girdi = (s.m * G * s.h) / 1000; return (s.Pe / girdi) * 100; }                       // kW
  if (k === 4) { const kayip = s.E * (1 - s.eta / 100); return s.E - kayip; }
  const yar = s.m * G * s.h, ver = s.F * s.L; return (yar / ver) * 100;
};

module.exports = S;
