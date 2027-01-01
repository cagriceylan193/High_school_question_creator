// Matematik · questions/matematik-11-fonksiyon-bulmaca.js için bağımsız çözümler: bütün adayları deneme, sayma, genişlik öncelikli arama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const tek = (l) => (l.length === 1 ? l[0] : NaN);
const aralik = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const ALT = aralik(-200, 1000);
// bütün fonksiyonlar: tanım uzunluğu n, değerler B
const hepsi = (n, B) => (n === 0 ? [[]] : hepsi(n - 1, B).flatMap((l) => B.map((y) => [...l, y])));
const PERM7 = (() => { const p = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => p([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r]))); return p(aralik(1, 7)); })();

S["mat-11-fonksiyon-bulmaca-kolay"] = (s) => {
  if (s.kurgu === 1) { const w = [s.f1, s.f2, s.f3, s.f4][s.j - 1], h = s.a * w + s.c; return tek(ALT.filter((t) => s.a * t + s.c === h)); }
  if (s.kurgu === 2) {
    // her C değeri silinen ok için denenir; (g∘f) tablosuyla uyuşan tek değer
    const F = [[1, 2, 3, 4], [2, 4, 1, 3], [3, 1, 4, 2], [4, 3, 2, 1], [2, 1, 4, 3], [3, 4, 1, 2], [4, 1, 2, 3], [1, 3, 4, 2]][s.i - 1];
    const G = [[1, 3, 5, 2], [2, 4, 1, 3], [5, 1, 4, 2], [3, 5, 2, 4], [4, 2, 5, 1], [1, 4, 2, 5], [3, 1, 4, 5], [5, 3, 1, 4], [2, 5, 3, 1], [4, 1, 5, 3]][s.j - 1];
    const C = aralik(0, 4).map((k) => s.c0 + s.d * k), h = [s.h1, s.h2, s.h3, s.h4];
    return tek(C.filter((z) => F.every((b, x) => (b === s.e ? z : C[G[b - 1] - 1]) === h[x])));
  }
  if (s.kurgu === 3) { const f = (x) => x * x, g = (x) => x + s.b; return f(g(s.p)) - g(f(s.p)); }
  if (s.kurgu === 4) { let t = 0; for (let i = 0; i < 6; i++) { const f = s[`f${i + 1}`], g = s[`g${i + 1}`]; if (g !== 0 && f / g > 0) t += s.t + i; } return t; }
  const F = [(x) => x + s.a, (x) => s.b * x, (x) => x - s.c];
  return Math.max(...[[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map((o) => o.reduce((x, k) => F[k](x), s.p)));
};

S["mat-11-fonksiyon-bulmaca-orta"] = (s) => {
  if (s.kurgu === 1) { const C = []; for (let m = -20; m <= 20; m++) for (let n = -100; n <= 100; n++) if (m * s.p ** 2 + n === s.r1 && m * s.q ** 2 + n === s.r2) C.push(m * s.t ** 2 + n); return tek(C); }
  if (s.kurgu === 2) return aralik(1, 500).filter((x) => (x % 2 === 0 ? x / 2 + s.c : x + s.d) === s.r).reduce((a, b) => a + b, 0);
  if (s.kurgu === 3) {
    const f = (x) => s.a * x + s.b, g = (x) => s.c * x + s.d, fi = (y) => (y - s.b) / s.a, gi = (y) => (y - s.d) / s.c;
    const x = tek(aralik(-500, 500).filter((t) => Math.abs(gi(fi(g(f(t)))) - s.s) < 1e-9)); return x;
  }
  if (s.kurgu === 4) { const g = [s.g1, s.g2, s.g3, s.g4]; return hepsi(4, aralik(1, s.m)).filter((F) => F.every((y, i) => (y + g[i]) % 2 === 0)).length; }
  const d = new Map([[s.p, 0]]), q = [s.p];
  while (q.length) { const x = q.shift(); if (x === s.t) return d.get(x); for (const y of [x + s.a, 2 * x]) if (y <= s.t && !d.has(y)) { d.set(y, d.get(x) + 1); q.push(y); } }
  return NaN;
};

S["mat-11-fonksiyon-bulmaca-zor"] = (s) => {
  if (s.kurgu === 1) { const h = aralik(1, 7).map((k) => s[`h${k}`]); return tek(PERM7.filter((F) => F.every((y, x) => F[y - 1] === h[x])).map((F) => F[s.p - 1])); }
  if (s.kurgu === 2) {
    const C = [];
    for (let m = -30; m <= 30; m++) {
      const once = (x) => m * x + s.n, sonra = (x) => m * (x + s.n);
      if (once(s.p) === s.r && once(s.q) === s.w) C.push(sonra(s.t));
      if (sonra(s.p) === s.r && sonra(s.q) === s.w) C.push(once(s.t));
    }
    return tek(C);
  }
  if (s.kurgu === 3) {
    const C = [];
    for (let m = -10; m <= 10; m++) for (let n = -50; n <= 50; n++) if (m * s.u1 + n === s.m * s.u1 + s.n && m * s.u2 + n === s.m * s.u2 + s.n) {
      const P = tek(aralik(-100, 100).filter((t) => m * t + n === s.m * s.u3 + s.n)); C.push(P + m * s.u4 + n);
    }
    return tek(C);
  }
  if (s.kurgu === 4) { const g = [s.g1, s.g2, s.g3]; return hepsi(3, aralik(1, s.m)).filter((F) => new Set(F).size === 3 && F.every((y, i) => y + g[i] <= s.k)).length; }
  const h = (x) => s.p * x + s.q, x = tek(aralik(-100, 100).filter((t) => t !== s.b && h(t) === s.n));
  return yuv((x + s.a) / (x - s.b), 2);
};

S["yazili-mat-11-fonksiyon-bulmaca"] = { parts: (() => {
  const FF = [[1, 1, 2, 3], [2, 4, 4, 5], [3, 1, 3, 1], [5, 2, 2, 5], [4, 4, 1, 4], [1, 5, 3, 3], [2, 2, 5, 1]];
  const G = (s) => [s.g1, s.g2, s.g3, s.g4, s.g5];
  const gf = (s, x) => G(s)[FF[s.i - 1][x - 1] - 1];
  const F5 = (s) => [s.f1, s.f2, s.f3, s.f4, s.f5];
  const rakam = (n) => n + String(n).split("").reduce((a, c) => a + +c, 0);
  const ara = (s) => aralik(1, 2000).filter((n) => rakam(n) === 101 * s.h + 2 * s.k);
  return {
    0: (s) => [() => gf(s, s.x), () => tek(aralik(0, 100).filter((k) => k > 0 && (s.p + k) ** 2 === (s.p + s.k) ** 2)), () => tek(aralik(1, 5).filter((x) => F5(s)[x - 1] === s.p).map((x) => G(s)[x - 1])), () => rakam(s.n1), () => s.a * s.p + s.b][s.kurgu - 1](),
    1: (s) => [() => aralik(1, 4).reduce((t, x) => t + gf(s, x), 0), () => s.t * s.t + s.k, () => aralik(1, 5).filter((x) => F5(s)[G(s)[x - 1] - 1] === x).length, () => tek(ara(s).filter((n) => n < 100 * s.h)), () => tek(aralik(1, 2000).filter((u) => u - s.c === s.k * (s.a * s.p + s.b) - s.c))][s.kurgu - 1](),
    2: (s) => [() => { const F = FF[s.i - 1], g = G(s); return hepsi(5, aralik(1, s.n)).filter((h) => F.every((b) => h[b - 1] === g[b - 1])).length; }, () => tek(aralik(-100, 100).map((i) => i / 2).filter((x) => x * x + s.k === (x + s.k) ** 2)), () => tek(aralik(1, 5).filter((x) => G(s)[F5(s)[x - 1] - 1] === s.q)), () => tek(ara(s).filter((n) => n >= 100 * s.h)), () => tek(aralik(1, 50).filter((k) => k * (s.a * s.p + s.b) - s.c === s.k * (s.a * s.p + s.b) - s.c))][s.kurgu - 1](),
  };
})() };
module.exports = S;
