// Matematik · 10-11. sınıf grafikten bileşke ve boyama (questions/matematik-11-bileske-boyama.js) için bağımsız çözümler:
// grafikleri (x, y) nokta listesi olarak kurup değerleri arayarak okuyarak ve bütün renk atamalarını tek tek deneyip
// komşuluk koşulunu sağlayanları sayarak.
"use strict";
const S = {};
const nokta = (s, h) => [0, 1, 2, 3, 4, 5, 6].map((i) => [i, s[h + i]]);
const oku = (P, x) => P.find((p) => p[0] === x)[1];
S["mat-11-bileske-grafik"] = (s) => {
  const kk = s.kurgu || 1, f = nokta(s, "f"), g = nokta(s, "g");
  if (kk === 1) return oku(f, oku(g, s.a));
  if (kk === 2) return oku(g, oku(f, s.a));
  if (kk === 3) return oku(f, oku(f, s.a));
  if (kk === 4) { const q = [s.u]; [s.e1, s.e2, s.e3, s.e4].forEach((e) => q.push(q[q.length - 1] + e)); const c = q[s.a]; return q.findIndex((y) => y === c); }
  return f.filter(([x, y]) => oku(g, x) === y).length;
};
const say = (n, k, komsu) => { let t = 0; const r = Array(n).fill(0); const dene = (i) => { if (i === n) { t++; return; } for (let c = 0; c < k; c++) { r[i] = c; if (komsu.every(([a, b]) => !(Math.max(a, b) === i && r[a] === r[b]))) dene(i + 1); } }; dene(0); return t; };
S["mat-10-boyama"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return say(3, s.k, [[0, 1], [1, 2]]);
  if (kk === 2) return say(4, s.k, [[0, 1], [1, 2], [2, 3]]);
  if (kk === 3) return say(3, s.k, [[0, 1], [1, 2], [0, 2]]);
  if (kk === 4) return say(4, s.k, [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [1, 3]]);
  return say(4, s.k, [[0, 1], [1, 2], [2, 3], [3, 0]]);
};
module.exports = S;
