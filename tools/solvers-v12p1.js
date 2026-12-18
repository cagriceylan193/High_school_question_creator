// Bağımsız çözümler: questions/fizik-12-v12p1.js (#195).
// Denge soruları kuvvet vektörlerinin x ve y bileşenleriyle kurulur; iki bilinmeyen büyüklük 2×2 doğrusal denklem
// sisteminden (Cramer) bulunur; en büyük yük ve ters sorular ikiye bölmeyle kök aranarak çözülür. Kareli düzlemde
// vektörler bileşen bileşen toplanır. BHH'de önce k ve m (ya da L ve g) somut değerlerle kurulup periyot yeniden
// hesaplanır; EM sinyal süreleri SI birimlerinde yol / hız ile bulunur. Kalıptaki kapalı formüller kopyalanmaz. g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
// Bilinen kuvvetler K = [[x, y], ...] ve iki bilinmeyen doğrultu u, v (birim vektör) → büyüklükler [p, q] (p·u + q·v + ΣK = 0)
const denge = (K, u, v) => {
  const bx = -K.reduce((t, k) => t + k[0], 0), by = -K.reduce((t, k) => t + k[1], 0);
  const D = u[0] * v[1] - u[1] * v[0];
  return [(bx * v[1] - by * v[0]) / D, (u[0] * by - u[1] * bx) / D];
};
const boy = (x, y) => Math.sqrt(x * x + y * y);

// iki eşit açılı ip: sol ip (−sin, cos), sağ ip (sin, cos), ağırlık (0, −W)
S["fiz12-vektor-simetrik-ip-gerilme-kolay"] = (s) => denge([[0, -s.W]], [-s.s, s.c], [s.s, s.c])[0];
// tek ip (sol üste) + yatay kuvvet (sağa)
S["fiz12-vektor-yatay-kuvvet-denge-kolay"] = (s) => denge([[0, -s.W]], [-s.s, s.c], [1, 0])[1];
// F1 (+x), F2 (+y): üçüncü kuvvet = −(F1 + F2)
S["fiz12-vektor-dengeleyici-kuvvet-kolay"] = (s) => boy(-(s.F1 + 0), -(0 + s.F2));
// eğik düzlem: eğime paralel yukarı (cos, sin), yüzeye dik (−sin, cos)
S["fiz12-vektor-egik-ip-gerilme-kolay"] = (s) => denge([[0, -g * s.m]], [s.c, s.s], [-s.s, s.c])[0];
S["fiz12-vektor-egik-yuzey-tepki-kolay"] = (s) => denge([[0, -g * s.m]], [s.c, s.s], [-s.s, s.c])[1];
// yatay ip (sola) + eğik ip (sağ üste)
S["fiz12-vektor-yatay-egik-ip-kolay"] = (s) => denge([[0, -s.W]], [-1, 0], [s.s, s.c])[1];
// kareli düzlem: bileşenleri topla, tersinin boyu × ölçek
S["fiz12-vektor-izgara-eksik-kuvvet-kolay"] = (s) => s.k * boy(-(s.a1 + s.a2), -(s.b1 + s.b2));
// ip gerilmesi Tm'ye ulaşan kütle (kök)
S["fiz12-vektor-ip-dayanim-max-kutle-kolay"] = (s) => kok((m) => denge([[0, -g * m]], [-s.s, s.c], [s.s, s.c])[0] - s.Tm, 0, 1e5);
// makaralı düzenek: ip gerilmesi uç yükün ağırlığı; düğümdeki ip kuvvetlerinin düşey toplamı ortadaki ağırlığı taşır
S["fiz12-vektor-makara-denge-kutle-kolay"] = (s) => {
  const yukari = (T) => T * s.c + T * s.c; // iki ip parçasının düşey bileşenleri (−sin, cos) ve (sin, cos)
  if (s.kurgu <= 3) return yukari(g * s.m1) / g;
  return kok((m) => yukari(g * m) - g * s.m3, 0, 1e5);
};
// iki halat (−cos, ±sin): harekete paralel bileşenlerin toplamı = direnç
S["fiz12-vektor-iki-halat-direnc-kolay"] = (s) => -([-s.c, s.s][0] * s.T + [-s.c, -s.s][0] * s.T);

// BHH: somut k ve m (ya da g ve L) kurup periyodu yeniden hesapla
const Tyay = (m, k) => 2 * Math.PI * Math.sqrt(m / k);
const Tsar = (L) => 2 * Math.PI * Math.sqrt(L / g);
S["fiz12-bhh-periyot-oran-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const kk = 50, m = kk * Math.pow(s.T1 / (2 * Math.PI), 2); return Tyay(s.n * m, kk); }
  if (k === 2) { const m = 0.3, kk = m / Math.pow(s.T1 / (2 * Math.PI), 2); return Tyay(m, s.n * kk); }
  if (k === 3) { const L = g * Math.pow(s.T1 / (2 * Math.PI), 2); return Tsar(s.n * L); }
  if (k === 4) { const T1 = Tsar(s.L1 / 100); return 100 * kok((L) => Tsar(L) - s.p * T1, 0, 1e3); }
  const kk = 80, m = kk / Math.pow(2 * Math.PI * s.f1, 2); return 1 / Tyay(s.n * m, kk);
};
// EM sinyal: SI'da yol / c
const c = 3e8;
S["fiz12-dalga-em-sinyal-sure-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (2 * s.d * 1e3) / c;
  if (k === 2 || k === 4) return ((s.d * 1e3) / c) * 1e3;
  return (s.d * 1e9) / c;
};
module.exports = S;
