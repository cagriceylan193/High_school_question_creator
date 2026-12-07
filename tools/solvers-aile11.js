// questions/fizik-elektrostatik-aile11.js için bağımsız çözümler (tools/iskelet.js, 2026-12-07): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// bağımsız çözüm: kuvvet, potansiyel enerjinin sayısal türevinden (F = −dU/dr) hesaplanır; k ve e metinde verilen değerlerdir
const KC = 9e9, QE = 1.6e-19;
const kuv = (n1, n2, rM) => { const U = (r) => (KC * n1 * n2 * QE * QE) / r, h = rM * 1e-5; return Math.abs(-(U(rM + h) - U(rM - h)) / (2 * h)); };
S["fiz11-coulomb-atomik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kuv(s.Z, 1, s.r * 1e-12) * 1e9;             // nN
  if (k === 2) return kuv(s.z1, s.z2, s.r * 1e-12) * 1e9;
  if (k === 3) return kuv(1, 1, s.r * 1e-15);                      // N
  if (k === 4) return kuv(2, s.Zt, s.r * 1e-15);
  // k5: F₁'den r₁ bulunur (ikiye bölme), yarıçap n² katına çıkarılıp kuvvet yeniden hesaplanır
  let lo = 1e-13, hi = 1e-8; for (let i = 0; i < 200; i++) { const m = Math.sqrt(lo * hi); if (kuv(1, 1, m) * 1e9 > s.F1) lo = m; else hi = m; }
  return kuv(1, 1, lo * s.n * s.n) * 1e9;
};

// bağımsız çözüm: ters yönde ikiye bölmeyle (kuvvet tek yönlü azalan); k5'te n değerleri denenir
S["fiz11-coulomb-atomik-orta"] = (s) => {
  const k = s.kurgu;
  const Fc = (n1, n2, rM) => (9e9 * n1 * n2 * 1.6e-19 * 1.6e-19) / (rM * rM);
  const bul = (F, n1, n2, birim) => { let lo = 1e-3 * birim, hi = 1e3 * birim; for (let i = 0; i < 300; i++) { const m = Math.sqrt(lo * hi); if (Fc(n1, n2, m) > F) lo = m; else hi = m; } return lo / birim; };
  if (k === 1) { const F = 230400 * s.Z / (s.r * s.r) * 1e-9; for (let z = 1; z <= 20; z++) if (Math.abs(Fc(z, 1, s.r * 1e-12) - F) < 1e-6 * F) return z; return NaN; }
  if (k === 2) return bul(230400 * s.z1 * s.z2 / (s.r * s.r) * 1e-9, s.z1, s.z2, 1e-12);
  if (k === 3) return bul(230.4 / (s.r * s.r), 1, 1, 1e-15);
  if (k === 4) { const F = 460.8 * s.Zt / (s.r * s.r); for (let z = 1; z <= 100; z++) if (Math.abs(Fc(2, z, s.r * 1e-15) - F) < 1e-6 * F) return z; return NaN; }
  const Fn = s.F1 / Math.pow(s.n, 4); for (let n = 1; n <= 10; n++) if (Math.abs(s.F1 / Math.pow(n * n, 2) - Fn) < 1e-9) return n; return NaN;
};

module.exports = S;
