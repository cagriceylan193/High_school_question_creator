// Matematik · yuvarlama, kuyrukta olasılık, simetrik integral (questions/matematik-9-yuvarlama-kuyruk-simetri.js) için
// bağımsız çözümler: sayıları basamak kuralıyla tek tek yuvarlayıp aday sayıları tarayarak; kuyruğun tüm sıralamalarını
// listeleyip uygun olanları sayarak; integrali ince dikdörtgenlerle toplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
const yuvarla = (n, b) => { const k = n % b; return k * 2 >= b ? n - k + b : n - k; };
S["mat-9-yuvarlama-tahmin"] = (s) => {
  const kk = s.kurgu || 1, q = [s.q1, s.q2, s.q3, s.q4];
  if (kk === 1) return q.reduce((t, v) => t + yuvarla(v, 10), 0);
  if (kk === 2) { let en = null; for (let n = 0; n < 2000; n++) if (yuvarla(n, 10) === s.R) en = n; return en; }
  if (kk === 3) { for (let n = 0; n < 20000; n++) if (yuvarla(n, 100) === s.R) return n; return NaN; }
  if (kk === 4) return yuvarla(s.a, 10) * yuvarla(s.b, 10);
  return Math.abs(q.reduce((t, v) => t + v, 0) - q.reduce((t, v) => t + yuvarla(v, 10), 0));
};
// n kişinin tüm sıralamaları (n en çok 12; 12! çok büyük olduğu için A, B, C'nin yerlerini sayarak denk sayım)
const yerler = (n, k, fn) => { let iyi = 0, top = 0; const rec = (sec) => { if (sec.length === k) { top++; if (fn(sec)) iyi++; return; } for (let i = 0; i < n; i++) if (!sec.includes(i)) rec([...sec, i]); }; rec([]); return iyi / top; };
S["mat-11-olasilik-kuyruk"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(1 / yerler(s.n, 2, ([a, b]) => Math.abs(a - b) === 1));
  if (kk === 2) return yuv(1 / yerler(s.n, 2, ([a, b]) => a === 0 && b === s.n - 1));
  if (kk === 3) return yuv(1 / yerler(s.n, 2, ([a, b]) => (a === 0 && b === s.n - 1) || (b === 0 && a === s.n - 1)));
  if (kk === 4) return yuv(1 / yerler(s.n, 3, (p) => Math.max(...p) - Math.min(...p) === 2));
  return yuv(100 * yerler(s.n, 2, ([a, b]) => Math.abs(a - b) !== 1));
};
const integral = (fn, a, b, n = 200000) => { const h = (b - a) / n; let t = 0; for (let i = 0; i < n; i++) t += fn(a + (i + 0.5) * h) * h; return t; };
S["mat-12-integral-simetri"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(integral((x) => x * x * x + s.c, -s.a, s.a));
  if (kk === 2) return yuv(integral((x) => 3 * x * x + s.k * x, -s.a, s.a));
  // kk 3: verilen yarı integrali sağlayan bir çift fonksiyon kur: f(x) = m·3x²/a³ (0..a integrali m)
  if (kk === 3) return yuv(integral((x) => (s.m * 3 * x * x) / Math.pow(s.a, 3), -s.a, s.a));
  // kk 4: örnek tek fonksiyon f(x) = x³ − 2x
  if (kk === 4) return yuv(integral((x) => x * x * x - 2 * x + s.c, -s.a, s.a));
  return yuv(integral((x) => Math.abs(x * x * x), -s.a, s.a));
};
module.exports = S;
