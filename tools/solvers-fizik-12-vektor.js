// Bağımsız çözümler: questions/fizik-12-vektor.js (#222).
// Düğüm dengesi: kuvvetler birim vektörlerle yazılır ve 2×2 doğrusal sistem (Cramer) çözülür; açılar derece ile verilir,
// sin/cos soru metnindeki yuvarlak değerler (0,6 / 0,8) olarak alınır.
"use strict";
const S = {};
const r = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const SIN = { 37: 0.6, 53: 0.8 }, COS = { 37: 0.8, 53: 0.6 };
// Düğüme etki eden iki bilinmeyen büyüklükte kuvvet (birim vektörler u1, u2) ve bilinen kuvvetlerin toplamı (Fx, Fy):
// a·u1 + b·u2 + F = 0 → [a, b]
const coz = (u1, u2, Fx, Fy) => { const d = u1[0] * u2[1] - u1[1] * u2[0]; return [(-Fx * u2[1] + Fy * u2[0]) / d, (-u1[0] * Fy + u1[1] * Fx) / d]; };
// sağ yukarı (düşeyle th): (sin, cos); sol yatay: (−1, 0); sol yukarı (düşeyle a): (−sin, cos). y yukarı.
const sagU = (th) => [SIN[th], COS[th]], solYatay = [-1, 0], solU = (a) => [-SIN[a], COS[a]];
const g = 10;
S["fiz12-vektor-ip-yay-kolay"] = (s) => {
  const k = s.kurgu, W = s.m * g, [sag, sol] = coz(sagU(s.th), solYatay, 0, -W);
  if (k === 1) return r(sol / s.k * 100, 1);
  if (k === 2) return r(sag, 1);
  if (k === 3) return r(sag / s.k * 100, 1);
  return r(sol, 1);
};
const TAN = (th) => SIN[th] / COS[th];
const COS3 = { 37: 0.8, 53: 0.6, 60: 0.5 };
S["fiz12-vektor-ip-yay-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const [sag, sol] = coz(sagU(s.th), solYatay, 0, -1); return r(s.k * s.x / 100 / (sol * g), 2); } // birim ağırlıkta yay kuvveti
  if (k === 2) { const c = s.m * g / s.T; return Object.keys(COS3).map(Number).find((a) => Math.abs(COS3[a] - c) < 1e-6); }
  if (k === 3) { const [sag] = coz(sagU(s.th), solYatay, 0, -s.m * g); return Math.round(sag / (s.x / 100)); }
  if (k === 4) return Math.round(Math.atan2(s.F, s.m * g) * 180 / Math.PI);
  return r(Math.hypot(s.m * g, s.k * s.x / 100), 1);
};
S["fiz12-vektor-ip-yay-iki-adim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const [yay] = coz(sagU(s.th), solU(90 - s.th), 0, -s.m * g); return r(yay / s.k * 100, 1); }
  if (k === 2) { const [sag, sol] = coz(sagU(s.th), solYatay, 0, -1), W = s.Tm / sag; return r(sol * W / s.k * 100, 1); }
  if (k === 3) { const [N, F] = coz([-SIN[s.th], COS[s.th]], [1, 0], 0, -s.m * g); return r(F / s.k * 100, 1); }
  if (k === 4) { const [sag, sol] = coz(sagU(s.th), solYatay, 0, -1); return r(s.k * s.x / 100 / sol * sag, 1); }
  const [yay] = coz(sagU(s.th), solYatay, 0, -s.m * g), x = yay / s.k; return r(0.5 * s.k * x * x, 2);
};
S["fiz12-vektor-ip-yay-acik"] = { parts: { 0: (s) => { const [, sol] = coz(sagU(s.th), solYatay, 0, -s.m * g); return r(sol, 1); }, 1: (s) => { const [, sol] = coz(sagU(s.th), solYatay, 0, -s.m * g); return r(r(sol, 1) / s.k * 100, 1); } } };
// Römorkör: kuvvetler ileri (x) ve yan (y) bileşenlere ayrılıp toplanır; sabit hız ⇒ toplam sıfır.
const bilesen = (T, a) => [T * COS[a], T * SIN[a]];
S["fiz12-vektor-romorkor-kolay"] = (s) => {
  const k = s.kurgu, [x, y] = bilesen(s.T, s.th);
  if (k === 5) return r(y, 1);
  const ileri = x + x + (k === 4 ? s.T : 0), yan = y - y;
  if (Math.abs(yan) > 1e-9) return NaN;
  return r(ileri, 1);
};
// bilinmeyen T2 (alt halat, eksenle b açısı) ve direnç F: T1 (üst, a) bilinir. Kuvvetler: T1(cos a, sin a), T2(cos b, −sin b), F(−1, 0)
const ikiHalat = (T1, a, b) => coz([COS[b], -SIN[b]], [-1, 0], T1 * COS[a], T1 * SIN[a]);
S["fiz12-vektor-romorkor-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(s.F / (bilesen(1, s.th)[0] * 2), 1);
  if (k === 2) return [37, 53].find((a) => Math.abs(2 * s.T * COS[a] - s.F) < 1e-6);
  if (k === 3) return r(s.F / (1 + 2 * bilesen(1, s.th)[0]), 1);
  if (k === 4) return r(ikiHalat(s.T1, s.th, 90 - s.th)[0], 1);
  return r(s.mu * s.m * g / (2 * bilesen(1, s.th)[0]), 1);
};
S["fiz12-vektor-romorkor-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(ikiHalat(s.T1, s.th, 90 - s.th)[1], 1);
  if (k === 2) { const uygun = [37, 53].filter((a) => s.F / (2 * COS[a]) <= s.Tm + 1e-9); return 2 * Math.max(...uygun); }
  if (k === 3) return r(2 * bilesen(s.T, s.th)[0] * s.v, 1);
  if (k === 4) return r(bilesen(s.T, s.th)[0] * s.d / 1000, 2);
  return r((s.F - s.T0) / (2 * bilesen(1, s.th)[0]), 1);
};
S["fiz12-vektor-romorkor-acik"] = { parts: { 0: (s) => r(2 * bilesen(s.T, s.th)[0], 1), 1: (s) => r(bilesen(s.T, s.th)[1], 1) } };
// --- v12-halka-ip: halkanın yeri, |PA| + |PB| = L elipsi üzerinde potansiyel enerji (W ve yatay F için) en küçük
//     olacak biçimde taranarak bulunur; gerilme, halkadaki kuvvet dengesinden (T·(u_A + u_B) + kuvvetler = 0) çıkar. ---
const hiR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
// A (0,0), B (d, −D); W aşağı, F +x yönünde. Döndürür: { P, T, uA, uB }
const hiCoz = (d, L, D, W, F) => {
  const U = (x, y) => W * y - F * x; // potansiyel (y yukarı)
  const a = L / 2, c = Math.hypot(d, D) / 2, b = Math.sqrt(a * a - c * c), mx = d / 2, my = -D / 2, ang = Math.atan2(-D, d);
  const nok = (t) => { const ex = a * Math.cos(t), ey = b * Math.sin(t); return [mx + ex * Math.cos(ang) - ey * Math.sin(ang), my + ex * Math.sin(ang) + ey * Math.cos(ang)]; };
  let bt = 0, bu = Infinity; for (let i = 0; i < 2000; i++) { const t = i / 2000 * 2 * Math.PI, [x, y] = nok(t), u = U(x, y); if (u < bu) { bu = u; bt = t; } }
  let lo = bt - 4e-3, hi = bt + 4e-3; for (let i = 0; i < 70; i++) { const m1 = lo + (hi - lo) * 0.382, m2 = lo + (hi - lo) * 0.618; if (U(...nok(m1)) < U(...nok(m2))) hi = m2; else lo = m1; }
  const P = nok((lo + hi) / 2), la = Math.hypot(P[0], P[1]), lb = Math.hypot(d - P[0], -D - P[1]);
  const uA = [-P[0] / la, -P[1] / la], uB = [(d - P[0]) / lb, (-D - P[1]) / lb];
  const T = Math.hypot(F, W) / Math.hypot(uA[0] + uB[0], uA[1] + uB[1]);
  return { P, T, uA };
};
const hiAci = (u) => Math.atan2(Math.abs(u[0]), u[1]) * 180 / Math.PI;
S["fiz12-vektor-halka-ip-kolay"] = (s) => {
  const k = s.kurgu, d = s.d, L = s.L;
  if (k === 1) return hiR(hiCoz(d, L, 0, s.W, 0).T, 1);
  if (k === 2) return hiR(hiAci(hiCoz(d, L, s.k === 2 ? 0.5 : 0, 1, 0).uA), 0);
  if (k === 3) return hiR(-hiCoz(d, L, 0, 1, 0).P[1], 2);
  if (k === 4) return hiR(s.Tm / hiCoz(d, L, 0, 1, 0).T, 1);
  { const L2 = 2 * Math.hypot(s.h, d / 2); return hiR(hiCoz(d, L2, 0, s.W, 0).T, 1); }
};
S["fiz12-vektor-halka-ip-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let lo = 0.01 * s.L, hi = 0.999 * s.L; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (hiCoz(m, s.L, 0, s.W, 0).T < s.T) lo = m; else hi = m; } return hiR((lo + hi) / 2, 2); }
  if (k === 2) return hiR(hiCoz(s.d, s.L, s.D, 1, 0).P[0], 2);
  if (k === 3) { let lo = s.d * 1.0001, hi = s.d * 50; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (hiCoz(s.d, m, 0, s.W, 0).T > s.Tm) lo = m; else hi = m; } return hiR(hi, 2); }
  if (k === 4) { const d = 6, s1 = Math.sqrt(1 - s.c1 * s.c1), s2 = Math.sqrt(1 - s.c2 * s.c2); return hiR(hiCoz(d, d / s1, 0, 1, 0).T / hiCoz(d, d / s2, 0, 1, 0).T, 2); }
  return hiR(hiCoz(s.d, s.d / s.sn, 0, s.W, 0).T, 1);
};
S["fiz12-vektor-halka-ip-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hiR(-hiCoz(s.d, s.L, s.D, 1, 0).P[1], 2);
  if (k === 2) return hiR(hiCoz(s.d, s.L, 0, s.W, s.F).T, 1);
  if (k === 3) { // iki parça, etkin düşeyin (φ) iki yanında 37° (cos = 0,8); düşey denge φ'yi verir, yatay denge F'yi
    const h = Math.acos(0.8), dusey = (p) => s.T * (Math.cos(p + h) + Math.cos(p - h));
    let lo = 0, hi = Math.PI / 2; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dusey(m) > s.W) lo = m; else hi = m; }
    return hiR(s.T * (Math.sin(lo + h) + Math.sin(lo - h)), 1); }
  if (k === 4) { // gerilme Q: halka dengesi 2Q cos θ = W ⇒ θ; ip boyu bu açıyı verecek biçimde aranır
    let lo = s.d * 1.0001, hi = s.d * 50; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (hiCoz(s.d, m, 0, s.W, 0).T > s.Q) lo = m; else hi = m; } return hiR(-hiCoz(s.d, (lo + hi) / 2, 0, 1, 0).P[1], 2); }
  { const L2 = 2 * Math.hypot(s.h, s.d / 2); return hiR(s.T / hiCoz(s.d, L2, 0, 1, 0).T, 1); }
};
S["fiz12-vektor-halka-ip-acik"] = { parts: {
  0: (s) => hiR(hiAci(hiCoz(s.d, s.L, 0, 1, 0).uA), 0),
  1: (s) => hiR(hiCoz(s.d, s.L, 0, s.W, 0).T, 1),
  2: (s) => hiR(-hiCoz(s.d, s.L, 0, 1, 0).P[1], 2),
} };

