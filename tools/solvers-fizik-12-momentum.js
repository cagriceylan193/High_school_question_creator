// Bağımsız çözümler: questions/fizik-12-momentum.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};
void g;

// ---- m12c-ip-cekme: açısal momentum formülü kullanılmaz; ip dr kadar çekilirken merkezcil kuvvetin yaptığı iş adım adım toplanır ----
const cek = (v, a, b, n = 400) => { // yarıçap a'dan b'ye yavaşça değişirken sürat: d(½v²) = −(v²/r)·dr (RK4)
  const h = (b - a) / n, tv = (r, u) => -u / r; let r = a;
  for (let i = 0; i < n; i++) { const k1 = tv(r, v), k2 = tv(r + h / 2, v + h * k1 / 2), k3 = tv(r + h / 2, v + h * k2 / 2), k4 = tv(r + h, v + h * k3); v += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; r += h; }
  return v;
};
const TAU = 2 * Math.PI;
S["fiz12-momentum-ip-cekme-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return cek(s.v1, s.r1, s.r2);
    case 2: { const v = TAU * s.d1 / 2 * s.n1 / 60; return 60 * cek(v, s.d1 / 2, s.d2 / 2) / (TAU * s.d2 / 2); }
    case 3: return cek(s.w1 * s.r1, s.r1, s.r2) / s.r2;
    case 4: return cek(s.w1 * s.r1, s.r1, s.r2) / s.r2;
    default: return TAU * s.d2 / 2 / cek(TAU * s.d1 / 2 / s.T1, s.d1 / 2, s.d2 / 2);
  }
};
S["fiz12-momentum-ip-cekme-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((x) => cek(s.v1, s.r1, s.r1 - x, 60) - s.v2, 0, 0.9 * s.r1);
    case 2: return kok((d) => cek(s.n1 * s.d1, s.d1, d, 60) / d - s.n2, 0.1 * s.d1, s.d1);
    case 3: return kok((r) => cek(Math.sqrt(s.E1), s.r1, r, 60) ** 2 - s.E2, 0.1 * s.r1, s.r1);
    case 4: return kok((r) => cek(s.w1 * s.r1, s.r1, r, 60) / r - s.w2, s.r1, 9 * s.r1);
    default: return kok((x) => (s.d1 + x) / cek(s.d1 / s.T1, s.d1, s.d1 + x, 60) - s.T2, 0, 9 * s.d1);
  }
};
S["fiz12-momentum-ip-cekme-is-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const n = 4000, h = (s.r1 - s.r2) / n; let W = 0, v = s.v1; for (let i = 0; i < n; i++) { const a = s.r1 - i * h, vo = cek(v, a, a - h / 2, 1); W += s.m * vo * vo / (a - h / 2) * h; v = cek(v, a, a - h, 1); } return Math.round(W * 100) / 100; } // çekme kuvvetinin işi: ∫(m·v²/r)·dr
    case 2: { const r = s.d2 / 2, v = cek(s.v1, s.d1 / 2, r); return s.m * v * v / r; }
    case 3: { const m = 1, v = Math.sqrt(s.M1 * g * s.r1 / m), u = cek(v, s.r1, s.r2); return m * u * u / s.r2 / g; }
    case 4: { const a = s.r1 / 100, b = s.r2 / 100, u = cek(s.w1 * a, a, b); return s.m * (s.w1 * a) ** 2 - s.m * u * u; }
    default: { const u = cek(s.v1, s.d1 / 2, s.d2 / 2), a = s.F / (s.m * 1000); return (s.v1 - u) / a; }
  }
};
S["fiz12-momentum-ip-cekme-acik"] = { parts: {
  0: (s) => [0, () => s.m * s.v1 * s.r1, () => 2 * s.m * s.v1 * s.d1 / 2, () => s.w1 * s.r1 / 100, () => s.m * (s.r1 / 100) ** 2 + s.m * (s.r1 / 100) ** 2, () => s.v1 / (s.d1 / 2) * s.v1][s.kurgu](),
  1: (s) => [0, () => cek(s.v1, s.r1, s.r2), () => cek(s.v1, s.d1 / 2, s.d2 / 2), () => cek(s.w1 * s.r1, s.r1, s.r2) / s.r2, () => cek(s.w1 * s.r1, s.r1, s.r2) / s.r2, () => cek(s.v1, s.d1 / 2, s.d2 / 2)][s.kurgu](),
  2: (s) => [0, () => s.m * (cek(s.v1, s.r1, s.r2) ** 2 - s.v1 ** 2) / 2, () => { const r = s.d2 / 2; return s.m * cek(s.v1, s.d1 / 2, r) ** 2 / r; }, () => { const a = s.r1 / 100, b = s.r2 / 100; return s.m * (cek(s.w1 * a, a, b) ** 2 - (s.w1 * a) ** 2) / 2; },
    () => { const a = s.r1 / 100, b = s.r2 / 100; return s.m * ((s.w1 * a) ** 2 - cek(s.w1 * a, a, b) ** 2); }, () => { const r = s.d2 / 2; return s.m * cek(s.v1, s.d1 / 2, r) ** 2 / r; }][s.kurgu](),
} };

