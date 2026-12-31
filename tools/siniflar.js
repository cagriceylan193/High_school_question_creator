#!/usr/bin/env node
// Sınıfa göre yükleme haritası (siniflar.js) ve denetimi.
// Sorular sayfası (sorular.html) yalnız seçilen sınıfın/sınavın soru dosyalarını indirir; hangi dosyanın
// hangi gruba (9, 10, 11, 12, tyt, ayt) kalıp verdiği kökteki siniflar.js'te yazılıdır.
//   node tools/siniflar.js --yaz     haritayı yeniden üret (kalıp eklenince/taşınınca; check.js söyler)
//   node tools/siniflar.js           denetle (check.js de çağırır)
// Haritada olmayan dosya her grupta yüklenir (güvenli varsayılan; yalnız indirme büyür). Kalıbı olmayan ya da
// hiçbir gruba girmeyen dosya "*" (her zaman) yazılır: başka dosyaların kullandığı yardımcıları tanımlayabilir.
// Ders: dosya adının başı dersi söyler ("matematik-…" matematik, "fizik…" fizik); sayfa yalnız seçili dersin
// dosyalarını indirir. Bu yüzden ders adıyla başlayan dosyada yalnız o dersin kalıbı olur (denetlenir).
// Denetim: (1) her dosyanın kalıpları haritadaki gruplarına ve adındaki derse uyar; (2) her ders × grup için
// yalnız o dosyalar yüklenince havuz, sorular ve sınavlar tüm dosyalar yüklendiğindekiyle birebir aynıdır.
// Ana sayfa (konular.js, --yaz üretir): konu kartları ve bağlantıları, canlı örneğin dosyaları; ana sayfa böylece
// soru bankasını indirmeden açılır.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "siniflar.js");
const OUT_ANA = path.join(ROOT, "konular.js");
// Dosyanın dersi adından (questions/_liste.js'teki sinifaGore ile aynı kural); ders adıyla başlamıyorsa null (her ders)
function dersOf(f, SUBJECTS) {
  const m = /^([a-zçğıöşü]+)[-.]/.exec(f);
  return m && SUBJECTS.includes(m[1]) ? m[1] : null;
}

// sorular.html sırasıyla motor + liste; dosya: true → yükle (yoksa hepsi)
function load(root, want) {
  const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {}, info() {} }, Intl });
  const run = (s) => vm.runInContext(fs.readFileSync(path.join(root, s), "utf8"), ctx, { filename: s });
  ["config.js", "i18n.js", "engine.js", "figures.js", "questions/_liste.js"].forEach(run);
  const fileOf = new Map();
  for (const f of ctx.QB_LISTE) {
    if (want && !want(f)) continue;
    const t0 = ctx.QB.templates.length;
    run("questions/" + f);
    for (const t of ctx.QB.templates.slice(t0)) fileOf.set(t.id, f);
  }
  return { QB: ctx.QB, LISTE: ctx.QB_LISTE, fileOf, ctx };
}

// Tam yüklemeden harita: dosya → gruplar ("*" = her zaman)
function compute(root) {
  const { QB, LISTE, fileOf } = load(root);
  const groups = new Map(LISTE.map((f) => [f, new Set()]));
  for (const g of QB.GROUPS) for (const t of QB.poolFor(g, "*")) groups.get(fileOf.get(t.id)).add(g);
  const map = {};
  for (const f of LISTE) {
    const s = groups.get(f);
    map[f] = s.size ? QB.GROUPS.filter((g) => s.has(g)).join(" ") : "*";
  }
  return map;
}

function text(map) {
  const lines = Object.entries(map).map(([f, g]) => `    ${JSON.stringify(f)}: ${JSON.stringify(g)},`);
  return `// Sınıfa göre yükleme haritası: soru dosyası → kalıp verdiği gruplar ("*" = her zaman yüklenir).
// ELLE DÜZENLEME: node tools/siniflar.js --yaz üretir; check.js doğruluğunu denetler.
// Haritada olmayan dosya her grupta yüklenir. Kullanan: questions/_liste.js (data-sinif, sorular.html).
(function (g) {
  "use strict";
  g.QB_SINIF = {
${lines.join("\n")}
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
`;
}

function readMap(root) {
  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(root, "siniflar.js"), "utf8"), ctx);
  return ctx.QB_SINIF || {};
}

