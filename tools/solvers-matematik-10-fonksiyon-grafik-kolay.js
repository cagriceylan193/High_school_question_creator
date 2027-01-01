// Matematik · questions/matematik-10-fonksiyon-grafik-kolay.js için bağımsız çözümler: fonksiyonlar doğrudan kurulur;
// en küçük değer, kökler, tanım kümesinin sınırı ve aranan girdi ince adımlı taramayla, değerler yerine koymayla bulunur.
"use strict";
const S = {};
const tara = (g, a, b, h = 0.001) => { const l = []; for (let x = a; x <= b + 1e-12; x += h) if (g(x)) l.push(Math.round(x * 1000) / 1000); return l; };
const kok = (f, a, b) => { const l = []; let x0 = a, y0 = f(a); for (let i = 1; i <= 40000; i++) { const x = a + ((b - a) * i) / 40000, y = f(x); if (y0 === 0) l.push(x0); else if (y0 * y < 0) { let p = x0, q = x; for (let j = 0; j < 60; j++) { const m = (p + q) / 2; if (f(p) * f(m) <= 0) q = m; else p = m; } l.push((p + q) / 2); } x0 = x; y0 = y; } return l; };
S["mat-10-parabol-okuma-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => (x - s.h) ** 2 + s.k; let m = Infinity; for (let x = -20; x <= 20; x += 0.001) m = Math.min(m, f(x)); return Math.round(m * 1000) / 1000; }
  if (s.kurgu === 2) { const f = (x) => (x - s.r) * (x - s.s); return kok(f, -20, 20.0001).reduce((t, x) => t + x, 0); }
  if (s.kurgu === 3) return s.a * 0 * 0 + s.b * 0 + s.c;
  if (s.kurgu === 4) { const f = (x) => (s.v / (s.t * s.t)) * (x - s.h) ** 2, l = kok((x) => f(x) - s.v, -30, 30.0001).filter((x) => Math.abs(x - (s.h - s.t)) > 1e-6); return l[0]; }
  const f = (x) => -((x - s.h) ** 2) + s.k; let en = -Infinity, xe = 0; for (let x = -20; x <= 20; x += 0.001) if (f(x) > en) { en = f(x); xe = x; } return Math.round(xe * 100) / 100;
};
S["mat-10-karekok-rasyonel-kolay"] = (s) => {
  if (s.kurgu === 1) { const x = s.a + s.m * s.m; return Math.sqrt(x - s.a) + s.b; }
  if (s.kurgu === 2) { for (let x = -50; x <= 50; x += 0.5) if (s.c * x - s.c * s.a >= 0) return x; return NaN; }
  if (s.kurgu === 3) { for (let x = -50; x <= 50; x += 0.5) if (x - s.c === 0) return x; return NaN; }
  if (s.kurgu === 4) return s.k / s.n;
  const l = tara((x) => Math.abs(s.a + s.b / x - (s.a + s.q)) < 1e-9, 0.5, 50, 0.5); return l[0];
};
S["mat-10-grafik-donusum-kolay"] = (s) => {
  const f0 = (x) => s.b + 0.3 * (x - s.a) ** 2; // grafiği A'dan geçen herhangi bir fonksiyon
  if (s.kurgu === 1) { const g = (x) => f0(x) + s.k; return g(s.a); }
  if (s.kurgu === 2) { const f = (x) => (x - s.h) ** 2 + s.k, g = (x) => f(x - s.c); let en = Infinity, xe = 0; for (let x = -30; x <= 30; x += 0.001) if (g(x) < en) { en = g(x); xe = x; } return Math.round(xe * 100) / 100; }
  if (s.kurgu === 3) { const f = (x) => -s.b + (x - s.a) ** 2, g = (x) => -f(x); return g(s.a); }
  if (s.kurgu === 4) { const f = (x) => s.m - 0.6 * x, g = (x) => f(x) - s.k; return g(0); }
  const f = (x) => s.b + (x - s.a), g = (x) => s.c * f(x); return g(s.a);
};
S["mat-10-fonksiyon-model-kolay"] = (s) => {
  if (s.kurgu === 1) { const oteki = (s.P - 2 * s.x) / 2; return s.x * oteki; }
  if (s.kurgu === 2) return (s.v * s.v) / 100;
  if (s.kurgu === 3) { const h = 5 * s.t * s.t; for (let t = 0; t <= 20; t += 0.001) if (Math.abs(5 * t * t - h) < 1e-6) return Math.round(t * 1000) / 1000; return Math.sqrt(h / 5); }
  if (s.kurgu === 4) { let top = s.F; for (let i = 0; i < s.n; i++) top += s.c; return top / s.n; }
  return s.L / s.n;
};
module.exports = S;
