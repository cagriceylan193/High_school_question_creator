// Matematik · 10. sınıf üçgen (açık uçlu) için bağımsız çözücüler: üçgenleri koordinat düzlemine yerleştirir,
// alanları köşe koordinatlarından, uzunlukları uzaklıktan hesaplar; eşit uzaklıktaki noktayı tarayarak bulur.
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
    const A = [0, 0], B = [s.p, 0], C = [0, s.q];
    // üç köye eşit uzaklıktaki noktayı kaba ızgarada arayıp ince adımlarla daralt
    let M = [0, 0], best = Infinity;
    for (let st = Math.max(s.p, s.q) / 20; st > 1e-7; st /= 4) { const [x0, y0] = M; for (let i = -40; i <= 40; i++) for (let j = -40; j <= 40; j++) { const P = [x0 + i * st, y0 + j * st], d = [uz(P, A), uz(P, B), uz(P, C)], e = Math.max(...d) - Math.min(...d); if (e < best) { best = e; M = P; } } }
    const hA = (2 * alan(A, B, C)) / uz(B, C);
    return [() => yuv(uz(B, C)), () => yuv(uz(M, A)), () => hA, () => yuv(Math.abs(M[1]))];
  }
  if (k === 4) {
    const A = [0, 0], B = [s.c, 0], C1 = [-17, s.h], C2 = [s.c / 3, s.h], C3 = [s.c + 29, s.h], E = [s.e, 0], X = [5, s.h], Y = [5 + s.d, s.h];
    return [() => yuv(alan(A, B, C1)), () => yuv(alan(A, E, C2)), () => alan(A, E, C2) / alan(A, B, C3), () => yuv(alan(A, X, Y))];
  }
  const r = (d) => (d * Math.PI) / 180, A = [0, 0];
  const uzak = (aci) => uz([s.b * Math.cos(r(aci)), s.b * Math.sin(r(aci))], [s.c, 0]);
  return [() => yuv(uzak(60)), () => yuv(s.b + s.c + uzak(60)), () => yuv(uzak(120) ** 2), () => yuv(uzak(90) ** 2)];
};
S["yazili-mat-10-ucgen-karar"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
