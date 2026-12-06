// questions/fizik-momentum-yeni.js için bağımsız çözümler: şablonun F·t = m·Δv kapalı formülünü kullanmaz;
// hareket denklemini (v += F/m·dt) zaman adımlarıyla integre eder, ters sorularda bisection kullanır.
"use strict";
const DT = 1e-4;
// sabit F ile t süre itme: hız artışı
const integ = (m, F, t, v0 = 0) => { let v = v0; for (let i = 0, n = Math.round(t / DT); i < n; i++) v += (F / m) * DT; return v; };
const S = {};
S["fiz11-momentum-itme-momentum-temel"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return integ(s.m, s.F, s.t);
  if (k === 2) { // F bilinmiyor: hız integrali v2'yi verene dek ikili arama
    let lo = 0, hi = 1e6;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (integ(s.m, mid, s.t, s.v1) < s.v2) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  }
  if (k === 3) { // duvar kuvveti: yarım sinüs darbesi; genlik, hız −v olacak şekilde aranır; itme = ∫F dt
    const tau = 0.01, n = 2000, dt = tau / n;
    const run = (A) => { let v = s.v, I = 0; for (let i = 0; i < n; i++) { const F = A * Math.sin(Math.PI * (i + 0.5) / n); v -= (F / s.m) * dt; I += F * dt; } return { v, I }; };
    let lo = 0, hi = 1e6;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (run(mid).v > -s.v) lo = mid; else hi = mid; }
    return run((lo + hi) / 2).I;
  }
  if (k === 4) { // yavaşlama: v sıfıra inene dek adım adım
    let v = s.v, t = 0; const dt = 1e-3;
    while (v > 0) { v -= (s.F / s.m) * dt; t += dt; }
    return t;
  }
  return integ(s.m, s.F1, s.t1) + integ(s.m, s.F2, s.t2); // k5: iki evre arka arkaya (v0 = 0)
};
module.exports = S;
