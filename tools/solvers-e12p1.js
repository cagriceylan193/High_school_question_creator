// Bağımsız çözümler: questions/fizik-enerji-e12p1.js (#192).
// Enerji hesapları tek tek terimlerden (kinetik, potansiyel, yay, sürtünme ısısı) kurulur; bilinmeyen hız, mesafe ve
// sıkışmalar enerji denkleminin kökü olarak ikiye bölmeyle bulunur; gidip gelme ve iki bölgeli kayma adım adım
// izlenir; kuvvet–yol grafiklerinde alan sayısal toplamla alınır. Kalıptaki kapalı formüller kopyalanmaz. g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
const Ek = (m, v) => 0.5 * m * v * v;
const Ey = (k, x) => 0.5 * k * x * x;
const Ep = (m, h) => m * g * h;
// kinetik enerjisi E olan m kütlesinin hızı (kök arayarak)
const hiz = (m, E) => kok((v) => Ek(m, v) - E, 0, 1e4);
// parçalı kuvvet: [[x0, x1, F0, F1], ...] bölümlerinde doğrusal; 0..X arası alan, ince dilimlerle
const alan = (parca, X) => { let A = 0; const n = 20000; for (const [a, b, Fa, Fb] of parca) { const u = Math.min(b, X); if (u <= a) continue; const dx = (u - a) / n; for (let i = 0; i < n; i++) { const x = a + (i + 0.5) * dx; A += (Fa + ((Fb - Fa) * (x - a)) / (b - a)) * dx; } } return A; };

