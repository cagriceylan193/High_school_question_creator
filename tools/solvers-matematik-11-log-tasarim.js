// Matematik · questions/matematik-11-log-tasarim.js için bağımsız çözümler: taban ve parametreler tek tek denenir,
// kesişim ve kök noktaları ikiye bölerek bulunur, sayılar sayılır.
"use strict";
const S = {};
const E = 1e-9;
const lg = (b, x) => Math.log(x) / Math.log(b);
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ilk = (a, kosul) => { for (let x = a; x < 2000000; x++) if (kosul(x)) return x; return NaN; };
const say = (a, b, kosul) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
// d işaret değiştirdiği noktayı ikiye bölerek bulur (d(a) < 0 ≤ d(b))
const esik = (d, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return b; };

S["mat-11-log-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) return ilk(2, (b) => Math.abs(s.c + lg(b, s.N) - (s.c + s.k)) < E);
  if (s.kurgu === 2) return ilk(1, (m) => m - s.k * s.t >= 0);
  if (s.kurgu === 3) return ilk(1, (k) => Math.abs(k * Math.log2(7 * 2 ** s.e) - k * Math.log2(7) - s.s) < E);
  if (s.kurgu === 4) return ilk(1, (c) => c < s.V && Math.abs(lg(s.b, s.V - c) - s.k) < E);
  const h = s.p, v = s.q - Math.log2(s.p + 2 ** s.t - h); return yuv(h + v);
};
S["mat-11-log-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(esik((d) => lg(s.b * s.b, s.t + d) - lg(s.b, s.t + s.a), 0, 1000), 5);
  if (s.kurgu === 2) return ilk(1, (a) => Math.abs(lg(s.b, a * s.r - a * s.p) - s.k) < E);
  if (s.kurgu === 3) return ilk(2, (b) => lg(b, s.M) <= s.H + E);
  if (s.kurgu === 4) { const m = 1 - s.x0, k = s.c / lg(s.b, m); return yuv(k + m); }
  return ilk(2, (b) => say(1, s.c * b ** (s.p + 1) + 2, (x) => Math.floor(lg(b, x / s.c) + E) === s.p) === s.D);
};
S["mat-11-log-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) { const a = esik((a) => Math.log2(s.R - a) - Math.log2(s.P - a) - 1, -1000, s.P - 1e-9), n = Math.log2(s.P - a) - s.q; return yuv(esik((x) => Math.log2(x - a) - n, a + 1e-9, 10000), 5); }
  if (s.kurgu === 2) { const a = s.t - 1; return yuv(esik((x) => Math.log2(lg(s.b, x - a)) - s.s, a + 1.000001, 10000), 5); }
  if (s.kurgu === 3) return ilk(2, (b) => Math.abs((s.Q - s.p) * lg(b, s.Q) - s.S) < 1e-7);
  if (s.kurgu === 4) { const k = s.T / Math.log2(s.N / s.m + 1); return ilk(1, (x) => k * Math.log2((s.N + x) / s.m + 1) >= s.H - 1e-7); }
  return say(2, 6000, (b) => Math.floor(lg(b, s.N) + E) === s.k);
};
S["yazili-mat-11-log-tasarim"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return ilk(0, (a) => Math.abs(Math.log2(s.c - a) - s.m) < E);
    if (s.kurgu === 2) return yuv(s.L / Math.log10(10 ** s.k));
    if (s.kurgu === 3) return ilk(1, (m) => lg(s.b, m * s.t) >= s.s + s.n - E);
    if (s.kurgu === 4) return ilk(0, (m) => s.b ** m >= s.A);
    return 1 / s.b;
  },
  1: (s) => {
    if (s.kurgu === 1) return ilk(s.c, (x) => Math.log2(x - s.a) >= s.m + s.e - E);
    if (s.kurgu === 2) return yuv((s.L / s.k) * Math.log10(10 ** s.j));
    if (s.kurgu === 3) return yuv(lg(s.b, s.m * 37) - lg(s.b, 37));
    if (s.kurgu === 4) return ilk(s.m, (n) => say(s.A, s.b ** n, () => true) >= s.N);
    return say(1, 5000, (x) => lg(1 / s.b, x) >= -s.j - E);
  },
  2: (s) => {
    if (s.kurgu === 1) return ilk(s.c, (x) => Math.log2(x - s.a) >= s.m + 1 - E);
    if (s.kurgu === 2) { const d = s.L / s.k; return yuv(10 ** ((d * s.h) / d)); }
    if (s.kurgu === 3) return ilk(1, (x) => lg(s.b, s.m * x) >= s.s + s.n + s.e - E);
    if (s.kurgu === 4) return yuv(lg(s.b * s.b, say(1, 100000, (x) => lg(s.b, x) <= s.n + E)));
    return yuv(lg(1 / s.b, 11) - lg(1 / s.b, 11 * s.b ** s.e));
  },
} };
module.exports = S;
