// Matematik · Sayma ve olasılık 2 (questions/matematik-sayma.js) için bağımsız çözümler:
// bütün sıralamaları, seçimleri ve sonuçları tek tek listeleyip sayar; olasılıkları sayımlardan kesir olarak bulur.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 100000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-12) return p / q; } return v; };
const siralar = (arr) => { if (arr.length <= 1) return [arr.slice()]; const out = []; arr.forEach((v, i) => { for (const r of siralar(arr.slice(0, i).concat(arr.slice(i + 1)))) out.push([v, ...r]); }); return out; };
const altKumeler = (n, r) => { const out = []; const f = (bas, sec) => { if (sec.length === r) { out.push(sec.slice()); return; } for (let i = bas; i < n; i++) { sec.push(i); f(i + 1, sec); sec.pop(); } }; f(0, []); return out; };
const benzersiz = (lst) => new Set(lst.map((x) => x.join(","))).size;
const sirali = (n, r) => { let c = 0; const f = (kul, d) => { if (d === r) { c++; return; } for (let i = 0; i < n; i++) if (!kul[i]) { kul[i] = 1; f(kul, d + 1); kul[i] = 0; } }; f([], 0); return c; };
S["mat-tyt-permutasyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return siralar([...Array(s.n).keys()]).length;
  if (k === 2) return sirali(s.n, s.r);
  if (k === 3) { let c = 0; for (let a = 1; a <= s.k; a++) for (let b = 1; b <= s.k; b++) for (let d = 1; d <= s.k; d++) if (a !== b && b !== d && a !== d) c++; return c; }
  if (k === 4) return siralar([...Array(s.n).keys()]).filter((p) => Math.abs(p.indexOf(0) - p.indexOf(1)) === 1).length;
  // yuvarlak masa: dönmeyle aynı olanları tek say
  const kanon = (p) => { const i = p.indexOf(0); return p.slice(i).concat(p.slice(0, i)).join(","); };
  return new Set(siralar([...Array(s.n).keys()]).map(kanon)).size;
};
S["mat-tyt-tekrarli-permutasyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return benzersiz(siralar([...Array(s.a).fill("A"), ...Array(s.b).fill("B"), ...Array(s.c).fill("C")]));
  if (k === 2) return benzersiz(siralar([...Array(s.p).fill(1), ...Array(s.q).fill(2)]));
  if (k === 3) { const yol = (x, y) => (x === 0 || y === 0 ? 1 : yol(x - 1, y) + yol(x, y - 1)); return yol(s.m, s.k); }
  if (k === 4) return benzersiz(siralar([...Array(s.r).fill("K"), ...Array(s.g).fill("M"), ...Array(s.y).fill("S")]));
  return new Set(siralar([0, ...Array(s.p).fill(1), ...Array(s.q).fill(2)]).filter((p) => p[0] !== 0).map((p) => p.join(""))).size;
};
S["mat-tyt-kombinasyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return altKumeler(s.n, s.r).length;
  if (k === 2) return altKumeler(s.n, s.r).filter((a) => a.includes(0)).length;
  if (k === 3) return altKumeler(s.n, 2).length;
  if (k === 4) return altKumeler(s.n, 3).length;
  return altKumeler(s.k, s.a).length * altKumeler(s.e, s.b).length;
};
S["mat-ayt-binom"] = (s) => {
  const k = s.kurgu || 1;
  // polinomu katsayı dizisi olarak tek tek çarparak aç
  const ac = (c, n) => { let p = [1]; for (let i = 0; i < n; i++) { const q = Array(p.length + 1).fill(0); p.forEach((v, j) => { q[j] += v * c; q[j + 1] += v; }); p = q; } return p; }; // p[j] = x^j katsayısı
  if (k === 1) return ac(1, s.n).length;
  if (k === 2) return ac(s.c, s.n).reduce((a, b) => a + b, 0);
  if (k === 3) return ac(1, s.n)[s.r];
  if (k === 4) return ac(s.c, s.n)[s.n - 1];
  return ac(s.c, s.n)[0];
};
S["mat-tyt-olasilik-3"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s.s) c++; return kesir(c / 36); }
  if (k === 2) { const top = [...Array(s.k).fill("K"), ...Array(s.m).fill("M")]; const ik = altKumeler(top.length, 2); return kesir(ik.filter(([i, j]) => top[i] === "K" && top[j] === "K").length / ik.length); }
  if (k === 3) { let c = 0; for (let m = 0; m < 2 ** s.n; m++) if (m > 0) c++; return kesir(c / 2 ** s.n); }
  if (k === 4) { let c = 0; for (let i = 1; i <= s.N; i++) if (i % 3 === 0 || i % 5 === 0) c++; return kesir(c / s.N); }
  const ik = altKumeler(s.N, 2); return kesir(ik.filter(([i, j]) => (i + 1 + j + 1) % 2 === 0).length / ik.length);
};
S["mat-tyt-sayma-problem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let c = 0; for (let a = 0; a < s.m; a++) for (let b = 0; b < s.n; b++) for (let b2 = 0; b2 < s.n; b2++) for (let a2 = 0; a2 < s.m; a2++) if (a2 !== a && b2 !== b) c++; return c; }
  if (k === 2) { let c = 0; for (let g = 0; g < s.g; g++) for (let p = 0; p < s.p; p++) for (let a = 0; a < s.a; a++) c++; return c; }
  if (k === 3) return sirali(10, s.L);
  if (k === 4) return s.h ** 2 * 10 ** s.d;
  const kitap = [...Array(s.m).keys()].map((i) => "M" + i).concat([...Array(s.f).keys()].map((i) => "F" + i));
  return siralar(kitap).filter((p) => { const t = p.map((x) => x[0]).join(""); return /^M+F+$|^F+M+$/.test(t); }).length;
};
S["mat-tyt-kosullu-olasilik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kesir(s.gk / (s.gk + s.ge));
  if (k === 2) { const b = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((z) => z > s.v); return kesir(b.filter((z) => z % 2 === 0).length / b.length); }
  if (k === 3) { let ens = 0, hep = 0; for (let m = 0; m < 2 ** s.n; m++) { if (m > 0) { ens++; if (m === 2 ** s.n - 1) hep++; } } return kesir(hep / ens); }
  if (k === 4) { const top = [...Array(s.k).fill("K"), ...Array(s.m).fill("B")]; let ilkK = 0, ikisiK = 0; for (let i = 0; i < top.length; i++) for (let j = 0; j < top.length; j++) if (i !== j && top[i] === "K") { ilkK++; if (top[j] === "K") ikisiK++; } return kesir(ikisiK / ilkK); }
  return kesir(s.c / s.a);
};
S["mat-tyt-faktoriyel-2"] = (s) => {
  const k = s.kurgu || 1;
  const f = (n) => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
  if (k === 1) return Number(f(s.n) / f(s.n - 2));
  if (k === 2) return Number((f(s.n + 1) + f(s.n)) / f(s.n));
  if (k === 3) { const t = f(s.n).toString(); return t.length - t.replace(/0+$/, "").length; }
  if (k === 4) return Number(f(s.n));
  for (let n = 2; n < 100; n++) if (f(n) / f(n - 2) === BigInt(s.P)) return n; return NaN;
};
module.exports = S;
