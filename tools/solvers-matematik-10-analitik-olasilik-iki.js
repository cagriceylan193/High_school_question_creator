// Matematik 10 · koordinatlarda üçgen, harita/rota ve olasılık yargıları (questions/matematik-10-analitik-olasilik-iki.js) için
// bağımsız çözümler: doğrular ax + by = c biçiminde noktalardan kurulup kesiştirilir; olasılıklar örnek uzay sayılarak bulunur.
"use strict";
const S = {};
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const dogru = (P, Q) => { const a = Q[1] - P[1], b = P[0] - Q[0]; return [a, b, a * P[0] + b * P[1]]; };
const dikDogru = (P, A, B) => [B[0] - A[0], B[1] - A[1], (B[0] - A[0]) * P[0] + (B[1] - A[1]) * P[1]];
const kesis = (l, m) => { const d = l[0] * m[1] - l[1] * m[0]; return [(l[2] * m[1] - l[1] * m[2]) / d, (l[0] * m[2] - l[2] * m[0]) / d]; };
const orta = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const xEks = [0, 1, 0], yEks = [1, 0, 0];
const egim = (P, Q) => (Q[1] - P[1]) / (Q[0] - P[0]);

S["mat-10-ucgen-analitik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [s.ax, s.n + s.m * s.ax], M = [s.ax + s.dx, s.n + s.m * (s.ax + s.dx)], B = [M[0] - s.u, M[1] - s.w], C = [M[0] + s.u, M[1] + s.w];
    return yuv(kesis(dogru(A, orta(B, C)), yEks)[1]);
  }
  if (k === 2) {
    const A = [s.s + s.p, s.h], B = [s.s, 0], C = [s.s + s.p + s.q, 0];
    return yuv(kesis(dikDogru(A, B, C), dikDogru(B, A, C))[1]);
  }
  if (k === 3) {
    const A = [s.j * s.dx, s.n + s.j * s.dy], B = [(s.j + 1) * s.dx, s.n + (s.j + 1) * s.dy], S0 = (s.dx * s.h) / 2;
    // t yarım adımlarla yukarıdan taranır
    const ustte = kesis(dogru(A, B), yEks)[1];
    for (let t = ustte + 0.5; t < 200; t += 0.5) if (Math.abs(alan([A, B, [0, t]]) - S0) < 1e-9) return yuv(t);
    return NaN;
  }
  if (k === 4) {
    const A = [s.x1, s.m * s.x1 + s.n], B = [s.x1 + s.g, s.m * (s.x1 + s.g) + s.n];
    for (let t = -100; t <= 100; t++) if (Math.abs(alan([A, B, [t, 2 * t + (s.m - 2) * s.k + s.n]])) < 1e-9) return t;
    return NaN;
  }
  const A = [s.p * s.w, 0], B = [0, s.m * s.q * s.w], P = kesis(dogru(A, B), dogru([0, 0], [1, s.m]));
  return yuv(alan([[0, 0], A, P]));
};

const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [s.u * s.j, s.s * s.j + s.n], B = [s.u * (s.j + s.t), s.s * (s.j + s.t) + s.n], P = [s.u * (s.j + s.g) - s.s * s.w, s.s * (s.j + s.g) + s.n + s.u * s.w];
    const d = dogru(A, B), H = kesis(d, dikDogru(P, A, B));
    return [egim(A, B), kesis(d, yEks)[1], 100 * uz(P, H), kesis([d[0], d[1], d[0] * P[0] + d[1] * P[1]], yEks)[1]];
  }
  if (k === 2) {
    const A = [s.c * s.a + s.e, s.c * s.b], B = [s.c * s.a + s.e + 3 * s.a, s.c * s.b + 3 * s.b], K = [A[0] + (B[0] - A[0]) / 3, A[1] + (B[1] - A[1]) / 3];
    return [uz(A, B), K[0] + K[1], (uz(A, B) / s.hz) * 60, kesis(dogru(A, B), xEks)[0]];
  }
  if (k === 3) {
    const A = [s.ax, s.ay], B = [s.ax + 3 * s.k - s.e, s.ay + 4 * s.k + s.g], C = [s.ax + 3 * s.k + s.e, s.ay + 4 * s.k - s.g], D = orta(B, C);
    const G = kesis(dogru(A, D), dogru(B, orta(A, C)));
    return [10 * uz(A, D), 100 * alan([A, B, C]), G[0] + G[1], Math.abs(egim(B, C))];
  }
  if (k === 4) {
    const A = [s.ax, s.ay], B = [s.ax + 2 * s.a * s.k, s.ay + 2 * s.b * s.k], M = orta(A, B);
    return [uz(A, B), M[0] + M[1], (uz(A, B) / s.hz) * 60, kesis(dikDogru(M, A, B), yEks)[1]];
  }
  const A = [s.u * s.j + s.s * s.w, s.s * s.j], B = [s.u * (s.j + s.t) + s.s * s.w, s.s * (s.j + s.t)], E = [s.u * (s.j + s.h), s.s * (s.j + s.h) + s.u * s.w];
  const H = kesis(dogru(A, B), dikDogru(E, A, B));
  return [egim(A, B), H[0] + H[1], uz(E, H), uz(A, H) / s.hz];
};
S["yazili-mat-10-analitik-harita"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]])) };

