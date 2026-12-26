// Matematik · eksik hücreli tablo, iki adımlı çember, trigonometrik eşik süresi
// (questions/matematik-10-tablo-cember-esik.js) için bağımsız çözümler: boş hücreleri deneyerek tablo doldurma,
// koordinatta kesişim noktalarını ikiye bölmeyle bulup ölçme, zamanı küçük adımlarla örnekleme.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
const tara = (n, fn) => { for (let i = 0; i <= n; i++) if (fn(i)) return i; return NaN; };
S["mat-10-capraz-tablo-eksik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const m10 = tara(500, (m) => s.k * m + m + s.B === s.N); return tara(500, (t) => t - m10 === s.B - s.b9); }
  if (k === 2) {   // yüzme toplamı Y: akşam yüzenlerin oranı %p
    const Y = tara(2000, (y) => y >= s.sy && (y - s.sy) * 100 === s.p * y);
    return tara(500, (af) => s.Sb + (Y - s.sy) + af === s.N);
  }
  if (k === 3) { const g = tara(500, (v) => s.s1 + v + s.a1 === s.T1); return tara(500, (x) => x + (g + s.fz) + s.a2 === s.T2); }
  if (k === 4) { const gec = tara(500, (v) => v * s.T1 === s.a * s.T2); return tara(500, (x) => gec + x === s.T2); }
  for (let x = 0; x <= 200; x++) { const yk = s.Kd - x, yp = s.Kp - x; if (yk >= 0 && yp >= 0 && x + yk + yp + s.h === s.N) return x; }
  return NaN;
};
const bol = (fn, lo, hi) => { const s = Math.sign(fn(lo)); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (Math.sign(fn(m)) === s) lo = m; else hi = m; } return (lo + hi) / 2; };
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (p) => Math.abs(p.reduce((t, a, i) => { const b = p[(i + 1) % p.length]; return t + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
S["mat-11-cember-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const F = (x, y) => x * x + y * y - 2 * s.a * x - 2 * s.b * y - s.R;
    const mx = (F(-1, 0) - F(1, 0)) / 4, my = (F(0, -1) - F(0, 1)) / 4, r = bol((t) => F(mx + t, my), 0, 1000);
    const M = [mx, my], P = [s.px, s.py], fi = Math.atan2(P[1] - my, P[0] - mx);
    const T = (th) => [mx + r * Math.cos(fi + th), my + r * Math.sin(fi + th)];
    const th = bol((a) => { const t = T(a); return (t[0] - M[0]) * (P[0] - t[0]) + (t[1] - M[1]) * (P[1] - t[1]); }, 0, Math.PI);
    return yuv(uz(P, T(th)));
  }
  if (k === 2) {
    const P = (t) => [t, (s.Kd - 3 * t) / 4], F = (t) => (t - s.a) ** 2 + (P(t)[1] - s.b) ** 2 - s.r * s.r;
    const orta = (16 * s.a + 3 * (s.Kd - 4 * s.b)) / 25;   // doğrunun merkeze en yakın noktası
    return yuv(alan([[s.a, s.b], P(bol(F, orta - 100, orta)), P(bol(F, orta, orta + 100))]));
  }
  if (k === 3) {   // iki çember üzerindeki noktaları sırayla birbirinden uzaklaştır
    const c1 = [s.a, s.b], c2 = [s.a + s.dx, s.b + s.dy];
    let q = [c2[0], c2[1] + s.r2], p;
    const uzak = (c, r, o) => { let en = null; for (let i = 0; i < 3600; i++) { const a = (i * Math.PI) / 1800, n = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; if (!en || uz(n, o) > uz(en, o)) en = n; } return en; };
    for (let i = 0; i < 12; i++) { p = uzak(c1, s.r1, q); q = uzak(c2, s.r2, p); }
    return Math.round(uz(p, q) * 100) / 100;
  }
  if (k === 4) {
    const F = (x, y) => (x - s.ma) ** 2 + (y - s.mb) ** 2 - s.r * s.r;
    return yuv(alan([[bol((x) => F(x, 0), 0, 100), 0], [0, bol((y) => F(0, y), 0, 100)], [bol((x) => F(x, 0), -100, 0), 0], [0, bol((y) => F(0, y), -100, 0)]]));
  }
  const A = [s.hh - s.u, s.kk - s.w], B = [s.hh + s.u, s.kk + s.w], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], r = uz(A, B) / 2;
  const F = (x) => (x - M[0]) ** 2 + M[1] ** 2 - r * r;
  return yuv(bol(F, M[0], M[0] + 100) - bol(F, M[0] - 100, M[0]));
};
const sure = (T, kosul) => { const n = 400000, h = T / n; let c = 0; for (let i = 0; i < n; i++) if (kosul((i + 0.5) * h)) c++; return Math.round(c * h * 10) / 10; };
S["mat-11-trig-esik-sure"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return sure(12 * s.n, (t) => { const h = s.c + s.A * Math.sin((Math.PI * t) / 6); return h >= s.es; });
  if (k === 2) return sure(24 * s.n, (t) => s.c + s.A * Math.cos((Math.PI * t) / 12) <= s.es);
  if (k === 3) return sure(s.W, (t) => s.c + s.A * Math.sin((Math.PI * t) / s.k) >= s.es);
  if (k === 4) return Math.round(sure(360 * s.n, (d) => 12 + s.A * Math.sin((Math.PI * d) / 180) >= s.es));
  return sure(s.W, (t) => Math.abs(s.A * Math.cos((Math.PI * t) / s.k)) >= s.A / 2);
};
module.exports = S;
