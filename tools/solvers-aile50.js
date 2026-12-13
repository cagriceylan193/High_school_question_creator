// questions/fizik-*-aile50.js için bağımsız çözümler (#108): şablonun formüllerini kullanmaz; durumu benzetir ya da başka yoldan hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler. g = 10 m/s².
"use strict";
const S = {};
const G = 10;
// sabit g altında adım adım düşey hareket: başlangıç y0, düşey hız w (yukarı +), süre t → konum
const dusey = (y0, w, t) => { const n = 20000, h = t / n; let y = y0, u = w; for (let i = 0; i < n; i++) { const un = u - G * h; y += (u + un) / 2 * h; u = un; } return y; };

// atış: t anındaki yükseklik (benzetim)
S["fiz11-atis-anlik-yukseklik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dusey(0, s.v0 * s.sn, s.t); // metinde verilen sin değeri
  if (k === 2) return dusey(s.h, 0, s.t);
  if (k === 3) return dusey(0, s.v0, s.t);
  if (k === 4) return dusey(s.h, -s.v0 * 0.6, s.t); // aşağı yönlü düşey ilk hız
  return dusey(s.h0, s.v0 * 0.6, s.t);
};

// manyetizma: Biot–Savart yasasının sayısal integrali (μ₀ = 4π·10⁻⁷); tel θ ∈ (−90°, 90°) üzerinden toplanır.
const MU0 = 4 * Math.PI * 1e-7;
const telB = (I, d) => { const n = 4000, h = Math.PI / n; let t = 0; for (let i = 0; i < n; i++) { const th = -Math.PI / 2 + (i + 0.5) * h; t += Math.cos(th) * h; } return MU0 * I / (4 * Math.PI * d) * t; };
const kok = (fn, lo, hi) => { let flo = fn(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; } return (lo + hi) / 2; };
S["fiz11-manyetizma-duz-tel-alan-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return (telB(s.I2, s.d / 100) - telB(s.I1, s.d / 100)) * 1e6; // iki durumun farkı
  if (k === 2) return kok((I) => telB(I, s.d / 100) * 1e6 - s.B, 0, 1e4);
  if (k === 3) return kok((d) => telB(s.I, d / 100) * 1e6 - s.Bm, 1e-3, 1e3);
  if (k === 4) { const I = kok((I) => telB(I, s.d1 / 100) * 1e6 - s.B1, 0, 1e4); return telB(I, s.d2 / 100) * 1e6; }
  return telB(s.P / s.U, s.d / 100) * 1e6;
};

// vektör: kutupsal biçimde verilen vektörler bileşenlerle toplanır (açı derece, 0 = doğu, 90 = kuzey)
const vtop = (vs) => { let x = 0, y = 0; for (const [m, a] of vs) { x += m * Math.cos(a * Math.PI / 180); y += m * Math.sin(a * Math.PI / 180); } return Math.hypot(x, y); };
S["fiz11-vektor-olcekli-cizim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return vtop([[s.F1, 0], [s.F2, 90]]) / s.s;
  if (k === 2) return vtop([[s.a, 0], [s.b, -90]]) / s.s;
  if (k === 3) return vtop([[s.F1, 180], [s.F2, 0]]) / s.s;
  if (k === 4) return vtop([[s.F, 30], [s.F, 150]]) / s.s;
  return kok((w) => vtop([[s.v1, 90], [w, 0]]) / s.s - s.L, 0, 1e4);
};

// enerji → ısı: hareket adım adım benzetilir; her adımda sürtünme kuvvetinin işi (F·Δx) ısıya, ısının payı cismin sıcaklığına eklenir.
const fren = (m, v0, pay, mc) => { const F = 0.6 * m * G, h = 1e-4; let v = v0, T = 0; while (v > 0) { const vn = Math.max(0, v - F / m * h), dx = (v + vn) / 2 * h; T += pay * F * dx / mc; v = vn; } return T; };
S["fiz11-enerji-isi-sicaklik-artisi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return fren(s.m, s.v, s.p / 100, s.md * 450);
  if (k === 2) { let T = 0; for (let i = 0; i < s.n; i++) { const n = 1000; for (let j = 0; j < n; j++) T += s.M * G * (s.h / n) / (s.ms * 4200); } return T; } // sabit süratte ipteki kuvvet = Mg
  if (k === 3) return fren(s.mg / 1000, s.v, s.p / 100, (s.mg / 1000) * 130);
  if (k === 4) { let T = 0; for (let i = 0; i < s.n; i++) T += fren(s.M, s.v, s.p / 100, (s.mg / 1000) * 450); return T; }
  let T = 0; const n = 6000; for (let i = 0; i < n; i++) T += (s.p / 100) * s.P * (s.t / n) / (s.m * 900); return T; // güç × küçük süre
};

