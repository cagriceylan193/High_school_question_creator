// FİZİK · Açık hava basıncı ve hâl değişimi — Maarif 2026, 9. sınıf (FİZ.9.3.4, FİZ.9.4.3):
//   1) emme pompasıyla bir sıvının en fazla kaç metre yükseltilebileceği (açık hava basıncı, mc),
//   2) erime ve kaynama noktası tablosundan hâl belirleme ve ısıtınca hâl değişimi (tablolu, statements),
//   3) erime sıcaklığındaki üç katı örneği tamamen eritmek için gereken ısıların sıralaması (tablolu, order).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// g = 10 m/s². Adım adım çözümler dosyanın sonundadır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // ---------- 1) Emme pompası: açık hava basıncının yükseltebildiği sıvı sütunu (FİZ.9.3.4) ----------
  // Borunun üstünde tam boşluk: P0 = d · g · h → h = P0 / (d · g).
  // Çeldiriciler: g'yi unutmak, deniz seviyesi basıncını (100 kPa) kullanmak, sıvıyı su sanmak, ikisini birden.
  const SIVI = { tr: ["su", "zeytinyağı", "gliserin", "tuzlu su", "alkol"], en: ["water", "olive oil", "glycerine", "brine", "alcohol"], de: ["Wasser", "Olivenöl", "Glycerin", "Salzwasser", "Alkohol"] };
  QB.add({
    id: "fiz9-basinc-emme-pompasi-en-yuksek-sutun", subject: "fizik", topic: "basinc", grade: 9, level: 2,
    outcome: "FİZ.9.3.4", beceri: ["KB2.10"],
    vars: {
      P0: { values: [96, 90, 85, 84, 81, 80, 76, 75, 72, 70, 64, 60] }, k: { min: 1, max: 5 },
      d: "pick(k, 1000, 900, 1250, 1200, 800)",
      A: "P0 * 1000 / (d * 10)",
      e1: "10 * A", e2: "100000 / (d * 10)", e3: "P0 * 1000 / (1000 * 10)", e4: "100000 / d",
    },
    where: ["abs(10 * A - round(10 * A)) < 0.000001", ...distinct(["A", "e1", "e2", "e3", "e4"], 1)],
    answer: "A", decimals: 1, unit: "m",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Açık hava basıncının {P0} kPa olduğu bir yerde, bir depodaki {if:k == 1|suyu|{if:k == 2|zeytinyağını|{if:k == 3|gliserini|{if:k == 4|tuzlu suyu|alkolü}}}} düşey bir borudan yukarı çekmek için borunun üst ucuna bir emme pompası bağlanıyor. Pompa, borunun üst kısmındaki havayı tamamen boşaltabiliyor. Sıvının özkütlesi {d} kg/m³ olduğuna göre sıvı, depodaki sıvı yüzeyinden en fazla kaç metre yükseğe çıkabilir? (g = 10 m/s²; sıvının buharı önemsizdir.)",
      "At a place where the atmospheric pressure is {P0} kPa, a suction pump is attached to the top of a vertical pipe to draw {if:k == 1|water|{if:k == 2|olive oil|{if:k == 3|glycerine|{if:k == 4|brine|alcohol}}}} up from a tank. The pump can remove all the air from the top of the pipe. The liquid's density is {d} kg/m³. At most how many metres above the liquid surface in the tank can the liquid rise? (g = 10 m/s²; neglect the liquid's vapour.)",
      "An einem Ort mit dem Luftdruck {P0} kPa wird oben an ein senkrechtes Rohr eine Saugpumpe angeschlossen, um {if:k == 1|Wasser|{if:k == 2|Olivenöl|{if:k == 3|Glycerin|{if:k == 4|Salzwasser|Alkohol}}}} aus einem Tank hochzuziehen. Die Pumpe kann die Luft oben im Rohr vollständig entfernen. Die Dichte der Flüssigkeit ist {d} kg/m³. Wie viele Meter über die Flüssigkeitsoberfläche im Tank kann die Flüssigkeit höchstens steigen? (g = 10 m/s²; Dampf der Flüssigkeit vernachlässigen.)",
    ),
    // Kurgular: depo pompası, köy kuyusu tulumbası, laboratuvar cam borusu, gemi tankı, bilim şovunda uzun pipet
    scenarios: [
      {},
      { text: T("Açık hava basıncının {P0} kPa olduğu bir dağ köyünde, bir kuyudan {if:k == 1|suyu|{if:k == 2|zeytinyağını|{if:k == 3|gliserini|{if:k == 4|tuzlu suyu|alkolü}}}} çekmek için kuyunun ağzına el ile çalışan bir emme tulumbası kuruluyor. Tulumba, borunun üst kısmındaki havayı tamamen boşaltabilecek kadar iyi çalışıyor. Sıvının özkütlesi {d} kg/m³ olduğuna göre sıvı, kaptaki sıvı yüzeyinden en fazla kaç metre yükseğe çıkabilir? (g = 10 m/s²; sıvının buharı önemsizdir.)",
        "In a mountain village where the atmospheric pressure is {P0} kPa, a hand-operated suction pump is set up at the mouth of a well to draw up {if:k == 1|water|{if:k == 2|olive oil|{if:k == 3|glycerine|{if:k == 4|brine|alcohol}}}}. The pump works well enough to remove all the air from the top of the pipe. The liquid's density is {d} kg/m³. At most how many metres above the liquid surface in the container can it rise? (g = 10 m/s²; neglect the liquid's vapour.)",
        "In einem Bergdorf mit dem Luftdruck {P0} kPa wird am Brunnenrand eine Handsaugpumpe aufgestellt, um {if:k == 1|Wasser|{if:k == 2|Olivenöl|{if:k == 3|Glycerin|{if:k == 4|Salzwasser|Alkohol}}}} hochzupumpen. Die Pumpe kann die Luft oben im Rohr vollständig entfernen. Die Dichte der Flüssigkeit ist {d} kg/m³. Wie viele Meter über die Flüssigkeitsoberfläche im Gefäß kann sie höchstens steigen? (g = 10 m/s²; Dampf vernachlässigen.)") },
      { text: T("Açık hava basıncının {P0} kPa olduğu bir laboratuvarda, ağzı kapalı uzun bir cam borunun alt ucu {if:k == 1|suyu|{if:k == 2|zeytinyağını|{if:k == 3|gliserini|{if:k == 4|tuzlu suyu|alkolü}}}} dolu bir kaba daldırılıyor ve borunun üst ucundaki vana bir vakum pompasına bağlanıyor. Pompa borunun içindeki havayı tamamen boşaltıyor. Sıvının özkütlesi {d} kg/m³ olduğuna göre sıvı, kaptaki sıvı yüzeyinden en fazla kaç metre yükseğe çıkabilir? (g = 10 m/s²; sıvının buharı önemsizdir.)",
        "In a laboratory where the atmospheric pressure is {P0} kPa, the lower end of a long glass tube is dipped into a dish of {if:k == 1|water|{if:k == 2|olive oil|{if:k == 3|glycerine|{if:k == 4|brine|alcohol}}}}, and the valve at the top is connected to a vacuum pump that removes all the air from the tube. The liquid's density is {d} kg/m³. At most how many metres above the liquid surface in the container can it rise? (g = 10 m/s²; neglect the liquid's vapour.)",
        "In einem Labor mit dem Luftdruck {P0} kPa taucht das untere Ende eines langen Glasrohrs in eine Schale mit {if:k == 1|Wasser|{if:k == 2|Olivenöl|{if:k == 3|Glycerin|{if:k == 4|Salzwasser|Alkohol}}}}; das Ventil oben ist an eine Vakuumpumpe angeschlossen, die die Luft im Rohr vollständig entfernt. Die Dichte der Flüssigkeit ist {d} kg/m³. Wie viele Meter über die Flüssigkeitsoberfläche im Gefäß kann sie höchstens steigen? (g = 10 m/s²; Dampf vernachlässigen.)") },
      { // Liman deniz seviyesindedir: açık hava basıncı ≈ 100 kPa (98–102), cevap 2 ondalık
        vars: {
          P0: { values: [98, 99, 100, 101, 102] }, k: { min: 1, max: 5 },
          d: "pick(k, 1000, 900, 1250, 1200, 800)",
          A: "P0 * 1000 / (d * 10)",
          e1: "10 * A", e2: "100000 / (d * 10)", e3: "P0 * 1000 / (1000 * 10)", e4: "100000 / d",
        },
        where: ["abs(100 * A - round(100 * A)) < 0.000001", ...distinct(["A", "e1", "e2", "e3", "e4"], 2)],
        decimals: 2,
        text: T("Bir gemide, açık hava basıncının {P0} kPa olduğu bir limanda, açık bir tanktan {if:k == 1|suyu|{if:k == 2|zeytinyağını|{if:k == 3|gliserini|{if:k == 4|tuzlu suyu|alkolü}}}} güverteye çıkarmak için düşey bir boruya emme pompası bağlanıyor. Pompa borunun üst kısmında tam boşluk oluşturabiliyor. Sıvının özkütlesi {d} kg/m³ olduğuna göre sıvı, kaptaki sıvı yüzeyinden en fazla kaç metre yükseğe çıkabilir? (g = 10 m/s²; sıvının buharı önemsizdir.)",
        "On a ship in a harbour where the atmospheric pressure is {P0} kPa, a suction pump is connected to a vertical pipe to bring {if:k == 1|water|{if:k == 2|olive oil|{if:k == 3|glycerine|{if:k == 4|brine|alcohol}}}} up to the deck from an open tank. The pump can create a complete vacuum at the top of the pipe. The liquid's density is {d} kg/m³. At most how many metres above the liquid surface in the container can it rise? (g = 10 m/s²; neglect the liquid's vapour.)",
        "Auf einem Schiff in einem Hafen mit dem Luftdruck {P0} kPa wird an ein senkrechtes Rohr eine Saugpumpe angeschlossen, um {if:k == 1|Wasser|{if:k == 2|Olivenöl|{if:k == 3|Glycerin|{if:k == 4|Salzwasser|Alkohol}}}} aus einem offenen Tank an Deck zu holen. Die Pumpe erzeugt oben im Rohr ein vollständiges Vakuum. Die Dichte der Flüssigkeit ist {d} kg/m³. Wie viele Meter über die Flüssigkeitsoberfläche im Gefäß kann sie höchstens steigen? (g = 10 m/s²; Dampf vernachlässigen.)") },
      { text: T("Bir bilim şovunda, açık hava basıncının {P0} kPa olduğu bir salonda çok uzun, şeffaf bir pipetin alt ucu {if:k == 1|suyu|{if:k == 2|zeytinyağını|{if:k == 3|gliserini|{if:k == 4|tuzlu suyu|alkolü}}}} dolu bir bardağa daldırılıyor. Pipetin üst ucuna, içerideki havayı tamamen boşaltabilen bir vakum pompası takılıyor. Sıvının özkütlesi {d} kg/m³ olduğuna göre sıvı, kaptaki sıvı yüzeyinden en fazla kaç metre yükseğe çıkabilir? (g = 10 m/s²; sıvının buharı önemsizdir.)",
        "At a science show in a hall where the atmospheric pressure is {P0} kPa, the bottom of a very long transparent straw is dipped into a glass of {if:k == 1|water|{if:k == 2|olive oil|{if:k == 3|glycerine|{if:k == 4|brine|alcohol}}}}. A vacuum pump that can remove all the air inside is attached to the top of the straw. The liquid's density is {d} kg/m³. At most how many metres above the liquid surface in the container can it rise? (g = 10 m/s²; neglect the liquid's vapour.)",
        "Bei einer Wissenschaftsshow in einem Saal mit dem Luftdruck {P0} kPa taucht ein sehr langer durchsichtiger Strohhalm unten in ein Glas mit {if:k == 1|Wasser|{if:k == 2|Olivenöl|{if:k == 3|Glycerin|{if:k == 4|Salzwasser|Alkohol}}}}. Oben ist eine Vakuumpumpe angebracht, die die Luft im Halm vollständig entfernen kann. Die Dichte der Flüssigkeit ist {d} kg/m³. Wie viele Meter über die Flüssigkeitsoberfläche im Gefäß kann sie höchstens steigen? (g = 10 m/s²; Dampf vernachlässigen.)") },
    ],
  });

  // ---------- 2) Erime / kaynama noktası tablosu (tablolu, FİZ.9.4.3) ----------
  // hâl: 1 katı (T < erime), 2 sıvı (erime < T < kaynama), 3 gaz (T > kaynama). III. yargı: T'den T + ΔT'ye ısıtılınca hâl değişir mi?
  const HAL = { tr: ["katı", "sıvı", "gaz"], en: ["solid", "liquid", "gas"], de: ["fest", "flüssig", "gasförmig"] };
  const hal = (a, t) => `if(${t} < pick(${a}, EX, EY, EZ), 1, if(${t} < pick(${a}, KX, KY, KZ), 2, 3))`;
  const adi = (a) => sel(a, ["X", "Y", "Z"]);
  QB.add({
    id: "fiz9-isi-erime-kaynama-tablo-hal-yargi", subject: "fizik", topic: "isi", grade: 9, level: 1,
    outcome: "FİZ.9.4.3", beceri: ["FBAB8"],
    vars: {
      eX: { min: -12, max: 7 }, eY: { min: -12, max: 7 }, eZ: { min: -12, max: 7 },
      gX: { min: 4, max: 24 }, gY: { min: 4, max: 24 }, gZ: { min: 4, max: 24 },
      Te: { values: [-30, -10, 5, 25, 45, 70] }, x: { values: [5, 10, 15] },
      EX: "10 * eX", EY: "10 * eY", EZ: "10 * eZ", KX: "EX + 10 * gX", KY: "EY + 10 * gY", KZ: "EZ + 10 * gZ",
      a1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, a3: "if(a1 == a2, 1, 6 - a1 - a2)",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, o1: { values: [1, 2] }, o2: { values: [1, 2] },
      h1: hal("a1", "Te"), h2: hal("a2", "Te"), h3: hal("a3", "Te"),
      nx: "if(h3 == 1, pick(a3, EX, EY, EZ), pick(a3, KX, KY, KZ))",
      dT: "if(s3, nx - Te + x, if(h3 == 3, 20 + x, nx - Te - x))",
      h4: hal("a3", "(Te + dT)"),
      c1: "if(s1, h1, ((h1 - 1 + o1) % 3) + 1)", c2: "if(s2, h2, ((h2 - 1 + o2) % 3) + 1)",
    },
    where: ["a1 != a2", "abs(Te - EX) >= 5", "abs(Te - EY) >= 5", "abs(Te - EZ) >= 5", "abs(Te - KX) >= 5", "abs(Te - KY) >= 5", "abs(Te - KZ) >= 5",
      "abs(Te + dT - pick(a3, EX, EY, EZ)) >= 5", "abs(Te + dT - pick(a3, KX, KY, KZ)) >= 5", "EX != EY", "EY != EZ", "EX != EZ", "h1 != h2 or h2 != h3", "(h3 != h4) == (s3 == 1)", "dT >= 10", "dT <= 120"],
    statements: [
      { text: T(`${adi("a1")} maddesi {Te} °C sıcaklıkta ${sel("c1", HAL.tr)} hâldedir.`, `At {Te} °C, substance ${adi("a1")} is ${sel("c1", HAL.en)}.`, `Bei {Te} °C ist der Stoff ${adi("a1")} ${sel("c1", HAL.de)}.`), truth: "c1 == h1" },
      { text: T(`${adi("a2")} maddesi {Te} °C sıcaklıkta ${sel("c2", HAL.tr)} hâldedir.`, `At {Te} °C, substance ${adi("a2")} is ${sel("c2", HAL.en)}.`, `Bei {Te} °C ist der Stoff ${adi("a2")} ${sel("c2", HAL.de)}.`), truth: "c2 == h2" },
      { text: T(`${adi("a3")} maddesi {Te} °C sıcaklıktan {=Te+dT} °C sıcaklığa kadar ısıtılırsa hâl değiştirir.`, `If substance ${adi("a3")} is heated from {Te} °C to {=Te+dT} °C, it changes state.`, `Wird der Stoff ${adi("a3")} von {Te} °C auf {=Te+dT} °C erwärmt, ändert er seinen Aggregatzustand.`), truth: "h3 != h4" },
    ],
    text: T(
      "Bir laboratuvarda saf X, Y ve Z maddelerinin normal basınçtaki erime ve kaynama noktaları ölçülerek tabloya yazılmıştır. Üç madde de aynı ortamda {Te} °C sıcaklıkta bekletiliyor. Buna göre,",
      "In a laboratory, the melting and boiling points of the pure substances X, Y and Z at normal pressure were measured and entered in the table. All three are kept in the same room at {Te} °C. Accordingly,",
      "In einem Labor wurden Schmelz- und Siedepunkte der reinen Stoffe X, Y und Z bei Normaldruck gemessen und in die Tabelle eingetragen. Alle drei werden im selben Raum bei {Te} °C aufbewahrt. Demnach:",
    ),
    // Kurgular: laboratuvar, başka bir gezegen yüzeyi, soğuk hava deposu, kutup istasyonu, sanayi fırını odası
    scenarios: [
      {},
      { text: T("Bir gezegen araştırması projesinde, bir uzay aracının yüzeyine indiği gezegende bulunabilecek saf X, Y ve Z maddelerinin bu gezegendeki basınçta ölçülen erime ve kaynama noktaları tabloya yazılmıştır. Aracın indiği bölgede sıcaklık {Te} °C'dir. Buna göre,",
        "In a planetary research project, the melting and boiling points of the pure substances X, Y and Z, measured at the pressure on a planet where a probe has landed, are listed in the table. At the landing site the temperature is {Te} °C. Accordingly,",
        "In einem Planetenforschungsprojekt sind die beim Druck eines Planeten gemessenen Schmelz- und Siedepunkte der reinen Stoffe X, Y und Z, die dort vorkommen könnten, in der Tabelle eingetragen. Am Landeplatz der Sonde herrschen {Te} °C. Demnach:") },
      { text: T("Bir soğuk hava deposunun kayıt defterinde, depoda saklanan saf X, Y ve Z maddelerinin normal basınçtaki erime ve kaynama noktaları yazılıdır. Deponun termostatı {Te} °C'ye ayarlanmıştır. Buna göre,",
        "The log book of a cold store lists the melting and boiling points at normal pressure of the pure substances X, Y and Z kept there. The store's thermostat is set to {Te} °C. Accordingly,",
        "Im Logbuch eines Kühlhauses stehen die Schmelz- und Siedepunkte der dort gelagerten reinen Stoffe X, Y und Z bei Normaldruck. Der Thermostat ist auf {Te} °C eingestellt. Demnach:") },
      { text: T("Bir kutup araştırma istasyonunda kullanılan saf X, Y ve Z maddelerinin normal basınçtaki erime ve kaynama noktaları tabloda verilmiştir. Maddeler, sıcaklığı {Te} °C olan bir depoda tutuluyor. Buna göre,",
        "The table gives the melting and boiling points at normal pressure of the pure substances X, Y and Z used at a polar research station. They are kept in a store at {Te} °C. Accordingly,",
        "Die Tabelle nennt Schmelz- und Siedepunkte der reinen Stoffe X, Y und Z, die auf einer Polarforschungsstation verwendet werden, bei Normaldruck. Sie lagern in einem Raum mit {Te} °C. Demnach:") },
      { text: T("Bir fabrikada fırın odasının yanındaki rafta saf X, Y ve Z maddeleri bulunuyor; maddelerin normal basınçtaki erime ve kaynama noktaları tabloda verilmiştir. Odanın sıcaklığı {Te} °C'dir. Buna göre,",
        "In a factory, the pure substances X, Y and Z sit on a shelf next to the furnace room; their melting and boiling points at normal pressure are given in the table. The room temperature is {Te} °C. Accordingly,",
        "In einer Fabrik stehen die reinen Stoffe X, Y und Z in einem Regal neben dem Ofenraum; ihre Schmelz- und Siedepunkte bei Normaldruck stehen in der Tabelle. Die Raumtemperatur beträgt {Te} °C. Demnach:") },
    ],
    figure: (v, f) => {
      const s = f.svg(320, 128);
      s.add(f.table(5, 4, [70, 120, 120], 26, [
        [f.t({ tr: "Madde", en: "Substance", de: "Stoff" }), f.t({ tr: "Erime n. (°C)", en: "Melting pt (°C)", de: "Schmelzpkt. (°C)" }), f.t({ tr: "Kaynama n. (°C)", en: "Boiling pt (°C)", de: "Siedepkt. (°C)" })],
        ["X", f.n(v.EX), f.n(v.KX)], ["Y", f.n(v.EY), f.n(v.KY)], ["Z", f.n(v.EZ), f.n(v.KZ)],
      ]));
      s.add(f.text(160, 123, f.t([{ tr: "Laboratuvar", en: "Laboratory", de: "Labor" }, { tr: "Gezegen yüzeyi", en: "Planet surface", de: "Planetenoberfläche" }, { tr: "Soğuk hava deposu", en: "Cold store", de: "Kühlhaus" }, { tr: "Kutup istasyonu", en: "Polar station", de: "Polarstation" }, { tr: "Fabrika fırın odası", en: "Factory furnace room", de: "Fabrik-Ofenraum" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 3) Erime ısısı: üç katı örneği tamamen eritmek (tablolu, FİZ.9.4.3) ----------
  // Q = m · L_e. Yanılgılar: kütlesi büyük olan daha çok ısı ister; erime sıcaklığı yüksek olan daha çok ısı ister.
  const M = { values: [50, 100, 150, 200, 250, 300, 400] }, LE = { values: [60, 100, 150, 200, 250, 330, 400] }, TE = { values: [-40, 0, 80, 160, 230, 330, 660, 1080] };
  QB.add({
    id: "fiz9-isi-erime-isisi-uc-ornek-siralama", subject: "fizik", topic: "isi", grade: 9, level: 2,
    outcome: "FİZ.9.4.3", beceri: ["FBAB8"],
    vars: {
      mK: M, mL: M, mM: M, lK: LE, lL: LE, lM: LE, tK: TE, tL: TE, tM: TE,
      QK: "mK * lK", QL: "mL * lL", QM: "mM * lM",
    },
    where: ["mK != mL", "mL != mM", "mK != mM", "tK != tL", "tL != tM", "tK != tM", "lK != lL or lL != lM",
      "abs(QK - QL) > 0.02 * max(QK, QL)", "abs(QL - QM) > 0.02 * max(QL, QM)", "abs(QK - QM) > 0.02 * max(QK, QM)"],
    items: { K: "QK", L: "QL", M: "QM" },
    lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "tK", L: "tL", M: "tM" }],
    symbol: "Q",
    text: T(
      "Saf K, L ve M katılarından alınan örnekler, her biri kendi erime sıcaklığında ve tamamen katı hâlde bulunuyor. Örneklerin kütleleri, maddelerin erime sıcaklıkları ve erime ısıları tabloda verilmiştir. Her örneği tamamen eritmek için gereken ısı miktarları Q<sub>K</sub>, Q<sub>L</sub> ve Q<sub>M</sub> arasındaki ilişki nedir? (Isı kaybı yoktur.)",
      "Samples of the pure solids K, L and M are each at their own melting temperature and completely solid. The table gives the masses of the samples and the melting temperatures and latent heats of fusion of the substances. How are the amounts of heat Q<sub>K</sub>, Q<sub>L</sub> and Q<sub>M</sub> needed to melt each sample completely related? (No heat is lost.)",
      "Proben der reinen Feststoffe K, L und M befinden sich jeweils bei ihrer eigenen Schmelztemperatur und sind vollständig fest. Die Tabelle nennt die Massen der Proben sowie Schmelztemperaturen und spezifische Schmelzwärmen der Stoffe. Wie verhalten sich die Wärmemengen Q<sub>K</sub>, Q<sub>L</sub> und Q<sub>M</sub>, die zum vollständigen Schmelzen jeder Probe nötig sind? (Keine Wärmeverluste.)",
    ),
    // Kurgular: saf katı örnekler, kuyumcu atölyesi, dökümhane, mum atölyesi, geri dönüşüm tesisi
    scenarios: [
      {},
      { text: T("Bir kuyumcu atölyesinde üç farklı deneme alaşımından K, L ve M külçeleri, her biri kendi erime sıcaklığına kadar ısıtılmış ve henüz tamamen katı hâldedir. Külçelerin kütleleri ile alaşımların erime sıcaklıkları ve erime ısıları tabloda verilmiştir (değerler atölyenin deneme alaşımlarına aittir). Her örneği tamamen eritmek için gereken ısı miktarları Q<sub>K</sub>, Q<sub>L</sub> ve Q<sub>M</sub> arasındaki ilişki nedir? (Isı kaybı yoktur.)",
        "In a jeweller's workshop, ingots K, L and M of three different experimental alloys have each been heated to their melting temperature and are still completely solid. The table gives the ingot masses and the alloys' melting temperatures and latent heats of fusion (values for the workshop's own trial alloys). How are the amounts of heat Q<sub>K</sub>, Q<sub>L</sub> and Q<sub>M</sub> needed to melt each one completely related? (No heat is lost.)",
        "In einer Goldschmiede wurden die Barren K, L und M aus drei Versuchslegierungen je bis zu ihrer Schmelztemperatur erhitzt und sind noch vollständig fest. Die Tabelle nennt Massen, Schmelztemperaturen und spezifische Schmelzwärmen (Werte der werkstatteigenen Versuchslegierungen). Wie verhalten sich die Wärmemengen Q<sub>K</sub>, Q<sub>L</sub> und Q<sub>M</sub>, die zum vollständigen Schmelzen jeder Probe nötig sind? (Keine Wärmeverluste.)") },
      { text: T("Bir dökümhanede kalıplara dökülecek K, L ve M parçaları, her biri kendi erime sıcaklığında ve tamamen katı hâlde potalara konmuştur. Parçaların kütleleri, erime sıcaklıkları ve erime ısıları tabloda verilmiştir. Her örneği tamamen eritmek için gereken ısı miktarları Q<sub>K</sub>, Q<sub>L</sub> ve Q<sub>M</sub> arasındaki ilişki nedir? (Isı kaybı yoktur.)",
        "In a foundry, pieces K, L and M that will be cast are placed in crucibles, each at its own melting temperature and completely solid. The table gives their masses, melting temperatures and latent heats of fusion. How are the amounts of heat Q<sub>K</sub>, Q<sub>L</sub> and Q<sub>M</sub> needed to melt each one completely related? (No heat is lost.)",
        "In einer Gießerei liegen die Stücke K, L und M jeweils bei ihrer Schmelztemperatur und vollständig fest in Tiegeln. Die Tabelle nennt Massen, Schmelztemperaturen und spezifische Schmelzwärmen. Wie verhalten sich die Wärmemengen Q<sub>K</sub>, Q<sub>L</sub> und Q<sub>M</sub>, die zum vollständigen Schmelzen jeder Probe nötig sind? (Keine Wärmeverluste.)") },
      { text: T("Bir mum atölyesinde üç farklı mum karışımından K, L ve M blokları, her biri kendi erime sıcaklığında ve tamamen katı hâlde eritme kaplarına konuyor. Blokların kütleleri, erime sıcaklıkları ve erime ısıları tabloda verilmiştir (değerler atölyenin özel karışımlarına aittir). Her örneği tamamen eritmek için gereken ısı miktarları Q<sub>K</sub>, Q<sub>L</sub> ve Q<sub>M</sub> arasındaki ilişki nedir? (Isı kaybı yoktur.)",
        "In a candle workshop, blocks K, L and M of three different wax blends are put into melting pots, each at its own melting temperature and completely solid. The table gives their masses, melting temperatures and latent heats of fusion (values for the workshop's own blends). How are the amounts of heat Q<sub>K</sub>, Q<sub>L</sub> and Q<sub>M</sub> needed to melt each one completely related? (No heat is lost.)",
        "In einer Kerzenwerkstatt kommen die Blöcke K, L und M aus drei Wachsmischungen jeweils bei ihrer Schmelztemperatur und vollständig fest in Schmelztöpfe. Die Tabelle nennt Massen, Schmelztemperaturen und spezifische Schmelzwärmen (Werte der werkstatteigenen Mischungen). Wie verhalten sich die Wärmemengen Q<sub>K</sub>, Q<sub>L</sub> und Q<sub>M</sub>, die zum vollständigen Schmelzen jeder Probe nötig sind? (Keine Wärmeverluste.)") },
      { text: T("Bir geri dönüşüm tesisinde ayrıştırılmış K, L ve M hurda parçaları, her biri kendi erime sıcaklığına ısıtılmış ve tamamen katı hâldedir. Parçaların kütleleri, erime sıcaklıkları ve erime ısıları tabloda verilmiştir. Her örneği tamamen eritmek için gereken ısı miktarları Q<sub>K</sub>, Q<sub>L</sub> ve Q<sub>M</sub> arasındaki ilişki nedir? (Isı kaybı yoktur.)",
        "In a recycling plant, sorted scrap pieces K, L and M have each been heated to their melting temperature and are completely solid. The table gives their masses, melting temperatures and latent heats of fusion. How are the amounts of heat Q<sub>K</sub>, Q<sub>L</sub> and Q<sub>M</sub> needed to melt each one completely related? (No heat is lost.)",
        "In einer Recyclinganlage wurden die sortierten Schrottstücke K, L und M je bis zu ihrer Schmelztemperatur erhitzt und sind vollständig fest. Die Tabelle nennt Massen, Schmelztemperaturen und spezifische Schmelzwärmen. Wie verhalten sich die Wärmemengen Q<sub>K</sub>, Q<sub>L</sub> und Q<sub>M</sub>, die zum vollständigen Schmelzen jeder Probe nötig sind? (Keine Wärmeverluste.)") },
    ],
    figure: (v, f) => {
      const s = f.svg(330, 128);
      s.add(f.table(4, 4, [56, 76, 98, 92], 26, [
        [f.t({ tr: "Örnek", en: "Sample", de: "Probe" }), f.t({ tr: "Kütle (g)", en: "Mass (g)", de: "Masse (g)" }), f.t({ tr: "Erime sıc. (°C)", en: "Melting (°C)", de: "Schmelzt. (°C)" }), f.t({ tr: "Erime ısısı", en: "L_f (J/g)", de: "L_f (J/g)" })],
        ["K", f.n(v.mK), f.n(v.tK), f.n(v.lK) + (f.lang === "tr" ? " J/g" : "")],
        ["L", f.n(v.mL), f.n(v.tL), f.n(v.lL) + (f.lang === "tr" ? " J/g" : "")],
        ["M", f.n(v.mM), f.n(v.tM), f.n(v.lM) + (f.lang === "tr" ? " J/g" : "")],
      ]));
      s.add(f.text(165, 123, f.t([{ tr: "Laboratuvar örnekleri", en: "Lab samples", de: "Laborproben" }, { tr: "Deneme alaşımı külçeleri", en: "Trial-alloy ingots", de: "Versuchslegierungs-Barren" }, { tr: "Dökümhane parçaları", en: "Foundry parts", de: "Gießerei-Teile" }, { tr: "Mum blokları", en: "Wax blocks", de: "Wachsblöcke" }, { tr: "Hurda parçaları", en: "Scrap pieces", de: "Schrottteile" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  const halAdi = (l, k) => sel(k, HAL[l]);
  QB.solve({
    "fiz9-basinc-emme-pompasi-en-yuksek-sutun": {
      tr: [
        "Pompa borunun üstündeki havayı boşaltınca sıvıyı yukarı iten tek şey depodaki sıvı yüzeyine etki eden açık hava basıncıdır.",
        "Sıvı, sütununun tabana yaptığı basınç açık hava basıncına eşit olana kadar yükselir: P<sub>0</sub> = d · g · h.",
        "h = P<sub>0</sub> / (d · g) = {=P0*1000} / ({d} · 10) = {A} m. (Deniz seviyesindeki 100 kPa ya da suyun özkütlesi kullanılmamalı; verilen değerler kullanılır.)",
      ],
      en: [
        "Once the pump empties the top of the pipe, the only thing pushing the liquid up is the atmospheric pressure on the liquid surface in the tank.",
        "The liquid rises until the pressure of its column equals the atmospheric pressure: P<sub>0</sub> = d · g · h.",
        "h = P<sub>0</sub> / (d · g) = {=P0*1000} / ({d} · 10) = {A} m. (Use the given values, not 100 kPa at sea level or the density of water.)",
      ],
      de: [
        "Wenn die Pumpe das Rohr oben leer pumpt, drückt nur noch der Luftdruck auf die Flüssigkeitsoberfläche im Tank die Flüssigkeit nach oben.",
        "Die Flüssigkeit steigt, bis der Druck ihrer Säule gleich dem Luftdruck ist: P<sub>0</sub> = d · g · h.",
        "h = P<sub>0</sub> / (d · g) = {=P0*1000} / ({d} · 10) = {A} m. (Die gegebenen Werte verwenden, nicht 100 kPa auf Meereshöhe oder die Dichte von Wasser.)",
      ],
    },
    "fiz9-isi-erime-kaynama-tablo-hal-yargi": {
      tr: [
        "Sıcaklık erime noktasının altındaysa madde katı, erime ile kaynama noktası arasındaysa sıvı, kaynama noktasının üstündeyse gazdır.",
        `I. ${adi("a1")}: {Te} °C → ${halAdi("tr", "h1")}. Yargı {if:c1 == h1|doğru|yanlış}.`,
        `II. ${adi("a2")}: {Te} °C → ${halAdi("tr", "h2")}. Yargı {if:c2 == h2|doğru|yanlış}.`,
        `III. ${adi("a3")}: {Te} °C'de ${halAdi("tr", "h3")}, {=Te+dT} °C'de ${halAdi("tr", "h4")}. {if:h3 != h4|Arada erime ya da kaynama noktası olduğu için hâl değişir; yargı doğru.|Arada erime ya da kaynama noktası olmadığından hâl değişmez; yargı yanlış.}`,
      ],
      en: [
        "Below the melting point a substance is solid, between the melting and boiling points liquid, above the boiling point gas.",
        `I. ${adi("a1")}: {Te} °C → ${halAdi("en", "h1")}. Statement {if:c1 == h1|true|false}.`,
        `II. ${adi("a2")}: {Te} °C → ${halAdi("en", "h2")}. Statement {if:c2 == h2|true|false}.`,
        `III. ${adi("a3")}: ${halAdi("en", "h3")} at {Te} °C, ${halAdi("en", "h4")} at {=Te+dT} °C. {if:h3 != h4|A melting or boiling point lies in between, so it changes state; true.|No melting or boiling point lies in between, so no change of state; false.}`,
      ],
      de: [
        "Unter dem Schmelzpunkt ist ein Stoff fest, zwischen Schmelz- und Siedepunkt flüssig, über dem Siedepunkt gasförmig.",
        `I. ${adi("a1")}: {Te} °C → ${halAdi("de", "h1")}. Aussage {if:c1 == h1|richtig|falsch}.`,
        `II. ${adi("a2")}: {Te} °C → ${halAdi("de", "h2")}. Aussage {if:c2 == h2|richtig|falsch}.`,
        `III. ${adi("a3")}: bei {Te} °C ${halAdi("de", "h3")}, bei {=Te+dT} °C ${halAdi("de", "h4")}. {if:h3 != h4|Dazwischen liegt ein Schmelz- oder Siedepunkt, der Zustand ändert sich; richtig.|Dazwischen liegt kein Schmelz- oder Siedepunkt, keine Zustandsänderung; falsch.}`,
      ],
    },
    "fiz9-isi-erime-isisi-uc-ornek-siralama": {
      tr: [
        "Erime sıcaklığındaki bir katıyı tamamen eritmek için gereken ısı Q = m · L<sub>e</sub> bağıntısıyla bulunur; sıcaklık değişmediği için erime sıcaklığının değeri hesaba girmez.",
        "Q<sub>K</sub> = {mK} · {lK} = {QK} J, Q<sub>L</sub> = {mL} · {lL} = {QL} J, Q<sub>M</sub> = {mM} · {lM} = {QM} J.",
        "Isı miktarları büyükten küçüğe sıralanır. (Yalnız kütleye ya da erime sıcaklığına bakmak yanlış sonuç verebilir.)",
      ],
      en: [
        "The heat needed to melt a solid that is at its melting temperature is Q = m · L<sub>f</sub>; the temperature does not change, so the value of the melting temperature plays no part.",
        "Q<sub>K</sub> = {mK} · {lK} = {QK} J, Q<sub>L</sub> = {mL} · {lL} = {QL} J, Q<sub>M</sub> = {mM} · {lM} = {QM} J.",
        "Order the amounts of heat from largest to smallest. (Looking only at the mass or the melting temperature can give a wrong order.)",
      ],
      de: [
        "Die Wärme zum vollständigen Schmelzen eines Feststoffs bei seiner Schmelztemperatur ist Q = m · L<sub>f</sub>; die Temperatur ändert sich nicht, daher spielt der Wert der Schmelztemperatur keine Rolle.",
        "Q<sub>K</sub> = {mK} · {lK} = {QK} J, Q<sub>L</sub> = {mL} · {lL} = {QL} J, Q<sub>M</sub> = {mM} · {lM} = {QM} J.",
        "Die Wärmemengen der Größe nach ordnen. (Nur auf Masse oder Schmelztemperatur zu achten, kann eine falsche Reihenfolge ergeben.)",
      ],
    },
  });
})();
