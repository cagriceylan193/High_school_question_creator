#!/usr/bin/env node
// Puanlama denetimi: gerçek öğrenci cevabı örnekleriyle açık uçlu (yazılı) sayısal maddelerin
// nasıl puanlandığını ölçer. Her örneğin "olması gereken" puan oranı (1 = tam, 0.5 = yarım, 0)
// aşağıdaki kurallara göre elle belirlenmiştir; betik motorun verdiği oranla karşılaştırır.
//   Kullanım:  node tools/puan-denetim.js [site-kökü]   (kök verilmezse bu depo)
// Eski bir sürümle karşılaştırmak için:  git archive <commit> | tar -x -C /tmp/eski && node tools/puan-denetim.js /tmp/eski
//
// Kurallar (engine.js → gradeNumber ile aynı):
//   tam puan  : doğru sonuç; ondalık virgül/nokta, binlik ayırıcı, bilimsel yazım (3e5, 3×10^5), kesir,
//               karışık sayı, π, √, "v =" öneki, doğru çevrilmiş birim (cm↔m, km/sa↔m/s, kJ↔J …),
//               en az min(3, doğru cevabın anlamlı basamağı) anlamlı basamakla doğru yuvarlama
//               (bir basamak fazlası yazılmışsa son basamağın kesilmesi ve binde 1 sapma da kabul).
//   yarım puan: tek bir hata — işaret, 10'un kuvveti (×10, ÷100 …), birim (sayı doğru, birim yanlış/çevrilmemiş),
//               yuvarlama (fazla kaba ama doğru yuvarlanmış ya da %2 içinde).
//   sıfır     : diğer her şey (boş, okunamayan, iki hata birden, yanlış sonuç).
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(process.argv.slice(2).find((a) => !a.startsWith("-")) || path.join(__dirname, ".."));
const ctx = vm.createContext({ console });
const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
for (const f of ["config.js", "i18n.js", "faq.js", "engine.js", "figures.js"]) load(f);
for (const f of fs.readdirSync(path.join(ROOT, "questions")).filter((x) => x.endsWith(".js")).sort()) load("questions/" + f);
const QB = ctx.QB;

const tr = (x, d) => QB.formatNum(x, d, "tr").replace(/ /g, " ").replace("−", "-");
const en = (x, d) => QB.formatNum(x, d, "en").replace(/,/g, "").replace("−", "-");
const sfOf = (a, d) => {
  let s = Math.abs(a).toFixed(d).replace(".", "").replace(/^0+/, "");
  if (d === 0) s = s.replace(/0+$/, "");
  return Math.max(1, s.length);
};

// Tek maddelik sahte yazılı soru: istenen cevap, ondalık ve birimle
const base = QB.generate(QB.templates.find((t) => QB.kindOf(t) === "yazili"), "denetim");
function fake(answer, d, unit, points = 2) {
  return {
    ...base,
    tpl: { ...base.tpl, parts: [{ kind: "number", points, unit, answer: "0", text: { tr: "-", en: "-", de: "-" } }] },
    parts: [{ kind: "number", answer, d }],
  };
}
function frac(inst, s) {
  try {
    return QB.partScores(inst, { p: [s], s: {} })[0] / QB.partPoints(inst.tpl, 0);
  } catch (e) {
    return NaN;
  }
}

const cases = []; // { cat, inst, s, want }
const add = (cat, inst, s, want) => cases.push({ cat, inst, s, want });

