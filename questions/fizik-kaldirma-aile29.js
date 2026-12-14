// FİZİK · kaldırma kuvveti (10. sınıf, zor) — aile-29 (#44): buzun erimesi ve sıvı seviyesi, yüzen ölçüm
// araçları (hidrometre, tüp, gemi), eşit kollu terazide sıvıya daldırma. Tüm sorular, metinler ve şekiller bu
// proje için özgün yazılmıştır. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle
// (tools/solvers-aile29.js) yeniden hesaplar. Yoğunluklar g/cm³, kütleler g; suyun yoğunluğu 1 g/cm³.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";
  const tam = (e) => "abs((" + e + ") - round(" + e + ")) < 0.000001";
  const SU = (f) => FC(f, "su", "water", "Wasser");

  // ---------- Buz sahnesi: kap + yüzen ya da bağlı buz (içinde taş olabilir) ----------
  // o: {tasma (taşırma kabı), bagli (buz dibe iple bağlı, tamamen batmış), tas (buzun içinde taş), cls (sıvı sınıfı), sivi (sıvı adı), not: [...]}
  const buzFig = (f, o) => {
    const s = f.svg(360, 212), x = 50, y = 30, w = 180, h = 160, yb = y + h;
    let su;
    if (o.tasma) { s.add(f.tasmaKabi(x, y, w - 30, h)); su = y + h * 0.22; s.add(f.kapSivi(x + w - 2, yb - 52, 44, 52, 10, { kind: "beher" })); }
    else { su = y + 52; s.add(f.kapSivi(x, y, w, h, yb - su, { kind: "akvaryum", cls: o.cls || "liq" })); }
    const bw = 64, bh = 50, bx = x + (o.tasma ? (w - 30) / 2 : w / 2);
    const by = o.bagli ? su + 30 + bh / 2 : su + bh * 0.4;
    if (o.bagli) s.add(f.line(bx, by + bh / 2, bx, yb, "thin"));
    s.add(f.cisimSekli(bx, by, bw, bh, "buz", { cls: "obj" }));
    if (o.tas) s.add(f.cisimSekli(bx, by + 6, 24, 18, "tas"));
    s.add(f.text(bx, by - (o.tas ? 14 : 0), FC(f, "buz", "ice", "Eis"), { size: 11, halo: true }));
    if (o.sivi) s.add(f.text(x + 22, yb - 16, o.sivi, { a: "start", size: 11, halo: true }));
    if (o.A) s.add(f.text(o.tasma ? x + 40 : x + w / 2, yb + 16, o.A, { halo: true }));
    (o.not || []).forEach((t, i) => s.add(f.text(352, 22 + 20 * i, t, { a: "end", halo: true })));
    return s;
  };

  // ---------- Aile "kaldirma-buz-erime" (10 | kaldirma | zor) ----------
  QB.add({
    id: "fiz10-kaldirma-buz-erime-zor", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    aile: "kaldirma-buz-erime",
    unit: "cm", decimals: 2,
    scenarios: [
      { // k1 içinde taş olan buz suda yüzer, erir: seviye düşer
        vars: { mt: { values: [60, 90, 120] }, dt: { values: [2.5, 3] }, A: { values: [50, 60, 80, 100] } },
        where: [tieYok("mt * (1 - 1 / dt) / A", 100)],
        answer: "mt * (1 - 1 / dt) / A",
        distractors: ["mt / (dt * A)", "mt / A", "mt * (1 - 1 / dt) / (0.9 * A)", "0"],
        figure: (v, f) => buzFig(f, { tas: true, sivi: SU(f), A: "A = " + f.n(v.A) + " cm²", not: [FC(f, "taş: ", "stone: ", "Stein: ") + f.n(v.mt) + " g", "d = " + f.n(v.dt) + " g/cm³"] }),
        text: X((w) => w("Taban alanı {A} cm² olan silindir biçimli kaptaki suda, içinde {mt} g kütleli bir taş bulunan buz kalıbı yüzüyor. Taşın yoğunluğu {dt} g/cm³'tür. Buzun tamamı eriyip taş dibe çöktüğünde kaptaki su seviyesi kaç cm düşer?",
          "An ice block with a {mt} g stone inside floats in water in a cylindrical container of base area {A} cm². The stone's density is {dt} g/cm³. When all the ice melts and the stone sinks to the bottom, by how many cm does the water level fall?",
          "In einem zylindrischen Gefäß mit der Grundfläche {A} cm² schwimmt ein Eisblock, in dem ein Stein der Masse {mt} g steckt. Die Dichte des Steins ist {dt} g/cm³. Um wie viele cm sinkt der Wasserspiegel, wenn das Eis vollständig schmilzt und der Stein auf den Boden sinkt?")),
        steps: X((w) => [
          w("Yüzerken taşıyla birlikte toplam kütle kadar su yer değiştirir; erimiş buz kendi taşırdığı hacmi tam doldurur. Fark yalnız taştandır: önce {mt} cm³, sonra {mt}/{dt} = {=mt/dt:1} cm³.", "While floating, it displaces water equal to its total mass; the melted ice exactly fills the volume it displaced. Only the stone makes a difference: {mt} cm³ before, {mt}/{dt} = {=mt/dt:1} cm³ after.", "Beim Schwimmen wird Wasser gleich der Gesamtmasse verdrängt; das Schmelzwasser füllt genau sein verdrängtes Volumen. Nur der Stein macht einen Unterschied: vorher {mt} cm³, danach {mt}/{dt} = {=mt/dt:1} cm³."),
          w("ΔV = {mt} − {=mt/dt:1} = {=mt*(1-1/dt):1} cm³ → Δh = {=mt*(1-1/dt):1}/{A} = {=mt*(1-1/dt)/A:2} cm düşer.", "ΔV = {mt} − {=mt/dt:1} = {=mt*(1-1/dt):1} cm³ → Δh = {=mt*(1-1/dt):1}/{A} = {=mt*(1-1/dt)/A:2} cm fall.", "ΔV = {mt} − {=mt/dt:1} = {=mt*(1-1/dt):1} cm³ → Δh = {=mt*(1-1/dt):1}/{A} = {=mt*(1-1/dt)/A:2} cm Absinken.")]),
      },
      { // k2 buz tuzlu suda yüzer, erir: seviye yükselir
        vars: { mb: { values: [180, 270, 360] }, ds: { values: [1.1, 1.2] }, A: { values: [60, 90, 120] } },
        where: [tieYok("mb * (1 - 1 / ds) / A", 100)],
        answer: "mb * (1 - 1 / ds) / A",
        distractors: ["mb / (ds * A)", "mb * (1 / 0.9 - 1) / A", "mb * (ds - 1) / A", "0"],
        figure: (v, f) => buzFig(f, { cls: "liq3", sivi: FC(f, "tuzlu su", "salt water", "Salzwasser"), A: "A = " + f.n(v.A) + " cm²", not: [FC(f, "buz: ", "ice: ", "Eis: ") + f.n(v.mb) + " g", "d = " + f.n(v.ds) + " g/cm³"] }),
        text: X((w) => w("Taban alanı {A} cm² olan silindir biçimli kaptaki yoğunluğu {ds} g/cm³ olan tuzlu suda {mb} g kütleli bir buz kalıbı yüzüyor. Buz tamamen eridiğinde sıvı seviyesi kaç cm yükselir? (Hacimler toplanabilir kabul edilecek.)",
          "An ice block of mass {mb} g floats in salt water of density {ds} g/cm³ in a cylindrical container of base area {A} cm². By how many cm does the liquid level rise when the ice has completely melted? (Assume volumes add.)",
          "In einem zylindrischen Gefäß mit der Grundfläche {A} cm² schwimmt ein Eisblock der Masse {mb} g in Salzwasser der Dichte {ds} g/cm³. Um wie viele cm steigt der Flüssigkeitsspiegel, wenn das Eis vollständig geschmolzen ist? (Volumina addieren sich.)")),
        steps: X((w) => [
          w("Yüzerken buz {mb}/{ds} = {=mb/ds:1} cm³ tuzlu su yerinden eder. Eriyince {mb} g su, {mb} cm³ yer kaplar.", "While floating the ice displaces {mb}/{ds} = {=mb/ds:1} cm³ of salt water. Melted, {mb} g of water occupies {mb} cm³.", "Beim Schwimmen verdrängt das Eis {mb}/{ds} = {=mb/ds:1} cm³ Salzwasser. Geschmolzen nehmen {mb} g Wasser {mb} cm³ ein."),
          w("ΔV = {mb} − {=mb/ds:1} = {=mb*(1-1/ds):1} cm³ → Δh = {=mb*(1-1/ds):1}/{A} = {=mb*(1-1/ds)/A:2} cm yükselir.", "ΔV = {mb} − {=mb/ds:1} = {=mb*(1-1/ds):1} cm³ → Δh = {=mb*(1-1/ds):1}/{A} = {=mb*(1-1/ds)/A:2} cm rise.", "ΔV = {mb} − {=mb/ds:1} = {=mb*(1-1/ds):1} cm³ → Δh = {=mb*(1-1/ds):1}/{A} = {=mb*(1-1/ds)/A:2} cm Anstieg.")]),
      },
      { // k3 dibe bağlı, tamamen batmış buz erir: seviye düşer
        vars: { m: { values: [90, 180, 270, 360] }, A: { values: [30, 45, 60, 80] } },
        where: [tieYok("m / (9 * A)", 100)],
        answer: "m / (9 * A)",
        distractors: ["m / (10 * A)", "m / A", "m * 0.9 / A", "0"],
        figure: (v, f) => buzFig(f, { bagli: true, sivi: SU(f), A: "A = " + f.n(v.A) + " cm²", not: [FC(f, "buz: ", "ice: ", "Eis: ") + f.n(v.m) + " g", "d = " + f.n(0.9) + " g/cm³"] }),
        text: X((w) => w("Taban alanı {A} cm² olan silindir biçimli kapta, {m} g kütleli bir buz kalıbı ince bir iple kabın tabanına bağlanmış ve suyun içinde tamamen batmış durumda. Buz tamamen eridiğinde su seviyesi kaç cm düşer? (d<sub>buz</sub> = 0,9 g/cm³)",
          "In a cylindrical container of base area {A} cm², an ice block of mass {m} g is tied to the bottom with a thin string and is completely under water. By how many cm does the water level fall when the ice has completely melted? (d<sub>ice</sub> = 0.9 g/cm³)",
          "In einem zylindrischen Gefäß mit der Grundfläche {A} cm² ist ein Eisblock der Masse {m} g mit einem dünnen Faden am Boden befestigt und vollständig untergetaucht. Um wie viele cm sinkt der Wasserspiegel, wenn das Eis vollständig geschmolzen ist? (d<sub>Eis</sub> = 0,9 g/cm³)")),
        steps: X((w) => [
          w("Batmış buzun hacmi {m}/0,9 = {=m/0.9:1} cm³; eriyince {m} g su {m} cm³ yer kaplar.", "The submerged ice has volume {m}/0.9 = {=m/0.9:1} cm³; melted, {m} g of water occupies {m} cm³.", "Das untergetauchte Eis hat das Volumen {m}/0,9 = {=m/0.9:1} cm³; geschmolzen nehmen {m} g Wasser {m} cm³ ein."),
          w("ΔV = {=m/0.9:1} − {m} = {=m/9:1} cm³ → Δh = {=m/9:1}/{A} = {=m/(9*A):2} cm düşer.", "ΔV = {=m/0.9:1} − {m} = {=m/9:1} cm³ → Δh = {=m/9:1}/{A} = {=m/(9*A):2} cm fall.", "ΔV = {=m/0.9:1} − {m} = {=m/9:1} cm³ → Δh = {=m/9:1}/{A} = {=m/(9*A):2} cm Absinken.")]),
      },
      { // k4 ters: seviye düşüşünden taşın kütlesi
        vars: { mt: { values: [60, 90, 120, 150] }, dt: { values: [2.5, 3] }, A: { values: [50, 60, 75] }, dh: "mt * (1 - 1 / dt) / A" },
        where: [tam("100 * mt * (1 - 1 / dt) / A")],
        answer: "mt", unit: "g", decimals: 0,
        distractors: ["dh * A", "dh * A * dt", "dh * A / dt", "dh * A * (dt + 1) / dt"],
        figure: (v, f) => buzFig(f, { tas: true, sivi: SU(f), A: "A = " + f.n(v.A) + " cm²", not: [FC(f, "taş: ? g", "stone: ? g", "Stein: ? g"), "d = " + f.n(v.dt) + " g/cm³", "Δh = " + f.n(v.dh, 2) + " cm"] }),
        text: X((w) => w("Taban alanı {A} cm² olan silindir biçimli kaptaki suda, içinde yoğunluğu {dt} g/cm³ olan bir taş bulunan buz kalıbı yüzüyor. Buz tamamen eriyip taş dibe çöktüğünde su seviyesi {=dh:2} cm düşüyor. Taşın kütlesi kaç g'dır?",
          "An ice block with a stone of density {dt} g/cm³ inside floats in water in a cylindrical container of base area {A} cm². When all the ice melts and the stone sinks, the water level falls by {=dh:2} cm. What is the mass of the stone, in g?",
          "In einem zylindrischen Gefäß mit der Grundfläche {A} cm² schwimmt ein Eisblock, in dem ein Stein der Dichte {dt} g/cm³ steckt. Nachdem das Eis vollständig geschmolzen und der Stein gesunken ist, liegt der Wasserspiegel {=dh:2} cm tiefer. Welche Masse hat der Stein in g?")),
        steps: X((w) => [
          w("Seviyedeki azalma hacmi ΔV = {=dh:2}·{A} = {=dh*A:1} cm³; bu, taşın kütlesiyle hacmi arasındaki farktır: m − m/{dt} = m·{=1-1/dt:3}.", "The volume drop ΔV = {=dh:2}·{A} = {=dh*A:1} cm³ equals the difference between the stone's mass and its volume: m − m/{dt} = m·{=1-1/dt:3}.", "Die Volumenabnahme ΔV = {=dh:2}·{A} = {=dh*A:1} cm³ ist der Unterschied zwischen Masse und Volumen des Steins: m − m/{dt} = m·{=1-1/dt:3}."),
          w("m = {=dh*A:1}/{=1-1/dt:3} = {=mt} g.", "m = {=dh*A:1}/{=1-1/dt:3} = {=mt} g.", "m = {=dh*A:1}/{=1-1/dt:3} = {=mt} g.")]),
      },
      { // k5 taşırma kabı: buz erir, kabı yeniden doldurmak için gereken su
        vars: { mt: { values: [50, 60, 80, 100, 120] }, dt: { values: [2.5, 4, 5] } },
        where: [tam("mt * (1 - 1 / dt)")],
        answer: "mt * (1 - 1 / dt)", unit: "cm³", decimals: 0,
        distractors: ["mt / dt", "mt", "mt * (1 - 1 / dt) / 0.9", "mt * dt"],
        figure: (v, f) => buzFig(f, { tasma: true, tas: true, not: [FC(f, "taş: ", "stone: ", "Stein: ") + f.n(v.mt) + " g", "d = " + f.n(v.dt) + " g/cm³"] }),
        text: X((w) => w("Ağzına kadar suyla dolu bir taşırma kabında, içinde {mt} g kütleli ve yoğunluğu {dt} g/cm³ olan bir taş bulunan buz kalıbı yüzüyor. Buz tamamen eriyip taş dibe çöktüğünde, kabı yeniden ağzına kadar doldurmak için kaç cm³ su eklemek gerekir?",
          "An ice block with a stone of mass {mt} g and density {dt} g/cm³ inside floats in an overflow can filled with water up to the spout. After all the ice melts and the stone sinks, how many cm³ of water must be added to fill the can up to the spout again?",
          "In einem bis zum Überlauf mit Wasser gefüllten Überlaufgefäß schwimmt ein Eisblock, in dem ein Stein der Masse {mt} g und der Dichte {dt} g/cm³ steckt. Wie viele cm³ Wasser muss man nachgießen, damit das Gefäß nach dem vollständigen Schmelzen und dem Absinken des Steins wieder bis zum Überlauf gefüllt ist?")),
        steps: X((w) => [
          w("Yüzerken toplam kütle kadar su yer değiştirir; erimiş buz kendi payını tam doldurur. Taş önce {mt} cm³, batınca yalnız {mt}/{dt} = {=mt/dt:1} cm³ su yerinden eder.", "While floating, water equal to the total mass is displaced; the melted ice exactly fills its share. The stone first displaces {mt} cm³, and only {mt}/{dt} = {=mt/dt:1} cm³ once sunk.", "Beim Schwimmen wird Wasser gleich der Gesamtmasse verdrängt; das Schmelzwasser füllt genau seinen Anteil. Der Stein verdrängt erst {mt} cm³, gesunken nur noch {mt}/{dt} = {=mt/dt:1} cm³."),
          w("Eksilen hacim: {mt} − {=mt/dt:1} = {=mt*(1-1/dt)} cm³ su eklenmelidir.", "Missing volume: {mt} − {=mt/dt:1} = {=mt*(1-1/dt)} cm³ of water must be added.", "Fehlendes Volumen: {mt} − {=mt/dt:1} = {=mt*(1-1/dt)} cm³ Wasser müssen nachgegossen werden.")]),
      },
    ],
  });

  // ---------- Yüzen araç sahnesi ----------
  // o.tur: "tup" (saçmalı deney tüpü), "gemi", "kup" (yağ katmanlı küp), "hidro" (hidrometre), "bardak"
  const yuzenFig = (f, o) => {
    const nn = (o.not || []).length, dy = Math.max(0, 20 * nn - 10), x = o.tur === "bardak" ? 10 : 40, w = o.tur === "bardak" ? 250 : 200;
    const s = f.svg(360, 214 + dy), y = 24 + dy, h = 170, yb = y + h;
    const su = (o.su || 94) + dy;
    if (o.tur === "gemi") {
      s.add(f.rect(10, su, 300, yb - su, "liq"), f.line(10, su, 310, su, "liq-edge"), f.line(10, yb, 310, yb, "ln"));
      s.add(f.gemiSekli(70, su - 18, 180, 46, { kabin: true, yuk: 4 }));
      s.add(f.dashed(250, su - 6, 300, su - 6), f.dimV(296, su - 6, su, "Δh = ?", false, true));
    } else {
      const yag = o.yag || 0;
      s.add(f.kapSivi(x, y, w, h, yb - su, { kind: "akvaryum", cls: o.cls || "liq", cls2: yag ? "liq2" : undefined, lh2: yag || undefined }));
      const cx = x + w / 2;
      if (o.tur === "tup") {
        const tw = 26, dalan = o.dalan || 60, top = su - (110 - dalan);
        s.add(f.kapSivi(cx - tw / 2, top, tw, 110, 0, { kind: "tup" }));
        for (let i = 0; i < 6; i++) s.add(f.circle(cx - 6 + (i % 3) * 6, top + 110 - 7 - Math.floor(i / 3) * 6, 2.6, "head"));
        s.add(f.dimV(cx + tw / 2 + 8, su, top + 110, o.hEt || "", false, true));
      } else if (o.tur === "kup") {
        const a = 64, alt = o.alt || 50, ty = su + alt - a;
        s.add(f.rect(cx - a / 2, ty, a, a, "obj"));
        s.add(f.dimV(cx + a / 2 + 8, su, su + alt, o.hEt || "", false, true));
        if (yag) s.add(f.text(x + w - 8, su - yag / 2, FC(f, "yağ", "oil", "Öl"), { a: "end", size: 11, halo: true }));
      } else if (o.tur === "hidro") {
        const dalan = o.dalan || 80, top = su - 40;
        s.add(f.rect(cx - 5, top, 10, dalan + 40 - 26, "ghost", 3), f.circle(cx, su + dalan - 14, 14, "ghost"), f.circle(cx, su + dalan - 10, 7, "head"));
        for (let i = 1; i < 6; i++) s.add(f.line(cx - 5, top + i * 8, cx, top + i * 8, "thin"));
        s.add(f.dimV(cx + 22, su, su + dalan, o.hEt || "", false, true));
      } else if (o.tur === "bardak") {
        const bw = 70, bh = 110, dalan = o.dalan || 60, top = su - (bh - dalan);
        s.add(f.kapSivi(cx - bw / 2, top, bw, bh, o.icSu || 0, { kind: "beher" }));
        s.add(f.dimV(cx - bw / 2 - 8, su, su + dalan, o.hEt || "", true, true));
        if (o.H) s.add(f.dimV(cx + bw / 2 + 8, top, top + bh, o.H, false, true));
      }
      if (o.sivi) s.add(f.text(x + 8, yb - 12, o.sivi, { a: "start", size: 11, halo: true }));
    }
    (o.not || []).forEach((t, i) => s.add(f.text(352, 22 + 20 * i, t, { a: "end", halo: true })));
    return s;
  };

  // ---------- Aile "kaldirma-hidrometre" (10 | kaldirma | zor) ----------
  QB.add({
    id: "fiz10-kaldirma-hidrometre-zor", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    aile: "kaldirma-hidrometre",
    unit: "g", decimals: 0,
    scenarios: [
      { // k1 saçma ekleyerek tüpün kesitini, sonra kütlesini bulma
        vars: { n: { values: [4, 5, 6] }, m0: { values: [4, 5] }, dh: { values: [2, 2.5, 4] }, h1: { values: [6, 8, 10] } },
        where: [tam("n * m0 / dh")],
        answer: "n * m0 * h1 / dh",
        distractors: ["n * m0 * (h1 + dh) / dh", "n * m0 / dh", "n * m0 * h1", "n * m0 * dh / h1"],
        figure: (v, f) => yuzenFig(f, { tur: "tup", dalan: 60, hEt: "h₁ = " + f.n(v.h1) + " cm", sivi: SU(f), not: ["+ " + f.n(v.n) + " × " + f.n(v.m0) + " g", "→ Δh = " + f.n(v.dh) + " cm"] }),
        text: X((w) => w("İçinde saçma bulunan deney tüpü suda dik olarak yüzüyor ve {h1} cm'lik kısmı suyun içinde. Tüpe her biri {m0} g olan {n} saçma daha atılınca tüp, yine yüzerek {dh} cm daha batıyor. Saçmalar eklenmeden önce tüpün (içindekilerle birlikte) kütlesi kaç g'dır? (Tüpün batan kısmı düzgün silindir kabul edilecek.)",
          "A test tube with lead shot floats upright in water with {h1} cm of it under water. When {n} more shots of {m0} g each are dropped in, the tube, still floating, sinks {dh} cm deeper. What was the mass of the tube (with its contents) before the shots were added, in g? (Treat the submerged part as a uniform cylinder.)",
          "Ein Reagenzglas mit Schrotkugeln schwimmt aufrecht im Wasser; {h1} cm davon sind eingetaucht. Wirft man {n} weitere Kugeln zu je {m0} g hinein, sinkt es, weiterhin schwimmend, {dh} cm tiefer. Welche Masse hatte das Glas (samt Inhalt) vorher in g? (Der eingetauchte Teil gilt als gleichmäßiger Zylinder.)")),
        steps: X((w) => [
          w("Eklenen {=n*m0} g, {=n*m0} cm³ fazladan su yer değiştirmesi demektir: S = {=n*m0}/{dh} = {=n*m0/dh} cm².", "The added {=n*m0} g means {=n*m0} cm³ of extra displaced water: S = {=n*m0}/{dh} = {=n*m0/dh} cm².", "Die zusätzlichen {=n*m0} g bedeuten {=n*m0} cm³ mehr verdrängtes Wasser: S = {=n*m0}/{dh} = {=n*m0/dh} cm²."),
          w("İlk durumda m = S·h₁·d<sub>su</sub> = {=n*m0/dh}·{h1}·1 = {=n*m0*h1/dh} g.", "Initially m = S·h₁·d<sub>water</sub> = {=n*m0/dh}·{h1}·1 = {=n*m0*h1/dh} g.", "Anfangs m = S·h₁·d<sub>Wasser</sub> = {=n*m0/dh}·{h1}·1 = {=n*m0*h1/dh} g.")]),
      },
      { // k2 gemi nehirden denize geçer: yükselme
        vars: { M: { values: [4100, 6150, 8200] }, A: { values: [500, 800, 1000] } },
        where: [tieYok("100 * M / (41 * A)", 10)],
        answer: "100 * M / (41 * A)", unit: "cm", decimals: 1,
        distractors: ["100 * M / (40 * A)", "100 * M / A", "100 * M * 1.025 / (41 * A)", "0"],
        figure: (v, f) => yuzenFig(f, { tur: "gemi", su: 120, not: [f.n(v.M) + FC(f, " ton", " t", " t"), "A = " + f.n(v.A) + " m²", FC(f, "nehir → deniz", "river → sea", "Fluss → Meer")] }),
        text: X((w) => w("Kütlesi {M} ton olan bir gemi, yoğunluğu 1 g/cm³ olan nehir suyundan yoğunluğu 1,025 g/cm³ olan deniz suyuna geçiyor. Geminin su çizgisi hizasındaki yatay kesit alanı {A} m² ve bu kesit su çizgisi yakınında değişmiyor. Gemi deniz suyunda kaç cm yükselir?",
          "A ship of mass {M} tonnes passes from river water of density 1 g/cm³ into sea water of density 1.025 g/cm³. Its horizontal cross-section at the waterline is {A} m² and does not change near the waterline. By how many cm does the ship rise in sea water?",
          "Ein Schiff der Masse {M} t fährt aus Flusswasser (Dichte 1 g/cm³) in Meerwasser (Dichte 1,025 g/cm³). Sein waagerechter Querschnitt an der Wasserlinie beträgt {A} m² und ändert sich dort nicht. Um wie viele cm hebt sich das Schiff im Meerwasser?")),
        steps: X((w) => [
          w("Yüzerken batan hacim V = M/d: nehirde {M} m³, denizde {M}/1,025 = {=M/1.025:0} m³.", "Floating, the submerged volume is V = M/d: {M} m³ in the river, {M}/1.025 = {=M/1.025:0} m³ at sea.", "Beim Schwimmen ist das eingetauchte Volumen V = M/d: im Fluss {M} m³, im Meer {M}/1,025 = {=M/1.025:0} m³."),
          w("ΔV = {=M-M/1.025:0} m³ → Δh = {=M-M/1.025:0}/{A} = {=M/(41*A):3} m = {=100*M/(41*A):1} cm yükselir.", "ΔV = {=M-M/1.025:0} m³ → Δh = {=M-M/1.025:0}/{A} = {=M/(41*A):3} m = {=100*M/(41*A):1} cm rise.", "ΔV = {=M-M/1.025:0} m³ → Δh = {=M-M/1.025:0}/{A} = {=M/(41*A):3} m = {=100*M/(41*A):1} cm Anheben.")]),
      },
      { // k3 küpün üstüne yağ dökülür: sudaki batma derinliği
        vars: { a: { values: [10, 20] }, dc: { values: [0.7, 0.8, 0.9] }, x: "a * (1 - dc)" },
        answer: "(dc - 0.6) * a / 0.4", unit: "cm", decimals: 1,
        distractors: ["dc * a", "a - x", "(dc - 0.6) * a", "a * 0.6"],
        figure: (v, f) => yuzenFig(f, { tur: "kup", yag: 64 - 64 * (v.dc - 0.6) / 0.4 + 14, alt: 64 * (v.dc - 0.6) / 0.4, su: 110, hEt: "? cm", sivi: SU(f), not: [FC(f, "önce suyun üstünde ", "before: above water ", "vorher über Wasser ") + f.n(v.x) + " cm", "a = " + f.n(v.a) + " cm", FC(f, "yağ: ", "oil: ", "Öl: ") + f.n(0.6) + " g/cm³"] }),
        text: X((w) => w("Bir kenarı {a} cm olan tahta küp suda yüzerken {=x:0} cm'lik kısmı suyun dışında kalıyor. Kabın içine, yoğunluğu 0,6 g/cm³ olan ve suyla karışmayan yağ, küpün üst yüzünü tamamen örtene kadar dökülüyor. Bu durumda küpün suyun içinde kalan kısmının yüksekliği kaç cm olur?",
          "A wooden cube of side {a} cm floats in water with {=x:0} cm of it above the water. Oil of density 0.6 g/cm³ that does not mix with water is poured in until it completely covers the top face of the cube. How many cm of the cube's height are then in the water?",
          "Ein Holzwürfel mit der Kantenlänge {a} cm schwimmt im Wasser; {=x:0} cm ragen heraus. Man gießt Öl der Dichte 0,6 g/cm³, das sich nicht mit Wasser mischt, hinzu, bis es die Oberseite des Würfels ganz bedeckt. Wie viele cm der Würfelhöhe befinden sich dann im Wasser?")),
        steps: X((w) => [
          w("İlk durumda batan kısım {=a-x:0} cm: d<sub>küp</sub> = {=a-x:0}/{a} = {dc} g/cm³.", "Initially {=a-x:0} cm is submerged: d<sub>cube</sub> = {=a-x:0}/{a} = {dc} g/cm³.", "Anfangs sind {=a-x:0} cm eingetaucht: d<sub>Würfel</sub> = {=a-x:0}/{a} = {dc} g/cm³."),
          w("Yağ eklenince: {dc}·{a} = 1·y + 0,6·({a} − y) → 0,4·y = {=(dc-0.6)*a:1} → y = {=(dc-0.6)*a/0.4:1} cm.", "With oil: {dc}·{a} = 1·y + 0.6·({a} − y) → 0.4·y = {=(dc-0.6)*a:1} → y = {=(dc-0.6)*a/0.4:1} cm.", "Mit Öl: {dc}·{a} = 1·y + 0,6·({a} − y) → 0,4·y = {=(dc-0.6)*a:1} → y = {=(dc-0.6)*a/0.4:1} cm.")]),
      },
      { // k4 hidrometre: su ve A sıvısındaki okumalardan karışımdaki batma derinliği
        vars: { h1: { values: [12, 15, 18] }, dA: { values: [0.75, 0.8, 1.2, 1.25] }, h2: "h1 / dA" },
        where: [tam("10 * h1 / dA"), tieYok("2 * h1 / (1 + dA)", 10)],
        answer: "2 * h1 / (1 + dA)", unit: "cm", decimals: 1,
        distractors: ["(h1 + h2) / 2", "2 * h1 * dA / (1 + dA)", "h1 * h2 / (h1 + h2)", "h1 * dA"],
        figure: (v, f) => yuzenFig(f, { tur: "hidro", dalan: 80, hEt: "? cm", cls: "liq3", sivi: FC(f, "karışım", "mixture", "Mischung"), not: [FC(f, "suda: ", "in water: ", "in Wasser: ") + f.n(v.h1) + " cm", FC(f, "A sıvısında: ", "in liquid A: ", "in Flüssigkeit A: ") + f.n(v.h2, 1) + " cm"] }),
        text: X((w) => w("Gövdesi düzgün silindir olan bir hidrometre suda yüzerken {h1} cm, A sıvısında yüzerken {=h2:1} cm batıyor. Su ve A sıvısından eşit hacimler karıştırılırsa hidrometre bu karışımda kaç cm batar? (Hacimler toplanabilir; hidrometrenin batan kısmı düzgün silindir kabul edilecek.)",
          "A hydrometer with a uniform cylindrical stem sinks {h1} cm when floating in water and {=h2:1} cm when floating in liquid A. If equal volumes of water and liquid A are mixed, how many cm does the hydrometer sink in the mixture? (Volumes add; treat the submerged part as a uniform cylinder.)",
          "Ein Aräometer mit gleichmäßig zylindrischem Körper taucht in Wasser {h1} cm und in Flüssigkeit A {=h2:1} cm ein. Wie tief (in cm) taucht es in eine Mischung aus gleichen Volumina Wasser und A ein? (Volumina addieren sich; der eingetauchte Teil gilt als gleichmäßiger Zylinder.)")),
        steps: X((w) => [
          w("Kütle aynı: S·{h1}·1 = S·{=h2:1}·d<sub>A</sub> → d<sub>A</sub> = {h1}/{=h2:1} = {dA} g/cm³. Eşit hacim karışımı: d = (1 + {dA})/2 = {=(1+dA)/2:3} g/cm³.", "Same mass: S·{h1}·1 = S·{=h2:1}·d<sub>A</sub> → d<sub>A</sub> = {h1}/{=h2:1} = {dA} g/cm³. Equal-volume mixture: d = (1 + {dA})/2 = {=(1+dA)/2:3} g/cm³.", "Gleiche Masse: S·{h1}·1 = S·{=h2:1}·d<sub>A</sub> → d<sub>A</sub> = {h1}/{=h2:1} = {dA} g/cm³. Mischung gleicher Volumina: d = (1 + {dA})/2 = {=(1+dA)/2:3} g/cm³."),
          w("h = {h1}·1/{=(1+dA)/2:3} = {=2*h1/(1+dA):1} cm.", "h = {h1}·1/{=(1+dA)/2:3} = {=2*h1/(1+dA):1} cm.", "h = {h1}·1/{=(1+dA)/2:3} = {=2*h1/(1+dA):1} cm.")]),
      },
      { // k5 yüzen bardağa su ekleme: batmaya kadar eklenebilecek su
        vars: { S: { values: [10, 15, 20] }, h1: { values: [3, 4] }, dh: { values: [3, 4, 5] }, H: { values: [14, 15, 16] }, V: "S * dh", h2: "h1 + dh" },
        answer: "(H - h2) * S", unit: "cm³", decimals: 0,
        distractors: ["(H - h1) * S", "H * S - V", "(H - h2) * S + V", "(H - dh) * S"],
        figure: (v, f) => yuzenFig(f, { tur: "bardak", dalan: 60, icSu: 26, hEt: "h₂ = " + f.n(v.h2) + " cm", H: "H = " + f.n(v.H) + " cm", sivi: SU(f), not: [FC(f, "boşken h₁ = ", "empty h₁ = ", "leer h₁ = ") + f.n(v.h1) + " cm", "+ " + f.n(v.V) + " cm³ " + SU(f)] }),
        text: X((w) => w("Yüksekliği {H} cm olan, düz tabanlı ince cidarlı silindir biçimli boş bir bardak suda dik olarak yüzerken {h1} cm batıyor. Bardağın içine {V} cm³ su dökülünce bardak {h2} cm batıyor. Bardak hâlâ dik yüzerken su içine girmeye başlamadan önce bardağa en fazla kaç cm³ daha su eklenebilir?",
          "An empty thin-walled cylindrical cup with a flat base, {H} cm tall, floats upright in water sinking {h1} cm. When {V} cm³ of water is poured into it, it sinks {h2} cm. At most how many more cm³ of water can be added before water starts to flow in over the rim while the cup still floats upright?",
          "Ein leerer dünnwandiger zylindrischer Becher mit flachem Boden und der Höhe {H} cm schwimmt aufrecht im Wasser und taucht {h1} cm ein. Gießt man {V} cm³ Wasser hinein, taucht er {h2} cm ein. Wie viele cm³ Wasser kann man höchstens noch hinzufügen, bevor Wasser über den Rand eindringt, solange er aufrecht schwimmt?")),
        steps: X((w) => [
          w("Eklenen {V} g su, batmayı {=h2-h1} cm artırır: S = {V}/{=h2-h1} = {S} cm².", "The added {V} g of water increases the depth by {=h2-h1} cm: S = {V}/{=h2-h1} = {S} cm².", "Die zusätzlichen {V} g Wasser vergrößern die Eintauchtiefe um {=h2-h1} cm: S = {V}/{=h2-h1} = {S} cm²."),
          w("Ağız su hizasına gelene kadar ({H} − {h2}) = {=H-h2} cm daha batabilir: {=H-h2}·{S} = {=(H-h2)*S} cm³ su.", "It can sink ({H} − {h2}) = {=H-h2} cm more until the rim reaches the water: {=H-h2}·{S} = {=(H-h2)*S} cm³ of water.", "Er kann noch ({H} − {h2}) = {=H-h2} cm tiefer sinken, bis der Rand die Wasseroberfläche erreicht: {=H-h2}·{S} = {=(H-h2)*S} cm³ Wasser.")]),
      },
    ],
  });

  // ---------- Eşit kollu terazi sahnesi ----------
  // o.mod: "asili" (cisimler kollardan sarkıp masadaki kaplardaki sıvıya dalar) | "kefe" (kefelerde kap ve ağırlıklar)
  const teraziFig = (f, o) => {
    const nn = (o.not || []).length, dy = 18 * nn + 8;
    const s = f.svg(360, 214 + dy), yt = 206 + dy, px = 180, by = 32 + dy, xl = 80, xr = 280;
    s.add(f.ground(10, 350, yt), f.rect(px - 22, yt - 8, 44, 8, "obj", 2), f.line(px, yt - 8, px, by, "ln thick"), f.poly([[px - 7, by + 10], [px + 7, by + 10], [px, by]], "obj"));
    s.add(f.line(xl, by, xr, by, "ln thick"), f.circle(px, by, 3, "head"));
    if (o.mod === "asili") {
      [[xl, o.sol], [xr, o.sag]].forEach(([x, c]) => {
        s.add(f.kapSivi(x - 40, yt - 96, 80, 96, 64, { kind: "beher", cls: c.cls || "liq" }));
        const ch = 34;
        s.add(f.line(x, by, x, yt - 46 - ch / 2), f.cisimSekli(x, yt - 46, 34, ch, "blok", { et: c.et }));
        if (c.alt) s.add(f.text(x, yt - 10, c.alt, { size: 11, halo: true }));
        if (c.ust) s.add(f.text(x + 8, by + 22, c.ust, { a: "start", halo: true }));
      });
    } else {
      const ky = by + 86;
      [[xl, o.sol], [xr, o.sag]].forEach(([x, c]) => {
        s.add(f.line(x, by, x - 34, ky), f.line(x, by, x + 34, ky), f.line(x - 40, ky, x + 40, ky, "ln thick"));
        if (c.kap === "beher") s.add(f.kapSivi(x - 24, ky - 46, 48, 46, 32, { kind: "beher", cls: c.cls || "liq" }));
        if (c.kap === "tasma") s.add(f.tasmaKabi(x - 32, ky - 54, 44, 54, { damla: true }));
        if (c.agirlik) for (let i = 0; i < c.agirlik; i++) s.add(f.rect(x - 24 + i * 17, ky - 16, 14, 16, "obj", 2));
        if (c.cisim) s.add(f.cisimSekli(x - 10, ky - 9, 18, 14, "blok"));
        if (c.ust) s.add(f.text(x, ky + 18, c.ust, { halo: true }));
      });
      if (o.ask) { // terazinin dışındaki askı: cisim sol kefedeki kabın sıvısına dalmış
        const ay = by + 26;
        s.add(f.line(18, yt, 18, ay, "ln thick"), f.line(18, ay, xl, ay, "ln thick"), f.line(xl, ay, xl, ky - 30, "thin"), f.cisimSekli(xl, ky - 22, 16, 14, "blok"));
      }
      if (o.tasan) s.add(f.kapSivi(xl + 26, yt - 34, 30, 34, 8, { kind: "beher" }), f.dashed(xl + 34, ky - 24, xl + 41, yt - 34));
    }
    (o.not || []).forEach((t, i) => s.add(f.text(352, 18 + 18 * i, t, { a: "end", halo: true })));
    return s;
  };

  // ---------- Aile "kaldirma-terazi-daldirma" (10 | kaldirma | zor) ----------
  QB.add({
    id: "fiz10-kaldirma-terazi-daldirma-zor", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    aile: "kaldirma-terazi-daldirma",
    unit: "g", decimals: 0,
    scenarios: [
      { // k1 eşit kütleler suya daldırılır
        vars: { m: { values: [120, 150, 180, 240] }, dK: { values: [2, 2.5, 3] }, dL: { values: [5, 6, 8] } },
        where: [tam("m * (1 / dK - 1 / dL)")],
        answer: "m * (1 / dK - 1 / dL)",
        distractors: ["m / dK", "m / dL", "m * (1 / dK + 1 / dL)", "m * (dL - dK) / dL"],
        figure: (v, f) => teraziFig(f, { mod: "asili", sol: { et: "K", ust: "d = " + f.n(v.dK), alt: SU(f) }, sag: { et: "L", ust: "d = " + f.n(v.dL), alt: SU(f) }, not: ["m_K = m_L = " + f.n(v.m) + " g"] }),
        text: X((w) => w("Eşit kollu bir terazinin kollarına kütleleri {m} g olan K ve L cisimleri asılıdır ve terazi havada dengededir. Yoğunlukları sırasıyla {dK} g/cm³ ve {dL} g/cm³'tür. Cisimler masadaki kaplarda bulunan suya tamamen daldırılıyor (kaba değmeden). Dengeyi yeniden kurmak için K'nin asılı olduğu kola kaç g kütle asılmalıdır?",
          "Bodies K and L, each of mass {m} g, hang from the arms of an equal-arm balance, which is in equilibrium in air. Their densities are {dK} g/cm³ and {dL} g/cm³. The bodies are completely immersed in water in beakers on the table (without touching them). What mass, in g, must be hung on K's arm to restore equilibrium?",
          "An den Armen einer gleicharmigen Waage hängen die Körper K und L mit je {m} g; in Luft ist die Waage im Gleichgewicht. Ihre Dichten sind {dK} g/cm³ und {dL} g/cm³. Die Körper werden vollständig in Wasser in Bechergläsern auf dem Tisch getaucht (ohne sie zu berühren). Welche Masse in g muss man an K's Arm hängen, um das Gleichgewicht wiederherzustellen?")),
        steps: X((w) => [
          w("Hacimler: V<sub>K</sub> = {m}/{dK} = {=m/dK:1} cm³, V<sub>L</sub> = {m}/{dL} = {=m/dL:1} cm³. Kaldırma kuvvetleri suyun bu hacimlerdeki kütlesine karşılık gelir: {=m/dK:1} g ve {=m/dL:1} g.", "Volumes: V<sub>K</sub> = {m}/{dK} = {=m/dK:1} cm³, V<sub>L</sub> = {m}/{dL} = {=m/dL:1} cm³. The buoyant forces correspond to the mass of water in these volumes: {=m/dK:1} g and {=m/dL:1} g.", "Volumina: V<sub>K</sub> = {m}/{dK} = {=m/dK:1} cm³, V<sub>L</sub> = {m}/{dL} = {=m/dL:1} cm³. Die Auftriebskräfte entsprechen der Wassermasse dieser Volumina: {=m/dK:1} g und {=m/dL:1} g."),
          w("K tarafı fark kadar hafifler: {=m/dK:1} − {=m/dL:1} = {=m*(1/dK-1/dL)} g eklenmeli.", "K's side becomes lighter by the difference: {=m/dK:1} − {=m/dL:1} = {=m*(1/dK-1/dL)} g must be added.", "K's Seite wird um die Differenz leichter: {=m/dK:1} − {=m/dL:1} = {=m*(1/dK-1/dL)} g müssen ergänzt werden.")]),
      },
      { // k2 K suya, L yağa daldırılır
        vars: { m: { values: [120, 160, 200, 240] }, dK: { values: [2, 4] }, dL: { values: [5, 8] } },
        where: [tam("m * (1 / dK - 0.8 / dL)")],
        answer: "m * (1 / dK - 0.8 / dL)",
        distractors: ["m * (1 / dK - 1 / dL)", "m * (0.8 / dK - 1 / dL)", "m * (1 / dK + 0.8 / dL)", "m / dK"],
        figure: (v, f) => teraziFig(f, { mod: "asili", sol: { et: "K", ust: "d = " + f.n(v.dK), alt: SU(f) }, sag: { et: "L", ust: "d = " + f.n(v.dL), alt: FC(f, "yağ (0,8)", "oil (0.8)", "Öl (0,8)"), cls: "liq2" }, not: ["m_K = m_L = " + f.n(v.m) + " g"] }),
        text: X((w) => w("Eşit kollu bir terazinin kollarına kütleleri {m} g olan K ve L cisimleri asılıdır ve terazi havada dengededir. K'nin yoğunluğu {dK} g/cm³, L'nin yoğunluğu {dL} g/cm³'tür. K suya, L yoğunluğu 0,8 g/cm³ olan yağa tamamen daldırılıyor (kaplar masada, cisimler kaplara değmiyor). Dengeyi yeniden kurmak için K'nin asılı olduğu kola kaç g kütle asılmalıdır?",
          "Bodies K and L, each of mass {m} g, hang from the arms of an equal-arm balance, which is in equilibrium in air. K's density is {dK} g/cm³ and L's is {dL} g/cm³. K is completely immersed in water and L in oil of density 0.8 g/cm³ (the beakers stand on the table and the bodies do not touch them). What mass, in g, must be hung on K's arm to restore equilibrium?",
          "An den Armen einer gleicharmigen Waage hängen die Körper K und L mit je {m} g; in Luft herrscht Gleichgewicht. K hat die Dichte {dK} g/cm³, L {dL} g/cm³. K wird vollständig in Wasser, L in Öl der Dichte 0,8 g/cm³ getaucht (die Gefäße stehen auf dem Tisch, die Körper berühren sie nicht). Welche Masse in g muss an K's Arm gehängt werden, um das Gleichgewicht wiederherzustellen?")),
        steps: X((w) => [
          w("K'ye etkiyen kaldırma: ({m}/{dK})·1 = {=m/dK:1} g; L'ye etkiyen: ({m}/{dL})·0,8 = {=0.8*m/dL:1} g karşılığı.", "Buoyancy on K: ({m}/{dK})·1 = {=m/dK:1} g; on L: ({m}/{dL})·0.8 = {=0.8*m/dL:1} g equivalent.", "Auftrieb auf K: ({m}/{dK})·1 = {=m/dK:1} g; auf L: ({m}/{dL})·0,8 = {=0.8*m/dL:1} g entsprechend."),
          w("K tarafına {=m/dK:1} − {=0.8*m/dL:1} = {=m*(1/dK-0.8/dL)} g eklenmeli.", "Add {=m/dK:1} − {=0.8*m/dL:1} = {=m*(1/dK-0.8/dL)} g on K's side.", "Auf K's Seite {=m/dK:1} − {=0.8*m/dL:1} = {=m*(1/dK-0.8/dL)} g ergänzen.")]),
      },
      { // k3 kefedeki kaba dışarıdan asılı cisim daldırılır
        vars: { m: { values: [120, 180, 240] }, d: { values: [2, 3, 4] }, dl: { values: [0.8, 1, 1.2] } },
        where: [tam("m * dl / d")],
        answer: "m * dl / d",
        distractors: ["m / d", "m", "m * (1 - dl / d)", "m * d / dl"],
        figure: (v, f) => teraziFig(f, { mod: "kefe", ask: true, sol: { kap: "beher", cls: v.dl === 1 ? "liq" : v.dl < 1 ? "liq2" : "liq3", ust: "d = " + f.n(v.dl) }, sag: { agirlik: 3, ust: "+ ? g" }, not: [FC(f, "cisim: ", "body: ", "Körper: ") + f.n(v.m) + " g", "d = " + f.n(v.d) + " g/cm³"] }),
        text: X((w) => w("Eşit kollu bir terazinin sol kefesinde yoğunluğu {dl} g/cm³ olan sıvı dolu bir kap, sağ kefesinde ağırlıklar vardır ve terazi dengededir. Kütlesi {m} g, yoğunluğu {d} g/cm³ olan bir cisim, terazinin dışındaki bir askıya iple bağlanarak kaptaki sıvıya tamamen daldırılıyor (kaba değmiyor, sıvı taşmıyor). Dengeyi yeniden kurmak için sağ kefeye kaç g eklenmelidir?",
          "On the left pan of an equal-arm balance there is a beaker of liquid of density {dl} g/cm³, on the right pan weights, and the balance is in equilibrium. A body of mass {m} g and density {d} g/cm³, tied to a stand outside the balance, is lowered on a string until it is completely in the liquid (it does not touch the beaker, and nothing overflows). How many g must be added to the right pan to restore equilibrium?",
          "Auf der linken Schale einer gleicharmigen Waage steht ein Becherglas mit Flüssigkeit der Dichte {dl} g/cm³, auf der rechten liegen Gewichte; die Waage ist im Gleichgewicht. Ein Körper der Masse {m} g und Dichte {d} g/cm³ hängt an einem Faden an einem Stativ außerhalb der Waage und wird vollständig in die Flüssigkeit getaucht (er berührt das Glas nicht, nichts läuft über). Wie viele g müssen auf die rechte Schale, um das Gleichgewicht wiederherzustellen?")),
        steps: X((w) => [
          w("Cismin hacmi V = {m}/{d} = {=m/d} cm³; sıvının kaldırma kuvveti {=m/d}·{dl} = {=m*dl/d} g'lık ağırlık kadardır.", "The body's volume V = {m}/{d} = {=m/d} cm³; the liquid's buoyant force equals the weight of {=m/d}·{dl} = {=m*dl/d} g.", "Volumen des Körpers V = {m}/{d} = {=m/d} cm³; die Auftriebskraft entspricht dem Gewicht von {=m/d}·{dl} = {=m*dl/d} g."),
          w("Etki–tepki: sıvı aynı büyüklükte kuvvetle kabı (sol kefeyi) aşağı iter. Sağ kefeye {=m*dl/d} g eklenmeli.", "Action–reaction: the body pushes the liquid (and the left pan) down with the same force. Add {=m*dl/d} g to the right pan.", "Actio–Reactio: Der Körper drückt die Flüssigkeit (und die linke Schale) mit gleich großer Kraft nach unten. Rechts {=m*dl/d} g ergänzen.")]),
      },
      { // k4 ters: eklenen kütleden K'nin yoğunluğu
        vars: { m: { values: [120, 180, 240] }, dK: { values: [1.5, 2, 3, 4] }, dL: { values: [6] }, x: "m * (1 / dK - 1 / dL)" },
        where: [tam("m * (1 / dK - 1 / dL)")],
        answer: "dK", unit: "g/cm³", decimals: 1,
        distractors: ["m / x", "m / (x + m / dL) + 1", "dL * x / m", "m / (x - m / dL)"],
        figure: (v, f) => teraziFig(f, { mod: "asili", sol: { et: "K", ust: "d = ?", alt: SU(f) }, sag: { et: "L", ust: "d = " + f.n(v.dL), alt: SU(f) }, not: ["m_K = m_L = " + f.n(v.m) + " g", FC(f, "K koluna + ", "K's arm + ", "K-Arm + ") + f.n(v.x) + " g"] }),
        text: X((w) => w("Eşit kollu bir terazinin kollarına kütleleri {m} g olan K ve L cisimleri asılıdır ve terazi havada dengededir. L'nin yoğunluğu {dL} g/cm³'tür. İki cisim de masadaki kaplarda bulunan suya tamamen daldırılınca dengeyi yeniden kurmak için K'nin koluna {x} g asılması gerekiyor. K'nin yoğunluğu kaç g/cm³'tür?",
          "Bodies K and L, each of mass {m} g, hang from the arms of an equal-arm balance, which is in equilibrium in air. L's density is {dL} g/cm³. When both are completely immersed in water in beakers on the table, {x} g must be hung on K's arm to restore equilibrium. What is K's density, in g/cm³?",
          "An den Armen einer gleicharmigen Waage hängen K und L mit je {m} g; in Luft herrscht Gleichgewicht. L hat die Dichte {dL} g/cm³. Werden beide vollständig in Wasser in Bechergläsern auf dem Tisch getaucht, muss man {x} g an K's Arm hängen, um das Gleichgewicht wiederherzustellen. Welche Dichte hat K in g/cm³?")),
        steps: X((w) => [
          w("L'ye etkiyen kaldırma {m}/{dL} = {=m/dL} g karşılığı; K'ninki bundan {x} g fazla: {=x+m/dL} g → V<sub>K</sub> = {=x+m/dL} cm³.", "The buoyancy on L corresponds to {m}/{dL} = {=m/dL} g; K's is {x} g more: {=x+m/dL} g → V<sub>K</sub> = {=x+m/dL} cm³.", "Der Auftrieb auf L entspricht {m}/{dL} = {=m/dL} g; der auf K ist {x} g größer: {=x+m/dL} g → V<sub>K</sub> = {=x+m/dL} cm³."),
          w("d<sub>K</sub> = {m}/{=x+m/dL} = {=dK:1} g/cm³.", "d<sub>K</sub> = {m}/{=x+m/dL} = {=dK:1} g/cm³.", "d<sub>K</sub> = {m}/{=x+m/dL} = {=dK:1} g/cm³.")]),
      },
      { // k5 kefedeki taşırma kabına cisim bırakılır, taşan su kefeden dışarı akar
        vars: { m: { values: [100, 150, 200, 300] }, d: { values: [2.5, 4, 5, 8] } },
        where: [tam("m * (1 - 1 / d)")],
        answer: "m * (1 - 1 / d)",
        distractors: ["m", "m / d", "m * (1 + 1 / d)", "m * (1 - 2 / d)"],
        figure: (v, f) => teraziFig(f, { mod: "kefe", tasan: true, sol: { kap: "tasma", cisim: true }, sag: { agirlik: 3, ust: "+ ? g" }, not: [FC(f, "cisim: ", "body: ", "Körper: ") + f.n(v.m) + " g", "d = " + f.n(v.d) + " g/cm³"] }),
        text: X((w) => w("Eşit kollu bir terazinin sol kefesinde ağzına kadar suyla dolu bir taşırma kabı, sağ kefesinde ağırlıklar vardır ve terazi dengededir. Kütlesi {m} g, yoğunluğu {d} g/cm³ olan bir cisim kaba bırakılıyor ve dibe çöküyor; taşan su oluktan kefenin dışındaki bir kaba akıyor. Dengeyi yeniden kurmak için sağ kefeye kaç g eklenmelidir?",
          "On the left pan of an equal-arm balance there is an overflow can filled with water up to the spout, on the right pan weights, and the balance is in equilibrium. A body of mass {m} g and density {d} g/cm³ is dropped into the can and sinks to the bottom; the overflowing water runs through the spout into a vessel off the pan. How many g must be added to the right pan to restore equilibrium?",
          "Auf der linken Schale einer gleicharmigen Waage steht ein bis zum Überlauf mit Wasser gefülltes Überlaufgefäß, auf der rechten liegen Gewichte; die Waage ist im Gleichgewicht. Ein Körper der Masse {m} g und Dichte {d} g/cm³ wird hineingelassen und sinkt auf den Boden; das überlaufende Wasser fließt über die Tülle in ein Gefäß neben der Waage. Wie viele g müssen auf die rechte Schale, um das Gleichgewicht wiederherzustellen?")),
        steps: X((w) => [
          w("Cismin hacmi {m}/{d} = {=m/d} cm³; bu kadar su ({=m/d} g) taşar ve kefeden ayrılır.", "The body's volume is {m}/{d} = {=m/d} cm³; that much water ({=m/d} g) overflows and leaves the pan.", "Das Volumen des Körpers ist {m}/{d} = {=m/d} cm³; so viel Wasser ({=m/d} g) läuft über und verlässt die Schale."),
          w("Sol kefedeki net artış: {m} − {=m/d} = {=m*(1-1/d)} g; sağa bu kadar eklenmeli.", "Net gain on the left pan: {m} − {=m/d} = {=m*(1-1/d)} g; add this much on the right.", "Netto-Zunahme links: {m} − {=m/d} = {=m*(1-1/d)} g; so viel rechts ergänzen.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
