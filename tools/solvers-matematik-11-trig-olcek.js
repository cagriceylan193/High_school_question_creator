// Matematik · questions/matematik-11-trig-olcek.js için bağımsız çözümler: alanlar çokgenle, yaylar küçük parçalara
// bölünerek ölçülür; tepe, sıfır ve tanımsız noktalar tek tek sayılır; bilinmeyenler deneme ve ikiye bölme ile bulunur.
"use strict";
const S = {};
const rad = (d) => (d * Math.PI) / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ilk = (a, kosul) => { for (let x = a; x < 2000000; x++) if (kosul(x)) return x; return NaN; };
// artan d fonksiyonunda d ≥ 0 olan ilk noktayı ikiye bölerek bulur
const esik = (d, a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (d(m) >= 0) b = m; else a = m; } return b; };
// r yarıçaplı, t radyanlık yayın uzunluğu (kirişlerin toplamı) ve diliminin alanı (üçgenlerin toplamı)
const yayU = (r, t) => { const n = 4000; return n * 2 * r * Math.sin(t / n / 2); };
const alan = (r, t) => { const n = 4000; return (n * r * r * Math.sin(t / n)) / 2; };
// f'nin [a, b] aralığında işaret değiştirdiği yer sayısı
const kok = (f, a, b, n = 100000) => { let s = 0, o = f(a); for (let i = 1; i <= n; i++) { const y = f(a + ((b - a) * i) / n); if (o < 0 !== y < 0) s++; o = y; } return s; };
const tepe = (f, a, b, n = 20000) => { let s = 0; for (let i = 1; i < n; i++) { const h = (b - a) / n, x = a + i * h; if (f(x) >= f(x - h) && f(x) > f(x + h)) s++; } return s; };

S["mat-11-trig-olcek-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv((s.A * alan(s.k * 3, 1.2 / s.m)) / alan(3, 1.2), 4);
  if (s.kurgu === 2) { const uz = yayU(1, rad(s.T)); return yuv(esik((d) => yayU(s.k, rad(d)) - uz, 0, 360), 4); }
  if (s.kurgu === 3) { const per = s.d * s.u; return yuv(per / s.w, 4); }
  if (s.kurgu === 4) return yuv(yayU((s.R * 100) / s.n, s.t), 4);
  let mx = -1e9, mn = 1e9; for (let i = 0; i <= 3600; i++) { const y = s.a * Math.sin(rad(i / 10)) + s.c; mx = Math.max(mx, y); mn = Math.min(mn, y); } return yuv(s.H / (mx - mn), 4);
};
S["mat-11-trig-olcek-orta"] = (s) => {
  if (s.kurgu === 1) { const PI = 3; const derece = 360 / s.b, radyan = (2 * PI) / s.b; return yuv(Math.abs(derece / s.u - radyan * s.s), 4); }
  if (s.kurgu === 2) return ilk(1, (k) => { let t = 0; for (let a = 1; a <= k * s.W; a++) if (a % 360 === 90) t++; return t >= s.N; });
  if (s.kurgu === 3) { const a = alan(s.r, rad(s.T)); return yuv(esik((d) => alan(s.R, rad(d)) - a, 0, 360), 3); }
  if (s.kurgu === 4) return ilk(1, (n) => (yayU(s.r, s.t) * n) / 100 >= s.S - 1e-3);
  let mx = -1e9, mn = 1e9; for (let i = 0; i <= 3600; i++) { const y = s.a * Math.sin(rad(i / 10)) + s.c; mx = Math.max(mx, y); mn = Math.min(mn, y); }
  const k = (s.M - s.m) / (mx - mn), d = s.M - k * mx; return yuv(k + d);
};
S["mat-11-trig-olcek-zor"] = (s) => {
  const yok = (k) => kok((x) => Math.cos(rad(k * x)), 0, s.W);
  if (s.kurgu === 1) return yok(s.k) - yok(1);
  if (s.kurgu === 2) { const halka = (k, t) => alan(k * s.R, t) - alan(k * s.r, t), hedef = s.m * halka(1, rad(s.T)); const t = esik((x) => halka(s.k, x) - hedef, 0, 7); return yuv((yayU(s.k * s.R, t) * 3) / Math.PI, 2); }
  if (s.kurgu === 3) { const per = s.d * s.u; return tepe((x) => Math.sin((2 * Math.PI * x * s.w) / per), 0, s.E); }
  if (s.kurgu === 4) { const say = (r) => { const C = 2 * 3 * r; return tepe((x) => -Math.cos((2 * Math.PI * x) / C), 0, 100 * s.L, 200000); }; return say(s.r) - say(s.k * s.r); }
  const yol = (s.t / 60) * 2 * Math.PI; return yuv(esik((x) => s.k * (x / 720) * 2 * Math.PI - yol, 0, 100000), 3);
};
S["yazili-mat-11-trig-olcek"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv(yayU(s.r, s.t), 4);
    if (s.kurgu === 2) return ilk(1, (p) => Math.abs(Math.sin(rad(s.b * (17 + p))) - Math.sin(rad(s.b * 17))) < 1e-9 && Math.abs(Math.cos(rad(s.b * (17 + p))) - Math.cos(rad(s.b * 17))) < 1e-9);
    if (s.kurgu === 3) return ilk(1, (p) => Math.abs(Math.cos(rad(s.k * (17 + p))) - Math.cos(rad(s.k * 17))) < 1e-9 && Math.abs(Math.sin(rad(s.k * (17 + p))) - Math.sin(rad(s.k * 17))) < 1e-9);
    if (s.kurgu === 4) return s.s / s.r;
    let mx = 0; for (let t = 0; t <= s.T; t++) mx = Math.max(mx, s.c - s.a * Math.cos(rad((360 * t) / s.T))); return yuv((mx * 100) / s.n, 4);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(yayU(s.k * s.r, s.t), 4);
    if (s.kurgu === 2) return yuv(360 / s.b / s.u, 4);
    if (s.kurgu === 3) return kok((x) => Math.cos(rad(s.k * x)), 0, 360, 360000);
    if (s.kurgu === 4) return yuv((s.s * s.n) / 100);
    return yuv(s.c - s.a * Math.cos(rad((360 * (s.T / 3)) / s.T)), 4);
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(alan(s.r, s.t), 9) / yuv(alan(s.k * s.r, 1), 9);
    if (s.kurgu === 2) return ilk(1, (d) => Math.abs(s.b * d * s.L - 360) < 1e-9);
    if (s.kurgu === 3) { let n = 0, o = 1; for (let i = 1; i < 200000; i++) { const y = Math.cos(rad((s.k * i) / 100)); if (o < 0 !== y < 0 || y === 0) { n++; if (n === s.N) return yuv(esik((x) => (s.N % 2 ? -1 : 1) * Math.cos(rad(s.k * x)), (i - 1) / 100, (i + 1) / 100), 1); } o = y; } return NaN; }
    if (s.kurgu === 4) return yuv(alan((s.r * s.n) / 100, s.s / s.r), 1);
    return yuv(yayU((s.a * 100) / s.n, (2 * Math.PI * (s.T / 6)) / s.T) * (3 / Math.PI), 4);
  },
} };
module.exports = S;