// --- v12-balon: balondaki kuvvetler vektör olarak toplanır; bilinmeyen ip kuvvetleri 2×2 doğrusal sistemle (Cramer),
//     ip açısı ise kuvvet bileşkesinin yönünden bulunur; net kaldırma özkütlelerden ayrı ayrı hesaplanır. ---
const baR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const baNet = (V, m) => 1.2 * 10 * V - 0.18 * 10 * V - m * 10;
// ip balonu aşağı ve yana çeker; ip dışındaki kuvvetlerin bileşkesi (F, L) ⇒ ip kuvveti −(F, L)
const baIp = (F, L) => ({ T: Math.hypot(F, L), th: Math.atan2(F, L) * 180 / Math.PI });
const baTan = (a) => ({ 37: 0.75, 53: 4 / 3, 45: 1, 30: Math.tan(Math.PI / 6) })[a];
const baSC = (a) => (a === 37 ? [0.6, 0.8] : [0.8, 0.6]);
S["fiz12-vektor-balon-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return baR(baIp(s.F, s.L).T, 1);
  if (k === 2) return baR(baIp(s.F, s.L).th, 0);
  if (k === 3) return baR(baNet(s.V, s.m), 1);
  if (k === 4) return baR(s.L * baTan(s.th), 1);
  return baR(s.T * baSC(s.th)[0], 1);
};
S["fiz12-vektor-balon-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return baR(baIp(s.F, baNet(s.V, s.m)).T, 1);
  if (k === 2) return baR(Math.tan(baIp(s.F, baNet(s.V, s.m)).th * Math.PI / 180), 2);
  if (k === 3) { let lo = 0, hi = s.Tm; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (baIp(m, s.L).T < s.Tm) lo = m; else hi = m; } return baR(lo, 1); }
  if (k === 4) { // L = 1 birim: F1 = tan θ1, rüzgâr kuvveti v² ile büyür
    const F2 = baTan(s.t1) * Math.pow(s.v2 / s.v1, 2); return baR(Math.tan(baIp(F2, 1).th * Math.PI / 180), 2); }
  { const th = baIp(s.L * s.q, s.L).th; return baR(s.l * Math.cos(th * Math.PI / 180), 1); }
};
S["fiz12-vektor-balon-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const [, c] = baSC(s.th), L = s.T * c; let lo = 0, hi = 100; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (baNet(m, s.m) < L) lo = m; else hi = m; } return baR(lo, 2); }
  if (k === 2) return baR(Math.tan(baIp(s.F, baNet(s.V * (1 - s.p / 100), s.m)).th * Math.PI / 180), 2);
  if (k === 3) { const [sn, cs] = baSC(s.th); // T1 (rüzgâr yönünün tersindeki ip) ve T2: u1 = (−sn, −cs), u2 = (sn, −cs); T1u1 + T2u2 + (F, L) = 0
    const a11 = -sn, a12 = sn, a21 = -cs, a22 = -cs, b1 = -s.F, b2 = -s.L, d = a11 * a22 - a12 * a21; const T1 = (b1 * a22 - a12 * b2) / d, T2 = (a11 * b2 - b1 * a21) / d; return baR(Math.max(T1, T2), 1); }
  if (k === 4) { let lo = 0, hi = 200; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, F = s.F1 * Math.pow(m / s.v1, 2); if (baIp(F, s.L).T < s.Tm) lo = m; else hi = m; } return baR(lo, 1); }
  { let lo = 0.01, hi = 100; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2, L = baNet(m, s.m); if (L <= 0 || s.F / L > s.tg) lo = m; else hi = m; } return baR(hi, 2); } // tan θ = F/L ≤ metindeki tan θ_max
};
S["fiz12-vektor-balon-acik"] = { parts: {
  0: (s) => baR(baNet(s.V, s.m), 1),
  1: (s) => baR(baIp(s.F, baNet(s.V, s.m)).T, 1),
  2: (s) => baR(Math.tan(baIp(s.F, baNet(s.V, s.m)).th * Math.PI / 180), 2),
} };

