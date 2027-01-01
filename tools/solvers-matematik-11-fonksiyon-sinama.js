// Matematik · questions/matematik-11-fonksiyon-sinama.js için bağımsız çözümler: bütün seçenekleri deneme, sayma, tarama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ara = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const parcali = (P) => (x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0] + 1e-12) return P[i - 1][1] + ((x - P[i - 1][0]) * (P[i][1] - P[i - 1][1])) / (P[i][0] - P[i - 1][0]); return NaN; };
const cift8 = (ys) => parcali(ys.map((y, i) => [2 * i, y]));
// bir düzeyin grafikte kaç farklı noktada alındığı: 1/840 adımla tarama (kesişimler 1/6 katlarında ya da arada işaret değişimiyle)
const kacNokta = (f, son, c) => {
  const N = son * 840; let n = 0;
  for (let i = 0; i <= N; i++) {
    const d = f(i / 840) - c;
    if (Math.abs(d) < 1e-9) n++;
    else if (i < N) { const e = f((i + 1) / 840) - c; if (Math.abs(e) > 1e-9 && d * e < 0) n++; }
  }
  return n;
};
const FP = [[2, 3, 1, 5, 6, 4], [3, 1, 2, 4, 6, 5], [2, 1, 4, 3, 6, 5], [4, 5, 6, 1, 2, 3], [6, 5, 4, 3, 2, 1], [2, 4, 6, 1, 3, 5], [3, 6, 2, 5, 1, 4], [5, 3, 1, 6, 4, 2]];
const GP = [[4, 3, 1, 5, 2, 6], [2, 3, 4, 1, 6, 5], [5, 2, 3, 4, 1, 6], [5, 2, 4, 1, 6, 3], [2, 4, 6, 3, 5, 1], [3, 6, 5, 1, 2, 4], [4, 5, 1, 6, 3, 2], [5, 4, 3, 6, 1, 2]];
const ciftler = () => {
  const L = [];
  FP.forEach((F) => GP.forEach((G) => { const y = ara(1, 6).filter((x) => F[G[x - 1] - 1] === G[F[x - 1] - 1]).length; if (y >= 1 && y <= 5) L.push(y); }));
  return L;
};
S["mat-11-fonksiyon-sinama-kolay"] = (s) => {
  if (s.kurgu === 1) return ara(1, 6).filter((i) => { const olcum = s.a + s.m * i + s["e" + i], model = s.a + s.m * i; return olcum - model > 1 || model - olcum > 1; }).length;
  if (s.kurgu === 2) { const f = cift8([s.a0, s.a1, s.a2, s.a3, s.a4]); return ara(0, 10).filter((c) => kacNokta(f, 8, c) >= 2).length; }
  if (s.kurgu === 3) { const carp = (n) => ara(1, n).reduce((p) => p * s.t, 1); return carp(s.a + s.b) - (carp(s.a) + carp(s.b)); }
  if (s.kurgu === 4) { const f = cift8([s.b0, s.b1, s.b2, s.b3, s.b4]), g = s.tip === 1 ? (x) => x : (x) => 8 - x; return ara(0, 8).filter((x) => !(f(x) > g(x))).length; }
  { let n = 1, b = 2; while (s.m * n + s.c > b) { n++; b *= 2; } return n; }
};
S["mat-11-fonksiyon-sinama-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.a * x + s.b, fark = (d) => { const g = (x) => s.c * x + d; return f(g(7)) - g(f(7)); }, hedef = fark(s.d); return ara(-200, 200).find((d) => fark(d) === hedef); }
  if (s.kurgu === 2) {
    const F = ara(0, 4).map((i) => s.f1 + [s.d1, s.d2, s.d3, s.d4].slice(0, i).reduce((t, x) => t + x, 0)), G = F.map((t, i) => s.a * t + s.b + (i === s.w - 1 ? s.e : 0));
    // dört sütuna uyan doğrusal kuralı ara; beşinci sütunun doğrusu
    for (let i = 0; i < 5; i++) for (let a = -20; a <= 20; a++) for (let b = -60; b <= 60; b++) if (F.every((t, j) => j === i || a * t + b === G[j]) && a * F[i] + b !== G[i]) return a * F[i] + b;
  }
  if (s.kurgu === 3) {
    const f = (x) => Math.cos((s.k * (x - s.h) * Math.PI) / 180), bas = s.h + s.s; let x = bas, once = f(bas), yon = Math.sign(f(bas + 0.5) - once);
    while (Math.sign(f(x + 0.5) - f(x)) === yon) x += 0.5;
    return yuv(x, 3);
  }
  if (s.kurgu === 4) return ciftler()[s.s - 1];
  { const Y = ara(1, 5).map((i) => s.b + s.m * i + s["e" + i]); return ara(-100, 200).find((c) => Y.reduce((t, y, i) => t + y - (s.m * (i + 1) + c), 0) === 0); }
};
S["mat-11-fonksiyon-sinama-zor"] = (s) => {
  if (s.kurgu === 1) { const Y = [2, 3, 4, 5].map((x, i) => s.k * x + s.b + s["e" + (i + 1)]); return ara(-50, 60).filter((k) => [2, 3, 4, 5].every((x, i) => Math.abs(Y[i] - (k * x + s.b)) <= s.d)).length; }
  if (s.kurgu === 2) {
    const f = (x) => { let t = x % (2 * s.p); if (t > s.p) t = 2 * s.p - t; return (s.h * t) / s.p; };
    const dogru = (x) => f(x) - x / s.q, son = s.q * s.h + 2 * s.p; let n = 1; // başlangıç noktası
    // her yarım periyotta fark doğrusaldır: uçların işaretine bakılır
    for (let i = 0; i * s.p < son; i++) { const a = dogru(i * s.p), b = dogru((i + 1) * s.p); if (i > 0 && a * b < 0) n++; else if (i === 0 && b < -1e-12) n++; }
    return n;
  }
  if (s.kurgu === 3) { let b = 1, n = 0; for (let i = 1; i <= 30; i++) { b *= 2; if (!(b > s.k * i - s.m)) n++; } return n; }
  if (s.kurgu === 4) { const f = cift8([s.b0, s.b1, s.b2, s.b3, s.b4]), g = (x) => 8 - x; return ara(0, 8).filter((x) => Math.abs(f(g(x)) - g(f(x))) < 1e-9).length; }
  { const lg = (x) => Math.log(x) / Math.log(s.t); let x = 1; while (lg(x + s.c) > s.d + lg(x) + 1e-12) x++; return x; }
};
S["yazili-mat-11-fonksiyon-sinama"] = { parts: (() => {
  const ustel = (s) => { const G = ara(0, 4).map((n) => s.A * s.t ** n + (n === s.w - 1 ? s.e : 0)), b = G[1] / G[0]; return { b, yanlis: ara(0, 4).find((n) => G[n] !== G[0] * b ** n), f: (n) => G[0] * b ** n }; };
  const gr = (s) => parcali([[0, s.a], [s.p, s.a + s.s * s.p], [6, s.e], [8, s.e + 2 * s.u]]);
  const tablo = (s) => { const X = [0, 1, 2].map((i) => s.h + s.j + i), G = [0, 1, 2].map((i) => 2 ** (s.j + i) + s.k); for (let h = -10; h <= 20; h++) for (let k = -50; k <= 50; k++) if (X.every((x, i) => 2 ** (x - h) + k === G[i])) return { h, k, fark: G[1] - G[0] }; };
  const cos = (s) => { const f = (x) => s.c + s.a * Math.cos((s.k * x * Math.PI) / 180); return { q: (f(0) + f(180 / s.k)) / 2, k: ara(1, 12).find((k) => Math.abs(k * (360 / s.k) - 360) < 1e-9), n: ara(0, 3599).filter((i) => Math.abs(f(i / 10) - s.c) < 1e-9 || (f(i / 10) - s.c) * (f((i + 1) / 10) - s.c) < -1e-12).length }; };
  const ucret = (s) => (x) => s.F + s.p * x;
  return {
    0: (s) => yuv([() => ustel(s).b, () => kacNokta(gr(s), 8, s.c), () => tablo(s).fark, () => cos(s).q, () => ucret(s)(s.a)][s.kurgu - 1](), 5),
    1: (s) => yuv([() => ustel(s).yanlis, () => { const f = gr(s); let i = 0; while (f((i + 1) / 100) > f(i / 100)) i++; return i / 100; }, () => tablo(s).h, () => cos(s).k, () => 2 * ucret(s)(s.a) - ucret(s)(2 * s.a)][s.kurgu - 1](), 5),
    2: (s) => yuv([() => ustel(s).f(5), () => { const f = gr(s), w = s.a + s.s * s.j; return ara(0, 100 * s.p).map((i) => i / 100).find((x) => Math.abs(f(x) - w) < 1e-9); }, () => tablo(s).k, () => cos(s).n, () => ara(1, 200).find((x) => ucret(s)(s.r * x) === 2 * ucret(s)(x))][s.kurgu - 1](), 5),
  };
})() };
module.exports = S;
