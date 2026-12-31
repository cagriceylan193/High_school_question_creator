// Matematik · 10. sınıf orta sayılar (questions/matematik-10-sayilar-orta-uc.js) için bağımsız çözümler: bölenleri
// 1'den N'ye kadar tek tek dener, kalanları gerçek bir A sayısı kurup bölerek bulur, rakamları tek tek dener,
// EBOB ve EKOK'u Öklid algoritmasıyla hesaplar ve aday ikilileri tarar.
"use strict";
const S = {};
const ebob = (a, b) => (b === 0 ? a : ebob(b, a % b));
const ekok = (a, b) => (a / ebob(a, b)) * b;
const bolenler = (n) => { const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; };
const top = (L) => L.reduce((t, v) => t + v, 0);
S["mat-10-bolen-toplam-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return top(bolenler(2 ** s.a * 3 ** s.b));
  if (k === 2) return bolenler(2 ** s.a * 3 ** s.b * 5 ** s.c).filter((d) => d % 2 === 1).length;
  if (k === 3) return bolenler(2 ** s.a * 3 ** s.b).filter((d) => d % 6 === 0).length;
  if (k === 4) return bolenler(2 ** s.a * 3 ** s.c * 5 ** s.b).filter((d) => d % 10 === 0).length;
  return top(bolenler(2 ** s.a * 3 ** s.b).filter((d) => d % 2 === 0));
};
S["mat-10-kalan-problem-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { const K = s.Q + s.t, A = s.B * s.Q + K; return Math.floor(A / s.B) === s.Q && A % s.B === K ? A : NaN; }
  if (k === 5) { let t = 0; for (let a = 0; a <= 9; a++) for (let b = 0; b <= 9; b++) { const n = 1000 * s.u + 100 * a + 10 * s.w + b; if (n % 9 === 0 && n % 5 === s.r) t += a; } return t; }
  const A = 7 * s.d + s.r;
  if (k === 1) return (s.m * A + s.c) % s.d;
  if (k === 2) return (A * A + s.c * A) % s.d;
  let t = 0; for (let i = 0; i < s.k; i++) t += A + i; return t % s.d;
};
S["mat-10-ebob-ekok-problem-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const a = s.g * s.m, b = s.g * s.n, g = ebob(a, b); return (2 * (a + b)) / g; }
  if (k === 2) { const U = [s.g * s.m1, s.g * s.m2, s.g * s.m3], g = ebob(ebob(U[0], U[1]), U[2]); return top(U.map((u) => u / g)); }
  if (k === 3) { const a = s.g * s.m, b = s.g * s.n, Lk = ekok(a, b); return (Lk / a) * (Lk / b); }
  if (k === 4) { const g = s.g, Lk = g * s.p * s.q; let en = Infinity; for (let a = g; a <= Lk; a += g) for (let b = a; b <= Lk; b += g) if (ebob(a, b) === g && ekok(a, b) === Lk) en = Math.min(en, a + b); return en; }
  for (let a = 1; a < s.S; a++) { const b = s.S - a, g = ebob(a, b); if (a / g === s.m && b / g === s.n) return a; } return NaN;
};
module.exports = S;
