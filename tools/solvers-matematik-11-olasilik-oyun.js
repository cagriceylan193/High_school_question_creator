// Matematik · questions/matematik-11-olasilik-oyun.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// bütün durumlar sayılır; sürekli olasılıklar eşit aralıklı noktalarla, sonsuz süreçler adım adım hesaplanır
const h8 = (x) => +x.toFixed(9);
const orta = (g, n) => { let t = 0; for (let i = 0; i < n; i++) if (g((i + 0.5) / n)) t++; return t / n; };
const ciftler = (L) => { const c = []; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) c.push([L[i], L[j]]); return c; };
const say = (n) => Array.from({ length: n }, (_, i) => i + 1);
S["mat-11-olasilik-oyun-kolay"] = (s) => {
  if (s.kurgu === 1) return h8(say(s.n).filter((i) => i > s.a + s.b).length / s.n);
  if (s.kurgu === 2) { let t = 0; for (const p of [0, 1]) for (const k of say(s.n)) if (p && k > s.k) t++; return h8(t / (2 * s.n)); }
  if (s.kurgu === 3) return h8(kok((x) => (x * s.p) / s.q - s.c / s.n, 0, 2));
  if (s.kurgu === 4) { let t = 0; for (const d of say(s.m)) for (let i = 1; i <= s.k; i++) if (i === d) t++; return h8(t / s.m); }
  return h8(orta((x) => s.T - x * s.T <= s.w, s.T * 100));
};
S["mat-11-olasilik-oyun-orta"] = (s) => {
  if (s.kurgu === 1) { const c = ciftler(say(2 * s.m)); return h8(c.filter(([a, b]) => Math.ceil(a / 2) === Math.ceil(b / 2)).length / c.length); }
  if (s.kurgu === 2) { const c = ciftler(say(s.n)); return h8(c.filter(([a, b]) => Math.max(a, b) === s.k).length / c.length); }
  if (s.kurgu === 3) { let t = 0; for (const x of say(s.n)) for (const y of say(s.n)) for (const z of say(s.n)) if ((x <= s.a) + (y <= s.a) + (z <= s.a) >= 2) t++; return h8(t / s.n ** 3); }
  if (s.kurgu === 4) { let t = 0; for (const x of say(10)) for (const y of say(10)) if (y <= (x <= s.p ? s.r : s.z)) t++; return h8(t / 100); }
  let t = 0, m = 0; for (let i = 0; i < s.n; i++) for (let j = 0; j < s.n; j++) if (i !== j) { m++; if ((i + 1) % s.n === j || (j + 1) % s.n === i) t++; } return h8(t / m);
};
S["mat-11-olasilik-oyun-zor"] = (s) => {
  if (s.kurgu === 1) { let p = 0; for (const o of say(s.n)) { if (o === 1) continue; const kapali = [o, ...say(s.n).filter((x) => x !== 1 && x !== o).slice(s.k)]; p += (1 / s.n) * (kapali.filter((x) => x === o).length / kapali.length); } return h8(p); }
  if (s.kurgu === 2) { let t = 0; for (const x of say(s.n)) for (const y of say(s.n)) for (const z of say(s.n)) if (x <= s.a && (y <= s.b || z <= s.c)) t++; return h8(t / s.n ** 3); }
  if (s.kurgu === 3) { let t = 0, m = 0; for (let a = 1; a <= s.n; a++) for (let b = a + 1; b <= s.n; b++) for (let c = b + 1; c <= s.n; c++) { m++; if (b - a > 1 && c - b > 1) t++; } return h8(t / m); }
  if (s.kurgu === 4) { let d = Array(s.N + 1).fill(0); d[s.a] = 1; for (let i = 0; i < 9000; i++) { const y = Array(s.N + 1).fill(0); y[0] = d[0]; y[s.N] = d[s.N]; for (let j = 1; j < s.N; j++) { y[j - 1] += d[j] / 2; y[j + 1] += d[j] / 2; } d = y; } return h8(d[s.N]); }
  return h8(orta((x) => Math.max(x, 1 - x) >= s.k * Math.min(x, 1 - x), 2520 * 4));
};
const oy4 = (s) => { const p = s.a / s.n, r = { A: 0, Af: 0, C: 0 }; for (const y1 of ["A", "B"]) for (const y2 of ["C", "D"]) { const q = (y1 === "A" ? p : 1 - p) / 2; for (const k of [y1, y2]) { const w = y1 === "A" ? (k === "A" ? p : 1 - p) : 1 / 2; if (k === "A") r.A += q * w; if (y1 === "A" && k !== "A") r.Af += q * w; if (k === "C") r.C += q * w; } } return r; };
const deste = (s) => [...say(s.a).map((x) => ["k", x]), ...say(s.b).map((x) => ["m", x])];
const mac = (s) => { const l = []; for (const x of say(s.n)) for (const y of say(s.n)) l.push([x <= s.a, y <= s.b]); return l; };
const kare = (s, g) => { let t = 0, m = 0; for (let i = 0; i < 4 * s.T; i++) for (let j = 0; j < 4 * s.Z; j++) { m++; if (g((i + 0.5) / 4, (j + 0.5) / 4)) t++; } return h8(t / m); };
const dA = (r) => 3 * r * r;
S["yazili-mat-11-olasilik-oyun"] = { parts: {
  0: (s) => (s.kurgu === 1 ? h8(dA(5 * s.a) / (10 * s.b) ** 2) : s.kurgu === 2 ? h8(oy4(s).A) : s.kurgu === 3 ? h8(deste(s).filter((k) => k[0] === "k").length / deste(s).length) : s.kurgu === 4 ? h8(mac(s).filter((m) => m[0] && m[1]).length / s.n ** 2) : kare(s, (x) => x <= s.w)),
  1: (s) => { if (s.kurgu === 1) return h8(((10 * s.b) ** 2 - dA(5 * s.b)) / (10 * s.b) ** 2); if (s.kurgu === 2) return h8(oy4(s).Af); if (s.kurgu === 3) { const d = deste(s).filter((k) => k[1] > s.k); return h8(d.filter((k) => k[0] === "k").length / d.length); } if (s.kurgu === 4) return h8(mac(s).filter((m) => m[0] !== m[1]).length / s.n ** 2); return kare(s, (x, y) => x <= s.w && y <= s.w); },
  2: (s) => { if (s.kurgu === 1) return h8(dA(5 * s.a) / dA(5 * s.b)); if (s.kurgu === 2) return h8(oy4(s).C); if (s.kurgu === 3) { const c = ciftler(deste(s)); return h8(c.filter(([p, q]) => p[1] === q[1]).length / c.length); } if (s.kurgu === 4) { const m = mac(s).filter((m) => m[0] !== m[1]); return h8(m.filter((x) => x[0]).length / m.length); } return kare(s, (x, y) => x <= s.w || y <= s.w); },
} };
module.exports = S;
