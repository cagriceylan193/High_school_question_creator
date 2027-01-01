// Matematik · questions/matematik-10-ucgen-kolay.js için bağımsız çözümler: üçgenler koordinat düzlemine yerleştirilir;
// alanlar ayakkabı bağı formülüyle, uzaklıklar noktadan doğruya uzaklık formülüyle, bilinmeyenler taramayla bulunur.
"use strict";
const S = {};
const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
const uz = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
const dogruya = (P, A, B) => (2 * alan(P, A, B)) / uz(A, B);
const orta = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const tara = (g) => { for (let x = -200; x <= 200; x += 0.5) if (Math.abs(g(x)) < 1e-9) return x; return NaN; };

S["mat-10-yukseklik-kolay"] = (s) => {
  if (s.kurgu === 1) { // B = (0,0), C = (a,0), A = (t, h) öyle ki AC = b
    const t = s.a - Math.sqrt(s.b * s.b - s.h * s.h), A = [t, s.h], B = [0, 0], C = [s.a, 0];
    return dogruya(B, A, C);
  }
  if (s.kurgu === 2) { const C = [0, 0], A = [0, 3 * s.k], B = [4 * s.k, 0]; return dogruya(C, A, B); }
  if (s.kurgu === 3) return alan([17, s.h], [0, 0], [s.a, 0]);
  if (s.kurgu === 4) { // kenarı 10 olan eşkenar üçgen; P'nin uzaklıkları orana göre ölçeklenir
    const B = [0, 0], C = [10, 0], A = [5, 5 * Math.sqrt(3)], top = s.d1 + s.d2 + s.d3;
    const h = dogruya(A, B, C); // birim üçgende yükseklik; uzaklıklar toplamı her iç noktada h'ye eşit
    const P = [4.2, 2.1], t = dogruya(P, B, C) + dogruya(P, C, A) + dogruya(P, A, B);
    return (top / t) * h;
  }
  return alan([s.p, s.h], [0, 0], [s.p + s.q, 0]);
};
S["mat-10-orta-taban-kolay"] = (s) => {
  const B = [0, 0];
  if (s.kurgu === 1) { const C = [2 * s.m, 0], A = [3, 7]; return uz(orta(A, B), orta(A, C)); }
  if (s.kurgu === 2) { // kenarları a, b, c olan üçgen
    const C = [s.a, 0], x = (s.c * s.c - s.b * s.b + s.a * s.a) / (2 * s.a), A = [x, Math.sqrt(s.c * s.c - x * x)];
    const D = orta(B, C), E = orta(C, A), F = orta(A, B); return uz(D, E) + uz(E, F) + uz(F, D);
  }
  if (s.kurgu === 3) { const A = [2, 5], C = [6, 0], k = s.S / alan(A, orta(A, B), orta(A, C)); return alan(A, B, C) * k; }
  if (s.kurgu === 4) { const A = [2, 5], C = [6, 0], k = (4 * s.k) / alan(A, B, C), D = orta(A, B), E = orta(A, C); return (alan(D, B, C) + alan(D, C, E)) * k; }
  // D orta nokta, DE ∥ BC: E'nin AC üzerindeki yeri y koordinatından; AE = m
  const A = [3, 8], C = [9, 0], D = orta(A, B), t = (A[1] - D[1]) / (A[1] - C[1]), E = [A[0] + t * (C[0] - A[0]), A[1] + t * (C[1] - A[1])];
  return (s.m / uz(A, E)) * uz(A, C);
};
S["mat-10-esit-uzaklik-kolay"] = (s) => {
  if (s.kurgu === 1) { const r = Math.PI / 6, P = [Math.cos(r), Math.sin(r)]; return (s.d / P[1]) * 1; }
  if (s.kurgu === 2) { const x = tara((x) => x + s.p - (2 * x - s.q)); return x + s.p; }
  if (s.kurgu === 3) { const x = tara((x) => 3 * x - s.p - (x + s.q)); return x + s.q; }
  if (s.kurgu === 4) { const A = [-1, 0], B = [1, 0], P = [0, Math.tan((s.a * Math.PI) / 180)], u = [A[0] - P[0], A[1] - P[1]], w = [B[0] - P[0], B[1] - P[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; }
  // A = (0,0), AB x ekseninde, AC 70° doğrultusunda; D açıortay ayağı, E: D'den AB'ye paralelin AC ile kesişimi
  const A = [0, 0], B = [9, 0], C = [5 * Math.cos(1.2217), 5 * Math.sin(1.2217)], D = [(B[0] * 5 + C[0] * 9) / 14, (B[1] * 5 + C[1] * 9) / 14];
  const t = D[1] / C[1], E = [t * C[0], t * C[1]];
  return s.m + (uz(D, E) / uz(A, E)) * s.m + s.t;
};
module.exports = S;
