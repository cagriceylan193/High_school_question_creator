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
S["mat-10-fonksiyon-tablo-kolay"] = (s) => {
  if (s.kurgu === 1) { const c = s.c, f = (x) => x * x + c; return f(s.x); }
  if (s.kurgu === 2) return tara((x) => Math.abs(Math.sqrt(Math.max(0, x - s.a)) - s.k) < 1e-9 && x >= s.a, 0, 200, 1)[0];
  if (s.kurgu === 3) return s.k / s.x;
  if (s.kurgu === 4) { const v = [0, 1, 2, 3].map((x) => s.a * x * x + s.b * x + s.c), d1 = [v[1] - v[0], v[2] - v[1], v[3] - v[2]], d2 = d1[2] - d1[1]; return v[3] + d1[2] + d2; }
  return tara((x) => Math.abs(s.a * x + s.b - (s.a * s.t + s.b)) < 1e-9, -50, 50, 1)[0];
};
S["mat-10-fonksiyon-karma-zor"] = (s) => {
  if (s.kurgu === 1) { const l = kok((x) => x * x - ((s.p + s.q) * x - s.p * s.q), -20, 20.0001); return Math.max(...l) - Math.min(...l); }
  if (s.kurgu === 2) { const t = s.c + s.d, q = s.a + s.e, b = q * s.d - s.a * t, f = (x) => (s.a * x + b) / (x - s.c); return tara((x) => Math.abs(x - s.c) > 1e-9 && Math.abs(f(x) - q) < 1e-9, -50, 50, 1)[0]; }
  if (s.kurgu === 3) { const a = s.t * s.t - s.t - s.b, l = kok((x) => Math.sqrt(x + a) - (x - s.b), -a, 100); return l[0]; }
  if (s.kurgu === 4) { const L = 4 * s.k; let en = 0; for (let x = 0; x <= L / 2; x += 0.001) en = Math.max(en, x * (L - 2 * x)); return Math.round(en * 1000) / 1000; }
  const f = (x) => -(x - s.r) * (x - s.r - s.d); let en = -Infinity; for (let x = -20; x <= 20; x += 0.001) en = Math.max(en, f(x)); return Math.round(en * 1000) / 1000;
};
S["mat-10-fonksiyon-parametre-zor"] = (s) => {
  if (s.kurgu === 1) { const c = s.m * s.m - s.m; return tara((m) => Math.abs(4 * m * m - 4 * (m + c)) < 1e-9, 1, 50, 1)[0]; }
  if (s.kurgu === 2) return tara((q) => { let en = Infinity; for (let x = -10; x <= 20; x += 0.01) en = Math.min(en, x * x - 2 * s.p * x + q); return Math.abs(en - s.k) < 1e-6; }, 0, 60, 1)[0];
  if (s.kurgu === 3) { const f = (x) => (x - s.a) ** 2 + s.b; return tara((x) => x >= s.a && Math.abs(f(x) - (s.b + s.t * s.t)) < 1e-9, -20, 40, 1)[0]; }
  if (s.kurgu === 4) { const p = s.c + s.d; return tara((m) => Math.abs((s.a * p + m) / (p - s.c) - s.q) < 1e-9, -100, 200, 1)[0]; }
  const p = s.p, r = s.p + 2, q = s.q, t = s.q + s.e; return tara((a) => { const b = q * q - a * p; return Math.abs(Math.sqrt(Math.max(0, a * r + b)) - t) < 1e-9; }, 1, 100, 1)[0];
};
S["mat-10-fonksiyon-cikarim-zor"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => (x + s.a) / s.b, ters = (y) => tara((x) => Math.abs(f(x) - y) < 1e-9, -500, 500, 1)[0]; return ters(ters(s.k)); }
  if (s.kurgu === 2) { let n = 0; for (let x = -50; x <= 50; x++) { const pay = x - s.a, payda = x - (s.a + s.d); if (payda !== 0 && pay / payda <= 0) n++; } return n; }
  if (s.kurgu === 3) { const a = (s.a * s.p * s.p) / (s.p * s.p); return a * s.r * s.r; }
  if (s.kurgu === 4) { const f = (x) => Math.sqrt(x - s.a) + s.b; let en = -Infinity, ek = Infinity; for (let x = s.a; x <= s.a + s.t * s.t + 1e-9; x += 0.01) { en = Math.max(en, f(x)); ek = Math.min(ek, f(x)); } return Math.round((en - ek) * 1000) / 1000; }
  let en = 0; for (let x = 0; x <= 4 * s.m; x += 0.001) en = Math.max(en, x * (2 * s.k * s.m - s.k * x)); return Math.round(en * 1000) / 1000;
};
module.exports = S;
