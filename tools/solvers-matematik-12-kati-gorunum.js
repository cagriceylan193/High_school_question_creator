// Matematik · questions/matematik-12-kati-gorunum.js için bağımsız çözümler: küp yapıları birim küpler sayılarak, en kısa
// yol üç açınımın hepsi denenerek, dört yüzlünün hacmi köşe koordinatlarından (üçlü çarpım) hesaplanır; depo dakika dakika
// doldurulur, silindir ve piramit ölçüleri ayrı formüllerle bulunur.
"use strict";
const S = {};
const PI = 3;
const enKisa = (a, b, c) => Math.min(Math.hypot(a + b, c), Math.hypot(a + c, b), Math.hypot(b + c, a));
const dortYuzlu = (a) => { const P = [[0, 0, 0], [a, a, 0], [a, 0, a], [0, a, a]], u = P[1].map((x, i) => x - P[0][i]), v = P[2].map((x, i) => x - P[0][i]), w = P[3].map((x, i) => x - P[0][i]); const det = u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]); return Math.abs(det) / 6; };
const dolum = (V, p, q) => { let su = 0, dk = 0; while (su < V - 1e-9) { su += p - q; dk++; } return dk; };
const uclu = (i) => [[3, 4, 5], [6, 8, 10], [5, 12, 13]][i - 1];
const yol = (i) => { const s = [6, 12, 5, 8, 9, 15][i - 1], c = [8, 16, 12, 15, 12, 20][i - 1], a = [2, 5, 2, 3, 4, 7][i - 1]; return [a, s - a, c]; };

S["mat-12-kati-gorunum-kolay"] = (s) => {
  if (s.kurgu === 1) { let kup = 0; for (const h of [s.h1, s.h2, s.h3, s.h4, s.h5, s.h6]) for (let j = 0; j < h; j++) kup++; return kup * s.a ** 3; }
  if (s.kurgu === 2) { const [a, b, c] = uclu(s.i); return 2 * (a * b) / 2 + a * s.L + b * s.L + c * s.L; }
  if (s.kurgu === 3) { const kose = s.n + 1, ayrit = 2 * s.n, yuz = s.n + 1; return kose + ayrit + yuz; }
  if (s.kurgu === 4) { const r = 1, h = s.V / (PI * r * r); return PI * (s.k * r) ** 2 * (h / s.m); }
  return (s.a * s.b * s.c) / 1000;
};
S["mat-12-kati-gorunum-zor"] = (s) => {
  if (s.kurgu === 1) { const [a, b, c] = yol(s.i); return enKisa(a, b, c); }
  if (s.kurgu === 2) { const t = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]][s.i - 1], p = s.k * t[0], Y = 4 * p * s.k * t[2], yy = Y / 4 / p, h = Math.sqrt(yy * yy - p * p); return ((2 * p) ** 2 * h) / 3; }
  if (s.kurgu === 3) return dortYuzlu(s.a);
  if (s.kurgu === 4) return dolum(PI * s.r * s.r * s.h, s.q + s.d, s.q);
  const t = [[3, 4], [5, 12], [6, 8], [8, 6]][s.i - 1], r = s.k * t[0], l = Math.hypot(r, s.k * t[1]), h = (PI * r * l) / (2 * PI * r); return PI * r * r * h;
};
S["yazili-mat-12-kati-gorunum"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return s.h1 + s.h2 + s.h3 + s.h4 + s.h5 + s.h6;
    if (s.kurgu === 2) { const [a, b, c] = yol(s.i); return a + b + c; }
    if (s.kurgu === 3) return s.a ** 3;
    if (s.kurgu === 4) return PI * s.r * s.r * s.h;
    const [a, b] = uclu(s.i); return Math.hypot(a, b);
  },
  1: (s) => {
    if (s.kurgu === 1) return (s.h1 + s.h2 + s.h3 + s.h4 + s.h5 + s.h6) * s.a ** 3;
    if (s.kurgu === 2) { const [a, b, c] = yol(s.i); return enKisa(a, b, c); }
    if (s.kurgu === 3) return (s.a ** 3 - dortYuzlu(s.a)) / 4;
    if (s.kurgu === 4) return dolum(PI * s.r * s.r * s.h, s.q + s.d, 0);
    const [a, b, c] = uclu(s.i); return a * b + (a + b + c) * s.L;
  },
  2: (s) => {
    const hs = [s.h1, s.h2, s.h3, s.h4, s.h5, s.h6];
    if (s.kurgu === 1) { const M = Math.max(...hs); let bos = 0; for (const h of hs) bos += M - h; return bos * s.a ** 3; }
    if (s.kurgu === 2) { const [a, b, c] = yol(s.i); return a * b * c; }
    if (s.kurgu === 3) return dortYuzlu(s.a);
    if (s.kurgu === 4) return dolum(PI * s.r * s.r * s.h, s.q + s.d, s.q);
    const [a, b] = uclu(s.i); return (a * b / 2) * s.L;
  },
} };
module.exports = S;
