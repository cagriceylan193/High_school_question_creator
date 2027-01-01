// Matematik · questions/matematik-11-ozel-dortgen.js için bağımsız çözümler: şekil koordinatla kurulur, ölçüler ve açılar hesaplanır, bilinmeyen ikiye bölme ile aranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const rad = (d) => (d * Math.PI) / 180;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const aci = (a, o, b) => { const u = [a[0] - o[0], a[1] - o[1]], v = [b[0] - o[0], b[1] - o[1]]; return (Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180) / Math.PI; };
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const izd = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [a[0] + u[0] * t, a[1] + u[1] * t]; };
const yans = (p, a, b) => { const m = izd(p, a, b); return [2 * m[0] - p[0], 2 * m[1] - p[1]]; };
const kes = (a, b, c, d) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]); return [a[0] + r[0] * t, a[1] + r[1] * t]; };
// dışbükey çokgeni öbür dışbükey çokgene (saat yönünün tersine) kırpar
const kirp = (P, Q) => Q.reduce((l, a, i) => { const b = Q[(i + 1) % Q.length], ic = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= -1e-12, c = []; l.forEach((p, j) => { const q = l[(j + 1) % l.length]; if (ic(p)) c.push(p); if (ic(p) !== ic(q)) c.push(kes(p, q, a, b)); }); return c; }, P);

