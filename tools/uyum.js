#!/usr/bin/env node
// İçerik sürümü uyum testi (dondurulmuş). Sitede sorular saklanmaz; (kalıp id + tohum) ile yeniden
// üretilir. Kalıba kurgu ya da kavram varyantı eklenince aynı tohum başka soruya düşmesin diye
// motor içerik sürümü taşır (engine.js → CONTENT_VERSION, questions/_surum.js). Bu araç v1 modunu
// (etiketsiz eski bağlantılar, kayıtlar, öğretmen anahtarları) canlı sitenin 4 Aralık 2026 hâliyle
// (main ad6e2be) birebir karşılaştırır:
//   - her kalıp: 20 tohumda soru (3 dil: metin, şıklar, cevap), şekil ve çözüm parmak izi;
//     aynı kalıbın 0., 1., 2. sürümü (rebuildExam, tekrar eden kalıp)
//   - ~600 sınav ayarı (öğrenci, kod, sınıf, konu, zorluk, biçim, sayı, çeşitlilik, yanlış tekrarı):
//     buildExam (öğrenci bağlantısı = öğretmen anahtarı) ve rebuildExam (Hesabım, otomatik kayıt)
// Kullanım:
//   node tools/uyum.js [--sessiz]          karşılaştır (check.js de çağırır)
//     --kok <kök> başka bir kopyayı, --ref <dosya> başka bir referansı karşılaştırır (araç denemesi)
//   node tools/uyum.js --yaz <kök> [çıktı]  referansı <kök>'teki kodla üret (yalnız bir kez yapıldı;
//                                           dosyayı yeniden yazma: o zaman eski kodlar korunmaz)
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const REF = path.join(__dirname, "uyum-v1.json");
const LANGS = ["tr", "en", "de"];

// Sayfadaki (sorular.html) yükleme sırasıyla motoru ve soruları yükler: kalıp sırası buildExam'in
// kalıp seçimini etkiler, tarayıcıdakiyle aynı olmalı.
function load(root) {
  const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {}, info() {} }, Intl });
  const html = fs.readFileSync(path.join(root, "sorular.html"), "utf8");
  const srcs = [...html.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1])
    .filter((s) => ["config.js", "i18n.js", "engine.js", "figures.js"].includes(s) || s.startsWith("questions/"));
  const run = (s) => vm.runInContext(fs.readFileSync(path.join(root, s), "utf8"), ctx, { filename: s });
  for (const s of srcs) {
    run(s);
    // questions/_liste.js tarayıcıda listedeki dosyaları bu noktada sırayla yükler; burada da aynısı
    if (s === "questions/_liste.js") for (const f of ctx.QB_LISTE) run("questions/" + f);
  }
  return ctx.QB;
}

const hash = (s) => crypto.createHash("sha1").update(s).digest("base64").slice(0, 12);
const safe = (f) => { try { return String(f()); } catch (e) { return "ERR:" + e.message; } };

// Bir sorunun parmak izi: t = metin + şıklar + cevap (3 dil), f = şekil, c = çözüm adımları
function fp(QB, inst) {
  if (!inst || inst.error || inst.missing) return { t: "ERR:" + ((inst && inst.error) || "yok"), f: "", c: "" };
  const t = [], f = [], c = [];
  t.push(inst.tpl.id, JSON.stringify(inst.answer === undefined ? null : inst.answer), inst.type, String(inst.variant ?? ""));
  for (const l of LANGS) {
    t.push(safe(() => { const p = QB.renderParts(inst, l); return [p.stem, p.statements.join("¦"), p.ask].join("¦"); }));
    if (inst.choices) inst.choices.forEach((_, i) => t.push(safe(() => QB.choiceText(inst, i, l))));
    t.push(safe(() => QB.answerString(inst, l)));
    if (inst.parts) inst.parts.forEach((_, i) => {
      t.push(safe(() => QB.partText(inst, i, l)), safe(() => QB.partAnswer(inst, i, l)));
      c.push(safe(() => QB.partSolution(inst, i, l)));
    });
    f.push(safe(() => QB.figure(inst, l)));
    c.push(safe(() => QB.solutionSteps(inst, l).join("¦")));
  }
  return { t: t.join("\n"), f: f.join("\n"), c: c.join("\n") };
}
const fpAll = (QB, items) => {
  const ps = items.map((i) => fp(QB, i));
  return { t: hash(ps.map((p) => p.t).join("\n§\n")), f: hash(ps.map((p) => p.f).join("\n§\n")), c: hash(ps.map((p) => p.c).join("\n§\n")) };
};

const SEEDS = 20;
const VER = 1; // karşılaştırılan sürüm (eski motor fazladan argümanı yok sayar)

