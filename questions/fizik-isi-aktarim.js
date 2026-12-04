// FİZİK · Isı aktarımı ve iç enerji — Maarif 2026, 9. sınıf:
//   1) ısı aktarım yolları (iletim / konveksiyon / ışıma) ve yalıtım yargıları (statements, FİZ.9.4.5),
//   2) mum eritme deneyinde kontrol değişkenleri ve iletim hızı etmenleri (tablolu, statements, FİZ.9.4.6),
//   3) üç çubukta birim zamanda iletilen ısının sıralanması (tablolu, order, FİZ.9.4.6),
//   4) kaptaki maddeye yapılan işlemde sıcaklık – iç enerji – kütle değişimi (changes, FİZ.9.4.1).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "isi", grade: 9, ...t });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  const O = QB.MAARIF && QB.MAARIF.outcomes;
  if (O) {
    const fill = (c, en, de) => { if (O[c] && !O[c].en) Object.assign(O[c], { en, de }); };
    fill("FİZ.9.4.1", "Reasoning inductively about how internal energy is related to heat and temperature", "Induktives Schlussfolgern zum Zusammenhang von innerer Energie, Wärme und Temperatur");
    fill("FİZ.9.4.5", "Classifying the ways heat is transferred", "Die Arten der Wärmeübertragung klassifizieren");
    fill("FİZ.9.4.6", "Reflecting, from everyday experience, on the factors that affect the rate of heat conduction in solids", "Ausgehend von Alltagserfahrungen über die Faktoren nachdenken, die die Wärmeleitung in Festkörpern beeinflussen");
  }

  // ---------- 1) Isı aktarım yolları ve yalıtım (FİZ.9.4.5) ----------
  const EX_TR = [
    "Sıcak kumda yalınayak yürüyen birinin ayak tabanlarının ısınması",
    "Kışın dışarıdaki metal bir korkuluğu tutan elin üşümesi",
    "Ütünün tabanına değen kumaşın ısınması",
    "Altından ısıtılan bir tencerede suyun dipten yüzeye doğru dolaşarak ısınması",
    "Soba yanan bir odada ısınan havanın tavana yükselip soğuk havanın aşağı inmesiyle odanın ısınması",
    "Saç kurutma makinesinin üflediği sıcak hava akımıyla ıslak saçın ısınması",
    "Kamp ateşinin karşısında oturan birinin yüzünün, aradaki hava soğuk olduğu hâlde ısınması",
    "Kızılötesi ısıtıcı lambanın altındaki civcivlerin ısınması",
    "Uzay boşluğundaki bir uydunun Güneş'e bakan yüzeyinin ısınması",
  ];
  const EX_EN = [
    "The soles of the feet of someone walking barefoot on hot sand warming up",
    "A hand holding a metal railing outdoors in winter getting cold",
    "Fabric touching the base of an iron warming up",
    "Water in a pan heated from below warming up as it circulates from the bottom to the surface",
    "A room with a stove warming up as the heated air rises to the ceiling and the cold air sinks",
    "Wet hair warming up in the stream of hot air from a hair dryer",
    "The face of someone sitting in front of a campfire warming up although the air in between is cold",
    "Chicks warming up under an infrared heat lamp",
    "The side of a satellite in space that faces the Sun warming up",
  ];
  const EX_DE = [
    "Die Fußsohlen von jemandem, der barfuß über heißen Sand geht, werden warm.",
    "Eine Hand, die im Winter draußen ein Metallgeländer hält, wird kalt.",
    "Stoff, der die Sohle eines Bügeleisens berührt, wird warm.",
    "Wasser in einem von unten beheizten Topf wird warm, indem es vom Boden zur Oberfläche zirkuliert.",
    "Ein Zimmer mit Ofen wird warm, weil die erwärmte Luft zur Decke steigt und die kalte Luft absinkt.",
    "Nasses Haar wird im heißen Luftstrom eines Föhns warm.",
    "Das Gesicht von jemandem vor einem Lagerfeuer wird warm, obwohl die Luft dazwischen kalt ist.",
    "Küken werden unter einer Infrarot-Wärmelampe warm.",
    "Die der Sonne zugewandte Seite eines Satelliten im Weltraum wird warm.",
  ];
  const WAY_TR = ["iletim", "konveksiyon (taşınım)", "ışıma"], WAY_EN = ["conduction", "convection", "radiation"], WAY_DE = ["Wärmeleitung", "Konvektion (Wärmeströmung)", "Wärmestrahlung"];
  const wayStmt = (j) => ({
    text: T(`${sel("e" + j, EX_TR)}, ısının esas olarak ${sel("c" + j, WAY_TR)} yoluyla aktarılmasına örnektir.`,
      `${sel("e" + j, EX_EN)} is mainly an example of heat transfer by ${sel("c" + j, WAY_EN)}.`,
      `${sel("e" + j, EX_DE)} Das ist vor allem ein Beispiel für ${sel("c" + j, WAY_DE)}.`),
    truth: `c${j} == ceil(e${j} / 3)`,
  });
  add({
    id: "fiz9-isi-aktarim-yollari-yalitim-yargi", level: 1,
    outcome: "FİZ.9.4.5", beceri: ["FBAB2"],
    vars: {
      e1: { min: 1, max: 9 }, e2: { min: 1, max: 9 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, c3: { values: [1, 2] },
      o1: { values: [1, 2] }, o2: { values: [1, 2] }, a3: { min: 1, max: 3 },
      c1: "if(s1, ceil(e1 / 3), ((ceil(e1 / 3) - 1 + o1) % 3) + 1)",
      c2: "if(s2, ceil(e2 / 3), ((ceil(e2 / 3) - 1 + o2) % 3) + 1)",
      t3: "c3 == pick(a3, 1, 2, 1)",
    },
    where: ["ceil(e1 / 3) != ceil(e2 / 3)"],
    statements: [
      wayStmt(1), wayStmt(2),
      {
        text: T(sel("a3", [
          "Termosun iki cam çeperi arasındaki havası alınmış boşluk, ısının {if:c3 == 1|iletim ve konveksiyon|yalnızca ışıma} yoluyla aktarımını azaltır.",
          "Çift camlı pencerede iki cam arasındaki durgun hava tabakası, hava ısıyı {if:c3 == 1|iyi ilettiği|iyi iletmediği} için evden dışarıya ısı kaybını azaltır.",
          "Kışın kalın yün kazak giymek, liflerin arasında hapsolan havanın {if:c3 == 1|ısı iletimini yavaşlatması|vücuda ısı vermesi} sayesinde üşümeyi azaltır.",
        ]), sel("a3", [
          "The evacuated space between the two glass walls of a vacuum flask reduces heat transfer by {if:c3 == 1|conduction and convection|radiation only}.",
          "In a double-glazed window, the still layer of air between the panes reduces heat loss from the house because air is a {if:c3 == 1|good|poor} conductor of heat.",
          "Wearing a thick wool jumper in winter keeps us warmer because the air trapped between the fibres {if:c3 == 1|slows down heat conduction|gives heat to the body}.",
        ]), sel("a3", [
          "Der luftleere Raum zwischen den beiden Glaswänden einer Thermoskanne verringert {if:c3 == 1|die Wärmeübertragung durch Wärmeleitung und Konvektion|nur die Wärmeübertragung durch Wärmestrahlung}.",
          "Bei einem Doppelglasfenster verringert die ruhende Luftschicht zwischen den Scheiben den Wärmeverlust, weil Luft Wärme {if:c3 == 1|gut|schlecht} leitet.",
          "Ein dicker Wollpullover hält im Winter warm, weil die zwischen den Fasern eingeschlossene Luft {if:c3 == 1|die Wärmeleitung verlangsamt|dem Körper Wärme abgibt}.",
        ])),
        truth: "t3",
      },
    ],
    text: T(
      "Isı; iletim, konveksiyon ve ışıma yollarıyla aktarılır. Yalıtım, bu yollardan bir ya da birkaçıyla olan aktarımı azaltmaya dayanır. Buna göre,",
      "Heat is transferred by conduction, convection and radiation. Insulation works by reducing transfer along one or more of these ways.",
      "Wärme wird durch Wärmeleitung, Konvektion und Wärmestrahlung übertragen. Wärmedämmung beruht darauf, die Übertragung auf einem oder mehreren dieser Wege zu verringern.",
    ),
  });

  // ---------- 2) Mum eritme deneyi: kontrol değişkenleri (tablolu, FİZ.9.4.6) ----------
  // L çubuğu K'den, M çubuğu L'den türetilir: s = 1 ise yalnız sınanan değişken, s = 0 ise o değişkenle birlikte
  // bir değişken daha farklıdır. Yanılgılı öğrenci yalnız sınanan değişkenin farklı olmasına bakar (kontrolü unutur)
  // ve III'te iletim etmenlerinin etkisini ters yorumlar.
  const nx = (x) => `(${x} % 3) + 1`;
  const derive = (P, Q, a, s, o) => {
    const b = `(((${a}) - 1 + ${o}) % 3) + 1`;
    const ch = (i) => `(${a} == ${i} or (${s} == 0 and ${b} == ${i}))`;
    return {
      [`m${Q}`]: `if(${ch(1)}, ${nx(`m${P}`)}, m${P})`,
      [`l${Q}`]: `if(${ch(2)}, ${nx(`l${P}`)}, l${P})`,
      [`k${Q}`]: `if(${ch(3)}, ${nx(`k${P}`)}, k${P})`,
    };
  };
  const VAR_TR = ["madde cinsine", "çubuğun boyuna", "kesit alanına"], VAR_EN = ["the material", "the length of the rod", "the cross-sectional area"], VAR_DE = ["vom Material", "von der Stablänge", "von der Querschnittsfläche"];
  const pairStmt = (P, Q, a, s) => ({
    text: T(`${P} ve ${Q} çubuklarıyla yapılan ölçümler, iletim hızının ${sel(a, VAR_TR)} bağlı olup olmadığını sınamak için uygundur.`,
      `The measurements with rods ${P} and ${Q} are suitable for testing whether the rate of conduction depends on ${sel(a, VAR_EN)}.`,
      `Die Messungen mit den Stäben ${P} und ${Q} eignen sich, um zu prüfen, ob die Wärmeleitung ${sel(a, VAR_DE)} abhängt.`),
    truth: s,
  });
  const METAL = (lang) => ({ tr: ["bakır", "alüminyum", "demir"], en: ["copper", "aluminium", "iron"], de: ["Kupfer", "Aluminium", "Eisen"] })[lang];
  add({
    id: "fiz9-isi-iletim-mum-deneyi-degisken-yargi", level: 2,
    outcome: "FİZ.9.4.6", beceri: ["KB2.15"],
    vars: {
      mK: { min: 1, max: 3 }, lK: { min: 1, max: 3 }, kK: { min: 1, max: 3 },
      a1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, a3: { min: 1, max: 3 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, c3: { values: [1, 2] },
      o1: { values: [1, 2] }, o2: { values: [1, 2] },
      ...derive("K", "L", "a1", "s1", "o1"),
      ...derive("L", "M", "a2", "s2", "o2"),
      t3: "c3 == 1",
    },
    where: ["a1 != a2"],
    statements: [
      pairStmt("K", "L", "a1", "s1"),
      pairStmt("L", "M", "a2", "s2"),
      {
        text: T(`Diğer etmenler aynı kalmak koşuluyla ${sel("a3", ["çubuğun boyu kısaldıkça", "çubuğun kesit alanı büyüdükçe", "çubuk ısıyı daha iyi ileten bir metalden yapıldığında"])} mum {if:c3 == 1|daha kısa|daha uzun} sürede erir.`,
          `Other factors being equal, ${sel("a3", ["the shorter the rod", "the larger the cross-sectional area of the rod", "when the rod is made of a metal that conducts heat better"])}, the {if:c3 == 1|shorter|longer} the time the wax takes to melt.`,
          `Bei sonst gleichen Bedingungen schmilzt das Wachs ${sel("a3", ["bei einem kürzeren Stab", "bei größerer Querschnittsfläche des Stabes", "bei einem Stab aus einem besser wärmeleitenden Metall"])} in {if:c3 == 1|kürzerer|längerer} Zeit.`),
        truth: "t3",
      },
    ],
    lures: [["1", "1", "1 - t3"]],
    text: T(
      "Bir öğrenci, katı maddelerde ısı iletim hızını etkileyen etmenleri incelemek için özellikleri tabloda verilen K, L ve M metal çubuklarını hazırlıyor. Her çubuğun bir ucunu aynı anda, sıcaklığı sabit tutulan kaynar suya daldırıyor ve diğer ucuna yapıştırdığı eşit büyüklükteki mum parçalarının erime sürelerini ölçüyor (çubukların yan yüzeyleri yalıtılmıştır). Buna göre,",
      "To investigate the factors that affect the rate of heat conduction in solids, a student prepares metal rods K, L and M with the properties given in the table. At the same moment she dips one end of each rod into boiling water kept at constant temperature, and measures how long it takes for equal pieces of wax stuck to the other ends to melt (the sides of the rods are insulated). Accordingly,",
      "Um die Faktoren zu untersuchen, die die Wärmeleitung in Festkörpern beeinflussen, bereitet eine Schülerin die Metallstäbe K, L und M mit den Eigenschaften aus der Tabelle vor. Sie taucht gleichzeitig je ein Ende in kochendes Wasser konstanter Temperatur und misst, wie lange gleich große Wachsstücke am anderen Ende zum Schmelzen brauchen (die Mantelflächen der Stäbe sind isoliert).",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 126);
      const lang = f.t({ tr: "tr", en: "en", de: "de" });
      const M = METAL(lang);
      s.add(f.table(6, 4, [70, 92, 80, 86], 29, [
        [f.t({ tr: "Çubuk", en: "Rod", de: "Stab" }), f.t({ tr: "Metal", en: "Metal", de: "Metall" }), f.t({ tr: "Boy (cm)", en: "Length (cm)", de: "Länge (cm)" }), f.t({ tr: "Kesit (cm²)", en: "Area (cm²)", de: "Fläche (cm²)" })],
        ["K", M[v.mK - 1], f.n(10 * (v.lK + 1)), f.n(v.kK)],
        ["L", M[v.mL - 1], f.n(10 * (v.lL + 1)), f.n(v.kL)],
        ["M", M[v.mM - 1], f.n(10 * (v.lM + 1)), f.n(v.kM)],
      ]));
      return s;
    },
  });

  // ---------- 3) Üç çubukta birim zamanda iletilen ısı (tablolu, order, FİZ.9.4.6) ----------
  // İletim hızı ∝ (iletkenlik · kesit · sıcaklık farkı) / boy. Yanılgılar: boyla doğru orantı, yalnız madde cinsi.
  const P = { values: [1, 2, 3, 4] };
  add({
    id: "fiz9-isi-iletim-hizi-cubuk-siralama", level: 2,
    outcome: "FİZ.9.4.6", beceri: ["KB2.15"],
    vars: {
      kK: P, kL: P, kM: P, aK: { values: [1, 2, 3] }, aL: { values: [1, 2, 3] }, aM: { values: [1, 2, 3] },
      bK: { values: [1, 2, 3, 4] }, bL: { values: [1, 2, 3, 4] }, bM: { values: [1, 2, 3, 4] },
      tK: { values: [20, 40, 60] }, tL: { values: [20, 40, 60] }, tM: { values: [20, 40, 60] },
    },
    where: ["kK != kL or kL != kM", "bK != bL or bL != bM"],
    items: { K: "kK * aK * tK / bK", L: "kL * aL * tL / bL", M: "kM * aM * tM / bM" },
    lures: [{ K: "kK * aK * tK * bK", L: "kL * aL * tL * bL", M: "kM * aM * tM * bM" }, { K: "kK", L: "kL", M: "kM" }],
    symbol: "P",
    text: T(
      "Bir ısı değiştiricide, uçları farklı sıcaklıktaki iki ortama temas eden K, L ve M metal çubukları kullanılıyor. Çubukların ısı iletkenlikleri (k), kesit alanları (A), boyları (ℓ) ve uçları arasındaki sıcaklık farkları (ΔT) tabloda verilmiştir. Bir çubuktan birim zamanda iletilen ısı; ısı iletkenliği, kesit alanı ve uçlar arasındaki sıcaklık farkıyla doğru, çubuğun boyuyla ters orantılıdır. Çubukların yan yüzeyleri yalıtılmış olduğuna göre, birim zamanda iletilen ısılar P<sub>K</sub>, P<sub>L</sub> ve P<sub>M</sub> arasındaki ilişki nedir?",
      "A heat exchanger uses metal rods K, L and M whose ends touch two surroundings at different temperatures. The table gives the thermal conductivities (k), cross-sectional areas (A), lengths (ℓ) and temperature differences between the ends (ΔT). The heat conducted per unit time through a rod is directly proportional to its thermal conductivity, its cross-sectional area and the temperature difference between its ends, and inversely proportional to its length. The sides of the rods are insulated. How are the rates of heat conduction P<sub>K</sub>, P<sub>L</sub> and P<sub>M</sub> related?",
      "In einem Wärmetauscher werden die Metallstäbe K, L und M verwendet, deren Enden zwei Umgebungen verschiedener Temperatur berühren. Die Tabelle gibt die Wärmeleitfähigkeiten (k), Querschnittsflächen (A), Längen (ℓ) und Temperaturunterschiede zwischen den Enden (ΔT) an. Die pro Zeit durch einen Stab geleitete Wärme ist proportional zur Wärmeleitfähigkeit, zur Querschnittsfläche und zum Temperaturunterschied und umgekehrt proportional zur Länge. Die Mantelflächen sind isoliert. Wie verhalten sich die Wärmeströme P<sub>K</sub>, P<sub>L</sub> und P<sub>M</sub>?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 126);
      const g = (n, u) => (n === 1 ? u : f.n(n) + u);
      s.add(f.table(6, 4, [64, 66, 66, 66, 66], 29, [
        [f.t({ tr: "Çubuk", en: "Rod", de: "Stab" }), "k", "A", "ℓ", "ΔT (°C)"],
        ["K", g(v.kK, "k"), g(v.aK, "A"), g(v.bK, "ℓ"), f.n(v.tK)],
        ["L", g(v.kL, "k"), g(v.aL, "A"), g(v.bL, "ℓ"), f.n(v.tL)],
        ["M", g(v.kM, "k"), g(v.aM, "A"), g(v.bM, "ℓ"), f.n(v.tM)],
      ]));
      return s;
    },
  });

  // ---------- 4) Sıcaklık – iç enerji – kütle değişimi (changes, FİZ.9.4.1) ----------
  // İç enerji, maddenin miktarına, sıcaklığına ve hâline bağlıdır. Model (yalnız karşılaştırma için):
  // U = m · (T + 273) + 80 · m_sıvı  (1 cal/g·°C, erime ısısı 80 cal/g).
  add({
    id: "fiz9-isi-ic-enerji-sicaklik-kutle-degisim", level: 2,
    outcome: "FİZ.9.4.1", beceri: ["FBAB10"],
    vars: {
      c: { min: 1, max: 5 },
      m0: { values: [200, 300, 400, 500] }, dm: { values: [50, 100, 150] },
      T0: { values: [20, 25, 30, 40] }, dT: { values: [10, 15, 20] },
      mi: { values: [50, 80, 100] }, x: { values: [20, 30, 40] },
      mA: "if(c == 3, m0 + mi, m0)", mB: "pick(c, m0 + dm, m0, m0 + mi, m0 - dm, m0)",
      TA: "if(c == 3, 0, T0)", TB: "pick(c, T0, T0 + dT, 0, T0, T0 - dT)",
      LA: "if(c == 3, m0, mA)", LB: "if(c == 3, m0 + x, mB)",
      UA: "mA * (TA + 273) + 80 * LA", UB: "mB * (TB + 273) + 80 * LB",
    },
    where: ["c != 3 or x < mi"],
    changes: [
      { label: T("Sıcaklık", "Temperature", "Temperatur"), before: "TA", after: "TB" },
      { label: T("İç enerji", "Internal energy", "Innere Energie"), before: "UA", after: "UB" },
      { label: T("Kütle", "Mass", "Masse"), before: "mA", after: "mB" },
    ],
    text: T(
      "{if:c == 3|Isıca yalıtılmamış bir kapta 0 °C'de {mi} g buz ile {m0} g sudan oluşan bir karışım vardır. Kap düşük ateşte bir süre ısıtılıyor ve buzun {x} g'lık kısmı eriyor.|Bir kapta {T0} °C sıcaklıkta {m0} g su vardır. {if:c == 1|Kaba, sıcaklığı yine {T0} °C olan {dm} g su ekleniyor.|{if:c == 2|Kap ocakta bir süre ısıtılıyor ve suyun sıcaklığı {=T0+dT} °C oluyor (su kaynamıyor).|{if:c == 4|Kaptaki suyun {dm} g'lık kısmı lavaboya dökülüyor.|Kap buzdolabına konuyor ve suyun sıcaklığı {=T0-dT} °C oluyor (su donmuyor).}}}} Bu işlem sonunda kaptaki maddenin sıcaklığı, iç enerjisi ve kütlesi için ne söylenebilir? (Buharlaşma önemsizdir.)",
      "{if:c == 3|An uninsulated container holds a mixture of {mi} g of ice and {m0} g of water at 0 °C. The container is heated gently for a while and {x} g of the ice melts.|A container holds {m0} g of water at {T0} °C. {if:c == 1|{dm} g of water, also at {T0} °C, is added.|{if:c == 2|The container is heated on a stove for a while until the water is at {=T0+dT} °C (it does not boil).|{if:c == 4|{dm} g of the water is poured into the sink.|The container is put in a refrigerator until the water is at {=T0-dT} °C (it does not freeze).}}}} What happens to the temperature, the internal energy and the mass of the substance in the container? (Evaporation is negligible.)",
      "{if:c == 3|Ein nicht isoliertes Gefäß enthält ein Gemisch aus {mi} g Eis und {m0} g Wasser bei 0 °C. Das Gefäß wird eine Weile schwach erhitzt, dabei schmelzen {x} g des Eises.|Ein Gefäß enthält {m0} g Wasser von {T0} °C. {if:c == 1|Es werden {dm} g Wasser hinzugegossen, das ebenfalls {T0} °C hat.|{if:c == 2|Das Gefäß wird eine Weile auf dem Herd erhitzt, bis das Wasser {=T0+dT} °C hat (es siedet nicht).|{if:c == 4|{dm} g des Wassers werden ins Waschbecken gegossen.|Das Gefäß kommt in den Kühlschrank, bis das Wasser {=T0-dT} °C hat (es gefriert nicht).}}}} Wie ändern sich Temperatur, innere Energie und Masse des Stoffes im Gefäß? (Verdunstung ist vernachlässigbar.)",
    ),
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-isi-aktarim-yollari-yalitim-yargi": {
      tr: [
        "İletim: ısı, birbirine değen maddelerde tanecikten taneciğe aktarılır (kum–ayak, korkuluk–el, ütü–kumaş). Konveksiyon: ısı, akışkanın kendisinin yer değiştirmesiyle taşınır (tencerede dolaşan su, odada yükselen hava, kurutma makinesinin hava akımı). Işıma: ısı, madde gerekmeden elektromanyetik dalgalarla aktarılır (ateşin karşısında yüz, kızılötesi lamba, uzaydaki uydu).",
        "I. örnek {=ceil(e1/3)}. gruptadır (1 = iletim, 2 = konveksiyon, 3 = ışıma) → I. yargı {if:s1|doğru|yanlış}. II. örnek {=ceil(e2/3)}. gruptadır → II. yargı {if:s2|doğru|yanlış}.",
        "III. " + sel("a3", ["İletim ve konveksiyon için madde gerekir; vakum bu ikisini engeller, ışımayı ise parlak (gümüş kaplı) yüzeyler azaltır", "Durgun hava ısıyı kötü iletir; hareket edemediği için konveksiyon da sınırlı kalır", "Kazak ısı üretmez; hapsolan hava ısıyı kötü iletir ve vücudun ısısının dışarı aktarımını yavaşlatır"]) + " → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "Conduction: heat passes from particle to particle in materials that are in contact (sand–foot, railing–hand, iron–fabric). Convection: heat is carried by the fluid itself moving (water circulating in a pan, air rising in a room, the hair dryer's air stream). Radiation: heat is transferred by electromagnetic waves without needing matter (face in front of a fire, infrared lamp, satellite in space).",
        "Example I is in group {=ceil(e1/3)} (1 = conduction, 2 = convection, 3 = radiation) → statement I is {if:s1|true|false}. Example II is in group {=ceil(e2/3)} → statement II is {if:s2|true|false}.",
        "III. " + sel("a3", ["Conduction and convection need matter; the vacuum stops both, while radiation is reduced by shiny (silvered) surfaces", "Still air conducts heat poorly, and because it cannot move, convection is limited too", "A jumper does not produce heat; the trapped air conducts heat poorly and slows the loss of body heat"]) + " → statement III is {if:t3|true|false}.",
      ],
      de: [
        "Wärmeleitung: Wärme wird in sich berührenden Stoffen von Teilchen zu Teilchen weitergegeben (Sand–Fuß, Geländer–Hand, Bügeleisen–Stoff). Konvektion: Wärme wird durch das strömende Fluid selbst transportiert (zirkulierendes Wasser im Topf, aufsteigende Luft im Zimmer, Luftstrom des Föhns). Wärmestrahlung: Wärme wird ohne Materie durch elektromagnetische Wellen übertragen (Gesicht vor dem Feuer, Infrarotlampe, Satellit im Weltraum).",
        "Beispiel I gehört zur Gruppe {=ceil(e1/3)} (1 = Leitung, 2 = Konvektion, 3 = Strahlung) → Aussage I ist {if:s1|richtig|falsch}. Beispiel II gehört zur Gruppe {=ceil(e2/3)} → Aussage II ist {if:s2|richtig|falsch}.",
        "III. " + sel("a3", ["Leitung und Konvektion brauchen Materie; das Vakuum verhindert beide, die Strahlung wird durch glänzende (verspiegelte) Flächen verringert", "Ruhende Luft leitet Wärme schlecht, und weil sie sich nicht bewegen kann, ist auch die Konvektion gering", "Ein Pullover erzeugt keine Wärme; die eingeschlossene Luft leitet schlecht und verlangsamt den Wärmeverlust des Körpers"]) + " → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
    "fiz9-isi-iletim-mum-deneyi-degisken-yargi": {
      tr: [
        "Bir etmenin etkisini sınamak için yalnız o etmen farklı, diğer bütün etmenler (kontrol değişkenleri) aynı olmalıdır.",
        "I. K ile L'yi karşılaştırınca farklı olan etmen(ler): {if:mK != mL|madde cinsi |}{if:lK != lL|boy |}{if:kK != kL|kesit alanı|} → I. yargı {if:s1|doğru|yanlış (birden çok etmen değiştiği için sonuç hangisine bağlı, bilinemez)}.",
        "II. L ile M'yi karşılaştırınca farklı olan etmen(ler): {if:mL != mM|madde cinsi |}{if:lL != lM|boy |}{if:kL != kM|kesit alanı|} → II. yargı {if:s2|doğru|yanlış}.",
        "III. Çubuk kısaldıkça, kesiti büyüdükçe ya da ısıyı daha iyi ileten bir metalden yapıldıkça birim zamanda iletilen ısı artar ve mum daha kısa sürede erir → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "To test the effect of one factor, only that factor may differ; all other factors (control variables) must be the same.",
        "I. Comparing K with L, the factor(s) that differ: {if:mK != mL|material |}{if:lK != lL|length |}{if:kK != kL|cross-sectional area|} → statement I is {if:s1|true|false (more than one factor changes, so the cause cannot be identified)}.",
        "II. Comparing L with M, the factor(s) that differ: {if:mL != mM|material |}{if:lL != lM|length |}{if:kL != kM|cross-sectional area|} → statement II is {if:s2|true|false}.",
        "III. A shorter rod, a larger cross-section or a metal that conducts heat better gives more heat per unit time, so the wax melts sooner → statement III is {if:t3|true|false}.",
      ],
      de: [
        "Um die Wirkung eines Faktors zu prüfen, darf nur dieser Faktor verschieden sein; alle anderen Faktoren (Kontrollvariablen) müssen gleich sein.",
        "I. Vergleich K–L, verschiedene Faktoren: {if:mK != mL|Material |}{if:lK != lL|Länge |}{if:kK != kL|Querschnittsfläche|} → Aussage I ist {if:s1|richtig|falsch (mehrere Faktoren ändern sich, die Ursache ist nicht feststellbar)}.",
        "II. Vergleich L–M, verschiedene Faktoren: {if:mL != mM|Material |}{if:lL != lM|Länge |}{if:kL != kM|Querschnittsfläche|} → Aussage II ist {if:s2|richtig|falsch}.",
        "III. Ein kürzerer Stab, ein größerer Querschnitt oder ein besser leitendes Metall leiten pro Zeit mehr Wärme, das Wachs schmilzt früher → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
    "fiz9-isi-iletim-hizi-cubuk-siralama": {
      tr: [
        "Birim zamanda iletilen ısı P ∝ k · A · ΔT / ℓ'dir. Tablodaki katsayılarla oransal değerler hesaplanır.",
        "P<sub>K</sub> ∝ {kK} · {aK} · {tK} / {bK} = {=kK*aK*tK/bK:2}",
        "P<sub>L</sub> ∝ {kL} · {aL} · {tL} / {bL} = {=kL*aL*tL/bL:2}",
        "P<sub>M</sub> ∝ {kM} · {aM} · {tM} / {bM} = {=kM*aM*tM/bM:2}",
        "(Sık hatalar: uzun çubuğun daha çok ısı ilettiğini sanmak; yalnız metalin cinsine bakmak.)",
      ],
      en: [
        "The heat conducted per unit time is P ∝ k · A · ΔT / ℓ. Use the factors in the table to compute proportional values.",
        "P<sub>K</sub> ∝ {kK} · {aK} · {tK} / {bK} = {=kK*aK*tK/bK:2}",
        "P<sub>L</sub> ∝ {kL} · {aL} · {tL} / {bL} = {=kL*aL*tL/bL:2}",
        "P<sub>M</sub> ∝ {kM} · {aM} · {tM} / {bM} = {=kM*aM*tM/bM:2}",
        "(Common mistakes: thinking a longer rod conducts more heat; looking only at the kind of metal.)",
      ],
      de: [
        "Für den Wärmestrom gilt P ∝ k · A · ΔT / ℓ. Mit den Faktoren aus der Tabelle werden Verhältniswerte berechnet.",
        "P<sub>K</sub> ∝ {kK} · {aK} · {tK} / {bK} = {=kK*aK*tK/bK:2}",
        "P<sub>L</sub> ∝ {kL} · {aL} · {tL} / {bL} = {=kL*aL*tL/bL:2}",
        "P<sub>M</sub> ∝ {kM} · {aM} · {tM} / {bM} = {=kM*aM*tM/bM:2}",
        "(Häufige Fehler: annehmen, ein längerer Stab leite mehr Wärme; nur auf die Metallart achten.)",
      ],
    },
    "fiz9-isi-ic-enerji-sicaklik-kutle-degisim": {
      tr: [
        "İç enerji; maddenin taneciklerinin kinetik ve potansiyel enerjilerinin toplamıdır. Madde miktarına, sıcaklığa ve maddenin hâline bağlıdır. Sıcaklık ise taneciklerin ortalama kinetik enerjisinin ölçüsüdür, madde miktarına bağlı değildir.",
        "{if:c == 1|Aynı sıcaklıkta su eklenince sıcaklık değişmez; madde miktarı arttığı için kütle ve iç enerji artar.|{if:c == 2|Isıtılan suyun sıcaklığı artar; kütle değişmez; ortalama kinetik enerji arttığı için iç enerji artar.|{if:c == 3|Buz erirken karışımın sıcaklığı 0 °C'de kalır, kütle değişmez; alınan ısı tanecikler arasındaki bağları zayıflatmaya (potansiyel enerjiye) harcanır, iç enerji artar.|{if:c == 4|Su döküldüğünde kalan suyun sıcaklığı değişmez; madde miktarı azaldığı için kütle ve iç enerji azalır.|Soğutulan suyun sıcaklığı düşer, kütle değişmez; ısı verdiği için iç enerji azalır.}}}}",
        "Sonuç: sıcaklık {if:TB > TA|artar|{if:TB < TA|azalır|değişmez}}, iç enerji {if:UB > UA|artar|azalır}, kütle {if:mB > mA|artar|{if:mB < mA|azalır|değişmez}}. (Sık hata: iç enerjiyi sıcaklıkla aynı şey sanmak.)",
      ],
      en: [
        "Internal energy is the total kinetic and potential energy of the particles of a substance. It depends on the amount of substance, the temperature and the state. Temperature measures the average kinetic energy of the particles and does not depend on the amount.",
        "{if:c == 1|Adding water at the same temperature leaves the temperature unchanged; the amount of substance grows, so mass and internal energy increase.|{if:c == 2|The heated water's temperature rises; the mass stays the same; the average kinetic energy rises, so the internal energy increases.|{if:c == 3|While the ice melts the mixture stays at 0 °C and the mass is unchanged; the heat absorbed loosens the bonds between particles (potential energy), so the internal energy increases.|{if:c == 4|After pouring some water away the remaining water's temperature is unchanged; there is less substance, so mass and internal energy decrease.|The cooled water's temperature falls and the mass is unchanged; it gives off heat, so the internal energy decreases.}}}}",
        "Result: temperature {if:TB > TA|increases|{if:TB < TA|decreases|stays the same}}, internal energy {if:UB > UA|increases|decreases}, mass {if:mB > mA|increases|{if:mB < mA|decreases|stays the same}}. (Common mistake: treating internal energy as the same thing as temperature.)",
      ],
      de: [
        "Die innere Energie ist die Summe der kinetischen und potenziellen Energien der Teilchen eines Stoffes. Sie hängt von der Stoffmenge, der Temperatur und dem Aggregatzustand ab. Die Temperatur ist ein Maß für die mittlere kinetische Energie der Teilchen und hängt nicht von der Menge ab.",
        "{if:c == 1|Gibt man Wasser gleicher Temperatur dazu, bleibt die Temperatur gleich; die Stoffmenge wächst, also nehmen Masse und innere Energie zu.|{if:c == 2|Die Temperatur des erhitzten Wassers steigt; die Masse bleibt gleich; die mittlere kinetische Energie steigt, also nimmt die innere Energie zu.|{if:c == 3|Während das Eis schmilzt, bleibt das Gemisch bei 0 °C und die Masse gleich; die aufgenommene Wärme lockert die Bindungen zwischen den Teilchen (potenzielle Energie), die innere Energie nimmt zu.|{if:c == 4|Nach dem Weggießen bleibt die Temperatur des restlichen Wassers gleich; es ist weniger Stoff da, also nehmen Masse und innere Energie ab.|Die Temperatur des gekühlten Wassers sinkt, die Masse bleibt gleich; es gibt Wärme ab, also nimmt die innere Energie ab.}}}}",
        "Ergebnis: Temperatur {if:TB > TA|steigt|{if:TB < TA|sinkt|bleibt gleich}}, innere Energie {if:UB > UA|steigt|sinkt}, Masse {if:mB > mA|steigt|{if:mB < mA|sinkt|bleibt gleich}}. (Häufiger Fehler: innere Energie und Temperatur gleichsetzen.)",
      ],
    },
  });
})();
