// Matematik · şifreli kilit, logaritmik eksen ve oyulmuş küp (questions/matematik-10-sifre-log-kup.js) için bağımsız
// çözümler: şifreleri bütün çark konumlarını tek tek gezip koşula uyanları sayarak; eksendeki sayıları ve konumları
// Math.log ile; küplerde her birim küpü bir kümeye koyup hacmi sayarak, yüzey alanını komşusu boş olan yüzleri sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// n çarkın her birinde degerler dizisi; kosul(dizi) doğru olanları say
const sifreSay = (n, degerler, kosul) => {
  let say = 0;
  const d = [];
  const gez = (i) => { if (i === n) { if (kosul(d)) say++; return; } for (const x of degerler) { d[i] = x; gez(i + 1); } };
  gez(0);
  return say;
};
const aralik = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
S["mat-10-sifre-kilit"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return sifreSay(s.n, aralik(1, s.m), () => true);
  if (kk === 2) return sifreSay(s.n, aralik(1, s.m), (d) => new Set(d).size === d.length);
  if (kk === 3) return sifreSay(s.n, aralik(0, s.m - 1), (d) => d[0] === 7);
  if (kk === 4) return sifreSay(s.n, aralik(1, s.m), (d) => d[d.length - 1] % 2 === 0);
  // bilinen n farklı rakamın sıralanışları: 1..n'den, her rakamı tam bir kez kullananlar
  return sifreSay(s.n, aralik(1, s.n), (d) => new Set(d).size === s.n);
};
S["mat-11-log-cetvel"] = (s) => {
  const kk = s.kurgu || 1, deger = (b, konum) => Math.exp(konum * Math.log(b));
  if (kk === 1) return Math.round(deger(s.b, s.k));
  if (kk === 2) return Math.round(deger(s.b, s.j) / deger(s.b, s.i));
  if (kk === 3) return yuv((s.u * Math.log(s.N)) / Math.log(10));
  if (kk === 4) { const ka = Math.log(s.A) / Math.log(s.b), kb = Math.log(s.B) / Math.log(s.b); return Math.round(deger(s.b, (ka + kb) / 2)); }
  return Math.round(Math.pow(10, -s.a) / Math.pow(10, -s.c));
};
// birim küp kümesi: hacim ve yüzey alanı
const cisim = (n, dolu) => {
  const K = new Set(), ad = (u, v, w) => u + "," + v + "," + w;
  for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) for (let w = 0; w < n; w++) if (dolu(u, v, w)) K.add(ad(u, v, w));
  let yuzey = 0;
  for (const k of K) {
    const [u, v, w] = k.split(",").map(Number);
    for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) if (!K.has(ad(u + a, v + b, w + c))) yuzey++;
  }
  return { hacim: K.size, yuzey };
};
S["mat-9-kup-oyma"] = (s) => {
  const kk = s.kurgu || 1, n = s.n, c = Math.floor(n / 2);
  if (kk === 1) return cisim(n, (u, v, w) => !(u === n - 1 && v === 0 && w === n - 1)).yuzey;
  if (kk === 2) return cisim(n, (u, v, w) => !(u === 1 && v === 0 && w === n - 1)).yuzey;
  if (kk === 3) return cisim(n, (u, v, w) => !(u === c && w === c)).hacim;
  if (kk === 4) return cisim(n, (u, v, w) => !(u === c && w === c)).yuzey;
  return cisim(n, (u, v, w) => !(u >= n - s.k && v < s.k && w >= n - s.k)).hacim;
};
module.exports = S;
