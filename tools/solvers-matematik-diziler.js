// Matematik · Diziler (questions/matematik-diziler.js) için bağımsız çözümler:
// dizinin terimlerini tek tek üretir, toplamları döngüyle toplar, aranan terimi sayarak bulur.
"use strict";
const S = {};
const ar = (a1, d, n) => { let t = a1; for (let i = 1; i < n; i++) t += d; return t; };
const arTop = (a1, d, n) => { let s = 0, t = a1; for (let i = 0; i < n; i++) { s += t; t += d; } return s; };
const geo = (a1, r, n) => { let t = a1; for (let i = 1; i < n; i++) t *= r; return t; };
const geoTop = (a1, r, n) => { let s = 0, t = a1; for (let i = 0; i < n; i++) { s += t; t *= r; } return s; };
const sira = (f, V) => { for (let n = 1; n < 10000; n++) if (Math.abs(f(n) - V) < 1e-9) return n; return NaN; };
const sum = (a, b, f) => { let s = 0; for (let k = a; k <= b; k++) s += f(k); return s; };
const kesir = (v) => { for (let q = 1; q <= 5000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return p / q; } return v; };
S["mat-ayt-aritmetik-terim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 3) return ar(s.a1, s.d, s.n);
  if (k === 2) { const d = (s.A5 - s.A2) / 3, a1 = s.A2 - d; return ar(a1, d, 10); }
  if (k === 4) { let w = s.a1; for (let g = 0; g < s.n; g++) w -= s.d; return w; }
  return sira((n) => ar(s.a1, s.d, n), s.V);
};
S["mat-ayt-aritmetik-toplam"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 4) return arTop(s.a1, s.d, s.n);
  if (k === 2) return sum(1, s.n, (i) => i);
  if (k === 3) { let t = 0; for (let i = 1; i <= s.L; i += 2) t += i; return t; }
  let t = 0; for (let i = 2; i <= s.L; i += 2) t += i; return t;
};
S["mat-ayt-geometrik-terim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return geo(s.a1, s.r, s.n);
  if (k === 2) { const r = Math.sqrt(s.A4 / s.A2); return s.A4 * r * r; }
  if (k === 3) { let h = s.h; for (let i = 0; i < s.n; i++) h /= 2; return h; }
  if (k === 4) return sira((n) => geo(s.a1, s.r, n), s.V);
  for (let r = 1; r <= 20; r++) if (s.a1 * r * r * r === s.A4) return r; return NaN;
};
S["mat-ayt-geometrik-toplam"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return geoTop(s.a1, s.r, s.n);
  if (k === 2) { let t = 0; for (let p = 1; p <= s.P; p *= 2) t += p; return t; }
  if (k === 3) return geoTop(1, s.r, s.n);
  if (k === 4) return geoTop(s.a1, 2, s.n);
  for (let m = 1; m <= 1000; m++) if (m * m === s.a * s.b) return m; return NaN;
};
S["mat-ayt-dizi-genel-terim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.p * s.k + s.q;
  if (k === 2) return s.k * s.k + s.c;
  if (k === 3) return kesir((s.p * s.k + s.q) / (s.k + 1));
  if (k === 4) { const a = (n) => 2 ** n - s.c; return a(s.k) + a(s.k + 1); }
  return sira((n) => s.p * n + s.q, s.V);
};
S["mat-ayt-dizi-ozellik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // a, a+d, a+2d toplamı S3 olan d'yi dene
    for (let d = -100; d <= 100; d++) if (3 * s.a + 3 * d === s.S3) return s.a + 2 * d; return NaN; }
  if (k === 2) { // a3 + a7 = T2 olan herhangi bir dizi: a1 = 1 seç, d'yi bul
    const d = (s.T2 - 2) / 8; return ar(1, d, 5); }
  if (k === 3) { const d = 1, a1 = (s.T2 - 8 * d) / 2; return arTop(a1, d, 9); }
  if (k === 4) { const d = 2, a1 = (2 * s.h - 12 * d) / 2; return ar(a1, d, 6) + ar(a1, d, 8); }
  // a2·a8 = P olan bir geometrik dizi: r = 2 seç
  const r = 2, a1 = Math.sqrt(s.P / r ** 8); return Math.round(geo(a1, r, 5) * 1e9) / 1e9;
};
S["mat-ayt-toplam-sembolu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return sum(1, s.n, (i) => s.p * i + s.q);
  if (k === 2) return sum(1, s.n, () => s.c);
  if (k === 3) return sum(1, s.n, (i) => i * i);
  if (k === 4) return sum(s.m, s.n, (i) => i);
  return sum(1, s.n, (i) => 2 ** i);
};
S["mat-ayt-dizi-problem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let g = 0, top = 0, bugun = s.a; while (top < s.Tt) { top += bugun; bugun += s.d; g++; } return g; }
  if (k === 2) return ar(s.a1, s.d, s.n);
  if (k === 3) { let t = s.t; for (let i = 0; i < s.n; i++) t *= 2; return t; }
  if (k === 4) return arTop(s.a, s.d, s.n);
  const a = [0, s.p, s.q]; for (let i = 3; i <= 6; i++) a[i] = a[i - 1] + a[i - 2]; return a[6];
};
module.exports = S;
