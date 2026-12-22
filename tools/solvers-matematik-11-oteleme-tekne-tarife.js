// Matematik · grafik öteleme, tekne rotası, parçalı tarife (questions/matematik-11-oteleme-tekne-tarife.js) için bağımsız
// çözümler: g fonksiyonunu f'den kurup tepe noktasını ince taramayla bularak; teknenin konumunu koordinatlarda yön
// vektörleriyle yürütüp limana uzaklığı ölçerek; tarifeyi km km, saat saat, m³ m³ toplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const tepe = (g) => { let bx = 0, by = Infinity; for (let x = -20; x <= 20; x += 0.001) { const y = g(x); if (y < by) { by = y; bx = x; } } return [Math.round(bx * 1000) / 1000, Math.round(by * 1000) / 1000]; };
S["mat-11-grafik-oteleme"] = (s) => {
  const kk = s.kurgu || 1, f = (x) => (x - s.p) ** 2 + s.q;
  if (kk === 1) return tepe((x) => f(x - s.a) + s.b)[0];
  if (kk === 2) return tepe((x) => f(x - s.a) + s.b)[1];
  if (kk === 3) { const f2 = (x) => (x - s.p) ** 2 / 2 + s.q; return yuv(f2(s.t) + s.b); }
  if (kk === 4) { const f4 = (x) => (s.m * x) / 2; return yuv(2 * f4(s.t)); }
  const hedef = s.p + s.a; for (let k = -10; k <= 10; k++) if (Math.abs(tepe((x) => f(x - k) + s.b)[0] - hedef) < 1e-6) return k; return NaN;
};
// tekne: önce (1,0) yönünde d1, sonra iç açı θ olacak biçimde dön
const yolculuk = (d1, d2, aci) => { const t = (aci * Math.PI) / 180, B = [d1, 0], C = [d1 - d2 * Math.cos(t), d2 * Math.sin(t)]; return Math.hypot(C[0], C[1]); };
S["mat-11-tekne-rota"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(yolculuk(s.d1, s.d2, 120));
  if (kk === 2) return yuv(yolculuk(s.d1, s.d2, 60));
  if (kk === 3) { const t = (60 * Math.PI) / 180, P = [s.v1 * s.t, 0], Q = [s.v2 * s.t * Math.cos(t), s.v2 * s.t * Math.sin(t)]; return yuv(Math.hypot(P[0] - Q[0], P[1] - Q[1])); }
  if (kk === 4) return yuv(s.d1 + s.d2 + yolculuk(s.d1, s.d2, 120));
  return yuv(yolculuk(s.d1, s.d2, 90));
};
S["mat-11-parcali-tarife"] = (s) => {
  const kk = s.kurgu || 1;
  const taksi = (u) => { let t = s.F; for (let km = s.d0; km < u; km++) t += s.p; return t; };
  if (kk === 1) return taksi(s.u);
  if (kk === 2) { const C = s.F + s.p * (s.u - s.d0); for (let u = s.d0; u <= 100; u++) if (taksi(u) === C) return u; return NaN; }
  if (kk === 3) { const f = (x) => (x < s.k ? s.m * x + s.c : s.m * s.k + s.c - s.n * (x - s.k)); return f(s.t); }
  if (kk === 4) { let t = 0; for (let saat = 1; saat <= s.h; saat++) t += saat === 1 ? s.A : s.B; return t; }
  let t = 0; for (let m = 1; m <= s.u; m++) t += m <= 10 ? s.a : s.b; return t;
};
module.exports = S;
