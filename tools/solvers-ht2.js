// questions/fizik-*-ht2.js için bağımsız çözümler (#165): SI birimlerinde, şablonun kısa formüllerini kullanmaz.
"use strict";
const S = {};

// ---- 9 bilim: iki aletle ölçüm; mutlak hata = en küçük bölmenin yarısı ----
const XA = { 1: [14, 15, 16, 17, 18], 2: [40, 50, 60, 70, 80], 3: [36, 38, 40, 42, 44], 4: [150, 170, 190, 210, 230], 5: [12, 14, 15, 16, 18] };
const XB = { 1: [14.3, 15.2, 16.4, 17.1, 18.3], 2: [42, 52, 58, 72, 78], 3: [36.4, 37.8, 40.6, 41.8, 44.2], 4: [153, 168, 192, 207, 231], 5: [12.4, 13.7, 15.2, 16.3, 17.8] };
const DAB = { 1: [1, 0.1], 2: [10, 2], 3: [2, 0.2], 4: [10, 1], 5: [1, 0.1] };
S["yazili-bilim-duyarlik-okuma-bagil-hata"] = { parts: {
  0: (s) => DAB[s.kurgu][1] / 2,
  1: (s) => (DAB[s.kurgu][0] / 2) / XA[s.kurgu][s.p - 1] * 100,
  2: (s) => (DAB[s.kurgu][1] / 2) / XB[s.kurgu][s.p - 1] * 100,
} };

// ---- 9 hareket: konum-zaman grafiği (hareket, bekleme, hareket) ----
// kurgu → {x0, s1, s3, v1, t1, tw, v3, t3d} (p. değerler sırasıyla)
const XT = {
  1: { x0: [0, 0, 0, 0, 0], s1: 1, s3: 1, v1: [4, 5, 6, 5, 4], t1: [40, 60, 50, 80, 60], tw: [20, 30, 40, 20, 40], v3: [3, 2, 4, 3, 5], t3d: [40, 60, 40, 60, 40] },
  2: { x0: [0, 0, 0, 0, 0], s1: 1, s3: -1, v1: [1.5, 2, 1.5, 2, 1.5], t1: [40, 50, 60, 40, 50], tw: [20, 30, 20, 30, 20], v3: [1, 1.5, 1, 1, 1.5], t3d: [20, 20, 30, 40, 30] },
  3: { x0: [100, 120, 150, 120, 100], s1: -1, s3: -1, v1: [2, 2, 3, 2, 2], t1: [20, 30, 20, 20, 25], tw: [10, 20, 10, 20, 10], v3: [1, 2, 2, 1, 2], t3d: [20, 20, 30, 40, 20] },
  4: { x0: [10, 20, 30, 10, 20], s1: 1, s3: 1, v1: [60, 40, 80, 40, 60], t1: [0.5, 1, 0.5, 1.5, 1], tw: [0.25, 0.5, 0.5, 0.5, 0.25], v3: [80, 60, 60, 80, 40], t3d: [0.5, 1, 0.5, 1, 1.5] },
  5: { x0: [80, 100, 120, 90, 100], s1: -1, s3: 1, v1: [2, 2, 3, 2, 1.5], t1: [20, 30, 20, 25, 40], tw: [30, 30, 40, 20, 30], v3: [1.5, 2, 2, 2, 1.5], t3d: [20, 20, 20, 30, 20] },
};
// konum noktalarından (t, x) hız ve yolu yeniden kurar
const xtNokta = (s) => { const d = XT[s.kurgu], i = s.p - 1;
  const x1 = d.x0[i] + d.s1 * d.v1[i] * d.t1[i], x3 = x1 + d.s3 * d.v3[i] * d.t3d[i];
  return { x0: d.x0[i], x1, x3, t1: d.t1[i], t2: d.t1[i] + d.tw[i], t3: d.t1[i] + d.tw[i] + d.t3d[i] }; };
