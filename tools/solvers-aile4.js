// questions/fizik-aile4.js için bağımsız çözümler: şablonun formüllerini kullanmaz; durumu benzetir (sayısal integral, vektör toplamı, zaman adımlı benzetim).
"use strict";
const S = {};
const MU0 = 4e-7 * Math.PI;
// Biot–Savart: sonsuz uzun düz telin r uzaklıktaki alanı; dz = r·cosh(t)... yerine z = r·sinh(t) değişimiyle Simpson integrali (T = ±18)
function biot(I, r) {
  const n = 4000, T = 18, h = (2 * T) / n; let sum = 0;
  for (let i = 0; i <= n; i++) {
    const t = -T + i * h, w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2;
    sum += w / (r * Math.cosh(t) ** 2);   // dB = μ0·I/(4π) · r·dz / (r²+z²)^{3/2},  z = r sinh t
  }
  return (MU0 * I / (4 * Math.PI)) * sum * h / 3 * 1;  // Tesla
}

S["fiz10-manyetizma-duz-tel-alan-kolay"] = (s) => {
  const k = s.kurgu;
  const IA = k === 5 ? s.I * 1000 : s.I;                       // A
  const rM = k === 2 || k === 3 ? s.r / 100 : k === 4 ? s.r / 1000 : s.r;   // m
  return biot(IA, rM) * 1e6;                                   // μT
};

// düz telin alanı + Dünya alanı: 3B vektörlerle (x doğu, y kuzey, z yukarı); telin alanı Biot–Savart sayısal integrali × (l̂ × r̂)
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => Math.hypot(a[0], a[1], a[2]);
function telVekt(I, rM, l, rhat) { const c = cross(l, rhat), m = biot(I, rM) * 1e6; return c.map((x) => x * m); }   // μT
const DUZEN = { 1: [[0, 1, 0], [0, 0, 1]], 2: [[0, 0, 1], [0, -1, 0]], 3: [[-1, 0, 0], [0, 0, 1]], 4: [[1, 0, 0], [0, 0, 1]], 5: [[0, 0, 1], [0, -1, 0]] };
S["fiz10-manyetizma-duz-tel-dunya-alani-zor"] = (s) => {
  const k = s.kurgu, [l, rh] = DUZEN[k], rM = s.r / 100;
  const toplam = (I) => { const b = telVekt(I, rM, l, rh); return norm([b[0], b[1] + s.BE, b[2]]); };
  if (k !== 5) return toplam(s.I);
  let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (toplam(m) < s.Bn) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

// yazılı: telin alanı (Biot–Savart integrali) ve iki telin ortasındaki bileşke (3B vektör toplamı)
S["fiz10-manyetizma-duz-tel-yazili"] = {
  parts: {
    0: (s) => biot(s.I, s.r1 / 100) * 1e6,
    1: (s) => biot(s.I, (s.kk * s.r1) / 100) * 1e6,
    3: (s) => {
      const z = [0, 0, 1], xA = -s.d / 200, xB = s.d / 200, P = 0;      // m
      const yonA = s.sg === 0 ? 1 : -1, yonB = -yonA;
      const bA = telVekt(s.I, Math.abs(P - xA), z.map((c) => c * yonA), [Math.sign(P - xA), 0, 0]);
      const bB = telVekt(s.I2, Math.abs(P - xB), z.map((c) => c * yonB), [Math.sign(P - xB), 0, 0]);
      return norm([bA[0] + bB[0], bA[1] + bB[1], bA[2] + bB[2]]);
    },
  },
};

// bobin: halkaların toplamı (her halkanın eksendeki alanı), z = a·sinh(t) değişimiyle Simpson; a = bobin boyunun 1/2000'i
function bobinMerkez(n, I, L) {   // n sarım/m, I A, L m → T
  const a = L / 2000, T = Math.asinh(L / 2 / a), M = 2000, h = (2 * T) / M; let sum = 0;
  for (let i = 0; i <= M; i++) { const t = -T + i * h, w = i === 0 || i === M ? 1 : i % 2 ? 4 : 2; sum += w / Math.cosh(t) ** 2; }
  return (MU0 * I * n / 2) * (sum * h) / 3;   // ∫ n dz·μ0·I·a²/(2(a²+z²)^{3/2}) = μ0·I·n/2 ∫ sech² t dt
}
S["fiz10-manyetizma-bobin-alan-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 2) return bobinMerkez(s.nc * 100, s.I, 1) * 1e3;
  const I = k === 3 ? s.I / 1000 : s.I;
  const B = bobinMerkez(s.N / (s.L / 100), I, s.L / 100);
  return k === 5 ? B * 1e6 : B * 1e3;
};

S["fiz10-manyetizma-bobin-alan-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N = s.ell / (4 * s.a / 100); return bobinMerkez(N / (s.L / 100), s.I, s.L / 100) * 1e3; }   // tel boyu → sarım sayısı (kare çevresi)
  if (k === 2) { const N = (s.L / 100) / (s.d / 1000); return bobinMerkez(N / (s.L / 100), s.I, s.L / 100) * 1e3; } // sıkı sarım: N = L/d
  if (k === 3) { const I = s.eps / s.R; return bobinMerkez(s.N / (s.L / 100), I, s.L / 100) * 1e3; }              // Ohm → akım
  if (k === 4) {   // ilk durumdan N'yi geri çöz (sayısal arama), sonra yeni durumda alanı hesapla
    let lo = 1, hi = 1e7;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (bobinMerkez(m / (s.L1 / 100), s.I1, s.L1 / 100) * 1e3 < s.B1) lo = m; else hi = m; }
    const N = (lo + hi) / 2;
    return bobinMerkez(N / (s.L2 / 100), s.I2, s.L2 / 100) * 1e3;
  }
  // k5: iki katın alanı ayrı ayrı, zıt işaretli toplam
  const n1 = s.N1 / (s.L / 100), n2 = s.N2 / (s.L / 100);
  return Math.abs(bobinMerkez(n1, s.I, s.L / 100) - bobinMerkez(n2, s.I, s.L / 100)) * 1e3;
};

