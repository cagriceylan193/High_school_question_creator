// Matematik · 9. sınıf zor geometri (questions/matematik-9-geometri-zor-dort.js) için bağımsız çözümler: üçgenleri
// tam sayı kenarlarla tek tek dener (açı koşullarını kosinüs teoremiyle sınar), benzer şekilleri koordinatlarla
// kurup uzunluk ve alanları ölçer, dönüşümleri noktalara uygular.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const ucgenMi = (a, b, c) => a + b > c && a + c > b && b + c > a;
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const aci = (a, b, c) => Math.acos((b * b + c * c - a * a) / (2 * b * c)); // a karşısındaki açı
S["mat-9-ucgen-kenar-sayma-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const c = s.m + s.g; let n = 0; for (let x = 1; x < 200; x++) if (ucgenMi(x + s.m, 2 * x, c)) n++; return n; }
  if (k === 2) { let n = 0; for (let b = 1; b < 100; b++) { if (!ucgenMi(s.a, b, s.c)) continue; const A = aci(s.a, b, s.c), B = aci(b, s.a, s.c), C = aci(s.c, s.a, b); if (A > B && B > C) n++; } return n; }
  if (k === 3) { const b = s.a + s.g; let n = 0; for (let x = 1; x < 100; x++) { if (!ucgenMi(s.a, b, x)) continue; const L = [s.a, b, x].sort((u, w) => u - w); if (L[2] * L[2] < L[0] * L[0] + L[1] * L[1]) n++; } return n; }
  if (k === 4) { const P = [13, 15, 17, 19, 21, 23, 25, 27, 29][s.iP - 1]; let n = 0; for (let a = 1; a < P; a++) for (let b = a + 1; b < P; b++) { const c = P - a - b; if (c > b && ucgenMi(a, b, c)) n++; } return n; }
  const p = [1, 2, 1, 3, 2, 1, 2, 3, 4, 1][s.ir - 1], q = [2, 3, 3, 4, 3, 4, 5, 5, 5, 2][s.ir - 1], R = [3, 4, 5, 5, 7, 5, 8, 7, 6, 6][s.ir - 1], t = 180 / (p + q + R), A = [p * t, q * t, R * t].map((d) => (d * Math.PI) / 180), kenar = A.map((u) => Math.sin(u)), i = kenar.indexOf(Math.min(...kenar)); return r((A[i] * 180) / Math.PI);
};
S["mat-9-benzerlik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const p = s.u * s.u, kk = s.w * s.w; let h = 0; for (let y = 0.0001; y < 100; y += 0.0001) { if ((p * p + y * y) + (kk * kk + y * y) >= (p + kk) * (p + kk)) { h = y; break; } } return r(Math.round(((p + kk) * h) / 2 * 1000) / 1000); }
  if (k === 2) { const T = (s.a + s.b) * s.s, A = [0, 0], C = [0, s.a + s.b], D = [10, 0], F = [17, 100]; const t = s.a / (s.a + s.b), E = [D[0] + (F[0] - D[0]) * t, D[1] + (F[1] - D[1]) * t]; return r((T * Math.hypot(E[0] - D[0], E[1] - D[1])) / Math.hypot(F[0] - D[0], F[1] - D[1]) + 0 * A[0] + 0 * C[0]); }
  if (k === 3) { const A = [0, 0], B = [-1, -2], C = [3, -2], t = s.m / (s.m + s.n), D = [B[0] * t, B[1] * t], E = [C[0] * t, C[1] * t], sc = (s.s * s.m * s.m) / alan([A, D, E]); return r(sc * alan([D, B, C, E])); }
  if (k === 4) { const a = [15, 30, 45, 60, 65, 75][s.it - 1], b = [20, 40, 60, 80, 156, 100][s.it - 1], A = [0, 0], B = [a, 0], C = [0, b], t = ((0 - B[0]) * (C[0] - B[0]) + (0 - B[1]) * (C[1] - B[1])) / ((C[0] - B[0]) ** 2 + (C[1] - B[1]) ** 2), H = [B[0] + (C[0] - B[0]) * t, B[1] + (C[1] - B[1]) * t]; return r(Math.hypot(H[0] - A[0], H[1] - A[1])); }
  const AC = s.k * (s.p + s.q), w = Math.sqrt(AC * AC - s.q * s.q), A = [0, 0], C = [s.q, w], D = [0, w], E = [s.p, 0], den = (C[0] - A[0]) * (E[1] - D[1]) - (C[1] - A[1]) * (E[0] - D[0]), t = ((D[0] - A[0]) * (E[1] - D[1]) - (D[1] - A[1]) * (E[0] - D[0])) / den; return r(t * AC);
};
S["mat-9-donusum-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const b = s.a + s.g, x1 = 2 * s.a - s.p; return 2 * b - x1; }
  if (k === 2) { const P = [s.a + s.u, s.b + s.v], t = Math.PI / 2, dx = P[0] - s.a, dy = P[1] - s.b, Q = [s.a + dx * Math.cos(t) - dy * Math.sin(t), s.b + dx * Math.sin(t) + dy * Math.cos(t)]; return r(Q[0] + Q[1]); }
  if (k === 3) { const d = [8, 12, 6, 15, 12, 24, 9][s.it - 1], sm = [6, 5, 8, 8, 9, 7, 12][s.it - 1], B = [d, sm - s.a]; let best = Infinity; for (let x = 0; x <= d; x += 0.001) best = Math.min(best, Math.hypot(x, s.a) + Math.hypot(B[0] - x, B[1])); return Math.round(best * 100) / 100; }
  if (k === 4) { const A = [s.p, s.q], A2 = [-s.q, s.p]; return r(alan([[0, 0], A, A2])); }
  const n = [3, 4, 5, 6, 8, 9, 10, 12][s.iN - 1], P = Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]);
  for (let d = 1; d <= 360; d++) { const t = (d * Math.PI) / 180; if (P.every(([x, y]) => P.some(([u, w]) => Math.abs(x * Math.cos(t) - y * Math.sin(t) - u) < 1e-9 && Math.abs(x * Math.sin(t) + y * Math.cos(t) - w) < 1e-9))) return d; }
  return NaN;
};
module.exports = S;