const LANGS = ["tr", "en", "de"];
function sig(QB, items) {
  const uyum = require("./uyum.js");
  return items.map((i) => { const p = uyum.fp(QB, i); return [p.t, p.f, p.c].join("\n"); }).join("\n§\n");
}

// Bir grubun yalnız kendi dosyalarıyla yüklenmiş hâli tam yüklemeyle aynı mı?
function compareGroup(full, map, g, errors, seeds, subj) {
  const S = full.QB.SUBJECTS;
  const need = (f) => !(f in map) || map[f] === "*" || (map[f].split(" ").includes(g) && (!dersOf(f, S) || dersOf(f, S) === subj));
  const sub = load(ROOT, need);
  if (sub.QB.problems.length) errors.push(`siniflar: ${g} grubu (${subj}) tek başına yüklenince ${sub.QB.problems.length} kalıp reddedildi (ilk: ${sub.QB.problems[0].id}: ${sub.QB.problems[0].message})`);
  const a = full.QB.poolFor(g, subj).map((t) => t.id), b = sub.QB.poolFor(g, subj).map((t) => t.id);
  if (a.join() !== b.join()) {
    const eksik = a.filter((id) => !b.includes(id));
    errors.push(`siniflar: ${g} grubunun (${subj}) havuzu tek başına yüklenince farklı (${a.length} ↔ ${b.length}; eksik ilk: ${eksik.slice(0, 3).join(", ")}). node tools/siniflar.js --yaz`);
    return;
  }
  const byId = (QB) => new Map(QB.templates.map((t) => [t.id, t]));
  const fm = byId(full.QB), sm = byId(sub.QB);
  for (const id of a) {
    for (const ver of [1, full.QB.CONTENT_VERSION]) {
      for (let i = 0; i < seeds; i++) {
        const gen = (QB, m) => { try { return QB.generate(m.get(id), "sinif-" + i, undefined, ver); } catch (e) { return { error: e.message }; } };
        if (sig(full.QB, [gen(full.QB, fm)]) !== sig(sub.QB, [gen(sub.QB, sm)])) {
          errors.push(`siniflar: ${id} (${g} grubu, v${ver}, tohum ${i}) yalnız grubun dosyaları yüklenince farklı soru üretiyor (başka dosyadaki bir yardımcıya bağlı olabilir)`);
          return;
        }
      }
    }
  }
  // Sınavlar: birkaç ayar × iki sürüm
  {
  const topics = [...new Set(full.QB.poolFor(g, subj).map((t) => full.QB.topicOf(t)))];
  const sets = [
    { count: 10 }, { count: 30 }, { count: 44, levels: [2] }, { count: 8, topics: topics.slice(0, 1) },
    { count: 15, formats: ["test"] }, { count: 13, topics: topics.slice(1, 3), levels: [1, 3] },
  ];
  for (const ver of [1, full.QB.CONTENT_VERSION]) {
    sets.forEach((s, k) => {
      const o = Object.assign({ student: "Sınıf Deneme", code: "SINIF-" + k, group: g, ver, topics: [], levels: [], formats: [], subjects: [subj] }, s);
      const x = full.QB.buildExam(Object.assign({}, o)), y = sub.QB.buildExam(Object.assign({}, o));
      if (x.map((i) => i.tpl.id).join() !== y.map((i) => i.tpl.id).join() || sig(full.QB, x) !== sig(sub.QB, y)) {
        errors.push(`siniflar: ${g} grubu (${subj}), v${ver}, ${k + 1}. sınav ayarı yalnız grubun dosyalarıyla farklı çıkıyor`);
      }
    });
  }
  }
}

