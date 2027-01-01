// Matematik · questions/matematik-12-dizi-plan.js için bağımsız çözümler: terimler formül kullanmadan tek tek üretilir,
// toplamlar döngüyle biriktirilir; ortak terimler ve köşegen tablosu doğrudan sayılarak, salyangoz gün gün izlenerek bulunur.
"use strict";
const S = {};
const terimler = (ilk, adim, n) => { const t = [ilk]; while (t.length < n) t.push(adim(t[t.length - 1], t.length + 1)); return t; };
const top = (l) => l.reduce((a, b) => a + b, 0);
const topla = (p, q, g) => { let t = 0; for (let k = p; k <= q; k++) t += g(k); return t; };

S["mat-12-dizi-plan-kolay"] = (s) => {
  if (s.kurgu === 1) { const L = (s.k - 1) * s.g, aralik = L / (s.k - 1); return terimler(0, (x) => x + aralik, s.n)[s.n - 1]; }
  if (s.kurgu === 2) { let m = s.q * 2 ** s.n; for (let i = 0; i < s.n; i++) m /= 2; return m; }
  if (s.kurgu === 3) { let sali = 0; for (let gun = 1; gun <= 31; gun++) if ((gun - s.p) % 7 === 0 && gun >= s.p) { sali++; if (sali === s.k) return gun; } return NaN; }
  if (s.kurgu === 4) return 2 * terimler(s.r1, (x) => x + s.d, s.n)[s.n - 1];
  let x = 0; for (let k = 1; k <= s.n; k++) x += k % 2 ? k : -k; return x;
};
S["mat-12-dizi-plan-zor"] = (s) => {
  if (s.kurgu === 1) { const p3 = s.a1 + 2 * s.d, p8 = s.a1 + 7 * s.d, d = (p8 - p3) / 5, a1 = p3 - 2 * d; return top(terimler(a1, (x) => x + d, s.n)); }
  if (s.kurgu === 2) { const H = (s.n - 2) * (s.a - s.b) + s.a + s.j; let h = 0; for (let gun = 1; gun < 1000; gun++) { h += s.a; if (h >= H) return gun; h -= s.b; } return NaN; }
  if (s.kurgu === 3) { const d = [3, 5, 7][s.i - 1], c = [2, 2, 1][s.i - 1]; let say = 0; for (let p = 1; p < s.N; p *= 2) if (p >= c && (p - c) % d === 0) say++; return say; }
  if (s.kurgu === 4) { const X = s.a * 2 ** (s.n - 1); let t = 0, k = s.a; while (k <= X) { t += k; k *= 2; } return t; }
  // 5: tabloyu köşegen köşegen doldur
  let say = 0; for (let t = 1; t < 40; t++) for (let i = 1; i <= t; i++) { say++; const j = t - i + 1; if (i === s.i && j === s.j) return say; }
  return NaN;
};
S["yazili-mat-12-dizi-plan"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return terimler(s.a, (x) => x - s.d, s.n)[s.n - 1];
    if (s.kurgu === 2) return 64 * s.k / 2 + 4 * s.m;
    if (s.kurgu === 3) return terimler(s.e, (x) => x * 1.5, 4)[3];
    if (s.kurgu === 4) return terimler(1, (x) => x + 2, s.k)[s.k - 1];
    return s.v1 + 0.5 * (s.m - 1);
  },
  1: (s) => {
    if (s.kurgu === 1) return top(terimler(s.a, (x) => x - s.d, s.n));
    if (s.kurgu === 2) return terimler(64 * s.k, (x) => x / 2 + 4 * s.m, 3)[2];
    if (s.kurgu === 3) { let e = 1, al = 1; for (let i = 0; i < 3; i++) { e *= 1.5; al = e * e; } return al; }
    if (s.kurgu === 4) return top(terimler(1, (x) => x + 2, s.n));
    let v = s.v1, dk = 1; while (v < s.H - 1e-9) { v += 0.5; dk++; } return dk;
  },
  2: (s) => {
    if (s.kurgu === 1) return top(terimler(s.a, (x) => x - s.d, s.n)) / s.n;
    if (s.kurgu === 2) return terimler(64 * s.k, (x) => x / 2 + 4 * s.m, 4)[3];
    if (s.kurgu === 3) { const X = Math.floor(s.e * 1.5 ** (s.g - 1)) + 1; let e = s.e, kez = 0; while (e <= X) { e *= 1.5; kez++; } return kez; }
    if (s.kurgu === 4) { let ev = 0; for (let no = 1; no <= s.N; no += 2) ev++; return ev; }
    return top(terimler(s.v1, (x) => x + 0.5, s.m)) / 60;
  },
} };
S["yazili-mat-12-dizi-sigma"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return s.a * s.n + s.b;
    if (s.kurgu === 2) return s.c * 2 ** s.n;
    if (s.kurgu === 3) return topla(1, 2 * s.t + 1, (k) => (k % 2 ? k : -k));
    if (s.kurgu === 4) return 6 * 6 - 5 * 5;
    return topla(s.p, s.q, () => 1);
  },
  1: (s) => {
    if (s.kurgu === 1) return (s.a * 2 + s.b) - (s.a + s.b);
    if (s.kurgu === 2) return topla(1, s.n, (k) => s.c * 2 ** k);
    if (s.kurgu === 3) return topla(1, s.n2, (k) => (k % 2 ? 0 : 1));
    if (s.kurgu === 4) return topla(1, s.n, (k) => (k + 1) ** 2 - k * k);
    return topla(s.p, s.q, (k) => k);
  },
  2: (s) => {
    if (s.kurgu === 1) return topla(1, s.n, (k) => s.a * k + s.b);
    if (s.kurgu === 2) return topla(s.m, s.n, (k) => s.c * 2 ** k);
    if (s.kurgu === 3) { let t = 0; for (let n = 1; n < 1000; n++) { t += n % 2 ? n : -n; if (t > s.T) return n; } return NaN; }
    if (s.kurgu === 4) return topla(s.m, s.n, (k) => 2 * k + 1);
    return topla(s.p, s.q, (k) => k - s.p);
  },
} };
module.exports = S;