S["fiz10-manyetizma-bobin-yazili"] = {
  parts: {
    0: (s) => s.N / (s.L / 100),
    1: (s) => bobinMerkez(s.N / (s.L / 100), s.I, s.L / 100) * 1e3,
    3: (s) => {   // L' = L/q, aynı B için akım: ikili aramayla
      const B0 = bobinMerkez(s.N / (s.L / 100), s.I, s.L / 100), Ls = s.L / s.q / 100;
      let lo = 0, hi = 1e3; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (bobinMerkez(s.N / Ls, m, Ls) < B0) lo = m; else hi = m; }
      return (lo + hi) / 2;
    },
  },
};

// tel kuvveti: I·dl × B parçalarının vektörel toplamı (tel x ekseni boyunca, B z yönünde)
function telKuvvet(I, L, B) {
  const n = 1000, dl = [L / n, 0, 0], Bv = [0, 0, B]; let F = [0, 0, 0];
  for (let i = 0; i < n; i++) { const c = cross(dl, Bv); F = F.map((x, j) => x + I * c[j]); }
  return norm(F);
}
S["fiz10-manyetizma-tel-kuvvet-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return telKuvvet(s.IA, s.L / 100, s.BT) * 1e3;
    case 2: return telKuvvet(s.IA, s.ell, s.BT);
    case 3: return telKuvvet(s.IA, s.d / 100, s.BT);
    case 4: return telKuvvet(s.IA, s.L / 100, s.Bm / 1000) * 1e3;
    default: return telKuvvet(s.IA, s.L, s.Bu * 1e-6);
  }
};

// üç cisim zinciri: a, T1, T2 bilinmeyenli 3×3 doğrusal sistem (Gauss yok etme); F ters sorularda ikili aramayla
function zincir(m, F, f) {   // m=[m1,m2,m3], f=[f1,f2,f3] sürtünme kuvvetleri → {a, T1, T2}
  const A = [[m[0], 1, 0, F - f[0]], [m[1], -1, 1, -f[1]], [m[2], 0, -1, -f[2]]];
  for (let c = 0; c < 3; c++) {
    let p = c; for (let r = c + 1; r < 3; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < 3; r++) if (r !== c) { const k = A[r][c] / A[c][c]; for (let j = c; j < 4; j++) A[r][j] -= k * A[c][j]; }
  }
  return { a: A[0][3] / A[0][0], T1: A[1][3] / A[1][1], T2: A[2][3] / A[2][2] };
}
S["fiz9-kuvvet-vagon-zinciri-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return zincir([s.m1, s.m2, s.m3].map((x) => x * 1000), s.F * 1000, [0, 0, 0]).T1 / 1000;
    case 2: return zincir([s.m1, s.m2, s.m3], s.F, [0, 0, 0]).T2;
    case 3: return zincir([s.m1, s.m2, s.m3], s.F, [s.f1, s.f2, s.f3]).T1;
    case 4: { let lo = 0, hi = 1e7; for (let i = 0; i < 200; i++) { const F = (lo + hi) / 2; if (zincir([s.m1, s.m2, s.m3], F, [0, 0, 0]).T1 < s.Tm) lo = F; else hi = F; } return (lo + hi) / 2; }
    default: { const m = [s.m1, s.m2, s.m3]; return zincir(m, s.F, m.map((x) => s.mu * x * 10)).T2; }
  }
};

