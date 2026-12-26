// Bağımsız çözümler: questions/fizik-12-enerji-yay.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};
void g;
// Doğrusal yay: grafikteki iki noktadan geçen doğru; aranan nicelik ikiye bölmeyle bulunur
const dogru = (x1, y1, x2, y2) => (x) => y1 + (y2 - y1) * (x - x1) / (x2 - x1);
const yaySabiti = (boy, F) => kok((k) => k * Math.abs(boy(F) - boy(0)) / 100 - F, 1e-3, 1e7); // boy(F) cm, F N
S["fiz12-enerji-boy-grafik-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return yaySabiti(dogru(0, s.L0, s.F, s.L1), 1);
    case 2: return yaySabiti(dogru(0, s.L0, s.F, s.L1), 100);
    case 3: return yaySabiti((F) => kok((L) => dogru(s.L0, 0, s.L1, s.F)(L) - F, s.L0 - 1, 1e5), 5);
    case 4: return yaySabiti(dogru(0, s.d0, s.m1 * g, s.d1), 1);
    default: return yaySabiti(dogru(s.m1 * g, s.La, s.m2 * g, s.Lb), 10);
  }
};
S["fiz12-enerji-boy-grafik-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((m) => dogru(0, s.L0, s.F, s.L1)(m / 1000 * g) - s.L2, 0, 1e5);
    case 2: return kok((F) => dogru(0, s.L0, s.F, s.L1)(F) - s.L2, 0, 1e5);
    case 3: return kok((L) => dogru(s.L0, 0, s.L1, s.F)(L) - s.F2, 0, 1e4);
    case 4: return kok((m) => dogru(0, s.d0, s.m1, s.d1)(m) - s.dm, 0, 1e3);
    default: return dogru(s.m1, s.La, s.m2, s.Lb)(0);
  }
};
// Kuvvetin yaptığı iş: F(x) eğrisi altındaki alan, ince dilimlerle (x metre)
const integ = (F, a, b, n = 4000) => { let t = 0; const h = (b - a) / n; for (let i = 0; i < n; i++) t += F(a + (i + 0.5) * h) * h; return t; };
const YAYF = (s) => (L) => dogru(s.L0, 0, s.L1, s.F)(L); // boy L (cm) → kuvvet (N), grafikteki iki noktadan
S["fiz12-enerji-boy-grafik-uygulama-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const sn = { 30: 0.5, 37: 0.6, 53: 0.8 }[s.al]; return kok((L) => YAYF(s)(L) - s.m * g * sn, s.L0, 1e4); }
    case 2: return integ((x) => YAYF(s)(s.L0 - 100 * x), 0, (s.L0 - s.L2) / 100);
    case 3: return integ((x) => YAYF(s)(100 * x), s.La / 100, s.Lb / 100);
    case 4: return kok((d) => dogru(s.d0, 0, s.d1, s.m1 * g)(d) - s.m * g - s.m * s.a, s.d0, 1e3);
    default: { const L = (F) => dogru(s.m1 * g, s.La, s.m2 * g, s.Lb)(F), son = L(s.M * g); return integ((x) => kok((F) => L(F) - 100 * x, 0, 1e5), L(0) / 100, son / 100, 400); }
  }
};
S["fiz12-enerji-boy-grafik-acik"] = { parts: {
  0: (s) => s.kurgu === 4 ? dogru(0, s.d0, s.m1, s.d1)(1) - s.d0 : s.kurgu === 5 ? yaySabiti(dogru(s.m1 * g, s.La, s.m2 * g, s.Lb), 10) : Math.abs(YAYF(s)(s.L0 + 1) - YAYF(s)(s.L0)) * 100,
  1: (s) => [0, () => YAYF(s)(s.L2) / g * 1000, () => YAYF(s)(s.L2), () => YAYF(s)(s.L2), () => yaySabiti(dogru(0, s.d0, s.m1 * g, s.d1), 1), () => dogru(s.m1, s.La, s.m2, s.Lb)(0)][s.kurgu](),
  2: (s) => [0, () => 1000 * integ((x) => YAYF(s)(100 * x), s.L0 / 100, s.L2 / 100), () => integ((x) => YAYF(s)(s.L0 - 100 * x), 0, (s.L0 - s.L2) / 100), () => integ((x) => YAYF(s)(100 * x), s.L0 / 100, s.L2 / 100),
    () => { const F = (d) => dogru(s.d0, 0, s.d1, s.m1 * g)(d), d = kok((q) => F(q) - s.m * g, s.d0, 1e3); return integ((x) => F(100 * x), s.d0 / 100, d / 100); },
    () => kok((m) => dogru(s.m1, s.La, s.m2, s.Lb)(m + s.mk) - s.Lm, 0, 1e4)][s.kurgu](),
} };
// Parçalı doğrusal F(x) ve altındaki alan (sayısal); ölçek: x'in metreye çevrilmesi
const parca = (pts) => (x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0] || i === pts.length - 1) { const [a, fa] = pts[i - 1], [b, fb] = pts[i]; return fa + (fb - fa) * (x - a) / (b - a); } return 0; };
const alan = (pts, olcek, son) => { let t = 0; const F = parca(pts), u = son === undefined ? pts[pts.length - 1][0] : son; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1][0], b = Math.min(pts[i][0], u); if (b > a) t += integ((x) => F(x), a + 1e-12, b, 50); } return t * olcek; };
S["fiz12-enerji-kuvvet-uzama-alan-kolay"] = (s) => [0, () => alan([[0, 0], [s.a, s.F], [s.b, s.F]], 0.01), () => alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01), () => alan([[0, s.F0], [s.x1, s.F1]], 0.01),
  () => alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01) - alan([[0, 0], [s.a, s.F1]], 0.01), () => alan([[0, 0], [s.c, s.F3], [s.b, s.F2]], 0.001)][s.kurgu]();
