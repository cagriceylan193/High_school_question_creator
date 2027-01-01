// Matematik · questions/matematik-11-log-cikarim.js için bağımsız çözümler: taban sayısal olarak bulunur, tam sayılar tek tek denenip sayılır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const E = 1e-9;
const lg = (b, x) => Math.log(x) / Math.log(b);
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const say = (lo, hi, kosul) => { let n = 0; for (let i = lo; i <= hi; i++) if (kosul(i)) n++; return n; };
const ilk = (lo, kosul) => { let i = lo; while (!kosul(i)) i++; return i; };
// f(xy) = f(x) + f(y) özelliğindeki f: asal çarpanlara ayırıp değerleri toplar
const carpan = (degerler) => (n) => { let t = 0; for (const [p, v] of degerler) while (n % p === 0) { n /= p; t += v; } if (n !== 1) throw new Error("eksik asal"); return t; };
S["mat-11-log-cikarim-kolay"] = (s) => {
  if (s.kurgu === 1) return carpan([[2, s.a], [3, s.b]])(s.N);
  if (s.kurgu === 2) return yuv(kok((a) => (s.h + a ** s.k - (s.h + 1)) * s.k - s.T, 1.01, 50), 5);
  if (s.kurgu === 3) return ilk(s.h + 1, (x) => lg(s.b, x - s.h) >= s.k - E);
  if (s.kurgu === 4) { const a = s.d > 0 ? 0.5 : 2, f = (x) => lg(a, x); return say(1, 500, (m) => f(s.t * m) > f(s.c) + E); }
  { let en = -1e9, az = 1e9; const lo = s.s + s.b ** s.i, hi = s.s + s.b ** s.j; for (let k = 0; k <= 2000; k++) { const y = lg(1 / s.b, lo + ((hi - lo) * k) / 2000 - s.s); en = Math.max(en, y); az = Math.min(az, y); } return yuv(en - az, 5); }
};
S["mat-11-log-cikarim-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => Math.log(x) + Math.log(s.k * x) - Math.log(s.k * s.m * s.m), 1e-6, 1e4), 5);
  if (s.kurgu === 2) { let en = null; for (let c = 1; c < 200; c++) if (say(-50, 200, (x) => x - s.p > 0 && c - 2 * x > 0) === s.N) en = c; return en; }
  if (s.kurgu === 3) { const p = s.h + 1; return yuv(kok((a) => { const q = s.h + a ** s.k, egim = s.k / (q - p); return -egim * p + s.w; }, 1.05, 60), 5); }
  if (s.kurgu === 4) { for (let x = -60; x <= 60; x++) for (let y = -60; y <= 60; y++) { const f = carpan([[s.p, x], [s.q, y]]); if (f(s.p * s.p * s.q) === s.U && f(s.p * s.q * s.q) === s.W) return x; } }
  { const y = (Math.log(s.P) + Math.log(s.Q)) / 2; return yuv(kok((x) => Math.log(x) - y, 0.1, 1e4), 5); }
};
S["mat-11-log-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let x = 2; x <= s.N; x++) for (let y = x + 1; y <= s.N; y++) if (x * y === s.N) n++; return n; }
  if (s.kurgu === 2) return say(-20, 300, (x) => x - s.a > 0 && s.k - lg(s.b, x - s.a) > E && x - s.c > 0);
  if (s.kurgu === 3) { const f = (x) => Math.log(x - s.h); return yuv(kok((x) => f(x + s.D) - 2 * f(x), s.h + 1 + 1e-6, s.h + 1000), 5); }
  if (s.kurgu === 4) { const fark = (a) => { const f = (x) => lg(a, x), v = [f(s.m), f(s.m * s.s ** s.k)]; return Math.max(...v) - Math.min(...v); }; return yuv(kok((a) => fark(a) - s.k, 1.0001, 100) + kok((a) => fark(a) - s.k, 0.001, 0.9999), 6); }
  { const f = (x) => -Math.log(x); return say(s.a + 1, 500, (x) => f(x - s.a) + f(s.r) > f(s.c) + E); }
};
// azalan ya da artan f(x) = log_a x için grafikteki noktadan taban
const taban = (x, y, lo, hi) => kok((a) => lg(a, x) - y, lo, hi);
S["yazili-mat-11-log-cikarim"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(lg(s.b, s.b ** s.p), 5);
    if (s.kurgu === 2) return yuv(lg(s.b, (-(s.b ** s.k)) ** 2), 5);
    if (s.kurgu === 3) return yuv(lg(s.b, 7.3) - lg(s.b, 7.3 / s.b ** s.k), 5);
    if (s.kurgu === 4) return yuv(1 / taban(s.b ** s.p, -s.p, 0.01, 0.99), 5);
    let az = 1e9; for (let k = -400; k <= 400; k++) { const x = s.p + k / 100; az = Math.min(az, lg(s.b, x * x - 2 * s.p * x + s.p * s.p + s.W)); } return yuv(az, 4);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(lg(s.b, 1 / s.b ** s.q), 5);
    if (s.kurgu === 2) return say(-s.n, s.n, (x) => x * x > 0 && !(x > 0));
    if (s.kurgu === 3) { const x1 = kok((x) => lg(s.b, x) - s.h, 0.01, 1e6), x2 = kok((x) => lg(s.b, x / s.b ** s.k) - s.h, 0.01, 1e6); return yuv(x2 - x1, 4); }
    if (s.kurgu === 4) return say(1, 1000, (x) => { const y = lg(1 / s.b, x); return y >= -s.q - E && y <= -s.r + E; });
    return say(s.p - 600, s.p + 600, (x) => lg(s.b, (x - s.p) ** 2 + s.W) <= 2 * s.j + 1 + E);
  },
  2: (s) => {
    if (s.kurgu === 1) return ilk(1, (x) => Math.abs(lg(s.b, s.b ** s.p * x) - s.q) < E);
    if (s.kurgu === 2) return say(-1000, 1000, (x) => x !== 0 && lg(s.b, x * x) <= 2 * s.k + E);
    if (s.kurgu === 3) { const d = s.b ** (s.j + s.k) - s.b ** s.j; return yuv(kok((c) => s.b ** (c + s.k) - s.b ** c - d, 0, 40), 5); }
    if (s.kurgu === 4) { let az = 1e9; for (let x = 1; x <= s.b ** s.s; x++) az = Math.min(az, lg(1 / s.b, x)); return yuv(az, 5); }
    return ilk(s.p + 1, (x) => lg(s.b, (x - s.p) ** 2 + s.W) > 2 * s.j + 2 + E);
  },
} };
module.exports = S;
