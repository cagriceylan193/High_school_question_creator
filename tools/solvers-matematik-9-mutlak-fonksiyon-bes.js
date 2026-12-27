// questions/matematik-9-mutlak-fonksiyon-bes.js için bağımsız çözümler: eşitsizlikler 0,05 adımlı tarama ile,
// grafikler nokta nokta (doğrusal ara değerle) incelenerek denetlenir.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const esit = (a, b) => Math.abs(a - b) < 1e-7;
const tara = (a, b) => seq(a * 20, b * 20).map((i) => i / 20);
const say = (l, p) => l.filter(p).length;
const ayni = (X, a, b) => X.filter(a).join() === X.filter(b).join();
// köşe noktalarından parçalı doğrusal fonksiyon
const parca = (P) => (x) => { const i = P.findIndex(([a], j) => j < P.length - 1 && x >= a && x <= P[j + 1][0]); const [a, b] = P[i], [c, d] = P[i + 1]; return b + ((d - b) * (x - a)) / (c - a); };

S["mat-9-mutlak-yargi-bes"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const X = tara(-30, 40), iki = X.filter((x) => esit(Math.abs(x - s.a), s.b));
    const tam = say(seq(-40, 40), (x) => Math.abs(x - s.a) <= s.b), sag = Math.abs(s.u - s.a) < s.b;
    return [iki.length === 2 && esit(iki[0] + iki[1], s.S), tam === s.N, s.s3 === 1 ? !sag : sag];
  }
  if (k === 2) {
    const boy = [1, 2, 3, 4, 5].map((i) => s.G + s["d" + i]), uygun = seq(0, 200).filter((x) => Math.abs(x - s.G) <= s.t);
    return [say(boy, (x) => uygun.includes(x)) === s.N, Math.min(...uygun) === s.mn, Math.max(...uygun) - Math.min(...uygun) === s.w];
  }
  if (k === 3) {
    const f = (x) => Math.abs(x - s.h) + s.k, X = tara(-20, 40), kok = X.filter((x) => esit(f(x), s.c));
    const a = f(s.h - s.u), b = f(s.h + s.u);
    return [esit(Math.min(...X.map(f)), s.M), kok.length === 2 && esit(kok[0] + kok[1], s.S), s.s3 === 1 ? esit(a, b) : a < b - 1e-9];
  }
  if (k === 4) {
    const sag = (x) => Math.abs(2 * x - s.c) < s.d - 1e-9, X = tara(-30, 40);
    return [ayni(X, sag, s.s1 === 1 ? (x) => x > s.sol && x < s.sag : (x) => x >= s.sol && x <= s.sag), say(seq(-40, 60), sag) === s.N, sag(s.z)];
  }
  const T = (x) => Math.abs(x - s.a) + Math.abs(x - s.b), X = tara(-20, 40), m = Math.min(...X.map(T));
  return [esit(m, s.M), say(X, (x) => esit(T(x), s.V)) === s.ns, say(seq(-40, 60), (x) => esit(T(x), m)) === s.ic];
} };

S["mat-9-fonksiyon-yargi-bes"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const F = { 1: s.f1, 2: s.f2, 3: s.f3, 4: s.f4 }, g = new Set(Object.values(F)).size, bb = g === 4;
    return [g === s.W, s.q === 1 ? bb : !bb, F[1] + F[3] === s.V];
  }
  if (k === 2) {
    // grafikteki iki noktadan doğru kurulur
    const P = [[0, -s.n], [s.t, s.m * s.e]], e = (P[1][1] - P[0][1]) / (P[1][0] - P[0][0]), f = (x) => P[0][1] + e * x;
    return [esit(e, s.M), esit(f(s.u), s.Fu), esit(f(s.Z), 0)];
  }
  if (k === 3) {
    const f = parca([[0, s.y0], [2, s.y1], [4, s.y2], [6, s.y3]]), X = tara(0, 6), artan = tara(2, 4).every((x, i, a) => !i || f(x) > f(a[i - 1]));
    const kok = say(X, (x, i) => esit(f(x), s.c) || (x < 6 && (f(x) - s.c) * (f(x + 0.05) - s.c) < 0 && !esit(f(x + 0.05), s.c)));
    return [esit(Math.max(...X.map(f)), s.M), kok === s.N, s.q === 1 ? artan : !artan];
  }
  if (k === 4) {
    const V = [1, 2, 3, 4].map((x) => s.m * x + s.n).concat(s.v5), fark = V.slice(1).map((v, i) => v - V[i]);
    const ilk = fark.slice(0, 3), dogru = new Set(fark).size === 1, on = V[3] + 6 * ilk[0];
    return [dogru, ilk.every((d) => d === s.M), on === s.V];
  }
  const f = parca([[0, -s.k], [s.p, 0], [s.top, s.h], [s.r, 0], [8, -s.k]]), X = tara(0, 8), poz = (x) => f(x) > 1e-9;
  const kok = X.filter((x) => esit(f(x), 0));
  const artan = tara(0, s.w).every((x, i, a) => !i || f(x) > f(a[i - 1]) + 1e-9);
  return [ayni(X, poz, s.s1 === 1 ? (x) => x > s.p && x < s.r : (x) => x >= s.p && x <= s.r), kok.length === 2 && esit(kok[0] + kok[1], s.T), artan];
} };

module.exports = S;
