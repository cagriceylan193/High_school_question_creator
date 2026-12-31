// Matematik · 9. sınıf orta olasılık (questions/matematik-9-olasilik-orta-uc.js) için bağımsız çözümler:
// iki zarın 36 sonucunu, tablodaki kişileri ve çok aşamalı deneylerin bütün sonuçlarını tek tek listeleyip sayar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e12) / 1e12;
const ZAR = []; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) ZAR.push([a, b]);
const p = (L, f) => r(L.filter(f).length / L.length);
const carp = (dizi) => dizi.reduce((acc, D) => acc.flatMap((x) => D.map((y) => x.concat([y]))), [[]]);
S["mat-9-iki-zar-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return p(ZAR, ([a, b]) => a + b === s.s);
  if (k === 2) return p(ZAR, ([a, b]) => Math.abs(a - b) === s.d);
  if (k === 3) return p(ZAR, ([a, b]) => a + b >= s.s);
  if (k === 4) return p(ZAR, ([a, b]) => Math.max(a, b) >= s.k);
  return p(ZAR, ([a, b]) => a > s.k && b > s.k);
};
S["mat-9-siklik-tablo-orta"] = (s) => {
  const k = s.kurgu || 1, kisiler = (F) => F.flatMap((n, i) => Array(n).fill(i));
  if (k === 1) return p(kisiler([s.f1, s.f2, s.f3, s.f4]), (g) => g >= 2);
  if (k === 2) return p(kisiler([s.f1, s.f2, s.f3, s.f4]), (g) => g === 0 || g === 2);
  if (k === 3) return p(kisiler([s.f1, s.f2, s.f3, s.f4]), (g) => g !== 1);
  if (k === 4) { const yaz = s.N - s.f1 - s.f3 - s.f4; return p(kisiler([s.f1, yaz, s.f3, s.f4]), (g) => g === 1); }
  return p(kisiler([s.f1, s.f2, s.f3, s.f4, s.f5]), (g) => g >= 3);
};
S["mat-9-en-az-bir-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return p(carp(Array(s.n).fill(["T", "Y"])), (L) => L.includes("T"));
  if (k === 2) return p(ZAR, ([a, b]) => a > s.k || b > s.k);
  if (k === 3) { const T = Array(s.r).fill("K").concat(Array(s.m).fill("M")); return p(carp([T, T]), (L) => L.includes("K")); }
  if (k === 4) { const D = Array.from({ length: s.s }, (_, i) => (i < s.r ? "K" : "-")); return p(carp([D, D]), (L) => L.includes("K")); }
  const sec = Array.from({ length: s.c }, (_, i) => (i === 0 ? "D" : "Y")); return p(carp(Array(s.n).fill(sec)), (L) => L.includes("Y"));
};
module.exports = S;
