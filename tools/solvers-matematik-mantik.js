// Matematik · Algoritma ve mantık, çeyrekler, deneysel olasılık (questions/matematik-mantik.js) için bağımsız çözümler:
// önermeleri JavaScript'in mantık işleçleriyle değerlendirerek, algoritmaları adım adım çalıştırarak, veriyi sıralayarak.
"use strict";
const S = {};
const ise = (a, b) => !a || b;
const kesir = (v) => { for (let q = 1; q <= 5000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-12) return p / q; } return v; };
const say = (liste) => liste.filter(Boolean).length;
const sirali = (s, n) => Array.from({ length: n }, (_, i) => s["v" + (i + 1)]).sort((a, b) => a - b);
S["mat-tyt-mantik-baglac"] = (s) => {
  const k = s.kurgu || 1;
  const p = s.p === 1, q = s.q === 1, r = s.r === 1;
  if (k === 1) return say([p && q, p || r, !q && r, ise(p, q), ise(r, p)]);
  if (k === 2) return say([p && q, !p || r, ise(p, r), !r && q, p || q]);
  if (k === 3) return say([p === q, q === r, p === !r, ise(p && q, r), ise(r, p && q)]);
  if (k === 4) {
    const f = [(a, b, c) => (a || b) && c, (a, b, c) => ise(a, b && c), (a, b, c) => (a && b) || c, (a, b, c) => a === (b || c)][s.t - 1];
    let c = 0; for (const a of [true, false]) for (const b of [true, false]) for (const d of [true, false]) if (f(a, b, d)) c++; return c;
  }
  let c = 0; for (let x = 1; x <= s.n; x++) if (x % s.a === 0 || x % s.b === 0) c++; return c;
};
S["mat-tyt-algoritma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let v = s.a; for (;;) { v *= 2; if (v > s.c) return v; } }
  if (k === 2) { let t = 0, i = 1; while (i <= s.n) { t += i; i++; } return t; }
  if (k === 3) { let n = s.N, t = 0; do { t += n % 10; n = Math.floor(n / 10); } while (n > 0); return t; }
  if (k === 4) { let a = s.A, b = s.B; while (a !== b) { if (a > b) a -= b; else b -= a; } return a; }
  let v = s.n, c = 0; while (v >= 0) { v -= s.k; c++; } return c;
};
S["mat-tyt-ceyrekler"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) return s.M - s.m;
  if (k === 5) { const d = [...new Array(s.n).fill(s.o), s.y]; return d.reduce((a, b) => a + b, 0) / d.length - s.o; }
  const v = sirali(s, 7), alt = v.slice(0, 3), ust = v.slice(4);
  if (k === 2) return alt[1];
  if (k === 3) return ust[1];
  return ust[1] - alt[1];
};
S["mat-tyt-deneysel-olasilik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1 || k === 2) { const sonuc = [...new Array(s.k).fill(1), ...new Array(s.N - s.k).fill(0)]; return kesir(say(sonuc) / sonuc.length); }
  if (k === 3) return kesir(s.r / (s.r + s.y + s.g));
  if (k === 4) return Math.round((s.k / s.N) * s.M);
  return kesir((s.a + s.b) / (s.a + s.b + s.c));
};
module.exports = S;
