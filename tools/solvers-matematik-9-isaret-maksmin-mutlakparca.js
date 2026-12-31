// Matematik · 9. sınıf doğrusal fonksiyonda işaret, en büyük/en küçük değer ve mutlak değerin parçalı yazılışı
// (questions/matematik-9-isaret-maksmin-mutlakparca.js) için bağımsız çözümler: fonksiyonu tanım aralığındaki her
// tam sayıda hesaplayıp koşulu sağlayanları sayar, uç değerleri tarayarak bulur, süreleri ince adımlarla ölçer.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const say = (a, b, kosul) => { let c = 0; for (let x = a; x <= b; x++) if (kosul(x)) c++; return c; };
S["mat-9-dogrusal-isaret"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const p = s.r - s.e1, q = s.r + s.e2; return say(p, q, (x) => s.m * (x - s.r) > 0); }
  if (k === 2) return say(0, s.H, (t) => s.T0 - s.k * t < 0);
  if (k === 3) { const tab = [0, 1, 2, 3].map((x) => s.b - s.k * x), egim = tab[1] - tab[0], f = (x) => tab[0] + egim * x; let en = -Infinity; for (let x = -100; x <= 1000; x++) if (f(x) >= 0) en = x; return en; }
  if (k === 4) { const p = s.t - s.e1, q = s.t + s.e2, f = (x) => s.a1 * (x - s.t) + s.y0, g = (x) => s.a2 * (x - s.t) + s.y0; return say(p, q, (x) => f(x) >= g(x)); }
  const r0 = s.p + s.e1, q = r0 + s.e2, u = s.mm * s.e1, w = s.mm * s.e2, f = (x) => -u + ((w + u) * (x - s.p)) / (q - s.p); return say(s.p, q, (x) => f(x) < -1e-12);
};
S["mat-9-dogrusal-maks-min"] = (s) => {
  const k = s.kurgu || 1;
  const uc = (f, a, b) => { let en = -Infinity, ek = Infinity; for (let i = 0; i <= 1000; i++) { const y = f(a + ((b - a) * i) / 1000); en = Math.max(en, y); ek = Math.min(ek, y); } return [en, ek]; };
  if (k === 1) { const [en, ek] = uc((x) => s.a * x + s.b, s.p, s.p + s.g); return r(en - ek); }
  if (k === 2) return r(uc((x) => s.c - s.a * x, s.p, s.p + s.g)[0]);
  if (k === 3) { const [en, ek] = uc((m) => s.A + s.k * m, 1, s.M); return r(en + ek); }
  if (k === 4) { const q = s.p + 2 * s.hh, w = s.u + 2 * s.e, f = (x) => s.u + ((w - s.u) * (x - s.p)) / (q - s.p); return r(f(s.p + s.hh)); }
  const L = s.a * s.l, U = s.a * (s.l + s.g); let m = null, n = null; for (let x = -100; x <= 100; x += 0.5) { if (m === null && s.a * x >= L) m = x; if (s.a * x <= U) n = x; } return r(n - m);
};
S["mat-9-mutlak-parcali"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => Math.abs(x - s.h) + s.k; return r(f(s.h - 1) + (s.h - 1)); }
  if (k === 2) { const a = (s.k + s.a - s.k) / 1, f = (x) => a * Math.abs(x - s.h) + s.k; return r(f(s.h + s.e)); }
  if (k === 3) { const sv = s.v * s.n, D = (s.v * s.i) / 2, h = 1e-4; let c = 0; for (let t = 0; t <= 2 * s.n; t += h) if (Math.abs(s.v * t - sv) < D) c++; return Math.round(c * h * 100) / 100; }
  if (k === 4) { const f = (x) => (x >= s.h ? x - (s.h - s.k) : -x + (s.h + s.k)); let ek = Infinity; for (let x = -50; x <= 50; x += 0.25) ek = Math.min(ek, f(x)); return r(ek); }
  const c = s.k + s.g; return say(-100, 100, (x) => Math.abs(x - s.h) + s.k <= c);
};
module.exports = S;
