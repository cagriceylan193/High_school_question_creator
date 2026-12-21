// Matematik · AYT fonksiyonlar ve olasılık (questions/matematik-fonksiyon3.js) için bağımsız çözümler:
// küçük kümelerde bütün eşlemeler tek tek kurulup sayılır; olasılıkta bütün sonuçlar listelenir ya da
// olayların kümeleri sayılarak oranlanır.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 5000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return p / q; } return v; };
// A = {0..m-1}'den B = {0..n-1}'e bütün fonksiyonlar (görüntü dizileri)
const fonksiyonlar = (m, n) => { const out = []; const f = Array(m).fill(0); for (;;) { out.push(f.slice()); let i = 0; while (i < m && ++f[i] === n) f[i++] = 0; if (i === m) return out; } };
const birebir = (f) => new Set(f).size === f.length;

S["mat-ayt-fonksiyon-sayisi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return fonksiyonlar(s.m, s.n).length;
  if (k === 2) return fonksiyonlar(s.m, s.n).filter(birebir).length;
  if (k === 3) return fonksiyonlar(s.m, s.n).filter((f) => new Set(f).size > 1).length;
  if (k === 4) return fonksiyonlar(s.n, s.n).filter((f) => birebir(f) && new Set(f).size === s.n).length;
  return fonksiyonlar(s.m, s.n).filter((f) => f[0] === 0).length;
};
S["mat-ayt-tek-cift"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => (Math.abs(x) === s.a ? s.v : 0); return f(-s.a) + s.w; }
  if (k === 2) { const f = (x) => (x === 0 ? 0 : Math.sign(x) * s.v); return f(-s.a) + f(0) + s.w; }
  if (k === 3) { // tek olması için f(x) + f(−x) = 0 olmalı: x⁴ ve sabit terimin katsayıları sıfır
    for (let m = -20; m <= 20; m++) for (let n = -20; n <= 20; n++) { const f = (x) => (m - s.p) * x ** 4 + s.c * x ** 3 + (n + s.q); if ([1, 2, 3].every((x) => f(x) + f(-x) === 0)) return m + n; } return NaN; }
  if (k === 4) { const f = (x) => (Math.abs(x) === s.a ? s.u : 0), g = (x) => (Math.abs(x) === s.a ? Math.sign(x) * s.v : 0); return f(-s.a) * g(-s.a); }
  for (let kk = -20; kk <= 20; kk++) { const f = (x) => s.b * x ** 4 + (kk - s.p) * x ** 3 + s.c * x * x + 1; if ([1, 2, 3].every((x) => f(x) === f(-x))) return kk; } return NaN;
};
S["mat-ayt-olasilik-kural"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // n eşit olasılıklı sonuç: A'nın a, B'nin b, ortak c elemanı
    const A = new Set(Array.from({ length: s.a }, (_, i) => i)), B = new Set(Array.from({ length: s.b }, (_, i) => i + s.a - s.c));
    return kesir(new Set([...A, ...B]).size / s.n); }
  if (k === 2 || k === 3) { // q·s eşit olasılıklı çift üzerinden sayım
    let ikisi = 0, enAz = 0; for (let i = 0; i < s.q; i++) for (let j = 0; j < s.s; j++) { const a = i < s.p, b = j < s.r; if (a && b) ikisi++; if (a || b) enAz++; }
    return kesir((k === 2 ? ikisi : enAz) / (s.q * s.s)); }
  if (k === 4) { let n = 0; for (let m = 0; m < 2 ** s.n; m++) { let t = 0; for (let i = 0; i < s.n; i++) t += (m >> i) & 1; if (t === s.k) n++; } return kesir(n / 2 ** s.n); }
  return kesir((s.n - s.a) / s.n);
};
module.exports = S;
