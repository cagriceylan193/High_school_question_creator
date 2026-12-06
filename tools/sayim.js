// Soru sayısı denetimi (tools/check.js çağırır): istenen sayıda soru gelmeli ya da arayüz
// açık bir mesaj gösterebilmeli; sessizce eksik soru verilmemeli.
//   - her sınıf × konu (tümü / tek / iki / çok) × zorluk × biçim × n ∈ {5, 10, 20}
//   - "görülen kalıpları tekrar verme" (seen) açık/kapalı, yanlışları tekrar (ids)
//   - aynı öğrenci + kod → aynı sorular; havuz yetiyorsa sorular eski sürümle aynı (tohum ~ yok)
//   - Hesabım'daki yeniden üretim (rebuildExam) buildExam ile aynı
"use strict";

function run(QB) {
  const errors = [];
  const fp = (it) => it.map((i) => (i.error ? "!" + i.error : i.tpl.id + "|" + i.seed + "|" + JSON.stringify(i.answer))).join(";");
  let combos = 0, full = 0, repeated = 0, few = 0, none = 0;

  function checkExam(label, opt) {
    combos++;
    const n = opt.count;
    const items = QB.buildExam(opt);
    const info = items.info;
    if (!info) { errors.push(`${label}: buildExam bilgi (info) döndürmedi`); return items; }
    const errs = items.filter((i) => i.error);
    if (errs.length) errors.push(`${label}: ${errs.length} soru üretilemedi (${errs[0].error})`);
    if (items.length > n) errors.push(`${label}: ${n} istendi, ${items.length} geldi`);
    if (!items.length) { none++; return items; } // arayüz "noMatch" mesajını gösterir
    if (info.requested !== n) errors.push(`${label}: info.requested=${info.requested}, beklenen ${n}`);
    if (items.length < n) {
      few++; // arayüz "fewTemplates" mesajını gösterir
      if (!info.repeated && info.distinct >= n) errors.push(`${label}: ${items.length}/${n} soru ve mesaj koşulu yok`);
    } else full++;
    if (info.repeated) repeated++;
    // Her kalıp en az bir kez kullanılmalı; farklı kalıp istenenden fazlaysa tekrar olmamalı
    const ids = new Set(items.map((i) => i.tpl.id));
    if (ids.size !== Math.min(info.distinct, n)) errors.push(`${label}: ${ids.size} farklı kalıp kullanıldı, beklenen ${Math.min(info.distinct, n)}`);
    // Aynı sınavda birebir aynı soru olmamalı
    const texts = items.filter((i) => !i.error).map((i) => QB.render(i, "tr") + "|" + JSON.stringify(i.answer));
    if (new Set(texts).size !== texts.length) errors.push(`${label}: aynı sınavda birebir aynı soru var`);
    // Havuz yetiyorsa eski davranış: her soru generate(tpl, seed) ile, tekrar yok
    if (info.distinct >= n && items.some((i) => String(i.seed).includes("~"))) errors.push(`${label}: havuz yeterken kalıp tekrar edildi`);
    // 12 ve daha az soruluk testte aynı kalıp hiç tekrar edilmez
    if (n <= 12 && ids.size !== items.length) errors.push(`${label}: ${n} soruluk testte aynı kalıp tekrar edildi`);
    if (n <= 12 && info.repeated) errors.push(`${label}: ${n} soruluk testte info.repeated true`);
    // Kolaydan zora sıralı
    for (let k = 1; k < items.length; k++) if (QB.levelOf(items[k].tpl) < QB.levelOf(items[k - 1].tpl)) { errors.push(`${label}: sorular kolaydan zora sıralı değil`); break; }
    const ok = items.filter((i) => !i.error);
    if (info.repeated) {
      // Tekrardan önce aynı konunun (seçilen biçimdeki) diğer zorluktaki kalıpları kullanılmış olmalı
      if (opt.levels && opt.levels.length && !opt.ids) {
        const all = QB.poolFor(opt.group).filter((t) => (!opt.topics || !opt.topics.length || opt.topics.includes(QB.topicOf(t))) && (!opt.formats || !opt.formats.length || opt.formats.includes(QB.formatOf(t))));
        // v2: aynı aileden bir kalıp zaten kullanıldıysa o ailenin diğer kalıpları girmez (engine.js → aile kuralı)
        const usedAile = new Set(items.map((i) => i.tpl.aile).filter(Boolean));
        const miss = all.filter((t) => !ids.has(t.id) && !(info.ver !== 1 && t.aile && usedAile.has(t.aile)));
        if (miss.length) errors.push(`${label}: tekrar var ama aynı konudan kullanılmamış kalıp kaldı (${miss[0].id})`);
      }
      // Aynı kalıbın kopyaları arka arkaya gelmemeli (aynı zorlukta başka kalıp varken)
      for (let k = 1; k < ok.length; k++) {
        const a = ok[k - 1], b = ok[k];
        if (a.tpl.id !== b.tpl.id) continue;
        const lv = QB.levelOf(a.tpl);
        const same = ok.filter((i) => QB.levelOf(i.tpl) === lv);
        const cnt = {};
        same.forEach((i) => { cnt[i.tpl.id] = (cnt[i.tpl.id] || 0) + 1; });
        const mx = Math.max(...Object.values(cnt));
        if (mx <= Math.ceil(same.length / 2)) { errors.push(`${label}: aynı kalıp (${a.tpl.id}) ${k}. ve ${k + 1}. soruda arka arkaya`); break; }
      }
    }
    // Kurgulu kalıp tekrar ederse kurgular bitene kadar her seferinde farklı kurgu (kavram kalıbında farklı varyant)
    {
      const byId = {};
      ok.forEach((i) => { (byId[i.tpl.id] = byId[i.tpl.id] || []).push(i.type === "kavram" ? "v" + i.variant : i.tpl.kurgu || 1); });
      for (const [id, ks] of Object.entries(byId)) {
        const n = QB.kurguCount(ok.find((i) => i.tpl.id === id).tpl);
        const distinct = new Set(ks).size;
        if (distinct !== Math.min(ks.length, n)) { errors.push(`${label}: ${id} ${ks.length} kez geldi, ${distinct} farklı kurgu (${n} kurgu var)`); break; }
      }
    }
    return items;
  }

  for (const g of QB.GROUPS) {
    const pool = QB.poolFor(g);
    if (!pool.length) continue;
    const topics = [...new Set(pool.map(QB.topicOf))];
    const levels = [...new Set(pool.map(QB.levelOf))];
    const formats = [...new Set(pool.map(QB.formatOf))];
    const topicSets = [[], ...topics.map((t) => [t])];
    if (topics.length > 2) topicSets.push(topics.slice(0, 2), topics.slice(0, Math.ceil(topics.length / 2)));
    for (const ts of topicSets) for (const lv of [[], ...levels.map((x) => [x])]) for (const fm of [[], ...formats.map((x) => [x])]) {
      for (const n of [5, 10, 20, 44]) {
        const label = `${g} · konu=${ts.join("+") || "tümü"} · zorluk=${lv.join() || "tümü"} · biçim=${fm.join() || "tümü"} · n=${n}`;
        const opt = { student: "Deneme Öğrenci", code: "SAYIM-1", count: n, topics: ts, levels: lv, formats: fm, group: g };
        const a = checkExam(label, opt);
        // Aynı öğrenci + kod → aynı sorular (öğretmen anahtarı)
        if (lv.length === 0 && fm.length === 0) {
          const b = QB.buildExam({ ...opt, student: "  deneme   öğrenci ", code: "sayım-1" });
          if (fp(a) !== fp(b)) errors.push(`${label}: aynı öğrenci + kod için sorular farklı`);
          // Hesabım: kayıttan yeniden üretim aynı olmalı
          const rb = QB.rebuildExam(a.map((i) => i.tpl.id), QB.examSeed(opt.student, opt.code), (id) => QB.templates.find((x) => x.id === id));
          if (fp(rb) !== fp(a)) errors.push(`${label}: rebuildExam sınavı aynı üretemiyor`);
          // "Görülen kalıpları tekrar verme" açık: tüm kalıplar görülmüş olsa da sayı tutmalı
          const seen = {};
          pool.forEach((t, i) => { seen[t.id] = 1 + (i % 3); });
          checkExam(label + " · seen", { ...opt, code: "SAYIM-1#7", seen });
        }
      }
    }
  }

  // Yanlışları tekrar çöz: tek yanlış kalıp + n=10 → 10 soru (ya da mesaj); n verilmezse yanlış sayısı
  const one = QB.active().find((t) => QB.formatOf(t) === "test");
  if (one) {
    checkExam("tekrar · 1 kalıp · n=10", { student: "Deneme", code: "TEKRAR#x", count: 10, ids: [one.id] });
    const ids = QB.active().slice(0, 3).map((t) => t.id);
    const r = checkExam("tekrar · 3 kalıp · n=3", { student: "Deneme", code: "TEKRAR#y", count: 3, ids });
    if (r.map((i) => i.tpl.id).sort().join() !== ids.slice().sort().join()) errors.push("tekrar: yanlış kalıplar sınavda yok");
  }

  // Aynı kalıp bir sınavda iki kez: biri yanlışsa "yanlışlarım" listesinde kalmalı
  {
    const id = QB.active()[0].id;
    const st1 = QB.practiceStats([{ at: "1", ids: [id, id], ok: [false, true] }]);
    if (!st1[id].open || st1[id].seen !== 2 || st1[id].wrong !== 1) errors.push("practiceStats: tekrar eden kalıbın yanlışı kayboldu");
    const st2 = QB.practiceStats([{ at: "1", ids: [id, id], ok: [false, true] }, { at: "2", ids: [id], ok: [true] }]);
    if (st2[id].open) errors.push("practiceStats: sonradan düzeltilen kalıp hâlâ açık");
  }

  // Kayıtlar: tek kullanımlık kalıplar generate(tpl, seed) ile aynı (her içerik sürümünde)
  for (const ver of [1, QB.CONTENT_VERSION]) {
    const t = QB.active().filter((x) => QB.inVersion(x, ver)).slice(0, 5);
    const seed = QB.examSeed("Eski", "KAYIT");
    const rb = QB.rebuildExam(t.map((x) => x.id), seed, (id) => QB.templates.find((x) => x.id === id), ver);
    t.forEach((tpl, i) => { if (JSON.stringify(rb[i].answer) !== JSON.stringify(QB.generate(tpl, seed, null, ver).answer)) errors.push(`rebuildExam v${ver}: kayıt (${tpl.id}) farklı üretildi`); });
  }

  // İçerik sürümü v2 kendi içinde tutarlı: öğrenci bağlantısı = öğretmen anahtarı (aynı buildExam) =
  // Hesabım ("V2:" etiketli tohum) = otomatik kayıt (sv: 2) yeniden üretimi; v1 ile v2 ayrı tutulur.
  {
    const V = QB.CONTENT_VERSION;
    const find = (id) => QB.active().find((x) => x.id === id);
    const fpr = (list) => list.map((i) => (i.error ? "!" : QB.render(i, "tr") + "|" + QB.answerString(i, "tr"))).join("\n");
    let bad = 0, n = 0;
    for (const g of QB.GROUPS) for (const count of [5, 12, 20, 44]) for (const student of ["Ali Veli", "Ayşe Kaya"]) {
      const opt = { student, code: "SURUM-" + g, count, group: g, ver: V };
      const a = QB.buildExam(opt), b = QB.buildExam(Object.assign({}, opt));
      const ids = a.map((i) => i.tpl.id);
      const tag = QB.untagSeed(QB.tagSeed(QB.examSeed(student, opt.code), V));
      const hes = QB.rebuildExam(ids, tag.seed, find, tag.ver);
      const oto = QB.rebuildExam(ids, QB.examSeed(student, opt.code), find, QB.verOf(V));
      n++;
      if (tag.ver !== V || fpr(a) !== fpr(b) || fpr(a) !== fpr(hes) || fpr(a) !== fpr(oto)) { bad++; if (bad <= 3) errors.push(`sürüm v${V}: ${g} n=${count} ${student}: öğrenci/anahtar/Hesabım/otomatik kayıt farklı`); }
    }
    if (QB.verOf(undefined) !== 1 || QB.verOf("") !== 1 || QB.verOf("2") !== 2 || QB.untagSeed("ali|kod").ver !== 1 || QB.tagSeed("ali|kod", 1) !== "ali|kod") errors.push("sürüm: etiketsiz kayıt/bağlantı v1 sayılmıyor");
    if (!n) errors.push("sürüm: tutarlılık denemesi yapılamadı");
  }

  const summary = `Soru sayısı: ${combos} seçim denendi — ${full} tam, ${repeated} kalıp tekrarıyla, ${few} az kalıp mesajıyla, ${none} boş seçim mesajıyla`;
  return { errors, summary };
}

module.exports = { run };