S["yazili-hareket-konum-zaman-grafik-yer-degistirme"] = { parts: {
  0: (s) => { const n = xtNokta(s); return Math.abs(n.x1 - n.x0) / n.t1; },
  1: (s) => { const n = xtNokta(s); return Math.abs(n.x3 - n.x1) / (n.t3 - n.t2); },
  2: (s) => { const n = xtNokta(s); return Math.abs(n.x3 - n.x0); },
  3: (s) => { const n = xtNokta(s); return (Math.abs(n.x1 - n.x0) + Math.abs(n.x3 - n.x1)) / n.t3; },
} };

// ---- 9 hareket: hareketli ortam (yürüyen yol, akıntı…) ----
const BG = {
  1: { u: [0.5, 0.6, 0.8, 0.5, 0.4], v: [1.5, 1.4, 1.6, 1.3, 1.2], L: [60, 80, 72, 72, 80] },
  2: { u: [2, 1, 3, 2, 1.5], v: [6, 5, 8, 5, 6], L: [80, 120, 110, 84, 90] },
  3: { u: [0.5, 0.5, 0.6, 0.4, 0.5], v: [1.0, 1.5, 1.4, 1.2, 0.9], L: [15, 20, 16, 16, 14] },
  4: { u: [0.4, 0.3, 0.5, 0.5, 0.4], v: [1.0, 1.2, 1.5, 1.0, 1.2], L: [42, 45, 80, 60, 64] },
  5: { u: [0.3, 0.4, 0.6, 0.4, 0.2], v: [0.8, 1.0, 1.2, 0.9, 0.7], L: [11, 21, 18, 13, 9] },
};
const bg = (s) => { const d = BG[s.kurgu], i = s.p - 1; return { u: d.u[i], v: d.v[i], L: d.L[i] }; };
S["yazili-hareket-hareketli-ortam-yere-gore-hiz"] = { parts: {
  0: (s) => { const b = bg(s); return b.v + b.u; },
  1: (s) => { const b = bg(s); return b.v - b.u; },
  2: (s) => { const b = bg(s); return b.L / (b.v + b.u); },
  3: (s) => { const b = bg(s); return b.L / (b.v - b.u); },
} };

// ---- 9 hareket: iki aracın konum tablosu; hızlar tablodan (ardışık satırların farkı) ----
const TB = {
  1: { xA0: [0, 50, 0, 20, 30], xB0: [100, 0, 60, 0, 0], vA: [20, 15, 25, 18, 22], vB: [15, 20, 18, 25, 20], dt: 2, Tq: [10, 12, 15, 10, 20] },
  2: { xA0: [10, 0, 20, 0, 30], xB0: [0, 20, 0, 40, 0], vA: [4, 5, 6, 4, 5], vB: [5, 3, 3, 6, 6], dt: 5, Tq: [30, 20, 40, 25, 20] },
  3: { xA0: [0, 20, 10, 0, 40], xB0: [20, 0, 0, 50, 0], vA: [30, 25, 40, 35, 20], vB: [40, 30, 30, 25, 35], dt: 1, Tq: [6, 8, 5, 10, 6] },
  4: { xA0: [0, 0, 20, 10, 0], xB0: [30, 40, 0, 0, 60], vA: [8, 10, 12, 6, 10], vB: [10, 6, 8, 9, 12], dt: 3, Tq: [15, 20, 12, 20, 15] },
  5: { xA0: [0, 10, 0, 20, 0], xB0: [10, 0, 20, 0, 30], vA: [10, 12, 8, 15, 9], vB: [14, 9, 12, 10, 15], dt: 1, Tq: [5, 6, 5, 8, 4] },
};
const tablo = (s) => { const d = TB[s.kurgu], i = s.p - 1, satir = [1, 2, 3, 4].map((k) => ({ t: d.dt * k, a: d.xA0[i] + d.vA[i] * d.dt * k, b: d.xB0[i] + d.vB[i] * d.dt * k })); return { satir, Tq: d.Tq[i] }; };
S["yazili-hareket-iki-arac-konum-tablosu-hiz-uzaklik"] = { parts: {
  0: (s) => { const { satir } = tablo(s); return (satir[3].a - satir[0].a) / (satir[3].t - satir[0].t); },
  1: (s) => { const { satir } = tablo(s); return (satir[3].b - satir[0].b) / (satir[3].t - satir[0].t); },
  2: (s) => { const { satir, Tq } = tablo(s); const va = (satir[1].a - satir[0].a) / (satir[1].t - satir[0].t), vb = (satir[1].b - satir[0].b) / (satir[1].t - satir[0].t);
    const a = satir[0].a + va * (Tq - satir[0].t), b = satir[0].b + vb * (Tq - satir[0].t); return Math.abs(a - b); },
} };

