#!/usr/bin/env node
// Tek kalıbın kaynağını çıkarır (100 KB'lık soru dosyasını baştan sona okumadan düzenlemek için).
//   node tools/kalip-al.js <id>                 → dosya + satır aralığı + kalıbın tam kaynağı (satır numaralı)
//   node tools/kalip-al.js <id> --kurgu N       → yalnız N. kurgunun (scenarios[N-1]) kaynağı
//   node tools/kalip-al.js <id> --ozet          → iskelet: konu, değişkenler, maddeler, kurgu sayısı,
//                                                 her kurgunun satır aralığı ve ilk Türkçe cümlesi
//   --ham: satır numarası yazmadan düz metin (Edit aracına kopyalamak için)
// İlgili yerler de satır numarasıyla yazılır: adım adım çözüm (cozumler.js / QB.solve),
// bağımsız çözüm (tools/dogruluk.js SOLVERS), Maarif sınıfı (_mufredat.js).
"use strict";
const fs = require("fs");
const path = require("path");
const S = require("./_secim.js");

const argv = process.argv.slice(2);
const flag = (f) => { const i = argv.indexOf(f); if (i >= 0) { argv.splice(i, 1); return true; } return false; };
const val = (f) => { const i = argv.indexOf(f); if (i >= 0) { const v = argv[i + 1]; argv.splice(i, 2); return v; } return null; };
const OZET = flag("--ozet"), HAM = flag("--ham");
const KURGU = val("--kurgu");
const ID = argv[0];
if (!ID) { console.log("Kullanım: node tools/kalip-al.js <id> [--kurgu N] [--ozet] [--ham]"); process.exit(2); }

// --- Küçük JS tarayıcı: dize/yorum/şablon dizesi/düzenli ifade içini atlayarak parantez eşler ---
function scan(src) {
  const opens = []; // { pos, ch, close, parent }
  const commas = []; // { pos, parent }
  const stack = [];
  let i = 0, last = ""; // last: son anlamlı karakter (düzenli ifade tahmini için)
  const n = src.length;
  const skipStr = (q) => { i++; while (i < n && src[i] !== q) { if (src[i] === "\\") i++; i++; } i++; };
  const skipTpl = () => { // ` … ` ; ${ görülünce kod moduna döner
    i++;
    while (i < n) {
      if (src[i] === "\\") { i += 2; continue; }
      if (src[i] === "`") { i++; return false; }
      if (src[i] === "$" && src[i + 1] === "{") { opens.push({ pos: i + 1, ch: "{", close: -1, parent: stack.length ? stack[stack.length - 1] : -1, tpl: true }); stack.push(opens.length - 1); i += 2; return true; }
      i++;
    }
    return false;
  };
  const regexOk = () => last === "" || /[(,=:[!&|?{};+\-*%<>~^]/.test(last) || /\b(return|typeof|case|in|of|void|delete)$/.test(src.slice(Math.max(0, i - 8), i).trimEnd());
  while (i < n) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") { while (i < n && src[i] !== "\n") i++; continue; }
    if (c === "/" && src[i + 1] === "*") { const e = src.indexOf("*/", i + 2); i = e < 0 ? n : e + 2; continue; }
    if (/\s/.test(c)) { i++; continue; }
    if (c === '"' || c === "'") { skipStr(c); last = "a"; continue; }
    if (c === "`") { skipTpl(); last = "a"; continue; }
    if (c === "/" && regexOk()) {
      i++; let cls = false;
      while (i < n && (src[i] !== "/" || cls)) { if (src[i] === "\\") i++; else if (src[i] === "[") cls = true; else if (src[i] === "]") cls = false; i++; }
      i++; while (i < n && /[a-z]/i.test(src[i])) i++;
      last = "a"; continue;
    }
    if (c === "{" || c === "[" || c === "(") {
      opens.push({ pos: i, ch: c, close: -1, parent: stack.length ? stack[stack.length - 1] : -1 });
      stack.push(opens.length - 1); i++; last = c; continue;
    }
    if (c === "}" || c === "]" || c === ")") {
      const k = stack.pop();
      if (k !== undefined) opens[k].close = i;
      if (k !== undefined && opens[k].tpl) { skipTpl(); last = "a"; continue; } // ${ … } bitti: şablon dizesi sürüyor
      i++; last = c; continue;
    }
    if (c === ",") commas.push({ pos: i, parent: stack.length ? stack[stack.length - 1] : -1 });
    last = c; i++;
  }
  return { opens, commas };
}

const lineOf = (src) => { const starts = [0]; for (let i = 0; i < src.length; i++) if (src[i] === "\n") starts.push(i + 1); return (p) => { let lo = 0, hi = starts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (starts[m] <= p) lo = m; else hi = m - 1; } return lo + 1; }; };
const innermost = (opens, p) => { let best = -1; opens.forEach((o, k) => { if (o.pos < p && o.close > p && (best < 0 || o.pos > opens[best].pos)) best = k; }); return best; };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const cache = new Map();
function parsed(rel) {
  if (!cache.has(rel)) {
    const src = fs.readFileSync(path.join(S.ROOT, rel), "utf8");
    cache.set(rel, { src, ...scan(src), line: lineOf(src), lines: src.split("\n") });
  }
  return cache.get(rel);
}

