// Denetim araçlarının ortak yardımcıları: argüman okuma, tüm dosyaları yükleme (kalıp → dosya
// eşlemesiyle) ve kalıp süzme.  Kullanan araçlar: check.js, dogruluk.js, kurgu-tekrar.js, kalip-al.js.
//   --id a,b,c        yalnız bu kalıplar (* joker: fiz-hareket-*); birden çok kez verilebilir
//   --dosya q/x.js    yalnız bu dosyadaki kalıplar (virgülle birden çok)
//   --konu hareket    yalnız bu konudaki kalıplar (tpl.topic; virgülle birden çok)
//   --ornek N         tohum (örnek) sayısı
//   --sessiz          yalnız HATA/UYARI satırları + tek satır özet
// Süzme yalnız denetlenen kalıpları azaltır; motor ve şekil bağımlılıkları için tüm dosyalar yine yüklenir.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");

function parseArgs(argv) {
  const o = { ids: [], dosya: [], konu: [], ornek: null, sessiz: false, rest: [] };
  const list = (v) => String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
  for (let i = 0; i < argv.length; i++) {
    let a = argv[i], v = null;
    const eq = a.match(/^(--[\w-]+)=(.*)$/);
    if (eq) { a = eq[1]; v = eq[2]; }
    const val = () => (v !== null ? v : argv[++i]);
    if (a === "--id") o.ids.push(...list(val()));
    else if (a === "--dosya") o.dosya.push(...list(val()));
    else if (a === "--konu") o.konu.push(...list(val()));
    else if (a === "--ornek") { o.ornek = Number(val()); if (!(o.ornek > 0)) throw new Error("--ornek pozitif bir sayı olmalı"); }
    else if (a === "--sessiz") o.sessiz = true;
    else o.rest.push(argv[i]);
  }
  o.filtered = o.ids.length > 0 || o.dosya.length > 0 || o.konu.length > 0;
  return o;
}

const normFile = (f) => {
  const b = String(f).replace(/\\/g, "/").replace(/^\.\//, "");
  return b.startsWith("questions/") ? b : "questions/" + b.replace(/^.*\//, "");
};

// Tüm dosyaları yükler; her kalıbın (ve yükleme hatasının) hangi dosyadan geldiğini kaydeder.
function loadAll(globals) {
  const ctx = vm.createContext(globals || { console, Intl });
  const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
  ["config.js", "i18n.js", "faq.js", "engine.js", "figures.js"].forEach(load);
  const qFiles = fs.readdirSync(path.join(ROOT, "questions")).filter((f) => f.endsWith(".js")).sort();
  const fileOf = new Map(); // kalıp id → "questions/x.js"
  for (const f of qFiles) {
    const QB = ctx.QB, t0 = QB.templates.length, p0 = QB.problems.length;
    load("questions/" + f);
    for (const t of QB.templates.slice(t0)) fileOf.set(t.id, "questions/" + f);
    for (const p of QB.problems.slice(p0)) if (!fileOf.has(p.id)) fileOf.set(p.id, "questions/" + f);
  }
  return { ctx, QB: ctx.QB, qFiles, fileOf };
}

// Seçici: id → true/false.  Seçim yoksa her şey seçilir; --id, --dosya, --konu birleşim (veya) olarak uygulanır.
function selector(opts, fileOf, QB) {
  if (!opts.filtered) return () => true;
  const konu = new Set(opts.konu);
  const topicOf = new Map(QB ? QB.templates.map((t) => [t.id, t.topic || t.subject || ""]) : []);
  const res = opts.ids.map((p) => new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$"));
  const files = new Set(opts.dosya.map(normFile));
  return (id) => res.some((r) => r.test(id)) || files.has(fileOf.get(id)) || konu.has(topicOf.get(id));
}

// Seçimde eşleşmeyen desen/dosya varsa açıklayıcı hata metni döndürür.
function unmatched(opts, QB, fileOf) {
  const all = QB.templates.map((t) => t.id).concat(QB.problems.map((p) => p.id));
  const out = [];
  for (const p of opts.ids) {
    const r = new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
    if (!all.some((id) => r.test(id))) out.push(`--id ${p}: eşleşen kalıp yok`);
  }
  for (const f of opts.dosya) {
    const n = normFile(f);
    if (!fs.existsSync(path.join(ROOT, n))) out.push(`--dosya ${f}: dosya yok`);
    else if (![...fileOf.values()].includes(n)) out.push(`--dosya ${f}: dosyada kalıp yok`);
  }
  for (const k of opts.konu) if (!QB.templates.some((t) => (t.topic || t.subject) === k)) out.push(`--konu ${k}: bu konuda kalıp yok`);
  return out;
}

const fmtSec = (ms) => (ms / 1000).toFixed(1).replace(".", ",") + " s";

module.exports = { ROOT, parseArgs, loadAll, selector, unmatched, normFile, fmtSec };
