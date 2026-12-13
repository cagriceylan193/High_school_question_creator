// questions/fizik-momentum-aile5.js için bağımsız çözümler (tools/iskelet.js, 2026-12-12): şablonun formüllerini kullanmaz; durumu benzetir.
// İtişme: A genlikli yarım-sinüs iç kuvvet darbesi, iki cisme zaman adımlarıyla uygulanır (momentum korunumu formülü kullanılmaz);
// ikinci evreler (sürtünme, rampa, düzgün hareket, yatay atış) zaman adımlarıyla izlenir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const G = 10;
const S = {};

// A cisminin hızı vA olacak biçimde darbe genliği ikili aramayla bulunur; B cisminin hız değişimi döner. mB sayı.
function pushB(mA, vA, mB) {
  const n = 2000, dt = 0.01 / n;
  const run = (A) => { let a = 0, b = 0; for (let i = 0; i < n; i++) { const F = A * Math.sin(Math.PI * (i + 0.5) / n); a += F / mA * dt; b += F / mB * dt; } return [a, b]; };
  let lo = 0, hi = 1e8;
  for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (run(mid)[0] < vA) lo = mid; else hi = mid; }
  return run((lo + hi) / 2)[1];
}
// sabit yavaşlamayla durana kadar alınan yol (adım adım; son adım kesirli)
function durma(v, a) {
  let x = 0; const dt = 1e-4;
  while (v > 0) { const d = Math.min(dt, v / a); x += v * d - 0.5 * a * d * d; v -= a * d; }
  return x;
}

// yapışma: iç sönümleyici (bağıl hızla orantılı eşit-zıt kuvvet) bağıl hız sönene dek adım adım uygulanır → [a, b] son hızlar
function stick(m1, v1, m2, v2) {
  let a = v1, b = v2; const mu = m1 * m2 / (m1 + m2);
  for (let i = 0; i < 6000; i++) { const F = 0.01 * mu * (b - a); a += F / m1; b -= F / m2; }
  return [a, b];
}
// monoton g(x) = hedef denklemini ikili aramayla çöz
function ters(g, hedef, lo, hi) {
  const art = g(hi) > g(lo);
  for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if ((g(mid) < hedef) === art) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}

// esnek çarpışma: doğrusal yaylı temas (sertlik toplam kütleyle ölçeklenir); temas bitince hızlar → [a, b]
function esnek(m1, v1, m2, v2) {
  let a = v1, b = v2, x = 0, temas = false; const k = 1e6 * (m1 + m2), dt = 5e-7;
  for (let i = 0; i < 2e5; i++) {
    const F = x > 0 ? k * x : 0;
    a -= F / m1 * dt; b += F / m2 * dt; x += (a - b) * dt;
    if (x > 0) temas = true;
    if (temas && x <= 0) break;
  }
  return [a, b];
}

S["fiz12-momentum-itisme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { // birlikte giden bilyeler: ikinci bilyenin son hızı (m1+m)V/m = v2 olacak m ikili aranır (azalan fonksiyon)
    let lo = 1e-3, hi = 1e5;
    for (let i = 0; i < 100; i++) { const mid = Math.sqrt(lo * hi); if ((s.m1 + mid) * s.V / mid > s.v2) lo = mid; else hi = mid; }
    return Math.sqrt(lo * hi);
  }
  // bilinmeyen kütle: B'nin hız kazancı verilen v2 olana dek kütle ikili aranır
  const [mA, vA, vB] = k === 4 ? [s.m2, s.v2, s.v1] : [s.m1, s.v1, s.v2];
  let lo = 1e-3, hi = 1e5;
  for (let i = 0; i < 100; i++) { const mid = Math.sqrt(lo * hi); if (pushB(mA, vA, mid) > vB) lo = mid; else hi = mid; }
  return Math.sqrt(lo * hi);
};

