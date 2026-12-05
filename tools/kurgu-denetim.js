#!/usr/bin/env node
// Kurgu denetimi (denetim aracı; sitede kullanılmaz).  Her kalıbın her kurgusu için N tohumda, tr/en/de:
//   1. Yazı–çizgi çakışması: şekil gerçek tarayıcıda (Playwright, style.css .fig kuralları) çizilir; her <text>'in mürekkep
//      kutusu stroke'lu çizgi/yol/daire/dikdörtgenle (kesişme alanı ≥ 2 px²) ya da başka bir metinle (> 4 px²) örtüşüyorsa
//      ve şekil dışına taşıyorsa bulgu.
//   2. Sayı gerçekliği: tr kurgu metnindeki "sayı + birim", yakınındaki nesne anahtar sözcüğüne göre tools/gerceklik.json
//      aralığıyla karşılaştırılır (en az 12 tohum, yalnız metin; eşleşmeyen kurgu sessiz geçer).
//   3. Kurgu farklılığı: aynı kalıbın kurgu metinleri (sayısız) kelime 3-gram Jaccard > 0,6 → UYARI; şekilli kalıpta iki kurgunun
//      sayısız SVG'si aynıysa → "kurguya özel şekil yok" BULGU.
// Kullanım: node tools/kurgu-denetim.js --id a,b* | --konu x | --dosya questions/y.js [--ornek N=3] [--sessiz] [--katı] [--png <klasör>]
// Çıkış kodu: bulgu varsa 1 (uyarı çıkış kodunu etkilemez).  Seçim yoksa tüm kalıplar (yavaş; seçim ver).
"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const { pathToFileURL } = require("url");
const S = require("./_secim.js");

const T0 = Date.now();
const JACCARD_ESIK = 0.6;      // kurgu metinleri arası uyarı eşiği
const GERCEKLIK_TOHUM = 12;    // sayı gerçekliği için en az tohum sayısı (yalnız metin, ucuz)
const LANGS = ["tr", "en", "de"];

const opt = S.parseArgs(process.argv.slice(2));
const STRICT = opt.rest.some((a) => a === "--katı" || a === "--kati");
let gizliHalo = 0;
const pngIdx = opt.rest.indexOf("--png");
const pngDir = pngIdx >= 0 ? opt.rest[pngIdx + 1] : null;
if (pngIdx >= 0 && (!pngDir || pngDir.startsWith("--"))) { console.log("HATA: --png bir klasör ister"); process.exit(2); }
if (!opt.filtered && !opt.sessiz) console.log("not: seçim verilmedi, tüm kalıplar denetlenecek (--id/--konu/--dosya ile daralt)");
const N = opt.ornek || 3;

const { QB, fileOf } = S.loadAll();
const bad = opt.filtered ? S.unmatched(opt, QB, fileOf) : [];
if (bad.length) { bad.forEach((m) => console.log("HATA:  " + m)); process.exit(2); }
const sel = S.selector(opt, fileOf, QB);
const tpls = QB.templates.filter((t) => sel(t.id));

const GER = JSON.parse(fs.readFileSync(path.join(__dirname, "gerceklik.json"), "utf8"));

