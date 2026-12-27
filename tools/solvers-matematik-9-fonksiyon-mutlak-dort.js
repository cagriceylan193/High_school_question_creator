// questions/matematik-9-fonksiyon-mutlak-dort.js için bağımsız çözümler: kurallar ikiye bölme, küçük adımlı tarama
// ve tam sayı noktalarının tek tek sayılmasıyla yeniden kurulur.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const top = (l) => l.reduce((a, b) => a + b, 0);
const yuvarla = (x) => Math.round(x * 1e6) / 1e6;
const kok = (f, lo, hi) => { const art = f(hi) > f(lo); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if ((f(m) > 0) === art) hi = m; else lo = m; } return yuvarla(lo); };
// köşe noktalarından geçen parçalı doğrusal fonksiyon
const parcali = (P) => (x) => { let i = 1; while (i < P.length - 1 && x > P[i][0]) i++; const [a, b] = P[i - 1], [c, d] = P[i]; return b + (d - b) * (x - a) / (c - a); };

S["mat-9-fonksiyon-zor-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const fatura = (m) => top(seq(1, Math.round(m)).map((i) => (i <= s.k ? s.a : s.a + s.z)));
    const m = seq(1, 3 * s.k).find((v) => fatura(v) === s.F);
    return fatura(m / 2);
  }
  if (k === 2) {
    const Kb = parcali([[0, s.h0], [s.tt, s.KS]]), Lb = parcali([[0, s.HB], [s.tt, s.LS]]);
    return seq(0, s.tt * 10).map((i) => i / 10).filter((t) => Math.abs(Math.abs(Kb(t) - Lb(t)) - s.D) < 1e-7)[1];
  }
  if (k === 3) {
    const f = parcali([[0, 0], [s.a, s.H], [s.b, s.h], [s.n, s.E]]);
    return yuvarla(top(seq(0, s.n * 100).map((i) => i / 100).filter((x) => Math.abs(f(x) - s.c) < 1e-9)));
  }
  if (k === 4) {
    const debi = s.A * (s.h1 / s.t1);
    return yuvarla(debi / ((s.h2 - s.h1) / (s.t2 - s.t1)));
  }
  const f = parcali([[s.p - 2, -2], [s.p + 2, 2], [s.q - 2, 2], [s.q + 2, -2]]);
  return top(seq(-10, 30).filter((x) => x + s.a >= s.p - 2 && x + s.a <= s.q + 2 && f(x + s.a) > 1e-9));
};

S["mat-9-mutlak-zor-uc"] = (s) => {
  const k = s.kurgu || 1, Z = seq(-200, 200);
  if (k === 1) {
    const m = Z.map((v) => v / 2).find((x) => Math.abs(x - s.a) === Math.abs(x - s.b));
    return top(Z.filter((x) => Math.abs(2 * x - m) <= s.c));
  }
  if (k === 2) return Z.filter((x) => Math.abs(x) <= s.n && Math.abs(x - s.a) < Math.abs(x - s.b)).length;
  if (k === 3) { let c = 0; for (let x = -12; x <= 12; x++) for (let y = -12; y <= 12; y++) { const u = Math.abs(x) + Math.abs(y); if (u >= s.m && u <= s.n) c++; } return c; }
  if (k === 4) return seq(0, s.N).filter((x) => Math.abs(x - s.a) - Math.abs(x - s.b) >= s.k).length;
  return Z.filter((x) => Math.abs(x - s.a) + Math.abs(x - s.b) + Math.abs(x - s.c) <= s.S).length;
};

S["mat-9-mutlak-kolay-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return seq(-s.q, s.p - 1).length;
  if (k === 2) return seq(0, 200).find((x) => Math.abs(x - s.a) <= s.e);
  if (k === 3) { let x = s.a, yol = 0; for (const h of [s.b, s.c]) while (x !== h) { x += Math.sign(h - x); yol++; } return yol; }
  if (k === 4) { const t = [s.t, s.t + 3, s.t - 2, s.t + 1], o = [s.t + s.u, s.t + 3 - s.M, s.t - 2 + s.v, s.t + 1 - s.w]; return Math.max(...t.map((v, i) => Math.abs(v - o[i]))); }
  return Math.max(...seq(-30, 60).filter((x) => Math.abs(x - s.h) === s.k));
};

module.exports = S;
