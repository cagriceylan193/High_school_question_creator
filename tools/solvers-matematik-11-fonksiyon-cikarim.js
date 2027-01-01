// Matematik · questions/matematik-11-fonksiyon-cikarim.js için bağımsız çözümler: bütün seçenekleri deneme, sayma, tarama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ara = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const top = (l) => l.reduce((t, x) => t + x, 0);
// n sayılık kümeden m sayılık kümeye kesin artan bütün fonksiyonlar (değer listeleri)
const artanlar = (n, m, bas = 1) => (n === 0 ? [[]] : ara(bas, m).flatMap((v) => artanlar(n - 1, m, v + 1).map((r) => [v, ...r])));
const EF = [[2, 0, 4, 1, 3], [3, 1, 4, 0, 2], [1, 4, 0, 3, 2], [4, 2, 0, 3, 1], [0, 3, 1, 4, 2], [2, 4, 1, 0, 3]];
const PF = [[3, 5, 1, 2, 4], [2, 4, 5, 1, 3], [4, 1, 2, 5, 3], [5, 3, 4, 2, 1], [2, 5, 4, 3, 1], [4, 3, 5, 1, 2]];
const PG = [[2, 4, 1, 5, 3], [5, 1, 3, 2, 4], [3, 3, 5, 1, 2], [1, 5, 2, 4, 4], [4, 2, 5, 3, 1], [2, 1, 4, 5, 5]];
const PR = [[2, 5, 7, 3, 1, 4, 6], [4, 3, 5, 1, 6, 7, 2], [3, 4, 1, 2, 6, 7, 5], [3, 6, 5, 1, 7, 2, 4], [5, 6, 4, 7, 2, 1, 3], [1, 3, 4, 5, 6, 7, 2]];
const parcali = (P) => (x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0] + 1e-12) return P[i - 1][1] + ((x - P[i - 1][0]) * (P[i][1] - P[i - 1][1])) / (P[i][0] - P[i - 1][0]); return NaN; };
S["mat-11-fonksiyon-cikarim-kolay"] = (s) => {
  if (s.kurgu === 1) { const b = s.a + s.h + s.j, q = s.p + s.h + s.j + s.t; return ara(s.p, q).filter((v) => v - s.p >= s.h && q - v >= s.j && b > s.a).length; }
  if (s.kurgu === 2) { const f = (t) => -(t ** 3) - t; return ara(1, 500).filter((x) => f(s.k * x - s.c) > f(x + s.d)).length; }
  if (s.kurgu === 3) { const f = parcali([[0, s.v0], [2, s.v1], [s.w, s.v2]]), g = (x) => s.m * f(x / s.n), X = ara(0, 100 * s.w * s.n).map((i) => i / 100), Y = X.map(g); return yuv((X[X.length - 1] - X[0]) * (Math.max(...Y) - Math.min(...Y)), 5); }
  if (s.kurgu === 4) { let h = s.f1 - s.g1, t = 0; for (const e of [s.e1, s.e2, s.e3, s.e4]) { const yeni = h + e; if (yeni < h) t += h - yeni; h = yeni; } return t; }
  { const B = [s.b, s.b + s.g1, s.b + s.g1 + s.g2, s.b + s.g1 + s.g2 + s.g3, s.b + s.g1 + s.g2 + s.g3 + s.g4], yazili = EF[s.s - 1].map((i) => B[i]), f = [...yazili].sort((a, b) => a - b); return f[s.p - 1] + (f.indexOf(B[s.j - 1]) + 1); }
};
S["mat-11-fonksiyon-cikarim-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (t) => t * t; let t = 0; for (let m = -200; m <= 200; m++) if (f(2 * m - s.a) === f(m + s.b)) t += m; return t; }
  if (s.kurgu === 2) { const f = PF[s.i - 1], h = PG[s.k - 1].map((g) => f[g - 1]), g = h.map((v) => ara(1, 5).find((x) => f[x - 1] === v)); return g[s.a - 1] + g[s.b - 1]; }
  if (s.kurgu === 3) { const sec = [(x) => x, (x) => -x, (x) => x + 1, (x) => 2 * x, (x) => x * x * x].filter((f) => ara(-9, 9).every((x) => f(f(x)) === x && f(x + 1) > f(x))); return (s.c + s.a) * sec[0](s.c) + s.b; }
  if (s.kurgu === 4) { const Z = [s.z1, s.z2, s.z3], hedef = (s.z1 + s.z2 + s.z3 + 3 * s.b) / 2; return ara(-50, 50).find((b) => Math.abs(top(Z.map((z) => (z + b) / 2)) - hedef) < 1e-9); }
  { const f = parcali([[0, 0], [2, s.y1], [4, s.y2], [6, s.y3], [8, s.y4], [10, 10]]), ters = (y) => { let lo = 0, hi = 10; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) < y) lo = m; else hi = m; } return (lo + hi) / 2; }; return ara(0, 10).filter((x) => f(x) - ters(x) > 1e-6).length; }
};
S["mat-11-fonksiyon-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) return artanlar(s.n, s.m).filter((f) => f[s.k - 1] === s.k + s.q).length;
  if (s.kurgu === 2) { const f = (t) => (t >= 0 && t <= s.L ? t * t * t + t : NaN); return ara(-100, 100).filter((x) => f(s.k * x - s.d) > f(s.c - x)).length; }
  if (s.kurgu === 3) {
    const parca = (u) => s.p + s.s * (u / s.h) ** 1.5, f = (x) => { let t = x; for (let i = 0; i < 100 && (t < s.a || t > s.a + s.h); i++) t = t < s.a ? 2 * s.a - t : 2 * (s.a + s.h) - t; return parca(Math.min(s.h, Math.max(0, t - s.a))); };
    const lo = s.a - s.m * s.h, N = 200 * (s.m + s.n); let n = 0, once = Math.sign(f(lo) - s.p - 1);
    for (let i = 1; i <= N; i++) { const simdi = Math.sign(f(lo + (i * s.h) / 200) - s.p - 1); if (simdi !== once) n++; once = simdi; }
    return n;
  }
  if (s.kurgu === 4) { const q = s.p + s.w, egri = (a, b, k, x) => a + (b - a) * ((x - s.p) / s.w) ** k, Y = ara(0, 2000).map((i) => { const x = s.p + ((q - s.p) * i) / 2000; return egri(s.fp, s.fq, 1.4, x) / egri(s.gp, s.gq, 0.8, x); }), lo = Math.min(...Y), hi = Math.max(...Y); return ara(0, 100).filter((n) => n >= lo - 1e-9 && n <= hi + 1e-9).length; }
  { const f = (x) => s.V - (s.s * (x - s.a)) / s.p; return ara(-200, 300).filter((x) => f(x) > s.V - s.s * (s.i + s.e) + 1e-9 && f(x) < s.V - s.s * s.i - 1e-9).length; }
};
S["yazili-mat-11-fonksiyon-cikarim"] = { parts: (() => {
  const h = (s) => { const f = parcali([[0, -s.u], [s.a, 0], [s.a + s.b, s.t]]); return (x) => f(x) ** 2; };
  const tara = (s) => ara(0, 100 * (s.a + s.b)).map((i) => h(s)(i / 100));
  // M'ye göre simetrik, artan parçalı doğrusal örnek fonksiyon
  const sim = (s) => { const P = [[s.a, s.b], [s.a + s.d1, s.b + s.e1], [s.a + s.d2, s.b + s.e2]], T = [...P.slice(1).reverse().map(([x, y]) => [2 * s.a - x, 2 * s.b - y]), ...P]; return { f: parcali(T), ters: (y) => parcali(T.map(([x, v]) => [v, x]))(y) }; };
  const cift = (s) => { const t2 = s.t1 + s.g + 1, P = [[0, s.v0], [s.t1, s.v0 - s.d1], [t2, s.v0 - s.d1 - s.d2], [t2 + 2, s.v0 - s.d1 - s.d2 - s.d3]], g = parcali(P); return { t2, f: (x) => g(Math.max(x, -x)) }; };
  const uyg = (s, x, n) => { let t = x; for (let i = 0; i < n; i++) t = PR[s.i - 1][t - 1]; return t; };
  return {
    0: (s) => yuv([() => h(s)(0), () => sim(s).f(s.a - s.d1), () => s.c + s.m * s.k, () => ara(1, 7).find((x) => uyg(s, x, 1) === s.a), () => cift(s).f(-s.t1) + cift(s).f(cift(s).t2)][s.kurgu - 1](), 5),
    1: (s) => yuv([() => Math.max(...tara(s)), () => sim(s).ters(s.b - s.e2), () => (s.c + (s.m + s.d) * s.k) - (s.c + s.m * s.k), () => uyg(s, s.b, 3), () => { const { f } = cift(s), g = (x) => f(x - s.c) + s.k; let p = -20; for (let x = -20; x <= 20; x++) if (Math.abs(x - s.c) <= cift(s).t2 + 2 && !(g(p) >= g(x))) p = x; return p + g(p); }][s.kurgu - 1](), 5),
    2: (s) => yuv([() => { const Y = tara(s); let n = 0; for (let i = 1; i < Y.length; i++) if (Y[i] < Y[i - 1] - 1e-12) n++; return n / 100; }, () => sim(s).ters(s.b - s.e1) + sim(s).ters(s.b + s.e2), () => { let x = 0; while (!(s.c + s.m * x > s.L)) x++; return x; }, () => { let n = 1; while (!ara(1, 7).every((x) => uyg(s, x, n) === x)) n++; return n; }, () => { const { f, t2 } = cift(s); return ara(-t2 - 2, t2 + 2).filter((x) => f(x) >= f(t2) - 1e-9).length; }][s.kurgu - 1](), 5),
  };
})() };
module.exports = S;
