// questions/fizik-*-aile46.js için bağımsız çözümler (K14 parti 43, #92): şablon formüllerini kullanmaz; hareketi/durumu
// zaman adımlarıyla benzetir ve bilinmeyenleri tarar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- atış: yere çarpana dek zaman adımlarıyla (dt = 1e-5 s); sonuç {T, x, v} ----
function uc(h, vx, vy, g) {
  const dt = 1e-5; let y = h, vyy = vy, x = 0, t = 0;
  while (true) {
    const yn = y + vyy * dt - 0.5 * g * dt * dt;
    if (yn <= 0 && t > 0) { const k = y / (y - yn); t += dt * k; x += vx * dt * k; vyy -= g * dt * k; break; }
    y = yn; vyy -= g * dt; x += vx * dt; t += dt;
    if (t > 1e3) break;
  }
  return { T: t, x, v: Math.hypot(vx, vyy) };
}
const atis = (i) => (s) => { const r = uc(s.h, s.vx, s.vy, s.g); return [r.T, r.x, r.v][i]; };
S["yazili-atis-baslangic-durumu"] = { parts: { 0: atis(0), 1: atis(1), 2: atis(2) } };
S["yazili-atis-hareketli-platform"] = { parts: { 0: atis(0), 1: atis(1), 2: atis(2) } };

// ---- elektrostatik: SI birimleriyle vektörel Coulomb toplamı (doğru üzerinde, x ekseni) ----
const K = 9e9;
function kuvvetler(s) {
  const q1 = s.q1 * 1e-6, q2 = s.q2 * 1e-6, q3 = s.q3 * 1e-6, x3 = s.xp / 100, x2 = s.d / 100;
  const f = (qi, xi) => K * qi * q3 * (x3 - xi) / Math.pow(Math.abs(x3 - xi), 3);   // x yönünde işaretli
  return { f1: f(q1, 0), f2: f(q2, x2) };
}
S["yazili-elektrostatik-dogrusal-uc-yuk"] = { parts: {
  0: (s) => Math.abs(kuvvetler(s).f1),
  1: (s) => Math.abs(kuvvetler(s).f2),
  2: (s) => { const k = kuvvetler(s); return Math.abs(k.f1 + k.f2); },
} };
// ipte asılı küre: denge bileşenlerinden (T·cosθ = mg, T·sinθ = F) ve yükün kaynağından
S["yazili-elektrostatik-asili-kure"] = { parts: {
  0: (s) => { const th = Math.atan(s.t); return (s.m * 1e-3 * 10 / Math.cos(th)) * Math.sin(th); },
  1: (s) => { const th = Math.atan(s.t); return s.m * 1e-3 * 10 / Math.cos(th); },
  2: (s) => {
    const th = Math.atan(s.t), F = (s.m * 1e-3 * 10 / Math.cos(th)) * Math.sin(th);
    if (s.mode === 0) return F * Math.pow(s.r / 100, 2) / (K * s.q2 * 1e-6) * 1e6;
    if (s.mode === 1) { const r = 2 * (s.L / 100) * Math.sin(th); return Math.sqrt(F * r * r / K) * 1e6; }
    return F / (s.Ek * 1e3) * 1e6;
  },
} };

// ---- hareket: zaman adımlarıyla (dt = 1e-5 s) ----
function dusus(h, vd, g) {   // aşağı yönlü: yol h olana dek ilerle; {T, v}
  const dt = 1e-5; let y = 0, v = vd, t = 0;
  while (y < h) { const yn = y + v * dt + 0.5 * g * dt * dt; if (yn >= h) { const k = (h - y) / (yn - y); t += dt * k; v += g * dt * k; return { T: t, v }; } y = yn; v += g * dt; t += dt; }
  return { T: t, v };
}
S["yazili-hareket-dusey-ortalama-surat"] = { parts: {
  0: (s) => dusus(s.h, s.vd, s.g).v,
  1: (s) => dusus(s.h, s.vd, s.g).T,
  2: (s) => { const r = dusus(s.h, s.vd, s.g); return s.h / r.T; },
} };
function fren(s) {   // tepki + fren: {x1, x2}
  const v0 = s.vk / 3.6, ae = s.a - 10 * s.sl, dt = 1e-5; let v = v0, x = 0;
  const x1 = v0 * s.tr;
  while (v > 0) { x += v * dt - 0.5 * ae * dt * dt; v -= ae * dt; }
  return { x1, x2: x };
}
S["yazili-hareket-durma-mesafesi"] = { parts: {
  0: (s) => fren(s).x1,
  1: (s) => fren(s).x2,
  2: (s) => { const r = fren(s); return r.x1 + r.x2; },
} };

