// Matematik · questions/matematik-11-log-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// logaritma kullanılmadan: çarparak/bölerek sayma, tam sayı deneme, kök arama ve sayısal alan
const us = (b, n) => { let p = 1; for (let i = 0; i < Math.abs(n); i++) p *= b; return n < 0 ? 1 / p : p; }, kac = (N, b) => { let n = 0; while (N > 1.0000001) { N /= b; n++; } return n; };
S["mat-11-log-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) { let n = 0; while (us(s.b, n + 1) < s.N) n++; return n; }
  if (s.kurgu === 2) { let x = s.c * us(s.b, s.n), t = 0; while (x > s.c) { x /= s.b; t++; } return t; }
  if (s.kurgu === 3) return yuv(kok((x) => s.b ** x * s.c - s.c * us(s.b, s.k), 0, 20), 5);
  if (s.kurgu === 4) return us(s.b, s.q) - us(s.b, s.p);
  return yuv(kok((x) => x * Math.log(us(s.b, s.r)) - (x + (s.r - 1) * s.m) * Math.log(s.b), -1, 100), 5);
};
S["mat-11-log-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) { let N = us(2, s.p) * us(3, s.q), t = 0; while (N % 2 === 0) { N /= 2; t += 0.301; } while (N % 3 === 0) { N /= 3; t += 0.477; } return yuv(t, 5); }
  if (s.kurgu === 2) { let n = 0; for (let x = -100; x <= 100; x++) if (s.c - x * x > 0) n++; return n; }
  if (s.kurgu === 3) return yuv(kok((x) => Math.log(x) / Math.log(s.c) - s.k, 0.5, 1e4) - kok((x) => Math.log(x) / Math.log(s.b) - s.k, 0.5, 1e4), 3);
  if (s.kurgu === 4) { let f = s.f0, n = 0; while (f < s.f0 * us(2, s.k) * 0.99) { f *= 2 ** (1 / 12); n++; } return n; }
  return yuv(kok((x) => Math.log(x) / Math.log(s.b) + Math.log(x) / Math.log(s.b * s.b) - 3 * s.k, 1, 1e5), 2);
};
S["mat-11-log-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let x = s.a + 1; x < s.a + 3000; x++) if (Math.log(x - s.a) / Math.log(1 / s.b) > -s.k + 1e-9) n++; return n; }
  if (s.kurgu === 2) { const l = Math.log(s.b), g = (t) => t * t - s.p * s.q - (s.p - s.q) * t; return yuv(Math.exp(l * (kok(g, 0, 60) + kok(g, -60, 0))), 3); }
  if (s.kurgu === 3) { const g = (x) => 4 ** x - s.m * 2 ** (x + 1) + s.n; return yuv(g(enBuyuk((x) => -g(x), -2, 5)), 4); }
  if (s.kurgu === 4) { let t = 0; for (let i = 2; i <= us(s.b, s.k); i++) t += Math.log(i / (i - 1)); return yuv(t / Math.log(s.b), 5); }
  const P = [[1, 0], [us(s.b, s.p), s.p], [us(s.b, s.q), s.q]], u = [0, 1, 2].map((i) => Math.hypot(P[i][0] - P[(i + 1) % 3][0], P[i][1] - P[(i + 1) % 3][1]));
  let al = 0; for (let i = 0; i < 3; i++) { const a = P[i], b = P[(i + 1) % 3]; al += ((b[0] - a[0]) * (a[1] + b[1])) / 2; } return u[0] + u[1] > u[2] ? yuv(Math.abs(al), 5) : NaN;
};
S["yazili-mat-11-log-gunluk"] = { parts: {
  0: (s) => yuv([() => { let x = s.C * us(s.b, s.n); for (let i = 0; i < s.k; i++) x /= s.b; return x; }, () => kok((x) => s.b ** x - us(s.b, s.k), -1, 10), () => us(s.b, s.n), () => kok((e) => e - 4.8 - 1.5 * ((s.A * 2) / 5), 0, 50), () => { let a = 1e4; for (let i = 0; i < s.n; i++) a /= 2; return a; }][s.kurgu - 1](), 5),
  1: (s) => yuv([() => { let x = s.C * us(s.b, s.n), t = 0; while (x > s.C) { x /= s.b; t++; } return t; }, () => us(s.b, s.m) - us(s.b, s.k), () => kac(us(s.b, s.m), s.b), () => 10 ** (4.8 + 1.5 * (3 + 2 * s.m)) / 10 ** (4.8 + 1.5 * 3), () => { let t = 1; for (let i = s.n; i < s.m; i++) t += t; return t; }][s.kurgu - 1](), 3),
  2: (s) => yuv([() => (s.C * us(s.b, s.n) * (s.b - 1)) / s.b, () => kok((x) => s.b ** x - us(s.b, s.k) - (us(s.b, s.N) - us(s.b, s.k)), -1, 12), () => { let n = 0; while (us(s.b, n) < s.N) n++; return n; }, () => kok((d) => 1.5 * d - Math.log10(us(1000, s.r)), 0, 20), () => { let a = 1; for (let i = 0; i < 4; i++) a /= 2; return a * s.G * s.s; }][s.kurgu - 1](), 5),
} };
module.exports = S;
