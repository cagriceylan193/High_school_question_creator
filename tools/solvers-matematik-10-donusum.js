// Matematik · 10. sınıf dönüşümler (questions/matematik-10-donusum.js) için bağımsız çözümler:
// noktaları 2 × 2 dönüşüm matrisleri, yansıma formülleri ve öteleme vektörleriyle taşıyıp uzaklık ve alanı koordinattan ölçerek.
"use strict";
const S = {};
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const carp = (M, P) => [M[0][0] * P[0] + M[0][1] * P[1], M[1][0] * P[0] + M[1][1] * P[1]];
const don = (t) => { const r = (t * Math.PI) / 180; return [[Math.cos(r), -Math.sin(r)], [Math.sin(r), Math.cos(r)]]; };
const alan = (A, B, C) => Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2;
const yuv = (v) => Math.round(v * 1e9) / 1e9;
const UC = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]];
S["mat-10-yansima"] = (s) => {
  const k = s.kurgu || 1, A = [s.a, s.b];
  if (k === 1) return uz(A, carp([[1, 0], [0, -1]], A));
  if (k === 2) return yuv(uz(A, carp([[1, 0], [0, -1]], carp([[-1, 0], [0, 1]], A))));
  if (k === 3) { // x = c doğrusuna göre: doğruya dik iniş
    const H = [s.c, s.b]; return 2 * H[0] - A[0]; }
  if (k === 4) { const A2 = carp([[0, 1], [1, 0]], A); return yuv(alan([0, 0], A, A2)); }
  const A2 = [2 * s.m - s.a, 2 * s.n - s.b]; return A2[0] + A2[1];
};
S["mat-10-oteleme"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A2 = [s.a + s.p, s.b + s.q]; return A2[0] + A2[1]; }
  if (k === 2) { const v = [(s.a + s.p) - s.a, (s.b + s.q) - s.b]; return v[0] * v[1]; }
  if (k === 3) { const v = [s.p, s.q], C = [s.a + s.u, s.b + s.w]; return C[1] + v[1]; }
  if (k === 4) { const [P, Q] = UC[s.i - 1]; const A = [0, 0], B = [s.p1, s.q1], C = [s.k * P, s.k * Q]; return yuv(uz(A, C)); }
  let P = [s.a, s.b]; P = [P[0] + s.p, P[1]]; P = [P[0], P[1] + s.q]; P = [P[0] - s.r, P[1]]; return P[0];
};
S["mat-10-donme"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = [s.a, s.b]; return yuv(alan([0, 0], A, carp(don(90), A))); }
  if (k === 2) { const A = [s.a, s.b]; return yuv(uz(A, carp(don(180), A))); }
  if (k === 3) return yuv(carp(don(-90), [s.a, s.b])[0]);
  if (k === 4) { const M = [s.m, s.n], d = carp(don(180), [s.a - M[0], s.b - M[1]]); return yuv((M[0] + d[0]) * (M[1] + d[1])); }
  // düzgün çokgen köşelerini döndürüp ilk çakışmayı ara
  const K = Array.from({ length: s.n }, (_, i) => [Math.cos((2 * Math.PI * i) / s.n), Math.sin((2 * Math.PI * i) / s.n)]);
  for (let t = 1; t <= 360; t++) { const D = K.map((p) => carp(don(t), p)); if (D.every((p) => K.some((q) => uz(p, q) < 1e-9))) return t; }
  return NaN;
};
module.exports = S;
