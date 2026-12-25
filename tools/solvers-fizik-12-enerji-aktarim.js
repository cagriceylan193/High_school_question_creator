// Bağımsız çözümler: questions/fizik-12-enerji-aktarim.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (fn, a, b) => { // fn(a) ile fn(b) zıt işaretli; ikiye bölme
  const f0 = fn(a); if (f0 === 0) return a;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((fn(m) > 0) === (f0 > 0)) a = m; else b = m; }
  return (a + b) / 2;
};
void g;

// ---- e12d-sutun: sütunların kare sayılarından enerji bilançosu yeniden kurulur; bilinmeyen, bilançoyu kapatan kök olarak aranır ----
const HE = 1e9;
const kapa = (toplam, parcalar) => kok((x) => toplam - parcalar.reduce((t, p) => t + p, 0) - x, -HE, HE); // eksik sütun
S["fiz12-enerji-sutun-kolay"] = (s) => {
  const e = (n) => n * s.s;
  switch (s.kurgu) {
    case 1: return kapa(e(s.a) + e(s.b), [e(s.c), e(s.d)]);
    case 2: return kapa(e(s.a), [e(s.b)]);
    case 3: return kapa(e(s.e) + e(s.a), [e(s.b)]);
    case 4: return kapa(e(s.a), [e(s.b), e(s.c)]);
    default: return kapa(e(s.a), [e(s.q), e(s.r)]);
  }
};
S["fiz12-enerji-sutun-ters-orta"] = (s) => {
  const e = (n) => n * s.s;
  switch (s.kurgu) {
    case 1: return kok((h) => s.m * g * h - 1000 * (e(s.b) - e(s.c)), 0, 1e4);
    case 2: return 100 * kok((x) => { let W = 0; const n = 400; for (let i = 0; i < n; i++) W += s.K * (i + 0.5) / n * x * x / n; return W - e(s.a); }, 0, 10); // kuvvet–yol toplamı
    case 3: return kok((m) => 0.5 * m * s.v ** 2 - 1000 * e(s.b), 0, 1e6);
    case 4: return kok((k) => 0.5 * k * s.x ** 2 - 1000 * kapa(e(s.a), [e(s.b), e(s.c)]), 0, 1e9);
    default: return kok((F) => F * s.l - (e(s.p) + e(s.q) + e(s.r)), 0, 1e7);
  }
};
const hizE = (E, m) => kok((v) => 0.5 * m * v * v - E, 0, 1e6); // kinetik enerjiden sürat
S["fiz12-enerji-sutun-olcek-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const e = 0.5 * 1 * s.u ** 2 / s.a; return hizE(kapa((s.a + s.b) * e, [s.c * e, s.d * e]), 1); } // kütle 1 alınır, sonuç kütleden bağımsız
    case 2: { const e = g * s.h / 100 / s.b; return 100 * kok((H) => g * H - kapa(s.a * e, [s.b * e]), 0, 1e4); }
    case 3: { const e = s.m * g * s.h / s.a; return kok((f) => (s.a + s.e) * e - f * s.l - s.b * e, 0, 1e6); }
    case 4: { const e = kok((q) => (s.a - s.c) * q - s.m * g * s.H, 0, 1e7); return kok((k) => s.a * e - s.b * e - s.c * e - 0.5 * k * s.x ** 2, 0, 1e7); }
    default: { const e = s.F * s.l / s.a; return hizE(kapa(s.F * s.l, [s.p * e, s.r * e]), s.m); }
  }
};
S["fiz12-enerji-sutun-acik"] = { parts: {
  0: (s) => S["fiz12-enerji-sutun-kolay"](s.kurgu === 5 ? { kurgu: 5, s: s.s, a: s.a, q: s.q, r: s.p } : s),
  1: (s) => [0, () => hizE(1000 * kapa((s.a + s.b) * s.s, [s.c * s.s, s.d * s.s]), s.m), () => hizE(kapa(s.a * s.s, [s.b * s.s]), s.m / 1000), () => kok((f) => (s.e + s.a - s.b) * s.s * 1000 - f * s.l, 0, 1e6), () => kok((m) => m * g * s.H - 1000 * (s.a - s.c) * s.s, 0, 1e5), () => kok((F) => F * s.l - s.a * s.s, 0, 1e6)][s.kurgu](),
  2: (s) => [0, () => kok((f) => f * s.l - 1000 * s.d * s.s, 0, 1e7), () => { const v = hizE(kapa(s.a * s.s, [s.b * s.s]), s.m / 1000), n = 20000, h = v / g / n; let y = 0, u = v; for (let i = 0; i < n; i++) { y += (u - g * h / 2) * h; u -= g * h; } return 100 * y; }, () => { const f = (s.e + s.a - s.b) * s.s * 1000 / s.l; return kok((x) => 1000 * s.b * s.s - f * x, 0, 1e6); }, () => kok((k) => 0.5 * k * s.x ** 2 - 1000 * kapa(s.a * s.s, [s.b * s.s, s.c * s.s]), 0, 1e8), () => hizE(kapa(s.a * s.s, [s.p * s.s, s.r * s.s]), s.m)][s.kurgu](),
} };

