// Matematik · 9. sınıf histogram, çeyrekler açıklığı ve örneklem (questions/matematik-9-histogram-ceyrek-orneklem.js)
// için bağımsız çözümler: histogram sınıflarından veri listesini gerçekten üretip sıralar; ortancayı ve çeyrekleri
// sıralı listeyi ikiye bölerek okur; örneklemden evrene tahminleri orantıyla hesaplar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e6) / 1e6;
const ortanca = (a) => { const b = [...a].sort((x, y) => x - y), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; };
const ceyrek = (a) => { const b = [...a].sort((x, y) => x - y), n = b.length, alt = b.slice(0, Math.floor(n / 2)), ust = b.slice(Math.ceil(n / 2)); return [ortanca(alt), ortanca(ust)]; };
const dizi = (s, n, on = "") => { const o = [s[on + "s"]]; for (let k = 1; k < n; k++) o.push(o[k - 1] + s[on + "g" + k]); return o; };
S["mat-9-histogram-sinif"] = (s) => {
  const k = s.kurgu || 1, s0 = 10 * s.i, w = [5, 10][s.jw - 1], fr = [s.f1, s.f2, s.f3, s.f4, s.f5];
  const veri = []; fr.forEach((f, i) => { for (let j = 0; j < f; j++) veri.push({ sinif: i, alt: s0 + i * w }); });
  if (k === 1) { const sirali = veri.sort((a, b) => a.sinif - b.sinif), m = sirali[(sirali.length - 1) / 2]; return m.alt; }
  if (k === 2) { const B = s0 + s.t * w; return veri.filter((d) => d.alt + w - 1 < B).length; }
  if (k === 3) { const say = [0, 1, 2, 3, 4].map((i) => veri.filter((d) => d.sinif === i).length); return Math.max(...say) - Math.min(...say); }
  if (k === 4) return veri.filter((d) => d.sinif === 2).length;
  return r((100 * veri.filter((d) => d.sinif <= 1).length) / veri.length);
};
S["mat-9-ceyrek-acikligi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const [q1, q3] = ceyrek(dizi(s, 11)); return r(q3 - q1); }
  if (k === 2) { const v = dizi(s, 7), karisik = [v[3], v[0], v[5], v[2], v[6], v[1], v[4]], [q1, q3] = ceyrek(karisik); return r(q3 - q1); }
  if (k === 3) { const A = [s.as], B = [s.bs]; for (let j = 1; j < 7; j++) { A.push(A[j - 1] + s["ag" + j]); B.push(B[j - 1] + s["bg" + j]); } const [a1, a3] = ceyrek(A), [b1, b3] = ceyrek(B); return r(b3 - b1 - (a3 - a1)); }
  if (k === 4) { const v = dizi(s, 7); v.push(v[6] + s.e); const [q1, q3] = ceyrek(v); return r(q3 - q1); }
  const v = dizi(s, 11), [q1, q3] = ceyrek(v); return r(Math.max(...v) - Math.min(...v) - (q3 - q1));
};
S["mat-9-orneklem-evren"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r((100 * s.i * s.k) / (10 * s.jn));
  if (k === 2) return r((500 * s.i * s.d) / (10 * s.jn));
  if (k === 3) return r((20 * s.i * 5 * (s.j + 1)) / 100);
  if (k === 4) { const c = [s.r * s.k1, s.r * s.k2, s.r * s.k3], n = s.k1 + s.k2 + s.k3, T = c[0] + c[1] + c[2]; return r((n * c[0]) / T); }
  return r(10 * s.i * 10 * s.jm);
};
module.exports = S;
