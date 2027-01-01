// Matematik · 10. sınıf orta analitik geometri (questions/matematik-10-analitik-orta-iki.js) için bağımsız çözümler:
// doğruları iki noktadan kurup eksen kesimlerini ve kesişimleri tarayarak bulur, uzaklık ve alanları koordinatlardan
// doğrudan hesaplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const dogru = (P, Q) => { const m = (Q[1] - P[1]) / (Q[0] - P[0]); return (x) => P[1] + m * (x - P[0]); };
S["mat-10-dogru-kurma-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = [s.x1, s.m * s.x1 + s.b0], B = [s.x1 + s.d, s.m * (s.x1 + s.d) + s.b0]; return r(dogru(A, B)(0)); }
  if (k === 2) { const P = [s.t + s.g, s.m * s.t], f = dogru(P, [P[0] + 1, P[1] + s.m]); for (let i = -2000; i <= 2000; i++) { const x = i / 100; if (Math.abs(f(x)) < 1e-9) return r(x); } return NaN; }
  if (k === 3) { const P = [s.p, s.m * s.p + s.e], f = dogru(P, [P[0] + 1, P[1] + s.m]); return r(f(0)); }
  if (k === 4) { const m1 = s.m2 + s.dm, c2 = s.c1 + s.dm * s.x0; for (let i = -1000; i <= 1000; i++) { const x = i / 100; if (Math.abs(m1 * x + s.c1 - (s.m2 * x + c2)) < 1e-9) return r(x + m1 * x + s.c1); } return NaN; }
  const A = [1, s.y1], B = [3, s.y1 + 2 * s.m], Y = s.y1 + s.m * (s.k - 1); for (let kk = -50; kk <= 50; kk++) if (Math.abs(dogru(A, B)(kk) - Y) < 1e-9) return kk; return NaN;
};
S["mat-10-koordinat-olcu-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const ay = [3, 4, 5, 12, 6, 8][s.it - 1], dd = [5, 5, 13, 13, 10, 10][s.it - 1]; let best = -Infinity; for (let i = -10000; i <= 10000; i++) { const x = i / 100; if (Math.abs(Math.hypot(x - s.ax, ay) - dd) < 1e-9) best = Math.max(best, x); } return r(best); }
  if (k === 2) { const B = [s.bx, s.by], A = [s.bx + s.u1, s.by + s.v1], C = [s.bx + s.u2, s.by + s.v2], D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]; return D[0] + D[1]; }
  if (k === 3) { const P = [[0, 0], [s.x2, s.y2], [s.x3, s.y3]]; return r(Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % 3]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2); }
  if (k === 4) { const p = [3, 4][s.ip - 1], q = [4, 3][s.ip - 1], A = [s.ax, s.ay], M = [s.ax + s.t * p, s.ay + s.t * q], B = [2 * M[0] - A[0], 2 * M[1] - A[1]]; return r(Math.hypot(B[0] - A[0], B[1] - A[1])); }
  const A = [s.ax, s.ay], B = [s.ax + s.u, s.ay + s.w], L = Math.hypot(B[0] - A[0], B[1] - A[1]); return r(L * L);
};
module.exports = S;
