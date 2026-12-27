// Matematik · questions/matematik-11-fonksiyon-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// fonksiyonlar tek tek sayılır, denklemler deneme ve ikiye bölmeyle çözülür
const PR = [[1, 0, 3, 2], [2, 0, 1, 3], [1, 2, 0, 3], [0, 2, 3, 1], [3, 1, 0, 2], [2, 3, 1, 0]];
const fonk = (m, n, uy) => { let c = 0; const g = Array(m).fill(1), gez = (i) => { if (i === m) { if (uy(g)) c++; return; } for (let v = 1; v <= n; v++) { g[i] = v; gez(i + 1); } }; gez(0); return c; };
S["mat-11-fonksiyon-saha-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => (x < s.c ? x * x + s.a : s.b * x); return f(s.p) + f(s.q); }
  if (s.kurgu === 2) return fonk(s.m, s.n, () => true);
  if (s.kurgu === 3) { let n = 0; for (let y = -200; y <= 200; y++) { const x = (y - s.b) / s.a; if (x >= -s.p - 1e-9 && x <= s.q + 1e-9) n++; } return n; }
  if (s.kurgu === 4) { const f = (x) => s.d + s.e * PR[s.g - 1][x - 1], N = f(s.j); return f(s.i) + [1, 2, 3, 4].find((x) => f(x) === N); }
  return yuv(kok((t) => s.a + s.m * t - (s.a + (s.m - s.n) * s.t) - s.n * t, 0, 999), 4);
};
S["mat-11-fonksiyon-saha-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => (s.a * x + s.d * s.m - s.a * s.a) / (x - s.a); return yuv(f(f(f(s.a + s.d))), 6); }
  if (s.kurgu === 2) { const x2 = s.x1 + s.e, y1 = s.m * s.x1 + s.n, y2 = s.m * x2 + s.n; return yuv(y1 + ((y2 - y1) / (x2 - s.x1)) * (s.r - s.x1), 6); }
  if (s.kurgu === 3) { const f = (x) => (x - s.p) * (x - s.p - s.w); let t = 0; for (let x = -60; x <= 60; x++) if (f(x - s.a) === 0) t += x; return t; }
  if (s.kurgu === 4) { let n = 0; for (let x = -100; x <= 100; x++) { const u = s.k * x + s.a; if (u >= s.p && u <= s.p + s.w) n++; } return n; }
  const T = s.c + s.s * s.e, E = (T - s.c) / s.s; return yuv(T - E * (s.s - s.h), 6);
};
S["mat-11-fonksiyon-saha-zor"] = (s) => {
  if (s.kurgu === 1) return kok((F) => { const G = (s.m / s.t - F) / s.k; return G + s.k * F - s.m * s.t; }, -500, 500);
  if (s.kurgu === 2) { const a = s.b * s.b, f = (x) => a ** x / (a ** x + s.b); let t = 0; for (let i = 1; i < s.n; i++) t += f(i / s.n); return yuv(t, 6); }
  if (s.kurgu === 3) return fonk(s.m, s.n, (g) => g[0] !== g[1]);
  if (s.kurgu === 4) { const F = (x) => integral((t) => s.m * t + s.c, 0, x), N = (s.m * s.x * s.x) / 2 + s.c * s.x; return yuv(kok((x) => F(x) - N, 0, 60), 4); }
  let v = s.a; for (let x = 1; x < s.n; x++) v = v + s.a + s.k * x; return v;
};
const no = (x) => 1.5 * x + 2, def = (s) => (x) => (x > s.N ? (s.p - s.i) * x : s.p * x), par = (s) => (x) => x * x - 2 * s.p * x + s.p * s.p + s.c, ay = (s) => (x) => s.c * (x * x) + s.e;
S["yazili-mat-11-fonksiyon-saha"] = { parts: {
  0: (s) => yuv([() => no(s.L), () => def(s)(s.a), () => { const g = par(s); return g(enBuyuk((x) => -g(x), 0, 20)); }, () => ay(s)(s.x), () => fonk(s.n, s.m, () => true)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => kok((x) => no(x) - s.n, 0, 60), () => def(s)(s.N + s.d), () => { const g = par(s); let r; for (let x = -20; x <= 40; x++) if (x !== s.t && g(x) === g(s.t)) r = x; return r; }, () => kok((x) => ay(s)(x) - ay(s)(s.y0), 0, 60), () => fonk(s.n, s.m, (g) => new Set(g).size === 1)][s.kurgu - 1](), 4),
  2: (s) => yuv([() => kok((x) => no(20 + x) - no(20) - s.d, 0, 60), () => def(s)(s.N) - def(s)(s.N + 1), () => kok((x) => par(s)(x) - (s.k * s.k + s.c), s.p, 60), () => ay(s)(s.k * s.x) - ay(s)(s.x), () => fonk(s.n, s.m, (g) => { const h = {}; g.forEach((v) => (h[v] = (h[v] || 0) + 1)); const l = Object.values(h).sort((a, b) => a - b); return l.length === 2 && l[0] === 1; })][s.kurgu - 1](), 4),
} };
module.exports = S;
