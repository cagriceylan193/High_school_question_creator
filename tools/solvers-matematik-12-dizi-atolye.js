// Matematik · questions/matematik-12-dizi-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// terimler tek tek yazılır, sayılır ya da benzetim yapılır
const BK = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 48, 54, 60, 64, 72, 80, 90];
const top = (n, g) => { let t = 0; for (let i = 1; i <= n; i++) t += g(i); return t; };
const tekrar = (n, x, g) => { for (let i = 0; i < n; i++) x = g(x, i); return x; };
// 1'den başlayan sayı sarmalı: M × M tablo
const sarmal = (M) => { const G = Array.from({ length: M }, () => Array(M).fill(0)); let x = (M - 1) / 2, y = x, n = 1, a = 1, k = 0; const Y = [[1, 0], [0, -1], [-1, 0], [0, 1]]; G[y][x] = 1; while (n < M * M) { for (let t = 0; t < 2; t++) { for (let i = 0; i < a && n < M * M; i++) { x += Y[k][0]; y += Y[k][1]; G[y][x] = ++n; } k = (k + 1) % 4; } a++; } return G; };
const fibKare = (n) => { let w = 1, h = 1, alan = 1, son = 1; for (let i = 2; i <= n; i++) { son = Math.max(w, h); alan += son * son; if (w >= h && i > 2) h += son; else w += son; } return { w, h, alan, son }; };
S["mat-12-dizi-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) { const p = s.a * s.r, q = s.a * s.r ** 4, r = kok((r) => p * r * r * r - q, 0, 99); return yuv(p * r, 4); }
  if (s.kurgu === 2) { let t = 0; for (let i = 0; i < s.n + 2; i++) for (let j = 0; j < s.n + 2; j++) if (i < 1 || j < 1 || i > s.n || j > s.n) t++; return t; }
  if (s.kurgu === 3) { let t = 0; for (let n = 1; n <= 999; n++) if (Number.isInteger(BK[s.i - 1] / n)) t++; return t; }
  if (s.kurgu === 4) return top(s.m * (s.p + s.q) + s.e, (i) => ((i - 1) % (s.p + s.q) < s.p ? 1 : 0));
  // ortak farkı 3 olan bir dizi kurulup uçlar toplanır
  { const S0 = s.n * s.t, a = kok((a) => top(s.n, (i) => a + 3 * (i - 1)) - S0, -9999, 9999); return yuv(a + a + 3 * (s.n - 1), 4); }
};
S["mat-12-dizi-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const han = (n) => (n === 0 ? 0 : han(n - 1) + 1 + han(n - 1)); return s.t * han(s.n); }
  if (s.kurgu === 2) return yuv(tekrar(s.k * s.k - 1, s.a, (h) => Math.hypot(h, s.a)), 4);
  if (s.kurgu === 3) { const p = s.k * s.m * s.m, q = s.k * s.n * s.n; return yuv(kok((x) => x - p - (q - x), p, q) - kok((y) => y / p - q / y, p, q), 4); }
  if (s.kurgu === 4) { const T = (s.n * (s.n + 1)) / 2 - s.m; for (let m = 1; m <= s.n; m++) if (top(s.n, (i) => (i === m ? 0 : i)) === T) return m; }
  { const A = top(s.n, (i) => s.a + (i - 1) * s.d), B = top(s.n, (i) => s.a + (s.n + i - 1) * s.d); for (let d = 1; d < 99; d++) { const a = (A - top(s.n, (i) => (i - 1) * d)) / s.n; if (Math.abs(top(s.n, (i) => a + (s.n + i - 1) * d) - B) < 1e-9) return d; } }
};
S["mat-12-dizi-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { let t = 0; for (let j = s.m * s.m; j < s.n * s.n; j++) t += s.c / (Math.sqrt(j) + Math.sqrt(j + 1)); return yuv(t, 4); }
  if (s.kurgu === 2) return top(s.N, (i) => (i % 2 ? 1 : -1) * (s.N - i + 1) ** 2);
  if (s.kurgu === 3) { const M = 2 * s.k + 1, G = sarmal(M); return G[0][0] + G[0][M - 1] + G[M - 1][0] + G[M - 1][M - 1]; }
  if (s.kurgu === 4) { let is = top(s.n, (i) => s.a + (i - 1) * s.d), g = 0, w = s.a; while (is > 0) { is -= w; w += s.d; g++; } return g; }
  return top(2 * s.n, (j) => (j % 2 ? 0 : 3 * ((j * s.k) ** 2 - ((j - 1) * s.k) ** 2)));
};
S["yazili-mat-12-dizi-atolye"] = { parts: {
  0: (s) => [() => tekrar(s.n, 1, (x) => 9 * x - x), () => tekrar(s.k, 1, (x) => x + x), () => ((2 * s.k + 1) * s.w) ** 2 - ((2 * s.k - 1) * s.w) ** 2, () => s.a * fibKare(s.n).son, () => tekrar(s.k - 1, s.a, (x) => x + s.d)][s.kurgu - 1](),
  1: (s) => yuv([() => tekrar(2, 81 * s.a * s.a, (x) => x - x / 9), () => tekrar(s.j, s.g, (x) => x / 2), () => s.w * s.w + top(s.n, (j) => ((2 * j + 1) * s.w) ** 2 - ((2 * j - 1) * s.w) ** 2), () => { const k = fibKare(s.m); return 2 * s.a * (k.w + k.h); }, () => top(s.n, (i) => s.a + (i - 1) * s.d)][s.kurgu - 1](), 6),
  2: (s) => [() => { let k = 1, t = 0; for (let i = 0; i < s.m; i++) { t += k; k *= 8; } return t; }, () => { const m = tekrar(4, s.g, (x) => x / 2); let n = 0; while (n * m < s.g * s.q - 1e-9) n++; return n; }, () => { for (let j = 1; j < 99; j++) if (((2 * j + 1) * s.w) ** 2 - ((2 * j - 1) * s.w) ** 2 === 8 * s.m * s.w * s.w) return j; }, () => s.a * s.a * fibKare(s.k).alan, () => { let t = 0; for (let i = 1; i <= s.n; i++) t += s.a + (i - 1) * s.d + (i < s.n ? s.c : 0); return t; }][s.kurgu - 1](),
} };
module.exports = S;
