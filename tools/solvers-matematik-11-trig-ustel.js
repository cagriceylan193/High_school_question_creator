// Matematik · Maarif 11 trigonometrik, üstel ve logaritmik fonksiyonlar (questions/matematik-11-trig-ustel.js) için bağımsız çözümler:
// periyodu fonksiyonu 0,01° adımla örnekleyip kendini tekrar ettiği en küçük kaymayı arayarak, en büyük/en küçük değeri sık
// örnekleyerek, denklem köklerini aralığı tarayıp işaret değişimi ve tepe noktalarından sayarak, eşitsizlikleri tam sayıları
// tek tek deneyerek bulur.
"use strict";
const S = {};
const rad = (d) => (d * Math.PI) / 180;
const eq = (x, y, e = 1e-6) => Math.abs(x - y) < e;
// fn'nin (derece) 0 < p ≤ ust aralığında kendini tekrar ettiği en küçük p (tam derece adımıyla; periyotlar tam sayıdır)
const periyot = (fn, ust = 1000) => {
  const xs = [0.37, 13.1, 47.9, 101.3, 222.2];
  for (let p = 1; p <= ust; p++) if (xs.every((x) => { const a = fn(x), b = fn(x + p); return Number.isFinite(a) && Number.isFinite(b) && eq(a, b, 1e-6); })) return p;
  return NaN;
};
const ornekle = (fn, a, b, n = 72000) => { let mx = -Infinity, mn = Infinity; for (let i = 0; i <= n; i++) { const v = fn(a + ((b - a) * i) / n); if (v > mx) mx = v; if (v < mn) mn = v; } return [mn, mx]; };
// [0, 360) aralığında fn = hedef köklerini 0,001° adımla sayar (işaret değişimi ya da teğet dokunuşu)
const kokler = (fn) => {
  const out = [], N = 360000, z = (v) => Math.abs(v) < 1e-9;
  const ekle = (x) => { if (!out.length || x - out[out.length - 1] > 0.01) out.push(x); };
  for (let i = 0; i < N; i++) {
    const x = i / 1000, v = fn(x), w = fn((i + 1) / 1000), u = fn((i - 1) / 1000);
    if (z(v)) { ekle(x); continue; }
    if (!z(w) && v * w < 0) { ekle(x + 0.0005); continue; }
    // teğet dokunuş: |fn| yerel en küçük ve sıfıra çok yakın
    if (Math.abs(v) < 1e-6 && Math.abs(v) <= Math.abs(u) && Math.abs(v) <= Math.abs(w)) ekle(x);
  }
  return out;
};
const dene = (f, alt = -500, ust = 5000) => { for (let i = alt; i <= ust; i++) if (f(i)) return i; return NaN; };
const say = (f, alt = -2000, ust = 2000) => { let n = 0; for (let i = alt; i <= ust; i++) if (f(i)) n++; return n; };
S["mat-11-trig-periyot"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return periyot((x) => s.k * Math.sin(rad(s.m * x + s.r)) + s.s);
  if (k === 2) return periyot((x) => s.k * Math.cos(rad(s.m * x - 60)));
  if (k === 3) return periyot((x) => Math.tan(rad(s.m * x)) + s.s);
  if (k === 4) { for (let m = 1; m <= 20; m++) if (periyot((x) => s.A * Math.sin(rad(m * x))) === s.P) return m; return NaN; }
  return periyot((t) => s.H / 2 + 2 - (s.H / 2) * Math.cos(rad(s.m * t)));
};
S["mat-11-trig-maks-min"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return Math.round(ornekle((x) => s.k * Math.sin(rad(s.m * x)) + s.s, 0, 360)[1] * 1e6) / 1e6;
  if (k === 2) return Math.round(ornekle((x) => s.s - s.k * Math.cos(rad(x)), 0, 360)[0] * 1e6) / 1e6;
  if (k === 3) { const [mn, mx] = ornekle((x) => s.k * Math.sin(rad(x)) + s.s, 0, 360); return say((n) => n >= mn - 1e-9 && n <= mx + 1e-9); }
  if (k === 4) return Math.round(ornekle((x) => s.k * Math.sin(rad(x)) ** 2 + s.s, 0, 360)[1] * 1e6) / 1e6;
  return Math.round(ornekle((t) => s.o + s.g * Math.sin(rad(30 * t)), 0, 24)[0] * 1e6) / 1e6;
};
S["mat-11-trig-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kokler((x) => Math.sin(rad(s.m * x))).length;
  if (k === 2) { const c = [0, 1 / 2, Math.SQRT2 / 2, Math.sqrt(3) / 2][s.t]; const z = kokler((x) => Math.cos(rad(x)) - c); return Math.round(Math.max(...z)); }
  if (k === 3) { const c = [0, 1, Math.sqrt(3), Math.sqrt(3) / 3][s.t]; const z = []; for (let x = 0; x < 360; x += 0.5) if (Math.abs(Math.cos(rad(x))) > 1e-6 && eq(Math.tan(rad(x)), c, 1e-9)) z.push(x); return z.reduce((a, b) => a + b, 0); }
  if (k === 4) { const h = (t) => s.R + 1 - s.R * Math.cos(rad((360 * t) / s.T0)); for (let i = 1; i <= 100000; i++) { const t = i / 1000; if (h(t) >= s.R + 1 - 1e-9) return Math.round(t * 1000) / 1000; } return NaN; }
  return kokler((x) => Math.sin(rad(s.m * x)) - 1).length;
};
S["mat-11-ustel-fonk-ozellik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return 2 ** (0 - s.r) + s.s;
  if (k === 2) return dene((x) => eq(s.a ** (x + s.r), s.S), -50, 50);
  if (k === 3) return dene((t) => eq(s.a ** t + s.s, s.V), -20, 20);
  if (k === 4) { let mn = Infinity, mx = -Infinity; for (let x = -60; x <= 30; x += 0.01) { const v = s.s - s.k * s.a ** x; if (v < mn) mn = v; if (v > mx) mx = v; } return say((n) => n > 0 && n < mx && n >= mn, 1, 1000); }
  return dene((t) => eq(s.D0 * 0.5 ** (t / s.Th), s.D0 / 2 ** s.n), 0, 200);
};
S["mat-11-log-fonk-ozellik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((x) => x - s.r > 0, -100, 100);
  if (k === 2) return dene((x) => x - s.r > 0 && eq(Math.log2(x - s.r) - s.n, 0), -100, 200);
  if (k === 3) return dene((b) => b > 1 && eq(Math.log(s.p) / Math.log(b), s.q), 2, 100);
  if (k === 4) return dene((t) => t + s.c > 0 && eq(Math.log2(t + s.c) - s.d, s.n), -20, 200);
  const L = (I) => 10 * Math.log10(I); const I1 = 10 ** (s.L0 / 10); return Math.round((L(I1 * 10 ** s.m) - L(I1)) * 1e6) / 1e6;
};
S["mat-11-ustel-log-esitsizlik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((t) => s.N0 * 2 ** t > s.L, 0, 100);
  if (k === 2) { let en = NaN; for (let x = -100; x <= 100; x++) if ((1 / s.b) ** (x - s.c) >= 1 / s.b ** s.n - 1e-12) en = x; return en; }
  if (k === 3) return say((x) => x - s.a > 0 && Math.log2(x - s.a) < s.n);
  if (k === 4) return say((x) => x > 0 && Math.log(x) / Math.log(0.5) > -s.n, 1, 5000);
  // birikim: her Td yılın sonunda ikiye katlanır; yıl yıl ilerler
  let B = s.P; for (let y = 1; y <= 500; y++) { if (y % s.Td === 0) B *= 2; if (B > s.H) return y; } return NaN;
};
module.exports = S;
