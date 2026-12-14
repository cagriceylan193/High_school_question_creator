#!/usr/bin/env node
// EVREN ile soru kalıbı TASLAĞI üretir (EVREN: Türkiye'nin ulusal yapay zekâ platformu, OpenAI uyumlu API).
//   node tools/evren-kalip.js --konu basinc --sinif 9 --zorluk kolay [--kurgu 5] [--istek "ek açıklama"]
//                             [--model auto] [--cikti taslak/evren] [--kuru]
//   node tools/evren-kalip.js --modeller          → hesabın kullanabildiği modelleri listeler
//   node tools/evren-kalip.js --dosya <taslak.json> [--konu ...]   → API'yi çağırmadan eski bir taslağı yeniden denetler
// Ortam değişkenleri: EVREN_API_KEY (zorunlu; ASLA dosyaya/depoya yazılmaz), EVREN_MODEL (varsayılan "auto"),
//                     EVREN_BASE_URL (varsayılan https://evren-llmapi.ssyz.org.tr/v1).
// --kuru: API'yi çağırmaz; EVREN'e gidecek istemi (prompt) yazdırır.
//
// Çıktı (varsayılan taslak/evren/, .gitignore'da): ham .json, motorla denetim sonucu ve örnek sorular (.html),
// questions/ dosyasına uyarlanacak QB.add taslağı (.js). Kurallar (docs/kalip-yazari.md): dış model çıktısı dala
// doğrudan girmez; taslak yalnız fikir/başlangıçtır. Şekil, gerçeklik, SOLVERS ve kapı denetimi kalıp yazarınındır.
"use strict";
const fs = require("fs");
const path = require("path");
const S = require("./_secim.js");

const ROOT = S.ROOT;
const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf(k); return i >= 0 && argv[i + 1] !== undefined ? argv[i + 1] : d; };
const has = (k) => argv.includes(k);
const die = (m, code = 2) => { console.error("HATA: " + m); process.exit(code); };

const BASE = (process.env.EVREN_BASE_URL || "https://evren-llmapi.ssyz.org.tr/v1").replace(/\/+$/, "");
const MODEL = arg("--model", process.env.EVREN_MODEL || "auto");
const KEY = process.env.EVREN_API_KEY || "";
const LEVELS = { kolay: 1, orta: 2, zor: 3 };
const LEVEL_TR = { 1: "kolay (tek adım, doğrudan formül)", 2: "orta (ters soru ya da iki büyüklük arası ilişki)", 3: "zor (iki adım ya da durum değişimi)" };

const quiet = { console: { log() {}, warn() {}, error() {}, info() {} }, Intl };

