// Matematik · questions/matematik-11-fonksiyon-olcek.js için bağımsız çözümler: parçalı fonksiyonlar noktalardan kurulur,
// eşitlikler tarama ve ikiye bölme ile, alanlar küçük adımlarla toplanarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// artan f için f(t) = y olan t
const kok = (f, y, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) < y) lo = m; else hi = m; } return yuv((lo + hi) / 2, 5); };
const parca = (P) => (t) => { let i = 1; while (i < P.length - 1 && t > P[i][0]) i++; const [a, b] = P[i - 1], [c, d] = P[i]; return b + ((d - b) * (t - a)) / (c - a); };
const say = (a, b, kosul) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };

S["mat-11-fonksiyon-olcek-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = parca([[0, 0], [30, s.A], [60, s.B], [90, s.C], [120, s.D]]), g = (h) => f(h * 60); return yuv(g(0.5) + g(1.5)); }
  if (s.kurgu === 2) { const km = [s.h + s.a, s.h + s.a + s.b, s.h + s.a + s.b + s.c].map((x) => x / 10), metre = [0, 1, 2].map((i) => km[i] * 1000); return yuv((metre[2] - metre[0]) / (3 * 60 - 60)); }
  if (s.kurgu === 3) { const f = parca([[0, 0], [s.a, s.p], [s.b, s.H], [s.c, s.H + s.r]]); return kok((t) => f(s.k * t), s.H, 0, s.c / s.k); }
  if (s.kurgu === 4) { const mmF = 10 * s.r * s.w, mmG = 10 * s.w; return yuv(mmF / mmG + (mmF - mmG)); }
  let tl = s.x - s.c, avro = 0; while (tl >= s.r) { tl -= s.r; avro++; } return (avro + tl / s.r) * s.s;
};
S["mat-11-fonksiyon-olcek-orta"] = (s) => {
  if (s.kurgu === 1) { for (let k = 1; k <= 200; k++) if (Math.abs(s.H - s.a * k * s.p - s.q) < 1e-9) return k; return NaN; }
  if (s.kurgu === 2) { const fark = (x) => s.n / x - s.n / (s.k * x); return kok((x) => -fark(x), -s.D, 1, 1000); }
  if (s.kurgu === 3) { const ucret = (litre) => { const m3 = litre / 1000; return Math.min(m3, s.n) * s.p + Math.max(m3 - s.n, 0) * s.q; }; return kok(ucret, s.T, 0, 1e6); }
  if (s.kurgu === 4) { for (let h = 1; h <= 200; h++) { const B = (x) => s.m * x, T = (x) => x + h; if (Math.abs(B(T(s.x)) - T(B(s.x))) === s.D) return h; } return NaN; }
  for (let sn = 0; sn <= 5000; sn++) { const K = (s.a - s.b * (sn / 60)) * 1000, L = s.c + s.d * sn; if (Math.abs(K - L) < 1e-6) return sn; } return NaN;
};
S["mat-11-fonksiyon-olcek-zor"] = (s) => {
  if (s.kurgu === 1) { let yol = 0, sn = 0; const ivme = s.a * 60; while (yol < s.D * 1000 - 1e-6) { const hiz = (x) => (x < ivme ? (s.V * x) / ivme : s.V); yol += (hiz(sn) + hiz(sn + 1)) / 2; sn++; } return yuv(sn / 60, 4); }
  if (s.kurgu === 2) return kok((x) => (x - s.c) / s.r - x / (s.r + s.e), 0, 0, 1e6);
  if (s.kurgu === 3) { const f = parca([[0, 0], [40, s.H1], [80, s.H2], [100, s.H2 + s.w]]), ilk = (u) => (u <= s.d ? u : s.d + s.k * (u - s.d)); return kok((u) => f(ilk(u)), s.V, 0, s.d + (100 - s.d) / s.k); }
  if (s.kurgu === 4) { const F = [s.p, s.p + s.q, s.p + s.q + s.r, s.p + s.q + s.r + s.s], b = (2 * s.m) / 2, a = (s.k * s.p) / F[0], f = parca([[2, F[0]], [4, F[1]], [6, F[2]], [8, F[3]]]); return kok((x) => a * f(x / b), s.W, 2 * b, 8 * b); }
  const icinde = (x) => x >= s.p && x <= s.q; return say(-500, 500, (x) => icinde(s.k * x) && icinde(x / s.m));
};
S["yazili-mat-11-fonksiyon-olcek"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const mm = (dk) => (s.H - (s.a * dk) / 60) * 10; return yuv(mm(0) - mm(1)); }
    if (s.kurgu === 2) return yuv(1000 * parca([[0, s.o / 10], [7, s.A], [14, s.B], [21, s.C], [28, s.D]])(14));
    if (s.kurgu === 3) return yuv((s.a * s.x + s.b) / s.x);
    if (s.kurgu === 4) { const u = s.k * s.x; let alan = 0; for (let i = 0; i < u; i++) alan += u; return alan; }
    return yuv(60 / s.p);
  },
  1: (s) => {
    if (s.kurgu === 1) { const dk = 20 * s.t; return yuv((s.H - (s.a * dk) / 60) * 10, 4); }
    if (s.kurgu === 2) { const f = parca([[0, s.o / 10], [7, s.A], [14, s.B], [21, s.C], [28, s.D]]); return kok((h) => 1000 * f(7 * h), 1000 * s.W, 0, 4); }
    if (s.kurgu === 3) return yuv((s.a * 12 * s.n + s.b) / s.n);
    if (s.kurgu === 4) { for (let x = 1; x < 200; x++) if ((s.k * x) ** 2 === s.L ** 2) return x; return NaN; }
    return (s.p * s.d) / 60;
  },
  2: (s) => {
    if (s.kurgu === 1) { let dk = 0; while ((s.H - (s.a * dk) / 60) * 10 > 1e-6) dk++; return dk; }
    if (s.kurgu === 2) { const f = parca([[0, s.o / 10], [7, s.A], [14, s.B], [21, s.C], [28, s.D]]), g = (h) => 1000 * f(7 * h); return yuv((g(4) - g(1)) / 3, 4); }
    if (s.kurgu === 3) { const d = 2 * s.n; return yuv((100 * (s.a * 12 * d + s.b)) / d); }
    if (s.kurgu === 4) return yuv((s.k * s.k) / (s.k / s.g) ** 2, 5);
    let km = 0, dk = 0; while (dk < s.T) { dk += s.p; km++; } return km;
  },
} };
module.exports = S;
