// questions/fizik-elektrik-aile40.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ===== YAZAR A ===== (fizik-elektrik-aile40.js, fizik-elektrikalan-aile40.js): şablon formüllerini kopyalamaz; devre/yük düzeneğini benzetir.
const A_seri = (piller) => piller.reduce((t, p) => t + p, 0);                       // işaretli pil gerilimleri (ters takılan negatif)
const A_paralel = (siralar) => { const v = siralar.map(A_seri); if (v.some((x) => Math.abs(x - v[0]) > 1e-9)) return NaN; return v[0]; };
S["fiz10-elektrik-pil-baglama-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return A_seri(Array(s.n).fill(s.e));
  if (k === 2) return A_seri([s.e1, s.e2, -s.e3]);
  if (k === 3) return A_paralel(Array.from({ length: s.n }, () => [s.e]));
  if (k === 4) return A_paralel(Array.from({ length: s.m }, () => Array(s.k).fill(s.e)));
  return A_seri([A_paralel([[s.e1], [s.e1]]), s.e2]);
};
S["fiz10-elektrik-gerilim-toplam-kolay"] = (s) => {
  const k = s.kurgu;
  const kapali = (kaynak, dususler) => kaynak - dususler.reduce((t, x) => t + x, 0); // çevrimde: kaynak − Σ düşüş = kalan düşüş
  if (k === 1) return kapali(s.V, [s.V1, s.V2]);
  if (k === 2) return kapali(s.V1, [s.V2]);                     // alt kolun toplamı üst kolun gerilimine eşit
  if (k === 3) return [s.V1, s.V2, s.V3].reduce((t, x) => t + x, 0);
  if (k === 4) return s.V1;
  const pot = { K: s.a, L: s.a - s.d1, M: s.a - s.d1 - s.d2, N: 0 };
  return pot.L - pot.M;
};
S["fiz10-elektrik-dugum-akim-kolay"] = (s) => {
  const k = s.kurgu;
  const dugum = (giren, cikan) => giren.reduce((t, x) => t + x, 0) - cikan.reduce((t, x) => t + x, 0);
  if (k === 1) return dugum([s.I], [s.I1, s.I2]);
  if (k === 2) return s.I;                                          // tek yol: yük korunur
  if (k === 3) return dugum([s.I1, s.I2, s.I3], []);
  if (k === 4) return dugum([s.a, s.b], [s.c, s.d]);
  const R = 30, V = s.n * s.i1 * (R / s.n);                         // özdeş kollar: U = I·R_eş, kol akımı U / R
  return V / R;
};
S["fiz11-elektrikalan-sifir-nokta-kolay"] = (s) => NaN;
S["fiz11-elektrikalan-net-kuvvet-kolay"] = (s) => NaN;
S["fiz11-elektrikalan-karsilikli-ivme-kolay"] = (s) => NaN;
// ===== YAZAR A sonu =====

S["fiz9-isi-isi-sigasi-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-isi-isitici-sure-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-isi-isil-denge-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-hareket-yer-degistirme-geometri-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-hareket-yanki-uzaklik-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz9-hareket-yuruyen-bant-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
