// aile-20 (#23) kalıplarının bağımsız çözümleri: şablonların kapalı formüllerini kullanmaz; konumu/olayı adım adım izler.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const D = Math.PI / 180;
const boy = (v) => Math.hypot(v[0], v[1]);
const topla = (vs) => vs.reduce((t, v) => [t[0] + v[0], t[1] + v[1]], [0, 0]);

// ---- 11 vektör ----
// yol: parçaları (doğu, kuzey) vektörü olarak sırayla ekler; A'dan B'ye uzaklık
S["fiz11-vektor-yol-yer-degistirme-2b"] = (s) => {
  const bacak = {
    1: [[0, s.b], [s.a, 0], [0, -s.c]],
    2: [[s.b, 0], [0, s.a], [-s.c, 0]],
    3: [[0, s.b], [s.a, 0], [0, s.c]],
    4: [[s.a1, 0], [0, s.b1], [-s.a2, 0], [0, s.b2]],
    5: [[0, s.b1], [s.a1, 0], [0, -s.b2], [s.a2, 0]],
  }[s.kurgu];
  let x = 0, y = 0;
  for (const [dx, dy] of bacak) { x += dx; y += dy; }
  return boy([x, y]);
};

// bağıl hız: v_gözlenen − v_gözlemci (ya da yere göre bileşke) vektörleri açıkça kurulup büyüklüğü alınır (+x doğu, +y kuzey)
S["fiz11-bagil-hiz-dik-yonler"] = (s) => {
  const k = s.kurgu, a = s.a, b = s.b;
  const v = {
    1: [[b, 0], [0, a]],       // L doğuya (b), K kuzeye (a): L − K
    2: [[0, b], [-a, 0]],      // L kuzeye (b), K batıya (a)
    3: [[a, 0], [0, b]],       // bant doğuya + yolcu bant-göre kuzeye
    4: [[0, -b], [a, 0]],      // damla aşağı (b) − tren doğuya (a)
    5: [[0, a], [b, 0]],       // tekne kuzeye (a, suya göre) + akıntı doğuya (b)
  }[k];
  const topla = k === 3 || k === 5;
  return boy(topla ? [v[0][0] + v[1][0], v[0][1] + v[1][1]] : [v[0][0] - v[1][0], v[0][1] - v[1][1]]);
};

// dik kuvvetler: kuvvetler açılı vektör olarak toplanır, a = |ΣF| / m (k2: sürtünme batıya)
S["fiz11-vektor-dik-kuvvet-ivme"] = (s) => {
  const ac = { 1: [0, 90], 2: [0, 90, 180], 3: [30, 120], 4: [90, 0], 5: [150, 240] }[s.kurgu];
  const F = s.kurgu === 2 ? [s.fa, s.fb, s.f] : s.kurgu === 4 ? [s.fa, s.fb] : [s.fa, s.fb];
  const top = topla(F.map((q, i) => [q * Math.cos(ac[i] * D), q * Math.sin(ac[i] * D)]));
  return boy(top) / s.m;
};

// ---- 11 manyetizma ----
const BIRIM = { 0: [1, 0], 30: [Math.sqrt(3) / 2, 0.5], 37: [0.8, 0.6], 53: [0.6, 0.8], 60: [0.5, Math.sqrt(3) / 2], 90: [0, 1] }; // (cos, sin); 37° ve 53° 3-4-5 üçgeninden

// akı: yüzey integrali (hücre toplamı) ya da B · n iç çarpımı; cm² → m²
S["fiz11-manyetizma-manyetik-aki"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let t = 0; const n = 200, h = s.a / 100 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) t += s.B * h * h; return t * 1000; } // mWb
  if (k === 2) return (s.B * BIRIM[s.al][0]) * (s.a * s.b / 1e4) * 1000;
  if (k === 3) { const ph = (al) => (s.B * BIRIM[al][0]) * (s.a * s.b / 1e4); return (ph(s.a1) - ph(s.a2)) * 1000; }
  if (k === 4) return (s.B / 1000) * (s.A / 1e4) * 1e6; // µWb
  // k5: çerçeve [−x, b−x] aralığında, alan bölgesi x ≤ 0; hücre merkezi alandaysa sayılır
  const lo = -s.x, hi = s.b - s.x, ic = Math.max(0, Math.min(hi, 0) - lo);
  return s.B * (s.a / 100) * (ic / 100) * 1000;
};

