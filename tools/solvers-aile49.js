// questions/fizik-*-aile49.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// [[fiz11-elektrostatik-dokunma-kuvvet-orta
// -- elektrostatik (questions/fizik-elektrostatik-aile49.js): yükleri adım adım paylaştırıp SI'de Coulomb yasasıyla çözer --
const C49 = { k: 9e9, F: (q1, q2, r) => 9e9 * Math.abs(q1 * q2) / (r * r) };
const paylas = (qs, w) => { const T = qs.reduce((a, b) => a + b, 0), W = w.reduce((a, b) => a + b, 0); return w.map((x) => T * x / W); }; // ağırlıklı paylaşım
S["fiz11-elektrostatik-dokunma-kuvvet-orta"] = (s) => {
  const k = s.kurgu, uC = 1e-6;
  if (k === 1) { const [p, q] = paylas([s.a * uC, -s.b * uC], [1, 1]); return C49.F(p, q, s.r / 100); }
  if (k === 2) { let A = s.Q * uC, B = 0, C = 0; [A, B] = paylas([A, B], [1, 1]); [A, C] = paylas([A, C], [1, 1]); return C49.F(B, C, s.r / 100); }
  if (k === 3) { const [p, q] = paylas([s.a * uC, 0], [s.R, 2 * s.R]); return C49.F(p, q, s.r / 100); }
  if (k === 4) { const kure = s.q * uC; return C49.F(kure, s.Q * uC, s.d / 100); }                // tüm yük kabuğa geçer
  const q = -s.n * 1e10 * 1.6e-19, [p, r] = paylas([q, 0], [1, 1]);
  return C49.F(p, r, s.r / 100) * 1e6;                                                         // N → μN
};
// fiz11-elektrostatik-dokunma-kuvvet-orta]]

