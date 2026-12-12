#!/usr/bin/env node
// Şablon denetleyici: tüm soru şablonlarını yükler ve her birinden çok sayıda
// soru üretip hata arar.  Kullanım:  node tools/check.js
//   Hızlı (tek kalıp/dosya):  node tools/check.js --id fiz-hareket-yol --sessiz
//     --id a,b*  --dosya questions/x.js  --konu hareket  --ornek N (varsayılan 300; doğrulukta 200)  --sessiz
//   Seçimle çalışınca kalıp başına denetimler (4, 6b) yalnız seçilen kalıplara yapılır; ucuz küresel
//   denetimler (1, 3, 4a, 4b, 4c, 6, 7b) yine çalışır; puanlama (5), sayım (6c), laboratuvar (7)
//   atlanır. Tam tarama (argümansız) dal sonunda bir kez çalıştırılmalıdır.
"use strict";
const fs = require("fs");
const path = require("path");
const S = require("./_secim.js");

const T0 = Date.now();
const OPT = S.parseArgs(process.argv.slice(2));
const ROOT = S.ROOT;
const SAMPLES = OPT.ornek || 300;

const { QB, ctx, qFiles, fileOf } = S.loadAll({ console });
const SEL = S.selector(OPT, fileOf, QB);
const errors = [];
const warnings = [];
for (const m of S.unmatched(OPT, QB, fileOf)) errors.push(m);
const PICK = QB.templates.filter((t) => SEL(t.id));

// 1) Soru dosyaları tek listede (questions/_liste.js) olmalı; dört sayfa bu listeyi yükler.
{
  const LISTE = ctx.QB_LISTE || [];
  const seen = new Set();
  for (const f of LISTE) {
    if (seen.has(f)) errors.push(`questions/_liste.js: '${f}' iki kez yazılmış`);
    seen.add(f);
    if (!qFiles.includes(f)) errors.push(`questions/_liste.js: '${f}' dosyası yok`);
  }
  for (const f of qFiles) if (f !== "_liste.js" && !seen.has(f)) errors.push(`questions/_liste.js: '${f}' listede yok (sayfalarda yüklenmez)`);
}
for (const page of ["index.html", "sorular.html", "ogretmen.html", "hesap.html"]) {
  const html = fs.readFileSync(path.join(ROOT, page), "utf8");
  if (!html.includes('src="figures.js"')) errors.push(`${page}: <script src="figures.js"></script> satırı eksik`);
  if (!html.includes('src="questions/_liste.js"')) errors.push(`${page}: <script src="questions/_liste.js"></script> satırı eksik`);
  for (const m of html.matchAll(/src="questions\/([^"]+)"/g)) if (m[1] !== "_liste.js") errors.push(`${page}: questions/${m[1]} doğrudan yükleniyor; yalnız questions/_liste.js'e yazılmalı`);
}

// 2) Yükleme sırasında reddedilen şablonlar.
for (const p of QB.problems) if (SEL(p.id)) errors.push(`${p.id}: ${p.message}`);
if (OPT.filtered) { const k = QB.problems.filter((p) => !SEL(p.id)).length; if (k) warnings.push(`seçim dışında ${k} yükleme hatası var (tam taramada görünür)`); }

// 3) Arayüz metinleri her dilde olmalı.
const I18N = ctx.QB_I18N;
for (const l of QB.LANGS) {
  if (!I18N[l]) { errors.push(`i18n.js: '${l}' dili yok`); continue; }
  for (const k of Object.keys(I18N.tr)) if (!(k in I18N[l])) errors.push(`i18n.js: '${l}' dilinde '${k}' metni yok`);
  if (!QB.NAMES[l]) errors.push(`engine.js: '${l}' için isim listesi yok`);
}

