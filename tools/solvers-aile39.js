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

S["fiz10-dalga-nokta-yol-genlik-kolay"] = (s) => {
  // noktanın konumunu küçük adımlarla benzet (y = A·sin(2πt/T)) ve |Δy| topla — formülü kullanmaz
  const yol = (A, T, t) => { let top = 0, yOnce = 0; const N = 20000; for (let i = 1; i <= N; i++) { const y = A * Math.sin((2 * Math.PI * (t * i / N)) / T); top += Math.abs(y - yOnce); yOnce = y; } return top; };
  const k = s.kurgu;
  if (k === 1) return yol(s.A, 1 / s.f, s.t);
  if (k === 2) return yol(s.h / 2, s.T, s.t);
  if (k === 3) return s.L / yol(1, 1 / s.f, s.t); // yol genlikle orantılı: birim genlikteki yola böl
  if (k === 4) return yol(s.A, s.T, s.t);
  return yol(s.A, s.T, s.t);
};

S["fiz10-dalga-yarim-dalgaboyu-surat-kolay"] = (s) => {
  // bir periyotta dalga bir λ ilerler; λ'yı tepe(sıkışma)→tepe(sıkışma) aralığı olarak kur: iki yarım aralık
  const k = s.kurgu, lam = (yarim) => yarim + yarim;
  if (k === 1) return lam(s.d) / (1 / s.f);                 // cm/s
  if (k === 2) return lam(s.d) / s.T;                       // cm/s
  if (k === 3) return 1 / (lam(s.d) / 340);                 // Hz
  if (k === 4) return lam(s.d / 100) / (s.v / 100);         // s
  return lam(s.x2 - s.x1) * s.f;                            // m/s
};

module.exports = S;
