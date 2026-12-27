// Matematik 9 · küme denklemi, cebirsel gösterim ve örüntü ispatı (questions/matematik-9-kume-cebir-orta.js) için bağımsız
// çözümler: bilinmeyen deneyerek bulunur, örüntüler tek tek sayılır, takvim/sayı işlemleri benzetilir.
"use strict";
const S = {};
const ara = (f, lo, hi) => { for (let v = lo; v <= hi; v++) if (f(v)) return v; return NaN; };
const seri = (a, n, d) => Array.from({ length: n }, (_, i) => a + i * d);
const topla = (l) => l.reduce((a, b) => a + b, 0);

S["mat-9-kume-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const x = ara((x) => x + s.p + (x - s.q) + 2 * x === s.N, 1, 500); return x + s.p + (x - s.q); }
  if (k === 2) {
    for (let x = -60; x <= 80; x++) for (let y = 1; y <= 40; y++) { const A = [x + y, s.p], B = [s.q, x - y]; if (A.every((a) => B.includes(a)) && B.every((b) => A.includes(b))) return x * y; }
    return NaN;
  }
  if (k === 3) return ara((x) => seri(s.a, 2 * x - s.a + 1, 1).filter((t) => t > x + s.p && t <= s.b).length === s.m && 2 * x <= s.b, 1, 300);
  if (k === 4) { const x = ara((x) => x + s.p + 2 * x + x + s.q + s.r + s.s + s.t + s.u === s.N, 1, 300); return x + s.q + s.s + s.t + s.u; }
  const x = ara((x) => x + s.p + s.q + s.r === 2 * x + s.s + s.t, 1, 300); return x + s.p + s.q + s.r;
};

S["mat-9-cebir-gosterim"] = (s) => {
  const k = s.kurgu || 1;
  const karo = (n) => { let c = 0; for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) if (!(i === n && j === n)) c++; return c; };
  if (k === 1) return ara((n) => karo(n) === s.N, 1, 200);
  if (k === 2) return ara((a) => a * a - (s.S - a) * (s.S - a) === s.D && a > s.S - a, 1, 500);
  if (k === 3) { const h = ara((h) => h * s.a + h * s.b + h * s.c === s.Tp, 1, 200); return h * s.b; }
  if (k === 4) {
    const at = (r, c) => r * s.c + c + 1, n = s.k - 1, farklar = new Set();
    for (let r = 0; r + n < 6; r++) for (let c = 0; c + n < s.c; c++) farklar.add(at(r, c + n) * at(r + n, c) - at(r, c) * at(r + n, c + n));
    return farklar.size === 1 ? [...farklar][0] : NaN;
  }
  const x = ara((x) => 2 * (x * s.h) + 2 * ((x + s.dd) * s.h) === s.S, 1, 200); return x + s.dd;
};

// artı biçimi: takvim ızgarasından komşular okunur
const arti = (c) => c + (c - 7) + (c + 7) + (c - 1) + (c + 1);
const masa = (s, n) => { let c = 2; for (let i = 0; i < n; i++) c += 2 * s.s; return c; };
const oyun = (s, x, cikar) => (x * s.m + s.m * s.p) / s.m - cikar;
S["yazili-mat-9-oruntu-ispat"] = { parts: {
  0: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) return arti(s.c0);
    if (k === 2) return masa(s, s.n0);
    if (k === 3) { let c = 0; for (let i = 0; i < s.k0; i++) for (let j = 0; j < s.k0; j++) if (Math.max(i, j) === s.k0 - 1) c++; return c; }
    if (k === 4) return s.x0 * s.m + s.m * s.p;
    return topla(seri(s.t0, 3, 2));
  },
  1: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) return ara((c) => arti(c) === 5 * s.c1, 8, 40);
    if (k === 2) return ara((n) => masa(s, n) === 2 * s.s * s.n1 + 2, 1, 200);
    if (k === 3) return topla(seri(1, s.k1, 2));
    if (k === 4) return oyun(s, s.x0, s.x0);
    return ara((t) => topla(seri(t, 3, 2)) === 3 * s.t1 + 6, 1, 200) + 4;
  },
  2: (s) => {
    const k = s.kurgu || 1;
    if (k === 1) return ara((c) => arti(c) === 5 * s.c2, 8, 40) + 7;
    if (k === 2) return s.n0 * masa(s, 1) - masa(s, s.n0);
    if (k === 3) return ara((n) => topla(seri(1, n, 2)) === s.k2 * s.k2, 1, 200);
    if (k === 4) return oyun(s, s.x0, s.x0 - s.dd);
    return topla(seri(s.t2, 5, 2));
  },
} };
module.exports = S;
