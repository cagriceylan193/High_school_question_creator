// Matematik · 10. sınıf pist/yay ve ağırlık merkezi (questions/matematik-10-pist-agirlik.js) için bağımsız çözümler:
// çevre ve alanları π = 3 alarak parça parça toplayarak; ağırlık merkezini köşe koordinatlarından, alanları ayakkabı
// bağı formülüyle ve uzaklıkları koordinatlarla hesaplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const PI = 3;
S["mat-10-pist-yay"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return 2 * s.L + 2 * (PI * s.r);
  if (kk === 2) return 2 * s.r * s.L + 2 * ((PI * s.r * s.r) / 2);
  if (kk === 3) { const tur = (R) => 2 * s.L + 2 * PI * R; return (tur(s.r + s.w) - tur(s.r)) * s.n; }
  if (kk === 4) return yuv(2 * PI * s.r * (s.t / 60));
  return yuv(PI * s.r * s.r * (s.al / 360));
};
const alan = (P) => { let t = 0; for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % P.length]; t += a * d - c * b; } return Math.abs(t) / 2; };
S["mat-10-agirlik-merkezi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv((s.x1 + s.x2 + s.x3) / 3 + (s.y1 + s.y2 + s.y3) / 3);
  if (kk === 2) { for (let m = -20; m <= 20; m++) for (let n = -20; n <= 20; n++) if ((s.x1 + s.x2 + m) / 3 === s.gx && (s.y1 + s.y2 + n) / 3 === s.gy) return m + n; return NaN; }
  const A = [0, 0], B = [s.b, 0], C = [s.c, s.h], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  if (kk === 3) return yuv(alan([A, B, G]));
  if (kk === 4) { // kenarortayı x eksenine yatır: A = (0, 0), D = (m, 0), B ve C, D etrafında simetrik
    const A2 = [0, 0], B2 = [s.m, 1.7], C2 = [s.m, -1.7], G2 = [(A2[0] + B2[0] + C2[0]) / 3, (A2[1] + B2[1] + C2[1]) / 3];
    return yuv(Math.hypot(G2[0] - A2[0], G2[1] - A2[1]));
  }
  return yuv(G[1]);
};
module.exports = S;
