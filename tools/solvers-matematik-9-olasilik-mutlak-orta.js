// Matematik 9 · geometrik olasılık, mutlak değer modeli ve açık uçlu katı cisim (questions/matematik-9-olasilik-mutlak-
// orta.js) için bağımsız çözümler: olasılıklar ızgara noktaları sayılarak, mutlak değer koşulları tarayarak,
// katılar birim hücreler ve yüz toplamları ile hesaplanır.
"use strict";
const S = {};
const ara = (f, lo, hi, adim = 1) => { for (let i = 0; lo + i * adim <= hi; i++) if (f(lo + i * adim)) return lo + i * adim; return NaN; };
const nokta = (w, h, iceri) => { let n = 0, t = 0; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { t++; if (iceri(i + 0.5, j + 0.5)) n++; } return n / t; };

S["mat-9-olasilik-geometrik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const M = 2 * s.c; return nokta(M, M, (x, y) => { const d = Math.max(Math.abs(x - s.c), Math.abs(y - s.c)); return d < s.b && d > s.a; }); }
  if (k === 2) {
    // yatay kesitler: üçgenin her yükseklikteki genişliği p·(1 − y/h)
    let alan = 0; const N = 2000; for (let j = 0; j < N; j++) alan += s.p * (1 - (j + 0.5) / N) * (s.h / N);
    return Math.round((1 - alan / (s.w * s.h)) * 1e8) / 1e8;
  }
  if (k === 3) { let n = 0; const A = 100; for (let i = 0; i < s.T * A; i++) { const t = (i + 0.5) / A; if (t < s.w || s.T - t <= s.m) n++; } return n / (s.T * A); }
  if (k === 4) { let n = 0; for (let i = 0; i < s.La * 10; i++) { const x = (i + 0.5) / 10; if (Math.min(x, s.La - x) >= s.dd) n++; } return n / (s.La * 10); }
  let park = 0; const N = 400;
  for (let j = 0; j < N; j++) park += (s.a + ((s.b - s.a) * (j + 0.5)) / N) * (s.hh / N);
  return Math.round(((park - s.e * s.e) / 60) * 1e8) / 1e8;
};

S["mat-9-mutlak-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((t) => Math.abs(s.T0 - s.r * t - s.h) <= s.d, 0, 500);
  if (k === 2) return ara((c) => { const xs = []; for (let i = -1000; i <= 1000; i++) { const x = i / (2 * s.a); if (Math.abs(Math.abs(s.a * x - s.b) - c) < 1e-9) xs.push(x); } return xs.length === 2 && Math.abs(xs[1] - xs[0] - s.D) < 1e-9; }, 1, 100);
  if (k === 3) { let t = 0; for (let x = -100; x <= 300; x++) if (Math.abs(x - s.a) === 2 * Math.abs(x - s.b)) t += x; return t; }
  if (k === 4) { let n = 0; for (let f = s.f0 - 200; f < s.f1 + 200; f++) if (Math.abs(f + 0.5 - s.f0) <= s.ww && Math.abs(f + 0.5 - s.f1) <= s.vv) n++; return n; }
  const yollar = []; for (let v = 0; v <= 200; v++) if (Math.abs(v - s.g) <= s.e) yollar.push(v * s.t);
  return Math.max(...yollar) - Math.min(...yollar);
};

// katı cisimler: birim küp sayımı ve yüzlerin tek tek toplanması
const kup = (x, y, z) => { let n = 0; for (let i = 0; i < x; i++) n += y * z; return n; };
const yuzler = (x, y, z) => [x * y, x * y, x * z, x * z, y * z, y * z].reduce((a, b) => a + b);
S["yazili-mat-9-kati-kutu"] = { parts: {
  0: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) return kup(s.a, s.b, s.h) / 1000;
    if (k === 2) return kup(s.a, s.b, s.h);
    if (k === 3) return (Math.PI * s.r * s.r * s.h) / Math.PI;
    if (k === 4) return kup(s.m * s.s, s.n * s.s, s.p * s.s) / s.s ** 3;
    return ((3 * s.k * 4 * s.k) / 2) * s.Lp;
  },
  1: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) return yuzler(s.a, s.b, s.h) - s.a * s.b;
    if (k === 2) return yuzler(s.a, s.b, s.h);
    if (k === 3) return (2 * Math.PI * s.r * s.h) / Math.PI;
    if (k === 4) return yuzler(s.m * s.s, s.n * s.s, s.p * s.s);
    const a = 3 * s.k, b = 4 * s.k, c = Math.hypot(a, b);
    return 2 * ((a * b) / 2) + (a + b + c) * s.Lp;
  },
  2: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) return ara((z) => kup(s.a, s.b, z) === (s.a * s.b * s.h1), 1, 200);
    if (k === 2) return yuzler(2 * s.a, s.b, s.h / 2);
    if (k === 3) return (Math.PI * (2 * s.r) ** 2 * s.h) / Math.PI;
    if (k === 4) return kup(s.m * 2, s.n * 2, s.p * 2);
    return 3 * s.k * 4 * s.k * s.Lp - ((3 * s.k * 4 * s.k) / 2) * s.Lp;
  },
} };
module.exports = S;