// ---------- yardımcılar ----------
const gen = (tpl, seedNo, k, lang) => {
  const inst = QB.generate(tpl, `den|${tpl.id}|${seedNo}`, k);
  return QB.renderParts(inst, lang);
};
const plain = (h) => String(h || "")
  .replace(/<sup>([^<]*)<\/sup>/g, "^$1").replace(/<sub>([^<]*)<\/sub>/g, "_$1")
  .replace(/<[^>]+>/g, "").replace(/&nbsp;|&#160;/g, " ").replace(/&minus;/g, "-").replace(/&amp;/g, "&")
  .replace(/[\u00a0\u202f\u2009]/g, " ").replace(/\u2212/g, "-");
const fmtVal = (v) => String(Math.round(v * 1e6) / 1e6).replace(".", ",");

const findings = [];  // {tur, id, kurgu, anahtar, satir, ornek:{seed,lang,svg}, seeds:Set}
const warnings = [];
function addFinding(f) {
  const key = [f.tur, f.id, f.kurgu, f.anahtar].join("|");
  let e = findings.find((x) => x._k === key);
  if (!e) { e = Object.assign({ _k: key, ornekler: [] }, f); findings.push(e); }
  e.ornekler.push({ seed: f.seed, lang: f.lang, svg: f.svg });
}

// ---------- 2. sayı gerçekliği ----------
const NUM = "(?:\\d{1,3}(?: \\d{3})+|\\d+)(?:[.,]\\d+)?(?:\\s*[×x·]\\s*10\\^?\\s*-?\\d+)?";
const unitAll = [];
for (const [olcu, m] of Object.entries(GER.birimler)) for (const [u, f] of Object.entries(m)) unitAll.push({ u, olcu, f });
unitAll.sort((a, b) => b.u.length - a.u.length);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const QRE = new RegExp(`(${NUM})\\s*(${unitAll.map((x) => esc(x.u)).join("|")})(?![\\p{L}\\p{N}²³/^])`, "gu");
const parseNum = (s) => {
  let t = s.replace(/ (?=\d{3})/g, "");
  const sci = t.match(/^(.*?)\s*[×x·]\s*10\^?\s*(-?\d+)$/);
  if (sci) return Number(sci[1].replace(",", ".")) * Math.pow(10, Number(sci[2]));
  return Number(t.replace(",", "."));
};
const kuralRe = GER.kurallar.map((r) => Object.assign({ hre: r.haric ? new RegExp(r.haric, "u") : null, re: new RegExp(`(?<![\\p{L}\\p{N}])(?:${r.anahtar})`, "gu") }, r));
const desenRe = GER.desenler.map((r) => Object.assign({ re: new RegExp(r.desen, "gu") }, r));

function gercekCheck(text) {
  const out = [];
  const t = plain(text).toLocaleLowerCase("tr");
  // cümlelere ayır (ondalık virgül/nokta bölünmez: nokta + boşluk)
  let off = 0;
  for (const sent of t.split(/(?<=[.?!])\s+/)) {
    const base = t.indexOf(sent, off); off = base + sent.length;
    const kw = [];
    for (const r of kuralRe) { if (r.hre && r.hre.test(sent)) continue; r.re.lastIndex = 0; let m; while ((m = r.re.exec(sent))) { kw.push({ r, s: m.index, e: m.index + m[0].length, txt: m[0] }); if (m.index === r.re.lastIndex) r.re.lastIndex++; } }
    QRE.lastIndex = 0; let q;
    while ((q = QRE.exec(sent))) {
      const unit = unitAll.find((x) => x.u === q[2]);
      const raw = parseNum(q[1]);
      if (!Number.isFinite(raw)) continue;
      const v = raw * unit.f[0] + unit.f[1];
      const qs = q.index, qe = q.index + q[0].length;
      let best = null;
      for (const k of kw) {
        if (k.r.olcu !== unit.olcu || (k.r.once && k.s >= qs)) continue;   // once: anahtar sayıdan önce gelmeli
        const gap = k.e <= qs ? qs - k.e : k.s >= qe ? k.s - qe : 0;
        if (gap > 80) continue;
        if (!best || gap < best.gap || (gap === best.gap && k.txt.length > best.k.txt.length)) best = { k, gap };
      }
      let rule = best && best.k.r, anahtar = best && best.k.txt;
      if (!rule) { rule = GER.genel.find((g) => g.olcu === unit.olcu); anahtar = "(genel)"; }
      if (rule && (v < rule.min || v > rule.max)) out.push({ anahtar, satir: `${q[0].trim()} ↔ "${anahtar}" beklenen ${fmtVal(rule.min)}–${fmtVal(rule.max)} ${Object.keys(GER.birimler[unit.olcu])[0]}` });
    }
    for (const d of desenRe) {
      d.re.lastIndex = 0; let m;
      while ((m = d.re.exec(sent))) {
        const v = parseNum(m[1]);
        if (Number.isFinite(v) && (v < d.min || v > d.max)) out.push({ anahtar: d.aciklama || d.olcu, satir: `${fmtVal(v)} ↔ ${d.aciklama || d.olcu} beklenen ${fmtVal(d.min)}–${fmtVal(d.max)}` });
        if (m.index === d.re.lastIndex) d.re.lastIndex++;
      }
    }
  }
  return out;
}

// ---------- 3. kurgu farklılığı ----------
const strip = (s) => plain(s).toLocaleLowerCase("tr").replace(/\d+(?:[.,]\d+)?/g, "#").replace(/[^\p{L}#\s]/gu, " ").split(/\s+/).filter(Boolean);
const grams = (w) => { const s = new Set(); for (let i = 0; i + 3 <= w.length; i++) s.add(w.slice(i, i + 3).join(" ")); return s; };
const jaccard = (a, b) => { if (!a.size && !b.size) return 1; let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i); };
const svgStrip = (s) => s.replace(/\d+(?:\.\d+)?/g, "#");

// ---------- ana döngü: üretim ----------
const figs = new Map();   // svg metni → [{id,kurgu,seed,lang}]
let nKurgu = 0, nUret = 0;
const kurguStem = new Map(), kurguSvg = new Map();
for (const tpl of tpls) {
  const K = QB.kurguCount(tpl);
  nKurgu += K;
  for (let k = 0; k < K; k++) {
    for (let s = 0; s < Math.max(N, GERCEKLIK_TOHUM); s++) {
      let tr;
      try { tr = gen(tpl, s, k, "tr"); } catch (e) { if (s === 0) { addFinding({ tur: "üretim", id: tpl.id, kurgu: k + 1, anahtar: "hata", satir: "üretim hatası: " + e.message, seed: s, lang: "tr" }); } continue; }
      for (const g of gercekCheck(tr.stem + " " + (tr.statements || []).join(" ") + " " + tr.ask)) addFinding(Object.assign({ tur: "gerçeklik", id: tpl.id, kurgu: k + 1, seed: s, lang: "tr" }, g));
      if (s === 0) { kurguStem.set(tpl.id + "#" + k, strip(tr.stem + " " + tr.ask)); kurguSvg.set(tpl.id + "#" + k, tr.figure ? svgStrip(tr.figure) : ""); }
      if (s < N) for (const lang of LANGS) {
        let p = lang === "tr" ? tr : null;
        try { p = p || gen(tpl, s, k, lang); } catch (e) { continue; }
        if (!p.figure) continue;
        nUret++;
        if (!figs.has(p.figure)) figs.set(p.figure, []);
        figs.get(p.figure).push({ id: tpl.id, kurgu: k + 1, seed: s, lang });
      }
    }
  }
  if (K > 1) {
    const g = [];
    for (let k = 0; k < K; k++) g.push(grams(kurguStem.get(tpl.id + "#" + k) || []));
    const sim = [];
    for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) { const j = jaccard(g[a], g[b]); if (j > JACCARD_ESIK) sim.push(`k${a + 1}~k${b + 1} ${fmtVal(Math.round(j * 100) / 100)}`); }
    if (sim.length) warnings.push(`${tpl.id}: kurgu metinleri çok benzer, yalnız bağlam değişmiş olabilir (${sim.join(", ")})`);
    const same = [];
    for (let a = 0; a < K; a++) for (let b = a + 1; b < K; b++) { const x = kurguSvg.get(tpl.id + "#" + a); if (x && x === kurguSvg.get(tpl.id + "#" + b)) same.push(`k${a + 1}=k${b + 1}`); }
    if (same.length) addFinding({ tur: "şekil", id: tpl.id, kurgu: "-", anahtar: "aynı svg", satir: `kurguya özel şekil yok (sayısız SVG aynı: ${same.join(", ")})`, seed: 0, lang: "tr" });
  }
}

// ---------- 1. yazı–çizgi çakışması (tarayıcı) ----------
function pageHtml() {
  const css = fs.readFileSync(path.join(S.ROOT, "style.css"), "utf8");
  const lines = css.split("\n");
  const fontFaces = (css.match(/@font-face\s*\{[^}]*\}/g) || []).map((b) => b.replace(/url\("(fonts\/[^"]+)"\)/g, (_, f) => `url("${pathToFileURL(path.join(S.ROOT, f)).href}")`)).join("\n");
  const root = (css.match(/^:root\s*\{[\s\S]*?^\}/m) || [""])[0];
  const fig = lines.filter((l) => /^\s*\.fig[ .,{:]/.test(l)).join("\n");
  return `<!doctype html><meta charset="utf-8"><style>${fontFaces}\n${root}\nbody{margin:0;background:#fff;color:#18222d}\n${fig}</style><body><div id="c"></div>`;
}

const ANALYZE = async (svgs, strict) => {
  const c = document.getElementById("c");
  const out = [];
  const polyArea = (p) => { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return Math.abs(a) / 2; };
  const clip = (subject, quad) => {  // Sutherland–Hodgman; quad dışbükey
    let sgn = 0; { let a = 0; for (let i = 0; i < 4; i++) { const q = quad[(i + 1) % 4]; a += quad[i][0] * q[1] - q[0] * quad[i][1]; } sgn = a >= 0 ? 1 : -1; }
    let outp = subject;
    for (let i = 0; i < 4 && outp.length; i++) {
      const A = quad[i], B = quad[(i + 1) % 4];
      const inside = (P) => sgn * ((B[0] - A[0]) * (P[1] - A[1]) - (B[1] - A[1]) * (P[0] - A[0])) >= 0;
      const inter = (P, Q) => { const x1 = P[0], y1 = P[1], x2 = Q[0], y2 = Q[1], x3 = A[0], y3 = A[1], x4 = B[0], y4 = B[1]; const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4); const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d; return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)]; };
      const inp = outp; outp = [];
      for (let j = 0; j < inp.length; j++) {
        const P = inp[j], Q = inp[(j + 1) % inp.length];
        if (inside(Q)) { if (!inside(P)) outp.push(inter(P, Q)); outp.push(Q); } else if (inside(P)) outp.push(inter(P, Q));
      }
    }
    return outp;
  };
  const aabb = (q) => { const xs = q.map((p) => p[0]), ys = q.map((p) => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  for (let idx = 0; idx < svgs.length; idx++) {
    c.innerHTML = svgs[idx];
    const svg = c.querySelector("svg");
    const res = [];
    if (!svg) { out.push(res); continue; }
    const vb = svg.viewBox.baseVal;
    const inv = svg.getScreenCTM().inverse();
    const skip = (el) => el.closest("defs,marker,clipPath,mask,pattern,symbol");
    const apply = (m, x, y) => { const p = new DOMPoint(x, y).matrixTransform(m); return [p.x, p.y]; };
    // metinler
    const texts = [];
    for (const t of svg.querySelectorAll("text")) {
      if (skip(t)) continue;
      const cs = getComputedStyle(t);
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) continue;
      const str = t.textContent.replace(/\s+/g, " ").trim();
      if (!str) continue;
      const bb = t.getBBox();
      if (!(bb.width > 0)) continue;
      const fs = parseFloat(cs.fontSize) || 13;
      const M = inv.multiply(t.getScreenCTM());
      let y0, y1;
      const ya = parseFloat(t.getAttribute("y"));
      if (t.querySelector("tspan[dy],tspan[y]") || !Number.isFinite(ya)) { y0 = bb.y + bb.height * 0.15; y1 = bb.y + bb.height * 0.85; }
      else {
        const db = cs.dominantBaseline;
        const ctr = db === "central" || db === "middle" ? ya : db === "hanging" ? ya + 0.4 * fs : ya - 0.27 * fs;
        y0 = ctr - 0.4 * fs; y1 = ctr + 0.4 * fs;
      }
      const x0 = bb.x + 0.5, x1 = bb.x + bb.width - 0.5;
      const quad = [apply(M, x0, y0), apply(M, x1, y0), apply(M, x1, y1), apply(M, x0, y1)];
      // çizgilerle testte 1 px içeri çekilmiş kutu
      const ix0 = x0 + 1, ix1 = x1 - 1, iy0 = y0 + 1, iy1 = y1 - 1;
      const iq = ix1 > ix0 && iy1 > iy0 ? [apply(M, ix0, iy0), apply(M, ix1, iy0), apply(M, ix1, iy1), apply(M, ix0, iy1)] : quad;
      const halo = cs.stroke !== "none" && parseFloat(cs.strokeWidth) > 0 && /^stroke/.test(cs.paintOrder || "");
      texts.push({ str, quad, iq, box: aabb(quad), el: t, halo, qa: polyArea(quad) });
      const b = aabb(quad);
      if (b[0] < vb.x - 1 || b[1] < vb.y - 1 || b[2] > vb.x + vb.width + 1 || b[3] > vb.y + vb.height + 1) res.push({ tur: "taşma", metin: str, oge: "viewBox" });
    }
    // çizgi benzeri elemanlar
    const strokes = [], fills = [];
    for (const el of svg.querySelectorAll("line,polyline,polygon,rect,circle,ellipse,path")) {
      if (skip(el)) continue;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) continue;
      const hasStroke = !(cs.stroke === "none" || parseFloat(cs.strokeWidth) <= 0 || Number(cs.strokeOpacity) === 0);
      let fillLum = null;   // opak dolgu varsa ışıklılık 0..1
      {
        const m = /^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/.exec(cs.fill || "");
        if (m && /^(rect|circle|ellipse|polygon|path)$/i.test(el.tagName)) {
          const al = (m[4] === undefined ? 1 : Number(m[4])) * Number(cs.fillOpacity) * Number(cs.opacity);
          if (al >= 0.5) fillLum = (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) / 255;
        }
      }
      if (!hasStroke && fillLum === null) continue;
      const cls = el.getAttribute("class") || "";
      if (/\bliq\d?(-stroke)?\b|\bgrid\b/.test(cls)) continue;   // sıvı dolgusu ve ızgara bilerek yazının altında
      const M = inv.multiply(el.getScreenCTM());
      const sc = Math.sqrt(M.a * M.a + M.b * M.b) || 1;
      const w = Math.max(1, parseFloat(cs.strokeWidth) * sc);
      let pts = [], closed = false;
      const tag = el.tagName.toLowerCase();
      if (tag === "line") pts = [[el.x1.baseVal.value, el.y1.baseVal.value], [el.x2.baseVal.value, el.y2.baseVal.value]];
      else if (tag === "polyline" || tag === "polygon") { pts = [...el.points].map((p) => [p.x, p.y]); closed = tag === "polygon"; }
      else if (tag === "rect") { const x = el.x.baseVal.value, y = el.y.baseVal.value, ww = el.width.baseVal.value, hh = el.height.baseVal.value; pts = [[x, y], [x + ww, y], [x + ww, y + hh], [x, y + hh]]; closed = true; }
      else if (tag === "circle" || tag === "ellipse") {
        const cx = el.cx.baseVal.value, cy = el.cy.baseVal.value, rx = tag === "circle" ? el.r.baseVal.value : el.rx.baseVal.value, ry = tag === "circle" ? rx : el.ry.baseVal.value;
        for (let i = 0; i < 32; i++) pts.push([cx + rx * Math.cos(i * Math.PI / 16), cy + ry * Math.sin(i * Math.PI / 16)]);
        closed = true;
      } else {
        const L = el.getTotalLength(); const n = Math.max(2, Math.min(400, Math.ceil(L / 3)));
        for (let i = 0; i <= n; i++) { const p = el.getPointAtLength(L * i / n); pts.push([p.x, p.y]); }
        closed = /z\s*$/i.test(el.getAttribute("d") || "");
      }
      if (pts.length < 2) continue;
      pts = pts.map((p) => apply(M, p[0], p[1]));
      const spts = pts.slice();
      const oid = tag + (cls ? "." + cls.trim().split(/\s+/).join(".") : "");
      if (fillLum !== null) fills.push({ el, pts: spts, lum: fillLum, id: oid });
      if (!hasStroke) continue;
      if (closed) pts.push(pts[0]);
      strokes.push({ tag, cls, pts, w, id: (tag + (cls ? "." + cls.trim().split(/\s+/).join(".") : "")) });
    }
    // metin × çizgi
    for (const t of texts) {
      const hit = new Map();
      for (const s of strokes) {
        let tot = 0;
        for (let i = 0; i + 1 < s.pts.length; i++) {
          const [ax, ay] = s.pts[i], [bx, by] = s.pts[i + 1];
          const hw = s.w / 2;
          if (Math.max(ax, bx) + hw < t.box[0] || Math.min(ax, bx) - hw > t.box[2] || Math.max(ay, by) + hw < t.box[1] || Math.min(ay, by) - hw > t.box[3]) continue;
          const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
          if (len < 1e-6) continue;
          const nx = -dy / len * hw, ny = dx / len * hw;
          const rect = [[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]];
          const poly = clip(rect, t.iq);
          if (poly.length >= 3) tot += polyArea(poly);
        }
        if (tot >= 2) hit.set(s.id, Math.max(hit.get(s.id) || 0, tot));
      }
      for (const [oge, a] of hit) {
        if (!t.halo) { res.push({ tur: "çizgi", metin: t.str, oge, alan: Math.round(a) }); continue; }
        // halo'lu metin: ince çizginin kesmesi kabul (yalnız katı modda); çizgi metnin >%40'ını kaplıyorsa bulgu
        const s = strokes.find((x) => x.id === oge);
        let cov = 0;
        for (const st of strokes) if (st.id === oge) {
          for (let i = 0; i + 1 < st.pts.length; i++) {
            const [ax, ay] = st.pts[i], [bx, by] = st.pts[i + 1];
            const hw = st.w / 2;
            if (Math.max(ax, bx) + hw < t.box[0] || Math.min(ax, bx) - hw > t.box[2] || Math.max(ay, by) + hw < t.box[1] || Math.min(ay, by) - hw > t.box[3]) continue;
            const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy);
            if (len < 1e-6) continue;
            const nx = -dy / len * hw, ny = dx / len * hw;
            const poly = clip([[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], t.quad);
            if (poly.length >= 3) cov += polyArea(poly);
          }
        }
        if (s && cov / t.qa > 0.4) res.push({ tur: "çizgi-orta", metin: t.str, oge, alan: Math.round(a) });
        else if (strict) res.push({ tur: "çizgi-halo", metin: t.str, oge, alan: Math.round(a) });
        else res.push({ tur: "gizli-halo", metin: t.str, oge, alan: Math.round(a) });
      }
      // metin × dolu şekil
      for (const fl of fills) {
        const poly = clip(fl.pts, t.quad);
        if (poly.length < 3) continue;
        const a = polyArea(poly), frac = a / t.qa;
        const over = !!(t.el.compareDocumentPosition(fl.el) & Node.DOCUMENT_POSITION_FOLLOWING);   // şekil metnin üstüne çizilmiş
        if (over && frac >= 0.25) res.push({ tur: "dolu", metin: t.str, oge: fl.id + " (metni örtüyor)", alan: Math.round(a) });
        else if (!over && !t.halo && fl.lum < 0.4 && frac >= 0.1 && a >= 6) res.push({ tur: "dolu", metin: t.str, oge: fl.id + " (koyu zemin)", alan: Math.round(a) });
      }
    }
    // metin × metin
    for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
      const A = texts[i].box, B = texts[j].box;
      const w = Math.min(A[2], B[2]) - Math.max(A[0], B[0]), h = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
      if (w < 2 || h < 2 || w * h <= 4) continue;
      if (texts[i].str === texts[j].str) { const uni = (A[2] - A[0]) * (A[3] - A[1]) + (B[2] - B[0]) * (B[3] - B[1]) - w * h; if (w * h / uni > 0.7) continue; }
      res.push({ tur: "metin", metin: texts[i].str, oge: `"${texts[j].str}"`, alan: Math.round(w * h) });
    }
    out.push(res);
  }
  c.innerHTML = "";
  return out;
};

