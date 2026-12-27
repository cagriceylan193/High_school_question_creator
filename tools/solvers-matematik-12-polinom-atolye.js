// Matematik · questions/matematik-12-polinom-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// polinomlar katsayı dizileriyle bölünür, kökler ikiye bölmeyle bulunur, tam sayılar tek tek sayılır
const bol = (p, a) => { const q = [p[0]]; for (let i = 1; i < p.length; i++) q.push(p[i] + a * q[i - 1]); return { q: q.slice(0, -1), r: q[q.length - 1] }; }; // Horner
const say = (g, a, b) => { let n = 0; for (let x = a; x <= b; x++) if (g(x)) n++; return n; };
const tum = (g, a, b, n = 6007) => { const l = []; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n; if (g(p) * g(q) < 0) l.push(kok(g, p, q)); } return l; };
const DI = [6, 8, 10, 12, 16, 18, 20, 24, 28, 30, 36, 40, 48, 60];
S["mat-12-polinom-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return (s.x + s.a - s.c) * (s.x + s.b) + s.c * s.b;
  if (s.kurgu === 2) return yuv(kok((k) => s.k * s.a - k * s.a, -5, 60), 4);
  if (s.kurgu === 3) return yuv(kok((x) => s.E / (x + s.b) - s.T, 0, 500), 4);
  if (s.kurgu === 4) return say((x) => x < s.a + s.p + s.q && (x - s.a) * (x - s.a - s.p) * (x - s.a - s.p - s.q) > 0, -60, 60);
  const b = bol([1, s.b - s.a, s.c - s.a * s.b, s.r - s.a * s.c], s.a); return b.r === s.r ? b.q[2] : NaN;
};
S["mat-12-polinom-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const Q = (x) => (x - s.b) * (x * x + 3) + s.s, P = (x) => (x - s.a) * Q(x) + s.r, m = (P(s.b) - P(s.a)) / (s.b - s.a); return yuv(P(s.a) + m * (s.t - s.a), 4); }
  if (s.kurgu === 2) return yuv(kok((x) => x * x * x - s.a * s.a * x - s.x ** 3 + s.a * s.a * s.x, s.a, 100), 4);
  if (s.kurgu === 3) return say((x) => s.k * (x - s.a) < x + s.b, 1, 400);
  if (s.kurgu === 4) { const x = (s.k + Math.sqrt(s.k * s.k - 4 * s.m)) / 2; return yuv(x ** 3 + s.m ** 3 / x ** 3, 4); }
  const b = kok((t) => 3 * s.k * s.k * t - 3 * s.k * s.k * s.a, 0, 50), f = (x) => (s.k * x + b) ** 3; return yuv(f(0) + (f(1) - f(-1)) / 2 - s.k ** 3, 4);
};
S["mat-12-polinom-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => x ** 4 - (s.p ** 2 + s.q ** 2) * x * x + (s.p * s.q) ** 2, x = enBuyuk((t) => -g(t), s.p, s.q); return yuv(-g(x), 3); }
  if (s.kurgu === 2) { const T = 1 + s.r + s.r * s.r, l = tum((x) => x ** 3 - s.k * T * x * x + s.k * s.k * s.r * T * x - (s.k * s.r) ** 3, 0.0137, 200.0171); return yuv(l[l.length - 1], 3); }
  if (s.kurgu === 3) { const A = s.m * s.p * s.p, B = s.m * s.q * s.q; return yuv(kok((t) => 1 / t - 1 / (t + A) - 1 / (t + B), 0.01, 500), 4); }
  if (s.kurgu === 4) { const { a, b, c, d } = s, L = (x, p, q, r) => ((x - q) * (x - r)) / ((p - q) * (p - r)); return yuv(L(d, a, b, c) / a + L(d, b, a, c) / b + L(d, c, a, b) / c, 9); }
  return say((x) => x !== s.a && (s.k * x + DI[s.i - 1] - s.k * s.a) % (x - s.a) === 0, -100, 100);
};
const kal = (s) => (x) => (x - s.a) * (x - s.b) * (x - s.c), mer = (s) => (x) => 1 / (1 / s.k - 1 / x), gr = (s) => (x) => [6, 8, 10, 12, 18, 20][s.i - 1] / (x - s.p) + s.q, piz = (n) => { let t = 1; for (let i = 1; i <= n; i++) t += i; return t; };
S["yazili-mat-12-polinom-atolye"] = { parts: {
  0: (s) => yuv([() => kal(s)(s.x), () => mer(s)(s.a), () => s.V / s.t / s.t, () => gr(s)(s.p + s.t), () => piz(s.n)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => { const { x, a, b, c } = s; return a * x * x + b * (x - a) * x + c * (x - a) * (x - b); }, () => kok((x) => mer(s)(x) - x, s.k + 0.01, 500), () => 2 * s.t * s.t + 4 * s.t * (s.V / (s.t * s.t)), () => Math.abs(tum(gr(s), -60.0137, s.p - 0.01)[0]), () => { for (let n = 0; ; n++) if (piz(n) === (s.m * s.m + s.m + 2) / 2) return n; }][s.kurgu - 1](), 3),
  2: (s) => yuv([() => kok((x) => kal(s)(x) - kal(s)(s.z), s.c, 100), () => mer(s)(1e9), () => kok((x) => s.V / (x * x) - s.V / (s.z * s.z), 0.1, 100), () => say((x) => x !== s.p && Number.isInteger(gr(s)(x)), -60, 60), () => piz(s.n) - piz(s.n - 1)][s.kurgu - 1](), 3),
} };
module.exports = S;