// Kalıp nesnesini bul: `id: "ID"` anahtarını içeren en içteki { … }
function findTemplate() {
  const qdir = path.join(S.ROOT, "questions");
  for (const f of fs.readdirSync(qdir).filter((x) => x.endsWith(".js")).sort()) {
    const rel = "questions/" + f, raw = fs.readFileSync(path.join(qdir, f), "utf8");
    const re = new RegExp(`\\bid\\s*:\\s*(["'\`])${esc(ID)}\\1`, "g");
    let m;
    while ((m = re.exec(raw))) {
      const P = parsed(rel);
      const k = innermost(P.opens, m.index);
      if (k >= 0 && P.opens[k].ch === "{") return { rel, P, obj: k };
    }
  }
  return null;
}

// Bir anahtarın değer aralığı: anahtardan aynı düzeydeki bir sonraki virgüle (ya da kapanışa) kadar
function valueRange(P, keyPos) {
  const e = innermost(P.opens, keyPos);
  const endObj = e >= 0 ? P.opens[e].close : P.src.length;
  const c = P.commas.find((x) => x.pos > keyPos && x.parent === e);
  return [keyPos, c && c.pos < endObj ? c.pos : endObj - 1];
}

// İlgili yerler: çözüm, SOLVERS, müfredat
function related() {
  const out = [];
  const files = fs.readdirSync(path.join(S.ROOT, "questions")).filter((x) => x.endsWith(".js")).sort().map((f) => "questions/" + f).concat(["tools/dogruluk.js"]);
  const key = new RegExp(`(["'])${esc(ID)}\\1\\s*:`, "g");
  for (const rel of files) {
    const raw = fs.readFileSync(path.join(S.ROOT, rel), "utf8");
    let m;
    while ((m = key.exec(raw))) {
      const P = parsed(rel);
      const [a, b] = valueRange(P, m.index);
      const what = rel === "tools/dogruluk.js" ? "SOLVERS" : rel.endsWith("_mufredat.js") ? "müfredat" : "çözüm adımları";
      out.push(`${what}: ${rel}:${P.line(a)}${P.line(b) > P.line(a) ? "-" + P.line(b) : ""}`);
    }
  }
  return out;
}

function printLines(P, from, to) {
  for (let l = from; l <= to; l++) {
    const t = P.lines[l - 1].replace(/\r$/, "");
    console.log(HAM ? t : `${String(l).padStart(6)}\t${t}`);
  }
}

const hit = findTemplate();
if (!hit) { console.log(`HATA:  '${ID}' kimlikli kalıp questions/*.js içinde bulunamadı`); process.exit(1); }
const { rel, P, obj } = hit;
const O = P.opens[obj];
const L1 = P.line(O.pos), L2 = P.line(O.close);