// --- v12-ust-uste-boru: silindir merkezlerinin koordinatları kurulur; temas kuvvetleri merkezleri birleştiren birim
//     vektörler boyunca alınıp her silindirin dengesi 2×2 doğrusal sistemle (Cramer) çözülür. ---
const boR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const boCoz = (u1, u2, Fx, Fy) => { const d = u1[0] * u2[1] - u1[1] * u2[0]; return [(-Fx * u2[1] + Fy * u2[0]) / d, (-u1[0] * Fy + u1[1] * Fx) / d]; };
// hendek: alttaki (r1) sol duvarda, üstteki (r2) sağ duvarda; üstteki silindirde P (alttakinden itme) ve N (sağ duvardan, −x)
const boHendek = (r1, r2, D, Wu) => { const xl = r1, yl = r1, xu = D - r2, yu = yl + Math.sqrt(Math.pow(r1 + r2, 2) - Math.pow(xu - xl, 2)), L = r1 + r2;
  const uP = [(xu - xl) / L, (yu - yl) / L], uN = [-1, 0]; const [P, N] = boCoz(uP, uN, 0, -Wu); return { P, N }; };
// piramit: üstteki iki temas kuvvetiyle; alttaki merkezler ±(2r + g)/2
const boPir = (r, g, W) => { const h = Math.sqrt(4 * r * r - Math.pow((2 * r + g) / 2, 2)), dx = (2 * r + g) / 2; const u1 = [dx / (2 * r), h / (2 * r)], u2 = [-dx / (2 * r), h / (2 * r)]; const [P1] = boCoz(u1, u2, 0, -W); return { P: P1, f: P1 * u1[0] }; };
const boC = (j) => [0.6, 0.8][j - 1];
S["fiz12-vektor-ust-uste-boru-kolay"] = (s) => {
  const k = s.kurgu, D = 2 * s.r + 2 * s.r * boC(s.j);
  if (k === 1) return boR(boHendek(s.r, s.r, D, s.W).P, 1);
  if (k === 2 || k === 5) return boR(boHendek(s.r, s.r, D, s.W).N, 1);
  if (k === 3) return boR(s.W + s.W, 1);
  { const { P } = boHendek(s.r, s.r, D, 1); return boR(Math.asin(1 / P) * 180 / Math.PI, 0); }
};
S["fiz12-vektor-ust-uste-boru-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return boR(boHendek(s.r, s.r, s.D, s.W).P, 1);
  if (k === 2) { const D = 2 * s.r + 2 * s.r * boC(s.j); return boR(s.N / boHendek(s.r, s.r, D, 1).N, 1); }
  if (k === 3) { let lo = 2 * s.r * 1.0001, hi = 4 * s.r * 0.9999; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (boHendek(s.r, s.r, m, s.W).N < s.Nm) lo = m; else hi = m; } return boR(lo, 2); }
  const g = [0.4, 0.8, 1.2][s.i - 1], q = boPir(1, g, s.W); return boR(k === 4 ? q.P : q.f, 1);
};
S["fiz12-vektor-ust-uste-boru-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return boR(boHendek(s.r1, s.r2, s.D, s.W).P, 1);
  if (k === 2) { const g = [0.4, 0.8, 1.2][s.i - 1], q = boPir(1, g, 1); return boR(q.f / 1.5, 2); }
  if (k === 3) { const D = 2 * s.r + 2 * s.r * boC(s.j), N = boHendek(s.r, s.r, D, s.W2).N; return boR(Math.hypot(N, s.W1 + s.W2), 1); }
  if (k === 4) { let lo = 0, hi = 2 * s.r * 0.999; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (boPir(s.r, m, s.W).P < s.P) lo = m; else hi = m; } return boR(lo, 2); }
  { const D = 2 * s.r + 2 * s.r * boC(s.j); return boR(boHendek(s.r, s.r, D, s.W + s.F).N, 1); }
};
S["fiz12-vektor-ust-uste-boru-acik"] = { parts: {
  0: (s) => boR(boHendek(s.r, s.r, 2 * s.r + 2 * s.r * boC(s.j), s.W).P, 1),
  1: (s) => boR(boHendek(s.r, s.r, 2 * s.r + 2 * s.r * boC(s.j), s.W).N, 1),
  2: (s) => boR(2 * s.W, 0),
} };

// v12-kuvvet-masasi: halkadaki ip kuvvetleri m·g; denge ⇒ vektör toplamı sıfır. Açılar ip doğrultularından
// (birim vektörlerle) sayısal olarak bulunur; kosinüs teoremi kullanılmaz.
const kmE = (d) => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)];
const kmTop = (L) => L.reduce((a, [m, d]) => { const e = kmE(d); return [a[0] + m * e[0], a[1] + m * e[1]]; }, [0, 0]);
const kmBoy = (L) => Math.hypot(...kmTop(L));
// iki ip arasındaki açı (0–180°): |m1·e0 + m2·eθ| = m3 (θ arttıkça bileşke azalır)
const kmAciBul = (m1, m2, m3) => { let lo = 0, hi = 180; for (let i = 0; i < 100; i++) { const t = (lo + hi) / 2; if (kmBoy([[m1, 0], [m2, t]]) > m3) lo = t; else hi = t; } return (lo + hi) / 2; };
// bileşkeyi dengeleyen ipin 0° ipiyle yaptığı küçük açı
const kmUcuncu = (L) => { const [x, y] = kmTop(L); let d = (Math.atan2(-y, -x) * 180) / Math.PI; d = ((d % 360) + 360) % 360; return Math.min(d, 360 - d); };
S["fiz12-vektor-kuvvet-masasi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(kmBoy([[s.m1, 0], [s.m2, 90]]), 0);
  if (k === 2) return r(kmUcuncu([[s.m1, 0], [s.m2, 90]]), 0);
  if (k === 3) return r(s.m * Math.sqrt(2 + 2 * (2 * s.c * s.c - 1)), 1);
  if (k === 4) return r(kmAciBul(s.m, s.m, s.m3), 0);
  return r(kmAciBul(s.m1, s.m2, s.m3), 0);
};
S["fiz12-vektor-kuvvet-masasi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(kmAciBul(s.m1, s.m2, s.m3), 1);
  if (k === 2) return r(kmBoy([[s.m1, 0], [s.m2, s.th]]), 1);
  if (k === 3) return r(kmUcuncu([[s.m1, 0], [s.m2, s.th]]), 1);
  if (k === 4) return r(kmBoy([[s.m1, 0], [s.m2, 90], [s.m3, 180]]), 1);
  { let lo = 0, hi = 10 * s.m3; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (kmBoy([[m, 0], [m, s.th]]) < s.m3) lo = m; else hi = m; } return r(lo, 1); }
};
S["fiz12-vektor-kuvvet-masasi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const t = kmAciBul(s.m1, s.m2, s.m3); return r(kmUcuncu([[s.m1, 0], [s.m2, t]]), 1); }
  if (k === 2) return r(kmAciBul(s.m, s.m, s.m3 + s.d), 1);
  if (k === 3) return r(kmAciBul(s.m1, s.m2, (s.F / 10) * 1000), 1);
  if (k === 4) return r(kmAciBul(s.m1, s.m2, s.mm), 1);
  { const a = kmE(0), b = kmE(60), c = kmE(210); const [m1] = coz(a, b, s.m3 * c[0], s.m3 * c[1]); return r(m1, 1); }
};
S["fiz12-vektor-kuvvet-masasi-acik"] = { parts: {
  0: (s) => r(kmBoy([[s.m1, 0], [s.m2, 90]]), 0),
  1: (s) => r((kmBoy([[s.m1, 0], [s.m2, 90]]) / 1000) * 10, 2),
  2: (s) => r(kmUcuncu([[s.m1, 0], [s.m2, 90]]), 1),
} };

