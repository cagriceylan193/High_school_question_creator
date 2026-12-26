// Matematik · 9. sınıf üslü/köklü kalıpları (questions/matematik-9-us-kok-yargi.js) için bağımsız çözümler:
// kuvvetler büyük tam sayılarla, kökler ikiye bölme yöntemiyle, uzunluklar koordinatlarla ölçülür.
"use strict";
const S = {};
const kok = (a) => { let lo = 0, hi = Math.max(1, a); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (m * m < a) lo = m; else hi = m; } return lo; };
const kat = (x, n) => { let p = 1n; for (let i = 0; i < n; i++) p *= BigInt(x); return p; };
const ara = (f, lo = 0, hi = 5000) => { for (let v = lo; v <= hi; v++) if (f(v)) return v; return NaN; };
// büyük sayıları sıralamak için iki tabanlı logaritma (basamak sayısından)
const lg = (B) => { const t = B.toString(2); return t.length - 1 + Math.log2(Number("0b" + t.slice(0, 50)) / 2 ** (Math.min(50, t.length) - 1)); };

S["mat-9-us-kok-siralama"] = { order: (s) => {
  const k = s.kurgu || 1;
  if (k === 2) return { K: lg(kat(2, s.a * s.n)), L: lg(kat(3, s.b * s.n)), M: lg(kat(5, s.c * s.n)) };
  if (k === 3) return { K: Number(kat(4, s.x)), L: Number(kat(8, s.y)), M: Number(kat(16, s.z)) };
  if (k === 4) { const nm = (v) => Math.round(v * 1000) / 1000; return { K: nm((s.a / 10 ** s.k) * 1e6), L: nm((s.b / 10 ** s.l) * 1e3), M: s.c }; }
  if (k === 5) return { K: kok(s.a) + kok(s.b), L: Math.hypot(kok(s.a), kok(s.b)), M: s.n };
  return { K: kok(s.p * s.p * s.r), L: kok(s.q * s.q * s.t), M: s.m };
} };

S["mat-9-koklu-geometri"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 2) {
    const a = s.s, P = [[a / 2, 0], [a, a / 2], [a / 2, a], [0, a / 2]];
    const ic = P.reduce((t, p, i) => t + Math.hypot(p[0] - P[(i + 1) % 4][0], p[1] - P[(i + 1) % 4][1]), 0);
    return 4 * a + Math.round(ic / Math.SQRT2);
  }
  if (k === 3) {
    const taban = kok(s.b * s.b * s.m), h = (2 * s.A) / taban;
    for (let r = 2; r < 40; r++) { const a = h / kok(r); if (Math.abs(a - Math.round(a)) < 1e-6) return Math.round(a) + r; }
    return NaN;
  }
  if (k === 4) { const e = ara((v) => Math.abs(Math.hypot(Math.hypot(v / 1000, v / 1000), v / 1000) - 3 * s.e) < 1e-3, 0, 100000) / 1000; return Math.round(6 * e * e); }
  if (k === 5) {
    const kenar = ara((v) => Math.abs(Math.hypot(v / 2, kok(3 * s.a * s.a)) - v) < 1e-6, 1);
    return Math.round((kenar * kok(3 * s.a * s.a)) / 2 / kok(3));
  }
  const w = kok(16 * s.k * s.k * s.m), h = kok(9 * s.k * s.k * s.m), T = 2 * (w + h) + Math.hypot(w, h);
  return Math.round(T / kok(s.m)) + s.m;
};

// --- açık uçlu ---
const kt = (s) => { const kt = (n) => { let c = 1; for (let i = 0; i < n; i++) c += c; return c; }; return [() => kt(s.n), () => { let a = s.S; for (let i = 0; i < s.n; i++) a /= 2; return a; }, () => { let d = s.t; for (let i = 0; i < s.n + 2; i++) d *= 2; return d; }]; };
const il = (s) => { const kalan = (m, n) => { for (let i = 0; i < n; i++) m /= 2; return m; }; return [() => kalan(s.D, s.a), () => { let t = 0, m = s.D; while (m > s.d0 + 1e-9) { m /= 2; t += s.T0; } return t; }, () => kalan(kalan(s.D, s.a) + s.D, 1)]; };
const bk = (s) => { const u = (B) => { let n = 0; while (B > 1n) { B /= 2n; n++; } return n; }; const K = (t) => kat(2, s.a) * kat(2, t), L = (t) => kat(2, s.b) * kat(4, t); return [() => u(K(s.t)), () => u(L(s.t)), () => ara((t) => K(t) === L(t))]; };
const bl = (s) => { const mb = Number(kat(2, s.c) * 1024n); const u = (x) => ara((n) => 2 ** n === x, 0, 60); return [() => u(mb), () => u(Math.floor(mb / 2 ** s.p)), () => { let kalan = mb - s.n * 2 ** s.v, c = 0; while (kalan >= 2 ** s.p) { kalan -= 2 ** s.p; c++; } return c; }]; };
const gz = (s) => [() => ara((t) => t * 3e5 >= s.a * 1e8, 0, 100000), () => Math.round((s.b * 1e9) / (s.a * 1e8)), () => ara((t) => t * s.w * 1e4 >= s.a * 1e8, 0, 1000000)];
S["yazili-mat-9-us-buyume"] = { parts: Object.fromEntries([0, 1, 2].map((k) => [k, (s) => [kt, il, bk, bl, gz][(s.kurgu || 1) - 1](s)[k]()])) };
module.exports = S;
