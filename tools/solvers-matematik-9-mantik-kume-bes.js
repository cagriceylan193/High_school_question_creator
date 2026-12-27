// questions/matematik-9-mantik-kume-bes.js için bağımsız çözümler: tüm durumlar tek tek denenip sayılır.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const say = (l, p) => l.filter(p).length;
const bitler = (n) => seq(0, 2 ** n - 1).map((m) => seq(0, n - 1).map((i) => (m >> i) & 1));

S["mat-9-mantik-kolay-bes"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say(seq(s.s, s.s + s.n - 1), (x) => !(x % s.d === 0));
  if (k === 2) return say(seq(1, 7), (i) => !!s["p" + i] || !s["q" + i]);
  if (k === 3) return say(seq(1, s.N), (x) => (s.t === 1 ? x > s.a && x <= s.b : x <= s.a || x > s.b));
  if (k === 4) return say(seq(1, 8), (i) => { const p = 50 * s["a" + i] + 20 > 50 * s.t, q = !!s["f" + i]; return !(!p || q); });
  const l = [];
  [[s.a, 1, 1], [s.b, 1, 0], [s.c, 0, 1], [s.d, 0, 0]].forEach(([n, p, q]) => { for (let i = 0; i < n; i++) l.push([p, q]); });
  return say(l, ([p, q]) => !(s.s === 1 ? p && q : p || q));
};

const kapi = (g, a, b) => (g === 1 ? a & b : g === 2 ? a | b : a ^ b);
S["mat-9-mantik-zor-bes"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // olası yalancı kümelerinin tümü yerine yalancı sayısı taranır ve her kişinin sözü denetlenir
    const uygun = seq(0, s.n).filter((L) => say(seq(1, s.n), (i) => !(L >= i + s.d)) === L);
    return uygun.length === 1 ? uygun[0] : NaN;
  }
  if (k === 2) return say(seq(1, s.N), (x) => { const p = x > s.a, q = x % 2 === 0, r = x % s.d === 0; return !(!p || q) && r; });
  if (k === 3) { const A = seq(s.a, s.b); return say(seq(-200, 200), (m) => A.every((x) => 2 * x + m > s.c) && A.some((x) => x + m < s.r)); }
  if (k === 4) {
    const bol = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 0], [1, 0, 1], [0, 1, 1], [1, 1, 1], [0, 0, 0]];
    return bol.reduce((t, [p, q, r], i) => t + (!(p || q) || r ? s["r" + (i + 1)] : 0), 0);
  }
  return say(bitler(4), ([B, C, D, F]) => { const A = s.t ? 1 : 0; return kapi(s.g4, kapi(s.g3, kapi(s.g1, A, B), kapi(s.g2, C, D)), F) === 1; });
};

S["mat-9-kume-orta-bes"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const y = seq(0, 200).find((u) => u + s.t * 2 + s.m * 3 === s.S); return y; }
  if (k === 2) return seq(1, 14).find((n) => 2 ** (n + s.k) - 2 ** n === s.V);
  if (k === 3) {
    const A = seq(s.a, s.a + s.p - 1), B = seq(s.b, s.b + s.q - 1), AB = new Set(A.flatMap((x) => B.map((y) => x + "," + y)));
    return say(B.flatMap((x) => A.map((y) => x + "," + y)), (c) => AB.has(c));
  }
  if (k === 4) {
    const g = new Set();
    for (let ik = 0; ik <= s.N; ik++) { const yalnizA = s.a - ik, yalnizB = s.b - ik, yok = s.N - ik - yalnizA - yalnizB; if (yalnizA >= 0 && yalnizB >= 0 && yok >= 0) g.add(yok); }
    return g.size;
  }
  return seq(s.b + 1, 100).find((t) => say(seq(0, 120), (z) => (z >= s.a && z <= s.b) !== (z >= s.c && z <= t)) === s.m);
};

const anket = [
  // günler ve yaşlar tek tek sayılır
  (s) => { const g = seq(1, s.n).map((i) => [i % s.a === 0, i % s.b === 0]); return [() => say(g, ([p, q]) => p && q), () => say(g, ([p, q]) => p || q), () => say(g, ([p, q]) => !p && !q)]; },
  (s) => { const y = seq(0, 200).map((i) => [i >= s.a && i <= s.b, i >= s.c && i <= s.d]); return [() => say(y, ([p, q]) => p && q), () => say(y, ([p, q]) => p || q), () => say(y, ([p, q]) => p && !q)]; },
  (s) => { const l = seq(1, s.k).map((i) => [i <= s.a, i <= s.c || (i > s.a && i <= s.a + s.b - s.c)]); return [() => say(l, ([p, q]) => p || q), () => (say(l, ([p, q]) => p && !q) * 100) / s.k, () => (say(l, ([p, q]) => !p && !q) * 100) / s.k]; },
  (s) => { const l = bitler(s.n); return [() => l.length, () => say(l, (d) => d[0] === 1), () => say(l, (d) => d.slice(0, s.k).some((x) => x))]; },
  (s) => { const c = seq(s.a, s.a + s.m - 1).flatMap((x) => seq(s.b, s.b + s.n - 1).map((y) => [x, y])); return [() => c.length, () => say(c, ([x, y]) => x === y), () => say(c, ([x, y]) => x !== y)]; },
];
S["yazili-mat-9-kume-anket-iki"] = { parts: Object.fromEntries([0, 1, 2].map((i) => [i, (s) => anket[(s.kurgu || 1) - 1](s)[i]()])) };

module.exports = S;
