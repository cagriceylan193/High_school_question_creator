#!/usr/bin/env node
// Kurgu sayımı: her kalıbın kaç kurgusu (scenarios) olduğunu listeler. Sitede gösterilmez.
//   node tools/kurgu-say.js                 → tabloyu ekrana yazar
//   node tools/kurgu-say.js <dosya.txt>     → dosyanın başındaki kural bölümünü korur,
//                                             "=== SAYIM" satırından sonrasını yeniler
// Kural (kullanıcı kararı, 3 Aralık 2026): her kalıp en az 5 kurgu.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const HEDEF = 5;
const MARK = "=== SAYIM (tools/kurgu-say.js ile üretilir; elle düzenlemeyin) ===";

function loadQB() {
  const ctx = vm.createContext({ console, Intl });
  const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
  ["config.js", "i18n.js", "faq.js", "engine.js", "figures.js"].forEach(load);
  for (const f of fs.readdirSync(path.join(ROOT, "questions")).filter((f) => f.endsWith(".js")).sort()) load("questions/" + f);
  return ctx.QB;
}

function table(QB) {
  const rows = QB.active().map((t) => ({
    id: t.id,
    sinif: QB.maarifGrade(t) || "-",
    eski: t.grade || "-",
    konu: QB.topicOf(t),
    zorluk: QB.levelOf(t),
    tip: QB.kindOf(t),
    n: QB.kurguCount(t),
  }));
  rows.sort((a, b) => String(a.konu).localeCompare(String(b.konu)) || String(a.sinif).localeCompare(String(b.sinif)) || a.id.localeCompare(b.id));
  const ok = rows.filter((r) => r.n >= HEDEF).length;
  const pad = (s, w) => String(s).padEnd(w);
  const W = Math.max(...rows.map((r) => r.id.length), 6) + 2;
  const out = [];
  out.push(`Tarih: ${new Date().toISOString().slice(0, 10)}  ·  Toplam kalıp: ${rows.length}  ·  ${HEDEF}+ kurgulu: ${ok}/${rows.length}  ·  Toplam kurgu: ${rows.reduce((s, r) => s + r.n, 0)}`);
  // Konu özeti
  const byTopic = {};
  for (const r of rows) { const k = (byTopic[r.konu] = byTopic[r.konu] || { n: 0, ok: 0 }); k.n++; if (r.n >= HEDEF) k.ok++; }
  out.push("", "Konu özeti (5+ kurgulu / kalıp):");
  for (const [k, v] of Object.entries(byTopic).sort()) out.push(`  ${pad(k, 22)} ${v.ok}/${v.n}`);
  out.push("", `${pad("Kalıp", W)}${pad("Maarif", 8)}${pad("Eski", 6)}${pad("Konu", 18)}${pad("Zorluk", 8)}${pad("Tip", 12)}Kurgu`);
  for (const r of rows) out.push(`${pad(r.id, W)}${pad(r.sinif, 8)}${pad(r.eski, 6)}${pad(r.konu, 18)}${pad(r.zorluk, 8)}${pad(r.tip, 12)}${r.n}${r.n >= HEDEF ? "  ✓" : ""}`);
  return { text: out.join("\n"), ok, total: rows.length };
}

if (require.main === module) {
  const QB = loadQB();
  if (QB.problems.length) { QB.problems.forEach((p) => console.error(`HATA ${p.id}: ${p.message}`)); process.exit(1); }
  const t = table(QB);
  const file = process.argv[2];
  if (file && file.startsWith("-")) { console.error(`kurgu-say: bilinmeyen seçenek ${file} (kullanım: node tools/kurgu-say.js [çıktı-dosyası])`); process.exit(2); }
  if (!file) { console.log(t.text); process.exit(0); }
  let head = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const i = head.indexOf(MARK);
  if (i >= 0) head = head.slice(0, i);
  head = head.replace(/\s*$/, "\n\n");
  fs.writeFileSync(file, head + MARK + "\n" + t.text + "\n", "utf8");
  console.log(`${file}: ${t.ok}/${t.total} kalıp ${HEDEF}+ kurgulu`);
}

module.exports = { table };
