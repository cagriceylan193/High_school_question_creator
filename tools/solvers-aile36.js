// questions/fizik-*-aile36.js için bağımsız çözümler (K14 parti 33, aile-36): şablonların kapalı formüllerini kullanmaz;
// noktaları/konumları kurar, vektörleri uç noktalardan hesaplar, hareketi adım adım benzetir. dogruluk.js solvers-*.js'i otomatik yükler.
"use strict";
const S = {};
const D = Math.PI / 180;

// iki vektörün farkı: uç noktaların koordinatlarından (kuyruk + vektör) hesaplanır; kare büyüklüğü u ile çarpılır
S["fiz11-vektor-cikarma-izgara-kolay"] = (s) => {
  const k = s.kurgu;
  let A, B; // [kuyruk x, kuyruk y, uç x, uç y] (y yukarı +)
  if (k === 2) { A = [0, 0, s.ax, s.ay]; B = [-s.bx, -s.by, 0, 0]; } // çarpma: v₁ O'da biter, v₂ O'dan başlar
  else if (k === 4) { A = [10, 10, 10 + s.ax, 10 + s.ay]; B = [-20, 3, -20 + s.bx, 3 + s.by]; }
  else { A = [0, 0, s.ax, s.ay]; B = [0, 0, s.bx, s.by]; }
  const va = [A[2] - A[0], A[3] - A[1]], vb = [B[2] - B[0], B[3] - B[1]];
  return Math.hypot(va[0] - vb[0], va[1] - vb[1]) * s.u;
};

// büyüklük + bir bileşen → öbür bileşen: açıyı bulup (acos) sinüsle hesaplar
S["fiz11-vektor-bilesen-pisagor-kolay"] = (s) => {
  const R = (t) => Math.asin(t === 37 ? 0.6 : 0.8); // ders kitabı açıları: 37° → sin 0,6; 53° → sin 0,8
  const k = s.kurgu;
  if (k === 2) return s.c * Math.cos(R(s.th));
  if (k === 4) return s.c * Math.sin(R(s.th));
  if (k === 3) return Math.hypot(s.a, s.b);
  if (k === 5) { const th = Math.asin(s.b / s.c); return s.c * Math.cos(th); }
  const th = Math.acos(s.a / s.c);
  return s.c * Math.sin(th);
};

// çember yayı: başlangıç ve bitiş noktaları koordinatla kurulur, aradaki uzaklık alınır
S["fiz11-vektor-cember-yer-degistirme-kolay"] = (s) => {
  const a0 = 0.7, a1 = a0 + s.phi * D;
  const P = [s.r * Math.cos(a0), s.r * Math.sin(a0)], Q = [s.r * Math.cos(a1), s.r * Math.sin(a1)];
  return Math.hypot(P[0] - Q[0], P[1] - Q[1]);
};

