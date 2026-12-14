// questions/fizik-*-ht3.js için bağımsız çözümler (issue #167): SI birimlerinde, şablonun kısa formüllerini kullanmaz.
"use strict";
const S = {};
const g = 10;

// ---- kuvvet: statik/kinetik sürtünme eşiği (katsayılar ve itme katsayısı kurguya göre) ----
const SU = { 1: [0.5, 0.4, 7], 2: [0.15, 0.1, 3], 3: [0.6, 0.4, 7], 4: [0.4, 0.3, 5], 5: [0.6, 0.5, 8] };
const surt = (s) => { const [mus, muk, c] = SU[s.kurgu]; const F = c * s.m; return { fsMax: mus * s.m * g, net: F - muk * s.m * g, m: s.m }; };
S["yazili-kuvvet-surtunme-esik-ivme"] = { parts: {
  0: (s) => surt(s).fsMax,
  1: (s) => surt(s).net,
  2: (s) => surt(s).net / s.m,
} };

// ---- kuvvet: düşey kuvvet + yatay hareket: [mu, cp (P/m), cf (F/m), yön (+1 yukarı)] ----
const DY = { 1: [0.4, 2, 5, 1], 2: [0.3, 4, 7, -1], 3: [0.1, 8, 5, 1], 4: [0.04, 1.5, 2, -1], 5: [0.5, 3, 5, 1] };
const dyn = (s) => { const [mu, cp, cf, d] = DY[s.kurgu]; const W = s.m * g, P = cp * s.m, N = d > 0 ? W - P : W + P; return { N, net: cf * s.m - mu * N, m: s.m }; };
S["yazili-kuvvet-dusey-yatay-net-ivme"] = { parts: {
  0: (s) => dyn(s).N,
  1: (s) => dyn(s).net,
  2: (s) => dyn(s).net / s.m,
} };

// ---- kuvvet: etki–tepki (denge durumları; nicelik kurguya göre) ----
S["yazili-kuvvet-etki-tepki-dengelenmis-hesap"] = { parts: {
  0: (s) => {
    switch (s.kurgu) {
      case 1: return (s.A + s.B) * g;      // masa → alt kutu: iki kutunun ağırlığı
      case 2: return s.A * g + s.B;        // masa → kitap: ağırlık + el
      case 3: return s.A * g;              // ip gerilmesi = ağırlık
      case 4: return s.A;                  // sürtünme = duvarın tepkisi
      default: return s.A * s.B;           // halat: sağ takımın toplamı
    }
  },
} };

// ---- kuvvet: iki cisim, ardışık iplerle (yukarı yön pozitif; her cisim için ayrı Newton II) ----
const IV = { 1: 0, 2: 2, 3: -2, 4: 0, 5: 1.5 };
S["yazili-kuvvet-iki-cisim-dusey-ip-gerilme"] = { parts: {
  0: (s) => { const a = IV[s.kurgu]; return s.m2 * a + s.m2 * g; },
  1: (s) => { const a = IV[s.kurgu], T2 = s.m2 * a + s.m2 * g; return s.m1 * a + s.m1 * g + T2; },
} };

// ---- kaldırma: aynı cisim iki sıvıda yüzer (SI: kg/m³, m³; sıvı özkütleleri kurguya göre) ----
const IS = { 1: [1000, 800], 2: [1000, 1250], 3: [800, 1000], 4: [1250, 1000], 5: [800, 1250] };
S["yazili-kaldirma-iki-sivi-yuzen-cisim-batik-oran"] = { parts: {
  0: (s) => { const [r1] = IS[s.kurgu]; return r1 * (s.p1 / 100) / 1000; },
  1: (s) => { const [r1, r2] = IS[s.kurgu]; return (r1 * s.p1 / 100) / r2 * 100; },
  2: (s) => { const [r1] = IS[s.kurgu]; return r1 * (s.p1 / 100) * (s.V * 1e-6) * g; },   // F_k = G = ρ_cisim · V · g
} };

// ---- kaldırma: taşırma kabı (batan: taşan hacim = cismin hacmi; yüzen: taşan kütle = cismin kütlesi) ----
const TS = { 1: 1000, 2: 900, 3: 1200, 4: 800, 5: 1250 };
S["yazili-kaldirma-tasma-kabi-tasan-sivi"] = { parts: {
  0: (s) => TS[s.kurgu] * (s.V1 * 1e-6) * 1000,            // taşan sıvının kütlesi (g)
  1: (s) => TS[s.kurgu] * (s.V1 * 1e-6) * g,                // F_k = taşan sıvının ağırlığı (N)
  2: (s) => (s.m2 * 1e-3) / TS[s.kurgu] * 1e6,              // taşan hacim (cm³)
} };

