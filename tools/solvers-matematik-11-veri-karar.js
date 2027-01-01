// Matematik · questions/matematik-11-veri-karar.js için bağımsız çözümler: deneme, sayma, tarama ve adım adım hesap.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((t, x) => t + x, 0);
const sap = (Y, f) => top(Y.map((y, i) => Math.abs(y - f(i + 1))));
S["mat-11-veri-karar-kolay"] = (s) => {
  if (s.kurgu === 1) {
    const Y = [1, 2, 3, 4].map((i) => s.t + s.d * i), m = (k) => top(Y.map((y, i) => { const tah = y - s[k + (i + 1)]; let d = 0; while (tah + d < y) d++; while (tah - d > y) d++; return d; }));
    return [m("a"), m("b")].sort((p, q) => p - q)[0];
  }
  if (s.kurgu === 2) {
    let zarar = 0;
    for (let i = 1; i <= 5; i++) { let hazir = s.B + [12, 18, 15, 21, 24][i - 1], talep = hazir + s["e" + i]; while (hazir < talep) { zarar += s.p; hazir++; } while (hazir > talep) { zarar += s.q; hazir--; } }
    return zarar;
  }
  if (s.kurgu === 3) {
    const A = (x) => s.a * x + s.b, B = (x) => (s.a + s.g) * x + s.b + s.h, w = (s.s === 1 ? A : B)(s.x0) + s.z * s.e;
    return [A, B].map((f) => Math.abs(f(s.x0) - w)).sort((p, q) => p - q)[0];
  }
  if (s.kurgu === 4) {
    const U = [1, 2, 3, 4, 5, 6, 7].map((i) => ({ x: i, y: ((s.a * i + s.b) % 11) + 1 }));
    return U.filter((u) => !U.some((v) => v.x < u.x && v.y > u.y)).length;
  }
  { let k = 0; while (s.r + k * s.k < s.a * s.x0 + s.b) k++; return k; }
};
S["mat-11-veri-karar-orta"] = (s) => {
  if (s.kurgu === 1) { let A = s.p, B = s.q; for (let g = 1; g <= 7 * s.k; g++) { A += s.a / 7; B += s.c; } return yuv(Math.abs(A - s.p - (B - s.q) / 10), 5); }
  if (s.kurgu === 2) {
    const r = [s.r1, s.r2, s.r3], Y = r.map((e, i) => s.m * (i + 1) + s.n + e);
    let en = null;
    for (let y = -100; y <= 200; y++) { const T = [...Y, y]; if (sap(T, (x) => s.m * x + s.n) < sap(T, (x) => s.m * x + s.n + s.d)) en = y; }
    return en;
  }
  if (s.kurgu === 3) {
    const y1 = s.b, y4 = s.b + 3 * s.m, y5 = s.b + 4 * s.m + 4 * s.h, d = (yk, xk) => y1 + ((yk - y1) / (xk - 1)) * (s.X - 1);
    return yuv(Math.abs(d(y5, 5) - d(y4, 4)), 6);
  }
  if (s.kurgu === 4) { let c = 0; for (let x = s.b + 1; x < 200; x++) if (s.m * x + s.n <= 100) c++; return c; }
  {
    const P = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => ({ x: 30 + 8 * i, y: s["s" + i] ? 90 : 30 }));
    let en = 99;
    for (let t = 0; t <= 120; t++) en = Math.min(en, P.filter((p) => (p.x >= t) !== (p.y >= 60)).length);
    return en;
  }
};
S["mat-11-veri-karar-zor"] = (s) => {
  if (s.kurgu === 1) {
    const r = [s.r1, s.r2, s.r3, s.r4];
    let q = 0;
    const P = [1, 2, 3, 4, 5].map((x) => ({ x, y: s.m * x + s.n + (x === s.j ? s.o : r[q++]) }));
    const art = P.map((p) => Math.abs(p.y - s.m * p.x - s.n)), k = art.indexOf(Math.max(...art)), K = P.filter((_, i) => i !== k);
    let a = -100, b = 100;
    for (let i = 0; i < 100; i++) { const c = (a + b) / 2; if (top(K.map((p) => p.y - s.m * p.x - c)) > 0) a = c; else b = c; }
    return yuv(s.m * s.X + a, 6);
  }
  if (s.kurgu === 2) {
    const Y = [1, 2, 3, 4].map((i) => (s.w === 1 ? s.c * 2 ** i : 5 * s.c * i - 4 * s.c) + s["f" + i]);
    const M = [(x) => 5 * s.c * x - 4 * s.c, (x) => { let y = s.c; for (let i = 0; i < x; i++) y += y; return y; }];
    return (sap(Y, M[0]) < sap(Y, M[1]) ? M[0] : M[1])(s.X);
  }
  if (s.kurgu === 3) {
    const x1 = s.h - 10, x2 = s.h + 5, y1 = s.m * (s.h + 10), y2 = s.m * (s.h - 5), e = (y2 - y1) / (x2 - x1);
    return Math.max(...[s.h - s.r, s.h + s.s, s.h + Math.max(s.t, s.s + 1)].map((p) => p * yuv(y1 + e * (p - x1))));
  }
  if (s.kurgu === 4) {
    const A = (x) => (x <= s.s + s.t ? s.a * x + s.d + s.g * s.s : Infinity), B = (x) => (s.a + s.g) * x + s.d;
    return top([s.s - s.u1, s.s + s.v1, s.s + s.t + s.w1].map((x) => Math.min(A(x), B(x))));
  }
  {
    const Y = [s.y0];
    for (let x = 1; x <= 5; x++) Y.push(Y[x - 1] + (x <= s.k ? s.a : s.b));
    const eski = (x) => Y[0] + (Y[1] - Y[0]) * x, yeni = (x) => Y[5] + (Y[5] - Y[4]) * (x - 5);
    return eski(s.X) - yeni(s.X);
  }
};
S["yazili-mat-11-veri-karar"] = { parts: (() => {
  const KL = (s) => { const K = (x) => s.a * x + s.b, L = (x) => (s.a + 1) * x + s.b - s.j, Y = [1, 2, 3, 4].map((i) => (s.w === 1 ? K : L)(i) + s["r" + i]); return { K, L, SK: sap(Y, K), SL: sap(Y, L) }; };
  const isit = (s) => ({ e: (5 * s.m1 + s.n - (2 * s.m1 + s.n)) / 3, y: (5 * s.m2 + s.n - (2 * s.m2 + s.n)) / 3 });
  const art = (s) => [1, 2, 3, 4].map((i) => Math.abs(s.m * i + s.n + s["r" + i] - (s.m * i + s.n)));
  const lastik = (s, egim) => { let a = 0, b = 1000; for (let i = 0; i < 100; i++) { const c = (a + b) / 2; if (s.S + 6 - egim * c > s.S) a = c; else b = c; } return a; };
  return {
    0: (s) => yuv([() => KL(s).SK, () => s.a * (300 / 100) + s.b, () => isit(s).e, () => s.S + 6 - (6 / s.K) * s.x1, () => top(art(s)) / 4][s.kurgu - 1](), 6),
    1: (s) => yuv([() => KL(s).SL, () => (s.c * 200 + s.d - (s.c * 100 + s.d)) / 1000, () => { const { e, y } = isit(s); return s.p * e * s.H - s.p * y * s.H; }, () => lastik(s, 6 / s.K), () => Math.abs(5 * s.m + s.n + s.e5 - (5 * s.m + s.n))][s.kurgu - 1](), 6),
    2: (s) => yuv([() => { const m = KL(s); return (m.SK < m.SL ? m.K : m.L)(s.X); }, () => Math.abs(s.a * s.q + s.b - (s.c * (100 * s.q) + s.d) / 1000), () => { const { e, y } = isit(s); let ay = 0, t = 0; while (t < s.F) { t += s.p * s.H * (e - y); ay++; } return ay; }, () => { const z = s.S + 6 - (6 * s.x1) / s.Kn; return lastik(s, 6 / s.K) - lastik(s, (s.S + 6 - z) / s.x1); }, () => { let son = 0; for (let v = 0; v <= 100; v++) if ((top(art(s)) + Math.abs(s.e5) + v) / 6 <= s.T) son = v; return son; }][s.kurgu - 1](), 6),
  };
})() };
module.exports = S;
