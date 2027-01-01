// Matematik · questions/matematik-11-yamuk-kurgu.js için bağımsız çözümler: noktalar koordinata yerleştirilir,
// bilinmeyenler ikiye bölmeyle aranır, uzunluk ve alanlar köşelerden (ayakkabı bağı) ölçülür.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// g'nin [lo, hi] aralığındaki işaret değiştiren kökü
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
// iki çember kesişimi: P'ye r, Q'ya t uzaklıkta, y > 0 olan nokta (P, Q x ekseninde)
const uc = (p, r, q, t) => { const d = q - p, x = (r * r - t * t + d * d) / (2 * d); return [p + x, Math.sqrt(Math.max(0, r * r - x * x))]; };
const kesis = (p, q, r, s) => { const d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]), t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d; return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]; };

S["mat-11-yamuk-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) { const D = [s.l * Math.cos(Math.PI / 3), s.l * Math.sin(Math.PI / 3)], C = [D[0] + s.c, D[1]], B = [C[0] + D[0], 0]; return yuv(uz([0, 0], B) + uz(B, C) + uz(C, D) + uz(D, [0, 0]), 6); }
  if (s.kurgu === 2) { const A = [0, 0], B = [s.a, 0]; const EA = kok((L) => L * (s.c / s.a) - s.x, 0.001, 10000), E = [EA * 0.4, EA * Math.sqrt(1 - 0.16)]; const D = [E[0] + (A[0] - E[0]) * (s.c / s.a), E[1] + (A[1] - E[1]) * (s.c / s.a)]; return yuv(uz(D, A) * (uz(E, B) > 0 ? 1 : 0), 6); }
  if (s.kurgu === 3) { const h = kok((t) => Math.atan2(t, s.a - s.c) - Math.PI / 4, 0.001, 1000); return yuv(alan([0, 0], [s.a, 0], [s.c, h], [0, h]), 6); }
  if (s.kurgu === 4) { const c = s.c, a = s.a, h = (2 * s.S) / c, D = [1, h], C = [1 + c, h]; return yuv(alan([0, 0], [a, 0], C, D), 6); }
  const { w, h, m } = s; return yuv(w * h - alan([w / 2, h], [0, h - m], [w / 2, 0], [w, h - m]), 6);
};
S["mat-11-yamuk-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { // |DC| için çevreden c, |BC| = b koşulundan A açısı aranır; sonra C = 2A ölçülür
    const c = (s.P - s.d - 2 * s.b) / 2, t = kok((q) => uz([c + s.b, 0], [s.d * Math.cos(q) + c, s.d * Math.sin(q)]) - s.b, 0.02, Math.PI / 2 - 0.02), D = [s.d * Math.cos(t), s.d * Math.sin(t)], C = [D[0] + c, D[1]], B = [c + s.b, 0];
    const ac = (v, a, b) => Math.acos(((a[0] - v[0]) * (b[0] - v[0]) + (a[1] - v[1]) * (b[1] - v[1])) / uz(v, a) / uz(v, b));
    return Math.abs(ac(C, B, D) - 2 * ac([0, 0], B, D)) < 1e-6 ? yuv(uz(D, C), 5) : NaN; }
  if (s.kurgu === 2) { const E = [s.a * 0.3, s.a * 0.7], r = 1 - s.c / s.a, D = [E[0] * r, E[1] * r], C = [s.a + (E[0] - s.a) * r, E[1] * r]; const oran = alan(D, C, E) / alan([0, 0], [s.a, 0], C, D); return yuv(s.T * oran, 5); }
  if (s.kurgu === 3) { const c = kok((t) => s.a + 3 * t - s.P, 0, s.P); const x = (s.a - c) / 2, D = [x, Math.sqrt(c * c - x * x)], C = [x + c, D[1]]; const t1 = Math.atan2(C[1], C[0]), t2 = Math.atan2(D[1], D[0]); return Math.abs(t2 - 2 * t1) < 1e-9 ? yuv(uz(C, D), 5) : NaN; }
  if (s.kurgu === 4) { const f = (a) => alan([0, 1], [(s.c + a) / 2, 1], [s.c, 2], [0, 2]) / alan([0, 0], [a, 0], [(s.c + a) / 2, 1], [0, 1]) - s.p / s.q; return yuv(kok(f, s.c, 1000 * s.c), 5); }
  const [O, C] = [uc(-s.u, s.l, s.u, s.l), uc(-s.u, s.s, s.u, s.s)]; return yuv(alan([-s.u, 0], [O[0], O[1]], [s.u, 0], [C[0], C[1]]), 5);
};
S["mat-11-yamuk-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { const h = kok((t) => s.c * -s.a + t * t, 0.001, 10000); return yuv(alan([0, 0], [s.a, 0], [s.c, h], [0, h]), 5); }
  if (s.kurgu === 2) { const D = uc(0, s.d, s.e, s.b); return yuv(alan([0, 0], [s.c + s.e, 0], [D[0] + s.c, D[1]], D), 4); }
  if (s.kurgu === 3) { const px = Math.sqrt(s.e * s.e - s.h * s.h), qx = Math.sqrt(s.g * s.g - s.h * s.h), d = 0.35 * px, A = [0, 0], C = [px, s.h], D = [d, s.h], B = [d + qx, 0]; return yuv(alan(A, B, C, D), 5); }
  if (s.kurgu === 4) { const A = [0, 0], B = [s.a, 0], D = [1, 5], C = [1 + s.c, 5], O = kesis(A, C, B, D), P = kesis([0, O[1]], [1, O[1]], A, D), Q = kesis([0, O[1]], [1, O[1]], B, C); return yuv(uz(P, Q), 5); }
  const x = kok((t) => alan([0, 0], [s.a, t], [s.a, s.a], [t, s.a]) - s.S, 0, s.a); return yuv(uz([0, 0], [s.a, x]), 5);
};
S["yazili-mat-11-yamuk-kurgu"] = { parts: {
  0: (s) => [
    () => s.c + s.m + s.n,
    () => yuv(uz([s.c, 0], [s.c + s.e, 0]), 6),
    () => yuv(kok((x) => (s.p * s.p - x * x) - (s.q * s.q - (s.r - x) ** 2), 0, s.r), 5),
    () => yuv(kok((y) => { const u1 = [s.a, -y], u2 = [s.c, s.h - y]; return u1[0] * u2[0] + u1[1] * u2[1]; }, 0, s.h / 2), 5),
    () => yuv(uc(0, s.d, s.a, s.b)[1], 5),
  ][s.kurgu - 1](),
  1: (s) => [
    () => yuv(alan([0, 0], [s.m + s.c + s.n, 0], [s.m + s.c, s.h], [s.m, s.h]), 5),
    () => { const D = uc(0, s.d, s.e, s.b); return yuv(D[1], 5); },
    () => yuv(2 * uc(0, s.p, s.r, s.q)[1], 5),
    () => yuv(uz([0, s.x], [s.a, 0]), 5),
    () => { const C = uc(0, s.d, s.a, s.b); return yuv(C[0] - (s.a - C[0]), 5); },
  ][s.kurgu - 1](),
  2: (s) => [
    () => yuv(uz([0, 0], [s.m, s.h]) * s.L, 4),
    () => { const D = uc(0, s.d, s.e, s.b); return yuv(alan([0, 0], [s.c + s.e, 0], [D[0] + s.c, D[1]], D), 4); },
    () => { const B = uc(0, s.p, s.r, s.q); return yuv(alan([0, 0], B, [s.r, 0], [B[0], -B[1]]), 4); },
    () => yuv(alan([s.a, 0], [s.c, s.h], [0, s.x]), 4),
    () => { const C = uc(0, s.d, s.a, s.b); return yuv(alan([0, 0], [s.a, 0], C, [s.a - C[0], C[1]]), 4); },
  ][s.kurgu - 1](),
} };
module.exports = S;
