// questions/fizik-*-aile36.js için bağımsız çözümler (K14 parti 33, aile-36): şablonların kapalı formüllerini kullanmaz;
// noktaları/konumları kurar, vektörleri uç noktalardan hesaplar, hareketi adım adım benzetir. dogruluk.js solvers-*.js'i otomatik yükler.
"use strict";
const S = {};
const D = Math.PI / 180;

// iki vektörün farkı: uç noktaların koordinatlarından (kuyruk + vektör) hesaplanır; kare büyüklüğü u ile çarpılır
S["fiz11-vektor-cikarma-izgara-kolay"] = (s) => {
  const k = s.kurgu;
  let A, B; // [kuyruk x, kuyruk y, uç x, uç y] (y yukarı +)
  if (k === 2) { A = [0, 0, s.ax, s.ay]; B = [-s.bx, -s.by, 0, 0]; } // çarpma: v₁ O'da biter, v₂ O'dan başlar
  else if (k === 4) { A = [10, 10, 10 + s.ax, 10 + s.ay]; B = [-20, 3, -20 + s.bx, 3 + s.by]; }
  else { A = [0, 0, s.ax, s.ay]; B = [0, 0, s.bx, s.by]; }
  const va = [A[2] - A[0], A[3] - A[1]], vb = [B[2] - B[0], B[3] - B[1]];
  return Math.hypot(va[0] - vb[0], va[1] - vb[1]) * s.u;
};

// büyüklük + bir bileşen → öbür bileşen: açıyı bulup (acos) sinüsle hesaplar
S["fiz11-vektor-bilesen-pisagor-kolay"] = (s) => {
  const th = Math.acos(s.a / s.c);
  return s.c * Math.sin(th);
};

// çember yayı: başlangıç ve bitiş noktaları koordinatla kurulur, aradaki uzaklık alınır
S["fiz11-vektor-cember-yer-degistirme-kolay"] = (s) => {
  const a0 = 0.7, a1 = a0 + s.phi * D;
  const P = [s.r * Math.cos(a0), s.r * Math.sin(a0)], Q = [s.r * Math.cos(a1), s.r * Math.sin(a1)];
  return Math.hypot(P[0] - Q[0], P[1] - Q[1]);
};

// ---- atış: hareket dt = 1e-4 s adımlarla benzetilir (g = 10) ----
const G = 10, DT = 1e-4;
// 37° ve 53° için ders kitabı değerleri (sin37 = 0,6), diğerleri tam
const RAD = (a) => (a === 37 ? Math.asin(0.6) : a === 53 ? Math.asin(0.8) : a * D);
// (vx, vy0, y0) → { T (yere varış), ymax, tTop, vxTop, vyTop }
function uc(vx, vy0, y0) {
  let t = 0, y = y0, vy = vy0, ymax = y0, tTop = 0, vyTop = vy0;
  for (let i = 0; i < 4e7; i++) {
    const yn = y + vy * DT - 0.5 * G * DT * DT;
    if (vy > 0 && vy - G * DT <= 0) { ymax = yn + 0; tTop = t + DT; vyTop = vy - G * DT; }
    if (yn <= 0 && t > 0) return { T: t + DT * y / (y - yn), ymax, tTop, vxTop: vx, vyTop };
    y = yn; vy -= G * DT; t += DT;
  }
  return { T: NaN };
}
// tamamlayıcı açı: T₁ ve θ₁ verilir → v₀ bulunur (ikili arama) → 90°−θ₁ ile benzetim
S["fiz11-atis-tamamlayici-aci-kolay"] = (s) => {
  let lo = 1, hi = 200;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; const T = uc(m * Math.cos(RAD(s.th1)), m * Math.sin(RAD(s.th1)), 0).T; if (T < s.T1) lo = m; else hi = m; }
  const v0 = (lo + hi) / 2, th2 = RAD(90 - s.th1);
  return uc(v0 * Math.cos(th2), v0 * Math.sin(th2), 0).T;
};
// tepe yüksekliği H → ilk düşey hız (ikili arama) → toplam süre
S["fiz11-atis-tepe-yuksekligi-ucus-suresi-kolay"] = (s) => {
  let lo = 0.1, hi = 300;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; const r = uc(7, m, 0); if (r.ymax < s.H) lo = m; else hi = m; }
  const vy0 = (lo + hi) / 2;
  return uc(7, vy0, 0).T;
};
// tepe noktasında kinetik enerji: tepe anındaki hız bileşenlerinden
S["fiz11-atis-tepe-kinetik-enerji-kolay"] = (s) => {
  const h0 = s.kurgu === 3 ? 40 : 0;
  const r = uc(s.v * Math.cos(RAD(s.th)), s.v * Math.sin(RAD(s.th)), h0);
  return 0.5 * s.m * (r.vxTop * r.vxTop + r.vyTop * r.vyTop);
};

// ---- manyetizma (kolay) ----
// transformatör: ortak akı değişimi; sarım başına emk = V_p / N_p, ikincil sargı bu emk'nın N_s katını verir
S["fiz11-manyetizma-trafo-gerilim-kolay"] = (s) => {
  const turBasinaEmk = s.Vp / s.Np;
  return s.Ns * turBasinaEmk;
};
// dönen çerçeve: Φ(t) = N·B·A·cos(ωt); emk = −dΦ/dt sayısal türevle, bir periyotta en büyük değer
S["fiz11-manyetizma-jenerator-emk-kolay"] = (s) => {
  const A = s.A * 1e-4, T = 2 * Math.PI / s.w, n = 20000, h = T / n;
  const phi = (t) => s.N * s.B * A * Math.cos(s.w * t);
  let mx = 0;
  for (let i = 0; i < n; i++) { const t = i * h, e = -(phi(t + h / 2) - phi(t - h / 2)) / h; mx = Math.max(mx, Math.abs(e)); }
  return mx;
};
// motor çerçevesi: B +x yönünde; çerçeve xz düzleminde (alana paralel), eksen z. Dört kenarın kuvveti N·I·(dl × B) sayısal toplanır, z eksenine göre tork alınır
S["fiz11-manyetizma-motor-cerceve-tork-kolay"] = (s) => {
  const a = s.a / 100, b = s.b / 100, kenarlar = [[[0, 0], [b, 0]], [[b, 0], [b, a]], [[b, a], [0, a]], [[0, a], [0, 0]]]; // (x,y) düzleminde; alan x yönünde, eksen y yönünde (x = b/2)
  // düzlem: x–y; alan x'e paralel. Kuvvet dl × B yalnız ±z (sayfa dışı); tork ekseni y, x = b/2
  let tork = 0;
  for (const [p, q] of kenarlar) {
    const n = 2000;
    for (let i = 0; i < n; i++) {
      const m = [p[0] + (q[0] - p[0]) * (i + 0.5) / n, p[1] + (q[1] - p[1]) * (i + 0.5) / n], dl = [(q[0] - p[0]) / n, (q[1] - p[1]) / n];
      // dl × B (B = B x̂): z bileşeni = −dl_y·B
      const Fz = s.N * s.I * (-dl[1] * s.B);
      tork += Math.abs(0) + (m[0] - b / 2) * Fz * -1; // tork_y = z·Fx − x·Fz → yalnız −x·Fz
    }
  }
  return Math.abs(tork) * 1000; // mN·m
};

module.exports = S;
