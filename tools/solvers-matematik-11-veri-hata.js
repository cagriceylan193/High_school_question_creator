// Matematik · questions/matematik-11-veri-hata.js için bağımsız çözümler: artıkları tek tek kurma, tarama, deneme ve sayısal arama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const dizi = (s, ad, n) => Array.from({ length: n }, (_, i) => s[ad + i]);
const top = (l) => l.reduce((t, x) => t + x, 0);
const ort = (l) => top(l) / l.length;
const noktalar = (s, n) => Array.from({ length: n }, (_, i) => [s["P" + 2 * i], s["P" + (2 * i + 1)]]);
// dışbükey g'yi [a, b] üzerinde en küçük yapan t (üçe bölme)
const enKucuk = (g, a, b) => { for (let i = 0; i < 300; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (g(p) < g(q)) b = q; else a = p; } return (a + b) / 2; };
// artan g'nin sıfırı (ikiye bölme)
const kok = (g, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(m) < 0) a = m; else b = m; } return (a + b) / 2; };
const tara = (a, b, adim, kosul) => { for (let k = 0; a + k * adim <= b + 1e-9; k++) if (kosul(a + k * adim)) return yuv(a + k * adim); };
S["mat-11-veri-hata-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(ort(noktalar(s, 7).filter(([x]) => x === s.p).map(([x, y]) => y - (x + s.n))), 4);
  if (s.kurgu === 2) { const P = noktalar(s, 7), enb = (g) => P.reduce((a, b) => (g(b) > g(a) ? b : a)); return enb((p) => p[1])[1] - enb(([x, y]) => Math.abs(y - x - s.n))[1]; }
  if (s.kurgu === 3) { let n = 0; for (let x = -100; x <= 500; x++) { const y = s.m * x - s.n; if (y >= 0 && y <= s.T) n++; } return n; }
  if (s.kurgu === 4) { const T = dizi(s, "t", 5), Y = dizi(s, "o", 5), h = s.h - 1; return tara(0, 200, 1, (v) => Math.abs(top(Y.map((y, i) => (i === h ? v : y) - T[i]))) < 1e-9); }
  { const R = dizi(s, "r", 9); for (let k = 1; k <= 9; k++) if (R.slice(k - 1).every((r) => Math.abs(r) > 2)) return k * s.dx; return NaN; }
};
S["mat-11-veri-hata-orta"] = (s) => {
  if (s.kurgu === 1) { const R = dizi(s, "r", 6); const m = kok((k) => { const n = s.ya - R[s.a - 1] - k * s.a; return k * s.b + n + R[s.b - 1] - s.yb; }, -100, 100); return yuv(m, 4); }
  if (s.kurgu === 2) { const ortB = enKucuk((t) => Math.abs(s.k * s.a + (s.N - s.k) * t), -500, 500); return yuv(-ortB, 4); }
  if (s.kurgu === 3) { const Y = dizi(s, "o", 7), G = [Y.slice(0, 3), Y.slice(3, 5), Y.slice(5)]; return yuv(Math.max(...G.map((l) => { const t = enKucuk((p) => Math.max(...l.map((y) => Math.abs(y - p))), 0, 100); return Math.max(...l.map((y) => Math.abs(y - t))); })), 4); }
  if (s.kurgu === 4) { const N = s.k * (s.a + s.b); for (let p = 0; p <= N; p++) if (p * s.a - (N - p) * s.b === 0) return p; return NaN; }
  { const A = [s.X, s.m * s.X + s.n], B = [s.X + s.d, s.m * (s.X + s.d) + s.n - (s.m + s.s) * s.d]; return yuv((B[1] - A[1]) / (B[0] - A[0]), 4); }
};
S["mat-11-veri-hata-zor"] = (s) => {
  if (s.kurgu === 1) {
    // artıkları toplamı 0, kareleri toplamı S olan örnek bir artık listesi kurulup öteleme aranır
    const R = Array(s.N).fill(0), a = Math.sqrt(s.S / 2); R[0] = a; R[1] = -a;
    const t = kok((d) => top(R.map((r) => (r - d) ** 2)) - (s.S + s.N * s.c * s.c), 0, 100);
    return yuv(s.m * s.x + s.n + t, 4);
  }
  if (s.kurgu === 2) { const Y = dizi(s, "r", 6).map((r, i) => s.m * (i + 1) + s.n + r); return top(Y.map((y, i) => Math.abs(y - ((s.m + 1) * (i + 1) + s.n - s.c)))); }
  if (s.kurgu === 3) { const R = dizi(s, "r", 6); return yuv(top([0, 1].map((g) => { const l = R.filter((r, i) => i % 2 === g), t = enKucuk((d) => top(l.map((r) => (r - d) ** 2)), -50, 50); return top(l.map((r) => Math.abs(r - t))); })), 4); }
  if (s.kurgu === 4) { let t = 0; const son = s.q + 1 + s.k; for (let x = 0; x <= son; x++) { const p = s.b * s.q + s.b - s.e - s.b * x; if (p < 0) t += 0 - p; } return t; }
  { const X = dizi(s, "x", 4), Y = dizi(s, "o", 4), k = kok((t) => top(X.map((x, i) => t * x - Y[i])), 0, 100); return yuv(Math.max(...X.map((x, i) => Math.abs(Y[i] - k * x))), 4); }
};
S["yazili-mat-11-veri-hata"] = { parts: (() => {
  const P = (s) => noktalar(s, 6).map(([p, q]) => q - p);
  const yeni = (s) => { // yeni ölçüm eklenmiş en küçük kareler doğrusu: x̄ çevresinde dengeli örnek veriyle kurulur
    const X = [], Y = []; for (let i = 0; i < s.N; i++) { const x = s.X + (i - (s.N - 1) / 2); X.push(x); Y.push(s.m * x + s.n); }
    const y = s.m * s.X + s.n + (s.N + 1) * s.t; X.push(s.X); Y.push(y);
    const a = ort(X), b = ort(Y), e = top(X.map((x, i) => (x - a) * (Y[i] - b))) / top(X.map((x) => (x - a) ** 2)), c = b - e * a;
    return { eski: y - (s.m * s.X + s.n), c, yeni: y - (e * s.X + c) };
  };
  const R = (s) => dizi(s, "r", 5), Q = (s) => dizi(s, "s", 4);
  const yeniArtik = (s) => Q(s).map((d, i) => { const x = s.x + i, y = s.m * x + s.n + d; return y - (s.m * x + s.n); });
  const dogru = (s, e) => (x) => e * x + s.n;
  const tam = (s) => dogru(s, (10 * s.m + s.o) / 10), yuvarlak = (s) => dogru(s, s.m);
  return {
    0: (s) => yuv([() => P(s).filter((r) => r > 0).length, () => yeni(s).eski, () => s.m * (s.a + s.b) + s.n, () => ort(R(s).map(Math.abs)), () => tam(s)(s.x)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => Math.max(...P(s).map(Math.abs)), () => yeni(s).c, () => [s.a, s.b].reduce((t, x) => t + s.m * x + s.n, 0), () => ort(yeniArtik(s).map(Math.abs)), () => tam(s)(s.x) - yuvarlak(s)(s.x)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => top(P(s)), () => yeni(s).yeni, () => [s.a, s.b].reduce((t, x) => t + s.m * x + s.n, 0) - (s.m * (s.a + s.b) + s.n), () => ort(yeniArtik(s).map(Math.abs)) - ort(R(s).map(Math.abs)), () => { for (let x = 1; x < 5000; x++) if (tam(s)(x) - yuvarlak(s)(x) > s.T + 1e-9) return x; }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
