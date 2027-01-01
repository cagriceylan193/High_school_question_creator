// Matematik · questions/matematik-11-fonksiyon-parcali.js için bağımsız çözümler: kurallar durum durum uygulanır,
// bilinmeyenler deneme ya da ince taramayla bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [a, b] aralığında step adımıyla tarayıp f(x) = 0 olan noktaları bul (ikiye bölmeyle keskinleştir)
const kokler = (f, a, b, step) => { const r = []; const ekle = (x) => { if (!r.some((t) => Math.abs(t - x) < 1e-4)) r.push(x); };
  for (let x = a; x < b; x += step) { const u = f(x), v = f(x + step); if (Math.abs(u) < 1e-9) ekle(x); else if (u * v < 0) { let p = x, q = x + step; for (let i = 0; i < 60; i++) { const m = (p + q) / 2; if (f(p) * f(m) <= 0) q = m; else p = m; } ekle(p); } } return r; };
const tamlar = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// dakika dakika biriken parçalı ücret
const kademe = (x, dilimler) => { let t = 0; for (let i = 1; i <= x; i++) t += dilimler(i); return t; };

S["mat-11-fonksiyon-parcali-kolay"] = (s) => {
  if (s.kurgu === 1) { let T = s.a; for (let i = 0; i < s.t; i++) T -= 2; let P = s.P; for (let d = s.c; d > T; d--) P += s.k; return P; }
  if (s.kurgu === 2) { const h = (x) => { let A = s.B, B = 0; for (let i = 0; i < x; i++) { A += s.p; B += s.q; } return A > B ? A : B; }; return h(10 * s.c - s.u) + h(10 * s.c + s.w); }
  if (s.kurgu === 3) { let K = s.a, L = s.b; for (let i = 0; i < s.t; i++) { if (K < s.m) K++; L--; } return Math.abs(K - L); }
  if (s.kurgu === 4) { const f = (m) => s.A + kademe(m, (i) => (i <= 2 ? 0 : i <= 10 ? s.b : s.c)); return f(s.x) + f(s.z) - f(s.x + s.z); }
  return kademe(s.t, (i) => s.p + (i > s.d ? s.q : 0));
};
S["mat-11-fonksiyon-parcali-orta"] = (s) => {
  if (s.kurgu === 1) { const ikinci = s.F + kademe(s.n - s.m, () => s.p); for (let k = -2000; k <= 2000; k++) if (k + s.r * s.n === ikinci) return k; return -1; }
  if (s.kurgu === 2) { const bul = []; for (let k = 1; k <= 200; k++) { const f = (x) => (x < s.s ? x + k : k * x); if (f(f(s.c)) === s.N) bul.push(k); } return bul.length === 1 ? bul[0] : -1; }
  if (s.kurgu === 3) { const r = kokler((x) => Math.abs(x - s.a) - Math.abs(x - s.b) - s.c, -50, 80, 0.25); return r.length === 1 ? yuv(r[0], 3) : -1; }
  if (s.kurgu === 4) { const g = (x) => (x < 0 ? 2 * x + s.k : s.m - x); return tamlar(-100, 100).filter((x) => Number.isFinite(Math.sqrt(g(x) - s.a))).length; }
  const h = tamlar(0, (s.n - s.m) * 100).map((i) => s.A - s.k * Math.abs(s.m + i / 100 - s.c)), lo = Math.min(...h), hi = Math.max(...h);
  return tamlar(-500, 500).filter((y) => y >= lo - 1e-9 && y <= hi + 1e-9).length;
};
S["mat-11-fonksiyon-parcali-zor"] = (s) => {
  if (s.kurgu === 1) { const A = (x) => (x <= s.d ? s.F : s.F + s.p * (x - s.d)); const r = kokler((x) => A(x) - s.q * x, 0, 400, 0.5); return r.length === 2 ? yuv(r[0] + r[1], 3) : -1; }
  if (s.kurgu === 2) { let en = Infinity; for (let i = 0; i <= s.c * 10; i++) { const x = i / 10; en = Math.min(en, s.u * x + s.w * Math.abs(x - s.b) + s.z * Math.abs(x - s.c)); } return yuv(en, 3); }
  if (s.kurgu === 3) { const bul = [];
    for (let b = -60; b <= 60; b++) for (let a = -60; a <= 60; a++) { const f = (x) => (x < s.s ? s.m * x + a : x + b); if (s.m * s.s + a === s.s + b && a > s.s - 1 && f(f(0)) === s.c) bul.push(f(s.p) + f(-s.q)); }
    return bul.length === 1 ? bul[0] : -1; }
  if (s.kurgu === 4) { const d = (t) => Math.min(s.v1 * t, s.v1 * (s.t1 + s.n)) - (s.t1 * (s.v1 - s.w) + s.w * t); const r = kokler(d, 0, 200, 0.25); return r.length === 2 ? yuv(r[1] - r[0], 3) : -1; }
  const f = (x) => kademe(x, (i) => (i <= s.n ? s.p : i <= 2 * s.n ? s.q : s.r));
  let en = Infinity; for (let x = 0; x <= s.N; x++) en = Math.min(en, f(x) + f(s.N - x));
  return f(s.N) - en - s.Sb;
};

const YAZILI = [
  (s) => { const K = (x) => kademe(x, (i) => (i <= s.n ? s.p : s.r)) - (s.F + s.c * x); const bul = (v) => tamlar(0, 3 * s.n).filter((x) => K(x) === v);
    return [K(s.n + s.k), bul(0)[0], bul((s.p - s.c) * (s.n - s.m) + (s.r - s.c) * 5 * s.j)[0]]; },
  (s) => { const g = (x) => { let y = x + s.e; for (let i = s.m + 1; i <= x; i++) y += 1; return y; }, h = (x) => s.k * g(x) + 10;
    return [h(s.u), h(s.m + s.v1), tamlar(0, 200).filter((x) => h(x) === s.k * (s.m + s.e + 2 * s.j) + 10)[0]]; },
  (s) => { const f = (x) => (x <= s.r ? x + s.p : x - s.r); const uygula = (x, k) => { for (let i = 0; i < k; i++) x = f(x); return x; };
    let k = 1; while (!tamlar(1, s.n).every((x) => uygula(x, k) === x)) k++; return [f(s.a), k, uygula(s.a, s.N)]; },
  (s) => { const bul = []; for (let a = -100; a <= 100; a++) for (let b = -100; b <= 100; b++) { const f = (x) => (x < s.s ? x + a : b * x); if (f(s.p) === s.P && f(s.q) === s.Q) bul.push([a, b, f(f(s.p))]); } return bul.length === 1 ? bul[0] : [-1, -1, -1]; },
  (s) => { let c = s.y0, tam = -1; const N = {}; for (let t = 1; t <= 60; t++) { c = c < s.H ? c + s.b : Math.min(100, c + s.a); if (c === s.H && tam < 0) tam = t; N[t] = c - t; } return [N[s.t1], tam, N[tam + s.j]]; },
];
S["yazili-mat-11-fonksiyon-parcali"] = { parts: Object.fromEntries([0, 1, 2].map((j) => [j, (s) => YAZILI[s.kurgu - 1](s)[j]])) };
module.exports = S;
