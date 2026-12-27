// Matematik · questions/matematik-10-kati-mutlak-alti.js için bağımsız çözümler: hacimler ince dilimlerle,
// yüzeyde yol açınımın koordinatlarıyla, mutlak değer soruları tarama ve saymayla bulunur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
// y ∈ [0, h] boyunca kesit alanı dilimlerinin toplamı (Simpson)
const hacim = (A, h, n = 200) => { let t = 0; const d = h / n; for (let i = 0; i < n; i++) t += (A(i * d) + 4 * A((i + 0.5) * d) + A((i + 1) * d)) * d / 6; return t; };
const ara = (kosul, a, b, adim) => { for (let v = a; v <= b + 1e-9; v += adim) if (kosul(v)) return yuv(v); return NaN; };

S["mat-10-kati-zor-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(hacim((y) => (s.a + ((s.b - s.a) * y) / s.h) ** 2, s.h));
  if (k === 2) return yuv(hacim(() => 3 * ((s.d + s.w) ** 2 - s.d ** 2), s.h));
  if (k === 3) {
    const koni = hacim((y) => 3 * (s.r * (1 - y / s.H)) ** 2, s.H) * s.n;
    return yuv(s.h0 + koni / (3 * s.R * s.R));
  }
  if (k === 4) {
    // açınım: tepe orijinde; A açı 0'da uzaklık l, B açısı (çember üzerinde yarım tur) 2π·r/l·1/2
    const aci = (Math.PI * s.r) / s.l, B = [s.p * Math.cos(aci), s.p * Math.sin(aci)];
    return yuv(Math.hypot(B[0] - s.l, B[1]));
  }
  // koni: su hacmi V, yükseklik oranı p/q; kesit yarıçapı yükseklikle orantılı
  const birim = hacim((y) => y * y, 1);
  const olcek = s.V / (birim * (s.p / s.q) ** 3);
  return yuv(olcek * birim - s.V);
};

S["mat-10-mutlak-kolay-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let c = 1; for (let x = -200; x <= 200; x++) if (Math.abs(x - s.a) === s.b) c *= x; return c; }
  if (k === 2) return [s.u1, s.u2, s.u3, s.u4, s.u5, s.u6].filter((x) => Math.abs(x - s.m) <= s.t).length;
  if (k === 3) { for (let m = -50; m <= 50; m++) for (let r = 1; r <= 50; r++) { let ok = true; for (let x = -60; x <= 60; x++) if ((Math.abs(x - m) <= r) !== (x >= s.Lo && x <= s.Hi)) { ok = false; break; } if (ok) return m * r; } return NaN; }
  if (k === 4) {
    // beş grafiğin tanımı şekildeki sırayla: soru verilen fonksiyonu nokta nokta karşılaştır
    const tur = [[s.a, -s.b, 1], [-s.a, -s.b, 1], [s.a, s.b, 1], [-s.a, s.b, 1], [s.a, -s.b, -1]];
    for (let n = 0; n < 5; n++) { const [h, c, y] = tur[(n - (s.pos - 1) + 5) % 5]; let ok = true; for (let x = -6; x <= 6; x += 0.5) if (Math.abs(y * Math.abs(x - h) + c - (Math.abs(x - s.a) - s.b)) > 1e-9) ok = false; if (ok) return n + 1; }
    return NaN;
  }
  return ara((x) => Math.abs(Math.abs(x + s.a) - Math.abs(x - s.b)) < 1e-9, -100, 100, 0.5);
};

S["mat-10-mutlak-zor-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    let say = 0;
    const f = (x) => Math.abs(x + s.a) - Math.abs(x - s.b);
    for (let t = -40; t <= 40; t++) { let kok = 0; for (let x = -40; x <= 40; x += 0.5) if (Math.abs(f(x) - t) < 1e-9) kok++; if (kok === 1) say++; }
    return say;
  }
  if (k === 2) { let t = 0; for (let x = -200; x <= 300; x++) if (Math.abs(x - s.a) + Math.abs(x - s.b) <= s.c) t += x; return t; }
  if (k === 3) { let n = 0; for (let x = -60; x <= 60; x++) for (let y = -60; y <= 60; y++) if (Math.abs(x) + 2 * Math.abs(y) <= 2 * s.k) n++; return n; }
  if (k === 4) { let t = 0; for (let x = -100; x <= 100; x += 0.5) if (Math.abs(x * x - s.a * Math.abs(x) - s.b) < 1e-9) t += x * x; return yuv(t); }
  let en = Infinity;
  for (let i = 0; i <= (s.c - s.a) * 10; i++) { const x = s.a + i / 10; en = Math.min(en, s.m * Math.abs(x - s.a) + s.n * Math.abs(x - s.b) + s.r * Math.abs(x - s.c)); }
  return yuv(en);
};
module.exports = S;
