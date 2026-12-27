// Matematik · 11. sınıf sinüsle alan, serpme diyagramı ve bileşkenin tanım kümesi
// (questions/matematik-11-sinalan-serpme-bileske.js) için bağımsız çözümler: şekilleri koordinatla kurup alanı ayakkabı
// bağı formülüyle, serpme sorularını noktaları doğruyla karşılaştırıp sayarak, bileşkeyi tam sayıları deneyerek bulur.
"use strict";
const S = {};
const RD = Math.PI / 180, yuv = (v) => Math.round(v * 1e6) / 1e6;
const alan = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [x2, y2] = P[(i + 1) % P.length]; return t + x * y2 - x2 * y; }, 0)) / 2;
const paralel = (a, b, aci) => [[0, 0], [a, 0], [a + b * Math.cos(aci * RD), b * Math.sin(aci * RD)], [b * Math.cos(aci * RD), b * Math.sin(aci * RD)]];
S["mat-11-sin-alan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(alan(paralel(s.a, s.b, s.aci)));
  if (kk === 2) return yuv(alan(paralel(s.s, s.s, 30)));
  if (kk === 3) return yuv(alan([[0, 0], [s.a, 0], [s.b * Math.cos(150 * RD), s.b * Math.sin(150 * RD)]]));
  if (kk === 4) { for (let b = 1; b <= 200; b++) if (Math.abs(alan(paralel(s.a, b, 30)) - s.A) < 1e-6) return b; return NaN; }
  // köşegenler O'da 30° ile kesişsin; parçalar p/2, q/2
  const u = [Math.cos(0), Math.sin(0)], w = [Math.cos(30 * RD), Math.sin(30 * RD)];
  const P = [[(-s.p / 2) * u[0], (-s.p / 2) * u[1]], [(-s.q / 2) * w[0], (-s.q / 2) * w[1]], [(s.p / 2) * u[0], (s.p / 2) * u[1]], [(s.q / 2) * w[0], (s.q / 2) * w[1]]];
  return yuv(alan(P));
};
S["mat-11-serpme-ozet"] = (s) => {
  const kk = s.kurgu || 1, t = (x) => s.m * x + s.b;
  if (kk === 1) { const N = [[1, t(1) + s.r1], [3, t(3) - s.r2], [5, t(5) + s.r3], [7, t(7) - s.r4], [9, t(9) + s.r5]]; return N.filter(([x, y]) => y > t(x)).length; }
  if (kk === 2) { const N = [[2, t(2) - s.r1], [4, t(4) + s.r2], [6, t(6) - s.r3], [8, t(8) - s.r4]]; return N.filter(([x, y]) => y < t(x)).length; }
  if (kk === 3) { const m = (t(s.x2) - t(s.x1)) / (s.x2 - s.x1), b = t(s.x1) - m * s.x1; return yuv(m * s.x3 + b); }
  if (kk === 4) return yuv((s.y2 - s.y1) / (s.x2 - s.x1));
  for (let x = 0; x <= 100; x++) if (t(x) === s.Y) return x; return NaN;
};
S["mat-11-bileske-tanim"] = (s) => {
  const kk = s.kurgu || 1;
  const gercek = (v) => Number.isFinite(v) && !Number.isNaN(v);
  if (kk === 1) { let c = 0; for (let x = 0; x <= 100; x++) if (gercek(Math.sqrt(s.a - x))) c++; return c; }
  if (kk === 2) { for (let x = -50; x <= 50; x++) if (!gercek(1 / (x - s.a))) return x; return NaN; }
  if (kk === 3) { let c = 0; for (let x = -s.n; x <= s.n; x++) if (gercek(Math.sqrt(x * x - s.k * s.k))) c++; return c; }
  if (kk === 4) { const f = (x) => Math.sqrt(x - s.a), g = (x) => x * x + s.b; return yuv(g(f(s.c))); }
  let c = 0; for (let x = 0; x <= s.n; x++) if (gercek(Math.sqrt(s.n - x - s.a))) c++; return c;
};
module.exports = S;
