// Matematik · questions/matematik-11-log-karsilastirma.js için bağımsız çözümler: logaritma formülü yerine kuvvet sayma, tek tek tarama ve ikiye bölme.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// log_b n: ikiye bölmeyle b^t = n
const lg = (b, n) => kok((t) => Math.pow(b, t) - n, -40, 60);
// b^m ≤ n olan en büyük m (tam sayı çarpımıyla)
const tk = (b, n) => { let m = 0, p = b; while (p <= n) { p *= b; m++; } return m; };
const say = (a, b, f) => { let c = 0; for (let n = a; n <= b; n++) if (f(n)) c++; return c; };

S["mat-11-log-karsilastirma-kolay"] = (s) => {
  if (s.kurgu === 1) return [1, 2, 3, 4, 5].filter((i) => lg(i + 1, Math.pow(i + 1, s.k) + (s["s" + i] ? 1 : -1) * s["d" + i]) > s.k).length;
  if (s.kurgu === 2) { const oku = (d, p) => { let v = 1; for (let i = 0; i < p; i++) v *= 10; let t = 0; for (let j = 0; j < d; j++) t += v; return t; }; return yuv(oku(s.d1, s.p) / oku(s.d2, s.q)); }
  if (s.kurgu === 3) return Math.round(Math.pow(10, s.m * lg(10, s.p) + s.n * lg(10, s.q)));
  if (s.kurgu === 4) { let x = s.N, bas = 0; for (;;) { bas++; if (x <= 1e-9) return bas; x = Math.log(x) / Math.log(s.b); if (Math.abs(x) < 1e-9) x = 0; } }
  { const x = kok((t) => lg(s.b, t - s.c) - (s.k + 0.5), s.c + 1e-6, 1e5); return Math.floor(x); }
};
S["mat-11-log-karsilastirma-orta"] = (s) => {
  if (s.kurgu === 1) return say(1, 20000, (x) => { const v = Math.log(x) / Math.log(s.b * s.b); return v > Math.log(s.p) / Math.log(s.b) + 1e-12 && v < Math.log(s.p + s.d) / Math.log(s.b) - 1e-12; });
  if (s.kurgu === 2) { const l = [[s.Bt, s.T], [s.Bm, s.Md], [s.Bl, s.L]].map(([b, n]) => [lg(b, n), n]).sort((a, b) => a[0] - b[0]); return l[0][1] + l[2][1]; }
  if (s.kurgu === 3) return say(2, 3000, (a) => { const v = Math.log(s.N) / Math.log(a); return v > s.m + 1e-12 && v < s.m + 1 - 1e-12; });
  if (s.kurgu === 4) { const D = Math.floor(((Math.pow(s.b, s.x0 - 1) - s.s * (s.x0 - 1) - s.n) * (100 - s.r) + (Math.pow(s.b, s.x0) - s.s * s.x0 - s.n) * s.r) / 100); let x = 1; while (!(Math.pow(s.b, x) - (s.s * x + s.n) > D)) x++; return x; }
  { const c = s.t * (Math.pow(s.b, s.k) - 1); return yuv(kok((x) => lg(s.b, x + c) - lg(s.b, x) - s.k, 0.01, 5000), 4); }
};
S["mat-11-log-karsilastirma-zor"] = (s) => {
  if (s.kurgu === 1) return say(1, s.N, (n) => tk(s.q, n) === tk(s.q + 1, n));
  if (s.kurgu === 2) { let k = 0; while ((k + 1) / s.q < lg(s.b, s.N)) k++; return k; }
  if (s.kurgu === 3) return say(1, s.N, (n) => (BigInt(s.a) ** BigInt(n)).toString().length === (BigInt(s.a) ** BigInt(n + 1)).toString().length);
  if (s.kurgu === 4) return say(1, 30000, (n) => Math.round(Math.log(n) / Math.log(s.b)) === s.k);
  return say(1, s.N, (n) => { for (let m = 0, p = 1; p < n + s.c; m++, p *= s.b) if (n < p) return true; return false; });
};
S["yazili-mat-11-log-karsilastirma"] = { parts: (() => {
  const tam = (s) => tk(2, s.A) + tk(3, s.B) + tk(5, s.C);
  const bas = (s, sinir) => { let x = s.m, k = 0; while (!(x < sinir)) { x /= 2; k++; } return k; };
  const hi = (s) => 10 * s.a * Math.pow(2, s.s) * Math.pow(10, s.t);
  const lb = (s) => s.p * 1.585 + s.q * 2.322 + s.r * 2.807;
  return {
    0: (s) => yuv([() => tam(s), () => s.m / 2 / 2 / 2, () => { let t = 0; for (let i = 0; i < s.r; i++) t += hi(s); return t; }, () => kok((x) => lg(s.a, x) - 2, 0.5, 100), () => { let t = 0; for (let i = 0; i < s.p; i++) t += 1.585; for (let i = 0; i < s.q; i++) t += 2.322; for (let i = 0; i < s.r; i++) t += 2.807; return t; }][s.kurgu - 1](), 4),
    1: (s) => yuv([() => { let n = 1; for (let i = 0; i < tam(s); i++) n *= 2; return n; }, () => bas(s, 1), () => tk(2, hi(s) / (10 * s.a)), () => kok((x) => lg(s.c, x) - 2, 0.5, 100) - kok((x) => lg(s.a, x) - 2, 0.5, 100), () => kok((t) => Math.pow(4, t) - Math.pow(2, lb(s)), 0, 100)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { let x = 1; while (!(Math.log(x) / Math.log(4) > Math.max(tk(2, s.A), tk(3, s.B)) + 1e-12)) x++; return x; }, () => bas(s, 0.301), () => s.u * (s.t * 1 + s.s * 0.301), () => say(1, 200, (x) => lg(s.b, x) < 2 - 1e-9 && lg(s.a, x) > 2 + 1e-9), () => { let n = 0; while (Math.pow(2, n) < Math.pow(2, lb(s))) n++; return n; }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
