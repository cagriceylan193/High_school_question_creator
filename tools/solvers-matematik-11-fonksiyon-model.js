// Matematik · questions/matematik-11-fonksiyon-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// fonksiyonlar kurulup değerleri tek tek hesaplanır; ters, deneme ya da ikiye bölme ile bulunur
const tersi = (g, N, a = -500, b = 5000) => yuv(kok((x) => g(x) - N, a, b), 4);
S["mat-11-fonksiyon-ilk-adim"] = (s) => {
  if (s.kurgu === 1) { let x = s.p; x *= s.a; x += s.b; x *= s.c; return x - s.d; }
  if (s.kurgu === 2) return tersi((x) => s.a * x + s.b, s.N);
  if (s.kurgu === 3) { const f = {}, g = {}; for (let x = 1; x <= 5; x++) { f[x] = ((s.a * x + s.b) % 5) + 1; g[x] = ((s.c * x + s.d) % 5) + 1; } return f[g[s.p]]; }
  if (s.kurgu === 4) { const f = (x) => s.q + 3 * (x - s.p), h = (x) => f(x - s.a) - s.b, X = s.p + s.a; return X + h(X); }
  const f = (x) => (s.a * x) / s.p, g = (x) => (s.b * x * x) / (s.q * s.q); return yuv(g(-s.q) - f(-s.p), 6);
};
S["mat-11-fonksiyon-uygulama"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => x - (x * s.r) / 100, g = (x) => x - s.c; return yuv(Math.abs(f(g(s.P)) - g(f(s.P))), 5); }
  if (s.kurgu === 2) return tersi((x) => (s.a * x + s.b) / (x - s.c), s.k, s.c + 1e-7, 5000);
  if (s.kurgu === 3) return tersi((z) => s.a * z + s.b, s.a * s.c * s.p + s.a * s.d + s.b);
  if (s.kurgu === 4) { const m = s.a * s.h + s.k, a = (m - s.k) / s.h; return a * Math.abs(s.q - s.h) + s.k; }
  let c = 0; for (let x = -100; x <= 100; x++) if (Number.isFinite(Math.sqrt(s.a - x) + Math.sqrt(x + s.b))) c++; return c;
};
S["mat-11-fonksiyon-iki-adim-zor"] = (s) => {
  if (s.kurgu === 1) { for (let m = 1; m < 30; m++) for (let n = 0; n < 60; n++) { const f = (x) => m * x + n, H = (x) => s.a * s.a * x + s.a * s.b + s.b; if (f(f(0)) === H(0) && f(f(1)) === H(1)) return f(s.p); } }
  if (s.kurgu === 2) { let x = s.k; for (let n = 1; n < s.n; n++) x += s.c * n; return x; }
  if (s.kurgu === 3) return yuv(integral((x) => Math.max(0, s.k - s.a * Math.abs(x - s.h)), s.h - s.k / s.a, s.h + s.k / s.a), 3);
  if (s.kurgu === 4) { let e = Infinity; for (let x = 0; x <= 60; x += 0.5) e = Math.min(e, [s.a, s.b, s.c, s.d].reduce((t, q) => t + Math.abs(x - q), 0)); return e; }
  const x = kok((t) => t * t - s.c - Math.sqrt(t + s.c), 0, 100); return yuv(x + x * x - s.c, 4);
};
S["yazili-mat-11-bileske-model"] = { parts: {
  0: (s) => (s.kurgu === 1 ? s.a + s.b * s.p : s.kurgu === 2 ? yuv(1.8 * s.c + 32, 4) : s.kurgu === 3 ? Array.from({ length: s.t }).reduce((t) => t + s.b, s.a) : s.kurgu === 4 ? Array.from({ length: s.t }).reduce((t) => t + s.c, 0) : s.b + s.a * s.p),
  1: (s) => { if (s.kurgu === 1) return tersi((x) => s.a + s.b * x, s.a + s.b * s.q); if (s.kurgu === 2) return tersi((x) => 1.8 * x + 32, 1.8 * s.k + 32); if (s.kurgu === 3) return yuv((s.a + s.b * s.t) / s.A, 5); if (s.kurgu === 4) { const r = s.c * s.t; return 3 * r * r; } for (let x = 0; x < 2000; x++) if (s.c * x === s.b + s.a * x) return x; },
  2: (s) => { if (s.kurgu === 1) { const u = s.a + s.b * s.p; return yuv(u - (u * s.r) / 100, 4); } if (s.kurgu === 2) return yuv((s.k + 283 - 273) * 1.8 + 32, 4); if (s.kurgu === 3) { let t = 0, V = s.a; while (V < s.a + s.b * s.n) { V += s.b; t++; } return t; } if (s.kurgu === 4) return tersi((t) => 3 * (s.c * t) ** 2, 3 * s.c * s.c * s.n * s.n, 0, 100); for (let x = 0; x < 2000; x++) if (s.c * x - s.b - s.a * x === s.n * (s.c - s.a)) return x; },
} };
module.exports = S;
