// Matematik · 10. sınıf kolay olasılık ve sayma (questions/matematik-10-olasilik-sayma-kolay-uc.js) için bağımsız çözümler:
// olasılık ağaçlarını 100 ya da 1000 eş olasılıklı duruma yayıp sayar; sayma sorularında bütün durumları listeler.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e12) / 1e12;
// 10 eşit parçalı iki (ya da üç) aşamalı deney: i < p ise birinci olay gerçekleşir
const iki = (f) => { let t = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (f(i, j)) t++; return r(t / 100); };
S["mat-10-agac-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return iki((i, j) => i < s.a && j < s.b);
  if (k === 2) return iki((i, j) => (i < s.a ? j < s.b : j < s.c));
  if (k === 3) return iki((i, j) => i >= s.a && j < s.c);
  if (k === 4) { const ab = iki((i, j) => i < s.a && j < s.b), a = iki((i) => i < s.a); return r(ab / a); }
  return iki((i, j) => i < s.a && j >= s.b);
};
S["mat-10-bagimsiz-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let t = 0, n = 0; for (let z = 1; z <= 6; z++) for (const p of ["T", "Y"]) { n++; if (z >= s.k && p === "T") t++; } return r(t / n); }
  if (k === 2) return iki((i, j) => i < s.a || j < s.b);
  if (k === 3) { for (let b = 0; b <= 10; b++) if (Math.abs(iki((i, j) => i < s.a && j < b) - s.a * s.b / 100) < 1e-12) return r(b / 10); return NaN; }
  if (k === 4) { let t = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) for (let l = 0; l < 10; l++) if (i < s.a && j < s.b && l < s.c) t++; return r(t / 1000); }
  return iki((i, j) => i < s.m && j < s.m);
};
S["mat-10-sayma-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let t = 0; for (let g = 0; g < s.g; g++) for (let p = 0; p < s.p; p++) for (let a = 0; a < s.a; a++) t++; return t; }
  if (k === 2) { let t = 0; for (let a = 1; a <= s.n; a++) for (let b = 1; b <= s.n; b++) for (let c = 1; c <= s.n; c++) if (a !== b && b !== c && a !== c) t++; return t; }
  if (k === 3) { let t = 0; for (let a = 0; a < s.n; a++) for (let b = 0; b < s.n; b++) if (a !== b) t++; return t; }
  if (k === 4) return s.a * s.b + s.c === 0 ? 0 : (() => { let t = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) t++; for (let i = 0; i < s.c; i++) t++; return t; })();
  const yol = (n) => (n < 0 ? 0 : n === 0 ? 1 : yol(n - 1) + yol(n - 2)); return yol(s.n);
};
module.exports = S;