async function api(pathname, body) {
  if (!KEY) die("EVREN_API_KEY ortam değişkeni boş. Örnek: export EVREN_API_KEY=... (anahtarı dosyaya yazmayın)");
  let res;
  try {
    res = await fetch(BASE + pathname, {
      method: body ? "POST" : "GET",
      headers: { Authorization: "Bearer " + KEY, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(300000),
    });
  } catch (e) {
    die("EVREN'e bağlanılamadı (" + (e.name === "TimeoutError" ? "zaman aşımı" : e.message) + "). İnternet bağlantısını ve EVREN_BASE_URL'i kontrol edin.", 1);
  }
  const txt = await res.text();
  if (!res.ok) {
    const hint = {
      401: "API anahtarı geçersiz ya da eksik.",
      402: "Hesapta kredi/ödeme sorunu olabilir.",
      403: "Erişim reddedildi. Kullanım şartlarını EVREN panelinden kabul ettiğinizden emin olun.",
      404: "Adres ya da model bulunamadı. --modeller ile model adlarına bakın.",
      429: "Çok fazla istek ya da kota doldu; biraz sonra tekrar deneyin.",
    }[res.status] || "";
    die(`EVREN ${res.status} döndü. ${hint}\n${txt.slice(0, 400)}`, 1);
  }
  try { return JSON.parse(txt); } catch { die("EVREN'in cevabı JSON değil:\n" + txt.slice(0, 400), 1); }
}

// ---------- konu ve mevcut kalıplar ----------
function topicInfo(konu) {
  const { QB, ctx } = S.loadAll(quiet);
  const topics = ctx.QB_I18N.tr.topics;
  if (!topics[konu]) die(`'${konu}' konusu yok. Konular: ${Object.keys(topics).join(", ")}`);
  const strip = (h) => String(h).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const ornekler = [];
  for (const t of QB.templates.filter((x) => x.topic === konu)) {
    try { ornekler.push(strip(QB.render(QB.generate(t, "evren-ornek"), "tr")).slice(0, 160)); } catch { /* atla */ }
    if (ornekler.length >= 25) break;
  }
  return { ad: topics[konu], ornekler };
}

// ---------- istem ----------
function buildPrompt(o) {
  const system = `Sen Türkiye'de lise fizik sınavları için soru kalıbı yazan deneyimli bir öğretmensin.
Bir "kalıp", sayıları her öğrenci için değişen bir sorudur. Cevabı yalnız geçerli bir JSON nesnesi olarak ver; açıklama, markdown ya da kod bloğu yazma.

JSON biçimi:
{
  "unit": "cevabın birimi (ör. \\"kPa\\", \\"m/s\\"; birimsizse \\"\\")",
  "decimals": 0,
  "kurgular": [
    {
      "ozet": "kurgunun kısa Türkçe özeti (düzenek + durum)",
      "vars": { "m": { "values": [2, 4, 5] }, "v": { "min": 2, "max": 10, "step": 2 }, "E": "m * v^2 / 2" },
      "answer": "E",
      "distractors": ["m * v", "m * v^2", "m * v / 2", "2 * m * v^2"],
      "text": { "tr": "Türkçe soru, değişkenler {m} ve {v} biçiminde", "en": "English question", "de": "Deutsche Frage" },
      "steps": [ { "tr": "adım 1", "en": "step 1", "de": "Schritt 1" } ]
    }
  ]
}

Kurallar:
- vars: her değişken ya {"values":[...]} listesi, ya {"min","max","step"} aralığı, ya da ÖNCEKİ değişkenlerden hesaplanan bir ifade (metin).
- answer ve distractors yalnız vars'taki adlarla yazılmış ifadelerdir. İzinli: + - * / ^ ( ), sqrt abs min max round pow sin cos tan (derece) log ln pi.
- Tam 4 çeldirici yaz; her biri gerçek bir öğrenci yanılgısına dayansın (birim çevirme unutma, formülü ters kurma, yarıyı unutma…) ve doğru cevaba hiçbir değerde eşit çıkmasın.
- Metinde değişken {ad} ile, hesaplanmış değer {=ifade} ile yazılır. Cevabı ya da ara sonucu metne yazma.
- Sayılar nesneye göre gerçekçi olsun (çocuk 20-60 kg, otomobil en çok 40 m/s gibi). g = 10 m/s² al.
- Her kurguda nesne, düzenek ve durum birlikte değişsin; yalnız ad ya da sayı değişirse kurgu sayılmaz. Hepsi aynı fizik modelinde kalsın ve cevabın birimi aynı olsun.
- Türkçe ve Almancada ondalık ayırıcı virgüldür; metinde sabit ondalıklı sayı yazarsan buna uy.
- steps: 2-4 adımlık adım adım çözüm, üç dilde.
- Aşağıdaki mevcut sorulardan farklı bir düzenek seç.`;
  const user = `Ders: fizik
Konu: ${o.konuAd} (${o.konu})
Sınıf: ${o.sinif}
Zorluk: ${LEVEL_TR[o.level]}
Kurgu sayısı: ${o.kurgu}
${o.istek ? "Ek istek: " + o.istek + "\n" : ""}
Bu konudaki mevcut sorulardan örnekler (bunları tekrar etme):
${o.ornekler.map((s) => "- " + s).join("\n") || "- (yok)"}`;
  return [{ role: "system", content: system }, { role: "user", content: user }];
}

function parseJson(content) {
  let s = String(content || "").replace(/<think>[\s\S]*?<\/think>/g, "").trim();
  s = s.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  const a = s.indexOf("{"), b = s.lastIndexOf("}");
  if (a < 0 || b <= a) throw new Error("cevapta JSON nesnesi bulunamadı");
  return JSON.parse(s.slice(a, b + 1));
}

// ---------- taslağı motorla denetle ----------
const L = (o) => (typeof o === "string" ? { tr: o, en: o, de: o } : { tr: o && o.tr, en: o && o.en, de: o && o.de });
function toTemplate(j, o) {
  if (!j || !Array.isArray(j.kurgular) || !j.kurgular.length) throw new Error("'kurgular' listesi yok ya da boş");
  const sc = j.kurgular.map((k) => {
    const steps = Array.isArray(k.steps) && k.steps.length
      ? { tr: k.steps.map((x) => L(x).tr), en: k.steps.map((x) => L(x).en), de: k.steps.map((x) => L(x).de) } : undefined;
    return { vars: k.vars, answer: String(k.answer), distractors: (k.distractors || []).map(String), text: L(k.text), ...(steps ? { steps } : {}) };
  });
  const base = { id: "evren-taslak", subject: "fizik", topic: o.konu, grade: o.sinif, level: o.level, unit: j.unit || "" };
  if (Number.isInteger(j.decimals)) base.decimals = j.decimals;
  return sc.length === 1 ? { ...base, ...sc[0] } : { ...base, scenarios: sc };
}

function check(tpl, nOrnek = 6) {
  const { QB } = S.loadAll(quiet);
  QB.add(tpl);
  const genel = QB.problems.filter((p) => p.id === tpl.id).map((p) => p.message);
  const kurgular = [];
  const nK = Array.isArray(tpl.scenarios) ? tpl.scenarios.length : 1;
  if (!genel.length) {
    for (let i = 0; i < nK; i++) {
      const hatalar = new Set(), ornekler = [];
      for (let s = 1; s <= nOrnek; s++) {
        try {
          const inst = QB.generate(tpl, "evren-" + s, nK > 1 ? i : null);
          const html = QB.render(inst, "tr");
          const secenek = (inst.choices || []).map((_, ci) => QB.choiceText(inst, ci, "tr"));
          if (!Number.isFinite(Number(inst.answer)) && typeof inst.answer !== "string") hatalar.add("cevap sayı değil: " + inst.answer);
          if (secenek.length && new Set(secenek).size !== secenek.length) hatalar.add("aynı şık iki kez çıkıyor");
          const dis = (nK > 1 ? tpl.scenarios[i].distractors : tpl.distractors) || [];
          if (dis.length < 4) hatalar.add(`4 çeldirici gerekli, ${dis.length} var`);
          dis.forEach((d, di) => {
            const dv = Number(QB.evaluate(d, inst.scope)), av = Number(inst.answer);
            if (!Number.isFinite(dv)) hatalar.add(`${di + 1}. çeldirici sayı vermiyor: ${d}`);
            else if (Math.abs(dv - av) <= 1e-9 * Math.max(1, Math.abs(av))) hatalar.add(`${di + 1}. çeldirici doğru cevaba eşit çıkıyor: ${d}`);
          });
          if (ornekler.length < 3) ornekler.push({ html, secenek, dogru: QB.answerString ? QB.answerString(inst, "tr") : String(inst.answer) });
        } catch (e) { hatalar.add(e.message); }
      }
      kurgular.push({ hatalar: [...hatalar], ornekler });
    }
  }
  return { genel, kurgular };
}

// ---------- dosyalar ----------
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function htmlReport(j, rapor, o, kaynak) {
  const k = j.kurgular || [];
  const parts = k.map((kg, i) => {
    const r = rapor.kurgular[i] || { hatalar: [], ornekler: [] };
    return `<section><h2>Kurgu ${i + 1}: ${esc(kg.ozet || "")}</h2>
${r.hatalar.length ? `<p class="h">Hata: ${r.hatalar.map(esc).join("<br>")}</p>` : `<p class="ok">Motor denetimi: OK</p>`}
${r.ornekler.map((x, n) => `<div class="q"><b>Örnek ${n + 1}</b>${x.html}<ol type="A">${x.secenek.map((c) => `<li>${esc(c)}</li>`).join("")}</ol><p>Doğru cevap: <b>${esc(x.dogru)}</b></p></div>`).join("\n")}
</section>`;
  }).join("\n");
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>EVREN taslak: ${esc(o.konuAd)}</title>
<style>body{font-family:system-ui,sans-serif;max-width:860px;margin:2em auto;padding:0 1em;line-height:1.5}
.q{border:1px solid #ccc;border-radius:8px;padding:.6em 1em;margin:.8em 0}.h{color:#b00020}.ok{color:#1b7a1b}.uyari{background:#fff4d6;padding:.6em 1em;border-radius:8px}</style></head><body>
<h1>EVREN soru kalıbı taslağı</h1>
<p>Konu: <b>${esc(o.konuAd)}</b> · ${o.sinif}. sınıf · ${Object.keys(LEVELS)[o.level - 1]} · model: ${esc(kaynak)}</p>
<p class="uyari">Bu bir taslaktır. Sitede yayınlanmadan önce bir öğretmen/kalıp yazarı soruları, sayıların gerçekliğini ve cevabı kontrol etmeli; şekil eklenmeli (docs/kalip-yazari.md).</p>
${rapor.genel.length ? `<p class="h">Kalıp motora eklenemedi: ${rapor.genel.map(esc).join("<br>")}</p>` : ""}
${parts}
</body></html>`;
}

function jsDraft(tpl) {
  const J = (x) => JSON.stringify(x);
  const kurgu = (k) => `        {
          vars: ${J(k.vars)},
          answer: ${J(k.answer)},
          distractors: ${J(k.distractors)},
          // figure: (v, f) => { ... }  // TODO: figures.js sahne parçalarıyla şekil
          text: X((w) => w(${J(k.text.tr)},
            ${J(k.text.en)},
            ${J(k.text.de)})),${k.steps ? `
          steps: ${J(k.steps)},` : ""}
        },`;
  const list = tpl.scenarios || [{ vars: tpl.vars, answer: tpl.answer, distractors: tpl.distractors, text: tpl.text, steps: tpl.steps }];
  return `// TASLAK — EVREN çıktısı (tools/evren-kalip.js, ${new Date().toISOString().slice(0, 10)}).
// Bu dosyayı doğrudan questions/ altına koymayın: docs/kalip-yazari.md kurallarına göre kalıp yazarı
// iskelet.js ile kalıbı açar, metinleri/sayıları denetler, şekil ve SOLVERS yazar.
  {
    const { X } = QB.ORTAK;
    QB.add({
      id: "TODO-id", subject: "fizik", topic: ${J(tpl.topic)}, grade: ${tpl.grade}, level: ${tpl.level},
      unit: ${J(tpl.unit)},${tpl.decimals !== undefined ? ` decimals: ${tpl.decimals},` : ""}
      scenarios: [
${list.map(kurgu).join("\n")}
      ],
    });
  }
`;
}

// ---------- ana akış ----------
(async () => {
  if (has("--modeller")) {
    const r = await api("/models");
    const ids = (r.data || []).map((m) => m.id);
    console.log(ids.length ? ids.join("\n") : JSON.stringify(r, null, 2));
    return;
  }
  const konu = arg("--konu"), sinif = Number(arg("--sinif", 9)), zorluk = arg("--zorluk", "kolay"), kurgu = Number(arg("--kurgu", 5));
  const dosya = arg("--dosya");
  if (!konu && !dosya) {
    console.log("kullanım: node tools/evren-kalip.js --konu <konu> [--sinif 9] [--zorluk kolay|orta|zor] [--kurgu 5] [--istek \"...\"] [--model auto] [--kuru]\n" +
      "          node tools/evren-kalip.js --modeller\n          node tools/evren-kalip.js --dosya <taslak.json>");
    process.exit(2);
  }
  if (![9, 10, 11, 12].includes(sinif)) die("--sinif 9, 10, 11 ya da 12 olmalı");
  const level = LEVELS[zorluk];
  if (!level) die("--zorluk kolay, orta ya da zor olmalı");
  if (!(kurgu >= 1 && kurgu <= 8)) die("--kurgu 1-8 arası olmalı");

  let j, kaynak, o;
  if (dosya) {
    j = JSON.parse(fs.readFileSync(dosya, "utf8"));
    const m = j._evren || {};
    o = { konu: konu || m.konu, sinif: m.sinif || sinif, level: m.level || level };
    if (!o.konu) die("--dosya ile --konu da verin (taslakta konu bilgisi yok)");
    o.konuAd = topicInfo(o.konu).ad;
    kaynak = m.model || "dosya";
  } else {
    const t = topicInfo(konu);
    o = { konu, konuAd: t.ad, sinif, level, kurgu, istek: arg("--istek", ""), ornekler: t.ornekler };
    const messages = buildPrompt(o);
    if (has("--kuru")) { for (const m of messages) console.log(`===== ${m.role} =====\n${m.content}\n`); return; }
    console.log(`EVREN'e soruluyor (model: ${MODEL}, konu: ${t.ad}, ${sinif}. sınıf, ${zorluk}, ${kurgu} kurgu)…`);
    const r = await api("/chat/completions", { model: MODEL, messages, temperature: 0.7 });
    const content = r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content;
    kaynak = r.model || MODEL;
    try { j = parseJson(content); } catch (e) {
      die(`EVREN'in cevabı okunamadı (${e.message}). Tekrar deneyin ya da başka bir --model seçin.\n${String(content).slice(0, 600)}`, 1);
    }
    j._evren = { model: kaynak, konu, sinif, level, tarih: new Date().toISOString() };
  }

  let tpl, rapor;
  try { tpl = toTemplate(j, o); rapor = check(tpl); } catch (e) { tpl = null; rapor = { genel: [e.message], kurgular: [] }; }

  const out = path.resolve(ROOT, arg("--cikti", "taslak/evren"));
  fs.mkdirSync(out, { recursive: true });
  const stem = dosya ? path.basename(dosya, ".json") : `${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}-${o.konu}-${zorluk}`;
  const pJson = path.join(out, stem + ".json"), pHtml = path.join(out, stem + ".html"), pJs = path.join(out, stem + ".js");
  if (!dosya) fs.writeFileSync(pJson, JSON.stringify(j, null, 2) + "\n");
  fs.writeFileSync(pHtml, htmlReport(j, rapor, o, kaynak));
  if (tpl) fs.writeFileSync(pJs, jsDraft(tpl));

  const nHata = rapor.genel.length + rapor.kurgular.reduce((s, k) => s + k.hatalar.length, 0);
  console.log(`${(j.kurgular || []).length} kurgu · motor denetimi: ${nHata ? nHata + " hata" : "OK"}`);
  for (const m of rapor.genel) console.log("  HATA: " + m);
  rapor.kurgular.forEach((k, i) => k.hatalar.forEach((m) => console.log(`  kurgu ${i + 1}: ${m}`)));
  console.log(`Önizleme: ${path.relative(process.cwd(), pHtml)}`);
  if (!dosya) console.log(`Ham cevap: ${path.relative(process.cwd(), pJson)}`);
  if (tpl) console.log(`Kalıp taslağı: ${path.relative(process.cwd(), pJs)}`);
  process.exit(nHata ? 1 : 0);
})();
