// Matematik · questions/matematik-11-trig-cikarim.js için bağımsız çözümler: özellikleri sağlayan örnek bir fonksiyon kurulur, değerler taranır ve sayılır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const D = Math.PI / 180, si = (a) => Math.sin(a * D), co = (a) => Math.cos(a * D), E = 1e-9;
const say = (lo, hi, kosul) => { let n = 0; for (let i = lo; i <= hi; i++) if (kosul(i)) n++; return n; };
const ilk = (lo, kosul) => { let i = lo; while (!kosul(i)) i++; return i; };
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [35, 12, 37], [9, 40, 41], [40, 9, 41], [28, 45, 53], [45, 28, 53], [33, 56, 65], [56, 33, 65]];
const topla = (g, a, b) => { let t = 0; for (let i = a; i <= b; i++) t += g(i); return t; };
// [a, b] aralığındaki tam sayı değerler: sık taranan en küçük ve en büyük değer arasında sayılır
const tamSayisi = (g, a, b) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 90000; i++) { const y = g(a + ((b - a) * i) / 90000); lo = Math.min(lo, y); hi = Math.max(hi, y); } return Math.floor(hi + 1e-7) - Math.ceil(lo - 1e-7) + 1; };
// yamuk biçimli periyodik dalga: köşe noktaları arasında doğrusal
const dalga = (q, u, x) => { const P = [[0, 0], [q, 2 * q * u], [2 * q, 2 * q * u], [4 * q, 0]]; let t = x; while (t >= 4 * q) t -= 4 * q; const i = P.findIndex((p, k) => k > 0 && t <= p[0]); const [a, ya] = P[i - 1], [b, yb] = P[i]; return ya + ((yb - ya) * (t - a)) / (b - a); };
S["mat-11-trig-cikarim-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => (s.m * si(x)) / si(s.a), g = (x) => (s.n * co(x)) / co(s.a); return yuv(s.k * g(-s.a) - f(-s.a), 5); }
  if (s.kurgu === 2) { const x = 4 * s.q * s.j + s.r; return dalga(s.q, s.u, x) + dalga(s.q, s.u, x + 2 * s.q); }
  if (s.kurgu === 3) { const [p, q, c] = U[s.i - 1], x = ((s.z < 3 ? -1 : 1) * p) / c, y = ((s.z > 1 ? -1 : 1) * q) / c, t = Math.atan2(y, x) / D, N = [t, t + 180, -t].map((a) => [co(a), si(a)]); return yuv(Math.abs((N[1][0] - N[0][0]) * (N[2][1] - N[0][1]) - (N[2][0] - N[0][0]) * (N[1][1] - N[0][1])) / 2, 6); }
  if (s.kurgu === 4) { const A = -s.m / si((360 * s.a) / s.p), f = (x) => A * si((360 * x) / s.p); return yuv(f(s.k * s.p - s.a), 5); }
  { let t = 0; for (let x = 0; x < 360; x += s.d) t += s.c + si(x); return yuv(t, 5); }
};
S["mat-11-trig-cikarim-orta"] = (s) => {
  if (s.kurgu === 1) { const hedef = s.p * s.n * s.n, x0 = 0.17 * s.p; return ilk(1, (n) => { let t = 0; for (let i = 0; i < n; i++) t += i * s.p + x0 + (i * s.p + s.p - x0); return Math.abs(t - hedef) < 1e-6; }); }
  if (s.kurgu === 2) { const b = ilk(1, (k) => { const c = k / s.s; return [0.3, 1.7, 4.1].every((x) => Math.abs(si(c * (s.s - x)) - si(c * (s.s + x))) < E); }) / s.s; return say(0, 2 * s.s * s.j + s.w, (x) => Math.abs(si(b * x)) < 1e-7); }
  if (s.kurgu === 3) return say(0, s.b, (x) => si(x + s.a) > si(s.b - x) + E);
  if (s.kurgu === 4) { const k = si(s.b * s.A), d = 180 / s.b - 2 * s.A; let lo = 0, hi = 90 / s.b; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (si(s.b * (m + d)) > si(s.b * m)) lo = m; else hi = m; } return Math.abs(si(s.b * lo) - k) < 1e-6 ? yuv(lo, 5) : NaN; }
  { const f = (x) => s.c + s.d * si(90 * x), h = topla(f, 1, 4 * s.m + s.t); return ilk(1, (n) => topla(f, 1, n) >= h - 1e-7); }
};
S["mat-11-trig-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) { const A = s.m / si((180 * s.a) / s.q), f = (x) => A * si((180 * x) / s.q); return yuv(f((2 * s.u + 1) * s.q - s.a) + f(2 * s.w * s.q + s.a), 5); }
  if (s.kurgu === 2) return tamSayisi((x) => s.a * si(x) + s.b * co(x) + s.c, 90, 180);
  if (s.kurgu === 3) { const N = s.r * s.s * (s.s % 4) + (s.n - 1) * 4 * s.r * s.s + s.w; return say(0, N, (x) => si((360 * x) / (4 * s.r)) > 1 - E && co((360 * x) / (s.r * s.s)) > 1 - E); }
  if (s.kurgu === 4) { const T = s.u + s.v, x0 = s.t - (s.v - s.u) / 4, k = si((360 * (s.t - x0)) / T), g = (x) => si((360 * (x - x0)) / T) - k; let n = 0; for (let x = s.t - 5; ; x += 5) if (Math.abs(g(x)) < 1e-7) { n++; if (n === s.n) return x; } }
  return say(0, s.N, (x) => !(si(x + s.d) > si(x) + E));
};
S["yazili-mat-11-trig-cikarim"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const h = (t) => -co((360 * t) / s.T); return ilk(s.a + 1, (t) => Math.abs(h(t) - h(s.a)) < E); }
    if (s.kurgu === 2) return say(1, 89, (x) => si(x) > si(s.a) + E);
    if (s.kurgu === 3) { const f = (x) => s.a * si(x) + s.b * co(x) + s.c; let m = -Infinity; for (let x = 0; x <= 360; x++) m = Math.max(m, f(x) + f(-x)); return yuv(m, 5); }
    if (s.kurgu === 4) { const f = (x) => Math.abs(s.a * si(s.b * x)) + s.c; return ilk(1, (p) => [0.3, 1.7, 4.1].every((x) => Math.abs(f(x + p) - f(x)) < E)); }
    const T = [s.p, s.q, s.r, s.s]; return T[(4 * s.j + s.t - 1) % 4];
  },
  1: (s) => {
    if (s.kurgu === 1) { const h = (t) => -co((360 * t) / s.T); let n = 0; for (let t = 1; ; t++) if (Math.abs(h(t) - h(s.a)) < E && ++n === 3) return t; }
    if (s.kurgu === 2) return say(1, 89, (x) => co(x) > co(s.b) + E);
    if (s.kurgu === 3) { const f = (x) => s.a * si(x) + s.b * co(x) + s.c; let m = -Infinity; for (let x = 0; x <= 360; x++) m = Math.max(m, f(x) - f(-x)); return yuv(m, 5); }
    if (s.kurgu === 4) return say(0, 360, (x) => Math.abs(si(s.b * x)) > 1 - E);
    const T = [s.p, s.q, s.r, s.s]; return topla((x) => T[(x - 1) % 4], 1, 4 * s.m);
  },
  2: (s) => {
    if (s.kurgu === 1) { const h = (t) => -co((360 * t) / s.T); return say(0, s.k * s.T, (t) => Math.abs(h(t) - h(s.a)) < E); }
    if (s.kurgu === 2) return say(1, 89, (x) => si(x) > si(s.a) + E && co(x) > co(s.b) + E);
    if (s.kurgu === 3) { const f = (x) => s.a * si(x) + s.b * co(x) + s.c; return say(0, 360 * s.n, (x) => Math.abs(f(x) - f(-x)) < 1e-7); }
    if (s.kurgu === 4) { let t = 0, n = 0; for (let x = 1; n < 3; x++) if (Math.abs(si(s.b * x)) > 1 - E) { t += x; n++; } return t; }
    const T = [s.p, s.q, s.r, s.s]; return topla((x) => T[(x - 1) % 4], 1, 4 * s.m + 2);
  },
} };
module.exports = S;
