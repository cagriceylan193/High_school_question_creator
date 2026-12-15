// Bağımsız çözücüler — k1011 elektrik alan (11. sınıf). Kalıp formüllerini kopyalamaz: yükler düzlemde
// koordinatlarla yerleştirilir, her yükün alan vektörü Coulomb yasasıyla (SI birimleriyle) bulunup bileşenler
// toplanır; bilinmeyen uzaklık ya da yükler kök bularak (ikiye bölme) aranır.
"use strict";
const S = {};
const K = 9e9, nC = 1e-9, cm = 1e-2;
// yukler: [{x, y (cm), q (nC)}] → P (cm) noktasındaki alan [Ex, Ey] (N/C)
const alan = (yukler, px, py) => {
  let ex = 0, ey = 0;
  for (const y of yukler) {
    const dx = (px - y.x) * cm, dy = (py - y.y) * cm, r = Math.hypot(dx, dy), e = K * y.q * nC / (r * r);
    ex += e * dx / r; ey += e * dy / r;
  }
  return [ex, ey];
};
const buyuk = (v) => Math.hypot(v[0], v[1]) / 1000; // kN/C
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 100; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
// tek yükün r cm'deki alanı (kN/C)
const tek = (q, r) => buyuk(alan([{ x: 0, y: 0, q }], r, 0));
// dik yerleşim: P orijinde, A (−a, 0), B (0, b)
const dik = (qa, qb, a, b) => alan([{ x: -a, y: 0, q: qa }, { x: 0, y: b, q: qb }], 0, 0);
// eşkenar: A (0,0), B (a,0), C tepe
const esk = (qa, qb, a) => alan([{ x: 0, y: 0, q: qa }, { x: a, y: 0, q: qb }], a / 2, a * Math.sqrt(3) / 2);
// q'yu bilinmeyen yükten r cm'de E (kN/C) veren yük
const yukBul = (E, r) => kok((q) => tek(q, r) - E, 0, 1e6);