// 1) Gerçek şablonlardaki sayısal maddeler (her şablondan 3 tohum)
const CONV = { // birim → [çevrilmiş birim, çarpan]
  m: ["cm", 100], cm: ["m", 0.01], km: ["m", 1000], "m/s": ["km/sa", 3.6], N: ["kN", 0.001], J: ["kJ", 0.001],
  s: ["ms", 1000], W: ["kW", 0.001], kWh: ["Wh", 1000], Hz: ["kHz", 0.001], "μC": ["C", 1e-6], "m/s²": ["cm/s²", 100],
};
for (const tpl of QB.templates.filter((t) => QB.kindOf(t) === "yazili")) {
  tpl.parts.forEach((pt, i) => {
    if (pt.kind !== "number") return;
    for (let k = 0; k < 3; k++) {
      const g = QB.generate(tpl, "denetim-" + k);
      if (g.error) continue;
      const a = g.parts[i].answer, d = g.parts[i].d;
      const u = QB.localized(pt.unit, "tr") || "";
      const inst = fake(a, d, pt.unit, QB.partPoints(tpl, i));
      const sf = sfOf(a, d);
      const disp = tr(a, d);
      add("doğru (virgül)", inst, disp, 1);
      add("doğru (nokta)", inst, en(a, d), 1);
      if (u && !u.startsWith("·")) add("doğru + birim", inst, disp + " " + u, 1);
      add("boşluklu", inst, "  " + disp + "  ", 1);
      add("v = önekli", inst, "v = " + disp, 1);
      if (Math.round(a * 1e4) !== Math.round(a * 10 ** d) * 10 ** (4 - d)) add("daha çok basamak", inst, tr(a, d + 2), 1);
      if (a !== 0) {
        const m = Math.max(sf, 2) - 1;
        add("bilimsel 3e5", inst, a.toExponential(m), 1);
        const [mm, ee] = a.toExponential(m).split("e");
        add("bilimsel 3×10^5", inst, mm.replace(".", ",") + "×10^" + Number(ee), 1);
        add("işaret hatası", inst, tr(-a, d), 0.5);
        add("×10 hatası", inst, tr(a * 10, d), 0.5);
        add("÷100 hatası", inst, tr(a / 100, d + 2), 0.5);
        add("yanlış sonuç", inst, tr(a * 1.37 + 1, d), 0);
        // yuvarlama hatası: %1,2 sapma (görünen hassasiyette farklı bir sayı)
        const near = a * 1.012;
        const ns = tr(near, Math.max(d, 1)), nv = Number(ns.replace(/\./g, "").replace(",", "."));
        if (ns !== tr(a, Math.max(d, 1)) && !(Number.isInteger(a) && Math.abs(a) < 100)) add("yuvarlama hatası (%1,2)", inst, ns, Math.abs(nv - a) <= 0.02 * Math.abs(a) ? 0.5 : 0);
        if (sf >= 3) {
          const p = Math.floor(Math.log10(Math.abs(a)));
          const r3 = Number(a.toPrecision(3)), r1 = Number(a.toPrecision(1));
          add("3 anlamlı basamağa yuvarlanmış", inst, tr(r3, Math.max(0, 2 - p)), 1);
          if (Math.abs(r1 - a) > 0.02 * Math.abs(a)) add("fazla kaba yuvarlama (1 basamak)", inst, tr(r1, Math.max(0, -p)), 0.5);
        }
        if (Number.isInteger(a) && d === 0 && Math.abs(a) >= 1) add("tam sayıya ,4 eklenmiş", inst, tr(a + 0.4, 1), 0.4 / Math.abs(a) <= 0.001 ? 1 : 0.4 / Math.abs(a) <= 0.02 ? 0.5 : 0);
        if (u && CONV[u]) add("doğru çevrilmiş birim", inst, tr(a * CONV[u][1], Math.max(0, d + 3)) + " " + CONV[u][0], 1);
        if (u && !u.startsWith("·") && !/kg|g$/.test(u)) add("yanlış birim (kg)", inst, disp + " kg", 0.5);
        if (u && CONV[u]) add("birim çevrilmemiş", inst, disp + " " + CONV[u][0], 0.5);
      }
      add("boş", inst, "", 0);
      add("okunamayan", inst, "bilmiyorum", 0);
    }
  });
}

