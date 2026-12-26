// Matematik · kalan/döngü ve asal çarpan (questions/matematik-10-kalan-dongu-asal.js) için bağımsız çözümler:
// döngüler adım adım yürütülür, EBOB/EKOK/bölenler tek tek denenerek sayılır.
"use strict";
const S = {};
const bolen = (n) => { const a = []; for (let d = 1; d <= n; d++) if (n % d === 0) a.push(d); return a; };
const ebob = (a, b) => bolen(a).filter((d) => b % d === 0).pop();
const ekok = (a, b) => { let m = a; while (m % b) m += a; return m; };
const asal = (n) => bolen(n).length === 2;
const kare = (n) => bolen(n).some((d) => d * d === n);
S["mat-10-kalan-dongu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let h = s.h; for (let i = 0; i < s.n; i++) h = h === 1 ? 12 : h - 1; return h; }
  if (k === 2) { let g = s.g; for (let t = 1; t < s.n; t++) for (let i = 0; i < s.k; i++) g = g === 7 ? 1 : g + 1; return g; }
  if (k === 3) { const d = [..."k".repeat(s.p), ..."m".repeat(s.q), ..."s".repeat(s.r)]; let n = 0; for (let i = 0; i < s.n; i++) if (d[i % d.length] === "m") n++; return n; }
  if (k === 4) { let o = 1; for (let t = 0; t < s.t; t++) for (let i = 0; i < s.a; i++) o = o === s.p ? 1 : o + 1; return o; }
  const d = [s.a, s.b, s.c, s.d, s.e];
  let t = 0; for (let i = 0; i < s.n; i++) t += d[i % 5];
  return t;
};
const eq = (a, b) => Math.abs(a - b) < 1e-9;
S["mat-10-asal-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const A = 2 ** s.a1 * 3 ** s.b1 * 5 ** s.c, B = 2 ** s.a2 * 3 ** s.b2 * 7 ** s.d; return [s.Q === ebob(A, B), s.R === ekok(A, B), s.S === bolen(B).length]; }
  if (k === 2) { const G = 2 ** s.g2 * 3 ** s.g3, A = G * s.p, B = G * s.q; return [s.Q === ebob(A, B), s.R === ekok(A, B), A > 1.5 * B]; }
  if (k === 3) {
    const K = 2 ** s.a * 3 ** s.b * 5 ** s.c, M = s.s1 === 1 ? 7 ** s.e : 2 ** s.e * 3 ** s.g * 5 ** (s.e % 3);
    return [ebob(K, M) === 1, s.R === bolen(K).filter((d) => !asal(d)).length, kare(K * M)];
  }
  if (k === 4) { const A = 2 ** s.x2 * 3 ** s.x3 * s.p, B = 2 ** s.y2 * 3 ** s.y3; return [s.Q === ekok(A, B), eq(s.R, ekok(A, B) / ebob(A, B)), s.S === bolen(ebob(A, B)).length]; }
  const d = bolen(2 ** s.a * 3 ** s.b);
  return [s.R === d.length, s.S === d.filter(kare).length, s.U === d.filter((x) => x % 2).length];
} };
// açık uçlu: dolaplar tek tek değiştirilir, kutu/karo/sefer/dikdörtgen denenerek sayılır
const dolaplar = (N) => { const n = new Array(N + 1).fill(0); for (let k = 1; k <= N; k++) for (let i = k; i <= N; i += k) n[i]++; return n; };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const d = dolaplar(s.N), acik = [];
    let uc = 0;
    for (let i = 1; i <= s.N; i++) { if (d[i] % 2) acik.push(i); if (d[i] === 3) uc++; }
    return [() => d[s.m], () => acik.length, () => uc, () => acik[acik.length - 1]];
  }
  if (k === 2) {
    const g = ebob(s.A, s.B), ort = bolen(s.A).filter((x) => s.B % x === 0);
    return [() => g, () => { let n = 0; for (const t of [s.A, s.B]) for (let r = t; r > 0; r -= g) n++; return n; }, () => ort.length, () => bolen(g).filter((x) => s.C % x === 0).pop()];
  }
  if (k === 3) {
    const kenar = bolen(s.a).filter((x) => s.b % x === 0), g = kenar[kenar.length - 1];
    const m = s.b / g, n = s.a / g;
    let kose = 0;
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (i === 0 || j === 0 || i === m - 1 || j === n - 1) kose++;
    return [() => g, () => (s.a * s.b) / (g * g), () => kose, () => kenar.filter((x) => x >= 10).length];
  }
  if (k === 4) {
    const birlikte = (t, ...p) => p.every((x) => t % x === 0);
    let L = 1; while (!birlikte(L, s.a, s.b)) L++;
    let n = 0; for (let t = 0; t <= (s.B - s.S) * 60; t++) if (birlikte(t, s.a, s.b)) n++;
    let fark = 0; for (let t = 0; t < L; t++) fark += (t % s.a === 0 ? 1 : 0) - (t % s.b === 0 ? 1 : 0);
    let L3 = 1; while (!birlikte(L3, s.a, s.b, s.c)) L3++;
    return [() => L, () => n, () => fark, () => L3];
  }
  const dik = []; for (let x = 1; x * x <= s.N; x++) if (s.N % x === 0) dik.push([x, s.N / x]);
  const cevre = dik.map(([x, y]) => 2 * (x + y));
  let f = 1; while (!kare(s.N * f)) f++;
  return [() => dik.length, () => Math.max(...cevre), () => Math.min(...cevre), () => f];
};
S["yazili-mat-10-asal-bolen"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
