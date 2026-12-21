// Matematik · Geometri 6 (questions/matematik-geometri6.js) için bağımsız çözümler:
// üçgenler ve dörtgenler koordinatla kurulur; alanlar köşe koordinatlarından, uzunluklar Math.hypot ile ölçülür.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 400; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-6) return p / q; } return v; };
const alan = (...P) => { let t = 0; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; t += a[0] * b[1] - b[0] * a[1]; } return Math.abs(t) / 2; };
const ara = (P, Q, t) => [P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])];
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);

S["mat-tyt-alan-oran"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // BC = m + n, yükseklik ABD'nin alanı S1 olacak biçimde seçilir
    const B = [0, 0], C = [s.m + s.n, 0], D = [s.m, 0], h = (2 * s.S1) / s.m, A = [1.3, h]; return kesir(alan(A, D, C)); }
  if (k === 2) { const B = [0, 0], C = [s.m + s.n, 0], h = (2 * s.S) / (s.m + s.n), A = [0.7, h], D = [s.m, 0]; return kesir(alan(A, B, D)); }
  if (k === 3) { const B = [0, 0], C = [10, 0]; const h = (2 * s.S) / 10, A = [3, h]; const D = ara(A, B, s.p / (s.p + s.q)), E = ara(A, C, s.r / (s.r + s.s)); return kesir(alan(A, D, E)); }
  if (k === 4) { const A = [0, 0], B = [8, 0], h = s.S / 8, D = [3, h], C = [11, h], E = ara(D, C, 0.37); return kesir(alan(A, B, E)); }
  const B = [0, 0], C = [6, 0], h = (2 * s.S) / 6, A = [2, h], D = [3, 0], E = ara(A, D, 0.5); return kesir(alan(B, E, D));
};
S["mat-tyt-benzerlik-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // AB doğrultusunda AD = a, DB = b; DE ∥ BC ve |DE| = d olacak biçimde BC'nin uzunluğu ölçülür
    const A = [0, 0], u = [Math.cos(1), Math.sin(1)], w = [1, 0]; const D = [s.a * u[0], s.a * u[1]], B = [(s.a + s.b) * u[0], (s.a + s.b) * u[1]];
    const E = [D[0] + s.d * w[0], D[1] + s.d * w[1]]; const t = (s.a + s.b) / s.a; const C = [A[0] + t * (E[0] - A[0]), A[1] + t * (E[1] - A[1])]; return kesir(uz(B, C)); }
  if (k === 2) { // A = (0,0), B = (p,0); E köşegenlerin kesişimi; DC ∥ AB ve |DC| = q olacak biçimde C ve D kurulur
    const A = [0, 0], B = [s.p, 0], H = 3, oran = s.q / s.p; const E = [s.p / 2, H / (1 + oran)]; const C = ara(A, E, 1 + oran), D = ara(B, E, 1 + oran);
    return kesir((uz(E, C) / uz(A, E)) * s.m); }
  if (k === 3) { const A = [0, 0], B = [s.a + s.b, 0], C = [2, 7]; const D = [s.a, 0]; const E = ara(A, C, s.a / (s.a + s.b)); return kesir((uz(E, C) / uz(A, E)) * s.c); }
  if (k === 4) { const A = [0, 0], B = [9, 0], C = [3, 5]; const t = s.p / s.q, D = ara(A, B, t), E = ara(A, C, t); const c1 = uz(A, B) + uz(B, C) + uz(C, A), c2 = uz(A, D) + uz(D, E) + uz(E, A); return kesir((c2 / c1) * s.P); }
  const A = [0, 0], B = [6, 0], C = [2, 5], t = 1 / (1 + s.r), D = ara(A, B, t), E = ara(A, C, t); return kesir((alan(D, B, C, E) / alan(A, D, E)) * s.S1);
};
module.exports = S;
