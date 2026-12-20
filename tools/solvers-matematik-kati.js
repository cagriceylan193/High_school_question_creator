// Matematik · Katı cisimler (questions/matematik-kati.js) için bağımsız çözümler:
// birim küpleri sayar, yüzleri tek tek toplar, uzunlukları tam sayı arayarak bulur. π = 3.
"use strict";
const S = {};
const PI = 3;
const kupSay = (a, b, c, icinde) => { let n = 0; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) for (let k = 0; k < c; k++) if (!icinde || icinde(i, j, k)) n++; return n; };
const yuzey = (a, b, c) => [a * b, a * b, b * c, b * c, a * c, a * c].reduce((x, y) => x + y, 0);
const kokAra = (f, hedef, ust = 2000) => { for (let x = 1; x <= ust; x++) if (Math.abs(f(x) - hedef) < 1e-9) return x; return NaN; };
const r9 = (v) => Math.round(v * 1e9) / 1e9;
S["mat-tyt-kup"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kupSay(s.a, s.a, s.a);
  if (k === 2) return yuzey(s.a, s.a, s.a);
  if (k === 3) return kokAra((a) => a * a * a, s.V);
  if (k === 4) return [s.a, s.a, s.a, s.a, s.a, s.a, s.a, s.a, s.a, s.a, s.a, s.a].reduce((x, y) => x + y, 0);
  return s.a ** 2 + s.a ** 2 + s.a ** 2;
};
S["mat-tyt-prizma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kupSay(s.a, s.b, s.c);
  if (k === 2) return yuzey(s.a, s.b, s.c);
  if (k === 3) return (s.a * s.b * s.c) / 1000;
  if (k === 4) return kokAra((h) => s.a * s.b * h, s.V);
  return kokAra((d) => d * d, s.a * s.a + s.b * s.b + s.c * s.c);
};
S["mat-tyt-silindir"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return PI * s.r * s.r * s.h;
  if (k === 2) return 2 * PI * s.r * s.h;
  if (k === 3) return 2 * PI * s.r * s.r + 2 * PI * s.r * s.h;
  if (k === 4) return kokAra((h) => PI * s.r * s.r * h, s.V);
  return PI * s.r * s.r * s.h * 1000;
};
S["mat-tyt-koni-kure"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r9((PI * s.r * s.r * s.h) / 3);
  if (k === 2) return r9((4 * PI * s.r ** 3) / 3);
  if (k === 3) return 4 * PI * s.r * s.r;
  if (k === 4) return kokAra((l) => l * l, s.r * s.r + s.h * s.h);
  return r9(PI * s.r * s.r * s.h - (PI * s.r * s.r * s.h) / 3);
};
S["mat-tyt-piramit"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r9((s.a * s.a * s.h) / 3);
  if (k === 2) { let t = 0; for (let y = 0; y < 4; y++) t += (s.a * s.s) / 2; return t; }
  if (k === 3) return kokAra((h) => (s.a * s.a * h) / 3, s.V);
  if (k === 4) return r9((s.a * s.b * s.h) / 3);
  return s.V * 3;
};
S["mat-tyt-hacim-problem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const m = s.a / s.b; return kupSay(m, m, m); }
  if (k === 2) return r9(s.Vt / (s.a * s.b));
  if (k === 3) return kupSay(s.n, s.n, s.n, (i, j, l) => [i, j, l].every((v) => v > 0 && v < s.n - 1));
  if (k === 4) return kupSay(s.a / s.k, s.b / s.k, s.c / s.k);
  return r9((s.a ** 3) / (PI * s.r * s.r));
};
S["mat-tyt-kati-olcek"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const a = Math.cbrt(s.V) * s.k; return Math.round(a * a * a * 1e6) / 1e6; }
  if (k === 2) return (s.A / yuzey(1, 2, 3)) * yuzey(s.k, 2 * s.k, 3 * s.k);
  if (k === 3) return (s.k * 5) ** 3 / 5 ** 3;
  if (k === 4) return r9((s.Vm * s.n ** 3) / 1000);
  return kokAra((x) => x * x * x, s.K3);
};
S["mat-tyt-hacim-birim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.m * 10 * 10 * 10;
  if (k === 2) return s.c / (10 * 10 * 10);
  if (k === 3) { let n = 0, kalan = s.Lt * 1000; while (kalan >= s.b) { kalan -= s.b; n++; } return n; }
  if (k === 4) return s.d * 10 * 10 * 10;
  return r9((s.ml * s.n) / 1000);
};
module.exports = S;
