#!/usr/bin/env node
// Uzun testte kalıp/kurgu tekrarını gösterir (denetim aracı; sitede kullanılmaz).
//   node tools/kurgu-tekrar.js [konu] [zorluk] [n] [sınıf] [ad] [kod]
//   varsayılan: hareket 3 44 10 "Deneme Öğrenci" KURGU-1
// Çıktı: soru sırası (kalıp + kurgu), her kalıbın kaç kez ve kaç farklı kurguyla geldiği,
// aynı kurgunun tekrar ettiği kalıplar ve arka arkaya gelen kopya sayısı.
// Seçim (tools/_secim.js):  --id a,b*  --dosya questions/x.js  --konu k  --ornek N  --sessiz
//   --id/--dosya/--konu: sınav seçilen kalıpların konularından kurulur, tablo yalnız seçilen
//     kalıpları gösterir; konum argümanı verilmezse zorluk ve sınıf süzülmez.
//   --ornek N: N farklı öğrenci (ad, "ad 2", …) için tekrarlar; varsayılan 1.
//   --sessiz: yalnız kaçınılabilir kurgu tekrarı (farklı kurgu kalmışken aynısı gelmesi) satırları + özet.
"use strict";
const S = require("./_secim.js");

const T0 = Date.now();
const opt = S.parseArgs(process.argv.slice(2));
const { QB, fileOf } = S.loadAll();
const bad = opt.filtered ? S.unmatched(opt, QB, fileOf) : [];
if (bad.length) { bad.forEach((m) => console.log("HATA:  " + m)); process.exit(2); }
const sel = opt.filtered ? S.selector(opt, fileOf, QB) : null;
const picked = sel ? QB.templates.filter((t) => sel(t.id)) : null;

const pos = opt.rest;
const free = !!sel && !pos.length; // seçimle ve konum argümansız: zorluk/sınıf süzülmez
const [konu = "hareket", zorluk = free ? "" : "3", n = "44", sinif = free ? "" : "10", ad = "Deneme Öğrenci", kod = "KURGU-1"] = pos;
const topics = sel && !pos.length ? [...new Set(picked.map((t) => QB.topicOf(t)))] : [konu];
const students = Array.from({ length: opt.ornek || 1 }, (_, i) => (i ? `${ad} ${i + 1}` : ad));

let avoidable = 0, totalQ = 0, totalSame = 0, totalAdj = 0;
const problems = [];
for (const student of students) {
  const items = QB.buildExam({ student, code: kod, count: Number(n), topics, levels: zorluk ? [Number(zorluk)] : [], group: sinif || undefined });
  totalQ += items.length;
  const by = {};
  items.forEach((it, i) => { (by[it.tpl.id] = by[it.tpl.id] || []).push({ k: it.tpl.kurgu || (it.variant != null ? it.variant + 1 : 1), i: i + 1 }); });
  let sameKurgu = 0, adjacent = 0;
  for (const [id, list] of Object.entries(by)) {
    if (sel && !sel(id)) continue;
    const kc = QB.kurguCount(QB.templates.find((t) => t.id === id));
    const distinct = new Set(list.map((x) => x.k)).size;
    if (distinct < list.length) sameKurgu += list.length - distinct;
    if (distinct < Math.min(list.length, kc)) {
      avoidable++;
      problems.push(`${id} (${student}): ${list.length} kez, ${kc} kurgu var ama ${distinct} farklı kurgu geldi (${list.map((x) => x.k).join(",")})`);
    }
  }
  for (let i = 1; i < items.length; i++) if (items[i].tpl.id === items[i - 1].tpl.id && (!sel || sel(items[i].tpl.id))) adjacent++;
  totalSame += sameKurgu; totalAdj += adjacent;
  if (opt.sessiz) continue;

  // --- ayrıntılı çıktı (seçimsiz ve tek öğrencide eski çıktıyla birebir aynı) ---
  const head = sel ? `${topics.join(",")} · zorluk ${zorluk || "hepsi"} · ${n} soru · sınıf ${sinif || "hepsi"}` : `${konu} · zorluk ${zorluk} · ${n} soru · sınıf ${sinif}`;
  console.log(`${students.length > 1 ? student + " · " : ""}${head}: ${items.length} soru, ${JSON.stringify(items.info)}`);
  console.log(items.map((it, i) => `${i + 1}:${it.tpl.id}#${it.tpl.kurgu || (it.variant != null ? it.variant + 1 : 1)}`).join("  "));
  console.log("\nKalıp                                  kurgu  geldi  farklı kurgu  sorular");
  for (const [id, list] of Object.entries(by)) {
    if (sel && !sel(id)) continue;
    const kc = QB.kurguCount(QB.templates.find((t) => t.id === id));
    const distinct = new Set(list.map((x) => x.k)).size;
    console.log(`${id.padEnd(39)}${String(kc).padEnd(7)}${String(list.length).padEnd(7)}${String(distinct).padEnd(14)}${list.map((x) => x.i + "#" + x.k).join(" ")}`);
  }
  if (sel) for (const t of picked) if (!by[t.id]) console.log(`${t.id.padEnd(39)}(bu sınavda gelmedi)`);
  console.log(`\nAynı kurgunun tekrarı: ${sameKurgu} soru · arka arkaya aynı kalıp: ${adjacent}`);
  const pilot = sel ? [] : ["fiz-hareket-yetisme", "fiz-hareket-vt-ortalama", "yazili-hareket-grafik-model"];
  for (const id of pilot) if (by[id]) {
    const ks = by[id].map((x) => x.k);
    console.log(`${id}: ${ks.length} kez, kurgular ${ks.join(",")} → ${new Set(ks).size === ks.length ? "kurgu tekrarı yok" : "KURGU TEKRARI"}`);
  }
  if (students.length > 1) console.log("");
}
if (opt.sessiz) {
  problems.forEach((p) => console.log("UYARI: " + p));
  console.log(`kurgu-tekrar: ${sel ? picked.length + " kalıp, " : ""}${students.length} öğrenci × ${n} soru (${totalQ} soru), kaçınılabilir kurgu tekrarı ${avoidable}, aynı kurgu ${totalSame}, arka arkaya ${totalAdj}, ${S.fmtSec(Date.now() - T0)}`);
}
