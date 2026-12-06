#!/usr/bin/env node
// Sahne galerisi (geliştirici aracı; sitede kullanılmaz): figures.js'teki sahne fonksiyonlarının örnek çizimlerini
// tek HTML sayfasında toplar; istenirse Playwright ile PNG'ye çevirir ve sahne kataloğunu (Markdown) üretir.
// Kullanım:
//   node tools/sahne-galeri.js [--cikti <klasör>=galeri] [--png] [--md <katalog.md>] [--bolum <ad>]
// Çıktı: <klasör>/sahne-galeri.html (+ sahne-galeri.png). Katalog: fonksiyon, figures.js'teki açıklama satırları, örnek kod.
// Yeni sahne eklediğinde ORNEK listesine bir satır ekle; örneği olmayan dışa açık fonksiyonlar sonda "örneksiz" diye listelenir.
"use strict";
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const CIKTI = path.resolve(arg("--cikti", path.join(ROOT, "galeri")));
const MD = arg("--md", null);
const BOLUM = arg("--bolum", null);

require(path.join(ROOT, "figures.js"));
const FIG = globalThis.QB_FIG;
const f = Object.create(FIG);
f.lang = "tr";
f.dimHalo = true;
f.n = (x) => (typeof x === "number" ? String(Math.round(x * 100) / 100).replace(".", ",") : String(x));
f.$ = (k) => k;
f.t = (x) => (x && typeof x === "object" ? x.tr : x);

