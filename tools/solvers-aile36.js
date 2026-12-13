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

module.exports = S;
