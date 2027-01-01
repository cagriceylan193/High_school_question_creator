// Matematik · questions/matematik-10-ucgen-merkez.js için bağımsız çözümler: üçgenler koordinat düzlemine yerleştirilir;
// ağırlık merkezi köşelerin ortalaması, iç teğet merkezi ve değme noktaları dik izdüşümle, çevrel merkez eşit uzaklık
// denklemlerinden bulunur; açılar vektörlerden hesaplanır, bilinmeyenler taramayla çözülür.
"use strict";
const S = {};
const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
const uz = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
const orta = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const ag = (A, B, C) => [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
const aci = (V, A, B) => { const u = [A[0] - V[0], A[1] - V[1]], w = [B[0] - V[0], B[1] - V[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; };
const tara = (g) => { for (let x = -200; x <= 200; x += 0.5) if (Math.abs(g(x)) < 1e-9) return x; return NaN; };
// kenarları a = BC, b = CA, c = AB olan üçgen: B = (0,0), C = (a,0)
const kur = (a, b, c) => { const x = (c * c - b * b + a * a) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };
const icm = (A, B, C) => { const a = uz(B, C), b = uz(A, C), c = uz(A, B), p = a + b + c; return [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p]; };
const ayak = (P, A, B) => { const dx = B[0] - A[0], dy = B[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy); return [A[0] + t * dx, A[1] + t * dy]; };

S["mat-10-agirlik-alan-kolay"] = (s) => {
  const A = [2, 7], B = [0, 0], C = [9, 0], G = ag(A, B, C), T = alan(A, B, C);
  if (s.kurgu === 1) return (alan(G, B, C) / T) * 3 * s.k;
  if (s.kurgu === 2) return (alan(A, orta(A, B), G) / T) * 6 * s.k;
  if (s.kurgu === 3) { const D = orta(B, C), E = orta(C, A); return (uz(A, G) / uz(A, D)) * 3 * s.p + (uz(B, G) / uz(B, E)) * 3 * s.q; }
  if (s.kurgu === 4) { const x = tara((x) => 3 * x - s.p - 2 * (x + s.q)); return 3 * (x + s.q); }
  return (G[1] / A[1]) * 3 * s.k;
};
S["mat-10-teget-parca-kolay"] = (s) => {
  if (s.kurgu === 1) { const { A, B, C } = kur(s.a, s.b, s.c), I = icm(A, B, C); return uz(A, ayak(I, A, B)); }
  if (s.kurgu === 2) { const a = s.p + s.z, b = s.z + s.x, c = s.x + s.p; return a + b + c; }
  if (s.kurgu === 3) { // c − b = BD − CD (teğet parçaları); b seçilir, c = b + 2t − a
    const a = s.a, b = s.b, c = b + 2 * s.t - a, { A, B, C } = kur(a, b, c), I = icm(A, B, C); return uz(C, ayak(I, C, A));
  }
  if (s.kurgu === 4) { const x = tara((x) => 2 * x - s.p - (x + s.q)); return 2 * x - s.p; }
  const a = s.a, B = (180 - a) / 2 + 10, C = 180 - a - B, bb = Math.sin((B * Math.PI) / 180), cc = Math.sin((C * Math.PI) / 180), aa = Math.sin((a * Math.PI) / 180);
  const { A, B: PB, C: PC } = kur(aa, bb, cc), I = icm(A, PB, PC); return aci(I, PB, PC);
};
S["mat-10-cevrel-merkez-kolay"] = (s) => {
  if (s.kurgu === 1 || s.kurgu === 2) { // O = (0,0), R = 1; B, C merkezden 2a aralıklı; A büyük yay üzerinde
    const r = (d) => (d * Math.PI) / 180, O = [0, 0], B = [Math.cos(r(270 - s.a)), Math.sin(r(270 - s.a))], C = [Math.cos(r(270 + s.a)), Math.sin(r(270 + s.a))], A = [Math.cos(r(100)), Math.sin(r(100))];
    const tepe = aci(A, B, C); if (Math.abs(tepe - s.a) > 1e-6) return NaN;
    return s.kurgu === 1 ? aci(O, B, C) : aci(B, O, C);
  }
  if (s.kurgu === 3) { const x = tara((x) => x + s.p - (2 * x - s.q)); return x + s.p; }
  if (s.kurgu === 4) { const AB = 2 * 5 * s.k; return Math.sqrt(AB * AB - 36 * s.k * s.k); }
  const a = 2 * Math.sqrt(3) * s.k, B = [0, 0], C = [a, 0], A = [a / 2, 3 * s.k], G = ag(A, B, C); return uz(G, A);
};
S["mat-10-ucgen-merkez-zor"] = (s) => {
  if (s.kurgu === 1) { const A = [2, 9], B = [0, 0], C = [10, 0], G = ag(A, B, C), t = (A[1] - G[1]) / A[1], K = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])], L = [A[0] + t * (C[0] - A[0]), A[1] + t * (C[1] - A[1])], k = (9 * s.k) / alan(A, B, C); return (alan(K, B, C) + alan(K, C, L)) * k; }
  if (s.kurgu === 2) { const { A, B, C } = kur(s.a, 3 * s.c, s.c), I = icm(A, B, C); // açıortay ayağı: A'dan I'ya giden doğrunun BC ile kesişimi
    const t = A[1] / (A[1] - I[1]), D = [A[0] + t * (I[0] - A[0]), 0], E = orta(B, C); return uz(D, E); }
  if (s.kurgu === 3) { const C = [0, 0], A = [0, 9 * s.k], B = [12 * s.k, 0]; return uz(C, ag(A, B, C)); }
  if (s.kurgu === 4) { const a = [6, 5, 8, 9, 20, 7][s.i - 1], b = [8, 12, 15, 12, 21, 24][s.i - 1], C = [0, 0], A = [0, a], B = [b, 0], I = icm(A, B, C), O = orta(A, B); return uz(O, A) + I[1]; }
  const r = (d) => (d * Math.PI) / 180, A2 = 2 * s.w - 180, O = [0, 0], B = [Math.cos(r(270 - A2)), Math.sin(r(270 - A2))], C = [Math.cos(r(270 + A2)), Math.sin(r(270 + A2))], A = [0, 1], I = icm(A, B, C);
  if (Math.abs(aci(I, B, C) - s.w) > 1e-6) return NaN; return aci(O, B, C);
};
module.exports = S;
