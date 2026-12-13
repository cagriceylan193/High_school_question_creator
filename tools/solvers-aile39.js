// questions/fizik-dalga-aile39.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR B ===== (dalga 10 kolay, kuvvet 9 orta; g = 10 N/kg)
S["fiz10-dalga-frekans-dalgaboyu-kolay"] = (s) => {
  // ortam aynı → sürat aynı; önce SI'da v'yi bul, sonra yeni kaynağın periyoduyla bir periyotta alınan yol = λ
  const k = s.kurgu;
  if (k === 1 || k === 2) { const v = (s.lam / 100) * s.f1; return (v * (1 / s.f2)) * 100; }  // cm
  if (k === 3) { const v = s.l1 * s.f1; return 1 / (s.l2 / v); }                                  // Hz
  if (k === 4) { const v = s.l1 / s.T1; return v * s.T2; }                                         // m
  const c = s.lK * s.fK * 1e6; return c / (s.fL * 1e6);                                            // m
};

S["fiz11-tork-kendi-agirlik-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz11-tork-gereken-kuvvet-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz11-tork-vucut-kaldirac-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz11-enerji-hiz-degisimi-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz11-enerji-potansiyel-fark-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz11-enerji-isi-kaybi-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
