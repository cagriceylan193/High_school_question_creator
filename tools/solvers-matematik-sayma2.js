// Matematik · AYT sayma (questions/matematik-sayma2.js) için bağımsız çözümler:
// dağıtımlar, dizilişler, sayılar, alt kümeler ve nokta seçimleri tek tek listelenip koşula uyanlar sayılır.
"use strict";
const S = {};
const dagit = (n, k, enAz) => { // n özdeş nesneyi k kişiye, her birine en az "enAz" düşecek biçimde
  const rec = (kalan, kisi) => (kisi === 1 ? (kalan >= enAz ? 1 : 0) : Array.from({ length: kalan + 1 }, (_, v) => (v >= enAz ? rec(kalan - v, kisi - 1) : 0)).reduce((a, b) => a + b, 0));
  return rec(n, k);
};
const perms = (arr) => (arr.length <= 1 ? [arr] : arr.flatMap((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p])));
const uc = (n) => { const o = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) o.push([i, j, k]); return o; };
const C = (n, r) => { let t = 1; for (let i = 0; i < r; i++) t = (t * (n - i)) / (i + 1); return Math.round(t); };

S["mat-ayt-dagitim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dagit(s.n, s.k, 0);
  if (k === 2) return dagit(s.n, s.k, 1);
  if (k === 3) return dagit(s.n, 3, 0);
  if (k === 4) return dagit(s.n, 3, 1);
  return dagit(s.n, 3, 2);
};
S["mat-ayt-kosullu-dizilis"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 5) { const ins = [...Array(s.m).fill("K"), ...Array(s.m).fill("E")].map((t, i) => t + i); return perms(ins).filter((p) => p.every((x, i) => i === 0 || x[0] !== p[i - 1][0])).length; }
  const kisiler = Array.from({ length: s.n }, (_, i) => i); const P = perms(kisiler);
  if (k === 1) return P.filter((p) => Math.abs(p.indexOf(0) - p.indexOf(1)) !== 1).length;
  if (k === 2) return P.filter((p) => p[0] !== 0 && p[p.length - 1] !== 0).length;
  if (k === 3) return P.filter((p) => p.indexOf(0) < p.indexOf(1)).length;
  return P.filter((p) => { const y = [0, 1, 2].map((x) => p.indexOf(x)); return Math.max(...y) - Math.min(...y) === 2; }).length;
};
S["mat-ayt-sayi-olusturma"] = (s) => {
  const k = s.kurgu || 1; let n = 0;
  for (let v = 100; v <= 999; v++) {
    const d = String(v).split("").map(Number); const farkli = new Set(d).size === 3;
    if (k === 1 && farkli && d.every((x) => x <= s.m) && v % 2 === 0) n++;
    if (k === 2 && farkli && d.every((x) => x <= s.m) && v % 5 === 0) n++;
    if (k === 3 && farkli && d.every((x) => x >= 1 && x <= s.m) && v > 500) n++;
    if (k === 4 && d.every((x) => x <= s.m) && v % 2 === 1) n++;
    if (k === 5 && d.every((x) => x >= 1 && x <= s.m) && d[0] < d[1] && d[1] < d[2]) n++;
  }
  return n;
};
S["mat-ayt-kombinasyon-ozellik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let n = s.b; n <= 40; n++) if (C(n, s.a) === C(n, s.b)) return n; return NaN; }
  if (k === 2) { for (let n = 2; n <= 40; n++) if (C(n, 2) === s.V) return n; return NaN; }
  if (k === 3) { let t = 0; for (let r = 0; r <= s.n; r++) t += C(s.n, r); return t; }
  if (k === 4) return C(s.n, s.r) + C(s.n, s.r + 1);
  let t = 0; for (let m = 0; m < 2 ** s.n; m++) if (m & 1) t++; return t;
};
S["mat-ayt-geometrik-sayma"] = (s) => {
  const k = s.kurgu || 1;
  // ilk k nokta doğrusal kabul edilir
  if (k === 1) return uc(s.n).filter(([a, b, c]) => !(a < s.k && b < s.k && c < s.k)).length;
  if (k === 2) { const dogrular = new Set(); for (let i = 0; i < s.n; i++) for (let j = i + 1; j < s.n; j++) dogrular.add(i < s.k && j < s.k ? "D" : i + "-" + j); return dogrular.size; }
  if (k === 3) { let t = 0; for (let a = 0; a < s.m; a++) for (let b = a + 1; b < s.m; b++) for (let c = 0; c < s.n; c++) for (let d = c + 1; d < s.n; d++) t++; return t; }
  // 4 nokta seçimleri
  let t = 0; for (let a = 0; a < s.n; a++) for (let b = a + 1; b < s.n; b++) for (let c = b + 1; c < s.n; c++) for (let d = c + 1; d < s.n; d++) t++; return t;
};
module.exports = S;
