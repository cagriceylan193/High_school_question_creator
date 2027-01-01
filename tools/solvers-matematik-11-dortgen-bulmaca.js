// Matematik · questions/matematik-11-dortgen-bulmaca.js için bağımsız çözümler: şekiller koordinatla kurulur, ayakkabı bağı alanı, tarama ve sayma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cevre = (P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
const kutu = (x, y, X, Y) => [[x, y], [X, y], [X, Y], [x, Y]];
const tara = (f, son = 400, adim = 1) => { for (let i = 1; i * adim <= son; i++) if (f(i * adim)) return yuv(i * adim); return NaN; };
const yakin = (a, b) => Math.abs(a - b) < 1e-7;
// birim kare sayarak ortak bölge
const hucre = (w, h, ic) => { let n = 0; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) if (ic(i + 0.5, j + 0.5)) n++; return n; };
const icinde = (x, y, [x0, y0, X, Y]) => x > x0 && x < X && y > y0 && y < Y;
const kesisim = (a, b, c, d) => { const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / (r[0] * s[1] - r[1] * s[0]); return [a[0] + t * r[0], a[1] + t * r[1]]; };

S["mat-11-dortgen-bulmaca-kolay"] = (s) => {
  if (s.kurgu === 1) { const S0 = s.W * s.H - s.p * s.q; return tara((x) => yakin(alan([[0, 0], [s.W, 0], [s.W, s.H - x], [s.W - s.p, s.H - x], [s.W - s.p, s.H], [0, s.H]]), S0)); }
  if (s.kurgu === 2) { const T = hucre(40, 40, (x, y) => icinde(x, y, [0, 0, s.a, s.b]) || icinde(x, y, [s.a - s.p, s.b - s.x, s.a - s.p + s.c, s.b - s.x + s.d])); return tara((x) => s.a * s.b + s.c * s.d - s.p * x === T); }
  if (s.kurgu === 3) { const C = [s.cx, s.h], S0 = ((s.a + s.b) * s.h) / 2; return tara((k) => yakin(alan([[0, 0], [s.a, 0], C, [s.cx - k, s.h]]), S0)); }
  if (s.kurgu === 4) { const h = 10, A = [0, 0], B = [s.m, 0], D = [1, h], C = [1 + s.n, h], O = kesisim(A, C, B, D); const k = (s.m * s.m * s.t) / alan([A, B, O]); if (!yakin(alan([A, B, D]) * k, s.m * (s.m + s.n) * s.t)) return NaN; return yuv(alan([B, C, O]) * k); }
  { // sol üst parselin genişliği sol alttan, yüksekliği sağ üstten: ölçüler taranarak bulunur
    for (let r = 1; r < 40; r++) { const u = (s.u * s.r) / r, v = (s.v * s.r) / r, y = (s.v * s.s) / v; if (r === s.r) return yuv(alan(kutu(0, r, u, r + y))); } return NaN; }
};
S["mat-11-dortgen-bulmaca-orta"] = (s) => {
  if (s.kurgu === 1) { const P = 8 * s.a; return tara((k) => { const h = (k * Math.sqrt(3)) / 2, par = [[0, 0], [3 * k, 0], [3.5 * k, h], [k / 2, h]]; return yakin(cevre(par), P); }) * 6; }
  if (s.kurgu === 2) { const i = s.t - 1, a = s.m * [8, 18, 16, 24, 25, 32, 36][i], b = s.m * [4, 12, 8, 12, 15, 24, 12][i]; return tara((x) => { const Q = [[0, 0], [x, 0], [a, b], [a - x, b]]; return yakin(uz(Q[0], Q[1]), uz(Q[1], Q[2])) && yakin(uz(Q[2], Q[3]), uz(Q[3], Q[0])) && yakin(uz(Q[0], Q[1]), uz(Q[3], Q[0])); }, a); }
  if (s.kurgu === 3) { const F = s.a * s.a - s.b * s.c, X = Math.floor(s.a / 2), Y = s.a - 1; return tara((c) => { const kare = [0, 0, s.a, s.a], dik = [X, Y, X + s.b, Y + c]; const k = hucre(50, 50, (x, y) => icinde(x, y, kare) && !icinde(x, y, dik)), d = hucre(50, 50, (x, y) => icinde(x, y, dik) && !icinde(x, y, kare)); return k - d === F; }, 40); }
  if (s.kurgu === 4) { const P = 2 * (s.a + s.b), fark = s.a - s.b; return tara((ab) => { const bc = P / 2 - ab; if (bc <= 0) return false; const A = [0, 0], B = [ab, 0], C = [ab + bc * 0.4, bc * Math.sqrt(0.84)], D = [C[0] - ab, C[1]], O = kesisim(A, C, B, D); return yakin(cevre([A, B, O]) - cevre([B, C, O]), fark); }, 100); }
  { const R = s.p * s.x + s.q * (s.x - s.p); const k = tara((z) => yakin(alan(kutu(z - s.p, 0, z, z)) + alan(kutu(0, z - s.q, z - s.p, z)), R), 100); return yuv(alan(kutu(0, 0, k - s.p, k - s.q))); }
};
const YM = [[12, 5, 13, 9, 15], [12, 5, 13, 16, 20], [12, 9, 15, 16, 20], [12, 16, 20, 35, 37], [24, 7, 25, 18, 30], [24, 10, 26, 18, 30], [24, 10, 26, 32, 40], [24, 18, 30, 32, 40], [15, 8, 17, 20, 25], [15, 20, 25, 36, 39], [8, 6, 10, 15, 17], [12, 9, 15, 35, 37]];
// ikizkenar yamukta [a, c, l, e, h] ölçülerinden i. olan atılınca kalan dördü tutarlı mı?
const tutarli = (o, i) => { const [a, c, l, e, h] = o; const gercek = (aa, cc, hh) => { const L = Math.hypot((aa - cc) / 2, hh), E = Math.hypot((aa + cc) / 2, hh); return [aa, cc, L, E, hh]; };
  for (let z = 1; z <= 1000; z++) { const d = [a, c, l, e, h]; d[i] = z; const g = gercek(d[0], d[1], d[4]); if (d[0] > d[1] && yakin(g[2], d[2]) && yakin(g[3], d[3])) return z; } return null; };