// [[fiz11-elektrostatik-kuvvet-olcum-orta
// ölçüm düzenekleri: okumadan SI'de kuvveti bulur, Coulomb yasasını sayısal olarak ters çevirir (ikiye bölme ile kök arama)
const kok49 = (g, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
S["fiz11-elektrostatik-kuvvet-olcum-orta"] = (s) => {
  const k = s.kurgu, nC = 1e-9, uC = 1e-6, g = 10;
  if (k === 1) { const F = (s.D / 1000) * g; return kok49((Q) => C49.F(s.q * nC, Q * nC, s.r / 100) - F, 0, 1e4); }
  if (k === 2) { const F = (s.D / 1000) * g; return kok49((r) => C49.F(s.q * nC, s.Q * nC, r) - F, 1e-4, 10) * 100; }
  if (k === 3) return kok49((q) => C49.F(q * uC, s.Q * uC, s.r / 100) - s.F, 0, 1e3);
  if (k === 4) { const Fmin = (s.m / 1000) * g / s.mu; return kok49((Q) => C49.F(s.q * nC, Q * nC, s.r / 100) - Fmin, 0, 1e5); }
  return C49.F(s.q * nC, s.Q * nC, s.r / 100) / g * 1000;
};
// fiz11-elektrostatik-kuvvet-olcum-orta]]

// [[fiz11-hareket-karsilikli-yaklasma-orta
// karşılıklı yaklaşma: iki cismin konumlarını ayrı ayrı yazar, aradaki uzaklığın sıfırlandığı anı ikiye bölmeyle bulur
S["fiz11-hareket-karsilikli-yaklasma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok49((t) => s.d - s.a1 * t * t / 2 - s.a2 * t * t / 2, 0, 1e3);
  if (k === 2) { const t = kok49((t) => s.d - s.v * t - s.a * t * t / 2, 0, 1e3); return s.a * t * t / 2; }
  if (k === 3) { const yK = (t) => s.h - s.a * t * t / 2, yA = (t) => s.a * t * t / 2; return kok49((t) => yK(t) - yA(t), 0, 1e3); }
  if (k === 4) { // her araç ayrı ayrı durana kadar yürütülür (küçük adımlarla)
    const dur = (v, a) => { let x = 0, u = v; const dt = 1e-5; while (u > 0) { x += u * dt - a * dt * dt / 2; u -= a * dt; } return x; };
    return dur(s.v1, 5) + dur(s.v2, 4);
  }
  const xA = (t) => s.vA * t, xB = (t) => (t > s.T0 ? s.a * (t - s.T0) * (t - s.T0) / 2 : 0);
  return kok49((t) => s.d - xA(t) - xB(t), 0, 1e3);
};
// fiz11-hareket-karsilikli-yaklasma-orta]]

// [[fiz11-hareket-oran-olcekleme-orta
// oran-ölçekleme: önce ivmeyi verilen ilk durumdan sayısal olarak bulur, sonra istenen durumu doğrudan kinematikle hesaplar
S["fiz11-hareket-oran-olcekleme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = 2 * s.d1 / (s.t1 * s.t1); return Math.sqrt(2 * s.D / a); }
  if (k === 2) { const a = (s.v1 * s.v1) / (2 * s.d1); return (s.v2 * s.v2) / (2 * a); }
  if (k === 3) { const a = (s.v1 * s.v1) / (2 * s.L1); return Math.sqrt(2 * a * s.L); }
  if (k === 4) { const a = kok49((a) => a / 2 - s.x1, 0, 100); return a * s.T; }
  const v0 = 7, v1 = v0 / s.n, a = (v0 * v0 - v1 * v1) / (2 * s.d); return (v1 * v1) / (2 * a);
};
// fiz11-hareket-oran-olcekleme-orta]]

// [[fiz11-kuvvet-ust-uste-blok-orta
// üst üste bloklar: her cisim için ayrı Newton denklemi; kaymama sınırı üstteki cismin en büyük sürtünme kuvvetinden
S["fiz11-kuvvet-ust-uste-blok-orta"] = (s) => {
  const k = s.kurgu, g = 10;
  if (k === 1) { const aMax = (s.mu * s.m * g) / s.m; return (s.M + s.m) * aMax; }
  if (k === 2) { const aMax = s.mu * g; return s.v / aMax; }
  if (k === 3) { const fMax = s.mu * s.m * g, aMax = fMax / s.M; return s.m * aMax + fMax; } // üstteki: F − f = m·a
  if (k === 4) { const aMax = s.mu * g; return (s.v * s.v) / (2 * aMax); }
  const a = kok49((a) => s.F - s.mk * (s.M + s.m) * g - (s.M + s.m) * a, -100, 100); return s.m * a;
};
// fiz11-kuvvet-ust-uste-blok-orta]]

// [[fiz11-kuvvet-dusey-ip-zinciri-orta
// düşey ip zinciri: her cisim için ayrı serbest cisim diyagramı (yukarı +), ipler alttan üste doğru çözülür
S["fiz11-kuvvet-dusey-ip-zinciri-orta"] = (s) => {
  const k = s.kurgu, g = 10;
  const zin = (m1, m2, ay) => { const T2 = m2 * (g + ay), T1 = T2 + m1 * (g + ay); return [T1, T2]; }; // ay: yukarı yönlü ivme (işaretli)
  if (k === 1) return zin(s.m1, s.m2, s.a)[0];
  if (k === 2) return zin(s.m1, s.m2, -s.a)[1];
  if (k === 3) { const ay = s.T2 / s.m2 - g; return zin(s.m1, s.m2, ay)[0]; }
  if (k === 4) return kok49((ay) => zin(s.m1, s.m2, ay)[0] - s.Tm, 0, 100);
  const [T1, T2] = zin(s.m1, s.m2, s.a); return T1 - T2;
};
// fiz11-kuvvet-dusey-ip-zinciri-orta]]

// [[fiz11-momentum-kutle-merkezi-yurume-orta
// kütle merkezi: konumları yazıp toplam kütle merkezinin başlangıç ve son konumunu eşitleyen yer değiştirmeyi kökle bulur
const km49 = (ms, xs) => ms.reduce((t, m, i) => t + m * xs[i], 0) / ms.reduce((t, m) => t + m, 0);
S["fiz11-momentum-kutle-merkezi-yurume-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) { // küçük cisim büyüğe göre +L gider; büyük cisim X kadar kayar (işaretli)
    const m = s.m, M = s.M, L = s.L, X = kok49((X) => km49([m, M], [L + X, X]) - km49([m, M], [0, 0]), -100, 100);
    return k === 1 ? Math.abs(X) : Math.abs(X) * 100;
  }
  if (k === 2) { const Y = kok49((Y) => km49([s.m, s.M], [s.h + Y, Y]), -100, 100); return s.h + Y; }
  if (k === 3) { const xA = kok49((xA) => km49([s.mA, s.mB], [xA, xA]) - km49([s.mA, s.mB], [0, s.L]), -100, 100); return xA; }
  return kok49((m) => km49([m, s.M], [s.L - s.x, -s.x]), 0.001, 1e4); // köpek suya göre L − x, sal −x; kütle merkezi 0'da kalmalı
};
// fiz11-momentum-kutle-merkezi-yurume-orta]]