// 4) Her şablondan çok sayıda soru üret.
for (const tpl of PICK) {
  if (tpl.subject && !I18N.tr.subjects[tpl.subject]) warnings.push(`${tpl.id}: '${tpl.subject}' dersi i18n.js'de tanımlı değil`);
  for (const sk of tpl.skills || []) if (!(I18N.tr.skills || {})[sk]) errors.push(`${tpl.id}: '${sk}' becerisi i18n.js'de tanımlı değil`);
  if (tpl.topic) for (const l of QB.LANGS) {
    if (!(I18N[l] && I18N[l].topics && I18N[l].topics[tpl.topic])) errors.push(`${tpl.id}: '${tpl.topic}' konusu i18n.js'de '${l}' dilinde tanımlı değil`);
  }
  let shortChoices = 0;
  const answers = new Set();
  for (let i = 0; i < SAMPLES; i++) {
    let inst;
    try {
      inst = QB.generate(tpl, "kontrol-" + i);
    } catch (e) {
      errors.push(`${tpl.id}: ${e.message}`);
      break;
    }
    answers.add(inst.answer);
    for (const l of QB.LANGS) {
      try {
        const txt = QB.render(inst, l);
        if (/[{}]/.test(txt)) errors.push(`${tpl.id} (${l}): metinde çözülmemiş süslü parantez var: ${txt}`);
        if (/NaN|Infinity|∞|undefined/.test(txt)) errors.push(`${tpl.id} (${l}): metinde geçersiz değer: ${txt.slice(0, 200)}`);
        if (inst.tpl.figure && !txt.includes("<svg")) errors.push(`${tpl.id} (${l}): şekil çizilemedi`);
        if (inst.type === "yazili") {
          const bits = [];
          inst.tpl.parts.forEach((pt, i) => {
            bits.push(QB.partText(inst, i, l), QB.partAnswer(inst, i, l));
            if (pt.kind === "select") bits.push(...QB.partOptions(inst, i, l));
            if (pt.kind === "text") { bits.push(QB.partModel(inst, i, l)); QB.partRubric(inst, i, l).forEach((r) => bits.push(r.text)); }
          });
          for (const b of bits) {
            if (/[{}]/.test(b)) errors.push(`${tpl.id} (${l}): bölümde çözülmemiş süslü parantez: ${b.slice(0, 120)}`);
            if (/NaN|Infinity|undefined/.test(b)) errors.push(`${tpl.id} (${l}): bölümde geçersiz değer: ${b.slice(0, 120)}`);
          }
          // Doğru cevaplar + tüm ölçütler işaretli → tam puan
          const resp = { p: inst.parts.map((p, i) => (p.kind === "number" ? QB.formatNum(p.answer, p.d, l) : p.kind === "select" ? p.answer : "x")), s: {} };
          inst.tpl.parts.forEach((pt, i) => { if (pt.kind === "text") resp.s[String(i)] = pt.rubric.map(() => true); });
          if (QB.pointsOf(inst, resp) !== QB.maxPoints(inst)) errors.push(`${tpl.id} (${l}): doğru cevaplarla tam puan alınamıyor (${QB.pointsOf(inst, resp)}/${QB.maxPoints(inst)})`);
        }
        // Adım adım çözüm: her sayısal/seçmeli madde ve her test/kısa cevap sorusu için
        const sols = inst.type === "yazili"
          ? inst.tpl.parts.map((pt, i) => (pt.kind === "text" ? "-" : QB.partSolution(inst, i, l)))
          : QB.solutionSteps(inst, l);
        if (!sols.length || sols.some((x) => !x)) errors.push(`${tpl.id} (${l}): adım adım çözüm eksik (questions/cozumler.js)`);
        for (const b of sols) {
          if (/[{}]/.test(b)) errors.push(`${tpl.id} (${l}): çözümde çözülmemiş süslü parantez: ${b.slice(0, 160)}`);
          if (/NaN|Infinity|undefined|\?(?= |$)/.test(b.replace(/\?\s*$/, ""))) errors.push(`${tpl.id} (${l}): çözümde geçersiz değer: ${b.slice(0, 160)}`);
        }
        if (inst.choices) inst.choices.forEach((c, ci) => {
          const ct = QB.choiceText(inst, ci, l);
          if (!ct || /NaN|undefined/.test(ct)) errors.push(`${tpl.id} (${l}): ${ci + 1}. şık geçersiz: ${ct}`);
        });
      } catch (e) {
        errors.push(`${tpl.id} (${l}): ${e.message}`);
      }
    }
    if (inst.choices) {
      const want = tpl.choices ?? ctx.QB_CONFIG.choiceCount ?? 5;
      if (inst.choices.length < want) shortChoices++;
      if (inst.choices.filter((c) => c.correct).length !== 1) errors.push(`${tpl.id}: doğru şık sayısı 1 değil`);
    }
    if (errors.length > 200) break;
  }
  // Kurgulu kalıp: 300 örnekte her kurgu en az bir kez üretilmeli
  if (Array.isArray(tpl.scenarios) && SAMPLES >= 100) { // --ornek < 100: kurgu kapsamı denetlenmez
    const hit = new Set();
    for (let i = 0; i < SAMPLES; i++) { try { hit.add(QB.generate(tpl, "kontrol-" + i).tpl.kurgu); } catch { break; } }
    if (hit.size !== tpl.scenarios.length) errors.push(`${tpl.id}: ${SAMPLES} örnekte ${tpl.scenarios.length} kurgudan yalnız ${hit.size} tanesi üretildi`);
  }
  if (shortChoices) warnings.push(`${tpl.id}: ${SAMPLES} sorunun ${shortChoices} tanesinde şık sayısı eksik kaldı`);
  if (answers.size < 5 && ["mc", "open"].includes(QB.kindOf(tpl))) warnings.push(`${tpl.id}: yalnızca ${answers.size} farklı cevap üretiliyor; öğrenciler arasında çeşitlilik az`);
}