const es = (a, b) => Math.abs(a - b) < 1e-9;
const say = (U, f) => U.filter(f).length / U.length;
const kosul = (U, f, g) => say(U.filter(g), f);
const bagimsiz = (U, A, B) => es(say(U, (x) => A(x) && B(x)), say(U, A) * say(U, B));
const dizi = (n) => [...Array(n).keys()];
S["mat-10-olasilik-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // 100 × 100 eşit olasılıklı durum: sensör i < p ise kaçırır
    const U = dizi(10000).map((i) => [Math.floor(i / 100), i % 100]);
    const a = (x) => x[0] >= s.p, b = (x) => x[1] >= s.q;
    return [es(100 * say(U, (x) => a(x) && b(x)), s.s1 * (((100 - s.p) * (100 - s.q)) / 100) + (1 - s.s1) * (100 - s.p - s.q)),
      es(100 * say(U, (x) => a(x) || b(x)), s.s2 * (100 - (s.p * s.q) / 100) + (1 - s.s2) * (100 - ((100 - s.p) * (100 - s.q)) / 100)),
      es(100 * kosul(U, (x) => !b(x), (x) => !a(x)), s.s3 * s.q + (1 - s.s3) * ((s.p * s.q) / 100))];
  }
  if (k === 2) {
    const U = [];
    for (let i = 0; i < s.n; i++) for (let j = 0; j < s.n; j++) if (i !== j) U.push([i < s.r, j < s.r]);
    const A = (x) => x[0], B = (x) => x[1];
    return [es(kosul(U, B, A), (s.r - s.s1) / (s.n - s.s1)), es(say(U, (x) => A(x) && B(x)), (s.r * (s.r - s.s2)) / (s.n * (s.n - s.s2))), bagimsiz(U, A, B) !== !!s.s3];
  }
  if (k === 3) {
    const U = dizi(s.N).map((i) => i + 1), A = (x) => x % s.a === 0, B = (x) => x % s.b === 0;
    const na = U.filter(A).length, nb = U.filter(B).length, nab = U.filter((x) => A(x) && B(x)).length;
    return [es(say(U, (x) => A(x) || B(x)), (na + nb - s.s1 * nab) / s.N), es(say(U, (x) => !A(x)), (s.N - s.s2 * na - (1 - s.s2) * nb) / s.N), s.s3 ? bagimsiz(U, A, B) : nab === 0];
  }
  if (k === 4) {
    const U = [];
    for (const [n, f, t] of [[s.fo, 1, 0], [s.mo, 0, 1], [s.both, 1, 1], [s.z, 0, 0]]) for (let i = 0; i < n; i++) U.push([f, t]);
    const F = (x) => !!x[0], M = (x) => !!x[1];
    return [es(kosul(U, M, F), s.both / (s.s1 * (s.fo + s.both) + (1 - s.s1) * U.length)), es(say(U, (x) => F(x) !== M(x)), (s.fo + s.mo + (1 - s.s2) * 2 * s.both) / U.length), bagimsiz(U, F, M) !== !!s.s3];
  }
  const U = dizi(100 * 100).map((i) => { const yag = Math.floor(i / 100) < s.r; return [yag, i % 100 < (yag ? s.g : s.h)]; });
  const R = (x) => x[0], G = (x) => x[1];
  return [es(100 * say(U, G), s.s1 * ((s.r * s.g + (100 - s.r) * s.h) / 100) + (1 - s.s1) * ((s.g + s.h) / 2)),
    es(kosul(U, R, G), (s.s2 * s.r * s.g + (1 - s.s2) * 100 * s.g) / (s.s2 * (s.r * s.g + (100 - s.r) * s.h) + (1 - s.s2) * 100 * (s.g + s.h))), bagimsiz(U, R, G) !== !!s.s3];
} };
module.exports = S;
