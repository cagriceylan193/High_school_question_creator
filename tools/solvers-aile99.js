// Bağımsız çözücüler — aile-99 (#109). Kalıp formüllerini kopyalamaz: yayda Hooke yasasını k'yi
// önce bulup uygular; dinamometrelerde her düğümün denge denklemini kurar; ısıtıcılarda suyun
// aldığı enerjiyi (Q = V²/R · t) eşitleyip direnci bilinmeyen olarak kök bulur; tel demetinde
// parça direncini hesaplayıp eşdeğeri toplama kurallarıyla kurar; santral ve verim zincirinde
// enerjiyi aşama aşama ilerletir.
"use strict";
const S = {};
const g = 10;
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const seri = (...r) => r.reduce((a, b) => a + b, 0);
const paralel = (...r) => 1 / r.reduce((a, b) => a + 1 / b, 0);
const zincir = (giris, ...verimler) => verimler.reduce((e, v) => e * v / 100, giris);

S["fiz9-kuvvet-yay-uzama-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const xK = s.G / s.kK, xL = s.G / s.kL; return (xK + xL) * 100; }
  if (k === 2) { // L = L0 + (m·g)/k: iki bilinmeyen; iki denklemden k ve L0
    const F1 = s.m1 / 1000 * g, F2 = s.m2 / 1000 * g, kk = (F2 - F1) / ((s.L2 - s.L1) / 100);
    return s.L1 - F1 / kk * 100; }
  if (k === 3) { const x = s.F / s.k; return s.L0 + x * 100; }
  if (k === 4) { const G = 1; const kK = G / s.xa, kL = G / s.xb; return kK / kL; }
  if (k === 5) { // ilk yay: k = mg/x; n özdeş parça seri bağlıyken eşdeğeri k olmalı → parça sabiti kök bularak
    const kk = (s.m / 1000 * g) / (s.x / 100);
    const kParca = kok((q) => 1 / seri(...Array(s.n).fill(1 / q)) - kk, 0.001, 1e7);
    return (s.m2 / 1000 * g) / kParca * 100; }
};
S["fiz9-kuvvet-dinamometre-seri-paralel-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const alt = s.m * g; return alt + 0; } // üstteki, alttakini ve cismi taşır (alttaki ağırlıksız)
  if (k === 2) return kok((T) => 2 * T - s.G, 0, 1000);
  if (k === 3) return seri(s.F1, s.F1);
  if (k === 4) return s.m * g + s.gd;
  if (k === 5) { const G = 1, kk = G / s.x1; return G / kk + G / kk; }
};
// Isıtıcılar: aynı su Q enerjisi alır; V = 1 birim. Tek başına t1 → R1 = t1 (Q = 1).
S["fiz10-elektrik-isitici-seri-paralel-sure-zor"] = (s) => {
  const k = s.kurgu, Q = 1, V = 1;
  const Rden = (t) => V * V * t / Q; // t sürede Q verir
  const sure = (R) => Q * R / (V * V);
  if (k === 1) return sure(seri(Rden(s.t1), Rden(s.t2)));
  if (k === 2) return sure(paralel(Rden(s.t1), Rden(s.t2)));
  if (k === 3) { const R1 = Rden(s.t1); const RL = kok((R) => paralel(R1, R) - Rden(s.tp), Rden(s.tp) + 1e-9, 1e6); return sure(RL); }
  if (k === 4) { const Vv = Math.sqrt(1 * s.R1 / s.t); const Qs = Vv * Vv / s.R1 * s.t; return Qs * (s.R1 + s.R2) / (Vv * Vv); }
  if (k === 5) {
    const R1 = Rden(s.t1), R2 = Rden(s.t2);
    const verilen = (1 / R1 + 1 / R2) * s.ta; // ilk evrede verilen enerji (V = 1)
    return s.ta + (Q - verilen) * R1;
  }
};
S["fiz10-elektrik-tel-kesme-demet-zor"] = (s) => {
  const k = s.kurgu;
  const demet = (R, n) => paralel(...Array(n).fill(R / n));
  if (k === 1) return demet(s.R, s.n);
  if (k === 2) { const R = 1, P0 = 1 / R, P1 = 1 / demet(R, s.n); return P1 / P0; }
  if (k === 3) { const r = s.R / s.n; return seri(paralel(r, r), ...Array(s.n - 2).fill(r)); }
  if (k === 4) return kok((R) => demet(R, s.n) - s.Rd, 0, 1e4);
  if (k === 5) { const R = 1, P0 = 1 / R, P1 = 1 / demet(R, s.n); return s.t * P0 / P1; }
};
S["fiz10-enerji-baraj-santral-guc-zor"] = (s) => {
  const k = s.kurgu, d = 1000;
  const gucMW = (Q, h, e) => d * Q * g * h * (e / 100) / 1e6;
  if (k === 1) return gucMW(s.Q, s.h, s.e);
  if (k === 2) return kok((Q) => gucMW(Q, s.h, s.e) - s.P, 0, 1e5);
  if (k === 3) return kok((e) => gucMW(s.Q, s.h, e) - s.P, 0, 200);
  if (k === 4) { const P = gucMW(s.Q, s.h, s.e); return P * 3600 * 24 / 3600; }
  if (k === 5) { const Ek = g * s.h * (1 - s.k / 100); return Math.sqrt(2 * Ek); }
};
S["fiz10-enerji-verim-zinciri-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return zincir(s.E, s.e1, s.e2, s.e3);
  if (k === 2) return kok((E) => zincir(E, s.e1, s.e2) - s.m * g * s.h, 0, 1e9) / 1000;
  if (k === 3) return kok((e2) => zincir(s.E * 1000, s.e1, e2) - s.m * g * s.h, 0, 1000);
  if (k === 4) { const motorCikis = zincir(s.E, s.e1); return motorCikis - zincir(motorCikis, s.e2); }
  if (k === 5) { const ust = zincir(s.E, s.e1); return zincir(ust, s.e2); }
};
module.exports = S;
