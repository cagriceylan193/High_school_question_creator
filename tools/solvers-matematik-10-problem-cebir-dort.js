// Matematik · questions/matematik-10-problem-cebir-dort.js için bağımsız çözümler: aday değerler tek tek denenir,
// yargılar modelin değerleri taranarak sınanır, açık uçlu bölümler kökler aranarak hesaplanır.
"use strict";
const S = {};
const esit = (a, b) => Math.abs(a - b) < 1e-7;
const coz = (g, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } return Math.round(((a + b) / 2) * 1e7) / 1e7; };
const tara = (ok, a, b, d) => { const out = []; for (let i = Math.round(a / d); i <= Math.round(b / d); i++) if (ok(i * d)) out.push(i * d); return out; };

S["mat-10-problem-orta-dort"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return coz((v) => Math.hypot(v * s.t, (v + s.f) * s.t) - s.D, 0, 1000);
  if (k === 2) return coz((a) => s.Tt / a + s.Tt / (a + s.f) - 1, 0.001, 5000);
  if (k === 3) return coz((x) => { let saf = s.V; for (let n = 0; n < 2; n++) saf -= (saf / s.V) * x; return saf - s.R; }, 0, s.V);
  if (k === 4) return tara((o) => esit(o * o + s.c + s.t, s.k * (o + s.t)) && o > 0, 1, 100, 1)[0];
  return coz((k2) => (k2 - 2 * s.h) * (k2 - 2 * s.h) * s.h - s.V, 2 * s.h, 1000);
};

S["mat-10-problem-yargi-dort"] = { statements: (s) => {
  const k = s.kurgu || 1, sec = (b, d, y) => (b === 1 ? d : y);
  if (k === 1) {
    const y = (x) => s.H - (s.H / (s.m * s.m)) * (x - s.m) * (x - s.m), yer = coz(y, s.m + 0.5, 4 * s.m);
    return [esit(yer, sec(s.s1, 2 * s.m, s.m)), esit(y(s.m - 1), y(s.m + 2 - s.s2)), esit(y(1), sec(s.s3, s.k * (2 * s.m - 1), s.k * (2 * s.m + 1)))];
  }
  if (k === 2) {
    // tablodaki iki satırdan doğrusal satış kuralı kurulur
    const q1 = s.b * (2 * s.M - 10), q2 = s.b * (2 * s.M - 20), q = (p) => q1 + ((q2 - q1) * (p - 10)) / 10, g = (p) => p * q(p);
    let en = 0; for (let p = 0; p <= 2 * s.M + 40; p++) if (g(p) > g(en)) en = p;
    return [esit(q(s.M + 10), sec(s.s1, s.b * (s.M - 10), s.b * (s.M + 10))), en === sec(s.s2, s.M, s.M + 10), esit(g(s.M - s.t), g(s.M + s.t + 10 * (1 - s.s3)))];
  }
  if (k === 3) {
    const A = (x) => { let u = s.F; for (let i = s.n; i < x; i++) u += s.r; return u; };
    const esitler = tara((x) => A(x) === s.G, s.n, 100, 1);
    const x = sec(s.s1, s.m - 2, s.m + 2);
    return [A(x) < s.G, esitler[0] === sec(s.s2, s.m, s.e), A(s.m + 4) - s.G === sec(s.s3, 4 * s.r, s.r * (s.e + 4))];
  }
  if (k === 4) {
    const alan = (x) => x * (s.P - 2 * x); let en = 0; for (let i = 0; i <= s.P * 50; i++) { const x = i / 100; if (alan(x) > alan(en)) en = x; }
    return [esit(alan(en), sec(s.s1, s.A, 4 * s.q * s.q)), esit(alan(s.q - s.a), alan(s.q + s.a + 1 - s.s2)), esit((s.P - 2 * en) / en, 1 + s.s3)];
  }
  const A = (t) => s.a - s.r1 * t, B = (t) => s.b + s.r2 * t, bos = coz(A, 0, 10000);
  return [esit(A(sec(s.s1, s.t0, s.t0 + 1)), B(sec(s.s1, s.t0, s.t0 + 1))), esit(bos, sec(s.s2, s.Ta, s.Ta + 2)), esit(B(bos), sec(s.s3, s.b + s.r2 * s.Ta, s.r2 * s.Ta))];
} };

const bol = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const kokler = tara((x) => x * x - s.S * x + s.P === 0, -50, 50, 1), [a, b] = kokler;
    return [() => a + b, () => a * b, () => a * a + b * b, () => (2 * a) * (2 * b)];
  }
  if (k === 2) {
    const g = (x) => x * x + s.B2 * x - s.c, poz = coz(g, 0, 1000);
    let en = Infinity; for (let i = -3000; i <= 3000; i++) en = Math.min(en, g(i / 100));
    return [() => s.a * s.a, () => Math.round((poz + s.a) ** 2 * 1e4) / 1e4, () => poz, () => Math.round(en)];
  }
  if (k === 3) {
    const f = (x) => ((x - s.a) * (x - s.b)) / (x - s.c), iyi = tara((x) => x !== s.c && f(x) <= 0, 1, 200, 1);
    return [() => iyi.length, () => iyi.reduce((t, x) => t + x, 0), () => f(0), () => tara((x) => !Number.isFinite(f(x)), -100, 100, 1)[0]];
  }
  if (k === 4) {
    const phi = Math.round(((1 + 2.24) / 2) * 100) / 100;
    const r1 = coz((x) => x * x - x - 1, 1, 2), r2 = coz((x) => x * x - x - 1, -1, 0);
    return [() => Math.round(phi * s.s * 100) / 100, () => Math.round((phi * s.s - s.s) * 100) / 100, () => Math.round((r1 * r1 + r2 * r2) * 1e5) / 1e5, () => Math.round((phi - 1) * s.s * s.s * 100) / 100];
  }
  const m = tara((v) => s.r * s.r - 2 * s.p * s.r + v === 0, 0, 500, 1)[0];
  const diger = tara((x) => x !== s.r && x * x - 2 * s.p * x + m === 0, -100, 100, 1)[0];
  const delta = (v) => 4 * s.p * s.p - 4 * v;
  return [() => m, () => diger, () => tara((v) => delta(v) === 0, -500, 500, 1)[0], () => tara((v) => delta(v) > 0 && coz((x) => x * x - 2 * s.p * x + v, 0, s.p) > 1e-4 && v > 0, -200, 500, 1).length];
};
S["yazili-mat-10-cebir-kesif"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => bol(s)[i]()])) };
module.exports = S;
