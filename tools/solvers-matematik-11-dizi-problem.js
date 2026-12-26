// Matematik · questions/matematik-11-dizi-problem.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// terimler tek tek üretilir, sayılır ve toplanır; kapalı formül kullanılmaz
const ari = (a, d, n) => { const l = [a]; while (l.length < n) l.push(l[l.length - 1] + d); return l; };
const tp = (l) => l.reduce((a, b) => a + b, 0);
S["mat-11-dizi-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) return ari(s.a, s.d, s.n)[s.n - 1];
  if (s.kurgu === 2) { let x = s.a; for (let i = 1; i < s.n; i++) x *= s.r; return x; }
  if (s.kurgu === 3) { let x = s.c; for (let i = 1; i < s.n; i++) x += i; return x; }
  if (s.kurgu === 4) { let t = 0; for (let i = 1; i <= s.n; i++) for (let j = 1; j <= s.n; j++) if (Math.max(i, j) === s.n) t++; return t; }
  const u = s.x - s.k * s.d, w = s.x + s.k * s.d; return u + ((w - u) / (2 * s.k)) * s.k;
};
S["mat-11-dizi-problem-orta"] = (s) => {
  if (s.kurgu === 1) { let t = 0; for (let i = s.b; i >= s.m; i--) t += i; return t; }
  if (s.kurgu === 2) { let h = s.h; for (let i = 0; i < s.n; i++) h = (h * s.p) / s.q; return yuv(h, 6); }
  if (s.kurgu === 3) return yuv(tp(ari(s.a, (s.w - s.a) / (s.n + 1), s.n + 2).slice(1, -1)), 6);
  if (s.kurgu === 4) { let n = 0; for (let x = s.a; x > 0; x -= s.d) n++; return n; }
  let P = [[0, 0], [s.s, 0], [s.s, s.s], [0, s.s]]; for (let i = 1; i < s.n; i++) P = P.map((c, j) => [(c[0] + P[(j + 1) % 4][0]) / 2, (c[1] + P[(j + 1) % 4][1]) / 2]);
  return (P[1][0] - P[0][0]) ** 2 + (P[1][1] - P[0][1]) ** 2;
};
S["mat-11-dizi-problem-zor"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let x = s.a; x <= s.N; x++) if ((x - s.a) % s.p === 0 && (x - s.a) % s.q === 0) n++; return n; }
  if (s.kurgu === 2) { let t = 0; for (let k = 1; k <= s.N; k++) t += k % 2 ? -k * k : k * k; return t; }
  if (s.kurgu === 3) { let h = s.h, t = h; for (let i = 1; i < s.n; i++) { h = (h * s.p) / s.q; t += h + h; } return yuv(t, 5); }
  if (s.kurgu === 4) return yuv(kok((d) => (s.x - d) * (s.x + d + s.e) - s.x * s.x, 1e-6, s.x), 5);
  let k = 0, n = 0; while (k < s.T) { n++; k += 2 * n + (n > 1 ? n - 1 : 0); } return n;
};
S["yazili-mat-11-dizi-oruntu"] = { parts: {
  0: (s) => (s.kurgu === 1 ? ari(s.a, s.d, s.n)[s.n - 1] : s.kurgu === 2 ? (() => { let t = 0; for (let i = 0; i < s.n + 2; i++) for (let j = 0; j < s.n + 2; j++) if (!i || !j || i === s.n + 1 || j === s.n + 1) t++; return t; })() : s.kurgu === 3 ? (2 * 3 * s.r * s.n) / 2 : s.kurgu === 4 ? (() => { let d = 1; for (let i = 1; i < s.n; i++) d += d; return d; })() : 5 * s.n ** 2 - 5 * (s.n - 1) ** 2),
  1: (s) => { if (s.kurgu === 1) return tp(ari(s.a, s.d, s.n)); if (s.kurgu === 2) { let n = 1; while ((n + 2) ** 2 - n * n < 4 * s.m + 4) n++; return n; } if (s.kurgu === 3) return tp(ari(3 * s.r, 3 * s.r, s.n)); if (s.kurgu === 4) { let l = s.L; for (let i = 1; i < s.m; i++) l /= 2; return l; } return tp(ari(5, 10, s.n)); },
  2: (s) => { if (s.kurgu === 1) return ari(s.a, s.d, 60).indexOf(s.a + (s.m - 1) * s.d) + 1; if (s.kurgu === 2) { let t = 0; for (let n = 1; n <= s.k; n++) t += (n + 2) ** 2 - n * n; return t; } if (s.kurgu === 3) return ari(3 * s.r, 3 * s.r, 60).indexOf(3 * s.r * s.m) + 1; if (s.kurgu === 4) { let t = 0, d = 1, l = s.L; for (let i = 0; i < s.n; i++) { t += d * l; d *= 2; l /= 2; } return yuv(t, 6); } let t = 0, n = 0, y = 5; while (t < 5 * s.m * s.m) { t += y; y += 10; n++; } return n; },
} };
module.exports = S;
