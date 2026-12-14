// Bağımsız çözümler — aile103 (#158, açık uçlu 9 kalıp). Kalıp formüllerini kopyalamaz: konumları kurgunun
// metnindeki anlamından yeniden kurar, işleri/yer değiştirmeleri küçük adımlarla toplar. dogruluk.js tools/solvers-*.js'i otomatik yükler.
"use strict";
const S = {};
const G = 10;

// ---- yazili-enerji-referans-duzeyi-potansiyel: E_P(y; r) = y'den r'ye inerken yer çekiminin işi (adım adım toplanır) ----
S["yazili-enerji-referans-duzeyi-potansiyel"] = { parts: (() => {
  const konum = (s) => {
    const k = s.kurgu;
    const yA = k === 2 ? -s.d : s.hA, yB = k === 3 ? -3 : k === 4 ? -s.d : s.hB;
    return { yA, yB, r1: 0, r2: s.h2 };
  };
  // yer çekiminin y1'den y2'ye giderken yaptığı iş: 1 mm'lik adımlarla
  const isG = (m, y1, y2) => { const n = Math.round(Math.abs(y2 - y1) * 1000), dy = (y2 - y1) / (n || 1); let W = 0; for (let i = 0; i < n; i++) W += -m * G * dy; return W; };
  const ep = (s, y, r) => isG(s.m, y, r); // referansa göre potansiyel enerji = oradan referansa giderken yer çekiminin işi
  return {
    0: (s) => { const c = konum(s); return ep(s, c.yA, c.r1); },
    1: (s) => { const c = konum(s); return ep(s, c.yA, c.r2); },
    2: (s) => { const c = konum(s); return ep(s, c.yB, c.r2) - ep(s, c.yA, c.r2); },
    3: (s) => { const c = konum(s); return isG(s.m, c.yA, c.yB); },
  };
})() };

module.exports = S;