S["fiz9-kuvvet-vagon-zinciri-yazili"] = {
  parts: {
    0: (s) => zincir([s.m1, s.m2, s.m3], s.F, [0, 0, 0]).a,
    1: (s) => zincir([s.m1, s.m2, s.m3], s.F, [0, 0, 0]).T1,
    2: (s) => zincir([s.m1, s.m2, s.m3], s.F, [0, 0, 0]).T2,
    4: (s) => zincir([s.m1, s.m2, 0], s.F, [0, 0, 0]).a,   // 3. cisim kopunca: kütlesi sıfır olarak sistemden çıkar
  },
};

// iki evreli hareket: küçük zaman adımlı benzetim (dt = 1e-4 s; durma anı ortasında doğrusal ara değerleme)
function benzet(m, kuvvet, fs, _, kriter) {   // evre 1: itme + sürtünme (süre ya da yol bitene dek), evre 2: yalnız sürtünme; dt = 1e-4 s
  const dt = 1e-4; let t = 0, x = 0, v = 0;
  const adim = (F, h) => { const a = (F - fs) / m; x += v * h + 0.5 * a * h * h; v += a * h; t += h; };
  if (kriter.sure !== undefined) { const n = Math.round(kriter.sure / dt); for (let i = 0; i < n; i++) adim(kuvvet, dt); }
  else { for (let i = 0; i < 4e7; i++) { const a = (kuvvet - fs) / m, xN = x + v * dt + 0.5 * a * dt * dt; if (xN >= kriter.yol) { const h = (-v + Math.sqrt(v * v + 2 * a * (kriter.yol - x))) / a; adim(kuvvet, h); break; } adim(kuvvet, dt); } }
  for (let i = 0; i < 4e7; i++) {   // evre 2
    const a = -fs / m, vN = v + a * dt;
    if (vN <= 0) { const h = v / -a; x += v * h + 0.5 * a * h * h; t += h; return { x, t }; }
    x += v * dt + 0.5 * a * dt * dt; v = vN; t += dt;
  }
  return NaN;
}
S["fiz9-kuvvet-iki-evre-zor"] = (s) => {
  const G = 10;
  switch (s.kurgu) {
    case 1: return benzet(s.m, s.F, s.f, 0, { sure: s.t1 }).x;
    case 2: return benzet(s.m, s.F, s.f, 0, { sure: s.t1 }).t;
    case 3: { const b = benzet(s.m, s.F, s.f, 0, { sure: s.t1 }); const e1 = 0.5 * ((s.F - s.f) / s.m) * s.t1 * s.t1; return b.x - e1; }
    case 4: {   // dikey: itki T, ağırlık m·g; yakıt bitince yalnız ağırlık → tepe noktası (v = 0)
      let x = 0, v = 0; const dt = 1e-4, n = Math.round(s.t1 / dt);
      for (let i = 0; i < n; i++) { const a = s.T / s.m - G; x += v * dt + 0.5 * a * dt * dt; v += a * dt; }
      while (v > 0) { const h = Math.min(dt, v / G); x += v * h - 0.5 * G * h * h; v -= G * h; }
      return x;
    }
    default: return benzet(s.m, s.F, s.f, 0, { yol: s.d1 }).x;
  }
};

// ölçüm benzetimi: kısa süre Newton adımlarıyla ilerletip Δv/Δt okunur (formülü kopyalamadan)
function ivmeOlc(m, netF, v0 = 0) { let v = v0; const dt = 1e-4, n = 100; for (let i = 0; i < n; i++) v += (netF / m) * dt; return (v - v0) / (n * dt); }
S["fiz9-kuvvet-iki-evre-yazili"] = {
  parts: {
    0: (s) => ivmeOlc(s.m, s.F - s.f),
    1: (s) => { let v = 0; const dt = 1e-3, n = Math.round(s.t1 / dt); for (let i = 0; i < n; i++) v += ivmeOlc(s.m, s.F - s.f) * dt; return v; },
    2: (s) => -ivmeOlc(s.m, -s.f, 10),
    3: (s) => benzet(s.m, s.F, s.f, 0, { sure: s.t1 }).x,
  },
};

module.exports = S;
