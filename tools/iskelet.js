#!/usr/bin/env node
// Kalıp iskeleti üreteci: yeni bir fizik kalıbının yapısını (kalıp nesnesi, N boş kurgu, SOLVERS taslağı,
// _mufredat.js satırı, gerekirse yeni soru dosyası + 4 HTML script satırı) tek komutla kurar.
//   node tools/iskelet.js --id <id> --sinif <9-12> --konu <konu> --zorluk <kolay|orta|zor> --tip <mc|statements|order|changes|yazili> --maarif <0|9-12>
//        [--aile <ad>] [--dosya questions/<dosya>.js] [--kurgu 5] [--solvers tools/solvers-<ad>.js] [--kuru]
// --kuru: hiçbir dosyaya yazmaz; üretilecek kodu ve değişecek dosyaları yazdırır.
// Üretilen iskelet "TODO" içerir; tools/check.js TODO kalmış kalıbı AÇIK HATA sayar (yanlışlıkla canlıya gitmesin).
// Yardımcılar questions/_ortak.js içindedir (QB.ORTAK: X, FC, L3, flags, flipLures, ...); iskelet bunları kullanır.
// Yalnız v2 görünür: yeni kalıp v1 listesinde (questions/_surum.js) olmadığından v1'de görünmez.
"use strict";
const fs = require("fs");
const path = require("path");
const S = require("./_secim.js");

const ROOT = S.ROOT;
const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const KURU = argv.includes("--kuru");
const die = (m) => { console.error("HATA: " + m); process.exit(2); };

const id = arg("--id"), sinif = Number(arg("--sinif")), konu = arg("--konu"), zorluk = arg("--zorluk"), tip = arg("--tip");
const maarifArg = arg("--maarif"), maarif = Number(maarifArg);
const aile = arg("--aile", ""), nK = Number(arg("--kurgu", 5));
if (maarifArg === undefined) { console.error("HATA: --maarif <0|9|10|11|12> zorunlu (Maarif programındaki sınıf; --sinif eski programın sınıfıdır, bunu varsayma; programda yoksa 0). _maarif.js FİZ koduna bak."); process.exit(2); }
if (!id || !sinif || !konu || !zorluk || !tip) {
  console.log("kullanım: node tools/iskelet.js --id <id> --sinif <9-12> --konu <konu> --zorluk <kolay|orta|zor> --tip <mc|statements|order|changes|yazili> [--aile <ad>] [--dosya questions/<dosya>.js] [--kurgu 5] [--solvers tools/solvers-<ad>.js] [--kuru]");
  process.exit(2);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) die("--id küçük harf, rakam ve tire içermeli (örn. fiz10-kaldirma-ornek)");
if (![0, 9, 10, 11, 12].includes(maarif)) die("--maarif 0, 9, 10, 11 ya da 12 olmalı");
if (![9, 10, 11, 12].includes(sinif)) die("--sinif 9, 10, 11 ya da 12 olmalı");
const LEVEL = { kolay: 1, orta: 2, zor: 3 }[zorluk];
if (!LEVEL) die("--zorluk kolay, orta ya da zor olmalı");
if (!["mc", "statements", "order", "changes", "yazili"].includes(tip)) die("--tip mc, statements, order, changes ya da yazili olmalı");
if (!(nK >= 1 && nK <= 12)) die("--kurgu 1-12 arası olmalı");
if (aile && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(aile)) die("--aile küçük harf ve tire içermeli");

// konu i18n.js'te tanımlı mı, id kullanılmış mı?
const { QB, ctx, qFiles } = S.loadAll({ console: { log() {}, warn() {}, error() {}, info() {} }, Intl });
const topics = Object.keys(ctx.QB_I18N.tr.topics);
if (!topics.includes(konu)) die(`'${konu}' konusu i18n.js'de yok. Tanımlı konular: ${topics.join(", ")}`);
if (QB.templates.some((t) => t.id === id) || QB.problems.some((p) => p.id === id)) die(`'${id}' kimliği zaten var`);