// ---- momentum ----
// ayrılma: iki parçanın momentumu zaman adımlarında, eşit-zıt iç kuvvetle (F = m1·(u1 − vc)/dt) benzetilir; v2 buradan çıkar
function ayrilma(s) {
  const F = s.m1 * (s.u1 - s.vc) / s.dt, n = 20000, h = s.dt / n; let v1 = s.vc, v2 = s.vc;
  for (let i = 0; i < n; i++) { v1 += F / s.m1 * h; v2 -= F / s.m2 * h; }   // F parça 1'e +, parça 2'ye −
  return { v1, v2, F };
}
S["yazili-momentum-ayrilma"] = { parts: {
  0: (s) => Math.abs(ayrilma(s).v2),
  1: (s) => { const r = ayrilma(s); return 0.5 * s.m1 * r.v1 * r.v1 + 0.5 * s.m2 * r.v2 * r.v2 - 0.5 * (s.m1 + s.m2) * s.vc * s.vc; },
  2: (s) => Math.abs(ayrilma(s).F),
} };
// F–t: kuvvet çokgenini kesit kesit (yamuk kuralı, 1 µs) integre eder; t ms
function itme(s) {
  const T = (s.t1 + s.t2 + s.t3) / 1000, n = 200000, h = T / n; let J = 0;
  const f = (t) => { const a = s.t1 / 1000, b = (s.t1 + s.t2) / 1000;
    if (t < a) return a > 0 ? s.F * t / a : s.F;
    if (t <= b) return s.F;
    const c = T - b; return c > 0 ? s.F * (T - t) / c : s.F; };
  for (let i = 0; i < n; i++) J += 0.5 * (f(i * h) + f((i + 1) * h)) * h;
  return { J, T };
}
S["yazili-momentum-itme-grafik"] = { parts: {
  0: (s) => itme(s).J,
  1: (s) => { const J = itme(s).J; let v = s.v0; // kuvvet işareti sg; momentum adım adım
    v += s.sg * J / s.m; return Math.abs(v); },
  2: (s) => { const r = itme(s); return r.J / r.T; },
} };

// ---- tork ----
// kaldıraç: tork z-bileşeni r×F (r: konum, F: düşey ağırlık); dayanak O orijinde; x aralığında ikili aramayla denge noktası
function kalTork(s, x) {
  const yuk = [[-s.d1 / 100, s.m1], [-s.d2 / 100, s.m2], [x / 100, s.m3]];
  return yuk.reduce((t, [r, m]) => t + r * (-m * 10), 0);      // z = x·Fy (Fx = 0)
}
S["yazili-tork-kaldirac-uc-yuk"] = { parts: {
  0: (s) => Math.abs(kalTork({ ...s, m3: 0 }, 0)),
  1: (s) => { let lo = 0, hi = 5000; for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (kalTork(s, mid) > 0) lo = mid; else hi = mid; } return (lo + hi) / 2; },
  2: (s) => { const x = (() => { let lo = 0, hi = 5000; for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (kalTork(s, mid) > 0) lo = mid; else hi = mid; } return (lo + hi) / 2; })(); void x; return (s.m1 + s.m2 + s.m3) * 10; },
} };
// iki kuvvet: r × F (z) vektör çarpımıyla; açı derece
function tz(F, d, th, sgn) { const r = [d / 100, 0], a = sgn * th * Math.PI / 180, f = [F * Math.cos(a), F * Math.sin(a)]; return r[0] * f[1] - r[1] * f[0]; }
S["yazili-tork-iki-kuvvet-aci"] = { parts: {
  0: (s) => Math.abs(tz(s.F1, s.d1, s.th1, 1)),
  1: (s) => Math.abs(tz(s.F2, s.d2, s.th2, -1)),
  2: (s) => Math.abs(tz(s.F1, s.d1, s.th1, 1) + tz(s.F2, s.d2, s.th2, -1)),
} };

// ---- enerji (korunum): enerji formülü kullanılmaz; hareket zaman adımlarıyla (dt = 1e-5 s) benzetilir ----
// E_A: cismi h = 0'dan hA'ya sabit hızla kaldırmak için gereken iş + durgun cismi sabit 1 N/kg kuvvetle vA'ya hızlandırmak için gereken iş
function enerjiA(m, vA, hA) {
  let W = 0; const n = 20000; for (let i = 0; i < n; i++) W += m * 10 * (hA / n);
  const dt = 1e-5; let v = 0; const F = m * 1;
  while (v < vA) { const dv = Math.min(F / m * dt, vA - v); W += F * (v + dv / 2) * (dv / (F / m)); v += dv; }
  return W;
}
// sürtünmesiz 30° eğik doğru boyunca hA → hB: hız (yönden bağımsız; yükseklik farkına göre ivmelenir/yavaşlar)
function egikB(vA, hA, hB) {
  const dt = 1e-5, a = 10 * Math.sin(Math.PI / 6), sg = hB < hA ? 1 : -1, d = Math.abs(hA - hB) / Math.sin(Math.PI / 6);
  let v = vA, x = 0;
  while (x < d) { const xn = x + v * dt + 0.5 * sg * a * dt * dt; if (xn >= d) { const k = (d - x) / (xn - x); v += sg * a * dt * k; break; } x = xn; v += sg * a * dt; if (v <= 0) return NaN; }
  return v;
}
function enYuksek(vA, hA) { const dt = 1e-5; let y = hA, v = vA; while (v > 0) { y += v * dt - 5 * dt * dt; v -= 10 * dt; } return y; }
S["yazili-enerji-mekanik-korunum-pist"] = { parts: {
  0: (s) => enerjiA(s.m, s.vA, s.hA),
  1: (s) => egikB(s.vA, s.hA, s.hB),
  2: (s) => enYuksek(s.vA, s.hA),
} };

