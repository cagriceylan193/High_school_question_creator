// Matematik · questions/matematik-10-veri-iki-iliski.js için bağımsız çözümler: tablolar satır × sütun dizisi olarak
// kurulur; "ilişki yok" koşulu satır oranlarının eşitliği olarak yazılır ve eksik hücre 0'dan başlayan taramayla bulunur.
"use strict";
const S = {};
const sat = (M, i) => M[i].reduce((t, x) => t + x, 0);
const sut = (M, j) => M.reduce((t, r) => t + r[j], 0);
const esit = (x, y) => Math.abs(x - y) < 1e-9;
const tara = (g, ust = 5000) => { for (let x = 0; x <= ust; x++) if (g(x)) return x; return NaN; };

S["mat-10-iki-degisken-kolay"] = (s) => {
  if (s.kurgu === 1) { const M = [[s.i1, s.t1], [s.i2, s.t2]]; return sut(M, 0) - sut(M, 1); }
  if (s.kurgu === 2) { const M = [[s.a1, s.b1], [s.a2, s.T - s.a1 - s.b1 - s.a2]]; return (100 * sat(M, 0)) / (sat(M, 0) + sat(M, 1)); }
  if (s.kurgu === 3) { const M = [[s.b1, s.k1], [s.b2, s.n - s.k1]]; return (100 * M[0][1]) / sut(M, 1); }
  if (s.kurgu === 4) { const N = s.a + s.b + s.c + s.d; return tara((x) => s.a + s.b + s.c + x === N); }
  return s.t2 - s.a2;
};
S["mat-10-iliski-yok-zor"] = (s) => {
  if (s.kurgu === 1) { const u1 = s.a, k1 = s.a * s.r, u2 = s.a * s.m; return tara((x) => esit(k1 / (u1 + k1), x / (u2 + x))); }
  if (s.kurgu === 2) { const e1 = (s.n1 * s.p) / 100; return tara((x) => esit((x - e1) / s.n2, e1 / s.n1)); }
  if (s.kurgu === 3) { const a = (s.n1 * s.p) / 100; return tara((x) => esit((s.e2 + x) / s.n2, a / s.n1)); }
  if (s.kurgu === 4) { const T = ((s.n1 + s.n2) * s.p) / 100; return tara((x) => esit((T - x) / s.n1, x / s.n2)); }
  const p1 = (100 * ((s.n1 * s.p1) / 100)) / s.n1; return tara((x) => esit(p1 - (100 * x) / s.n2, s.d));
};
S["mat-10-iki-yonlu-karsilastir-orta"] = (s) => {
  if (s.kurgu === 1) return (s.n1 * s.p1) / 100 - (s.n2 * s.p2) / 100;
  if (s.kurgu === 2) { const M = [[s.n1 - (s.n1 * s.p1) / 100, (s.n1 * s.p1) / 100], [s.n2 - (s.n2 * s.p2) / 100, (s.n2 * s.p2) / 100]]; return (100 * M[0][1]) / sut(M, 1); }
  if (s.kurgu === 3) { const M = [[s.e1, s.n1 - s.e1], [s.e2, s.n2 - s.e2]]; return (100 * M[0][0]) / sat(M, 0) - (100 * M[1][0]) / sat(M, 1); }
  if (s.kurgu === 4) { const satir1 = s.a + s.b, sutun2 = s.b + s.d, x12 = tara((x) => s.a + x === satir1); return tara((x) => x12 + x === sutun2); }
  return (s.n1 * s.p1) / 100 + (s.n2 * s.p2) / 100;
};
module.exports = S;
