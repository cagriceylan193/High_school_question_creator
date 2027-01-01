// Matematik · questions/matematik-11-veri-bulmaca.js için bağımsız çözümler: veri kümeleri yeniden kurulur, en küçük kareler
// doğrusu sayısal olarak bulunur, bilinmeyen değer tarama ile aranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const yakin = (a, b) => Math.abs(a - b) < 1e-7;
const tara = (f, bas, son, adim = 1) => { for (let i = 0; bas + i * adim <= son; i++) if (f(bas + i * adim)) return yuv(bas + i * adim); return NaN; };
const top = (l) => l.reduce((a, b) => a + b, 0);
const ort = (l) => top(l) / l.length;
// en küçük kareler doğrusu: [eğim, sabit]
const ekk = (P) => { const X = ort(P.map((p) => p[0])), Y = ort(P.map((p) => p[1])), m = top(P.map(([x, y]) => (x - X) * (y - Y))) / top(P.map(([x]) => (x - X) ** 2)); return [m, Y - m * X]; };
const dogru = (P, Q) => { const m = (Q[1] - P[1]) / (Q[0] - P[0]); return [m, P[1] - m * P[0]]; };
const deg = ([m, n], x) => m * x + n;
const DES = [[1, -2, 0, 2, -1], [-1, 2, 0, -2, 1], [1, -1, -1, 1, 0], [2, -1, -2, -1, 2], [-2, 1, 2, 1, -2], [1, -2, 1, 0, 0], [0, -1, 2, -1, 0]];
const karma = (s) => DES[s.s - 1];

