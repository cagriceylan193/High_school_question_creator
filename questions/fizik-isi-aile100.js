// FİZİK · isi (9. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile100.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz9-isi-ardisik-denge-zor: art arda iki ısıl denge; ikinci denge birincinin sonucundan başlar ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const P = (...a) => `pick(t, ${a.join(", ")})`;
    const dist = (ex) => { const out = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) out.push(`abs((${ex[i]}) - (${ex[j]})) >= 1.5`); return out; };
    const lbl = (f, x, y, s, a, cls) => f.text(x, y, s, { halo: true, a: a || "middle", cls });
    const N = [" (Isı kayıpları önemsizdir; c<sub>su</sub> = 1 cal/g·°C.)", " (Heat losses are negligible; c<sub>water</sub> = 1 cal/g·°C.)", " (Wärmeverluste sind vernachlässigbar; c<sub>Wasser</sub> = 1 cal/g·°C.)"];
    const D = { // çeldiriciler (öğrenci yanılgıları)
      k1: ["(m1 * T1 + m2 * Tm) / (m1 + m2)", "(m1 * Ta + m2 * Tm) / (m1 + m2)", "T1", "(T1 + Tm) / 2"],
      k2: ["(C * T0 + mw * 20) / (C + mw)", "(C * ((C * T0 + my * 20) / (C + my)) + mw * 20) / (C + mw)", "T1", "(C * T0 + (my / 2 + mw) * 20) / (C + my / 2 + mw)"],
      k3: ["((V1 + V2) * T1 + A * Tc) / (V1 + V2 + A)", "T1", "(T1 + Tc) / 2", "((V1 + V2) / 2 * T1 + A * Tc) / (V1 + V2)"],
      k4: ["mb * (Tw - Tm) / (100 - Tw)", "mw * (Tw - T1) / (100 - T1)", "mw * (Tw - T1) / 100", "mw * (Tw - Tm) / 2 / (100 - Tw)"],
      k5: ["(m * T0 + m2 * Tc) / (m + m2)", "T1", "(m * T0 + m2 * Tc) / (m + m2) + Q / m", "(T1 + Tc) / 2"],
    };
    QB.add({
      id: "fiz9-isi-ardisik-denge-zor", subject: "fizik", topic: "isi", grade: 9, level: 3,
      aile: "isi-ardisik-denge", celdiriciIsaret: true,
      unit: "°C", decimals: 0,
      scenarios: [
        { // k1 sıcak çay soğuk bardağa (bardağın ısı sığası), sonra soğuk süt ekleniyor
          vars: { t: { min: 1, max: 6 }, m1: P(150, 150, 200, 150, 300, 150), Ta: P(80, 85, 80, 80, 80, 90), C: P(100, 75, 50, 50, 100, 25), Tr: P(25, 25, 20, 20, 20, 20), m2: P(50, 25, 100, 100, 100, 75), Tm: P(10, 5, 5, 5, 10, 10),
            T1: "(m1 * Ta + C * Tr) / (m1 + C)", T2: "((m1 + C) * T1 + m2 * Tm) / (m1 + C + m2)" },
          where: dist(["T2", ...D.k1]),
          answer: "T2", distractors: D.k1,
          figure: (v, f) => {
            const s = f.svg(340, 190), y = 50, h = 70, w = 56;
            s.add(f.isiKap(22, y, w, h, "beher", { sivi: v.m1 / 350, cls: "liq2" }), f.isiKap(142, y, w, h, "beher", { sivi: 0 }), f.isiKap(262, y, w, h, "beher", { sivi: v.m2 / 350, cls: "liq" }),
              f.arrow(86, 36, 134, 36, "ln"), lbl(f, 110, 26, "1"), f.arrow(254, 36, 206, 36, "ln"), lbl(f, 230, 26, "2"),
              lbl(f, 50, 142, FC(f, "çay", "tea", "Tee"), "middle", "b"), lbl(f, 50, 158, f.$("m1") + " g"), lbl(f, 50, 174, f.$("Ta") + " °C"),
              lbl(f, 170, 142, FC(f, "bardak", "glass", "Glas"), "middle", "b"), lbl(f, 170, 158, "C = " + f.$("C") + " cal/°C"), lbl(f, 170, 174, f.$("Tr") + " °C"),
              lbl(f, 290, 142, FC(f, "süt", "milk", "Milch"), "middle", "b"), lbl(f, 290, 158, f.$("m2") + " g"), lbl(f, 290, 174, f.$("Tm") + " °C"));
            return s;
          },
          text: X((w) => w("Demlikteki {Ta} °C sıcaklıktaki {m1} g çay, {Tr} °C sıcaklıktaki boş bir cam bardağa dökülüyor; bardağın ısı sığası {C} cal/°C'dir. Çay ile bardak ısıl dengeye geldikten sonra bardağa buzdolabından alınmış {Tm} °C sıcaklıkta {m2} g süt ekleniyor. Son denge sıcaklığı kaç °C olur? Çay ve süt için c = 1 cal/g·°C alınız." + N[0],
            "{m1} g of tea at {Ta} °C from a teapot is poured into an empty glass at {Tr} °C; the heat capacity of the glass is {C} cal/°C. After the tea and the glass reach thermal equilibrium, {m2} g of milk at {Tm} °C taken from the fridge is added. What is the final equilibrium temperature in °C? Take c = 1 cal/g·°C for tea and milk." + N[1],
            "{m1} g Tee mit {Ta} °C aus einer Teekanne werden in ein leeres Glas mit {Tr} °C gegossen; die Wärmekapazität des Glases beträgt {C} cal/°C. Nachdem Tee und Glas im thermischen Gleichgewicht sind, werden {m2} g Milch mit {Tm} °C aus dem Kühlschrank hinzugefügt. Welche Endtemperatur in °C stellt sich ein? Für Tee und Milch gilt c = 1 cal/g·°C." + N[2])),
          steps: X((w) => [
            w("1. denge (çay + bardak): {m1}·1·({Ta} − T<sub>1</sub>) = {C}·(T<sub>1</sub> − {Tr}) ⇒ T<sub>1</sub> = {T1} °C.", "1st equilibrium (tea + glass): {m1}·1·({Ta} − T<sub>1</sub>) = {C}·(T<sub>1</sub> − {Tr}) ⇒ T<sub>1</sub> = {T1} °C.", "1. Gleichgewicht (Tee + Glas): {m1}·1·({Ta} − T<sub>1</sub>) = {C}·(T<sub>1</sub> − {Tr}) ⇒ T<sub>1</sub> = {T1} °C."),
            w("2. denge: süt ısınırken bardak da çayla birlikte soğur: ({m1} + {C})·({T1} − T<sub>2</sub>) = {m2}·(T<sub>2</sub> − {Tm}) ⇒ T<sub>2</sub> = {T2} °C.", "2nd equilibrium: while the milk warms up, the glass cools down together with the tea: ({m1} + {C})·({T1} − T<sub>2</sub>) = {m2}·(T<sub>2</sub> − {Tm}) ⇒ T<sub>2</sub> = {T2} °C.", "2. Gleichgewicht: Während die Milch sich erwärmt, kühlt das Glas mit dem Tee ab: ({m1} + {C})·({T1} − T<sub>2</sub>) = {m2}·(T<sub>2</sub> − {Tm}) ⇒ T<sub>2</sub> = {T2} °C.")]),
        },
        { // k2 demirci: kızgın çelik çubuk önce yağ banyosuna, sonra (yağdan çıkarılıp) su teknesine
          vars: { t: { min: 1, max: 6 }, T0: P(650, 700, 350, 400, 300, 800), C: P(50, 50, 50, 50, 50, 60), my: P(500, 900, 200, 300, 300, 600), mw: P(300, 800, 500, 900, 200, 1500),
            T1: "(C * T0 + my / 2 * 20) / (C + my / 2)", T2: "(C * T1 + mw * 20) / (C + mw)" },
          where: dist(["T2", ...D.k2]),
          answer: "T2", distractors: D.k2,
          figure: (v, f) => {
            const s = f.svg(340, 190), y = 56, h = 70, sc = 1 / 1700;
            s.add(f.rect(14, 76, 84, 10, "obj"), lbl(f, 56, 66, "T_0 = " + f.$("T0") + " °C"), lbl(f, 56, 104, "C = " + f.$("C") + " cal/°C"), lbl(f, 56, 120, FC(f, "çelik çubuk", "steel rod", "Stahlstab"), "middle", "mut"),
              f.isiKap(136, y, 72, h, "tencere", { sivi: v.my * sc, cls: "liq2" }), f.isiKap(256, y, 66, h, "beher", { sivi: v.mw * sc, cls: "liq" }),
              f.arrow(100, 40, 128, 40, "ln"), lbl(f, 114, 30, "1"), f.arrow(222, 40, 250, 40, "ln"), lbl(f, 236, 30, "2"),
              lbl(f, 172, 148, FC(f, "yağ", "oil", "Öl"), "middle", "b"), lbl(f, 172, 164, f.$("my") + " g, 20 °C"),
              lbl(f, 289, 148, FC(f, "su", "water", "Wasser"), "middle", "b"), lbl(f, 289, 164, f.$("mw") + " g, 20 °C"));
            return s;
          },
          text: X((w) => w("Bir demirci, {T0} °C'ye kadar ısıttığı ve ısı sığası {C} cal/°C olan çelik bir çubuğu önce {my} g yağ bulunan bir kaba daldırıyor (c<sub>yağ</sub> = 0,5 cal/g·°C, yağın ilk sıcaklığı 20 °C). Çubuk ile yağ dengeye gelince çubuğu yağdan çıkarıp 20 °C sıcaklıktaki {mw} g su bulunan bir tekneye daldırıyor. Su ile çubuğun son denge sıcaklığı kaç °C olur?" + N[0],
            "A blacksmith heats a steel rod with a heat capacity of {C} cal/°C to {T0} °C and first dips it into a vessel containing {my} g of oil (c<sub>oil</sub> = 0.5 cal/g·°C, initial oil temperature 20 °C). When the rod and the oil reach equilibrium, the rod is taken out of the oil and dipped into a trough containing {mw} g of water at 20 °C. What is the final equilibrium temperature of the water and the rod in °C?" + N[1],
            "Ein Schmied erhitzt einen Stahlstab mit der Wärmekapazität {C} cal/°C auf {T0} °C und taucht ihn zuerst in ein Gefäß mit {my} g Öl (c<sub>Öl</sub> = 0,5 cal/g·°C, Anfangstemperatur des Öls 20 °C). Sobald Stab und Öl im Gleichgewicht sind, nimmt er den Stab heraus und taucht ihn in einen Trog mit {mw} g Wasser von 20 °C. Welche Endtemperatur in °C haben Wasser und Stab?" + N[2])),
          steps: X((w) => [
            w("1. denge (çubuk + yağ): {C}·({T0} − T<sub>1</sub>) = {my}·0,5·(T<sub>1</sub> − 20) ⇒ T<sub>1</sub> = {T1} °C. Çubuk sudan önce bu sıcaklığa iner.", "1st equilibrium (rod + oil): {C}·({T0} − T<sub>1</sub>) = {my}·0.5·(T<sub>1</sub> − 20) ⇒ T<sub>1</sub> = {T1} °C. The rod enters the water at this temperature.", "1. Gleichgewicht (Stab + Öl): {C}·({T0} − T<sub>1</sub>) = {my}·0,5·(T<sub>1</sub> − 20) ⇒ T<sub>1</sub> = {T1} °C. Mit dieser Temperatur kommt der Stab ins Wasser."),
            w("2. denge (çubuk + su; yağ artık yok): {C}·({T1} − T<sub>2</sub>) = {mw}·1·(T<sub>2</sub> − 20) ⇒ T<sub>2</sub> = {T2} °C.", "2nd equilibrium (rod + water; the oil is no longer involved): {C}·({T1} − T<sub>2</sub>) = {mw}·1·(T<sub>2</sub> − 20) ⇒ T<sub>2</sub> = {T2} °C.", "2. Gleichgewicht (Stab + Wasser; das Öl ist nicht mehr beteiligt): {C}·({T1} − T<sub>2</sub>) = {mw}·1·(T<sub>2</sub> − 20) ⇒ T<sub>2</sub> = {T2} °C.")]),
        },
        { // k3 küvet: sıcak + soğuk karışım, yarısı boşaltılıp soğuk su ekleniyor
          vars: { t: { min: 1, max: 6 }, V1: P(80, 100, 120, 80, 100, 60), Th: P(50, 60, 45, 50, 50, 50), V2: P(20, 60, 60, 40, 20, 60), Tc: P(20, 20, 15, 20, 20, 10), A: P(30, 20, 30, 20, 40, 40),
            T1: "(V1 * Th + V2 * Tc) / (V1 + V2)", T2: "((V1 + V2) / 2 * T1 + A * Tc) / ((V1 + V2) / 2 + A)" },
          where: dist(["T2", ...D.k3]),
          answer: "T2", distractors: D.k3,
          figure: (v, f) => {
            const s = f.svg(340, 190), x = 40, y = 64, w = 260, h = 84, lh = (v.V1 + v.V2) * 0.4, yb = y + h;
            s.add(f.kapSivi(x, y, w, h, lh, { kind: "akvaryum" }), f.line(x, yb - lh / 2, x + w, yb - lh / 2, "dash"), lbl(f, x + w + 8, yb - lh / 2 + 4, "½", "start"),
              f.line(70, 34, 70, 52, "ln thick"), f.line(58, 34, 70, 34, "ln thick"), f.line(270, 34, 270, 52, "ln thick"), f.line(270, 34, 282, 34, "ln thick"),
              lbl(f, 80, 30, FC(f, "sıcak: ", "hot: ", "heiß: ") + f.$("V1") + " L, " + f.$("Th") + " °C", "start"),
              lbl(f, 260, 50, FC(f, "soğuk: ", "cold: ", "kalt: ") + f.$("V2") + " L, " + f.$("Tc") + " °C", "end"),
              lbl(f, 170, 176, FC(f, "sonra: yarısı boşaltılır, + ", "then: half drained, + ", "danach: halb geleert, + ") + f.$("A") + FC(f, " L soğuk", " L cold", " L kalt"), "middle", "mut"));
            return s;
          },
          text: X((w) => w("Boş bir küvete aynı anda sıcak musluktan {Th} °C'de {V1} L ve soğuk musluktan {Tc} °C'de {V2} L su akıtılıp karışmaya bırakılıyor. Su dengeye geldikten sonra küvetteki suyun yarısı boşaltılıyor ve küvete soğuk musluktan {Tc} °C'de {A} L daha su ekleniyor. Küvetteki suyun son sıcaklığı kaç °C olur? (1 L su 1000 g; küvetin ve havanın aldığı ısı önemsizdir.)",
            "Water flows into an empty bathtub at the same time from the hot tap, {V1} L at {Th} °C, and from the cold tap, {V2} L at {Tc} °C, and is left to mix. After the water reaches equilibrium, half of the water in the tub is drained and another {A} L of water at {Tc} °C is added from the cold tap. What is the final temperature of the water in the tub in °C? (1 L of water is 1000 g; heat taken by the tub and the air is negligible.)",
            "In eine leere Badewanne fließen gleichzeitig aus dem Warmwasserhahn {V1} L mit {Th} °C und aus dem Kaltwasserhahn {V2} L mit {Tc} °C und vermischen sich. Nach Erreichen des Gleichgewichts wird die Hälfte des Wassers abgelassen und weitere {A} L Wasser mit {Tc} °C aus dem Kaltwasserhahn zugegeben. Welche Endtemperatur in °C hat das Wasser? (1 L Wasser sind 1000 g; die von Wanne und Luft aufgenommene Wärme ist vernachlässigbar.)")),
          steps: X((w) => [
            w("1. karışım: {V1}·({Th} − T<sub>1</sub>) = {V2}·(T<sub>1</sub> − {Tc}) ⇒ T<sub>1</sub> = {T1} °C.", "1st mixture: {V1}·({Th} − T<sub>1</sub>) = {V2}·(T<sub>1</sub> − {Tc}) ⇒ T<sub>1</sub> = {T1} °C.", "1. Mischung: {V1}·({Th} − T<sub>1</sub>) = {V2}·(T<sub>1</sub> − {Tc}) ⇒ T<sub>1</sub> = {T1} °C."),
            w("Boşaltma sıcaklığı değiştirmez, yalnız miktarı azaltır: küvette {=(V1+V2)/2} L su {T1} °C'de kalır.", "Draining does not change the temperature, it only reduces the amount: {=(V1+V2)/2} L of water at {T1} °C remain.", "Das Ablassen ändert die Temperatur nicht, nur die Menge: {=(V1+V2)/2} L Wasser mit {T1} °C bleiben."),
            w("2. karışım: {=(V1+V2)/2}·({T1} − T<sub>2</sub>) = {A}·(T<sub>2</sub> − {Tc}) ⇒ T<sub>2</sub> = {T2} °C.", "2nd mixture: {=(V1+V2)/2}·({T1} − T<sub>2</sub>) = {A}·(T<sub>2</sub> − {Tc}) ⇒ T<sub>2</sub> = {T2} °C.", "2. Mischung: {=(V1+V2)/2}·({T1} − T<sub>2</sub>) = {A}·(T<sub>2</sub> − {Tc}) ⇒ T<sub>2</sub> = {T2} °C.")]),
        },
        { // k4 biberon su banyosunda ısıtılıyor; banyoyu eski sıcaklığına döndürmek için kaynar su (ters soru)
          unit: "g",
          vars: { t: { min: 1, max: 6 }, mb: P(150, 250, 200, 300, 200, 200), Tm: P(10, 10, 4, 10, 10, 5), mw: P(600, 1000, 600, 500, 300, 300), Tw: P(60, 55, 60, 50, 50, 60),
            T1: "(mb * Tm + mw * Tw) / (mb + mw)", ma: "mw * (Tw - T1) / (100 - Tw)" },
          where: dist(["ma", ...D.k4]),
          answer: "ma", distractors: D.k4,
          figure: (v, f) => {
            const s = f.svg(340, 190), x = 24, y = 66, w = 150, h = 84, yb = y + h, mh = v.mb / 6;
            s.add(f.isiKap(x, y, w, h, "tencere", { sivi: v.mw / 1250, cls: "liq" }),
              f.rect(86, yb - 64, 26, 62, "ghost"), f.rect(87, yb - 2 - mh, 24, mh, "liq3"), f.rect(93, yb - 74, 12, 10, "obj"),
              lbl(f, x, 40, FC(f, "su: ", "water: ", "Wasser: ") + f.$("mw") + " g, " + f.$("Tw") + " °C", "start"),
              lbl(f, 196, 80, FC(f, "süt: ", "milk: ", "Milch: ") + f.$("mb") + " g", "start"), lbl(f, 196, 96, f.$("Tm") + " °C", "start"),
              f.isiKap(262, 122, 46, 40, "beher", { sivi: 0.5, cls: "liq" }), lbl(f, 285, 114, "100 °C"), lbl(f, 285, 180, "m = ?"));
            return s;
          },
          text: X((w) => w("Buzdolabından alınan {Tm} °C sıcaklıktaki {mb} g süt bulunan biberon, {Tw} °C sıcaklıktaki {mw} g su bulunan bir tencereye konuyor. Süt ile su dengeye gelince biberon çıkarılıyor. Tenceredeki suyu yeniden {Tw} °C'ye getirmek için içine 100 °C'de kaç g kaynar su eklenmelidir? Süt için c = 1 cal/g·°C alınız; biberonun ve tencerenin ısı sığası önemsizdir." + N[0],
            "A baby bottle containing {mb} g of milk at {Tm} °C from the fridge is placed in a pot holding {mw} g of water at {Tw} °C. When the milk and the water reach equilibrium, the bottle is taken out. How many grams of boiling water at 100 °C must be added to bring the water in the pot back to {Tw} °C? Take c = 1 cal/g·°C for milk; the heat capacities of the bottle and the pot are negligible." + N[1],
            "Eine Babyflasche mit {mb} g Milch von {Tm} °C aus dem Kühlschrank wird in einen Topf mit {mw} g Wasser von {Tw} °C gestellt. Sobald Milch und Wasser im Gleichgewicht sind, wird die Flasche herausgenommen. Wie viel Gramm siedendes Wasser von 100 °C müssen zugegeben werden, damit das Wasser im Topf wieder {Tw} °C hat? Für Milch gilt c = 1 cal/g·°C; die Wärmekapazitäten von Flasche und Topf sind vernachlässigbar." + N[2])),
          steps: X((w) => [
            w("1. denge (süt + su): {mw}·({Tw} − T<sub>1</sub>) = {mb}·(T<sub>1</sub> − {Tm}) ⇒ T<sub>1</sub> = {T1} °C; biberon çıkınca tencerede {mw} g su {T1} °C'de kalır.", "1st equilibrium (milk + water): {mw}·({Tw} − T<sub>1</sub>) = {mb}·(T<sub>1</sub> − {Tm}) ⇒ T<sub>1</sub> = {T1} °C; after the bottle is removed, {mw} g of water at {T1} °C remain.", "1. Gleichgewicht (Milch + Wasser): {mw}·({Tw} − T<sub>1</sub>) = {mb}·(T<sub>1</sub> − {Tm}) ⇒ T<sub>1</sub> = {T1} °C; ohne Flasche bleiben {mw} g Wasser mit {T1} °C."),
            w("2. denge, son sıcaklık {Tw} °C: m·(100 − {Tw}) = {mw}·({Tw} − {T1}) ⇒ m = {ma} g.", "2nd equilibrium, final temperature {Tw} °C: m·(100 − {Tw}) = {mw}·({Tw} − {T1}) ⇒ m = {ma} g.", "2. Gleichgewicht, Endtemperatur {Tw} °C: m·(100 − {Tw}) = {mw}·({Tw} − {T1}) ⇒ m = {ma} g.")]),
        },
        { // k5 daldırma ısıtıcı suya Q verir, sonra soğuk su eklenir
          vars: { t: { min: 1, max: 6 }, Q: P(12000, 6000, 8000, 10000, 12000, 15000), m: P(200, 300, 200, 400, 300, 300), T0: P(20, 20, 25, 15, 20, 15), m2: P(150, 200, 300, 200, 200, 150), Tc: P(10, 5, 15, 10, 5, 5),
            T1: "T0 + Q / m", T2: "(m * T1 + m2 * Tc) / (m + m2)" },
          where: dist(["T2", ...D.k5]),
          answer: "T2", distractors: D.k5,
          figure: (v, f) => {
            const s = f.svg(340, 190), x = 40, y = 56, w = 96, h = 90;
            s.add(f.isiKap(x, y, w, h, "beher", { sivi: v.m / 500, cls: "liq" }), f.isitici(x + 30, y + h - 30, 24, "daldirma"), f.line(x + 42, y + h - 46, x + 42, y - 4, "ln"), lbl(f, x + 42, y - 12, "Q = " + f.$("Q") + " cal"),
              lbl(f, x + w / 2, 166, FC(f, "su: ", "water: ", "Wasser: ") + f.$("m") + " g, " + f.$("T0") + " °C"),
              f.isiKap(244, 86, 60, 60, "beher", { sivi: v.m2 / 500, cls: "liq" }), lbl(f, 274, 166, f.$("m2") + " g, " + f.$("Tc") + " °C"),
              f.arrow(236, 70, 150, 70, "ln"), lbl(f, 193, 60, FC(f, "sonra", "then", "danach"), "middle", "mut"));
            return s;
          },
          text: X((w) => w("Bir kaptaki {T0} °C sıcaklıktaki {m} g suya daldırılan ısıtıcı, suya toplam {Q} cal ısı verdikten sonra kapatılıp sudan çıkarılıyor. Ardından kaba {Tc} °C sıcaklıkta {m2} g soğuk su ekleniyor. Karışımın denge sıcaklığı kaç °C olur? Kabın ısı sığası önemsizdir." + N[0],
            "An immersion heater placed in {m} g of water at {T0} °C delivers a total of {Q} cal of heat to the water and is then switched off and taken out. Then {m2} g of cold water at {Tc} °C is added to the vessel. What is the equilibrium temperature of the mixture in °C? The heat capacity of the vessel is negligible." + N[1],
            "Ein Tauchsieder in {m} g Wasser von {T0} °C gibt dem Wasser insgesamt {Q} cal Wärme ab und wird dann ausgeschaltet und herausgenommen. Anschließend werden {m2} g kaltes Wasser von {Tc} °C hinzugefügt. Welche Gleichgewichtstemperatur in °C hat die Mischung? Die Wärmekapazität des Gefäßes ist vernachlässigbar." + N[2])),
          steps: X((w) => [
            w("1. ısınma: Q = m·c·ΔT ⇒ ΔT = {Q} / ({m}·1) = {=Q/m} °C, T<sub>1</sub> = {T0} + {=Q/m} = {T1} °C.", "1st heating: Q = m·c·ΔT ⇒ ΔT = {Q} / ({m}·1) = {=Q/m} °C, T<sub>1</sub> = {T0} + {=Q/m} = {T1} °C.", "1. Erwärmung: Q = m·c·ΔT ⇒ ΔT = {Q} / ({m}·1) = {=Q/m} °C, T<sub>1</sub> = {T0} + {=Q/m} = {T1} °C."),
            w("2. denge (karışım): {m}·({T1} − T<sub>2</sub>) = {m2}·(T<sub>2</sub> − {Tc}) ⇒ T<sub>2</sub> = {T2} °C.", "2nd equilibrium (mixing): {m}·({T1} − T<sub>2</sub>) = {m2}·(T<sub>2</sub> − {Tc}) ⇒ T<sub>2</sub> = {T2} °C.", "2. Gleichgewicht (Mischung): {m}·({T1} − T<sub>2</sub>) = {m2}·(T<sub>2</sub> − {Tc}) ⇒ T<sub>2</sub> = {T2} °C.")]),
        },
      ],
    });
  }
})();
