// Matematik · Kümeler 3 (questions/matematik-kumeler3.js) için bağımsız çözümler:
// Venn bölgelerini eleman listesi olarak kurup sayarak, alt kümeleri bit maskeleriyle tek tek üreterek.
"use strict";
const S = {};
const kur = (yalnizA, ortak, yalnizB) => {
  const A = new Set(), B = new Set();
  for (let i = 0; i < yalnizA; i++) A.add("a" + i);
  for (let i = 0; i < ortak; i++) { A.add("o" + i); B.add("o" + i); }
  for (let i = 0; i < yalnizB; i++) B.add("b" + i);
  return { A, B, U: new Set([...A, ...B]) };
};
S["mat-tyt-venn"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kur(s.a - s.c, s.c, s.b - s.c).U.size;
  if (k === 2) { for (let o = 0; o <= Math.min(s.a, s.b); o++) if (kur(s.a - o, o, s.b - o).U.size === s.u) return o; return NaN; }
  if (k === 3) return s.n - kur(s.a - s.c, s.c, s.b - s.c).U.size;
  if (k === 4) { const { A, B } = kur(s.a - s.c, s.c, s.b - s.c); return [...A].filter((e) => !B.has(e)).length; }
  return kur(s.p, s.c, s.q).A.size;
};
S["mat-tyt-alt-kume"] = (s) => {
  const k = s.kurgu || 1;
  const n = s.n; let c = 0;
  for (let m = 0; m < 1 << n; m++) {
    const el = []; for (let i = 0; i < n; i++) if (m & (1 << i)) el.push(i + 1);
    if (k === 1) c++;
    else if (k === 2) { if (el.length < n) c++; }
    else if (k === 3) { if (el.includes(1)) c++; }
    else if (k === 4) { if (el.length === s.k) c++; }
    else if (el.some((e) => e % 2 === 0)) c++;
  }
  return c;
};
module.exports = S;
