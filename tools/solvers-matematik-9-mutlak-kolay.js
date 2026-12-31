// Matematik · 9. sınıf kolay mutlak değer (questions/matematik-9-mutlak-kolay.js) için bağımsız çözümler:
// uzaklıkları sayı doğrusunda birer birer adım atarak sayar, fonksiyon değerlerini Math.abs ile hesaplar,
// tolerans aralığını ince adımlarla tarayıp uçlarını ve kabul edilen ölçümleri bulur.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const adim = (a, b) => { let c = 0, x = a; while (x !== b) { x += x < b ? 1 : -1; c++; } return c; };
const tara = (m, rr, h = 0.5) => { let en = -Infinity, ek = Infinity; for (let v = m - 100; v <= m + 100; v += h) if (Math.abs(v - m) <= rr + 1e-9) { en = Math.max(en, v); ek = Math.min(ek, v); } return [ek, en]; };
S["mat-9-mutlak-uzaklik-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return adim(-s.a, s.b);
  if (k === 2) return adim(-s.pp, -s.pp - s.g);
  if (k === 3) { const b = s.a + s.g, P = s.a + s.e; return adim(P, s.a) + adim(P, b); }
  if (k === 4) { let c = 0; for (let x = -100; x <= 100; x++) if (Math.abs(x) < s.n) c++; return c; }
  return adim(-s.b, s.a);
};
S["mat-9-mutlak-fonksiyon-deger"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => Math.abs(x - s.a); return f(s.a - s.e1) + f(s.a + s.e2); }
  if (k === 2) return Math.abs(2 * s.p - (2 * s.i + 1));
  if (k === 3) return Math.abs(s.h - s.e - s.h) + s.k;
  if (k === 4) return Math.abs(0 - s.a) + s.b;
  return Math.abs(s.a - s.w - s.a);
};
S["mat-9-tolerans-uc-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return tara(50 * s.i, s.r)[1];
  if (k === 2) { const [ek, en] = tara(5 * s.i, s.r); return r(en - ek); }
  if (k === 3) { const m = 10 * s.i; return [s.o1, s.o2, s.o3, s.o4, s.o5, s.o6].map((o) => m + o).filter((a) => Math.abs(a - m) <= s.r).length; }
  if (k === 4) { const r1 = s.r2 + s.g, [a1, b1] = tara(s.m1, r1), [a2, b2] = tara(s.m2, s.r2); return r(b1 - a1 - (b2 - a2)); }
  const ol = s.m + s.r + s.e, ust = tara(s.m, s.r)[1]; return r(ol - ust);
};
module.exports = S;
