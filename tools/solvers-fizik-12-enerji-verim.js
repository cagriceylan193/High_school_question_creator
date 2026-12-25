// Bağımsız çözümler: questions/fizik-12-enerji-verim.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};
void g;

// ---- e12c-verim-zinciri: enerji aşama aşama izlenir; her aşamada kayıp düşülür ----
const asama = (E, ...yuzde) => yuzde.reduce((k, p) => k - k * (100 - p) / 100, E);
const zincir = (s) => asama(s.E, s.e1, s.e2);
S["fiz12-enerji-verim-zinciri-kolay"] = zincir;
S["fiz12-enerji-verim-zinciri-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((p) => asama(s.E, p, s.e2) - s.Ec, 0, 200);
    case 2: return kok((E) => asama(E, s.e1, s.e2) - s.Ec, 0, 1e6);
    case 3: return kok((p) => 1000 * asama(s.E, s.e1, p) - s.m * g * s.h, 0, 500);
    case 4: return kok((E) => 1e6 * asama(E, s.e1, s.e2) - s.F * s.d * 1000, 0, 1e5);
    default: return kok((p) => asama(s.q * g * s.h, p, s.e2) - s.Pw, 0, 500);
  }
};
S["fiz12-enerji-verim-zinciri-guc-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((t) => s.P2 * t - asama(s.P1 * s.t1, s.e1, s.e2), 0, 1e4);
    case 2: return asama(0.5 * s.q * 1000 * s.w ** 2, s.e1, s.e2) / 1000; // kW
    case 3: { const P = asama(s.Pk * 1000, s.e1, s.e2); let t = 0, h = 0; const v = P / (s.m * g), dt = 1e-3; while (h < s.h - 1e-9) { const d = Math.min(dt, (s.h - h) / v); h += v * d; t += d; } return t; } // yük adım adım yükseltilir
    case 4: { const E = asama(s.C * 3.6e6, s.e1, s.e2); return kok((d) => s.F * d * 1000 - E, 0, 1e5); }
    default: { const P = asama(s.q * g * s.h, s.e1, s.e2); let n = 0; while ((n + 1) * s.Pl <= P + 1e-6) n++; return n; }
  }
};
S["fiz12-enerji-verim-zinciri-acik"] = { parts: {
  0: (s) => 100 * zincir(s) / s.E,
  1: zincir,
  2: (s) => ([1, 4].includes(s.kurgu) ? s.E - asama(s.E, s.e1) : asama(s.E, s.e1) - zincir(s)),
} };

// ---- e12c-makine-verim: yük küçük adımlarla yükseltilir; verim, giren işin yüke geçen payı olarak aranır ----
const girenIs = (s) => { switch (s.kurgu) { case 1: return s.F * s.L; case 2: return s.F * 2 * s.h; case 3: { let W = 0; for (let i = 0; i < s.N; i++) W += s.F * s.s / 100; return W; } case 4: return s.F * s.s; default: return s.F * s.s / 100; } };
const kazanc = (s) => { const h = s.kurgu === 3 ? s.h / 100 : s.h, n = 1000; let E = 0; for (let i = 0; i < n; i++) E += s.m * g * h / n; return E; };
S["fiz12-enerji-makine-verim-kolay"] = (s) => kok((p) => girenIs(s) * p / 100 - kazanc(s), 0, 200);
S["fiz12-enerji-makine-verim-ters-orta"] = (s) => {
  const yuke = (W) => W * s.e / 100;
  switch (s.kurgu) {
    case 1: return kok((F) => yuke(F * s.L) - kazanc(s), 0, 1e5);
    case 2: return kok((m) => m * g * s.h - yuke(s.F * 2 * s.h), 0, 1e4);
    case 3: { let n = 0, E = 0; while (E < kazanc(s) - 1e-6) { E += yuke(s.F * s.s / 100); n++; } return n; }
    case 4: return kok((l) => yuke(s.F * l) - kazanc(s), 0, 1e4);
    default: return kok((h) => s.m * g * h - yuke(s.F * s.s / 100), 0, 1e3);
  }
};
S["fiz12-enerji-makine-verim-iki-adim-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { // çıkışta kuvvetten sürtünme bulunur, iniş eğik düzlemde Newton'la adım adım izlenir
      const F = kok((x) => x * s.L * s.e / 100 - s.m * g * s.h, 0, 1e5), par = s.m * g * s.h / s.L, fr = F - par, a = (par - fr) / s.m;
      const t = kok((z) => 0.5 * a * z * z - s.L, 0, 1e3); return 0.5 * s.m * (a * t) ** 2;
    }
    case 2: { const M = kok((x) => s.m1 / (s.m1 + x) - s.e / 100, 0, 1e3); return kok((T) => 2 * T - (s.m2 + M) * g, 0, 1e5); }
    case 3: { const a = 1, A = s.r * a, dy = a * s.d / A / 100, W = s.m * g * dy; return kok((F) => F * s.s / 100 * s.e / 100 - W, 0, 1e6); }
    case 4: { const W = kazanc(s); let E = 0, t = 0; const dt = 0.001; while (E < W - 1e-9) { const p = s.F * s.u * s.e / 100, d = Math.min(dt, (W - E) / p); E += p * d; t += d; } return t; }
    default: { const m1 = kok((x) => x * g * s.h - s.F * s.s / 100 * s.e / 100, 0, 1e3); let v = 0, n = 0; while (v < s.V - 1e-6) { v += m1; n++; } return n / s.n; }
  }
};
S["fiz12-enerji-makine-verim-acik"] = { parts: {
  0: (s) => kazanc(s),
  1: (s) => kok((p) => girenIs(s) * p / 100 - kazanc(s), 0, 200),
  2: (s) => { const W = kazanc(s); switch (s.kurgu) { case 1: return s.F - s.m * g * s.h / s.L; case 3: return s.F * s.s / 100 - W / s.N; case 4: return kok((F) => F * s.s - W, 0, 1e5); default: return girenIs(s) - W; } },
} };

