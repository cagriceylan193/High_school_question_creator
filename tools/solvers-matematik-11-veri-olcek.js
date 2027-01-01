// Matematik · questions/matematik-11-veri-olcek.js için bağımsız çözümler: eksenler koordinat dönüşümü olarak kurulur
// (değer ↔ kâğıt üstündeki yer), doğrular iki noktasından elde edilir, bilinmeyenler taranarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
// artan f için f(t) = hedef denkleminin ikiye bölme kökü
const kok = (f, hedef, a = -1e5, b = 1e5) => { const art = f(b) > f(a); for (let i = 0; i < 100; i++) { const o = (a + b) / 2; if ((f(o) < hedef) === art) a = o; else b = o; } return (a + b) / 2; };
const ort = (l) => l.reduce((t, x) => t + x, 0) / l.length;

S["mat-11-veri-olcek-kolay"] = (s) => {
  if (s.kurgu === 1) { const taban = s.g * s.l, boyA = s.g * s.i - taban, boyB = s.g * s.j - taban; return yuv((taban + boyB) / (taban + boyA), 2); }
  if (s.kurgu === 2) { const K = [s.p, s.q], L = [s.p * (1 + s.dx), s.q * (1 + s.dy)]; return yuv(dogru(K[0], K[1], L[0], L[1])(1) - dogru(K[0], K[1], L[0], L[1])(0), 2); }
  if (s.kurgu === 3) { const kod = (t) => (t - s.a) / s.b; for (let t = 0; t <= 200; t++) if (kod(t) === s.uP) return t; return NaN; }
  if (s.kurgu === 4) { const eski = (yil) => s.m * (yil - s.Y0) + s.n; return eski(s.Y0 + s.d); }
  if (s.kurgu === 5) { const sol = (kare) => s.L * kare, sag = (kare) => s.R * kare, cay = s.a, kek = s.a + s.g; return sol(cay) - sag(kek); }
};
S["mat-11-veri-olcek-orta"] = (s) => {
  if (s.kurgu === 1) { const A = s.y0 + s.d, B = s.y0 + s.k * s.d; return yuv(kok((c) => (B - c) / (A - c), s.k, 0, A - 1e-6), 4); }
  if (s.kurgu === 2) { const x2 = s.x1 + s.dx, derinlik = dogru(s.x1, s.m * (s.z - s.x1), x2, s.m * (s.z - x2)); return yuv(kok(derinlik, 0, 0, 100), 4); }
  if (s.kurgu === 3) { const deger = dogru(s.h1, s.v1, s.h1 + s.H, s.v1 + s.c * s.H); return yuv(deger(s.hP)); }
  if (s.kurgu === 4) { const y1 = (t) => s.m * t + s.n; for (let t = -50; t <= 50; t++) if (y1(t) === s.c) return t; return NaN; }
  if (s.kurgu === 5) { const F = (C) => 1.8 * C + 32, olcum = kok(F, s.F, -100, 200); return yuv(olcum - (s.m * s.x + s.n), 4); }
};
S["mat-11-veri-olcek-zor"] = (s) => {
  if (s.kurgu === 1) { const A = kok((a) => (a - s.s1) * (s.k - 1), s.D, s.s1, 1e4), B = A + s.D, yeni = s.s1 - s.g; return yuv((B - yeni) / (A - yeni), 2); }
  if (s.kurgu === 2) { const v = dogru(0, s.n, 4, 4 * s.m + s.n), x = s.a + 5 * s.uX; return yuv(s.c + s.d * v((x - s.a) / 5)); }
  if (s.kurgu === 3) { const A = dogru(0, s.L * s.p, 4, s.L * (s.p + 4 * s.q)), B = dogru(0, s.rho * s.L * s.r, 4, s.rho * s.L * (s.r + 4 * s.t)); for (let x = 0; x <= 100; x++) if (Math.abs(A(x) - B(x)) < 1e-9) return x; return NaN; }
  if (s.kurgu === 4) { const eski = (C) => s.nn - 9 * s.k * C, yeni0 = eski((0 - 32) / 1.8); return yuv(yeni0, 4); }
  if (s.kurgu === 5) { const x2 = s.x1 + s.dx, f = dogru(s.x1, s.m * s.x1 + s.n, x2, s.m * x2 + s.n); const aci = (mm) => (Math.atan2((f(s.h) - f(0)) / mm, 1) * 180) / Math.PI; for (let mm = 1; mm <= 500; mm++) if (Math.abs(aci(mm) - 45) < 1e-9) return mm; return NaN; }
};
S["yazili-mat-11-veri-olcek"] = { parts: (() => {
  const yol = (s) => { const Y = [s.Y0]; [s.g1, s.g2, s.g3].forEach((g) => Y.push(Y[Y.length - 1] + g)); const V = [s.V]; [s.g1 * s.r1, s.g2 * s.r2, s.g3 * s.r3].forEach((a) => V.push(V[V.length - 1] + a)); return { Y, V }; };
  const koli = (s) => dogru(s.x1, s.m * s.x1 + s.d, s.x1 + s.dx, s.m * (s.x1 + s.dx) + s.d);
  const kulup = (s) => { const boy = [s.u1, s.u2, s.u3, s.u4, s.u5].map((u) => u + 160), kulac = 160 + s.Wb; return { boy: ort(boy), kulac }; };
  const fidan = (s) => ({ A: dogru(0, s.a0, 1, s.a0 + s.sa * s.p), B: dogru(0, s.a0, 1, s.a0 + s.sb * s.q) });
  const balik = (s) => dogru(s.x0, s.v0, s.x1, s.v1);
  const F = [
    [(s) => { const { Y, V } = yol(s); return (V[2] - V[1]) / (Y[2] - Y[1]); }, (s) => { const { Y, V } = yol(s); return (V[1] - V[0]) / (Y[1] - Y[0]) - (V[2] - V[1]) / (Y[2] - Y[1]); }, (s) => { const { Y } = yol(s); return (Y[3] - Y[0]) * 1; }],
    [(s) => koli(s)(1) - koli(s)(0), (s) => koli(s)(0), (s) => (koli(s)(s.X) - koli(s)(0)) / 1000],
    [(s) => kulup(s).boy, (s) => kulup(s).kulac, (s) => { const k = kulup(s); return dogru(k.boy, k.kulac, k.boy + 10, k.kulac + 10 * s.m)(160 + s.X); }],
    [(s) => fidan(s).A(1) - fidan(s).A(0), (s) => fidan(s).B(1) - fidan(s).B(0), (s) => fidan(s).B(s.T) - fidan(s).A(s.T)],
    [(s) => balik(s)(1) - balik(s)(0), (s) => balik(s)(0), (s) => balik(s)(s.x0) - balik(s)(0)],
  ];
  return [0, 1, 2].map((i) => (s) => yuv(F[s.kurgu - 1][i](s), 4));
})() };
module.exports = S;
