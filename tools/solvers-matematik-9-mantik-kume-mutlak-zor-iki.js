// Matematik 9 · mantık yargıları, küme problemleri ve açık uçlu mutlak değer (questions/matematik-9-mantik-kume-mutlak-
// zor-iki.js) için bağımsız çözümler: doğruluk tablosu, sayılar ve küme üyeleri tek tek taranır.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const esit = (x, y) => Math.abs(x - y) < 1e-9;
const bitler = (m) => [(m >> 2) & 1, (m >> 1) & 1, m & 1];

S["mat-9-mantik-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const F = (p, q, r) => { const Q = s.nq ? !q : !!q, R = s.nr ? !r : !!r, P = !!p; const ic = [!P || Q, P === Q, P || Q][s.ic]; return +(s.dis ? ic || R : ic && R); };
    const tum = seq(0, 7).map((m) => F(...bitler(m)));
    const bagli = F(0, 1, 0) !== F(0, 1, 1);
    return [tum.filter(Boolean).length === s.N, F(1, 0, s.c) === s.V, bagli === !!s.w3];
  }
  if (k === 2) {
    const ust = seq(1, 2000);
    const orig = ust.every((x) => x % s.a !== 0 || x % s.b === 0), conv = ust.every((x) => x % s.b !== 0 || x % s.a === 0);
    const karsit = +(s.t % s.b === 0 || s.t % s.a !== 0);
    return [orig === !!s.w1, conv === !!s.w2, karsit === s.V];
  }
  if (k === 3) {
    const A = [s.a1, s.a2, s.a3, s.a4, s.a5];
    const hep = +A.every((x) => x > s.m), tek = +A.some((x) => x % 2 === 1);
    // olumsuzun doğruluğu, r'nin olumsuzuyla bütün kümelerde aynı olmalı
    const dene = [[1, 2], [s.n, s.n + 1], [1, s.n]];
    const dogruIfade = (B) => (s.s3 ? B.some((x) => x >= s.n) : B.every((x) => x >= s.n));
    return [hep === s.w1, tek === s.w2, dene.every((B) => dogruIfade(B) === !B.every((x) => x < s.n))];
  }
  if (k === 4) {
    const L = (p, q, r) => +[null, (p && q) || r, (p || q) && r, p && (q || r), p || (q && r)][s.tip];
    const n = seq(0, 7).filter((m) => L(...bitler(m))).length;
    return [n === s.N, L(s.cp, s.cq, s.cr) === s.vv, !!L(0, 0, 1) === !!s.w3];
  }
  const E = seq(1, s.N), P = E.filter((x) => x % s.m === 0), Q = E.filter((x) => x % s.n === 0);
  const fark = P.filter((x) => !Q.includes(x)).length;
  return [+(fark === 0) === s.w1, P.filter((x) => Q.includes(x)).length === s.K2, fark === s.K3];
} };

S["mat-9-kume-problem-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // bölgeler: tek, ikili, üçlü ataması (tam ikili toplamı e)
    for (let ab = 0; ab <= s.e; ab++) for (let ac = 0; ac <= s.e - ab; ac++) {
      const bc = s.e - ab - ac, oa = s.a - ab - ac - s.t, ob = s.b - ab - bc - s.t, oc = s.c - ac - bc - s.t;
      if (oa >= 0 && ob >= 0 && oc >= 0) return s.N - (oa + ob + oc + s.e + s.t);
    }
    return NaN;
  }
  if (k === 2) {
    // her öğrenci en çok bir ödevi geciktirirse kesişim en küçüktür: ödev eksikleri ayrı öğrencilere dağıtılır
    const g = Array(s.N).fill(0); let i = 0; [s.a, s.b, s.c].forEach((v) => { for (let j = 0; j < s.N - v; j++) g[i++ % s.N]++; });
    return g.filter((v) => v === 0).length;
  }
  if (k === 3) {
    for (let m = 1; m < 200; m++) if (2 * s.k * m + 2 * m + m + s.h === s.N) return 2 * s.k * m + m;
    return NaN;
  }
  if (k === 4) { let n = 0; for (const x of seq(1, s.m)) for (const y of seq(s.k, s.n)) if (y > x) n++; return n; }
  let en = -1; for (let i = 0; i <= Math.min(s.a, s.b); i++) { const yok = s.N - (s.a + s.b - i); if (yok >= s.h) en = Math.max(en, s.a + s.b - 2 * i); } return en;
};

const tamGun = (kos) => seq(0, 200).filter(kos);
S["yazili-mat-9-mutlak-sapma"] = { parts: {
  0: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { let x = 0; for (let i = 0; i < s.t1; i++) x += s.v; return Math.abs(x - s.D); }
    if (k === 2) return [s.a, s.b, s.c].reduce((t, d) => t + Math.abs(s.x0 - d), 0);
    if (k === 3) return (seq(0, 400).find((x) => x >= s.p) + [...seq(0, 400)].reverse().find((x) => x <= s.q)) / 2;
    if (k === 4) { let p = s.P; for (let i = 0; i < Math.abs(s.x1 - s.h); i++) p -= s.k; return p < 0 ? 0 : p; }
    let e = s.f; for (let i = 0; i < s.t; i++) e -= s.g; return Math.abs(e);
  },
  1: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { let en = Infinity, at = 0; for (let i = 0; i <= 1200; i++) { const t = i / 100, d = Math.abs(s.v * t - s.D); if (d < en - 1e-9) { en = d; at = t; } } return at; }
    if (k === 2) { let en = Infinity, at = 0; for (let x = 0; x <= 400; x++) { const d = Math.abs(x - s.a) + Math.abs(x - s.b) + Math.abs(x - s.c); if (d < en) { en = d; at = x; } } return at; }
    if (k === 3) { const xs = seq(s.p, s.q); return (xs[xs.length - 1] - xs[0]) / 2; }
    if (k === 4) return 2 * Math.max(...seq(0, 40000).map((i) => i / 1000).filter((d) => s.P - s.k * d >= s.q - 1e-9));
    return tamGun((t) => Math.abs(s.f - s.g * t) > s.L && s.g * t > s.f)[0];
  },
  2: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) {
      const sinir = (lo, hi, icte) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((Math.abs(s.v * m - s.D) <= s.r) === icte) hi = m; else lo = m; } return lo; };
      const orta = s.D / s.v; return Math.round((sinir(orta, 100, false) - sinir(0, orta, true)) * 1e8) / 1e8;
    }
    if (k === 2) return Math.min(...seq(0, 400).map((x) => Math.abs(x - s.a) + Math.abs(x - s.b) + Math.abs(x - s.c)));
    if (k === 3) { const m = (s.p + s.q) / 2; return seq(s.p, s.q).filter((x) => !(Math.abs(x - m) < s.s)).length; }
    if (k === 4) return seq(-200, 300).filter((x) => s.P - s.k * Math.abs(x - s.h) > 0).length;
    return tamGun((t) => Math.abs(s.f - s.g * t) <= s.L).length;
  },
} };
module.exports = S;
