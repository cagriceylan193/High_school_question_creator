// Matematik · questions/matematik-12-dizi-duzenek.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// diziler terim terim üretilir, toplamlar tek tek toplanarak, sıra numaraları denenerek bulunur
const fibo = (n) => { let a = 1, b = 2; for (let i = 1; i < n; i++) [a, b] = [b, a + b]; return a; };
S["mat-12-dizi-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) { for (let n = 1; n < 999; n++) if (Math.abs((n + s.a) / (n + s.b) - (s.n + s.a) / (s.n + s.b)) < 1e-12) return n; }
  if (s.kurgu === 2) { const g = (n) => n * (n + s.k); return g(s.n + 1) - g(s.n); }
  if (s.kurgu === 3) { let x = s.t * 2 ** s.k, c = 0; while (Number.isInteger(x)) { c++; x /= 2; } return c; }
  if (s.kurgu === 4) { let x = s.a; for (let i = 1; i < s.n; i++) x -= s.d; return x; }
  { let x = 1; for (let i = 0; i < s.n; i++) x = (x * s.g) % 10; return x; }
};
S["mat-12-dizi-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { const d = (s.p - s.q) / (s.q - s.p); let x = s.q; for (let i = s.p; i < s.k; i++) x += d; for (let i = s.p; i > s.k; i--) x -= d; return x; }
  if (s.kurgu === 2) { let t = 0; for (let i = 0; i < s.n; i++) t += Math.log2(2 ** s.p * (2 ** s.q) ** i); return yuv(t, 6); }
  if (s.kurgu === 3) { for (let a = -50; a <= 50; a++) for (let b = -50; b <= 50; b++) { const D = [a, b]; while (D.length < 7) D.push(D[D.length - 1] + D[D.length - 2]); if (D[5] === 3 * s.a + 5 * s.b && D[6] === 5 * s.a + 8 * s.b) return a; } }
  if (s.kurgu === 4) { let K1 = [s.a], T = s.a * s.a; for (let i = 0; i < s.n; i++) { K1 = K1.flatMap((k) => [0.8 * k, 0.6 * k]); T += K1.reduce((t, k) => t + k * k, 0); } return yuv(T, 4); }
  { let t = 0; for (let i = 1; i <= s.n; i++) t += 2 ** i + s.c * i; return t; }
};
S["mat-12-dizi-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) { const A = (n) => n * (s.p * n + s.q), B = (n) => n * (s.r * n + s.t); return yuv((A(s.k) - A(s.k - 1)) / (B(s.k) - B(s.k - 1)), 9); }
  if (s.kurgu === 2) { let t = 0; for (let i = 1; i <= s.N; i++) if (i % s.p && i % s.q) t += i; return t; }
  if (s.kurgu === 3) { const G = 6 * s.k * s.k, h = 2.4 * s.k; for (let c = 3; c < 400; c++) for (let d = 1; d < c / 2; d++) { const a = c - 2 * d, b = c - d; if (a * a + b * b === c * c && Math.abs(s.m === 1 ? (a * b) / 2 - G : (a * b) / c - h) < 1e-9) return c; } }
  if (s.kurgu === 4) { let t = 0; for (let i = 1; i <= s.n; i++) t += Number(String(s.a).repeat(i)); return t; }
  { let P = [s.m * 3 ** s.n], t = 0; for (let i = 0; i < s.n; i++) { t += P.reduce((u, x) => u + x / 3, 0); P = P.flatMap((x) => [x / 3, x / 3]); } return yuv(t, 4); }
};
S["yazili-mat-12-dizi-duzenek"] = { parts: (() => {
  const H = (n) => (n === 1 ? 1 : 2 * H(n - 1) + 1), ara = (g, y) => { for (let i = 1; i < 60; i++) if (Math.abs(g(i) - y) < 1e-6) return i; };
  const kira = (s, n) => { let x = 100 * s.a; for (let i = 1; i < n; i++) x += 100 * s.d; return x; }, dom = (s, n) => { let x = s.a; for (let i = 1; i < n; i++) x *= 1.5; return x; }, ok = (s, n) => { let x = s.b; for (let i = 1; i < n; i++) x += x; return x; };
  const top = (g, n) => { let t = 0; for (let i = 1; i <= n; i++) t += g(i); return t; };
  return {
    0: (s) => yuv([() => H(s.n), () => kira(s, s.n), () => ok(s, s.k), () => dom(s, s.n), () => fibo(s.n)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => s.t * H(s.n), () => top((i) => 12 * kira(s, i), s.n), () => ara((i) => ok(s, i), ok(s, s.m)), () => top((i) => dom(s, i), s.n), () => top(fibo, s.m)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => ara(H, H(s.m)), () => ara((i) => kira(s, i), kira(s, s.m)), () => { let x = 1; for (let i = 0; i < 12 * s.j; i++) x *= 2 ** (1 / 12); return x; }, () => ara((i) => dom(s, i), dom(s, s.m)), () => ara(fibo, fibo(s.k))][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
