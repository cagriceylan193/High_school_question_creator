// Matematik 9 · mutlak değer iki adım, V grafiği yargıları, doğrusal dönüşümler (questions/matematik-9-mutlak-fonksiyon-zor.js)
// için bağımsız çözümler: kökler ince adımlarla taranır, alan ağ üzerinde sayılır, kurallar verilen noktalardan kurulur.
"use strict";
const S = {};
const y4 = (v) => Math.round(v * 1e4) / 1e4;
const ara = (lo, hi, adim) => Array.from({ length: Math.round((hi - lo) / adim) + 1 }, (_, i) => Math.round((lo + i * adim) * 1e6) / 1e6);
const top = (l) => l.reduce((a, b) => a + b, 0);
const sifirlar = (g, lo, hi) => ara(lo, hi, 0.25).filter((x) => Math.abs(g(x)) < 1e-7);

S["mat-9-mutlak-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return top(sifirlar((x) => s.p * Math.abs(x - s.a) + s.q * Math.abs(x - s.b) - s.k, -100, 200));
  if (k === 2) { // f ≤ y ≤ g bölgesi: düşey şeritlerin boyları toplanır
    const h = 0.001; let alan = 0;
    for (let x = -30 + h / 2; x < 40; x += h) alan += Math.max(0, s.c - Math.abs(x - s.b) - Math.abs(x - s.a)) * h;
    return Math.round(alan * 100) / 100;
  }
  if (k === 3) return top(ara(-100, 100, 1).filter((x) => Math.abs(x - s.a) <= s.p && !(Math.abs(x - s.b) < s.r)));
  if (k === 4) { const uc = sifirlar((x) => 2 * Math.abs(x - s.a) - Math.abs(x - s.b) - s.e, -60, 90); return uc[uc.length - 1] - uc[0]; }
  let en = 0;
  for (const boy of ara(s.A - s.t, s.A + s.t, 1)) for (const bind of ara(s.o - s.s, s.o + s.s, 1)) { let L = boy; for (let i = 1; i < s.n; i++) L += boy - bind; en = Math.max(en, L); }
  return en;
};
S["mat-9-mutlak-grafik-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  const azalan = (g, lo, hi) => ara(lo, hi - 0.25, 0.25).every((x) => g(x + 0.25) < g(x));
  if (k === 1) { const h = (t) => s.m * Math.abs(t - s.r) + s.k, X = s.r + s.w, d = ara(0, X, 0.5).map(h);
    return [Math.min(...d) === s.Q, h(s.r - 2) === h(s.R), azalan(h, 0, s.U)]; }
  if (k === 2) { const g = (x) => s.k - s.a * Math.abs(x - s.r), d = ara(-20, 40, 0.5), yer = d.filter((x) => g(x) >= 0);
    return [Math.max(...d.map(g)) === s.Q, yer[yer.length - 1] - yer[0] === s.R, g(s.r - 1) === s.S]; }
  if (k === 3) { // a, r, c tablodan
    const xs = [s.r - 3, s.r - 1, s.r, s.r + 1, s.r + 3], ys = xs.map((x) => s.a * Math.abs(x - s.r) + s.c);
    let kural;
    for (let a = 1; a <= 10; a++) for (let r = -5; r <= 20; r++) for (let c = -5; c <= 20; c++) if (xs.every((x, i) => a * Math.abs(x - r) + c === ys[i])) kural = (x) => a * Math.abs(x - r) + c;
    const d = ara(-30, 60, 0.5), kok = d.filter((x) => kural(x) === s.c + 4 * s.a);
    return [Math.min(...d.map(kural)) === s.Q, top(kok) === s.R, azalan(kural, -30, s.U)];
  }
  if (k === 4) { const g = (x) => Math.abs(x - s.h) - s.k, tam = ara(-30, 40, 1);
    return [top(tam.filter((x) => g(x) === 0)) === s.Q, tam.filter((x) => g(x) < 0).length === s.R, g(0) === s.S]; }
  const g = (x) => s.a * Math.abs(x - s.r) + s.k, d = ara(0, s.r + s.w, 0.25), v = d.map(g);
  return [Math.min(...v) === s.k && Math.max(...v) === s.M, d.filter((x) => g(x) === Math.min(...v))[0] === s.R, azalan((x) => -g(x), s.U, s.r + s.w)];
} };
const dogru = (p, q) => (x) => p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0]);
const bul = (g, hedef) => ara(-200, 1000, 0.5).find((x) => Math.abs(g(x) - hedef) < 1e-7);
const parts = (f) => ({ parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => y4(f(s)[i]())])) });
S["yazili-mat-9-dogrusal-donusum"] = parts((s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const F = dogru([10 * s.q, 18 * s.q + 32], [10 * s.p, 18 * s.p + 32]), C = dogru([F(0), 0], [F(100), 100]);
    return [() => F(1) - F(0), () => F(5 * s.c), () => C(9 * s.m + 32), () => bul((c) => F(c) - c, 4 * s.u + 40)]; }
  if (k === 2) { const e = s.s / 10, B = dogru([2, s.l0 + 2 * e], [4, s.l0 + 4 * e]);
    return [() => B(1) - B(0), () => B(0), () => B(s.n), () => 100 * bul(B, s.l0 + s.M * e)]; }
  if (k === 3) { const U = dogru([3, s.a + 3 * s.r], [8, s.a + 8 * s.r]);
    return [() => U(1) - U(0), () => U(0), () => U(s.n), () => bul(U, s.a + s.r * s.m)]; }
  if (k === 4) { const B = dogru([2, s.b - 2 * s.r], [5, s.b - 5 * s.r]);
    return [() => B(0) - B(1), () => B(0), () => bul(B, 0), () => bul(B, s.b - s.j * s.r)]; }
  const D = dogru([2, s.d0 + 2 * s.s], [4, s.d0 + 4 * s.s]);
  return [() => D(1) - D(0), () => D(0), () => D(s.n), () => 10 * bul(D, s.d0 + s.M * s.s)];
});
module.exports = S;
