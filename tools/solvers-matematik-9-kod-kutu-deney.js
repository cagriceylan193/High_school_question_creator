// Matematik · 9. sınıf sözde kod, şifreleme, çizge, kutu grafiği, histogram ve deneysel olasılık
// (questions/matematik-9-kod-kutu-deney.js) için bağımsız çözümler: sözde kodu adım adım çalıştırarak; çizgede bütün
// basit yolları derinlemesine arayarak; veriyi sıralayıp yarıların ortancalarını alarak; olasılıkta bütün sonuçları tek
// tek listeleyip sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-9-sozde-kod"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let t = 0; for (let i = 1; i <= s.n; i++) if (i % s.k === 0) t += i; return t; }
  if (kk === 2) { let x = s.x0, a = 0; while (x < s.L) { x = 2 * x + 1; a++; } return a; }
  if (kk === 3) { const l = [s.a1, s.a2, s.a3, s.a4, s.a5, s.a6]; return l.filter((e) => e > l[0]).length; }
  if (kk === 4) return Number([s.c1, s.c2, s.c3, s.c4].map((r) => String((r + s.k) % 10)).join(""));
  const K = [["A", "B", s.w1], ["A", "C", s.w2], ["B", "C", s.w3], ["B", "D", s.w4], ["C", "D", s.w5], ["C", "E", s.w6], ["D", "E", s.w7]];
  let en = Infinity;
  const git = (u, gorulen, d) => { if (u === "E") { en = Math.min(en, d); return; } for (const [a, b, w] of K) { const v = a === u ? b : b === u ? a : null; if (v && !gorulen.has(v)) git(v, new Set([...gorulen, v]), d + w); } };
  git("A", new Set(["A"]), 0);
  return en;
};
const ortanca = (l) => { const t = [...l].sort((a, b) => a - b), n = t.length; return n % 2 ? t[(n - 1) / 2] : (t[n / 2 - 1] + t[n / 2]) / 2; };
S["mat-9-kutu-grafik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return s.q3 - s.q1;
  if (kk === 2) { const t = [s.a1, s.a2, s.a3, s.a4, s.a5, s.a6, s.a7].sort((a, b) => a - b); return ortanca(t.slice(4)) - ortanca(t.slice(0, 3)); }
  if (kk === 3) return yuv(s.q3 + 1.5 * (s.q3 - s.q1));
  if (kk === 4) return Math.abs((s.aq3 - s.aq1) - (s.bq3 - s.bq1));
  const sinif = [[0, 20, s.f1], [20, 40, s.f2], [40, 60, s.f3], [60, 80, s.f4], [80, 100, s.f5]];
  return sinif.filter(([a]) => a >= 60).reduce((t, [, , f]) => t + f, 0);
};
S["mat-9-deneysel-olasilik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const sik = [s.s1, s.s2, s.s3, s.s4, s.s5, s.s6], N = sik.reduce((a, b) => a + b, 0); return yuv((100 * sik.filter((_, i) => (i + 1) % 2 === 0).reduce((a, b) => a + b, 0)) / N); }
  if (kk === 2) { const torba = [...Array(s.r).fill("k"), ...Array(s.b).fill("m")]; return yuv((s.N * torba.filter((t) => t === "k").length) / torba.length); }
  if (kk === 3) { let say = 0; for (let a = 0; a < 360; a++) if (a < s.aA + s.aB) say++; return yuv((100 * say) / 360); }
  if (kk === 4) {
    let say = 0;
    for (const p1 of ["T", "Y"]) for (const p2 of ["T", "Y"]) for (let z = 1; z <= 6; z++) {
      const para = s.i === 1 ? p1 === "T" || p2 === "T" : s.i === 2 ? p1 === p2 : p1 === "Y" && p2 === "Y";
      if (para && z > s.k) say++;
    }
    return say;
  }
  let say = 0;
  for (let a = 1; a <= s.n; a++) for (let b = 1; b <= s.n; b++) if (a + b === s.s) say++;
  return say;
};
module.exports = S;
