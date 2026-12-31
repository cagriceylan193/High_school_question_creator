// Matematik · 10. sınıf kolay sayılar (questions/matematik-10-sayilar-kolay-uc.js) için bağımsız çözümler: sayıyı
// deneme bölmesiyle asal çarpanlarına ayırır, EBOB ve EKOK'u Öklid algoritmasıyla bulur, rakamları ve aralıktaki
// sayıları tek tek dener.
"use strict";
const S = {};
const carpan = (n) => { const o = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { o.push(p); n /= p; } if (n > 1) o.push(n); return o; };
const ebob = (a, b) => (b === 0 ? a : ebob(b, a % b));
const ekok = (a, b) => (a / ebob(a, b)) * b;
const PR = [2, 3, 5, 7, 11, 13];
S["mat-10-asal-carpan-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return PR[s.ip - 1] * PR[s.iq - 1] * PR[s.ir - 1];
  if (k === 2) { const N = 2n ** BigInt(s.a) * 5n ** BigInt(s.b); const t = N.toString(); return t.length - t.replace(/0+$/, "").length; }
  if (k === 3) return Math.max(...carpan(s.N));
  if (k === 4) return carpan(s.N).length;
  const c = carpan(s.N); return Math.min(...c) + Math.max(...c);
};
S["mat-10-ebob-ekok-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ebob(2 ** s.p * 3 ** s.q, 2 ** s.r * 3 ** s.s);
  const a = s.g * s.m, b = s.g * s.n;
  if (k === 2) return ekok(a, b);
  if (k === 3) { for (let y = 1; y <= 10000; y++) if (ebob(a, y) === s.g && ekok(a, y) === s.g * s.m * s.n) return y; return NaN; }
  if (k === 4) { for (let L = 1; ; L++) if (L % a === 0 && L % b === 0) return L / a + L / b; }
  for (let n = Math.min(a, b); n >= 1; n--) if (a % n === 0 && b % n === 0) return n; return NaN;
};
S["mat-10-bolunme-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let a = 0; a <= 9; a++) if ((1000 * s.u + 100 * s.vv + 10 * a + s.w) % 9 === 0) return a; return NaN; }
  if (k === 2) return s.N % 9;
  if (k === 3) { let n = 0; for (let i = s.A; i <= s.B; i++) if (i % s.d === 0) n++; return n; }
  if (k === 4) return s.N % 25;
  let t = 0; for (let i = 10; i <= 99; i++) if (i % s.a === 0 && i % s.b === 0) t += i; return t;
};
module.exports = S;
