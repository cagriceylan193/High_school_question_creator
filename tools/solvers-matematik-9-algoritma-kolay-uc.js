// Matematik · 9. sınıf kolay algoritma (questions/matematik-9-algoritma-kolay-uc.js) için bağımsız çözümler:
// sözde kodu ve akış şemasını satır satır çalıştırır, listeleri baştan sona dolaşır.
"use strict";
const S = {};
S["mat-9-sozde-kod-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let t = s.b; for (let i = 1; i <= s.n; i++) t = t + s.a; return t; }
  if (k === 2) { const v = s.g; let y; if (v % 2 === 0) y = v / 2; else y = 3 * v + 1; return y; }
  if (k === 3) { let v = s.a, c = 0; while (v < s.L) { v = 2 * v; c = c + 1; } return c; }
  if (k === 4) { let a = s.p, b = s.q; const c = a; a = b; b = c; a = a + 2 * b; return a; }
  let c = 0; for (let i = 1; i <= s.n; i++) if (i % s.m === s.r) c = c + 1; return c;
};
S["mat-9-akis-kolay"] = (s) => {
  const k = s.kurgu || 1, F = (a) => { a = s.p * a; a = a - s.q; return a; };
  if (k === 1) return F(s.a);
  if (k === 2) { for (let a = -100; a <= 1000; a++) if (F(a) === s.y) return a; return NaN; }
  if (k === 3) { let a = s.a; if (a > s.T) a = 2 * a; else a = a + s.T; return a; }
  if (k === 4) { let a = s.a, n = 0; do { a = a + s.d; n = n + 1; } while (!(a >= s.H)); return n; }
  let a = s.a, b = s.b; if (!(a > b)) { const t = a; a = b; b = t; } return 2 * a - b;
};
S["mat-9-liste-kural-kolay"] = (s) => {
  const k = s.kurgu || 1, L = [s.l1, s.l2, s.l3, s.l4, s.l5, s.l6, s.l7, s.l8];
  if (k === 1) return L.map((v) => v + s.a).filter((v) => v % 2 === 0).length;
  if (k === 2) return L.filter((_, i) => i % 2 === 0).reduce((t, v) => t + v, 0);
  if (k === 3) { let b = L[0], m = L[0]; for (const v of L) { if (v > b) b = v; if (v < m) m = v; } return b - m; }
  if (k === 4) { let c = 0; for (let i = 1; i < L.length; i++) if (L[i] > L[i - 1]) c++; return c; }
  return L.filter((v) => v % s.k === 0).reduce((t, v) => t + v, 0);
};
module.exports = S;