// ---- enerji (yay + sürtünme): yol boyunca kuvvetler (yay, sürtünme, ağırlık bileşeni) zaman adımlarıyla integre edilir ----
// mode 0: yatay; yay bölgesi ve şerit dışı sürtünmesiz, şerit (L) pürüzlü, sonra 30° sürtünmesiz rampa h yükselene dek
// mode 1: yatay; şerit sonrası masa kenarı, H yükseklikten düşüş (vx sabit, vy serbest düşme)
// mode 2 / 4: eğik düzlem (yukarı / aşağı), sürtünme ve ağırlık bileşeni yay bölgesi dâhil L boyunca; mode 3: düşey, sabit f
function yaySurt(s) {
  const g = 10, xc = s.x / 100, dt = 2e-6; let v = 0, p = 0, W = 0;   // p: yol (m), W: sürtünmenin işi (büyüklük)
  const th = (s.th || 0) * Math.PI / 180;
  const kuv = (q) => {   // {F: yol yönünde net kuvvet (sürtünme hariç), fs: sürtünme kuvveti büyüklüğü}
    const Fy = q < xc ? s.k * (xc - q) : 0;
    if (s.mode === 0) { const a = xc + 0.05; return { F: Fy, fs: q >= a && q < a + s.L ? s.mu * s.m * g : 0 }; }
    if (s.mode === 1) { const a = xc + 0.05; return { F: Fy, fs: q >= a && q < a + s.L ? s.mu * s.m * g : 0 }; }
    if (s.mode === 2) return { F: Fy - s.m * g * Math.sin(th), fs: s.mu * s.m * g * Math.cos(th) };
    if (s.mode === 3) return { F: Fy - s.m * g, fs: s.f };
    return { F: Fy + s.m * g * Math.sin(th), fs: s.mu * s.m * g * Math.cos(th) };
  };
  const son = s.mode < 2 ? xc + 0.05 + s.L + 0.05 : s.L;
  const ac = (q) => { const k = kuv(q); return { a: (k.F - k.fs) / s.m, fs: k.fs }; };
  while (p < son) {   // hız Verlet; son adımda uç noktaya doğrusal oranla
    const k0 = ac(p), dp = v * dt + 0.5 * k0.a * dt * dt, k1 = ac(p + dp), vn = v + 0.5 * (k0.a + k1.a) * dt;
    if (p + dp >= son) { const r = (son - p) / dp; W += k0.fs * (son - p); v += (vn - v) * r; p = son; break; }
    W += 0.5 * (k0.fs + k1.fs) * dp; p += dp; v = vn;
    if (v <= 0 && p > 0) return { v: NaN, W };
  }
  if (s.mode === 0) {   // 30° rampa: h yükselene dek yavaşla
    const d = s.h / Math.sin(Math.PI / 6); let q = 0;
    while (q < d) { const dq = v * dt - 0.25 * g * dt * dt; if (q + dq >= d) { v -= g * 0.5 * dt * (d - q) / dq; break; } q += dq; v -= g * 0.5 * dt; if (v <= 0) return { v: NaN, W }; }
  }
  if (s.mode === 1) { let y = 0, vy = 0; while (true) { const dy = vy * dt + 0.5 * g * dt * dt; if (y + dy >= s.H) { vy += g * dt * (s.H - y) / dy; break; } y += dy; vy += g * dt; } v = Math.hypot(v, vy); }
  return { v, W };
}
S["yazili-enerji-yay-surtunme-isi"] = { parts: {
  0: (s) => { let E = 0; const n = 100000, xc = s.x / 100; for (let i = 0; i < n; i++) E += s.k * (xc - (i + 0.5) * xc / n) * (xc / n); return E; },
  1: (s) => yaySurt(s).W,
  2: (s) => yaySurt(s).v,
} };

module.exports = S;