// ---- m12c-doner-ekleme: iki gövde arasındaki sürtünme torku (iç kuvvet) küçük adımlarla uygulanır; açısal süratler eşitlenince durur ----
const birles = (Ia, wa, Ib, wb) => { // a yavaşlar, b hızlanır; ortak açısal sürat ikiye bölmeyle (torkun toplam itmesi J)
  const J = kok((j) => (wa - j / Ia) - (wb + j / Ib), 0, Ia * Math.abs(wa - wb) + Ib * Math.abs(wa - wb));
  return wa - J / Ia;
};
const donE = (Ix, w) => 0.5 * Ix * w * w;
const diskI = (M, R) => { const n = 4000, h = R / n; let t = 0; for (let i = 0; i < n; i++) { const r = (i + 0.5) * h; t += 2 * M / (R * R) * r * h * r * r; } return Math.round(t * 1e9) / 1e9; }; // halkalara bölerek
S["fiz12-momentum-doner-ekleme-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return birles(s.I, s.w1, s.m * (s.rc / 100) ** 2, 0);
    case 2: return birles(diskI(s.M1, 1), s.n1, diskI(s.M2, 1), 0);
    case 3: return birles(s.I1, s.w1, s.I2, 0);
    case 4: return birles(diskI(s.M, 1), s.w1, s.m, 0);
    default: return birles(s.m * s.R * s.R, s.v / s.R, s.I, 0); // çocuk eksene göre v/R ile dönüyormuş gibidir
  }
};
S["fiz12-momentum-doner-ekleme-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((m) => birles(s.I, s.w1, m * (s.rc / 100) ** 2, 0) - s.w2, 1e-3, 100);
    case 2: return kok((M) => birles(M / 2, s.n1, s.M2g / 2000, 0) - s.n2, 1e-3, 100);
    case 3: return kok((w) => birles(s.I1, s.w1, s.I2, -w), 0, 100);
    case 4: return 100 * kok((r) => birles(diskI(s.M, s.Rc / 100), s.w1, s.m * r * r, 0) - s.w2, 1e-3, 5);
    default: return kok((v) => birles(s.m * s.R * s.R, v / s.R, s.I, 0) - s.w, 0, 100);
  }
};
S["fiz12-momentum-doner-ekleme-enerji-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const b = s.m * (s.rc / 100) ** 2, w = birles(s.I, s.w1, b, 0); return donE(s.I, s.w1) - donE(s.I, w) - donE(b, w); }
    case 2: { const a = s.M1 / 2, b = s.M2 / 2, w = birles(a, s.n1, b, 0); return 100 * (donE(a, s.n1) - donE(a + b, w)) / donE(a, s.n1); }
    case 3: { const w = birles(s.I1, s.w1, s.I2, -s.w2); return (s.I1 + s.I2) * 1000 * (w / s.t); }
    case 4: { const R = s.Rc / 100, w = birles(diskI(s.M, R), s.w1, s.m * R * R, 0); return kok((mu) => mu * g - (w * R) ** 2 / R, 0, 50); }
    default: { const w = birles(s.m * s.R * s.R, s.v / s.R, s.I, 0), a = s.tau / (s.I + s.m * s.R * s.R), t = w / a; return (w * t - a * t * t / 2) / 6; } // π = 3
  }
};
S["fiz12-momentum-doner-ekleme-acik"] = { parts: {
  0: (s) => [0, () => s.I * s.w1, () => diskI(s.M1, 0.15), () => s.I1 * s.w1 + s.I2 * -s.w2, () => diskI(s.M, s.Rc / 100), () => s.m * s.v * s.R][s.kurgu](),
  1: (s) => [0, () => birles(s.I, s.w1, s.m * (s.rc / 100) ** 2, 0), () => birles(s.M1 / 2, s.n1, s.M2 / 2, 0), () => birles(s.I1, s.w1, s.I2, -s.w2), () => birles(diskI(s.M, s.Rc / 100), s.w1, s.m * (s.Rc / 100) ** 2, 0), () => birles(s.m * s.R * s.R, s.v / s.R, s.I, 0)][s.kurgu](),
  2: (s) => [0, () => { const b = s.m * (s.rc / 100) ** 2, w = birles(s.I, s.w1, b, 0); return donE(s.I, s.w1) - donE(s.I, w) - donE(b, w); }, () => { const a = s.M1 / 2, b = s.M2 / 2, w = birles(a, s.n1, b, 0); return 100 - 100 * donE(a + b, w) / donE(a, s.n1); },
    () => { const w = birles(s.I1, s.w1, s.I2, -s.w2); return donE(s.I1, s.w1) + donE(s.I2, s.w2) - donE(s.I1, w) - donE(s.I2, w); }, () => { const R = s.Rc / 100, w = birles(diskI(s.M, R), s.w1, s.m * R * R, 0); return s.m * (w * R) ** 2 / R; },
    () => { const w = birles(s.m * s.R * s.R, s.v / s.R, s.I, 0); return 0.5 * s.m * s.v * s.v - 0.5 * s.m * (w * s.R) ** 2 - donE(s.I, w); }][s.kurgu](),
} };