// hareketli iletken: ε = ∫ (v × B) · dl (vektör çarpımı açıkça alınır); +x doğu, +y yukarı, +z sayfadan dışarı
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
S["fiz11-manyetizma-hareketli-iletken-emk"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const e = cross([s.v, 0, 0], [0, 0, -s.B]); return Math.abs(e[1]) * (s.L / 100) * 1000; } // çubuk y boyunca
  if (k === 2) { // çerçeve: akının zamana göre türevi (x_içi hızla küçülür)
    const A0 = (t) => s.B * (s.a / 100) * Math.max(0, 0.45 * s.a / 100 - s.v * t); const h = 1e-4 * (0.45 * s.a / 100) / s.v;
    return Math.abs((A0(h) - A0(0)) / h) * 1000;
  }
  if (k === 3) { const B = [s.B * BIRIM[s.al][0], s.B * BIRIM[s.al][1], 0]; return Math.abs(cross([s.v, 0, 0], B)[2]) * (s.L / 100) * 1000; } // çubuk z boyunca
  if (k === 4) { let v = 0; const dt = 1e-4, n = Math.round(s.t / dt); for (let i = 0; i < n; i++) v += 10 * dt; return s.B * (s.L / 100) * v * 1000; }
  return Math.abs(cross([s.v, 0, 0], [0, 0, s.B * 1e-6])[1]) * s.L * 1000; // kanat: y boyunca
};

// ortalama emk: Φ(t) zaman fonksiyonu kurulup başlangıç ve bitiş akısından |ε| = N·|ΔΦ|/Δt
S["fiz11-manyetizma-faraday-ortalama-emk"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Phi = (t) => s.N * (s.A / 1e4) * (s.B2 * t / s.dt); return Math.abs(Phi(s.dt) - Phi(0)) / s.dt; }
  if (k === 2) { const Phi = (t) => s.N * s.B * (s.A / 1e4) * Math.cos((Math.PI / 2) * t / s.dt); return Math.abs(Phi(s.dt) - Phi(0)) / s.dt; }
  if (k === 3) { const B = (t) => s.B1 + (-s.B2 - s.B1) * t / s.dt; return Math.abs(s.N * (s.A / 1e4) * (B(s.dt) - B(0))) / s.dt; }
  if (k === 4) { let Phi = s.F1 / 1000; const n = 1000; for (let i = 0; i < n; i++) Phi += ((s.F2 - s.F1) / 1000) / n; return Math.abs(s.N * (Phi - s.F1 / 1000)) / s.dt; }
  const slope = ((s.F1 + s.dF) / 1000 - s.F1 / 1000) / s.T; return Math.abs(s.N * slope);
};

// açılı kuvvetler: iki kuvvet vektörünü açıkça topla, a = |ΣF|/m, konumu adım adım izle (durgun hâlden)
S["fiz11-vektor-aci-kuvvet-yer-degistirme"] = (s) => {
  const ac = { 1: [30, -30], 2: [150, 30], 3: [150, 90], 4: [100, 220], 5: [60, 120] }[s.kurgu];
  if (s.kurgu === 5) { // istenen bileşke m·a için F2: |F1 + F2| = m·a denklemini tarayarak çöz
    const R = s.m * s.a; let best = 0, bd = 1e9; for (let F = 0.001; F < 2 * R; F += 0.001) { const d = Math.abs(boy(topla([[s.fa * Math.cos(ac[0] * D), s.fa * Math.sin(ac[0] * D)], [F * Math.cos(ac[1] * D), F * Math.sin(ac[1] * D)]])) - R); if (d < bd) { bd = d; best = F; } } return best;
  }
  const top = topla([s.fa, s.fb].map((q, i) => [q * Math.cos(ac[i] * D), q * Math.sin(ac[i] * D)]));
  const a = boy(top) / s.m; let v = 0, x = 0; const dt = 1e-4;
  if (s.kurgu === 3) { let t = 0; while (x < s.x - 1e-12) { x += (v + a * dt / 2) * dt; v += a * dt; t += dt; } return t; } // istenen yer değiştirmeye ulaşma anı
  const n = Math.round(s.t / dt);
  for (let i = 0; i < n; i++) { x += (v + a * dt / 2) * dt; v += a * dt; }
  return x;
};

