// Matematik · questions/matematik-11-veri-cikarim.js için bağımsız çözümler: veri noktaları yeniden kurulur, sayma, tarama ve deneme yapılır.
"use strict";
const S = {};
const ort = (l) => l.reduce((t, x) => t + x, 0) / l.length;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const AX = [[1, 2, 4, 5, 7], [1, 3, 5, 7, 9], [2, 3, 4, 6, 8], [1, 4, 6, 8, 9], [3, 4, 5, 8, 10], [1, 2, 6, 9, 10]];
const BX = [[4, 6, 8, 9, 10], [6, 7, 8, 9, 10], [5, 6, 7, 9, 10], [3, 5, 7, 8, 10], [1, 2, 5, 6, 7], [4, 5, 7, 8, 9]];
const VY = [[1, 0, 1, 1, 0, 0], [0, 1, 0, 0, 1, 0], [1, 1, 0, 1, 1, 1], [0, 1, 1, 0, 1, 1], [1, 0, 0, 0, 0, 1], [0, 1, 1, 1, 0, 0]];
const ARTAN = [[1, 4, 2, 3, 6, 7, 5, 8], [2, 4, 1, 5, 3, 6, 7, 8], [1, 2, 3, 5, 7, 4, 8, 6], [1, 3, 5, 6, 8, 2, 7, 4], [2, 3, 1, 4, 8, 7, 5, 6], [3, 2, 5, 6, 4, 7, 1, 8], [4, 2, 1, 5, 6, 7, 3, 8], [1, 8, 4, 2, 3, 6, 5, 7], [3, 6, 1, 4, 2, 8, 5, 7], [2, 1, 3, 8, 5, 4, 7, 6]];
S["mat-11-veri-cikarim-kolay"] = (s) => {
  if (s.kurgu === 1) { const A = AX[s.i - 1].map((x) => x + s.s), B = BX[s.i - 1].map((x) => x + s.s), gecer = (l, x) => x >= Math.min(...l) && x <= Math.max(...l); return [...A, ...B].filter((x) => gecer(A, x) && gecer(B, x)).length; }
  if (s.kurgu === 2) { const X = [0, s.g, s.g + 1, s.g + 2, s.g + 4, s.g + 5, s.g + 5 + s.h].map((d) => d + s.p), ac = (l) => Math.max(...l) - Math.min(...l); return Math.max(...X.map((_, i) => ac(X) - ac(X.filter((__, j) => j !== i)))); }
  if (s.kurgu === 3) { let say = 0; VY[s.i - 1].forEach((ic, k) => { const y = k + 1 + s.n, P = ic ? (s.w === 0 ? [y - 2, y + 1] : [y - 1, y + 2]) : (k + s.i) % 2 ? [y + 1, y + 3] : [y - 3, y - 1]; if (Math.min(...P) < y && y < Math.max(...P)) say++; }); return say; }
  if (s.kurgu === 4) { const { ax, dx, dy, t } = s, A = [[ax + 1, t + 3], [ax + 2, t + 1], [ax + 3, t + 2]], B = [[ax + 1 + dx, t + 1 + dy], [ax + 1 + dx, t + 4 + dy], [ax + 4 + dx, t + 1 + dy]]; return yuv(ort(B.map((p) => p[0])) - ort(A.map((p) => p[0])) + ort(B.map((p) => p[1])) - ort(A.map((p) => p[1]))); }
  { const X = [s.p]; for (let k = 1; k <= 5; k++) X.push(X[k - 1] + (k === s.j ? s.G : 1)); let en = 1; for (let k = 2; k < 6; k++) if (X[k] - X[k - 1] > X[en] - X[en - 1]) en = k; return s.m * ((X[en] + X[en - 1]) / 2) + s.n; }
};
S["mat-11-veri-cikarim-orta"] = (s) => {
  if (s.kurgu === 1) { const U = s.L + s.s * s.w, b = s.a + s.w; for (let m = -50; m < 0; m++) for (let n = 0; n < 2000; n++) { const f = (x) => m * x + n; if (f(s.a) === U && f(b) === s.L) return f(s.a + s.k); } }
  if (s.kurgu === 2) { const B = [[s.c - 2, s.c - 2 + s.n + s.d + s.e], [s.c, s.c + s.n + s.d - 2 * s.e], [s.c + 2, s.c + 2 + s.n + s.d + s.e]]; const b = ort(B.map((p) => p[1])) - ort(B.map((p) => p[0])); return yuv(b - s.n); }
  if (s.kurgu === 3) { const p = s.X + s.u * (s.n + 1), q = s.Y + s.w * (s.n + 1); for (let N = 1; N < 100; N++) if (Math.abs((N * s.X + p) / (N + 1) - (s.X + s.u)) < 1e-9) return yuv((N * s.Y + q) / (N + 1)); }
  if (s.kurgu === 4) { const Y = s.m * (s.a + s.w + s.e) + s.n; let d = 0; while (s.m * (s.a + s.w + d) + s.n < Y) d++; return d; }
  { const ortx = s.a + (s.h * (s.N - 1)) / 2; for (let h = 1; h < 50; h++) { const X = Array.from({ length: s.N }, (_, k) => s.a + k * h); if (Math.abs(ort(X) - ortx) < 1e-9) return Math.max(...X.map((x) => s.m * x + s.n)); } }
};
S["mat-11-veri-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) {
    const C = [[1, 1], [3, 2], [1, 0], [2, -2]], U1 = [[2, 1], [-3, 1], [1, -2]], U2 = [[-2, -2], [0, 3], [2, -1]];
    const P = [...C.slice(0, s.p).flatMap(([a, b]) => [[a, b], [-a, -b]]), ...(s.p === 1 ? [...U1, ...U2] : s.p === 4 ? [] : U1)].map(([a, b]) => [s.cx + s.z * a, s.cy + b]);
    const mx = ort(P.map((p) => p[0])), my = ort(P.map((p) => p[1])); let say = 0;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const K = P.filter((_, k) => k !== i && k !== j); if (Math.abs(ort(K.map((p) => p[0])) - mx) < 1e-9 && Math.abs(ort(K.map((p) => p[1])) - my) < 1e-9) say++; }
    return say;
  }
  if (s.kurgu === 2) { const ox = s.n === 4 ? [-2, -1, 1, 2] : [-2, -1, 0, 1, 2], g = s.n === 4 ? [1, -1, -1, 1] : [1, -1, 0, -1, 1]; const P = ox.map((o, k) => [s.X + o, s.X + o + s.c + s.d + g[k]]); for (let k = 1; k < 100; k++) { P.push([s.px, s.px + s.c - s.e]); if (Math.abs(ort(P.map((p) => p[1])) - ort(P.map((p) => p[0])) - s.c) < 1e-9) return k; } }
  if (s.kurgu === 3) { const A = (x) => x + s.k + 1, B = (x) => 2 * x + 1; let m = 0; for (let x = 0; x <= 10; x += 0.25) if (x >= 1 && x <= s.q && x >= s.s && x <= s.q + 2) m = Math.max(m, Math.abs(A(x) - B(x))); return yuv(s.u * m); }
  if (s.kurgu === 4) { const Y = ARTAN[s.i - 1]; let en = 0; for (let k = 0; k < 256; k++) { const L = Y.filter((_, j) => (k >> j) & 1); if (L.every((y, j) => j === 0 || y > L[j - 1])) en = Math.max(en, L.length); } return Y.length - en; }
  { const { m, n, a, du, w, dq } = s, lo = m * (a + du) + n - 1, hi = m * (a + w + dq) + n; let say = 0; for (let x = a; x <= a + w; x++) if (m * x + n >= lo && m * x + n <= hi) say++; return say; }
};
const Y4 = (s) => s.m * (s.a + s.w + s.dd) + s.n + s.s * (s.w + s.dd);
S["yazili-mat-11-veri-cikarim"] = { parts: {
  0: (s) => yuv([() => ort([s.Y - 2, s.Y + 1, s.Y - 1, s.Y, s.Y + 2]), () => s.a + s.w - s.a, () => ort([...Array(2 * s.t).fill(s.xa), ...Array(3 * s.t).fill(s.xa + 5 * s.d)]), () => s.m * (s.a + s.w) + s.n, () => s.m * s.X + s.n][s.kurgu - 1](), 4),
  1: (s) => yuv([() => ort([s.Y - 2, s.Y + 1, s.Y - 1, s.Y, s.Y + 2, s.Y + 6 * s.k]), () => { const y = (x) => s.m * x + s.n; return (y(8) - y(2)) / 6; }, () => ort([...Array(2 * s.t).fill(s.ya), ...Array(3 * s.t).fill(s.ya + 5 * s.e)]), () => Y4(s) - (s.m * (s.a + s.w + s.dd) + s.n), () => { const gy = s.m * s.X + s.n; let b = -999; while (s.m2 * s.X + b !== gy) b++; return b; }][s.kurgu - 1](), 4),
  2: (s) => yuv([() => { let y = -999; while (Math.abs(ort([s.Y - 2, s.Y + 1, s.Y - 1, s.Y, s.Y + 2, s.Y + 6 * s.k, y]) - s.Y) > 1e-9) y++; return y; }, () => s.m * s.z + s.n - 100, () => { const ax = ort([...Array(2).fill(s.xa)]), bx = s.xa + 5 * s.d; return (s.ya + 5 * s.e - s.ya) / (bx - ax); }, () => (Y4(s) - (s.m * s.a + s.n)) / (s.a + s.w + s.dd - s.a), () => { let x = s.X; const ece = (t) => s.m2 * t + s.m * s.X + s.n - s.m2 * s.X; while (s.m * x + s.n - ece(x) < (s.m - s.m2) * s.j) x++; return x; }][s.kurgu - 1](), 2),
} };
module.exports = S;
