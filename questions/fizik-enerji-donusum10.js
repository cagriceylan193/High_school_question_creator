// FİZİK · Enerji biçimleri ve dönüşümleri — Maarif 2026, 10. sınıf (FİZ.10.2.3):
//   1) cihaz ve süreçlerde temel enerji dönüşümü (statements; ev, santraller, canlılar ve doğa, ulaşım, lunapark kurguları,
//      her kurgu kendi örnek havuzuyla).
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Yanlış yargılarda gösterilen dönüşüm, her örnek için elle seçilmiş açıkça yanlış iki dönüşümden biridir.
// tools/dogruluk.js bağımsız tablolarla yeniden denetler.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  const E = { tr: ["kimyasal", "elektrik", "kinetik", "ışık", "potansiyel", "ısı"], en: ["chemical", "electrical", "kinetic", "light", "potential", "thermal"], de: ["chemische", "elektrische", "kinetische", "Licht-", "potenzielle", "thermische"] };
  const ETR = ["kimyasal enerji", "elektrik enerjisi", "kinetik enerji", "ışık enerjisi", "potansiyel enerji", "ısı enerjisi"];
  // dönüşüm kodu → [kaynak, hedef] (E indeksleri)
  const CONV = [[0, 1], [1, 3], [2, 1], [3, 1], [4, 2], [1, 2], [0, 5], [3, 0], [0, 3], [0, 2]];
  const cname = (l) => CONV.map(([a, b]) => (l === "tr" ? `${ETR[a]} → ${ETR[b]}` : l === "en" ? `${E.en[a]} energy → ${E.en[b]} energy` : `${E.de[a]} Energie → ${E.de[b]} Energie`.replace("Licht- Energie", "Lichtenergie")));
  const CAT = { tr: cname("tr"), en: cname("en"), de: cname("de") };

  const kur = (P) => {
    const n = P.code.length, vars = {};
    const w1 = P.W.map((w) => w[0]).join(", "), w2 = P.W.map((w) => w[1]).join(", ");
    for (const j of [1, 2, 3]) {
      vars["e" + j] = { min: 1, max: n }; vars["s" + j] = { values: [0, 1] }; vars["o" + j] = { values: [1, 2] };
      vars["C" + j] = `pick(e${j}, ${P.code.join(", ")})`;
      vars["c" + j] = `if(s${j}, C${j}, if(o${j} == 1, pick(e${j}, ${w1}), pick(e${j}, ${w2})))`;
    }
    const st = (j) => ({
      text: T(`${sel("e" + j, P.items.tr)}: temel enerji dönüşümü ${sel("c" + j, CAT.tr)} biçimindedir.`,
        `${sel("e" + j, P.items.en)}: the main energy conversion is ${sel("c" + j, CAT.en)}.`,
        `${sel("e" + j, P.items.de)}: Die wichtigste Energieumwandlung ist ${sel("c" + j, CAT.de)}.`),
      truth: `c${j} == C${j}`,
    });
    const W = { tr: ["Yargı", "doğru", "yanlış"], en: ["Statement", "true", "false"], de: ["Aussage", "richtig", "falsch"] };
    const line = (l, j) => `${["I", "II", "III"][j - 1]}. ${sel("e" + j, P.items[l])}: ${sel("C" + j, CAT[l])}. ${W[l][0]} {if:c${j} == C${j}|${W[l][1]}|${W[l][2]}}.`;
    const first = T("Her örnekte enerjinin hangi biçimde alınıp asıl hangi biçime dönüştürüldüğü (cihazın ya da sürecin amacı) belirlenir; yan ürün olarak açığa çıkan ısı gibi enerjiler temel dönüşüm sayılmaz.",
      "For each example, decide in which form energy is taken in and into which form it is mainly converted (the purpose of the device or process); by-products such as waste heat do not count as the main conversion.",
      "Bestimme für jedes Beispiel, in welcher Form Energie aufgenommen und in welche Form sie hauptsächlich umgewandelt wird (Zweck des Geräts oder Vorgangs); Nebenprodukte wie Abwärme zählen nicht als Hauptumwandlung.");
    return {
      vars, where: ["e1 != e2", "e1 != e3", "e2 != e3"], statements: [st(1), st(2), st(3)], text: P.intro,
      steps: { tr: [first.tr, ...[1, 2, 3].map((j) => line("tr", j))], en: [first.en, ...[1, 2, 3].map((j) => line("en", j))], de: [first.de, ...[1, 2, 3].map((j) => line("de", j))] },
    };
  };

  // kodlar (1 tabanlı): 1 kim→elk, 2 elk→ışık, 3 kin→elk, 4 ışık→elk, 5 pot→kin, 6 elk→kin, 7 kim→ısı, 8 ışık→kim, 9 kim→ışık, 10 kim→kin
  const POOLS = [
    { items: {
        tr: ["Bir pilin oyuncak arabanın devresine akım vermesi", "Bir LED lambanın yanması", "Elektrikli süpürge motorunun dönmesi", "Doğal gaz ocağında gazın yanarak tencereyi ısıtması", "Dinamolu el fenerinin kolu çevrilince dinamonun akım üretmesi"],
        en: ["A battery driving a current in a toy car's circuit", "An LED lamp shining", "A vacuum cleaner's motor turning", "Natural gas burning on a hob to heat a pan", "The dynamo of a wind-up torch producing current when the handle is turned"],
        de: ["Eine Batterie treibt Strom durch den Stromkreis eines Spielzeugautos", "Eine LED-Lampe leuchtet", "Der Motor eines Staubsaugers dreht sich", "Erdgas verbrennt auf dem Herd und erhitzt einen Topf", "Der Dynamo einer Kurbeltaschenlampe erzeugt Strom, wenn die Kurbel gedreht wird"] },
      code: [1, 2, 6, 7, 3], W: [[4, 8], [4, 3], [3, 5], [4, 6], [1, 8]],
      intro: T("Bir öğrenci, evinde gözlediği olaylardaki enerji dönüşümlerini bir tabloya yazıyor. Buna göre,", "A student lists the energy conversions in things she sees at home. Accordingly,", "Eine Schülerin trägt die Energieumwandlungen bei Vorgängen in ihrer Wohnung in eine Tabelle ein. Demnach:") },
    { items: {
        tr: ["Rüzgâr türbininde dönen pervanenin jeneratörü çevirerek akım üretmesi", "Güneş panelinin akım üretmesi", "Barajda cebri borudan aşağı akan suyun hızlanması", "Termik santralin kazanında kömürün yanması", "Pompaj depolamalı santralde elektrik motorlu pompanın çalışıp suyu harekete geçirmesi"],
        en: ["A wind turbine's rotor turning a generator to produce current", "A solar panel producing current", "Water speeding up as it flows down the penstock of a dam", "Coal burning in the boiler of a thermal power station", "An electric pump in a pumped-storage plant running and setting the water in motion"],
        de: ["Der Rotor einer Windkraftanlage dreht einen Generator und erzeugt Strom", "Ein Solarmodul erzeugt Strom", "Wasser wird schneller, während es in der Druckleitung eines Staudamms hinabfließt", "Kohle verbrennt im Kessel eines Wärmekraftwerks", "Eine elektrische Pumpe in einem Pumpspeicherkraftwerk läuft und setzt das Wasser in Bewegung"] },
      code: [3, 4, 5, 7, 6], W: [[4, 7], [3, 2], [6, 4], [4, 8], [3, 4]],
      intro: T("Bir enerji fuarında farklı santrallerin çalışma ilkeleri tanıtılıyor. Buna göre,", "At an energy fair, the working principles of different power plants are presented. Accordingly,", "Auf einer Energiemesse werden die Funktionsweisen verschiedener Kraftwerke vorgestellt. Demnach:") },
    { items: {
        tr: ["Bir yaprağın fotosentez yapması", "Bir ateş böceğinin ışık saçması", "Şelaleden dökülen suyun hızlanması", "Koşan bir sporcunun kaslarının çalışması", "Kamp ateşinde odunun yanarak çevreyi ısıtması"],
        en: ["A leaf carrying out photosynthesis", "A firefly giving off light", "Water speeding up as it falls over a waterfall", "The muscles of a runner at work", "Wood burning in a campfire and warming the surroundings"],
        de: ["Ein Blatt betreibt Fotosynthese", "Ein Glühwürmchen leuchtet", "Wasser wird schneller, während es einen Wasserfall hinabstürzt", "Die Muskeln eines Läufers arbeiten", "Holz verbrennt im Lagerfeuer und wärmt die Umgebung"] },
      code: [8, 9, 5, 10, 7], W: [[2, 6], [4, 3], [8, 1], [4, 2], [4, 6]],
      intro: T("Bir doğa kampında rehber, canlılarda ve doğada gözlenen enerji dönüşümlerini anlatıyor. Buna göre,", "At a nature camp, the guide explains energy conversions seen in living things and in nature. Accordingly,", "In einem Naturcamp erklärt die Leiterin Energieumwandlungen bei Lebewesen und in der Natur. Demnach:") },
    { items: {
        tr: ["Elektrikli trenin motorunun tekerlekleri döndürmesi", "Benzinli bir otomobil motorunda yakıtın yanarak silindirdeki gazı ısıtması", "Elektrikli otomobilin yokuş aşağı inerken frenleme sırasında bataryasını doldurması", "Pedal çevrilmeden yokuş aşağı inen bisikletin hızlanması", "Uzaydaki bir uydunun güneş panellerinin akım üretmesi"],
        en: ["An electric train's motor turning the wheels", "Fuel burning in a petrol engine and heating the gas in the cylinder", "An electric car charging its battery while braking on the way downhill", "A bicycle speeding up downhill without pedalling", "A satellite's solar panels producing current in space"],
        de: ["Der Motor eines Elektrozugs dreht die Räder", "Kraftstoff verbrennt in einem Benzinmotor und erhitzt das Gas im Zylinder", "Ein Elektroauto lädt beim Bremsen bergab seine Batterie", "Ein Fahrrad wird bergab ohne Treten schneller", "Die Solarmodule eines Satelliten erzeugen im All Strom"] },
      code: [6, 7, 3, 5, 4], W: [[3, 4], [4, 2], [2, 8], [6, 1], [3, 7]],
      intro: T("Bir ulaşım teknolojileri dersinde araçlardaki enerji dönüşümleri inceleniyor. Buna göre,", "In a transport technology lesson, the energy conversions in vehicles are studied. Accordingly,", "Im Unterricht über Verkehrstechnik werden Energieumwandlungen in Fahrzeugen untersucht. Demnach:") },
    { items: {
        tr: ["Hız treninin ilk tepeden inerken hızlanması", "Giriş kapısındaki ışıklı tabelanın yanması", "Pedallı bir bisiklet-lambanın jeneratörünün akım üretmesi", "Bir fotoğraf makinesinin pilinin flaş devresine akım vermesi", "Çarpışan otomobilin elektrik motorunun tekerlekleri döndürmesi"],
        en: ["A roller-coaster car speeding up as it comes down the first hill", "The illuminated sign at the entrance shining", "The generator of a pedal-powered lamp producing current", "A camera battery driving a current in the flash circuit", "A bumper car's electric motor turning the wheels"],
        de: ["Ein Achterbahnwagen wird auf dem ersten Gefälle schneller", "Das Leuchtschild am Eingang leuchtet", "Der Generator einer Tretlampe erzeugt Strom", "Ein Kamera-Akku treibt Strom durch den Blitzstromkreis", "Der Elektromotor eines Autoscooters dreht die Räder"] },
      code: [5, 2, 3, 1, 6], W: [[6, 4], [4, 1], [1, 8], [4, 5], [3, 5]],
      intro: T("Bir lunaparkta fizik gezisine katılan öğrenciler, gördükleri enerji dönüşümlerini not ediyor. Buna göre,", "On a physics trip to a funfair, students note the energy conversions they see. Accordingly,", "Bei einem Physikausflug auf einen Jahrmarkt notieren Schüler die Energieumwandlungen, die sie sehen. Demnach:") },
  ];
  QB.add({
    id: "fiz10-enerji-donusum-cihaz-surec-yargi", subject: "fizik", topic: "enerji", grade: 9, level: 1,
    outcome: "FİZ.10.2.3", beceri: ["KB2.7"],
    ...kur(POOLS[0]),
    // Kurgular: ev, santraller, canlılar ve doğa, ulaşım, lunapark (her biri kendi örnek havuzuyla)
    scenarios: POOLS.map((P, i) => (i === 0 ? {} : kur(P))),
  });
})();
