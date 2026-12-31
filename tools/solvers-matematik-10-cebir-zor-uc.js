// Matematik · 10. sınıf zor cebir (questions/matematik-10-cebir-zor-uc.js) için bağımsız çözümler: kesişimleri aday
// değerleri tarayarak bulur, sistemi sağlayan sayıları kayan noktayla çözer, eşitsizliklerde her tam sayıyı yerine
// koyar, ters fonksiyon değerlerini f ileri yönde hesaplanarak aranır.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const es = (u, w) => Math.abs(u - w) < 1e-9;
const ara = (g, hedef, a, b, adim = 1) => { for (let x = a; x <= b; x += adim) { const y = g(x); if (Number.isFinite(y) && es(y, hedef)) return x; } return NaN; };
S["mat-10-kesisim-sistem-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const b = s.m - s.r1 - s.r2, c = s.n + s.r1 * s.r2, X = []; for (let x = -50; x <= 50; x++) if (es(x * x + b * x + c, s.m * x + s.n)) X.push(x); const x = Math.max(...X); return s.m * x + s.n; }
  if (k === 2) { const D = s.s * s.s - 4 * s.p, x = (s.s + Math.sqrt(D)) / 2, y = s.s - x; return r(x ** 3 + y ** 3); }
  if (k === 3) { const kk = s.u * s.u - s.u; return ara((x) => Math.sqrt(x) - (x - kk), 0, 0, 1000); }
  if (k === 4) { const A = s.x0 ** 2 + s.y0 ** 2, T = s.x0 + s.y0; for (let x = -30; x <= 30; x++) { const y = T - x; if (x * x + y * y === A) return x * y; } return NaN; }
  const rr = s.p + 2 * (s.r1 + s.r2), ss = s.q - 2 * s.r1 * s.r2; let t = 0; for (let x = -50; x <= 50; x++) { const y = x * x + s.p * x + s.q; if (es(y, -x * x + rr * x + ss)) t += y; } return t;
};
S["mat-10-rasyonel-esitsizlik-zor"] = (s) => {
  const k = s.kurgu || 1;
  let n = 0;
  if (k === 1) { for (let x = -s.N; x <= s.N; x++) if (x !== s.q && (x * x - s.p * s.p) / (x - s.q) >= 0) n++; return n; }
  if (k === 2) { let t = 0; for (let x = 1; x <= 500; x++) if (x !== s.b && (x - s.a) / (x - s.b) ** 2 <= 0) t += x; return t; }
  if (k === 3) { for (let x = -s.N; x <= s.N; x++) if (x !== s.a && x !== s.b && 1 / (x - s.a) > 1 / (x - s.b)) n++; return n; }
  if (k === 4) { for (let x = 1; x <= 500; x++) if (x + (s.p * s.q) / x < s.p + s.q) n++; return n; }
  const b = s.a + s.g; for (let x = -100; x <= 100; x++) if (x !== b && x !== -b && (x * (x - s.a)) / ((x - b) * (x + b)) <= 0) n++; return n;
};
S["mat-10-ters-rasyonel-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const x0 = s.c + s.e, kk = s.a + s.kd, b = kk * (x0 - s.c) - s.a * x0; return ara((x) => (x === s.c ? NaN : (s.a * x + b) / (x - s.c)), kk, -100, 500); }
  if (k === 2) { const kk = s.q - s.p * s.p + s.u * s.u; return ara((x) => x * x - 2 * s.p * x + s.q, kk, s.p, 500); }
  if (k === 3) { const t = s.c + s.ct, b = t * t - s.a * s.x0; return ara((x) => (s.a * x + b >= 0 ? Math.sqrt(s.a * x + b) - s.c : NaN), t - s.c, -200, 500); }
  if (k === 4) { const n = s.t * s.t + s.c - s.m * s.R; return ara((x) => s.m * x + n, s.t * s.t + s.c, -200, 500); }
  for (let m = -30; m <= 30; m++) { const f = (x) => (m * x + s.p) / (s.q * x - s.r); let ok = true; for (const x of [0.37, 1.91, 5.3, -2.7]) { const y = f(x); if (!es(f(y), x)) { ok = false; break; } } if (ok) return m; } return NaN;
};
module.exports = S;
