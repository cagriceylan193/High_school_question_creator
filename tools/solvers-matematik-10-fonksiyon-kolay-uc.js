// Matematik · 10. sınıf kolay fonksiyon (questions/matematik-10-fonksiyon-kolay-uc.js) için bağımsız çözümler:
// tanım kümesini eleman eleman dolaşır, parabolü tam sayı noktalarda tarar, doğrusal modelleri adım adım ilerletir.
"use strict";
const S = {};
const ara = (lo, hi, f) => { for (let x = lo; x <= hi; x++) if (f(x)) return x; return NaN; };
S["mat-10-fonksiyon-sema-kolay"] = (s) => {
  const k = s.kurgu || 1, A = (n) => Array.from({ length: n }, (_, i) => i + 1), g = (x) => s.m * x + s.c;
  if (k === 1) return [...new Set(A(s.n).map(g))].reduce((t, y) => t + y, 0);
  if (k === 2) { const e = (s.m * s.q + s.c - (s.m * s.p + s.c)) / (s.q - s.p); let y = s.m * s.q + s.c; for (let x = s.q; x < s.r; x++) y += e; return y; }
  if (k === 3) return [...new Set([-2, -1, 0, 1, 2].map((x) => x * x + s.c))].reduce((t, y) => t + y, 0);
  if (k === 4) return ara(1, 9, (x) => g(x) === s.yv);
  return A(s.n).filter((x) => g(x) > s.k).length;
};
S["mat-10-karesel-oteleme-kolay"] = (s) => {
  const k = s.kurgu || 1, g = (x) => (x - s.h) ** 2 + s.k;
  if (k === 1) { let bx = 0; for (let x = -50; x <= 50; x++) if (g(x) < g(bx)) bx = x; return bx + g(bx); }
  if (k === 2) { const a = ara(-50, 50, (a) => a * s.p * s.p + s.k === s.q); return a + s.k; }
  if (k === 3) return ara(s.h, 200, (t) => g(t) === s.yv);
  if (k === 4) return g(0);
  let t = 0; for (let x = -50; x <= 50; x++) if (g(x) === s.m) t += x; return t;
};
S["mat-10-dogrusal-ters-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const ters = (y) => ara(-100, 1000, (t) => s.a * t + s.b === y); return ters(s.y1) + ters(s.y2); }
  if (k === 2) return ara(0, 1000, (kg) => s.c + s.p * kg === s.B);
  if (k === 3) { const e = (s.m * 1 + s.c) - (s.m * 0 + s.c), y0 = s.c; return ara(-100, 1000, (t) => y0 + e * t === s.yv); }
  if (k === 4) return ara(-1000, 1000, (b) => s.a * s.q + b === s.pv);
  return ara(0, 1000, (x) => s.a1 + s.b1 * x === s.a2 + s.b2 * x);
};
module.exports = S;