S["fiz11-elektrikalan-dik-yerlesim-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return buyuk(dik(s.qa, s.qb, s.a, s.b));
  if (k === 2) return buyuk(dik(s.qa, s.qb, s.a, s.b));
  if (k === 3) return s.q0 * nC * buyuk(dik(s.qa, s.qb, s.a, s.b)) * 1000 * 1e6; // μN
  if (k === 4) { const e = dik(s.qa, s.qb, s.a, s.b); return Math.atan2(Math.abs(e[1]), Math.abs(e[0])) * 180 / Math.PI; }
  if (k === 5) return kok((q) => buyuk(dik(s.qa, q, s.a, s.b)) - s.Et, 0, 1e4);
};
S["fiz11-elektrikalan-sonda-olcum-kolay"] = (s) => {
  const k = s.kurgu, q = yukBul(s.E1, s.r);
  if (k === 1) return tek(q, 2 * s.r);
  if (k === 2) return tek(q, 3 * s.r);
  if (k === 3) return tek(yukBul(s.E1, 2 * s.r), s.r);
  if (k === 4) return tek(s.n * q, s.m * s.r);
  if (k === 5) return tek(q, 3 * s.r);
};
S["fiz11-elektrikalan-sonda-olcum-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yukBul(s.Eg, s.r);
  if (k === 2) { const q = yukBul(s.E1, s.r1); return kok((r) => s.E1 / s.m - tek(q, r), s.r1, 1e3); }
  if (k === 3) return yukBul(s.E2, s.r2);
  if (k === 4) return -yukBul(s.Eg, s.r);
  if (k === 5) return yukBul(s.F / s.q0, s.r); // F μN / q0 nC = kN/C
};
// yük doğrunun x=0 noktasında; sondalar x1, x2 (cm). İki okumadan yükün 1. sondaya uzaklığı
const ayniTaraf = (E1, E2, d) => kok((x) => { const q = yukBul(E1, x); return tek(q, x + d) - E2; }, 1e-3, 1e3);
S["fiz11-elektrikalan-sonda-yuk-konumu-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ayniTaraf(s.E1, s.E2, s.d);
  if (k === 2) { const x = ayniTaraf(s.E1, s.E2, s.d); return yukBul(s.E1, x); }
  if (k === 3) return kok((x) => { const q = yukBul(s.E1, x); return s.E2 - tek(q, s.d - x); }, 1e-3, s.d - 1e-3);
  if (k === 4) { const x = ayniTaraf(s.E1, s.E2, s.d), q = yukBul(s.E1, x); return tek(q, x + s.d / 2); }
  if (k === 5) return kok((r) => { const q = yukBul(s.E1, r); return tek(q, r - s.x) - s.E2; }, s.x + 1e-3, 1e4);
};
S["fiz11-elektrikalan-eskenar-bileske-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) return buyuk(esk(s.qa, s.qb, s.a));
  if (k === 3) return s.q0 * buyuk(esk(s.qa, s.qb, s.a)); // nC · kN/C = μN
  if (k === 4) return buyuk(alan([{ x: 0, y: 0, q: s.q }, { x: s.a, y: 0, q: s.q }], s.a / 2, s.a * Math.sqrt(3) / 6));
  if (k === 5) return kok((q) => buyuk(esk(s.qa, q, s.a)) - s.Em, 0, 1e4);
};
// Kabuk: küresel simetri; r yarıçaplı kürenin içinde kalan toplam yük alanı belirler (Gauss)
const kabukAlan = (q, Q, R1, R2, r) => { const ic = r < R1 ? q : r < R2 ? 0 : q + Q; return r >= R1 && r < R2 ? 0 : Math.abs(tek(ic, r)); };
S["fiz11-elektrikalan-kabuk-faraday-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kabukAlan(s.q, 0, s.R1, s.R2, s.r);
  if (k === 2) return kabukAlan(s.q, s.Q, s.R1, s.R2, s.r);
  if (k === 3) { const ic = -s.q; return s.Q - ic; }
  if (k === 4) return kabukAlan(s.q, s.Q, s.R1, s.R2, s.r);
  if (k === 5) return kok((Q) => kabukAlan(s.q, Q, s.R1, s.R2, s.r) - s.Em, 0, 1e4);
};
// ivme: a = qE/m; q nC, E N/C, m mg
const ivme = (q0, e, m) => q0 * nC * Math.hypot(e[0], e[1]) / (m * 1e-6);
S["fiz11-elektrikalan-bileske-ivme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ivme(s.q0, dik(s.qa, s.qb, s.a, s.b), s.m);
  if (k === 2) return ivme(s.q0, esk(s.qa, s.qb, s.a), s.m);
  if (k === 3) return ivme(s.q0, alan([{ x: 0, y: 0, q: s.qa }, { x: s.a + s.b, y: 0, q: s.qb }], s.a, 0), s.m);
  if (k === 4) return ivme(s.q0, alan([{ x: 0, y: 0, q: s.qa }, { x: s.a, y: 0, q: -s.qb }], s.a + s.b, 0), s.m);
  if (k === 5) return s.q0 * nC * Math.hypot(...dik(s.qa, s.qb, s.a, s.b)) / s.am / 1e-6;
};
S["fiz11-elektrikalan-dogru-uc-yuk-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return buyuk(alan([{ x: 0, y: 0, q: s.qa }, { x: s.d1, y: 0, q: -s.qb }], s.d1 + s.d2, 0));
  if (k === 2) return buyuk(alan([{ x: 0, y: 0, q: s.q1 }, { x: s.d, y: 0, q: -s.q2 }, { x: 2 * s.d, y: 0, q: s.q3 }], 1.5 * s.d, 0));
  if (k === 3) { const yk = [{ x: 0, y: 0, q: s.qa }, { x: s.d, y: 0, q: s.qb }], P = s.d + s.c; return kok((q) => alan(yk.concat([{ x: P + s.e, y: 0, q }]), P, 0)[0], -1e4, 1e4); }
  if (k === 4) { const yk = [{ x: 0, y: 0, q: s.qa }, { x: s.d, y: 0, q: s.qb }]; return kok((x) => alan(yk, x, 0)[0], 1e-3, s.d - 1e-3); }
  if (k === 5) { const yk = [{ x: 0, y: 0, q: s.qL }, { x: s.d, y: 0, q: -s.qs }]; return kok((x) => alan(yk, s.d + x, 0)[0], 1e-3, 1e3); }
};
S["yazili-elektrikalan-k1011-sonda-tablosu"] = { parts: {
  1: (s) => yukBul(s.E1, s.r0),
  2: (s) => { const q = yukBul(s.E1, s.r0); return kok((r) => s.E1 / s.m - tek(q, r), s.r0, 1e4); },
} };
S["yazili-elektrikalan-k1011-faraday-kabuk"] = { parts: {
  0: (s) => -s.q,
  1: (s) => s.Q - (-s.q),
  2: (s) => Math.abs(tek(s.q + s.Q, s.r)),
} };
// İple asılı top: yatay elektrik kuvveti (N) ve ağırlık (m mg, g = 10) dengesi; açı vektörlerden
const ipAci = (Fx, m) => Math.atan2(Fx, m * 1e-6 * 10) * 180 / Math.PI;
const kuvvetX = (yukler, q0, px) => q0 * nC * alan(yukler, px, 0)[0];
S["fiz11-elektrikalan-ip-sapma-zor"] = (s) => {
  const k = s.kurgu, rad = (d) => d * Math.PI / 180;
  if (k === 1) return ipAci(kuvvetX([{ x: 0, y: 0, q: s.Q }], s.q0, s.d), s.m);
  if (k === 2) { const F = kuvvetX([{ x: 0, y: 0, q: s.Q }], s.q0, s.d); return kok((m) => ipAci(F, m) - s.th, 1e6, 1e-3); }
  if (k === 3) { const F = kuvvetX([{ x: 0, y: 0, q: s.Q }], s.q0, s.d); return Math.hypot(F, s.m * 1e-5) * 1e6; }
  if (k === 4) return kok((Q) => ipAci(kuvvetX([{ x: 0, y: 0, q: Q }], s.q0, s.d), s.m) - s.th, 0, 1e5);
  if (k === 5) return ipAci(kuvvetX([{ x: 0, y: 0, q: s.Q }, { x: s.d + s.d2, y: 0, q: s.Q2 }], s.q0, s.d), s.m);
};
module.exports = S;
