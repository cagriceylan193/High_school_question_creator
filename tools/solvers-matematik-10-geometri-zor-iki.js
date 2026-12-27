// Matematik 10 · açıortay, kenarortay ve Öklid kalıpları (questions/matematik-10-geometri-zor-iki.js) için bağımsız çözümler:
// köşeler koordinata yerleştirilir, açıortay/ağırlık merkezi kurulur, uzaklık ve alanlar ölçülür.
"use strict";
const S = {};
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ara = (A, B, t) => [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
const orta = (A, B) => ara(A, B, 0.5);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const yuv = (x) => Math.round(x * 1e6) / 1e6;
// [lo, hi] aralığında artan/azalan f için kök (ikiye bölme)
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
const kesis = (A, B, C, D) => { const d = (B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0]); return ara(A, B, ((C[0] - A[0]) * (D[1] - C[1]) - (C[1] - A[1]) * (D[0] - C[0])) / d); };
const ayak = (P, A, B) => ara(A, B, ((P[0] - A[0]) * (B[0] - A[0]) + (P[1] - A[1]) * (B[1] - A[1])) / uz(A, B) ** 2);
// V köşesindeki açıortayın [PQ] kenarını kestiği nokta: birim vektörler toplamı yönünde
const aciortay = (V, P, Q) => { const u = uz(V, P), w = uz(V, Q); return kesis(V, [V[0] + (P[0] - V[0]) / u + (Q[0] - V[0]) / w, V[1] + (P[1] - V[1]) / u + (Q[1] - V[1]) / w], P, Q); };
const ucgen = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return [[x, Math.sqrt(c * c - x * x)], [0, 0], [a, 0]]; };

S["mat-10-aciortay-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const c = s.p * s.s, bd = s.p * s.t, a = (s.p + s.q) * s.t;
    // |AC| taranır: açıortay ayağı D, B'den bd uzakta olmalı
    const b = kok((b) => { const [A, B, C] = ucgen(a, b, c); return uz(B, aciortay(A, B, C)) - bd; }, Math.abs(a - c) + 1e-9, a + c - 1e-9);
    return yuv(a + b + c);
  }
  if (k === 2) {
    const c = s.p * s.u, b = s.q * s.u, a = 0.8 * (b + c);
    const [A, B, C] = ucgen(a, b, c), D = aciortay(A, B, C), M = orta(B, C);
    return yuv((alan([A, D, M]) / alan([A, B, C])) * s.S);
  }
  if (k === 3) {
    const bd = s.p * s.t, a = (s.p + s.q) * s.t, B = [0, 0], C = [a, 0];
    return yuv(kok((h) => uz(B, aciortay([0, h], B, C)) - bd, 1e-3, 1e5));
  }
  if (k === 4) {
    const [A, B, C] = ucgen(s.a * s.k, s.b * s.k, s.c * s.k), D = aciortay(A, B, C), I = kesis(A, D, B, aciortay(B, A, C));
    return yuv(uz(A, I) / uz(I, D));
  }
  const b = s.b * s.k, c = s.c * s.k, A = [0, 0], B = [c, 0], C = [b * Math.cos((2 * Math.PI) / 3), b * Math.sin((2 * Math.PI) / 3)];
  return yuv(uz(A, aciortay(A, B, C)));
};

S["mat-10-kenarortay-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // G başlangıçta; BG ⊥ CG, kenarortay boylarından köşeler kurulur
    const B = [(-2 * (3 * s.u)) / 3, 0], C = [0, (-2 * (3 * s.w)) / 3], A = [-B[0] - C[0], -B[1] - C[1]];
    if (Math.abs(uz(B, orta(A, C)) - 3 * s.u) > 1e-9 || Math.abs(uz(C, orta(A, B)) - 3 * s.w) > 1e-9) return NaN;
    return yuv(alan([A, B, C]));
  }
  if (k === 2) {
    const A = [3, 8], B = [0, 0], C = [11, 0], D = orta(A, B), E = orta(A, C), G = kesis(B, E, C, D);
    return yuv((alan([A, B, C]) / alan([D, G, E])) * s.n);
  }
  if (k === 3) {
    const A = [0, 0], B = [s.b * s.k, 0], C = [0, s.a * s.k], G = kesis(A, orta(B, C), B, orta(A, C));
    return yuv(uz(A, G));
  }
  if (k === 4) {
    const A = [s.u * s.k, s.h * s.k], B = [0, 0], C = [2 * s.u * s.k, 0], G = kesis(A, orta(B, C), B, orta(A, C));
    return yuv(uz(B, G));
  }
  const A = [0, 0], B = [s.a * s.k, 0], C = [0, s.b * s.k], G = kesis(A, orta(B, C), B, orta(A, C));
  return yuv(uz(G, ayak(G, B, C)));
};

S["mat-10-oklid-uygulama"] = (s) => {
  const k = s.kurgu || 1;
  // A açısı dik: (B − A)·(C − A) = 0 koşulu taranarak C ya da A bulunur
  const dikC = (A, B) => kok((x) => (B[0] - A[0]) * (x - A[0]) + (B[1] - A[1]) * (0 - A[1]), B[0] + 1e-9, 1e6);
  if (k === 1) return yuv(dikC([s.p * s.k, s.h * s.k], [0, 0]));
  if (k === 2) {
    const c = s.c * s.k, p = s.p * s.k, A = [p, -Math.sqrt(c * c - p * p)];
    return yuv(dikC(A, [0, 0]) - p);
  }
  if (k === 3) {
    const a = s.a * s.k, x = a - s.q * s.k;
    const h = kok((h) => x * x + h * h + (a - x) ** 2 + h * h - a * a, 0, a);
    return yuv(uz([x, h], [a, 0]));
  }
  if (k === 4) {
    const c = s.c * s.k, b = s.b * s.k, A = [0, 0], B = [c, 0], C = [0, b];
    return yuv(uz(B, ayak(A, B, C)));
  }
  const A = [s.p * s.k, s.h * s.k], x = dikC(A, [0, 0]);
  return yuv(uz(A, [x, 0]));
};
module.exports = S;
