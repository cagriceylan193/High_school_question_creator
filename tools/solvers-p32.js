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

module.exports = S;
