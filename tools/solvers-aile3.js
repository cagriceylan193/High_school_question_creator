// Soru aileleri 3 (questions/fizik-aile3*.js) için bağımsız çözümler: kapalı formül kullanılmaz; durum sayısal olarak benzetilir.
"use strict";
const S = {};

// ---- Serbest düşme: sabit g ile adım adım konum/hız (Verlet) ----
function dusus(g) { // t zamanında {y, v}: 50 eşit Verlet adımı (sabit ivmede adım uzunluğundan bağımsız tam)
  return (t) => { const n = 50, dt = t / n; let y = 0, v = 0; for (let i = 0; i < n; i++) { y += v * dt + 0.5 * g * dt * dt; v += g * dt; } return { y, v }; };
}
function zamanBul(f, hedef, g, tmax = 100) { // f(t) artan; f(t) = hedef olan t (ikiye bölme)
  let a = 0, b = tmax; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(m) < hedef) a = m; else b = m; } return (a + b) / 2;
}
const Y = (g) => { const d = dusus(g); return (t) => d(t).y; };
const sureYuk = (g, h) => zamanBul(Y(g), h, g);
const sureHiz = (g, v) => v / g; // v = g t (hız doğrusal artar)
const hizAt = (g, t) => dusus(g)(t).v;

S["fiz11-serbest-dusme-yukseklikten-sure-hiz"] = (s) => {
  const k = s.kurgu, y = Y(10);
  if (k === 1) return sureYuk(10, s.h);
  if (k === 2) return hizAt(10, sureYuk(10, s.h));
  if (k === 3) return y(s.t);
  if (k === 4) return hizAt(10, s.t);
  return zamanBul((t) => hizAt(10, t), s.v, 10);
};
S["fiz11-serbest-dusme-ters-yukseklik"] = (s) => {
  const k = s.kurgu, y = Y(10);
  if (k === 1) return y(zamanBul((t) => hizAt(10, t), s.v, 10));
  if (k === 2) return hizAt(10, sureYuk(10, s.h / 2));
  if (k === 3) return s.y + y(zamanBul((t) => hizAt(10, t), s.v, 10));
  if (k === 4) return y(s.t) - y(s.t / 2);
  return zamanBul((t) => hizAt(10, t), s.v2, 10) - zamanBul((t) => hizAt(10, t), s.v1, 10);
};
S["fiz11-serbest-dusme-iki-durum"] = (s) => {
  const k = s.kurgu, y = Y(10);
  if (k === 1) { const T = zamanBul((t) => y(t) - y(Math.max(t - 1, 0)), s.X, 10, 50); return y(T); }
  if (k === 2) return y(s.T + s.t0) - y(s.T);
  if (k === 3) return y(s.T) - y(s.T - 2);
  if (k === 4) return y(zamanBul((t) => hizAt(10, t), s.v2, 10)) - y(zamanBul((t) => hizAt(10, t), s.v1, 10));
  { const tA = s.t; return s.n * y(tA) - y(tA); }
};


// ---- Genel yardımcı: monoton f(x) = hedef çözümü (ikiye bölme, artan ya da azalan) ----
function ters(f, hedef, a = 0, b = 1e4) {
  const art = f(b) > f(a);
  for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((f(m) < hedef) === art) a = m; else b = m; }
  return (a + b) / 2;
}
// ---- Bağıl hareket: çerçeve hızlarının 1 s'lik konum farkı toplamı ----
const konumHiz = (...hizlar) => { const x = (t) => hizlar.reduce((a, v) => a + v * t, 0); return x(2) - x(1); };
S["fiz11-bagil-hareket-hiz-toplama"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return konumHiz(s.vt, s.u);
  if (k === 2) return konumHiz(s.vt, s.vy);
  if (k === 3) return konumHiz(-s.vm, s.vy);                       // aşağı yön pozitif
  if (k === 4) return Math.abs(konumHiz(-s.v2) - konumHiz(s.v1));
  return konumHiz(s.vB) - konumHiz(s.vA);
};
S["fiz11-bagil-hareket-ters-hiz"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ters((x) => konumHiz(x, s.u), s.vk);
  if (k === 2) return ters((x) => konumHiz(x, s.vy), s.vg);
  if (k === 3) return ters((x) => konumHiz(s.v1) - konumHiz(x), s.vr);
  if (k === 4) return ters((x) => Math.abs(konumHiz(-x) - konumHiz(s.v1)), s.vr);
  return ters((x) => konumHiz(x, -s.w), s.vg);
};
function gecis(yol, kapanma) { let t = 0, bosluk = yol; const dt = 1e-3; while (bosluk > 0) { bosluk -= kapanma * dt; t += dt; } return t; }
S["fiz11-bagil-hareket-gidis-donus-gecis"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // v + u = L/t1, v − u = L/t2 (2×2 doğrusal sistem)
    const a = s.L / s.t1, b = s.L / s.t2; const v = (a + b) / 2; return a - v;
  }
  if (k === 2) return s.L / konumHiz(s.vs, s.u) + s.L / konumHiz(s.vs, -s.u);
  if (k === 3) return gecis(1, 1 / s.t1 + 1 / s.t2);
  if (k === 4) return Math.round(gecis(s.L1 + s.L2, konumHiz(s.v1) - konumHiz(-s.v2)) * 100) / 100;
  return Math.round(gecis(s.L1 + s.L2, konumHiz(s.v1) - konumHiz(s.v2)) * 100) / 100;
};

// ---- Başka gök cisimleri: g'yi değiştirerek aynı düşme benzetimi ----
const Yg = (g) => (t) => dusus(g)(t).y, Vg = (g) => (t) => dusus(g)(t).v;
const sureH = (g, h) => zamanBul(Yg(g), h, g), sureV = (g, v) => zamanBul(Vg(g), v, g);
S["fiz11-dusme-gezegen-sure-hiz"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sureH(1.6, s.h);
  if (k === 2) return Vg(4)(s.t);
  if (k === 3) return Vg(25)(sureH(25, s.h));
  if (k === 4) return sureH(0.5, s.h);
  return sureV(1.6, s.v);
};
S["fiz11-dusme-gezegen-g-bulma"] = (s) => {
  const k = s.kurgu, B = [1e-3, 100];
  if (k === 1) return ters((g) => Yg(g)(s.t), s.h, ...B);
  if (k === 2) return ters((g) => Vg(g)(sureH(g, s.h)), s.v, ...B);
  if (k === 3) return ters((g) => Vg(g)(s.t), s.v, ...B);
  if (k === 4) return ters((g) => Vg(g)(s.t2) - Vg(g)(s.t1), s.v2 - s.v1, ...B) ;
  return ters((g) => Yg(g)(s.t), s.h, ...B) / 10;
};
S["fiz11-dusme-gezegen-iki-ortam"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const h = Yg(10)(s.tD); return ters((g) => Yg(g)(s.tx), h, 1e-3, 100); }
  if (k === 2) { const h = Yg(10)(sureV(10, s.vD)); return Vg(1.6)(sureH(1.6, h)); }
  if (k === 3) { const h = Yg(1.6)(s.tA); return sureH(10, h); }
  if (k === 4) { const h = Yg(10)(s.tD); return Vg(40)(sureH(40, h)); }
  { const v = Vg(1.6)(s.tA); return Yg(10)(sureV(10, v)); }
};

module.exports = S;
