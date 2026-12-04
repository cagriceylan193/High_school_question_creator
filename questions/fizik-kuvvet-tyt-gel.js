// FİZİK · Newton'ın hareket yasaları — TYT (grade 9/10; Maarif 2026'da 11. sınıf, FİZ.11.1.4 → _mufredat.js 11):
//   1) etki-tepki kuvvet çiftini tanıma (statements; masa-kitap, avize, kayık, roket, patenciler kurguları),
//   2) eylemsizlik: hızlanan/yavaşlayan/dönen araçta serbest cismin araca göre hareketi (statements; otobüs, ayna süsü,
//      tren vagonu, kamyon kasası, garson kurguları),
//   3) a–F ya da F–a grafiğinden üç cismin kütle sıralaması (order, grafikli; yanılgı: eğimi kütle sanmak).
// Her kalıp 5 kurguludur. Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır
// (MEB/ÖSYM/yayınevi sorularından alınmamıştır). tools/dogruluk.js bağımsız modellerle yeniden çözer.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const R = ["I", "II", "III"];

  // ---------- 1) Etki-tepki çifti (FİZ.11.1.4) ----------
  // Her kurguda 6 kuvvet ikilisi: 3'ü etki-tepki çifti (Y), 3'ü değil (N). c_j = 1 "çiftidir", 2 "çifti değildir" iddiası.
  const ET = (P) => {
    const vars = {};
    for (const j of [1, 2, 3]) {
      vars["e" + j] = { min: 1, max: 6 }; vars["c" + j] = { values: [1, 2] };
      vars["p" + j] = `pick(e${j}, ${P.pair.join(", ")})`;
    }
    const st = (j) => ({
      text: T(`${sel("e" + j, P.items.tr)}: Bu iki kuvvet {if:c${j} == 1|bir etki-tepki çiftidir|bir etki-tepki çifti değildir}.`,
        `${sel("e" + j, P.items.en)}: these two forces {if:c${j} == 1|are|are not} an action–reaction pair.`,
        `${sel("e" + j, P.items.de)}: Diese beiden Kräfte bilden {if:c${j} == 1|ein|kein} Wechselwirkungspaar (actio–reactio).`),
      truth: `(c${j} == 1) == (p${j} == 1)`,
    });
    const why = (l, j) => {
      const w = {
        tr: [`${R[j - 1]}. {if:p${j} == 1|İki kuvvet iki ayrı cisme etki ediyor, aynı iki cisim arasında karşılıklı ve aynı türden: etki-tepki çifti.|Kuvvetler ya aynı cisme etki ediyor ya da aynı iki cisim arasında karşılıklı değil: etki-tepki çifti değil.} Yargı {if:(c${j} == 1) == (p${j} == 1)|doğru|yanlış}.`],
        en: [`${R[j - 1]}. {if:p${j} == 1|The two forces act on two different bodies, are mutual between the same two bodies and of the same kind: an action–reaction pair.|The forces either act on the same body or are not mutual between the same two bodies: not an action–reaction pair.} The statement is {if:(c${j} == 1) == (p${j} == 1)|true|false}.`],
        de: [`${R[j - 1]}. {if:p${j} == 1|Die Kräfte wirken auf zwei verschiedene Körper, wechselseitig zwischen denselben beiden Körpern und sind gleicher Art: ein Wechselwirkungspaar.|Die Kräfte wirken auf denselben Körper oder nicht wechselseitig zwischen denselben beiden Körpern: kein Wechselwirkungspaar.} Die Aussage ist {if:(c${j} == 1) == (p${j} == 1)|richtig|falsch}.`],
      };
      return w[l][0];
    };
    const first = T("Etki-tepki çiftindeki kuvvetler: A cismi B'ye kuvvet uygularsa B de A'ya aynı türden, eşit büyüklükte ve zıt yönde kuvvet uygular. Bu iki kuvvet farklı cisimlere etki eder; bu yüzden birbirini dengelemez. Aynı cisme etki eden eşit ve zıt kuvvetler (ör. ağırlık ve dik kuvvet) etki-tepki çifti değildir.",
      "In an action–reaction pair, if body A exerts a force on B, then B exerts a force of the same kind, equal in size and opposite in direction, on A. The two forces act on different bodies, so they do not balance each other. Equal and opposite forces on the same body (e.g. weight and normal force) are not an action–reaction pair.",
      "Wechselwirkungspaar: Übt Körper A eine Kraft auf B aus, übt B auf A eine gleichartige, gleich große, entgegengesetzte Kraft aus. Die beiden Kräfte wirken auf verschiedene Körper und heben sich daher nicht auf. Gleich große, entgegengesetzte Kräfte am selben Körper (z. B. Gewichtskraft und Normalkraft) sind kein Wechselwirkungspaar.");
    return {
      vars, where: ["e1 != e2", "e1 != e3", "e2 != e3"], statements: [st(1), st(2), st(3)], text: P.intro,
      steps: { tr: [first.tr, why("tr", 1), why("tr", 2), why("tr", 3)], en: [first.en, why("en", 1), why("en", 2), why("en", 3)], de: [first.de, why("de", 1), why("de", 2), why("de", 3)] },
    };
  };
  const ETP = [
    { pair: [1, 0, 1, 1, 0, 0],
      items: {
        tr: ["Dünya'nın kitabı çekme kuvveti ile kitabın Dünya'yı çekme kuvveti", "Kitabın ağırlığı ile masanın kitaba uyguladığı dik (normal) kuvvet", "Kitabın masaya uyguladığı bastırma kuvveti ile masanın kitaba uyguladığı dik kuvvet", "Masa ayaklarının zemine uyguladığı bastırma kuvveti ile zeminin masa ayaklarına uyguladığı dik kuvvet", "Masanın kitaba uyguladığı dik kuvvet ile zeminin masaya uyguladığı dik kuvvet", "Kitabın ağırlığı ile masanın ağırlığı"],
        en: ["The Earth's pull on the book and the book's pull on the Earth", "The weight of the book and the normal force of the table on the book", "The book pressing down on the table and the normal force of the table on the book", "The table legs pressing on the floor and the normal force of the floor on the table legs", "The normal force of the table on the book and the normal force of the floor on the table", "The weight of the book and the weight of the table"],
        de: ["Die Anziehung des Buchs durch die Erde und die Anziehung der Erde durch das Buch", "Die Gewichtskraft des Buchs und die Normalkraft des Tisches auf das Buch", "Die Druckkraft des Buchs auf den Tisch und die Normalkraft des Tisches auf das Buch", "Die Druckkraft der Tischbeine auf den Boden und die Normalkraft des Bodens auf die Tischbeine", "Die Normalkraft des Tisches auf das Buch und die Normalkraft des Bodens auf den Tisch", "Die Gewichtskraft des Buchs und die Gewichtskraft des Tisches"] },
      intro: T("Yatay zemindeki bir masanın üzerinde bir kitap durgun hâldedir. Bir öğrenci, bu düzenekteki kuvvetleri ikişer ikişer yazıyor. Buna göre,",
        "A book is at rest on a table standing on a level floor. A student writes down the forces in this set-up in pairs. Accordingly,",
        "Ein Buch liegt ruhig auf einem Tisch, der auf einem ebenen Boden steht. Ein Schüler schreibt die Kräfte dieser Anordnung paarweise auf. Demnach:") },
    { pair: [1, 0, 1, 1, 0, 0],
      items: {
        tr: ["İpin avizeyi yukarı çekme kuvveti ile avizenin ipi aşağı çekme kuvveti", "Avizenin ağırlığı ile ipin avizeyi yukarı çekme kuvveti", "Tavanın ipi yukarı çekme kuvveti ile ipin tavanı aşağı çekme kuvveti", "Dünya'nın avizeyi çekme kuvveti ile avizenin Dünya'yı çekme kuvveti", "İpin avizeye uyguladığı kuvvet ile tavanın ipe uyguladığı kuvvet", "Avizenin ağırlığı ile tavanın ipe uyguladığı kuvvet"],
        en: ["The rope pulling the chandelier up and the chandelier pulling the rope down", "The weight of the chandelier and the rope pulling the chandelier up", "The ceiling pulling the rope up and the rope pulling the ceiling down", "The Earth's pull on the chandelier and the chandelier's pull on the Earth", "The force of the rope on the chandelier and the force of the ceiling on the rope", "The weight of the chandelier and the force of the ceiling on the rope"],
        de: ["Das Seil zieht den Kronleuchter nach oben und der Kronleuchter zieht das Seil nach unten", "Die Gewichtskraft des Kronleuchters und der Zug des Seils am Kronleuchter nach oben", "Die Decke zieht das Seil nach oben und das Seil zieht die Decke nach unten", "Die Anziehung des Kronleuchters durch die Erde und die Anziehung der Erde durch den Kronleuchter", "Die Kraft des Seils auf den Kronleuchter und die Kraft der Decke auf das Seil", "Die Gewichtskraft des Kronleuchters und die Kraft der Decke auf das Seil"] },
      intro: T("Bir salonda tavana bağlı bir iple asılı avize durgun hâldedir; ipin kütlesi önemsizdir. Avize, ip ve tavan arasındaki kuvvetler ikişer ikişer inceleniyor. Buna göre,",
        "In a hall, a chandelier hangs at rest from a rope tied to the ceiling; the rope's mass is negligible. The forces between the chandelier, the rope and the ceiling are examined in pairs. Accordingly,",
        "In einem Saal hängt ein Kronleuchter ruhig an einem an der Decke befestigten Seil; die Masse des Seils ist vernachlässigbar. Die Kräfte zwischen Kronleuchter, Seil und Decke werden paarweise untersucht. Demnach:") },
    { pair: [1, 0, 1, 1, 0, 0],
      items: {
        tr: ["Küreğin suyu geriye itme kuvveti ile suyun küreği ileri itme kuvveti", "Kayığın ağırlığı ile suyun kayığa uyguladığı kaldırma kuvveti", "Kayığın suya uyguladığı kuvvet ile suyun kayığa uyguladığı kaldırma kuvveti", "Kürekçinin oturağa bastırma kuvveti ile oturağın kürekçiye uyguladığı dik kuvvet", "Kürekçinin ağırlığı ile oturağın kürekçiye uyguladığı dik kuvvet", "Suyun küreğe uyguladığı kuvvet ile suyun kayığa uyguladığı kaldırma kuvveti"],
        en: ["The oar pushing the water backwards and the water pushing the oar forwards", "The weight of the boat and the buoyant force of the water on the boat", "The force of the boat on the water and the buoyant force of the water on the boat", "The rower pressing on the seat and the normal force of the seat on the rower", "The weight of the rower and the normal force of the seat on the rower", "The force of the water on the oar and the buoyant force of the water on the boat"],
        de: ["Das Ruder drückt das Wasser nach hinten und das Wasser drückt das Ruder nach vorn", "Die Gewichtskraft des Boots und die Auftriebskraft des Wassers auf das Boot", "Die Kraft des Boots auf das Wasser und die Auftriebskraft des Wassers auf das Boot", "Die Druckkraft des Ruderers auf den Sitz und die Normalkraft des Sitzes auf den Ruderer", "Die Gewichtskraft des Ruderers und die Normalkraft des Sitzes auf den Ruderer", "Die Kraft des Wassers auf das Ruder und die Auftriebskraft des Wassers auf das Boot"] },
      intro: T("Bir gölde kürek çeken bir kişi kayığını ilerletiyor. Kürekçi, kayık, kürek ve su arasındaki bazı kuvvetler ikişer ikişer yazılıyor. Buna göre,",
        "A person rows a boat across a lake. Some forces between the rower, the boat, the oar and the water are written down in pairs. Accordingly,",
        "Eine Person rudert ein Boot über einen See. Einige Kräfte zwischen Ruderer, Boot, Ruder und Wasser werden paarweise aufgeschrieben. Demnach:") },
    { pair: [1, 1, 0, 0, 1, 0],
      items: {
        tr: ["Roketin egzoz gazlarını aşağı itme kuvveti ile gazların roketi yukarı itme kuvveti", "Dünya'nın roketi çekme kuvveti ile roketin Dünya'yı çekme kuvveti", "Roketin ağırlığı ile gazların roketi yukarı itme kuvveti", "Fırlatma rampasının rokete uyguladığı dik kuvvet ile roketin ağırlığı", "Roketin rampaya bastırma kuvveti ile rampanın rokete uyguladığı dik kuvvet", "Gazların roketi itme kuvveti ile rampanın rokete uyguladığı dik kuvvet"],
        en: ["The rocket pushing the exhaust gases down and the gases pushing the rocket up", "The Earth's pull on the rocket and the rocket's pull on the Earth", "The weight of the rocket and the gases pushing the rocket up", "The normal force of the launch pad on the rocket and the weight of the rocket", "The rocket pressing on the pad and the normal force of the pad on the rocket", "The gases pushing the rocket and the normal force of the pad on the rocket"],
        de: ["Die Rakete stößt die Abgase nach unten und die Gase drücken die Rakete nach oben", "Die Anziehung der Rakete durch die Erde und die Anziehung der Erde durch die Rakete", "Die Gewichtskraft der Rakete und die Schubkraft der Gase nach oben", "Die Normalkraft der Startrampe auf die Rakete und die Gewichtskraft der Rakete", "Die Druckkraft der Rakete auf die Rampe und die Normalkraft der Rampe auf die Rakete", "Die Schubkraft der Gase auf die Rakete und die Normalkraft der Rampe auf die Rakete"] },
      intro: T("Fırlatma rampasındaki bir roketin motorları çalışmaya başlamış, ancak roket henüz rampadan ayrılmamıştır. Bu anda roket üzerindeki ve çevresindeki bazı kuvvetler ikişer ikişer yazılıyor. Buna göre,",
        "The engines of a rocket on its launch pad have started, but the rocket has not yet left the pad. Some forces on and around the rocket at this moment are written down in pairs. Accordingly,",
        "Die Triebwerke einer Rakete auf der Startrampe laufen bereits, aber die Rakete hat die Rampe noch nicht verlassen. Einige Kräfte an der Rakete und in ihrer Umgebung werden in diesem Moment paarweise aufgeschrieben. Demnach:") },
    { pair: [1, 0, 1, 0, 1, 0],
      items: {
        tr: ["A'nın B'yi itme kuvveti ile B'nin A'yı itme kuvveti", "A'nın ağırlığı ile buzun A'ya uyguladığı dik kuvvet", "B'nin buza bastırma kuvveti ile buzun B'ye uyguladığı dik kuvvet", "A'nın B'yi itme kuvveti ile buzun B'ye uyguladığı sürtünme kuvveti", "Dünya'nın A'yı çekme kuvveti ile A'nın Dünya'yı çekme kuvveti", "A'nın B'yi itme kuvveti ile B'nin buza bastırma kuvveti"],
        en: ["A pushing B and B pushing A", "The weight of A and the normal force of the ice on A", "B pressing on the ice and the normal force of the ice on B", "A pushing B and the friction force of the ice on B", "The Earth's pull on A and A's pull on the Earth", "A pushing B and B pressing on the ice"],
        de: ["A stößt B und B stößt A", "Die Gewichtskraft von A und die Normalkraft des Eises auf A", "Die Druckkraft von B auf das Eis und die Normalkraft des Eises auf B", "A stößt B und die Reibungskraft des Eises auf B", "Die Anziehung von A durch die Erde und die Anziehung der Erde durch A", "A stößt B und die Druckkraft von B auf das Eis"] },
      intro: T("Buz pistinde yan yana duran A ve B patencileri birbirlerini avuçlarıyla itiyor ve zıt yönlerde kaymaya başlıyor. İtme sırasındaki bazı kuvvetler ikişer ikişer yazılıyor. Buna göre,",
        "Two skaters A and B standing side by side on an ice rink push each other with their palms and start to glide in opposite directions. Some forces during the push are written down in pairs. Accordingly,",
        "Die Eisläufer A und B stehen nebeneinander auf der Eisbahn, stoßen sich mit den Handflächen ab und gleiten in entgegengesetzte Richtungen. Einige Kräfte während des Abstoßens werden paarweise aufgeschrieben. Demnach:") },
  ];
  QB.add({
    id: "fiz10-kuvvet-etki-tepki-cifti-yargi", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    outcome: "FİZ.11.1.4", beceri: ["FBAB10"],
    ...ET(ETP[0]),
    // Kurgular: masa ve kitap, avize, kayık, roket rampası, patenciler (her biri kendi kuvvet ikilileriyle)
    scenarios: ETP.map((P, i) => (i === 0 ? {} : ET(P))),
  });

  // ---------- 2) Eylemsizlik (FİZ.11.1.4) ----------
  // Hareket kodları (her kurguda aynı sırada): 1 ileri giderken hızlanır, 2 ileri giderken yavaşlar, 3 ileri giderken sola döner,
  // 4 ileri giderken sağa döner, 5 düz yolda sabit hızla gider, 6 geri geri giderken yavaşlar.
  // Araca bağlı olmayan cisim araca göre ivmenin tersine hareket eder: 1 → arka (2), 2 → ön (1), 3 → sağ (4), 4 → sol (3), 5 → yok (5), 6 → arka (2).
  const MV = [2, 1, 4, 3, 5, 2];
  const MW = [[1, 5], [2, 5], [3, 1], [4, 2], [1, 2], [1, 5]];
  const EY = (P) => {
    const vars = {};
    for (const j of [1, 2, 3]) {
      vars["e" + j] = { min: 1, max: 6 }; vars["s" + j] = { values: [0, 1] }; vars["o" + j] = { values: [1, 2] };
      vars["C" + j] = `pick(e${j}, ${MV.join(", ")})`;
      vars["c" + j] = `if(s${j}, C${j}, if(o${j} == 1, pick(e${j}, ${MW.map((w) => w[0]).join(", ")}), pick(e${j}, ${MW.map((w) => w[1]).join(", ")})))`;
    }
    const st = (j) => ({
      text: T(`${sel("e" + j, P.items.tr)}: ${sel("c" + j, P.cat.tr)}.`, `${sel("e" + j, P.items.en)}: ${sel("c" + j, P.cat.en)}.`, `${sel("e" + j, P.items.de)}: ${sel("c" + j, P.cat.de)}.`),
      truth: `c${j} == C${j}`,
    });
    const W = { tr: ["Doğrusu", "Yargı", "doğru", "yanlış"], en: ["Correct", "The statement is", "true", "false"], de: ["Richtig ist", "Die Aussage ist", "richtig", "falsch"] };
    const line = (l, j) => `${R[j - 1]}. ${W[l][0]}: ${sel("C" + j, P.cat[l])}. ${W[l][1]} {if:c${j} == C${j}|${W[l][2]}|${W[l][3]}}.`;
    const first = T("Araca bağlı olmayan cisim eylemsizliği nedeniyle hareket durumunu korumak ister; bu yüzden araca göre aracın ivmesinin tersi yönde hareket eder. Hızlanmada ivme hareket yönünde, yavaşlamada hareketin tersinde, dönüşte dönülen tarafa (merkeze) doğrudur; sabit hızda ivme sıfırdır. Geri geri giderken yavaşlayan aracın ivmesi aracın önüne doğrudur.",
      "Because of inertia, a body not fixed to the vehicle tends to keep its state of motion, so relative to the vehicle it moves opposite to the vehicle's acceleration. When speeding up the acceleration is along the motion, when slowing down it is opposite to the motion, and in a turn it points towards the side of the turn (the centre); at constant velocity it is zero. A vehicle slowing down while reversing accelerates towards its front.",
      "Wegen der Trägheit behält ein nicht befestigter Körper seinen Bewegungszustand bei; relativ zum Fahrzeug bewegt er sich daher entgegen der Beschleunigung des Fahrzeugs. Beim Beschleunigen zeigt sie in Bewegungsrichtung, beim Bremsen entgegen, in einer Kurve zur Kurveninnenseite (zum Mittelpunkt); bei konstanter Geschwindigkeit ist sie null. Ein Fahrzeug, das beim Rückwärtsfahren bremst, wird nach vorn beschleunigt.");
    return {
      vars, where: ["e1 != e2", "e1 != e3", "e2 != e3"], statements: [st(1), st(2), st(3)], text: P.intro,
      steps: { tr: [first.tr, ...[1, 2, 3].map((j) => line("tr", j))], en: [first.en, ...[1, 2, 3].map((j) => line("en", j))], de: [first.de, ...[1, 2, 3].map((j) => line("de", j))] },
    };
  };
  const dirs = (tr, en, de) => ({ tr, en, de });
  const EYP = [
    { items: {
        tr: ["Otobüs duraktan kalkıp hızlanıyor", "Otobüs durağa yaklaşırken fren yapıp yavaşlıyor", "Otobüs kavşakta sola dönüyor", "Otobüs kavşakta sağa dönüyor", "Otobüs düz yolda sabit süratle ilerliyor", "Otobüs geri geri park ederken fren yapıp yavaşlıyor"],
        en: ["The bus pulls away from the stop and speeds up", "The bus brakes and slows down as it approaches the stop", "The bus turns left at a junction", "The bus turns right at a junction", "The bus moves at constant speed on a straight road", "The bus brakes and slows down while reversing into a parking space"],
        de: ["Der Bus fährt von der Haltestelle an und wird schneller", "Der Bus bremst vor der Haltestelle und wird langsamer", "Der Bus biegt an einer Kreuzung links ab", "Der Bus biegt an einer Kreuzung rechts ab", "Der Bus fährt mit konstantem Tempo auf gerader Straße", "Der Bus bremst beim Rückwärtseinparken und wird langsamer"] },
      cat: dirs(["tutunmayan yolcunun gövdesi otobüsün önüne doğru savrulur", "tutunmayan yolcunun gövdesi otobüsün arkasına doğru savrulur", "tutunmayan yolcunun gövdesi sola doğru savrulur", "tutunmayan yolcunun gövdesi sağa doğru savrulur", "tutunmayan yolcunun gövdesi hiçbir yöne savrulmaz"],
        ["a passenger not holding on is thrown towards the front of the bus", "a passenger not holding on is thrown towards the back of the bus", "a passenger not holding on is thrown to the left", "a passenger not holding on is thrown to the right", "a passenger not holding on is not thrown in any direction"],
        ["ein Fahrgast, der sich nicht festhält, wird zur Vorderseite des Busses geschleudert", "ein Fahrgast, der sich nicht festhält, wird zur Rückseite des Busses geschleudert", "ein Fahrgast, der sich nicht festhält, wird nach links geschleudert", "ein Fahrgast, der sich nicht festhält, wird nach rechts geschleudert", "ein Fahrgast, der sich nicht festhält, wird in keine Richtung geschleudert"]),
      intro: T("Bir otobüste ayakta duran ve hiçbir yere tutunmayan bir yolcu farklı durumlarda gözleniyor. Yönler otobüsün ön tarafına göre verilmiştir. Buna göre,",
        "A passenger standing in a bus without holding on to anything is observed in different situations. Directions are given relative to the front of the bus. Accordingly,",
        "Ein Fahrgast steht in einem Bus, ohne sich festzuhalten, und wird in verschiedenen Situationen beobachtet. Die Richtungen beziehen sich auf die Vorderseite des Busses. Demnach:") },
    { items: {
        tr: ["Otomobil trafik ışığından kalkıp hızlanıyor", "Otomobil kırmızı ışıkta durmak için yavaşlıyor", "Otomobil virajda sola dönüyor", "Otomobil virajda sağa dönüyor", "Otomobil otoyolda sabit süratle düz gidiyor", "Otomobil geri vitesle giderken yavaşlayıp duruyor"],
        en: ["The car pulls away from the traffic lights and speeds up", "The car slows down to stop at a red light", "The car turns left on a bend", "The car turns right on a bend", "The car goes straight at constant speed on the motorway", "The car slows down and stops while reversing"],
        de: ["Das Auto fährt an der Ampel an und wird schneller", "Das Auto wird langsamer, um an der roten Ampel zu halten", "Das Auto fährt eine Linkskurve", "Das Auto fährt eine Rechtskurve", "Das Auto fährt mit konstantem Tempo geradeaus auf der Autobahn", "Das Auto wird beim Rückwärtsfahren langsamer und hält an"] },
      cat: dirs(["ipe asılı süs aracın önüne doğru sapar", "ipe asılı süs aracın arkasına doğru sapar", "ipe asılı süs sola doğru sapar", "ipe asılı süs sağa doğru sapar", "ipe asılı süs düşey kalır"],
        ["the hanging ornament swings towards the front of the car", "the hanging ornament swings towards the back of the car", "the hanging ornament swings to the left", "the hanging ornament swings to the right", "the hanging ornament stays vertical"],
        ["der hängende Anhänger schwingt zur Vorderseite des Autos aus", "der hängende Anhänger schwingt zur Rückseite des Autos aus", "der hängende Anhänger schwingt nach links aus", "der hängende Anhänger schwingt nach rechts aus", "der hängende Anhänger bleibt senkrecht"]),
      intro: T("Bir otomobilin dikiz aynasına iple bir süs asılmıştır. Süsün araca göre durumu farklı sürüş anlarında gözleniyor; yönler otomobilin ön tarafına göre verilmiştir. Buna göre,",
        "An ornament hangs on a string from a car's rear-view mirror. Its position relative to the car is observed at different moments of the drive; directions are given relative to the front of the car. Accordingly,",
        "Am Innenspiegel eines Autos hängt ein Anhänger an einer Schnur. Seine Lage relativ zum Auto wird in verschiedenen Fahrsituationen beobachtet; die Richtungen beziehen sich auf die Vorderseite des Autos. Demnach:") },
    { items: {
        tr: ["Tren istasyondan çıkıp hızlanıyor", "Tren istasyona girerken yavaşlıyor", "Tren sola kıvrılan rayda dönüyor", "Tren sağa kıvrılan rayda dönüyor", "Tren düz rayda sabit süratle ilerliyor", "Tren manevra yaparken geri geri giderken yavaşlıyor"],
        en: ["The train leaves the station and speeds up", "The train slows down as it enters a station", "The train goes round a left-hand curve", "The train goes round a right-hand curve", "The train runs at constant speed on straight track", "The train slows down while moving backwards during shunting"],
        de: ["Der Zug verlässt den Bahnhof und wird schneller", "Der Zug wird bei der Einfahrt in einen Bahnhof langsamer", "Der Zug fährt durch eine Linkskurve", "Der Zug fährt durch eine Rechtskurve", "Der Zug fährt mit konstantem Tempo auf gerader Strecke", "Der Zug wird beim Rangieren während der Rückwärtsfahrt langsamer"] },
      cat: dirs(["bilye vagona göre trenin önüne doğru yuvarlanır", "bilye vagona göre trenin arkasına doğru yuvarlanır", "bilye vagona göre sola doğru yuvarlanır", "bilye vagona göre sağa doğru yuvarlanır", "bilye vagona göre yerinde kalır"],
        ["the marble rolls towards the front of the train relative to the carriage", "the marble rolls towards the back of the train relative to the carriage", "the marble rolls to the left relative to the carriage", "the marble rolls to the right relative to the carriage", "the marble stays where it is relative to the carriage"],
        ["die Murmel rollt relativ zum Wagen zur Zugspitze", "die Murmel rollt relativ zum Wagen zum Zugende", "die Murmel rollt relativ zum Wagen nach links", "die Murmel rollt relativ zum Wagen nach rechts", "die Murmel bleibt relativ zum Wagen liegen"]),
      intro: T("Bir tren vagonundaki yatay ve çok kaygan bir masanın ortasına bir bilye bırakılmıştır. Bilyenin vagona göre hareketi farklı anlarda gözleniyor; yönler trenin ön tarafına göre verilmiştir. Buna göre,",
        "A marble is placed in the middle of a level, very smooth table in a train carriage. Its motion relative to the carriage is observed at different moments; directions are given relative to the front of the train. Accordingly,",
        "In einem Zugwagen liegt eine Murmel in der Mitte eines waagerechten, sehr glatten Tisches. Ihre Bewegung relativ zum Wagen wird zu verschiedenen Zeitpunkten beobachtet; die Richtungen beziehen sich auf die Zugspitze. Demnach:") },
    { items: {
        tr: ["Kamyon yokuşsuz bir yolda kalkış yapıp hızlanıyor", "Kamyon düz yolda fren yapıp yavaşlıyor", "Kamyon kavşakta sola dönüyor", "Kamyon kavşakta sağa dönüyor", "Kamyon düz yolda sabit süratle gidiyor", "Kamyon depoya geri geri yanaşırken yavaşlıyor"],
        en: ["The lorry starts off on a level road and speeds up", "The lorry brakes and slows down on a straight road", "The lorry turns left at a junction", "The lorry turns right at a junction", "The lorry drives at constant speed on a straight road", "The lorry slows down while reversing up to the warehouse"],
        de: ["Der Lkw fährt auf ebener Straße an und wird schneller", "Der Lkw bremst auf gerader Straße und wird langsamer", "Der Lkw biegt an einer Kreuzung links ab", "Der Lkw biegt an einer Kreuzung rechts ab", "Der Lkw fährt mit konstantem Tempo auf gerader Straße", "Der Lkw wird langsamer, während er rückwärts an das Lager heranfährt"] },
      cat: dirs(["koli kasada kamyonun önüne doğru kayar", "koli kasada kamyonun arkasına doğru kayar", "koli kasada sola doğru kayar", "koli kasada sağa doğru kayar", "koli kasada yerinde kalır"],
        ["the box slides towards the front of the lorry on the load bed", "the box slides towards the back of the lorry on the load bed", "the box slides to the left on the load bed", "the box slides to the right on the load bed", "the box stays where it is on the load bed"],
        ["das Paket rutscht auf der Ladefläche zur Vorderseite des Lkw", "das Paket rutscht auf der Ladefläche zur Rückseite des Lkw", "das Paket rutscht auf der Ladefläche nach links", "das Paket rutscht auf der Ladefläche nach rechts", "das Paket bleibt auf der Ladefläche liegen"]),
      intro: T("Bir kamyonun yatay kasasının ortasında, kasa ile arasındaki sürtünme çok küçük olan bir koli durmaktadır. Kolinin kasaya göre hareketi farklı anlarda gözleniyor; yönler kamyonun ön tarafına göre verilmiştir. Buna göre,",
        "A box stands in the middle of a lorry's level load bed; the friction between box and bed is very small. The box's motion relative to the bed is observed at different moments; directions are given relative to the front of the lorry. Accordingly,",
        "In der Mitte der waagerechten Ladefläche eines Lkw steht ein Paket; die Reibung zwischen Paket und Ladefläche ist sehr klein. Seine Bewegung relativ zur Ladefläche wird zu verschiedenen Zeitpunkten beobachtet; die Richtungen beziehen sich auf die Vorderseite des Lkw. Demnach:") },
    { items: {
        tr: ["Garson mutfaktan çıkıp ileri doğru hızlanıyor", "Garson masaya yaklaşırken yavaşlıyor", "Garson ileri yürürken sola dönüyor", "Garson ileri yürürken sağa dönüyor", "Garson düz bir koridorda sabit süratle yürüyor", "Garson kapıyı sırtıyla itip geri geri yürürken yavaşlıyor"],
        en: ["The waiter leaves the kitchen and speeds up forwards", "The waiter slows down as he approaches a table", "The waiter turns left while walking forwards", "The waiter turns right while walking forwards", "The waiter walks at constant speed along a straight corridor", "The waiter slows down while walking backwards, pushing a door open with his back"],
        de: ["Der Kellner verlässt die Küche und wird nach vorn schneller", "Der Kellner wird langsamer, als er sich einem Tisch nähert", "Der Kellner biegt beim Vorwärtsgehen nach links ab", "Der Kellner biegt beim Vorwärtsgehen nach rechts ab", "Der Kellner geht mit konstantem Tempo einen geraden Flur entlang", "Der Kellner wird langsamer, während er rückwärts geht und eine Tür mit dem Rücken aufdrückt"] },
      cat: dirs(["çorba kâsenin ön kenarından (garsonun önüne bakan kenarından) taşar", "çorba kâsenin arka kenarından taşar", "çorba kâsenin sol kenarından taşar", "çorba kâsenin sağ kenarından taşar", "çorba hiçbir kenardan taşmaz"],
        ["the soup spills over the front rim of the bowl (the side facing the waiter's front)", "the soup spills over the back rim of the bowl", "the soup spills over the left rim of the bowl", "the soup spills over the right rim of the bowl", "the soup does not spill over any rim"],
        ["die Suppe schwappt über den vorderen Rand der Schale (Richtung Blickrichtung des Kellners)", "die Suppe schwappt über den hinteren Rand der Schale", "die Suppe schwappt über den linken Rand der Schale", "die Suppe schwappt über den rechten Rand der Schale", "die Suppe schwappt über keinen Rand"]),
      intro: T("Bir garson, ağzına kadar çorba dolu bir kâseyi tepsiyle taşıyor; tepsi her an garsonla birlikte hareket ediyor. Yönler garsonun baktığı yöne (önüne) göre verilmiştir. Buna göre,",
        "A waiter carries a bowl filled to the brim with soup on a tray; the tray always moves together with the waiter. Directions are given relative to the way the waiter is facing (his front). Accordingly,",
        "Ein Kellner trägt auf einem Tablett eine randvoll mit Suppe gefüllte Schale; das Tablett bewegt sich stets mit dem Kellner. Die Richtungen beziehen sich auf seine Blickrichtung (vorn). Demnach:") },
  ];
  QB.add({
    id: "fiz9-kuvvet-eylemsizlik-arac-ici-yargi", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    outcome: "FİZ.11.1.4", beceri: ["FBAB10"],
    ...EY(EYP[0]),
    // Kurgular: otobüs yolcusu, dikiz aynası süsü, vagondaki bilye, kamyon kasasındaki koli, garsonun çorba kâsesi
    scenarios: EYP.map((P, i) => (i === 0 ? {} : EY(P))),
  });

  // ---------- 3) a–F / F–a grafiğinden kütle sıralaması (FİZ.11.1.4) ----------
  // Her doğru, orijinden ve ızgara noktası (F, a) üzerinden geçer: m = F / a. Kurgu 1, 3, 5: düşey eksen a; kurgu 2, 4: düşey eksen F.
  // Yanılgı: grafikte daha dik doğrunun kütlesinin daha büyük olduğunu sanmak (a–F'de eğim 1/m'dir).
  const ln = (X) => ({ [`F${X}`]: { min: 1, max: 6 }, [`a${X}`]: { min: 1, max: 6 }, [`m${X}`]: `F${X} / a${X}`, [`g${X}`]: `atan(a${X} / F${X})` });
  const AF = (tr, en, de) => ({ text: T(tr + " Buna göre cisimlerin kütleleri m<sub>K</sub>, m<sub>L</sub> ve m<sub>M</sub> arasındaki ilişki nedir?",
    en + " How are the masses m<sub>K</sub>, m<sub>L</sub> and m<sub>M</sub> of the bodies related?",
    de + " Wie verhalten sich die Massen m<sub>K</sub>, m<sub>L</sub> und m<sub>M</sub> der Körper?") });
  QB.add({
    id: "fiz9-kuvvet-ivme-kuvvet-grafik-kutle-siralama", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
    outcome: "FİZ.11.1.4", beceri: ["FBAB10"],
    vars: { ...ln("K"), ...ln("L"), ...ln("M"), sw: "if(kurgu == 2 or kurgu == 4, 1, 0)" },
    where: ["abs(gK - gL) >= 9", "abs(gL - gM) >= 9", "abs(gK - gM) >= 9", "gK <= 80", "gL <= 80", "gM <= 80", "gK >= 10", "gL >= 10", "gM >= 10"],
    items: { K: "mK", L: "mL", M: "mM" },
    lures: [{ K: "1 / mK", L: "1 / mL", M: "1 / mM" }],
    symbol: "m",
    ...AF("Fizik laboratuvarında sürtünmesiz hava rayı üzerindeki K, L ve M arabalarına ayrı ayrı yatay kuvvetler uygulanıyor ve arabaların ivmeleri ölçülüyor. Ölçümlerden çizilen ivme–kuvvet (a–F) grafiği şekildeki gibidir.",
      "In the physics lab, horizontal forces are applied one at a time to carts K, L and M on a frictionless air track and their accelerations are measured. The acceleration–force (a–F) graph drawn from the data is shown.",
      "Im Physiklabor werden auf einer reibungsfreien Luftkissenbahn nacheinander waagerechte Kräfte auf die Wagen K, L und M ausgeübt und ihre Beschleunigungen gemessen. Das Beschleunigung-Kraft-Diagramm (a–F) aus den Messwerten ist abgebildet."),
    // Kurgular: hava rayı arabaları (a–F), buz pistinde hokey diskleri (F–a), sürtünmesiz kabul edilen market arabaları (a–F),
    // uzay istasyonunda kutular (F–a), yarışma robotları (a–F)
    scenarios: [
      {},
      AF("Bir buz pistinde sürtünmesi önemsiz K, L ve M hokey disklerine sopayla yatay kuvvetler uygulanıyor ve disklerin ivmeleri yüksek hızlı kamerayla ölçülüyor. Bulunan kuvvet–ivme (F–a) grafiği şekildeki gibidir.",
        "On an ice rink, horizontal forces are applied with a stick to hockey pucks K, L and M, whose friction is negligible, and their accelerations are measured with a high-speed camera. The force–acceleration (F–a) graph obtained is shown.",
        "Auf einer Eisbahn werden mit dem Schläger waagerechte Kräfte auf die Pucks K, L und M ausgeübt, deren Reibung vernachlässigbar ist; ihre Beschleunigungen werden mit einer Hochgeschwindigkeitskamera gemessen. Das erhaltene Kraft-Beschleunigung-Diagramm (F–a) ist abgebildet."),
      AF("Bir market zincirinin test alanında farklı yüklerle doldurulmuş K, L ve M alışveriş arabaları kuvvet ölçerle yatay olarak çekiliyor; sürtünme önemsiz kabul ediliyor. Ölçülen ivmelerle çizilen ivme–kuvvet (a–F) grafiği şekildeki gibidir.",
        "In a supermarket chain's test area, shopping trolleys K, L and M loaded differently are pulled horizontally with a force meter; friction is taken as negligible. The acceleration–force (a–F) graph from the measured accelerations is shown.",
        "Im Testbereich einer Supermarktkette werden unterschiedlich beladene Einkaufswagen K, L und M mit einem Kraftmesser waagerecht gezogen; die Reibung wird vernachlässigt. Das Beschleunigung-Kraft-Diagramm (a–F) aus den gemessenen Beschleunigungen ist abgebildet."),
      AF("Uluslararası Uzay İstasyonunda bir astronot, ağırlıksız ortamda yüzen K, L ve M kutularını yaylı bir iticiyle farklı kuvvetlerle itiyor ve ivmeleri ölçüyor. Elde edilen kuvvet–ivme (F–a) grafiği şekildeki gibidir.",
        "On the International Space Station an astronaut pushes boxes K, L and M, floating weightlessly, with different forces using a spring pusher and measures their accelerations. The force–acceleration (F–a) graph obtained is shown.",
        "Auf der Internationalen Raumstation stößt eine Astronautin die schwerelos schwebenden Kisten K, L und M mit einem Federstößel unterschiedlich stark an und misst ihre Beschleunigungen. Das erhaltene Kraft-Beschleunigung-Diagramm (F–a) ist abgebildet."),
      AF("Bir robot yarışmasında K, L ve M robotlarının motorları düz ve kaygan bir pistte farklı itme kuvvetleri üretecek biçimde ayarlanıyor; sürtünme önemsizdir. Ölçülen ivmelerle çizilen ivme–kuvvet (a–F) grafiği şekildeki gibidir.",
        "In a robot contest the motors of robots K, L and M are set to produce different driving forces on a flat, slippery track; friction is negligible. The acceleration–force (a–F) graph from the measured accelerations is shown.",
        "Bei einem Roboterwettbewerb werden die Motoren der Roboter K, L und M auf einer ebenen, glatten Bahn auf verschiedene Antriebskräfte eingestellt; die Reibung ist vernachlässigbar. Das Beschleunigung-Kraft-Diagramm (a–F) aus den gemessenen Beschleunigungen ist abgebildet."),
    ],
    figure: (v, f) => {
      const s = f.svg(300, 264);
      const sw = v.kurgu === 2 || v.kurgu === 4;
      const ox = 46, oy = 214, u = 30, N = 6;
      const X = (t) => ox + t * u, Y = (t) => oy - t * u;
      for (let i = 1; i <= N; i++) {
        s.add(f.line(X(i), Y(0), X(i), Y(N), "grid"), f.line(X(0), Y(i), X(N), Y(i), "grid"));
        s.add(f.text(X(i), Y(0) + 13, String(i), { cls: "mut" }), f.text(X(0) - 8, Y(i), String(i), { cls: "mut", a: "end" }));
      }
      s.add(f.text(X(0) - 8, Y(0) + 10, "0", { cls: "mut", a: "end" }));
      s.add(f.arrow(X(0), Y(0) + 4, X(0), Y(N) - 18), f.arrow(X(0) - 4, Y(0), X(N) + 20, Y(0)));
      s.add(f.text(X(0) + 8, Y(N) - 28, sw ? "F (N)" : "a (m/s²)", { a: "start" }), f.text(X(N) + 6, Y(0) - 14, sw ? "a (m/s²)" : "F (N)", { a: "start" }));
      for (const L of ["K", "L", "M"]) {
        const px = sw ? v["a" + L] : v["F" + L], py = sw ? v["F" + L] : v["a" + L];
        const k = Math.min(N / px, N / py);
        const ex = px * k, ey = py * k;
        s.add(f.line(X(0), Y(0), X(ex), Y(ey), "plot"), f.dot(X(px), Y(py), 3.5));
        s.add(f.text(X(ex) + (ey >= N - 0.01 ? 0 : 10), Y(ey) - (ey >= N - 0.01 ? 10 : 0), L, { cls: "b", halo: true }));
      }
      s.add(f.text(150, 259, f.t([{ tr: "Hava rayı arabaları", en: "Air-track carts", de: "Luftkissenbahn-Wagen" }, { tr: "Buz pisti diskleri", en: "Ice-rink pucks", de: "Eisbahn-Pucks" }, { tr: "Alışveriş arabaları", en: "Shopping carts", de: "Einkaufswagen" }, { tr: "Uzay istasyonu kutuları", en: "Space-station boxes", de: "Raumstation-Kisten" }, { tr: "Yarış robotları", en: "Racing robots", de: "Rennroboter" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  const mrow = (X) => `${X}: m = {F${X}} / {a${X}} = {m${X}:2} kg`;
  QB.solve({
    "fiz9-kuvvet-ivme-kuvvet-grafik-kutle-siralama": {
      tr: ["Newton'ın 2. yasası: F = m · a, yani m = F / a. Her doğru üzerinde ızgaraya denk gelen bir nokta okunur.",
        "{if:sw == 1|F–a grafiğinde eğim F / a = m'dir: daha dik doğru daha büyük kütle demektir.|a–F grafiğinde eğim a / F = 1 / m'dir: daha dik doğru daha KÜÇÜK kütle demektir.}",
        mrow("K") + "; " + mrow("L") + "; " + mrow("M") + ".", "Kütleler büyükten küçüğe sıralanır."],
      en: ["Newton's second law: F = m · a, so m = F / a. Read a grid point on each line.",
        "{if:sw == 1|On an F–a graph the slope F / a equals m: a steeper line means a larger mass.|On an a–F graph the slope a / F equals 1 / m: a steeper line means a SMALLER mass.}",
        mrow("K") + "; " + mrow("L") + "; " + mrow("M") + ".", "Order the masses from largest to smallest."],
      de: ["Zweites Newtonsches Gesetz: F = m · a, also m = F / a. Auf jeder Geraden einen Gitterpunkt ablesen.",
        "{if:sw == 1|Im F–a-Diagramm ist die Steigung F / a = m: eine steilere Gerade bedeutet eine größere Masse.|Im a–F-Diagramm ist die Steigung a / F = 1 / m: eine steilere Gerade bedeutet eine KLEINERE Masse.}",
        mrow("K") + "; " + mrow("L") + "; " + mrow("M") + ".", "Die Massen der Größe nach ordnen."],
    },
  });
})();
