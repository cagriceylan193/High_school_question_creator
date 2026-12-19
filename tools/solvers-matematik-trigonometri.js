// Matematik · Trigonometri (questions/matematik-trigonometri.js) için bağımsız çözümler:
// açıları Math.sin/cos/tan ile radyana çevirerek, üçgenleri koordinat düzlemine çizip ölçerek hesaplar.
"use strict";
const S = {};
const R = Math.PI / 180;
const kesir = (v) => { for (let q = 1; q <= 5000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return p / q; } return v; };
const yuvarla = (v) => Math.round(v * 1e9) / 1e9;
// Dik üçgeni koordinatla kur: C(0,0), B(q,0) A'ya komşu kenar boyunca, A(0,p)... A açısını ölç
const dikAci = (p, q) => Math.atan2(p, q); // karşısı p, komşusu q olan dar açı
// İki kenar ve aradaki açıdan üçüncü kenarı koordinatla bul
const ucuncu = (a, b, derece) => Math.hypot(a - b * Math.cos(derece * R), b * Math.sin(derece * R));
S["mat-ayt-trig-dik-ucgen"] = (s) => {
  const k = s.kurgu || 1, A = dikAci(s.p, s.q);
  if (k === 1) return kesir(Math.sin(A));
  if (k === 2) return kesir(Math.cos(A));
  if (k === 3 || k === 4) return kesir(Math.tan(A));
  return kesir(Math.sin(A) + Math.cos(A));
};
S["mat-ayt-trig-ozel-acilar"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kesir(s.a * Math.sin(30 * R) + s.b * Math.cos(60 * R) + s.c * Math.tan(45 * R));
  if (k === 2) return kesir(s.a * Math.sin(45 * R) ** 2 + s.b * Math.cos(30 * R) ** 2);
  if (k === 3) return yuvarla((s.a * Math.sin(s.u * R)) / Math.cos((90 - s.u) * R));
  if (k === 4) return yuvarla(s.a * Math.sin(s.u * R) ** 2 + s.a * Math.cos(s.u * R) ** 2 + s.b);
  return kesir(s.a * Math.cos(120 * R) + s.b * Math.sin(150 * R));
};
S["mat-ayt-trig-ozdeslik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const x = Math.asin(s.p / s.h); return kesir(Math.cos(x)); }
  if (k === 2) { const x = Math.acos(s.q / s.h); return kesir(Math.tan(x)); }
  if (k === 3) { // sin x cos x = m/n olan bir x bul (sin 2x = 2m/n), sonra hesapla
    const x = Math.asin((2 * s.m) / s.n) / 2; return kesir((Math.sin(x) + Math.cos(x)) ** 2); }
  if (k === 4) { const x = Math.acos(s.q / s.h); return kesir(Math.sin(x) ** 2); }
  return yuvarla(s.a * Math.tan(s.u * R) * (1 / Math.tan(s.u * R)) + s.b);
};
S["mat-ayt-ucgen-alan-sin"] = (s) => {
  const k = s.kurgu || 1;
  // Üçgeni çiz: A(0,0), B(a,0), C(b cos A, b sin A); alanı koordinatlardan bul
  const alan = (a, b, d) => Math.abs(a * b * Math.sin(d * R)) / 2;
  if (k === 1) return yuvarla(alan(s.a, s.b, 30));
  if (k === 2) return yuvarla(alan(s.a, s.b, 150));
  if (k === 3) { for (let c = 1; c <= 200; c++) if (Math.abs(alan(c, s.b, 30) - s.S) < 1e-9) return c; return NaN; }
  if (k === 4) return yuvarla(2 * alan(s.a, s.b, 30));
  return yuvarla(alan(s.a, s.b, 90));
};
S["mat-ayt-kosinus-teoremi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuvarla(ucuncu(s.A, s.B, 60));
  if (k === 2) return yuvarla(ucuncu(s.A, s.B, 120));
  if (k === 3) { // C noktasını (0,0), B'yi (a,0) koy; A'yı |CA| = b ve |AB| = c olacak biçimde bul; açıyı ölç
    const ax = (s.a * s.a + s.b * s.b - s.c * s.c) / (2 * s.a), ay = Math.sqrt(s.b * s.b - ax * ax); return kesir(Math.cos(Math.atan2(ay, ax))); }
  if (k === 4) return yuvarla(ucuncu(s.A, s.B, 60));
  return yuvarla(ucuncu(s.a, s.b, 120));
};
S["mat-ayt-sinus-teoremi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuvarla(s.a / Math.sin(30 * R) / 2);
  if (k === 2) return yuvarla((s.a / Math.sin(30 * R)) * Math.sin(90 * R));
  if (k === 3) return yuvarla(2 * s.R * Math.sin(30 * R));
  if (k === 4) return s.h / 2; // hipotenüsün orta noktası köşelere eşit uzaklıkta
  return yuvarla(s.a / Math.sin(150 * R) / 2);
};
S["mat-ayt-aci-olcu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuvarla(((s.k * Math.PI) / s.m) / R);
  if (k === 2) { let a = s.A; while (a >= 360) a -= 360; return a; }
  if (k === 3) { let a = -s.e; while (a < 0) a += 360; return a; }
  if (k === 4) { const akrep = (s.h % 12) * 30 + s.mm * 0.5, yelkovan = s.mm * 6; let d = Math.abs(akrep - yelkovan); if (d > 180) d = 360 - d; return d; }
  let a = s.A, tur = 0; while (a >= 360) { a -= 360; tur++; } return tur;
};
module.exports = S;
