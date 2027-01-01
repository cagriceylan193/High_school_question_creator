// Matematik · questions/matematik-10-veri-iki-kolay.js için bağımsız çözümler: her kurgunun tablosu ya da grafiği
// satır × sütun dizisi olarak kurulur; sorulan toplam, fark ya da yüzde bu diziden satır ve sütun taranarak bulunur.
"use strict";
const S = {};
const sut = (M, j) => M.reduce((t, r) => t + r[j], 0);
const sat = (M, i) => M[i].reduce((t, x) => t + x, 0);
const hep = (M) => M.reduce((t, r) => t + r.reduce((a, b) => a + b, 0), 0);

S["mat-10-capraz-okuma-kolay"] = (s) => {
  if (s.kurgu === 1) return sut([[s.s1, s.b1], [s.s2, s.b2]], 0);
  if (s.kurgu === 2) { const M = [[s.e1, s.e2], [s.k1, s.k2]]; return M[1][1] - M[1][0]; }
  if (s.kurgu === 3) { const yetiskinToplam = s.e2 + s.p2; return yetiskinToplam - s.e2; }
  if (s.kurgu === 4) return sut([[s.r1, s.d1, s.c1], [s.r2, s.d2, s.c2]], 2);
  const M = [[s.a1, s.k1], [s.a2, s.n2 - s.a2]]; return (100 * M[1][0]) / sat(M, 1);
};
S["mat-10-kosullu-yuzde-kolay"] = (s) => {
  if (s.kurgu === 1) { const M = [[s.c1, s.n1 - s.c1], [s.c2, s.n2 - s.c2]]; return (100 * M[0][0]) / sat(M, 0); }
  if (s.kurgu === 2) { const M = [[s.m1, s.z1], [s.m2, s.n2 - s.m2]]; return (100 * M[1][1]) / sat(M, 1); }
  if (s.kurgu === 3) { const M = [[s.e1, s.e2], [s.b1, s.n - s.e2]]; return (100 * M[0][1]) / sut(M, 1); }
  if (s.kurgu === 4) return Math.round((s.n * s.p) / 100);
  const M = [[s.b1, s.n1 - s.b1], [s.b2, s.n2 - s.b2]]; return (100 * M[0][0]) / sat(M, 0) - (100 * M[1][0]) / sat(M, 1);
};
S["mat-10-kumeli-grafik-kolay"] = (s) => {
  if (s.kurgu === 1) return sat([[s.a, s.c], [s.b, s.d]], 0);
  if (s.kurgu === 2) { const M = [[s.c1, s.c2], [s.y1, s.y2]]; return M[1][1] - M[1][0]; }
  if (s.kurgu === 3) { const M = [[s.o1, s.o2], [s.x1, s.x2]]; return (100 * sat(M, 0)) / hep(M); }
  if (s.kurgu === 4) { const M = [[s.o1, s.n1 - s.o1], [s.o2, s.n2 - s.o2]]; return (100 * M[0][0]) / sat(M, 0); }
  return s.n1 - s.i1;
};
module.exports = S;
