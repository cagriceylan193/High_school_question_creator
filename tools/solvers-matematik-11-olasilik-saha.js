// Matematik · questions/matematik-11-olasilik-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// olasılıklar bütün durumlar tek tek sayılarak bulunur
const say = (D, g) => { let t = 0, u = 0; for (const x of D) { u++; if (g(x)) t++; } return t / u; };
const dizi = (n, a = 1) => Array.from({ length: n }, (_, i) => i + a);
const kart = (...L) => L.reduce((t, l) => t.flatMap((x) => l.map((y) => [...x, y])), [[]]);
const ikili = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => [a, b]));
const uclu = (l) => l.flatMap((a, i) => ikili(l.slice(i + 1)).map((t) => [a, ...t]));
const yol = (W, H) => { const r = []; const g = (x, y, p) => { p = [...p, x + "," + y]; if (x === W && y === H) return r.push(p); if (x < W) g(x + 1, y, p); if (y < H) g(x, y + 1, p); }; g(0, 0, []); return r; };
S["mat-11-olasilik-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => x / s.m - s.k / s.n, 0, 1e4), 4);
  if (s.kurgu === 2) return say(kart(dizi(s.n), dizi(s.n)), ([a, b]) => b > a);
  if (s.kurgu === 3) return say(kart(dizi(s.n), dizi(s.m)), ([a, b]) => a <= s.a && b > s.b);
  if (s.kurgu === 4) return integral((x) => s.q * (1 - x / s.p), 0, s.p, 200) / (s.W * s.H);
  return say(dizi(s.a), (i) => i > s.b);
};
S["mat-11-olasilik-saha-orta"] = (s) => {
  if (s.kurgu === 1) return say(ikili([...Array(s.a).fill("k"), ...Array(s.b).fill("m"), ...Array(s.c).fill("y")]), ([a, b]) => a === b);
  if (s.kurgu === 2) { const U = say(kart(dizi(s.n), dizi(s.n)), ([a, b]) => a <= s.p || b <= s.p); return kok((p) => p + (1 - p) * p - U, 0, 1); }
  if (s.kurgu === 3) return say(ikili(dizi(s.n)), ([a, b]) => a + b === s.s);
  if (s.kurgu === 4) return say(yol(s.W, s.H), (p) => p.includes(s.p + "," + s.q));
  return say(dizi(s.n), (x) => x % s.a === 0 || x % s.b === 0);
};
S["mat-11-olasilik-saha-zor"] = (s) => {
  if (s.kurgu === 1) return say(uclu(dizi(s.n)), (t) => t.filter((x) => x <= s.a).length >= 2);
  if (s.kurgu === 2) { const n = 2 * s.h, P = (i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)], u = (a, b) => (P(a)[0] - P(b)[0]) ** 2 + (P(a)[1] - P(b)[1]) ** 2; return say(uclu(dizi(n)), ([a, b, c]) => { const k = [u(a, b), u(b, c), u(a, c)].sort((x, y) => x - y); return Math.abs(k[0] + k[1] - k[2]) < 1e-9; }); }
  if (s.kurgu === 3) { const g = (x) => Math.max(0, Math.min(s.a, s.c - x)), t = Math.min(s.a, s.c), k = Math.max(0, Math.min(t, s.c - s.a)); return ((k ? integral(g, 0, k, 100) : 0) + integral(g, k, t, 100)) / s.a ** 2; }
  if (s.kurgu === 4) { const n = s.a + s.b; let kk = 0, h = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n + s.c; j++) { const ilk = i < s.a, iki = j < n ? j < s.a : ilk; if (iki) { h++; if (ilk) kk++; } } return kk / h; }
  return say(kart(dizi(s.n), dizi(s.n), dizi(s.n)), (t) => Math.max(...t) === s.k);
};
const kare = (n) => kart(dizi(n), dizi(n));
const sirali = (l) => l.flatMap((a, i) => l.filter((_, j) => j !== i).map((b) => [a, b]));
const cins = (s) => [...Array(s.g).fill("K"), ...Array(s.e).fill("E")];
const serit = (s) => { let t = 0; for (let x = 0; x < s.L; x++) for (let y = 0; y < s.W; y++) if (x < s.d || y < s.d || x >= s.L - s.d || y >= s.W - s.d) t++; return t; };
const role = (s) => kart(dizi(s.n), dizi(s.n)); // 1: yanlış iletir
const hata = (t) => t.filter((x) => x === 1).length;
S["yazili-mat-11-olasilik-saha"] = { parts: {
  0: (s) => [() => say(kare(s.n), ([a, b]) => (a === 1 || a === s.n) && (b === 1 || b === s.n)), () => say(sirali(cins(s)), ([a, b]) => a + b === "KK"), () => (3 * s.r * s.r) / (s.L * s.W), () => say(dizi(s.n), (x) => x === s.k), () => say(role(s), (t) => hata(t) % 2 === 0)][s.kurgu - 1](),
  1: (s) => [() => say(kare(s.n), (t) => t.some((x) => x === 1 || x === s.n)), () => say(sirali(cins(s)), ([a, b]) => a !== b), () => serit(s) / (s.L * s.W), () => say(dizi(s.n).filter((x) => x >= s.k), (x) => x === s.k), () => say(role(s), (t) => hata(t) === 1)][s.kurgu - 1](),
  2: (s) => [() => say(sirali(kare(s.n)), ([a, b]) => a[0] === b[0]), () => say(sirali(cins(s)), ([, b]) => b === "K"), () => serit(s) / (s.L * s.W - 3 * s.r * s.r), () => say(dizi(s.n), (x) => x <= s.j), () => say(role(s).filter((t) => hata(t) % 2 === 0), (t) => hata(t) === 0)][s.kurgu - 1](),
} };
module.exports = S;
