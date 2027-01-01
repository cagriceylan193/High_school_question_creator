// Matematik · questions/matematik-11-log-zincir.js için bağımsız çözümler: logaritma tam kuvvet aramasıyla, cevaplar deneme ve sayma ile bulunur.
"use strict";
const S = {};
const dizi = (n, a = 0) => Array.from({ length: n }, (_, i) => a + i);
const ara = (a, b, k) => dizi(b - a + 1, a).find(k);
const lb = (b, x) => Math.log(x) / Math.log(b);
const yak = (p, q) => Math.abs(p - q) < 1e-9;
// x tam sayı, b'nin tam kuvvetiyse üssü, değilse null
const us = (b, x) => { let n = 0; while (x > 1 && x % b === 0) { x /= b; n++; } return x === 1 ? n : null; };
const tam = (t) => Math.floor(t + 1e-9);

S["mat-11-log-zincir-kolay"] = (s) => {
  if (s.kurgu === 1) return lb(s.b, lb(s.a, Math.pow(s.a, s.e)) + s.c);
  if (s.kurgu === 2) { const t1 = us(s.a, s.A), t2 = us(t1, s.B); return us(t2, s.C); }
  if (s.kurgu === 3) return ara(0, 100, (n) => yak(lb(s.b, s.m * n + s.c), s.r));
  // d = a^z aranır; a = 2 seçilip üsler üzerinden kurulur
  if (s.kurgu === 4) { const a = 2, b = a ** s.p; const lc = s.q * Math.log2(b), ld = s.r * lc; return ld / Math.log2(a); }
  const lx = ara(1, 5000, (n) => yak(lb(s.b, n), s.p)); return s.q * lx;
};
S["mat-11-log-zincir-orta"] = (s) => {
  if (s.kurgu === 1) return dizi(20000, 1).filter((x) => s.c - lb(s.b, x) > 1e-9).length;
  if (s.kurgu === 2) return dizi(20000, 1).filter((x) => { const u = lb(s.b, x) - s.c; return u > 1e-9 && u < 1 - 1e-9; }).length;
  if (s.kurgu === 3) { const la = 1, l2 = la + s.p * la, lc = s.q * s.p * la; return lc / l2; }
  if (s.kurgu === 4) {
    // x = b^m çok büyük olabilir: ilk adımda üs alınır, sonrası sayıyla yürür
    let x = s.m, n = 1; while (x !== 1) { const u = us(s.b, x); x = u ? u : x + 1; n++; } return n; }
  const t = Math.pow(s.a, s.k); return lb(s.a, s.M * t);
};
S["mat-11-log-zincir-zor"] = (s) => {
  if (s.kurgu === 1) return ara(2, 100000, (t) => yak(t * (lb(s.c, t) + s.h), s.N));
  if (s.kurgu === 2) return ara(2, 20000, (t) => yak(lb(s.b, t / lb(s.b, s.B)), lb(s.R, t) + s.m));
  if (s.kurgu === 3) return dizi(20000, 1).filter((x) => { const n = tam(lb(s.b, x)) + s.c; return n >= 1 && tam(lb(s.a, n)) === s.k; }).length;
  if (s.kurgu === 4) { const g = (x) => (x >= s.t ? Math.log2(x) : x + s.d); return dizi(70000, 1).filter((x) => { const u = g(x); return Number.isInteger(u) && u >= 1 && g(u) === s.r; }).reduce((p, q) => p + q, 0); }
  const d = (3n ** BigInt(s.m)).toString().length; return (2n ** BigInt(d)).toString().length;
};
const yp = (s) => {
  if (s.kurgu === 1) { const f = (x) => lb(s.a, lb(s.b, x - s.c)), tanimli = (x) => x - s.c > 0 && lb(s.b, x - s.c) > 0; return [ara(0, 100, tanimli), ara(0, 3000, (x) => tanimli(x) && yak(f(x), 1)), dizi(3000).filter((x) => tanimli(x) && f(x) < 1 - 1e-9).length]; }
  if (s.kurgu === 2) { const f = (x) => s.k * Math.log2(x) - s.k * s.h, g = (u) => lb(s.k, u); return [g(f(2 ** s.e)), ara(1, 100, (x) => f(x) > 1e-9), ara(1, 100, (n) => yak(g(f(2 ** n)), 2))]; }
  if (s.kurgu === 3) { const b = s.a ** s.p, lc = s.q * lb(s.a, b); return [lc, 2 * lc - lb(s.a, b), b]; }
  if (s.kurgu === 4) { const h = (x) => Math.log2(x) + s.c, x0 = 2 ** (2 ** s.j - s.c); return [h(x0), h(h(x0)), ara(0, 1000, (n) => n + s.c > 0 && yak(Math.log2(n + s.c) + s.c, s.r))]; }
  const B = s.b ** s.m, gf = (x) => lb(B, s.b ** x), h = (v) => s.b ** v + s.c;
  return [gf(s.n * s.m), h(Math.round(gf(s.n * s.m))), ara(0, 100, (x) => yak(h(gf(x)), s.b ** s.r + s.c))];
};
S["yazili-mat-11-log-zincir"] = { parts: { 0: (s) => yp(s)[0], 1: (s) => yp(s)[1], 2: (s) => yp(s)[2] } };
module.exports = S;
