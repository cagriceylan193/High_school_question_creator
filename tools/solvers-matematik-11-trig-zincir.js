// Matematik · questions/matematik-11-trig-zincir.js için bağımsız çözümler: dönüşümler noktalara tek tek uygulanır, en büyük/küçük değerler
// ve denklem kökleri açı taramasıyla, yinelenen dönmeler adım adım benzetimle bulunur.
"use strict";
const S = {};
const R = Math.PI / 180;
const sn = (x) => Math.sin(x * R), cs = (x) => Math.cos(x * R);
const dizi = (n, a = 0) => Array.from({ length: n }, (_, i) => a + i);
const yak = (a, b, e = 1e-7) => Math.abs(a - b) < e;
const tur = (x) => ((x % 360) + 360) % 360;
const tara = (g, a, b, n) => dizi(n + 1).map((i) => g(a + ((b - a) * i) / n));
const enb = (l) => l.reduce((p, q) => (q > p ? q : p), -Infinity), enk = (l) => l.reduce((p, q) => (q < p ? q : p), Infinity);
const UC = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]];
const aci = (i) => Math.atan2(UC[i - 1][0], UC[i - 1][1]) / R;
// f(x) = f(x0) olacak ilk pozitif x (0,5° adımla tarama)
const ilkMax = (g, M) => dizi(1440, 1).map((i) => i / 4).find((x) => yak(g(x), M, 1e-9));

S["mat-11-trig-zincir-kolay"] = (s) => {
  if (s.kurgu === 1) { const u = s.A * sn(30); return 2 * s.h * cs(u) + s.c; }
  if (s.kurgu === 2) { let [x, y] = [cs(s.a), sn(s.a)]; x = -x; [x, y] = [x * cs(s.b) - y * sn(s.b), x * sn(s.b) + y * cs(s.b)]; y = -y; return tur(Math.atan2(y, x) / R); }
  if (s.kurgu === 3) { const g = (x) => s.d * sn((x / s.m) * s.k); return dizi(36000, 1).map((i) => i / 10).find((P) => [0, 11, 37, 101].every((x) => yak(g(x + P), g(x), 1e-7))); }
  if (s.kurgu === 4) { const u = cs(s.t), v = u * u; return 4 * s.k * v + s.b; }
  // grafiğin kendisinden genlik ve periyot ölçülür
  const f = (x) => s.a * sn(s.n * x), A = enb(tara(f, 0, 360, 3600)), T = dizi(360, 1).find((P) => [3, 20, 50].every((x) => yak(f(x + P), f(x))));
  return enb(tara((x) => s.b * A * cs(x) + T / 30, 0, 360, 360));
};
S["mat-11-trig-zincir-orta"] = (s) => {
  if (s.kurgu === 1) { const g = tara((x) => (s.j * (s.c - s.a) * (s.c + s.a)) / (s.a * sn(x) + s.c), 0, 360, 360); return enb(g) - enk(g); }
  if (s.kurgu === 2) { const g = (x) => -(s.m * (s.a * sn(x) + s.c)) + s.m * s.t; return enb(tara((x) => (s.m * s.t - g(x)) / s.m, 0, 360, 360)); }
  if (s.kurgu === 3) { const a0 = 90 - (s.n * s.b) / 2; return dizi(1000, 1).find((k) => yak(sn(a0 + k * s.b), sn(a0))); }
  if (s.kurgu === 4) { const x = aci(s.i), y = Math.atan(cs(x)) / R; return s.m * cs(y) ** 2; }
  const g = (x) => sn(s.k * x - s.d);
  return dizi(36000, 1).map((i) => i / 100).find((x) => yak(g(x), 1, 1e-9));
};
S["mat-11-trig-zincir-zor"] = (s) => {
  if (s.kurgu === 1) {
    // g(f(x)) − hedef: sıfırlar ince ızgarada işaret değişimi ya da dokunma olarak sayılır
    const hedef = [1, 0, -1][s.t - 1], h = (x) => cs(180 * s.k * sn(x)) - hedef, n = 360000, v = tara(h, 0, 360, n);
    if (s.t === 2) { const w = v.filter((z) => Math.abs(z) > 1e-9); return w.filter((z, i) => i && z * w[i - 1] < 0).length; }
    // cos u = ±1: u ardışık değerlerden geçer; sin x = u/(180k) denklemi her u için ayrıca sayılır
    const K = s.k; let c = 0;
    for (let j = -K; j <= K; j++) { if (cs(180 * j) * hedef < 0.5) continue; const q = j / K; c += q === 0 ? 3 : Math.abs(q) === 1 ? 1 : 2; }
    return c;
  }
  if (s.kurgu === 2) { const g = tara((x) => { const u = cs(x); return s.k * s.k * u * u - 2 * s.k * s.m * u + s.m * s.m + s.c; }, 0, 360, 360000); return Math.round(enb(g) + enk(g)); }
  if (s.kurgu === 3) {
    const f = (x) => s.a * sn(s.n * x) + s.c, v = tara(f, 0, 360, 3600), T = dizi(360, 1).find((P) => [3, 20, 50].every((x) => yak(f(x + P), f(x))));
    const m = 360 / (2 * T); return enb(v) * cs(m * (T / 3)) + enk(v);
  }
  if (s.kurgu === 4) { const x = dizi(1, 0).map(() => 180 - Math.asin(1 - s.n / s.s) / R)[0]; return Math.tan(x * R) ** 2; }
  const a = aci(s.i); return dizi(s.N).reduce((t, n) => t + sn(a + 90 * n), 0);
};
const yp = (s) => {
  if (s.kurgu === 1) {
    const f = (x) => s.A * sn(x), g = (u) => s.m * cs(u);
    // cos u = 1 ⇔ u = 360k: her k için f(x) = 360k kökleri (ızgarada tam sıfır + işaret değişimi) sayılır
    let c = 0;
    for (let k = -2; k <= 2; k++) { const h = tara((x) => f(x) - 360 * k, 0, 360, 3600), sf = (z) => Math.abs(z) < 1e-9; c += h.filter(sf).length + h.filter((z, i) => i && !sf(z) && !sf(h[i - 1]) && z * h[i - 1] < 0).length; }
    return [f(s.x0), g(f(s.x0)), c];
  }
  if (s.kurgu === 2) { const g = (x) => s.a * sn(x - s.d) + s.b, M = enb(tara(g, 0, 360, 360)); return [g(s.d + 30), M, ilkMax(g, M)]; }
  if (s.kurgu === 3) {
    const f = (x) => s.c - s.b ** sn(x), v = tara(f, 0, 360, 360);
    return [enb(v), enk(v), dizi(360 * s.n + 1).filter((x) => yak(f(x), s.c - 1, 1e-9)).length];
  }
  if (s.kurgu === 4) {
    let a = 0, son = null, ilk = null; const deger = [];
    for (let n = 1; n <= 720; n++) { a = tur(a + s.b); if (n === s.t) son = a; if (a === 0 && ilk === null) ilk = n; if (!deger.some((d) => yak(d, sn(a)))) deger.push(sn(a)); }
    return [son, ilk, deger.length];
  }
  const x = 180 - aci(s.i), t = Math.tan(x * R), ss = t + 1 / t; return [t, ss, s.m * ss * sn(x)];
};
S["yazili-mat-11-trig-zincir"] = { parts: { 0: (s) => yp(s)[0], 1: (s) => yp(s)[1], 2: (s) => yp(s)[2] } };
module.exports = S;