// ---- e12d-akis: bir zaman dilimindeki kütle paketinin mekanik enerji değişimi hesaplanır, süreye bölünür; tersleri kök bulmayla ----
const mekE = (m, h, v) => { const n = 100; let W = 0; for (let i = 0; i < n; i++) W += m * g * h / n; return W + 0.5 * m * v * v; }; // J
S["fiz12-enerji-akis-kolay"] = (s) => {
  const T = 60;
  switch (s.kurgu) {
    case 1: return mekE(s.q * T, s.h, s.v) / T / 1000;
    case 2: return mekE(s.n * s.m, s.H, 0) / 60 / 1000;
    case 3: return mekE(s.M, 0, s.v) / 60 / 1000;
    case 4: { const kova = s.u * T / (s.d / 100); return mekE(kova * s.m, s.h, 0) / T / 1000; }
    default: { const M = 1000 * s.q * T; return (mekE(M, s.H, 0) - mekE(M, 0, s.v)) / T / 1000; }
  }
};
S["fiz12-enerji-akis-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((v) => mekE(s.q, s.h, v) - 1000 * s.P, 0, 1e4);
    case 2: return kok((n) => mekE(n * s.m, s.H, 0) - 1000 * s.P * 3600, 0, 1e7);
    case 3: return kok((M) => mekE(M, 0, s.v) - 1000 * s.P * 60, 0, 1e8);
    case 4: return 100 * kok((d) => mekE(s.u / d * s.m, s.h, 0) - 1000 * s.P, 1e-4, 1e3);
    default: return kok((H) => mekE(1000 * s.q, H, 0) - mekE(1000 * s.q, 0, s.v) - 1000 * s.P, 0, 1e5);
  }
};
S["fiz12-enerji-akis-verim-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((L) => mekE(L, s.h, s.v) / (s.e / 100) - 1000 * s.Pm * 60, 0, 1e7); // dakikadaki su için çekilen enerji
    case 2: return (mekE(s.n * s.m, s.H, 0) - mekE(s.k * s.m, s.H, 0)) / 60 / 1000 / (s.e / 100);
    case 3: { const T = 10, hacim = s.w * (s.s / 100) * (s.u * T); return mekE(s.r * hacim, 0, s.v) / T / 1000 / (s.e / 100); }
    case 4: return kok((m) => mekE(s.u * 60 / (s.d / 100) * m, s.h, 0) - 1000 * s.Pm * 60 * s.e / 100, 0, 1e5);
    default: return kok((q) => (mekE(1000 * q, s.H, 0) - mekE(1000 * q, 0, s.v)) * s.e / 100 - 1e6 * s.Pe, 0, 1e6);
  }
};
S["fiz12-enerji-akis-acik"] = { parts: {
  0: (s) => [0, () => mekE(1, s.h, s.v), () => mekE(s.n * s.m, s.H, 0) / 1000, () => s.r * s.w * (s.s / 100) * (s.u * 1), () => s.u * 60 / (s.d / 100) * s.m / 60, () => mekE(1, s.H, 0) - mekE(1, 0, s.v)][s.kurgu](),
  1: (s) => [0, () => mekE(s.q * 60, s.h, s.v) / 60 / 1000, () => mekE(s.n * s.m, s.H, 0) / 60 / 1000, () => mekE(s.r * s.w * (s.s / 100) * s.u, 0, s.v) / 1000, () => mekE(s.u / (s.d / 100) * s.m, s.h, 0) / 1000, () => (mekE(1000 * s.q, s.H, 0) - mekE(1000 * s.q, 0, s.v)) / 1e6][s.kurgu](),
  2: (s) => [0, () => kok((Pm) => Pm * 1000 * s.e / 100 - mekE(s.q, s.h, s.v), 0, 1e6), () => mekE(s.n * s.m * 60 * s.t, s.H, 0) / (s.e / 100) / 3.6e6, () => kok((e) => s.Pm * 1000 * e / 100 - mekE(s.r * s.w * (s.s / 100) * s.u, 0, s.v), 0, 1e4), () => kok((t) => s.u * t * 60 / (s.d / 100) * s.m - 1000 * s.T, 0, 1e6), () => { const M = 1000 * s.q * 3600 * s.t; return (mekE(M, s.H, 0) - mekE(M, 0, s.v)) * s.e / 100 / 3.6e9; }][s.kurgu](),
} };

