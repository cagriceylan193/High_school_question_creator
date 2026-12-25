// Matematik · olasılık ağacı, gelgit, arazi alanı (questions/matematik-11-binom-gelgit-arazi.js) için bağımsız çözümler:
// ağacın bütün dallarını tek tek kurup koşula uyanların olasılıklarını kesir olarak toplayarak; derinliği zamanı küçük
// adımlarla ilerletip ölçerek (periyotta fonksiyonun kendini tekrar ettiği ilk anı arayarak); arazileri koordinatlara
// yerleştirip ayakkabı bağı formülüyle alan hesaplayarak (açının sinüsü olarak sorudaki değeri kullanıp kosinüsü ondan
// bularak).
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// kesir: [pay, payda]
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const kes = (a, b) => { const g = gcd(a, b); return [a / g, b / g]; };
const carp = (x, y) => kes(x[0] * y[0], x[1] * y[1]);
const topla = (x, y) => kes(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const dallar = (n) => (n === 0 ? [""] : dallar(n - 1).flatMap((d) => [d + "B", d + "K"]));
S["mat-11-binom-agac"] = (s) => {
  const kk = s.kurgu || 1, p = [s.a, s.b], q = [s.b - s.a, s.b], n = kk <= 2 ? 2 : 3;
  const kos = [(d) => d === "BB", (d) => d.split("B").length === 2, (d) => d.includes("B"), (d) => d.split("B").length === 3, (d) => d === "KKB"][kk - 1];
  let top = [0, 1];
  dallar(n).filter(kos).forEach((d) => { let pr = [1, 1]; for (const h of d) pr = carp(pr, h === "B" ? p : q); top = topla(top, pr); });
  return top[0] / top[1];
};
const h = (c, A, k, t) => c + A * Math.sin((Math.PI * t) / k);
S["mat-11-gelgit"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(h(s.c, s.A, 6, 3));
  if (kk === 2) return yuv(h(s.c, s.A, 6, s.t));
  if (kk === 3) { let en = -1e9, ea = 1e9; for (let t = 0; t <= 24; t += 0.001) { const v = h(s.c, s.A, 6, t); en = Math.max(en, v); ea = Math.min(ea, v); } return yuv(Math.round((en - ea) * 1000) / 1000); }
  if (kk === 4) { for (let P = 1; P <= 100; P++) { let ayni = true; for (let t = 0; t < 2 * P; t += 0.37) if (Math.abs(h(s.c, s.A, s.k, t + P) - h(s.c, s.A, s.k, t)) > 1e-9) { ayni = false; break; } if (ayni) return P; } return NaN; }
  const c = s.H - (s.H - s.D) / 2; return yuv(c);
};
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// C açısının sinüsü sv: kosinüs işareti açıdan (90'dan küçük → +)
const yon = (C, sv) => [(C < 90 ? 1 : C > 90 ? -1 : 0) * Math.sqrt(Math.max(0, 1 - sv * sv)), sv];
S["mat-11-arazi-alan"] = (s) => {
  const kk = s.kurgu || 1;
  const uc = (a, b, C, sv) => { const u = yon(C, sv); return [[0, 0], [a, 0], [b * u[0], b * u[1]]]; };
  if (kk === 1) return yuv(alan(...uc(s.a, s.b, s.C, s.sv)));
  if (kk === 2) { const [O, A, B] = uc(s.a, s.b, s.C, s.sv); return yuv(alan(O, A, [A[0] + B[0], A[1] + B[1]], B)); }
  if (kk === 3) { for (let b = 1; b <= 1000; b++) if (Math.abs(alan(...uc(s.a, b, s.C, s.sv)) - s.Sa) < 1e-6) return b; return NaN; }
  if (kk === 4) return yuv(alan(...uc(s.a, s.b, s.C1, s.s1)) + alan(...uc(s.c, s.d, s.C2, s.s2)));
  return yuv(alan(...uc(s.a, s.b, s.C, s.sv)) - alan(...uc(s.p, s.r, s.C, s.sv)));
};
module.exports = S;