// v12-avize: n özdeş zincir; her zincirin birim vektörü bağlantı noktasından kancaya; düşey bileşenlerin toplamı ağırlığı dengeler.
// Bileşenler gerçekten üç boyutta toplanır (yatay toplamın sıfır olduğu da denetlenir).
const avCoz = (W, n, d, h, T0 = 0) => {
  let sx = 0, sy = 0, sz = 0; const L = Math.hypot(d, h);
  for (let k = 0; k < n; k++) { const f = (2 * Math.PI * k) / n; sx += (d * Math.cos(f)) / L; sy += (d * Math.sin(f)) / L; sz += h / L; }
  if (Math.abs(sx) > 1e-9 || Math.abs(sy) > 1e-9) throw new Error("avize: yatay toplam sıfır değil");
  return (W - T0) / sz; // her zincirin gerilmesi
};
const avH = (L, a) => Math.sqrt(L * L - a * a);
S["fiz12-vektor-avize-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(avCoz(10 * s.m, 3, s.a, avH(s.L, s.a)), 1);
  if (k === 2) { const c = SIN[s.be], sn = COS[s.be]; return r(avCoz(10 * s.m, 4, sn, c), 1); }
  if (k === 3) { const T = avCoz(10 * s.m, 3, s.a, avH(s.L, s.a)); return r((T * s.a) / s.L, 1); }
  if (k === 4) { const T1 = avCoz(10, 4, s.a, avH(s.L, s.a)); return r(s.T / T1, 1); }
  return r(avCoz(10 * s.m, 3, s.a, avH(s.L2, s.a)), 1);
};
S["fiz12-vektor-avize-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(s.Tm / avCoz(10, 3, s.a, avH(s.L, s.a)), 1);
  if (k === 2) { let lo = s.a * 1.0001, hi = 100 * s.a; for (let i = 0; i < 120; i++) { const L = (lo + hi) / 2; if (avCoz(10 * s.m, 3, s.a, avH(L, s.a)) > s.Tm) lo = L; else hi = L; } return r(lo, 2); }
  if (k === 3) return r(avCoz(10 * s.m, 4, s.a, s.h), 1);
  if (k === 4) { let lo = 0, hi = 89.999; for (let i = 0; i < 100; i++) { const t = (lo + hi) / 2; const T = avCoz(10 * s.m, 3, Math.sin((t * Math.PI) / 180), Math.cos((t * Math.PI) / 180)); if (T < s.T) lo = t; else hi = t; } return r(lo, 1); }
  return r(avCoz(10 * s.m, 3, s.a, avH(s.L, s.a), s.T0), 1);
};
S["fiz12-vektor-avize-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(avCoz(10 * s.m, s.n, s.a, s.h), 1);
  if (k === 2) return r(s.Tm / avCoz(10, 4, s.a, s.h), 1);
  if (k === 3) return r(avCoz(10 * s.m, 3, s.a, s.h1) - avCoz(10 * s.m, 3, s.a, s.h1 + s.dh), 1);
  if (k === 4) return r(avCoz(10 * s.m, 3, s.a - s.b, s.h), 1);
  { let lo = 0, hi = 100 * s.h; for (let i = 0; i < 120; i++) { const d = (lo + hi) / 2; if (avCoz(1, s.n, d, s.h) < 1) lo = d; else hi = d; } return r(lo, 2); }
};
S["fiz12-vektor-avize-acik"] = { parts: {
  0: (s) => r(Math.hypot(s.h, s.a), 2),
  1: (s) => r(avCoz(10 * s.m, s.n, s.a, s.h), 1),
  2: (s) => r((avCoz(10 * s.m, s.n, s.a, s.h) * s.a) / Math.hypot(s.h, s.a), 1),
} };

// v12-yuklu-sarkac: kürede mg (aşağı), F (yatay), T (ip boyunca); ip doğrultusu birim vektörüyle 2×2 sistem (coz) çözülür.
const ysK = 9e9;
// ip düşeyle th derece (sin/cos verilir); bilinen yatay kuvvet yoksa: T ve F bilinmeyen → coz(ip yönü, yatay yön, 0, −mg)
const ysDenge = (W, sn, cs) => { const [T, F] = coz([-sn, cs], [1, 0], 0, -W); return { T, F }; };
const ysTan = (W, F) => (Math.atan2(F, W) * 180) / Math.PI; // F ve W verilince açı (iki kuvvetin bileşkesi ipe paralel)
S["fiz12-vektor-yuklu-sarkac-kolay"] = (s) => {
  const k = s.kurgu, W = (s.m || 0) / 100;
  if (k === 1) return r(ysDenge(W, 0.6, 0.8).F, 2);
  if (k === 2) return r(ysDenge(W, 0.6, 0.8).T, 2);
  if (k === 3) return r(2 * s.L * 0.6, 0);
  if (k === 4) return r((s.F / ysDenge(1, 0.6, 0.8).F / 10) * 1000, 0);
  return r(ysDenge(W, Math.SQRT1_2, Math.SQRT1_2).T, 2);
};
S["fiz12-vektor-yuklu-sarkac-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const F = ysDenge(s.m / 100, 0.6, 0.8).F, d = (2 * s.L * 0.6) / 100; return r(Math.sqrt((F * d * d) / ysK) * 1e6, 2); }
  if (k === 2) { const d = (2 * s.L * 0.6) / 100, F = (ysK * (s.q * 1e-6) ** 2) / (d * d); return r((F / ysDenge(1, 0.6, 0.8).F / 10) * 1000, 1); }
  if (k === 3) return r(ysTan(s.m / 100, s.F), 1);
  if (k === 4) return r(Math.hypot(s.F, s.m / 100), 2);
  { const F = ysDenge(s.m1 / 100, 0.6, 0.8).F; return r(ysTan(s.m2 / 100, F), 1); }
};
S["fiz12-vektor-yuklu-sarkac-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const F = ysDenge(s.m / 100, Math.SQRT1_2, Math.SQRT1_2).F, d = (2 * s.L * Math.SQRT1_2) / 100; return r(Math.sqrt((F * d * d) / ysK) * 1e6, 2); }
  if (k === 2) { const F = ysDenge(s.m / 100, 0.6, 0.8).F, d = s.q * 1e-6 * Math.sqrt(ysK / F); return r((d / (2 * 0.6)) * 100, 1); }
  if (k === 3) return r(ysDenge(s.m / 100, 0.6, 0.8).F / (s.q * 1e-6), 0);
  if (k === 4) return r(Math.hypot(s.m / 100, s.q * 1e-6 * s.E), 3);
  { const d = (2 * s.L * 0.6) / 100, F = (ysK * s.q1 * s.q2 * 1e-12) / (d * d); return r((F / ysDenge(1, 0.6, 0.8).F / 10) * 1000, 1); }
};
S["fiz12-vektor-yuklu-sarkac-acik"] = { parts: {
  0: (s) => r(ysDenge(s.m / 100, 0.6, 0.8).F, 2),
  1: (s) => r(2 * s.L * 0.6, 0),
  2: (s) => { const F = r(ysDenge(s.m / 100, 0.6, 0.8).F, 2), d = r(2 * s.L * 0.6, 0) / 100; return r(d * Math.sqrt(F / ysK) * 1e6, 2); },
} };

