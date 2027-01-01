// Matematik · 10. sınıf orta problemler (questions/matematik-10-problem-model-orta.js) için bağımsız çözümler:
// fonksiyonu ileri yönde hesaplayıp aranan değeri tarayarak bulur; denklemleri aday değerleri tek tek deneyerek
// ya da yolculuğu, depoyu ve devreyi doğrudan hesaplayarak çözer.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const ara = (g, hedef, a, b, adim = 1) => { for (let x = a; x <= b; x += adim) if (Math.abs(g(x) - hedef) < 1e-9) return x; return NaN; };
S["mat-10-ters-fonksiyon-problem-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((x) => s.r * x + s.c, s.T, 0, 1000);
  if (k === 2) return ara((x) => (x + 2 * s.a) ** 2, s.A, 0, 1000);
  if (k === 3) return ara((n) => s.C / n + s.c, s.P, 1, 1000);
  if (k === 4) return ara((t) => 2 * Math.sqrt(t) + s.b, s.h, 0, 1000);
  const f = (x) => s.m * x - s.n; return ara((x) => f(f(x)), s.K, -100, 1000);
};
S["mat-10-denklem-kur-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((x) => x * x + s.p * x, s.N, 1, 1000);
  if (k === 2) { const x = ara((x) => x * (x + 2), s.N, 2, 1000, 2); return x + 2; }
  if (k === 3) return ara((x) => x * x + (x + s.d) ** 2, s.h * s.h, 1, 1000);
  if (k === 4) return ara((n) => (n * (n - 1)) / 2, s.H, 2, 1000);
  return ara((v) => s.d / v - s.d / (v + s.D), 1, 1, 1000);
};
S["mat-10-rasyonel-denklem-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((x) => x + 1 / x, (s.a * s.a + 1) / s.a, 2, 1000);
  if (k === 2) { const d = 120, t = d / s.v1 + d / s.v2; return r((2 * d) / t); }
  if (k === 3) return ara((x) => (s.a + x) / (s.b + x), s.p / s.q, 0, 1000);
  if (k === 4) { let hacim = 0, t = 0; const dt = 1 / 1200; while (hacim < 1 - 1e-12 && t < 1000) { hacim += dt / s.t1 - dt / s.t2; t += dt; } return r(Math.round(t * 1200) / 1200); }
  return ara((R) => 1 / (1 / s.R1 + 1 / R), s.Re, 1, 1000);
};
module.exports = S;