S["fiz12-momentum-itisme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return durma(pushB(s.m1, s.v1, s.m2), s.mu * G);
  if (k === 2) { // hafif araba 30° sürtünmesiz rampada; çıkılan yükseklik = yol·sin30°
    const vL = pushB(s.m2, s.v2, s.m1), th = Math.PI / 6;
    return durma(vL, G * Math.sin(th)) * Math.sin(th);
  }
  if (k === 3) { // iki ardışık atlayış; her atlayışta atlayanın hızı KAYIĞA göre u (darbe benzetimiyle)
    // 1: çocuk kütlesi mc, geri kalan (M + mc) kayığa göre dv kazancı: kayığın hız kazancı b, çocuğunki = b + u ⇒ çocuk hız kazancı − b = u
    const solve = (mj, mr) => { // mj atlayan, mr geri kalan: hız kazancı farkı u olacak biçimde genlik aranır; mr'nin kazancı döner
      let lo = 0, hi = 1e3;
      for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; const dj = mid, dr = pushB(mj, mid, mr); if (dj + dr < s.u) lo = mid; else hi = mid; }
      return pushB(mj, (lo + hi) / 2, mr);
    };
    const b1 = solve(s.mc, s.M + s.mc);   // kayık + öteki çocuk geri gider (hız b1)
    const b2 = solve(s.mc, s.M);          // 2. atlayışta kayığın ek geri hızı
    return b1 + b2;
  }
  const v2 = pushB(s.m1, s.v1, s.m2);
  if (k === 4) { let a = 0, b = 0; const dt = 1e-3; for (let i = 0, N = Math.round(s.t / dt); i < N; i++) { a -= s.v1 * dt; b += v2 * dt; } return b - a; }
  // k5: masa kenarından yatay atış; masa yüksekliği 'h' değişkeninden; yere inene dek adım adım
  let y = s.h, x = 0, vy = 0; const dt = 1e-5;
  while (y > 0) { x += v2 * dt; vy += G * dt; y -= vy * dt; }
  return x;
};

S["fiz12-momentum-yapisma-hareketli-orta"] = (s) => {
  const k = s.kurgu, zit = k === 1 || k === 3, w2 = zit ? -s.v2 : s.v2;
  if (k === 1 || k === 5) return ters((x) => stick(s.m1, x, s.m2, w2)[0], s.vf, 0, 100);
  if (k === 2) return ters((x) => stick(s.m1, s.v1, s.m2, x)[0], s.vf, 0, 100);
  if (k === 3) return ters((x) => stick(s.m1, s.v1, x, w2)[0], s.vf, 0.01, 1e5);
  return ters((x) => stick(x, s.v1, s.m2, s.v2)[0], s.vf, 0.01, 1e5);   // k4
};

S["fiz12-momentum-yapisma-hareketli-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return durma(stick(s.m1, s.v1, s.m2, s.v2)[0], s.mu * G);
  if (k === 2) { const th = Math.PI / 6; return durma(stick(s.m1, s.v1, s.m2, -s.v2)[0], G * Math.sin(th)) * Math.sin(th); }
  if (k === 3) {
    let v = stick(s.m1, s.v1, s.m2, s.v2)[0]; const dt = 1e-3;
    for (let i = 0, N = Math.round(s.t / dt); i < N; i++) v -= s.mu * G * dt;
    return stick(s.m1 + s.m2, v, s.m3, 0)[0];
  }
  if (k === 4) {
    const [a] = stick(s.m1, s.v1, s.m2, -s.v2);
    return 0.5 * s.m1 * s.v1 ** 2 + 0.5 * s.m2 * s.v2 ** 2 - 0.5 * (s.m1 + s.m2) * a ** 2;
  }
  let v = stick(s.m1, s.v1, s.m2, s.v2)[0], x = 0; const M = s.m1 + s.m2, dt = 1e-5;   // k5: yay-kütle, durana dek
  while (v > 0) { v -= (s.k * x / M) * dt; x += v * dt; }
  return x;
};

S["fiz12-momentum-esnek-bilye-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ters((x) => esnek(s.m1, s.v, x, 0)[1], s.u, 0.01, 1e5);
  if (k === 2) return ters((x) => esnek(s.m1, x, s.m2, 0)[1], s.u, 0, 100);
  if (k === 3) return ters((x) => -esnek(x, s.v, s.m2, 0)[0], s.w, 0.001, s.m2 * 0.999);
  if (k === 4) return ters((x) => esnek(s.m1, x, s.m2, 0)[0], s.w, 0, 100);
  return ters((x) => 0.5 * s.m * esnek(s.m, x, s.m, 0)[1] ** 2, s.E, 0, 100);   // k5: özdeş taşlar
};

S["fiz12-momentum-esnek-bilye-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 3) return esnek(s.m2, esnek(s.m1, s.v, s.m2, 0)[1], s.m3, 0)[1];
  const u = esnek(s.m1, s.v, s.m2, 0)[1];
  if (k === 1) return durma(u, s.mu * G);
  if (k === 2) { const th = Math.PI / 6; return durma(u, G * Math.sin(th)) * Math.sin(th); }
  if (k === 4) { let y = s.h, x = 0, vy = 0; const dt = 1e-5; while (y > 0) { x += u * dt; vy += G * dt; y -= vy * dt; } return x; }
  let v = u, x = 0; const dt = 1e-5;   // k5: yay, durana dek
  while (v > 0) { v -= (s.k * x / s.m2) * dt; x += v * dt; }
  return x;
};

module.exports = S;
