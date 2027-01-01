// Matematik · questions/matematik-11-log-tahmin.js için bağımsız çözümler: denklemler ikiye bölmeyle, sınırlar taramayla,
// basamak sayıları BigInt ile, yuvarlama koşulları tam sayılar tek tek sınanarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
// verilen yaklaşık logaritmalarla: asal çarpanlara ayırıp topla
const carpanLog = (n, T) => { let t = 0; for (const [p, l] of T) while (n % p === 0) { n /= p; t += l; } return n === 1 ? t : NaN; };
const L235 = [[2, 0.3], [3, 0.48], [5, 0.7]];
const basamak = (a, n) => String(BigInt(a) ** BigInt(n)).length;

S["mat-11-log-tahmin-kolay"] = (s) => {
  if (s.kurgu === 1) { const ekran = Math.round(23 * s.t) / 100; return yuv(kok((L) => 2.3 * L - ekran, -50, 50)); }
  if (s.kurgu === 2) return yuv(kok((L) => L + s.m - s.a / 100, -50, 50));
  if (s.kurgu === 3) { let en = -Infinity; for (let i = -s.u; i <= s.u; i++) for (let j = -s.v; j <= s.v; j++) en = Math.max(en, (s.p * 10 + i - (s.q * 10 + j)) / 100); return yuv(en); }
  if (s.kurgu === 4) { const Ax = s.b ** s.k, Bx = s.b ** (s.k + 1), x = Ax + (Ax * (s.b - 1) * s.n) / 20; return yuv(s.k + kok((l) => Ax + l * (Bx - Ax) - x, 0, 1)); }
  { const hedef = [1.334, 1.778, 2.371, 3.162, 4.217, 5.623, 7.499][s.s - 1]; let en = 9, us = 0; for (let m = 0; m < 8; m++) { const e = [0.5, 0.25, 0.125].reduce((t, x, i) => t + ((m >> i) & 1 ? x : 0), 0), f = Math.abs(10 ** e - hedef); if (f < en) { en = f; us = e; } } return yuv(s.n + us); }
};
const OM = [1.5, 1.6, 1.8, 2, 2.4, 2.5, 3, 3.2, 3.6, 4, 4.5, 5, 6, 8, 9];
const CIFT = [[2, 8], [4, 6], [5, 5], [4, 96], [10, 90], [20, 80], [25, 75], [40, 60], [50, 50], [36, 64], [40, 960], [100, 900], [200, 800], [250, 750], [400, 600], [500, 500], [360, 640], [400, 9600], [1000, 9000], [2000, 8000], [2500, 7500], [4000, 6000], [3600, 6400]];
const RL = [2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 27, 30, 32, 36, 40, 45, 48, 50, 54, 60, 64, 72, 75, 80, 81, 90, 96, 100];
S["mat-11-log-tahmin-orta"] = (s) => {
  if (s.kurgu === 1) { const ekran = (s.S / 2) ** s.k, L = kok((x) => x ** s.k - ekran, 0, 100); return yuv(s.k * L); }
  if (s.kurgu === 2) { const L = carpanLog(RL[s.j - 1], L235); return yuv(kok((e) => 2 * e - L, 0, 5)); }
  if (s.kurgu === 3) {
    const lm = (m) => carpanLog(Math.round(m * 10), L235) - 1, alt = 10 ** s.n, okunan = Math.round(alt * (1 + 9 * lm(OM[s.w - 1]))), t = (okunan - alt) / (9 * alt);
    const m = OM.reduce((e, x) => (Math.abs(lm(x) - t) < Math.abs(lm(e) - t) ? x : e)); return Math.round(m * alt);
  }
  if (s.kurgu === 4) {
    const L = CIFT.flatMap(([a, b]) => (a === b ? [[a, b]] : [[a, b], [b, a]])), [x, y0] = L[s.j - 1], k = Math.round(Math.log10(x + y0));
    let y = 1; while (x + y !== 10 ** k) y++;
    return yuv(carpanLog(x, L235) + carpanLog(y, L235));
  }
  {
    const T = [[2, 3, 4, 6, 8, 9, 12, 18], [2, 3, 6, 9, 12, 16, 24, 27]][s.s - 1];
    const tablo = T.map((n, i) => Math.round(Math.log10(n) * 1000) / 1000 + (i === s.w - 1 ? s.d / 100 : 0));
    const yanlis = T.filter((n, i) => Math.abs(tablo[i] - Math.log10(n)) > 0.005);
    return yanlis.length === 1 ? Math.round(Math.log10(yanlis[0]) * 1000) / 1000 : NaN;
  }
};
const KATLAR = [[2, 0.3, 0.301], [3, 0.48, 0.477], [5, 0.7, 0.699], [7, 0.85, 0.845]];
const RG = [[2, 301], [3, 477], [4, 602], [5, 699], [6, 778], [8, 903], [9, 954], [10, 1000], [12, 1079], [15, 1176], [16, 1204], [18, 1255], [20, 1301], [24, 1380], [25, 1398], [27, 1431], [30, 1477], [32, 1505]];
S["mat-11-log-tahmin-zor"] = (s) => {
  if (s.kurgu === 1) {
    const a = [2, 3, 5, 7][s.c - 1], d = basamak(a, s.n), e = basamak(a, s.m);
    const sinir = [...new Set([...Array(s.n + 1).keys()].map((i) => i / s.n).concat([...Array(s.m + 1).keys()].map((i) => i / s.m)))].sort((x, y) => x - y);
    let w = 0; for (let i = 1; i < sinir.length; i++) { const o = (sinir[i] + sinir[i - 1]) / 2; if (Math.floor(s.n * o) + 1 === d && Math.floor(s.m * o) + 1 === e) w += sinir[i] - sinir[i - 1]; }
    return yuv(w, 12);
  }
  if (s.kurgu === 2) { const G = new Set(); for (let i = 0; i < 100000; i++) G.add(Math.floor(s.n * ((2 * s.A - 1) / 20 + (i + 0.5) / 1000000)) + 1); return G.size; }
  if (s.kurgu === 3) { const l2 = 0.3, l3 = kok((x) => 4 * x - (3 * l2 + 1), 0, 1), l7 = kok((x) => 2 * x - (2 - l2), 0, 2); return yuv(s.p * l3 + s.q * l7); }
  if (s.kurgu === 4) {
    const L = KATLAR.flatMap(([a, k, i]) => RG.filter(([, l]) => l % Math.round(Math.abs(k - i) * 1000) === 0).map(([R, l]) => [k, i, l / Math.round(Math.abs(k - i) * 1000)]));
    const [k, i, n] = L[s.j - 1]; return Math.round(10 ** Math.abs(n * k - n * i));
  }
  { const a = [0.8, 0.9, 1.1, 1.2, 1.5, 2.5][s.e - 1], b = s.c / 10, on = a + b, bin = 3 * a + b, ekran = (a * s.t) / 10 + b, A = (bin - on) / 2, B = on - A; return yuv(kok((L) => A * L + B - ekran, 0, 10)); }
};
const KK = [2, 3, 4, 5, 8, 11, 13, 14, 18, 23, 25];
const sergi = (s) => { const K = KK[s.i - 1], l = []; for (let N = (K - 1) * s.U; N <= (K + 1) * s.U; N++) if (Math.floor(N / s.U + 0.5) === K) l.push(N); return l; };
const LT = [[2, 0.301], [3, 0.477], [5, 0.699], [7, 0.845], [11, 1.041], [13, 1.114]];
const carpim = (s) => { let P = 1n, L = 0; for (let n = s.b; n >= s.a; n--) { P *= BigInt(n); L += carpanLog(n, LT); } return { P, L }; };
const baskin = (s) => ({ L: Math.max(s.m * 0.301, s.n * 0.477), d: Math.max(basamak(2, s.m), basamak(3, s.n)) });
S["yazili-mat-11-log-tahmin"] = { parts: {
  0: (s) => yuv([() => sergi(s)[0], () => carpim(s).L, () => baskin(s).L, () => kok((x) => x - (s.D - x), 0, s.D), () => 10 ** -s.p / 10 ** -(s.p + s.d)][s.kurgu - 1]()),
  1: (s) => yuv([() => sergi(s).pop(), () => String(carpim(s).P).length, () => baskin(s).d, () => { let w = s.D; for (let i = 0; i < s.k; i++) w /= 2; return w; }, () => 10 ** -s.p / s.r / 10 ** -s.p][s.kurgu - 1]()),
  2: (s) => yuv([() => carpanLog(sergi(s)[0], [...L235, [7, 0.85]]), () => (s.b - s.a + 1) * carpanLog(s.b, LT) - carpim(s).L, () => baskin(s).L + 0.301,
    () => { let n = 0; while (10 ** (s.D / 2 ** n) >= s.R) n++; return n; }, () => s.p + { 2: 0.3, 4: 0.6, 5: 0.7, 10: 1 }[s.r]][s.kurgu - 1]()),
} };
module.exports = S;
