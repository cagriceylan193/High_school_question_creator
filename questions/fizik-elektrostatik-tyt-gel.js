// FİZİK · Elektrostatik — TYT (grade 10; elektriklenme Maarif 2026 programında yok → _mufredat.js 0; alan çizgileri FİZ.11.2.2):
//   1) sürtünmeyle elektriklenme dizisinden yük işareti, elektron aktarımı ve itme/çekme (statements, tablolu),
//   2) sürtünmede aktarılan elektron sayısı, öteki cismin yükü, kütle değişimi ve nötr cismin çekilmesi (yazılı),
//   3) iki noktasal yükün elektrik alan çizgileri şeklinden işaret, büyüklük ve etkileşim (statements, şekil alan
//      vektörü sayısal olarak izlenerek çizilir).
// Her kalıp 5 kurguludur. Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır
// (MEB/ÖSYM/yayınevi sorularından alınmamıştır). tools/dogruluk.js bağımsız modellerle yeniden çözer.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // ---------- 1) Sürtünmeyle elektriklenme dizisi ----------
  // Dizide (+) uçtan (−) uca 1–6. Sürtünen iki maddeden sırası küçük olan elektron kaybeder, pozitif yüklenir.
  const TR = (P) => {
    const nm = (k, l) => sel(k, P.mat[l]);
    return {
      vars: {
        a1: { min: 1, max: 6 }, b1: { min: 1, max: 6 }, n1: [0, 1],
        a2: { min: 1, max: 6 }, b2: { min: 1, max: 6 }, d2: [0, 1],
        a3: { min: 1, max: 6 }, b3: { min: 1, max: 6 }, x3: { min: 1, max: 6 }, y3: { min: 1, max: 6 }, i3: [0, 1],
        L2: "if(d2 == 1, a2, b2)",
      },
      where: ["a1 != b1", "a2 != b2", "a3 != b3", "x3 != y3", "a3 != x3", "a3 != y3", "b3 != x3", "b3 != y3", "a1 + 10 * b1 != a2 + 10 * b2"],
      statements: [
        { text: T(`Birbirine sürtülen ${nm("a1", "tr")} ile ${nm("b1", "tr")} maddelerinden ${nm("a1", "tr")} {if:n1 == 1|pozitif|negatif} yüklenir.`,
          `When ${nm("a1", "en")} and ${nm("b1", "en")} are rubbed together, ${nm("a1", "en")} becomes {if:n1 == 1|positively|negatively} charged.`,
          `Werden ${nm("a1", "de")} und ${nm("b1", "de")} aneinander gerieben, wird ${nm("a1", "de")} {if:n1 == 1|positiv|negativ} geladen.`),
          truth: "(a1 < b1) == (n1 == 1)" },
        { text: T(`Birbirine sürtülen ${nm("a2", "tr")} ile ${nm("b2", "tr")} maddelerinden elektron kaybeden ${nm("L2", "tr")} olur.`,
          `When ${nm("a2", "en")} and ${nm("b2", "en")} are rubbed together, the material that loses electrons is ${nm("L2", "en")}.`,
          `Beim Aneinanderreiben von ${nm("a2", "de")} und ${nm("b2", "de")} gibt ${nm("L2", "de")} Elektronen ab.`),
          truth: "(L2 == min(a2, b2))" },
        { text: T(`Önce ${nm("a3", "tr")} ile ${nm("b3", "tr")}, ayrıca ${nm("x3", "tr")} ile ${nm("y3", "tr")} birbirine sürtülüyor. Sürtülen ${nm("a3", "tr")} ile ${nm("x3", "tr")} birbirine yaklaştırılırsa birbirini {if:i3 == 1|iter|çeker}.`,
          `After ${nm("a3", "en")} is rubbed with ${nm("b3", "en")} and, separately, ${nm("x3", "en")} with ${nm("y3", "en")}, the rubbed ${nm("a3", "en")} and ${nm("x3", "en")} {if:i3 == 1|repel|attract} each other when brought close.`,
          `Nachdem ${nm("a3", "de")} mit ${nm("b3", "de")} und getrennt davon ${nm("x3", "de")} mit ${nm("y3", "de")} gerieben wurde, {if:i3 == 1|stoßen sich ${nm("a3", "de")} und ${nm("x3", "de")} beim Annähern ab|ziehen sich ${nm("a3", "de")} und ${nm("x3", "de")} beim Annähern an}.`),
          truth: "((a3 < b3) == (x3 < y3)) == (i3 == 1)" },
      ],
      text: P.intro,
      steps: {
        tr: ["Dizide (+) uca yakın olan madde elektronlarını daha kolay verir: sürtünmede dizide üstte olan elektron kaybedip pozitif, alttaki elektron kazanıp negatif yüklenir. Aynı işaretli yükler iter, zıt işaretliler çeker.",
          `I. ${nm("a1", "tr")} dizide {if:a1 < b1|üstte|altta}: {if:a1 < b1|pozitif|negatif} yüklenir. Yargı {if:(a1 < b1) == (n1 == 1)|doğru|yanlış}.`,
          `II. Elektron kaybeden, dizide üstte olandır. Yargı {if:L2 == min(a2, b2)|doğru|yanlış}.`,
          `III. ${nm("a3", "tr")} {if:a3 < b3|pozitif|negatif}, ${nm("x3", "tr")} {if:x3 < y3|pozitif|negatif} yüklenir; {if:(a3 < b3) == (x3 < y3)|aynı işaretli oldukları için iterler|zıt işaretli oldukları için çekerler}. Yargı {if:((a3 < b3) == (x3 < y3)) == (i3 == 1)|doğru|yanlış}.`],
        en: ["A material nearer the (+) end gives up electrons more easily: on rubbing, the one higher in the series loses electrons and becomes positive, the lower one gains electrons and becomes negative. Like charges repel, unlike charges attract.",
          `I. ${nm("a1", "en")} is {if:a1 < b1|higher|lower} in the series: it becomes {if:a1 < b1|positive|negative}. The statement is {if:(a1 < b1) == (n1 == 1)|true|false}.`,
          `II. The material that loses electrons is the one higher in the series. The statement is {if:L2 == min(a2, b2)|true|false}.`,
          `III. ${nm("a3", "en")} becomes {if:a3 < b3|positive|negative}, ${nm("x3", "en")} {if:x3 < y3|positive|negative}; {if:(a3 < b3) == (x3 < y3)|like charges, so they repel|unlike charges, so they attract}. The statement is {if:((a3 < b3) == (x3 < y3)) == (i3 == 1)|true|false}.`],
        de: ["Ein Stoff näher am (+)-Ende gibt leichter Elektronen ab: Beim Reiben verliert der in der Reihe weiter oben stehende Elektronen und wird positiv, der untere nimmt Elektronen auf und wird negativ. Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an.",
          `I. ${nm("a1", "de")} steht in der Reihe {if:a1 < b1|weiter oben|weiter unten}: positiv/negativ → {if:a1 < b1|positiv|negativ}. Die Aussage ist {if:(a1 < b1) == (n1 == 1)|richtig|falsch}.`,
          `II. Elektronen gibt der weiter oben stehende Stoff ab. Die Aussage ist {if:L2 == min(a2, b2)|richtig|falsch}.`,
          `III. ${nm("a3", "de")} wird {if:a3 < b3|positiv|negativ}, ${nm("x3", "de")} {if:x3 < y3|positiv|negativ}; {if:(a3 < b3) == (x3 < y3)|gleichnamig, also Abstoßung|ungleichnamig, also Anziehung}. Die Aussage ist {if:((a3 < b3) == (x3 < y3)) == (i3 == 1)|richtig|falsch}.`],
      },
      figure: (v, f) => {
        const s = f.svg(300, 228);
        s.add(f.text(150, 12, f.t({ tr: "(+) uç", en: "(+) end", de: "(+)-Ende" }), { cls: "mut" }));
        s.add(f.table(40, 24, [44, 176], 26, [[f.t({ tr: "Sıra", en: "No.", de: "Nr." }), f.t({ tr: "Madde", en: "Material", de: "Stoff" })], ...P.mat[f.lang || "tr"].map((m, i) => [String(i + 1), m])]));
        s.add(f.text(150, 24 + 7 * 26 + 12, f.t({ tr: "(−) uç", en: "(−) end", de: "(−)-Ende" }), { cls: "mut" }));
        return s;
      },
    };
  };
  const TP = [
    { mat: { tr: ["cam", "yün", "ipek", "kâğıt", "kehribar", "PVC plastik"], en: ["glass", "wool", "silk", "paper", "amber", "PVC plastic"], de: ["Glas", "Wolle", "Seide", "Papier", "Bernstein", "PVC-Kunststoff"] },
      intro: T("Bir fizik laboratuvarında elektriklenme deneylerinde kullanılan maddeler, sürtünmeyle elektriklenme dizisindeki sıralarına göre (+) uçtan (−) uca doğru tabloda verilmiştir. Maddeler başlangıçta yüksüzdür. Buna göre,",
        "The materials used in charging experiments in a physics lab are listed in the table in their order in the triboelectric series, from the (+) end to the (−) end. All materials are uncharged at first. Accordingly,",
        "Die Stoffe für Reibungselektrizitätsversuche in einem Physiklabor sind in der Tabelle nach ihrer Stellung in der triboelektrischen Reihe vom (+)-Ende zum (−)-Ende geordnet. Alle Stoffe sind anfangs ungeladen. Demnach:") },
    { mat: { tr: ["insan saçı", "naylon", "yün", "pamuk", "polyester", "polipropilen"], en: ["human hair", "nylon", "wool", "cotton", "polyester", "polypropylene"], de: ["Menschenhaar", "Nylon", "Wolle", "Baumwolle", "Polyester", "Polypropylen"] },
      intro: T("Bir tekstil firması, kuru havada giysilerin neden çıtırdadığını anlatan bir broşür hazırlıyor. Broşürde saç ve kumaş türleri, sürtünmeyle elektriklenme dizisindeki sıralarına göre (+) uçtan (−) uca doğru tabloda verilmiştir; maddeler başlangıçta yüksüzdür. Buna göre,",
        "A textile company prepares a leaflet explaining why clothes crackle in dry air. In it, hair and fabric types are listed in the table in their order in the triboelectric series, from the (+) end to the (−) end; all are uncharged at first. Accordingly,",
        "Eine Textilfirma erstellt eine Broschüre darüber, warum Kleidung bei trockener Luft knistert. Darin sind Haar und Stoffarten in der Tabelle nach ihrer Stellung in der triboelektrischen Reihe vom (+)-Ende zum (−)-Ende geordnet; alle sind anfangs ungeladen. Demnach:") },
    { mat: { tr: ["insan derisi", "insan saçı", "yün kazak", "kâğıt peçete", "lastik balon", "streç film"], en: ["human skin", "human hair", "wool (jumper)", "paper (napkin)", "rubber (balloon)", "polyethylene (cling film)"], de: ["Menschenhaut", "Menschenhaar", "Wolle (Pullover)", "Papier (Serviette)", "Gummi (Ballon)", "Polyethylen (Frischhaltefolie)"] },
      intro: T("Bir doğum günü partisinde çocuklar balonlarla elektriklenme oyunları oynuyor. Oyunda kullanılan maddeler, sürtünmeyle elektriklenme dizisindeki sıralarına göre (+) uçtan (−) uca doğru tabloda verilmiştir; başlangıçta hepsi yüksüzdür. Buna göre,",
        "At a birthday party, children play static-electricity games with balloons. The materials used are listed in the table in their order in the triboelectric series, from the (+) end to the (−) end; all are uncharged at first. Accordingly,",
        "Auf einem Kindergeburtstag spielen Kinder mit Ballons Elektrisierspiele. Die verwendeten Stoffe sind in der Tabelle nach ihrer Stellung in der triboelektrischen Reihe vom (+)-Ende zum (−)-Ende geordnet; alle sind anfangs ungeladen. Demnach:") },
    { mat: { tr: ["cam", "naylon", "ipek", "alüminyum", "ahşap", "PVC boru"], en: ["glass", "nylon", "silk", "aluminium", "wood", "PVC (pipe)"], de: ["Glas", "Nylon", "Seide", "Aluminium", "Holz", "PVC (Rohr)"] },
      intro: T("Bir atölyede toz tutmayan yüzeyler tasarlamak için malzemelerin elektriklenmesi inceleniyor. Malzemeler, sürtünmeyle elektriklenme dizisindeki sıralarına göre (+) uçtan (−) uca doğru tabloda verilmiştir; başlangıçta hepsi yüksüzdür (iletkenler yalıtkan saplarla tutuluyor). Buna göre,",
        "In a workshop, the charging of materials is studied in order to design dust-repellent surfaces. The materials are listed in the table in their order in the triboelectric series, from the (+) end to the (−) end; all are uncharged at first (conductors are held by insulating handles). Accordingly,",
        "In einer Werkstatt wird die Aufladung von Materialien untersucht, um staubabweisende Oberflächen zu entwerfen. Die Materialien sind in der Tabelle nach ihrer Stellung in der triboelektrischen Reihe vom (+)-Ende zum (−)-Ende geordnet; alle sind anfangs ungeladen (Leiter werden an isolierenden Griffen gehalten). Demnach:") },
    { mat: { tr: ["insan saçı", "naylon forma", "yün", "pamuklu havlu", "kauçuk top", "teflon"], en: ["human hair", "nylon (shirt)", "wool", "cotton (towel)", "rubber (ball)", "Teflon"], de: ["Menschenhaar", "Nylon (Trikot)", "Wolle", "Baumwolle (Handtuch)", "Gummi (Ball)", "Teflon"] },
      intro: T("Bir spor salonunda kuru günlerde oluşan küçük elektrik çarpmalarını araştıran öğrenciler, salondaki maddeleri sürtünmeyle elektriklenme dizisindeki sıralarına göre (+) uçtan (−) uca doğru tabloya yazıyor; maddeler başlangıçta yüksüzdür. Buna göre,",
        "Students investigating the small shocks that occur in a sports hall on dry days list the materials in the hall in their order in the triboelectric series, from the (+) end to the (−) end; all are uncharged at first. Accordingly,",
        "Schüler, die kleine elektrische Schläge an trockenen Tagen in einer Sporthalle untersuchen, ordnen die Stoffe der Halle in der Tabelle nach ihrer Stellung in der triboelektrischen Reihe vom (+)-Ende zum (−)-Ende; alle sind anfangs ungeladen. Demnach:") },
  ];
  QB.add({
    id: "fiz10-elektrostatik-surtunme-dizisi-yargi", subject: "fizik", topic: "elektrostatik", grade: 10, level: 2,
    ...TR(TP[0]),
    // Kurgular: laboratuvar, tekstil broşürü, balon partisi, toz tutmayan yüzey atölyesi, spor salonu (her biri kendi madde dizisiyle)
    scenarios: TP.map((P, i) => (i === 0 ? {} : TR(P))),
  });

  // ---------- 2) Yazılı: sürtünmede aktarılan elektron sayısı ----------
  // Cismin yükü q = k · 0,16 nC (k tam sayı); e = 1,6·10⁻¹⁹ C → n = q / e = k · 10⁹ elektron. Öteki cismin yükü −q.
  // sg = +1: cisim elektron kaybetti (pozitif), −1: kazandı (negatif). Kütle: elektron kazanan cismin kütlesi artar.
  const ET = [
    T(" Ölçülen yük {q:2} nC'dir. Elektronun yükünün büyüklüğü e = 1,6·10<sup>−19</sup> C, kütlesi 9,1·10<sup>−31</sup> kilogramdır; 1 nC = 10<sup>−9</sup> C'dir. Sürtünmeden önce iki cisim de yüksüzdür ve yük yalnız bu iki cisim arasında aktarılmıştır. Buna göre aşağıdaki soruları cevaplayınız.",
      " The measured charge is {q:2} nC. The elementary charge is e = 1.6·10<sup>−19</sup> C and the electron mass is 9.1·10<sup>−31</sup> kilograms; 1 nC = 10<sup>−9</sup> C. Before rubbing both bodies are uncharged, and charge has moved only between these two bodies. Answer the following questions.",
      " Die gemessene Ladung beträgt {q:2} nC. Elementarladung e = 1,6·10<sup>−19</sup> C, Elektronenmasse 9,1·10<sup>−31</sup> Kilogramm; 1 nC = 10<sup>−9</sup> C. Vor dem Reiben sind beide Körper ungeladen, und Ladung wurde nur zwischen diesen beiden Körpern übertragen. Beantworte die folgenden Fragen."),
    T(" Elektrometre {q:2} nC gösteriyor. Alınacak değerler: e = 1,6·10<sup>−19</sup> C ve elektron kütlesi 9,1·10<sup>−31</sup> kilogram (1 nC = 10<sup>−9</sup> C). Cisimler sürtünmeden önce nötrdü; elektronlar başka bir yere gitmeden yalnız bu ikili arasında el değiştirdi. Aşağıdakileri bulunuz.",
      " The electrometer reads {q:2} nC. Use e = 1.6·10<sup>−19</sup> C and an electron mass of 9.1·10<sup>−31</sup> kilograms (1 nC = 10<sup>−9</sup> C). The bodies were neutral before rubbing; electrons passed only between this pair and went nowhere else. Find the following.",
      " Das Elektrometer zeigt {q:2} nC. Zu verwenden: e = 1,6·10<sup>−19</sup> C und Elektronenmasse 9,1·10<sup>−31</sup> Kilogramm (1 nC = 10<sup>−9</sup> C). Die Körper waren vor dem Reiben neutral; Elektronen wechselten nur zwischen diesem Paar und gingen sonst nirgendwohin. Bestimme Folgendes."),
    T(" Okunan yük değeri {q:2} nC'dir (1 nC = 10<sup>−9</sup> C). Sürtünmeden önce iki cisim yüksüz kabul edilir ve elektron alışverişi yalnızca ikisi arasında gerçekleşir. Temel yük e = 1,6·10<sup>−19</sup> C, elektronun kütlesi 9,1·10<sup>−31</sup> kilogramdır. Soruları buna göre yanıtlayınız.",
      " The charge read is {q:2} nC (1 nC = 10<sup>−9</sup> C). Both bodies are taken as uncharged before rubbing and electrons are exchanged only between the two. The elementary charge is e = 1.6·10<sup>−19</sup> C and the electron mass 9.1·10<sup>−31</sup> kilograms. Answer the questions accordingly.",
      " Der abgelesene Wert ist {q:2} nC (1 nC = 10<sup>−9</sup> C). Beide Körper gelten vor dem Reiben als ungeladen, Elektronen werden nur zwischen beiden ausgetauscht. Elementarladung e = 1,6·10<sup>−19</sup> C, Elektronenmasse 9,1·10<sup>−31</sup> Kilogramm. Beantworte die Fragen entsprechend."),
    T(" Yük ölçümü {q:2} nC vermiştir. Kullanılacak sabitler: e = 1,6·10<sup>−19</sup> C, m<sub>e</sub> = 9,1·10<sup>−31</sup> kilogram; 1 nC = 10<sup>−9</sup> C. İşlem başlamadan iki cismin de toplam yükü sıfırdı ve dışarıyla yük alışverişi olmadı. Buna göre aşağıdaki sorulara cevap veriniz.",
      " The charge measurement gave {q:2} nC. Constants to use: e = 1.6·10<sup>−19</sup> C, m<sub>e</sub> = 9.1·10<sup>−31</sup> kilograms; 1 nC = 10<sup>−9</sup> C. Before the process both bodies had zero total charge and no charge was exchanged with the surroundings. Answer the questions below.",
      " Die Ladungsmessung ergab {q:2} nC. Konstanten: e = 1,6·10<sup>−19</sup> C, m<sub>e</sub> = 9,1·10<sup>−31</sup> Kilogramm; 1 nC = 10<sup>−9</sup> C. Vor dem Vorgang hatten beide Körper die Gesamtladung null, und mit der Umgebung wurde keine Ladung ausgetauscht. Beantworte die folgenden Fragen."),
    T(" Cihazın gösterdiği yük {q:2} nC'dir; 1 nC = 10<sup>−9</sup> C. Başlangıçta iki cisim de elektriksel olarak nötrdü, sürtünmede yük dışarıya sızmadı. e = 1,6·10<sup>−19</sup> C ve elektron kütlesi 9,1·10<sup>−31</sup> kilogram alınız. Sorulanları hesaplayıp açıklayınız.",
      " The device shows a charge of {q:2} nC; 1 nC = 10<sup>−9</sup> C. Both bodies were electrically neutral at the start and no charge leaked out during rubbing. Take e = 1.6·10<sup>−19</sup> C and an electron mass of 9.1·10<sup>−31</sup> kilograms. Calculate and explain what is asked.",
      " Das Gerät zeigt eine Ladung von {q:2} nC; 1 nC = 10<sup>−9</sup> C. Beide Körper waren anfangs elektrisch neutral, beim Reiben ging keine Ladung nach außen verloren. Nimm e = 1,6·10<sup>−19</sup> C und eine Elektronenmasse von 9,1·10<sup>−31</sup> Kilogramm. Berechne und erkläre das Gefragte."),
  ];
  const EL = (tr, en, de, sg, i = 0) => ({ vars: { k: { min: 5, max: 40 }, sg, q: "sg * k * 0.16", qo: "-q" }, text: T(tr + ET[i].tr, en + ET[i].en, de + ET[i].de) });
  const OBJ = { tr: ["balonun", "cam çubuğun", "tarağın", "yün bezin", "pleksiglas levhanın"], en: ["the balloon", "the glass rod", "the comb", "the wool cloth", "the acrylic sheet"], de: ["des Ballons", "des Glasstabs", "des Kamms", "des Wolltuchs", "der Acrylglasplatte"] };
  const OTH = { tr: ["kazağın", "ipek kumaşın", "saçın", "PVC borunun", "yün bezin"], en: ["the jumper", "the silk cloth", "the hair", "the PVC pipe", "the wool cloth"], de: ["des Pullovers", "des Seidentuchs", "der Haare", "des PVC-Rohrs", "des Wolltuchs"] };
  const ob = (l) => `{if:kurgu == 1|${OBJ[l][0]}|{if:kurgu == 2|${OBJ[l][1]}|{if:kurgu == 3|${OBJ[l][2]}|{if:kurgu == 4|${OBJ[l][3]}|${OBJ[l][4]}}}}}`;
  const ot = (l) => `{if:kurgu == 1|${OTH[l][0]}|{if:kurgu == 2|${OTH[l][1]}|{if:kurgu == 3|${OTH[l][2]}|{if:kurgu == 4|${OTH[l][3]}|${OTH[l][4]}}}}}`;
  QB.add({
    id: "yazili-elektrostatik-surtunme-elektron-sayisi", subject: "fizik", topic: "elektrostatik", grade: 10, level: 2,
    ...EL("Kuru bir günde bir çocuk, lastik bir balonu yün kazağına sürtüyor ve balonun yükünü bir elektrometreyle ölçüyor.",
      "On a dry day a child rubs a rubber balloon on a wool jumper and measures the balloon's charge with an electrometer.",
      "An einem trockenen Tag reibt ein Kind einen Gummiballon an einem Wollpullover und misst die Ladung des Ballons mit einem Elektrometer.", -1),
    parts: [
      { kind: "number", points: 2, unit: { tr: "milyar", en: "billion", de: "Milliarden" }, answer: "k", decimals: 0,
        text: T(`Sürtünme sırasında kaç milyar (10<sup>9</sup>) elektron aktarılmıştır?`, `How many billion (10<sup>9</sup>) electrons were transferred during rubbing?`, `Wie viele Milliarden (10<sup>9</sup>) Elektronen wurden beim Reiben übertragen?`),
        solution: T("n = |q| / e = {=k*0.16:2}·10<sup>−9</sup> / 1,6·10<sup>−19</sup> = {k}·10<sup>9</sup> elektron, yani {k} milyar.", "n = |q| / e = {=k*0.16:2}·10<sup>−9</sup> / 1.6·10<sup>−19</sup> = {k}·10<sup>9</sup> electrons, i.e. {k} billion.", "n = |q| / e = {=k*0.16:2}·10<sup>−9</sup> / 1,6·10<sup>−19</sup> = {k}·10<sup>9</sup> Elektronen, also {k} Milliarden.") },
      { kind: "number", points: 2, unit: "nC", answer: "qo", decimals: 2,
        text: T(`Sürtünmeden sonra ${ot("tr")} yükü kaç nanocoulombdur (işaretiyle)?`, `What is the charge of ${ot("en")} after rubbing, in nanocoulombs (with sign)?`, `Wie groß ist die Ladung ${ot("de")} nach dem Reiben in Nanocoulomb (mit Vorzeichen)?`),
        solution: T("Yük korunur: toplam yük başta 0'dı, sonra da 0 olmalıdır. Öteki cismin yükü −({q:2}) = {qo:2} nC.", "Charge is conserved: the total was 0 before and must be 0 after. The other body's charge is −({q:2}) = {qo:2} nC.", "Ladungserhaltung: Die Gesamtladung war 0 und bleibt 0. Der andere Körper trägt −({q:2}) = {qo:2} nC.") },
      { kind: "select", points: 1,
        text: T(`Sürtünme sonunda ${ob("tr")} kütlesi nasıl değişmiştir?`, `How has the mass of ${ob("en")} changed after rubbing?`, `Wie hat sich die Masse ${ob("de")} durch das Reiben verändert?`),
        options: [T("Çok az artmıştır", "It has increased very slightly", "Sie hat sehr wenig zugenommen"), T("Çok az azalmıştır", "It has decreased very slightly", "Sie hat sehr wenig abgenommen"), T("Hiç değişmemiştir", "It has not changed at all", "Sie hat sich überhaupt nicht verändert")],
        answer: "if(sg < 0, 1, 2)",
        solution: T("Cisim {if:sg < 0|negatif yüklendiğine göre elektron kazanmıştır; kütlesi n·m<sub>e</sub> ≈ {=k*0.91:2}·10<sup>−21</sup> kilogram kadar artar|pozitif yüklendiğine göre elektron kaybetmiştir; kütlesi n·m<sub>e</sub> ≈ {=k*0.91:2}·10<sup>−21</sup> kilogram kadar azalır} (terazide ölçülemeyecek kadar küçük, ama sıfır değil).",
          "The body is {if:sg < 0|negative, so it gained electrons; its mass increases by n·m<sub>e</sub> ≈ {=k*0.91:2}·10<sup>−21</sup> kilograms|positive, so it lost electrons; its mass decreases by n·m<sub>e</sub> ≈ {=k*0.91:2}·10<sup>−21</sup> kilograms} (far too small to weigh, but not zero).",
          "Der Körper ist {if:sg < 0|negativ, hat also Elektronen aufgenommen; seine Masse nimmt um n·m<sub>e</sub> ≈ {=k*0.91:2}·10<sup>−21</sup> Kilogramm zu|positiv, hat also Elektronen abgegeben; seine Masse nimmt um n·m<sub>e</sub> ≈ {=k*0.91:2}·10<sup>−21</sup> Kilogramm ab} (viel zu klein zum Wiegen, aber nicht null).") },
      { kind: "text", points: 3,
        text: T(`Yüklü cisim, yüksüz küçük kâğıt parçalarına yaklaştırıldığında onları çekiyor. Yüksüz bir cismin neden çekildiğini açıklayınız.`,
          `When the charged body is brought near small uncharged pieces of paper, it attracts them. Explain why an uncharged body is attracted.`,
          `Nähert man den geladenen Körper kleinen ungeladenen Papierschnipseln, zieht er sie an. Erkläre, warum ein ungeladener Körper angezogen wird.`),
        model: T("Yüklü cisim, kâğıttaki atom ve moleküllerin yüklerini etkiyle kaydırır (kutuplanma): kâğıdın cisme yakın yüzünde zıt işaretli, uzak yüzünde aynı işaretli yük birikir. Kâğıdın toplam yükü yine sıfırdır. Elektriksel kuvvet uzaklık arttıkça azaldığı için yakındaki zıt yükler arasındaki çekme, uzaktaki aynı yükler arasındaki itmeden büyüktür; net kuvvet çekmedir.",
          "The charged body shifts the charges in the atoms and molecules of the paper by induction (polarisation): opposite charge gathers on the side of the paper near the body and like charge on the far side. The paper's total charge is still zero. Because the electric force decreases with distance, the attraction between the nearby opposite charges is larger than the repulsion between the distant like charges, so the net force is attractive.",
          "Der geladene Körper verschiebt durch Influenz die Ladungen in den Atomen und Molekülen des Papiers (Polarisation): Auf der ihm zugewandten Seite sammelt sich entgegengesetzte, auf der abgewandten Seite gleichnamige Ladung. Die Gesamtladung des Papiers bleibt null. Da die elektrische Kraft mit dem Abstand abnimmt, ist die Anziehung der nahen ungleichnamigen Ladungen größer als die Abstoßung der fernen gleichnamigen; die Gesamtkraft ist anziehend."),
        rubric: [
          { points: 1, text: T("Etkiyle kutuplanmayı (yüklerin yer değiştirmesini) açıklar.", "Explains polarisation by induction (charges shifting).", "Erklärt die Polarisation durch Influenz (Ladungsverschiebung).") },
          { points: 1, text: T("Yakın yüzde zıt, uzak yüzde aynı işaretli yük oluştuğunu ve toplam yükün sıfır kaldığını belirtir.", "States that opposite charge is on the near side, like charge on the far side, and the total stays zero.", "Nennt: nahe Seite ungleichnamig, ferne Seite gleichnamig, Gesamtladung bleibt null.") },
          { points: 1, text: T("Kuvvetin uzaklıkla azaldığını, bu yüzden çekmenin baskın olduğunu söyler.", "Says the force decreases with distance, so attraction wins.", "Sagt, dass die Kraft mit dem Abstand abnimmt und daher die Anziehung überwiegt.") },
        ] },
    ],
    // Kurgular: balon–kazak (−), cam çubuk–ipek (+), tarak–saç (−), PVC boru–yün bez (yün +), pleksiglas–yün (−)
    scenarios: [
      {},
      EL("Laboratuvarda bir öğrenci cam çubuğu ipek kumaşa sürtüyor ve çubuğun yükünü bir elektrometreyle ölçüyor.",
        "In the lab a student rubs a glass rod with a silk cloth and measures the rod's charge with an electrometer.",
        "Im Labor reibt ein Schüler einen Glasstab mit einem Seidentuch und misst die Ladung des Stabs mit einem Elektrometer.", 1, 1),
      EL("Kuru ve temiz saçlarını plastik bir tarakla tarayan bir öğrenci, tarağın yükünü okuldaki elektrometreyle ölçüyor.",
        "A student combs her dry, clean hair with a plastic comb and measures the comb's charge with the school electrometer.",
        "Eine Schülerin kämmt ihr trockenes, sauberes Haar mit einem Kunststoffkamm und misst die Ladung des Kamms mit dem Elektrometer der Schule.", -1, 2),
      EL("Bir tesisatçı, PVC bir boruyu yün bir bezle silerken bezin elektriklendiğini fark ediyor; bezin yükü bir elektrometreyle ölçülüyor.",
        "A plumber notices that a wool cloth becomes charged while wiping a PVC pipe; the cloth's charge is measured with an electrometer.",
        "Ein Installateur bemerkt, dass sich ein Wolltuch beim Abwischen eines PVC-Rohrs auflädt; die Ladung des Tuchs wird mit einem Elektrometer gemessen.", 1, 3),
      EL("Bir vitrin camı yerine kullanılan pleksiglas (akrilik) levha yün bir bezle parlatılıyor; levhanın yükü bir elektrometreyle ölçülüyor.",
        "An acrylic (Plexiglas) sheet used as a shop-window pane is polished with a wool cloth; the sheet's charge is measured with an electrometer.",
        "Eine als Schaufensterscheibe verwendete Acrylglasplatte wird mit einem Wolltuch poliert; die Ladung der Platte wird mit einem Elektrometer gemessen.", -1, 4),
    ],
  });

  // ---------- 3) Alan çizgileri şeklinden yük yorumu (FİZ.11.2.2) ----------
  // qK, qL ∈ {±1, ±2, ±3} birim, |qK| ≠ |qL|. Şekilde çizgi sayısı |q| ile orantılı (6 çizgi / birim); çizgiler alan izlenerek çizilir.
  const AC = (tr, en, de) => ({ text: T(
    tr + " Şekilde K ve L noktasal yüklerinin oluşturduğu elektrik alan çizgileri gösterilmiştir; bir yükten çıkan ya da ona giren çizgi sayısı yükün büyüklüğüyle orantılıdır. Buna göre,",
    en + " The figure shows the electric field lines of point charges K and L; the number of lines leaving or entering a charge is proportional to the size of the charge. Accordingly,",
    de + " Die Abbildung zeigt die elektrischen Feldlinien der Punktladungen K und L; die Zahl der Feldlinien, die von einer Ladung ausgehen oder in sie münden, ist proportional zum Betrag der Ladung. Demnach:") });
  QB.add({
    id: "fiz10-elektrostatik-alan-cizgisi-yargi", subject: "fizik", topic: "elektrostatik", grade: 10, level: 2,
    outcome: "FİZ.11.2.2", beceri: ["FBAB10"],
    vars: { qK: { values: [-3, -2, -1, 1, 2, 3] }, qL: { values: [-3, -2, -1, 1, 2, 3] }, n1: [0, 1], b2: [0, 1], t3: [1, 2], i3: [0, 1] },
    where: ["abs(qK) != abs(qL)"],
    statements: [
      { text: T("K {if:n1 == 1|pozitif|negatif} yüklüdür.", "K is {if:n1 == 1|positively|negatively} charged.", "K ist {if:n1 == 1|positiv|negativ} geladen."), truth: "(qK > 0) == (n1 == 1)" },
      { text: T("K'nin yükünün büyüklüğü L'ninkinden {if:b2 == 1|büyüktür|küçüktür}.", "The magnitude of K's charge is {if:b2 == 1|greater|smaller} than that of L.", "Der Betrag der Ladung von K ist {if:b2 == 1|größer|kleiner} als der von L."), truth: "(abs(qK) > abs(qL)) == (b2 == 1)" },
      { text: T("{if:t3 == 1|K ve L birbirini {if:i3 == 1|iter|çeker}.|L {if:i3 == 1|pozitif|negatif} yüklüdür.}", "{if:t3 == 1|K and L {if:i3 == 1|repel|attract} each other.|L is {if:i3 == 1|positively|negatively} charged.}", "{if:t3 == 1|K und L {if:i3 == 1|stoßen sich ab|ziehen sich an}.|L ist {if:i3 == 1|positiv|negativ} geladen.}"),
        truth: "if(t3 == 1, (qK * qL > 0) == (i3 == 1), (qL > 0) == (i3 == 1))" },
    ],
    ...AC("Bir fizik simülasyonunda ekranda iki noktasal yük (K ve L) ve çevrelerindeki alan çizgileri görüntüleniyor.",
      "A physics simulation shows two point charges (K and L) and the field lines around them on the screen.",
      "Eine Physiksimulation zeigt auf dem Bildschirm zwei Punktladungen (K und L) und die Feldlinien um sie herum."),
    // Kurgular: simülasyon, yağ içinde irmik taneleri, Van de Graaff kubbeleri, fırtına bulutu modeli, toz zerreleri modeli
    scenarios: [
      {},
      AC("Yağ dolu sığ bir kaba irmik taneleri serpiliyor ve yağa daldırılan iki küçük elektrot (K ve L) yükleniyor; taneler alan çizgileri boyunca diziliyor. Tanelerin oluşturduğu desen şekildeki gibi çizilmiştir.",
        "Semolina grains are sprinkled into a shallow dish of oil and two small electrodes (K and L) dipped into the oil are charged; the grains line up along the field lines. The pattern they form is drawn in the figure.",
        "In eine flache Schale mit Öl wird Grieß gestreut, und zwei kleine, ins Öl getauchte Elektroden (K und L) werden geladen; die Körner richten sich entlang der Feldlinien aus. Das entstandene Muster ist abgebildet."),
      AC("Bir bilim merkezinde iki küçük Van de Graaff kubbesi (K ve L) yükleniyor; kubbeler uzaktan noktasal yük gibi davranıyor. Görevli, kubbeler arasındaki alanı tahtaya şekildeki gibi çiziyor.",
        "At a science centre two small Van de Graaff domes (K and L) are charged; from afar the domes behave like point charges. The guide draws the field between them on the board as shown.",
        "In einem Wissenschaftszentrum werden zwei kleine Van-de-Graaff-Kuppeln (K und L) geladen; aus der Ferne verhalten sie sich wie Punktladungen. Die Betreuerin zeichnet das Feld zwischen ihnen wie abgebildet an die Tafel."),
      AC("Bir meteoroloji dersinde bir fırtına bulutunun iki yüklü bölgesi, K ve L noktasal yükleriyle modelleniyor ve aralarındaki alan şekildeki gibi çiziliyor.",
        "In a meteorology lesson, two charged regions of a thundercloud are modelled as point charges K and L, and the field between them is drawn as shown.",
        "Im Meteorologieunterricht werden zwei geladene Bereiche einer Gewitterwolke als Punktladungen K und L modelliert und das Feld dazwischen wie abgebildet gezeichnet."),
      AC("Bir elektrostatik boya atölyesinde havada asılı iki yüklü boya damlacığı (K ve L) noktasal yük olarak modelleniyor; aralarındaki alan şekildeki gibi çizilmiştir.",
        "In an electrostatic paint shop, two charged paint droplets (K and L) floating in the air are modelled as point charges; the field between them is drawn as shown.",
        "In einer elektrostatischen Lackiererei werden zwei geladene, schwebende Farbtröpfchen (K und L) als Punktladungen modelliert; das Feld zwischen ihnen ist abgebildet."),
    ],
    figure: (v, f) => {
      const W = 320, H = 200, s = f.svg(320, 216);
      const C = [{ x: 112, y: 100, q: v.qK, L: "K" }, { x: 208, y: 100, q: v.qL, L: "L" }];
      const E = (x, y) => { let ex = 0, ey = 0; for (const c of C) { const dx = x - c.x, dy = y - c.y, r3 = Math.pow(dx * dx + dy * dy, 1.5); ex += (c.q * dx) / r3; ey += (c.q * dy) / r3; } return [ex, ey]; };
      C.forEach((c, i) => {
        const n = 6 * Math.abs(c.q), sg = Math.sign(c.q), other = C[1 - i];
        for (let k = 0; k < n; k++) {
          const th = (2 * Math.PI * (k + 0.5)) / n;
          let x = c.x + 12 * Math.cos(th), y = c.y + 12 * Math.sin(th);
          const pts = [[x, y]];
          let hit = false;
          for (let st = 0; st < 700; st++) {
            const [ex, ey] = E(x, y), m = Math.hypot(ex, ey);
            if (!(m > 0)) break;
            x += (sg * 2.5 * ex) / m; y += (sg * 2.5 * ey) / m;
            if (x < 4 || x > W - 4 || y < 4 || y > H - 4) break;
            if (Math.hypot(x - other.x, y - other.y) < 12) { hit = true; break; }
            pts.push([x, y]);
          }
          if (hit && i === 1 && Math.sign(other.q) !== sg) continue; // zıt yükler arası çizgi K'den zaten çizildi
          if (pts.length < 3) continue;
          s.add(f.polyline(pts, "thin"));
          const mi = Math.min(pts.length - 2, 14 + (k % 3) * 4), [ax, ay] = pts[mi], [bx, by] = pts[mi + 1];
          const dirx = sg * (bx - ax), diry = sg * (by - ay), dm = Math.hypot(dirx, diry) || 1;
          s.add(f.arrow(ax - (3 * dirx) / dm, ay - (3 * diry) / dm, ax + (4 * dirx) / dm, ay + (4 * diry) / dm, "ln", 6));
        }
      });
      for (const c of C) s.add(f.circle(c.x, c.y, 11), f.text(c.x, c.y, c.L, { cls: "b" }));
      s.add(f.text(160, 211, f.t([{ tr: "Simülasyon", en: "Simulation", de: "Simulation" }, { tr: "Yağda irmik taneleri", en: "Semolina in oil", de: "Grieß in Öl" }, { tr: "Van de Graaff kubbeleri", en: "Van de Graaff domes", de: "Van-de-Graaff-Kugeln" }, { tr: "Fırtına bulutu modeli", en: "Storm-cloud model", de: "Gewitterwolken-Modell" }, { tr: "Boya damlacıkları", en: "Paint droplets", de: "Lacktröpfchen" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "yazili-elektrostatik-surtunme-elektron-sayisi": {
      tr: ["Sürtünmede yük yaratılmaz, elektron aktarılır: bir cismin kazandığı elektron sayısı ötekinin kaybettiğine eşittir.", "n = |q| / e ile elektron sayısı, yükün korunumuyla öteki cismin yükü bulunur.", "Elektron kazanan cismin kütlesi n·m<sub>e</sub> kadar artar, kaybedeninki azalır."],
      en: ["Rubbing does not create charge; electrons are transferred: the number gained by one body equals the number lost by the other.", "Use n = |q| / e for the number of electrons and charge conservation for the other body's charge.", "The body that gains electrons gets heavier by n·m<sub>e</sub>; the one that loses them gets lighter."],
      de: ["Beim Reiben entsteht keine Ladung, es werden Elektronen übertragen: Was ein Körper aufnimmt, gibt der andere ab.", "Mit n = |q| / e die Elektronenzahl, mit der Ladungserhaltung die Ladung des anderen Körpers bestimmen.", "Der Körper, der Elektronen aufnimmt, wird um n·m<sub>e</sub> schwerer, der andere leichter."],
    },
    "fiz10-elektrostatik-alan-cizgisi-yargi": {
      tr: ["Alan çizgileri pozitif yükten çıkar, negatif yüke girer; bir yükteki çizgi sayısı yükün büyüklüğüyle orantılıdır. Çizgiler iki yük arasında birbirine bağlanıyorsa yükler zıt işaretlidir (çekerler); birbirinden uzaklaşıyorsa aynı işaretlidir (iterler).",
        "Şekilde K'de {=6*abs(qK)} çizgi {if:qK > 0|çıkıyor: K pozitif|giriyor: K negatif}; L'de {=6*abs(qL)} çizgi {if:qL > 0|çıkıyor: L pozitif|giriyor: L negatif}. |q<sub>K</sub>| {if:abs(qK) > abs(qL)|>|<} |q<sub>L</sub>|.",
        "I {if:(qK > 0) == (n1 == 1)|doğru|yanlış}, II {if:(abs(qK) > abs(qL)) == (b2 == 1)|doğru|yanlış}, III {if:t3 == 1|{if:(qK * qL > 0) == (i3 == 1)|doğru|yanlış}|{if:(qL > 0) == (i3 == 1)|doğru|yanlış}}."],
      en: ["Field lines leave positive charges and enter negative ones; the number of lines at a charge is proportional to its size. Lines joining the two charges mean unlike charges (attraction); lines bending away from each other mean like charges (repulsion).",
        "In the figure {=6*abs(qK)} lines {if:qK > 0|leave K: K is positive|enter K: K is negative}; {=6*abs(qL)} lines {if:qL > 0|leave L: L is positive|enter L: L is negative}. |q<sub>K</sub>| {if:abs(qK) > abs(qL)|>|<} |q<sub>L</sub>|.",
        "I {if:(qK > 0) == (n1 == 1)|true|false}, II {if:(abs(qK) > abs(qL)) == (b2 == 1)|true|false}, III {if:t3 == 1|{if:(qK * qL > 0) == (i3 == 1)|true|false}|{if:(qL > 0) == (i3 == 1)|true|false}}."],
      de: ["Feldlinien beginnen bei positiven und enden bei negativen Ladungen; ihre Zahl ist proportional zum Ladungsbetrag. Verbinden die Linien beide Ladungen, sind sie ungleichnamig (Anziehung); weichen sie einander aus, sind sie gleichnamig (Abstoßung).",
        "In der Abbildung {if:qK > 0|gehen von K {=6*abs(qK)} Linien aus: K positiv|münden in K {=6*abs(qK)} Linien: K negativ}; {if:qL > 0|von L gehen {=6*abs(qL)} Linien aus: L positiv|in L münden {=6*abs(qL)} Linien: L negativ}. |q<sub>K</sub>| {if:abs(qK) > abs(qL)|>|<} |q<sub>L</sub>|.",
        "I {if:(qK > 0) == (n1 == 1)|richtig|falsch}, II {if:(abs(qK) > abs(qL)) == (b2 == 1)|richtig|falsch}, III {if:t3 == 1|{if:(qK * qL > 0) == (i3 == 1)|richtig|falsch}|{if:(qL > 0) == (i3 == 1)|richtig|falsch}}."],
    },
  });
})();