S["mat-11-dortgen-bulmaca-zor"] = (s) => {
  if (s.kurgu === 1) { const a = s.m * [4, 12, 15, 24, 40, 35][s.i - 1], L = s.m * [5, 13, 17, 25, 41, 37][s.i - 1]; return tara((x) => { const h = a / 2; return x < h && yakin(uz([h - x, -h], [-(h - x), h]), L); }, a); }
  if (s.kurgu === 2) { const U = 2 * s.a * s.a - s.s * s.s; for (let x = 0; x < s.a; x++) if (hucre(2 * s.a, 2 * s.a, (p, q) => icinde(p, q, [0, 0, s.a, s.a]) || icinde(p, q, [x, x, x + s.a, x + s.a])) === U) { const dolu = (i, j) => icinde(i + 0.5, j + 0.5, [0, 0, s.a, s.a]) || icinde(i + 0.5, j + 0.5, [x, x, x + s.a, x + s.a]); let n = 0; for (let i = -1; i <= 2 * s.a; i++) for (let j = -1; j <= 2 * s.a; j++) if (dolu(i, j)) n += [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([u, v]) => !dolu(i + u, j + v)).length; return n; } return NaN; }
  if (s.kurgu === 3) { const [h, m, l, M, e] = YM[s.t - 1].map((z) => z * s.k), o = [M + m, M - m, l, e, h + s.d]; const bulunan = [0, 1, 2, 3, 4].map((i) => [i, tutarli(o, i)]).filter(([, z]) => z !== null); return bulunan.length === 1 ? bulunan[0][1] : NaN; }
  if (s.kurgu === 4) { const B = [s.bx, 0], M = [s.bx + s.dx, s.my], A = [M[0] - s.vx, M[1] - s.vy], C = [M[0] + s.vx, M[1] + s.vy]; return tara((x) => { const D = [x, s.kk * s.my]; return yakin(alan([A, B, D]), alan([C, B, D])); }, 60); }
  { const H = s.k * [3, 12, 15, 24, 8, 24, 21, 35, 9, 12][s.t - 1], d = s.k * [4, 16, 8, 10, 6, 18, 20, 12, 12, 16][s.t - 1], c = H - d / 2; const a = tara((z) => yakin(alan([[0, 0], [z, 0], [c, H], [0, H]]), H * H), 200, 0.5); return yuv(cevre([[0, 0], [a, 0], [c, H], [0, H]])); }
};
const DL = [3, 4, 6, 8, 5, 12, 8, 16], DH = [4, 3, 8, 6, 12, 5, 15, 12];
const parca = (s) => { const d = DL[s.t - 1], h = DH[s.t - 1]; return [[0, 0], [s.c + d, 0], [s.c, h], [0, h]]; };
const levha = (s) => { const P = parca(s), B = P[1], C = P[2]; const es = P.map(([x, y]) => [B[0] + C[0] - x, B[1] + C[1] - y]); const tum = [...P, ...es]; return kutu(0, 0, Math.max(...tum.map((p) => p[0])), Math.max(...tum.map((p) => p[1]))); };
const delt = (s) => { const y = [3, 4, 6, 5, 12, 8][s.t - 1], p = [4, 3, 8, 12, 5, 15][s.t - 1]; return { y, A: [0, 0], B: [p, -y], C: [p + s.w, 0], D: [p, y] }; };
const vit = [[0, 2, 3], [3, 2, 1], [3, 3, 1], [3, 4, 1], [0, 0, 2], [2, 0, 2]];
const kisa = (s) => tara((c) => yakin((s.m + s.j + c) / 2, s.m), 100);
const serit = (s) => tara((u) => (s.n - 1) * u * s.w === (s.n - 1) * s.q * s.w, 50);
const boy = (s) => { const u = serit(s); let son = 0; for (let i = 0; i < s.n; i++) son = i * (s.l - u) + s.l; return son; };
S["yazili-mat-11-dortgen-bulmaca"] = { parts: {
  0: (s) => yuv([() => tara((k) => yakin(cevre(kutu(0, 0, 4 * k, 5 * k)), 18 * s.s)), () => alan(levha(s)), () => { const d = delt(s); return uz(d.B, d.D); }, () => kisa(s), () => serit(s)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => { const k = vit[4][2] * s.s; return alan(kutu(0, 0, k, k)); }, () => uz(parca(s)[1], parca(s)[2]), () => { const d = delt(s); return uz(d.A, kesisim(d.A, d.C, d.B, d.D)); }, () => alan([[0, 0], [s.m + s.j, 0], [s.m + s.j - 1 - (s.m + s.j - kisa(s)) / 2, s.h], [s.m + s.j - 1 - (s.m + s.j - kisa(s)) / 2 - kisa(s), s.h]]), () => boy(s)][s.kurgu - 1](), 4),
  2: (s) => yuv([() => vit.reduce((t, [, , k]) => t + (k * s.s) ** 2, 0), () => cevre(levha(s)) - cevre(parca(s)), () => { const d = delt(s); return uz(d.A, d.B); }, () => { const a = s.m + s.j, c = kisa(s), y = s.h / 2; return alan([[0, 0], [a, 0], [(a + s.m) / 2, y], [(a - s.m) / 2, y]]) - alan([[(a - s.m) / 2, y], [(a + s.m) / 2, y], [(a + c) / 2, s.h], [(a - c) / 2, s.h]]); }, () => boy(s) * s.w][s.kurgu - 1](), 4),
} };
module.exports = S;
