// Matematik · questions/matematik-11-dortgen-yorum.js için bağımsız çözümler: şekil koordinatla kurulur, uzunluk ve alanlar ölçülür, en küçük/en büyük değerler taranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// ayakkabı bağı formülüyle alan
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const cevre = (...P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
const rad = (d) => (d * Math.PI) / 180;
const kok = (g, y, a, b) => { let lo = a, hi = b; const art = g(b) > g(a); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) < y) === art) lo = m; else hi = m; } return (lo + hi) / 2; };
// merkezi (0,0), iki yarıçapı verilen iki çemberin kesişimi
const kesisim = (P, r, Q, s) => { const d = uz(P, Q), a = (r * r - s * s + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r * r - a * a)), e = [(Q[0] - P[0]) / d, (Q[1] - P[1]) / d]; return [P[0] + a * e[0] - h * e[1], P[1] + a * e[1] + h * e[0]]; };
S["mat-11-dortgen-yorum-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], B = [s.a, 0], D = [s.b * Math.cos(rad(s.A)), s.b * Math.sin(rad(s.A))], C = [B[0] + D[0], D[1]]; return yuv(cevre(A, B, C, D), 4); }
  if (s.kurgu === 2) { const o = s.d / 2, g = o * Math.tan(rad(60)); return yuv(cevre([-g, 0], [0, -o], [g, 0], [0, o]), 4); }
  if (s.kurgu === 3) { const x = (s.a - s.c) * 0.4, D = [x, s.h], C = [x + s.c, s.h]; return yuv(alan([0, 0], [s.a + s.d, 0], C, D) - alan([0, 0], [s.a, 0], C, D), 4); }
  if (s.kurgu === 4) { const t = rad(s.A / 2), B = [-Math.sin(t), -Math.cos(t)], ac = Math.atan2(-B[1], -B[0]), yon = ac - rad(s.B), C = [0, B[1] + ((0 - B[0]) / Math.cos(yon)) * Math.sin(yon)], D = [-B[0], B[1]]; const v1 = [B[0] - C[0], B[1] - C[1]], v2 = [D[0] - C[0], D[1] - C[1]]; return yuv((Math.acos((v1[0] * v2[0] + v1[1] * v2[1]) / Math.hypot(...v1) / Math.hypot(...v2)) * 180) / Math.PI, 4); }
  { let n = 0; for (let d = 1; d <= 4 * s.a; d++) if (s.a + s.a > d && s.a + d > s.a) n++; return n; }
};
S["mat-11-dortgen-yorum-orta"] = (s) => {
  const rb = (e, g) => alan([-e / 2, 0], [0, -g / 2], [e / 2, 0], [0, g / 2]);
  if (s.kurgu === 1) return yuv(kok((x) => rb(x + s.p, s.f - s.q) - rb(x, s.f), 0, 0.01, 1000), 4);
  if (s.kurgu === 2) { const v = s.b, dik = (a, b) => alan([0, 0], [a, 0], [a, b], [0, b]); return yuv(kok((d) => dik(v + d - s.k, v + s.k) - dik(v + d, v), s.S, 0, 500), 4); }
  if (s.kurgu === 3) { const AD = s.h / Math.sin(rad(30)), AB = s.k / Math.sin(rad(30)), D = [AD * Math.cos(rad(30)), AD * Math.sin(rad(30))]; return yuv(alan([0, 0], [AB, 0], [AB + D[0], D[1]], D), 4); }
  if (s.kurgu === 4) { const p = s.m / 3, e = s.m - p; const EB = p, A = [0, 0], E = [s.c, 0], B = [s.c + EB, 0], C = kesisim(E, e / 2, B, e / 2), D = [C[0] - s.c, C[1]]; return yuv(cevre(A, B, C, D) - cevre(E, B, C) + s.m, 4); }
  { const coz = (g) => kok(g, 0, -1000, 1000), x = coz((t) => s.m * t + s.p - (t + s.q)), y = coz((t) => s.n * t + s.r - (t + s.t)); return yuv(s.m * x + s.p + (x + s.q) + s.n * y + s.r + (y + s.t), 4); }
};
S["mat-11-dortgen-yorum-zor"] = (s) => {
  if (s.kurgu === 1) {
    // O = (0,0); A solda, B altta, C sağda, D üstte: OA taranarak öbür uzaklıklar kurulur
    const tOA = (x) => { const o2 = Math.sqrt(s.a ** 2 - x * x); return { o2, oc: Math.sqrt(s.b ** 2 - o2 * o2), x }; };
    let x = s.a - 1e-6; while (x > 0) { const k = tOA(x); if (k.o2 < s.b && s.c > k.oc) break; x -= s.a / 5000; }
    const k = tOA(x), od = Math.sqrt(s.c ** 2 - k.oc ** 2); return yuv(uz([-k.x, 0], [0, od]), 4);
  }
  if (s.kurgu === 2) { let en = 0; for (let e = 0; e <= s.S; e += 0.5) for (let t = 15; t <= 90; t += 15) { const g = s.S - e, u = [Math.cos(rad(t)), Math.sin(rad(t))]; en = Math.max(en, alan([-e / 2, 0], [-u[0] * g / 2, -u[1] * g / 2], [e / 2, 0], [u[0] * g / 2, u[1] * g / 2])); } return yuv(en, 4); }
  if (s.kurgu === 3) { let en = Infinity; for (let i = -40000; i <= 40000; i++) { const x = i / 1000; en = Math.min(en, cevre([0, 0], [s.a, 0], [x + s.c, s.h], [x, s.h])); } return yuv(en, 4); }
  if (s.kurgu === 4) { const u = kok((x) => Math.hypot(x, s.P / 2 - x), s.d, s.P / 4, s.P / 2); return yuv(alan([0, 0], [u, 0], [u, s.P / 2 - u], [0, s.P / 2 - u]), 4); }
  { let n = 0; for (let d = 1; d <= s.a + s.b; d++) { if (!(d > Math.abs(s.a - s.b) && d < s.a + s.b)) continue; const A = [s.a, 0], C = kesisim([0, 0], s.b, A, d); if (C[0] > 1e-7) n++; } return n; }
};
S["yazili-mat-11-dortgen-yorum"] = { parts: (() => {
  const dikdortgen = (s) => { const A = [0, 0], B = [s.a, 0], C = kesisim(A, s.r, B, s.b), D = [C[0] - s.a, C[1]]; return [A, B, C, D]; };
  const par = (b, h) => alan([0, 0], [b, 0], [b + 3, h], [3, h]);
  const delt = (s) => { const B = [-s.t, 0], D = [s.t, 0], A = [0, Math.sqrt(s.u ** 2 - s.t ** 2)], C = [0, -Math.sqrt(s.w ** 2 - s.t ** 2)]; return [A, B, C, D]; };
  const dler = (s) => { const l = []; for (let x = 1; x < s.s; x++) if (x <= s.s - x) l.push(alan([0, 0], [x, 0], [x, s.s - x], [0, s.s - x])); return l; };
  return {
    0: (s) => [() => { const [, B, , D] = dikdortgen(s); return yuv(uz(B, D), 4); }, () => yuv(par(s.b, s.h), 4), () => yuv(alan([0, 0], [s.m + s.d, 0], [s.m - s.d, s.h], [0, s.h]), 4), () => { const [A, , C] = delt(s); return yuv(uz(A, C), 4); }, () => dler(s).length][s.kurgu - 1](),
    1: (s) => [() => { const P = dikdortgen(s); return yuv(alan(...P), 4); }, () => yuv(par(s.b + s.x, s.h - s.y), 4), () => yuv(kok((ab) => (ab + (ab - s.k)) / 2, s.m, 0, 100), 4), () => yuv(alan(...delt(s)), 4), () => Math.max(...dler(s))][s.kurgu - 1](),
    2: (s) => [() => { const [A, B, C, D] = dikdortgen(s), O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]; return yuv(cevre(A, B, O), 4); }, () => yuv(kok((h) => par(s.b + 2 * s.x, h), par(s.b, s.h), 0, 100), 4), () => yuv(alan([0, 0], [s.k, 0], [0, s.h]), 4), () => { const [A, B, C, D] = delt(s); return yuv(alan(A, B, [0, C[1] - s.x], D) - alan(A, B, C, D), 4); }, () => Math.min(...dler(s))][s.kurgu - 1](),
  };
})() };
module.exports = S;
