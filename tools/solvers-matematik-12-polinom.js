// Matematik · 12. sınıf polinom ve rasyonel kalıpları (questions/matematik-12-polinom.js) için bağımsız çözümler:
// polinom çarpanlardan katsayı dizisine açılıp Horner ile değerlendirilir; eşitsizlikler tam sayılar tek tek
// denenerek sayılır; denklemler ince adımlı tarama ve ikiye bölme ile çözülür.
"use strict";
const S = {};
const ac = (a, kokler) => { let p = [a]; for (const r of kokler) { const q = new Array(p.length + 1).fill(0); for (let i = 0; i < p.length; i++) { q[i] += p[i]; q[i + 1] -= r * p[i]; } p = q; } return p; };
const deg = (p, x) => p.reduce((t, c) => t * x + c, 0);
const say = (f, a, b) => { let n = 0; for (let x = a; x <= b; x++) if (f(x)) n++; return n; };
const kok = (f, a, b) => { const h = 0.001; for (let x = a; x < b; x += h) if (f(x) === 0 || f(x) * f(x + h) < 0) { let lo = x, hi = x + h; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return Math.round(((lo + hi) / 2) * 1e6) / 1e6; } return NaN; };

S["mat-12-polinom-kok"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return deg(ac(s.a, [s.r1, s.r2, s.r3]), 0);
  if (k === 2) return deg(ac(1, [s.r1, s.r2, s.r3]), s.k);
  if (k === 3) { for (let a = -10; a <= 10; a++) if (a && deg(ac(a, [s.r1, s.r2]), 0) === s.a * s.r1 * s.r2) return a; return NaN; }
  if (k === 4) { for (let m = -2000; m <= 2000; m++) if (s.r ** 3 - s.b * s.r * s.r + m === 0) return m; return NaN; }
  const P = ac(1, [s.r1, s.r2, s.r3]); let t = 0; for (let x = -20; x <= 20; x += 0.5) if (Math.abs(deg(P, 2 * x - 1)) < 1e-9) t += x; return t;
};
S["mat-12-polinom-isaret"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const P = ac(1, [s.a, s.b, s.c]); return say((x) => deg(P, x) <= 0, 1, 200); }
  if (k === 2) { const P = ac(1, [s.a, s.b, s.c]); return say((x) => deg(P, x) < 0, 1, 200); }
  if (k === 3) { const P = ac(1, [s.a, s.a, s.b]); return say((x) => deg(P, x) >= 0, -200, s.m); }
  if (k === 4) { const P = ac(1, [0, s.a, -s.b]); return say((x) => deg(P, x) > 0, -200, -1); }
  const P = ac(1, [s.a, s.b, -2]); for (let x = s.a + 1; x < 100; x++) if (deg(P, x) >= 0) return x; return NaN;
};
S["mat-12-rasyonel-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => (x + s.a) / (x - s.b) - s.k; for (let x = -100; x <= 100; x++) if (x !== s.b && Math.abs(f(x)) < 1e-9) return x; return NaN; }
  if (k === 2) return kok((x) => 1 / x + 1 / (x + s.e) - 1 / s.t, 0.01, 200);
  if (k === 3) { let n = 0; for (let x = -50; x <= 50; x += 0.25) if (x !== s.a && Math.abs(x / (x - s.a) - s.a / (x - s.a) - s.c) < 1e-9) n++; return n; }
  if (k === 4) return say((x) => x !== s.b && (x - s.a) / (x - s.b) <= 0, -200, 200);
  const d = 120; return (2 * d) / (d / s.v1 + d / s.v2);
};
S["mat-12-polinom-grafik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let a = -5; a <= 5; a++) if (a && deg(ac(a, [s.r1, s.r2, s.r3]), 0) === s.c) return a; return NaN; }
  if (k === 2) { const P = ac(s.a, [s.r1, s.r2, s.r3]); return say((x) => deg(P, x) > 0, s.r1 + 1, s.r3 - 1); }
  if (k === 3) return deg(ac(s.a, [s.r1, s.r2, s.r3]), 0);
  if (k === 4) return deg(ac(s.a, [s.r1, s.r2]), s.k);
  const P = ac(1, [s.r1, s.r2, s.r3]); let t = 0; for (let x = -20; x <= 20; x++) if (Math.abs(deg(P, x - 2)) < 1e-9) t += x; return t;
};
module.exports = S;
