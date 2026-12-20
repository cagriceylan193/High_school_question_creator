// Matematik · Limit, türev ve integral (questions/matematik-analiz.js) için bağımsız çözümler:
// limiti noktaya çok yakın iki taraftan değerle, türevi simetrik küçük farkla, integrali Simpson toplamıyla,
// en büyük/en küçük değeri ince taramayla sayısal olarak bulur; sonuç en yakın sade kesre yuvarlanır.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 200; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-5) return p / q; } return v; };
const lim = (f, a) => { const h = 1e-6; return kesir((f(a + h) + f(a - h)) / 2); };
const limSonsuz = (f) => kesir(f(1e7));
const turev = (f, a) => { const h = 1e-4; return kesir((f(a + h) - f(a - h)) / (2 * h)); };
const integral = (f, a, b) => { const n = 2000, h = (b - a) / n; let t = f(a) + f(b); for (let i = 1; i < n; i++) t += f(a + i * h) * (i % 2 ? 4 : 2); return kesir((t * h) / 3); };
const tara = (f, a, b, enBuyuk) => { let enX = a, enY = f(a); for (let x = a; x <= b; x += 0.001) { const y = f(x); if (enBuyuk ? y > enY : y < enY) { enY = y; enX = x; } } return { x: kesir(enX), y: kesir(enY) }; };
S["mat-ayt-limit"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return lim((x) => x * x + s.b * x + s.c, s.a);
  if (k === 2) return lim((x) => (x * x - s.A2) / (x - s.a), s.a);
  if (k === 3) return lim((x) => (x * x + s.b * x + s.c) / (x - s.r), s.r);
  if (k === 4) return limSonsuz((x) => (s.a * x * x + s.b * x + 1) / (s.p * x * x + 3));
  return lim((x) => (Math.sqrt(x) - s.m) / (x - s.A), s.A);
};
S["mat-ayt-turev-polinom"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return turev((x) => s.a * x ** 3 + s.b * x * x + s.c * x, s.v);
  if (k === 2) return turev((x) => (s.a * x + s.b) ** 2, s.v);
  if (k === 3) return turev((x) => (x + s.p) * (x + s.q), s.v);
  if (k === 4) return turev((x) => (s.a * x + s.b) ** s.n, 1);
  return lim((h) => (s.c * (s.a + h) ** 2 - s.c * s.a * s.a) / h, 0);
};
S["mat-ayt-teget"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return turev((x) => x * x + s.b * x + s.c, s.a);
  if (k === 2) { const f = (x) => x * x + s.c, m = turev(f, s.a); return kesir(f(s.a) - m * s.a); }
  if (k === 3) return tara((x) => x * x + s.b * x + s.c, -50, 50, false).x;
  if (k === 4) { for (let x = -50; x <= 50; x += 0.5) if (Math.abs(turev((u) => s.a * u * u, x) - s.m) < 1e-6) return x; return NaN; }
  return kesir(-1 / turev((x) => x * x + s.b * x, s.a));
};
S["mat-ayt-ekstremum"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return tara((x) => x ** 3 - s.A2 * x, -s.a - 3, 0, true).y;
  if (k === 2) return tara((x) => -x * x + s.b * x + s.q, -20, 30, true).y;
  if (k === 3) { const f = (x) => x ** 3 + s.B * x * x + s.C * x; return tara(f, (s.p + s.q) / 2, s.q + 5, false).x; }
  if (k === 4) return tara((x) => x * (s.P / 2 - x), 0, s.P / 2, true).y;
  return tara((x) => x * (s.s - x), 0, s.s, true).y;
};
S["mat-ayt-integral-belirsiz"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return integral((x) => s.a * x + s.b, 0, s.v);
  if (k === 2) return kesir(s.k + integral((x) => 3 * x * x, 1, 2));
  if (k === 3) return kesir(s.c + integral((x) => 2 * x + s.b, 0, s.v));
  if (k === 4) return integral((x) => s.N1 * x ** s.n, 0, 2);
  return integral((t) => s.a * t, 0, s.Tt);
};
S["mat-ayt-integral-belirli"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return integral((x) => 2 * x, 0, s.a);
  if (k === 2) return integral((x) => 3 * x * x, s.p, s.q);
  if (k === 3) return integral((x) => 2 * x + s.c, s.p, s.q);
  if (k === 4) return integral((x) => x * x, 0, s.a);
  return integral((x) => s.b - 2 * x, 0, s.a);
};
S["mat-ayt-turev-uygulama"] = (s) => {
  const k = s.kurgu || 1;
  const konum = (t) => t ** 3 - s.p * t * t;
  if (k === 1) return turev(konum, s.Tt);
  if (k === 2) { const h = 1e-3; return kesir((konum(s.Tt + h) - 2 * konum(s.Tt) + konum(s.Tt - h)) / (h * h)); }
  if (k === 3) return turev((x) => x * x + s.b * x + s.c, s.v);
  if (k === 4) return turev((a) => a ** 3, s.a);
  // azalan aralığın sağ ucu: türevin işaret değiştirdiği yer
  for (let x = -50; x <= 50; x += 0.5) if (turev((u) => u * u - s.b * u, x) >= 0) return x; return NaN;
};
S["mat-ayt-sureklilik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return lim((x) => (x * x - s.A2) / (x - s.a), s.a);
  if (k === 2) { for (let b = -100; b <= 100; b++) if (Math.abs(s.a * s.p + b - s.p * s.p) < 1e-9) return b; return NaN; }
  if (k === 3) { for (let m = -100; m <= 100; m++) { const f = (x) => (x * x + m * x + s.n) / (x - s.r); if (Math.abs(f(s.r + 1e-7)) < 1e5) return m; } return NaN; }
  if (k === 4) return lim((x) => (x ** 3 - s.A3) / (x - s.a), s.a);
  return turev((x) => s.c * x ** 3, s.a);
};
module.exports = S;
