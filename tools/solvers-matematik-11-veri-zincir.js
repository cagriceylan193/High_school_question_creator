// Matematik · questions/matematik-11-veri-zincir.js için bağımsız çözümler: değerler tarama ile aranır, doğrular noktalardan yeniden kurulur,
// ortalamalar ve artık toplamları listelerden hesaplanır.
"use strict";
const S = {};
const dizi = (n, a = 0) => Array.from({ length: n }, (_, i) => a + i);
const ara = (a, b, k) => dizi(b - a + 1, a).find(k);
const top = (l) => l.reduce((p, q) => p + q, 0);
const yak = (p, q) => Math.abs(p - q) < 1e-7;
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);

S["mat-11-veri-zincir-kolay"] = (s) => {
  if (s.kurgu === 1) { const satis = dizi(s.x).reduce((t) => t + 10 * s.a, -10 * s.b), kulah = dizi(satis / 10).length; return dizi(s.c).reduce((t) => t + kulah, s.d); }
  if (s.kurgu === 2) { const b = ara(-2000, 2000, (n) => s.m * s.x1 + n + s.r === s.y1); return s.m * s.x2 + b; }
  if (s.kurgu === 3) { const hafta = ara(0, 100, (k) => 7 * k === s.g); return (s.m * hafta + s.n) * 10; }
  if (s.kurgu === 4) return Math.max(...dizi(200).filter((x) => s.m * x - s.n <= s.S));
  const tahmin = (x) => s.m * x + s.b, artik = s.yp - tahmin(s.p); return tahmin(s.q) + artik;
};
S["mat-11-veri-zincir-orta"] = (s) => {
  if (s.kurgu === 1) return ara(0, 60, (x) => { const X = [s.x1, s.x2, s.x3, s.x4, x], Y = [s.y1, s.y2, s.y3, s.y4, s.y5]; return yak(top(Y) / 5, (s.m * top(X)) / 5 + s.n); });
  if (s.kurgu === 2) { const yas = ara(0, 500, (x) => s.a * x + s.b === s.C); return s.c * yas + s.d; }
  if (s.kurgu === 3) return ara(1, 100, (t) => s.m * (s.p + t) - s.n > s.S);
  if (s.kurgu === 4) { const z = dizi(s.h - s.L + 1, s.L).map((x) => s.k * (s.m * x + s.n)); return Math.max(...z) - Math.min(...z); }
  const gercek = ara(0, 5000, (y) => yak((s.c * y) / 10 + s.d, s.G)); return gercek - (10 * s.a * s.x - 10 * s.b);
};
S["mat-11-veri-zincir-zor"] = (s) => {
  if (s.kurgu === 1) { const d = dogru(s.x1, s.y1 - s.r1, s.x2, s.y2 + s.r2); return s.f * d(s.q); }
  if (s.kurgu === 2) { const xm = (s.N * s.xo - s.X) / (s.N - 1), ym = (s.N * s.yo - s.Y) / (s.N - 1); return dogru(xm, ym, s.K1, s.K2)(s.X) - s.Y; }
  if (s.kurgu === 3) return dizi(s.R - s.L + 1, s.L).filter((x) => Math.abs(s.m * x + s.n - (s.m2 * x + s.n2)) <= s.D).length;
  if (s.kurgu === 4) { const X = [s.x1, s.x2, s.x3, s.x4], Y = [s.y1, s.y2, s.y3, s.y4]; const b = ara(-500, 500, (n) => yak(top(X.map((x, i) => Y[i] - s.m * x - n)) + s.r, 0)); return s.m * s.x5 + b + s.r; }
  const tahmin = Math.round((s.m * (s.X / 60) + s.n) * 1000); return s.G - tahmin;
};
const yp = (s) => {
  if (s.kurgu === 1) { const y = s.a * s.x - s.b, z = y / (2 * s.c), stok = (s.a * s.T - s.b) / (2 * s.c); return [y, z, ara(0, 100, (x) => yak((s.a * x - s.b) / (2 * s.c), stok))]; }
  if (s.kurgu === 2) { const Y = [s.y1, s.y2, s.y3, s.y4], art = Y.map((y, i) => y - (s.m * 2 * (i + 1) + s.n)); return [art[2], top(art), ara(-200, 200, (b) => top(Y.map((y, i) => y - s.m * 2 * (i + 1) - b)) === 0)]; }
  if (s.kurgu === 3) { const xm = (s.N * (s.u + s.e) - (s.u + s.N * s.e)) / (s.N - 1), ym = (s.N * (s.w + s.g) - (s.w + s.N * s.g)) / (s.N - 1); return [xm, ym, dogru(xm, ym, xm + 1, ym + s.m)(s.q)]; }
  if (s.kurgu === 4) { const A = (x) => s.m1 * x + s.n1, B = (x) => s.m2 * x + s.n2, r = [A(s.q), B(s.q)].map((t) => s.G - t); return [ara(0, 100, (x) => A(x) === B(x)), A(s.q) - B(s.q), Math.abs(r[0]) < Math.abs(r[1]) ? r[0] : r[1]]; }
  const f = (x) => s.m * x + s.n; return [f(s.x), f(24) - f(12), ara(0, 100, (x) => f(x) === s.m * s.h + s.n)];
};
S["yazili-mat-11-veri-zincir"] = { parts: { 0: (s) => yp(s)[0], 1: (s) => yp(s)[1], 2: (s) => yp(s)[2] } };
module.exports = S;
