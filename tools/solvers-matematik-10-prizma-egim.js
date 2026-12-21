// Matematik · 10. sınıf prizma köşegeni ve eğim açısı (questions/matematik-10-prizma-egim.js) için bağımsız çözümler:
// prizmayı köşe koordinatlarıyla kurup uzunlukları Math.hypot ile ölçerek (bilinmeyen yüksekliği tam sayıları deneyerek)
// ve doğruları açılarından Math.tan ile kurup kesişim noktalarını hesaplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kosegen = (a, b, c) => Math.hypot(a, b, c);
const yukseklik = (a, b, k) => { for (let h = 1; h <= 100; h++) if (Math.abs(kosegen(a, b, h) - k) < 1e-9) return h; return NaN; };
S["mat-10-prizma-kosegen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(kosegen(s.a, s.b, s.c));
  if (kk === 2) return yukseklik(3 * s.t, 4 * s.t, s.k);
  if (kk === 3) { const kenar = (s.a * Math.sqrt(3)) / Math.sqrt(3); return yuv(kenar ** 3); }
  if (kk === 4) { const h = yukseklik(s.a, s.a, s.k); return 2 * s.a * s.a + 4 * s.a * h; }
  return s.a * s.b * yukseklik(s.a, s.b, s.k);
};
const derece = Math.PI / 180;
S["mat-10-egim-aci"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const B = [s.x1 + s.dx, s.y1 + s.dy]; return (B[1] - s.y1) / (B[0] - s.x1); } // kesirli cevap: yuvarlamadan
  if (kk === 2) { const m = Math.tan(135 * derece); return yuv(s.q - m * s.p); }
  if (kk === 3) { const m = Math.tan(45 * derece); return yuv(s.p - s.q / m); }
  if (kk === 4) { // y = m1 (x − a), y = m2 (x − b) kesişimi
    const m1 = Math.tan(45 * derece), m2 = Math.tan(135 * derece), b = s.a + s.w, xc = (m1 * s.a - m2 * b) / (m1 - m2), yc = m1 * (xc - s.a);
    return yuv((Math.abs(b - s.a) * yc) / 2);
  }
  const y = s.a * Math.tan(60 * derece); return yuv(Math.hypot(s.a, y));
};
module.exports = S;
