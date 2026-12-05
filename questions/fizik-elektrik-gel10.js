// FİZİK · Elektrik, 10. sınıf 3. tur — Maarif 2026 (FİZ.10.3.1 analoji, FİZ.10.3.3 Ohm, FİZ.10.3.5 üreteç bağlama):
//   1) seri/paralel pil ve paralel lambalı üç devrede pil ömrü sıralaması (tablolu, order),
//   2) elektrik devresi benzetmeleri: su devresi, telesiyej, kalorifer, bilye rayı, dolaşım sistemi (statements),
//   3) ısıtıcı telinde ölçer okumaları: direnç, akım, güç ve değişim yorumu (tablolu, yazılı).
// Her kalıp 5 kurguludur. Tüm sorular, metinler ve tablolar bu proje için özgün olarak yazılmıştır
// (MEB/ÖSYM/yayınevi sorularından alınmamıştır). Adım adım çözümler dosyanın sonundadır;
// tools/dogruluk.js bağımsız olarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "elektrik", grade: 10, ...t });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // Eşleştirme yargıları (kurgu başına kendi öğe havuzu): e_j öğe, C_j doğru kategori, c_j gösterilen kategori.
  // Yanlışta gösterilen kategori, öğe için elle seçilmiş açıkça yanlış iki kategoriden biridir (W).
  const eslesme = (P, CAT, stmt, word) => {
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
    const R = ["I", "II", "III"];
    const line = (l, j) => `${R[j - 1]}. ${sel("e" + j, P.items[l])} → ${sel("C" + j, CAT[l])}. ${word[l][0]} {if:c${j} == C${j}|${word[l][1]}|${word[l][2]}}.`;
    return {
      vars, where: ["e1 != e2", "e1 != e3", "e2 != e3"], statements: [st(1), st(2), st(3)], text: P.intro,
      steps: { tr: [P.first.tr, ...[1, 2, 3].map((j) => line("tr", j))], en: [P.first.en, ...[1, 2, 3].map((j) => line("en", j))], de: [P.first.de, ...[1, 2, 3].map((j) => line("de", j))] },
    };
  };
  const WORD = { tr: ["Yargı", "doğru", "yanlış"], en: ["Statement", "true", "false"], de: ["Aussage", "richtig", "falsch"] };

  // ---------- 1) Pil ömrü sıralaması (FİZ.10.3.5) ----------
  // Özdeş ideal piller (yük kapasitesi Q, gerilim ε) ve özdeş lambalar (R). Devrede p paralel kol, her kolda s seri pil, l paralel lamba.
  // Ana akım I = l·s·ε / R; her kol I/p verir → ömür t = Q·p·R / (l·s·ε) ∝ p / (s·l).
  // Yanılgılar: "çok pil = uzun ömür" (s·p), lambaları yok saymak (p/s).
  const dev = (X) => ({ [`s${X}`]: { min: 1, max: 3 }, [`p${X}`]: { min: 1, max: 3 }, [`l${X}`]: { min: 1, max: 3 },
    [`t${X}`]: `p${X} / (s${X} * l${X})`, [`n${X}`]: `s${X} * p${X}`, [`g${X}`]: `p${X} / s${X}` });
  const PQ = { tr: "Pillerin tükenmesine kadar geçen süreler t<sub>K</sub>, t<sub>L</sub> ve t<sub>M</sub> arasındaki ilişki nedir? (Piller ideal ve özdeş, lambalar özdeştir; lambaların direnci değişmez.)",
    en: "How are the times t<sub>K</sub>, t<sub>L</sub> and t<sub>M</sub> until the cells run out related? (The cells are ideal and identical, the lamps are identical; the lamp resistance does not change.)",
    de: "Wie verhalten sich die Zeiten t<sub>K</sub>, t<sub>L</sub> und t<sub>M</sub>, bis die Batterien leer sind? (Die Zellen sind ideal und gleich, die Lampen gleich; ihr Widerstand ändert sich nicht.)" };
  const pq = (tr, en, de) => ({ text: T(tr + " " + PQ.tr, en + " " + PQ.en, de + " " + PQ.de) });
  add({
    id: "fiz10-elektrik-pil-omru-uc-devre-siralama", level: 2,
    outcome: "FİZ.10.3.5", beceri: ["FBAB8"],
    vars: { ...dev("K"), ...dev("L"), ...dev("M") },
    where: ["abs(tK - tL) > 0.01", "abs(tL - tM) > 0.01", "abs(tK - tM) > 0.01",
      "(nK - nL) * (tK - tL) < 0 or (nL - nM) * (tL - tM) < 0 or (nK - nM) * (tK - tM) < 0",
      "lK + lL + lM > 3"],
    items: { K: "tK", L: "tL", M: "tM" },
    lures: [{ K: "nK", L: "nL", M: "nM" }, { K: "gK", L: "gL", M: "gM" }],
    symbol: "t",
    ...pq("Fizik laboratuvarında özdeş piller ve özdeş lambalarla K, L ve M devreleri kuruluyor. Her devrede piller, her birinde aynı sayıda seri pil bulunan paralel kollar hâlinde bağlanmış; lambalar ise birbirine paralel bağlanıp pil grubuna bağlanmıştır. Tabloda her devre için bir koldaki seri pil sayısı, paralel kol sayısı ve paralel lamba sayısı verilmiştir.",
      "In the physics lab, circuits K, L and M are built with identical cells and identical lamps. In each circuit the cells form parallel branches with the same number of cells in series in each branch; the lamps are connected in parallel with each other and to the cell group. The table gives, for each circuit, the number of cells in series per branch, the number of parallel branches and the number of lamps in parallel.",
      "Im Physiklabor werden mit gleichen Zellen und gleichen Lampen die Stromkreise K, L und M aufgebaut. In jedem Kreis bilden die Zellen parallele Zweige mit gleich vielen Zellen in Reihe pro Zweig; die Lampen sind zueinander parallel an die Zellengruppe angeschlossen. Die Tabelle nennt für jeden Kreis die Zahl der Zellen in Reihe pro Zweig, die Zahl der parallelen Zweige und die Zahl der parallelen Lampen."),
    // Kurgular: laboratuvar, kamp fenerleri, okul tiyatrosu dekoru, bahçe aydınlatması, acil durum lambası yarışması
    scenarios: [
      {},
      pq("Bir kamp malzemeleri mağazası, özdeş piller ve özdeş ampullerle çalışan K, L ve M kamp fenerlerini karşılaştırıyor. Her fenerde piller, her birinde aynı sayıda seri pil bulunan paralel kollar hâlinde; ampuller ise birbirine paralel bağlıdır. Tabloda her fener için bir koldaki seri pil sayısı, paralel kol sayısı ve paralel ampul (lamba) sayısı verilmiştir.",
        "A camping shop compares lanterns K, L and M that run on identical cells and identical bulbs. In each lantern the cells form parallel branches with the same number of cells in series in each branch; the bulbs are in parallel with each other. The table gives, for each lantern, the cells in series per branch, the number of parallel branches and the number of bulbs (lamps) in parallel.",
        "Ein Campingladen vergleicht die Laternen K, L und M mit gleichen Zellen und gleichen Glühlampen. In jeder Laterne bilden die Zellen parallele Zweige mit gleich vielen Zellen in Reihe pro Zweig; die Lampen sind zueinander parallel geschaltet. Die Tabelle nennt für jede Laterne die Zellen in Reihe pro Zweig, die Zahl der parallelen Zweige und die Zahl der parallelen Lampen."),
      pq("Okul tiyatrosunun dekorunda, prize bağlanamayan üç bölüm (K, L, M) özdeş pillerle beslenen özdeş küçük lambalarla aydınlatılıyor. Her bölümde piller, her birinde aynı sayıda seri pil bulunan paralel kollar hâlinde; lambalar ise birbirine paralel bağlıdır. Bölümlerin bağlantı bilgileri tabloda verilmiştir.",
        "In the school play's scenery, three sections (K, L, M) that cannot be plugged in are lit by identical small lamps powered by identical cells. In each section the cells form parallel branches with the same number of cells in series in each branch; the lamps are in parallel with each other. The table gives the connections of each section.",
        "Im Bühnenbild des Schultheaters werden drei Bereiche (K, L, M) ohne Steckdose mit gleichen kleinen Lampen beleuchtet, die von gleichen Zellen gespeist werden. In jedem Bereich bilden die Zellen parallele Zweige mit gleich vielen Zellen in Reihe pro Zweig; die Lampen sind zueinander parallel geschaltet. Die Tabelle nennt die Schaltungen der Bereiche."),
      pq("Bir bahçenin K, L ve M köşelerine, özdeş pillerle çalışan ve özdeş lambalardan oluşan aydınlatma grupları konuyor. Her grupta piller, her birinde aynı sayıda seri pil bulunan paralel kollar hâlinde; lambalar ise birbirine paralel bağlıdır. Grupların bağlantı bilgileri tabloda verilmiştir; lambalar aynı akşam aynı anda yakılıyor.",
        "Lighting groups made of identical lamps and powered by identical cells are placed at corners K, L and M of a garden. In each group the cells form parallel branches with the same number of cells in series in each branch; the lamps are in parallel with each other. The table gives the connections; all lamps are switched on at the same time one evening.",
        "In den Ecken K, L und M eines Gartens werden Leuchtgruppen aus gleichen Lampen aufgestellt, die von gleichen Zellen gespeist werden. In jeder Gruppe bilden die Zellen parallele Zweige mit gleich vielen Zellen in Reihe pro Zweig; die Lampen sind zueinander parallel geschaltet. Die Tabelle nennt die Schaltungen; alle Lampen werden am selben Abend gleichzeitig eingeschaltet."),
      pq("Bir acil durum lambası tasarım yarışmasında üç takım, aynı özdeş pilleri ve özdeş küçük akkor lambaları kullanarak K, L ve M prototiplerini yapıyor. Her prototipte piller, her birinde aynı sayıda seri pil bulunan paralel kollar hâlinde; lambalar ise birbirine paralel bağlıdır. Prototiplerin bağlantı bilgileri tabloda verilmiştir.",
        "In an emergency-lamp design contest, three teams build prototypes K, L and M with the same identical cells and identical small filament lamps. In each prototype the cells form parallel branches with the same number of cells in series in each branch; the lamps are in parallel with each other. The table gives the connections of the prototypes.",
        "Bei einem Wettbewerb für Notleuchten bauen drei Teams mit denselben gleichen Zellen und gleichen kleinen Glühlampen die Prototypen K, L und M. In jedem Prototyp bilden die Zellen parallele Zweige mit gleich vielen Zellen in Reihe pro Zweig; die Lampen sind zueinander parallel geschaltet. Die Tabelle nennt die Schaltungen der Prototypen."),
    ],
    figure: (v, f) => {
      const s = f.svg(326, 128);
      s.add(f.table(3, 4, [50, 96, 92, 82], 26, [
        ["", f.t({ tr: "Seri pil", en: "Cells/branch", de: "Zellen/Zweig" }), f.t({ tr: "Paralel kol", en: "Branches", de: "Zweige" }), f.t({ tr: "Lamba", en: "Lamps", de: "Lampen" })],
        ...["K", "L", "M"].map((X) => [X, f.n(v["s" + X]), f.n(v["p" + X]), f.n(v["l" + X])]),
      ]));
      s.add(f.text(163, 123, f.t([{ tr: "Laboratuvar devreleri", en: "Lab circuits", de: "Laborschaltungen" }, { tr: "Kamp fenerleri", en: "Camping lanterns", de: "Campinglaternen" }, { tr: "Tiyatro dekoru", en: "Theatre set", de: "Theaterkulisse" }, { tr: "Bahçe aydınlatması", en: "Garden lighting", de: "Gartenbeleuchtung" }, { tr: "Acil durum lambası", en: "Emergency lamp", de: "Notlampe" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 2) Elektrik devresi benzetmeleri (FİZ.10.3.1) ----------
  const DCAT = {
    tr: ["üreteç (pil)", "iletken tel", "elektrik akımı", "potansiyel farkı (gerilim)", "direnç (ör. lamba)", "anahtar"],
    en: ["the cell (source)", "the connecting wire", "the electric current", "the potential difference (voltage)", "a resistor (e.g. a lamp)", "the switch"],
    de: ["die Spannungsquelle (Batterie)", "der Leitungsdraht", "die elektrische Stromstärke", "die Potenzialdifferenz (Spannung)", "ein Widerstand (z. B. eine Lampe)", "der Schalter"],
  };
  const DST = {
    tr: (a, b) => `${a}, elektrik devresindeki şu öğeye karşılık gelir: ${b}.`,
    en: (a, b) => `${a} corresponds to this part of an electric circuit: ${b}.`,
    de: (a, b) => `${a} entspricht im Stromkreis: ${b}.`,
  };
  const DFIRST = T("Benzetmede enerji veren öğe üretece, yolu oluşturan öğe tele, birim zamanda geçen miktar akıma, akışı sağlayan fark potansiyel farkına, akışı zorlaştıran öğe dirence, akışı açıp kesen öğe anahtara karşılık gelir.",
    "In the analogy, the part that supplies energy is the cell, the path is the wire, the amount passing per unit time is the current, the difference that drives the flow is the potential difference, whatever hinders the flow is a resistor, and whatever starts or stops the flow is the switch.",
    "In der Analogie entspricht der energieliefernde Teil der Spannungsquelle, der Weg dem Draht, die pro Zeit durchfließende Menge der Stromstärke, der antreibende Unterschied der Spannung, das Hemmende dem Widerstand und das Öffnende/Schließende dem Schalter.");
  const ANA = [
    { items: {
        tr: ["Suyu yükseğe basan pompa", "Suyun içinden aktığı borular", "Borunun bir kesitinden saniyede geçen su miktarı", "Pompanın girişi ile çıkışı arasındaki basınç farkı", "Suyun akışını zorlaştıran dar boru bölümü", "Su akışını açıp kapatan vana", "Akan suyun döndürdüğü su çarkı"],
        en: ["The pump that lifts the water", "The pipes the water flows through", "The amount of water passing a cross-section of the pipe per second", "The pressure difference between the pump's inlet and outlet", "The narrow section of pipe that hinders the flow", "The valve that opens and closes the flow", "The water wheel turned by the flowing water"],
        de: ["Die Pumpe, die das Wasser hochdrückt", "Die Rohre, durch die das Wasser fließt", "Die Wassermenge, die pro Sekunde durch einen Rohrquerschnitt fließt", "Der Druckunterschied zwischen Ein- und Ausgang der Pumpe", "Der enge Rohrabschnitt, der den Fluss hemmt", "Das Ventil, das den Fluss öffnet und schließt", "Das Wasserrad, das vom fließenden Wasser gedreht wird"] },
      code: [1, 2, 3, 4, 5, 6, 5], W: [[3, 5], [1, 4], [4, 6], [3, 2], [1, 6], [1, 3], [1, 4]],
      intro: T("Bir öğretmen, basit bir elektrik devresini kapalı bir su devresine benzetiyor: bir pompa suyu borular içinde dolaştırıyor; su, bir su çarkını döndürdükten sonra pompaya geri dönüyor. Buna göre,",
        "A teacher compares a simple electric circuit with a closed water circuit: a pump drives water round the pipes; after turning a water wheel the water returns to the pump. Accordingly,",
        "Eine Lehrerin vergleicht einen einfachen Stromkreis mit einem geschlossenen Wasserkreislauf: Eine Pumpe treibt Wasser durch die Rohre; nachdem es ein Wasserrad gedreht hat, kehrt es zur Pumpe zurück. Demnach:") },
    { items: {
        tr: ["Kayakçıları etekten zirveye taşıyan telesiyej", "Kayakçıların izlediği pist yolları", "Pistin bir noktasından dakikada geçen kayakçı sayısı", "Zirve ile etek arasındaki yükseklik farkı", "Kayakçıları yavaşlatan engebeli, yumuşak karlı bölüm", "Pist girişinde açılıp kapanan turnike"],
        en: ["The chairlift that carries skiers from the base to the summit", "The runs the skiers follow", "The number of skiers passing a point on the run per minute", "The height difference between the summit and the base", "The bumpy, soft-snow section that slows the skiers", "The turnstile at the start of the run that opens and closes"],
        de: ["Der Sessellift, der die Skifahrer vom Tal zum Gipfel bringt", "Die Pisten, denen die Skifahrer folgen", "Die Zahl der Skifahrer, die pro Minute an einem Punkt der Piste vorbeifahren", "Der Höhenunterschied zwischen Gipfel und Tal", "Der buckelige Tiefschneeabschnitt, der die Skifahrer bremst", "Das Drehkreuz am Pistenstart, das sich öffnet und schließt"] },
      code: [1, 2, 3, 4, 5, 6], W: [[3, 5], [1, 4], [4, 6], [3, 2], [1, 6], [1, 3]],
      intro: T("Bir kayak merkezinde kayakçılar telesiyejle zirveye çıkıyor, pistten kayarak eteğe iniyor ve yeniden telesiyeje biniyor. Bir öğrenci bu döngüyü basit bir elektrik devresine benzetiyor; kayakçılar yük taşıyıcılarına karşılık geliyor. Buna göre,",
        "At a ski resort, skiers ride the chairlift to the summit, ski down to the base and board the lift again. A student compares this cycle with a simple electric circuit, the skiers playing the part of the charge carriers. Accordingly,",
        "In einem Skigebiet fahren Skifahrer mit dem Sessellift zum Gipfel, fahren die Piste hinab und steigen wieder in den Lift. Ein Schüler vergleicht diesen Kreislauf mit einem einfachen Stromkreis; die Skifahrer entsprechen den Ladungsträgern. Demnach:") },
    { items: {
        tr: ["Sıcak suyu tesisatta dolaştıran sirkülasyon pompası", "Kazanı radyatörlere bağlayan borular", "Tesisatın bir noktasından dakikada geçen su miktarı", "Pompanın iki ucu arasındaki basınç farkı", "İnce kanalları suyun akışını zorlaştıran radyatör", "Bir odanın radyatörünü açıp kapatan vana"],
        en: ["The circulation pump that drives the hot water round the system", "The pipes connecting the boiler to the radiators", "The amount of water passing a point of the system per minute", "The pressure difference across the pump", "The radiator whose narrow channels hinder the flow", "The valve that opens and closes one room's radiator"],
        de: ["Die Umwälzpumpe, die das Heizwasser durch die Anlage treibt", "Die Rohre zwischen Kessel und Heizkörpern", "Die Wassermenge, die pro Minute an einer Stelle der Anlage vorbeifließt", "Der Druckunterschied an der Pumpe", "Der Heizkörper, dessen enge Kanäle den Fluss hemmen", "Das Ventil, das den Heizkörper eines Zimmers öffnet und schließt"] },
      code: [1, 2, 3, 4, 5, 6], W: [[3, 5], [1, 4], [4, 6], [3, 2], [1, 6], [1, 3]],
      intro: T("Bir binanın kalorifer tesisatında su kapalı bir döngüde dolaşıyor. Bir öğrenci bu tesisatı basit bir elektrik devresine benzetiyor. Buna göre,",
        "In a building's central heating system, water circulates in a closed loop. A student compares the system with a simple electric circuit. Accordingly,",
        "In der Zentralheizung eines Gebäudes zirkuliert Wasser in einem geschlossenen Kreislauf. Eine Schülerin vergleicht die Anlage mit einem einfachen Stromkreis. Demnach:") },
    { items: {
        tr: ["Bilyeleri alttan alıp en üste taşıyan vidalı asansör", "Bilyelerin üzerinde yuvarlandığı raylar", "Rayın bir noktasından saniyede geçen bilye sayısı", "Asansörün tepesi ile ray sonu arasındaki yükseklik farkı", "Bilyeleri yavaşlatan fırçalı ray bölümü", "Bilyelerin geçişini durdurup başlatan kapakçık"],
        en: ["The screw lift that takes the marbles from the bottom to the top", "The rails the marbles roll along", "The number of marbles passing a point on the rails per second", "The height difference between the top of the lift and the end of the rails", "The brush-lined section of rail that slows the marbles", "The flap that stops and starts the marbles"],
        de: ["Der Schraubenaufzug, der die Murmeln von unten nach oben bringt", "Die Schienen, auf denen die Murmeln rollen", "Die Zahl der Murmeln, die pro Sekunde an einer Stelle vorbeirollen", "Der Höhenunterschied zwischen Aufzugsspitze und Schienenende", "Der mit Bürsten ausgekleidete Abschnitt, der die Murmeln bremst", "Die Klappe, die die Murmeln anhält und freigibt"] },
      code: [1, 2, 3, 4, 5, 6], W: [[3, 5], [1, 4], [4, 6], [3, 2], [1, 6], [1, 3]],
      intro: T("Bir bilim şenliğindeki düzenekte bilyeler bir asansörle yukarı taşınıyor, eğimli raylardan yuvarlanarak aşağı iniyor ve yeniden asansöre giriyor. Düzenek, basit bir elektrik devresine benzetiliyor. Buna göre,",
        "In a science-fair contraption, marbles are lifted up by an elevator, roll down sloping rails and enter the elevator again. The contraption is compared with a simple electric circuit. Accordingly,",
        "Bei einem Aufbau auf einem Wissenschaftsfest werden Murmeln von einem Aufzug nach oben gebracht, rollen über schräge Schienen hinab und gelangen wieder in den Aufzug. Der Aufbau wird mit einem einfachen Stromkreis verglichen. Demnach:") },
    { items: {
        tr: ["Kanı damarlara pompalayan kalp", "Kanın içinden aktığı damarlar", "Bir damar kesitinden dakikada geçen kan miktarı", "Kalbin çıkışı ile girişi arasındaki kan basıncı farkı", "Kanın akışını zorlaştıran daralmış damar bölümü"],
        en: ["The heart that pumps blood into the vessels", "The vessels the blood flows through", "The amount of blood passing a cross-section of a vessel per minute", "The blood-pressure difference between the heart's outlet and inlet", "A narrowed section of a vessel that hinders the flow"],
        de: ["Das Herz, das Blut in die Gefäße pumpt", "Die Gefäße, durch die das Blut fließt", "Die Blutmenge, die pro Minute durch einen Gefäßquerschnitt fließt", "Der Blutdruckunterschied zwischen Aus- und Eingang des Herzens", "Ein verengter Gefäßabschnitt, der den Fluss hemmt"] },
      code: [1, 2, 3, 4, 5], W: [[3, 5], [1, 4], [4, 6], [3, 2], [1, 6]],
      intro: T("Bir biyoloji–fizik ortak dersinde dolaşım sistemi basit bir elektrik devresine benzetiliyor: kalp kanı damarlar boyunca dolaştırıyor ve kan yeniden kalbe dönüyor. Buna göre,",
        "In a joint biology–physics lesson, the circulatory system is compared with a simple electric circuit: the heart drives blood round the vessels and the blood returns to the heart. Accordingly,",
        "In einer gemeinsamen Biologie-Physik-Stunde wird der Blutkreislauf mit einem einfachen Stromkreis verglichen: Das Herz treibt das Blut durch die Gefäße, und es kehrt zum Herzen zurück. Demnach:") },
  ];
  const anaK = (P) => eslesme({ ...P, first: DFIRST }, DCAT, DST, WORD);
  add({
    id: "fiz10-elektrik-devre-benzetme-yargi", level: 1,
    outcome: "FİZ.10.3.1", beceri: ["KB2.16.3"],
    ...anaK(ANA[0]),
    // Kurgular: su devresi, telesiyej, kalorifer, bilye rayı, dolaşım sistemi (her biri kendi öğe havuzuyla)
    scenarios: ANA.map((P, i) => (i === 0 ? {} : anaK(P))),
  });

  // ---------- 3) Yazılı: ısıtıcı telinde ölçer okumaları (FİZ.10.3.3) ----------
  const RI = (a) => `0.5 * ${a}`;
  const OT = [
    T(" Tel, sıcaklığı değişse de direnci değişmeyecek biçimde üretilmiştir. Tel bir üretece bağlanıyor; tele seri bağlı bir ampermetre ve tel uçlarına paralel bağlı bir voltmetreyle üç ölçüm yapılıyor. Sonuçlar tabloda verilmiştir. Ölçerler idealdir. Buna göre aşağıdaki soruları cevaplayınız.",
      " The wire is made so that its resistance does not change with temperature. The wire is connected to a supply; with an ammeter in series and a voltmeter across the wire, three measurements are taken; the results are in the table. The meters are ideal. Answer the following questions.",
      " Der Draht ist so gebaut, dass sich sein Widerstand mit der Temperatur nicht ändert. Der Draht wird an eine Spannungsquelle angeschlossen; mit einem Strommesser in Reihe und einem Spannungsmesser parallel zum Draht werden drei Messungen gemacht; die Ergebnisse stehen in der Tabelle. Die Messgeräte sind ideal. Beantworte die folgenden Fragen."),
    T(" Üç farklı gerilimde yapılan ölçümler tabloya işlenmiştir; tel ısınsa bile direnci sabit kabul edilecektir. Akım, tele seri bağlı ampermetreden; gerilim, tel uçlarına bağlı voltmetreden okunmuştur. Her iki ölçer de idealdir. Aşağıdaki soruları yanıtlayınız.",
      " Readings at three different voltages are entered in the table; the resistance is to be taken as constant even if the wire warms up. The current was read on an ammeter in series with the wire and the voltage on a voltmeter across it. Both meters are ideal. Answer the questions below.",
      " Die Messwerte bei drei verschiedenen Spannungen stehen in der Tabelle; der Widerstand gilt als konstant, auch wenn sich der Draht erwärmt. Der Strom wurde an einem Strommesser in Reihe, die Spannung an einem Spannungsmesser über dem Draht abgelesen. Beide Geräte sind ideal. Beantworte die folgenden Fragen."),
    T(" Telin uçlarına üç ayrı gerilim uygulanıp ampermetre (seri) ve voltmetre (paralel) okumaları tabloya yazılmıştır. Telin direncinin sıcaklıkla değişmediği varsayılır; ölçerlerin iç direnci ideal alınır. Tabloya göre aşağıdakileri bulunuz.",
      " Three different voltages were applied across the wire and the ammeter (series) and voltmeter (parallel) readings were written in the table. The resistance of the wire is assumed not to change with temperature; the meters are taken as ideal. Using the table, find the following.",
      " An den Draht wurden drei verschiedene Spannungen angelegt und die Anzeigen von Strommesser (Reihe) und Spannungsmesser (parallel) in die Tabelle eingetragen. Der Widerstand des Drahts ändere sich nicht mit der Temperatur; die Messgeräte gelten als ideal. Bestimme anhand der Tabelle Folgendes."),
    T(" Ölçüm tablosunda üç ayrı gerilim ve bunlara karşılık gelen akım değerleri yer alıyor. Akım ampermetreyle (seri), gerilim voltmetreyle (paralel) ölçülmüştür; direncin sıcaklıktan etkilenmediği ve ölçerlerin ideal olduğu kabul edilir. Soruları tabloya bakarak cevaplayınız.",
      " The table lists three voltages with the corresponding currents. The current was measured with an ammeter (series) and the voltage with a voltmeter (parallel); the resistance is taken as unaffected by temperature and the meters as ideal. Answer the questions from the table.",
      " Die Tabelle enthält drei Spannungen mit den zugehörigen Stromstärken. Der Strom wurde mit einem Strommesser (Reihe), die Spannung mit einem Spannungsmesser (parallel) gemessen; der Widerstand gilt als temperaturunabhängig, die Messgeräte als ideal. Beantworte die Fragen anhand der Tabelle."),
    T(" Telden geçen akım ve uçları arasındaki gerilim, üç ayrı durumda ölçülüp tabloya geçirilmiştir (ampermetre seri, voltmetre paralel). Tel ısınırken direncinin değişmediği, ölçerlerin de ideal olduğu varsayılacaktır. Buna göre sorulanları hesaplayınız.",
      " The current through the wire and the voltage across it were measured in three different cases and entered in the table (ammeter in series, voltmeter in parallel). The resistance is assumed not to change as the wire heats, and the meters are ideal. Calculate what is asked.",
      " Der Strom durch den Draht und die Spannung an ihm wurden in drei Fällen gemessen und in die Tabelle eingetragen (Strommesser in Reihe, Spannungsmesser parallel). Der Widerstand ändere sich beim Erwärmen nicht, die Messgeräte sind ideal. Berechne das Gefragte."),
  ];
  const OI = (tr, en, de, i = 0) => ({ text: T(tr + OT[i].tr, en + OT[i].en, de + OT[i].de) });
  const KS = (xs) => xs.slice(0, -1).reduceRight((acc, x, i) => `{if:kurgu == ${i + 1}|${x}|${acc}}`, xs[xs.length - 1]);
  QB.add({
    id: "yazili-elektrik-isitici-tel-olcer-tablosu", subject: "fizik", topic: "elektrik", grade: 10, level: 2,
    outcome: "FİZ.10.3.3", beceri: ["FBAB10"],
    vars: {
      R: { values: [4, 5, 6, 8, 10, 12, 15, 20] }, a1: { values: [1, 2] }, a2: { values: [3, 4] }, a3: { values: [5, 6] },
      aq: { values: [7, 8, 9, 10] }, q: { min: 1, max: 3 },
      I1: RI("a1"), I2: RI("a2"), I3: RI("a3"), V1: "R * I1", V2: "R * I2", V3: "R * I3",
      Iq: RI("aq"), Vq: "R * Iq", P3: "V3 * I3",
      bq: "if(q == 2, R, I3)", fq: "pick(q, 0, R, 2 * I3)",
    },
    ...OI("Bir öğrenci, laboratuvarda nikel-krom bir ısıtıcı telinin elektriksel özelliklerini inceliyor.",
      "A student investigates the electrical behaviour of a nichrome heating wire in the lab.",
      "Eine Schülerin untersucht im Labor das elektrische Verhalten eines Heizdrahts aus Nickelchrom."),
    parts: [
      { kind: "number", points: 2, unit: "Ω", answer: "R", decimals: 0,
        text: T("Telin direnci kaç ohmdur?", "What is the resistance of the wire, in ohms?", "Wie groß ist der Widerstand des Drahts in Ohm?"),
        solution: T("R = V / I: {V1} / {I1} = {V2} / {I2} = {V3} / {I3} = {R} Ω. Oran her ölçümde aynı olduğu için tel Ohm Yasası'na uyar.",
          "R = V / I: {V1} / {I1} = {V2} / {I2} = {V3} / {I3} = {R} Ω. The ratio is the same for every reading, so the wire obeys Ohm's law.",
          "R = U / I: {V1} / {I1} = {V2} / {I2} = {V3} / {I3} = {R} Ω. Das Verhältnis ist bei jeder Messung gleich, der Draht gehorcht dem ohmschen Gesetz.") },
      { kind: "number", points: 2, unit: "A", answer: "Iq", decimals: 1,
        text: T(KS(["Voltmetre {Vq} V gösterdiğinde ampermetre kaç amper gösterir?", "Isıtıcı {Vq} V'luk bir kaynağa bağlanırsa telinden kaç amper akım geçer?", "Teknisyen tele {Vq} V uygularsa ampermetre kaç amper gösterir?", "Tablanın teline {Vq} V'luk bir gerilim uygulanırsa teldeki akım kaç amper olur?", "Kablo {Vq} V'luk bir transformatör çıkışına bağlanırsa ampermetre kaç amper gösterir?"]),
          KS(["When the voltmeter reads {Vq} V, what does the ammeter read, in amperes?", "If the heater is connected to a {Vq} V supply, what current flows through its wire, in amperes?", "If the technician applies {Vq} V to the wire, what does the ammeter read, in amperes?", "If {Vq} V is applied to the wire of the bed, what is the current in the wire, in amperes?", "If the cable is connected to a {Vq} V transformer output, what does the ammeter read, in amperes?"]),
          KS(["Was zeigt der Strommesser in Ampere an, wenn der Spannungsmesser {Vq} V anzeigt?", "Welcher Strom fließt in Ampere durch den Draht, wenn der Heizer an eine Quelle mit {Vq} V angeschlossen wird?", "Was zeigt der Strommesser in Ampere an, wenn der Techniker {Vq} V an den Draht legt?", "Wie groß ist der Strom im Draht in Ampere, wenn an den Draht des Druckbetts {Vq} V angelegt werden?", "Was zeigt der Strommesser in Ampere an, wenn das Kabel an einen Trafoausgang mit {Vq} V angeschlossen wird?"])),
        solution: T("I = V / R = {Vq} / {R} = {Iq} A.", "I = V / R = {Vq} / {R} = {Iq} A.", "I = U / R = {Vq} / {R} = {Iq} A.") },
      { kind: "number", points: 1, unit: "W", answer: "P3", decimals: 1,
        text: T(KS(["3. ölçümde telin harcadığı elektriksel güç kaç watttır?", "3. ölçümdeki koşulda tel saniyede kaç joule ısı üretir (kaç watt)?", "Tel 3. ölçümdeki gerilim ve akımla çalışırken ne kadar elektriksel güç harcar (W)?", "3. ölçüm değerlerinde tablanın teli kaç watt ısıtma gücü sağlar?", "3. ölçümdeki değerlerde kablonun bu parçası kaç watt ısı verir?"]),
          KS(["What electrical power does the wire use in reading 3, in watts?", "Under the conditions of reading 3, how many joules of heat does the wire produce per second (how many watts)?", "How much electrical power does the wire use at the voltage and current of reading 3 (in W)?", "At the values of reading 3, how many watts of heating power does the bed wire supply?", "At the values of reading 3, how many watts of heat does this piece of cable give off?"]),
          KS(["Welche elektrische Leistung nimmt der Draht bei Messung 3 in Watt auf?", "Wie viel Joule Wärme erzeugt der Draht unter den Bedingungen von Messung 3 pro Sekunde (wie viel Watt)?", "Welche elektrische Leistung nimmt der Draht bei Spannung und Strom von Messung 3 auf (in W)?", "Wie viel Heizleistung in Watt liefert der Draht des Druckbetts bei den Werten von Messung 3?", "Wie viel Wärmeleistung in Watt gibt dieses Kabelstück bei den Werten von Messung 3 ab?"])),
        solution: T("P = V · I = {V3} · {I3} = {P3} W.", "P = V · I = {V3} · {I3} = {P3} W.", "P = U · I = {V3} · {I3} = {P3} W.") },
      { kind: "select", points: 1,
        text: T("{if:q == 1|3. ölçümde voltmetre ile ampermetrenin yerleri yanlışlıkla değiştirilseydi ampermetrenin gösterdiği değer|{if:q == 2|Üretecin gerilimi artırılsaydı telin direnci|Aynı maddeden, aynı uzunlukta ama kesit alanı iki katı olan bir tel kullanılsaydı 3. ölçümdeki gerilimde ampermetrenin gösterdiği değer}} nasıl değişirdi?",
          "How would {if:q == 1|the ammeter reading change if, in reading 3, the voltmeter and ammeter were swapped by mistake|{if:q == 2|the resistance of the wire change if the supply voltage were increased|the ammeter reading at the voltage of reading 3 change if a wire of the same material and length but twice the cross-section were used}}?",
          "Wie würde sich {if:q == 1|die Anzeige des Strommessers ändern, wenn bei Messung 3 Spannungs- und Strommesser versehentlich vertauscht würden|{if:q == 2|der Widerstand des Drahts ändern, wenn die Spannung der Quelle erhöht würde|die Anzeige des Strommessers bei der Spannung von Messung 3 ändern, wenn ein Draht aus gleichem Material und gleicher Länge, aber mit doppeltem Querschnitt verwendet würde}}?"),
        change: { before: "bq", after: "fq" },
        solution: T("{if:q == 1|İdeal voltmetrenin direnci çok büyüktür; seri bağlanınca devreden neredeyse hiç akım geçmez, ampermetre yaklaşık 0 gösterir (azalır).|{if:q == 2|Direnç telin madde, uzunluk ve kesitine bağlıdır; gerilim artınca akım da aynı oranda artar, R = V/I değişmez.|Kesit iki katına çıkınca direnç yarıya iner; aynı gerilimde akım iki katı olur: {=2*I3} A (artar).}}",
          "{if:q == 1|An ideal voltmeter has a very large resistance; in series it lets almost no current through, so the ammeter reads about 0 (decreases).|{if:q == 2|Resistance depends on the material, length and cross-section; if the voltage rises the current rises in proportion, so R = V/I is unchanged.|Doubling the cross-section halves the resistance; at the same voltage the current doubles to {=2*I3} A (increases).}}",
          "{if:q == 1|Ein idealer Spannungsmesser hat einen sehr großen Widerstand; in Reihe lässt er fast keinen Strom durch, der Strommesser zeigt etwa 0 (nimmt ab).|{if:q == 2|Der Widerstand hängt von Material, Länge und Querschnitt ab; steigt die Spannung, steigt der Strom im gleichen Verhältnis, R = U/I bleibt gleich.|Doppelter Querschnitt halbiert den Widerstand; bei gleicher Spannung verdoppelt sich der Strom auf {=2*I3} A (nimmt zu).}}") },
      { kind: "text", points: 3,
        text: T("Ampermetrenin devreye neden seri, voltmetrenin neden tele paralel bağlandığını ve ampermetrenin iç direncinin neden çok küçük olması gerektiğini açıklayınız.",
          "Explain why the ammeter is connected in series and the voltmeter in parallel with the wire, and why the ammeter's internal resistance must be very small.",
          "Erkläre, warum der Strommesser in Reihe und der Spannungsmesser parallel zum Draht geschaltet wird und warum der Innenwiderstand des Strommessers sehr klein sein muss."),
        model: T("Ampermetre telden geçen akımı ölçmelidir; bu yüzden aynı akımın geçtiği yola, seri bağlanır. Voltmetre telin iki ucu arasındaki potansiyel farkını ölçer; bu yüzden tele paralel bağlanır. Ampermetrenin direnci büyük olsaydı devrenin toplam direncini artırır ve ölçmek istediği akımı küçültürdü; iç direncinin çok küçük olması ölçümün devreyi değiştirmemesini sağlar.",
          "The ammeter must measure the current through the wire, so it is placed in the same path, in series. The voltmeter measures the potential difference between the ends of the wire, so it is connected across it, in parallel. A large ammeter resistance would increase the total resistance and reduce the very current it measures; a very small internal resistance keeps the measurement from changing the circuit.",
          "Der Strommesser soll den Strom durch den Draht messen, also liegt er im selben Weg, in Reihe. Der Spannungsmesser misst die Potenzialdifferenz zwischen den Drahtenden, also wird er parallel angeschlossen. Ein großer Widerstand des Strommessers würde den Gesamtwiderstand erhöhen und genau den Strom verkleinern, den er misst; ein sehr kleiner Innenwiderstand verhindert, dass die Messung den Kreis verändert."),
        rubric: [
          { points: 1, text: T("Ampermetrenin aynı akımı ölçmek için seri bağlandığını açıklar.", "Explains that the ammeter is in series to carry the same current.", "Erklärt, dass der Strommesser in Reihe liegt, um denselben Strom zu führen.") },
          { points: 1, text: T("Voltmetrenin iki uç arasındaki potansiyel farkını ölçmek için paralel bağlandığını açıklar.", "Explains that the voltmeter is in parallel to measure the potential difference between two points.", "Erklärt, dass der Spannungsmesser parallel liegt, um die Potenzialdifferenz zwischen zwei Punkten zu messen.") },
          { points: 1, text: T("Büyük iç direncin akımı küçülterek ölçümü bozacağını belirtir.", "States that a large internal resistance would reduce the current and spoil the measurement.", "Nennt, dass ein großer Innenwiderstand den Strom verkleinern und die Messung verfälschen würde.") },
        ] },
    ],
    // Kurgular: nikel-krom tel, akvaryum ısıtıcısı, ekmek kızartma makinesi, 3B yazıcı tablası, sera toprak ısıtma kablosu
    scenarios: [
      {},
      OI("Bir akvaryum ısıtıcısı üreticisi, ısıtıcının içindeki direnç telini kalite kontrolünden geçiriyor.",
        "An aquarium-heater maker puts the resistance wire inside a heater through a quality check.",
        "Ein Hersteller von Aquarienheizern prüft den Widerstandsdraht im Inneren eines Heizers.", 1),
      OI("Bir teknik servis çalışanı, arızalı bir ekmek kızartma makinesinden sökülen ısıtıcı teli ayarlanabilir, düşük gerilimli bir güç kaynağına bağlayarak test ediyor.",
        "A repair technician tests the heating wire taken out of a faulty toaster by connecting it to an adjustable low-voltage supply.",
        "Ein Servicetechniker testet den Heizdraht aus einem defekten Toaster an einem einstellbaren Niederspannungsnetzgerät.", 2),
      OI("Bir maker atölyesinde öğrenciler, üç boyutlu yazıcının ısıtmalı tablasındaki ısıtıcı teli inceliyor.",
        "In a maker workshop, students examine the heating wire in the heated bed of a 3D printer.",
        "In einer Maker-Werkstatt untersuchen Schüler den Heizdraht im beheizten Druckbett eines 3D-Druckers.", 3),
      OI("Bir seracı, fide yataklarının altına döşeyeceği toprak ısıtma kablosunun bir parçasını deniyor.",
        "A greenhouse grower tests a piece of the soil-heating cable to be laid under the seedling beds.",
        "Ein Gärtner testet ein Stück des Bodenheizkabels, das unter die Anzuchtbeete gelegt werden soll.", 4),
    ],
    figure: (v, f) => {
      const s = f.svg(300, 128);
      s.add(f.table(20, 4, [90, 90, 90], 26, [
        [f.t({ tr: "Ölçüm", en: "Reading", de: "Messung" }), "V (V)", "I (A)"],
        ["1", f.n(v.V1), f.n(v.I1)], ["2", f.n(v.V2), f.n(v.I2)], ["3", f.n(v.V3), f.n(v.I3)],
      ]));
      s.add(f.text(150, 123, f.t([{ tr: "Laboratuvar teli", en: "Lab wire", de: "Labordraht" }, { tr: "Akvaryum ısıtıcısı", en: "Aquarium heater", de: "Aquarienheizer" }, { tr: "Ekmek kızartma makinesi", en: "Toaster", de: "Toaster" }, { tr: "3B yazıcı tablası", en: "3D printer bed", de: "3D-Druckerbett" }, { tr: "Toprak ısıtma kablosu", en: "Soil heating cable", de: "Bodenheizkabel" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  const prow = (X) => `${X}: {p${X}} / ({s${X}} · {l${X}}) = {t${X}:2}`;
  QB.solve({
    "fiz10-elektrik-pil-omru-uc-devre-siralama": {
      tr: ["Lambalar paralel olduğundan her lambanın gerilimi pil grubunun gerilimine (s·ε) eşittir; ana akım I = l · s · ε / R olur.",
        "Akım p paralel kola eşit paylaşılır; her pil I / p akım verir. Ömür t = Q / (I / p) = Q · R · p / (l · s · ε), yani t, p / (s · l) ile orantılıdır.",
        prow("K") + "; " + prow("L") + "; " + prow("M") + ".",
        "Bu oranlar büyükten küçüğe sıralanır. (Pil sayısının fazla olması tek başına ömrü uzatmaz: seri piller akımı artırır.)"],
      en: ["The lamps are in parallel, so each has the group voltage s·ε; the main current is I = l · s · ε / R.",
        "The current is shared by the p parallel branches; each cell supplies I / p. Lifetime t = Q / (I / p) = Q · R · p / (l · s · ε), so t is proportional to p / (s · l).",
        prow("K") + "; " + prow("L") + "; " + prow("M") + ".",
        "Order these ratios from largest to smallest. (More cells alone do not mean a longer life: cells in series increase the current.)"],
      de: ["Die Lampen sind parallel, jede liegt an der Gruppenspannung s·ε; der Hauptstrom ist I = l · s · ε / R.",
        "Der Strom verteilt sich auf p parallele Zweige; jede Zelle liefert I / p. Laufzeit t = Q / (I / p) = Q · R · p / (l · s · ε), also ist t proportional zu p / (s · l).",
        prow("K") + "; " + prow("L") + "; " + prow("M") + ".",
        "Die Verhältnisse der Größe nach ordnen. (Mehr Zellen allein bedeuten keine längere Laufzeit: Reihenzellen erhöhen den Strom.)"],
    },
  });
})();
