// Bağımsız çözümler: questions/fizik-9-k9p3.js (#190).
// Hareket: grafik köşelerinden parça parça yol toplanır, istenen an zaman adımlı ilerletmeyle aranır;
// ses ve görüntü soruları gidiş/dönüş süreleri tek tek kurularak çözülür; ısı soruları enerji
// dengesinden ikiye bölme ile; bilim soruları ön ek kuvvetleriyle hesaplanır. Kalıptaki formüller kopyalanmaz.
"use strict";
const S = {};
const top = (xs) => xs.reduce((a, b) => a + b, 0);
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
// konum listesi [x0, x1, ...] için toplam yol
const yol = (xs) => top(xs.slice(1).map((x, i) => Math.abs(x - xs[i])));
// parçalı doğrusal konum: [[t, x], ...] içinde t anındaki konum
const konum = (pts, t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [t0, x0] = pts[i - 1], [t1, x1] = pts[i]; return x0 + ((x1 - x0) * (t - t0)) / (t1 - t0); } return pts[pts.length - 1][1]; };
const SES = 340, SU = 1500, RAY = 5440;
const C_SU = 4200, C_BUZ = 2100, L_ERIME = 336000, C_AL = 900, C_YAG = 2100;
const ON = { G: 1e9, M: 1e6, k: 1e3, "": 1, c: 1e-2, m: 1e-3, u: 1e-6, n: 1e-9 };
const cevir = (x, a, b) => (x * ON[a]) / ON[b];

