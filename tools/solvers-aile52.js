// questions/fizik-*-aile52.js için bağımsız çözümler (K14 parti 52, #117): şablon formüllerini kullanmaz; hareketi/durumu
// zaman adımlarıyla benzetir, bilinmeyenleri ikiye bölmeyle tarar ya da kuvvet/tork dengesini ayrı yoldan kurar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- ortak: ikiye bölme (f artan ya da azalan, işaret değişimi [lo, hi] içinde) ----
function kok(fn, lo, hi) {
  let flo = fn(lo);
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, fm = fn(m); if ((fm > 0) === (flo > 0)) { lo = m; flo = fm; } else hi = m; }
  return (lo + hi) / 2;
}

// ---- hareket: iki işaret arası. ivme adayı a için A'dan başlayıp d yolunu adım adım koş; {v (B'deki hız), t, vm (d/2'deki hız)} ----
function kos(vA, a, d) {
  const N = 4000, dt0 = 4 * d / Math.max(vA, 1e-9) / N;
  let x = 0, v = vA, t = 0, vm = null;
  for (let i = 0; i < 50 * N && x < d; i++) {
    const dt = dt0, xn = x + v * dt + 0.5 * a * dt * dt;
    if (vm === null && xn >= d / 2) { const k = (d / 2 - x) / (xn - x); vm = v + a * dt * k; }
    if (xn >= d) { const k = (d - x) / (xn - x); t += dt * k; v += a * dt * k; x = d; break; }
    x = xn; v += a * dt; t += dt;
    if (v <= 0) return { v: 0, t: Infinity, vm: vm || 0 };
  }
  return { v, t, vm };
}
function isaret(s) {
  const a = kok((a) => kos(s.vA, a, s.d).v - s.vB, -s.vA * s.vA / (2 * s.d) + 1e-9, 4 * (s.vB * s.vB) / s.d + 1);
  return { a: Math.abs(a), ...kos(s.vA, a, s.d) };
}
S["yazili-hareket-iki-isaret-arasi"] = { parts: {
  0: (s) => isaret(s).a,
  1: (s) => isaret(s).t,
  2: (s) => isaret(s).vm,
} };

// ---- hareket: tepe yüksekliği. v₀ adayıyla yukarı atışı adım adım koş; tepe yüksekliği h olana dek ikiye böl ----
function ucus(v0, g, h) {
  const dt = 2 * v0 / g / 20000; let y = 0, v = v0, t = 0, ust = 0, ymax = 0;
  for (let i = 0; i < 100000; i++) {
    const yn = y + v * dt - 0.5 * g * dt * dt;
    if (yn < 0 && t > 0) { t += dt * y / (y - yn); break; }
    if (y >= h / 2 && yn >= h / 2) ust += dt;
    else if (y >= h / 2 || yn >= h / 2) ust += dt * Math.abs((Math.max(y, yn) - h / 2) / (yn - y));
    y = yn; v -= g * dt; t += dt; ymax = Math.max(ymax, y);
  }
  return { T: t, ust, ymax };
}
function tepe(s) {
  const v0 = kok((u) => { const t = u / s.g; return u * t - s.g * t * t / 2 - s.h; }, 1e-6, 100);
  return { v0, ...ucus(v0, s.g, s.h) };
}
S["yazili-hareket-tepe-yuksekligi"] = { parts: {
  0: (s) => tepe(s).v0,
  1: (s) => tepe(s).T,
  2: (s) => tepe(s).ust,
} };

// ---- hareket: duraktan durağa. Fren başlangıç noktası xb'yi ikiye bölmeyle bul: adım adım koşu B'de (D) dursun ----
function seyir(s, xb) {   // {x1 (hızlanma yolu), dur (durduğu konum), T}
  const dt = 1e-3 * s.vm / Math.max(s.a1, s.a2); let x = 0, v = 0, t = 0, x1 = null;
  for (let i = 0; i < 5e7; i++) {
    let a = x >= xb ? -s.a2 : v < s.vm ? s.a1 : 0;
    if (a > 0 && v + a * dt > s.vm) { const k = (s.vm - v) / (a * dt); x += v * dt * k + 0.5 * a * (dt * k) ** 2; t += dt * k; v = s.vm; if (x1 === null) x1 = x; continue; }
    if (a < 0 && v + a * dt <= 0) { const k = v / (-a * dt); x += v * dt * k + 0.5 * a * (dt * k) ** 2; t += dt * k; v = 0; break; }
    if (a >= 0 && x + v * dt + 0.5 * a * dt * dt > xb) {   // fren noktasını adımın içinde yakala
      const h = a > 0 ? (-v + Math.sqrt(v * v + 2 * a * (xb - x))) / a : (xb - x) / v;
      x = xb; t += h; v += a * h; continue;
    }
    x += v * dt + 0.5 * a * dt * dt; v += a * dt; t += dt;
    if (x1 === null && v >= s.vm) x1 = x;
  }
  return { x1, dur: x, T: t };
}
function durak(s) {
  const xb = kok((xb) => seyir(s, xb).dur - s.D, 0, s.D);
  const r = seyir(s, xb);
  return { x1: r.x1, x3: s.D - xb, T: r.T };
}
S["yazili-hareket-duraktan-duraga"] = { parts: {
  0: (s) => durak(s).x1,
  1: (s) => durak(s).x3,
  2: (s) => durak(s).T,
} };

