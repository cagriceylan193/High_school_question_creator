// Matematik · questions/matematik-11-log-tablo.js için bağımsız çözümler: tablodaki sayılar alınır, taban ve sabitler
// tarama ya da ikiye bölmeyle aranır, sayma soruları tek tek sayılır, rakam ve sıfır soruları BigInt ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
const lg = (b, x) => Math.log(x) / Math.log(b);
const ara = (kosul, lo = 1, hi = 100000) => { for (let i = lo; i <= hi; i++) if (kosul(i)) return i; return NaN; };
const yakin = (a, b) => Math.abs(a - b) < 1e-9;

S["mat-11-log-tablo-kolay"] = (s) => {
  if (s.kurgu === 1) { const x1 = s.s, x3 = s.s * s.r * s.r, a = Math.pow(x3 / x1, 1 / (2 * s.d)); return yuv(x1 * a ** s.d, 4); }
  if (s.kurgu === 2) { const m = [1.8, 2.4, 2.7, 3.6, 4.5, 5.4, 6.4, 7.2, 8.1, 9.6], L = m.map((x) => Math.round(Math.log10(x) * 1000)), hedef = L[s.i - 1] + 1000 * s.k, tam = Math.floor(hedef / 1000), j = L.indexOf(hedef - 1000 * tam); return yuv(m[j] * 10 ** tam); }
  if (s.kurgu === 3) { const x = [s.h + 1, s.h + s.b, s.h + s.b * s.b], h = x[0] - 1, a = x[1] - h; return ara((t) => t > h && yakin(lg(a, t - h), s.n)); }
  if (s.kurgu === 4) { const w = (s.A + 2 * s.B) / 10; return yuv(kok((v) => s.A / 10 + 2 * v - w, -100, 100)); }
  if (s.kurgu === 5) { const M = 2 ** (s.k * s.p), N = 2 ** (s.k * s.q), a = 2, b = kok((t) => lg(t, M) - s.p, 1.0001, 100); return yuv(lg(b, N), 5) + 0 * a; }
};
S["mat-11-log-tablo-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((a) => lg(a, s.c * s.b ** s.m) - lg(a, s.c) - s.m, 1.0001, 1000), 5);
  if (s.kurgu === 2) { const u = s.U / 10, v = (s.U + s.S) / 10, w = (s.U + s.k * s.S) / 10, egim = (v - u) / Math.log(s.r); return yuv(s.m * Math.exp((w - u) / egim), 4); }
  if (s.kurgu === 3) { const c = kok((t) => lg(t, s.a ** s.p) - s.p, 1.0001, 100), d = kok((t) => lg(t, s.b ** s.q) - s.q, 1.0001, 100); return ara((x) => x > 1 && Math.abs(lg(d, lg(c, x)) - s.n) < 1e-7, 2, 20000); }
  if (s.kurgu === 4) return ara((k) => yakin(lg(s.b, k * s.b ** s.i), s.i + s.j) && yakin(lg(s.b, k * s.b ** (s.i + s.d)), s.i + s.j + s.d));
  if (s.kurgu === 5) { const c = (Math.floor(10 * (s.k + Math.log10(s.k))) + s.t) / 10; return Math.floor(kok((x) => x + Math.log10(x) - c, 0.5, 20)); }
};
const L9 = { 2: 301, 3: 477, 4: 602, 5: 699, 6: 778, 7: 845, 8: 903, 9: 954 };
const carpan = (n) => { let t = 0; for (const [p, l] of [[2, 301], [3, 477], [7, 845]]) while (n % p === 0) { n /= p; t += l; } return t / 1000; };
S["mat-11-log-tablo-zor"] = (s) => {
  if (s.kurgu === 1) return Number(String(BigInt(s.a) ** BigInt(s.n))[0]);
  if (s.kurgu === 2) { const x1 = s.a - s.c, x2 = s.a * s.a - s.c, a = ara((t) => t > 1 && t * t - t === x2 - x1, 2, 100), c = a - x1; return ara((x) => x + c === a ** 3, -1000, 2000); }
  if (s.kurgu === 3) {
    const P = [[2, 1], [2, 3], [3, 1], [1, 2], [2, 2], [3, 2], [1, 1], [4, 1]], Q = [[1, 2], [1, 2], [1, 2], [4, 1], [1, 3], [1, 3], [2, 3], [1, 2]], R = [[4, 1], [5, 1], [1, 4], [3, 2], [4, 2], [2, 5]];
    const n = ([e, f]) => 2 ** e * 3 ** f, x = n(P[s.i - 1]), y = n(Q[s.i - 1]), z = n(R[s.j - 1]);
    const [a, b] = P[s.i - 1], [c, d] = Q[s.i - 1], p = carpan(x), q = carpan(y), D = a * d - b * c, u = (p * d - b * q) / D, v = (a * q - c * p) / D;
    let m = z, e = 0, f = 0; while (m % 2 === 0) { m /= 2; e++; } while (m % 3 === 0) { m /= 3; f++; } return yuv(e * u + f * v, 3);
  }
  if (s.kurgu === 4) { const c = s.a, d = kok((t) => lg(t, s.a * s.a) - 1, 1.0001, 100); let n = 0; for (let x = 1; x <= 20000; x++) if (lg(c, x) < lg(d, x) + s.m - 1e-9) n++; return n; }
  if (s.kurgu === 5) { const o = String(BigInt(s.d) ** BigInt(s.n)); return s.n - o.length; }
};
S["yazili-mat-11-log-tablo"] = { parts: (() => {
  const AV = (n) => [1.26, 1.58, 2, 2.51, 3.16, 3.98, 5.01, 6.31, 7.94][n - 1];
  const N = (s) => [42, 63, 84, 126, 147, 168][s.i - 1];
  return {
    0: (s) => yuv([() => carpan(N(s)), () => 10 ** s.k, () => ara((a) => yakin(lg(a, s.b ** s.p), s.p), 2, 50), () => ara((a) => yakin(lg(a, s.b ** s.s), s.s), 2, 50), () => s.k + Math.round(Math.log10(AV(s.i)) * 10) / 10][s.kurgu - 1](), 4),
    1: (s) => yuv([() => String(BigInt(N(s)) ** BigInt(s.n)).length, () => Math.round(10 ** (0.3 * s.j)), () => ara((K) => yakin(lg(s.b, K), s.r)), () => { let n = 0; for (let x = 1; x <= 3000; x++) { const v = lg(s.b, x); if (v > s.p + 1e-9 && v <= s.p + 1 + 1e-9) n++; } return n; }, () => AV(Math.round(10 * Math.log10(AV(s.i) * AV(s.j))))][s.kurgu - 1](), 4),
    2: (s) => yuv([() => 845 / Math.round(carpan(N(s)) * 1000), () => { let t = 0, L = s.k; while (L < s.k + 3 * s.m - 1e-9) { t += s.d; L += 0.3 * s.j; } return t; }, () => lg(s.b, s.b ** s.r * s.b ** s.q), () => { let n = 0; for (let x = 1; x <= s.N; x++) { const v = lg(s.b, x); if (Math.abs(v - Math.round(v)) < 1e-9) n++; } return n; }, () => AV(Math.round(10 * Math.log10(Math.sqrt(AV(2 * s.m)))))][s.kurgu - 1](), 2),
  };
})() };
module.exports = S;
