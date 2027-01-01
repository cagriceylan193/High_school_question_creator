// Matematik · questions/matematik-11-veri-parca.js için bağımsız çözümler: model gün gün yürütülür, kesişimler ikiye
// bölmeyle, ortalamalar toplayarak, eksik değerler deneyerek bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return (a + b) / 2; };
const ort = (l) => l.reduce((t, x) => t + x, 0) / l.length;
const top = (l) => l.reduce((t, x) => t + x, 0);
// birim birim ilerleyen parçalı model: x tam sayı, parcalar [[son x, eğim], …]
const yurut = (n, parcalar, x) => { let y = n; for (let t = 1; t <= x; t++) y += parcalar.find(([son]) => t <= son)[1]; return y; };
// iki noktadan doğru
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);

S["mat-11-veri-parca-kolay"] = (s) => {
  if (s.kurgu === 1) return yurut(s.n, [[s.e, s.m1], [99, s.m2]], s.X);
  if (s.kurgu === 2) return (s.m1 * s.X + s.n1) - (s.m2 * s.X + s.n2);
  if (s.kurgu === 3) return yuv(kok((x) => s.m1 * x + s.n1 - (s.m2 * x + s.n2), 0, 500), 5);
  if (s.kurgu === 4) { const a = dogru(0, s.n, s.e, s.y1), b = dogru(s.e, s.y1, s.X, s.y2); return yuv((a(1) - a(0)) - (b(1) - b(0)), 5); }
  return Math.min(Math.abs(s.Y - (s.m * s.X + s.n1)), Math.abs(s.Y - (s.m * s.X + s.n2)));
};
S["mat-11-veri-parca-orta"] = (s) => {
  if (s.kurgu === 1) { let x = 0; while (yurut(s.n, [[s.e, s.m1], [999, s.m2]], x) < s.Y) x++; return x; }
  if (s.kurgu === 2) { const ys = [s.y1, s.y2, s.y3, s.y4]; return yuv(kok((K) => s.m * ort([s.x1, s.x2, s.x3, K]) + s.n - ort(ys), -100, 200), 5); }
  if (s.kurgu === 3) return yuv(kok((e) => s.n + s.m1 * e + s.m2 * (s.X - e) - s.Y, -50, 100), 5);
  if (s.kurgu === 4) { const a = kok((x) => s.m1 * x + s.n1 - s.Y, -100, 100), b = kok((x) => s.m2 * x + s.n2 - s.Y, -100, 100); return yuv(b - a, 5); }
  const ic = s.m * s.k, birlesik = dogru(s.x1, s.y1, s.x2, s.y2); return yuv(ic - (birlesik(s.k) - birlesik(0)), 5);
};
S["mat-11-veri-parca-zor"] = (s) => {
  if (s.kurgu === 1) { const p = (x) => s.m1 * x + s.n1, q = (x) => s.m2 * x + s.n2, e = kok((x) => p(x) - q(x), -10, 100), m = (x) => (x <= e ? p(x) : q(x)); return m(s.a) + m(s.b); }
  if (s.kurgu === 2) {
    const xa = [s.x, s.x + 2, s.x + 4], xb = [s.x + 1, s.x + 3, s.x + 5], ra = [s.g + s.i, s.g - s.i, s.g], rb = [-s.g + s.j, -s.g - s.j, -s.g];
    const A = xa.map((x, k) => [x, s.m * x + s.c + ra[k]]), B = xb.map((x, k) => [x, s.m * x + s.c + rb[k]]);
    const art = (c, l) => top(l.map(([x, y]) => y - s.m * x - c)), c = kok((c) => -art(c, [...A, ...B]), -100, 200);
    return yuv(art(c, A), 4);
  }
  if (s.kurgu === 3) { const I = dogru(0, s.n1, 2, s.n1 + 2 * s.m1), II = dogru(0, s.n2, 2, s.n2 + 2 * s.m2); return yuv(kok((x) => II(x) - I(s.X), -100, 200), 5); }
  if (s.kurgu === 4) {
    const xs = [s.c - s.a, s.c + s.a, s.c - s.b, s.c + s.b], ys = [s.yo - s.m * s.a + s.p, s.yo + s.m * s.a - s.p, s.yo - s.m * s.b - s.p, s.yo + s.m * s.b + s.p];
    const nB = kok((n) => s.m * ort(xs) + n - ort(ys), -500, 500); return yuv(s.m * s.X + nB, 4);
  }
  const p = dogru(0, s.n, s.a, s.n + s.m1 * s.a), q = dogru(s.b, s.yb, s.c, s.yc); return yuv(kok((x) => p(x) - q(x), -50, 100), 5);
};
const artik = (s) => { const xa = [s.x, s.x + 2, s.x + 4], xb = [s.x + 1, s.x + 3, s.x + 5], f = (x) => s.m * x + s.n;
  return { A: xa.map((x, k) => f(x) + [s.a, -s.b, s.c][k] - f(x)), B: xb.map((x, k) => f(x) + [-s.d, s.b, -s.a][k] - f(x)) }; };
const yazma = (s) => (x) => yurut(s.n, [[s.e, s.m1], [99, s.m2]], x);
S["yazili-mat-11-veri-parca"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yurut(s.n1, [[99, s.m1]], s.X);
    if (s.kurgu === 2) { const p = dogru(0, s.n, s.e, s.y1); return yuv(p(1) - p(0), 5); }
    if (s.kurgu === 3) return top(artik(s).A);
    if (s.kurgu === 4) { const y = yazma(s), d = [2, 3, 4, 5, 6, 7].map((x) => y(x) - y(x - 1)); return d[0] - d[d.length - 1]; }
    return yurut(s.n, [[99, s.m1]], s.a);
  },
  1: (s) => {
    if (s.kurgu === 1) { const a = (x) => s.m1 * x + s.n1, b = (x) => s.m2 * x + s.n2; return (a(s.X + s.k) - a(s.X)) - (b(s.X + s.k) - b(s.X)); }
    if (s.kurgu === 2) return yuv(dogru(s.e, s.y1, s.e + s.u, s.y2)(s.X), 5);
    if (s.kurgu === 3) return Math.abs(top(artik(s).B));
    if (s.kurgu === 4) { const y = yazma(s); let x = 2; while (y(x + 1) - y(x) === s.m1) x++; return x; }
    return yurut(s.n, [[s.a, s.m1], [s.b, s.m2], [99, s.m3]], s.b);
  },
  2: (s) => {
    if (s.kurgu === 1) return Math.min(Math.abs(s.Y - (s.m1 * s.X + s.n1)), Math.abs(s.Y - (s.m2 * s.X + s.n2)));
    if (s.kurgu === 2) return yuv(dogru(0, s.n, s.e, s.y1)(s.X) - dogru(s.e, s.y1, s.e + s.u, s.y2)(s.X), 5);
    if (s.kurgu === 3) { const A = artik(s).A; return Math.max(...A) - Math.min(...A); }
    if (s.kurgu === 4) return yazma(s)(s.X);
    return yurut(s.n, [[s.a, s.m1], [s.b, s.m2], [99, s.m3]], s.X);
  },
} };
module.exports = S;
