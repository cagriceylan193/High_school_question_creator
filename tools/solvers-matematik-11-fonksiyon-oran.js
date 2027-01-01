// Matematik · questions/matematik-11-fonksiyon-oran.js için bağımsız çözümler: deneme, sayma, tarama, sayısal kök bulma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ara = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const parcali = (P) => (x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0] + 1e-12) return P[i - 1][1] + ((x - P[i - 1][0]) * (P[i][1] - P[i - 1][1])) / (P[i][0] - P[i - 1][0]); return NaN; };
const cift8 = (ys) => parcali(ys.map((y, i) => [2 * i, y]));
// [lo, hi] aralığında işaret değiştiren fonksiyonun kökü (ikiye bölme)
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return yuv((lo + hi) / 2, 12); };
const alan = (f, son) => { const N = 4000; let t = 0; for (let i = 0; i < N; i++) t += f(((i + 0.5) * son) / N); return (t * son) / N; };
S["mat-11-fonksiyon-oran-kolay"] = (s) => {
  if (s.kurgu === 1) { const b = Math.pow(s.r, 1 / s.d), f = (x) => s.A * Math.pow(b, x - s.s); return yuv(f(s.s + 3 * s.d), 5); }
  if (s.kurgu === 2) return ara(1, s.a + s.b + s.c).reduce((t) => t + ara(1, s.m).reduce((u) => u + s.p, 0), 0);
  if (s.kurgu === 3) { const f = cift8([s.f0, s.f1, s.f2, s.f3, s.f4]), g = cift8([s.g0, s.g1, s.g2, s.g3, s.g4]); return yuv(f(2) / g(2) + f(6) / g(6), 6); }
  if (s.kurgu === 4) { const M = parcali([[0, 0], [s.n, s.n * s.c1], [s.k * s.n, s.k * s.n * (s.c1 - s.d)]]); return yuv(M(s.n) / s.n - M(s.k * s.n) / (s.k * s.n), 6); }
  { const f = cift8([s.f0, s.f1, s.f2, s.f3, s.f4]), a = ara(1, 20).find((a) => a * f(2) === s.k * s.f1); return a * f(6); }
};
S["mat-11-fonksiyon-oran-orta"] = (s) => {
  if (s.kurgu === 1) return ara(0, 200).find((b) => s.a * s.m + b === s.r * (s.a * s.n + b));
  if (s.kurgu === 2) { const f = parcali([[0, s.h0], [2, s.h1], [4, s.h2]]), hedef = s.m * s.k * (s.h0 + 2 * s.h1 + s.h2); return ara(1, 40).find((n) => Math.abs(alan((x) => s.m * f(x / n), 4 * n) - hedef) < 1e-3); }
  if (s.kurgu === 3) { const t2 = s.t + s.n * s.h, oran = Math.pow(2, s.n); return kok((p) => Math.pow(2, t2 / p) / Math.pow(2, s.t / p) - oran, 0.5, 100); }
  if (s.kurgu === 4) { const g = cift8([s.g0, s.g1, s.g2, s.g3, s.g4]); return ara(-2, 12).filter((x) => x >= s.a && x <= s.b && x >= 0 && x <= 8 && Math.abs(g(x)) > 1e-9).length; }
  { const a = s.a, b = s.a + s.d, fiyat = s.c * a * b * s.k * s.k, k = kok((k) => s.c * (a * k) * (b * k) - fiyat, 0.1, 50); return yuv(b * k, 5); }
};
S["mat-11-fonksiyon-oran-zor"] = (s) => {
  if (s.kurgu === 1) { const oran = s.t * s.t, toplam = s.A * (s.t + s.t * s.t); const b = kok((b) => (b ** 3 + b ** 4) / (b + b * b) - oran, 0.5, 20), k = toplam / (b + b * b); return yuv(k * b ** 5, 3); }
  if (s.kurgu === 2) { const A = (x) => (s.FA + s.a * x) / x, B = (x) => (s.FB + s.b * x) / x; return kok((x) => A(x) - 2 * B(x), 0.01, 1000); }
  if (s.kurgu === 3) return ara(0, 12).filter((x) => { const f = s.q + s.p * x, g = x + s.c; return ara(-60, 60).some((z) => z * g === f); }).length;
  if (s.kurgu === 4) {
    const f = parcali([[0, s.h0], [2, s.h1], [4, s.h2]]), a = ara(1, 20).find((a) => a * s.h1 === s.m * s.h1), taban = alan(f, 4);
    const b = ara(1, 40).find((b) => Math.abs(alan((x) => a * f(x / b), 4 * b) / taban - s.m * s.n) < 1e-3);
    return yuv(a * f((s.n * s.j) / b), 6);
  }
  { const hK = (t) => (s.h * s.A + t * s.v1 * s.A) / s.A, hL = (t) => (t * s.v2 * s.B) / s.B; return kok((t) => hK(t) - s.r * hL(t), 0, 1000); }
};
S["yazili-mat-11-fonksiyon-oran"] = { parts: (() => {
  const M = (s) => (x) => s.F + s.c * x;
  const dg = (s) => ({ f: (x) => s.q + s.p * x, g: (x) => x - s.s });
  const ust = (s) => { const y1 = s.A * s.t, y3 = s.A * s.t ** 3, b = Math.round(Math.sqrt(y3 / y1)); return { b, k: y1 / b }; };
  const L = (s) => { // L biçimini birim karelerle say: alan ve dış kenar sayısı
    const dolu = (i, j) => i >= 0 && j >= 0 && i < s.a && j < s.b && !(i >= s.a - s.c && j >= s.b - s.d); let A = 0, P = 0;
    for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) if (dolu(i, j)) { A++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([u, v]) => { if (!dolu(i + u, j + v)) P++; }); }
    return { A, P };
  };
  const yol = (arka, s, n) => 2 * ((2 * s.t) / arka) * n;
  return {
    0: (s) => yuv([() => M(s)(0), () => ust(s).b, () => dg(s).f(s.a) / dg(s).g(s.a), () => L(s).A * s.j * s.j, () => yol(s.t, s, s.n)][s.kurgu - 1](), 10),
    1: (s) => yuv([() => M(s)(40) / 40, () => ust(s).k, () => ara(-20, 20).find((x) => dg(s).g(x) === 0), () => L(s).P * s.j, () => ara(1, 500).find((n) => yol(s.t, s, n) === 4 * s.m)][s.kurgu - 1](), 10),
    2: (s) => yuv([() => ara(1, 2000).find((x) => M(s)(x) <= (s.c + s.e) * x), () => { const u = ust(s); let x = 0; while (!(u.k * u.b ** x > s.N)) x++; return x; }, () => ara(-100, 200).find((x) => dg(s).g(x) !== 0 && dg(s).f(x) === s.r * dg(s).g(x)), () => { const { A, P } = L(s); return kok((x) => (A * x * x) / (P * x) - s.k, 0.001, 1000); }, () => yol((2 * s.t) / s.r, s, s.n) - yol(s.t, s, s.n)][s.kurgu - 1](), 10),
  };
})() };
module.exports = S;
