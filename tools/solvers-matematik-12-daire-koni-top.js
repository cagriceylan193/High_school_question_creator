// Matematik · 12. sınıf çeyrek daire, koni ve sıçrayan top (questions/matematik-12-daire-koni-top.js) için bağımsız
// çözümler: alanları kareyi ince ızgaraya bölüp dairelerin içinde kalan hücreleri sayarak (π'li terimler π = 3 ile
// yeniden ölçeklenir: bir dairenin alanı, sayılan oranın π'ye bölünüp 3 ile çarpılmasıyla bulunur); hacimleri
// koniyi ince dilimlere ayırıp toplayarak; topun yolunu her düşüş ve çıkışı tek tek ekleyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// π = 3 dünyasında bir daire parçasının alanı: gerçek alan · 3 / π
const pi3 = (alan) => (alan * 3) / Math.PI;
// [0, a]² karesinde, verilen dairelerin (merkez, yarıçap) içinde olan noktaların alanı (orta nokta kuralı)
const icAlan = (a, kosul, N = 1200) => {
  let say = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (kosul(((i + 0.5) * a) / N, ((j + 0.5) * a) / N)) say++;
  return (say * a * a) / (N * N);
};
const icinde = (x, y, cx, cy, r) => (x - cx) ** 2 + (y - cy) ** 2 < r * r;
// birim kare için sayımlar bir kez yapılır; alanlar kenarın karesiyle ölçeklenir
const BIRIM = {};
const birim = (ad, kosul) => (ad in BIRIM ? BIRIM[ad] : (BIRIM[ad] = icAlan(1, kosul)));
S["mat-12-ceyrek-daire"] = (s) => {
  const kk = s.kurgu || 1;
  const ceyrek1 = () => birim("ceyrek", (x, y) => icinde(x, y, 0, 0, 1)); // yarıçapı 1 çeyrek daire
  if (kk === 1) return Math.round(s.a * s.a - pi3(ceyrek1() * s.a * s.a));
  if (kk === 2) { let yay = 0; const N = 2000; for (let i = 0; i < N; i++) { const t1 = ((i / N) * Math.PI) / 2, t2 = (((i + 1) / N) * Math.PI) / 2; yay += Math.hypot(s.r * (Math.cos(t2) - Math.cos(t1)), s.r * (Math.sin(t2) - Math.sin(t1))); } return Math.round(2 * s.r + pi3(yay)); }
  if (kk === 3) return Math.round(2 * pi3(ceyrek1() * s.a * s.a) - s.a * s.a); // iki çeyrek daire kareyi örter, ortak kısım iki kez sayılır
  if (kk === 4) { const a = 2 * s.r, koseler = birim("koseler", (x, y) => icinde(x, y, 0, 0, 0.5) || icinde(x, y, 1, 0, 0.5) || icinde(x, y, 0, 1, 0.5) || icinde(x, y, 1, 1, 0.5)) * a * a; return Math.round(a * a - pi3(koseler)); }
  for (let r = 1; r <= 40; r++) if (Math.abs(pi3(ceyrek1() * r * r) - s.A) < 0.02 * s.A) return r;
  return NaN;
};
// koni hacmi: yüksekliği dilimleyerek, π = 3 ile
const koniHacim = (r, h, N = 4000) => { let v = 0; for (let i = 0; i < N; i++) { const z = ((i + 0.5) * h) / N, rr = r * (1 - z / h); v += 3 * rr * rr * (h / N); } return v; };
S["mat-12-koni-su"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return Math.round(koniHacim(s.r, s.h));
  if (kk === 2) { const kap = 3 * (s.m * s.r) ** 2 * (s.t * s.k), bardak = koniHacim(s.r, s.k); let n = 0, dolu = 0; while (dolu < kap * (1 - 1e-4)) { dolu += bardak; n++; } return n; }
  if (kk === 3) { // ters koni: tepe aşağıda; su yüksekliği h/2. Yarıçap h'ye oranla büyür; hacmi V ile ölçekle
    const h = 1, R = 1, tam = koniHacim(R, h), su = koniHacim(R / 2, h / 2); return Math.round((s.V * su) / tam);
  }
  if (kk === 4) { const h = Math.sqrt(s.l * s.l - s.r * s.r); return Math.round(koniHacim(s.r, h)); }
  return Math.round(3 * s.r * s.r * s.h - koniHacim(s.r, s.h));
};
// topun yolu: düşüş ve çıkışları tek tek izler
const yol = (h, oran, temas) => { let t = h, y = h, n = 1; while (n < temas) { y *= oran; t += 2 * y; n++; } return t; };
S["mat-12-sicrayan-top"] = (s) => {
  const kk = s.kurgu || 1, r = s.p / s.q;
  if (kk === 1) { let y = s.h; for (let i = 0; i < s.n; i++) y *= r; return yuv(y); }
  if (kk === 2) return yuv(yol(s.h, r, 4000));
  if (kk === 3) { let y = s.h, n = 0; do { y /= 2; n++; } while (y >= s.c - 1e-12); return n; }
  if (kk === 4) return yuv(yol(s.h, r, 3));
  // 2. ve 4. yükseklikten oranı bul, başlangıca geri git
  const rr = Math.sqrt(s.z / s.y); return yuv(s.y / (rr * rr));
};
module.exports = S;