// ---- atış: hareket dt = 1e-4 s adımlarla benzetilir (g = 10) ----
const G = 10, DT = 1e-4;
// 37° ve 53° için ders kitabı değerleri (sin37 = 0,6), diğerleri tam
const RAD = (a) => (a === 37 ? Math.asin(0.6) : a === 53 ? Math.asin(0.8) : a * D);
// (vx, vy0, y0) → { T (yere varış), ymax, tTop, vxTop, vyTop }
function uc(vx, vy0, y0) {
  let t = 0, y = y0, vy = vy0, ymax = y0, tTop = 0, vyTop = vy0;
  for (let i = 0; i < 4e7; i++) {
    const yn = y + vy * DT - 0.5 * G * DT * DT;
    if (vy > 0 && vy - G * DT <= 0) { ymax = yn + 0; tTop = t + DT; vyTop = vy - G * DT; }
    if (yn <= 0 && t > 0) return { T: t + DT * y / (y - yn), ymax, tTop, vxTop: vx, vyTop };
    y = yn; vy -= G * DT; t += DT;
  }
  return { T: NaN };
}
// v₀'ı verilen T₁ (θ₁ açısında) ya da H₁'den ikili aramayla bulur
const vBul = (th, hedef, tur) => {
  let lo = 0.1, hi = 300;
  for (let i = 0; i < 45; i++) { const m = (lo + hi) / 2; const r = uc(m * Math.cos(RAD(th)), m * Math.sin(RAD(th)), 0); if ((tur === "T" ? r.T : r.ymax) < hedef) lo = m; else hi = m; }
  return (lo + hi) / 2;
};
S["fiz11-atis-tamamlayici-aci-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 2 || k === 4) { // H₁ → v₀ → H₂
    const v0 = vBul(s.th1, s.H1, "H"), t2 = RAD(90 - s.th1);
    return uc(v0 * Math.cos(t2), v0 * Math.sin(t2), 0).ymax;
  }
  if (k === 3) return vBul(37, s.T1, "T"); // açı 37° (T₁ < T₂); v₀ aranan
  if (k === 5) { // v₀ verilir: iki atışın süre farkı
    const a = uc(s.v * Math.cos(RAD(37)), s.v * Math.sin(RAD(37)), 0).T, b = uc(s.v * Math.cos(RAD(53)), s.v * Math.sin(RAD(53)), 0).T;
    return b - a;
  }
  const v0 = vBul(s.th1, s.T1, "T"), th2 = RAD(90 - s.th1);
  return uc(v0 * Math.cos(th2), v0 * Math.sin(th2), 0).T;
};
// tepe yüksekliği H → ilk düşey hız (ikili arama) → toplam süre
S["fiz11-atis-tepe-yuksekligi-ucus-suresi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 2) { // süre T → yükselme (T/2'de tepe): düşey v₀ = g·T/2 benzetimle yükseklik
    return uc(0, G * s.T / 2, 0).ymax;
  }
  if (k === 4) { const a = RAD(s.th); return uc(s.v0 * Math.cos(a), s.v0 * Math.sin(a), 0).T; }
  let lo = 0.1, hi = 300;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; const r = uc(7, m, 0); if (r.ymax < s.H) lo = m; else hi = m; }
  const vy0 = (lo + hi) / 2;
  if (k === 3) return vy0;
  const T = uc(7, vy0, 0).T;
  return k === 5 ? s.vx * T : T;
};
// tepe noktasında kinetik enerji: tepe anındaki hız bileşenlerinden
S["fiz11-atis-tepe-kinetik-enerji-kolay"] = (s) => {
  const h0 = s.kurgu === 3 ? 40 : 0;
  const r = uc(s.v * Math.cos(RAD(s.th)), s.v * Math.sin(RAD(s.th)), h0);
  return 0.5 * s.m * (r.vxTop * r.vxTop + r.vyTop * r.vyTop);
};

// ---- manyetizma (kolay) ----
// transformatör: ortak akı değişimi; sarım başına emk = V_p / N_p, ikincil sargı bu emk'nın N_s katını verir
S["fiz11-manyetizma-trafo-gerilim-kolay"] = (s) => {
  const k = s.kurgu, turBasinaEmk = s.Vp / s.Np;
  if (k === 2) return s.Vs / turBasinaEmk;
  if (k === 4) { const Vs = s.Ns * turBasinaEmk; return Vs * s.Is / s.Vp; } // güç korunumu
  if (k === 5) { const Vs = s.Ns * turBasinaEmk; return s.Vp * s.Ip / Vs; }
  return s.Ns * turBasinaEmk;
};
// dönen çerçeve: Φ(t) = N·B·A·cos(ωt); emk = −dΦ/dt sayısal türevle, bir periyotta en büyük değer
const emfMax = (N, B, Acm2, w) => { // Φ = N·B·A·cos(ωt); ε = −dΦ/dt sayısal türev, bir periyotta en büyük değer
  const A = Acm2 * 1e-4, T = 2 * Math.PI / w, n = 20000, h = T / n, phi = (t) => N * B * A * Math.cos(w * t);
  let mx = 0;
  for (let i = 0; i < n; i++) { const t = i * h, e = -(phi(t + h / 2) - phi(t - h / 2)) / h; mx = Math.max(mx, Math.abs(e)); }
  return mx;
};
const bul = (f, hedef, lo, hi) => { for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz11-manyetizma-jenerator-emk-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 2) return bul((w) => emfMax(s.N, s.B, s.A, w), s.E, 0.5, 500);
  if (k === 3) return bul((N) => emfMax(N, s.B, s.A, s.w), s.E, 1, 5000);
  if (k === 4) return emfMax(s.N, s.B, s.A, 2 * s.w);
  if (k === 5) return bul((B) => emfMax(s.N, B, s.A, s.w), s.E, 0.001, 5);
  return emfMax(s.N, s.B, s.A, s.w);
};
// motor çerçevesi: çerçeve x–y düzleminde, eksen y (x = b/2); B = B·(cosθ, 0, sinθ) (θ: düzlem ile alan arası açı; paralel için 0).
// Her kenar için F = N·I·(dl × B) sayısal toplanır; tork_y = z·Fx − x·Fz. Sonuç mN·m.
const motorTork = (N, B, I, acm, bcm, th) => {
  const a = acm / 100, b = bcm / 100, kenarlar = [[[0, 0], [b, 0]], [[b, 0], [b, a]], [[b, a], [0, a]], [[0, a], [0, 0]]];
  const Bv = [B * Math.cos(th), 0, B * Math.sin(th)];
  let tork = 0;
  for (const [p, q] of kenarlar) {
    const n = 2000;
    for (let i = 0; i < n; i++) {
      const m = [p[0] + (q[0] - p[0]) * (i + 0.5) / n, p[1] + (q[1] - p[1]) * (i + 0.5) / n, 0], dl = [(q[0] - p[0]) / n, (q[1] - p[1]) / n, 0];
      const F = [N * I * (dl[1] * Bv[2] - dl[2] * Bv[1]), N * I * (dl[2] * Bv[0] - dl[0] * Bv[2]), N * I * (dl[0] * Bv[1] - dl[1] * Bv[0])];
      tork += m[2] * F[0] - (m[0] - b / 2) * F[2];
    }
  }
  return Math.abs(tork) * 1000;
};
S["fiz11-manyetizma-motor-cerceve-tork-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 2) return bul((I) => motorTork(s.N, s.B, I, s.a, s.b, 0), s.tau, 0.01, 50);
  if (k === 3) return bul((N) => motorTork(N, s.B, s.I, s.a, s.b, 0), s.tau * 1000, 1, 5000);
  if (k === 4) return motorTork(s.N, s.B, s.I, s.a, s.b, Math.asin(s.th === 37 ? 0.6 : 0.8) * (s.th === 37 ? 1 : 1));
  if (k === 5) return bul((B) => motorTork(s.N, B, s.I, s.a, s.b, 0), s.tau * 1000, 0.001, 5);
  return motorTork(s.N, s.B, s.I, s.a, s.b, 0);
};

