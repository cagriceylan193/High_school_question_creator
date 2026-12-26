// Matematik · questions/matematik-11-dortgen-alan.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar koordinatla kurulur, kesişimler doğrusal denklemle, alanlar köşe koordinatlarıyla hesaplanır
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const kes = (a, b, c, d) => { const x = b[0] - a[0], y = b[1] - a[1], z = d[0] - c[0], w = d[1] - c[1], t = ((c[0] - a[0]) * w - (c[1] - a[1]) * z) / (x * w - y * z); return [a[0] + t * x, a[1] + t * y]; };
const uzD = (p, a, b) => (2 * alan(p, a, b)) / uz(a, b);
const ort = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const don = (p, t) => [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t)];
const cok = (n, k) => { const l = [[0, 0]]; for (let i = 0; i < n - 1; i++) { const p = l[l.length - 1], t = (2 * Math.PI * i) / n; l.push([p[0] + k * Math.cos(t), p[1] + k * Math.sin(t)]); } return l; };
const ic = (n) => { const l = cok(n, 1), a = l[1], u = [l[0][0] - a[0], l[0][1] - a[1]], w = [l[2][0] - a[0], l[2][1] - a[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * 180) / Math.PI; };
S["mat-11-cokgen-dortgen-kolay"] = (s) => {
  if (s.kurgu === 1) { let x = 0, y = 0, a = 0, yol = 0; do { x += s.s * Math.cos((a * Math.PI) / 180); y += s.s * Math.sin((a * Math.PI) / 180); a += s.e; yol += s.s; } while (Math.hypot(x, y) > 1e-6 && yol < 9999); return yol; }
  if (s.kurgu === 2) return yuv(alan([0, 0], [s.a, 0], [3 + s.c, s.h], [3, s.h]), 6);
  if (s.kurgu === 3) return yuv(kok((x) => s.m * x + s.a + s.n * x + s.b - 180, 0, 180), 5);
  if (s.kurgu === 4) { const A = [0, 0], C = [s.q, 0], B = [2, -s.p / 3], D = [B[0] + s.p * Math.cos(1.3), B[1] + s.p * Math.sin(1.3)], o = [ort(A, B), ort(B, C), ort(C, D), ort(D, A)]; return yuv(o.reduce((t, p, i) => t + uz(p, o[(i + 1) % 4]), 0), 6); }
  return alan([s.p, 0], [s.w, s.q], [s.r, s.h], [0, s.t]);
};
S["mat-11-dortgen-alan-orta"] = (s) => {
  if (s.kurgu === 1) { const D = [Math.sqrt(s.b ** 2 - s.h ** 2), s.h], B = [s.a, 0], C = [B[0] + D[0], s.h]; return yuv(uzD([0, 0], B, C), 6); }
  if (s.kurgu === 2) { const lo = Math.max(0, s.b ** 2 - s.c ** 2), hi = Math.min(s.a ** 2, s.b ** 2), y = Math.sqrt(lo + (hi - lo) * 0.37), x = Math.sqrt(s.a ** 2 - y * y), z = Math.sqrt(s.b ** 2 - y * y), w = Math.sqrt(s.c ** 2 - z * z); return yuv(uz([x, y], [0, y + w]), 6); }
  if (s.kurgu === 3) { const h = (s.k - 1) / (s.n - 1), A = [0, 0], B = [s.a, 0], C = [4 + s.c, 1], D = [4, 1]; return yuv(uz(kes(A, D, [0, h], [1, h]), kes(B, C, [0, h], [1, h])), 6); }
  if (s.kurgu === 4) return yuv(360 - ic(s.n) - ic(s.m), 6);
  const k = kok((k) => uz([0, 0], [k * (1 - Math.cos(Math.PI / 3)), k * Math.sin(Math.PI / 3)]) - s.d, 0, 500); return yuv(cok(6, k).reduce((t, p, i, l) => t + uz(p, l[(i + 1) % 6]), 0), 4);
};
S["mat-11-dortgen-alan-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((r) => uzD([s.a / 2, r], [s.a, 0], [(s.a + s.c) / 2, 2 * r]) - r, 0.01, 400), 4);
  if (s.kurgu === 2) { const L = s.m + s.n, h = kok((h) => (h * h) / s.m - s.n, 0, 500), A = [0, 0], C = [L, 0], B = [s.m, h], D = [L - s.m, -h]; return yuv(alan(A, B, C, D), 3); }
  if (s.kurgu === 3) { const H = cok(6, 1), c = (i) => H[(i + 6) % 6], p = [0, 1, 2, 3, 4, 5].map((i) => kes(c(i), c(i + 2), c(i + 1), c(i + 3))); return yuv((s.S * s.k * alan(...p)) / alan(...H), 5); }
  if (s.kurgu === 4) { const g = (t) => s.a + (s.c - s.a) * t; const t = kok((t) => ((s.a + g(t)) * t) / 2 - ((g(t) + s.c) * (1 - t)) / 2, 0, 1); return yuv(g(t), 4); }
  return yuv(alan([0, 0], [s.a, s.p], [s.q, s.a]), 6);
};
const petek = (s, n) => { const say = new Map(), w = Math.sqrt(3); for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { const P = [j, j + 1].map((q) => { const t = ((90 + 60 * q) * Math.PI) / 180; return `${Math.round(100 * (i * w + Math.cos(t)))},${Math.round(100 * Math.sin(t))}`; }).sort().join("|"); say.set(P, (say.get(P) || 0) + 1); } return [...say.values()].filter((x) => x === 1).length * s.a; };
S["yazili-mat-11-dortgen-alan"] = { parts: {
  0: (s) => (s.kurgu === 1 ? yuv(uz(cok(6, s.a)[0], cok(6, s.a)[3]), 6) : s.kurgu === 2 ? yuv(alan([0, 0], [s.g, 0], [s.g + s.x, s.d], [s.x, s.d]), 6) : s.kurgu === 3 ? yuv(uz([0, s.q], [-s.p, 0]), 6) : s.kurgu === 4 ? s.a - s.t - s.t : yuv(alan([1, 0], [1 + s.w, 0], [4 + s.w, s.b], [4, s.b]), 6)),
  1: (s) => (s.kurgu === 1 ? petek(s, 2) : s.kurgu === 2 ? s.g * s.n : s.kurgu === 3 ? yuv(alan([0, s.q], [-s.p, 0], [0, -s.r], [s.p, 0]), 6) : s.kurgu === 4 ? sek(s.a, s.t) : yuv(alan([0, 0], [1, 0], [4, s.b], [0, s.b]) + alan([1 + s.w, 0], [s.a, 0], [s.a, s.b], [4 + s.w, s.b]), 6)),
  2: (s) => (s.kurgu === 1 ? petek(s, s.n) : s.kurgu === 2 ? yuv((s.n + 1) * uz([0, 0], [s.x, s.d]), 4) : s.kurgu === 3 ? yuv(2 * uz([0, s.q], [-s.p, 0]) + 2 * uz([0, -s.r], [-s.p, 0]), 6) : s.kurgu === 4 ? yuv(kok((x) => sek(s.a, x) - (s.a ** 2 - 2 * s.z ** 2), 0, s.a / 2), 4) : (s.a * s.b - s.w * s.b) * s.fy),
} };
const sek = (a, t) => alan([t, 0], [a - t, 0], [a, t], [a, a - t], [a - t, a], [t, a], [0, a - t], [0, t]);
module.exports = S;
