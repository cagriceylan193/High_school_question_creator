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

// ---- 11 enerji zor: Newton yasasıyla ivme bulunur, sonra kinematikle (enerji formülü kullanılmadan) ----
S["fiz11-enerji-makara-iki-cisim-zor"] = (s) => {
  const k = s.kurgu;
  const ivme = (m1, m2, mu) => g * (m2 - mu * m1) / (m1 + m2); // m1 sürtünmeli yüzeyde/karşı tarafta (Atwood: mu = 1)
  if (k === 1) return Math.sqrt(2 * ivme(s.m1, s.m2, 1) * s.h);
  if (k === 2) return Math.sqrt(2 * ivme(s.m1, s.m2, s.mu) * s.h);
  if (k === 3) { const v2 = 2 * ivme(s.m1, s.m2, s.mu) * s.h; return 0.5 * (s.m1 + s.m2) * v2; }
  if (k === 4) return s.v * s.v / (2 * ivme(s.m1, s.m2, 1));
  return kok((m) => 2 * ivme(s.m1, m, 0) * s.h - s.v * s.v, 0.01, 100);
};

S["fiz11-enerji-egik-cikis-donus-zor"] = (s) => {
  const k = s.kurgu, sn = 0.6, cs = 0.8; // sin 37°, cos 37° (soruda verilen)
  const yukari = (mu) => g * (sn + mu * cs), asagi = (mu) => g * (sn - mu * cs);
  if (k === 1) return s.v0 * s.v0 / (2 * yukari(s.mu));
  if (k === 2) { const d = s.v0 * s.v0 / (2 * yukari(s.mu)); return Math.sqrt(2 * asagi(s.mu) * d); }
  if (k === 3) { const d = s.v0 * s.v0 / (2 * yukari(s.mu)); return 2 * s.mu * s.m * g * cs * d; }
  if (k === 4) return Math.round(kok((mu) => s.v0 * s.v0 / (2 * yukari(mu)) - s.d, 0, 2) * 1e6) / 1e6;
  return Math.sqrt(s.v0 * s.v0 - 2 * yukari(s.mu) * s.L);
};

// Zincir: N parçaya bölünmüş zincirin potansiyel enerjisi toplanır (ağırlık merkezi formülü kullanılmaz)
const sarkanU = (lam, uzunluk, N) => { let U = 0; const dl = uzunluk / N; for (let i = 0; i < N; i++) U -= lam * dl * g * (i + 0.5) * dl; return U; };
S["fiz11-enerji-zincir-masa-zor"] = (s) => {
  const k = s.kurgu, N = 4000;
  if (k === 1) { const dU = sarkanU(1 / s.L, s.a, N) - sarkanU(1 / s.L, s.L, N); return Math.sqrt(2 * dU); }
  if (k === 2) return sarkanU(s.m / s.L, s.a, N) - sarkanU(s.m / s.L, s.L, N);
  if (k === 3) { const dU = sarkanU(1 / s.L, s.L / 2, N) - sarkanU(1 / s.L, s.L, N); return Math.sqrt(2 * dU); }
  if (k === 4) return -sarkanU(s.m / s.L, s.a, N);
  const L = s.a + s.b, dU = sarkanU(1 / L, s.a, N) + sarkanU(1 / L, s.b, N) - sarkanU(1 / L, L, N);
  return Math.sqrt(2 * dU);
};

// ---- 10 hareket zor ----
// x = v0·t + a·t²/2 iki ölçümden (t1 sonunda d, t1+t2 sonunda 2d) doğrusal denklem çözümü
const ikiOlcum = (d, t1, t2) => {
  const T = t1 + t2; // d = v0 t1 + a t1²/2 ; 2d = v0 T + a T²/2
  const det = t1 * T * T / 2 - T * t1 * t1 / 2;
  const v0 = (d * T * T / 2 - 2 * d * t1 * t1 / 2) / det, a = (t1 * 2 * d - T * d) / det;
  return { v0, a };
};
S["fiz10-hareket-ardisik-aralik-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 5) {
    const { v0, a } = ikiOlcum(s.d, s.t1, s.t2), vC = v0 + a * (s.t1 + s.t2);
    return vC * vC / (2 * -a);
  }
  const { v0, a } = ikiOlcum(s.d, s.t1, s.t2);
  if (k === 1) return a;
  if (k === 2) return v0;
  if (k === 3) return v0 + a * (s.t1 + s.t2);
  const vC = v0 + a * (s.t1 + s.t2);
  return kok((t) => vC * t + a * t * t / 2 - s.d, 0, 100);
};

S["fiz10-hareket-durak-arasi-en-kisa-zor"] = (s) => {
  const k = s.kurgu;
  const vmax = (D, a1, a2) => kok((v) => v * v / (2 * a1) + v * v / (2 * a2) - D, 0, 1000);
  if (k === 1) return vmax(s.D, s.a1, s.a2);
  if (k === 2) { const v = vmax(s.D, s.a1, s.a2); return v / s.a1 + v / s.a2; }
  if (k === 3) { const ta = s.vL / s.a, xa = s.vL * ta / 2; return 2 * ta + (s.H - 2 * xa) / s.vL; }
  if (k === 4) { const v = vmax(s.D, s.a1, s.a2); return v * v / (2 * s.a1); }
  return s.v * s.v / (2 * s.a1) + s.v * s.v / (2 * s.a2);
};

S["fiz10-hareket-orta-nokta-hiz-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 2) return s.vA + (s.vB - s.vA) * 0.5; // hız zamanla doğrusal
  const L = k === 4 ? s.d : 1, a = (s.vB * s.vB - s.vA * s.vA) / (2 * L);
  const vM = Math.sqrt(s.vA * s.vA + 2 * a * L / 2);
  if (k === 1) return vM;
  if (k === 3) return ((vM - s.vA) / a) / ((s.vB - s.vA) / a);
  if (k === 4) return (s.vB - vM) / a;
  // k5: verilen v_M ve v_B'den başlangıç hızı: eşit yollarda v² eşit artar; v0 aranır
  const vm = Math.sqrt((s.vA * s.vA + s.vB * s.vB) / 2);
  return kok((v0) => (vm * vm - v0 * v0) - (s.vB * s.vB - vm * vm), 0, vm);
};

module.exports = S;