// Tarayıcıdaki gibi sırayla: gruplar birer birer (ters sırada) eklenir, her adımdan sonra kalıplar liste
// sırasına dizilir (questions/_liste.js, sinifaGore). Her adımda yüklü grupların havuzu, sonda tüm kalıp
// sırası tam yüklemeyle aynı olmalı.
function zincir(full, map, errors) {
  const ctx = vm.createContext({ console: { log() {}, warn() {}, error() {}, info() {} }, Intl });
  const run = (s) => vm.runInContext(fs.readFileSync(path.join(ROOT, s), "utf8"), ctx, { filename: s });
  ["config.js", "i18n.js", "engine.js", "figures.js", "questions/_liste.js"].forEach(run);
  const QB = ctx.QB, LISTE = ctx.QB_LISTE, key = new Map();
  let cur = -1, n = 0;
  const add0 = QB.add;
  QB.add = function (tpl) { if (tpl && typeof tpl === "object") key.set(tpl, cur * 1e6 + n++); return add0.apply(this, arguments); };
  const done = [];
  const S = QB.SUBJECTS;
  const need = (f, g, subj) => !(f in map) || map[f] === "*" || (map[f].split(" ").includes(g) && (!dersOf(f, S) || dersOf(f, S) === subj));
  const yuklu = new Set();
  // Ders × grup çiftleri ters sırada (önce son dersin son grubu): tarayıcıda dersler ve sınıflar ayrı ayrı iner
  const pairs = [];
  for (const subj of S) for (const g of QB.GROUPS) pairs.push([subj, g]);
  for (const [subj, g] of pairs.reverse()) {
    done.push([subj, g]);
    for (const f of LISTE) {
      if (yuklu.has(f) || !need(f, g, subj)) continue;
      yuklu.add(f);
      cur = LISTE.indexOf(f);
      run("questions/" + f);
    }
    QB.templates.sort((a, b) => (key.has(a) ? key.get(a) : Infinity) - (key.has(b) ? key.get(b) : Infinity));
    for (const [s2, x] of done) {
      if (full.QB.poolFor(x, s2).map((t) => t.id).join() !== QB.poolFor(x, s2).map((t) => t.id).join()) {
        errors.push(`siniflar: ders ve gruplar sırayla yüklenince ${s2} ${x} havuzunun sırası tam yüklemeden farklı`);
        return;
      }
    }
  }
  const rest = LISTE.filter((f) => !yuklu.has(f));
  if (rest.length) {
    rest.forEach((f) => { cur = LISTE.indexOf(f); run("questions/" + f); });
    QB.templates.sort((a, b) => (key.has(a) ? key.get(a) : Infinity) - (key.has(b) ? key.get(b) : Infinity));
  }
  if (full.QB.templates.map((t) => t.id).join() !== QB.templates.map((t) => t.id).join()) errors.push("siniflar: gruplar sırayla yüklenince kalıp sırası tam yüklemeden farklı");
}

function run(opt = {}) {
  const errors = [], warnings = [];
  if (!fs.existsSync(OUT)) return { errors: ["siniflar.js yok: node tools/siniflar.js --yaz"], warnings, summary: "" };
  const map = readMap(ROOT);
  const want = compute(ROOT);
  for (const [f, g] of Object.entries(want)) {
    if (!(f in map)) { warnings.push(`siniflar.js: ${f} haritada yok (her grupta yüklenir); node tools/siniflar.js --yaz`); continue; }
    if (map[f] === "*") continue;
    const have = new Set(map[f].split(" "));
    const lack = g === "*" ? ["*"] : g.split(" ").filter((x) => !have.has(x));
    if (lack.length) errors.push(`siniflar.js: ${f} '${map[f]}' yazıyor ama ${g === "*" ? "her zaman yüklenmeli" : lack.join(", ") + " grubuna da kalıp veriyor"}; node tools/siniflar.js --yaz`);
    else if (map[f] !== g) warnings.push(`siniflar.js: ${f} '${map[f]}' yazıyor, '${g}' yeterli; node tools/siniflar.js --yaz`);
  }
  for (const f of Object.keys(map)) if (!(f in want)) warnings.push(`siniflar.js: ${f} artık listede yok; node tools/siniflar.js --yaz`);
  {
    const full0 = load(ROOT), S = full0.QB.SUBJECTS;
    const yanlis = new Map();
    for (const t of full0.QB.templates) {
      const f = full0.fileOf.get(t.id), d = dersOf(f, S);
      if (d && want[f] !== "*" && t.subject !== d) yanlis.set(f, t.id);
    }
    for (const [f, id] of yanlis) errors.push(`siniflar: ${f} adı '${dersOf(f, S)}' dersini söylüyor ama ${id} başka dersin kalıbı; dosyanın adı dersiyle başlamalı (sayfa yalnız seçili dersin dosyalarını indirir)`);
    const ana = anaSayfa(full0);
    if (!fs.existsSync(OUT_ANA)) errors.push("konular.js yok: node tools/siniflar.js --yaz");
    else if (fs.readFileSync(OUT_ANA, "utf8") !== anaText(ana)) errors.push("konular.js eski (ana sayfanın konu kartları ya da örnekleri değişti): node tools/siniflar.js --yaz");
  }
  if (!errors.length && !opt.hizli) {
    const full = load(ROOT);
    for (const subj of full.QB.SUBJECTS) for (const g of full.QB.GROUPS) compareGroup(full, map, g, errors, opt.seeds || 2, subj);
    zincir(full, map, errors);
  }
  return { errors, warnings, summary: `Sınıfa göre yükleme: ${Object.keys(map).length} dosya haritada, ${errors.length} hata` };
}