// [ad, bölüm, genişlik, yükseklik, örnek kod (f ile)]
const ORNEK = [
  // Temel
  ["dimH", "Temel", 220, 60, `f.dimH(20, 200, 30, "d = 4 m")`],
  ["dimV", "Temel", 120, 120, `f.dimV(40, 10, 110, "h")`],
  ["ground", "Temel", 220, 40, `f.ground(10, 210, 15)`],
  ["grid", "Temel", 220, 110, `f.grid(10, 10, 10, 4, 20)`],
  ["vessel", "Temel", 160, 120, `f.vessel(30, 10, 100, 100, 60)`],
  ["wave", "Temel", 260, 80, `f.wave(10, 40, 80, 20, 240)`],
  ["curve", "Temel", 220, 100, `f.curve([[10, 90], [60, 30], [120, 60], [210, 15]])`],
  ["table", "Temel", 260, 90, `f.table(5, 5, [80, 80, 80], 26, [["", "K", "L"], ["m (kg)", "2", "4"], ["v (m/s)", "3", "1"]])`],
  ["graph", "Temel", 280, 200, `f.graph({ x: 48, y: 20, w: 210, h: 140, xmax: 10, ymax: 30, xticks: [5, 10], yticks: [20], pts: [[0, 0], [5, 20], [10, 20]], fx: f.n, fy: f.n, xLabel: "t (s)", yLabel: "v (m/s)" })`],
  ["olcekIzgara", "Temel", 220, 130, `f.olcekIzgara(40, 200, 115, 2.2, { birimY: 12 })`],
  // Devre
  ["resistor", "Devre", 200, 60, `f.resistor(20, 35, 180, 35, "R = 4 Ω")`],
  ["battery", "Devre", 200, 70, `f.battery(20, 30, 180, 30, "ε = 12 V")`],
  ["switchOpen", "Devre", 160, 50, `f.switchOpen(20, 30, 140, "S")`],
  ["switchClosed", "Devre", 160, 50, `f.switchClosed(20, 25, 140, "S")`],
  ["ampul", "Devre", 80, 60, `f.ampul(40, 30)`],
  ["olcuAleti", "Devre", 80, 60, `f.olcuAleti(40, 30, "G", { cls: "b" })`],
  ["ampermetre", "Devre", 80, 60, `f.ampermetre(40, 30, { cls: "b" })`],
  ["voltmetre", "Devre", 80, 60, `f.voltmetre(40, 30, { cls: "b" })`],
  ["kondansator", "Devre", 160, 70, `f.kondansator(20, 140, 45, "C")`],
  ["diyot", "Devre", 160, 60, `f.line(20, 30, 60, 30) + f.diyot(60, 30) + f.line(84, 30, 140, 30)`],
  ["reosta", "Devre", 200, 80, `f.reosta(20, 180, 35, "R")`],
  ["devreTel", "Devre", 240, 150, `f.devreTel([[70, 120], [40, 120], [40, 30], [200, 30], [200, 120], [110, 120]], [[120, 30], [120, 120]]) + f.battery(70, 120, 110, 120) + f.ampul(160, 30) + f.line(120, 30, 120, 120)`],
  // Mekanik nesneler
  ["car", "Mekanik", 120, 60, `f.car(30, 40, 60, "K")`],
  ["box", "Mekanik", 120, 70, `f.box(30, 15, 60, 40, "m")`],
  ["nesne", "Mekanik", 340, 80, `["block", "cart", "sled", "crate", "weight", "bucket"].map((k, i) => f.nesne(k, 10 + i * 55, 20, 44, 34, k.slice(0, 2))).join("")`],
  ["zemin", "Mekanik", 300, 50, `f.zemin("plain", 10, 70, 20) + f.zemin("hali", 80, 140, 20) + f.zemin("kar", 150, 210, 20) + f.zemin("buz", 220, 290, 20)`],
  ["kisi", "Mekanik", 100, 70, `f.kisi(50, 60, 50, 1)`],
  ["simge", "Mekanik", 340, 50, `["ball", "crate", "boat", "train", "bike", "robot", "stone"].map((k, i) => f.simge(k, 25 + i * 46, 25)).join("")`],
  ["simgeBuyuk", "Mekanik", 120, 70, `f.simgeBuyuk("cart", 60, 35)`],
  ["insan", "Mekanik", 60, 70, `f.insan(30, 65, "K")`],
  ["kosucu", "Mekanik", 60, 60, `f.kosucu(30, 55)`],
  ["tekne", "Mekanik", 120, 60, `f.su(5, 115, 45) + f.tekne(60, 45, "T")`],
  ["su", "Mekanik", 160, 30, `f.su(5, 155, 15)`],
  ["dron", "Mekanik", 80, 50, `f.dron(40, 35, "D")`],
  ["top", "Mekanik", 60, 60, `f.top(30, 40, 8, "m")`],
  ["bayrak", "Mekanik", 60, 60, `f.bayrak(20, 45, "A")`],
  ["ekran", "Mekanik", 120, 70, `f.ekran(10, 10, 100, 50, "72", "km/h")`],
  ["bulut", "Mekanik", 100, 40, `f.bulut(15, 30)`],
  ["kule", "Mekanik", 60, 120, `f.kule(30, 10, 110)`],
  ["duvar", "Mekanik", 80, 100, `f.duvar(40, 10, 90, -1)`],
  ["tavan", "Mekanik", 160, 40, `f.tavan(10, 150, 25)`],
  ["askiIpi", "Mekanik", 100, 100, `f.askiIpi(50, 15, 80) + f.nesne("weight", 38, 80, 24, 16, "")`],
  ["makara", "Mekanik", 160, 140, `f.tavan(40, 120, 12) + f.line(80, 12, 80, 40) + f.makara(80, 52, 18) + f.line(62, 52, 62, 120) + f.line(98, 52, 98, 95) + f.box(50, 110, 24, 20, "m")`],
  ["egikDuzlem", "Mekanik", 280, 150, `f.egikDuzlem({ x: 30, yb: 130, L: 220, aci: 30, zemin: true, aciEt: "30°", blok: { s: 0.55, et: "m" } })`],
  ["egikNokta", "Mekanik", 280, 150, `(() => { const o = { x: 30, yb: 130, L: 220, aci: 25, yon: -1 }; const [x, y] = f.egikNokta(o, 0.8); return f.egikDuzlem(o) + f.dot(x, y, 4) + f.text(x + 10, y - 10, "K", { a: "start" }); })()`],
  // BHH
  ["yayCiz", "BHH", 220, 50, `f.yayCiz(10, 25, 210, 25)`],
  ["yatayYay", "BHH", 330, 110, `f.yatayYay({ xW: 24, yZ: 84, xc: 200, bw: 46, bh: 28, tur: "cart", ad: "m", zemin: "plain", xEnd: 322, xO: 160, adO: "x = 0", A: 40, adA: "A" })`],
  ["duseyYay", "BHH", 320, 150, `f.duseyYay({ cx: 160, yT: 10, yc: 72, bw: 34, bh: 30, tur: "weight", ad: "m", yO: 72, A: 18, adA: "A", adO: "O" })`],
  ["salincak", "BHH", 300, 150, `f.salincak({ cx: 150, yT: 12, L: 90, w: 40, aci: 15, ad: "m" })`],
  ["sarkac", "BHH", 300, 150, `f.sarkac({ px: 150, py: 15, L: 110, aci: 10, r: 9, ad: "m", adL: "L", adAci: "θ", iki: true })`],
  ["salinimGrafik", "BHH", 320, 200, `f.salinimGrafik({ x: 56, y: 26, w: 230, h: 150, tur: "x", n: 1.3, yT: [[1, "A"], [-1, "−A"]], xT: [[0.25, "T/4", "l"], [0.75, "3T/4", "r"]], yEt: "x", xEt: "t" })`],
  // Kütle çekim
  ["gezegen", "Kütle çekim", 160, 120, `f.gezegen(80, 60, 40, "M")`],
  ["uydu", "Kütle çekim", 100, 70, `f.uydu(50, 42, "m")`],
  ["yorunge", "Kütle çekim", 240, 140, `f.yorunge(120, 70, 100, 55) + f.gezegen(120, 70, 18, "", { yildiz: true })`],
  ["yorungeOdak", "Kütle çekim", 240, 150, `(() => { const y = f.yorungeOdak(150, 75, 90, 0.5); return y.svg + f.gezegen(150, 75, 10, "", { yildiz: true }); })()`],
  ["uzaklik", "Kütle çekim", 240, 80, `f.gezegen(40, 40, 20, "") + f.gezegen(200, 40, 12, "") + f.uzaklik(40, 40, 200, 40, "d", 30)`],
  ["yuzeyYukseklik", "Kütle çekim", 200, 160, `f.gezegen(100, 100, 45, "") + f.yuzeyYukseklik(100, 100, 45, 40, 50, "h").svg`],
  ["kuvvetCifti", "Kütle çekim", 260, 80, `f.gezegen(40, 40, 18, "") + f.gezegen(220, 40, 12, "") + f.kuvvetCifti(40, 40, 220, 40, 50)`],
  // Akışkan / optik
  ["uTube", "Akışkan ve optik", 270, 215, `f.uTube({ yLA: 150, yRA: 120, A: "liq3-stroke", yLB: 90, B: "liq-stroke" })`],
  ["hidrolikSekli", "Akışkan ve optik", 0, 0, `f.hidrolikSekli({ mod: "pres", a1: "10 cm²", a2: "50 cm²", f1: "F₁ = 20 N" })`],
  ["mercekSekli", "Akışkan ve optik", 0, 0, `f.mercekSekli({ f: 10, u: 25, nesne: "mum", perde: true })`],
  ["kureselAynaSekli", "Akışkan ve optik", 0, 0, `f.kureselAynaSekli({ f: 10, u: 25, uV: "25", fEt: "f = 10 cm", ho: 16 })`],
  // Isı
  ["termometre", "Isı", 60, 140, `f.termometre(30, 10, 100, 0.6, "T")`],
  ["buzKup", "Isı", 60, 50, `f.buzKup(20, 20)`],
  ["buhar", "Isı", 60, 50, `f.buhar(30, 45)`],
  ["alev", "Isı", 60, 40, `f.alev(30, 35)`],
  ["isitici", "Isı", 320, 70, `["ocak", "plaka", "lamba", "daldirma"].map((k, i) => f.isitici(10 + i * 78, 30, 60, k)).join("")`],
  ["kalorimetre", "Isı", 140, 140, `f.kalorimetre(20, 20, 100, 100, { sivi: 0.6, buz: 2, termo: true, kapak: true, etiket: "K" })`],
  ["cubuk", "Isı", 240, 60, `f.cubuk(20, 25, 180, 6, { ek: 14, etiket: "L" })`],
  ["bimetal", "Isı", 240, 70, `f.bimetal(20, 35, 180, 6, 12)`],
  ["isiKap", "Isı", 330, 100, `["beher", "tencere", "tup", "fincan", "blok"].map((k, i) => f.isiKap(10 + i * 64, 20, 50, 60, k, { sivi: 0.6 })).join("")`],
  ["isiEgri", "Isı", 300, 200, `f.isiEgri({ x: 50, y: 20, w: 220, h: 140, xmax: 10, ymin: -20, ymax: 110, xticks: [2, 6, 10], yticks: [-20, 100], fx: f.n, fy: f.n, xLabel: "Q (kJ)", yLabel: "T (°C)", curves: [{ pts: [[0, -20], [2, 0], [6, 0], [10, 100]] }] })`],
  ["isiSahne", "Isı", 0, 0, `f.isiSahne({ kap: "beher", kapO: { sivi: 0.6, etiket: "200 g" }, kaynak: "ocak", xmax: 10, ymax: 100, xticks: [4, 10], yticks: [20, 80], fx: f.n, fy: f.n, xLabel: "t (dk)", yLabel: "T (°C)", curves: [{ pts: [[0, 20], [4, 80], [10, 80]] }] })`],
  ["isiIkili", "Isı", 0, 0, `f.isiIkili({ kap: "beher", kaynak: "ocak", etK: "K", etL: "L", xmax: 10, ymax: 100, xticks: [10], yticks: [20, 80], fx: f.n, fy: f.n, xLabel: "t", yLabel: "T", curves: [{ pts: [[0, 20], [10, 80]], label: "K", at: [8, 70] }, { pts: [[0, 20], [10, 50]], cls: "ln", label: "L", at: [8, 45] }] })`],
  // Kaldırma
  ["prizma", "Madde", 200, 110, `f.prizma(20, 90, 50, 50, { et: "K" }) + f.prizma(100, 90, 60, 30, { et: "L", bos: 14, dz: 14 })`],
  ["olcuSilindiri", "Madde", 220, 230, `f.olcuSilindiri(60, 200, 56, 170, { max: 100, kat: [{ v: 40, cls: "liq", et: "su" }, { v: 30, cls: "liq2", et: "yağ" }], cisim: { v: 10, kind: "kure" }, okuma: [{ v: 80, et: "80" }] })`],
  ["terazi", "Madde", 220, 90, `f.vessel(60, 10, 70, 40, 25) + f.terazi(60, 50, 70, "250 g")`],
  ["kapSivi", "Kaldırma", 340, 150, `f.kapSivi(10, 20, 100, 120, 80, { kind: "beher" }) + f.kapSivi(120, 20, 100, 120, 60, { kind: "akvaryum", cls: "liq2", cls2: "liq", lh2: 30 }) + f.kapSivi(230, 20, 100, 120, 90, { kind: "kova" })`],
  ["cisimSekli", "Kaldırma", 340, 60, `["blok", "kure", "tahta", "buz", "tas", "silindir", "mantar"].map((k, i) => f.cisimSekli(25 + i * 48, 30, 36, 36, k)).join("")`],
  ["dinamometre", "Kaldırma", 100, 110, `f.dinamometre(50, 10, "12 N")`],
  ["kuvvetOku", "Kaldırma", 100, 90, `f.kuvvetOku(50, 80, 15, "F_k")`],
  ["tasmaKabi", "Kaldırma", 200, 150, `f.tasmaKabi(30, 40, 90, 90, { damla: true }) + f.kapSivi(140, 90, 40, 50, 10, { kind: "tup" })`],
  ["balonSekli", "Kaldırma", 120, 150, `f.balonSekli(60, 50, 32, 40, { ip: 40, sepet: true, et: "He" })`],
  ["gemiSekli", "Kaldırma", 200, 80, `f.gemiSekli(20, 30, 160, 30, { kabin: true, yuk: 3 }) + f.su(5, 195, 50)`],
  // Elektrostatik
  ["yuk", "Elektrostatik", 200, 70, `f.yuk(40, 30, 1, { yaziCls: "b", et: "+q" }) + f.yuk(110, 30, -1, { et: "−2q" }) + f.yuk(170, 30, "+", { r: 8, size: 11 })`],
  ["yukluKure", "Elektrostatik", 320, 130, `f.yukluKure(60, 60, 34, "+", { et: "K", ayak: 30 }) + f.yukluKure(160, 60, 34, "", { et: "L (nötr)", ayak: 30 }) + f.yukluKure(260, 60, 34, 0, { kutup: 1, et: "M (etki)", ayak: 30 })`],
  ["yukluCubuk", "Elektrostatik", 240, 90, `f.yukluCubuk(20, 25, 200, "−", { sap: 50, et: "ebonit (−)" }) + f.yukluCubuk(20, 65, 200, "+", { sap: 50 })`],
  ["elektroskop", "Elektrostatik", 300, 170, `f.elektroskop(70, 30, { et: "nötr" }) + f.elektroskop(220, 30, { yuk: "+", aci: 30, et: "yüklü" }) + f.elektroskop(110, 30, { topuz: "−", yaprak: "+", aci: 20, et: "etki" })`],
  // Manyetizma
  ["miknatis", "Manyetizma", 320, 70, `f.miknatis(10, 25, 130, 30, { et: "K" }) + f.miknatis(170, 25, 130, 30, { yon: -1, et: "L" })`],
  ["dikTel", "Manyetizma", 120, 50, `f.dikTel(35, 25, true) + f.dikTel(85, 25, false)`],
  ["akimTeli", "Manyetizma", 240, 70, `f.akimTeli(20, 40, 220, 40, { et: "I = 2 A" })`],
  ["bobin", "Manyetizma", 260, 110, `f.bobin(40, 20, 160, 50, 7, { akim: 1, cekirdek: true })`],
  ["pusula", "Manyetizma", 200, 60, `f.pusula(30, 30) + f.pusula(90, 30, 18, { aci: 90 }) + f.pusula(160, 30, 18, { aci: 30 })`],
  ["alanDik", "Manyetizma", 220, 122, `f.rect(10, 10, 200, 90, "ghost") + f.alanDik(30, 210, 25, 100, 30) + f.text(110, 112, "B (içeri)", { cls: "mut" })`],
  // Vektör
  ["vektorOk", "Vektör", 200, 110, `f.grid(10, 10, 9, 4, 20) + f.vektorOk(30, 90, 130, 30, "K") + f.vektorOk(130, 30, 190, 30, "L")`],
  ["vektorIzgara", "Vektör", 360, 170, `f.vektorIzgara({ x: 10, y: 10, cols: 16, rows: 6, c: 20, vektorler: [["K", 1, 5, 3, 4], ["L", 6, 2, 4, 0], ["M", 12, 1, 2, -3]], olcek: "1 kare = 2 N", eksen: true })`],
  // Atom ve modern fizik
  ["enerjiDuzeyleri", "Atom ve modern", 300, 200, `f.enerjiDuzeyleri({ x: 80, y: 15, w: 140, h: 165, duzeyler: [[-13.6, "n = 1"], [-3.4, "n = 2"], [-1.51, "n = 3"], [0, "n = ∞"]], gecisler: [[2, 0, "12,09 eV"], [1, 0], [0, 1]] })`],
  ["fotoelektrik", "Atom ve modern", 260, 160, `f.fotoelektrik({ x: 70, y: 30, devre: true, et: { katot: "K", anot: "A", isik: "ışık" } })`],
  ["atomModeli", "Atom ve modern", 200, 160, `f.atomModeli(100, 85, { n: 3, cekirdek: "+", elektron: [[1, 30], [2, 150], [3, 280]], et: "Bohr modeli" })`],
];