// dosya: verilmezse questions/fizik-<konu>-yeni.js
let dosya = arg("--dosya", `questions/fizik-${konu}-yeni.js`).replace(/\\/g, "/");
if (!dosya.startsWith("questions/")) dosya = "questions/" + dosya.replace(/^.*\//, "");
if (!/^questions\/[\w-]+\.js$/.test(dosya) || path.basename(dosya).startsWith("_")) die("--dosya questions/<ad>.js biçiminde olmalı ('_' ile başlayamaz)");
const dosyaYol = path.join(ROOT, dosya), dosyaVar = fs.existsSync(dosyaYol);
// solvers dosyası: --solvers ya da tools/solvers-<dosya adı, 'fizik-' önekiz>.js
const solvers = (arg("--solvers") || `tools/solvers-${path.basename(dosya, ".js").replace(/^fizik-/, "")}.js`).replace(/\\/g, "/");
if (!/^tools\/solvers-[\w-]+\.js$/.test(solvers)) die("--solvers tools/solvers-<ad>.js biçiminde olmalı");
const solversYol = path.join(ROOT, solvers), solversVar = fs.existsSync(solversYol);

const tarih = new Date().toISOString().slice(0, 10);
const q = (s) => JSON.stringify(s);
const L3s = (what) => `L3("TODO ${what} (tr)", "TODO ${what} (en)", "TODO ${what} (de)")`;

// ---- kurgu gövdeleri (tip başına) ----
const figure = (ind) => `${ind}figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },`;
const textStr = (ind, k) => `${ind}text: X((w) => w("TODO kurgu ${k} sorusu (tr)", "TODO scenario ${k} question (en)", "TODO Szenario ${k} Frage (de)")),`;
const stepsStr = (ind, k) => `${ind}steps: X((w) => [\n${ind}  w("TODO kurgu ${k} adım 1 (tr)", "TODO scenario ${k} step 1 (en)", "TODO Szenario ${k} Schritt 1 (de)"),\n${ind}  w("TODO kurgu ${k} adım 2 (tr)", "TODO scenario ${k} step 2 (en)", "TODO Szenario ${k} Schritt 2 (de)"),\n${ind}]),`;

function kurgu(k) {
  const I = "        ", H = `      { // k${k} TODO: durum/düzenek ${k} (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)\n`;
  const kapat = "      },\n";
  if (tip === "mc") return H +
    `${I}vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO\n` +
    `${I}answer: "a * b + 1", // TODO\n` +
    `${I}distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici\n` +
    figure(I) + "\n" + textStr(I, k) + "\n" + stepsStr(I, k) + "\n" + kapat;
  if (tip === "statements") return H +
    `${I}vars: { ...flags("a1", "a2", "a3"), tr1: "a1", tr2: "a2", tr3: "a3" }, // TODO: tr1..tr3 = yargı doğru mu (1/0); a1..a3 metindeki iddia varyantı\n` +
    `${I}statements: [\n${I}  { text: ${L3s("yargı 1")}, truth: "tr1" },\n${I}  { text: ${L3s("yargı 2")}, truth: "tr2" },\n${I}  { text: ${L3s("yargı 3")}, truth: "tr3" },\n${I}],\n` +
    figure(I) + "\n" + textStr(I, k) + "\n" + stepsStr(I, k) + "\n" + kapat;
  if (tip === "order") return H +
    `${I}vars: { a: { values: [2, 3, 5, 7] }, b: { values: [11, 13, 17] }, c: { values: [19, 23, 29] } }, // TODO\n` +
    `${I}items: { K: "a", L: "b", M: "c" }, // TODO: sıralanan büyüklük ifadeleri\n` +
    figure(I) + "\n" + textStr(I, k) + "\n" + stepsStr(I, k) + "\n" + kapat;
  if (tip === "changes") return H +
    `${I}vars: { a: { values: [2, 4, 6] }, b: { values: [3, 5, 7] }, j: { values: [0.5, 2, 3] } }, // TODO\n` +
    `${I}changes: [\n${I}  { label: ${L3s("büyüklük 1")}, before: "a", after: "a * j" },\n${I}  { label: ${L3s("büyüklük 2")}, before: "b", after: "b" },\n${I}],\n` +
    figure(I) + "\n" + textStr(I, k) + "\n" + stepsStr(I, k) + "\n" + kapat;
  // yazili: parts ana kalıpta; kurgu vars + text + figure taşır
  return H +
    `${I}vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO (parts ifadeleri bu değişkenleri kullanır)\n` +
    figure(I) + "\n" + textStr(I, k) + "\n" + kapat;
}

const yaziliParts = `    parts: [
      { kind: "number", points: 2, unit: "TODO", answer: "a * b + 1", decimals: 0, // TODO
        text: ${L3s("madde 1")},
        solution: ${L3s("madde 1 çözümü")} },
      { kind: "number", points: 2, unit: "TODO", answer: "a + b", decimals: 0, // TODO
        text: ${L3s("madde 2")},
        solution: ${L3s("madde 2 çözümü")} },
    ],
`;

const ust = [
  `    id: ${q(id)}, subject: "fizik", topic: ${q(konu)}, grade: ${sinif}, level: ${LEVEL},`,
  aile ? `    aile: ${q(aile)},` : null,
  tip === "mc" ? `    unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N` : null,
  tip === "statements" ? `    type: "statements", unit: "", lures: flipLures(), // TODO: lures yanılgıya göre değiştirilebilir` : null,
  tip === "order" ? `    type: "order", symbol: "x", // TODO: sembol` : null,
  tip === "changes" ? `    type: "changes",` : null,
  tip === "yazili" ? `    type: "yazili",` : null,
].filter(Boolean).join("\n");

const kullan = { mc: "X", statements: "X, L3, flags, flipLures", order: "X", changes: "X, L3", yazili: "X, L3" }[tip];
const govde = `${ust}
${tip === "yazili" ? yaziliParts : ""}    scenarios: [
${Array.from({ length: nK }, (_, i) => kurgu(i + 1)).join("")}    ],`.split("\n").map((l) => (l ? "  " + l : l)).join("\n");
const kalip = `
  // ---------- ISKELET ${id} (tools/iskelet.js, ${tarih}): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { ${kullan} } = QB.ORTAK;
    QB.add({
${govde}
    });
  }
`;

// ---- SOLVERS taslağı ----
const solverBody = {
  mc: `(s) => {\n  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan\n  return NaN;\n}`,
  statements: `{\n  statements: (s) => {\n    const k = s.kurgu; // TODO: her yargının doğruluğunu fizik modelinden bağımsız hesapla\n    return [NaN, NaN, NaN];\n  },\n}`,
  order: `{\n  order: (s) => {\n    const k = s.kurgu; // TODO: {K: değer, L: değer, M: değer} (büyükten küçüğe sıralanır)\n    return { K: NaN, L: NaN, M: NaN };\n  },\n}`,
  changes: `{\n  changes: (s) => {\n    const k = s.kurgu; // TODO: her büyüklük için [önce, sonra]\n    return [[NaN, NaN], [NaN, NaN]];\n  },\n}`,
  yazili: `{\n  parts: {\n    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)\n    1: (s) => NaN, // TODO: 2. madde\n  },\n}`,
}[tip];
const solverSatir = `S[${q(id)}] = ${solverBody};\n`;

// ---- dosya işlemleri (hepsi önce hesaplanır, sonra yazılır) ----
const yaz = []; // [yol, içerik, açıklama]
const oku = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

// soru dosyası
let soruDosya;
if (dosyaVar) {
  let s = oku(dosya);
  const m = [...s.matchAll(/^\}\)\(\);?\s*$/gm)].pop();
  if (m) soruDosya = s.slice(0, m.index) + kalip.replace(/^\n/, "\n") + s.slice(m.index);
  else soruDosya = s.replace(/\s*$/, "\n") + kalip.split("\n").map((l) => l.replace(/^ {2}/, "")).join("\n");
} else {
  soruDosya = `// FİZİK · ${konu} (${sinif}. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, ${tarih}).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (${solvers}) yeniden hesaplar.
(function () {
  "use strict";
${kalip}})();
`;
}
yaz.push([dosya, soruDosya, dosyaVar ? "kalıp eklendi (mevcut dosya)" : "yeni soru dosyası"]);