// v12-asimetrik-ip: düğümün konumu iki çemberin kesişimi olarak koordinatla bulunur (A orijinde, B (d, e)'de);
// ip birim vektörleri düğümden askılara yönelir ve 2×2 sistem (coz) çözülür. Kosinüs teoremi kullanılmaz.
const asKnot = (a, b, d, e = 0) => { // A(0,0) merkezli a, B(d,e) merkezli b çemberlerinin alttaki kesişimi
  const D = Math.hypot(d, e), x = (a * a - b * b + D * D) / (2 * D), y = Math.sqrt(a * a - x * x), ux = d / D, uy = e / D;
  const p = [x * ux, x * uy], c1 = [p[0] + y * uy, p[1] - y * ux], c2 = [p[0] - y * uy, p[1] + y * ux];
  return c1[1] < c2[1] ? c1 : c2;
};
const asCoz = (a, b, d, e, W, F = 0) => { // F: b ipine doğru (+x) yatay kuvvet
  const K = asKnot(a, b, d, e), uA = [(0 - K[0]) / a, (0 - K[1]) / a], uB = [(d - K[0]) / b, (e - K[1]) / b];
  const [T1, T2] = coz(uA, uB, F, -W); return { T1, T2, K, uA, uB };
};
const asD = (v) => (v * 180) / Math.PI;
S["fiz12-vektor-asimetrik-ip-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(asCoz(s.a, s.b, s.d, 0, s.W).T1, 0);
  if (k === 2) return r(asCoz(s.a, s.b, s.d, 0, s.W).T2, 0);
  if (k === 3) return r(-asKnot(s.a, s.b, s.d)[1], 2);
  if (k === 4) return r(asCoz(s.a, s.a, s.d, 0, s.W).T1, 1);
  { const q = asCoz(s.a, s.b, s.d, 0, s.W); return r(Math.abs(q.T1 * q.uA[0]), 1); }
};
S["fiz12-vektor-asimetrik-ip-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(asCoz(s.a, s.b, s.d, 0, s.W).T1, 1);
  if (k === 2) { const q = asCoz(s.a, s.b, s.d, 0, 1); return r(s.Tm / Math.max(q.T1, q.T2), 1); }
  if (k === 3) { const q = asCoz(s.a, s.b, s.d, 0, 1); return r(asD(Math.acos(q.uA[0] * q.uB[0] + q.uA[1] * q.uB[1])), 1); }
  if (k === 4) { const q = asCoz(s.a, s.b, s.d, 0, 1); return r(q.T1 / q.T2, 2); }
  { const q = asCoz(s.a, s.b, s.d, 0, 1); return r(s.T1 / q.T1, 1); }
};
S["fiz12-vektor-asimetrik-ip-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(asCoz(s.a, s.b, s.d, s.e, s.W).T1, 1);
  if (k === 2) { const q = asCoz(s.a, s.b, s.d, 0, 1); return r(s.Tm / Math.max(q.T1, q.T2), 1); }
  if (k === 3) return r(asCoz(s.a, s.b, s.d, 0, s.W, s.F).T1, 1);
  if (k === 4) return r(-asKnot(s.a, s.b, s.d)[1], 2);
  { let lo = 0, hi = 10 * s.W; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (asCoz(s.a, s.b, s.d, 0, s.W, m).T2 > 0) lo = m; else hi = m; } return r(lo, 1); }
};
S["fiz12-vektor-asimetrik-ip-acik"] = { parts: {
  0: (s) => r(asCoz(s.a, s.b, s.d, 0, 10 * s.m).T1, 1),
  1: (s) => r(asCoz(s.a, s.b, s.d, 0, 10 * s.m).T2, 1),
  2: (s) => r(-asKnot(s.a, s.b, s.d)[1], 2),
} };

// v12-kayan-makara: makaranın yeri yükün potansiyel enerjisini en aza indiren noktadır (PA + PB = L elipsinin en alt noktası).
// Her x için alt daldaki y ikiye bölmeyle, en düşük y altın oran aramasıyla bulunur; gerilme bu noktadaki açılardan
// T = W/(sin θ₁ + sin θ₂) ile hesaplanır. cos θ = D/L ilişkisi kullanılmaz.
const kpR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const kpY = (x, D, L, dh) => { // A = (0, 0), B = (D, −dh); alt daldaki y
  const top = (-dh * x) / D, g = (y) => Math.hypot(x, y) + Math.hypot(D - x, y + dh) - L;
  let lo = top - 2 * L, hi = top; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (g(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2;
};
const kpDenge = (D, L, dh = 0) => {
  let a = 1e-9, b = D - 1e-9; const gr = (Math.sqrt(5) - 1) / 2;
  for (let i = 0; i < 120; i++) { const c = b - gr * (b - a), d = a + gr * (b - a); if (kpY(c, D, L, dh) < kpY(d, D, L, dh)) b = d; else a = c; }
  const x = (a + b) / 2, y = kpY(x, D, L, dh), PA = Math.hypot(x, y), PB = Math.hypot(D - x, y + dh);
  return { x, y, PA, s1: -y / PA, s2: (-dh - y) / PB };
};
const kpT = (D, L, dh, W) => { const p = kpDenge(D, L, dh); return W / (p.s1 + p.s2); };
const kpTh = (th) => 4 / Math.cos((th * Math.PI) / 180); // θ'dan ip boyu (D = 4 m ile)
S["fiz12-vektor-kayan-makara-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kpR(kpT(4, kpTh(s.th), 0, s.W), 1);
  if (k === 2) return kpR(kpT(s.D, s.L, 0, s.W), 1);
  if (k === 3) return kpR(s.Tm / kpT(4, kpTh(s.th), 0, 1), 0);
  if (k === 4) return kpR(-kpDenge(s.D, s.L, 0).y, 2);
  { const p = kpDenge(4, kpTh(s.th), 0), T = s.W / (p.s1 + p.s2); return kpR(T * (p.x / p.PA), 1); }
};
S["fiz12-vektor-kayan-makara-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kpR(kpDenge(s.D, s.L, s.dh).PA, 2);
  if (k === 2) return kpR(kpT(s.D, s.L, s.dh, s.W), 1);
  if (k === 3) { let lo = s.D * 1.0001, hi = s.D * 20; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (kpT(s.D, m, 0, s.W) > s.Tm) lo = m; else hi = m; } return kpR((lo + hi) / 2, 2); }
  if (k === 4) return kpR(kpDenge(s.D, s.L, s.dh).x, 2);
  return kpR(kpT(s.D, s.L, 0, s.W), 1);
};
S["fiz12-vektor-kayan-makara-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kpR(-kpDenge(s.D, s.L, s.dh).y, 2);
  if (k === 2) { let lo = s.D * 1.0001, hi = s.D * 20; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (-kpDenge(s.D, m, 0).y < s.h) lo = m; else hi = m; } return kpR(kpT(s.D, (lo + hi) / 2, 0, s.W), 1); }
  if (k === 3) return kpR(s.Tm / kpT(s.D, s.L, 0, 1), 0);
  if (k === 4) { const y0 = kpDenge(4, 5, 0).y, y1 = kpDenge(4, 5, -s.d / 100).y; return kpR(s.W * (y1 - y0), 1); }
  { const x0 = kpDenge(s.D, s.L, 0).x, x1 = kpDenge(s.D, s.L, -s.dh / 100).x; return kpR(100 * Math.abs(x1 - x0), 1); }
};
S["fiz12-vektor-kayan-makara-acik"] = { parts: {
  0: (s) => kpR(kpT(s.D, s.L, s.dh, s.W), 1),
  1: (s) => kpR(kpDenge(s.D, s.L, s.dh).PA, 2),
  2: (s) => kpR(-kpDenge(s.D, s.L, s.dh).y, 2),
} };

