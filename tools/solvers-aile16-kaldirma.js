// questions/fizik-aile16-kaldirma.js için bağımsız çözümler: kuvvetler N cinsinden (g = 10) ve hacimler benzetimle hesaplanır;
// şablonun kısa formüllerini kullanmaz.
"use strict";
const S = {};
const g = 10;
// kaptaki sıvının yer değiştirmesi: yüzen cisim ağırlığı kadar, batık/asılı cisim hacmi kadar sıvı yer değiştirir

S["fiz10-kaldirma-terazi-okuma"] = (s) => {
  const k = s.kurgu;
  const kuvvetN = (M0) => M0 / 1000 * g;                                   // tartılan ağırlık (N)
  if (k === 1) { const F = s.m / 1000 * g; return (kuvvetN(s.M0) + F) / g * 1000; }                         // yüzen: tepki = ağırlık
  if (k === 2) { const Fk = 1200 * (s.V * 1e-6) * g; return (kuvvetN(s.M0) + Fk) / g * 1000; }               // asılı: tepki = kaldırma
  if (k === 3) { const dF = (s.M1 - s.M0) / 1000 * g; return dF / (800 * g) * 1e6; }                         // V = Fk / (ρ g)
  if (k === 4) { const Fk = s.G - s.F; return Fk / g * 1000; }
  const Fk = 1000 * (s.V * 1e-6) * g, Fy = s.m / 1000 * g; return (kuvvetN(s.M0) + Fk + Fy) / g * 1000;
};

S["yazili-kaldirma-terazi-dinamometre"] = { parts: {
  0: (s) => s.d * 1000 * (s.V * 1e-6) * g,
  1: (s) => s.m / 1000 * g - s.d * 1000 * (s.V * 1e-6) * g,
  2: (s) => (s.M0 / 1000 * g + s.d * 1000 * (s.V * 1e-6) * g) / g * 1000,
} };

S["fiz10-kaldirma-tasirma-olcum"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.m;                                                  // yüzen: taşan ağırlık = cisim ağırlığı
  if (k === 2) return 0.8 * s.V;                                            // batan: taşan hacim = V
  if (k === 3) return 1.2 * s.Vs;
  if (k === 4) { let tasan = s.Vs; return tasan; }
  const batik = s.Vs; return s.Vt - batik;
};

S["yazili-kaldirma-tasirma-yuzer-batar"] = { parts: {
  1: (s) => { const ro = s.m / s.V; // cisim özkütlesi ile sıvınınki karşılaştırılır
    return ro >= s.dl - 1e-9 && ro > s.dl + 1e-9 ? s.dl * s.V : s.m; },
  2: (s) => { const ro = s.m / s.V; const h = ro > s.dl + 1e-9 ? s.dl * s.V : s.m; return h / 1000 * g; },
  3: (s) => { const ro = s.m / s.V; const h = ro > s.dl + 1e-9 ? s.dl * s.V : s.m; return s.M0 + s.m - h; },
} };

S["fiz10-kaldirma-seviye-yukselmesi"] = (s) => {
  // kaba h0 = 10 cm su konur; cisim girince yeni yükseklik hacimden bulunur
  const k = s.kurgu, h0 = 10;
  if (k === 3) { const V = s.A * (h0 + s.dh) - s.A * h0; return V * 1; }                // yüzen: m = ρ · yer değiştiren hacim
  let Vd;
  if (k === 1) Vd = s.m / 1;
  else if (k === 2 || k === 4) Vd = s.V;
  else Vd = s.S * s.x;
  const yeni = (s.A * h0 + Vd) / s.A;
  return k === 4 ? (yeni - h0) * 10 : yeni - h0;
};

S["yazili-kaldirma-seviye-basinc"] = (() => {
  const Vd = (s) => (s.tur === 1 ? s.m / s.d : s.V);
  const dh = (s) => ((100 * s.A + Vd(s)) / s.A) - 100;
  return { parts: {
    0: (s) => Vd(s),
    1: (s) => dh(s),
    2: (s) => s.d * 1000 * g * (dh(s) / 100),
  } };
})();

module.exports = S;
