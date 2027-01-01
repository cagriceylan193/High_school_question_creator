// Matematik · questions/matematik-11-cokgen-zincir.js için bağımsız çözümler: çokgenler noktalarla kurulur,
// köşeler kesilir, kenar ve köşegenler tek tek sayılır, açılar noktalardan ölçülür; bilinmeyenler taranır.
"use strict";
const S = {};
const reg = (n, s = 1) => { const r = s / (2 * Math.sin(Math.PI / n)); return Array.from({ length: n }, (_, i) => [r * Math.cos((2 * Math.PI * i) / n), r * Math.sin((2 * Math.PI * i) / n)]); };
const ara = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cevre = (l) => l.reduce((t, p, i) => t + uz(p, l[(i + 1) % l.length]), 0);
const ic = (l, i) => { const p = l[i], a = l[(i + l.length - 1) % l.length], b = l[(i + 1) % l.length], u = [a[0] - p[0], a[1] - p[1]], w = [b[0] - p[0], b[1] - p[1]]; let t = (Math.atan2(w[0] * u[1] - w[1] * u[0], w[0] * u[0] + w[1] * u[1]) * 180) / Math.PI; return t < 0 ? t + 360 : t; };
const toplam = (l) => l.reduce((t, _, i) => t + ic(l, i), 0);
const kose = (l) => { let n = 0; for (let i = 0; i < l.length; i++) for (let j = i + 2; j < l.length; j++) if (!(i === 0 && j === l.length - 1)) n++; return n; };
const kes = (l, hangi, t = 0.3) => l.flatMap((p, i) => (hangi(i) ? [ara(p, l[(i + l.length - 1) % l.length], t), ara(p, l[(i + 1) % l.length], t)] : [p]));
const yuv = (x) => Math.round(x * 1e6) / 1e6;
const bul = (a, b, k) => { for (let i = a; i <= b; i++) if (k(i)) return i; return NaN; };
// kenarı s olan düzgün n ve m genlerin ortak kenar boyunca birleşimi (saat yönünün tersine köşe listesi)
const birlesim = (n, m, s) => {
  const cok = (k, yon) => { const l = [[0, 0]]; for (let i = 0; i < k - 1; i++) { const p = l[i], a = (2 * Math.PI * i) / k; l.push([p[0] + s * Math.cos(a), p[1] + yon * s * Math.sin(a)]); } return l; };
  const u = cok(n, 1), a = cok(m, -1);
  // üsttekinde (0,0)→(s,0) ortak kenar atlanır: B'den A'ya üstten, A'dan B'ye alttan
  return [...u.slice(1), u[0], ...a.slice(2).reverse()];
};
const dis = (e) => bul(3, 400, (n) => Math.abs(180 - ic(reg(n), 0) - e) < 1e-6);

