// Matematik · questions/matematik-11-dortgen-kesit.js için bağımsız çözümler: şekiller koordinatla kurulur, alan ve uzunluk ölçülür, bilinmeyen sayısal aranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
const cevre = (l) => l.reduce((t, p, i) => t + uz(p, l[(i + 1) % l.length]), 0);
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// çokgenin iç açıları toplamı (dışbükey): köşe köşe ölçülür
const aciTop = (l) => l.reduce((t, p, i) => { const a = l[(i + l.length - 1) % l.length], b = l[(i + 1) % l.length], u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]]; return t + Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; }, 0);
const duzgun = (n, R = 1) => Array.from({ length: n }, (_, i) => [R * Math.cos((2 * Math.PI * i) / n), R * Math.sin((2 * Math.PI * i) / n)]);
const ara = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
// artan g için g(x) = 0 kökü
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || -1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const kosegen = (n) => { let t = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) t++; return t; };

S["mat-11-dortgen-kesit-kolay"] = (s) => {
  if (s.kurgu === 1) { const P = duzgun(s.n), l = []; P.forEach((p, i) => { if (i < s.m) l.push(ara(p, P[(i + s.n - 1) % s.n], 0.3), ara(p, P[(i + 1) % s.n], 0.3)); else l.push(p); }); return yuv(aciTop(l), 3); }
  if (s.kurgu === 2) { const W = s.p + s.u0, H = s.q + s.v0, l = [[0, 0], [W, 0], [W, s.q], [s.p, H], [0, H]]; return yuv(uz(l[2], l[3]), 4); }
  if (s.kurgu === 3) { const a = s.c + s.b, x = (s.q * s.q - s.p * s.p + s.b * s.b) / (2 * s.b), h = Math.sqrt(s.q * s.q - x * x), D = [x, h], C = [x + s.c, h], E = [C[0] - D[0], 0]; return yuv(cevre([E, [a, 0], C]), 4); }
  if (s.kurgu === 4) { const A = s.e * s.g / 2, y = kok((t) => s.e * t - A, 0, 1e4); return yuv(cevre([[0, 0], [s.e, 0], [s.e, y], [0, y]]), 4); }
  { const R = Math.sqrt(s.S / alan(duzgun(6))), P = duzgun(6, R); return yuv(Math.max(alan(P.slice(0, 3)), alan([P[0], ...P.slice(2)])), 4); }
};
S["mat-11-dortgen-kesit-orta"] = (s) => {
  if (s.kurgu === 1) { for (let n = 3; n < 100; n++) { const P = duzgun(n), X = ara(P[0], P[1], 0.5), Y = ara(P[2], P[3 % n], 0.5); const I = [X, P[1], P[2], Y], II = [Y]; for (let i = 3; i < n; i++) II.push(P[i]); II.push(P[0], X); if (n > 3 && Math.abs(aciTop(I) + aciTop(II) - s.T) < 1e-3) return n; } throw new Error("yok"); }
  if (s.kurgu === 2) { const a = kok((t) => cevre([[0, 0], [t, 0], [t, t - 3 * s.k], [t - 4 * s.k, t], [0, t]]) - s.P, 4 * s.k, 1e4); return yuv(a, 4); }
  if (s.kurgu === 3) { const w = 500, ciz = (x) => cevre([[0, 0], [w, 0], [w + x, s.h], [x, s.h]]) - cevre([[0, 0], [w, 0], [w, s.h], [0, s.h]]); return yuv(kok((x) => ciz(x) - s.d, 0, 1000), 4); }
  if (s.kurgu === 4) { const a = s.s, x = kok((t) => s.d - (cevre([[0, 0], [a, t], [a, a], [0, a]]) - cevre([[0, 0], [a, 0], [a, t]])), 0, a); return yuv(alan([[0, 0], [a, x], [a, a], [0, a]]), 4); }
  // yamuk kurulur, üst parça sağ bacağın orta noktası çevresinde döndürülür; oluşan paralelkenarın çevresi denetlenir
  { const c = s.c, x = (s.a - c) / 2, h = Math.sqrt(s.l * s.l - x * x), F = [s.a - x / 2, h / 2], don = (p) => [2 * F[0] - p[0], 2 * F[1] - p[1]]; const kose = [[0, 0], don([x, h]), don([x / 2, h / 2]), [x / 2, h / 2]]; if (Math.abs(cevre(kose) - s.P) > 1e-6) throw new Error("çevre tutmuyor " + cevre(kose) + " " + s.P); return yuv(uz([x / 2, h / 2], F), 4); }
};
S["mat-11-dortgen-kesit-zor"] = (s) => {
  if (s.kurgu === 1) { const P = duzgun(6); let en = 1e9; for (let i = 0; i < 1800; i++) { const t = (i * Math.PI) / 1800, X = P.map(([x, y]) => x * Math.cos(t) - y * Math.sin(t)), Y = P.map(([x, y]) => x * Math.sin(t) + y * Math.cos(t)); en = Math.min(en, (Math.max(...X) - Math.min(...X)) * (Math.max(...Y) - Math.min(...Y))); } const oran = (en - alan(P)) / alan(P); return yuv(s.W / s.N / oran, 3); }
  if (s.kurgu === 2) { const w = s.W - s.W2, h = s.H2 - s.H, n = Math.round(s.H / h); let x = w, y = s.H, boy = 0, solAlan = 0; for (let j = 0; j < n; j++) { solAlan += x * h; y -= h; boy += h; if (j < n - 1) { x += w; boy += w; } } if (Math.abs(x - (s.W - w)) > 1e-9 || Math.abs(y) > 1e-9 || Math.abs(2 * solAlan - s.W * s.H) > 1e-9) throw new Error("kesim uymuyor"); return boy; }
  if (s.kurgu === 3) { const t = kok((x) => alan([[0, 0], [s.w, 0], [s.w, x + s.w * Math.tan(Math.PI / 4)], [0, x]]) * s.n - alan([[0, x], [s.w, x + s.w], [s.w, s.H], [0, s.H]]) * s.m, 0, s.H - s.w); return yuv(t, 4); }
  if (s.kurgu === 4) { const u = 180 - s.X, v = 180 - s.Y; for (let n = 3; n < 100; n++) if (Math.abs(360 / n - (u + v)) < 1e-9) return kosegen(n + 1); throw new Error("yok"); }
  { let a = s.a, b = s.b, boy = 0; while (a !== b) { const k = Math.min(a, b), u = Math.max(a, b) - k; boy += k; a = k; b = u; } return boy; }
};
S["yazili-mat-11-dortgen-kesit"] = { parts: (() => {
  const yamuk = (s) => [[0, 0], [2 * s.a, 0], [s.a + s.c, s.h], [s.a - s.c, s.h]];
  const H = (s) => duzgun(6, kok((R) => cevre(duzgun(6, R).slice(0, 4)) - s.P, 0, 1e4));
  const para = (s) => { const a = s.s, h = (a * Math.sqrt(3)) / 2; return [[0, 0], [3 * a, 0], [3.5 * a, h], [0.5 * a, h]]; };
  const kare = (s) => ({ E: [s.x, 0], G: [s.s - s.x, s.s] });
  // dikdörtgen: [AB] üzerindeki kenar w iken köşe [BC] doğrusunda
  const yuk = (s, w) => s.h + ((0 - s.h) * (w - s.c)) / (s.a - s.c);
  const enb = (s) => { let lo = 0, hi = s.a; const g = (w) => w * Math.min(yuk(s, w), s.h); for (let i = 0; i < 200; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return g((lo + hi) / 2); };
  return {
    0: (s) => [() => yuv(uz([s.a, 0], [s.c, s.h]), 4), () => yuv(cevre(H(s)), 4), () => yuv(uz([0, 0], [(s.a - s.c) / 2, s.h]), 4), () => yuv(alan([[0, 0], [s.x, 0], [s.s / 2, s.s / 2], [0, s.s - s.x]]), 4), () => yuv(yuk(s, s.w), 4)][s.kurgu - 1](),
    1: (s) => [() => yuv(cevre(yamuk(s)), 4), () => yuv(cevre(para(s)), 4), () => { const d = (s.a - s.c) / 2; let alt = 0, ust = d, son = 0; for (let i = 0; i < s.n; i++) { const a = i % 2 ? s.c : s.a, u = i % 2 ? s.a : s.c; alt += a; ust += u; son = Math.max(alt, ust); } return yuv(son, 4); }, () => { const k = kare(s); return yuv(uz(k.E, k.G), 4); }, () => yuv(enb(s), 2)][s.kurgu - 1](),
    2: (s) => [() => yuv(cevre(yamuk(s)) - cevre([[0, 0], [s.a + s.c, 0], [s.a + s.c, s.h], [0, s.h]]), 4), () => { const p = para(s), u = [p[1][0], p[1][1]], v = p[3]; return yuv(Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI, 4); }, () => { const L = s.n * (s.a + s.c) / 2 + (s.a - s.c) / 2, parca = (s.a + s.c) / 2 * s.h; return yuv(L * s.h - s.n * parca, 4); }, () => { const k = kare(s); return yuv(uz(k.E, k.G) ** 2 - s.s * s.s, 4); }, () => yuv(alan([[0, 0], [s.a, 0], [s.c, s.h], [0, s.h]]) - enb(s), 2)][s.kurgu - 1](),
  };
})() };
module.exports = S;
