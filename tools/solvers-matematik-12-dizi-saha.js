// Matematik · questions/matematik-12-dizi-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// terimler tek tek üretilir, sayılır ve toplanır
const top = (a, b, g) => { let t = 0; for (let i = a; i <= b; i++) t += g(i); return t; };
const ilk = (g, a = 1) => { let i = a; while (!g(i) && i < 1e6) i++; return i; };
S["mat-12-dizi-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return top(1, 999, (n) => (s.b * n * n - s.b * s.k * n < 0 ? 1 : 0));
  if (s.kurgu === 2) { const z = s.a + (s.n - 1) * s.d; let n = 0; for (let x = s.a; x <= z; x += s.d) n++; return n; }
  if (s.kurgu === 3) { let t = s.t; for (let i = 0; i < s.n; i++) t += t; return yuv(t, 6); }
  if (s.kurgu === 4) { const T = (n) => top(1, n, (i) => s.a + (i - 1) * s.d); return T(s.n) - T(s.n - 1); }
  let n = 0; const R = s.n - 1; for (let q = -R; q <= R; q++) for (let t = -R; t <= R; t++) if (Math.max(Math.abs(q), Math.abs(t), Math.abs(q + t)) === R) n++; return n;
};
S["mat-12-dizi-saha-orta"] = (s) => {
  if (s.kurgu === 1) { let t = 0, x = -1; while (t < s.k * s.k) { x += 2; t += x; } return x; }
  if (s.kurgu === 2) { const r = kok((r) => s.a * r ** 4 - s.a * s.t ** 4, 0, 99); return yuv(s.a * r + s.a * r * r + s.a * r ** 3, 4); }
  if (s.kurgu === 3) { let a = 1, g = s.n; while (a > 1 / 2 ** s.k + 1e-12) { a /= 2; g--; } return g; }
  if (s.kurgu === 4) { let a = 1 / s.k; for (let i = 1; i < s.n; i++) a = a / (1 + a); return a; }
  return top(0, s.n - 1, (i) => s.a + i * s.d);
};
S["mat-12-dizi-saha-zor"] = (s) => {
  if (s.kurgu === 1) { let D = 189 + 3 * (s.N - 99), n = 0; while (D > 0) { n++; D -= String(n).length; } return n; }
  if (s.kurgu === 2) { let c = 1; for (let k = 2; k <= s.n; k++) c *= 1 - 1 / (k * k); return c; }
  if (s.kurgu === 3) { let a = s.a, b = s.b, t = 0; for (let i = 0; i < 6 * s.k + s.j; i++) { t += a; [a, b] = [b, b - a]; } return t; }
  if (s.kurgu === 4) return top(1, s.n, (k) => k * s.c * 2 ** k);
  let l = [s.m * 3 ** s.n, s.m * 3 ** s.n, s.m * 3 ** s.n]; for (let i = 0; i < s.n; i++) l = l.flatMap((x) => [x / 3, x / 3, x / 3, x / 3]); return yuv(l.reduce((a, b) => a + b, 0), 4);
};
const mac = (N, tur) => { let t = 0, r = 0, l = []; while (N > 1) { N /= 2; l.push(N); t += N; r++; } return { l, t, r }; };
const cay = (s, n) => { let d = s.g; for (let i = 0; i < n; i++) d /= 2; return s.o + d; };
const kul = (s, k) => { let L = s.L; for (let i = 1; i < k; i++) L += 2 * 3 * s.w; return L; };
S["yazili-mat-12-dizi-saha"] = { parts: {
  0: (s) => yuv([() => mac(2 ** s.n).l[s.k - 1], () => cay(s, 1), () => top(1, s.k - 1, () => 1), () => { let L = s.L; for (let i = 0; i < s.g; i++) L = (L * s.e) / 10; return L; }, () => kul(s, s.k)][s.kurgu - 1](), 6),
  1: (s) => yuv([() => mac(2 ** s.n).t, () => cay(s, s.j), () => top(1, s.n, (i) => i - 1), () => { let a = 100; for (let i = 0; i < 2; i++) a = (a * s.e * s.e) / 100; return a; }, () => kul(s, s.n) - s.L][s.kurgu - 1](), 6),
  2: (s) => yuv([() => ilk((n) => mac(2 ** n).t === 2 ** s.m - 1), () => ilk((n) => cay(s, n) - s.o <= s.g / 8 + 1e-9) * s.t, () => { const T = (s.m * (s.m - 1)) / 2; let n = 1, t = 0; while (t < T) { t += n; n++; } return n; }, () => { let L = s.L, n = 0; while (L >= 0.3 * s.L) { L = (L * s.e) / 10; n++; } return n; }, () => top(1, s.n, (k) => kul(s, k))][s.kurgu - 1](), 6),
} };
module.exports = S;
