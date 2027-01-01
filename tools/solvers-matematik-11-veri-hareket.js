// Matematik · questions/matematik-11-veri-hareket.js için bağımsız çözümler: hareket saniye saniye ya da adım adım
// yürütülür, doğrular ölçümlerden yeniden kurulur, hedefler deneyerek bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ilk = (kosul, n = 0) => { while (!kosul(n)) { n++; if (n > 1000000) return NaN; } return n; };
const top = (l) => l.reduce((t, x) => t + x, 0);
const ort = (l) => top(l) / l.length;
// iki noktadan geçen doğru
const iki = (a, b) => { const m = (b[1] - a[1]) / (b[0] - a[0]); return (x) => a[1] + m * (x - a[0]); };

S["mat-11-veri-hareket-kolay"] = (s) => {
  if (s.kurgu === 1) { let yol = 0; for (let t = s.a; t < s.b; t++) yol += s.v; return yol; }
  if (s.kurgu === 2) return Math.max(...[1, 2, 3, 4, 5].map((i) => (s["s" + i] * s["L" + i] * 100) / (s["s" + i] * 100)));
  if (s.kurgu === 3) return ilk((t) => s.v * t - s.q >= 0);
  if (s.kurgu === 4) return Math.max(...[1, 2, 3, 4, 5].map((i) => { const t = 10 * i, olculen = s.v * t + s.n + s["r" + i]; return Math.abs(olculen - (s.v * t + s.n)); }));
  let y = s.w === 1 ? s.p : s.q; const v = s.w === 1 ? s.a : s.b; for (let t = 0; t < s.X; t++) y += v; return y;
};
S["mat-11-veri-hareket-orta"] = (s) => {
  if (s.kurgu === 1) { const adim = ilk((k) => s.m * (k / 100) + 10 * s.n >= s.D - 1e-9); return adim - 100 * s.S; }
  if (s.kurgu === 2) return ilk((t) => s.y0 - (s.v * t + s.n) === -s.e);
  if (s.kurgu === 3) { const adim = ilk((k) => s.b * k >= 100 * s.D); return (adim * s.a) / 100; }
  if (s.kurgu === 4) { let say = 0; for (let t = 0; s.v * t <= s.D; t += s.k) say++; return say; }
  return ilk((x) => s.m * x + s.n > s.S, 1);
};
S["mat-11-veri-hareket-zor"] = (s) => {
  if (s.kurgu === 1) {
    const A = iki([10, s.p], [30, 3 * s.p]), B = iki([10, s.L - s.q], [30, s.L - 3 * s.q]);
    const t = ilk((k) => A(k / 100) >= B(k / 100) - 1e-9) / 100; return yuv(B(0) - B(t), 4);
  }
  if (s.kurgu === 2) { const x = ilk((k) => s.p * k + s.q === s.C); let yol = 0; for (let dk = 0; dk < s.t; dk++) yol += s.C * (s.r * x + s.s); return yol / 100; }
  if (s.kurgu === 3) { let say = 0; for (let m = 100; m <= 5000; m += 100) { const t = (m - s.n) / s.v; if (t >= s.a && t <= s.b) say++; } return say; }
  if (s.kurgu === 4) {
    const olc = [1, 2, 3].map((i) => [10 * i, s.v * 10 * i + s.n + s["e" + i]]);
    const modeller = [[s.v, s.n], [s.v + 1, s.n - 20]];
    const sec = modeller.map(([m, n]) => [top(olc.map(([t, y]) => Math.abs(y - m * t - n))), m, n]).sort((a, b) => a[0] - b[0])[0];
    return ilk((t) => sec[1] * t + sec[2] >= s.D);
  }
  const hiz = (20 * s.v - 10 * s.v) / 10; const bekle = ilk((w) => hiz * (50 - w) === s.y3);
  let yol = 0, t = 0; while (yol < s.D) { t++; if (!(t > 25 && t <= 25 + bekle)) yol += hiz; } return t;
};
S["yazili-mat-11-veri-hareket"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(iki([0, 10 * s.n], [10, 10 * s.m + 10 * s.n])(s.X));
    if (s.kurgu === 2) return (10 * s.q * s.v + s.n - (10 * s.p * s.v + s.n)) / (10 * (s.q - s.p));
    if (s.kurgu === 3) return ort([[1, -1], [3, 1], [5, 1], [7, -1]].map(([x, e]) => s.s + s.m * x + e));
    if (s.kurgu === 4) return (s.n - s.m * 20) - (s.n - s.m * (20 + s.g));
    let yol = 10 * s.n; for (let i = 0; i < s.X; i++) yol += 10 * s.c; return yol;
  },
  1: (s) => {
    if (s.kurgu === 1) { const tahmin = s.m * s.X + 10 * s.n; return (s.m * s.X + 10 * s.n + 10 * s.e) - tahmin; }
    if (s.kurgu === 2) return yuv(iki([10 * s.p, 10 * s.p * s.v + s.n], [10 * s.q, 10 * s.q * s.v + s.n])(0));
    if (s.kurgu === 3) { const p = [[1, -1], [3, 1], [5, 1], [7, -1]].map(([x, e]) => [x, s.s + s.m * x + e]); return yuv(ort(p.map((a) => a[1])) - s.m * ort(p.map((a) => a[0]))); }
    if (s.kurgu === 4) { let y = s.n; for (let i = 0; i < s.a + s.h; i++) y -= s.m; return y; }
    return (10 * s.c) / 100;
  },
  2: (s) => {
    if (s.kurgu === 1) return ilk((k) => s.m * (k / 100) + 10 * s.n >= s.m * s.K + 10 * s.n - 1e-9);
    if (s.kurgu === 2) { const d = iki([10 * s.p, 10 * s.p * s.v + s.n], [10 * s.q, 10 * s.q * s.v + s.n]); return ilk((t) => d(t) >= 10 * s.k * s.v + s.n - 1e-9); }
    if (s.kurgu === 3) { const p = [[1, -1], [3, 1], [5, 1], [7, -1]].map(([x, e]) => [x, s.s + s.m * x + e]); const n = ort(p.map((a) => a[1])) - s.m * ort(p.map((a) => a[0])); return yuv(s.m * s.X + n); }
    if (s.kurgu === 4) { const Z = s.a + 3 * s.h; return (s.n - s.m * Z) - (s.n - s.m * Z - s.e); }
    return ilk((k) => 10 * s.c * (k / 100) + 10 * s.n >= 10 * s.c * s.K + 10 * s.n - 1e-9);
  },
} };
module.exports = S;
