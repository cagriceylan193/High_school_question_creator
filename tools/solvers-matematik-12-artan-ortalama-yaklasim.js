// Matematik · artan-azalan aralıklar, ortalama değer, türevle yaklaşık değişim (questions/matematik-12-artan-ortalama-yaklasim.js)
// için bağımsız çözümler: fonksiyonu ince adımlarla tarayıp değerin düştüğü yerleri ve tepe noktalarını bularak; alanı
// çok sayıda ince dikdörtgenle toplayarak; türevi çok küçük bir adımla sayısal olarak alarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
const tara = (fn, lo, hi, adim) => { const out = []; for (let x = lo; x <= hi + 1e-12; x += adim) out.push([x, fn(x)]); return out; };
S["mat-12-turev-artan-azalan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 4) {
    // her yerde artan olacak en küçük tam sayı k
    for (let k = 0; k <= 1000; k++) { const fn = (x) => x * x * x - 3 * s.a * x * x + k * x; const p = tara(fn, -20, 40, 0.01); if (p.every((q, i) => i === 0 || q[1] >= p[i - 1][1] - 1e-9)) return k; }
    return NaN;
  }
  const fn = (x) => x * x * x - s.B * x * x + s.C * x, adim = 0.0005, p = tara(fn, -10, 30, adim);
  // azalan bölgenin uçları
  let bas = null, son = null;
  for (let i = 1; i < p.length; i++) if (p[i][1] < p[i - 1][1]) { if (bas === null) bas = p[i - 1][0]; son = p[i][0]; }
  const a = Math.round(bas), b = Math.round(son);
  if (kk === 1) return b - a;
  if (kk === 2) { let c = 0; for (let x = Math.ceil(bas + 1e-6); x < son - 1e-6; x++) c++; return c; }
  if (kk === 3) { let m = null; for (let i = 1; i < p.length - 1; i++) if (p[i][1] > p[i - 1][1] && p[i][1] > p[i + 1][1]) { m = p[i][0]; break; } return Math.round(m); }
  // kk 5: f′ verilmiş; f = x³ − 1,5(a+b)x² + 3abx
  const g = (x) => x * x * x - 1.5 * (s.a + s.b) * x * x + 3 * s.a * s.b * x, q = tara(g, -10, 30, adim);
  let mx = null, mn = null;
  for (let i = 1; i < q.length - 1; i++) { if (mx === null && q[i][1] > q[i - 1][1] && q[i][1] >= q[i + 1][1]) mx = q[i][1]; if (mx !== null && mn === null && q[i][1] < q[i - 1][1] && q[i][1] <= q[i + 1][1]) mn = q[i][1]; }
  return yuv(mx - mn);
};
const integral = (fn, a, b, n = 200000) => { const h = (b - a) / n; let t = 0; for (let i = 0; i < n; i++) t += fn(a + (i + 0.5) * h) * h; return t; };
S["mat-12-integral-ortalama"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(integral((t) => s.c * t, 0, s.T) / s.T);
  if (kk === 2) return yuv(integral((t) => s.k * t * t, 0, s.T) / s.T);
  if (kk === 3) { const T = s.t1 + s.t2; return yuv(integral((t) => (t < s.t1 ? s.v1 : s.v2), 0, T, 400000) / T); }
  if (kk === 4) return yuv(integral((x) => 3 * x * x + s.c, 0, s.a) / s.a);
  for (let T = 1; T <= 200; T++) if (Math.abs(integral((t) => 2 * t, 0, T, 20000) / T - s.m) < 1e-6) return T; return NaN;
};
const turev = (fn, x) => { const h = 1e-5; return (fn(x + h) - fn(x - h)) / (2 * h); };
S["mat-12-turev-yaklasim"] = (s) => {
  const kk = s.kurgu || 1;
  const C = (x) => x * x + s.b * x;
  if (kk === 1) return yuv(turev(C, s.n));
  if (kk === 2) return yuv(C(s.n + 1) - C(s.n));
  if (kk === 3) return yuv(turev((x) => s.p * x - (x * x) / s.q, s.n));
  if (kk === 4) return yuv(turev((x) => x * x * x, s.s) * 0.1);
  return yuv(turev((r) => 3 * r * r, s.r) * 0.5);
};
module.exports = S;