// ---- e12d-tasima: hareket küçük zaman adımlarıyla izlenir, sürtünmenin işi kuvvet × yere göre yer değiştirme olarak toplanır ----
const izle = (F, m, dur) => { // sabit net kuvvet F, durgun başlangıç; dur(x, v) sağlanana kadar; {x, v, t, W}
  const a = F / m, dt = 1e-4; let x = 0, v = 0, t = 0;
  while (!dur(x, v, t)) { x += v * dt + a * dt * dt / 2; v += a * dt; t += dt; if (t > 1e3) return { x: NaN, v: NaN, t: NaN, W: NaN }; }
  return { x, v, t, W: F * x };
};
const yuv = (x, k) => Math.round(x * 10 ** k) / 10 ** k;
S["fiz12-enerji-tasima-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: { const mu = 0.4, x = kok((X) => 2 * mu * g * X - s.u ** 2, 0, 100); return mu * s.m * g * x; } // katsayıdan bağımsız: örnek değerle
    case 2: { const a = kok((A) => 2 * A * s.x - s.v ** 2, 0, 1e3); return s.m * a * s.x / 1000; }
    case 3: return s.m * g * (s.h / s.l) * s.l;
    case 4: { const a = s.F / (s.M + s.m); return (s.F - s.M * a) * s.x; }
    default: return s.f * (s.s + s.d) - s.f * s.d;
  }
};
S["fiz12-enerji-tasima-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return 100 * kok((x) => s.mu * s.m * g * x - 0.5 * s.m * s.u ** 2, 0, 1e3);
    case 2: { const a = kok((A) => 2 * A * s.x - s.v ** 2, 0, 1e3); return kok((mu) => mu * s.m * g - s.m * a, 0, 100); }
    case 3: return kok((h) => s.f * s.l - s.m * g * h, 0, 1e4);
    case 4: { const a = kok((A) => s.m * A * s.x - s.W, 0, 1e4); return s.M * a + s.m * a; }
    default: { const r = izle(s.f, s.M, (x) => x >= s.s); return yuv(r.v, 2); }
  }
};
// iki cismin sürtünmeli hareketi: konumlar adım adım, ısı = f × göreli kayma (kapalı formül kullanılmaz)
const surukle = ({ m1, a1, v1 = 0, m2, a2, v2 = 0, f, bitir }) => { // 1: hızlı cisim (kamyon/bant/takoz), 2: sürüklenen; f: sürtünme
  const dt = 2e-5; let x1 = 0, x2 = 0, u1 = v1, u2 = v2, t = 0, Q = 0;
  while (!bitir(u1, u2, t)) { const d1 = u1 * dt + a1 * dt * dt / 2, d2 = u2 * dt + a2 * dt * dt / 2; x1 += d1; x2 += d2; Q += f * (d1 - d2); u1 += a1 * dt; u2 += a2 * dt; t += dt; if (t > 200) return {}; }
  return { x1, x2, u1, u2, t, Q };
};
const yak = (x) => Math.round(x * 50) / 50; // sayısal izleme sonucunu en yakın 0,02'ye oturtur
S["fiz12-enerji-tasima-isi-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const f = 0.4 * s.m * g, r = surukle({ a1: 0, v1: s.u, a2: f / s.m, f, bitir: (a, b) => b >= a }); return yuv(s.n * f * r.x1 / 60, 1); } // motorun işi = f × bandın yolu
    case 2: { const f = s.mu * s.m * g, r = surukle({ a1: s.a, a2: f / s.m, f, bitir: (a, b, t) => t >= s.t - 1e-9 }); return Math.round(r.Q); }
    case 3: { const net = s.f - s.m * g * s.h / s.l, r = surukle({ a1: 0, v1: s.u, a2: net / s.m, f: s.f, bitir: (a, b) => b >= a }); return yuv(r.Q, 1); }
    case 4: { const f = s.mu * s.m * g, r = surukle({ a1: (s.F - f) / s.M, a2: f / s.m, f, bitir: (a, b, t) => t >= 1 - 1e-9 }); return yuv(100 * r.Q / (s.F * r.x1), 1); }
    default: { const f = s.mu * s.m * g, r = surukle({ v1: s.v, a1: -f / s.m, a2: f / s.M, f, bitir: (a, b) => b >= a }); return Math.round(100 * (r.x1 - r.x2)); }
  }
};
S["fiz12-enerji-tasima-acik"] = { parts: {
  0: (s) => [0, () => 0.5 * s.m * s.u ** 2, () => 0.5 * s.m * s.v ** 2 / 1000, () => s.m * g * (s.h / s.l) * s.l, () => s.F / (s.M + s.m), () => s.f * s.s][s.kurgu](),
  1: (s) => [0, () => { const a = s.mu * g, t = s.u / a; return 100 * (s.u * t - 0.5 * a * t * t); }, () => kok((f) => f * s.x - 0.5 * s.m * s.v ** 2, 0, 1e6), () => s.m * g * s.h / s.l, () => { const a = s.F / (s.M + s.m); return (s.F - s.M * a) * s.x; }, () => s.f * s.s + s.f * s.d][s.kurgu](),
  2: (s) => [0, () => { const a = s.mu * g, t = s.u / a; return s.mu * s.m * g * (s.u * t); }, () => kok((x) => s.v ** 2 - 2 * s.mu * g * x, 0, 1e5), () => Math.tan(Math.asin(s.h / s.l)), () => 100 * (s.m * s.F / (s.M + s.m) * s.x) / (s.F * s.x), () => s.f * (s.s + s.d) - s.f * s.s][s.kurgu](),
} };

