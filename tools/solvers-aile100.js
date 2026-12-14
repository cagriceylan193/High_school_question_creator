// questions/fizik-*-aile100.js için bağımsız çözümler (#112): şablonun kısa formüllerini kullanmaz; durumu SI ile benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- 10 elektrostatik: farklı yarıçaplı iletken küreler (eş potansiyel: V = kq/r eşitlenir) ----
// küreler listesi [{r (m), q (C)}] dokunduğunda ortak potansiyel V = k·Σq / Σr; her kürenin yükü q_i = V·r_i / k.
const esPotansiyel = (kureler) => {
  const k = 8.99e9, Q = kureler.reduce((t, x) => t + x.q, 0), C = kureler.reduce((t, x) => t + x.r / k, 0), V = Q / C;
  return kureler.map((x) => V * x.r / k);
};
const uC = 1e-6, cm = 1e-2;
S["fiz10-elektrostatik-farkli-yaricap-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return esPotansiyel([{ r: s.r * cm, q: s.Q * uC }, { r: s.n * s.r * cm, q: 0 }])[1] / uC;
    case 2: { const rK = [2, 2, 3, 4][s.i - 1], rL = [4, 6, 6, 6][s.i - 1];
      return esPotansiyel([{ r: rK * cm, q: s.qK * uC }, { r: rL * cm, q: -s.qL * uC }])[0] / uC; }
    case 3: return esPotansiyel([{ r: 1 * cm, q: s.qK * uC }, { r: 2 * cm, q: s.qL * uC }, { r: 4 * cm, q: -s.m * uC }])[1] / uC;
    case 4: { // ölçülen q_K'den ortak potansiyel, oradan q_L
      const k = 8.99e9, V = k * (s.b * uC) / (s.rK * cm); return V * (s.rL * cm) / k / uC; }
    case 5: { // içe dokunma: kapalı iletkenin içinde yük kalmaz → K'nin yükü sıfırlanır, toplam yük L'de
      let qK = s.qK * uC, qL = s.qL * uC; qL += qK; qK = 0; return qL / uC; }
  }
  return NaN;
};

module.exports = S;
