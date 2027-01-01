// Matematik · questions/matematik-11-dortgen-tasarim.js için bağımsız çözümler: şekil koordinatla kurulur, uzunluk ve alan ölçülür,
// bilinmeyenler ikiye bölmeyle ya da sayarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const rad = (d) => (d * Math.PI) / 180;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const cevre = (l) => l.reduce((t, p, i) => t + uz(p, l[(i + 1) % l.length]), 0);
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const kes = (a, b, c, d) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]); return [a[0] + r[0] * t, a[1] + r[1] * t]; };
const aci = (a, o, b) => { const u = [a[0] - o[0], a[1] - o[1]], v = [b[0] - o[0], b[1] - o[1]]; return (Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180) / Math.PI; };
const yon = (d) => [Math.cos(rad(d)), Math.sin(rad(d))];
// iki doğru (nokta + yön açısı) kesişimi
const isin = (p, a, q, b) => kes(p, [p[0] + yon(a)[0], p[1] + yon(a)[1]], q, [q[0] + yon(b)[0], q[1] + yon(b)[1]]);

S["mat-11-dortgen-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) { const h = s.t / 2, D = [5, 6 + 5 / Math.tan(rad(h))]; return yuv(aci(D, [10, 6], [10, 0]), 5); }
  if (s.kurgu === 2) return yuv(alan([[0, 0], [s.e * 0.3, -s.p], [s.e, 0], [s.e * 0.7, s.q]]), 5);
  if (s.kurgu === 3) { const h = kok((y) => Math.hypot(s.pr, y) - s.b, 0, s.b), D = [s.pr, h], C = [s.a + s.pr, h], H = [s.pr, 0]; return yuv(cevre([H, [s.a, 0], [s.a + s.pr, 0], C, D].filter((p, i) => i !== 1)), 5); }
  if (s.kurgu === 4) { const x = kok((t) => (s.p + s.q + s.r + s.s) * t - 360, 0, 360); return yuv(Math.max(s.p, s.q, s.r, s.s) * x, 5); }
  { const L = s.L, w = s.w; return yuv((alan([[0, 0], [L, 0], [L, L], [0, L]]) - alan([[w, w], [L - w, w], [L - w, L - w], [w, L - w]])) / 4, 5); }
};
S["mat-11-dortgen-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) { let a = s.a, b = s.b, n = 0; while (a !== b) { const k = Math.min(a, b); a = Math.max(a, b) - k; b = k; n++; } return n + 1; }
  if (s.kurgu === 2) { const a = 2 * s.m - s.c, x = (a - s.c) * 0.35, h = kok((y) => uz([0, 0], [x + s.c, y]) - s.d, 0, s.d), C = [x + s.c, h]; return yuv(uz([0, 0], kes([0, 0], C, [a, 0], [x, h])), 5); }
  if (s.kurgu === 3) { let n = 0; for (let i = 0; i < s.n; i++) for (let j = 0; j < s.m; j++) { const alt = (i * s.m) / s.n, ust = ((i + 1) * s.m) / s.n; if (Math.min(ust, j + 1) - Math.max(alt, j) > 1e-9) n++; } return n; }
  if (s.kurgu === 4) { const a = kok((t) => alan([[0, 0], [t, 0], [t, t / 2], [t / 2, t], [0, t]]) - s.A, 0, 1e4); return yuv(a * a, 4); }
  { const B = s.b, D = s.d, A = (360 - B - D) / 2 + 7, C = 360 - B - D - A, a = [0, 0], b = [10, 0], c = isin(b, 180 - B, [0, 0], A), p = isin(a, A / 2, c, 180 - B + 180 - C / 2); const x = aci(a, p, c); return yuv(Math.min(x, 180 - x), 5); }
};
S["mat-11-dortgen-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) { const b = kok((h) => { const E = [s.a - s.e, h]; return (E[0] - s.a) * s.a + E[1] * h; }, 0.001, 1e5); return yuv(alan([[0, 0], [s.a, 0], [s.a, b], [0, b]]), 4); }
  if (s.kurgu === 2) { const k = Math.sqrt(s.W * s.H), dx = s.W - k, dy = k - s.H, n = Math.round(k / dx); let p = [dx, 0], t = 0; for (let i = 0; i < n; i++) { t += dy; p = [p[0], p[1] + dy]; if (i < n - 1) { t += dx; p = [p[0] + dx, p[1]]; } } return yuv(Math.abs(p[1] - s.H) < 1e-9 ? t : -1, 5); }
  if (s.kurgu === 3) { const d = Math.hypot(s.p, s.q), C = [(s.p * s.p) / d, (s.p * s.q) / d]; return yuv(alan([[d / 2, -d / 2], [0, 0], C, [d, 0]]), 5); }
  if (s.kurgu === 4) { const { W, H, p, q } = s, O = [W / 2, H / 2]; const solAlan = (x) => { const g = (y) => x + ((O[0] - x) * y) / O[1]; let t = 0; const n = 20000; for (let i = 0; i < n; i++) { const y = ((i + 0.5) * H) / n, en = y > H - q ? W - p : W; t += Math.min(Math.max(g(y), 0), en) * (H / n); } return t; }; return yuv(kok((x) => solAlan(x) - (W * H - p * q) / 2, 0, W / 2), 2); }
  { const n = s.n, ic = 180 - 360 / n, delik = 360 - 2 * ic; let p = [0, 0], yol = 0, d = 0, m = 0; do { p = [p[0] + s.a * yon(d)[0], p[1] + s.a * yon(d)[1]]; yol += s.a; d += 180 - delik; m++; } while (Math.hypot(...p) > 1e-6 && m < 100); return yuv(yol, 5); }
};
S["yazili-mat-11-dortgen-tasarimi"] = { parts: (() => {
  const bes = (s) => [[0, 0], [s.a, 0], [s.a, s.b - s.y2], [s.a - s.x, s.b], [0, s.b]];
  // AE: DE ile CE'nin dik olduğu küçük kök
  const ae = (s) => kok((x) => (-x) * (s.a - x) + s.b * s.b, 0, s.a / 2);
  // dik yamukta AD: köşegenlerin iç çarpımı sıfır
  const yuk = (s) => kok((h) => s.c * -s.a + h * h, 0, 1e4);
  // alanı üçe bölen noktalar: ayakkabı bağı formülüyle
  const par = (s) => { const d = [1.3, s.h], B = [3 * s.p, 0], C = [3 * s.p + d[0], s.h], T = alan([[0, 0], B, C, d]); const t = kok((u) => alan([[0, 0], B, [B[0] + d[0] * u, d[1] * u]]) - T / 3, 0, 1); const v = kok((u) => alan([[0, 0], [d[0] + 3 * s.p * u, s.h], d]) - T / 3, 0, 1); const uzunluk = 3 * s.q; return { her: T / 3, BE: uzunluk * t, CF: 3 * s.p * (1 - v) }; };
  const mer = (s) => { let alanT = 0, kenar = new Map(); for (let i = 0; i < s.n; i++) for (let j = 0; j <= i; j++) { alanT += s.s * s.s; for (const k of [`h${i},${j}`, `h${i},${j + 1}`, `v${i},${j}`, `v${i + 1},${j}`]) kenar.set(k, (kenar.get(k) || 0) + 1); } const dis = [...kenar.values()].filter((x) => x === 1).length; return { alanT, cev: dis * s.s }; };
  return {
    0: (s) => yuv([() => uz(bes(s)[2], bes(s)[3]), () => ae(s), () => mer(s).alanT, () => yuk(s), () => par(s).her][s.kurgu - 1](), 4),
    1: (s) => yuv([() => cevre(bes(s)), () => uz([ae(s), 0], [0, s.b]) ** 2, () => mer(s).cev, () => alan([[0, 0], [s.a, 0], [s.c, yuk(s)], [0, yuk(s)]]), () => par(s).BE][s.kurgu - 1](), 4),
    2: (s) => yuv([() => alan(bes(s)), () => alan([[ae(s), 0], [s.a, s.b], [0, s.b]]), () => { const n = s.n; return 2 * (n * s.s + (n + 1) * s.s); }, () => uz([s.a, 0], [s.c, yuk(s)]) ** 2, () => par(s).CF][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
