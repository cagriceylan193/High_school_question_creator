// Matematik · 10. sınıf üçgen (açık uçlu) için bağımsız çözücüler: üçgenleri koordinat düzlemine yerleştirir,
// alanları köşe koordinatlarından, uzunlukları uzaklıktan, açıları vektörlerden hesaplar; çubuklarda c'yi tarar.
const S = {};
const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const m = 3 * s.t, S0 = 6 * s.q, A = [0.6 * m, 0.8 * m], w = S0 / A[1], B = [-w, 0], C = [w, 0], D = [0, 0];
    const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    return [() => yuv(uz(A, G)), () => yuv(alan(A, B, D)), () => yuv(alan(G, B, C)), () => yuv(alan(G, B, D))];
  }
  if (k === 2) {
    const c = s.k * s.p, b = s.k * s.q, a = (s.p + s.q) * s.r, B = [0, 0], C = [a, 0], x = (c * c - b * b + a * a) / (2 * a), A = [x, Math.sqrt(c * c - x * x)];
    const u1 = [(B[0] - A[0]) / c, (B[1] - A[1]) / c], u2 = [(C[0] - A[0]) / b, (C[1] - A[1]) / b], yon = [u1[0] + u2[0], u1[1] + u2[1]], t = -A[1] / yon[1], D = [A[0] + t * yon[0], 0];
    const S0 = s.Sa * 10 * (s.p + s.q);
    return [() => yuv(uz(B, D)), () => yuv(uz(D, C)), () => alan(A, B, D) / alan(A, D, C), () => yuv((S0 * alan(A, B, D)) / alan(A, B, C))];
  }
  if (k === 3) {
    const a = s.a, b = s.a + s.d, olur = []; for (let c = 1; c < 200; c++) if (a + b > c && a + c > b && b + c > a) olur.push(c);
    return [() => olur.length, () => a + b + Math.min(...olur), () => Math.max(...olur), () => olur.filter((c) => c % 2 === 0).length];
  }
  if (k === 4) {
    const A = [0, 0], B = [s.c, 0], C1 = [-17, s.h], C2 = [s.c / 3, s.h], C3 = [s.c + 29, s.h], E = [s.e, 0], X = [5, s.h], Y = [5 + s.d, s.h];
    return [() => yuv(alan(A, B, C1)), () => yuv(alan(A, E, C2)), () => alan(A, E, C2) / alan(A, B, C3), () => yuv(alan(A, X, Y))];
  }
  const r = (d) => (d * Math.PI) / 180, ga = 180 - s.al - s.be;
  const A = [0, 0], B = [1, 0], bb = Math.sin(r(s.be)) / Math.sin(r(ga)), C = [bb * Math.cos(r(s.al)), bb * Math.sin(r(s.al))];
  const a = uz(B, C), b = uz(A, C), c = uz(A, B), I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)];
  const aci = (P, O, Q) => (Math.acos(((P[0] - O[0]) * (Q[0] - O[0]) + (P[1] - O[1]) * (Q[1] - O[1])) / (uz(P, O) * uz(Q, O))) * 180) / Math.PI;
  const enUzun = Math.max(a, b, c), karsi = enUzun === a ? aci(B, A, C) : enUzun === b ? aci(A, B, C) : aci(A, C, B);
  return [() => yuv(aci(A, C, B)), () => yuv(karsi), () => yuv(180 - aci(B, A, C)), () => yuv(aci(B, I, C))];
};
S["yazili-mat-10-ucgen-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
