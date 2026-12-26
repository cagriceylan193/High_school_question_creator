// Matematik · sayma/olasılık kalıpları (questions/matematik-10-olasilik-sayma-acik.js) için bağımsız çözümler:
// bütün kodlar, maçlar, güzergâhlar, bilet çiftleri, yollar tek tek üretilip sayılır.
"use strict";
const S = {};
const aralik = (n) => Array.from({ length: n }, (_, i) => i);
const altkumeler = (n, fn) => { for (let m = 0; m < 1 << n; m++) fn(aralik(n).filter((i) => (m >> i) & 1)); };
const kac = (n, r) => { let c = 0; altkumeler(n, (a) => { if (a.length === r) c++; }); return c; };

const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    let tum = 0, farkli = 0, a = 0;
    for (let x = 0; x < s.h; x++) for (let y = 0; y < s.h; y++) for (let i = 0; i < 1000; i++) {
      const d = [Math.floor(i / 100), Math.floor(i / 10) % 10, i % 10];
      if (new Set(d).size < 3) continue;
      tum++; if (x !== y) farkli++; if (x === 0 || y === 0) a++;
    }
    return [() => tum, () => farkli, () => a, () => tum / s.t / 60];
  }
  if (k === 2) {
    let grup = 0;
    for (let g = 0; g < s.g; g++) for (let i = 0; i < s.m; i++) for (let j = i + 1; j < s.m; j++) grup++;
    let eleme = 0; for (let n = s.t * s.g; n > 1; n /= 2) eleme += n / 2;
    let lig = 0; for (let i = 0; i < s.N; i++) for (let j = i + 1; j < s.N; j++) lig++;
    let ayni = 0; for (let yer = 1; yer < s.N; yer++) if (yer < s.m) ayni++;
    return [() => grup, () => grup + eleme, () => lig - grup - eleme, () => ayni / (s.N - 1)];
  }
  if (k === 3) {
    const yollar = [];
    for (let a = 0; a < s.p; a++) for (let b = 0; b < s.q; b++) for (let c = 0; c < s.r; c++) yollar.push([a, b, c]);
    let donus = 0; for (const g of yollar) for (const d of yollar) if (g.every((v, i) => v !== d[i])) donus++;
    return [() => yollar.length, () => donus, () => yollar.length - yollar.filter((y) => y[1] !== 0).length, () => yollar.filter((y) => y[0] === 0 || y[2] === 0).length / yollar.length];
  }
  if (k === 4) {
    const c = [];
    for (let i = 0; i < s.N; i++) for (let j = i + 1; j < s.N; j++) c.push((i < s.k ? 1 : 0) + (j < s.k ? 1 : 0));
    const oran = (fn) => c.filter(fn).length / c.length;
    return [() => c.length, () => oran((x) => x === 0), () => oran((x) => x > 0), () => oran((x) => x === 1)];
  }
  const m = [];
  for (let a = 0; a < s.c; a++) for (let b = 0; b < s.a; b++) for (let d = 0; d < s.t; d++) m.push(b < s.v && d !== 0);
  let plan = 0; for (let x = 0; x < s.a; x++) for (let y = 0; y < s.a; y++) for (let z = 0; z < s.a; z++) if (new Set([x, y, z]).size === 3) plan++;
  return [() => m.length, () => m.filter(Boolean).length, () => plan, () => m.filter((u) => !u).length / m.length];
};
S["yazili-mat-10-sayma-olasilik"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };

S["mat-10-kosullu-tablo"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // boş hücre: verilen koşullu olasılığı sağlayan tek tam sayı aranır
    const hedef = s.a / (s.a + s.c);
    let e = 0; while (Math.abs(s.a / (s.a + e) - hedef) > 1e-9) e++;
    return e / (e + s.d);
  }
  if (k === 2) {
    let m = 0, hepsi = 0;
    for (let i = 0; i < 10000; i++) {
      const M = i < s.w * 100, sira = M ? i : i - s.w * 100;
      if (sira % 100 < (M ? s.r1 : s.r2)) { hepsi++; if (M) m++; }
    }
    return m / hepsi;
  }
  if (k === 3) {
    let k1 = 0, hepsi = 0;
    for (let a = 0; a < s.r1 + s.m1; a++) {
      const kir = a < s.r1, B = [...aralik(s.r2).map(() => true), ...aralik(s.m2).map(() => false), kir];
      for (const top of B) if (top) { hepsi++; if (kir) k1++; }
    }
    return k1 / hepsi;
  }
  if (k === 4) {
    let h = 0, hepsi = 0;
    for (let i = 0; i < 100; i++) {
      const hasta = i < s.p, oran = hasta ? s.se : s.fp;
      let n = 0; for (let a = 0; a < 100; a++) for (let b = 0; b < 100; b++) if (a < oran && b < oran) n++;
      hepsi += n; if (hasta) h += n;
    }
    return h / hepsi;
  }
  const ogr = aralik(s.N).map((i) => ({ sat: i < s.M, tiy: i >= s.N - s.H - s.F && i < s.N - s.H }));
  const enAz = ogr.filter((o) => o.sat || o.tiy);
  return enAz.filter((o) => o.sat && o.tiy).length / enAz.length;
};

S["mat-10-pascal-binom"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let c = 0; altkumeler(s.n, (a) => { if (a.length === s.k || a.length === s.k + 1) c++; }); return c; }
  if (k === 2) {
    let n = s.t; const say = (m) => { let c = 0; altkumeler(m, (a) => { if (aralik(s.t).every((i) => a.includes(i))) c++; }); return c; };
    while (say(n) < s.S) n++;
    return kac(n, s.r);
  }
  if (k === 3) { let n = Math.max(s.k, s.m); while (kac(n, s.k) !== kac(n, s.m)) n++; return kac(n, s.j); }
  const satirlar = [[1]];
  while (satirlar.length < 30) { const o = satirlar[satirlar.length - 1]; satirlar.push([1, ...o.slice(1).map((v, i) => v + o[i]), 1]); }
  if (k === 4) {
    const top = (i) => satirlar[i].reduce((a, b) => a + b, 0);
    for (let a = 0; a < 20; a++) if (aralik(s.r).reduce((t, i) => t + top(a + i), 0) === s.S) return satirlar[a + s.r - 1][s.j - 1];
    return NaN;
  }
  let c = 0; altkumeler(s.n, (a) => { if (a.length >= s.k) c++; }); return c;
};
module.exports = S;
