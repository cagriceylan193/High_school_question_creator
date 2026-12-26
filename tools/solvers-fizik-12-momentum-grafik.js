// Bağımsız çözümler: questions/fizik-12-momentum-grafik.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};
void g;
// Net kuvvet zamana göre küçük adımlarla toplanır (16800 = 16·15·7·10: kırılma anları adım sınırına düşer; hareketin sayısal çözümü); ters sorularda kökü aranır.
const hareket = (Fnet, m, T, n = 16800) => { let v = 0; const h = T / n; for (let i = 0; i < n; i++) v += Fnet((i + 0.5) * h) / m * h; return v; };
const F_ = { // kuvvet–zaman grafikleri
  1: (s) => () => s.F, 2: (s) => (t) => (t < s.t1 ? s.F1 : s.F2), 3: (s) => (t) => s.F1 + (s.F2 - s.F1) * t / s.t1, 4: (s) => (t) => (t < s.t1 ? s.T1 : s.T2),
  5: (s) => (t) => (t < s.t1 ? s.F1 : s.F1 + (s.F2 - s.F1) * (t - s.t1) / (s.t2 - s.t1)),
};
const sonHiz = (s, k) => {
  const F = F_[k](s);
  if (k === 1) return hareket((t) => F(t) - s.m * g, s.m, s.t1, 2000);
  if (k === 2) return hareket((t) => F(t) - s.m * g, s.m, s.t2);
  if (k === 3) return hareket((t) => F(t) - s.f, s.m, s.t1, 2000);
  if (k === 4) { const m = s.T2 / g; return hareket((t) => F(t) - m * g, m, s.t1, 2000); }
  return hareket((t) => 1000 * (F(t) - s.R), 1000 * s.m, s.t2);
};
S["fiz12-momentum-net-itme-kolay"] = (s) => sonHiz(s, s.kurgu);
S["fiz12-momentum-net-itme-ters-orta"] = (s) => {
  const N = (ek) => Object.assign({}, s, ek);
  switch (s.kurgu) {
    case 1: return 1000 * kok((t) => sonHiz(N({ t1: t }), 1) - s.u, 1e-6, 10);
    case 2: return kok((F2) => sonHizHizli(N({ F2 })) - s.u, 0, 1e3);
    case 3: return kok((f) => sonHiz(N({ f }), 3) - s.u, 0, 1e4);
    case 4: return kok((T1) => sonHiz(N({ T1 }), 4) - s.u, s.T2, 1e6);
    default: return (s.F1 * s.t2 - (s.F1 - s.F2) * (s.t2 - s.t1) / 2 - s.R * s.t2) / s.u; // dikdörtgen − kesilen üçgen
  }
};
const sonHizHizli = (s) => s.t1 * (s.F1 / s.m - g) + (s.t2 - s.t1) * (s.F2 / s.m - g); // iki evrede ivmeyle
// Net kuvvet sabitken durma/yükselme: hız sıfırlanana dek geçen süre ve alınan yol, ortalama hızla
const durma = (v, a) => ({ t: v / a, x: v * v / a - a * (v / a) ** 2 / 2 });
S["fiz12-momentum-net-itme-iki-evre-zor"] = (s) => {
  const v = sonHiz(s, s.kurgu);
  switch (s.kurgu) {
    case 1: return 100 * durma(v, g).x;
    case 2: return s.t2 + durma(v, g).t;
    case 3: return durma(v, s.f / s.m).x;
    case 4: { const m = s.T2 / g; return kok((T) => v + (T / m - g) * s.t3, 0, 1e6); }
    default: return kok((F) => v - (F + s.R) / s.m * s.tb, 0, 1e6);
  }
};
S["fiz12-momentum-net-itme-acik"] = { parts: {
  0: (s) => [0, () => s.m * sonHiz(s, 1), () => s.m * (sonHiz(s, 2) + g * s.t2), () => s.m * sonHiz(s, 3) + s.f * s.t1, () => s.T2 / g, () => s.m * sonHiz(s, 5) + s.R * s.t2][s.kurgu](),
  1: (s) => sonHiz(s, s.kurgu),
  2: (s) => { const v = sonHiz(s, s.kurgu); return [0, () => durma(v, g).t, () => durma(v, g).x, () => durma(v, s.f / s.m).t, () => { const m = s.T2 / g; return kok((T) => v + (T / m - g) * s.t3, 0, 1e6); }, () => durma(v, s.R / s.m).t][s.kurgu](); },
} };

module.exports = S;
