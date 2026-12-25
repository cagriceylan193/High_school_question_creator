// Matematik · bayrak boyama, üçgen sayma, tekerlek turu (questions/matematik-10-bayrak-ucgen-tekerlek.js) için bağımsız
// çözümler: bayrakları bütün renk dizilerini kurup koşula uyanları sayarak; üçgenleri noktalara koordinat verip bütün
// üçlüleri deneyerek ve alanı sıfır olmayanları sayarak; tekerleği küçük adımlarla yuvarlayıp dönme açısını toplayarak.
"use strict";
const S = {};
const diziler = (n, k, kosul) => { let say = 0; const d = []; const gez = (i) => { if (i === n) { if (kosul(d)) say++; return; } for (let c = 0; c < k; c++) { d[i] = c; gez(i + 1); } }; gez(0); return say; };
const komsuFarkli = (d) => d.every((c, i) => i === 0 || c !== d[i - 1]);
S["mat-10-bayrak"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return diziler(s.n, s.k, komsuFarkli);
  if (kk === 2) return diziler(s.n, s.k, (d) => new Set(d).size === d.length);
  if (kk === 3) return diziler(s.n, s.k, () => true);
  if (kk === 4) return diziler(3, s.k, (d) => d[1] === 0 && komsuFarkli(d)); // 0 = beyaz
  return diziler(s.n, s.k, (d) => new Set(d).size < d.length);
};
const alan = (A, B, C) => Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1]));
const ucgenSay = (P) => { let n = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) for (let k = j + 1; k < P.length; k++) if (alan(P[i], P[j], P[k]) > 1e-9) n++; return n; };
S["mat-10-ucgen-sayma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ucgenSay([...Array.from({ length: s.m }, (_, i) => [i, 0]), ...Array.from({ length: s.n }, (_, i) => [i + 0.5, 3])]);
  if (kk === 2) return ucgenSay(Array.from({ length: s.n }, (_, i) => [Math.cos((2 * Math.PI * i) / s.n), Math.sin((2 * Math.PI * i) / s.n)]));
  if (kk === 3) { const d = Array.from({ length: s.k }, (_, i) => [i, 0]), g = Array.from({ length: s.n - s.k }, (_, i) => [Math.cos(0.3 + i * 0.5) * 7 + 2, 4 + Math.sin(0.3 + i * 0.5) * 3 + i * i * 0.37]); return ucgenSay([...d, ...g]); }
  if (kk === 4) { // A tepe; BC üzerinde n + 2 nokta; şekildeki üçgenler: köşeleri A ve BC üzerindeki iki nokta
    let n = 0; const P = Array.from({ length: s.n + 2 }, (_, i) => [i, 0]); for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) if (alan([0.3, 5], P[i], P[j]) > 0) n++; return n;
  }
  let n = 0; for (let i = 0; i < s.n; i++) for (let j = i + 1; j < s.n; j++) n++; return n;
};
// tekerlek: yuvarlanırken merkezin aldığı yol / yarıçap = dönme açısı
const tur = (yol, r) => { let aci = 0; const adim = yol / 100000; for (let t = 0; t < yol - 1e-9; t += adim) aci += adim / r; return aci / (2 * Math.PI); };
const PI3 = 3; // çevre hesapları π = 3 ile
S["mat-10-tekerlek-tur"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let yol = 0; for (let i = 0; i < s.n; i++) yol += 2 * PI3 * s.r; return yol; }
  if (kk === 2) { const cevre = 2 * PI3 * s.r; let n = 0, yol = 0; while (yol + cevre <= s.D * 100 + 1e-9) { yol += cevre; n++; } return n; }
  if (kk === 3) { const yol = s.n1 * 2 * PI3 * s.r1; return Math.round((yol / (2 * PI3 * s.r2)) * 1e6) / 1e6; }
  if (kk === 4) { for (let r = 1; r <= 100; r++) if (s.n * 2 * PI3 * r === s.D) return r; return NaN; }
  // sabit çemberin çevresinde: merkez yarıçapı R + r olan çember boyunca gider
  return Math.round(tur(2 * Math.PI * (s.R + s.r), s.r) * 1000) / 1000;
};
module.exports = S;