S["fiz12-enerji-kuvvet-uzama-alan-ters-orta"] = (s) => [0, () => kok((F) => alan([[0, 0], [s.a, F], [s.b, F]], 0.01) - s.E, 0, 1e5), () => kok((F) => alan([[0, 0], [s.a, s.F1], [s.b, F]], 0.01) - s.E, 0, 1e5), () => kok((F) => alan([[0, F], [s.x1, s.F1]], 0.01) - s.E, 0, 1e5),
  () => kok((x) => alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01, x) - s.E, 1e-6, s.b), () => kok((F) => alan([[0, 0], [s.b, F]], 0.001) * s.p / 100 - s.Eg, 0, 1e6)][s.kurgu]();
const surat = (E, m) => kok((v) => m * v * v / 2 - E, 0, 1e4); // E joule, m kg
S["fiz12-enerji-kuvvet-uzama-alan-donusum-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return surat(alan([[0, 0], [s.a, s.F1], [s.b, s.F1], [s.c, s.F2]], 0.01) * s.p / 100, s.m / 1000);
    case 2: { const E = alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01) * s.p / 100; return kok((h) => s.m / 1000 * g * h - E, 0, 1e4); }
    case 3: return 100 * surat(1000 * alan([[0, s.F0], [s.x1, s.F1]], 0.01), 1000 * s.M);
    case 4: { const E = alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01); return kok((h) => s.m * g * (h + s.b) / 100 - E, -100, 1e5); }
    default: { const al = alan([[0, 0], [s.b, s.F2]], 0.001), ver = alan([[0, 0], [s.c, s.F3], [s.b, s.F2]], 0.001); let Q = 0; for (let i = 0; i < s.n; i++) Q += al - ver; return Q / 60; }
  }
};
S["fiz12-enerji-kuvvet-uzama-alan-acik"] = { parts: {
  0: (s) => [0, () => alan([[0, 0], [s.a, s.F], [s.b, s.F]], 0.01), () => alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01), () => alan([[0, s.F0], [s.x1, s.F1]], 0.01), () => s.F1 / (s.a / 100), () => alan([[0, 0], [s.b, s.F2]], 0.001)][s.kurgu](),
  1: (s) => [0, () => surat(alan([[0, 0], [s.a, s.F], [s.b, s.F]], 0.01) * s.p / 100, s.m / 1000), () => surat(alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01) * s.p / 100, s.m / 1000), () => 100 * surat(1000 * alan([[0, s.F0], [s.x1, s.F1]], 0.01), 1000 * s.M),
    () => { const F = parca([[0, 0], [s.a, s.F1], [s.b, s.F2]]); return (F(s.a + 0.8) - F(s.a + 0.3)) / 0.005; }, () => alan([[0, 0], [s.c, s.F3], [s.b, s.F2]], 0.001)][s.kurgu](),
  2: (s) => [0, () => { const E = alan([[0, 0], [s.a, s.F], [s.b, s.F]], 0.01) * s.p / 100; return kok((F) => F * s.s / 100 - E, 0, 1e6); }, () => surat(alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01) * s.p / 100, 4 * s.m / 1000), () => alan([[0, s.F0], [s.x1, s.F1]], 0.01, s.x1 / 2),
    () => alan([[0, 0], [s.a, s.F1], [s.b, s.F2]], 0.01), () => { const al = alan([[0, 0], [s.b, s.F2]], 0.001); return 100 * (1 - alan([[0, 0], [s.c, s.F3], [s.b, s.F2]], 0.001) / al); }][s.kurgu](),
} };
// Potansiyel enerji grafiği: kuvvet = −dE/dx; kinetik enerji bu kuvvetin işi olarak sayısal integralle bulunur
S["fiz12-enerji-potansiyel-grafik-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: { const c = Math.sqrt(s.E1 / s.E2); return integ((x) => 2 * s.E2 * x, c, 1, 400); } // F = 2E₂x (birim uzama)
    case 2: { const xL = Math.sqrt(s.EK / s.EL); return integ((x) => 2 * s.EK / x ** 3, 1, xL, 4000); }
    case 3: return (s.EK - s.EL) - (s.EM - s.EL); // önce çukura iniş, sonra tepeye çıkış
    case 4: { const v2 = 2 * g * (s.h1 - s.h0); return s.m * v2 / 2; }
    default: return kok((T) => s.E3 + T - s.E2, 0, 1e6);
  }
};
S["fiz12-enerji-potansiyel-grafik-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((E) => Math.sqrt(2 * Math.max(E - s.E1, 0) / s.m) * 100 - s.u, s.E1, 1e4);
    case 2: return kok((m) => m / 1000 * (s.u / 100) ** 2 / 2 * 1000 - (s.EK - s.EL), 0, 1e6);
    case 3: return kok((v) => s.EK * 1000 + s.m * v * v / 2 - s.EM * 1000, 0, 1e4);
    case 4: return (dogru(s.h0, s.E0, s.h1, s.E1)(s.h0 + 1) - s.E0) / g; // 1 m yükselince artan enerji = m·g
    default: return kok((E) => E + s.W - s.T - s.E3, 0, 1e6);
  }
};
const hizi = (E, m) => kok((v) => m * v * v / 2 - E, 0, 1e4); // E joule, m kg → m/s
S["fiz12-enerji-potansiyel-grafik-iki-adim-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((v) => s.m * (s.u / 100) ** 2 - s.m * (v / 100) ** 2 - 2 * s.E1, 0, s.u);
    case 2: { const mm = kok((m) => m * (s.a / 100) ** 2 / 2 - (s.EK - s.EL) / 1000, 0, 1e3); return 100 * hizi((s.EK - s.EM) / 1000, mm); } // önce kütle, sonra sürat
    case 3: return kok((F) => 1000 * s.EK - F * s.s - 1000 * s.EM - s.m * s.u * s.u / 2, 0, 1e5);
    case 4: { const G = (s.E1 - s.E0) / (s.h1 - s.h0); return integ(() => G, s.hl, s.h1, 100); } // en alttan en üste çıkarken çekime karşı yapılan iş
    default: return kok((T) => s.E3 + T - s.E1 - s.W, 0, 1e6);
  }
};
S["fiz12-enerji-potansiyel-grafik-acik"] = { parts: {
  0: (s) => [0, () => { const c = Math.sqrt(s.E1 / s.E2); return integ((x) => 2 * s.E2 * x, c, 1, 400); }, () => integ((x) => 2 * s.EK / x ** 3, 1, Math.sqrt(s.EK / s.EL), 4000), () => s.EK + s.m * s.u * s.u / 2 / 1000, () => s.B * (2 * g * (s.h1 - s.h0)) / 2, () => kok((W) => s.E1 + W - s.E2, 0, 1e6)][s.kurgu](),
  1: (s) => [0, () => 100 * hizi(s.E2, s.m), () => 100 * hizi((s.EK - s.EL) / 1000, s.m / 1000), () => Math.sqrt(s.u * s.u + 2000 * (s.EK - s.EL) / s.m), () => (dogru(s.h0, s.E0, s.h1, s.E1)(s.h0 + 1) - s.E0) / g, () => kok((T) => s.E3 + T - s.E2, 0, 1e6)][s.kurgu](),
  2: (s) => [0, () => 100 * hizi(s.E1, s.m), () => 100 * hizi(s.EK / 1000, s.m / 1000), () => hizi(1000 * (s.EM - s.EK), s.m), () => Math.sqrt(2 * g * (s.h1 - s.h0)), () => kok((m) => m * g * s.hc / 100 - s.E1, 0, 1e5)][s.kurgu](),
} };

module.exports = S;
