// Matematik · Kümeler ve olasılık (questions/matematik-kumeler.js) için bağımsız çözümler:
// kümeleri elemanlarıyla kurup sayarak, olasılıkta tüm durumları tek tek listeleyerek.
"use strict";
const S = {};
// Alt kümeleri (bit maskeleriyle) tek tek sayar
const altKumeler = (n, k) => { let c = 0; for (let m = 0; m < 1 << n; m++) { let b = 0; for (let i = 0; i < n; i++) if (m & (1 << i)) b++; if (k === undefined || b === k) c++; } return c; };
// n elemandan k tanesini sırayla, tekrarsız dizme sayısı (tek tek listeleyerek)
const diz = (n, k) => { let c = 0; const kul = new Array(n).fill(false); const git = (d) => { if (d === k) { c++; return; } for (let i = 0; i < n; i++) if (!kul[i]) { kul[i] = true; git(d + 1); kul[i] = false; } }; git(0); return c; };
// Venn: kişileri 0..n-1 numaralarıyla kurar (ilk c kişi ikisinde, sonra yalnız A, sonra yalnız B)
const venn = (a, b, c) => { const A = new Set(), B = new Set(); let id = 0; for (let i = 0; i < c; i++) { A.add(id); B.add(id); id++; } for (let i = 0; i < a - c; i++) A.add(id++); for (let i = 0; i < b - c; i++) B.add(id++); return { A, B }; };
S["mat-tyt-kume-eleman-sayisi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const { A, B } = venn(s.a, s.b, s.c); return s.n - new Set([...A, ...B]).size; }
  if (k === 2) { for (let c = 0; c <= Math.min(s.a, s.b); c++) { const { A, B } = venn(s.a, s.b, c); if (new Set([...A, ...B]).size === s.u) return c; } return NaN; }
  if (k === 3) return altKumeler(s.n);
  if (k === 4) return altKumeler(s.n, 2);
  const { A, B } = venn(s.a, s.b, s.c); let t = 0; for (const e of new Set([...A, ...B])) if (A.has(e) !== B.has(e)) t++; return t;
};
S["mat-tyt-sayma-kurallari"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let c = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) for (let l = 0; l < s.c; l++) c++; return c; }
  if (k === 2) return diz(s.n, s.n);
  if (k === 3) return diz(s.n, 3);
  if (k === 4) return diz(s.n, 2);
  return altKumeler(s.n, s.k);
};
S["mat-tyt-olasilik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const torba = [...Array(s.r).fill("k"), ...Array(s.b).fill("m"), ...Array(s.g).fill("y")]; return torba.filter((t) => t === "k").length / torba.length; }
  if (k === 2) { let u = 0, t = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) { t++; if (i + j === s.s) u++; } return u / t; }
  if (k === 3) { let u = 0, t = 0; for (let m = 0; m < 1 << s.n; m++) { t++; if (m !== 0) u++; } return u / t; }
  if (k === 4) { let u = 0; for (let i = 1; i <= s.N; i++) if (i % s.k === 0) u++; return u / s.N; }
  const kutu = [...Array(s.r).fill(1), ...Array(s.b).fill(0)]; let u = 0, t = 0;
  for (let i = 0; i < kutu.length; i++) for (let j = 0; j < kutu.length; j++) if (i !== j) { t++; if (kutu[i] && kutu[j]) u++; }
  return u / t;
};
module.exports = S;
