// Matematik · Sayılar 2 (questions/matematik-sayilar2.js) için bağımsız çözümler: sayarak, deneyerek, adım adım.
"use strict";
const asal = (n) => { if (n < 2) return false; for (let d = 2; d < n; d++) if (n % d === 0) return false; return true; };
const S = {};
S["mat-tyt-ardisik-sayilar"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let c = 0; for (let i = s.a; i <= s.b; i++) c++; return c; }
  if (k === 2) { let t = 0; for (let g = 1; g <= s.n; g++) t += g; return t; }
  if (k === 3) { let t = 0; for (let e = 2; e <= 2 * s.n; e += 2) t += e; return t; }
  if (k === 4) { for (let y = 1; y < 1000; y++) { let t = 0; for (let i = 0; i < s.k; i++) t += y + i; if (t === s.S) return y + s.k - 1; } return NaN; }
  let c = 0; for (let m = s.a; m <= s.b; m += s.s) c++; return c;
};
S["mat-tyt-bolme-kalan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let n = 0; ; n++) if (Math.floor(n / s.b) === s.q && n % s.b === s.r) return n; }
  if (k === 2) { for (let n = 1; ; n++) if (n % (s.m * s.b) === s.r) return n % s.b; }
  if (k === 3) { for (let A = 1; ; A++) if (A % s.b === s.r) return (s.c * A + s.e) % s.b; }
  if (k === 4) { let best = -1; for (let n = 0; n < s.b * (s.q + 1); n++) if (Math.floor(n / s.b) === s.q) best = n; return best; }
  let g = s.g; for (let i = 0; i < s.n; i++) g = g === 7 ? 1 : g + 1; return g;
};
S["mat-tyt-asal-sayilar"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let c = 0; for (let n = s.a; n <= s.b; n++) if (asal(n)) c++; return c; }
  if (k === 2) { let t = 0; for (let n = s.a; n <= s.b; n++) if (asal(n)) t += n; return t; }
  if (k === 3) { for (let a = 2; a < s.S; a++) if (asal(a) && asal(s.S - a)) return a * (s.S - a); return NaN; }
  if (k === 4) { for (let n = s.a + 1; ; n++) if (asal(n)) return n; }
  for (let a = 2; a * a <= s.N; a++) if (s.N % a === 0 && asal(a) && asal(s.N / a)) return s.N / a - a;
  return NaN;
};
module.exports = S;