S["mat-11-ozel-dortgen-kolay"] = (s) => {
  if (s.kurgu === 1) { const edf = (t) => { const A = [0, 0], B = [11, 0], D = [10 * Math.cos(rad(t)), 10 * Math.sin(rad(t))], C = [B[0] + D[0], D[1]]; return aci(izd(D, A, B), D, izd(D, B, C)); }; const t = kok((x) => edf(x) - s.a, 20, 89); const D = [10 * Math.cos(rad(t)), 10 * Math.sin(rad(t))]; return yuv(aci([0, 0], [11, 0], [11 + D[0], D[1]]), 5); }
  if (s.kurgu === 2) { const D = [Math.cos(rad(s.a)), Math.sin(rad(s.a))]; return yuv(aci([0, 0], D, [0, -1]), 5); }
  if (s.kurgu === 3) { const D = [Math.cos(rad(s.a)), Math.sin(rad(s.a))], C = [D[0] + 1, D[1]], B = [1 + 2 * D[0], 0]; return yuv(aci([0, 0], C, B), 5); }
  if (s.kurgu === 4) { const h = s.A / s.s, t = Math.asin(h / s.s), B = [s.s, 0], D = [s.s * Math.cos(t), h], C = [B[0] + D[0], h], P = [0.3 * s.s + 0.6 * D[0], 0.6 * h], K = [[0, 0], B, C, D]; return yuv(K.reduce((top, a, i) => top + uz(P, izd(P, a, K[(i + 1) % 4])), 0), 5); }
  { const h = (2 * s.S) / (s.a + s.c); return yuv(alan([[0, 0], [s.a, 0], [1, h]]), 5); }
};
S["mat-11-ozel-dortgen-orta"] = (s) => {
  if (s.kurgu === 1) { const B1 = (t) => [Math.cos(rad(t)), Math.sin(rad(t))]; const t = kok((x) => aci([1, 1], [1, 0], B1(x)) - s.a, 1, 89); return yuv(aci(B1(t), [0, 0], [0, 1]), 5); }
  if (s.kurgu === 2) { const F = [6, 3], E = [6 - 3 / Math.tan(rad(s.b)), 0]; return yuv(aci([0, 0], E, yans([10, 0], E, F)), 5); }
  if (s.kurgu === 3) { const u = s.p, v = s.q, ust = s.w / s.q; return yuv(alan([[0, 0], [u + v, 0], [u + v + 0.5, 1 + ust], [0.5, 1 + ust]]) , 5); }
  if (s.kurgu === 4) { const kare = (f) => { const P = kes([0, 0], [1000, 1000], [s.e / 2, 0], [0, f / 2]); return 2 * P[0]; }; return yuv(kok((f) => kare(f) - s.s, 0.001, 1e5), 5); }
  return yuv(kok((h) => { const C = [1 + s.c, h], E = [(s.a + C[0]) / 2, h / 2]; return alan([[0, 0], E, [1, h]]) - s.S; }, 0.001, 1000), 5);
};
S["mat-11-ozel-dortgen-zor"] = (s) => {
  if (s.kurgu === 1) { const a = 3 * s.m, k = [[0, 0], [a, 0], [a, a], [0, a]], c = Math.cos(rad(30)), n = Math.sin(rad(30)), R = k.map(([x, y]) => [c * x - n * y, n * x + c * y]); return yuv(alan(kirp(k, R)) / Math.sqrt(3), 5); }
  if (s.kurgu === 2) { const B = [s.a, 0], D = [0, s.b], E = [kok((x) => uz([x, 0], B) - uz([x, 0], D), -1e4, 1e4), 0], F = [kok((x) => uz([x, s.b], B) - uz([x, s.b], D), -1e4, 1e4), s.b]; return yuv(uz(E, F), 5); }
  if (s.kurgu === 3) { const t = Math.tan(rad(s.al)), h = kok((y) => s.a - y * t - y / t - s.c, 0, 1e4); return yuv(uz([s.a / 2, 0], [(h / t + s.a - h * t) / 2, h]), 5); }
  if (s.kurgu === 4) { const E = [s.a, s.p], x = kok((q) => aci(E, [0, 0], [q, s.a]) - 45, 0, s.a); return yuv(uz(E, [x, s.a]), 5); }
  { const E = [s.a, s.p], F = [s.a - s.p, s.a], P = kes([0, 0], E, [s.a, 0], F); return yuv(alan([P, E, [s.a, s.a], F]), 5); }
};
S["yazili-mat-11-ozel-dortgen"] = { parts: (() => {
  const don = (p, d) => [p[0] * Math.cos(rad(d)) - p[1] * Math.sin(rad(d)), p[0] * Math.sin(rad(d)) + p[1] * Math.cos(rad(d))];
  const P1 = (s) => { const D = don([7, 0], s.a), B = [10, 0]; return { A: [0, 0], B, C: [10 + D[0], D[1]], D, E: don(B, -60), F: don(D, 60) }; };
  // E başlangıç noktası: B = (g, 0), C noktası |CE| ve |CB| uzunluklarından
  const P2 = (s) => { const g = s.a - s.c, x = kok((t) => t * t - (t - g) * (t - g) - (s.l * s.l - s.m * s.m), -1e4, 1e4), h = Math.sqrt(s.l * s.l - x * x); return { E: [0, 0], B: [g, 0], C: [x, h], A: [-s.c, 0], D: [x - s.c, h] }; };
  const P3 = (s) => { const M = [s.a / 2, 0], D = [0, s.a], C = [s.a, s.a], G = [0, kok((y) => uz([0, y], M) - uz([0, y], D), 0, s.a)], H = [s.a, kok((y) => uz([s.a, y], M) - uz([s.a, y], D), 0, s.a)], C1 = yans(C, G, H), N = kes(M, C1, [s.a, 0], C); return { G, H, N }; };
  // eşkenar dörtgenin yarım düşey köşegeni: kenar s, yarım yatay köşegen g iken uzunluk koşulundan
  const yari = (s, g) => kok((y) => uz([g, 0], [0, y]) - s.s, 0, s.s);
  const hole = (s) => [[-s.q, 0], [0, -s.p], [s.q, 0], [0, s.p]];
  return {
    0: (s) => yuv([() => { const k = P1(s); return aci(k.F, k.D, k.C); }, () => { const k = P2(s); return uz(k.E, k.B) + uz(k.B, k.C) + uz(k.C, k.E); }, () => uz([0, 0], P3(s).G), () => 2 * s.n * yari(s, s.q), () => { const h = hole(s); return h.reduce((t, p, i) => t + uz(p, h[(i + 1) % 4]), 0); }][s.kurgu - 1](), 5),
    1: (s) => yuv([() => { const k = P1(s); return aci(k.B, k.C, k.E) + aci(k.D, k.C, k.F); }, () => P2(s).C[1], () => uz([s.a, 0], P3(s).N), () => { const y = yari(s, s.q); return s.n * alan([[s.q, 0], [0, y], [-s.q, 0], [0, -y]]); }, () => alan(hole(s))][s.kurgu - 1](), 5),
    2: (s) => yuv([() => { const k = P1(s); return aci(k.A, k.E, k.C) + aci(k.A, k.F, k.C); }, () => { const k = P2(s); return alan([k.A, k.B, k.C, k.D]); }, () => uz([s.a, s.a], P3(s).H), () => 2 * s.n * (yari(s, s.p) - yari(s, s.q)), () => s.w * s.t - alan(hole(s))][s.kurgu - 1](), 5),
  };
})() };
module.exports = S;
