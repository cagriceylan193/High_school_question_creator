// Matematik · paralelkenar, mutlak değerle tolerans, eşkenar üçgen (questions/matematik-10-paralelkenar-tolerans-eskenar.js)
// için bağımsız çözümler: paralelkenarı ve eşkenar üçgeni koordinat düzlemine kurup açı, uzunluk ve alanı vektörlerle
// ölçerek; mutlak değer eşitsizliklerinde tam sayıları tek tek deneyerek; küçük üçgenleri tek tek sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const R = Math.PI / 180;
const aci = (P, Q, Rr) => { const u = [P[0] - Q[0], P[1] - Q[1]], v = [Rr[0] - Q[0], Rr[1] - Q[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) / R; };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
// paralelkenar: A(0,0), B(q,0), D = p·(cos A, sin A), C = B + D
const pkKur = (q, p, A) => { const D = [p * Math.cos(A * R), p * Math.sin(A * R)]; return { A: [0, 0], B: [q, 0], C: [q + D[0], D[1]], D }; };
S["mat-10-paralelkenar-aci"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const P = pkKur(10, 7, s.a); return yuv(aci(P.A, P.B, P.C)); }
  if (kk === 2) {
    const P = pkKur(s.q, s.p, 63), bis = [Math.cos(31.5 * R), Math.sin(31.5 * R)], t = P.D[1] / bis[1], E = [bis[0] * t, bis[1] * t];
    return yuv(uz(E, P.C));
  }
  if (kk === 3) { for (let t = 0; t <= 200; t++) if (2 * t + s.c === 3 * t - s.d) { const P = pkKur(10, 7, 2 * t + s.c); return yuv(aci(P.A, P.B, P.C)); } return NaN; }
  if (kk === 4) {
    // açıyı yüksekliğe göre seç: p·sin A = h
    const A = Math.asin(s.h / s.p) / R, P = pkKur(s.q, s.p, A), alan = Math.abs(P.B[0] * P.D[1] - P.B[1] * P.D[0]);
    return yuv(alan / uz(P.A, P.D));
  }
  for (let k = 1; k <= 1000; k++) if (2 * (k + k + s.r) === s.P) return k; return NaN;
};
const tamSay = (kosul, lo, hi) => { let c = 0, t = 0; for (let x = lo; x <= hi; x++) if (kosul(x)) { c++; t += x; } return { c, t }; };
S["mat-10-tolerans-mutlak"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return tamSay((x) => Math.abs(x - s.a) <= s.b, -1000, 1000).c;
  if (kk === 2) { for (let b = 0; b <= 100; b++) for (let a = -100; a <= 100; a++) if (a - b === s.m && a + b === s.M) return b; return NaN; }
  if (kk === 3) return tamSay((x) => Math.abs(2 * x - s.c) < s.d, -1000, 1000).c;
  if (kk === 4) return tamSay((x) => Math.abs(x - s.a) >= s.b, 1, s.N).c;
  return tamSay((x) => Math.abs(x - s.a) <= s.b, -1000, 1000).t;
};
const EA = [0, Math.sqrt(3)], EB = [-1, 0], EC = [1, 0];
const dogruUz = (P, U, V) => Math.abs((V[0] - U[0]) * (U[1] - P[1]) - (U[0] - P[0]) * (V[1] - U[1])) / uz(U, V);
S["mat-10-eskenar-ucgen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 2) {
    // iç noktayı kur: BC'ye uzaklığı u1 olan yatay doğruda, AC'ye işaretli uzaklığı u2 olan nokta (doğrusal, iki değerden çöz)
    const kur = (h) => { const k = h / Math.sqrt(3), A = [0, h], B = [-k, 0], C = [k, 0]; const sd = (P, U, V, I) => { const d = (V[0] - U[0]) * (P[1] - U[1]) - (V[1] - U[1]) * (P[0] - U[0]), di = (V[0] - U[0]) * (I[1] - U[1]) - (V[1] - U[1]) * (I[0] - U[0]); return (Math.sign(di) * d) / uz(U, V); }; const f = (x) => sd([x, s.u1], A, C, B) - s.u2, f0 = f(0), f1 = f(1), x = -f0 / (f1 - f0), P = [x, s.u1]; return { ab: sd(P, A, B, C), ac: sd(P, A, C, B), bc: sd(P, B, C, A) }; };
    if (kk === 2) { const r = kur(s.h); return r.ab > 0 && r.ac > 0 && r.bc > 0 ? yuv(r.ab) : NaN; }
    for (let h = 1; h <= 200; h++) { const r = kur(h); if (r.ab > 0 && Math.abs(r.ab - s.u3) < 1e-6) return h; }
    return NaN;
  }
  if (kk === 3) { let c = 0; for (let r = 0; r < s.n; r++) c += 2 * r + 1; return c; }
  if (kk === 4) {
    // D: A'dan BC'ye, BA ile a derece yapan ışının kesişimi
    const dir = [EB[0] - EA[0], EB[1] - EA[1]], th = Math.atan2(dir[1], dir[0]) + s.a * R, ray = [Math.cos(th), Math.sin(th)], t = -EA[1] / ray[1], D = [EA[0] + ray[0] * t, 0];
    return yuv(Math.round(aci(EA, D, EC) * 1e6) / 1e6);
  }
  const k = s.c / s.a, kose = [EA, EB, EC], nok = [];
  for (let i = 0; i < 3; i++) { const P = kose[i], Q = kose[(i + 1) % 3]; nok.push([P[0] + (Q[0] - P[0]) * k, P[1] + (Q[1] - P[1]) * k], [Q[0] + (P[0] - Q[0]) * k, Q[1] + (P[1] - Q[1]) * k]); }
  let c = 0; for (let i = 0; i < 6; i++) c += uz(nok[i], nok[(i + 1) % 6]);
  return yuv(c * (s.a / 2));
};
module.exports = S;
