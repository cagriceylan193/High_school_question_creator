// Matematik · doğrusal kesişim, iki adımlı benzerlik ve Pisagor (questions/matematik-9-kesisim-benzer-pisagor.js) için
// bağımsız çözümler: grafikteki iki noktadan kuralı kurup zamanı küçük adımlarla tarayarak; şekilleri koordinat
// düzlemine yerleştirip doğruları kesiştirerek; bilinmeyen uzunlukları ikiye bölme aramasıyla bularak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
// iki noktadan geçen doğru
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
// 0.25 adımla tarayıp iki kuralın eşitlendiği ilk anı bul
const esitAn = (f, g) => { for (let i = 0; i <= 4000; i++) { const t = i / 4; if (Math.abs(f(t) - g(t)) < 1e-9) return t; } return NaN; };
const kesisim = (p, q, r, s) => {
  const dx1 = q[0] - p[0], dy1 = q[1] - p[1], dx2 = s[0] - r[0], dy2 = s[1] - r[1];
  const u = ((r[0] - p[0]) * dy2 - (r[1] - p[1]) * dx2) / (dx1 * dy2 - dy1 * dx2);
  return [p[0] + u * dx1, p[1] + u * dy1];
};
// artan fonksiyonun kökü
const kok = (f, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

S["mat-9-dogrusal-kesisim"] = (s) => {
  const kk = s.kurgu || 1, r = s.r;
  if (kk === 1) return yuv(esitAn(dogru(0, s.a, r, s.a - s.p * r), dogru(0, s.b, r, s.b - s.q * r)));
  if (kk === 2) { const A = dogru(0, s.a, r, s.a + s.p * r); return yuv(A(esitAn(A, dogru(0, s.b, r, s.b - s.q * r)))); }
  if (kk === 3) return yuv(esitAn(dogru(0, s.a, r, s.a + s.p * r), dogru(0, s.b, r, s.b + s.q * r)));
  if (kk === 4) { const A = dogru(0, 0, r, (s.w + s.e) * r), B = dogru(0, s.s0, r, s.s0 + s.w * r); return yuv(Math.abs(A(s.t) - B(s.t))); }
  const maliyet = dogru(0, s.F, s.n0, s.F + s.c * s.n0), gelir = dogru(0, 0, s.n0, (s.c + s.m) * s.n0);
  return yuv(gelir(s.n) - maliyet(s.n));
};
S["mat-9-benzerlik-iki-adim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const P = kesisim([0, 0], [1, 1], [0, s.a], [s.b, 0]); return yuv(P[0] * P[1]); }
  if (kk === 2) {
    const ax = 0.3 * s.c, sol = kesisim([0, s.y], [1, s.y], [0, 0], [ax, s.h]), sag = kesisim([0, s.y], [1, s.y], [s.c, 0], [ax, s.h]);
    return yuv((sag[0] - sol[0]) * s.y);
  }
  if (kk === 3) return yuv(kesisim([0, s.a], [s.d, 0], [0, 0], [s.d, s.b])[1]);
  if (kk === 4) { const H = 0.6 * s.L, W = Math.sqrt(s.L * s.L - H * H), A = [0, H], D = [W, 0], O = kesisim(A, D, [s.a, H], [W - s.b, 0]); return yuv(uz(A, O)); }
  // lamba yüksekliği Y için: iki konumun gölgesini kur, yürüyüş miktarını tutan Y'yi ara
  const yol = (Y) => { const x = (golge) => (golge * (Y - s.h)) / s.h; return x(s.s2) - x(s.s1); };
  return yuv(kok((Y) => yol(Y) - s.w, s.h + 1e-6, 200));
};
S["mat-9-pisagor-iki-adim"] = (s) => {
  const kk = s.kurgu || 1;
  // kırılan parça p: yerde d uzaklığa yetişmeli
  if (kk === 1) return yuv(s.h + kok((p) => p * p - s.h * s.h - s.d * s.d, 0, 1000));
  // kamış boyu L: dip (0,0), su L − a yüksekte; L boyundaki çubuğun ucu (d, L − a) noktasında
  if (kk === 2) return yuv(kok((L) => (L - s.a) * (L - s.a) + s.d * s.d < L * L ? 1 : -1, s.a, 10000));
  if (kk === 3) return yuv(uz([0, s.h1], [s.d, s.h2]));
  if (kk === 4) { const h = kok((y) => uz([-s.m, 0], [0, y]) - s.c, 0, 1000); return yuv((2 * s.m * h) / 2); }
  const A = [0, s.a], B = [0, 0], C = [s.b, 0], e = uz(A, C), D = [C[0] + (s.f * s.a) / e, C[1] + (s.f * s.b) / e];
  return yuv(uz(A, B) + uz(B, C) + uz(C, D) + uz(D, A));
};
module.exports = S;