// ---- e12c-guc-direnc: yol küçük zaman adımlarıyla alınır, kuvvetin işi toplanır; güç = iş / süre ----
const isTopla = (F, v, t, n = 2000) => { let W = 0; for (let i = 0; i < n; i++) W += F * (v * t / n); return W; };
const kmh = (v) => v * 1000 / 3600;
S["fiz12-enerji-guc-direnc-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return isTopla(s.F, kmh(s.vk), 1) / 1000;
    case 2: return isTopla(s.T * 1000, s.v, 10) / 10 / 1000;
    case 3: { let P = 0; for (let i = 0; i < s.n; i++) P += isTopla(s.F, s.v, 1); return P / 1000; }
    case 4: return isTopla(s.f, s.v, 60) / 1000;
    default: return isTopla(s.F, s.v, s.t * 60) / 1000;
  }
};
S["fiz12-enerji-guc-direnc-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((F) => isTopla(F, kmh(s.vk), 1, 10) - s.P * 1000, 0, 1e6);
    case 2: { const v = kok((u) => s.T * u - s.P, 0, 1e3); return s.d * 1000 / v / 60; }
    case 3: { let n = 0; while ((n + 1) * s.F * s.v <= s.P * 1000 + 1e-6) n++; return n; }
    case 4: return kok((mu) => isTopla(mu * s.Nk, s.v, 60, 10) - s.Q * 1000, 0, 100);
    default: return kok((v) => s.F * v - s.P, 0, 1e3) * 3600 / 1000;
  }
};
S["fiz12-enerji-guc-direnc-yokus-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const P = s.F * kmh(s.vk); return kok((v) => s.F * v + s.m * g * (v * s.p / 100) - P, 0, 1e3) * 3.6; } // direnç işi + saniyede kazanılan potansiyel enerji
    case 2: { const b = s.P1 / s.v1 / (s.v1 * s.v1); return b * s.v2 * s.v2 * s.v2; }
    case 3: { let P = 0; for (let i = 0; i < s.n; i++) P += s.m * g * s.v * s.p / 100 + s.fr * s.v; return P / (s.e / 100) / 1000; }
    case 4: { const v = 2 * 3 * s.r / 100 * s.n; return kok((N) => s.mu * N * v - s.P, 0, 1e6); }
    default: { const b = s.F1 / (s.v * s.v), F = b * (s.v + s.u) ** 2; return isTopla(F, s.v, 1); }
  }
};
S["fiz12-enerji-guc-direnc-acik"] = { parts: {
  0: (s) => [0, () => isTopla(s.F, kmh(s.vk), s.d * 1000 / kmh(s.vk)) / 1e6, () => isTopla(s.T, s.v, 1), () => (s.m * g * s.v * s.p / 100 + s.fr * s.v) / s.v, () => s.mu * s.Nk, () => isTopla(s.F, s.v, 1)][s.kurgu](),
  1: (s) => [0, () => isTopla(s.F, kmh(s.vk), 1) / 1000, () => isTopla(s.T * 1000, s.v, s.d * 1000 / s.v) / 1e6, () => s.n * (s.m * g * s.v * s.p / 100 + s.fr * s.v) / 1000, () => isTopla(s.mu * s.Nk, s.v, 60) / 1000, () => isTopla(s.F, s.v, s.t * 60) / 1000][s.kurgu](),
  2: (s) => [0, () => kok((L) => L * 32 * s.e / 100 - s.F * s.d / 1000, 0, 1e4), () => kok((x) => x * s.e / 100 - s.T * s.v, 0, 1e6), () => s.n * (s.m * g * s.v * s.p / 100 + s.fr * s.v) * 1800 / 3.6e6, () => kok((x) => x * s.e / 100 - s.mu * s.Nk * s.v, 0, 1e6), () => kok((x) => x * s.e / 100 - s.F * s.v * s.t * 60 / 1000, 0, 1e6)][s.kurgu](),
} };

