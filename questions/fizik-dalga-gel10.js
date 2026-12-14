// FİZİK · Dalgalar, 10. sınıf 3. tur — Maarif 2026 (FİZ.10.4.1 periyodik hareket, FİZ.10.4.3 sınıflama, FİZ.10.4.6 deprem):
//   1) dalgaları mekanik/elektromanyetik ve enine/boyuna olarak sınıflama (statements, kurgu başına kendi örnekleri),
//   2) farklı biçimde verilen üç periyodik hareketin frekans sıralaması (tablolu, order),
//   3) deprem kavramları: odak, merkez üssü, büyüklük, şiddet, fay, artçı (statements, kurgu başına kendi betimlemeleri).
// Her kalıp 5 kurguludur. Tüm sorular, metinler ve tablolar bu proje için özgün olarak yazılmıştır
// (MEB/ÖSYM/yayınevi sorularından alınmamıştır). tools/dogruluk.js bağımsız tablolarla yeniden denetler.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "dalga", grade: 10, ...t });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // Eşleştirme yargıları (kurgu başına kendi öğe havuzu): e_j öğe, C_j doğru kategori, c_j gösterilen kategori;
  // yanlışta gösterilen kategori öğe için elle seçilmiş açıkça yanlış iki kategoriden biridir (W).
  const eslesme = (P, CAT, stmt, first) => {
    const n = P.code.length, vars = {};
    const w1 = P.W.map((w) => w[0]).join(", "), w2 = P.W.map((w) => w[1]).join(", ");
    for (const j of [1, 2, 3]) {
      vars["e" + j] = { min: 1, max: n }; vars["s" + j] = { values: [0, 1] }; vars["o" + j] = { values: [1, 2] };
      vars["C" + j] = `pick(e${j}, ${P.code.join(", ")})`;
      vars["c" + j] = `if(s${j}, C${j}, if(o${j} == 1, pick(e${j}, ${w1}), pick(e${j}, ${w2})))`;
    }
    const st = (j) => ({
      text: T(stmt.tr(sel("e" + j, P.items.tr), sel("c" + j, CAT.tr)), stmt.en(sel("e" + j, P.items.en), sel("c" + j, CAT.en)), stmt.de(sel("e" + j, P.items.de), sel("c" + j, CAT.de))),
      truth: `c${j} == C${j}`,
    });
    const W = { tr: ["Yargı", "doğru", "yanlış"], en: ["Statement", "true", "false"], de: ["Aussage", "richtig", "falsch"] };
    const line = (l, j) => `${["I", "II", "III"][j - 1]}. ${sel("e" + j, P.items[l])} → ${sel("C" + j, CAT[l])}. ${W[l][0]} {if:c${j} == C${j}|${W[l][1]}|${W[l][2]}}.`;
    return {
      vars, where: ["e1 != e2", "e1 != e3", "e2 != e3"], statements: [st(1), st(2), st(3)], text: P.intro,
      steps: { tr: [first.tr, ...[1, 2, 3].map((j) => line("tr", j))], en: [first.en, ...[1, 2, 3].map((j) => line("en", j))], de: [first.de, ...[1, 2, 3].map((j) => line("de", j))] },
    };
  };

  // ---------- 1) Dalga sınıflaması (FİZ.10.4.3) ----------
  // Kod: 1 mekanik-enine, 2 mekanik-boyuna, 3 elektromanyetik-enine (4 elektromanyetik-boyuna hiçbir örnekte doğru değildir).
  const WCAT = {
    tr: ["mekanik ve enine", "mekanik ve boyuna", "elektromanyetik ve enine", "elektromanyetik ve boyuna"],
    en: ["mechanical, transverse", "mechanical, longitudinal", "electromagnetic, transverse", "electromagnetic, longitudinal"],
    de: ["mechanische transversale", "mechanische longitudinale", "elektromagnetische transversale", "elektromagnetische longitudinale"],
  };
  const WST = { tr: (a, b) => `${a}, ${b} bir dalgadır.`, en: (a, b) => `${a}: this is ${/^[aeiou]/i.test(b) ? "an" : "a"} ${b} wave.`, de: (a, b) => `${a}: Das ist eine ${b} Welle.` };
  const WFIRST = T("Mekanik dalgalar yayılmak için maddesel ortama ihtiyaç duyar; elektromanyetik dalgalar boşlukta da yayılır ve hepsi enine dalgadır. Ortamın sıkışıp genleşmesiyle ilerleyen ses gibi dalgalar boyuna; tel, ip ve zarda titreşimin yayılma doğrultusuna dik olduğu dalgalar enine dalgadır.",
    "Mechanical waves need a material medium; electromagnetic waves also travel through a vacuum and are all transverse. Waves that travel as compressions and rarefactions of the medium, such as sound, are longitudinal; waves on strings, ropes and membranes, where the vibration is perpendicular to the direction of travel, are transverse.",
    "Mechanische Wellen brauchen ein materielles Medium; elektromagnetische Wellen breiten sich auch im Vakuum aus und sind alle transversal. Wellen aus Verdichtungen und Verdünnungen des Mediums wie Schall sind longitudinal; Wellen auf Saiten, Seilen und Membranen, bei denen die Schwingung senkrecht zur Ausbreitung steht, sind transversal.");
  const WLEAD = [
    T("Dalgalar, yayılmak için ortama ihtiyaç duyup duymamalarına göre mekanik ya da elektromanyetik; titreşim doğrultusunun yayılma doğrultusuna göre enine ya da boyuna olarak sınıflandırılır.",
      "Waves are classified as mechanical or electromagnetic according to whether they need a medium, and as transverse or longitudinal according to the direction of vibration relative to the direction of travel.",
      "Wellen werden danach, ob sie ein Medium brauchen, in mechanische und elektromagnetische und nach der Schwingungsrichtung relativ zur Ausbreitungsrichtung in transversale und longitudinale eingeteilt."),
    T("Her dalga için iki soru sorulur: maddesel bir ortam gerekiyor mu (gerekiyorsa mekanik, gerekmiyorsa elektromanyetik), titreşim yayılmaya dik mi (enine) yoksa aynı doğrultuda mı (boyuna)?",
      "Two questions are asked about every wave: does it need a material medium (yes: mechanical, no: electromagnetic), and is the vibration perpendicular to the travel (transverse) or along it (longitudinal)?",
      "Zu jeder Welle stellt man zwei Fragen: Braucht sie ein materielles Medium (ja: mechanisch, nein: elektromagnetisch), und schwingt sie senkrecht (transversal) oder längs (longitudinal) zur Ausbreitung?"),
    T("Sınıflamada iki ölçüt kullanılır. Birincisi ortam: maddesel ortamda ilerleyenler mekanik, boşlukta da ilerleyenler elektromanyetiktir. İkincisi titreşim yönü: yayılmaya dikse enine, paralelse boyunadır.",
      "Two criteria are used. The first is the medium: waves that need matter are mechanical, those that also cross a vacuum are electromagnetic. The second is the vibration: perpendicular to the travel means transverse, parallel means longitudinal.",
      "Es gibt zwei Kriterien. Erstens das Medium: Wellen, die Materie brauchen, sind mechanisch, solche, die auch das Vakuum durchqueren, elektromagnetisch. Zweitens die Schwingung: senkrecht zur Ausbreitung transversal, parallel dazu longitudinal."),
    T("Bir dalganın adı iki özelliğinden gelir: yayılmak için maddeye gerek duyması (mekanik) ya da duymaması (elektromanyetik) ve ortamdaki titreşimin yayılmaya göre dik (enine) ya da paralel (boyuna) olması.",
      "A wave's name comes from two properties: needing matter to travel (mechanical) or not (electromagnetic), and having a vibration perpendicular (transverse) or parallel (longitudinal) to the travel.",
      "Der Name einer Welle ergibt sich aus zwei Eigenschaften: Sie braucht Materie zur Ausbreitung (mechanisch) oder nicht (elektromagnetisch), und ihre Schwingung steht senkrecht (transversal) oder parallel (longitudinal) zur Ausbreitung."),
    T("Aşağıdaki yargılarda dalgalar iki yönden adlandırılmıştır: maddesel ortama bağımlılık (mekanik, elektromanyetik) ve titreşimin yayılma doğrultusuna göre konumu (enine, boyuna).",
      "In the statements below each wave is named in two ways: dependence on a material medium (mechanical, electromagnetic) and the vibration relative to the travel direction (transverse, longitudinal).",
      "In den folgenden Aussagen wird jede Welle auf zwei Arten benannt: Abhängigkeit von einem materiellen Medium (mechanisch, elektromagnetisch) und Lage der Schwingung zur Ausbreitungsrichtung (transversal, longitudinal)."),
  ];
  let wiN = 0;
  const WI = (t) => { const L = WLEAD[wiN++ % WLEAD.length]; return T(`${t[0]} ${L.tr} Buna göre,`, `${t[1]} ${L.en} Accordingly,`, `${t[2]} ${L.de} Demnach:`); };
  const WP = [
    { items: {
        tr: ["Gerili bir gitar telinde oluşan dalga", "Konuşurken havada yayılan ses", "Mikrodalga fırında yemeği ısıtan dalgalar", "Kablosuz internet (Wi-Fi) sinyali", "Bir ucundan ileri geri itilen sarmal yay boyunca ilerleyen sıkışmalar", "Bir ucu duvara bağlı ipin serbest ucu aşağı yukarı sallanınca ipte ilerleyen dalga"],
        en: ["The wave on a stretched guitar string", "The sound that travels through the air when we speak", "The waves that heat food in a microwave oven", "A wireless internet (Wi-Fi) signal", "The compressions travelling along a slinky pushed back and forth at one end", "The wave on a rope tied to a wall when its free end is shaken up and down"],
        de: ["Die Welle auf einer gespannten Gitarrensaite", "Der Schall, der sich beim Sprechen in der Luft ausbreitet", "Die Wellen, die im Mikrowellenherd das Essen erwärmen", "Ein WLAN-Signal", "Die Verdichtungen, die durch eine an einem Ende hin und her geschobene Spiralfeder laufen", "Die Welle auf einem an der Wand befestigten Seil, dessen freies Ende auf und ab bewegt wird"] },
      code: [1, 2, 3, 3, 2, 1], W: [[2, 3], [1, 4], [1, 4], [2, 4], [1, 4], [2, 3]],
      intro: WI(["Bir öğrenci evde ve okulda karşılaştığı dalgaları sınıflandırıyor.", "A student classifies waves met at home and at school.", "Eine Schülerin ordnet Wellen aus Alltag und Schule ein."]) },
    { items: {
        tr: ["Ultrason cihazının vücuda gönderdiği ses ötesi dalgalar", "Röntgen çekiminde kullanılan X ışınları", "Stetoskopla dinlenen kalp sesleri", "Temassız ateş ölçerin algıladığı kızılötesi ışınım", "Radyoterapide kullanılan gama ışınları", "Böbrek taşını kırmak için vücuda gönderilen şok dalgaları (ses atımları)"],
        en: ["The ultrasound waves an ultrasound scanner sends into the body", "The X-rays used for an X-ray image", "The heart sounds heard through a stethoscope", "The infrared radiation detected by a no-contact thermometer", "The gamma rays used in radiotherapy", "The shock waves (sound pulses) sent into the body to break up kidney stones"],
        de: ["Die Ultraschallwellen, die ein Ultraschallgerät in den Körper sendet", "Die Röntgenstrahlen für eine Röntgenaufnahme", "Die Herztöne, die man mit dem Stethoskop hört", "Die Infrarotstrahlung, die ein kontaktloses Fieberthermometer misst", "Die Gammastrahlen in der Strahlentherapie", "Die Stoßwellen (Schallpulse), die zum Zertrümmern von Nierensteinen in den Körper geschickt werden"] },
      code: [2, 3, 2, 3, 3, 2], W: [[1, 4], [2, 4], [1, 4], [2, 4], [1, 4], [1, 4]],
      intro: WI(["Bir hastanenin tanıtım gününde öğrencilere tıpta kullanılan dalgalar anlatılıyor.", "On a hospital open day, students learn about waves used in medicine.", "Bei einem Tag der offenen Tür im Krankenhaus lernen Schüler Wellen aus der Medizin kennen."]) },
    { items: {
        tr: ["Depremde kayaçlar içinde ilerleyen P (birincil) dalgaları", "Depremde kayaçlar içinde ilerleyen S (ikincil) dalgaları", "Deprem uyarı mesajını telefonlara taşıyan radyo dalgaları", "Ölçüm istasyonlarının konum belirlemede kullandığı GPS uydu sinyalleri", "Jeoloğun çekiçle kayaya vurunca havada yayılan ses"],
        en: ["The P (primary) waves travelling through rock in an earthquake", "The S (secondary) waves travelling through rock in an earthquake", "The radio waves carrying the earthquake alert to phones", "The GPS satellite signals the stations use to find their position", "The sound that spreads through the air when a geologist strikes a rock with a hammer"],
        de: ["Die P-Wellen (Primärwellen), die bei einem Erdbeben durch das Gestein laufen", "Die S-Wellen (Sekundärwellen), die bei einem Erdbeben durch das Gestein laufen", "Die Funkwellen, die die Erdbebenwarnung auf Handys bringen", "Die GPS-Satellitensignale, mit denen die Messstationen ihre Position bestimmen", "Der Schall, der sich in der Luft ausbreitet, wenn ein Geologe mit dem Hammer auf Gestein schlägt"] },
      code: [2, 1, 3, 3, 2], W: [[1, 4], [2, 3], [1, 4], [2, 4], [1, 4]],
      intro: WI(["Bir deprem gözlem istasyonunda çalışan bir mühendis, işinde karşılaştığı dalgaları anlatıyor.", "An engineer at an earthquake monitoring station describes the waves met at work.", "Eine Ingenieurin einer Erdbebenstation beschreibt Wellen aus ihrer Arbeit."]) },
    { items: {
        tr: ["Kemanın telinde oluşan dalga", "Salona yayılan müzik sesi", "Sahneyi aydınlatan ışık", "Kablosuz mikrofonun yaydığı radyo sinyali", "Gerili davul zarı üzerinde yayılan dalga", "Hoparlör zarının önündeki havada oluşan sıkışma ve genleşmeler"],
        en: ["The wave on a violin string", "The music spreading through the hall", "The light illuminating the stage", "The radio signal sent out by a wireless microphone", "The wave spreading over a stretched drumhead", "The compressions and rarefactions in the air in front of a loudspeaker cone"],
        de: ["Die Welle auf einer Geigensaite", "Die Musik, die sich im Saal ausbreitet", "Das Licht, das die Bühne beleuchtet", "Das Funksignal eines drahtlosen Mikrofons", "Die Welle auf einem gespannten Trommelfell", "Die Verdichtungen und Verdünnungen in der Luft vor einer Lautsprechermembran"] },
      code: [1, 2, 3, 3, 1, 2], W: [[2, 3], [1, 4], [1, 4], [2, 4], [2, 3], [1, 4]],
      intro: WI(["Bir konser salonunun teknik ekibi, konser sırasında oluşan dalgaları sınıflandırıyor.", "The technical crew of a concert hall classifies the waves produced during a concert.", "Das Technikteam eines Konzertsaals ordnet die Wellen ein, die bei einem Konzert entstehen."]) },
    { items: {
        tr: ["Gemi sonarının su altına gönderdiği ses atımları", "Liman kulesindeki radarın yaydığı dalgalar", "Deniz fenerinin ışığı", "İskeleye bağlı gergin halatın ucu silkelenince halatta ilerleyen dalga", "Su altında kilometrelerce yayılan balina sesleri", "Gemiyle haberleşmede kullanılan telsiz (radyo) dalgaları"],
        en: ["The sound pulses a ship's sonar sends under water", "The waves sent out by the radar on the harbour tower", "The light of a lighthouse", "The wave on a taut mooring rope when its end is jerked", "Whale calls travelling for kilometres under water", "The radio waves used to talk to a ship"],
        de: ["Die Schallpulse, die das Sonar eines Schiffs unter Wasser sendet", "Die Wellen des Radars auf dem Hafenturm", "Das Licht eines Leuchtturms", "Die Welle auf einem straffen Festmacherseil, wenn an seinem Ende geruckt wird", "Walgesänge, die sich kilometerweit unter Wasser ausbreiten", "Die Funkwellen für die Verständigung mit einem Schiff"] },
      code: [2, 3, 3, 1, 2, 3], W: [[1, 4], [1, 4], [2, 4], [2, 3], [1, 4], [2, 4]],
      intro: WI(["Bir limanda çalışan görevliler, işlerinde kullandıkları ya da karşılaştıkları dalgaları sınıflandırıyor.", "Harbour staff classify the waves they use or meet at work.", "Hafenmitarbeiter ordnen Wellen ein, die sie bei der Arbeit nutzen oder antreffen."]) },
  ];
  const wK = (P) => eslesme(P, WCAT, WST, WFIRST);
  add({
    id: "fiz10-dalga-mekanik-em-enine-boyuna-yargi", level: 1,
    outcome: "FİZ.10.4.3", beceri: ["FBAB2"],
    ...wK(WP[0]),
    // Kurgular: ev ve okul, hastane, deprem istasyonu, konser salonu, liman (her biri kendi örnek havuzuyla)
    scenarios: WP.map((P, i) => (i === 0 ? {} : wK(P))),
  });

  // ---------- 2) Üç periyodik hareketin frekans sıralaması (FİZ.10.4.1) ----------
  // u = 1: "a kez / b s" → f = a / b;  u = 2: "dakikada r kez" → f = r / 60;  u = 3: "periyot T" → f = 1 / T.
  // Yanılgılar: tabloda yazan sayıyı doğrudan karşılaştırmak; "dakikada" verilen sayıyı saniyede sanmak.
  const per = (X) => ({
    [`u${X}`]: { min: 1, max: 3 }, [`a${X}`]: { values: [6, 10, 12, 15, 18, 20, 24, 30] }, [`b${X}`]: { values: [10, 12, 15, 20, 30, 60] },
    [`r${X}`]: { values: [6, 12, 18, 24, 30, 36, 45, 60, 90, 120, 150, 180] }, [`T${X}`]: { values: [0.4, 0.5, 0.8, 1, 1.25, 2, 2.5, 4, 5, 8, 10] },
    [`f${X}`]: `if(u${X} == 1, a${X} / b${X}, if(u${X} == 2, r${X} / 60, 1 / T${X}))`,
    [`h${X}`]: `if(u${X} == 1, a${X}, if(u${X} == 2, r${X}, T${X}))`,
    [`m${X}`]: `if(u${X} == 2, r${X}, f${X})`,
  });
  const FQ = { tr: "Bu hareketlerin frekansları f<sub>K</sub>, f<sub>L</sub> ve f<sub>M</sub> arasındaki ilişki nedir?",
    en: "How are the frequencies f<sub>K</sub>, f<sub>L</sub> and f<sub>M</sub> of these motions related?",
    de: "Wie verhalten sich die Frequenzen f<sub>K</sub>, f<sub>L</sub> und f<sub>M</sub> dieser Bewegungen?" };
  const fq = (tr, en, de) => ({ text: T(tr + " Gözlemler tabloda farklı biçimlerde yazılmıştır. " + FQ.tr, en + " The observations are written in different forms in the table. " + FQ.en, de + " Die Beobachtungen stehen in unterschiedlicher Form in der Tabelle. " + FQ.de) });
  add({
    id: "fiz10-dalga-uc-periyodik-hareket-frekans-siralama", level: 2,
    outcome: "FİZ.10.4.1", beceri: ["KB2.15"],
    vars: { ...per("K"), ...per("L"), ...per("M") },
    where: ["uK != uL", "uL != uM", "uK != uM", "abs(fK - fL) > 0.04", "abs(fL - fM) > 0.04", "abs(fK - fM) > 0.04"],
    items: { K: "fK", L: "fL", M: "fM" },
    lures: [{ K: "hK", L: "hL", M: "hM" }, { K: "mK", L: "mL", M: "mM" }],
    symbol: "f",
    ...fq("Fizik laboratuvarında K, L ve M ile gösterilen üç periyodik hareket (sarkaçlar ve yaylı düzenekler) gözleniyor.",
      "In the physics lab, three periodic motions K, L and M (pendulums and spring set-ups) are observed.",
      "Im Physiklabor werden drei periodische Bewegungen K, L und M (Pendel und Federanordnungen) beobachtet."),
    // Kurgular: laboratuvar, spor salonu, kıyıda doğa gözlemi, ev, müzik dersi
    scenarios: [
      {},
      fq("Bir spor salonunda üç sporcunun (K, L, M) yaptığı tekrarlı hareketler (ip atlama, kürek çekme, ağırlık kaldırma) kronometreyle gözleniyor.",
        "In a gym, the repeated movements of three athletes (K, L, M) — skipping, rowing and lifting — are timed with a stopwatch.",
        "In einem Fitnessstudio werden die wiederholten Bewegungen dreier Sportler (K, L, M) — Seilspringen, Rudern, Gewichtheben — mit der Stoppuhr beobachtet."),
      fq("Bir kıyıda doğa gözlemi yapan öğrenciler; dalgalarla inip çıkan bir şamandıranın, rüzgârda sallanan bir dalın ve kanat çırpan bir martının (K, L, M) periyodik hareketlerini kaydediyor.",
        "Students on a nature walk by the shore record the periodic motions of a buoy bobbing on the waves, a branch swaying in the wind and a gull flapping its wings (K, L, M).",
        "Schüler bei einer Naturbeobachtung an der Küste notieren die periodischen Bewegungen einer auf den Wellen schaukelnden Boje, eines im Wind schwingenden Astes und einer flatternden Möwe (K, L, M)."),
      fq("Evde bir öğrenci; çamaşır ipinde sallanan bir askının, duvar saatinin sarkacının ve tavan vantilatörünün bir kanadının (K, L, M) periyodik hareketlerini gözlüyor.",
        "At home a student watches the periodic motions of a hanger swinging on a washing line, the pendulum of a wall clock and one blade of a ceiling fan (K, L, M).",
        "Zu Hause beobachtet eine Schülerin die periodischen Bewegungen eines Kleiderbügels an der Wäscheleine, des Pendels einer Wanduhr und eines Flügels des Deckenventilators (K, L, M)."),
      fq("Bir müzik dersinde metronomun, orkestra şefinin batonunun ve bir davulcunun vuruşlarının (K, L, M) tekrarları ölçülüyor.",
        "In a music lesson, the repetitions of a metronome, a conductor's baton and a drummer's strokes (K, L, M) are measured.",
        "Im Musikunterricht werden die Wiederholungen eines Metronoms, des Taktstocks einer Dirigentin und der Schläge eines Schlagzeugers (K, L, M) gemessen."),
    ],
    figure: (v, f) => {
      const s = f.svg(320, 128);
      const g = (X) => {
        const u = v["u" + X];
        if (u === 1) return f.n(v["a" + X]) + f.t({ tr: " kez / ", en: " times / ", de: "-mal / " }) + f.n(v["b" + X]) + " s";
        if (u === 2) return f.t({ tr: "dakikada ", en: "", de: "" }) + f.n(v["r" + X]) + f.t({ tr: " kez", en: " times per minute", de: "-mal pro Minute" });
        return f.t({ tr: "periyot ", en: "period ", de: "Periode " }) + f.n(v["T" + X]) + " s";
      };
      s.add(f.table(10, 4, [60, 240], 26, [
        ["", f.t({ tr: "Gözlem", en: "Observation", de: "Beobachtung" })],
        ...["K", "L", "M"].map((X) => [X, g(X)]),
      ]));
      s.add(f.text(160, 123, f.t([{ tr: "Fizik laboratuvarı", en: "Physics lab", de: "Physiklabor" }, { tr: "Spor salonu", en: "Gym", de: "Sporthalle" }, { tr: "Kıyıda doğa gözlemi", en: "Nature on the shore", de: "Natur am Ufer" }, { tr: "Evde", en: "At home", de: "Zu Hause" }, { tr: "Müzik dersi", en: "Music class", de: "Musikunterricht" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 3) Deprem kavramları (FİZ.10.4.6) ----------
  const QCAT = {
    tr: ["odak (iç merkez)", "merkez üssü (dış merkez)", "büyüklük (magnitüd)", "şiddet", "fay", "artçı deprem"],
    en: ["the focus (hypocentre)", "the epicentre", "the magnitude", "the intensity", "a fault", "aftershocks"],
    de: ["der Herd (Hypozentrum)", "das Epizentrum", "die Magnitude", "die Intensität", "eine Verwerfung", "Nachbeben"],
  };
  const QST = { tr: (a, b) => `${a}, şu kavrama karşılık gelir: ${b}.`, en: (a, b) => `${a} corresponds to this concept: ${b}.`, de: (a, b) => `${a} entspricht dem Begriff: ${b}.` };
  const QFIRST = T("Odak, kırılmanın yer altında başladığı noktadır; merkez üssü odağın yeryüzündeki tam üstüdür. Büyüklük, açığa çıkan enerjiyi gösteren ve yere göre değişmeyen tek değerdir; şiddet ise depremin bir yerdeki etkisidir ve yerden yere değişir. Fay, blokların kaydığı kırık yüzeydir; artçılar ana depremden sonraki küçük depremlerdir.",
    "The focus is the point underground where the rupture starts; the epicentre is the point on the surface directly above it. Magnitude is a single value for the energy released and does not depend on location; intensity is the effect at a particular place and varies from place to place. A fault is the fracture surface along which blocks slip; aftershocks are smaller quakes after the main shock.",
    "Der Herd ist der Punkt im Untergrund, an dem der Bruch beginnt; das Epizentrum liegt direkt darüber an der Oberfläche. Die Magnitude ist ein einziger, ortsunabhängiger Wert für die freigesetzte Energie; die Intensität ist die Wirkung an einem Ort und ändert sich von Ort zu Ort. Eine Verwerfung ist die Bruchfläche, an der Blöcke gleiten; Nachbeben sind kleinere Beben nach dem Hauptbeben.");
  const QW = [[2, 5], [1, 4], [4, 1], [3, 6], [1, 6], [5, 3]];
  const QP = [
    { items: {
        tr: ["Yer kabuğunda kırılmanın başladığı ve enerjinin ilk açığa çıktığı nokta", "Bu noktanın yeryüzünde tam üstünde bulunan nokta", "Depremde açığa çıkan enerjiyi gösteren ve ölçüldüğü yere göre değişmeyen tek değer", "Depremin belli bir yerde insanlar ve yapılar üzerinde bıraktığı etkinin derecesi", "Kayaç blokların birbirine göre kaydığı kırık yüzey", "Ana depremden sonra aynı bölgede olan daha küçük depremler"],
        en: ["The point in the crust where the rupture starts and energy is first released", "The point on the surface directly above that point", "The single value that shows the energy released and does not depend on where it is measured", "The degree of the effect an earthquake has on people and buildings at a given place", "The fracture surface along which blocks of rock slide past each other", "The smaller earthquakes in the same area after the main shock"],
        de: ["Der Punkt in der Erdkruste, an dem der Bruch beginnt und Energie zuerst frei wird", "Der Punkt an der Oberfläche direkt über diesem Punkt", "Der einzige Wert, der die freigesetzte Energie angibt und nicht vom Messort abhängt", "Das Ausmaß der Wirkung eines Bebens auf Menschen und Gebäude an einem bestimmten Ort", "Die Bruchfläche, an der Gesteinsblöcke aneinander vorbeigleiten", "Die kleineren Beben im selben Gebiet nach dem Hauptbeben"] },
      intro: T("Bir afet bilinci broşüründe depremle ilgili kavramlar tanımlanıyor. Buna göre,", "A disaster-awareness leaflet defines terms related to earthquakes. Accordingly,", "Eine Broschüre zum Katastrophenschutz erklärt Begriffe rund um Erdbeben. Demnach:") },
    { items: {
        tr: ["Haberde 'deprem yerin yaklaşık 10 km altında başladı' denilen nokta", "Haberde 'depremin merkezi ilçenin 5 km doğusundaki köy' denilen yer", "Haberde 'deprem 5,8 olarak ölçüldü' denilen değer", "Haberde 'sarsıntı il merkezinde hafif, köyde ise yıkıcı hissedildi' denilerek karşılaştırılan nicelik", "Haberde 'deprem bölgedeki bilinen kırık hattında oluştu' denilen yapı", "Haberde 'gece boyunca 40'tan fazla küçük sarsıntı kaydedildi' denilen depremler"],
        en: ["The point described in a news report as 'the quake started about 10 km below ground'", "The place described as 'the centre of the quake was the village 5 km east of the town'", "The value reported as 'the quake measured 5.8'", "The quantity compared in 'the shaking was felt as light in the city but destructive in the village'", "The structure described as 'the quake occurred on the known fracture line in the region'", "The quakes described as 'more than 40 small tremors were recorded overnight'"],
        de: ["Der Punkt, von dem eine Nachricht sagt: 'Das Beben begann etwa 10 km unter der Erde'", "Der Ort, von dem es heißt: 'Das Zentrum des Bebens war das Dorf 5 km östlich der Kleinstadt'", "Der Wert in 'Das Beben wurde mit 5,8 gemessen'", "Die Größe, die in 'In der Stadt war das Beben leicht, im Dorf zerstörerisch zu spüren' verglichen wird", "Die Struktur in 'Das Beben entstand an der bekannten Bruchlinie der Region'", "Die Beben in 'Über Nacht wurden mehr als 40 kleine Erschütterungen aufgezeichnet'"] },
      intro: T("Bir öğrenci, bir deprem haberindeki ifadeleri deprem kavramlarıyla eşleştiriyor. Buna göre,", "A student matches phrases from an earthquake news report with earthquake concepts. Accordingly,", "Ein Schüler ordnet Formulierungen aus einer Erdbebenmeldung Fachbegriffen zu. Demnach:") },
    { items: {
        tr: ["Müzedeki derinlik kesitinde yıldızla gösterilen, depremin yer altında başladığı nokta", "Haritada bu yıldızın tam üstüne çizilen kırmızı daire", "Panoda depremler için verilen 4,0, 6,0, 7,8 gibi, her deprem için tek olan değerler", "Haritada aynı depremin farklı illerdeki etkisini I–XII arası Roma rakamlarıyla gösteren renkli bölgeler", "Bahçedeki çitin depremde birkaç metre kaydığını gösteren kırık hat", "Grafikte ana depremden sonraki günlerde sayısı giderek azalan küçük sarsıntılar"],
        en: ["The point marked with a star in the museum's depth section, where the quake started underground", "The red circle drawn on the map directly above that star", "Values such as 4.0, 6.0 and 7.8 on the board, one per earthquake", "The coloured zones on the map showing the effect of the same quake in different provinces with Roman numerals I–XII", "The fracture line along which a garden fence was shifted several metres in the quake", "The small tremors on the graph that become fewer in the days after the main shock"],
        de: ["Der im Tiefenschnitt des Museums mit einem Stern markierte Punkt, an dem das Beben unterirdisch begann", "Der rote Kreis auf der Karte direkt über diesem Stern", "Werte wie 4,0, 6,0 und 7,8 auf der Tafel, einer pro Beben", "Die farbigen Zonen auf der Karte, die die Wirkung desselben Bebens in verschiedenen Provinzen mit römischen Zahlen I–XII zeigen", "Die Bruchlinie, an der ein Gartenzaun beim Beben um mehrere Meter versetzt wurde", "Die kleinen Erschütterungen im Diagramm, die in den Tagen nach dem Hauptbeben seltener werden"] },
      intro: T("Bir deprem müzesindeki panolar inceleniyor. Buna göre,", "Visitors study the display boards in an earthquake museum. Accordingly,", "Besucher betrachten die Tafeln in einem Erdbebenmuseum. Demnach:") },
    { items: {
        tr: ["Birçok istasyonun kayıtlarından hesaplanan, depremin derinde başladığı nokta", "Bu noktanın yeryüzündeki izdüşümü olarak haritada işaretlenen yer", "Kayıtlardaki dalga genliğinden ve uzaklıktan hesaplanıp bütün istasyonlar için aynı bulunan değer", "Gönüllülerin 'masadaki bardaklar devrildi' gibi gözlemlerinden her yer için ayrı belirlenen değer", "Uydu görüntülerinde iki yakası birbirine göre kaymış görünen çizgi", "Ana sarsıntıdan sonraki haftalarda sismograflara düşen küçük kayıtlar"],
        en: ["The deep starting point of the quake, calculated from the records of many stations", "The place marked on the map as the surface projection of that point", "The value calculated from wave amplitudes and distances that comes out the same for every station", "The value set separately for each place from volunteers' reports such as 'the glasses on the table fell over'", "The line in satellite images whose two sides appear shifted relative to each other", "The small records on the seismographs in the weeks after the main shock"],
        de: ["Der tiefe Ausgangspunkt des Bebens, berechnet aus den Aufzeichnungen vieler Stationen", "Der Ort, der als Projektion dieses Punktes an der Oberfläche auf der Karte markiert ist", "Der aus Wellenamplituden und Entfernungen berechnete Wert, der für alle Stationen gleich herauskommt", "Der Wert, der für jeden Ort getrennt aus Meldungen wie 'Die Gläser auf dem Tisch fielen um' bestimmt wird", "Die Linie auf Satellitenbildern, deren beide Seiten gegeneinander verschoben erscheinen", "Die kleinen Ausschläge auf den Seismografen in den Wochen nach dem Hauptbeben"] },
      intro: T("Bir deprem gözlem merkezinde bir uzman, bir depremden sonra yapılan çalışmaları anlatıyor. Buna göre,", "At an earthquake observatory, an expert describes the work done after a quake. Accordingly,", "In einer Erdbebenwarte erklärt eine Expertin die Arbeiten nach einem Beben. Demnach:") },
    { items: {
        tr: ["Eğitmenin maketin içinde 'deprem burada, derinde başlar' diyerek gösterdiği nokta", "Maketin yüzeyinde bu noktanın tam üstüne konan bayrak", "Eğitmenin 'her deprem için tek bir sayıdır, açığa çıkan enerjiyi anlatır' dediği değer", "Eğitmenin 'aynı deprem uzak bir kentte hafif, yakındaki köyde güçlü hissedilir' diyerek anlattığı nicelik", "Maketteki iki tahta bloğun birbirine sürtünerek kaydığı yüzey", "Eğitmenin 'ana depremden sonra gelebilir, hazırlıklı olun' dediği sarsıntılar"],
        en: ["The point inside the model that the instructor shows saying 'the quake starts here, deep down'", "The flag placed on the surface of the model directly above that point", "The value the instructor calls 'a single number for each quake that tells the energy released'", "The quantity the instructor explains with 'the same quake feels light in a distant city but strong in a nearby village'", "The surface along which the two wooden blocks of the model rub and slide", "The shocks the instructor warns about: 'they may come after the main quake, be prepared'"],
        de: ["Der Punkt im Modell, den der Ausbilder mit 'Hier, in der Tiefe, beginnt das Beben' zeigt", "Die Fahne auf der Modelloberfläche direkt über diesem Punkt", "Der Wert, den der Ausbilder 'eine einzige Zahl pro Beben für die freigesetzte Energie' nennt", "Die Größe, die er mit 'Dasselbe Beben ist in einer fernen Stadt leicht, im nahen Dorf stark zu spüren' erklärt", "Die Fläche, an der die beiden Holzblöcke des Modells reibend gleiten", "Die Erschütterungen, vor denen er warnt: 'Sie können nach dem Hauptbeben kommen, seid vorbereitet'"] },
      intro: T("Okuldaki deprem tatbikatından önce bir afet eğitmeni, bir maket üzerinde depremi anlatıyor. Buna göre,", "Before the school earthquake drill, a disaster instructor explains earthquakes using a model. Accordingly,", "Vor der Erdbebenübung in der Schule erklärt ein Katastrophenschutz-Ausbilder Erdbeben an einem Modell. Demnach:") },
  ].map((P) => ({ ...P, code: [1, 2, 3, 4, 5, 6], W: QW }));
  const qK = (P) => eslesme(P, QCAT, QST, QFIRST);
  add({
    id: "fiz10-dalga-deprem-kavram-eslestirme-yargi", level: 1,
    outcome: "FİZ.10.4.6", beceri: ["KB2.8"],
    ...qK(QP[0]),
    // Kurgular: afet broşürü, haber metni, deprem müzesi, gözlem merkezi, tatbikat maketi (her biri kendi betimlemeleriyle)
    scenarios: QP.map((P, i) => (i === 0 ? {} : qK(P))),
  });

  // ---------- adım adım çözümler ----------
  const frow = (l, X) => `${X}: {if:u${X} == 1|f = {a${X}} / {b${X}} = {f${X}:2} Hz|{if:u${X} == 2|f = {r${X}} / 60 = {f${X}:2} Hz|f = 1 / T = 1 / {T${X}} = {f${X}:2} Hz}}`;
  QB.solve({
    "fiz10-dalga-uc-periyodik-hareket-frekans-siralama": {
      tr: ["Frekans, birim zamandaki tekrar sayısıdır: f = (tekrar sayısı) / (süre) = 1 / T. Bütün gözlemler Hz'e (1/s) çevrilir; dakika 60 s'dir.", frow("tr", "K"), frow("tr", "L"), frow("tr", "M"), "Değerler büyükten küçüğe sıralanır. (Tablodaki sayıları doğrudan karşılaştırmak yanlış sonuç verir; periyot büyüdükçe frekans küçülür.)"],
      en: ["Frequency is the number of repetitions per unit time: f = (repetitions) / (time) = 1 / T. Convert every observation to Hz (1/s); a minute is 60 s.", frow("en", "K"), frow("en", "L"), frow("en", "M"), "Order the values from largest to smallest. (Comparing the numbers in the table directly is wrong; a larger period means a smaller frequency.)"],
      de: ["Die Frequenz ist die Zahl der Wiederholungen pro Zeit: f = (Wiederholungen) / (Zeit) = 1 / T. Alle Beobachtungen in Hz (1/s) umrechnen; eine Minute hat 60 s.", frow("de", "K"), frow("de", "L"), frow("de", "M"), "Die Werte der Größe nach ordnen. (Die Tabellenzahlen direkt zu vergleichen ist falsch; eine größere Periode bedeutet eine kleinere Frequenz.)"],
    },
  });
})();
