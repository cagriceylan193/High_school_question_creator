// Matematik · 10. sınıf çapraz tablo kalıpları (questions/matematik-10-istatistik.js) için bağımsız çözümler:
// tablo satır/sütun dizileri olarak kurulur; toplamlar, koşullu oranlar ve bağımsızlıkta beklenen sayılar
// dizilerden yeniden hesaplanır.
"use strict";
const S = {};
const top = (a) => a.reduce((t, x) => t + x, 0);
S["mat-10-capraz-tablo"] = (s) => {
  const k = s.kurgu || 1, G = [s.g1, s.g2, s.g3], E = [s.e1, s.e2, s.e3], sut = (i) => G[i] + E[i], N = top(G) + top(E);
  if (k === 1) return top(G) - G[1] - G[2];
  if (k === 2) return sut(1);
  if (k === 3) return (100 * sut(0)) / N;
  if (k === 4) return (100 * G[0]) / sut(0);
  return (100 * (top(E) - E[0] - E[2])) / top(E);
};
S["mat-10-capraz-tablo-iliski"] = (s) => {
  const k = s.kurgu || 1, R = [[s.a, s.b], [s.c, s.d]], sat = (i) => top(R[i]), sut = (j) => R[0][j] + R[1][j], N = sat(0) + sat(1);
  if (k === 1) return (100 * R[0][0]) / sat(0);
  if (k === 2) return sat(0) - R[0][0];
  if (k === 3) return (100 * R[1][0]) / sat(1) - (100 * R[0][0]) / sat(0);
  if (k === 4) return (sat(0) * sut(0)) / N;
  return sut(0) - R[1][0];
};
module.exports = S;
