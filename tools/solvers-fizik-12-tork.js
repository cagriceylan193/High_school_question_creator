// Bağımsız çözümler: questions/fizik-12-tork.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
void g;

// ---- t12b-disli: çark yarıçapı = diş sayısı × modül; çevresel (zincir/diş) kuvveti ortak, tork = kuvvet × yarıçap ----
const MOD = 0.0015; // modül (m/diş), yalnız yarıçap için; sonuçta sadeleşir
const giris = (s) => (s.kurgu === 4 ? s.T : s.F * s.lc / 100);
const cikis = (s) => { const r1 = s.N1 * MOD, r2 = s.N2 * MOD, Tz = giris(s) / r1; return Tz * r2; }; // diş kuvveti × sürülen yarıçap
S["fiz12-tork-t12b-disli-cikis-kolay"] = (s) => cikis(s);

S["fiz12-tork-t12b-disli-orta"] = (s) => { // ters: hangi N2 aynı tork oranını verir (tam sayı arama)
  const t1 = giris(s), t2 = cikis(s); // yalnız hedef tork; N2'yi taramayla bul
  let en = 0, ef = 1e9;
  for (let n = 1; n <= 400; n++) { const r = Math.abs(t1 * (n * MOD) / (s.N1 * MOD) - t2); if (r < ef) { ef = r; en = n; } }
  return en;
};
S["fiz12-tork-t12b-disli-kuvvet-zor"] = (s) => cikis(s) * s.eta / 100 / (s.Rcm / 100);
S["fiz12-tork-t12b-disli-aktarim-acik"] = {
  parts: { 0: (s) => cikis(s), 1: (s) => { const v1 = s.rpm * s.N1 * MOD; return v1 / (s.N2 * MOD); }, 2: (s) => cikis(s) * s.eta / 100 / (s.Rcm / 100) },
};

module.exports = S;
