// Bağımsız çözümler: questions/fizik-12-v12p2.js (#203).
// Her denge sorusu kuvvetlerin x ve y bileşenleriyle kurulur; iki bilinmeyen büyüklük 2×2 doğrusal denklem sisteminden
// (Cramer) bulunur. Sınır (en büyük / en küçük) soruları ve ters sorular ikiye bölmeyle kök aranarak çözülür; uzunlukla
// verilen düzeneklerde açılar koordinat geometrisinden hesaplanır. Kalıptaki kapalı formüller kopyalanmaz. g = 10.
"use strict";
const S = {};
const g = 10;
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
// Bilinen kuvvetler K = [[x, y], ...] ve iki bilinmeyen doğrultu u, v (birim vektör) → büyüklükler [p, q] (p·u + q·v + ΣK = 0)
const denge = (K, u, v) => {
  const bx = -K.reduce((t, k) => t + k[0], 0), by = -K.reduce((t, k) => t + k[1], 0);
  const D = u[0] * v[1] - u[1] * v[0];
  return [(bx * v[1] - by * v[0]) / D, (u[0] * by - u[1] * bx) / D];
};
const boy = (x, y) => Math.sqrt(x * x + y * y);
// soruda verilen trigonometri değerleri: 37° → (0,6; 0,8), 53° → (0,8; 0,6), 45° → (√2/2; √2/2), 30° → (0,5; 0,866)
const sc = (d) => ({ 30: [0.5, 0.866], 37: [0.6, 0.8], 45: [Math.SQRT1_2, Math.SQRT1_2], 53: [0.8, 0.6], 60: [0.866, 0.5] })[d];
// eğik düzlemdeki cisim: eğime paralel yukarı (c, s), yüzeye dik (−s, c); cos açının sinüsünden yeniden hesaplanır
const egik = (s, K) => { const c = Math.sqrt(1 - s.s * s.s); return denge(K, [c, s.s], [-s.s, c]); };

// eğik düzlem + yatay kuvvet (+x) + yüzey tepkisi
S["fiz12-vektor-egik-yatay-kuvvet-orta"] = (s) => denge([[0, -g * s.m]], [1, 0], [-s.s, s.c])[0];
// küre: ip duvardaki noktaya (sol üst: −s, c), duvar tepkisi (+x)
S["fiz12-vektor-kure-duvar-tepki-orta"] = (s) => denge([[0, -s.W]], [-s.s, s.c], [1, 0])[1];
// F1 (+x) ve F2 (ang açısında): dengeleyici = bileşkenin boyu
S["fiz12-vektor-acili-iki-kuvvet-denge-orta"] = (s) => { const a = (s.ang * Math.PI) / 180; return boy(s.F1 + s.F2 * Math.cos(a), s.F2 * Math.sin(a)); };
// iki eğik düzlem, tepede makara: soldaki cismin ip gerilmesi sağdaki cismi dengeler
S["fiz12-vektor-iki-egik-duzlem-kutle-orta"] = (s) => {
  const [sl, cl] = sc(s.dL), [sr, cr] = sc(s.dR);
  const T = denge([[0, -g * s.m1]], [cl, sl], [-sl, cl])[0];
  return kok((m) => denge([[0, -g * m]], [-cr, sr], [sr, cr])[0] - T, 0, 1e6);
};
// eğik düzlem + makara + asılı yük (k1–3: M, k4–5: m)
S["fiz12-vektor-egik-makara-asili-orta"] = (s) => (s.kurgu <= 3 ? egik(s, [[0, -g * s.m]])[0] / g : kok((m) => egik(s, [[0, -g * m]])[0] - g * s.M, 0, 1e6));
// eşit iki ip, açıklık D, ip boyu L: geometri → birim vektörler
S["fiz12-vektor-ip-uzunluk-gerilme-orta"] = (s) => { const x = s.D / 2, h = Math.sqrt(s.L * s.L - x * x); return denge([[0, -s.W]], [-x / s.L, h / s.L], [x / s.L, h / s.L])[0]; };
// ağırlık + yatay F: ip kuvveti ikisinin toplamının tersi
S["fiz12-vektor-yatay-cekme-ip-gerilme-orta"] = (s) => boy(-s.F, s.W);
// dik iki ip: gerilmelerin vektör toplamı ağırlığa eşit
S["fiz12-vektor-dik-ip-kutle-orta"] = (s) => { const [a, b] = sc(s.aL), [c, d] = sc(s.aR); return boy(-s.T1 * a + s.T2 * c, s.T1 * b + s.T2 * d) / g; };
// kareli düzlem: üç kuvvetin toplamının tersi
S["fiz12-vektor-izgara-dort-kuvvet-orta"] = (s) => s.k * boy(s.a1 + s.a2 + s.a3, s.b1 + s.b2 + s.b3);
// eğik düzlemde duran cisim: statik sürtünme eğime paralel yukarı
S["fiz12-vektor-egik-statik-surtunme-orta"] = (s) => egik(s, [[0, -g * s.m]])[0];

