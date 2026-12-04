#!/usr/bin/env node
// İçerik sürümü v1'i korur: ana (kurgusuz) alanları 4 Aralık 2026 (main ad6e2be) hâlinden farklılaşan
// kalıplara eski değerleri 'v1: { … }' alt nesnesi olarak yazar (engine.js → v1Tpl). Kurgu eklerken
// ana kalıbın vars/where/distractors/decimals/figure/statements/lures alanlarını değiştirdiysen ve
// tools/uyum.js (check.js) "uyum v1: <id>: … farklı" diyorsa kullan.
//   git worktree add <geçici-klasör> ad6e2be          (eski kodun kopyası; iş bitince worktree remove)
//   node tools/v1-koru.js <geçici-klasör> [id …]      (id verilmezse uyum farkı olan tüm kalıplar)
// Var olan v1 bloğu yeniden yazılır. Eski değer dosyadaki bir yardımcıya (ör. const tablo) dayanıyor
// ve o yardımcı değiştiyse araç bunu çözemez: sonda uyum yeniden denenir, kalan kalıplar elle düzeltilir.
"use strict";
const fs = require("fs");
const path = require("path");
const U = require("./uyum.js");

const ROOT = path.join(__dirname, "..");
const NL = "\n";
const MARK = "// İçerik sürümü v1";

// --- JS kaynağında nesne özelliklerini bulma (string, şablon dizgesi, yorum, regex atlanır) ---
function skipStr(s, i) {
  const q = s[i];
  i++;
  while (i < s.length) {
    const c = s[i];
    if (c === "\\") { i += 2; continue; }
    if (q === "`" && c === "$" && s[i + 1] === "{") { i = skipBlock(s, i + 1); continue; }
    if (c === q) return i + 1;
    i++;
  }
  throw new Error("dizge sonu yok");
}
function regexAllowed(s, i) {
  let j = i - 1;
  while (j >= 0 && /\s/.test(s[j])) j--;
  if (j < 0 || "(,=:[!&|?{};+-*%<>~^".includes(s[j])) return true;
  return /\b(return|typeof|case|in|of)$/.test(s.slice(Math.max(0, j - 7), j + 1));
}
function skipRegex(s, i) {
  i++;
  let cls = false;
  while (i < s.length) {
    const c = s[i];
    if (c === "\\") { i += 2; continue; }
    if (c === "[") cls = true;
    else if (c === "]") cls = false;
    else if (c === "/" && !cls) { i++; while (/[a-z]/.test(s[i])) i++; return i; }
    i++;
  }
  throw new Error("regex sonu yok");
}
function skipTrivia(s, i) {
  const c = s[i];
  if (c === '"' || c === "'" || c === "`") return skipStr(s, i);
  if (c === "/" && s[i + 1] === "/") return s.indexOf(NL, i);
  if (c === "/" && s[i + 1] === "*") return s.indexOf("*/", i) + 2;
  if (c === "/" && regexAllowed(s, i)) return skipRegex(s, i);
  return -1;
}
function skipBlock(s, i) {
  let d = 0;
  while (i < s.length) {
    const k = skipTrivia(s, i);
    if (k >= 0) { i = k; continue; }
    const c = s[i];
    if ("{[(".includes(c)) d++;
    else if ("}])".includes(c)) { d--; if (d === 0) return i + 1; }
    i++;
  }
  throw new Error("blok sonu yok");
}
// s[start] === "{": üst düzey özellikler [{ key, keyStart, vStart, vEnd }]
function props(s, start) {
  const end = skipBlock(s, start) - 1;
  const out = [];
  let i = start + 1;
  while (i < end) {
    while (i < end && /[\s,]/.test(s[i])) i++;
    if (s[i] === "/" && (s[i + 1] === "/" || s[i + 1] === "*")) { i = skipTrivia(s, i); continue; }
    if (i >= end) break;
    const ks = i;
    let key;
    if (s[i] === '"' || s[i] === "'") { const e = skipStr(s, i); key = s.slice(i + 1, e - 1); i = e; }
    else if (s.startsWith("...", i)) { key = "..."; i += 3; }
    else { const m = /^[\w$]+/.exec(s.slice(i, i + 80)); if (!m) throw new Error("anahtar okunamadı: " + s.slice(i, i + 40)); key = m[0]; i += key.length; }
    while (/\s/.test(s[i])) i++;
    let vs, ve;
    if (s[i] === ":" || key === "...") {
      if (s[i] === ":") i++;
      while (/\s/.test(s[i])) i++;
      vs = i;
      while (i < end) {
        const k = skipTrivia(s, i);
        if (k >= 0) { i = k; continue; }
        if ("{[(".includes(s[i])) { i = skipBlock(s, i); continue; }
        if (s[i] === ",") break;
        i++;
      }
      ve = i;
      while (/\s/.test(s[ve - 1])) ve--;
    } else if (s[i] === "(") { vs = ks; i = skipBlock(s, i); while (/\s/.test(s[i])) i++; i = skipBlock(s, i); ve = i; }
    else { vs = ks; ve = i; }
    out.push({ key, keyStart: ks, vStart: vs, vEnd: ve });
  }
  return out;
}
function findTpl(s, id) {
  const m = new RegExp("\\bid:\\s*[\"']" + id.replace(/[-.]/g, "\\$&") + "[\"']").exec(s);
  if (!m) return -1;
  for (let j = m.index; j >= 0; j--) {
    if (s[j] !== "{") continue;
    try { if (props(s, j).some((x) => x.key === "id" && x.keyStart === m.index)) return j; } catch { /* üst nesne değil */ }
  }
  return -1;
}
const lineIndent = (s, k) => k - (s.lastIndexOf(NL, k) + 1);
const reind = (l, d) => (d > 0 ? " ".repeat(d) + l : l.slice(Math.min(-d, l.length - l.trimStart().length)));
const qfiles = (r) => fs.readdirSync(path.join(r, "questions")).filter((f) => f.endsWith(".js"));
const read = (r, f) => fs.readFileSync(path.join(r, "questions", f), "utf8");
const ser = (v) => (typeof v === "function" ? v.toString() : JSON.stringify(v, (k, x) => (typeof x === "function" ? x.toString() : x)));

