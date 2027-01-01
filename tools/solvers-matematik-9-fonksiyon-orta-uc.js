// Matematik · 9. sınıf orta fonksiyon (questions/matematik-9-fonksiyon-orta-uc.js) için bağımsız çözümler:
// parçalı kuralları doğrudan uygular, işaret sorularında tam sayıları tek tek dener, dönüşümleri noktaları kaydırarak hesaplar.
"use strict";
const S = {};
const ara = (lo, hi, f) => { for (let x = lo; x <= hi; x++) if (f(x)) return x; return NaN; };
S["mat-9-parcali-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => (x < s.c ? s.a * x + s.b : x + s.d); return f(s.c - 1) + f(s.c + 1); }
  if (k === 2) { const f = (x) => (x <= s.c ? s.m1 * x + s.n1 : s.m1 * s.c + s.n1 + s.m2 * (x - s.c)); return f(s.c + 2); }
  if (k === 3) { let t = 0, ucret = s.F; for (t = s.s + 1; t <= s.t; t++) ucret += s.e; return ucret; }
  if (k === 4) { const f = (x) => (x < s.c ? s.a * x - s.b : s.p * x + s.q); return ara(-100, 100, (x) => f(x) === s.yv); }
  return ara(-200, 200, (kk) => s.a * s.c + kk === s.c + s.d);
};
S["mat-9-isaret-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara(-100, 100, (x) => s.a * x - s.b > 0);
  if (k === 2) { let c = 0; for (let x = -5; x <= 10; x++) if (s.m1 * x + s.n1 > s.m2 * x + s.n2) c++; return c; }
  if (k === 3) { let c = 0; for (let x = -50; x <= 50; x++) if ((x - s.p) * (x - s.q) < 0) c++; return c; }
  if (k === 4) return ara(0, 100, (t) => s.T0 - s.r * t < 0);
  let t = 0; for (let x = -50; x <= 50; x++) if (s.a - x >= 0 && x - s.b >= 0) t += x; return t;
};
S["mat-9-dogru-donusum-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const g = (x) => s.m * x + s.n + s.k; return (g(1) - g(0)) + g(0); }
  if (k === 2) { const g = (x) => x - s.h; return g(s.a); }
  if (k === 3) return s.k * s.m * s.c - s.m * s.c;
  if (k === 4) { const f = (x) => s.m * x + s.n, g = (x) => f(-x); return g(s.p); }
  const f = (x) => s.m * x + s.n, g = (x) => f(x - s.h) + s.k; return g(s.a);
};
module.exports = S;
