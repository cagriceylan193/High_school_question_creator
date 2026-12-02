#!/usr/bin/env node
// Şablon denetleyici: tüm soru şablonlarını yükler ve her birinden çok sayıda
// soru üretip hata arar.  Kullanım:  node tools/check.js
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SAMPLES = 300;

const ctx = vm.createContext({ console });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });

load("config.js");
load("i18n.js");
load("faq.js");
load("engine.js");
load("figures.js");

const qFiles = fs.readdirSync(path.join(ROOT, "questions")).filter((f) => f.endsWith(".js")).sort();
for (const f of qFiles) load("questions/" + f);

const QB = ctx.QB;
const errors = [];
const warnings = [];

// 1) Soru dosyaları her iki HTML sayfasında da yüklenmeli.
for (const page of ["index.html", "sorular.html", "ogretmen.html", "hesap.html"]) {
  const html = fs.readFileSync(path.join(ROOT, page), "utf8");
  for (const f of qFiles) {
    if (!html.includes(`src="questions/${f}"`)) errors.push(`${page}: <script src="questions/${f}"></script> satırı eksik`);
  }
  if (!html.includes('src="figures.js"')) errors.push(`${page}: <script src="figures.js"></script> satırı eksik`);
}

// 2) Yükleme sırasında reddedilen şablonlar.
for (const p of QB.problems) errors.push(`${p.id}: ${p.message}`);

// 3) Arayüz metinleri her dilde olmalı.
const I18N = ctx.QB_I18N;
for (const l of QB.LANGS) {
  if (!I18N[l]) { errors.push(`i18n.js: '${l}' dili yok`); continue; }
  for (const k of Object.keys(I18N.tr)) if (!(k in I18N[l])) errors.push(`i18n.js: '${l}' dilinde '${k}' metni yok`);
  if (!QB.NAMES[l]) errors.push(`engine.js: '${l}' için isim listesi yok`);
}

// 4) Her şablondan çok sayıda soru üret.
for (const tpl of QB.templates) {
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
        if (tpl.figure && !txt.includes("<svg")) errors.push(`${tpl.id} (${l}): şekil çizilemedi`);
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

// 5) Cevap okuma testleri.
const parseCases = [["1,5", 1.5], ["1.5", 1.5], ["3/4", 0.75], ["-2", -2], ["1.234,5", 1234.5], ["2^3", 8], ["abc", NaN],
  ["−0,25", -0.25], ["12 m/s", 12], ["2,5 m/s²", 2.5], ["9,8 m/s^2", 9.8], ["6300 J", 6300], ["0,75 kWh", 0.75], ["1/2 s", 0.5],
  ["3×10^8", 3e8], ["3x10^8", 3e8], ["3·10⁸", 3e8], ["3e8", 3e8], ["1.5e-3", 0.0015], ["1 234", 1234], ["m", NaN], ["", NaN]];
for (const [s, want] of parseCases) {
  const got = QB.parseAnswer(s);
  if (!(Object.is(got, want) || Math.abs(got - want) < 1e-12)) errors.push(`parseAnswer("${s}") = ${got}, beklenen ${want}`);
}

// 5b) Binlik ayırıcıyla yazılan cevap ("6.300" = 6300) da doğru sayılmalı; ondalık okuması da korunur.
for (const [s, want] of [["6.300", 6300], ["6.300", 6.3], ["6.300 J", 6300], ["12,500", 12500], ["1.000.000", 1e6]]) {
  if (!QB.answerReadings(s).some((x) => Math.abs(x - want) < 1e-9)) errors.push(`answerReadings("${s}") ${want} okumasını içermiyor`);
}
{
  const t = QB.templates.find((x) => QB.kindOf(x) === "open");
  if (t) {
    const inst = { ...QB.generate(t, "binlik"), answer: 6300, d: 0 };
    for (const s of ["6300", "6.300", "6 300", "6300 J", "6,3*10^3"]) if (!QB.isCorrect(inst, s)) errors.push(`isCorrect: 6300 için "${s}" yanlış sayıldı`);
    for (const s of ["6.3", "630", "63,00"]) if (QB.isCorrect(inst, s)) errors.push(`isCorrect: 6300 için "${s}" doğru sayıldı`);
  }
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
  const acc = require("./dogruluk.js").run(QB, { samples: 200 });
  errors.push(...acc.errors);
  warnings.push(...acc.warnings);
  accSummary = acc.summary;
}

// 6c) Soru sayısı: istenen sayıda soru ya da açık mesaj; tutarlılık (ayrıntı: tools/sayim.js)
let countSummary = "";
{
  const cnt = require("./sayim.js").run(QB);
  errors.push(...cnt.errors);
  countSummary = cnt.summary;
}

// 7) Sanal laboratuvar ayrı klasörde (laboratuvar-uygulama/): deney metinleri her dilde, sayfada
//    yüklü, fizik doğrulama testleri geçiyor, klasör kendi başına çalışıyor
//    (ayrıntı: laboratuvar-uygulama/tools/check-lab.js).
let labSummary = "";
{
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

console.log(`${QB.templates.length} şablon (${QB.active().length} tanesi sitede açık), ${qFiles.length} soru dosyası, diller: ${QB.LANGS.join(", ")}`);
console.log(labSummary);
console.log(accSummary);
console.log(countSummary);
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