// devre → tele etkiyen kuvvet: akım Kirchhoff denkleminin kökü (ikiye bölme) olarak bulunur; kuvvet, alandaki telin
// küçük parçalarına etkiyen B·I·dl katkılarının toplamıdır. k4'te R, ölçülen kuvveti veren direnç olarak kökten bulunur.
const kuvvetTop = (B, I, Lm) => { const n = 2000; let F = 0; for (let i = 0; i < n; i++) F += B * I * (Lm / n); return F; };
S["fiz11-manyetizma-devre-akim-kuvvet-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const I = kok((i) => s.e - i * s.r - i * s.R, 0, 100); return kuvvetTop(s.B, I, s.L / 100); }
  if (k === 2) return kuvvetTop(s.B, s.q / (s.t * 60), s.L);
  if (k === 3) { const R1 = [2, 4, 3, 6, 2, 6, 4, 8][s.c - 1], R2 = [4, 2, 6, 3, 6, 2, 8, 4][s.c - 1];
    const V = kok((u) => u / R1 + u / R2 - s.I, 0, 1000); return kuvvetTop(s.B, V / R2, s.L / 100); } // düğüm: iki koldaki akımların toplamı ana akım
  if (k === 4) return kok((R) => kuvvetTop(s.B, s.e / R, s.L / 100) - s.F, 0.01, 1000);
  let Rt = 0; const n = 1000; for (let i = 0; i < n; i++) Rt += s.lam * (s.l / n); // telin direnci parça parça
  return kuvvetTop(s.B, s.e / Rt, s.L / 100);
};

// tork + ikinci ilişki: her kolda O'ya göre net tork sıfır yapan kuvvet kök bulma ile; türdeş çubuğun torku parça parça toplanır.
const torkCubuk = (M, L) => { const n = 2000; let t = 0; for (let i = 0; i < n; i++) t += (M / n) * G * ((i + 0.5) * L / n); return t; };
S["fiz11-tork-kol-aktarim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N = kok((n) => s.F * s.a - n * s.b, 0, 1e5); return s.mu * N; }
  if (k === 2) { const x = kok((xm) => s.k * xm * s.d - torkCubuk(s.M, s.L), 0, 10); return x * 100; }
  if (k === 3) { const T = s.m * G - 1000 * (s.V / 1000) * G; return kok((F) => F * s.b - T * s.a, 0, 1e5); }
  if (k === 4) { const Fc = kok((x) => x * (s.b / 100) - s.F * (s.a / 100), 0, 1e6); return Fc / (s.A * 1e-4) / 1000; }
  const T = kok((t) => t * s.r1 / 100 - s.F * s.a / 100, 0, 1e6); return kok((f) => f * s.R / 100 - T * s.r2 / 100, 0, 1e6);
};

// yönlü bileşke: açılar 3-4-5 üçgeninden (37° = atan(3/4)); vektörler bileşenleriyle toplanır, bilinmeyen büyüklük kökle bulunur.
const A37 = Math.atan(0.75) * 180 / Math.PI, A53 = 90 - A37;
const vbil = (vs) => { let x = 0, y = 0; for (const [m, a] of vs) { x += m * Math.cos(a * Math.PI / 180); y += m * Math.sin(a * Math.PI / 180); } return [x, y]; };
S["fiz11-vektor-yonlu-bileske-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const T2 = kok((t) => vbil([[s.T, A37], [t, -A53]])[1], 0, 1e5); return vtop([[s.T, A37], [T2, -A53]]); }
  if (k === 2) { const w = kok((u) => vbil([[s.a, 90 - A37], [s.b, 90], [u, 180]])[0], 0, 1e5); return vtop([[s.a, 90 - A37], [s.b, 90], [w, 180]]); }
  if (k === 3) { const F3 = kok((u) => vbil([[s.F1, 0], [s.F2, 180 - A53], [u, 270]])[1] - 0, 0, 1e4) ; return vtop([[s.F1, 0], [s.F2, 180 - A53], [F3, 270]]); }
  if (k === 4) return vtop([[s.a, 90 - A37], [s.a, 90 + A37]]) / s.t;
  return vtop([[s.F, -A37], [s.W, 270]]);
};