S["mat-11-veri-bulmaca-kolay"] = (s) => {
  if (s.kurgu === 1) { const g = s.m * (s.x + s.p + s.j), r = s.m * s.j; return tara((x) => g - (s.m * x + s.m * s.p) === r, 0, 100); }
  if (s.kurgu === 2) { const rapor = (t) => s.m * t + s.n + s.k * s.m; return tara((n) => [0, 1, 5, 9].every((x) => s.m * x + n === rapor(x - s.k)), 0, 1000); }
  if (s.kurgu === 3) { const L = dogru([s.T, s.s], [s.T + s.d, s.s + s.m * s.d]); return yuv(deg(L, 24) - deg(L, 23)); }
  if (s.kurgu === 4) { const fark = (9 * (s.b - s.a)) / s.N; return tara((N) => { const dogruY = Array.from({ length: N }, (_, i) => (i ? 40 : 10 * s.a + s.b)), yanlis = dogruY.map((y, i) => (i ? y : 10 * s.b + s.a)); return yakin(ort(yanlis) - ort(dogruY), fark); }, 1, 60); }
  { const tahA = s.g - s.r, n = tahA - s.m * s.a; return yuv(s.m * (s.a + s.d) + n); }
};
S["mat-11-veri-bulmaca-orta"] = (s) => {
  if (s.kurgu === 1) { const b = s.a + (s.p + s.q) * s.k, D = dogru([s.a, s.p * s.s], [b, -s.q * s.s]); return tara((i) => yakin(deg(D, i / 100), 0), 0, 10000) / 100; }
  if (s.kurgu === 2) { const k1 = s.p * s.c, y1 = s.m * s.X1 + s.n + s.q * s.t, y2 = s.m * s.X2 + s.n - s.p * s.t; return tara((k2) => yakin((k1 * y1 + k2 * y2) / (k1 + k2), s.m * ((k1 * s.X1 + k2 * s.X2) / (k1 + k2)) + s.n), 1, 500); }
  if (s.kurgu === 3) { const z = s.c * (s.a * (s.x + s.j) + s.b) - s.d, r = s.a * s.j; return tara((x) => { const y = s.a * x + s.b + r; return s.c * y - s.d === z; }, 0, 100); }
  if (s.kurgu === 4) { const P = [s.p, s.m * s.p + s.n + s.e], Q = [s.p + s.h, s.m * (s.p + s.h) + s.n - s.g], L = dogru([P[0], P[1] - s.e], [Q[0], Q[1] + s.g]); return yuv(deg(L, s.p + s.h + s.w)); }
  { // N eski ölçüm doğrunun iki yanında: en küçük kareler doğrusu y = mx + n; yeni ölçümle sabit terim d artıyor
    const P = Array.from({ length: s.N }, (_, i) => [i + 1, s.m * (i + 1) + s.n]);
    return tara((Y) => { const Q = [...P, [s.a, Y]], n2 = ort(Q.map((q) => q[1])) - s.m * ort(Q.map((q) => q[0])); return yakin(n2, s.n + s.d); }, 0, 2000); }
};
S["mat-11-veri-bulmaca-zor"] = (s) => {
  if (s.kurgu === 1) { const D = (s.m - 1) * s.p + s.n + s.r, U = s.X + D / s.N, V = s.m * s.X + s.n - D / s.N;
    return tara((p) => { const q = s.m * p + s.n + s.r, dx = U - (q - p) / s.N, dy = V - (p - q) / s.N; return yakin(dy, s.m * dx + s.n); }, -50, 200); }
  if (s.kurgu === 2) { const gun = 7 * s.w, mm = 10 * (s.m * s.w + s.n); return tara((n) => yakin((s.m * (gun / 7) + n) * 10, mm), 0, 1000); }
  if (s.kurgu === 3) { const e = karma(s), Y = e.map((d, i) => s.m * (i + 1) + s.b + d).sort((a, b) => a - b), L = ekk(Y.map((y, i) => [i + 1, y])); return yuv(deg(L, s.X)); }
  if (s.kurgu === 4) { const T = s.N * s.X, x = Array.from({ length: s.N }, (_, i) => s.X + (i - (s.N - 1) / 2)); if (!yakin(top(x), T)) return NaN; const art = (m, n) => top(x.map((t) => 100 - (m * t + n))), A = art(s.m, s.n), kes = s.m * s.p + s.n;
    return tara((M) => yakin(art(M, kes - M * s.p), A - s.N * (s.X - s.p) * s.k), 0, 60); }
  { const N = s.k * s.t, c = s.t * s.D, x = Array.from({ length: N }, (_, i) => s.X + (i - (N - 1) / 2)), Y = s.m * s.X + s.n;
    return tara((k) => { const yanlis = Y + (k * c) / N; return yakin(yanlis, (s.m + s.z) * s.X + s.n + s.D - s.z * s.X); }, 1, N) + 0 * x.length; }
};
S["yazili-mat-11-veri-bulmaca"] = { parts: (() => {
  const kod = (s) => { const P = [0, 1, 2, 3].map((u) => [s.a + s.h * u, s.b + s.m * s.h * u + (s.m * s.a + s.n - s.b)]); return ekk(P); };
  const tablo = (s) => { const e = [s.e, -s.e, -s.e, s.e, 0]; return e.map((d, i) => [i + 1, s.m * (i + 1) + s.n + d + (i + 1 === s.w ? 5 * s.j : 0)]); };
  const duzelt = (s) => tara((y) => { const P = tablo(s).map(([x, v]) => [x, x === s.w ? y : v]); const [m, n] = ekk(P); return yakin(m, s.m) && yakin(n, s.n); }, 0, 200);
  const sil = (s) => tara((r) => { const e = karma(s).map((d, i) => (i + 1 === s.w ? r : d)); return top(e) === 0; }, -10, 10);
  const isit = (s, hedef) => tara((x) => hedef(x) >= s.m * s.q + s.n, 0, 200);
  return {
    0: (s) => yuv([() => kod(s)[0], () => ort(tablo(s).map((p) => p[1])), () => sil(s), () => isit(s, (x) => s.m * x + s.n), () => s.m * (s.q - s.a - s.d) - (s.m * s.q - s.m * s.a)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => kod(s)[1], () => s.m * ort(tablo(s).map((p) => p[0])) + s.n, () => s.m * s.w + s.n + sil(s), () => isit(s, (x) => s.m * x + s.n - s.m * s.k), () => tara((g) => s.m * s.q - s.m * (s.a + g) === s.m * (s.q - s.a - s.d), 0, 100)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => deg(kod(s), s.Q), () => duzelt(s), () => top(karma(s).map((d, i) => s.m * (i + 1) + s.n + d - (s.m * (i + 1) + s.n - s.c))), () => { const x = isit(s, (t) => s.m * t + s.n - s.m * s.k); return s.m * x + s.n + s.m * s.k; }, () => tara((x) => s.m * s.q - s.m * x === 0, 0, 200) - tara((x) => s.m * s.q - s.m * x === s.m * (s.q - s.a - s.d), 0, 200)][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
