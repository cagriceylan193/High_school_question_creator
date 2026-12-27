// Matematik · 10. sınıf yönlü açı, bağımsız olaylar ve kenarlardan üçgen türü
// (questions/matematik-10-yonlu-bagimsiz-ucgentur.js) için bağımsız çözümler: noktaları Math.cos/sin ile kurar, kirişi
// koordinatlardan ölçer; olasılıkları 100 × 100 (ya da 10 × 10 × 10) eşit olası durumu tek tek sayarak bulur; üçgen
// türünü her tam sayı kenar için en büyük açının kosinüsünü hesaplayarak belirler.
"use strict";
const S = {};
const RD = Math.PI / 180, yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-10-yonlu-aci"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(s.R * Math.cos(60 * RD));
  if (kk === 2) return yuv(s.R * Math.sin(150 * RD));
  if (kk === 3) { const t = -s.a * RD; for (let d = 1; d < 360; d++) if (Math.abs(Math.cos(d * RD) - Math.cos(t)) < 1e-9 && Math.abs(Math.sin(d * RD) - Math.sin(t)) < 1e-9) return d; return NaN; }
  if (kk === 4) return yuv(Math.hypot(s.R - s.R * Math.cos(60 * RD), s.R * Math.sin(60 * RD)));
  const cs = -s.a / s.c, sn = Math.sqrt(1 - cs * cs); return yuv(s.c * sn - s.c * cs);
};
S["mat-10-bagimsiz-yuzde"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { let n = 0; for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) for (let c = 0; c < 10; c++) if (a * 10 < s.p && b * 10 < s.p && c * 10 < s.p) n++; return n; }
  if (kk === 4) { let A = 0, AB = 0; for (let i = 0; i < 100; i++) { if (i < s.p) A++; if (i < s.r) AB++; } return yuv((100 * AB) / A); }
  let n = 0;
  for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
    const A = i < s.p, B = j < s.q;
    if ((kk === 1 && A && B) || (kk === 2 && (A || B)) || (kk === 3 && (A || B))) n++;
  }
  return yuv(n / 100);
};
S["mat-10-ucgen-tur"] = (s) => {
  const kk = s.kurgu || 1, a = s.a, b = s.b;
  const cosC = (c) => (a * a + b * b - c * c) / (2 * a * b);
  const adaylar = []; for (let c = b; c < a + b; c++) adaylar.push(c);
  if (kk === 1) return adaylar.filter((c) => cosC(c) < -1e-12).length;
  if (kk === 2) return adaylar.filter((c) => cosC(c) > 1e-12).length;
  if (kk === 3) { for (let c = 1; c < a + b; c++) if (Math.abs(cosC(c)) < 1e-12) return c; return NaN; }
  if (kk === 4) return adaylar.find((c) => cosC(c) < -1e-12);
  return adaylar.filter((c) => cosC(c) > 1e-12).pop();
};
module.exports = S;
