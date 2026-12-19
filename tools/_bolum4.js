#!/usr/bin/env node
// check.js 4. bölüm: her kalıptan SAMPLES soru üretip metin, şık, şekil, çözüm ve puanı denetler.
// Denetimin en uzun kısmıdır (şekil çizimi); kalıplar birbirinden bağımsız olduğu için check.js
// bölümü birkaç çekirdeğe böler (paralel()) ve sonuçları kalıp sırasıyla birleştirir: hata ve uyarı
// listesi sırayla çalıştırmakla aynıdır. Çekirdek sayısı: CHECK_IS ortam değişkeni (1 = sırayla).
"use strict";
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

// tpls: denetlenecek kalıplar. onceki: daha önce bulunan hata sayısı (200'ü geçince kalıp başına
// örnek üretimi kesilir, sırayla çalışmadaki gibi).
function denetle(QB, ctx, I18N, tpls, SAMPLES, onceki = 0) {
  const errors = [];
  const warnings = [];
  {
    for (const tpl of tpls) {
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
        if (onceki + errors.length > 200) break;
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
  }
  return { errors, warnings };
}

// Kaç çekirdek kullanılır (en çok 8; CHECK_IS ile değiştirilebilir).
function isSayisi() {
  const env = Number(process.env.CHECK_IS);
  if (env >= 1) return Math.floor(env);
  const n = typeof os.availableParallelism === "function" ? os.availableParallelism() : os.cpus().length;
  return Math.max(1, Math.min(8, n));
}

// Kalıpları ayrı süreçte, IS işçiyle denetler (check.js eşzamanlı olduğu için alt süreç beklenir).
function paralel(ids, SAMPLES, onceki, IS) {
  const out = execFileSync(process.execPath, [__filename, "--isci", String(IS), String(SAMPLES), String(onceki)], {
    input: JSON.stringify(ids), maxBuffer: 1 << 30, stdio: ["pipe", "pipe", "inherit"],
  });
  return JSON.parse(out.toString("utf8"));
}

if (require.main === module && process.argv[2] === "--isci") {
  // Alt süreç: kalıp listesini küçük parçalara böler, IS ayrı süreçle (fork) işler, parça sırasıyla
  // birleştirir. (worker_threads burada tek süreçten yavaş çıktı; ayrı süreçler çekirdek sayısıyla hızlanır.)
  const { fork } = require("child_process");
  const IS = Number(process.argv[3]), SAMPLES = Number(process.argv[4]), onceki = Number(process.argv[5]);
  const ids = JSON.parse(require("fs").readFileSync(0, "utf8"));
  const PARCA = Math.max(1, Math.ceil(ids.length / (IS * 8)));
  const parcalar = [];
  for (let i = 0; i < ids.length; i += PARCA) parcalar.push(ids.slice(i, i + PARCA));
  const sonuc = new Array(parcalar.length);
  let sira = 0, biten = 0;
  const bitir = () => {
    const r = { errors: [], warnings: [] };
    for (const s of sonuc) { r.errors.push(...s.errors); r.warnings.push(...s.warnings); }
    process.stdout.write(JSON.stringify(r));
  };
  for (let w = 0; w < Math.min(IS, parcalar.length); w++) {
    const cocuk = fork(__filename, ["--parca", String(SAMPLES), String(onceki)], { stdio: ["ignore", 2, 2, "ipc"] });
    let k = -1;
    const ver = () => {
      if (sira >= parcalar.length) { cocuk.disconnect(); return; }
      k = sira++;
      cocuk.send(parcalar[k]);
    };
    cocuk.on("message", (r) => { sonuc[k] = r; biten++; if (biten === parcalar.length) bitir(); ver(); });
    cocuk.on("exit", (code) => { if (code) { console.error(`_bolum4: alt süreç ${code} koduyla çıktı`); process.exit(2); } });
    ver();
  }
} else if (require.main === module && process.argv[2] === "--parca") {
  // Çocuk süreç: tüm dosyaları bir kez yükler, gelen parçaları denetler. Kalıp kodunun konsol çıktısı
  // stderr'e gider (stdout'u ana süreç kullanır).
  const S = require("./_secim.js");
  const SAMPLES = Number(process.argv[3]), onceki = Number(process.argv[4]);
  const err = (...a) => console.error(...a);
  const { QB, ctx } = S.loadAll({ console: { log: err, info: err, warn: err, error: err } });
  const byId = new Map(QB.templates.map((t) => [t.id, t]));
  process.on("message", (ids) => process.send(denetle(QB, ctx, ctx.QB_I18N, ids.map((id) => byId.get(id)), SAMPLES, onceki)));
}

module.exports = { denetle, paralel, isSayisi };