// ---- 9 hareket: çember üzerinde sabit sürat (π = 3); B çapın öbür ucu ----
const CT = {
  1: { r: [3, 4, 5, 2.5, 3], v: [1.5, 2, 2.5, 1.5, 1], n: [2.5, 1.5, 2.5, 1.5, 2.5] },
  2: { r: [30, 40, 50, 25, 30], v: [6, 5, 7.5, 5, 6], n: [1.5, 2.5, 1.5, 0.5, 2.5] },
  3: { r: [15, 20, 25, 12, 20], v: [0.5, 0.6, 0.5, 0.6, 0.6], n: [0.5, 0.5, 0.5, 2.5, 1.5] },
  4: { r: [30, 40, 30, 40, 25], v: [9, 12, 10, 10, 7.5], n: [2.5, 1.5, 1.5, 2.5, 1.5] },
  5: { r: [50, 60, 40, 50, 80], v: [10, 20, 10, 15, 20], n: [1.5, 2.5, 0.5, 0.5, 2.5] },
};
// süre, tur sayısından (yarım tur sayısı · π r / v) bağımsız yoldan kurulur: her yarım tur π r = 3 r
const cem = (s) => { const d = CT[s.kurgu], i = s.p - 1, r = d.r[i], v = d.v[i], yarimTur = Math.round(d.n[i] * 2), yol = yarimTur * 3 * r; return { r, v, yol, t: yol / v, cevre: 6 * r }; };
S["yazili-hareket-cember-yayi-yol-yer-degistirme-tur"] = { parts: {
  0: (s) => cem(s).yol,
  1: (s) => { const c = cem(s); return c.yol / c.cevre; },
  2: (s) => 2 * cem(s).r,
  3: (s) => { const c = cem(s); return 2 * c.r / c.t; },
} };

// ---- 9 ısı: boyca genleşme (SI: m); iki parça derze doğru uzar ----
const GN = {
  1: { aA: 12, aB: 12, LA: [10, 12, 15, 12, 10], LB: [10, 12, 15, 10, 12], dT: [40, 50, 40, 35, 60], g: [12, 18, 18, 12, 20] },
  2: { aA: 17, aB: 12, LA: [5, 6, 4, 5, 8], LB: [4, 5, 6, 5, 6], dT: [60, 70, 50, 80, 60], g: [10, 15, 10, 15, 16] },
  3: { aA: 24, aB: 17, LA: [0.5, 0.4, 0.5, 0.6, 0.5], LB: [0.5, 0.5, 0.4, 0.6, 0.5], dT: [80, 60, 70, 50, 90], g: [2, 1.5, 2, 1.6, 2.5] },
  4: { aA: 24, aB: 12, LA: [15, 20, 12, 18, 10], LB: [20, 25, 16, 20, 12.5], dT: [50, 40, 60, 45, 70], g: [40, 40, 40, 40, 35] },
  5: { aA: 9, aB: 9, LA: [2, 1.5, 2.5, 2, 3], LB: [1.5, 2, 2, 2.5, 2], dT: [50, 60, 40, 70, 45], g: [3, 3, 3, 4, 3] },
};
const gen = (s) => { const d = GN[s.kurgu], i = s.p - 1;
  const dA = d.aA * 1e-6 * d.LA[i] * d.dT[i], dB = d.aB * 1e-6 * d.LB[i] * d.dT[i]; return { dA, dB, kal: d.g[i] * 1e-3 - dA - dB }; };
