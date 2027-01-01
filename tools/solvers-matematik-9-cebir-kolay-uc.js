// Matematik · 9. sınıf kolay cebir (questions/matematik-9-cebir-kolay-uc.js) için bağımsız çözümler:
// işlemleri doğrudan yapar, denklemleri bilinmeyeni tek tek deneyerek çözer, ifadeleri değişkenleri yerine koyarak hesaplar.
"use strict";
const S = {};
const ara = (lo, hi, f) => { for (let x = lo; x <= hi; x++) if (f(x)) return x; return NaN; };
S["mat-9-dagilma-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.a * s.b + s.a * s.c;
  if (k === 2) return s.a * s.b - s.a * s.c;
  if (k === 3) return 99 * s.n;
  if (k === 4) { let t = 0; for (let i = 0; i < s.p + s.q; i++) t += s.a; return t; }
  return 25 * s.n * 4;
};
S["mat-9-denklem-model-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara(-100, 1000, (x) => s.m * x + s.c === s.T);
  if (k === 2) return ara(0, 200, (x) => x + x + s.d === s.S);
  if (k === 3) { const n = ara(0, 1000, (n) => n + (n + 1) + (n + 2) === s.S); return n + 2; }
  if (k === 4) { let p = s.b, g = 0; while (p < s.T) { p += s.a; g++; } return g; }
  return ara(1, 500, (x) => 2 * (x + s.k * x) === s.P);
};
S["mat-9-ifade-yazma-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.p * s.x1 + s.q * s.y1;
  if (k === 2) return 2 * (s.a + 3);
  if (k === 3) { const x = s.n; return x + (x + s.d) + x + (x + s.d); }
  if (k === 4) return (s.a + s.b) ** 2 - s.a ** 2;
  return (s.n - 2) + s.n + (s.n + 2);
};
module.exports = S;
