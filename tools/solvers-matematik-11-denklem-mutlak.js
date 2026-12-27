// Matematik · questions/matematik-11-denklem-mutlak.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// denklemler işaret değiştirme aramasıyla, tam sayılar tek tek denenerek, alan ve süreler sayısal toplamla bulunur
const kokler = (g, a, b, n = 4000) => { const r = [], h = (b - a) / n; for (let i = 0; i < n; i++) { const p = a + h * (i + 0.37), q = p + h; if (g(p) * g(q) < 0) r.push(kok(g, p, q)); } return r; };
const say = (g, n = 400) => { let t = 0; for (let x = -n; x <= n; x++) if (g(x)) t++; return t; };
const top = (l) => l.reduce((a, b) => a + b, 0);
const PX = (s, x) => x ** 3 + s.A * x * x + s.B * x + s.p * s.q * s.r;
S["mat-11-mutlak-kolay"] = (s) => {
  if (s.kurgu === 1) { let m = 0; for (let i = 0; i <= 2000; i++) if (Math.abs(i / 20 - s.a) <= s.t + 1e-9) m = i / 20; return m; }
  if (s.kurgu === 2) return yuv(top(kokler((x) => Math.abs(x - s.a) - s.b, -100, 100)), 5);
  if (s.kurgu === 3) { let n = 0; for (let x = -s.p; x < s.q; x++) n++; return n; }
  if (s.kurgu === 4) return say((x) => Math.abs(x - s.a) < s.b);
  return Math.abs(0 - s.a) + s.b;
};
S["mat-11-mutlak-model-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(Math.max(...kokler((x) => Math.abs(x - s.a) + Math.abs(x - s.b) - s.c, -100, 100)), 5);
  if (s.kurgu === 2) return say((x) => Math.abs(s.m * x - s.n) <= s.k);
  if (s.kurgu === 3) return yuv(integral((x) => s.h - Math.abs(x - s.a), s.a - s.h, s.a) + integral((x) => s.h - Math.abs(x - s.a), s.a, s.a + s.h), 4);
  if (s.kurgu === 4) { const r = kokler((t) => Math.abs((s.v0 * t) / 60) - s.r, -300, 300); return yuv(r[1] - r[0], 4); }
  return yuv(top(kokler((x) => Math.abs(x * x - s.m) - s.n, -12, 12, 20000).map((x) => x * x)), 4);
};
S["mat-11-denklem-problem-zor"] = (s) => {
  if (s.kurgu === 1) { const T = (1 + s.p) * s.r, x = kok((x) => x + s.p * x - T, 0, T); return yuv(x * (T - x), 5); }
  if (s.kurgu === 2) { const d = kokler((x) => x * x - s.S * x + s.P, 0, s.S, 9001); return yuv(top(d.map((x) => x ** 3)), 4); }
  if (s.kurgu === 3) return yuv(kok((x) => 1 / s.t - 1 / x - 1 / (x + s.d), 0.01, 500), 4);
  if (s.kurgu === 4) return yuv(kok((v) => s.h / 60 - s.D / v + s.D / (v + s.g), 0.5, 2000), 4);
  return yuv(kok((x) => (s.a + 2 * x) * (s.b + 2 * x) - s.T, 0, 60), 5);
};
S["yazili-mat-11-polinom-model"] = { parts: {
  0: (s) => (s.kurgu === 1 ? PX(s, 1) : s.kurgu === 2 ? s.a - s.x - s.x : s.kurgu === 3 ? (0 + s.a) * (0 + s.c) + s.d : s.kurgu === 4 ? s.t ** 3 + (s.a + s.b + s.c) * s.t ** 2 + (s.a * s.b + s.a * s.c + s.b * s.c) * s.t + s.a * s.b * s.c : (s.F + (s.c * s.N) / 2) / (s.N / 2)),
  1: (s) => { if (s.kurgu === 1) { let m; for (let x = -20; x <= 20; x++) if (PX(s, x) === 0) m = x; return m; } if (s.kurgu === 2) { let t = 0; for (let i = 0; i < s.x; i++) t += (s.a - 2 * s.x) ** 2; return t; } if (s.kurgu === 3) return (1 + s.a) * (1 + s.b + s.c) + s.d; if (s.kurgu === 4) return yuv((s.t ** 3 + (s.a + s.b + s.c) * s.t ** 2 + (s.a * s.b + s.a * s.c + s.b * s.c) * s.t + s.a * s.b * s.c) / (s.t + s.a) / (s.t + s.b), 6); return yuv(kok((x) => s.c + s.g - (s.F + s.c * x) / x, 1, 1e5), 4); },
  2: (s) => { if (s.kurgu === 1) { let m = 0; for (let x = -20; x <= 20; x++) if (PX(s, x) === 0) m += x * x; return m; } if (s.kurgu === 2) return (s.a - 2 * s.x) ** 2 + 4 * s.x * (s.a - 2 * s.x); if (s.kurgu === 3) return yuv(turev((x) => (x + s.a) * (x * x + s.b * x + s.c) + s.d, 0), 4); if (s.kurgu === 4) { const [a, b, c] = [s.t + s.a, s.t + s.b, s.t + s.c]; return a * b + a * b + a * c + a * c + b * c + b * c; } return yuv(kok((x) => (s.c + s.h) * x - s.F - s.c * x, 0, 1e5), 4); },
} };
module.exports = S;