// 4a) Çözüm dosyasındaki her kimlik bir şablona ait olmalı ve her dilde aynı sayıda adım içermeli.
for (const [id, sol] of Object.entries(QB.SOLUTIONS)) {
  const tpl = QB.templates.find((t) => t.id === id);
  if (!tpl) { errors.push(`cozumler.js: '${id}' adında şablon yok`); continue; }
  if (sol.tr) for (const l of QB.LANGS) {
    if (!Array.isArray(sol[l])) errors.push(`cozumler.js: '${id}' için '${l}' adımları yok`);
    else if (sol[l].length !== sol.tr.length) errors.push(`cozumler.js: '${id}' — '${l}' adım sayısı (${sol[l].length}) Türkçeden (${sol.tr.length}) farklı`);
  }
  if (sol.parts) for (const [i, txt] of Object.entries(sol.parts)) {
    if (!tpl.parts || !tpl.parts[i]) errors.push(`cozumler.js: '${id}' şablonunda ${i}. madde yok`);
    for (const l of QB.LANGS) if (!txt[l]) errors.push(`cozumler.js: '${id}' ${i}. madde için '${l}' çözümü yok`);
  }
}

// 4b2) Doldurulmamış iskelet (tools/iskelet.js): metin, çözüm, şekil ya da bağımsız çözümde "TODO" kalmışsa canlıya gitmesin.
{
  const SOLV = require("./dogruluk.js").SOLVERS;
  const seen = new Set();
  const todoVar = (x, d) => {
    if (x === null || x === undefined || d > 8) return false;
    if (typeof x === "string") return /TODO/.test(x);
    if (typeof x === "function") return /TODO/.test(Function.prototype.toString.call(x));
    if (typeof x !== "object" || seen.has(x)) return false;
    seen.add(x);
    return (Array.isArray(x) ? x : Object.values(x)).some((y) => todoVar(y, d + 1));
  };
  for (const tpl of PICK) {
    seen.clear();
    const parts = [tpl, SOLV[tpl.id], QB.SOLUTIONS[tpl.id], ...(Array.isArray(tpl.scenarios) ? tpl.scenarios : [])];
    if (parts.some((x) => todoVar(x, 0))) errors.push(`${tpl.id}: iskelet doldurulmamış, 'TODO' kalmış (metin/çözüm/şekil/SOLVERS); TODO'suz tamamlanmadan canlıya alınamaz`);
  }
}