// kaymayı önleyen en küçük eğime paralel kuvvet: en büyük statik sürtünme yukarı
S["fiz12-vektor-egik-kayma-onleme-zor"] = (s) => {
  const N = egik(s, [[0, -g * s.m]])[1], f = s.mu * N, c = Math.sqrt(1 - s.s * s.s);
  return egik(s, [[0, -g * s.m], [f * c, f * s.s]])[0];
};
// yatay zeminde eğik iple çekme: kaymanın başladığı kuvvet (kök)
S["fiz12-vektor-egik-ip-kayma-esigi-zor"] = (s) => kok((F) => {
  const N = g * s.m - F * s.s; // düşey denge
  return F * s.c - s.mu * N;
}, 0, 1e6);
// iki düğüm: P'de yatay gerilme, Q'da ağırlık
S["fiz12-vektor-iki-dugum-denge-zor"] = (s) => {
  const [s1, c1] = sc(s.d1), [s2, c2] = sc(s.d2);
  const H = denge([[0, -s.W1]], [-s1, c1], [1, 0])[1];
  return denge([[-H, 0]], [s2, c2], [0, -1])[1];
};
// V oluk: iki yüzey normali (sol yüz: sin, cos; sağ yüz: −sin, cos)
S["fiz12-vektor-v-oluk-tepki-zor"] = (s) => { const [sl, cl] = sc(s.dL), [sr, cr] = sc(s.dR); return denge([[0, -s.W]], [sl, cl], [-sr, cr])[0]; };
// sürtünmeli eğik düzlem + makara: k1–3 en büyük (sürtünme aşağı), k4–5 en küçük (sürtünme yukarı)
S["fiz12-vektor-egik-makara-surtunme-zor"] = (s) => {
  const N = egik(s, [[0, -g * s.m]])[1], f = s.mu * N * (s.kurgu <= 3 ? -1 : 1), c = Math.sqrt(1 - s.s * s.s);
  return egik(s, [[0, -g * s.m], [f * c, f * s.s]])[0] / g;
};
// küre: bağlantı noktası–merkez uzaklığı L + R, merkezin duvara uzaklığı R
S["fiz12-vektor-kure-duvar-ip-boyu-zor"] = (s) => { const d = s.L + s.R, x = s.R, y = Math.sqrt(d * d - x * x); return denge([[0, -s.W]], [-x / d, y / d], [1, 0])[0]; };
// uzunluklarla verilen iki ip: düğümün koordinatı
S["fiz12-vektor-ip-uzunluk-dik-zor"] = (s) => {
  const x = (s.a * s.a - s.b * s.b + s.D * s.D) / (2 * s.D), y = Math.sqrt(s.a * s.a - x * x);
  return denge([[0, -s.W]], [-x / s.a, y / s.a], [(s.D - x) / s.b, y / s.b])[0];
};
// iki ipin dayanımı: her ip için sınır ağırlık (kök), küçüğü
S["fiz12-vektor-yatay-egik-dayanim-zor"] = (s) => {
  const T = (W) => denge([[0, -W]], [-1, 0], [s.s, s.c]);
  return Math.min(kok((W) => T(W)[0] - s.Th, 0, 1e6), kok((W) => T(W)[1] - s.Ts, 0, 1e6));
};
// ip boyu ve yatay sapmadan geometri, sonra yatay kuvvet
S["fiz12-vektor-sapma-yatay-kuvvet-zor"] = (s) => { const h = Math.sqrt(s.L * s.L - s.d * s.d); return denge([[0, -s.W]], [-s.d / s.L, h / s.L], [1, 0])[1]; };

module.exports = S;
