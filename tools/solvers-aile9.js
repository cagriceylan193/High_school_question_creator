// questions/fizik-aile9.js için bağımsız çözümler: şablonun kısayol formüllerini (90·q/r²) kullanmaz;
// alanı SI birimlerinde vektör toplamıyla ya da zaman adımlarıyla/benzetimle hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- elektrostatik-alan-iki-yuk: SI vektör toplamı (k = 9·10⁹), yükler [{x, y (m), q (nC, işaretli)}] ----
const K = 9e9;
const alanVek = (P, yukler) => yukler.reduce((a, c) => {
  const dx = P[0] - c.x, dy = P[1] - c.y, r = Math.hypot(dx, dy), e = (K * c.q * 1e-9) / (r * r);
  return [a[0] + (e * dx) / r, a[1] + (e * dy) / r];
}, [0, 0]);
const cm = (x) => x / 100;
// kurgu k için düzenek: {P, yuk(qL) → yükler, yon: net alanın bakılacağı yön ([dx, dy]) ya da null (büyüklük)}
function alanDuzenek(s, k) {
  if (k === 1) return { P: [cm(s.ra), 0], yuk: (qL) => [{ x: 0, y: 0, q: s.qa }, { x: cm(s.ra + s.rb), y: 0, q: -qL }], yon: null };
  if (k === 2) return { P: [cm(s.ra), 0], yuk: (qL) => [{ x: 0, y: 0, q: s.qa }, { x: cm(s.ra + s.rb), y: 0, q: qL }], yon: [1, 0] };
  if (k === 3) return { P: [cm(s.d + s.r), 0], yuk: (qL) => [{ x: 0, y: 0, q: s.qa }, { x: cm(s.d), y: 0, q: -qL }], yon: [1, 0] };
  if (k === 4) return { P: [cm(s.d + s.r), 0], yuk: (qL) => [{ x: 0, y: 0, q: -s.qa }, { x: cm(s.d), y: 0, q: -qL }], yon: null };
  return { P: [0, 0], yuk: (qL) => [{ x: -cm(s.r), y: 0, q: -s.qa }, { x: 0, y: cm(s.r), q: qL }], yon: null };
}
const netBuy = (d, qL) => { const v = alanVek(d.P, d.yuk(qL)); return d.yon ? v[0] * d.yon[0] + v[1] * d.yon[1] : Math.hypot(v[0], v[1]); };

S["fiz11-elektrostatik-alan-iki-yuk-net"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { // K: −3m nC (sol), L: +4m nC (üst), P orijin
    const v = alanVek([0, 0], [{ x: -cm(s.r), y: 0, q: -3 * s.m }, { x: 0, y: cm(s.r), q: 4 * s.m }]);
    return Math.hypot(v[0], v[1]) / 1e3;
  }
  const d = alanDuzenek(s, k), v = alanVek(d.P, d.yuk(s.qb));
  return Math.hypot(v[0], v[1]) / 1e3;
};

S["fiz11-elektrostatik-alan-iki-yuk-ters"] = (s) => {
  // verilen net alan E (kN/C) için L'nin yükünü ikili aramayla bul (alan qL'ye göre tekdüze artan/azalan; ters yön işaretlenir)
  const k = s.kurgu, d = alanDuzenek(s, k), hedef = s.E * 1e3;
  let lo = 0, hi = 500;
  const artan = netBuy(d, hi) > netBuy(d, lo);
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2, g = netBuy(d, m);
    if ((g < hedef) === artan) lo = m; else hi = m;
  }
  return (lo + hi) / 2;
};