// v12-ucurtma: uçurtmaya etkiyen kuvvetler vektör olarak toplanır (x ileri, y yukarı); ip uçurtmayı ele doğru (−cos α, −sin α)
// yönünde çeker. Ters sorular ikiye bölme ya da vektör toplamından çözülür.
const ucSin = (a) => ({ 37: 0.6, 53: 0.8 })[a], ucCos = (a) => ({ 37: 0.8, 53: 0.6 })[a];
const ucAl = (s) => (s.j === 1 ? 37 : 53);
const ucIp = (T, a) => [-T * ucCos(a), -T * ucSin(a)];
const ucHava = (T, a, m) => { const t = ucIp(T, a); return [-(t[0]), -(t[1] - m * g)]; }; // R = −(T + W)
const ucKisi = (T, a, M) => { const t = ucIp(T, a), ip = [-t[0], -t[1]]; return [-ip[0], M * g - ip[1]]; }; // yerin tepkisi (f, N)
const ucBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if (fn(lo) * fn(md) <= 0) hi = md; else lo = md; } return (lo + hi) / 2; };
const ucDer = (x, y) => Math.atan2(y, x) * 180 / Math.PI;
S["fiz12-vektor-ucurtma-kolay"] = (s) => {
  const k = s.kurgu, a = ucAl(s);
  if (k === 1) return r(ucHava(s.T, a, 0)[0], 1);
  if (k === 2) return r(ucHava(s.T, a, s.m)[1], 1);
  if (k === 3) return r(ucBol((T) => ucHava(T, a, 0)[0] - s.F, 0, 1000), 1);
  if (k === 4) return r(ucKisi(s.T, a, s.M)[1], 1);
  return r(ucBol((T) => ucHava(T, a, s.m)[1] - s.Fy, 0, 1000), 1);
};
S["fiz12-vektor-ucurtma-orta"] = (s) => {
  const k = s.kurgu, a = ucAl(s);
  if (k === 1) { const R = ucHava(s.T, a, s.m); return r(Math.hypot(R[0], R[1]), 1); }
  if (k === 2) { const R = ucHava(s.T, a, s.m); return Math.round(ucDer(R[0], R[1])); }
  if (k === 3) { const R = ucKisi(s.T, a, s.M); return r(Math.abs(R[0]) / R[1], 2); }
  if (k === 4) return r(ucBol((m) => Math.hypot(...ucHava(s.T, a, m)) - s.R, 0, 100), 2);
  { const t = [-s.Fx, -(s.Fy - s.m * g)]; return Math.round(ucDer(-t[0], -t[1])); } // ipin uçurtmadan ele doğrultusu
};
S["fiz12-vektor-ucurtma-zor"] = (s) => {
  const k = s.kurgu, b = s.j === 1 ? 53 : 37, R = [s.R * ucCos(b), s.R * ucSin(b)];
  if (k === 1) { const t = [-R[0], -(R[1] - s.m * g)]; return r(Math.hypot(t[0], t[1]), 1); }
  if (k === 2) { const t = [-R[0], -(R[1] - s.m * g)]; return Math.round(ucDer(-t[0], -t[1])); }
  const a = ucAl(s);
  if (k === 3) return r(ucBol((T) => { const F = ucKisi(T, a, s.M); return Math.abs(F[0]) - s.mu * F[1]; }, 0, s.M * g / ucSin(a) * 0.999), 1);
  if (k === 4) { const Rh = ucHava(s.T, a, s.m), net = [Rh[0], Rh[1] - s.m * g]; return r(Math.hypot(net[0], net[1]) / s.m, 1); }
  { const F = ucKisi(s.T, a, s.M); return r(Math.hypot(F[0], F[1]), 1); }
};
S["fiz12-vektor-ucurtma-acik"] = { parts: {
  0: (s) => r(ucHava(s.T, ucAl(s), s.m)[0], 1),
  1: (s) => r(ucHava(s.T, ucAl(s), s.m)[1], 1),
  2: (s) => r(Math.hypot(...ucHava(s.T, ucAl(s), s.m)), 1),
  3: (s) => r(ucKisi(s.T, ucAl(s), s.M)[1], 1),
} };

// v12-sapan: iki lastik kuvveti (Hooke) taşın konumundan uçlara doğru vektör olarak toplanır; enerji ve iş, kuvvetin
// çekme yolu boyunca sayısal integrali (Simpson); ters sorular ikiye bölme ile çözülür.
const spKuv = (a, d, k, L0) => { let Fx = 0; for (const y of [a, -a]) { const vx = -d, vy = y, l = Math.hypot(vx, vy), T = k * Math.max(0, l - L0); Fx += T * vx / l; } return -Fx; }; // geri çeken kuvvetin büyüklüğü (cm, N/cm)
const spIs = (a, d1, d2, k, L0) => { const n = 400, h = (d2 - d1) / n; let s = spKuv(a, d1, k, L0) + spKuv(a, d2, k, L0); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * spKuv(a, d1 + i * h, k, L0); return s * h / 3; }; // N·cm
const spGeo = (s) => [[3, 4], [6, 8], [5, 12], [8, 6], [9, 12]][s.g - 1];
const spT = (a, d, k, L0) => k * (Math.hypot(a, d) - L0);
const spBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if (fn(lo) * fn(md) <= 0) hi = md; else lo = md; } return (lo + hi) / 2; };
S["fiz12-vektor-sapan-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 4) { const [a, d] = s.j === 1 ? [3, 4] : [8, 6], L = Math.hypot(a, d); return r(spKuv(a, d, s.T / (L - a), a), 1); }
  const [a, d] = spGeo(s);
  if (k === 1) { const L = Math.hypot(a, d); return r(spKuv(a, d, s.T / (L - a), a), 1); }
  if (k === 2) return r(spT(a, d, s.k / 100, a), 1);
  if (k === 3) { const kk = spBol((q) => spKuv(a, d, q, a) - s.F, 0, 1e4); return r(spT(a, d, kk, a), 1); }
  return r(spKuv(a, d, s.k / 100, a), 1);
};
S["fiz12-vektor-sapan-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { const ph = spBol((p) => 2 * s.T * Math.cos(p) - s.F, 0, Math.PI / 2); return Math.round(2 * ph * 180 / Math.PI); }
  const [a, d] = spGeo(s);
  if (k === 1) return Math.round(100 * spBol((q) => spKuv(a, d, q, a) - s.F, 0, 1e4));
  if (k === 2) return r(spIs(a, 0, d, s.k / 100, a) / 100, 2);
  if (k === 3) return r(spKuv(a, d, s.k / 100, a - s.p), 1);
  { const L = Math.hypot(a, d); return Math.round(spKuv(a, d, s.T / (L - a), a) / s.m); }
};
S["fiz12-vektor-sapan-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(spBol((d) => spT(s.a, d, s.k / 100, s.a) - s.Tm, 0, 100), 1);
  if (k === 2) return r(spBol((d) => { const L = Math.hypot(s.a, d); return 2 * s.T * d / L - s.F; }, 1e-9, 1000), 1);
  if (k === 5) { const d1 = [5, 9, 5][s.p - 1], d2 = [9, 16, 16][s.p - 1]; return r(spIs(12, d1, d2, s.k / 100, 12) / 100, 2); }
  const [a, d] = spGeo(s);
  if (k === 3) return r(Math.sqrt(2 * spIs(a, 0, d, s.k / 100, a) / 100 / s.m), 1);
  return Math.round(100 * spBol((q) => spKuv(a, d, q, a - s.p) - s.F, 0, 1e4));
};
S["fiz12-vektor-sapan-acik"] = { parts: {
  0: (s) => { const [a, d] = spGeo(s); return Math.round(Math.hypot(a, d)); },
  1: (s) => { const [a, d] = spGeo(s); return r(spT(a, d, s.k / 100, a), 1); },
  2: (s) => { const [a, d] = spGeo(s); return r(spKuv(a, d, s.k / 100, a), 1); },
  3: (s) => { const [a, d] = spGeo(s); return r(spIs(a, 0, d, s.k / 100, a) / 100, 2); },
} };