// ---- hareket: itki sonrası yükselme. Kuvvet evresi (net ivme a yukarı) + serbest evre (−g) adım adım; tepe yüksekliği ----
function itki(s) {
  const dt = s.t1 / 20000; let y = 0, v = 0, t = 0;
  for (let i = 0; i < 20000; i++) { y += v * dt + 0.5 * s.a * dt * dt; v += s.a * dt; t += dt; }
  const v1 = v, h1 = y; let ym = y;
  const dt2 = v1 / s.g / 20000;
  while (v > 0) { const h = Math.min(dt2, v / s.g); y += v * h - 0.5 * s.g * h * h; v -= s.g * h; ym = Math.max(ym, y); }
  return { v1, h1, H: ym };
}
S["yazili-hareket-itki-sonrasi-yukselme"] = { parts: {
  0: (s) => itki(s).v1,
  1: (s) => itki(s).h1,
  2: (s) => itki(s).H,
} };

// ---- momentum: kenetlenme. İki cisim yapışkan yay–sönüm bağıyla (kritik sönümlü) etkileştirilir; bağıl hız sönene dek adım adım ----
function yapis(m1, u1, m2, u2) {   // u: işaretli hızlar; {w1, w2 (son hızlar)}
  const mu = m1 * m2 / (m1 + m2), k = 1, c = 2 * Math.sqrt(k * mu), om = Math.sqrt(k / mu), dt = 0.002 / om;
  let x1 = 0, x2 = 0, w1 = u1, w2 = u2;   // temas anından başla (aynı nokta), bağ sonradan çekip iter
  for (let i = 0; i < 40 / 0.002; i++) {
    const F = -k * (x1 - x2) - c * (w1 - w2);   // 1'e etki eden kuvvet; 2'ye −F
    w1 += F / m1 * dt; w2 -= F / m2 * dt; x1 += w1 * dt; x2 += w2 * dt;
  }
  return { w1, w2 };
}
function kenet(s) {
  const u2 = s.s * s.v2, r = yapis(s.m1, s.v1, s.m2, u2);
  const V = (r.w1 + r.w2) / 2;
  return { V: Math.abs(V), dK: (s.m1 * s.v1 * s.v1 + s.m2 * s.v2 * s.v2) / 2 - (s.m1 * r.w1 * r.w1 + s.m2 * r.w2 * r.w2) / 2, I: s.m2 * Math.abs(r.w2 - u2) };
}
S["yazili-momentum-kenetlenen-iki-cisim"] = { parts: {
  0: (s) => kenet(s).V,
  1: (s) => kenet(s).dK,
  2: (s) => kenet(s).I,
} };

// ---- momentum: üstten yük binmesi. Sabit sürtünme F ile yük (0'dan) hızlanır, taşıyıcı yavaşlar; hızlar Δt'de eşitlenecek F ikiye bölmeyle ----
function suruklen(M, v0, m, F) {   // {t (eşitlenme anı), vM, vm}
  let vM = v0, vm = 0, t = 0; const dt = v0 / (F / m + F / M) / 20000;
  while (vm < vM) { const h = Math.min(dt, (vM - vm) / (F / m + F / M)); vM -= F / M * h; vm += F / m * h; t += h; }
  return { t, vM, vm };
}
function yukBin(s) {
  const F = kok((F) => suruklen(s.M, s.v0, s.m, F).t - s.dt, 1e-6 * s.m * s.v0 / s.dt, 1e3 * s.m * s.v0 / s.dt);
  const r = suruklen(s.M, s.v0, s.m, F);
  return { v: r.vM, I: s.m * r.vm, F };
}
S["yazili-momentum-ustten-yuk-binmesi"] = { parts: {
  0: (s) => yukBin(s).v,
  1: (s) => yukBin(s).I,
  2: (s) => yukBin(s).F,
} };

// ---- momentum: ayrılan parçaların kayması. Kayma: sürtünmeyle adım adım durma yolu; ayrılma: eşit-zıt kısa kuvvet darbesi ----
function kayYol(v, mu) { const a = mu * 10, dt = v / a / 20000; let x = 0; while (v > 0) { const h = Math.min(dt, v / a); x += v * h - a * h * h / 2; v -= a * h; } return x; }
function ayrKay(s) {
  const vA = kok((u) => kayYol(u, s.muA) - s.dA, 1e-6, 100);
  const F = 1e3, tau = s.mA * vA / F;   // A'yı vA'ya getiren darbe süresi; aynı darbe B'ye ters yönde
  let vB = 0; const n = 1000; for (let i = 0; i < n; i++) vB += F / s.mB * tau / n;
  return { vA, vB, dB: kayYol(vB, s.muB) };
}
S["yazili-momentum-ayrilan-parcalarin-kaymasi"] = { parts: {
  0: (s) => ayrKay(s).vA,
  1: (s) => ayrKay(s).vB,
  2: (s) => ayrKay(s).dB,
} };

