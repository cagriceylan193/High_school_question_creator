// Matematik · questions/matematik-11-ustel-zincir.js için bağımsız çözümler: süreçler adım adım çarpılarak yürütülür,
// bilinmeyenler tarama ile bulunur.
"use strict";
const S = {};
const kat = (x, r, n) => { for (let i = 0; i < n; i++) x *= r; return x; };
const ara = (a, b, k) => { for (let i = a; i <= b; i++) if (k(i)) return i; };

S["mat-11-ustel-zincir-kolay"] = (s) => {
  if (s.kurgu === 1) { let x = s.N; for (let t = 1; t <= s.h * s.a; t++) if (t % s.h === 0) x *= 2; for (let t = 1; t <= s.g * s.b; t++) if (t % s.g === 0) x *= 3; return x; }
  if (s.kurgu === 2) return kat(1, s.b, kat(1, 2, s.p) - s.c);
  // ondalık basamak yerine üsler sayılır: kulede b, c kez çarpılır; kuvvetin kuvvetinde b, c kez toplanır
  if (s.kurgu === 3) { let top = 0; for (let i = 0; i < s.c; i++) top += s.b; return kat(1, s.b, s.c) - top; }
  if (s.kurgu === 4) { let a = Math.sqrt(s.S); a = kat(a, 2, s.n); return kat(a * a, 0.5, s.m); }
  const son = kat(kat(1, 4, s.a), 8, s.b); return ara(0, 200, (n) => kat(1, 2, n) === son);
};
S["mat-11-ustel-zincir-orta"] = (s) => {
  if (s.kurgu === 1) { let x = s.N, t = 0; for (let i = 0; i < s.n; i++) { x *= 4; t += s.h; } while (x > s.N) { x /= 2; t += s.g; } return t; }
  if (s.kurgu === 2) return ara(0, s.T, (x) => kat(kat(1, 2, x), 4, s.T - x) === kat(1, 2, s.k));
  if (s.kurgu === 3) return ara(1, 100000, (P) => kat(kat(P, 3, s.a), 0.5, s.b) === s.V);
  // üs karşılaştırması: a tabanında sağ tarafın üssü sayılır
  if (s.kurgu === 4) { let u = 0, c = Math.pow(s.a, Math.pow(s.b, s.k)); while (c > 1) { c /= s.a; u++; } const sag = u * Math.pow(s.b, s.n); return ara(0, 40, (x) => Math.pow(s.b, x) === sag); }
  return ara(1, 100, (r) => kat(kat(1, r, s.a), 2, s.b) === s.Mk);
};
S["mat-11-ustel-zincir-zor"] = (s) => {
  if (s.kurgu === 1) { const P = (a) => Math.pow(2, a), Q = (a) => a + s.k; return ara(0, 40, (x) => P(Q(x)) - Q(P(x)) === s.D); }
  if (s.kurgu === 2) { let n = 0; for (let x = -20; x <= 40; x++) { const u = Math.pow(s.b, x); if (u > s.m && u < s.M) n++; } return n; }
  if (s.kurgu === 3) { let al = s.a, kr = s.b; while (kr < s.Bv) { al *= 2; kr *= 3; } return al; }
  if (s.kurgu === 4) { let x = s.D; for (let t = 1; t <= 500; t++) { x *= Math.pow(0.5, 1 / s.h); if (t === s.a * s.h) x += s.D; if (t > s.a * s.h && Math.abs(x - s.Tg) < 1e-6) return t; if (t < s.a * s.h && Math.abs(x - s.Tg) < 1e-6) return -1; } return -1; }
  let A = s.N * Math.pow(2, s.d), B = s.N, t = 0; while (B < A) { A *= 2; B *= t < s.s ? 2 : 8; t++; } return B === A ? t : -1;
};
S["yazili-mat-11-ustel-zincir"] = (s) => {
  if (s.kurgu === 1) { let yeni = 1, tur = 0; const l = [1]; while (yeni <= s.H) { tur++; yeni *= tur <= s.n ? s.p : 2; l[tur] = yeni; } return [l[s.n], l[s.n + s.m], tur]; }
  if (s.kurgu === 2) { const F = (x) => kat(1, 3, x), G = (x) => x - s.c; return [G(F(s.p)), F(G(s.c + s.j)), ara(0, 20, (x) => G(F(x)) === G(F(s.t)))]; }
  if (s.kurgu === 3) { let l = 1; for (let i = 0; i < s.n; i++) l += l; const ilk = l; for (let i = 0; i < s.c; i++) l = l + l + l + l; return [ilk, (l * s.d) / 10, ara(0, 30, (n) => kat(1, 2, n) === l)]; }
  if (s.kurgu === 4) { let T = s.T; for (let i = 0; i < s.a; i++) T = s.R + (T - s.R) / 2; const T1 = T; for (let i = 0; i < s.b; i++) T = s.Fd + (T - s.Fd) / 2; return [T1, T1 - s.Fd, T]; }
  let x = s.N, t = 0; for (let i = 1; i <= s.a * s.pr; i++) { t++; if (i % s.pr === 0) x *= 2; } const ilk = x; for (let i = 1; i <= s.b * s.q; i++) { t++; if (i % s.q === 0) x *= 2; }
  let y = s.N, u = 0; while (y < x) { u += s.pr; y *= 2; } return [ilk, x, u - t];
};
module.exports = S;
