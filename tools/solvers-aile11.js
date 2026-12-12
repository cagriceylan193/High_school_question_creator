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

// bağımsız çözüm: denge konumu yaydaki kuvvet = Coulomb kuvveti ile ikiye bölme / sayısal toplam (k_c·q/r² doğrudan değil, alan integraliyle değil; vektörel toplam)
const Kc = 9e9, mc = 1e-6, cmM = 0.01;
const kul = (qa, qb, d) => (Kc * qa * mc * qb * mc) / (d * d);
S["fiz11-coulomb-yay-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) { // x'i ikiye bölmeyle bul: yay kuvveti k·x, Coulomb kuvveti sabit r'de
    let lo = 0, hi = 1; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (s.ky * m < kul(s.q1, s.q2, s.r * cmM)) lo = m; else hi = m; } return lo / cmM;
  }
  if (k === 3) { let lo = 0, hi = 1; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (2 * s.ky * m < kul(s.q1, s.q2, s.r * cmM)) lo = m; else hi = m; } return lo / cmM; }
  if (k === 4) { const F = kul(s.q1, s.q2, s.r * cmM), x = (s.r - s.L0) * cmM; let lo = 0, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (m * x < F) lo = m; else hi = m; } return lo; }
  const F = kul(s.q1, s.q2, s.r * cmM) + kul(s.q1, s.q3, 2 * s.r * cmM); let lo = 0, hi = 1; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (s.ky * m < F) lo = m; else hi = m; } return lo / cmM;
};

// bağımsız çözüm: bilinmeyen için ikiye bölme; Coulomb ve yay kuvvetleri SI birimlerinde
S["fiz11-coulomb-yay-orta"] = (s) => {
  const k = s.kurgu, Kc = 9e9, mc = 1e-6, cm = 0.01;
  const kul = (qa, qb, d) => (Kc * qa * mc * qb * mc) / (d * d);
  if (k === 1) { const x = (9000 * s.q1 * s.q2 / (s.r * s.r * s.ky)) * cm, Fy = s.ky * x; let lo = 0, hi = 1e3; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (kul(s.q1, m, s.r * cm) < Fy) lo = m; else hi = m; } return lo; }
  if (k === 2) { const x = (9000 * s.q1 * s.q2 / (s.r * s.r * s.ky)) * cm, Fy = s.ky * x; let lo = 1e-3, hi = 10; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (kul(s.q1, s.q2, m) > Fy) lo = m; else hi = m; } return lo / cm; }
  if (k === 3) { const x = (9000 * s.q1 * s.q2 / (s.r * s.r * 2 * s.ky)) * cm, F = kul(s.q1, s.q2, s.r * cm); return F / (2 * x); }
  if (k === 4) { const F = kul(s.q1, s.q2, s.r * cm), x = F / s.ky; return (s.r * cm - x) / cm; }
  const x = (9000 * s.q1 * (s.q2 + s.q3 / 4) / (s.r * s.r * s.ky)) * cm, Fy = s.ky * x, F2 = kul(s.q1, s.q2, s.r * cm);
  let lo = 0, hi = 1e3; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (F2 + kul(s.q1, m, 2 * s.r * cm) < Fy) lo = m; else hi = m; } return lo;
};

// bağımsız çözüm: Newton'un ikinci yasası SI birimlerinde; kuvvetler vektör bileşenleri (tek eksen) olarak toplanır
S["fiz11-coulomb-ivme-kolay"] = (s) => {
  const k = s.kurgu, Kc = 9e9, mu0 = 1e-6, nn = 1e-9, cm = 0.01, g = 10;
  const kul = (qa, qb, d) => (Kc * qa * qb) / (d * d);
  if (k === 1) return kul(s.q1 * mu0, s.q2 * mu0, s.r * cm) / (s.m1 / 1000);
  if (k === 2) return (kul(s.q1 * mu0, s.q2 * mu0, s.r * cm) - (s.m / 1000) * g) / (s.m / 1000);
  if (k === 3) return kul(s.Q * nn, s.q * nn, s.r * cm) / (s.m * 1e-6);
  if (k === 4) { const m = s.m / 1000, F = kul(s.q1 * mu0, s.q2 * mu0, s.r * cm), fr = s.mu * m * g; return (F - fr) / m; }
  const m = s.m / 1000, Fr = [kul(s.q * mu0, s.Q1 * mu0, s.r * cm), -kul(s.q * mu0, s.Q2 * mu0, 2 * s.r * cm)];   // + : Q2'ye doğru
  return Math.abs(Fr[0] + Fr[1]) / m;
};

// bağımsız çözüm: koordinatlarla vektör toplamı (Coulomb kuvvetleri bileşen bileşen), kuvvet = k·Q·q·(r_test − r_j)/|r|³
S["fiz11-coulomb-kose-orta"] = (s) => {
  const k = s.kurgu, Kc = 9e9, mu = 1e-6;
  const net = (test, list) => { let fx = 0, fy = 0; for (const c of list) { const dx = test.x - c.x, dy = test.y - c.y, d = Math.hypot(dx, dy), t = (Kc * test.q * c.q * mu * mu) / (d * d * d); fx += dx * t; fy += dy * t; } return Math.hypot(fx, fy); };
  if (k === 1) { const a = s.a / 100; return net({ x: 0, y: 0, q: s.Q }, [{ x: a, y: 0, q: s.q }, { x: a, y: a, q: s.q }, { x: 0, y: a, q: s.q }]); }
  if (k === 2) { const a = s.a / 100, ang = Math.PI / 3; return net({ x: 0, y: 0, q: s.Q }, [{ x: a, y: 0, q: s.qB }, { x: a * Math.cos(ang), y: a * Math.sin(ang), q: s.qC }]); }
  if (k === 3) { const a = s.a / 100, h = a / 2; return net({ x: 0, y: 0, q: s.Q }, [{ x: -h, y: -h, q: s.q }, { x: h, y: -h, q: s.q }, { x: h, y: h, q: -s.q }, { x: -h, y: h, q: -s.q }]); }
  if (k === 4) { const u = s.s / 100; return net({ x: 0, y: 0, q: s.Q }, [{ x: 3 * u, y: 0, q: s.q }, { x: 3 * u, y: 4 * u, q: s.q }, { x: 0, y: 4 * u, q: s.q }]); }
  const a = s.a / 100; return net({ x: 0, y: 0, q: s.Q }, [{ x: a, y: 0, q: s.q }, { x: a, y: a, q: -s.q }, { x: 0, y: a, q: s.q }]);
};

module.exports = S;
