// Puanlama birim testleri (tools/check.js çağırır; tek başına: node tools/puan.js).
// Kurallar engine.js → gradeNumber açıklamasında; gerçek örneklerle ölçüm: tools/puan-denetim.js.
"use strict";
const assert = require("assert");

function run(QB, I18N) {
  const errors = [];
  let n = 0;
  const t = (name, fn) => {
    n++;
    try { fn(); } catch (e) { errors.push(`puan: ${name} — ${e.message}`); }
  };

  // 1) Cevap okuma
  const parse = [
    ["1,5", 1.5], ["1.5", 1.5], ["3/4", 0.75], ["-2", -2], ["1.234,5", 1234.5], ["2^3", 8], ["abc", NaN], ["−0,25", -0.25],
    ["12 m/s", 12], ["2,5 m/s²", 2.5], ["9,8 m/s^2", 9.8], ["6300 J", 6300], ["0,75 kWh", 0.75], ["1/2 s", 0.5], ["3×10^8", 3e8],
    ["3x10^8", 3e8], ["3·10⁸", 3e8], ["3e8", 3e8], ["1.5e-3", 0.0015], ["1 234", 1234], ["m", NaN], ["", NaN],
    ["1 1/2", 1.5], ["-2 1/4", -2.25], ["2π", 2 * Math.PI], ["π/2", Math.PI / 2], ["2pi", 2 * Math.PI], ["√2", Math.SQRT2],
    ["2√3", 2 * Math.sqrt(3)], ["v = 2,5 m/s", 2.5], ["F_net=12 N", 12], ["a) 7", 7], ["≈1,5", 1.5], ["1,5.", 1.5],
    ["1,6·10⁻¹⁹ C", 1.6e-19], ["1,5/2,5", 0.6], ["(1+2)/3", 1],
    // Cevap tuş şeridinin (sorular.html) yazdığı biçimler: ×10^, √, π, /, -, ondalık virgül
    ["1,6×10^-19", 1.6e-19], ["-3×10^-5", -3e-5], ["2√3/3", 2 * Math.sqrt(3) / 3], ["-π/2", -Math.PI / 2], ["√2/2", Math.SQRT2 / 2], ["-0,5", -0.5],
  ];
  for (const [s, want] of parse) t(`parseAnswer("${s}")`, () => {
    const got = QB.parseAnswer(s);
    assert.ok(Number.isNaN(want) ? Number.isNaN(got) : Math.abs(got - want) <= 1e-12 * Math.max(1, Math.abs(want)), `${got} ≠ ${want}`);
  });
  for (const [s, want] of [["6.300", 6300], ["6.300", 6.3], ["6.300 J", 6300], ["12,500", 12500], ["1.000.000", 1e6]]) {
    t(`answerReadings("${s}") ∋ ${want}`, () => assert.ok(QB.answerReadings(s).some((x) => Math.abs(x - want) < 1e-9)));
  }

  // 2) Birim çözümleme
  const U = (s) => QB.parseUnit(s);
  t("birim: km/sa = km/h = 1/3,6 m/s", () => {
    assert.ok(Math.abs(U("km/sa").f - 1 / 3.6) < 1e-12 && U("km/sa").dim === U("m/s").dim && U("km/h").f === U("km/sa").f);
  });
  t("birim: m/s² ve m/s^2 aynı", () => assert.deepStrictEqual(U("m/s²"), U("m/s^2")));
  t("birim: kWh = 3,6 MJ", () => assert.ok(Math.abs(U("kWh").f - 3.6e6) < 1e-6 && U("kWh").dim === U("J").dim));
  t("birim: ·10⁻¹⁹ C ölçekli", () => { const u = U("·10⁻¹⁹ C"); assert.ok(u.scaled && Math.abs(u.f - 1e-19) < 1e-30 && u.dim === U("C").dim); });
  t("birim: μC ve µC (mikro işareti) aynı", () => assert.ok(U("μC").f === U("µC").f && Math.abs(U("μC").f - 1e-6) < 1e-18));
  t("birim: N ≠ J boyutu", () => assert.notStrictEqual(U("N").dim, U("J").dim));
  t("birim: tanınmayan → null", () => assert.strictEqual(U("elma"), null));

  // 3) Sayısal madde puanı: [cevap, doğru değer, ondalık, birim, beklenen oran, beklenen neden]
  const G = [
    ["2,5", 2.5, 1, "m", 1, "ok"], ["2.5 m", 2.5, 1, "m", 1, "ok"], ["250 cm", 2.5, 1, "m", 1, "ok"], ["0,0025 km", 2.5, 1, "m", 1, "ok"],
    ["80 km/sa", 80 / 3.6, 2, "m/s", 1, "ok"], ["22,2", 80 / 3.6, 2, "m/s", 1, "ok"], ["6,3 kJ", 6300, 0, "J", 1, "ok"],
    ["6.300 J", 6300, 0, "J", 1, "ok"], ["6 300", 6300, 0, "J", 1, "ok"], ["6,3*10^3", 6300, 0, "J", 1, "ok"],
    ["1,6", 1.6, 1, { tr: "·10⁻¹⁹ C", en: "·10⁻¹⁹ C", de: "·10⁻¹⁹ C" }, 1, "ok"], ["1.6e-19", 1.6, 1, "·10⁻¹⁹ C", 1, "ok"],
    ["1,6·10⁻¹⁹ C", 1.6, 1, "·10⁻¹⁹ C", 1, "ok"], ["3/4", 0.75, 2, "", 1, "ok"], ["2π", 2 * Math.PI, 2, "rad/s", 1, "ok"],
    ["12,3", 12.3456, 2, "m", 1, "ok"], ["12,34", 12.3456, 2, "m", 1, "ok"], ["12,35", 12.3456, 2, "m", 1, "ok"],
    ["3,00×10^8", 2.998e8, 0, "m/s", 1, "ok"], ["0,0034", 0.0034, 4, "", 1, "ok"], ["30°", 30, 0, "°", 1, "ok"],
    ["2,5 kg", 2.5, 1, "m", 0.5, "unit"], ["2,5 cm", 2.5, 1, "m", 0.5, "unit"], ["22,22 km/sa", 22.22, 2, "m/s", 0.5, "unit"],
    ["-2,5", 2.5, 1, "m", 0.5, "sign"], ["2,5", -2.5, 1, "m", 0.5, "sign"], ["25", 2.5, 1, "m", 0.5, "pow10"],
    ["250", 2.5, 1, "m", 0.5, "pow10"], ["3×10^7", 3e8, 0, "m/s", 0.5, "pow10"], ["1,6·10⁻¹⁸ C", 1.6, 1, "·10⁻¹⁹ C", 0.5, "pow10"],
    ["13", 12.6, 1, "m", 0.5, "round"], ["0,8", 0.75, 2, "", 0.5, "round"], ["151", 150, 0, "N", 0.5, "round"],
    ["12,4", 12.6, 1, "m", 0.5, "round"], ["0,003", 0.0034, 4, "", 0.5, "round"],
    ["2,4", 2, 0, "N", 0, "wrong"], ["13", 12, 0, "N", 0, "wrong"], ["0,7", 0.75, 2, "", 0, "wrong"], ["12", 12.6, 1, "m", 0, "wrong"],
    ["-25", 2.5, 1, "m", 0, "wrong"], ["-2,5 kg", 2.5, 1, "m", 0, "wrong"], ["0", 0.0034, 4, "", 0, "wrong"],
    ["3,2×10^8", 2.998e8, 0, "m/s", 0, "wrong"], ["", 2.5, 1, "m", 0, "blank"], ["   ", 2.5, 1, "m", 0, "blank"],
    ["bilmiyorum", 2.5, 1, "m", 0, "unread"], ["m/s", 2.5, 1, "m/s", 0, "unread"],
  ];
  for (const [s, a, d, unit, f, why] of G) t(`gradeNumber("${s}", ${a}, ${JSON.stringify(unit)})`, () => {
    const g = QB.gradeNumber(s, a, d, { unit });
    assert.deepStrictEqual({ f: g.f, why: g.why }, { f, why });
  });
  t("gradeNumber: şablon toleransı önceliklidir", () => assert.strictEqual(QB.gradeNumber("10,4", 10, 0, { tol: 0.5 }).f, 1));

  // 4) Açık uçlu soru: her madde ayrı puanlanır, otomatik kısmi puan ile işaretlenen ölçütlerin büyüğü alınır
  const base = QB.generate(QB.templates.find((x) => QB.kindOf(x) === "yazili"), "puan-testi");
  const mk = (parts) => ({
    ...base,
    tpl: { ...base.tpl, parts: parts.map((p) => ({ kind: "number", points: p.points, unit: p.unit, partial: p.partial, answer: "0", text: { tr: "-", en: "-", de: "-" } })) },
    parts: parts.map((p) => ({ kind: "number", answer: p.a, d: p.d })),
  });
  const crit = [{ points: 1, text: { tr: "x", en: "x", de: "x" } }, { points: 2, text: { tr: "y", en: "y", de: "y" } }];
  const q = mk([{ a: 2.5, d: 1, unit: "m", points: 2 }, { a: 10, d: 0, unit: "m/s", points: 4, partial: crit }, { a: 6300, d: 0, unit: "J", points: 3 }]);
  t("çok parçalı: doğru + işaret hatası + boş", () => assert.deepStrictEqual(QB.partScores(q, { p: ["2,5 m", "-10", ""], s: {} }), [2, 2, 0]));
  t("çok parçalı: işaretli ölçüt (3) otomatik yarımdan (2) büyükse o alınır", () => assert.strictEqual(QB.partScores(q, { p: ["", "-10", ""], s: { 1: [true, true] } })[1], 3));
  t("çok parçalı: ölçüt (1) küçükse otomatik yarım (2) alınır, toplanmaz", () => assert.strictEqual(QB.partScores(q, { p: ["", "-10", ""], s: { 1: [true, false] } })[1], 2));
  t("çok parçalı: tam doğruda ölçüt puanı eklenmez", () => assert.strictEqual(QB.partScores(q, { p: ["", "36 km/sa", ""], s: { 1: [true, true] } })[1], 4));
  t("çok parçalı: toplam ve isCorrect", () => {
    assert.strictEqual(QB.pointsOf(q, { p: ["250 cm", "10", "6,3 kJ"], s: {} }), 9);
    assert.ok(QB.isCorrect(q, { p: ["250 cm", "10", "6,3 kJ"], s: {} }));
    assert.ok(!QB.isCorrect(q, { p: ["250 cm", "10", "6,3 J"], s: {} }));
  });
  t("geri bildirim anahtarı ve i18n metni", () => {
    const r = { p: ["2,5 kg", "-10", "x?"], s: {} };
    assert.deepStrictEqual([0, 1, 2].map((i) => QB.partWhy(q, i, r)), ["whyUnit", "whySign", "whyUnread"]);
    assert.strictEqual(QB.partWhy(q, 1, { p: ["", "-10", ""], s: { 1: [true, true] } }), "");
    for (const k of Object.values(QB.WHY_KEYS)) for (const l of QB.LANGS) assert.ok(I18N[l][k], `${l}.${k} yok`);
  });

  // 5) Kısa cevaplı (open) soru: birim ve okuma kuralları aynı, sonuç tam/yanlış
  {
    const tpl = QB.templates.find((x) => QB.kindOf(x) === "open");
    const g = QB.generate(tpl, "kisa");
    const inst = { ...g, tpl: { ...tpl, unit: "J" }, answer: 6300, d: 0 };
    for (const s of ["6300", "6.300", "6 300", "6300 J", "6,3*10^3", "6,3 kJ"]) t(`isCorrect(6300 J, "${s}")`, () => assert.ok(QB.isCorrect(inst, s)));
    for (const s of ["6.3", "630", "63,00", "6300 N", "-6300"]) t(`!isCorrect(6300 J, "${s}")`, () => assert.ok(!QB.isCorrect(inst, s)));
  }

  // 6) 100'lük tablo: toplam her zaman 100; tam cevap → 100, boş → 0; aynı kod → aynı sınav ve aynı puan
  t("100'lük tablo ve sınav puanı", () => {
    for (const count of [1, 2, 3, 5, 9, 17, 33, 60, 100]) {
      const items = QB.buildExam({ student: "Puan Testi", code: "T" + count, count, formats: ["acik"] }).filter((x) => !x.error && x.type === "yazili");
      if (!items.length) continue;
      const sc = QB.scale100(items);
      const sum = sc.reduce((s, r) => s + (r ? r.reduce((a, b) => a + b, 0) : 0), 0);
      assert.strictEqual(sum, 100, `${items.length} soru: tablo toplamı ${sum}`);
      const nParts = sc.reduce((s, r) => s + (r ? r.length : 0), 0);
      if (nParts <= 100) assert.ok(sc.every((r) => !r || r.every((v) => v >= 1)), "her bölüm en az 1 puan almalı");
      const full = items.map((inst) => {
        const r = { p: inst.parts.map((p) => (p.kind === "number" ? QB.formatNum(p.answer, p.d, "tr") : p.kind === "select" ? p.answer : "x")), s: {} };
        inst.tpl.parts.forEach((pt, i) => { if (pt.kind === "text") r.s[String(i)] = pt.rubric.map(() => true); });
        return r;
      });
      assert.strictEqual(QB.score100(items, full).total, 100, `${items.length} soru: tam cevapla 100 değil`);
      assert.strictEqual(QB.score100(items, items.map(() => null)).total, 0);
      // her sayısal maddede işaret hatası: puan 0–100 arasında, iki hesap aynı
      const half = full.map((r, qi) => ({ ...r, p: r.p.map((v, i) => (items[qi].parts[i].kind === "number" && items[qi].parts[i].answer ? "-" + v : v)) }));
      const a1 = QB.score100(items, half), a2 = QB.score100(items, half);
      assert.ok(a1.total >= 0 && a1.total <= 100 && a1.total === a2.total);
    }
    const e1 = QB.buildExam({ student: "Ayşe Demir", code: "PUAN-1", count: 8, formats: ["acik"] });
    const e2 = QB.buildExam({ student: " ayşe  demir", code: "puan-1", count: 8, formats: ["acik"] });
    assert.strictEqual(JSON.stringify(e1.map((i) => i.parts && i.parts.map((p) => p.answer))), JSON.stringify(e2.map((i) => i.parts && i.parts.map((p) => p.answer))));
    const resp = e1.map((i) => (i.parts ? { p: i.parts.map((p) => (p.kind === "number" ? String(p.answer * 10) : 0)), s: {} } : null));
    assert.deepStrictEqual(QB.score100(e1, resp), QB.score100(e2, resp));
  });

  return { errors, summary: `Puanlama: ${n} birim testi${errors.length ? `, ${errors.length} hata` : " geçti"}` };
}

module.exports = { run };

if (require.main === module) {
  const fs = require("fs"), path = require("path"), vm = require("vm");
  const ROOT = path.join(__dirname, "..");
  const ctx = vm.createContext({ console });
  const load = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), ctx, { filename: rel });
  for (const f of ["config.js", "i18n.js", "faq.js", "engine.js", "figures.js"]) load(f);
  for (const f of fs.readdirSync(path.join(ROOT, "questions")).filter((x) => x.endsWith(".js")).sort()) load("questions/" + f);
  const r = run(ctx.QB, ctx.QB_I18N);
  for (const e of r.errors) console.log("HATA:  " + e);
  console.log(r.summary);
  process.exit(r.errors.length ? 1 : 0);
}
