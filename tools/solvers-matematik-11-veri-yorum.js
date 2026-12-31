// Matematik · questions/matematik-11-veri-yorum.js için bağımsız çözümler: sayma, tarama ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || -1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const ort = (l) => l.reduce((t, x) => t + x, 0) / l.length;
const dogru = ([x1, y1], [x2, y2]) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
S["mat-11-veri-yorum-kolay"] = (s) => {
  if (s.kurgu === 1) { const P = [s.a, s.b, s.c, s.d, s.e, s.g, s.h].map((y, i) => [i + 1, y]), A = P[2]; return P.filter(([x, y]) => x > A[0] && y < A[1]).reduce((t, [x]) => t + x, 0); }
  if (s.kurgu === 2) { const P = [s.a, s.b, s.c, s.d, s.e, s.g, s.h].map((y, i) => ({ kg: i + 1, y })), agir = [...P].sort((m, n) => n.kg - m.kg)[0], iyi = [...P].sort((m, n) => n.y - m.y)[0]; return iyi.y - agir.y; }
  if (s.kurgu === 3) { const xs = [s.l]; for (const g of [s.p, s.q, s.r, s.t, s.w]) xs.push(xs[xs.length - 1] + g); let c = 0; for (let x = 0; x <= 40; x++) if (x > Math.min(...xs) && x < Math.max(...xs) && !xs.includes(x)) c++; return c; }
  if (s.kurgu === 4) { const K = dogru([1, s.a + s.b], [4, 4 * s.a + s.b]), L = dogru([1, s.c + s.n], [4, 4 * s.c + s.n]); return yuv(K(s.d) - K(0) - (L(s.d) - L(0)), 5); }
  const t = (x) => s.m * x + s.n; return 2 * t(s.p) - t(2 * s.p);
};
S["mat-11-veri-yorum-orta"] = (s) => {
  if (s.kurgu === 1) { const x = 7, olcum = s.m * x + s.n + s.r; return yuv(kok((b) => olcum - (s.m * x + b) + s.s, -999, 999), 5); }
  if (s.kurgu === 2) { let en = -Infinity; for (let i = 0; i <= 1000; i++) en = Math.max(en, s.n - s.m * (s.a - s.d + (2 * s.d * i) / 1000)); return yuv(en, 5); }
  if (s.kurgu === 3) { const n = 11, xQ = 4; for (let k = 1; k <= 500; k++) { const yP = s.m * (xQ + k) + n + s.a, yQ = s.m * xQ + n - s.b; if (yP - yQ === s.m * s.k + s.a + s.b) return k; } return NaN; }
  if (s.kurgu === 4) return dogru([s.D, s.n], [s.D - 1, s.m + s.n])(s.D) && yuv(s.m * kok((x) => x - s.D, -1, 999) + s.n, 5);
  const P = [[1, s.p - s.e], [3, s.p + s.e], [7, s.p + 6 * s.k - s.g], [9, s.p + 6 * s.k + s.g]], m1 = [ort([P[0][0], P[1][0]]), ort([P[0][1], P[1][1]])], m2 = [ort([P[2][0], P[3][0]]), ort([P[2][1], P[3][1]])]; return yuv(dogru(m1, m2)(s.X), 5);
};
S["mat-11-veri-yorum-zor"] = (s) => {
  if (s.kurgu === 1) { const T = [5 * (s.X + s.u), 5 * (s.Y + s.w)], mx = (T[0] - (s.X + 5 * s.u)) / 4, my = (T[1] - (s.Y + 5 * s.w)) / 4; return yuv(dogru([mx, my], [mx + 1, my + s.m])(s.t), 5); }
  if (s.kurgu === 2) { const Y = [s.a, s.b, s.c, s.d].map((e, i) => s.m * 2 * (i + 1) + s.n + e), asagi = Math.max(...Y.map((y, i) => s.m * 2 * (i + 1) + s.n - y)); for (let x = -50; x < 500; x++) if (s.m * x + s.n - asagi >= s.T) return x; return NaN; }
  if (s.kurgu === 3) { const Y = [s.p, s.p + s.m + s.r, s.p + 2 * s.m + s.s, s.p + 3 * s.m + s.t, s.p + 4 * s.m], g = dogru([1, Y[0]], [5, Y[4]]); return yuv(Math.max(...[2, 3, 4].map((x) => Math.abs(Y[x - 1] - g(x)))), 5); }
  if (s.kurgu === 4) { const top = s.m * s.p + s.m * s.q + 2 * s.n + 3 * s.r, e = kok((t) => s.m * s.p + s.n + 2 * t + (s.m * s.q + s.n + t) - top, -99, 99); return yuv(s.m * s.p + s.n + 2 * e, 5); }
  const T = kok((t) => s.a * t + s.b - (s.a * s.T + s.b), -999, 999); return yuv(s.m * T + s.n, 4);
};
S["yazili-mat-11-veri-yorum"] = { parts: (() => {
  const P = (s) => [1, 2, 3, 4, 5, 6, 7].map((x) => [x, s.m * x + s.n + (x === s.j ? s.s : 0)]);
  // aykırı noktayı dışarıda bırakan doğru: altı noktanın aynı doğruda olduğu seçim
  const uyan = (s) => { const L = P(s); for (let i = 0; i < 7; i++) { const R = L.filter((_, k) => k !== i), g = dogru(R[0], R[5]); if (R.every(([x, y]) => Math.abs(g(x) - y) < 1e-9)) return { i, g, L }; } return null; };
  const AB = (s) => [[s.X - 3, s.Y - 3 * s.m - s.e], [s.X - 1, s.Y - s.m + s.e], [s.X + 1, s.Y + s.m + s.g], [s.X + 3, s.Y + 3 * s.m - s.g]];
  return {
    0: (s) => yuv([() => { const u = uyan(s); return u.g(1) - u.g(0); }, () => kok((a) => a * 2.5 - 2.5 * s.k, 0, 999), () => s.m * 3 + s.n, () => s.a * s.x + s.b, () => ort(AB(s).map((p) => p[1]))][s.kurgu - 1](), 4),
    1: (s) => yuv([() => uyan(s).L[uyan(s).i][0], () => 2.5 * s.k * ((2.5 * s.x) / 2.5) + s.n, () => { let y = s.n; for (let i = 0; i < s.L; i++) y += s.m; return y; }, () => s.c * (s.a * s.x + s.b) - s.d, () => { const A = AB(s); return ort(A.map((p) => p[1])) - s.m * ort(A.map((p) => p[0])); }][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { const u = uyan(s), [x, y] = u.L[u.i]; return Math.abs(y - u.g(x)); }, () => kok((t) => s.k * t - 2.5 * s.k * s.d, 0, 999), () => { let c = 0; for (let h = 7; h <= s.L; h++) c++; return c; }, () => kok((x) => s.c * (s.a * x + s.b) - s.d - (s.c * (s.a * s.z + s.b) - s.d), -999, 999), () => { const A = AB(s), mx = ort(A.map((p) => p[0])), my = ort(A.map((p) => p[1])); return my + (s.m + s.h) * s.k - (my + s.m * s.k) + 0 * mx; }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
