// x12 hazır veri okuma kalıpları (questions/matematik-x12-veri-okuma.js) için bağımsız çözümler: veri listesi kurulup sayılır.
"use strict";
const { yuv, liste, top, ort, sirala, med, ceyrek, ilk, yakin } = require("./_x12-yardim.js");
const S = {};
// beş sayıdan, çeyrekleri bu sayılar olan 11 elemanlı liste
const bes = (m, a, b, c, d) => { const q = [m, m + a, m + a + b, m + a + b + c, m + a + b + c + d]; return [q[0], q[0], q[1], q[1], q[2], q[2], q[2], q[3], q[3], q[4], q[4]]; };
S["mat-12x-veri-kutu-oku"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const c = ceyrek(bes(s.m, s.a, s.b, s.c, s.d)); return c[2] - c[0]; }
  if (k === 2) return med(bes(s.m2, s.a2, s.b2, s.c2, s.d2)) - med(bes(s.m1, s.a1, s.b1, s.c1, s.d1));
  if (k === 3) return liste([[0, s.k * 2], [1, s.k * 6]]).filter((x) => x < 1).length;
  if (k === 4) return ilk((n) => n - s.m === s.R);
  const c = ceyrek([s.x1, s.x2, s.x3, s.x4, s.x5, s.x6, s.x7]); return c[2] - c[0];
};
S["mat-12x-veri-agirlikli"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(ort(liste([[s.p, s.n1], [s.q, s.n2]])));
  if (k === 2) return yuv(ort(liste([[0, s.a0], [1, s.a1], [2, s.a2], [3, s.a3], [4, s.a4]])));
  if (k === 3) return yuv(ort(liste([[s.w1, s.E1 * s.n1], [s.w2, s.E2 * s.n2]])));
  if (k === 4) return yuv(ort(liste([[s.a, s.w1], [s.b, s.w2], [s.c, s.w3]])));
  return ilk((y) => yakin(ort(liste([[s.p, s.n1], [y, s.n2]])), s.g));
};
S["mat-12x-veri-iki-yonlu"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const l = liste([[1, s.a], [0, s.N1 - s.a]]); return yuv(ort(l) * 100); }
  if (k === 2) return ilk((x) => s.a + s.b + s.c + x === s.T);
  if (k === 3) return yuv(100 * ort(liste([[1, s.a], [0, s.b]])) - 100 * ort(liste([[1, s.c], [0, s.d]])));
  if (k === 4) return ort(liste([[1, s.a], [0, s.c]]));
  return ilk((x) => yakin(x / s.n2, s.a / s.n1, 1e-9));
};
S["mat-12x-veri-egilim-tahmin"] = (s) => {
  const k = s.kurgu || 1, d = (m, b) => (x) => { let y = b; for (let i = 0; i < x; i++) y += m; return y; };
  if (k === 1) return d(s.m, s.b)(s.x);
  if (k === 2) return ilk((m) => s.y1 + m * (s.x2 - s.x1) === s.y2);
  if (k === 3) return d(-s.m, s.b)(s.h);
  if (k === 4) return ilk((x) => d(s.m, s.b)(x) === s.H);
  return s.g - d(s.m, s.b)(s.x);
};
S["mat-12x-veri-histogram"] = (s) => {
  const k = s.kurgu || 1, L = (d) => liste([[d[0], s.a], [d[1], s.b], [d[2], s.c], [d[3], s.d], [d[4], s.e]]);
  if (k === 1) { const l = L([5, 15, 25, 35, 45]); return yuv((100 * l.filter((x) => x >= 30).length) / l.length); }
  if (k === 2) return yuv(ort(L([5, 15, 25, 35, 45])));
  if (k === 3) return med(L([65, 70, 75, 80, 85]));
  if (k === 4) { let p = 100; for (const x of [s.p1, s.p2, s.p3]) p -= x; return yuv(p * (s.N / 100)); }
  return yuv(ort(liste([[20, s.a], [40, s.b], [60, s.c], [80, s.d]])));
};
const oz = (l) => { const q = sirala(l), c = ceyrek(l); return { o: c[1], i: c[2] - c[0], r: q[q.length - 1] - q[0], q1: c[0], q3: c[2] }; };
S["mat-12x-veri-dagilim-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1, sec = (b, p, q) => (b === 1 ? p : q);
  if (k <= 2) {
    const A = oz(bes(s.m1, s.a1, s.b1, s.c1, s.d1)), B = oz(bes(s.m2, s.a2, s.b2, s.c2, s.d2));
    if (k === 1) return [sec(s.s1, A.o < B.o, B.o < A.o), sec(s.s2, A.i < B.i, B.i < A.i), sec(s.s3, A.r > B.r, B.r > A.r)];
    return [sec(s.s1, s.N / 4, s.N / 2) === s.N * 0.25, B.q1 === s.m2 + s.a2 + 1 - s.s2, sec(s.s3, A.o > B.o, B.o > A.o)];
  }
  if (k === 3) {
    const A = liste([[1, s.p1], [2, s.p2], [3, s.p3], [4, s.p4]]), B = liste([[1, s.q1], [2, s.q2], [3, s.q3], [4, s.q4]]), say = (l, x) => l.filter((y) => y === x).length;
    const tepe = [1, 2, 3, 4].reduce((e, x) => (say(A, x) > say(A, e) ? x : e), 1), uc = (l) => l.filter((x) => x >= 3).length;
    return [sec(s.s1, ort(A) > ort(B), ort(B) > ort(A)), tepe === sec(s.s2, 3, s.p3), sec(s.s3, uc(A) > uc(B), uc(B) > uc(A))];
  }
  if (k === 4) {
    const mak = (m, d) => [m, m, m, m - d, m + d, m - 1, m - 1, m + 1, m + 1], A = mak(s.M, s.a), B = mak(s.M2, s.b), r = (l) => Math.max(...l) - Math.min(...l);
    return [sec(s.s1, r(A) < r(B), r(B) < r(A)), yakin(ort(A), s.M + 1 - s.s2), r(B) === sec(s.s3, 2 * s.b, s.b)];
  }
  const L = liste([[1, s.a], [3, s.b], [5, s.c], [7, s.d], [9, s.e]]);
  return [L.length === s.N + 2 * (1 - s.s1), L.filter((x) => x < 6).length === sec(s.s2, s.a + s.b + s.c, s.a + s.b), s.s3 === 1];
} };
module.exports = S;
