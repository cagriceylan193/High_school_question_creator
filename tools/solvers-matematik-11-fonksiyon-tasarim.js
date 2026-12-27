// Matematik · questions/matematik-11-fonksiyon-tasarim.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// fonksiyonlar gerçekten uygulanır; ters değerler kök aramayla, sayımlar tek tek bulunur
const yam = (P) => (x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0] || i === P.length - 1) return P[i - 1][1] + ((x - P[i - 1][0]) * (P[i][1] - P[i - 1][1])) / (P[i][0] - P[i - 1][0]); };
S["mat-11-fonksiyon-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => { while (x > s.p) x -= s.p; return x === s.a ? s.m : x === s.b ? s.n : NaN; }; return g(s.a + s.k * s.p) + g(s.b + s.j * s.p); }
  if (s.kurgu === 2) { const g = yam([[0, 0], [s.p, s.q], [s.p + s.d, s.q + s.e]]); return yuv(kok((x) => g(x) - s.q, 0, s.p + s.d) + g(s.p + s.d), 4); }
  if (s.kurgu === 3) { const g = (x) => s.a * x - s.b; return g(g(s.c)); }
  if (s.kurgu === 4) { let u = s.F, t = 60; while (t < s.h * 60 + s.m) { u += s.p; t += 60; } return u; }
  const g = (x) => (x - s.h - s.p) * (x - s.h - s.q), o = (s.p + s.q) / 2 + s.h; return yuv(kok(g, -100, o) + kok(g, o, 100), 4);
};
S["mat-11-fonksiyon-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => (s.b * x - s.b * s.c) ** 2 - (s.b * s.k) ** 2; return yuv(kok(g, s.c, 500), 4); }
  if (s.kurgu === 2) return yuv(kok((x) => (x - s.a) ** 2 - s.k * s.k, s.a, 500), 4);
  if (s.kurgu === 3) { let v = 0; for (let i = 0; i < s.A + s.d; i++) v += (i < s.A ? s.p : s.q) / 100; return yuv(v, 4); }
  if (s.kurgu === 4) { const g = (d) => { const f1 = (x) => s.a * x + s.m * (s.a - 1), g1 = (x) => s.c * x + d; return f1(g1(3)) - g1(f1(3)); }; return yuv(kok(g, -1000, 1000), 4); }
  const g = yam([[0, 0], [s.w * 0.4, s.h], [s.w, 0]]); return yuv(integral((x) => s.k * g(x / s.m), 0, s.m * s.w, 5000), 2);
};
S["mat-11-fonksiyon-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) { let p = s.a, q = 1; for (let i = 0; i < 3 * s.n + 2; i++) [p, q] = [q, q - p]; return p / q; }
  if (s.kurgu === 2) { let N = 2 ** s.i * 3 ** s.j, t = 0; while (N % 2 === 0) { N /= 2; t += s.p; } while (N % 3 === 0) { N /= 3; t += s.q; } return t; }
  if (s.kurgu === 3) { const git = (i, son) => { if (i === s.n) return 1; let t = 0; for (let v = son + 1; v <= s.m; v++) t += git(i + 1, v); return t; }; return git(0, 0); }
  if (s.kurgu === 4) { const P = kok((x) => x / s.k + s.c - x, 0, 1000), D = [[0, 0], [s.c, 0], [P, P], [0, s.c]]; let t = 0; D.forEach((a, i) => { const b = D[(i + 1) % 4]; t += (a[0] * b[1] - a[1] * b[0]) / 2; }); return yuv(Math.abs(t), 4); }
  const g = (x) => Math.abs(x * x - 2 * s.p * x + s.p * s.p - s.m); let n = 0; for (let k = 1; k < 80; k++) { let d = 0, e = 0; for (let x = -20.00371; x < 40; x += 0.001) { const w = Math.sign(g(x) - k); if (e && w !== e) d++; e = w; } if (d === 4) n++; } return n;
};
S["yazili-mat-11-fonksiyon-tasarim"] = { parts: {
  0: (s) => yuv([() => { const x = s.a * s.p + s.b; return x * x; }, () => { let t = 0; for (let i = 0; i < s.K0 + s.d; i++) t += i < s.K0 ? s.a : s.a + s.e; return t; }, () => kok((t) => 10 * (s.v1 + s.w) * t - 10 * s.w * s.h - 10 * s.v1 * t, 0, 100), () => enBuyuk((x) => -((x - s.h - s.p) * (x - s.h - s.p - 2 * s.d) + s.k), -10, 40), () => kok((h) => h * 100 * s.A - 1000 * s.q * s.t, 0, 10 * s.h1)][s.kurgu - 1](), 3),
  1: (s) => yuv([() => { for (let x = 1; x < 100; x++) if ((s.a * x + s.b) ** 2 === (s.a * s.n + s.b) ** 2) return x; }, () => { let T = s.K0 * s.a + s.g * (s.a + s.e), n = 0; while (T > 0) { T -= n < s.K0 ? s.a : s.a + s.e; n++; } return n; }, () => { const t = kok((t) => 10 * (s.v1 + s.w) * t - 10 * s.w * s.h - 10 * s.v1 * t, 0, 100); return 10 * s.v1 * t; }, () => { const g = (x) => (x - s.h - s.p) * (x - s.h - s.p - 2 * s.d) + s.k; return g(enBuyuk((x) => -g(x), -10, 40)); }, () => kok((t) => 1000 * s.q * t - 100 * s.A * 10 * s.h1, 0, 1000)][s.kurgu - 1](), 3),
  2: (s) => yuv([() => { const x = s.p * s.p; return s.a * x + s.b; }, () => { let t = 0; for (let i = 0; i < s.K0 + s.d; i++) t += i < s.K0 ? s.a : s.a + s.e; return t / (s.K0 + s.d); }, () => 10 * s.v1 * s.s - (10 * (s.v1 + s.w) * s.s - 10 * s.w * s.h), () => (0 - s.h - s.p) * (0 - s.h - s.p - 2 * s.d) + s.k, () => kok((t) => 1000 * s.q * t - 100 * s.A * 10 * s.h1 - 100 * s.B * 10 * s.H, 0, 1000)][s.kurgu - 1](), 3),
} };
module.exports = S;
