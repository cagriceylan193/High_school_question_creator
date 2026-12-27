// Matematik · questions/matematik-10-geometri-analitik-dort.js için bağımsız çözümler: şekiller koordinat düzleminde
// kurulur, noktalar kesiştirme ve ikiye bölme ile bulunur, uzunluk ve alanlar ölçülür.
"use strict";
const S = {};
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const orta = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
// AB ve CD doğrularının kesişimi
const kes = (A, B, C, D) => { const d1 = [B[0] - A[0], B[1] - A[1]], d2 = [D[0] - C[0], D[1] - C[1]], t = ((C[0] - A[0]) * d2[1] - (C[1] - A[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0]); return [A[0] + t * d1[0], A[1] + t * d1[1]]; };
const ayak = (P, A, B) => { const d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [A[0] + t * d[0], A[1] + t * d[1]]; };
const ucgen = (a, b, c) => { const x = (c * c + a * a - b * b) / (2 * a); return [[x, Math.sqrt(c * c - x * x)], [0, 0], [a, 0]]; };
const ikiye = (g, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } return (a + b) / 2; };

const ispat = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [0, 0], B = [0, s.b], C = [s.c, 0], M = orta(B, C), G = kes(A, M, B, orta(A, C));
    return [() => yuv(uz(A, M)), () => uz(A, G), () => yuv(alan(G, B, C)), () => uz(G, M)];
  }
  if (k === 2) {
    const [A, B, C] = ucgen(s.a, s.b, s.c), u1 = [(B[0] - A[0]) / s.c, (B[1] - A[1]) / s.c], u2 = [(C[0] - A[0]) / s.b, (C[1] - A[1]) / s.b];
    const D = kes(A, [A[0] + u1[0] + u2[0], A[1] + u1[1] + u2[1]], B, C);
    return [() => uz(B, D), () => uz(D, C), () => yuv(alan(A, B, D)), () => uz(A, ayak(A, B, C))];
  }
  if (k === 3) {
    // A: BC çaplı çemberde, H'nin altındaki nokta
    const B = [0, 0], C = [s.p + s.q, 0], H = [s.p, 0], r = (s.p + s.q) / 2;
    const y = ikiye((h) => (s.p - r) ** 2 + h * h - r * r, 0, r + 1), A = [s.p, -y];
    return [() => yuv(uz(A, H)), () => yuv(uz(A, B)), () => yuv(uz(A, C)), () => yuv(alan(A, B, C))];
  }
  if (k === 4) {
    const A = [0, 0], C = [s.a, s.b], D = [0, s.b], F = ayak([s.a, 0], A, C), Bp = [2 * F[0] - s.a, 2 * F[1]], E = kes(A, Bp, D, C);
    return [() => yuv(uz(E, C)), () => yuv(uz(D, E)), () => yuv(alan(A, E, C)), () => yuv(alan(A, E, D) + alan(A, E, C) + alan(E, Bp, C))];
  }
  const [A, B, C] = ucgen(s.BC, 1.4 * s.u, 1.7 * s.u), D = orta(A, B), E = orta(A, C), K = kes(A, orta(B, C), D, E), olc = s.S / alan(A, B, C);
  return [() => yuv(uz(D, E)), () => yuv(alan(A, D, E) * olc), () => yuv(alan(D, B, C, E) * olc), () => yuv(uz(D, K))];
};
S["yazili-mat-10-geometri-ispat"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => ispat(s)[i]()])) };

S["mat-10-analitik-kolay-dort"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [s.x0, s.y0], B = [s.x0 + s.q, s.y0 + s.p], F = ayak([A[0] + 1, A[1]], A, B), P = [A[0] + 1, A[1]];
    return (P[1] - F[1]) / (P[0] - F[0]);
  }
  if (k === 2) { const A = [s.ax, s.ay], B = [s.bx, s.by]; for (let x = 0; x <= 30; x++) for (let y = 0; y <= 30; y++) if (Math.abs(uz([x, y], A) - uz([x, y], B)) < 1e-9 && Math.abs(uz([x, y], A) - uz(A, B) / 2) < 1e-9) return x + y; }
  if (k === 3) return yuv(100 * uz([s.ax, s.ay], [s.bx, s.by]));
  if (k === 4) return yuv(kes([0, s.n], [s.u, s.yu], [s.t, 0], [s.t, 1])[1]);
  const A = [0, s.n], B = [1, s.n + s.m];
  return yuv(kes([s.r, s.s], [s.r + B[0] - A[0], s.s + B[1] - A[1]], [0, 0], [0, 1])[1]);
};

S["mat-10-analitik-orta-dort"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const P = kes([0, s.n1], [2, s.n1 + 2 * s.m1], [0, s.n2], [2, s.n2 - 2 * s.m2]); return yuv(P[0] + P[1]); }
  if (k === 2) {
    const A = [0, s.c / 3], B = [s.c / 4, 0], P = [s.px, s.py];
    return yuv(uz(P, ayak(P, A, B)) * s.fy);
  }
  if (k === 3) { const O = [0, 0], U = [s.W, 0], T = kes(O, [1, s.m], [0, s.n * s.W], [1, s.n * s.W - s.n]); return yuv(alan(O, T, U)); }
  if (k === 4) { const A = [s.ax, s.ay], F = ayak(A, [0, s.c / 2], [s.c, 0]); return yuv(2 * F[0] - A[0] + 2 * F[1] - A[1]); }
  const A = [s.ax, s.ay], B = [s.bx, s.by], t = ikiye((u) => uz(A, [A[0] + u * (B[0] - A[0]), A[1] + u * (B[1] - A[1])]) * s.n - uz(B, [A[0] + u * (B[0] - A[0]), A[1] + u * (B[1] - A[1])]) * s.m, 0, 1);
  return yuv(uz([A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])], [s.cx, s.cy]));
};
module.exports = S;
