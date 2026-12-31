// Matematik · 10. sınıf zor analitik (questions/matematik-10-analitik-zor-uc.js) için bağımsız çözümler: parametreyi
// tek tek dener ve doğruların katsayı oranlarını karşılaştırır; doğru ya da eksen üzerindeki noktaları tarayıp
// uzaklıkları ölçer; bölen noktayı vektörle kurar, alanları koordinatlardan hesaplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const es = (u, w) => Math.abs(u - w) < 1e-9;
const d2 = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2;
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const cakisik = (L1, L2) => { const k = L1[0] !== 0 ? L2[0] / L1[0] : L2[1] / L1[1]; return es(L2[0], k * L1[0]) && es(L2[1], k * L1[1]) && es(L2[2], k * L1[2]); };
const paralel = (L1, L2) => es(L1[0] * L2[1], L1[1] * L2[0]) && !cakisik(L1, L2);
S["mat-10-dogru-parametre-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const o = []; for (let m = -50; m <= 50; m++) if (cakisik([m - s.p, s.q, s.c], [s.k * (s.m0 - s.p), m + s.s, s.k * s.c])) o.push(m); return o.length === 1 ? o[0] : NaN; }
  if (k === 2) { const o = []; for (let m = 1; m <= 200; m++) if (paralel([s.a, m, s.c1], [m, s.b, s.c2])) o.push(m); return o.length === 1 ? o[0] : NaN; }
  if (k === 3) { for (let m = -20; m <= 20; m++) { if (m === s.k) continue; const x = (s.q - s.p) / (m - s.k), y = m * x + s.p; if (es(x, y)) return m; } return NaN; }
  if (k === 4) { const m = s.m + 0, n = s.n, o = []; for (let t = -50; t <= 50; t++) { const A = [0, n], B = [1, m + n], C = [t, t * t + s.c]; if (es((B[0] - A[0]) * (C[1] - A[1]), (B[1] - A[1]) * (C[0] - A[0]))) o.push(t); } return Math.max(...o); }
  for (let kk = 1; kk <= 100; kk++) if (es(s.a + s.b, kk)) return r((kk * kk) / 2); return NaN;
};
S["mat-10-esit-uzaklik-zor"] = (s) => {
  const k = s.kurgu || 1, A = [s.a1, s.a2], B = [s.b1, s.b2];
  if (k === 1) { for (let t = -200; t <= 200; t += 0.5) if (es(d2([t, t], A), d2([t, t], B))) return r(t); return NaN; }
  if (k === 2) { for (let t = -200; t <= 200; t += 0.5) if (es(d2([0, t], A), d2([0, t], B))) return r(t); return NaN; }
  if (k === 3) { for (let t = -200; t <= 200; t += 0.5) if (es(d2([t, s.h], A), d2([t, s.h], B))) return r(t); return NaN; }
  if (k === 4) { const O = [0, 0], A2 = [2 * s.a, 0], B2 = [0, 2 * s.b]; for (let x = 0; x <= 2 * s.a; x++) for (let y = 0; y <= 2 * s.b; y++) { const P = [x, y]; if (es(d2(P, O), d2(P, A2)) && es(d2(P, O), d2(P, B2))) return r(Math.sqrt(d2(P, O))); } return NaN; }
  const M = [(s.a1 + s.b1) / 2, (s.a2 + s.b2) / 2], dx = s.b1 - s.a1, dy = s.b2 - s.a2, Q = [M[0] + dy, M[1] - dx]; if (!es(d2(Q, A), d2(Q, B))) return NaN; return r((Q[1] - M[1]) / (Q[0] - M[0]));
};
S["mat-10-oranli-nokta-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = [s.a1, s.m * s.u], B = [s.b1, -s.n * s.u], t = A[1] / (A[1] - B[1]); return r(A[0] + t * (B[0] - A[0])); }
  if (k === 2) { const P = [s.a1 + (s.b1 - s.a1) / 3, s.a2 + (s.b2 - s.a2) / 3], Q = [(P[0] + s.c1) / 2, (P[1] + s.c2) / 2]; return r(Q[0] + Q[1]); }
  if (k === 3) { const A = [s.a1, s.a1 + s.ga], B = [s.b2 + s.gb, s.b2], fA = A[1] - A[0], fB = B[1] - B[0], t = fA / (fA - fB), P = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; return r(Math.sqrt(d2(A, P)) / Math.sqrt(d2(P, B))); }
  if (k === 4) { const A = [s.a1, s.a2], B = [s.a1 + 3 * s.L, s.a2 + 4 * s.L], AB = Math.sqrt(d2(A, B)), t = (5 * s.e) / AB; return r(A[0] + t * (B[0] - A[0]) + A[1] + t * (B[1] - A[1])); }
  const O = [0, 0], A = [s.a1, s.a2], B = [s.b1, s.b2]; for (let i = 1; i < 1200; i++) { const t = i / 1200, P = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; if (es(alan([O, A, P]), s.m * alan([O, P, B]))) return r(P[0] + P[1]); } return NaN;
};
module.exports = S;