// ---- m12c-yon-degisim: hızlar bileşenleriyle kurulur, fark vektörü alınır; kuvvet küçük zaman adımlarıyla uygulanır ----
const SIN = { 30: 0.5, 37: 0.6, 53: 0.8 }, COS = { 30: Math.sqrt(3) / 2, 37: 0.8, 53: 0.6 };
const fark = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const vur = (v, m, F, t, n = 2000) => { let [x, y] = v; const dt = t / n; for (let i = 0; i < n; i++) { const f = F((i + 0.5) * dt); x += f[0] / m * dt; y += f[1] / m * dt; } return [x, y]; };
S["fiz12-momentum-yon-degisim-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: { const m = s.mg / 1000, vn = s.v * SIN[s.a], vt = s.v * COS[s.a]; return m * fark([vn, vt], [-vn, vt]); }
    case 2: return s.mg / 1000 * fark([s.v1, 0], [0, s.v2]);
    case 3: { const x = s.q * s.v, y = s.q * s.v; return x === y ? 1.4 * x : NaN; }
    case 4: return s.m * fark([s.v1, 0], [0, s.v2]);
    default: { const m = s.mg / 1000, u = vur([s.v1, 0], m, () => [0, s.J / 0.02], 0.02); return Math.hypot(u[0], u[1]); }
  }
};
S["fiz12-momentum-yon-degisim-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((v) => { const m = s.mg / 1000, vn = v * SIN[s.a], u = vur([vn, 0], m, () => [-s.F, 0], s.dt / 1000, 50); return u[0] + vn; }, 0.1, 500);
    case 2: return kok((w) => s.mg / 1000 * fark([s.v1, 0], [0, w]) - s.F * s.dt / 1000, 0, 200);
    case 3: return kok((q) => 1.4 * q * s.v - s.F, 0, 1e4);
    case 4: return kok((t) => s.F * t - s.m * fark([s.v1, 0], [0, s.v2]), 0, 1e3);
    default: return kok((J) => Math.hypot(s.v1, J / (s.mg / 1000)) * COS[s.a] - s.v1, 0, 100);
  }
};
S["fiz12-momentum-yon-degisim-kuvvet-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const m = s.mg / 1000, vn = s.v * SIN[s.a], vt = s.v * COS[s.a], c = [-(vn - vn * s.p / 100), vt]; return m * fark([vn, vt], c) / (s.dt / 1000); }
    case 2: return s.mg / 1000 * fark([s.v1 * COS[s.a], -s.v1 * SIN[s.a]], [0, s.v2]) / (s.dt / 1000);
    case 3: { const L = s.v, V = 3 * (s.D / 200) ** 2 * L, m = 1000 * V; return 1.4 * m * s.v; } // bir saniyede geçen su sütunu
    case 4: { const a = fark([s.vk1 * 1000 / 3600, 0], [0, s.vk2 * 1000 / 3600]) / s.t; return a / g; }
    default: { const T = s.dt / 1000, u = vur([s.v1, 0], s.mg / 1000, (t) => [0, s.Fm * (1 - Math.abs(2 * t / T - 1))], T); return Math.hypot(u[0], u[1]); }
  }
};
S["fiz12-momentum-yon-degisim-acik"] = { parts: {
  0: (s) => [0, () => s.v * SIN[s.a], () => s.mg / 1000 * s.v1, () => 1000 * 3 * (s.D / 200) ** 2 * s.v, () => s.m * s.v1, () => s.F * s.dt / 1000][s.kurgu](),
  1: (s) => [0, () => s.mg / 1000 * fark([s.v * SIN[s.a], 0], [-s.v * SIN[s.a], 0]), () => s.mg / 1000 * fark([s.v1, 0], [0, s.v2]), () => 1000 * 3 * (s.D / 200) ** 2 * s.v * s.v, () => s.m * fark([s.v1, 0], [0, s.v2]), () => { const u = vur([s.v1, 0], s.mg / 1000, () => [0, s.F], s.dt / 1000); return Math.hypot(u[0], u[1]); }][s.kurgu](),
  2: (s) => [0, () => s.mg / 1000 * fark([s.v * SIN[s.a], 0], [-s.v * SIN[s.a], 0]) / (s.dt / 1000), () => s.mg / 1000 * fark([s.v1, 0], [0, s.v2]) / (s.dt / 1000), () => 1.4 * 1000 * 3 * (s.D / 200) ** 2 * s.v * s.v, () => s.m * fark([s.v1, 0], [0, s.v2]) / s.t, () => { const m = s.mg / 1000, u = vur([s.v1, 0], m, () => [0, s.F], s.dt / 1000); return 0.5 * m * (u[0] ** 2 + u[1] ** 2) - 0.5 * m * s.v1 ** 2; }][s.kurgu](),
} };

