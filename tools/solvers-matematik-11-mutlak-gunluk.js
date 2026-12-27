// Matematik · questions/matematik-11-mutlak-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// kökler ızgara taramasıyla, tam sayılar sayılarak, en küçük değerler taramayla, alanlar şerit toplamıyla bulunur
const m = Math.abs;
const tara = (g, a, b, h = 0.05) => { const l = []; for (let i = Math.round(a / h); i <= Math.round(b / h); i++) { const x = i * h; if (m(g(x)) < 1e-7) l.push(+x.toFixed(6)); } return l; };
const say = (a, b, g) => { let n = 0; for (let i = a; i <= b; i++) if (g(i)) n++; return n; };
const enAz = (g, a, b) => { let t = Infinity, x0; for (let i = a * 2; i <= b * 2; i++) if (g(i / 2) < t) { t = g(i / 2); x0 = i / 2; } return [t, x0]; };
const up = (s) => (x) => m(x - s.a) + m(x - s.b) + m(x - s.c);
S["mat-11-mutlak-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) return m(s.a - s.b) + m(-s.c - s.d);
  if (s.kurgu === 2) return Math.min(...tara((x) => m(x - s.a) - s.b, -100, 100));
  if (s.kurgu === 3) return say(-200, 200, (x) => m(s.k * x) <= s.n);
  if (s.kurgu === 4) { let k = s.a, t = 0; while (k > -s.b) { k--; t++; } while (k < s.c) { k++; t++; } return t; }
  return m(s.t - s.a);
};
S["mat-11-mutlak-denklem-orta"] = (s) => {
  if (s.kurgu === 1) return tara((x) => m(x - s.a) - m(x - s.b), -100, 100)[0];
  if (s.kurgu === 2) return say(0, s.N, (x) => m(x - s.a) >= s.b);
  if (s.kurgu === 3) return Math.max(...tara((x) => m(s.m * x - s.a) - s.b, -100, 100));
  if (s.kurgu === 4) return tara((x) => m(m(x - s.g) - s.p) + m(m(x - s.h) - s.q), 0, 200, 1)[0];
  const [L, R] = [s.a - s.b, s.a + s.b]; return yuv(kok((p) => p - L - (R - p), -500, 500) * (R - L) / 2, 5);
};
S["mat-11-mutlak-grafik-zor"] = (s) => {
  if (s.kurgu === 1) return enAz(up(s), -10, 100)[0];
  if (s.kurgu === 2) return Math.max(...tara((x) => m(m(x - s.a) - s.b) - s.c, -200, 200, 0.5));
  if (s.kurgu === 3) return yuv(integral((x) => Math.max(0, s.h - 2 * m(x - s.a)), s.a - s.h, s.a + s.h, 4000), 3);
  if (s.kurgu === 4) return Math.min(...tara((x) => m(x - s.a) - x / s.m, 0, 1000, 0.5));
  return enAz((x) => up(s)(x) + m(x - s.d), 0, 60)[0];
};
S["yazili-mat-11-mutlak-gunluk"] = { parts: {
  0: (s) => (s.kurgu === 1 ? m(0 - s.a) : s.kurgu === 2 ? tara((T) => (m(T - s.a) <= s.b ? 0 : 1), -20, 60, 1)[0] : s.kurgu === 3 ? tara((t) => m(s.D - s.v0 * t), 0, 40)[0] : s.kurgu === 4 ? (() => { const l = tara((x) => s.H - m(x - s.a), -5, 60, 0.5); return l[1] - l[0]; })() : up(s)(s.t)),
  1: (s) => (s.kurgu === 1 ? m(s.k - s.a) : s.kurgu === 2 ? (() => { const l = tara((T) => (m(T - s.a) <= s.b ? 0 : 1), -20, 60, 1); return l[l.length - 1] - l[0]; })() : s.kurgu === 3 ? m(s.D - s.v0 * s.t1) : s.kurgu === 4 ? s.H - m(s.t - s.a) : enAz(up(s), 0, 60)[1]),
  2: (s) => (s.kurgu === 1 ? Math.max(...tara((x) => m(x - s.a) - s.h, 0, 60)) : s.kurgu === 2 ? tara((T) => (m(T - s.a) <= s.b ? 0 : 1), -20, 60, 1)[0] - s.t : s.kurgu === 3 ? Math.max(...tara((t) => m(s.D - s.v0 * t) - s.k * s.v0, 0, 40)) : s.kurgu === 4 ? yuv(integral((x) => Math.max(0, s.H - m(x - s.a)), s.a - s.H, s.a + s.H), 4) : enAz(up(s), 0, 60)[0]),
} };
module.exports = S;
