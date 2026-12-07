// questions/fizik-hareket-aile8.js ve fizik-vektor-aile8.js için bağımsız çözümler: şablonların kapalı formüllerini kullanmaz;
// hareketi küçük zaman adımlarıyla benzetir, alanı sayısal integralle bulur, bilinmeyeni ikili aramayla çözer.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- ortak yardımcılar ----
const bis = (g, hedef, lo, hi) => { // g artan kabul edilir; g(m) < hedef ise alt sınırı yükselt
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < hedef) lo = m; else hi = m; }
  return (lo + hi) / 2;
};
const bisAz = (g, hedef, lo, hi) => bis((m) => -g(m), -hedef, lo, hi); // g azalan
// parçalı doğrusal v(t) (noktalar [t, v]); t aralık dışında son değer
const ara = (pts) => (t) => {
  for (let i = 0; i + 1 < pts.length; i++) {
    const [t0, v0] = pts[i], [t1, v1] = pts[i + 1];
    if (t <= t1) return t1 === t0 ? v1 : v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
  }
  return pts[pts.length - 1][1];
};
// orta nokta toplamıyla ∫v dt (alan)
const alan = (pts) => {
  const V = ara(pts), T = pts[pts.length - 1][0], n = 20000, dt = T / n;
  let a = 0;
  for (let i = 0; i < n; i++) a += V((i + 0.5) * dt) * dt;
  return a;
};

// ---- fiz11-hareket-vt-egim: eğim = v(t)'nin sayısal türevi (merkezi fark) ----
S["fiz11-hareket-vt-egim"] = (s) => {
  const k = s.kurgu, h = 0.01;
  const egim = (pts, tm) => { const V = ara(pts); return (V(tm + h) - V(tm - h)) / (2 * h); };
  if (k === 3) return egim([[0, 0], [s.T, s.vB]], s.T / 2) - egim([[0, 0], [s.T, s.vA]], s.T / 2); // iki doğrunun eğim farkı
  if (k === 4) return egim([[0, s.v0], [10, s.v0 + s.a * 10]], 5); // doğru v0 ve a ile kurulur, eğim sayısal türevden
  const pts = k === 5 ? [[0, s.v1], [s.T0, s.v1], [s.T0 + s.T, s.v2]] : [[0, s.v1], [s.T, s.v2]];
  return Math.abs(egim(pts, k === 5 ? s.T0 + s.T / 2 : s.T / 2));
};

// ---- fiz11-hareket-vt-alan: ters sorular, alan = yer değiştirme; bilinmeyen ikili aramayla ----
S["fiz11-hareket-vt-alan"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bis((T) => alan([[0, s.v1], [T, s.v2]]), s.x, 0.01, 200);
  if (k === 2) return bis((v2) => alan([[0, s.v1], [s.T, v2]]), s.x, 0.01, 200);
  if (k === 3) return bisAz((a) => alan([[0, 0], [s.v / a, s.v]]), s.x, 0.01, 50); // a büyüdükçe yol küçülür
  if (k === 4) return bis((T0) => alan([[0, 0], [s.T1, s.V], [s.T1 + T0, s.V]]), s.x, 0.01, 200);
  return bis((T) => alan([[0, s.v1], [T, 0]]), s.x, 0.01, 200);
};

// ---- fiz11-hareket-vt-uc-evre ----
S["fiz11-hareket-vt-uc-evre"] = (s) => {
  const k = s.kurgu;
  const pts3 = (V, T1, T2, T3) => [[0, 0], [T1, V], [T1 + T2, V], [T1 + T2 + T3, 0]];
  if (k === 1) return alan(pts3(s.V, s.T1, s.T2, s.T3));
  if (k === 2) return alan(pts3(s.V, s.T1, s.T2, s.T3)) / (s.T1 + s.T2 + s.T3);
  if (k === 3) return bis((T2) => alan(pts3(s.V, s.T1, T2, s.T3)), s.x, 0.01, 500);
  if (k === 4) { // ivmelerle adım adım: hızlan, sabit, yavaşla
    const dt = 1e-4; let x = 0, v = 0;
    while (v < s.V) { x += (v + s.a1 * dt / 2) * dt; v += s.a1 * dt; }
    x += s.V * s.T2;
    v = s.V;
    while (v > 0) { x += (v - s.a3 * dt / 2) * dt; v -= s.a3 * dt; }
    return x;
  }
  // k5: toplam alan x veriliyor; V'yi ikili aramayla bul, yavaşlama bölümünün eğimini ölç
  const V = bis((V) => alan(pts3(V, s.T1, s.T2, s.T3)), s.x, 0.01, 200);
  const p = pts3(V, s.T1, s.T2, s.T3), F = ara(p), tm = s.T1 + s.T2 + s.T3 / 2, h = 1e-3;
  return Math.abs((F(tm + h) - F(tm - h)) / (2 * h));
};