// temas eden iki cisim: her cisim ayrı ele alınır; temas kuvveti, iki cismin ivmesini eşitleyen değer olarak kökle bulunur.
// d: { F, m1, m2, k1: m1'e F dışında etkiyen geri çekici kuvvet, k2: m2'ye etkiyen geri çekici kuvvet }
const temas = (s) => {
  const k = s.kurgu;
  let d;
  if (k === 1) d = { F: s.F, m1: s.m1, m2: s.m2, k1: s.mu * s.m1 * G, k2: s.mu * s.m2 * G };
  else if (k === 2) d = { F: s.F, m1: s.m1, m2: s.m2, k1: 0, k2: 0 };
  else if (k === 3) d = { F: s.F, m1: s.m1, m2: s.m2, k1: s.m1 * G, k2: s.m2 * G };
  else if (k === 4) { const sn = Math.sin(Math.atan(0.75)); d = { F: s.F, m1: s.m1, m2: s.m2, k1: s.m1 * G * sn, k2: s.m2 * G * sn }; }
  else d = { F: s.F, m1: s.m1, m2: s.m2, k1: s.mu1 * s.m1 * G, k2: s.mu2 * s.m2 * G };
  const a1 = (N) => (d.F - N - d.k1) / d.m1, a2 = (N) => (N - d.k2) / d.m2;
  const N = kok((x) => a1(x) - a2(x), 0, d.F);
  return { a: a2(N), N };
};
S["yazili-kuvvet-temas-itme"] = { parts: { 0: (s) => temas(s).a, 1: (s) => temas(s).N } };

// rampada yukarı kayma: açı 3-4-5 üçgeninden; ivmeler kuvvet toplamından, durma yolu küçük zaman adımlarıyla benzetilir.
const rampaK = (s) => { const th = s.al === 37 ? Math.atan(0.75) : Math.atan(4 / 3), m = s.m, W = m * G * Math.sin(th), N = m * G * Math.cos(th);
  return { yukari: (W + s.mu * N) / m, asagi: (W - s.mu * N) / m }; };
S["yazili-kuvvet-rampa-yukari-kayma"] = { parts: {
  0: (s) => rampaK(s).yukari,
  1: (s) => { const a = rampaK(s).yukari, h = 1e-5; let v = s.v, x = 0; while (v > 0) { const vn = Math.max(0, v - a * h); const dt = (v - vn) / a; x += (v + vn) / 2 * dt; v = vn; } return x; },
  2: (s) => rampaK(s).asagi,
} };

// statik/kinetik: 1. durumda gereken sürtünme (cismin ivmesini yüzeyinkine eşitleyen kuvvet) bulunur, sınırı aşmadığı denetlenir;
// 2. durumda kinetik sürtünmeyle net kuvvetten ivme. Açı 3-4-5 üçgeninden.
const esik = (s) => {
  const k = s.kurgu, th = Math.atan(0.75);
  if (k === 1) { const N = s.m * G; return { fsm: s.ms * N, f1: kok((f) => s.F1 - f, 0, 1e5), a2: (s.F2 - s.mk * N) / s.m }; }
  if (k === 2) { const N = s.m * G; return { fsm: s.ms * N, f1: kok((f) => f / s.m - s.A1, 0, 1e5), a2: s.mk * N / s.m }; } // sandığı kasa ile birlikte hızlandıran tek yatay kuvvet sürtünmedir
  if (k === 3) { const N = s.P1; return { fsm: s.ms * N, f1: kok((f) => f - s.m * G, 0, 1e5), a2: (s.m * G - s.mk * s.P2) / s.m }; }
  if (k === 4) { const N = s.m * G * Math.cos(th); return { fsm: s.ms * N, f1: kok((f) => f - s.m * G * Math.sin(th), 0, 1e5), a2: (s.F2 + s.m * G * Math.sin(th) - s.mk * N) / s.m }; }
  const N = s.m * G; return { fsm: s.ms * N, f1: kok((f) => s.F1 - f, 0, 1e5), a2: (s.F2 - s.mk * N) / s.m };
};
S["yazili-kuvvet-statik-kinetik-esik"] = { parts: { 0: (s) => esik(s).fsm, 1: (s) => esik(s).f1, 2: (s) => esik(s).a2 } };

// eğik çekiş, sabit hız: düşey dengeden N kök bulmayla; μₖ yatay dengeden; yatay çekişte gereken kuvvet μₖ·m·g dengesinden kök bulmayla.
const aciliCek = (s) => {
  const th = s.ang === 37 ? Math.atan(0.75) : Math.atan(4 / 3), Fx = s.F * Math.cos(th), Fy = s.F * Math.sin(th);
  const N = kok((n) => n + Fy - s.m * G, 0, s.m * G), mu = Fx / N;
  return { N, mu, Fh: kok((F) => F - mu * s.m * G, 0, 1e5) };
};
S["yazili-kuvvet-acili-cekme-sabit-hiz"] = { parts: { 0: (s) => aciliCek(s).N, 1: (s) => aciliCek(s).mu, 2: (s) => aciliCek(s).Fh } };

module.exports = S;