// Ana sayfadaki örnek soru: kısa metinli, şekilli, çoktan seçmeli kalıplar; sırayla gösterilir ("Başka örnek").
const ORNEK = {
  fizik: ["fiz-hareket-vt-alan", "fiz-elektrik-paralel", "fiz-kuvvet-iki-blok", "fiz12-momentum-pt-grafik-net-kuvvet", "fiz-optik-golge", "fiz-dalga-yay"],
  matematik: ["mat-tyt-cember-daire", "mat-12-integral-ortalama", "mat-10-carkifelek", "mat-11-dogru-eksen-ucgen", "mat-9-venn-uc", "mat-9-ucgen-dis-aci"],
};

// Ana sayfa verisi (home.js): konu kartları (UI.topicKeys sırası, bağlantıdaki sınıf) ve örnek kalıplar [id, dosya].
function anaSayfa(full) {
  const QB = full.QB, I18N = full.ctx.QB_I18N || {};
  const order = Object.keys((I18N.tr && I18N.tr.topics) || {});
  const act = QB.active();
  const keys = [...new Set(act.map(QB.topicOf).filter(Boolean))].sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
  const konular = keys.map((key) => {
    const tpls = act.filter((x) => QB.topicOf(x) === key);
    const counts = {};
    tpls.forEach((x) => { const g = QB.maarifGrade(x); if (g) counts[g] = (counts[g] || 0) + 1; });
    const grades = Object.keys(counts).map(Number).sort((a, b) => a - b);
    const best = grades.slice().sort((a, b) => counts[b] - counts[a] || a - b)[0];
    let group = best ? String(best) : tpls.some((x) => Number(x.grade) >= 11) ? "ayt" : "tyt";
    const inG = (g) => QB.poolFor(g, "*").filter((x) => QB.topicOf(x) === key).length;
    const most = QB.GROUPS.reduce((a, g) => (inG(g) > inG(a) ? g : a), QB.GROUPS[0]);
    if (inG(group) * 2 < inG(most)) group = most;
    return [key, group];
  });
  const ornek = {};
  for (const [ders, ids] of Object.entries(ORNEK)) ornek[ders] = ids.map((id) => {
    const t = act.find((x) => x.id === id);
    if (!t || QB.kindOf(t) !== "mc") throw new Error(`ana sayfa örneği '${id}' yok ya da test sorusu değil (tools/siniflar.js → ORNEK)`);
    return [id, full.fileOf.get(id)];
  });
  return { konular, ornek };
}
function anaText(a) {
  return `// Ana sayfa: konu kartları [konu, bağlantıdaki sınıf] ve örnek sorular [kalıp, dosya].
// ELLE DÜZENLEME: node tools/siniflar.js --yaz üretir; check.js güncelliğini denetler. Kullanan: home.js.
(function (g) {
  "use strict";
  g.QB_ANA = {
    konular: ${JSON.stringify(a.konular)},
    ornek: ${JSON.stringify(a.ornek)},
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
`;
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  if (argv[0] === "--yaz") {
    const map = compute(ROOT);
    fs.writeFileSync(OUT, text(map));
    fs.writeFileSync(OUT_ANA, anaText(anaSayfa(load(ROOT))));
    console.log(`siniflar.js: ${Object.keys(map).length} dosya yazıldı; konular.js yazıldı`);
    process.exit(0);
  }
  const t0 = Date.now();
  const r = run();
  r.warnings.forEach((w) => console.log("UYARI: " + w));
  r.errors.forEach((e) => console.log("HATA:  " + e));
  console.log(`${r.summary}, ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  process.exit(r.errors.length ? 1 : 0);
}

module.exports = { run, compute, zincir, dersOf, anaSayfa };
