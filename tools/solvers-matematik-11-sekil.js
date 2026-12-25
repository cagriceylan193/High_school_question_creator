// Matematik · 10-11. sınıf birim çember, ızgara yolları ve fraktallar (questions/matematik-11-sekil.js) için bağımsız
// çözümler: açıyı noktadan atan2 ile bulup Math.sin/cos/tan ile oranları hesaplayarak, ızgara yollarını dinamik
// programlamayla tek tek sayarak ve fraktalı adım adım kurup parça sayarak / uzunluk ve alanı güncelleyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const UC = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
S["mat-11-birim-cember"] = (s) => {
  const kk = s.kurgu || 1, [a0, b0, c] = UC[s.i - 1], A = s.s === 1 ? b0 : a0, B = s.s === 1 ? a0 : b0;
  const isaret = [[-1, 1], [1, 1], [-1, -1], [1, -1], [-1, 1]][kk - 1], al = Math.atan2((isaret[1] * B) / c, (isaret[0] * A) / c);
  if (kk === 1) return Math.sin(al);
  if (kk === 2 || kk === 3) return Math.tan(al);
  if (kk === 4) return Math.cos(al);
  return Math.sin(al) - Math.cos(al);
};
const yollar = (m, n, yasak) => { const W = []; for (let i = 0; i <= m; i++) { W.push([]); for (let j = 0; j <= n; j++) { if (i === 0 && j === 0) { W[i][j] = 1; continue; } let t = 0; if (i > 0 && !(yasak && yasak(i - 1, j, i, j))) t += W[i - 1][j]; if (j > 0 && !(yasak && yasak(i, j - 1, i, j))) t += W[i][j - 1]; W[i][j] = t; } } return W[m][n]; };
S["mat-10-grid-yol"] = (s) => {
  const kk = s.kurgu || 1, m = s.m, n = s.n, p = s.p, q = s.q;
  const top = yollar(m, n), C = (i, j) => i === p && j === q, icC = top - yollar(m, n, (a, b, c, d) => C(a, b) || C(c, d));
  if (kk === 1) return top;
  if (kk === 2) return icC;
  if (kk === 3) return top - icC;
  if (kk === 4) return yollar(m, n, (a, b, c, d) => a === p && b === q && c === p + 1 && d === q);
  return icC / top;
};
S["mat-11-fraktal-dizi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let ucgen = 1; for (let a = 1; a < s.k; a++) ucgen *= 3; return ucgen; }
  if (kk === 2) { let ken = 2 ** s.j; for (let a = 1; a < s.n; a++) ken /= 2; return yuv(ken); }
  if (kk === 3) { let parca = 3, uz = (27 * s.u) / 3; for (let a = 1; a < s.n; a++) { parca *= 4; uz /= 3; } return yuv(parca * uz); }
  if (kk === 4) { let p = 1; for (let a = 0; a < s.n; a++) p *= 2; return p; }
  let alan = 64 * s.u; for (let a = 1; a < s.n; a++) alan -= alan / 4; return yuv(alan);
};
module.exports = S;
