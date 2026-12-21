// Matematik · 10. sınıf dik üçgende trigonometrik oranlar (questions/matematik-10-trig-dik.js) için bağımsız çözümler:
// üçgeni A = (0, 0), B = (a, 0), C = (a, b) koordinatlarıyla kurup α açısını Math.atan2 ile bulur ve oranları
// Math.sin / Math.cos / Math.tan ile hesaplar. Kesirli cevaplar, en yakın küçük paydalı kesre çevrilerek tam verilir.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 2000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return p / q; } return v; };
S["mat-10-trig-dik"] = (s) => {
  const kk = s.kurgu || 1, al = Math.atan2(s.b, s.a);
  if (kk === 1) return kesir(Math.tan(al));
  if (kk === 2) return kesir(Math.sin(al));
  if (kk === 3) return kesir(Math.cos(al));
  if (kk === 4) return kesir(Math.sin(al) + Math.cos(al));
  return Math.round(s.a * s.t * Math.tan(al) * 1e6) / 1e6;
};
module.exports = S;