S["yazili-isi-boyca-genlesme-derz-kalan-bosluk"] = { parts: {
  0: (s) => gen(s).dA * 1000,
  1: (s) => gen(s).dB * 1000,
  2: (s) => gen(s).kal * 1000,
} };

// ---- 9 ısı: hal değişimi ısı-zaman grafiği (SI: J, kg) ----
const HG = {
  1: { m: [100, 150, 200, 120, 250], P: [200, 250, 300, 200, 400], T0: [20, 25, 20, 30, 25], Te: 80, T2: [125, 125, 125, 120, 125], t: [[39, 74, 38], [43, 89, 46], [52, 99, 51], [39, 89, 41], [45, 93, 48]] },
  2: { m: [100, 150, 200, 250, 120], P: [150, 200, 250, 300, 200], T0: [20, 25, 15, 20, 25], Te: 55, T2: [95, 95, 100, 95, 95], t: [[49, 133, 59], [47, 150, 66], [67, 160, 79], [61, 167, 73], [38, 120, 53]] },
  3: { m: [500, 800, 1000, 600, 1200], P: [100, 150, 200, 120, 250], T0: [27, 25, 20, 30, 25], Te: 327, T2: [475, 475, 475, 475, 475], t: [[195, 115, 104], [209, 123, 111], [200, 115, 104], [193, 115, 104], [188, 110, 99]] },
  4: { m: [400, 600, 500, 800, 1000], P: [100, 150, 120, 200, 250], T0: [22, 25, 20, 27, 30], Te: 232, T2: [375, 375, 375, 375, 375], t: [[193, 240, 143], [190, 240, 143], [203, 250, 149], [189, 240, 143], [186, 240, 143]] },
  5: { m: [400, 500, 300, 600, 800], P: [200, 250, 200, 300, 400], T0: [20, 25, 30, 20, 25], Te: 420, T2: [605, 605, 605, 605, 605], t: [[312, 224, 178], [308, 224, 178], [228, 168, 133], [312, 224, 178], [308, 224, 178]] },
};
const hal = (s) => { const d = HG[s.kurgu], i = s.p - 1; return { m: d.m[i] / 1000, P: d.P[i], dT1: d.Te - d.T0[i], dT3: d.T2[i] - d.Te, t: d.t[i] }; };
S["yazili-isi-hal-degisimi-isi-zaman-grafigi-erime"] = { parts: {
  0: (s) => { const h = hal(s); return h.P * h.t[0] / (h.m * h.dT1) / 1000; },
  1: (s) => { const h = hal(s); return h.P * h.t[1] / h.m / 1000; },
  2: (s) => { const h = hal(s); return h.P * h.t[2] / (h.m * h.dT3) / 1000; },
} };

// ---- 9 ısı: sıcak su + eksi sıcaklıkta buz, kalan buz (SI: J, kg) ----
const BK = {
  1: { ms: [200, 250, 300, 350, 400], Ts: [30, 25, 35, 30, 40], mb: [150, 150, 200, 250, 250], Tb: [10, 12, 15, 10, 20] },
  2: { ms: [300, 250, 400, 350, 500], Ts: [60, 70, 50, 65, 45], mb: [300, 300, 400, 500, 400], Tb: [15, 10, 20, 12, 18] },
  3: { ms: [200, 150, 250, 300, 400], Ts: [40, 50, 30, 45, 35], mb: [150, 120, 200, 250, 300], Tb: [20, 15, 10, 12, 16] },
  4: { ms: [1000, 1500, 2000, 1200, 1800], Ts: [24, 28, 26, 30, 22], mb: [500, 600, 900, 800, 800], Tb: [10, 15, 12, 18, 20] },
  5: { ms: [800, 1000, 1200, 1500, 2000], Ts: [20, 25, 30, 22, 28], mb: [500, 600, 800, 700, 1000], Tb: [15, 20, 10, 12, 18] },
};
const bk = (s) => { const d = BK[s.kurgu], i = s.p - 1; const ms = d.ms[i] / 1000, mb = d.mb[i] / 1000;
  const Qs = ms * 4200 * d.Ts[i], Qb = mb * 2100 * d.Tb[i]; return { Qs, Qb, kal: mb - (Qs - Qb) / 336000 }; };
