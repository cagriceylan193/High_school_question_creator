// Bağımsız çözümler: questions/fizik-hareket-k11p4.js (#185).
// Kalıptaki kapalı formülleri kopyalamaz; konumu adım adım sayısal toplayarak ya da
// kök bularak (ikiye bölme) aynı sonuca ulaşır.
"use strict";
const S = {};
// Aşağı yönü pozitif: t anındaki düşüş miktarı
const dus = (v0, g, t) => { let x = 0, v = v0; const n = 200, dt = t / n; for (let i = 0; i < n; i++) { x += (v + g * dt / 2) * dt; v += g * dt; } return x; };
// f(t) = 0 kökü, [a,b] aralığında ikiye bölme (uçlarda işaret farklı)
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
// h yüksekliğini aşağı atılan cismin düşme süresi
const sure = (v0, g, h) => kok((t) => dus(v0, g, t) - h, 0, 100);

S["fiz11-hareket-asagi-atis-kolay"] = (s) => {
  const k = s.kurgu, { g, v0, t, h } = s;
  if (k === 1 || k === 5) return dus(v0, g, t);
  if (k === 2) { let v = v0; for (let i = 0; i < 1000; i++) v += g * t / 1000; return v; }
  if (k === 3) return sure(v0, g, h);
  const tt = sure(v0, g, h); return v0 + g * tt;
};
S["fiz11-hareket-asagi-atis-orta"] = (s) => {
  const k = s.kurgu, { g, v0, t, h, v } = s;
  if (k === 1 || k === 5) return kok((u) => dus(u, g, t) - h, 0, 200);
  if (k === 2) { const vs = Math.sqrt(v0 * v0 + 2 * g * h); return kok((u) => u + g * sure(u, g, h) - vs, 0, vs); }
  if (k === 3) { const vt = v0 + g * t; return kok((u) => u + g * t - vt, 0, 200); }
  return dus(v0, g, (v - v0) / g);
};
S["fiz11-hareket-asagi-atis-zor"] = (s) => {
  const k = s.kurgu, { g, d, v0, t, h } = s;
  if (k === 1) { const T = kok((u) => dus(0, g, u) - dus(v0, g, u - d), d + 1e-9, 100); return dus(0, g, T); }
  if (k === 2) { const t1 = sure(v0, g, h); return t1 + h / 340; }
  if (k === 3) return dus(0, g, t + d) - dus(v0, g, t);
  if (k === 4) { const T = sure(0, g, h); return kok((u) => dus(u, g, T - d) - h, 0, 200); }
  return sure(0, g, h) - sure(v0, g, h);
};
module.exports = S;