// ---- yazili-hareket-vt-yon-degistirme: v = v0 − a t benzetimi; durma anı, yer değiştirme, yol ----
S["yazili-hareket-vt-yon-degistirme"] = { parts: (() => {
  const sim = (s) => {
    const dt = 1e-4, n = Math.round(s.T / dt); let v = s.v0, x = 0, yol = 0, td = NaN;
    for (let i = 0; i < n; i++) { const v2 = v - s.a * dt, dx = (v + v2) / 2 * dt; x += dx; yol += Math.abs(dx); if (isNaN(td) && v2 <= 0) td = (i + 1) * dt + v2 / s.a * 0; v = v2; }
    return { td, v, x, yol };
  };
  return { 0: (s) => sim(s).td, 1: (s) => sim(s).v, 2: (s) => sim(s).x, 3: (s) => sim(s).yol };
})() };

// ---- fiz11-hareket-kalkis-konum: ivmeyi adım adım topla (semi-implicit Euler yerine orta nokta) ----
S["fiz11-hareket-kalkis-konum"] = (s) => {
  const k = s.kurgu, dt = 1e-4, n = Math.round(s.t / dt);
  let x = 0, v = k === 3 || k === 4 ? s.v0 : 0; const a = k === 4 ? -s.a : s.a;
  for (let i = 0; i < n; i++) { x += (v + a * dt / 2) * dt; v += a * dt; }
  return x;
};

// ---- durgun kalkan araç (ivme a) ile sabit hızlı araç (v), arada d açıklığı: yetişme benzetimi ----
const yakala = (a, v, d) => { // {t, x (kalkan aracın yolu), vK}
  const dt = 1e-4; let t = 0, x = 0, u = 0;
  do { x += (u + a * dt / 2) * dt; u += a * dt; t += dt; } while (x < d + v * t && t < 500);
  return { t, x, vK: u };
};
S["fiz11-hareket-kalkis-yetisme"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bisAz((a) => yakala(a, s.v, 0).t, s.t, 0.01, 20);
  if (k === 2) { // önde duran araç adım adım hızlanır; otomobil T anında onu yakalıyorsa başlangıç açıklığı = otomobil yolu − otobüs yolu
    const dt = 1e-4; let xb = 0, u = 0; for (let t = 0; t < s.T - dt / 2; t += dt) { xb += (u + s.a * dt / 2) * dt; u += s.a * dt; }
    return s.v * s.T - xb;
  }
  if (k === 3) return yakala(s.a, s.v, 0).x;
  if (k === 4) { // aralarındaki uzaklığın benzetimdeki en büyük değeri
    const dt = 1e-3; let xk = 0, u = 0, mx = 0; for (let t = 0; t < 3 * s.v / s.a; t += dt) { xk += (u + s.a * dt / 2) * dt; u += s.a * dt; mx = Math.max(mx, s.v * (t + dt) - xk); }
    return mx;
  }
  return yakala(s.vE / s.Te, s.v, 0).t; // eğim grafikten, süre benzetimle
};

S["fiz11-hareket-kalkis-onde-arac"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yakala(s.a, s.v, s.d).t;
  if (k === 2) return yakala(s.a, s.v, s.d).vK;
  if (k === 3) return yakala(s.a, s.v, s.d).x;
  if (k === 4) return yakala(s.a, s.v, s.v * s.T0).x; // araç T0 s önce geçmiş: aradaki açıklık v·T0
  // k5: iki araç da durgun kalkar; yetişme anına dek ikisini birlikte benzet, o andaki hız farkını ölç (d, t şablondan kullanılmaz)
  const dt = 1e-4, d0 = s.d; let xK = 0, xL = d0, uK = 0, uL = 0;
  for (let i = 0; i < 1e6 && xK < xL; i++) { xK += (uK + s.aK * dt / 2) * dt; uK += s.aK * dt; xL += (uL + s.aL * dt / 2) * dt; uL += s.aL * dt; }
  return uK - uL;
};
// k3, k4: sabit hızlı araç T0 s önce geçmiş; kalkış anındaki açıklık v·T0 (d'yi şablondan değil T0'dan al)
const polisD = (s) => (s.kurgu === 3 || s.kurgu === 4 ? s.v * s.T0 : s.d);
S["yazili-hareket-kalkis-polis"] = { parts: { 0: (s) => yakala(s.a, s.v, polisD(s)).t, 1: (s) => yakala(s.a, s.v, polisD(s)).vK, 2: (s) => yakala(s.a, s.v, polisD(s)).x } };

