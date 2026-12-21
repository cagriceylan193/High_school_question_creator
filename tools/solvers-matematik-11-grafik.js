// Matematik · 11. sınıf grafikler (questions/matematik-11-grafik.js) için bağımsız çözümler:
// sinüs fonksiyonunu kurup ince adımla tarayarak en büyük/en küçük değeri ve tekrar uzunluğunu bularak,
// üstel ve logaritmik fonksiyonlarda tabanı tarayarak verilen noktalardan geçeni seçerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kesir = (v) => { for (let q = 1; q <= 1000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return p / q; } return v; };
const sin = (d) => Math.sin((d * Math.PI) / 180);
const tara = (f, a, b, adim) => { let mx = -Infinity, mn = Infinity; for (let x = a; x <= b; x += adim) { const y = f(x); mx = Math.max(mx, y); mn = Math.min(mn, y); } return [yuv(mx), yuv(mn)]; };
S["mat-11-trig-grafik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 3 || k === 5) {
    const f = (x) => s.a * sin(x) + s.c; const [mx, mn] = tara(f, 0, 360, 0.5);
    if (k === 1) return (mx - mn) / 2; if (k === 3) return (mx + mn) / 2; return mx;
  }
  if (k === 2) { // b'yi tara: sin(bx) grafiği P'de bir tekrar etsin (en küçük pozitif periyot)
    for (let b = 0.25; b <= 10; b += 0.25) { const f = (x) => sin(b * x); let per = null; for (let p = 1; p <= 1440; p++) { let ok = true; for (let x = 0; x < 360; x += 7) if (Math.abs(f(x + p) - f(x)) > 1e-9) { ok = false; break; } if (ok) { per = p; break; } } if (per === s.P) return kesir(b); }
    return NaN; }
  const b = 360 / s.P, f = (x) => s.a * sin(b * x) + s.c; return yuv(f(s.P / 4));
};
S["mat-11-ustel-grafik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let a = 0.5; a <= 20; a += 0.5) if (s.k * a === s.k * s.a) return s.k * a * a; return NaN; }
  if (k === 2) { for (let a = 0.5; a <= 20; a += 0.5) if (Math.abs(s.k * a * a - s.k * s.a * s.a) < 1e-9) return a; return NaN; }
  if (k === 3) { const y = Math.pow(s.a, s.p); for (let a = 0.5; a <= 20; a += 0.5) if (Math.abs(Math.pow(a, s.p) - y) < 1e-9) return a; return NaN; }
  if (k === 4) { const f = (x) => Math.pow(s.a, x) + s.c; return yuv(f(2)); }
  let N = s.N0; for (let t = 0; t < s.m * s.T; t += s.T) N *= 2; return N;
};
S["mat-11-log-grafik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let a = 1.5; a <= 50; a += 0.5) if (Math.abs(Math.log(s.a * s.a) / Math.log(a) - 2) < 1e-9) return a; return NaN; }
  if (k === 2) { for (let h = -20; h <= 20; h += 0.5) if (Math.abs(Math.log2(s.h + 1 - h)) < 1e-9) return h; return NaN; }
  if (k === 3) return yuv(Math.log2(Math.pow(2, s.n)) + s.c);
  if (k === 4) { // f⁻¹(w): logₐ x = w olan x'i tara
    for (let x = 1; x <= 5000; x++) if (Math.abs(Math.log(x) / Math.log(s.a) - s.w) < 1e-9) return x; return NaN; }
  return yuv(Math.log(Math.pow(s.a, s.n)) / Math.log(s.a));
};
module.exports = S;