// ---- e12d-hava: enerji bilançosu; orta kalıplarda bilinmeyen, bilançoyu sağlayan değer sayısal aranarak bulunur ----
S["fiz12-enerji-hava-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: return mekE(s.m / 1000, 0, s.v) - mekE(s.m / 1000, 0, s.w);
    case 2: return mekE(s.m / 1000, s.H, 0) - mekE(s.m / 1000, 0, s.v);
    case 3: return mekE(s.m / 1000, 1.5, s.v) - mekE(s.m / 1000, 1.5, s.w);
    case 4: { const t = s.h / s.v; return s.m * g * s.v * t / 1000; }   // direnç = ağırlık; güç × süre
    default: return (mekE(1000 * s.m, 0, 1000 * s.v) - mekE(1000 * s.m, 0, 1000 * s.w)) / 1e9;
  }
};
S["fiz12-enerji-hava-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((u) => mekE(s.m / 1000, 0, s.v) - mekE(s.m / 1000, 0, u) - s.E, 0, s.v);
    case 2: return kok((h) => mekE(s.m / 1000, h, 0) - mekE(s.m / 1000, 0, s.v) - s.E, 0, 1e5);
    case 3: { const a = s.F / (s.m / 1000); let v = s.v, x = 0; const dt = 1e-5; while (x < s.d) { x += v * dt; v -= a * dt; } return Math.round(v * 100) / 100; } // sabit yavaşlama, adım adım
    case 4: return kok((u) => s.m * g * u * 60 - 1e6 * s.Q, 0, 1e4);
    default: return kok((u) => (mekE(1000 * s.m, 0, 1000 * s.v) - mekE(1000 * s.m, 0, 1000 * u)) / 1e9 - s.E, 0, s.v);
  }
};
S["fiz12-enerji-hava-asama-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const M = s.m / 1000, cik = mekE(M, 0, s.v) - mekE(M, s.h, 0); return kok((u) => mekE(M, s.h, 0) - cik * s.p / 100 - mekE(M, 0, u), 0, s.v); }
    case 2: { const Q = mekE(s.m / 1000, s.H, 0) - mekE(s.m / 1000, 0, s.v); return kok((x) => x / 100 * s.m * 334 - Q * s.p / 100, 0, 100); }
    case 3: { const M = s.m / 1000, hava = (mekE(M, 0, s.v) - mekE(M, 0, s.w)) / s.d, hedef = mekE(M, 0, s.w) / (s.s / 100); return hedef / hava; }
    case 4: return (mekE(s.m, s.h, 0) - mekE(s.m, 0, s.v) + s.m * g * s.v * s.t) / 1000;
    default: { const Q = mekE(1000 * s.m, 0, 1000 * s.v) - mekE(1000 * s.m, 0, 1000 * s.w); return Q * s.p / 100 / (s.q * 1e6); }
  }
};
S["fiz12-enerji-hava-acik"] = { parts: {
  0: (s) => [0, () => mekE(s.m / 1000, 0, s.v) - mekE(s.m / 1000, s.h, 0), () => kok((u) => u * u / 2 - g * s.H, 0, 1e4), () => mekE(s.m / 1000, 0, s.v) - mekE(s.m / 1000, 0, s.w), () => (mekE(s.m, s.h, 0) - mekE(s.m, 0, s.v)) / 1000, () => (mekE(1000 * s.m, 0, 1000 * s.v) - mekE(1000 * s.m, 0, 1000 * s.w)) / 1e9][s.kurgu](),
  1: (s) => [0, () => mekE(s.m / 1000, s.h, 0) - mekE(s.m / 1000, 0, s.w), () => mekE(s.m / 1000, s.H, 0) - mekE(s.m / 1000, 0, s.v), () => (mekE(s.m / 1000, 0, s.v) - mekE(s.m / 1000, 0, s.w)) / s.d, () => mekE(s.m, s.v * 1, 0) / 1000, () => (mekE(1000 * s.m, 0, 1000 * s.v) - mekE(1000 * s.m, 0, 1000 * s.w)) * s.p / 100 / 1e6][s.kurgu](),
  2: (s) => [0, () => kok((F) => mekE(s.m / 1000, 0, s.v) - F * s.h - mekE(s.m / 1000, s.h, 0), 0, 1e4), () => 100 * (mekE(1, s.H, 0) - mekE(1, 0, s.v)) / mekE(1, s.H, 0), () => kok((F) => F * s.s / 100 - mekE(s.m / 1000, 0, s.w), 0, 1e6), () => (mekE(s.m, s.s, s.v) - mekE(s.m, 0, s.u)) / 1000, () => (mekE(1000 * s.m, 0, 1000 * s.v) - mekE(1000 * s.m, 0, 1000 * s.w)) * s.p / 100 / (s.q * 1e6)][s.kurgu](),
} };