// [[fiz11-momentum-kutle-degisimi-orta
// kütle değişimi: parçaların önceki ve sonraki yatay momentumlarını ayrı ayrı yazıp bilinmeyen hızı kökle bulur
S["fiz11-momentum-kutle-degisimi-orta"] = (s) => {
  const k = s.kurgu, p = (ms, vs) => ms.reduce((t, m, i) => t + m * vs[i], 0);
  if (k === 1) return kok49((x) => p([s.M + s.m], [x]) - p([s.M, s.m], [s.v, 0]), -100, 100);
  if (k === 2) return kok49((x) => p([s.M, s.m], [x, 0]) - p([s.M + s.m], [s.v]), -100, 100);
  if (k === 3) return kok49((x) => p([s.M - s.m, s.m], [x, s.v]) - p([s.M], [s.v]), -100, 100);
  if (k === 4) return kok49((x) => p([s.M - s.m, s.m], [x, s.u]) - p([s.M], [s.v]), -100, 100);
  return kok49((x) => p([s.M + s.m], [x]) - p([s.M, s.m], [s.v1, s.v2]), -100, 100);
};
// fiz11-momentum-kutle-degisimi-orta]]

// [[fiz11-enerji-atis-surat-orta
// atışta enerji: hareketi adım adım (yatay + düşey bileşenler, 45° varsayımıyla) benzetir; açıdan bağımsızlık sayısal olarak sınanır
const atis49 = (v0, dh, aci = 45) => { // fırlatma noktasından dh yükseklik farkına (yukarı +) inişte ulaşınca sürat
  const r = aci * Math.PI / 180; let vx = v0 * Math.cos(r), vy = v0 * Math.sin(r), y = 0; const dt = 1e-5;
  for (let i = 0; i < 2e7; i++) { const yn = y + vy * dt - 5 * dt * dt; const vyn = vy - 10 * dt; if ((dh >= 0 && vyn < 0 && yn <= dh && y >= dh) || (dh < 0 && yn <= dh)) return Math.hypot(vx, vyn); y = yn; vy = vyn; }
  return NaN;
};
S["fiz11-enerji-atis-surat-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return atis49(s.v0, s.H - s.h0, 75);
  if (k === 2) return atis49(s.v0, -s.h, 30);
  if (k === 3) return kok49((v0) => 0.5 * v0 * v0 - 0.5 * s.v * s.v - 10 * s.H, 0, 200);
  if (k === 4) { const v = atis49(s.v0, s.h, 60); return 0.5 * s.m * v * v; }
  return kok49((h) => 0.5 * s.v0 * s.v0 - 0.5 * s.vt * s.vt - 10 * h, 0, 100);
};
// fiz11-enerji-atis-surat-orta]]

