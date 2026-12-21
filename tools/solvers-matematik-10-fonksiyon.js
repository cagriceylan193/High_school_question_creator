// Matematik · 10. sınıf fonksiyon kalıpları (questions/matematik-10-fonksiyon.js) için bağımsız çözümler:
// fonksiyonlar doğrudan hesaplanır, tanım kümeleri ve çözümler tam sayılar / ince adımlar taranarak bulunur,
// parabolde kökler ve katsayılar noktalardan yeniden kurulur.
"use strict";
const S = {};
const tara = (f, a, b, h = 1) => { for (let x = a; x <= b + 1e-9; x += h) if (f(Math.round(x * 1000) / 1000)) return Math.round(x * 1000) / 1000; return NaN; };
S["mat-10-karekok-fonksiyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return tara((x) => s.a * x + s.b >= 0, -100, 100, 0.001);
  if (k === 2) return Math.sqrt(s.a * s.k + s.b) + s.c;
  if (k === 3) { const x0 = -s.b / s.a; let m = Math.sqrt(Math.max(0, s.a * x0 + s.b)) + s.c; for (let x = x0; x <= x0 + 100; x += 0.01) m = Math.min(m, Math.sqrt(Math.max(0, s.a * x + s.b)) + s.c); return Math.round(m * 1e6) / 1e6; }
  if (k === 4) return tara((x) => s.a * x + s.b >= 0 && Math.abs(Math.sqrt(s.a * x + s.b) + s.c - s.m) < 1e-9, -100, 200, 0.25);
  let n = 0; for (let x = -100; x <= 100; x++) if (s.p - x >= 0 && x - s.q >= 0) n++; return n;
};
S["mat-10-rasyonel-fonksiyon"] = (s) => {
  const k = s.kurgu || 1, f = (x) => (s.a * x + s.b) / (x - s.c);
  if (k === 1) return tara((x) => x - s.c === 0, -50, 50);
  if (k === 2) return f(s.k);
  if (k === 3) return tara((x) => x !== s.c && Math.abs(f(x) - s.m) < 1e-9, -300, 300);
  if (k === 4) return Math.round(f(1e9) * 1e4) / 1e4;
  return tara((x) => x !== s.c && Math.abs(f(x) - s.m) < 1e-9, -300, 300);
};
S["mat-10-parabol-grafik"] = (s) => {
  const k = s.kurgu || 1, f = (x) => s.a * (x - s.h) ** 2 + s.k;
  if (k === 1) { for (let x = -50; x <= 50; x++) if (x !== s.r && f(x) === 0) return x; return NaN; }
  if (k === 2) { const r2 = 2 * s.h - s.r, c = f(0); return c / (r2 * s.r); }
  if (k === 3) return (f(0) - s.k) / (s.h * s.h);
  if (k === 4) { let n = 0; for (let x = -50; x <= 50; x++) if (s.a > 0 ? f(x) < 0 : f(x) > 0) n++; return n; }
  let n = 0; const g = (x) => f(x) - s.m; for (let x = -60; x < 60; x += 0.01) { const a = g(x), b = g(x + 0.01); if (a === 0 || a * b < 0) n++; } return n === 0 && Math.abs(s.k - s.m) < 1e-9 ? 1 : n;
};
module.exports = S;