function protect(oldRoot, ids) {
  const A = U.load(oldRoot), B = U.load(ROOT);
  const done = [];
  for (const id of ids) {
    const a = A.templates.find((t) => t.id === id), b = B.templates.find((t) => t.id === id);
    if (!a || !b) { console.log(`${id}: kalıp ${a ? "yeni kodda" : "eski kodda"} yok, atlandı`); continue; }
    const keys = [...new Set([...Object.keys(a), ...Object.keys(b)])];
    const fields = keys.filter((k) => !["scenarios", "steps", "v1"].includes(k) && ser(a[k]) !== ser(b[k]));
    const solDiff = ser(A.SOLUTIONS[id]) !== ser(B.SOLUTIONS[id]) && !b.steps;
    if (!fields.length && !solDiff) { console.log(`${id}: ana alanlar aynı (fark başka yerde: figures.js yardımcısı, _mufredat.js, seviye …) — elle bak`); continue; }
    const mf = qfiles(oldRoot).find((f) => findTpl(read(oldRoot, f), id) >= 0);
    const ms = read(oldRoot, mf);
    const mp = props(ms, findTpl(ms, id));
    const parts = fields.map((f) => {
      const p = mp.find((x) => x.key === f);
      if (!p) return { text: `${f}: undefined`, ind: 0 };
      const src = ms.slice(p.vStart, p.vEnd);
      return { text: p.vStart === p.keyStart ? src : `${f}: ${src}`, ind: lineIndent(ms, p.keyStart) };
    });
    if (solDiff) {
      const sf = qfiles(oldRoot).find((f) => read(oldRoot, f).includes(`"${id}": {`));
      if (sf) {
        const cs = read(oldRoot, sf), k = cs.indexOf(`"${id}": {`), st = cs.indexOf("{", k);
        parts.push({ text: `steps: ${cs.slice(st, skipBlock(cs, st))}`, ind: lineIndent(cs, k) });
      }
    }
    const nf = qfiles(ROOT).find((f) => findTpl(read(ROOT, f), id) >= 0);
    let ns = read(ROOT, nf);
    let np = props(ns, findTpl(ns, id));
    const old = np.find((x) => x.key === "v1");
    if (old) {
      const ls = ns.lastIndexOf(NL, ns.lastIndexOf(MARK, old.keyStart)) + 1;
      let e = old.vEnd;
      if (ns[e] === ",") e++;
      ns = ns.slice(0, ls) + ns.slice(ns.indexOf(NL, e) + 1);
      np = props(ns, findTpl(ns, id));
    }
    const at = np.find((x) => x.key === "scenarios") || np[np.length - 1];
    const lineStart = ns.lastIndexOf(NL, at.keyStart) + 1;
    const indent = " ".repeat(lineIndent(ns, at.keyStart));
    const eol = ns.includes("\r\n") ? "\r\n" : NL;
    const body = parts.map((x) => indent + "  " + x.text.split(/\r?\n/).map((l, i) => (i ? reind(l, indent.length + 2 - x.ind) : l)).join(eol) + "," + eol).join("");
    // 'scenarios' satırının (kurgusuz kalıpta son özelliğin satırının) önüne
    if (lineStart <= findTpl(ns, id)) { console.log(`${id}: kalıp tek satırda, v1 elle eklenmeli`); continue; }
    const text = `${indent}${MARK} (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)${eol}${indent}v1: {${eol}${body}${indent}},${eol}`;
    ns = ns.slice(0, lineStart) + text + ns.slice(lineStart);
    fs.writeFileSync(path.join(ROOT, "questions", nf), ns);
    done.push(id);
    console.log(`${id} (${nf}): v1 ← ${fields.concat(solDiff ? ["steps"] : []).join(", ")}`);
  }
  return done;
}

if (require.main === module) {
  const [oldRoot, ...ids] = process.argv.slice(2);
  if (!oldRoot) { console.log("Kullanım: node tools/v1-koru.js <ad6e2be-kopyası> [id …]"); process.exit(2); }
  const failing = (only) => U.run({ only }).errors.map((e) => (/^uyum v1: ([^:]+): .*tohum\)$/.exec(e) || [])[1]).filter(Boolean);
  const list = ids.length ? ids : failing(() => true);
  if (!list.length) { console.log("uyum v1: kalıp farkı yok"); process.exit(0); }
  protect(path.resolve(oldRoot), list);
  const left = failing((id) => list.includes(id));
  console.log(left.length ? `Hâlâ farklı (elle düzelt): ${left.join(", ")}` : `uyum v1: ${list.length} kalıp eski hâliyle aynı`);
  process.exit(left.length ? 1 : 0);
}
