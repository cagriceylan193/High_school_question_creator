// Matematik · basamaklı tarife, torbadan çekme, vektörler (questions/matematik-10-basamak-torba-vektor.js) için bağımsız
// çözümler: ücreti dakika dakika ilerleyip her yeni başlayan saatte ekleyerek; olasılıkları torbadaki topları tek tek
// numaralandırıp bütün çekilişleri sayarak (kesir olarak); vektörlerde birim adımlarla yürüyüp uzunluğu Math.hypot ile.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e9) / 1e9;
// dakika cinsinden süre için ücret: ilk saat a, her başlayan ek saat b
const ucret = (a, b, dk) => { let u = 0; for (let t = 0; t < dk; t++) { if (t === 0) u += a; else if (t % 60 === 0) u += b; } return u; };
S["mat-10-basamak-grafik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ucret(s.a, s.b, s.n * 60 + 30);
  if (kk === 2) { let h = 0; while (ucret(s.a, s.b, (h + 1) * 60) <= s.B) h++; return h; }
  if (kk === 3) return ucret(s.a, s.b, s.n1 * 60 + 30) - ucret(s.a, s.b, s.n2 * 60 + 15);
  if (kk === 4) { for (let e = 1; e <= 200; e++) if (s.a + 2 * e === s.c) return e; return NaN; }
  for (let h = 1; h <= 50; h++) if (s.D < ucret(s.a, s.b, h * 60)) return h;
  return NaN;
};
const toplar = (s) => [...Array(s.r).fill("T"), ...Array(s.m).fill("M"), ...Array(s.g).fill("P")];
S["mat-10-torba-olasilik"] = (s) => {
  const kk = s.kurgu || 1, t = toplar(s), n = t.length;
  if (kk === 1) return yuv(t.filter((c) => c === "T").length / n);
  if (kk === 2) { let iyi = 0, hep = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (i === j) continue; hep++; if (t[i] === "T" && t[j] === "T") iyi++; } return yuv(iyi / hep); }
  if (kk === 3) { let iyi = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (t[i] === "T" && t[j] === "M") iyi++; return yuv(iyi / (n * n)); }
  if (kk === 4) { for (let e = 0; e <= 50; e++) if (2 * (s.r + e) === n + e) return e; return NaN; }
  // en kötü sıra: turuncu olmayanların hepsi önce
  const sira = [...t.filter((c) => c !== "T"), ...t.filter((c) => c === "T")];
  return sira.indexOf("T") + 1;
};
const yuru = (adimlar) => { let x = 0, y = 0; for (const [dx, dy] of adimlar) { x += dx; y += dy; } return [x, y]; };
S["mat-11-vektor"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(Math.hypot(s.bx - s.ax, s.by - s.ay));
  if (kk === 2) return yuv(Math.hypot(...yuru([[s.a, s.b], [s.c, s.e]])));
  if (kk === 3) { const [m, n] = yuru([[s.a, s.b], [s.a, s.b], [s.c, s.e]]); return m + n; }
  if (kk === 4) { const [m, n] = yuru([[s.dx, s.dy], [s.bx - s.ax, s.by - s.ay]]); return m + n; }
  return yuv(Math.hypot(...yuru([[s.a, 0], [0, s.b], [-s.c, 0]])));
};
module.exports = S;
