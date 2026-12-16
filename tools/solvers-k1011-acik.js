// Bağımsız çözücüler — k1011 açık uçlu (10. sınıf deprem ve dalga ölçümü, enerji kaynakları; 12. sınıf yay deneyi
// ve sürtünme tablosu). Kalıp formüllerini kopyalamaz: uzaklık ikiye bölmeyle aranır, tablolar yeniden üretilip
// en küçük karelerle eğim bulunur, enerji kuvvetin uzama boyunca sayısal integraliyle, durma uzaklığı adım
// adım benzetimle hesaplanır; enerji kaynaklarında güç birim çevirmeleriyle (J, s, kWh) ayrı ayrı kurulur.
"use strict";
const S = {};
const g = 10;
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const egim = (pts) => { const n = pts.length, mx = pts.reduce((a, p) => a + p[0], 0) / n, my = pts.reduce((a, p) => a + p[1], 0) / n; let sxy = 0, sxx = 0; for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; } return sxy / sxx; };

// --- deprem: odak uzaklığı d (km), varış farkı Δt = d/vS − d/vP ---
const depremD = (s) => kok((d) => d / s.vS - d / s.vP - s.dt, 0, 1e5);
S["yazili-dalga-k1011-deprem-rezonans"] = { parts: {
  0: (s) => depremD(s),
  1: (s) => depremD(s) / s.vP,
  2: (s) => { const T = 1 / s.fz; return T / 0.1; }, // T = 0,1·N
} };

// --- kareli ölçüm: kare sayıları × ölçek ---
S["yazili-dalga-k1011-kareli-olcum"] = { parts: {
  0: (s) => s.ak * s.kare,
  1: (s) => s.lk * s.kare,
  2: (s) => s.N / s.t,
  3: (s) => { const per = s.t / s.N; return (s.lk * s.kare) / per; }, // bir periyotta bir dalga boyu ilerler
} };

// --- enerji kaynakları: birim gücü W cinsinden kur, sonra kW / kWh ---
const birimW = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.I * s.A * (s.eta / 100);                                  // güneş: ışınım × alan × verim
  if (k === 2) { const mHava = 1.2 * s.Ar * s.vr; return 0.5 * mHava * s.vr * s.vr * (s.eta / 100); } // saniyede geçen hava kütlesinin KE'si
  if (k === 3) { const kg = s.Q * 1000; return kg * g * s.H * (s.eta / 100); }    // saniyede düşen suyun PE'si
  if (k === 4) return s.mb * s.e * 1000;                                           // kg/s × J/kg
  const J = s.qg * 6 * 3.6e6 * (s.eta / 100); return J / 3600;                      // saatte yakılan gazın elektrik enerjisi / 3600 s
};
const saat = (s) => (s.kurgu === 5 ? s.V / s.qg : s.h);
const gunlukKWh = (s) => { const n = s.kurgu === 3 || s.kurgu === 5 ? 1 : s.n; return (n * birimW(s) * saat(s) * 3600) / 3.6e6; };
S["yazili-enerji-k1011-kaynak-karsilastirma"] = { parts: {
  0: (s) => (s.kurgu === 1 ? birimW(s) : birimW(s) / 1000),
  1: (s) => gunlukKWh(s),
  2: (s) => (gunlukKWh(s) / s.Et) * 100,
} };

// --- yay deneyi: tablo (F_i, x_i) yeniden üretilir; k = eğim; enerji = ∫F dx ---
const yayTablo = (s) => [1, 2, 3, 4].map((i) => { const F = i * s.Fs; return [F / s.k, F]; }); // [x (m), F (N)]
const yayK = (s) => egim([[0, 0], ...yayTablo(s)]);
const yayEnerji = (s) => { const k = yayK(s), xm = yayTablo(s)[3][0], n = 2000; let E = 0; for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n) * xm; E += k * x * (xm / n); } return E; };
S["yazili-enerji-k1011-yay-deneyi"] = { parts: {
  0: (s) => yayK(s),
  1: (s) => ((s.fF * s.Fs) / yayK(s)) * 100,
  2: (s) => (s.kurgu === 4 ? yayEnerji(s) : yayEnerji(s) * 1000),
} };

// --- sürtünme tablosu: v² - d eğiminden μ; durma uzaklığı benzetimle; iş = ΔKE ---
const surtTablo = (s) => [0, 1, 2, 3].map((i) => { const d = i * s.d1, a = s.mu * g; return [d, s.v0sq - 2 * a * d]; });
const surtMu = (s) => -egim(surtTablo(s)) / (2 * g);
const durma = (s) => { const a = surtMu(s) * g, dt = 1e-4; let v = Math.sqrt(s.v0sq), x = 0; while (v > 0) { const vy = Math.max(0, v - a * dt); x += ((v + vy) / 2) * dt; v = vy; } return x; };
S["yazili-enerji-k1011-surtunme-tablosu"] = { parts: {
  1: (s) => surtMu(s),
  2: (s) => durma(s),
  3: (s) => { const t = surtTablo(s); return 0.5 * s.m * (t[0][1] - t[3][1]); },
} };

module.exports = S;
