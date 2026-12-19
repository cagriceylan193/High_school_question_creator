// Matematik · problemler ailesi (questions/matematik-problemler.js) için bağımsız çözümler.
// Şablonun kapalı formüllerini kullanmaz: bilinmeyeni (kesirli olabilecekse 1/1000 adımla) tek tek dener
// ya da durumu adım adım (saat saat, yıl yıl) benzetir.
"use strict";
const eq = (x, y) => Math.abs(x - y) < 1e-9;
// f(y) === hedef olan ilk y (tam sayı ya da 1/q adımlı)
function dene(f, hedef, ust = 2000, q = 1) {
  for (let i = 1; i <= ust * q; i++) { const y = i / q; if (eq(f(y), hedef)) return y; }
  return NaN;
}
// Rasyonel kökü (paydası 1…60) olan doğrusal denklem f(y) = hedef: önce tam sayıları, sonra kesirleri dener
function kesirDene(f, hedef, ust = 200) {
  for (let q = 1; q <= 60; q++) for (let p = 1; p <= ust * q; p++) if (eq(f(p / q), hedef)) return p / q;
  return NaN;
}

const S = {};
S["mat-tyt-problem-tek-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((y) => s.a * y + s.b, s.c);
  if (k === 2) return dene((y) => y + s.k * y, s.S);
  if (k === 3) { const y = dene((z) => z + (z + 2) + (z + 4), s.S); return y + 4; }
  if (k === 4) return dene((bos) => bos, s.K - 2 * (s.K - s.H));
  // tavuk–koyun: koyun sayısını dene
  return dene((koyun) => 4 * koyun + 2 * (s.H - koyun), s.F);
};
S["mat-tyt-problem-orta"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((y) => s.k * y + s.n - s.m * (y + s.n), 0);
  if (k === 2) {
    // gün gün değil, işin kesrini biriktir: t günde yapılan iş = t/a + t/b = 1
    return kesirDene((t) => t / s.a + t / s.b, 1);
  }
  if (k === 3) return kesirDene((t) => s.v1 * t + s.v2 * t, s.D);
  if (k === 4) { let f = 100; f = f + (f * s.p) / 100; f = f - (f * s.q) / 100; return f; }
  return dene((kucuk) => (s.k * (kucuk - s.n) === kucuk + s.d - s.n ? 1 : 0), 1);
};
S["mat-tyt-problem-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const cocuk = dene((y) => y + s.k * y, s.S), anne = s.k * cocuk;
    // yıl yıl ilerlet
    for (let t = 0; t < 200; t++) if (anne + t === cocuk + 2 * t) return t;
    return NaN;
  }
  if (k === 2) return kesirDene((t) => s.v2 * t - s.v1 * (t + s.h), 0);
  if (k === 3) return kesirDene((t) => t / s.a - t / s.b, 1);
  if (k === 4) { const etiket = s.C + (s.C * s.p) / 100; return etiket - (etiket * s.q) / 100 - s.C; }
  // kız–erkek: t'yi dene (kızlar a·t, erkekler b·t)
  const yeni = s.K / s.d;
  return (s.a + s.b) * dene((t) => (s.a * t + yeni) * s.d - s.c * s.b * t, 0);
};
S["mat-tyt-yuzde-oranti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((y) => (y * s.p) / 100, s.N, 5000);
  if (k === 2) { let f = s.F; for (let i = 0; i < s.p; i++) f -= s.F / 100; return Math.round(f * 1e6) / 1e6; }
  if (k === 3) { let t = 0; for (let i = 0; i < s.b; i++) t += s.F / s.a; return t; }
  if (k === 4) return dene((gun) => gun * s.m, s.n * s.g, 500);
  // ölçek: cm → m → km adım adım
  return (s.c * s.o) / 100 / 1000;
};
// Cebirsel ifade: verilen x için durumu adım adım kurar (x'in fonksiyonu döner)
S["mat-tyt-cebirsel-ifade"] = {
  ifade: (s) => (x) => {
    const k = s.kurgu || 1;
    if (k === 1) { let v = 0; for (let i = 0; i < s.a; i++) v += x; return v - s.b; }
    if (k === 2) { const uzun = s.a * x + s.b; return x + uzun + x + uzun; }
    if (k === 3) { let cocuk = x, baba = s.a * x; for (let i = 0; i < s.n; i++) { cocuk++; baba++; } return cocuk + baba; }
    if (k === 4) { let para = x; for (let i = 0; i < s.k; i++) para -= s.p; return para + s.m; }
    let t = 0; for (let i = 0; i < s.n; i++) t += x + 2 * i; return t;
  },
};
// Karışım: madde ve karışım miktarlarını ayrı ayrı izler; son soruda eklenecek suyu 1 g adımla dener
S["mat-tyt-karisim-yuzde"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const seker = (s.m * s.p) / 100; return (seker / (s.m + s.w)) * 100; }
  if (k === 2) { const alkol = (s.m1 * s.p1) / 100 + (s.m2 * s.p2) / 100; return (alkol / (s.m1 + s.m2)) * 100; }
  if (k === 3) { const tuz = (s.m * s.p) / 100; return (tuz / (s.m - s.e)) * 100; }
  if (k === 4) { const tuz = (s.m * s.p) / 100 + s.t; return (tuz / (s.m + s.t)) * 100; }
  const limon = (s.m * s.p) / 100;
  for (let su = 1; su <= 100000; su++) if (eq((limon / (s.m + su)) * 100, s.q)) return su;
  return NaN;
};
// Hareket: zamanı küçük adımlarla ilerletip konumları izler (kapalı formül yok)
function benzet(adim, bitti, ust = 1e6) { let t = 0; for (let i = 0; i < ust; i++) { if (bitti(t)) return Math.round(t * 1e6) / 1e6; t += adim; } return NaN; }
S["mat-tyt-hareket-problemleri"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return benzet(1, (t) => s.v * t >= s.K + s.L);
  if (k === 2) { const d = 120; return (2 * d) / (d / s.v1 + d / s.v2); }
  if (k === 3) return benzet(1 / 60, (t) => (s.u + s.a) * t >= s.D - 1e-9) + benzet(1 / 60, (t) => (s.u - s.a) * t >= s.D - 1e-9);
  if (k === 4) return benzet(1, (t) => s.v1 * t + s.v2 * t >= s.C);
  const yol = s.t1 * s.v1 + s.t2 * s.v2; return yol / (s.t1 + s.t2);
};
// Oran–orantı: ortak çarpanı (k) ya da bilinmeyeni deneyerek bulur
S["mat-tyt-oran-oranti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let n = 1; n < s.S; n++) if ((s.S - n) * s.a === n * s.b) return n; return NaN; }
  if (k === 2) { for (let c = 1; c < 1e5; c++) if ((s.p + s.q + s.r) * c === s.S) return s.r * c; return NaN; }
  if (k === 3) return kesirDene((t) => s.v2 * t, s.v1 * s.t1);
  if (k === 4) return kesirDene((x) => x * s.b, s.y * s.a);
  for (let c = 1; c < 1000; c++) if (s.b * c - s.a * c === s.F) return (s.a + s.b) * c;
  return NaN;
};
module.exports = S;
