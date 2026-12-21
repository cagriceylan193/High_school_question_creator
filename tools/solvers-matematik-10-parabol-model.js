// Matematik · 10. sınıf parabol modelleri (questions/matematik-10-parabol-model.js) için bağımsız çözümler:
// fonksiyonu ince adımla tarayarak en büyük değeri ve yerini, sıfır yerini bularak; kemerde parabolü üç noktadan kurarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1000) / 1000;
const tepe = (f, a, b) => { let bx = a, by = -Infinity; for (let x = a; x <= b; x += 0.001) { const y = f(x); if (y > by) { by = y; bx = x; } } return [yuv(bx), yuv(by)]; };
S["mat-10-parabol-model"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return tepe((t) => -5 * t * t + 10 * s.u * t, 0, 50)[1];
  if (k === 2) return tepe((t) => -5 * t * t + 10 * s.u * t + s.h0, 0, 50)[0];
  if (k === 3) { const h = (t) => -5 * t * t + 5 * s.u * t; for (let t = 0.001; t <= 100; t += 0.001) if (h(t) <= 0) return yuv(t); return NaN; }
  if (k === 4) { // y = A x² + B x + C üç noktadan: (−p, 0), (0, H), (p, 0)
    const p = [10, 10, 20, 20][s.i - 1], q = [5, 6, 10, 12][s.i - 1], H = s.k * [8, 25, 4, 25][s.i - 1];
    const A = (0 - H) / (p * p); return yuv(A * q * q + H); }
  const P = 8 * s.w; return tepe((x) => x * (P - 2 * x), 0, P / 2)[1];
};
module.exports = S;