function templatePrints(QB, tpl) {
  const gen = [];
  for (let i = 0; i < SEEDS; i++) {
    let inst;
    try { inst = QB.generate(tpl, "uyum-" + i, undefined, VER); } catch (e) { inst = { error: e.message }; }
    gen.push(inst);
  }
  const g = fpAll(QB, gen);
  // Aynı kalıbın 0., 1., 2. sürümü (tekrar eden kalıp; Hesabım/otomatik kayıt yeniden üretimi)
  const find = (id) => QB.templates.find((x) => x.id === id);
  const reb = [];
  for (let j = 0; j < 2; j++) reb.push(...QB.rebuildExam([tpl.id, tpl.id, tpl.id], "uyum-r" + j, find, VER));
  return [g.t, g.f, g.c, fpAll(QB, reb).t];
}

// Deterministik sınav ayarları (yalnız --yaz sırasında üretilir, JSON'a yazılır)
function makeCombos(QB) {
  let s = 20261204;
  const rnd = () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const students = ["Ali Veli", "Ayşe Kaya", "Çağrı Şen", "Ömer İnce", "Deneme Öğrenci", "ılgın ığdır", "ZEYNEP  ÖZ", "E2E Eski"];
  const codes = ["SINAV-1", "fizik", "KOD 2026", "quiz-7", "Ödev3", "A", "9A-yazılı", "TYT deneme 4"];
  const counts = [1, 3, 5, 8, 10, 12, 13, 15, 20, 30, 44];
  const levelSets = [[], [], [1], [2], [3], [1, 2], [2, 3]];
  const formatSets = [[], [], ["test"], ["acik"]];
  const act = QB.active();
  // İlk ikisi e2e.js'te eski (etiketsiz) bağlantıyla tarayıcıda da denenir
  const out = [
    { student: "E2E Eski", code: "ESKI-E2E", count: 10, group: "10", topics: [], levels: [], formats: [] },
    { student: "E2E Eski", code: "ESKI-E2E2", count: 20, group: "9", topics: [], levels: [], formats: [] },
  ];
  for (let i = 0; i < 560; i++) {
    const group = pick(QB.GROUPS);
    const pool = QB.poolFor(group);
    const topics = [...new Set(pool.map((t) => QB.topicOf(t)))];
    const r = rnd();
    const ts = r < 0.4 ? [] : r < 0.85 ? [pick(topics)] : [...new Set([pick(topics), pick(topics)])];
    const o = { student: pick(students), code: pick(codes), count: pick(counts), group, topics: ts, levels: pick(levelSets), formats: pick(formatSets) };
    if (rnd() < 0.15) {
      // Çeşitlilik açık: görülen kalıplar + "kod#n" tohumu (app.js start)
      const seen = {};
      for (let k = 0; k < 12; k++) seen[pick(pool).id] = 1 + Math.floor(rnd() * 3);
      o.seen = seen;
      o.code += "#" + Object.values(seen).reduce((a, b) => a + b, 0);
    }
    out.push(o);
  }
  for (let i = 0; i < 50; i++) {
    // Yanlışları tekrar çöz: ids verilir (app.js ?tekrar=1)
    const ids = [...new Set(Array.from({ length: 2 + Math.floor(rnd() * 7) }, () => pick(act).id))];
    out.push({ student: pick(students), code: "TEKRAR#" + (1000 + i).toString(36), count: pick([ids.length, ids.length, 10, 13, 20]), ids });
  }
  return out;
}

function examPrints(QB, o) {
  const items = QB.buildExam(Object.assign({}, o, { ver: VER }));
  const ids = items.map((i) => i.tpl.id);
  const b = fpAll(QB, items);
  const find = (id) => QB.active().find((x) => x.id === id);
  const r = fpAll(QB, QB.rebuildExam(ids, QB.examSeed(o.student, o.code), find, VER));
  const inf = items.info || {};
  return { ids, h: [b.t, b.f, b.c, r.t], info: [inf.requested, inf.distinct, !!inf.repeated ? 1 : 0].join(","), letters: items.map((i) => (i.choices ? QB.LETTERS[i.choices.findIndex((c) => c.correct)] : "-")).join("") };
}

