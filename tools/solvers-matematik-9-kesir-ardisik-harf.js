// Matematik · kalanın kesri, ardışık sayılar, harf dizilişi (questions/matematik-9-kesir-ardisik-harf.js) için bağımsız
// çözümler: parayı ve depoyu adım adım hesaplayıp başlangıç değerlerini deneyerek; ardışık sayıları küçükten büyüğe
// deneyerek; harf dizilişlerini permütasyonla üretip aynı olanları bir kümede birleştirerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const harca = (M, a, b) => { let p = M; p -= p / a; p -= p / b; return p; };
S["mat-9-kesir-kalan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(harca(s.M, s.a, s.b));
  if (kk === 2) { for (let M = 1; M <= 100000; M++) if (Math.abs(harca(M, s.a, s.b) - s.R) < 1e-9) return M; return NaN; }
  if (kk === 3) { for (let C = 1; C <= 100000; C++) if (Math.abs(C / s.a + s.Lt - C / s.b) < 1e-9) return C; return NaN; }
  if (kk === 4) { let kiz = 0; for (let i = 0; i < s.n; i++) if ((i * s.q1) / s.n < s.p1) kiz++; let g = 0; for (let i = 0; i < kiz; i++) if ((i * s.q2) / kiz < s.p2) g++; return g; }
  // 120 dilimlik pizza
  const D = s.a * s.b * s.c * 10; return (D - D / s.a - D / s.b - D / s.c) / D;
};
S["mat-9-ardisik-sayi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { for (let n = -1000; n < 1000; n++) if (n + n + 1 + n + 2 === s.S) return n + 2; return NaN; }
  if (kk === 2) { for (let a = 0; a < 1000; a += 2) if (a + a + 2 + a + 4 + a + 6 === s.S) return a; return NaN; }
  if (kk === 3) { for (let n = 1; n < 10000; n++) if (n * (n + 1) === s.P) return 2 * n + 1; return NaN; }
  if (kk === 4) { for (let a = 1; a < 1000; a += 2) if (5 * a + 20 === s.S) return a + 8; return NaN; }
  let t = 0; for (let i = 1; i <= s.n; i++) t += i; return t;
};
const perm = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
const kartlar = (n, tek) => { const h = [...tek]; const ek = "BCDEFGH".split("").filter((c) => !tek.includes(c)); while (h.length < n) h.push(ek.shift()); return h; };
const say = (h, kosul = () => true) => new Set(perm(h).filter(kosul).map((p) => p.join(""))).size;
S["mat-10-harf-dizilis"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return say(kartlar(s.n, ["A", "A"]));
  if (kk === 2) return say(kartlar(s.n, ["A", "A", "B", "B"]));
  if (kk === 3) return say(kartlar(s.n, ["A", "A", "B"]), (p) => p[0] === "B");
  if (kk === 4) return say(kartlar(s.n, ["A", "A"]), (p) => p.join("").includes("AA"));
  return say(kartlar(s.n, ["A", "A", "A"]));
};
module.exports = S;
