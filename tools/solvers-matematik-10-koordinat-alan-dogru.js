// Matematik · koordinatlarla çokgen, doğru-eksen alanı (questions/matematik-10-koordinat-alan-dogru.js) için bağımsız
// çözümler: bilinmeyen köşe/nokta kafes taramasıyla ya da ikiye bölmeyle bulunur, alan küçük karelerde orta nokta
// kuralı yerine Green formülüyle kesişim noktalarından ölçülür, en yakın nokta doğru üzerinde arama ile bulunur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (p) => Math.abs(p.reduce((t, a, i) => { const b = p[(i + 1) % p.length]; return t + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
const enaz = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3; if (f(a) < f(b)) hi = b; else lo = a; } return (lo + hi) / 2; };
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };

S["mat-10-koordinat-cokgen"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    // D: AB ∥ DC ve AD ∥ BC olan kafes noktası
    for (let x = -30; x <= 60; x++) for (let y = -30; y <= 60; y++)
      if (s.bx - s.ax === s.cx - x && s.by - s.ay === s.cy - y) return yuv(uz([s.bx, s.by], [x, y]));
    return NaN;
  }
  if (kk === 2) return yuv(alan([[s.p, 0], [s.w, s.q], [s.r, s.h], [0, s.t]]));
  if (kk === 3) { const B = [s.bx, s.by], C = [s.cx, s.cy]; const t = enaz((t) => Math.abs(uz(B, [B[0] + t * (C[0] - B[0]), B[1] + t * (C[1] - B[1])]) - uz(C, [B[0] + t * (C[0] - B[0]), B[1] + t * (C[1] - B[1])])), 0, 1); return yuv(uz([s.ax, s.ay], [B[0] + t * (C[0] - B[0]), B[1] + t * (C[1] - B[1])])); }
  if (kk === 4) {
    const A = [s.ax, s.ay], B = [s.ax + s.u, s.ay + s.s], k = uz(A, B);
    for (let x = -30; x <= 40; x++) for (let y = -30; y <= 40; y++)
      if (Math.abs(uz(B, [x, y]) - k) < 1e-9 && (x - B[0]) * s.u + (y - B[1]) * s.s === 0 && (B[0] - A[0]) * (y - B[1]) - (B[1] - A[1]) * (x - B[0]) > 0) return 2 * x + y;
    return NaN;
  }
  const A = [s.p, s.q], B = [s.p + s.dx, s.q + s.dy];
  return yuv(kok((k) => alan([A, B, [0, k]]) - s.S, s.q + s.dy, 500));
};
S["mat-10-dogru-eksen-alan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const f = (x) => s.py - (s.b0 / s.a0) * (x - s.px); return yuv(alan([[0, 0], [kok(f, -1000, 1000), 0], [0, f(0)]])); }
  if (kk === 2) {
    const m = s.r / s.s, f = (x) => m * x + s.n, C = [s.cx, f(s.cx)], g = (x) => C[1] - (x - C[0]) / m;
    return yuv(alan([[kok(f, -1000, 1000), 0], [kok(g, -1000, 1000), 0], C]));
  }
  if (kk === 3) { const f = (x) => s.py + s.m * (x - s.px), x0 = kok(f, -1000, 1000); return yuv(alan([[x0, 0], [s.vx, 0], [s.vx, f(s.vx)]])); }
  if (kk === 4) {
    const O = [0, 0], A = [s.x1, s.y1], B = [s.x2, s.y2];
    const t = kok((t) => { const M = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; return alan([O, A, M]) - alan([O, M, B]); }, 0, 1);
    return (A[1] + t * (B[1] - A[1])) / (A[0] + t * (B[0] - A[0]));
  }
  const nokta = (x) => [x, (s.c - s.r * x) / s.s], P = [s.px, s.py];
  const x = enaz((x) => uz(P, nokta(x)), -100, 100), H = nokta(x);
  return Math.round((H[0] + H[1]) * 1e4) / 1e4;
};

// --- açık uçlu: konum problemleri ---
// C'nin AB doğrusuna dik ayağı: doğru üzerinde en yakın nokta aranır
const ayak = (A, B, C) => { const n = (k) => [A[0] + k * (B[0] - A[0]), A[1] + k * (B[1] - A[1])]; const k = enaz((k) => uz(C, n(k)), -10, 10); const H = n(k); return [Math.round(H[0] * 1e4) / 1e4, Math.round(H[1] * 1e4) / 1e4]; };
const egim = (P, Q) => (Q[1] - P[1]) / (Q[0] - P[0]);
const uclu = (s) => [[s.ax, s.ay], [s.bx, s.by], [s.cx, s.cy]];
const y4 = (v) => Math.round(v * 1e4) / 1e4;
const parca = (k, s) => {
  if (s.kurgu === 3) {
    const f = (x) => s.p * x, g = (x) => s.q * (s.w - x), x = kok((x) => f(x) - g(x), -100, 100);
    return [() => x, () => f(x), () => alan([[0, 0], [s.w, 0], [x, f(x)]]), () => { const a = Math.atan(s.p) + Math.PI / 2; return Math.tan(a); }][k]();
  }
  const [A, B, C] = uclu(s);
  if (s.kurgu === 1 || !s.kurgu) {
    const H = ayak(A, B, C);
    return [() => egim(A, B), () => C[1] - egim(C, H) * C[0], () => H[0] + H[1], () => y4(uz(C, H))][k]();
  }
  if (s.kurgu === 2) {
    const m = egim(A, B);
    return [() => m, () => C[1] - m * C[0], () => kok((x) => C[1] + m * (x - C[0]), -200, 200), () => y4(uz(C, ayak(A, B, C)))][k]();
  }
  if (s.kurgu === 4) {
    const P = ayak(A, B, C), t = (uz(A, P) / uz(P, B)).toFixed(3);
    return [() => (t === "2.000" ? P[0] + P[1] : NaN), () => egim(C, P), () => y4(uz(P, C)), () => alan([A, B, C])][k]();
  }
  return [() => alan([A, B, C]), () => egim(A, C), () => { const m = -1 / egim(A, C); return B[1] + m * (A[0] - B[0]); }, () => (A[0] + B[0] + C[0] + A[1] + B[1] + C[1]) / 3][k]();
};
S["yazili-mat-10-koordinat-park"] = { parts: { 0: (s) => parca(0, s), 1: (s) => parca(1, s), 2: (s) => parca(2, s), 3: (s) => parca(3, s) } };
module.exports = S;
