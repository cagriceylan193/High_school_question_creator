// Matematik · ağırlıklı ortalama, kampanya karşılaştırma, lig maç sayısı (questions/matematik-9-agirlikli-kampanya-lig.js)
// için bağımsız çözümler: notları kişi kişi listeye yazıp toplayarak ve aranan değeri tek tek deneyerek; sepeti ürün ürün
// fiyatlayarak; maçları takım çiftlerini tek tek sayarak ya da eleme turlarını oynatarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const ort = (liste) => liste.reduce((a, b) => a + b, 0) / liste.length;
const kisiler = (n, o) => Array(n).fill(o);
S["mat-9-agirlikli-ortalama"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(ort([...kisiler(s.n1, s.o1), ...kisiler(s.n2, s.o2)]));
  const not = (a, s1, s2) => { let t = 0; for (let i = 0; i < a; i++) t += s1; for (let i = a; i < 100; i++) t += s2; return t / 100; };
  if (kk === 2) return yuv(not(s.a, s.s1, s.s2));
  if (kk === 3) { for (let y = 0; y <= 100; y++) if (Math.abs(not(s.a, s.s1, y) - s.T) < 1e-9) return y; return NaN; }
  if (kk === 4) { for (let y = 0; y <= 200; y++) if (Math.abs(ort([...kisiler(s.n1, s.o1), ...kisiler(s.n2, y)]) - s.o) < 1e-9) return y; return NaN; }
  for (let k = 1; k <= 1000; k++) if (Math.abs(ort([...kisiler(s.n1, s.o1), ...kisiler(k, s.o2)]) - s.o) < 1e-9) return k; return NaN;
};
S["mat-9-kampanya-karsilastirma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const sepet = [s.p, s.p, s.p]; const A = sepet.slice().sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a + b, 0); const B = sepet.reduce((t, f) => t + (f * (100 - s.a)) / 100, 0); return yuv(Math.abs(A - B)); }
  if (kk === 2) { const f = 80, A = f + (f * (100 - s.b)) / 100; return yuv(((2 * f - A) / (2 * f)) * 100); }
  if (kk === 3) { for (let sep = 1; sep <= 100000; sep++) { const A = sep >= s.Lm ? s.D : 0, B = (sep * s.a) / 100; if (A > 0 && Math.abs(A - B) < 1e-9) return sep; } return NaN; }
  if (kk === 4) { const A = ((s.M - s.C) * (100 - s.a)) / 100, B = (s.M * (100 - s.a)) / 100 - s.C; return yuv(Math.abs(A - B)); }
  return yuv((s.p1 / s.q1) * 1000 - (s.p2 / s.q2) * 1000);
};
const ciftler = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++; return c; };
S["mat-10-lig-mac"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ciftler(s.n);
  if (kk === 2) { let c = 0; for (let ev = 0; ev < s.n; ev++) for (let dep = 0; dep < s.n; dep++) if (ev !== dep) c++; return c; }
  if (kk === 3) { let c = 0; for (let g = 0; g < s.g; g++) c += ciftler(s.t); return c + ciftler(s.g); }
  if (kk === 4) { for (let n = 2; n < 200; n++) if (ciftler(n) === s.M) return n; return NaN; }
  let kalan = s.n, mac = 0; while (kalan > 1) { mac += kalan / 2; kalan /= 2; } return mac + 1;
};
module.exports = S;