S["fiz12-enerji-is-kinetik-net-is-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Ek(s.m, s.v) - Ek(s.m, s.v0);
  if (k === 2) return (Ek(s.m, s.v) - Ek(s.m, s.v0)) / 1000;
  if (k === 3) return Ek([0, 0.4, 0.42, 0.45][s.i], s.v0);
  if (k === 4) return (Ek(s.M * 1000, s.v0) - Ek(s.M * 1000, s.v)) / 1000;
  return Ek([0, 0.16, 0.2][s.i], s.v);
};
S["fiz12-enerji-is-kinetik-son-hiz-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hiz(s.m, s.F * s.d - s.fs * s.d);
  if (k === 2 || k === 5) return hiz(s.m, Ek(s.m, s.v0) + s.F * s.d - s.fs * s.d);
  if (k === 3) return hiz(s.m, s.F * s.h - Ep(s.m, s.h));
  return hiz(s.m, Ek(s.m, s.v0) - s.fs * s.d);
};
S["fiz12-enerji-is-kinetik-iki-evre-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((x) => s.F * s.d1 - s.fs * x, 0, 1e4);
  if (k === 2) { // curling: önce f1 bölgesi, sonra f2; adım adım kaydır
    let E = Ek(s.m, s.v0), x = 0; const dx = 1e-4;
    while (E > 0) { E -= (x < s.d1 ? s.f1 : s.f2) * dx; x += dx; }
    return x;
  }
  if (k === 3) return kok((H) => s.F * s.h1 - Ep(s.m, H), 0, 1e4);
  if (k === 4) return s.v0 * s.tr + kok((x) => Ek(s.m, s.v0) - s.fb * x, 0, 1e4);
  return kok((x) => [0, 0.8, 0.6][s.i] * s.F * s.d1 - s.fs * x, 0, 1e4);
};
S["fiz12-enerji-surtunme-isi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.F * s.d;
  if (k === 2) return Ek(s.m, s.v0);
  if (k === 3) return Ep(s.m, s.h) - Ek(s.m, s.v);
  if (k === 4) return (Ek(s.M * 1000, s.v0) - Ek(s.M * 1000, s.v)) / 1000;
  return Ep(s.m, s.h) / 1000;
};
S["fiz12-enerji-surtunme-kuvvet-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((f) => Ep(s.m, s.h) - Ek(s.m, s.v) - f * s.L, 0, 1e5);
  if (k === 2) return kok((f) => Ek(s.m, s.v0) - f * s.d, 0, 1e5);
  if (k === 3) return kok((f) => Ek(s.m, s.v0) - f * s.d, 0, 1e7) / 1000;
  if (k === 4) return kok((f) => s.F * s.L - Ep(s.m, s.h) - f * s.L, -1e4, 1e4);
  return kok((f) => Ek(s.mg / 1000, s.v0) - f * (s.dc / 100), 0, 1e8) / 1000;
};
S["fiz12-enerji-surtunme-rampa-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((H) => Ep(s.m, s.h) - s.fs * s.d - Ep(s.m, H), 0, 100);
  if (k === 2) { // AB üzerinde ileri geri; her sınırda yön değişir, enerji bitince A'ya uzaklık
    const h = (s.fs * (s.n * s.d + s.r)) / (10 * s.m);
    let E = Ep(s.m, h), x = 0, yon = 1; const dx = 1e-4;
    while (E > 1e-9) { const adim = Math.min(dx, E / s.fs); x += yon * adim; E -= s.fs * adim; if (x >= s.d) { x = s.d; yon = -1; } if (x <= 0) { x = 0; yon = 1; } }
    return x;
  }
  if (k === 3) return kok((x) => Ep(s.m, s.h) - s.f1 * s.L - s.f2 * x, 0, 1e4);
  if (k === 4) return hiz(s.m, Ek(s.m, s.v0) + Ep(s.m, s.h) - s.fs * s.s);
  const sn = [0, 0.6, 0.5][s.i];
  return kok((L) => Ek(s.m, s.v0) - Ep(s.m, L * sn) - s.fs * L, 0, 1e3);
};
S["fiz12-enerji-yay-potansiyel-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Ey(s.k, s.x / 100);
  if (k === 2) { const kk = (s.m * g) / (s.x / 100); return Ey(kk, s.x / 100); }
  if (k === 3) { const kk = s.F / (s.x / 100); return Ey(kk, s.x / 100); }
  if (k === 4) return Ey(s.k, (2 * s.x) / 100);
  return kok((x) => Ey(s.k, x) - s.E, 0, 10) * 100;
};
S["fiz12-enerji-yay-donusum-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hiz(s.m, Ey(s.k, s.x / 100));
  if (k === 2) return kok((h) => Ey(s.k, s.x / 100) - Ep(s.m, h), 0, 100);
  if (k === 3) return kok((x) => Ek(s.m, s.v) - Ey(s.k, x), 0, 10) * 100;
  if (k === 4) return kok((d) => Ey(s.k, s.x / 100) - s.fs * d, 0, 1e4);
  return hiz(s.m, Ey(s.k, s.x / 100) - Ep(s.m, s.h));
};
S["fiz12-enerji-yay-surtunme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const hc = s.hc / 100; return kok((x) => Ey(s.k, x) - Ep(s.m, hc + x), 1e-6, 10) * 100; }
  if (k === 2) return kok((h) => Ey(s.k, s.x / 100) - s.fs * s.d - Ep(s.m, h), -10, 100) * 100;
  if (k === 3) return hiz(s.m, Ey(s.k, s.x / 100) - Ep(s.m, s.x / 100));
  if (k === 4) return kok((x) => Ek(s.m, s.v0) - s.fs * s.d - Ey(s.k, x), 0, 10) * 100;
  return kok((x) => Ep(s.m, (s.L + x) * 0.5) - Ey(s.k, x), 1e-6, 10) * 100;
};
S["fiz12-enerji-verim-hesap-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (100 * Ep(s.m, s.h)) / (s.E * 1000);
  if (k === 2) return (100 * Ep(s.m, s.h)) / (s.P * s.t);
  if (k === 3) return (100 * Ep(s.m, s.h / 100)) / (s.F * (s.d1 / 100));
  if (k === 4) return (100 * Ep(s.V, s.h)) / (s.E * 1000);
  return (100 * Ep(s.m, s.h)) / (s.F * s.L);
};
S["fiz12-enerji-verim-guc-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((t) => (s.eta / 100) * s.P * 1000 * t - Ep(s.m, s.h), 0, 1e5);
  if (k === 2) return kok((P) => (s.eta / 100) * P - s.m * g * s.v, 0, 1e7) / 1000;
  if (k === 3) { let Pp = 0; for (let i = 0; i < s.Q; i++) Pp += Ep(1000, s.h); return (Pp * s.eta) / 100 / 1e6; }
  if (k === 4) return kok((M) => (s.eta / 100) * s.P * 1000 * 60 - Ep(M, s.h), 0, 1e6);
  return kok((P) => (s.e1 / 100) * (s.e2 / 100) * P - s.m * g * s.v, 0, 1e7) / 1000;
};
S["fiz12-enerji-donusum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Ep(s.m, s.h);
  if (k === 2) return Ek(s.m, s.v) - s.fs * s.d;
  if (k === 3) return s.E - Ep(s.mg / 1000, s.h);
  if (k === 4) return (Ek(s.m, s.v) + Ep(s.m, s.h)) / 1000;
  return Ey(s.k, s.x / 100);
};
S["fiz12-enerji-donusum-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hiz(s.mg / 1000, Ey(s.k, s.x / 100) - Ep(s.mg / 1000, s.h));
  if (k === 2) return hiz(s.m, Ep(s.m, s.h) - s.fs * s.d);
  if (k === 3) { const x = kok((x) => Ey(s.k, x) - Ep(s.m, s.L0 + x), 1e-6, 1e3); return s.L0 + x; }
  if (k === 4) return hiz(s.m, Ek(s.m, s.v0) + Ep(s.m, s.dh) - s.W * 1000);
  let E = s.h; for (let i = 0; i < 2; i++) E -= (E * s.p) / 100; return E; // yükseklik enerjiyle orantılı
};
S["fiz12-enerji-kuvvet-yol-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return alan([[0, s.x1, s.F0, s.F0], [s.x1, s.x2, s.F0, 0]], s.x2);
  if (k === 2) return alan([[0, s.x1, 0, s.F0], [s.x1, s.x2, s.F0, s.F0]], s.x2);
  if (k === 3) return alan([[0, s.x1, s.F1, s.F1], [s.x1, s.x2, s.F2, s.F2]], s.x2);
  if (k === 4) return alan([[0, s.x1, 0, s.F0], [s.x1, s.x2, s.F0, 0]], s.x2);
  return alan([[0, s.x1, s.F1, s.F1], [s.x1, s.x2, -s.F2, -s.F2]], s.x2);
};
S["fiz12-enerji-kuvvet-yol-hiz-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hiz(s.m, alan([[0, s.x1, 0, s.F0], [s.x1, s.x2, s.F0, 0]], s.x2));
  if (k === 2) return hiz(s.m, Ek(s.m, s.v0) + alan([[0, s.x1, s.F1, s.F1], [s.x1, s.x2, s.F2, s.F2]], s.x2));
  if (k === 3) return hiz(s.m, alan([[0, s.x1, s.F0, s.F0], [s.x1, s.x2, s.F0, 0]], s.x2) - s.fs * s.x2);
  if (k === 4) { // hız en büyükken kinetik enerji en büyük: alanın en büyük olduğu yeri tara
    const p = [[0, 1.5 * s.x1, s.F0, -s.F0 / 2]]; let best = 0; for (let i = 1; i <= 600; i++) best = Math.max(best, alan(p, (1.5 * s.x1 * i) / 600)); return hiz(s.m, best);
  }
  // fren bölgesi sonsuz uzunlukta; toplam alanın sıfırlandığı konum
  return kok((X) => alan([[0, s.x1, s.F0, s.F0], [s.x1, 1e3, -s.F1, -s.F1]], X), s.x1, 1e3);
};

module.exports = S;