// 4c) Her fizik şablonunun Maarif sınıfı questions/_mufredat.js'te verilmeli (0 = programda yok).
for (const tpl of QB.templates) {
  if (tpl.subject !== "fizik") continue;
  if (!Object.prototype.hasOwnProperty.call(QB.CURRICULUM, tpl.id)) errors.push(`_mufredat.js: '${tpl.id}' şablonunun Maarif sınıfı yok`);
  else if (![0, 9, 10, 11, 12].includes(QB.CURRICULUM[tpl.id])) errors.push(`_mufredat.js: '${tpl.id}' için sınıf 0, 9, 10, 11 veya 12 olmalı`);
}
for (const id of Object.keys(QB.CURRICULUM)) if (!QB.templates.some((t) => t.id === id)) errors.push(`_mufredat.js: '${id}' adında şablon yok`);

// 4b) SSS her dilde aynı sayıda soru içermeli.
const FAQ = ctx.QB_FAQ;
for (const l of QB.LANGS) {
  if (!FAQ[l]) errors.push(`faq.js: '${l}' dili yok`);
  else if (FAQ[l].length !== FAQ.tr.length) errors.push(`faq.js: '${l}' dilinde ${FAQ[l].length} soru var, Türkçede ${FAQ.tr.length}`);
}

// 5) Cevap okuma ve puanlama birim testleri: virgül/nokta, binlik, bilimsel yazım, kesir, π, √, birim
//    çevirme, kısmi puan (birim / işaret / 10'un kuvveti / yuvarlama), çok parçalı madde, 100'lük tablo
//    (ayrıntı: tools/puan.js; gerçek örneklerle ölçüm: tools/puan-denetim.js).
let gradeSummary = "";
const FULL = !OPT.filtered; // seçimle çalışınca puanlama/sayım/laboratuvar atlanır
if (FULL) {
  const g = require("./puan.js").run(QB, I18N);
  errors.push(...g.errors);
  gradeSummary = g.summary;
}

// 6) Aynı öğrenci + kod → aynı sınav; farklı öğrenci → farklı sayılar.
if (QB.templates.length) {
  const a = JSON.stringify(QB.buildExam({ student: "Ayşe Demir", code: "X", count: 5 }).map((i) => i.answer));
  const b = JSON.stringify(QB.buildExam({ student: "  ayşe   demir ", code: "x", count: 5 }).map((i) => i.answer));
  if (a !== b) errors.push("Aynı öğrenci için sınav tekrarlanabilir değil");
}

// 6b) Soru doğruluğu: bağımsız yeniden hesaplama, şıklar, yuvarlama, fiziksel olanaksızlıklar,
//     Türkçe ekler (ayrıntı: tools/dogruluk.js)
let accSummary = "";
{
  const acc = require("./dogruluk.js").run(QB, { samples: OPT.ornek || 200, only: FULL ? null : SEL });
  errors.push(...acc.errors);
  warnings.push(...acc.warnings);
  accSummary = acc.summary;
}

// 6c) Soru sayısı: istenen sayıda soru ya da açık mesaj; tutarlılık (ayrıntı: tools/sayim.js)
let countSummary = "";
if (FULL) {
  const cnt = require("./sayim.js").run(QB);
  errors.push(...cnt.errors);
  countSummary = cnt.summary;
}

