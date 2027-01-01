// Matematik · questions/matematik-11-dortgen-zincir.js için bağımsız çözümler: dörtgenler koordinatla kurulur,
// uzunluk, açı ve alanlar noktalardan ölçülür; bilinmeyenler tarama ya da ikiye bölme ile bulunur.
"use strict";
const S = {};
const yuv = (t) => Math.round(t * 1e6) / 1e6;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const ara = (p, q, t = 0.5) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const yon = (d) => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)];
const art = (p, u, k = 1) => [p[0] + k * u[0], p[1] + k * u[1]];
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const cevre = (P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
const mid = (P) => P.map((p, i) => ara(p, P[(i + 1) % P.length]));
const dik = (a, b) => [[0, 0], [a, 0], [a, b], [0, b]];
const aci = (o, p, q) => { const a = Math.atan2(p[1] - o[1], p[0] - o[0]), b = Math.atan2(q[1] - o[1], q[0] - o[0]); let d = Math.abs(a - b); if (d > Math.PI) d = 2 * Math.PI - d; return (d * 180) / Math.PI; };
const kes = (a, b, c, d) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]); return art(a, r, t); };
const kok = (d, a, b) => { const s = d(a) > 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (d(m) > 0 === s) a = m; else b = m; } return (a + b) / 2; };
// yamuk: tabanlar a ve c; yan kenar orta noktaları arasındaki parça
const yamuk = (a, c) => [[0, 0], [a, 0], [c + 1, 5], [1, 5]];

