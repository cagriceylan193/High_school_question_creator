// questions/fizik-*-aile403.js için bağımsız çözümler (#403): şablonun kısa formüllerini kullanmaz; durumu SI birimleriyle benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const kC = 8.99e9, nC = 1e-9, cm = 1e-2;

// ---- iletken küre durum makinesi: dokunma (eş potansiyel), içe dokunma, topraklama ----
const dokun = (kureler, ...ad) => { // kureler: {ad: {r (m), q (C)}}; dokunan küreler ortak potansiyele gelir
  const top = ad.reduce((t, a) => t + kureler[a].q, 0), C = ad.reduce((t, a) => t + kureler[a].r / kC, 0), V = top / C;
  ad.forEach((a) => { kureler[a].q = V * kureler[a].r / kC; });
};
const iceDokun = (kureler, ic, dis) => { kureler[dis].q += kureler[ic].q; kureler[ic].q = 0; };
const toprakla = (kureler, a) => { kureler[a].q = 0; };
const K = (r, q) => ({ r: r * cm, q: q * nC });

S["fiz10-elektrostatik-farkli-yaricap-zor"] = (s) => {
  const p = (...a) => a[s.i - 1];
  switch (s.kurgu) {
    case 1: { const k = { K: K(p(2, 3, 2, 4), s.Q), L: K(p(4, 6, 6, 4), 0), M: K(p(4, 3, 3, 8), 0) }; dokun(k, "K", "L"); dokun(k, "L", "M"); return k.M.q / nC; }
    case 2: { const k = { K: K(p(2, 3, 4, 2), s.qK), L: K(p(4, 3, 2, 6), -s.qL), M: K(p(2, 6, 6, 3), 0) }; dokun(k, "K", "L"); dokun(k, "L", "M"); return k.M.q / nC; }
    case 3: { // ters: ilk yükü 1 nC deneyerek ölçek bulunur (süreç doğrusal)
      const dene = (q0) => { const k = { K: K(p(2, 3, 4, 2), q0), L: K(p(2, 6, 2, 6), 0), M: K(p(6, 3, 4, 2), 0) }; dokun(k, "K", "L"); dokun(k, "K", "M"); return k.M.q / nC; };
      return s.b / dene(1); }
    case 4: { const k = { K: K(1, s.qK), L: K(p(6, 8, 9), s.qL), M: K(p(3, 2, 3), 0) }; iceDokun(k, "K", "L"); dokun(k, "L", "M"); return k.M.q / nC; }
    case 5: { const k = { K: K(p(2, 3, 2, 6), s.qK), L: K(p(4, 6, 6, 3), s.qL) }; dokun(k, "K", "L"); toprakla(k, "K"); dokun(k, "K", "L"); return k.L.q / nC; }
  }
  return NaN;
};

// ---- Coulomb: F = k|q1 q2| / d². q birimi keyfi (1 nC), d = 0,1 m; önce verilen F'den ölçek katsayısı çıkarılır ----
const coul = (q1, q2, d) => kC * Math.abs(q1 * q2) / (d * d);
S["fiz10-elektrostatik-ht1-coulomb-dokunma-zor"] = (s) => {
  const p = (...a) => a[s.i - 1], q = nC, d = 0.1;
  switch (s.kurgu) {
    case 1: { const a = p(1, 1, 1, 3), b = p(3, 5, 9, 7), k = { K: { r: 0.01, q: a * q }, L: { r: 0.01, q: -b * q } };
      const olcek = s.F / coul(k.K.q, k.L.q, d); dokun(k, "K", "L"); return olcek * coul(k.K.q, k.L.q, d); }
    case 2: { const a = p(1, 1, 2, 1), b = p(3, 2, 4, 8), k = { K: { r: 0.01, q: a * q }, L: { r: 0.01, q: b * q } };
      const olcek = s.F / coul(k.K.q, k.L.q, d); dokun(k, "K", "L"); return olcek * coul(k.K.q, k.L.q, s.n * d); }
    case 3: { // x ekseni: K x=0, M x=d, L x=3d; hepsi pozitif; M'ye kuvvetlerin vektör toplamı
      const qK = q, qL = s.n * q, q0 = q, olcek = s.F / coul(qK, q0, d);
      const FK = +coul(qK, q0, d), FL = -coul(qL, q0, 2 * d); // K, M'yi +x'e; L, M'yi −x'e iter
      return olcek * Math.abs(FK + FL); }
    case 4: { const a = p(1, 1, 4), b = p(9, 4, 1), D = s.d * cm, k = { K: { r: 0.01, q: a * q }, L: { r: 0.01, q: -b * q } };
      const F0 = coul(k.K.q, k.L.q, D); dokun(k, "K", "L");
      // aynı kuvveti veren uzaklığı ikiye bölmeyle ara (kuvvet uzaklıkla azalır)
      let lo = 1e-4, hi = 10; for (let t = 0; t < 200; t++) { const m = (lo + hi) / 2; if (coul(k.K.q, k.L.q, m) > F0) lo = m; else hi = m; }
      return (lo + hi) / 2 / cm; }
    case 5: { const a = p(5, 8, 7, 3), b = p(1, 1, 2, 3), k = { K: { r: 0.01, q: a * q }, L: { r: 0.02, q: b * q } };
      const olcek = s.F / coul(k.K.q, k.L.q, d); dokun(k, "K", "L"); return olcek * coul(k.K.q, k.L.q, d); }
  }
  return NaN;
};

// ---- 10 kaldırma: seviye değişimi. Her durumda yer değiştiren sıvı hacmi kuvvet dengesinden (SI) bulunur; Δh = ΔV / A ----
const gK = 10, rhoSu = 1000;
const yerDegisen = (Fk, rho) => Fk / (rho * gK); // m³
S["fiz10-kaldirma-seviye-zor"] = (s) => {
  const A = s.A * 1e-4; let V1, V2; // m³; önce / sonra yer değiştiren hacim
  switch (s.kurgu) {
    case 1: { const V = s.V * 1e-6, G = s.d * 1000 * V * gK; V1 = yerDegisen(G, rhoSu); V2 = V; return Math.abs(V2 - V1) / A * 1000; }
    case 2: { const m = s.m / 1000, G = m * gK; V1 = yerDegisen(G, rhoSu); V2 = m / 2500; return Math.abs(V1 - V2) / A * 1000; }
    case 3: { const m = s.m / 1000; V1 = yerDegisen(m * gK, 1200); V2 = m / 1000; return Math.abs(V2 - V1) / A * 1000; }
    case 4: { // batıkta F_k = G + T, yüzerken F_k = G → fark T
      const dF = s.T; return yerDegisen(dF, 800) / A * 1000; }
    case 5: { const dk = [2500, 8000][s.i - 1], A1 = 0.02, m = A1 * (s.h1 / 1000) * rhoSu; // A'dan bağımsız: keyfi 200 cm² ile benzet
      V1 = yerDegisen(m * gK, rhoSu); V2 = m / dk; return (V1 - V2) / A1 * 1000; }
  }
  return NaN;
};

module.exports = S;
