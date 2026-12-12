// Bağımsız çözücüler — aile-26 (#35). Kalıp formüllerini kopyalamaz: basınçları SI birimleriyle derinlikten,
// seviyeleri hacim/basınç dengesini sayısal çözerek, kuvvetleri işaretli toplamla yeniden kurar.
"use strict";
const S = {};
const g = 10;
const cm2 = 1e-4, SU = 1000;
const P = (d, hcm) => d * g * hcm / 100; // sıvı basıncı (Pa), h cm
// f(x) = 0 kökü, [lo, hi] aralığında ikiye bölme
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const kuvvetToplam = (list) => list.reduce((t, [yon, F]) => t + yon * F, 0); // yon: +1 / −1

S["fiz9-basinc-kademeli-kap-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return P(SU, s.h1 + s.h2) * s.A1 * cm2;
  if (k === 2) { const G = SU * (s.A1 * s.h1 + s.A2 * s.h2) * 1e-6 * g, F = P(SU, s.h1 + s.h2) * s.A1 * cm2; return G - F; }
  if (k === 3) return (s.mk + SU * (s.A1 * s.h1 + s.A2 * s.h2) * 1e-6) * g;
  if (k === 4) { const p = s.F / (s.A1 * cm2), H = p / (800 * g) * 100; return H - s.h1; }
  return P(SU, s.h2) * (s.A1 - s.A2) * cm2;
};

S["fiz9-basinc-u-boru-seviye-zor"] = (s) => {
  const k = s.kurgu;
  // sol koldaki sınır x kadar iner, sağdaki yüzey z kadar çıkar (z = x·Asol/Asag); sınır hizasında basınç eşitliği
  const yukselme = (dY, h, dX, oran) => kok((x) => dY * h - dX * (x + x * oran), 0, h);
  if (k === 1) return yukselme(1, s.h, 13.6, 1);
  if (k === 2) { const x = yukselme(0.8, s.h, 1, 1); return s.h - 2 * x; }
  if (k === 3) { const y = yukselme(0.8, s.h, 1, 1 / s.k); return y / s.k; }
  if (k === 4) return kok((d) => d * s.h - 1 * 2 * s.x, 0, 5);
  const x = yukselme(0.8, s.h, 1.2, 1); return 1200 * g * x / 100;
};

S["fiz9-basinc-birlesik-musluk-zor"] = (s) => {
  const k = s.kurgu;
  // ortak seviye: K'deki son yükseklik H için hacim dengesi (L'nin tabanı K'ninkinden e cm yüksek)
  const ortak = (A1, h1, A2, h2, e) => kok((H) => A1 * H + A2 * Math.max(0, H - e) - (A1 * h1 + A2 * h2), 0, 1000);
  if (k === 1) return ortak(s.A1, s.h1, s.A2, s.h2, 0);
  if (k === 2) return P(SU, s.h1) - P(SU, ortak(s.A1, s.h1, s.A2, s.h2, 0));
  if (k === 3) return s.A1 * (s.h1 - ortak(s.A1, s.h1, s.A2, s.h2, 0)) / 1000;
  if (k === 4) return P(SU, ortak(s.A1, s.h1, s.n * s.A1, 0, 0));
  return ortak(s.A1, s.h1, s.A2, s.h2, s.d);
};

S["fiz9-kuvvet-denge-bilinmeyen-kolay"] = (s) => {
  const k = s.kurgu;
  // bilinmeyen kuvvet, bilinenlerin işaretli toplamını sıfırlar (+ yukarı/doğu)
  if (k === 1) return Math.abs(kuvvetToplam([[1, s.L], [-1, s.G]]));
  if (k === 2) return Math.abs(kuvvetToplam([[1, s.F1], [1, s.F2], [-1, s.F3]]));
  if (k === 3) return Math.abs(kuvvetToplam([[-1, s.m * g]])) / 2;
  if (k === 4) return Math.abs(kuvvetToplam([[-1, s.Fh], [-1, s.Fy]]));
  return Math.abs(kuvvetToplam([[-1, s.m * g], [-1, s.F]]));
};

S["fiz9-kuvvet-tepki-yuzey-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return -kuvvetToplam([[-1, s.m * g], [1, s.F]]);
  if (k === 2) return -kuvvetToplam([[-1, s.m * g], [-1, s.F]]);
  if (k === 3) return -kuvvetToplam([[-1, s.m1 * g], [-1, s.m2 * g]]);
  if (k === 4) return -kuvvetToplam([[-1, s.M * g], [1, s.F]]);
  return kuvvetToplam([[1, s.N], [1, s.T]]);
};

S["fiz9-kuvvet-statik-surtunme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const fmax = 0.5 * s.m * g; return s.F <= fmax ? s.F : fmax; }
  if (k === 2) return s.mu * s.m * g;
  if (k === 3) return s.m * g; // düşey denge; yatay F sürtünmeyi belirlemez
  if (k === 4) return Math.round(s.F0 / (s.m * g) * 1e6) / 1e6;
  const mu = s.F1 / (s.m1 * g); return mu * (s.m1 + s.m2) * g;
};

module.exports = S;
