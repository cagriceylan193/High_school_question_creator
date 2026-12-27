// Matematik · 10. sınıf iki yönlü tablo, ağırlık merkezi ve analitik inceleme
// (questions/matematik-10-tablo-agirlik-bolen.js) için bağımsız çözümler: tabloyu hücre hücre kurup koşullu oranları
// sayarak; üçgeni koordinatlara yerleştirip kenarortayları, ağırlık merkezini ve alanları hesaplayarak; bölen noktayı
// doğru parçası üzerinde ilerleyerek ve uzaklığı koordinat farklarından bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-10-iki-yonlu-oran"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const h = { s9: s.T - s.a, s10: s.a }; return yuv((100 * h.s10) / (h.s9 + h.s10)); }
  if (kk === 2) return s.R1 - s.p;
  if (kk === 3) { const A = [s.a1, 20 - s.a1], B = [s.b1, 25 - s.b1]; return yuv(Math.abs((100 * A[0]) / (A[0] + A[1]) - (100 * B[0]) / (B[0] + B[1]))); }
  if (kk === 4) { const aks = [s.e2, s.h2]; return yuv((100 * aks[0]) / (aks[0] + aks[1])); }
  for (let n = 1; n <= 1000; n++) if (Math.abs(s.a / (s.a + s.b) - s.c / (s.c + n)) < 1e-12) return n;
  return NaN;
};
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (A, B, C) => Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2;
S["mat-10-agirlik-kenarortay"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const A = [0, 9], B = [-4, 0], C = [7, 0], D = [(B[0] + C[0]) / 2, 0], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; return yuv(s.a * (uz(A, D) / uz(A, G))); }
  if (kk === 2) { const G = [(s.x1 + s.x2 + s.x3) / 3, (s.y1 + s.y2 + s.y3) / 3]; return yuv(G[0] + G[1]); }
  if (kk === 3) { const C = [0, 0], A = [0, 9 * s.j], B = [12 * s.j, 0], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; return yuv(uz(C, G)); }
  if (kk === 4) { const A = [1, 7], B = [0, 0], C = [6, 0], k = s.S0 / alan(A, B, C), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], D = [3, 0]; return yuv(alan(G, B, D) * k); }
  { const A = [2, 8], B = [0, 0], C = [9, 0], E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; return yuv((s.g * uz(B, E)) / uz(G, E)); }
};
S["mat-10-bolen-nokta-egim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const A = [s.x1, s.y1], B = [s.x1 + (s.m + s.n) * s.u, s.y1 + (s.m + s.n) * s.w], t = s.m / (s.m + s.n); return yuv(A[0] + t * (B[0] - A[0]) + A[1] + t * (B[1] - A[1])); }
  if (kk === 2) { const a = (Math.atan2(s.sg * s.k, s.k) * 180) / Math.PI; return Math.round(a < 0 ? a + 180 : a); }
  if (kk === 3) { for (let k = -100; k <= 100; k++) if (s.m * s.a + k === s.b) return k; return NaN; }
  if (kk === 4) return yuv(Math.hypot(4 * s.k, 3 * s.k));
  return yuv((s.h / s.d) * 100);
};
module.exports = S;
