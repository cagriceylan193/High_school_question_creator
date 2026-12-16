// Bağımsız çözücüler — k1011 açık uçlu, 12. sınıf vektör/denge. Kalıp formüllerini kopyalamaz: düğüme etki eden
// kuvvetler gerçek trigonometrik değerlerle bileşen olarak kurulur, denge denklemleri doğrusal sistem olarak
// çözülür; açılar sayısal aramayla, tablolu soruda ağırlık doğrusal uydurmanın eğimiyle bulunur.
"use strict";
const S = {};
const der = (d) => (d * Math.PI) / 180;
const vek = (L) => L.reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
const boy = (v) => Math.hypot(v[0], v[1]);
// Ders kitabı değerleri: sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8 (çeyrek döndürmeyle her bölgeye taşınır)
const sc = (a) => {
  a = ((a % 360) + 360) % 360;
  const q = Math.floor(a / 90 + 1e-9), r = Math.round((a - 90 * q) * 1e6) / 1e6, b = { 37: [0.6, 0.8], 53: [0.8, 0.6] }[r];
  if (!b) return [Math.sin(der(a)), Math.cos(der(a))];
  let [sn, c] = b;
  for (let i = 0; i < q; i++) [sn, c] = [c, -sn];
  return [sn, c];
};
const SIN = (a) => sc(a)[0], COS = (a) => sc(a)[1];
const kutup = (F, aci) => [F * COS(aci), F * SIN(aci)];
// 2×2 doğrusal sistem: [p q; r t]·[x y] = [u w]
const coz2 = (p, q, r, t, u, w) => { const D = p * t - q * r; return [(u * t - q * w) / D, (p * w - u * r) / D]; };
// [a, b] aralığında f'nin sıfırını ikiye bölmeyle bul
const bol = (fn, a, b) => { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (fn(a) * fn(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
const egim = (pts) => { const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n; let sxy = 0, sxx = 0; for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; } return sxy / sxx; };

// --- iki ip (37° ve 53°): yatay ve düşey denge denklemleri ---
const ikiIp = (s) => { const W = s.m * 10; return coz2(COS(37), -COS(53), SIN(37), SIN(53), 0, W); };
S["yazili-vektor-k1011-iki-ip-dik"] = { parts: {
  0: (s) => boy(vek([kutup(ikiIp(s)[0], 180 - 37), kutup(ikiIp(s)[1], 53)])),
  1: (s) => ikiIp(s)[0],
  2: (s) => ikiIp(s)[1],
} };

// --- kuvvet masası: asılı kütleler (g) → kuvvet; F₃ = −(F₁ + F₂) ---
const masa = (s) => { const F1 = [s.a * s.s / 1000 * 10, 0], F2 = [0, s.b * s.s / 1000 * 10]; return vek([F1, F2]).map((x) => -x); };
S["yazili-vektor-k1011-kuvvet-masasi"] = { parts: {
  0: (s) => s.a * s.s * 10 / 1000,
  1: (s) => boy(masa(s)) / 10 * 1000,
  2: (s) => { const F3 = masa(s); let a = Math.atan2(F3[1], F3[0]) * 180 / Math.PI; return a < 0 ? a + 360 : a; },
} };

// --- eğik düzlem: eğim boyunca / dik denge; yatay ip için 2×2 sistem ---
S["yazili-vektor-k1011-egik-ip"] = { parts: {
  0: (s) => s.m * 10 * SIN(s.aci),
  1: (s) => s.m * 10 * COS(s.aci),
  // bilinmeyenler T (yatay) ve N: x: T − N·sin = 0, y: N·cos − W = 0
  2: (s) => coz2(1, -SIN(s.aci), 0, COS(s.aci), 0, s.m * 10)[0],
  3: (s) => coz2(1, -SIN(s.aci), 0, COS(s.aci), 0, s.m * 10)[1],
} };

// --- yatay çekilen sarkaç: tablo yeniden kurulur, F'nin d/h'ye göre eğimi ağırlıktır ---
const sarkacTablo = (s) => [[7, 24], [15, 20], [20, 15]].map(([d, h]) => [d / h, s.W * d / h]);
S["yazili-vektor-k1011-yatay-sarkac"] = { parts: {
  0: (s) => egim(sarkacTablo(s)),
  1: (s) => egim(sarkacTablo(s)) / 10,
  2: (s) => { const G = egim(sarkacTablo(s)); return boy([G * 20 / 15, G]); },
  3: (s) => egim(sarkacTablo(s)) * Math.tan(der(45)),
} };

// --- çubuk-ip askısı: uçtaki düğümde T ve çubuk kuvveti C için 2×2 sistem ---
const askı = (s) => coz2(COS(s.aci), -1, SIN(s.aci), 0, 0, s.m * 10);
S["yazili-vektor-k1011-cubuk-ip"] = { parts: {
  0: (s) => askı(s)[0],
  1: (s) => askı(s)[1],
  3: (s) => s.Tmax * SIN(s.aci) / 10,
} };

// --- kapalı kuvvet üçgeni: açı, |F₁ + F₂| = F₃ olacak biçimde sayısal aramayla ---
const ucgenAci = (s) => bol((t) => boy(vek([kutup(s.a * s.k, 0), kutup(s.b * s.k, t)])) - s.c * s.k, 0.001, 179.999);
S["yazili-vektor-k1011-kapali-ucgen"] = { parts: {
  0: (s) => boy(vek([kutup(s.a * s.k, 0), kutup(s.b * s.k, ucgenAci(s))])),
  1: (s) => ucgenAci(s),
  2: (s) => { const t = ucgenAci(s), F2 = kutup(s.b * s.k, t), F3 = vek([kutup(s.a * s.k, 0), F2]).map((x) => -x); return boy(vek([F2, F3])); },
} };

// --- ölçüm denetimi: okunan değerlerden bileşen toplamları ---
const okunan = (s) => [kutup(5 * s.u * COS(s.aci), 0), kutup(5 * s.u * SIN(s.aci) + s.e, 90), kutup(5 * s.u, 180 + s.aci)];
S["yazili-vektor-k1011-olcum-denetim"] = { parts: {
  0: (s) => vek(okunan(s))[0],
  1: (s) => vek(okunan(s))[1],
  3: (s) => -kutup(5 * s.u, 180 + s.aci)[1],
} };

// --- iki makara: düğümde 2T·sinθ = m·g, θ ikiye bölmeyle ---
const sehimAci = (s) => bol((t) => 2 * s.M * 10 * SIN(t) - s.m * 10, 0, 90);
S["yazili-vektor-k1011-makara-sehim"] = { parts: {
  0: (s) => s.M * 10,
  1: (s) => sehimAci(s),
  2: (s) => (s.d / 2) * SIN(sehimAci(s)) / COS(sehimAci(s)),
  3: (s) => bol((m) => 2 * s.M * 10 * SIN(90) - m * 10, 0, 10 * s.M),
} };

// --- 120° üç ip: kutupsal vektör toplamları ---
S["yazili-vektor-k1011-uc-ip-120"] = { parts: {
  0: (s) => boy(vek([kutup(s.F, 90), kutup(s.F, 210)])),
  2: (s) => boy(vek([kutup(s.F, 90), kutup(s.F, 210)])),
  3: (s) => boy(vek([kutup(s.F, 60), kutup(s.F, 120)])),
} };

module.exports = S;
