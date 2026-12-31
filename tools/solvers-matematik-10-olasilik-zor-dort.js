// Matematik · 10. sınıf zor sayma ve olasılık (questions/matematik-10-olasilik-zor-dort.js) için bağımsız çözümler:
// bütün oturma düzenlerini, dizilişleri, ekipleri ve zar atışlarını tek tek listeler, uygun olanları sayar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const perm = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
const sec = (a, k) => (k === 0 ? [[]] : a.flatMap((x, i) => sec(a.slice(i + 1), k - 1).map((p) => [x, ...p])));
S["mat-10-sayma-olasilik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const n = s.n; let u = 0, t = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b) { t++; const d = Math.abs(a - b); if (d === 1 || d === n - 1) u++; } return r(u / t); }
  if (k === 2) { let red = 0, redA = 0; for (let z = 1; z <= 6; z++) { const A = z <= s.a, R = A ? s.rA : s.rB, Tt = A ? s.tA : s.tB; for (let i = 0; i < Tt; i++) { const w = 1 / (6 * Tt); if (i < R) { red += w; if (A) redA += w; } } } return r(redA / red); }
  if (k === 3) { const P = perm([...Array(s.n).keys()]); return r(P.filter((p) => p[0] === 0 && p[s.n - 1] === 1).length / P.length); }
  if (k === 4) { const T = s.n + s.m, E = sec([...Array(T).keys()], 3); return r(E.filter((e) => e.some((i) => i >= s.n)).length / E.length); }
  const Sm = [7, 8, 8, 9, 9, 10, 10, 6, 6, 5][s.ii - 1], v = [3, 2, 4, 3, 5, 4, 5, 2, 3, 1][s.ii - 1]; let t = 0, u = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === Sm) { t++; if (a === v || b === v) u++; } return r(u / t);
};
module.exports = S;
