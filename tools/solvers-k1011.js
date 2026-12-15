// Bağımsız çözücüler — k1011 (10–11. sınıf eksik hücreler). Kalıp formüllerini kopyalamaz:
// düşey hareket evreleri küçük zaman adımlarıyla benzetilir; grafik alanı yerine konum adım adım toplanır,
// bilinmeyen başlangıç değerleri kök bularak (ikiye bölme) aranır.
"use strict";
const S = {};
// evreler: [{a, T}] (sabit ivme, süre); v0 başlangıç hızı → {x, v}. Her evre 1000 eşit adıma bölünüp
// adım başına x += v·dt + ½·a·dt² ile toplanır (grafik alanı formülü kullanılmaz).
const benzet = (v0, evreler) => {
  let x = 0, v = v0;
  for (const e of evreler) { const n = 1000, dt = e.T / n; for (let i = 0; i < n; i++) { x += v * dt + 0.5 * e.a * dt * dt; v += e.a * dt; } }
  return { x, v };
};
// ivme a ile v0'dan başlayan hareket, konum D'ye ilk vardığında → {t, v}
const varana = (v0, a, D) => { const t = kok((tt) => benzet(v0, [{ a, T: tt }]).x - D, 0, 1e3); return { t, v: v0 + a * t }; };
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 80; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };

S["fiz11-hareket-vt-alan-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return benzet(0, [{ a: 10, T: s.T }]).x;
  if (k === 2) return benzet(s.v0, [{ a: 10, T: s.T }]).x;
  if (k === 3) return benzet(s.v0, [{ a: -10, T: s.v0 / 10 }]).x;
  if (k === 4) return benzet(s.u, [{ a: 0, T: s.t2 - s.t1 }]).x;
  if (k === 5) return benzet(0, [{ a: 1.6, T: s.T }]).x;
};
S["fiz11-hareket-vt-eksik-deger-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return varana(0, 10, s.h).v;
  if (k === 2) { const g = kok((gg) => benzet(gg * s.T, [{ a: -gg, T: s.T }]).x - s.H, 0.01, 100); return g * s.T; }
  if (k === 3) return kok((u) => benzet(u, [{ a: 10, T: s.T }]).x - s.h, 0, 100);
  if (k === 4) return kok((g) => benzet(0, [{ a: g, T: s.T }]).x - s.h, 0.01, 100);
  if (k === 5) return kok((u) => benzet(u, [{ a: 0, T: s.t2 - s.t1 }]).x - s.d, 0, 100);
};
S["fiz11-hareket-vt-iki-evre-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const t = kok((tt) => benzet(s.v0, [{ a: -10, T: tt }]).v + s.V, 0, 100); return -benzet(s.v0, [{ a: -10, T: t }]).x; }
  if (k === 2) { const r = benzet(0, [{ a: s.a, T: s.t1 }]); return r.x + benzet(r.v, [{ a: -10, T: r.v / 10 }]).x; }
  if (k === 3) { const t = kok((tt) => benzet(s.u, [{ a: 10, T: tt }]).v - s.V, 0, 100); return benzet(s.u, [{ a: 10, T: t }]).x; }
  if (k === 4) { const r = benzet(0, [{ a: 10, T: s.t1 }]); return r.x + benzet(r.v, [{ a: (s.u - r.v) / s.t2, T: s.t2 }]).x; }
  if (k === 5) { const t1 = kok((tt) => benzet(0, [{ a: 10, T: tt }]).v - s.V, 0, 100), h1 = benzet(0, [{ a: 10, T: t1 }]).x; const h2 = benzet(s.V2, [{ a: -10, T: s.V2 / 10 }]).x; return h1 - h2; }
};

// cetvel: d (cm) yolu ivme g ile düşme süresi (kök bulmayla)
const dusmeSure = (dcm, g = 10) => varana(0, g, dcm / 100).t;
S["fiz11-hareket-cetvel-tepki-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 4) return dusmeSure(s.d, 1.6);
  if (k === 5) return benzet(0, [{ a: 10, T: s.t }]).x * 100;
  return dusmeSure(s.d);
};
S["fiz11-hareket-cetvel-tepki-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dusmeSure(s.dA) - dusmeSure(s.dB);
  if (k === 2) return varana(0, 10, s.d / 100).v;
  if (k === 3) return (benzet(0, [{ a: 10, T: s.t2 }]).x - benzet(0, [{ a: 10, T: s.t1 }]).x) * 100;
  if (k === 4) return dusmeSure(s.d2) / dusmeSure(s.d1);
  if (k === 5) return dusmeSure(s.L);
};
S["fiz11-hareket-cetvel-tepki-zor"] = (s) => {
  const k = s.kurgu;
  const dur = (v, a) => benzet(v, [{ a: -a, T: v / a }]).x;
  if (k === 1) return benzet(s.v, [{ a: 0, T: dusmeSure(s.d) }]).x + dur(s.v, s.a);
  if (k === 2) { const v = varana(0, 10, s.d / 100).v; return kok((a) => dur(v, a) - s.s / 100, 1, 1e4); }
  if (k === 3) { const t = dusmeSure(s.d); return benzet(0, [{ a: 10 + s.a, T: t }]).x * 100; }
  if (k === 4) return benzet(0, [{ a: 1.6, T: dusmeSure(s.d) }]).v;
  if (k === 5) return benzet(s.v, [{ a: 0, T: 4 * dusmeSure(s.d) }]).x + dur(s.v, s.a);
};