S["yazili-isi-buz-su-karisim-kalan-buz"] = { parts: {
  0: (s) => bk(s).Qs / 1000,
  1: (s) => bk(s).Qb / 1000,
  2: (s) => bk(s).kal * 1000,
} };

// ---- 9 ısı: yalıtımsız / yalıtımlı kapta ısıtma süreleri ve verim (SI: J, s) ----
const YV = {
  1: { m: [1, 1.5, 1.2, 1, 1.5], T0: [20, 15, 25, 20, 18], T1: [100, 100, 100, 95, 100], P: [2000, 2200, 1800, 2000, 2400], tA: [4, 6, 5, 4, 5], tB: [3, 4.5, 4, 3, 4] },
  2: { m: [0.2, 0.3, 0.25, 0.4, 0.5], T0: [20, 22, 18, 20, 25], T1: [60, 60, 55, 65, 70], P: [150, 200, 150, 250, 300], tA: [6, 6.5, 7.5, 8, 9], tB: [4.5, 4.5, 5, 5.5, 6] },
  3: { m: [80, 100, 120, 80, 150], T0: [15, 12, 15, 18, 10], T1: [55, 60, 55, 60, 55], P: [3000, 3500, 4000, 3000, 4500], tA: [99.5, 137, 107.5, 109, 142], tB: [81, 106.5, 89.5, 87, 113] },
  4: { m: [40, 60, 80, 100, 50], T0: [20, 18, 22, 20, 19], T1: [26, 26, 27, 27, 25], P: [100, 150, 200, 200, 100], tA: [240, 339.5, 194.5, 360.5, 280], tB: [186.5, 254.5, 152, 272, 226] },
  5: { m: [2, 3, 2.5, 2, 3], T0: [20, 18, 22, 20, 25], T1: [90, 95, 92, 90, 95], P: [1500, 2000, 1800, 1500, 2000], tA: [14.5, 16, 14, 12.5, 16], tB: [8.5, 11, 8.5, 8, 10] },
};
const yal = (s) => { const d = YV[s.kurgu], i = s.p - 1; const Q = d.m[i] * 4200 * (d.T1[i] - d.T0[i]);
  return { Q, eA: Q / (d.P[i] * d.tA[i] * 60) * 100, eB: Q / (d.P[i] * d.tB[i] * 60) * 100 }; };
S["yazili-isi-yalitim-isitma-suresi-verim"] = { parts: {
  0: (s) => yal(s).Q / 1000,
  1: (s) => yal(s).eA,
  2: (s) => yal(s).eB,
} };

// ---- 9 kaldırma: dinamometreyle havada ve suda tartım; başka sıvıdaki okuma (SI: kg/m³, m³, N; g = 10) ----
const DN = {
  1: { rho: 2700, rx: 900, V: [50, 60, 80, 100, 120] },
  2: { rho: 7800, rx: 1200, V: [30, 40, 50, 60, 80] },
  3: { rho: 19300, rx: 1250, V: [20, 40, 60, 80, 100] },
  4: { rho: 2500, rx: 800, V: [40, 50, 60, 80, 100] },
  5: { rho: 8900, rx: 750, V: [20, 40, 60, 80, 100] },
};
// okunan iki ağırlıktan (havada, suda) geri kurar
const din = (s) => { const d = DN[s.kurgu], V = d.V[s.p - 1] * 1e-6; const Ga = d.rho * V * 10, Gs = Ga - 1000 * V * 10;
  const Fk = Ga - Gs, Vh = Fk / (1000 * 10), m = Ga / 10; return { Fk, Vh, dc: m / Vh, Fx: Ga - d.rx * Vh * 10 }; };