// [[fiz11-tork-asili-mobil-orta
// asılı mobil: her çubuk için ip noktasına göre tork dengesi; bilinmeyen kök bulma ile çözülür, alttan üste toplam kütle taşınır
const tork49 = (yukler, xp) => yukler.reduce((t, [m, x]) => t + m * (x - xp), 0); // [kütle, konum] listesi, ip noktasına göre net tork
S["fiz11-tork-asili-mobil-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const alt = kok49((mt) => tork49([[s.mA, 0], [mt, s.a1 + s.b1]], s.a1), 0, 1e4); return alt - s.mB; } // alt düzeneğin toplamından alt sol kütle çıkar
  if (k === 2) return kok49((x) => tork49([[s.m1, 0], [s.M, s.L / 2], [s.m2, s.L]], x), 0, s.L);
  if (k === 3) return kok49((x) => tork49([[s.mA, 0], [s.mB + s.mC, s.L1]], x), 0, s.L1);
  if (k === 4) { const x0 = kok49((x) => tork49([[s.m1, 0], [s.m2, s.L]], x), 0, s.L), x1 = kok49((x) => tork49([[s.m1, 0], [s.m2 + s.dm, s.L]], x), 0, s.L); return x1 - x0; }
  const m3 = kok49((m) => tork49([[m, 0], [s.q, s.a3 + s.b3]], s.a3), 0, 1e4), m2 = kok49((m) => tork49([[m, 0], [m3 + s.q, s.a2 + s.b2]], s.a2), 0, 1e4);
  const m1 = kok49((m) => tork49([[m, 0], [m2 + m3 + s.q, s.a1 + s.b1]], s.a1), 0, 1e4); return m1 + m2 + m3 + s.q;
};
// fiz11-tork-asili-mobil-orta]]

// [[fiz11-hareket-dusus-frenleme-zor
// düşüş + frenleme: iki evre küçük zaman adımlarıyla ayrı ayrı benzetilir (1. evre g ile hızlanma, 2. evre a ile yavaşlama)
const evre49 = (v0, ivme, dur) => { let v = v0, x = 0, t = 0; const dt = 1e-5; while (!dur(v, x, t)) { x += v * dt + ivme * dt * dt / 2; v += ivme * dt; t += dt; } return { v, x, t }; };
S["fiz11-hareket-dusus-frenleme-zor"] = (s) => {
  const k = s.kurgu, g = 10;
  if (k === 1) { const vb = Math.sqrt(2 * g * s.h1); const e2 = evre49(vb, -s.a, (v) => v <= s.vf); return s.h1 + e2.x ; }
  if (k === 2) { const v = Math.sqrt(2 * g * s.h); return kok49((a) => v * v / (2 * a) - s.d, 0.01, 1000); }
  if (k === 3) { const v = Math.sqrt(2 * g * s.h), a = kok49((a) => v * v / (2 * a) - s.d / 100, 0.01, 1e5); return (v / a) * 1000; }
  if (k === 4) { const v1 = s.v0 + g * s.t1; const e2 = evre49(v1, -s.a, (v) => v <= 0); return s.v0 * s.t1 + 5 * s.t1 * s.t1 + e2.x ; }
  const t1 = Math.sqrt(2 * s.L / g), v = g * t1, a = v * v / (2 * (s.D - s.L)); return t1 + v / a;
};
// fiz11-hareket-dusus-frenleme-zor]]

// [[fiz11-hareket-geri-donus-yol-zor
// geri dönüş: hız v(t) = v₀ − a·t sayısal olarak taranır; yol = ∫|v|dt, konum = ∫v dt (kapalı formül kullanılmaz)
const tara49 = (v0, a, dur) => { let v = v0, yol = 0, x = 0, t = 0; const dt = 1e-5; while (!dur(yol, t)) { const vy = v - a * dt; yol += (Math.abs(v) + Math.abs(vy)) * dt / 2; x += (v + vy) * dt / 2; v = vy; t += dt; } return { yol, x, t }; };
S["fiz11-hareket-geri-donus-yol-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return tara49(s.v0, s.a, (y, t) => t >= s.T - 5e-6).yol;
  if (k === 2) return tara49(s.v0, s.a, (y, t) => t >= s.T - 5e-6).yol / s.T;
  if (k === 3) return tara49(s.v0, s.a, (y) => y >= s.S).t;
  if (k === 4) return -tara49(s.v0, s.a, (y, t) => t >= s.T - 5e-6).x;
  return tara49(s.v0, 10, (y, t) => t >= s.T - 5e-6).yol;
};
// fiz11-hareket-geri-donus-yol-zor]]

module.exports = S;
