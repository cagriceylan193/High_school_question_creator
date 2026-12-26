// Matematik · questions/matematik-12-polinom-denklem.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// kökler tam sayılar denenerek ya da sayısal kök bulma ile, eşitsizlikler tek tek sayılarak bulunur
const kokler = (g, a = -60, b = 60) => { const l = []; for (let x = a; x <= b; x++) if (Math.abs(g(x)) < 1e-9) l.push(x); return l; };
const say = (uy, a, b) => { let n = 0; for (let x = a; x <= b; x++) if (uy(x)) n++; return n; };
S["mat-12-polinom-denklem-kolay"] = (s) => {
  if (s.kurgu === 1) return kokler((x) => x ** 3 + (s.b - s.a) * x * x - s.a * s.b * x, 1)[0];
  if (s.kurgu === 2) return yuv(kok((x) => s.c * (x - s.b) - s.c * s.k, -10, 500), 5);
  if (s.kurgu === 3) return say((x) => (x - s.a) * (x - s.b) * (x - s.c) < 0, 1, 200);
  if (s.kurgu === 4) return kokler((k) => s.a ** 3 + k * s.a - (s.a ** 3 + s.k * s.a))[0];
  return Math.max(...kokler((x) => x ** 4 - (s.p ** 2 + s.q ** 2) * x * x + s.p ** 2 * s.q ** 2));
};
S["mat-12-rasyonel-model-orta"] = (s) => {
  if (s.kurgu === 1) return kokler((x) => (s.g * s.n + s.c * x) / x - s.c - s.g, 1, 2000)[0];
  if (s.kurgu === 2) return yuv(kok((x) => s.T - s.d / (x + s.a) - s.d / (x - s.a), s.a + 0.01, 300), 4);
  if (s.kurgu === 3) return kokler((x) => (s.a + x) * s.n - s.m * (s.b + x), 0, 500)[0];
  if (s.kurgu === 4) return say((x) => (x * x - s.a * s.a) * (x - s.b) <= 0, 0, 300);
  let t = 0; for (let x = 1; x < 300; x++) if (x !== s.b && ((x - s.a) * (x + s.c)) / (x - s.b) <= 0) t += x; return t;
};
S["mat-12-polinom-denklem-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => 1 / s.T - 1 / x - 1 / (x + s.d), 0.01, 500), 4);
  if (s.kurgu === 2) return say((x) => (s.a + s.b - s.c) * x * x + (s.c * (s.a + s.b) - s.a * s.b) * x > x ** 3 + s.a * s.b * s.c, 1, 300);
  if (s.kurgu === 3) { const b = -s.a * s.z; return (s.a * s.d + b) / (s.d - s.c); }
  if (s.kurgu === 4) return Math.max(...kokler((x) => x ** 3 - 3 * s.m * x * x + (3 * s.m ** 2 - s.d ** 2) * x - s.m * (s.m ** 2 - s.d ** 2)));
  return yuv(kok((x) => s.t / 60 - s.d / x + s.d / (x + s.a), 1, 900), 3);
};
const Tt = (s) => (t) => (t * (t - s.a) * (t - 2 * s.a)) / s.k;
S["yazili-mat-12-polinom-inceleme"] = { parts: {
  0: (s) => (s.kurgu === 1 ? s.k * (s.c ** 3 - (s.a + s.b) * s.c ** 2 + s.a * s.b * s.c) : s.kurgu === 2 ? (s.F + s.c * s.n) / s.n : s.kurgu === 3 ? s.t ** 3 + (s.a - s.b) * s.t ** 2 - s.a * s.b * s.t : s.kurgu === 4 ? 1 - (s.B - s.A) / (s.B + s.x) : Tt(s)(s.a / 2)),
  1: (s) => (s.kurgu === 1 ? say((x) => x * (x - s.a) * (x - s.b) < 0, 1, 100) : s.kurgu === 2 ? kokler((x) => (s.F + s.c * x) / x - s.c - s.g, 1, 2000)[0] : s.kurgu === 3 ? (() => { const g = (x) => x * (x + s.a) * (x - s.b); return Math.abs((g(1) + g(-1)) / 2 - g(0)); })() : s.kurgu === 4 ? yuv(kok((x) => (s.A + x) / (s.B + x) - 0.5, 0, 900), 4) : say((x) => Tt(s)((x + 0.5) / 10) < 0, 0, 20 * s.a - 1) / 10),
  2: (s) => (s.kurgu === 1 ? s.k * (1 - (s.a + s.b) + s.a * s.b) : s.kurgu === 2 ? yuv((s.F + s.c * 1e9) / 1e9, 3) : s.kurgu === 3 ? kokler((x) => x * (x + s.a) * (x - s.b) - s.z * (s.z + s.a) * (s.z - s.b), 1)[0] : s.kurgu === 4 ? yuv(kok((x) => (s.A + x) / (s.B + x) - 0.75, 0, 2000), 4) : Tt(s)(s.a / 2) - Tt(s)((3 * s.a) / 2)),
} };
module.exports = S;
