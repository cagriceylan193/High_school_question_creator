// Matematik · 10. sınıf kalan, tam kare çarpanı ve rakam bölünebilmesi (questions/matematik-10-kalan-tamkare-rakam.js)
// için bağımsız çözümler: sayıları tek tek dolaşıp kalanları %, ile dener; çarpanı 1'den artırıp tam kare ya da tam küp
// olup olmadığını kökten bakarak sınar; karoları büyüyen karede yerleştirmeye çalışır; rakamların bütün değerlerini dener.
"use strict";
const S = {};
const IKI = [[4, 6], [6, 8], [6, 9], [4, 10], [8, 12], [9, 12], [6, 10], [10, 15]];
const UC = [[3, 4, 5], [2, 3, 5], [4, 5, 6], [3, 5, 6], [2, 5, 7], [3, 4, 7]];
const tamKare = (m) => Number.isInteger(Math.round(Math.sqrt(m))) && Math.round(Math.sqrt(m)) ** 2 === m;
const tamKup = (m) => Math.round(Math.cbrt(m)) ** 3 === m;
S["mat-10-kalan-ortak"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { const [p, q, t] = UC[s.j - 1]; for (let n = 10; n < 100; n++) if (n % p === s.r && n % q === s.r && n % t === s.r) return n; return NaN; }
  const [a, b] = IKI[s.j - 1], uy = (n) => n % a === s.r && n % b === s.r;
  if (kk === 1) { let c = 0; for (let n = 1; n <= s.N; n++) if (uy(n)) c++; return c; }
  if (kk === 2) { for (let n = 100; n < 1000; n++) if (uy(n)) return n; return NaN; }
  if (kk === 3) { const L = [12, 24, 18, 20, 24, 36, 30, 30][s.j - 1]; for (let n = s.lo; n <= s.lo + L - 1; n++) if (uy(n)) return n; return NaN; }
  for (let n = 1; n < 1000; n++) if ((n + s.dd) % a === 0 && (n + s.dd) % b === 0) return n; return NaN;
};
S["mat-10-tamkare-carpan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { for (let k = 1; ; k++) if (tamKare(s.n * k)) return k; }
  if (kk === 2) { for (let k = 1; ; k++) if (tamKup(s.n * k)) return k; }
  if (kk === 3) { const AB = [[4, 6], [6, 10], [8, 12], [9, 12], [6, 15], [10, 12], [12, 18], [5, 8], [6, 8], [3, 8]][s.j - 1]; for (let m = 1; m < 1000; m++) if ((m * m) % AB[0] === 0 && (m * m) % AB[1] === 0) return m * m; return NaN; }
  if (kk === 4) { const n = 2 ** s.p * 3 ** s.q; let c = 0; for (let d = 1; d <= n; d++) if (n % d === 0 && tamKare(d)) c++; return c; }
  for (let k = 10; k < 100; k++) if (tamKare(s.n * k)) return k; return NaN;
};
S["mat-10-rakam-bolunme"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let t = 0; for (let a = 0; a <= 9; a++) { let ok = false; for (let b = 0; b <= 9; b++) { const n = 1000 * s.p + 100 * a + 10 * s.q + b; if (n % 45 === 0) ok = true; } if (ok) t += a; } return t; }
  if (kk === 2) { const q = 2 * s.i; let en = -1; for (let a = 0; a <= 9; a++) { const n = 1000 * s.p + 100 * a + 10 * q + 4; if (n % 12 === 0) en = Math.max(en, n); } return en; }
  if (kk === 3) { for (let a = 0; a <= 9; a++) { const n = 1000 * s.p + 100 * a + 10 * s.q + a; if (n % 11 === 0) return a; } return NaN; }
  if (kk === 4) { for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) for (let c = 1; c <= 9; c++) if (100 * a + 10 * b + c - (100 * c + 10 * b + a) === s.D) return a - c; return NaN; }
  const q = [0, 2, 4, 6, 8][s.j - 1]; let en = -1;
  for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) { if (a === b || a === q || b === q) continue; const n = 100 * a + 10 * b + q; if (n % 6 === 0) en = Math.max(en, n); }
  return en;
};
module.exports = S;
