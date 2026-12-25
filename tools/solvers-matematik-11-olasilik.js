// Matematik · 11. sınıf olasılık (questions/matematik-11-olasilik.js) için bağımsız çözümler:
// tablodaki kişileri tek tek listeleyip sayarak, bağımsız olaylarda 10 × 10 eşit olasılıklı durum ızgarasını sayarak,
// ağaç şemasında olası tüm durumları (yüzdelik ızgarada) sayarak.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 200000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-10) return p / q; } return v; };
S["mat-11-kosullu-tablo"] = (s) => {
  const k = s.kurgu || 1, kisi = [];
  const ekle = (n, sat, sut) => { for (let i = 0; i < n; i++) kisi.push({ sat, sut }); };
  ekle(s.a, 1, 1); ekle(s.b, 1, 2); ekle(s.c, 2, 1); ekle(s.d, 2, 2);
  const oran = (kosul, olay) => { const u = kisi.filter(kosul); return u.filter(olay).length / u.length; };
  if (k === 1) return kesir(oran((p) => p.sat === 1, (p) => p.sut === 1));
  if (k === 2) return kesir(oran((p) => p.sut === 1, (p) => p.sat === 2));
  if (k === 3) return kesir(oran(() => true, (p) => p.sat === 2 && p.sut === 2));
  if (k === 4) return kesir(oran((p) => p.sat === 1, (p) => p.sut === 2));
  return kesir(oran((p) => p.sut === 1, (p) => p.sat === 1) - oran((p) => p.sut === 2, (p) => p.sat === 1));
};
S["mat-11-bagimsiz-olay"] = (s) => {
  const k = s.kurgu || 1; let ab = 0, aub = 0, hic = 0, b = 0;
  for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const A = i < s.p, B = j < s.q; if (A && B) ab++; if (A || B) aub++; if (!A && !B) hic++; if (B) b++; }
  if (k === 1) return kesir(ab / 100);
  if (k === 2) { let n = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) if (i < s.p && !(j < s.q)) n++; return kesir(n / 100); }
  if (k === 4) return kesir(aub / 100);
  if (k === 3) return kesir(hic / 100);
  return kesir(ab / b);
};
S["mat-11-ters-kosullu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 3) { let yg = 0, g = 0; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) { const y = i < s.p, gec = y ? j < s.q1 : j < s.q2; if (gec) { g++; if (y) yg++; } } return kesir(yg / g); }
  if (k === 4) { // ortak payda: n1 · n2 bilye "kopyası" ile iki kutuyu eşit ağırlıkla say
    let k1 = 0, kt = 0; for (let i = 0; i < s.r1 + s.b1; i++) for (let c = 0; c < s.r2 + s.b2; c++) if (i < s.r1) { k1++; kt++; }
    for (let i = 0; i < s.r2 + s.b2; i++) for (let c = 0; c < s.r1 + s.b1; c++) if (i < s.r2) kt++;
    return kesir(k1 / kt); }
  // 100 × 100 ızgara: satır makine/hastalık, sütun sonuç
  let pay = 0, payda = 0;
  for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) {
    const ilk = i < s.p, olay = ilk ? j < s.h1 : j < s.h2;
    if (k === 1 || k === 5) { if (olay) { payda++; if (ilk) pay++; } }
    else if (!olay) { payda++; if (!ilk) pay++; }
  }
  return kesir(pay / payda);
};
module.exports = S;
