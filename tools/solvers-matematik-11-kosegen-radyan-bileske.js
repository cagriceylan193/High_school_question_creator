// Matematik · 11. sınıf köşegenleri dik dörtgenler, radyan-derece dönüşümü ve gerçek yaşamda bileşke
// (questions/matematik-11-kosegen-radyan-bileske.js) için bağımsız çözümler: dörtgenleri koordinatlarla kurup alanı
// ayakkabı bağı formülüyle, açıları radyandan dereceye sayısal çevirip süreleri orantıyla, bileşkeyi fonksiyonları
// sırayla uygulayarak ve girdiyi tarayarak bulur.
"use strict";
const S = {};
const alan = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [x2, y2] = P[(i + 1) % P.length]; return t + x * y2 - x2 * y; }, 0)) / 2;
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-11-kosegen-dik-alan"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const p = 0.3 * s.u, q = 0.4 * s.w; return yuv(alan([[-p, 0], [0, q], [s.u - p, 0], [0, q - s.w]])); }
  if (kk === 2) { const h = 4 * s.k, kenar = 5 * s.k, b = Math.sqrt(kenar * kenar - h * h); return yuv(alan([[-h, 0], [0, b], [h, 0], [0, -b]])); }
  if (kk === 3) { for (let bd = 1; bd <= 200; bd++) if (Math.abs(alan([[-s.u / 2, 0], [0, bd / 3], [s.u / 2, 0], [0, (-2 * bd) / 3]]) - s.A) < 1e-9) return bd; return NaN; }
  if (kk === 4) { const y = s.d / 2; return yuv(alan([[-y, 0], [0, y], [y, 0], [0, -y]])); }
  return yuv(alan([[-s.a, 0], [0, s.b], [s.c, 0], [0, -s.dd]]));
};
const rad2deg = (r) => (r * 180) / Math.PI;
S["mat-11-radyan-saat"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(rad2deg((s.p * Math.PI) / s.q) / 6);
  if (kk === 2) return yuv(rad2deg((s.k * Math.PI) / 6) / 30);
  if (kk === 3) return yuv(s.L * ((s.t * (Math.PI / 30)) * 3) / Math.PI);
  if (kk === 4) return yuv((rad2deg((s.m * Math.PI) / 3) / 360) * s.T);
  let d = rad2deg((s.a * Math.PI) / s.b); while (d >= 360 - 1e-9) d -= 360; return yuv(d);
};
S["mat-11-bileske-model"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const f = (x) => s.p * x, g = (x) => x - s.q; return g(f(s.a)); }
  if (kk === 2) { const f = (x) => x - s.dd, g = (x) => s.k * x; return f(g(s.a)) - g(f(s.a)); }
  if (kk === 3) { const r = (t) => s.v * t, A = (x) => 3 * x * x; return A(r(s.t)); }
  if (kk === 4) { const g = (F) => (F - 32) / 1.8, h = (C) => C + 273; return yuv(h(g(s.F))); }
  const g = (x) => x + s.q, f = (x) => s.p * x; for (let a = -100; a <= 100; a++) if (f(g(a)) === s.c) return a; return NaN;
};
module.exports = S;
