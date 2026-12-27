// Matematik · 10. sınıf yükseklikler, dış teğet çember ve ters orantı modelleri
// (questions/matematik-10-yukseklik-disteget-ters.js) için bağımsız çözümler: üçgeni kenarlarından koordinatla kurup
// yüksekliği noktanın doğruya uzaklığı olarak, dış teğet çemberin merkezini açıortay kesişiminden bulup yarıçap ve teğet
// uzunluklarını ölçerek, ters orantıyı çarpımı sabit tutarak hesaplar.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kur = (a, b, c) => { const Ax = (a * a + c * c - b * b) / (2 * a); return { A: [Ax, Math.sqrt(c * c - Ax * Ax)], B: [0, 0], C: [a, 0] }; };
const dogruUz = (P, Q, R) => { const d = [R[0] - Q[0], R[1] - Q[1]]; return Math.abs(d[0] * (P[1] - Q[1]) - d[1] * (P[0] - Q[0])) / Math.hypot(...d); };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
// A'nın karşısındaki dış teğet çember merkezi: B ve C'deki dış açıortayların kesişimi
const disMerkez = (T) => {
  const birim = (v) => { const n = Math.hypot(...v); return [v[0] / n, v[1] / n]; };
  const dis = (P, Q, R) => { const u = birim([Q[0] - P[0], Q[1] - P[1]]), w = birim([R[0] - P[0], R[1] - P[1]]); return [-(u[0] + w[0]), -(u[1] + w[1])]; };
  // B'deki dış açıortay: BA ve BC birim vektörlerinin farkı yönünde
  const yon = (P, Q, R) => { const u = birim([Q[0] - P[0], Q[1] - P[1]]), w = birim([R[0] - P[0], R[1] - P[1]]); return [u[0] - w[0], u[1] - w[1]]; };
  const d1 = yon(T.B, T.A, T.C), d2 = yon(T.C, T.A, T.B);
  const det = d1[0] * -d2[1] - d1[1] * -d2[0], rx = T.C[0] - T.B[0], ry = T.C[1] - T.B[1];
  const t = (rx * -d2[1] - ry * -d2[0]) / det; void dis;
  return [T.B[0] + t * d1[0], T.B[1] + t * d1[1]];
};
S["mat-10-yukseklik-iliski"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const alan = (s.a * s.ha) / 2; return yuv((2 * alan) / s.b); }
  if (kk === 2) return yuv((2 * s.A) / s.t);
  if (kk === 3) { const T = kur(25 * s.m, 15 * s.m, 20 * s.m); return yuv(dogruUz(T.A, T.B, T.C)); }
  if (kk === 4) { const T = kur(35 * s.m, 75 * s.m, 100 * s.m); return yuv(dogruUz(T.B, T.C, T.A)); }
  const T = kur(30 * s.m, 25 * s.m, 25 * s.m); return yuv(dogruUz(T.B, T.A, T.C));
};
S["mat-10-dis-teget-cember"] = (s) => {
  const kk = s.kurgu || 1;
  const r = (a, b, c) => { const T = kur(a, b, c), I = disMerkez(T); return yuv(dogruUz(I, T.B, T.C)); };
  if (kk === 1) return r(5 * s.k, 3 * s.k, 4 * s.k);
  if (kk === 2) return r(s.L * s.k, (7 - s.L) * s.k, 5 * s.k);
  if (kk === 3) return r(s.s * s.k, (29 - s.s) * s.k, 13 * s.k);
  if (kk === 4) { const T = kur(s.a, s.b, s.c), I = disMerkez(T); const d = uz(T.A, I), rr = dogruUz(I, T.B, T.C); return yuv(Math.sqrt(d * d - rr * rr)); }
  const a = 13 * s.k, b = 5 * s.k, c = 12 * s.k, T = kur(a, b, c), I = disMerkez(T), R = dogruUz(I, T.B, T.C);
  const u = (a + b + c) / 2, ic = [(a * T.A[0] + b * T.B[0] + c * T.C[0]) / (2 * u), (a * T.A[1] + b * T.B[1] + c * T.C[1]) / (2 * u)];
  return yuv(R - dogruUz(ic, T.B, T.C));
};
S["mat-10-ters-oranti-model"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const k = s.m * (s.W / s.m); return yuv(k / s.n); }
  if (kk === 2) return yuv((s.v1 * s.t1) / s.v2);
  if (kk === 3) return yuv((s.P1 * s.V1) / s.V2);
  if (kk === 4) return yuv(s.A / s.L2);
  return yuv((s.p * s.q) / s.c);
};
module.exports = S;
