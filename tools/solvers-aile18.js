// questions/fizik-aile18-sarkac.js için bağımsız çözümler (tools/iskelet.js, 2026-12-07): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz11-enerji-sarkac-orta"] = (s) => {
  // sarkaç denklemi θ'' = −(g/L)·sinθ sayısal (RK4) çözülür; bırakma açısı, alt noktadaki hız hedef değere eşitlenene dek ikiye bölmeyle aranır.
  const g = 10, L = s.L;
  const vAlt = (th0) => { let th = th0, w = 0; const dt = 1e-4;
    const f = (t, o) => [o, -(g / L) * Math.sin(t)];
    for (let i = 0; i < 2e6 && th > 0; i++) {
      const k1 = f(th, w), k2 = f(th + dt / 2 * k1[0], w + dt / 2 * k1[1]), k3 = f(th + dt / 2 * k2[0], w + dt / 2 * k2[1]), k4 = f(th + dt * k3[0], w + dt * k3[1]);
      const thn = th + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), wn = w + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      if (thn <= 0) { const fr = th / (th - thn); return -(w + fr * (wn - w)) * L; }
      th = thn; w = wn;
    }
    return NaN; };
  let lo = 0.01, hi = Math.PI / 2;
  for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (vAlt(mid) < s.vb) lo = mid; else hi = mid; }
  const th0 = (lo + hi) / 2;
  return L * (1 - Math.cos(th0));
};

S["fiz11-enerji-sarkac-zor"] = (s) => {
  // sarkaç hareketi sayısal (RK4) integre edilir; alt noktadaki ip gerilmesi T = m(g cosθ + L ω²) alt noktada.
  const g = 10, L = s.L, th0 = Math.acos(1 - s.h / L);
  let th = th0, w = 0, last = null; const dt = 1e-4;
  const f = (t, o) => [o, -(g / L) * Math.sin(t)];
  for (let i = 0; i < 4e6; i++) {
    const k1 = f(th, w), k2 = f(th + dt / 2 * k1[0], w + dt / 2 * k1[1]), k3 = f(th + dt / 2 * k2[0], w + dt / 2 * k2[1]), k4 = f(th + dt * k3[0], w + dt * k3[1]);
    const thn = th + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), wn = w + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
    if (thn <= 0) { const fr = th / (th - thn); const wb = w + fr * (wn - w); return s.m * (g + L * wb * wb); }
    th = thn; w = wn;
  }
  return NaN;
};

S["fiz11-enerji-dusey-yay-orta"] = (s) => {
  // yay + kütle hareket denklemi sayısal integre edilir (hız-Verlet; yukarı = +; y = yayın doğal boyuna göre konum). Başlangıç y = −x, v = 0.
  // Yay k, doğal boydan ayrılma hızından çıkan yükseklik h olacak biçimde ikiye bölmeyle aranır.
  const g = 10, m = s.m, x = s.x / 100, dt = 2e-5;
  const yuksel = (k) => {
    const acc = (y) => (-k * y) / m - g;
    let y = -x, v = 0, a = acc(y);
    for (let n = 0; n < 3e6; n++) {
      const y1 = y + v * dt + 0.5 * a * dt * dt, a1 = acc(y1), v1 = v + 0.5 * (a + a1) * dt;
      if (y1 >= 0) { const fr = -y / (y1 - y); const vc = v + fr * (v1 - v); return vc * vc / (2 * g); }
      if (v1 < 0 && y1 < -x - 1e-9) return -1;
      y = y1; v = v1; a = a1;
    }
    return -1;   // yay yeterince güçlü değilse cisim yayı hiç terk etmez
  };
  let lo = 1e-3, hi = 1e7;
  for (let i = 0; i < 80; i++) { const mid = Math.sqrt(lo * hi); if (yuksel(mid) < s.h) lo = mid; else hi = mid; }
  return Math.sqrt(lo * hi);
};

S["fiz11-enerji-dusey-yay-zor"] = (s) => {
  // h yüksekten serbest düşme (adım adım), sonra yay sıkışması; yön aşağı = +; en büyük sıkışma, hız sıfırlanana dek integre edilir.
  const g = 10, m = s.m, k = s.k, dt = 2e-6;
  let y = -s.h, v = 0;   // y = levha seviyesine göre konum (aşağı +)
  while (y < 0) { v += g * dt; y += v * dt; }
  while (v > 0) { const a = g - k * Math.max(y, 0) / m; v += a * dt; y += v * dt; }
  return y * 100;
};

