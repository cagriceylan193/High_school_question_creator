// Matematik · 10. sınıf orta cebir (questions/matematik-10-cebir-denklem-orta.js) için bağımsız çözümler: her denklemi
// aday sayıları tek tek yerine koyarak çözer (tanımsız değerleri ve geçersiz kökleri atar); eşitsizliklerde aralıktaki
// her tam sayıyı dener.
"use strict";
const S = {};
const es = (u, w) => Math.abs(u - w) < 1e-9;
const kokler = (g, a, b, adim = 1) => { const o = []; for (let x = a; x <= b; x += adim) { const y = g(x); if (Number.isFinite(y) && es(y, 0)) o.push(x); } return o; };
S["mat-10-karekok-denklem-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const K = kokler((x) => (x + s.a >= 0 ? Math.sqrt(x + s.a) - (x - s.b) : NaN), -50, 500); return K.length === 1 ? K[0] : NaN; }
  if (k === 2) { const K = kokler((x) => Math.sqrt(x * x + s.c) - (x + s.d), -100, 500); return K.length === 1 ? K[0] : NaN; }
  if (k === 3) { const K = kokler((x) => (x >= s.a ? Math.sqrt(x - s.a) - (x - s.a) / s.k : NaN), s.a + 1, 500); return K[0]; }
  if (k === 4) return kokler((x) => x - (s.p + s.q) * Math.sqrt(x) + s.p * s.q, 0, 500).reduce((t, v) => t + v, 0);
  const K = kokler((x) => Math.sqrt(x + s.a) - Math.sqrt(x) - 1, 0, 500); return K.length === 1 ? K[0] : NaN;
};
S["mat-10-rasyonel-denklem-cebir-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const K = kokler((x) => (x === s.b || x === s.d ? NaN : s.a / (x - s.b) - s.c / (x - s.d)), -100, 500); return K.length === 1 ? K[0] : NaN; }
  if (k === 2) { const K = kokler((x) => (x === s.a ? NaN : (x * x - s.a * s.a) / (x - s.a) - s.c), -200, 500); return K.length === 1 ? K[0] : NaN; }
  if (k === 3) { let n = 0; for (let x = -100; x <= 300; x++) if (x !== s.b && (x - s.a) / (x - s.b) <= 0) n++; return n; }
  if (k === 4) { const K = kokler((x) => (x === s.b ? NaN : (2 * x + s.a) / (x - s.b) - (x + s.c) / (x - s.b) - 3), -200, 500); return K.length === 1 ? K[0] : NaN; }
  return Math.max(...kokler((x) => (x === 0 ? NaN : x + (s.p * s.q) / x - (s.p + s.q)), -100, 500));
};
S["mat-10-isaret-tablosu-orta"] = (s) => {
  const k = s.kurgu || 1;
  let n = 0;
  if (k === 1) { for (let x = -100; x <= 300; x++) if (x * x - (s.p + s.q) * x + s.p * s.q < 0) n++; return n; }
  if (k === 2) { for (let x = -s.N; x <= s.N; x++) if ((x - s.p) * (x - s.q) >= 0) n++; return n; }
  if (k === 3) { let t = 0; for (let x = -100; x <= 300; x++) if ((x - s.a) ** 2 <= s.b * s.b) t += x; return t; }
  if (k === 4) { let en = -Infinity; for (let x = 0; x <= 300; x++) if (-(x - s.p) * (x - s.q) > 0) en = x; return en; }
  for (let x = 1; x <= 300; x++) if ((x - s.a) * (x - s.b) * (x - s.c) < 0) n++; return n;
};
module.exports = S;
