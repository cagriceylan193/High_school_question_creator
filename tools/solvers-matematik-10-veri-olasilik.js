// Matematik · 9-10. sınıf nokta grafiği, çarkıfelek ve üç kümeli Venn (questions/matematik-10-veri-olasilik.js) için
// bağımsız çözümler: veriyi tek tek değerlere açıp sayarak, çarkta istenen dilimlerin açılarını toplayıp
// tam açıya bölerek ve Venn bölgelerini numaralı elemanlara açıp Set ile küme işlemleri yaparak.
"use strict";
const S = {};
const veri = (s) => { const d = []; for (let i = 1; i <= 5; i++) { const n = s.j === i ? 5 : s["r" + i]; for (let k = 0; k < n; k++) d.push(s.s + (i - 1) * s.h); } return d; };
S["mat-10-nokta-grafigi"] = (s) => {
  const kk = s.kurgu || 1, d = veri(s);
  if (kk === 1) return d.length;
  if (kk === 2) { const say = {}; d.forEach((v) => (say[v] = (say[v] || 0) + 1)); return +Object.keys(say).sort((a, b) => say[b] - say[a])[0]; }
  if (kk === 3) return Math.max(...d) - Math.min(...d);
  if (kk === 4) return d.filter((v) => v > s.s + 2 * s.h).length;
  return d.reduce((t, v) => t + v, 0) / d.length;
};
const dilimde = (acilar, hedef) => acilar.reduce((t, a, i) => t + (hedef(i) ? a : 0), 0) / acilar.reduce((t, a) => t + a, 0);
S["mat-10-carkifelek"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 3) { const p = dilimde([30 * s.u1, 360 - 30 * s.u1], (i) => i === 0); return p * p; }
  if (kk === 5) return dilimde(Array.from({ length: s.n }, () => 360 / s.n), (i) => (i + 1) % s.k === 0);
  const A = [30 * s.u1, 30 * s.u2, 30 * s.u3]; A.push(360 - A[0] - A[1] - A[2]);
  if (kk === 1) return dilimde(A, (i) => i === 0);
  if (kk === 2) return dilimde(A, (i) => i !== 0);
  return dilimde(A, (i) => (i + 1) % 2 === 0);
};
// Venn: bölgeleri elemanlara aç
const kumeler = (s) => {
  const A = new Set(), B = new Set(), C = new Set(), U = new Set(); let e = 0;
  const ekle = (n, ks) => { for (let i = 0; i < n; i++) { e++; U.add(e); ks.forEach((k) => k.add(e)); } };
  ekle(s.r1, [A]); ekle(s.r2, [B]); ekle(s.r3, [C]); ekle(s.r4, [A, B]); ekle(s.r5, [A, C]); ekle(s.r6, [B, C]); ekle(s.r7, [A, B, C]); ekle(s.r8, []);
  return { A, B, C, U };
};
S["mat-9-venn-uc"] = (s) => {
  const kk = s.kurgu || 1, { A, B, C, U } = kumeler(s);
  if (kk === 1) return A.size;
  if (kk === 2) return new Set([...A, ...B, ...C]).size;
  if (kk === 3) return [...A].filter((x) => B.has(x) && !C.has(x)).length;
  if (kk === 4) return [...A].filter((x) => B.has(x) && C.has(x)).length;
  return [...U].filter((x) => A.has(x) && !B.has(x) && !C.has(x)).length;
};
module.exports = S;
