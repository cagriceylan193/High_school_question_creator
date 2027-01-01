// Matematik · questions/matematik-11-radyan-kurgu.js için bağımsız çözümler: koordinatla kurma, parça parça toplama, tarama ve sayma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const RD = (t) => (t * Math.PI) / 180;
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [35, 12, 37], [9, 40, 41], [40, 9, 41], [28, 45, 53], [45, 28, 53], [33, 56, 65], [56, 33, 65]];
const nok = (d, r = 1) => [r * Math.cos(RD(d)), r * Math.sin(RD(d))];
// iki doğrultu arasındaki açı (derece), skaler çarpımla
const arasi = (p, q) => (Math.acos(Math.max(-1, Math.min(1, (p[0] * q[0] + p[1] * q[1]) / Math.hypot(...p) / Math.hypot(...q)))) * 180) / Math.PI;
// kapalı çokgen alanı (ayakkabı bağı)
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const enBuyuk = (g, a, b) => { for (let i = 0; i < 300; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (g(p) < g(q)) a = p; else b = q; } return g((a + b) / 2); };
const esas = (d) => { let x = d; while (x >= 360) x -= 360; while (x < 0) x += 360; return x; };
S["mat-11-radyan-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(arasi(nok((s.k * 180) / s.n), nok((-s.l * 180) / s.n)), 4);
  if (s.kurgu === 2) { const [a, b] = U[s.i - 1]; let lo = 0, hi = 1; for (let i = 0; i < 100; i++) { const k = (lo + hi) / 2; if (Math.hypot(a * s.g * k, b * s.g * k) > 1) hi = k; else lo = k; } return yuv(1 / lo, 6); }
  if (s.kurgu === 3) { const x = Math.asin(s.m / 10); return yuv(s.a * Math.sin(Math.PI - x) + s.b * Math.sin(Math.PI + x) + s.c * Math.cos(Math.PI / 2 - x), 5); }
  if (s.kurgu === 4) { const th = (s.r * s.j) / 4 / s.r; let t = 0; const n = 20000; for (let i = 0; i < n; i++) t += Math.hypot(...[0, 1].map((e) => nok(((th * (i + 1)) / n) * (180 / Math.PI), s.r + s.d)[e] - nok(((th * i) / n) * (180 / Math.PI), s.r + s.d)[e])); return yuv(t, 4); }
  const th = (s.a / s.b) * 180; return yuv((s.V * th) / 240, 4);
};
S["mat-11-radyan-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(enBuyuk((r) => (r * (s.L - 2 * r)) / 2, 0, s.L / 2), 4);
  if (s.kurgu === 2) { const [p, q] = U[s.i - 1], th = (Math.atan2(p, q) * 180) / Math.PI, [a, b] = nok(th + 90); return yuv(s.m * b - s.n * a, 6); }
  if (s.kurgu === 3) { const [, q, w] = U[s.i - 1], A = (Math.acos(q / w) * 180) / Math.PI; return yuv(alan([[0, 0], [s.c, 0], nok(A, s.b)]), 4); }
  if (s.kurgu === 4) { const th = s.j === 1 ? 90 : 150, sekt = (s.r * s.r * ((th * 3) / 180)) / 2; return yuv(sekt - alan([[0, 0], nok(0, s.r), nok(th, s.r)]), 4); }
  // θ, π'nin (m+n)'de birlik katlarında taranır: iki bitim noktası x eksenine göre simetrik mi?
  let say = 0; const N = 2 * (s.m + s.n) * 10; for (let i = 1; i < N / 2; i++) { const t = (2 * Math.PI * i) / N; if (Math.abs(Math.cos(s.m * t) - Math.cos(s.n * t)) < 1e-9 && Math.abs(Math.sin(s.m * t) + Math.sin(s.n * t)) < 1e-9) say++; } return say;
};
S["mat-11-radyan-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { const r = 6400 * Math.cos(RD(60)); const fark = Math.min(esas(s.a + s.b), 360 - esas(s.a + s.b)); return yuv((r * fark * 3) / 180, 3); }
  if (s.kurgu === 2) { // köşe merkezlerinin çevresi + köşelerdeki dış açılar
    const K = [[0, 0], [2 * s.r * (s.m - 1), 0], [2 * s.r * (s.m - 1), 2 * s.r * (s.n - 1)], [0, 2 * s.r * (s.n - 1)]]; let t = 0, aci = 0; K.forEach((p, i) => { const q = K[(i + 1) % 4], o = K[(i + 3) % 4]; t += Math.hypot(q[0] - p[0], q[1] - p[1]); aci += 180 - arasi([o[0] - p[0], o[1] - p[1]], [q[0] - p[0], q[1] - p[1]]); }); return yuv(t + (aci * 3 * s.r) / 180, 4); }
  if (s.kurgu === 3) { let a = 0, b = Math.PI / 2 - 1e-9; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((1 + Math.sin(m)) / Math.cos(m) > s.p / s.q) b = m; else a = m; } return yuv(Math.cos(a), 6); }
  if (s.kurgu === 4) { let say = 0; const adim = 1 / (2 * (s.a + s.b)); for (let i = 1; i < 2e6; i++) { const t = i * adim, P = nok((180 * t) / s.a), Q = nok(90 + (180 * t) / s.b); if (Math.abs(P[0] + Q[0]) < 1e-8 && Math.abs(P[1] - Q[1]) < 1e-8 && ++say === s.n) return yuv(t, 6); } }
  const R = s.R; let lo = 0, hi = R; for (let i = 0; i < 100; i++) { const r = (lo + hi) / 2, C = nok(90, R - r), d = Math.abs(C[0] * Math.sin(RD(60)) - C[1] * Math.cos(RD(60))); if (d > r) lo = r; else hi = r; } return yuv((R * R * 1) / 2 - 3 * lo * lo, 3);
};
S["yazili-mat-11-radyan-kurgu"] = { parts: (() => {
  const uydu = (s, dk) => { let d = 0; const adim = s.T / 24; for (let i = 0; i < Math.round(dk / adim); i++) d += 15; return d; };
  const nk = (s) => { const [p, q] = U[s.i - 1], x = (Math.atan2(p, q) * 180) / Math.PI; return [nok(x, s.r), nok(180 - x, s.r), nok(180 + x, s.r)]; };
  const sek = (k, R) => { const n = 20000, l = [[0, 0]]; for (let i = 0; i <= n; i++) l.push(nok((30 * k * i) / n, R)); const th = (30 * k * 3) / 180; return (alan(l) / ((R * R * RD(30 * k)) / 2)) * ((R * R * th) / 2); };
  const kol = (s) => [30 * s.a, -45 * s.b, 60 * s.c];
  return {
    0: (s) => yuv([() => uydu(s, s.t), () => sek(s.k, s.R), () => nk(s)[1][0], () => arasi(nok(0), nok(360 / s.n)), () => kol(s).reduce((a, b) => a + b, 0)][s.kurgu - 1](), 3),
    1: (s) => yuv([() => (uydu(s, s.t) * 3 * s.R) / 180, () => { let t = 0, a = 0; while (a < 30 * s.k - 1e-9) { a += 180 / s.w; t++; } return t; }, () => nk(s)[2][1], () => ((360 / s.n) * 3 * s.r) / 180, () => esas(kol(s).reduce((a, b) => a + b, 0))][s.kurgu - 1](), 3),
    2: (s) => yuv([() => { let a = 0; for (let i = 0; i < Math.round(s.z / (s.T / 12)); i++) a = esas(a + 30); return a; }, () => sek(s.k, s.R + s.d) - sek(s.k, s.R), () => alan(nk(s)), () => { let a = 0; for (let i = 0; i < s.t; i++) a = esas(a + (s.k * 360) / 60); return a; }, () => kol(s).reduce((a, b) => a + (Math.abs(b) * 3 * s.L) / 180, 0)][s.kurgu - 1](), 3),
  };
})() };
module.exports = S;
