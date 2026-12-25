// Matematik · 9-10. sınıf abaküs ve nokta sayma (questions/matematik-9-abakus-nokta.js) için bağımsız çözümler: sayıyı
// basamak basamak çözümleyerek (tabana bölerek) ve nokta kümelerinin bütün üçlü / ikili / dörtlü seçimlerini üretip
// doğrusal olanları ayıklayarak sayar.
"use strict";
const S = {};
const basamaklar = (N, b) => { const d = []; while (N > 0) { d.push(N % b); N = Math.floor(N / b); } return d; };
S["mat-9-abakus-taban"] = (s) => {
  const kk = s.kurgu || 1, deger = (dz, b) => dz.reduce((t, r) => t * b + r, 0);
  if (kk === 1) return deger([s.c2, s.c1, s.c0], s.b);
  if (kk === 2) return basamaklar(s.N, s.b).reduce((t, r) => t + r, 0);
  if (kk === 3) return deger([s.c3, s.c2, s.c1, s.c0], s.b);
  if (kk === 4) { for (let b = 2; b <= 50; b++) if (deger([1, 1, 1], b) === s.N) return b; return NaN; }
  return deger([s.b - 1, s.b - 1, s.b - 1], s.b);
};
// noktalar: d₁ üzerinde (i, 0), d₂ üzerinde (j, 1); çemberde açılarla
const iki = (m, n) => [...Array.from({ length: m }, (_, i) => [i, 0]), ...Array.from({ length: n }, (_, j) => [j + 0.5, 1])];
const cember = (n) => Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]);
const dogrusal = (a, b, c) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < 1e-9;
const uclu = (P) => { let n = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (let k = j + 1; k < P.length; k++) if (!dogrusal(P[i], P[j], P[k])) n++; return n; };
S["mat-10-nokta-sayma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return uclu(iki(s.m, s.n));
  if (kk === 2) { // farklı doğrular: her ikili için doğruyu (eğim, kesişim) olarak kaydet
    const P = iki(s.m, s.n), g = new Set();
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const [a, b] = [P[i], P[j]], dx = b[0] - a[0], dy = b[1] - a[1]; const key = dy === 0 ? "y" + a[1] : (dx / dy).toFixed(6) + ":" + (a[0] - (a[1] * dx) / dy).toFixed(6); g.add(key); }
    return g.size;
  }
  if (kk === 3) return uclu(cember(s.n));
  if (kk === 4) { let n = 0; const P = cember(s.n); for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) n++; return n; }
  // dörtgen: d₁'den 2, d₂'den 2 (üç noktası doğrusal olmayan dörtlüler)
  const P = iki(s.m, s.n); let n = 0;
  for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) for (let c = b + 1; c < P.length; c++) for (let d = c + 1; d < P.length; d++) { const Q = [P[a], P[b], P[c], P[d]]; if (![[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].some(([x, y, z]) => dogrusal(Q[x], Q[y], Q[z]))) n++; }
  return n;
};
module.exports = S;
