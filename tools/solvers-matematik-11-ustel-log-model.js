// Matematik · questions/matematik-11-ustel-log-model.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// adım adım çarpma/bölme, deneme ve ikiye bölme ile
const kat_ = (a, r, n) => { let x = a; for (let i = 0; i < n; i++) x *= r; return x; };
const lg = (t, b) => kok((x) => Math.exp(x * Math.log(b)) - t, -40, 40);
S["mat-11-ustel-log-ilk-adim"] = (s) => {
  if (s.kurgu === 1) return kat_(s.t, 2, s.n);
  if (s.kurgu === 2) return yuv(Math.exp(-s.a * Math.LN10) / Math.exp(-s.b * Math.LN10), 4);
  if (s.kurgu === 3) { for (let a = 2; a < 60; a++) if (kat_(1, a, s.k) === s.x0) return a; }
  if (s.kurgu === 4) { for (let x = -30; x < 60; x++) if (yuv(Math.exp((x - s.c) * Math.log(s.b)), 6) === s.N) return x; }
  let n = s.N, t = 0; while (n < s.S) { n *= 3; t += s.h; } return t;
};
S["mat-11-ustel-log-uygulama"] = (s) => {
  if (s.kurgu === 1) return yuv(s.m + 2.5 * lg(s.kat, 10), 4);
  if (s.kurgu === 2) { let i = s.I, x = 0; while (i > s.s) { i /= 2; x += s.d; } return x; }
  if (s.kurgu === 3) { let c = 0; for (let x = -60; x < 60; x++) if (Number.isFinite(Math.log(x - s.a)) && Number.isFinite(Math.log(s.b - x))) c++; return c; }
  if (s.kurgu === 4) return s.k * (kat_(1, s.b, s.k) + s.c);
  return yuv(kok((x) => Math.exp((x - s.p) * Math.log(s.b)) + s.q - s.N, 0, 30), 4);
};
S["mat-11-ustel-log-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => Math.log2(x - s.a) + Math.log2(x - s.b) - s.c, s.a + 1e-9, s.a + 2000), 4);
  if (s.kurgu === 2) { let t = 0; for (let x = -10; x <= 20; x++) if (Math.abs(4 ** x - s.S * 2 ** x + s.P) < 1e-9) t += x * x; return t; }
  if (s.kurgu === 3) { const k = -Math.log((s.Ta - s.To) / (s.Tb - s.To)) / s.t1; return yuv(kok((t) => s.To + (s.Tb - s.To) * Math.exp(-k * t) - s.Ts, 0, 500), 4); }
  if (s.kurgu === 4) { const a = kok((x) => s.A * x ** (s.q - s.p) - s.B, 0.01, 50); return yuv(s.B * a ** (s.r - s.q), 3); }
  const a = 2; return yuv(lg((a ** s.p) ** s.m * (a ** s.q) ** s.n / a ** s.c, a), 4);
};
S["yazili-mat-11-ustel-surec"] = { parts: {
  0: (s) => (s.kurgu === 1 ? kat_(s.N, 2, s.t / s.h) : s.kurgu === 2 ? kat_(s.D, 0.5, s.t / s.h) : s.kurgu === 3 ? yuv(kat_(s.H, 2 / 3, s.a), 4) : s.kurgu === 4 ? yuv(kat_(s.V, 0.8, 2), 4) : yuv(-lg(Math.pow(10, -s.a), 10), 5)),
  1: (s) => { if (s.kurgu === 1) { let n = s.N, t = 0; while (n < s.N * 2 ** s.k) { n += n; t += s.h; } return t; } if (s.kurgu === 2) return yuv(s.D - kat_(s.D, 0.5, s.t / s.h), 4); if (s.kurgu === 3) { let h = s.H, n = 0; while (h > 16 * s.c + 0.01) { h = (h * 2) / 3; n++; } return n; } if (s.kurgu === 4) { let d = 0, x = s.V; for (let i = 0; i < 3; i++) { d += x * 0.2; x *= 0.8; } return yuv(d, 4); } return yuv(-lg(10 ** -s.a / kat_(1, 10, s.m), 10), 5); },
  2: (s) => { if (s.kurgu === 1) return kat_(s.N, 2, s.k) / kat_(s.N, 2, s.a); if (s.kurgu === 2) { let m = s.D, t = 0; while (m > s.D / 2 ** s.k) { m /= 2; t += s.h; } return t; } if (s.kurgu === 3) { let yol = s.H, h = s.H; for (let i = 0; i < 2; i++) { h = (h * 2) / 3; yol += h + h; } return yuv(yol, 4); } if (s.kurgu === 4) { let x = 1, n = 0; while (x >= 0.5) { x *= 0.8; n++; } return n; } return yuv(10 ** -s.a / 10 ** -s.b, 3); },
} };
module.exports = S;
