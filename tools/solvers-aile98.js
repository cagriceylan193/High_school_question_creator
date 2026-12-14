// Bağımsız çözücüler — aile-98 (#105). Kalıp formüllerini kopyalamaz: U borusunda ayırma yüzeyi
// hizasındaki basınç eşitliğini kök bularak çözer; yan yüzey kuvvetini ince şeritlere bölüp toplar;
// dubada kaldırma kuvveti = ağırlık denklemini kök bularak çözer; F–V grafiğinde eğimi iki noktadan
// alır; yüzde hatayı tanımından kurar; üssü, sayıyı 1 ≤ a < 10 olana dek 10'a bölerek/çarparak sayar.
"use strict";
const S = {};
const g = 10;
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 100; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
// Düşey dikdörtgen yüzey: üst kenar derinliği y1, alt kenar y2 (m), genişlik w (m), özkütle d → kuvvet (N), şerit toplamı
const seritKuvvet = (d, y1, y2, w, n = 4000) => { let F = 0; const dy = (y2 - y1) / n; for (let i = 0; i < n; i++) { const y = y1 + (i + 0.5) * dy; F += d * g * y * w * dy; } return F; };
// Bilimsel gösterim üssü
const us = (x) => { let n = 0; x = Math.abs(x); while (x >= 10 - 1e-9) { x /= 10; n++; } while (x < 1 - 1e-9) { x *= 10; n--; } return n; };

S["fiz10-basinc-u-boru-iki-sivi-kolay"] = (s) => {
  const k = s.kurgu;
  // dengede: d_ust·h_ust = d_alt·h_yukselme (g/cm³, cm)
  if (k === 1) return kok((h) => 1 * h - s.dy * s.hy, 0, 200);
  if (k === 2) return kok((d) => d * s.hy - 1 * s.hs, 0, 20);
  if (k === 3) { // sol su yüzeyi x iner, sağ x çıkar: ayırma yüzeyi sol suyun yüzeyi; fark 2x = dy·hy
    return kok((x) => 1 * (2 * x) - s.dy * s.hy, 0, 100); }
  if (k === 4) { const hs = kok((h) => h - s.dy * s.hy, 0, 200); return s.hy - hs; }
  if (k === 5) return kok((h) => 13.6 * h - 1 * s.hsu, 0, 100);
};
S["fiz10-basinc-yan-yuzey-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return seritKuvvet(1000, 0, s.h / 100, s.L / 100);
  if (k === 2) { const H = s.h / 100; return seritKuvvet(1000, 0, H, 1) / (H * 1); }
  if (k === 3) { const w = 1, h0 = 0.4; const F0 = seritKuvvet(1000, 0, h0, w); return s.F1 * seritKuvvet(1000, 0, s.kk * h0, w) / F0; }
  if (k === 4) return seritKuvvet(1000, s.H - s.b, s.H, s.wk) / 1000;
  if (k === 5) return seritKuvvet(s.dy, 0, s.h, s.L) / 1000;
};
S["fiz10-kaldirma-duba-yuk-batma-kolay"] = (s) => {
  const k = s.kurgu, d = 1000;
  // kaldırma = d·A·h·g, ağırlık = m·g
  if (k === 1) { const A = s.M / (d * (s.h0 / 100)); return kok((m) => d * A * (s.h1 / 100) * g - (s.M + m) * g, 0, 1e5); }
  if (k === 2) return kok((A) => d * A * (s.h / 100) * g - s.M * g, 0, 1000);
  if (k === 3) return 100 * kok((h) => d * s.A * h * g - (s.M + s.m) * g, 0, 10);
  if (k === 4) { const W = d * 1 * (s.h1 / 100) * g; return 100 * kok((h) => s.dd * 1 * h * g - W, 0, 10); }
  if (k === 5) return d * s.A * ((s.H - s.h0) / 100);
};
S["fiz10-kaldirma-kuvvet-hacim-grafik-kolay"] = (s) => {
  const k = s.kurgu;
  const egim = (x1, y1, x2, y2) => (y2 - y1) / (x2 - x1);
  if (k === 1) { const e = egim(0, 0, s.V1, s.F1); return (e * 1000 / g) / 1000; } // N/L → kg/m³ → g/cm³
  if (k === 2) return egim(0, 0, s.V1, s.F1) * s.V2;
  if (k === 3) return egim(0, 0, s.V1, s.FK) / egim(0, 0, s.V1, s.FL);
  if (k === 4) { const e = egim(0, 0, s.V1, s.F1); return kok((V) => e * V - s.G, 0, 100); }
  if (k === 5) { const Fmax = s.d * 1000 * (s.Vc / 1000) * g; return (Fmax / (s.d * 1000 * g)) * 1000; }
};
S["fiz9-bilim-yuzde-hata-kolay"] = (s) => {
  const k = s.kurgu, yh = (olc, ger) => (Math.abs(olc - ger) / ger) * 100;
  if (k === 1) return yh(s.m, s.g);
  if (k === 2) return kok((x) => yh(x, s.g) - s.p, s.g, 10 * s.g);
  if (k === 3) return kok((G) => (s.e / G) * 100 - s.p, 0.01, 1e5) ;
  if (k === 4) return (s.dx / s.x) * 100;
  if (k === 5) return yh(s.r, s.r - s.o);
};
S["fiz9-bilim-bilimsel-gosterim-us-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return us(s.m * 1e-6);
  if (k === 2) return us(s.m * 1e6);
  if (k === 3) return us((s.a * Math.pow(10, s.p)) / 3e8);
  if (k === 4) return us(s.a * Math.pow(10, -s.p) * s.b * Math.pow(10, s.q));
  if (k === 5) return us(s.gun * 86400);
};
module.exports = S;