// ---- manyetizma (zor, 10. sınıf programı) ----
const MU = 4e-7 * Math.PI; // μ0
// Biot–Savart: sonsuz uzun düz tel (birim yön u, tel üstünde bir nokta a, akım I) ve P noktasında alan vektörü [Bx, By, Bz]; 3 boyutlu çapraz çarpımla
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function telAlan(u, a, I, P) {
  const r = [P[0] - a[0], P[1] - a[1], P[2] - a[2]], dot = r[0] * u[0] + r[1] * u[1] + r[2] * u[2];
  const rho = [r[0] - dot * u[0], r[1] - dot * u[1], r[2] - dot * u[2]], d2 = rho[0] ** 2 + rho[1] ** 2 + rho[2] ** 2;
  const c = cross(u, rho);
  return [MU * I / (2 * Math.PI) * c[0] / d2, MU * I / (2 * Math.PI) * c[1] / d2, MU * I / (2 * Math.PI) * c[2] / d2];
}
// çapraz iki tel: P = (qx·d₂, qy·d₁) cm; tel 1 x ekseni (akım s1·x̂), tel 2 y ekseni (akım s2·ŷ); büyüklük μT
const KRS = { 1: [1, 1, -1, 1], 2: [1, 1, 1, 1], 3: [-1, 1, -1, -1], 4: [1, -1, -1, 1], 5: [1, -1, 1, 1] }; // [s1, s2, qx, qy]
function caprazB(k, I1, I2, d1, d2) {
  const [s1, s2, qx, qy] = KRS[k], P = [qx * d2 / 100, qy * d1 / 100, 0];
  const B1 = telAlan([s1, 0, 0], [0, 0, 0], I1, P), B2 = telAlan([0, s2, 0], [0, 0, 0], I2, P);
  return (B1[2] + B2[2]) * 1e6; // işaretli z bileşeni, μT
}
S["fiz10-manyetizma-capraz-tel-alan-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 4) { // P'de bileşke sıfır: I₂ için ikili arama (işaret değişimi)
    let lo = 0, hi = 500;
    const f = (I2) => caprazB(4, s.I1, I2, s.d1, s.d2);
    const flo = f(lo);
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((f(m) > 0) === (flo > 0)) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  if (k === 5) { // bileşke büyüklüğü verilmiş: I₂ ara
    let lo = 0, hi = 500;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.abs(caprazB(5, s.I1, m, s.d1, s.d2)) < s.Bn) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  return Math.abs(caprazB(k, s.I1, s.I2, s.d1, s.d2));
};
// raylı çubuk: zaman adımlı benzetim (dt = 1e-4 s), kuvvetler her adımda vektörel toplanır
S["fiz10-manyetizma-cubuk-ivme-zor"] = (s) => {
  const k = s.kurgu, m = s.m / 1000, g = 10, F = s.B * s.I * s.L, dt = 1e-4;
  const eg = 37 * Math.PI / 180, ses = { sin: 0.6, cos: 0.8 };
  const net = (v) => { // ray doğrultusunda net kuvvet (v: hız; sürtünme harekete ters)
    if (k === 1) return F - (v > 0 ? 1 : 0) * s.mu * m * g;
    if (k === 2) return F * ses.cos - m * g * ses.sin;
    if (k === 3) return F - m * g;
    if (k === 4) return F;
    return F - m * g * ses.sin;
  };
  let v = 0, x = 0, t = 0;
  if (k === 4) { const a = net(v) / m; while (x + v * dt + 0.5 * a * dt * dt < s.dd) { x += v * dt + 0.5 * a * dt * dt; v += a * dt; } return Math.sqrt(v * v + 2 * a * (s.dd - x)); }
  if (k === 5) { while (t < s.t - 1e-12) { const a = net(v) / m; x += v * dt + 0.5 * a * dt * dt; v += a * dt; t += dt; } return x; }
  // k1: ilk adımda sürtünme ters yönde işlemeye başlasın diye küçük başlangıç hızı; ivme 1 s'lik hız değişiminden
  v = 1e-9; for (let i = 0; i < 10000; i++) { v += (net(v) / m) * dt; } return (v - 1e-9) / 1;
};
// çerçeve + tel: tüm kenarlar boyunca F = I₂ ∫ dl × B (B: sonsuz telin Biot–Savart alanı), çerçeve düzlemi z = 0; N sarım çarpanı
S["fiz10-manyetizma-tel-cerceve-net-kuvvet-zor"] = (s) => {
  const k = s.kurgu, N = s.N || 1, cm = 0.01;
  let u, a, kose; // tel yönü, tel üzerinde nokta, çerçeve köşeleri (akım sırası), metre
  const L = s.L, d = (s.d || 0) * cm, w = (s.w || 0) * cm;
  if (k === 1) { u = [0, 1, 0]; a = [0, 0, 0]; kose = [[d, 0], [d, L], [d + w, L], [d + w, 0]]; }              // yakın kenar +y (tel akımıyla paralel), çevrim: yukarı, sağa, aşağı, sola
  else if (k === 2) { u = [0, 1, 0]; a = [0, 0, 0]; kose = [[-d, L], [-d, 0], [-d - w, 0], [-d - w, L]]; }     // yakın kenar −y (zıt)
  else if (k === 3) { u = [0, 1, 0]; a = [0, 0, 0]; const e = s.e * cm; kose = [[-d, 0], [-d, L], [e, L], [e, 0]]; } // saat yönü: sol yukarı, üst sağa, sağ aşağı
  else if (k === 4) { u = [1, 0, 0]; a = [0, 0, 0]; kose = [[0, -d], [L, -d], [L, -d - w], [0, -d - w]]; }      // üst kenar +x (paralel); çerçeve tel altında
  else { u = [0, 1, 0]; a = [0, 0, 0]; kose = [[d, L], [d, 0], [d + w, 0], [d + w, L]]; }                       // yakın kenar −y (zıt)
  let F = [0, 0, 0];
  for (let i = 0; i < 4; i++) {
    const p = kose[i], q = kose[(i + 1) % 4], n = 4000;
    for (let j = 0; j < n; j++) {
      const mx = p[0] + (q[0] - p[0]) * (j + 0.5) / n, my = p[1] + (q[1] - p[1]) * (j + 0.5) / n, dl = [(q[0] - p[0]) / n, (q[1] - p[1]) / n, 0];
      const B = telAlan(u, a, s.I1, [mx, my, 0]), dF = cross(dl, B);
      F = [F[0] + N * s.I2 * dF[0], F[1] + N * s.I2 * dF[1], F[2] + N * s.I2 * dF[2]];
    }
  }
  return Math.hypot(F[0], F[1], F[2]) * 1000; // mN
};

module.exports = S;
