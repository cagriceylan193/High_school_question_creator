// questions/fizik-*-aile44.js için bağımsız çözümler (K14 parti 41, issue #87): SI birimlerinde, şablonun kısa formüllerini kullanmaz.
"use strict";
const S = {};
const g = 10;

// ---- 9 kaldırma: ipli batık cisim (SI: kg, m³, N) ----
const tamBatik = (s, rho) => { const Fk = rho * 1000 * (s.V * 1e-6) * g, G = s.m * 1e-3 * g; return { Fk, G }; };
const kuvvetler = (s) => { const rho = { 1: 1, 2: 1, 3: 1.2, 4: 0.8, 5: 0.8 }[s.kurgu]; return tamBatik(s, rho); };
S["yazili-kaldirma-ipli-batik-gerilme"] = { parts: {
  0: (s) => kuvvetler(s).Fk,
  1: (s) => { const { Fk, G } = kuvvetler(s); return Math.abs(Fk - G); },
} };

// ---- 9 kaldırma: yüzen cismin batık hacmi (SI; sıvı özkütlesi kurguya göre tablodan) ----
const RS = { 1: 1000, 2: 1000, 3: 1200, 4: 800, 5: 1000 };
const batik = (s) => { const kg = s.m / 1000, ro = RS[s.kurgu]; return { kg, ro, Vb: kg / ro * 1e6, Vt: s.V }; };
S["yazili-kaldirma-yuzme-batik-hacim-orani"] = { parts: {
  0: (s) => (s.m / 1000) / (s.V * 1e-6) / 1000,
  1: (s) => batik(s).Vb,
  2: (s) => { const b = batik(s); return (1 - b.Vb / b.Vt) * 100; },
} };

// ---- 10 kaldırma: bağlı cisimler (SI: kg, m³; kuvvet dengesi N cinsinden) ----
const RSB = { 1: 1000, 2: 1200, 3: 1000, 4: 1000, 5: 1000 };
const bagli = (s) => {
  const ro = RSB[s.kurgu], asili = s.kurgu <= 3, GA = s.mA / 1000 * g, GB = s.mB / 1000 * g;
  const VB = asili ? s.VB * 1e-6 : 0;           // yalnız asılı (batık) B kaldırma alır
  const toplamKaldirma = GA + GB;                // denge: ro·g·(Vs + VB) = GA + GB
  return { Vs: toplamKaldirma / (ro * g) - VB, ro };
};
S["yazili-kaldirma-bagli-cisimler-batik-hacim"] = { parts: {
  0: (s) => bagli(s).Vs * 1e6,
  1: (s) => { const b = bagli(s); return b.ro * g * b.Vs; },
  2: (s) => bagli(s).Vs * 1e6 / s.VA * 100,
} };

// ---- 10 kaldırma: iki sıvı ara yüzeyinde yüzen cisim (SI) ----
const IKI = { 1: [1000, 800], 2: [13600, 1000], 3: [1200, 800], 4: [1250, 1000], 5: [1000, 700] };
S["yazili-kaldirma-iki-sivi-arayuzde-yuzen"] = { parts: {
  0: (s) => { const [d1, d2] = IKI[s.kurgu], Am = s.A * 1e-4, h1 = s.h1 / 100, h2 = (s.H - s.h1) / 100;
    const F = (d1 * Am * h1 + d2 * Am * h2) * g, V = Am * s.H / 100; return F / (g * V) / 1000; },
  1: (s) => IKI[s.kurgu][0] * (s.A * 1e-4 * s.h1 / 100) * g,
  2: (s) => { const [d1, d2] = IKI[s.kurgu], Am = s.A * 1e-4; const kutle = d1 * Am * s.h1 / 100 + d2 * Am * (s.H - s.h1) / 100; return kutle * 1000; },
} };

// ---- 9 bilim: tekrarlı ölçüm (okumalar yeniden kurulur, istatistik elle hesaplanır) ----
const okumalar = (s) => [s.x0 + s.d2, s.x0 - s.d1, s.x0 + s.d1, s.x0 - s.d2];
const ort = (a) => a.reduce((t, x) => t + x, 0) / a.length;
S["yazili-bilim-tekrarli-olcum-hata"] = { parts: {
  0: (s) => ort(okumalar(s)),
  1: (s) => { const a = okumalar(s), m = ort(a); return Math.max(...a.map((x) => Math.abs(x - m))); },
  2: (s) => { const a = okumalar(s), m = ort(a); return Math.max(...a.map((x) => Math.abs(x - m))) / m * 100; },
} };

// ---- 9 bilim: doğrusal grafik; eğim iki noktadan, okuma ve ters okuma doğrusal ilişkiden ----
const egim = (s) => (s.s * s.xa - 0) / (s.xa - 0);
S["yazili-bilim-dogrusal-grafik-egim-okuma"] = { parts: {
  0: (s) => egim(s),
  1: (s) => egim(s) * s.xq,
  2: (s) => (s.s * s.xi) / egim(s),
} };

// ---- 9 basınç: kap tabanı (SI: Pa, m², N) ----
const KAPD = { 1: 1000, 2: 800, 3: 1200, 4: 700 };
const taban = (s) => {
  const Am = s.A * 1e-4;
  const P = s.kurgu === 5 ? (1000 * s.h1 + 800 * s.h2) / 100 * g : KAPD[s.kurgu] * g * (s.h / 100);
  return { P, F: P * Am, G: (s.m / 1000) * g };
};
S["yazili-basinc-kap-taban-kuvvet-agirlik"] = { parts: {
  0: (s) => taban(s).P,
  1: (s) => taban(s).F,
  2: (s) => taban(s).G,
} };

// ---- 9 basınç: açık manometre (SI) ----
const MAND = { 1: [1000, 1], 2: [13600, 1], 3: [1000, -1], 4: [800, 1], 5: [13600, -1] };
S["yazili-basinc-acik-manometre-gaz-basinci"] = { parts: {
  0: (s) => MAND[s.kurgu][0] * g * (s.dh / 100) / 1000,
  1: (s) => 100 + MAND[s.kurgu][1] * (MAND[s.kurgu][0] * g * (s.dh / 100)) / 1000,
} };

module.exports = S;
