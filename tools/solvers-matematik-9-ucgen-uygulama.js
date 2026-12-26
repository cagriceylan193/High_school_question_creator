// Matematik · 9. sınıf üçgen uygulamaları (questions/matematik-9-ucgen-uygulama.js) için bağımsız çözümler:
// kenar uzunlukları tek tek denenir, uzunluk ve alanlar koordinat kurularak ölçülür.
"use strict";
const S = {};
const ucgen = (a, b, c) => a + b > c && a + c > b && b + c > a;
const say = (f, lo = 1, hi = 400) => { let n = 0; for (let x = lo; x <= hi; x++) if (f(x)) n++; return n; };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const ara = (P, Q, t) => [P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])];
// |AB| = c, |AC| = b, |BC| = a olan üçgenin köşeleri
const kur = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { B: [0, 0], C: [a, 0], A: [x, Math.sqrt(c * c - x * x)] }; };
// iki doğrunun (P1P2, P3P4) kesişimi
const kes = (p, q, r, s) => { const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]); const t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d; return ara(p, q, t); };
const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
const yuv = (v) => Math.round(v * 1e6) / 1e6;

S["mat-9-ucgen-esitsizlik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 2) return say((e) => s.P - 2 * e >= 1 && ucgen(e, e, s.P - 2 * e));
  if (k === 3) { const u = [s.a, s.b, s.c, s.d, s.e]; let n = 0; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let m = j + 1; m < 5; m++) if (ucgen(u[i], u[j], u[m])) n++; return n; }
  if (k === 4) return say((x) => { let mn = Infinity, mx = 0; const L = [s.a, s.b, s.c]; const big = Math.max(...L), sum = L[0] + L[1] + L[2]; mn = Math.max(0, 2 * big - sum); mx = sum; return x > mn && x < mx; });
  if (k === 5) { const a = s.P - s.b - s.c; return say((t) => t > a && t < s.b + s.c); }
  return say((x) => ucgen(x, s.a, s.b) && ucgen(x, s.c, s.d));
};

S["mat-9-tales-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 2) { let t = 0; for (let i = 1; i <= s.n; i++) { const y = i / (s.n + 1); t += uz(ara([-s.u / 2, 0], [-s.w / 2, -100], y), ara([s.u / 2, 0], [s.w / 2, -100], y)); } return yuv(t); }
  if (k === 3) {
    const { A, B, C } = kur(s.a, s.b, s.c), D = ara(A, B, 0.5), E = ara(A, C, 0.5), F = ara(A, D, 0.5), G = ara(A, E, 0.5);
    return yuv(uz(F, G) + uz(G, E) + uz(E, D) + uz(D, F));
  }
  if (k === 4) {
    // yolun sol kenarı (-w0/2, 0) ile (-w1/2, s) noktalarından geçer; genişliğin w2 olduğu yükseklik aranır
    const gen = (h) => 2 * Math.abs(ara([-s.w0 / 2, 0], [-s.w1 / 2, s.s], h / s.s)[0]);
    let lo = 0, hi = (s.w0 * s.s) / (s.w0 - s.w1);
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (gen(m) > s.w2) lo = m; else hi = m; }
    return yuv(lo);
  }
  if (k === 5) { const A = [0, 0], B = [10, 0], D = [3, 6], E = [3 + (10 * s.m) / (s.m + s.n), 6], F = kes(A, E, B, D); return yuv((uz(B, F) / uz(B, D)) * s.dg); }
  // paralel doğrular y = 0, p, p + q; ikinci kesen eğik, |DF| = w
  const D = [0, 0], F = [s.w * 0.6, s.w * 0.8], E = ara(D, F, s.p / (s.p + s.q));
  return yuv(uz(E, F) - uz(D, E));
};

S["mat-9-ozel-ucgen-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  const aci = (a, b, c) => { const u = [a, b, c].sort((x, y) => x - y); const { A, B, C } = kur(u[2], u[1], u[0]); const P = [[A, B, C], [B, C, A], [C, A, B]].map(([V, Q, R]) => (Math.acos(((Q[0] - V[0]) * (R[0] - V[0]) + (Q[1] - V[1]) * (R[1] - V[1])) / (uz(V, Q) * uz(V, R))) * 180) / Math.PI); return Math.max(...P); };
  const es = (x, y) => Math.abs(x - y) < 1e-6;
  if (k === 2) {
    const B = [0, 0], C = [s.b, 0], A = [s.b / 2, Math.sqrt(s.s * s.s - (s.b * s.b) / 4)];
    const tepe = (Math.acos(((B[0] - A[0]) * (C[0] - A[0]) + (B[1] - A[1]) * (C[1] - A[1])) / (s.s * s.s)) * 180) / Math.PI;
    return [es(A[1], s.c1), es(alan(A, B, C), s.c2), (tepe > 90) === (s.g === 1)];
  }
  if (k === 3) {
    const A = [0, 0], B = [s.a, 0], C = [0, s.b], M = ara(B, C, 0.5), h = (2 * alan(A, B, C)) / uz(B, C);
    return [es(uz(A, M), s.c1), es(h, s.c2), es(uz(A, B) + uz(B, M) + uz(M, A), s.c3)];
  }
  if (k === 4) {
    const { A, B, C } = kur(s.a, s.b, s.c);
    // A açısını ikiye bölen yön: kenar birim vektörlerinin toplamı
    const u = [(B[0] - A[0]) / s.c + (C[0] - A[0]) / s.b, (B[1] - A[1]) / s.c + (C[1] - A[1]) / s.b];
    const D = kes(A, [A[0] + u[0], A[1] + u[1]], B, C);
    const uzaklik = (P, Q) => (2 * alan(D, P, Q)) / uz(P, Q);
    const III = s.s3 === 1 ? es(uzaklik(A, B), uzaklik(A, C)) : es(uz(B, D), uz(D, C));
    return [es(uz(B, D), s.c1), es(alan(A, B, D) / alan(A, C, D), s.p / s.q), III];
  }
  if (k === 5) {
    // |AD| = m ve alan S olan bir üçgen: D = (0,0), A = (0,m), BC tabanı x ekseninde
    const yari = s.S / s.m, A = [0, s.m], B = [-yari, 0], C = [yari, 0], D = [0, 0], E = ara(A, C, 0.5), F = ara(A, B, 0.5), G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    return [es(uz(A, G), s.c1), es(alan(G, B, C), s.c2), es(alan(D, E, F), s.c3)];
  }
  return [es(aci(s.aK, s.bK, s.cK), 90), aci(s.aL, s.bL, s.cL) > 90 + 1e-6, aci(s.aM, s.bM, s.cM) < 90 - 1e-6];
} };
module.exports = S;
