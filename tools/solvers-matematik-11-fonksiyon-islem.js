// Matematik · questions/matematik-11-fonksiyon-islem.js için bağımsız çözümler: fonksiyonlar yeniden kurulur, sorulan büyüklük sayma, tarama ve ikiye bölme ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const tara = (lo, hi, adim = 1) => { const l = []; for (let i = 0; lo + i * adim <= hi + 1e-9; i++) l.push(lo + i * adim); return l; };
// parçalı doğrusal fonksiyon: köşeler [x, y]
const dg = (P) => (x) => { let i = 0; while (i < P.length - 2 && x > P[i + 1][0]) i++; const [a, b] = P[i], [c, d] = P[i + 1]; return b + ((d - b) * (x - a)) / (c - a); };
const ikiser = (V) => dg(V.map((v, j) => [2 * j, v]));
// artan g(x) = v denklemini ikiye bölme ile çözer
const kok = (g, v, lo, hi) => { let a = lo, b = hi; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (g(m) < v) a = m; else b = m; } return yuv((a + b) / 2); };
// g(x) = c denkleminin [0, 8] içindeki kökleri (işaret değişimi taraması)
const kokler = (g, c) => { const l = [], N = 8000; let on = g(0) - c; for (let i = 1; i <= N; i++) { const x = (8 * i) / N, s = g(x) - c; if (Math.abs(s) < 1e-12) continue; if (on * s < 0) l.push(kok((t) => (on < 0 ? g(t) - c : c - g(t)), 0, x - 8 / N, x)); on = s; } return l; };
const karma = (s, j) => { let x = Math.imul(s * 31 + j + 1, 2654435761) >>> 0; x ^= x >>> 13; x = Math.imul(x, 1274126177) >>> 0; return (x >>> 16) % 5; };
const KOK = () => { const L = []; for (let s = 1; s < 4000 && L.length < 40; s++) { const V = [0, 1, 2, 3, 4].map((j) => 2 * karma(s, j)); if (V.some((t, i) => i && t === V[i - 1]) || L.some((l) => l[0].join() === V.join())) continue; const f = ikiser(V); for (const c of [3, 5, 1, 7]) { const u = kokler(f, c); if (u.some((t) => V.some((w) => Math.abs(w - t) < 0.2))) continue; const n = top(u.map((w) => kokler(f, w).length)); if (n >= 4 && n <= 10 && ![n, n - 1, n + 1, n + 2].includes(u.length)) { L.push([V, c, n]); break; } } } return L; };
const aralik = (F, G) => { const f = ikiser(F), g = ikiser(G), d = tara(0, 6, 1 / 8).map(g), lo = Math.min(...d), hi = Math.max(...d), v = tara(lo, hi, 1 / 8).map(f); return [lo, hi, Math.max(...v) + Math.min(...v)]; };
const UC = () => { const L = []; for (let s = 1; s < 9000 && L.length < 40; s++) { const F = [0, 1, 2, 3, 4].map((j) => 1 + 2 * karma(s + 3, j)), G = [0, 1, 2, 3].map((j) => 2 * karma(3 * s + 1, j + 1)); if (F.some((t, i) => i && t === F[i - 1]) || G.some((t, i) => i && t === G[i - 1]) || Math.max(...G) - Math.min(...G) > 6 || L.some((l) => l[0].join() === F.join())) continue; const f = ikiser(F), [lo, hi, y] = aralik(F, G), ds = [Math.max(...F) + Math.min(...F), f(lo) + f(hi), Math.max(...tara(lo, hi, 1 / 8).map(f)), lo + hi]; if (new Set([y, ...ds]).size === 5 && y > 0 && ds.every((d) => d > 0 && Math.abs(d - y) > 0.04 * y)) L.push([F, G]); } return L; };
const TERS = [[1, 3, 7, 9], [1, 5, 7, 11], [2, 4, 8, 12], [0, 4, 6, 10], [3, 5, 9, 11], [1, 3, 5, 11]];
const TG = () => { const L = []; TERS.forEach((V) => [1, 2, 3, 4, 5].forEach((k) => [1, 2, 3, 4].forEach((c) => { const v = ikiser(V)(k), y = (v - c) / 2, ds = [v, 2 * k + c, (v + c) / 2, v - c]; if (Number.isInteger(y) && y > 0 && y < 6 && new Set([y, ...ds]).size === 5 && ds.every((d) => d > 0)) L.push([V, k, c]); }))); return L; };
const MASKE = ["134", "235", "145", "124", "345", "245", "125", "135"];
const PERM = ["213564", "351624", "134265", "425163", "231465", "154623", "624531", "341265"].map((t) => t.split("").map(Number));
let kk, uu, tt;
S["mat-11-fonksiyon-islem-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = dg([[0, s.p], [2, s.q], [6, s.r]]), g = dg([[0, s.s], [4, s.t], [6, s.v]]); return yuv(Math.max(...tara(0, 6, 0.25).map((x) => f(x) - g(x)))); }
  if (s.kurgu === 2) { const f = new Map(); for (let i = 1; i <= 5; i++) { const cift = MASKE[s.w - 1].includes(String(i)); f.set(i, 2 * ((i - 1 + s.k) % 4) + (cift ? 2 : 1)); } const g = new Map([[2, s.m + 2], [4, s.m + 5], [6, s.m], [8, s.m + 7]]); return top([...f.keys()].filter((x) => g.has(f.get(x)))); }
  if (s.kurgu === 3) { const f = (x) => s.a * x - s.b, c = s.a * s.t - s.b; return yuv(f(c) + kok(f, c, -100, 100)); }
  if (s.kurgu === 4) { const f = (x) => PERM[s.w - 1][x - s.o - 1] + s.o; return tara(s.o + 1, s.o + 6).filter((x) => f(f(x)) === x).length; }
  { let x = s.c; for (let i = 0; i < 3; i++) x = x > s.a ? x - s.a : s.a - x; return x; }
};
S["mat-11-fonksiyon-islem-orta"] = (s) => {
  if (s.kurgu === 1) { let x = s.c + s.d, n = 0; const T = s.c + s.d * (2 ** (s.n - 1) + s.j); while (x <= T) { x = 2 * x - s.c; n++; } return n; }
  if (s.kurgu === 2) return top(tara(-60, 60).filter((x) => Math.abs(x - s.b) - s.c < 0));
  if (s.kurgu === 3) { const fark = (s.r - 1) * s.g; for (let g = 1; g <= 200; g++) { const f = s.r * g; if (f - g === fark) return f + g; } }
  if (s.kurgu === 4) { const f = (x) => (x < s.c ? x + s.p : s.m * x - ((s.m - 1) * s.c - s.p)); return yuv(kok(f, s.c - s.t + s.p, -50, 50) + kok(f, s.m * (s.c + s.s) - (s.m - 1) * s.c + s.p, -50, 50), 4); }
  { const f = dg([[0, 1], [s.v, 7], [s.v + 4, 2]]); let en = -1e9, x0 = 0; for (let i = 0; i <= 3000; i++) { const x = i / (10 * s.k) , y = f(s.k * x - s.a); if (y > en + 1e-12) { en = y; x0 = x; } } return yuv(x0, 4); }
};
S["mat-11-fonksiyon-islem-zor"] = (s) => {
  if (s.kurgu === 1) { const [V, c] = (kk = kk || KOK())[s.i - 1], f = ikiser(V), l = []; kokler(f, c).forEach((u) => kokler(f, u).forEach((x) => l.push(x))); return new Set(l.map((x) => yuv(x, 3))).size; }
  if (s.kurgu === 2) { const [V, k, c] = (tt = tt || TG())[s.i - 1], f = ikiser(V), g = (x) => kok(f, 2 * x + c, 0, 6); return kok(g, k, -c / 2, 6); }
  if (s.kurgu === 3) { const T = s.A + s.j, B = s.A + s.j - s.h, K = s.d + s.e, ode = (x) => { const y = x >= s.A ? x - s.d : x; return y < B ? y + K : y; }; return top(tara(1, 1200).filter((x) => ode(x) === T)); }
  if (s.kurgu === 4) { const [F, G] = (uu = uu || UC())[s.i - 1]; return yuv(aralik(F, G)[2]); }
  { const h = (x) => Math.abs(x - s.a) + Math.abs(x - s.a - s.d), k = s.d + s.h, N = 4000, lo = s.a - s.h - 2, hi = s.a + s.d + s.h + 2; let t = 0; for (let i = 0; i < N; i++) { const x = lo + ((i + 0.5) * (hi - lo)) / N; t += Math.max(0, k - h(x)) * ((hi - lo) / N); } return yuv(t, 2); }
};
const P = [];
P[0] = [(s) => s.a * s.T + s.b - s.c * (s.T - 2), (s) => s.a * 2 + s.b, (s) => tara(2, 200).find((t) => s.a * t + s.b - s.c * (t - 2) === 0)];
const f2 = (s) => (n) => (n % 2 === 0 ? n / 2 : n + s.d);
P[1] = [(s) => f2(s)(f2(s)(8 * s.m)), (s) => f2(s)(f2(s)(f2(s)(2 * (2 * s.m + s.d)))), (s) => top(tara(1, 500).filter((n) => f2(s)(n) === 2 * s.k))];
const par = (s) => { const g = (x) => (x - s.h) ** 2 + s.k, q = s.p + s.g, m = (g(q) - g(s.p)) / (q - s.p); return { g, f: (x) => g(s.p) + m * (x - s.p) }; };
P[2] = [(s) => { const { f, g } = par(s); return tara(-50, 50).filter((x) => f(x) - g(x) > 1e-9).length; }, (s) => { const { f, g } = par(s); return yuv(f(s.p + 2) - g(s.p + 2)); }, (s) => { const { f, g } = par(s); return yuv(f(s.p) + g(s.p)); }];
const dn = (n) => top(tara(1, n).map((i) => String(i).length));
P[3] = [(s) => dn(s.m), (s) => tara(100, 999).find((n) => dn(n) === 3 * s.n - 108), (s) => dn(s.n) - dn(s.m)];
const cer = (s, x) => (s.a + 2 * x) * (s.b + 2 * x);
P[4] = [(s) => cer(s, s.x), (s) => cer(s, s.x) - s.a * s.b, (s) => tara(1, 50).find((x) => cer(s, x) === cer(s, s.w))];
S["yazili-mat-11-fonksiyon-islem"] = { parts: { 0: (s) => P[s.kurgu - 1][0](s), 1: (s) => P[s.kurgu - 1][1](s), 2: (s) => P[s.kurgu - 1][2](s) } };
module.exports = S;
