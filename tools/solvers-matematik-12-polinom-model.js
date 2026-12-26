// Matematik · questions/matematik-12-polinom-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// polinomlar katsayı dizisiyle: c[i] · x^i
const deger = (c, x) => c.reduceRight((t, a) => t * x + a, 0);
const carp = (a, b) => { const o = Array(a.length + b.length - 1).fill(0); a.forEach((p, i) => b.forEach((q, j) => { o[i + j] += p * q; })); return o; };
S["mat-12-polinom-ozellik-kolay"] = (s) => {
  if (s.kurgu === 1) { let p = [1]; for (let i = 0; i < s.n; i++) p = carp(p, [-1, s.b, s.a]); p[1] += s.a; return p.reduce((x, y) => x + y, 0); }
  if (s.kurgu === 2) { const l = [s.a, 1], u = carp(carp(l, l), l); return u[0] - s.b * l[0] + 10 * s.c; }
  if (s.kurgu === 3) { const P = Array(s.k * s.m + 1).fill(0); for (let i = 0; i <= s.m; i++) P[s.k * i] = 1; const Q = Array(s.n + 1).fill(1); return carp(carp(P, Q), Q).length - 1; }
  if (s.kurgu === 4) return carp(carp([s.q, 1], [-s.p, 1]), [-s.r, 1])[0] * s.k;
  return [s.A, s.B, s.C, s.D][2 * s.t - s.c] + s.t + s.t + s.t;
};
S["mat-12-polinom-hacim-model"] = (s) => {
  if (s.kurgu === 1) { const V = deger([s.a * s.b * s.h, s.a * s.b + s.a * s.h + s.b * s.h, s.a + s.b + s.h, 1], s.t); return V / (s.t + s.a) / (s.t + s.b); }
  if (s.kurgu === 2) { for (let L = 1; L < 80; L++) for (let W = 1; W <= L; W++) if ([1, 2, 3].every((x) => Math.abs(x * (L - 2 * x) * (W - 2 * x) - (4 * x ** 3 - 4 * (s.p + s.q) * x * x + 4 * s.p * s.q * x)) < 1e-9)) return L; }
  if (s.kurgu === 3) { for (let x = 1; x < 60; x++) if (x > s.b && x * (x + s.a) * (x - s.b) - x ** 3 === s.D) return x; }
  if (s.kurgu === 4) { for (let x = 1; x < 60; x++) if ((x - s.a) ** 3 + x ** 3 + (x + s.a) ** 3 === s.T) return x - s.a + x + x + s.a; }
  return yuv(kok((r) => 3 * r * r * (r + s.h) - s.V0, 0.01, 100));
};
S["mat-12-polinom-iki-kosul"] = (s) => {
  if (s.kurgu === 1) return yuv(s.B + ((s.A - s.B) * (s.c + s.b)) / (s.a + s.b)); // iki noktadan geçen doğru
  if (s.kurgu === 2) { for (let a = -40; a <= 40; a++) for (let b = -40; b <= 40; b++) if (1 + a + b - s.R === 0 && deger([-s.R, b, a, 1], s.t) === s.A) return deger([-s.R, b, a, 1], s.u); }
  if (s.kurgu === 3) { const g = (x) => (x + s.b) * (x - s.a) * (x - s.a); return (g(s.c) * s.N) / g(0); }
  if (s.kurgu === 4) { const sag = (x) => 2 * s.a * x * x + 2 * s.b * x + 2 * s.a + 2 * s.c; for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) for (let c = 0; c < 12; c++) if ([0, 1, 5].every((x) => deger([c, b, a], x + 1) + deger([c, b, a], x - 1) === sag(x))) return deger([c, b, a], s.d); }
  // x³ + bx² + cx + e: üç değerden b, c, e (tam sayı arama yerine farklarla)
  const f3 = (x) => x ** 3, D1 = (f3(s.q) - f3(s.p)) / (s.q - s.p), D2 = (f3(s.r) - f3(s.q)) / (s.r - s.q), b = -(D2 - D1) / (s.r - s.p), c = -D1 - b * (s.p + s.q), e = s.k - f3(s.p) - b * s.p ** 2 - c * s.p;
  return yuv(f3(s.d) + b * s.d ** 2 + c * s.d + e);
};
const PM = (s) => (t) => deger([0, s.p * s.q, -(s.p + s.q), 1], t);
S["yazili-mat-12-polinom-model"] = { parts: { 0: (s) => PM(s)(s.t), 1: (s) => { for (let t = 1; t < 50; t++) if (PM(s)(t) === 0) return t; }, 2: (s) => { let n = 0; for (let i = 1; i < 30000; i++) if (PM(s)((i - 0.5) / 1000) < 0) n++; return yuv(n / 1000, 2); } } };
module.exports = S;
