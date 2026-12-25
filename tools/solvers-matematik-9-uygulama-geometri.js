// Matematik · 9. sınıf Pisagor ve benzerlik uygulamaları (questions/matematik-9-uygulama-geometri.js) için bağımsız
// çözümler: noktaları koordinatla yerleştirip uzaklık ölçerek ve ışın doğrularını kesiştirerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15]];
// dik kenarı, hipotenüs ve diğer dik kenarla: tarayarak bul
const dikKenar = (hip, kenar) => { for (let y = 0; y <= hip; y += 1e-3) if (Math.abs(uz([kenar, 0], [0, y]) - hip) < 1e-6) return y; let lo = 0, hi = hip; for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; if (uz([kenar, 0], [0, m]) < hip) lo = m; else hi = m; } return lo; };
S["mat-9-merdiven"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { const L = 25 * s.k, h1 = [24, 24, 20][s.i - 1] * s.k, h2 = [20, 15, 7][s.i - 1] * s.k; return yuv(dikKenar(L, h2) - dikKenar(L, h1)); }
  const [a, b, c] = TR[s.i - 1].map((v) => v * s.k);
  if (kk === 1) return yuv(dikKenar(c, a));
  if (kk === 2 || kk === 3) return yuv(uz([0, 0], [b, a]));
  return yuv(dikKenar(c, b));
};
// doğru kesişimi: P1-P2 ile Q1-Q2
const kesis = (P1, P2, Q1, Q2) => { const d = (P2[0] - P1[0]) * (Q2[1] - Q1[1]) - (P2[1] - P1[1]) * (Q2[0] - Q1[0]); const t = ((Q1[0] - P1[0]) * (Q2[1] - Q1[1]) - (Q1[1] - P1[1]) * (Q2[0] - Q1[0])) / d; return [P1[0] + t * (P2[0] - P1[0]), P1[1] + t * (P2[1] - P1[1])]; };
S["mat-9-golge-benzerlik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { // güneş ışını yönü çubuktan; ağacın tepesinden geçen paralel ışın
    const yon = [s.q, -s.p], G = s.q * s.t; return yuv((G * -yon[1]) / yon[0]); }
  if (kk === 2) { const hh = [150, 160, 170, 180][s.i - 1], d = s.s * s.m; const uc = [d + s.s, 0], P = [d, hh / 100]; const L = kesis(uc, P, [0, 0], [0, 1]); return yuv(L[1] * 100); }
  if (kk === 3) { const e = [1.5, 1.6, 1.7, 1.8][s.i - 1], M = [s.a, 0], G = [0, e], yans = [M[0] + (M[0] - G[0]), G[1]]; const H = kesis(M, yans, [s.a + s.a * s.t, 0], [s.a + s.a * s.t, 1]); return yuv(H[1]); }
  if (kk === 4) { const D = [s.dd * s.t, 0], O1 = [0, s.x0 * s.t], O2 = [0, 0], perde = [[D[0] + s.dd, 0], [D[0] + s.dd, 1]]; const I1 = kesis(O1, D, ...perde), I2 = kesis(O2, [D[0], 0], ...perde); return yuv(Math.abs(I1[1] - I2[1])); }
  const h = [1.5, 1.6, 1.8, 2][s.i - 1], H = h * s.r, d = (s.r - 1) * s.u; const uc = kesis([0, H], [d, h], [0, 0], [1, 0]); return yuv(uc[0] - d);
};
module.exports = S;
