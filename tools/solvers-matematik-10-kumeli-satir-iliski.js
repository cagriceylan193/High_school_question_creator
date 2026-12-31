// Matematik · 10. sınıf iki kategorik değişken (questions/matematik-10-kumeli-satir-iliski.js) için bağımsız çözümler:
// her kurguda kişileri (ya da parçaları) gruplarıyla tek tek bir diziye koyar, koşula uyanları sayar ve oranı bölerek
// bulur; eksik hücreyi oranlar eşit olana dek tarayarak arar.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kisiler = (gruplar) => { const L = []; gruplar.forEach(([g, kat]) => kat.forEach(([k, n]) => { for (let i = 0; i < n; i++) L.push({ g, k }); })); return L; };
const oran = (L, kosul, olay) => { const K = L.filter(kosul); return (100 * K.filter(olay).length) / K.length; };
S["mat-10-kumeli-sutun"] = (s) => {
  const kk = s.kurgu || 1;
  const S1 = [20, 25, 50][s.j1 - 1], k3 = S1 - s.k1 - s.k2;
  if (kk === 2) { const T = [20, 25, 50][s.t - 1], e2 = T - s.k2; const L = kisiler([["s", [["b", s.k1], ["m", s.k2], ["k", k3]]], ["a", [["b", s.e1], ["m", e2], ["k", s.e3]]]]); return yuv(oran(L, (p) => p.k === "m", (p) => p.g === "s")); }
  if (kk === 4) { const e2 = s.m * s.k2; for (let x = 1; x <= 200; x++) if (Math.abs(x / e2 - s.k1 / s.k2) < 1e-12) return x; return NaN; }
  const S2 = [20, 25, 50][s.j2 - 1], e3 = S2 - s.e1 - s.e2;
  const L = kisiler([["A", [["1", s.k1], ["2", s.k2], ["3", k3]]], ["B", [["1", s.e1], ["2", s.e2], ["3", e3]]]]);
  if (kk === 1) return yuv(oran(L, (p) => p.g === "A", (p) => p.k === "1"));
  if (kk === 3) return yuv(oran(L, (p) => p.g === "A", (p) => p.k === "1") - oran(L, (p) => p.g === "B", (p) => p.k === "1"));
  return yuv(oran(L, () => true, (p) => p.k === "1"));
};
S["mat-10-satir-yuzde"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 3) { const T = [20, 25, 50][s.t - 1], c = T - s.a; const L = kisiler([["kurs", [["g", s.a], ["k", s.b]]], ["yok", [["g", c], ["k", s.d]]]]); return yuv(oran(L, (p) => p.k === "g", (p) => p.g === "kurs")); }
  if (kk === 4) { const p = 5 * s.i, a = (p * 20 * s.m) / 100; for (let n = 1; n <= 1000; n++) if (Math.abs((100 * a) / n - p) < 1e-9) return n; return NaN; }
  if (kk === 5) { const p = 10 * s.ii, q = 10 * s.jj, n1 = 10 * s.m1, n2 = 10 * s.m2; const L = kisiler([["k", [["s", (p * n1) / 100], ["a", n1 - (p * n1) / 100]]], ["e", [["s", (q * n2) / 100], ["a", n2 - (q * n2) / 100]]]]); return yuv(oran(L, () => true, (x) => x.k === "s")); }
  const p = 5 * s.i, q = 5 * s.ii, n1 = 20 * s.m1, n2 = 20 * s.m2;
  const L = kisiler([["1", [["e", (p * n1) / 100], ["h", n1 - (p * n1) / 100]]], ["2", [["e", (q * n2) / 100], ["h", n2 - (q * n2) / 100]]]]);
  if (kk === 1) return L.filter((x) => x.g === "1" && x.k === "e").length;
  return L.filter((x) => x.k === "e").length;
};
S["mat-10-iliski-eksik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const b = s.m * s.a; for (let x = 1; x <= 500; x++) if (Math.abs(s.c / (s.c + x) - s.a / (s.a + b)) < 1e-12) return x; return NaN; }
  if (kk === 2) { const p = 5 * s.i, q = 5 * s.ii; const L = kisiler([["k", [["e", p], ["h", 100 - p]]], ["r", [["e", q], ["h", 100 - q]]]]); return yuv(Math.abs(oran(L, (x) => x.g === "k", (x) => x.k === "e") - oran(L, (x) => x.g === "r", (x) => x.k === "e"))); }
  if (kk === 3) { const n1 = s.r * s.a, n2 = s.m * n1; for (let x = 0; x <= n2; x++) if (Math.abs(x / n2 - s.a / n1) < 1e-12) return x; return NaN; }
  if (kk === 4) { const T1 = [20, 25, 50][s.t1 - 1], T2 = [20, 25, 50][s.t2 - 1]; const L = kisiler([["1", [["r", s.a], ["m", T1 - s.a]]], ["2", [["r", s.c], ["m", T2 - s.c]]]]); return yuv(oran(L, (x) => x.g === "1", (x) => x.k === "r") - oran(L, (x) => x.g === "2", (x) => x.k === "r")); }
  const nA = 100 * s.u, nB = 100 * s.w; const L = kisiler([["A", [["k", (s.i * nA) / 100], ["s", nA - (s.i * nA) / 100]]], ["B", [["k", (s.ii * nB) / 100], ["s", nB - (s.ii * nB) / 100]]]]);
  return L.filter((x) => x.k === "k").length;
};
module.exports = S;