S["fiz11-hareket-asagi-atis-hiz-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 3) return kok((t) => benzet(s.v0, [{ a: 10, T: t }]).v - s.v, 0, 100);
  return benzet(s.v0, [{ a: k === 5 ? 1.6 : 10, T: s.t }]).v;
};
S["fiz11-hareket-asagi-atis-yol-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return benzet(s.v0, [{ a: 10, T: s.t }]).x;
  if (k === 2) return kok((u) => benzet(u, [{ a: 10, T: s.t }]).x - s.h, 0, 200);
  if (k === 3) return varana(s.v0, 10, s.h).v;
  if (k === 4) return benzet(s.v0, [{ a: 10, T: s.t }]).x / s.t;
  if (k === 5) return benzet(s.v0, [{ a: 1.6, T: s.t }]).x;
};
S["fiz11-hareket-asagi-atis-iki-cisim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const T = varana(0, 10, s.h).t; return kok((u) => benzet(u, [{ a: 10, T: T - s.dt }]).x - s.h, 0, 200); }
  if (k === 2) { // L atıldıktan τ sonra konumlar eşit
    const fark = (tau) => benzet(s.v0, [{ a: 10, T: tau }]).x - benzet(0, [{ a: 10, T: tau + s.dt }]).x;
    const tau = kok(fark, 1e-6, 50); return benzet(0, [{ a: 10, T: tau + s.dt }]).x;
  }
  if (k === 3) { // v₀: yukarı atılanın geri dönüş süresi ile iniş farkı; h: aşağı atılanın yolu
    const v0 = kok((u) => kok((t) => benzet(u, [{ a: -10, T: t }]).v + u, 1e-6, 100) - s.dT, 0.01, 100);
    return benzet(v0, [{ a: 10, T: s.t1 }]).x;
  }
  if (k === 4) return varana(s.v0, 10, s.h).t;
  if (k === 5) { const T = varana(0, 10, s.h).t; return kok((u) => benzet(u, [{ a: 1.6, T }]).x - s.h, 0, 200); }
};

// damlalar: her damla için düşme yolu benzetimle; aralıklar konum farkından
const dus = (t, g = 10) => benzet(0, [{ a: g, T: t }]).x;
S["fiz11-hareket-damla-aralik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dus(s.dt) * 100;
  if (k === 2) return dus(2 * s.dt) * 100;
  if (k === 3) { const dt = varana(0, 10, s.d1 / 100).t; return (dus(3 * dt) - dus(2 * dt)) * 100; }
  if (k === 4) return benzet(0, [{ a: 10, T: s.dt }]).v;
  if (k === 5) return dus(4 * s.dt) * 100;
};
S["fiz11-hareket-damla-kanit-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((dt) => (dus(2 * dt) - dus(dt)) * 100 - s.d, 1e-4, 5);
  if (k === 2) return kok((g) => (dus(3 * s.dt, g) - dus(2 * s.dt, g)) - (dus(2 * s.dt, g) - dus(s.dt, g)) - (s.d2 - s.d1) / 100, 0.1, 100);
  if (k === 3) return varana(0, 10, s.H).t / 3;
  if (k === 4) { const u = s.x3 / 5 / 100, dt = varana(0, 10, u).t; return dus(3 * dt) * 100; }
  if (k === 5) return (dus(s.t + s.dt) - dus(s.t)) * 100;
};
S["fiz11-hareket-damla-olcum-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const dt = s.T / s.N; return kok((g) => dus(dt, g) - s.H / 100, 0.1, 100); }
  if (k === 2) { const dt = varana(0, 10, s.H).t / 3; return s.H - dus(2 * dt); }
  if (k === 3) return kok((t) => dus(t + s.dt) - dus(t) - s.L / 100, 0, 50);
  if (k === 4) { // Δt ve t_A'yı iki aralıktan birlikte ara
    const dt = kok((d) => (dus(1 + 2 * d) - dus(1 + d)) - (dus(1 + d) - dus(1)) - (s.d2 - s.d1) / 100, 1e-4, 5);
    return kok((t) => dus(t + dt) - dus(t) - s.d1 / 100, 0, 50);
  }
  if (k === 5) { const T = varana(0, 10, s.H).t; return s.H - dus(T - s.dt); }
};