// 4 HTML: yeni dosya için script satırı (son questions/ script satırından sonra)
if (!dosyaVar) for (const page of ["index.html", "sorular.html", "ogretmen.html", "hesap.html"]) {
  const h = oku(page);
  if (h.includes(`src="${dosya}"`)) continue;
  const all = [...h.matchAll(/^([ \t]*)<script src="questions\/[^"]+"><\/script>[ \t]*\r?$/gm)];
  if (!all.length) die(`${page}: questions/ script satırı bulunamadı`);
  const son = all[all.length - 1], eol = h.indexOf("\n", son.index);
  yaz.push([page, h.slice(0, eol + 1) + `${son[1]}<script src="${dosya}"></script>\n` + h.slice(eol + 1), "script satırı"]);
}

// _mufredat.js
{
  const m = oku("questions/_mufredat.js");
  const son = [...m.matchAll(/^\}\);?\s*$/gm)].pop();
  if (!son) die("_mufredat.js sonu bulunamadı");
  const satir = `  ${q(id)}: ${maarif},  // --maarif elle verildi (${tarih}); _maarif.js ile doğrula, FİZ kodunu buraya yaz\n`;
  const baslik = `  // --- ${dosya} (iskelet) ---\n`;
  const varMi = new RegExp(`^\\s*// --- ${dosya.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\(iskelet\\) ---`, "m").test(m);
  yaz.push(["questions/_mufredat.js", m.slice(0, son.index) + (varMi ? "" : baslik) + satir + m.slice(son.index), "Maarif satırı"]);
}

