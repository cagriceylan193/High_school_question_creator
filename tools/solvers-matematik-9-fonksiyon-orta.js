// Matematik 9 · grafik yorumlama, doğrusal model ve fonksiyon yargıları (questions/matematik-9-fonksiyon-orta.js) için
// bağımsız çözümler: grafikler köşe noktalarından kurulup ince adımlarla taranır, modeller ölçümlerden yeniden bulunur.
"use strict";
const S = {};
const lin = (pts) => (x) => { for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i]; if (x >= a - 1e-9 && x <= c + 1e-9) return b + ((d - b) * (x - a)) / (c - a); } return NaN; };
const tara = (a, b, ad = 0.125) => Array.from({ length: Math.round((b - a) / ad) + 1 }, (_, i) => a + i * ad);
const ara = (f, lo, hi) => { for (let v = lo; v <= hi; v++) if (f(v)) return v; return NaN; };

S["mat-9-grafik-yorum"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = lin([[-4, s.p], [-2, s.q], [0, s.r], [2, s.s], [4, s.t]]); return f(f(s.a)) + f(s.b); }
  if (k === 2) {
    const z1 = s.z1, g = s.g, h = s.h, z2 = z1 + 2 * g, z3 = z2 + 2 * h;
    const f = lin([[z1 - 1, s.k - 2], [z1 + g, s.k + 2 * g], [z2 + h, s.k - 2 * h], [z3 + 1, s.k + 2]]);
    return tara(z1 - 1, z3 + 1).filter((x) => Math.abs(f(x) - s.k) < 1e-9).reduce((a, b) => a + b, 0);
  }
  if (k === 3) {
    const f = lin([[s.a, s.p], [s.m, s.q], [s.b, s.r]]), ys = tara(s.a, s.b, 1 / 64).slice(0, -1).map(f);
    let n = 0; for (let y = -20; y <= 20; y++) if (y >= Math.min(...ys) - 1e-9 && y <= Math.max(...ys) + 1e-9) n++;
    return n;
  }
  if (k === 4) {
    const w = [s.w1, s.w2, s.w3, s.w4, s.w5], h = [5, 2, 4, 4, 1, 3]; let t = 0; const pts = h.map((y, i) => { const p = [t, y]; t += w[i] || 0; return p; });
    const f = lin(pts); let n = 0; for (let x = 0; x < t; x += 0.5) if (f(x + 0.5) < f(x) - 1e-9) n += 0.5;
    return n;
  }
  const A = lin([[0, s.a0], [2, s.a1], [4, s.a2], [6, s.a3]]);
  return Math.max(...tara(0, 6).map((x) => A(x) - (s.c + s.e * x)));
};

S["mat-9-dogrusal-kurma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    for (let m = 1; m <= 40; m++) { const F = s.C1 - m * s.n1; if (F + m * s.n2 === s.C2) return F + m * s.N; }
    return NaN;
  }
  if (k === 2) { const e = (s.y2 - s.y1) / (s.g2 - s.g1); return ara((g) => Math.abs(s.y1 + e * (g - s.g1) - s.H) < 1e-9, 1, 500); }
  if (k === 3) { const e = (s.P1 - s.P2) / (s.t2 - s.t1); return ara((d) => Math.abs(s.P2 - e * d) < 1e-9, 0, 2000); }
  if (k === 4) { const e = (s.y2 - s.y1) / (s.b - s.a); let T = s.y1; for (let t = s.a; t > 0; t--) T -= e; return T; }
  const e = (s.y2 - s.y1) / (s.k2 - s.k1); return ara((d) => Math.abs(s.y1 + e * (d - s.k1) - s.PP) < 1e-9, 0, 500);
};

S["mat-9-fonksiyon-tek-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  const dikey = (pts) => { // pts: (x, y) köşeleri; bir x için kaç parça geçiyor
    let cok = false;
    for (let x = -100.5; x <= 100; x += 0.5) { const ys = new Set(); for (let i = 1; i < pts.length; i++) { const [a, b] = pts[i - 1], [c, d] = pts[i]; if (x >= Math.min(a, c) && x <= Math.max(a, c) && a !== c) ys.add(Math.round((b + ((d - b) * (x - a)) / (c - a)) * 1000)); } if (ys.size > 1) cok = true; }
    return cok;
  };
  if (k === 1) {
    const h = s.h, m = s.m, n = s.n;
    const G = { K: [[14, 86], [34 + 4 * h, 74 - 6 * m], [62, 46 - 4 * m], [84, 20]], L: [[82, 18], [36, 40 + 3 * n], [22 + 4 * h, 54], [36, 68 - 3 * n], [82, 90]], M: [[12, 18], [48 + 8 * h, 82 - 4 * n], [84, 22 + 4 * m]] };
    const fonk = (p) => !dikey(p);
    const birebir = (p) => fonk(p) && p.slice(1).every((q, i) => Math.sign(q[1] - p[i][1]) === Math.sign(p[1][1] - p[0][1]));
    return [fonk(G[s.s1 ? "K" : "L"]), birebir(G[s.s2 ? "K" : "M"]), dikey(G[s.s3 ? "L" : "M"])];
  }
  if (k === 2) {
    const f = { 1: s.i1, 2: s.i2, 3: s.i3, 4: s.i4 }, im = new Set(Object.values(f));
    return [f[1] + f[3] === s.S, im.size === 4, im.size === s.W];
  }
  if (k === 3) {
    const xs = [-3, -2, -1, 0, 1, 2, 3], ys = xs.map((x) => (x - s.h) ** 2 - s.d), bb = new Set(ys).size === ys.length;
    return [ys.filter((y) => y === 0).length === s.V, s.s2 ? !bb : bb, Math.min(...ys) === s.W];
  }
  if (k === 4) {
    const f = lin([[-4, s.y0], [-1, s.y1], [2, s.y2], [4, s.y3]]), [a, b] = s.s3 ? [-1, 2] : [2, 4];
    const azalan = tara(a, b - 0.125).every((x) => f(x + 0.125) < f(x));
    return [f(s.s1 ? -1 : 2) > 0, Math.max(...tara(-4, 4).map(f)) === s.V, azalan];
  }
  const kl = [0, 1, 2, 3].map((i) => (s.o + i) % s.m).concat(s.o % s.m), cift = kl.map((c, i) => [i, c]);
  const fonkMu = (rel) => new Set(rel.map((r) => r[0])).size === rel.length;
  const birebir = new Set(kl).size === kl.length;
  return [fonkMu(s.s1 ? cift : cift.map(([a, b]) => [b, a])), s.s2 ? !birebir : birebir, new Set(kl).size === s.V];
} };
module.exports = S;
