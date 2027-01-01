// Matematik · questions/matematik-11-cokgen-oran.js için bağımsız çözümler: şekiller koordinatla kurulur, alanlar bağcık formülüyle ölçülür, bilinmeyenler taranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const ara = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const uzunluk = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const kesisim = (a, b, c, d) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], det = r[0] * s[1] - r[1] * s[0]; return ara(a, b, ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / det); };
// artan g için g(x) = h köküne ikiye bölme
const kok = (g, h, lo, hi) => { let a = lo, b = hi; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(m) < h) a = m; else b = m; } return (a + b) / 2; };
// kenarı n olan düzgün altıgen: A, B, …, F
const altigen = (n) => [240, 300, 0, 60, 120, 180].map((d) => [n * Math.cos((d * Math.PI) / 180), n * Math.sin((d * Math.PI) / 180)]);
S["mat-11-cokgen-oran-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], C = [s.m + s.n, 0], O = [s.m, 0], B = [O[0] + 1, -3], D = [O[0] - 1, 3], k = ((s.m + s.n) * s.t) / alan(A, B, C, D); return yuv(alan(A, B, D) * k, 5); }
  if (s.kurgu === 2) { const kenar = Math.sqrt(s.s), gercek = (kenar * s.N) / 100; return yuv(gercek * gercek, 5); }
  if (s.kurgu === 3) { const P = [[0, 0], [5, 0], [6, 3], [2.5, 5], [0, 3.2]], cevre = P.reduce((t, p, i) => t + uzunluk(p, P[(i + 1) % 5]), 0), kucuk = P.map((p) => [(p[0] * s.m * s.t) / cevre, (p[1] * s.m * s.t) / cevre]); const k = kok((k) => alan(...kucuk.map((p) => [p[0] * k, p[1] * k])), alan(...kucuk) * (s.n * s.n) / (s.m * s.m), 0, 100); return yuv(s.m * s.t * k, 5); }
  if (s.kurgu === 4) { const [A, B, , D, , F] = altigen(s.d / 2), K = kesisim(A, D, B, F); return yuv(uzunluk(K, D), 5); }
  { const l = [s.a, s.b, s.c, s.d, s.e], pay = kok((p) => l.reduce((t, x) => t + x * p, 0), (5 - 2) * 180, 0, 540); return yuv(Math.max(...l.map((x) => x * pay)), 5); }
};
S["mat-11-cokgen-oran-orta"] = (s) => {
  if (s.kurgu === 1) { const L = (s.m + s.n) * s.k, A = [0, 0], B = [10, 0], C = [10 + L * 0.6, L * 0.8], D = [L * 0.6, L * 0.8]; return yuv(kok((x) => { const E = ara(B, C, x / L); return alan(A, B, E) / alan(A, E, C, D); }, s.m / s.n, 0, L), 5); }
  if (s.kurgu === 2) { const P = [[0, 1.5], [2, 0], [5, 0], [6.5, 2], [5, 4], [1.5, 4]], a0 = alan(...P), olc = (k) => alan(...P.map((p) => [p[0] * k, p[1] * k])); const k = kok((k) => olc((k * s.n) / s.m) - olc(k), (s.n * s.n - s.m * s.m) * s.t, 0, 100); return yuv(a0 * k * k, 4); }
  if (s.kurgu === 3) { const [A, B, C, D, E, F] = altigen(1), P = kesisim(A, C, B, D); return yuv((s.s * alan(A, B, C, D, E, F)) / alan(A, B, P), 5); }
  if (s.kurgu === 4) { const T = (s.m + s.n) * s.t, h = (ab) => { const A = [0, 0], B = [ab, 0], u = [Math.cos(1.2), Math.sin(1.2)], D = [u[0] * (T - ab), u[1] * (T - ab)], C = [D[0] + ab, D[1]]; const S0 = alan(A, B, C, D); return (S0 / uzunluk(A, B)) / (S0 / uzunluk(B, C)); }; return yuv(kok((ab) => -h(ab), -s.m / s.n, 1e-6, T - 1e-6), 5); }
  { const k = Math.sqrt(s.s), gercek = (k * s.a) / 100; return yuv(((gercek * 100) / s.b) ** 2, 5); }
};
S["mat-11-cokgen-oran-zor"] = (s) => {
  if (s.kurgu === 1) { const H = (2 * ((s.a + s.c) * (s.m + s.n) * s.w) / 2) / (s.a + s.c), A = [0, 0], B = [s.a, 0], D = [1, H], C = [1 + s.c, H], t = s.m / (s.m + s.n), E = ara(A, D, t), F = ara(B, C, t); return yuv(alan(A, B, F, E), 5); }
  if (s.kurgu === 2) { const A = [0, 0], B = [s.p, 0], D = [0.3, 2], C = [0.3 + s.q, 2], O = kesisim(A, C, B, D); return yuv((s.p * s.q * s.t * alan(A, B, C, D)) / alan(A, O, D), 5); }
  if (s.kurgu === 3) { const n = s.k + s.j, [A, B, C, D, E, F] = altigen(n), K = ara(A, F, s.k / n), L = kesisim(K, [K[0] + 1, K[1]], B, C); return yuv((alan(A, B, L, K) * 6 * n * n * s.t) / alan(A, B, C, D, E, F), 5); }
  if (s.kurgu === 4) { const O = [0, 0], A = [-s.p, 0], C = [s.q, 0], B = [0.6 * s.r, -0.8 * s.r], D = [-0.6 * s.s, 0.8 * s.s]; return yuv((s.p * s.r * s.t * alan(A, B, C, D)) / alan(A, O, B), 5); }
  { const P = [[0, 0], [5, 0.4], [5.4, 4], [1, 4.6]], Q = P.map((p, i) => ara(p, P[(i + 1) % 4], 1 + s.n)); return yuv((s.S * alan(...Q)) / alan(...P), 5); }
};
// planı verilen salon: köşe koordinatları
const salon = (s) => [[0, 0], [s.a, 0], [s.a, s.b - 3], [s.a - 4, s.b], [0, s.b]];
S["yazili-mat-11-cokgen-oran"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(kok((N) => (s.a * N) / 100, s.a * s.k, 1, 10000), 5);
    if (s.kurgu === 2) { const u = kok((u) => alan([-s.x * u, 0], [0, -s.y * u], [s.x * u, 0], [0, s.y * u]), 2 * s.x * s.y * s.h * s.h, 0, 1000); return yuv(2 * s.x * u, 4); }
    if (s.kurgu === 3) { const [A, B, C, D, E, F] = altigen(1); return yuv((alan(A, C, E) * 6 * s.j) / alan(A, B, C, D, E, F), 5); }
    if (s.kurgu === 4) { const pay = kok((p) => p * (s.a + s.b + s.c + s.d), (s.a + s.b + s.c + s.d) * s.t, 0, 100); return yuv(Math.max(s.a, s.b, s.c, s.d) * pay, 5); }
    return yuv(s.q * kok((u) => (s.p + s.q + s.r) * u, (s.p + s.q + s.r) * s.t, 0, 100), 5);
  },
  1: (s) => {
    if (s.kurgu === 1) { const P = salon(s); return yuv(P.reduce((t, p, i) => t + uzunluk(p, P[(i + 1) % 5]), 0) * s.k, 5); }
    if (s.kurgu === 2) return yuv(uzunluk([s.x * s.h, 0], [0, s.y * s.h]), 5);
    if (s.kurgu === 3) { const H = altigen(1), [A, B, C, D, E, F] = H, ic = [kesisim(A, C, B, D), kesisim(B, D, C, E), kesisim(C, E, D, F), kesisim(D, F, E, A), kesisim(E, A, F, B), kesisim(F, B, A, C)]; return yuv((alan(...ic) * 6 * s.j) / alan(...H), 5); }
    if (s.kurgu === 4) { const k = (s.a * s.t * s.m) / (s.a * s.t); return yuv([s.a, s.b, s.c, s.d].reduce((t, x) => t + x * s.t * k, 0), 5); }
    { const t = s.t, C = [0, 0], D = [s.x + s.z, 0], M = [s.x, 0], h = 2 * s.q * t / (s.x + s.z), A = [1, h]; return yuv(s.p * t + alan(A, C, M), 5); }
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(alan(...salon(s)) * s.k * s.k, 5);
    if (s.kurgu === 2) { const P = [[-s.x * s.h, 0], [0, -s.y * s.h], [s.x * s.h, 0], [0, s.y * s.h]]; return yuv(alan(...P) / uzunluk(P[0], P[1]), 2); }
    if (s.kurgu === 3) { const H = altigen(1), [A, B, C, D, E, F] = H, ic = [kesisim(A, C, B, D), kesisim(B, D, C, E), kesisim(C, E, D, F), kesisim(D, F, E, A), kesisim(E, A, F, B), kesisim(F, B, A, C)], yildiz = [A, ic[5], B, ic[0], C, ic[1], D, ic[2], E, ic[3], F, ic[4]]; return yuv((alan(...yildiz) * 6 * s.j) / alan(...H), 5); }
    if (s.kurgu === 4) return yuv(s.S * (s.a * s.t * s.m / (s.a * s.t)) ** 2, 5);
    { const h = 2 * s.q * s.t / (s.x + s.z), A = [1, h], M = [s.x, 0], D = [s.x + s.z, 0]; return yuv(alan(A, M, D) + s.r * s.t, 5); }
  },
} };
module.exports = S;
