// Matematik · questions/matematik-12-polinom-uygulama.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// kalanlar bölme algoritmasıyla, kökler ve tam sayı çözümler denemeyle, hız ve süreler sayısal çözümle bulunur
const bol = (P, r) => { let k = 0; for (const c of P) k = k * r + c; return k; };
const kokler = (g, a, b) => { const l = []; for (let x = a; x <= b; x++) if (Math.abs(g(x)) < 1e-9) l.push(x); return l; };
const uclu = (s) => (x) => x ** 3 - (s.a + s.b + s.c) * x * x + (s.a * s.b + s.b * s.c + s.a * s.c) * x - s.a * s.b * s.c;
S["mat-12-polinom-temel-kolay"] = (s) => {
  if (s.kurgu === 1) return bol([1, s.a, -s.b, s.c], s.t);
  if (s.kurgu === 2) { const P = Array(s.n + 1).fill(0), Q = Array(s.m + 1).fill(0); P[s.n] = s.a; P[1] -= 1; P[0] += s.b; Q[s.m] = 1; Q[0] += s.a; const R = Array(s.n + s.m + 1).fill(0); P.forEach((p, i) => Q.forEach((q, j) => (R[i + j] += p * q))); return R.length - 1 - [...R].reverse().findIndex((c) => c !== 0); }
  if (s.kurgu === 3) return kokler((x) => (x + s.q) * (x - s.p) * (x - s.r), -20, 20).reduce((a, b) => a + b, 0);
  if (s.kurgu === 4) return kokler((m) => m - s.d - s.a, -50, 50)[0];
  return yuv(kok((x) => x + s.a - s.k * (x - s.b), s.b, 500), 5);
};
S["mat-12-polinom-uygulama-orta"] = (s) => {
  if (s.kurgu === 1) { const u = s.p * s.a + s.q, w = s.p * s.b + s.q; return yuv(u + ((w - u) * (s.c - s.a)) / (s.b - s.a), 6); }
  if (s.kurgu === 2) { let n = 0; for (let x = -100; x <= 100; x++) if (x !== s.b && (x - s.a) / (s.b - x) >= 0) n++; return n; }
  if (s.kurgu === 3) return yuv(kok((t) => t / s.a + t / s.b - 1, 0, 200), 5);
  if (s.kurgu === 4) return kokler((m) => bol([1, s.a + s.b, m], -s.a) - s.k, 0, 300)[0];
  return kokler((x) => x * x * (x + s.g) - s.h * s.h * (s.h + s.g), 1, 100)[0];
};
S["mat-12-polinom-uygulama-zor"] = (s) => {
  if (s.kurgu === 1) { const [a, b, c] = [s.p, s.q, s.r]; return kokler(uclu({ a, b, c }), -30, 30).reduce((t, x) => t + x * x, 0); }
  if (s.kurgu === 2) { let t = 0; for (let x = -100; x <= 100; x++) if (x !== s.c && ((x - s.a) ** 2 * (x - s.b)) / (x - s.c) <= 0) t += x; return t; }
  if (s.kurgu === 3) return yuv(kok((v) => s.d / v + s.d / (v + s.g) - s.T, 0.1, 300), 4);
  if (s.kurgu === 4) return bol([s.k, s.k * (s.a - 2 * s.b), s.k * (s.b * s.b - 2 * s.a * s.b), s.k * s.a * s.b * s.b], s.t);
  const D = (s.n * s.a) / (s.x * (s.x + s.a)); for (let x = s.n + 1; x < 200; x++) if (Math.abs((x - s.n + s.a) / (x + s.a) - (x - s.n) / x - D) < 1e-12) return x;
};
S["yazili-mat-12-polinom-rasyonel"] = { parts: {
  0: (s) => (s.kurgu === 1 ? Math.max(...kokler(uclu(s), -30, 30)) : s.kurgu === 2 ? 1 / s.a + 1 / s.b : s.kurgu === 3 ? yuv(s.d / s.v1 + s.d / s.v2, 6) : s.kurgu === 4 ? yuv((s.S0 / s.W) * 100, 6) : (s.t + s.a) * (s.t + s.b) - s.t * s.t),
  1: (s) => { if (s.kurgu === 1) { let n = 0; for (let x = 1; x < 60; x++) if (uclu(s)(x) < 0) n++; return n; } if (s.kurgu === 2) return yuv(kok((t) => t / s.a + t / s.b - 1, 0, 100), 5); if (s.kurgu === 3) return yuv((2 * s.d) / (s.d / s.v1 + s.d / s.v2), 6); if (s.kurgu === 4) return yuv(kok((x) => (s.S0 + x) / (s.W + x) - s.p / 100, 0, 5000), 4); return kokler((x) => (x + s.a) * (x + s.b) - (s.z + s.a) * (s.z + s.b), 1, 100)[0]; },
  2: (s) => { if (s.kurgu === 1) return bol([1, -(s.a + s.b + s.c), s.a * s.b + s.b * s.c + s.a * s.c, -s.a * s.b * s.c], s.t); if (s.kurgu === 2) return yuv(kok((T) => T / s.a + Math.max(0, T - s.u) / s.b - 1, 0, 100), 5); if (s.kurgu === 3) return yuv(kok((x) => 2 / (1 / s.v1 + 1 / x) - s.w, 0.1, 500), 4); if (s.kurgu === 4) return yuv((100 * s.S0) / (s.W + s.e), 6); return s.t + s.a + s.t + s.b + s.t + s.a + s.t + s.b; },
} };
module.exports = S;