// ---- e12c-enerji-grafik: grafik iki noktadan kurulur; cisim bu enerjiyle adım adım ilerletilir ----
const yolla = (E, F, d, n = 4000) => { for (let i = 0; i < n; i++) E -= F * d / n; return E; }; // F: hareketi yavaşlatan (−: hızlandıran) kuvvet
const kuvvet = (Ea, Eb, d) => kok((F) => yolla(Ea, F, d, 50) - Eb, -1e6, 1e6); // enerjiyi Ea'dan Eb'ye götüren sabit kuvvet
const durma = (E, F) => { let x = 0; const dx = E / F / 20000; while (E > 1e-9 * F) { E -= F * dx; x += dx; } return x; };
const surat = (E, m) => kok((v) => 0.5 * m * v * v - E, 0, 1e4);
S["fiz12-enerji-enerji-grafik-kolay"] = (s) => [0, () => kuvvet(s.E0, 0, s.d), () => kuvvet(s.E0, s.E1, s.d), () => kuvvet(s.E0 * 1000, s.E1 * 1000, s.d), () => -kuvvet(0, s.E1, s.d), () => kuvvet(s.E0 * 1e3, 0, s.d)][s.kurgu]();
S["fiz12-enerji-enerji-grafik-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return durma(s.E0, kuvvet(s.E0, s.E1, s.d));
    case 2: return surat(s.E1, s.m);
    case 3: return kok((m) => yolla(s.E0 * 1000, m * g, s.d, 50) - s.E1 * 1000, 0, 1e4);
    case 4: return kok((f) => yolla(0, f - s.F, s.d, 50) - s.E1, 0, 1e4);
    default: { const M = s.m * 1000, v0 = surat(s.E0 * 1e6, M); return kok((a) => v0 * v0 / (2 * a) - s.d, 1e-3, 1e3); }
  }
};
S["fiz12-enerji-enerji-grafik-iki-bolum-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const f1 = kuvvet(s.E0, s.E1, s.d), f2 = f1 - f1 * (100 - s.p) / 100; return durma(s.E1, f2) - durma(s.E1, f1); }
    case 2: return kuvvet(s.E1, 0, s.xs - s.d1) / kuvvet(s.E0, s.E1, s.d1);
    case 3: { const G = kuvvet(s.E1 * 1000, s.Es * 1000, s.hs - s.h1), F = kuvvet(s.E0 * 1000, s.E1 * 1000, s.h1); return kok((q) => G * q / 100 - F, 0, 1e3); }
    case 4: { const f = kuvvet(s.E1, 0, s.xs - s.d1); return kok((F) => yolla(0, f - F, s.d1, 50) - s.E1, 0, 1e4); }
    default: { const fren = kuvvet(s.E1 * 1e3, 0, s.xs - s.d1); return kok((T) => yolla(s.E0 * 1e3, fren + T, s.d1, 50) - s.E1 * 1e3, 0, 1e4); }
  }
};
S["fiz12-enerji-enerji-grafik-acik"] = { parts: {
  0: (s) => [0, () => kuvvet(s.E0, 0, s.d), () => s.E0 - s.E1, () => s.E0 - s.E1, () => -kuvvet(0, s.E1, s.d), () => kuvvet(s.E0 * 1e3, 0, s.d)][s.kurgu](),
  1: (s) => [0, () => kok((mu) => yolla(s.E0, mu * 20 * g, s.d, 50), 0, 10), () => kuvvet(s.E0, s.E1, s.d), () => kuvvet(s.E0 * 1000, s.E1 * 1000, s.d), () => s.F + kuvvet(0, s.E1, s.d), () => surat(s.E0 * 1e6, s.m * 1000)][s.kurgu](),
  2: (s) => [0, () => surat(s.E0, 20), () => surat(s.E1, s.m), () => (s.E0 - s.E1) / (s.d / s.u), () => surat(s.E1, s.m),
    () => { const M = s.m * 1000, F = kuvvet(s.E0 * 1e6, 0, s.d); let v = surat(s.E0 * 1e6, M), t = 0; const dt = 1e-3; while (v > 0) { v -= F / M * dt; t += dt; } return Math.round(t * 100) / 100; }][s.kurgu](),
} };

module.exports = S;