S["fiz9-hareket-konum-grafik-yol-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yol([0, s.x1, s.x1, s.x3]);
  if (k === 2) return yol([0, s.h1, s.h1 + s.dh, s.h1 + s.dh, 0]);
  if (k === 3) return yol([s.x0, 0, 0, s.x2]);
  if (k === 4) return yol([0, s.L, 0, s.p * s.L]);
  return yol([0, -s.a, -s.a, s.b]);
};
S["fiz9-hareket-konum-grafik-ortalama-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const x3 = s.vb * s.t3; return yol([0, x3 / 2, x3 / 2, x3]) / s.t3; }
  if (k === 2) return kok((x3) => yol([0, s.x1, x3]) - s.vb * s.T, -1, s.x1); // dönüşte durulan konum
  if (k === 3) { const x3 = s.vh * s.t2; return (x3 - 0) / s.t2; }
  if (k === 4) { const T = (s.x1 + s.dx) / s.vb; return T - s.a - s.b; }
  return yol([0, s.h, s.h, 0]) / (2 * s.t1 + s.wb);
};
S["fiz9-hareket-konum-grafik-iki-adim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const x1 = (s.x3 * (s.r + 1)) / 2, T = 2 * s.t1; return yol([0, x1, s.x3]) / T / (s.x3 / T); }
  if (k === 2) {
    const t2 = s.t1 + s.wb, t3 = t2 + s.n, x3 = s.x1 - s.u * s.n;
    let t = t3, x = x3; const dt = 1e-3; while (x > 0) { x -= s.u * dt; t += dt; } return t;
  }
  if (k === 3) {
    const x1 = s.v1 * s.t1, pts = [[0, 0], [s.t1, x1], [s.t1 + s.d2, x1 + s.v2 * s.d2]];
    return konum(pts, s.t1 + (s.d2 / 4) * s.q);
  }
  if (k === 4) return yol([0, s.x1, s.vh * s.T]);
  return (s.x3 / (s.t3 / 60)); // km / saat
};
S["fiz9-hareket-kapali-yol-yer-degistirme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.hypot(4 * s.k, 3 * s.k);
  if (k === 2) return 2 * (s.L / 3); // π = 3 alınır
  if (k === 3) return Math.hypot(s.a, s.a);
  if (k === 4) return s.C / 3; // eşkenar üçgende iki kenar sonunda baştan uzaklık bir kenar
  const r = s.Y / 1.5; return Math.hypot(r, r);
};
S["fiz9-hareket-kapali-yol-ortalama-hiz-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = 4 * s.k, b = 3 * s.k, t = (a + b) / s.v; return Math.hypot(a, b) / t; }
  if (k === 2) { const t = (3 * s.r) / s.v; return (2 * s.r) / t; }
  if (k === 3) { const t = (3 * s.a) / s.v; return s.a / t; }
  if (k === 4) { const t = s.a / s.vh; return (2 * s.a) / t; }
  const t = (1.5 * s.r) / s.v; return Math.hypot(s.r, s.r) / t;
};
S["fiz9-hareket-hiz-toplama-iki-adim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const t1 = [30, 40, 20, 60, 45][s.p - 1], t2 = [60, 60, 30, 90, 90][s.p - 1]; return kok((t) => t / t1 + t / t2 - 1, 0, 1000); }
  if (k === 2) return s.d / (s.v + s.u) + s.d / (s.v - s.u);
  if (k === 3) return 60 * (s.D / (s.V + s.u) + s.D / (s.V - s.u));
  if (k === 4) return (s.vt + s.u) * s.t1 + (s.vt - s.u) * s.t2;
  const t2 = [60, 45, 90, 80, 100][s.p - 1], t3 = [40, 30, 60, 48, 75][s.p - 1];
  return kok((t) => 1 / t2 + 1 / t - 1 / t3, 1, 1e5); // yürüme + bant = birlikte
};
S["fiz9-hareket-hedef-ortalama-surat-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const d1 = s.v1 * s.t1, d2 = s.v2 * s.tt2, vb = (d1 + d2) / (s.t1 + s.tt2); return kok((v) => (d1 + d2) / (d1 / s.v1 + d2 / v) - vb, 0.1, 500); }
  if (k === 2) return kok((v) => (s.v1 * s.t1 + v * (s.T - s.t1)) / s.T - s.vb, 0, 100);
  if (k === 3) return kok((v) => s.d1 / s.v1 + s.tb / 60 + (s.D - s.d1) / v - s.T, 1, 1000);
  if (k === 4) return (s.v1 * (s.t1 / 60) + s.v2 * (s.t2 / 60)) / ((s.t1 + s.tm + s.t2) / 60);
  return (s.d + s.d) / (s.d / s.v1 + s.tb + s.d / s.v2);
};
S["fiz9-hareket-ses-uzaklik-iki-adim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (SES * s.d1 - SES * s.d2) / (s.T * 60);
  if (k === 2) return kok((d) => d / SES - d / RAY - s.dt, 0, 1e5);
  if (k === 3) return (SES * s.t1) / 2 + (SES * s.t2) / 2;
  if (k === 4) return (SU * s.t2) / 2 - (SU * s.t1) / 2;
  const to = s.tg - s.d / SES; return s.L / (to + s.d / SES);
};
S["fiz9-hareket-olcekli-goruntu-surat-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return cevir(s.s * s.k, "c", "") / s.dt;
  if (k === 2) return (s.D / (s.n / s.fps)) * 3.6;
  if (k === 3) return (s.s * s.k) / (s.T / 60);
  if (k === 4) return cevir(s.s * s.k, "m", "") / ((s.n - 1) * s.dt);
  return (cevir(s.L * s.k, "c", "k") / s.v) * 60;
};
S["fiz9-isi-isitici-guc-sure-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Q = s.m * C_BUZ * s.Tb + s.m * L_ERIME + s.m * C_SU * s.Ts; return kok((t) => s.P * t - Q, 0, 1e6); }
  if (k === 2) { const m = 1, P = (m * C_SU * s.dT) / s.t1; return (m * L_ERIME) / P; }
  if (k === 3) return (100 * s.m * C_SU * s.dT) / (s.P * s.t * 60);
  if (k === 4) return kok((t) => s.P * t - s.mk * C_AL * s.dT - s.m * C_SU * s.dT, 0, 1e6);
  return kok((t) => s.I * s.A * (s.n / 100) * t - s.m * C_SU * s.dT, 0, 1e7) / 60;
};
S["fiz9-isi-ayni-isitici-karsilastirma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const P = (s.m1 * C_SU * s.d1) / s.t1; return (P * s.t2) / (s.m2 * s.d2); }
  if (k === 2) { const mL = 1, mK = s.q; const Q = 1; return (Q / (mK * s.dK)) / (Q / (mL * s.dL)); }
  if (k === 3) return kok((t) => t / s.t1 + t / s.t2 - 1, 0, 1000);
  if (k === 4) { const m = 1, P = (m * L_ERIME) / s.tp; return (m * C_SU * s.T) / P; }
  const Q = s.mw * C_SU * s.dw; return s.T0 + Q / (s.mo * C_YAG);
};
S["fiz9-bilim-onek-donusum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return cevir(s.a, "u", "n");
  if (k === 2) return cevir(s.m, "m", "");
  if (k === 3) return cevir(s.fr, "M", "k");
  if (k === 4) return cevir(s.P, "G", "M");
  return cevir(s.t, "m", "u");
};
S["fiz9-bilim-onek-kac-kati-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return cevir(s.a, "u", "") / cevir(s.b, "n", "");
  if (k === 2) return cevir(s.a, "m", "") / cevir(s.b, "u", "");
  if (k === 3) return cevir(s.P, "G", "") / cevir(s.q, "k", "");
  if (k === 4) return cevir(s.L, "k", "") / cevir(s.a, "m", "");
  return cevir(s.m, "", "") / cevir(s.a, "m", "");
};
S["fiz9-bilim-onek-turetilmis-birim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return cevir(s.r, "m", "") / Math.pow(ON.c, 3); // g → kg, cm³ → m³
  if (k === 2) return cevir(s.v, "u", "m") * 60;
  if (k === 3) return cevir(s.Hc / 500, "c", "u");
  if (k === 4) return cevir(s.q * 60, "m", ""); // L = dm³ = 10⁻³ m³
  return 1 / cevir(s.d, "u", "");
};
S["fiz9-bilim-veri-tablo-dogrusal-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const hiz = (s.L0 - (s.L0 - 10 * s.r)) / 10; return s.L0 / hiz; }
  if (k === 2) { const m2 = s.b + 2 * s.a, m4 = s.b + 4 * s.a, egim = (m4 - m2) / 2; return m2 - 2 * egim; }
  if (k === 3) { const egim = (s.V0 - (s.V0 - s.c)) / 100; return kok((d) => s.V0 - egim * d, 0, 1e5); }
  if (k === 4) { const Hh = s.h0 + s.g * s.k, egim = (s.h0 + 2 * s.g - s.h0) / 2; return kok((g) => s.h0 + egim * g - Hh, 0, 1000); }
  const egim = (s.V0 + 5 * s.a - s.V0) / 5; return s.V0 + egim * s.N;
};
S["fiz9-bilim-veri-dogrusal-olmayan-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const T = s.k * s.T1; return s.L1 * Math.pow(T / s.T1, 2); }
  if (k === 2) { const m2 = 4 * s.c; return m2 * Math.pow(s.A / 2, 2); }
  if (k === 3) { const M = s.r * Math.pow(s.k, 3); return kok((a) => s.r * a * a * a - M, 0, 100); }
  if (k === 4) return s.E1 * Math.pow(1 / s.k, 2);
  const M1 = s.m0 + 100 * s.r, M3 = s.m0 + 300 * s.r; return (M3 - M1) / 200;
};

module.exports = S;
