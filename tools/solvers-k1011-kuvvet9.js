// Bağımsız çözücüler — k1011 açık uçlu, 9. sınıf kuvvet. Kalıp formüllerini kopyalamaz: kuvvetler işaretli
// listeler ya da bileşen çiftleri olarak yeniden kurulup toplanır; ağırlık tablosu yeniden üretilip eğimle
// çekim ivmesi bulunur; açılı bileşkeler kosinüs kuralıyla, ip gerilmeleri düşey dengeden hesaplanır.
"use strict";
const S = {};
const topla = (l) => l.reduce((a, b) => a + b, 0);
const egim = (pts) => { const n = pts.length, mx = topla(pts.map((p) => p[0])) / n, my = topla(pts.map((p) => p[1])) / n; let sxy = 0, sxx = 0; for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; } return sxy / sxx; };
const vek = (L) => L.reduce((a, v) => [a[0] + v[0], a[1] + v[1]], [0, 0]);
const der = (d) => (d * Math.PI) / 180;

// --- karşıt gruplar: sağ (+) ve sol (−) kuvvetler işaretli liste ---
const kuvvetler = (s) => [s.b1, s.b2, s.b3, -s.a1, -s.a2, -s.a3];
S["yazili-kuvvet-k1011-karsit-gruplar"] = { parts: {
  0: (s) => -topla(kuvvetler(s).filter((x) => x < 0)),
  1: (s) => Math.abs(topla(kuvvetler(s))),
  3: (s) => { const l = kuvvetler(s); l[0] = s.kurgu === 5 ? 0 : -l[0]; return Math.abs(topla(l)); },
} };

// --- gök cismi: tablo (m, G) yeniden üretilir, eğim g'dir ---
const tablo = (s) => [1, 2, 3, 4, 5].map((i) => [0.2 * i, 0.2 * i * s.g]);
S["yazili-kuvvet-k1011-gok-cismi-agirlik"] = { parts: {
  0: (s) => egim(tablo(s)),
  1: (s) => s.Mx * egim(tablo(s)),
  2: (s) => s.Mx * egim([[1, 9.8], [2, 19.6]]),
} };

// --- temel kuvvet tablosu: elektromanyetik kuvvet 100 katına çıkar ---
S["yazili-kuvvet-k1011-temel-kuvvet-tablosu"] = { parts: { 0: (s) => topla(Array(100).fill(s.Fe)) } };

// --- mıknatısla kaldırma: g = 10 N/kg, kütle gram → kg ---
S["yazili-kuvvet-k1011-miknatis-kaldirma"] = { parts: {
  0: (s) => (s.m / 1000) * 10,
  1: (s) => topla(Array(s.n).fill((s.m / 1000) * 10)),
  2: (s) => { let k = 0, w = 0; const hedef = s.n * s.m; while (w + s.m2 <= hedef + 1e-9) { w += s.m2; k++; } return k; },
} };

// --- eğik çekme: kuvvet vektörü bileşenlerine ayrılır ---
const egik = (s) => [s.F * s.c, s.F * s.sn];
S["yazili-kuvvet-k1011-egik-cekme-bilesen"] = { parts: {
  0: (s) => egik(s)[0],
  1: (s) => egik(s)[1],
  2: (s) => Math.hypot(...egik(s)) - egik(s)[0],
} };

// --- ızgara: üç vektörün kare bileşenleri toplanır ---
const izg = (s) => vek([[s.x1, s.y1], [s.x2, s.y2], [s.x3, s.y3]]);
S["yazili-kuvvet-k1011-izgara-uc-uca"] = { parts: {
  0: (s) => s.k * izg(s)[0],
  1: (s) => s.k * izg(s)[1],
  2: (s) => s.k * Math.hypot(...izg(s)),
} };

// --- açı-bileşke tablosu: 0°, 180° ve 90° için vektör toplamı ---
const iki = (s, aci) => s.k * Math.hypot(...vek([[s.a, 0], [s.b * Math.cos(der(aci)), s.b * Math.sin(der(aci))]]));
S["yazili-kuvvet-k1011-aci-bileske-tablosu"] = { parts: { 0: (s) => iki(s, 0), 1: (s) => iki(s, 180), 2: (s) => iki(s, 90) } };

// --- iki iple asma: düşey denge 2·T·cosθ = m·g (g = 10 N/kg) ---
const ip = (s) => (s.m * 10) / (2 * s.c);
S["yazili-kuvvet-k1011-iki-ip-asma"] = { parts: {
  0: (s) => s.m * 10, 1: (s) => ip(s) * s.c, 2: (s) => ip(s), 3: (s) => ip(s) * Math.sqrt(1 - s.c * s.c),
} };

// --- bilinmeyen kuvvet: doğu (+), batı (−); denge için X = −(bilinenlerin toplamı) ---
const bil = (s) => [s.F1, -s.F2, s.F3];
S["yazili-kuvvet-k1011-bilinmeyen-kuvvet"] = { parts: {
  0: (s) => Math.abs(topla(bil(s))),
  2: (s) => { const X = -topla(bil(s)); const l = bil(s); l[0] = -l[0]; return Math.abs(topla(l) + X); },
  3: (s) => Math.abs(topla(bil(s))),
} };

// --- ölçekli çizim: 60°'lik iki kuvvet, bileşke kosinüs kuralıyla ---
S["yazili-kuvvet-k1011-olcekli-cizim"] = { parts: {
  0: (s) => s.a * s.k, 1: (s) => s.b * s.k,
  2: (s) => s.k * Math.sqrt(s.a ** 2 + s.b ** 2 + 2 * s.a * s.b * Math.cos(der(60))),
  3: (s) => s.k * Math.hypot(...vek([[s.a, 0], [s.b, 0]])),
} };

module.exports = S;
