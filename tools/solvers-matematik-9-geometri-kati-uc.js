// questions/matematik-9-geometri-kati-uc.js için bağımsız çözümler: noktalar koordinatla kurulup uzaklık/alan ölçülür,
// hacim ve sayım soruları tarama ya da birim küp sayımıyla bulunur.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const d = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (P) => Math.abs(P.reduce((u, p, i) => { const q = P[(i + 1) % P.length]; return u + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const al = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
const yuvarla = (x) => Math.round(x * 1e6) / 1e6;
// ikiye bölme: artan f için f(x) = 0
const kok = (f, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return yuvarla(lo); };

S["mat-9-geometri-zor-uc"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // F, AD (y = a) üzerinde ve |CF| = b; E, AB üzerinde |EF| = |EB|
    const C = [s.b, 0], F = [kok((x) => s.b - d(C, [x, s.a]), 0, s.b), s.a];
    return kok((y) => y - d([0, y], F), 0, s.a);
  }
  if (k === 2) {
    const tepe = kok((H) => H / s.p - s.h / s.e, 0, 100);   // aynada eşit açı
    return yuvarla(tepe * (s.g / s.s));
  }
  if (k === 3) {
    const B = [0, 0], C = [s.a, 0], A = [s.a * 0.3, s.h];
    const y = kok((v) => v - d(al(B, A, v / s.h), al(C, A, v / s.h)), 0, s.h);
    return yuvarla(y * y);
  }
  if (k === 4) {
    const n = s.p + s.q + s.r, A = [0, 0], B = [7, 0], C = [2, 5], c = s.S / alan([A, B, C]);
    const P = (t) => [al(A, B, t / n), al(A, C, t / n)];
    const [D, E] = P(s.p), [F, G] = P(s.p + s.q);
    return yuvarla(alan([D, F, G, E]) * c);
  }
  const t = (s.A * Math.PI) / 360, A = [0, 0], B = [-Math.sin(t), -Math.cos(t)], C = [Math.sin(t), -Math.cos(t)];
  // AC üzerinde C'den farklı, |BD| = |BC| olan nokta
  let lo = 0, hi = B[0] * C[0] + B[1] * C[1];
  for (let i = 0; i < 100; i++) { const u = (lo + hi) / 2; if (d(B, al(A, C, u)) > d(B, C)) lo = u; else hi = u; }
  const D = al(A, C, lo);
  const aci = (P, V, Q) => { const u = [P[0] - V[0], P[1] - V[1]], w = [Q[0] - V[0], Q[1] - V[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; };
  return Math.round(aci(A, B, D) * 1e4) / 1e4;
};

const dal = (fs) => (s) => fs[(s.kurgu || 1) - 1](s);
const rampaY = (s, x) => al([0, 0], [s.L, s.H], x / s.L)[1];
const kite = (s) => ({ A: [0, s.u], B: [s.w, 0], C: [0, -s.e], D: [-s.w, 0] });
const harita = (s) => { const k = s.S / 100 / 1000; return { K: [0, 0], L: [s.a * k, 0], M: [0, s.b * k] }; };
const raf = (s) => { const t = s.p / s.q; return { K: [0, 0], R: [s.b, 0], W: [0, s.a], P: [s.b * t, 0], Q: [0, s.a * t] }; };
const bahce = (s) => { const C = [0, 0], A = [s.a, 0], B = [0, s.b]; return { C, A, B, D: al(C, A, 0.5), E: al(C, B, 0.5), F: al(A, B, 0.5) }; };

S["yazili-mat-9-geometri-proje"] = { parts: {
  0: dal([(s) => yuvarla(rampaY(s, s.P)), (s) => yuvarla(d(kite(s).A, kite(s).B)), (s) => yuvarla(d(harita(s).K, harita(s).L)), (s) => yuvarla(d(raf(s).R, raf(s).W)), (s) => { const g = bahce(s); return yuvarla(d(g.D, g.E) + d(g.E, g.F) + d(g.F, g.D)); }]),
  1: dal([(s) => kok((x) => rampaY(s, x) - s.y, 0, s.L), (s) => yuvarla(d(kite(s).B, kite(s).C)), (s) => yuvarla(d(harita(s).L, harita(s).M)), (s) => yuvarla(d(raf(s).P, raf(s).Q)), (s) => { const g = bahce(s); return yuvarla(alan([g.D, g.E, g.F])); }]),
  2: dal([(s) => kok((x) => x - 12 * s.H, 0, 5000) - s.L, (s) => { const g = kite(s); return yuvarla(alan([g.A, g.B, g.C, g.D])); }, (s) => { const g = harita(s); return yuvarla(alan([g.K, g.L, g.M])); }, (s) => { const g = raf(s); return yuvarla(alan([g.P, g.R, g.W, g.Q])); }, (s) => { const g = bahce(s); return yuvarla((d(g.A, g.B) + d(g.B, g.C) + d(g.C, g.A)) * s.fiyat); }]),
  3: dal([() => undefined, (s) => { const g = kite(s); return yuvarla([["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"]].reduce((u, [p, q]) => u + d(g[p], g[q]), 0)); }, () => undefined, () => undefined, () => undefined]),
} };

S["mat-9-kati-orta-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let n = 0; while ((n + 1) * s.e ** 3 + s.a * s.b * s.h <= s.a * s.b * s.H) n++; return n; }
  if (k === 2) { const r = kok((v) => 2 * 3 * v - s.w, 0, 200); return yuvarla(3 * r * r * s.H); }
  if (k === 3) return yuvarla(s.V * (s.h2 / s.h1) ** 3);
  if (k === 4) {
    for (let h = 3; h < 60; h++) {
      let n = 0;
      for (const x of seq(1, s.a)) for (const y of seq(1, s.b)) for (const z of seq(1, h)) if (x > 1 && x < s.a && y > 1 && y < s.b && z > 1 && z < h) n++;
      if (n === s.N) return h;
    }
    return NaN;
  }
  let t = 0, dolu = 0; while (dolu < s.a * s.b * s.h - 1e-9) { dolu += 3 * s.r * s.r * s.v; t++; } return t;
};

module.exports = S;
