// Matematik · questions/matematik-11-birim-cember.js için bağımsız çözümler: koordinatla kurma, tarama, sayma ve sayısal kök bulma.
"use strict";
const S = {};
const RAD = Math.PI / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [35, 12, 37], [9, 40, 41], [40, 9, 41], [28, 45, 53], [45, 28, 53], [33, 56, 65], [56, 33, 65]];
const aci = (i) => Math.atan2(U[i - 1][0], U[i - 1][1]); // birinci bölgedeki açı (radyan)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const nok = (t, r = 1) => [r * Math.cos(t), r * Math.sin(t)];
const alan = (P) => Math.abs(P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y; }, 0)) / 2;
const arasi = (p, q) => Math.acos(Math.max(-1, Math.min(1, p[0] * q[0] + p[1] * q[1])));
S["mat-11-birim-cember-kolay"] = (s) => {
  if (s.kurgu === 1) { const [x, y] = nok(aci(s.i)); const Q = [y, x]; return yuv((s.k * Q[1]) / Q[0], 9); }
  if (s.kurgu === 2) { let n = 0; for (let x = s.a; x <= s.b; x++) if (Math.sin(x * RAD) * Math.cos(x * RAD) < -1e-9) n++; return n; }
  if (s.kurgu === 3) { const c = U[s.i - 1][2], [x, y] = nok(aci(s.i), s.k * c), P = [[x, y], [-x, y], [-x, -y], [x, -y]]; return yuv(P.reduce((t, p, i) => t + Math.hypot(p[0] - P[(i + 1) % 4][0], p[1] - P[(i + 1) % 4][1]), 0), 5); }
  if (s.kurgu === 4) { const m = s.a / s.b, x = kok((t) => t * t + (m * t) ** 2 - 1, -1, 0); return yuv(x * m * x, 9); }
  return yuv(arasi(nok(18 * s.m * RAD), nok(-18 * s.n * RAD)) / Math.PI, 5);
};
S["mat-11-birim-cember-orta"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let k = 1; k <= s.N; k++) if (nok(k)[s.t] < 0) n++; return n; }
  if (s.kurgu === 2) { let n = 0; for (let x = 0; x < 360; x++) if (Math.cos(x * RAD) > Math.sin(s.a * RAD) + 1e-9) n++; return n; }
  if (s.kurgu === 3) { const [, q, c] = U[s.i - 1], d2 = (2 * (c + q)) / c, t = kok((x) => (Math.cos(x) - 1) ** 2 + Math.sin(x) ** 2 - d2, Math.PI / 2, Math.PI); return yuv(s.k * c * Math.sin(t), 5); }
  if (s.kurgu === 4) { const R = [70, 75, 80, 85, 100, 105, 140, 145, 150, 155, 160, 165, 170, 175, 280, 285, 290, 300, 305, 310, 315, 320, 325, 330, 335, 340].filter((r) => { for (let n = 1; n < 40; n++) { const [x, y] = nok(n * r * RAD); if (x < -1e-9 && y < -1e-9) return n >= 3 && n <= 8; } return false; }); const a = 360 * s.m + R[s.j - 1]; for (let n = 1; n < 99; n++) { const [x, y] = nok(n * a * RAD); if (x < -1e-9 && y < -1e-9) return n; } }
  { const [p, q, c] = U[s.i - 1], x = Math.PI + Math.atan(p / q); return yuv(s.k * c * (Math.sqrt(1 - Math.cos(x) ** 2) + Math.cos(x)), 5); }
};
S["mat-11-birim-cember-zor"] = (s) => {
  if (s.kurgu === 1) {
    // eksen ve y = x simetrileri yeni nokta çıkmayana kadar uygulanır
    const c = U[s.i - 1][2], K = new Map(), sira = [nok(aci(s.i), s.k * c)];
    while (sira.length) { const [x, y] = sira.pop(), ad = yuv(x, 5) + "," + yuv(y, 5); if (K.has(ad)) continue; K.set(ad, [x, y]); sira.push([x, -y], [-x, y], [y, x]); }
    return yuv(alan([...K.values()].sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]))), 4);
  }
  if (s.kurgu === 2) { const x = kok((t) => s.a * Math.sin(Math.PI / 2 + t) ** 2 + s.b * Math.sin(Math.PI - t) ** 2 - s.w, 0, Math.PI / 2); return yuv(Math.tan(Math.PI + x) ** 2, 9); }
  if (s.kurgu === 3) { const yol = 2 * Math.PI * s.r, bas = kok((g) => (2 * Math.PI - g) * (s.r + s.d) - yol, 0, 2 * Math.PI); return yuv(bas / RAD, 5); }
  if (s.kurgu === 4) { const a = [10, 12, 15, 18, 20, 30, 36, 45, 50, 60, 70][s.j - 1]; let n = 0; for (let k = 1; k <= s.N; k++) if (Math.abs(Math.sin(k * a * RAD) - Math.sin(a * RAD)) < 1e-9) n++; return n; }
  { let t = 0; for (let i = 0; i <= s.n; i++) t += Math.abs(nok((Math.PI * i) / s.n, s.r)[0] - -s.r); return yuv(t, 5); }
};
S["yazili-mat-11-birim-cember"] = { parts: (() => {
  const th = (s) => [127, 143, 217, 233, 307, 323][s.j - 1];
  // sin 37° = 0,6 kabulüyle referans açının koordinatları
  const uc = (s) => { const t = th(s) * RAD, x = Math.cos(t), y = Math.sin(t), L = 5 * s.k, b = Math.abs(x) > Math.abs(y); return [Math.sign(x) * L * (b ? 0.8 : 0.6), Math.sign(y) * L * (b ? 0.6 : 0.8)]; };
  const esas = (d) => { let t = d; while (t < 0) t += 360; while (t >= 360) t -= 360; return t; };
  const kemer = (s) => { const c = U[s.i - 1][2] * s.k, t = aci(s.i), B = [c * Math.sin(t), c * Math.cos(t)], A = [-B[0], B[1]], T = [0, c]; return { A, B, T }; };
  return {
    0: (s) => yuv([() => esas(-(360 * s.m + 360 - 4 * s.r)), () => uc(s)[0], () => s.b + s.a * Math.sin(150 * RAD), () => Math.hypot(kemer(s).B[0] - kemer(s).A[0], 0), () => esas((s.k * 360) / s.z)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => { let g = 0; const e = esas(-(360 * s.m + 360 - 4 * s.r)); while (g >= 0) g = e - 360; return g; }, () => uc(s)[1], () => { let m = -99; for (let x = 30; x <= 210; x++) m = Math.max(m, s.b + s.a * Math.sin(x * RAD)); return m; }, () => kemer(s).T[1] - kemer(s).B[1], () => ((2 * 3 * s.r) / s.z) * s.k][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { const e = esas(-(360 * s.m + 360 - 4 * s.r)); let t = 0; for (let x = 720; x <= 1440; x++) if (esas(x) === e) t += x; return t; }, () => { const [x, y] = uc(s); return x * Math.cos(Math.PI / 2) - y * Math.sin(Math.PI / 2); }, () => { let m = 99; for (let x = 30; x <= 210; x++) m = Math.min(m, s.b + s.a * Math.sin(x * RAD)); return m; }, () => (kemer(s).B[0] - kemer(s).T[0]) ** 2 + (kemer(s).B[1] - kemer(s).T[1]) ** 2, () => { let n = 1; while ((s.k + n) % s.z !== 0) n++; return n; }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
