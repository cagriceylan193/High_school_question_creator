// Matematik · questions/matematik-11-mutlak-duzenek.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// en büyük değerler taranarak, tam sayı ve ikililer sayılarak, alanlar noktasal toplama ile bulunur
S["mat-11-mutlak-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) { let m = 0; for (let x = -s.p; x <= s.q; x++) m = Math.max(m, Math.abs(x - s.t)); return m; }
  if (s.kurgu === 2) { const G = [-s.a, s.b, s.c, -s.d]; let m = 0; for (let i = 1; i < 4; i++) m = Math.max(m, Math.abs(G[i] - G[i - 1])); return m; }
  if (s.kurgu === 3) { const f = (x) => Math.abs(s.a - s.k * x); return f(s.t) + f(-s.t); }
  if (s.kurgu === 4) { const f = (x) => Math.abs(x); return f(s.t - s.a) + s.b; }
  { let r = -1e9; for (let x = -200; x <= 200; x++) if (Math.abs(x - s.a) + Math.abs(s.k * s.a - s.k * x) === (s.k + 1) * s.b) r = Math.max(r, x); return r; }
};
S["mat-11-mutlak-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { const T = s.d + 2 * s.e, g = (x) => Math.max(0, T - Math.abs(x - s.a) - Math.abs(x - s.a - s.d)); let t = 0; for (let x = s.a - s.e; x < s.a + s.d + s.e; x++) t += (g(x) + g(x + 1)) / 2; return t; }
  if (s.kurgu === 2) { const p = ((s.k + 1) * s.n - (s.k - 1) * s.m) / 2, q = ((s.k + 1) * s.n + (s.k - 1) * s.m) / 2; let t = 0; for (let x = -500; x <= 500; x++) if (Math.abs(x - p) === Math.abs(s.k * x - q)) t += x; return t; }
  if (s.kurgu === 3) { let t = 0; for (let a = 1; a <= s.n; a++) for (let b = 1; b <= s.n; b++) if (Math.abs(a - b) <= s.k) t++; return t; }
  if (s.kurgu === 4) { let m = 0; for (let i = -s.p * 100; i <= s.q * 100; i++) m = Math.max(m, Math.abs((i / 100) ** 2 - s.m)); return yuv(m, 4); }
  { const A = s.k * s.u, B = s.k * s.w, q = s.p + s.u + s.w; return yuv(kok((a) => A / (a - s.p) - B / (q - a), s.p + 1e-6, q - 1e-6), 4); }
};
S["mat-11-mutlak-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) { const n = 40, h = s.c / n; let t = 0; for (let i = -n; i < n; i++) for (let j = -n; j < n; j++) { const x = s.a + (i + 0.5) * h, y = s.b + (j + 0.5) * h, d = Math.abs(Math.abs(x) - s.a) + Math.abs(Math.abs(y) - s.b); if (Math.abs(d - s.c) < 1e-9) t += 0.5; else if (d < s.c) t++; } return yuv(4 * t * h * h, 4); }
  if (s.kurgu === 2) { const g = (x) => Math.abs(s.k * x * x - 2 * s.k * s.q * x); return yuv(g(enBuyuk(g, 0, 2 * s.q)), 3); }
  if (s.kurgu === 3) { const p = 2 * s.x - s.z, q = s.x + 2 * s.z; let r = null; for (let x = -80; x <= 80; x++) for (let y = -80; y <= 80; y++) if (x + Math.abs(x) + y === p && x + Math.abs(y) - y === q) r = x + y; return r; }
  if (s.kurgu === 4) { const D = []; for (let x = 0; x <= 4 * s.q; x++) { const u = Math.abs(x - 2 * s.q), w = Math.abs(u - s.q); if (w === s.t) D.push(x); } return D[D.length - 1] - D[0]; }
  { let t = 0; for (let x = -300; x <= 300; x++) if (Math.abs(2 * x - (3 * s.w + s.u) / 2) < Math.abs(x - (3 * s.w - s.u) / 2)) t++; return t; }
};
S["yazili-mat-11-mutlak-duzenek"] = { parts: (() => {
  const uc = (s, hangi) => { let m = hangi > 0 ? -1e9 : 1e9; for (let i = -s.t; i <= s.t; i++) for (let j = -s.s; j <= s.s; j++) { const b = s.g + j - i; m = hangi > 0 ? Math.max(m, b) : Math.min(m, b); } return m / 100; };
  const say = (n, k) => { let t = 0; for (let a = 1; a <= n; a++) for (let b = a + 1; b <= n; b++) if (k(b - a)) t++; return t; };
  const aci = (h, m) => { const d = Math.abs(((h + m / 60) * 30) % 360 - m * 6); return Math.min(d, 360 - d); };
  return {
    0: (s) => yuv([() => Math.min(Math.abs(s.c - s.a), Math.abs(s.c - s.a - 2 * s.e)), () => (s.x > s.a ? s.x - s.a : s.a - s.x) * s.s + s.c, () => { let m = 0; for (let a = 1; a <= s.n; a++) for (let b = 1; b <= s.n; b++) m = Math.max(m, Math.abs(a - b)); return m; }, () => uc(s, 1), () => aci(s.h, s.m)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => { for (let x = 1; x <= s.N; x++) if (Math.abs(x - s.a) === Math.abs(x - s.a - 2 * s.e)) return x; }, () => { let t = 0; const h = (x) => s.s * Math.abs(x - s.a) + s.c; for (let x = 0; x < s.L; x++) t += Math.abs(h(x + 1) - h(x)); return t; }, () => say(s.n, (d) => d === s.k), () => uc(s, -1), () => { for (let m = 0; m < 60; m++) if (Math.abs(30 * s.h - 5.5 * m - (30 * s.h - 5.5 * s.k)) < 1e-9) return m; }][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { let t = 0; for (let x = 1; x <= s.N; x++) if (Math.abs(x - s.a) < Math.abs(x - s.a - 2 * s.e)) t++; return t; }, () => { for (let x = 0; x <= s.a; x++) if (s.s * Math.abs(x - s.a) === s.s * s.z) return x; }, () => say(s.n, (d) => d <= s.m), () => (s.D * 100 + s.z - (s.D * 100 - s.z)) / 100, () => aci(s.h, Math.floor((30 * s.h) / 5.5) - s.d) - aci(s.h, Math.floor((30 * s.h) / 5.5))][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