// 6d) İçerik sürümü uyumu: v1 (etiketsiz eski bağlantı/anahtar/kayıt) canlı sitenin 4 Aralık 2026
//     hâliyle birebir aynı soruları üretmeli (dondurulmuş parmak izleri; ayrıntı: tools/uyum.js).
//     Seçimle çalışınca yalnız seçilen kalıpların parmak izi denetlenir.
let uyumSummary = "";
{
  const u = require("./uyum.js").run({ QB: require("./uyum.js").load(ROOT), only: FULL ? null : SEL });
  errors.push(...u.errors);
  uyumSummary = u.summary;
}

// 6e) Soru ailesi kuralı (aynı aileden iki kalıp aynı v2 sınavına girmez; tools/aile.js)
{
  const a = require("./aile.js").run(require("./uyum.js").load(ROOT));
  uyumSummary += (uyumSummary ? "\n" : "") + a.summary;
}

// 7) Sanal laboratuvar ayrı klasörde (laboratuvar-uygulama/): deney metinleri her dilde, sayfada
//    yüklü, fizik doğrulama testleri geçiyor, klasör kendi başına çalışıyor
//    (ayrıntı: laboratuvar-uygulama/tools/check-lab.js).
let labSummary = "";
if (FULL) {
  const lab = require("../laboratuvar-uygulama/tools/check-lab.js").run();
  errors.push(...lab.errors);
  warnings.push(...lab.warnings);
  labSummary = lab.summary;
}

// 7b) Sitede laboratuvara bağlantı kalmamalı (laboratuvar ayrı uygulama olacak).
for (const f of fs.readdirSync(ROOT).filter((x) => /\.(html|js)$/.test(x))) {
  const src = fs.readFileSync(path.join(ROOT, f), "utf8");
  if (/laboratuvar\.html|laboratuvar-uygulama\/|["'/]lab\//.test(src)) errors.push(`${f}: laboratuvara bağlantı ya da dosya yolu var (laboratuvar ayrı klasöre taşındı)`);
}

if (OPT.sessiz) {
  for (const w of warnings) console.log("UYARI: " + w);
  for (const e of errors) console.log("HATA:  " + e);
  const kapsam = FULL ? "tam tarama" : "seçim; küresel HTML/dil/çözüm/müfredat/SSS denetimi çalıştı, puan/sayım/lab atlandı";
  console.log(`check: ${PICK.length} kalıp, ${errors.length} hata, ${warnings.length} uyarı, ${S.fmtSec(Date.now() - T0)} (${kapsam})`);
  process.exit(errors.length ? 1 : 0);
}
if (!FULL) console.log(`Seçim: ${PICK.length}/${QB.templates.length} kalıp denetlendi (${PICK.map((t) => t.id).join(", ")}); puanlama, sayım ve laboratuvar atlandı.`);
console.log(`${QB.templates.length} şablon (${QB.active().length} tanesi sitede açık), ${qFiles.length} soru dosyası, diller: ${QB.LANGS.join(", ")}`);
if (labSummary) console.log(labSummary);
if (accSummary) console.log(accSummary);
if (countSummary) console.log(countSummary);
if (uyumSummary) console.log(uyumSummary);
if (gradeSummary) console.log(gradeSummary);
const act = QB.active();
const byLevel = [1, 2, 3].map((lv) => act.filter((t) => QB.levelOf(t) === lv).length);
const byKind = {};
for (const t of act) byKind[QB.kindOf(t)] = (byKind[QB.kindOf(t)] || 0) + 1;
console.log(`Zorluk: ${byLevel[0]} kolay, ${byLevel[1]} orta, ${byLevel[2]} zor · Şekilli: ${act.filter((t) => t.figure).length} · Tipler: ${JSON.stringify(byKind)}`);
for (const w of warnings) console.log("UYARI: " + w);
for (const e of errors) console.log("HATA:  " + e);
if (errors.length) {
  console.log(`\n${errors.length} hata bulundu.`);
  process.exit(1);
}
console.log("Tüm kontroller geçti.");
