// Matematik · 9. sınıf zor mutlak değer (questions/matematik-9-mutlak-zor.js) için bağımsız çözümler: fonksiyonu
// ince adımlarla (0,001) tarayarak en küçük/en büyük değeri bulur; tam sayıları tek tek deneyerek eşitsizlikleri
// sayar; denklemlerin köklerini işaret değişimi ve sıfır değerlerinden bulup toplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const tara = (g, a, b) => { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= (b - a) * 1000; i++) { const y = g(a + i / 1000); if (y < lo) lo = y; if (y > hi) hi = y; } return [lo, hi]; };
const say = (kos, a = -300, b = 300) => { let c = 0; for (let x = a; x <= b; x++) if (kos(x)) c++; return c; };
const kokler = (g, a = -100, b = 100) => { const K = []; const n = (b - a) * 200; let px = a, py = g(a); if (Math.abs(py) < 1e-9) K.push(px); for (let i = 1; i <= n; i++) { const x = a + i / 200, y = g(x); if (Math.abs(y) < 1e-9) K.push(x); else if (py * y < 0 && Math.abs(py) > 1e-9) { let l = px, h = x; for (let k = 0; k < 60; k++) { const m = (l + h) / 2; if (g(l) * g(m) <= 0) h = m; else l = m; } K.push((l + h) / 2); } px = x; py = y; } const T = []; K.forEach((k) => { if (!T.some((t) => Math.abs(t - k) < 1e-6)) T.push(k); }); return T; };
const A = Math.abs;
S["mat-9-mutlak-uzaklik-toplam"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(tara((x) => A(x - s.a) + A(x - s.b) + A(x - s.c), -50, 50)[0]);
  if (k === 2) return r(Math.max(...kokler((x) => A(x - s.a) + A(x - s.b) - s.d)));
  if (k === 3) { const mn = tara((x) => A(x - s.a) + A(x - s.b), -50, 50)[0]; return say((x) => Math.abs(A(x - s.a) + A(x - s.b) - mn) < 1e-9); }
  if (k === 4) return r(tara((x) => A(x - s.a) + A(x - s.b) + A(x - s.c) + A(x - s.d), -50, 50)[0]);
  return r(tara((x) => A(x - s.a) - A(x - s.b) + s.k, -50, 50)[1]);
};
S["mat-9-mutlak-cift-esitsizlik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return say((x) => s.m <= A(x - s.a) && A(x - s.a) <= s.M);
  if (k === 2) return say((x) => A(2 * x - s.a) < s.b);
  if (k === 3) return say((x) => A(x) <= s.n && A(x - s.a) >= s.m);
  if (k === 4) { let n = 0; for (let i = -40000; i <= 40000; i++) { const x = i / 1000; if (A(x - s.a) <= s.r1 && A(x - s.b) <= s.r2) n++; } return r((n - 1) / 1000); }
  return say((x) => A(x - s.a) + A(x + s.a) <= s.c);
};
S["mat-9-mutlak-grafik-kesisim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(kokler((x) => A(A(x - s.a) - s.b) - s.c).reduce((p, q) => p + q, 0));
  if (k === 2) return r(kokler((x) => A(x - s.a) - A(2 * x - s.b)).reduce((p, q) => p + q, 0));
  if (k === 3) return r(kokler((x) => A(x - s.a) - (x + s.bb)).reduce((p, q) => p + q, 0));
  if (k === 4) { for (let i = -10000; i <= 100000; i++) { const x = i / 1000; if (A(x - s.a) <= x + 1e-12) return r(x); } return NaN; }
  return say((x) => A(x - s.a) + A(x - s.b) < s.c);
};
module.exports = S;
