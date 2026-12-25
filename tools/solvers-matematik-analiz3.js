// Matematik · Limit, türev ve integral 3 (questions/matematik-analiz3.js) için bağımsız çözümler:
// türevler küçük farklarla, integraller Simpson toplamıyla, tek yönlü limitler noktaya çok yakın değerlerle,
// Riemann toplamları terim terim, süreksizlikler fonksiyon ince taranarak sayısal olarak bulunur.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 400; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-6) return p / q; } return v; };
const t1 = (f, x) => { const h = 1e-4; return (f(x + h) - f(x - h)) / (2 * h); };
const t2 = (f, x) => { const h = 1e-3; return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h); };
const integral = (f, a, b) => { const n = 4000, h = (b - a) / n; let t = f(a) + f(b); for (let i = 1; i < n; i++) t += f(a + i * h) * (i % 2 ? 4 : 2); return (t * h) / 3; };
const sol = (f, a) => f(a - 1e-9), sag = (f, a) => f(a + 1e-9);
// f″'nün işaret değiştirdiği yer (büküm)
const bukum = (f, a, b) => { let o = t2(f, a); for (let x = a + 0.01; x <= b; x += 0.01) { const y = t2(f, x); if (Math.sign(y) !== Math.sign(o) && Math.abs(y) > 1e-3 && Math.abs(o) > 1e-3) return Math.round(x); if (Math.abs(y) > 1e-3) o = y; } return NaN; };

S["mat-ayt-ikinci-turev"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kesir(t2((x) => s.a * x ** 3 + s.b * x * x + s.c * x, s.k));
  if (k === 2) return bukum((x) => x ** 3 + s.B * x * x + s.c * x + 1, -20, 20);
  if (k === 3) return bukum((x) => x ** 3 + s.B * x * x + s.c * x, -20, 20);
  if (k === 4) { const f = (x) => x ** 3 + s.B * x * x + s.c * x + s.d; return Math.round(f(bukum(f, -20, 20))); }
  const x = (t) => t ** 3 - 3 * s.r * t * t + 50 * t; for (let t = 0; t <= 30; t += 0.01) if (Math.abs(t2(x, t)) < 1e-2) return kesir(Math.round(t * 100) / 100); return NaN;
};
S["mat-ayt-integral-degisken"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kesir(integral((x) => (s.a * x + s.b) ** s.n, 0, 1));
  if (k === 2) return kesir(integral((x) => x * (x * x + s.c) ** s.n, 0, 1));
  if (k === 3) { const hedef = Math.log(s.V / s.c); for (let t = 0.5; t <= 20; t += 0.5) if (Math.abs(integral((x) => (2 * s.a * x) / (s.a * x * x + s.c), 0, t) - hedef) < 1e-6) return t; return NaN; }
  if (k === 4) { const t = Math.log(s.m); return kesir(integral((x) => Math.exp(s.k * x), 0, t / s.k)); }
  // f(x) = ∫₀ˣ f′ + f(0)
  return kesir(integral((x) => 3 * s.a * x * x + s.b, 0, s.k) + s.c);
};
S["mat-ayt-limit-parcali"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => (x < s.a ? s.m * x + s.n : s.p * x * x); return kesir(sol(f, s.a) + sag(f, s.a)); }
  if (k === 2) { for (let kk = -200; kk <= 200; kk++) { const f = (x) => (x < s.a ? s.m * x + kk : s.p * x * x); if (Math.abs(sol(f, s.a) - sag(f, s.a)) < 1e-6) return kk; } return NaN; }
  if (k === 3) return Math.floor(s.a - 1e-9) + Math.floor(s.a + 1e-9);
  if (k === 4) { const f = (x) => (s.k * Math.abs(x - s.a)) / (x - s.a); return kesir(sag(f, s.a) - sol(f, s.a)); }
  // payda sıfırları ince tarama ile sayılır (paydanın işaret değiştirdiği ya da sıfır olduğu yerler)
  const g = (x) => (x - s.a) * (x - s.b) * (x - s.c); let n = 0; for (let x = -20; x <= 20; x++) if (g(x) === 0) n++; return n;
};
S["mat-ayt-riemann"] = (s) => {
  const k = s.kurgu || 1;
  const topla = (f, L, n, yer) => { const h = L / n; let t = 0; for (let i = 0; i < n; i++) t += f(i * h + yer * h) * h; return t; };
  if (k === 1) return kesir(topla((x) => s.a * x * x, s.L, s.n, 0));
  if (k === 2) return kesir(topla((x) => s.a * x * x, s.L, s.n, 1));
  if (k === 3) return kesir(topla((x) => s.m * x + s.c, s.L, s.n, 0.5));
  if (k === 4) return topla((x) => x, s.n, s.n, 1);
  return [s.v1, s.v2, s.v3, s.v4].reduce((t, v) => t + v * 10, 0);
};
module.exports = S;