// ---- elektrostatik-alan-denge: kuvvet dengesi bileşenleriyle (sin/cos soruda verilen değerler) ----
const SC = (th) => (th === 37 ? { s: 0.6, c: 0.8 } : { s: 0.8, c: 0.6 });
// elektriksel kuvvet (N): kurguya göre denge denklemlerinden
function Fdenge(s) {
  const k = s.kurgu, g = 10;
  if (k === 1) { const { s: sn, c } = SC(s.th), W = (s.m * 1e-3) * g, T = W / c; return T * sn; }      // T·cosθ = W, F = T·sinθ
  if (k === 2) return s.m * 1e-6 * g;                                                                // F − mg = 0
  if (k === 3) { const { s: sn, c } = SC(s.th); return (s.m * g * sn) / c; }                          // F·cosθ = m·g·sinθ
  if (k === 4) return s.mu * s.m * g;                                                                // F = μ·N
  return s.G - s.T;                                                                                  // T + F = G
}
S["fiz11-elektrostatik-alan-denge-kuvvet"] = (s) => {
  const F = Fdenge(s), k = s.kurgu;
  return k === 1 ? F * 1e3 : k === 2 ? F * 1e6 : F;      // mN, μN, N, N, N
};
S["fiz11-elektrostatik-alan-denge-siddet"] = (s) => {
  const F = Fdenge(s), k = s.kurgu;
  const q = k === 1 ? s.q * 1e-6 : k === 2 ? s.q * 1e-9 : s.q * 1e-3;                                // μC, nC, mC, mC, mC
  return F / q / 1e3;                                                                                // kN/C
};

// ---- elektrostatik-alan-ivme: Newton II'yi zaman adımlarıyla (Euler) benzet; ivme = hız artışı / süre ----
const GRV = 10;
// kurguya göre net kuvvet (N): ileri/yukarı yön pozitif
function netF(s, E) {
  const k = s.kurgu, qE = (k === 3 ? s.q * 1e-9 : s.q * 1e-6) * E * 1e3, m = (k === 3 ? s.m * 1e-6 : s.m * 1e-3);
  if (k === 1 || k === 3) return qE;
  if (k === 2) return qE - m * GRV;
  if (k === 4) return qE - s.mu * m * GRV;
  return qE - m * GRV * (s.th === 30 ? 0.5 : 0.6);
}
const kutle = (s) => (s.kurgu === 3 ? s.m * 1e-6 : s.m * 1e-3);
function ivmeBenzet(s, E) { // 1 s'lik hareketi 1e-4 s adımlarla ilerlet, hız/süre
  const dt = 1e-4, a0 = netF(s, E) / kutle(s); let v = 0;
  for (let i = 0; i < 1e4; i++) v += a0 * dt;
  return v / 1;
}
S["fiz11-elektrostatik-alan-ivme-kuvvet"] = (s) => Math.abs(ivmeBenzet(s, s.E));
S["fiz11-elektrostatik-alan-ivme-siddet"] = (s) => {
  // verilen ivme s.A için E'yi ikili aramayla bul (ivme E ile artar)
  let lo = 0, hi = 1e4;
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (ivmeBenzet(s, m) < s.A) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

// ---- hareket-galilei: durgun hâlden sabit ivme; konumu 1 ms'lik adımlarla integre et (kapalı formül kullanma) ----
function konumlar(a, tmax, dt = 1e-3) { // [t → x] ikilisi için yardımcı: ivme a ile tmax'a dek konum
  let x = 0, v = 0; const n = Math.round(tmax / dt);
  for (let i = 0; i < n; i++) { x += (v + 0.5 * a * dt) * dt; v += a * dt; }
  return x;
}
// bir yol-süre ölçümünden ivmeyi bul: x(t) = x1 olacak şekilde ikili arama
function ivmeBul(t, x1) { let lo = 0, hi = 100; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (konumlar(m, t, 2e-3) < x1) lo = m; else hi = m; } return (lo + hi) / 2; }
S["fiz10-hareket-galilei-yol"] = (s) => {
  const k = s.kurgu;
  if (k === 4) { // x1 verilen T için a; hedef x = n²x1'e ulaşma süresi
    const a = ivmeBul(s.T, s.x1), hedef = s.n * s.n * s.x1; let x = 0, v = 0, t = 0; const dt = 1e-3;
    while (x < hedef) { x += (v + 0.5 * a * dt) * dt; v += a * dt; t += dt; }
    return t;
  }
  if (k === 5) { // A bayrağına tA'da ulaşan koşucu; B'ye ulaşma süresi
    const a = ivmeBul(s.tA, s.xA), hedef = s.k * s.k * s.xA; let x = 0, v = 0, t = 0; const dt = 1e-3;
    while (x < hedef) { x += (v + 0.5 * a * dt) * dt; v += a * dt; t += dt; }
    return t;
  }
  const a = ivmeBul(s.T, s.x1);
  return konumlar(a, s.n * s.T);
};
S["fiz10-hareket-galilei-saniye-yolu"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return konumlar(s.a, s.n) - konumlar(s.a, s.n - 1);
  if (k === 2) { const a = ivmeBul2(s.n, s.D); return konumlar(a, s.M); }
  if (k === 3) { const a = ivmeBul2(s.n, s.D); return konumlar(a, s.M) - konumlar(a, s.M - 1); }
  // k5: A'ya tA'da ulaşan koşucunun B'ye ulaşma süresiyle fark
  const a = ivmeBul(s.tA, s.xA); let x = 0, v = 0, t = 0; const dt = 1e-3;
  while (x < s.xB) { x += (v + 0.5 * a * dt) * dt; v += a * dt; t += dt; }
  return t - s.tA;
};
// n. saniyedeki yol D olacak şekilde ivmeyi bul
function ivmeBul2(n, D) { let lo = 0, hi = 100; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (konumlar(m, n, 2e-3) - konumlar(m, n - 1, 2e-3) < D) lo = m; else hi = m; } return (lo + hi) / 2; }

