// Yargı (statements) kalıplarında doğru cevap dağılımı ölçümü (v2).
//   node tools/yargi-dagilim.js [--id a,b] [--ornek 200] [--kurgu] [--ver 2]
"use strict";
const S = require("./_secim.js");
const args = S.parseArgs(process.argv.slice(2));
const N = args.ornek || 200;
const ver = Number((args.rest.find((a, i) => args.rest[i - 1] === "--ver")) || 2);
const perKurgu = args.rest.includes("--kurgu");
const L = S.loadAll();
const QB = L.ctx ? L.ctx.QB : (L.QB || L.ctx.QB);
const tpls = (L.templates || QB.templates).filter((t) => (t.statements || (t.scenarios || []).some((s) => s.statements)) && (!args.ids.length || args.ids.includes(t.id)));
const KEYS = ["1", "2", "3", "12", "13", "23", "123"];
let bad = 0;
for (const t of tpls) {
  const n = (t.statements || []).length;
  if (n !== 3) { console.log(`${t.id}: ${n} yargı (atlandı)`); continue; }
  const cnt = Object.fromEntries(KEYS.map((k) => [k, 0]));
  const kc = (t.scenarios || []).map(() => Object.fromEntries(KEYS.map((k) => [k, 0])));
  for (let s = 1; s <= N; s++) {
    const inst = QB.generate(t, s * 7919 + 13, null, ver);
    cnt[inst.answer]++;
    if (perKurgu && t.scenarios) { const i = inst.tpl.kurgu - 1; kc[i][inst.answer]++; }
  }
  const miss = KEYS.filter((k) => cnt[k] < N / 100);
  if (miss.length) bad++;
  console.log(`${t.id}: ${KEYS.map((k) => k + "=" + cnt[k]).join(" ")}${miss.length ? "  EKSİK:" + miss.join(",") : ""}`);
  if (perKurgu) kc.forEach((c, i) => console.log(`   k${i + 2 - 1}: ${KEYS.map((k) => c[k]).join(" ")}`));
}
console.log(`${tpls.length} kalıp, eksikli: ${bad}`);
