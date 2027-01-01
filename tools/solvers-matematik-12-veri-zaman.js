// Matematik · questions/matematik-12-veri-zaman.js için bağımsız çözümler: zaman serisi dizilere konur; aynı dönemler
// eşlenip oranlanır, pencereler kaydırılarak toplanır, eğilim iki uç noktadan kurulur, bozuk değer komşularıyla değiştirilir.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const yuzde = (yeni, eski) => (100 * (yeni - eski)) / eski;
const pencereMax = (l, n) => { let m = -Infinity; for (let i = 0; i + n <= l.length; i++) m = Math.max(m, top(l.slice(i, i + n))); return m; };

S["mat-12-veri-zaman-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(yuzde(s.J1, s.J0));
  if (s.kurgu === 2) { const seri = [s.a1, s.a2, s.a3, s.a4, s.b1, s.b2, s.b3, s.b4]; return yuv((seri[2] + seri[6]) / 2); }
  if (s.kurgu === 3) { const l = [s.h1, s.h2, s.h3, s.h4, s.h5, s.h6]; return Math.max(...l) - Math.min(...l); }
  if (s.kurgu === 4) return yuv(top([s.w1, s.w2, s.w3, s.w4]) / (4 * 7));
  const U = [s.u1, s.u2, s.u3, s.u4, s.u5], L = [s.l1, s.l2, s.l3, s.l4, s.l5]; return Math.max(...U.map((u, i) => u - L[i]));
};
S["mat-12-veri-zaman-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(yuzde(s.A, s.M0));
  if (s.kurgu === 2) { const seri = [s.a1, s.a2, s.a3, s.a4, s.b1, s.B2, s.b3, s.b4]; return yuv(yuzde(seri[5], seri[1])); }
  if (s.kurgu === 3) return pencereMax([s.h1, s.h2, s.h3, s.h4, s.h5, s.h6, s.h7], 3);
  if (s.kurgu === 4) { const l = [s.d1, s.d2, s.d3, s.d4, s.d5, s.d6, s.d7]; return yuv(top(l.slice(5)) / 2 - top(l.slice(0, 5)) / 5); }
  const ay = Array(12).fill(s.k); ay[5] = s.s6; ay[6] = s.s7; ay[7] = s.s8; return yuv((100 * top(ay.slice(5, 8))) / top(ay));
};
S["mat-12-veri-zaman-zor"] = (s) => {
  if (s.kurgu === 1) { const l = [s.a1, s.a2, s.a3, s.a4, s.b1, s.b2, s.b3, s.b4]; return yuv((100 * ((l[2] + l[6]) / 2)) / (top(l) / 8)); }
  if (s.kurgu === 2) { const egim = (s.v5 - s.v1) / 4, tahmin = s.v1 + 2 * egim; return yuv(Math.abs(s.v3 - tahmin)); }
  if (s.kurgu === 3) { const l = [s.s1, s.s2, s.s3, s.s4, s.s5, s.s6, s.s7]; l[s.w] = s.B; l[s.w] = (l[s.w - 1] + l[s.w + 1]) / 2; return yuv(top(l)); }
  if (s.kurgu === 4) { const q1 = s.A2 - s.A1, q2 = s.B2 - s.B1; return yuv(yuzde(q2, q1)); }
  return yuv(yuzde(s.S2 / s.g2, s.S1 / s.g1));
};
S["yazili-mat-12-veri-zaman"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return 100 * top([s.a1, s.a2, s.a3, s.a4]);
    if (s.kurgu === 2) return yuv((100 * top([s.h1, s.h2, s.h3, s.h4, s.h5, s.h6])) / 6);
    if (s.kurgu === 3) return yuv(yuzde(s.A, s.B));
    if (s.kurgu === 4) return (s.v5 - s.v1) / 4;
    return yuv(yuzde(s.S2, s.S1));
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(yuzde(s.B3, s.a3));
    if (s.kurgu === 2) return 100 * pencereMax([s.h1, s.h2, s.h3, s.h4, s.h5, s.h6], 2);
    if (s.kurgu === 3) return yuv(yuzde(s.A, s.M0));
    if (s.kurgu === 4) return yuv(s.v4 - (s.v1 + 3 * ((s.v5 - s.v1) / 4)));
    return yuv(s.S2 / s.g2);
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(yuzde(s.B3, s.b2));
    if (s.kurgu === 2) { const l = [s.h1, s.h2, s.h3, s.h4, s.h5, s.h6]; return yuv((100 * pencereMax(l, 2)) / top(l)); }
    if (s.kurgu === 3) return s.A - s.M0;
    if (s.kurgu === 4) return s.v1 + 6 * ((s.v5 - s.v1) / 4);
    return yuv(yuzde(s.S2 / s.g2, s.S1 / s.g1));
  },
} };
module.exports = S;
