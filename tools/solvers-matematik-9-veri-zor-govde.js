// Matematik · 9. sınıf zor veri (questions/matematik-9-veri-zor-govde.js) için bağımsız çözümler: gövde-yaprak ve nokta
// grafiğindeki veriyi gerçek listeye açıp sıralar; ortanca ve çeyrekleri sıralı listeyi ikiye bölerek okur; eklemeleri
// tek tek deneyerek en az sayıyı bulur; yanıltıcı grafiklerde görünen ve gerçek değerleri ayrı ayrı ölçer.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const sirala = (a) => [...a].sort((x, y) => x - y);
const ortanca = (a) => { const b = sirala(a), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; };
const ceyrek = (a) => { const b = sirala(a), n = b.length; return [ortanca(b.slice(0, Math.floor(n / 2))), ortanca(b.slice(Math.ceil(n / 2)))]; };
const ort = (a) => a.reduce((t, v) => t + v, 0) / a.length;
const govde = (s) => { const t = s.t, l1 = s.l1, l2 = l1 + s.u2, l3 = l2 + s.u3, m1 = s.m1, m2 = m1 + s.v2, m3 = m2 + s.v3, m4 = m3 + s.v4, n1 = s.n1, n2 = n1 + s.w2, n3 = n2 + s.w3, n4 = n3 + s.w4; return [[t, [l1, l2, l3]], [t + 1, [m1, m2, m3, m4]], [t + 2, [n1, n2, n3, n4]]]; };
const ac = (G) => G.flatMap(([g, Y]) => Y.map((l) => 10 * g + l));
const tepeler = (a) => { const c = {}; a.forEach((v) => (c[v] = (c[v] || 0) + 1)); const m = Math.max(...Object.values(c)); return Object.keys(c).filter((k) => c[k] === m).map(Number); };
S["mat-9-govde-yaprak-zor"] = (s) => {
  const k = s.kurgu || 1, G = govde(s), v = ac(G);
  if (k === 1) { const [q1, q3] = ceyrek(v); return r(q3 - q1); }
  if (k === 2) { const gizli = G[1][1][1], gor = v.filter((_, i) => i !== 4); return r(11 * s.o - gor.reduce((t, x) => t + x, 0)) === 10 * G[1][0] + gizli ? 10 * G[1][0] + gizli : NaN; }
  if (k === 3) return r(ortanca(v.concat([s.yv])));
  if (k === 4) { const o = ort(v); return v.filter((x) => x > o).length; }
  return r(Math.abs(ort(v) - ortanca(v)));
};
const nokta = (s, F) => F.flatMap((n, i) => Array(n).fill(s.a + i));
S["mat-9-nokta-grafik-zor"] = (s) => {
  const k = s.kurgu || 1, F = [s.f1, s.f2, s.f3, s.f4, s.f5], v = nokta(s, F);
  if (k === 1) { for (let e = 1; e < 200; e++) if (ortanca(v.concat(Array(e).fill(s.a + 4))) === s.a + 3) return e; return NaN; }
  if (k === 2) { const bil = nokta(s, [s.f1, s.f2, s.f3, s.f4, 0]); for (let g = 1; g < 200; g++) if (Math.abs(ort(bil.concat(Array(g).fill(s.a + 4))) - s.o) < 1e-9) return g; return NaN; }
  if (k === 3) return r(Math.abs(ort(v) - ortanca(v)));
  if (k === 4) { for (let e = 1; e < 200; e++) { const T = tepeler(v.concat(Array(e).fill(s.a))); if (T.length === 1 && T[0] === s.a) return e; } return NaN; }
  return r(ortanca(v.filter((x) => x !== s.a)));
};
S["mat-9-yaniltici-grafik-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const b = 10 * s.bb, B = b + s.g, A = b + s.x * s.g; return r((A - b) / (B - b)); }
  if (k === 2) { const B = 10 * s.bq, A = B + s.bq * s.p; return r((100 * (A - B)) / B); }
  if (k === 3) { const s1 = 100 * s.a, s2 = 100 * s.c, k1 = 1, k2 = s2 / s1; return r((k2 * k2) / (k1 * k1)); }
  if (k === 4) { const yillar = [s.Y, s.Y + 1, s.Y + 3, s.Y + 6], y = [s.y1, s.y1 + s.a, s.y1 + s.a + s.c, s.y1 + s.a + s.c + 3 * s.x]; return r((y[3] - y[2]) / (yillar[3] - yillar[2])); }
  const P = s.hp * 10 * s.i1, Q = s.hq * 10 * s.i1 * s.m; return r(Q / P);
};
module.exports = S;
