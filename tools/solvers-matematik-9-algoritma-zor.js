// Matematik · 9. sınıf zor algoritma (questions/matematik-9-algoritma-zor.js) için bağımsız çözümler: en kısa
// yolları Dijkstra yöntemiyle, turları bütün sıralamaları deneyerek bulur; şifreleri kuralı ileri yönde bütün
// rakamlar için deneyerek çözer; ikili aramayı, permütasyonu ve döngüleri gerçekten adım adım çalıştırır.
"use strict";
const S = {};
const kenar = (s) => [["A", "B", s.a], ["A", "C", s.b], ["B", "C", s.c], ["B", "D", s.d], ["C", "E", s.e], ["D", "E", s.g], ["D", "F", s.h], ["E", "F", s.k]];
const dijkstra = (E, kaynak) => {
  const D = { A: Infinity, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity }, bitti = new Set();
  D[kaynak] = 0;
  for (;;) {
    let u = null; for (const n of Object.keys(D)) if (!bitti.has(n) && (u === null || D[n] < D[u])) u = n;
    if (u === null || D[u] === Infinity) break; bitti.add(u);
    for (const [p, q, w] of E) { if (p === u && D[u] + w < D[q]) D[q] = D[u] + w; if (q === u && D[u] + w < D[p]) D[p] = D[u] + w; }
  }
  return D;
};
S["mat-9-cizge-yol"] = (s) => {
  const k = s.kurgu || 1, E = kenar(s);
  if (k === 1) return dijkstra(E, "A").F;
  if (k === 2) return dijkstra(E, "A").C + dijkstra(E, "C").F;
  if (k === 3) return dijkstra(E.filter(([p, q]) => !(p === "D" && q === "F")), "A").F - dijkstra(E, "A").F;
  if (k === 4) {
    const w = { AB: s.ab, BC: s.bc, CD: s.cd, DA: s.da, AC: s.ac, BD: s.bd }, d = (u, v) => w[u + v] ?? w[v + u];
    let best = Infinity; for (const p of [["B", "C", "D"], ["B", "D", "C"], ["C", "B", "D"], ["C", "D", "B"], ["D", "B", "C"], ["D", "C", "B"]]) { const t = d("A", p[0]) + d(p[0], p[1]) + d(p[1], p[2]) + d(p[2], "A"); if (t < best) best = t; }
    return best;
  }
  const DA = dijkstra(E, "A"), DF = dijkstra(E, "F");
  return Math.min(...["B", "C", "D", "E"].map((X) => Math.max(DA[X], DF[X])));
};
S["mat-9-rakam-sifre"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const coz = (c) => { for (let r = 0; r <= 9; r++) if ((s.u * r + s.kk) % 10 === c) return r; return NaN; }; return Number([s.c1, s.c2, s.c3, s.c4].map(coz).join("")); }
  if (k === 2) { for (let a = 0; a <= 9; a++) if ((s.q1 + 3 * a + s.q3 + 3 * s.q4 + s.q5 + s.cc) % 10 === 0) return a; return NaN; }
  if (k === 3) {
    const P = [[2, 1, 4, 3, 6, 5], [2, 3, 1, 5, 6, 4], [2, 3, 4, 1, 6, 5], [2, 3, 4, 5, 1, 6], [2, 3, 1, 5, 4, 6], [2, 1, 3, 5, 6, 4]][s.jp - 1];
    let kod = ["a", "b", "c", "d", "e", "f"], bas = kod.join("");
    for (let n = 1; n <= 100; n++) { const y = []; kod.forEach((ch, i) => { y[P[i] - 1] = ch; }); kod = y; if (kod.join("") === bas) return n; }
    return NaN;
  }
  if (k === 4) return parseInt("1" + [s.b5, s.b4, s.b3, s.b2, s.b1, s.b0].join(""), 2);
  return Number(String(s.C).split("").reverse().join("")) - s.kk;
};
S["mat-9-arama-dongu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const L = Array.from({ length: 15 }, (_, i) => s.a0 + s.st * i); let lo = 0, hi = 14, n = 0; while (lo <= hi) { const m = Math.floor((lo + hi) / 2); n++; if (L[m] === s.V) return n; if (s.V < L[m]) hi = m - 1; else lo = m + 1; } return NaN; }
  if (k === 2) { let enc = 0; for (let t = 1; t <= s.n; t++) { let lo = 1, hi = s.n, c = 0; while (lo <= hi) { const m = Math.floor((lo + hi) / 2); c++; if (m === t) break; if (t < m) hi = m - 1; else lo = m + 1; } enc = Math.max(enc, c); } return enc; }
  if (k === 3) { let c = 0; for (let i = 1; i <= s.n; i++) for (let j = i; j <= s.n; j++) c++; return c; }
  if (k === 4) { let a = s.a0, b = s.b0, n = 0; while (a < b) { a += s.p; b += s.q; n++; } return n; }
  let c = 0; for (let i = 1; i <= s.N; i++) if (i % s.m1 === 0 && i % s.m2 !== 0) c++; return c;
};
module.exports = S;
