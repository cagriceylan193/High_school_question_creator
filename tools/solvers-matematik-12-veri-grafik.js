// Matematik · questions/matematik-12-veri-grafik.js için bağımsız çözümler: kesik eksende değerler taban ve çubuk
// boyundan yeniden kurulur; daire grafiğinde açı payı 360'a oranlanır; günler tek tek sayılır; yüzde değişimler art arda
// çarpılır; yoğunluk histogramında alan (yoğunluk · genişlik) toplanır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const dilimSayi = (N, aci) => (N * aci) / 360;
const zincir = (V, oranlar) => oranlar.reduce((v, g) => v * (1 + g / 100), V);
const alan = (sinir, yog) => yog.map((d, i) => d * (sinir[i + 1] - sinir[i]));

S["mat-12-veri-grafik-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(s.C / s.A);
  if (s.kurgu === 2) return yuv(dilimSayi(s.N, s.B));
  if (s.kurgu === 3) return [s.d1, s.d2, s.d3, s.d4, s.d5, s.d6, s.d7].filter((d) => d > s.e).length;
  if (s.kurgu === 4) return top([s.b1, s.b2, s.b3]);
  const l = [s.v1, s.v2, s.v3, s.v4, s.v5]; let m = -Infinity; for (let i = 1; i < l.length; i++) m = Math.max(m, l[i] - l[i - 1]); return m;
};
S["mat-12-veri-grafik-orta"] = (s) => {
  if (s.kurgu === 1) { const boy2020 = s.A - s.b; return s.b + s.k * boy2020; }
  if (s.kurgu === 2) { const D = 360 - s.A - s.B - s.C; return yuv(dilimSayi(s.N, s.A) - dilimSayi(s.N, D)); }
  if (s.kurgu === 3) return yuv(Math.abs((s.N1 * s.P1) / 100 - (s.N2 * s.P2) / 100));
  if (s.kurgu === 4) return yuv(zincir(s.V0, [s.g1, s.g2]));
  const K3 = top([s.k1, s.k2, s.k3]), E3 = top([s.e1, s.e2, s.e3]); return yuv((100 * K3) / (K3 + E3));
};
S["mat-12-veri-grafik-zor"] = (s) => {
  if (s.kurgu === 1) { const kalan = 360 - s.aA - s.aB - s.aC, toplam = (s.nA * 360) / s.aA; return yuv(dilimSayi(toplam, kalan)); }
  if (s.kurgu === 2) return yuv(((s.C - s.A) / s.A) * 100);
  if (s.kurgu === 3) return yuv(zincir(s.P0, [s.g1, s.g2, s.g3]));
  if (s.kurgu === 4) { const pay = (c, l) => (100 * c) / top(l); return yuv(pay(s.c2, [s.a2, s.b2, s.c2]) - pay(s.c1, [s.a1, s.b1, s.c1])); }
  return alan([150, 170, 190, 210, 250], [s.d1, s.d2, s.d3, s.d4])[2];
};
S["yazili-mat-12-veri-grafik"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(s.C / s.A);
    if (s.kurgu === 2) return yuv(dilimSayi(s.N, s.A));
    if (s.kurgu === 3) return yuv(zincir(s.V0, [s.g1]));
    if (s.kurgu === 4) return alan([0, 10, 20, 40, 80], [s.d1, s.d2, s.d3, s.d4])[2];
    return 100 * (s.a1 + s.b1);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv((s.C - s.b) / (s.A - s.b));
    if (s.kurgu === 2) return 360 - s.A - s.B - s.C;
    if (s.kurgu === 3) return yuv(zincir(s.V0, [s.g1, s.g2]));
    if (s.kurgu === 4) return top(alan([0, 10, 20, 40, 80], [s.d1, s.d2, s.d3, s.d4]));
    return yuv((100 * s.b1) / (s.a1 + s.b1));
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(((s.C - s.A) / s.A) * 100);
    if (s.kurgu === 2) return yuv((100 * s.A) / 360);
    if (s.kurgu === 3) return yuv((zincir(s.V0, [s.g1, s.g2]) / s.V0 - 1) * 100);
    if (s.kurgu === 4) { const l = alan([0, 10, 20, 40, 80], [s.d1, s.d2, s.d3, s.d4]); return yuv((100 * (l[2] + l[3])) / top(l)); }
    return yuv((100 * s.b2) / (s.a2 + s.b2) - (100 * s.b1) / (s.a1 + s.b1));
  },
} };
module.exports = S;