function write(root, outFile) {
  const QB = load(root);
  const ids = QB.templates.map((t) => t.id);
  const idx = new Map(ids.map((id, i) => [id, i]));
  const tpls = {};
  for (const tpl of QB.templates) tpls[tpl.id] = templatePrints(QB, tpl).join(" ");
  const combos = makeCombos(QB).map((o) => {
    const e = examPrints(QB, o);
    return { o, ids: e.ids.map((id) => idx.get(id)), h: e.h.join(" "), info: e.info, letters: e.letters };
  });
  const data = {
    about: "İçerik sürümü v1 (canlı main ad6e2be, 4 Aralık 2026) dondurulmuş parmak izleri. Yeniden üretme; tools/uyum.js.",
    source: "ad6e2be", seeds: SEEDS, ids, templates: tpls, combos,
  };
  // Satır başına bir kalıp / bir sınav ayarı (git farkı okunur kalsın)
  const J = JSON.stringify;
  const text = "{\n" +
    ["about", "source", "seeds"].map((k) => ` ${J(k)}: ${J(data[k])},\n`).join("") +
    ` "ids": [\n${ids.map((x) => "  " + J(x)).join(",\n")}\n ],\n` +
    ` "templates": {\n${Object.entries(tpls).map(([k, v]) => `  ${J(k)}: ${J(v)}`).join(",\n")}\n },\n` +
    ` "combos": [\n${combos.map((c) => "  " + J(c)).join(",\n")}\n ]\n}\n`;
  fs.writeFileSync(outFile, text);
  return data;
}

function run(opt = {}) {
  const errors = [];
  const ref = JSON.parse(fs.readFileSync(opt.ref || REF, "utf8"));
  const QB = opt.QB || load(opt.root || ROOT);
  const only = opt.only || null; // seçimli çalışma: yalnız bu kalıplar, sınav ayarları atlanır
  const byId = new Map(QB.templates.map((t) => [t.id, t]));
  const parts = ["metin/şık/cevap", "şekil", "çözüm", "tekrar sürümleri"];
  let tdiff = 0;
  let tn = 0;
  for (const id of ref.ids) {
    if (only && !only(id)) continue;
    tn++;
    const tpl = byId.get(id);
    if (!tpl) { errors.push(`uyum v1: '${id}' kalıbı yok (silinmiş ya da adı değişmiş; eski kodlar bozulur)`); tdiff++; continue; }
    const want = ref.templates[id].split(" ");
    const got = templatePrints(QB, tpl);
    const bad = got.map((g, i) => (g !== want[i] ? parts[i] : null)).filter(Boolean);
    if (bad.length) { tdiff++; errors.push(`uyum v1: ${id}: ${bad.join(", ")} farklı (${SEEDS} tohum)`); }
  }
  let cdiff = 0;
  (only ? [] : ref.combos).forEach((c, i) => {
    const e = examPrints(QB, c.o);
    const got = e.ids.map((id) => ref.ids.indexOf(id));
    const want = c.h.split(" ");
    const msg = [];
    if (got.join() !== c.ids.join()) msg.push("kalıp seçimi");
    if (e.info !== c.info) msg.push(`bilgi ${e.info} ≠ ${c.info}`);
    e.h.forEach((g, k) => { if (g !== want[k]) msg.push(["buildExam soruları", "şekil", "çözüm", "rebuildExam (Hesabım/otomatik kayıt)"][k]); });
    if (e.letters !== c.letters) msg.push("cevap anahtarı");
    if (msg.length) { cdiff++; if (cdiff <= 20) errors.push(`uyum v1: sınav #${i} (${JSON.stringify(c.o).slice(0, 140)}): ${msg.join(", ")}`); }
  });
  if (cdiff > 20) errors.push(`uyum v1: … toplam ${cdiff} sınav ayarı farklı`);
  const summary = `Uyum v1 (${ref.source}): ${tn} kalıp × ${SEEDS} tohum, ${tdiff} farklı` +
    (only ? " (seçim; sınav ayarları atlandı)" : `; ${ref.combos.length} sınav ayarı (buildExam + rebuildExam), ${cdiff} farklı`);
  return { errors, summary, tdiff, cdiff };
}

module.exports = { run, load, fp, makeCombos };

if (require.main === module) {
  const argv = process.argv.slice(2);
  const T0 = Date.now();
  if (argv[0] === "--yaz") {
    if (!argv[1]) { console.log("Kullanım: node tools/uyum.js --yaz <kök> [çıktı]"); process.exit(2); }
    const out = argv[2] || REF;
    const d = write(path.resolve(argv[1]), out);
    console.log(`${out}: ${d.ids.length} kalıp, ${d.combos.length} sınav ayarı, ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
    process.exit(0);
  }
  const sessiz = argv.includes("--sessiz");
  const at = (k) => (argv.indexOf(k) >= 0 ? argv[argv.indexOf(k) + 1] : null);
  const r = run({ root: at("--kok") && path.resolve(at("--kok")), ref: at("--ref") });
  for (const e of r.errors) console.log("HATA:  " + e);
  console.log(sessiz ? `uyum: ${r.errors.length} hata, ${((Date.now() - T0) / 1000).toFixed(1)} s — ${r.summary}` : r.summary);
  process.exit(r.errors.length ? 1 : 0);
}