// 2) Elle seçilmiş örnekler
const S = [
  ["kesir", 0.75, 2, "", "3/4", 1], ["kesir", 0.75, 2, "", "3 / 4", 1], ["karışık sayı", 1.5, 1, "", "1 1/2", 1],
  ["karışık sayı", 2.25, 2, "", "2 1/4", 1], ["π", 2 * Math.PI, 2, "rad/s", "2π", 1], ["π", Math.PI / 2, 2, "", "π/2", 1],
  ["π", 2 * Math.PI, 2, "", "2pi", 1], ["√", Math.SQRT2, 2, "", "√2", 1], ["√", 2 * Math.sqrt(3), 2, "", "2√3", 1],
  ["virgüllü ondalık", 2.5, 1, "m", "2,5", 1], ["virgüllü ondalık", 2.5, 1, "m", "2,50 m", 1],
  ["10^k birimli", 1.6, 1, { tr: "·10⁻¹⁹ C" }, "1,6", 1], ["10^k birimli", 1.6, 1, { tr: "·10⁻¹⁹ C" }, "1,6·10⁻¹⁹ C", 1],
  ["10^k birimli", 1.6, 1, { tr: "·10⁻¹⁹ C" }, "1.6e-19", 1], ["10^k birimli", 4.5, 1, { tr: "·10⁴ N/C" }, "45000", 1],
  ["10^k birimli", 4.5, 1, { tr: "·10⁴ N/C" }, "4,5·10^4 N/C", 1],
  ["binlik", 6300, 0, "J", "6.300 J", 1], ["binlik", 6300, 0, "J", "6 300", 1], ["birim çevirme", 6300, 0, "J", "6,3 kJ", 1],
  ["birim çevirme", 80 / 3.6, 2, "m/s", "80 km/h", 1], ["birim çevirme", 80 / 3.6, 2, "m/s", "80 km/sa", 1],
  ["birim çevirme", 250, 0, "cm", "2,5 m", 1], ["birim çevirme", 2.5, 1, "m", "250 cm", 1], ["birim çevirme", 0.75, 2, "kWh", "750 Wh", 1],
  ["birim çevirme", 12, 0, "s", "0,2 dk", 1], ["birim çevirme", 3600, 0, "s", "1 saat", 1], ["birim çevirme", 30, 0, "°", "30°", 1],
  ["birim çevirme", 5, 0, "μC", "5·10^-6 C", 1], ["birim çevirme", 5, 0, "μC", "5 µC", 1],
  ["birim hatası", 2.5, 1, "m", "250", 0.5], ["birim hatası", 2.5, 1, "m", "2,5 cm", 0.5], ["birim hatası", 2.5, 1, "m", "2,5 s", 0.5],
  ["birim hatası", 80 / 3.6, 2, "m/s", "80", 0], ["birim hatası", 22.22, 2, "m/s", "22,22 km/sa", 0.5],
  ["küçük sayı", 0.0034, 4, "", "0,0034", 1], ["küçük sayı", 0.0034, 4, "", "3,4e-3", 1], ["küçük sayı", 0.0034, 4, "", "0", 0],
  ["küçük sayı", 0.0034, 4, "", "0,003", 0.5], ["küçük sayı", 0.00341, 5, "", "0,0034", 0.5],
  ["büyük sayı", 3e8, 0, "m/s", "3×10^8", 1], ["büyük sayı", 3e8, 0, "m/s", "3x10^8 m/s", 1], ["büyük sayı", 2.998e8, 0, "m/s", "3,00×10^8", 1],
  ["büyük sayı", 2.998e8, 0, "m/s", "2,998·10⁸", 1], ["büyük sayı", 2.998e8, 0, "m/s", "3,2×10^8", 0], ["büyük sayı", 3e8, 0, "m/s", "3×10^7", 0.5],
  ["tam sayı", 2, 0, "N", "2,4", 0], ["tam sayı", 2, 0, "N", "1,6", 0], ["tam sayı", 2, 0, "N", "2,0", 1], ["tam sayı", 150, 0, "N", "151", 0.5],
  ["tam sayı", 12, 0, "N", "13", 0], ["tam sayı", 12, 0, "N", "-12", 0.5],
  ["yuvarlama", 12.6, 1, "m", "13", 0.5], ["yuvarlama", 12.6, 1, "m", "12", 0], ["yuvarlama", 12.3456, 2, "m", "12,34", 1],
  ["yuvarlama", 12.3456, 2, "m", "12,3", 1], ["yuvarlama", 12.3456, 2, "m", "12,35", 1], ["yuvarlama", 12.3456, 2, "m", "12,346", 1],
  ["yuvarlama", 0.75, 2, "", "0,8", 0.5], ["yuvarlama", 0.75, 2, "", "0,7", 0],
  ["iki hata", 2.5, 1, "m", "-25", 0], ["iki hata", 2.5, 1, "m", "-2,5 kg", 0],
  ["biçim", 1.5, 1, "", "1,5.", 1], ["biçim", 1.5, 1, "", "≈1,5", 1], ["biçim", -0.25, 2, "", "−0,25", 1], ["biçim", 1234.5, 1, "", "1.234,5", 1],
];
for (const [cat, a, d, u, s, want] of S) add(cat, fake(a, d, u), s, want);