// solvers
{
  let s;
  if (solversVar) {
    s = oku(solvers);
    if (s.includes(`S[${q(id)}]`)) die(`${solvers} içinde '${id}' zaten var`);
    const m = [...s.matchAll(/^module\.exports\s*=\s*\w+;?\s*$/gm)].pop();
    if (!m) die(`${solvers}: 'module.exports = S;' satırı bulunamadı; --solvers ile başka dosya ver`);
    s = s.slice(0, m.index) + solverSatir + "\n" + s.slice(m.index);
  } else {
    s = `// ${dosya} için bağımsız çözümler (tools/iskelet.js, ${tarih}): şablonun formüllerini kullanmaz; durumu benzetir.\n// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.\n"use strict";\nconst S = {};\n\n${solverSatir}\nmodule.exports = S;\n`;
  }
  yaz.push([solvers, s, solversVar ? "SOLVERS taslağı eklendi" : "yeni SOLVERS dosyası"]);
}

console.log(`iskelet: ${id} · ${sinif}. sınıf · ${konu} · ${zorluk} · ${tip}${aile ? " · aile " + aile : ""} · ${nK} kurgu`);
for (const [yol, , ac] of yaz) console.log(`  ${KURU ? "(kuru) " : ""}${yol}: ${ac}`);
if (KURU) {
  console.log("\n--- üretilecek kalıp kodu ---" + kalip);
  console.log("--- SOLVERS taslağı ---\n" + solverSatir);
  process.exit(0);
}
for (const [yol, icerik] of yaz) fs.writeFileSync(path.join(ROOT, yol), icerik);
console.log(`\nSıradaki adım: ${dosya} içindeki TODO'ları doldur (${nK} kurgu, tr/en/de), ${solvers} içine bağımsız çözümü yaz.`);
console.log(`Kontrol: node tools/check.js --id ${id} --sessiz && node tools/dogruluk.js --id ${id} --sessiz && node tools/kurgu-denetim.js --id ${id} --sessiz`);
console.log("(TODO kaldıkça check.js açık hata verir.)");