// scenarios dizisi ve öğeleri
let scen = null;
{
  const re = /\bscenarios\s*:\s*\[/g;
  re.lastIndex = O.pos;
  let m;
  while ((m = re.exec(P.src)) && m.index < O.close) {
    if (innermost(P.opens, m.index) !== obj) continue;
    const arrPos = m.index + m[0].length - 1;
    const ak = P.opens.findIndex((o) => o.pos === arrPos);
    // öğeler: dizinin kendi virgülleriyle ayrılan parçalar ({ … } ya da kurguYap(…) gibi çağrılar)
    const cuts = [arrPos, ...P.commas.filter((c) => c.parent === ak).map((c) => c.pos), P.opens[ak].close];
    const skip = (p) => { // boşluk ve yorumları atla
      for (;;) {
        while (p < P.src.length && /\s/.test(P.src[p])) p++;
        if (P.src.startsWith("//", p)) { while (p < P.src.length && P.src[p] !== "\n") p++; continue; }
        if (P.src.startsWith("/*", p)) { p = P.src.indexOf("*/", p) + 2; continue; }
        return p;
      }
    };
    const items = [];
    for (let j = 0; j + 1 < cuts.length; j++) {
      const a = skip(cuts[j] + 1), end = cuts[j + 1];
      if (a >= end) continue; // sondaki virgül
      let b = end - 1;
      while (b > a && /\s/.test(P.src[b])) b--;
      items.push([P.line(a), P.line(b)]);
    }
    scen = { from: P.line(arrPos), to: P.line(P.opens[ak].close), items };
    break;
  }
}

if (KURGU) {
  const k = Number(KURGU);
  if (!scen) { console.log(`HATA:  ${ID} kurgusuz (scenarios yok)`); process.exit(1); }
  if (!(k >= 1 && k <= scen.items.length)) { console.log(`HATA:  ${ID} için kurgu 1–${scen.items.length} arası olmalı`); process.exit(1); }
  const [a, b] = scen.items[k - 1];
  console.log(`${rel}:${a}-${b}  (${ID} kurgu ${k}/${scen.items.length}; kalıp ${L1}-${L2})`);
  printLines(P, a, b);
  process.exit(0);
}

if (!OZET) {
  console.log(`${rel}:${L1}-${L2}  (${ID}; ${L2 - L1 + 1} satır${scen ? `, ${scen.items.length} kurgu: ` + scen.items.map(([a, b], i) => `k${i + 1} ${a}-${b}`).join(", ") : ""})`);
  for (const r of related()) console.log("  " + r);
  printLines(P, L1, L2);
  process.exit(0);
}

// --- Özet: motoru yükleyip kalıbın iskeletini yaz ---
const { QB } = S.loadAll();
const tpl = QB.templates.find((t) => t.id === ID);
const prob = QB.problems.filter((p) => p.id === ID);
console.log(`${ID}  ${rel}:${L1}-${L2} (${L2 - L1 + 1} satır)`);
for (const r of related()) console.log("  " + r);
prob.forEach((p) => console.log(`  YÜKLEME HATASI: ${p.message}`));
if (!tpl) process.exit(prob.length ? 1 : 0);
const firstTr = (T) => {
  const t = T && T.text && (typeof T.text === "object" ? T.text.tr : T.text);
  const s = String(t || "").replace(/<svg[\s\S]*?<\/svg>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const m = s.match(/^.*?[.?!:](?=\s|$)/);
  const f = m ? m[0] : s;
  return f.length > 150 ? f.slice(0, 147) + "…" : f;
};
const varSum = (vars) => Object.entries(vars || {}).map(([k, v]) => {
  if (!v || typeof v !== "object") return `${k}=${JSON.stringify(v)}`;
  if (v.type) return `${k}:${v.type}`;
  if (v.values) return `${k}∈{${v.values.slice(0, 6).join(",")}${v.values.length > 6 ? ",…" : ""}}`;
  if (v.min !== undefined) return `${k}:${v.min}..${v.max}${v.step !== undefined ? "/" + v.step : ""}`;
  if (v.formula || v.expr) return `${k}=${v.formula || v.expr}`;
  return k;
}).join("  ");
const kind = QB.kindOf(tpl);
console.log(`  konu ${QB.topicOf(tpl)} · Maarif ${QB.maarifGrade ? QB.maarifGrade(tpl) || "-" : "-"} · eski sınıf ${tpl.grade || "-"} · zorluk ${QB.levelOf(tpl)} · tür ${kind}${tpl.figure ? " · şekilli" : ""}${tpl.unit !== undefined ? ` · birim "${tpl.unit}"` : ""}`);
if (tpl.vars) console.log(`  değişkenler: ${varSum(tpl.vars)}`);
if (tpl.where) console.log(`  where: ${typeof tpl.where === "function" ? "(işlev)" : JSON.stringify(tpl.where).slice(0, 160)}`);
if (typeof tpl.answer === "string") console.log(`  cevap: ${tpl.answer.slice(0, 160)}`);
if (tpl.parts) console.log(`  maddeler (${tpl.parts.length}): ${tpl.parts.map((p, i) => `${i + 1}.${p.kind}${p.answer && typeof p.answer === "string" ? "=" + p.answer.slice(0, 40) : ""}`).join("  ")}`);
if (tpl.statements) console.log(`  öncüller: ${tpl.statements.length}`);
if (tpl.bank) console.log(`  kavram varyantı: ${tpl.bank.length}`);
const steps = tpl.steps ? "kalıp içinde (steps)" : QB.SOLUTIONS && QB.SOLUTIONS[ID] ? "cozumler/QB.solve" : "yok";
console.log(`  çözüm adımları: ${steps}`);
console.log(`  ana metin: ${firstTr(tpl)}`);
const nK = Array.isArray(tpl.scenarios) ? tpl.scenarios.length : 0;
console.log(`  kurgu: ${nK || 1}${nK ? ` (scenarios ${scen ? scen.from + "-" + scen.to : "?"})` : " (kurgusuz)"}`);
for (let i = 0; i < nK; i++) {
  const T = QB.scenarioTpl(tpl, i), sc = tpl.scenarios[i];
  const own = Object.keys(sc).filter((k) => k !== "steps");
  const lr = scen && scen.items[i] ? `${scen.items[i][0]}-${scen.items[i][1]}` : "?";
  const extra = [own.length ? "alanlar: " + own.join(",") : "ana şablon", sc.steps ? "kendi steps" : "", sc.vars ? "vars: " + varSum(sc.vars).slice(0, 90) : ""].filter(Boolean).join(" · ");
  console.log(`  k${i + 1} ${lr}: ${firstTr(T)}  [${extra}]`);
}