S["fiz11-enerji-batma-orta"] = (s) => {
  // Kinematik yol (enerji kullanılmadan): batma evresinin yavaşlaması a = (F − m·g)/m; d yolunda durması için çarpma hızı v² = 2·a·d; serbest düşme: h = v²/(2·g).
  const g = 10, a = (s.F - s.m * g) / s.m, v2 = 2 * a * s.dm;
  return v2 / (2 * g);
};

S["fiz11-enerji-batma-zor"] = (s) => {
  // Kinematik yol (enerji kullanılmadan): düşme ivmesi a₁ = (m·g − f)/m → v² = 2·a₁·h; batmada yavaşlama a₂ = v²/(2·d); Newton: F − m·g = m·a₂.
  const g = 10, a1 = (s.m * g - s.f) / s.m, v2 = 2 * a1 * s.h, a2 = v2 / (2 * s.dm);
  return s.m * (g + a2);
};

S["fiz11-tork-iki-destek-orta"] = (s) => {
  // Tepkiler B'ye göre tork + kuvvet dengesinden bulunur (A'ya göre yazılan şablon formülünden farklı eksen): N_A = [M g (b − L/2) + m g (b − x)]/(b − a), N_B = (M + m) g − N_A.
  // Yük kütlesi, hesaplanan N_B hedef değere (s.NB) eşit olana dek ikiye bölmeyle aranır.
  const g = 10;
  const NB = (m) => { const NA = (s.M * g * (s.b - s.L / 2) + m * g * (s.b - s.x)) / (s.b - s.a); return (s.M + m) * g - NA; };
  let lo = 0, hi = 1e6;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (NB(mid) < s.NB) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
};

S["fiz11-tork-iki-destek-zor"] = (s) => {
  // Her iki konumda B'ye göre tork + kuvvet dengesiyle N_B ayrı ayrı hesaplanır, fark alınır.
  const g = 10;
  const NB = (x) => { const NA = (s.M * g * (s.b - s.L / 2) + s.mk * g * (s.b - x)) / (s.b - s.a); return (s.M + s.mk) * g - NA; };
  return NB(s.x2) - NB(s.x1);
};

S["fiz11-tork-agir-cubuk-orta"] = (s) => {
  // Sol uca göre tork (dayanağa göre yazılan şablondan farklı eksen): N·p = m1·g·(p−aL) + M·g·L/2; N = (m1+M)·g. M, kalan tork sıfırlanana dek ikiye bölmeyle aranır.
  const g = 10, res = (M) => (s.m1 + M) * g * s.p - s.m1 * g * (s.p - s.aL) - M * g * s.L / 2;
  let lo = 0, hi = 1e7;   // res(M) azalan: M büyüdükçe kütle merkezi dayanağın sağında kalır
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (res(mid) > 0) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
};

S["fiz11-tork-agir-cubuk-zor"] = (s) => {
  // Sol uca göre tork: N·p = m1·g·(p−aL) + M·g·L/2 + m2·g·(p+aR); N = (m1+M+m2)·g. m1 ikiye bölmeyle aranır.
  const g = 10, res = (m1) => (m1 + s.M + s.m2) * g * s.p - m1 * g * (s.p - s.aL) - s.M * g * s.L / 2 - s.m2 * g * (s.p + s.aR);
  let lo = 0, hi = 1e7;   // res(m1) artan (kol aL > 0)
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (res(mid) < 0) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
};

S["fiz11-tork-merdiven-orta"] = (s) => {
  // Duvara değdiği (üst) noktaya göre tork: F·h = N_zemin·b − M·g·b/2, N_zemin = M·g. M, hesaplanan F hedefe eşit olana dek ikiye bölmeyle aranır.
  const g = 10, F = (M) => (M * g * s.b - M * g * s.b / 2) / s.h;
  let lo = 0, hi = 1e7;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (F(mid) < s.F) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
};

S["fiz11-tork-merdiven-zor"] = (s) => {
  // Üst temas noktasına göre tork: F·h = N_zemin·b − M·g·b/2 − m·g·(b − s·b), N_zemin = (M + m)·g.
  const g = 10;
  return ((s.M + s.P) * g * s.b - s.M * g * s.b / 2 - s.P * g * (s.b - s.s * s.b)) / s.h;
};

module.exports = S;