S["mat-11-cokgen-zincir-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(toplam(reg(dis(s.e) + s.k)));
  if (s.kurgu === 2) return yuv(toplam(kes(reg(s.n), (i) => i < s.k, 0.3)));
  if (s.kurgu === 3) return yuv(cevre(birlesim(s.n, dis(s.e), s.a)));
  if (s.kurgu === 4) { const tel = cevre(reg(s.n, s.a)); const m = bul(3, 100, (k) => Math.abs(cevre(reg(k, s.b)) - tel) < 1e-6); return yuv(ic(reg(m), 0)); }
  const n = bul(3, 100, (k) => k - 1 - 2 === s.d && reg(k).filter((_, j) => j > 1 && j < k - 1).length === s.d); return yuv(cevre(reg(n, s.a)));
};
S["mat-11-cokgen-zincir-orta"] = (s) => {
  if (s.kurgu === 1) { const n = bul(3, 100, (k) => kose(reg(k)) === s.D); return yuv(ic(reg(n + s.k), 0)); }
  if (s.kurgu === 2) { const n = bul(3, 100, (k) => Math.abs(toplam(kes(reg(k), () => true)) - s.S) < 1e-6); return kose(reg(n)); }
  if (s.kurgu === 3) { const n = bul(5, 100, (k) => { for (let d = 2; d <= k - 2; d++) { const l = reg(k), x = l.slice(0, d + 1), y = [...l.slice(d), l[0]]; if (Math.abs(toplam(x) - s.A) < 1e-6 && Math.abs(toplam(y) - s.B) < 1e-6) return true; } return false; }); return yuv(ic(reg(n), 0)); }
  if (s.kurgu === 4) { let l = reg(s.n), a = 0; while (toplam(l) < s.S - 1e-3 && a < 12) { l = kes(l, () => true, 0.25); a++; } return Math.abs(toplam(l) - s.S) < 1e-3 ? a : NaN; }
  const n = bul(3, 500, (k) => Math.abs(ic(reg(k), 0) - s.t * (180 - ic(reg(k), 0))) < 1e-6);
  return kose(reg(n).filter((_, i) => i % 2 === 0));
};
S["mat-11-cokgen-zincir-zor"] = (s) => {
  if (s.kurgu === 1) { let m = s.n, a = 0; while (ic(reg(m), 0) <= s.th + 1e-9 && a < 15) { m = kes(reg(m), () => true).length; a++; } return a; }
  if (s.kurgu === 2) { const n = bul(4, 100, (k) => { const l = reg(k); return kose(kes(l, (i) => i === 0 || i === 2)) - kose(l) === s.k; }); return yuv(toplam(kes(reg(n), (i) => i === 0 || i === 2))); }
  if (s.kurgu === 3) { const n = bul(3, 100, (k) => kose(reg(k + s.k)) - kose(reg(k)) === s.D); return yuv(toplam(reg(n)) + toplam(reg(n + s.k))); }
  if (s.kurgu === 4) { const n = bul(5, 100, (k) => { const l = birlesim(k, k, 1); return l.some((_, i) => Math.abs(ic(l, i) - s.r) < 1e-6); }); return yuv(cevre(birlesim(n, n, s.a))); }
  const n = bul(3, 100, (k) => Math.abs(toplam(reg(k)) - s.S) < 1e-6); return yuv(toplam(reg(kose(reg(n)))));
};
S["yazili-mat-11-cokgen-zincir"] = (s) => {
  if (s.kurgu === 1) {
    // her kesimde ilk köşe kesilir
    const yap = (k) => { let l = reg(s.n); for (let i = 0; i < k; i++) l = kes(l, (j) => j === 0, 0.2); return l; };
    return [yap(s.k).length, yuv(toplam(yap(s.k))), bul(0, 60, (k) => yap(k).length - 3 === s.d)];
  }
  if (s.kurgu === 2) { const tel = cevre(reg(s.n, s.a)); let a = 0, b = 100; for (let i = 0; i < 80; i++) { const o = (a + b) / 2; if (cevre(reg(s.m, o)) < tel) a = o; else b = o; } return [yuv(tel), yuv(a), yuv(ic(reg(s.m), 0) - ic(reg(s.n), 0))]; }
  if (s.kurgu === 3) { const n = bul(3, 100, (k) => Math.abs((k - 1) * s.al + s.be - toplam(reg(k))) < 1e-6); return [n, kose(reg(n)), yuv(toplam(kes(reg(n), (i) => i === 0)))]; }
  if (s.kurgu === 4) { const n = bul(3, 100, (k) => { let u = 0; for (let j = 1; j + 1 < k; j++) u++; return u === s.t; }); return [n, kose(reg(n)), yuv(toplam(reg(n).filter((_, i) => i !== 1)))]; }
  // altıgen sırasının kenarları sayılır: iki altıgende geçen kenar dışarıda kalmaz
  const say = new Map(), r3 = Math.sqrt(3), ad = (p) => p.map((x) => Math.round(x * 1000)).join(":");
  for (let i = 0; i < s.k; i++) { const h = Array.from({ length: 6 }, (_, j) => [i * r3 * s.a + s.a * Math.cos(((30 + 60 * j) * Math.PI) / 180), s.a * Math.sin(((30 + 60 * j) * Math.PI) / 180)]); h.forEach((p, j) => { const q = h[(j + 1) % 6], key = [ad(p), ad(q)].sort().join("|"); say.set(key, say.has(key) ? null : uz(p, q)); }); }
  const dis_ = [...say.values()].filter((x) => x !== null);
  return [dis_.length, (dis_.length - 2) * 180, yuv(dis_.reduce((t, x) => t + x, 0))];
};
module.exports = S;
