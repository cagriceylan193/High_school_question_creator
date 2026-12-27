// Matematik 10 · doğru yargıları, uzaklık-simetri ve bölen nokta (questions/matematik-10-analitik-yargi.js) için bağımsız çözümler:
// eğim ve kesişimler iki noktadan, uzaklıklar doğru üzerinde üçlü aramayla, bölen noktalar tarama ile bulunur.
"use strict";
const S = {};
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const ara = (A, B, t) => [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
const esit = (a, b) => Math.abs(a - b) < 1e-6;
// dışbükey fonksiyonun en küçüğü
const enaz = (g, lo, hi) => { for (let i = 0; i < 300; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (g(a) < g(b)) hi = b; else lo = a; } return (lo + hi) / 2; };
const dogruUz = (P, A, B) => { const t = enaz((t) => uz(P, ara(A, B, t)), -100, 100); return uz(P, ara(A, B, t)); };
const egim = (A, B) => (B[1] - A[1]) / (B[0] - A[0]);
const yKes = (A, B) => ara(A, B, -A[0] / (B[0] - A[0]))[1];
const sec = (c, p, q) => (c === 1 ? p : q);

S["mat-10-dogru-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [s.ax, s.ay], B = [s.ax + s.t, s.ay + s.m * s.t], P = [s.px, s.py], m = egim(A, B);
    const Q = [P[0] + 1, P[1] + m], cross = (B[0] - A[0]) * (P[1] - A[1]) - (B[1] - A[1]) * (P[0] - A[0]);
    return [esit((2 * s.s1 - 1) * s.m, m), esit(yKes(P, Q), s.py - (2 * s.s2 - 1) * s.m * s.px), sec(s.s3, cross > 0, cross < 0)];
  }
  if (k === 2) {
    const yol = (x) => (s.h / s.L) * x, yuzde = (yol(s.L) / (100 * s.L)) * 100;
    let L2 = 0; while (yol(L2) < ((s.L + s.j) * s.h) / s.L - 1e-9) L2 += 0.5;
    return [sec(s.s1, yuzde < 8, yuzde > 8), esit(yol(s.k), ((s.k + 1 - s.s2) * s.h) / s.L), esit(L2, s.L + (2 - s.s3) * s.j)];
  }
  if (k === 3) {
    const a = (t) => s.a1 + s.b1 * t, b = (t) => s.a2 + s.b2 * t;
    return [sec(s.s1, a(1) - a(0) > b(1) - b(0), a(1) - a(0) < b(1) - b(0)), a(s.T + 2 - 2 * s.s2) === b(s.T + 2 - 2 * s.s2), sec(s.s3, a(s.T + s.u) < b(s.T + s.u), a(s.T + s.u) > b(s.T + s.u))];
  }
  if (k === 4) {
    const A = [s.ax, s.ay], B = [s.ax + s.k, s.ay + s.m * s.k], C = [s.cx, s.cy];
    const dik = esit(uz(B, C) ** 2, uz(A, B) ** 2 + uz(A, C) ** 2);
    return [esit(egim(A, B), (2 * s.s1 - 1) * s.m), sec(s.s2, dik, !dik), esit(yKes(A, B), s.ay - (2 * s.s3 - 1) * s.m * s.ax)];
  }
  const d0 = [0, s.c], d1 = [2, s.c + s.m2];
  const mi = [s.m2 / 2, -2 / s.m2, -s.m2 / 2][s.g], e0 = [s.r, 0], e1 = [s.r + 2, 2 * mi];
  const u = [d1[0] - d0[0], d1[1] - d0[1]], w = [e1[0] - e0[0], e1[1] - e0[1]];
  const par = esit(u[0] * w[1] - u[1] * w[0], 0), dk = esit(u[0] * w[0] + u[1] * w[1], 0);
  return [esit(egim(d0, d1), ((2 * s.s1 - 1) * s.m2) / 2), sec(s.s2, par, dk), esit(yKes(e0, e1), (1 - 2 * s.s3) * s.me * s.r)];
} };

S["mat-10-uzaklik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const d = [[0, s.cc / 4], [s.cc / 3, 0]];
    return yuv(100 * (dogruUz([s.px, s.py], ...d) + dogruUz([s.qx, s.qy], ...d)));
  }
  if (k === 2) {
    // ayna üzerindeki yansıma noktası yolu en kısa yapar
    const yol = (x) => uz([s.ax, s.ay], [x, s.k - x]) + uz([x, s.k - x], [s.bx, s.by]);
    return yuv(yol(enaz(yol, -50, 50)));
  }
  if (k === 3) {
    const c2 = (2 * s.c1 + 10 * s.n) / 2;
    return yuv(dogruUz([0, s.c1 / 4], [0, c2 / 4], [c2 / 3, 0]) * 10 * s.f);
  }
  if (k === 4) return yuv(dogruUz([s.cx, s.cy], [s.ax, s.ay], [s.ax + 3 * s.t, s.ay + 4 * s.t]));
  const A = [s.p - s.u, s.s], B = [s.p + s.s, s.u];
  let lo = -100, hi = 100;
  const fark = (t) => uz([t, 0], A) - uz([t, 0], B);
  const isaret = Math.sign(fark(lo));
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(fark(m)) === isaret) lo = m; else hi = m; }
  return yuv(100 * uz([lo, 0], A));
};

S["mat-10-bolen-nokta-uygulama"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [s.ax, s.ay], B = [s.ax + (s.m + s.n) * s.dx, s.ay + (s.m + s.n) * s.dy];
    const t = enaz((t) => Math.abs(uz(A, ara(A, B, t)) * s.n - uz(ara(A, B, t), B) * s.m), 0, 1), P = ara(A, B, t);
    return yuv(P[0] + P[1]);
  }
  const tara = (kosul) => { for (let x = -30; x <= 60; x++) for (let y = -30; y <= 60; y++) if (kosul([x, y])) return x + y; return NaN; };
  if (k === 2) return tara((D) => esit(D[0] + s.bx, 2 * s.mx) && esit(D[1] + s.by, 2 * s.my));
  if (k === 3) {
    const D = [s.dx, s.dy], E = [s.ex, s.ey], F = [s.fx, s.fy];
    const V = [[E, F, D], [F, D, E], [D, E, F]].map(([p, q, r]) => [p[0] + q[0] - r[0], p[1] + q[1] - r[1]]);
    return yuv((V[0][0] + V[1][0] + V[2][0] + V[0][1] + V[1][1] + V[2][1]) / 3);
  }
  if (k === 4) { const A = [s.ax, s.ay], M = [s.mx, s.my]; return tara((B) => esit(uz(B, M), uz(A, M)) && esit(uz(A, B), 2 * uz(A, M))); }
  const A = [s.ax, s.ay], B = [s.ax + s.dx, s.ay + s.dy];
  return tara((C) => esit(uz(A, C), s.t * uz(A, B)) && esit(uz(A, B) + uz(B, C), uz(A, C)));
};

module.exports = S;
