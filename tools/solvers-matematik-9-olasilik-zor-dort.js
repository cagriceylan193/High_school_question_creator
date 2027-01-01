// Matematik · 9. sınıf zor olasılık (questions/matematik-9-olasilik-zor-dort.js) için bağımsız çözümler: her deneyin
// örnek uzayını tek tek listeler, uygun sonuçları sayar ve olasılığı uygun / tüm biçiminde hesaplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
S["mat-9-bagimsiz-olasilik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let u = 0, t = 0; for (let i = 0; i < s.n; i++) for (let j = 0; j < s.n; j++) { t++; if (i < s.r && j < s.r) u++; } return r(u / t); }
  if (k === 2) { const B = [...Array(s.r).fill("K"), ...Array(s.b).fill("M")]; let u = 0, t = 0; for (let i = 0; i < B.length; i++) for (let j = 0; j < B.length; j++) if (i !== j) { t++; if (B[i] !== B[j]) u++; } return r(u / t); }
  if (k === 3) { let u = 0, t = 0; for (let i = 0; i < s.b; i++) for (let j = 0; j < s.b; j++) for (let l = 0; l < s.b; l++) { t++; if (i >= s.a && j >= s.a && l >= s.a) u++; } return r(u / t); }
  if (k === 4) { const a = [2, 2, 3, 3, 2, 4][s.ip - 1], b = [3, 5, 4, 5, 7, 6][s.ip - 1], N = [20, 24, 30, 36, 40, 48][s.iN - 1]; let u = 0; for (let i = 1; i <= N; i++) if (i % a === 0 || i % b === 0) u++; return r(u / N); }
  const n1 = [4, 4, 6, 4, 6, 8, 6][s.ij - 1], n2 = [6, 8, 8, 12, 6, 12, 12][s.ij - 1]; let u = 0; for (let i = 1; i <= n1; i++) for (let j = 1; j <= n2; j++) if (i === 1 || j === 1) u++; return r(u / (n1 * n2));
};
module.exports = S;
