// Matematik · questions/matematik-11-trig-grafik.js için bağımsız çözümler: koordinat, sayma, tarama ve sayısal kök bulma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const RAD = Math.PI / 180, PI = Math.PI;
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// [a, b] aralığında işaret değiştiren kökler
const kokler = (g, a, b, n) => { const r = []; let x = a, y = g(a); for (let i = 1; i <= n; i++) { const t = a + ((b - a) * i) / n, u = g(t); if (u === 0) r.push(t); else if (y !== 0 && y * u < 0) r.push(kok(g, x, t)); x = t; y = u; } return r; };
// en küçük değeri veren ilk nokta
const enAz = (g, a, b, adim) => { let en = Infinity, x = a; for (let i = 0; a + i * adim <= b + 1e-9; i++) { const t = a + i * adim, u = g(t); if (u < en - 1e-9) { en = u; x = t; } } return x; };
const uclar = (g, a, b, n = 72000) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= n; i++) { const t = g(a + ((b - a) * i) / n); lo = Math.min(lo, t); hi = Math.max(hi, t); } return [lo, hi]; };
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]];

S["mat-11-trig-grafik-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.A * Math.sin((PI * x) / s.k), B = kok(f, s.k / 2, (3 * s.k) / 2), T = enAz((x) => -f(x), 0, B, B / 1000); return yuv(alan([[0, 0], [T, f(T)], [B, 0]]), 4); }
  if (s.kurgu === 2) { for (let h = 1; h < 90; h++) if (Math.abs(enAz((x) => Math.sin((x - h) * RAD) + s.c, 0, 400, 1) - s.X) < 1e-9) return h; return NaN; }
  if (s.kurgu === 3) return yuv(kok((x) => Math.cos((x - s.h) * RAD), s.h + 1, s.h + 179), 6);
  if (s.kurgu === 4) { const t = 1 / Math.tan(s.a * RAD); return yuv(kok((x) => 1 / Math.tan(x * RAD) + t, 1, 179), 6); }
  { const f = (x) => Math.sin(s.b * x * RAD), eks = []; for (let d = 0.5; d < 360 && eks.length < 2; d += 0.5) if ([1, 3.7, 8.2].every((e) => Math.abs(f(d - e) - f(d + e)) < 1e-9)) eks.push(d); return eks[1]; }
};
S["mat-11-trig-grafik-orta"] = (s) => {
  if (s.kurgu === 1) { for (let b = 1; b <= 20; b++) if (Math.abs(Math.cos(b * s.d * RAD)) < 1e-9) { const a = s.w / Math.tan((b * s.d * RAD) / 2); return yuv(a + b, 6); } return NaN; }
  if (s.kurgu === 2) { let say = 0; for (let x = 0; x <= s.L; x += s.s) { const fark = Math.sin(x * RAD) - Math.cos(x * RAD); if ((s.t === 1 ? fark : -fark) > 1e-9) say++; } return say; }
  if (s.kurgu === 3) return enAz((x) => Math.cos((x - s.h) * RAD), 0, 359, 1);
  if (s.kurgu === 4) { let top = 0; for (let x = s.L + 1; x < s.R; x++) if (x % 90 !== 0 && Math.abs(Math.tan(x * RAD) - 1 / Math.tan(x * RAD)) < 1e-9) top += x; return top; }
  { const [lo] = uclar((x) => s.a * Math.sin(x * RAD) + s.b, 0, 360); return yuv(s.k - 2 * lo, 5); }
};
S["mat-11-trig-grafik-zor"] = (s) => {
  if (s.kurgu === 1) { const [p, q, c] = U[s.i - 1], k = (q * q) / (p * c), x = kok((t) => Math.cos(t) - k * Math.tan(t), 1e-6, PI / 2 - 1e-6); return yuv(s.m * Math.cos(x), 12); }
  if (s.kurgu === 2) { const g = (x) => Math.sin((PI * x) / s.w) - x / (s.w * s.N), L = s.w * s.N + 0.37; return kokler(g, -L, L, 40000).length; }
  if (s.kurgu === 3) { const n = 20000, dy = (2 * s.h) / n; let t = 0; for (let i = 0; i < n; i++) { const y = -s.h + (i + 0.5) * dy, sol = kok((x) => Math.tan((PI * x) / s.T) - y, -s.T / 2 + 1e-9, s.T / 2 - 1e-9), sag = kok((x) => Math.tan((PI * x) / s.T) - y, s.T / 2 + 1e-9, (3 * s.T) / 2 - 1e-9); t += (sag - sol) * dy; } return yuv(t, 3); }
  if (s.kurgu === 4) { const [p, q, c] = U[s.i - 1], g = Math.atan2(p, q), r = s.m * c, P = [r * Math.cos(g), r * Math.sin(g)], Q = [P[1], P[0]]; return yuv(alan([P, Q, [-P[0], -P[1]], [-Q[0], -Q[1]]]), 4); }
  { let say = 0; for (let x = 1; x < 360; x++) { const on = s.t === 1 ? Math.sin(x * RAD) > 1e-9 : Math.cos(x * RAD) < -1e-9; if (on && x % 180 !== 90 && Math.tan(x * RAD) < Math.tan(s.a * RAD) - 1e-9) say++; } return say; }
};
const kemer = (s) => (x) => s.A * Math.abs(Math.sin((PI * x) / s.L));
const g5 = (s) => (x) => s.A * Math.sin((x - s.h) * RAD) + s.k;
const nk = (s) => { const [p, q, c] = U[s.i - 1], g = Math.atan2(p, q), r = s.m * c, P = [r * Math.cos(g), r * Math.sin(g)]; return { P, X: [P[0], -P[1]], Y: [-P[0], P[1]], R: [-P[0], -P[1]] }; };
const V = (s) => (t) => s.c - s.a * Math.cos((2 * PI * t) / s.T);
const cot = (x) => Math.cos(x * RAD) / Math.sin(x * RAD);
S["yazili-mat-11-trig-grafik"] = { parts: {
  0: (s) => yuv([
    () => { const h = kemer(s); for (let T = 1; T <= 100; T++) if ([0.3, 1.1, 2.9, 7.4].every((x) => Math.abs(h(x + T) - h(x)) < 1e-9)) return T; return NaN; },
    () => s.a * cot(45) + s.c,
    () => Math.hypot(nk(s).P[0] - nk(s).X[0], nk(s).P[1] - nk(s).X[1]),
    () => uclar(g5(s), 0, 360)[1],
    () => enAz((t) => -V(s)(t), 0, s.T, 0.25),
  ][s.kurgu - 1](), 3),
  1: (s) => yuv([
    () => { const h = kemer(s); let say = 0; for (let x = 0.5; x <= s.n * s.L; x += 0.5) if (h(x) < 1e-9) say++; return say; },
    () => kok((x) => s.a * cot(x) + s.c - (s.c - s.a), 91, 179),
    () => Math.hypot(nk(s).P[0] - nk(s).Y[0], nk(s).P[1] - nk(s).Y[1]),
    () => enAz((x) => -g5(s)(x), 1, 360, 1),
    () => { let say = 0; for (let i = 0; i < 6000; i++) { const t = i / 100, v = V(s); if (v(t) < v(t - 0.01) - 1e-12 && v(t) <= v(t + 0.01)) say++; } return say; },
  ][s.kurgu - 1](), 3),
  2: (s) => yuv([
    () => kemer(s)(2 * s.L + s.L / 6),
    () => { const f = (x) => s.a * cot(x) + s.c, v = f(45); let t = 0; for (let x = 1; x < 180 * s.N; x++) if (x % 180 && Math.abs(f(x) - v) < 1e-9) t += x; return t; },
    () => { const n = nk(s); return alan([n.P, n.Y, n.R]); },
    () => g5(s)(s.h + 30),
    () => { const v = V(s); let t = 0; for (let i = 0; i < 6000; i++) t += Math.max(0, v((i + 1) / 100) - v(i / 100)); return t; },
  ][s.kurgu - 1](), 2),
} };
module.exports = S;
