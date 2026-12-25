// Matematik · 12. sınıf kesişen kirişler, kemer ve iki eğri arası alan (questions/matematik-12-kiris-kemer-alan.js) için
// bağımsız çözümler: kirişlerde noktaları koordinatlara yerleştirip üç noktadan çemberi kurarak ve dördüncü doğrunun
// çemberi kestiği yeri hesaplayarak; kemeri koordinat düzleminde çemberle; alanları iki eğri arasını ince dikey
// şeritlere bölüp toplayarak (kesişimleri sayısal olarak bularak).
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const cevrel = (A, B, C) => {
  const d = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])), q = (P) => P[0] * P[0] + P[1] * P[1];
  const M = [(q(A) * (B[1] - C[1]) + q(B) * (C[1] - A[1]) + q(C) * (A[1] - B[1])) / d, (q(A) * (C[0] - B[0]) + q(B) * (A[0] - C[0]) + q(C) * (B[0] - A[0])) / d];
  return { M, r: Math.hypot(A[0] - M[0], A[1] - M[1]) };
};
// O'dan u yönündeki ışının çemberi kestiği t değerleri (P = O + t·u)
const kes = (c, O, u) => {
  const fx = O[0] - c.M[0], fy = O[1] - c.M[1], b = 2 * (fx * u[0] + fy * u[1]), cc = fx * fx + fy * fy - c.r * c.r, D = b * b - 4 * cc;
  if (D < 0) return []; return [(-b - Math.sqrt(D)) / 2, (-b + Math.sqrt(D)) / 2];
};
const yon = (a) => [Math.cos(a), Math.sin(a)];
S["mat-12-kesisen-kiris"] = (s) => {
  const kk = s.kurgu || 1, u = yon(0.3), w = yon(1.9);
  if (kk === 1 || kk === 5) {
    if (kk === 1) { const c = cevrel([-s.a * u[0], -s.a * u[1]], [s.b * u[0], s.b * u[1]], [-s.c * w[0], -s.c * w[1]]); return yuv(Math.max(...kes(c, [0, 0], w))); }
    // CE + ED = L ve CE·ED = AE·EB koşulunu sağlayan küçük parça: tam sayıları dene
    for (let t = 1; t < s.L; t++) if (t * (s.L - t) === s.a * s.b && t < s.L - t) return t;
    return NaN;
  }
  if (kk === 2) { const c = cevrel([s.a * u[0], s.a * u[1]], [(s.a + s.b) * u[0], (s.a + s.b) * u[1]], [s.c * w[0], s.c * w[1]]); const t = kes(c, [0, 0], w); return yuv(Math.max(...t) - Math.min(...t)); }
  if (kk === 3) { // teğet uzunluğu: P'nin kuvveti = PM² − r²
    const c = cevrel([s.a * u[0], s.a * u[1]], [(s.a + s.b) * u[0], (s.a + s.b) * u[1]], [s.a * w[0] + 1, s.a * w[1] + 2]);
    // A ve B'den geçen her çemberde P'nin kuvveti aynıdır
    return yuv(Math.sqrt(c.M[0] * c.M[0] + c.M[1] * c.M[1] - c.r * c.r));
  }
  const c = { M: [(s.q - s.p) / 2, 0], r: (s.p + s.q) / 2 }, t = kes(c, [0, 0], [0, 1]); return yuv(Math.max(...t) - Math.min(...t));
};
// kemer: çember merkezi (0, −m), yarıçap R; yol y = 0
S["mat-12-kemer"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { for (let R = 1; R <= 100; R += 0.5) { const m = R - s.h; if (Math.abs(Math.hypot(s.a, m) - R) < 1e-9) return R; } return NaN; }
  if (kk === 2) { const m = Math.sqrt(s.R * s.R - s.a * s.a); return yuv(s.R - m); }
  if (kk === 3) { const m = s.R - s.h; return yuv(2 * Math.sqrt(s.R * s.R - m * m)); }
  if (kk === 4) return yuv(Math.sqrt(s.R * s.R - s.a * s.a));
  const m = s.R - s.h; return yuv(Math.sqrt(s.R * s.R - s.w * s.w) - m);
};
// [0, X] üzerinde iki eğri arasındaki alan: kesişimleri tara, ince şeritleri topla
const alan = (F, G, a, b, N = 20000) => { let A = 0; for (let i = 0; i < N; i++) { const x = a + ((b - a) * (i + 0.5)) / N; A += Math.abs(F(x) - G(x)) * ((b - a) / N); } return A; };
const kok = (h, a, b) => { // h'nin (a, b] arasındaki ilk işaret değişimi
  let x0 = a + 1e-7, y0 = h(x0); for (let i = 1; i <= 4000; i++) { const x = a + ((b - a) * i) / 4000, y = h(x); if (y0 * y <= 0) { let l = x0, r = x; for (let j = 0; j < 60; j++) { const m = (l + r) / 2; if (h(l) * h(m) <= 0) r = m; else l = m; } return (l + r) / 2; } x0 = x; y0 = y; } return NaN; };
const yuvarla = (v) => Math.round(v * 1000) / 1000;
S["mat-12-iki-egri-alan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const F = (x) => s.a * s.k * x, G = (x) => s.a * x * x, X = kok((x) => F(x) - G(x), 0, 50); return yuvarla(alan(F, G, 0, X)); }
  if (kk === 2) { const c = s.a * s.m * s.m, G = (x) => s.a * x * x, X = kok((x) => c - G(x), 0, 50); return yuvarla(alan(() => c, G, -X, X)); }
  if (kk === 3) { const F = (x) => s.k * x, G = (x) => x * x * x, X = kok((x) => F(x) - G(x), 0, 50); return yuvarla(alan(F, G, 0, X)); }
  if (kk === 4) { const F = (x) => 2 * s.a * s.k * x - s.a * x * x, G = (x) => s.a * x * x, X = kok((x) => F(x) - G(x), 0, 50); return yuvarla(alan(F, G, 0, X)); }
  const F = (x) => x, G = (x) => (x * x) / s.k, X = kok((x) => F(x) - G(x), 0, 100); return yuvarla(alan(F, G, 0, X));
};
module.exports = S;
