// Matematik · iki kategorik değişken (questions/matematik-10-iliski-kosullu-veri.js) için bağımsız çözümler:
// kişiler tek tek listelenir, yüzdeler sayılarak bulunur; boş hücre ve ilişki deneme ile aranır.
"use strict";
const S = {};
// [grup, evet mi] çiftlerinden kişi listesi
const kisiler = (nA, pA, nB, pB) => {
  const l = [];
  [[0, nA, pA], [1, nB, pB]].forEach(([g, n, p]) => { for (let i = 0; i < n; i++) l.push([g, (i * 100) / n < p - 1e-9]); });
  return l;
};
const say = (l, f) => l.filter(f).length;
const oran = (l, g) => (100 * say(l, ([x, e]) => x === g && e)) / say(l, ([x]) => x === g);
const eq = (a, b) => Math.abs(a - b) < 1e-9;
S["mat-10-iki-degisken-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  const nA = k === 3 ? (s.N * s.w) / 100 : 20 * s.i, nB = k === 3 ? s.N - nA : 20 * s.j;
  const pA = 5 * s.ka, pB = pA + (s.s3 ? s.dd : 0);
  const l = kisiler(nA, pA, nB, pB);
  const a = say(l, ([g, e]) => !g && e), b = say(l, ([g, e]) => !g && !e), c = say(l, ([g, e]) => g && e), d = say(l, ([g, e]) => g && !e);
  const iliski = !eq(oran(l, 0), oran(l, 1)), N = l.length;
  if (k === 1) return [eq(s.Q, oran(l, 0)), c * 2 > a + c, iliski];
  if (k === 2) return [c > a, eq(s.Q, (100 * (a + c)) / N), !iliski];
  if (k === 3) return [eq(s.Q, (100 * c) / N), a > c, iliski];
  if (k === 4) return [eq(s.Q, oran(l, 0)), d < b, iliski];
  return [s.K0 === d, a + c > N - (a + c), !iliski];
} };
S["mat-10-yuzde-sutun-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const l = kisiler(10 * s.u, 10 * s.r, 10 * s.v, 10 * s.q); return (100 * say(l, ([, e]) => e)) / l.length; }
  if (k === 2) {
    const A = (s.N * s.w) / 100, l = kisiler(A, 10 * s.r, s.N - A, 10 * s.q);
    return say(l, ([g, e]) => g && e) - say(l, ([g, e]) => !g && !e);
  }
  if (k === 3) { const l = kisiler(20 * s.i, 5 * s.ka, 20 * s.j, 5 * s.kb), bus = l.filter(([, e]) => e); return (100 * say(bus, ([g]) => !g)) / bus.length; }
  if (k === 4) {
    // boş hücre: iki satırın oranını eşitleyen tam sayı aranır
    for (let d = 0; d <= 2000; d++) if (s.a * (s.c + d) === s.c * (s.a + s.b)) return s.a + s.b + s.c + d;
    return NaN;
  }
  const yuzde = (e, pe, h, ph) => { const l = kisiler(e, pe, h, ph); return (100 * say(l, ([, x]) => x)) / l.length; };
  const AE = 20 * s.i, BE = 20 * s.j;
  return yuzde(AE, 10 * s.k, 200 - AE, 10 * s.h) - yuzde(BE, 10 * (s.k + 1), 200 - BE, 10 * (s.h + 1));
};
// açık uçlu: her bölüm kişiler sayılarak
const gr = (s) => [kisiler(s.nA, s.pA, s.nB, s.pB)];
const evet = (l, g) => say(l, ([x, e]) => x === g && e);
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 2) {
    const [l] = gr(s);
    const pay = (100 * evet(l, 0)) / say(l, ([, e]) => e);
    if (k === 1) return { parts: { 0: () => oran(l, 0), 1: () => oran(l, 1), 2: () => pay } };
    return { parts: { 0: () => evet(l, 0), 1: () => (100 * say(l, ([, e]) => e)) / l.length, 2: () => pay } };
  }
  if (k === 3) {
    const nB = s.N - s.nA; let x = 0; while (s.a + x < s.S) x++;
    let bekle = 0; while (bekle * s.nA < s.a * nB) bekle++;
    return { parts: { 0: () => x, 1: () => (100 * s.a) / s.nA, 2: () => (100 * x) / nB, 3: () => bekle } };
  }
  if (k === 4) {
    const sube = [[s.nA, s.pA], [s.nB, s.pB], [s.nC, s.pC]].map(([n, p]) => { const l = kisiler(n, p, 0, 0); return [say(l, ([, e]) => e), l.length]; });
    let m = 0; while ((sube[2][0] + m) * sube[0][1] < sube[0][0] * sube[2][1]) m++;
    const t = sube.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    return { parts: { 0: () => (100 * sube[0][0]) / sube[0][1], 1: () => (100 * sube[2][0]) / sube[2][1], 2: () => (100 * t[0]) / t[1], 3: () => m } };
  }
  const liste = [];
  [[0, s.nA, s.oA, s.bA], [1, s.nB, s.oB, s.bB]].forEach(([g, n, o, b]) => { for (let i = 0; i < n; i++) { const t = (i * 100) / n; liste.push([g, t < o ? "o" : t < o + b ? "b" : "a"]); } });
  const bus = liste.filter(([, t]) => t === "o");
  return { parts: { 0: () => say(liste, ([g, t]) => g === 0 && t === "b"), 1: () => (100 * bus.length) / liste.length, 2: () => (100 * say(bus, ([g]) => g === 0)) / bus.length } };
};
S["yazili-mat-10-iki-degisken"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => { const f = coz(s).parts[i]; return f ? f() : undefined; }])) };
module.exports = S;
