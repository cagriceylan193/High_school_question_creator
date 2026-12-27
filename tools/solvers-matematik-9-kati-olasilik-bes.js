// questions/matematik-9-kati-olasilik-bes.js için bağımsız çözümler: küpler tek tek sayılır, olasılıklarda tüm
// eşit olası sonuçlar listelenir.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const say = (l, p) => l.filter(p).length;
const esit = (a, b) => Math.abs(a - b) < 1e-9;
const kup = (a, b, c) => { let n = 0; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) for (let k = 0; k < c; k++) n++; return n; };
// 6 yüzü olan kutunun alanı: her yüz tek tek eklenir
const yuzler = (a, b, c) => [[a, b], [a, b], [a, c], [a, c], [b, c], [b, c]].reduce((t, [x, y]) => t + kup(x, y, 1), 0);

S["mat-9-kati-kolay-bes"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return [s.a, s.b, s.c].reduce((t, h) => t + kup(h, s.d, 1), 0);
  if (k === 2) return yuzler(s.a, s.b, s.h) - kup(s.a, s.b, 1);
  if (k === 3) return seq(1, s.h).reduce((t) => t + 3 * kup(s.r, s.r, 1), 0);
  if (k === 4) return kup(s.a, s.b, s.c);
  return seq(1, s.a * s.b * s.c / 1000).length;
};

const tasarim = [
  (s) => [() => kup(s.a, s.b, s.h), () => yuzler(s.a, s.b, s.h), () => kup(s.m * s.a, s.n * s.b, 1)],
  (s) => [() => kup(s.a, s.b, s.c - s.d) / 1000, () => yuzler(s.a, s.b, s.c) - kup(s.a, s.b, 1), () => yuzler(s.a, s.b, s.c - s.d) - kup(s.a, s.b, 1)],
  (s) => [() => (3 * s.r ** 2 * s.Lb) / 1000, () => 3 * s.R ** 2 * s.Lb - 3 * s.r ** 2 * s.Lb, () => seq(1, s.Lb).reduce((t) => t + 2 * 3 * s.R, 0)],
  (s) => { const dis = (i, j) => (i < s.c || i >= s.a - s.c) && (j < s.c || j >= s.b - s.c); let kalan = 0, kesik = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) dis(i, j) ? kesik++ : kalan++;
    return [() => kup(s.a - s.c - s.c, s.b - s.c - s.c, s.c), () => kalan, () => Math.round((1000 * kesik) / (s.a * s.b)) / 10]; },
  (s) => { const n = s.s / s.k, adet = kup(n, n, n), top = seq(1, adet).reduce((t) => t + yuzler(s.k, s.k, s.k), 0); return [() => adet, () => top, () => top - yuzler(s.s, s.s, s.s)]; },
];
S["yazili-mat-9-kati-tasarim"] = { parts: Object.fromEntries([0, 1, 2].map((i) => [i, (s) => { const v = tasarim[(s.kurgu || 1) - 1](s)[i](); return (s.kurgu === 4 && i === 2) ? Math.round(v * 10) / 10 : v; }])) };

S["mat-9-olasilik-yargi-bes"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const F = [s.n1, s.n2, s.n3, s.n4, s.n5, s.n6], p = (x) => say(F, (y) => y === x) / 6;
    const enCok = Math.max(...F.map(p));
    return [esit(p(s.n1), s.P1), p(s.s2 === 1 ? s.ek : s.n1) === enCok, esit(F.reduce((a, b) => a + b, 0) / 6, s.V)];
  }
  if (k === 2) {
    const D = [...Array(s.k).fill("K"), ...Array(s.m).fill("M"), ...Array(s.j).fill("S")], p = (h) => say(D, (x) => x === h) / D.length;
    return [esit(p("K"), s.PK), s.s2 === 1 ? !esit(p("M"), p("K")) : esit(p("M"), p("K")), esit(1 - p("S"), s.PnY)];
  }
  if (k === 3) {
    const B = [...Array(s.r).fill("K"), ...Array(s.m).fill("M")];
    const C = []; B.forEach((a, i) => B.forEach((b, j) => { if (i !== j) C.push([a, b]); }));
    const p = (f) => say(C, f) / C.length;
    const es = esit(p(([, b]) => b === "K"), p(([a]) => a === "K"));
    return [esit(p(([a, b]) => a === "K" && b === "K"), s.PK), esit(p(([a, b]) => a !== b), s.PF), s.s3 === 1 ? es : !es];
  }
  if (k === 4) {
    const D = [...Array(s.a).fill("A"), ...Array(s.b).fill("B"), ...Array(s.c).fill("C")], deney = say(D, (x) => x === "A") / D.length;
    const bek = Math.floor(D.length / 3);
    return [esit(deney, s.PA), s.s2 === 1 ? !esit(deney, 1 / 3) : esit(deney, 1 / 3), bek === s.V];
  }
  const P = [...Array(s.a).fill([1, "s"]), ...Array(s.b).fill([1, "h"]), ...Array(s.c).fill([2, "s"]), ...Array(s.d).fill([2, "h"])], p = (f) => say(P, f) / P.length;
  const h = p((x) => x[1] === "h"), g = p((x) => x[1] === "s");
  const buyuk = s.s3 === 1 ? (s.a + s.c < s.b + s.d) : !(s.a + s.c < s.b + s.d);
  return [esit(p(([m, q]) => m === 1 && q === "s"), s.P1), esit(p(([m, q]) => m === 1 || q === "s"), s.P2), buyuk ? h > g : h < g];
} };

module.exports = S;
