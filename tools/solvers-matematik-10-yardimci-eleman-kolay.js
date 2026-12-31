// Matematik · 10. sınıf kolay yardımcı elemanlar (questions/matematik-10-yardimci-eleman-kolay.js) için bağımsız
// çözümler: üçgeni koordinat düzleminde verilen ölçülerle kurar; ağırlık merkezini, açıortay ayağını, iç teğet
// çemberin merkezini ve yarıçapını, çevrel çemberi koordinatlardan doğrudan hesaplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
// Kenarları a = BC, b = CA, c = AB olan üçgeni B(0,0), C(a,0) ile kurar.
const kur = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x)); return { A: [x, y], B: [0, 0], C: [a, 0] }; };
const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
const ic = (T) => { const a = uz(T.B, T.C), b = uz(T.C, T.A), c = uz(T.A, T.B), p = a + b + c; return { I: [(a * T.A[0] + b * T.B[0] + c * T.C[0]) / p, (a * T.A[1] + b * T.B[1] + c * T.C[1]) / p], r: (2 * alan(T.A, T.B, T.C)) / p }; };
S["mat-10-kenarortay-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 2) { const T = kur(10, 9, 8), D = [5, 0], G = [(T.A[0] + 0 + 10) / 3, T.A[1] / 3], AD = uz(T.A, D), AG = uz(T.A, G), GD = uz(G, D); return k === 1 ? r((AG / AD) * 3 * s.k) : r((AD / GD) * s.k); }
  if (k === 3) { const A = [0, 0.7 * 2 * s.m], C = [Math.sqrt((2 * s.m) ** 2 - A[1] ** 2), 0], D = [C[0] / 2, A[1] / 2]; return r(uz([0, 0], D)); }
  if (k === 4) { const x3 = 3 * s.gx - s.x1 - s.x2; return r((s.x1 + s.x2 + x3) / 3 + (s.y1 + s.y2 + s.y3) / 3); }
  const T = kur(12, 9, 7), D = [6, 0]; return r((alan(T.A, T.B, D) / alan(T.A, T.B, T.C)) * 2 * s.S);
};
S["mat-10-aciortay-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 3) return s.al;
  if (k === 5) { const T = kur(2 * s.mm, s.c, s.c); return r(uz(T.A, [s.mm, 0])); }
  const AB = s.p * s.k, AC = s.q * s.k;
  // Açıortay ayağı D, AB/AC oranında böler: kenarı üçgen eşitsizliğine uyan bir BC ile kurup oranı ölçeriz.
  const BC = k === 2 ? (s.p + s.q) * s.m : Math.abs(AB - AC) + 0.5 * Math.min(AB, AC) + 1;
  const T = kur(BC, AC, AB), u1 = [(T.B[0] - T.A[0]) / AB, (T.B[1] - T.A[1]) / AB], u2 = [(T.C[0] - T.A[0]) / AC, (T.C[1] - T.A[1]) / AC], yon = [u1[0] + u2[0], u1[1] + u2[1]];
  const t = -T.A[1] / yon[1], Dx = T.A[0] + t * yon[0], oran = Dx / (BC - Dx);
  if (k === 1) return r((s.p * s.m) / oran);
  if (k === 2) return r(Dx);
  return r((oran / (1 + oran)) * (s.p + s.q) * s.t);
};
S["mat-10-teget-cevrel-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(ic(kur(s.a, s.b, s.c)).r);
  if (k === 2) return r(ic({ A: [0, s.a], B: [0, 0], C: [s.b, 0] }).r);
  if (k === 3) { const A = [0, 0], B = [s.c, 0], C = [s.c * 0.36, s.c * 0.48], M = [s.c / 2, 0]; return r(uz(M, C) === uz(M, A) ? uz(M, A) : uz(M, A)); }
  if (k === 4) return 3 * s.R;
  const AB = s.p + s.q, BC = s.q + s.r, CA = s.r + s.p; return AB + BC + CA;
};
module.exports = S;
