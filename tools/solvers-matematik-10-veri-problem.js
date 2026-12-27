// Matematik · questions/matematik-10-veri-problem.js için bağımsız çözümler: kişiler/karolar tek tek sayılır,
// dakikalar ve sayılar tek tek denenir, denklemler aday değerler taranarak çözülür.
"use strict";
const S = {};
const say = (lo, hi, fn) => { let c = 0; for (let i = lo; i <= hi; i++) if (fn(i)) c++; return c; };
const ilk = (lo, hi, fn) => { for (let i = lo; i <= hi; i++) if (fn(i)) return i; return NaN; };
const bolen = (n) => say(1, n, (d) => n % d === 0);
const eq = (a, b) => Math.abs(a - b) < 1e-7;

S["mat-10-veri-iliski-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say(1, s.A, (i) => i * 100 <= s.p * s.A);
  if (k === 2) { const kisi = []; for (let i = 0; i < s.n * s.k; i++) kisi.push(i < s.a * s.k); return (100 * kisi.filter(Boolean).length) / kisi.length; }
  if (k === 3) { const liste = [...Array(s.a).fill(1), ...Array(s.b).fill(0), ...Array(s.c).fill(1), ...Array(s.N - s.a - s.b - s.c).fill(0)]; return (100 * liste.filter(Boolean).length) / liste.length; }
  if (k === 4) { const koro = [...Array(s.a).fill(9), ...Array(s.t - s.a).fill(10)]; return (100 * koro.filter((g) => g === 9).length) / koro.length; }
  const kisi = [...Array(s.a).fill(1), ...Array(s.r - s.a).fill(0)]; return (100 * kisi.filter(Boolean).length) / kisi.length;
};

S["mat-10-problem-sayi-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    let kenar = 0; for (let t = 1; t <= Math.min(s.a, s.b); t++) if (s.a % t === 0 && s.b % t === 0) kenar = t;
    const W = s.a / kenar, H = s.b / kenar; let c = 0;
    for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) if (i === 0 || j === 0 || i === W - 1 || j === H - 1) c++;
    return c;
  }
  if (k === 2) return say(1, s.H * 60, (t) => t % s.a === 0 && t % s.b === 0 && t % s.c !== 0);
  if (k === 3) {
    const uyar = (n) => n % s.a === s.r && n % s.b === s.r && n % s.c === s.r;
    const lo = s.M * (s.j - 1) + s.r + 1, hi = s.M * s.j + s.r;
    if (say(lo, hi, uyar) !== 1) return NaN;
    return ilk(lo, hi, uyar) % s.d;
  }
  if (k === 4) return say(1, s.N, (n) => bolen(n) === 3);
  return ilk(100, 999, (n) => n % s.a === s.a - s.k && n % s.b === s.b - s.k && n % s.c === s.c - s.k);
};

S["mat-10-problem-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ilk(1, 300, (v) => eq(s.D / v - s.D / (v + s.h), s.t));
  if (k === 2) {
    for (let x = 1; x <= 600; x++) { const y = 2 * s.Y - x; if (y > x && eq(1 / x + 1 / y, 1 / s.B)) return x; }
    return NaN;
  }
  if (k === 3) return ilk(1, 400, (n) => eq(s.C / n - s.C / (n + s.k), s.p));
  if (k === 4) return ilk(1, Math.min(s.a, s.b) - 1, (w) => (s.a - w) * (s.b - w) === s.R);
  for (let i = 1; i < s.v * 100; i++) { const c = i / 100; if (eq(s.D / (s.v + c) + s.D / (s.v - c), s.S)) return c; }
  return NaN;
};
module.exports = S;
