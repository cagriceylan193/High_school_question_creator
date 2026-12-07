// FİZİK · momentum (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile11m.js) yeniden hesaplar.
(function () {
  "use strict";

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
          figure: (v, f) => {
            const s = f.svg(340, 130);
            s.add(f.rect(18, 50, 44, 22, "obj", 3), f.line(62, 55, 80, 59), f.line(62, 67, 80, 63), f.text(40, 86, FC(f, "hortum", "hose", "Schlauch"), { halo: true, size: 12 }), f.duvar(292, 20, 108, 1));
            [48, 61, 74].forEach((y) => s.add(f.arrow(84, y, 288, y, "acc", 8)));
            s.add(f.text(188, 22, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }), f.text(188, 104, FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.md) + " kg/s", { halo: true, size: 12 }));
            return s;
          },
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
          figure: (v, f) => {
            const s = f.svg(340, 130), y = 62;
            s.add(f.rect(14, y - 9, 56, 18, "obj", 3), f.rect(30, y + 9, 12, 20, "obj", 2), f.rect(70, y - 3, 26, 6, "obj", 1), f.nesne("wood", 270, y - 36, 44, 72, ""), f.text(42, y - 22, FC(f, "makineli tüfek", "machine gun", "Maschinengewehr"), { halo: true, size: 11 }));
            [104, 144, 184, 224].forEach((x) => s.add(f.circle(x, y, 3, "dot")));
            s.add(f.arrow(100, y + 18, 258, y + 18, "acc", 8), f.text(180, y + 34, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }), f.text(180, 18, f.n(v.rate) + FC(f, " mermi/dk", " rounds/min", " Schuss/min") + ", m = " + f.n(v.m) + " g", { halo: true, size: 12 }));
            return s;
          },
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
          figure: (v, f) => {
            const s = f.svg(340, 140), yb = 92;
            s.add(f.line(50, yb, 290, yb, "ln thick"), f.circle(50, yb + 8, 8), f.circle(290, yb + 8, 8), f.line(50, yb + 16, 290, yb + 16, "ln thick"), f.rect(150, 18, 40, 14, "obj", 2), f.line(158, 32, 182, 32), f.arrow(190, yb - 14, 266, yb - 14, "acc", 8));
            for (let i = 0; i < 4; i++) s.add(f.circle(166 + (i % 2) * 8, 42 + i * 11, 2, "dot"));
            s.add(f.text(228, yb - 28, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }), f.text(100, 30, FC(f, "kum: ", "sand: ", "Sand: ") + f.n(v.md) + " kg/s", { halo: true, size: 12 }), f.text(170, 126, FC(f, "yatay bant", "horizontal belt", "waagerechtes Band"), { cls: "mut", halo: true, size: 12 }));
            return s;
          },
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
          figure: (v, f) => {
            const s = f.svg(340, 130), y = 65;
            s.add(f.arrow(24, y - 8, 190, y - 8, "acc", 8), f.path(`M 212 ${y - 34} A 36 36 0 0 1 212 ${y + 34}`, "ln thick"), f.line(212, y - 34, 212, y + 34, "thin"), f.arrow(190, y + 20, 70, y + 20, "acc", 8),
              f.text(104, y - 24, "v = " + f.n(v.v) + " m/s", { halo: true, size: 12 }), f.text(130, y + 40, FC(f, "geri dönen su", "returning water", "Rückfluss"), { halo: true, size: 11 }), f.text(268, y, FC(f, "kepçe", "bucket", "Schaufel"), { halo: true, size: 12 }), f.text(268, y + 22, f.n(v.md) + " kg/s", { halo: true, size: 12 }));
            return s;
          },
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
          figure: (v, f) => {
            const s = f.svg(340, 190), cx = 120;
            s.add(f.poly([[cx, 14], [cx + 16, 40], [cx + 16, 110], [cx - 16, 110], [cx - 16, 40]], "obj"), f.poly([[cx - 16, 110], [cx - 26, 128], [cx - 16, 124]], "obj"), f.poly([[cx + 16, 110], [cx + 26, 128], [cx + 16, 124]], "obj"), f.alev ? f.alev(cx, 122, 3) : "",
              f.arrow(cx, 140, cx, 176, "acc", 8), f.text(cx + 14, 160, "v = " + f.n(v.ve) + " m/s", { a: "start", halo: true, size: 12 }), f.text(cx + 40, 70, FC(f, "yakıt gazı: ", "exhaust gas: ", "Abgas: ") + f.n(v.md) + " g/s", { a: "start", halo: true, size: 12 }));
            return s;
          },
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

})();
