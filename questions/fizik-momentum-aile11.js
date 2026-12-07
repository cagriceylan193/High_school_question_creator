// FİZİK · momentum (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile11m.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- sürekli akış şekilleri (M1 ve M2 ortak): etiketler çağıran kalıptan gelir ----------
  const akFig = {
    hortum: (f, vEt, mEt) => {
      const s = f.svg(340, 130);
      s.add(f.rect(18, 50, 44, 22, "obj", 3), f.line(62, 55, 80, 59), f.line(62, 67, 80, 63), f.text(40, 86, f.t({ tr: "hortum", en: "hose", de: "Schlauch" }), { halo: true, size: 12 }), f.duvar(292, 20, 108, 1));
      [48, 61, 74].forEach((y) => s.add(f.arrow(84, y, 288, y, "acc", 8)));
      s.add(f.text(188, 22, vEt, { halo: true, size: 12 }), f.text(188, 104, mEt, { halo: true, size: 12 }));
      return s;
    },
    tufek: (f, rEt, vEt) => {
      const s = f.svg(340, 130), y = 62;
      s.add(f.rect(14, y - 9, 56, 18, "obj", 3), f.rect(30, y + 9, 12, 20, "obj", 2), f.rect(70, y - 3, 26, 6, "obj", 1), f.nesne("wood", 270, y - 36, 44, 72, ""), f.text(42, y - 22, f.t({ tr: "makineli tüfek", en: "machine gun", de: "Maschinengewehr" }), { halo: true, size: 11 }));
      [104, 144, 184, 224].forEach((x) => s.add(f.circle(x, y, 3, "dot")));
      s.add(f.arrow(100, y + 18, 258, y + 18, "acc", 8), f.text(180, y + 34, vEt, { halo: true, size: 12 }), f.text(180, 18, rEt, { halo: true, size: 12 }));
      return s;
    },
    bant: (f, vEt, mEt) => {
      const s = f.svg(340, 140), yb = 92;
      s.add(f.line(50, yb, 290, yb, "ln thick"), f.circle(50, yb + 8, 8), f.circle(290, yb + 8, 8), f.line(50, yb + 16, 290, yb + 16, "ln thick"), f.rect(150, 18, 40, 14, "obj", 2), f.line(158, 32, 182, 32), f.arrow(190, yb - 14, 266, yb - 14, "acc", 8));
      for (let i = 0; i < 4; i++) s.add(f.circle(166 + (i % 2) * 8, 42 + i * 11, 2, "dot"));
      s.add(f.text(228, yb - 28, vEt, { halo: true, size: 12 }), f.text(100, 30, mEt, { halo: true, size: 12 }), f.text(170, 126, f.t({ tr: "yatay bant", en: "horizontal belt", de: "waagerechtes Band" }), { cls: "mut", halo: true, size: 12 }));
      return s;
    },
    kepce: (f, vEt, mEt) => {
      const s = f.svg(340, 130), y = 65;
      s.add(f.arrow(24, y - 8, 190, y - 8, "acc", 8), f.path(`M 212 ${y - 34} A 36 36 0 0 1 212 ${y + 34}`, "ln thick"), f.line(212, y - 34, 212, y + 34, "thin"), f.arrow(190, y + 20, 70, y + 20, "acc", 8),
        f.text(104, y - 24, vEt, { halo: true, size: 12 }), f.text(130, y + 40, f.t({ tr: "geri dönen su", en: "returning water", de: "Rückfluss" }), { halo: true, size: 11 }), f.text(268, y, f.t({ tr: "kepçe", en: "bucket", de: "Schaufel" }), { halo: true, size: 12 }), f.text(268, y + 22, mEt, { halo: true, size: 12 }));
      return s;
    },
    roket: (f, vEt, gEt) => {
      const s = f.svg(340, 190), cx = 120;
      s.add(f.poly([[cx, 14], [cx + 16, 40], [cx + 16, 110], [cx - 16, 110], [cx - 16, 40]], "obj"), f.poly([[cx - 16, 110], [cx - 26, 128], [cx - 16, 124]], "obj"), f.poly([[cx + 16, 110], [cx + 26, 128], [cx + 16, 124]], "obj"), f.alev(cx, 122, 3),
        f.arrow(cx, 140, cx, 176, "acc", 8), f.text(cx + 14, 160, vEt, { a: "start", halo: true, size: 12 }), f.text(cx + 40, 70, gEt, { a: "start", halo: true, size: 12 }));
      return s;
    },
  };

  // ---------- ISKELET fiz11-momentum-akis-kolay (tools/iskelet.js, 2026-12-07): sürekli akışın uyguladığı kuvvet ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const tam1 = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    QB.add({
      id: "fiz11-momentum-akis-kolay", subject: "fizik", topic: "momentum", grade: 11, level: 1,
      aile: "momentum-akis",
      unit: "N",
      scenarios: [
        { // k1 hortum suyu dik duvara çarpıp durur
          vars: { md: { values: [2, 3, 4, 5, 6] }, v: { values: [10, 12, 15, 20, 25] } },
          answer: "md * v", decimals: 0, unit: "N",
          distractors: ["md * v * v", "2 * md * v", "md + v", "md * v / 2"],
          figure: (v, f) => akFig.hortum(f, "v = " + f.n(v.v) + " m/s", f.t({ tr: "su: ", en: "water: ", de: "Wasser: " }) + f.n(v.md) + " kg/s"),
          text: X((w) => w("Bir itfaiye hortumundan saniyede {md} kg su, {v} m/s hızla yatay olarak fışkırıyor ve düşey bir duvara dik çarparak duruyor (su geri sekmiyor, yere akıyor). Suyun duvara uyguladığı ortalama kuvvet kaç N'dur?",
            "A fire hose sprays {md} kg of water per second horizontally at {v} m/s onto a vertical wall, hitting it perpendicularly and stopping (the water does not rebound but runs down to the ground). What average force does the water exert on the wall, in N?",
            "Aus einem Feuerwehrschlauch spritzen pro Sekunde {md} kg Wasser mit {v} m/s waagerecht auf eine senkrechte Wand, treffen sie senkrecht und kommen zum Stillstand (das Wasser prallt nicht zurück, sondern fließt zu Boden). Welche mittlere Kraft übt das Wasser auf die Wand aus, in N?")),
          steps: X((w) => [
            w("Δt = 1 s'de duvara çarpan su kütlesi {md} kg; her kilogram su v = {v} m/s hızdan durur. Momentum değişimi: Δp = Δm·v = {md}·{v} = {=md*v:0} kg·m/s.", "In Δt = 1 s a mass of {md} kg of water hits the wall; each kilogram stops from v = {v} m/s. Change of momentum: Δp = Δm·v = {md}·{v} = {=md*v:0} kg·m/s.", "In Δt = 1 s trifft eine Wassermasse von {md} kg die Wand; jedes Kilogramm wird von v = {v} m/s auf null abgebremst. Impulsänderung: Δp = Δm·v = {md}·{v} = {=md*v:0} kg·m/s."),
            w("F = Δp / Δt = {=md*v:0} / 1 = {=md*v:0} N.", "F = Δp / Δt = {=md*v:0} / 1 = {=md*v:0} N.", "F = Δp / Δt = {=md*v:0} / 1 = {=md*v:0} N.")]),
        },
        { // k2 makineli tüfek mermileri hedefe gömülür
          vars: { rate: { values: [300, 600, 900, 1200] }, m: { values: [5, 8, 10, 12] }, v: { values: [600, 700, 800, 900] } },
          where: tam1("rate * m * v / 60000") + " and rate * m * v / 60000 >= 10 and rate * m * v / 60000 <= 150",
          answer: "rate * m * v / 60000", decimals: 1, unit: "N",
          distractors: ["rate * m * v / 1000", "rate * m * v / 60", "2 * rate * m * v / 60000", "m * v / 1000"],
          figure: (v, f) => akFig.tufek(f, f.n(v.rate) + f.t({ tr: " mermi/dk", en: " rounds/min", de: " Schuss/min" }) + ", m = " + f.n(v.m) + " g", "v = " + f.n(v.v) + " m/s"),
          text: X((w) => w("Bir makineli tüfek dakikada {rate} mermi atıyor. Her merminin kütlesi {m} g, hedefe çarptığı andaki hızı {v} m/s'dir ve mermiler hedefin içinde duruyor. Mermilerin hedefe uyguladığı ortalama kuvvet kaç N'dur?",
            "A machine gun fires {rate} rounds per minute. Each bullet has a mass of {m} g and hits the target at {v} m/s, stopping inside it. What average force do the bullets exert on the target, in N?",
            "Ein Maschinengewehr feuert {rate} Schuss pro Minute ab. Jedes Geschoss hat eine Masse von {m} g und trifft das Ziel mit {v} m/s, in dem es stecken bleibt. Welche mittlere Kraft üben die Geschosse auf das Ziel aus, in N?")),
          steps: X((w) => [
            w("Saniyedeki mermi sayısı {rate}/60 = {=rate/60:1}; saniyede hedefe ulaşan kütle Δm/Δt = {=rate/60:1} · {=m/1000:3} = {=rate*m/60000:3} kg/s.", "Rounds per second: {rate}/60 = {=rate/60:1}; mass reaching the target per second Δm/Δt = {=rate/60:1} · {=m/1000:3} = {=rate*m/60000:3} kg/s.", "Schuss pro Sekunde: {rate}/60 = {=rate/60:1}; pro Sekunde am Ziel ankommende Masse Δm/Δt = {=rate/60:1} · {=m/1000:3} = {=rate*m/60000:3} kg/s."),
            w("Mermiler durduğundan F = (Δm/Δt)·v = {=rate*m/60000:3} · {v} = {=rate*m*v/60000:1} N.", "The bullets stop, so F = (Δm/Δt)·v = {=rate*m/60000:3} · {v} = {=rate*m*v/60000:1} N.", "Die Geschosse kommen zum Stillstand, also F = (Δm/Δt)·v = {=rate*m/60000:3} · {v} = {=rate*m*v/60000:1} N.")]),
        },
        { // k3 konveyör: durgun kumu bant hızına çıkarmak için gereken kuvvet
          vars: { md: { values: [20, 30, 40, 50] }, v: { values: [1, 1.5, 2, 2.5] } },
          where: tam1("md * v"),
          answer: "md * v", decimals: 1, unit: "N",
          distractors: ["md * v * v", "md * v * v / 2", "md / v", "2 * md * v"],
          figure: (v, f) => akFig.bant(f, "v = " + f.n(v.v) + " m/s", f.t({ tr: "kum: ", en: "sand: ", de: "Sand: " }) + f.n(v.md) + " kg/s"),
          text: X((w) => w("Yatay bir konveyör bant sabit {v} m/s hızla hareket ediyor. Bir hunidan bandın üzerine düşey doğrultuda saniyede {md} kg kum bırakılıyor; kum bant üzerinde kaymayıp bantla birlikte hareket ediyor (kumun yatay hızı başta sıfırdır). Bandın hızını sabit tutmak için kuma uygulanması gereken yatay kuvvet kaç N'dur?",
            "A horizontal conveyor belt moves at a constant {v} m/s. A hopper drops {md} kg of sand per second vertically onto the belt; the sand does not slip and moves along with the belt (its horizontal velocity is initially zero). What horizontal force must act on the sand to keep the belt speed constant, in N?",
            "Ein waagerechtes Förderband bewegt sich mit konstant {v} m/s. Aus einem Trichter fallen pro Sekunde {md} kg Sand senkrecht auf das Band; der Sand rutscht nicht und bewegt sich mit dem Band mit (seine waagerechte Geschwindigkeit ist anfangs null). Welche waagerechte Kraft muss auf den Sand wirken, damit die Bandgeschwindigkeit konstant bleibt, in N?")),
          steps: X((w) => [
            w("Δt = 1 s'de {md} kg kumun yatay hızı sıfırdan v = {v} m/s'ye çıkar: Δp = Δm·v = {md}·{v} = {=md*v:1} kg·m/s.", "In Δt = 1 s the horizontal velocity of {md} kg of sand rises from zero to v = {v} m/s: Δp = Δm·v = {md}·{v} = {=md*v:1} kg·m/s.", "In Δt = 1 s steigt die waagerechte Geschwindigkeit von {md} kg Sand von null auf v = {v} m/s: Δp = Δm·v = {md}·{v} = {=md*v:1} kg·m/s."),
            w("F = Δp / Δt = {=md*v:1} / 1 = {=md*v:1} N.", "F = Δp / Δt = {=md*v:1} / 1 = {=md*v:1} N.", "F = Δp / Δt = {=md*v:1} / 1 = {=md*v:1} N.")]),
        },
        { // k4 Pelton kepçesi: su jeti geri döner
          vars: { md: { values: [2, 3, 4, 5] }, v: { values: [10, 15, 20, 25] } },
          answer: "2 * md * v", decimals: 0, unit: "N",
          distractors: ["md * v", "4 * md * v", "md * v * v", "md * v / 2"],
          figure: (v, f) => akFig.kepce(f, "v = " + f.n(v.v) + " m/s", f.n(v.md) + " kg/s"),
          text: X((w) => w("Bir su türbininin sabit kepçesine yatay bir su jeti saniyede {md} kg su ile {v} m/s hızla çarpıyor. Kepçe suyu tam tersi yönde döndürüyor; su aynı süratle ({v} m/s) geri çıkıyor. Suyun kepçeye uyguladığı ortalama kuvvet kaç N'dur?",
            "A horizontal water jet delivering {md} kg of water per second hits the fixed bucket of a water turbine at {v} m/s. The bucket turns the water around so that it leaves in the opposite direction with the same speed ({v} m/s). What average force does the water exert on the bucket, in N?",
            "Ein waagerechter Wasserstrahl mit {md} kg Wasser pro Sekunde trifft mit {v} m/s auf die feststehende Schaufel einer Wasserturbine. Die Schaufel lenkt das Wasser um, sodass es mit gleichem Betrag der Geschwindigkeit ({v} m/s) in Gegenrichtung abfließt. Welche mittlere Kraft übt das Wasser auf die Schaufel aus, in N?")),
          steps: X((w) => [
            w("Δt = 1 s'de {md} kg su çarpar. Hız +{v} m/s'den −{v} m/s'ye döndüğünden Δv = 2v = {=2*v:0} m/s.", "In Δt = 1 s, {md} kg of water hits it. The velocity changes from +{v} m/s to −{v} m/s, so Δv = 2v = {=2*v:0} m/s.", "In Δt = 1 s trifft eine Wassermasse von {md} kg auf. Die Geschwindigkeit ändert sich von +{v} m/s auf −{v} m/s, also Δv = 2v = {=2*v:0} m/s."),
            w("F = (Δm/Δt)·Δv = {md} · {=2*v:0} = {=2*md*v:0} N.", "F = (Δm/Δt)·Δv = {md} · {=2*v:0} = {=2*md*v:0} N.", "F = (Δm/Δt)·Δv = {md} · {=2*v:0} = {=2*md*v:0} N.")]),
        },
        { // k5 roket motoru: gaz püskürtme itkisi
          vars: { md: { values: [40, 50, 80, 100, 120] }, ve: { values: [600, 800, 1000, 1200, 1500] } },
          where: tam1("md * ve / 1000"),
          answer: "md * ve / 1000", decimals: 1, unit: "N",
          distractors: ["md * ve", "md * ve / 100", "md * ve * ve / 1000", "2 * md * ve / 1000"],
          figure: (v, f) => akFig.roket(f, "v = " + f.n(v.ve) + " m/s", f.t({ tr: "yakıt gazı: ", en: "exhaust gas: ", de: "Abgas: " }) + f.n(v.md) + " g/s"),
          text: X((w) => w("Bir model roketin motoru saniyede {md} g yanma gazını roketin gövdesine göre {ve} m/s hızla geriye püskürtüyor. Motorun roket üzerinde oluşturduğu itki kuvveti kaç N'dur? (Gazlar başlangıçta roketle birlikte durgundur; yerçekimi ve hava direnci ihmal edilir.)",
            "The engine of a model rocket expels {md} g of exhaust gas per second backwards at {ve} m/s relative to the rocket. What thrust does the engine exert on the rocket, in N? (The gas is initially at rest with the rocket; ignore gravity and air resistance.)",
            "Das Triebwerk einer Modellrakete stößt pro Sekunde {md} g Abgas mit {ve} m/s relativ zur Rakete nach hinten aus. Welchen Schub übt das Triebwerk auf die Rakete aus, in N? (Das Gas ruht anfangs mit der Rakete; Schwerkraft und Luftwiderstand werden vernachlässigt.)")),
          steps: X((w) => [
            w("Δt = 1 s'de {=md/1000:3} kg gaz durgun hâlden {ve} m/s hıza çıkarılır: Δp = {=md/1000:3} · {ve} = {=md*ve/1000:1} kg·m/s.", "In Δt = 1 s, {=md/1000:3} kg of gas is accelerated from rest to {ve} m/s: Δp = {=md/1000:3} · {ve} = {=md*ve/1000:1} kg·m/s.", "In Δt = 1 s werden {=md/1000:3} kg Gas aus der Ruhe auf {ve} m/s beschleunigt: Δp = {=md/1000:3} · {ve} = {=md*ve/1000:1} kg·m/s."),
            w("Etki–tepki: gaz roketi aynı büyüklükte kuvvetle ileri iter: F = Δp / Δt = {=md*ve/1000:1} N.", "Action–reaction: the gas pushes the rocket forward with a force of the same size: F = Δp / Δt = {=md*ve/1000:1} N.", "Actio = Reactio: das Gas schiebt die Rakete mit einer gleich großen Kraft nach vorn: F = Δp / Δt = {=md*ve/1000:1} N.")]),
        },
      ],
    });
  }


  // ---------- ISKELET fiz11-momentum-akis-orta (tools/iskelet.js, 2026-12-07): sürekli akış, ters sorular ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const tam1 = (e) => "abs(10 * (" + e + ") - round(10 * (" + e + "))) < 0.000001";
    QB.add({
      id: "fiz11-momentum-akis-orta", subject: "fizik", topic: "momentum", grade: 11, level: 2,
      aile: "momentum-akis",
      unit: "",
      scenarios: [
        { // k1 hortum: kuvvetten su debisi
          vars: { md: { values: [2, 3, 4, 5, 6] }, v: { values: [10, 12, 15, 20, 25] } },
          answer: "md", decimals: 0, unit: "kg/s",
          distractors: ["md * v", "2 * md", "md / 2", "md + 1"],
          figure: (v, f) => akFig.hortum(f, "v = " + f.n(v.v) + " m/s", f.t({ tr: "su: ", en: "water: ", de: "Wasser: " }) + "? kg/s"),
          text: X((w) => w("Bir itfaiye hortumundan yatay olarak fışkıran su, {v} m/s hızla düşey bir duvara dik çarpıp duruyor (geri sekmiyor). Suyun duvara uyguladığı ortalama kuvvet {=md*v:0} N olduğuna göre hortumdan saniyede kaç kg su çıkmaktadır?",
            "Water sprayed horizontally from a fire hose hits a vertical wall perpendicularly at {v} m/s and stops (no rebound). The average force the water exerts on the wall is {=md*v:0} N. How many kg of water leave the hose per second?",
            "Aus einem Feuerwehrschlauch waagerecht gespritztes Wasser trifft mit {v} m/s senkrecht auf eine senkrechte Wand und kommt zum Stillstand (kein Zurückprallen). Die mittlere Kraft des Wassers auf die Wand beträgt {=md*v:0} N. Wie viel kg Wasser verlassen den Schlauch pro Sekunde?")),
          steps: X((w) => [
            w("Δt = 1 s'de duvara çarpan su kütlesi Δm olsun: F = (Δm/Δt)·v.", "Let Δm be the mass of water hitting the wall in Δt = 1 s: F = (Δm/Δt)·v.", "Δm sei die in Δt = 1 s auf die Wand treffende Wassermasse: F = (Δm/Δt)·v."),
            w("Δm/Δt = F / v = {=md*v:0} / {v} = {md} kg/s.", "Δm/Δt = F / v = {=md*v:0} / {v} = {md} kg/s.", "Δm/Δt = F / v = {=md*v:0} / {v} = {md} kg/s.")]),
        },
        { // k2 makineli tüfek: kuvvetten atış hızı (mermi/dk)
          vars: { rate: { values: [300, 600, 900, 1200] }, m: { values: [5, 8, 10, 12] }, v: { values: [600, 700, 800, 900] } },
          where: tam1("rate * m * v / 60000") + " and rate * m * v / 60000 >= 10 and rate * m * v / 60000 <= 150",
          answer: "rate", decimals: 0, unit: "1/min",
          distractors: ["rate * 60", "rate / 60", "2 * rate", "rate / 2"],
          figure: (v, f) => akFig.tufek(f, "? " + f.t({ tr: "mermi/dk", en: "rounds/min", de: "Schuss/min" }) + ", m = " + f.n(v.m) + " g", "v = " + f.n(v.v) + " m/s"),
          text: X((w) => w("Bir makineli tüfeğin mermilerinin her birinin kütlesi {m} g ve hedefe çarpma hızı {v} m/s'dir; mermiler hedefin içinde duruyor. Mermilerin hedefe uyguladığı ortalama kuvvet {=rate*m*v/60000:1} N olduğuna göre tüfek dakikada kaç mermi atmaktadır?",
            "Each bullet of a machine gun has a mass of {m} g and hits the target at {v} m/s, stopping inside it. The average force of the bullets on the target is {=rate*m*v/60000:1} N. How many rounds does the gun fire per minute?",
            "Jedes Geschoss eines Maschinengewehrs hat eine Masse von {m} g und trifft das Ziel mit {v} m/s, in dem es stecken bleibt. Die mittlere Kraft der Geschosse auf das Ziel beträgt {=rate*m*v/60000:1} N. Wie viele Schuss feuert das Gewehr pro Minute ab?")),
          steps: X((w) => [
            w("F = (Δm/Δt)·v ⇒ Δm/Δt = F / v = {=rate*m*v/60000:1} / {v} = {=rate*m/60000:3} kg/s.", "F = (Δm/Δt)·v ⇒ Δm/Δt = F / v = {=rate*m*v/60000:1} / {v} = {=rate*m/60000:3} kg/s.", "F = (Δm/Δt)·v ⇒ Δm/Δt = F / v = {=rate*m*v/60000:1} / {v} = {=rate*m/60000:3} kg/s."),
            w("Saniyedeki mermi sayısı {=rate*m/60000:3} / {=m/1000:3} = {=rate/60:1}; dakikada {=rate/60:1}·60 = {rate} mermi.", "Rounds per second: {=rate*m/60000:3} / {=m/1000:3} = {=rate/60:1}; per minute {=rate/60:1}·60 = {rate} rounds.", "Schuss pro Sekunde: {=rate*m/60000:3} / {=m/1000:3} = {=rate/60:1}; pro Minute {=rate/60:1}·60 = {rate} Schuss.")]),
        },
        { // k3 konveyör: kuvvetten bant hızı
          vars: { md: { values: [20, 30, 40, 50] }, v: { values: [1.5, 2, 2.5, 3] } },
          where: tam1("md * v"),
          answer: "v", decimals: 1, unit: "m/s",
          distractors: ["md * v * md", "2 * v", "v / 2", "md / (md * v)"],
          figure: (v, f) => akFig.bant(f, "v = ?", f.t({ tr: "kum: ", en: "sand: ", de: "Sand: " }) + f.n(v.md) + " kg/s"),
          text: X((w) => w("Yatay bir konveyör bant sabit hızla hareket ediyor. Bir hunidan bandın üzerine düşey doğrultuda saniyede {md} kg kum bırakılıyor; kum kaymadan bantla birlikte hareket ediyor (kumun yatay hızı başta sıfırdır). Bandın hızını sabit tutmak için kuma uygulanması gereken yatay kuvvet {=md*v:1} N olduğuna göre bandın hızı kaç m/s'dir?",
            "A horizontal conveyor belt moves at a constant speed. A hopper drops {md} kg of sand per second vertically onto the belt; the sand does not slip and moves with the belt (its horizontal velocity is initially zero). The horizontal force needed on the sand to keep the belt speed constant is {=md*v:1} N. What is the belt speed, in m/s?",
            "Ein waagerechtes Förderband bewegt sich mit konstanter Geschwindigkeit. Aus einem Trichter fallen pro Sekunde {md} kg Sand senkrecht auf das Band; der Sand rutscht nicht und bewegt sich mit dem Band (seine waagerechte Geschwindigkeit ist anfangs null). Die nötige waagerechte Kraft auf den Sand, um die Bandgeschwindigkeit konstant zu halten, beträgt {=md*v:1} N. Wie groß ist die Bandgeschwindigkeit in m/s?")),
          steps: X((w) => [
            w("Kum durgun hâlden bant hızına çıkarılır: F = (Δm/Δt)·v.", "The sand is brought from rest to belt speed: F = (Δm/Δt)·v.", "Der Sand wird aus der Ruhe auf Bandgeschwindigkeit gebracht: F = (Δm/Δt)·v."),
            w("v = F / (Δm/Δt) = {=md*v:1} / {md} = {v} m/s.", "v = F / (Δm/Δt) = {=md*v:1} / {md} = {v} m/s.", "v = F / (Δm/Δt) = {=md*v:1} / {md} = {v} m/s.")]),
        },
        { // k4 Pelton kepçesi: kuvvetten jet hızı
          vars: { md: { values: [2, 3, 4, 5] }, v: { values: [10, 15, 20, 25] } },
          answer: "v", decimals: 0, unit: "m/s",
          distractors: ["2 * v", "v / 2", "4 * v", "v + 5"],
          figure: (v, f) => akFig.kepce(f, "v = ?", f.n(v.md) + " kg/s"),
          text: X((w) => w("Bir su türbininin sabit kepçesine yatay bir su jeti saniyede {md} kg su ile çarpıyor. Kepçe suyu tam tersi yönde, aynı süratle geri döndürüyor. Suyun kepçeye uyguladığı ortalama kuvvet {=2*md*v:0} N olduğuna göre jetin hızı kaç m/s'dir?",
            "A horizontal water jet delivering {md} kg of water per second hits the fixed bucket of a water turbine. The bucket sends the water back in the opposite direction with the same speed. The average force of the water on the bucket is {=2*md*v:0} N. What is the speed of the jet, in m/s?",
            "Ein waagerechter Wasserstrahl mit {md} kg Wasser pro Sekunde trifft die feststehende Schaufel einer Wasserturbine. Die Schaufel schickt das Wasser mit gleichem Geschwindigkeitsbetrag in Gegenrichtung zurück. Die mittlere Kraft des Wassers auf die Schaufel beträgt {=2*md*v:0} N. Wie groß ist die Geschwindigkeit des Strahls in m/s?")),
          steps: X((w) => [
            w("Hız v'den −v'ye döner: Δv = 2v, dolayısıyla F = (Δm/Δt)·2v.", "The velocity changes from v to −v: Δv = 2v, so F = (Δm/Δt)·2v.", "Die Geschwindigkeit ändert sich von v auf −v: Δv = 2v, also F = (Δm/Δt)·2v."),
            w("v = F / (2·Δm/Δt) = {=2*md*v:0} / (2·{md}) = {v} m/s.", "v = F / (2·Δm/Δt) = {=2*md*v:0} / (2·{md}) = {v} m/s.", "v = F / (2·Δm/Δt) = {=2*md*v:0} / (2·{md}) = {v} m/s.")]),
        },
        { // k5 roket: itki ve yakıt kütlesinden yanma süresi
          vars: { md: { values: [40, 50, 80, 100, 120] }, ve: { values: [600, 800, 1000, 1200, 1500] }, t: { values: [2, 3, 4, 5, 6, 8] }, M: "md * t", F: "md * ve / 1000" },
          where: tam1("F") + " and ve != 1000",
          answer: "t", decimals: 0, unit: "s",
          distractors: ["M * ve / F", "M * ve / (100 * F)", "M * ve / (500 * F)", "M * ve / (2000 * F)"],
          figure: (v, f) => akFig.roket(f, "v = " + f.n(v.ve) + " m/s", f.t({ tr: "yakıt: ", en: "fuel: ", de: "Treibstoff: " }) + f.n(v.M) + " g"),
          text: X((w) => w("Bir model roketin motoru yakıt gazını roketin gövdesine göre {ve} m/s hızla geriye püskürtürken roket üzerinde {=md*ve/1000:1} N'luk itki kuvveti oluşturuyor. Roketin yakıt deposunda başlangıçta {=md*t:0} g yakıt varsa motor yakıtın tamamını kaç saniyede tüketir? (Yakıt tüketimi sabit hızla gerçekleşir; yerçekimi ve hava direnci ihmal edilir.)",
            "A model rocket engine expels its exhaust gas backwards at {ve} m/s relative to the rocket and produces a thrust of {=md*ve/1000:1} N on the rocket. If the fuel tank initially holds {=md*t:0} g of fuel, how many seconds does the engine need to burn all the fuel? (The fuel is used at a constant rate; ignore gravity and air resistance.)",
            "Das Triebwerk einer Modellrakete stößt sein Abgas mit {ve} m/s relativ zur Rakete nach hinten aus und erzeugt dabei einen Schub von {=md*ve/1000:1} N auf die Rakete. Enthält der Treibstofftank anfangs {=md*t:0} g Treibstoff, wie viele Sekunden braucht das Triebwerk, um den gesamten Treibstoff zu verbrennen? (Der Treibstoff wird mit konstanter Rate verbraucht; Schwerkraft und Luftwiderstand werden vernachlässigt.)")),
          steps: X((w) => [
            w("Itki F = (Δm/Δt)·v_gaz ⇒ Δm/Δt = F / v_gaz = {=md*ve/1000:1} / {ve} = {=md/1000:3} kg/s = {md} g/s.", "Thrust F = (Δm/Δt)·v_gas ⇒ Δm/Δt = F / v_gas = {=md*ve/1000:1} / {ve} = {=md/1000:3} kg/s = {md} g/s.", "Schub F = (Δm/Δt)·v_Gas ⇒ Δm/Δt = F / v_Gas = {=md*ve/1000:1} / {ve} = {=md/1000:3} kg/s = {md} g/s."),
            w("Yanma süresi t = M / (Δm/Δt) = {=md*t:0} / {md} = {t} s.", "Burn time t = M / (Δm/Δt) = {=md*t:0} / {md} = {t} s.", "Brenndauer t = M / (Δm/Δt) = {=md*t:0} / {md} = {t} s.")]),
        },
      ],
    });
  }

})();
