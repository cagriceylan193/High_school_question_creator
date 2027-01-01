// Matematik · questions/matematik-11-ters-durum.js için bağımsız çözümler: ters fonksiyon formülü yazılmadan
// ileri yönde hesaplayıp arama, ikiye bölme ve benzetim (deste dizme, tablo şifresi) ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [a, b] aralığında artan ya da azalan g için g(x) = 0
const kok = (g, a, b) => { const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return yuv((a + b) / 2); };
const GUN = [[0, 1, 2, 0, 3, 1, 4, 0, 2, 5], [2, 0, 3, 1, 2, 4, 0, 5, 2, 6], [1, 3, 0, 1, 4, 2, 1, 5, 6, 1], [3, 0, 1, 4, 3, 2, 5, 6, 3, 7]];
const ANAHTAR = [[3, 1, 4, 2], [2, 4, 1, 3], [4, 1, 3, 2], [2, 3, 4, 1], [4, 3, 1, 2], [3, 4, 2, 1]];

S["mat-11-ters-durum-kolay"] = (s) => {
  if (s.kurgu === 1) return kok((d) => 3 * d - s.c - s.n, 0, 1000);
  if (s.kurgu === 2) { const T = GUN[s.p - 1].map((o) => s.t + o); let en = 10; for (let m = 0; m < 1024; m++) { const kalan = T.filter((_, i) => !(m & (1 << i))); if (kalan.every((t, i) => kalan.indexOf(t) === i)) en = Math.min(en, 10 - kalan.length); } return en; }
  if (s.kurgu === 3) { const d = [2.5, 2.7, 7.8, 1.2][s.j - 1], M = d * s.a ** 3; return kok((x) => d * x * x * x - M, 0, 100); }
  if (s.kurgu === 4) { let n = 0; for (let y = -100; y <= 200; y++) { const t = (s.L - y) / s.c; if (t >= 0 && t <= s.T) n++; } return n; }
  { let kat = s.k, n = 0; while (kat < s.k * 3 ** s.n) { kat *= 3; n++; } return n; }
};
S["mat-11-ters-durum-orta"] = (s) => {
  if (s.kurgu === 1) { const d = []; for (let i = 1; i <= s.n; i++) d.push(i, s.n + i); return d[s.p - 1]; }
  if (s.kurgu === 2) { const H = s.L + s.s * s.d, Y = 10 * (H - s.s * s.e), h = (t) => 10 * (H - ((H - s.L) / s.d) * (t - s.t)); return kok((t) => h(t) - Y, s.t, s.t + s.d); }
  if (s.kurgu === 3) { const K = (s.a + s.b * s.t) ** 2; return kok((t) => (s.a + s.b * t) ** 2 - K, 0, 100); }
  if (s.kurgu === 4) { const T = 1 / (1 / s.r + 1 / s.x); return kok((x) => 1 / (1 / s.r + 1 / x) - T, 1e-6, 10000); }
  { const p = 80 - s.a * s.m, q = 80 + s.b * s.n, sure = (80 - p) / s.a, f = (t) => (t <= sure ? p + s.a * t : 80 + s.b * (t - sure)); return kok((t) => f(t) - q, 0, 1000); }
};
S["mat-11-ters-durum-zor"] = (s) => {
  if (s.kurgu === 1) { const A = (x) => s.a + s.b * x, B = (x) => s.a + s.b * (s.x + s.k) - (s.b + s.g) * s.x + (s.b + s.g) * x; const tA = (y) => kok((x) => A(x) - y, -1000, 1000), tB = (y) => kok((x) => B(x) - y, -1000, 1000); return yuv(kok((y) => tA(y) - tB(y) - s.k, 0, 800), 4); }
  if (s.kurgu === 2) { const harf = []; for (let k = 1; k <= 4 * s.m; k++) harf.push(k); const sifre = []; for (let no = 1; no <= 4; no++) { const col = ANAHTAR[s.g - 1].indexOf(no); harf.forEach((k) => { if ((k - 1) % 4 === col) sifre.push(k); }); } return sifre[s.p - 1]; }
  if (s.kurgu === 3) { const w = s.n + (s.b * (s.c - 1) - s.d * (s.a - 1)) / (s.a * s.c); for (let n = 1; n <= 2000; n++) { const E = s.c * (s.a * n + s.b) + s.d; if (Math.abs(((E - s.b) / s.a - s.d) / s.c - w) < 1e-9) return n; } return NaN; }
  if (s.kurgu === 4) { const S1 = (a) => 1 / (1 / s.o - 1 / a), top = (a) => a + S1(a), a = s.o + s.m, T = top(a); return yuv(Math.abs(kok((x) => top(x) - T, 2 * s.o, 100000) - a), 4); }
  { const T = (t) => s.M - (t - s.h) ** 2 / s.k; return yuv(kok((t) => T(t) - (s.M - (s.q * s.q) / s.k), s.h - 5.5, s.h) - kok((t) => T(t) - (s.M - (s.p * s.p) / s.k), s.h - 5.5, s.h), 4); }
};
S["yazili-mat-11-ters-durum"] = { parts: {
  0: (s) => [() => 1.5 * (s.x + 1), () => s.p + s.F / s.x, () => s.c * (3 * s.L) + s.F, () => { let n = s.N; for (let t = 0; t < s.a; t++) n *= 2; return n; }, () => new Set(Array.from({ length: 2 * s.s + 1 }, (_, i) => (i - s.s) ** 2 + s.c)).size][s.kurgu - 1](),
  1: (s) => [() => kok((x) => 1.5 * (x + 1) - 1.5 * (s.z + 1), 0, 100), () => kok((x) => s.p + s.F / x - (s.p + s.F / s.z), 1, 10000), () => kok((L) => s.c * 3 * L + s.F - (3 * s.c * s.z + s.F), 0, 1000), () => kok((t) => s.N * 2 ** (t / s.k) - s.N * 2 ** s.b, 0, 200), () => { for (let n = 0; n <= s.s; n++) if (n * n + s.c === s.q * s.q + s.c) return n; return NaN; }][s.kurgu - 1](),
  2: (s) => [() => { const boy = (no) => kok((x) => 1.5 * (x + 1) - no, -10, 200); return yuv(boy(40 + 3 * s.j) - boy(40), 4); }, () => { let y = s.p + s.F / 1; for (let x = 2; x <= 1e7; x *= 10) y = s.p + s.F / x; return Math.round(y); }, () => kok((m) => s.c * m + s.F - (3 * s.c * s.g + s.F), 0, 10000), () => { const inv = (v) => kok((t) => s.N * 2 ** (t / s.k) - v, -100, 200); return yuv(inv(s.r * 3 * s.N) - inv(3 * s.N), 4); }, () => Math.max(...Array.from({ length: s.s + 1 }, (_, n) => n * n + s.c))][s.kurgu - 1](),
} };
module.exports = S;
