// Matematik 9 · sayı/cebir yargıları ve iki adımlı eşitsizlik (questions/matematik-9-sayi-cebir-yargi.js) için bağımsız
// çözümler: sayılar kurulup doğrudan ölçülür, tam sayılar tek tek denenir.
"use strict";
const S = {};
const araligi = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
const tam = (x) => Math.abs(x - Math.round(x)) < 1e-9;

S["mat-9-sayi-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return [(s.a * s.b > 0) === (s.s1 === 1), (s.a + s.c > 0) === (s.tp === 1), s.s3 ? s.b * s.b < Math.abs(s.b) : s.b * s.b < s.b];
  if (k === 2) {
    const P = Math.hypot(s.p, s.q), rasyonel = araligi(1, 20).some((d) => tam(P * d));
    return [(!rasyonel) === (s.s1 === 1), P > s.M && P < s.M + 1, Math.abs(P * P - s.V) < 1e-9];
  }
  if (k === 3) {
    const X = s.a * 10 ** s.m, Y = s.b * 10 ** s.n, us = Math.floor(Math.log10(X * Y) + 1e-9);
    return [(X > Y) === (s.s1 === 1), us === s.U, String(X).length === s.D];
  }
  if (k === 4) {
    const A = Math.sqrt(s.n), B = s.k - A, rasyonel = (v) => araligi(1, 50).some((d) => tam(v * d));
    return [rasyonel(A + B) === (s.s1 === 1), (!rasyonel(A * B)) === (s.s2 === 1), (A - B > 0) === (s.pz === 1)];
  }
  const x = s.i / 4, y = s.j / 4;
  return [(x * x < x) === (s.s1 === 1), (Math.sqrt(y) < y) === (s.s2 === 1), (x * y > 1) === (s.pz === 1)];
} };

S["mat-9-cebir-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const sol = (x) => s.a * (x - s.b), sag = (x) => s.c * x + s.d, kok = araligi(-60, 60).filter((x) => sol(x) === sag(x));
    const adim1 = [3, 7].every((x) => s.a * x - s.R1 === sol(x));
    const adim2 = [3, 7].every((x) => (s.a - s.c) * x - s.E === s.a * x - s.R1 - sag(x));
    return [adim1, adim2, kok.length === 1 && kok[0] === s.sol];
  }
  if (k === 2) {
    const sagla = (x) => -s.a * x + s.b > s.c, cozum = araligi(-50, 50).filter(sagla);
    const yazilan = (x) => (s.s1 ? x < s.t : x > s.t);
    return [araligi(-50, 50).every((x) => yazilan(x) === sagla(x)), Math.max(...cozum) === s.M, sagla(s.z)];
  }
  if (k === 3) {
    const x = araligi(1, 50).find((m) => s.a * m + s.b === s.c * m + s.d), fark = (s.a - s.c) * x + s.b - (s.d);
    const sol = s.b + (s.a - s.c) * x;
    return [x === s.V, s.s2 ? sol - s.d === 0 : sol - s.d > 0, fark + x - s.w === 0];
  }
  if (k === 4) {
    const alan = (x) => (x + s.a) * (x + s.b), tarali = (x) => s.a * x + s.b * x;
    return [[2, 5, 9].every((x) => x * x + s.M * x + s.N === alan(x)), [2, 5].every((x) => s.S * x === tarali(x)), 2 * (s.k + s.a + s.k + s.b) === s.P];
  }
  const alan = (x) => x * x - s.b * s.b;
  // çevre: kenarlar üzerinden dolaşılarak toplanır
  const cevre = (x) => [x - s.b, s.b, s.b, x - s.b, x, x].reduce((a, b) => a + b, 0);
  return [[9, 13].every((x) => alan(x) === (s.s1 ? (x - s.b) * (x + s.b) : (x - s.b) ** 2)), [9, 13].every((x) => cevre(x) === (s.s2 ? 4 * x : 4 * x - 2 * s.b)), alan(s.V) === s.N];
} };

S["mat-9-esitsizlik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    let en = -Infinity;
    for (let i = -s.a * 100 + 1; i < s.b * 100; i++) for (const y of [s.c, s.c + 0.005, s.E - 0.01]) en = Math.max(en, i / 100 - 2 * y);
    return Math.floor(en + 1e-9);
  }
  if (k === 2) {
    const e = 1e-7, lo = (s.a - 0.5) * (s.b - 0.5), hi = (s.a + 0.5 - e) * (s.b + 0.5 - e);
    return araligi(0, 500).filter((A) => A >= lo - 1e-12 && A <= hi).length;
  }
  if (k === 3) return araligi(s.k, s.N).filter((y) => s.p * (s.N - y) + s.q * y <= s.M).length;
  if (k === 4) return araligi(0, 100).filter((x) => (s.g1 + s.g2 + s.g3 + x) / 4 >= s.H).length;
  return araligi(0, 200).filter((x) => { const T = s.c - s.a * x; return T < s.U && T >= s.Lo; }).length;
};
module.exports = S;
