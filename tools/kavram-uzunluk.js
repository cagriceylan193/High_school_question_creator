#!/usr/bin/env node
// Kavram (bank) sorularında şık uzunluğu dengesi: doğru şık çeldiricilerden belirgin uzun/kısa mı?
//   node tools/kavram-uzunluk.js [--id a,b*] [--konu k] [--dosya q/x.js] [--sessiz] [--v2] [--tol 25] [--lang tr]
// Her bank varyantı için (dil başına): sapma = doğru uzunluğu / çeldirici ortalaması − 1 (%), ve
// "doğru en uzun" olasılığı (sorulurken rastgele seçilen 4 çeldiriciden; tüm alt kümeler sayılır).
// Hedef: ortalama P(en uzun) ≈ 1/şık sayısı, |sapma| ≤ %tol (varsayılan 25). Yalnız ölçer, dosya değiştirmez.
//   --v2  yalnız v1'de görünmeyen (dondurulmuş sayının ötesindeki) varyantları sayar (düzeltilebilir olanlar)
//   --v1  v1 görünümünü ölçer (varyantlardaki 'v2:' düzeltmeleri uygulanmaz)
//   --sessiz yalnız özet; verilmezse sapmalı varyantlar listelenir.  Çıkış kodu her zaman 0.
"use strict";
const S = require("./_secim.js");
const O = S.parseArgs(process.argv.slice(2));
const flag = (f) => { const i = O.rest.indexOf(f); return i >= 0; };
const val = (f, d) => { const i = O.rest.indexOf(f); return i >= 0 ? O.rest[i + 1] : d; };
const TOL = Number(val("--tol", 25)) / 100, V2 = flag("--v2"), LANGS = val("--lang", "tr,en,de").split(",");
const { QB, ctx, fileOf } = S.loadAll();
const sel = S.selector(O, fileOf, QB);
const N = 5, VER = flag("--v1") ? 1 : 2; // ölçülen görünüm: v2 (varsayılan; varyantın v2 alanı uygulanır) ya da v1
const lenOf = (x, l) => String((x && (x[l] ?? x)) || "").replace(/\$[^$]*\$/g, (m) => m.slice(1, -1)).length;
function combos(a, k) { if (k === 0) return [[]]; if (a.length < k) return []; const [h, ...t] = a; return combos(t, k - 1).map((c) => [h, ...c]).concat(combos(t, k)); }
const rows = [];
for (const t of QB.templates) {
  if (!Array.isArray(t.bank) || !sel(t.id)) continue;
  const fz = QB.bankLen(t, 1);
  t.bank.forEach((b, i) => {
    if (V2 && i < fz) return;
    for (const l of LANGS) {
      const bv = QB.bankVariant(b, VER);
      const r = lenOf(bv.right, l), w = bv.wrong.map((x) => lenOf(x, l));
      const m = w.reduce((a, c) => a + c, 0) / w.length;
      const cs = combos(w, Math.min(N - 1, w.length));
      const pl = cs.filter((c) => c.every((x) => x < r)).length / cs.length; // eşitlik: uzun sayılmaz
      rows.push({ id: t.id, i, l, r, m, dev: r / m - 1, pl, v2: i >= fz });
    }
  });
}
const sum = (rs) => {
  const n = rs.length || 1;
  return { n: rs.length, pl: rs.reduce((a, x) => a + x.pl, 0) / n, dev: rs.reduce((a, x) => a + Math.abs(x.dev), 0) / n, bad: rs.filter((x) => Math.abs(x.dev) > TOL).length };
};
const f = (s) => `n=${s.n}  P(doğru en uzun)=${(s.pl * 100).toFixed(1)}%  ort|sapma|=${(s.dev * 100).toFixed(1)}%  sapmalı(>${TOL * 100}%)=${s.bad}`;
console.log("hedef P(en uzun) ≈ " + (100 / N).toFixed(0) + "%");
for (const l of LANGS) console.log(`[${l}] tümü: ${f(sum(rows.filter((x) => x.l === l)))}\n[${l}] v2-yalnız: ${f(sum(rows.filter((x) => x.l === l && x.v2)))}`);
const bad = new Map();
for (const x of rows) if (Math.abs(x.dev) > TOL) { const k = x.id + "#" + (x.i + 1); (bad.get(k) || bad.set(k, { v2: x.v2, d: [] }).get(k)).d.push(`${x.l}:${(x.dev * 100).toFixed(0)}%`); }
console.log(`sapmalı varyant (herhangi dilde): ${bad.size}, v2-yalnız: ${[...bad.values()].filter((v) => v.v2).length}`);
if (!O.sessiz) for (const [k, v] of [...bad].sort((a, b) => Math.max(...b[1].d.map((s) => Math.abs(parseInt(s.split(":")[1])))) - Math.max(...a[1].d.map((s) => Math.abs(parseInt(s.split(":")[1])))))) console.log((v.v2 ? "v2 " : "v1 ") + k + "  " + v.d.join(" "));
