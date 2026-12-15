// Bağımsız çözücüler — k1011 fiber optik (11. sınıf). Kalıp formüllerini kopyalamaz: ışının yönü birim vektörle
// izlenir, her yüzeyde Snell yasası vektör biçiminde uygulanır; kabul açısı, kılıfta tam yansımanın sınırı
// ikiye bölme ile aranarak bulunur; süre farkı, zikzak ışının fiber boyunca izlenen yolundan hesaplanır.
"use strict";
const S = {};
const der = (r) => r * 180 / Math.PI, rad = (d) => d * Math.PI / 180;
// Düz uçtan (normal +x) geliş açısı th (derece), dış ortam n0, çekirdek n1 → çekirdekte yön vektörü
const icYon = (th, n0, n1) => { const sx = n0 * Math.sin(rad(th)) / n1; return [Math.sqrt(1 - sx * sx), sx]; };
// Kılıf sınırına (normal y) geliş açısı
const kilifAcisi = (d) => der(Math.acos(Math.abs(d[1])));
// Sınırda kırılma var mı? sinüs > 1 ise tam yansıma
const kacar = (d, n1, n2) => n1 * Math.sin(Math.acos(Math.abs(d[1]))) / n2 < 1;
const sinirAci = (n1, n2) => { let lo = 0, hi = 90; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (n1 * Math.sin(rad(m)) / n2 < 1) lo = m; else hi = m; } return (lo + hi) / 2; };
const kabul = (n0, n1, n2) => { let lo = 0, hi = 90; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, s = n0 * Math.sin(rad(m)) / n1; if (s < 1 && !kacar(icYon(m, n0, n1), n1, n2)) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz11-optik-fiber-kabul-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return sinirAci(s.n1, s.n2);
  if (k === 2) return kabul(1, s.n1, s.n2);
  if (k === 3) return kabul(1.33, s.n1, s.n2);
  if (k === 4) return kilifAcisi(icYon(s.t0, 1, s.n1));
  if (k === 5) { // sınır açısında ilerleyen ışın: yönün x bileşeni sin θ_s; fiber boyunca L için yol L/dx
    const c = 3e8, L = s.L * 1000, ts = rad(sinirAci(s.n1, s.n2)), dx = Math.sin(ts), v = c / s.n1;
    return (L / dx / v - L / v) * 1e9;
  }
};
S["yazili-optik-k1011-fiber-kablo"] = { parts: {
  0: (s) => sinirAci(s.n1, s.n2),
  1: (s) => kabul(1, s.n1, s.n2),
} };
module.exports = S;
