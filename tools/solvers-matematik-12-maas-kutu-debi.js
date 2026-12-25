// Matematik · maaş dizileri, kutu hacmi, yağmur debisi (questions/matematik-12-maas-kutu-debi.js) için bağımsız
// çözümler: dizileri yıl yıl üretip toplayarak; kutu hacmini x üzerinde ince adımlarla tarayarak (türevi sayısal alarak);
// akış hızını küçük zaman dilimleriyle (orta nokta kuralı) toplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-12-maas-dizi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 2) { let m = s.s, t = 0; for (let y = 1; y <= s.n; y++) { t += m; if (y === s.n) return kk === 1 ? m : t; m += s.r; } }
  if (kk === 3 || kk === 4) { let m = s.a, t = 0; for (let y = 1; y <= s.n; y++) { t += m; if (y === s.n) return kk === 3 ? m : t; m *= s.q; } }
  for (let d = 0; d <= 100; d++) { let m = s.s; for (let y = 1; y < s.n; y++) m += d; if (m === s.an) return d; } return NaN;
};
const V = (x, a, b) => x * (a - 2 * x) * (b - 2 * x);
const enIyi = (a, b) => { let bx = 0, bv = -1; for (let i = 1; i < 100000; i++) { const x = (Math.min(a, b) / 2) * (i / 100000), v = V(x, a, b); if (v > bv) { bv = v; bx = x; } } return [bx, bv]; };
S["mat-12-kutu-hacim-maks"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return Math.round(enIyi(s.a, s.a)[0] * 100) / 100;
  if (kk === 2) return Math.round(enIyi(s.a, s.a)[1]);
  if (kk === 3) return Math.round(enIyi(s.a, s.b)[0] * 100) / 100;
  if (kk === 4) return V(s.x0, s.a, s.a);
  const h = 1e-5; return Math.round(((V(s.x0 + h, s.a, s.a) - V(s.x0 - h, s.a, s.a)) / (2 * h)) * 1000) / 1000;
};
// orta nokta kuralıyla toplam
const top = (r, T) => { const N = 20000; let t = 0; for (let i = 0; i < N; i++) t += r(((i + 0.5) * T) / N) * (T / N); return t; };
S["mat-12-yagmur-debi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(Math.round(top((t) => (t < s.t1 ? s.r : s.r * (1 - (t - s.t1) / s.t2)), s.t1 + s.t2) * 1000) / 1000);
  if (kk === 2) return yuv(Math.round(top((t) => (s.r * t) / s.t, s.t) * 1000) / 1000);
  if (kk === 3) return yuv(Math.round(top((t) => s.k * t, s.T) * 1000) / 1000);
  if (kk === 4) return yuv(Math.round(top((t) => s.r1 + ((s.r2 - s.r1) * t) / s.T, s.T) * 1000) / 1000);
  for (let T = 1; T <= 100; T++) if (Math.abs(top((t) => s.k * t, T) - s.V) < 1e-3) return T; return NaN;
};
module.exports = S;
