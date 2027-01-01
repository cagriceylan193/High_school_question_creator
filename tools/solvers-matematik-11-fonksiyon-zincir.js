// Matematik · questions/matematik-11-fonksiyon-zincir.js için bağımsız çözümler: işlemler adım adım uygulanır, ters değerler deneme ile aranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const dizi = (n, a = 0) => Array.from({ length: n }, (_, i) => a + i);
// [a, b] üzerinde koşulu sağlayan ilk tam sayı
const ara = (a, b, k) => dizi(b - a + 1, a).find(k);
const yedi = (k, m) => (x) => ((k * x + m) % 7) + 1;
// x = 0, 2, 4, 6 düğümlü zikzak ve f(x) = t çözümleri
const zik = (V) => (x) => { const i = Math.min(2, Math.floor(x / 2)); return V[i] + ((V[i + 1] - V[i]) * (x - 2 * i)) / 2; };
const kokler = (g, t) => { const l = []; for (let i = 0; i < 6000; i++) { let a = i / 1000, b = (i + 1) / 1000; const p = g(a) - t, q = g(b) - t; if (p === 0) l.push(a); else if (p * q < 0) { for (let j = 0; j < 50; j++) { const m = (a + b) / 2; if ((g(m) - t) * p > 0) a = m; else b = m; } l.push(a); } } if (g(6) === t) l.push(6); return l; };

S["mat-11-fonksiyon-zincir-kolay"] = (s) => {
  if (s.kurgu === 1) { const V = [s.y0, s.y1, s.y2, s.y3], f = (x) => V[x / 2], g = (x) => s.c - f(x - s.p); return g(2 * (s.i - 1) + s.p); }
  if (s.kurgu === 2) { let x = s.s, n = 0; while (x <= s.L) { x = 2 * x - s.b; n++; } return n; }
  if (s.kurgu === 3) return ara(0, 2000, (u) => s.c * (u + s.b) - s.d === s.z);
  if (s.kurgu === 4) { const f = yedi(s.k, s.m), g = yedi(s.p, s.q); return ara(1, 7, (x) => f(g(x)) === s.a); }
  return dizi(2000, -500).filter((x) => { const u = s.a * x - s.b; return u >= s.p && u <= s.q; }).length;
};
S["mat-11-fonksiyon-zincir-orta"] = (s) => {
  if (s.kurgu === 1) { const D = [(x) => x + s.a, (x) => x * s.k, (x) => x - s.b], P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], r = P.map((p) => p.reduce((x, i) => D[i](x), 17)); return Math.max(...r) - Math.min(...r); }
  // tek yansımanın sabit noktası aranır
  if (s.kurgu === 2) { const h = (x) => 2 * s.m - x + s.d; return ara(0, 100, (x) => h(x) === x); }
  if (s.kurgu === 3) { const A = s.s * s.a, B = s.n - s.c, g = (u) => { const x = u / s.a; return A * x + B + s.c; }; return yuv(g(s.k)); }
  if (s.kurgu === 4) return ara(10, 99, (x) => 3 * (Number(String(x).split("").reverse().join("")) + s.k) === s.z && x % 10 !== 0);
  return dizi(500).filter((x) => { const h = Math.sqrt(x - s.p); return s.c - h >= 0; }).length;
};
S["mat-11-fonksiyon-zincir-zor"] = (s) => {
  if (s.kurgu === 1) { const lab = (j) => ((s.mu * j + s.ek) % 7) + 1, f = {}; [0, 1, 2].forEach((j) => { f[lab(j)] = lab((j + 1) % 3); }); [3, 4, 5, 6].forEach((j) => { f[lab(j)] = lab(j === 6 ? 3 : j + 1); }); let p = lab(s.jp), q = lab(3 + s.jq); for (let i = 0; i < s.N; i++) { p = f[p]; q = f[q]; } return p + q; }
  if (s.kurgu === 2) for (let x = 0; x <= 2000; x++) for (let c = 0; c <= 200; c++) { const a = x / 2 + c, b = a / 2 + c, d = b / 2 + c; if (a === s.x1 && d === s.x3) return x; }
  if (s.kurgu === 3) { const f = zik([s.v0, s.v1, s.v2, s.v3]); return kokler(f, s.c).reduce((t, u) => t + kokler(f, u).length, 0); }
  if (s.kurgu === 4) for (let a = 1; a <= 10; a++) for (let b = 0; b <= 50; b++) { const f = (x) => a * x + b, F = (x) => f(f(f(x))); if (F(s.s) === s.W && F(s.s + s.d) - F(s.s) === s.D) return f(s.t); }
  { const f = (x) => (x <= s.m ? x + s.a : x - s.b); return dizi(500, 1).filter((x) => f(f(x)) === s.c).reduce((t, x) => t + x, 0); }
};
const yp = (s) => {
  if (s.kurgu === 1) { const al = (x) => (x - s.k) / s.r, sat = (e) => (s.r - 2) * e - s.k, X = s.r * s.E + s.k; return [al(X), ara(0, 20000, (x) => al(x) === s.F), X - sat(al(X))]; }
  if (s.kurgu === 2) { const f = (x) => (s.k * x + s.m) % 7, g = (x) => (x <= 3 ? x + 1 : 2 * x - 2); return [f(g(s.a)), dizi(13).map((i) => i / 2).find((x) => g(x) === f(s.b)), f(f(f(s.c)))]; }
  if (s.kurgu === 3) { const v = (h) => 331 + 0.6 * (s.t - 6 * h); return [yuv(v(s.H), 2), yuv(v(1) - v(2), 2), ara(0, 20, (h) => Math.abs(v(h) - (331 + 0.6 * s.t - 3.6 * s.J)) < 1e-9)]; }
  if (s.kurgu === 4) { const uc = (x) => s.p * (x - 2 * s.k) ** 2; let say = 0; for (let i = 0; i < s.x; i++) for (let j = 0; j < s.x; j++) if (i < s.k || j < s.k || i >= s.x - s.k || j >= s.x - s.k) say++; return [uc(s.x), ara(2 * s.k, 200, (x) => uc(x) === s.p * s.z * s.z), say]; }
  const g = (T) => (8 * T + s.b - 10 * s.q) / 10;
  return [yuv(g(s.T0)), dizi(60000).map((i) => i / 100).find((T) => Math.abs(g(T) - s.N) < 1e-6 / 1), ara(0, 200, (T) => g(T) === T)];
};
S["yazili-mat-11-fonksiyon-zincir"] = { parts: { 0: (s) => yp(s)[0], 1: (s) => yp(s)[1], 2: (s) => yp(s)[2] } };
module.exports = S;
