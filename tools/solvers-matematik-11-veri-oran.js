// Matematik · questions/matematik-11-veri-oran.js için bağımsız çözümler: tarama, deneme, adım adım ilerletme ve sayısal arama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const aralik = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const tara = (kosul, a = 0, b = 5000, adim = 1) => { for (let i = 0; a + i * adim <= b + 1e-9; i++) { const t = a + i * adim; if (kosul(t)) return yuv(t); } return NaN; };
const esit = (x, y) => Math.abs(x - y) < 1e-7;
const dizi = (s, ad, n) => Array.from({ length: n }, (_, i) => s[ad + i]);
// artan g'nin sıfırı (ikiye bölme)
const kok = (g, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(m) < 0) a = m; else b = m; } return (a + b) / 2; };
S["mat-11-veri-oran-kolay"] = (s) => {
  if (s.kurgu === 1) { const m = dizi(s, "m", 5), p = dizi(s, "p", 5); return tara((b) => m.some((v, i) => p[i] <= b * v + 1e-9), 0, 60, 0.5); }
  if (s.kurgu === 2) { const a = dizi(s, "a", 4), b = dizi(s, "b", 4); return tara((k) => a.every((v, i) => v * k >= b[i] - 1e-9), 1, 20, 0.5); }
  if (s.kurgu === 3) { const ort = (x) => { let y = s.c; for (let i = 0; i < x; i++) y += s.m; return y / x; }; return yuv(ort(s.a) - ort(s.a * s.h), 4); }
  if (s.kurgu === 4) { let yol = 0; for (let t = 0; t < 3600; t++) yol += (s.w * s.t) / s.t; return yuv(yol / 1000); }
  { const t = dizi(s, "t", 5), h = dizi(s, "h", 5); return tara((v) => [0, 1, 2, 3].every((i) => h[i] + v * (t[i + 1] - t[i]) >= h[i + 1] - 1e-9), 0, 40); }
};
S["mat-11-veri-oran-orta"] = (s) => {
  if (s.kurgu === 1) { const haftalikKg = Math.round((7 * s.m) / 100 * 100) / 100; return yuv(tara((g) => esit((g * 7) / 100, haftalikKg), 0, 200)); }
  if (s.kurgu === 2) { const oran = (V) => Math.round((s.i / 10 + (20 * s.q) / V) * 100) / 100, M = (V) => oran(V) * V; return yuv(kok((d) => M(s.V1) + d * (s.V2 - s.V1) - M(s.V2), 0, 100), 4); }
  if (s.kurgu === 3) { const V = s.a + s.k * s.g, b = s.a + (s.k - 1) * s.g, hA = (V - s.a) / s.T, hB = (V - b) / s.T; return tara((k) => esit(hB * k, hA), 0, 20, 0.5); }
  if (s.kurgu === 4) { const ort = Math.round((10 * (s.p * s.t1 + s.q * s.t2)) / (s.t1 + s.t2)); return tara((v) => { let n = 0; for (let h = 0; h < s.t1 + s.t2; h++) n += h < s.t1 ? 10 * s.p : v; return esit(n / (s.t1 + s.t2), ort); }, 0, 500); }
  { const d = (100 * s.L) / s.c, cA = (s.L / d) * 100, cB = cA - s.f; return yuv(kok((km) => (cB * km) / 100 - s.L, 0, 100000), 4); }
};
module.exports = S;
