// Matematik · questions/matematik-10-cebir-fonksiyon-iki.js için bağımsız çözümler: bilinmeyen tek tek denenir,
// parabol değerleri noktalardan kurulan fonksiyonla ölçülür, ters fonksiyonlar ileri yönde taranarak bulunur.
"use strict";
const S = {};
const say = (lo, hi, fn, adim = 1) => { const r = []; for (let i = 0; lo + i * adim <= hi + 1e-9; i++) { const x = lo + i * adim; if (fn(x)) r.push(x); } return r; };
const eq = (a, b) => Math.abs(a - b) < 1e-6;
const tek = (r) => (r.length === 1 ? r[0] : NaN);
// üç noktadan geçen parabol (Lagrange)
const uclu = (p) => (x) => p.reduce((t, [a, b], i) => t + b * p.reduce((c, [d], j) => (j === i ? c : (c * (x - d)) / (a - d)), 1), 0);
const enaz = (f, lo, hi) => Math.min(...say(lo, hi, () => true, 0.01).map(f));

S["mat-10-ikinci-derece-kolay"] = (s) => {
  const k = s.kurgu || 1;
  // eşit kök: parabolün en küçük değeri 0 olan m
  if (k === 1) return tek(say(1, 2000, (m) => eq(enaz((x) => x * x - s.b * x + m, s.b / 2 - 2, s.b / 2 + 2), 0)));
  // karolar: (x + t)² ifadesiyle farkı sabit olan sayı
  if (k === 2) return tek(say(0, 200, (u) => say(0, 40, (t) => [1, 2, 5].every((x) => eq(x * x + s.b * x + s.k + u, (x + t) * (x + t)))).length === 1));
  if (k === 3) return tek(say(1, 100, (x) => (x + s.a) * (x + s.a) === s.N));
  if (k === 4) return tek(say(1, 100, (x) => x * x === s.p * x + s.q));
  return tek(say(1, 100, (x) => x * (x + 1) === s.N));
};

S["mat-10-parabol-yargi-iki"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const f = uclu([[s.p, s.c], [s.q, s.c], [(s.p + s.q) / 2, s.k]]);
    const eksen = say(-10, 10, (e) => [1, 2, 3].every((d) => eq(f(e - d), f(e + d))), 0.5);
    return [eq(tek(eksen), s.s1 ? s.h : s.h + 1), say(-30, 30, (x) => f(x) < s.c - 1e-9).length === (s.s2 ? 2 * s.g - 1 : 2 * s.g + 1), eq(f(s.h - s.t), f(s.h + s.t + 1 - s.s3))];
  }
  if (k === 2) {
    const f = uclu([[0, s.c], [s.h, s.k], [2 * s.h, s.c]]), dizi = say(s.h - 8, s.h, () => true, 0.25).map(f);
    const artan = dizi.every((y, i) => !i || y > dizi[i - 1]);
    const m = s.k + s.t * (1 - 2 * s.s3), kok = say(s.h - 20, s.h + 20, (x) => (f(x) - m) * (f(x + 0.0137) - m) < 0, 0.0137).length;
    return [eq(f(2 * s.h), s.s1 ? s.c : s.k), s.s2 ? artan : !artan, kok === 2];
  }
  if (k === 3) {
    const f = uclu([[0, 0], [2 * s.w, 0], [s.w, s.H]]);
    const sigar = say(s.w - s.b / 2, s.w + s.b / 2, () => true, 0.01).every((x) => f(x) > s.Hk);
    const nok = say(0, 2 * s.w, (x) => eq(f(x), s.w * s.w - s.r * s.r), 0.5);
    return [eq(f(s.d), s.s1 ? s.d * (2 * s.w - s.d) : s.d * (2 * s.w - s.d) + s.d * s.d), s.s2 ? sigar : !sigar, eq(nok[1] - nok[0], s.s3 ? 2 * s.r : s.r)];
  }
  if (k === 4) {
    const f = uclu([[0, s.c], [s.r1, 0], [s.r2, 0]]), alt = say(0, s.r2 + 3, (t) => f(t) < -1e-9, 0.001);
    const derin = -Math.min(...alt.map(f)), an = alt.find((t) => eq(f(t), -derin));
    return [Math.abs(alt.length * 0.001 - (s.s1 ? 2 * s.n : s.r2)) < 0.01, Math.abs(an - (s.s2 ? s.r1 + s.n : 2 * s.n)) < 0.01, Math.abs(derin - (s.s3 ? s.m * s.n * s.n : s.m * s.n * s.n + s.m)) < 0.001];
  }
  const f = (x) => (x - s.h) * (x - s.h) + s.k, g = (x) => (x - s.h - s.u) ** 2 + s.k + s.v;
  return [say(-3, 9, () => true, 0.5).every((x) => eq(g(x), f(x + (s.s1 ? -s.u : s.u)) + s.v)), eq(enaz(g, -10, 20), s.s2 ? s.k + s.v : s.k), eq(tek(say(-40, 40, (x) => eq(f(x), g(x)), 0.5)), s.h + s.j + 1 - s.s3)];
} };

S["mat-10-ters-fonksiyon-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const P = [[0, s.b], [s.a, s.c], [s.c, s.B]];
    const f = (x) => { for (let i = 0; i < 2; i++) if (x >= P[i][0] - 1e-9 && x <= P[i + 1][0] + 1e-9) return P[i][1] + ((x - P[i][0]) * (P[i + 1][1] - P[i][1])) / (P[i + 1][0] - P[i][0]); return NaN; };
    return tek(say(0, s.c, (x) => eq(f(f(x)), s.B)));
  }
  if (k === 2) {
    const sifre = (n) => s.c * (s.a * n + s.b) - s.e;
    return tek(say(1, 29, (n) => sifre(n) === s.M)) + tek(say(1, 29, (n) => sifre(n) === s.N));
  }
  if (k === 3) return tek(say(1, 2000, (x) => (x - s.k) % s.r === 0 && ((x - s.k) / s.r - s.g) * s.p === s.P));
  if (k === 4) { const iz = (V) => tek(say(1, 400, (d) => eq(s.k * Math.sqrt(d), V))); return iz(s.V2) - iz(s.V1); }
  const f = (n) => ((s.p * n + s.q) % 7) + 1, g = (n) => ((s.r * n + s.t) % 7) + 1;
  return tek(say(1, 7, (x) => g(f(x)) === s.z));
};
module.exports = S;
