// x12 veri: ilişki, artık, örneklem, aykırı değer, eksik veri, karar ve rapor kalıpları (questions/matematik-x12-veri-karar.js) için
// bağımsız çözümler: veri listesi kurulur, sayılır ya da sonuç denenerek aranır.
"use strict";
const { yuv, liste, top, ort, med, sirala, ilk, yakin } = require("./_x12-yardim.js");
const S = {};
const pay = (l) => ort(l), iki = (x, y) => liste([[1, x], [0, y]]);
const D = (m, b) => (x) => { let y = b; for (let i = 0; i < x; i++) y += m; return y; }; // adım adım toplama
S["mat-12x-veri-iliski-yargi"] = { statements: (s) => {
  const p = pay(iki(s.a, s.b)), q = pay(iki(s.c, s.d)), N = [...iki(s.a, s.b), ...iki(s.c, s.d)], k = s.kurgu || 1;
  const sayi = { 1: N.length, 2: s.a + s.b, 3: top(N), 4: N.length, 5: s.c + s.d }[k], yazan = { 1: s.a + s.b + s.c + s.d + 4 * (1 - s.s2), 2: s.a + s.b + 6 * (1 - s.s2), 3: s.a + s.c + 5 * (1 - s.s2), 4: s.a + s.b + s.c + s.d + 4 * (1 - s.s2), 5: s.c + s.d + 4 * (1 - s.s2) }[k];
  const uc = k === 2 ? (s.s3 === 1) === !yakin(p, q, 0.02) : k === 4 ? yakin(s.s3 === 1 ? (s.a + s.c) / N.length : s.a / N.length, pay(N)) : s.s3 === 1;
  return [s.s1 === 1 ? p > q : q > p, sayi === yazan, uc];
} };
S["mat-12x-veri-egilim-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1, b = (x) => x === 1;
  if (k === 1) { const f = D(-s.m, s.b); return [b(s.s1) ? f(2) < f(1) : f(2) > f(1), yakin(f(s.x), s.b - s.m * s.x + 2 * (1 - s.s2)), b(s.s3) === (30 > 8)]; }
  if (k === 2) { const f = D(s.m, s.b); return [f(4) - f(3) === (b(s.s1) ? s.m : s.b), f(1 + s.d) - f(1) === (b(s.s2) ? s.m * s.d : s.m * s.d + s.b), b(s.s3)]; }
  if (k === 3) { const e = ilk((m) => s.q + m * s.k === s.q + s.m * s.k), f = (x) => s.q + e * (x - s.p); return [e === (b(s.s1) ? s.m : s.m + 1), b(s.s2), f(s.p + 2 * s.k) === s.q + 2 * s.m * s.k + 3 * (1 - s.s3)]; }
  if (k === 4) return [b(s.s1), b(s.s2), b(s.s3)];
  const f = D(-s.m, s.b), o = f(s.x) + s.e;
  return [f(s.x) === s.b - s.m * s.x + (b(s.s1) ? 0 : s.m), b(s.s2) ? o > f(s.x) : o < f(s.x), f(1) - f(3) === (b(s.s3) ? 2 : 200) * s.m];
} };
S["mat-12x-veri-artik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return top([[2, s.y1], [5, s.y2], [8, s.y3]].map(([x, y]) => Math.abs(y - D(s.m, s.b)(x))));
  if (k === 2) return ilk((h) => D(s.m, s.b)(s.x) - h === s.e);
  if (k === 3) return D(-s.m, s.N)(3);
  if (k === 4) return sirala([[s.m1, s.b1], [s.m2, s.b2]].map(([m, b]) => Math.abs(s.g - D(m, b)(s.x))))[0];
  const f = D(s.m, s.b); return s.g1 - f(s.x1) - (s.g2 - f(s.x1 + s.d));
};
S["mat-12x-veri-orneklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ilk((x) => yakin(x / s.N, pay(iki(s.a, s.n - s.a)), 1e-9));
  if (k === 2) return ilk((x) => yakin(x / s.n, pay(iki(s.N2, s.N1 + s.N3)), 1e-9));
  if (k === 3) return ilk((x) => yakin(s.M / x, s.k / s.n, 1e-9));
  if (k === 4) return yuv(ort(iki(s.k, s.n - s.k)) * s.N * s.c);
  return yuv(ort(liste([[s.m + s.a, s.n], [s.m + s.b, s.n], [s.m - s.a - s.b, s.n]])) * s.S);
};
S["mat-12x-veri-aykiri"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(ort([...liste([[s.m, s.n]]), s.x]) - s.m);
  if (k === 2) return ort([s.a, s.b, s.c, s.d, (10 * (10 + s.e)) / 10]);
  if (k === 3) { const l = [s.p, s.p + s.q, s.g, s.P]; return ort(l) - med(l); }
  if (k === 4) return ort(sirala([s.a, s.b, s.c, s.d, s.e]).slice(1, 4));
  return ilk((o) => o * (s.n - 1) + s.x === s.n * s.m);
};
S["mat-12x-veri-eksik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ilk((x) => yakin(ort(liste([[1, s.a], [2, s.b], [3, s.c], [4, x]])), s.g), 1, 200);
  if (k === 2) return ilk((B) => yakin(ort([s.a, s.a + s.p, s.c, B, s.a + s.R]), s.O));
  if (k === 3) return ilk((x) => yakin(ort([...liste([[s.m, s.n]]), x, x]), s.m + s.t), 1, 1000, 0.5);
  if (k === 4) return ilk((x) => yakin(ort(liste([[s.o1, s.n1], [s.o2, s.n2], [x, s.n3]])), s.G), 1, 200);
  return ilk((x) => yakin(ort(sirala([s.a, s.b, s.c, s.d, x]).slice(1)), s.H), s.a, 200);
};
S["mat-12x-veri-karar"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return Math.max(...[[s.a1, s.b1], [s.a2, s.b2], [s.a3, s.b3]].map(([a, b]) => ort(liste([[a, s.w], [b, 100 - s.w]]))));
  if (k === 2) return Math.min(...[[s.c1, s.p1], [s.c2, s.p2]].map(([c, p]) => ort(liste([[c + s.z, p], [c, 100 - p]]))));
  if (k === 3) return Math.min(ort(liste([[s.b, s.q], [s.a, 100 - s.q]])), s.s);
  if (k === 4) { const l = [s.x1, s.x2, s.x3]; return yuv(Math.abs(ort(l.map((x) => s.S + s.g * x)) - ort(l.map((x) => s.h * x)))); }
  return ilk((w) => w * s.a1 + (100 - w) * s.b1 === w * s.a2 + (100 - w) * s.b2, 1, 99);
};
S["mat-12x-veri-alt-grup"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(ort(liste([[s.p1, s.n1], [s.p3, s.n3]])) - ort(liste([[s.p2, s.n2], [s.p4, s.n4]])));
  if (k === 2) return yuv(ort([s.p2, s.p4]) * (s.N / 100) - ort([s.p1, s.p3]) * (s.N / 100));
  if (k === 3) return ilk((x) => yakin(ort(liste([[s.p, x], [s.q, s.N - x]])), s.G, 1e-7), 1, s.N);
  if (k === 4) return yuv(ort(liste([[s.a1, s.n1], [s.a2, s.n2]])) - ort(liste([[s.a1 + s.r, s.m1], [s.a2 + s.r, s.m2]])));
  return yuv(ort(liste([[s.x1 - s.d, s.n2], [s.y1 - s.d, 100 - s.n2]])) - ort(liste([[s.x1, s.n1], [s.y1, 100 - s.n1]])));
};
const rapor = (s) => {
  if ((s.kurgu || 1) % 2) { const f = D(s.m, s.b), m = (f(s.x1 + s.k) - f(s.x1)) / s.k, b = f(s.x1) - m * s.x1, t = D(m, b)(s.x3); return [m, b, t, t - s.e]; }
  const A = iki((s.n1 * s.p) / 100, s.n1 - (s.n1 * s.p) / 100), B = iki((s.n2 * s.q) / 100, s.n2 - (s.n2 * s.q) / 100), p = yuv(ort(A) * 100), q = yuv(ort(B) * 100);
  return [p, q, Math.abs(p - q), yuv(ort([...A, ...B]) * s.N)];
};
S["mat-12x-yazili-veri-rapor"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => rapor(s)[i]])) };
module.exports = S;
