#!/usr/bin/env node
// Kalıplar ARASI benzerlik denetimi (denetim aracı; sitede kullanılmaz).
// Her kalıbın her kurgusundan bir soru üretir (tr), sayıları atıp kelime 3-gram kümesini çıkarır ve
// FARKLI kalıpların kurguları arasındaki Jaccard benzerliğini ölçer. Eşiği aşan çiftler "çok benzer"
// sayılır: aynı durum, aynı istenen nicelik; yalnız sayılar ya da birkaç kelime değişmiş olabilir.
//   node tools/kalip-benzerlik.js [--id a,b*] [--dosya questions/x.js] [--esik 0.5] [--hepsi] [--sessiz]
//   --id/--dosya: yalnız seçilen kalıpları TÜM bankayla karşılaştırır (yeni kalıp yazarken kullanın).
//   seçim yoksa: tüm bankada aynı konudaki her kalıp çifti karşılaştırılır.
//   --hepsi: konu ayrımı yapmadan karşılaştır.  --esik: Jaccard eşiği (varsayılan 0,5).
// Çıkış kodu: seçimle çalışırken eşiği aşan çift varsa 1 (yeni kalıp bankadakine çok benziyor).
"use strict";
const S = require("./_secim.js");

const T0 = Date.now();
const argv = process.argv.slice(2);
const al = (ad, vars) => { const i = argv.indexOf(ad); if (i < 0) return vars; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const ESIK = Number(String(al("--esik", "0.5")).replace(",", "."));
const hepsi = argv.includes("--hepsi"); if (hepsi) argv.splice(argv.indexOf("--hepsi"), 1);
const opt = S.parseArgs(argv);
const { QB, fileOf } = S.loadAll();
const bad = opt.filtered ? S.unmatched(opt, QB, fileOf) : [];
if (bad.length) { bad.forEach((m) => console.log("HATA:  " + m)); process.exit(2); }
const sel = opt.filtered ? S.selector(opt, fileOf, QB) : null;

const plain = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&minus;/g, "-").replace(/&amp;/g, "&");
const words = (s) => plain(s).toLocaleLowerCase("tr").replace(/\d+(?:[.,]\d+)?/g, "#").replace(/[^\p{L}#\s]/gu, " ").split(/\s+/).filter(Boolean);
const grams = (w) => { const s = new Set(); for (let i = 0; i + 3 <= w.length; i++) s.add(w.slice(i, i + 3).join(" ")); return s; };
const jaccard = (a, b) => { let i = 0; const [k, b2] = a.size < b.size ? [a, b] : [b, a]; for (const x of k) if (b2.has(x)) i++; return i / (a.size + b.size - i || 1); };

// her kalıp × kurgu: 3-gram kümesi
const items = [];
for (const t of QB.templates) {
  const K = QB.kurguCount ? QB.kurguCount(t) : 1;
  for (let k = 0; k < K; k++) {
    let p;
    try { p = QB.renderParts(QB.generate(t, `benzerlik|${t.id}`, k), "tr"); } catch (e) { continue; }
    const g = grams(words(p.stem + " " + (p.statements || []).join(" ") + " " + (p.ask || "")));
    if (g.size < 4) continue; // çok kısa metin: karşılaştırma anlamsız
    items.push({ id: t.id, k: k + 1, konu: QB.topicOf ? QB.topicOf(t) : t.topic, sec: sel ? sel(t.id) : true, g });
  }
}

const pairs = [];
const byKonu = new Map();
for (const it of items) { const key = hepsi ? "*" : it.konu; if (!byKonu.has(key)) byKonu.set(key, []); byKonu.get(key).push(it); }
for (const list of byKonu.values()) {
  for (let a = 0; a < list.length; a++) {
    const A = list[a];
    for (let b = a + 1; b < list.length; b++) {
      const B = list[b];
      if (A.id === B.id) continue;
      if (sel && !A.sec && !B.sec) continue;
      const j = jaccard(A.g, B.g);
      if (j > ESIK) pairs.push({ A, B, j });
    }
  }
}
// kalıp çifti başına en yüksek değeri göster
const best = new Map();
for (const p of pairs) { const key = [p.A.id, p.B.id].sort().join(" ~ "); const o = best.get(key); if (!o || p.j > o.j) best.set(key, p); }
const rows = [...best.values()].sort((x, y) => y.j - x.j);
for (const p of rows) console.log(`BENZER ${p.j.toFixed(2).replace(".", ",")}  ${p.A.id} k${p.A.k}  ~  ${p.B.id} k${p.B.k}`);
console.log(`kalip-benzerlik: ${sel ? QB.templates.filter((t) => sel(t.id)).length + " seçili kalıp, " : ""}${items.length} kurgu, eşik ${String(ESIK).replace(".", ",")}, ${rows.length} çok benzer kalıp çifti, ${((Date.now() - T0) / 1000).toFixed(1).replace(".", ",")} s`);
process.exit(sel && rows.length ? 1 : 0);
