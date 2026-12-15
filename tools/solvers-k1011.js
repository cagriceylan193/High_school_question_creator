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

module.exports = S;
