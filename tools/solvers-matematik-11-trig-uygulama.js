// Matematik · questions/matematik-11-trig-uygulama.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// üçgenler koordinatla kurulur, uç değerler ve süreler aralık taranarak, oranlar açıdan sayısal bulunur
const R_ = Math.PI / 180, uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const tara = (g, a, b, n = 7200) => { let mn = Infinity, mx = -Infinity; for (let i = 0; i <= n; i++) { const y = g(a + ((b - a) * i) / n); if (y < mn) mn = y; if (y > mx) mx = y; } return [mn, mx]; };
const ucgen = (a, b, c) => { const x = kok((x) => uz([x, Math.sqrt(Math.max(0, c * c - x * x))], [b, 0]) - a, -c, c); return [[0, 0], [b, 0], [x, Math.sqrt(c * c - x * x)]]; };
S["mat-11-trig-temel-kolay"] = (s) => {
  if (s.kurgu === 1) { let t = s.n; while (t >= 360) t -= 360; return t; }
  if (s.kurgu === 2) { let l = 0; for (let i = 0; i < 1000; i++) l += (s.r * ((s.g * 3) / s.t)) / 1000; return yuv(l, 6); }
  if (s.kurgu === 3) return Math.cos(Math.atan(s.a / s.b));
  if (s.kurgu === 4) return yuv(tara((x) => s.a * Math.sin(s.b * x) + s.c, 0, 2 * Math.PI)[1], 5);
  return Math.sin(Math.atan2(s.a, s.b));
};
S["mat-11-trig-olcum-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(s.d * Math.tan(45 * R_) + s.h, 6);
  if (s.kurgu === 2) return yuv(10 * uz([s.q * s.k, 0], [s.p * s.k * Math.cos(60 * R_), s.p * s.k * Math.sin(60 * R_)]), 6);
  if (s.kurgu === 3) { const g = (x) => Math.sin(s.b * x); let n = 0, e = 1e-3; for (let i = 0; i < 6000; i++) { const x = (2 * Math.PI * i) / 6000 - e; if (g(x) * g(x + (2 * Math.PI) / 6000) < 0) n++; } return n; }
  if (s.kurgu === 4) { const R = s.k * s.r, t = 2 * Math.asin(s.s / s.r); return yuv(uz([R, 0], [R * Math.cos(t), R * Math.sin(t)]), 5); }
  const x = 0.83; return yuv(s.a * Math.sin(x) ** 2 + s.a * Math.cos(x) ** 2 - (s.b * Math.tan(x)) / Math.tan(x), 6);
};
S["mat-11-trig-uygulama-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(ucgen(s.a, s.b, s.c)[2][1], 3);
  if (s.kurgu === 2) { const [a, b] = tara((x) => s.b * Math.sin(x) ** 2 + s.a * Math.cos(x) ** 2, 0, Math.PI); return yuv(a + b, 5); }
  if (s.kurgu === 3) return Math.sin(kok((x) => 2 * Math.sin(x) ** 2 + ((s.q - 2 * s.p) / s.q) * Math.sin(x) - s.p / s.q, 0, Math.PI / 2));
  if (s.kurgu === 4) return yuv(uz([0, 0], [s.p * s.k + s.q * s.k * Math.cos(60 * R_), s.q * s.k * Math.sin(60 * R_)]), 5);
  let n = 0; const N = 60000; for (let i = 0; i < N; i++) if (s.d + s.a * Math.sin((2 * Math.PI * (i + 0.5)) / N) >= s.d + s.a / 2) n++; return yuv((s.P * n) / N, 3);
};
S["yazili-mat-11-trig-uygulama"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(uz([s.d, 0], [0, s.h]), 6) : s.kurgu === 2 ? yuv(tara((t) => s.d + s.a * Math.cos((2 * Math.PI * t) / s.P), 0, s.P)[1], 5) : s.kurgu === 3 ? yuv(10 * uz([s.c, 0], [s.b * Math.cos(60 * R_), s.b * Math.sin(60 * R_)]), 5) : s.kurgu === 4 ? yuv(((6 * s.r) / 360) * s.t, 6) : yuv(tara((x) => s.a * Math.sin(s.b * x), 0, 2 * Math.PI).reduce((a, b) => b - a), 5)),
  1: (s) => { if (s.kurgu === 1) return Math.sin(Math.atan2(s.h, s.d)); if (s.kurgu === 2) { let e = 0, m = Infinity; for (let i = 0; i <= 2400; i++) { const t = (s.P * i) / 2400, y = Math.cos((2 * Math.PI * t) / s.P); if (y < m - 1e-12) { m = y; e = t; } } return yuv(e, 5); } if (s.kurgu === 3) { const a = uz([s.c, 0], [s.b * Math.cos(60 * R_), s.b * Math.sin(60 * R_)]); return yuv(10 * (s.b + s.c - a), 5); } if (s.kurgu === 4) return yuv(integral((x) => (x * 3 * s.t) / 180, 0, s.r), 4); return [...Array(361).keys()].slice(1).find((t) => Math.abs(Math.sin(s.b * 17 * R_) - Math.sin(s.b * (17 + t) * R_)) < 1e-9 && Math.abs(Math.sin(s.b * 40 * R_) - Math.sin(s.b * (40 + t) * R_)) < 1e-9); },
  2: (s) => { if (s.kurgu === 1) { const t = Math.atan2(s.h, s.d); return Math.tan(t) + 1 / Math.tan(t); } if (s.kurgu === 2) return yuv(s.d + s.a * Math.cos((2 * Math.PI * (s.P / 6)) / s.P), 6); if (s.kurgu === 3) { const C = [s.b * Math.cos(60 * R_) - s.c, s.b * Math.sin(60 * R_)]; return -C[0] / Math.hypot(...C); } if (s.kurgu === 4) return yuv((3 * s.r * s.t) / 180 + s.r + s.r, 6); let e = 0, m = -2; for (let i = 0; i <= 3600; i++) { const y = Math.sin((s.b * i * R_) / 10); if (y > m + 1e-12) { m = y; e = i / 10; } } return e; },
} };
module.exports = S;
