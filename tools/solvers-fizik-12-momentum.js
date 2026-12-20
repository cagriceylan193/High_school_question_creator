// Bağımsız çözümler: questions/fizik-12-momentum.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
void g;

// ---- Aile m12b-km-hizi: kütle merkezinin konumu t = 0 ve t = 1 s'de ölçülür; hız bu farktır (formül kopyalanmaz) ----
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
const vKM = (cisimler) => { // cisimler: [{m, v}] (işaretli hız); KM konumu t = 0 ve 1 s'de
  const M = cisimler.reduce((a, c) => a + c.m, 0), pos = (t) => cisimler.reduce((a, c) => a + c.m * ((c.x0 || 0) + c.v * t), 0) / M;
  return pos(1) - pos(0);
};
S["fiz12-momentum-km-hizi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 5) return Math.abs(vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: s.v2 }, { m: s.m3, v: -s.v3 }]));
  if (k === 2) return vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: s.u }]);
  return Math.abs(vKM([{ m: s.m1, v: s.v1 }, { m: s.m2, v: -s.u }]));
};

module.exports = S;
