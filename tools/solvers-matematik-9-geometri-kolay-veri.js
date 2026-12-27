// Matematik 9 · geometri yargıları, tek adımlık mantık ve katı cisim (questions/matematik-9-geometri-kolay-veri.js) için
// bağımsız çözümler: üçgenler koordinatlarla kurulup ölçülür; mantık ve katı soruları tek tek sayılır.
"use strict";
const S = {};
const R = 180 / Math.PI;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const aci = (k, p, q) => { const u = [p[0] - k[0], p[1] - k[1]], v = [q[0] - k[0], q[1] - k[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * R; };
const esit = (x, y) => Math.abs(x - y) < 1e-6;
const top = (l) => l.reduce((a, b) => a + b, 0);
// kenarlardan köşeler: B(0,0), C(a,0), A çember kesişimi
const kur = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };

S["mat-9-geometri-yargi2"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const t = s.al / R, U = [1 / Math.tan(t), 1], L = [0, 0], D = (p, dx, dy) => [p[0] + dx, p[1] + dy], yon = [Math.cos(t), Math.sin(t)];
    const x = aci(L, D(L, 1, 0), D(L, ...yon)), y = aci(L, D(L, -1, 0), D(L, ...yon)), z = aci(U, D(U, -1, 0), D(U, -yon[0], -yon[1]));
    return [esit(x, s.V1), esit(y, s.V2), esit(x + z, s.V3)];
  }
  if (k === 2) {
    // açılardan köşeleri kur: B(0,0), C(1,0)
    const B = [0, 0], C = [1, 0], Ca = 180 - s.a - s.b, ab = Math.sin(Ca / R) / Math.sin(s.a / R), A = [ab * Math.cos(s.b / R), ab * Math.sin(s.b / R)];
    const dis = aci(C, A, [2, 0]), ic = aci(C, A, B), l = [uz(B, C), uz(A, C), uz(A, B)], enUzun = l.indexOf(Math.max(...l)) + 1;
    return [esit(dis, s.V1), esit(ic, s.V2), enUzun === s.G];
  }
  if (k === 3) {
    const P = kur(s.a, s.b, s.c), m = [aci(P.A, P.B, P.C), aci(P.B, P.A, P.C), aci(P.C, P.A, P.B)];
    const enBuyuk = m.indexOf(Math.max(...m)) + 1;
    return [enBuyuk === s.G, s.gt ? m[0] > m[1] : m[0] < m[1], (Math.max(...m) < 90) === (s.I === 1)];
  }
  if (k === 4) {
    const P = kur(s.a, s.b, s.c), K = s.k, Q = { A: P.A.map((x) => x * K), B: P.B.map((x) => x * K), C: P.C.map((x) => x * K) };
    const cev = (T) => uz(T.A, T.B) + uz(T.B, T.C) + uz(T.C, T.A), alan = (T) => Math.abs((T.B[0] - T.A[0]) * (T.C[1] - T.A[1]) - (T.C[0] - T.A[0]) * (T.B[1] - T.A[1])) / 2;
    return [esit(uz(Q.A, Q.B) / uz(P.A, P.B), s.V1), esit(cev(Q), s.V2), esit(alan(Q) / alan(P), s.V3)];
  }
  const O = [0, 0], A = [0, s.p], B = [s.q, 0], h = uz(A, B);
  return [esit(h * h, s.V1), esit(uz(O, A) + uz(O, B) + h, s.V2), esit(Math.abs(A[1] * B[0]) / 2, s.V3)];
} };

S["mat-9-mantik-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const asal = (n) => Array.from({ length: n - 2 }, (_, i) => i + 2).every((d) => n % d);
    return [s.a + s.b === s.c, s.d * s.e > s.F, s.g ** 2 === s.H, asal(s.m), s.n % 2 === 0].filter(Boolean).length;
  }
  if (k === 2) return [1, 2, 3, 4, 5].filter((i) => { const a = !!s["a" + i], b = !!s["b" + i]; return s["t" + i] ? a || b : a && b; }).length;
  if (k === 3) return [s.i1, s.i2, s.i3, s.i4, s.i5].filter((v) => v === 1).length;
  if (k === 4) return Array.from({ length: 7 }, (_, i) => s.s + i).filter((x) => !(x * x > s.t)).length;
  return [1, 2, 3, 4, 5, 6, 7].filter((i) => !(!s["y" + i] || s["u" + i])).length;
};

S["mat-9-kati-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { // yüzler tek tek: her eksen yönünde iki yüz
    const d = [s.a, s.b, s.c]; let A = 0; for (let e = 0; e < 3; e++) for (let y = 0; y < 2; y++) A += d[(e + 1) % 3] * d[(e + 2) % 3]; return A;
  }
  if (k === 2) return top([s.h1, s.h2, s.h3, s.h4, s.h5, s.h6].map((h) => Array(h).fill(1).length));
  if (k === 3) return Math.round((2 * Math.PI * s.r * s.h) / Math.PI);
  if (k === 4) { // koni: dilim silindirlerin toplamı
    const n = 4000; let V = 0; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; V += Math.PI * (s.r * (1 - t)) ** 2 * (s.h / n); } return Math.round((V / Math.PI) * 100) / 100;
  }
  const n = 4000; let A = 0; for (let i = 0; i < n; i++) { const t = ((i + 0.5) * Math.PI) / n; A += 2 * Math.PI * s.r * Math.sin(t) * s.r * (Math.PI / n); } return Math.round(A / Math.PI);
};
module.exports = S;
