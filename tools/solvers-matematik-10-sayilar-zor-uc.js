// Matematik · 10. sınıf zor sayılar (questions/matematik-10-sayilar-zor-uc.js) için bağımsız çözümler: sayı
// çiftlerini tek tek dener ve EBOB'u Öklid algoritmasıyla bulur, bölenleri deneme bölmesiyle listeler,
// faktöriyelleri ve çarpımları büyük tamsayılarla hesaplayıp asal çarpanlara böler.
"use strict";
const S = {};
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => (a / gcd(a, b)) * b;
const bolenler = (N) => { const L = []; for (let d = 1; d * d <= N; d++) if (N % d === 0) { L.push(d); if (d * d !== N) L.push(N / d); } return L; };
const MN = [[1, 2], [2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [5, 6], [3, 7], [4, 7], [5, 7]];
const PQ = [[2, 3], [2, 5], [3, 5], [2, 7], [3, 7], [5, 7]];
const kuvvetSay = (B, p) => { let e = 0; const P = BigInt(p); while (B % P === 0n) { B /= P; e++; } return e; };
const carpim = (a, b) => { let B = 1n; for (let i = a; i <= b; i++) B *= BigInt(i); return B; };
S["mat-10-ebob-ekok-cift-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const [m, n] = MN[s.im - 1], g = s.g, L = g * m * n, T = g * (m + n); for (let a = 1; a < T; a++) { const b = T - a; if (gcd(a, b) === g && lcm(a, b) === L) return Math.abs(a - b); } return NaN; }
  if (k === 2) { const [p, q] = PQ[s.ip - 1], g = s.g, L = g * p * q; let best = Infinity; for (let a = 1; a <= L; a++) for (let b = a; b <= L; b++) if (gcd(a, b) === g && lcm(a, b) === L) best = Math.min(best, a + b); return best; }
  if (k === 3) { const [m, n] = MN[s.im - 1], g = s.g, P = g * g * m * n; for (const a of bolenler(P)) { const b = P / a; if (gcd(a, b) === g) return lcm(a, b) - gcd(a, b); } return NaN; }
  if (k === 4) { const T = s.g * s.s; let best = 0; for (let a = 1; a < T; a++) { const b = T - a; if (gcd(a, b) === s.g) best = Math.max(best, a * b); } return best; }
  const a = 2 ** s.p * 3 ** s.q, b = 2 ** s.r * 3 ** s.s; return lcm(a, b) / gcd(a, b);
};
S["mat-10-bolen-ileri-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return bolenler(2 ** s.a * 3 ** s.b * 5 ** s.c).filter((d) => d % 6 === 0).length;
  if (k === 2) return bolenler(2 ** s.a * 3 ** s.b).reduce((t, d) => t + d, 0);
  if (k === 3) { const q = [3, 5, 7][s.iq - 1], N = 2 ** s.a * q ** s.b; return bolenler(N * N).length; }
  if (k === 4) { const D = (s.a + 1) * (s.b + 1); for (let kk = 0; kk < 30; kk++) if (bolenler(2 ** s.a * 3 ** kk).length === D) return kk; return NaN; }
  const p = [2, 3, 5][s.ip - 1], N = p ** s.a; let B = 1n; for (const d of bolenler(N)) B *= BigInt(d); return kuvvetSay(B, p);
};
S["mat-10-kuvvet-bolunme-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const m = 2 ** s.a * 3 ** s.b * 5 ** s.c; for (let kk = 1; ; kk++) { const v = m * kk, r = Math.round(Math.sqrt(v)); if (r * r === v) return kk; } }
  if (k === 2) { const m = 2 ** s.a * 3 ** s.b; for (let kk = 1; ; kk++) { const v = m * kk, r = Math.round(Math.cbrt(v)); if (r * r * r === v) return kk; } }
  if (k === 3) { const t = carpim(1, s.n).toString(); return t.length - t.replace(/0+$/, "").length; }
  if (k === 4) return kuvvetSay(carpim(1, s.n), 2);
  return kuvvetSay(carpim(s.m + 1, s.m + s.t), 3);
};
module.exports = S;
