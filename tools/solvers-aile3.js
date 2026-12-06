// questions/fizik-aile3.js için bağımsız çözümler (tools/iskelet.js, 2026-12-06): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz11-hareket-ivmeli-hiz"] = (s) => {
  // bağımsız: ivmeyi küçük zaman adımlarıyla toplayarak hız (k2: ivme hareketin tersine)
  const dt = 1e-3, n = Math.round(s.t / dt), a = s.kurgu === 2 ? -s.a : s.a;
  let v = s.kurgu === 3 ? 0 : s.v0;
  for (let i = 0; i < n; i++) v += a * dt;
  return v;
};

S["fiz11-hareket-ivmeli-ters"] = (s) => {
  // bağımsız: ters sorular ikili aramayla / adım adım benzetimle çözülür
  const bis = (g, hedef, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (g(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
  const k = s.kurgu;
  const yolHiz = (v0, a, v) => { // v'ye ulaşana dek kat edilen yol (ivme işareti a'nın işaretiyle)
    let x = 0, u = v0; const dt = 1e-4; const art = a > 0;
    while (art ? u < v : u > v) { x += (u + a * dt / 2) * dt; u += a * dt; }
    return x;
  };
  if (k === 1) return bis((a) => -yolHiz(s.v0, a, s.v), -s.x, 1e-3, 50);
  if (k === 2) return bis((a) => -yolHiz(s.v0, -a, s.v), -s.x, 1e-3, 50);
  if (k === 3) return bis((a) => -yolHiz(0, a, s.v), -s.x, 1e-3, 50);
  if (k === 4) { // süre: yol x'e (v0'dan v'ye sabit ivmeyle) varınca geçen zaman
    const a = bis((a) => -yolHiz(s.v0, a, s.v), -s.x, 1e-3, 50);
    return (s.v - s.v0) / a;
  }
  // k5: v0'ı bul: v0 ile başlayıp x yol sonra v'ye ulaşıyor mu — v0'a göre ikili arama (yol azalan fonksiyon)
  const son = (v0) => { let u = v0, y = 0; const dt = 1e-3; while (y < s.x) { y += (u + s.a * dt / 2) * dt; u += s.a * dt; } return u; };
  return bis(son, s.v, 0, s.v);
};

module.exports = S;
