// Matematik · questions/matematik-10-veri-trig-mutlak-iki.js için bağımsız çözümler: kişiler tek tek sayılır,
// üçgenler koordinatla kurulup ölçülür, mutlak değerli bölgeler ve kökler ince taramayla bulunur.
"use strict";
const S = {};
const say = (lo, hi, fn, adim = 1) => { const r = []; for (let i = 0; lo + i * adim <= hi + 1e-9; i++) { const x = lo + i * adim; if (fn(x)) r.push(x); } return r; };
const eq = (a, b, t = 1e-6) => Math.abs(a - b) < t;
const tek = (r) => (r.length >= 1 ? r[0] : NaN);
const liste = (gruplar) => gruplar.flatMap(([adet, o]) => Array.from({ length: adet }, () => o));
const oran = (l, fn) => (100 * l.filter(fn).length) / l.length;

S["mat-10-veri-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const d = tek(say(0, s.N, (t) => s.a + s.b + s.c + t === s.N));
    const l = liste([[s.a, { k: 1, y: 1 }], [s.b, { k: 1, y: 0 }], [s.c, { k: 0, y: 1 }], [d, { k: 0, y: 0 }]]);
    return oran(l.filter((o) => !o.y), (o) => !o.k);
  }
  if (k === 2) {
    const ya = s.m + s.n, yb = 8 * s.m + s.n, egim = (yb - ya) / 7;
    return s.y0 - (ya + egim * (s.x0 - 1));
  }
  if (k === 3) return tek(say(0, 100, (m) => eq(liste([[s.n1, s.m1], [s.n2, s.m2], [s.n3, m]]).reduce((t, p) => t + p, 0) / (s.n1 + s.n2 + s.n3), s.M)));
  if (k === 4) {
    const kurs = (ne, pe, nh, ph) => liste([[(ne * pe) / 100, 1], [ne - (ne * pe) / 100, 0], [(nh * ph) / 100, 1], [nh - (nh * ph) / 100, 0]]);
    return oran(kurs(80, s.pe, 20, s.ph), (x) => x) - oran(kurs(20, s.pe + s.u, 80, s.ph + s.w), (x) => x);
  }
  const l = [[s.t1, s.p1], [s.t2, s.p2], [360 - s.t1 - s.t2, s.p3]].flatMap(([t, p]) => { const n = (s.N * t) / 360; return liste([[(n * p) / 100, 1], [n - (n * p) / 100, 0]]); });
  return l.filter((x) => x).length;
};

const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alanP = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const nok = (r, deg) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
const aciP = (V, P, Q) => { const u = [P[0] - V[0], P[1] - V[1]], w = [Q[0] - V[0], Q[1] - V[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; };
const R3 = Math.sqrt(3);

S["mat-10-trig-yargi-iki"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [0, 0], B = [s.c, 0], C = nok(s.b, s.A), enbuyuk = Math.max(aciP(A, B, C), aciP(B, A, C), aciP(C, A, B));
    return [eq(uz(B, C), s.s1 ? s.a : s.a + s.k), eq(alanP([A, B, C]), ((s.b * s.c) / (s.s2 ? 4 : 2)) * R3), s.s3 ? enbuyuk > 90.001 : enbuyuk < 89.999];
  }
  if (k === 2) {
    // A = 30°, B = 45°: A köşesinden ve B köşesinden çıkan ışınların kesişimi; sonra a = |BC| olacak biçimde ölçekle
    const t = Math.tan(Math.PI / 6), x = 1 / (1 + t), C0 = [x, t * x], kk = s.a / uz([1, 0], C0);
    const A = [0, 0], B = [kk, 0], C = [C0[0] * kk, C0[1] * kk];
    const a = uz(B, C), b = uz(A, C), c = uz(A, B), R = (a * b * c) / (4 * alanP([A, B, C]));
    return [eq(b, s.a * Math.sqrt(s.s1 ? 2 : 3)), eq(aciP(C, A, B), s.s2 ? 105 : 95, 1e-4), eq(R, s.s3 ? s.a : s.a / 2)];
  }
  if (k === 3) {
    const der = tek(say(0.5, 89.5, () => true, 0.5).length ? [(Math.asin(s.sn / s.hp) * 180) / Math.PI] : []);
    const A = [0, 0], B = [s.c, 0], C = nok(s.b, der), cos = C[0] / s.b;
    return [eq(cos, s.s1 ? s.cs / s.hp : s.sn / s.cs), eq(alanP([A, B, C]), ((s.b * s.c * s.sn) / s.hp) / (s.s2 ? 2 : 1)), eq(uz(B, C) ** 2, s.s3 ? s.N : s.b * s.b + s.c * s.c + (2 * s.b * s.c * s.cs) / s.hp, 1e-5)];
  }
  if (k === 4) {
    const d = nok(s.b, 60), A = [0, 0], B = [s.a, 0], D = d, C = [s.a + d[0], d[1]];
    return [eq(alanP([A, B, C, D]), ((s.a * s.b) / (s.s1 ? 2 : 4)) * R3), eq(uz(B, D) ** 2, s.s2 ? s.K2 : s.U2, 1e-5), eq(uz(A, C) ** 2 - uz(B, D) ** 2, (s.s3 ? 2 : 1) * s.a * s.b, 1e-5)];
  }
  // A(0,0), B sağda, C = B'nin üstünde; D: C'den CA'ya dik, |CD| = |CA|, B'ye göre AC'nin öte yanında
  const AB = tek([s.a / Math.tan(Math.PI / 6)]), A = [0, 0], B = [AB, 0], C = [AB, s.a], u = [-(C[1] - A[1]), C[0] - A[0]], D = [C[0] + u[0], C[1] + u[1]];
  return [eq(uz(A, B), s.a * Math.sqrt(s.s1 ? 3 : 2)), eq(uz(A, D), s.s2 ? 2 * s.a * Math.SQRT2 : 4 * s.a), eq(alanP([A, B, C, D]), s.s3 ? (s.a * s.a * (4 + R3)) / 2 : s.a * s.a * (2 + R3))];
} };

// dikey dilimlerle alan: üst ve alt sınır arasındaki pozitif fark toplanır
const dilim = (ust, alt, lo, hi, n = 40000) => { const d = (hi - lo) / n; let t = 0; for (let i = 0; i < n; i++) { const x = lo + (i + 0.5) * d; t += Math.max(0, ust(x) - alt(x)) * d; } return t; };
const yuvar = (v) => Math.round(v * 1000) / 1000;

S["mat-10-mutlak-fonksiyon-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuvar(dilim(() => s.m, (x) => s.a * Math.abs(x - s.h) + s.c, s.h - 20, s.h + 20));
  if (k === 2) return yuvar(dilim((x) => s.p - Math.abs(x - s.b), (x) => Math.abs(x - s.a), s.a - 20, s.b + 20));
  if (k === 3) {
    // en kısa A–P–B yolu (yansıma ilkesi)
    let en = Infinity, yer = 0;
    for (let i = 0; i <= s.q * 100; i++) { const p = i / 100, l = Math.hypot(p, s.h1) + Math.hypot(s.q - p, s.h2); if (l < en - 1e-12) { en = l; yer = p; } }
    return yer;
  }
  if (k === 4) return Math.min(...say(0, 30, () => true, 0.5).map((x) => [s.a, s.b, s.c, s.e].reduce((t, p) => t + Math.abs(x - p), 0)));
  return say(-100, 100, (x) => eq(Math.abs(x - s.h), x / 2 + s.n)).reduce((t, x) => t + x, 0);
};
module.exports = S;