S["yazili-kaldirma-dinamometre-ozkutle-baska-sivi"] = { parts: {
  0: (s) => din(s).Fk,
  1: (s) => din(s).Vh * 1e6,
  2: (s) => din(s).dc / 1000,
  3: (s) => din(s).Fx,
} };

// ---- 9 kaldırma: areometre (SI: kg, m, kg/m³) ----
const AR = {
  1: { m: [20, 24, 25, 30, 18], A: [2, 2, 2.5, 3, 1.5], hx: [9.7, 11.7, 9.7, 9.7, 11.7] },
  2: { m: [24, 30, 36, 20, 27], A: [2, 2.5, 3, 2, 2.5], hx: [10, 10, 10, 8.3, 9] },
  3: { m: [20, 25, 30, 22, 24], A: [2, 2.5, 3, 2, 2], hx: [10.9, 10.9, 10.9, 12, 13] },
  4: { m: [24, 30, 36, 32, 26], A: [2, 2.5, 3, 2.5, 2], hx: [9.4, 9.4, 9.4, 10, 10.2] },
  5: { m: [27, 30, 36, 28, 35], A: [2, 2.5, 3, 2, 2.5], hx: [10, 8.9, 8.9, 10.4, 10.4] },
};
const areo = (s) => { const d = AR[s.kurgu], i = s.p - 1, m = d.m[i] / 1000, A = d.A[i] * 1e-4, hx = d.hx[i] / 100;
  const Vw = m / 1000, Vx = A * hx; return { hw: Vw / A * 100, Vx: Vx * 1e6, rx: m / Vx / 1000 }; };
S["yazili-kaldirma-areometre-batma-derinligi-ozkutle"] = { parts: {
  0: (s) => areo(s).hw,
  1: (s) => areo(s).Vx,
  2: (s) => areo(s).rx,
} };

// ---- 9 kaldırma: sal/duba taşma sınırı, en fazla yük ve kişi sayısı (SI: kg, m³, N; g = 10) ----
const SL = {
  1: { V: [1.2, 1.5, 1.6, 2.5, 2.5], ms: [720, 900, 960, 1500, 1500], mk: [70, 72, 75, 70, 65], d: 1000 },
  2: { V: [1.2, 1.4, 1.6, 1.8, 2.0], ms: [164, 178, 192, 206, 220], mk: [70, 75, 80, 70, 75], d: 1000 },
  3: { V: [1.6, 1.92, 2.0, 3.0, 2.24], ms: [90, 110, 120, 160, 130], mk: [75, 80, 70, 80, 75], d: 1000 },
  4: { V: [1.8, 2.25, 2.4, 3.0, 3.0], ms: [60, 75, 80, 100, 100], mk: [70, 65, 80, 75, 70], d: 1025 },
  5: { V: [2.0, 2.5, 3.0, 3.75, 4.5], ms: [500, 600, 750, 900, 1100], mk: [80, 85, 80, 70, 80], d: 1000 },
};
const sal = (s) => { const q = SL[s.kurgu], i = s.p - 1; const F = q.d * q.V[i] * 10, Y = (F - q.ms[i] * 10) / 10;
  let n = 0; while ((n + 1) * q.mk[i] <= Y + 1e-9) n++; return { V: q.V[i], F, Y, n }; };
S["yazili-kaldirma-sal-en-fazla-yuk-kisi"] = { parts: {
  0: (s) => sal(s).V,
  1: (s) => sal(s).F,
  2: (s) => sal(s).Y,
  3: (s) => sal(s).n,
} };

module.exports = S;
