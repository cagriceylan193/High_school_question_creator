// Bağımsız çözümler: questions/fizik-kuvvet-k9p2.js (#188).
// Kuvvetler (x, y) bileşenleriyle tek tek toplanır, büyüklük bileşenlerden hesaplanır; bilinmeyenler
// denge denkleminden ikiye bölme ile bulunur. Kalıptaki formüller kopyalanmaz.
"use strict";
const S = {};
const top = (xs) => xs.reduce((a, b) => a + b, 0);
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
const vtop = (vs) => vs.reduce((p, q) => [p[0] + q[0], p[1] + q[1]], [0, 0]);
const boy = (v) => Math.sqrt(v[0] * v[0] + v[1] * v[1]);
const g = 10;
const UC = [null, [3, 4], [5, 12], [8, 15], [7, 24]];

// Dinamometre: yay kuvveti = (aşağı kuvvetler) − (diğer yukarı kuvvetler)
const yay = (asagi, yukari) => top(asagi) - top(yukari);
S["fiz9-kuvvet-dinamometre-denge-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) return yay([s.m * g], []);
  if (k === 3) return kok((R) => 2 * R - s.m * g, 0, 1e4);
  if (k === 4) return yay([s.W], [s.P]);
  return yay([s.m1 * g, s.m2 * g], []);
};
S["fiz9-kuvvet-dinamometre-denge-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((m) => m * g - s.R, 0, 1e4) - 20;
  if (k === 2) return yay([s.d * g, s.m * g], []);
  if (k === 3) return yay([s.W], [s.R1]);
  if (k === 4) return kok((m) => yay([m * g], [s.P]) - s.R, 0, 1e4);
  return yay([s.m * g], [s.R]);
};
S["fiz9-kuvvet-dinamometre-denge-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((mw) => yay([s.m0 * g, mw * g], []) - s.R, 0, 1e4);
  if (k === 2) { const m = kok((x) => x * 1.6 - s.R, 0, 1e4); return m * g; }
  if (k === 3) return kok((R) => 2 * R - s.W - s.B, 0, 1e4);
  if (k === 4) return yay([s.W, s.M], [s.P]);
  return kok((m1) => yay([m1 * g, s.L], []) - s.U, 0, 1e4);
};

// Dik kuvvetler: vektör toplamı
const ab = (s) => [UC[s.t][0] * s.k, UC[s.t][1] * s.k];
S["fiz9-kuvvet-dik-kuvvetler-kolay"] = (s) => { const [a, b] = ab(s); return boy(vtop([[a, 0], [0, b]])); };
S["fiz9-kuvvet-dik-kuvvetler-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const [a, b] = ab(s); const R = boy([a, b]); return kok((F) => boy([a, F]) - R, 0, 1e5); }
  if (k === 2) { const [a, b] = ab(s); const R = boy([a, b]); return kok((F) => boy([F, b]) - R, 0, 1e5); }
  if (k === 3) return kok((F) => boy(vtop([[F, 0], [0, F]])) - s.R, 0, 1e5);
  if (k === 4) { const [a, b] = ab(s); return boy(vtop([[a, 0], [0, b]])); }
  const a = [3, 5][s.t - 1] * s.k, b = [2, 6][s.t - 1] * s.k;
  return boy(vtop([[a, 0], [0, b], [0, b]]));
};
S["fiz9-kuvvet-dik-kuvvetler-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 4) return kok((T) => boy(vtop([[T, 0], [0, T]])) - s.W, 0, 1e5);
  const [a, b] = ab(s);
  if (k === 1) return boy(vtop([[a + s.x, 0], [-s.x, 0], [0, b]]));
  if (k === 2) return boy(vtop([[a, 0], [0, b + s.x], [0, -s.x]]));
  if (k === 3) return boy(vtop([[a + s.x, 0], [-s.x, 0], [0, b + s.y], [0, -s.y]]));
  return boy(vtop([[a, 0], [0, b]]));
};


// Kareli kâğıt: vektörler kare cinsinden; katsayılarla toplanıp büyüklük × ölçek.
const KO = {
  1: [[[3, 0], [0, 4]], [[4, 0], [0, 3]], [[6, 0], [0, 8]], [[8, 0], [0, 6]]],
  2: [[[2, 0], [1, 4]], [[1, 0], [3, 3]], [[3, 0], [3, 8]], [[2, 0], [6, 6]]],
  3: [[[1, 2], [2, 2]], [[3, 1], [1, 2]], [[2, 3], [4, 5]], [[5, 2], [3, 4]]],
  4: [[[2, 1], [2, 2], [-1, 1]], [[1, 1], [2, -1], [1, 3]], [[2, 2], [2, 3], [2, 3]], [[3, 1], [3, 2], [2, 3]]],
  5: [[[2, 3], [1, 1]], [[1, 2], [3, 1]], [[3, 3], [3, 5]], [[4, 2], [4, 4]]],
};
const KZ = {
  1: [[[2, 1], [-1, 2], [3, 2], [-1, -1]], [[3, 2], [2, -1], [-2, 1], [1, 1]], [[2, 3], [3, 2], [-1, 1], [2, 2]], [[4, 1], [3, 2], [-1, 2], [2, 1]]],
  2: [[[1, 3], [2, 1]], [[3, 1], [1, 2]], [[2, 5], [4, 3]], [[3, 2], [5, 4]]],
  3: [[[1, 0], [1, 2]], [[2, 1], [1, 1]], [[2, 2], [2, 3]], [[4, 2], [2, 2]]],
  4: [[[4, 5], [1, 1]], [[5, 2], [1, -1]], [[5, 6], [-1, -2]], [[9, 7], [1, 1]]],
  5: [[[2, 3], [3, 3], [2, 2]], [[3, 1], [2, 3], [1, 1]], [[3, 4], [4, 5], [1, 1]], [[5, 2], [4, 5], [1, 1]]],
};
const katli = (vs, kat) => boy(vtop(vs.map((v, i) => [kat[i] * v[0], kat[i] * v[1]])));
S["fiz9-kuvvet-kareli-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return boy(vtop([[s.p, 0], [s.q, 0]])) * s.u;
  if (k === 2) return boy(vtop([[s.p, 0], [-s.q, 0]])) * s.u;
  if (k === 3) return boy(vtop([[s.p, 0], [-s.r, 0], [s.q, 0]])) * s.u;
  if (k === 4) return boy(vtop([[0, s.p], [0, -s.q]])) * s.u;
  return boy([[3, 4, 6, 8][s.t - 1], [4, 3, 8, 6][s.t - 1]]) * s.u;
};
S["fiz9-kuvvet-kareli-kuvvet-orta"] = (s) => katli(KO[s.kurgu][s.t - 1], [1, 1, 1]) * s.u;
S["fiz9-kuvvet-kareli-kuvvet-zor"] = (s) => {
  const k = s.kurgu, vs = KZ[k][s.t - 1];
  if (k === 1) return katli(vs, [1, 1, 1, 1]) * s.u;
  if (k === 2) { const M = katli(vs, [1, 1]); return kok((u) => M * u - s.R, 0, 1e4); }
  if (k === 3) return katli(vs, [1, 2]) * s.u;
  if (k === 4) return katli(vs, [1, -1]) * s.u;
  return katli(vs, [1, 1, -1]) * s.u;
};

module.exports = S;
