// Matematik · Kümeler 2, olasılık 2, polinom katsayıları, yüzde (questions/matematik-kumeler2.js) için bağımsız çözümler:
// kümeleri Set olarak kurup sayarak, olasılıkta tüm durumları listeleyerek, polinomları katsayı dizisiyle açarak.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const kesir = (v) => { for (let q = 1; q <= 5000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-12) return p / q; } return v; };
const carp = (p, q) => { const r = new Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { r[i + j] += a * b; })); return r; };
const kuvvet = (p, n) => { let r = [1]; for (let i = 0; i < n; i++) r = carp(r, p); return r; };
S["mat-tyt-kume-islemleri"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = new Set(), B = new Set(); for (let i = 1; i <= s.N; i++) { if (i % 2 === 0) A.add(i); if (i % 3 === 0) B.add(i); } return [...A].filter((e) => !B.has(e)).length; }
  if (k === 2) { const C = new Set(), M = new Set(); for (let i = 0; i < s.c; i++) { C.add(i); M.add(i); } for (let i = 0; i < s.a - s.c; i++) C.add(100 + i); for (let i = 0; i < s.b - s.c; i++) M.add(200 + i); return [...C].filter((e) => !M.has(e)).length; }
  if (k === 3) { const E = [...Array(s.n).keys()], A = new Set(E.slice(0, s.a)); return E.filter((e) => !A.has(e)).length; }
  if (k === 4) { let c = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) c++; return c; }
  let c = 0; for (let m = 0; m < 1 << s.b; m++) { let icerir = true; for (let i = 0; i < s.a; i++) if (!(m & (1 << i))) icerir = false; if (icerir) c++; } return c;
};
S["mat-tyt-olasilik-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const kisi = [...Array(s.m).fill(1), ...Array(s.b).fill(0)]; let u = 0, t = 0; for (let i = 0; i < kisi.length; i++) for (let j = i + 1; j < kisi.length; j++) { t++; if (kisi[i] && kisi[j]) u++; } return kesir(u / t); }
  if (k === 2) { let u = 0, t = 0; for (let i = 1; i <= s.N; i++) if (i % 2 === 0) { t++; if (i % 3 === 0) u++; } return kesir(u / t); }
  if (k === 3) { let u = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j >= s.s) u++; return kesir(u / 36); }
  if (k === 4) { // tüm oturma düzenlerini listele (n ≤ 9: en çok 362880)
    let u = 0, t = 0; const yer = []; const kul = new Array(s.n).fill(false);
    const git = (d) => { if (d === s.n) { t++; if (Math.abs(yer.indexOf(0) - yer.indexOf(1)) === 1) u++; return; } for (let i = 0; i < s.n; i++) if (!kul[i]) { kul[i] = true; yer.push(i); git(d + 1); yer.pop(); kul[i] = false; } };
    git(0); return kesir(u / t); }
  // iki okçu: q · t eşit olasılıklı duruma böl (birinci q'da p, ikinci t'de r isabet)
  let u = 0, t = 0; for (let i = 0; i < s.q; i++) for (let j = 0; j < s.t; j++) { t++; if (i < s.p || j < s.r) u++; } return kesir(u / t);
};
S["mat-tyt-polinom-katsayi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kuvvet([s.a, s.b], s.n).reduce((x, y) => x + y, 0);
  if (k === 2) { const p = kuvvet([1, -s.a], s.n); return p[p.length - 1]; }
  if (k === 3) return carp([s.a, 0, s.c], [s.b, -1])[0];
  if (k === 4) { for (let m = -20; m <= 30; m++) for (let n = -20; n <= 30; n++) if (m - 2 === s.p && n + 1 === s.q) return m + n; return NaN; }
  // P(2x − 1)'i aç: a(2x − 1)² + b(2x − 1) + c
  const u = [2, -1]; const q = carp(u, u).map((v) => v * s.a); const r = u.map((v) => v * s.b); q[1] += r[0]; q[2] += r[1] + s.c; return q.reduce((x, y) => x + y, 0);
};
S["mat-tyt-yuzde-problemi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.P + (s.P / 100) * s.p;
  if (k === 2) { for (let f = 1; f <= 10000; f++) if (eq(f - (f / 100) * s.p, s.S)) return f; return NaN; }
  if (k === 3) return (s.M / 100) * s.p;
  if (k === 4) { for (let n = 1; n <= 10000; n++) if (eq((n / 100) * s.p, s.A)) return n; return NaN; }
  return s.N + (s.N / 100) * s.p;
};
module.exports = S;