// g ölçümü: bilinmeyen g, benzetimle ölçülen niceliği veren değer olarak kökle bulunur
const gBul = (fn) => kok(fn, 0.1, 100);
S["fiz11-hareket-g-olcum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 4) return gBul((g) => dus(s.t, g) - s.h);
  const t = k === 5 ? s.N / 240 : s.t;
  return gBul((g) => dus(t, g) - s.h / 100);
};
S["fiz11-hareket-g-olcum-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v1 = 0.02 / (s.tau1 / 1000), v2 = 0.02 / (s.tau2 / 1000); return gBul((g) => varana(v1, g, s.s / 100).v - v2); }
  if (k === 2) return gBul((g) => dus(s.t2, g) - dus(s.t1, g) - s.L / 100);
  if (k === 3) return gBul((g) => dus(Math.sqrt(s.x), g) - s.y);
  if (k === 4) { const dt = 0.05; return gBul((g) => { const u = kok((v) => benzet(v, [{ a: g, T: dt }]).x - (s.y2 - s.y1) / 100, -50, 50); return benzet(u, [{ a: g, T: 2 * dt }]).x - (s.y3 - s.y1) / 100; }); }
  if (k === 5) return gBul((g) => varana(0, g, s.h).v - s.v);
};
S["fiz11-hareket-g-olcum-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const T = varana(0, 10, s.h).t; return gBul((g) => dus(T + s.dl, g) - s.h); }
  if (k === 2) { const v1 = 0.02 / (s.tau1 / 1000); return gBul((g) => benzet(v1, [{ a: g, T: s.T }]).x - s.L / 100); }
  if (k === 3) { const g = gBul((gg) => dus(s.t1, gg) - s.h1); return varana(0, g, s.h2).v; }
  if (k === 4) { const dt = 1 / 60; return gBul((g) => { const u = kok((v) => benzet(v, [{ a: g, T: dt }]).x - s.dy1 / 100, -50, 50); const r = benzet(u, [{ a: g, T: 6 * dt }]); return benzet(r.v, [{ a: g, T: dt }]).x - s.dy2 / 100; }); }
  if (k === 5) { const v1 = 0.02 / (s.tau1 / 1000), v2 = 0.02 / (s.tau2 / 1000); return gBul((g) => benzet(v1, [{ a: g, T: s.T }]).v - v2); }
};

S["fiz11-hareket-gezegen-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return varana(0, s.g, s.h).t;
  if (k === 2) return varana(0, s.g, s.h).v;
  if (k === 3) { const h = dus(s.tD, 10); return varana(0, s.g, h).t; }
  if (k === 4) return benzet(0, [{ a: s.g, T: s.t }]).v;
  if (k === 5) return benzet(0, [{ a: s.g, T: s.t }]).x;
};

// ---- açık uçlu ----
const yukariAtis = (s) => {  // yukarı +; benzetimle tepe ve H aşağıya varış
  const tT = kok((t) => s.v0 - s.g * t, 0, 100);
  const tY = kok((t) => benzet(s.v0, [{ a: -s.g, T: t }]).x + s.H, tT, 1e3);
  return { tT, hm: s.H + benzet(s.v0, [{ a: -s.g, T: tT }]).x, tY };
};
S["yazili-hareket-k1011-yukari-atis-vt"] = { parts: { 0: (s) => yukariAtis(s).tT, 1: (s) => yukariAtis(s).hm, 2: (s) => yukariAtis(s).tY } };
S["yazili-hareket-k1011-tepki-suresi"] = { parts: {
  0: (s) => varana(0, s.g, s.d / 100).t,
  1: (s) => varana(0, s.g, s.d / 100).v,
  2: (s) => (s.V / 3.6) * varana(0, s.g, s.d / 100).t,
} };
S["yazili-hareket-k1011-asagi-atis-iki-cisim"] = { parts: {
  0: (s) => varana(s.v0, s.g, s.H).t,
  1: (s) => varana(s.v0, s.g, s.H).v,
  2: (s) => s.H - dus(varana(s.v0, s.g, s.H).t, s.g),
} };
S["yazili-hareket-k1011-damla-dizisi"] = { parts: {
  0: (s) => varana(0, s.g, s.H).t / (s.N - 1),
  1: (s) => { const dt = varana(0, s.g, s.H).t / (s.N - 1); return s.H - dus((s.N - 2) * dt, s.g); },
  2: (s) => dus(varana(0, s.g, s.H).t / (s.N - 1), s.g),
} };
S["yazili-hareket-k1011-isik-kapisi-g"] = { parts: {
  0: (s) => (s.D / 100) / (s.tau1 / 1000),
  1: (s) => { const v1 = (s.D / 100) / (s.tau1 / 1000), v2 = (s.D / 100) / (s.tau2 / 1000); return kok((g) => varana(v1, g, (s.d2 - s.d1) / 100).v - v2, 0.1, 100); },
} };

module.exports = S;
