// FİZİK · Kaldırma kuvveti — kalıp çeşitlendirme (Maarif 2026, 9. sınıf Akışkanlar):
//   FİZ.9.3.5 kaldırma kuvvetini etkileyen değişkenler (dinamometre deneylerinde kontrol değişkeni yargıları;
//   aynı cismin dört sıvıdaki kaldırma kuvvetlerinin sıralanması), FİZ.9.3.6 kaldırma kuvveti ile basınç
//   kuvvetleri arasındaki ilişki (üst ve alt yüzeydeki basınçtan kaldırma kuvveti — şekilli; duba yazılısı),
//   çok adımlı hesap: kütüklerden yapılmış salın taşıyabileceği kişi sayısı.
// grade: 10 (eski programda kaldırma kuvveti 10. sınıftaydı; TYT kapsamında), Maarif sınıfı _mufredat.js'te 9.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// g = 10 m/s², d_su = 1 g/cm³ = 1000 kg/m³.
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "kaldirma", grade: 10, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const sgn = (x) => `((${x}) > 0) - ((${x}) < 0)`;
  const differs = (a, b) => [["K", "L"], ["L", "M"], ["K", "M"]]
    .map(([p, q]) => `${sgn(`${a(p)} - ${a(q)}`)} != ${sgn(`${b(p)} - ${b(q)}`)}`).join(" or ");
  const chain = (k, xs) => `{if:${k} == 1|${xs[0]}|{if:${k} == 2|${xs[1]}|${xs[2]}}}`;

  const oc = QB.MAARIF && QB.MAARIF.outcomes["FİZ.9.3.6"];
  if (oc && !oc.en) Object.assign(oc, {
    en: "Making inferences about the relationship between the buoyant force and the force caused by pressure in liquids",
    de: "Schlüsse zum Zusammenhang zwischen der Auftriebskraft und der vom Flüssigkeitsdruck verursachten Kraft ziehen",
  });

  // ---------- 1) Kütük salı: en çok kaç kişi (çok adımlı) ----------
  // Sal tamamen batana (üst yüzeyi su hizasına gelene) kadar: V · d_su · g = (m_sal + m_malzeme + n · m_kişi) · g.
  add({
    id: "fiz9-kaldirma-sal-kisi-sayisi", level: 3,
    vars: {
      N: { values: [6, 8, 10, 12] },
      Vl: { values: [0.1, 0.12, 0.15, 0.2, 0.25] },        // bir kütüğün hacmi (m³)
      dw: { values: [500, 600, 700] },                      // tahta özkütlesi (kg/m³)
      mx: { values: [100, 120, 150, 200, 250] },            // kamp malzemesi sandığı (kg)
      mp: { values: [70, 75, 80] },                         // bir kişinin donanımıyla kütlesi (kg)
      V: "N * Vl",
      ms: "V * dw",                                         // salın kütlesi
      r: "(V * 1000 - ms - mx) / mp",                       // kişi sayısının üst sınırı
      n: "floor(r + 0.000001)",
      d1: "floor((V * 1000 - mx) / mp + 0.000001)",          // salın kendi ağırlığı unutuldu
      d2: "floor((V * 1000 - ms) / mp + 0.000001)",          // kamp malzemesi unutuldu
      d3: "n + 1",                                           // yukarı yuvarlandı (son kişi binince sal batar)
      d4: "floor((ms - mx) / mp + 0.000001)",                // kaldırma kuvveti yerine tahtanın kütlesi kullanıldı
    },
    where: ["r >= 2", "r <= 30", "not (" + isInt("r") + ")", "d4 >= 1", ...distinct(["n", "d1", "d2", "d3", "d4"], 0)],
    answer: "n", decimals: 0, unit: T("kişi", "people", "Personen"),
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir doğa kampında, her birinin hacmi {Vl} m³ olan {N} kütük yan yana bağlanarak bir sal yapılıyor. Kütüklerin yapıldığı tahtanın özkütlesi {dw} kg/m³'tür. Sala {mx} kg kütleli kamp malzemesi yükleniyor. Donanımıyla birlikte her birinin kütlesi {mp} kg olan kişiler, salın üst yüzeyi göl suyunun altına inmeden sala en çok kaç kişi binebilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; iplerin kütlesi ve hacmi önemsizdir.)",
      "At a nature camp, {N} logs, each with a volume of {Vl} m³, are tied side by side to make a raft. The wood of the logs has a density of {dw} kg/m³. {mx} kg of camping supplies are loaded onto the raft. People whose mass including their gear is {mp} kg each climb on. At most how many people can board the raft without its top surface going below the surface of the lake? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; the mass and volume of the ropes are negligible.)",
      "In einem Naturcamp werden {N} Baumstämme mit je {Vl} m³ Volumen nebeneinander zu einem Floß zusammengebunden. Das Holz hat die Dichte {dw} kg/m³. Auf das Floß werden {mx} kg Campingausrüstung geladen. Wie viele Personen, die mit Ausrüstung jeweils {mp} kg wiegen, können höchstens auf das Floß steigen, ohne dass seine Oberseite unter die Wasseroberfläche des Sees sinkt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Masse und Volumen der Seile sind vernachlässigbar.)",
    ),
    scenarios: [
      {}, // 1: kütük salı (doğa kampı)
      { // 2: boş plastik varillerden sal
        vars: {
          N: { values: [4, 6, 8] }, mv: { values: [10, 12, 15] }, mpl: { values: [80, 100, 120, 150] }, mp: { values: [70, 75, 80] },
          V: "N * 0.2", r: "(V * 1000 - N * mv - mpl) / mp", n: "floor(r + 0.000001)",
          d1: "floor(V * 1000 / mp + 0.000001)", d2: "floor((V * 1000 - N * mv) / mp + 0.000001)", d3: "n + 1", d4: "floor((N * mv + mpl) / mp + 0.000001)",
        },
        where: ["r >= 2", "r <= 30", "not (" + isInt("r") + ")", "d4 >= 1", ...distinct(["n", "d1", "d2", "d3", "d4"], 0)],
        text: T(
          "Bir liman kenarında, her biri 200 litrelik ağzı kapalı {N} boş plastik varil yan yana bağlanıp üstüne {mpl} kg kütleli bir ahşap platform konarak yüzer iskele yapılıyor. Her bir varilin kütlesi {mv} kg'dır. Donanımıyla birlikte her birinin kütlesi {mp} kg olan kişiler, varillerin üst kenarı suyun altına inmeden iskeleye en çok kaç kişi çıkabilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; varillerin içindeki havanın kütlesi ve platformun hacmi ihmal edilecektir)",
          "At a harbour, {N} sealed empty 200-litre plastic barrels are tied side by side and a wooden platform of mass {mpl} kg is placed on them to make a floating jetty. Each barrel has a mass of {mv} kg. People whose mass including their gear is {mp} kg each climb on. At most how many people can stand on the jetty without the tops of the barrels going below the water? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; ignore the mass of the air in the barrels and the volume of the platform)",
          "An einer Hafenmole werden {N} verschlossene leere 200-Liter-Kunststofffässer nebeneinander zusammengebunden und mit einer Holzplattform der Masse {mpl} kg zu einem schwimmenden Steg ausgebaut. Jedes Fass hat die Masse {mv} kg. Wie viele Personen, die mit Ausrüstung jeweils {mp} kg wiegen, können höchstens auf den Steg treten, ohne dass die Oberkanten der Fässer unter Wasser geraten? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Masse der Luft in den Fässern und Volumen der Plattform vernachlässigen)",
        ),
        steps: {
          tr: ["Varillerin toplam hacmi V = {N} · 0,2 = {V} m³. Üst kenarlar suya inene kadar kaldırma kuvveti en çok V · d<sub>su</sub> · g = {=V*1000:0} · 10 N olur.", "Taşınan kütle: variller {N} · {mv} = {=N*mv:0} kg, platform {mpl} kg, kişiler n · {mp} kg. Denge: {=V*1000:0} = {=N*mv:0} + {mpl} + n · {mp}.", "n ≤ ({=V*1000:0} − {=N*mv:0} − {mpl}) / {mp} = {r:2} → en çok {n} kişi. (Sık hata: varillerin ya da platformun kütlesini unutmak; sonucu yukarı yuvarlamak.)"],
          en: ["Total barrel volume V = {N} · 0.2 = {V} m³. Until the tops reach the water, the buoyant force is at most V · ρ<sub>water</sub> · g = {=V*1000:0} · 10 N.", "Mass carried: barrels {N} · {mv} = {=N*mv:0} kg, platform {mpl} kg, people n · {mp} kg. Balance: {=V*1000:0} = {=N*mv:0} + {mpl} + n · {mp}.", "n ≤ ({=V*1000:0} − {=N*mv:0} − {mpl}) / {mp} = {r:2} → at most {n} people. (Common mistakes: forgetting the mass of the barrels or platform; rounding up.)"],
          de: ["Gesamtvolumen der Fässer V = {N} · 0,2 = {V} m³. Bis die Oberkanten das Wasser erreichen, beträgt die Auftriebskraft höchstens V · ρ<sub>Wasser</sub> · g = {=V*1000:0} · 10 N.", "Getragene Masse: Fässer {N} · {mv} = {=N*mv:0} kg, Plattform {mpl} kg, Personen n · {mp} kg. Gleichgewicht: {=V*1000:0} = {=N*mv:0} + {mpl} + n · {mp}.", "n ≤ ({=V*1000:0} − {=N*mv:0} − {mpl}) / {mp} = {r:2} → höchstens {n} Personen. (Häufige Fehler: die Masse der Fässer oder der Plattform vergessen; aufrunden.)"],
        },
      },
      { // 3: buz kütlesi üzerine çıkan kişiler (tatlı su)
        vars: { Vi: { values: [6, 8, 10, 12, 15] }, di: { values: [900] }, mx: { values: [50, 100, 150] }, mp: { values: [70, 75, 80] }, r: "(Vi * (1000 - di) - mx) / mp", n: "floor(r + 0.000001)", d1: "floor(Vi * (1000 - di) / mp + 0.000001)", d2: "floor((Vi * 1000 - mx) / mp + 0.000001)", d3: "n + 1", d4: "floor((Vi * di - mx) / mp + 0.000001)" },
        where: ["r >= 2", "r <= 30", "not (" + isInt("r") + ")", "d4 >= 1", ...distinct(["n", "d1", "d2", "d3", "d4"], 0)],
        text: T(
          "Bir göldeki türdeş buz kütlesinin hacmi {Vi} m³ ve özkütlesi {di} kg/m³'tür. Buzun üzerine önce {mx} kg kütleli kamp malzemesi konuyor. Donanımıyla birlikte her birinin kütlesi {mp} kg olan kişiler, buz kütlesinin üst yüzeyi su hizasına inene kadar buza en çok kaç kişi çıkabilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          "A uniform block of ice in a lake has a volume of {Vi} m³ and a density of {di} kg/m³. First {mx} kg of camping gear is put on it. People whose mass including their gear is {mp} kg each climb on. At most how many people can climb onto the ice until its top surface is level with the water? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          "Ein homogener Eisblock in einem See hat das Volumen {Vi} m³ und die Dichte {di} kg/m³. Zuerst werden {mx} kg Campingausrüstung daraufgelegt. Wie viele Personen, die mit Ausrüstung jeweils {mp} kg wiegen, können höchstens auf das Eis steigen, bis seine Oberseite bündig mit dem Wasser ist? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)",
        ),
        steps: {
          tr: ["Üst yüzey su hizasına inince tamamı batıktır: F<sub>k</sub> = V · d<sub>su</sub> · g = {Vi} · 1000 · 10 N; buzun ağırlığı {Vi} · {di} · 10 N.", "Ek yük taşıma kapasitesi: {Vi} · (1000 − {di}) = {=Vi*(1000-di):0} kg. Bundan malzeme {mx} kg çıkınca kalan: {=Vi*(1000-di)-mx:0} kg.", "n ≤ {=Vi*(1000-di)-mx:0} / {mp} = {r:2} → en çok {n} kişi. (Sık hata: buzun kendi kütlesini katmamak; sonucu yukarı yuvarlamak.)"],
          en: ["With the top level with the water the ice is fully submerged: F<sub>b</sub> = V · ρ<sub>water</sub> · g = {Vi} · 1000 · 10 N; the weight of the ice is {Vi} · {di} · 10 N.", "Extra load capacity: {Vi} · (1000 − {di}) = {=Vi*(1000-di):0} kg. After subtracting the {mx} kg of gear: {=Vi*(1000-di)-mx:0} kg.", "n ≤ {=Vi*(1000-di)-mx:0} / {mp} = {r:2} → at most {n} people. (Common mistakes: ignoring the ice's own mass; rounding up.)"],
          de: ["Bündig mit dem Wasser ist das Eis ganz eingetaucht: F<sub>A</sub> = V · ρ<sub>Wasser</sub> · g = {Vi} · 1000 · 10 N; die Gewichtskraft des Eises ist {Vi} · {di} · 10 N.", "Zusätzliche Tragfähigkeit: {Vi} · (1000 − {di}) = {=Vi*(1000-di):0} kg. Nach Abzug der {mx} kg Ausrüstung bleiben {=Vi*(1000-di)-mx:0} kg.", "n ≤ {=Vi*(1000-di)-mx:0} / {mp} = {r:2} → höchstens {n} Personen. (Häufige Fehler: die Eigenmasse des Eises vernachlässigen; aufrunden.)"],
        },
      },
      { // 4: ters soru: kütük salına en çok kaç kg yük daha
        vars: { N: { values: [6, 8, 10, 12] }, Vl: { values: [0.1, 0.12, 0.15, 0.2, 0.25] }, dw: { values: [500, 600, 700] }, np: { values: [3, 4, 5, 6] }, mp: { values: [70, 75, 80] }, V: "N * Vl", ms: "V * dw", ml: "V * 1000 - ms - np * mp", d1: "V * 1000 - np * mp", d2: "V * 1000 - ms", d3: "ms + np * mp", d4: "V * 1000 - ms - (np + 1) * mp" },
        where: ["ml >= 20", "ml <= 1500", "abs(ml - round(ml)) < 0.000001", ...distinct(["ml", "d1", "d2", "d3", "d4"], 0), "d4 > 0"],
        answer: "ml", decimals: 0, unit: "kg",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir doğa kampında, her birinin hacmi {Vl} m³ olan {N} kütük yan yana bağlanarak bir sal yapılıyor; kütüklerin yapıldığı tahtanın özkütlesi {dw} kg/m³'tür. Sala donanımıyla birlikte her birinin kütlesi {mp} kg olan {np} kişi biniyor. Salın üst yüzeyi göl suyunun altına inmeden sala ayrıca en çok kaç kg kütleli yük konabilir? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          "At a nature camp, {N} logs, each with a volume of {Vl} m³, are tied side by side to make a raft; the wood has a density of {dw} kg/m³. {np} people, each with a mass of {mp} kg including gear, board the raft. At most what additional mass of cargo in kg can be put on the raft without its top surface going below the lake surface? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          "In einem Naturcamp werden {N} Baumstämme mit je {Vl} m³ Volumen nebeneinander zu einem Floß zusammengebunden; das Holz hat die Dichte {dw} kg/m³. {np} Personen mit je {mp} kg einschließlich Ausrüstung steigen auf das Floß. Welche zusätzliche Fracht in kg kann höchstens aufgeladen werden, ohne dass die Oberseite des Floßes unter die Seeoberfläche sinkt? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)",
        ),
        steps: {
          tr: ["En büyük kaldırma kuvveti (tamamen batınca): V · d<sub>su</sub> · g; V = {N} · {Vl} = {V} m³ → kapasite {=V*1000:0} kg.", "Salın kütlesi {=V*dw:0} kg, kişiler {np} · {mp} = {=np*mp:0} kg.", "Yük: {=V*1000:0} − {=V*dw:0} − {=np*mp:0} = {ml:0} kg. (Sık hata: salın kendi kütlesini unutmak.)"],
          en: ["Maximum buoyant force (fully submerged): V · ρ<sub>water</sub> · g; V = {N} · {Vl} = {V} m³ → capacity {=V*1000:0} kg.", "Mass of the raft {=V*dw:0} kg, people {np} · {mp} = {=np*mp:0} kg.", "Cargo: {=V*1000:0} − {=V*dw:0} − {=np*mp:0} = {ml:0} kg. (Common mistake: forgetting the raft's own mass.)"],
          de: ["Maximale Auftriebskraft (ganz eingetaucht): V · ρ<sub>Wasser</sub> · g; V = {N} · {Vl} = {V} m³ → Tragfähigkeit {=V*1000:0} kg.", "Masse des Floßes {=V*dw:0} kg, Personen {np} · {mp} = {=np*mp:0} kg.", "Fracht: {=V*1000:0} − {=V*dw:0} − {=np*mp:0} = {ml:0} kg. (Häufiger Fehler: die Eigenmasse des Floßes vergessen.)"],
        },
      },
      { // 5: tahta platformun batma derinliği
        vars: { A: { values: [4, 6, 8, 10] }, H: { values: [0.3, 0.4] }, dw: { values: [500, 600, 700] }, n: { values: [4, 6, 8, 10] }, mp: { values: [70, 75, 80] }, ms: "A * H * dw", hd: "(ms + n * mp) / (10 * A)", d1: "n * mp / (10 * A)", d2: "ms / (10 * A)", d3: "(ms + n * mp) / (1000 * A)", d4: "H * 100 - hd" },
        where: ["hd < H * 100 - 2", "abs(hd * 10 - round(hd * 10)) < 0.000001", ...distinct(["hd", "d1", "d2", "d3", "d4"], 1)],
        answer: "hd", decimals: 1, unit: "cm",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Taban alanı {A} m², yüksekliği {H} m olan türdeş bir tahta yüzer platformun özkütlesi {dw} kg/m³'tür. Platform göl suyunda yatay biçimde yüzerken üzerine donanımıyla birlikte her birinin kütlesi {mp} kg olan {n} kişi çıkıyor. Platformun alt yüzeyi su yüzeyinin kaç cm altına iner? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²)",
          "A uniform wooden floating platform with a base area of {A} m², a height of {H} m and a density of {dw} kg/m³ floats flat on a lake. {n} people, each with a mass of {mp} kg including gear, climb onto it. How many cm below the water surface does the bottom face of the platform sit? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s²)",
          "Eine homogene schwimmende Holzplattform mit der Grundfläche {A} m², der Höhe {H} m und der Dichte {dw} kg/m³ schwimmt waagerecht auf einem See. {n} Personen mit je {mp} kg einschließlich Ausrüstung steigen auf. Wie viele cm unter der Wasseroberfläche liegt die Unterseite der Plattform? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²)",
        ),
        steps: {
          tr: ["Platformun kütlesi m = A · H · d = {A} · {H} · {dw} = {=A*H*dw:0} kg; kişilerin kütlesi {n} · {mp} = {=n*mp:0} kg. Yüzdüğü için F<sub>k</sub> = toplam ağırlık.", "A · h · d<sub>su</sub> · g = ({=A*H*dw:0} + {=n*mp:0}) · g → h = {=A*H*dw+n*mp:0} / ({A} · 1000) = {=(A*H*dw+n*mp)/(1000*A):4} m.", "h = {hd:1} cm. (Sık hata: kişilerin ya da platformun kütlesini katmamak; metreyi cm'ye çevirmeyi unutmak.)"],
          en: ["Mass of the platform m = A · H · ρ = {A} · {H} · {dw} = {=A*H*dw:0} kg; mass of the people {n} · {mp} = {=n*mp:0} kg. Since it floats, F<sub>b</sub> = total weight.", "A · h · ρ<sub>water</sub> · g = ({=A*H*dw:0} + {=n*mp:0}) · g → h = {=A*H*dw+n*mp:0} / ({A} · 1000) = {=(A*H*dw+n*mp)/(1000*A):4} m.", "h = {hd:1} cm. (Common mistakes: leaving out the people's or the platform's mass; forgetting to convert m to cm.)"],
          de: ["Masse der Plattform m = A · H · ρ = {A} · {H} · {dw} = {=A*H*dw:0} kg; Masse der Personen {n} · {mp} = {=n*mp:0} kg. Da sie schwimmt, ist F<sub>A</sub> = Gesamtgewichtskraft.", "A · h · ρ<sub>Wasser</sub> · g = ({=A*H*dw:0} + {=n*mp:0}) · g → h = {=A*H*dw+n*mp:0} / ({A} · 1000) = {=(A*H*dw+n*mp)/(1000*A):4} m.", "h = {hd:1} cm. (Häufige Fehler: die Masse der Personen oder der Plattform weglassen; m nicht in cm umrechnen.)"],
        },
      },
    ],
  });

  // ---------- 2) Üst ve alt yüzeydeki basınçtan kaldırma kuvveti (şekilli, FİZ.9.3.6) ----------
  add({
    id: "fiz9-kaldirma-basinc-farki-blok", level: 2,
    vars: {
      dl: { values: [800, 1000, 1200] },                    // sıvı özkütlesi (kg/m³) — soruda verilmez
      h1: { values: [10, 15, 20, 25, 30, 40] },             // üst yüzeyin derinliği (cm)
      c: { values: [10, 15, 20, 25] },                      // blok yüksekliği (cm)
      A: { values: [100, 150, 200, 250, 300, 400] },        // taban alanı (cm²)
      P1: "dl * 10 * h1 / 100",                             // Pa
      P2: "dl * 10 * (h1 + c) / 100",
      F: "(P2 - P1) * A / 10000",                           // N
      d1: "P2 * A / 10000",                                 // yalnız alt yüzeydeki kuvvet
      d2: "(P1 + P2) * A / 10000",                          // kuvvetler toplandı
      d3: "P1 * A / 10000",                                 // yalnız üst yüzeydeki kuvvet
      d4: "(P2 - P1) * A / 100",                            // cm² → m² çevirmesi 100 ile yapıldı
    },
    where: [isInt("F * 10"), "F >= 5", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
    answer: "F", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Dikdörtgenler prizması biçimindeki bir blok, bir iple asılarak şekildeki gibi bir sıvının içinde tutuluyor; bloğun üst ve alt yüzeyleri yataydır ve her birinin alanı {A} cm²'dir. Bloğun üst yüzeyine yerleştirilen basınç algılayıcısı sıvı basıncını {P1} Pa, alt yüzeyine yerleştirilen algılayıcı ise {P2} Pa olarak ölçüyor. Buna göre sıvının bloğa uyguladığı kaldırma kuvveti kaç N'dur? (Açık hava basıncı ölçümlere katılmamıştır.)",
      "A block shaped like a rectangular box hangs from a string and is held inside a liquid as shown; its top and bottom faces are horizontal, each with an area of {A} cm². A pressure sensor on the top face measures the liquid pressure as {P1} Pa, and a sensor on the bottom face measures {P2} Pa. What is the buoyant force exerted by the liquid on the block, in N? (Atmospheric pressure is not included in the readings.)",
      "Ein quaderförmiger Block hängt an einer Schnur und wird wie abgebildet in einer Flüssigkeit gehalten; Ober- und Unterseite sind waagerecht und haben je die Fläche {A} cm². Ein Drucksensor an der Oberseite misst den Flüssigkeitsdruck {P1} Pa, ein Sensor an der Unterseite {P2} Pa. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Block in N? (Der Luftdruck ist in den Messwerten nicht enthalten.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 230);
      const x0 = 20, w = 190, top = 30, bot = 212, surf = 52, px = 2.4;
      const yt = surf + v.h1 * px, yb = yt + v.c * px, bw = 100, cx = 112, bx = cx - bw / 2, sx = bx + bw - 10;
      s.add(
        f.vessel(x0, top, w, bot - top, bot - surf),
        f.line(x0, surf, x0 + w, surf, "liq-edge"),
        f.line(cx, 8, cx, yt), f.line(cx - 25, 8, cx + 25, 8, "ln thick"),
        f.rect(bx, yt, bw, yb - yt, "obj"),
        f.text(cx - 4, (yt + yb) / 2, "A = " + f.$("A") + " cm²", { size: 10 }),
        f.dashed(sx, yt, 222, yt), f.dashed(sx, yb, 222, yb),
        f.dot(sx, yt, 3.5), f.dot(sx, yb, 3.5),
        f.text(226, yt, "P_1 = " + f.$("P1") + " Pa", { a: "start", size: 11 }),
        f.text(226, yb, "P_2 = " + f.$("P2") + " Pa", { a: "start", size: 11 }),
      );
      return s;
    },
    scenarios: [
      {}, // 1: iple asılı dikdörtgenler prizması, basınçlar verilmiş
      { // 2: silindir cisim (π = 3), basınçlar verilmiş
        vars: {
          dl: { values: [800, 1000, 1200] }, h1: { values: [10, 15, 20, 25, 30, 40] }, c: { values: [10, 15, 20, 25] }, r: { values: [5, 10, 15, 20] },
          A: "3 * r * r", P1: "dl * 10 * h1 / 100", P2: "dl * 10 * (h1 + c) / 100", F: "(P2 - P1) * A / 10000",
          d1: "P2 * A / 10000", d2: "(P1 + P2) * A / 10000", d3: "P1 * A / 10000", d4: "(P2 - P1) * A / 100",
        },
        where: [isInt("F * 10"), "F >= 5", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Yarıçapı {r} cm olan silindir biçimli türdeş bir cisim, ekseni düşey olacak biçimde bir iple asılarak şekildeki gibi bir sıvının içinde tutuluyor. Cismin üst tabanına yerleştirilen basınç algılayıcısı sıvı basıncını {P1} Pa, alt tabanına yerleştirilen algılayıcı ise {P2} Pa olarak ölçüyor. Buna göre sıvının cisme uyguladığı kaldırma kuvveti kaç N'dur? (π = 3 alınız. Ölçülen değerlere atmosfer basıncı dâhil değildir.)",
          "A uniform cylindrical object is held in a liquid by a string with its axis vertical, as shown. A pressure sensor on its top face measures a liquid pressure of {P1} Pa and a sensor on its bottom face measures {P2} Pa. The radius of the cylinder is {r} cm. What is the buoyant force the liquid exerts on the object, in N? (Take π = 3. Atmospheric pressure is not included in the readings.)",
          "Ein homogener zylinderförmiger Körper mit dem Radius {r} cm wird wie abgebildet mit senkrechter Achse an einer Schnur in einer Flüssigkeit gehalten. Ein Drucksensor an der Deckfläche misst {P1} Pa, einer an der Grundfläche {P2} Pa. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Körper in N? (π = 3 setzen. Der Luftdruck ist in den Messwerten nicht enthalten.)",
        ),
        steps: {
          tr: ["Taban alanı A = π r² = 3 · {r}² = {A} cm² = {=A/10000} m². Yan yüzeydeki basınç kuvvetleri birbirini götürür.", "Üst tabana aşağı yönlü F<sub>1</sub> = P<sub>1</sub> · A = {P1} · {=A/10000} = {d3:1} N, alt tabana yukarı yönlü F<sub>2</sub> = P<sub>2</sub> · A = {P2} · {=A/10000} = {d1:1} N.", "F<sub>k</sub> = F<sub>2</sub> − F<sub>1</sub> = {d1:1} − {d3:1} = {F:1} N. (Sık hata: π'yi katmayıp alanı r² almak; yalnız alt tabandaki kuvveti yazmak.)"],
          en: ["Base area A = π r² = 3 · {r}² = {A} cm² = {=A/10000} m². The pressure forces on the curved side cancel.", "Downward force on the top face F<sub>1</sub> = P<sub>1</sub> · A = {P1} · {=A/10000} = {d3:1} N, upward force on the bottom face F<sub>2</sub> = P<sub>2</sub> · A = {P2} · {=A/10000} = {d1:1} N.", "F<sub>b</sub> = F<sub>2</sub> − F<sub>1</sub> = {d1:1} − {d3:1} = {F:1} N. (Common mistakes: using r² without π; writing only the force on the bottom face.)"],
          de: ["Grundfläche A = π r² = 3 · {r}² = {A} cm² = {=A/10000} m². Die Druckkräfte auf die Mantelfläche heben sich auf.", "Kraft auf die Deckfläche nach unten F<sub>1</sub> = p<sub>1</sub> · A = {P1} · {=A/10000} = {d3:1} N, auf die Grundfläche nach oben F<sub>2</sub> = p<sub>2</sub> · A = {P2} · {=A/10000} = {d1:1} N.", "F<sub>A</sub> = F<sub>2</sub> − F<sub>1</sub> = {d1:1} − {d3:1} = {F:1} N. (Häufige Fehler: r² ohne π benutzen; nur die Kraft auf die Grundfläche angeben.)"],
        },
        figure: (v, f) => {
          const s = f.svg(330, 230), x0 = 20, w = 190, top = 30, bot = 212, surf = 52, px = 2.4, cx = 112, bw = 80;
          const yt = surf + v.h1 * px, yb = yt + v.c * px, sx = cx + bw / 2 - 8;
          s.add(f.vessel(x0, top, w, bot - top, bot - surf), f.line(x0, surf, x0 + w, surf, "liq-edge"), f.line(cx, 8, cx, yt), f.line(cx - 25, 8, cx + 25, 8, "ln thick"),
            f.cisimSekli(cx, (yt + yb) / 2, bw, yb - yt, "silindir"), f.text(cx, (yt + yb) / 2 + 4, "r = " + f.$("r") + " cm", { size: 10 }),
            f.dashed(sx, yt, 222, yt), f.dashed(sx, yb, 222, yb), f.dot(sx, yt, 3.5), f.dot(sx, yb, 3.5),
            f.text(226, yt, "P_1 = " + f.$("P1") + " Pa", { a: "start", size: 11 }), f.text(226, yb, "P_2 = " + f.$("P2") + " Pa", { a: "start", size: 11 }));
          return s;
        },
      },
      { // 3: basınçlar verilmez: derinlikler ve sıvı özkütlesi verilir
        vars: {
          dl: { values: [800, 1000, 1200] }, h1: { values: [10, 15, 20, 25, 30, 40] }, c: { values: [10, 15, 20, 25] }, A: { values: [100, 150, 200, 250, 300, 400] },
          P1: "dl * 10 * h1 / 100", P2: "dl * 10 * (h1 + c) / 100", F: "(P2 - P1) * A / 10000",
          d1: "P2 * A / 10000", d2: "(P1 + P2) * A / 10000", d3: "P1 * A / 10000", d4: "(P2 - P1) * A / 100",
        },
        where: [isInt("F * 10"), "F >= 5", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Taban alanı {A} cm² ve yüksekliği {c} cm olan dikdörtgenler prizması biçimindeki bir blok, özkütlesi {dl} kg/m³ olan sıvının içinde bir iple tutuluyor; bloğun üst yüzeyi sıvı yüzeyinin {h1} cm altındadır ve yüzeyler yataydır. Sıvının bloğa uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 m/s²; atmosfer basıncı dikkate alınmayacaktır.)",
          "A rectangular block with a base area of {A} cm² and a height of {c} cm is held by a string in a liquid of density {dl} kg/m³; the top face of the block is {h1} cm below the liquid surface and the faces are horizontal. What is the buoyant force the liquid exerts on the block, in N? (g = 10 m/s²; ignore atmospheric pressure.)",
          "Ein quaderförmiger Block mit der Grundfläche {A} cm² und der Höhe {c} cm wird an einer Schnur in einer Flüssigkeit der Dichte {dl} kg/m³ gehalten; seine Oberseite liegt {h1} cm unter der Flüssigkeitsoberfläche, die Flächen sind waagerecht. Wie groß ist die Auftriebskraft der Flüssigkeit auf den Block in N? (g = 10 m/s²; Luftdruck unberücksichtigt.)",
        ),
        steps: {
          tr: ["Önce yüzeylerdeki basınçlar bulunur: P<sub>1</sub> = d · g · h<sub>1</sub> = {dl} · 10 · {=h1/100} = {P1} Pa; alt yüzey {=h1+c} cm derinlikte: P<sub>2</sub> = {dl} · 10 · {=(h1+c)/100} = {P2} Pa.", "Üst yüzeye aşağı yönlü F<sub>1</sub> = P<sub>1</sub> · A = {d3:1} N, alt yüzeye yukarı yönlü F<sub>2</sub> = P<sub>2</sub> · A = {d1:1} N (A = {=A/10000} m²).", "F<sub>k</sub> = F<sub>2</sub> − F<sub>1</sub> = {F:1} N. (Kontrol: F<sub>k</sub> = d · g · V<sub>blok</sub> = {dl} · 10 · {=A*c/1000000:5} = {F:1} N.)"],
          en: ["First find the pressures: P<sub>1</sub> = ρ · g · h<sub>1</sub> = {dl} · 10 · {=h1/100} = {P1} Pa; the bottom face is at a depth of {=h1+c} cm: P<sub>2</sub> = {dl} · 10 · {=(h1+c)/100} = {P2} Pa.", "Downward force on the top face F<sub>1</sub> = P<sub>1</sub> · A = {d3:1} N, upward force on the bottom face F<sub>2</sub> = P<sub>2</sub> · A = {d1:1} N (A = {=A/10000} m²).", "F<sub>b</sub> = F<sub>2</sub> − F<sub>1</sub> = {F:1} N. (Check: F<sub>b</sub> = ρ · g · V<sub>block</sub> = {dl} · 10 · {=A*c/1000000:5} = {F:1} N.)"],
          de: ["Zuerst die Drücke: p<sub>1</sub> = ρ · g · h<sub>1</sub> = {dl} · 10 · {=h1/100} = {P1} Pa; die Unterseite liegt in {=h1+c} cm Tiefe: p<sub>2</sub> = {dl} · 10 · {=(h1+c)/100} = {P2} Pa.", "Kraft auf die Oberseite nach unten F<sub>1</sub> = p<sub>1</sub> · A = {d3:1} N, auf die Unterseite nach oben F<sub>2</sub> = p<sub>2</sub> · A = {d1:1} N (A = {=A/10000} m²).", "F<sub>A</sub> = F<sub>2</sub> − F<sub>1</sub> = {F:1} N. (Kontrolle: F<sub>A</sub> = ρ · g · V<sub>Block</sub> = {dl} · 10 · {=A*c/1000000:5} = {F:1} N.)"],
        },
        figure: (v, f) => {
          const s = f.svg(330, 230), x0 = 20, w = 190, top = 30, bot = 212, surf = 52, px = 2.4, cx = 112, bw = 100;
          const yt = surf + v.h1 * px, yb = yt + v.c * px;
          s.add(f.vessel(x0, top, w, bot - top, bot - surf), f.line(x0, surf, x0 + w, surf, "liq-edge"), f.line(cx, 8, cx, yt), f.line(cx - 25, 8, cx + 25, 8, "ln thick"),
            f.rect(cx - bw / 2, yt, bw, yb - yt, "obj"), f.text(cx, (yt + yb) / 2, "A = " + f.$("A") + " cm²", { size: 10 }),
            f.dimV(252, surf, yt, f.$("h1") + " cm", false, true), f.dimV(252, yt, yb, f.$("c") + " cm", false, true), f.dashed(cx + bw / 2, yt, 252, yt), f.dashed(cx + bw / 2, yb, 252, yb),
            f.text(x0 + 6, bot - 12, "d = " + f.$("dl") + " kg/m³", { a: "start", size: 11, cls: "mut", halo: true }));
          return s;
        },
      },
      { // 4: blok kabın düz tabanına oturmuş (altında sıvı yok)
        vars: {
          dl: { values: [800, 1000, 1200] }, h1: { values: [10, 15, 20, 25, 30, 40] }, c: { values: [10, 15, 20, 25] }, A: { values: [100, 150, 200, 250, 300, 400] },
          P1: "dl * 10 * h1 / 100", P2: "dl * 10 * (h1 + c) / 100", F: "P1 * A / 10000",
          d1: "(P2 - P1) * A / 10000", d2: "P2 * A / 10000", d3: "(P1 + P2) * A / 10000", d4: "P1 * A / 100",
        },
        where: [isInt("F * 10"), "F >= 5", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Dikdörtgenler prizması biçimindeki bir blok, alt yüzeyi kabın düz tabanına tam oturacak biçimde sıvının içine bırakılıyor; alt yüzeyin altına sıvı sızmıyor. Bloğun üst yüzeyi yataydır, alanı {A} cm²'dir ve üst yüzeye yerleştirilen basınç algılayıcısı sıvı basıncını {P1} Pa ölçüyor. Sıvının bloğa uyguladığı net kuvvetin büyüklüğü kaç N'dur? (Atmosfer basıncı dâhil değildir.)",
          "A rectangular block is placed in a liquid so that its bottom face lies flat against the flat bottom of the container; no liquid seeps under it. The top face is horizontal with an area of {A} cm², and a pressure sensor on it measures a liquid pressure of {P1} Pa. What is the magnitude of the net force the liquid exerts on the block, in N? (Atmospheric pressure is not included.)",
          "Ein quaderförmiger Block wird so in eine Flüssigkeit gelegt, dass seine Unterseite glatt auf dem ebenen Gefäßboden aufliegt; unter ihn dringt keine Flüssigkeit. Die Oberseite ist waagerecht mit der Fläche {A} cm², und ein Drucksensor darauf misst {P1} Pa. Wie groß ist der Betrag der resultierenden Kraft, die die Flüssigkeit auf den Block ausübt, in N? (Der Luftdruck ist nicht enthalten.)",
        ),
        steps: {
          tr: ["Alt yüzeyin altında sıvı olmadığından alt yüzeye yukarı yönlü bir sıvı basınç kuvveti etki etmez: F<sub>2</sub> = 0. Yan yüzeylerdeki kuvvetler birbirini götürür.", "Üst yüzeye aşağı yönlü F<sub>1</sub> = P<sub>1</sub> · A = {P1} · {=A/10000} = {F:1} N etki eder.", "Net kuvvet aşağı yönlüdür ve büyüklüğü {F:1} N'dur; bu blokta kaldırma kuvveti yoktur. (Sık hata: derinlik farkından kaldırma kuvveti hesaplamak.)"],
          en: ["There is no liquid under the bottom face, so no upward liquid pressure force acts on it: F<sub>2</sub> = 0. The forces on the side faces cancel.", "A downward force F<sub>1</sub> = P<sub>1</sub> · A = {P1} · {=A/10000} = {F:1} N acts on the top face.", "The net force is downward with magnitude {F:1} N; there is no buoyant force on this block. (Common mistake: computing a buoyant force from the depth difference.)"],
          de: ["Unter der Unterseite befindet sich keine Flüssigkeit, daher wirkt dort keine nach oben gerichtete Druckkraft: F<sub>2</sub> = 0. Die Kräfte auf die Seitenflächen heben sich auf.", "Auf die Oberseite wirkt nach unten F<sub>1</sub> = p<sub>1</sub> · A = {P1} · {=A/10000} = {F:1} N.", "Die resultierende Kraft zeigt nach unten und beträgt {F:1} N; auf diesen Block wirkt keine Auftriebskraft. (Häufiger Fehler: aus dem Tiefenunterschied eine Auftriebskraft berechnen.)"],
        },
        figure: (v, f) => {
          const s = f.svg(330, 230), x0 = 20, w = 190, top = 30, surf = 52, px = 2.4, cx = 112, bw = 100;
          const yt = surf + v.h1 * px, yb = yt + v.c * px, bot = yb;
          s.add(f.rect(x0, surf, w, bot - surf, "liq"), f.line(x0, surf, x0 + w, surf, "liq-edge"), f.polyline([[x0, top], [x0, bot], [x0 + w, bot], [x0 + w, top]], "ln thick"),
            f.rect(cx - bw / 2, yt, bw, yb - yt, "obj"), f.text(cx, (yt + yb) / 2, "A = " + f.$("A") + " cm²", { size: 10 }),
            f.dashed(cx + bw / 2 - 8, yt, 222, yt), f.dot(cx + bw / 2 - 8, yt, 3.5), f.text(226, yt, "P_1 = " + f.$("P1") + " Pa", { a: "start", size: 11 }), f.text(226, yb - 6, f.t({ tr: "taban", en: "bottom", de: "Boden" }), { a: "start", size: 11, cls: "mut" }));
          return s;
        },
      },
      { // 5: üst yüzey yağda, alt yüzey suda: iki katmanlı sıvı
        vars: {
          a: { values: [5, 10, 15] }, b: { values: [5, 10, 15] }, A: { values: [100, 150, 200, 250, 300, 400] },
          P1: "0", P2: "0", F: "(800 * 10 * a / 100 + 1000 * 10 * b / 100) * A / 10000",
          d1: "(1000 * 10 * (a + b) / 100) * A / 10000", d2: "(800 * 10 * (a + b) / 100) * A / 10000", d3: "(800 * 10 * a / 100 + 1000 * 10 * b / 100) * A / 100", d4: "(800 * 10 * a / 100) * A / 10000",
        },
        where: [isInt("F * 10"), "F >= 5", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
        text: T(
          "Bir kapta üstte özkütlesi 800 kg/m³ olan yağ, altta özkütlesi 1000 kg/m³ olan su bulunuyor. Taban alanı {A} cm² olan dikdörtgenler prizması biçimindeki bir blok iple tutularak, yağ–su ara yüzeyi bloğun yüksekliğini üstten {a} cm yağda, alttan {b} cm suda kalacak biçimde bölecek konumda sıvıların içinde tutuluyor (blok tamamen sıvıların içindedir). Sıvıların bloğa uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 m/s²)",
          "A container holds oil of density 800 kg/m³ on top and water of density 1000 kg/m³ below. A rectangular block with a base area of {A} cm² is held by a string completely inside the liquids so that the oil–water interface divides its height into {a} cm in the oil above and {b} cm in the water below. What is the buoyant force the liquids exert on the block, in N? (g = 10 m/s²)",
          "In einem Gefäß befindet sich oben Öl der Dichte 800 kg/m³ und darunter Wasser der Dichte 1000 kg/m³. Ein quaderförmiger Block mit der Grundfläche {A} cm² wird an einer Schnur vollständig in den Flüssigkeiten so gehalten, dass die Grenzfläche Öl–Wasser seine Höhe in oben {a} cm im Öl und unten {b} cm im Wasser teilt. Wie groß ist die Auftriebskraft der Flüssigkeiten auf den Block in N? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Üst ve alt yüzey arasındaki basınç farkı iki katmandan gelir: ΔP = d<sub>yağ</sub> · g · {a} cm + d<sub>su</sub> · g · {b} cm (aynı derinlikteki yan kuvvetler dengelenir).", "ΔP = 800 · 10 · {=a/100} + 1000 · 10 · {=b/100} = {=800*10*a/100+1000*10*b/100:0} Pa; A = {=A/10000} m².", "F<sub>k</sub> = ΔP · A = {F:1} N. (Sık hata: tüm yüksekliği tek sıvıymış gibi almak.)"],
          en: ["The pressure difference between the top and bottom faces comes from the two layers: ΔP = ρ<sub>oil</sub> · g · {a} cm + ρ<sub>water</sub> · g · {b} cm (the side forces at equal depths balance).", "ΔP = 800 · 10 · {=a/100} + 1000 · 10 · {=b/100} = {=800*10*a/100+1000*10*b/100:0} Pa; A = {=A/10000} m².", "F<sub>b</sub> = ΔP · A = {F:1} N. (Common mistake: treating the whole height as a single liquid.)"],
          de: ["Der Druckunterschied zwischen Ober- und Unterseite stammt aus beiden Schichten: Δp = ρ<sub>Öl</sub> · g · {a} cm + ρ<sub>Wasser</sub> · g · {b} cm (die Seitenkräfte in gleicher Tiefe heben sich auf).", "Δp = 800 · 10 · {=a/100} + 1000 · 10 · {=b/100} = {=800*10*a/100+1000*10*b/100:0} Pa; A = {=A/10000} m².", "F<sub>A</sub> = Δp · A = {F:1} N. (Häufiger Fehler: die ganze Höhe wie eine einzige Flüssigkeit behandeln.)"],
        },
        figure: (v, f) => {
          const s = f.svg(330, 230), x0 = 20, w = 190, top = 30, bot = 212, surf = 60, px = 3.2, cx = 112, bw = 100;
          const yt = 100, yi = yt + v.a * px, yb = yi + v.b * px;
          s.add(f.rect(x0, surf, w, yi - surf, "liq2"), f.rect(x0, yi, w, bot - yi, "liq"), f.line(x0, surf, x0 + w, surf, "liq-edge"), f.line(x0, yi, x0 + w, yi, "liq-edge"), f.polyline([[x0, top], [x0, bot], [x0 + w, bot], [x0 + w, top]], "ln thick"),
            f.line(cx, 8, cx, yt), f.line(cx - 25, 8, cx + 25, 8, "ln thick"), f.rect(cx - bw / 2, yt, bw, yb - yt, "obj"), f.text(cx, yb - 8, "A = " + f.$("A") + " cm²", { size: 10, halo: true }),
            f.dimV(252, yt, yi, f.$("a") + " cm", false, true), f.dimV(252, yi, yb, f.$("b") + " cm", false, true), f.dashed(cx + bw / 2, yt, 252, yt), f.dashed(cx + bw / 2, yi, 252, yi), f.dashed(cx + bw / 2, yb, 252, yb),
            f.text(x0 + 6, surf + 12, f.t({ tr: "yağ", en: "oil", de: "Öl" }), { a: "start", size: 11, cls: "mut", halo: true }), f.text(x0 + 6, bot - 12, f.t({ tr: "su", en: "water", de: "Wasser" }), { a: "start", size: 11, cls: "mut", halo: true }));
          return s;
        },
      },
    ],
  });

  // ---------- 3) Dinamometre deneyleri: hangi karşılaştırma hangi değişkeni test eder? (yargı, FİZ.9.3.5) ----------
  // Bir değişkenin etkisi, yalnız o değişkenin farklı olduğu iki deneyle test edilir (diğerleri kontrol değişkeni).
  // Yanılgılı öğrenci: o değişken farklıysa (başka değişkenler de farklı olsa) test edilebilir sanır; ayrıca
  // dinamometrenin sıvıdaki değerini kaldırma kuvveti sanır.
  const ROW = ["K", "L", "M"];
  const neq = (p, q) => `(m${p} != m${q}) + (V${p} != V${q}) + (d${p} != d${q})`;
  const dif = (p, q, a) => `if(${a} == 1, m${p} != m${q}, if(${a} == 2, V${p} != V${q}, d${p} != d${q}))`;
  const LIQ = { tr: ["yağ", "su", "tuzlu su"], en: ["oil", "water", "salt water"], de: ["Öl", "Wasser", "Salzwasser"] };
  // Bölüm 3'ün kurgu üreticisi: üç deneyde (K, L, M) iki etken değişir: X (kurguya özgü: derinlik / şekil / madde) ve V (hacim).
  // Kaldırma kuvveti (tamamen batık, su) yalnız V'ye bağlıdır: F = V / 100 N. Yargı 1: K–L ile X test edilebilir (V aynı, X farklı); yargı 2: L–M ile V (X aynı, V farklı).
  const nextV = (v) => `(${v} % 150 + 50)`;
  const dk = (o) => ({
    vars: {
      VK: { values: [50, 100, 150] }, iK: { min: 0, max: 2 }, s1: { values: [0, 1] }, o1: { values: [1, 2] }, s2: { values: [0, 1] }, o2: { values: [1, 2] }, s3: { values: [0, 1] },
      VL: `if(s1, VK, ${nextV("VK")})`, iL: "(iK + o1) % 3",
      iM: "if(s2, iL, (iL + o2) % 3)", VM: nextV("VL"),
      hK: "pick(iK + 1, 10, 20, 30)", hL: "pick(iL + 1, 10, 20, 30)", hM: "pick(iM + 1, 10, 20, 30)",
      GK: `VK * (${o.D("iK")}) / 100`, GL: `VL * (${o.D("iL")}) / 100`, GM: `VM * (${o.D("iM")}) / 100`,
      FK: "VK / 100", FL: "VL / 100", FM: "VM / 100", gK: "GK - FK", gL: "GL - FL", gM: "GM - FM",
    },
    where: ["abs(FM - gM) > 0.05"],
    statements: [
      { text: T(`K ve L deneyleri karşılaştırılarak kaldırma kuvvetinin ${o.x.tr} bağlı olup olmadığı test edilebilir.`, `Comparing experiments K and L can test whether the buoyant force depends on ${o.x.en}.`, `Durch den Vergleich der Versuche K und L lässt sich prüfen, ob die Auftriebskraft von ${o.x.de} abhängt.`), truth: "s1" },
      { text: T("L ve M deneyleri karşılaştırılarak kaldırma kuvvetinin cismin hacmine bağlı olup olmadığı test edilebilir.", "Comparing experiments L and M can test whether the buoyant force depends on the volume of the object.", "Durch den Vergleich der Versuche L und M lässt sich prüfen, ob die Auftriebskraft vom Volumen des Körpers abhängt."), truth: "s2" },
      { text: T("M deneyinde cisme etki eden kaldırma kuvveti {if:s3|{FM}|{gM}} N'dur.", "In experiment M the buoyant force on the object is {if:s3|{FM}|{gM}} N.", "Im Versuch M beträgt die Auftriebskraft auf den Körper {if:s3|{FM}|{gM}} N."), truth: "s3" },
    ],
    lures: [["1", "1", "1 - s3"]],
    text: o.text,
    steps: {
      tr: ["Bir etkenin kaldırma kuvvetine etkisini test etmek için karşılaştırılan iki deneyde yalnız o etken farklı olmalı, diğerleri aynı (kontrol edilen değişken) kalmalıdır.", `I. yargı: K ve L'de hacimler {VK} ve {VL} cm³ → {if:s1|hacim aynı, yalnız ${o.n.tr} farklı; test edilebilir, yargı doğrudur.|hacim de farklı, iki etken birlikte değişiyor; test edilemez, yargı yanlıştır.} II. yargı: L ve M'de ${o.n.tr} {if:s2|aynı, yalnız hacim ({VL} ve {VM} cm³) farklı; yargı doğrudur.|de farklı, iki etken birlikte değişiyor; yargı yanlıştır.}`, "III. yargı: kaldırma kuvveti havadaki ve sıvıdaki okumanın farkıdır: F<sub>M</sub> = {GM} − {gM} = {FM} N (kaldırma kuvveti yalnız hacme bağlıdır: V / 100). {if:s3|Verilen değer doğrudur.|Verilen değer sıvıdaki okumadır, kaldırma kuvveti değildir; yargı yanlıştır.}"],
      en: ["To test the effect of one factor on the buoyant force, only that factor may differ between the two compared experiments; the others stay the same (controlled variables).", `Statement I: K and L have volumes {VK} and {VL} cm³ → {if:s1|the volume is the same and only ${o.n.en} differs; it can be tested, so the statement is true.|the volume differs too, two factors change together; it cannot be tested, so the statement is false.} Statement II: in L and M ${o.n.en} is {if:s2|the same and only the volume ({VL} and {VM} cm³) differs; the statement is true.|different as well, two factors change together; the statement is false.}`, "Statement III: the buoyant force is the difference between the readings in air and in liquid: F<sub>M</sub> = {GM} − {gM} = {FM} N (it depends only on the volume: V / 100). {if:s3|The given value is correct.|The given value is the reading in the liquid, not the buoyant force; the statement is false.}"],
      de: ["Um den Einfluss eines Faktors auf die Auftriebskraft zu prüfen, darf sich zwischen den beiden verglichenen Versuchen nur dieser Faktor unterscheiden; die anderen bleiben gleich (kontrollierte Variablen).", `Aussage I: K und L haben die Volumina {VK} und {VL} cm³ → {if:s1|das Volumen ist gleich und nur ${o.n.de} unterscheidet sich; prüfbar, die Aussage ist richtig.|auch das Volumen ist verschieden, zwei Faktoren ändern sich zugleich; nicht prüfbar, die Aussage ist falsch.} Aussage II: bei L und M ist ${o.n.de} {if:s2|gleich und nur das Volumen ({VL} und {VM} cm³) verschieden; die Aussage ist richtig.|ebenfalls verschieden, zwei Faktoren ändern sich zugleich; die Aussage ist falsch.}`, "Aussage III: Die Auftriebskraft ist die Differenz der Anzeigen in Luft und in Flüssigkeit: F<sub>M</sub> = {GM} − {gM} = {FM} N (sie hängt nur vom Volumen ab: V / 100). {if:s3|Der angegebene Wert ist richtig.|Der angegebene Wert ist die Anzeige in der Flüssigkeit, nicht die Auftriebskraft; die Aussage ist falsch.}"],
    },
    figure: (v, f) => {
      const s = f.svg(344, 246), cxs = [66, 172, 278], sz = (V) => 18 + V / 150 * 20;
      s.add(f.line(14, 8, 330, 8));
      ["K", "L", "M"].forEach((n, j) => {
        const V = v["V" + n], h = o.depthVar ? v["h" + n] : 20, i = v["i" + n], cx = cxs[j], sy = 96, yc = sy + h * 2.2 + sz(V) / 2, uz = yc - sz(V) / 2 - 68;
        s.add(o.kap ? o.kap(f, cx, i) : f.kapSivi(cx - 48, 64, 96, 150, 118, {}), f.dinamometre(cx, 8, "", { uz: Math.max(uz, 20) }), o.draw(f, cx, yc, sz(V), i), f.text(cx - 26, 36, n, { size: 13 }));
        s.add(f.text(cx - 46, 226, f.t({ tr: "havada ", en: "in air ", de: "Luft " }) + f.n(v["G" + n], 2) + " N", { a: "start", size: 11, cls: "mut" }), f.text(cx - 46, 240, f.t({ tr: "sıvıda ", en: "in liquid ", de: "Fl. " }) + f.n(v["g" + n], 2) + " N", { a: "start", size: 11, cls: "mut" }));
        if (o.depthVar) s.add(f.line(cx - 14, sy, cx - 14, yc - sz(V) / 2, "dash"), f.text(cx - 17, (sy + yc - sz(V) / 2) / 2, f.n(h, 0) + " cm", { a: "end", size: 10, cls: "mut", halo: true }));
      });
      return s;
    },
  });
  add({
    id: "fiz9-kaldirma-deney-degisken-yargi", level: 3,
    // Satırlar doğrudan kurulur (ret örneklemesi s = 1 durumlarını seyrekleştirirdi): L, K'den; M, II. yargının
    // çiftindeki satırdan (q) türetilir. s = 1 → yalnız sorulan değişken değişir; s = 0 → sorulanla birlikte bir
    // değişken daha (b) değişir. Değişen değişkenin yeni değeri listede (o) adım ileridedir.
    vars: {
      imK: { min: 0, max: 2 }, iVK: { min: 0, max: 2 }, iK: { min: 0, max: 2 },
      a1: { min: 1, max: 3 }, s1: { values: [0, 1] }, e1: { values: [1, 2] },
      b1: "pick(a1, pick(e1, 2, 3), pick(e1, 1, 3), pick(e1, 1, 2))",
      o1m: { values: [1, 2] }, o1V: { values: [1, 2] }, o1d: { values: [1, 2] },
      imL: "if(a1 == 1 or (s1 == 0 and b1 == 1), (imK + o1m) % 3, imK)",
      iVL: "if(a1 == 2 or (s1 == 0 and b1 == 2), (iVK + o1V) % 3, iVK)",
      iL: "if(a1 == 3 or (s1 == 0 and b1 == 3), (iK + o1d) % 3, iK)",
      q: { values: [0, 1] },                                // II. yargının çifti: q = 1 → L–M, q = 0 → K–M
      imP: "if(q, imL, imK)", iVP: "if(q, iVL, iVK)", iP: "if(q, iL, iK)",
      a2: { min: 1, max: 3 }, s2: { values: [0, 1] }, e2: { values: [1, 2] },
      b2: "pick(a2, pick(e2, 2, 3), pick(e2, 1, 3), pick(e2, 1, 2))",
      o2m: { values: [1, 2] }, o2V: { values: [1, 2] }, o2d: { values: [1, 2] },
      imM: "if(a2 == 1 or (s2 == 0 and b2 == 1), (imP + o2m) % 3, imP)",
      iVM: "if(a2 == 2 or (s2 == 0 and b2 == 2), (iVP + o2V) % 3, iVP)",
      iM: "if(a2 == 3 or (s2 == 0 and b2 == 3), (iP + o2d) % 3, iP)",
      s3: { values: [0, 1] },
      mK: "pick(imK + 1, 200, 300, 400)", mL: "pick(imL + 1, 200, 300, 400)", mM: "pick(imM + 1, 200, 300, 400)",
      VK: "pick(iVK + 1, 50, 100, 150)", VL: "pick(iVL + 1, 50, 100, 150)", VM: "pick(iVM + 1, 50, 100, 150)",
      dK: "pick(iK + 1, 0.8, 1, 1.2)", dL: "pick(iL + 1, 0.8, 1, 1.2)", dM: "pick(iM + 1, 0.8, 1, 1.2)",
      GK: "mK / 100", GL: "mL / 100", GM: "mM / 100",                         // havada (N)
      FK: "VK * dK / 100", FL: "VL * dL / 100", FM: "VM * dM / 100",          // kaldırma kuvveti (N)
      gK: "GK - FK", gL: "GL - FL", gM: "GM - FM",                            // sıvıda (N)
      mP: "if(q, mL, mK)", VP: "if(q, VL, VK)", dP: "if(q, dL, dK)",
      y1: dif("K", "L", "a1"), y2: dif("P", "M", "a2"),
    },
    where: [
      // güvenlik: kurgu gereği sağlanır (s = 1 → tek fark; s = 0 → iki fark, biri sorulan değişken)
      `if(s1, ${dif("K", "L", "a1")} and ${neq("K", "L")} == 1, ${dif("K", "L", "a1")} and ${neq("K", "L")} == 2)`,
      `if(s2, ${dif("P", "M", "a2")} and ${neq("P", "M")} == 1, ${dif("P", "M", "a2")} and ${neq("P", "M")} == 2)`,
      "abs(FM - gM) > 0.05",
    ],
    statements: [
      {
        text: T(
          "K ve L deneyleri karşılaştırılarak kaldırma kuvvetinin " + chain("a1", ["cismin kütlesine", "cismin hacmine", "sıvının özkütlesine"]) + " bağlı olup olmadığı test edilebilir.",
          "Comparing experiments K and L can test whether the buoyant force depends on " + chain("a1", ["the mass of the object", "the volume of the object", "the density of the liquid"]) + ".",
          "Durch den Vergleich der Versuche K und L lässt sich prüfen, ob die Auftriebskraft von " + chain("a1", ["der Masse des Körpers", "dem Volumen des Körpers", "der Dichte der Flüssigkeit"]) + " abhängt.",
        ),
        truth: "s1",
      },
      {
        text: T(
          "{if:q|L|K} ve M deneyleri karşılaştırılarak kaldırma kuvvetinin " + chain("a2", ["cismin kütlesine", "cismin hacmine", "sıvının özkütlesine"]) + " bağlı olup olmadığı test edilebilir.",
          "Comparing experiments {if:q|L|K} and M can test whether the buoyant force depends on " + chain("a2", ["the mass of the object", "the volume of the object", "the density of the liquid"]) + ".",
          "Durch den Vergleich der Versuche {if:q|L|K} und M lässt sich prüfen, ob die Auftriebskraft von " + chain("a2", ["der Masse des Körpers", "dem Volumen des Körpers", "der Dichte der Flüssigkeit"]) + " abhängt.",
        ),
        truth: "s2",
      },
      {
        text: T("M deneyinde cisme etki eden kaldırma kuvveti {if:s3|{FM}|{gM}} N'dur.",
          "In experiment M the buoyant force on the object is {if:s3|{FM}|{gM}} N.",
          "Im Versuch M beträgt die Auftriebskraft auf den Körper {if:s3|{FM}|{gM}} N."),
        truth: "s3",
      },
    ],
    lures: [["y1", "y2", "1 - s3"]],
    text: T(
      "Bir öğrenci, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu araştırmak için türdeş cisimleri dinamometreye asıp önce havada, sonra bir sıvının içine tamamen daldırarak ölçüm yapıyor. Üç deneyin verileri tabloda verilmiştir. Buna göre,",
      "To investigate which variables the buoyant force depends on, a student hangs uniform objects from a spring balance and takes readings first in air and then with the object fully immersed in a liquid. The data from three experiments are given in the table. Accordingly,",
      "Um zu untersuchen, wovon die Auftriebskraft abhängt, hängt eine Schülerin homogene Körper an einen Kraftmesser und misst zuerst in Luft und dann bei vollständigem Eintauchen in eine Flüssigkeit. Die Daten dreier Versuche stehen in der Tabelle.",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 196);
      const L = LIQ[f.lang] || LIQ.tr;
      const H = f.t({ tr: ["Deney", "Kütle (g)", "Hacim (cm³)", "Sıvı", "d_{sıvı} (g/cm³)", "Havada (N)", "Sıvıda (N)"],
        en: ["Experiment", "Mass (g)", "Volume (cm³)", "Liquid", "d_{liquid} (g/cm³)", "In air (N)", "In liquid (N)"],
        de: ["Versuch", "Masse (g)", "Volumen (cm³)", "Flüssigkeit", "d_{Fl} (g/cm³)", "In Luft (N)", "Eingetaucht (N)"] });
      const col = (key, fmt) => ROW.map((n) => fmt(v[key + n]));
      s.add(f.table(4, 4, [136, 66, 66, 66], 26, [
        [H[0], ...ROW],
        [H[1], ...col("m", f.n)], [H[2], ...col("V", f.n)],
        [H[3], ...col("i", (i) => L[i])], [H[4], ...col("d", f.n)],
        [H[5], ...col("G", f.n)], [H[6], ...col("g", f.n)],
      ]));
      return s;
    },
    scenarios: [
      {}, // 1: veri tablosu (K, L, M deneyleri)
      dk({ // 2: cismin sıvı içindeki derinliği
        depthVar: true, D: () => "2.5",
        x: { tr: "cismin sıvı içindeki derinliğine", en: "the depth of the object in the liquid", de: "der Tiefe des Körpers in der Flüssigkeit" },
        n: { tr: "derinlik", en: "the depth", de: "die Tiefe" },
        draw: (f, cx, cy, sz) => f.cisimSekli(cx, cy, sz, sz, "tas"),
        text: T(
          "Bir öğrenci, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu araştırmak için taş cisimleri dinamometreye asıp suyun içine tamamen daldırıyor; cisimler farklı derinliklerde tutuluyor. Üç deney düzeneği ve dinamometre okumaları şekilde verilmiştir (hacim büyüdükçe cisim büyük çizilmiştir). Buna göre,",
          "To investigate which variables the buoyant force depends on, a student hangs stone objects from a spring balance and lowers them completely into water, holding them at different depths. The three set-ups and the spring-balance readings are shown in the figure (a larger volume is drawn as a larger object). Accordingly,",
          "Um zu untersuchen, wovon die Auftriebskraft abhängt, hängt eine Schülerin Steinkörper an einen Kraftmesser und taucht sie vollständig in Wasser, wobei sie in verschiedenen Tiefen gehalten werden. Die drei Versuchsaufbauten und die Anzeigen sind in der Abbildung dargestellt (ein größeres Volumen ist als größerer Körper gezeichnet). Demnach gilt:",
        ),
      }),
      dk({ // 3: cismin şekli
        D: () => "2.5",
        x: { tr: "cismin şekline", en: "the shape of the object", de: "der Form des Körpers" },
        n: { tr: "şekil", en: "the shape", de: "die Form" },
        draw: (f, cx, cy, sz, i) => (i === 0 ? f.cisimSekli(cx, cy, sz, sz, "blok") : i === 1 ? f.cisimSekli(cx, cy, sz * 0.8, sz * 1.25, "silindir") : f.cisimSekli(cx, cy, sz * 1.15, sz * 1.15, "kure")),
        text: T(
          "Bir öğrenci, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu araştırmak için aynı maddeden yapılmış küp, silindir ve küre biçimli cisimleri dinamometreye asıp aynı derinlikte tamamen suya daldırıyor. Üç deney düzeneği ve dinamometre okumaları şekilde verilmiştir (hacim büyüdükçe cisim büyük çizilmiştir). Buna göre,",
          "To investigate which variables the buoyant force depends on, a student hangs cube-, cylinder- and sphere-shaped objects made of the same material from a spring balance and lowers them completely into water at the same depth. The three set-ups and the readings are shown in the figure (a larger volume is drawn as a larger object). Accordingly,",
          "Um zu untersuchen, wovon die Auftriebskraft abhängt, hängt eine Schülerin würfel-, zylinder- und kugelförmige Körper aus demselben Material an einen Kraftmesser und taucht sie in gleicher Tiefe vollständig in Wasser. Die drei Versuchsaufbauten und die Anzeigen sind in der Abbildung dargestellt (ein größeres Volumen ist als größerer Körper gezeichnet). Demnach gilt:",
        ),
      }),
      dk({ // 4: cismin yapıldığı madde
        D: (iv) => `pick(${iv} + 1, 2.7, 7.8, 11.3)`,
        x: { tr: "cismin yapıldığı maddeye (özkütlesine)", en: "the material (density) of the object", de: "dem Material (der Dichte) des Körpers" },
        n: { tr: "madde", en: "the material", de: "das Material" },
        draw: (f, cx, cy, sz, i) => f.cisimSekli(cx, cy, sz, sz, "blok", { et: ["Al", "Fe", "Pb"][i], size: 12 }),
        text: T(
          "Bir öğrenci, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu araştırmak için alüminyum (Al, 2,7 g/cm³), demir (Fe, 7,8 g/cm³) ve kurşun (Pb, 11,3 g/cm³) küpleri dinamometreye asıp aynı derinlikte tamamen suya daldırıyor. Üç deney düzeneği ve dinamometre okumaları şekilde verilmiştir (hacim büyüdükçe küp büyük çizilmiştir). Buna göre,",
          "To investigate which variables the buoyant force depends on, a student hangs aluminium (Al, 2.7 g/cm³), iron (Fe, 7.8 g/cm³) and lead (Pb, 11.3 g/cm³) cubes from a spring balance and lowers them completely into water at the same depth. The three set-ups and the readings are shown in the figure (a larger volume is drawn as a larger cube). Accordingly,",
          "Um zu untersuchen, wovon die Auftriebskraft abhängt, hängt eine Schülerin Würfel aus Aluminium (Al, 2,7 g/cm³), Eisen (Fe, 7,8 g/cm³) und Blei (Pb, 11,3 g/cm³) an einen Kraftmesser und taucht sie in gleicher Tiefe vollständig in Wasser. Die drei Versuchsaufbauten und die Anzeigen sind in der Abbildung dargestellt (ein größeres Volumen ist als größerer Würfel gezeichnet). Demnach gilt:",
        ),
      }),
      dk({ // 5: kaptaki sıvı miktarı (kabın genişliği)
        D: () => "2.5",
        x: { tr: "kaptaki sıvı miktarına", en: "the amount of liquid in the container", de: "der Flüssigkeitsmenge im Gefäß" },
        n: { tr: "sıvı miktarı", en: "the amount of liquid", de: "die Flüssigkeitsmenge" },
        kap: (f, cx, i) => { const w = [64, 96, 124][i]; return f.kapSivi(cx - w / 2, 64, w, 150, 118, {}); },
        draw: (f, cx, cy, sz) => f.cisimSekli(cx, cy, sz, sz, "tas"),
        text: T(
          "Bir öğrenci, kaldırma kuvvetinin hangi değişkenlere bağlı olduğunu araştırmak için taş cisimleri dinamometreye asıp farklı genişlikteki kaplarda bulunan suyun içine aynı derinlikte tamamen daldırıyor (kaplardaki su yüksekliği aynıdır, su miktarları farklıdır). Üç deney düzeneği ve dinamometre okumaları şekilde verilmiştir (hacim büyüdükçe cisim büyük çizilmiştir). Buna göre,",
          "To investigate which variables the buoyant force depends on, a student hangs stone objects from a spring balance and lowers them completely, at the same depth, into water in containers of different widths (the water level is the same, the amounts of water differ). The three set-ups and the readings are shown in the figure (a larger volume is drawn as a larger object). Accordingly,",
          "Um zu untersuchen, wovon die Auftriebskraft abhängt, hängt eine Schülerin Steinkörper an einen Kraftmesser und taucht sie in gleicher Tiefe vollständig in Wasser in Gefäßen verschiedener Breite (der Wasserstand ist gleich, die Wassermengen sind verschieden). Die drei Versuchsaufbauten und die Anzeigen sind in der Abbildung dargestellt (ein größeres Volumen ist als größerer Körper gezeichnet). Demnach gilt:",
        ),
      }),
    ],
  });

  // ---------- 4) Aynı cisim dört sıvıda: kaldırma kuvvetlerinin sıralanması (FİZ.9.3.5) ----------
  // Yüzen/askıda cisimde F = G; batan cisimde F = V · d_sıvı · g < G.
  // Yanılgılar: kaldırma kuvveti her zaman sıvının özkütlesiyle artar; batan hacim büyükse kuvvet büyüktür.
  // Cisim en az iki sıvıda yüzer (yüzdüğü sıvılarda kuvvetler eşittir); böylece "özkütle sırası" yanılgısı doğruyla çakışmaz.
  const DS = [0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.5];
  const L4 = ["K", "L", "M", "N"];
  const sum4 = (fn) => L4.map(fn).join(" + ");
  add({
    id: "fiz9-kaldirma-ayni-cisim-dort-sivi-siralama", level: 2,
    vars: {
      m: { values: [60, 80, 90, 105, 120, 150, 180, 220] },
      V: { values: [100, 120, 150, 200] },
      dK: { values: DS }, dL: { values: DS }, dM: { values: DS }, dN: { values: DS },
      dc: "m / V",
      FK: "min(m, V * dK)", FL: "min(m, V * dL)", FM: "min(m, V * dM)", FN: "min(m, V * dN)",   // gram-kuvvet
      bK: "min(V, m / dK)", bL: "min(V, m / dL)", bM: "min(V, m / dM)", bN: "min(V, m / dN)",   // batan hacim
      nf: sum4((x) => `(d${x} > dc)`),
    },
    where: [
      "dK != dL", "dK != dM", "dK != dN", "dL != dM", "dL != dN", "dM != dN",
      ...L4.map((x) => `abs(dc - d${x}) > 0.01`),
      "nf >= 2", "nf <= 3", "dc >= 0.5", "dc <= 1.4",
    ],
    items: { K: "FK", L: "FL", M: "FM", N: "FN" },
    lures: [{ K: "dK", L: "dL", M: "dM", N: "dN" }, { K: "bK", L: "bL", M: "bM", N: "bN" }],
    symbol: "F",
    text: T(
      "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir cisim, sırasıyla özkütleleri {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu derin K, L, M ve N kaplarına ayrı ayrı bırakılıyor. Cisim her kapta dengeye geldiğinde ona etki eden kaldırma kuvvetlerinin büyüklükleri F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> ve F<sub>N</sub> arasındaki ilişki nedir? (Kaplar, cismin tamamen batabileceği kadar derindir.)",
      "A uniform object of mass {m} g and volume {V} cm³ is placed, one at a time, into deep containers K, L, M and N holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³ respectively. How are the magnitudes F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> and F<sub>N</sub> of the buoyant forces on the object related once it is in equilibrium in each container? (The containers are deep enough for the object to be fully submerged.)",
      "Ein homogener Körper der Masse {m} g und mit dem Volumen {V} cm³ wird nacheinander in die tiefen Gefäße K, L, M und N gegeben, die Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ enthalten. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub>, F<sub>M</sub> und F<sub>N</sub> der Auftriebskräfte auf den Körper, wenn er in jedem Gefäß im Gleichgewicht ist? (Die Gefäße sind tief genug, dass der Körper ganz untertauchen kann.)",
    ),
    scenarios: [
      {}, // 1: aynı cisim dört sıvıda, kaldırma kuvvetleri
      { // 2: aynı cisim dört sıvıda, sıvı içinde kalan hacimler
        items: { K: "bK", L: "bL", M: "bM", N: "bN" },
        lures: [{ K: "dK", L: "dL", M: "dM", N: "dN" }, { K: "FK", L: "FL", M: "FM", N: "FN" }],
        symbol: "V",
        text: T(
          "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir ahşap blok, özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu derin K, L, M ve N tanklarına ayrı ayrı bırakılıyor. Blok her tankta dengeye geldiğinde bloğun sıvının içinde kalan hacimleri V<sub>K</sub>, V<sub>L</sub>, V<sub>M</sub> ve V<sub>N</sub> arasındaki ilişki nedir?",
          "A uniform wooden block of mass {m} g and volume {V} cm³ is released one at a time into deep tanks K, L, M and N holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³. Once the block is at rest in each tank, how are the volumes V<sub>K</sub>, V<sub>L</sub>, V<sub>M</sub> and V<sub>N</sub> of the block that are inside the liquid related?",
          "Ein homogener Holzblock der Masse {m} g und des Volumens {V} cm³ wird nacheinander in tiefe Tanks K, L, M und N mit Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ gegeben. Wie verhalten sich die in die Flüssigkeit eingetauchten Volumina V<sub>K</sub>, V<sub>L</sub>, V<sub>M</sub> und V<sub>N</sub> des Blocks, wenn er in jedem Tank zur Ruhe gekommen ist?",
        ),
        steps: {
          tr: ["Blok yoğunluğu d<sub>blok</sub> = m / V = {=m/V:2} g/cm³. Sıvı daha yoğun ya da eşitse blok yüzer ve batan hacim V<sub>batan</sub> = m / d<sub>sıvı</sub> olur; sıvı daha az yoğunsa blok tamamen batar (V<sub>batan</sub> = V = {V} cm³).", "K: {=min(V,m/dK):1}, L: {=min(V,m/dL):1}, M: {=min(V,m/dM):1}, N: {=min(V,m/dN):1} cm³.", "Bu değerler karşılaştırılarak sıralama yapılır. (Sık hata: sıvının özkütlesi büyük olan kapta daha çok batacağını sanmak; yüzen blok yoğun sıvıda daha az batar.)"],
          en: ["Block density ρ<sub>block</sub> = m / V = {=m/V:2} g/cm³. If the liquid is denser or equal, the block floats and V<sub>sub</sub> = m / ρ<sub>liquid</sub>; if the liquid is less dense the block sinks completely (V<sub>sub</sub> = V = {V} cm³).", "K: {=min(V,m/dK):1}, L: {=min(V,m/dL):1}, M: {=min(V,m/dM):1}, N: {=min(V,m/dN):1} cm³.", "Comparing these values gives the order. (Common mistake: thinking the block sinks in more in the denser liquid; a floating block sinks in less in a denser liquid.)"],
          de: ["Blockdichte ρ<sub>Block</sub> = m / V = {=m/V:2} g/cm³. Ist die Flüssigkeit dichter oder gleich dicht, schwimmt der Block und V<sub>ein</sub> = m / ρ<sub>Fl</sub>; ist sie weniger dicht, sinkt der Block vollständig (V<sub>ein</sub> = V = {V} cm³).", "K: {=min(V,m/dK):1}, L: {=min(V,m/dL):1}, M: {=min(V,m/dM):1}, N: {=min(V,m/dN):1} cm³.", "Der Vergleich dieser Werte ergibt die Reihenfolge. (Häufiger Fehler: zu glauben, der Block tauche in der dichteren Flüssigkeit tiefer ein; ein schwimmender Block taucht in dichterer Flüssigkeit weniger ein.)"],
        },
      },
      { // 3: ağır cisim dinamometreyle her sıvıya tamamen daldırılır: dinamometre okumaları
        vars: { m: { values: [300, 360, 450, 540] }, V: { values: [100, 120, 150, 200] }, dK: { values: DS }, dL: { values: DS }, dM: { values: DS }, dN: { values: DS }, dc: "m / V", TK: "m - V * dK", TL: "m - V * dL", TM: "m - V * dM", TN: "m - V * dN" },
        where: ["dK != dL", "dK != dM", "dK != dN", "dL != dM", "dL != dN", "dM != dN", "dc >= 2", "dc <= 4.5"],
        items: { K: "TK", L: "TL", M: "TM", N: "TN" },
        lures: [{ K: "dK", L: "dL", M: "dM", N: "dN" }, { K: "1", L: "1", M: "1", N: "1" }],
        symbol: "T",
        text: T(
          "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir metal cisim dinamometreye asılıyor ve özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu K, L, M ve N kaplarına ayrı ayrı tamamen daldırılıyor. Dinamometre okumaları T<sub>K</sub>, T<sub>L</sub>, T<sub>M</sub> ve T<sub>N</sub> arasındaki ilişki nedir?",
          "A uniform metal object of mass {m} g and volume {V} cm³ hangs from a spring scale and is completely immersed, one at a time, in containers K, L, M and N holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³. How are the spring-scale readings T<sub>K</sub>, T<sub>L</sub>, T<sub>M</sub> and T<sub>N</sub> related?",
          "Ein homogener Metallkörper der Masse {m} g und des Volumens {V} cm³ hängt an einem Kraftmesser und wird nacheinander vollständig in die Gefäße K, L, M und N mit Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ getaucht. Wie verhalten sich die Anzeigen T<sub>K</sub>, T<sub>L</sub>, T<sub>M</sub> und T<sub>N</sub>?",
        ),
        steps: {
          tr: ["Cisim tamamen batık olduğundan T = G − F<sub>k</sub> = m · g − V · d<sub>sıvı</sub> · g. Gram-kuvvet cinsinden (g çarpanı ortak): T ∝ m − V · d<sub>sıvı</sub>.", "K: {=m-V*dK:1}, L: {=m-V*dL:1}, M: {=m-V*dM:1}, N: {=m-V*dN:1} (gf).", "Sıvı yoğunluğu arttıkça okuma azalır; sıralama bu değerlerden yapılır. (Sık hata: okumayı kaldırma kuvveti sanmak ve ters sıralamak.)"],
          en: ["The object is completely submerged, so T = W − F<sub>b</sub> = m · g − V · ρ<sub>liquid</sub> · g. In gram-force (common factor g): T ∝ m − V · ρ<sub>liquid</sub>.", "K: {=m-V*dK:1}, L: {=m-V*dL:1}, M: {=m-V*dM:1}, N: {=m-V*dN:1} (gf).", "The denser the liquid, the smaller the reading; the order follows from these values. (Common mistake: taking the reading for the buoyant force and reversing the order.)"],
          de: ["Der Körper ist vollständig eingetaucht, also T = F<sub>G</sub> − F<sub>A</sub> = m · g − V · ρ<sub>Fl</sub> · g. In Gramm-Kraft (gemeinsamer Faktor g): T ∝ m − V · ρ<sub>Fl</sub>.", "K: {=m-V*dK:1}, L: {=m-V*dL:1}, M: {=m-V*dM:1}, N: {=m-V*dN:1} (gf).", "Je dichter die Flüssigkeit, desto kleiner die Anzeige; die Reihenfolge ergibt sich aus diesen Werten. (Häufiger Fehler: die Anzeige für die Auftriebskraft halten und die Reihenfolge umkehren.)"],
        },
      },
      { // 4: hafif cisim tabana iple bağlı: ip gerilmeleri
        vars: { m: { values: [60, 80, 90, 105] }, V: { values: [150, 200, 250] }, dK: { values: DS }, dL: { values: DS }, dM: { values: DS }, dN: { values: DS }, dc: "m / V", TK: "V * dK - m", TL: "V * dL - m", TM: "V * dM - m", TN: "V * dN - m" },
        where: ["dK != dL", "dK != dM", "dK != dN", "dL != dM", "dL != dN", "dM != dN", "dc <= 0.6", "dc >= 0.24", "dK > dc", "dL > dc", "dM > dc", "dN > dc"],
        items: { K: "TK", L: "TL", M: "TM", N: "TN" },
        lures: [{ K: "m - V * dK", L: "m - V * dL", M: "m - V * dM", N: "m - V * dN" }, { K: "1", L: "1", M: "1", N: "1" }],
        symbol: "T",
        text: T(
          "Kütlesi {m} g, hacmi {V} cm³ olan türdeş bir plastik top, özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvıların bulunduğu derin K, L, M ve N kaplarının tabanına ayrı ayrı bir iple bağlanıyor ve her kapta tamamen sıvının içinde dengede duruyor. İplerdeki gerilme kuvvetleri T<sub>K</sub>, T<sub>L</sub>, T<sub>M</sub> ve T<sub>N</sub> arasındaki ilişki nedir?",
          "A uniform plastic ball of mass {m} g and volume {V} cm³ is tied by a string to the bottom of each of the deep containers K, L, M and N, holding liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³, and stays at rest completely under the surface in each. How are the tensions T<sub>K</sub>, T<sub>L</sub>, T<sub>M</sub> and T<sub>N</sub> in the strings related?",
          "Ein homogener Plastikball der Masse {m} g und des Volumens {V} cm³ wird nacheinander mit einem Faden am Boden der tiefen Gefäße K, L, M und N mit Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ befestigt und ruht in jedem Gefäß vollständig untergetaucht. Wie verhalten sich die Fadenkräfte T<sub>K</sub>, T<sub>L</sub>, T<sub>M</sub> und T<sub>N</sub>?",
        ),
        steps: {
          tr: ["Top her kapta hafiftir ve tamamen batık tutulur: T = F<sub>k</sub> − G = V · d<sub>sıvı</sub> · g − m · g. Gram-kuvvet cinsinden: T ∝ V · d<sub>sıvı</sub> − m.", "K: {=V*dK-m:1}, L: {=V*dL-m:1}, M: {=V*dM-m:1}, N: {=V*dN-m:1} (gf).", "Sıvı yoğunluğu arttıkça gerilme artar; sıralama bu değerlerdendir. (Sık hata: ağırlığı çıkarmayı unutmak.)"],
          en: ["The ball is lighter than every liquid and is held completely submerged: T = F<sub>b</sub> − W = V · ρ<sub>liquid</sub> · g − m · g. In gram-force: T ∝ V · ρ<sub>liquid</sub> − m.", "K: {=V*dK-m:1}, L: {=V*dL-m:1}, M: {=V*dM-m:1}, N: {=V*dN-m:1} (gf).", "The denser the liquid, the larger the tension; the order follows from these values. (Common mistake: forgetting to subtract the weight.)"],
          de: ["Der Ball ist leichter als jede Flüssigkeit und wird vollständig untergetaucht gehalten: T = F<sub>A</sub> − F<sub>G</sub> = V · ρ<sub>Fl</sub> · g − m · g. In Gramm-Kraft: T ∝ V · ρ<sub>Fl</sub> − m.", "K: {=V*dK-m:1}, L: {=V*dL-m:1}, M: {=V*dM-m:1}, N: {=V*dN-m:1} (gf).", "Je dichter die Flüssigkeit, desto größer die Fadenkraft; die Reihenfolge ergibt sich aus diesen Werten. (Häufiger Fehler: das Abziehen der Gewichtskraft vergessen.)"],
        },
      },
      { // 5: terazideki kaplar: dinamometreden asılı cisim daldırılınca terazi okumasının artışı
        vars: { V: { values: [100, 120, 150, 200] }, dK: { values: DS }, dL: { values: DS }, dM: { values: DS }, dN: { values: DS }, DK: "V * dK", DL: "V * dL", DM: "V * dM", DN: "V * dN" },
        where: ["dK != dL", "dK != dM", "dK != dN", "dL != dM", "dL != dN", "dM != dN"],
        items: { K: "DK", L: "DL", M: "DM", N: "DN" },
        lures: [{ K: "1 / dK", L: "1 / dL", M: "1 / dM", N: "1 / dN" }],
        symbol: "Δm",
        text: T(
          "Özkütleleri sırasıyla {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ ve {dN} g/cm³ olan sıvılarla ağızlarına kadar doldurulmuş K, L, M ve N kapları ayrı ayrı terazilere konuyor. Hacmi {V} cm³ olan bir cisim bir iple tutularak her kaptaki sıvıya, kaba ve kabın tabanına değmeden tamamen daldırılıyor; sıvı taşmıyor. Terazilerin okumalarındaki artışlar Δm<sub>K</sub>, Δm<sub>L</sub>, Δm<sub>M</sub> ve Δm<sub>N</sub> arasındaki ilişki nedir?",
          "Containers K, L, M and N, each filled to the brim with liquids of densities {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ and {dN} g/cm³, are placed on separate scales. An object of volume {V} cm³ held on a string is completely immersed in the liquid of each container without touching the sides or the bottom; the liquid does not overflow. How are the increases Δm<sub>K</sub>, Δm<sub>L</sub>, Δm<sub>M</sub> and Δm<sub>N</sub> in the scale readings related?",
          "Die Gefäße K, L, M und N, bis zum Rand mit Flüssigkeiten der Dichten {dK} g/cm³, {dL} g/cm³, {dM} g/cm³ und {dN} g/cm³ gefüllt, stehen auf getrennten Waagen. Ein an einem Faden gehaltener Körper mit dem Volumen {V} cm³ wird in jedem Gefäß vollständig in die Flüssigkeit getaucht, ohne Wand oder Boden zu berühren; nichts läuft über. Wie verhalten sich die Zunahmen Δm<sub>K</sub>, Δm<sub>L</sub>, Δm<sub>M</sub> und Δm<sub>N</sub> der Waagenanzeigen?",
        ),
        steps: {
          tr: ["Cisim sıvıya F<sub>k</sub> = V · d<sub>sıvı</sub> · g büyüklüğünde yukarı kuvvet uygular; tepki olarak sıvıya aynı büyüklükte aşağı kuvvet uygular ve terazi bu kadar fazla gösterir: Δm = V · d<sub>sıvı</sub>.", "K: {=V*dK:1}, L: {=V*dL:1}, M: {=V*dM:1}, N: {=V*dN:1} g.", "Hacim aynı olduğundan artışlar sıvıların özkütleleriyle aynı sıradadır. (Sık hata: yüksek yoğunluk = az artış sanmak.)"],
          en: ["The liquid pushes up on the object with F<sub>b</sub> = V · ρ<sub>liquid</sub> · g; as the reaction, the object pushes down on the liquid with the same force, so the scale reads that much more: Δm = V · ρ<sub>liquid</sub>.", "K: {=V*dK:1}, L: {=V*dL:1}, M: {=V*dM:1}, N: {=V*dN:1} g.", "The volume is the same, so the increases are in the same order as the liquid densities. (Common mistake: thinking higher density gives a smaller increase.)"],
          de: ["Die Flüssigkeit drückt mit F<sub>A</sub> = V · ρ<sub>Fl</sub> · g nach oben auf den Körper; als Gegenkraft drückt der Körper mit derselben Kraft nach unten auf die Flüssigkeit, die Waage zeigt entsprechend mehr an: Δm = V · ρ<sub>Fl</sub>.", "K: {=V*dK:1}, L: {=V*dL:1}, M: {=V*dM:1}, N: {=V*dN:1} g.", "Das Volumen ist gleich, die Zunahmen liegen also in derselben Reihenfolge wie die Flüssigkeitsdichten. (Häufiger Fehler: zu glauben, höhere Dichte ergebe eine kleinere Zunahme.)"],
        },
      },
    ],
  });

  // ---------- 5) Yazılı: nehirde duba (MEB yazılı biçimi, kısmi puanlı, FİZ.9.3.6) ----------
  QB.add({
    id: "yazili-kaldirma-duba",
    subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
    outcome: "FİZ.9.3.6",
    vars: {
      a: { values: [10, 12, 15, 16, 20] },
      b: { values: [4, 5, 6] },
      H: { values: [2, 2.5, 3] },
      M: { values: [24, 30, 36, 40, 48, 60] },              // boş duba (ton)
      mc: { values: [20, 30, 40, 50, 60, 80, 100] },        // yük (ton)
      Ab: "a * b",
      h0: "M / Ab",                                         // boş hâlde batma derinliği (m)
      F: "(M + mc) * 1000 * 10 / 1000",                     // yüklüyken alt yüzeydeki basınç kuvveti (kN)
      h1: "(M + mc) / Ab",
      mx: "Ab * (H - 0.5) - M",                             // 0,5 m borda kalacak biçimde en büyük yük (ton)
    },
    where: [isInt("h0 * 100"), isInt("mx"), "h1 <= H - 0.5", "mx > mc"],
    text: T(
      "Bir nehirde yük taşımak için kullanılan dikdörtgenler prizması biçimindeki çelik bir dubanın taban boyutları {a} m × {b} m, yüksekliği {H} m'dir. Boş dubanın kütlesi {M} tondur. Duba suda dik ve yatay olarak yüzmektedir. (d<sub>nehir</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
      "A steel pontoon shaped like a rectangular box, used for carrying cargo on a river, has a base of {a} m × {b} m and a height of {H} m. The empty pontoon has a mass of {M} tonnes. It floats upright and level in the water. (ρ<sub>river</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
      "Ein quaderförmiger Stahlponton für den Gütertransport auf einem Fluss hat eine Grundfläche von {a} m × {b} m und eine Höhe von {H} m. Der leere Ponton hat die Masse {M} t. Er schwimmt aufrecht und waagerecht im Wasser. (ρ<sub>Fluss</sub> = 1000 kg/m³, g = 10 m/s², 1 t = 1000 kg; den Luftdruck nicht berücksichtigen.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "m", answer: "h0", decimals: 2,
        text: T("Boş duba suya kaç m batar?", "How deep, in m, does the empty pontoon sink into the water?", "Wie tief (in m) taucht der leere Ponton ins Wasser ein?"),
        partial: [{ points: 1, text: T("Yüzme koşulunu yazar: kaldırma kuvveti = ağırlık (V<sub>batan</sub> · d · g = m · g).",
          "Writes the floating condition: buoyant force = weight (V<sub>sub</sub> · ρ · g = m · g).",
          "Schreibt die Schwimmbedingung: Auftriebskraft = Gewichtskraft (V<sub>eingetaucht</sub> · ρ · g = m · g).") }],
        solution: T("Yüzen cisimde F<sub>k</sub> = G: {a} · {b} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.",
          "For a floating body F<sub>b</sub> = G: {a} · {b} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.",
          "Für einen schwimmenden Körper gilt F<sub>A</sub> = G: {a} · {b} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m."),
      },
      {
        kind: "number", points: 3, unit: "kN", answer: "F", decimals: 0,
        text: T("Dubaya {mc} ton yük konuyor. Bu durumda suyun dubanın alt (taban) yüzeyine uyguladığı basınç kuvveti kaç kN'dur?",
          "{mc} tonnes of cargo are loaded onto the pontoon. What force, in kN, does the water pressure then exert on the bottom face of the pontoon?",
          "Der Ponton wird mit {mc} t Ladung beladen. Welche Kraft in kN übt der Wasserdruck dann auf die Bodenfläche des Pontons aus?"),
        partial: [{ points: 1, text: T("Yüklü dubanın batma derinliğini bulur: h = {=M+mc} / {Ab} = {h1:2} m.",
          "Finds the draught of the loaded pontoon: h = {=M+mc} / {Ab} = {h1:2} m.",
          "Bestimmt die Eintauchtiefe des beladenen Pontons: h = {=M+mc} / {Ab} = {h1:2} m.") }],
        solution: T("Batma derinliği h = ({M} + {mc}) / {Ab} = {h1:2} m. Tabandaki basınç P = h · d · g = {=h1*10000:0} Pa; kuvvet F = P · A = {=h1*10000:0} · {Ab} = {=F*1000:0} N = {F} kN. Yan yüzeylerdeki kuvvetler birbirini götürdüğünden bu kuvvet kaldırma kuvvetine, yani toplam ağırlığa ({=M+mc} t · 10 = {F} kN) eşittir.",
          "Draught h = ({M} + {mc}) / {Ab} = {h1:2} m. Pressure on the bottom P = h · ρ · g = {=h1*10000:0} Pa; force F = P · A = {=h1*10000:0} · {Ab} = {=F*1000:0} N = {F} kN. The forces on the side faces cancel, so this force is the buoyant force and equals the total weight ({=M+mc} t · 10 = {F} kN).",
          "Eintauchtiefe h = ({M} + {mc}) / {Ab} = {h1:2} m. Druck am Boden p = h · ρ · g = {=h1*10000:0} Pa; Kraft F = p · A = {=h1*10000:0} · {Ab} = {=F*1000:0} N = {F} kN. Die Kräfte auf die Seitenflächen heben sich auf; diese Kraft ist also die Auftriebskraft und gleich der gesamten Gewichtskraft ({=M+mc} t · 10 = {F} kN)."),
      },
      {
        kind: "number", points: 3, unit: T("ton", "t", "t"), answer: "mx", decimals: 0,
        text: T("Güvenlik için dubanın su üstünde kalan yüksekliği en az 0,5 m olmalıdır. Duba en çok kaç ton yük taşıyabilir?",
          "For safety, at least 0.5 m of the pontoon's height must stay above the water. What is the largest load, in tonnes, the pontoon can carry?",
          "Aus Sicherheitsgründen müssen mindestens 0,5 m der Pontonhöhe über dem Wasser bleiben. Wie viele Tonnen Ladung kann der Ponton höchstens tragen?"),
        partial: [{ points: 1, text: T("En büyük batma derinliğini {H} − 0,5 = {=H-0.5} m olarak alır.",
          "Takes the largest draught as {H} − 0.5 = {=H-0.5} m.",
          "Setzt die größte Eintauchtiefe zu {H} − 0,5 = {=H-0.5} m an.") }],
        solution: T("En büyük batan hacim: {Ab} · {=H-0.5} = {=Ab*(H-0.5)} m³ → en büyük kaldırma kuvveti {=Ab*(H-0.5)} t'luk kütlenin ağırlığını dengeler. Yük: {=Ab*(H-0.5)} − {M} = {mx} ton.",
          "Largest submerged volume: {Ab} · {=H-0.5} = {=Ab*(H-0.5)} m³ → the largest buoyant force balances the weight of {=Ab*(H-0.5)} t. Load: {=Ab*(H-0.5)} − {M} = {mx} t.",
          "Größtes eingetauchtes Volumen: {Ab} · {=H-0.5} = {=Ab*(H-0.5)} m³ → die größte Auftriebskraft trägt die Gewichtskraft von {=Ab*(H-0.5)} t. Ladung: {=Ab*(H-0.5)} − {M} = {mx} t."),
      },
      {
        kind: "select", points: 2,
        text: T("Yüklü duba, nehrin döküldüğü denize (d<sub>deniz</sub> = 1025 kg/m³) geçiyor. Dubanın batma derinliği nasıl değişir?",
          "The loaded pontoon moves from the river into the sea (ρ<sub>sea</sub> = 1025 kg/m³). How does its draught change?",
          "Der beladene Ponton fährt vom Fluss ins Meer (ρ<sub>Meer</sub> = 1025 kg/m³). Wie ändert sich seine Eintauchtiefe?"),
        change: { before: "h1", after: "(M + mc) / Ab / 1.025" },
        solution: T("Duba yine yüzer; kaldırma kuvveti ağırlığa eşit kalır. Sıvının özkütlesi büyüdüğü için aynı kuvvet daha küçük batan hacimle sağlanır: h = {h1:2} / 1,025 ≈ {=h1/1.025:2} m. Batma derinliği azalır.",
          "The pontoon still floats; the buoyant force still equals the weight. Since the liquid is denser, the same force needs a smaller submerged volume: h = {h1:2} / 1.025 ≈ {=h1/1.025:2} m. The draught decreases.",
          "Der Ponton schwimmt weiter; die Auftriebskraft bleibt gleich der Gewichtskraft. Weil die Flüssigkeit dichter ist, genügt ein kleineres eingetauchtes Volumen: h = {h1:2} / 1,025 ≈ {=h1/1.025:2} m. Die Eintauchtiefe nimmt ab."),
      },
      {
        kind: "text", points: 3,
        text: T("Kaldırma kuvvetinin dubanın yüzeylerine etki eden sıvı basınç kuvvetlerinden nasıl oluştuğunu açıklayınız. Duba yüklendikçe kaldırma kuvvetinin neden arttığını bu açıklamayla ilişkilendiriniz.",
          "Explain how the buoyant force arises from the liquid pressure forces on the faces of the pontoon. Relate this to why the buoyant force increases as the pontoon is loaded.",
          "Erkläre, wie die Auftriebskraft aus den Druckkräften der Flüssigkeit auf die Flächen des Pontons entsteht. Begründe damit, warum die Auftriebskraft beim Beladen zunimmt."),
        model: T("Sıvı basıncı derinlikle artar ve yüzeylere dik etki eder. Dubanın karşılıklı yan yüzeylerine aynı derinliklerde eşit ve zıt yönlü kuvvetler etki ettiği için bunlar birbirini götürür. Üst yüzey suyun dışında olduğundan suyun uyguladığı net kuvvet, alt yüzeye etki eden yukarı yönlü basınç kuvvetidir: F = h · d · g · A; bu kuvvet kaldırma kuvvetidir. Duba yüklendikçe daha çok batar, alt yüzeyin derinliği h artar; alt yüzeydeki basınç ve dolayısıyla kaldırma kuvveti artar ve yeni ağırlığı dengeler (boşken {h0:2} m, {mc} ton yükle {h1:2} m).",
          "Liquid pressure increases with depth and acts perpendicular to surfaces. The forces on opposite side faces of the pontoon are equal and opposite at the same depths, so they cancel. Since the top face is out of the water, the net force of the water is the upward pressure force on the bottom face: F = h · ρ · g · A; this is the buoyant force. As the pontoon is loaded it sinks deeper, the depth h of the bottom face increases, so the pressure on the bottom and hence the buoyant force increase and balance the new weight (empty {h0:2} m, with {mc} t of cargo {h1:2} m).",
          "Der Flüssigkeitsdruck nimmt mit der Tiefe zu und wirkt senkrecht auf Flächen. Auf gegenüberliegende Seitenflächen wirken in gleicher Tiefe gleich große, entgegengesetzte Kräfte; sie heben sich auf. Da die Oberseite außerhalb des Wassers liegt, ist die resultierende Kraft des Wassers die nach oben gerichtete Druckkraft auf die Bodenfläche: F = h · ρ · g · A; das ist die Auftriebskraft. Beim Beladen sinkt der Ponton tiefer, die Tiefe h der Bodenfläche wächst; damit wachsen der Druck am Boden und die Auftriebskraft und gleichen die neue Gewichtskraft aus (leer {h0:2} m, mit {mc} t Ladung {h1:2} m)."),
        rubric: [
          { points: 1, text: T("Yan yüzeylerdeki basınç kuvvetlerinin birbirini götürdüğünü belirtir.",
            "States that the pressure forces on the side faces cancel.",
            "Gibt an, dass sich die Druckkräfte auf die Seitenflächen aufheben.") },
          { points: 1, text: T("Kaldırma kuvvetini alt yüzeydeki (alt ve üst yüzeyler arasındaki) basınç kuvveti farkıyla açıklar.",
            "Explains the buoyant force as the pressure force on the bottom face (the difference between bottom and top).",
            "Erklärt die Auftriebskraft als Druckkraft auf die Bodenfläche (Differenz zwischen unten und oben).") },
          { points: 1, text: T("Yüklendikçe derinliğin, dolayısıyla basıncın ve kaldırma kuvvetinin arttığını ilişkilendirir.",
            "Links loading to greater depth, hence greater pressure and buoyant force.",
            "Verknüpft Beladung mit größerer Tiefe, also größerem Druck und größerer Auftriebskraft.") },
        ],
      },
    ],
    scenarios: [
      {}, // 1: dikdörtgen kesitli nehir dubası
      { // 2: silindir biçimli yüzer depo (taban dairesel, π = 3)
        vars: { r: { values: [2, 3, 4] }, H: { values: [2, 2.5, 3] }, M: { values: [24, 30, 36, 40, 48, 60] }, mc: { values: [20, 30, 40, 50, 60, 80, 100] }, Ab: "3 * r * r", h0: "M / Ab", F: "(M + mc) * 1000 * 10 / 1000", h1: "(M + mc) / Ab", mx: "Ab * (H - 0.5) - M" },
        where: [isInt("h0 * 100"), isInt("mx"), "h1 <= H - 0.5", "mx > mc"],
        text: T(
          "Bir nehirde yük taşımak için kullanılan, ekseni düşey duran silindir biçimli çelik yüzer deponun taban yarıçapı {r} m, yüksekliği {H} m'dir. Boş deponun kütlesi {M} tondur ve depo suda dik yüzmektedir. (π = 3, d<sub>nehir</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A cylindrical steel floating tank with a vertical axis, used for carrying cargo on a river, has a base radius of {r} m and a height of {H} m. The empty tank has a mass of {M} tonnes and floats upright. (π = 3, ρ<sub>river</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
          "Ein zylinderförmiger schwimmender Stahltank mit senkrechter Achse für den Gütertransport auf einem Fluss hat den Grundradius {r} m und die Höhe {H} m. Der leere Tank hat die Masse {M} t und schwimmt aufrecht. (π = 3, ρ<sub>Fluss</sub> = 1000 kg/m³, g = 10 m/s², 1 t = 1000 kg; den Luftdruck nicht berücksichtigen.) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { text: T("Boş depo suya kaç m batar?", "How deep, in m, does the empty tank sink into the water?", "Wie tief (in m) taucht der leere Tank ins Wasser ein?"),
            solution: T("Taban alanı A = π r² = 3 · {r}² = {Ab} m². Yüzen cisimde F<sub>k</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.", "Base area A = π r² = 3 · {r}² = {Ab} m². For a floating body F<sub>b</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.", "Grundfläche A = π r² = 3 · {r}² = {Ab} m². Beim Schwimmen gilt F<sub>A</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.") },
          { text: T("Depoya {mc} ton yük konuyor. Bu durumda suyun deponun alt (taban) yüzeyine uyguladığı basınç kuvveti kaç kN'dur?", "{mc} tonnes of cargo are loaded into the tank. What force, in kN, does the water pressure then exert on the bottom face of the tank?", "Der Tank wird mit {mc} t Ladung beladen. Welche Kraft in kN übt der Wasserdruck dann auf die Bodenfläche des Tanks aus?") },
          { text: T("Güvenlik için deponun su üstünde kalan yüksekliği en az 0,5 m olmalıdır. Depo en çok kaç ton yük taşıyabilir?", "For safety, at least 0.5 m of the tank's height must stay above the water. What is the largest load, in tonnes, the tank can carry?", "Aus Sicherheitsgründen müssen mindestens 0,5 m der Tankhöhe über dem Wasser bleiben. Wie viele Tonnen Ladung kann der Tank höchstens tragen?") },
          {}, {},
        ],
      },
      { // 3: N özdeş dubadan yüzer platform
        vars: { N: { values: [2, 3, 4] }, a: { values: [10, 12, 15] }, b: { values: [4, 5] }, H: { values: [2, 2.5, 3] }, Md: { values: [10, 12, 15, 18, 20] }, M: "N * Md", mc: { values: [20, 30, 40, 50, 60, 80, 100] }, Ab: "N * a * b", h0: "M / Ab", F: "(M + mc) * 1000 * 10 / 1000", h1: "(M + mc) / Ab", mx: "Ab * (H - 0.5) - M" },
        where: [isInt("h0 * 100"), isInt("mx"), "h1 <= H - 0.5", "mx > mc"],
        text: T(
          "Bir nehirde ağır yük taşımak için her biri {a} m × {b} m taban boyutlarında, {H} m yüksekliğinde ve {Md} ton kütleli {N} özdeş çelik duba yan yana bağlanarak yüzer bir platform yapılıyor. Platform suda dik ve yatay yüzmektedir. (d<sub>nehir</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; dubalar arasındaki boşlukları ve açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
          "To carry heavy cargo on a river, {N} identical steel pontoons, each with a {a} m × {b} m base, a height of {H} m and a mass of {Md} tonnes, are tied side by side into a floating platform. The platform floats upright and level. (ρ<sub>river</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore gaps between the pontoons and atmospheric pressure.) Answer the following questions.",
          "Für schwere Lasten auf einem Fluss werden {N} gleiche Stahlpontons mit je {a} m × {b} m Grundfläche, {H} m Höhe und {Md} t Masse nebeneinander zu einer schwimmenden Plattform verbunden. Die Plattform schwimmt aufrecht und waagerecht. (ρ<sub>Fluss</sub> = 1000 kg/m³, g = 10 m/s², 1 t = 1000 kg; Lücken zwischen den Pontons und den Luftdruck nicht berücksichtigen.) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { text: T("Boş platform suya kaç m batar?", "How deep, in m, does the empty platform sink into the water?", "Wie tief (in m) taucht die leere Plattform ins Wasser ein?"),
            solution: T("Toplam kütle {N} · {Md} = {M} ton; toplam taban alanı {N} · {a} · {b} = {Ab} m². F<sub>k</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.", "Total mass {N} · {Md} = {M} tonnes; total base area {N} · {a} · {b} = {Ab} m². F<sub>b</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.", "Gesamtmasse {N} · {Md} = {M} t; gesamte Grundfläche {N} · {a} · {b} = {Ab} m². F<sub>A</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m.") },
          { text: T("Platforma {mc} ton yük konuyor. Bu durumda suyun dubaların alt yüzeylerine uyguladığı toplam basınç kuvveti kaç kN'dur?", "{mc} tonnes of cargo are loaded onto the platform. What total force, in kN, does the water pressure then exert on the bottom faces of the pontoons?", "Die Plattform wird mit {mc} t Ladung beladen. Welche Gesamtkraft in kN übt der Wasserdruck dann auf die Bodenflächen der Pontons aus?") },
          { text: T("Güvenlik için dubaların su üstünde kalan yüksekliği en az 0,5 m olmalıdır. Platform en çok kaç ton yük taşıyabilir?", "For safety, at least 0.5 m of the pontoons' height must stay above the water. What is the largest load, in tonnes, the platform can carry?", "Aus Sicherheitsgründen müssen mindestens 0,5 m der Pontonhöhe über dem Wasser bleiben. Wie viele Tonnen Ladung kann die Plattform höchstens tragen?") },
          {}, {},
        ],
      },
      { // 4: tam tahta platform: kütle özkütleden bulunur
        vars: { a: { values: [10, 12, 15, 16, 20] }, b: { values: [4, 5, 6] }, H: { values: [1, 1.5, 2] }, dw: { values: [400, 500, 600, 800] }, M: "a * b * H * dw / 1000", mc: { values: [5, 10, 15, 20, 30, 40] }, Ab: "a * b", h0: "M / Ab", F: "(M + mc) * 1000 * 10 / 1000", h1: "(M + mc) / Ab", mx: "Ab * (H - 0.2) - M" },
        where: [isInt("h0 * 100"), isInt("mx"), "h1 <= H - 0.2", "mx > mc"],
        text: T(
          "Bir göl kıyısında yüzer iskele olarak, taban boyutları {a} m × {b} m, yüksekliği {H} m olan, özkütlesi {dw} kg/m³ olan türdeş masif bir ahşap platform kullanılıyor; platform suda dik ve yatay yüzmektedir. (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A solid, uniform wooden platform with a {a} m × {b} m base, a height of {H} m and a density of {dw} kg/m³ is used as a floating jetty on a lake; it floats upright and level. (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
          "Als schwimmender Steg an einem See dient eine massive, homogene Holzplattform mit {a} m × {b} m Grundfläche, {H} m Höhe und der Dichte {dw} kg/m³; sie schwimmt aufrecht und waagerecht. (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s², 1 t = 1000 kg; den Luftdruck nicht berücksichtigen.) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { text: T("Boş platform suya kaç m batar?", "How deep, in m, does the empty platform sink into the water?", "Wie tief (in m) taucht die leere Plattform ins Wasser ein?"),
            solution: T("Platformun kütlesi {a} · {b} · {H} · {dw} = {=M*1000:0} kg = {M} ton. F<sub>k</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m (= {H} · {dw} / 1000).", "Mass of the platform {a} · {b} · {H} · {dw} = {=M*1000:0} kg = {M} tonnes. F<sub>b</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m (= {H} · {dw} / 1000).", "Masse der Plattform {a} · {b} · {H} · {dw} = {=M*1000:0} kg = {M} t. F<sub>A</sub> = G: {Ab} · h · 1000 · 10 = {M} · 1000 · 10 → h = {M} / {Ab} = {h0:2} m (= {H} · {dw} / 1000).") },
          { text: T("Platforma {mc} ton yük konuyor. Bu durumda suyun platformun alt yüzeyine uyguladığı basınç kuvveti kaç kN'dur?", "{mc} tonnes of cargo are placed on the platform. What force, in kN, does the water pressure then exert on the bottom face of the platform?", "Auf die Plattform werden {mc} t Last gelegt. Welche Kraft in kN übt der Wasserdruck dann auf die Bodenfläche der Plattform aus?") },
          { text: T("Güvenlik için platformun su üstünde kalan yüksekliği en az 0,2 m olmalıdır. Platform en çok kaç ton yük taşıyabilir?", "For safety, at least 0.2 m of the platform's height must stay above the water. What is the largest load, in tonnes, the platform can carry?", "Aus Sicherheitsgründen müssen mindestens 0,2 m der Plattformhöhe über dem Wasser bleiben. Wie viele Tonnen Last kann die Plattform höchstens tragen?"),
            solution: T("En büyük batan hacim: {Ab} · {=H-0.2} = {=Ab*(H-0.2)} m³ → {=Ab*(H-0.2)} tonluk kütleyi dengeler. Yük: {=Ab*(H-0.2)} − {M} = {mx} ton.", "Largest submerged volume: {Ab} · {=H-0.2} = {=Ab*(H-0.2)} m³ → balances {=Ab*(H-0.2)} t. Load: {=Ab*(H-0.2)} − {M} = {mx} t.", "Größtes eingetauchtes Volumen: {Ab} · {=H-0.2} = {=Ab*(H-0.2)} m³ → trägt {=Ab*(H-0.2)} t. Last: {=Ab*(H-0.2)} − {M} = {mx} t."),
            partial: [{ points: 1, text: T("En büyük batma derinliğini {H} − 0,2 = {=H-0.2} m olarak alır.", "Takes the largest draught as {H} − 0.2 = {=H-0.2} m.", "Setzt die größte Eintauchtiefe zu {H} − 0,2 = {=H-0.2} m an.") }] },
          {}, {},
        ],
      },
      { // 5: ters yön: yüklü duba derinliği verilir, yük sorulur
        vars: { a: { values: [10, 12, 15, 16, 20] }, b: { values: [4, 5, 6] }, H: { values: [2, 2.5, 3] }, M: { values: [24, 30, 36, 40, 48, 60] }, mc: { values: [20, 30, 40, 50, 60, 80, 100] }, Ab: "a * b", h0: "M / Ab", F: "(M + mc) * 1000 * 10 / 1000", h1: "(M + mc) / Ab", mx: "Ab * (H - 0.5) - M" },
        where: [isInt("h0 * 100"), isInt("h1 * 100"), isInt("mx"), "h1 <= H - 0.5", "mx > mc"],
        text: T(
          "Nehir üzerinde sabit yük taşıyan bir çelik duba, {M} ton kütleli boş hâliyle {a} m uzunluğunda, {b} m genişliğinde ve {H} m yüksekliğindedir (dikdörtgen kesitli kapalı kutu). Üzerine yük bindirildiğinde de suda dik ve yatay konumda yüzer. (d<sub>nehir</sub> = 1000 kg/m³, g = 10 m/s², 1 ton = 1000 kg; açık hava basıncını hesaba katmayınız.) Buna göre aşağıdaki soruları cevaplayınız.",
          "A rectangular steel pontoon carrying cargo on a river has a base of {a} m × {b} m and a height of {H} m. The empty pontoon has a mass of {M} tonnes and floats upright and level with its load. (ρ<sub>river</sub> = 1000 kg/m³, g = 10 m/s², 1 tonne = 1000 kg; ignore atmospheric pressure.) Answer the following questions.",
          "Ein quaderförmiger Stahlponton, der auf einem Fluss Fracht trägt, hat eine Grundfläche von {a} m × {b} m und eine Höhe von {H} m. Der leere Ponton hat die Masse {M} t und schwimmt mit seiner Ladung aufrecht und waagerecht. (ρ<sub>Fluss</sub> = 1000 kg/m³, g = 10 m/s², 1 t = 1000 kg; den Luftdruck nicht berücksichtigen.) Beantworte die folgenden Fragen.",
        ),
        parts: [
          { answer: "h1", text: T("Duba üzerindeki {mc} ton yükle birlikte suya kaç m batar?", "With {mc} tonnes of cargo on it, how deep, in m, does the pontoon sink into the water?", "Wie tief (in m) taucht der Ponton mit {mc} t Ladung ins Wasser ein?"),
            solution: T("Yük ile birlikte toplam kütle {M} + {mc} = {=M+mc} ton. F<sub>k</sub> = G: {a} · {b} · h · 1000 · 10 = {=M+mc} · 1000 · 10 → h = {=M+mc} / {Ab} = {h1:2} m.", "Total mass with the cargo {M} + {mc} = {=M+mc} tonnes. F<sub>b</sub> = G: {a} · {b} · h · 1000 · 10 = {=M+mc} · 1000 · 10 → h = {=M+mc} / {Ab} = {h1:2} m.", "Gesamtmasse mit Ladung {M} + {mc} = {=M+mc} t. F<sub>A</sub> = G: {a} · {b} · h · 1000 · 10 = {=M+mc} · 1000 · 10 → h = {=M+mc} / {Ab} = {h1:2} m.") },
          { text: T("Bu durumda suyun dubanın alt (taban) yüzeyine uyguladığı basınç kuvveti kaç kN'dur?", "What force, in kN, does the water pressure then exert on the bottom face of the pontoon?", "Welche Kraft in kN übt der Wasserdruck dann auf die Bodenfläche des Pontons aus?") },
          {}, {}, {},
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-kaldirma-sal-kisi-sayisi": {
      tr: [
        "Salın hacmi: V = {N} · {Vl} = {V} m³. Salın kütlesi: m<sub>sal</sub> = V · d<sub>tahta</sub> = {V} · {dw} = {ms} kg.",
        "Sal en çok tamamen batana kadar yük alabilir. Bu durumda kaldırma kuvveti F<sub>k</sub> = V · d<sub>su</sub> · g = {V} · 1000 · 10 = {=V*10000} N; yani en çok {=V*1000} kg'lık toplam kütleyi taşır.",
        "Sal ve kamp malzemesi dışında kalan pay: {=V*1000} − {ms} − {mx} = {=V*1000-ms-mx} kg.",
        "Kişi sayısı: {=V*1000-ms-mx} / {mp} ≈ {r:2}. Kişi sayısı tam sayı olmalı ve sınırı aşmamalı; bir kişi daha binerse sal batar. En çok {n} kişi binebilir.",
        "(Sık hatalar: salın kendi ağırlığını ya da kamp malzemesini unutmak; sonucu yukarı yuvarlamak; kaldırma kuvveti yerine tahtanın kütlesini kullanmak.)",
      ],
      en: [
        "Volume of the raft: V = {N} · {Vl} = {V} m³. Mass of the raft: m<sub>raft</sub> = V · ρ<sub>wood</sub> = {V} · {dw} = {ms} kg.",
        "The raft can take load at most until it is completely submerged. Then the buoyant force is F<sub>b</sub> = V · ρ<sub>water</sub> · g = {V} · 1000 · 10 = {=V*10000} N, so it can carry a total mass of at most {=V*1000} kg.",
        "What is left after the raft and the supplies: {=V*1000} − {ms} − {mx} = {=V*1000-ms-mx} kg.",
        "Number of people: {=V*1000-ms-mx} / {mp} ≈ {r:2}. It must be a whole number not exceeding this limit; one more person would sink the raft. At most {n} people can board.",
        "(Common mistakes: forgetting the raft's own weight or the supplies; rounding up; using the mass of the wood instead of the buoyant force.)",
      ],
      de: [
        "Volumen des Floßes: V = {N} · {Vl} = {V} m³. Masse des Floßes: m<sub>Floß</sub> = V · ρ<sub>Holz</sub> = {V} · {dw} = {ms} kg.",
        "Das Floß kann höchstens so lange beladen werden, bis es ganz eingetaucht ist. Dann ist die Auftriebskraft F<sub>A</sub> = V · ρ<sub>Wasser</sub> · g = {V} · 1000 · 10 = {=V*10000} N; es trägt also höchstens {=V*1000} kg Gesamtmasse.",
        "Nach Abzug von Floß und Ausrüstung bleiben: {=V*1000} − {ms} − {mx} = {=V*1000-ms-mx} kg.",
        "Personenzahl: {=V*1000-ms-mx} / {mp} ≈ {r:2}. Sie muss ganzzahlig sein und darf die Grenze nicht überschreiten; eine weitere Person würde das Floß versenken. Höchstens {n} Personen.",
        "(Häufige Fehler: das Eigengewicht des Floßes oder die Ausrüstung vergessen; aufrunden; statt der Auftriebskraft die Masse des Holzes verwenden.)",
      ],
    },
    "fiz9-kaldirma-basinc-farki-blok": {
      tr: [
        "Yan yüzeylere aynı derinliklerde eşit ve zıt yönlü basınç kuvvetleri etki eder; bunlar birbirini götürür.",
        "Üst yüzeye aşağı yönlü F<sub>1</sub> = P<sub>1</sub> · A, alt yüzeye yukarı yönlü F<sub>2</sub> = P<sub>2</sub> · A kuvveti etki eder. A = {A} cm² = {=A/10000} m².",
        "F<sub>1</sub> = {P1} · {=A/10000} = {d3:1} N, F<sub>2</sub> = {P2} · {=A/10000} = {d1:1} N.",
        "Kaldırma kuvveti, sıvının uyguladığı net (yukarı yönlü) kuvvettir: F<sub>k</sub> = F<sub>2</sub> − F<sub>1</sub> = (P<sub>2</sub> − P<sub>1</sub>) · A = {=P2-P1} · {=A/10000} = {F:1} N.",
        "(Sık hatalar: yalnız alt yüzeydeki kuvveti almak; iki kuvveti toplamak; cm²'yi m²'ye 100 ile çevirmek.)",
      ],
      en: [
        "On the side faces, equal and opposite pressure forces act at the same depths; they cancel.",
        "A downward force F<sub>1</sub> = P<sub>1</sub> · A acts on the top face and an upward force F<sub>2</sub> = P<sub>2</sub> · A on the bottom face. A = {A} cm² = {=A/10000} m².",
        "F<sub>1</sub> = {P1} · {=A/10000} = {d3:1} N, F<sub>2</sub> = {P2} · {=A/10000} = {d1:1} N.",
        "The buoyant force is the net (upward) force of the liquid: F<sub>b</sub> = F<sub>2</sub> − F<sub>1</sub> = (P<sub>2</sub> − P<sub>1</sub>) · A = {=P2-P1} · {=A/10000} = {F:1} N.",
        "(Common mistakes: taking only the force on the bottom face; adding the two forces; converting cm² to m² with a factor of 100.)",
      ],
      de: [
        "Auf die Seitenflächen wirken in gleicher Tiefe gleich große, entgegengesetzte Druckkräfte; sie heben sich auf.",
        "Auf die Oberseite wirkt nach unten F<sub>1</sub> = p<sub>1</sub> · A, auf die Unterseite nach oben F<sub>2</sub> = p<sub>2</sub> · A. A = {A} cm² = {=A/10000} m².",
        "F<sub>1</sub> = {P1} · {=A/10000} = {d3:1} N, F<sub>2</sub> = {P2} · {=A/10000} = {d1:1} N.",
        "Die Auftriebskraft ist die resultierende (nach oben gerichtete) Kraft der Flüssigkeit: F<sub>A</sub> = F<sub>2</sub> − F<sub>1</sub> = (p<sub>2</sub> − p<sub>1</sub>) · A = {=P2-P1} · {=A/10000} = {F:1} N.",
        "(Häufige Fehler: nur die Kraft auf die Unterseite nehmen; beide Kräfte addieren; cm² mit dem Faktor 100 in m² umrechnen.)",
      ],
    },
    "fiz9-kaldirma-deney-degisken-yargi": {
      tr: [
        "Bir değişkenin etkisini test etmek için yalnız o değişkenin farklı, diğer değişkenlerin (kontrol değişkenleri) aynı olduğu iki deney karşılaştırılmalıdır. Kaldırma kuvveti, havadaki ve sıvıdaki dinamometre değerlerinin farkıdır: F<sub>K</sub> = {GK} − {gK} = {FK} N, F<sub>L</sub> = {GL} − {gL} = {FL} N, F<sub>M</sub> = {GM} − {gM} = {FM} N.",
        "I. K ve L deneylerinde farklı olan değişken sayısı {=" + neq("K", "L") + "}. " + "{if:s1|Yalnız istenen değişken farklı; karşılaştırma uygundur|İstenen değişkenin yanında başka değişken(ler) de farklı; kuvvetteki değişimin nedeni ayırt edilemez}" + " → I. yargı {if:s1|doğru|yanlış}.",
        "II. {if:q|L|K} ve M deneylerinde farklı olan değişken sayısı {=" + neq("P", "M") + "}. " + "{if:s2|Yalnız istenen değişken farklı; karşılaştırma uygundur|İstenen değişkenin yanında başka değişken(ler) de farklı; karşılaştırma uygun değildir}" + " → II. yargı {if:s2|doğru|yanlış}.",
        "III. M deneyinde kaldırma kuvveti {GM} − {gM} = {FM} N'dur; {gM} N dinamometrenin sıvıdaki değeridir (ağırlık − kaldırma kuvveti) → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "To test the effect of one variable, compare two experiments in which only that variable differs and all others (the control variables) are the same. The buoyant force is the difference between the spring-balance readings in air and in the liquid: F<sub>K</sub> = {GK} − {gK} = {FK} N, F<sub>L</sub> = {GL} − {gL} = {FL} N, F<sub>M</sub> = {GM} − {gM} = {FM} N.",
        "I. Number of variables that differ between K and L: {=" + neq("K", "L") + "}. " + "{if:s1|Only the variable in question differs; the comparison is valid|Besides the variable in question, other variable(s) also differ; the cause of a change in the force cannot be identified}" + " → statement I is {if:s1|true|false}.",
        "II. Number of variables that differ between {if:q|L|K} and M: {=" + neq("P", "M") + "}. " + "{if:s2|Only the variable in question differs; the comparison is valid|Besides the variable in question, other variable(s) also differ; the comparison is not valid}" + " → statement II is {if:s2|true|false}.",
        "III. In experiment M the buoyant force is {GM} − {gM} = {FM} N; {gM} N is the spring-balance reading in the liquid (weight − buoyant force) → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Um die Wirkung einer Variablen zu prüfen, vergleicht man zwei Versuche, in denen nur diese Variable verschieden ist und alle anderen (die Kontrollvariablen) gleich sind. Die Auftriebskraft ist die Differenz der Kraftmesserwerte in Luft und in der Flüssigkeit: F<sub>K</sub> = {GK} − {gK} = {FK} N, F<sub>L</sub> = {GL} − {gL} = {FL} N, F<sub>M</sub> = {GM} − {gM} = {FM} N.",
        "I. Anzahl der Variablen, die sich zwischen K und L unterscheiden: {=" + neq("K", "L") + "}. " + "{if:s1|Nur die betrachtete Variable ist verschieden; der Vergleich ist geeignet|Außer der betrachteten Variablen sind noch andere verschieden; die Ursache einer Kraftänderung lässt sich nicht zuordnen}" + " → Aussage I ist {if:s1|richtig|falsch}.",
        "II. Anzahl der Variablen, die sich zwischen {if:q|L|K} und M unterscheiden: {=" + neq("P", "M") + "}. " + "{if:s2|Nur die betrachtete Variable ist verschieden; der Vergleich ist geeignet|Außer der betrachteten Variablen sind noch andere verschieden; der Vergleich ist nicht geeignet}" + " → Aussage II ist {if:s2|richtig|falsch}.",
        "III. Im Versuch M ist die Auftriebskraft {GM} − {gM} = {FM} N; {gM} N ist der Kraftmesserwert in der Flüssigkeit (Gewichtskraft − Auftriebskraft) → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz9-kaldirma-ayni-cisim-dort-sivi-siralama": {
      tr: [
        "Cismin özkütlesi: d<sub>c</sub> = {m} / {V} = {dc:2} g/cm³. Özkütlesi cisminkinden büyük olan sıvıda cisim yüzer ve F<sub>k</sub> = G olur; küçük olan sıvıda batar ve F<sub>k</sub> = V · d<sub>sıvı</sub> · g < G olur.",
        "K ({dK} g/cm³): {if:dK > dc|yüzer → F<sub>K</sub> = G ({m} g'lık kütlenin ağırlığı)|batar → F<sub>K</sub> = {V} · {dK} = {FK} g'lık kütlenin ağırlığı}.",
        "L ({dL} g/cm³): {if:dL > dc|yüzer → F<sub>L</sub> = G ({m} g'lık kütlenin ağırlığı)|batar → F<sub>L</sub> = {V} · {dL} = {FL} g'lık kütlenin ağırlığı}.",
        "M ({dM} g/cm³): {if:dM > dc|yüzer → F<sub>M</sub> = G ({m} g'lık kütlenin ağırlığı)|batar → F<sub>M</sub> = {V} · {dM} = {FM} g'lık kütlenin ağırlığı}.",
        "N ({dN} g/cm³): {if:dN > dc|yüzer → F<sub>N</sub> = G ({m} g'lık kütlenin ağırlığı)|batar → F<sub>N</sub> = {V} · {dN} = {FN} g'lık kütlenin ağırlığı}.",
        "Yüzdüğü sıvılarda kaldırma kuvvetleri eşittir (ağırlığa eşit), sıvı ne kadar yoğun olursa olsun. (Sık hatalar: kaldırma kuvvetini her zaman sıvının özkütlesiyle artan sanmak; batan hacmi büyük olanın kuvvetini büyük sanmak.)",
      ],
      en: [
        "Density of the object: ρ<sub>o</sub> = {m} / {V} = {dc:2} g/cm³. In a liquid denser than the object it floats and F<sub>b</sub> = G; in a less dense liquid it sinks and F<sub>b</sub> = V · ρ<sub>liquid</sub> · g < G.",
        "K ({dK} g/cm³): {if:dK > dc|floats → F<sub>K</sub> = G (weight of {m} g)|sinks → F<sub>K</sub> = weight of {V} · {dK} = {FK} g}.",
        "L ({dL} g/cm³): {if:dL > dc|floats → F<sub>L</sub> = G (weight of {m} g)|sinks → F<sub>L</sub> = weight of {V} · {dL} = {FL} g}.",
        "M ({dM} g/cm³): {if:dM > dc|floats → F<sub>M</sub> = G (weight of {m} g)|sinks → F<sub>M</sub> = weight of {V} · {dM} = {FM} g}.",
        "N ({dN} g/cm³): {if:dN > dc|floats → F<sub>N</sub> = G (weight of {m} g)|sinks → F<sub>N</sub> = weight of {V} · {dN} = {FN} g}.",
        "In all liquids in which it floats the buoyant forces are equal (equal to the weight), however dense the liquid. (Common mistakes: thinking the buoyant force always increases with the liquid's density; thinking the larger submerged volume means the larger force.)",
      ],
      de: [
        "Dichte des Körpers: ρ<sub>K</sub> = {m} / {V} = {dc:2} g/cm³. In einer dichteren Flüssigkeit schwimmt er und F<sub>A</sub> = G; in einer weniger dichten sinkt er und F<sub>A</sub> = V · ρ<sub>Fl</sub> · g < G.",
        "K ({dK} g/cm³): {if:dK > dc|schwimmt → F<sub>K</sub> = G (Gewichtskraft von {m} g)|sinkt → F<sub>K</sub> = Gewichtskraft von {V} · {dK} = {FK} g}.",
        "L ({dL} g/cm³): {if:dL > dc|schwimmt → F<sub>L</sub> = G (Gewichtskraft von {m} g)|sinkt → F<sub>L</sub> = Gewichtskraft von {V} · {dL} = {FL} g}.",
        "M ({dM} g/cm³): {if:dM > dc|schwimmt → F<sub>M</sub> = G (Gewichtskraft von {m} g)|sinkt → F<sub>M</sub> = Gewichtskraft von {V} · {dM} = {FM} g}.",
        "N ({dN} g/cm³): {if:dN > dc|schwimmt → F<sub>N</sub> = G (Gewichtskraft von {m} g)|sinkt → F<sub>N</sub> = Gewichtskraft von {V} · {dN} = {FN} g}.",
        "In allen Flüssigkeiten, in denen er schwimmt, sind die Auftriebskräfte gleich (gleich der Gewichtskraft), egal wie dicht die Flüssigkeit ist. (Häufige Fehler: annehmen, die Auftriebskraft wachse immer mit der Dichte der Flüssigkeit; annehmen, größeres eingetauchtes Volumen bedeute größere Kraft.)",
      ],
    },
  });
})();
