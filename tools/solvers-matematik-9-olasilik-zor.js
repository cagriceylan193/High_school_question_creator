// Matematik · 9. sınıf zor olasılık (questions/matematik-9-olasilik-zor.js) için bağımsız çözümler: örnek uzayı
// gerçekten listeler (sıralı üçlüler, alt kümeler, 36 zar çifti, para sonuçları, kartlar) ve istenen sonuçları sayar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e12) / 1e12;
const uclu = (renk) => { let top = 0, say = 0; const out = []; for (let a = 0; a < renk.length; a++) for (let b = 0; b < renk.length; b++) for (let c = 0; c < renk.length; c++) if (a !== b && b !== c && a !== c) out.push([renk[a], renk[b], renk[c]]); return out; };
const torba = (r1, b1) => Array(r1).fill("K").concat(Array(b1).fill("M"));
const zar = (f) => { let c = 0; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (f(i, j)) c++; return c; };
const asal = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
S["mat-9-geri-koymadan-uc"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 5) { let top = 0, ic = 0; for (let a = 0; a < s.n; a++) for (let b = a + 1; b < s.n; b++) for (let c = b + 1; c < s.n; c++) { top++; if (a === 0) ic++; } return r(ic / top); }
  const L = uclu(torba(s.r, s.b));
  let say = 0;
  for (const u of L) {
    const kk = u.filter((x) => x === "K").length;
    if (k === 1 && kk === 3) say++;
    if (k === 2 && kk === 2) say++;
    if (k === 3 && u[0] === "K" && u[1] === "K" && u[2] === "M") say++;
    if (k === 4 && kk < 3) say++;
  }
  return r(say / L.length);
};
S["mat-9-iki-zar-birlesim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(zar((i, j) => i + j >= s.s || i === j) / 36);
  if (k === 2) return r(zar((i, j) => i === s.k || j === s.k || i + j === s.s) / 36);
  if (k === 3) return r(zar((i, j) => (i + j) % s.m === 0) / 36);
  if (k === 4) return r(zar((i, j) => Math.max(i, j) >= s.k) / 36);
  return r(zar((i, j) => Math.abs(i - j) === s.d) / 36);
};
S["mat-9-olasilik-karsilastirma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(Math.abs(s.r1 / s.t1 - s.r2 / s.t2));
  if (k === 2) { let z = 0; for (let i = 1; i <= 6; i++) if (i >= s.m) z++; return r(Math.abs(s.k / s.n - z / 6)); }
  if (k === 3) { let p = 0; for (let m = 0; m < 8; m++) { const t = (m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1); if (t >= s.jj) p++; } let c = 0; for (let i = 1; i <= s.n; i++) if (i % 3 === 0) c++; return r(Math.abs(p / 8 - c / s.n)); }
  if (k === 4) { let o = 0, p = 0; for (let i = 1; i <= s.n; i++) { if (i % 2) o++; if (asal(i)) p++; } return r(Math.abs(o - p) / s.n); }
  return r(Math.abs(zar((i, j) => i + j === s.s) / 36 - 1 / 6));
};
module.exports = S;
