// Matematik · questions/matematik-11-olasilik-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// olasılıklar eş olasılıklı sonuçların tek tek sayılmasıyla ya da ağaç dolaşılarak bulunur
const oran = (l, g, ko = () => true) => { let a = 0, b = 0; for (const x of l) if (ko(x)) { b++; if (g(x)) a++; } return a / b; };
const ar1 = (n, b = 1) => Array.from({ length: n }, (_, i) => i + b);
const carp = (...L) => L.reduce((t, l) => t.flatMap((x) => l.map((e) => [...x, e])), [[]]);
S["mat-11-olasilik-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(oran(ar1(s.g + s.z + s.r, 0), (t) => t >= s.g + s.z), 9);
  if (s.kurgu === 2) return yuv(oran(carp(ar1(s.n), ar1(s.m)), ([x, y]) => x <= s.a && y > s.b), 9);
  if (s.kurgu === 3) return yuv(oran(carp(ar1(s.m), ar1(s.q)), ([x, y]) => x <= s.b && y <= s.p), 9);
  if (s.kurgu === 4) { let k = 0; while (Math.abs(s.a / (s.a + s.b + k) - 1 / s.t) > 1e-9) k++; return k; }
  return yuv(oran(ar1(1000 * s.L, 0.5), (t) => t / 1000 > s.d && s.L - t / 1000 > s.d), 9);
};
S["mat-11-olasilik-atolye-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(oran(carp(ar1(s.n + 1, 0), ar1(s.n + 1, 0)).filter(([a, b]) => a <= b), ([a, b]) => a === b), 9);
  if (s.kurgu === 2) { // k cildin yerleri: {1..n} içinden k'lı kümeler; ardışık olanlar sayılır
    const kume = (n, k, b = 1) => (k === 0 ? [[]] : ar1(n - b + 1, b).flatMap((x) => kume(n, k - 1, x + 1).map((l) => [x, ...l]))); return yuv(oran(kume(s.n, s.k), (l) => l[l.length - 1] - l[0] === s.k - 1), 9); }
  if (s.kurgu === 3) return yuv(oran(carp(ar1(s.n), ar1(s.n)), ([x, y]) => (x > s.a ? 0 : y > s.a ? 1 : 2) === 1), 9);
  if (s.kurgu === 4) return yuv(oran([...Array(s.a).fill("st"), ...Array(s.b).fill("sy"), ...Array(s.c).fill("at"), ...Array(s.d).fill("ay")], (x) => x[1] === "y", (x) => x[0] === "a"), 9);
  { const g = (x) => Math.max(0, s.a - 2 * x); return yuv((2 * integral(g, 0, s.a / 2, 100)) / (s.a * s.b), 9); }
};
S["mat-11-olasilik-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { let hp = 0, sp = 0; for (let i = 1; i <= 100; i++) for (let j = 1; j <= 100; j++) { if (i <= s.h) { if (j <= s.s) hp++; } else if (j <= s.w) sp++; } return yuv(hp / (hp + sp), 9); }
  if (s.kurgu === 2) return yuv(oran(carp(ar1(s.n), ar1(s.n)), ([b, c]) => b * b - 4 * c >= 0), 9);
  if (s.kurgu === 3) return yuv(oran(carp(ar1(s.n), ar1(s.n), ar1(s.n)), ([x, y, z]) => x < y && y < z), 9);
  if (s.kurgu === 4) return yuv(oran(carp(...Array(s.k).fill(ar1(s.n))), (l) => l.every((x) => x <= s.a), (l) => l.some((x) => x <= s.a)), 9);
  return yuv(oran(carp(ar1(s.n), ar1(s.k)), ([x]) => x <= s.a, ([x, y]) => x <= s.a || y === 1), 9);
};
S["yazili-mat-11-olasilik-atolye"] = { parts: (() => {
  const kan = (s) => ar1(20).map((i) => (i <= s.o ? "0" : i <= s.o + s.a ? "A" : i <= s.o + s.a + s.b ? "B" : "AB")), iki = (l) => carp(l, l);
  const plan = (s) => iki(carp(ar1(s.n), ar1(s.m))), ck = (s) => carp(ar1(s.a), ar1(s.b)), top = (s) => iki([...Array(s.a).fill(1), ...Array(s.b).fill(2), ...Array(s.c).fill(3)]);
  const hava = (s) => iki(ar1(s.n)).map(([x, y]) => { const g1 = x <= s.a; return [g1, y <= (g1 ? s.a : s.b)]; });
  return {
    0: (s) => yuv([() => oran(iki(kan(s)), ([x, y]) => x === "0" && y === "0"), () => oran(plan(s), ([x, y]) => x[0] === y[0] && x[1] === y[1]), () => oran(ck(s), ([x, y]) => x === y), () => oran(hava(s), ([x, y]) => x && y), () => oran(top(s), ([x, y]) => x === y)][s.kurgu - 1](), 9),
    1: (s) => yuv([() => oran(iki(kan(s)), ([x, y]) => x === "A" || y === "A"), () => oran(plan(s), ([x, y]) => x[0] === y[0] && x[1] !== y[1]), () => oran(ck(s), ([x, y]) => x > y), () => oran(hava(s), ([x, y]) => !x && y), () => oran(top(s), ([x, y]) => x + y === 4)][s.kurgu - 1](), 9),
    2: (s) => yuv([() => oran(iki(kan(s)), ([x, y]) => x === y), () => oran(plan(s), ([x, y]) => x[0] === y[0] || x[1] === y[1]), () => oran(ck(s), ([x, y]) => (x * y) % 2 === 1), () => oran(hava(s), ([x]) => x, ([, y]) => y), () => oran(top(s), ([x, y]) => x === 2 && y === 2, ([x, y]) => x + y === 4)][s.kurgu - 1](), 9),
  };
})() };
module.exports = S;