async function cizimDenetimi() {
  const svgs = [...figs.keys()];
  if (!svgs.length) return;
  let chromium;
  try { ({ chromium } = require("C:/Users/Dilara Koç/node_modules/playwright/index.js")); } catch (e) { ({ chromium } = require("playwright")); }
  const tmp = path.join(os.tmpdir(), "kurgu-denetim-" + process.pid + ".html");
  fs.writeFileSync(tmp, pageHtml());
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
    await page.goto(pathToFileURL(tmp).href);
    await page.evaluate(async () => { for (const w of [400, 700]) await document.fonts.load(`${w} 13px "Kalam"`, "Aç1ğş"); await document.fonts.ready; });
    const BATCH = 150;
    const png = [];
    for (let i = 0; i < svgs.length; i += BATCH) {
      const part = svgs.slice(i, i + BATCH);
      const res = await page.evaluate(`(${ANALYZE.toString()})(${JSON.stringify(part)}, ${STRICT})`);
      res.forEach((list, j) => {
        for (const r of list) for (const u of figs.get(part[j])) {
          if (r.tur === "gizli-halo") { gizliHalo++; continue; }
          addFinding({ tur: r.tur, id: u.id, kurgu: u.kurgu, anahtar: `${r.tur}|${r.metin}|${r.oge}`, satir: `"${r.metin}" ↔ ${r.oge}${r.alan ? ` (${r.alan} px²)` : ""}`, seed: u.seed, lang: u.lang, svg: part[j] });
        }
      });
    }
    if (pngDir) {
      fs.mkdirSync(pngDir, { recursive: true });
      const done = new Set();
      for (const f of findings) {
        if (!["çizgi", "çizgi-orta", "çizgi-halo", "dolu", "metin", "taşma"].includes(f.tur)) continue;
        const o = f.ornekler[0];
        const name = `${f.id}-k${f.kurgu}-t${o.seed}-${o.lang}.png`;
        if (done.has(name) || !o.svg) continue;
        done.add(name);
        await page.evaluate((s) => { document.getElementById("c").innerHTML = s; }, o.svg);
        await page.locator("#c svg").first().screenshot({ path: path.join(pngDir, name) });
        png.push(name);
      }
      if (opt.rest.includes("--hepsi")) {   // bulgusuz de olsa her kurgunun ilk şeklini kaydet
        const seen = new Set();
        for (const [svg, uses] of figs) for (const u of uses) {
          const name = `${u.id}-k${u.kurgu}-t${u.seed}-${u.lang}.png`;
          const kk = u.id + "|" + u.kurgu;
          if (seen.has(kk) || u.lang !== "tr" || done.has(name)) continue;
          seen.add(kk); done.add(name);
          await page.evaluate((x) => { document.getElementById("c").innerHTML = x; }, svg);
          await page.locator("#c svg").first().screenshot({ path: path.join(pngDir, name) });
          png.push(name);
        }
      }
      await page.evaluate(() => { document.getElementById("c").innerHTML = ""; });
    }
    cizimDenetimi.png = png;
  } finally { await browser.close(); try { fs.unlinkSync(tmp); } catch (e) { /* yok say */ } }
}