// ---- e12d-sekme: çarpmadan hemen önceki ve sonraki sürat düşme/yükselme hareketinden, kayıp kinetik enerji farkından ----
const dusSurat = (h, v0 = 0) => Math.sqrt(v0 * v0 + 2 * g * h);   // h m düşünce sürat
S["fiz12-enerji-sekme-kolay"] = (s) => {
  switch (s.kurgu) {
    case 1: { const a = dusSurat(s.h1 / 100), b = dusSurat(s.h2 / 100); return 100 * (a * a - b * b) / (a * a); }
    case 2: { const once = dusSurat((s.b + s.s) / 100), sonra = dusSurat(s.b / 100); return mekE(s.m / 1000, 0, once) - mekE(s.m / 1000, 0, sonra); }
    case 3: { const once = dusSurat(s.h, s.v), sonra = dusSurat(s.h); return mekE(s.m / 1000, 0, once) - mekE(s.m / 1000, 0, sonra); }
    case 4: { const E = mekE(s.m, s.H, 0); return kok((W) => E * s.r / 100 + W - E, 0, E); }
    default: return 1000 * (mekE(s.m / 1000, 0, s.v / 100) - mekE(s.m / 1000, 0, s.w / 100));
  }
};
S["fiz12-enerji-sekme-ters-orta"] = (s) => {
  switch (s.kurgu) {
    case 1: return kok((h) => { const v = dusSurat(h / 100), u = v * Math.sqrt(1 - s.p / 100); return u * u / (2 * g) * 100 - s.h2; }, 1, 1e4);
    case 2: return kok((x) => { const a = dusSurat((s.b + x) / 100), b = dusSurat(s.b / 100); return s.n * (mekE(s.m / 1000, 0, a) - mekE(s.m / 1000, 0, b)) - s.E; }, 0, 1e4);
    case 3: return kok((v) => { const a = dusSurat(s.h, v), b = a * Math.sqrt(1 - s.p / 100); return b * b / (2 * g) - s.h; }, 0, 100);
    case 4: return kok((H2) => mekE(s.m, H2, 0) * (100 - s.r) / 100 - s.W, 0, 100);
    default: return kok((u) => 1 - (u * u) / (s.v * s.v) - s.p / 100, 0, s.v);
  }
};
S["fiz12-enerji-sekme-ardisik-zor"] = (s) => {
  switch (s.kurgu) {
    case 1: { const c = dusSurat(s.h2 / 100) / dusSurat(s.h1 / 100); let v = dusSurat(s.h1 / 100); for (let i = 0; i < 3; i++) v *= c; return v * v / (2 * g) * 100; } // c: sürat oranı
    case 2: { const a = dusSurat((s.b + s.s) / 100), b = dusSurat(s.b / 100); return 100 * (1 - (b * b) / (a * a)); }
    case 3: { const a = dusSurat(s.h, s.v), b = a * Math.sqrt(1 - s.p / 100); return kok((H2) => dusSurat(H2) - b, 0, 100); }
    case 4: { const kas = mekE(s.m, s.H, 0) - mekE(s.m, s.H, 0) * s.r / 100; return kok((K) => K * 1000 * s.e / 100 - s.n * kas, 0, 1e6); }
    default: { let E = mekE(s.m / 1000, 0, s.v / 100), t = 0; for (let i = 0; i < 3; i++) { t += s.L / Math.sqrt(2 * E / (s.m / 1000)); E *= 1 - s.p / 100; } return t; }
  }
};
S["fiz12-enerji-sekme-acik"] = { parts: {
  0: (s) => [0, () => { const a = dusSurat(s.h1 / 100), b = dusSurat(s.h2 / 100); return 100 * (1 - (b * b) / (a * a)); }, () => mekE(s.m / 1000, (s.b + s.s) / 100, 0) - mekE(s.m / 1000, s.b / 100, 0), () => mekE(s.m / 1000, 0, dusSurat(s.h, s.v)), () => mekE(s.m, s.H, 0), () => 1000 * (mekE(s.m / 1000, 0, s.v / 100) - mekE(s.m / 1000, 0, s.w / 100))][s.kurgu](),
  1: (s) => [0, () => dusSurat(s.h2 / 100), () => dusSurat((s.b + s.s) / 100), () => dusSurat(s.h2), () => mekE(s.m, s.H, 0) - mekE(s.m, s.H, 0) * s.r / 100, () => 100 * (1 - mekE(1, 0, s.w) / mekE(1, 0, s.v))][s.kurgu](),
  2: (s) => [0, () => { const c = dusSurat(s.h2 / 100) / dusSurat(s.h1 / 100), v = dusSurat(s.h1 / 100) * c * c; return 100 * v * v / (2 * g); }, () => { const a = dusSurat((s.b + s.s) / 100), b = dusSurat(s.b / 100); return 100 * (1 - (b * b) / (a * a)); }, () => 100 * (1 - mekE(s.m / 1000, s.h2, 0) / mekE(s.m / 1000, 0, dusSurat(s.h, s.v))), () => (mekE(s.m, s.H, 0) - mekE(s.m, s.H, 0) * s.r / 100) * s.n / 60, () => s.v * (s.w / s.v) ** 2][s.kurgu](),
} };

module.exports = S;
