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

module.exports = S;
