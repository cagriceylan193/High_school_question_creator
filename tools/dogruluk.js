// Soru doğruluğu denetimi (tools/check.js tarafından çağrılır; tek başına da çalışır:
//   node tools/dogruluk.js [tohum] [--id a,b*] [--dosya questions/x.js] [--konu k] [--ornek N] [--sessiz])
//
// 1) Her şablondan çok sayıda soru üretip (her dilde) şunlara bakar:
//    - cevap sonlu bir sayı mı, yuvarlanınca 0'a ya da çok farklı bir değere dönüşüyor mu,
//    - çoktan seçmelide 5 şık ekranda birbirinden farklı mı, doğru şık tam bir kez ve cevapla aynı mı,
//    - hiç negatif cevap vermeyen (büyüklük soran) şablonda negatif çeldirici var mı,
//    - doğru şıkkın harfi (A–E) dengeli dağılıyor mu,
//    - metinde ışıktan hızlı, negatif kütle/süre/direnç, 1'den büyük sinüs gibi fiziksel olarak
//      olanaksız değerler var mı,
//    - Türkçe metinde değişkenden sonra ek kullanılmış mı ({k}'dir gibi: sayıya göre ek değişir).
// 2) Fizik cevaplarının bir kısmını şablondaki formülden bağımsız olarak yeniden hesaplar
//    (aşağıdaki SOLVERS tablosu) ve şablonun cevabıyla karşılaştırır.
"use strict";

const G = 10;
const SIN = { 30: 0.5, 37: 0.6, 53: 0.8, 60: Math.sqrt(3) / 2, 90: 1 };
const COS = { 30: Math.sqrt(3) / 2, 37: 0.8, 53: 0.6, 60: 0.5, 90: 0 };
// Atış yörüngesi sayısal (g = G, yukarı +): y0 yüksekliğinden (vx, vy0) ile; y = 0'a inişte durur.
// Dönüş: t, x, vx, vy (iniş anı), ymax/ttop/xtop (tepe). Son adım tam yere kadar kısaltılır.
function PROJ(vx, vy0, y0) {
  const dt = 1e-4; let t = 0, x = 0, y = y0, vy = vy0, ymax = y0, ttop = 0, xtop = 0;
  for (let i = 0; i < 1e8; i++) {
    let st = dt;
    if (vy > 0 && vy - G * st < 0) st = vy / G; // tepeye tam varış
    const yn = y + vy * st - 0.5 * G * st * st;
    if (yn <= 0 && (t > 0 || vy0 <= 0)) { st = (vy + Math.sqrt(vy * vy + 2 * G * y)) / G; t += st; x += vx * st; vy -= G * st; return { t, x, vx, vy, ymax, ttop, xtop }; }
    y = yn; vy -= G * st; x += vx * st; t += st;
    if (y > ymax) { ymax = y; ttop = t; xtop = x; }
  }
}

// Kurgu çözümleri için düğüm gerilimi yöntemi: n düğüm, dirençler [a, b, R], sabit düğümler { düğüm: V }.
// Kirchhoff akım yasası (Σ (Vj − Vi) / R = 0) Gauss eliminasyonuyla çözülür; düğüm gerilimleri döner.
function KB_NODAL(n, res, fixed) {
  const A = [...Array(n)].map(() => Array(n + 1).fill(0));
  for (let i = 0; i < n; i++) {
    if (fixed[i] !== undefined) { A[i][i] = 1; A[i][n] = fixed[i]; continue; }
    for (const [a, b, R] of res) {
      if (a === i) { A[i][i] += 1 / R; A[i][b] -= 1 / R; }
      if (b === i) { A[i][i] += 1 / R; A[i][a] -= 1 / R; }
    }
  }
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const m = A[r][c] / A[c][c]; for (let k = c; k <= n; k++) A[r][k] -= m * A[c][k]; }
  }
  return A.map((row, i) => row[n] / row[i]);
}

// Bağımsız çözümler: şablon kimliği → (değişkenler) → beklenen cevap.
// Yazılı şablonlarda { parts: { madde no: fonksiyon } }.
const SOLVERS = {
  // --- hareket (9–10) ---
  "fiz-hareket-yol": (s) => {
    // SI'ye çevir (m/s, s), x = v·t, sonra sorunun birimine dön
    const k = s.kurgu || 1;
    const vSI = k === 3 || k === 5 ? s.v : s.v / 3.6;
    const tSI = k === 3 || k === 4 ? s.t * 60 : k === 5 ? s.t : s.t * 3600;
    const x = vSI * tSI;
    return k === 3 || k === 5 ? x : x / 1000;
  },
  "fiz-hareket-xt-hiz": (s) => {
    // ilk ve son konumdan hız: (x_son − x_ilk) / Δt; kurgu 2 yükseklik (büyüklük), kurgu 5 işaretli
    const k = s.kurgu || 1;
    if (k === 2) return Math.abs(s.h1 - s.h0) / s.t;
    return (s.x1 - s.x0) / s.t;
  },
  "fiz-hareket-ortalama-hiz": (s) => {
    // bölümler [yol, süre] listesi; ortalama sürat = Σyol / Σsüre (birim: kurgunun birimi)
    const k = s.kurgu || 1;
    const seg = k === 2 ? [[s.x1, s.t1], [0, s.tm], [s.x2, s.t2]]
      : k === 3 ? [[s.x, s.x / s.v1], [s.x, s.x / s.v2]]
      : k === 4 ? [[s.x1, s.t1 / 60], [s.x2, s.t2 / 60], [s.x3, s.t3 / 60]]
      : [[s.x1, s.t1], [s.x2, s.t2]];
    return seg.reduce((a, q) => a + q[0], 0) / seg.reduce((a, q) => a + q[1], 0);
  },
  "fiz-hareket-ivme": (s) => {
    // hız adım adım güncellenir (dv = ±a·dt); kurgu 2'de istenen hıza ulaşma anı aranır
    const k = s.kurgu || 1, dt = 1e-3;
    if (k === 2) { let v = 0, t = 0; while (v < s.v - 1e-9) { v += s.a * dt; t += dt; } return t; }
    const v0 = k === 3 || k === 4 ? s.v0 : 0, sign = k === 4 ? -1 : 1;
    let v = v0;
    for (let i = 0; i < Math.round(s.t / dt); i++) v += sign * s.a * dt;
    return v;
  },
  "fiz-hareket-ivmeli-yol": (s) => {
    // konum sayısal olarak ilerletilir (v += a·dt, x += v·dt, yarım adım düzeltmeli); kurguya göre istenen büyüklük
    const k = s.kurgu || 1;
    const pos = (a, T, v0 = 0) => { const dt = 1e-4; let v = v0, x = 0; for (let i = 0; i < Math.round(T / dt); i++) { x += (v + a * dt / 2) * dt; v += a * dt; } return x; };
    if (k === 2) return (2 * pos(1, s.t)) ? (s.x / pos(1, s.t)) : NaN;       // x = a · x(a=1) → a = x / x₁
    if (k === 3) return pos(-s.a, s.v0 / s.a, s.v0);                         // durana kadar
    if (k === 4) return s.d1 * pos(1, s.n) / pos(1, 1);                       // n aralık / 1 aralık
    if (k === 5) return pos(s.a, s.n) - pos(s.a, s.n - 1);
    return pos(s.a, s.t);
  },
  "fiz-hareket-karsilasma": (s) => {
    // konumlar: x_K = vK·t, x_L = d − vL·t (dairesel pistte yollar toplamı d); eşitlik ikiye bölmeyle
    const k = s.kurgu || 1;
    const meet = (g) => { let lo = 0, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
    if (k === 3) return s.vK * s.t + s.vL * s.t;                                  // son t saniyede kapanan aralık
    const D = k === 5 ? s.d : s.d;
    const t = meet((t) => s.vK * t - (D - s.vL * t));
    if (k === 2 || k === 4) return s.vK * t;
    return t;
  },
  "fiz-hareket-yetisme": (s) => {
    // konum fonksiyonları yazılır, yetişme anı ikiye bölmeyle (sayısal) bulunur; sonra istenen büyüklük
    const meet = (g, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
    const k = s.kurgu || 1;
    if (k === 2) { const t = meet((t) => s.vK * (t - s.t0) - s.vL * t, s.t0, 1e5); return s.vL * t; }          // koşucular: çizgiden uzaklık
    if (k === 3) { const t = meet((t) => -(s.d + s.Lt) + s.vK * t - s.vL * t, 0, 1e5); return s.vK * t; }   // trenin arka ucu
    if (k === 4) { const t = meet((t) => s.vK * t - s.vL * t - s.C, 0, 1e5); return s.vK * t; }              // bir tur fark
    if (k === 5) { const t = meet((t) => -s.d + s.vK * t - s.vL * t, 0, 1e5); return s.vL * t; }            // kuleden uzaklık
    const t = meet((t) => s.vK * t - (s.d + s.vL * t), 0, 1e5); return s.vK * t;                             // araçlar: K'nin yolu
  },
  "fiz-hareket-vt-alan": (s) => {
    // v(t) köşe noktalarından parça parça doğrusal; alan sayısal (yamuk kuralı, ince adım)
    const P = [[0, s.v0], [s.t1, s.v1], [s.t2, s.v1], [s.t3, 0]];
    const v = (t) => { for (let i = 1; i < P.length; i++) if (t <= P[i][0]) return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * (t - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return 0; };
    const area = (a, b) => { const n = 20000, h = (b - a) / n; let x = 0; for (let i = 0; i < n; i++) x += (v(a + i * h) + v(a + (i + 1) * h)) * h / 2; return x; };
    const k = s.kurgu || 1;
    if (k === 4) return area(0, s.t3) / s.t3;
    if (k === 5) return area(s.t2, s.t3);
    return area(0, s.t3);
  },
  "fiz-hareket-vt-ortalama": (s) => {
    // hız parça parça yazılır (ileri, varsa bekleme, geri); yer değiştirme sayısal integralle (orta nokta)
    const p = s.p || 0, h = 1 / 1000, N = Math.round(s.t2 / h);                  // süreler tam saniye: kırılma noktaları ızgarada
    const v = (t) => (t < s.t1 ? s.v1 : t < s.t1 + p ? 0 : -s.v2);
    let x = 0;
    for (let i = 0; i < N; i++) x += v((i + 0.5) * h) * h;
    return Math.abs(x) / s.t2;
  },
  // --- kuvvet, Newton ---
  "fiz-kuvvet-agirlik": (s) => {
    // G = m·g; kurguya göre: Ay (g = 1,6), dinamometreden kütle, sabit hızda halat (ΣF = 0), masada tepki (ΣF = 0)
    const k = s.kurgu || 1;
    if (k === 2) return s.m * 1.6;
    if (k === 3) return s.W / G;
    if (k === 4 || k === 5) { const a = 0; return s.m * (G + a); }
    return s.m * G;
  },
  "fiz-kuvvet-newton2": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.m * s.a;
    if (k === 3) return s.F / s.a;
    if (k === 4) { let v = 0; const dt = 1e-3, n = Math.round(s.t / dt); for (let i = 0; i < n; i++) v += (s.F / s.m) * dt; return v; }   // hız adım adım
    return s.F / s.m;
  },
  "fiz-kuvvet-net": (s) => {
    // işaretli kuvvetler (+ sağ / aşağı); kurgu 3 aynı yön; kurgu 4 dengeleyici = −(F1 + F2)
    const k = s.kurgu || 1, F = [s.F1, k === 3 ? s.F2 : -s.F2], R = F[0] + F[1];
    return Math.abs(k === 4 ? -R : R);
  },
  "fiz-kuvvet-iki-blok": (s) => {
    // serbest cisim denklemleri: K: F − N = m1·a, L: N = m2·a (kurgu 3'te kuvvet öndeki L'ye: F − T = m2·a, T = m1·a) → 2×2 Cramer
    const k = s.kurgu || 1;
    const [mA, mB] = k === 3 ? [s.m2, s.m1] : [s.m1, s.m2];   // kuvvetin uygulandığı / diğeri
    const A = [[mA, 1], [mB, -1]], B = [s.F, 0], D = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    const a = (B[0] * A[1][1] - A[0][1] * B[1]) / D, N = (A[0][0] * B[1] - B[0] * A[1][0]) / D;
    return k === 4 ? a : Math.abs(N);
  },
  "fiz-kuvvet-surtunme": (s) => {
    // F − μ·m·g = m·a; kurguya göre bilinmeyen
    const k = s.kurgu || 1, fr = s.mu * s.m * G;
    if (k === 2) return fr;
    if (k === 3) return s.m * s.a + fr;
    if (k === 4) return (s.F - s.m * s.a) / (s.m * G);
    if (k === 5) return (s.F - s.f0) / s.m;
    return (s.F - fr) / s.m;
  },
  "fiz11-egik-duzlem": (s) => {
    // düzlem boyunca kuvvetler (m = 1): G·sin − k·G·cos; kurgu 2 yol boyunca sayısal ilerletme, 3 sürtünme kuvveti, 4 υ = a·t
    const k = s.kurgu || 1, a = G * SIN[s.ang] - s.k * G * COS[s.ang];
    if (k === 2) { let v = 0, x = 0; const dt = 1e-4; while (x + v * dt + 0.5 * a * dt * dt < s.L) { x += v * dt + 0.5 * a * dt * dt; v += a * dt; } const rem = s.L - x; return Math.sqrt(v * v + 2 * a * rem); }
    if (k === 3) return s.k * s.m * G * COS[s.ang];
    if (k === 4) return a * s.t;
    return a;
  },
  "fiz11-atwood": (s) => {
    // iki cismin denklemleri: m1·g − T = m1·a, T − m2·g = m2·a → Cramer (bilinmeyenler a, T)
    const A = [[s.m1, 1], [s.m2, -1]], B = [s.m1 * G, -s.m2 * G], D = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    const a = (B[0] * A[1][1] - A[0][1] * B[1]) / D, T = (A[0][0] * B[1] - B[0] * A[1][0]) / D;
    const k = s.kurgu || 1;
    if (k === 2) return Math.abs(T);
    if (k === 3) return a * s.t;
    if (k === 4) return (a * s.t * s.t) / 2;
    if (k === 5) return 2 * Math.abs(T);
    return a;
  },
  // --- atışlar ---
  "fiz11-yatay-atis": (s) => {
    // yörünge sayısal: PROJ(vx, vy0, y0) yere (y = 0) iniş anını, konumu ve hızı verir
    const k = s.kurgu || 1;
    if (k === 2) return s.x / PROJ(1, 0, s.h).t;
    if (k === 3) { const t = s.d / s.v0; return 0.5 * G * t * t; }
    if (k === 4) { const r = PROJ(s.v0, 0, s.h); return Math.hypot(r.vx, r.vy); }
    if (k === 5) { let lo = 0, hi = 1e3; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, r = PROJ(s.v0, 0, m); if (Math.abs(r.vy) < s.v0) lo = m; else hi = m; } return (lo + hi) / 2; }
    return PROJ(s.v0, 0, s.h).x;
  },
  "fiz11-dusey-atis": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return PROJ(0, s.v0, 0, true).ymax;
    if (k === 3) { const y = s.v0 * s.t - 0.5 * G * s.t * s.t; return PROJ(0, s.v0, s.H).t > s.t ? -y : NaN; }
    if (k === 4) return Math.abs(s.v0 - G * s.t);
    if (k === 5) { let lo = 0, hi = 100; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (PROJ(0, m, 0, true).ymax < s.h) lo = m; else hi = m; } return (lo + hi) / 2; }
    return PROJ(0, s.v0, 0).t;
  },
  "fiz11-egik-atis-hmax": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) { let lo = 0, hi = 200; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (PROJ(m * COS[s.ang], m * SIN[s.ang], 0, true).xtop < s.d) lo = m; else hi = m; } return PROJ(0, ((lo + hi) / 2) * SIN[s.ang], 0, true).ymax; }
    if (k === 3) return PROJ(s.v0 * COS[s.ang], s.v0 * SIN[s.ang], 0, true).ttop;
    if (k === 4) { let lo = 0, hi = 200; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (PROJ(0, m * SIN[s.ang], 0, true).ymax < s.h) lo = m; else hi = m; } return (lo + hi) / 2; }
    if (k === 5) return PROJ(0, s.v0 * SIN[53], 0, true).ymax - PROJ(0, s.v0 * SIN[37], 0, true).ymax;
    return PROJ(0, s.v0 * SIN[s.ang], 0, true).ymax;
  },
  "fiz11-egik-atis-menzil": (s) => {
    const k = s.kurgu || 1, vx = s.v0 * COS[s.ang], vy = s.v0 * SIN[s.ang];
    if (k === 2) return PROJ(vx, vy, 0).t;
    if (k === 3) { let lo = 0, hi = 200; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (PROJ(m * COS[s.ang], m * SIN[s.ang], 0).x < s.R) lo = m; else hi = m; } return (lo + hi) / 2; }
    if (k === 4) return PROJ(vx, vy, 0, true).xtop;
    if (k === 5) return vy * s.t - 0.5 * G * s.t * s.t;
    return PROJ(vx, vy, 0).x;
  },
  // --- çembersel ---
  "fiz12-cembersel-kuvvet": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.m * (2 * Math.PI * s.r / s.Tp) ** 2 / s.r * (3 / Math.PI) ** 2; // π = 3 kuralı
    if (k === 3) return s.m * (s.kmh / 3.6) ** 2 / s.r;
    if (k === 4) return Math.sqrt((s.F * s.r) / s.m);
    if (k === 5) return s.m * (s.v * 1000) ** 2 / (s.R * 1e6);
    return (s.m * s.v * s.v) / s.r;
  },
  "fiz12-cembersel-ivme": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return (2 * 3 * s.n / 60) ** 2 * s.r;
    if (k === 3) return (s.kmh / 3.6) ** 2 / s.r;
    if (k === 4) return (2 * 3 * s.f) ** 2 * (s.rc / 100);
    if (k === 5) return Math.sqrt(s.a * s.r);
    return (2 * 3 * s.r / s.T) ** 2 / s.r;
  },
  // --- enerji, momentum ---
  "fiz-enerji-kinetik": (s) => 0.5 * s.m * s.v * s.v,
  "fiz-enerji-potansiyel": (s) => s.m * G * s.h,
  "fiz-enerji-is": (s) => s.F * s.x,
  "fiz-enerji-serbest-dusme": (s) => Math.sqrt(2 * G * s.h),
  "fiz-enerji-verim": (s) => {
    // k1 harcanan güç, k2 yararlı güç, k3 verim (%), k4 kayıp güç, k5 harcanan enerji (kJ)
    const k = s.kurgu || 1, Pu = (s.m * G * s.h) / s.t, Pin = Pu / (s.eta / 100);
    if (k === 2) return Pu;
    if (k === 3) return (Pu / s.Pin) * 100;
    if (k === 4) return Pin - Pu;
    if (k === 5) return (Pin * s.t) / 1000;
    return Pin;
  },
  "fiz11-surtunme-durma": (s) => {
    // k1 yol, k2 μ (yoldan), k3 süre, k4 ilk hız (yoldan), k5 ısıya dönüşen enerji
    const k = s.kurgu || 1, x = (s.v0 * s.v0) / (2 * s.k * G);
    if (k === 2) return (s.v0 * s.v0) / (2 * G * x);
    if (k === 3) return s.v0 / (s.k * G);
    if (k === 4) return Math.sqrt(2 * s.k * G * x);
    if (k === 5) return 0.5 * s.m * s.v0 * s.v0;
    return x;
  },
  "fiz11-yay-hiz": (s) => s.x * Math.sqrt(s.k / s.m),
  "fiz11-momentum-yapisma": (s) => (s.m1 * s.v1) / (s.m1 + s.m2),
  "fiz11-itme-kuvvet": (s) => Math.abs(s.m * (-s.v2 - s.v1)) / s.dt,
  // --- tork, denge ---
  "fiz11-kaldirac": (s) => (s.G * s.d2) / s.d1,
  "fiz11-tork-tahterevalli": (s) => {
    // Στ = 0: k1 sağ konum, k2 sağ ağırlık, k3 destek tepkisi (ΣF), k4 dinamometre, k5 sol konum
    const k = s.kurgu || 1;
    if (k === 2 || k === 4) return (s.G1 * s.d1) / ((s.G1 * s.d1) / s.G2);
    if (k === 3) return s.G1 + s.G2;
    if (k === 5) return (s.G2 * ((s.G1 * s.d1) / s.G2)) / s.G1;
    return (s.G1 * s.d1) / s.G2;
  },
  "fiz11-tork-anahtar": (s) => s.F * s.d * SIN[s.ang],
  "fiz11-kutle-merkezi": (s) => (s.m1 * 0 + s.m2 * s.L) / (s.m1 + s.m2),
  "fiz11-vektor-bileske": (s) => {
    // bileşenler (a, 0) ve (0, b) vektörleri; kurguya göre büyüklük, eksik bileşen ya da açı
    const k = s.kurgu || 1;
    if (k === 4) return Math.sqrt(s.c * s.c - s.a * s.a);
    if (k === 5) return Math.tan(Math.atan2(s.b, s.a)); // bileşkenin K ipiyle açısı
    return Math.hypot(s.a, s.b);
  },
  "fiz11-bagil-nehir": (s) => {
    // yere göre hız = (akıntı yönü, karşıya) bileşenleri; konum adım adım ilerletilir
    const k = s.kurgu || 1;
    let ux = s.va, uy = s.vb;
    if (k === 4) { ux = 0; uy = Math.sqrt(s.vb * s.vb - s.va * s.va); }
    const dt = 1e-3; let x = 0, y = 0, t = 0;
    while (y + uy * dt < s.L) { x += ux * dt; y += uy * dt; t += dt; }
    const st = (s.L - y) / uy; x += ux * st; t += st;
    if (k === 2 || k === 4) return t;
    if (k === 3) return Math.hypot(x, s.L);
    return x;
  },
  // --- madde, basınç, ısı ---
  "fiz-madde-yogunluk": (s) => {
    // kurgu 2: küp (hacim a³); 3: ters, L → kg (g/cm³ = kg/L); 4: ters, hacim = m / d; 5: seviye farkı
    const k = s.kurgu || 1;
    if (k === 2) return s.m / s.a ** 3;
    if (k === 3) return (s.d * 1000 * s.V) / 1000;                       // g/cm³ · cm³ → g → kg
    if (k === 4) return s.m / s.d;
    if (k === 5) return s.m / (s.V2 - s.V1);
    return s.m / s.V;
  },
  "fiz-madde-karisim-hacim": (s) => {
    // kurgu 2: ters (Y'nin özkütlesi); 3: üç sıvı; 4: X kütle, Y hacim; 5: X + saf su
    const k = s.kurgu || 1;
    if (k === 2) return (s.dk * (s.V1 + s.V2) - s.d1 * s.V1) / s.V2;
    if (k === 3) return (s.d1 * s.V1 + s.d2 * s.V2 + s.d3 * s.V3) / (s.V1 + s.V2 + s.V3);
    if (k === 4) { const V1 = s.m1 / s.d1; return (s.m1 + s.d2 * s.V2) / (V1 + s.V2); }
    if (k === 5) return (s.d1 * s.V1 + 1 * s.Vw) / (s.V1 + s.Vw);
    return (s.d1 * s.V1 + s.d2 * s.V2) / (s.V1 + s.V2);
  },
  "fiz-madde-karisim-kutle": (s) => {
    // eşit kütle: V = Σ m/d. kurgu 2: üç sıvı; 3: kütle oranı n:1; 4: ters (d2); 5: alaşım (p = metal çifti)
    const k = s.kurgu || 1;
    if (k === 2) return 3 / (1 / s.d1 + 1 / s.d2 + 1 / s.d3);
    if (k === 3) return (s.n + 1) / (s.n / s.d1 + 1 / s.d2);
    if (k === 4) return 1 / (2 / s.dk - 1 / s.d1);
    if (k === 5) { const D = [[8.9, 7.1], [8.9, 7.3], [11.3, 7.3], [19.3, 10.5]][s.p - 1]; return 2 / (1 / D[0] + 1 / D[1]); }
    return 2 / (1 / s.d1 + 1 / s.d2);
  },
  "fiz-basinc-kati": (s) => {
    const k = s.kurgu || 1, g = 10;
    if (k === 2) return (s.m * g) / (4 * (s.a / 100) ** 2) / 1000;                       // 4 ayak, kenar a cm → m
    if (k === 3) return (s.F * 1000) / (s.Pm * 1000);                                    // A = F / P (SI)
    if (k === 4) return (s.m * g) / (s.a * 1e-4) / 1000;
    if (k === 5) { const G = 1000, P1 = G / (s.A1 * 1e-4), P2 = (G * s.q / 4) / (s.A2 * 1e-4); return P2 / P1; }
    return s.F / s.A;
  },
  "fiz-basinc-sivi": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return (s.P * 1000) / (G * s.h);                                          // ρ = P / (g h)
    if (k === 3) return ((s.Pt - 100) * 1000) / (1000 * G);                                // toplam − atmosfer
    if (k === 4) return (s.r1 * G * s.h1 + 1000 * G * s.h2) / 1000;                        // iki tabaka
    if (k === 5) { const Pw = 1000 * G * (s.hs / 100); return Pw / (s.rY * G) * 100; }     // basınç eşitliği, cm
    return (s.h * 1000 * G) / 1000;
  },
  "fiz-basinc-u-borusu": (s) => {
    const k = s.kurgu || 1, g = 10, rw = 1000, p0 = 101325;
    if (k === 2) { const dP = 13600 * g * (s.D / 100); return dP / (rw * g) * 100; }                         // cıva yüksekliği farkı basıncı = su sütunu basıncı (SI, cm'ye çevir)
    if (k === 3) { const dP = (s.m * g) / (s.A * 1e-4); return dP / (rw * g) * 100; }                      // ek basınç / (ρ g), cm
    if (k === 4) { const hS = (s.hY - s.ds) / 100, pLeft = p0 + rw * g * hS, rho = (pLeft - p0) / (g * s.hY / 100); return rho / 1000; } // ayrılma düzleminde basınç eşitliği
    if (k === 5) {                                                                                         // hacim korunumu + basınç eşitliği; ikiye bölme ile sayısal çöz
      const f = (x) => { const y = x / s.r; return p0 + s.dO * 1000 * g * (s.ho / 100) - (p0 + rw * g * ((x + y) / 100)); };
      let lo = 0, hi = 200; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; (f(lo) * f(m) <= 0) ? (hi = m) : (lo = m); } return (lo + hi) / 2;
    }
    return s.hS / s.hY;
  },
  "fiz-kaldirma-dinamometre": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.G1 / (2 * (s.G1 - s.G2));                          // yarısı batık: kaldırma kuvveti yarım
    if (k === 3) return ((s.G1 / 10) * 1000) / s.Vt;                          // m (g) / V (cm³), taşan su = hacim
    if (k === 4) return (s.G2 * s.dC) / (s.dC - 1);                           // sudaki okumadan havadaki ağırlık
    if (k === 5) return ((s.G1 - s.G2) / 10) * 1000;                          // terazi artışı = F_k / g (g cinsinden)
    return s.G1 / (s.G1 - s.G2);
  },
  "fiz-isi-q": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.m * 0.2 * (s.T2 - s.T1);          // alüminyum c = 0,2
    if (k === 3) return (s.P * s.t) / (s.m * 4200);          // Q = P t = m c ΔT
    if (k === 4) return s.m * 80;                            // erime ısısı
    if (k === 5) return s.m * 540;                           // buharlaşma ısısı
    return s.m * 1 * (s.T2 - s.T1);
  },
  "fiz-isi-karisim": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) { let lo = 0, hi = 5000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; (m * (s.T2 - s.T) < s.m1 * (s.T - s.T1)) ? (lo = m) : (hi = m); } return (lo + hi) / 2; }  // hedef T için sıcak su kütlesi
    const Tm = (s.m1 * s.T1 + s.m2 * s.T2) / (s.m1 + s.m2);
    if (k === 5) return s.m2 * (s.T2 - Tm);                      // sıcak suyun verdiği ısı
    return Tm;
  },
  "fiz9-isi-buz-erime": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) return s.Q / (80 + s.T2);                       // Q = m (80 + T2) → m
    if (k === 5) return (s.m * 80 + s.m * 1 * s.T2) / s.P;       // süre = Q / P
    return s.m * 80 + s.m * 1 * (s.T2 - 0);
  },
  // --- elektrik, dalga, optik ---
  "fiz-elektrik-ohm": (s) => {
    // kurguya göre Ohm yasası: bilinen iki büyüklükten üçüncüsü
    const k = s.kurgu || 1;
    if (k === 2) return (s.n * 1.5) / s.R;                 // seri piller → akım
    if (k === 3) return (s.V2 / s.I2) * s.I3;              // tablodan R, eksik gerilim
    if (k === 4) return s.I * s.L * s.lam;                 // kablo direnci × akım
    if (k === 5) return s.V2 / (s.V1 / s.I1);              // grafik eğimi → akım
    return s.I * s.R;
  },
  "fiz-elektrik-seri": (s) => {
    // seri devre: R_eş toplamı, ortak akım; kurguya göre bilinmeyen
    const k = s.kurgu || 1;
    if (k === 2) { let R = 0; for (let i = 0; i < s.n; i++) R += s.Rl; return s.V / R; }
    if (k === 3) { const I = s.V1 / s.R1; return (s.V - s.V1) / I; }
    if (k === 4) return s.V / s.I - s.RL;
    if (k === 5) return ((s.V - s.VL) / s.R) * 1000;
    return s.V / (s.R1 + s.R2);
  },
  "fiz-elektrik-paralel": (s) => {
    // paralel: iletkenlikler toplanır (G = Σ 1/R), I = V · G; kurguya göre bilinmeyen
    const k = s.kurgu || 1;
    if (k === 2) return s.V * (1 / s.R1 + 1 / s.R2 + 1 / s.R3);
    if (k === 3) { const U = s.I1 * s.R1; return U * (1 / s.R1 + 1 / s.R2); }
    if (k === 4) return 1 / (s.I / s.V - 1 / s.R1);
    if (k === 5) return 1 / (s.I / s.V / s.n);
    return s.V / ((s.R1 * s.R2) / (s.R1 + s.R2));
  },
  "fiz10-elektrik-guc": (s) => {
    // güç = gerilim · akım; akım Ohm yasasından (I = V / R)
    const k = s.kurgu || 1;
    if (k === 2) { const I = s.P / s.V; return s.V / I; }
    if (k === 3) { const R = s.V1 / (s.P1 / s.V1); return s.V2 * (s.V2 / R); }
    if (k === 4) return s.V * s.I;
    if (k === 5) return s.I * (s.I * s.R) * s.t;
    return (s.V / s.R) * s.V;
  },
  "fiz10-uretec-seri": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) { const rp = 1 / (s.n / s.r); return s.e / (s.R + rp); }
    if (k === 3) { const I = s.V / s.R; return (s.E - s.V) / I; }
    if (k === 4) return (s.E1 - s.E2) / (s.R + s.r1 + s.r2);
    if (k === 5) { const r = (s.I2 * s.R2 - s.I1 * s.R1) / (s.I1 - s.I2); return s.I1 * (s.R1 + r); }
    return (s.n * s.e) / (s.R + s.n * s.r);
  },
  "fiz-dalga-yanki": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return (2 * s.d) / s.t;                                  // v = 2d/t
    if (k === 3) { let lo = 0, hi = 1e5; for (let i = 0; i < 200; i++) { const d = (lo + hi) / 2; ((d + (d - s.u * s.t)) < 340 * s.t) ? (lo = d) : (hi = d); } return (lo + hi) / 2; } // ses yolu = d + (d − u t) (araç yankıyla t anında buluşur)
    if (k === 4) return 340 * (60 / s.n) / 2;                             // t = 60/n, d = v t / 2
    if (k === 5) return (s.v * s.tau) / 2;                                // ayrı yankı: 2d/v ≥ τ
    return (340 * s.t) / 2;
  },
  "fiz10-ses-dalgaboyu": (s) => 340 / s.f,
  "fiz10-cukur-ayna": (s) => {
    // işaretli ayna denklemi 1/dᵢ = 1/f − 1/d₀ (çukur f > 0, tümsek f < 0); büyütme −dᵢ/d₀
    const k = s.kurgu || 1, img = (f, u) => 1 / (1 / f - 1 / u);
    if (k === 2) return Math.abs(-img(s.f, s.u) / s.u);
    if (k === 3) return Math.abs(img(-s.f, s.u));
    if (k === 4) return img(s.R / 2, s.R / 2 + s.x);
    if (k === 5) return (3500e3 / 385000e3) * img(s.f, 1e15);
    return img(s.f, s.u);
  },
  "fiz10-mercek-boy": (s) => {
    // işaretli ince mercek denklemi 1/dᵢ = 1/f − 1/d₀; boy = h · |dᵢ / d₀|
    const k = s.kurgu || 1, di = (f, u) => 1 / (1 / f - 1 / u), size = (h, f, u) => h * Math.abs(di(f, u) / u);
    if (k === 2) return size(s.h, s.f, s.u);
    if (k === 3) { const u = s.v * s.h / s.H; return 1 / (1 / u + 1 / s.v); }
    if (k === 4) return size(s.h, -s.f, s.u);
    if (k === 5) return size(s.h, s.f, s.u1) - size(s.h, s.f, s.u2);
    return size(s.h, s.f, s.u);
  },
  "fiz11-transformator": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) return (s.Np * s.Vs) / s.Vp;                       // Ns
    if (k === 4) return (s.Ns * s.Vp) / s.Vs;                       // Np
    if (k === 5) return (s.Vp / s.Np) * (s.N2 - s.N1);              // iki ara uç arası: sarım başına gerilim × sarım farkı
    return (s.Vp * s.Ns) / s.Np;
  },
  "fiz11-induksiyon": (s) => {
    const k = s.kurgu || 1, emk = s.B * s.L * s.v;
    if (k === 3) return emk;                                                  // yalnız emk (V)
    if (k === 4) return (s.I * s.R) / (s.B * s.L);                           // I, R, B, L → v
    if (k === 5) return s.B * (emk / s.R) * s.L;                             // sabit hızda dış kuvvet = manyetik kuvvet
    return emk / s.R;
  },
  // --- mekanik ek şablonlar (fizik-mekanik-ek.js) ---
  "fiz11-limit-hiz-kutle": (s) => {
    // limit hız: k·v² = m·g denkleminin ikiye bölmeyle çözümü (K için k = m·g / vK²)
    const term = (m, kk) => { let lo = 0, hi = 1e4; for (let i = 0; i < 200; i++) { const v = (lo + hi) / 2; if (kk * v * v < m * G) lo = v; else hi = v; } return (lo + hi) / 2; };
    const k0 = G / (s.vK * s.vK), q = s.kurgu || 1;
    if (q === 3) { const kL = (s.n * G) / ((s.vK * s.r) ** 2); return term(1, kL); }   // L'nin limit hızından k, sonra K
    if (q === 4) return term(1, k0 * s.n);
    return term(s.n, k0);
  },
  "fiz11-limit-hiz-ivme": (s) => {
    const q = s.kurgu || 1, m = q === 4 ? s.m : 1, k = (m * G) / (s.vL * s.vL);
    if (q === 3) { let lo = 0, hi = s.vL; for (let i = 0; i < 200; i++) { const v = (lo + hi) / 2; if ((m * G - k * v * v) / m > s.a) lo = v; else hi = v; } return (lo + hi) / 2; }
    if (q === 4) return k * s.v * s.v;
    return Math.abs(m * G - k * s.v * s.v) / m;
  },
  "fiz11-surtunme-statik": (s) => {
    const q = s.kurgu || 1, fs = s.ms * s.m * G, fk = s.mk * s.m * G;
    if (q === 3) return fs;
    if (q === 4) return (s.F - fk) / s.m;
    if (q === 5) { const need = s.m * s.A; return need < fs ? need : fk; }   // kutunun kamyonetle birlikte hızlanması için gereken kuvvet
    return s.F < fs ? s.F : fk;
  },
  "fiz11-surtunme-acili-cekme": (s) => {
    // F'nin bileşenleri ve düşeyde denge; kurgu 3'te kuvvet aşağı doğru (sin işareti +), kurgu 5'te sabit hız için F ikiye bölmeyle
    const q = s.kurgu || 1, c = COS[s.ang], n = SIN[s.ang];
    if (q === 5) { let lo = 0, hi = 1e4; for (let i = 0; i < 200; i++) { const F = (lo + hi) / 2; if (F * c - s.k * (s.m * G - F * n) < 0) lo = F; else hi = F; } return (lo + hi) / 2; }
    const N = s.m * G + (q === 3 ? 1 : -1) * s.F * n;
    if (q === 2) return N;
    if (q === 4) return s.k * N;
    return (s.F * c - s.k * N) / s.m;
  },
  "fiz11-ip-gerilme-surtunmeli": (s) => { const a = (s.F - s.k * (s.m1 + s.m2) * G) / (s.m1 + s.m2); return s.m1 * (a + s.k * G); },
  "fiz11-egik-duzlem-yukari": (s) => (s.F - s.m * G * SIN[s.ang] - s.k * s.m * G * COS[s.ang]) / s.m,
  "fiz11-masa-makara-surtunmeli": (s) => { const a = (s.m2 * G - s.k * s.m1 * G) / (s.m1 + s.m2); return s.m1 * (a + s.k * G); },
  "fiz11-cembersel-egimli-viraj": (s) => {
    const k = s.kurgu || 1, tan = k === 3 ? null : SIN[s.ang] / COS[s.ang];
    if (k === 2) return (s.v * s.v) / (G * tan);
    if (k === 3) return (s.v * s.v) / (G * s.r);
    if (k === 4) return Math.sqrt(s.r * G * tan) * 3.6;
    if (k === 5) return s.m * G * tan;
    return Math.sqrt(s.r * G * tan);
  },
  "fiz11-asansor-ip": (s) => { const accUp = (s.up && s.fast) || (!s.up && !s.fast); return s.m * (G + (accUp ? s.a : -s.a)); },
  "fiz11-egik-atis-tepeden": (s) => {
    // yerden yüksekliği H olan noktadan atış: H + vy·t − 5t² = 0 denkleminin pozitif kökü
    const vy = s.v0 * SIN[s.ang], vx = s.v0 * COS[s.ang];
    const r = PROJ(vx, vy, s.H), k = s.kurgu || 1;
    if (k === 3) return r.t;
    if (k === 4) return Math.abs(r.vy);
    if (k === 5) return PROJ(vx, vy, s.H).ymax;
    return r.x;
  },
  "fiz11-serbest-dusme-nsaniye": (s) => {
    // düşülen yol sayısal ilerletme ile (yarım adım düzeltmeli); kurguya göre g ve istenen büyüklük
    const fall = (g, T) => { const dt = 1e-4; let v = 0, y = 0; for (let i = 0; i < Math.round(T / dt); i++) { y += (v + g * dt / 2) * dt; v += g * dt; } return y; };
    const k = s.kurgu || 1;
    if (k === 2) return fall(1.6, s.n) - fall(1.6, s.n - 1);
    if (k === 3) return fall(G, s.T) - fall(G, s.T - 1);
    if (k === 4) { for (let n = 1; n < 50; n++) if (Math.abs(fall(G, n) - fall(G, n - 1) - s.x) < 1e-3) return n; return NaN; }
    if (k === 5) return fall(G, s.n) / (fall(G, s.n) - fall(G, s.n - 1));
    return fall(G, s.n) - fall(G, s.n - 1);
  },
  "fiz11-serbest-dusme-iki-cisim": (s) => {
    // iki cismin konumları ayrı ayrı; bağıl hız sonlu farkla, aranan an ikiye bölmeyle
    const y = (t) => (t > 0 ? 0.5 * G * t * t : 0);
    const k = s.kurgu || 1;
    if (k === 2) return y((s.n - 1) * s.dt) - y((s.n - 2) * s.dt);
    if (k === 3) { const h = 1e-5, sep = (t) => y(t + s.d) - y(t); return (sep(s.t + h) - sep(s.t - h)) / (2 * h); }
    if (k === 4) { const T1 = Math.sqrt(2 * s.H / G); return s.H - y(T1 - s.d); }
    if (k === 5) { let lo = 0, hi = 1e3; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (y(m + s.d) - y(m) < s.x) lo = m; else hi = m; } return (lo + hi) / 2; }
    return y(s.t + s.d) - y(s.t);
  },
  "fiz11-asagi-atis-hiz": (s) => {
    // aşağı (−) atış PROJ ile: yukarı + olduğundan ilk hız −v0
    const k = s.kurgu || 1;
    if (k === 2) return s.v0 * s.t + 0.5 * G * s.t * s.t;
    if (k === 3) return PROJ(0, -s.v0, s.h).t;
    if (k === 4) return PROJ(0, s.v0, s.h).t - PROJ(0, -s.v0, s.h).t;
    if (k === 5) return s.h / PROJ(0, -s.v0, s.h).t;
    return Math.abs(PROJ(0, -s.v0, s.h).vy);
  },
  "fiz11-yatay-atis-carpma": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) { const r = PROJ(s.v0, 0, s.h); return -r.vy / r.vx; }
    if (k === 4) { let lo = 0, hi = 500; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, r = PROJ(m, 0, s.h); if (Math.hypot(r.vx, r.vy) < s.vc) lo = m; else hi = m; } return (lo + hi) / 2; }
    if (k === 5) return Math.hypot(s.v0, G * s.t1);
    const r = PROJ(s.v0, 0, s.h); return Math.hypot(r.vx, r.vy);
  },
  "fiz11-egik-atis-tepe-hiz": (s) => {
    const k = s.kurgu || 1, vx = s.v0 * COS[s.ang], vy = s.v0 * SIN[s.ang];
    if (k === 3) return (vx * vx) / (s.v0 * s.v0);
    if (k === 4) return s.vt / COS[s.ang];
    if (k === 5) return Math.hypot(vx, vy - G * s.t);
    return vx;
  },
  "fiz11-cembersel-cizgisel-hiz": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.kmh / 3.6 / s.r;
    if (k === 3) return (2 * 3 * (s.rc / 100) * (s.n / 60));
    if (k === 4) return (2 * 3 * s.L) / s.T;
    if (k === 5) return (2 * 3 * s.Lc * 10) / 3600;
    return (2 * 3 * s.r * s.n) / s.t;
  },
  "fiz11-cembersel-viraj": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) { const vmax = Math.sqrt(s.mu * G * s.r); return vmax / s.r; } // v_maks = √(μgr), ω = v / r
    if (k === 3) { // ω'yı ikiye bölerek ara: sürtünme kapasitesi μ·ω²·r ≥ g olan en küçük ω
      let lo = 0, hi = 1000; for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (s.mu * mid * mid * s.r >= G) hi = mid; else lo = mid; } return hi;
    }
    if (k === 4) { const v = s.kmh / 3.6; return (v * v) / (s.mu * G); }
    if (k === 5) { const w = (2 * 3 * s.n) / 60; return (w * w * s.r) / G; }
    return Math.sqrt(s.mu * G * s.r);
  },
  "fiz11-cembersel-dusey-ip": (s) => {
    // merkeze doğru bileşenler toplamı = m·v²/r. top: merkez aşağıda, bottom: merkez yukarıda
    const k = s.kurgu || 1;
    if (k === 5) { // enerji korunumu + en alt noktada Newton; cos tablodan
      const cs = { 37: 0.8, 53: 0.6, 60: 0.5 }[s.th], h = s.L * (1 - cs), v2 = 2 * G * h;
      return s.m * G + (s.m * v2) / s.L;
    }
    const v = k === 4 ? ((2 * 3 * s.n) / 60) * s.r : s.v;
    const fc = (s.m * v * v) / s.r, wToward = s.top ? s.m * G : -s.m * G; // ağırlığın merkeze doğru bileşeni
    if (k === 2) return (fc - wToward) / (s.top ? -1 : 1); // koltuk tepkisi: üstte dışa (yukarı), altta içe (yukarı)
    return fc - wToward; // ip / ray / çeper tepkisi merkeze doğru
  },
  "fiz11-cembersel-tumsek": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.m * (G + (s.v * s.v) / s.r);
    if (k === 3) return Math.sqrt(G * s.r);
    if (k === 4) return Math.sqrt(s.r * (G - s.N / s.m));
    if (k === 5) return (s.v * s.v) / (s.N / s.m - G);
    return s.m * (G - (s.v * s.v) / s.r);
  },
  "fiz10-guc-vinc": (s) => (s.m * G * s.h) / s.t,
  "fiz10-guc-kuvvet-hiz": (s) => {
    // P = F·v: k1 kuvvet, k2 güç (kW), k3 sürat, k4 iş (kJ), k5 verimli motor
    const k = s.kurgu || 1;
    if (k === 2) return (((s.P * 1000) / s.v) * s.v) / 1000;
    if (k === 3) return (s.P * 1000) / ((s.P * 1000) / s.v);
    if (k === 4) return ((s.P * 1000) * s.t) / 1000;
    if (k === 5) return (s.e / 100) * (s.P * 1000) / s.v;
    return (s.P * 1000) / s.v;
  },
  "fiz10-is-fx-grafik": (s) => s.F0 * s.x1 + 0.5 * s.F0 * (s.x2 - s.x1),
  "fiz10-enerji-surtunme-isi": (s) => s.m * G * s.h - 0.5 * s.m * s.v * s.v,
  // --- 11–12 ve TYT/AYT ek konular ---
  "fiz12-gezegen-g": (s) => (s.kurgu === 5 ? (s.m * G * s.k) / (s.n * s.n) : (G * s.k) / (s.n * s.n)),
  "fiz12-kepler": (s) => (s.kurgu === 4 ? Math.sqrt(s.TK * s.TK * s.n ** 3) : s.kurgu === 5 ? Math.cbrt(s.T * s.T) : Math.sqrt(s.k ** 3)),
  "fiz12-young": (s) => ((s.lam * 1e-9 * s.L) / (s.d * 1e-3)) * 1000,
  "fiz12-yari-omur": (s) => s.N0 * 0.5 ** (s.t / s.T),
  "fiz12-bohr": (s) => -13.6 / s.n2 ** 2 - -13.6 / s.n1 ** 2,
  "fiz12-de-broglie": (s) => {
    // SI: h, m_e, e, m_p; kurgu 1 λ/(k·n) · 2 enerji katı · 3 V ile hızlanan elektron · 4 foton momentumu · 5 proton/alfa (fm)
    const h = 6.626e-34, me = 9.109e-31, e = 1.602e-19, mp = 1.6726e-27, k = s.kurgu || 1;
    if (k === 2) { const m = me, p0 = h / (s.lam * 1e-12), E1 = (p0 * p0) / (2 * m) * s.k; return (h / Math.sqrt(2 * m * E1)) * 1e12; }
    if (k === 3) return (h / Math.sqrt(2 * me * e * s.V)) * 1e12;
    if (k === 4) return (6.63e-34 / (s.lam * 1e-9)) / 1e-28;
    if (k === 5) {
      const p0 = h / (s.lam * 1e-15);                       // protonun momentumu
      const pa = s.c === 1 ? 4 * p0 : Math.sqrt(2 * 4 * mp * (p0 * p0) / (2 * mp));   // aynı hız: p ∝ m; aynı E_k: p = √(2mE)
      return (h / pa) * 1e15;
    }
    return s.lam / (s.k * s.n);
  },
  "fiz12-zaman-genislemesi": (s) => {
    // kurgu 1 Δt = Δt₀/√(1−β²) · 2 müon · 3 hızı bul · 4 yolcunun süresi (D/υ·√(1−β²)) · 5 yaş farkı
    const k = s.kurgu || 1, r = Math.sqrt(1 - s.b * s.b);
    if (k === 2) return 2.2 / r;
    if (k === 3) return Math.sqrt(1 - (s.t0 / s.t) ** 2);
    if (k === 4) return (s.D / s.b) * r;
    if (k === 5) return s.t0 / r - s.t0;
    return s.t0 / r;
  },
  "fiz12-bhh-yay": (s) => {
    const per = (m, k) => 2 * 3 * Math.sqrt(m / k);
    if (s.kurgu === 2) { let lo = 1e-6, hi = 1e5; for (let i = 0; i < 300; i++) { const k = (lo + hi) / 2; if (per(s.m, k) > s.T) lo = k; else hi = k; } return (lo + hi) / 2; }   // T verilmiş: k'yı ikiye bölmeyle bul
    if (s.kurgu === 3) return per(s.m + s.dm, s.k);
    if (s.kurgu === 4) return 1 / per(s.m, s.k);
    if (s.kurgu === 5) { const m = 1, k = (m * G) / (s.x0 / 100); return per(m, k); }   // k·x0 = m·g (m = 1 kg alınabilir)
    return per(s.m, s.k);
  },
  "fiz12-sarkac": (s) => {
    const per = (L) => 2 * 3 * Math.sqrt(L / G);
    if (s.kurgu === 2) { let lo = 1e-6, hi = 1e3; for (let i = 0; i < 300; i++) { const L = (lo + hi) / 2; if (per(L) < s.T) lo = L; else hi = L; } return (lo + hi) / 2; }   // T verilmiş: boyu ikiye bölmeyle bul
    if (s.kurgu === 3) return 60 / per(s.L);
    if (s.kurgu === 4) return per(s.L - s.dL);
    if (s.kurgu === 5) return 0.5 * per(s.L) + 0.5 * per(s.L - s.d);   // yarım salınım uzun, yarım salınım kısa boy
    return per(s.L);
  },
  "fiz12-fotoelektrik": (s) => {
    // kurgu 1 V₀ = E − W · 2 E = W + eV₀ · 3 υ_maks · 4 f₀ = W/h (×10¹⁴) · 5 fotoakım (μA, SI)
    const k = s.kurgu || 1, e = 1.602e-19;
    if (k === 2) return s.W0 + s.Vd;
    if (k === 3) return Math.sqrt((2 * (s.Ef - s.W0) * 1.6e-19) / 9.1e-31) / 1e5;
    if (k === 4) return (s.W0 / 4.14e-15) / 1e14;
    if (k === 5) { const Ej = (1240 / s.lam) * 1.6e-19, N = (s.P * 1e-3) / Ej; return (N * (s.eta / 100) * 1.6e-19) / 1e-6; }
    return s.Ef - s.W0;
  },
  "fiz12-foton-enerji": (s) => {
    // kurgu 1 E (eV) · 2 λ (nm) · 3 E = h·f (h = 4,14·10⁻¹⁵ eV·s) · 4 E (10⁻¹⁹ J) · 5 E_mavi / E_kırmızı
    const k = s.kurgu || 1, hc = 1240;
    if (k === 2) return hc / s.E;
    if (k === 3) return 4.14e-15 * (s.f * 1e14);
    if (k === 4) return (hc / s.lam) * 1.6e-19 / 1e-19;
    if (k === 5) return (hc / s.lb) / (hc / s.lk);
    return hc / s.lam;
  },
  "fiz11-makara-verim": (s) => s.G / 2 / (s.eta / 100),
  "fiz11-paralel-levha": (s) => s.V / s.d,
  "fiz11-bagil-hiz": (s) => {
    // işaretli hızlar (K + yönünde); bağıl hız υ_L − υ_K
    const k = s.kurgu || 1, rel = Math.abs((s.same ? s.vL : -s.vL) - s.vK);
    if (k === 3) return s.Lb / rel;
    if (k === 4) return s.d - rel * s.t;
    if (k === 5) return s.vK + (s.faster ? 1 : -1) * s.w;
    return rel;
  },
  "fiz11-coulomb-oran": (s) => (s.F * s.a * s.b) / (s.n * s.n),
  "fiz11-elektrik-alan": (s) => (9e9 * s.q * 1e-6) / (s.r * s.r),
  "fiz11-potansiyel-is": (s) => s.q * (s.VA - s.VB),
  "fiz11-sigac-enerji": (s) => 0.5 * s.C * s.V * s.V,
  "fiz11-manyetik-kuvvet": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) return s.F / (s.B * s.L);                                   // F, B, L → I
    if (k === 4) return s.F / (s.I * s.L);                                   // F, I, L → B
    if (k === 5) return s.B * s.I * s.L * Math.sin((30 * Math.PI) / 180);    // alanla 30° açı
    return s.B * s.I * s.L;
  },
  "fiz-elektrostatik-dokunma": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return 2 * s.q - s.qK;                                       // tel: (qK + qL)/2 = q → qL
    if (k === 3) return (((s.qA + s.qB) / 2 + s.qC) / 2 + s.qD) / 2;          // dört küre zinciri
    if (k === 4) return s.qK / 4;                                             // nötr kürelerle: K→L: /2, K→M: /4 (M'nin yükü)
    if (k === 5) return (s.qK + s.qL + s.qM) / 3;                             // üçü aynı anda
    return ((s.qK + s.qL) / 2 + s.qM) / 2;
  },
  "fiz-elektrik-karisik": (s) => {
    // düğüm gerilimi yöntemi (KB_NODAL); kurguya göre istenen büyüklük
    const k = s.kurgu || 1;
    if (k === 2) { const u = KB_NODAL(4, [[0, 1, s.R1], [1, 3, s.R2], [0, 2, s.R3], [2, 3, s.R4]], { 0: s.V, 3: 0 }); return Math.abs(u[1] - u[2]); }
    if (k === 3) { const u = KB_NODAL(3, [[0, 1, s.r], [1, 2, s.R1], [1, 2, s.R2]], { 0: s.E, 2: 0 }); return u[1]; }
    if (k === 4) { const u = KB_NODAL(3, [[0, 1, s.R1], [0, 1, s.R2], [1, 2, s.R3]], { 0: s.V, 2: 0 }); return (u[0] - u[1]) / s.R1; }
    if (k === 5) { // R3'ü bilinmeyen al: voltmetre okumasını veren R3'ü ikiye bölmeyle ara
      const v1 = (R3) => { const u = KB_NODAL(3, [[0, 1, s.R1], [1, 2, s.R2], [1, 2, R3]], { 0: s.V, 2: 0 }); return u[0] - u[1]; };
      let lo = 0.01, hi = 1000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (v1(m) > s.V1) lo = m; else hi = m; } return (lo + hi) / 2;
    }
    const u = KB_NODAL(3, [[0, 1, s.R1], [1, 2, s.R2], [1, 2, s.R3]], { 0: s.V, 2: 0 }); return u[1];
  },
  "fiz-elektrik-kwh": (s) => {
    // enerji joule cinsinden hesaplanıp kWh'e (3,6 MJ) çevrilir; kurguya göre istenen büyüklük
    const k = s.kurgu || 1, KWH = 3.6e6;
    if (k === 2) return ((s.E1 * KWH * s.w * 4) / KWH) * s.c;
    if (k === 3) return ((s.r2 - s.r1) * KWH) / (s.t * 3600);
    if (k === 4) return (s.P1 * s.t1 * 3600 + s.P2 * s.t2 * 3600 + s.P3 * s.t3 * 3600) / KWH;
    if (k === 5) return (s.E * KWH) / s.P / 3600;
    return (s.P * s.t * 3600 * s.n) / KWH;
  },
  "fiz-optik-golge": (s) => {
    // ışın doğruları: kaynaktan geçen doğrunun eğimi (benzer üçgenler yerine doğru denklemi)
    const k = s.kurgu || 1;
    if (k === 2) { const m = (s.H - s.h) / s.d; return s.h / m; }                   // tepe ışını: y = H − m·x, y = 0 noktası − d
    if (k === 3) { const m = s.G / 2 / s.L; return s.D / 2 / m; }                    // kenar ışını eğimi
    if (k === 4) { const m = (s.H * 100) / (s.u * 100); return m * s.b; }
    if (k === 5) { const side = s.a * (s.y / s.x); return side * side; }
    return (s.D * s.y) / s.x;
  },
  "fiz-optik-ayna": (s) => {
    // konum yöntemi: ayna düzlemine göre yansıtma x' = 2·m − x
    const k = s.kurgu || 1, refl = (x, m) => 2 * m - x;
    if (k === 2) { const m0 = s.x, m1 = s.x + s.v * s.t; return Math.abs(refl(0, m1) - refl(0, m0)); }
    if (k === 3) { const eye = s.H - s.c; let lo = 0, hi = eye; for (let n = 0; n < 60; n++) { const m = (lo + hi) / 2; ((m - 0) > (eye - m) ? (hi = m) : (lo = m)); } return lo; } // gelme = yansıma: eğimler eşit
    if (k === 4) { const img2 = refl(s.a, s.d); return Math.abs(refl(img2, 0) - 0); }
    if (k === 5) { const inc = s.i + s.th; return 180 - (180 - 2 * inc); }
    return Math.abs(refl(s.v * s.t, s.x) - s.v * s.t);
  },
  "fiz-dalga-yay": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) return ((2 * (s.L / 100)) / s.m) * s.fr;                // λ = 2L/m, υ = λ f
    if (k === 4) return (s.lam / 100) * s.fr;                             // cm → m
    if (k === 5) return s.lam * s.fr;                                     // km, Hz → km/s
    return s.n * s.c * s.fr;
  },
  "fiz-basinc-tugla": (s) => {
    const k = s.kurgu || 1, g = 10;
    if (k === 2) return ((s.m1 + s.m2) * g) / (s.A1 * 1e-4) / 1000;                                       // alt kasa: toplam ağırlık / alt taban
    if (k === 3) return (s.m * g) / (((s.l - s.x) / 100) * (s.w / 100)) / 1000;                            // temas alanı = masanın üstündeki kısım
    if (k === 4) return (s.F / (s.At * 1e-6)) / 1e6;                                                       // uç alanı, SI
    if (k === 5) { const V = (s.A * 1e-4) * s.h, G = s.rho * V * g; return G / (s.A * 1e-4) / 1000; }      // ağırlık / taban (hacimden)
    return (s.a * s.b) / (s.b * s.c);
  },
  "fiz-kaldirma-yuzen": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) return (s.dC * s.n) / s.k;                                  // yüzen çubuk: sıvının özkütlesi
    if (k === 4) return (s.a * 1 + (s.n - s.a) * s.dy) / s.n;                // iki sıvı katmanında askıda
    if (k === 5) return s.n - (s.k * 1) / s.d2;                              // tuzlu suda dışarıda kalan bölme
    return (s.dS * s.k) / s.n;
  },
  "fiz-isi-grafik-erime": (s) => {
    // sabit güç: üç bölümün eğimleri tek P ile tutarlı olmalı (grafikten çıkan öz ısılar gerçekçi aralıkta)
    const cs = (s.P * s.t1) / (s.m * (s.Te - s.T0)), cl = (s.P * (s.t3 - s.t2)) / (s.m * (s.T3 - s.Te));
    if (!(cs >= 0.03 && cs <= 1.1 && cl >= 0.03 && cl <= 1.1)) return NaN;
    return (s.kurgu || 1) === 5 ? (s.m * 80) / (s.t2 - s.t1) : (s.P * (s.t2 - s.t1)) / s.m;   // k5: güç = m·80 / erime süresi
  },
  "fiz9-genlesme": (s) => {
    const k = s.kurgu || 1, dl = s.L0 * s.k * 1e-5 * s.dT;   // m
    if (k === 3) return (s.dL / 1000) / (s.L0 * s.dT) * 1e5;  // ΔL (mm) → α, ·10⁻⁵ 1/°C
    if (k === 5) return s.L0 + dl;                            // son boy, m
    return dl * 1000;                                          // mm
  },
  "fiz10-manometre": (s) => {
    const k = s.kurgu || 1, sg = s.up ? 1 : -1;
    if (k === 2) return (s.P0 * 1000 + sg * 1000 * G * (s.h / 100)) / 1000;                       // kPa
    if (k === 3) return s.h;                                                                       // kapalı uç vakum: yalnız sütun
    if (k === 4) return s.P0 + sg * s.L * Math.sin(Math.PI / 6);                                   // düşey fark
    if (k === 5) return (76 - s.z / 100) + sg * s.h;                                               // yerel basınç
    return s.P0 + sg * s.h;
  },
  "fiz10-ayna-sayisi": (s) => {
    // görüntüleri tek tek sayma: α'nın katları 360°'ye ulaşana dek her kat bir görüntü
    const k = s.kurgu || 1, cnt = (a) => { let n = 0; for (let j = 1; j * a < 360 - 1e-9; j++) n++; return n; };
    const angleFor = (perObj) => { for (let a = 1; a <= 180; a++) if (cnt(a) + 1 === perObj && Math.abs((360 / a) - perObj) < 1e-9) return a; return NaN; };
    if (k === 2) return angleFor(s.n + 1);
    if (k === 3) return cnt(s.a2) - cnt(s.a1);
    if (k === 4) return s.k * (cnt(s.a) + 1);
    if (k === 5) return angleFor(s.N / s.k);
    return cnt(s.a);
  },
  "fiz10-kirilma-snell": (s) => {
    // n · sin θ korunur (Snell); hız v = c / n
    const k = s.kurgu || 1;
    if (k === 2) { const n1 = 3 / s.v1, n2 = (n1 * SIN[s.a1]) / SIN[s.a2]; return 3 / n2; }
    if (k === 3) { const inv = s.n1 * SIN[s.a1], sinX = inv / s.nX; return (s.nX * sinX) / SIN[s.a2]; }
    if (k === 4) return (s.n1 * SIN[s.c]) / SIN[90];
    if (k === 5) { const r = Math.asin(SIN[53] / (4 / 3)); return s.h * Math.tan(r); }
    return (s.n1 * SIN[s.a1]) / SIN[s.a2];
  },
  "fiz10-aydinlanma": (s) => {
    // E = I·cosθ / r²; eşitlik ve sınır noktaları ikiye bölme yöntemiyle aranır
    const k = s.kurgu || 1, E = (I, r, c = 1) => (I * c) / (r * r);
    const bis = (fn, lo, hi) => { for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; (fn(lo) * fn(m) <= 0) ? (hi = m) : (lo = m); } return (lo + hi) / 2; };
    if (k === 2) return bis((x) => E(s.I1, x) - E(s.I2, s.L - x), 1e-6, s.L - 1e-6);
    if (k === 3) { const r = Math.hypot(s.h, s.x), th = Math.atan2(s.x, s.h); return E(s.I, r, Math.cos(th)); }
    if (k === 4) return E(E(s.E1, 1 / s.d1), s.d2);           // I = E1·d1² (E(E1, 1/d1) = E1·d1²)
    if (k === 5) return bis((d) => E(s.I, d) - s.E, 1e-3, 100);
    return E(s.I, s.d);
  },
  "fiz10-dalga-hiz": (s) => s.lam * (s.n / s.t),
  "fiz-elektrik-seri-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1, eq = (a, b) => Math.abs(a - b) < 1e-9;
      if (k === 2) {
        const I = s.V / (s.n * s.R), allOut = true;                       // seri: tek akım yolu, biri koparsa devre açılır
        return [eq(s.s1 ? s.V / s.n : s.V, I * s.R), s.s2 ? allOut : !allOut, eq(s.s3 ? (s.V * s.V) / (s.n * s.R) : (s.V * s.V) / s.R, s.V * I)];
      }
      if (k === 3) {
        const I = s.V1 / s.R1, R2 = (s.V - s.V1) / I, I2 = (s.V - s.V1) / R2;
        return [eq(s.s1 ? s.R2 : (s.R1 * s.V1) / (s.V - s.V1), R2), s.s2 ? eq(I, I2) : I > I2 + 1e-9, I2 * I2 * R2 > I * I * s.R1];
      }
      if (k === 4) {
        const I = ((s.V - s.VL) / s.R) * 1000, I2 = ((s.V - s.VL) / (2 * s.R)) * 1000;
        return [eq(s.s1 ? s.I : (1000 * s.V) / s.R, I), eq(s.s2 ? s.V - s.VL : s.V, (I / 1000) * s.R), s.s3 ? I2 < I : I2 > I];
      }
      if (k === 5) {
        const V = s.I * (s.R1 + s.R2 + s.R3), Inew = V / (s.R1 + s.R3);
        return [eq(s.s1 ? V : s.I * s.R2, V), s.I * s.R1 > s.I * s.R3, s.s3 ? Inew > s.I : Inew < s.I];
      }
      const I = s.V / (s.R1 + s.R2);
      const shown2 = s.s2 ? s.I : s.V / s.R1, shown3 = s.s3 ? s.I * s.I * s.R2 : s.I * s.I * s.R1; // metinde gösterilen sayılar
      return [I * s.R1 > I * s.R2, Math.abs(shown2 - I) < 1e-9, Math.abs(shown3 - I * I * s.R2) < 1e-9];
    },
  },
  "fiz-kuvvet-yargi": {
    statements: (s) => {
      const shown2 = s.s2 ? s.a : s.a + 1, shown3 = s.s3 ? s.F1 / s.m : (s.F1 + s.F2) / s.m; // metinde gösterilen sayılar
      return [s.F1 > s.F2, Math.abs(shown2 - Math.abs(s.F1 - s.F2) / s.m) < 1e-9, Math.abs(shown3 - s.F1 / s.m) < 1e-9];
    },
  },
  // --- sıralama (order): her harf için büyüklük; artar/azalır (changes): [önce, sonra] çiftleri;
  //     yargı (statements): her yargı doğru mu ---
  "fiz-elektrik-tel-siralama": {
    order: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) { const rho = [1.7e-8, 2.8e-8, 10e-8], A = 1e-6; const R = (m, l) => (rho[m - 1] * l) / A; return { K: R(s.mK, s.lK), L: R(s.mL, s.lL), M: R(s.mM, s.lM) }; }
      if (k === 3) { // L0 = 1, A0 = 1 birim tel; işlem sonrası boy ve kesit
        const geo = [[s.a, 1 / s.a], [1 / s.n, s.n], [1 / s.c, 1]];
        const ops = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]][s.p - 1];
        const R = (o) => geo[o - 1][0] / geo[o - 1][1];
        return { K: R(ops[0]), L: R(ops[1]), M: R(ops[2]) };
      }
      if (k === 4) { const d = 8900, rho = 1.7e-8; const R = (l, m) => (rho * l) / (m / (d * l)); return { K: R(s.lK, s.mK), L: R(s.lL, s.mL), M: R(s.lM, s.mM) }; }
      if (k === 5) return { K: s.VK / s.IK, L: s.VL / s.IL, M: s.VM / s.IM };
      return { K: s.lK / s.sK, L: s.lL / s.sL, M: s.lM / s.sM };
    },
  },
  "fiz-enerji-ray-siralama": { order: (s) => {
    // k1 Ek, k2 sürat, k3 Ep, k4 Ek/Ep, k5 v² (ilk sürat u0)
    const k = s.kurgu || 1, h = { L: s.hL, M: s.hM, N: s.hN }, f = (fn) => ({ L: fn(h.L), M: fn(h.M), N: fn(h.N) });
    if (k === 2) return f((x) => Math.sqrt(2 * G * (s.hK - x)));
    if (k === 3) return f((x) => G * x);
    if (k === 4) return f((x) => (G * (s.hK - x)) / (G * x));
    if (k === 5) return f((x) => s.u0 * s.u0 + 2 * G * (s.hK - x));
    return f((x) => G * (s.hK - x));
  } },
  "fiz-madde-kup-siralama": {
    // kurgu 2: bilye (V = 4/3 π r³); 3: dikdörtgen prizma; 4: silindir; 5: içi boşluklu küp (metal hacmi a³ − e³)
    order: (s) => {
      const k = s.kurgu || 1, P = Math.PI;
      if (k === 2) return { K: s.mK / ((4 / 3) * P * s.rK ** 3), L: s.mL / ((4 / 3) * P * s.rL ** 3), M: s.mM / ((4 / 3) * P * s.rM ** 3) };
      if (k === 3) return { K: s.mK / (s.xK * s.yK * s.zK), L: s.mL / (s.xL * s.yL * s.zL), M: s.mM / (s.xM * s.yM * s.zM) };
      if (k === 4) return { K: s.mK / (P * s.rK ** 2 * s.hK), L: s.mL / (P * s.rL ** 2 * s.hL), M: s.mM / (P * s.rM ** 2 * s.hM) };
      if (k === 5) return { K: s.mK / (s.aK ** 3 - s.eK ** 3), L: s.mL / (s.aL ** 3 - s.eL ** 3), M: s.mM / (s.aM ** 3 - s.eM ** 3) };
      return { K: s.mK / s.aK ** 3, L: s.mL / s.aL ** 3, M: s.mM / s.aM ** 3 };
    },
  },
  "fiz-basinc-kaplar-siralama": {
    order: (s) => {
      const k = s.kurgu || 1;
      if (k === 3) return { K: s.gK * 1000 + s.hK * s.dK * G * 10, L: s.gL * 1000 + s.hL * s.dL * G * 10, M: s.gM * 1000 + s.hM * s.dM * G * 10 };
      if (k === 4) return { K: (s.hK - s.zK) * s.dK * G, L: (s.hL - s.zL) * s.dL * G, M: (s.hM - s.zM) * s.dM * G };
      if (k === 5) return { K: (s.aK * 1 + s.yK * 0.8) * G, L: (s.aL * 1 + s.yL * 0.8) * G, M: (s.aM * 1 + s.yM * 0.8) * G };
      return { K: s.hK * s.dK * G, L: s.hL * s.dL * G, M: s.hM * s.dM * G };
    },
  },
  "fiz10-lamba-parlaklik": {
    order: (s) => {
      const k = s.kurgu || 1, P = (a, b, R, u) => (u[a] - u[b]) ** 2 / R;
      if (k === 2) { const u = KB_NODAL(3, [[0, 1, s.RK], [1, 2, s.RL], [0, 2, s.RM]], { 0: s.V, 2: 0 }); return { K: P(0, 1, s.RK, u), L: P(1, 2, s.RL, u), M: P(0, 2, s.RM, u) }; }
      if (k === 3) { const R = [s.VK ** 2 / s.PK, s.VL ** 2 / s.PL, s.VM ** 2 / s.PM], V = 12; const u = KB_NODAL(4, [[0, 1, R[0]], [1, 2, R[1]], [2, 3, R[2]]], { 0: V, 3: 0 }); return { K: P(0, 1, R[0], u), L: P(1, 2, R[1], u), M: P(2, 3, R[2], u) }; }
      if (k === 4) { const R = (p) => 220 ** 2 / p; return { K: s.V ** 2 / R(s.PK), L: s.V ** 2 / R(s.PL), M: s.V ** 2 / R(s.PM) }; }
      if (k === 5) { const u = KB_NODAL(3, [[0, 1, s.RK], [1, 2, s.RL], [1, 2, s.RM], [1, 2, s.RN]], { 0: s.V, 2: 0 }); return { K: P(0, 1, s.RK, u), L: P(1, 2, s.RL, u), M: P(1, 2, s.RM, u), N: P(1, 2, s.RN, u) }; }
      const Rp = 1 / (1 / s.RL + 1 / s.RM), I = s.V / (s.RK + Rp), Vp = s.V - I * s.RK;
      return { K: I * I * s.RK, L: (Vp * Vp) / s.RL, M: (Vp * Vp) / s.RM };
    },
  },
  "fiz-elektrik-anahtar": {
    changes: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) { // düğüm gerilimi: üreteç (E, r) + K (+ L)
        const st = (withL) => { const res = [[0, 1, s.r], [1, 2, s.R]]; if (withL) res.push([1, 2, s.R2]); const u = KB_NODAL(3, res, { 0: s.E, 2: 0 }); return { I: (s.E - u[1]) / s.r, PK: u[1] ** 2 / s.R, U: u[1] }; };
        const [a, b] = s.add ? [st(false), st(true)] : [st(true), st(false)];
        return [[a.I, b.I], [a.PK, b.PK], [a.U, b.U]];
      }
      if (k === 3) { // kapalı anahtar L2'yi kısa devre eder (çok küçük dirençle modellenir)
        const st = (sh) => { const res = [[0, 1, s.R1], [1, 2, s.R2]]; if (sh) res.push([1, 2, 1e-9]); const u = KB_NODAL(3, res, { 0: s.V, 2: 0 }); const I = (s.V - u[1]) / s.R1; return { I, P1: I * I * s.R1, P2: u[1] ** 2 / s.R2 }; };
        const [a, b] = s.closed ? [st(true), st(false)] : [st(false), st(true)];
        return [[a.I, b.I], [a.P1, b.P1], [a.P2 < 1e-6 ? 0 : a.P2, b.P2 < 1e-6 ? 0 : b.P2]];
      }
      if (k === 4) { const R2 = s.up ? s.Ra + s.dR : s.Ra - s.dR; const st = (Rx) => { const I = s.V / (s.RL + Rx); return [I, I * s.RL, I * Rx]; }; const a = st(s.Ra), b = st(R2); return [[a[0], b[0]], [a[1], b[1]], [a[2], b[2]]]; }
      if (k === 5) { const n0 = s.add ? s.n : s.n + 1, n1 = s.add ? s.n + 1 : s.n; const st = (m) => { const I = s.V / (m * s.R); return [I * I * s.R, I, s.V * I]; }; const a = st(n0), b = st(n1); return [[a[0], b[0]], [a[1], b[1]], [a[2], b[2]]]; }
      const open = { I1: s.V / (s.R1 + s.R2) }; open.I2 = open.I1;
      const I1c = s.V / (s.R1 + 1 / (1 / s.R2 + 1 / s.R3)), shut = { I1: I1c, I2: (I1c * (1 / s.R2)) / (1 / s.R2 + 1 / s.R3) };
      const [a, b] = s.closed ? [shut, open] : [open, shut];
      return [[a.I1, b.I1], [a.I2, b.I2]];
    },
  },
  "fiz-kaldirma-tuz": {
    changes: (s) => {
      const k = s.kurgu || 1;
      const Fk = (d) => (s.dC <= d ? s.dC : d), sub = (d) => (s.dC <= d ? s.dC / d : 1);
      if (k === 3) return [[s.dC, s.dC], [Fk(s.d1), Fk(s.d2)], [sub(s.d1), sub(s.d2)]];                 // yüzen tekne: G ve F_k sabit
      if (k === 4) return [[s.d1, s.d2], [s.dC - s.d1, s.dC - s.d2]];                                  // batık cisim: F_k ~ d_sıvı, okuma ~ dC - d
      if (k === 5) { const out = (dc) => Math.max(0, 1 - dc / s.d1); return [[s.dC, Math.min(s.dC2, s.d1)], [out(s.dC), out(s.dC2)]]; }
      return [[Fk(s.d1), Fk(s.d2)], [sub(s.d1), sub(s.d2)]];
    },
  },
  "fiz11-atis-yargi": {
    statements: (s) => {
      const R = (v, a) => (v * v * 2 * SIN[a] * COS[a]) / G, tf = (v, a) => (2 * v * SIN[a]) / G;
      return [R(s.vK, s.angK) > R(s.vL, s.angL) + 1e-9, tf(s.vK, s.angK) > tf(s.vL, s.angL) + 1e-9, s.d === 1 ? s.vK * COS[s.angK] > s.vL * COS[s.angL] + 1e-9 : s.vL * COS[s.angL] > s.vK * COS[s.angK] + 1e-9];
    },
  },
  "fiz-kaldirma-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) { const F = (d) => Math.min(d, s.dS); return [s.dK <= s.dS, F(s.dL) > F(s.dM) + 1e-9, Math.abs(F(s.dK) - F(s.dL)) < 1e-9]; }
      if (k === 3) { const R = (d) => s.dc - d; return [R(s.dZ) < R(s.dX) - 1e-9 && R(s.dZ) < R(s.dY) - 1e-9, Math.abs(R(s.dX) - R(s.dY)) < 1e-9, R(s.dX) > R(s.dY) + 1e-9]; }
      if (k === 4) return [s.dK < s.dS, Math.abs(s.dL - s.dS) < 1e-9, s.dM < s.dS];
      if (k === 5) { const d = (V) => s.m / V; return [d(s.VK) < s.dS - 1e-9, Math.abs(d(s.VL) - s.dS) < 1e-9, d(s.VM) > s.dS + 1e-9]; }
      return [s.dK < s.dS, s.dL === s.dS, s.dM <= s.dS];
    },
  },
  // --- ek şablonlar 2 (fizik-ek2.js): kütle çekimi, atom, momentum ---
  "fiz12-kutle-cekim-yukseklik": (s) => {
    if (s.kurgu === 3) { let lo = 0, hi = 100; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (s.Gw / (1 + m) ** 2 > s.F) lo = m; else hi = m; } return Math.round((lo + hi) / 2 * 1e6) / 1e6; }
    if (s.kurgu === 4) return s.F1 * ((1 + s.k1) / (1 + s.k2)) ** 2;
    if (s.kurgu === 5) return s.g0 / (1 + s.k) ** 2;
    const R = 1, d = R + s.k * R; return s.Gw * (R / d) ** 2;
  },
  "fiz12-kutle-cekim-gezegen-ozkutle": (s) => { const M = s.dd * s.n ** 3; const g = (G * M) / s.n ** 2; return s.kurgu === 5 ? (s.W0 * g) / G : g; },
  "fiz12-uydu-hiz-oran": (s) => { if (s.kurgu === 5) { const GMp = s.g0 * (s.R * 1000) ** 2; return Math.sqrt(GMp / (s.n * s.R * 1000)) / 1000; } const GM = s.vK * s.vK * 1; return Math.sqrt(GM / s.n); },
  "fiz12-kepler-yargi": {
    statements: (s) => {
      const rK = 1, rL = 3, vK = 1 / rK, vL = 1 / rL; // açısal momentum korunumu: v ∝ 1/r (uç noktalarda)
      return [s.s1 ? vK > vL : vL > vK, s.s2 === 1, s.s3 ? 1 / rK ** 2 > 1 / rL ** 2 : 1 / rK ** 2 < 1 / rL ** 2];
    },
  },
  "fiz12-bohr-yaricap-oran": (s) => (0.053 * s.n2 ** 2) / (0.053 * s.n1 ** 2),
  "fiz12-spektrum-cizgi-sayisi": (s) => { let c = 0; for (let i = 1; i <= s.n; i++) for (let j = i + 1; j <= s.n; j++) c++; return c; },
  "fiz12-elektron-carpma-uyarma": (s) => { let n = 1; while (13.6 * (1 - 1 / (n + 1) ** 2) <= s.E) n++; return n; },
  "fiz12-bozunma-notron": (s) => { let A = s.A, Z = s.Z; for (let i = 0; i < s.x; i++) { A -= 4; Z -= 2; } for (let i = 0; i < s.y; i++) Z += 1; return A - Z; },
  "fiz12-momentum-geri-tepme": (s) => {
    // 0 = m·v − M·V: k1 geri tepme sürati, k2 mermi sürati, k3 tüfek kütlesi, k4 enerji oranı %, k5 tüfek + araba
    const k = s.kurgu || 1, p = (s.m / 1000) * s.v;
    if (k === 2) return (s.M * s.V) / (s.m / 1000);
    if (k === 3) return p / s.V;
    if (k === 4) { const Vt = p / s.M; return (100 * (0.5 * s.M * Vt * Vt)) / (0.5 * (s.m / 1000) * s.v * s.v); }
    if (k === 5) return p / (s.M + s.Mc);
    return p / s.M;
  },
  "fiz12-momentum-esnek": (s) => { const vcm = (s.m1 * s.v) / (s.m1 + s.m2); return vcm + (vcm - 0); },
  // --- ısı ve sıcaklık, hesaplamalı (fizik-isi-abc.js) ---
  "fiz9-isi-buz-su-denge": (s) => {
    // enerji defteri: denge sıcaklığını ısı bilançosunun kökü olarak ikiye bölmeyle bul
    const L = 80, cb = 0.5, cs = 1, k = s.kurgu || 1;
    const solve = (net, hi) => { let lo = 0; for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; (net(mid) > 0) ? (lo = mid) : (hi = mid); } return (lo + hi) / 2; };
    const ice = (T) => s.mb * cb * (0 - s.Tb) + s.mb * L + s.mb * cs * T;           // buz → su, T'ye
    if (k === 2) return solve((T) => (s.ms + 0.2 * s.mk) * (s.Ts - T) - ice(T), s.Ts);
    if (k === 3) return solve((T) => 0.1 * s.mc * (s.Tc - T) - ice(T), s.Tc);
    if (k === 4) return solve((T) => s.mv * 540 + s.mv * (100 - T) - ice(T), 100);
    if (k === 5) return solve((T) => s.m1 * (s.T1 - T) + s.m2 * (s.T2 - T) - ice(T), s.T1);
    const net = (T) => s.ms * cs * (s.Ts - T) - (s.mb * cb * (0 - s.Tb) + s.mb * L + s.mb * cs * T);
    let lo = 0, hi = s.Ts;
    for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (net(mid) > 0) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  },
  "fiz9-isi-buz-kismi-erime": (s) => {
    // ısıyı sırayla dağıt: önce buz 0 °C'ye ısınır, kalan ısı buzu eritir (en çok tamamını)
    let avail = s.ms * 1 * (s.Ts - 0);
    avail -= s.mb * 0.5 * (0 - s.Tb);
    if (avail < 0) return NaN; // su donardı: şablon bu durumu üretmemeli
    const melted = Math.min(s.mb, avail / 80);
    const k = s.kurgu || 1;
    if (k === 3) return melted;            // eriyen buz
    if (k === 5) return s.ms + melted;     // sıvı su (buz hariç)
    return s.mb - melted;
  },
  "fiz9-isi-ocak-tencere-buhar": (s) => {
    // SI birimlerinde: kg, J/kg
    const Qw = s.m * 4200 * (100 - s.T0), Qv = (s.mb / 1000) * 2.26e6, k = s.kurgu || 1;
    if (k === 3) return Qv / (s.P * (s.eta / 100));          // yalnız kaynama sonrası süre
    if (k === 5) return (Qw + Qv) / (s.eta / 100) / 1000;    // şebekeden çekilen enerji, kJ
    return (Qw + Qv) / (s.P * (s.eta / 100));
  },
  "fiz9-isi-kalorimetre-ozisi": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) return (s.m * s.c * 100 + (s.mw + s.C) * s.Tw) / (s.m * s.c + s.mw + s.C);   // denge sıcaklığı (enerji korunumu)
    if (k === 5) return (s.m * s.c * (100 - s.Tf)) / (s.Tf - s.Tw) - s.mw;                    // kabın ısı sığası
    const Qal = s.mw * 1 * (s.Tf - s.Tw) + s.C * (s.Tf - s.Tw);
    return Qal / (s.m * (100 - s.Tf));
  },
  "fiz12-momentum-patlama": (s) => { const p = s.m1 * s.v1; return (p * p) / (2 * s.m1) + (p * p) / (2 * s.m2); },
  "fiz12-itme-ft-ucgen": (s) => {
    const n = 1000, dt = s.t / n; let I = 0;
    for (let i = 0; i < n; i++) { const tm = (i + 0.5) * dt; I += (tm < s.t / 2 ? (s.Fm * tm) / (s.t / 2) : (s.Fm * (s.t - tm)) / (s.t / 2)) * dt; }
    return I / s.m;
  },
  "fiz12-momentum-kinetik-siralama": { order: (s) => {
    // k1 eşit p → E; k2 eşit v → p = m·v; k3 eşit E → p = √(2mE); k4 eşit p, aynı μ → t = p/(μ m g); k5 eşit E → v = √(2E/m)
    const k = s.kurgu || 1, p = 12, E = 50, mu = 0.4, g = 10, ms = { K: s.mK, L: s.mL, M: s.mM }, f = (fn) => ({ K: fn(ms.K), L: fn(ms.L), M: fn(ms.M) });
    if (k === 2) return f((m) => m * 3);
    if (k === 3) return f((m) => Math.sqrt(2 * m * E));
    if (k === 4) return f((m) => p / (mu * m * g));
    if (k === 5) return f((m) => Math.sqrt((2 * E) / m));
    return f((m) => (p * p) / (2 * m));
  } },
  // --- ek şablonlar 2: basit harmonik hareket, elektrostatik, fizik bilimi, vektörler ---
  "fiz12-bhh-max-ivme": (s) => {
    // x(t) = A·cos(ωt): ivme = ikinci türev (sayısal); kurgu 2: ω = 2π·f (A mm), kurgu 4: A = d/2 (cm), kurgu 5: F = m·a (A cm)
    const w = s.kurgu === 2 ? 2 * 3 * s.f : (2 * 3) / s.T, A = s.kurgu === 2 ? s.A / 1000 : s.kurgu === 4 ? s.d / 200 : s.kurgu === 5 ? s.A / 100 : s.A;
    const h = 1e-3 / w, x = (t) => A * Math.cos(w * t), a = Math.abs((x(h) - 2 * x(0) + x(-h)) / (h * h));
    return s.kurgu === 5 ? s.m * a : a;
  },
  "fiz12-sarkac-gezegen": (s) => {
    // boy L, T = 2π√(L/g) (π = 3) ile geri bulunur; kurgu 2: g' = 4π²L/T'², 3: g + a, 4: boy n·L, 5: dakikadaki sayı
    const L = (s.T / (2 * 3)) ** 2 * G, per = (len, g) => 2 * 3 * Math.sqrt(len / g);
    if (s.kurgu === 2) return (36 * L) / (s.T2 * s.T2);
    if (s.kurgu === 3) return per(L, G + s.a);
    if (s.kurgu === 4) return per(s.n * L, G * s.k);
    if (s.kurgu === 5) return 60 / per(L, G * s.k);
    return per(L, G * s.k);
  },
  "fiz12-bhh-yay-baglama": (s) => {
    const per = (m, keq) => 2 * 3 * Math.sqrt(m / keq), sum = (a) => a.reduce((x, y) => x + y, 0);
    const keqOf = (ks, par) => (par ? sum(ks) : 1 / sum(ks.map((k) => 1 / k)));
    if (s.kurgu === 2) return per(s.m, keqOf([s.k1, s.k2], s.par));
    if (s.kurgu === 3) return per(s.m, s.k1 + s.k2);        // iki yan yay: F = −(k1 + k2)·x
    if (s.kurgu === 5) return per(s.m, keqOf(Array(s.n).fill(s.n * s.k), 1) / s.n);   // n parça seri → k: parça sabiti n·k (seri n parça = k)
    if (s.kurgu === 4) {                                    // periyottan kütle: ikiye bölme
      const keq = keqOf(Array(s.n).fill(s.k), s.par); let lo = 1e-6, hi = 1e3;
      for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (per(m, keq) < s.Te) lo = m; else hi = m; }
      return (lo + hi) / 2;
    }
    return per(s.m, keqOf(Array(s.n).fill(s.k), s.par));
  },
  "fiz12-bhh-yargi": {
    statements: (s) => {
      if (s.kurgu === 2) {   // sarkaç (L = 1 m, θ0 = 6°): enerji + T = mg·cosθ + mv²/L, periyot oranı
        const L = 1, th0 = (6 * Math.PI) / 180, vB = Math.sqrt(2 * G * L * (1 - Math.cos(th0)));
        const tBot = G + (vB * vB) / L, tEnd = G * Math.cos(th0), per = (l) => 2 * Math.PI * Math.sqrt(l / G);
        const claim3 = s.s3 ? 2 : 4;
        return [s.s1 ? vB > 0 : 0 > vB, s.s2 ? tBot > tEnd : tEnd > tBot, Math.abs(per(4 * L) / per(L) - claim3) < 1e-9];
      }
      if (s.kurgu === 3) {   // düşey yay–kütle: dengede uzama, en alt noktada ivme yönü, periyot g'den bağımsız (sayısal tümleme)
        const m = 0.5, k = 50, A = 0.04, g1 = 10, g2 = 1.6, ext = (m * g1) / k, aBot = (k * (ext + A) - m * g1) / m;
        const sim = (g) => { let x = (m * g) / k + A, v = 0, t = 0, vmin = 0; const dt = 1e-5; const xe = (m * g) / k;
          for (; ;) { const a = g - (k / m) * x; const v2 = v + a * dt; x += v2 * dt; if (v < 0 && v2 >= 0) return 2 * t; v = v2; t += dt; if (t > 10) return NaN; } };
        const p1 = sim(g1), p2 = sim(g2);
        return [s.s1 ? ext > 0 : Math.abs(ext) < 1e-12, s.s2 ? aBot > 0 : aBot < 0, s.s3 ? Math.abs(p1 - p2) < 2e-3 : p2 > p1 + 2e-3];
      }
      if (s.kurgu === 4) {   // x = A·cos(2πt/T): türevler sayısal
        const A = 1, T = 2, x = (t) => A * Math.cos((2 * Math.PI * t) / T), h = 1e-4;
        const v = (t) => (x(t + h) - x(t - h)) / (2 * h), a = (t) => (x(t + h) - 2 * x(t) + x(t - h)) / (h * h);
        const vmax = 2 * Math.PI / T * A, amax = (2 * Math.PI / T) ** 2 * A;
        return [s.s1 ? Math.abs(v(0)) < 1e-6 : Math.abs(Math.abs(v(0)) - vmax) < 1e-3, s.s2 ? Math.abs(a(T / 4)) < 1e-4 : Math.abs(Math.abs(a(T / 4)) - amax) < 1e-3, s.s3 ? Math.abs(x(T / 2) + A) < 1e-9 : Math.abs(x(T / 2)) < 1e-9];
      }
      if (s.kurgu === 5) {   // E = ½kA², Ek = E − ½kx²
        const k = 8, A = 0.5, E = 0.5 * k * A * A, Ek = (x) => E - 0.5 * k * x * x, Ep = (x) => 0.5 * k * x * x;
        return [s.s1 ? Math.abs(Ek(0) - E) < 1e-12 : Math.abs(Ek(0)) < 1e-12, s.s2 ? Math.abs(Ep(A) - E) < 1e-12 : Math.abs(Ep(A)) < 1e-12, s.s3 ? Math.abs(Ek(A / 2) / E - 0.75) < 1e-12 : Math.abs(Ek(A / 2) / E - 0.5) < 1e-12];
      }
      const A = 1, w = 2, vEq = A * w, vEnd = 0, aEq = 0, aEnd = A * w * w;
      const Tof = (amp) => 2 * Math.PI * Math.sqrt(1 / 4) + 0 * amp; // m/k sabit, genlik yok
      return [s.s1 ? vEq > vEnd : vEnd > vEq, s.s2 ? aEnd > aEq : aEq > aEnd, s.s3 ? Tof(2) === Tof(1) : Tof(2) === 2 * Tof(1)];
    },
  },
  "fiz12-bhh-konum-hiz": (s) => {
    // x(t) = A·cos(ωt): uzanım X olan anı faz çözümüyle bul (arccos), sonra hız ve ivme bu andan okunur
    const A = s.A / 100, X = s.x / 100;
    if (s.kurgu === 3) { const t0 = Math.acos(X / A); return 0.5 * s.k * (A * Math.sin(t0)) ** 2; }   // ω = 1 alınabilir: Ek = ½k·(A·sinφ)²
    const w = s.kurgu === 4 ? (2 * 3) / s.T : s.kurgu === 5 ? Math.sqrt(G / s.L) : Math.sqrt(s.k / s.m);
    const t = Math.acos(X / A) / w;
    if (s.kurgu === 2) return w * w * A * Math.cos(w * t);
    if (s.kurgu === 4) return A * w * Math.sin(w * t) * 100;
    if (s.kurgu === 5) return A * w * Math.sin(w * t);
    return Math.sqrt((s.k * (A * A - X * X)) / s.m);
  },
  "fiz10-elektrostatik-kure-yaricap": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.qK - s.qK * s.rK / (s.rK + s.rL);                                            // yüksüz L: Q'dan K'nin payı çıkarılır
    if (k === 3) { // K'nin son yükü verilmiş: V eşitliğinden rL, ikiye bölmeyle (q_K' = Q·rK/(rK+rL) azalan)
      const Q = s.qK + s.qL; let lo = 1e-6, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((Q * s.rK) / (s.rK + m) > s.qKs === Q > 0) lo = m; else hi = m; } return (lo + hi) / 2;
    }
    if (k === 4) { const S = s.rK + s.rL + s.rM, qs = [s.rK, s.rL, s.rM].map((r) => (s.qK * r) / S); return qs[2]; } // potansiyel eşitliği: q_i / r_i sabit
    if (k === 5) { const q1 = s.rK, q2 = s.rL; return (q1 / (s.rK * s.rK)) / (q2 / (s.rL * s.rL)); }     // q ∝ r ⇒ σ ∝ 1/r
    const Q = s.qK + s.qL, qKn = (Q * s.rK) / (s.rK + s.rL); return Q - qKn;
  },
  "fiz10-elektrostatik-ardisik-dokunma": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) { let q = s.qs; for (let i = 0; i < s.n; i++) q *= 2; return q; }                  // ters: her dokunmada yarı → geriye ikiyle çarp
    if (k === 3) { let q = s.q, ver = 0; for (let i = 0; i < s.n; i++) { q /= 2; ver += q; } return ver; } // nötr kürelere geçen toplam
    if (k === 4) { let q = s.q; for (let i = 0; i < s.n; i++) q /= 2; return q; }                  // zincir: son küre
    if (k === 5) return s.q / (s.n + 1);                                                            // hepsi aynı anda
    let q = s.q; for (let i = 0; i < s.n; i++) q = (q + 0) / 2; return q;
  },
  "fiz11-coulomb-denge-noktasi": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.q1 * ((s.d - s.x) / s.x) ** 2;                                                  // eşit kuvvet: q2 = q1·((d−x)/x)²
    if (k === 3) { // zıt işaretli: L (küçük) tarafında dışarıda; büyük yükün kuvveti − küçük yükün kuvveti ikiye bölmeyle
      let lo = 1e-9, hi = 1e6; const g = (x) => s.qb / ((x + s.d) * (x + s.d)) - s.qs / (x * x);
      for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (g(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2;
    }
    if (k === 4) { const x = (s.d * Math.sqrt(s.q1)) / (Math.sqrt(s.q1) + Math.sqrt(s.q2)); return (s.q2 * x * x) / (s.d * s.d); } // K'nin dengesi: k q1 q2/d² = k q1 q3/x²
    let lo = 1e-9, hi = s.d - 1e-9; const f = (x) => s.q1 / (x * x) - s.q2 / ((s.d - x) * (s.d - x));
    for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (f(mid) > 0) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  },
  "fiz10-elektrostatik-yargi": {
    statements: (s) => {
      const moving = "elektron", qComb = -5, qCloth = 5; // yük korunumu: toplam sıfır
      return [(s.s1 ? "elektron" : "proton") === moving, s.s2 ? qComb === -qCloth : qComb === qCloth, s.s3 === 1];
    },
  },
  "fiz9-bilim-birim-donusum": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return (s.v * 3600) / 1000;                 // m/s → km/sa
    if (k === 3) return ((s.v * 1000) / 3600) * s.t;         // km/sa → m/s, sonra yol
    if (k === 4) return (s.d / 1000) * 60;                   // m/dk → km/sa
    if (k === 5) return ((s.v * 1000) / 3600) / s.u;         // iki sürat oranı
    return (s.v * 1000) / 3600;
  },
  // vektörler: bileşenlerle toplama/çıkarma (kurguya göre fiziksel anlam), 2×2 denge sistemi Cramer ile
  "fiz9-vektor-bileske-aci": (s) => {
    const r = (s.th * Math.PI) / 180, k = s.kurgu || 1;
    if (k === 2) { let x = 0, y = 0; x += s.a; x += s.b * Math.cos(r); y += s.b * Math.sin(r); return Math.hypot(x, y); }   // rota bacakları sırayla
    if (k === 4) { const R = [s.a + s.b * Math.cos(r), s.b * Math.sin(r)]; return Math.hypot(-R[0], -R[1]); }               // dengeleyici = −(F1 + F2)
    if (k === 5) { const u = [s.b, 0], w = [s.a * Math.cos(r), s.a * Math.sin(r)]; return Math.hypot(u[0] + w[0], u[1] + w[1]); } // υ_su + υ_akıntı
    return Math.hypot(s.a + s.b * Math.cos(r), s.b * Math.sin(r));
  },
  "fiz9-vektor-bilesenler": (s) => {
    const k = s.kurgu || 1, c = COS[s.ang], n = SIN[s.ang];
    if (k === 4) { const W = [0, -s.F], along = [c, n], norm = [-n, c], dot = (u, v) => u[0] * v[0] + u[1] * v[1]; return Math.abs(dot(W, s.ax ? norm : along)); }
    const v = [s.F * c, s.F * n];   // eksenle (yatay/doğu) ang açısı
    return s.ax ? v[0] : v[1];
  },
  "fiz11-vektor-iki-ip-denge": (s) => {
    // x·d1 + y·d2 = (0, W) dengesi (d1, d2: destek kuvvetlerinin birim doğrultuları), Cramer
    const k = s.kurgu || 1;
    const solve = (d1, d2, b) => { const D = d1[0] * d2[1] - d2[0] * d1[1]; return [(b[0] * d2[1] - d2[0] * b[1]) / D, (d1[0] * b[1] - b[0] * d1[1]) / D]; };
    if (k === 3) { const [T] = solve([COS[s.ang], SIN[s.ang]], [-SIN[s.ang], COS[s.ang]], [0, s.W]); return T; }          // ip (düzleme paralel), tepki (dik)
    if (k === 4) { const [N1, N2] = solve([SIN[37], COS[37]], [-SIN[53], COS[53]], [0, s.W]); return s.ang === 37 ? N1 : N2; } // yüzey normalleri
    if (k === 5) { const [T, F] = solve([-SIN[s.ang], COS[s.ang]], [1, 0], [0, s.W]); return F; }                          // ip düşeyle ang, F yatay
    const [T1, T2] = solve([-COS[37], SIN[37]], [COS[53], SIN[53]], [0, s.W]);
    return s.ang === 37 ? T1 : T2;
  },
  "fiz9-vektor-fark": (s) => {
    const r = (s.th * Math.PI) / 180, A = [s.a, 0], B = [s.b * Math.cos(r), s.b * Math.sin(r)];
    const k = s.kurgu || 1, d = k === 1 ? [A[0] - B[0], A[1] - B[1]] : [B[0] - A[0], B[1] - A[1]];   // 2: υ_son − υ_ilk, 3: υ_L − υ_K, 4: r_C − r_E, 5: R − F1
    return Math.hypot(d[0], d[1]);
  },
  "fiz9-vektor-bileske-siralama": {
    order: (s) => {
      const k = s.kurgu || 1, rad = (t) => (t * Math.PI) / 180;
      const f = (t) => {
        const u = [s.a, 0], w = [s.a * Math.cos(rad(t)), s.a * Math.sin(rad(t))];
        if (k === 2) { const h = rad(t) / 2; return s.a / (2 * Math.cos(h)); }                  // 2T·cos(θ/2) = G
        if (k === 4) return Math.round(Math.hypot(w[0] - u[0], w[1] - u[1]) * 1e9) / 1e9;      // |υ_son − υ_ilk|
        return Math.round(Math.hypot(u[0] + w[0], u[1] + w[1]) * 1e9) / 1e9;
      };
      return { K: f(s.tK), L: f(s.tL), M: f(s.tM) };
    },
  },
  // --- ek şablonlar 2: manyetizma, kaldırma kuvveti, modern fizik, tork ---
  "fiz11-manyetik-alan-tel": (s) => {
    const mu0 = 4 * Math.PI * 1e-7, B = (I, d) => ((mu0 * I) / (2 * Math.PI * (d / 100))) * 1e6, k = s.kurgu || 1;
    if (k === 3) return (s.B * 1e-6 * (s.d / 100) * 2 * Math.PI) / mu0;            // B, d → I
    if (k === 4) return (mu0 * s.I) / (2 * Math.PI * s.B * 1e-6) * 100;             // B, I → d (cm)
    if (k === 5) return B(s.I, s.d) - B(s.I, 2 * s.d);                               // d ve 2d'deki alan farkı
    return B(s.I, s.d);
  },
  "fiz11-manyetik-alfa-proton-yaricap": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.r / s.c;                       // B c katına çıkar: r ∝ 1/B
    if (k === 3) return s.r * s.c;                       // sürat c katına çıkar: r ∝ υ
    const mp = 1, qp = 1, vp = 1;                        // r = m·v / (q·B), B = 1
    const [ma, qa] = k === 4 ? [16, 2] : k === 5 ? [4, 1] : [4, 2];   // O²⁺, He⁺, α
    const va = s.c === 1 ? vp : s.c === 2 ? (mp * vp) / ma : Math.sqrt((mp * vp * vp) / ma);   // aynı sürat / momentum / kinetik enerji
    return s.r * ((ma * va) / qa) / ((mp * vp) / qp);
  },
  "fiz11-paralel-tel-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1, Bw = (I, r) => (2e-7 * I) / r;   // düz tel alanı (r metre)
      if (k === 2) {
        const Fd = (dd) => 2e-7 * s.IK * s.IL / (dd / 100), ratio = Fd(s.d / 2) / Fd(s.d), Bk = Bw(s.IK, s.d / 100) * 1e6, Fm = Fd(s.d) * 1e6;
        return [s.s1 ? Math.abs(ratio - 2) < 1e-9 : Math.abs(ratio - 4) < 1e-9, Math.abs((s.s2 ? 20 * s.IK / s.d : 20 * s.IL / s.d) - Bk) < 1e-9, Math.abs((s.s3 ? 20 * s.IK * s.IL / s.d : 40 * s.IK * s.IL / s.d) - Fm) < 1e-9];
      }
      if (k === 3) {
        // teller x = 0, d, 2d; aynı yönlü akımlar çeker: i telinin j'den aldığı kuvvet işaretli (birim boy, N/m)
        const x = [0, s.d / 100, 2 * s.d / 100], f = (i, j) => Math.sign(x[j] - x[i]) * 2e-7 * s.I * s.I / Math.abs(x[j] - x[i]);
        const netL = f(1, 0) + f(1, 2), netK = f(0, 1) + f(0, 2), ratio = f(0, 2) / f(0, 1);
        return [s.s1 ? Math.abs(netL) < 1e-15 : netL < 0, s.s2 ? Math.abs(ratio - 0.5) < 1e-9 : Math.abs(ratio - 2) < 1e-9, Math.abs((s.s3 ? 30 * s.I * s.I / s.d : 20 * s.I * s.I / s.d) - netK * 1e6) < 1e-9];
      }
      if (k === 4) {
        // K x = −d/2 (+y), L x = +d/2 (±y); M orijinde. Wire alanı z yönünde: B_z = (μ0 I / 2π)·(ŷ × r̂)_z → işaretli
        const bz = (xw, I, xp) => 2e-7 * I * Math.sign(xp - xw) / (Math.abs(xp - xw) / 1);
        const half = s.d / 200, B = bz(-half, s.I, 0) + bz(half, s.same ? s.I : -s.I, 0);
        const Fd = (dd) => 2e-7 * s.I * s.I / (dd / 100), each = Math.abs(bz(-half, s.I, 0)) * 1e6;
        return [s.s1 ? Math.abs(B) < 1e-15 : Math.abs(B) > 1e-12, s.s2 ? Fd(1.5 * s.d) < Fd(s.d) : Fd(1.5 * s.d) > Fd(s.d), Math.abs((s.s3 ? 40 * s.I / s.d : 20 * s.I / s.d) - each) < 1e-9];
      }
      if (k === 5) {
        // tel x = 0 (+y akım I1); yakın kenar x = d1, uzak kenar x = 2·d1; yakın kenar akımı ±y (near), uzak kenar zıt. F_x = −sgn(I_a·I_b)·μ0 I_a I_b ℓ / (2π x)  (− : tele doğru)
        const l = s.l / 100, Fx = (Ib, x) => -Math.sign(s.I1 * Ib) * (2e-7 * s.I1 * Math.abs(Ib) * l) / x;
        const In = s.near ? s.I2 : -s.I2, Ff = Fx(-In, 2 * s.d1 / 100), Fn = Fx(In, s.d1 / 100), net = Fn + Ff;
        return [s.s1 ? net < 0 : net > 0, s.s2 ? Math.abs(Fn) > Math.abs(Ff) : Math.abs(Fn) < Math.abs(Ff), Math.abs((s.s3 ? 0.1 : 0.2) * s.I1 * s.I2 * s.l / s.d1 - Math.abs(net) * 1e6) < 1e-9];
      }
      const F = (a, b) => (2e-7 * a * b) / 0.1, attract = s.same === 1;
      return [s.s1 ? attract : !attract, s.s2 === 1, s.s3 ? Math.abs(F(s.IK, 2 * s.IL) / F(s.IK, s.IL) - 2) < 1e-9 : Math.abs(F(s.IK, 2 * s.IL) / F(s.IK, s.IL) - 4) < 1e-9];
    },
  },
  "fiz11-induksiyon-faraday": (s) => {
    const k = s.kurgu || 1, phi = (t) => s.N * s.A * (s.B1 + ((s.B2 - s.B1) * t) / s.dt), h = s.dt / 10;
    const emk = Math.abs((phi(s.dt / 2 + h) - phi(s.dt / 2 - h)) / (2 * h));
    if (k === 3) return emk / s.R;                                                           // akım
    if (k === 4) return (s.e * s.dt) / (s.A * (s.B2 - s.B1));                                // emk'dan sarım sayısı
    if (k === 5) return Math.abs((0 - s.N * s.A * s.B) / s.dt);                              // dönme: Φ = NBA → 0
    return emk;
  },
  "fiz11-transformator-akim": (s) => {
    const k = s.kurgu || 1, Us = (s.Vp * s.Ns) / s.Np, P = (Us * Us) / s.R;
    if (k === 3) return Us / s.R;                                   // sekonder akım
    if (k === 4) return P;                                          // ısıtıcı gücü
    if (k === 5) return (Us * Us) / (s.Vp * s.Ip);                  // güç korunumundan R
    return P / s.Vp;
  },
  "fiz9-kaldirma-disarida-kalan": (s) => {
    const k = s.kurgu || 1;
    const sub = (dc, d) => { let lo = 0, hi = 1; for (let i = 0; i < 100; i++) { const f = (lo + hi) / 2; if (f * d < dc) lo = f; else hi = f; } return lo; };   // denge: batan oran · d = dc
    if (k === 2) return s.V * (1 - sub(s.dc, s.d));                                                       // dışarıdaki hacim (cm³)
    if (k === 3) return 100 * (sub(s.dc, s.d1) - sub(s.dc, s.d2));                                         // yüzde puan artışı
    if (k === 4) return s.M * (1 - sub(s.dc, s.d));                                                       // dışarıdaki kütle
    if (k === 5) { let lo = 0, hi = 1; for (let i = 0; i < 100; i++) { const x = (lo + hi) / 2; if (x * 1 + (1 - x) * s.dy < s.dc) lo = x; else hi = x; } return 100 * lo; }   // suda kalan oran
    return 100 * (1 - sub(s.dc, s.d));
  },
  "fiz9-kaldirma-ip-gerilme": (s) => {
    const k = s.kurgu || 1, Vm = (s.Vc || 500) * 1e-6, rho = 1000;
    if (k === 2) return Vm * s.dc * rho * G - Vm * s.d * rho * G;                                  // T + Fk = G
    if (k === 3) return Vm * 0.5 * s.d * rho * G - Vm * s.dc * rho * G;                            // yarısı batık: Fk = G + T
    if (k === 4) return Vm * s.d * rho * G - Vm * s.dK * rho * G;                                  // üstteki K: Fk = G_K + T
    if (k === 5) { const m = Vm * s.dc * rho; return (Vm * s.d * rho * G - m * G) / m; }           // ip kesilince a = F_net / m
    const Fb = Vm * s.d * rho * G, W = Vm * s.dc * rho * G; return Fb - W;
  },
  "fiz9-kaldirma-balon": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return (s.mb + s.ml) / (1.3 - 0.2);                                              // V (1,3 - 0,2) = m_zar + m_yük
    if (k === 3) return s.Vb * 1.3 - s.Vb * s.ds - s.mb;                                          // sıcak hava balonu
    if (k === 4) { const Vblok = s.m / (s.rr * 1000); return s.m / 1000 - Vblok; }               // suda: toplam kaldırma = blok ağırlığı
    if (k === 5) return s.Vb * s.dh - s.Vb * 0.2 - s.mb;                                          // irtifada seyrek hava
    const Fb = s.Vb * 1.3 * G, Wfix = (s.Vb * 0.2 + s.mb) * G; return (Fb - Wfix) / G;
  },
  "fiz9-kaldirma-siralama": {
    order: (s) => {
      const k = s.kurgu || 1, V = 1;
      if (k === 2) { const m = 1, F = (dc) => (dc <= s.dS ? m * G : (m / dc) * s.dS * G); return { K: F(s.dK), L: F(s.dL), M: F(s.dM) }; }          // eşit kütle: yüzen G, batan V d_s g
      if (k === 3) { const T = (dc) => V * (dc - s.dS) * G; return { K: T(s.dK), L: T(s.dL), M: T(s.dM) }; }                                  // dinamometre okuması
      if (k === 4) { const m = s.dc, Vb = (ds) => m / ds; return { X: Vb(s.dX), Y: Vb(s.dY), Z: Vb(s.dZ) }; }                                    // batan hacim (F = G sabit)
      if (k === 5) { const T = (dc) => V * (s.dS - dc) * G; return { K: T(s.dK), L: T(s.dL), M: T(s.dM) }; }                                  // ip gerilmesi
      const F = (dc) => (dc < s.dS ? dc : s.dS) * 1 * G; return { K: F(s.dK), L: F(s.dL), M: F(s.dM) };
    },
  },
  "fiz9-kaldirma-sivi-ozkutle": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.mx / s.V;                                                                   // taşan sıvının hacmi = cismin hacmi
    if (k === 3) { const f = (p) => p / 100; return (f(s.p1) * 1) / f(s.p2); }                         // F_k = G: V1 d1 = V2 d2
    if (k === 4) { const V = s.G / (s.dc * 1000 * G); return (s.G - s.G2) / (V * G) / 1000; }         // V = G / (d g)
    if (k === 5) return (s.dx / 1000) / (s.dm / 1000);                                                // terazi artışı ~ F_k ~ d
    const Vm = (s.G - s.G1) / (1000 * G); return (s.G - s.G2) / (Vm * G) / 1000;
  },
  "fiz12-esik-dalga-boyu": (s) => {
    // kurgu 1 λ₀ (ikiye bölme) · 2 en büyük W (eV) · 3 λ₀ = c/f₀ · 4 oran (W ∝ 1/λ₀) · 5 W (10⁻¹⁹ J)
    const k = s.kurgu || 1;
    if (k === 2) return 1240 / s.lam;   // eşikte E = W
    if (k === 3) return (3e8 / (s.f0 * 1e14)) / 1e-9;
    if (k === 4) return s.lK / s.k;      // W_L = k·W_K, λ₀ = hc/W
    if (k === 5) return (1240 / s.lam) * 1.6;
    let lo = 1, hi = 5000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (1240 / m > s.W0) lo = m; else hi = m; } return lo;
  },
  "fiz12-durdurma-gerilimi": (s) => {
    // kurgu 1 V₀ · 2 λ (Einstein tersten) · 3 şiddet katı: V₀ değişmez · 4 V₀ = h·f/e − W/e · 5 anotta E_k = E_k,maks + e·V
    const k = s.kurgu || 1, e = 1.6e-19;
    if (k === 2) return 1240 / (((s.Vd * e + s.W0 * e)) / e);
    if (k === 4) return (4.14e-15 * (s.f * 1e14) * e - s.W0 * e) / e;
    if (k === 5) return ((1240 / s.lam) * e - s.W0 * e + s.Va * e) / e;
    const Ek = (1240 / s.lam) * e - s.W0 * e; return Ek / e;
  },
  "fiz12-fotoelektrik-grafik-yargi": {
    statements: (s) => {
      const h = 4.14e-15, W = (f0) => h * f0 * 1e14, emits = (f0) => h * s.f * 1e14 > W(f0), k = s.kurgu || 1;
      // E_k = h·f − W (sıfırın altı: elektron yok). kurgu 2 V0–f (V0 = E_k/e) · 3 tek metal, f katlama/şiddet · 4 üç levha · 5 dalga boyu, W (eV)
      const Ek = (f, f0) => Math.max(0, h * f * 1e14 - W(f0));
      if (k === 2) return [s.s1 === 1, s.s2 ? Ek(s.f, s.fK) > Ek(s.f, s.fL) : Ek(s.f, s.fL) > Ek(s.f, s.fK), s.s3 ? W(s.fK) > W(s.fL) : W(s.fL) > W(s.fK)];
      if (k === 3) return [s.s1 === 1 ? Ek(2 * s.f1, s.f0) > 2 * Ek(s.f1, s.f0) : Ek(2 * s.f1, s.f0) === 2 * Ek(s.f1, s.f0), s.s2 === 1, Ek(s.fa, s.f0) > 0];
      if (k === 4) return [(s.s1 ? Ek(s.f, s.fK) : Ek(s.f, s.fL)) > 0, s.s2 ? Ek(s.f, s.fK) > Ek(s.f, s.fM) : Ek(s.f, s.fM) > Ek(s.f, s.fK), s.s3 ? Ek(s.g, s.fK) === 0 : Ek(s.g, s.fM) === 0];
      if (k === 5) { const E = (l) => 1240 / l, em = (l) => E(l) > s.W; return [s.s1 ? em(s.lam1) : !em(s.lam1), s.s2 ? em(s.lam2) : !em(s.lam2), s.s3 ? E(s.lam1) > E(s.lam2) : E(s.lam2) > E(s.lam1)]; }
      return [s.s1 === 1, s.s2 ? W(s.fK) > W(s.fL) : W(s.fL) > W(s.fK), s.s3 ? emits(s.fK) : emits(s.fL)];
    },
  },
  "fiz12-foton-sayisi": (s) => {
    // E_foton (J); kurgu 1 N (×10¹⁵) · 2 P (mW) · 3 N (foton/s) · 4 atımdaki N (×10¹⁵) · 5 N (×10¹⁸), ışık gücü = verim · elektriksel güç
    const k = s.kurgu || 1, EJ = (1240 / s.lam) * 1.6e-19;
    if (k === 2) return (s.N * 1e15 * EJ) / 1e-3;
    if (k === 3) return (s.P * 1e-17) / EJ;
    if (k === 4) return (s.Ep * 1e-3) / EJ / 1e15;
    if (k === 5) return ((s.Pe * (s.eta / 100)) / EJ) / 1e18;
    return (s.P * 1e-3) / EJ / 1e15;
  },
  "fiz12-foton-enerji-siralama": { order: (s) => {
    const hc = 1240, c = 3e17, k = s.kurgu || 1;   // c nm/s
    // kurgu 2: E = hc/λ · 3: eşit güçte N = P/E · 4: N = P/E (farklı P, λ) · 5: ortamda f = v/λ' = c/(n·λ'), E = h·f
    if (k === 2) return { K: hc / s.lK, L: hc / s.lL, M: hc / s.lM };
    if (k === 3) return { K: 1 / (hc / s.lK), L: 1 / (hc / s.lL), M: 1 / (hc / s.lM) };
    if (k === 4) return { K: s.PK / (hc / s.lK), L: s.PL / (hc / s.lL), M: s.PM / (hc / s.lM) };
    if (k === 5) { const E = (n, l) => (hc / 3e17) * (3e17 / n / l); return { K: E(1, s.lK), L: E(s.nL, s.lL), M: E(s.nM, s.lM) }; }
    return { K: hc / s.lK, L: s.EL, M: hc / (c / (s.fM * 1e14)) };
  } },
  "fiz12-tork-cubuk-ip": (s) => { const H = (s.P * (s.L / 2) + s.W * (s.L - s.x)) / s.L; return s.P + s.W - H; },
  "fiz12-tork-tahta-devrilme": (s) => {
    const B = s.L - s.a, NL = (y) => (s.P * (B - s.L / 2) - s.W * y) / B; // sol desteğin tepkisi (sağ desteğe göre tork)
    const k = s.kurgu || 1;
    if (k === 3) return s.P + s.W; // eşikte sol destek 0 → sağ destek tüm yükü taşır
    if (k === 4) { let lo = 0, hi = 1e5; const NLw = (W) => (s.P * (B - s.L / 2) - W * s.a) / B; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (NLw(m) > 0) lo = m; else hi = m; } return lo; }
    if (k === 5) return (s.P * (B - s.L / 2)) / B; // yük sağ desteğin üzerinde: sağ desteğe göre tork
    let lo = 0, hi = s.a; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (NL(m) > 0) lo = m; else hi = m; }
    if (k === 2) return (s.W * lo) / (s.L / 2 - s.a);
    return lo;
  },
  "fiz12-tork-acili-kuvvet": (s) => {
    // τ = F·d·sinθ: k1 tork, k2 kuvvet, k3 uzaklık, k4 bileşke tork (zıt mıknatıs torku), k5 açı (arcsin)
    const k = s.kurgu || 1, t = s.F * s.d * SIN[s.ang];
    if (k === 2) return s.tau / (s.d * SIN[s.ang]);
    if (k === 3) return s.tau / (s.F * SIN[s.ang]);
    if (k === 4) return t - s.F2 * s.d2;
    if (k === 5) return Math.round((Math.asin(s.tau / (s.F * s.d)) * 180) / Math.PI);
    return t;
  },
  "fiz12-tork-siralama": { order: (s) => { const t = (F, d, sn) => F * (d / 100) * Math.sin(((sn === 1 ? 90 : 30) * Math.PI) / 180); return { K: t(s.FK, s.dK, s.sK), L: t(s.FL, s.dL, s.sL), M: t(s.FM, s.dM, s.sM) }; } },
  // --- ısı grafikleri (fizik-isi-grafik.js): eğim, düz bölge, iki madde karşılaştırma ---
  "fiz9-isi-grafik-ozisi-oran": (s) => {
    const P = 1, k = s.kurgu || 1; // özdeş ısıtıcı: Q = P·t, c = Q / (m·ΔT)
    if (k === 3) { const Pw = (s.mL * 1 * s.dL) / s.tL; return (Pw * s.tK) / (s.mK * s.dK); }  // L = su (c = 1): önce ısıtıcı gücü
    if (k === 5) return (s.n * s.tK * s.mL * s.dL) / (s.tL * s.mK * s.dK);                     // K'nin ısıtıcısı n kat güçlü
    const cK = (P * s.tK) / (s.mK * s.dK), cL = (P * s.tL) / (s.mL * s.dL);
    return cK / cL;
  },
  "fiz9-isi-grafik-tq-kutle": (s) => {
    // grafikten (m gram için): katı bölgenin ısı sığası, erime ısısı ve sıvının ısı sığası; hedefe kadar topla, M için ölçekle
    const Csolid = s.Q1 / (s.Te - s.T0), Lmelt = s.Q2 - s.Q1, Cliq = (s.Q3 - s.Q2) / (s.T3 - s.Te);
    let Q;
    if (s.ph === 0) Q = Csolid * (s.Tx - s.T0);                       // hedef katı bölgede
    else if (s.ph === 1) Q = Csolid * (s.Te - s.T0) + s.fr * Lmelt;   // kütlenin fr kesri erir
    else Q = Csolid * (s.Te - s.T0) + Lmelt + Cliq * (s.Tx - s.Te);   // hedef sıvı bölgede
    return (Q / s.m) * s.M;
  },
  "fiz9-isi-grafik-iki-madde-yargi": {
    statements: (s) => {
      // özdeş ısıtıcı: Q ∝ t. Katı: C = t / ΔT, c = C / m. Sıvı: 2 dk'da r °C → c = 2 / (r · m). Erime: λ = süre / m.
      const CK = s.tK1 / (s.TeK - s.T0), CL = s.tL1 / (s.TeL - s.T0);
      const cK = CK / s.mK, cL = CL / s.mL;
      const qK = 2 / (s.rK * s.mK), qL = 2 / (s.rL * s.mL);
      const lK = (s.tK2 - s.tK1) / s.mK, lL = (s.tL2 - s.tL1) / s.mL;
      const big = (flag, a, b) => (flag ? a > b * (1 + 1e-9) : b > a * (1 + 1e-9));
      return [s.q1 ? big(s.s1, qK, qL) : big(s.s1, CK, CL), big(s.s2, cK, cL), big(s.s3, lK, lL)];
    },
  },
  // --- düzgün çembersel hareket, ek (fizik-cembersel-abc.js) ---
  "fiz11-cembersel-konik-sarkac": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return G / (((2 * 3 * s.n) / 60) ** 2 * s.L); // cosθ = g / (ω²L)
    if (k === 3) return Math.sqrt(G / (s.L * s.c));
    if (k === 4) return (s.m * G) / s.c;
    if (k === 5) return (2 * 3) / Math.sqrt(G / (s.L * s.c));
    // açıyı önce bul (cosθ = g / (ω²L)), sonra düşey denge: F = m·g / cosθ
    const w = (2 * 3) / s.Tp, cos = G / (w * w * s.L);
    return (s.m * G) / cos;
  },
  "fiz11-cembersel-dusey-enerji": (s) => {
    // enerji: ½v_alt² = ½v_üst² + g·2r ; Newton: alt T − mg = mv²/r, üst T + mg = mv²/r
    const k = s.kurgu || 1;
    if (k === 2) { const vt2 = G * s.r; return Math.sqrt(vt2 + 4 * G * s.r); }
    if (k === 3) { const mvt2r = s.Tu + s.m * G; return mvt2r + 4 * s.m * G + s.m * G; } // m·v_a²/r = m·v_ü²/r + 4mg
    if (k === 4) return Math.sqrt(s.va * s.va - 4 * G * s.r);
    if (k === 5) { const vt2 = G * s.r; return (2 * G * s.r + vt2 / 2) / G; }
    if (s.q) { const vb2 = s.v * s.v + 2 * G * 2 * s.r; return (s.m * vb2) / s.r + s.m * G; }
    const vt2 = s.v * s.v - 2 * G * 2 * s.r;
    return (s.m * vt2) / s.r - s.m * G;
  },
  "fiz11-cembersel-platform-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1, G10 = 10;
      if (k === 3) { // rotor: N = m·ω²·R; ω_min = √(g/(μR)); ω azalırken eşiği büyük olan önce kayar
        const wK = Math.sqrt(G10 / (s.muK * s.R)), wL = Math.sqrt(G10 / (s.muL * s.R));
        return [s.s1 ? s.mK > s.mL : s.mK < s.mL, !!s.s2, (wK > wL ? "K" : "L") === (s.s3 ? "K" : "L")];
      }
      if (k === 4) { // sayısal: ω = 2π n / 60 (π = 3), SI birimleri
        const w = (2 * 3 * s.n) / 60, vK = w * (s.rK / 100), aL = w * w * (s.rL / 100), fK = (s.mK / 1000) * w * w * (s.rK / 100), fL = (s.mL / 1000) * w * w * (s.rL / 100);
        const near = (a, b) => Math.abs(a - b) < 1e-9;
        return [near(s.s1 ? s.vK : s.vKw, vK), near(s.s2 ? s.aL : s.aLw, aL), Math.abs((s.s3 ? s.q : s.qw) - fK / fL) < 1e-9];
      }
      if (k === 5) { // ω → n·ω : v n kat, f n² kat, oran sabit (sayısal olarak hesaplanır)
        const f = (w, m, r) => m * w * w * r, v = (w, r) => w * r;
        const gv = v(s.n, s.rK) / v(1, s.rK), gf = f(s.n, s.mK, s.rK) / f(1, s.mK, s.rK), gq = (f(s.n, s.mK, s.rK) / f(s.n, s.mL, s.rL)) / (f(1, s.mK, s.rK) / f(1, s.mL, s.rL));
        const e = (a, b) => Math.abs(a - b) < 1e-9;
        return [e(s.s1 ? s.n : s.n * s.n, gv), e(s.s2 ? s.n * s.n : s.n, gf), e(s.s3 ? 1 : s.n, gq)];
      }
      const mu = (k === 2 ? [s.muK, s.muL] : [1, 1]); // kayma sınırı ω² = μg/r (platform: μ ortak)
      const w = 1, vK = w * s.rK, vL = w * s.rL, fK = s.mK * w * w * s.rK, fL = s.mL * w * w * s.rL; // ortak açısal hız
      const wK = Math.sqrt((mu[0] * G10) / s.rK), wL = Math.sqrt((mu[1] * G10) / s.rL);
      const first = wK < wL ? "K" : "L";
      return [s.s1 ? vK > vL : vK < vL, s.s2 ? fK > fL : fK < fL, first === (s.s3 ? "K" : "L")];
    },
  },
  "fiz11-cembersel-kasnak-siralama": {
    order: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) { // dişli çarklar: modül 1 mm → r = z; K 1 devir/s; T = 2π/ω
        const rim = (r, w) => r * w, wK = 2 * Math.PI, vKL = rim(s.zK, wK), wL = vKL / s.zL, vP = rim(s.zP, wL), wM = vP / s.zM;
        return { K: (2 * Math.PI) / wK, L: (2 * Math.PI) / wL, M: (2 * Math.PI) / wM };
      }
      if (k === 3) { // ω1 = 1; kayış v_P = v_L; M, P ile aynı milde
        const w1 = 1, vL = w1 * s.cL, w2 = vL / s.cP;
        return { K: w1 * s.cK, L: w1 * s.cL, M: w2 * s.cM };
      }
      if (k === 4) { // v = 1; a = ω²·r (ω = v/r_L ortak L ve M için)
        const v = 1, wK = v / s.cK, wL = v / s.cL;
        return { K: wK * wK * s.cK, L: wL * wL * s.cL, M: wL * wL * s.cM };
      }
      if (k === 5) { // ω = 1 (pedal, K); zincir v = ω·r_K; L ve tekerlek aynı ω
        const w = 1, wL = (w * s.cK) / s.cL;
        return { P: w * s.cl, K: w * s.cK, T: wL * s.cT };
      }
      // K'nin kenar sürati 1 m/s alınsın; frekans f = v / (2πr)
      const rK = s.cK / 100, rL = s.cL / 100, rP = s.cP / 100, rM = s.cM / 100;
      const fK = 1 / (2 * Math.PI * rK), fL = 1 / (2 * Math.PI * rL);
      const vP = 2 * Math.PI * rP * fL, fM = vP / (2 * Math.PI * rM);
      return { K: fK, L: fL, M: fM };
    },
  },
  // --- atış hareketleri, ek (fizik-atis-abc.js) ---
  "fiz11-atis-merdiven-basamak": (s) => {
    // basamak basamak ilerle: k. basamağın kenarına (x = k·w) varış anında bilye o basamağın yüzeyinin altındaysa k'ya düşmüştür
    const h = s.h / 100, w = s.w / 100;
    for (let k = 1; k < 100; k++) { const t = (k * w) / s.v0; if ((G * t * t) / 2 >= k * h) return k; }
    return NaN;
  },
  "fiz11-atis-havada-carpisma": (s) => {
    // sayısal benzetim: iki topu küçük adımlarla ilerlet, en yakın oldukları anda aradaki uzaklık ~0 olmalı
    const dt = 1e-4;
    let best = Infinity, yBest = NaN;
    for (let t = 0; t < 10; t += dt) {
      const xK = s.vK * t, yK = s.H - (G * t * t) / 2, xL = s.d, yL = s.vL * t - (G * t * t) / 2;
      const dist = Math.hypot(xK - xL, yK - yL);
      if (dist < best) { best = dist; yBest = yK; }
      if (yK < 0) break;
    }
    return best < 0.01 ? Math.round(yBest * 100) / 100 : NaN;
  },
  "fiz11-atis-kamyonet-bagil-yargi": {
    statements: (s) => {
      const T = (2 * s.u) / G, acc = s.q === 0 ? 0 : s.q === 1 ? s.a : -s.a;
      const ballX = s.V * T, truckX = s.V * T + (acc * T * T) / 2;
      const apex = Math.hypot(s.V, s.u - G * (s.u / G)), v0 = Math.hypot(s.V, s.u);
      return [Math.abs((s.s1 ? s.V : 0) - apex) < 1e-9, Math.abs(ballX - truckX) < 1e-9, Math.abs((s.s3 ? s.vg : s.u) - v0) < 1e-9];
    },
  },
  "fiz11-atis-fiskiye-menzil-siralama": {
    order: (s) => {
      const sn = (a) => SIN[a] ?? Math.sin((a * Math.PI) / 180), cs = (a) => COS[a] ?? Math.cos((a * Math.PI) / 180);
      const R = (v, a) => (2 * v * v * sn(a) * cs(a)) / G;
      return { K: R(s.vK, s.aK), L: R(s.vL, s.aL), M: R(s.vM, s.aM) };
    },
  },
  "yazili-atis-balkon-grafik": { parts: {
    0: (s) => G * s.t1,
    1: (s) => s.h0 + (G * s.t1) ** 2 / (2 * G),
    2: (s) => Math.abs(G * s.t1 - G * s.tq),
    4: (s) => Math.sqrt(2 * G * (s.h0 + (G * s.t1) ** 2 / (2 * G))),
  } },
  // --- yazılı (açık uçlu) sorular: madde numarası (0'dan) → cevap ---
  "yazili-hareket-yetisme": (() => {
    // arkadaki (vA) öndekine (vB) yetişir: kapatılacak aralık g0 kurguya göre; τ ikiye bölmeyle (g0 + vB·τ − vA·τ = 0)
    const g0 = (s) => ({ 2: s.vB * s.t0, 3: s.LA + s.LB, 4: 400 }[s.kurgu] ?? s.d);
    const tau = (s) => { let lo = 0, hi = 1e5; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g0(s) + s.vB * m - s.vA * m > 0) lo = m; else hi = m; } return (lo + hi) / 2; };
    return { parts: {
      0: (s) => (s.kurgu === 2 ? g0(s) : tau(s)),
      1: (s) => (s.kurgu === 2 ? tau(s) : s.vA * tau(s)),
      2: (s) => (s.kurgu === 2 ? s.vA * tau(s) : s.kurgu === 4 ? s.vB * tau(s) / 400 : s.vB * tau(s)),
    } };
  })(),
  "yazili-yatay-atis-masa": (() => {
    // yörünge sayısal ilerletilir (x += vx·dt, y düşer), yere değince durulur; kurgu 3'te çıkış hızı menzilden, kurgu 4'te iniş hızının büyüklüğü
    const fly = (h, vx) => {
      const dt = 1e-4; let t = 0, x = 0, y = 0, vy = 0;
      for (;;) {
        let st = dt;
        if (y + (vy + G * dt / 2) * dt >= h) st = (-vy + Math.sqrt(vy * vy + 2 * G * (h - y))) / G; // son adım tam yere kadar
        y += (vy + G * st / 2) * st; vy += G * st; x += vx * st; t += st;
        if (st < dt) return { t, x, vy };
      }
    };
    return { parts: {
      0: (s) => fly(s.h, s.v0).t,
      1: (s) => (s.kurgu === 3 ? s.x / fly(s.h, 1).t : fly(s.h, s.v0).x),
      2: (s) => { const r = fly(s.h, s.v0); return s.kurgu === 4 ? Math.hypot(s.v0, r.vy) : r.vy; },
    } };
  })(),
  "yazili-newton-kizak": { parts: { 0: (s) => s.F / s.m, 1: (s) => (s.F / s.m) * s.t } },
  "yazili-dalga-ip": { parts: { 0: (s) => s.L / s.tt, 1: (s) => s.L / s.tt / s.f } },
  "maarif-kuvvet-asansor": { parts: { 0: (s) => s.m * (G + s.d * s.a) } },
  "maarif-basinc-kriko": {
    parts: {
      0: (s) => {
        const k = s.kurgu || 1;
        if (k === 2) return (s.F1 / (s.A1 * 1e-4)) * (s.A2 * 1e-4);                         // P · A2
        if (k === 3) return (s.d1 * s.A1) / s.A2;                                          // hacim korunumu
        if (k === 4) return ((4 * s.Fp) / (s.A1 * 1e-4)) * (s.A2 * 1e-4);                  // kaldıraç + Pascal
        if (k === 5) return s.G / (s.A2 * 1e-4) / 1000;                                    // kPa
        return (s.G * s.A1) / s.A2;
      },
    },
  },
  "maarif-enerji-kaykay": { parts: { 0: (s) => {
    // k1 alt nokta sürati, k2 başlangıç yüksekliği (v'den), k3 alt noktadaki Ek, k4 sürtünmeli sürat, k5 alt noktada tepki kuvveti
    const k = s.kurgu || 1, v = Math.sqrt(2 * G * s.h);
    if (k === 2) return (s.v * s.v) / (2 * G);
    if (k === 3) return 0.5 * s.m * v * v;
    if (k === 4) return Math.sqrt(2 * G * s.h * (1 - s.q / 100));
    if (k === 5) return s.m * (G + (v * v) / s.R);
    return v;
  } } },
  "yazili-cembersel-rotor": {
    parts: {
      0: (s) => { const k = s.kurgu || 1; if (k === 3) return G / (s.w * s.w * s.r); if (k === 4) return Math.sqrt((G * s.r) / s.mu); if (k === 5) return Math.sqrt(s.g / (s.mu * s.r)); return Math.sqrt(G / (s.mu * s.r)); },
      1: (s) => { const k = s.kurgu || 1; if (k === 2) { const w = (2 * 3 * s.n) / 60; return s.m * w * w * s.r; } if (k === 4) return (s.m * s.v * s.v) / s.r; return s.m * s.w * s.w * s.r; },
      2: (s) => ((s.kurgu || 1) === 5 ? s.m * s.g : s.m * G),
    },
  },
  "yazili-cembersel-donme-dolap": { parts: {
    0: (s) => { const k = s.kurgu || 1; if (k === 2 || k === 3) return (2 * 3 * s.r) / (60 / s.n); if (k === 4) return ((2 * 3 * s.n) / 60) * (s.r / 100); if (k === 5) return s.kmh / 3.6; return (2 * 3 * s.r) / s.T; },
    1: (s) => { const k = s.kurgu || 1; if (k === 2 || k === 3) { const w = (2 * 3 * s.n) / 60; return w * w * s.r; } if (k === 4) { const w = (2 * 3 * s.n) / 60; return (w * w * (s.r / 100)) / G; } if (k === 5) { const v = s.kmh / 3.6; return v * v / s.r / G; } return ((2 * 3 * s.r) / s.T) ** 2 / s.r; },
  } },
  // --- çeşitlendirme 2 (fizik-isi-gel2.js, fizik-optik-gel2.js, fizik-dalga-gel2.js, fizik-cembersel-gel2.js):
  //     ısı dengesi ikiye bölmeyle, ışın yolu vektörel yansımayla, mercek/ayna denklemi sayısal, deprem uzaklığı ikiye bölmeyle ---
  "fiz9-isi-buhar-yogusma-denge": (s) => {
    const k = s.kurgu || 1;
    const net = (T) => s.mb * 540 + s.mb * 1 * (100 - T) - s.M * 1 * (T - s.T0);   // verilen − alınan
    if (k === 3 || k === 5) {   // Td verilmiş; ters problem: bilinmeyen kütleyi ikiye bölmeyle bul (net = 0)
      const Td = (s.mb * 640 + s.M * s.T0) / (s.M + s.mb);
      const unk = (x) => (k === 3 ? x * 540 + x * (100 - Td) - s.M * (Td - s.T0) : s.mb * 540 + s.mb * (100 - Td) - x * (Td - s.T0));
      let lo = 0, hi = 5000; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; ((k === 3 ? unk(m) < 0 : unk(m) > 0) ? (lo = m) : (hi = m)); } return (lo + hi) / 2;
    }
    let lo = s.T0, hi = 100;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (net(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  },
  "fiz9-isi-denge-grafik-ozisi-orani": (s) => ((s.kurgu || 1) === 5 ? (s.mK * 1 * (s.TK - s.Td)) / (s.mL * (s.Td - s.TL)) : (s.mL * (s.Td - s.TL)) / (s.mK * (s.TK - s.Td))),  // k5: K su, c_L sorulur
  "fiz9-isi-temas-akis-denge-yargi": {
    statements: (s) => {
      const Te = (s.mK * s.TK + s.mL * s.TL) / (s.mK + s.mL), shown = s.s2 ? s.Te : (s.TK + s.TL) / 2;
      const dK = Math.abs(Te - s.TK), dL = Math.abs(Te - s.TL), moreIsSmall = (dK > dL) === (s.mK < s.mL);
      return [s.s1 ? s.TK > s.TL : s.TL > s.TK, Math.abs(shown - Te) < 1e-9, s.s3 ? moreIsSmall : !moreIsSmall];
    },
  },
  "fiz9-isi-metal-bardak-denge-siralama": {
    order: (s) => {
      const Tf = (m, c) => { let lo = s.Ts, hi = 100; for (let i = 0; i < 200; i++) { const T = (lo + hi) / 2; if (m * c * (100 - T) > s.ms * (T - s.Ts)) lo = T; else hi = T; } return Math.round(((lo + hi) / 2) * 1e8) / 1e8; };
      return { K: Tf(s.mK, s.cK), L: Tf(s.mL, s.cL), M: Tf(s.mM, s.cM) };
    },
  },
  "yazili-isi-dondurucu-buz-kalibi": { parts: {
    0: (s) => (s.m * 4200 * s.T0) / 1000,
    1: (s) => (s.m * 3.36e5) / 1000,
    2: (s) => (s.m * 2100 * s.Tb) / 1000,
    3: (s) => (s.m * (4200 * s.T0 + 3.36e5 + 2100 * s.Tb)) / s.P / 60,
  } },
  "fiz11-optik-tank-lamba-disk": (s) => {
    // ışın izleme: kaynaktan yüzeye giden ışının kırılan sinüsü n·sinθ; 1'e ulaştığı θ (sınır) ikiye bölmeyle bulunur
    const k = s.kurgu || 1, n = s.k === 2 ? Math.SQRT2 : s.k ? 5 / 3 : 1.25;
    const edge = (nn) => { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; nn * Math.sin(m) < 1 ? (lo = m) : (hi = m); } return lo; };
    const bis = (ok, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; ok(m) ? (lo = m) : (hi = m); } return lo; };
    if (k === 2) { // fiber: çekirdekte eksenle α yapan ışın, yan yüzeye 90°−α ile gelir; tam yansıma n1·cos α ≥ n2; uçta sinθ = n1·sin α
      const th = bis((t) => { const al = Math.asin(Math.sin(t) / s.n1); return s.n1 * Math.cos(al) >= s.n2; }, 0, Math.PI / 2);
      return Math.sin(th);
    }
    if (k === 3) return bis((nl) => s.ng * Math.sin(Math.PI / 4) >= nl, 0.5, 5); // hipotenüste tam yansımanın sürdüğü en büyük sıvı indisi
    if (k === 4) { const tc = s.dr / s.dh; return bis((nn) => Math.tan(edge(nn)) > tc, 1, 20) ; } // tan(c) = Δr/Δh olan n (tan(edge) n'de azalır)
    if (k === 5) return bis((ng) => Math.asin(s.nm / ng) > (s.c === 37 ? Math.asin(0.6) : s.c === 53 ? Math.asin(0.8) : s.c * Math.PI / 180), 1.0001, 20) ; // sin c = nm/ng; ng büyüdükçe c küçülür
    return 2 * (s.H - s.s) * Math.tan(Math.asin(1 / n));
  },

  "fiz11-optik-iki-ayna-isin-yolu": (s) => {
    // vektörlerle yansıma: d' = 2(d·u)u − d (u: ayna doğrultusu); M1 x ekseni, M2 α açısında
    const k = s.kurgu || 1, r = Math.PI / 180;
    const refl = (d, ang) => { const u = [Math.cos(ang), Math.sin(ang)], du = d[0] * u[0] + d[1] * u[1]; return [2 * du * u[0] - d[0], 2 * du * u[1] - d[1]]; };
    const acute = (d, ang) => { const c = Math.abs(d[0] * Math.cos(ang) + d[1] * Math.sin(ang)) / Math.hypot(d[0], d[1]); return Math.acos(Math.min(1, c)) / r; };
    const twice = (al, th) => refl(refl([-Math.cos(th * r), -Math.sin(th * r)], 0), al * r);           // M1'de, sonra M2'de yansıma
    const bis = (fn, lo, hi) => { for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; (fn(lo) * fn(m) <= 0) ? (hi = m) : (lo = m); } return (lo + hi) / 2; };
    if (k === 2) { let n = 0; for (let x = s.s; x < s.L - 1e-9; x += s.s) n++; return n; }                // zikzak: her s cm'de bir yansıma, x < L
    if (k === 3) {                                                                                      // dik köşe yansıtıcı: gerçek vektör yansıması
      const P1 = [s.a, 0], P2 = [0, s.b], len = Math.hypot(P2[0] - P1[0], P2[1] - P1[1]);
      const d1 = [(P2[0] - P1[0]) / len, (P2[1] - P1[1]) / len];                                           // P1'den P2'ye (M1'den yansımış ışın)
      const din = [d1[0], -d1[1]];                                                                         // M1 yansıması y→−y: gelen ışının yönü
      const d2 = [-d1[0], d1[1]];                                                                          // M2 yansıması x→−x: çıkan ışının yönü
      if (Math.abs(d2[0] + din[0]) > 1e-9 || Math.abs(d2[1] + din[1]) > 1e-9) throw new Error("geri dönüş yok");
      return Math.abs((P2[0] - P1[0]) * din[1] - (P2[1] - P1[1]) * din[0]);                                // gelen doğru P1'den, çıkan doğru P2'den; paralel doğrular arası uzaklık
    }
    if (k === 4) {                                                                                      // V ayna: M1'e paralel girişin ışın izleme benzetimi
      let pp = [1000, 10], d = [-1, 0], n = 0; const mir = [0, s.al * r];
      for (let it = 0; it < 200; it++) {
        let best = null;
        for (const ma of mir) { const u = [Math.cos(ma), Math.sin(ma)], nn = [-u[1], u[0]], dn = d[0] * nn[0] + d[1] * nn[1]; if (Math.abs(dn) < 1e-12) continue; const tt = -(pp[0] * nn[0] + pp[1] * nn[1]) / dn; if (tt < 1e-9) continue; const q = [pp[0] + tt * d[0], pp[1] + tt * d[1]]; if (q[0] * u[0] + q[1] * u[1] < 0) continue; if (!best || tt < best.t) best = { t: tt, q, u }; }
        if (!best) return n;
        const du = d[0] * best.u[0] + d[1] * best.u[1]; d = [2 * du * best.u[0] - d[0], 2 * du * best.u[1] - d[1]]; pp = best.q; n++;
      }
      return -1;
    }
    if (k === 5) {                                                                                      // periskop: görüntü yöntemi (nesnenin iki ayna görüntüsü)
      const refl = (pt, c, nrm) => { const dd = (pt[0] - c[0]) * nrm[0] + (pt[1] - c[1]) * nrm[1]; return [pt[0] - 2 * dd * nrm[0], pt[1] - 2 * dd * nrm[1]]; };
      const Obj = [0, 0], M1c = [s.a, 0], M2c = [s.a, -s.H], n1 = [Math.SQRT1_2, Math.SQRT1_2], n2 = [Math.SQRT1_2, Math.SQRT1_2];  // 45° aynalar (ayna doğrultusu (1,−1))
      const I1 = refl(Obj, M1c, n1), I2 = refl(I1, M2c, n2), eye = [s.a + s.e, -s.H];
      return Math.hypot(eye[0] - I2[0], eye[1] - I2[1]);
    }
    return acute(twice(s.al, s.th), s.al * r);
  },
  "fiz11-optik-mercek-goruntu-yargi": {
    statements: (s) => {
      // işaretli ince mercek / ayna denklemi 1/d' = 1/f − 1/d (ıraksakta f < 0); büyütme −d'/d
      const k = s.kurgu || 1, img = (f, u) => 1 / (1 / f - 1 / u), mag = (f, u) => Math.abs(img(f, u) / u);
      if (k === 2) { const v = img(s.f, s.u); return [s.s1 ? v > 0 : v < 0, s.s2 ? mag(s.f, s.u) > 1 : mag(s.f, s.u) < 1, s.s3 ? mag(s.f, s.u - 0.01) > mag(s.f, s.u) : mag(s.f, s.u - 0.01) < mag(s.f, s.u)]; }
      if (k === 3) { const v = img(-s.f, s.u), virt = v < 0, small = mag(-s.f, s.u) < 1; return [s.s1 ? virt : !virt, s.s2 ? small : !small, Math.abs((s.s3 ? s.v : s.w) - Math.abs(v)) < 1e-6]; }
      if (k === 4) {
        const v = img(s.f, s.u), inverted = v > 0, uAfter = img(s.f, v + 0.01);             // perde uzaklaşınca yeni cisim uzaklığı
        return [s.s1 ? inverted : !inverted, Math.abs((s.s2 ? s.m : 1 / s.m) - mag(s.f, s.u)) < 1e-6, s.s3 ? uAfter < s.u : uAfter > s.u];
      }
      if (k === 5) { const fG = img(-s.d, 1e12); return [s.s1 === 1, s.s2 === 1, Math.abs((s.s3 ? s.d * 100 : s.d * 50) - Math.abs(fG) * 100) < 1e-6]; } // f: sonsuzdaki cismi uzak noktaya taşır
      const v = img(s.f, s.u);
      return [s.s1 ? v > 0 : v < 0, s.s2 ? mag(s.f, s.u) > 1 : mag(s.f, s.u) < 1, !s.s3];
    },
  },
  "fiz11-optik-aydinlanma-masa-siralama": {
    order: (s) => {
      // kurguya göre: geometriden uzaklık ve açı (gerçek trigonometri), fotometrede eşitlik ikiye bölmeyle
      const k = s.kurgu || 1, r = Math.PI / 180, R8 = (x) => Math.round(x * 1e8) / 1e8;
      if (k === 2) { const E = (I, h, x) => { const d = Math.hypot(h, x); return R8((I * (h / d)) / (d * d)); }; return { K: E(s.IK, s.hK, s.xK), L: E(s.IL, s.hL, s.xL), M: E(s.IM, s.hM, s.xM) }; }
      if (k === 3) return { K: s.IK / s.hK ** 2, L: s.IL / s.hL ** 2, M: s.IM / s.hM ** 2 };
      if (k === 4) { const P = (A, a) => A * Math.cos(a * r); return { K: P(s.AK, s.aK), L: P(s.AL, s.aL), M: P(s.AM, s.aM) }; }
      if (k === 5) { const I = (d, rr) => { let lo = 0, hi = 1e3; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; m / (d * d) < 1 / (rr * rr) ? (lo = m) : (hi = m); } return lo; }; return { K: I(s.dK, s.rK), L: I(s.dL, s.rL), M: I(s.dM, s.rM) }; }
      const C = { 0: 1, 37: 0.8, 53: 0.6, 60: 0.5 };
      const E = (I, d, a) => Math.round(((I * C[a]) / (d * d)) * 1e8) / 1e8;
      return { K: E(s.IK, s.dK, s.aK), L: E(s.IL, s.dL, s.aL), M: E(s.IM, s.dM, s.aM) };
    },
  },
  "yazili-optik-makyaj-aynasi": { parts: {
    // işaretli ayna denklemi 1/v = 1/f − 1/u (çukur f > 0, tümsek f < 0); kurguya göre istenen büyüklük
    0: (s) => {
      const k = s.kurgu || 1, img = (f, u) => 1 / (1 / f - 1 / u);
      if (k === 2) return Math.abs(img(-s.f, s.u));
      if (k === 3) return img(s.R / 2, 1e12);                            // sonsuzdaki Güneş'in görüntüsü odakta
      if (k === 4) return img(s.f, s.u);
      if (k === 5) return img(s.f, s.u);
      return Math.abs(img(s.f, s.u));
    },
    1: (s) => {
      const k = s.kurgu || 1, img = (f, u) => 1 / (1 / f - 1 / u);
      if (k === 2) return Math.abs(img(-s.f, s.u)) / s.u;
      if (k === 3) return 0.01 * img(s.R / 2, 1e12);                     // açısal çap × görüntü uzaklığı
      if (k === 4) return Math.abs(img(-s.f, s.u));
      if (k === 5) return img(s.f, s.u) / s.u;
      return Math.abs(img(s.f, s.u)) / s.u;
    },
    3: (s) => {
      const k = s.kurgu || 1, img = (f, u) => 1 / (1 / f - 1 / u);
      const bis = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; (fn(lo) * fn(m) <= 0) ? (hi = m) : (lo = m); } return (lo + hi) / 2; };
      if (k === 2) return bis((u) => Math.abs(img(-s.f, u)) / u - 1 / s.N, 1e-6, 1e4);
      if (k === 3) return img(s.R / 2, s.u);
      if (k === 4) return img(s.f, s.u) / s.u;
      if (k === 5) return bis((u) => img(s.f, u) / u - 1, s.f + 1e-6, 1e4);
      return bis((u) => Math.abs(img(s.f, u)) / u - s.M2, 1e-9, s.f - 1e-9);
    },
  } },
  "fiz10-dalga-deprem-ps-uzaklik": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return (331 + 0.6 * s.T) * s.dt;                                    // ses sürati sıcaklıktan, yol = υ Δt (m)
    if (k === 3) return s.D / (Math.sqrt(10 * s.h) * 3.6);                                      // υ = √(g h) m/s → km/h, t saat
    if (k === 4) return (s.vs * s.t1) / 2 + (s.vs * s.t2) / 2;                       // iki yankı: iki yamaca uzaklıkların toplamı
    if (k === 5) return (3e8 * s.t * 1e-6) / 2 / 1000;                               // radar: c t / 2, km
    let lo = 0, hi = 1e5;
    for (let i = 0; i < 200; i++) { const d = (lo + hi) / 2; if (d / s.vS - d / s.vP < s.dt) lo = d; else hi = d; }
    return (lo + hi) / 2;
  },
  "fiz10-dalga-yt-grafik-surat": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return s.L / s.Tp;                          // ardışık iki tepe = λ, grafikten T → m/s
    if (k === 3) return s.vs * (s.Tp / 1000) * 100;          // λ = υ T (ms → s), cm
    if (k === 4) return s.vs * s.Tp;                         // λ = υ T, km
    if (k === 5) return s.vs * (s.Tp * 1e-6) * 1000;         // λ = υ T (μs → s), mm
    return (2 * s.h) / s.Tp;
  },
  "fiz10-dalga-rezonans-bina-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1;
      let fK, fL, fM, fd;
      if (k === 2) { fK = s.fK; fL = s.fL; fM = s.fM; fd = s.fd; }                                          // doğrudan frekanslar
      else if (k === 3) { const f = (l) => 1 / (2 * 3 * Math.sqrt(l / 10)); fK = f(s.LK); fL = f(s.LL); fM = f(s.LM); fd = 1 / s.Td; }   // T = 2π√(ℓ/g), π = 3
      else if (k === 4) { const f = (l) => 340 / (4 * (l / 100)); fK = f(s.LK); fL = f(s.LL); fM = f(s.LM); fd = s.fd; }              // f = υ/4L
      else if (k === 5) { const f = (m) => 1 / (2 * 3 * Math.sqrt(m / 9)); fK = f(s.mK); fL = f(s.mL); fM = f(s.mM); fd = 1 / s.Td; }   // T = 2π√(m/k)
      else { const f = (N) => 1 / (0.1 * N); fK = f(s.NK); fL = f(s.NL); fM = f(s.NM); fd = s.fd; }
      const closest = Math.abs(fL - fd) < Math.abs(fM - fd) ? 2 : 3;
      return [s.s1 ? fK > fd : fK < fd, s.s2 ? closest === 2 : closest === 3, !!s.s3];
    },
  },
  "fiz10-dalga-ip-dalgaboyu-siralama": {
    order: (s) => {
      const k = s.kurgu || 1, r8 = (x) => Math.round(x * 1e8) / 1e8;
      if (k === 2) return { K: r8(s.vK / s.fK), L: r8(s.vL / s.fL), M: r8(s.vM / s.fM) };                       // λ = v/f (ses)
      if (k === 3) return { K: r8(3e8 / (s.fK * 1e6)), L: r8(3e8 / (s.fL * 1e6)), M: r8(3e8 / (s.fM * 1e6)) };   // λ = c/f, MHz → Hz
      if (k === 4) { const w = (h, fr) => r8(Math.sqrt(10 * h) / fr); return { K: w(s.hK, s.fK), L: w(s.hL, s.fL), M: w(s.hM, s.fM) }; } // v = √(g h)
      if (k === 5) return { K: s.LK * 2, L: s.LL * 2, M: s.LM * 2 };                                              // temel mod λ = 2L
      const lam = (F, mu, fr) => Math.round((Math.sqrt(F / (mu / 1000)) / fr) * 1e8) / 1e8;
      return { K: lam(s.FK, s.mK, s.fK), L: lam(s.FL, s.mL, s.fL), M: lam(s.FM, s.mM, s.fM) };
    },
  },
  "yazili-dalga-sonar-derinlik": { parts: (() => {
    // kurgu: [v ortam A m/s, f çarpanı Hz, t çarpanı s, d çarpanı (m→birim), λ çarpanı (m→birim)]
    const K = { 1: [1500, 1e3, 1, 1, 100], 2: [1540, 1e6, 1e-6, 100, 1000], 3: [340, 1e3, 1e-3, 100, 100], 4: [5000, 1e6, 1e-6, 100, 1000], 5: [3200, 1e3, 1e-3, 1, 100] };
    const g = (s) => K[s.kurgu || 1];
    return {
      0: (s) => { const [v, , tf, df] = g(s); return (v * s.t * tf / 2) * df; },
      1: (s) => { const [v, ff, , , lf] = g(s); return (v / (s.fk * ff)) * lf; },
      2: (s) => 1e6 / (s.fk * g(s)[1]),
    };
  })() },
  "fiz11-cembersel-iki-cisim-ic-ip": (s) => {
    const k = s.kurgu || 1, w = k === 4 ? 1 : k === 3 ? Math.sqrt(s.F / (s.m1 * s.r1 + s.m2 * s.r2)) : k === 5 ? s.w : (2 * 3) / s.Tp;
    // ardışık Newton: dış ip → iç ip (her cisim için merkezcil kuvvet = net iç yönlü kuvvet)
    const Fkl = (m2, r2) => m2 * w * w * r2, Fok = (m1, r1, m2, r2) => Fkl(m2, r2) + m1 * w * w * r1;
    if (k === 2) return Fkl(s.m2, s.r2);
    if (k === 3) return (2 * 3) / w;
    if (k === 4) return Fok(s.m1, s.r1, s.m2, s.r2) / Fkl(s.m2, s.r2);
    if (k === 5) return (s.F - Fkl(s.m2, s.r2)) / (w * w * s.r1);
    return Fok(s.m1, s.r1, s.m2, s.r2);
  },
  "fiz11-cembersel-masa-delik-asili-cisim": (s) => {
    const k = s.kurgu || 1, T = (M) => M * G; // asılı cismin dengesinden ip gerilmesi
    if (k === 2) return (s.m * s.v * s.v) / s.r / G;
    if (k === 3) { const w = Math.sqrt(T(s.M) / (s.m * s.r)); return (2 * 3) / w; }
    if (k === 4) return (s.m * s.v * s.v) / T(s.M);
    if (k === 5) return (T(s.M) * s.r) / (s.v * s.v);
    return Math.sqrt((s.M * G * s.r) / s.m);
  },
  "fiz11-cembersel-dunya-enlem-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1, rad = (d) => (d * Math.PI) / 180, near = (a, b, tol) => Math.abs(a - b) <= tol;
      if (k === 2) { // Mars: R = 3600 km, T = 24 sa → v_K = 2πR/T (π = 3)
        const vK = (2 * 3 * 3600) / 24, vL = vK * Math.cos(rad(s.phi));
        return [!!s.s1, near(s.s2 ? s.vc : s.vs, vL, 0.01 * vK), (s.s3 ? Math.cos(rad(s.phi)) < 1 : Math.cos(rad(s.phi)) > 1)];
      }
      if (k === 3) { // iki enlem: r = R cosφ
        const rK = 6400 * Math.cos(rad(s.pK)), rL = 6400 * Math.cos(rad(s.pL)), rKw = 6400 * Math.sin(rad(s.pK));
        const ratioTrue = rL / rK, claimed = s.s3 ? Math.cos(rad(s.pL)) / Math.cos(rad(s.pK)) : Math.sin(rad(s.pL)) / Math.sin(rad(s.pK));
        return [s.s1 ? rL < rK : rL > rK, near(s.s2 ? s.dK : s.dKw, rK, 0.01 * rK), near(claimed, ratioTrue, 0.01)];
      }
      if (k === 4) { // kişiler: F = m ω² r; periyot 24 sa; v = ω r
        const w = 1, FK = s.mK * w * w * 1, FL = s.mL * w * w * Math.cos(rad(s.phi));
        return [s.s1 ? FK > FL : FK < FL, !!s.s2, !!s.s3];
      }
      if (k === 5) { // Kuzey Kutbu: r = 0
        return [!!s.s1, !!s.s2, !!s.s3];
      }
      // aynı ω (ve aynı periyot): r = R·cosφ → v_L / v_K = cosφ, a_L / a_K = cosφ; v_K = 2πR/T = 1600 km/sa
      const ratio = Math.cos(rad(s.phi)), vK = (2 * 3 * 6400) / 24, aL_lt_aK = ratio < 1;
      const ok2 = s.q === 2 ? Math.abs((s.s2 ? s.vc : s.vs) - vK * ratio) < 0.01 * vK : Math.abs((s.s2 ? s.cphi : s.sphi) - ratio) < 0.01;
      const ok3 = s.p3 ? (s.s3 ? !aL_lt_aK : aL_lt_aK) : !s.s3;
      return [!!s.s1, ok2, ok3];
    },
  },
  "fiz11-cembersel-yaricap-periyot-degisim": {
    changes: (s) => {
      const P = Math.PI, k = s.kurgu || 1;
      if (k === 2) { // aynı periyot; r değişir
        const w = (2 * P) / s.Tp;
        return [[w, w], [w * s.r1, w * s.r2], [w * w * s.r1, w * w * s.r2]];
      }
      if (k === 3) { // sabit yarıçap; sürat ve kütle değişir
        return [[s.v1 / s.r, s.v2 / s.r], [(s.v1 * s.v1) / s.r, (s.v2 * s.v2) / s.r], [(s.m1 * s.v1 * s.v1) / s.r, (s.m2 * s.v2 * s.v2) / s.r]];
      }
      if (k === 4) { // dev/dk → f = n/60 Hz
        const f = (n) => n / 60;
        return [[1 / f(s.n1), 1 / f(s.n2)], [2 * P * f(s.n1) * s.r1, 2 * P * f(s.n2) * s.r2], [4 * P * P * f(s.n1) ** 2 * s.r1, 4 * P * P * f(s.n2) ** 2 * s.r2]];
      }
      if (k === 5) { // taş: f = 1/T, v = 2πr/T, T_ip = m·4π²r/T²
        const F = (m, r, T) => (m * 4 * P * P * r) / (T * T);
        return [[1 / s.T1, 1 / s.T2], [(2 * P * s.r1) / s.T1, (2 * P * s.r2) / s.T2], [F(s.m1, s.r1, s.T1), F(s.m2, s.r2, s.T2)]];
      }
      return [[(2 * P) / s.T1, (2 * P) / s.T2], [(2 * P * s.r1) / s.T1, (2 * P * s.r2) / s.T2], [(4 * P * P * s.r1) / (s.T1 * s.T1), (4 * P * P * s.r2) / (s.T2 * s.T2)]];
    },
  },
  "yazili-cembersel-uzay-istasyonu": { parts: {
    0: (s) => ((s.kurgu || 1) === 2 ? (2 * 3) / s.Tp : Math.sqrt(((s.kurgu === 4 ? 10 * s.f : s.a)) / s.r)),
    1: (s) => { const k = s.kurgu || 1; if (k === 2) { const w = (2 * 3) / s.Tp; return w * w * s.r; } const w = Math.sqrt((k === 4 ? 10 * s.f : s.a) / s.r); if (k === 5) return w * w * s.r * s.kk; return (2 * 3) / w; },
    2: (s) => { const k = s.kurgu || 1, w = k === 2 ? (2 * 3) / s.Tp : Math.sqrt((k === 4 ? 10 * s.f : s.a) / s.r); return k === 5 ? w * s.r * s.kk : w * s.r; },
    3: (s) => { const k = s.kurgu || 1; if (k === 2) { const w = (2 * 3) / s.Tp; return s.m * w * w * s.r; } if (k === 3) return s.mc * s.a; if (k === 4) return s.m * 10 * s.f; if (k === 5) { const w = Math.sqrt(s.a / s.r); return s.m * w * w * s.r * s.kk; } return s.m * s.a; },
  } },
  "yazili-guc-merdiven": { parts: { 0: (s) => s.m * G * s.h, 1: (s) => (s.m * G * s.h) / s.t2 } },
  "yazili-limit-hiz-deney": { parts: { 0: (s) => s.v1 * Math.sqrt(9) } },
  "yazili-hareket-ivme-tablo": (() => {
    // tablo/grafik değerleri kurguya göre yeniden üretilir; ivme = sonlu fark, yol = yamuk alanı, durma/tepe = doğrusal sıfır
    const tab = (s) => ({ 2: [[0, s.v0], [1, s.v0 - s.a], [2, s.v0 - 2 * s.a], [3, s.v0 - 3 * s.a]], 3: [[0, s.v0], [6, s.v0 + 6 * s.a]],
      4: [[0, 0], [1, 3 * s.u], [2, 5 * s.u], [3, 6 * s.u]], 5: [[0, s.v0], [1, s.v0 - s.g], [2, s.v0 - 2 * s.g], [3, s.v0 - 3 * s.g]] }[s.kurgu]
      || [0, 2, 4, 6].map((t) => [t, s.v0 + t * s.a]));
    const slope = (P, i = 0, j = P.length - 1) => (P[j][1] - P[i][1]) / (P[j][0] - P[i][0]);
    const zero = (P) => P[0][0] - P[0][1] / slope(P);
    return { parts: {
      0: (s) => ([2, 5].includes(s.kurgu) ? Math.abs(slope(tab(s))) : slope(tab(s))),
      2: (s) => { const P = tab(s), k = s.kurgu;
        if (k === 2 || k === 5) return zero(P);
        if (k === 3) return (P[0][1] + P[1][1]) / 2 * (P[1][0] - P[0][0]);
        if (k === 4) return slope(P, 2, 3);
        return P[0][1] + slope(P) * 10; },
    } };
  })(),
  "yazili-hareket-grafik-model": { parts: { 0: (s) => s.v1 / s.t1, 1: (s) => 0.5 * s.v1 * s.t1, 2: (s) => 0.5 * s.v1 * s.t1 + s.v1 * (s.t2 - s.t1) } },
  "yazili-serbest-dusme-kanit": (() => {
    // ölçüm verisi kurguya göre yeniden üretilir; g veriden (2h/t², ikinci fark, Δυ/Δt), son değer kinematikten
    const g0 = (s) => (s.kurgu === 3 ? s.g : G);
    return { parts: {
      0: (s) => { const k = s.kurgu || 1;
        if (k === 2) { const x = [0, 1, 2, 3, 4].map((i) => 0.5 * G * (i * s.dt) ** 2); return (x[2] - 2 * x[1] + x[0]) / s.dt ** 2; }
        if (k === 3) return 2 * (0.5 * s.g * 16) / 16;
        if (k === 4) return (G * s.t4 - G * s.t1) / (s.t4 - s.t1);
        if (k === 5) return 2 * s.h / s.t ** 2;
        return (2 * (5 * s.t1 * s.t1)) / (s.t1 * s.t1); },
      1: (s) => { const k = s.kurgu || 1;
        if (k === 2) return G * 4 * s.dt;
        if (k === 3) return g0(s) * 4;
        if (k === 4) return 0.5 * G * s.t4 ** 2;
        if (k === 5) return Math.sqrt(2 * G * s.h);
        return G * s.t4; },
    } };
  })(),
  "yazili-periyodik-sarkac": { parts: { 0: (s) => (s.n * s.T0) / s.n, 1: (s) => 1 / s.T0 } },
  "maarif-hareket-bisiklet": { parts: { 0: (s) => {
    // ortalama sürat = Σ(bölüm yolu) / Σ(bölüm süresi); bölümler kurguya göre
    const seg = { 2: [[s.v1, 100], [s.v2, 100], [s.v3, 100]], 3: [[s.vA, s.tA / 60], [s.vB, s.tB / 60], [s.vC, s.tC / 60]],
      4: [[s.v1, s.d / s.v1], [0, s.tw], [s.v2, s.d / s.v2]], 5: [[50 / s.t1, s.t1], [50 / s.t2, s.t2], [50 / s.t3, s.t3]] }[s.kurgu] || [[s.v1, 60], [s.v2, 60], [s.v3, 60]];
    return seg.reduce((a, [v, t]) => a + v * t, 0) / seg.reduce((a, [, t]) => a + t, 0);
  } } },
  "maarif-bilim-sarkac": { parts: { 0: (s) => {
    // N salınımın üç ölçümünün ortalaması / N = periyot; kurgu 4'te frekans 1 / T (kurgu 1'de N = 10)
    const T = (s.s1 + s.s2 + s.s3) / 3 / (s.N || 10);
    return s.kurgu === 4 ? 1 / T : T;
  } } },
  "maarif-elektrik-tasarruf": { parts: { 0: (s) => (s.P1 / 1000) * s.t1 * (s.D || 30) } },   // D: kurgudaki gün sayısı
  "maarif-kuvvet-surtunme-deneyi": { parts: { 0: (s) => {
    // k1 tahta μ, k2 cam μ, k3 μ_halı − μ_tahta, k4 halıda (m+1) kütlesiyle okuma, k5 normal kuvvet
    const k = s.kurgu || 1;
    if (k === 2) return s.F1 / (s.m * G);
    if (k === 3) return s.F3 / (s.m * G) - s.F2 / (s.m * G);
    if (k === 4) return (s.F3 / (s.m * G)) * (s.m + 1) * G;
    if (k === 5) return s.m * G;
    return s.F2 / (s.m * G);
  } } },
  // --- optik (fizik-optik-abc.js) ---
  // görüş alanı: gözün görüntüsü aynanın a arkasında; görüntüden ayna kenarlarına doğrular duvarda
  "fiz11-ayna-gorus-alani": (s) => {
    // göz görüntüsünden (x = −a) ayna kenarlarına doğrular; duvar x = b'de kesilir
    const k = s.kurgu || 1, seen = (L, a, b) => 2 * ((L / 2) / a) * (b + a);
    const bis = (fn, lo, hi) => { for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; (fn(lo) * fn(m) <= 0) ? (hi = m) : (lo = m); } return (lo + hi) / 2; };
    if (k === 2) return bis((L) => seen(L, s.a, s.b) - s.W, 0, 1e4);
    if (k === 3) return seen(s.L, s.a2, s.b) - seen(s.L, s.a1, s.b);
    if (k === 4) return bis((a) => seen(s.L, a, s.b) - s.W, 1e-3, s.b);
    if (k === 5) return seen(s.L, s.a, s.b) / s.v;
    return seen(s.L, s.a, s.b);
  },
  "fiz11-gorunur-derinlik-siralama": { order: (s) => {
    // paraksiyel ışın izleme: küçük açılı ışın Snell ile katmanlardan geçirilir, görünür uzaklık = yatay kayma / tan(havadaki açı)
    const k = s.kurgu || 1, th0 = 1e-4;
    const appear = (layers, nObs) => { // layers: [[kalınlık, n]...], gözlemcinin ortamı nObs
      const s0 = Math.sin(th0); let x = 0;
      for (const [t, n] of layers) { const th = Math.asin((nObs * s0) / n); x += t * Math.tan(th); }
      return x / Math.tan(th0);
    };
    const real = (app, n) => { let lo = 0, hi = 1e3; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; (appear([[m, n]], 1) < app) ? (lo = m) : (hi = m); } return (lo + hi) / 2; };
    if (k === 2) return { K: appear([[s.hK, 1]], s.nK), L: appear([[s.hL, 1]], s.nL), M: appear([[s.hM, 1]], s.nM) };
    if (k === 3) return { K: s.tK - appear([[s.tK, s.nK]], 1), L: s.tL - appear([[s.tL, s.nL]], 1), M: s.tM - appear([[s.tM, s.nM]], 1) };
    if (k === 4) return { K: appear([[s.oK, 1.5], [s.wK, 4 / 3]], 1), L: appear([[s.oL, 1.5], [s.wL, 4 / 3]], 1), M: appear([[s.oM, 1.5], [s.wM, 4 / 3]], 1) };
    if (k === 5) return { K: real(s.aK, s.nK), L: real(s.aL, s.nL), M: real(s.aM, s.nM) };
    const app = (h, n) => (h * 1) / n; return { K: app(s.hK, s.nK), L: app(s.hL, s.nL), M: app(s.hM, s.nM) };
  } },
  "fiz11-sinir-acisi-yargi": {
    statements: (s) => {
      // Snell ile ışın izleme: kırılan ışının sinüsü > 1 ise tam yansıma; sınır açıları asin ile karşılaştırılır
      const k = s.kurgu || 1, tir = (n1, n2, sinI) => (n1 * sinI) / n2 > 1;
      const crit = (n1, n2) => (n2 < n1 ? Math.asin(n2 / n1) : Infinity);
      if (k === 2) return [Math.abs((s.s1 ? s.n2 / s.n1 : 1 / s.n1) - Math.sin(crit(s.n1, s.n2))) < 1e-9, tir(s.n1, s.n2, s.sa), s.s3 ? crit(s.n1, s.n3) > crit(s.n1, s.n2) : crit(s.n1, s.n3) < crit(s.n1, s.n2)];
      if (k === 3) {
        // havaya çıkış: sıvı → (yağ) → hava; her ara yüzeyde n·sinθ korunur
        const out = (sinI, layers) => { let ns = s.n * sinI; for (const n of layers) if (ns / n > 1) return false; return true; };
        const bis = (fn) => { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; fn(m) ? (lo = m) : (hi = m); } return lo; };
        const r0 = s.h * Math.tan(bis((t) => out(Math.sin(t), [1]))), r1 = s.h * Math.tan(bis((t) => out(Math.sin(t), [s.no, 1])));
        return [out(s.sa, [1]), Math.abs((s.s2 ? s.r : s.rw) - r0) < 1e-6, (Math.abs(r1 - r0) < 1e-6) === (s.s3 === 1)];
      }
      if (k === 4) return [s.s1 ? crit(s.nX, 1) < crit(s.nY, 1) : crit(s.nX, 1) > crit(s.nY, 1), (s.s2 ? tir(s.nX, 1, s.sa) : !tir(s.nX, 1, s.sa)), s.s3 ? crit(s.nY, s.nX) === Infinity : crit(s.nX, s.nY) === Infinity];
      if (k === 5) { const s45 = Math.SQRT1_2; return [tir(s.n, 1, s45), s.s2 ? tir(s.n, s.nl, s45) : !tir(s.n, s.nl, s45), Math.abs((s.s3 ? 1 / s.n : s.n) - (3e8 / s.n / 5e14) / (3e8 / 5e14)) < 1e-9]; } // λ = v / f, f sabit
      const nX = s.nX, nY = s.nY;
      const sinI = { 30: 0.5, 37: 0.6, 45: 0.71, 53: 0.8, 60: 0.87 }[s.a];
      const away = nX > nY; // büyükten küçüğe → normalden uzaklaşır
      const critical = nX > nY ? Math.asin(nY / nX) : null;
      const t = critical !== null && Math.asin(sinI) > critical;
      const vY = 1 / nY, vX = 1 / nX; // v = c / n
      const asked = s.s4 ? vY / vX : vX / vY;
      return [s.s1 ? away : !away, t, Math.abs(s.p / s.q - asked) < 1e-9];
    },
  },
  "fiz11-mercek-perde-odak": (s) => {
    // ince mercek: 1/f = 1/d + 1/d'; kurguya göre d ve d' ölçümlerden bulunur
    const k = s.kurgu || 1, lens = (d, di) => 1 / (1 / d + 1 / di);
    const bis = (fn, lo, hi) => { for (let n = 0; n < 200; n++) { const m = (lo + hi) / 2; (fn(lo) * fn(m) <= 0) ? (hi = m) : (lo = m); } return (lo + hi) / 2; };
    if (k === 2) { const d1 = (s.L - s.e) / 2; return lens(d1, s.L - d1); }                 // eşlenik konumlar simetrik
    if (k === 3) { const m = s.W / s.w; return lens(s.v / m, s.v); }
    if (k === 4) { const F = s.f, d = s.u * 1000; return 1 / (1 / F - 1 / d) - F; }          // görüntü uzaklığı − f
    if (k === 5) return bis((u) => (1 / (1 / s.f - 1 / u)) / u + s.m, 1e-6, s.f - 1e-6);    // sanal: d'/d = −m
    const small = s.L / (1 + s.m); return lens(small, s.L - small);
  },
  "yazili-prizma-tam-yansima": { parts: {
    // kurguya göre: sınır açısı ışın izlemeyle (kırılan ışının sinüsü 1'e ulaştığı gelme açısı, ikiye bölme) bulunur
    0: (s) => {
      const k = s.kurgu || 1, edge = (n1, n2) => { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; (n1 * Math.sin(m)) / n2 < 1 ? (lo = m) : (hi = m); } return lo; };
      if (k === 2) return Math.sin(edge(s.n1, s.n2));
      if (k === 3) { const sc = Math.sin(edge([1.25, 5 / 3, Math.SQRT2][s.k], 1)), tab = { 37: 0.6, 45: Math.SQRT1_2, 53: 0.8 }; return Number(Object.keys(tab).find((d) => Math.abs(tab[d] - sc) < 1e-6)); } // sorudaki sinüs tablosu
      if (k === 4) return Math.sin(edge(s.n, 1));
      if (k === 5) return Math.sin(Math.asin(s.y)) / Math.sin(Math.asin(s.x));   // Snell: n = sin θ₂ / sin θ₁
      return 90 - (90 - s.A);
    },
    1: (s) => {
      const k = s.kurgu || 1, edge = (n1, n2) => { let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; (n1 * Math.sin(m)) / n2 < 1 ? (lo = m) : (hi = m); } return lo; };
      if (k === 2) return (3e8 / s.n1) / 3e8;
      if (k === 3) return s.h * Math.tan(edge([1.25, 5 / 3, Math.SQRT2][s.k], 1));
      if (k === 4) return (3e8 / s.n / (3e8 / (s.lam * 1e-9))) * 1e9;                 // λ = v / f (f değişmez)
      if (k === 5) return Math.sin(edge(s.y / s.x, 1));
      return Math.sin(Math.PI / 2) / s.n;
    },
  } },
  // --- itme ve momentum çeşitlendirme (fizik-momentum-abc.js): sayısal integral, kütle merkezi çerçevesi, vektörler ---
  "fiz11-itme-ft-grafik-son-hiz": (s) => {
    const t2 = s.t1 + s.c, t3 = t2 + s.dn, t4 = t3 + s.e;
    const F = (t) => (t < s.t1 ? (s.F1 * t) / s.t1 : t < t2 ? s.F1 : t < t3 ? (s.F1 * (t3 - t)) / (t3 - t2) : t < t4 ? -s.F2 : 0);
    const n = 20000, dt = t4 / n; let I = 0;
    for (let i = 0; i < n; i++) I += F((i + 0.5) * dt) * dt;
    return s.v0 + I / s.m;
  },
  "fiz11-momentum-kenetlenme-enerji-kaybi": (s) => {
    // tam esnek olmayan çarpışmada kütle merkezi çerçevesindeki kinetik enerjinin tamamı kaybolur
    const u1 = s.v1, u2 = -s.v2, vcm = (s.m1 * u1 + s.m2 * u2) / (s.m1 + s.m2);
    return 0.5 * s.m1 * (u1 - vcm) ** 2 + 0.5 * s.m2 * (u2 - vcm) ** 2;
  },
  "fiz11-momentum-dik-carpisma-yargi": {
    statements: (s) => {
      const M = s.m1 + s.m2, vx = (s.m1 * s.v1) / M, vy = (s.m2 * s.v2) / M, V = Math.hypot(vx, vy);
      const ang = (Math.atan2(vy, vx) * 180) / Math.PI;
      const shown = s.s1 ? V : Math.round(((s.m1 * s.v1 + s.m2 * s.v2) / M) * 10) / 10;
      const u = s.s3 ? s.v1 : s.v2;
      return [Math.abs(shown - V) < 1e-9, s.s2 ? ang > 45 : ang < 45, s.s4 ? V < u : V > u];
    },
  },
  "fiz11-momentum-durma-suresi-siralama": { order: (s) => { const F = 5, t = (m, E) => (m * Math.sqrt((2 * E) / m)) / F; return { K: t(s.mK, s.EK), L: t(s.mL, s.EL), M: t(s.mM, s.EM) }; } },
  "yazili-momentum-balistik-sarkac": {
    // k1: V, v, ΔE; k2 (v verili): V, h, ΔE; k3: V, M, ΔE; k4: V, p, %kayıp; k5: V, v, T (en alt nokta)
    parts: {
      0: (s) => { const k = s.kurgu || 1; if (k === 2) { const m = s.mg / 1000; return (m * s.v) / (m + s.M); } return Math.sqrt(2 * G * (s.h / 100)); },
      1: (s) => { const k = s.kurgu || 1, m = s.mg / 1000, V = Math.sqrt(2 * G * (s.h / 100)), Vn = (m * s.v) / (m + s.M);
        if (k === 2) return (Vn * Vn) / (2 * G) * 100;
        if (k === 3) return (m * s.v) / V - m;
        if (k === 4) return m * s.v;
        return ((m + s.M) * V) / m; },
      2: (s) => { const k = s.kurgu || 1, m = s.mg / 1000, V = Math.sqrt(2 * G * (s.h / 100)), u = ((m + s.M) * V) / m;
        if (k === 4) return 100 * (1 - (0.5 * (m + s.M) * V * V) / (0.5 * m * u * u));
        if (k === 5) return (m + s.M) * (G + (V * V) / s.L);
        return 0.5 * ((m * s.M) / (m + s.M)) * u * u; },
    },
  },
  // --- elektrik alan (fizik-elektrikalan-abc.js): vektörel toplam SI birimlerinde ---
  "fiz11-ealan-dik-ortay-bileske": (s) => {
    const k = 9e9, P = [0, s.h / 100], src = [[-s.a / 100, 0, s.sA * s.q * 1e-6], [s.a / 100, 0, s.sA * s.sg * s.q * 1e-6]];
    let Ex = 0, Ey = 0;
    for (const [x, y, q] of src) { const dx = P[0] - x, dy = P[1] - y, R = Math.hypot(dx, dy); Ex += (k * q * dx) / R ** 3; Ey += (k * q * dy) / R ** 3; }
    return Math.hypot(Ex, Ey) / 1000;
  },
  "fiz11-ealan-levha-proton-sapma": (s) => {
    // küçük adımlarla sayısal tümleme (Euler-Cromer): x yönünde sabit hız, y yönünde qE/m ivmesi
    const qm = 1e8, E = s.V / (s.d / 100), L = s.L / 100, vx = s.v0 * 1e5, n = 20000, dt = L / vx / n;
    let y = 0, vy = 0;
    for (let i = 0; i < n; i++) { y += vy * dt + 0.5 * qm * E * dt * dt; vy += qm * E * dt; }
    return y * 1000;
  },
  "fiz11-ealan-sifir-nokta-yargi": {
    statements: (s) => {
      // yük birimi kurguya göre: k1–k2 μC, k3 ve k5 nC, k4 bilye başına m·10¹¹ elektron (e = 1,6·10⁻¹⁹ C)
      const ku = s.kurgu || 1, U = ku <= 2 ? 1e-6 : ku === 4 ? 1e11 * 1.6e-19 : 1e-9;
      const k = 9e9, D = s.d / 100, qK = s.s1 * s.m1 * U, qL = s.s2 * s.m2 * U;
      const E = (x) => (k * qK * Math.sign(x)) / (x * x) + (k * qL * Math.sign(x - D)) / ((x - D) * (x - D));
      // sıfır noktasını tara: doğru üzerinde işaret değişimi (yük konumları hariç)
      let zero = null;
      for (let i = -40000; i < 40000 && zero === null; i++) {
        const x1 = (i * D) / 4000, x2 = ((i + 1) * D) / 4000;
        if (Math.abs(x1) < 1e-12 || Math.abs(x2) < 1e-12 || Math.abs(x1 - D) < 1e-12 || Math.abs(x2 - D) < 1e-12) continue;
        if ((x1 < 0) !== (x2 < 0) || (x1 < D) !== (x2 < D)) continue;
        if (E(x1) * E(x2) <= 0) zero = (x1 + x2) / 2;
      }
      const between = zero !== null && zero > 0 && zero < D;
      const nearK = zero !== null && Math.abs(zero) < Math.abs(zero - D);
      const Emid = Math.abs(E(D / 2)) / 1000, shown = s.t3 ? s.Emid : s.Ewr;
      return [between, s.t2 ? nearK : !nearK, Math.abs(Emid - shown) < 1e-6 * Emid];
    },
  },
  "fiz11-ealan-dogru-uzeri-siralama": {
    order: (s) => {
      const src = [[0, s.s1 * s.m1], [4, s.s2 * s.m2]];
      const E = (x) => Math.abs(src.reduce((acc, [p, q]) => acc + (q * Math.sign(x - p)) / ((x - p) * (x - p)), 0));
      return { K: E(s.xK), L: E(s.xL), M: E(s.xM) };
    },
  },
  "yazili-ealan-yag-damlasi": {
    parts: {
      0: (s) => (s.mm * 1e-15 * G) / (s.E4 * 1e4) / 1e-19,
      1: (s) => Math.round((s.mm * 1e-15 * G) / (s.E4 * 1e4) / 1.6e-19),
      3: (s) => (s.mm * 1e-15 * G) / (s.n2 * 1.6e-19) / 1e4,
      4: (s) => Math.abs(((s.mm * 1e-15 * G) / (s.E4 * 1e4)) * s.kk * s.E4 * 1e4 - s.mm * 1e-15 * G) / (s.mm * 1e-15),
    },
  },
  // --- dalgalar, çeşitlendirilmiş (fizik-dalga-abc.js) ---
  "fiz10-dalga-ip-makara-dalgaboyu": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) return ((s.D / (s.n - 1)) * s.f) / 100;                            // yay: λ = D/(n−1) cm, υ = λ f → m/s
    if (k === 3) { const lam = s.D / (s.n - 1); return s.L / (lam * s.f); }         // leğen: t = L / (λ f), s
    if (k === 4) { const v = (s.a * (s.ns - 1)) / s.tau; return s.C / v; }          // stadyum: υ = (ns−1) a / τ, t = C / υ
    if (k === 5) {                                                                  // sismik yansıma: yol = 2√(h² + (x/2)²), υ = yol / t, λ = υ / f
      const yol = 2 * Math.hypot(s.h, s.x / 2); return yol / s.t / s.f;
    }
    const F = s.M * G, mu = s.m / 1000 / s.L;            // N, kg/m
    return (Math.sqrt(F / mu) / s.f) * 100;               // λ = υ / f, cm
  },
  "fiz10-dalga-su-derinlik-sekil": (s) => {
    // frekans bölgeler arasında korunur; mode 1'de K bölgesindeki hızdan bulunur
    const k = s.kurgu || 1;
    if (k === 2 || k === 3 || k === 5) return (s.nL * s.c) * s.f;                    // λ_L = kare sayısı × c; f korunur
    if (k === 4) return s.vK * (s.nL * s.c) / (s.nK * s.c);                           // f aynı → v ∝ λ
    const lamK = s.nK * s.c, lamL = s.nL * s.c;
    const freq = s.mode === 1 ? s.vK / lamK : s.f;
    return lamL * freq;
  },
  "fiz10-dalga-ip-ek-yansima-yargi": {
    statements: (s) => {
      const F = s.F, speed = (gpm) => Math.sqrt(F / (gpm / 1000));
      const from = s.yon ? s.muK : s.muL, to = s.yon ? s.muL : s.muK;
      const vin = speed(from), vout = speed(to);
      const inverted = to > from;                       // ağır ortama geçiş: sabit uca benzer
      const shownV = s.s2 ? s.vT : s.vI, shownW = s.s3 ? s.wT : s.wX;
      const wout = (s.wI / vin) * vout;                 // geçiş süresi aynı: genişlik ∝ hız
      const eq = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, b);
      const r = (Math.sqrt(to) - Math.sqrt(from)) / (Math.sqrt(to) + Math.sqrt(from)); // yansıma katsayısı (empedans ∝ √μ)
      const p4 = s.q4 ? (s.s4 ? Math.abs(r) < 1 : Math.abs(r) > 1) : s.s4 === 1; // genlik küçülür / frekans korunur
      const pool = [s.s1 ? inverted : !inverted, eq(shownV, vout), eq(shownW, wout), p4];
      return pool.filter((_, i) => i !== s.om - 1);      // gösterilmeyen yargı çıkarılır
    },
  },
  "yazili-dalga-girisim-cift-kaynak": {
    parts: {
      0: (s) => Math.abs(s.r2 - s.r1),
      1: (s) => Math.abs(s.r2 - s.r1) / (s.n - 0.5),
      2: (s) => {
        // kaynaklar arası doğru parçasında x noktası: yol farkı |x − (d − x)|; düğüm koşulunu sayarak tara
        let c = 0;
        for (let k = 1; (k - 0.5) * s.lam < s.d; k++) c += 2;
        return c;
      },
    },
  },
  // --- elektrostatik ABC (fizik-elektrostatik-abc.js): SI birimleriyle Coulomb, simülasyonla yük paylaşımı ---
  "fiz11-coulomb-dogrusal-bileske": (s) => {
    const kk = s.kurgu || 1, K9 = 9e9;
    // doğru üzerinde x (m) konumlu yükler (μC); hedef i yükü üzerindeki x bileşenli kuvvet (N)
    const fx = (X, Q, t) => { let F = 0; for (let i = 0; i < X.length; i++) if (i !== t) { const dx = X[t] - X[i]; F += (K9 * Q[i] * 1e-6 * Q[t] * 1e-6 * Math.sign(dx)) / (dx * dx); } return F; };
    if (kk === 2) { const X = [0, s.a / 100, (s.a + s.b) / 100], f0 = fx(X, [s.qK, s.qL, 0], 1), f1 = fx(X, [0, s.qL, 1], 1); return -f0 / f1; } // net = f0 + qM·f1 = 0
    if (kk === 3) { const X = [0, s.a / 100, (s.a + s.b) / 100, (s.a + s.b + s.c) / 100]; return Math.abs(fx(X, [s.qK, s.qL, s.qM, s.qN], 1)); }
    if (kk === 4) { const X = [0, (s.a + 5) / 100, (s.a + s.b) / 100]; return Math.abs(fx(X, [s.qK, s.qL, s.qM], 1)); }
    if (kk === 5) { const X = [0, s.a / 100, (s.a + s.b) / 100], rest = fx(X, [0, s.qL, s.qM], 2), unit = fx(X, [1, 0, s.qM], 2), F = Math.abs(s.F); return (F - rest) / unit; } // F = rest + qK·unit (hepsi pozitif)
    const k = 9e9, X = [0, s.a / 100, (s.a + s.b) / 100], Q = [s.qK, s.qL, s.qM].map((q) => q * 1e-6), t = s.pos === 0 ? 1 : 2;
    let Fx = 0;
    for (let i = 0; i < 3; i++) if (i !== t) { const dx = X[t] - X[i]; Fx += (k * Q[i] * Q[t] * Math.sign(dx)) / (dx * dx); }
    return Math.abs(Fx);
  },
  "fiz11-coulomb-ip-denge": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) { // V: d = 2·L·sinθ; tanθ = F / (m·g)
      const sn = s.th === 37 ? 0.6 : Math.SQRT1_2, tn = s.th === 37 ? 0.75 : 1, d = 2 * (s.Lc / 100) * sn, F = (9e9 * s.q1 * s.q2 * 1e-12) / d ** 2;
      return (F / tn / G) * 1000;
    }
    if (k === 3) { // düşey: T = m·g ∓ F
      const F = (9e9 * s.qK * s.qL * 1e-12) / (s.d / 100) ** 2, W = (s.m / 1000) * G;
      return s.p === 0 ? W - F : W + F;
    }
    if (k === 4) { // eşit kuvvet: m_K·tanθ_K = m_L·tanθ_L
      const tg = { 37: 0.75, 45: 1, 53: 4 / 3 }; // ders kitabı değerleri
      return (s.mK * tg[s.tK]) / tg[s.tL];
    }
    if (k === 5) { // ters: q_L = m·g·tanθ·d² / (k·q_K)
      const tn = s.ang === 37 ? 0.75 : 4 / 3;
      return (((s.m / 1000) * G * tn * (s.d / 100) ** 2) / (9e9 * s.qK * 1e-6)) * 1e6;
    }
    const F = (9e9 * s.qK * 1e-6 * s.qL * 1e-6) / (s.d / 100) ** 2;
    return ((F * COS[s.ang]) / SIN[s.ang] / G) * 1000; // T·sinθ = F, T·cosθ = m·g → g
  },
  "fiz10-elektroskop-topraklama-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) { // yüklü elektroskop topraklanır: fazla yük gider → yüksüz; bağlantı sürerken çubuk yapraklarda etki yapmaz
        const flowIn = s.r === 0;                      // (+) elektroskop elektron alır
        const I = s.a1 === 0 ? flowIn : s.a1 === 1 ? !flowIn : false;
        return [I, s.a2 === 2, s.o === 0 ? s.a3 === 0 : s.a3 === 1];
      }
      if (k === 3) { // yalıtkan ayaklı küre: çubuk etkisi + toprak
        const rod = s.r === 0 ? +1 : -1, flowIn = rod > 0, q = s.o === 1 ? 0 : -rod;
        const I = s.a1 === 0 ? flowIn : s.a1 === 1 ? !flowIn : false;
        const II = s.a2 === 0 ? q > 0 : s.a2 === 1 ? q < 0 : q === 0;
        const zr = s.z === 0 ? +1 : -1, attract = q === 0 || q * zr < 0;
        return [I, II, (s.a3 === 1) === attract];
      }
      if (k === 4) { // paratoner: topraklıysa tamamı bulutun tersi yüklenir, değilse yalnız ayrışır
        const cl = s.b === 0 ? +1 : -1, grounded = s.h === 0;
        const flow = grounded ? (cl > 0 ? 0 : 1) : 2;  // 0 topraktan içeri, 1 dışarı, 2 yok
        const tot = grounded ? -cl : 0;
        const II = s.a2 === 0 ? tot > 0 : s.a2 === 1 ? tot < 0 : tot === 0;
        const endSign = s.t3 === 0 ? -cl : grounded ? -cl : +cl; // uç: zıt; alt uç: topraklıysa zıt, değilse aynı
        return [s.a1 === flow, II, (s.i3 === 0) === (endSign === -cl)];
      }
      if (k === 5) { // tanker: metal zincir boşaltır, plastik kemer boşaltmaz
        const qs = s.q === 0 ? +1 : -1, metal = s.z === 0;
        const flow = metal ? (qs > 0 ? 0 : 1) : 2;
        const tot = metal ? 0 : qs;
        const II = s.a2 === 0 ? tot > 0 : s.a2 === 1 ? tot < 0 : tot === 0;
        return [s.a1 === flow, II, s.a3 === (metal ? 0 : 2)];
      }
      const rod = s.r === 0 ? +1 : -1;                 // çubuğun işareti
      const flowIn = rod > 0;                          // (+) çubuk elektron çeker: topraktan içeri akar
      const final = s.o === 0 ? -rod : 0;              // önce parmak çekilirse çubuğa zıt yük kalır
      const I = s.a1 === 0 ? flowIn : s.a1 === 1 ? !flowIn : false;
      const II = s.a2 === 0 ? final > 0 : s.a2 === 1 ? final < 0 : final === 0;
      const III = s.v3 === 0 ? (s.a3 === 1) === (final !== 0) : s.a3 === 1; // dokunurken yapraklar kapalı
      return [I, II, III];
    },
  },
  "fiz10-kure-ardisik-yaricap-siralama": {
    order: (s) => {
      const k = s.kurgu || 1;
      const r = { K: s.rK, L: s.rL, M: s.rM, N: s.rN }, q = { K: s.qK, L: s.qL, M: s.qM, N: s.qN };
      const touch = (x, y) => { const tot = q[x] + q[y]; q[x] = (tot * r[x]) / (r[x] + r[y]); q[y] = tot - q[x]; };
      if (k === 2) { touch("K", "L"); const g = s.seq === 0 ? "L" : "K"; q[g] = 0; touch(g, "M"); delete q.N; return q; } // topraklanan küre boşalır
      if (k === 4) { touch("K", "L"); if (s.seq === 0) { touch("L", "M"); touch("K", "M"); } else { touch("K", "M"); touch("L", "M"); } delete q.N; return q; }
      if (k === 5) { touch("K", "L"); touch("L", "M"); touch("M", "N"); return q; }
      delete q.N;
      touch("K", "L"); touch(s.seq === 0 ? "L" : "K", "M");
      return q;
    },
  },
  "yazili-coulomb-dokunma": {
    parts: (() => {
      const F = (a, b, d) => (9e9 * Math.abs(a * 1e-6 * b * 1e-6)) / (d / 100) ** 2;
      return {
        0: (s) => {
          const k = s.kurgu || 1;
          if (k === 3) return F(s.q0, s.Qs, s.d);                       // A (q0) ile sabit E
          if (k === 5) return s.qs * 2 - s.q1;                          // bilinmeyen yük: toplam korunur
          return F(s.q1, s.q2, s.d);
        },
        2: (s) => {
          const k = s.kurgu || 1;
          if (k === 2) return (s.q1 / 2 + s.q2) / 2;                    // M önce K, sonra L ile
          if (k === 3) return s.q0 / 2 / 2 / 2;                         // üç ardışık dokunma
          if (k === 4) return (s.q1 + s.q2) / (s.n + 1);                // yarıçapla orantılı paylaşım
          if (k === 5) return F(s.q1, s.qs * 2 - s.q1, s.d);            // dokunmadan önce kuvvet
          return (s.q1 + s.q2) / 2;
        },
        3: (s) => {
          const k = s.kurgu || 1;
          if (k === 2) return F(s.q1 / 2, (s.q1 / 2 + s.q2) / 2, s.d);
          if (k === 3) return F(s.q0 / 8, s.Qs, s.d);
          if (k === 4) { const t = (s.q1 + s.q2) / (s.n + 1); return F(t, s.n * t, s.d); }
          if (k === 5) return F(s.qs, s.qs, s.d);
          const q = (s.q1 + s.q2) / 2; return F(q, q, s.d);
        },
      };
    })(),
  },
  // --- iş, güç, mekanik enerji çeşitlendirme (fizik-enerji-abc.js): kinematik, sayısal integral, √(2gh) ---
  "fiz10-enerji-rampa-itme-hiz": (s) => {
    // Newton: rampa boyunca ivme a = (F − m·g·sinθ) / m, sinθ = h / d; v² = v0² + 2·a·d
    const a = (s.F - s.m * G * (s.h / s.d)) / s.m;
    return Math.sqrt(s.v0 ** 2 + 2 * a * s.d);
  },
  "fiz10-guc-zaman-grafik-hiz": (s) => {
    // küçük adımlarla: dE = P(t)·dt, v = √(2E/m)
    const t3 = s.t2 + s.c;
    const P = (t) => 1000 * (t < s.t1 ? (s.P0 * t) / s.t1 : t < s.t2 ? s.P0 : (s.P0 * (t3 - t)) / s.c);
    const n = 20000, dt = t3 / n; let E = 0;
    for (let i = 0; i < n; i++) E += P((i + 0.5) * dt) * dt;
    return Math.sqrt((2 * E) / s.m);
  },
  "fiz10-enerji-kaydirak-yargi": {
    statements: (s) => {
      // her cisim için enerji korunumundan sürat ve kinetik enerji; seçilen yargı türüne göre karşılaştırma
      const hM = s.e ? s.hL : s.hX;
      const B = { K: { m: s.mK, h: s.hK, l: s.lK }, L: { m: s.mL, h: s.hL, l: s.lL }, M: { m: s.mM, h: hM, l: s.lM } };
      for (const b of Object.values(B)) { b.v = Math.sqrt(2 * G * b.h); b.E = 0.5 * b.m * b.v ** 2; }
      const arg = (k) => { const xs = Object.values(B).map((b) => b[k]), mx = Math.max(...xs); return xs.filter((x) => Math.abs(x - mx) < 1e-9).length === 1 ? Object.values(B).find((b) => Math.abs(b[k] - mx) < 1e-9) : null; };
      const fastest = arg("v");
      const cmp = (x, y, up) => (up ? x > y + 1e-9 : x < y - 1e-9);
      const t1 = s.a1 === 1 ? cmp(B.K.v, B.M.v, s.s1) : s.a1 === 2 ? cmp(B.K.v, B.L.v, s.s1) : s.a1 === 3 ? arg("l") === fastest : arg("m") === fastest;
      const t2 = s.a2 === 1 ? cmp(B.L.E, B.K.E, s.s2) : s.a2 === 2 ? cmp(B.M.E, B.K.E, s.s2) : s.a2 === 3 ? cmp(B.M.E, B.L.E, s.s2) : arg("E") !== null && arg("E") === arg("h");
      const vShown = s.s3 ? B.M.v : B.M.v + 2;
      const t3 = s.a3 === 1 ? (Math.abs(B.L.v - B.M.v) < 1e-9) === !!s.s3 : s.a3 === 4 ? Math.abs(vShown - B.M.v) < 1e-9 : !!s.s3;
      return [t1, t2, t3];
    },
  },
  "fiz10-enerji-atis-yere-hiz-siralama": {
    order: (s) => {
      // düşey bileşen v_y² = v0y² + 2gh, yatay bileşen korunur; sürat = √(vx² + vy²)
      const sp = (u, h, y) => { const vx = y === 2 ? u : 0, vy0 = y === 2 ? 0 : u; return Math.hypot(vx, Math.sqrt(vy0 ** 2 + 2 * G * h)); };
      const k = s.kurgu || 1, v = { K: sp(s.uK, s.hK, s.yK), L: sp(s.uL, s.hL, s.yL), M: sp(s.uM, s.hM, s.yM) };
      const mm = { K: s.mK, L: s.mL, M: s.mM }, hh = { K: s.hK, L: s.hL, M: s.hM }, uu = { K: s.uK, L: s.uL, M: s.uM }, f = (fn) => ({ K: fn("K"), L: fn("L"), M: fn("M") });
      if (k === 2) return f((c) => 0.5 * mm[c] * v[c] ** 2);   // yere çarpma kinetik enerjisi
      if (k === 3) return f((c) => mm[c] * G * hh[c]);          // ağırlığın işi
      if (k === 4) return f((c) => v[c] - uu[c]);               // sürat artışı
      if (k === 5) return f((c) => mm[c] * v[c]);               // momentum büyüklüğü
      return { K: sp(s.uK, s.hK, s.yK), L: sp(s.uL, s.hL, s.yL), M: sp(s.uM, s.hM, s.yM) };
    },
  },
  "yazili-enerji-scooter-guc": { parts: { 0: (s) => s.P / s.v, 1: (s) => (s.v * ((s.E * 3600) / s.P)) / 1000 } },
  // --- vektörler ve bağıl hareket (fizik-vektor-abc.js): bileşen dizileri, açıyla trigonometri, 2×2 doğrusal sistem ---
  "fiz9-vektor-kareli-kuvvet-bileske": (s) => {
    const vs = [[s.Kx, s.Ky], [s.Lx, s.Ly], [s.Mx, s.My]];
    if (s.p === 2) vs[2] = vs[2].map((x) => -x);
    if (s.p === 3) vs[1] = vs[1].map((x) => -x);
    const R = vs.reduce((acc, v) => [acc[0] + v[0], acc[1] + v[1]], [0, 0]);
    if (s.kurgu === 4) { const E = [-R[0], -R[1]]; return Math.hypot(E[0], E[1]) * s.s; }   // dengeleyici dördüncü kuvvet
    return Math.hypot(R[0], R[1]) * s.s * (s.kurgu === 2 ? 10 : 1);                         // kurgu 2: bir kare 10·s metre
  },
  "fiz11-bagil-nehir-yol-sure-farki": (s) => {
    const th = Math.asin(s.va / s.vk);            // burnun akıntıya karşı sapma açısı
    const d = s.L / (s.vk * Math.cos(th)) - s.L / s.vk;
    return s.kurgu === 5 ? d * 60 : d;            // kurgu 5: km ve km/h → saat, cevap dakika
  },
  "fiz11-bagil-yagmur-semsiye-yargi": {
    statements: (s) => {
      const dir = s.yon === 0 ? 1 : -1;             // doğu +x
      const rel = [0 - dir * s.vx, -s.vy];          // v_yağmur − v_gözlemci
      const V = Math.hypot(rel[0], rel[1]);
      const shown = s.s1 ? V : s.wr ? s.vx + s.vy : Math.abs(s.vy - s.vx);
      const tilt = Math.sign(-rel[0]);              // damlaların geldiği yatay yön = tepenin eğildiği yön
      const ang = (Math.atan2(Math.abs(rel[0]), Math.abs(rel[1])) * 180) / Math.PI;
      return [s.s3 ? ang > 45 : ang < 45, tilt === (s.e2 ? 1 : -1), Math.abs(shown - V) < 1e-9];   // I: açı, II: eğim, III: sürat
    },
  },
  "fiz11-bagil-hiz-araclar-siralama": {
    order: (s) => {
      const U = { 1: [1, 0], 2: [-1, 0], 3: [0, 1], 4: [0, -1] };
      const rel = (v, y) => Math.hypot(v * U[y][0] - s.v0, v * U[y][1]);
      return { K: rel(s.vK, s.yK), L: rel(s.vL, s.yL), M: rel(s.vM, s.yM) };
    },
  },
  "yazili-vektor-lamba-uc-kuvvet": {
    parts: {
      // T1·sinθ − T2 = 0, T1·cosθ = G (θ: eğik ipin düşeyle açısı) → Cramer
      0: (s) => { const th = Math.atan2(s.a, s.b), A = [[Math.sin(th), -1], [Math.cos(th), 0]], B = [0, s.W], D = A[0][0] * A[1][1] - A[0][1] * A[1][0]; return (B[0] * A[1][1] - A[0][1] * B[1]) / D; },
      1: (s) => { const th = Math.atan2(s.a, s.b), A = [[Math.sin(th), -1], [Math.cos(th), 0]], B = [0, s.W], D = A[0][0] * A[1][1] - A[0][1] * A[1][0]; return (A[0][0] * B[1] - B[0] * A[1][0]) / D; },
    },
  },
  // --- basınç, çeşitlendirme (fizik-basinc-gel.js): SI birimleriyle doğrudan F/A ve ρgh ---
  "fiz9-basinc-akvaryum-sehpa-ayak": (s) => {
    const k = s.kurgu || 1, V = (s.L / 100) * (s.W / 100) * (s.hs / 100);   // m³
    if (k === 2) return (((V * s.r * 1000 + s.mg + s.mt) * G) / 4 / (s.a * 1e-4)) / 1000;
    if (k === 3) return (((V * 1000 + s.mg + s.mt) * G) / 3 / (s.a * 1e-4)) / 1000;
    if (k === 4) return (((V * 1000 + s.mg + s.mt) * G) / (s.Ap * 1e-4)) / 1000;
    if (k === 5) { const dV = (s.L / 100) * (s.W / 100) * (s.ho / 100); return (((dV * 1000) * G) / 4 / (s.a * 1e-4)) / 1000; }
    return (((V * 1000 + s.mg + s.mt) * G) / 4 / (s.a * 1e-4)) / 1000;
  },
  "fiz9-basinc-su-deposu-musluk": (s) => {
    const k = s.kurgu || 1, rho = 1000;
    if (k === 2) { const d = (s.P * 1000) / (rho * G); return d + (3 * s.k + 1) - s.Hb; }                           // P = ρ g d → yüzey yüksekliği − taban
    if (k === 3) { let F = 0; const n = 4000, dy = s.g / n; for (let i = 0; i < n; i++) F += rho * G * (s.h1 + (i + 0.5) * dy) * dy * s.w; return F / 1000; } // basıncı derinlik boyunca sayısal integral
    if (k === 4) return (100000 + 1030 * G * s.h) / 1000;
    if (k === 5) return (s.P0 * 1000 - rho * G * 3 * s.k) / 1000;
    return (1000 * G * (s.Hb + s.hw - (3 * s.k + 1))) / 1000;
  },
  "fiz9-basinc-kap-taban-kuvvet-siralama": {
    order: (s) => {
      const F = (h, d, A) => d * 1000 * G * (h / 100) * (A * 1e-4);     // ρ g h · A (N), biçimden bağımsız
      const k = s.kurgu || 1, N = ["K", "L", "M"], out = {};
      for (const x of N) {
        if (k === 2) out[x] = s["P" + x] * 1000 * (s["A" + x] * 1e-4);
        else if (k === 3) out[x] = G * (1000 * (s["u" + x] / 100) + 800 * (s["y" + x] / 100)) * (s["A" + x] * 1e-4);
        else if (k === 4) out[x] = F(s["h" + x], s["d" + x], 3 * s["r" + x] ** 2);
        else if (k === 5) out[x] = F(s["H" + x] - s["z" + x], s["d" + x], s["a" + x]);
        else out[x] = F(s["h" + x], s["d" + x], s["A" + x]);
      }
      return out;
    },
  },
  "fiz9-basinc-torricelli-yargi": {
    statements: (s) => {
      const P0 = 13600 * G * (s.h0 / 100);                                // Pa
      const kg = s.kurgu || 1, rHg = 13600, near = (a, b, e) => Math.abs(a - b) < e;
      if (kg === 2) { const Pb = P0 * s.q / 100, hTrue = Pb / (rHg * G) * 100; return [near(s.s1 ? s.h0 * s.q / 100 : s.h0, hTrue, 0.06), s.s2 === 1, near(s.s3 ? Pb / 1000 : P0 / 1000, Pb / 1000, 0.06)]; }
      if (kg === 3) { const ho = P0 / (s.ro * 1000 * G); return [near(s.s1 ? 13.6 * s.h0 / s.ro / 100 : s.h0 / s.ro / 100, ho, 0.06), s.s2 ? ho > 2 * s.h0 / 100 : ho < s.h0 / 100, s.s3 ? ho > 1 : ho <= 1]; }
      if (kg === 4) { const hNew = s.h0 - s.z / 100, dP = rHg * G * (s.z / 100 / 100), hw = rHg * (hNew / 100) / 1000 * 1000 / 1000; return [near(s.s1 ? hNew : s.h0 + s.z / 100, hNew, 0.6), near(s.s2 ? dP / 1000 : dP / 10000, dP / 1000, 0.06), near(s.s3 ? 13.6 * hNew / 100 : 13.6 * s.h0 / 100, rHg * (hNew / 100) / 1000, 0.006)]; }
      if (kg === 5) { const dP = rHg * G * (s.d / 100); return [near(s.s1 ? rHg * G * (s.d / 100) / 1000 : 1000 * G * (s.d / 100) / 1000, dP / 1000, 0.006), s.s2 === 1, s.s3 === 1]; }
      const claim1 = s.s1 ? 0 : s.a1 === 2 ? -s.h0 / 2 : s.a1 === 3 ? -s.x : -1;   // iddia edilen değişim (cm)
      const hWater = P0 / (1000 * G);                                     // m
      const t2 = s.a2 === 1 ? Math.abs((s.s2 ? Math.round(hWater * 10) / 10 : s.h0 / 100) - hWater) < 0.06
        : s.s2 ? hWater > 2 * (s.h0 / 100) : Math.abs(hWater - s.h0 / 100) < 1e-9;
      const t3 = s.a3 === 1 ? s.s3 === 1 : Math.abs((s.s3 ? P0 : 13600 * G * 0.76) - P0) < 1;
      return [claim1 === 0, t2, t3];
    },
  },
  "yazili-basinc-kar-ayakkabisi": {
    parts: {
      0: (s) => { const k = s.kurgu || 1;
        if (k === 3) return ((s.Mt + s.mc) * G / (2 * s.Lp * s.wp)) / 1000;                            // iki palet, yüklü
        if (k === 4) return (s.m * G / (4 * s.Ah * 1e-4)) / 1000;                                       // dört toynak
        if (k === 5) return ((s.M + s.mc) * G / (s.Lk * s.wk * 1e-4)) / 1000;                           // kızak tabanı
        const A = k === 2 ? s.Lc * s.wc : s.A1;                                                           // kayak ya da bot
        return (((s.m + s.mb) * G) / 2 / (A * 1e-4)) / 1000; },
      1: (s) => { const k = s.kurgu || 1;
        if (k === 3) return (s.Mt * G / (2 * s.Lp * s.wp)) / 1000;                                      // boş araç
        if (k === 4) return (s.m * G / (2 * s.Ah * 1e-4)) / 1000;                                       // iki ayak yerde
        if (k === 5) return (s.P0 * 1000 * s.Lk * s.wk * 1e-4) / G - s.M;                               // en büyük yük (kg)
        const A = k === 2 ? s.Lc * s.wc : s.A1;
        return (((s.m + s.mb) * G) / (A * 1e-4)) / 1000; },
      2: (s) => { const k = s.kurgu || 1;
        if (k === 2) return ((s.m + s.mb) * G / (s.P0 * 1000)) * 1e4 / s.Lc;                            // kayak genişliği (cm)
        if (k === 3) return ((s.Mt + s.mc) * G / (s.P0 * 1000)) / (2 * s.Lp) * 100;                     // palet genişliği (cm)
        if (k === 4) return (s.P0 * 1000 * 2 * s.Ah * 1e-4) / G;                                         // en büyük kütle (kg)
        if (k === 5) return ((s.M + s.mc2) * G / (s.P0 * 1000)) * 1e4 / s.Lk;                           // kızak genişliği (cm)
        return (((s.m + s.mb) * G) / (s.P0 * 1000)) * 1e4; },
    },
  },

  // --- kaldırma kuvveti, çeşitlendirme (fizik-kaldirma-gel.js): sayarak üst sınır, gizli özkütleyle ρgV ---
  "fiz9-kaldirma-sal-kisi-sayisi": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) { const cap = s.N * 0.2 * 1000 * G; let n = 0; while ((s.N * s.mv + s.mpl + (n + 1) * s.mp) * G <= cap + 1e-6) n++; return n; }     // varil + platform + kişiler
    if (k === 3) { const cap = s.Vi * 1000 * G; let n = 0; while ((s.Vi * s.di + s.mx + (n + 1) * s.mp) * G <= cap + 1e-6) n++; return n; }          // buz + malzeme + kişiler
    if (k === 4) { const cap = s.N * s.Vl * 1000 * G; return (cap - (s.N * s.Vl * s.dw + s.np * s.mp) * G) / G; }                                  // kalan yük
    if (k === 5) { const W = (s.A * s.H * s.dw + s.n * s.mp) * G; return (W / (1000 * G * s.A)) * 100; }                                           // batma derinliği (cm)
    const V = s.N * s.Vl, cap = V * 1000 * G;                        // tam batınca kaldırma kuvveti (N)
    let n = 0;
    while ((V * s.dw + s.mx + (n + 1) * s.mp) * G <= cap + 1e-6) n++;
    return n;
  },
  "fiz9-kaldirma-basinc-farki-blok": (s) => {
    const k = s.kurgu || 1;
    if (k === 4) return (s.dl * G * (s.h1 / 100)) * (s.A * 1e-4);                                      // yalnız üst yüzeydeki aşağı yönlü kuvvet
    if (k === 5) return (800 * G * (s.a / 100) + 1000 * G * (s.b / 100)) * (s.A * 1e-4);               // iki katmanlı sıvı: ΔP · A
    if (k === 2) return s.dl * G * (s.c / 100) * (3 * s.r * s.r * 1e-4);                                // π = 3 alınır: d g h · π r²
    if (k === 3) return s.dl * G * (s.c / 100) * (s.A * 1e-4);                                         // d g V_blok
    return s.dl * G * (s.c / 100) * (s.A * 1e-4);
  },
  "fiz9-kaldirma-deney-degisken-yargi": {
    statements: (s) => {
      if ((s.kurgu || 1) >= 2) {                                                                       // iki etken: X (kurguya özgü) ve hacim V
        const Dobj = s.kurgu === 4 ? [2.7, 7.8, 11.3][s.iM] : 2.5;                                      // cismin özkütlesi (g/cm³)
        const Fb = s.VM * 1e-6 * 1000 * G, Wt = s.VM * 1e-6 * Dobj * 1000 * G;                          // M: kaldırma kuvveti, ağırlık
        const shown = s.s3 ? Fb : Wt - Fb;
        return [s.VK === s.VL && s.iK !== s.iL, s.iL === s.iM && s.VL !== s.VM, Math.abs(shown - Fb) < 1e-9];
      }
      const row = (p) => ({ m: s["m" + p], V: s["V" + p], d: s["d" + p] });
      const keys = ["m", "V", "d"];
      const onlyDiff = (a, b, k) => keys.every((x) => (x === keys[k - 1]) === (a[x] !== b[x]));
      const FM = s.VM * 1e-6 * s.dM * 1000 * G, GM = (s.mM / 1000) * G;
      const shown = s.s3 ? FM : GM - FM;
      return [onlyDiff(row("K"), row("L"), s.a1), onlyDiff(row(s.q ? "L" : "K"), row("M"), s.a2), Math.abs(shown - FM) < 1e-9];
    },
  },
  "fiz9-kaldirma-ayni-cisim-dort-sivi-siralama": {
    order: (s) => {
      const k = s.kurgu || 1, X = ["K", "L", "M", "N"], out = {};
      const rho = s.m / s.V;
      for (const x of X) {
        const d = s["d" + x];
        if (k === 2) out[x] = d >= rho ? s.m / d : s.V;                                       // sıvı içinde kalan hacim
        else if (k === 3) out[x] = (s.m / 1000) * G - s.V * 1e-6 * d * 1000 * G;             // batık: G - Fk
        else if (k === 4) out[x] = s.V * 1e-6 * d * 1000 * G - (s.m / 1000) * G;             // batık, tabana bağlı: Fk - G
        else if (k === 5) out[x] = s.V * 1e-6 * d * 1000 * G;                                 // terazi artışı ~ Fk
        else out[x] = d >= rho ? (s.m / 1000) * G : s.V * 1e-6 * d * 1000 * G;               // yüzerse ağırlık, batarsa ρ g V
      }
      return out;
    },
  },
  "yazili-kaldirma-duba": {
    parts: {
      0: (s) => { const k = s.kurgu || 1;
        if (k === 2) return (s.M * 1000) / (1000 * 3 * s.r * s.r);                                   // silindir: A = π r², π = 3
        if (k === 3) return (s.N * s.Md * 1000) / (1000 * s.N * s.a * s.b);                          // N duba: kütle ve alan N katı
        if (k === 4) return (s.H * s.dw) / 1000;                                                      // masif tahta: h = H d / d_su
        if (k === 5) return ((s.M + s.mc) * 1000) / (1000 * s.a * s.b);                               // yüklü duba derinliği
        return (s.M * 1000) / (1000 * s.a * s.b); },
      1: (s) => { const k = s.kurgu || 1, Mt = k === 3 ? s.N * s.Md : k === 4 ? s.a * s.b * s.H * s.dw / 1000 : s.M; return ((Mt + s.mc) * 1000 * G) / 1000; },
      2: (s) => { const k = s.kurgu || 1, A = k === 2 ? 3 * s.r * s.r : k === 3 ? s.N * s.a * s.b : s.a * s.b, Mt = k === 3 ? s.N * s.Md : k === 4 ? s.a * s.b * s.H * s.dw / 1000 : s.M, bord = k === 4 ? 0.2 : 0.5;
        return (1000 * A * (s.H - bord) - Mt * 1000) / 1000; },
    },
  },
  // --- madde ve özellikleri, çeşitlendirme (fizik-madde-gel.js): Cramer, regresyon eğimi, kurallardan doğruluk ---
  "fiz9-madde-heykelcik-altin-kutlesi": (s) => {
    // kurgu 2: bronz (Cu 8,9 + Sn 7,3), kalay kütlesi; 3: pirinç (Cu + Zn 7,1), çinko hacmi (seviye artışı); 4: Pb 11,3 + Sn 7,3, kurşun kütle %; 5: taç (Au 19,3 + Ag 10,5), dinamometre
    const k = s.kurgu || 1;
    const solve2 = (d1, d2, m, V) => { const V1 = (m - d2 * V) / (d1 - d2); return [V1, V - V1]; };       // d1·V1 + d2·V2 = m, V1 + V2 = V
    if (k === 2) { const [, V2] = solve2(8.9, 7.3, s.m, s.V1 + s.V2); return 7.3 * V2; }
    if (k === 3) { const V = s.s - s.i; return solve2(8.9, 7.1, s.m, V)[1]; }
    if (k === 4) { const [V1] = solve2(11.3, 7.3, s.m, s.V1 + s.V2); return (100 * 11.3 * V1) / s.m; }
    if (k === 5) { const m = s.G * 100, V = (s.G - s.Gs) * 100; return 19.3 * solve2(19.3, 10.5, m, V)[0]; }   // F = G − G' = ρ_su V g → V (cm³) = ΔG · 100
    const dX = [0, 9, 10.5, 12][s.p];
    const m = 19 * s.VA + dX * s.VC, V = s.VA + s.VC;            // ölçülen kütle ve taşan hacim
    const A = [[1, 1], [1 / 19, 1 / dX]], B = [m, V], D = A[0][0] * A[1][1] - A[0][1] * A[1][0];
    return (B[0] * A[1][1] - A[0][1] * B[1]) / D;
  },
  "fiz9-madde-kap-sivi-grafik-ozkutle": (s) => {
    // kurgu 2: kabın kütlesi (kesişim); 3: V3'te toplam kütle; 4: iki sıvı, aynı kap; 5: ikinci sıvının eğimi (kırılma)
    const k = s.kurgu || 1;
    if (k === 2) { const sl = (s.m2 - s.m1) / (s.V2 - s.V1); return s.m1 - sl * s.V1; }
    if (k === 3) { const sl = (s.m2 - s.m1) / (s.V2 - s.V1); return s.m1 + sl * (s.V3 - s.V1); }
    if (k === 4) { const slY = (s.mY - s.m0) / s.V0; return s.mY + slY * (s.Vq - s.V0); }
    if (k === 5) return (s.m2 - s.m1) / (s.V2 - s.V1);
    const P = [[0, s.m0], [s.V1, s.m1], [s.V2, s.m2]], n = P.length;   // en küçük kareler eğimi
    const mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n;
    return P.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / P.reduce((a, p) => a + (p[0] - mx) ** 2, 0);
  },
  "fiz9-madde-dayaniklilik-kilcallik-yargi": {
    statements: (s) => {
      if (s.kurgu === 2) {                                             // dayanıklılık = A / V (prizma: A/(A·h); küp: 1/a)
        const r = (A, h) => A / (A * h);
        const oran = r(s.n, 1) / r(1, 1);                              // taban alanı n katına çıkınca oran
        const t1 = s.s1 === 1 ? Math.abs(oran - 1) < 1e-12 : Math.abs(oran - s.n) < 1e-12;   // 'değişmez' / 'n katına çıkar' iddiası
        const t3 = s.s3 === 1 ? Math.abs((1 / 0.5) - 2) < 1e-12 : Math.abs((1 / 0.5) - 0.5) < 1e-12;   // kenar yarıya: 1/a → 2 katı
        return [t1, s.s2 === 1, t3];
      }
      if (s.kurgu >= 3) return [s.s1 === 1, s.s2 === 1, s.s3 === 1];   // 3: kılcallık günlük; 4: yüzey gerilimi; 5: adezyon–kohezyon (doğruluk = s)
      const strength = (a) => (a * a) / (a * a * a);                  // kesit / hacim
      const t1 = s.a1 === 1 ? (s.s1 ? Math.abs(strength(s.k) / strength(1) - 1 / s.k) < 1e-12 : Math.abs(strength(s.k) / strength(1) - s.k) < 1e-12)
        : (strength(1) > strength(2)) === (s.s1 === 1);
      const t2 = s.s2 === 1;                                           // ince boruda daha çok yükselir; cıva alçalır; çap yarıya inince yükselme artar
      const t3 = s.s3 === 1;                                           // yapışma > tutma; deterjan ve sıcaklık gerilimi azaltır
      return [t1, t2, t3];
    },
  },
  "fiz9-madde-karisim-ozkutle-siralama": {
    order: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) { const dm = (g, h) => (g + h) / (g / s.dX + h / s.dY); return { K: dm(s.gK, s.hK), L: dm(s.gL, s.hL), M: dm(s.gM, s.hM) }; }   // kütlece karışım
      if (k === 4) return { K: (s.dX + s.dY) / 2, L: (s.dX + s.dZ) / 2, M: (s.dY + s.dZ) / 2 };                                                  // eşit hacim
      if (k === 5) { const dp = (p) => (s.dX * p + s.dY * (100 - p)) / 100; return { K: dp(s.pK), L: dp(s.pL), M: dp(s.pM) }; }                  // hacimce yüzde
      const dX = k === 3 ? [1.26, 1.26, 1][s.p - 1] : s.dX, dY = k === 3 ? [1, 0.8, 0.8][s.p - 1] : s.dY;
      const d = (x, y) => (dX * x + dY * y) / (x + y);
      return { K: d(s.xK, s.yK), L: d(s.xL, s.yL), M: d(s.xM, s.yM) };
    },
  },
  "yazili-madde-tasirma-ozkutle": {
    // kurgu 2: içi boş demir küre (0: ortalama özkütle, 2: boşluk); 3: yüzen tahta (0: özkütle, 1: taşan su = m, 2: batan %); 4: Cu + L birlikte (0: V_K, 1: d_L); 5: zeytinyağı (0: V, 1: d)
    parts: {
      0: (s) => { const k = s.kurgu || 1;
        if (k === 2) return s.mm / s.V;
        if (k === 3) return s.m / (s.a * s.b * s.c);
        if (k === 4) return s.mK / 8.9;
        if (k === 5) return s.mt / 0.92;
        return s.m / s.V; },
      1: (s) => { const k = s.kurgu || 1;
        if (k === 3) return s.m / 1;                                          // yüzen: taşan su kütlesi = m, d_su = 1
        if (k === 4) return s.mL / (s.Vt - s.mK / 8.9);
        if (k === 5) return s.m / (s.mt / 0.92); return undefined; },
      2: (s) => { const k = s.kurgu || 1;
        if (k === 2) return s.V - s.mm / 7.9;
        if (k === 3) return (100 * (s.m / 1)) / (s.a * s.b * s.c);
        if (k === 4 || k === 5) return undefined;                              // seçmeli madde: çözücüde yok
        return s.M / (s.m / s.V); },
    },
  },
  // --- madde ve özellikleri, 3. tur (fizik-madde-gel3.js): ikiye bölme, gözenek hacmi, grafik noktaları, kap kap hesap ---
  "fiz9-madde-salamura-su-ekleme": (s) => {
    // kurgu 2: su eklenince özkütle; 3: eklenecek tuz (hacim sabit); 4: buharlaşan su; 5: seyrek tuzlu su hacmi
    const k = s.kurgu || 1;
    if (k === 2) return (s.dT * s.V1 + s.Vw) / (s.V1 + s.Vw);
    if (k === 3) return s.dH * s.V1 - s.dT * s.V1;
    if (k === 4) { const salt = (s.dT - 1) * s.V1; return s.V1 - salt / (s.dH - 1); }
    if (k === 5) { let lo = 0, hi = 1e6; for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; const d = (s.dT * s.V1 + s.dB * mid) / (s.V1 + mid); if (d > s.dH) lo = mid; else hi = mid; } return (lo + hi) / 2; }
    const dens = (w) => (s.dT * s.V1 + w) / (s.V1 + w);            // w cm³ su eklenince özkütle (azalan)
    let lo = 0, hi = 1e5;
    for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (dens(mid) > s.dH) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  },
  "fiz9-madde-alkol-su-hacim-azalmasi": (s) => {
    // kurgu 2: ters (% azalma); 3: hacimler + ölçülen son hacimden özkütle; 4: areometre özkütlesinden hacim kaybı; 5: katılan su hacmi
    const k = s.kurgu || 1;
    if (k === 2) { const V0 = s.ma / 0.8 + s.Vs; return (100 * (V0 - s.Vk)) / V0; }
    if (k === 3) return (0.8 * s.Va + s.Vw) / s.Vk;
    if (k === 4) return (s.ma / 0.8 + s.Vs) - (s.ma + s.Vs) / s.dk;
    if (k === 5) return s.Vk / (1 - s.c / 100) - s.Va;
    const vAlc = s.ma / 0.8, mW = s.Vs * 1, shrink = (vAlc + s.Vs) * (s.c / 100);
    return (s.ma + mW) / (vAlc + s.Vs - shrink);
  },
  "fiz9-madde-kum-tanecik-ozkutle": (s) => {
    // kurgu 2: gözeneklilik %; 3: nemli çakıl (kütle farkı → boşluk); 4: cam bilye son seviye; 5: boşluğu dolduracak su
    const k = s.kurgu || 1;
    if (k === 2) return (100 * (s.Vs - (s.Vt - s.Vk))) / s.Vk;
    if (k === 3) return s.m / (s.Vk - (s.M - s.m));
    if (k === 4) { const Vg = s.m / s.dg; return s.Vs + Vg; }
    if (k === 5) return s.Vk - s.m / s.dg;
    const above = s.Vt - s.Vk, inPores = s.Vs - above;             // kumun üstündeki ve boşluklardaki su
    return s.m / (s.Vk - inPores);
  },
  "fiz9-madde-iki-sivi-grafik-karisim": (s) => {
    // kurgu 2: eşit kütle; 3: ters (Y hacmi); 4: üç sıvı kütleler; 5: üç sıvı hacim oranları (eğimler grafikten)
    const k = s.kurgu || 1;
    if (k === 2) { const dX = s.mx / s.Vx, dY = s.my / s.Vy; return (2 * s.mE) / (s.mE / dX + s.mE / dY); }
    if (k === 3) { const dX = s.mx / s.Vx, dY = s.my / s.Vy; return (s.VA * (dX - s.D)) / (s.D - dY); }
    if (k === 4 || k === 5) {
      const d = [s.mx / s.V0, s.my / s.V0, s.mz / s.V0];
      if (k === 4) { const m = [s.mA, s.mB, s.mC]; return m.reduce((a, b) => a + b) / m.reduce((a, mi, i) => a + mi / d[i], 0); }
      const n = [s.nX, s.nY, s.nZ]; return n.reduce((a, ni, i) => a + ni * d[i], 0) / n.reduce((a, b) => a + b);
    }
    const rX = s.mx / s.Vx, rY = s.my / s.Vy;                       // grafikteki noktalardan
    return (s.mA + rY * s.VB) / (s.mA / rX + s.VB);
  },
  "fiz9-madde-dereceli-silindir-iki-sivi": (s) => {
    // kurgu 2: toplam kütle; 3: cıva–su–Y; 4: bilye özkütlesi; 5: iki tartım
    const k = s.kurgu || 1;
    if (k === 2) { const dB = s.b === 1 ? 1 : 1.26, dY = s.y === 1 ? 0.92 : 0.8; return s.m0 + dB * s.V1 + dY * (s.V2 - s.V1); }
    if (k === 3) return (s.M - s.m0 - 13.6 * s.VH - 1 * (s.V2 - s.VH)) / (s.V3 - s.V2);
    if (k === 4) return s.mb / (s.V3 - s.V2);
    if (k === 5) return (s.M2 - s.M1) / (s.V2 - s.V1);
    const dBot = s.b === 1 ? 1 : 1.26;
    return (s.M - s.m0 - dBot * s.V1) / (s.V2 - s.V1);
  },
  "fiz9-madde-kilcal-menisk-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) {                                                   // Jurin: h ∝ 1 / çap
        const h = (d) => 1 / d, oran = h(0.5) / h(1), d = [s.dK, s.dL, s.dM];
        const t1 = s.s1 === 1 ? Math.abs(oran - 2) < 1e-9 : Math.abs(oran - 0.5) < 1e-9;
        return [t1, s.q - 1 === d.indexOf(Math.min(...d)), s.s3 === 1];
      }
      if (k === 3) {                                                   // yüzey biçiminden ıslatma; çukur sayısı
        const r = [s.rK, s.rL, s.rM], cnt = r.reduce((a, b) => a + b, 0);
        return [(s.s1 === 1) === (r[s.q1 - 1] === 1), (s.s2 === 1) === (r[s.q2 - 1] === 1), (s.s3 === 1) === (cnt === 2)];
      }
      if (k === 4) return [(s.s1 === 1) === (s.hi === 1), s.s2 === 1, s.s3 === 1];   // h ∝ γ: seviyesi yüksek olanın gerilimi büyük
      if (k === 5) return [(s.s1 === 1) === (s.m === 1), s.s2 === 1, s.s3 === 1];    // parafin kaplı boruda seviye düşer
      const wets = (r) => r === 1;                                   // yükselen sıvı camı ıslatır, yüzeyi çukur
      return [(s.s1 === 1) === wets(s.rK), (s.s2 === 1) === wets(s.rL), s.s3 === 1];
    },
  },
  "fiz9-madde-donma-hacim-yargi": {
    statements: (s) => {
      if (s.kurgu === 2) {                                             // yüzen buz: batan hacim = m / d_su; erirken seviye sabit
        const claimSub = s.s1 === 1 ? s.m : s.m * 0.9;
        return [Math.abs(claimSub - s.m / 1) < 1e-9, s.s2 === 1, s.s3 === 1];
      }
      if (s.kurgu === 3) {                                             // kapalı kavanoz: buz hacmi m / 0.9 > iç hacim → çatlar
        const cracks = s.m / 0.9 > s.Vsh;
        return [(s.s1 === 1) === cracks, s.s2 === 1, s.s3 === 1];
      }
      if (s.kurgu === 4) {                                             // parafin büzülür: V·(1−c) ve özkütle artar
        const claim = s.s1 === 1 ? s.V * (1 - s.c / 100) : s.V * (1 + s.c / 100);
        return [Math.abs(claim - s.V * (1 - s.c / 100)) < 1e-9, s.s2 === 1, s.s3 === 1];
      }
      if (s.kurgu === 5) return [s.s1 === 1, s.s2 === 1, s.s3 === 1];
      const Vice = s.m / 0.9, inc = Vice - s.m;
      const t1 = s.a1 === 1 ? Math.abs((s.s1 ? Vice : s.m * 0.9) - Vice) < 1e-9
        : s.a1 === 2 ? (inc > 0) === (s.s1 === 1)
        : (Vice > s.Vsh) === (s.s1 === 1);
      const t3 = s.a3 === 1 ? s.s3 === 1 : s.a3 === 2 ? s.s3 === 1 : (inc > 0) === (s.s3 === 1);
      return [t1, s.s2 === 1, t3];
    },
  },
  "fiz9-madde-dereceli-silindir-siralama": {
    // kurgu 2: taşan su hacmi (vK); 3: dinamometre (G / (G − G') = d / d_su); 4: silindir okumaları; 5: kenar uzunluklarından hacim
    order: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) return { K: s.mK / s.vK, L: s.mL / s.vL, M: s.mM / s.vM };
      if (k === 3) return { K: s.aK / (s.aK - s.bK), L: s.aL / (s.aL - s.bL), M: s.aM / (s.aM - s.bM) };
      if (k === 5) return { K: s.mK / (s.aK * s.bK * s.cK), L: s.mL / (s.aL * s.bL * s.cL), M: s.mM / (s.aM * s.bM * s.cM) };
      return { K: s.mK / (s.sK - s.iK), L: s.mL / (s.sL - s.iL), M: s.mM / (s.sM - s.iM) };
    },
  },
  "fiz9-madde-karisim-ekleme-degisim": {
    changes: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) {                                                   // buharlaşma: tuz sabit, su azalır
        const M0 = s.mT + s.Vs, V1 = s.Vs - s.ev, M1 = s.mT + V1;
        return [[s.mT, s.mT], [M0 / s.Vs, M1 / V1], [s.mT / M0, s.mT / M1]];
      }
      if (k === 3) {                                                   // alaşım
        const dA = [8.9, 8.9, 11.3][s.p - 1], dB = [7.1, 7.3, 7.3][s.p - 1], T0 = s.VA + s.VB;
        let A = s.VA, B = s.VB;
        if (s.c === 1) A += s.a; else if (s.c === 2) B += s.a; else { const keep = (T0 - s.a) / T0; A *= keep; B *= keep; }
        return [[dA * s.VA + dB * s.VB, dA * A + dB * B], [(dA * s.VA + dB * s.VB) / T0, (dA * A + dB * B) / (A + B)], [s.VA / T0, A / (A + B)]];
      }
      if (k === 4) {                                                   // şerbet
        const ms1 = s.c === 1 ? s.ms + s.a : s.ms, Vw1 = s.c === 2 ? s.Vw + s.a : s.Vw;
        return [[s.ms + s.Vw, ms1 + Vw1], [(s.ms + s.Vw) / s.Vw, (ms1 + Vw1) / Vw1], [s.Vw / (s.ms + s.Vw), Vw1 / (ms1 + Vw1)]];
      }
      if (k === 5) {                                                   // ısıtma: hacim %e artar
        const M0 = s.dX * s.VX + s.dY * s.VY, V0 = s.VX + s.VY, V1 = V0 * (1 + s.e / 100);
        return [[M0, M0], [M0 / V0, M0 / V1], [(s.dX * s.VX) / M0, (s.dX * s.VX) / M0]];
      }
      let x = s.VX, y = s.VY;
      const st0 = [s.dX * x + s.dY * y, (s.dX * x + s.dY * y) / (x + y), x / (x + y)];
      if (s.c === 1) x += s.a; else if (s.c === 2) y += s.a; else if (s.c === 3) { x += s.aX; y += s.aY; }
      else { const keep = (s.VX + s.VY - s.a) / (s.VX + s.VY); x *= keep; y *= keep; }
      const st1 = [s.dX * x + s.dY * y, (s.dX * x + s.dY * y) / (x + y), x / (x + y)];
      return st0.map((v, i) => [v, st1[i]]);
    },
  },
  "yazili-madde-beton-kup-dayaniklilik": {
    // kurgu 2: kare kesitli kolonlar (boy h, hL); 3: ters (D oranı → kenar); 4: küreler (π = 3); 5: tahta bloklar (kütleden kenar)
    parts: {
      0: (s) => { const k = s.kurgu || 1;
        if (k === 2) return (s.mK * 1000) / (s.a * s.a * s.h);
        if (k === 3) return s.a * s.k;                                                  // D_K / D_L = b / a = k
        if (k === 4) return s.m / ((4 * 3 * s.r ** 3) / 3);
        if (k === 5) return s.mK / s.a ** 3;
        return s.mK / s.a ** 3; },
      1: (s) => { const k = s.kurgu || 1;
        if (k === 2) { const d = (s.mK * 1000) / (s.a * s.a * s.h); return (d * s.a * s.a * s.hL) / 1000; }
        if (k === 3) return (s.a * s.k / s.a) ** 3;                                       // hacim oranı
        if (k === 4) { const d = s.m / ((4 * 3 * s.r ** 3) / 3); return d * ((4 * 3 * s.rL ** 3) / 3); }
        if (k === 5) return s.a * Math.cbrt(s.mL / s.mK);                                  // kütle oranı = hacim oranı
        return (s.mK / s.a ** 3) * (s.k * s.a) ** 3; },
      2: (s) => { const k = s.kurgu || 1;
        if (k === 2) { const A = s.a * s.a; return (A / (A * s.h)) / (A / (A * s.hL)); }
        if (k === 3) return s.mK * (s.a * s.k / s.a) ** 3;
        if (k === 4) { const D = (r) => (3 * r * r) / ((4 * 3 * r ** 3) / 3); return D(s.r) / D(s.rL); }   // πr² / (4πr³/3)
        if (k === 5) { const b = s.a * Math.cbrt(s.mL / s.mK); return b / s.a; }
        return ((s.a ** 2) / (s.a ** 3)) / (((s.k * s.a) ** 2) / ((s.k * s.a) ** 3)); },
    },
  },
  // --- fizik bilimi ve ölçme, çeşitlendirme (fizik-bilim-gel.js): SI dönüşümleri, tablolar ---
  "fiz9-bilim-yagmur-cati-litre": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) return ((s.V / 1000) / (s.a * s.b)) * 1000;                      // h = V / A (m) → mm
    if (k === 4) return (s.a * s.b + s.c * s.d) * (s.h / 1000) * 1000;            // iki çatı, m³ → L
    if (k === 5) return s.a * s.b * (s.h / 1000);                                 // m³
    return s.a * s.b * (s.h / 1000) * 1000;                                       // m³ → L
  },
  "fiz9-bilim-dereceli-silindir-tas": (s) => {
    const M = [0, 10, 10, 20, 20, 50, 50, 100, 100][s.c], n = [0, 5, 2, 4, 5, 5, 2, 4, 5][s.c];
    const k = s.kurgu || 1, V = (j) => (j * M) / n;             // j bölmedeki okuma (mL)
    if (k === 2) return (V(s.j2) - V(s.j1)) / s.nb;              // bilyelerden biri
    if (k === 3) return V(s.j1) - V(s.j2);                       // çekilen su
    if (k === 4) return V(s.j2) - V(s.j1);                       // yağ katmanı
    if (k === 5) return s.m / (V(s.j2) - V(s.j1));               // özkütle
    return (s.dj * M) / n;                                                     // yükselen bölme sayısı × bölme değeri
  },
  "fiz9-bilim-nicelik-birim-yargi": {
    statements: (s) => {
      if ((s.kurgu || 1) > 1) {
        // kurgu 2-5: büyüklük adlarından (SI temel büyüklük kümesi, vektör kümesi) bağımsız karar
        const TEMEL = new Set(["Uzunluk", "Kütle", "Zaman", "Elektrik akımı", "Sıcaklık", "Madde miktarı", "Işık şiddeti"]);
        const VEKTOR = new Set(["Kuvvet", "Momentum", "Yer değiştirme", "İvme", "Hız", "Ağırlık", "Elektrik alan şiddeti", "Manyetik alan şiddeti", "Elektriksel kuvvet"]);
        const N = {
          2: { q1: ["Uzunluk", "Kuvvet", "Zaman", "Enerji", "Hız", "Kütle", "Basınç", "Güç"], q2: ["Kuvvet", "Güç", "Momentum", "Sürat", "Yer değiştirme", "Zaman", "İvme", "İş"] },
          3: { q1: ["Elektrik akımı", "Elektrik yükü", "Gerilim", "Direnç", "Kütle", "Güç", "Sığa", "Madde miktarı"], q2: ["Elektrik alan şiddeti", "Elektrik akımı", "Gerilim", "Manyetik alan şiddeti", "Elektrik yükü", "Elektriksel güç", "Elektriksel kuvvet", "Direnç"] },
          4: { q1: ["Sıcaklık", "Isı", "Özısı", "Madde miktarı", "Hacim", "Özkütle", "Kütle", "Basınç"], q2: ["Isı", "Sıcaklık", "Özkütle", "Hacim", "Basınç", "Ağırlık", "Kuvvet", "Kütle"] },
          5: { q1: ["Işık şiddeti", "Frekans", "Hız", "Zaman", "Uzunluk", "Güç", "Aydınlanma şiddeti", "Sıcaklık"], q2: ["Hız", "Frekans", "Güç", "Yer değiştirme", "Zaman", "Işık şiddeti", "İvme", "Enerji"] },
        }[s.kurgu];
        return [(s.s1 === 1) === TEMEL.has(N.q1[s.q1 - 1]), (s.s2 === 1) === VEKTOR.has(N.q2[s.q2 - 1]), s.s3 === 1];
      }
      const base = [true, false, true, true, false, false, true, false];         // kütle, ağırlık, sıcaklık, ışık şiddeti, yük, hız, madde miktarı, hacim
      const vec = [true, false, false, false, true, false, true, false];         // yer değiştirme, sürat, basınç, akım, ivme, enerji, ağırlık, yol
      return [base[s.q1 - 1] === (s.s1 === 1), vec[s.q2 - 1] === (s.s2 === 1), s.s3 === 1];
    },
  },
  "fiz9-bilim-birim-donusum-siralama": {
    order: (s) => {
      const F = { 1: [1000, 1, 0.01], 2: [1000, 1, 0.001], 3: [3600, 60, 1], 4: [1000, 1, 0.001], 5: [1000, 1, 0.001], 6: [1000, 1, 100], 7: [1, 1000, 0.001] }[s.kd];
      return { K: s.nK * F[s.uK - 1], L: s.nL * F[s.uL - 1], M: s.nM * F[s.uM - 1] };
    },
  },
  "yazili-bilim-degisken-alt-dal": { parts: { 2: (s) => [s.r1, s.r2, s.r3].reduce((a, x) => a + x, 0) / 3 } },
  // --- kütle çekim, çeşitlendirme (fizik-kutlecekim-gel.js): gerçek G ve kütlelerle, sayısal benzetimle ---
  "fiz12-kutle-cekim-gezegen-dusey-atis": (s) => {
    // Dünya: g = 10 m/s², R = 6,4·10⁶ m → M = g·R²/G ; X: a·M, b·R. Taşı küçük adımlarla uçur.
    const Gc = 6.674e-11, Re = 6.4e6, Me = (G * Re * Re) / Gc;
    const g = (Gc * s.a * Me) / (s.b * Re) ** 2;
    if (s.kurgu === 5) { let y = s.hh, v = 0, t = 0; const dt = 1e-5; while (y > 0) { v += g * dt; y -= v * dt; t += dt; } return Math.round(t * 100) / 100; }
    let y = 0, v = s.v0, t = 0, ym = 0; const dt = 1e-5;
    do { v -= g * dt; y += v * dt; t += dt; if (y > ym) ym = y; } while (y > 0);
    return s.kurgu === 4 ? Math.round(ym * 100) / 100 : Math.round(t * 100) / 100;
  },
  "fiz12-kutle-cekim-g-r-grafik": (s) => {
    // türdeş küre: kabuk teoremi — r içindeki kütle M·(r/R)³
    const Gc = 6.674e-11, R = s.R * 1000, M = (s.g0 * R * R) / Gc;
    const r = s.q ? R - s.hD * 1000 : R + s.hH * 1000;
    const Min = r < R ? M * (r / R) ** 3 : M;
    return (Gc * Min) / (r * r);
  },
  "fiz12-kutle-cekim-iki-uydu-yargi": {
    statements: (s) => {
      const Gc = 6.674e-11, R = 6.4e6, M = 6e24;
      const sat = (n, m) => { const r = n * R; return { v: Math.sqrt((Gc * M) / r), T: (2 * Math.PI * r) / Math.sqrt((Gc * M) / r), F: (Gc * M * m) / (r * r) }; };
      const K = sat(s.rK, s.mK), L = sat(s.rL, s.mL);
      const outer = s.u ? K : L, inner = s.u ? L : K;
      const ratio = outer.T / inner.T, shown = s.s2 ? Math.pow(s.n, 1.5) : s.n;
      return [s.s1 ? K.F > L.F : K.F < L.F, Math.abs(ratio - shown) < 1e-6 * shown, s.s3 ? K.v > L.v : K.v < L.v];
    },
  },
  "fiz12-kutle-cekim-robot-agirlik-siralama": {
    order: (s) => {
      const Gc = 6.674e-11, Me = 6e24, Re = 6.4e6, m = 50;
      const W = (a, b) => (Gc * a * Me * m) / (b * Re) ** 2;
      return { K: W(s.MK, s.RK), L: W(s.ML, s.RL), M: W(s.MM, s.RM) };
    },
  },
  "yazili-kutle-cekim-uydu-yorunge": { parts: {
    0: (s) => { const R = s.R * 1000, GM = s.g0 * R * R, r = R + s.h * 1000; return GM / (r * r); },
    1: (s) => { const R = s.R * 1000, GM = s.g0 * R * R, r = R + s.h * 1000; return Math.sqrt(GM / r) / 1000; },
    2: (s) => { const R = s.R * 1000, GM = s.g0 * R * R, r = R + s.h * 1000; return (2 * 3 * r) / Math.sqrt(GM / r) / 60; },
  } },
  // --- basit harmonik hareket, çeşitlendirme (fizik-bhh-gel.js): sayısal tümleme ve gerçek π ile oranlar ---
  "fiz12-bhh-ilk-hiz-genlik-vmaks": (s) => {
    // hareket denklemini küçük adımlarla çöz (yarı kapalı Euler); kurgu 3: en büyük sürat verilmiş → ilk sürat ikiye bölmeyle; 4: genlik; 5: sarkaç (ω² = g/L)
    const w2 = s.kurgu === 5 ? G / s.L : s.k / s.m;
    const sim = (x0, v0) => { let x = x0, v = v0, vmax = 0, xmax = Math.abs(x0); const dt = 1e-5, Tp = 2 * Math.PI / Math.sqrt(w2);
      for (let t = 0; t < 1.2 * Tp; t += dt) { v += -w2 * x * dt; x += v * dt; vmax = Math.max(vmax, Math.abs(v)); xmax = Math.max(xmax, Math.abs(x)); } return [vmax, xmax]; };
    if (s.kurgu === 3) { let lo = 0, hi = 20; for (let i = 0; i < 60; i++) { const v0 = (lo + hi) / 2; if (sim(s.x / 100, v0)[0] < s.vm) lo = v0; else hi = v0; } return Math.round(((lo + hi) / 2) * 100) / 100; }
    const r = sim(s.x / 100, s.v0);
    if (s.kurgu === 4) return Math.round(r[1] * 1000) / 10;
    return s.kurgu === 5 ? Math.round(r[0] * 1000) / 1000 : Math.round(r[0] * 100) / 100;
  },
  "fiz12-bhh-xt-grafik-vmaks-amaks": (s) => {
    // Her kurguda hareket x(t) = A·cos(ωt) (π = 3 için ω = 6/T) gibi kurulur; en büyük hız/ivme örnekleme + sonlu farkla ölçülür
    const peak = (fn, T) => { let m = 0; for (let i = 0; i <= 4000; i++) m = Math.max(m, Math.abs(fn((i / 4000) * T))); return m; };
    const wOf = (T) => 6 / T, xOf = (A, w) => (t) => A * Math.cos(w * t);
    const d1 = (x) => (t) => (x(t + 1e-6) - x(t - 1e-6)) / 2e-6, d2 = (x) => (t) => (x(t + 1e-4) - 2 * x(t) + x(t - 1e-4)) / 1e-8;
    const solveA = (target, T, kind) => { let lo = 1e-6, hi = 1e6; for (let i = 0; i < 200; i++) { const A = (lo + hi) / 2, x = xOf(A, wOf(T)); const val = peak(kind === "v" ? d1(x) : d2(x), T); if (val < target) lo = A; else hi = A; } return (lo + hi) / 2; };
    if (s.kurgu === 2 || s.kurgu === 3) {   // v–t ya da a–t grafiğinde tepe değeri verilmiş; ilk sıfır geçişi T/4
      const T = 4 * s.t1;
      const A = s.kurgu === 2 ? solveA(s.V, T, "v") : solveA(s.a0 * 100, T, "a");           // cm
      const x = xOf(A, wOf(T));
      if (s.kurgu === 2) return s.q ? peak(d2(x), T) / 100 : A;                               // q=1: en büyük ivme (m/s²), q=0: genlik (cm)
      return s.q ? A : peak(d1(x), T);                                                        // q=1: genlik (cm), q=0: en büyük hız (cm/s)
    }
    const T = s.kurgu === 5 ? s.tau / s.n : 4 * s.t1, x = xOf(s.A, wOf(T));
    return s.q ? peak(d2(x), T) / 100 : peak(d1(x), T);                                       // x(t) = A cos ya da sin: tepe değerler aynıdır
  },
  "fiz12-bhh-sarkac-boy-kutle-asansor-yargi": {
    statements: (s) => {
      const per = (L, g) => (g > 0 ? 6 * Math.sqrt(L / g) : Infinity);         // 2π ≈ 6
      if (s.kurgu === 2) {   // Ay (g/6), boyu değiştirerek aynı periyot, yörüngedeki istasyon (g_eş = 0)
        const gM = G / 6, claim1 = s.s1 ? Math.sqrt(6) * s.T0 : 6 * s.T0, Lnew = s.s2 ? s.L / 6 : 6 * s.L;
        const t3 = s.e === 3 ? !Number.isFinite(per(s.L, 0)) : Math.abs(per(s.L, 0) - (s.e === 1 ? s.T0 / 2 : 2 * s.T0)) < 1e-9;
        return [Math.abs(per(s.L, gM) - claim1) < 1e-9, Math.abs(per(Lnew, gM) - s.T0) < 1e-9, t3];
      }
      if (s.kurgu === 3) {   // a = 7,5 m/s² yatay ivmeli vagon: g_eş = √(g² + a²), denge açısı atan(a/g)
        const a = 7.5, geff = Math.hypot(G, a), th = (Math.atan(a / G) * 180) / Math.PI, ae = s.e === 3 ? 0 : a, ge = Math.hypot(G, ae);
        return [Math.abs(th - (s.s1 ? 37 : 53)) < 0.5, s.s2 ? per(s.L, geff) < s.T0 - 1e-9 : per(s.L, geff) > s.T0 + 1e-9, Math.abs(per(s.L, ge) - s.T0) < 1e-9];
      }
      if (s.kurgu === 4) {   // saat sarkacı: periyot kısalırsa ileri, uzarsa geri
        const T = per(s.L, G), gg = s.e === 3 ? 9.95 : s.e === 1 ? 10.05 : G;
        return [s.s1 ? per(0.5 * s.L, G) < T : per(0.5 * s.L, G) > T, s.s2 ? per(1.01 * s.L, G) > T : per(1.01 * s.L, G) < T, per(s.L, gg) > T + 1e-12];
      }
      if (s.kurgu === 5) {   // yay–kütle periyodu g'den bağımsız (sayısal tümleme); sarkaç g_eş = 0'da salınmaz
        const spring = (g) => { const m = 1, k = 100; let x = (m * g) / k + 0.05, v = 0, t = 0; const dt = 1e-5; for (; ;) { const a = g - (k / m) * x; const v2 = v + a * dt; x += v2 * dt; if (v < 0 && v2 >= 0) return 2 * t; v = v2; t += dt; if (t > 5) return NaN; } };
        const pend = (m) => { let th = 0.05, w = 0, t = 0; const dt = 1e-5; for (; ;) { const a = (-m * G * Math.sin(th)) / m / s.L; const w2 = w + a * dt; th += w2 * dt; if (w < 0 && w2 >= 0) return 2 * t; w = w2; t += dt; if (t > 20) return NaN; } };
        const sp1 = spring(G), sp2 = spring(G / 6), spFree = spring(0), pendFree = per(s.L, 0);
        const springOsc = Number.isFinite(spFree), pendOsc = Number.isFinite(pendFree);
        const t3 = s.e === 3 ? springOsc && !pendOsc : s.e === 1 ? springOsc && pendOsc : !springOsc && !pendOsc;
        return [s.s1 ? Math.abs(sp1 - sp2) < 3e-3 : sp2 > sp1 + 3e-3, s.s2 ? Math.abs(pend(1) - pend(3)) < 3e-3 : pend(3) > pend(1) + 3e-3, t3];
      }
      const T0 = per(s.L, G), a = s.e === 3 ? 2 : s.e === 1 ? -2 : 0;      // yukarı yönlü ivme (+)
      const shown1 = s.s1 ? Math.sqrt(s.n) * s.T0 : s.n * s.T0, shown2 = s.s2 ? s.T0 : Math.sqrt(s.k) * s.T0;
      return [Math.abs(per(s.n * s.L, G) - shown1) < 1e-9, Math.abs(per(s.L, G) - shown2) < 1e-9, per(s.L, G + a) < s.T0 - 1e-9];
    },
  },
  "fiz12-bhh-yay-sarkac-periyot-siralama": {
    order: (s) => {
      const spring = (m, k) => 2 * Math.PI * Math.sqrt(m / k), pend = (l, g = G) => 2 * Math.PI * Math.sqrt(l / g);
      if (s.kurgu === 2) {   // seri: 1/k_eş = Σ1/k; paralel: k_eş = Σk
        const keq = (ks, par) => (par ? ks.reduce((a, b) => a + b, 0) : 1 / ks.reduce((a, b) => a + 1 / b, 0));
        return { K: spring(s.mK, s.k), L: spring(s.mL, keq([s.k, s.k], 0)), M: spring(s.mM, keq([s.k, s.k], 1)) };
      }
      if (s.kurgu === 3) return { K: pend(s.lK, G), L: pend(s.lL, 1.6), M: pend(s.lM, 3.7) };
      if (s.kurgu === 4) return { K: pend(s.lK, G), L: pend(s.lL, G + s.a1), M: pend(s.lM, G - s.a2) };   // yukarı ivme: g + a, aşağı: g − a
      if (s.kurgu === 5) return { K: spring(s.mK, s.kK), L: spring(s.mL, s.kL), M: pend(s.lM, 3.7) };
      return { K: spring(s.mK, s.kK), L: pend(s.lL), M: s.tM ? pend(s.lM) : spring(s.mM, s.kM) };
    },
  },
  "yazili-bhh-dusey-yay-ay": { parts: {
    // kurgu 1: düşey yay (denge uzaması x0); 2: yatay yay (k = m·ω²); 3: U borusu (ω² = 2g/L); 4: düşey tabla; 5: sarkaç
    0: (s) => s.kurgu === 2 ? 2 * 3 * Math.sqrt(s.m / (s.m * s.w * s.w)) : s.kurgu === 3 ? (2 * 3) / Math.sqrt((2 * G) / s.Lc) : s.kurgu === 4 ? (2 * 3) / s.Tt : s.kurgu === 5 ? 2 * 3 * Math.sqrt(s.L / G) : (s.m * G) / (s.x0 / 100),
    1: (s) => s.kurgu === 2 ? Math.sqrt((s.m * s.w * s.w) / s.m) * (s.A / 100) : s.kurgu === 3 ? Math.sqrt((2 * G) / s.Lc) * (s.A / 100) : s.kurgu === 4 ? ((2 * 3) / s.Tt) ** 2 * (s.A / 100) : s.kurgu === 5 ? Math.sqrt(G / s.L) * (s.A / 100) : 2 * 3 * Math.sqrt(s.m / ((s.m * G) / (s.x0 / 100))),
    2: (s) => s.kurgu === 2 ? 0.5 * s.m * (Math.sqrt((s.m * s.w * s.w) / s.m) * (s.A / 100)) ** 2 : s.kurgu === 3 ? ((2 * G) / s.Lc) * (s.A / 100) : s.kurgu === 4 ? G / ((2 * 3) / s.Tt) ** 2 * 100 : s.kurgu === 5 ? (G / s.L) * (s.A / 100) : (s.A / 100) * Math.sqrt(((s.m * G) / (s.x0 / 100)) / s.m),
  } },
  // --- atom fiziği, çeşitlendirme (fizik-atom-gel.js): düzey enerjileri tablosu, üstel bozunma, çift sayımı ---
  "fiz12-atom-hidrojen-foton-fotoelektrik": (s) => {
    const En = (n) => -13.6 / (n * n);
    return En(s.a) - En(s.b) - s.W;
  },
  "fiz12-atom-yari-omur-grafik": (s) => {
    // grafikteki noktadan yarı ömür: m = N0·e^(−λt) → λ = ln(N0/Nj)/tj
    const lam = Math.log(s.N0 / s.Nj) / s.tj;
    return s.N0 * Math.exp(-lam * s.t2);
  },
  "fiz12-atom-foton-elektron-uyarma-yargi": {
    statements: (s) => {
      const En = (n) => -13.6 / (n * n), ex = [2, 3, 4, 5, 6, 7].map((n) => En(n) - En(1));
      // tabloda verilen yuvarlanmış düzey enerjileriyle (−1,51; −0,85; −0,54) karşılaştır
      const shown = [10.2, 12.09, 12.75, 13.06];
      const photon = shown.some((x) => Math.abs(x - s.Ef) < 1e-9) || s.Ef >= 13.6;
      const electron = s.Ee >= Math.min(...ex) - 1e-9;
      let pairs = 0; for (let u = 2; u <= s.a; u++) for (let l = 1; l < u; l++) pairs++;
      const shownLines = s.s3 ? (s.a * (s.a - 1)) / 2 : s.a - 1;
      return [photon && ex.some((x) => Math.abs(x - s.Ef) < 0.02), electron, shownLines === pairs];
    },
  },
  "fiz12-atom-hidrojen-gecis-dalgaboyu-siralama": {
    order: (s) => {
      const lam = (u, l) => 1240 / ((-13.6 / (u * u)) - (-13.6 / (l * l)));
      return { K: lam(s.pKu, s.pKl), L: lam(s.pLu, s.pLl), M: lam(s.pMu, s.pMl) };
    },
  },
  "yazili-atom-enerji-duzeyleri": { parts: {
    0: (s) => 0 - s.E1,
    1: (s) => s.E3 - s.E2,
    2: (s) => 1240 / (s.E3 - s.E2),
    4: (s) => { const lv = [s.E1, s.E2, s.E3, s.E4]; let n = 1; for (let i = 1; i < 4; i++) if (s.Ee >= lv[i] - s.E1 - 1e-9) n = i + 1; return n; },
  } },
  // --- modern fizik, çeşitlendirme (fizik-modern-gel.js): SI birimleriyle (h, c, e) foton enerjileri ---
  "fiz12-modern-dalgaboyu-durdurma-gerilimi": (s) => {
    const hc = 1240e-9, Ef = (l) => hc / (l * 1e-9);      // eV (h·c = 1240 eV·nm)
    const k = s.kurgu || 1;
    // kurgu 2: V₂'den λ₂ · 3: iki ölçümün tutarlı W'si · 4: V₂/V₁ (W bilinen) · 5: iki noktadan W (eğim h/e bilinmiyor)
    if (k === 2) { const W = Ef(s.lam1) - s.V1; return (hc / (W + s.V2)) / 1e-9; }
    if (k === 3) { const W1 = Ef(s.lam1) - s.V1, W2 = Ef(s.lam2) - s.V2; return Math.abs(W1 - W2) < 1e-6 ? W1 : NaN; }
    if (k === 4) return (Ef(s.lam2) - s.W) / (Ef(s.lam1) - s.W);
    if (k === 5) { const a = (s.V2 - s.V1) / (s.f2 - s.f1); return a * s.f1 - s.V1; }
    const W = Ef(s.lam1) - s.V1;
    return Ef(s.lam2) - W;
  },
  "fiz12-modern-fotosel-iv-grafik-dalgaboyu": (s) => {
    // kurgu 2 güç ∝ doyma akımı (aynı foton enerjisi) · 3 B'nin eşik dalga boyu · 4 en büyük sürat (×10⁵ m/s) · 5 saniyedeki foton sayısı (×10¹⁴)
    const kg = s.kurgu || 1, e = 1.6e-19;
    if (kg === 2) { const eta = 0.02, Eph = (2 + s.V0) * e, Nk = (s.IK * 1e-6) / (e * eta), Nl = (s.IL * 1e-6) / (e * eta); return (s.PK / (Nk * Eph)) * Nl * Eph; }
    if (kg === 3) return 1240 / (1240 / s.lam - s.VB);
    if (kg === 4) return Math.sqrt((2 * e * s.V0) / 9.1e-31) / 1e5;
    if (kg === 5) return ((s.Is * 1e-6) / e / (s.q / 100)) / 1e14;
    const W = 1240 / s.lK - s.VK;
    return 1240 / (W + s.VL);
  },
  "fiz12-modern-fotoelektrik-siddet-esik-yargi": {
    statements: (s) => {
      const kg = s.kurgu || 1, Ef = (l) => 1240 / l;
      // kurgu 2 durdurma gerilimi (V = E_k/e), doyma akımı ∝ N, dalga boyu · 3 W = hc/λ₀ · 4 W = E − e·V₀ · 5 E < W: elektron yok (süre/şiddet etkisiz)
      if (kg === 2) { const V = (l) => Ef(l) - s.W, shownV = s.s1 ? Math.round(V(s.lam) * 10) / 10 : Math.round(Ef(s.lam) * 10) / 10; return [Math.abs(shownV - V(s.lam)) < 0.051 && Math.abs(V(s.lam) - Ef(s.lam)) > 0.1, s.s2 === 1, V(s.lam2) > V(s.lam)]; }
      if (kg === 3) { const W = Ef(s.lam0), shownW = s.s1 ? Math.round(W * 100) / 100 : Math.round(Ef(s.lam) * 100) / 100; return [Math.abs(shownW - W) < 0.0051, s.s2 === 1, Ef(s.lam2) > W]; }
      if (kg === 4) { const W = Ef(s.lam) - s.V0, shownW = s.s1 ? Math.round(W * 10) / 10 : Math.round((Ef(s.lam) + s.V0) * 10) / 10; return [Math.abs(shownW - W) < 0.051, s.s2 === 1, Ef(s.lam) > s.W2]; }
      if (kg === 5) return [s.s1 === 1, s.s2 === 1, Ef(s.lam2) > s.W];
      const E = 1240 / s.lam, Kmax = E - s.W, shown = s.s1 ? Math.round(Kmax * 10) / 10 : Math.round(E * 10) / 10;
      const Kafter = E - s.W;      // şiddet foton enerjisini değiştirmez
      return [Math.abs(shown - Kmax) < 0.051 && Math.abs(Kmax - E) > 0.1, s.s2 ? Math.abs(Kafter - Kmax) < 1e-12 : Math.abs(Kafter - s.k * Kmax) < 1e-12, 1240 / s.lam2 > s.W];
    },
  },
  "fiz12-modern-durdurma-gerilimi-siralama": {
    order: (s) => {
      // soru h·c = 1240 eV·nm verir: foton enerjisi joule üzerinden (1 eV = 1,6·10⁻¹⁹ J), gerilim = enerji / e
      const e = 1.6e-19, hc = 1240 * e * 1e-9;
      const V = (l, W) => (hc / (l * 1e-9) - W * e) / e;
      const k = s.kurgu || 1;
      // kurgu 2: aynı W · 3: aynı λ, farklı W · 4: doyma akımı ∝ saniyedeki foton sayısı P/E (her foton W'den büyük) · 5: W = hc/λ₀
      if (k === 2) return { K: V(s.lK, s.W), L: V(s.lL, s.W), M: V(s.lM, s.W) };
      if (k === 3) return { K: V(s.lam, s.WK), L: V(s.lam, s.WL), M: V(s.lam, s.WM) };
      if (k === 4) { const N = (P, l) => (hc / (l * 1e-9) > s.W * e ? (P * 1e-3) / (hc / (l * 1e-9)) : 0); return { K: N(s.PK, s.lK) * 1e19, L: N(s.PL, s.lL) * 1e19, M: N(s.PM, s.lM) * 1e19 }; }
      if (k === 5) { const W0 = (l0) => hc / (l0 * 1e-9) / e; return { K: V(s.lam, W0(s.zK)), L: V(s.lam, W0(s.zL)), M: V(s.lam, W0(s.zM)) }; }
      return { K: V(s.lK, s.WK), L: V(s.lL, s.WL), M: V(s.lM, s.WM) };
    },
  },
  "yazili-modern-fotoselli-kapi": { parts: (() => {
    const e = 1.6e-19, E = (l) => 1240 / l;
    const ana = { 0: (s) => E(s.lam), 1: (s) => E(s.lam) - s.W, 2: (s) => (s.P * 1e-3) / (E(s.lam) * e) / 1e15 };
    // kurgu 2 alarm: V0 = E − W; I = (P/E)·(q/100)·e (µA) · 3 sokak lambası: W = hc/λ₀, E_k, v = √(2E_k/m) (×10⁵ m/s)
    // kurgu 4 konveyör: E; W = E − eV₀; λ₀ = hc/W · 5 UV dedektör: E; E_k; N = P(µW)/E (×10¹²)
    const k2 = { 0: (s) => E(s.lam), 1: (s) => E(s.lam) - s.W, 2: (s) => ((s.P * 1e-3) / (E(s.lam) * e)) * (s.q / 100) * e * 1e6 };
    const k3 = { 0: (s) => E(s.lam0), 1: (s) => E(s.lam) - E(s.lam0), 2: (s) => Math.sqrt((2 * (E(s.lam) - E(s.lam0)) * e) / 9.1e-31) / 1e5 };
    const k4 = { 0: (s) => E(s.lam), 1: (s) => E(s.lam) - s.V0, 2: (s) => 1240 / (E(s.lam) - s.V0) };
    const k5 = { 0: (s) => E(s.lam), 1: (s) => E(s.lam) - s.W, 2: (s) => (s.P * 1e-6) / (E(s.lam) * e) / 1e12 };
    const tbl = [ana, k2, k3, k4, k5], out = {};
    for (let i = 0; i < 3; i++) out[i] = (s) => tbl[(s.kurgu || 1) - 1][i](s);
    return out;
  })() },
  // --- tork ve denge, çeşitlendirme (fizik-tork-gel.js): vektörel tork (r × F), şerit tümleme, 2×2 denge ---
  "fiz12-tork-menteseli-cubuk-egik-ip": (s) => {
    // menteşe orijinde, çubuk +x boyunca; ip uçtan duvara (yukarı-geri): yön (−cosθ, sinθ). z-torkların toplamı = 0
    const sn = SIN[s.th], cs = COS[s.th];
    const tz = (x, Fx, Fy) => x * Fy - 0 * Fx;
    const loads = tz(s.L / 2, 0, -s.P) + tz(s.x, 0, -s.G);
    const perUnitT = tz(s.L, -cs, sn);
    return -loads / perUnitT;
  },
  "fiz12-tork-delikli-levha-kutle-merkezi": (s) => {
    // levhayı ince düşey şeritlere böl; her şeridin kütlesi = dolu yükseklik
    const n = 4000, w = s.a / n; let M = 0, Mx = 0;
    for (let i = 0; i < n; i++) { const x = (i + 0.5) * w; const hole = x > s.hx && x < s.hx + s.b ? s.b : 0; const m = (s.a - hole) * w; M += m; Mx += m * x; }
    const xcm = (Mx / M) * s.c, k = s.kurgu || 1;
    if (k === 1) return xcm;
    // alan-ağırlıklı (kütle merkezi = (A·x_A − B·x_B)/(A − B)) yerine yatay/düşey şerit toplamı: y için hy kullan
    let My = 0, Mt = 0; for (let i = 0; i < n; i++) { const y = (i + 0.5) * w; const hole = y > s.hy && y < s.hy + s.b ? s.b : 0; const m = (s.a - hole) * w; Mt += m; My += m * y; }
    const ycm = (My / Mt) * s.c;
    if (k === 2) return ycm;
    if (k === 3) return Math.abs((s.c * s.a) / 2 - xcm);
    if (k === 4) return s.c * s.a - xcm;
    return Math.hypot(xcm, ycm);
  },
  "fiz12-tork-asili-cubuk-yargi": {
    statements: (s) => {
      // bilinmeyenler T ve x: ΣF = 0, Σtork(sol uç) = 0
      const T = s.P + s.G1 + s.G2, x = (s.P * s.L / 2 + s.G2 * s.L) / T;
      const shownT = s.s1 ? s.P + s.G1 + s.G2 : s.G1 + s.G2, shownX = s.s2 ? s.x : s.xw;
      const heavyLeft = s.G1 > s.G2, cmLeft = x < s.L / 2 - 1e-9, cmMid = Math.abs(x - s.L / 2) < 1e-9;
      const k = s.kurgu || 1, eq = (a, b) => Math.abs(a - b) < 1e-9, xOf = (P, G1, G2) => (P * s.L / 2 + G2 * s.L) / (P + G1 + G2);
      if (k === 2) {
        const tm = (s.G2 * s.L) / 2 - (s.G1 * s.L) / 2; // ip ortadaysa net tork
        return [eq(s.s1 ? s.P : s.P / 2, T - s.G1 - s.G2), eq(s.s2 ? s.L - s.x : s.L - s.xw, s.L - x), s.s3 ? Math.abs(tm) > 1e-9 : Math.abs(tm) < 1e-9];
      }
      if (k === 3) {
        const x2 = xOf(s.P, s.G1, s.G2 + 10), x3 = xOf(s.P + 10, s.G1, s.G2), d0 = Math.abs(x - s.L / 2), d3 = Math.abs(x3 - s.L / 2);
        return [eq(s.s1 ? Math.abs(s.x - s.L / 2) : Math.abs(s.xw - s.L / 2), d0), s.s2 ? x2 > x : x2 < x, s.s3 ? d3 < d0 : d3 > d0];
      }
      if (k === 4) {
        const xs = xOf(s.P, s.G2, s.G1); // yükler yer değiştirdi
        return [eq(s.s1 ? s.P : s.P / 2, s.P), eq(s.s2 ? s.x : s.L - s.x, x), s.s3 ? eq(xs, s.L - x) : eq(xs, x)];
      }
      if (k === 5) {
        const net = s.G1 * -x + s.P * (s.L / 2 - x) + s.G2 * (s.L - x); // üç ağırlığın ipe göre toplam torku
        return [eq(s.s1 ? s.G1 * s.x : (s.G1 * s.L) / 2, s.G1 * x), eq(s.s2 ? s.P * Math.abs(s.L / 2 - s.x) : (s.P * s.L) / 2, s.P * Math.abs(s.L / 2 - x)), s.s3 ? Math.abs(net) < 1e-9 : eq(net, s.G2 * (s.L - x) - s.G1 * x)];
      }
      return [Math.abs(shownT - T) < 1e-9, Math.abs(shownX - x) < 1e-9, s.s3 ? !cmMid && heavyLeft === cmLeft : cmMid];
    },
  },
  "fiz12-tork-tahta-tasma-siralama": {
    order: (s) => {
      // taşma uzunluğunu küçük adımlarla artır; masa kenarına göre net tork devirmeye dönünce dur
      const d = (L, P, G) => { let x = 0; const h = 1e-5; while (G * x <= P * (L / 2 - x)) x += h; return x - h / 2; };
      const k = s.kurgu || 1, r4 = (x) => Math.round(x * 1e4) / 1e4;
      if (k === 2) return { K: r4(s.LK - d(s.LK, s.PK, s.GK)), L: r4(s.LL - d(s.LL, s.PL, s.GL)), M: r4(s.LM - d(s.LM, s.PM, s.GM)) }; // platformda kalan boy
      if (k === 3) return { K: s.PK + s.GK, L: s.PL + s.GL, M: s.PM + s.GM }; // ΣF = 0
      if (k === 5) { const t = (L, P, G) => r4((G * P * L) / (2 * (P + G))); return { K: t(s.LK, s.PK, s.GK), L: t(s.LL, s.PL, s.GL), M: t(s.LM, s.PM, s.GM) }; } // yükün torku (kapalı form: eşitlikler tam çıksın)
      if (k === 4) { // verilen taşmada G·e = P·(L/2 − e): G'yi eşik taramasıyla bul
        const g = (L, P, e) => { let lo = 0, hi = 1e5; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (m * e <= P * (L / 2 - e)) lo = m; else hi = m; } return r4(lo); };
        return { K: g(s.LK, s.PK, s.eK), L: g(s.LL, s.PL, s.eL), M: g(s.LM, s.PM, s.eM) };
      }
      return { K: Math.round(d(s.LK, s.PK, s.GK) * 1e4) / 1e4, L: Math.round(d(s.LL, s.PL, s.GL) * 1e4) / 1e4, M: Math.round(d(s.LM, s.PM, s.GM) * 1e4) / 1e4 };
    },
  },
  "yazili-tork-el-arabasi": { parts: {
    // k1 el arabası (G, d1, d2 → F); k2 ters (F → G); k3 fındıkkıran (F, d1, d2 → Fk, mafsal tepkisi); k4 iki taşıyıcı (G, a, b); k5 ters (F → d1)
    0: (s) => { const k = s.kurgu || 1; return k === 4 ? s.G * s.b : k > 1 ? s.F * s.d2 : s.G * s.d1; },
    1: (s) => { const k = s.kurgu || 1; return k === 2 ? (s.F * s.d2) / s.d1 : k === 3 ? (s.F * s.d2) / s.d1 : k === 4 ? (s.G * s.b) / (s.a + s.b) : k === 5 ? (s.F * s.d2) / s.G : (s.G * s.d1) / s.d2; },
    2: (s) => { const k = s.kurgu || 1; return k === 2 ? (s.F * s.d2) / s.d1 - s.F : k === 3 ? (s.F * s.d2) / s.d1 - s.F : k === 4 ? s.G - (s.G * s.b) / (s.a + s.b) : k === 5 ? s.G - s.F : s.G - (s.G * s.d1) / s.d2; },
  } },
  // --- manyetizma, çeşitlendirme (fizik-manyetizma-gel.js): vektörel alanlar (Biot–Savart yönleri), F = I·L × B ---
  "fiz11-manyetizma-makara-icinde-tel-kuvvet": (s) => {
    // kurgu 2: telin akımı (F verilir), 3: makara akımı, 4: tel eksenle 30°, 5: sarım yoğunluğu (sarım/cm)
    const k = s.kurgu || 1, mu0 = 4 * 3 * 1e-7, n = k === 5 ? s.n * 100 : s.N / (s.l / 100), B = mu0 * n * s.I1;
    // tel x ekseninde, B z ekseninde: |I·L × B|
    const th = k === 4 ? Math.PI / 6 : Math.PI / 2;
    const Lv = [(s.Lw / 100) * Math.sin(th), 0, (s.Lw / 100) * Math.cos(th)], Bv = [0, 0, B];
    const c = [Lv[1] * Bv[2] - Lv[2] * Bv[1], Lv[2] * Bv[0] - Lv[0] * Bv[2], Lv[0] * Bv[1] - Lv[1] * Bv[0]];
    if (k === 2) return (s.F / 1000) / Math.hypot(...c);
    if (k === 3) { const Bn = (s.F / 1000) / (s.I2 * s.Lw / 100); return Bn / (mu0 * n); }
    return Math.hypot(...c) * s.I2 * 1000;
  },
  "fiz11-manyetizma-iki-tel-bileske-alan": (s) => {
    // teller z ekseni boyunca, K x = 0'da (+z akım), L x = d'de (aynı yönse +z); dB = (μ0 I / 2πr)·(ẑ × r̂)
    const field = (xw, I, xp) => { const r = (xp - xw) / 100; return [0, (2e-7 * I) / r, 0]; };   // ẑ × x̂ = ŷ, işaret r ile gelir
    const xp = s.q ? s.d + s.x : s.x;
    const k = s.kurgu || 1;
    // z ekseni boyunca akım işaretli: +z = ⊙ ; konumdaki bileşke y bileşeni (μT)
    const net = (x, I1, I2, d) => { const a = field(0, I1, x)[1], b = field(d, I2, x)[1]; return (a + b) * 1e6; };
    if (k === 2 || k === 5) {
      // alanın sıfır olduğu noktayı işaret değişimiyle (ikiye bölme) bul: k=2 zıt akımlar, L'nin ötesi; k=5 aynı yönlü, teller arası
      const I2 = k === 2 ? -s.I2 : s.I2;
      let lo = k === 2 ? s.d + 1e-9 : 1e-9, hi = k === 2 ? s.d + 1000 : s.d - 1e-9;
      const flo = Math.sign(net(lo, s.I1, I2, s.d));
      for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (Math.sign(net(mid, s.I1, I2, s.d)) === flo) lo = mid; else hi = mid; }
      return k === 2 ? lo - s.d : lo;
    }
    if (k === 3) {
      // P başlangıçta; K (r1, 0), L (0, r2); B = (μ0 I / 2π r)·(ẑ × r̂), r̂ telden P'ye
      const vec = (wx, wy, I) => { const rx = -wx / 100, ry = -wy / 100, r = Math.hypot(rx, ry), m = (2e-7 * I) / r; return [-m * ry / r, m * rx / r]; };
      const a = vec(s.r1, 0, s.I1), b = vec(0, s.r2, -s.I2);
      return Math.hypot(a[0] + b[0], a[1] + b[1]) * 1e6;
    }
    if (k === 4) {
      // K ⊙ (+z), L ⊗ (−z); P teller arasında, K'den x. Bileşke Bn verilir; I2 doğrusal denklemden
      const bK = field(0, s.I1, s.x)[1] * 1e6, bLperA = field(s.d, -1, s.x)[1] * 1e6;
      return (s.Bn - bK) / bLperA;
    }
    const B1 = field(0, s.I1, xp), B2 = field(s.d, s.sm ? s.I2 : -s.I2, xp);
    return Math.abs(B1[1] + B2[1]) * 1e6;
  },
  "fiz11-manyetizma-faraday-lenz-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) {
        // x ekseni mıknatıstan bobine; N yüzü bobine dönükse bobindeki alan +x. Akı değişimi işareti → indüklenen alan = −işaret. Yakın uç (−x tarafı) N: indüklenen alan −x
        const Bsign = s.pole ? 1 : -1, dBdt = Bsign * (s.ap ? 1 : -1), indX = -Math.sign(dBdt), nearN = indX < 0;
        return [s.s1 ? nearN : !nearN, !!s.s2, !!s.s3];
      }
      if (k === 3) {
        const emf = s.B * s.L * s.v, I = emf / s.R, F = s.B * I * s.L, I2 = (s.B * s.L * 2 * s.v) / s.R;
        return [Math.abs((s.s1 ? emf : I) - emf) < 1e-9, Math.abs((s.s2 ? F : emf) - F) < 1e-9, s.s3 ? Math.abs(I2 / I - 2) < 1e-9 : Math.abs(I2 / I - 4) < 1e-9];
      }
      if (k === 4) {
        // sayfadan dışarı +z; Bz işaretli, alan akısı Φ = Bz·A (A cm² → m²); emk = −dΦ/dt (normal +z: +, saatin tersi); saat yönü ⇔ emk < 0
        const Bz = s.Bdir ? -s.B : s.B, dA = (s.A2 - s.A1) / 1e4, emfz = -(Bz * dA) / s.dt, clockwise = emfz < 0;
        const mag = (Math.abs(Bz * dA) / s.dt) * 1000;
        return [s.s1 ? clockwise : !clockwise, Math.abs((s.s2 ? mag : (s.B * s.Ahi) / (10 * s.dt)) - mag) < 1e-9, !!s.s3];
      }
      if (k === 5) {
        const phi = (B) => s.N * B * (s.A / 1e4), e1 = Math.abs(phi(s.B2) - phi(s.B1)) / s.t1, e3 = Math.abs(phi(s.B2) - phi(s.B1)) / s.t3;
        const dir1 = Math.sign(phi(s.B2) - phi(s.B1)), dir3 = Math.sign(phi(s.B1) - phi(s.B2));   // akı değişim işareti; akım yönü onun tersi
        const shown = s.s1 ? s.emf : s.ew;
        return [Math.abs(shown - e1) < 1e-9, s.s2 ? e3 > e1 : e3 < e1, s.s3 ? dir1 !== dir3 : dir1 === dir3];
      }
      const phi = (B) => s.N * B * (s.A / 1e4), emf = Math.abs(phi(s.B2) - phi(s.B1)) / s.dt;
      const shown = s.s1 ? s.emf : s.ew;
      const inducedOpposes = s.B2 > s.B1;               // akı artarsa indüklenen alan zıt
      return [Math.abs(shown - emf) < 1e-9, s.s2 ? inducedOpposes : !inducedOpposes, !!s.s3];
    },
  },
  "fiz11-manyetizma-tel-kuvvet-siralama": {
    order: (s) => {
      const k = s.kurgu || 1, mu = 2e-7, S = (a) => Math.abs(SIN[a] ?? Math.sin((a * Math.PI) / 180));
      const F = (I, L, a) => I * (L / 100) * 0.5 * S(a);
      if (k === 2) { const f = (B, a) => B * s.I * (s.L / 100) * S(a); return { K: f(s.BK, s.aK), L: f(s.BL, s.aL), M: f(s.BM, s.aM) }; }
      // bükülmüş tel: kuvvet uç noktaları birleştiren vektöre göre (B·I·|a x̂ + b ŷ|)
      if (k === 3) { const f = (I, a, b) => I * Math.hypot(a / 100, b / 100); return { K: f(s.IK, s.aK, s.bK), L: f(s.IL, s.aL, s.bL), M: f(s.IM, s.aM, s.bM) }; }
      // makara: B = μ0·N·I / ℓ, tel sabit
      if (k === 4) { const f = (N, I, l) => 4e-7 * Math.PI * (N / (l / 100)) * I * s.I2 * (s.Lw / 100); return { K: f(s.NK, s.IK, s.lK), L: f(s.NL, s.IL, s.lL), M: f(s.NM, s.IM, s.lM) }; }
      // paralel teller: birim boy başına μ0·I1·I2 / (2π d)
      if (k === 5) { const f = (p, q, d) => (4e-7 * Math.PI * p * q) / (2 * Math.PI * (d / 100)); return { K: f(s.pK, s.qK, s.dK), L: f(s.pL, s.qL, s.dL), M: f(s.pM, s.qM, s.dM) }; }
      return { K: F(s.IK, s.LK, s.aK), L: F(s.IL, s.LL, s.aL), M: F(s.IM, s.LM, s.aM) };
    },
  },
  "yazili-manyetizma-iletim-hatti-transformator": { parts: (() => {
    const ana = {
      0: (s) => s.V1 * s.n,
      1: (s) => (s.P * 1000) / (s.V1 * s.n),
      2: (s) => ((s.P * 1000) / (s.V1 * s.n)) ** 2 * s.R,
      3: (s) => ((s.P * 1000) / s.V1) ** 2 * s.R,
    };
    // kurgu 2: kayıp sınırı yz % → en büyük akım (I²R = yz/100·P), V = P/I, oran
    const k2 = {
      0: (s) => Math.sqrt(((s.yz / 100) * s.P * 1000) / s.R),
      1: (s) => (s.P * 1000) / Math.sqrt(((s.yz / 100) * s.P * 1000) / s.R),
      2: (s) => (s.P * 1000) / Math.sqrt(((s.yz / 100) * s.P * 1000) / s.R) / s.V1,
      3: (s) => (s.yz / 100) * s.P * 1000,
    };
    // kurgu 3: verim η = Pçıkış / Pgiriş
    const k3 = {
      0: (s) => (s.Pout * 1000) / s.Vs,
      1: (s) => (s.Pout * 1000) / s.eta,
      2: (s) => (s.Pout * 1000) / s.eta / s.Vp,
      3: (s) => (s.Pout * 1000) / s.eta - s.Pout * 1000,
    };
    // kurgu 4: gerilim düşümü I·R, şehre varan gerilim, aktarım verimi
    const I4 = (s) => (s.P * 1000) / (s.V1 * s.n);
    const k4 = {
      0: (s) => I4(s),
      1: (s) => I4(s) * s.R,
      2: (s) => s.V1 * s.n - I4(s) * s.R,
      3: (s) => 100 * (1 - (I4(s) * I4(s) * s.R) / (s.P * 1000)),
    };
    // kurgu 5: R = ρ·ℓ/A (SI), kayıp, kesit iki katına çıkınca
    const R5 = (s) => (2e-8 * s.l * 1000) / (s.A * 1e-6), I5 = (s) => (s.P * 1000) / (s.V1 * s.n);
    const k5 = {
      0: (s) => R5(s),
      1: (s) => I5(s),
      2: (s) => I5(s) ** 2 * R5(s),
      3: (s) => I5(s) ** 2 * ((2e-8 * s.l * 1000) / (2 * s.A * 1e-6)),
    };
    const tbl = [ana, k2, k3, k4, k5], out = {};
    for (let i = 0; i < 6; i++) if (tbl.some((t) => t[i])) out[i] = (s) => ((tbl[(s.kurgu || 1) - 1][i]) || (() => undefined))(s);
    return out;
  })() },
  // --- elektrik alan, 2. tur (fizik-elektrikalan-gel2.js): SI birimleri, vektörel toplama, sayısal entegrasyon ---
  "fiz11-ealan-proton-yavaslama-cikis-surati": (s) => {
    // protonu küçük adımlarla alan içinde ilerlet (Euler–Cromer), çıkış süratini ölç
    const q = 1.6e-19, m = 1.6e-27, a = -(q * s.E) / m, L = s.L / 100;
    let x = 0, v = s.v0 * 1000;
    const dt = L / v / 20000;
    while (x < L && v > 0) { const v2 = v + a * dt; x += ((v + v2) / 2) * dt; v = v2; }
    // son adımdaki taşmayı enerjiyle düzelt (küçük)
    return Math.sqrt(Math.max(0, v * v - 2 * a * (L - x))) / 1000;
  },
  "fiz11-ealan-kare-kose-merkez-bileske": (s) => {
    const k = 9e9, h = s.a / 100, P = [h / 2, h / 2];
    const C = [[0, h, s.qA], [h, h, s.qB], [h, 0, s.qC], [0, 0, s.qD]];   // A sol üst, B sağ üst, C sağ alt, D sol alt
    let Ex = 0, Ey = 0;
    for (const [x, y, q] of C) { const dx = P[0] - x, dy = P[1] - y, r = Math.hypot(dx, dy); Ex += (k * q * 1e-9 * dx) / r ** 3; Ey += (k * q * 1e-9 * dy) / r ** 3; }
    return Math.hypot(Ex, Ey);
  },
  "fiz11-ealan-iletken-kabuk-faraday-yargi": {
    statements: (s) => {
      // birimler kurguya göre: k1, k4 nC–cm–N/C; k2 μC–cm–kN/C; k3 μC–m–N/C; k5 n·10¹⁰ elektron (e = 1,6·10⁻¹⁹ C)–cm–N/C
      const ku = s.kurgu || 1;
      const k = 9e9, Q = ku === 5 ? s.n * 1e10 * 1.6e-19 : ku === 2 || ku === 3 ? s.Q * 1e-6 : s.Q * 1e-9;
      const m = ku === 3 ? 1 : 1 / 100, out = ku === 2 ? 1000 : 1;
      const E = (r) => (r < s.R ? 0 : (k * Q) / (r * m) ** 2 / out);    // Gauss yasası
      const yak = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
      return [s.s1 ? E(s.r1) === 0 : yak(E(s.r1), s.EK), yak(s.s2 ? s.EL : s.ELw, E(s.r2)), !!s.s3];
    },
  },
  "fiz11-ealan-parcacik-surat-enerji-siralama": {
    order: (s) => {
      // aynı alanda t = 1 s sonra sürat ya da d = 1 m sonra kinetik enerji (birimler ortak çarpan)
      const val = (q, m) => (s.s ? q * 1 * 1 : (q / m) * 1);
      return { K: val(s.qK, s.mK), L: val(s.qL, s.mL), M: val(s.qM, s.mM) };
    },
  },
  "yazili-ealan-elektrostatik-toz-filtresi": { parts: {
    0: (s) => (s.qn * 1e-16 * s.En * 1e4) / (s.mn * 1e-12),
    2: (s) => Math.sqrt((2 * (s.D / 200)) / ((s.qn * 1e-16 * s.En * 1e4) / (s.mn * 1e-12))),
    3: (s) => s.vg * Math.sqrt((2 * (s.D / 200)) / ((s.qn * 1e-16 * s.En * 1e4) / (s.mn * 1e-12))),
  } },
  // --- elektrik, 2. tur (fizik-elektrik-gel2.js): düğüm gerilimi / eşdeğer iletkenlik ---
  "fiz10-elektrik-ampermetre-uretec-gerilimi": (s) => {
    // devre doğrusal: V = 1 V için ölçü aletinin okumasını düğüm yöntemiyle bul, gerçek okumayla ölçeklendir
    const k = s.kurgu || 1;
    if (k === 2) { const u = KB_NODAL(3, [[0, 1, s.R1], [1, 2, s.R2], [1, 2, s.R3]], { 0: 1, 2: 0 }); return s.Vp / u[1]; }
    if (k === 3) { const u = KB_NODAL(3, [[0, 1, s.R1], [0, 1, s.R2], [1, 2, s.R3]], { 0: 1, 2: 0 }); return s.I / (u[1] / s.R3); }
    if (k === 4) { const u = KB_NODAL(4, [[0, 1, s.R1], [1, 3, s.R2], [1, 2, s.R3], [2, 3, s.R4]], { 0: 1, 3: 0 }); return s.Ia / ((u[1] - u[2]) / s.R3); }
    if (k === 5) { const u = KB_NODAL(3, [[0, 1, s.rk], [1, 2, s.RF], [1, 2, s.RF], [1, 2, s.Rr]], { 0: 1, 2: 0 }); return s.Ir / (u[1] / s.Rr); }
    const Rp = 1 / (1 / s.R2 + 1 / s.R3), I = 1 / (s.R1 + Rp), I3 = (I * Rp) / s.R3;
    return s.I3 / I3;
  },
  "fiz10-elektrik-iv-grafik-seri-paralel": (s) => {
    const k = s.kurgu || 1;
    if (k === 2) { const RX = s.V0 / s.IX, RY = s.V0 / s.IY; const u = KB_NODAL(3, [[0, 1, RX], [1, 2, RY]], { 0: s.Vb, 2: 0 }); return s.q ? u[1] : s.Vb - u[1]; }
    if (k === 3) { const GX = s.IX / s.VX, GY = s.IY / s.VY; return s.p ? s.Vb * s.Vb * (GX + GY) : (s.Vb * s.Vb) / (1 / GX + 1 / GY); }
    if (k === 4) { const GX = s.IX / s.V0, GY = s.IY / s.V0; return s.p ? s.Im / (GX + GY) : s.Im * (1 / GX + 1 / GY); }
    if (k === 5) { const GX = s.IX / s.V0; return s.Vb / s.Ib - 1 / GX; }
    const GX = s.IX / s.V0, GY = s.IY / s.V0;           // iletkenlik = grafiğin eğimi
    return s.p ? s.Vb * (GX + GY) : s.Vb / (1 / GX + 1 / GY);
  },
  "fiz10-elektrik-pil-seri-paralel-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1, eq = (a, b) => Math.abs(a - b) < 1e-9;
      if (k === 2) { const u = KB_NODAL(3, [[0, 1, s.r], [1, 2, s.R]], { 0: s.E, 2: 0 }), I = u[1] / s.R; return [eq(s.s1 ? s.I : s.E / s.R, I), eq(s.s2 ? s.E - s.I * s.r : s.E, u[1]), s.s3 ? s.E / s.R > I : s.E / s.R < I]; }
      if (k === 3) { const V = 1.5 * s.m, I = V / s.R, Iall = (3 * s.m) / s.R; return [eq(s.s1 ? 1.5 * s.m : 3 * s.m, V), eq(s.s2 ? I / 2 : I, I / 2), s.s3 ? eq(Iall, 2 * I) : eq(Iall, I)]; }
      if (k === 4) { const V = 1.5 * (s.n - 1) - 1.5, I = V / s.R, Ifix = (1.5 * s.n) / s.R; return [eq(s.s1 ? s.I : (1.5 * (s.n - 1)) / s.R, I), eq(s.s2 ? s.n / (s.n - 2) : (s.n - 1) / (s.n - 2), Ifix / I), !!s.s3]; }
      if (k === 5) { const PA = s.V ** 2 / s.R, PK = (s.V / 2) ** 2 / s.R, PL = s.V ** 2 / s.R, IK = s.V / (2 * s.R), IL = (2 * s.V) / s.R; return [eq(PK / PA, s.s1 ? 0.25 : 0.5), eq(PL / PA, s.s2 ? 1 : 0.5), s.s3 ? IK < IL : IL < IK]; }
      const IK = (s.n * 1.5) / s.R, IL = 1.5 / s.R;
      return [Math.abs((s.s1 ? s.IK : s.IL) - IK) < 1e-9, s.s2 ? Math.abs(IL - IK / s.n) < 1e-9 : Math.abs(IL - IK) < 1e-9, s.s3 ? IL / s.n < IK : IL / s.n > IK];
    },
  },
  "fiz10-elektrik-uc-devre-akim-siralama": {
    order: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) return { K: (s.nK * 1.5) / s.RK, L: (s.nL * 1.5) / s.RL, M: (s.nM * 1.5) / s.RM };
      if (k === 3) { const I = (E, r) => { const u = KB_NODAL(3, [[0, 1, r || 1e-12], [1, 2, s.R]], { 0: E, 2: 0 }); return u[1] / s.R; }; return { K: I(s.EK, s.rK), L: I(s.EL, s.rL), M: I(s.EM, s.rM) }; }
      if (k === 4) { const u = KB_NODAL(3, [[0, 1, s.R1], [1, 2, s.R2], [1, 2, s.R3]], { 0: s.V, 2: 0 }); return { K: (s.V - u[1]) / s.R1, L: u[1] / s.R2, M: u[1] / s.R3 }; }
      if (k === 5) return { K: s.PK / s.VK, L: s.PL / s.VL, M: s.PM / s.VM };
      return { K: 1 / (s.a + s.b), L: 1 / s.c + 1 / s.d, M: 1 / (s.e + 1 / (2 / s.g)) };
    },
  },
  "yazili-elektrik-mutfak-sigorta-topraklama": { parts: {
    0: (s) => s.P1 / 220,
    1: (s) => 220 ** 2 / s.P1,
    2: (s) => [s.P1, s.P2, s.P3].reduce((t, P) => t + P / 220, 0),
  } },
  // --- elektrostatik, 2. tur (fizik-elektrostatik-gel2.js): SI birimleri, kuvvet dengesi ikiye bölme ile ---
  "fiz11-coulomb-egik-ray-denge-uzaklik": (s) => {
    const k = 9e9, kg = s.kurgu || 1;
    if (kg === 2) return (((s.m / 1000) * G * SIN[s.th] * (s.d / 100) ** 2) / (k * s.q1 * 1e-6)) * 1e6; // q2 = m·g·sinθ·d² / (k·q1)
    const solveD = (q1, q2, W) => { let lo = 1e-4, hi = 10; for (let i = 0; i < 200; i++) { const d = (lo + hi) / 2; if ((k * q1 * q2 * 1e-12) / (d * d) > W) lo = d; else hi = d; } return ((lo + hi) / 2) * 100; };
    if (kg === 3) { const kg_ = s.m / 1000; return solveD(s.q1, s.q2, kg_ * G * (SIN[s.th] + (s.p === 0 ? 1 : -1) * s.mu * COS[s.th])); } // sınır: sürtünme ±
    if (kg === 4) { const kg_ = s.m / 1000; return solveD(s.p === 0 ? s.q1 * s.n : s.q1, s.q2, (s.p === 0 ? kg_ : kg_ / s.n) * G * SIN[s.th]); }
    if (kg === 5) return solveD(s.q1, s.q2, (s.m / 1000) * G);
    const W = (s.m / 1000) * G * SIN[s.th];
    let lo = 1e-4, hi = 10;                               // net kuvvet ray boyunca sıfır olana kadar ikiye böl
    for (let i = 0; i < 200; i++) { const d = (lo + hi) / 2; if ((k * s.q1 * s.q2 * 1e-12) / (d * d) > W) lo = d; else hi = d; }
    return ((lo + hi) / 2) * 100;
  },
  "fiz11-coulomb-dik-ucgen-bileske-kuvvet": (s) => {
    const kk = s.kurgu || 1, K9 = 9e9;
    // yük q (μC) kaynağı (x,y) m konumunda; hedef orijinde, q0 μC: kuvvet = k q0 q (hedef − kaynak) / r³
    const vek = (q0, q, x, y) => { const r = Math.hypot(x, y); const F = (K9 * q0 * 1e-6 * q * 1e-6) / (r * r); return [(-F * x) / r, (-F * y) / r]; };
    if (kk === 2) { const A = vek(1, s.q1, s.a / 100, 0), B = vek(1, s.q2, 0, s.b / 100); return s.F / Math.hypot(A[0] + B[0], A[1] + B[1]); } // birim q0 ile bileşke; q0 = F / F(1)
    if (kk === 3) { const a = s.a / 100, P = [vek(s.q0, s.q1, a, 0), vek(s.q0, s.q2, 0, a), vek(s.q0, s.q3, a, a)]; return Math.hypot(P[0][0] + P[1][0] + P[2][0], P[0][1] + P[1][1] + P[2][1]); }
    if (kk === 4) { const a = s.a / 100, h = s.h / 100, qL = s.p === 0 ? s.q : -s.q, A = vek(s.q0, s.q, -a, h), B = vek(s.q0, qL, a, h); return Math.hypot(A[0] + B[0], A[1] + B[1]); }
    if (kk === 5) { const A = vek(s.q0, s.q1, s.a / 100, 0), B = vek(s.q0, s.q2, 0, s.b / 100); return Math.hypot(B[0], B[1]) / Math.hypot(A[0], A[1]); }
    const k = 9e9, q0 = s.q0 * 1e-6;
    // O (0,0), K (a,0), L (0,b); itme pozitif q·q0 → kuvvet K'den O'ya doğru
    const f = (x, y, q) => { const r = Math.hypot(x, y); const F = (k * q0 * q * 1e-6) / (r * r); return [(-F * x) / r, (-F * y) / r]; };
    const A = f(s.a / 100, 0, s.q1), B = f(0, s.b / 100, s.q2);
    return Math.hypot(A[0] + B[0], A[1] + B[1]);
  },
  "fiz10-elektrostatik-etki-iki-kure-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1, rodS = s.r ? 1 : -1;
      if (k === 2) { // K–L–M dizisi: yakın uç −çubuk, uzak uç +çubuk, orta nötr
        const qK = s.yk === 0 ? -rodS : rodS, qM = -qK;
        const kSgn = s.a1 === 0 ? qK > 0 : s.a1 === 1 ? qK < 0 : qK === 0;
        return [kSgn, s.s2 === 1, s.s3 === 1];             // L yüksüz; K = −M; toplam 0; yarıya inme / aynı işaretli yüklenme doğru
      }
      if (k === 3) { // topraklama: net yük −çubuk; küreler aynı işaretli, toplam ≠ 0, yeniden dokununca yük korunur
        const net = -rodS;
        return [(s.p1 === 1) === (net < 0), s.s2 === 1, s.s3 === 1];
      }
      if (k === 4) { // iletim: küreler çubukla aynı işaretli, eşit
        const II = s.s2 === 1;
        const III = s.v3 === 0 ? s.s3 === 1 : (s.a3 === 0) === (rodS < 0); // elektron yönü: (−) çubuk → küre
        return [(s.p1 === 1) === (rodS > 0), II, III];
      }
      if (k === 5) { // sıra: cisim önce çekilirse sistem yüksüz
        const qK = s.o === 0 ? -rodS : 0;
        const I = (s.p1 === 1) === (rodS < 0);           // yakın küre −çubuk işaretli yük toplar
        const II = s.a2 === 0 ? qK > 0 : s.a2 === 1 ? qK < 0 : qK === 0;
        const III = s.a3 === (s.o === 0 ? 0 : 2);        // zıt yüklü → çekim; yüksüz → kuvvet yok
        return [I, II, III];
      }
      const rod = s.r ? 1 : -1, near = s.yk ? "L" : "K";
      const qK = near === "K" ? -rod : rod, qL = -qK;    // eşit büyüklükte zıt yükler
      // II: v2 = 0 büyüklükler eşit, 1 toplam sıfır, 2 elektron fazlası/eksiği eşit ; III: her biçimde yeniden dokununca yük (qK + qL)/2
      const II = s.v2 === 1 ? qK + qL === 0 : Math.abs(qK) === Math.abs(qL);
      return [(qK > 0) === !!s.p1, s.s2 ? II : !II, s.s3 ? (qK + qL) / 2 === 0 : (qK + qL) / 2 !== 0];
    },
  },
  "fiz11-coulomb-yuk-ciftleri-kuvvet-siralama": {
    order: (s) => {
      const F = (a, b, r) => Math.abs((9e9 * a * b) / (r * r)), k = s.kurgu || 1;
      if (k === 2) { const c = (a, b, r) => F((a + b) / 2, (a + b) / 2, r); return { K: c(s.aK, s.bK, s.rK), L: c(s.aL, s.bL, s.rL), M: c(s.aM, s.bM, s.rM) }; } // dokununca eşit paylaşım
      if (k === 3) { // birimler SI'ye çevrilir (nC/μC, mm/cm)
        const u = (a, ua, b, ub, r, ur) => (9e9 * (a * 10 ** (-9 + 3 * ua)) * (b * 10 ** (-9 + 3 * ub))) / (r * 10 ** (-3 + ur)) ** 2;
        return { K: u(s.aK, s.uaK, s.bK, s.ubK, s.rK, s.urK), L: u(s.aL, s.uaL, s.bL, s.ubL, s.rL, s.urL), M: u(s.aM, s.uaM, s.bM, s.ubM, s.rM, s.urM) };
      }
      if (k === 4) { // başlangıçta eşit kuvvet; yeni kuvvet / eski = çarpanlar
        const g = (ma, mb, rr, rd) => ma * mb * (rd === 0 ? 1 / (rr * rr) : rr * rr);
        return { K: g(s.mAK, s.mBK, s.rrK, s.rdK), L: g(s.mAL, s.mBL, s.rrL, s.rdL), M: g(s.mAM, s.mBM, s.rrM, s.rdM) };
      }
      if (k === 5) return { KL: F(s.qa, s.qb, s.a), LM: F(s.qb, s.qc, s.b), KM: F(s.qa, s.qc, s.a + s.b) };
      return { K: F(s.aK, s.bK, s.rK), L: F(s.aL, s.bL, s.rL), M: F(s.aM, s.bM, s.rM) };
    },
  },
  "yazili-coulomb-burulma-terazisi-tablo": { parts: {
    1: (s) => {
      const k = s.kurgu || 1, Fm = (q1, q2, r) => (9e9 * q1 * 1e-9 * q2 * 1e-9) / (r / 100) ** 2 * 1000; // mN
      if (k === 2) return Fm(s.q1, s.kk * s.qb, s.r);                                  // yükü kk katı → kuvvet kk katı
      if (k === 3) return s.m0 - Fm(s.q, s.q, s.kk * s.r0) / 10;                         // terazi okuması (g): Δm = F / g
      if (k === 4) return Fm(s.q, s.q, s.kk * s.r0) / s.c;                               // burulma açısı (°) = F / kalibrasyon
      if (k === 5) return Fm(s.q, s.q, s.w * s.r0);                                      // doğru değer
      return Fm(s.q, s.q, s.kk * s.r0);
    },
    2: (s) => {
      const k = s.kurgu || 1, q = (F, r, qo) => (qo ? F / (9e9 * qo * 1e-9) * (r / 100) ** 2 * 1e9 : Math.sqrt((F * (r / 100) ** 2) / 9e9) * 1e9);
      if (k === 2) return q((9e9 * s.q1 * 1e-9 * s.qb * 1e-9) / (s.r / 100) ** 2, s.r, s.qb);       // q1 = F·r² / (k·q2)
      if (k === 3) return q((9e9 * (s.q * 1e-9) ** 2) / (s.r0 / 100) ** 2, s.r0);                      // F = Δm·g
      if (k === 4) return q((s.t1 * s.c) / 1000, s.r0);               // F = θ·c (mN → N)
      if (k === 5) return q((9e9 * (s.q * 1e-9) ** 2) / (s.r0 / 100) ** 2, s.r0);
      return Math.sqrt(((s.F0 / 1000) * (s.r0 / 100) ** 2) / 9e9) * 1e9;
    },
  } },
  // --- itme ve momentum, 2. tur (fizik-momentum-gel2.js): vektörel momentum, sayısal türev ---
  "fiz12-momentum-vagondan-atlama-kenetlenme": (s) => {
    const P0 = (s.M + s.m) * s.v0, pChild = -s.m * s.u;   // hareket yönü +
    const vWagon = (P0 - pChild) / s.M, k = s.kurgu || 1;
    if (k === 2) return vWagon;                                   // yalnız atlamadan sonra
    if (k === 3) { const w = (P0 - s.m * s.u) / s.M; return (s.M * w) / (s.M + s.M2); } // ileri atlama
    if (k === 4) return ((s.M + s.M2) * s.v - P0) / s.m;         // ortak sürat verili: u (M·υ1 = (M+M2)·v)
    if (k === 5) return (s.M * vWagon) / s.v - s.M;               // ortak sürat verili: M2
    return (s.M * vWagon + s.M2 * 0) / (s.M + s.M2);
  },
  "fiz12-momentum-pt-grafik-net-kuvvet": (s) => {
    const pts = [[0, s.p0], [s.t1, s.p1], [s.t2, s.p1], [s.t3, s.p3]];
    const p = (t) => { for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [a, pa] = pts[i - 1], [b, pb] = pts[i]; return pa + ((pb - pa) * (t - a)) / (b - a); } return s.p3; };
    const tm = s.k === 1 ? s.t1 / 2 : (s.t2 + s.t3) / 2, h = 1e-4;
    return Math.abs((p(tm + h) - p(tm - h)) / (2 * h));
  },
  "fiz12-momentum-yay-arabalar-yargi": {
    statements: (s) => {
      const vL = (s.mK * s.vK) / s.mL, EK = 0.5 * s.mK * s.vK ** 2, EL = 0.5 * s.mL * vL ** 2;
      const shown = s.s1 ? s.vL : s.vLw, JK = s.mK * s.vK, JL = s.mL * vL;
      const k = s.kurgu || 1, eq = (a, b) => Math.abs(a - b) < 1e-9;
      if (k === 2) return [s.s1 ? true : false, s.s2 ? true : false, s.s3 ? eq(JK, JL) : false]; // toplam p = 0; E_yay = EK + EL; |pL| = |pK|
      if (k === 3) return [s.s1 ? true : false, s.s2 ? true : false, s.s3 ? EK + EL > EK : EK + EL < EK];
      if (k === 4) return [s.s1 ? true : false, s.s2 ? true : false, s.s3 ? eq(vL / s.vK, s.mK / s.mL) : eq(vL / s.vK, s.mL / s.mK)];
      if (k === 5) return [s.s1 ? true : eq(Math.abs(vL - s.vK), s.vK + vL), s.s2 ? true : false, s.s3 ? vL > s.vK === (s.mL < s.mK) : vL > s.vK === (s.mL > s.mK)];
      return [Math.abs(shown - vL) < 1e-9, s.s2 ? Math.abs(JK - JL) < 1e-9 : Math.abs(JK - JL) > 1e-9, s.s3 ? EK < EL : EK > EL];
    },
  },
  "fiz12-itme-sekme-yapisma-siralama": {
    order: (s) => {
      const J = (m, a, b) => Math.abs(m * b - m * -a);     // yukarı +: son momentum − ilk momentum
      return { K: J(s.mK, s.aK, s.bK), L: J(s.mL, s.aL, s.bL), M: J(s.mM, s.aM, s.bM) };
    },
  },
  "yazili-momentum-carpisma-testi-hava-yastigi": { parts: {
    // k1: Δp, F2, F1, n; k2: Δp (F·Δt), v, yol, a; k3: a2, a1, a/g, a1/a2; k4: K, d2, d1, F = K/d; k5: Δp, t_min, t_min/t1, F2
    0: (s) => { const k = s.kurgu || 1; if (k === 2) return s.F2 * s.t2; if (k === 3) return s.v / s.t2; if (k === 4) return 0.5 * s.m * s.v * s.v; return Math.abs(0 - s.m * s.v); },
    1: (s) => { const k = s.kurgu || 1; if (k === 2) return (s.F2 * s.t2) / s.m; if (k === 3) return s.v / s.t1; if (k === 4) return (s.v / 2) * s.t2; if (k === 5) return (s.m * s.v) / s.Fm; return Math.abs(0 - s.m * s.v) / s.t2; },
    2: (s) => { const k = s.kurgu || 1; if (k === 2) return (s.v / 2) * s.t2; if (k === 3) return s.v / s.t2 / 10; if (k === 4) return (s.v / 2) * s.t1; if (k === 5) return (s.m * s.v) / s.Fm / s.t1; return Math.abs(0 - s.m * s.v) / s.t1; },
    3: (s) => { const k = s.kurgu || 1; if (k === 2) return s.v / s.t2; if (k === 3) return s.v / s.t1 / (s.v / s.t2); if (k === 4) return (0.5 * s.m * s.v * s.v) / ((s.v / 2) * s.t2); if (k === 5) return (s.m * s.v) / s.t2; return (s.m * s.v / s.t1) / (s.m * s.v / s.t2); },
  } },
  // --- fizik bilimi ve ölçme, 3. tur (fizik-bilim-gel3.js): aralık uçları, toPrecision, boyut vektörleri ---
  "fiz9-bilim-damlayan-musluk-litre": (s) => {
    const k = s.kurgu || 1;
    if (k === 3) { const damla = (s.C * Math.pow(100, 3)) / s.vd; return (damla * s.t) / (24 * 60 * 60); }   // bidon dolana dek geçen gün
    if (k === 4) { const damla = (s.Vs * Math.pow(10, 3)) / s.vd; return damla / s.n; }                      // 1 mL = 10³ mm³; dakika
    if (k === 5) { const damla = s.N * 24 * 60 * s.gun; return (damla * (s.m / 100)) / 1000; }              // mL → L
    const n = (s.gun * 24 * 60 * 60) / s.t, mm3 = n * s.vd;
    return mm3 / Math.pow(100, 3);                                              // 1 L = 1 dm³ = (100 mm)³
  },
  "fiz9-bilim-belirsizlik-alan-araligi": (s) => {
    const A = [];
    for (const x of [s.a - s.da, s.a + s.da]) for (const y of [s.b - s.db, s.b + s.db]) A.push(x * y);
    return Math.max(...A) - Math.min(...A);
  },
  "fiz9-bilim-anlamli-basamak-surat": (s) => {
    const sf = (z) => String(z).replace(".", "").replace(/^0+/, "").length;     // gösterilen sayının anlamlı basamağı
    return Number((s.x / s.t).toPrecision(Math.min(sf(s.x), sf(s.t))));
  },
  "fiz9-bilim-kumpas-verniyer-okuma": (s) => {
    // verniyer sıfırı R'de; j. çizgi R + j·(N−1)/N mm'de. k. çizgi bir mm çizgisiyle çakışıyor → R = (M + k) − k·(N−1)/N
    return s.M + s.k - (s.k * (s.N - 1)) / s.N;
  },
  "fiz9-bilim-tel-kutle-grafik-egim": (s) => {
    // iki grafik noktasından eğim; kurguya göre: 1 g/m, 2 özkütle (g/cm³), 3 100 m kablo (kg), 4 kitap kütlesi (g), 5 3 m telle toplam kütle (g)
    const k = s.kurgu || 1, eg = (s.m1 - s.m0) / s.Lx;
    if (k === 2) return eg;
    if (k === 3) return eg * 100;
    if (k === 4) return ((s.m1 - s.m0) / s.nx) * 1000;
    if (k === 5) return s.m0 + eg * 300;
    return (s.m1 - s.m0) / (s.Lx / 100);  // g / m
  },
  "fiz9-bilim-boyut-analizi-yargi": {
    statements: (s) => {
      // boyut vektörü [m, kg, s, A]
      const D = (m, kg, t, A = 0) => [m, kg, t, A], eq = (u, v) => u.every((x, i) => x === v[i]);
      const mul = (u, v) => u.map((x, i) => x + v[i]), div = (u, v) => u.map((x, i) => x - v[i]);
      if ((s.kurgu || 1) > 1) {
        // kurgu 2-5: temaya özgü büyüklük/bağıntı tabloları (boyut vektörüyle, birim metninden bağımsız)
        const pw = (u, n) => u.map((x) => x * n);
        const L = D(1, 0, 0), M = D(0, 1, 0), Tm = D(0, 0, 1), V = div(L, Tm), Acc = div(V, Tm), F = mul(M, Acc), En = mul(F, L), P = div(En, Tm);
        const I = D(0, 0, 0, 1), q = mul(I, Tm), Vo = div(P, I), Rr = div(Vo, I), C = div(q, Vo), inv = (u) => u.map((x) => -x);
        const Om = inv(Tm), Imom = mul(M, mul(L, L)), Lm = mul(Imom, Om), Area = mul(L, L), Vol = mul(Area, L), Rho = div(M, Vol), Pr = div(F, Area);
        const Qv = div(Vol, Tm), Fk = div(F, L), G = div(mul(F, mul(L, L)), mul(M, M)), k = div(F, L);
        const TH = {
          2: { q: [q, Vo, Rr, P, En, C], bad: [D(0, 0, -1, 1), D(2, 1, -2, -1), D(2, 1, -3, -1), En, P, D(-2, -1, 3, 2)],
            rel: [[q, mul(I, Tm)], [Vo, mul(I, Rr)], [P, mul(Vo, I)], [En, mul(P, Tm)], [P, div(mul(Vo, Vo), Rr)], [En, mul(Vo, I)], [q, div(I, Tm)], [En, mul(C, mul(Vo, Vo))]] },
          3: { q: [mul(M, V), mul(F, L), Om, Lm, Imom, Acc], bad: [F, F, V, En, mul(M, L), V],
            rel: [[Lm, mul(M, mul(V, L))], [mul(F, L), div(Lm, Tm)], [F, div(mul(M, mul(V, V)), L)], [Acc, mul(pw(Om, 2), L)], [En, mul(Imom, pw(Om, 2))], [F, div(mul(M, V), L)], [mul(F, L), div(F, L)], [mul(M, V), mul(Imom, Om)]] },
          4: { q: [Pr, Rho, Qv, div(M, Tm), Fk, mul(Rho, Acc)], bad: [F, div(M, Area), mul(Vol, Tm), mul(M, Tm), F, div(Rho, Tm)],
            rel: [[Pr, mul(Rho, mul(Acc, L))], [F, mul(Pr, Area)], [Qv, mul(Area, V)], [div(M, Tm), mul(Rho, Qv)], [Pr, mul(Rho, mul(V, V))], [F, mul(mul(Rho, Vol), Acc)], [Pr, mul(F, Area)], [Qv, div(Area, V)]] },
          5: { q: [inv(Tm), k, G, mul(Acc, L), Acc, Tm], bad: [Tm, F, D(2, -1, -2), Acc, mul(Acc, L), inv(Tm)],
            rel: [[F, mul(k, L)], [V, mul(inv(Tm), L)], [En, mul(k, mul(L, L))], [En, div(mul(G, mul(M, M)), L)], [Acc, div(mul(G, M), mul(L, L))], [V, div(L, inv(Tm))], [F, div(mul(G, mul(M, M)), L)], [En, mul(k, L)]] },
        }[s.kurgu];
        const shown = s.s1 ? TH.q[s.q1 - 1] : TH.bad[s.q1 - 1];
        const rl = TH.rel[s.q2 - 1];
        return [eq(shown, TH.q[s.q1 - 1]), eq(rl[0], rl[1]), [false, true, true, true, false][s.q3 - 1]];
      }
      const L = D(1, 0, 0), M = D(0, 1, 0), Tm = D(0, 0, 1), V = div(L, Tm), Acc = div(V, Tm), F = mul(M, Acc), En = mul(F, L), P = div(En, Tm);
      const qty = [En, P, div(F, mul(L, L)), V, div(M, mul(L, mul(L, L))), Acc, F, D(0, 0, 1, 1), D(0, 0, -1)];
      const bad = [D(1, 1, -2), D(2, 1, -2), D(1, 1, -2), D(1, 0, 1), D(-2, 1, 0), D(1, 0, -1), D(2, 1, -2), D(0, 0, -1, 1), D(0, 0, 1)];
      const shown = s.s1 ? qty[s.q1 - 1] : bad[s.q1 - 1];
      const rel = [
        [L, mul(V, Tm)], [L, mul(Acc, Tm)], [V, mul(Acc, Tm)], [En, mul(M, V)], [En, mul(F, L)], [mul(V, V), mul(Acc, L)],
        [L, mul(Acc, Tm)], [F, div(mul(M, V), Tm)], [P, div(F, V)], [En, mul(M, mul(V, V))], [L, mul(Acc, mul(Tm, Tm))], [P, mul(En, Tm)],
      ][s.q2 - 1];
      return [eq(shown, qty[s.q1 - 1]), eq(rel[0], rel[1]), [false, true, true, true, false][s.q3 - 1]];
    },
  },
  "fiz9-bilim-gozlem-cikarim-hipotez-yargi": {
    statements: (s) => {
      const say = { 1: ["gozlem", "cikarim"], 2: ["cikarim", "gozlem"], 3: ["hipotez", "teori"] };
      const trueCat = { 1: "gozlem", 2: "cikarim", 3: "hipotez" };
      return [1, 2, 3].map((j) => { const c = s["c" + j]; return say[c][s["s" + j] ? 0 : 1] === trueCat[c]; });
    },
  },
  "fiz9-bilim-kesinlik-dogruluk-siralama": {
    order: (s) => {
      const out = {};
      for (const X of ["K", "L", "M"]) {
        const v = [1, 2, 3, 4].map((i) => s[X + i]);
        const spread = Math.max(...v) - Math.min(...v), mean = v.reduce((a, b) => a + b, 0) / 4;
        out[X] = s.q === 1 ? -Math.round(spread * 1e6) : -Math.round(Math.abs(mean - s.g0) * 1e6);
      }
      return out;
    },
  },
  "fiz9-bilim-si-cevirme-sayi-degisim": {
    changes: (s) => {
      const F = [1000, 0.01, 0.001, 60, 3600, 1000 / 3600, 1000, 1e-4, 1e-3, 1e-3, 1000, null, 1, 1, 1e-3, 1000, 1e-3, 1, 1, 0.1];
      return ["K", "L", "M"].map((X) => { const u = s["u" + X], n = s["n" + X]; return [n, F[u - 1] === null ? n + 273.15 : n * F[u - 1]]; });
    },
  },
  "yazili-bilim-akvaryum-boyut-analizi": { parts: {
    // kurgu 1/2 prizma (cm), 3 kenardan d cm aşağıya kadar, 4 ölçüler metre, 5 iki musluk (q1 + q2)
    0: (s) => (s.kurgu === 4 ? s.a * s.b * s.h * 1000 : (s.a / 10) * (s.b / 10) * ((s.h - (s.d || 0)) / 10)),   // L
    1: (s) => (s.kurgu === 4 ? s.a * s.b * s.h : (s.a / 100) * (s.b / 100) * ((s.h - (s.d || 0)) / 100)),      // m³
    2: (s) => {
      const L = s.kurgu === 4 ? s.a * s.b * s.h * 1000 : (s.a / 10) * (s.b / 10) * ((s.h - (s.d || 0)) / 10);
      return L / (s.kurgu === 5 ? s.q1 + s.q2 : s.q);                                                         // dk
    },
  } },
  // --- hareket kavramları (fizik-hareket-kavram.js): koordinatlarla yol/yer değiştirme, süre toplamıyla ortalama sürat ---
  "fiz9-hareket-robot-ray-yol-yerdegistirme": (s) => {
    const pts = [s.xK, s.xL, s.xM, s.xN];
    let path = 0;
    for (let i = 1; i < pts.length; i++) path += Math.abs(pts[i] - pts[i - 1]);
    return s.q === 1 ? path : pts[3] - pts[0];
  },
  "fiz9-hareket-park-surat-hiz-yargi": {
    statements: (s) => {
      const C = [[0, 0], [s.a, 0], [s.a, s.b], [0, s.b], [0, 0]].slice(0, s.r + 2);
      let path = 0;
      for (let i = 1; i < C.length; i++) path += Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]);
      const end = C[C.length - 1], disp = Math.hypot(end[0], end[1]);
      const shown1 = s.s1 ? s.vs : s.vh, shown2 = s.s2 ? s.vh : s.vs;
      // III: kenar boyunca hız vektörleri (sabit sürat); herhangi ikisi farklıysa hız değişmiştir
      const vel = [];
      for (let i = 1; i < C.length; i++) { const dx = C[i][0] - C[i - 1][0], dy = C[i][1] - C[i - 1][1], L = Math.hypot(dx, dy); vel.push([dx / L, dy / L]); }
      const changed = vel.some((u) => Math.hypot(u[0] - vel[0][0], u[1] - vel[0][1]) > 1e-9);
      const claimChanged = s.c3 === 1;                                         // c3 = 1: metin "hız değişmiştir" der
      return [Math.abs(shown1 - path / s.t) < 1e-9, Math.abs(shown2 - disp / s.t) < 1e-9, claimChanged === changed];
    },
  },
  "fiz9-hareket-turleri-siniflama-yargi": {
    statements: (s) => {
      const KIND = [0, 1, 1, 1, 2, 2, 2, 3, 3, 3];                       // örnek no → 1 öteleme, 2 dönme, 3 titreşim
      return [1, 2, 3].map((j) => s["c" + j] === KIND[s["e" + j]]);
    },
  },
  "yazili-hareket-asansor-konum-surat-hiz": { parts: {
    0: (s) => 3 * s.f2 - 3 * s.f0,
    1: (s) => 3 * (Math.abs(s.f1 - s.f0) + Math.abs(s.f2 - s.f1)),
    2: (s) => (3 * (Math.abs(s.f1 - s.f0) + Math.abs(s.f2 - s.f1))) / s.u + s.w,
    3: (s) => { const d = 3 * (Math.abs(s.f1 - s.f0) + Math.abs(s.f2 - s.f1)); return d / (d / s.u + s.w); },
    4: (s) => { const d = 3 * (Math.abs(s.f1 - s.f0) + Math.abs(s.f2 - s.f1)); return Math.abs(3 * (s.f2 - s.f0)) / (d / s.u + s.w); },
  } },
  "fiz9-hareket-kurye-ortalama-surat-siralama": {
    order: (s) => {
      const avg = (X) => (s["d1" + X] + s["d2" + X]) / (s["d1" + X] / s["v1" + X] + s["d2" + X] / s["v2" + X]);
      return { K: avg("K"), L: avg("L"), M: avg("M") };
    },
  },
  // --- temel kuvvetler (fizik-kuvvet-temel.js): kendi olay/menzil/şiddet tabloları ---
  "fiz9-kuvvet-temel-kuvvetler-yargi": {
    statements: (s) => {
      const FORCE_OF_EVENT = { 1: 1, 2: 3, 3: 4, 4: 2 };                       // 1 güçlü, 2 EM, 3 zayıf, 4 kütle çekim
      // II: metnin iddiası (varyant a2, seçenek c2) → [özellik, kuvvet, değer]; gerçek değerler kendi tablolarımızdan
      const RANGE_M = { 1: 1e-15, 2: Infinity, 3: 1e-18, 4: Infinity };
      const rangeClass = (f) => (RANGE_M[f] === Infinity ? "inf" : RANGE_M[f] < 1e-13 ? "nuc" : "?");
      const emSigns = new Set([[1, 1], [1, -1], [-1, -1]].map(([q1, q2]) => Math.sign(q1 * q2)));   // + itme, − çekme
      const signClass = (f) => (f === 2 ? (emSigns.size === 2 ? "both" : "one") : "attract");
      const CLAIM2 = { 1: { 1: ["range", 4, "inf"], 2: ["range", 4, "nuc"] }, 2: { 1: ["range", 1, "inf"], 2: ["range", 1, "nuc"] }, 3: { 1: ["sign", 2, "both"], 2: ["sign", 2, "attract"] } };
      const [prop, force, val] = CLAIM2[s.a2][s.c2];
      const II = (prop === "range" ? rangeClass(force) : signClass(force)) === val;
      // III: iki proton için F_e / F_g (uzaklık sadeleşir) ya da göreli şiddet üsleriyle en zayıf kuvvet
      let III;
      if (s.a3 === 1) {
        const k = 8.99e9, e = 1.602e-19, Gn = 6.674e-11, mp = 1.673e-27;
        const ratio = (k * e * e) / (Gn * mp * mp);                            // ≈ 1,2 · 10^36
        III = s.c3 === 1 ? ratio > 1e3 : ratio < 1e-3;                         // c3 = 1 "çok büyük", 2 "çok küçük"
      } else {
        const strength = { 1: 0, 2: -2, 3: -6, 4: -38 };
        const weakest = Object.keys(strength).map(Number).reduce((a, b) => (strength[b] < strength[a] ? b : a));
        III = (s.c3 === 1 ? 3 : 4) === weakest;                                // c3 = 1 "zayıf nükleer", 2 "kütle çekim"
      }
      return [s.f1 === FORCE_OF_EVENT[s.a1], II, III];
    },
  },
  "fiz9-kuvvet-temel-kuvvet-siddet-menzil-siralama": {
    order: (s) => {
      // 10'un kuvvetleri (sıralama karşılaştırması mutlak toleranslı olduğu için üsler kullanılır)
      const strength = { 1: 0, 2: -2, 3: -6, 4: -38 };                        // güçlü, EM, zayıf, kütle çekim
      const range = { 1: -15, 2: Infinity, 3: -18, 4: Infinity };             // metre cinsinden menzilin üssü
      const T = s.q === 1 ? strength : range, val = (f) => (T[f] === Infinity ? 1e300 : T[f]);
      return { K: val(s.fK), L: val(s.fL), M: val(s.fM) };
    },
  },
  // --- vektörler (fizik-vektor-dogrultu.js): işaretli bileşenlerle ---
  "fiz9-vektor-ayni-dogrultu-kareli-yargi": {
    statements: (s) => {
      const sum = s.k + s.l + s.m, shown1 = s.s1 ? s.R : s.Rw;
      const diff = s.k - s.l, claimDir = s.c2;                                 // +1: +x, −1: −x
      const same = (s.l + s.m) * s.k > 0, claimSame = s.c3 === 1;
      return [shown1 === Math.abs(sum), Math.sign(diff) === claimDir, same === claimSame];
    },
  },
  "yazili-vektor-dron-kareli-harita": { parts: {
    0: (s) => 100 * (s.x1 + s.x2 + s.x3),
    1: (s) => 100 * (s.y1 + s.y2 + s.y3),
    2: (s) => 100 * Math.hypot(s.x1 + s.x2 + s.x3, s.y1 + s.y2 + s.y3),
    3: (s) => 100 * (Math.hypot(s.x1, s.y1) + Math.hypot(s.x2, s.y2) + Math.hypot(s.x3, s.y3)),
  } },
  // --- gaz basıncı (fizik-gaz-basinci.js): SI birimleriyle P = P0 ± ρ g h ---
  "fiz9-basinc-acik-manometre-gaz-siralama": {
    order: (s) => {
      const RHO = { 1: 13600, 2: 1000, 3: 800 }, P0 = 101300;
      const P = (X) => P0 + s["u" + X] * RHO[s["i" + X]] * G * (s["h" + X] / 100);
      return { K: P("K"), L: P("L"), M: P("M") };
    },
  },
  // --- akış: kesit–sürat–basınç (fizik-akis-kesit.js): debi Q = A · v ile, basınç sırası 1 / v sırasıyla ---
  "fiz9-akis-sulama-borusu-kesit-surat": (s) => {
    const area = (X) => (s.g ? Math.PI * (s["c" + X] / 2) ** 2 : s["a" + X]);    // cm² (çapta π/4 sadeleşir)
    const Q = area("K") * s.vK;
    return Q / area(s.t === 1 ? "L" : "M");
  },
  "fiz9-akis-dusey-tup-yukseklik-siralama": {
    order: (s) => {
      const Q = 12, v = (n) => Q / n;                                           // aynı debi, sürat ∝ 1 / A
      return { K: -v(s.nK), L: -v(s.nL), M: -v(s.nM) };                         // h ∝ P, P büyük ⇔ v küçük
    },
  },
  "fiz9-akis-gunluk-hayat-surat-basinc-yargi": {
    statements: (s) => {
      // Model: Q = A · v (süreklilik), aynı yükseklikte P + ½ ρ v² = sabit (Bernoulli)
      const Q = 1, Aw = 2, An = 0.5, rho = 1000;
      const vW = Q / Aw, vN = Q / An;
      const PN_minus_PW = 0.5 * rho * (vW * vW - vN * vN);
      // I: metnin iddia ettiği "dar yerde sürat değişimi" işareti (varyant a1, seçenek c1)
      const CLAIM1 = { 1: { 1: 1, 2: -1 }, 2: { 1: -1, 2: 1 }, 3: { 1: 1, 2: -1 } };
      const I = CLAIM1[s.a1][s.c1] === Math.sign(vN - vW);
      // II: iddia edilen P(hızlı) − P(durgun/yavaş) işareti
      const vFast = 20, vSlow = 0, rhoAir = 1.2;
      const fastMinusSlow = 0.5 * rhoAir * (vSlow * vSlow - vFast * vFast);
      const CLAIM2 = { 1: { 1: -1, 2: 1 }, 2: { 1: 1, 2: -1 }, 3: { 1: -1, 2: 1 } };
      const II = CLAIM2[s.a2][s.c2] === Math.sign(fastMinusSlow);
      // III: a3 = 1 dar − geniş basınç farkı işareti; a3 = 2 pipetteki su seviyesi değişimi (+ yükselir)
      let III;
      if (s.a3 === 1) III = (s.c3 === 1 ? -1 : 1) === Math.sign(PN_minus_PW);
      else {
        const P0 = 101300, Ptop = P0 - 0.5 * rhoAir * vFast * vFast;            // pipet ağzında hızlı hava
        const dh = (P0 - Ptop) / (1000 * G);                                     // kaptaki yüzeye P0 etki eder
        III = (s.c3 === 1 ? -1 : 1) === Math.sign(dh);                           // c3 = 1 "alçalır", 2 "yükselir"
      }
      return [I, II, III];
    },
  },
  // --- ısı aktarımı ve iç enerji (fizik-isi-aktarim.js): kendi sınıflama tablosu, satır karşılaştırması, P = kAΔT/ℓ ---
  "fiz9-isi-aktarim-yollari-yalitim-yargi": {
    statements: (s) => {
      const WAY = [0, 1, 1, 1, 2, 2, 2, 3, 3, 3];                              // 1 iletim, 2 konveksiyon, 3 ışıma
      let III;
      if (s.a3 === 1) {
        // vakum: madde gerektiren aktarım yolları engellenir; iddia: c3 = 1 {iletim, konveksiyon}, 2 {ışıma}
        const NEEDS_MATTER = { 1: true, 2: true, 3: false };
        const blocked = [1, 2, 3].filter((w) => NEEDS_MATTER[w]).join(","), claimed = s.c3 === 1 ? "1,2" : "3";
        III = blocked === claimed;
      } else if (s.a3 === 2) {
        const kAir = 0.026, kGlass = 0.9;                                       // W/(m·K)
        const airPoor = kAir < 0.1 * kGlass, claimPoor = s.c3 === 2;            // c3 = 1 "iyi iletir", 2 "iyi iletmez"
        III = claimPoor === airPoor && airPoor;                                  // ısı kaybını ancak kötü iletken azaltır
      } else {
        const kAir = 0.026, Tbody = 37, Tair = 25;                              // hapsolan hava vücuttan soğuk
        III = s.c3 === 1 ? kAir < 0.1 : Tair > Tbody;                           // c3 = 2 "hava vücuda ısı verir"
      }
      return [s.c1 === WAY[s.e1], s.c2 === WAY[s.e2], III];
    },
  },
  "fiz9-isi-iletim-mum-deneyi-degisken-yargi": {
    statements: (s) => {
      const row = (X) => [s["m" + X], s["l" + X], s["k" + X]];
      const onlyDiff = (A, B, k) => A.every((x, i) => (i === k - 1) === (x !== B[i]));
      // III: P = k · A · ΔT / ℓ; mumun erime süresi t = Q / P. Varyanta göre ℓ yarıya iner, A ya da k iki katına çıkar.
      const P = (k, A, l) => (k * A * 80) / l, before = P(1, 1, 1);
      const after = [P(1, 1, 0.5), P(1, 2, 1), P(2, 1, 1)][s.a3 - 1];
      const shorter = 1 / after < 1 / before, claimShorter = s.c3 === 1;
      return [onlyDiff(row("K"), row("L"), s.a1), onlyDiff(row("L"), row("M"), s.a2), claimShorter === shorter];
    },
  },
  "fiz9-isi-iletim-hizi-cubuk-siralama": {
    order: (s) => {
      const P = (X) => (s["k" + X] * s["a" + X] * s["t" + X]) / s["b" + X];
      return { K: P("K"), L: P("L"), M: P("M") };
    },
  },
  "fiz9-isi-ic-enerji-sicaklik-kutle-degisim": {
    changes: (s) => {
      // [önce, sonra] çiftleri: sıcaklık, iç enerji (cal, 0 K'den; erime ısısı 80 cal/g), kütle
      const U = (mIce, mWater, T) => (mIce + mWater) * (T + 273) + 80 * mWater;
      const cases = {
        1: [[s.T0, s.T0], [U(0, s.m0, s.T0), U(0, s.m0 + s.dm, s.T0)], [s.m0, s.m0 + s.dm]],
        2: [[s.T0, s.T0 + s.dT], [U(0, s.m0, s.T0), U(0, s.m0, s.T0 + s.dT)], [s.m0, s.m0]],
        3: [[0, 0], [U(s.mi, s.m0, 0), U(s.mi - s.x, s.m0 + s.x, 0)], [s.mi + s.m0, s.mi + s.m0]],
        4: [[s.T0, s.T0], [U(0, s.m0, s.T0), U(0, s.m0 - s.dm, s.T0)], [s.m0, s.m0 - s.dm]],
        5: [[s.T0, s.T0 - s.dT], [U(0, s.m0, s.T0), U(0, s.m0, s.T0 - s.dT)], [s.m0, s.m0]],
      };
      return cases[s.c];
    },
  },
  // --- genleşme (fizik-genlesme-tyt.js): ΔL = L0 · α · ΔT ile sayısal deneme ---
  "fiz9-genlesme-telafi-cubuk-boyu": (s) => {
    const dT = 37, aK = s.aK * 1e-6, aL = s.aL * 1e-6;
    const LL = (s.LK * aK) / aL;                                               // eşit uzama koşulu
    const x0 = Math.abs(s.LK - LL), x1 = Math.abs(s.LK * (1 + aK * dT) - LL * (1 + aL * dT));
    if (Math.abs(x0 - x1) > 1e-9) return NaN;                                  // x gerçekten sabit mi
    return s.q === 1 ? LL : x0;
  },
  "fiz9-genlesme-grafik-katsayi-siralama": {
    order: (s) => {
      const alpha = (X) => (s["y" + X] / s["t" + X]) / s["l" + X];            // (ΔL/ΔT) / L0
      return { K: alpha("K"), L: alpha("L"), M: alpha("M") };
    },
  },
  "fiz9-genlesme-bimetal-termostat-yargi": {
    statements: (s) => {
      // Timoshenko bimetal eğriliği (eşit kalınlık ve esneklik): κ = 1,5 · (α_alt − α_üst) · ΔT / h.
      // κ > 0: şerit yukarı (üst katman X tarafına) bükülür; eğrilik merkezi bükülme tarafındadır.
      const h = 0.001, kappa = (aTop, aBot, dT) => (1.5 * (aBot - aTop) * 1e-6 * dT) / h;
      const up = (dT) => kappa(s.aX, s.aY, dT) > 0;
      const I = (s.c1 === 1) === up(+60), II = (s.c2 === 1) === up(-30);
      let III;
      if (s.a3 === 1) {
        // Varsayımsal şerit: iki katman da X metalinden; ısıtınca eğrilik sıfır mı?
        const straight = Math.abs(kappa(s.aX, s.aX, 60)) < 1e-12;
        III = (s.c3 === 1) === straight;                                        // c3 = 1 "bükülmeden yalnızca uzar"
      } else {
        // Isıtılan şeritte dış (eğrilik merkezinden uzak) katman: yukarı bükülürse alt (Y), aşağı bükülürse üst (X).
        // Dış katmanın yay uzunluğu (R + h/2)·θ, iç katmanınki (R − h/2)·θ: dıştaki katman daha çok uzamış olmalı.
        const k = kappa(s.aX, s.aY, 60), R = 1 / Math.abs(k), theta = 0.1 * Math.abs(k);   // L0 = 0,1 m
        const outer = k > 0 ? "Y" : "X", inner = outer === "X" ? "Y" : "X";
        const arcOuter = (R + h / 2) * theta, arcInner = (R - h / 2) * theta;
        const strain = (m) => s["a" + m] * 1e-6 * 60;                            // serbest uzama oranı
        const consistent = (arcOuter > arcInner) === (strain(outer) > strain(inner));   // geometri ile genleşme uyumlu mu
        const outerLarger = s["a" + outer] > s["a" + inner];
        III = consistent && (s.c3 === 1) === outerLarger;                       // c3 = 1 "dışta büyük katsayılı metal"
      }
      return [I, II, III];
    },
  },
  // --- termometre ölçekleri (fizik-termometre-tyt.js): iki sabit noktadan doğrusal eşleme ---
  "fiz9-termometre-ev-yapimi-sutun": (s) => {
    const L0 = s.a, L100 = s.a + s.w;                                          // buzlu su, kaynayan su
    const toC = (L) => ((L - L0) / (L100 - L0)) * 100, toL = (C) => L0 + (C / 100) * (L100 - L0);
    return s.q === 1 ? toC(s.c) : toL(s.t);
  },
  "fiz9-termometre-x-celsius-grafik": (s) => {
    const slope = (s.X2 - s.X0) / s.C2, X = (C) => s.X0 + slope * C;
    if (s.q === 2) return X(100);
    let lo = -1000, hi = 1000;                                                 // X(C) − C = 0 ikiye bölme ile
    const g = (C) => X(C) - C;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; }
    return (lo + hi) / 2;
  },
  "fiz9-termometre-c-k-f-yargi": {
    statements: (s) => {
      const dK = s.d, dF = s.d * 180 / 100;
      const shown1 = s.a1 === 1 ? (s.s1 ? s.d : s.d + 273) : (s.s1 ? (9 * s.d) / 5 : (9 * s.d) / 5 + 32);
      const F = 32 + (s.c / 100) * 180, shown2 = s.s2 ? s.F : s.Fw;
      const shown3 = s.s3 ? s.TK - 273 : s.TK + 273;
      return [Math.abs(shown1 - (s.a1 === 1 ? dK : dF)) < 1e-9, Math.abs(shown2 - F) < 1e-9, Math.abs(shown3 - (s.TK - 273)) < 1e-9];
    },
  },
  // --- akımın manyetik etkisi (fizik-manyetizma-tyt.js): B yönü ∝ I × r (Biot–Savart) ---
  "fiz10-manyetizma-duz-tel-pusula-yargi": {
    statements: (s) => {
      const I = [0, 0, s.cur === 1 ? 1 : -1];                                   // +z: kâğıttan dışarı
      const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const code = ([x, y]) => (y > 0 ? 1 : x > 0 ? 2 : y < 0 ? 3 : 4);         // 1 ↑, 2 →, 3 ↓, 4 ←
      const POS = [   // kurguya göre pusula konumları (birim yön; uzaklık sonucu etkilemez)
        { K: [0, 1, 0], L: [1, 0, 0], M: [0, -1, 0] }, { K: [-1, 0, 0], L: [0, 1, 0], M: [1, 0, 0] },
        { K: [0, -1, 0], L: [-1, 0, 0], M: [0, 1, 0] }, { K: [0, 1, 0], L: [0, 1, 0], M: [-1, 0, 0] }, { K: [1, 0, 0], L: [0, -1, 0], M: [1, 0, 0] }];
      const pos = POS[(s.kurgu || 1) - 1];
      return ["K", "L", "M"].map((X) => s["c" + X] === code(cross(I, pos[X])));
    },
  },
  // --- 3. tur, 10. sınıf + AYT (fizik-enerji-tablo.js, fizik-hareket-grafik-yargi.js, fizik-optik-isin-ayna.js,
  //     fizik-elektrik-reosta.js, fizik-ayt-ac-sigac.js, fizik-dalga-yansima-yargi.js):
  //     kinematik, iş–enerji teoremi, vektörel iş, sayısal tümleme, ışın izleme, düğüm gerilimi, karmaşık empedans,
  //     SI birimleriyle Coulomb potansiyeli ve yol integrali ---
  "yazili-enerji-dron-paket-tablo": { parts: {
    0: (s) => s.m * G * s.H,
    1: (s) => s.m * G * s.hL,
    2: (s) => 0.5 * s.m * (2 * G * (s.H - s.hL)),                               // kinematik: v² = 2·g·düşülen yükseklik
    3: (s) => G * Math.sqrt((2 * (s.H - s.hM)) / G),                              // v = g·t, t = √(2Δh/g)
  } },
  "fiz10-enerji-mekanik-surec-degisim": {
    changes: (s) => {
      // iş–enerji: ΔE_mek = korunumsuz kuvvetlerin işi (1 kg için); ΔE_P = g·Δh; ΔE_K = ΔE_mek − ΔE_P
      let h1, h2, k1, Wnc;
      if (s.c === 1) { h1 = s.hK; h2 = s.hL; k1 = s.vK ** 2 / 2; Wnc = 0; }
      else if (s.c === 2) { h1 = s.hA; h2 = s.up ? s.hA + s.dh : s.hA - s.dh; k1 = s.u ** 2 / 2; Wnc = G * (h2 - h1); }   // halat = m·g, sabit sürat
      else if (s.c === 3) { h1 = h2 = 0; k1 = s.va ** 2 / 2; const a = 3, d = (s.va ** 2 - s.vb ** 2) / (2 * a); Wnc = -a * d; } // fren
      else if (s.c === 4) { h1 = h2 = 0; k1 = s.vb ** 2 / 2; const a = 2, d = (s.va ** 2 - s.vb ** 2) / (2 * a); Wnc = a * d; }  // motor
      else { h1 = s.hA; h2 = s.hA - s.dh; k1 = s.u ** 2 / 2; Wnc = -G * s.dh; }   // hava direnci = m·g (limit hız)
      const E1 = G * h1 + k1, E2 = E1 + Wnc, P2 = G * h2;
      return [[G * h1, P2], [k1, E2 - P2], [E1, E2]];
    },
  },
  "yazili-enerji-fx-grafik-kizak": (() => {
    const F = (s, x) => (x < s.x1 ? (s.F0 * x) / s.x1 : x < s.x2 ? s.F0 : s.s * s.F1);   // doğrusal artış, sabit, sabit ±F1
    const W = (s, a, b) => { const n = 20000, h = (b - a) / n; let w = 0; for (let i = 0; i < n; i++) w += F(s, a + (i + 0.5) * h) * h; return w; };
    return { parts: {
      0: (s) => W(s, 0, s.x1),                                                // durgun başlar: E_K(x1) = W(0→x1)
      1: (s) => W(s, s.x2, s.x3),
      2: (s) => W(s, 0, s.x3),
      3: (s) => Math.sqrt((2 * W(s, 0, s.x3)) / s.m),
    } };
  })(),
  "fiz10-is-isaret-rampa-yargi": {
    statements: (s) => {
      // rampa 30°, μ = 0,2, m = 1 kg; vektörlerle W = F · d
      const th = Math.PI / 6, mu = 0.2, up = [Math.cos(th), Math.sin(th)], nrm = [-Math.sin(th), Math.cos(th)];
      const dir = s.dir === 1 ? 1 : -1, d = [dir * up[0], dir * up[1]];
      const Wg = [0, -G], N = [nrm[0] * G * Math.cos(th), nrm[1] * G * Math.cos(th)], fr = [-d[0] * mu * G * Math.cos(th), -d[1] * mu * G * Math.cos(th)];
      const Tm = dir === 1 ? G * Math.sin(th) + mu * G * Math.cos(th) : G * Math.sin(th) - mu * G * Math.cos(th);
      const Tv = [up[0] * Tm, up[1] * Tm];
      const net = [Tv[0] + Wg[0] + N[0] + fr[0], Tv[1] + Wg[1] + N[1] + fr[1]];
      const dot = (F) => F[0] * d[0] + F[1] * d[1], sg = (x) => (Math.abs(x) < 1e-9 ? 0 : Math.sign(x));
      const sign = [Tv, Wg, N, fr, net].map((F) => sg(dot(F)));
      return [1, 2, 3].map((j) => sign[s["k" + j] - 1] === [1, -1, 0][s["c" + j] - 1]);
    },
  },
  "fiz10-enerji-kaynak-ozellik-yargi": {
    statements: (s) => {
      const SRC = [
        { ad: "güneş", yenilenebilir: true, fosil: false, havaya: true }, { ad: "rüzgâr", yenilenebilir: true, fosil: false, havaya: true },
        { ad: "jeotermal", yenilenebilir: true, fosil: false, havaya: false }, { ad: "biyokütle", yenilenebilir: true, fosil: false, havaya: false },
        { ad: "kömür", yenilenebilir: false, fosil: true, havaya: false }, { ad: "doğal gaz", yenilenebilir: false, fosil: true, havaya: false },
        { ad: "petrol", yenilenebilir: false, fosil: true, havaya: false }, { ad: "uranyum", yenilenebilir: false, fosil: false, havaya: false },
      ];
      const key = ["yenilenebilir", "fosil", "havaya"];
      return [1, 2, 3].map((j) => { const v = SRC[s["s" + j] - 1][key[s["p" + j] - 1]]; return s["q" + j] ? v : !v; });
    },
  },
  "fiz10-hareket-vt-dort-aralik-yargi": {
    statements: (s) => {
      const k = [s.k0, s.k1, s.k2, s.k3, s.k4].map((x) => x * s.u), T = s.T;
      const v = (t) => { const i = Math.min(3, Math.floor(t / T)), r = t / T - i; return k[i] + (k[i + 1] - k[i]) * r; };
      const signs = (a, b) => { const out = []; for (let j = 0; j < 2000; j++) { const x = v(a + ((j + 0.5) / 2000) * (b - a)); if (Math.abs(x) > 1e-12) out.push(Math.sign(x)); } return out; };
      const changes = (a, b) => { const g = signs(a, b); let c = 0; for (let j = 1; j < g.length; j++) if (g[j] !== g[j - 1]) c++; return c; };
      const acc = (i) => Math.abs((v((i + 1) * T - 1e-9) - v(i * T)) / T);
      const t1 = s.a1 === 1 ? changes(s.i1 * T, (s.i1 + 1) * T) > 0 : changes(0, 4 * T) === s.nshow;
      const t2 = s.s2 ? acc(s.i2) > acc(s.j2) + 1e-9 : acc(s.i2) < acc(s.j2) - 1e-9;
      let t3;
      if (s.a3 === 1) {
        const a = Math.abs(v(s.i3 * T)), b = Math.abs(v((s.i3 + 1) * T - 1e-9));
        t3 = changes(s.i3 * T, (s.i3 + 1) * T) === 0 && (s.s3 ? b > a + 1e-6 : b < a - 1e-6);
      } else {
        const n = 40000, h = (4 * T) / n; let x = 0;
        for (let j = 0; j < n; j++) x += v((j + 0.5) * h) * h;
        t3 = s.s3 ? x > 1e-6 : x < -1e-6;
      }
      return [t1, t2, t3];
    },
  },
  "fiz10-hareket-at-grafik-son-hiz": (s) => {
    const a = (t) => (t < s.t1 ? s.a1 : t < s.t2 ? 0 : s.a3);
    const n = 30000, h = s.t3 / n; let v = s.v0;
    for (let i = 0; i < n; i++) v += a((i + 0.5) * h) * h;
    return v;
  },
  "fiz11-optik-katman-isin-indis-siralama": {
    order: (s) => {
      const sn = (d) => Math.sin((d * Math.PI) / 180);
      const nK = 1, nL = (nK * sn(s.aK)) / sn(s.aL), nM = (nL * sn(s.aL)) / sn(s.aM);   // Snell, katman katman
      return { K: nK, L: nL, M: nM };
    },
  },
  "fiz11-optik-kuresel-ayna-iki-cisim-yargi": {
    statements: (s) => {
      // ışın izleme: ayna x = 0'da, cisim x = −d'de (boy 1). Çukur: F(−f), M(−2f); tümsek: F(+f), M(+2f) (sanal).
      const meet = (p1, p2, p3, p4) => {
        const d1 = [p2[0] - p1[0], p2[1] - p1[1]], d2 = [p4[0] - p3[0], p4[1] - p3[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
        const t = ((p3[0] - p1[0]) * d2[1] - (p3[1] - p1[1]) * d2[0]) / den;
        return [p1[0] + t * d1[0], p1[1] + t * d1[1]];
      };
      const img = (d) => {
        const sgn = s.mt === 1 ? -1 : 1, F = [sgn * s.f, 0], C = [sgn * 2 * s.f, 0], P = [-d, 1];
        const [x, y] = meet([0, 1], F, P, C);
        return { q: -x, h: y };                // q > 0: aynanın önünde (gerçek)
      };
      const K = img(s.f * s.rK), L = img(s.f * s.rL);
      const one = (X, d, a, sw) => {
        if (a === 1) return sw ? X.q > 0 && X.h < 0 : X.q < 0 && X.h > 0;
        if (a === 2) return sw ? Math.abs(X.h) > 1 : Math.abs(X.h) < 1;
        const shown = sw ? Math.round(10 * Math.abs(X.q)) / 10 : d;
        return Math.abs(shown - Math.abs(X.q)) < 0.051;
      };
      const t3 = s.b3 === 1 ? (s.s3 ? Math.abs(L.q) > Math.abs(K.q) : Math.abs(L.q) < Math.abs(K.q)) : (s.s3 ? Math.abs(L.h) > Math.abs(K.h) : Math.abs(L.h) < Math.abs(K.h));
      return [one(K, s.f * s.rK, s.a1, s.s1), one(L, s.f * s.rL, s.a2, s.s2), t3];
    },
  },
  "fiz11-optik-lamba-tasima-aydinlanma-degisim": {
    changes: (s) => {
      // E = I · (n̂ · r̂) / r², n̂ = (0, 1); P(0, 0), R(x, 0); lamba (lx, ly)
      const E = (I, L, Pt) => { const r = [L[0] - Pt[0], L[1] - Pt[1]], d = Math.hypot(r[0], r[1]); return (I * (r[1] / d)) / (d * d); };
      const P = [0, 0], R = [s.x, 0], L1 = [0, s.h];
      const L2 = s.sc === 1 ? [0, s.h + s.dh] : s.sc === 2 ? [0, s.h - s.dh] : s.sc === 3 ? [s.x / 2, s.h] : [0, s.h];
      const I2 = s.sc === 4 ? s.I + 60 : s.I;
      return [[E(s.I, L1, P), E(I2, L2, P)], [E(s.I, L1, R), E(I2, L2, R)], [4 * Math.PI * s.I, 4 * Math.PI * I2]];
    },
  },
  "fiz11-optik-duzlem-cukur-ayna-goruntu-yeri": (s) => {
    // düzlem ayna x = D'de: lambanın görüntüsü x = 2D − d; çukur ayna için cisim. Işın izleme (boy 1).
    const u = 2 * s.D - s.d, F = [-s.f, 0], C = [-2 * s.f, 0], P = [-u, 1];
    const d1 = [F[0] - 0, F[1] - 1], d2 = [C[0] - P[0], C[1] - P[1]], den = d1[0] * d2[1] - d1[1] * d2[0];
    const t = ((P[0] - 0) * d2[1] - (P[1] - 1) * d2[0]) / den;
    return -(0 + t * d1[0]);
  },
  "fiz10-elektrik-reosta-uc-devre-olcer-degisim": {
    changes: (s) => {
      // düğüm gerilimi yöntemi (üretecin − ucu 0 V, + ucu E)
      const meters = (Rx) => {
        if (s.top === 1) { const a = (s.E / s.R1) / (1 / s.R1 + 1 / s.R2 + 1 / Rx); return [(s.E - a) / s.R1, a / s.R2, s.E - a]; }
        if (s.top === 2) { const b = (s.E / Rx) / (1 / Rx + 1 / s.R1 + 1 / s.R2); return [(s.E - b) / Rx, b / s.R2, b]; }
        const c = (s.E / s.R1) / (1 / s.R1 + 1 / Rx); return [(s.E - c) / s.R1 + s.E / s.R2, s.E / s.R2, s.E - c];
      };
      const A = meters(s.Ra), B = meters(s.up ? 2 * s.Ra : s.Ra / 2);
      return [0, 1, 2].map((i) => [A[i], B[i]]);
    },
  },
  "yazili-elektrik-powerbank-yuk-elektron": { parts: {
    0: (s) => s.I * s.tm * 60,
    1: (s) => (s.Q * 1e-3 * 3600) / s.I / 60,
    2: (s) => (s.I * 1) / 1.6e-19 / 1e18,
  } },
  "fiz11-ac-akim-grafik-ortalama-guc": (s) => {
    // dönem boyunca ortalama alınır; kurgu 2: R istenir, 3: gerilim grafiği (P = ⟨v²⟩/R), 4: Q = P·t, 5: P ve R'den tepe akım
    const k = s.kurgu || 1, n = 20000, mean = (A) => { let m = 0; for (let i = 0; i < n; i++) { const x = A * Math.sin((2 * Math.PI * (i + 0.5)) / n); m += x * x; } return m / n; };
    if (k === 2) return s.P / mean(s.Im);
    if (k === 3) return mean(s.Vm) / s.R;
    if (k === 4) return s.R * mean(s.Im) * s.t;
    if (k === 5) return Math.sqrt(s.P / s.R / mean(1));
    return s.R * mean(s.Im);
  },
  "fiz11-ac-rlc-frekans-reaktans-degisim": {
    changes: (s) => {
      const k = s.kurgu || 1, w = 2 * Math.PI * 50;
      if (k === 2) {
        // f = 50 Hz sabit; L ve C gerçek değerlere çevrilip elemanlar değiştirilir
        const L = s.XL / w, C = 1 / (w * s.XC), j = s.j;
        const L2 = L * [1, 3, 1, 0.25][j - 1], C2 = C * [0.5, 1, 2, 1][j - 1];
        const st = (LL, CC) => { const xl = w * LL, xc = 1 / (w * CC); return [xl, xc, 1 / Math.hypot(s.R, xl - xc)]; };
        const a = st(L, C), b = st(L2, C2);
        return [[a[0], b[0]], [a[1], b[1]], [a[2], b[2]]];
      }
      if (k === 3 || k === 4) {
        // RL (k=3) ya da RC (k=4): f = 50 Hz ; j. durumda f, L (ya da C) ve R değişir; faz = atan(X / R)
        const f1 = 50, j = s.j;
        if (k === 3) {
          const L = s.XL / (2 * Math.PI * f1), fm = [2, 1, 1, 0.5][j - 1], Lm = [1, 1, 2, 1][j - 1], Rm = [1, 2, 2, 0.5][j - 1];
          const st = (f, LL, R) => { const xl = 2 * Math.PI * f * LL; return [xl, Math.hypot(R, xl), Math.atan2(xl, R)]; };
          const a = st(f1, L, s.R), b = st(f1 * fm, L * Lm, s.R * Rm);
          return [[a[0], b[0]], [a[1], b[1]], [a[2], b[2]]];
        }
        const C = 1 / (2 * Math.PI * f1 * s.XC), fm = [2, 1, 1, 4][j - 1], Cm = [1, 1, 2, 1][j - 1], Rm = [1, 2, 2, 3][j - 1];
        const st = (f, CC, R) => { const xc = 1 / (2 * Math.PI * f * CC); return [xc, Math.hypot(R, xc), Math.atan2(xc, R)]; };
        const a = st(f1, C, s.R), b = st(f1 * fm, C * Cm, s.R * Rm);
        return [[a[0], b[0]], [a[1], b[1]], [a[2], b[2]]];
      }
      if (k === 5) {
        // L (mH), C (μF), R: f0 = 1/(2π√LC); rezonansta akım V/R; X_L(f0) = 2π f0 L
        const kL = [1, 1, 4, 4, 2][s.j - 1], kC = [4, 1, 1, 4, 1][s.j - 1], kR = [1, 2, 1, 1, 0.5][s.j - 1];
        const st = (L, C, R) => { const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C)); return [f0, s.V / R, 2 * Math.PI * f0 * L]; };
        const a = st(s.Lm * 1e-3, s.Cu * 1e-6, s.R), b = st(kL * s.Lm * 1e-3, kC * s.Cu * 1e-6, kR * s.R);
        return [[a[0], b[0]], [a[1], b[1]], [a[2], b[2]]];
      }
      const f1 = 50, f2 = f1 * [2, 3, 0.5][s.j - 1], L = s.XL / (2 * Math.PI * f1), C = 1 / (2 * Math.PI * f1 * s.XC);
      const st = (f) => { const xl = 2 * Math.PI * f * L, xc = 1 / (2 * Math.PI * f * C), im = xl - xc; return [xl, xc, 1 / Math.hypot(s.R, im)]; };
      const a = st(f1), b = st(f2);
      return [[a[0], b[0]], [a[1], b[1]], [a[2], b[2]]];
    },
  },
  "fiz-sigac-seri-paralel-yuk": (s) => {
    // C1 ile paralel grup arasındaki yalıtılmış düğümün yükü sıfır: C1(x − V) + C2·x + C3·x = 0
    const x = (s.C1 * s.V) / (s.C1 + s.C2 + s.C3);
    return s.C2 * x;
  },
  "fiz-sigac-levha-baglanti-degisim": {
    changes: (s) => {
      const e0 = 8.85e-12, A0 = 0.01, d0 = s.dmm / 1000, V0 = 12;
      const C0 = (e0 * A0) / d0, Q0 = C0 * V0;            // yük pC cinsinden karşılaştırılır (eşitlik toleransı mutlak)
      const k = s.a === 3 ? s.kap : 1, A = s.a === 4 ? A0 / 2 : A0, d = s.a === 1 ? 2 * d0 : s.a === 2 ? d0 / 2 : d0;
      const C = (k * e0 * A) / d;
      const V = s.b === 1 ? V0 : Q0 / C, Q = s.b === 1 ? C * V0 : Q0;
      return [[Q0 * 1e12, Q * 1e12], [V0, V], [V0 / d0, V / d]];
    },
  },
  "fiz-potansiyel-kareli-iki-yuk-siralama": {
    order: (s) => {
      const k = 9e9, q = 1e-6, c = 0.1, ch = [[1, 2, s.qA], [5, 2, s.qB]];
      const V = (x, y) => ch.reduce((a, [cx, cy, Q]) => a + (k * Q * q) / (c * Math.hypot(x - cx, y - cy)), 0);
      return { K: V(s.xK, s.yK), L: V(s.xL, s.yL), M: V(s.xM, s.yM) };
    },
  },
  "fiz-potansiyel-iki-yuk-tasima-is": (s) => {
    // dış kuvvetin işi: W = −∫ q·E · dl, yol A → (xa, 25 cm) → (xb, 25 cm) → B (yüklere değmez), SI birimleri
    const k = 9e9, ch = [[0, s.Q1 * 1e-6], [0.3, s.Q2 * 1e-6]], q = s.q * 1e-6;
    const E = (x, y) => ch.reduce((a, [cx, Q]) => { const dx = x - cx, r = Math.hypot(dx, y); return [a[0] + (k * Q * dx) / r ** 3, a[1] + (k * Q * y) / r ** 3]; }, [0, 0]);
    const pts = [[s.xa / 100, 0], [s.xa / 100, 0.25], [s.xb / 100, 0.25], [s.xb / 100, 0]];
    let W = 0;
    for (let p = 0; p < 3; p++) {
      const [x1, y1] = pts[p], [x2, y2] = pts[p + 1], n = 20000;
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, e = E(x1 + t * (x2 - x1), y1 + t * (y2 - y1));
        W -= q * (e[0] * (x2 - x1) + e[1] * (y2 - y1)) / n;
      }
    }
    return W * 1000;                                                        // mJ
  },
  "fiz10-dalga-legen-engel-yansima-yargi": {
    statements: (s) => {
      // I: engel x = 0 doğrusu, kaynak (−a, 0). Kaynaktan çıkan ışınları yansıma kanunuyla (gelme açısı = yansıma
      // açısı → x bileşeni ters döner) yansıt, yansıyan ışınları geriye uzat; kesiştikleri nokta görünür merkezdir.
      const src = [-s.a, 0], ys = [-3, -1.5, 0.7, 2.2, 4].map((k) => k * s.a);
      const rays = ys.map((y) => { const d = [0 - src[0], y - src[1]], n = Math.hypot(d[0], d[1]); return { p: [0, y], u: [-d[0] / n, d[1] / n] }; });
      const meet = (r1, r2) => {                                              // p1 + t·u1 = p2 + q·u2 (geri uzantılar)
        const det = r1.u[0] * -r2.u[1] - r1.u[1] * -r2.u[0];
        const dx = r2.p[0] - r1.p[0], dy = r2.p[1] - r1.p[1], t = (dx * -r2.u[1] - dy * -r2.u[0]) / det;
        return [r1.p[0] + t * r1.u[0], r1.p[1] + t * r1.u[1]];
      };
      const pts = rays.slice(1).map((r) => meet(rays[0], r));
      const common = pts.every((q) => Math.hypot(q[0] - pts[0][0], q[1] - pts[0][1]) < 1e-6);
      const behind = pts[0][0];                                               // engelin arkasındaki uzaklık
      let I;
      if (s.a1 === 1) I = common && Math.abs((s.c1 === 1 ? s.a : 2 * s.a) - behind) < 1e-6;
      else I = (s.c1 === 2) === common;                                       // c1 = 2 "dairesel": ışınlar tek noktadan çıkıyorsa
      // II: yansımada ortam (derinlik) aynı → sürat aynı; engele saniyede gelen tepe sayısı = yansıyan tepe sayısı.
      const T = 1 / s.f, vIn = s.lam / T;                                     // ardışık iki tepe arası bir periyotta alınır
      const fRef = vIn / s.lam, vRef = vIn, lamRef = vRef / fRef;
      let II;
      if (s.a2 === 1) II = s.c2 === 1 ? Math.abs(lamRef - s.lam) < 1e-9 : lamRef < s.lam - 1e-9;   // 1 "eşit", 2 "küçük"
      else if (s.a2 === 2) II = Math.abs((s.c2 === 1 ? 2 * s.lam * s.f : s.lam * s.f) - vIn) < 1e-9;
      else II = s.c2 === 1 ? Math.abs(fRef - s.f) < 1e-9 : fRef > s.f + 1e-9;                     // 1 "değişmez", 2 "artar"
      // III: sığ su v = √(g·h) (yalnız derinliğe bağlı), λ = v / f. Derinlik ve frekans oranları keyfî seçilir.
      const vOf = (h) => Math.sqrt(9.81 * h), h1 = 0.02, lam1 = vOf(h1) / s.f;
      let III;
      if (s.a3 === 1) { const lam2 = vOf(h1) / (1.5 * s.f); III = (s.c3 === 1 ? -1 : 1) === Math.sign(lam2 - lam1); }        // 1 "azalır"
      else if (s.a3 === 2) { const lam2 = vOf(1.5 * h1) / s.f; III = (s.c3 === 1 ? -1 : 1) === Math.sign(lam2 - lam1); }   // 1 "azalır"
      else { const dv = vOf(h1) - vOf(h1); III = s.c3 === 1 ? Math.abs(dv) < 1e-12 : dv > 0; }                              // 1 "değişmez"
      return [I, II, III];
    },
  },
  // --- parti 2 (Muzaffer-C): fizik-bilim-kariyer.js — kendi ad/alan tablolarıyla eşleştirme ---
  "fiz9-bilim-kurum-calisma-alani-yargi": {
    statements: (s) => {
      const KUR = ["CERN", "MGM", "KANDILLI", "TENMAK", "UME", "TUA", "TUG"];
      const ALAN = ["parcacik", "hava", "deprem", "nukleer", "metroloji", "uzay", "gozlem"];   // şablondaki alan sırası
      const GERCEK = { CERN: "parcacik", MGM: "hava", KANDILLI: "deprem", TENMAK: "nukleer", UME: "metroloji", TUA: "uzay", TUG: "gozlem" };
      return [1, 2, 3].map((j) => ALAN[s["c" + j] - 1] === GERCEK[KUR[s["k" + j] - 1]]);
    },
  },
  "fiz9-bilim-insani-katki-yargi": {
    statements: (s) => {
      const BI = ["Galilei", "Newton", "Heysem", "Biruni", "Faraday", "Maxwell", "Curie", "Einstein", "Gursey"];
      const KATKI = ["egik-duzlem", "hareket-yasalari", "gorme-optik", "ozkutle", "induksiyon", "em-dalga", "radyoaktivite", "gorelilik", "simetri"];
      const GERCEK = { Galilei: "egik-duzlem", Newton: "hareket-yasalari", Heysem: "gorme-optik", Biruni: "ozkutle", Faraday: "induksiyon", Maxwell: "em-dalga", Curie: "radyoaktivite", Einstein: "gorelilik", Gursey: "simetri" };
      return [1, 2, 3].map((j) => KATKI[s["c" + j] - 1] === GERCEK[BI[s["k" + j] - 1]]);
    },
  },
  "fiz9-bilim-teknoloji-alt-dal-yargi": {
    statements: (s) => {
      const TEK = ["vinc", "buzdolabi", "fiber", "atom-saati", "nukleer-santral", "transistor", "jenerator"];
      const DAL = ["mekanik", "termodinamik", "optik", "atom", "nukleer", "katihal", "elektromanyetizma"];
      const GERCEK = { vinc: "mekanik", buzdolabi: "termodinamik", fiber: "optik", "atom-saati": "atom", "nukleer-santral": "nukleer", transistor: "katihal", jenerator: "elektromanyetizma" };
      return [1, 2, 3].map((j) => DAL[s["c" + j] - 1] === GERCEK[TEK[s["k" + j] - 1]]);
    },
  },
  "yazili-bilim-meteoroloji-staj-olcum": { parts: {
    0: (s) => (s.vk * 1000) / 3600,
    1: (s) => s.P * 100,
    2: (s) => (s.h * 1000) / s.u / 60,
  } },
  // --- parti 2: fizik-hareket-gozlem.js — konum listesi, bacak bacak benzetim, çember geometrisi ---
  "fiz9-hareket-coklu-pozlama-ortalama-surat": (s) => {
    const x = [s.x0];
    for (const d of [s.d1, s.d2, s.d3, s.d4, s.d5]) x.push(x[x.length - 1] + d);
    return (x[s.p2 - 1] - x[s.p1 - 1]) / 100 / ((s.p2 - s.p1) * s.dt);
  },
  "fiz9-hareket-havuz-boy-yuzucu-degisim": {
    changes: (s) => {
      const v = [s.v1, s.v2, s.v3].slice(0, s.n);
      let x = 0, path = 0, time = 0;
      v.forEach((u, i) => { if (i > 0) time += s.tw; const nx = x === 0 ? s.L : 0; path += Math.abs(nx - x); time += s.L / u; x = nx; });
      const t1 = s.L / s.v1;
      return [[s.L, Math.abs(x)], [s.L / t1, path / time], [s.L / t1, Math.abs(x) / time]];
    },
  },
  "fiz9-hareket-cember-yol-ortalama-hiz-surat": (s) => {
    const tur = [1 / 6, 1 / 2, 5 / 6, 3 / 2, 7 / 6][s.k - 1], ang = 2 * Math.PI * tur;
    const kiris = Math.hypot(s.r * Math.cos(ang) - s.r, s.r * Math.sin(ang));
    const yay = 2 * 3 * s.r * tur, t = 60 * s.tdk;
    return (s.q === 1 ? kiris : yay) / t;
  },
  "fiz9-hareket-yorunge-surat-siniflama-yargi": {
    statements: (s) => {
      // kurgu başına örnek no → [doğrusal mı, sürat sabit mi] (kendi sınıflamamız)
      const K = {
        1: { 1: [1, 1], 2: [1, 0], 3: [0, 1], 4: [0, 1], 5: [0, 0], 6: [0, 0], 7: [0, 0], 8: [1, 0] },   // metro, otomobil, akrep, dönme dolap, basket, U rampa, çekiç, düşen taş
        2: { 1: [0, 1], 2: [1, 0], 3: [1, 0], 4: [0, 0], 5: [0, 1], 6: [1, 1] },                         // atlı karınca, kaydırak, düşme kulesi, hız treni, zincirli salıncak, trencik
        3: { 1: [0, 0], 2: [1, 0], 3: [1, 1], 4: [0, 0], 5: [0, 1], 6: [1, 1] },                         // frikik, sprinter, bisikletli, kayakçı, patenci, bowling
        4: { 1: [1, 1], 2: [1, 0], 3: [0, 1], 4: [1, 0], 5: [0, 0], 6: [0, 1] },                         // otobüs, uçak, kavşak, tramvay, kamyon, uydu
        5: { 1: [1, 0], 2: [0, 1], 3: [0, 0], 4: [1, 1], 5: [0, 1], 6: [1, 1] },                         // elma, vantilatör, taş, yaprak, saniye ibresi, limit hızda damla
      }[s.kurgu || 1];
      return [1, 2, 3].map((j) => { const [dog, sab] = K[s["e" + j]]; return (s["yc" + j] === 1) === !!dog && (s["sc" + j] === 1) === !!sab; });
    },
  },

  // --- parti 2: fizik-vektor-gel9.js — bileşen toplama, açıya göre sayısal tarama ---
  "fiz9-vektor-tasima-arabasi-dort-kuvvet": (s) => [[s.f1, s.s1], [s.f2, s.s2], [s.f3, s.s3], [s.f4, s.s4]].reduce((a, [f, d]) => a + f * d, 0),
  "fiz9-vektor-romorkor-bileske-aralik-yargi": {
    statements: (s) => {
      const R = (deg) => { const t = (deg * Math.PI) / 180; return Math.hypot(s.F1 + s.F2 * Math.cos(t), s.F2 * Math.sin(t)); };
      let lo = Infinity, hi = -Infinity;
      for (let d = 0; d <= 180; d += 0.5) { lo = Math.min(lo, R(d)); hi = Math.max(hi, R(d)); }
      const azalir = R(120) < R(60);                                                    // fizik: açı büyüyünce
      const gosterilenAzalir = s.s2 === 1;                                              // metinde yazan iddia
      return [s.x1 >= lo - 1e-9 && s.x1 <= hi + 1e-9, gosterilenAzalir === azalir, Math.abs(s.x3 - R(90)) < 1e-9];
    },
  },
  "yazili-vektor-sandik-iki-ip-bilesen": { parts: {
    0: (s) => s.F2 * COS[s.a],
    1: (s) => s.F2 * SIN[s.a],
    2: (s) => Math.hypot(s.F1 + s.F2 * COS[s.a], s.F2 * SIN[s.a]),
  } },
  // --- parti 2: fizik-akiskan-isi-gel9.js — kendi özkütle tablosu, hâl fonksiyonu, Q = m·L ---
  "fiz9-basinc-emme-pompasi-en-yuksek-sutun": (s) => {
    const RHO = { 1: 1000, 2: 900, 3: 1250, 4: 1200, 5: 800 };                // su, zeytinyağı, gliserin, tuzlu su, alkol
    return (s.P0 * 1000) / (RHO[s.k] * G);
  },
  "fiz9-isi-erime-kaynama-tablo-hal-yargi": {
    statements: (s) => {
      const E = [s.EX, s.EY, s.EZ], K = [s.KX, s.KY, s.KZ];
      const faz = (i, t) => (t < E[i - 1] ? "kati" : t < K[i - 1] ? "sivi" : "gaz");
      const ADLAR = ["kati", "sivi", "gaz"];
      return [ADLAR[s.c1 - 1] === faz(s.a1, s.Te), ADLAR[s.c2 - 1] === faz(s.a2, s.Te), faz(s.a3, s.Te) !== faz(s.a3, s.Te + s.dT)];
    },
  },
  "fiz9-isi-erime-isisi-uc-ornek-siralama": {
    order: (s) => ({ K: s.mK * s.lK, L: s.mL * s.lL, M: s.mM * s.lM }),
  },
  // --- Muzaffer-C parti 2: fizik-hareket-ivme10.js ---
  "fiz10-hareket-uc-arac-ivme-birim-siralama": {
    order: (s) => {
      const V = { 1: [0, 2, 4, 6, 8, 10, 15], 2: [0, 18, 36, 54, 72, 90, 108] };
      const acc = (X) => { const u = s["u" + X], k = u === 1 ? 1 : 1000 / 3600; return Math.abs(V[u][s["j" + X] - 1] - V[u][s["i" + X] - 1]) * k / s["t" + X]; };
      return { K: acc("K"), L: acc("L"), M: acc("M") };
    },
  },
  "fiz10-hareket-xt-iki-arac-sonraki-uzaklik": (s) => {
    // Grafiğin iki noktasından doğru denklemi; ardından t = tq'ya uzatma (adım adım konum toplama)
    const at = (a, b) => { let x = 20 * a; const v = (20 * b - 20 * a) / 10; for (let t = 0; t < s.tq; t++) x += v; return x; };
    return Math.abs(at(s.k0, s.k1) - at(s.l0, s.l1));
  },
  "fiz10-hareket-ucak-pist-durma-degisim": {
    changes: (s) => {
      const durum = (v, a) => { const t = v / a; return [t, v * t - a * t * t / 2, (v * t - a * t * t / 2) / t]; };
      const v2 = s.m === 2 ? s.v0 + 10 : s.m === 3 ? s.v0 - 10 : s.v0;
      const a2 = s.m === 1 ? s.a * 0.6 : s.m === 5 ? s.a * 1.5 : s.a;   // ıslak/buzlu/tozlu yüzey: azalır; ek fren: artar; kütle: değişmez
      const b = durum(s.v0, s.a), c = durum(v2, a2);
      return [[b[0], c[0]], [b[1], c[1]], [b[2], c[2]]];
    },
  },
  "yazili-hareket-surucu-tepki-fren-mesafesi": {
    parts: {
      0: (s) => s.vk * 1000 / 3600,
      1: (s) => (s.vk * 1000 / 3600) * s.tr,
      2: (s) => { const v = s.vk * 1000 / 3600, t = v / s.a; return v * t - s.a * t * t / 2; },
      3: (s) => { const v = s.vk * 1000 / 3600, t = v / s.a; return v * s.tr + v * t - s.a * t * t / 2; },
    },
  },
  // --- Muzaffer-C parti 2: fizik-elektrik-gel10.js, fizik-dalga-gel10.js, fizik-enerji-donusum10.js ---
  "fiz10-elektrik-pil-omru-uc-devre-siralama": {
    order: (s) => {
      // ε = 1 V, R = 1 Ω, Q = 1 birim: her lamba s·ε gerilimde; ana akım l·s·ε/R; her pil kolu bunun 1/p'sini verir.
      const life = (X) => { const I = s["l" + X] * s["s" + X] * 1 / 1; return 1 / (I / s["p" + X]); };
      return { K: life("K"), L: life("L"), M: life("M") };
    },
  },
  "fiz10-elektrik-devre-benzetme-yargi": {
    statements: (s) => {
      // 1 üreteç, 2 tel, 3 akım, 4 potansiyel farkı, 5 direnç, 6 anahtar
      const K = { 1: [1, 2, 3, 4, 5, 6, 5], 2: [1, 2, 3, 4, 5, 6], 3: [1, 2, 3, 4, 5, 6], 4: [1, 2, 3, 4, 5, 6], 5: [1, 2, 3, 4, 5] }[s.kurgu || 1];
      return [1, 2, 3].map((j) => s["c" + j] === K[s["e" + j] - 1]);
    },
  },
  "yazili-elektrik-isitici-tel-olcer-tablosu": {
    parts: {
      0: (s) => { const P = [[s.I1, s.V1], [s.I2, s.V2], [s.I3, s.V3]]; return P.reduce((a, [i, v]) => a + i * v, 0) / P.reduce((a, [i]) => a + i * i, 0); },
      1: (s) => { const R = s.V2 / s.I2; return s.Vq / R; },
      2: (s) => (s.V3 * s.V3) / (s.V1 / s.I1),
    },
  },
  "fiz10-dalga-mekanik-em-enine-boyuna-yargi": {
    statements: (s) => {
      // [mekanik mi, enine mi]
      const K = {
        1: [[1, 1], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]],   // gitar teli, ses, mikrodalga, Wi-Fi, sarmal yay, ip
        2: [[1, 0], [0, 1], [1, 0], [0, 1], [0, 1], [1, 0]],   // ultrason, X ışını, kalp sesi, kızılötesi, gama, şok dalgası
        3: [[1, 0], [1, 1], [0, 1], [0, 1], [1, 0]],           // P, S, radyo, GPS, ses
        4: [[1, 1], [1, 0], [0, 1], [0, 1], [1, 1], [1, 0]],   // keman teli, müzik, ışık, mikrofon radyo, davul zarı, hoparlör önü hava
        5: [[1, 0], [0, 1], [0, 1], [1, 1], [1, 0], [0, 1]],   // sonar, radar, fener, halat, balina, telsiz
      }[s.kurgu || 1];
      const shown = { 1: [1, 1], 2: [1, 0], 3: [0, 1], 4: [0, 0] };
      return [1, 2, 3].map((j) => { const a = K[s["e" + j] - 1], b = shown[s["c" + j]]; return a[0] === b[0] && a[1] === b[1]; });
    },
  },
  "fiz10-dalga-uc-periyodik-hareket-frekans-siralama": {
    order: (s) => {
      const hz = (X) => { const u = s["u" + X]; if (u === 1) return s["a" + X] / s["b" + X]; if (u === 2) return s["r" + X] / 60; return 1 / s["T" + X]; };
      return { K: hz("K"), L: hz("L"), M: hz("M") };
    },
  },
  "fiz10-dalga-deprem-kavram-eslestirme-yargi": {
    // Her kurguda öğeler sırasıyla: odak, merkez üssü, büyüklük, şiddet, fay, artçı
    statements: (s) => { const K = ["odak", "merkez", "buyukluk", "siddet", "fay", "artci"]; return [1, 2, 3].map((j) => K[s["c" + j] - 1] === K[s["e" + j] - 1]); },
  },
  "fiz10-enerji-donusum-cihaz-surec-yargi": {
    statements: (s) => {
      const C = { 1: "kim>elk", 2: "elk>isik", 3: "kin>elk", 4: "isik>elk", 5: "pot>kin", 6: "elk>kin", 7: "kim>isi", 8: "isik>kim", 9: "kim>isik", 10: "kim>kin" };
      const K = {
        1: ["kim>elk", "elk>isik", "elk>kin", "kim>isi", "kin>elk"],
        2: ["kin>elk", "isik>elk", "pot>kin", "kim>isi", "elk>kin"],
        3: ["isik>kim", "kim>isik", "pot>kin", "kim>kin", "kim>isi"],
        4: ["elk>kin", "kim>isi", "kin>elk", "pot>kin", "isik>elk"],
        5: ["pot>kin", "elk>isik", "kin>elk", "kim>elk", "elk>kin"],
      }[s.kurgu || 1];
      return [1, 2, 3].map((j) => C[s["c" + j]] === K[s["e" + j] - 1]);
    },
  },
  // --- Muzaffer-C parti 2: fizik-kuvvet-tyt-gel.js, fizik-manyetizma-tyt-gel.js ---
  "fiz10-kuvvet-etki-tepki-cifti-yargi": {
    statements: (s) => {
      // Her ikili: [kuvvet 1'in etki ettiği cisim, uygulayan, tür, kuvvet 2'nin etki ettiği cisim, uygulayan, tür]
      const D = {
        1: [["kitap", "dunya", "G", "dunya", "kitap", "G"], ["kitap", "dunya", "G", "kitap", "masa", "N"], ["masa", "kitap", "N", "kitap", "masa", "N"], ["zemin", "masa", "N", "masa", "zemin", "N"], ["kitap", "masa", "N", "masa", "zemin", "N"], ["kitap", "dunya", "G", "masa", "dunya", "G"]],
        2: [["avize", "ip", "T", "ip", "avize", "T"], ["avize", "dunya", "G", "avize", "ip", "T"], ["ip", "tavan", "T", "tavan", "ip", "T"], ["avize", "dunya", "G", "dunya", "avize", "G"], ["avize", "ip", "T", "ip", "tavan", "T"], ["avize", "dunya", "G", "ip", "tavan", "T"]],
        3: [["su", "kurek", "F", "kurek", "su", "F"], ["kayik", "dunya", "G", "kayik", "su", "B"], ["su", "kayik", "B", "kayik", "su", "B"], ["oturak", "kurekci", "N", "kurekci", "oturak", "N"], ["kurekci", "dunya", "G", "kurekci", "oturak", "N"], ["kurek", "su", "F", "kayik", "su", "B"]],
        4: [["gaz", "roket", "F", "roket", "gaz", "F"], ["roket", "dunya", "G", "dunya", "roket", "G"], ["roket", "dunya", "G", "roket", "gaz", "F"], ["roket", "rampa", "N", "roket", "dunya", "G"], ["rampa", "roket", "N", "roket", "rampa", "N"], ["roket", "gaz", "F", "roket", "rampa", "N"]],
        5: [["B", "A", "F", "A", "B", "F"], ["A", "dunya", "G", "A", "buz", "N"], ["buz", "B", "N", "B", "buz", "N"], ["B", "A", "F", "B", "buz", "f"], ["A", "dunya", "G", "dunya", "A", "G"], ["B", "A", "F", "buz", "B", "N"]],
      }[s.kurgu || 1];
      const pair = ([o1, b1, t1, o2, b2, t2]) => o1 === b2 && b1 === o2 && t1 === t2 && o1 !== o2;
      return [1, 2, 3].map((j) => (s["c" + j] === 1) === pair(D[s["e" + j] - 1]));
    },
  },
  "fiz9-kuvvet-eylemsizlik-arac-ici-yargi": {
    statements: (s) => {
      // Hareketler: [hız yönü (+1 ileri, −1 geri), değişim]; ivme vektörü (x: aracın önü, y: sol)
      const MOT = [[1, "hiz"], [1, "yav"], [1, "sol"], [1, "sag"], [1, "sabit"], [-1, "yav"]];
      const lean = ([v, k]) => {
        const a = { hiz: [v, 0], yav: [-v, 0], sol: [0, 1], sag: [0, -1], sabit: [0, 0] }[k];
        const L = [-a[0], -a[1]]; // araca göre serbest cismin hareketi ivmenin tersi
        if (L[0] > 0) return 1; if (L[0] < 0) return 2; if (L[1] > 0) return 3; if (L[1] < 0) return 4; return 5;
      };
      return [1, 2, 3].map((j) => s["c" + j] === lean(MOT[s["e" + j] - 1]));
    },
  },
  "fiz9-kuvvet-ivme-kuvvet-grafik-kutle-siralama": {
    // Orijinden geçen doğrunun iki noktasından (0,0) ve (F, a) eğim: a = F / m → m = ΔF / Δa
    order: (s) => { const m = (F, a) => (F - 0) / (a - 0); return { K: m(s.FK, s.aK), L: m(s.FL, s.aL), M: m(s.FM, s.aM) }; },
  },
  "fiz10-manyetizma-uc-miknatis-kutup-yargi": {
    statements: (s) => {
      // 8 yönelimi tara; verilen kutup ve iki itme/çekme gözlemiyle tutarlı olanı bul (1 = N, 0 = S)
      const sols = [];
      for (let k = 0; k < 8; k++) {
        const o = [k & 1, (k >> 1) & 1, (k >> 2) & 1];
        const P = [o[0], 1 - o[0], o[1], 1 - o[1], o[2], 1 - o[2]];
        const given = s.kn === 1 ? s.oK : 1 - s.oK;
        const rep = (a, b) => (P[a - 1] === P[b - 1] ? 1 : 0);
        if (P[s.kn - 1] === given && rep(2, 3) === s.r1 && rep(4, 5) === s.r2) sols.push(P);
      }
      if (sols.length !== 1) throw new Error("kutup ataması tek değil");
      const P = sols[0];
      return [P[s.a1 - 1] === s.n1, P[s.a2 - 1] === s.n2, (P[s.x3 - 1] === P[s.y3 - 1]) === (s.i3 === 1)];
    },
  },
  "fiz10-manyetizma-bobin-kutup-pusula-yargi": {
    statements: (s) => {
      // Halka akımı: ön (z > 0) telde akım +y (u = 1) ya da −y. m = ½ Σ r × dl; dışarıda dipol alanı B ∝ 3(m·r̂)r̂ − m.
      const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const dir = s.u === 1 ? 1 : -1, N = 72;
      let m = [0, 0, 0];
      for (let i = 0; i < N; i++) {
        const t = (2 * Math.PI * i) / N, dt = (2 * Math.PI) / N;
        const r = [0, Math.sin(t), Math.cos(t)];             // t = 0: ön nokta (z = 1)
        const dl = [0, dir * Math.cos(t) * dt, -dir * Math.sin(t) * dt]; // t = 0'da dl = +y·dir
        const c = cross(r, dl); m = m.map((x, k) => x + c[k] / 2);
      }
      const B = (p) => { const rr = Math.hypot(...p), u = p.map((x) => x / rr), d = m[0] * u[0] + m[1] * u[1] + m[2] * u[2]; return u.map((x, k) => (3 * d * x - m[k]) / rr ** 3); };
      const right = (p) => (B(p)[0] > 0 ? 1 : 0);
      const Xnorth = m[0] < 0 ? 1 : 0;                       // alan sol uçtan çıkıyorsa X = N
      const s1 = (s.x1 === 1 ? Xnorth : 1 - Xnorth) === s.n1;
      const s2 = right(s.q2 === 1 ? [-4, 0, 0] : [4, 0, 0]) === s.d2;
      const s3 = s.t3 === 1 ? right([0, 3, 0]) === s.d3 : (1 - Xnorth) === s.d3;
      return [s1, s2, s3];
    },
  },
  "fiz10-manyetizma-pusula-sapma-cografi-yon": (s) => {
    // Coğrafi çerçevede birim vektörler (x: doğu, y: kuzey); açı kuzeyden saat yönünde
    const sgn = s.w === 1 ? 1 : -1, rad = Math.PI / 180;
    const vec = (a) => [Math.sin(a * rad), Math.cos(a * rad)];
    const bearing = (v) => ((Math.atan2(v[0], v[1]) / rad) % 360 + 360) % 360;
    const mN = vec(sgn * s.dd);
    if (s.q === 1) {
      // manyetik kuzeyi al° saat yönünde döndür
      const c = Math.cos(-s.al * rad), si = Math.sin(-s.al * rad);
      return Math.round(bearing([c * mN[0] - si * mN[1], si * mN[0] + c * mN[1]]) * 1e6) / 1e6;
    }
    const t = vec(s.al); // hedef; manyetik kuzeyden saat yönündeki açı
    const ang = Math.atan2(mN[1] * t[0] - mN[0] * t[1], mN[0] * t[0] + mN[1] * t[1]) / rad;
    return Math.round((((ang % 360) + 360) % 360) * 1e6) / 1e6;
  },
  // --- Muzaffer-C parti 2: fizik-elektrostatik-tyt-gel.js ---
  "fiz10-elektrostatik-surtunme-dizisi-yargi": {
    statements: (s) => {
      // Elektron ilgisi dizideki sırayla artar; sürtünmede elektronlar ilgisi küçükten büyüğe geçer, yükler ±1 birim
      const rub = (a, b) => { const q = {}; q[a] = b > a ? 1 : -1; q[b] = -q[a]; return q; };
      const q1 = rub(s.a1, s.b1), q2 = rub(s.a2, s.b2), qa = rub(s.a3, s.b3)[s.a3], qx = rub(s.x3, s.y3)[s.x3];
      const loser = q2[s.a2] > 0 ? s.a2 : s.b2;
      const F = qa * qx; // Coulomb: F > 0 itme
      return [(q1[s.a1] > 0) === (s.n1 === 1), s.L2 === loser, (F > 0) === (s.i3 === 1)];
    },
  },
  "yazili-elektrostatik-surtunme-elektron-sayisi": {
    parts: {
      0: (s) => Math.round((Math.abs(s.q) * 1e-9) / 1.6e-19 / 1e9 * 1e6) / 1e6,
      1: (s) => 0 - s.q, // toplam yük korunur: q + q' = 0
    },
  },
  "fiz10-elektrostatik-alan-cizgisi-yargi": {
    statements: (s) => {
      // L'ye K'nin uyguladığı Coulomb kuvveti: K → L yönünde (+x) ise itme
      const k = 9e9, r = 1, Fx = (k * s.qK * s.qL) / (r * r);
      const rep = Fx > 0;
      return [(s.qK > 0) === (s.n1 === 1), (Math.abs(s.qK) > Math.abs(s.qL)) === (s.b2 === 1), s.t3 === 1 ? rep === (s.i3 === 1) : (s.qL > 0) === (s.i3 === 1)];
    },
  },
  // --- Muzaffer-C parti 2: fizik-optik-tyt-gel.js ---
  "fiz10-optik-renkli-isik-cisim-rengi-yargi": {
    statements: (s) => {
      // Renk kodu − 1 = RGB bit maskesi (1 kırmızı, 2 yeşil, 4 mavi); ideal filtre ve boya: kesişim
      const m = (c) => c - 1, inc = m(s.Lc) & m(s.Fc);
      return [1, 2, 3].map((j) => s["c" + j] - 1 === (inc & m(s["O" + j])));
    },
  },
  "fiz10-optik-genis-kaynak-golge-alani-degisim": {
    changes: (s) => {
      // Işın kesişimi: kaynak kenarı (0, ys) → engel kenarı (d, yo) doğrusu perdede (x = L) nereye düşer
      const atScreen = (ys, yo, d, L) => ys + ((yo - ys) * L) / d;
      const radii = (Ds, Do, d, L) => {
        const rs = Ds / 2, ro = Do / 2;
        const umb = Math.abs(atScreen(rs, ro, d, L));      // aynı taraftaki kenarlardan: tam gölge sınırı
        const pen = Math.abs(atScreen(-rs, ro, d, L));     // çapraz kenarlardan: yarı gölgenin dış sınırı
        return [umb, pen];
      };
      const Ds2 = s.sc === 4 ? s.Ds + 4 : s.Ds, Do2 = s.sc === 5 ? s.Do + 4 : s.Do;
      const d2 = s.sc === 1 ? s.d + s.dl : s.sc === 2 ? s.d - s.dl : s.d, L2 = s.sc === 3 ? s.L + s.dl : s.L;
      const [u1, p1] = radii(s.Ds, s.Do, s.d, s.L), [u2, p2] = radii(Ds2, Do2, d2, L2);
      const A = (r) => Math.PI * r * r;
      return [[A(u1), A(u2)], [A(p1) - A(u1), A(p2) - A(u2)], [A(p1), A(p2)]];
    },
  },
  "fiz10-optik-karanlik-kutu-goruntu-boyu": (s) => {
    // Delik orijinde; cisim ucu (−a, h), ekran x = +b. Ters görüntünün yüksekliği doğru denklemiyle; bilinmeyen ikiye bölmeyle
    const img = (h, a, b) => Math.abs((h / -a) * b);
    const solve = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
    switch (s.kurgu || 1) {
      case 1: return img(s.h * 100, s.a * 100, s.b);                                   // cm
      case 2: { const D = s.tb === 1 ? 1.4e6 : 3480, L = s.tb === 1 ? 1.5e8 : 384000; return img(D * 1e5, L * 1e5, s.b) * 10; } // mm
      case 3: return img(s.h, s.a, s.b);
      case 4: return solve((x) => img(s.H * 100, x * 100, s.b) - s.hi, 1, 1e5);
      default: return solve((H) => img(H * 100, s.x * 100, s.e * 100) - s.hi, 0.01, 1e4);
    }
  },
  "fiz10-optik-boy-aynasi-kendini-gorme-yargi": {
    statements: (s) => {
      // Ayna x = 0 düzleminde; göz (x, e). P noktasının görüntüsü (−x, y); göz–görüntü doğrusu aynayı hangi yükseklikte keser
      const X = s.x * 100, e = s.H - s.g;
      const cut = (y, xx = X) => e + ((y - e) * xx) / (xx + xx);
      const sees = (y, b, t, xx) => { const c = cut(y, xx); return c >= b - 1e-9 && c <= t + 1e-9; };
      const feet = sees(0, s.bm, s.tp, X), head = sees(s.H, s.bm, s.tp, X);
      // III: sayısal deneme — uzaklık değişince görülen aralık; en kısa ayna; alt kenar sınırı
      const band = (xx) => [cut(0, xx), cut(s.H, xx)];
      const [a1, b1] = band(X), [a2, b2] = band(X * 2);
      const same = Math.abs(a1 - a2) < 1e-9 && Math.abs(b1 - b2) < 1e-9;
      const minLen = b1 - a1, maxBottom = a1;
      const t3 = [!same ? 1 : 0, same ? 1 : 0, Math.abs(minLen - s.H / 2) < 1e-9 ? 1 : 0, Math.abs(minLen - s.H) < 1e-9 ? 1 : 0, Math.abs(maxBottom - e / 2) < 1e-9 ? 1 : 0, Math.abs(maxBottom - s.H / 2) < 1e-9 ? 1 : 0][s.t3 - 1];
      return [feet === (s.c1 === 1), head === (s.c2 === 1), t3 === 1];
    },
  },
  // --- 4. tur AYT (questions/fizik-dalga-ayt.js) ---
  "fiz12-dalga-tek-yarik-merkez-genislik": (s) => {
    // birinci minimum: a·sinθ = λ ; perdede y = L·tanθ ; genişlik iki yan arası
    const th = Math.asin((s.lam * 1e-9) / (s.a * 1e-3));
    return 2 * s.L * Math.tan(th) * 1000;
  },
  "fiz12-dalga-young-duzenek-degisim": {
    changes: (s) => {
      const c = 3e8;
      const b = { lam: s.sc === 6 ? s.lb : s.lr, n: 1, d: s.d, L: s.L };
      const a = { ...b };
      if (s.sc === 1) a.d = s.k * s.d;
      else if (s.sc === 2) a.L = s.k * s.L;
      else if (s.sc === 3) a.n = 4 / 3;
      else if (s.sc === 4) a.lam = s.lb;
      else if (s.sc === 5) { a.L = s.L / 2; a.d = s.d / 3; }
      else { a.lam = s.lr; a.d = 1.5 * s.d; }
      // birinci aydınlığın perdedeki yeri (d·sinθ = λ_ortam), saçak aralığı = y₁ − y₀
      const dx = (o) => o.L * Math.tan(Math.asin((o.lam * 1e-9) / o.n / (o.d * 1e-3)));
      return [[dx(b), dx(a)], [b.lam / b.n, a.lam / a.n], [c / (b.lam * 1e-9), c / (a.lam * 1e-9)]];
    },
  },
  "fiz12-dalga-young-p-noktasi-yargi": {
    statements: (s) => {
      // faz farkı = 2π·Δ/λ_ortam ; aydınlık: cos = 1, karanlık: cos = −1
      const kind = (lamMed) => { const c = Math.cos((2 * Math.PI * s.D) / lamMed); return c > 1 - 1e-9 ? "A" : c < -1 + 1e-9 ? "K" : "-"; };
      let count = 0;
      for (let m = 1; m * s.lam < s.D - 1e-9; m++) count++;
      const n = s.ni === 1 ? 4 / 3 : 1.5;
      return [kind(s.lam) === (s.q1 === 1 ? "A" : "K"), s.nbs === count, kind(s.lam / n) === (s.q3 === 1 ? "A" : "K")];
    },
  },
  "fiz12-dalga-doppler-gozlemci-siralama": {
    order: (s) => {
      // iki ardışık dalga tepesinin gözlemciye varış zamanları farkından frekans (ses 340 m/s)
      const v = 340, T0 = 1 / s.f0, out = {};
      for (const X of ["K", "L", "M"]) {
        const ahead = s["p" + X] === 1, u = s["u" + X], m = s["m" + X];
        const x0 = ahead ? 600 : -600;
        const w = m === 0 ? 0 : (m === 1) === ahead ? -u : u;
        // ön: x0 + w·t − vs·te = v·(t − te) ; arka: vs·te − x0 − w·t = v·(t − te)
        const arr = (te) => (ahead ? (x0 - s.vs * te + v * te) / (v - w) : (s.vs * te - x0 + v * te) / (v + w));
        out[X] = 1 / (arr(T0) - arr(0));
      }
      return out;
    },
  },
  "yazili-dalga-young-hava-su": { parts: {
    0: (s) => s.L * Math.tan(Math.asin((s.lam * 1e-9) / (s.d * 1e-3))) * 1000,
    1: (s) => ((s.d * 1e-3 * s.yP * 1e-3) / s.L) * 1e9,
    3: (s) => s.L * Math.tan(Math.asin((s.lam * 1e-9 * 0.75) / (s.d * 1e-3))) * 1000,
  } },
  // --- 4. tur AYT (questions/fizik-enerji-makine-ayt.js) ---
  "fiz12-enerji-rampa-puruzlu-yay-sikisma": (s) => {
    // kinematik: rampanın dibinde v² = 2gh, pürüzlü bölgede a = −μg, yayda BHH genliği x = v·√(m/k)
    const k = s.kurgu || 1;
    if (k === 2) return Math.sqrt(s.v * s.v - 2 * s.mu * G * s.d) * Math.sqrt(s.m / s.k) * 100;   // vagonet: υ₀ verilmiş
    if (k === 3) {
      // yaydan ayrılış hızı υ = ω·x (ω = √(k/m)); pürüzlü bölgede υ² azalır; rampada h = υ²/2g
      const x = s.xc / 100, v2 = (s.k / s.m) * x * x - 2 * s.mu * G * s.d;
      return (v2 / (2 * G)) * 100;
    }
    if (k === 4) {
      // yaya çarpma hızı x = υ·√(m/k) → υ² = x²·k/m ; pürüzlü bölgede υ² = 2gh − 2μgd → μ
      const x = s.xc / 100, v2 = (x * x * s.k) / s.m;
      return (2 * G * s.h - v2) / (2 * G * s.d);
    }
    if (k === 5) {
      // adım adım: iniş υ² = 2gh, halı (−2μgd), yay hızı tersler, halı (−2μgd), çıkış h' = υ²/2g (cm)
      let v2 = 2 * G * (s.h / 100);
      for (let i = 0; i < 2; i++) v2 -= 2 * s.mu * G * (s.d / 100);
      return (v2 / (2 * G)) * 100;
    }
    const v2 = 2 * G * s.h - 2 * s.mu * G * s.d;
    return Math.sqrt(v2) * Math.sqrt(s.m / s.k) * 100;
  },
  "fiz12-enerji-yay-fx-grafik-enerji-siralama": {
    order: (s) => {
      // E = ∫ F dx (yamuk kuralı, F = k·x), x cm ve F N cinsinden
      const W = (k, x) => { let e = 0; const n = 400; for (let i = 0; i < n; i++) e += (k * (i * x / n) + k * ((i + 1) * x / n)) / 2 * (x / n); return e; };
      const ku = s.kurgu || 1, out = {};
      if (ku === 2) { for (const X of ["K", "L", "M"]) { const x = s["x" + X]; out[X] = W((s["m" + X] / 1000) * G / x, x); } return out; }   // dengede k = m·g / x
      if (ku === 3) { for (const X of ["K", "L", "M"]) { const x = s["x" + X]; out[X] = W(s["F" + X] / x, x); } return out; }             // doğru: k = F / x
      if (ku === 4) { for (const X of ["K", "L", "M"]) out[X] = W(s["k" + X] / 100, s["x" + X]); return out; }                          // N/m → N/cm
      if (ku === 5) {
        // her yayın uzaması: K tek yay G/k; L iki yay, her biri G taşır; M iki yay, her biri G/2 taşır — Σ ∫ k·x dx
        const k = s.k, x = (F) => F / k;
        return { K: W(k, x(s.GK)), L: 2 * W(k, x(s.GL)), M: 2 * W(k, x(s.GM / 2)) };
      }
      const xOf = (k, X) => (s.sc === 1 ? s.xs : s.sc === 2 ? s.Fs / k : s["x" + X]);
      for (const X of ["K", "L", "M"]) out[X] = W(s["k" + X], xOf(s["k" + X], X));
      return out;
    },
  },
  "yazili-enerji-vinc-verim": { parts: {
    // kurgu: k3 yolcu kütlesi M; k4 metabolik güç W cinsinden; k5 hidroelektrik (kütle = debi · süre, verim = elektrik / potansiyel)
    0: (s) => ((s.kurgu === 3 ? s.M : s.kurgu === 5 ? s.q * s.t : s.m) * G * s.h) / 1000,
    1: (s) => (s.kurgu === 4 ? (s.P * s.t) / 1000 : s.P * s.t),
    2: (s) => {
      const k = s.kurgu || 1, Wp = (k === 3 ? s.M : k === 5 ? s.q * s.t : s.m) * G * s.h, We = (k === 4 ? s.P : s.P * 1000) * s.t;   // J
      return (k === 5 ? We / Wp : Wp / We) * 100;
    },
  } },
  "fiz12-makine-cikrik-verim-kuvvet": (s) => {
    // bir turda: giren iş F·2πR, yüke aktarılan G·2πr ; η = çıkan / giren
    const r = s.D / 2 / 100, R = s.R / 100;
    return (s.G * 2 * Math.PI * r) / ((s.eta / 100) * 2 * Math.PI * R);
  },
  "fiz12-makine-vida-kriko-kuvvet": (s) => (s.G * (s.a / 1000)) / ((s.eta / 100) * 2 * 3 * (s.R / 100)),
  "fiz12-makine-makara-duzenek-kuvvet-siralama": {
    order: (s) => {
      // her hareketli makara için 2·T_üst = T_alt + P ; sabit makara yalnız yön değiştirir
      const movable = { 1: 0, 2: 1, 3: 2, 4: 1 }, out = {};
      for (const X of ["K", "L", "M"]) { let T = s["G" + X]; for (let i = 0; i < movable[s["t" + X]]; i++) T = (T + s.P) / 2; out[X] = T; }
      return out;
    },
  },
  "fiz12-denge-merdiven-zemin-surtunme": (s) => {
    // üst uca (duvara değdiği noktaya) göre tork; zeminin düşey tepkisi N = P + G
    const N = s.P + s.G, xs = (s.s / s.L) * s.b;
    return (N * s.b - s.P * (s.b / 2) - s.G * (s.b - xs)) / s.H;
  },
  "fiz12-denge-kalas-iki-destek-tepki-degisim": {
    changes: (s) => {
      // B'ye göre tork: N_A·x_B = P·(x_B − L/2) + G·(x_B − x)
      // ek kutu: B'nin üstünde (x = x_B) torku sıfır, A'nın üstünde (x = 0) kolu x_B
      const st = (xB, x, qA, qB) => { const NA = (s.P * (xB - s.L / 2) + s.G * (xB - x) + qA * xB) / xB; return [NA, s.P + s.G + qA + qB - NA, s.G * x]; };
      const x2 = s.sc === 1 ? s.xc + 1 : s.sc === 2 ? s.xc - 1 : s.xc, xB2 = s.sc === 3 ? s.xB - 1 : s.sc === 4 ? s.xB + 1 : s.xB;
      const a = st(s.xB, s.xc, 0, 0), b = st(xB2, x2, s.sc === 6 ? s.Q : 0, s.sc === 5 ? s.Q : 0);
      return [[a[0], b[0]], [a[1], b[1]], [a[2], b[2]]];
    },
  },
  // --- 4. tur AYT (questions/fizik-donme-ayt.js) ---
  "fiz12-acisal-momentum-patenci-is": (s) => {
    // L sabitken I yavaşça I₁'den I₂'ye inerken yapılan iş: W = ∫ L²/(2I²) dI (sayısal)
    const L = s.I1 * s.w1, I2 = s.I1 / s.k, n = 20000; let W = 0;
    for (let i = 0; i < n; i++) { const I = I2 + ((i + 0.5) * (s.I1 - I2)) / n; W += ((L * L) / (2 * I * I)) * ((s.I1 - I2) / n); }
    return W;
  },
  "fiz12-acisal-momentum-platform-kil-yargi": {
    statements: (s) => {
      const r = s.R / s.e, Ip = 0.5 * s.M * s.R * s.R, L = Ip * s.w0, w2 = L / (Ip + s.m * r * r);
      const K1 = 0.5 * Ip * s.w0 * s.w0, K2 = 0.5 * (Ip + s.m * r * r) * w2 * w2;
      const dir = Math.abs(K2 - K1) < 1e-9 ? 3 : K2 > K1 ? 1 : 2;
      const Lb = s.q3 === 1 ? L : Ip * s.w0, La = s.q3 === 1 ? (Ip + s.m * r * r) * w2 : Ip * w2;
      return [Math.abs(s.ws - w2) < 1e-9, dir === s.q2, Math.abs(La - Lb) < 1e-9];
    },
  },
  "fiz12-donme-yuvarlanma-surat-siralama": {
    order: (s) => {
      // 30°'lik eğimde a = g·sinθ / (1 + I/(m·r²)), yol h / sinθ, υ = √(2·a·yol)
      const c = { 1: 1, 2: 0.5, 3: 0.4, 4: 0 }, th = Math.PI / 6, out = {};
      for (const X of ["K", "L", "M"]) { const a = (G * Math.sin(th)) / (1 + c[s["t" + X]]); out[X] = Math.sqrt(2 * a * (s["h" + X] / Math.sin(th))); }
      return out;
    },
  },
  // --- 4. tur AYT (questions/fizik-elektrik-ayt.js) ---
  "fiz-potansiyel-kure-vr-grafik-is": (s) => {
    // R = 0,1 m seçilir; Q = V₀·R/k. Dış kuvvetin işi W = −∫(nR→R) q·E dr, E = kQ/r² (sayısal)
    const k = 9e9, R = 0.1, Q = (s.V0 * R) / k, q = s.q * 1e-6, n = 20000; let W = 0;
    for (let i = 0; i < n; i++) { const r = s.n * R - ((i + 0.5) * (s.n * R - R)) / n; W += q * ((k * Q) / (r * r)) * ((s.n * R - R) / n); }
    return W * 1000;
  },
  "fiz-sigac-karma-enerji-siralama": {
    order: (s) => {
      // L–M arasındaki düğümün yükü sıfır: C_L·(x − V) + C_M·x = 0
      const x = (s.C2 * s.V) / (s.C2 + s.C3);
      return { K: 0.5 * s.C1 * s.V * s.V, L: 0.5 * s.C2 * (s.V - x) ** 2, M: 0.5 * s.C3 * x * x };
    },
  },
  "fiz-potansiyel-es-potansiyel-yargi": {
    statements: (s) => {
      const ku = s.kurgu || 1, sgnW = (W) => (W > 1e-12 ? 1 : W < -1e-12 ? 2 : 3);
      if (ku === 2) {
        // levhalar (5 yüzey), kV ve cm; negatif toz: W = q·(V_K − V_M), q < 0
        const V = [0, 1, 2, 3, 4].map((j) => (s.V * (s.pl === 1 ? j : 4 - j)) / 4), E = V.reduce((a, b) => Math.max(a, b)) / (s.D / 100);
        const W = -1 * (V[s.jK] - V[s.jM]), right = V[4] < V[0];
        return [Math.abs(s.Es - E) < 1e-9, sgnW(W) === s.q2, right === (s.q3 === 1)];
      }
      if (ku === 3) {
        // yatay yüzeyler, potansiyel yükseklikle artar; E = ΔV/Δh; alan aşağı
        const V = (j) => j * s.E0 * s.dh, E = (V(1) - V(0)) / s.dh, W = 1 * (V(s.jK) - V(s.jM)), down = V(3) > V(0);
        return [Math.abs(s.Es - E) < 1e-9, sgnW(W) === s.q2, down === (s.q3 === 1)];
      }
      if (ku === 4) {
        // zar: dış 0, iç −Vm (mV), kalınlık dz nm; E (10⁶ V/m) = (Vm·10⁻³ V)/(dz·10⁻⁹ m)/10⁶
        const V = (j) => (-s.Vm * j) / 3, E = (s.Vm * 1e-3) / (s.dz * 1e-9) / 1e6, W = 1 * (V(s.jK) - V(s.jM)), inward = V(0) > V(3);
        return [Math.abs(s.Es - E) < 1e-9, sgnW(W) === s.q2, inward === (s.q3 === 1)];
      }
      if (ku === 5) {
        // elektron (q = −e): W = −e·(V_K − V_M) = ΔE_k; eV cinsinden
        const V = [0, 1, 2, 3].map((j) => s.V0 + s.sg * j * s.dV), dEk = -(V[s.jK] - V[s.jM]);
        return [s.s1 === 1 ? dEk > 0 : dEk < 0, Math.abs(s.Ws - Math.abs(dEk)) < 1e-9, (V[3] < V[0]) === (s.q3 === 1)];
      }
      const V = [0, 1, 2, 3].map((j) => s.V0 + s.sg * j * s.dV), dm = s.d / 100;
      const E = Math.abs(V[1] - V[0]) / dm;
      const W = 1 * (V[s.jK] - V[s.jM]);                       // +1 C için elektriksel kuvvetin işi
      const sign = W > 0 ? 1 : W < 0 ? 2 : 3;
      const fieldRight = V[3] < V[0];                           // alan potansiyelin azaldığı yöne
      return [Math.abs(s.Es - E) < 1e-9, sign === s.q2, fieldRight === (s.q3 === 1)];
    },
  },
  "fiz-potansiyel-itilen-kure-surat": (s) => {
    // itme kuvvetinin r₁'den r₂'ye işi (sayısal integral) = ½·m·υ²
    const k = 9e9, Qq = s.Q * 1e-6 * s.q * 1e-6, a = s.r1 / 100, b = s.r2 / 100, n = 20000; let W = 0;
    for (let i = 0; i < n; i++) { const r = a + ((i + 0.5) * (b - a)) / n; W += ((k * Qq) / (r * r)) * ((b - a) / n); }
    return Math.sqrt((2 * W) / (s.m / 1000));
  },
  "fiz-manyetik-tel-halka-merkez-bileske": (s) => {
    // Biot–Savart (μ₀/4π = 10⁻⁷), z ekseni sayfadan dışarı. Halka katkısı metindeki π = 3 için 3/π ile ölçeklenir.
    const n = 20000; let Bw = 0, Bl = 0;
    const d = s.d / 100, r = s.r / 100, dir = s.up ? 1 : -1;
    for (let i = 0; i < n; i++) {           // tel: y = d·tanθ
      const th = -Math.PI / 2 + ((i + 0.5) * Math.PI) / n, y = d * Math.tan(th), dy = (d / Math.cos(th) ** 2) * (Math.PI / n);
      const rx = d, ry = -y, rr = Math.hypot(rx, ry);       // kaynaktan (−d, y) O'ya
      Bw += (1e-7 * s.I1 * (0 * ry - dir * dy * rx)) / rr ** 3;
    }
    for (let i = 0; i < n; i++) {           // halka: saat yönü → açı azalır
      const ph = (2 * Math.PI * (i + 0.5)) / n, sgn = s.cw ? -1 : 1;
      const dlx = -Math.sin(ph) * sgn * r * (2 * Math.PI / n), dly = Math.cos(ph) * sgn * r * (2 * Math.PI / n);
      const rx = -r * Math.cos(ph), ry = -r * Math.sin(ph);
      Bl += (1e-7 * s.I2 * (dlx * ry - dly * rx)) / r ** 3;
    }
    return Math.abs(Bw + Bl * (3 / Math.PI)) * 1e6;
  },
  "fiz11-manyetik-makara-degisiklik-degisim": {
    changes: (s) => {
      const k = s.kurgu || 1;
      if (k === 2) {
        // akım kaynağı: I sabit; R = ρ·(N·2πa) / kesit ; B = μ₀·μr·N·I/ℓ ; U = I·R ; P = I²·R
        const rho = 0.02, a = 0.02, l0 = 0.2, mu0 = 4e-7 * Math.PI;
        const st = (N, l, mur, kes) => { const R = (rho * N * 2 * Math.PI * a) / kes; return [(mu0 * mur * N * s.I) / l, s.I * R, s.I * s.I * R]; };
        const A = st(s.N, l0, 1, 1);
        const B = [st(2 * s.N, l0, 1, 1), st(s.N, 2 * l0, 1, 1), st(s.N, l0, 200, 1), st(s.N, l0, 1, 2), st(s.N / 2, l0, 1, 1)][s.sc - 1];
        return [0, 1, 2].map((i) => [A[i], B[i]]);
      }
      if (k === 3) {
        // F/ℓ = μ₀·IK·IL / (2π·d); alanlar B = μ₀·I / (2π·d)
        const mu = 2e-7, f = (IK, IL, d) => [(mu * IK) / d, (mu * IL) / d, (mu * IK * IL) / d], d0 = s.d / 100;
        const A = f(s.IK, s.IL, d0);
        const B = [f(2 * s.IK, s.IL, d0), f(s.IK, s.IL, 2 * d0), f(3 * s.IK, s.IL, 3 * d0), f(s.IK, 2 * s.IL, d0), f(s.IK / 2, 2 * s.IL, d0)][s.sc - 1];
        return [0, 1, 2].map((i) => [A[i], B[i]]);
      }
      if (k === 4) {
        // ε = B·L·v ; I = ε/R ; F = B·I·L
        const f = (B, L, v, R) => { const e = B * L * v, I = e / R; return [e, I, B * I * L]; };
        const A = f(s.B, s.L, s.v, s.R);
        const B = [f(s.B, s.L, 2 * s.v, s.R), f(s.B, s.L, s.v, 2 * s.R), f(s.B, 2 * s.L, s.v, 2 * s.R), f(s.B, s.L, 2 * s.v, 2 * s.R), f(s.B, s.L, s.v, s.R / 2)][s.sc - 1];
        return [0, 1, 2].map((i) => [A[i], B[i]]);
      }
      if (k === 5) {
        // Lorentz kuvveti = merkezcil: r = m·v / (q·B), T = 2π·m / (q·B), K = ½ m v²
        const f = (m, v, B) => [(m * v) / B, (2 * Math.PI * m) / B, 0.5 * m * v * v], v0 = s.v * 1e6;
        const A = f(1, v0, s.B);
        const B = [f(1, 2 * v0, s.B), f(1, v0, 2 * s.B), f(4, v0 / 2, s.B), f(1, 2 * v0, 2 * s.B), f(2, v0, 2 * s.B)][s.sc - 1];
        return [0, 1, 2].map((i) => [A[i], B[i]]);
      }
      // fiziksel model: tel direnci = ρ·uzunluk, uzunluk = N·2πa ; B = μ₀·μr·N·I/ℓ ; P = V·I
      const rho = 0.02, a = 0.02, l0 = 0.2, mu0 = 4e-7 * Math.PI;
      const st = (N, l, V, mur) => { const R = rho * N * 2 * Math.PI * a, I = V / R; return [I, (mu0 * mur * N * I) / l, V * I]; };
      const A = st(s.N, l0, s.V, 1);
      const B = s.sc === 1 ? st(2 * s.N, l0, s.V, 1) : s.sc === 2 ? st(s.N, 2 * l0, s.V, 1) : s.sc === 3 ? st(s.N, l0, s.V, 200) : s.sc === 4 ? st(s.N, l0, 2 * s.V, 1) : st(s.N / 2, l0, s.V, 1);
      return [0, 1, 2].map((i) => [A[i], B[i]]);
    },
  },
  "fiz11-induksiyon-cerceve-alana-giris-yuk": (s) => {
    // zaman adımlarıyla: akı Φ(t) = B·a·(υt) ; I = (dΦ/dt)/R ; q = Σ I·dt
    // kurgu 2: çıkış, R istenir; 3: B istenir; 4: durgun kare halka, B → 0; 5: ilk x cm girer
    const k = s.kurgu || 1;
    if (k === 4) { const A = (s.a / 100) ** 2, n = 1000; let q = 0, B0 = s.B; for (let i = 1; i <= n; i++) { const B1 = s.B * (1 - i / n); q += (B0 - B1) * A / s.R; B0 = B1; } return q * 1000; }
    const a = s.a / 100, b = (k === 5 ? s.x : s.b) / 100, tEnd = b / s.v, n = 1000;
    const flux = (t) => (k === 2 ? s.B * a * (b - s.v * t) : s.B * a * s.v * t);
    if (k === 2 || k === 3) {
      // verilen yükten (mC) geriye: toplam akı değişimi = q·R (zaman adımlarıyla toplanır)
      let dphi = 0, prev = flux(0); for (let i = 1; i <= n; i++) { const f = flux((tEnd * i) / n); dphi += Math.abs(f - prev); prev = f; }
      return k === 2 ? dphi / (s.q / 1000) : (s.q / 1000) * s.R / (a * b);
    }
    let q = 0, prev = 0;
    for (let i = 1; i <= n; i++) { const t = (tEnd * i) / n, phi = s.B * a * s.v * t; q += (phi - prev) / s.R; prev = phi; }
    return q * 1000;
  },
  "fiz-ozinduksiyon-it-grafik-emk": (s) => {
    const pts = [[0, 0], [s.Tm, s.i1], [2 * s.Tm, s.i2], [3 * s.Tm, s.i3]];
    const i = (t) => { for (let k = 0; k < 3; k++) if (t <= pts[k + 1][0]) return pts[k][1] + ((pts[k + 1][1] - pts[k][1]) * (t - pts[k][0])) / (pts[k + 1][0] - pts[k][0]); return pts[3][1]; };
    const emk = (tm) => { const h = s.Tm / 100; return (s.L / 1000) * Math.abs((i(tm + h) - i(tm - h)) / (2 * h / 1000)); };   // ortada türev
    const k = s.kurgu || 1;
    if (k === 3) return Math.max(emk(0.5 * s.Tm), emk(1.5 * s.Tm), emk(2.5 * s.Tm));          // en büyük emk
    if (k === 4) {                                                                                // emk'dan L: grafik eğimi + ölçülen emk
      const slope = Math.abs((i((s.j - 0.5) * s.Tm + s.Tm / 100) - i((s.j - 0.5) * s.Tm - s.Tm / 100)) / (2 * (s.Tm / 100) / 1000));
      return s.E / slope * 1000;
    }
    if (k === 5) return 0.5 * s.L * i(s.j * s.Tm) ** 2;                                           // W = ½·L·i² (mH·A² = mJ)
    return emk((s.j - 0.5) * s.Tm);
  },
  "yazili-ac-rlc-empedans-rezonans": { parts: (() => {
    // kompleks empedans (re, im) ile seri devre: Z = R + j(XL − XC)
    const zs = (R, XL, XC) => ({ re: R, im: XL - XC }), mag = (z) => Math.hypot(z.re, z.im);
    const ana = {
      0: (s) => 1000 * (s.Lm / 1000),
      1: (s) => 1 / (1000 * s.Cu * 1e-6),
      2: (s) => { const im = 1000 * (s.Lm / 1000) - 1 / (1000 * s.Cu * 1e-6); return Math.hypot(s.R, im); },
      3: (s) => { const im = 1000 * (s.Lm / 1000) - 1 / (1000 * s.Cu * 1e-6); return s.V / Math.hypot(s.R, im); },
      4: (s) => { // reaktansların farkının sıfır olduğu ω (ikiye bölme)
        const f = (w) => w * (s.Lm / 1000) - 1 / (w * s.Cu * 1e-6); let lo = 1, hi = 1e6;
        for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
        return (lo + hi) / 2;
      },
    };
    // kurgu 2: radyo ayar devresi (C ikiye bölmeyle rezonanstan bulunur)
    const k2 = {
      0: (s) => { const L = s.Lm / 1000; let lo = 1e-9, hi = 1; for (let i = 0; i < 300; i++) { const m = (lo + hi) / 2; if (s.w0 * L - 1 / (s.w0 * m) > 0) hi = m; else lo = m; } return ((lo + hi) / 2) * 1e6; },
      1: (s) => s.V / mag(zs(s.R, s.w0 * s.Lm / 1000, s.w0 * s.Lm / 1000)),
      2: (s) => { const XL = s.w0 * s.Lm / 1000; return (s.V / mag(zs(s.R, XL, XL))) * XL; },
      3: (s) => (s.w0 * s.Lm / 1000) / s.R,
    };
    // kurgu 3: motor (R + jXL); sığaç bağlanınca XC = XL
    const k3 = {
      0: (s) => mag(zs(s.R, s.XL, 0)),
      1: (s) => s.V / mag(zs(s.R, s.XL, 0)),
      2: (s) => { const I = s.V / mag(zs(s.R, s.XL, 0)); return I * I * s.R; },
      3: (s) => s.R / mag(zs(s.R, s.XL, 0)),
      4: (s) => 1e6 / (1000 * s.XL),
    };
    // kurgu 4: RC; XC = 1/(ω C)
    const k4 = {
      0: (s) => 1 / (1000 * s.Cu * 1e-6),
      1: (s) => mag(zs(s.R, 0, 1 / (1000 * s.Cu * 1e-6))),
      2: (s) => s.V / mag(zs(s.R, 0, 1 / (1000 * s.Cu * 1e-6))),
      3: (s) => (s.V / mag(zs(s.R, 0, 1 / (1000 * s.Cu * 1e-6)))) * s.R,
      4: (s) => (s.V / mag(zs(s.R, 0, 1 / (1000 * s.Cu * 1e-6)))) / (1000 * s.Cu * 1e-6),
    };
    // kurgu 5: voltmetre okumaları: V_L − V_C farkı; I = V_R / R
    const k5 = {
      0: (s) => s.VR / s.R,
      1: (s) => Math.hypot(s.VR, s.VL - s.VC),
      2: (s) => Math.hypot(s.VR, s.VL - s.VC) / (s.VR / s.R),
      3: (s) => s.VR / Math.hypot(s.VR, s.VL - s.VC),
    };
    const tbl = [ana, k2, k3, k4, k5], out = {};
    for (let i = 0; i < 6; i++) if (tbl.some((t) => t[i])) out[i] = (s) => ((tbl[(s.kurgu || 1) - 1][i]) || (() => undefined))(s);
    return out;
  })() },
  "fiz-manyetik-iki-parcacik-yaricap-periyot-yargi": {
    statements: (s) => {
      // Lorentz kuvveti: r = m·υ/(|q|·B), ω = q·B/m (işaret dönme yönü), T = 2π/|ω|
      const B = 0.5, m0 = 1e-27, q0 = 1.6e-19, v0 = 1e5;
      const P = (m, q, sg, v) => ({ r: (m * m0 * v * v0) / (q * q0 * B), w: (sg * q * q0 * B) / (m * m0) });
      const K = P(s.mK, s.qK, s.sK, s.vK), L = P(s.mL, s.qL, s.sL, s.vL);
      const TK = (2 * Math.PI) / Math.abs(K.w), TL = (2 * Math.PI) / Math.abs(L.w);
      const rel = Math.abs(TK - TL) < 1e-9 * TL ? 3 : TK > TL ? 1 : 2;
      return [Math.abs(s.nS / s.dS - K.r / L.r) < 1e-9, rel === s.q2, (Math.sign(K.w) === Math.sign(L.w)) === (s.q3 === 1)];
    },
  },
  // --- 4. tur AYT (questions/fizik-cekim-bhh-ayt.js) ---
  "fiz-kutlecekim-yorunge-yukseltme-enerji": (s) => {
    // ΔU = ∫ G·M·m/r² dr (sayısal), ΔK = ½·m·(G·M/r₂ − G·M/r₁) ; G·M = g·R²
    const R = 6.4e6, GM = G * R * R, r1 = R + s.hA * R, r2 = R + s.hB * R, n = 20000; let dU = 0;
    for (let i = 0; i < n; i++) { const r = r1 + ((i + 0.5) * (r2 - r1)) / n; dU += ((GM * s.m) / (r * r)) * ((r2 - r1) / n); }
    const dK = 0.5 * s.m * (GM / r2 - GM / r1);
    return (dU + dK) / 1e9;
  },
  "fiz-kutlecekim-gezegen-uydu-sifir-noktasi": (s) => {
    // net kuvvet F(x) = M₁/x² − M₂/(d − x)² = 0 (ikiye bölme), M₂ = 1
    const M1 = s.n, F = (x) => M1 / (x * x) - 1 / ((s.d - x) ** 2); let lo = 1e-6, hi = s.d - 1e-6;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (F(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  },
  "fiz-bhh-enerji-konum-grafik-yargi": {
    statements: (s) => {
      const A = s.A / 100, Ep = (x) => s.E * (x / A) ** 2, h = 1e-4;
      const k = (Ep(h) - 2 * Ep(0) + Ep(-h)) / (h * h);         // ikinci türev
      const Ek = s.E - Ep(A / 2);
      // periyot: m = 1 kg ile adım adım benzetim, genlik A ve 2A
      const per = (amp) => { let x = amp, v = 0, t = 0; const dt = 1e-5; while (true) { const a = (-k * x) / 1; const v2 = v + a * dt; if (v < 0 && v2 >= 0 && t > 0) return 2 * t; v = v2; x += v * dt; t += dt; } };
      const r = per(2 * A) / per(A), claim = s.q3 === 1 ? 1 : s.q3 === 2 ? 2 : Math.SQRT2;
      return [Math.abs(s.ks - k) < 1e-6 * k, Math.abs(s.Eks - Ek) < 1e-9, Math.abs(r - claim) < 0.01];
    },
  },
  "fiz-bhh-yay-kutle-genlik-degisim": {
    changes: (s) => {
      const P = Math.PI, spr = (m, k, A) => [2 * P * Math.sqrt(m / k), Math.sqrt((k * A * A) / m), 0.5 * k * A * A];
      const pen = (m, L, g, A) => [2 * P * Math.sqrt(L / g), A * Math.sqrt(g / L), (0.5 * m * g * A * A) / L];
      const a = s.A / 100;
      let r;
      if (s.kurgu === 2) {   // düşey yay: g yok; ay/kütle/genlik/paralel
        const b = [spr(s.m, s.k, a), s.sc === 1 ? spr(s.m, s.k, a) : s.sc === 2 ? spr(4 * s.m, s.k, a) : s.sc === 3 ? spr(s.m, s.k, 2 * a) : spr(s.m, 2 * s.k, a)];
        r = b;
      } else if (s.kurgu === 3) {
        const b0 = pen(s.m, s.L, 10, a);
        const b1 = s.sc === 1 ? pen(s.m, 4 * s.L, 10, a) : s.sc === 2 ? pen(4 * s.m, s.L, 10, a) : s.sc === 3 ? pen(s.m, s.L, 10, 2 * a) : pen(s.m, s.L, 10 / 6, a);
        r = [b0, b1];
      } else if (s.kurgu === 4) {   // momentum korunumu
        const w = Math.sqrt(s.k / s.m), v = a * w, b0 = spr(s.m, s.k, a);
        let m2 = s.m, k2 = s.k, T2, V2, E2;
        if (s.sc === 1) { m2 = 2 * s.m; const v2 = (s.m * v) / m2, w2 = Math.sqrt(s.k / m2); T2 = 2 * P / w2; V2 = v2; E2 = 0.5 * s.k * (v2 / w2) ** 2; }
        else if (s.sc === 2) { m2 = 2 * s.m; const w2 = Math.sqrt(s.k / m2); T2 = 2 * P / w2; V2 = a * w2; E2 = 0.5 * s.k * a * a; }
        else if (s.sc === 3) { m2 = 0.75 * s.m; const w2 = Math.sqrt(s.k / m2); T2 = 2 * P / w2; V2 = v; E2 = 0.5 * s.k * (v / w2) ** 2; }
        else { k2 = 2 * s.k; const w2 = Math.sqrt(k2 / s.m); T2 = 2 * P / w2; V2 = a * w2; E2 = 0.5 * k2 * a * a; }
        return [[b0[0], T2], [b0[1], V2], [b0[2], E2]];
      } else if (s.kurgu === 5) {
        const ae = s.sc === 3 ? Math.hypot(10, 7.5) : s.sc === 1 ? 12.5 : s.sc === 2 ? 7.5 : 10;
        const f = (g) => [2 * P * Math.sqrt(s.L / g), a * Math.sqrt(g / s.L), s.m * g];
        r = [f(10), f(ae)];
      } else {
        const st = (m, k, A) => [2 * Math.PI * Math.sqrt(m / k), Math.sqrt((k * A * A) / m), 0.5 * k * A * A];
        const A0 = s.A / 100, a0 = st(s.m, s.k, A0);
        const b = s.sc === 1 ? st(4 * s.m, s.k, A0) : s.sc === 2 ? st(s.m, s.k, 2 * A0) : s.sc === 3 ? st(s.m, 4 * s.k, A0) : st(s.m, 1 / (1 / s.k + 1 / s.k), A0);
        return [0, 1, 2].map((i) => [a0[i], b[i]]);
      }
      return [0, 1, 2].map((i) => [r[0][i], r[1][i]]);
    },
  },
  // --- 4. tur AYT (questions/fizik-modern-ayt.js) ---
  "fiz12-compton-sacilan-dalgaboyu": (s) => {
    // enerji ve momentum korunumu (h·c = 1,24·10⁶ eV·pm, m_e·c² = h·c/λ_C, λ_C = 2,4 pm); E' ikiye bölmeyle
    // metindeki yuvarlatılmış kosinüsler (cos 37° = 0,8 …), sin = √(1 − cos²)
    // kurgu: 1 λ' · 2 Δλ · 3 açı (λ, λ' verilmiş: cos θ = (E² + E'² − K² − 2K·mc²) / (2EE')) · 4 geri saçılmada K (keV) · 5 E' (keV)
    const k = s.kurgu || 1, hc = 1.24e6, mc2 = hc / 2.4;
    const cosOf = { 37: 0.8, 53: 0.6, 60: 0.5, 90: 0, 120: -0.5, 180: -1 };
    const scat = (E, ct) => {
      const st = Math.sqrt(1 - ct * ct);
      const f = (Ep) => { const px = E - Ep * ct, py = -Ep * st; return E + mc2 - Ep - Math.sqrt(px * px + py * py + mc2 * mc2); };
      let lo = 1e-9, hi = E;
      for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
      return (lo + hi) / 2;
    };
    if (k === 3) {
      const E = hc / s.lam, Ep = hc / s.L2, K = E - Ep;
      return Math.acos(Math.max(-1, Math.min(1, (E * E + Ep * Ep - K * K - 2 * K * mc2) / (2 * E * Ep)))) * 180 / Math.PI;
    }
    if (k === 4) { const E = hc / s.lam; return (E - scat(E, -1)) / 1000; }
    if (k === 5) return scat(s.Ef * 1000, cosOf[s.th]) / 1000;
    const E = hc / s.lam, Ep = scat(E, cosOf[s.th]);
    return k === 2 ? hc / Ep - s.lam : hc / Ep;
  },
  "fiz12-siyah-cisim-wien-yildiz-siralama": {
    order: (s) => {
      // Wien: T = b / λmax (b = 2,898·10⁻³ m·K). kurgu 2 λ µm cinsinden · 3 sıcaklık °C → λmax · 4 ana ile aynı model · 5 soğuma: zaman, sıcaklık düştükçe artar
      const b = 2.898e-3, k = s.kurgu || 1, T = (l, unit) => b / (l * unit);
      if (k === 2) return { K: T(s.lK, 1e-6), L: T(s.lL, 1e-6), M: T(s.lM, 1e-6) };
      if (k === 3) return { K: b / (s.tK + 273.15), L: b / (s.tL + 273.15), M: b / (s.tM + 273.15) };   // λmax (m)
      if (k === 5) return { K: -T(s.lK, 1e-9), L: -T(s.lL, 1e-9), M: -T(s.lM, 1e-9) };
      return { K: T(s.lK, 1e-9), L: T(s.lL, 1e-9), M: T(s.lM, 1e-9) };
    },
  },
  "fiz12-gorelilik-boy-kisalmasi": (s) => {
    // Lorentz: L = L₀·√(1 − β²); kurgu 2 uzaklık · 3 hızı bul (L/L₀ → β) · 4 yüzde kısalma · 5 kare levhanın alanı
    const kg = s.kurgu || 1;
    if (kg === 2) return s.D0 * Math.sqrt(1 - s.b * s.b);
    if (kg === 3) return Math.sqrt(1 - (s.L / s.L0) ** 2);
    if (kg === 4) return 100 * (1 - Math.sqrt(1 - s.b * s.b));
    if (kg === 5) return s.a * (s.a * Math.sqrt(1 - s.b * s.b));
    const k = Math.sqrt(1 - s.b * s.b);
    return s.j === 1 ? s.L0 * k : s.L / k;
  },
  "fiz12-gorelilik-enerji-momentum-yargi": {
    statements: (s) => {
      const k = s.kurgu || 1, near = (a, b, tol) => Math.abs(a - b) <= tol;
      // c = 1. kurgu 2: E = n·E₀ · 3: E = √((pc)² + E₀²) · 4: foton p = E, kütleli p = √(E² − E₀²) < E · 5: yok oluş, ΣE = 2E₀, Σp = 0
      if (k === 2) { const E = s.n * s.E0, K = E - s.E0, p = Math.sqrt(E * E - s.E0 * s.E0), b = p / E; return [near(s.s1 ? (s.n - 1) * s.E0 : s.n * s.E0, K, 1e-9), near(s.s2 ? Math.round(Math.sqrt(s.n * s.n - 1) * s.E0) : s.n * s.E0, p, 0.5), near(s.s3 ? Math.round(Math.sqrt(1 - 1 / (s.n * s.n)) * 100) / 100 : Math.round(((s.n - 1) / s.n) * 100) / 100, b, 0.005)]; }
      if (k === 3) { const E = Math.sqrt(s.pc * s.pc + s.E0 * s.E0), K = E - s.E0, b = s.pc / E; return [near(s.s1 ? s.E : s.E0 + s.pc, E, 1e-9), near(s.s2 ? s.E - s.E0 : s.pc, K, 1e-9), near(s.s3 ? Math.round((s.pc / s.E) * 100) / 100 : Math.round((s.E0 / s.E) * 100) / 100, b, 0.005)]; }
      if (k === 4) { const p = Math.sqrt(s.E * s.E - s.E0 * s.E0); return [near(s.s1 ? s.E : s.E - s.E0, s.E, 1e-9), s.s2 ? p < s.E : p > s.E, s.s3 ? p / s.E < 1 : p / s.E > 1]; }
      if (k === 5) return [near(s.s1 ? 2 * s.E0 : s.E0, 2 * s.E0, 1e-9), s.s2 === 1, near(s.s3 ? s.E0 : 2 * s.E0, s.E0, 1e-9)];
      // c = 1: E = γ·E₀, E_k = E − E₀, p = √(E² − E₀²)
      const E = s.E0 / Math.sqrt(1 - s.b * s.b), K = E - s.E0, p = Math.sqrt(E * E - s.E0 * s.E0);
      return [Math.abs(s.Ets - E) < 1e-6, Math.abs(s.Eks - K) < 1e-6, Math.abs(s.ps - p) < 1e-6];
    },
  },
  "fiz12-de-broglie-parcacik-siralama": {
    order: (s) => {
      // SI: h = 6,626·10⁻³⁴, m_p = 1,6726·10⁻²⁷ kg (m_n ≈ m_p, m_e = m_p/1836), e = 1,6·10⁻¹⁹ C
      const h = 6.626e-34, mp = 1.6726e-27, e = 1.6e-19;
      const M = { 1: mp / 1836, 2: mp, 3: mp, 4: 4 * mp, 5: 2 * mp }, Q = { 1: e, 2: e, 3: 0, 4: 2 * e, 5: e };
      const out = {}, k = s.kurgu || 1;
      for (const X of ["K", "L", "M"]) {
        const m = M[s["p" + X]], q = Q[s["p" + X]];
        // kurgu 2: farklı E_k · 3: farklı sürat (10⁵ m/s) · 4: aynı λ → kinetik enerji (p sabit, E = p²/2m) · 5: farklı gerilim
        if (k === 4) { out[X] = (1e-22 * 1e-22) / (2 * m) / e; continue; }
        const p = k === 2 ? Math.sqrt(2 * m * s["E" + X] * e) : k === 3 ? m * s["v" + X] * 1e5 : k === 5 ? Math.sqrt(2 * m * q * s["V" + X])
          : s.sc === 1 ? m * 1e6 : s.sc === 2 ? Math.sqrt(2 * m * s.E * e) : Math.sqrt(2 * m * q * s.V);
        out[X] = (h / p) * 1e12;                          // pm (eşitlik toleransı mutlak)
      }
      return out;
    },
  },
  "fiz12-nukleer-tepkime-kutle-eksigi-enerji": (s) => (s.mX + s.mY - (s.mZ + 1.0087)) * 931.5,
  "fiz12-x-isini-tupu-en-kisa-dalgaboyu": (s) => {
    // h·c / (e·V), nm → pm; kurgu 2 V (kV) · 3 gerilim katı · 4 N/t (×10¹⁶) · 5 P = I·V (W)
    const k = s.kurgu || 1, hc = 1.24e-6, e = 1.6e-19;   // eV·m, C
    if (k === 2) return hc / (s.lam * 1e-12) / 1000;
    if (k === 3) return (s.lam * 1e-12 / s.k) / 1e-12;
    if (k === 4) return (s.I * 1e-3 / e) / 1e16;
    if (k === 5) return (s.I * 1e-3 / e) * (e * s.V * 1000);
    return (1240 / (s.V * 1000)) * 1000;
  },
  // --- 4. tur AYT (questions/fizik-mekanik-ayt.js) ---
  "fiz11-newton-uc-blok-temas-kuvveti": (s) => {
    const k = s.kurgu || 1;
    if (k === 5) {
      // karda kayan kızaklar, öndeki (3) F ile yavaşlatılıyor; yavaşlama a (geriye): 1: N12 + μm1g = m1a ; 2: N23 + μm2g − N12 = m2a ; 3: F + μm3g − N23 = m3a
      const g = 10, res = (a) => { const N12 = s.m1 * a - s.mu * s.m1 * g, N23 = N12 + s.m2 * a - s.mu * s.m2 * g; return s.F + s.mu * s.m3 * g - N23 - s.m3 * a; };
      let lo = -100, hi = 100;
      for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (res(m) > 0) lo = m; else hi = m; }
      const a = (lo + hi) / 2, N12 = s.m1 * a - s.mu * s.m1 * g, N23 = N12 + s.m2 * a - s.mu * s.m2 * g;
      return s.j === 1 ? N12 : N23;
    }
    if (k > 1) {
      // her bloğa kütle başına direnç r: k2 rampa g·sin37 + μ·g·cos37 ; k3 düşey g ; k4 sürtünmesiz 0. F 1. bloğa.
      const r = k === 2 ? 10 * 0.6 + s.mu * 10 * 0.8 : k === 3 ? 10 : 0, ms = [s.m1, s.m2, s.m3];
      const res = (a) => { const N23 = ms[2] * (a + r), N12 = N23 + ms[1] * (a + r); return s.F - N12 - ms[0] * r - ms[0] * a; };
      let lo = -100, hi = 100;
      for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (res(m) > 0) lo = m; else hi = m; }
      const a = (lo + hi) / 2, N23 = ms[2] * (a + r), N12 = N23 + ms[1] * (a + r);
      return s.j === 1 ? N12 : N23;
    }
    // ayrı serbest cisim: 1: F − N12 − μm1g = m1a ; 2: N12 − N23 − μm2g = m2a ; 3: N23 − μm3g = m3a (doğrusal sistem, Cramer yok: geriye yerine koyma)
    const g = 10, ms = [s.m1, s.m2, s.m3];
    // a'yı ikiye bölme ile bul: N23(a) = m3(a + μg), N12 = N23 + m2(a + μg), F − N12 − μm1g − m1a = 0
    const res = (a) => { const N23 = ms[2] * (a + s.mu * g), N12 = N23 + ms[1] * (a + s.mu * g); return s.F - N12 - s.mu * ms[0] * g - ms[0] * a; };
    let lo = -100, hi = 100;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (res(m) > 0) lo = m; else hi = m; }
    const a = (lo + hi) / 2, N23 = ms[2] * (a + s.mu * g), N12 = N23 + ms[1] * (a + s.mu * g);
    return s.j === 1 ? N12 : N23;
  },
  "fiz11-newton-egik-duzlem-kayan-blok-degisim": {
    changes: (s) => {
      const st = (m, mu, deg, g) => {
        const sn = deg === 37 ? 0.6 : 0.8, cs = deg === 37 ? 0.8 : 0.6;
        const N = m * g * cs, f = mu * N, a = (m * g * sn - f) / m;   // eğim boyunca Newton II
        return [a, f, N];
      };
      // kurgu: k1 blok/k2 kızak/k5 simit 37° (sc1 kütle ×2, sc2 μ+0,2, sc3 53°, sc4 Ay g/6, sc5 μ−0,1);
      // k3 paket 53° (sc1 kütle /2, sc3 37°'ye iner); k4 kayakçı (sc1 kütle ×1,25, sc2 μ+0,1, sc5 μ−0,05)
      const k = s.kurgu || 1, th0 = k === 3 ? 53 : 37, th1 = s.sc === 3 ? 90 - th0 : th0;
      const km = s.sc !== 1 ? 1 : k === 3 ? 0.5 : k === 4 ? 1.25 : 2;
      const dmu = s.sc === 2 ? (k === 4 ? 0.1 : 0.2) : s.sc === 5 ? (k === 4 ? -0.05 : -0.1) : 0;
      const A = st(s.m, s.mu, th0, 10);
      const B = st(s.m * km, s.mu + dmu, th1, s.sc === 4 ? 10 / 6 : 10);
      return [0, 1, 2].map((i) => [A[i], B[i]]);
    },
  },
  "fiz11-atis-egik-duvar-carpma-yuksekligi": (s) => {
    // adım adım (Verlet) benzetim; x = d anında y
    const sn = s.th === 37 ? 0.6 : 0.8, cs = s.th === 37 ? 0.8 : 0.6, dt = 1e-5;
    let x = 0, y = s.y0 || 0, vx = s.v0 * cs, vy = s.v0 * sn;   // kurgu 3–5: atış yüksekliği y0
    while (x + vx * dt < s.d) { x += vx * dt; y += vy * dt - 5 * dt * dt; vy -= 10 * dt; }
    const r = (s.d - x) / vx; return y + vy * r - 5 * r * r;
  },
  // --- Muzaffer-C parti 2: fizik-hareket-sayidogrusu-tyt.js ---
  "fiz9-hareket-sayi-dogrusu-yol-yer-degistirme": (s) => {
    // Konum dizisi üzerinde adım adım: yol = Σ|Δx|, yer değiştirme = son − ilk
    const pos = [s.x0, s.x0 + s.sg * s.d1, s.x0 + s.sg * s.d1 - s.sg * s.d2];
    let yol = 0; for (let i = 1; i < pos.length; i++) yol += Math.abs(pos[i] - pos[i - 1]);
    return s.q === 1 ? yol : Math.abs(pos[2] - pos[0]);
  },
  "fiz9-hareket-sayi-dogrusu-ortalama-surat-hiz": (s) => {
    const pos = [s.x0]; [s.d1, -s.d2, s.d3].forEach((d) => pos.push(pos[pos.length - 1] + s.sg * d));
    let yol = 0; for (let i = 1; i < pos.length; i++) yol += Math.abs(pos[i] - pos[i - 1]);
    return (s.q === 1 ? yol : Math.abs(pos[3] - pos[0])) / s.t;
  },
};
// Bağımsız benzetimler ayrı dosyalarda: tools/solvers-*.js (aile1, aile2, tools/iskelet.js'in açtıkları...) hepsi otomatik yüklenir
for (const f of require("fs").readdirSync(__dirname).filter((x) => /^solvers-.+\.js$/.test(x)).sort()) Object.assign(SOLVERS, require("./" + f));

function run(QB, opts = {}) {
  const N = opts.samples || 200;
  const only = opts.only || null; // seçim (--id/--dosya): yalnız bu kalıplar denetlenir
  const pick = only ? QB.templates.filter((t) => only(t.id)) : QB.templates;
  const errors = [];
  const warnings = [];
  const err = (m) => { if (!errors.includes(m)) errors.push(m); };
  const warn = (m) => { if (!warnings.includes(m)) warnings.push(m); };
  const strip = (s) => String(s).replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ");
  const close = (a, b, d) => Math.abs(a - b) <= Math.max(0.5 * Math.pow(10, -(d ?? 2)), 1e-6 * Math.abs(b));
  let solved = 0;
  const NUM = String.raw`(\d+(?:[.,]\d+)*)`;
  const toNum = (x, l) => Number(l === "en" ? x.replace(/,/g, "") : x.replace(/\./g, "").replace(",", "."));
  // negatif olamayacak büyüklükler (metinde "−5 kg" gibi)
  const NONNEG = /−\d[\d.,]*\s*(kg|g|s|Ω|cm³|m³|mL|L|Hz|cd|lx|J\/kg|cal\/g)(?![\w/²³])/;

  // Türkçe ek denetimi: kaynak metinlerde "{x}'dir" gibi kullanım (ek sayıya göre değişir)
  const trSources = (tpl) => {
    const out = [];
    const push = (f) => { if (f && typeof f === "object" && f.tr) out.push(f.tr); };
    push(tpl.text); push(tpl.ask);
    (tpl.statements || []).forEach((st) => push(st.text));
    (tpl.parts || []).forEach((p) => { push(p.text); push(p.model); push(p.solution); (p.rubric || []).concat(p.partial || []).forEach((r) => push(r.text)); });
    (tpl.bank || []).forEach((b) => { push(b.q); push(b.right); (b.wrong || []).forEach(push); [].concat((b.why && b.why.tr) || []).forEach((w) => out.push(w)); });
    const sol = tpl.steps || QB.SOLUTIONS[tpl.id];
    if (sol) { (sol.tr || []).forEach((x) => out.push(x)); Object.values(sol.parts || {}).forEach(push); }
    // kurgular (scenarios): her kurgunun metinleri de denetlenir
    (tpl.scenarios || []).forEach((_, i) => { if (!tpl.base) out.push(...trSources(QB.scenarioTpl(tpl, i))); });
    return out;
  };

  for (const tpl of pick) {
    const kind = QB.kindOf(tpl);
    for (const src of trSources(tpl)) {
      const m = src.match(/\{[^{}]+\}['’][a-zçğıöşü]+/);
      if (m) err(`${tpl.id} (tr): değişkenden sonra ek kullanılmış: "${m[0]}" (ek sayıya göre değişir; cümleyi eksiz kurun)`);
    }
    // kavram soruları: doğru seçenek yanlışlar arasında olmamalı, yanlışlar birbirinden farklı olmalı
    if (kind === "kavram") tpl.bank.forEach((b0, vi) => {
      for (const b of [b0, QB.bankVariant(b0, 2)]) for (const l of QB.LANGS) {
        const r = QB.localized(b.right, l).trim(), w = b.wrong.map((x) => QB.localized(x, l).trim());
        if (w.includes(r)) err(`${tpl.id} (${l}): ${vi + 1}. varyantta doğru seçenek yanlışlar arasında da var`);
        if (new Set(w).size !== w.length) err(`${tpl.id} (${l}): ${vi + 1}. varyantta aynı yanlış seçenek iki kez var`);
      }
    });
    const pos = [0, 0, 0, 0, 0];
    let nChoice = 0, anyNegAnswer = false;
    const negDistractor = [];
    const solver = SOLVERS[tpl.id];
    for (let i = 0; i < N; i++) {
      let inst;
      try { inst = QB.generate(tpl, "dogruluk|" + i); } catch (e) { err(`${tpl.id}: ${e.message}`); break; }
      if (kind === "mc" || kind === "open") {
        if (!Number.isFinite(inst.answer)) { err(`${tpl.id}: cevap sonlu değil`); break; }
        if (inst.answer < 0) anyNegAnswer = true;
        const shown = toNum(QB.formatNum(inst.answer, inst.d, "en").replace("−", "-"), "en");
        if (inst.answer !== 0 && shown === 0) err(`${tpl.id}: cevap (${inst.answer}) yuvarlanınca 0 görünüyor; 'decimals' artırılmalı`);
        else if (inst.answer !== 0 && Math.abs(shown - inst.answer) > 0.05 * Math.abs(inst.answer)) err(`${tpl.id}: cevap ${inst.answer} ekranda ${shown} görünüyor (yuvarlama hatası %5'ten büyük)`);
      }
      if (inst.choices) {
        nChoice++;
        const ci = inst.choices.findIndex((c) => c.correct);
        if (ci >= 0 && ci < 5) pos[ci]++;
        if (kind === "mc") {
          if (!close(inst.choices[ci].v, inst.answer, inst.d)) err(`${tpl.id}: doğru şık (${inst.choices[ci].v}) cevapla (${inst.answer}) uyuşmuyor`);
          for (const c of inst.choices) if (!c.correct && c.v < 0) negDistractor.push(c.v);
        }
        for (const l of QB.LANGS) {
          const txt = inst.choices.map((_, j) => QB.choiceText(inst, j, l));
          if (new Set(txt).size !== txt.length) err(`${tpl.id} (${l}): ekranda aynı görünen şıklar var: ${txt.join(" | ")}`);
          if (txt.some((t) => /^−0(?![,.]\d*[1-9])/.test(t))) err(`${tpl.id} (${l}): "−0" biçiminde şık var`);
        }
      }
      if (kind === "yazili") inst.parts.forEach((p, j) => {
        if (p.kind !== "number") return;
        const shown = toNum(QB.formatNum(p.answer, p.d, "en").replace("−", "-"), "en");
        if (p.answer !== 0 && shown === 0) err(`${tpl.id}: ${j + 1}. madde cevabı (${p.answer}) yuvarlanınca 0 görünüyor`);
        else if (p.answer !== 0 && Math.abs(shown - p.answer) > 0.05 * Math.abs(p.answer)) err(`${tpl.id}: ${j + 1}. madde cevabı ${p.answer} ekranda ${shown} görünüyor`);
      });
      // fiziksel olarak olanaksız değerler (her dilde)
      if (i < 60) for (const l of QB.LANGS) {
        const t = strip(QB.render(inst, l));
        for (const m of t.matchAll(new RegExp(NUM + String.raw`\s*m/s(?![²2])`, "g"))) if (toNum(m[1], l) > 3e8) err(`${tpl.id} (${l}): ışıktan hızlı değer: ${m[0]}`);
        const neg = t.match(NONNEG);
        if (neg) err(`${tpl.id} (${l}): negatif olamayacak büyüklük: ${neg[0]}`);
        const sn = t.match(/(sin|cos)\s*\d+°\s*=\s*(\d+(?:[.,]\d+)?)/);
        if (sn && toNum(sn[2], l) > 1) err(`${tpl.id} (${l}): ${sn[0]} (1'den büyük olamaz)`);
      }
      // bağımsız yeniden hesaplama
      if (typeof solver === "function" && (kind === "mc" || kind === "open")) {
        const want = solver(inst.scope);
        if (!close(inst.answer, want, inst.d + 1)) err(`${tpl.id}: bağımsız hesap ${want}, şablonun cevabı ${inst.answer} (değişkenler: ${JSON.stringify(inst.scope)})`);
        if (i === 0) solved++;
      } else if (solver && (solver.order || solver.changes || solver.statements)) {
        let want;
        const eq = (x, y) => Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x), Math.abs(y));
        if (solver.order) {
          const val = solver.order(inst.scope), labels = Object.keys(val);
          const sorted = labels.slice().sort((a, b) => val[b] - val[a] || labels.indexOf(a) - labels.indexOf(b));
          const groups = [];
          for (const k of sorted) { const g = groups[groups.length - 1]; if (g && eq(val[g[0]], val[k])) g.push(k); else groups.push([k]); }
          want = groups.map((g) => g.sort((a, b) => labels.indexOf(a) - labels.indexOf(b)).join(" = ")).join(" > ");
        } else if (solver.changes) {
          want = solver.changes(inst.scope).map(([b, a]) => (eq(a, b) ? "same" : a > b ? "up" : "down")).join(",");
        } else {
          want = solver.statements(inst.scope).map((t, k) => (t ? String(k + 1) : "")).join("");
        }
        if (want !== inst.answer) err(`${tpl.id}: bağımsız çözüm "${want}", şablonun cevabı "${inst.answer}" (değişkenler: ${JSON.stringify(inst.scope)})`);
        if (i === 0) solved++;
      } else if (solver && solver.ifade && kind === "ifade") {
        // ifade seçenekli: doğru seçeneğin ifadesi, bağımsız çözümün x fonksiyonuyla birkaç noktada aynı olmalı;
        // doğru seçenek gerçekten "correct" işaretli olmalı
        const want = solver.ifade(inst.scope);
        const ci = inst.choices.findIndex((c) => c.correct);
        const o = inst.tpl.ifade[inst.choices[ci].e];
        for (const x of [-3, -1, 0, 2, 5]) {
          const got = QB.evaluate(o.f, Object.assign({}, inst.scope, { x }));
          if (!close(got, want(x), 6)) { err(`${tpl.id}: bağımsız ifade x = ${x} için ${want(x)}, doğru seçenek ${got} (değişkenler: ${JSON.stringify(inst.scope)})`); break; }
        }
        if (inst.choices[ci].e !== 0) err(`${tpl.id}: doğru işaretli seçenek ifade listesinin ilki değil`);
        if (i === 0) solved++;
      } else if (solver && solver.parts && kind === "yazili") {
        for (const [j, f] of Object.entries(solver.parts)) {
          const p = inst.parts[j], want = f(inst.scope);
          if (want === undefined) continue;   // bu kurguda o madde metin bölümü
          if (!p || p.kind !== "number" || !close(p.answer, want, p.d + 1)) err(`${tpl.id}: ${Number(j) + 1}. madde bağımsız hesap ${want}, şablonun cevabı ${p && p.answer}`);
        }
        if (i === 0) solved++;
      }
    }
    if (kind === "mc" && !anyNegAnswer && negDistractor.length) err(`${tpl.id}: cevap hep pozitif (bir büyüklük) ama negatif çeldirici çıkıyor (ör. ${negDistractor[0]})`);
    if (nChoice >= 100) {
      const lo = Math.min(...pos) / nChoice, hi = Math.max(...pos) / nChoice;
      if (lo < 0.05 || hi > 0.4) warn(`${tpl.id}: doğru şıkkın harfi dengesiz dağılıyor (A–E: ${pos.join("/")})`);
    }
    if ((kind === "mc" || kind === "open") && tpl.unit === undefined && tpl.subject === "fizik") warn(`${tpl.id}: birim ('unit') yazılmamış; birimsizse unit: "" yazın`);
    for (const T of [tpl, ...(tpl.scenarios || []).map((_, i) => QB.scenarioTpl(tpl, i))]) for (const l of QB.LANGS) if (l !== "tr" && T.text && T.text[l] && T.text[l] === T.text.tr && T.text.tr.length > 30) warn(`${tpl.id}${T.kurgu ? " kurgu " + T.kurgu : ""} (${l}): metin Türkçeyle aynı (çevrilmemiş olabilir)`);
  }
  for (const id of Object.keys(SOLVERS)) if (!QB.templates.some((t) => t.id === id)) errors.push(`tools/dogruluk.js: '${id}' adında şablon yok`);
  for (const t of QB.active()) if ((!only || only(t.id)) && (t.subject === "fizik" || t.subject === "matematik") && QB.kindOf(t) !== "kavram" && !SOLVERS[t.id]) warn(`${t.id}: bağımsız çözüm yok (tools/dogruluk.js → SOLVERS tablosuna bir satır ekleyin)`);
  return { errors, warnings, summary: `Doğruluk: ${only ? `${pick.length}/${QB.templates.length}` : QB.templates.length} şablon × ${N} tohum × ${QB.LANGS.length} dil; ${solved} şablonun cevabı bağımsız olarak yeniden hesaplandı` };
}

module.exports = { run, SOLVERS };

if (require.main === module) {
  const S = require("./_secim.js");
  const t0 = Date.now();
  const opt = S.parseArgs(process.argv.slice(2));
  const { QB, fileOf } = S.loadAll();
  const bad = opt.filtered ? S.unmatched(opt, QB, fileOf) : [];
  if (bad.length) { bad.forEach((m) => console.log("HATA:  " + m)); process.exit(2); }
  const only = opt.filtered ? S.selector(opt, fileOf, QB) : null;
  const samples = opt.ornek || Number(opt.rest[0]) || 200;
  const r = run(QB, { samples, only });
  // seçili kalıbın yükleme hatası (QB.add reddetti) şablon listesinde olmadığı için ayrıca yazılır
  if (only) for (const p of QB.problems) if (only(p.id)) r.errors.push(`${p.id}: ${p.message}`);
  if (!opt.sessiz) console.log(r.summary);
  r.warnings.forEach((w) => console.log("UYARI: " + w));
  r.errors.forEach((e) => console.log("HATA:  " + e));
  if (opt.sessiz) {
    const n = only ? QB.templates.filter((t) => only(t.id)).length : QB.templates.length;
    console.log(`dogruluk: ${n} kalıp × ${samples} tohum, ${r.errors.length} hata, ${r.warnings.length} uyarı, ${S.fmtSec(Date.now() - t0)}`);
  }
  process.exit(r.errors.length ? 1 : 0);
}
