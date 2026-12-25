// Matematik · 9. sınıf veri ve olasılık (questions/matematik-9-veri.js) için bağımsız çözümler:
// histogramı tek tek öğrenci puanlarına açarak (her öğrenciye sınıf orta değeri), veriyi listeleyip sapmaları toplayarak,
// olası tüm çekilişleri (sıralı ikililer) sayarak.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 100000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-12) return p / q; } return v; };
const ss = (d) => { const m = d.reduce((t, v) => t + v, 0) / d.length; return Math.sqrt(d.reduce((t, v) => t + (v - m) ** 2, 0) / (d.length - 1)); };
const yuv = (v) => Math.round(v * 1e9) / 1e9;
S["mat-9-histogram"] = (s) => {
  const k = s.kurgu || 1, fr = [s.f1, s.f2, s.f3, s.f4, s.f5], puan = [];
  fr.forEach((q, i) => { for (let j = 0; j < q; j++) puan.push(55 + 10 * i); });
  if (k === 1) return puan.length;
  if (k === 2) return puan.filter((p) => p >= 70).length;
  if (k === 3) return yuv((100 * puan.filter((p) => p >= 80).length) / puan.length);
  if (k === 4) return yuv(puan.reduce((t, v) => t + v, 0) / puan.length);
  return puan.filter((p) => p === 75).length;
};
S["mat-9-standart-sapma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(ss([s.m + s.a, s.m - s.a, s.m, s.m + s.a, s.m - s.a]));
  if (k === 2) return yuv(ss([s.m - s.a, s.m + s.a, s.m - s.a, s.m, s.m + s.a]) ** 2);
  // ölçeklemeyi örnek bir veriyle dene: standart sapması s olan veri: −s, −s, 0, s, s (+ 50)
  const ornek = [50 - s.s, 50 - s.s, 50, 50 + s.s, 50 + s.s];
  if (k === 3) return yuv(ss(ornek.map((v) => v + s.c)));
  if (k === 4) return yuv(ss(ornek.map((v) => v * s.k)));
  return yuv(ss([s.m + s.b, s.m - s.b, s.m]));
};
S["mat-9-agac-olasilik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 5) { // 100 eşit olasılıklı gün-durum: 10 hava × 10 servis
    let u = 0; for (let h = 0; h < 10; h++) for (let g = 0; g < 10; g++) { const yag = h < s.p; if ((yag && g < s.q1) || (!yag && g < s.q2)) u++; } return kesir(u / 100); }
  const top = [...Array(s.r).fill("K"), ...Array(s.b).fill("M")];
  let u = 0, t = 0;
  for (let i = 0; i < top.length; i++) for (let j = 0; j < top.length; j++) {
    if (k !== 3 && i === j) continue;
    t++;
    const a = top[i], b = top[j];
    if (k === 1 && a === "K" && b === "K") u++;
    if (k === 2 && a !== b) u++;
    if (k === 3 && a === "M" && b === "M") u++;
    if (k === 4 && (a === "K" || b === "K")) u++;
  }
  return kesir(u / t);
};
module.exports = S;
