#!/usr/bin/env node
// Uzun testte kalıp/kurgu tekrarını gösterir (denetim aracı; sitede kullanılmaz).
//   node tools/kurgu-tekrar.js [konu] [zorluk] [n] [sınıf] [ad] [kod]
//   varsayılan: hareket 3 44 10 "Deneme Öğrenci" KURGU-1
// Çıktı: soru sırası (kalıp + kurgu), her kalıbın kaç kez ve kaç farklı kurguyla geldiği,
// aynı kurgunun tekrar ettiği kalıplar ve arka arkaya gelen kopya sayısı.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const ctx = vm.createContext({ console, Intl });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
["config.js", "i18n.js", "faq.js", "engine.js", "figures.js"].forEach(load);
for (const f of fs.readdirSync(path.join(ROOT, "questions")).filter((f) => f.endsWith(".js")).sort()) load("questions/" + f);
const QB = ctx.QB;

const [konu = "hareket", zorluk = "3", n = "44", sinif = "10", ad = "Deneme Öğrenci", kod = "KURGU-1"] = process.argv.slice(2);
const items = QB.buildExam({ student: ad, code: kod, count: Number(n), topics: [konu], levels: zorluk ? [Number(zorluk)] : [], group: sinif || undefined });
console.log(`${konu} · zorluk ${zorluk} · ${n} soru · sınıf ${sinif}: ${items.length} soru, ${JSON.stringify(items.info)}`);
console.log(items.map((it, i) => `${i + 1}:${it.tpl.id}#${it.tpl.kurgu || (it.variant != null ? it.variant + 1 : 1)}`).join("  "));
const by = {};
items.forEach((it, i) => { (by[it.tpl.id] = by[it.tpl.id] || []).push({ k: it.tpl.kurgu || (it.variant != null ? it.variant + 1 : 1), i: i + 1 }); });
let sameKurgu = 0, adjacent = 0;
console.log("\nKalıp                                  kurgu  geldi  farklı kurgu  sorular");
for (const [id, list] of Object.entries(by)) {
  const n = QB.kurguCount(QB.templates.find((t) => t.id === id));
  const distinct = new Set(list.map((x) => x.k)).size;
  if (distinct < list.length) sameKurgu += list.length - distinct;
  console.log(`${id.padEnd(39)}${String(n).padEnd(7)}${String(list.length).padEnd(7)}${String(distinct).padEnd(14)}${list.map((x) => x.i + "#" + x.k).join(" ")}`);
}
for (let i = 1; i < items.length; i++) if (items[i].tpl.id === items[i - 1].tpl.id) adjacent++;
console.log(`\nAynı kurgunun tekrarı: ${sameKurgu} soru · arka arkaya aynı kalıp: ${adjacent}`);
const pilot = ["fiz-hareket-yetisme", "fiz-hareket-vt-ortalama", "yazili-hareket-grafik-model"];
for (const id of pilot) if (by[id]) {
  const ks = by[id].map((x) => x.k);
  console.log(`${id}: ${ks.length} kez, kurgular ${ks.join(",")} → ${new Set(ks).size === ks.length ? "kurgu tekrarı yok" : "KURGU TEKRARI"}`);
}
