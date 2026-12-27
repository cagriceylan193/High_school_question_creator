// questions/matematik-9-kati-kume-alti.js için bağımsız çözümler: yüzeyler birim kare/küp sayılarak,
// su aktarma adım adım, kümeler tek tek kurulup taranarak denetlenir.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const say = (l, p) => l.filter(p).length;
// 3B birim küp kümesinin dış yüz sayısı (taban hariç isteğe bağlı)
const yuzler = (hucre, tabanHaric) => { const K = new Set(hucre.map((c) => c.join())); let n = 0;
  for (const [x, y, z] of hucre) for (const [a, b, c] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { if (tabanHaric && c === -1 && z === 0) continue; if (!K.has([x + a, y + b, z + c].join())) n++; }
  return n; };

S["mat-9-kati-zor-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // K'nin yükseklik katmanlarından M'ye küçük miktarlar aktarılır
    const V = s.a * s.w * s.h; let lo = 0, hi = s.h;
    for (let i = 0; i < 60; i++) { const y = (lo + hi) / 2; if ((s.a + s.c) * s.w * y > V) hi = y; else lo = y; }
    return Math.round(lo * 1e6) / 1e6;
  }
  if (k === 2) {
    const h = [], o = Math.floor((s.a - s.b) / 2);
    for (let x = 0; x < s.a; x++) for (let y = 0; y < s.a; y++) { if (x >= o && x < o + s.b && y >= o && y < o + s.b) continue; for (let z = 0; z < s.H; z++) h.push([x, y, z]); }
    return yuzler(h, false);
  }
  if (k === 3) {
    let V = 0; for (let i = 0; i < s.h; i++) V += 3 * s.r * s.r;
    let y = 0; while (V > 1e-9) { V -= s.a * s.a; y++; }
    return s.H - y;
  }
  if (k === 4) {
    const h = []; [[s.h1, s.h2, s.h3], [s.h4, s.h5, s.h6]].forEach((r, i) => r.forEach((n, j) => { for (let z = 0; z < n; z++) h.push([j, i, z]); }));
    return yuzler(h, true) * s.e * s.e;
  }
  let su = s.a * s.b * s.h; for (let i = 0; i < s.n; i++) su += 10 ** 3;
  let ek = 0; while (su + ek * 1000 < s.a * s.b * s.H) ek++;
  return ek;
};

S["mat-9-kume-zor-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    for (let y = 0; y < 60; y++) {
      const A = s.a + y + s.dd + s.g, C = s.c + s.dd + s.e + s.g;
      if (A === C) { let n = 0; for (const [m, inAB] of [[s.a, 1], [s.b, 1], [s.c, 0], [y, 1], [s.dd, 1], [s.e, 1], [s.g, 1]]) if (inAB) n += m; return n; }
    }
    return NaN;
  }
  if (k === 2) {
    // bölgeler: yalnız (a,b,c), ikili (ab,ac,bc), üçlü t
    let en = -1;
    for (let t = 0; t <= Math.min(s.a, s.b, s.c); t++) for (let ab = 0; ab <= s.a - t; ab++) for (let ac = 0; ac <= s.a - t - ab; ac++) {
      for (let bc = 0; bc <= Math.min(s.b - t - ab, s.c - t - ac); bc++) {
        const n = (s.a - t - ab - ac) + (s.b - t - ab - bc) + (s.c - t - ac - bc) + ab + ac + bc + t;
        if (n === s.N) { en = Math.max(en, t); }
      }
    }
    return en;
  }
  if (k === 3) {
    const B = seq(1, s.m), A = B.filter((x) => x % s.d === 0); let n = 0;
    for (let mask = 0; mask < 1 << B.length; mask++) { const C = B.filter((_, i) => mask & (1 << i)); if (A.every((x) => C.includes(x)) && C.length !== A.length && C.length !== B.length) n++; }
    return n;
  }
  if (k === 4) {
    for (let c = 0; c < 40; c++) { const B = seq(1, s.b), C = seq(s.b - s.t + 1, s.b - s.t + c), U = new Set([...B, ...C]); if (say(B, (x) => C.includes(x)) !== s.t) continue; let n = 0; for (let i = 0; i < s.p; i++) n += U.size; if (n === s.N) return c; }
    return NaN;
  }
  for (let m = s.c - 1; m > s.c - 40; m--) {
    const A = seq(m, m + s.G), B = seq(s.c, s.e);
    if (say(A, (x) => B.includes(x)) === s.k) return new Set([...A, ...B]).size;
  }
  return NaN;
};

S["mat-9-kume-yargi-alti"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const E = []; [[s.a, 1, 0, 0], [s.b, 0, 1, 0], [s.c, 0, 0, 1], [s.ab, 1, 1, 0], [s.ac, 1, 0, 1], [s.bc, 0, 1, 1], [s.g, 1, 1, 1], [s.o, 0, 0, 0]].forEach(([n, A, B, C]) => { for (let i = 0; i < n; i++) E.push({ A, B, C }); });
    const bir = say(E, (x) => x.A + x.B + x.C === 1), cok = say(E, (x) => x.A + x.B + x.C >= 2);
    return [say(E, (x) => !x.A) === s.N, s.q === 1 ? bir > cok : !(bir > cok), say(E, (x) => x.A && x.B && !x.C) === s.M];
  }
  if (k === 2) {
    const X = seq(0, s.n * 2).map((i) => i / 2), A = (x) => x > s.p && x <= s.q, T = X.filter((x) => !A(x));
    const ozet = s.s1 === 1 ? (x) => x <= s.p || x > s.q : (x) => x < s.p || x >= s.q;
    return [T.join() === X.filter(ozet).join(), say(seq(0, s.n), (x) => !A(x)) === s.N, s.s3 === 1 ? A(s.q) : !A(s.q)];
  }
  if (k === 3) {
    const A = seq(1, s.m), B = seq(s.ilk, s.son), AB = [], BA = [];
    A.forEach((a) => B.forEach((b) => AB.push(a + "," + b))); B.forEach((b) => A.forEach((a) => BA.push(b + "," + a)));
    return [AB.length === s.N, BA.includes(s.P + "," + s.Q), say(AB, (p) => BA.includes(p)) === s.M];
  }
  if (k === 4) {
    const A = seq(s.b, s.b + s.n - 1), P = seq(0, (1 << s.n) - 1).map((m) => A.filter((_, i) => m & (1 << i)));
    return [P.length === s.N, say(P, (p) => p.includes(s.e)) === s.M, say(P, (p) => p.length >= 2) === s.R];
  }
  const M = seq(1, 6).filter((i) => s["e" + i]), Sk = seq(1, 6).filter((i) => s["f" + i]), alt = Sk.every((i) => M.includes(i));
  return [say(M, (i) => !Sk.includes(i)) === s.N, say(seq(1, 6), (i) => !M.includes(i) && !Sk.includes(i)) === s.M, s.q === 1 ? alt : !alt];
} };

module.exports = S;
