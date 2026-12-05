#!/usr/bin/env node
// Soru ailesi birim testi: aynı `aile` alanına sahip kalıplar aynı v2 sınavına birlikte girmez; v1 etkilenmez.
// Kullanım: node tools/aile.js  (check.js de çağırır)
"use strict";
const assert = require("assert");
const path = require("path");
const U = require("./uyum.js");

function run(QB) {
  const Tx = (s) => ({ tr: s, en: s, de: s });
  const mk = (id, aile, level) => ({
    id, subject: "fizik", topic: "aile-test", grade: 10, level, ...(aile ? { aile } : {}),
    vars: { a: { values: [1, 2, 3, 4] } }, answer: "a * 2", unit: "m", text: Tx("Test {a}"),
  });
  const ids = [["t-a1", "A", 1], ["t-a2", "A", 2], ["t-a3", "A", 3], ["t-b1", "B", 1], ["t-b2", "B", 2], ["t-b3", "B", 3], ["t-s1", null, 1], ["t-s2", null, 2]];
  const fam = {};
  ids.forEach(([id, a, l]) => { QB.add(mk(id, a, l)); fam[id] = a; });
  assert(!QB.problems || !QB.problems.some((p) => String(p.id).startsWith("t-")), "test kalıbı kaydedilemedi");
  let max = 0;
  for (let i = 0; i < 200; i++) {
    for (const count of [4, 6, 12]) {
      const ex = QB.buildExam({ student: "ogr" + i, code: "k" + i, count, topics: ["aile-test"], ver: 2 });
      const got = ex.filter((x) => x.tpl && fam[x.tpl.id]).map((x) => fam[x.tpl.id]);
      assert.strictEqual(new Set(got).size, got.length, `aynı aileden iki kalıp: ${got}`);
      max = Math.max(max, ex.length);
    }
  }
  // ailesiz kalıplar etkilenmez; her aileden biri + 2 ailesiz = 4 soru gelir
  const ex = QB.buildExam({ student: "x", code: "y", count: 12, topics: ["aile-test"], ver: 2 });
  assert.strictEqual(ex.length, 4, "beklenen 4 soru (2 aile + 2 ailesiz), gelen " + ex.length);
  // ids ile açıkça istenen kalıplar süzülmez
  const ex2 = QB.buildExam({ student: "x", code: "y", ids: ["t-a1", "t-a2"], ver: 2 });
  assert.strictEqual(ex2.length, 2);
  // v1: aile kuralı yok (yeni kalıplar v1'de zaten görünmez; v1 yolu aile alanına bakmaz)
  const v1 = QB.buildExam({ student: "x", code: "y", count: 12, topics: ["aile-test"], ver: 1 });
  assert.strictEqual(v1.length, 0);
  return { n: 600, summary: "aile: 200 v2 sınav x 3 sayı, aynı aileden iki kalıp 0; v1 değişmedi" };
}
module.exports = { run };
if (require.main === module) {
  const r = run(U.load(path.join(__dirname, "..")));
  console.log(r.summary);
}
