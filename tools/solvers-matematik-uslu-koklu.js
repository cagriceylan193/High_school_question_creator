// Matematik · Üslü ve köklü sayılar 2 (questions/matematik-uslu-koklu.js) için bağımsız çözümler:
// üsleri tek tek deneyerek, sayıları BigInt ile tam yazıp basamaklarını sayarak, kökleri tam sayıları karesiyle karşılaştırarak.
"use strict";
const S = {};
const dene = (f, alt = -50, ust = 100) => { for (let i = alt; i <= ust; i++) if (f(i)) return i; return NaN; };
const kokAlt = (n) => { let k = 0; while ((k + 1) * (k + 1) <= n) k++; return k; }; // ⌊√n⌋
S["mat-tyt-uslu-islem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((n) => 2 ** s.a * 2 ** s.b === 2 ** s.c * 2 ** n);
  if (k === 2) return dene((n) => (3 ** s.a) ** s.b === 3 ** n);
  if (k === 3) return dene((n) => 5 * 5 ** s.a === 5 ** n);
  if (k === 4) return 1 + 1 / (1 / s.b) ** s.k;
  return String(2n ** BigInt(s.a) * 5n ** BigInt(s.b)).length;
};
S["mat-tyt-uslu-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((x) => 2 ** (x + s.a) === s.N);
  if (k === 2) return dene((x) => 3 ** x * 9 === s.N);
  if (k === 3) return dene((x) => 4 ** x === 8 ** s.k);
  if (k === 4) return dene((x) => Math.abs(0.5 ** x - s.N) < 1e-9);
  return dene((x) => 2 ** x + 2 ** (x + 1) + 2 ** (x + 2) === s.N);
};
S["mat-tyt-koklu-islem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // her kökü a√3 biçimine getir: 3a² = sayı olan a'yı ara
    const kat = (n) => dene((a) => 3 * a * a === n, 0, 100); return kat(3 * s.p * s.p) + kat(3 * s.q * s.q); }
  if (k === 2) return Math.round((Math.sqrt(s.a) + Math.sqrt(s.b)) * (Math.sqrt(s.a) - Math.sqrt(s.b)) * 1e9) / 1e9;
  if (k === 3) return kokAlt(s.n);
  if (k === 4) { let c = 0; for (let t = 0; t <= 100; t++) if (t * t > s.a && t * t < s.b) c++; return c; }
  return kokAlt(s.a + kokAlt(s.c * s.c));
};
module.exports = S;
