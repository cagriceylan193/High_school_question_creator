// Matematik · 10. sınıf bölen sayısı, asal çarpan ağacı ve sayma stratejileri
// (questions/matematik-10-bolen-agac-sayma.js) için bağımsız çözümler: bölenleri 1'den n'ye kadar tek tek deneyerek;
// en küçük çarpanı k = 1, 2, 3, … diye artırıp karekök veya küpkökün tam sayı olup olmadığına bakarak; menü, para,
// rakam, yol ve oturma durumlarını tek tek listeleyip sayarak.
"use strict";
const S = {};
const bolenler = (n) => { const b = []; for (let d = 1; d <= n; d++) if (n % d === 0) b.push(d); return b; };
const asal = (n) => n > 1 && bolenler(n).length === 2;
S["mat-10-bolen-sayisi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return bolenler(s.n).length;
  if (kk === 2) return bolenler(s.n).filter((d) => d % 2 === 0).length;
  if (kk === 3) return bolenler(s.n).filter((d) => Number.isInteger(Math.sqrt(d))).length;
  if (kk === 4) return bolenler(s.n).filter((d) => d >= s.lo && d <= s.hi).length;
  const n = s.p * s.q, ebob = (a, b) => (b ? ebob(b, a % b) : a); let say = 0; for (let k = 1; k <= n; k++) if (ebob(k, n) === 1) say++; return say;
};
S["mat-10-carpan-agaci"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const alt = s.p3 * s.p4, orta = s.p2 * alt; return s.p1 * orta; }
  if (kk === 2) { const tepe = s.p1 * s.p2 * s.p3 * s.p4, A = tepe / s.p1, B = (s.p3 * s.p4) / s.p4; return A + B; }
  if (kk === 3) return bolenler(s.n).filter((d) => !asal(d)).length;
  const n = Math.pow(2, s.a) * Math.pow(3, s.b) * Math.pow(5, s.c) * Math.pow(7, s.e);
  if (kk === 4) { for (let k = 1; k <= 10000; k++) { const r = Math.round(Math.sqrt(n * k)); if (r * r === n * k) return k; } return NaN; }
  for (let k = 1; k <= 100000; k++) { const r = Math.round(Math.cbrt(n * k)); if (r * r * r === n * k) return k; }
  return NaN;
};
S["mat-10-sayma-strateji"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let say = 0; for (let c = 0; c < s.s; c++) for (let a = 1; a <= 2; a++) for (let t = 1; t <= 3; t++) if (!(a === 1 && t === 3)) say++; return say; }
  if (kk === 2) {
    let say = 0;
    for (let m = 0; m < 8; m++) { const tura = (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1); const ok = s.i === 1 ? tura === 1 : s.i === 2 ? tura >= 2 : s.i === 3 ? tura >= 1 : !(tura === 0 || tura === 3); if (ok) say++; }
    return say;
  }
  if (kk === 3) { const r = [s.r1, s.r2, s.r3, s.r4, s.r5]; let say = 0; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) for (let k = 0; k < 5; k++) if (i !== j && j !== k && i !== k && r[k] % 2 === 1) say++; return say; }
  if (kk === 4) { const T = Array.from({ length: s.m + 1 }, () => Array(s.n + 1).fill(0)); for (let i = 0; i <= s.m; i++) for (let j = 0; j <= s.n; j++) T[i][j] = i === 0 || j === 0 ? 1 : T[i - 1][j] + T[i][j - 1]; return T[s.m][s.n]; }
  let say = 0;
  const diz = (kalan, sira) => { if (!kalan.length) { if (Math.abs(sira.indexOf(0) - sira.indexOf(1)) === 1) say++; return; } kalan.forEach((k, i) => diz(kalan.filter((_, j) => j !== i), [...sira, k])); };
  diz(Array.from({ length: s.n }, (_, i) => i), []);
  return say;
};
module.exports = S;
