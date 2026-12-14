// FİZİK · kaldırma kuvveti (9. sınıf, zor) — aile-27 (#38): kap tabanındaki cismin sıvı eklenince
// yüzmeye başlaması, iki maddeden oluşan cisimler (alaşım, şamandıra ve kurşun, çivili blok) ve
// sıvı içindeki cismin kabın tabanına uyguladığı kuvvet.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile27.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Kap (x, y üst, w, h) ve içinde sıvı yüksekliği hs (px); tabanda blok (bw × bh px)
  const kapBlok = (f, o) => {
    const s = f.svg(380, 236), x = 90, y = 30, w = 160, h = 180, yb = y + h;
    if (o.hs > 0) s.add(f.rect(x, yb - o.hs, w, o.hs, o.cls || "liq"), f.line(x, yb - o.hs, x + w, yb - o.hs, "liq-edge"));
    if (o.hs2 > 0) s.add(f.rect(x, yb - o.hs - o.hs2, w, o.hs2, "liq2"), f.line(x, yb - o.hs - o.hs2, x + w, yb - o.hs - o.hs2, "liq-edge"));
    s.add(f.polyline([[x, y], [x, yb], [x + w, yb], [x + w, y]], "ln thick"));
    const bx = x + (w - o.bw) / 2 + (o.dx || 0);
    s.add(f.rect(bx, yb - o.bh - (o.lift || 0), o.bw, o.bh, "obj"));
    if (o.yuk) s.add(f.rect(bx + o.bw / 2 - 12, yb - o.bh - 14 - (o.lift || 0), 24, 14, "obj", 2), f.text(bx + o.bw / 2, yb - o.bh - 27 - (o.lift || 0), o.yuk, { halo: true }));
    if (o.H) s.add(f.dashed(bx + o.bw, yb - o.bh - (o.lift || 0), x + w + 14, yb - o.bh - (o.lift || 0)), f.dimV(x + w + 14, yb - o.bh - (o.lift || 0), yb - (o.lift || 0), o.H));
    if (o.h) s.add(f.dimV(x - 10, yb - o.hs, yb, o.h, true));
    if (o.musluk) s.add(f.line(x + 20, 12, x + 20, 22, "thick"), f.line(x + 6, 12, x + 20, 12, "thick"), f.dashed(x + 20, 24, x + 20, yb - (o.hs || 0)));
    if (o.sag) o.sag.forEach((t, i) => s.add(f.text(372, 24 + 20 * i, t, { a: "end" })));
    if (o.dinamo) s.add(f.line(bx + o.bw / 2, 38, bx + o.bw / 2, yb - o.bh - (o.lift || 0)), f.rect(bx + o.bw / 2 - 10, 4, 20, 34, "obj", 3), f.text(bx + o.bw / 2 + 16, 26, o.dinamo, { a: "start", halo: true }));
    if (o.N) s.add(f.arrow(bx + o.bw / 2, yb - 2, bx + o.bw / 2, yb + 18, "acc", 7), f.text(bx + o.bw / 2 + 10, yb + 16, o.N, { a: "start", halo: true }));
    return s;
  };

  // ---------- Aile "kaldirma-yuzmeye-baslama" (9 | kaldirma | zor) ----------
  QB.add({
    id: "fiz9-kaldirma-yuzmeye-baslama-zor", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "kaldirma-yuzmeye-baslama",
    unit: "cm", decimals: 1,
    scenarios: [
      { // k1 yüzmeye başlama derinliği
        vars: { dc: { values: [0.5, 0.6, 0.8] }, H: { values: [10, 15, 20] } },
        answer: "dc * H",
        distractors: ["H", "H / 2", "(1 - dc) * H", "H / dc"],
        figure: (v, f) => kapBlok(f, { hs: 60, bw: 70, bh: 3 * v.H + 40, H: "H = " + f.n(v.H) + " cm", h: "h = ?", musluk: true, sag: ["d = " + f.n(v.dc) + " g/cm³"] }),
        text: X((w) => w("Boş bir akvaryumun tabanında, yüksekliği {H} cm olan, özkütlesi {dc} g/cm³ olan türdeş dik bir tahta prizma duruyor. Akvaryuma yavaş yavaş su dolduruluyor; su prizmanın altına da sızabiliyor. Su derinliği kaç cm olunca prizma tabandan ayrılıp yüzmeye başlar? (Suyun özkütlesi 1 g/cm³)",
          "An upright uniform wooden prism, {H} cm tall with a density of {dc} g/cm³, stands on the bottom of an empty aquarium. Water is slowly poured in and can also seep under the prism. At what water depth, in cm, does the prism leave the bottom and start to float? (Water density 1 g/cm³)",
          "Auf dem Boden eines leeren Aquariums steht ein aufrechtes, homogenes Holzprisma der Höhe {H} cm mit der Dichte {dc} g/cm³. Langsam wird Wasser eingefüllt, das auch unter das Prisma gelangt. Bei welcher Wassertiefe in cm löst es sich vom Boden und beginnt zu schwimmen? (Wasserdichte 1 g/cm³)")),
        steps: X((w) => [
          w("Su derinliği h iken kaldırma kuvveti 1·S·h·g, ağırlık {dc}·S·{H}·g (S: taban alanı).", "At water depth h the buoyant force is 1·S·h·g and the weight is {dc}·S·{H}·g (S: base area).", "Bei der Wassertiefe h ist der Auftrieb 1·S·h·g, das Gewicht {dc}·S·{H}·g (S: Grundfläche)."),
          w("Yüzmeye başlama anında eşitlenirler: h = {dc}·{H} = {=dc*H:1} cm.", "They become equal when it starts to float: h = {dc}·{H} = {=dc*H:1} cm.", "Beim Aufschwimmen sind sie gleich: h = {dc}·{H} = {=dc*H:1} cm.")]),
      },
      { // k2 gereken su hacmi
        vars: { A: { values: [200, 300, 400] }, S: { values: [50, 100] }, H: { values: [10, 20] }, dc: { values: [0.5, 0.6] } },
        answer: "(A - S) * dc * H", unit: "cm³", decimals: 0,
        distractors: ["A * dc * H", "(A - S) * H", "S * dc * H", "(A + S) * dc * H"],
        figure: (v, f) => kapBlok(f, { hs: 60, bw: 60, bh: 4 * v.H + 30, H: "H = " + f.n(v.H) + " cm", musluk: true, sag: [FC(f, "A_{kap}", "A_{cont}", "A_{Gef}") + " = " + f.n(v.A) + " cm²", "S = " + f.n(v.S) + " cm²", "d = " + f.n(v.dc) + " g/cm³", FC(f, "V_{su}", "V_{water}", "V_{Wasser}") + " = ?"] }),
        text: X((w) => w("Taban alanı {A} cm² olan dik kenarlı boş bir kabın tabanında, taban alanı {S} cm², yüksekliği {H} cm ve özkütlesi {dc} g/cm³ olan türdeş dik bir blok duruyor. Kaba su doldurulmaya başlanıyor; su bloğun altına da sızabiliyor. Blok yüzmeye başlayana kadar kaba kaç cm³ su konmuş olur? (Suyun özkütlesi 1 g/cm³)",
          "An upright uniform block with base area {S} cm², height {H} cm and density {dc} g/cm³ stands on the bottom of an empty straight-sided container of base area {A} cm². Water is poured in and can seep under the block. How many cm³ of water have been added when the block starts to float? (Water density 1 g/cm³)",
          "Auf dem Boden eines leeren Gefäßes mit senkrechten Wänden und der Grundfläche {A} cm² steht ein aufrechter homogener Block mit {S} cm² Grundfläche, {H} cm Höhe und der Dichte {dc} g/cm³. Wasser wird eingefüllt und gelangt auch unter den Block. Wie viele cm³ Wasser sind eingefüllt, wenn der Block zu schwimmen beginnt? (Wasserdichte 1 g/cm³)")),
        steps: X((w) => [
          w("Yüzmeye başlama derinliği h = {dc}·{H} = {=dc*H} cm.", "The depth at which it starts to float is h = {dc}·{H} = {=dc*H} cm.", "Aufschwimmtiefe h = {dc}·{H} = {=dc*H} cm."),
          w("Su, bloğun dışında kalan ({A} − {S}) cm²'lik alanı doldurur: V = {=A-S}·{=dc*H} = {=(A-S)*dc*H} cm³.", "The water fills the area outside the block, ({A} − {S}) cm²: V = {=A-S}·{=dc*H} = {=(A-S)*dc*H} cm³.", "Das Wasser füllt die Fläche neben dem Block, ({A} − {S}) cm²: V = {=A-S}·{=dc*H} = {=(A-S)*dc*H} cm³.")]),
      },
      { // k3 üstünde yük olan blok
        vars: { S: { values: [50, 100] }, H: { values: [10, 20] }, dc: { values: [0.4, 0.5] }, m: { values: [100, 200] } },
        where: ["(dc * S * H + m) / S < H"],
        answer: "(dc * S * H + m) / S",
        distractors: ["dc * H", "dc * H + m / 100", "m / S", "(dc * S * H - m) / S"],
        figure: (v, f) => kapBlok(f, { hs: 70, bw: 70, bh: 4 * v.H + 30, yuk: "m = " + f.n(v.m) + " g", H: "H = " + f.n(v.H) + " cm", h: "h = ?", sag: ["S = " + f.n(v.S) + " cm²", "d = " + f.n(v.dc) + " g/cm³"] }),
        text: X((w) => w("Bir kabın tabanında, taban alanı {S} cm², yüksekliği {H} cm ve özkütlesi {dc} g/cm³ olan türdeş dik bir köpük blok duruyor; bloğun üstüne {m} g kütleli küçük bir metal ağırlık konmuştur. Kaba su dolduruluyor ve su bloğun altına da sızabiliyor. Su derinliği kaç cm olduğunda blok ağırlıkla birlikte tabandan ayrılır? (Suyun özkütlesi 1 g/cm³, ağırlığın hacmi önemsiz.)",
          "An upright uniform foam block with base area {S} cm², height {H} cm and density {dc} g/cm³ stands on the bottom of a container, with a small {m} g metal weight on top. Water is poured in and can seep under the block. At what water depth, in cm, does the block together with the weight leave the bottom? (Water density 1 g/cm³, weight's volume negligible.)",
          "Auf dem Boden eines Gefäßes steht ein aufrechter homogener Schaumstoffblock mit {S} cm² Grundfläche, {H} cm Höhe und der Dichte {dc} g/cm³; oben liegt ein kleines Metallgewicht von {m} g. Wasser wird eingefüllt und gelangt auch unter den Block. Bei welcher Wassertiefe in cm hebt der Block mit dem Gewicht vom Boden ab? (Wasserdichte 1 g/cm³, Volumen des Gewichts vernachlässigbar.)")),
        steps: X((w) => [
          w("Toplam kütle: {dc}·{S}·{H} + {m} = {=dc*S*H+m} g.", "Total mass: {dc}·{S}·{H} + {m} = {=dc*S*H+m} g.", "Gesamtmasse: {dc}·{S}·{H} + {m} = {=dc*S*H+m} g."),
          w("Tabandan ayrılma: 1·{S}·h = {=dc*S*H+m} → h = {=(dc*S*H+m)/S:1} cm (bu değer {H} cm'den küçük olduğundan blok tamamen batmadan kalkar).", "Lift-off: 1·{S}·h = {=dc*S*H+m} → h = {=(dc*S*H+m)/S:1} cm (smaller than {H} cm, so it lifts before being covered).", "Abheben: 1·{S}·h = {=dc*S*H+m} → h = {=(dc*S*H+m)/S:1} cm (kleiner als {H} cm, es hebt also vor dem Untertauchen ab).")]),
      },
      { // k4 kalkma derinliğinden özkütle
        vars: { h: { values: [6, 8, 9, 12] }, H: { values: [10, 15, 20] } },
        where: ["h < H", tieYok("h / H", 100)],
        answer: "h / H", unit: "g/cm³", decimals: 2,
        distractors: ["H / h", "1 - h / H", "h / (H + h)", "(H - h) / H"],
        figure: (v, f) => kapBlok(f, { hs: 6 * v.h, bw: 64, bh: 6 * v.H + 10, lift: 2, H: "H = " + f.n(v.H) + " cm", h: "h = " + f.n(v.h) + " cm", sag: ["d = ?"] }),
        text: X((w) => w("Bir deneyde, yüksekliği {H} cm olan türdeş dik bir tahta silindir boş bir behere konuyor ve behere su ekleniyor (su silindirin altına da sızabiliyor). Su derinliği {h} cm'ye ulaştığında silindirin tabandan ayrılıp yüzmeye başladığı görülüyor. Tahtanın özkütlesi kaç g/cm³'tür? (Suyun özkütlesi 1 g/cm³)",
          "In an experiment, an upright uniform wooden cylinder of height {H} cm is placed in an empty beaker and water is added (it can seep under the cylinder). When the water depth reaches {h} cm, the cylinder is seen to leave the bottom and start floating. What is the density of the wood, in g/cm³? (Water density 1 g/cm³)",
          "Bei einem Versuch wird ein aufrechter homogener Holzzylinder der Höhe {H} cm in ein leeres Becherglas gestellt und Wasser zugegeben (es gelangt auch unter den Zylinder). Bei {h} cm Wassertiefe löst sich der Zylinder vom Boden und schwimmt. Wie groß ist die Dichte des Holzes in g/cm³? (Wasserdichte 1 g/cm³)")),
        steps: X((w) => [
          w("Kalkma anında: 1·S·{h}·g = d·S·{H}·g.", "At lift-off: 1·S·{h}·g = d·S·{H}·g.", "Beim Abheben: 1·S·{h}·g = d·S·{H}·g."),
          w("d = {h}/{H} = {=h/H:2} g/cm³.", "d = {h}/{H} = {=h/H:2} g/cm³.", "d = {h}/{H} = {=h/H:2} g/cm³.")]),
      },
      { // k5 sabit debiyle doldurma süresi
        vars: { A: { values: [300, 400, 500] }, H: { values: [10, 20] }, dc: { values: [0.6, 0.75] }, Q: { values: [20, 25, 50] } },
        where: [tieYok("(A - 100) * dc * H / Q", 1)],
        answer: "(A - 100) * dc * H / Q", unit: "s", decimals: 0,
        distractors: ["A * dc * H / Q", "(A - 100) * H / Q", "100 * dc * H / Q", "(A - 100) * dc * H * Q / 1000"],
        figure: (v, f) => kapBlok(f, { hs: 50, bw: 60, bh: 4 * v.H + 30, H: "H = " + f.n(v.H) + " cm", musluk: true, sag: [FC(f, "A_{kap}", "A_{cont}", "A_{Gef}") + " = " + f.n(v.A) + " cm²", FC(f, "blok: 100 cm²", "block: 100 cm²", "Block: 100 cm²"), "d = " + f.n(v.dc) + " g/cm³", FC(f, "debi: ", "flow: ", "Zufluss: ") + v.Q + " cm³/s"] }),
        text: X((w) => w("Taban alanı {A} cm² olan dik kenarlı boş bir tankın tabanında, taban alanı 100 cm², yüksekliği {H} cm ve özkütlesi {dc} g/cm³ olan türdeş dik bir tahta blok duruyor. Bir musluk tanka saniyede {Q} cm³ su akıtıyor; su bloğun altına da sızabiliyor. Musluk açıldıktan kaç s sonra blok yüzmeye başlar? (Suyun özkütlesi 1 g/cm³)",
          "An upright uniform wooden block with base area 100 cm², height {H} cm and density {dc} g/cm³ stands on the bottom of an empty straight-sided tank of base area {A} cm². A tap pours {Q} cm³ of water per second into the tank; the water can seep under the block. How many seconds after the tap is opened does the block start to float? (Water density 1 g/cm³)",
          "Auf dem Boden eines leeren Tanks mit senkrechten Wänden und der Grundfläche {A} cm² steht ein aufrechter homogener Holzblock mit 100 cm² Grundfläche, {H} cm Höhe und der Dichte {dc} g/cm³. Ein Hahn füllt {Q} cm³ Wasser pro Sekunde ein; es gelangt auch unter den Block. Wie viele Sekunden nach dem Öffnen beginnt der Block zu schwimmen? (Wasserdichte 1 g/cm³)")),
        steps: X((w) => [
          w("Yüzmeye başlama derinliği h = {dc}·{H} = {=dc*H} cm; gereken su ({A} − 100)·{=dc*H} = {=(A-100)*dc*H} cm³.", "Floating starts at depth h = {dc}·{H} = {=dc*H} cm; water needed ({A} − 100)·{=dc*H} = {=(A-100)*dc*H} cm³.", "Aufschwimmtiefe h = {dc}·{H} = {=dc*H} cm; benötigtes Wasser ({A} − 100)·{=dc*H} = {=(A-100)*dc*H} cm³."),
          w("t = {=(A-100)*dc*H}/{Q} ≈ {=(A-100)*dc*H/Q:0} s.", "t = {=(A-100)*dc*H}/{Q} ≈ {=(A-100)*dc*H/Q:0} s.", "t = {=(A-100)*dc*H}/{Q} ≈ {=(A-100)*dc*H/Q:0} s.")]),
      },
    ],
  });

  // ---------- Aile "kaldirma-iki-maddeli-cisim" (9 | kaldirma | zor) ----------
  QB.add({
    id: "fiz9-kaldirma-iki-maddeli-cisim-zor", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "kaldirma-iki-maddeli-cisim",
    unit: "g", decimals: 0,
    scenarios: [
      { // k1 altın–gümüş süs: dinamometre
        vars: { ma: { values: [200, 400, 600] }, ms: { values: [200, 300, 400] }, G: "(ma + ms) / 100", G2: "round(100 * ((ma + ms) / 100 - (ma / 20 + ms / 10) / 100)) / 100" },
        answer: "ma",
        distractors: ["ms", "(ma + ms) / 2", "ma + ms", "2 * ms"],
        figure: (v, f) => {
          const s = kapBlok(f, { hs: 120, bw: 50, bh: 40, lift: 50, dinamo: f.n(v.G2) + " N", sag: [FC(f, "havada: ", "in air: ", "in Luft: ") + f.n(v.G) + " N"] });
          s.add(f.text(372, 228, FC(f, "altın 20, gümüş 10 g/cm³", "gold 20, silver 10 g/cm³", "Gold 20, Silber 10 g/cm³"), { a: "end", cls: "mut" }));
          return s;
        },
        text: X((w) => w("Altın ve gümüşten yapılmış bir taç dinamometreye asıldığında havada {G} N, suya tamamen daldırıldığında {G2} N gösteriyor. Hesap kolaylığı için altının özkütlesini 20 g/cm³, gümüşün özkütlesini 10 g/cm³ alınız. Taçtaki altının kütlesi kaç g'dır? (Suyun özkütlesi 1 g/cm³, g = 10 N/kg; taçta boşluk yoktur.)",
          "A crown made of gold and silver reads {G} N on a spring scale in air and {G2} N when fully immersed in water. For easy calculation take the density of gold as 20 g/cm³ and of silver as 10 g/cm³. What is the mass of gold in the crown, in g? (Water density 1 g/cm³, g = 10 N/kg; the crown has no cavities.)",
          "Eine Krone aus Gold und Silber zeigt am Federkraftmesser in Luft {G} N und ganz in Wasser getaucht {G2} N. Zur Vereinfachung: Gold 20 g/cm³, Silber 10 g/cm³. Welche Masse an Gold enthält sie, in g? (Wasserdichte 1 g/cm³, g = 10 N/kg; keine Hohlräume.)")),
        steps: X((w) => [
          w("Kütle: {G}/10 kg = {=ma+ms} g. Kaldırma kuvveti {G} − {G2} = {=(ma/20+ms/10)/100:2} N → hacim {=ma/20+ms/10} cm³.", "Mass: {G}/10 kg = {=ma+ms} g. Buoyant force {G} − {G2} = {=(ma/20+ms/10)/100:2} N → volume {=ma/20+ms/10} cm³.", "Masse: {G}/10 kg = {=ma+ms} g. Auftrieb {G} − {G2} = {=(ma/20+ms/10)/100:2} N → Volumen {=ma/20+ms/10} cm³."),
          w("m_a/20 + ({=ma+ms} − m_a)/10 = {=ma/20+ms/10} → m_a = {ma} g.", "m_g/20 + ({=ma+ms} − m_g)/10 = {=ma/20+ms/10} → m_g = {ma} g.", "m_G/20 + ({=ma+ms} − m_G)/10 = {=ma/20+ms/10} → m_G = {ma} g.")]),
      },
      { // k2 mantar şamandıra ve kurşun: askıda kalma
        vars: { mc: { values: [2, 4, 5, 6] } },
        answer: "3.3 * mc", decimals: 1,
        distractors: ["3 * mc", "mc / 0.25", "4 * mc", "mc * 11 / 4"],
        figure: (v, f) => {
          const s = f.svg(330, 220); s.add(f.rect(10, 30, 310, 180, "liq"), f.line(10, 30, 320, 30, "liq-edge"));
          s.add(f.rect(150, 70, 24, 40, "obj", 10), f.line(162, 110, 162, 150), f.circle(162, 156, 7, "obj"), f.text(182, 92, FC(f, "mantar: ", "cork: ", "Kork: ") + f.n(v.mc) + " g", { a: "start", halo: true }), f.text(176, 160, FC(f, "kurşun: m = ?", "lead: m = ?", "Blei: m = ?"), { a: "start", halo: true }),
            f.text(20, 200, FC(f, "mantar 0,25 · kurşun 11 g/cm³", "cork 0.25 · lead 11 g/cm³", "Kork 0,25 · Blei 11 g/cm³"), { a: "start", cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir balıkçı, kütlesi {mc} g olan mantar bir şamandıranın altına kurşun bir ağırlık bağlıyor ve sistemin suyun içinde tamamen batık olarak askıda kalmasını istiyor. Mantarın özkütlesi 0,25 g/cm³, kurşunun özkütlesi 11 g/cm³, suyun özkütlesi 1 g/cm³ olduğuna göre kurşunun kütlesi kaç g olmalıdır? (İpin kütlesi ve hacmi önemsiz.)",
          "An angler ties a lead weight under a cork float of mass {mc} g and wants the system to stay fully submerged and suspended in water. With cork density 0.25 g/cm³, lead density 11 g/cm³ and water density 1 g/cm³, what must the mass of the lead be, in g? (The line's mass and volume are negligible.)",
          "Ein Angler bindet ein Bleigewicht unter einen Korkschwimmer der Masse {mc} g; das System soll ganz untergetaucht im Wasser schweben. Kork 0,25 g/cm³, Blei 11 g/cm³, Wasser 1 g/cm³: Welche Masse in g muss das Blei haben? (Masse und Volumen der Schnur vernachlässigbar.)")),
        steps: X((w) => [
          w("Askıda kalma: toplam kütle = yerinden oynatılan suyun kütlesi → {mc} + m = 1·({mc}/0,25 + m/11).", "Suspension: total mass = displaced water mass → {mc} + m = 1·({mc}/0.25 + m/11).", "Schweben: Gesamtmasse = verdrängte Wassermasse → {mc} + m = 1·({mc}/0,25 + m/11)."),
          w("m·(1 − 1/11) = {=4*mc} − {mc} = {=3*mc} → m = {=3*mc}·11/10 = {=3.3*mc:1} g.", "m·(1 − 1/11) = {=4*mc} − {mc} = {=3*mc} → m = {=3*mc}·11/10 = {=3.3*mc:1} g.", "m·(1 − 1/11) = {=4*mc} − {mc} = {=3*mc} → m = {=3*mc}·11/10 = {=3.3*mc:1} g.")]),
      },
      { // k3 çivi çakılan tahta: batması için en az çivi sayısı
        vars: { Vw: { values: [100, 140, 200, 250] }, mn: { values: [4, 5, 8] } },
        where: ["abs(0.4 * Vw / (0.875 * mn) - round(0.4 * Vw / (0.875 * mn))) > 0.000001"],
        answer: "ceil(0.4 * Vw / (0.875 * mn))", unit: "", decimals: 0,
        distractors: ["floor(0.4 * Vw / (0.875 * mn))", "ceil(0.4 * Vw / mn)", "ceil(0.6 * Vw / mn)", "ceil(Vw / (8 * mn))"],
        figure: (v, f) => {
          const s = f.svg(330, 200); s.add(f.rect(10, 80, 310, 110, "liq"), f.line(10, 80, 320, 80, "liq-edge"), f.rect(100, 64, 130, 30, "obj", 2));
          for (let i = 0; i < 4; i++) s.add(f.line(120 + i * 28, 56, 120 + i * 28, 70, "thick"), f.line(115 + i * 28, 56, 125 + i * 28, 56, "thick"));
          s.add(f.text(320, 24, FC(f, "tahta: ", "wood: ", "Holz: ") + v.Vw + " cm³, 0,6 g/cm³", { a: "end" }), f.text(320, 44, FC(f, "çivi: ", "nail: ", "Nagel: ") + v.mn + " g, 8 g/cm³", { a: "end" }), f.text(165, 140, "n = ?", { halo: true }));
          return s;
        },
        text: X((w) => w("Hacmi {Vw} cm³, özkütlesi 0,6 g/cm³ olan bir tahta parçası suda yüzüyor. Tahtaya, her birinin kütlesi {mn} g ve özkütlesi 8 g/cm³ olan çelik çiviler tamamen içine girecek biçimde çakılıyor. Tahtanın suda batması için en az kaç çivi çakılmalıdır? (Suyun özkütlesi 1 g/cm³; çivi çakılınca tahtanın hacmi çivinin hacmi kadar artar.)",
          "A piece of wood of volume {Vw} cm³ and density 0.6 g/cm³ floats in water. Steel nails, each of mass {mn} g and density 8 g/cm³, are driven completely into it. At least how many nails must be driven in for the wood to sink? (Water density 1 g/cm³; each nail adds its own volume to the piece.)",
          "Ein Holzstück mit {Vw} cm³ und 0,6 g/cm³ schwimmt im Wasser. Stahlnägel mit je {mn} g und 8 g/cm³ werden vollständig hineingeschlagen. Wie viele Nägel sind mindestens nötig, damit das Holz sinkt? (Wasserdichte 1 g/cm³; jeder Nagel vergrößert das Volumen um sein eigenes Volumen.)")),
        steps: X((w) => [
          w("Tamamen batıkken tahta {=0.4*Vw} g'lık fazla kaldırma sağlar; her çivi {mn} − {mn}/8 = {=0.875*mn} g'lık fazla ağırlık ekler.", "Fully submerged, the wood gives {=0.4*Vw} g of extra lift; each nail adds {mn} − {mn}/8 = {=0.875*mn} g of extra weight.", "Ganz eingetaucht liefert das Holz {=0.4*Vw} g Überschussauftrieb; jeder Nagel bringt {mn} − {mn}/8 = {=0.875*mn} g Übergewicht."),
          w("n > {=0.4*Vw}/{=0.875*mn} ≈ {=0.4*Vw/(0.875*mn):2} → en az {=ceil(0.4*Vw/(0.875*mn))} çivi.", "n > {=0.4*Vw}/{=0.875*mn} ≈ {=0.4*Vw/(0.875*mn):2} → at least {=ceil(0.4*Vw/(0.875*mn))} nails.", "n > {=0.4*Vw}/{=0.875*mn} ≈ {=0.4*Vw/(0.875*mn):2} → mindestens {=ceil(0.4*Vw/(0.875*mn))} Nägel.")]),
      },
      { // k4 taşırma kabıyla bakır–alüminyum alaşımı
        vars: { mcu: { values: [90, 180, 270] }, mal: { values: [30, 60, 90] }, M: "mcu + mal", V: "mcu / 9 + mal / 3" },
        answer: "mcu",
        distractors: ["mal", "M / 2", "M - V", "9 * V"],
        figure: (v, f) => {
          const s = kapBlok(f, { hs: 150, bw: 44, bh: 36, sag: ["M = " + f.n(v.M) + " g", FC(f, "taşan: ", "overflow: ", "Überlauf: ") + f.n(v.V) + " cm³", FC(f, "m_{bakır} = ?", "m_{Cu} = ?", "m_{Cu} = ?")] });
          s.add(f.line(250, 60, 286, 60, "thick"), f.rect(286, 150, 46, 60, "liq"), f.polyline([[286, 120], [286, 210], [332, 210], [332, 120]], "ln"), f.text(309, 228, FC(f, "bakır 9, alüm. 3", "copper 9, alum. 3", "Kupfer 9, Alu 3"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bakır ve alüminyumdan oluşan, kütlesi {M} g olan içi dolu bir alaşım parçası, ağzına kadar su dolu bir taşırma kabına bırakılıyor; parça batıyor ve kaptan {V} cm³ su taşıyor. Bakırın özkütlesi 9 g/cm³, alüminyumun 3 g/cm³ alınırsa parçadaki bakırın kütlesi kaç g'dır? (Karışınca hacim değişmez.)",
          "A solid alloy piece of copper and aluminium with mass {M} g is dropped into an overflow can filled to the brim with water; it sinks and {V} cm³ of water overflows. Taking copper as 9 g/cm³ and aluminium as 3 g/cm³, what is the mass of copper in the piece, in g? (Volumes simply add.)",
          "Ein massives Legierungsstück aus Kupfer und Aluminium mit {M} g wird in ein randvolles Überlaufgefäß gelegt; es sinkt, und {V} cm³ Wasser laufen über. Mit Kupfer 9 g/cm³ und Aluminium 3 g/cm³: Welche Masse an Kupfer enthält das Stück, in g? (Volumina addieren sich.)")),
        steps: X((w) => [
          w("Parçanın hacmi taşan suya eşittir: m_b/9 + ({M} − m_b)/3 = {V}.", "The piece's volume equals the overflow: m_c/9 + ({M} − m_c)/3 = {V}.", "Das Volumen ist gleich dem Überlauf: m_K/9 + ({M} − m_K)/3 = {V}."),
          w("{=M/3} − {V} = m_b·(1/3 − 1/9) → m_b = {mcu} g.", "{=M/3} − {V} = m_c·(1/3 − 1/9) → m_c = {mcu} g.", "{=M/3} − {V} = m_K·(1/3 − 1/9) → m_K = {mcu} g.")]),
      },
      { // k5 can yeleği: askıda kalmak için en az köpük hacmi
        vars: { M: { values: [26, 39, 52, 65] } },
        answer: "M * (1 - 1 / 1.04) / 0.9", unit: "L", decimals: 2,
        distractors: ["M * (1 - 1 / 1.04)", "M / 1.04", "M * 0.04", "M * (1 - 1 / 1.04) / 0.1"],
        figure: (v, f) => {
          const s = f.svg(330, 220); s.add(f.rect(10, 30, 310, 180, "liq"), f.line(10, 30, 320, 30, "liq-edge"), f.kisi(160, 190, 110, 1), f.rect(144, 106, 32, 36, "acc", 4));
          s.add(f.text(320, 60, "M = " + f.n(v.M) + " kg", { a: "end", halo: true }), f.text(320, 80, FC(f, "vücut: 1,04 kg/L", "body: 1.04 kg/L", "Körper: 1,04 kg/L"), { a: "end", halo: true }), f.text(320, 100, FC(f, "köpük: 0,1 kg/L", "foam: 0.1 kg/L", "Schaum: 0,1 kg/L"), { a: "end", halo: true }), f.text(110, 120, "V = ?", { a: "end", halo: true }));
          return s;
        },
        text: X((w) => w("Kütlesi {M} kg ve vücudunun ortalama özkütlesi 1,04 kg/L olan bir çocuk için yüzme havuzunda kullanılacak bir can yeleği tasarlanıyor. Yelekteki köpüğün özkütlesi 0,1 kg/L'dir. Çocuğun yelekle birlikte suyun içinde tamamen batık olarak askıda kalabilmesi için yelekte en az kaç L köpük bulunmalıdır? (Suyun özkütlesi 1 kg/L; yeleğin kumaş kütlesi önemsiz.)",
          "A swim vest is designed for a child of mass {M} kg whose body has an average density of 1.04 kg/L. The foam in the vest has a density of 0.1 kg/L. At least how many litres of foam must the vest contain so that the child with the vest can stay fully submerged and suspended in pool water? (Water density 1 kg/L; the fabric's mass is negligible.)",
          "Für ein Kind mit {M} kg und einer mittleren Körperdichte von 1,04 kg/L wird eine Schwimmweste entworfen. Der Schaum hat die Dichte 0,1 kg/L. Wie viele Liter Schaum muss die Weste mindestens enthalten, damit das Kind mit Weste ganz untergetaucht im Beckenwasser schweben kann? (Wasserdichte 1 kg/L; Stoffmasse vernachlässigbar.)")),
        steps: X((w) => [
          w("Askıda kalma: {M} + 0,1·V = 1·({M}/1,04 + V).", "Suspension: {M} + 0.1·V = 1·({M}/1.04 + V).", "Schweben: {M} + 0,1·V = 1·({M}/1,04 + V)."),
          w("0,9·V = {M} − {=M/1.04:2} → V ≈ {=M*(1-1/1.04)/0.9:2} L.", "0.9·V = {M} − {=M/1.04:2} → V ≈ {=M*(1-1/1.04)/0.9:2} L.", "0,9·V = {M} − {=M/1.04:2} → V ≈ {=M*(1-1/1.04)/0.9:2} L.")]),
      },
    ],
  });

  // ---------- Aile "kaldirma-taban-tepki" (9 | kaldirma | zor) ----------
  QB.add({
    id: "fiz9-kaldirma-taban-tepki-zor", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "kaldirma-taban-tepki",
    unit: "N", decimals: 2,
    scenarios: [
      { // k1 tamamen batık küp
        vars: { a: { values: [4, 5, 10] }, dc: { values: [2.7, 7.8, 8.9] } },
        where: [tieYok("(dc - 1) * a * a * a / 100", 100)],
        answer: "(dc - 1) * a * a * a / 100",
        distractors: ["dc * a * a * a / 100", "a * a * a / 100", "(dc + 1) * a * a * a / 100", "(dc - 1) * a * a / 100"],
        figure: (v, f) => kapBlok(f, { hs: 140, bw: 6 * v.a + 20, bh: 6 * v.a + 20, H: "a = " + f.n(v.a) + " cm", N: "N = ?", sag: ["d = " + f.n(v.dc) + " g/cm³"] }),
        text: X((w) => w("Bir kenarı {a} cm olan, özkütlesi {dc} g/cm³ olan türdeş metal bir küp, su dolu bir akvaryumun tabanında tamamen suyun içinde duruyor (su küpün altına da sızabiliyor). Küpün akvaryumun tabanına uyguladığı kuvvet kaç N'dur? (Suyun özkütlesi 1 g/cm³, g = 10 N/kg)",
          "A uniform metal cube with edge {a} cm and density {dc} g/cm³ rests fully under water on the bottom of an aquarium (water can seep beneath it). What force does the cube exert on the bottom of the aquarium, in N? (Water density 1 g/cm³, g = 10 N/kg)",
          "Ein homogener Metallwürfel mit der Kantenlänge {a} cm und der Dichte {dc} g/cm³ liegt ganz unter Wasser auf dem Boden eines Aquariums (Wasser gelangt auch darunter). Welche Kraft übt er auf den Boden aus, in N? (Wasserdichte 1 g/cm³, g = 10 N/kg)")),
        steps: X((w) => [
          w("V = {a}³ = {=a*a*a} cm³; G = {dc}·{=a*a*a}·10/1000 = {=dc*a*a*a/100:2} N, F_k = {=a*a*a/100:2} N.", "V = {a}³ = {=a*a*a} cm³; G = {dc}·{=a*a*a}·10/1000 = {=dc*a*a*a/100:2} N, F_b = {=a*a*a/100:2} N.", "V = {a}³ = {=a*a*a} cm³; G = {dc}·{=a*a*a}·10/1000 = {=dc*a*a*a/100:2} N, F_A = {=a*a*a/100:2} N."),
          w("Denge: N = G − F_k = {=(dc-1)*a*a*a/100:2} N.", "Equilibrium: N = G − F_b = {=(dc-1)*a*a*a/100:2} N.", "Gleichgewicht: N = G − F_A = {=(dc-1)*a*a*a/100:2} N.")]),
      },
      { // k2 kısmen batık beton blok
        vars: { h: { values: [2, 4, 6, 8] }, dc: { values: [2, 2.5] } },
        answer: "(dc * 1000 - 100 * h) / 100", decimals: 1,
        distractors: ["dc * 1000 / 100", "(dc * 1000 - 1000) / 100", "100 * h / 100", "(dc * 1000 + 100 * h) / 100"],
        figure: (v, f) => kapBlok(f, { hs: 12 * v.h + 2, bw: 120, bh: 122, H: "10 cm", h: "h = " + f.n(v.h) + " cm", N: "N = ?", sag: ["d = " + f.n(v.dc) + " g/cm³"] }),
        text: X((w) => w("Bir kenarı 10 cm, özkütlesi {dc} g/cm³ olan türdeş beton bir küp bir kabın tabanında duruyor. Kaba, derinliği {h} cm olacak kadar su konuyor ve su küpün altına da sızıyor. Küpün kabın tabanına uyguladığı kuvvet kaç N olur? (Suyun özkütlesi 1 g/cm³, g = 10 N/kg)",
          "A uniform concrete cube with edge 10 cm and density {dc} g/cm³ stands on the bottom of a container. Water is added to a depth of {h} cm and seeps under the cube. What force does the cube exert on the bottom of the container, in N? (Water density 1 g/cm³, g = 10 N/kg)",
          "Ein homogener Betonwürfel mit 10 cm Kantenlänge und der Dichte {dc} g/cm³ steht auf dem Boden eines Gefäßes. Es wird Wasser bis {h} cm Tiefe eingefüllt, das auch unter den Würfel gelangt. Welche Kraft in N übt der Würfel auf den Boden aus? (Wasserdichte 1 g/cm³, g = 10 N/kg)")),
        steps: X((w) => [
          w("G = {dc}·1000·10/1000 = {=dc*10} N. Batık hacim 100·{h} = {=100*h} cm³ → F_k = {=h} N.", "G = {dc}·1000·10/1000 = {=dc*10} N. Submerged volume 100·{h} = {=100*h} cm³ → F_b = {=h} N.", "G = {dc}·1000·10/1000 = {=dc*10} N. Eingetauchtes Volumen 100·{h} = {=100*h} cm³ → F_A = {=h} N."),
          w("N = {=dc*10} − {h} = {=(dc*1000-100*h)/100:1} N.", "N = {=dc*10} − {h} = {=(dc*1000-100*h)/100:1} N.", "N = {=dc*10} − {h} = {=(dc*1000-100*h)/100:1} N.")]),
      },
      { // k3 dinamometreye asılı, tabana değen cisim (yağda)
        vars: { G: { values: [12, 15, 20] }, V: { values: [400, 500, 600] }, T: { values: [4, 6, 8] } },
        where: ["G - 0.8 * V / 100 - T > 0"],
        answer: "G - 0.8 * V / 100 - T", decimals: 1,
        distractors: ["G - T", "G - V / 100 - T", "G - 0.8 * V / 100", "G + 0.8 * V / 100 - T"],
        figure: (v, f) => kapBlok(f, { cls: "liq2", hs: 140, bw: 70, bh: 50, dinamo: "T = " + f.n(v.T) + " N", N: "N = ?", sag: ["G = " + f.n(v.G) + " N", "V = " + f.n(v.V) + " cm³", FC(f, "yağ: 0,8 g/cm³", "oil: 0.8 g/cm³", "Öl: 0,8 g/cm³")] }),
        text: X((w) => w("Ağırlığı {G} N, hacmi {V} cm³ olan bir taş bir dinamometreye asılıp özkütlesi 0,8 g/cm³ olan yağın içine tamamen daldırılıyor ve kabın tabanına değene kadar indiriliyor. Bu durumda dinamometre {T} N gösteriyor. Taşın kabın tabanına uyguladığı kuvvet kaç N'dur? (g = 10 N/kg)",
          "A stone of weight {G} N and volume {V} cm³ hangs from a spring scale, is fully immersed in oil of density 0.8 g/cm³ and lowered until it touches the bottom of the container. The scale now reads {T} N. What force does the stone exert on the container's bottom, in N? (g = 10 N/kg)",
          "Ein Stein mit {G} N Gewicht und {V} cm³ Volumen hängt an einem Federkraftmesser, wird ganz in Öl der Dichte 0,8 g/cm³ getaucht und bis auf den Gefäßboden abgesenkt. Der Kraftmesser zeigt nun {T} N. Welche Kraft übt der Stein auf den Boden aus, in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("F_k = 0,8·{V}·10/1000 = {=0.8*V/100:1} N.", "F_b = 0.8·{V}·10/1000 = {=0.8*V/100:1} N.", "F_A = 0,8·{V}·10/1000 = {=0.8*V/100:1} N."),
          w("Yukarı kuvvetler toplamı ağırlığa eşit: T + F_k + N = G → N = {G} − {=0.8*V/100:1} − {T} = {=G-0.8*V/100-T:1} N.", "Upward forces balance the weight: T + F_b + N = G → N = {G} − {=0.8*V/100:1} − {T} = {=G-0.8*V/100-T:1} N.", "Die Aufwärtskräfte gleichen das Gewicht aus: T + F_A + N = G → N = {G} − {=0.8*V/100:1} − {T} = {=G-0.8*V/100-T:1} N.")]),
      },
      { // k4 altta su, üstte yağ: tabandaki küp
        vars: { hw: { values: [2, 4, 6, 8] }, dc: { values: [1.5, 2, 3] } },
        answer: "dc * 10 - hw - 0.8 * (10 - hw)", decimals: 1,
        distractors: ["dc * 10 - 10", "dc * 10 - 8", "dc * 10 - hw", "dc * 10 - 0.8 * hw - (10 - hw)"],
        figure: (v, f) => kapBlok(f, { hs: 12 * v.hw + 2, hs2: 160 - 12 * v.hw - 2, bw: 120, bh: 122, H: "10 cm", h: FC(f, "su: ", "water: ", "Wasser: ") + v.hw + " cm", N: "N = ?", sag: ["d = " + f.n(v.dc) + " g/cm³", FC(f, "yağ 0,8 · su 1", "oil 0.8 · water 1", "Öl 0,8 · Wasser 1")] }),
        text: X((w) => w("Bir kenarı 10 cm, özkütlesi {dc} g/cm³ olan türdeş bir küp bir kabın tabanında duruyor. Kaba önce derinliği {hw} cm olacak kadar su, ardından küpün üstünü tamamen örtecek kadar özkütlesi 0,8 g/cm³ olan yağ konuyor; sıvılar karışmıyor ve su küpün altına da sızıyor. Küpün kabın tabanına uyguladığı kuvvet kaç N olur? (g = 10 N/kg)",
          "A uniform cube with edge 10 cm and density {dc} g/cm³ stands on the bottom of a container. Water is added to a depth of {hw} cm, then oil of density 0.8 g/cm³ until the cube is completely covered; the liquids do not mix and water seeps under the cube. What force does the cube exert on the container's bottom, in N? (g = 10 N/kg)",
          "Ein homogener Würfel mit 10 cm Kante und der Dichte {dc} g/cm³ steht auf dem Boden eines Gefäßes. Erst wird Wasser bis {hw} cm Tiefe eingefüllt, dann Öl der Dichte 0,8 g/cm³, bis der Würfel ganz bedeckt ist; die Flüssigkeiten mischen sich nicht, und Wasser gelangt unter den Würfel. Welche Kraft in N übt der Würfel auf den Boden aus? (g = 10 N/kg)")),
        steps: X((w) => [
          w("G = {dc}·1000·10/1000 = {=dc*10} N. Suda kalan hacim 100·{hw} cm³ → {hw} N; yağda kalan hacim 100·{=10-hw} cm³ → 0,8·{=10-hw} = {=0.8*(10-hw):1} N kaldırma kuvveti.", "G = {dc}·1000·10/1000 = {=dc*10} N. Volume in water 100·{hw} cm³ → {hw} N; volume in oil 100·{=10-hw} cm³ → 0.8·{=10-hw} = {=0.8*(10-hw):1} N of buoyant force.", "G = {dc}·1000·10/1000 = {=dc*10} N. Volumen im Wasser 100·{hw} cm³ → {hw} N; im Öl 100·{=10-hw} cm³ → 0,8·{=10-hw} = {=0.8*(10-hw):1} N Auftrieb."),
          w("N = G − F_k = {=dc*10} − {hw} − {=0.8*(10-hw):1} = {=dc*10-hw-0.8*(10-hw):1} N.", "N = G − F_b = {=dc*10} − {hw} − {=0.8*(10-hw):1} = {=dc*10-hw-0.8*(10-hw):1} N.", "N = G − F_A = {=dc*10} − {hw} − {=0.8*(10-hw):1} = {=dc*10-hw-0.8*(10-hw):1} N.")]),
      },
      { // k5 sudaki tepki kuvvetinin havadakine oranı
        vars: { dc: { values: [2.5, 4, 5, 8] } },
        answer: "100 * (dc - 1) / dc", unit: "%", decimals: 1,
        distractors: ["100 / dc", "100 * (dc - 1)", "100 * dc / (dc + 1)", "100 - 100 * (dc - 1) / dc"],
        figure: (v, f) => {
          const s = f.svg(330, 244);
          s.add(f.text(165, 20, FC(f, "taş: ", "stone: ", "Stein: ") + f.n(v.dc) + " g/cm³ · N₂/N₁ = ?", { halo: true }));
          [[20, 0], [175, 1]].forEach(([x0, dolu]) => {
            const yb = 210, w = 135, x = x0;
            if (dolu) s.add(f.rect(x, 90, w, yb - 90, "liq"), f.line(x, 90, x + w, 90, "liq-edge"));
            s.add(f.polyline([[x, 50], [x, yb], [x + w, yb], [x + w, 50]], "ln thick"), f.poly([[x + 40, yb], [x + 52, yb - 34], [x + 82, yb - 40], [x + 98, yb]], "obj"),
              f.text(x + w / 2, 44, dolu ? FC(f, "su dolu", "with water", "mit Wasser") : FC(f, "boş", "empty", "leer"), { cls: "mut" }),
              f.arrow(x + 69, yb + 2, x + 69, yb + 18, "acc", 7), f.text(x + 80, yb + 16, dolu ? "N₂" : "N₁", { a: "start", halo: true }));
          });
          return s;
        },
        text: X((w) => w("Özkütlesi {dc} g/cm³ olan bir taş boş bir kabın tabanında dururken tabana N₁ kuvveti uyguluyor. Kaba, taşın üstünü tamamen örtecek kadar su konunca (su taşın altına da sızıyor) taşın tabana uyguladığı kuvvet N₂ oluyor. N₂, N₁'in yüzde kaçıdır? (Suyun özkütlesi 1 g/cm³)",
          "A stone of density {dc} g/cm³ rests on the bottom of an empty container and pushes on the bottom with force N₁. When water is added until the stone is completely covered (water seeps beneath it), the force becomes N₂. N₂ is what percentage of N₁? (Water density 1 g/cm³)",
          "Ein Stein der Dichte {dc} g/cm³ liegt auf dem Boden eines leeren Gefäßes und drückt mit N₁ auf den Boden. Wird Wasser eingefüllt, bis der Stein ganz bedeckt ist (es gelangt auch darunter), wird die Kraft N₂. Wie viel Prozent von N₁ ist N₂? (Wasserdichte 1 g/cm³)")),
        steps: X((w) => [
          w("Boş kapta N₁ = G = {dc}·V·g. Suda N₂ = G − F_k = ({dc} − 1)·V·g.", "In the empty container N₁ = G = {dc}·V·g. In water N₂ = G − F_b = ({dc} − 1)·V·g.", "Im leeren Gefäß N₁ = G = {dc}·V·g. Im Wasser N₂ = G − F_A = ({dc} − 1)·V·g."),
          w("N₂/N₁ = {=dc-1}/{dc} → %{=100*(dc-1)/dc:1}.", "N₂/N₁ = {=dc-1}/{dc} → {=100*(dc-1)/dc:1}%.", "N₂/N₁ = {=dc-1}/{dc} → {=100*(dc-1)/dc:1} %.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
