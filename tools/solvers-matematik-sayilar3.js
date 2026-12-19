// Matematik · Sayılar 3 ve oran-orantı 2 (questions/matematik-sayilar3.js) için bağımsız çözümler:
// sayıları yazıp rakamlarını sayarak, faktöriyelleri BigInt ile kurarak, orantıları birim başına hesaplayarak.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const fakt = (n) => { let f = 1n; for (let i = 2n; i <= BigInt(n); i++) f *= i; return f; };
S["mat-tyt-sayi-basamaklari"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let A = 1; A <= 9; A++) { const B = A - s.d; if (B >= 0) return (10 * A + B) - (10 * B + A); } return NaN; }
  if (k === 2) { for (let A = 1; A <= 9; A++) { const B = s.s - A; if (B >= 1 && B <= 9) return (10 * A + B) + (10 * B + A); } return NaN; }
  if (k === 3) { for (let n = 999; n >= 100; n--) { const r = String(n); if (r[0] === String(s.k) && new Set(r).size === 3) return n; } return NaN; }
  if (k === 4) { let c = 0; for (let i = 1; i <= s.n; i++) c += String(i).length; return c; }
  return Number(String(100 * s.a + 10 * s.b + s.c)[1]) * 10;
};
S["mat-tyt-faktoriyel"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return Number(fakt(s.n) / fakt(s.n - 2));
  if (k === 2) return Number((fakt(s.n) + fakt(s.n + 1)) / fakt(s.n));
  if (k === 3) { const r = String(fakt(s.n)); let z = 0; for (let i = r.length - 1; r[i] === "0"; i--) z++; return z; }
  if (k === 4) { for (let n = 1; n <= 20; n++) if (fakt(n) === BigInt(s.F)) return n; return NaN; }
  let c = 0; const git = (d, kul) => { if (d === s.k) { c++; return; } for (let i = 0; i < s.n; i++) if (!kul.has(i)) { kul.add(i); git(d + 1, kul); kul.delete(i); } }; git(0, new Set()); return c;
};
S["mat-tyt-oran-oranti-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return (s.a * s.g) / s.b;
  if (k === 2) { const birim = s.u / s.a / s.t; return birim * s.b * s.s; }
  if (k === 3) return (s.c * s.N) / 100 / 1000;
  if (k === 4) { for (let x = 1; x < s.S; x++) if (eq(x / (s.S - x), s.p / s.q)) return x; return NaN; }
  const pay = s.S / (s.a + s.b + s.c); return Math.max(s.a, s.b, s.c) * pay;
};
module.exports = S;
