// Bağımsız çözücüler — aile-97 (#103). Kalıp formüllerini kopyalamaz: gölge sorularında ışın doğrusunu
// koordinatla kurup yerle/duvarla kesiştirir; sınır açısında Snell yasasından açıyı hesaplar;
// hareket sorularında konumu küçük
// adımlarla sayısal benzetir ve bilinmeyeni kök bularak çözer; kılcallıkta h·r = sabit ilişkisini
// kesit alanı/çap üzerinden kurar.
"use strict";
const S = {};
const rad = (d) => (d * Math.PI) / 180;
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 80; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
// Işın: tepeden (0, H) noktasından, yere eğimi tan α olan doğru → yere değdiği x
const yereDeger = (H, tanA) => H / tanA;
const tanSin = (sn) => sn / Math.sqrt(1 - sn * sn);
// Sabit ivmeli hareketi T süresi boyunca benzet (son adım tam T'de biter): [x, v]
const benzetT = (v0, a, T, dt = 1e-3) => { let t = 0, x = 0, v = v0; while (t < T - 1e-12) { const h = Math.min(dt, T - t), v2 = v + a * h; x += ((v + v2) / 2) * h; v = v2; t += h; } return [x, v]; };
// Sabit ivmeli hareketi küçük adımlarla benzet: koşul sağlanınca [t, x, v] döndür
const benzet = (v0, a, dur, dt = 1e-4) => { let t = 0, x = 0, v = v0; while (!dur(t, x, v) && t < 1e4) { const v2 = v + a * dt; x += ((v + v2) / 2) * dt; v = v2; t += dt; } return [t, x, v]; };

S["fiz10-optik-gunes-golge-boy-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const tanA = s.h1 / s.s1; return kok((H) => yereDeger(H, tanA) - s.s2, 0, 1000); }
  if (k === 2) return yereDeger(s.H, s.h1 / s.s1);
  if (k === 3) return yereDeger(s.H, tanSin(s.sn));
  if (k === 4) { const tanA = 1 / s.k; return s.H - s.d * tanA; } // ışın doğrusu x = d'de yerden yükseklik
  if (k === 5) return yereDeger(s.H, tanSin(0.6)) - yereDeger(s.H, tanSin(0.8));
};
S["fiz10-optik-sinir-acisi-kolay"] = (s) => {
  const k = s.kurgu;
  const sinirSin = (n1, n2) => Math.sin(rad(kok((c) => n1 * Math.sin(rad(c)) - n2, 0, 90)));
  if (k === 1) return sinirSin(s.n, 1);
  if (k === 2) return kok((n) => n * s.sc - 1, 1, 10);
  if (k === 3) return sinirSin(s.n1, s.n2);
  if (k === 4) return sinirSin(3 / s.v1, 1);
  if (k === 5) { const r = kok((r) => Math.sin(rad(r)) - s.n * s.si, 0, 90); return Math.sin(rad(r)); }
};
S["fiz11-hareket-xt-parabol-kolay"] = (s) => {
  const k = s.kurgu;
  const konum = (v0, a, t) => benzetT(v0, a, t)[0];
  if (k === 1) return kok((a) => konum(0, a, s.t1) - s.x1, 0, 50);
  if (k === 2) return kok((v0) => benzetT(v0, -v0 / s.t0, s.t0)[0] - s.x0, 0.1, 100);
  if (k === 3) { const a = (2 * s.x1) / (s.t1 * s.t1); return konum(0, a, s.t2); }
  if (k === 4) { const a = kok((a) => konum(0, a, s.t1) - s.x1, 0, 50); return benzetT(0, a, s.t1)[1]; }
  if (k === 5) return kok((a) => konum(s.v0, a, s.t1) - s.x1, 0, 50);
};
S["fiz11-hareket-ivmeli-uzun-cisim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return benzet(0, s.a, (t, x) => x >= s.L, 1e-4)[0];
  if (k === 2) return benzet(0, s.a, (t, x) => x >= s.L, 1e-4)[2];
  if (k === 3) return benzetT(s.v0, s.a, s.t)[0] - s.L;
  if (k === 4) return kok((a) => benzetT(s.v0, -a, s.v0 / a)[0] - (s.L + s.T), 0.01, 10);
  if (k === 5) return kok((a) => benzetT(s.v1, a, (s.v2 - s.v1) / a)[0] - s.L, 0.01, 20);
};
S["fiz9-madde-kilcal-yukselme-kolay"] = (s) => {
  const k = s.kurgu;
  const C = (h, r) => h * r; // h·r sabiti
  if (k === 1) return C(s.h1, s.r1) / s.r2;
  if (k === 2) return 2 * (C(s.h1, s.d1 / 2) / s.h2);
  if (k === 3) { const rL = 1, c = C(s.hL, rL); return c / s.hK / rL; }
  if (k === 4) { const r1 = 1, A1 = Math.PI * r1 * r1, r2 = Math.sqrt((s.k * A1) / Math.PI); return C(s.h1, r1) / r2; }
  if (k === 5) return C(s.c1, s.r1) / s.r2;
};
S["fiz9-madde-gaz-ozkutle-degisim-kolay"] = (s) => {
  const k = s.kurgu;
  // kütle = özkütle × hacim (kg/m³ ve L → g); kütle korunur ya da değişir, sonra yeni hacme bölünür
  if (k === 1) { const m = s.d1 * s.V1; return m / s.V2; }
  if (k === 2) { const m = s.d1 * s.V + s.dm; return m / s.V; }
  if (k === 3) { const m = s.d1 * s.V1; return kok((V) => m / V - s.d2, 1e-3, 1e5); }
  if (k === 4) { const m = 1; return m / s.VK / (m / s.VL); }
  if (k === 5) { const V = 1, m = s.d1 * V, kalan = m - (m * s.p) / 100; return kalan / V; }
};
module.exports = S;