// v12-lami: kuvvetler birim vektörlerle yazılır (F₁ x ekseninde, F₂ θ₃ kadar, F₃ θ₃ + θ₁ kadar döndürülmüş); cos/sin
// metindeki yuvarlak değerlerdir. Bilinmeyen iki büyüklük Cramer ile (coz) çözülür; açılar skaler/vektör çarpımından.
const lmCS = { 0: [1, 0], 90: [0, 1], 127: [-0.6, 0.8], 143: [-0.8, 0.6], 37: [0.8, 0.6], 53: [0.6, 0.8], 74: [0.28, 0.96], 106: [-0.28, 0.96], 60: [0.5, 0.866], 120: [-0.5, 0.866], 180: [-1, 0] };
const lmDon = (u, a) => { const [c, sn] = lmCS[a]; return [u[0] * c - u[1] * sn, u[0] * sn + u[1] * c]; };
const lmUc = (t1, t3) => { const u1 = [1, 0], u2 = lmDon(u1, t3), u3 = lmDon(u2, t1); return [u1, u2, u3]; };
const lmT = (s) => { const t1 = [90, 90, 127, 127, 143, 143][s.p - 1], t2 = [127, 143, 90, 143, 90, 127][s.p - 1]; return [t1, t2, 360 - t1 - t2]; };
// i. kuvvetin büyüklüğü F bilinirken diğer ikisi: a·uj + b·uk = −F·ui
const lmCoz = (U, i, F) => { const j = (i + 1) % 3, k = (i + 2) % 3, [x, y] = coz(U[j], U[k], F * U[i][0], F * U[i][1]), out = []; out[i] = F; out[j] = x; out[k] = y; return out; };
// İki ipli askı: sağ ip düşeyle b (sağa), sol ip düşeyle a (sola); W aşağı. [T_sağ, T_sol]
const lmAski = (a, b, W) => coz([lmCS[b][1], lmCS[b][0]], [-lmCS[a][1], lmCS[a][0]], 0, -W);
S["fiz12-vektor-lami-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 4) return r(Math.hypot(s.F1, s.F2), 1);
  if (k === 5) { const c = s.t3 === 127 ? -0.6 : -0.8, sn = s.t3 === 127 ? 0.8 : 0.6; return r(Math.hypot(s.F1 + s.F2 * c, s.F2 * sn), 1); }
  const [t1, , t3] = lmT(s), U = lmUc(t1, t3);
  if (k === 1) return r(lmCoz(U, 0, s.F1)[1], 1);
  if (k === 2) return r(lmCoz(U, 2, s.F3)[0], 1);
  return r(lmCoz(U, 2, s.W)[0], 1);
};
S["fiz12-vektor-lami-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 2) { const R = [s.F1, 0]; let lo = 0, hi = Math.PI; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, n = Math.hypot(R[0] + s.F2 * Math.cos(m), s.F2 * Math.sin(m)); if (n > s.F3) lo = m; else hi = m; } return Math.round((lo + hi) / 2 * 180 / Math.PI); }
  if (k === 3) { const a = [37, 53, 37][s.u - 1], b = [53, 37, 37][s.u - 1]; return r(lmAski(a, b, s.W)[0], 1); }
  const [t1, , t3] = lmT(s), U = lmUc(t1, t3);
  if (k === 1) { const f = lmCoz(U, 2, 1); return r(s.Tm / Math.max(f[0], f[1]), 1); }
  if (k === 4) { const f = lmCoz(U, 1, s.F2); return r(Math.hypot(f[1] * U[1][0] + f[2] * U[2][0], f[1] * U[1][1] + f[2] * U[2][1]), 1); }
  { const f = lmCoz(U, 1, 1); return r(f[0] / f[1], 2); }
};
S["fiz12-vektor-lami-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = [37, 53, 37][s.u - 1], b = [53, 37, 37][s.u - 1], t = lmAski(a, b, 1); return r(s.Tm / Math.max(t[0], t[1]), 1); }
  if (k === 2) { const u2 = lmCS[s.t3], F3 = [-(s.F1 + s.F2 * u2[0]), -(s.F2 * u2[1])]; return Math.round(Math.acos(F3[0] / Math.hypot(F3[0], F3[1])) * 180 / Math.PI); }
  if (k === 4) { const al = [74, 106, 60, 120][s.q - 1], u2 = lmCS[al], R = Math.hypot(1 + u2[0], u2[1]); return r(s.R / R, 1); }
  if (k === 5) { const t0 = lmAski(53, 37, s.W)[0], t1 = lmAski(37, 53, s.W)[0]; return r(t0 - t1, 1); }
  const [t1, , t3] = lmT(s), U = lmUc(t1, t3), f = lmCoz(U, 0, s.F1);
  const net = [U[0][0] * f[0] + U[1][0] * f[1] - U[2][0] * f[2], U[0][1] * f[0] + U[1][1] * f[1] - U[2][1] * f[2]];
  return r(Math.hypot(net[0], net[1]), 1);
};
S["fiz12-vektor-lami-acik"] = { parts: {
  0: (s) => { const [t1, , t3] = lmT(s); return r(lmCoz(lmUc(t1, t3), 0, s.F1)[1], 1); },
  1: (s) => { const [t1, , t3] = lmT(s); return r(lmCoz(lmUc(t1, t3), 0, s.F1)[2], 1); },
  2: (s) => { const [t1] = lmT(s); return r(s.F1 / lmCS[t1][1], 1); },
} };

// v12-bom: bom ucundaki düğümde C·(cos φ, sin φ) + T·(−cos ψ, sin ψ) + W⃗ (+ rüzgâr) = 0 Cramer ile (coz) çözülür;
// sin/cos metindeki yuvarlak değerlerdir. Sınır sorularında yük ikiye bölmeyle artırılır.
const bmCS = { 0: [1, 0], 37: [0.8, 0.6], 53: [0.6, 0.8], 90: [0, 1] };
const bmCoz = (fi, ps, W, F = 0) => { const a = bmCS[fi], b = bmCS[ps]; return coz([a[0], a[1]], [-b[0], b[1]], F, -W); }; // [C, T]
const bmUc = (s) => (s.j === 1 ? 37 : 53);
S["fiz12-vektor-bom-kolay"] = (s) => {
  const k = s.kurgu, th = bmUc(s);
  if (k === 1) return r(bmCoz(0, th, s.W)[1], 1);
  if (k === 2) return r(bmCoz(0, th, s.W)[0], 1);
  if (k === 3) return r(bmCoz(th, 0, s.W)[0], 1);
  if (k === 4) return r(bmCoz(th, 0, s.W)[1], 1);
  return r(s.C / bmCoz(0, th, 1)[0], 1);
};
S["fiz12-vektor-bom-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 5) { const L = [0.8, 1.2, 1.6, 0.6][s.u - 1], h = [0.6, 0.9, 1.2, 0.8][s.u - 1], [C, T] = coz([1, 0], [-L / Math.hypot(L, h), h / Math.hypot(L, h)], 0, -s.W); return r(T, 1); }
  const th = bmUc(s);
  if (k === 1) return r(bmCoz(th, 90 - th, s.W)[1], 1);
  if (k === 2) return r(bmCoz(th, 90 - th, s.W)[0], 1);
  if (k === 3) return r(s.Tm / bmCoz(0, th, 1)[1], 1);
  return r(s.Cm / bmCoz(th, 0, 1)[0], 1);
};
S["fiz12-vektor-bom-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) { const fi = [53, 37, 37, 53][s.q - 1], ps = [37, 53, 37, 53][s.q - 1], [C, T] = bmCoz(fi, ps, s.W); return r(k === 1 ? T : C, 1); }
  const th = bmUc(s);
  if (k === 3) return r(bmCoz(th, 0, s.W, s.F)[1], 1);
  if (k === 4) { const [c1, t1] = bmCoz(0, th, 1); return r(Math.min(s.Tm / t1, s.Cm / c1), 1); }
  { let lo = 0, hi = 90; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, T = s.W / Math.sin(m * Math.PI / 180); if (T > s.T) lo = m; else hi = m; } return Math.round((lo + hi) / 2); }
};
S["fiz12-vektor-bom-acik"] = { parts: {
  0: (s) => r(bmCoz(0, bmUc(s), s.W)[1], 1),
  1: (s) => r(bmCoz(0, bmUc(s), s.W)[0], 1),
  2: (s) => r(s.Tm / bmCoz(0, bmUc(s), 1)[1], 1),
} };

