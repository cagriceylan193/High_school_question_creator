// FİZİK · Fizik bilimi ve kariyer — Maarif 2026, 9. sınıf (FİZ.9.1.2 alt dallar, FİZ.9.1.3 bilim insanları,
// FİZ.9.1.4 kurumlar ve kariyer, FİZ.9.2.1 SI birimleri):
//   1) bilim ve teknoloji kurumları – çalışma alanları (statements),
//   2) fizik kulübü sunumları: bilim insanları – katkılar (statements),
//   3) günlük teknolojiler – fiziğin alt dalları (statements),
//   4) meteoroloji istasyonunda staj: birim dönüşümleri, nicelik türü ve kariyer (yazılı).
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Yargılarda yanlış eşleştirmeler, her öğe için elle seçilmiş açıkça yanlış iki seçenekten gelir
// (örneğin Kandilli Rasathanesi hem gözlem hem meteoroloji yaptığı için bu ikisi yanlış seçenek olarak kullanılmaz).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır; tools/dogruluk.js bağımsız tablolarla yeniden denetler.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "bilim", grade: 9, ...t });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;

  const oc3 = QB.MAARIF && QB.MAARIF.outcomes["FİZ.9.1.4"];
  if (oc3 && !oc3.en) Object.assign(oc3, { en: "Questioning physics-related career opportunities in science and technology institutions", de: "Physikbezogene Berufsmöglichkeiten in Wissenschafts- und Technologieeinrichtungen hinterfragen" });

  // Eşleştirme yargıları: k_j öğe, c_j iddia edilen eşi. s_j = 1 → doğru eş; s_j = 0 → öğeye özel yanlış listeden biri.
  const matchVars = (n, wrong) => {
    const v = {};
    const w1 = wrong.map((w) => w[0]).join(", "), w2 = wrong.map((w) => w[1]).join(", ");
    for (const j of [1, 2, 3]) {
      v["k" + j] = { min: 1, max: n };
      v["s" + j] = { values: [0, 1] };
      v["o" + j] = { values: [1, 2] };
    }
    for (const j of [1, 2, 3]) v["c" + j] = `if(s${j}, k${j}, if(o${j} == 1, pick(k${j}, ${w1}), pick(k${j}, ${w2})))`;
    return v;
  };
  const DIFF = ["k1 != k2", "k1 != k3", "k2 != k3"];

  // ---------- 1) Kurumlar ve çalışma alanları (FİZ.9.1.4) ----------
  const KUR = {
    tr: ["CERN (Avrupa Nükleer Araştırma Merkezi)", "Meteoroloji Genel Müdürlüğü (MGM)", "Kandilli Rasathanesi ve Deprem Araştırma Enstitüsü",
      "Türkiye Enerji, Nükleer ve Maden Araştırma Kurumu (TENMAK)", "TÜBİTAK Ulusal Metroloji Enstitüsü (UME)", "Türkiye Uzay Ajansı (TUA)", "TÜBİTAK Ulusal Gözlemevi"],
    en: ["CERN (the European Organization for Nuclear Research)", "The Turkish State Meteorological Service (MGM)", "The Kandilli Observatory and Earthquake Research Institute",
      "The Turkish Energy, Nuclear and Mineral Research Agency (TENMAK)", "The TÜBİTAK National Metrology Institute (UME)", "The Turkish Space Agency (TUA)", "The TÜBİTAK National Observatory"],
    de: ["Das CERN (Europäische Organisation für Kernforschung)", "Der türkische Wetterdienst (MGM)", "Das Kandilli-Observatorium und Erdbebenforschungsinstitut",
      "Die türkische Behörde für Energie-, Nuklear- und Bergbauforschung (TENMAK)", "Das Nationale Metrologieinstitut UME von TÜBİTAK", "Die Türkische Raumfahrtagentur (TUA)", "Die Nationale Sternwarte von TÜBİTAK"],
  };
  const ALAN = {
    tr: ["hızlandırıcılarda atom altı parçacıkların çarpıştırılıp incelenmesi", "hava durumu tahmini ile sıcaklık, rüzgâr ve basınç ölçümleri",
      "depremlerin sismometrelerle kaydedilmesi ve incelenmesi", "nükleer enerji ve radyasyondan korunma",
      "uzunluk, kütle ve zaman gibi büyüklüklerin ulusal ölçüm standartlarının korunması", "uzay politikaları ile uydu ve uzay teknolojilerinin geliştirilmesi",
      "teleskoplarla yıldızların ve öteki gök cisimlerinin gözlenmesi"],
    en: ["colliding and studying subatomic particles in accelerators", "weather forecasting and measuring temperature, wind and air pressure",
      "recording and studying earthquakes with seismometers", "nuclear energy and radiation protection",
      "maintaining the national measurement standards for quantities such as length, mass and time", "space policy and the development of satellite and space technology",
      "observing stars and other celestial bodies with telescopes"],
    de: ["der Untersuchung subatomarer Teilchen, die in Beschleunigern zur Kollision gebracht werden", "der Wettervorhersage und der Messung von Temperatur, Wind und Luftdruck",
      "der Aufzeichnung und Untersuchung von Erdbeben mit Seismometern", "der Kernenergie und dem Strahlenschutz",
      "der Bewahrung der nationalen Messnormale für Größen wie Länge, Masse und Zeit", "der Raumfahrtpolitik und der Entwicklung von Satelliten- und Raumfahrttechnik",
      "der Beobachtung von Sternen und anderen Himmelskörpern mit Teleskopen"],
  };
  // her kurum için açıkça yanlış iki alan (1 tabanlı)
  const KUR_YANLIS = [[2, 3], [1, 5], [1, 4], [2, 7], [3, 6], [3, 4], [4, 5]];
  const kurStmt = (j) => ({
    text: T(`${sel("k" + j, KUR.tr)}, temel olarak ${sel("c" + j, ALAN.tr)} alanında çalışır.`,
      `${sel("k" + j, KUR.en)} works mainly on ${sel("c" + j, ALAN.en)}.`,
      `${sel("k" + j, KUR.de)} befasst sich hauptsächlich mit ${sel("c" + j, ALAN.de)}.`),
    truth: `c${j} == k${j}`,
  });
  add({
    id: "fiz9-bilim-kurum-calisma-alani-yargi", level: 1,
    outcome: "FİZ.9.1.4", beceri: ["KB2.8"],
    vars: matchVars(7, KUR_YANLIS),
    where: DIFF,
    statements: [kurStmt(1), kurStmt(2), kurStmt(3)],
    text: T(
      "Fizik okumayı düşünen bir öğrenci, mezun olduktan sonra çalışabileceği bilim ve teknoloji kurumlarını araştırıyor ve her kurumun çalışma alanını bir cümleyle not ediyor. Buna göre,",
      "A student who is thinking about studying physics researches science and technology institutions where she could work after graduating, and notes the field of each institution in one sentence. Accordingly,",
      "Eine Schülerin, die ein Physikstudium erwägt, recherchiert Wissenschafts- und Technologieeinrichtungen, in denen sie nach dem Abschluss arbeiten könnte, und notiert das Arbeitsgebiet jeder Einrichtung in einem Satz. Demnach:",
    ),
    // Kurgular: aynı yargı yapısı, farklı bağlam (not, panel, yarışma, kart, broşür)
    scenarios: [
      {},
      { text: T("Okulun kariyer gününde fizik mezunu konuklar, çalıştıkları ya da birlikte proje yürüttükleri kurumları tanıtıyor. Bir öğrenci konuşmalardan kısa notlar alıyor. Buna göre,",
        "At the school's career day, physics graduates introduce the institutions they work at or run projects with. A student takes short notes from the talks. Accordingly,",
        "Beim Berufstag der Schule stellen Physikabsolventinnen und -absolventen die Einrichtungen vor, in denen sie arbeiten oder mit denen sie Projekte haben. Ein Schüler macht sich kurze Notizen. Demnach:") },
      { text: T("Bir bilgi yarışmasının 'Bilim kurumları' kategorisinde yarışmacıya, kurumların çalışma alanlarıyla ilgili cümleler okunuyor ve her cümlenin doğru olup olmadığı soruluyor. Buna göre,",
        "In the 'science institutions' category of a quiz show, a contestant hears sentences about what institutions work on and must judge each one. Accordingly,",
        "In der Kategorie „Wissenschaftseinrichtungen“ einer Quizshow hört ein Kandidat Sätze über die Arbeitsgebiete von Einrichtungen und muss jeden beurteilen. Demnach:") },
      { text: T("Rehberlik servisi, fizikle ilgilenen öğrenciler için 'Hangi kurumda ne iş yapılır?' başlıklı bir broşür hazırlamış. Broşürde kurumlar birer cümleyle tanıtılıyor. Buna göre,",
        "The school counselling service has prepared a brochure titled 'Who does what?' for students interested in physics, introducing institutions in one sentence each. Accordingly,",
        "Die Schulberatung hat für physikinteressierte Schüler eine Broschüre „Wer macht was?“ erstellt, die Einrichtungen in je einem Satz vorstellt. Demnach:") },
      { text: T("Bir öğretmen, sınıfa her birinin üzerinde bir kurumun adı ve kısa bir tanıtım cümlesi bulunan kartlar dağıtıyor; öğrencilerden hatalı kartları bulmalarını istiyor. Buna göre,",
        "A teacher hands out cards, each with the name of an institution and a short description, and asks the class to find the wrong cards. Accordingly,",
        "Eine Lehrerin verteilt Karten mit dem Namen einer Einrichtung und einer kurzen Beschreibung und bittet die Klasse, die falschen Karten zu finden. Demnach:") },
    ],
  });

  // ---------- 2) Bilim insanları ve katkıları (FİZ.9.1.3) ----------
  const BI = {
    tr: ["Galileo Galilei", "Isaac Newton", "İbn-i Heysem", "Biruni", "Michael Faraday", "James Clerk Maxwell", "Marie Curie", "Albert Einstein", "Feza Gürsey"],
    en: ["Galileo Galilei", "Isaac Newton", "Ibn al-Haytham", "Al-Biruni", "Michael Faraday", "James Clerk Maxwell", "Marie Curie", "Albert Einstein", "Feza Gürsey"],
    de: ["Galileo Galilei", "Isaac Newton", "Ibn al-Haitham", "Al-Biruni", "Michael Faraday", "James Clerk Maxwell", "Marie Curie", "Albert Einstein", "Feza Gürsey"],
  };
  const KATKI = {
    tr: ["eğik düzlemde yuvarlanan toplarla yapılan deneyler ve teleskopla Jüpiter'in uydularının gözlenmesi",
      "hareket yasalarının ve evrensel kütle çekim yasasının ortaya konması",
      "görmenin, cisimlerden göze gelen ışıkla gerçekleştiğini deneylerle savunan optik çalışmaları",
      "farklı maddelerin özkütlelerinin hassas biçimde ölçülmesi",
      "değişen manyetik alanın elektrik akımı oluşturduğunun (elektromanyetik indüksiyonun) keşfi",
      "elektrik ile manyetizmayı birleştiren denklemler ve ışığın elektromanyetik bir dalga olduğu öngörüsü",
      "radyoaktivite üzerine çalışmalar ile polonyum ve radyumun keşfi",
      "özel görelilik kuramı ve fotoelektrik olayın açıklanması",
      "temel parçacık fiziğinde simetriler üzerine kuramsal çalışmalar"],
    en: ["experiments with balls rolling down an inclined plane and observing Jupiter's moons through a telescope",
      "formulating the laws of motion and the law of universal gravitation",
      "optical studies arguing, through experiments, that we see because light travels from objects into the eye",
      "measuring the densities of different substances precisely",
      "discovering that a changing magnetic field produces an electric current (electromagnetic induction)",
      "equations that unify electricity and magnetism and the prediction that light is an electromagnetic wave",
      "research on radioactivity and the discovery of polonium and radium",
      "the special theory of relativity and the explanation of the photoelectric effect",
      "theoretical work on symmetries in elementary particle physics"],
    de: ["Versuche mit Kugeln, die eine schiefe Ebene hinabrollen, und die Beobachtung der Jupitermonde mit dem Fernrohr",
      "die Aufstellung der Bewegungsgesetze und des allgemeinen Gravitationsgesetzes",
      "optische Untersuchungen, die mit Versuchen zeigten, dass wir sehen, weil Licht von den Gegenständen ins Auge gelangt",
      "die genaue Messung der Dichten verschiedener Stoffe",
      "die Entdeckung, dass ein sich änderndes Magnetfeld einen elektrischen Strom erzeugt (elektromagnetische Induktion)",
      "Gleichungen, die Elektrizität und Magnetismus vereinen, und die Vorhersage, dass Licht eine elektromagnetische Welle ist",
      "Arbeiten zur Radioaktivität und die Entdeckung von Polonium und Radium",
      "die spezielle Relativitätstheorie und die Erklärung des Photoeffekts",
      "theoretische Arbeiten über Symmetrien in der Elementarteilchenphysik"],
  };
  const BI_YANLIS = [[7, 5], [5, 7], [5, 8], [6, 7], [1, 4], [4, 7], [2, 6], [4, 7], [1, 4]];
  const biStmt = (j) => ({
    text: T(`${sel("k" + j, BI.tr)} adlı bilim insanının fiziğe en bilinen katkısı ${sel("c" + j, KATKI.tr)} olmuştur.`,
      `${sel("k" + j, BI.en)} is best known in physics for ${sel("c" + j, KATKI.en)}.`,
      `${sel("k" + j, BI.de)} ist in der Physik vor allem bekannt für ${sel("c" + j, KATKI.de)}.`),
    truth: `c${j} == k${j}`,
  });
  add({
    id: "fiz9-bilim-insani-katki-yargi", level: 1,
    outcome: "FİZ.9.1.3", beceri: ["KB2.15"],
    vars: matchVars(9, BI_YANLIS),
    where: DIFF,
    statements: [biStmt(1), biStmt(2), biStmt(3)],
    text: T(
      "Okulun fizik kulübünde her öğrenci, fizik bilimine katkıda bulunmuş bir bilim insanının çalışmalarını ve deneyimlerini araştırıp sınıfa sunuyor. Kulüp başkanının sunumlardan aldığı notlara göre,",
      "In the school physics club, each student researches the work and experiences of a scientist who contributed to physics and presents them to the group. According to the notes the club president takes from the presentations,",
      "In der Physik-AG der Schule recherchiert jede Schülerin und jeder Schüler die Arbeit und die Erfahrungen einer Person, die zur Physik beigetragen hat, und stellt sie vor. Laut den Notizen, die die Leiterin der AG aus den Vorträgen macht:",
    ),
    // Kurgular: kulüp sunumu, müze kartları, poster sergisi, podcast, zaman çizelgesi ödevi
    scenarios: [
      {},
      { text: T("Bir bilim müzesinin 'Fiziğe yön verenler' köşesinde her bilim insanı için bir bilgi kartı var. Müzeyi gezen bir öğrenci kartlardan şu notları alıyor; ancak notlarından bazılarında isimleri karıştırmış olabilir. Buna göre,",
        "In the 'People who shaped physics' corner of a science museum there is an information card for each scientist. A visiting student copies notes from the cards, but may have mixed up some names. Accordingly,",
        "In der Ecke „Wegbereiter der Physik“ eines Wissenschaftsmuseums gibt es zu jeder Person eine Infokarte. Eine Schülerin schreibt sich Notizen ab, könnte aber Namen verwechselt haben. Demnach:") },
      { text: T("Okul koridorunda açılan bir poster sergisinde her posterde bir bilim insanının hayatı, karşılaştığı zorluklar ve fiziğe katkısı anlatılıyor. Bir öğrenci posterlerin özetini çıkarıyor. Buna göre,",
        "In a poster exhibition in the school corridor, each poster describes a scientist's life, the difficulties they faced and their contribution to physics. A student summarises the posters. Accordingly,",
        "In einer Posterausstellung im Schulflur beschreibt jedes Poster das Leben einer Person, ihre Schwierigkeiten und ihren Beitrag zur Physik. Ein Schüler fasst die Poster zusammen. Demnach:") },
      { text: T("Bir bilim podcast'inin her bölümü bir bilim insanına ayrılmış. Bölümleri dinleyen bir öğrenci, her bölümden aklında kalanı tek cümleyle yazıyor. Buna göre,",
        "Each episode of a science podcast is about one scientist. A student who listened writes down in one sentence what she remembers from each episode. Accordingly,",
        "Jede Folge eines Wissenschaftspodcasts handelt von einer Person. Eine Schülerin schreibt aus jeder Folge in einem Satz auf, was sie behalten hat. Demnach:") },
      { text: T("Tarih ve fizik öğretmenlerinin ortak ödevinde öğrenciler, bilim insanlarını bir zaman çizelgesine yerleştirip her birinin yanına en bilinen katkısını yazıyor. Bir öğrencinin çizelgesindeki bilgilere göre,",
        "In a joint history and physics assignment, students place scientists on a timeline and write each one's best-known contribution next to the name. According to one student's timeline,",
        "In einer gemeinsamen Geschichts- und Physikaufgabe ordnen Schüler Forschende auf einem Zeitstrahl an und notieren ihren bekanntesten Beitrag. Laut dem Zeitstrahl eines Schülers:") },
    ],
  });

  // ---------- 3) Teknolojiler ve fiziğin alt dalları (FİZ.9.1.2) ----------
  const TEK = {
    tr: ["Bir vincin güvenle kaldırabileceği en büyük yükün kuvvet ve tork dengesiyle hesaplanması",
      "Bir buzdolabında iç bölmedeki ısının dışarıya aktarılması",
      "Işığın fiber optik kablo içinde tam yansımalarla ilerletilmesi",
      "Atom saatlerinde atomların enerji düzeyleri arasındaki geçişlerden yararlanılması",
      "Bir nükleer santralde uranyum çekirdeklerinin bölünmesiyle enerji elde edilmesi",
      "Bilgisayar işlemcilerindeki yarı iletken transistörlerin tasarlanması",
      "Rüzgâr türbininin jeneratöründe, dönen mıknatıslar yardımıyla elektrik akımı üretilmesi"],
    en: ["Calculating the largest load a crane can lift safely using force and torque balance",
      "Moving heat from the inside of a refrigerator to the outside",
      "Guiding light along an optical fibre by total internal reflection",
      "Using transitions between the energy levels of atoms in atomic clocks",
      "Obtaining energy in a nuclear power plant by splitting uranium nuclei",
      "Designing the semiconductor transistors in computer processors",
      "Producing electric current with rotating magnets in the generator of a wind turbine"],
    de: ["Die Berechnung der größten Last, die ein Kran sicher heben kann, mit Kräfte- und Drehmomentgleichgewicht",
      "Das Abführen von Wärme aus dem Innenraum eines Kühlschranks nach außen",
      "Das Leiten von Licht in einer Glasfaser durch Totalreflexion",
      "Die Nutzung von Übergängen zwischen den Energieniveaus von Atomen in Atomuhren",
      "Die Energiegewinnung in einem Kernkraftwerk durch die Spaltung von Urankernen",
      "Der Entwurf der Halbleitertransistoren in Computerprozessoren",
      "Die Erzeugung von elektrischem Strom mit sich drehenden Magneten im Generator einer Windkraftanlage"],
  };
  const DAL = {
    tr: ["mekanik", "termodinamik", "optik", "atom fiziği", "nükleer fizik", "katıhal fiziği", "elektromanyetizma"],
    en: ["mechanics", "thermodynamics", "optics", "atomic physics", "nuclear physics", "solid-state physics", "electromagnetism"],
    de: ["Mechanik", "Thermodynamik", "Optik", "Atomphysik", "Kernphysik", "Festkörperphysik", "Elektromagnetismus"],
  };
  const TEK_YANLIS = [[5, 4], [3, 5], [2, 5], [1, 2], [3, 6], [1, 5], [3, 5]];
  const tekStmt = (j) => ({
    text: T(`${sel("k" + j, TEK.tr)}, en çok fiziğin ${sel("c" + j, DAL.tr)} alt dalının konusudur.`,
      `${sel("k" + j, TEK.en)} belongs mainly to the branch of physics called ${sel("c" + j, DAL.en)}.`,
      `${sel("k" + j, TEK.de)} gehört vor allem zum Teilgebiet ${sel("c" + j, DAL.de)} der Physik.`),
    truth: `c${j} == k${j}`,
  });
  add({
    id: "fiz9-bilim-teknoloji-alt-dal-yargi", level: 1,
    outcome: "FİZ.9.1.2", beceri: ["FBAB2"],
    vars: matchVars(7, TEK_YANLIS),
    where: DIFF,
    statements: [tekStmt(1), tekStmt(2), tekStmt(3)],
    text: T(
      "Bir bilim fuarında, günlük hayatta kullanılan teknolojiler ve bu teknolojilerin dayandığı fizik alt dalları tanıtılıyor. Fuar broşüründe yer alan bilgilere göre,",
      "At a science fair, everyday technologies and the branches of physics they are based on are presented. According to the fair brochure,",
      "Auf einer Wissenschaftsmesse werden Alltagstechnologien und die Teilgebiete der Physik vorgestellt, auf denen sie beruhen. Laut der Messebroschüre:",
    ),
    // Kurgular: bilim fuarı, ev ve şehir turu ödevi, bilim kampı istasyonları, mühendis blogu, sanayi gezisi
    scenarios: [
      {},
      { text: T("'Çevremdeki fizik' ödevinde bir öğrenci, evde ve şehirde gördüğü teknolojileri listeleyip her birinin fiziğin hangi alt dalıyla ilgili olduğunu yazıyor. Öğrencinin listesine göre,",
        "For a 'Physics around me' assignment, a student lists technologies seen at home and in the city and notes which branch of physics each belongs to. According to the student's list,",
        "Für die Aufgabe „Physik um mich herum“ listet ein Schüler Technologien aus Wohnung und Stadt auf und notiert, zu welchem Teilgebiet der Physik sie gehören. Laut seiner Liste:") },
      { text: T("Bir yaz bilim kampında her istasyonda bir teknoloji tanıtılıyor ve istasyon tabelasında ilgili fizik alt dalı yazıyor. Kampa katılan bir öğrenci tabelaları fotoğraflıyor. Tabelalara göre,",
        "At a summer science camp each station presents a technology, and the station sign names the related branch of physics. A participant photographs the signs. According to the signs,",
        "In einem Sommer-Wissenschaftscamp stellt jede Station eine Technologie vor; das Schild nennt das zugehörige Teilgebiet der Physik. Eine Teilnehmerin fotografiert die Schilder. Laut den Schildern:") },
      { text: T("Bir mühendis, kişisel blogunda 'Her gün kullandığımız fizik' başlıklı bir yazı yayımlıyor ve teknolojileri fiziğin alt dallarıyla eşleştiriyor. Yazıdaki eşleştirmelere göre,",
        "An engineer publishes a blog post titled 'The physics we use every day', matching technologies with branches of physics. According to the matches in the post,",
        "Ein Ingenieur veröffentlicht in seinem Blog den Beitrag „Physik, die wir täglich nutzen“ und ordnet Technologien Teilgebieten der Physik zu. Laut diesen Zuordnungen:") },
      { text: T("Bir sınıf, organize sanayi bölgesindeki fabrikaları geziyor. Rehber, gördükleri her teknolojinin fiziğin hangi alt dalına dayandığını anlatıyor; bir öğrenci bunları not ediyor. Notlara göre,",
        "A class visits factories in an industrial zone. The guide explains which branch of physics each technology they see is based on, and a student notes it down. According to the notes,",
        "Eine Klasse besucht Fabriken in einem Industriegebiet. Die Führerin erklärt, auf welchem Teilgebiet der Physik jede gezeigte Technologie beruht; ein Schüler notiert es. Laut den Notizen:") },
    ],
  });

  // ---------- 4) Yazılı: meteoroloji istasyonunda staj (FİZ.9.1.4, FİZ.9.2.1) ----------
  QB.add({
    id: "yazili-bilim-meteoroloji-staj-olcum", subject: "fizik", topic: "bilim", grade: 9, level: 2,
    outcome: "FİZ.9.1.4", beceri: ["KB2.8", "FBAB2"],
    vars: {
      vk: { values: [18, 36, 54, 72, 90, 108] },
      h: { values: [6, 9, 12, 15, 18, 21, 24, 27, 30] }, u: { values: [4, 5, 6] },
      P: { values: [987, 996, 1004, 1009, 1013, 1018, 1022, 1027] },
      q: { values: [1, 2] },
      vm: "vk / 3.6", tdk: "h * 1000 / u / 60", Pa: "P * 100",
    },
    where: [isInt("tdk")],
    text: T(
      "Fizik bölümünde okuyan bir öğrenci, yaz stajını bir meteoroloji istasyonunda yapıyor. Bir sabah şu ölçümleri kaydediyor: rüzgârın sürati {vk} km/sa, yer seviyesindeki hava basıncı {P} hPa (1 hPa = 100 Pa). Aynı sabah atmosferin üst katmanlarını ölçmek için bir radyosonda balonu bırakılıyor; balon {u} m/s sabit süratle düşey olarak yükseliyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "A physics undergraduate does her summer internship at a weather station. One morning she records these measurements: wind speed {vk} km/h, air pressure at ground level {P} hPa (1 hPa = 100 Pa). The same morning a radiosonde balloon is released to measure the upper layers of the atmosphere; it rises vertically at a constant {u} m/s. Answer the following questions.",
      "Eine Physikstudentin macht ihr Sommerpraktikum an einer Wetterstation. Eines Morgens notiert sie folgende Messwerte: Windgeschwindigkeit {vk} km/h, Luftdruck am Boden {P} hPa (1 hPa = 100 Pa). Am selben Morgen wird ein Radiosonden-Ballon gestartet, um die oberen Luftschichten zu messen; er steigt senkrecht mit konstant {u} m/s. Beantworte die folgenden Fragen.",
    ),
    // Kurgular: istasyon stajı, okul balon projesi, havalimanı meteoroloji birimi, kutup üssü, dağ gözlemevi
    scenarios: [
      {},
      { text: T("Bir lisenin bilim kulübü, yüksek irtifa balonu projesi için meteoroloji uzmanlarıyla çalışıyor. Fırlatma sabahı kulüp şunları kaydediyor: yerde rüzgârın sürati {vk} km/sa, hava basıncı {P} hPa (1 hPa = 100 Pa). Ölçüm cihazlarını taşıyan balon {u} m/s sabit süratle düşey olarak yükseliyor. Buna göre aşağıdaki soruları cevaplayınız.",
        "A high-school science club works with meteorologists on a high-altitude balloon project. On launch morning the club records: wind speed at the ground {vk} km/h, air pressure {P} hPa (1 hPa = 100 Pa). The balloon carrying the instruments rises vertically at a constant {u} m/s. Answer the following questions.",
        "Die Wissenschafts-AG eines Gymnasiums arbeitet für ein Höhenballon-Projekt mit Meteorologen zusammen. Am Startmorgen notiert die AG: Wind am Boden {vk} km/h, Luftdruck {P} hPa (1 hPa = 100 Pa). Der Ballon mit den Messgeräten steigt senkrecht mit konstant {u} m/s. Beantworte die folgenden Fragen.") },
      { text: T("Bir havalimanının meteoroloji biriminde çalışan bir fizik mühendisi, uçuşlar başlamadan önce pist başındaki ölçümleri kontrol ediyor: rüzgârın sürati {vk} km/sa, hava basıncı {P} hPa (1 hPa = 100 Pa). Üst atmosferdeki rüzgârları ölçmek için bırakılan bir balon {u} m/s sabit süratle düşey olarak yükseliyor. Buna göre aşağıdaki soruları cevaplayınız.",
        "A physics engineer in the meteorological unit of an airport checks the readings at the runway before flights start: wind speed {vk} km/h, air pressure {P} hPa (1 hPa = 100 Pa). A balloon released to measure winds in the upper atmosphere rises vertically at a constant {u} m/s. Answer the following questions.",
        "Ein Physikingenieur im Wetterdienst eines Flughafens prüft vor Flugbeginn die Messwerte an der Startbahn: Wind {vk} km/h, Luftdruck {P} hPa (1 hPa = 100 Pa). Ein Ballon, der die Höhenwinde messen soll, steigt senkrecht mit konstant {u} m/s. Beantworte die folgenden Fragen.") },
      { text: T("Antarktika'daki bir bilim üssünde görev yapan bir araştırmacı, günlük ölçümleri merkeze gönderiyor: rüzgârın sürati {vk} km/sa, hava basıncı {P} hPa (1 hPa = 100 Pa). Aynı gün ozon ölçümü için bırakılan bir balon {u} m/s sabit süratle düşey olarak yükseliyor. Buna göre aşağıdaki soruları cevaplayınız.",
        "A researcher at a science base in Antarctica sends the daily readings to headquarters: wind speed {vk} km/h, air pressure {P} hPa (1 hPa = 100 Pa). The same day a balloon released to measure ozone rises vertically at a constant {u} m/s. Answer the following questions.",
        "Eine Forscherin auf einer Forschungsstation in der Antarktis schickt die Tageswerte an die Zentrale: Wind {vk} km/h, Luftdruck {P} hPa (1 hPa = 100 Pa). Am selben Tag steigt ein Ballon zur Ozonmessung senkrecht mit konstant {u} m/s. Beantworte die folgenden Fragen.") },
      { text: T("Bir dağın tepesindeki gözlemevinde teknisyen olarak çalışan biri, gece gözlemine başlamadan önce hava koşullarını kaydediyor: rüzgârın sürati {vk} km/sa, hava basıncı {P} hPa (1 hPa = 100 Pa). Yakındaki istasyondan bırakılan bir ölçüm balonu {u} m/s sabit süratle düşey olarak yükseliyor. Buna göre aşağıdaki soruları cevaplayınız.",
        "A technician at a mountain-top observatory records the weather before the night's observations: wind speed {vk} km/h, air pressure {P} hPa (1 hPa = 100 Pa). A measuring balloon released from a nearby station rises vertically at a constant {u} m/s. Answer the following questions.",
        "Ein Techniker an einer Sternwarte auf einem Berggipfel notiert vor der nächtlichen Beobachtung das Wetter: Wind {vk} km/h, Luftdruck {P} hPa (1 hPa = 100 Pa). Ein Messballon einer nahen Station steigt senkrecht mit konstant {u} m/s. Beantworte die folgenden Fragen.") },
    ],
    parts: [
      {
        kind: "number", points: 2, unit: "m/s", answer: "vm", decimals: 0,
        text: T("Rüzgârın sürati SI biriminde (m/s) kaçtır?", "What is the wind speed in SI units (m/s)?", "Wie groß ist die Windgeschwindigkeit in SI-Einheiten (m/s)?"),
        solution: T("1 km/sa = 1000 m / 3600 s = 1/3,6 m/s. {vk} km/sa = {vk} / 3,6 = {vm} m/s.",
          "1 km/h = 1000 m / 3600 s = 1/3.6 m/s. {vk} km/h = {vk} / 3.6 = {vm} m/s.",
          "1 km/h = 1000 m / 3600 s = 1/3,6 m/s. {vk} km/h = {vk} / 3,6 = {vm} m/s."),
      },
      {
        kind: "number", points: 2, unit: "Pa", answer: "Pa", decimals: 0,
        text: T("Ölçülen hava basıncı kaç pascaldır (Pa)?", "How many pascals (Pa) is the measured air pressure?", "Wie viele Pascal (Pa) beträgt der gemessene Luftdruck?"),
        solution: T("{P} hPa = {P} · 100 Pa = {Pa} Pa.", "{P} hPa = {P} · 100 Pa = {Pa} Pa.", "{P} hPa = {P} · 100 Pa = {Pa} Pa."),
      },
      {
        kind: "number", points: 2, unit: { tr: "dk", en: "min", de: "min" }, answer: "tdk", decimals: 0,
        text: T("Balon {h} km yüksekliğe kaç dakikada ulaşır?", "How many minutes does the balloon take to reach a height of {h} km?", "Nach wie vielen Minuten erreicht der Ballon eine Höhe von {h} km?"),
        solution: T("h = {h} km = {=h*1000} m. t = h / v = {=h*1000} / {u} = {=h*1000/u} s = {=h*1000/u} / 60 = {tdk} dk.",
          "h = {h} km = {=h*1000} m. t = h / v = {=h*1000} / {u} = {=h*1000/u} s = {=h*1000/u} / 60 = {tdk} min.",
          "h = {h} km = {=h*1000} m. t = h / v = {=h*1000} / {u} = {=h*1000/u} s = {=h*1000/u} / 60 = {tdk} min."),
      },
      {
        kind: "select", points: 1,
        text: T("Kaydedilen büyüklüklerden hangisi {if:q == 1|vektörel bir büyüklüktür|SI birim sisteminde temel büyüklüktür}?",
          "Which of the recorded quantities {if:q == 1|is a vector quantity|is a base quantity in the SI system}?",
          "Welche der gemessenen Größen {if:q == 1|ist eine vektorielle Größe|ist eine Basisgröße im SI-System}?"),
        options: [T("Hava sıcaklığı", "Air temperature", "Lufttemperatur"), T("Rüzgârın hızı (sürati ve esme yönü)", "Wind velocity (speed and direction)", "Windgeschwindigkeit (Betrag und Richtung)"),
          T("Hava basıncı", "Air pressure", "Luftdruck"), T("Yağış miktarı (L/m²)", "Rainfall (L/m²)", "Niederschlagsmenge (L/m²)")],
        answer: "if(q == 1, 2, 1)",
        solution: T("{if:q == 1|Hız; büyüklüğü ve yönü olan vektörel bir büyüklüktür. Sıcaklık, basınç ve yağış miktarı skalerdir.|SI'nın yedi temel büyüklüğünden biri sıcaklıktır (birimi kelvin). Hız, basınç ve L/m² ile verilen yağış miktarı türetilmiş büyüklüklerdir.}",
          "{if:q == 1|Velocity has a magnitude and a direction, so it is a vector. Temperature, pressure and rainfall are scalars.|Temperature is one of the seven SI base quantities (unit kelvin). Velocity, pressure and rainfall in L/m² are derived quantities.}",
          "{if:q == 1|Die Geschwindigkeit hat Betrag und Richtung, ist also vektoriell. Temperatur, Druck und Niederschlag sind Skalare.|Die Temperatur ist eine der sieben SI-Basisgrößen (Einheit Kelvin). Geschwindigkeit, Druck und Niederschlag in L/m² sind abgeleitete Größen.}"),
      },
      {
        kind: "text", points: 3,
        text: T("Hava ölçümü yapılan bir kurumda fizik bilgisinin kullanıldığı iki görev ya da meslek yazınız. Her biri için fiziğin hangi alt dalından ya da konusundan yararlanıldığını belirtiniz.",
          "Name two jobs or tasks in an institution that measures the weather in which physics knowledge is used. For each, state which branch or topic of physics it draws on.",
          "Nenne zwei Aufgaben oder Berufe in einer Einrichtung, die das Wetter misst, in denen physikalisches Wissen gebraucht wird. Gib jeweils an, auf welches Teilgebiet oder Thema der Physik sie sich stützen."),
        model: T("Örnek: (1) Hava tahmini yapan meteoroloji mühendisi: sıcaklık, basınç ve nem değişimlerini yorumlar (termodinamik, akışkanlar mekaniği). (2) Radar ve uydu verilerini işleyen uzman: radar dalgalarının yansımasından yağışın yerini bulur (elektromanyetizma, dalgalar). Ölçüm cihazlarının kalibrasyonunu yapan teknisyen de ölçme ve birimler konusunu kullanır.",
          "Example: (1) A meteorological engineer who makes forecasts interprets changes in temperature, pressure and humidity (thermodynamics, fluid mechanics). (2) A specialist who processes radar and satellite data locates rain from reflected radar waves (electromagnetism, waves). A technician who calibrates the instruments also uses measurement and units.",
          "Beispiel: (1) Eine Meteorologin, die Vorhersagen macht, deutet Änderungen von Temperatur, Druck und Feuchte (Thermodynamik, Strömungslehre). (2) Ein Fachmann, der Radar- und Satellitendaten auswertet, findet Niederschlag über reflektierte Radarwellen (Elektromagnetismus, Wellen). Wer die Messgeräte kalibriert, nutzt Messen und Einheiten."),
        rubric: [
          { points: 1, text: T("Fizikle ilişkili, kuruma uygun birinci görevi/mesleği yazar.", "Names a first suitable physics-related job/task.", "Nennt eine erste passende, physikbezogene Aufgabe.") },
          { points: 1, text: T("İkinci uygun görevi/mesleği yazar.", "Names a second suitable job/task.", "Nennt eine zweite passende Aufgabe.") },
          { points: 1, text: T("Görevleri fiziğin doğru alt dalı ya da konusuyla ilişkilendirir.", "Links the jobs to a correct branch or topic of physics.", "Ordnet die Aufgaben einem passenden Teilgebiet der Physik zu.") },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  const why = (lang, list, dl, k) => sel(k, list[lang].map((x, i) => `${x} → ${dl[lang][i]}`));
  const steps3 = (lang, list, dl, intro, word) => [
    intro,
    ...[1, 2, 3].map((j) => `${["I", "II", "III"][j - 1]}. ${why(lang, list, dl, "k" + j)}. ${word[0]} ${"{if:s" + j + "|" + word[1] + "|" + word[2] + "}"}`),
  ];
  QB.solve({
    "fiz9-bilim-kurum-calisma-alani-yargi": {
      tr: steps3("tr", KUR, ALAN, "Her kurumun gerçek çalışma alanını notlardakiyle karşılaştıralım:", ["Not", "doğru.", "yanlış (alan başka bir kuruma ait)."]),
      en: steps3("en", KUR, ALAN, "Compare each institution's real field with the note:", ["The note is", "correct.", "wrong (the field belongs to another institution)."]),
      de: steps3("de", KUR, ALAN, "Vergleiche das tatsächliche Arbeitsgebiet jeder Einrichtung mit der Notiz:", ["Die Notiz ist", "richtig.", "falsch (das Gebiet gehört zu einer anderen Einrichtung)."]),
    },
    "fiz9-bilim-insani-katki-yargi": {
      tr: steps3("tr", BI, KATKI, "Her bilim insanının en bilinen katkısını nottakiyle karşılaştıralım:", ["Not", "doğru.", "yanlış (bu katkı başka bir bilim insanına aittir)."]),
      en: steps3("en", BI, KATKI, "Compare each scientist's best-known contribution with the note:", ["The note is", "correct.", "wrong (this contribution belongs to another scientist)."]),
      de: steps3("de", BI, KATKI, "Vergleiche den bekanntesten Beitrag jeder Person mit der Notiz:", ["Die Notiz ist", "richtig.", "falsch (dieser Beitrag stammt von jemand anderem)."]),
    },
    "fiz9-bilim-teknoloji-alt-dal-yargi": {
      tr: steps3("tr", TEK, DAL, "Her teknolojinin dayandığı fizik olayını ve alt dalı belirleyelim:", ["İfade", "doğru.", "yanlış."]),
      en: steps3("en", TEK, DAL, "Identify the physics behind each technology and its branch:", ["The statement is", "correct.", "wrong."]),
      de: steps3("de", TEK, DAL, "Bestimme die Physik hinter jeder Technologie und ihr Teilgebiet:", ["Die Aussage ist", "richtig.", "falsch."]),
    },
  });
})();
