// Matematik · kesirler ailesi (questions/matematik-rasyonel.js) için bağımsız çözümler.
// Şablonun kayan noktalı ifadelerini kullanmaz: tam sayı pay/payda çiftleriyle (sadeleştirerek) hesaplar,
// parçadan bütünü bulan sorularda da bütünü 1, 2, 3, … diye deneyerek arar.
"use strict";
const bol = (a, b) => (b ? bol(b, a % b) : Math.abs(a));
const K = (p, q = 1) => { if (q < 0) { p = -p; q = -q; } const g = bol(p, q) || 1; return [p / g, q / g]; };
const top = (x, y) => K(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const cik = (x, y) => K(x[0] * y[1] - y[0] * x[1], x[1] * y[1]);
const carp = (x, y) => K(x[0] * y[0], x[1] * y[1]);
const bolK = (x, y) => K(x[0] * y[1], x[1] * y[0]);
const deger = (x) => x[0] / x[1];
// Bütünün kesri: bütün T için f(T) === hedef olan en küçük pozitif tam T
const ara = (f, hedef, ust = 100000) => { for (let T = 1; T <= ust; T++) if (f(T) === hedef) return T; return NaN; };

const S = {};
S["mat-tyt-kesir-islem-dogrudan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return deger(top(K(s.a, s.b), K(s.c, s.d)));
  if (k === 2) return deger(cik(K(s.a, s.b), K(s.c, s.d)));
  if (k === 3) return deger(carp(K(s.k), K(s.a, s.b)));
  if (k === 4) return deger(bolK(K(s.a, s.b), K(s.n)));
  return deger(cik(cik(K(1), K(s.a, s.b)), K(s.c, s.d)));
};
S["mat-tyt-kesir-parcadan-butun"] = (s) => {
  const k = s.kurgu || 1;
  // kalan (b−a)/b kısım N → bütün; T'nin a/b'si tam sayı olmalı
  const kalan = (T) => (T * s.a) % s.b === 0 ? T - (T * s.a) / s.b : -1;
  if (k === 1 || k === 2 || k === 3) return ara(kalan, s.N);
  if (k === 4) return ara((T) => ((T * s.a * s.c) % (s.b * s.d) === 0 ? (T * s.a * s.c) / (s.b * s.d) : -1), s.N);
  return ara((T) => ((T * s.a) % s.b === 0 ? (T * s.a) / s.b : -1), s.S);
};
S["mat-tyt-kesir-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // önce kitap (bütünün a/b'si), sonra yemek (kalanın c/d'si); kalan R
    return ara((T) => {
      if ((T * s.a) % s.b) return -1;
      const r1 = T - (T * s.a) / s.b;
      if ((r1 * s.c) % s.d) return -1;
      return r1 - (r1 * s.c) / s.d;
    }, s.R);
  }
  if (k === 2) return deger(cik(K(1), carp(K(s.t), top(K(1, s.p), K(1, s.q)))));
  if (k === 3) { let h = K(s.H); for (let i = 0; i < 2; i++) h = carp(h, K(s.a, s.b)); return deger(h); }
  if (k === 4) return deger(bolK(top(K(s.a, s.b), K(s.c, s.d)), K(2)));
  return deger(top(K(s.m), bolK(K(1), top(K(1), K(1, s.n)))));
};
// Sıralama: ortak paydaya (b·d·f) genişletip yalnız payları (tam sayı) karşılaştırır
S["mat-tyt-kesir-siralama"] = { order: (s) => ({ x: s.a * s.d * s.f, y: s.c * s.b * s.f, z: s.e * s.b * s.d }) };
// Ondalık ↔ kesir: devirli sayıyı x = 0,aaa… ; 10x − x = a gibi "kaydırıp çıkarma" yöntemiyle, tam sayılarla
S["mat-tyt-ondalik-kesir"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return deger(K(10 * s.a + s.b - s.a, 90));     // 100x − 10x = (ab,bbb…) − (a,bbb…)
  if (k === 2) return deger(K(10 * s.a + s.b, 99));           // 100x − x = ab
  if (k === 3) { const ond = s.m >= 100 ? 1000 : 100; return deger(K(s.m, ond)); }
  if (k === 4) return deger(bolK(K(s.p, 10), K(s.q, 100)));
  return deger(top(K(s.a, 9), K(s.b, 9)));
};
module.exports = S;