// ---- m12c-carpisma-grafik: temas kuvveti sabit alınıp iki cisme küçük adımlarla zıt yönde uygulanır; bilinmeyen kök bulmayla ayarlanır ----
const temas = (m, v, F, dt, n = 1000) => { let u = v; for (let i = 0; i < n; i++) u += F / m * dt / n; return u; }; // F: işaretli kuvvet
const temasF = (m, v1, v2, dt) => kok((F) => temas(m, v1, F, dt) - v2, -1e7, 1e7); // v1 → v2 değişimini sağlayan kuvvet
const kinE = (m, v) => 0.5 * m * v * v;
const kay = (v, ivme) => { let x = 0, u = v; const h = v / ivme / 20000; while (u > ivme * h / 2) { x += (u - ivme * h / 2) * h; u -= ivme * h; } return x; }; // sürtünmeyle duran taşın yolu
S["fiz12-momentum-carpisma-grafik-kolay"] = (s) => {
  if (s.kurgu === 5) { const F = temasF(s.mL, 0, s.d, s.dt / 1000); return kok((m) => temas(m, s.a, -F, s.dt / 1000) - s.c, 1, 1e4); }
  const F = temasF(s.mK, s.a, s.c, s.dt), b = s.kurgu === 4 ? s.a : s.b, d = s.kurgu === 2 ? s.c : s.d; // K'ye etki eden kuvvet; L'ye −F
  return kok((m) => temas(m, b, -F, s.dt) - d, 0.1, 1e6);
};
S["fiz12-momentum-carpisma-grafik-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return 1000 * kok((m) => temas(m, s.b, s.F, s.t2 - s.t1) - s.d, 1e-3, 1e3);
    case 2: return kok((m) => m * s.a + (s.M - m) * s.b - s.M * s.c, 0, s.M);
    case 3: return Math.abs(temasF(s.mK, s.a, s.c, s.t2 - s.t1));
    case 4: return temas(s.mL, s.a, -temasF(s.mK, s.a, s.c, 0.5), 0.5);
    default: return temas(s.mK, s.a, -s.F, (s.t2 - s.t1) / 1000);
  }
};
const isiG = (mK, mL, a, b, c, d) => kinE(mK, a) + kinE(mL, b) - kinE(mK, c) - kinE(mL, d);
const digerM = (s, b, d) => { const F = temasF(s.mK, s.a, s.c, s.dt); return kok((m) => temas(m, b, -F, s.dt) - d, 0.1, 1e6); };
S["fiz12-momentum-carpisma-grafik-enerji-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return isiG(s.mK, digerM(s, s.b, s.d), s.a, s.b, s.c, s.d); // g·(m/s)² = mJ
    case 2: return isiG(s.mK, digerM(s, s.b, s.c), s.a, s.b, s.c, s.c); // t·(m/s)² = kJ
    case 3: { const t = s.t2 - s.t1, mK = kok((m) => temas(m, s.a, -s.F, t) - s.c, 1, 1e5), mL = kok((m) => temas(m, s.b, s.F, t) - s.d, 1, 1e5); return isiG(mK, mL, s.a, s.b, s.c, s.d); }
    case 4: return -isiG(s.mK, digerM(s, s.a, s.d), s.a, s.a, s.c, s.d);
    default: { const u = s.a - s.c, i = s.c / s.tK; return kay(u, i) - kay(s.c, i); }
  }
};
S["fiz12-momentum-carpisma-grafik-acik"] = { parts: {
  0: (s) => [0, () => Math.abs(temasF(s.mK / 1000, s.a, s.c, s.dt)) * s.dt, () => digerM(s, s.b, s.c), () => Math.abs(temasF(s.mK, s.a, s.c, s.dt)) * s.dt, () => digerM(s, s.a, s.d), () => s.a - s.c][s.kurgu](),
  1: (s) => [0, () => digerM(s, s.b, s.d), () => Math.abs(temasF(s.mK, s.a, s.c, s.dt)), () => Math.abs(temasF(s.mK, s.a, s.c, s.t2 - s.t1)), () => Math.abs(temasF(s.mK, s.a, s.c, s.t2 - s.t1)), () => s.c / s.tK][s.kurgu](),
  2: (s) => [0, () => isiG(s.mK, digerM(s, s.b, s.d), s.a, s.b, s.c, s.d), () => isiG(s.mK, digerM(s, s.b, s.c), s.a, s.b, s.c, s.c), () => digerM(s, s.b, s.d), () => -isiG(s.mK, digerM(s, s.a, s.d), s.a, s.a, s.c, s.d), () => { const i = s.c / s.tK; return kay(s.a - s.c, i) - kay(s.c, i); }][s.kurgu](),
} };

