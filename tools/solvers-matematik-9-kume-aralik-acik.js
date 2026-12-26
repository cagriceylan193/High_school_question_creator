// Matematik · 9. sınıf kümeler ve aralıklar (questions/matematik-9-kume-aralik-acik.js) için bağımsız çözümler:
// öğrenciler tek tek küme üyeliği olan nesneler olarak kurulup sayılır; aralıklar 0,5 adımlı noktalarla taranır.
"use strict";
const S = {};
const say = (dizi, f) => dizi.filter(f).length;
// adet kadar aynı etiketli öğe
const kur = (...g) => g.flatMap(([n, etiket]) => Array.from({ length: n }, () => ({ ...etiket })));
const aralik = (v, a, b, sa, sb) => (sa ? v > a : v >= a) && (sb ? v < b : v <= b);
const tamsayi = (lo, hi, f) => { let c = 0; for (let v = lo; v <= hi; v++) if (f(v)) c++; return c; };
// uzunluk: küçük parçaların orta noktaları sayılır (uçlar tam sayı)
const uzunluk = (f, lo = -500, hi = 1000) => { let c = 0; for (let v = lo; v < hi; v++) if (f(v + 0.5)) c++; return c; };

S["mat-9-kume-iki-adim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    // tüm olası kesişim sayıları: yalnız A, yalnız B, hiçbiri negatif olmamalı
    const olur = [];
    for (let k = 0; k <= s.N; k++) if (s.F - k >= 0 && s.B - k >= 0 && s.N - (s.F + s.B - k) >= 0) olur.push(k);
    return Math.min(...olur) + Math.max(...olur);
  }
  if (kk === 2) {
    for (let k = 0; k <= Math.min(s.a, s.b); k++) {
      const u = kur([s.a - k, { g: 1 }], [s.b - k, { y: 1 }], [k, { g: 1, y: 1 }]);
      if (say(u, (x) => !!x.g !== !!x.y) === s.t) return u.length;
    }
    return NaN;
  }
  if (kk === 3) {
    for (let k = 0; k <= s.E; k++) for (let r = 0; r <= s.E - k; r++) {
      const h = s.E - k - r - s.n;
      if (h < 0) continue;
      const u = kur([k, { r: 1, h: 1 }], [r, { r: 1 }], [h, { h: 1 }], [s.n, {}]);
      if (say(u, (x) => !x.r) === s.p && say(u, (x) => !x.h) === s.q) return say(u, (x) => !!x.r !== !!x.h);
    }
    return NaN;
  }
  if (kk === 4) {
    const t = s.t, ab = s.ab - t, ac = s.ac - t, bc = s.bc - t;
    const u = kur([s.sA - ab - ac - t, { A: 1 }], [s.sB - ab - bc - t, { B: 1 }], [s.sC - ac - bc - t, { C: 1 }], [ab, { A: 1, B: 1 }], [ac, { A: 1, C: 1 }], [bc, { B: 1, C: 1 }], [t, { A: 1, B: 1, C: 1 }]);
    return say(u, (x) => (x.A || 0) + (x.B || 0) + (x.C || 0) === 1);
  }
  const u = kur([s.a, { k: 1, y: 1 }], [s.G - s.a, { k: 1 }], [s.Ly - s.a, { y: 1 }], [s.N - s.G - (s.Ly - s.a), {}]);
  return say(u, (x) => !x.k && !x.y);
};

S["mat-9-aralik-kume"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return uzunluk((v) => aralik(v, s.a, s.b) !== aralik(v, s.c, s.d), 0, 30);
  if (kk === 2) return tamsayi(-100, 200, (v) => aralik(v, s.a, s.d) && !aralik(v, s.b, s.c, true, true));
  if (kk === 3) return tamsayi(0, 300, (v) => aralik(v, s.e, s.fu) && !aralik(v, s.cl, s.ch, true) && !aralik(v, s.kl, s.kh));
  if (kk === 4) return uzunluk((v) => aralik(v, 1, s.b) && aralik(v, s.c, s.d) && !(v <= 20), 0, 300);
  for (let m = s.b + 1; m < 200; m++) for (let c = m + 1; c < 300; c++)
    if (uzunluk((v) => aralik(v, s.a, m) && aralik(v, s.b, c), 0, 310) === s.ov && uzunluk((v) => aralik(v, s.a, m) || aralik(v, s.b, c), 0, 310) === s.U) return m + c;
  return NaN;
};

// --- açık uçlu ---
const venn = (s) => {
  if (s.kurgu === 1 || !s.kurgu) {
    const u = kur([s.F - s.ab, { F: 1 }], [s.V - s.ab, { V: 1 }], [s.ab, { F: 1, V: 1 }], [s.n, {}]);
    return [() => say(u, (x) => x.F || x.V), () => say(u, (x) => x.F && x.V), () => say(u, (x) => x.F && !x.V), () => say(u, (x) => !!x.F !== !!x.V)];
  }
  if (s.kurgu === 2) {
    const u = kur([s.r1, { A: 1 }], [s.r2, { B: 1 }], [s.r3, { C: 1 }], [s.r4, { A: 1, B: 1 }], [s.r5, { A: 1, C: 1 }], [s.r6, { B: 1, C: 1 }], [s.r7, { A: 1, B: 1, C: 1 }]);
    return [() => say(u, (x) => x.A), () => say(u, (x) => (x.A || x.B) && !x.C), () => say(u, (x) => (x.A || 0) + (x.B || 0) + (x.C || 0) === 2), () => s.N - u.length];
  }
  if (s.kurgu === 3) {
    const u = kur([s.p - s.k, { A: 1 }], [s.q - s.k, { B: 1 }], [s.k, { A: 1, B: 1 }], [s.N - (s.p + s.q - s.k), {}]);
    return [() => say(u, (x) => x.A && !x.B), () => say(u, (x) => !x.A && !x.B), () => say(u, (x) => !!x.A !== !!x.B), () => say(u, (x) => !x.A)];
  }
  if (s.kurgu === 4) {
    const olur = [];
    for (let k = 0; k <= s.N; k++) if (s.A >= k && s.B >= k && s.A + s.B - k <= s.N) olur.push(k);
    return [() => Math.min(...olur), () => Math.max(...olur), () => Math.max(...olur.map((k) => s.N - (s.A + s.B - k))), () => olur.find((k) => s.N - (s.A + s.B - k) === s.h)];
  }
  const u = kur([s.k, { i: 1, t: 1 }], [s.I - s.k, { i: 1 }], [s.T - s.k, { t: 1 }], [s.N - (s.I + s.T - s.k), {}]);
  return [() => say(u, (x) => x.i && !x.t), () => say(u, (x) => !x.i && !x.t), () => (100 * say(u, (x) => x.i && x.t)) / say(u, (x) => x.t), () => say([...u, ...kur([s.m, { i: 1, t: 1 }])], (x) => x.i || x.t)];
};
S["yazili-mat-9-kume-anket"] = { parts: { 0: (s) => venn(s)[0](), 1: (s) => venn(s)[1](), 2: (s) => venn(s)[2](), 3: (s) => venn(s)[3]() } };
module.exports = S;
