// questions/matematik-9-mantik-kume-uc.js için bağımsız çözücüler: bütün anahtar/satır durumları ve küme elemanları taranır.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const say = (n, f) => { let c = 0; for (let m = 0; m < 2 ** n; m++) if (f(Array.from({ length: n }, (_, i) => (m >> i) & 1))) c++; return c; };
const hepsi = (v) => v.every((x) => x === 1);
const biri = (v) => v.some((x) => x === 1);

S["mat-9-mantik-devre"] = (s) => {
  const k = s.kurgu || 1, { a, b } = s;
  if (k === 1) return say(a + b, (v) => biri(v.slice(0, a)) && biri(v.slice(a)));
  if (k === 2) return say(a + b + 1, ([p, ...v]) => (p && hepsi(v.slice(0, a))) || (!p && hepsi(v.slice(a))));
  if (k === 3) return say(a + b, (v) => hepsi(v.slice(0, a)) || hepsi(v.slice(a)));
  if (k === 4) return say(a + b + 1, ([m, ...v]) => (m && biri(v.slice(0, a))) || (!m && hepsi(v.slice(a))));
  return say(a + b, (v) => !biri(v.slice(0, a)) || hepsi(v.slice(a)));
};

const dal = (fs) => (s) => fs[(s.kurgu || 1) - 1](s);
const A1 = (s) => seq(-s.m, s.n);
const bolunen = (N, d) => seq(1, N).filter((x) => x % d === 0);
const lib = (s) => [...Array(s.u).fill([1, 0]), ...Array(s.v).fill([1, 1]), ...Array(s.y).fill([0, 1]), ...Array(s.z).fill([0, 0])];

S["yazili-mat-9-mantik-gerekce"] = { parts: {
  0: dal([() => undefined, () => undefined, (s) => seq(-50, 80).filter((x) => Math.abs(x - s.a) <= s.b).length, (s) => seq(1, s.N).filter((x) => x % s.d === 0 && !(x > s.a)).length, () => undefined]),
  1: dal([(s) => A1(s).filter((x) => !(x * x > s.k)).length, (s) => bolunen(s.N, s.a * s.b).length, (s) => seq(-50, 80).filter((x) => Math.abs(x - s.a) <= s.b && !(x >= s.c)).length, () => undefined, (s) => lib(s).filter(([p, q]) => p && !q).length]),
  2: dal([(s) => A1(s).filter((x) => x * x > s.k).length, (s) => bolunen(s.N, s.a).filter((x) => x % (s.a * s.b)).length, (s) => Math.max(...seq(-50, 80).filter((c) => seq(-50, 80).every((x) => Math.abs(x - s.a) > s.b || x >= c))), (s) => seq(1, s.N).filter((x) => !(x % s.d === 0 && x <= s.a)).length, (s) => lib(s).filter(([p, q]) => !p || q).length]),
  3: dal([(s) => Math.min(...A1(s).filter((x) => x > 0 && x * x > s.k)), (s) => Math.min(...bolunen(s.N, s.a).filter((x) => x % (s.a * s.b))), () => undefined, (s) => seq(1, s.N).filter((x) => x % s.d === 0 || x > s.a).length, (s) => lib(s).filter(([p, q]) => p || q).length]),
} };

S["mat-9-kume-kolay-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return seq(1, s.n).filter((x) => x % s.d !== 0).length;
  if (k === 2) return seq(1, s.a).flatMap((i) => seq(s.p, s.q).map((j) => [i, j])).length;
  if (k === 3) return seq(-60, 60).filter((x) => x >= s.p && x <= s.q && !(x >= s.c && x <= s.e)).length;
  if (k === 4) return [...Array(s.a).fill("A"), ...Array(s.k).fill("AB"), ...Array(s.b).fill("B"), ...Array(s.o).fill("o")].filter((r) => !r.includes("A")).length;
  for (let b = 1; b < 200; b++) if (seq(1, s.a).flatMap(() => seq(1, b)).length === s.N) return b;
  return NaN;
};

module.exports = S;