// 3) Çok parçalı madde: her parça ayrı puanlanmalı
{
  const tpl = QB.templates.find((t) => QB.kindOf(t) === "yazili" && t.parts.filter((p) => p.kind === "number").length >= 2);
  const g = QB.generate(tpl, "cok-parca");
  const nums = tpl.parts.map((p, i) => (p.kind === "number" ? i : -1)).filter((i) => i >= 0);
  const resp = { p: tpl.parts.map(() => ""), s: {} };
  resp.p[nums[0]] = tr(g.parts[nums[0]].answer, g.parts[nums[0]].d);
  if (g.parts[nums[1]].answer !== 0) resp.p[nums[1]] = tr(-g.parts[nums[1]].answer, g.parts[nums[1]].d);
  const sc = QB.partScores(g, resp);
  const want = QB.partPoints(tpl, nums[0]) + (g.parts[nums[1]].answer !== 0 ? QB.partPoints(tpl, nums[1]) / 2 : 0);
  cases.push({ cat: "çok parçalı", multi: true, ok: Math.abs(sc[nums[0]] + sc[nums[1]] - want) < 1e-9, s: JSON.stringify(resp.p), want, got: sc[nums[0]] + sc[nums[1]] });
}

// 4) 100'lük tablo: tamamı açık uçlu sınavda bölüm puanları toplamı tam 100 olmalı
{
  let bad = 0, n = 0;
  for (const count of [1, 2, 3, 7, 12, 20, 30, 40, 60, 100]) {
    const items = QB.buildExam({ student: "Denetim", code: "Y" + count, count, formats: ["acik"] }).filter((x) => !x.error && x.type === "yazili");
    if (!items.length) continue;
    n++;
    const sc = QB.scale100(items);
    const sum = sc.reduce((s, r) => s + (r ? r.reduce((a, b) => a + b, 0) : 0), 0);
    const ok = sum === 100;
    if (!ok) bad++;
    cases.push({ cat: "100'lük toplam", multi: true, ok, s: `${items.length} soru`, want: 100, got: sum });
  }
}

let ok = 0;
const byCat = {};
const wrong = [];
for (const c of cases) {
  let good;
  if (c.multi) good = c.ok;
  else {
    c.got = frac(c.inst, c.s);
    good = Math.abs(c.got - c.want) < 1e-9;
  }
  const b = (byCat[c.cat] = byCat[c.cat] || { n: 0, ok: 0 });
  b.n++;
  if (good) { b.ok++; ok++; } else wrong.push(c);
}
const pad = (s, n) => (s + " ".repeat(n)).slice(0, n);
console.log(pad("kategori", 34) + "doğru / örnek");
for (const [k, v] of Object.entries(byCat)) console.log(pad(k, 34) + `${v.ok} / ${v.n}`);
const over = wrong.filter((c) => !c.multi && c.got > c.want).length, under = wrong.filter((c) => !c.multi && c.got < c.want).length;
console.log(`\nToplam: ${ok} / ${cases.length} doğru puanlandı (%${((100 * ok) / cases.length).toFixed(1)})`);
console.log(`Hatalı: ${over} fazla puan, ${under} eksik puan, ${wrong.filter((c) => c.multi).length} tablo/çok parçalı`);
if (process.argv.includes("-v")) for (const c of wrong.slice(0, 80)) console.log(`  [${c.cat}] "${c.s}" → ${c.got} (beklenen ${c.want})`);
module.exports = { ok, total: cases.length };
