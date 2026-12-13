// questions/fizik-*-aile28.js (#40, 11. sınıf açık uçlu) için bağımsız çözümler.
// Şablon formüllerini kullanmaz: hareket adım adım (sayısal tümlev) ya da başka bir yoldan
// (kinematik, kuvvet/tork dengesi başka noktaya göre, korunum denklemlerinin sistemi) çözülür.
"use strict";
const G = 10;
const S = {};

// ---------- enerji ----------
// Durma: sabit yavaşlatan kuvvet → a = F/m; kinematikle d = v²/(2a); x metredeki hız v_x² = v² − 2ax.
const durma = (s) => {
  const k = s.kurgu, mu = [0, 0.7, 0.1, 0.1, 0.4][k];
  const F = k === 5 ? s.Fk * 1000 : mu * s.m * G, a = F / s.m, birim = k === 1 || k === 5 ? 1000 : 1;
  const vx2 = s.v * s.v - 2 * a * s.x;
  return { E: 0.5 * s.m * s.v * s.v / birim, d: (s.v * s.v) / (2 * a), Q: 0.5 * s.m * (s.v * s.v - vx2) / birim };
};
S["fiz11-enerji-durma-mesafesi-acik"] = { parts: { 0: (s) => durma(s).E, 1: (s) => durma(s).d, 2: (s) => durma(s).Q } };

// Sarkaç: θ'' = −(g/L)·sin θ denklemi RK4 ile başlangıç açısından (cos θ0 = c) θ = 0'a kadar tümlenir.
// Başlangıç açısal hızı v0/L (alt noktaya doğru).
const sarkac = (s) => {
  const L = s.L, th0 = Math.acos(s.c), w0 = -(s.v0 || 0) / L, f = (th) => -(G / L) * Math.sin(th);
  let th = th0, w = w0, dt = 1e-4;
  for (let i = 0; i < 1e7; i++) {
    const k1t = w, k1w = f(th), k2t = w + k1w * dt / 2, k2w = f(th + k1t * dt / 2), k3t = w + k2w * dt / 2, k3w = f(th + k2t * dt / 2), k4t = w + k3w * dt, k4w = f(th + k3t * dt);
    const nth = th + (k1t + 2 * k2t + 2 * k3t + k4t) * dt / 6, nw = w + (k1w + 2 * k2w + 2 * k3w + k4w) * dt / 6;
    if (nth <= 0) { const u = th / (th - nth); w = w + (nw - w) * u; break; }
    th = nth; w = nw;
  }
  const v = Math.abs(w) * L;
  return { h: L - L * Math.cos(th0), v, E: 0.5 * s.m * v * v };
};
S["fiz11-enerji-sarkac-ip-acik"] = { parts: { 0: (s) => sarkac(s).h, 1: (s) => sarkac(s).E, 2: (s) => sarkac(s).v } };

module.exports = S;