// ---- momentum: dik çarpışma–kayma izi. V: kayma simülasyonu + kök; bileşenler: her eksende yapışma simülasyonunun hız oranı ----
function dikKay(s) {
  const V = kok((u) => kayYol(u, s.mu) - s.d, 1e-6, 100), t = s.th * Math.PI / 180;
  const fx = yapis(s.mA, 1, s.mB, 0).w1, fy = yapis(s.mB, 1, s.mA, 0).w1;   // ortak hız / gelen hız oranı (her eksende)
  return { V, vA: V * Math.cos(t) / fx, vB: V * Math.sin(t) / fy };
}
S["yazili-momentum-dik-carpisma-kayma-izi"] = { parts: {
  0: (s) => dikKay(s).V,
  1: (s) => dikKay(s).vA,
  2: (s) => dikKay(s).vB,
} };

// ---- tork: çıkrık. Kuvvet: net tork = 0 kökü; tur: ip sarılarak küçük açı adımlarıyla sayılır ----
function cikrik(s) {
  const W = s.m * 10, tq = W * s.r;
  const F = kok((x) => x * s.R - tq, 0, 1e5);
  let ip = 0, ac = 0; const da = 1e-3; while (ip < s.h) { const d = Math.min(da, (s.h - ip) / s.r); ip += s.r * d; ac += d; }
  return { tq, F, n: ac / (2 * Math.PI) };
}
S["yazili-tork-cikrik-kol-tamburu"] = { parts: {
  0: (s) => cikrik(s).tq,
  1: (s) => cikrik(s).F,
  2: (s) => cikrik(s).n,
} };

// ---- tork: sürgülü kantar. Konumlar: O'ya göre net tork fonksiyonunun kökü (sağ +); kanca kuvveti: düşey kuvvet toplamı ----
function kantar(s) {
  const tork = (M, x) => s.m0 * 10 * x - (M * 10 * s.a + s.mc * 10 * s.c);   // cm·N
  return { x0: kok((x) => tork(0, x), 0, 1e4), x: kok((x) => tork(s.M, x), 0, 1e4), T: [s.M, s.mc, s.m0].reduce((t, m) => t + m * 10, 0) };
}
S["yazili-tork-surgulu-kantar"] = { parts: {
  0: (s) => kantar(s).x0,
  1: (s) => kantar(s).x,
  2: (s) => kantar(s).T,
} };

// ---- tork: merdiven. Üç denge denklemi (ΣFx, ΣFy, merdivenin ÜST ucuna göre tork) Gauss eliminasyonuyla; s_max: μ_gerekli(s) = μ kökü ----
function cozLin(A, y) {
  const n = y.length, M = A.map((r, i) => [...r, y[i]]);
  for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]];
    for (let j = 0; j < n; j++) if (j !== i) { const c = M[j][i] / M[i][i]; for (let k = i; k <= n; k++) M[j][k] -= c * M[i][k]; } }
  return M.map((r, i) => r[n] / r[i]);
}
function merdiven(s, sPos) {
  const g = 10, h = Math.sqrt(s.L * s.L - s.b * s.b), xP = sPos * s.b / s.L;   // kişinin ayaktan yatay uzaklığı
  // bilinmeyenler [Nw, Nf, f]; üst uca göre tork: Nf·b − f·h − m·g·(b/2) − M·g·(b − xP) = 0
  const [Nw, Nf, f] = cozLin([[-1, 0, 1], [0, 1, 0], [0, s.b, -h]], [0, (s.m + s.M) * g, s.m * g * s.b / 2 + s.M * g * (s.b - xP)]);
  return { Nw, mu: f / Nf };
}
S["yazili-tork-merdiven-kayma-siniri"] = { parts: {
  0: (s) => merdiven(s, s.s).Nw,
  1: (s) => merdiven(s, s.s).mu,
  2: (s) => kok((x) => merdiven(s, x).mu - s.mu, 0, s.L * 5),
} };

// ---- tork: kapı menteşeleri. Kapı ince levha olarak şeritlere bölünüp ÜST menteşeye göre tork toplanır (B'nin yatay kuvveti bilinmeyen); M_max: kök ----
function kapi(s, M) {
  const g = 10, n = 400; let tq = 0;
  for (let i = 0; i < n; i++) { const x = (i + 0.5) * s.w / n; tq += (s.m / n) * g * x; }   // kapının kendi ağırlığı (düzgün dağılmış)
  tq += M * g * s.w;
  return tq / s.d;   // A'ya göre: H_B·d = tork → |H_B| = |H_A| (yatay denge)
}
S["yazili-tork-kapi-mentese-kuvvetleri"] = { parts: {
  0: (s) => kapi(s, 0),
  1: (s) => kapi(s, s.M),
  2: (s) => kok((x) => kapi(s, x) - s.F, -100, 1e4),
} };

module.exports = S;