const TEMEL = new Set(["svg", "line", "dashed", "rect", "circle", "dot", "poly", "polyline", "path", "text", "arrow", "label", "esc", "inlineStyles"]);

// figures.js'ten her fonksiyonun hemen üstündeki açıklama satırları
const SRC = fs.readFileSync(path.join(ROOT, "figures.js"), "utf8").split("\n");
function aciklama(ad) {
  const re = new RegExp(`^\\s*(function ${ad}\\s*\\(|const ${ad}\\s*=)`);
  const i = SRC.findIndex((l) => re.test(l));
  if (i < 0) return { satir: null, yorum: [] };
  const yorum = [];
  for (let j = i - 1; j >= 0 && /^\s*\/\//.test(SRC[j]); j--) yorum.unshift(SRC[j].replace(/^\s*\/\/\s?/, ""));
  const imza = SRC[i].trim().replace(/\s*\{\s*$/, "").replace(/^const (\w+) = \((.*?)\) =>.*$/, "$1($2)").replace(/^function /, "");
  return { satir: i + 1, imza, yorum };
}

function ciz([ad, , w, h, kod]) {
  const sonuc = new Function("f", "return " + kod)(f);
  if (sonuc && typeof sonuc === "object" && sonuc.w && typeof sonuc.toString === "function" && !sonuc.svg) return String(sonuc);
  const s = f.svg(w || 300, h || 160);
  s.add(sonuc && sonuc.svg ? sonuc.svg : sonuc);
  return String(s);
}

// Sitenin şekil stilleri (style.css: açık tema değişkenleri + .fig kuralları)
const CSS = (() => {
  const L = fs.readFileSync(path.join(ROOT, "style.css"), "utf8").split("\n"), v = new Map();
  for (const l of L) { const m = /^  (--(?:ink|muted|accent|accent-soft|font|fig-[a-z0-9-]+)):\s*([^;]+);/.exec(l); if (m && !v.has(m[1])) v.set(m[1], m[2]); }
  return ":root{" + [...v].map(([k, x]) => `${k}:${x}`).join(";") + "}\n" + L.filter((l) => /^\.fig[ .{]/.test(l)).join("\n");
})();

const secili = ORNEK.filter((o) => !BOLUM || o[1] === BOLUM);
const bolumler = [...new Set(secili.map((o) => o[1]))];
let hata = 0;
const kartlar = {};
for (const o of secili) {
  let svgText;
  try { svgText = ciz(o); } catch (e) { svgText = `<pre>HATA: ${FIG.esc(e.message)}</pre>`; hata++; }
  (kartlar[o[1]] = kartlar[o[1]] || []).push(`<figure><div class="c">${svgText}</div><figcaption><b>f.${o[0]}</b><code>${FIG.esc(o[4])}</code></figcaption></figure>`);
}
const disa = Object.keys(FIG).filter((k) => typeof FIG[k] === "function" && !TEMEL.has(k));
const orneksiz = disa.filter((k) => !ORNEK.some((o) => o[0] === k));

const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Sahne galerisi</title><style>
body{font-family:system-ui,"Segoe UI",sans-serif;margin:16px;color:#18222d;background:#fff}
h1{font-size:20px;margin:0 0 4px}h2{font-size:16px;margin:18px 0 8px;border-bottom:1px solid #dfe5ec}
.g{display:flex;flex-wrap:wrap;gap:10px}figure{margin:0;border:1px solid #dfe5ec;border-radius:6px;padding:6px;width:360px}
.c{display:flex;justify-content:center;align-items:center;min-height:60px}.c svg{max-width:348px;height:auto}
figcaption{font-size:11px;margin-top:4px}figcaption b{display:block;font-size:12px}code{display:block;white-space:pre-wrap;word-break:break-all;color:#5a6877}
${CSS}
</style></head><body><h1>Sahne galerisi (figures.js)</h1><p>${secili.length} örnek, ${disa.length} dışa açık sahne fonksiyonu${orneksiz.length ? "; örneksiz: " + orneksiz.join(", ") : ""}.</p>
${bolumler.map((b) => `<h2>${b}</h2><div class="g">${kartlar[b].join("")}</div>`).join("\n")}
</body></html>`;

fs.mkdirSync(CIKTI, { recursive: true });
const htmlYol = path.join(CIKTI, "sahne-galeri.html");
fs.writeFileSync(htmlYol, html);
console.log(`galeri: ${secili.length} örnek (${hata} hata) → ${htmlYol}` + (orneksiz.length ? `; örneksiz ${orneksiz.length}: ${orneksiz.join(", ")}` : ""));

if (MD) {
  const md = [
    "# Sahne kataloğu (figures.js)",
    "",
    "Üretildi: `node tools/sahne-galeri.js --md <dosya>` (Soru Üreteci deposu). Görsel: `node tools/sahne-galeri.js --png` → `galeri/sahne-galeri.png`.",
    "Kural: yeni şekil önce bu kütüphanedeki parçalarla çizilir; eksik nesne gerekiyorsa önce `figures.js`'e (açıklama satırı + dışa aktarım) ve",
    "`tools/sahne-galeri.js` ORNEK listesine eklenir, katalog yeniden üretilir. Şablonda `f.<ad>(…)` ile çağrılır; dönüş SVG parça metnidir",
    "(`s.add(...)` ile eklenir), aksi belirtilmedikçe. Temel çizim işlevleri: " + [...TEMEL].filter((k) => FIG[k]).map((k) => "`" + k + "`").join(", ") + ".",
    "",
  ];
  for (const b of bolumler) {
    md.push(`## ${b}`, "");
    for (const o of secili.filter((x) => x[1] === b)) {
      const a = aciklama(o[0]);
      md.push(`### \`${o[0]}\`` + (a.satir ? ` (figures.js:${a.satir})` : ""));
      if (a.imza) md.push("", "`" + a.imza + "`");
      if (a.yorum.length) md.push("", ...a.yorum.map((l) => "> " + l));
      md.push("", "```js", o[4], "```", "");
    }
  }
  if (orneksiz.length) md.push("## Örneksiz", "", orneksiz.map((k) => "`" + k + "`").join(", "), "");
  fs.writeFileSync(MD, md.join("\n"));
  console.log(`katalog → ${MD}`);
}

if (args.includes("--png")) {
  (async () => {
    const { chromium } = require("playwright");
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 1520, height: 900 } });
    await page.goto("file://" + htmlYol);
    const png = path.join(CIKTI, "sahne-galeri.png");
    await page.screenshot({ path: png, fullPage: true });
    await browser.close();
    console.log(`png → ${png}`);
  })().catch((e) => { console.error(e); process.exit(1); });
}
if (hata) process.exitCode = 1;
