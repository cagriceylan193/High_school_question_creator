// Matematik 9 · mantık bulmacaları, veri yargıları ve veri değişimi (questions/matematik-9-mantik-veri-yargi.js) için
// bağımsız çözümler: bütün durumlar taranır, veri listeleri gerçekten kurulup sıralanır.
"use strict";
const S = {};
const y4 = (v) => Math.round(v * 1e4) / 1e4;
const top = (l) => l.reduce((a, b) => a + b, 0);
const ort = (l) => top(l) / l.length;
const orta = (l) => { const s = [...l].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const aciklik = (l) => Math.max(...l) - Math.min(...l);
const sapma = (l) => Math.sqrt(ort(l.map((v) => (v - ort(l)) ** 2)));
const tum = (n) => Array.from({ length: 1 << n }, (_, m) => Array.from({ length: n }, (__, i) => (m >> i) & 1));

S["mat-9-mantik-bulmaca-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const etiket = [(p) => p === s.a, (p) => p > s.b, (p) => p !== s.c, (p) => p % 2 === s.m, (p) => [s.e, s.g].includes(p)];
    return [1, 2, 3, 4, 5].filter((p) => etiket.filter((f) => f(p)).length === s.t)[0];
  }
  if (k === 2) {
    const g = [(a, b) => a && b, (a, b) => a || b];
    return tum(4).filter(([p, q, r, u]) => {
      const A = g[s.g1](!!p, !q), B = g[s.g2](!!r, s.n ? !u : !!u), C = g[s.g3](A, B), son = [!p, !q, !r][s.w - 1];
      return g[s.g4](C, son);
    }).length;
  }
  if (k === 3) {
    return tum(5).filter((uye) => {
      const var_ = (i) => uye[i - 1] === 1;
      return !(var_(s.a) && !var_(s.b)) && !(var_(s.c) && var_(s.d)) && (var_(s.e) || var_(s.g)) && top(uye) >= 2;
    }).length;
  }
  if (k === 4) {
    const cozum = tum(5).filter((yalanci) => {
      const L = top(yalanci);
      return yalanci.every((y, i) => { const n = s["n" + (i + 1)], t = s["t" + (i + 1)], dogru = t === 0 ? L >= n : t === 1 ? L <= n : L === n; return dogru !== (y === 1); });
    });
    return top(cozum[0]);
  }
  return Array.from({ length: s.N }, (_, i) => i + 1).filter((x) => { const p = x % s.m === 0, q = x % s.k === 0; return (!p || q) && x > s.t; }).length;
};

S["mat-9-veri-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [s.a0, s.a1, s.a2, s.a3, s.a4], B = [s.b0, s.b1, s.b2, s.b3, s.b4];
    return [A[3] - A[1] === s.IQ, s.s2 ? aciklik(B) > aciklik(A) : aciklik(B) < aciklik(A), orta(A) > B[3]];
  }
  if (k === 2) {
    const veri = [s.c1, s.c2, s.c3, s.c4, s.c5].flatMap((c, i) => Array(c).fill(10 * i + 5));
    const med = orta(veri);
    return [veri.filter((v) => v < 20).length === s.c1 + s.c2 + (s.s1 ? 0 : 2), med > s.gl && med < s.gl + 10, (100 * veri.filter((v) => v >= 30).length) / veri.length === s.P];
  }
  if (k === 3) {
    const uret = (m, d) => [m - d, m - d, m, m, m + d, m + d], X = uret(s.M, s.a), Y = uret(s.MY, s.b);
    return [Math.abs(ort(X) - ort(Y)) < 1e-9, s.s2 ? sapma(X) > sapma(Y) : sapma(X) < sapma(Y), aciklik(X) === s.Q];
  }
  if (k === 4) {
    const liste = [s.h1, s.h2, s.h3, s.h4].flatMap((h, i) => Array(h * s.k).fill(i));
    const say = (i) => liste.filter((v) => v === i).length;
    return [say(0) === s.Q, Math.abs(say(1) - say(2)) === s.R, say(0) + say(1) > liste.length / 2];
  }
  const A = [s.a1, s.a2, s.a3, s.a4, s.a5, s.a6], B = [s.b1, s.b2, s.b3, s.b4, s.b5, s.b6];
  const artis = (l) => Math.max(...l.slice(1).map((v, i) => v - l[i]));
  return [s.s1 ? aciklik(A) > aciklik(B) : aciklik(A) < aciklik(B), ort(A) === s.R, s.s3 ? artis(A) > artis(B) : artis(B) > artis(A)];
} };

S["mat-9-veri-degisim-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // ortalaması verilen grubu eş puanlarla kur, öğrenciyi taşı
    const A = [s.s, ...Array(s.n1 - 1).fill((s.n1 * s.m1 - s.s) / (s.n1 - 1))], B = Array(s.n2).fill(s.m2);
    B.push(A.shift());
    return y4(ort(A) - ort(B));
  }
  if (k === 2) {
    const bes = [s.v1, s.v2, s.v3, s.v4, s.v5];
    for (let x = 0; x <= 200; x++) for (let y = x; y <= 200; y++) {
      const l = [...bes, x, y];
      if (top(l) !== 7 * s.M) continue;
      const say = new Map(); l.forEach((v) => say.set(v, (say.get(v) || 0) + 1));
      const en = Math.max(...say.values()), tepe = [...say].filter(([, n]) => n === en);
      if (en > 1 && tepe.length === 1 && tepe[0][0] === s.t) return y - orta(l);
    }
    return NaN;
  }
  if (k === 3) { const yeni = [s.v1, s.v2, s.v3, s.v4, s.v5].map((v) => (v * (100 + s.p)) / 100 + s.z); return y4(ort(yeni) - aciklik(yeni)); }
  if (k === 4) {
    const eski = [s.b, s.r2, s.r3, s.r4, s.r5, s.r6, s.r7, s.r8, s.w], yeni = eski.slice(0, 8).concat(s.c);
    return y4(ort(eski) - ort(yeni) + orta(eski) - orta(yeni));
  }
  const veri = [s.f1, s.f2, s.f3, s.f4, s.f5].flatMap((c, i) => Array(c).fill(10 * i + 5));
  const grup = (v) => Math.floor(v / 10), g = grup(orta(veri));
  for (let ek = 0; ek <= 200; ek++) {
    const l = veri.concat(Array(ek).fill(45)).sort((a, b) => a - b), n = l.length;
    if (grup(l[Math.floor((n - 1) / 2)]) > g && grup(l[Math.floor(n / 2)]) > g) return ek;
  }
  return NaN;
};
module.exports = S;
