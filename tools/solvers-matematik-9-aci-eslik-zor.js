// Matematik 9 · açı kovalama, eşlik yargıları, benzerlikle ölçme (questions/matematik-9-aci-eslik-zor.js) için bağımsız
// çözümler: şekil koordinatlarla kurulur, açı ve uzunluklar ölçülür; bilinmeyenler ikiye bölmeyle aranır.
"use strict";
const S = {};
const rad = (d) => (d * Math.PI) / 180;
const y4 = (v) => Math.round(v * 1e4) / 1e4;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const aci = (V, U, W) => { const a = [U[0] - V[0], U[1] - V[1]], b = [W[0] - V[0], W[1] - V[1]]; return (Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180) / Math.PI; };
const yon = (d) => [Math.cos(rad(d)), Math.sin(rad(d))];
// P'den d1 yönünde ve Q'dan d2 yönünde giden doğruların kesişimi
const kes = (P, d1, Q, d2) => { const u = yon(d1), v = yon(d2), t = ((Q[0] - P[0]) * v[1] - (Q[1] - P[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return [P[0] + t * u[0], P[1] + t * u[1]]; };
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };

S["mat-9-aci-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const B = [0, 0], A = yon(s.b), ab = aci(A, B, [A[0], -1]) ; // AB'nin düşeyle açısı
    const D = kes(A, -90 - ab + s.t, B, 0), C = [D[0] + uz(A, D), 0];
    return y4(aci(C, A, B));
  }
  if (k === 2) {
    const olc = (c) => { const B = [0, 0], C = [1, 0], I = kes(B, s.bb / 2, C, 180 - c / 2); return aci(I, B, C); };
    return y4(kok((c) => olc(c) - s.p, 1, 179 - s.bb));
  }
  if (k === 3) {
    const A = [0, 0], P = [Math.cos(rad(s.a)), -Math.sin(rad(s.a))];
    const geri = (Math.atan2(A[1] - P[1], A[0] - P[0]) * 180) / Math.PI; // PA yönü
    const pq = geri + s.p, Q = [P[0] + Math.cos(rad(pq)), P[1] + Math.sin(rad(pq))], B = [Q[0] + yon(-s.b)[0], Q[1] + yon(-s.b)[1]];
    return y4(aci(Q, P, B));
  }
  if (k === 4) {
    const B = [0, 0], C = [1, 0], A = kes(B, s.b, C, 180 - (180 - s.a - s.b)), D = [1 + uz(A, C), 0];
    return y4(aci(A, B, D));
  }
  // B'nin EF doğrusuna göre yansıması E'de istenen açıyı verecek F aranır
  const E = [1, 0], B = [0, 0];
  const yans = (h) => { const F = [0, h], u = [F[0] - E[0], F[1] - E[1]], k2 = ((B[0] - E[0]) * u[0] + (B[1] - E[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [2 * (E[0] + k2 * u[0]) - B[0], 2 * (E[1] + k2 * u[1]) - B[1]]; };
  const h = kok((h) => aci(E, [2, 0], yans(h)) - s.t, 1e-3, 50), F = [0, h];
  return y4(aci(F, [0, h + 1], yans(h)));
};

S["mat-9-eslik-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [0, 0], C = [0, -1], B = kes(A, -90 - s.a, C, 90 + s.c), D = [-B[0], B[1]];
    return [y4(aci(D, A, C)) === s.Q, y4(aci(A, B, D)) === s.R, Math.abs(uz(B, D) - uz(A, B)) < 1e-9];
  }
  if (k === 2) {
    const O = [0, 0], A = [-s.q, 0], B = [A[0] + s.p * Math.cos(rad(s.a)), s.p * Math.sin(rad(s.a))], D = [-A[0], 0], C = [-B[0], -B[1]];
    // verilen: iki kenar ve aralarındaki ters açı (KAK)
    const aradaki = Math.abs(aci(O, A, B) - aci(O, D, C)) < 1e-6;
    return [Math.abs(uz(C, D) - s.Q) < 1e-9, y4(aci(D, O, C)) === s.R, aradaki && s.s3 === 1];
  }
  if (k === 3) {
    const B = [0, 0], C = [(s.m + s.n) * s.k, 0], A = kes(B, 63, C, 125);
    const o = (s.m * s.u) / (s.m * s.u + s.n * s.u), on = (P) => [A[0] + o * (P[0] - A[0]), A[1] + o * (P[1] - A[1])], D = on(B), E = on(C);
    const cev = (p, q, r) => uz(p, q) + uz(q, r) + uz(r, p), al = (p, q, r) => Math.abs((q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1])) / 2;
    const es = (a, b) => Math.abs(a - b) < 1e-9;
    return [es(uz(D, E), s.Q), es(cev(A, D, E) / cev(A, B, C), s.s2 ? s.m / (s.m + s.n) : s.n / (s.m + s.n)), es(al(A, D, E) / al(A, B, C), s.s3 ? (s.m * s.m) / ((s.m + s.n) * (s.m + s.n)) : s.m / (s.m + s.n))];
  }
  if (k === 4) {
    const x = [s.a, s.b, s.c].sort((p, q) => p - q), y = [s.k * s.a, s.k * s.b, s.e].sort((p, q) => p - q);
    const oran = y.map((v, i) => v / x[i]), fark = y[0] + y[1] + y[2] - (x[0] + x[1] + x[2]);
    return [Math.max(...oran) - Math.min(...oran) < 1e-9, fark === s.Q, x[0] ** 2 + x[1] ** 2 === x[2] ** 2];
  }
  const cos = (s.r ** 2 - s.p ** 2 - s.m ** 2) / (2 * s.p * s.m), d = [2 * s.m * cos, 2 * s.m * Math.sqrt(1 - cos * cos)];
  const A = [0, 0], B = [s.p, 0], D = d, C = [s.p + d[0], d[1]], E = [(B[0] + C[0]) / 2, C[1] / 2];
  const F = kes(A, (Math.atan2(E[1], E[0]) * 180) / Math.PI, D, 0);
  const al = (...p) => Math.abs(p.reduce((t, a, i) => { const b = p[(i + 1) % p.length]; return t + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
  const es = (a, b) => Math.abs(a - b) < 1e-7;
  return [es(uz(C, F), s.Q), es(uz(A, F), s.R), es(al(A, D, F), (s.s3 ? 1 : 2) * al(A, B, C, D))];
} };

// --- açık uçlu: benzerlikle ölçme (ışın/doğru kesişimiyle) ---
const olc = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const egim = s.h / s.g, G = s.g * s.k, H = egim * G;
    return [() => G / s.g, () => H, () => H / kok((e) => e - s.h / (s.g + s.u), 0, 10), () => egim * (s.g * s.j) + s.w];
  }
  if (k === 2) {
    const goz = [-2, 1.5], e = Math.atan2(goz[1], -goz[0]), D = 2 * s.k, H = D * Math.tan(e);
    return [() => D / 2, () => H, () => uz(goz, [0, 0]) + uz([0, 0], [D, H]), () => (1.5 * s.m) / (1.5 / s.dd)];
  }
  if (k === 3) {
    const n = s.m / s.q, C = [s.m, 0], E = [s.m + n, -s.a / s.q], A = [0, C[1] + ((E[1] - C[1]) / (E[0] - C[0])) * (0 - C[0])];
    return [() => A[1], () => uz(A, C), () => uz(A, E), () => (s.m * A[1]) / s.m];
  }
  if (k === 4) {
    const h = s.im * s.n, D = s.dp * s.n, goru = (d, derin) => (h / d) * derin;
    return [() => goru(D, s.dp), () => kok((d) => goru(d, s.dp) - s.im / s.z, 1, 1e5), () => kok((p) => goru(D, p) - 1.5 * s.im, 0, 1e4), () => (h * h) / (goru(D, s.dp) ** 2)];
  }
  const m = s.n / 100, A = [0, 0], B = [s.b * m, 0], C = [0, s.a * m];
  return [() => uz(B, C), () => uz(A, B) + uz(B, C) + uz(C, A), () => (B[0] * C[1]) / 2, () => ((s.t * s.n * s.n) / 10000) / (m * m)];
};
const bol = (i) => (s) => y4(olc(s)[i]());
S["yazili-mat-9-benzerlik-olcum"] = { parts: { 0: bol(0), 1: bol(1), 2: bol(2), 3: bol(3) } };
module.exports = S;
