#!/usr/bin/env node
// Şekil imzası (denetim aracı; sitede kullanılmaz): her kalıbın her kurgusu için N tohumda şekil SVG'sini
// (v2, istenirse v1) kaydeder ya da kayıtla bayt bayt karşılaştırır. figures.js'te yeniden düzenleme
// (sahne kütüphanesine taşıma) yapılırken davranışın değişmediğini göstermek için.
// Kullanım:
//   node tools/sekil-imza.js --kaydet <dosya.json> [--ornek N=3] [--dil tr] [--id/--dosya/--konu]
//   node tools/sekil-imza.js --karsilastir <dosya.json> [aynı seçimler]   → fark varsa çıkış kodu 1
"use strict";
const fs = require("fs");
const S = require("./_secim.js");

const opt = S.parseArgs(process.argv.slice(2));
const arg = (k) => { const i = opt.rest.indexOf(k); return i >= 0 ? opt.rest[i + 1] : null; };
const kayit = arg("--kaydet"), karsi = arg("--karsilastir");
const DIL = (arg("--dil") || "tr").split(",");
const N = opt.ornek || 3;
if (!kayit && !karsi) { console.log("kullanım: --kaydet <json> | --karsilastir <json>"); process.exit(2); }

const { QB, fileOf } = S.loadAll();
const sel = S.selector(opt, fileOf, QB);
const out = {};
let hata = 0;
for (const tpl of QB.templates.filter((t) => sel(t.id))) {
  const nk = Array.isArray(tpl.scenarios) ? tpl.scenarios.length : 1;
  for (const ver of [1, 2]) {
    const kler = ver === 1 ? [null] : [...Array(nk).keys()];
    for (const k of kler) for (let s = 0; s < N; s++) for (const lang of DIL) {
      const key = `${tpl.id}|v${ver}|k${k == null ? "-" : k + 1}|${s}|${lang}`;
      try {
        const inst = QB.generate(tpl, `imza|${tpl.id}|${s}`, k, ver);
        const svg = QB.figure(inst, lang);
        if (svg) out[key] = svg;
      } catch (e) { out[key] = "HATA: " + e.message; hata++; }
    }
  }
}
const n = Object.keys(out).length;
if (kayit) {
  fs.writeFileSync(kayit, JSON.stringify(out));
  console.log(`imza: ${n} şekil kaydedildi (${hata} hata) → ${kayit}`);
  process.exit(0);
}
const eski = JSON.parse(fs.readFileSync(karsi, "utf8"));
const anahtar = new Set([...Object.keys(eski), ...Object.keys(out)]);
const fark = [];
for (const k of anahtar) if (eski[k] !== out[k]) fark.push(k);
for (const k of fark.slice(0, 20)) {
  const a = eski[k] || "", b = out[k] || "";
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  console.log(`FARK ${k}\n  eski: …${a.slice(Math.max(0, i - 60), i + 80)}\n  yeni: …${b.slice(Math.max(0, i - 60), i + 80)}`);
}
console.log(`imza: ${n} şekil, ${fark.length} farklı` + (fark.length ? ` (kalıplar: ${[...new Set(fark.map((k) => k.split("|")[0]))].slice(0, 30).join(", ")})` : ""));
process.exit(fark.length ? 1 : 0);
