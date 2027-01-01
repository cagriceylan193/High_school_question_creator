// Matematik · questions/matematik-11-veri-tasarim.js için bağımsız çözümler: veri noktaları kurulur, istenen koşul
// adaylar tek tek denenerek (tarama, sayma, ikiye bölme) sağlanır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ort = (l) => l.reduce((t, x) => t + x, 0) / l.length;
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
const eq = (a, b) => Math.abs(a - b) < 1e-9;
// koşulu sağlayan tek tam sayı
const tek = (kos, a = -500, b = 2000) => { const L = []; for (let t = a; t <= b; t++) if (kos(t)) L.push(t); return L.length === 1 ? L[0] : NaN; };

S["mat-11-veri-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) { const Y = [s.Y - s.d, s.Y + s.e, s.Y - s.e, s.Y + s.d]; return tek((t) => eq(ort([...Y, s.b, t]), ort(Y))); }
  if (s.kurgu === 2) { const xs = [s.x0]; [s.d1, s.d2, s.d3, s.d4].forEach((d) => xs.push(xs[xs.length - 1] + d));
    // soldan sağa: bir sonraki ölçüm g'den uzaktaysa g ilerideki noktaya yeni ölçüm konur
    let yer = xs[0], c = 0; for (const x of xs.slice(1)) { while (x - yer > s.g) { yer += s.g; c++; } yer = x; } return c; }
  if (s.kurgu === 3) { const taban = 10 * Math.floor(s.lo / 10); let k = 0; while (taban + k * s.u < s.hi) k++; return k; }
  if (s.kurgu === 4) { const A = dogru(0, s.n, 4, 4 * s.a + s.n); return tek((t) => eq(dogru(0, t, 1, t + s.b)(s.w), A(s.w))); }
  if (s.kurgu === 5) { const d = s.k / 10; // dört uç okuma durumunun en kötüsü
    const enKotu = (L) => Math.max(...[-1, 1].flatMap((a) => [-1, 1].map((b) => Math.abs((b * s.e - a * s.e) / L)))); let L = 1; while (enKotu(L) > d + 1e-12) L++; return L; }
};
S["mat-11-veri-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) { const tahmin = (x) => s.m * x + s.n, y = [s.r1, s.r2, s.r3, s.r4].map((r, i) => tahmin(i + 1) + r); return tek((t) => eq([...y, t].reduce((a, v, i) => a + v - tahmin(i + 1), 0), 0)); }
  if (s.kurgu === 2) { const t = s.c + s.g1 + s.g2 + s.N + 1, C = [s.c, s.c + s.g1, s.c + s.g1 + s.g2, t, t + s.g3, t + s.g3 + s.g4], sira = [[3, 0, 4, 2, 5, 1], [1, 5, 0, 3, 2, 4], [4, 2, 5, 1, 0, 3]][s.p], P = sira.map((k, i) => [i + 1, s.m * (i + 1) + C[k]]);
    let c = 0; for (let b = -100; b <= 200; b++) if (P.filter(([x, y]) => y > s.m * x + b).length === 3 && P.filter(([x, y]) => y < s.m * x + b).length === 3) c++; return c; }
  if (s.kurgu === 3) { const tutar = (n) => n * s.S + (2 * n + 4) * s.c; let n = 0; while (tutar(n + 1) <= s.B) n++; return n; }
  if (s.kurgu === 4) { const xs = [-2, -1, -1, 1, 3].map((d) => s.X + d); let k = 0; while (ort(xs) < s.X + s.a - 1e-9 && k < 500) { xs.push(s.X + s.a + s.b); k++; } return eq(ort(xs), s.X + s.a) ? k : NaN; }
  if (s.kurgu === 5) { const f = dogru(1, s.m + s.n, s.x2, s.m * s.x2 + s.n); let c = 0; while (f(s.x2 + (c + 1) * s.s) <= s.M) c++; return c; }
};
S["mat-11-veri-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) { const R = [s.hi, s.lo, s.lo + s.j, s.hi - s.j, s.lo + 1], sira = [[2, 0, 3, 1, 4], [4, 2, 0, 3, 1], [1, 3, 4, 0, 2]][s.p], P = sira.map((k, i) => [i + 1, s.m * (i + 1) + s.n + R[k]]);
    const enb = (b) => Math.max(...P.map(([x, y]) => Math.abs(y - s.m * x - b))); let iyi = 0; for (let i = -1000; i <= 4000; i++) if (enb(i / 100) < enb(iyi) - 1e-9) iyi = i / 100; return yuv(iyi); }
  if (s.kurgu === 2) { const P = [1, 2, 3, 4].map((x, i) => [x, s.m * x + s.b + [s.e, -s.e, -s.e, s.e][i]]);
    const sabit = (Q) => ort(Q.map((q) => q[1])) - s.m * ort(Q.map((q) => q[0])); return tek((t) => eq(sabit([...P, [s.a, t]]) - sabit(P), s.d)); }
  if (s.kurgu === 3) { const egim = (t) => (ort([s.y4, s.y5, t]) - ort([s.y1, s.y2, s.y3])) / (ort([4, 5, 6]) - ort([1, 2, 3])); return tek((t) => eq(egim(t), s.m)); }
  if (s.kurgu === 4) { const X = [2, 4, 5], Y = [s.o1, s.o2, s.o3].map((o, i) => s.n + s.m * X[i] + o);
    let az = Infinity, cok = -Infinity; for (let i = 0; i <= 8000; i++) { const m = i / 1000; if (X.every((x, j) => Math.abs(s.n + m * x - Y[j]) <= s.e + 1e-9)) { const t = s.n + m * s.X; az = Math.min(az, t); cok = Math.max(cok, t); } } return yuv(cok - az, 4); }
  if (s.kurgu === 5) { const Yo = s.s * s.D, P = [[s.X - 3, Yo + 3 * s.s + 1], [s.X - 1, Yo + s.s - 1], [s.X + 1, Yo - s.s - 1], [s.X + 3, Yo - 3 * s.s + 1]];
    return yuv(dogru(ort(P.map((p) => p[0])), ort(P.map((p) => p[1])), s.T, 0)(s.p)); }
};
S["yazili-mat-11-veri-tasarim"] = { parts: (() => {
  const yay = (s) => dogru(1, s.m + s.n, s.x2, s.m * s.x2 + s.n);
  const kagit = (s) => ({ A: [s.x1 / s.p, (s.m * s.x1 + s.n) / s.q], B: [s.xs / s.p, (s.m * s.xs + s.n) / s.q] });
  const stok = (s) => dogru(1, s.n - s.m, s.x2, s.n - s.m * s.x2);
  const sonGun = (s) => { const f = stok(s); let d = 0; while (f(d + 1) >= s.S) d++; return d; };
  const grup = (s) => { const P = []; for (let x = 1; x <= 9; x++) P.push([x, s.m * x + s.n + (s.k ? -1 : 1) * [s.t, -2 * s.t, s.t][(x - 1) % 3] + (x >= 4 && x <= 6 ? s.e : 0)]);
    const G = [0, 3, 6].map((i) => [ort(P.slice(i, i + 3).map((p) => p[0])), ort(P.slice(i, i + 3).map((p) => p[1]))]); const f = dogru(...G[0], ...G[2]); return { G, f, P }; };
  const sens = (s) => dogru(s.p1, s.m * s.p1 + s.n, s.p2, s.m * s.p2 + s.n);
  const F = [
    [(s) => yay(s)(1) - yay(s)(0), (s) => tek((k) => eq(yay(s)(k), s.m * s.t + s.n)), (s) => { let k = 0; while (yay(s)(k + 1) <= s.Lm) k++; return k; }],
    [(s) => { const { A, B } = kagit(s); return ((B[1] - A[1]) * s.q) / ((B[0] - A[0]) * s.p); }, (s) => { const { A, B } = kagit(s); return B[1] - A[1]; }, (s) => { const { A, B } = kagit(s); return (B[1] - A[1]) / (B[0] - A[0]); }],
    [(s) => stok(s)(0) - stok(s)(1), (s) => sonGun(s), (s) => stok(s)(sonGun(s) - s.g)],
    [(s) => { const { f } = grup(s); return f(1) - f(0); }, (s) => { const { G, f } = grup(s); return G[1][1] - f(G[1][0]); },
      // üç grup ortalamasının ortalamasından geçen doğru, istenen kaydırmayla aynıdır
      (s) => { const { G } = grup(s); return ort(G.map((g) => g[1])) - s.m * ort(G.map((g) => g[0])); }],
    [(s) => sens(s)(1) - sens(s)(0), (s) => sens(s)(0), (s) => tek((k) => eq(sens(s)(k), s.m * s.t + s.n))],
  ];
  return [0, 1, 2].map((i) => (s) => yuv(F[s.kurgu - 1][i](s), 4));
})() };
module.exports = S;