// ---- vektör aile 8: kutupsal gösterimle (büyüklük, açı) toplama; şablonların bileşen formüllerinden bağımsız ----
const kutup = (x, y) => ({ r: Math.hypot(x, y), a: Math.atan2(y, x) });
const topla = (...v) => { let x = 0, y = 0; for (const q of v) { x += q.r * Math.cos(q.a); y += q.r * Math.sin(q.a); } return kutup(x, y); };
const kv = (x, y) => kutup(x, y);
S["fiz11-vektor-bilesenlere-ayirma"] = (s) => {
  const k = s.kurgu, d = (g) => (g * Math.PI) / 180;
  // 37° ve 53° için üçgen oranları 3-4-5 üçgeninden (atan2) alınır; 30° ve 60° tam açı
  const a37 = Math.atan2(3, 4), a53 = Math.atan2(4, 3);
  if (k === 1) { const ac = s.ang === 37 ? a37 : a53; return s.F * Math.cos(ac); }
  if (k === 2) { const ac = s.ang === 37 ? a37 : a53, W = [0, -s.G], u = [-Math.cos(ac), -Math.sin(ac)]; return W[0] * u[0] + W[1] * u[1]; } // ağırlığın yamaçtan aşağı birim vektöre izdüşümü

  if (k === 3) return s.F * Math.sin(d(30));
  if (k === 4) { const ac = s.ang === 37 ? a37 : a53; return Math.abs(s.T * Math.sin(ac)); } // T = T·(-sinθ, cosθ): yatay bileşen
  return s.u * kv(s.dx, s.dy).r;
};
S["fiz11-vektor-bileske-ters"] = (s) => {
  const k = s.kurgu;
  const bul = (g, hedef, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
  // diğer kuvvet B'yi, A ve B arasındaki açıya göre |A + B| = R olacak biçimde ikili aramayla bul
  const arama = (A, R, aci) => bul((B) => topla(kutup(A, 0), kutup(B * Math.cos(aci), B * Math.sin(aci))).r, R, 0, 200);
  if (k === 1) return arama(s.F1, s.R, Math.PI / 2);
  if (k === 2) return arama(s.A, s.R, Math.PI / 3);
  if (k === 3) return arama(s.A, s.R, (2 * Math.PI) / 3);
  if (k === 4) { const Bv = topla(kv(s.rx, s.ry), { r: kv(s.ax, s.ay).r, a: kv(s.ax, s.ay).a + Math.PI }); return s.u * Bv.r; }
  // k5: R ile F1 arasındaki açı 53° (atan2(4,3)); F2 = R·sin(açı), F1 = R·cos(açı)
  const ac = Math.atan2(4, 3), R = s.A / Math.cos(ac);
  return R * Math.sin(ac);
};
S["fiz11-vektor-fark-birim"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return s.u * topla(kv(s.bx, s.by), { r: kv(s.ax, s.ay).r, a: kv(s.ax, s.ay).a + Math.PI }).r;
  if (k === 2) return s.u * topla(kv(s.ax, s.ay), { r: 2 * kv(s.bx, s.by).r, a: kv(s.bx, s.by).a }).r;
  if (k === 3) { const D = topla(kv(s.lx, s.ly), { r: kv(s.kx, s.ky).r, a: kv(s.kx, s.ky).a + Math.PI }); return Math.cos(D.a); } // birim vektörün x bileşeni = cos(açı)
  if (k === 4) return s.u * topla(kv(s.ax, s.ay), kv(s.bx, s.by)).r;
  return s.u * topla(kv(s.ax, s.ay), kv(s.bx, s.by), { r: kv(s.cx, s.cy).r, a: kv(s.cx, s.cy).a + Math.PI }).r;
};
S["yazili-vektor-uc-kuvvet-bileske"] = { parts: (() => {
  const R = (s) => topla(kv(s.ax, s.ay), kv(s.bx, s.by), kv(s.cx, s.cy));
  return { 0: (s) => s.u * R(s).r * Math.cos(R(s).a), 1: (s) => s.u * R(s).r * Math.sin(R(s).a), 2: (s) => s.u * R(s).r };
})() };

module.exports = S;