// ---- madde: iki sıvının hacimce karışımı (kg/m³ ve m³; özkütleler kurguya göre) ----
const KR = { 1: [800, 1000], 2: [1000, 1200], 3: [1250, 1000], 4: [1050, 1000], 5: [800, 1250] };
const kar = (s) => { const [r1, r2] = KR[s.kurgu], M1 = r1 * s.V1 * 1e-6, M2 = r2 * s.V2 * 1e-6; return { M1, M2, M: M1 + M2, V: (s.V1 + s.V2) * 1e-6 }; };
S["yazili-madde-karisim-iki-sivi-ozkutle"] = { parts: {
  0: (s) => kar(s).M * 1000,
  1: (s) => { const k = kar(s); return k.M / k.V / 1000; },
  2: (s) => { const k = kar(s); return k.M2 / k.M * 100; },
} };

// ---- madde: kütle–hacim grafiği (K ve L özkütleleri kg/m³, kurguya göre; okunan nokta: m = ρ·V) ----
const GR = { 1: [2700, 7800], 2: [800, 1250], 3: [600, 900], 4: [8900, 11300], 5: [1400, 950] };
S["yazili-madde-kutle-hacim-grafigi-iki-madde"] = { parts: {
  0: (s) => { const [rK] = GR[s.kurgu]; const m = rK * s.VK * 1e-6; return m / (s.VK * 1e-6) / 1000; },
  1: (s) => { const [, rL] = GR[s.kurgu]; const m = rL * s.VL * 1e-6; return m / (s.VL * 1e-6) / 1000; },
  2: (s) => { const [, rL] = GR[s.kurgu]; return rL * s.V0 * 1e-6 * 1000; },
} };

// ---- madde: kovuklu cisim (SI: kg/m³, m³; π = 3; dış hacim kurguya özel şekilden) ----
const KV = { 1: 7800, 2: 8900, 3: 2700, 4: 1800, 5: 7800 };
const kovV = (s) => {
  const cm = 1e-2;
  switch (s.kurgu) {
    case 1: return Math.pow(s.a * cm, 3);
    case 2: case 5: return 3 * (4 / 3) * Math.pow(s.R * cm, 3);
    case 3: return 3 * Math.pow(s.D / 2 * cm, 2) * (s.h * cm);
    default: return (s.a * cm) * (s.b * cm) * (s.c * cm);
  }
};
const kovVb = (s) => kovV(s) - (s.m * 1e-3) / KV[s.kurgu];      // boşluk = dış hacim − m/ρ
S["yazili-madde-kovuklu-cisim-bosluk-hacmi"] = { parts: {
  0: (s) => kovV(s) * 1e6,
  1: (s) => kovVb(s) * 1e6,
  2: (s) => (s.m * 1e-3) / kovV(s) / 1000,
} };

// ---- madde: ölçeklendirme (boyut k katı: kütle k³, kesit k²; basınç = m·g/A, SI) ----
S["yazili-madde-boyut-olcekleme-taban-basinci"] = { parts: {
  0: (s) => s.m0 * Math.pow(s.k, 3),
  1: (s) => s.A0 * Math.pow(s.k, 2),
  2: (s) => (s.m0 * Math.pow(s.k, 3) * g) / (s.A0 * Math.pow(s.k, 2) * 1e-4) / 1000,
} };

// ---- vektör: rüzgâr/akıntı ve rota (rota yönü + ; açı kurguya göre, km/h) ----
const RZ = { 1: [0.6, 0.8, 1], 2: [0.8, 0.6, -1], 3: [0.8, 0.6, 1], 4: [0.6, 0.8, -1], 5: [0.8, 0.6, -1] };
S["yazili-vektor-ruzgar-yere-gore-hiz-rota"] = { parts: {
  0: (s) => { const [c, , sa] = RZ[s.kurgu]; return sa * s.w * c; },
  1: (s) => { const [c, n, sa] = RZ[s.kurgu]; return Math.hypot(s.v + sa * s.w * c, s.w * n); },
  2: (s) => { const [c, n, sa] = RZ[s.kurgu]; return Math.sqrt(s.v * s.v - Math.pow(s.w * n, 2)) + sa * s.w * c; },
} };

// ---- vektör: üç kuvvet dengede, kareli zeminde F1, F2 verilir; F3 = −(F1 + F2) (kare birimi u N) ----
const DG = (s) => { const q = s.q - 1, sx = [3, 4, -3, -4, 3, 4, -3, -4][q], sy = [4, 3, 4, 3, -4, -3, -4, -3][q]; return { Rx: s.u * (s.ax + (sx - s.ax)), Ry: s.u * (s.ay + (sy - s.ay)) }; };
S["yazili-vektor-uc-kuvvet-denge-eksik-kuvvet"] = { parts: {
  0: (s) => -DG(s).Rx,
  1: (s) => -DG(s).Ry,
  2: (s) => Math.hypot(DG(s).Rx, DG(s).Ry),
} };

module.exports = S;
