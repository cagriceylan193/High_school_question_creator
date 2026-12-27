// Matematik · questions/matematik-11-mutlak-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// tek tek deneme, tarama ve ızgarada sayma
const say = (a, b, g) => { let n = 0; for (let x = a; x <= b; x++) if (g(x)) n++; return n; };
const M1 = Math.abs;
S["mat-11-mutlak-saha-kolay"] = (s) => {
  if (s.kurgu === 1) { const x = s.a + 0.37 * s.d; return yuv(M1(x - s.a) + M1(x - s.a - s.d), 5); }
  if (s.kurgu === 2) return say(-100, 100, (x) => M1(x) > s.a && M1(x) < s.a + s.d);
  if (s.kurgu === 3) return Math.max(...[[1, -1], [-1, 1]].map(([i, j]) => M1(i * s.p - j * s.q)));
  if (s.kurgu === 4) { let e = 1e9; for (let x = 0; x < 600; x++) if (M1(x - s.a) <= s.t) e = Math.min(e, x); return e * s.n; }
  const B = s.a + (s.k + 1) * s.m; return yuv(kok((c) => (c - s.a) - s.k * (B - c), s.a, B), 4);
};
S["mat-11-mutlak-saha-orta"] = (s) => {
  if (s.kurgu === 1) { let t = 0; for (let x = -100; x <= 100; x++) if (M1(x - s.a) < s.b) t += x; return t; }
  if (s.kurgu === 2) { const g = (x) => s.k * M1(x - s.a) + s.b - (s.k * s.m + s.b); return yuv(kok(g, s.a, 500) - kok(g, -500, s.a), 4); }
  if (s.kurgu === 3) { let e = -999; for (let x = -100; x <= 100; x++) if (M1(x - s.a) <= M1(x - s.a - s.d)) e = x; return e; }
  if (s.kurgu === 4) return yuv(integral((x) => M1(s.k * M1(x) - s.k * s.a), -s.a, s.a, 4000), 3);
  const w = (m, r) => { const g = (x) => M1(x - m) - r; return kok(g, m, m + 100) - kok(g, m - 100, m); }; return yuv(w(s.a, s.p) * w(s.b, s.q), 4);
};
S["mat-11-mutlak-saha-zor"] = (s) => {
  if (s.kurgu === 1) { const c = s.p * s.q * s.k; return yuv(4 * integral((x) => (c - s.p * M1(x)) / s.q, 0, kok((x) => s.p * x - c, 0, 1000)), 3); }
  if (s.kurgu === 2) { let e = 1e9; for (let x = 0; x <= 60; x++) { let t = 0; for (let i = 1; i <= s.n; i++) t += M1(x / 2 - i); e = Math.min(e, t); } return e; }
  if (s.kurgu === 3) { const g = (x) => x * x - (s.p - s.q) * M1(x) - s.p * s.q; return yuv(kok(g, (s.p - s.q) / 2, 500) - kok(g, -500, -(s.p - s.q) / 2), 4); }
  if (s.kurgu === 4) { let e = 1e9; for (let i = -1000; i <= 1000; i++) e = Math.min(e, M1(i / 10 - s.a) + M1(i / 10 - s.a - s.d)); let k = -50; while (k + 1 < e - 1e-9) k++; return k; }
  return say(-100, 200, (x) => M1(x - s.a) + M1(x - s.a - s.d) <= s.d + 2 * s.e);
};
S["yazili-mat-11-mutlak-saha"] = { parts: {
  0: (s) => yuv([() => { const b = s.a + s.r + s.s - s.o; return say(0, 3000, (i) => M1(i / 10 + 0.05 - s.a) <= s.r && M1(i / 10 + 0.05 - b) <= s.s) / 10; }, () => Math.min(...Array.from({ length: 400 }, (_, i) => M1(i / 10 - s.a) + M1(i / 10 - s.a - s.d))), () => s.k * M1(s.L - s.p - s.L), () => { let x = s.a, y = s.b, n = 0; while (x !== s.a + s.p) { x += Math.sign(s.p); n++; } while (y !== s.b + s.q) { y += Math.sign(s.q); n++; } return n; }, () => (s.m - s.a + s.m - s.b + s.m + s.c + s.m + s.a + s.b - s.c) / 4][s.kurgu - 1](), 3),
  1: (s) => yuv([() => { const b = s.a + s.r + s.s - s.o; return say(0, 3000, (i) => M1(i / 10 + 0.05 - s.a) <= s.r || M1(i / 10 + 0.05 - b) <= s.s) / 10; }, () => { const x = s.a + s.d + s.t; return M1(x - s.a) + M1(x - s.a - s.d); }, () => { let e = 0; for (let x = 0; x < 400; x++) if (s.k * M1(x - s.L) === s.k * s.m) e = x; return e; }, () => { let n = 0; for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (M1(x - s.a) + M1(y - s.b) === s.n) n++; return n; }, () => { const l = [s.m - s.a, s.m - s.b, s.m + s.c, s.m + s.a + s.b - s.c], o = l.reduce((p, q) => p + q) / 4; return l.reduce((p, q) => p + M1(q - o), 0) / 4; }][s.kurgu - 1](), 3),
  2: (s) => yuv([() => { const b = s.a + s.r + s.s - s.o, l = []; for (let x = 0; x <= 300; x++) if (M1(x - s.a) <= s.r && M1(x - b) <= s.s) l.push(x); return (l[0] + l[l.length - 1]) / 2; }, () => { const g = (x) => M1(x - s.a) + M1(x - s.a - s.d) - s.d - 2 * s.e; return kok(g, s.a + s.d, 500) - kok(g, -500, s.a); }, () => [s.L - s.a, s.L + s.b, s.L - s.c].reduce((t, x) => t + s.k * M1(x - s.L), 0), () => 4 * integral((x) => s.n - x, 0, s.n), () => { const l = [s.m - s.a, s.m - s.b, s.m + s.c, s.m + s.a + s.b - s.c], o = l.reduce((p, q) => p + q) / 4; return Math.max(...l.map((q) => M1(q - o))); }][s.kurgu - 1](), 3),
} };
module.exports = S;
