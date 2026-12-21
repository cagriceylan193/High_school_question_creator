// Matematik · 9. sınıf küp yapıları ve en kısa yol (questions/matematik-9-kati-yol.js) için bağımsız çözümler:
// yapıyı birim küplere açıp dışa bakan yüzleri tek tek sayarak, en kısa yolu açılımda iki nokta arası uzaklık olarak
// ve cisim köşegenini üç boyutlu koordinatla ölçerek (π = 3).
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kupKume = (s) => { const H = [[s.u1, s.u2, s.u3], [s.w1, s.w2, s.w3]], K = new Set(); H.forEach((r, i) => r.forEach((h, j) => { for (let z = 0; z < h; z++) K.add([j, i, z].join(",")); })); return K; };
S["mat-9-kup-yapi"] = (s) => {
  const kk = s.kurgu || 1, K = kupKume(s), n = K.size;
  if (kk === 1) return n;
  if (kk === 2) { let yuz = 0; for (const c of K) { const [x, y, z] = c.split(",").map(Number); for (const [dx, dy, dz] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) if (!K.has([x + dx, y + dy, z + dz].join(","))) yuz++; } return yuz; }
  if (kk === 3) { let m = 0; for (const c of K) m = Math.max(m, +c.split(",")[2] + 1); return 6 * m - n; }
  if (kk === 4) { const gor = new Set(); for (const c of K) { const [x, , z] = c.split(","); gor.add(x + "," + z); } return gor.size; }
  return n * s.e ** 3;
};
const uz = (P, Q) => Math.hypot(...P.map((p, i) => p - Q[i]));
S["mat-9-en-kisa-yol"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const t = [[2, 4, 8], [3, 5, 6], [5, 7, 5], [4, 5, 12], [6, 9, 8], [7, 5, 9]][s.i - 1].map((v) => v * s.k); return yuv(uz([0, 0], [t[0] + t[1], t[2]])); }
  if (kk === 2) { const r = [1, 2, 4, 3, 5][s.i - 1], h = [8, 5, 7, 24, 16][s.i - 1]; return yuv(uz([0, 0], [2 * 3 * r, h])); }
  if (kk === 3) { const r = [1, 2, 3, 5, 7][s.i - 1], h = [4, 8, 12, 8, 20][s.i - 1]; return yuv(uz([0, 0], [3 * r, h])); }
  if (kk === 4) { const t = [[1, 2, 2], [2, 3, 6], [1, 4, 8], [2, 6, 9], [4, 4, 7], [3, 4, 12], [2, 10, 11], [6, 6, 7]][s.i - 1].map((v) => v * s.k); return yuv(uz([0, 0, 0], t)); }
  const r = [1, 1, 2, 2, 3][s.i - 1], h = [5, 16, 7, 10, 15][s.i - 1]; return yuv(uz([0, 0], [2 * 2 * 3 * r, h]));
};
module.exports = S;