// ---- hareket-xt-parabol: konum-zaman parabolünü benzetimle kur (başlangıç koşulları + a), sonra sorulanı oku ----
// x(t): x0, v0, a ile 1 ms adımlı integral
function xDeger(x0, v0, a, t) { let x = x0, v = v0; const dt = 1e-3, n = Math.round(t / dt); for (let i = 0; i < n; i++) { x += (v + 0.5 * a * dt) * dt; v += a * dt; } return x; }
function arama(g, hedef, lo, hi) { const artan = g(hi) > g(lo); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((g(m) < hedef) === artan) lo = m; else hi = m; } return (lo + hi) / 2; }
S["fiz10-hareket-xt-parabol-ivme"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return arama((a) => xDeger(0, 0, a, s.t), s.Xv, 0, 50);                     // grafikteki noktaya uyan ivme
  if (k === 2) return arama((a) => xDeger(s.x0, 0, a, s.t), s.Xv, 0, 50);
  if (k === 3) return arama((a) => -xDeger(s.x0, 0, -a, s.t), -s.Xv, 0, 50);                // x azalan yönde
  if (k === 4) return arama((a) => { // durmaya t0'da: v0 = a·t0 ile başlayıp t0'da x = Xv
    return xDeger(0, a * s.t0, -a, s.t0); }, s.Xv, 0, 50);
  // k5: tablo: (x0, X1, X2) üç noktaya uyan (v0, a) çifti: v0'ı X1'den, a'yı X2'den ara
  let best = null;
  for (let a = 0.25; a <= 8; a += 0.25) for (let v0 = 0.25; v0 <= 8; v0 += 0.25) {
    const e = Math.abs(xDeger(s.x0, v0, a, s.T) - s.X1) + Math.abs(xDeger(s.x0, v0, a, 2 * s.T) - s.X2);
    if (!best || e < best.e) best = { e, a };
  }
  return best.a;
};
S["fiz10-hareket-xt-parabol-durma"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = arama((a) => xDeger(0, a * s.t0, -a, s.t0), s.Xv, 0, 50); return Math.abs(a * s.t0 - a * s.t1); }   // t1'deki hız büyüklüğü
  if (k === 2) { const a = arama((a) => xDeger(0, a * s.t0, -a, s.t0), s.Xv, 0, 50); return xDeger(0, a * s.t0, -a, s.t0 + s.tau); }
  if (k === 3) { const a = arama((a) => xDeger(s.x0, 0, a, s.t1), s.X1, 0, 50); return xDeger(s.x0, 0, a, s.t2); }
  if (k === 4) { const a = arama((a) => xDeger(0, 0, a, s.t1), s.X1, 0, 50); return (xDeger(0, 0, a, s.t2) - xDeger(0, 0, a, s.t1)) / (s.t2 - s.t1); }
  const a = arama((a) => xDeger(0, a * s.t0, -a, s.t1), s.X1, 0, 50); return xDeger(0, a * s.t0, -a, s.t0);   // durma konumu
};