(async () => {
  await cizimDenetimi();
  const order = { üretim: 0, şekil: 1, çizgi: 2, "çizgi-orta": 3, "çizgi-halo": 4, dolu: 5, metin: 6, taşma: 7, gerçeklik: 8 };
  findings.sort((a, b) => (order[a.tur] - order[b.tur]) || a.id.localeCompare(b.id) || String(a.kurgu).localeCompare(String(b.kurgu), "tr", { numeric: true }));
  for (const f of findings) {
    const where = f.ornekler.slice(0, 3).map((o) => `t${o.seed}/${o.lang}`).join(",") + (f.ornekler.length > 3 ? `…+${f.ornekler.length - 3}` : "");
    console.log(`BULGU ${f.tur}: ${f.id} k${f.kurgu} ${f.tur === "şekil" ? "" : `[${where}] `}${f.satir}`);
  }
  warnings.forEach((w) => console.log("UYARI: " + w));
  if (cizimDenetimi.png && cizimDenetimi.png.length) console.log(`png: ${cizimDenetimi.png.length} dosya → ${pngDir}`);
  console.log(`denetim: ${tpls.length} kalıp, ${nKurgu} kurgu, ${findings.length} bulgu, ${warnings.length} uyarı, ${S.fmtSec(Date.now() - T0)}${gizliHalo && !opt.sessiz ? `, halo gizli ${gizliHalo} (--katı ile göster)` : ""}`);
  process.exit(findings.length ? 1 : 0);
})().catch((e) => { console.log("HATA: " + (e.stack || e)); process.exit(2); });
