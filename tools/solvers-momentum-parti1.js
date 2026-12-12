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

S["fiz12-momentum-itisme-orta"] = (s) => {
  const k = s.kurgu;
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
  if (k === 3) { // iki ardışık atlayış; her atlayışta çocuğun yere göre hızı v olur
    const w1 = pushB(s.mc, s.v, s.M + s.mc);             // kayık (+ öteki çocuk) geri gider
    const dv = pushB(s.mc, s.v + w1, s.M);                // ikinci çocuk: ona göre hız kazancı v + w1
    return w1 + dv;
  }
  const v2 = pushB(s.m1, s.v1, s.m2);
  if (k === 4) { let a = 0, b = 0; const dt = 1e-3; for (let i = 0, N = Math.round(s.t / dt); i < N; i++) { a -= s.v1 * dt; b += v2 * dt; } return b - a; }
  // k5: masa kenarından yatay atış; masa yüksekliği 'h' değişkeninden; yere inene dek adım adım
  let y = s.h, x = 0, vy = 0; const dt = 1e-5;
  while (y > 0) { x += v2 * dt; vy += G * dt; y -= vy * dt; }
  return x;
};

module.exports = S;