// ---- hareket-uzun-cisim: ön ve arka uçların konumunu zaman adımlarıyla izle; olayları (giriş/çıkış anları) yakala ----
// bir cismin (ön uç x_ön, uzunluk L, sabit hız v) bir aralığı [a, b] ile ilişkisi: "tam geçiş" = ön uç a'ya girdiğinden arka uç b'yi terk edene dek
function gecisSuresi(L, v, a, b) { // a: nesnenin ilk temas konumu, b: son temas konumu (ön uç koordinatları)
  const dt = 1e-3; let x = a - 1e9 * 0, t = 0; // ön uç a'da iken başla
  x = a; // ön uç a'da (arka uç a - L'de)
  while (x - L < b) { x += v * dt; t += dt; }
  return t;
}
function tamIcerde(L, v, d) { // arka uç 0'a girdiğinde (ön uç L) başla, ön uç d'ye ulaşınca bitir
  const dt = 1e-3; let x = L, t = 0;
  while (x < d) { x += v * dt; t += dt; }
  return t;
}
S["fiz10-hareket-uzun-cisim-gecis"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return gecisSuresi(s.L, s.v, 0, s.d);            // köprü: ön uç 0'dan, arka uç d'den ayrılana dek
  if (k === 2) return gecisSuresi(s.L, s.v, 0, 0);              // nokta bariyer
  if (k === 3) return gecisSuresi(s.L1 + s.L2, s.v1 + s.v2, 0, 0);   // göreli hızda toplam boyu geçme (bir nokta gibi)
  if (k === 4) return tamIcerde(s.L, s.v, s.d);
  return gecisSuresi(s.n * s.l + (s.n - 1) * s.g, s.v, 0, 0);   // konvoy bir nokta gözlemciyi geçer
};
S["fiz10-hareket-uzun-cisim-tunel"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v = s.L / gecisSuresi(s.L, 1, 0, 0); // v: boyu t1'de aldığına göre
    // t1 = L/v ⇒ v = L/t1; t2'de geçilen toplam yol v*t2; tünel = yol - L
    const t1 = s.t1, t2 = s.t2, vv = s.L / t1; let x = 0, t = 0; const dt = 1e-3; while (t < t2 - 1e-9) { x += vv * dt; t += dt; } void v; return x - s.L; }
  if (k === 2) { const vv = (s.L + s.d) / s.t; return gecisSuresi(s.L, vv, 0, 0); }
  if (k === 3) { const vr = s.v1 + s.v2; let yol = 0, t = 0; const dt = 1e-3; while (t < s.t - 1e-9) { yol += vr * dt; t += dt; } return yol - s.L1; }
  if (k === 4) { // v: iki sürenin toplamından; L: farkından
    const vv = (2 * s.d) / (s.tt + s.ti); let yol = 0, t = 0; const dt = 1e-3; while (t < s.tt - 1e-9) { yol += vv * dt; t += dt; } return yol - s.d; }
  const L = s.n * s.l + (s.n - 1) * s.g, vv = L / s.t; return gecisSuresi(L, vv, 0, s.d);
};

module.exports = S;
