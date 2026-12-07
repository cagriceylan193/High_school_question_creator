// questions/fizik-aile9.js için bağımsız çözümler: şablonun kısayol formüllerini (90·q/r²) kullanmaz;
// alanı SI birimlerinde vektör toplamıyla ya da zaman adımlarıyla/benzetimle hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- elektrostatik-alan-iki-yuk: SI vektör toplamı (k = 9·10⁹), yükler [{x, y (m), q (nC, işaretli)}] ----
const K = 9e9;
const alanVek = (P, yukler) => yukler.reduce((a, c) => {
  const dx = P[0] - c.x, dy = P[1] - c.y, r = Math.hypot(dx, dy), e = (K * c.q * 1e-9) / (r * r);
  return [a[0] + (e * dx) / r, a[1] + (e * dy) / r];
}, [0, 0]);
const cm = (x) => x / 100;
// kurgu k için düzenek: {P, yuk(qL) → yükler, yon: net alanın bakılacağı yön ([dx, dy]) ya da null (büyüklük)}
function alanDuzenek(s, k) {
  if (k === 1) return { P: [cm(s.ra), 0], yuk: (qL) => [{ x: 0, y: 0, q: s.qa }, { x: cm(s.ra + s.rb), y: 0, q: -qL }], yon: null };
  if (k === 2) return { P: [cm(s.ra), 0], yuk: (qL) => [{ x: 0, y: 0, q: s.qa }, { x: cm(s.ra + s.rb), y: 0, q: qL }], yon: [1, 0] };
  if (k === 3) return { P: [cm(s.d + s.r), 0], yuk: (qL) => [{ x: 0, y: 0, q: s.qa }, { x: cm(s.d), y: 0, q: -qL }], yon: [1, 0] };
  if (k === 4) return { P: [cm(s.d + s.r), 0], yuk: (qL) => [{ x: 0, y: 0, q: -s.qa }, { x: cm(s.d), y: 0, q: -qL }], yon: null };
  return { P: [0, 0], yuk: (qL) => [{ x: -cm(s.r), y: 0, q: -s.qa }, { x: 0, y: cm(s.r), q: qL }], yon: null };
}
const netBuy = (d, qL) => { const v = alanVek(d.P, d.yuk(qL)); return d.yon ? v[0] * d.yon[0] + v[1] * d.yon[1] : Math.hypot(v[0], v[1]); };

S["fiz11-elektrostatik-alan-iki-yuk-net"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { // K: −3m nC (sol), L: +4m nC (üst), P orijin
    const v = alanVek([0, 0], [{ x: -cm(s.r), y: 0, q: -3 * s.m }, { x: 0, y: cm(s.r), q: 4 * s.m }]);
    return Math.hypot(v[0], v[1]) / 1e3;
  }
  const d = alanDuzenek(s, k), v = alanVek(d.P, d.yuk(s.qb));
  return Math.hypot(v[0], v[1]) / 1e3;
};

S["fiz11-elektrostatik-alan-iki-yuk-ters"] = (s) => {
  // verilen net alan E (kN/C) için L'nin yükünü ikili aramayla bul (alan qL'ye göre tekdüze artan/azalan; ters yön işaretlenir)
  const k = s.kurgu, d = alanDuzenek(s, k), hedef = s.E * 1e3;
  let lo = 0, hi = 500;
  const artan = netBuy(d, hi) > netBuy(d, lo);
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2, g = netBuy(d, m);
    if ((g < hedef) === artan) lo = m; else hi = m;
  }
  return (lo + hi) / 2;
};

module.exports = S;
