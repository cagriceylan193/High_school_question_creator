// questions/fizik-bilim-k1011.js için bağımsız çözümler: kalıpların formüllerini kullanmaz;
// sayıları baştan sayar (basamak sayısıyla mertebe), açıları yay–merkez açı orantısından,
// eğik düzlemi konum fonksiyonundan, deprem uzaklığını ikiye bölme ile bulur.
"use strict";
const S = {};

// ---- 9 bilim, mertebe: sayının tam kısmının basamak sayısı − 1 = 10'un kuvveti ----
const mertebe = (x) => String(Math.floor(x + 1e-6)).length - 1;
S["fiz9-bilim-mertebe-tahmini-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const dakika = s.Y * 365 * 24 * 60; return mertebe(s.f * dakika); }
    case 2: { const saniyeYil = 365 * 86400, kmYil = 3e5 * saniyeYil; return mertebe(s.D * kmYil); }
    case 3: { const mm3 = s.V * 1e3, tane = Math.pow(s.k, 3); return mertebe(mm3 / tane); }
    case 4: { const cm = s.t * 4e4 * 1e3 * 100; return mertebe(cm / s.L); }
    case 5: {
      const boy = [50, 25, 10, 8][s.i - 1], en = [25, 12, 5, 4][s.i - 1], der = [2, 1.5, 1.5, 1.2][s.i - 1];
      const mm3 = (boy * 1e3) * (en * 1e3) * (der * 1e3);
      return mertebe(mm3 / s.v);
    }
  }
  return NaN;
};

// ---- Eratosthenes: yay uzunluğu merkez açıyla orantılı; merkez açı = iki şehirdeki ışın açılarının farkı ----
const cevre = (s) => { const aciK = s.b + s.a, aciG = s.b; return s.d * 360 / (aciK - aciG); };
S["yazili-bilim-k1011-eratosthenes"] = { parts: {
  0: (s) => cevre(s),
  1: (s) => cevre(s) / (2 * 3),
  3: (s) => s.b + 360 * (s.d * (1 + s.q)) / cevre(s), // güney şehrinden toplam yay → toplam açı
} };

// ---- Galileo: durgun hâlden düzgün hızlanma, x(t) = ½·ivme·t² (t aralık birimi), x(1) = x1 ----
const konum = (s, n) => { const ivme = 2 * s.x1; return 0.5 * ivme * n * n; };
S["yazili-bilim-k1011-galileo-egik-duzlem"] = { parts: {
  0: (s) => konum(s, s.k) - konum(s, s.k - 1),
  1: (s) => konum(s, s.k),
  2: (s) => { let n = 0, su = 0; while (su + s.m0 <= s.Mw + 1e-9) { su += s.m0; n++; } return konum(s, n); },
} };

// ---- Deprem: varış farkı uzaklıkla artar; d ikiye bölmeyle (Δt(d) = d/vS − d/vP) ----
const hiz = (s) => ({ P: [6, 8, 6, 7.5][s.i - 1], S: [4, 4, 3.6, 5][s.i - 1] });
const fark = (s, d) => { const h = hiz(s); return d / h.S - d / h.P; };
const uzaklik = (s) => { let lo = 0, hi = 1e5; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (fark(s, m) < s.dt) lo = m; else hi = m; } return (lo + hi) / 2; };
S["yazili-bilim-k1011-deprem-istasyonu"] = { parts: {
  0: (s) => uzaklik(s),
  1: (s) => uzaklik(s) / hiz(s).P,
  2: (s) => fark(s, uzaklik(s) + s.e),
} };

module.exports = S;