// v12-yelken: tekne ekseni x (ileri), yan y. Yelkenin birim doğrultusu (−cos β, −sin β), rüzgâr kuvveti ona dik ve ileri
// bileşenli: (sin β, cos β)·F. Su kuvvetleri −(toplam) ile bulunur; ters sorular ikiye bölme ile çözülür.
const ykCS = { 37: [0.8, 0.6], 53: [0.6, 0.8] };
const ykK = (F, b) => { const [c, sn] = ykCS[b] || [Math.cos(b * Math.PI / 180), Math.sin(b * Math.PI / 180)], u = [-c, -sn], n = [-u[1], u[0]]; return [F * n[0], F * n[1]]; }; // n = (sin β, −cos β) → x ileri
const ykB = (s) => (s.j === 1 ? 37 : 53);
const ykBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
S["fiz12-vektor-yelken-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 4) return Math.round(Math.hypot(s.D, s.K));
  if (k === 5) return Math.round(ykBol((b) => ykK(s.F, b)[0] - s.D, 0.001, 89.999));
  const b = ykB(s);
  if (k === 1) return Math.round(ykK(s.F, b)[0]);
  if (k === 2) return Math.round(Math.abs(ykK(s.F, b)[1]));
  return Math.round(ykBol((F) => ykK(F, b)[0] - s.D, 0, 1e5));
};
S["fiz12-vektor-yelken-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 2) return Math.round(ykK(s.F, 53)[0] - ykK(s.F, 37)[0]);
  if (k === 5) return Math.round(ykBol((b) => { const f = ykK(1, b); return f[0] / Math.abs(f[1]) - s.D / s.K; }, 0.001, 89.999));
  const b = ykB(s);
  if (k === 1) return r(ykBol((v) => s.c * v * v - ykK(s.F, b)[0], 0, 1000), 1);
  if (k === 3) { const f = ykK(s.F, b), w = [-f[0], -f[1]]; return Math.round(Math.atan2(Math.abs(w[1]), Math.abs(w[0])) * 180 / Math.PI); }
  { const F = ykBol((F) => Math.abs(ykK(F, b)[1]) - s.Km, 0, 1e6); return Math.round(ykK(F, b)[0]); }
};
S["fiz12-vektor-yelken-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const b = ykB(s); return r((ykK(s.F, b)[0] - s.D0) / s.m, 2); }
  const b1 = [37, 53, 37, 53][s.q - 1], b2 = [53, 37, 37, 53][s.q - 1], f1 = ykK(s.F1, b1), f2 = ykK(s.F2, b2), t = [f1[0] + f2[0], f1[1] + f2[1]];
  if (k === 2) return Math.round(t[0]);
  if (k === 3) return Math.round(Math.abs(t[1]));
  if (k === 4) return r(ykBol((v) => s.c * v * v - t[0], 0, 1000), 1);
  return Math.round(Math.hypot(t[0], t[1]));
};
S["fiz12-vektor-yelken-acik"] = { parts: {
  0: (s) => Math.round(ykK(s.F, ykB(s))[0]),
  1: (s) => Math.round(Math.abs(ykK(s.F, ykB(s))[1])),
  2: (s) => r(ykBol((v) => s.c * v * v - ykK(s.F, ykB(s))[0], 0, 1000), 1),
} };

// v12-tirmanici: kuvvetler birim vektörlerle yazılır, iki bilinmeyenli denge (ΣF = 0) Cramer ile çözülür.
// Açılar tablodaki sinüs/kosinüs değerlerinden birim vektöre çevrilir (ip yönü (−sin α, cos α): duvara doğru ve yukarı).
const tmCr = (a, b, c, d, e, f2) => { const D = a * d - b * c; return [(e * d - b * f2) / D, (a * f2 - e * c) / D]; }; // a x + b y = e, c x + d y = f
const tmTab = { 37: [0.6, 0.8], 53: [0.8, 0.6], 60: [0.87, 0.5] };
const tmDuvar = (m, sn, cs, F = 0, fs = 0) => { const W = m * g; return tmCr(sn, -1, cs, 0, -F, W - fs); }; // [T, N]: x: T·sn − N + F = 0 (F duvara doğru), y: T·cs + fs − W = 0
const tmBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m2 = (lo + hi) / 2; if (fn(lo) * fn(m2) <= 0) hi = m2; else lo = m2; } return (lo + hi) / 2; };
S["fiz12-vektor-tirmanici-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(tmDuvar(s.m, s.sn, s.cs)[0]);
  if (k === 2) return Math.round(tmDuvar(s.m, s.sn, s.cs)[1]);
  if (k === 3) return r(tmBol((a) => tmDuvar(s.m, Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180))[0] - s.T, 0, 89.9), 1);
  if (k === 4) { const [T] = tmDuvar(s.m, s.N / Math.hypot(s.m * g, s.N), s.m * g / Math.hypot(s.m * g, s.N)); return Math.round(T); }
  return r(tmBol((m) => tmDuvar(m, s.sn, s.cs)[0] - s.T, 0, 1000), 1);
};
S["fiz12-vektor-tirmanici-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(tmDuvar(s.m, s.sn, s.cs, 0, s.fs)[0]);
  if (k === 2) return Math.round(tmDuvar(s.m + s.mb, s.sn, s.cs)[1]);
  if (k === 3) return r(tmBol((a) => { const [T, N] = tmDuvar(1, Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)); return N / T - s.N / s.T; }, 0, 89.9), 1);
  if (k === 4) return r(tmBol((a) => { const [, N] = tmDuvar(1, Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)); return N / g - s.kq; }, 0, 89.9), 1);
  { const [s1, c1] = tmTab[s.a1], [s2, c2] = tmTab[s.a2]; return Math.round(tmCr(-s1, s2, c1, c2, 0, s.m * g)[0]); } // T₁(−sin α₁, cos α₁) + T₂(sin α₂, cos α₂) = (0, mg)
};
S["fiz12-vektor-tirmanici-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(tmCr(s.cs + s.mu * s.sn, 0, 0, 1, s.m * g, 0)[0]); // sınırda: T·cos + μT·sin = mg
  if (k === 2) { const [T] = tmCr(1, 1, 1, -1, (s.m + s.mc) * g, 0); return Math.round(T); } // iki kol: T₁ + T₂ = W, T₁ = T₂
  if (k === 3) { const sn = s.d / s.L, cs = Math.sqrt(1 - sn * sn); return Math.round(tmDuvar(s.m, sn, cs)[0]); }
  if (k === 4) return Math.round(tmDuvar(s.m, s.sn, s.cs, s.F)[1]);
  { const [sa, ca] = s.j === 1 ? [0.8, 0.6] : [0.87, 0.5], [sb, cb] = s.j === 1 ? [0.6, 0.8] : [0.5, 0.87]; return Math.round(tmCr(sa, -cb, ca, sb, 0, s.m * g)[0]); } // T(sin α, cos α) + F(−cos β, sin β) = (0, mg)
};
S["fiz12-vektor-tirmanici-acik"] = { parts: {
  0: (s) => Math.round(tmDuvar(s.m, s.sn, s.cs)[0]),
  1: (s) => Math.round(tmDuvar(s.m, s.sn, s.cs)[1]),
  2: (s) => Math.round(tmDuvar(s.m + 10, s.sn, s.cs)[0]),
} };

module.exports = S;
