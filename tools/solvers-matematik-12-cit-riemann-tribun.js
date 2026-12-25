// Matematik · çitle en büyük alan, dikdörtgenlerle alan, tribün sıraları (questions/matematik-12-cit-riemann-tribun.js)
// için bağımsız çözümler: çitin bir kenarını 0,001 m adımlarla tarayıp alanı (ya da çit uzunluğunu) hesaplayıp en iyiyi
// seçerek; dikdörtgenleri tek tek kurup alanlarını toplayarak (kesin alanda milyon ince dikdörtgenle); tribünün sıralarını
// tek tek sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const enIyi = (F, lo, hi, buyuk = true) => { let bx = lo, bv = buyuk ? -Infinity : Infinity; for (let x = lo; x <= hi; x += 0.001) { const v = F(x); if (buyuk ? v > bv : v < bv) { bv = v; bx = x; } } return [Math.round(bx * 100) / 100, Math.round(bv * 100) / 100]; };
S["mat-12-cit-optimizasyon"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return enIyi((x) => x * (s.Lc - 2 * x), 0, s.Lc / 2)[1];
  if (kk === 2) return enIyi((x) => x * (s.Lc - 2 * x), 0, s.Lc / 2)[0];
  if (kk === 3) return enIyi((x) => (x * (s.Lc - 3 * x)) / 2, 0, s.Lc / 3)[1];
  if (kk === 4) return enIyi((x) => x * (s.Lc / 2 - x), 0, s.Lc / 2)[1];
  return enIyi((x) => 2 * x + s.A / x, 0.5, 200, false)[1];
};
const dikToplam = (F, a, b, n, sag) => { const h = (b - a) / n; let t = 0; for (let i = 0; i < n; i++) t += F(a + (sag ? i + 1 : i) * h) * h; return t; };
S["mat-12-riemann-sutun"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(dikToplam((x) => x * x, 0, s.n, s.n, true));
  if (kk === 2) return yuv(dikToplam((x) => x * x, 0, s.n, s.n, false));
  if (kk === 3) return yuv(dikToplam((x) => s.c * x, 0, s.n, s.n, true));
  if (kk === 4) { const N = 1000000, h = s.n / N; let t = 0; for (let i = 0; i < N; i++) { const x = (i + 0.5) * h; t += x * x * h; } return Math.round(t * 1000) / 1000; }
  return yuv(dikToplam((x) => x, 0, 2 * s.n, s.n, true));
};
S["mat-12-tribun-dizi"] = (s) => {
  const kk = s.kurgu || 1, sira = (i) => s.a + (i - 1) * s.d;
  if (kk === 1) return sira(s.n);
  if (kk === 2) { let t = 0; for (let i = 1; i <= s.n; i++) t += sira(i); return t; }
  if (kk === 3) { const S0 = s.a + (s.x - 1) * s.d; for (let i = 1; i < 500; i++) if (sira(i) === S0) return i; return NaN; }
  if (kk === 4) { const Tt = (s.x * (2 * s.a + (s.x - 1) * s.d)) / 2; let t = 0; for (let i = 1; i < 500; i++) { t += sira(i); if (t === Tt) return i; } return NaN; }
  let t = 0; for (let i = 1; i <= s.n; i++) t += sira(i); return yuv(t / s.n);
};
module.exports = S;
