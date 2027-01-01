// Matematik · questions/matematik-11-cokgen-yorum.js için bağımsız çözümler: kenar ve köşegenler tek tek sayılır,
// açılar düzgün çokgenin köşe noktalarından ölçülür, bilinmeyenler taranır.
"use strict";
const S = {};
const E = 1e-7;
const reg = (n) => Array.from({ length: n }, (_, i) => [Math.cos((2 * Math.PI * i) / n), Math.sin((2 * Math.PI * i) / n)]);
const aci = (p, a, b) => { const u = [a[0] - p[0], a[1] - p[1]], w = [b[0] - p[0], b[1] - p[1]]; return (Math.acos(Math.max(-1, Math.min(1, (u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)))) * 180) / Math.PI; };
const ic = (n) => { const l = reg(n); return aci(l[1], l[0], l[2]); };
const kose = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) c++; return c; };
// dışbükey n-genin üçgenlere ayrılmasından açı toplamı
const toplam = (n) => { let t = 0; for (let i = 1; i + 1 < n; i++) t += 180; return t; };
const bul = (a, b, k) => { for (let i = a; i <= b; i++) if (k(i)) return i; return NaN; };
const say = (a, b, k) => { let c = 0; for (let i = a; i <= b; i++) if (k(i)) c++; return c; };
const duzgunMu = (e) => bul(3, 400, (n) => Math.abs(180 - ic(n) - e) < E);

S["mat-11-cokgen-yorum-kolay"] = (s) => {
  if (s.kurgu === 1) return bul(3, 100, (n) => toplam(n) - toplam(s.a) === 180 * s.k);
  if (s.kurgu === 2) return [s.e1, s.b, s.e2].map(duzgunMu).filter((n) => !Number.isNaN(n)).reduce((t, n) => t + n, 0);
  if (s.kurgu === 3) { const n = bul(3, 100, (k) => kose(k + 1) - kose(k) === s.d); return kose(n + 1); }
  if (s.kurgu === 4) { const l = reg(s.n), u = new Set(); for (let j = 2; j <= s.n - 2; j++) u.add(Math.hypot(l[j][0] - 1, l[j][1]).toFixed(7)); return u.size; }
  return bul(3, 100, (n) => Math.abs(toplam(n) - s.W) < 60);
};
S["mat-11-cokgen-yorum-orta"] = (s) => {
  if (s.kurgu === 1) {
    const satir = [s.a, s.b, s.c].map((n, i) => { const h = [n, toplam(n), kose(n)]; if (i === s.r - 1) h[s.t === 1 ? 2 : s.t === 2 ? 1 : 0] = s.Y; return h; });
    for (const [n, t, d] of satir) {
      const uyan = [bul(3, 200, (k) => k === n && toplam(k) === t), bul(3, 200, (k) => k === n && kose(k) === d), bul(3, 200, (k) => toplam(k) === t && kose(k) === d)];
      if (!Number.isNaN(uyan[0]) && !Number.isNaN(uyan[1])) continue;
      if (!Number.isNaN(uyan[0])) return kose(n);
      if (!Number.isNaN(uyan[1])) return toplam(n);
      return uyan[2];
    }
    return NaN;
  }
  if (s.kurgu === 2) return bul(3, 1000, (n) => ic(n) >= ic(s.m) + s.g - 1e-6);
  if (s.kurgu === 3) {
    let en = NaN;
    for (let n = s.k + 1; n <= 200; n++) { const kalan = toplam(n) - s.k * s.a, r = n - s.k; if (kalan / r < s.b - 1e-9 && kalan / r > 0) en = n; }
    return en;
  }
  if (s.kurgu === 4) return bul(3, 200, (n) => kose(n + s.j) - kose(n) === s.D);
  return say(3, 360, (n) => { const a = ic(n); return Math.abs(a - Math.round(a)) < 1e-6 && a > s.A && a < s.B; });
};
S["mat-11-cokgen-yorum-zor"] = (s) => {
  if (s.kurgu === 1) { for (let m = 3; m < s.S / 2 + 1; m++) { const n = s.S - m; if (n > m && Math.abs(ic(n) - ic(m) - s.d) < 1e-6) return kose(n); } return NaN; }
  if (s.kurgu === 2) { let t = 0; for (let n = 3; n <= 120; n++) if (kose(n) > s.P && kose(n) < s.Q && Math.abs(ic(n) - Math.round(ic(n))) < 1e-6) t += n; return t; }
  if (s.kurgu === 3) { const n = bul(5, 200, (k) => { const l = reg(k); return Math.abs(aci(l[0], l[2], l[k - 2]) - s.A) < 1e-6; }); const l = reg(n); const kenar = Math.hypot(l[1][0] - 1, l[1][1]); let c = 0; for (let i = 0; i < n; i++) c += (Math.hypot(l[(i + 1) % n][0] - l[i][0], l[(i + 1) % n][1] - l[i][1]) / kenar) * s.a; return Math.round(c * 1e6) / 1e6; }
  if (s.kurgu === 4) {
    const n = bul(4, 200, (k) => { const l = reg(k); return s.q <= k && Math.abs(l[s.u - 1][0] + l[s.q - 1][0]) < E && Math.abs(l[s.u - 1][1] + l[s.q - 1][1]) < E; });
    const l = reg(n); let c = 0;
    for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; if (Math.hypot(l[i][0] + l[j][0], l[i][1] + l[j][1]) > 1e-6) c++; }
    return c;
  }
  return say(s.p + 1, 400, (n) => { const x = (toplam(n) - s.p * s.a) / (n - s.p); return x > s.b + 1e-9 && x < s.c - 1e-9; });
};
const yazi = (s) => {
  if (s.kurgu === 1) { const n = duzgunMu(s.e); return [n, ic(2 * n), bul(3, 400, (k) => ic(k) > s.t + 1e-6)]; }
  if (s.kurgu === 2) { const L = bul(3, 100, (k) => say(1, k - 2, () => true) === s.T); return [kose(s.a), kose(L), kose(L + 1) - kose(L)]; }
  if (s.kurgu === 3) { const n = bul(3, 400, (k) => ic(k) > s.a + 1e-6); return [180 - s.a, n, kose(n)]; }
  if (s.kurgu === 4) {
    const T = toplam(s.n); let enb = 0, enk = NaN;
    for (let x = s.m; x < 180; x++) {
      const k = T - x, r = s.n - 1;
      // kalan r açı [m, 179] aralığında olabiliyorsa x bir açı olabilir; hepsi x'i geçmiyorsa x en büyük açı olabilir
      if (k >= r * s.m && k <= r * 179) enb = x;
      if (Number.isNaN(enk) && k >= r * s.m && k <= r * x) enk = x;
    }
    return [T, enb, enk];
  }
  return [kose(s.n), kose(s.n) - kose(s.n - 1), say(0, s.n - 2, (j) => j > 1 && j < s.n - 2)];
};
S["yazili-mat-11-cokgen-yorum"] = { parts: { 0: (s) => yazi(s)[0], 1: (s) => yazi(s)[1], 2: (s) => yazi(s)[2] } };
module.exports = S;
