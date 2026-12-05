// FİZİK · Optik — TYT (grade 10; renk ve gölge Maarif 2026 programında yok → _mufredat.js 0; düzlem ayna FİZ.11.3.2):
//   1) renkli ışık, filtre ve renkli cisimler: cisimlerin görünen rengi (statements; tiyatro, karanlık oda, müze, konser, deniz altı),
//   2) geniş kaynak, engel ve perde: tam gölge / yarı gölge / toplam gölge alanının değişimi (changes, şekilli),
//   3) karanlık kutu (iğne deliği kamerası): görüntü boyu, cisim boyu ya da uzaklık (mc, şekilli; kurguya göre bilinmeyen değişir),
//   4) boy aynasında kendini görme: ayak ve baş görünür mü, ayna boyu ve uzaklık (statements, şekilli).
// Her kalıp 5 kurguludur. Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır
// (MEB/ÖSYM/yayınevi sorularından alınmamıştır). tools/dogruluk.js bağımsız modellerle (renk bit maskesi, ışın kesişimi,
// yansıma noktası) yeniden çözer.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const R = ["I", "II", "III"];

  // ---------- 1) Renkli ışık ve renkli cisimler ----------
  // Renk kodu 1–8 = 1 + r + 2g + 4b: 1 siyah, 2 kırmızı, 3 yeşil, 4 sarı, 5 mavi, 6 magenta, 7 cyan, 8 beyaz.
  // Cisme gelen ışık I = L ∩ F; görünen renk S = I ∩ O (ideal filtre ve boyalar).
  const RC = { tr: ["siyah", "kırmızı", "yeşil", "sarı", "mavi", "magenta", "cyan (camgöbeği)", "beyaz"],
    en: ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"],
    de: ["schwarz", "rot", "grün", "gelb", "blau", "magenta", "cyan", "weiß"] };
    const rr = (c) => `pick(${c}, 0, 1, 0, 1, 0, 1, 0, 1)`, gg = (c) => `pick(${c}, 0, 0, 1, 1, 0, 0, 1, 1)`, bb = (c) => `pick(${c}, 0, 0, 0, 0, 1, 1, 1, 1)`;
  const AND2 = (a, b) => `1 + ${rr(a)} * ${rr(b)} + 2 * ${gg(a)} * ${gg(b)} + 4 * ${bb(a)} * ${bb(b)}`;
  const RK = (P) => {
    const vars = { ...P.lf, I: AND2("Lc", "Fc") };
    for (const j of [1, 2, 3]) {
      vars["O" + j] = { min: 2, max: 8 }; vars["s" + j] = [0, 1]; vars["o" + j] = [1, 2];
      vars["S" + j] = AND2("I", "O" + j);
      vars["w" + j] = `if(o${j} == 1, if(O${j} != S${j}, O${j}, if(I != S${j}, I, if(S${j} != 1, 1, 8))), if(I != S${j}, I, if(O${j} != S${j}, O${j}, if(S${j} != 1, 1, 8))))`;
      vars["c" + j] = `if(s${j}, S${j}, w${j})`;
    }
    const st = (j) => ({
      text: T(`Beyaz ışıkta ${sel("O" + j, RC.tr)} görünen ${P.nouns.tr[j - 1]} bu ışıkta ${sel("c" + j, RC.tr)} görünür.`,
        `The ${P.nouns.en[j - 1]} that is ${sel("O" + j, RC.en)} in white light looks ${sel("c" + j, RC.en)} in this light.`,
        `${P.nouns.de[j - 1][0]} ${P.nouns.de[j - 1][1]}, ${P.nouns.de[j - 1][2]} im weißen Licht ${sel("O" + j, RC.de)} ist, erscheint in diesem Licht ${sel("c" + j, RC.de)}.`),
      truth: `c${j} == S${j}`,
    });
    const W = { tr: ["görünür", "Yargı", "doğru", "yanlış"], en: ["looks", "The statement is", "true", "false"], de: ["erscheint", "Die Aussage ist", "richtig", "falsch"] };
    const nn = (l, j) => (l === "de" ? `${P.nouns.de[j - 1][0]} ${P.nouns.de[j - 1][1]} (${sel("O" + j, RC.de)})` : `${P.nouns[l][j - 1]} (${sel("O" + j, RC[l])})`);
    const line = (l, j) => `${R[j - 1]}. ${nn(l, j)} ${W[l][0]}: ${sel("S" + j, RC[l])}. ${W[l][1]} {if:c${j} == S${j}|${W[l][2]}|${W[l][3]}}.`;
    const first = T(`Cisme gelen ışık: ${P.inc.tr} = ${sel("I", RC.tr)}. Bir cisim yalnız kendi rengindeki ışıkları yansıtır (beyaz hepsini, siyah hiçbirini); sarı = kırmızı + yeşil, magenta = kırmızı + mavi, cyan = yeşil + mavi. Gelen ışıkta cismin yansıtabileceği bileşen yoksa cisim siyah görünür.`,
      `Light reaching the objects: ${P.inc.en} = ${sel("I", RC.en)}. An object reflects only the colours it contains (white all, black none); yellow = red + green, magenta = red + blue, cyan = green + blue. If the incoming light has no component the object can reflect, it looks black.`,
      `Licht, das die Gegenstände erreicht: ${P.inc.de} = ${sel("I", RC.de)}. Ein Gegenstand reflektiert nur die Farben, die er enthält (weiß alle, schwarz keine); gelb = rot + grün, magenta = rot + blau, cyan = grün + blau. Fehlt im Licht jeder Anteil, den er reflektieren kann, erscheint er schwarz.`);
    return {
      vars, where: ["I != 1", "O1 != O2", "O1 != O3", "O2 != O3", ...(P.where || [])], statements: [st(1), st(2), st(3)], text: P.intro,
      steps: { tr: [first.tr, ...[1, 2, 3].map((j) => line("tr", j))], en: [first.en, ...[1, 2, 3].map((j) => line("en", j))], de: [first.de, ...[1, 2, 3].map((j) => line("de", j))] },
    };
  };
  const LC = (k) => ({ tr: sel(k, RC.tr), en: sel(k, RC.en), de: sel(k, RC.de) });
  const RKP = [
    { lf: { Lc: 8, Fc: { values: [2, 3, 4, 5, 6, 7] } }, nouns: { tr: ["elbise", "şapka", "pelerin"], en: ["dress", "hat", "cloak"], de: [["Das", "Kleid", "das"], ["Der", "Hut", "der"], ["Der", "Umhang", "der"]] },
      inc: { tr: "beyaz ∩ " + LC("Fc").tr, en: "white ∩ " + LC("Fc").en, de: "weiß ∩ " + LC("Fc").de },
      intro: T(`Bir okul tiyatrosunda sahne, önüne ${LC("Fc").tr} renkli jelatin filtre takılmış beyaz bir spot ışığıyla aydınlatılıyor; salonda başka ışık yoktur. Sahnedeki oyuncuların kostümleri beyaz ışıkta görünen renkleriyle aşağıda verilmiştir. Buna göre,`,
        `In a school play the stage is lit by a white spotlight with a ${LC("Fc").en} gel filter in front of it; there is no other light in the hall. The actors' costumes are given below by the colours they have in white light. Accordingly,`,
        `Bei einer Schulaufführung wird die Bühne von einem weißen Scheinwerfer mit vorgesetzter Farbfolie (${LC("Fc").de}) beleuchtet; sonst ist es im Saal dunkel. Die Kostüme sind unten mit ihren Farben im weißen Licht angegeben. Demnach:`) },
    { lf: { Lc: { values: [2, 3, 4, 5, 6, 7] }, Fc: 8 }, nouns: { tr: ["fotoğraf kâğıdı kutusu", "makas", "önlük"], en: ["photo-paper box", "pair of scissors", "apron"], de: [["Die", "Fotopapierschachtel", "die"], ["Die", "Schere", "die"], ["Die", "Schürze", "die"]] },
      inc: { tr: LC("Lc").tr, en: LC("Lc").en, de: LC("Lc").de },
      intro: T(`Bir fotoğraf karanlık odasında tek ışık kaynağı ${LC("Lc").tr} ışık veren bir lambadır. Odadaki eşyalar beyaz ışıkta görünen renkleriyle aşağıda verilmiştir. Buna göre,`,
        `In a photographic darkroom the only light source is a lamp giving ${LC("Lc").en} light. The objects in the room are given below by the colours they have in white light. Accordingly,`,
        `In einer Dunkelkammer ist die einzige Lichtquelle eine Lampe, deren Licht ${LC("Lc").de} ist. Die Gegenstände im Raum sind unten mit ihren Farben im weißen Licht angegeben. Demnach:`) },
    { lf: { Lc: 8, Fc: { values: [2, 3, 4, 5, 6, 7] } }, nouns: { tr: ["vazo", "kumaş parçası", "seramik tabak"], en: ["vase", "piece of cloth", "ceramic plate"], de: [["Die", "Vase", "die"], ["Das", "Tuchstück", "das"], ["Der", "Keramikteller", "der"]] },
      inc: { tr: "beyaz ∩ " + LC("Fc").tr, en: "white ∩ " + LC("Fc").en, de: "weiß ∩ " + LC("Fc").de },
      intro: T(`Bir müzede eserleri korumak için vitrin, ${LC("Fc").tr} renkli bir camdan geçen beyaz LED ışığıyla aydınlatılıyor; vitrine başka ışık girmiyor. Vitrindeki eserler beyaz ışıkta görünen renkleriyle aşağıda verilmiştir. Buna göre,`,
        `To protect the exhibits, a museum display case is lit by white LED light passing through ${LC("Fc").en} glass; no other light enters the case. The exhibits are given below by their colours in white light. Accordingly,`,
        `Zum Schutz der Exponate wird eine Museumsvitrine mit weißem LED-Licht beleuchtet, das durch ein Farbglas (${LC("Fc").de}) fällt; anderes Licht gelangt nicht hinein. Die Exponate sind unten mit ihren Farben im weißen Licht angegeben. Demnach:`) },
    { lf: { Lc: { values: [4, 6, 7, 8] }, Fc: { values: [4, 6, 7] } }, nouns: { tr: ["gitar", "tişört", "bayrak"], en: ["guitar", "T-shirt", "flag"], de: [["Die", "Gitarre", "die"], ["Das", "T-Shirt", "das"], ["Die", "Fahne", "die"]] },
      inc: { tr: LC("Lc").tr + " ∩ " + LC("Fc").tr, en: LC("Lc").en + " ∩ " + LC("Fc").en, de: LC("Lc").de + " ∩ " + LC("Fc").de },
      where: ["Lc != Fc"],
      intro: T(`Bir konserde sahneyi aydınlatan tek ışık, ${LC("Lc").tr} ışık veren bir projektörden çıkıp önündeki ${LC("Fc").tr} renkli filtreden geçiyor. Sahnedeki nesneler beyaz ışıkta görünen renkleriyle aşağıda verilmiştir. Buna göre,`,
        `At a concert the only light on the stage comes from a projector giving ${LC("Lc").en} light that passes through a ${LC("Fc").en} filter in front of it. The objects on stage are given below by their colours in white light. Accordingly,`,
        `Bei einem Konzert kommt das einzige Bühnenlicht von einem Projektor, dessen Licht (${LC("Lc").de}) durch einen Farbfilter (${LC("Fc").de}) davor fällt. Die Gegenstände auf der Bühne sind unten mit ihren Farben im weißen Licht angegeben. Demnach:`) },
    { lf: { Lc: { values: [3, 5, 7] }, Fc: 8 }, nouns: { tr: ["balık", "mercan", "dalış tüpü"], en: ["fish", "coral", "diving cylinder"], de: [["Der", "Fisch", "der"], ["Die", "Koralle", "die"], ["Die", "Tauchflasche", "die"]] },
      inc: { tr: LC("Lc").tr, en: LC("Lc").en, de: LC("Lc").de },
      intro: T(`Bir dalgıç, derin suda yalnızca ${LC("Lc").tr} ışığın ulaşabildiği bir bölgede (fenerini kapatmış olarak) çevresini izliyor. Gördüğü nesneler beyaz ışıkta görünen renkleriyle aşağıda verilmiştir. Buna göre,`,
        `A diver watches the surroundings (with her torch switched off) at a depth where only ${LC("Lc").en} light reaches. The objects she sees are given below by their colours in white light. Accordingly,`,
        `Eine Taucherin beobachtet (mit ausgeschalteter Lampe) ihre Umgebung in einer Tiefe, in die nur Licht der Farbe ${LC("Lc").de} gelangt. Die Gegenstände sind unten mit ihren Farben im weißen Licht angegeben. Demnach:`) },
  ];
  QB.add({
    id: "fiz10-optik-renkli-isik-cisim-rengi-yargi", subject: "fizik", topic: "optik", grade: 10, level: 2,
    ...RK(RKP[0]),
    // Kurgular: tiyatro spotu + jelatin, karanlık oda lambası, müze vitrini, konser projektörü + filtre, deniz altı
    scenarios: RKP.map((P, i) => (i === 0 ? {} : RK(P))),
  });

  // ---------- 2) Geniş kaynak, engel, perde: gölge alanları ----------
  // Kaynak çapı Ds, engel çapı Do (Do > Ds), kaynak–engel d, kaynak–perde L (cm). Benzer üçgenler:
  // tam gölge çapı Du = Do + (Do − Ds)(L − d)/d;  dış yarı gölge çapı Dp = Do + (Do + Ds)(L − d)/d.
  const du = (Ds, Do, d, L) => `(${Do} + (${Do} - ${Ds}) * (${L} - ${d}) / ${d})`;
  const dp = (Ds, Do, d, L) => `(${Do} + (${Do} + ${Ds}) * (${L} - ${d}) / ${d})`;
  const GO = (tr, en, de) => ({ text: T(
    tr + " Kaynak ile engelin merkezleri ve perdeye dik doğru aynı doğrultudadır. {if:sc == 1|Engel perdeye doğru {dl} cm kaydırılıyor.|}{if:sc == 2|Engel kaynağa doğru {dl} cm kaydırılıyor.|}{if:sc == 3|Perde kaynaktan {dl} cm uzaklaştırılıyor.|}{if:sc == 4|Kaynak, aynı yerde duran ve çapı {Ds2} cm olan bir kaynakla değiştiriliyor.|}{if:sc == 5|Engel, aynı yerde duran ve çapı {Do2} cm olan bir engelle değiştiriliyor.|} Bu değişiklik sonucunda perdedeki tam gölgenin alanı, yarı gölgenin alanı ve toplam gölge (tam + yarı) alanı nasıl değişir?",
    en + " The centres of the source and the obstacle lie on the line perpendicular to the screen. {if:sc == 1|The obstacle is moved {dl} cm towards the screen.|}{if:sc == 2|The obstacle is moved {dl} cm towards the source.|}{if:sc == 3|The screen is moved {dl} cm further from the source.|}{if:sc == 4|The source is replaced, in the same place, by one with a diameter of {Ds2} cm.|}{if:sc == 5|The obstacle is replaced, in the same place, by one with a diameter of {Do2} cm.|} How do the area of the umbra, the area of the penumbra and the total shadow area (umbra + penumbra) on the screen change?",
    de + " Die Mittelpunkte von Quelle und Hindernis liegen auf der Senkrechten zum Schirm. {if:sc == 1|Das Hindernis wird um {dl} cm zum Schirm hin verschoben.|}{if:sc == 2|Das Hindernis wird um {dl} cm zur Quelle hin verschoben.|}{if:sc == 3|Der Schirm wird um {dl} cm weiter von der Quelle weggerückt.|}{if:sc == 4|Die Quelle wird am selben Ort durch eine mit {Ds2} cm Durchmesser ersetzt.|}{if:sc == 5|Das Hindernis wird am selben Ort durch eines mit {Do2} cm Durchmesser ersetzt.|} Wie ändern sich die Fläche des Kernschattens, die Fläche des Halbschattens und die gesamte Schattenfläche (Kern- + Halbschatten) auf dem Schirm?") });
  QB.add({
    id: "fiz10-optik-genis-kaynak-golge-alani-degisim", subject: "fizik", topic: "optik", grade: 10, level: 2,
    vars: {
      Ds: { values: [2, 4, 6] }, Do: { values: [8, 10, 12] }, d: { values: [20, 30, 40, 50] }, LL: { values: [40, 60, 80, 100] }, L: "d + LL",
      sc: { values: [1, 1, 1, 2, 3, 4, 4, 4, 5] }, dl: { values: [10, 20] },
      d2: "pick(sc, d + dl, d - dl, d, d, d)", L2: "if(sc == 3, L + dl, L)", Ds2: "if(sc == 4, Ds + 4, Ds)", Do2: "if(sc == 5, Do + 4, Do)",
      u1: du("Ds", "Do", "d", "L"), p1: dp("Ds", "Do", "d", "L"), u2: du("Ds2", "Do2", "d2", "L2"), p2: dp("Ds2", "Do2", "d2", "L2"),
    },
    where: ["d2 >= 10", "L2 - d2 >= 20"],
    changes: [
      { label: T("Tam gölge alanı", "Umbra area", "Kernschattenfläche"), before: "u1 * u1", after: "u2 * u2" },
      { label: T("Yarı gölge alanı", "Penumbra area", "Halbschattenfläche"), before: "p1 * p1 - u1 * u1", after: "p2 * p2 - u2 * u2" },
      { label: T("Toplam gölge alanı", "Total shadow area", "Gesamte Schattenfläche"), before: "p1 * p1", after: "p2 * p2" },
    ],
    ...GO("Fizik laboratuvarında çapı {Ds} cm olan yuvarlak, geniş bir ışık kaynağının önüne, kaynaktan {d} cm uzağa çapı {Do} cm olan opak bir disk konuyor. Kaynaktan {L} cm uzakta, diske paralel bir perde vardır.",
      "In the physics lab, an opaque disc of diameter {Do} cm is placed {d} cm in front of a large round light source of diameter {Ds} cm. A screen parallel to the disc stands {L} cm from the source.",
      "Im Physiklabor wird {d} cm vor einer großen runden Lichtquelle mit {Ds} cm Durchmesser eine undurchsichtige Scheibe mit {Do} cm Durchmesser aufgestellt. {L} cm von der Quelle entfernt steht ein zur Scheibe paralleler Schirm."),
    // Kurgular: laboratuvar diski, tutulma modeli, gölge tiyatrosu, masa lambası ve top, vitrin aydınlatması ve tabela
    scenarios: [
      {},
      GO("Bir planetaryumda güneş tutulması modellenirken çapı {Ds} cm olan yuvarlak bir lamba Güneş'i, ondan {d} cm uzaktaki {Do} cm çaplı bir top Ay'ı, lambadan {L} cm uzaktaki düz bir pano Dünya yüzeyini temsil ediyor.",
        "In a planetarium model of a solar eclipse, a round lamp of diameter {Ds} cm stands for the Sun, a ball of diameter {Do} cm {d} cm away from it for the Moon, and a flat board {L} cm from the lamp for the Earth's surface.",
        "In einem Planetarium-Modell einer Sonnenfinsternis stellt eine runde Lampe mit {Ds} cm Durchmesser die Sonne dar, eine {d} cm entfernte Kugel mit {Do} cm Durchmesser den Mond und eine flache Tafel {L} cm von der Lampe entfernt die Erdoberfläche."),
      GO("Bir gölge tiyatrosunda çapı {Ds} cm olan yuvarlak bir ışık panelinin önüne, panelden {d} cm uzağa {Do} cm çaplı yuvarlak bir kukla başı tutuluyor; seyircinin izlediği beyaz perde panelden {L} cm uzaktadır.",
        "In a shadow theatre, a round puppet head of diameter {Do} cm is held {d} cm in front of a round light panel of diameter {Ds} cm; the white screen the audience watches is {L} cm from the panel.",
        "In einem Schattentheater wird ein runder Puppenkopf mit {Do} cm Durchmesser {d} cm vor ein rundes Leuchtpanel mit {Ds} cm Durchmesser gehalten; die weiße Leinwand für das Publikum steht {L} cm vom Panel entfernt."),
      GO("Bir öğrencinin masa lambasının yuvarlak, yaygın ışıklı başlığının çapı {Ds} cm'dir. Lambadan {d} cm uzağa ipe asılı {Do} cm çaplı bir top konuyor; duvar lambadan {L} cm uzaktadır.",
        "The round, diffuse-light head of a student's desk lamp has a diameter of {Ds} cm. A ball of diameter {Do} cm hanging on a string is placed {d} cm from the lamp; the wall is {L} cm from the lamp.",
        "Der runde, flächig leuchtende Kopf einer Schreibtischlampe hat {Ds} cm Durchmesser. {d} cm von der Lampe entfernt hängt an einer Schnur eine Kugel mit {Do} cm Durchmesser; die Wand ist {L} cm von der Lampe entfernt."),
      GO("Bir mağaza vitrininde çapı {Ds} cm olan yuvarlak bir tavan lambasının {d} cm altına {Do} cm çaplı yuvarlak bir tabela asılmıştır; vitrin tabanı lambadan {L} cm aşağıdadır.",
        "In a shop window, a round sign of diameter {Do} cm hangs {d} cm below a round ceiling lamp of diameter {Ds} cm; the floor of the window is {L} cm below the lamp.",
        "In einem Schaufenster hängt {d} cm unter einer runden Deckenleuchte mit {Ds} cm Durchmesser ein rundes Schild mit {Do} cm Durchmesser; der Schaufensterboden liegt {L} cm unter der Leuchte."),
    ],
    figure: (v, f) => {
      const s = f.svg(320, 196);
      const k = 250 / v.L, x0 = 30, cy = 90, c = Math.min(3.5, 78 / (v.Do / 2 + ((v.Do + v.Ds) / 2) * (v.L - v.d) / v.d)), sy = (D) => D * c;
      const xs = x0, xo = x0 + v.d * k, xp = x0 + v.L * k;
      const hs = sy(v.Ds) / 2, ho = sy(v.Do) / 2;
      const hit = (y1, y2) => y1 + ((y2 - y1) * (xp - xs)) / (xo - xs);
      for (const [a, b] of [[-hs, -ho], [hs, ho], [-hs, ho], [hs, -ho]]) s.add(f.dashed(xs, cy + a, xp, cy + hit(a, b)));
      const yu = Math.max(Math.abs(hit(hs, ho)), 0), yp = Math.abs(hit(-hs, ho));
      s.add(f.line(xp, cy - yp, xp, cy + yp, "shadow"), f.line(xp, cy - yu, xp, cy + yu, "screen"));
      s.add(f.line(xp, 8, xp, 172, "thin"));
      s.add(f.rect(xs - 5, cy - hs, 5, 2 * hs, "lamp"), f.line(xo, cy - ho, xo, cy + ho, "opaque"));
      s.add(f.text(xs, cy - hs - 10, f.t({ tr: "kaynak", en: "source", de: "Quelle" }), { cls: "mut", halo: true }));
      s.add(f.text(xo, cy - ho - 10, f.t({ tr: "engel", en: "obstacle", de: "Hindernis" }), { cls: "mut", halo: true }));
      s.add(f.text(xp - 4, 12, f.t({ tr: "perde", en: "screen", de: "Schirm" }), { cls: "mut", a: "end", halo: true }));
      s.add(f.dimH(xs, xo, 160, f.n(v.d) + " cm", true));
      s.add(f.text(160, 191, f.t([{ tr: "Laboratuvar diski", en: "Lab disc", de: "Laborscheibe" }, { tr: "Tutulma modeli", en: "Eclipse model", de: "Finsternis-Modell" }, { tr: "Gölge tiyatrosu", en: "Shadow theatre", de: "Schattentheater" }, { tr: "Masa lambası", en: "Desk lamp", de: "Schreibtischlampe" }, { tr: "Vitrin aydınlatması", en: "Shop-window light", de: "Schaufensterlicht" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 3) Karanlık kutu (iğne deliği) ----------
  // Delikten geçen ışınlar benzer üçgenler oluşturur: h' / b = h / a  (h cisim boyu, a cisim–delik, b delik–ekran uzaklığı).
  const KK = (tr, en, de) => T(tr, en, de);
  QB.add({
    id: "fiz10-optik-karanlik-kutu-goruntu-boyu", subject: "fizik", topic: "optik", grade: 10, level: 2,
    vars: { h: { values: [3, 4, 5, 6, 8, 9, 10, 12] }, a: { values: [10, 12, 15, 16, 20, 24, 25, 30, 40] }, b: { values: [15, 20, 24, 25, 30, 36, 40] }, hi: "h * b / a" },
    where: ["hi >= 1.5", "hi <= 30", "a != b", "abs(100 * hi - round(100 * hi)) < 0.000001"],
    answer: "hi", decimals: 2, unit: "cm",
    distractors: ["h * a / b", "h * b / (a + b / 100) * 2", "hi / 2", "h * (b + 10) / a", "h * b / a * 10"],
    text: KK("Bir öğrenci ayakkabı kutusundan karanlık kutu yapıyor: kutunun bir yüzüne iğne deliği açıp karşı yüze yağlı kâğıt ekran yerleştiriyor. Delik ile ekran arası {b} cm'dir. Kutuyu, delikten {a} m uzakta duran {h} m boyundaki bir ağaca doğru tutuyor. Ekranda oluşan ters görüntünün boyu kaç cm'dir?",
      "A student makes a pinhole camera from a shoebox: a pinhole on one side and a greaseproof-paper screen on the opposite side, {b} cm from the hole. She points the box at a tree {h} m tall standing {a} m from the hole. How tall is the inverted image on the screen, in cm?",
      "Eine Schülerin baut aus einem Schuhkarton eine Lochkamera: ein Nadelloch auf einer Seite, ein Pergamentschirm {b} cm entfernt auf der Gegenseite. Sie richtet den Karton auf einen {h} m hohen Baum, der {a} m vom Loch entfernt steht. Wie hoch ist das umgekehrte Bild auf dem Schirm in cm?"),
    // Kurgular: ağaç → görüntü boyu; Güneş/Ay → görüntü çapı; mum alevi → görüntü; bina → uzaklık; kamera obscura oda → minare boyu
    scenarios: [
      {},
      { vars: { b: { values: [100, 120, 150, 160, 180, 200, 240, 250] }, tb: [1, 2], D: "pick(tb, 1400000, 3480)", Lk: "pick(tb, 150000000, 384000)", dm: "D * b * 10 / Lk" },
        where: ["dm > 0", "abs(100 * dm - round(100 * dm)) < 0.000001"], answer: "dm", decimals: 2, unit: "mm",
        distractors: ["dm * 10", "dm / 10", "dm * 2", "dm / 2", "D * b / Lk"],
        text: KK("{if:tb == 1|Güneş'i|Dolunayı} güvenle gözlemek için uzun bir karton borunun bir ucuna iğne deliği açılıyor, öbür ucuna beyaz bir ekran konuyor; delik ile ekran arası {b} cm'dir. {if:tb == 1|Güneş'in çapı yaklaşık 1,4 milyon km, Dünya'ya uzaklığı 150 milyon km|Ay'ın çapı yaklaşık 3480 km, Dünya'ya uzaklığı 384 000 km} kabul edildiğine göre ekranda oluşan dairesel görüntünün çapı kaç mm'dir?",
          "To observe the {if:tb == 1|Sun|full Moon} safely, a pinhole is made at one end of a long cardboard tube and a white screen is placed at the other end, {b} cm from the hole. Taking {if:tb == 1|the Sun's diameter as about 1.4 million km and its distance from the Earth as 150 million km|the Moon's diameter as about 3480 km and its distance from the Earth as 384 000 km}, what is the diameter of the round image on the screen, in mm?",
          "Um {if:tb == 1|die Sonne|den Vollmond} gefahrlos zu beobachten, wird in ein Ende einer langen Pappröhre ein Nadelloch gestochen und am anderen Ende, {b} cm entfernt, ein weißer Schirm angebracht. Mit {if:tb == 1|einem Sonnendurchmesser von etwa 1,4 Millionen km und 150 Millionen km Abstand zur Erde|einem Monddurchmesser von etwa 3480 km und 384 000 km Abstand zur Erde}: Welchen Durchmesser hat das runde Bild auf dem Schirm in mm?") },
      { vars: { h: { values: [3, 4, 5, 6] }, a: { values: [15, 20, 25, 30, 40] }, b: { values: [10, 12, 15, 18, 20] }, hi: "h * b / a" },
        where: ["hi >= 1", "a != b", "abs(100 * hi - round(100 * hi)) < 0.000001"], answer: "hi", decimals: 2, unit: "cm",
        distractors: ["h * a / b", "hi * 2", "hi / 2", "h * (b + 5) / a", "h * b / (a + b)"],
        text: KK("Karanlık bir sınıfta, iğne deliği açılmış bir karton levhanın {a} cm önüne alevi {h} cm uzunluğunda bir mum konuyor; levhanın {b} cm arkasında beyaz bir ekran vardır. Ekranda oluşan ters alev görüntüsünün boyu kaç cm'dir?",
          "In a dark classroom, a candle with a flame {h} cm tall is placed {a} cm in front of a card with a pinhole; a white screen is {b} cm behind the card. How tall is the inverted image of the flame on the screen, in cm?",
          "In einem dunklen Klassenzimmer steht eine Kerze mit {h} cm hoher Flamme {a} cm vor einer Pappe mit Nadelloch; {b} cm hinter der Pappe steht ein weißer Schirm. Wie hoch ist das umgekehrte Flammenbild auf dem Schirm in cm?") },
      { vars: { H: { values: [18, 24, 30, 36, 45] }, b: { values: [20, 24, 25, 30] }, hi: { values: [1.5, 2, 2.4, 3] }, x: "H * b / hi" },
        where: ["x >= 100", "x <= 900"], answer: "x", decimals: 0, unit: "m",
        distractors: ["x / 2", "x * 2", "H * b / hi / 10", "x + H", "x * 1.5"],
        text: KK("Bir fotoğraf kulübü üyesi, delik ile ekran arası {b} cm olan bir iğne deliği kamerasıyla {H} m yüksekliğindeki bir binanın fotoğrafını çekiyor. Ekranda binanın boyu {hi} cm görünüyor. Kamera binadan kaç metre uzaktadır?",
          "A photography-club member photographs a building {H} m tall with a pinhole camera whose hole-to-screen distance is {b} cm. The building appears {hi} cm tall on the screen. How far is the camera from the building, in metres?",
          "Ein Mitglied des Fotoclubs fotografiert ein {H} m hohes Gebäude mit einer Lochkamera, deren Abstand Loch–Schirm {b} cm beträgt. Auf dem Schirm ist das Gebäude {hi} cm hoch. Wie weit ist die Kamera vom Gebäude entfernt (in m)?") },
      { vars: { e: { values: [3, 4, 5, 6] }, x: { values: [60, 80, 100, 120, 150] }, hi: { values: [60, 75, 80, 90, 100, 120] }, H: "hi * x / (e * 100)" },
        where: ["H >= 20", "H <= 80", "abs(100 * H - round(100 * H)) < 0.000001"], answer: "H", decimals: 2, unit: "m",
        distractors: ["hi * e / x", "H * 2", "H / 2", "hi * x / e / 10", "hi / 100 * (x + e) / e * 1.5"],
        text: KK("Bir müzede, karanlık bir odanın penceresindeki küçük bir delik oda boyutunda bir kamera obscura oluşturuyor. Delikten {x} m uzaktaki bir minarenin ters görüntüsü, delikten {e} m uzaktaki karşı duvarda {hi} cm boyunda görünüyor. Minarenin boyu kaç metredir?",
          "In a museum, a small hole in the window of a dark room turns the room into a camera obscura. The inverted image of a minaret {x} m from the hole appears {hi} cm tall on the opposite wall, {e} m from the hole. How tall is the minaret, in metres?",
          "In einem Museum macht ein kleines Loch im Fenster eines dunklen Raums den Raum zur Camera obscura. Das umgekehrte Bild eines {x} m vom Loch entfernten Minaretts erscheint auf der {e} m entfernten Gegenwand {hi} cm hoch. Wie hoch ist das Minarett in Metern?") },
    ],
    figure: (v, f) => {
      const s = f.svg(320, 182);
      const cy = 78, hx = 210, sx = 300;
      s.add(f.rect(hx, 30, sx - hx, 96, "ghost"), f.line(hx, 30, hx, cy - 3), f.line(hx, cy + 3, hx, 126), f.line(sx, 30, sx, 126, "screen"));
      s.add(f.arrow(40, cy + 34, 40, cy - 40, "ln", 9), f.dashed(40, cy - 40, sx, cy + 24), f.dashed(40, cy + 34, sx, cy - 20));
      s.add(f.arrow(sx - 6, cy - 20, sx - 6, cy + 24, "acc", 7));
      s.add(f.text(40, cy - 52, f.t({ tr: "cisim", en: "object", de: "Gegenstand" }), { cls: "mut" }));
      s.add(f.text(hx, 20, f.t({ tr: "delik", en: "pinhole", de: "Loch" }), { cls: "mut" }), f.text(sx, 20, f.t({ tr: "ekran", en: "screen", de: "Schirm" }), { cls: "mut", a: "end" }));
      s.add(f.dimH(40, hx, 150, f.t({ tr: "cisim–delik", en: "object–hole", de: "Gegenstand–Loch" }), false), f.dimH(hx, sx, 150, f.t({ tr: "delik–ekran", en: "hole–screen", de: "Loch–Schirm" }), false));
      s.add(f.text(160, 177, f.t([{ tr: "Ayakkabı kutusu", en: "Shoebox", de: "Schuhkarton" }, { tr: "Güneş / Ay gözlemi", en: "Sun / Moon viewing", de: "Sonne / Mond" }, { tr: "Mum alevi", en: "Candle flame", de: "Kerzenflamme" }, { tr: "Bina fotoğrafı", en: "Building photo", de: "Gebäudefoto" }, { tr: "Camera obscura odası", en: "Camera obscura room", de: "Camera-obscura-Raum" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 4) Boy aynasında kendini görme (FİZ.11.3.2) ----------
  // Göz yüksekliği e = H − g. Ayakkabı ucu, aynada yüksekliği e/2 olan noktadan; başın tepesi (H + e)/2 noktasından yansıyarak görülür.
  // Bu yükseklikler aynaya olan uzaklığa bağlı değildir; tam görmek için gereken en kısa ayna H/2'dir.
  const BAT = [
    T(" Kişinin boyu {H} cm'dir ve gözleri başının tepesinden {g} cm aşağıdadır. Düşey duvardaki boy aynasının alt kenarı yerden {bm} cm, üst kenarı {tp} cm yüksekliktedir; kişi aynanın tam karşısında, aynadan {x} m uzakta dik duruyor. Buna göre,",
      " The person is {H} cm tall and their eyes are {g} cm below the top of the head. The full-length mirror on the vertical wall has its lower edge {bm} cm and its upper edge {tp} cm above the floor; the person stands upright directly in front of it, {x} m away. Accordingly,",
      " Die Person ist {H} cm groß, ihre Augen liegen {g} cm unter dem Scheitel. Der Spiegel an der senkrechten Wand hat seine Unterkante {bm} cm und seine Oberkante {tp} cm über dem Boden; die Person steht aufrecht genau davor, {x} m entfernt. Demnach:"),
    T(" Boyu {H} cm olan kişinin gözleri tepesinin {g} cm altındadır. Aynanın alt ucu zeminden {bm} cm, üst ucu {tp} cm yukarıdadır ve ayna duvara düşey asılmıştır. Kişi, aynanın karşısında ve ona {x} m mesafede ayakta, dik biçimde durmaktadır. Bu durumda,",
      " The person, {H} cm tall, has eyes {g} cm below the crown. The bottom end of the mirror is {bm} cm and its top end {tp} cm above the ground, and the mirror hangs vertically on the wall. The person stands upright facing the mirror at a distance of {x} m. In this case,",
      " Die {H} cm große Person hat die Augen {g} cm unter dem Scheitel. Das untere Ende des Spiegels liegt {bm} cm, das obere {tp} cm über dem Boden; der Spiegel hängt senkrecht an der Wand. Die Person steht aufrecht vor dem Spiegel in {x} m Abstand. In diesem Fall gilt:"),
    T(" Duvara dik asılan aynanın kenarları zeminden {bm} cm ile {tp} cm yüksekliktedir. Karşısında {x} m ötede dimdik duran kişinin boyu {H} cm, göz seviyesi baş tepesinden {g} cm aşağıdadır. Aynadaki görüntüyle ilgili olarak,",
      " The edges of the mirror, hung perpendicular to the floor, are {bm} cm and {tp} cm above the ground. The person standing straight {x} m in front of it is {H} cm tall, with the eye level {g} cm below the top of the head. About the image in the mirror,",
      " Die Kanten des senkrecht hängenden Spiegels liegen {bm} cm und {tp} cm über dem Boden. Die {x} m davor aufrecht stehende Person ist {H} cm groß, ihre Augenhöhe liegt {g} cm unter dem Scheitel. Zum Bild im Spiegel gilt:"),
    T(" Aynanın en alçak noktası yerden {bm} cm, en yüksek noktası {tp} cm yüksektedir; ayna düşeydir. Boyu {H} cm olan kişinin göz hizası, başının en üst noktasından {g} cm aşağıdadır ve kişi aynaya {x} m uzaklıkta, tam karşısında dik durmaktadır. Buna göre,",
      " The lowest point of the mirror is {bm} cm and its highest point {tp} cm above the floor; the mirror is vertical. The person, {H} cm tall, has the eye level {g} cm below the highest point of the head and stands upright exactly opposite the mirror, {x} m away. Accordingly,",
      " Der tiefste Punkt des Spiegels liegt {bm} cm, der höchste {tp} cm über dem Boden; der Spiegel steht senkrecht. Die {H} cm große Person hat die Augenhöhe {g} cm unter dem höchsten Punkt des Kopfes und steht aufrecht genau gegenüber, {x} m entfernt. Demnach:"),
    T(" Kişi {x} m uzaktan, aynanın tam karşısında ve dik durarak bakıyor; boyu {H} cm, göz seviyesi tepeden {g} cm aşağıdadır. Düşey aynanın yerden yüksekliği alt kenarda {bm} cm, üst kenarda {tp} cm olarak ölçülmüştür. Bu ölçülere göre,",
      " The person looks from {x} m away, exactly facing the mirror and standing upright; they are {H} cm tall with the eye level {g} cm below the top. The height of the vertical mirror above the floor was measured as {bm} cm at the lower edge and {tp} cm at the upper edge. From these measurements,",
      " Die Person schaut aus {x} m Entfernung, genau gegenüber und aufrecht stehend; sie ist {H} cm groß, die Augenhöhe liegt {g} cm unter dem Scheitel. Die Höhe des senkrechten Spiegels über dem Boden wurde mit {bm} cm an der Unterkante und {tp} cm an der Oberkante gemessen. Nach diesen Maßen gilt:"),
  ];
  const BA = (tr, en, de, i = 0) => ({ text: T(tr + BAT[i].tr, en + BAT[i].en, de + BAT[i].de) });
  QB.add({
    id: "fiz10-optik-boy-aynasi-kendini-gorme-yargi", subject: "fizik", topic: "optik", grade: 10, level: 2,
    outcome: "FİZ.11.3.2", beceri: ["FBAB9"],
    vars: {
      H: { min: 156, max: 190, step: 2 }, g: { values: [8, 10, 12] }, e: "H - g",
      fb: [0, 1], ft: [0, 1], db: { values: [4, 6, 8] }, dt: { values: [4, 6, 8] },
      bm: "e / 2 + if(fb, -db, db)", tp: "H - g / 2 + if(ft, dt, -dt)", x: { values: [1, 1.5, 2, 2.5, 3] },
      c1: [0, 1], c2: [0, 1], t3: { min: 1, max: 6 }, T3: "pick(t3, 0, 1, 1, 0, 1, 0)",
    },
    statements: [
      { text: T("Kişi ayakkabılarının ucunu aynada {if:c1 == 1|görebilir|göremez}.", "The person {if:c1 == 1|can|cannot} see the tips of their shoes in the mirror.", "Die Person {if:c1 == 1|kann|kann nicht} die Schuhspitzen im Spiegel sehen."), truth: "(fb == 1) == (c1 == 1)" },
      { text: T("Kişi başının tepesini aynada {if:c2 == 1|görebilir|göremez}.", "The person {if:c2 == 1|can|cannot} see the top of their head in the mirror.", "Die Person {if:c2 == 1|kann|kann nicht} den Scheitel im Spiegel sehen."), truth: "(ft == 1) == (c2 == 1)" },
      { text: T("{if:t3 == 1|Kişi aynaya yaklaşırsa kendisinin daha büyük bir bölümünü görür.|}{if:t3 == 2|Kişi aynadan uzaklaşsa da aynada görebildiği bölüm değişmez.|}{if:t3 == 3|Bu kişinin kendini tam görebilmesi için aynanın boyu en az {=H/2} cm olmalıdır.|}{if:t3 == 4|Bu kişinin kendini tam görebilmesi için aynanın boyu en az {H} cm olmalıdır.|}{if:t3 == 5|Ayakkabılarının ucunu görebilmesi için aynanın alt kenarı yerden en fazla {=e/2} cm yükseklikte olmalıdır.|}{if:t3 == 6|Ayakkabılarının ucunu görebilmesi için aynanın alt kenarı yerden en fazla {=H/2} cm yükseklikte olmalıdır.|}",
        "{if:t3 == 1|If the person moves closer to the mirror, they see a larger part of themselves.|}{if:t3 == 2|Even if the person moves away from the mirror, the part they can see does not change.|}{if:t3 == 3|For this person to see themselves completely, the mirror must be at least {=H/2} cm long.|}{if:t3 == 4|For this person to see themselves completely, the mirror must be at least {H} cm long.|}{if:t3 == 5|To see the tips of the shoes, the lower edge of the mirror must be at most {=e/2} cm above the floor.|}{if:t3 == 6|To see the tips of the shoes, the lower edge of the mirror must be at most {=H/2} cm above the floor.|}",
        "{if:t3 == 1|Geht die Person näher an den Spiegel, sieht sie einen größeren Teil von sich.|}{if:t3 == 2|Auch wenn sich die Person vom Spiegel entfernt, ändert sich der sichtbare Teil nicht.|}{if:t3 == 3|Damit sich diese Person ganz sieht, muss der Spiegel mindestens {=H/2} cm lang sein.|}{if:t3 == 4|Damit sich diese Person ganz sieht, muss der Spiegel mindestens {H} cm lang sein.|}{if:t3 == 5|Um die Schuhspitzen zu sehen, darf die Unterkante des Spiegels höchstens {=e/2} cm über dem Boden liegen.|}{if:t3 == 6|Um die Schuhspitzen zu sehen, darf die Unterkante des Spiegels höchstens {=H/2} cm über dem Boden liegen.|}"),
        truth: "T3 == 1" },
    ],
    ...BA("Bir giyim mağazasının deneme kabininde bir müşteri, kıyafetini boy aynasında inceliyor.",
      "In the fitting room of a clothes shop, a customer looks at an outfit in a full-length mirror.",
      "In der Umkleidekabine eines Bekleidungsgeschäfts betrachtet eine Kundin ihr Outfit in einem Ganzkörperspiegel."),
    // Kurgular: deneme kabini, spor salonu, dans stüdyosu, okul koridoru, otel odası
    scenarios: [
      {},
      BA("Bir spor salonunda bir sporcu, hareketlerinin duruşunu duvardaki boy aynasında kontrol ediyor.", "In a gym, an athlete checks their posture in the full-length mirror on the wall.", "In einem Fitnessstudio kontrolliert eine Sportlerin ihre Haltung im Ganzkörperspiegel an der Wand.", 1),
      BA("Bir dans stüdyosunda bir dansçı, dönüşe başlamadan önce duruşunu aynada inceliyor.", "In a dance studio, a dancer studies their stance in the mirror before starting a turn.", "In einem Tanzstudio betrachtet ein Tänzer vor einer Drehung seine Haltung im Spiegel.", 2),
      BA("Okul koridoruna yeni bir boy aynası asılıyor; bir öğrenci ayna yerleştirildikten sonra karşısına geçip kendine bakıyor.", "A new full-length mirror is hung in the school corridor; a student stands in front of it and looks at themselves.", "Im Schulflur wird ein neuer Ganzkörperspiegel aufgehängt; ein Schüler stellt sich davor und betrachtet sich.", 3),
      BA("Bir otel odasında dolap kapağına yapıştırılmış bir boy aynası vardır; bir misafir aynanın karşısına geçiyor.", "In a hotel room, a full-length mirror is fixed to the wardrobe door; a guest stands in front of it.", "In einem Hotelzimmer ist ein Ganzkörperspiegel an der Schranktür befestigt; ein Gast stellt sich davor.", 4),
    ],
    figure: (v, f) => {
      const s = f.svg(320, 216);
      const k = 160 / 200, fl = 186, xm = 250, xp = 250 - Math.min(v.x, 3) * 50, Y = (h) => fl - h * k;
      s.add(f.ground(10, 300, fl), f.line(xm + 3, 8, xm + 3, fl, "thin"), f.line(xm, Y(v.bm), xm, Y(v.tp), "mirror"));
      const top = Y(v.H), eye = Y(v.e), neck = top + 22 * k * 1.25, hip = Y(v.H * 0.52);
      s.add(f.circle(xp, top + 10, 10), f.dot(xp + 5, eye, 2));
      s.add(f.line(xp, top + 20, xp, hip), f.line(xp, hip, xp - 9, fl), f.line(xp, hip, xp + 9, fl), f.line(xp, neck + 8, xp - 12, hip - 6), f.line(xp, neck + 8, xp + 12, hip - 6));
      s.add(f.line(xm, Y(v.bm), xm + 8, Y(v.bm), "thin"), f.text(xm + 11, Y(v.bm), f.n(v.bm) + " cm", { cls: "mut", a: "start" }));
      s.add(f.line(xm, Y(v.tp), xm + 8, Y(v.tp), "thin"), f.text(xm + 11, Y(v.tp), f.n(v.tp) + " cm", { cls: "mut", a: "start" }));
      s.add(f.text(160, 211, f.t([{ tr: "Deneme kabini", en: "Fitting room", de: "Umkleidekabine" }, { tr: "Spor salonu", en: "Gym", de: "Sporthalle" }, { tr: "Dans stüdyosu", en: "Dance studio", de: "Tanzstudio" }, { tr: "Okul koridoru", en: "School corridor", de: "Schulflur" }, { tr: "Otel odası", en: "Hotel room", de: "Hotelzimmer" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz10-optik-genis-kaynak-golge-alani-degisim": {
      tr: ["Benzer üçgenlerle tam gölge çapı D<sub>t</sub> = D<sub>e</sub> + (D<sub>e</sub> − D<sub>k</sub>)·(L − d)/d, yarı gölgenin dış çapı D<sub>y</sub> = D<sub>e</sub> + (D<sub>e</sub> + D<sub>k</sub>)·(L − d)/d (k: kaynak, e: engel, d: kaynak–engel, L: kaynak–perde).",
        "Önce: D<sub>t</sub> = {u1:2} cm, D<sub>y</sub> = {p1:2} cm. Sonra: D<sub>t</sub> = {u2:2} cm, D<sub>y</sub> = {p2:2} cm.",
        "Alanlar çapların karesiyle orantılıdır: tam gölge ∝ D<sub>t</sub>², yarı gölge ∝ D<sub>y</sub>² − D<sub>t</sub>², toplam ∝ D<sub>y</sub>². Değerler karşılaştırılarak her alanın artıp azaldığı bulunur."],
      en: ["By similar triangles the umbra diameter is D<sub>u</sub> = D<sub>o</sub> + (D<sub>o</sub> − D<sub>s</sub>)·(L − d)/d and the outer penumbra diameter D<sub>p</sub> = D<sub>o</sub> + (D<sub>o</sub> + D<sub>s</sub>)·(L − d)/d (s: source, o: obstacle, d: source–obstacle, L: source–screen).",
        "Before: D<sub>u</sub> = {u1:2} cm, D<sub>p</sub> = {p1:2} cm. After: D<sub>u</sub> = {u2:2} cm, D<sub>p</sub> = {p2:2} cm.",
        "Areas scale with the square of the diameters: umbra ∝ D<sub>u</sub>², penumbra ∝ D<sub>p</sub>² − D<sub>u</sub>², total ∝ D<sub>p</sub>². Compare the values to see which areas increase or decrease."],
      de: ["Mit ähnlichen Dreiecken: Kernschattendurchmesser D<sub>K</sub> = D<sub>H</sub> + (D<sub>H</sub> − D<sub>Q</sub>)·(L − d)/d, äußerer Halbschattendurchmesser D<sub>A</sub> = D<sub>H</sub> + (D<sub>H</sub> + D<sub>Q</sub>)·(L − d)/d (Q: Quelle, H: Hindernis, d: Quelle–Hindernis, L: Quelle–Schirm).",
        "Vorher: D<sub>K</sub> = {u1:2} cm, D<sub>A</sub> = {p1:2} cm. Nachher: D<sub>K</sub> = {u2:2} cm, D<sub>A</sub> = {p2:2} cm.",
        "Flächen wachsen mit dem Quadrat der Durchmesser: Kernschatten ∝ D<sub>K</sub>², Halbschatten ∝ D<sub>A</sub>² − D<sub>K</sub>², gesamt ∝ D<sub>A</sub>². Die Werte vergleichen."],
    },
    "fiz10-optik-karanlik-kutu-goruntu-boyu": {
      tr: ["Işık doğrusal yayıldığından cismin uçlarından delikten geçen ışınlar iki benzer üçgen oluşturur: görüntü boyu / delik–ekran uzaklığı = cisim boyu / cisim–delik uzaklığı.",
        "Birimleri eşitleyip bilinmeyen bu orantıdan bulunur (görüntü terstir).",
        "{if:kurgu == 1|h' = {h} m · {b} cm / {a} m = {hi:1} cm.|}{if:kurgu == 2|d = {D} km · {b} cm / {Lk} km = {dm:1} mm.|}{if:kurgu == 3|h' = {h} cm · {b} cm / {a} cm = {hi:1} cm.|}{if:kurgu == 4|x = {H} m · {b} cm / {hi} cm = {x:0} m.|}{if:kurgu == 5|H = {hi} cm · {x} m / {e} m = {H:1} m.|}"],
      en: ["Light travels in straight lines, so rays from the ends of the object through the hole form two similar triangles: image size / hole–screen distance = object size / object–hole distance.",
        "Make the units consistent and solve the proportion for the unknown (the image is inverted).",
        "{if:kurgu == 1|h' = {h} m · {b} cm / {a} m = {hi:1} cm.|}{if:kurgu == 2|d = {D} km · {b} cm / {Lk} km = {dm:1} mm.|}{if:kurgu == 3|h' = {h} cm · {b} cm / {a} cm = {hi:1} cm.|}{if:kurgu == 4|x = {H} m · {b} cm / {hi} cm = {x:0} m.|}{if:kurgu == 5|H = {hi} cm · {x} m / {e} m = {H:1} m.|}"],
      de: ["Licht breitet sich geradlinig aus; die Strahlen von den Enden des Gegenstands durch das Loch bilden zwei ähnliche Dreiecke: Bildgröße / Abstand Loch–Schirm = Gegenstandsgröße / Abstand Gegenstand–Loch.",
        "Einheiten angleichen und die Unbekannte aus dem Verhältnis bestimmen (das Bild steht auf dem Kopf).",
        "{if:kurgu == 1|h' = {h} m · {b} cm / {a} m = {hi:1} cm.|}{if:kurgu == 2|d = {D} km · {b} cm / {Lk} km = {dm:1} mm.|}{if:kurgu == 3|h' = {h} cm · {b} cm / {a} cm = {hi:1} cm.|}{if:kurgu == 4|x = {H} m · {b} cm / {hi} cm = {x:0} m.|}{if:kurgu == 5|H = {hi} cm · {x} m / {e} m = {H:1} m.|}"],
    },
    "fiz10-optik-boy-aynasi-kendini-gorme-yargi": {
      tr: ["Düzlem aynada ayakkabı ucundan gelen ışın, aynada göz yüksekliğinin yarısında ({=e/2} cm) yansıyarak göze ulaşır; başın tepesinden gelen ışın ise göz ile tepenin ortasında ({=H-g/2} cm) yansır. Bu yükseklikler aynaya olan uzaklığa bağlı değildir.",
        "I. Alt kenar {bm} cm; {if:fb == 1|{=e/2} cm'nin altında: ayakkabı ucu görülür.|{=e/2} cm'nin üstünde: ayakkabı ucu görülmez.} II. Üst kenar {tp} cm; {if:ft == 1|{=H-g/2} cm'nin üstünde: baş görülür.|{=H-g/2} cm'nin altında: baş görülmez.}",
        "III. Uzaklık görülen bölümü değiştirmez; tam görmek için gereken en kısa ayna boyu (H + e)/2 − e/2 = H/2 = {=H/2} cm, alt kenar en fazla e/2 = {=e/2} cm yükseklikte olmalıdır. Yargı {if:T3 == 1|doğru|yanlış}."],
      en: ["In a plane mirror, the ray from the shoe tips reaches the eye after reflecting at half the eye height ({=e/2} cm); the ray from the top of the head reflects halfway between the eyes and the top ({=H-g/2} cm). These heights do not depend on the distance to the mirror.",
        "I. Lower edge {bm} cm: {if:fb == 1|below {=e/2} cm, so the shoe tips are seen.|above {=e/2} cm, so the shoe tips are not seen.} II. Upper edge {tp} cm: {if:ft == 1|above {=H-g/2} cm, so the top of the head is seen.|below {=H-g/2} cm, so the top of the head is not seen.}",
        "III. Distance does not change the visible part; the shortest mirror needed is (H + e)/2 − e/2 = H/2 = {=H/2} cm, with its lower edge at most e/2 = {=e/2} cm above the floor. The statement is {if:T3 == 1|true|false}."],
      de: ["Im ebenen Spiegel wird der Strahl von den Schuhspitzen auf halber Augenhöhe ({=e/2} cm) reflektiert; der Strahl vom Scheitel in der Mitte zwischen Augen und Scheitel ({=H-g/2} cm). Diese Höhen hängen nicht vom Abstand zum Spiegel ab.",
        "I. Unterkante {bm} cm: {if:fb == 1|unter {=e/2} cm, die Schuhspitzen sind sichtbar.|über {=e/2} cm, die Schuhspitzen sind nicht sichtbar.} II. Oberkante {tp} cm: {if:ft == 1|über {=H-g/2} cm, der Scheitel ist sichtbar.|unter {=H-g/2} cm, der Scheitel ist nicht sichtbar.}",
        "III. Der Abstand ändert den sichtbaren Teil nicht; der kürzeste nötige Spiegel ist (H + e)/2 − e/2 = H/2 = {=H/2} cm, die Unterkante höchstens e/2 = {=e/2} cm hoch. Die Aussage ist {if:T3 == 1|richtig|falsch}."],
    },
  });
})();