// ---- m12c-izgara: vektörler çizimdeki kare sayılarından yeniden kurulur; korunumu sağlayan bilinmeyen vektör iki bileşende ayrı ayrı kök bulmayla aranır ----
const coz1 = (fn) => kok(fn, -1e6, 1e6); // tek bilinmeyenli korunum
const boy = (x, y) => Math.hypot(x, y);
S["fiz12-momentum-izgara-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return s.s * boy(coz1((x) => s.ax + s.bx - s.qx - x), coz1((y) => s.ay + s.by - s.qy - y));
    case 2: { const m = coz1((M) => s.mK * s.b - M * s.d); return Math.abs(s.mK * s.u - s.mK * s.a - m * s.c) < 1e-6 ? m : NaN; } // geliş doğrultusunda da tutmalı
    case 3: return boy(coz1((x) => s.m * s.s * (s.ax + s.bx) + s.M * x), coz1((y) => s.m * s.s * (s.ay + s.by) + s.M * y));
    case 4: return s.s * boy(coz1((x) => s.mK * s.ax + s.mL * s.bx - (s.mK + s.mL) * x), coz1((y) => s.mK * s.ay + s.mL * s.by - (s.mK + s.mL) * y));
    default: return s.s * boy(coz1((x) => (s.M + s.m) * s.ax - s.m * s.bx - s.M * x), coz1((y) => (s.M + s.m) * s.ay - s.m * s.by - s.M * y));
  }
};
const vek2 = (fx, fy) => [coz1(fx), coz1(fy)];
const enk = (m, v) => 0.5 * m * (v[0] ** 2 + v[1] ** 2);
S["fiz12-momentum-izgara-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: { const p = vek2((x) => s.ax + x - s.qx - s.rx, (y) => s.ay + y - s.qy - s.ry); return s.s * boy(...p) / (s.mL / 1000); }
    case 2: return kok((f) => s.mK / 1000 * (s.u * s.h / 100) * f - s.p, 0, 1e4);
    case 3: { const p = vek2((x) => s.m * (s.ax + x) + s.M * s.cx, (y) => s.m * (s.ay + y) + s.M * s.cy); return s.s * boy(...p); }
    case 4: { const p = vek2((x) => s.mK * s.ax + s.mL * x - (s.mK + s.mL) * s.cx, (y) => s.mK * s.ay + s.mL * y - (s.mK + s.mL) * s.cy); return s.s * boy(...p); }
    default: { const p = vek2((x) => (s.M + s.m) * x - s.M * s.cx - s.m * s.bx, (y) => (s.M + s.m) * y - s.M * s.cy - s.m * s.by); return s.s * boy(...p); }
  }
};
// Ortak ara sonuçlar: L'nin momentumu, L'nin kütlesi, birleşik hız, astronotun hızı; enerjiler hız vektörlerinden (SI)
const isiDisk = (s) => { const v = (x, y, m) => [x * s.s / m, y * s.s / m], a = s.mK / 1000, b = s.mL / 1000, p = vek2((x) => s.ax + s.bx - s.qx - x, (y) => s.ay + s.by - s.qy - y); return 1000 * (enk(a, v(s.ax, s.ay, a)) + enk(b, v(s.bx, s.by, b)) - enk(a, v(s.qx, s.qy, a)) - enk(b, v(p[0], p[1], b))); };
const isiFoto = (s) => { const k = s.h / 100 * s.fr, a = s.mK / 1000, b = coz1((m) => a * s.b - m * s.d); return 1000 * (enk(a, [s.u * k, 0]) - enk(a, [s.a * k, s.b * k]) - enk(b, [s.c * k, -s.d * k])); };
const kizakV = (s) => s.s * boy(...vek2((x) => s.m * (s.ax + s.bx) + s.M * x, (y) => s.m * (s.ay + s.by) + s.M * y));
const kizakX = (s) => { const v = kizakV(s), a = s.mu * g, n = 20000, h = v / a / n; let x = 0, u = v; for (let i = 0; i < n; i++) { x += (u - a * h / 2) * h; u -= a * h; } return x; };
const buzV = (s) => vek2((x) => s.mK * s.ax + s.mL * s.bx - (s.mK + s.mL) * x, (y) => s.mK * s.ay + s.mL * s.by - (s.mK + s.mL) * y);
const olc = (v, s) => v.map((x) => x * s);
const isiBuz = (s) => enk(s.mK, olc([s.ax, s.ay], s.s)) + enk(s.mL, olc([s.bx, s.by], s.s)) - enk(s.mK + s.mL, olc(buzV(s), s.s));
const astV = (s) => vek2((x) => (s.M + s.m) * s.ax - s.m * s.bx - s.M * x, (y) => (s.M + s.m) * s.ay - s.m * s.by - s.M * y);
const astD = (s) => { const w = olc(astV(s), s.s), u = olc([s.bx, s.by], s.s); return boy(u[0] * s.t - w[0] * s.t, u[1] * s.t - w[1] * s.t); };
S["fiz12-momentum-izgara-enerji-zor"] = (s) => [0, isiDisk, isiFoto, kizakX, isiBuz, astD][s.kurgu](s);
S["fiz12-momentum-izgara-acik"] = { parts: {
  0: (s) => [0, () => s.s * boy(s.ax + s.bx, s.ay + s.by), () => s.u * s.h / 100 * s.fr, () => s.m * s.s * boy(s.ax + s.bx, s.ay + s.by), () => s.s * boy(s.mK * s.ax + s.mL * s.bx, s.mK * s.ay + s.mL * s.by), () => s.s * boy(...astV(s))][s.kurgu](),
  1: (s) => [0, () => s.s * boy(...vek2((x) => s.ax + s.bx - s.qx - x, (y) => s.ay + s.by - s.qy - y)), () => coz1((m) => s.mK * s.b - m * s.d), () => kizakV(s), () => s.s * boy(...buzV(s)), () => astD(s)][s.kurgu](),
  2: (s) => [0, () => isiDisk(s), () => isiFoto(s), () => kizakX(s), () => isiBuz(s), () => enk(s.M, olc(astV(s), s.s)) + enk(s.m, olc([s.bx, s.by], s.s)) - enk(s.M + s.m, olc([s.ax, s.ay], s.s))][s.kurgu](),
} };

module.exports = S;
