// Matematik · questions/matematik-12-dizi-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// terimler tek tek yazılıp sayılır ya da toplanır
const top = (a, b, g) => { let t = 0; for (let i = a; i <= b; i++) t += g(i); return t; };
const ilk = (g) => { for (let i = 1; i < 5000; i++) if (g(i)) return i; return NaN; };
const yol = (n) => (n < 0 ? 0 : n === 0 ? 1 : yol(n - 1) + yol(n - 2));
S["mat-12-dizi-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) { let x = s.a; for (let i = 1; i < s.n; i++) x += s.d; return x; }
  if (s.kurgu === 2) return yuv(kok((x) => 2 * x - (x + s.p) - (4 * x - s.r - 2 * x), -200, 200), 4);
  if (s.kurgu === 3) { const t = [s.a]; while (t.length < s.n + s.m) t.push(t[t.length - 1] * s.r); return yuv(t[s.n + s.m - 1] / t[s.n - 1], 4); }
  if (s.kurgu === 4) return top(s.m, s.n, (i) => i);
  const k = new Set(["0,0"]); [[1, 0], [0, -1], [-1, 0], [0, 1]].slice(0, s.c).forEach(([a, b]) => { for (let j = 1; j <= s.n; j++) k.add(`${a * j},${b * j}`); }); return k.size;
};
S["mat-12-dizi-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) return top(10, 99, (i) => +(i % s.k === s.r));
  if (s.kurgu === 2) { let A = 0, B = 0; return ilk((i) => { A += s.b + s.m * s.d; B += s.b + (i - 1) * s.d; return A === B; }); }
  if (s.kurgu === 3) { const r = 1.3; return yuv(kok((x) => (x / r ** s.k) * (x * r ** s.k) - s.N * s.N, 0, 1e4), 4); }
  if (s.kurgu === 4) { const k = new Set(); for (let r = 0; r < s.n; r++) for (let j = 0; j < s.n - r; j++) { const p = [[j, r], [j + 1, r], [j, r + 1]].map(String); [[0, 1], [1, 2], [0, 2]].forEach(([a, b]) => k.add([p[a], p[b]].sort().join("|"))); } return k.size; }
  return top(1, 2 * s.m, (n) => (n % 2 ? n + s.p : s.q * n));
};
S["mat-12-dizi-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) { const A = new Set(); for (let x = s.c % s.p; x < s.N; x += s.p) A.add(x); let n = 0; for (let x = s.c % s.q; x < s.N; x += s.q) if (A.has(x)) n++; return n; }
  if (s.kurgu === 2) return top(1, s.n, (i) => i * (i + 1));
  if (s.kurgu === 3) { const T = s.k * (1 + s.r + s.r ** 2), C = (s.k * s.r) ** 3; for (let x = 1; x < T; x++) for (let y = x + 1; x + y < T; y++) { const z = T - x - y; if (z > y && x * y * z === C && y * y === x * z) return z; } return NaN; }
  if (s.kurgu === 4) { const S2 = (n, d) => top(1, n, (i) => s.a + (i - 1) * d), d = kok((d) => S2(s.p, d) - S2(s.q, d), -200, 0); return ilk((n) => Math.abs(S2(n, d)) < 1e-6); }
  let r = s.r; for (let i = 1; i < s.n; i++) { const m = r / Math.sin(Math.PI / 6), q = r; r = kok((R) => R / Math.sin(Math.PI / 6) - m - R - q, q, 100 * q); } return yuv(r, 3);
};
S["yazili-mat-12-dizi-gunluk"] = { parts: {
  0: (s) => yuv([() => top(1, s.n, (k) => 2 * k + (k > 1 ? k - 1 : 0)), () => s.a * (s.p / 100) * (s.p / 100), () => s.P + (s.P * s.N * s.c) / 100, () => yol(s.n), () => { let n = 0; for (let i = 1; i <= s.n; i++) for (let j = 1; j <= s.n; j++) if (Math.max(i, j) === s.n) n++; return n; }][s.kurgu - 1](), 4),
  1: (s) => yuv([() => { const e = (n) => top(1, n, (k) => 3 * k - 1); return e(s.n + 1) - e(s.n); }, () => { let x = s.a, t = 0; for (let i = 0; i < 3; i++) { t += x; x *= s.p / 100; } return t; }, () => { let b = s.P * s.N, o = 0; for (let i = 0; i < s.n; i++) { o = s.P + (b * s.c) / 100; b -= s.P; } return o; }, () => { let n = 0; const git = (k, son) => { if (k === 0) { if (son === 2) n++; return; } if (k >= 1) git(k - 1, 1); if (k >= 2) git(k - 2, 2); }; git(s.k, 0); return n; }, () => { let n = 0; for (let i = 1; i <= 2 * s.m; i++) for (let j = 1; j <= 2 * s.m; j++) if (Math.max(i, j) % 2 === 0) n++; return n; }][s.kurgu - 1](), 4),
  2: (s) => yuv([() => { let k = (s.m * (3 * s.m + 1)) / 2 + s.e, n = 0; while (k >= 3 * (n + 1) - 1) { n++; k -= 3 * n - 1; } return n; }, () => ilk((n) => s.a * (s.p / 100) ** (n - 1) < s.a / 2 - 1e-9), () => { let b = s.P * s.N, f = 0; while (b > 0) { f += (b * s.c) / 100; b -= s.P; } return f; }, () => yol(s.m), () => ilk((n) => n * n - (n - 1) * (n - 1) === 2 * s.k - 1)][s.kurgu - 1](), 4),
} };
module.exports = S;
