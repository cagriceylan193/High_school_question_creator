// Matematik · 10. sınıf zor olasılık (questions/matematik-10-olasilik-zor-kosullu.js) için bağımsız çözümler:
// çekilişlerde sıralı sonuçları gerçekten listeleyip sayar; Venn bölgelerinden koşullu olasılığı oranla bulur;
// bağımsız olaylarda bütün sonuç bileşimlerini (vurdu/kaçırdı, zar sonuçları) tek tek toplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e12) / 1e12;
const fr = (j) => [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]][j - 1];
const ciftler = (top, geriKoy) => { const L = []; for (let i = 0; i < top.length; i++) for (let j = 0; j < top.length; j++) if (geriKoy || i !== j) L.push([top[i], top[j]]); return L; };
S["mat-10-ikinci-cekilis"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { const T = Array.from({ length: s.n }, (_, i) => i + 1), L = ciftler(T, false).filter(([a]) => a % 2 === 0); return r(L.filter(([, b]) => b % 2 === 0).length / L.length); }
  const T = Array(s.r).fill("K").concat(Array(s.b).fill("M")), L = ciftler(T, false);
  if (k === 1) return r(L.filter(([, b]) => b === "K").length / L.length);
  if (k === 2) { const A = L.filter(([, b]) => b === "K"); return r(A.filter(([a]) => a === "K").length / A.length); }
  if (k === 3) return r(L.filter(([a, b]) => a !== b).length / L.length);
  const G = ciftler(T, true); return r(G.filter(([a, b]) => a === "K" && b === "K").length / G.length - L.filter(([a, b]) => a === "K" && b === "K").length / L.length);
};
S["mat-10-kosullu-venn"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 3) { const ab = (s.pa + s.pb - s.pu) / 20; return r(ab / (s.pb / 20)); }
  if (k === 4) { const [a1, a2] = fr(s.ja), p = a1 / a2, u = s.U / s.D2; for (let n = 1; n < 6; n++) for (let d = n + 1; d <= 6; d++) { const q = n / d; if (Math.abs(p + q - p * q - u) < 1e-12) return r(q); } return NaN; }
  const kisi = []; for (let i = 0; i < s.oa; i++) kisi.push([1, 0]); for (let i = 0; i < s.ab; i++) kisi.push([1, 1]); for (let i = 0; i < s.ob; i++) kisi.push([0, 1]); for (let i = 0; i < s.no; i++) kisi.push([0, 0]);
  const kos = (A, B) => kisi.filter(A).filter(B).length / kisi.filter(A).length;
  if (k === 1) return r(kos(([a]) => a === 1, ([, b]) => b === 1));
  if (k === 2) return r(kos(([a]) => a === 0, ([, b]) => b === 1));
  return r(kos(([a, b]) => a + b > 0, ([a, b]) => a === 1 && b === 1));
};
S["mat-10-bagimsiz-tekrar"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 2) {
    const [n1, d1] = fr(s.j1), [n2, d2] = fr(s.j2), p1 = n1 / d1, p2 = n2 / d2; let vur = 0, yalniz = 0;
    for (const v1 of [1, 0]) for (const v2 of [1, 0]) { const pr = (v1 ? p1 : 1 - p1) * (v2 ? p2 : 1 - p2); if (v1 || v2) vur += pr; if (v1 && !v2) yalniz += pr; }
    return r(k === 1 ? vur : yalniz / vur);
  }
  if (k === 3) { const iyi = (z) => (s.jf === 1 ? z === 6 : s.jf === 2 ? z >= 5 : z % 2 === 0); let say = 0, top = 0; const git = (d, var_) => { if (d === s.n) { top++; if (var_) say++; return; } for (let z = 1; z <= 6; z++) git(d + 1, var_ || iyi(z)); }; git(0, false); return r(say / top); }
  if (k === 4) { const [a1, a2] = fr(s.ja), [b1, b2] = fr(s.jb); return r((a1 / a2) * (1 - b1 / b2)); }
  const PA = (s.s1 + s.t1) / s.D; return r(s.s1 / s.D / PA);
};
module.exports = S;