// ortalama hız: konum vektörü (yönlere göre) / toplam süre
S["fiz11-vektor-ortalama-hiz-vektoru"] = (s) => {
  const k = s.kurgu, e = (d, L) => [Math.round(Math.cos(d * D)) * L, Math.round(Math.sin(d * D)) * L];
  if (k === 2) { const R = s.vo * (s.t1 + s.t2), Ly = Math.sqrt(R * R - (s.v1 * s.t1) ** 2); return Ly / s.t2; } // ters: yer değiştirmeden ikinci etabın sürati
  const dir = { 1: [0, 90], 3: [180, 270], 4: [0, 180], 5: [0, 90, 180] }[k];
  const sp = [s.v1, s.v2, s.v3], ti = [s.t1, s.t2, s.t3];
  const r = topla(dir.map((d, i) => e(d, sp[i] * ti[i]))), T = dir.reduce((t, _, i) => t + ti[i], 0), yol = dir.reduce((t, _, i) => t + sp[i] * ti[i], 0);
  return k === 3 ? yol / T - boy(r) / T : boy(r) / T;
};

// dengeleyen dördüncü kuvvet: üç kuvvetin vektör toplamının büyüklüğü (açılar 3-4-5 birim vektörleriyle)
S["fiz11-vektor-dorduncu-kuvvet-denge"] = (s) => {
  const U = { 1: [[1, 0], [4, 3], [0, -1]], 2: [[0, 1], [-1, 0], [3, -4]], 3: [[-4, 3], [3, 4], [0, -1]], 4: [[1, 0], [-3, 4], [-4, -3]], 5: [[0, 1], [4, -3], [-1, 0]] }[s.kurgu];
  const bil = (u, m) => { const n = Math.hypot(u[0], u[1]); return [m * u[0] / n, m * u[1] / n]; };
  const t = topla([bil(U[0], s.m1), bil(U[1], s.m2), bil(U[2], s.m3)]);
  return boy([-t[0], -t[1]]);
};

// ---- 10 dalga ----
// iki ip: her parçada v = √(T/μ) ayrı hesaplanır; süre = yol/hız toplamı (ms)
S["fiz10-dalga-iki-ip-gecis-suresi"] = (s) => {
  const T = s.kurgu === 2 ? s.M * 10 : s.m1 / 1000 * s.v1 * s.v1; // k2: gerilme asılı kütleden; v1 buradan geri bulunmaz, μ'den
  const mu1 = (s.kurgu === 2 ? s.a1 / 2 : s.m1) / 1000, mu2 = s.kurgu === 4 ? 4 * mu1 : (s.kurgu === 2 ? s.a2 / 2 : s.m2) / 1000;
  const v1 = Math.sqrt(T / mu1), v2 = Math.sqrt(T / mu2);
  const seg = { 1: [[s.L1, v1], [s.L2, v2]], 2: [[s.L1, v1], [s.L2, v2]], 3: [[s.L1, v1], [s.L2, v2], [s.L3, v1]], 4: [[s.L1, v1], [s.L2, v2]], 5: [[s.L1, v1], [s.L2, v2], [s.L2, v2], [s.L1, v1]] }[s.kurgu];
  return seg.reduce((t, [L, v]) => t + L / v, 0) * 1000;
};

// leğen: frekans her bölgede sabit (λ, v ölçülerinden); kırılmada Snell; süre = yol / hız
S["fiz10-dalga-legen-kirilma-sure"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.d / (s.f * s.la2);
  if (k === 2) { const f = s.v1 / s.la1; return s.d / (f * s.la2); }
  if (k === 3) { const sn = { 53: 0.8, 37: 0.6 }; return s.f * s.la1 * sn[37] / sn[53]; }
  if (k === 4) return s.f * s.la2 * s.t; // ters: sığ bölgenin genişliği = v₂ · t
  return s.d1 / (s.f * s.lc) + s.d2 / (s.f * s.ld);
};

// tepe sayımı: n tepe arası (n−1) dalga boyu; frekans = sayı/süre
S["fiz10-dalga-tepe-sayimi-hiz"] = (s) => {
  const k = s.kurgu;
  if (k === 4) { const T = s.tm / (s.k - 1); return s.la / T; }
  const lam = s.d / (s.n - 1);
  if (k === 3) return s.f * lam;
  if (k === 5) { const f = s.v / lam; return f * s.tau; }
  const f = s.N / s.tau; return f * lam;
};

module.exports = S;