S["mat-11-dortgen-zincir-kolay"] = (s) => {
  if (s.kurgu === 1) { const a = Math.sqrt(s.S), d = yon(35), A = [0, 0], B = [a, 0], C = [a, a], D = [0, a]; return yuv(cevre([A, B, art(B, d, s.q), art(C, d, s.q), C, D])); }
  if (s.kurgu === 2) { const E = art([10, 0], yon(90 - s.x), 10); return yuv(aci([0, 0], [10, 0], E)); }
  if (s.kurgu === 3) { const [A, B, C, D] = yamuk(s.a, s.c), E = ara(A, D), F = ara(B, C); return yuv(uz(ara(A, E), ara(B, F))); }
  if (s.kurgu === 4) { const b = kok((x) => 2 * (x + x + s.d) - s.P, 0, 1000); return yuv(alan(mid(dik(b + s.d, b)))); }
  const k = s.P / 4, B = art([0, 0], yon(-30), k), D = art([0, 0], yon(30), k); return yuv(uz(B, D) ** 2);
};
S["mat-11-dortgen-zincir-orta"] = (s) => {
  const ic = (A) => { const q = [dik(Math.sqrt(A), Math.sqrt(A))]; for (let i = 0; i < 3; i++) q.push(mid(q[i])); return alan(q[0]) - alan(q[1]) + alan(q[2]) - alan(q[3]); };
  if (s.kurgu === 1) return yuv(kok((A) => ic(A) - s.B, 1e-6, 1e5));
  if (s.kurgu === 2) return yuv(kok((c) => { const [A, B, C, D] = yamuk(s.a, c), E = ara(A, D), F = ara(B, C); return uz(ara(E, D), ara(F, C)) - s.m; }, 1e-6, s.a));
  if (s.kurgu === 3) {
    // b bilinmeyen: açıortayların DC'yi kestiği noktalar kurulur, EF = e olana dek b değiştirilir
    const olc = (b) => { const a = s.P / 2 - b, A = [0, 0], B = [a, 0], D = art(A, yon(68), b), C = art(B, yon(68), b), E = kes(A, art(A, yon(34)), D, C), F = kes(B, art(B, yon(34 + 90)), D, C); return { a, ef: F[0] - E[0] }; };
    return yuv(olc(kok((b) => olc(b).ef - s.e, 0.01, s.P / 4)).a);
  }
  if (s.kurgu === 4) { const a = kok((x) => uz([0, 0], [s.s, 0]) - uz([s.s, 0], [x, s.b]), s.s, 2 * s.s), E = [s.s, 0], F = [a - s.s, s.b]; return yuv(alan(dik(a, s.b)) - alan([[0, 0], E, [a, s.b], F])); }
  const yap = (a) => { const d = yon(-30), A = [0, 0], B = [a, 0]; return [A, [0, a], [a, a], B, art(B, d, a), art(A, d, a)]; };
  return yuv(cevre(yap(kok((a) => alan(yap(a)) - s.S, 0.01, 1000))));
};
S["mat-11-dortgen-zincir-zor"] = (s) => {
  if (s.kurgu === 1) {
    const b = kok((x) => cevre(mid(dik(s.a, x))) - s.P, 0.01, 2000), [K, L] = mid(dik(s.a, b)), P = ara(L, K, 1 / 4);
    return yuv(alan([P, [s.a - P[0], P[1]], [s.a - P[0], b - P[1]], [P[0], b - P[1]]]));
  }
  if (s.kurgu === 2) {
    const olc = (x) => { const A = [0, 0], B = [10, 0], D = [0, 10], E = art(B, yon(90 - x), 10), P = kes(A, E, B, D); return { t: aci(P, A, B), bef: aci(E, B, art(E, [0, 1])) }; };
    const o = olc(kok((x) => olc(x).t - s.w, 0.5, 89.5)); return yuv(o.bef);
  }
  if (s.kurgu === 3) {
    const yap = (x) => { const A = [0, 0], D = art(A, yon(60), x), C = kes(A, art(A, yon(30)), D, art(D, [1, 0])), B = [C[0] + x / 2, 0]; return [A, B, C, D]; };
    const [A, B, C, D] = yap(kok((x) => cevre(yap(x)) - s.P, 0.01, 1000));
    return yuv(cevre([ara(A, D), ara(B, C), C, D]));
  }
  if (s.kurgu === 4) {
    // e + f = C ve alan verilen köşegenler
    const e = kok((x) => (x * (s.C - x)) / 2 - s.T, 0, s.C / 2), f = s.C - e, Q = [[-e * 0.4, 0], [0, -f * 0.6], [e * 0.6, 0], [0, f * 0.4]];
    return yuv(cevre(mid(mid(Q))));
  }
  const a = Math.sqrt(s.S), V = dik(a, a), K = V.map((p, i) => ara(p, V[(i + 1) % 4], s.m / a)); return yuv(alan(mid(K)));
};
// açıortayları DC üzerinde buluşan paralelkenar: AP ve BP'den A açısı bulunur
const ap = (s) => { const t = Math.atan2(s.q, s.p), A = [0, 0], P = [s.p * Math.cos(t), s.p * Math.sin(t)], B = [kok((x) => (P[0] - 0) * (P[0] - x) + P[1] * P[1], P[0], 1e5), 0]; const D = kes(A, art(A, yon((2 * t * 180) / Math.PI)), P, art(P, [1, 0])); const C = art(B, D); return [A, B, C, D]; };
const dortAci = (a, b) => { const A = [0, 0], B = [a, 0], D = art(A, yon(60), b), C = art(B, yon(60), b), k = (p, x, q, y) => kes(p, art(p, yon(x)), q, art(q, yon(y))); return [k(A, 30, B, 120), k(B, 120, C, 210), k(C, 210, D, 300), k(D, 300, A, 30)]; };
const yam = (s) => { const g = (s.a - s.c) / 2, h = kok((x) => Math.hypot(g, x) - s.l, 0, s.l); return { h, Q: [[0, 0], [s.a, 0], [s.a - g, h], [g, h]] }; };
const rect = (s) => { const V = dik(s.a, s.b), E = kes([0, 0], [1, 1], [0, s.b], [1, s.b]), F = kes([s.a, 0], [s.a - 1, 1], [0, s.b], [1, s.b]), P = kes([0, 0], E, [s.a, 0], F); return { V, E, F, P }; };
S["yazili-mat-11-dortgen-zincir"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const [A, B] = ap(s); return yuv(uz(A, B)); }
    if (s.kurgu === 2) return yuv(cevre(mid(dik(s.a, s.b))));
    if (s.kurgu === 3) { const [E, F, G] = dortAci(s.a, s.b); return yuv(aci(F, E, G)); }
    if (s.kurgu === 4) return yuv(yam(s).h);
    const { E, F } = rect(s); return yuv(uz(E, F));
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(cevre(ap(s)));
    if (s.kurgu === 2) return yuv(alan(mid(dik(s.a, s.b))));
    if (s.kurgu === 3) { const [E, , G] = dortAci(s.a, s.b); return yuv(uz(E, G)); }
    if (s.kurgu === 4) return yuv(alan(mid(yam(s).Q)));
    const { V, E } = rect(s); return yuv(alan([V[0], V[1], V[2], E]));
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(alan(ap(s)));
    if (s.kurgu === 2) return yuv(cevre(mid(mid(dik(s.a, s.b)))));
    if (s.kurgu === 3) { const [E, F, G] = dortAci(s.a, s.b); return yuv(Math.min(uz(E, F), uz(F, G))); }
    if (s.kurgu === 4) return yuv(cevre(mid(yam(s).Q)));
    const { E, F, P } = rect(s); return yuv(alan([P, E, F]));
  },
} };
module.exports = S;
