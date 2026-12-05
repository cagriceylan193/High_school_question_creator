// FİZİK · Mıknatıslar, akım makarası ve Dünya'nın manyetik alanı — TYT (grade 10; Maarif 2026'da 11. sınıf):
//   1) yan yana üç çubuk mıknatısta itme/çekme gözlemlerinden kutup bulma (statements, şekilli),
//   2) akım makarasında (bobin) uç kutupları ve çevresindeki pusulaların yönü (statements, şekilli),
//   3) manyetik sapma açısıyla pusula okuması ↔ coğrafi yön dönüşümü (mc, şekilli).
// Her kalıp 5 kurguludur. Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır
// (MEB/ÖSYM/yayınevi sorularından alınmamıştır). tools/dogruluk.js bağımsız modellerle yeniden çözer
// (kutup ataması için tüm olasılıkları tarama, bobin için halka akımından dipol alanı, sapma için vektör döndürme).
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const R = ["I", "II", "III"];
  const NS = (k) => `{if:${k} == 1|N|S}`;

  // ---------- 1) Üç mıknatıs zinciri (FİZ.11.2.4) ----------
  // oX = 1: X mıknatısının sol ucu N. Uçlar soldan sağa 1–6. P1 = oK, P2 = 1 − oK, P3 = oL, P4 = 1 − oL, P5 = oM, P6 = 1 − oM (1 = N).
  // Verilen: kn numaralı ucun kutbu, 2–3 ve 4–5 uçları arasındaki itme/çekme. Yargılar: 3/4 ucu, 5/6 ucu, x3 ile y3 uçları yaklaştırılınca.
  const MZ = (tr, en, de) => ({ text: T(
    tr + " Şekilde {kn} numaralı ucun kutbu verilmiştir. K'nin 2 numaralı ucu ile L'nin 3 numaralı ucu birbirini {if:r1 == 1|itiyor|çekiyor}; L'nin 4 numaralı ucu ile M'nin 5 numaralı ucu birbirini {if:r2 == 1|itiyor|çekiyor}. Buna göre,",
    en + " The figure gives the pole of end {kn}. End 2 of K and end 3 of L {if:r1 == 1|repel|attract} each other; end 4 of L and end 5 of M {if:r2 == 1|repel|attract} each other. Accordingly,",
    de + " In der Abbildung ist der Pol von Ende {kn} angegeben. Ende 2 von K und Ende 3 von L {if:r1 == 1|stoßen sich ab|ziehen sich an}; Ende 4 von L und Ende 5 von M {if:r2 == 1|stoßen sich ab|ziehen sich an}. Demnach:") });
  const pole = (a) => `pick(${a}, oK, 1 - oK, oL, 1 - oL, oM, 1 - oM)`;
  QB.add({
    id: "fiz10-manyetizma-uc-miknatis-kutup-yargi", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
    outcome: "FİZ.11.2.4", beceri: ["FBAB1"],
    vars: {
      oK: [0, 1], oL: [0, 1], oM: [0, 1], kn: [1, 2],
      r1: "if((1 - oK) == oL, 1, 0)", r2: "if((1 - oL) == oM, 1, 0)",
      a1: [3, 4], n1: [0, 1], a2: [5, 6], n2: [0, 1], x3: [1, 2], y3: [5, 6], i3: [0, 1],
      p1: pole("a1"), p2: pole("a2"), px: pole("x3"), py: pole("y3"),
    },
    statements: [
      { text: T(`{a1} numaralı uç ${NS("n1")} kutbudur.`, `End {a1} is a${"{if:n1 == 1|n N|n S}"} pole.`, `Ende {a1} ist ein ${NS("n1")}-Pol.`), truth: "p1 == n1" },
      { text: T(`{a2} numaralı uç ${NS("n2")} kutbudur.`, `End {a2} is a${"{if:n2 == 1|n N|n S}"} pole.`, `Ende {a2} ist ein ${NS("n2")}-Pol.`), truth: "p2 == n2" },
      { text: T("{x3} ve {y3} numaralı uçlar birbirine yaklaştırılırsa birbirini {if:i3 == 1|iter|çeker}.", "If ends {x3} and {y3} are brought close together, they {if:i3 == 1|repel|attract} each other.", "Werden die Enden {x3} und {y3} einander genähert, {if:i3 == 1|stoßen sie sich ab|ziehen sie sich an}."),
        truth: "(px == py) == (i3 == 1)" },
    ],
    ...MZ("Bir fizik laboratuvarında K, L ve M çubuk mıknatısları şekildeki gibi aynı doğrultuda yan yana duruyor; uçları soldan sağa 1'den 6'ya numaralanmıştır.",
      "In a physics lab, bar magnets K, L and M lie side by side along one line as shown; their ends are numbered 1 to 6 from left to right.",
      "In einem Physiklabor liegen die Stabmagnete K, L und M wie abgebildet nebeneinander auf einer Linie; ihre Enden sind von links nach rechts mit 1 bis 6 nummeriert."),
    // Kurgular: laboratuvar mıknatısları, oyuncak tren vagonları, kutup işaretleri silinmiş depo mıknatısları,
    // manyetik kapı tutucuları, raydaki manyetik kızaklar
    scenarios: [
      {},
      MZ("Bir oyuncak trenin K, L ve M vagonlarının iki ucunda birer mıknatıs vardır; her vagonun iki ucundaki mıknatıslar tek bir çubuk mıknatıs gibi davranıyor. Vagonların uçları soldan sağa 1'den 6'ya numaralanmıştır.",
        "Each of the wagons K, L and M of a toy train has a magnet at both ends; the two ends of each wagon behave like a single bar magnet. The wagon ends are numbered 1 to 6 from left to right.",
        "Die Wagen K, L und M einer Spielzeugeisenbahn haben an beiden Enden Magnete; die beiden Enden jedes Wagens verhalten sich wie ein einziger Stabmagnet. Die Wagenenden sind von links nach rechts mit 1 bis 6 nummeriert."),
      MZ("Bir okulun deposunda kutup işaretlerinin boyası silinmiş K, L ve M çubuk mıknatısları bulunuyor. Bir öğrenci mıknatısları bir masanın üzerinde yan yana dizip uçlarını soldan sağa 1'den 6'ya numaralıyor.",
        "In a school storeroom, bar magnets K, L and M have lost the paint marking their poles. A student lines them up on a table and numbers their ends 1 to 6 from left to right.",
        "Im Lager einer Schule liegen die Stabmagnete K, L und M, deren Polmarkierungen abgeblättert sind. Eine Schülerin legt sie nebeneinander auf einen Tisch und nummeriert die Enden von links nach rechts mit 1 bis 6."),
      MZ("Bir marangoz atölyesinde dolap kapakları için kullanılacak K, L ve M manyetik tutucu çubukları bir rafa yan yana diziliyor; uçları soldan sağa 1'den 6'ya numaralanmıştır.",
        "In a carpenter's workshop, magnetic catch bars K, L and M for cupboard doors are laid side by side on a shelf; their ends are numbered 1 to 6 from left to right.",
        "In einer Schreinerei werden die Magnetschnäpper-Stäbe K, L und M für Schranktüren nebeneinander auf ein Regal gelegt; ihre Enden sind von links nach rechts mit 1 bis 6 nummeriert."),
      MZ("Bir bilim şenliğinde düz ve kaygan bir rayın üzerine, içlerinde birer çubuk mıknatıs bulunan K, L ve M kızakları yan yana yerleştiriliyor; kızakların uçları soldan sağa 1'den 6'ya numaralanmıştır.",
        "At a science fair, sledges K, L and M, each containing a bar magnet, are placed side by side on a straight, slippery rail; the sledge ends are numbered 1 to 6 from left to right.",
        "Auf einem Wissenschaftsfest werden die Schlitten K, L und M, in denen je ein Stabmagnet steckt, nebeneinander auf eine gerade, glatte Schiene gesetzt; die Schlittenenden sind von links nach rechts mit 1 bis 6 nummeriert."),
    ],
    figure: (v, f) => {
      const s = f.svg(310, 112);
      const w = 84, h = 28, y = 30, xs = [8, 113, 218];
      ["K", "L", "M"].forEach((X, i) => {
        const x = xs[i];
        if (v.kurgu === 2) s.add(f.rect(x, y, w, h, "obj", 6), f.circle(x + 20, y + h + 6, 6), f.circle(x + w - 20, y + h + 6, 6));
        else if (v.kurgu === 5) s.add(f.rect(x, y, w, h, "obj", 10), f.line(x - 4, y + h + 4, x + w + 4, y + h + 4, "thin"));
        else s.add(f.rect(x, y, w, h, "obj"), f.line(x + w / 2, y, x + w / 2, y + h, "thin"));
        s.add(f.text(x + w / 2, y - 12, X, { cls: "b" }));
        const ny = y + h + (v.kurgu === 2 ? 26 : 18);
        s.add(f.text(x + 9, ny, String(2 * i + 1), { cls: "mut" }), f.text(x + w - 9, ny, String(2 * i + 2), { cls: "mut" }));
      });
      const kx = v.kn === 1 ? xs[0] + 13 : xs[0] + w - 13;
      const kp = v.kn === 1 ? v.oK : 1 - v.oK;
      s.add(f.text(kx, y + h / 2, kp === 1 ? "N" : "S", { cls: "b" }));
      s.add(f.text(155, 107, f.t([{ tr: "Laboratuvar mıknatısları", en: "Lab magnets", de: "Labormagnete" }, { tr: "Oyuncak tren vagonları", en: "Toy train wagons", de: "Spielzeugzug-Wagen" }, { tr: "Depo mıknatısları", en: "Storage magnets", de: "Lagermagnete" }, { tr: "Kapı tutucuları", en: "Door catches", de: "Türhalter" }, { tr: "Manyetik kızaklar", en: "Magnetic sleds", de: "Magnetschlitten" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 2) Akım makarası: uç kutupları ve pusulalar (FİZ.11.2.6) ----------
  // Ön yüzdeki tellerde akım yukarı (u = 1) ise sağ el kuralıyla manyetik alan makaranın içinde sola doğrudur: X (sol uç) N olur.
  // Eksen üzerindeki A ve B'de alan makara içindekiyle aynı yönde, makaranın tam üstündeki C'de ters yöndedir.
  const BT = [
    T(" Şekilde makaranın önden görünen tellerindeki akımın yönü oklarla gösterilmiştir. A ve B noktaları makaranın ekseni üzerinde, C noktası makaranın orta noktasının tam üstündedir; bu noktalara küçük pusulalar konuyor. Dünya'nın manyetik alanı önemsizdir. Buna göre,",
      " The arrows show the direction of the current in the front wires of the coil. Points A and B lie on the coil's axis and point C is directly above the middle of the coil; small compasses are placed at these points. The Earth's magnetic field is negligible. Accordingly,",
      " Die Pfeile zeigen die Stromrichtung in den vorderen Windungen der Spule. Die Punkte A und B liegen auf der Spulenachse, Punkt C genau über der Spulenmitte; an diese Punkte werden kleine Kompasse gestellt. Das Erdmagnetfeld ist vernachlässigbar. Demnach:"),
    T(" Akım, makaranın ön yüzündeki sargılarda oklarla işaretlenmiştir. Pusulalar A ve B'ye (makara ekseni üzerinde, iki yanda) ve C'ye (makaranın tam ortasının üstüne) yerleştirilmiştir. Çevredeki başka mıknatıs ve Dünya'nın alanı hesaba katılmayacaktır. Bu durumda",
      " The current in the front windings of the coil is marked by arrows. Compasses are placed at A and B (on the axis, one at each side) and at C (right above the middle of the coil). Other magnets and the Earth's field are ignored. In this situation",
      " Der Strom in den vorderen Windungen der Spule ist durch Pfeile markiert. Kompasse stehen in A und B (auf der Achse, an beiden Seiten) und in C (genau über der Spulenmitte). Andere Magnete und das Erdfeld werden nicht berücksichtigt. In dieser Lage gilt:"),
    T(" Makaranın görünen ön tellerinde akım okların gösterdiği yöndedir. Küçük birer pusula, makara ekseninin iki ucundaki A ve B noktalarına, bir pusula da makara ortasının hemen üstündeki C noktasına konmuştur. Çevrede başka manyetik etki yoktur. Bu verilere göre,",
      " The current in the visible front wires of the coil flows as the arrows show. A small compass is placed at each of A and B at the two ends of the coil axis, and one at C just above the middle of the coil. There is no other magnetic influence nearby. From these data,",
      " In den sichtbaren vorderen Drähten der Spule fließt der Strom in Pfeilrichtung. Je ein kleiner Kompass steht in A und B an den beiden Enden der Spulenachse und einer in C dicht über der Spulenmitte. Andere magnetische Einflüsse gibt es nicht. Nach diesen Angaben gilt:"),
    T(" Oklar, makaranın önünden geçen tellerde akımın hangi yönde aktığını gösterir. A ile B makaranın iki yanında eksen üzerinde, C ise makaranın orta noktasının tam üzerinde bulunur ve üçüne de küçük pusula yerleştirilmiştir. Yalnız makaranın alanı etkilidir. Bu bilgilere göre,",
      " The arrows show which way the current flows in the wires passing in front of the coil. A and B lie on the axis on either side of the coil and C is exactly above its midpoint; a small compass is put at each of the three. Only the coil's own field acts. According to this,",
      " Die Pfeile zeigen, in welcher Richtung der Strom in den vorn verlaufenden Drähten der Spule fließt. A und B liegen beiderseits der Spule auf der Achse, C genau über der Mitte; an allen drei Punkten steht ein kleiner Kompass. Nur das Feld der Spule wirkt. Danach gilt:"),
    T(" Şekildeki oklar, makaranın ön tellerindeki akımın yönünü verir. Makara ekseninin uzantısında A ve B, orta noktanın dik üstünde C bulunur; her birine küçük bir pusula konulmuştur. Dünya'nın ve çevredeki cisimlerin manyetik etkisi yok sayılır. Buna göre,",
      " The arrows in the figure give the direction of the current in the front wires of the coil. A and B lie on the extension of the coil axis and C directly above the midpoint; a small compass is placed at each. The magnetic effect of the Earth and nearby objects is ignored. Given this,",
      " Die Pfeile in der Abbildung geben die Stromrichtung in den vorderen Drähten der Spule an. A und B liegen in der Verlängerung der Spulenachse, C senkrecht über dem Mittelpunkt; an jedem Punkt steht ein kleiner Kompass. Die magnetische Wirkung der Erde und naher Gegenstände wird vernachlässigt. Daraus folgt:"),
  ];
  const BB = (tr, en, de, i = 0) => ({ text: T(tr + BT[i].tr, en + BT[i].en, de + BT[i].de) });
  QB.add({
    id: "fiz10-manyetizma-bobin-kutup-pusula-yargi", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
    outcome: "FİZ.11.2.6", beceri: ["FBAB10"],
    vars: {
      u: [0, 1], mR: "1 - u",
      x1: [1, 2], n1: [0, 1], q2: [1, 2], d2: [0, 1], t3: [1, 2], d3: [0, 1],
      P1: "if(x1 == 1, u, 1 - u)", R3: "if(t3 == 1, 1 - mR, 1 - u)",
    },
    statements: [
      { text: T(`{if:x1 == 1|X|Y} ucu ${NS("n1")} kutbudur.`, `End {if:x1 == 1|X|Y} is a${"{if:n1 == 1|n N|n S}"} pole.`, `Das Ende {if:x1 == 1|X|Y} ist ein ${NS("n1")}-Pol.`), truth: "P1 == n1" },
      { text: T("{if:q2 == 1|A|B} noktasındaki pusulanın N ucu {if:d2 == 1|sağı|solu} gösterir.", "The N end of the compass at {if:q2 == 1|A|B} points to the {if:d2 == 1|right|left}.", "Der N-Pol der Kompassnadel in {if:q2 == 1|A|B} zeigt nach {if:d2 == 1|rechts|links}."), truth: "mR == d2" },
      { text: T("{if:t3 == 1|C noktasındaki pusulanın N ucu {if:d3 == 1|sağı|solu} gösterir.|Akımın yönü ters çevrilirse X ucu {if:d3 == 1|N|S} kutbu olur.}",
        "{if:t3 == 1|The N end of the compass at C points to the {if:d3 == 1|right|left}.|If the current is reversed, end X becomes a{if:d3 == 1|n N|n S} pole.}",
        "{if:t3 == 1|Der N-Pol der Kompassnadel in C zeigt nach {if:d3 == 1|rechts|links}.|Wird der Strom umgekehrt, wird das Ende X zum {if:d3 == 1|N|S}-Pol.}"), truth: "R3 == d3" },
    ],
    ...BB("Laboratuvarda bir karton boruya sarılmış telden yapılmış akım makarasının uçları X ve Y ile gösterilmiştir.",
      "In the lab, the ends of a current-carrying coil made of wire wound on a cardboard tube are labelled X and Y.",
      "Im Labor sind die Enden einer stromdurchflossenen Spule aus Draht, der auf eine Pappröhre gewickelt ist, mit X und Y bezeichnet."),
    // Kurgular: karton borulu laboratuvar makarası, hurdalıktaki elektromıknatıslı vinç, elektrikli kapı kilidi, okul zili, oyuncak manyetik tren
    scenarios: [
      {},
      BB("Bir hurdalıktaki vincin elektromıknatısı, demir çekirdeğe sarılmış bir akım makarasıdır; makaranın uçları X ve Y ile gösterilmiştir.",
        "The electromagnet of a crane in a scrapyard is a coil wound on an iron core; the ends of the coil are labelled X and Y.",
        "Der Elektromagnet eines Krans auf einem Schrottplatz ist eine auf einen Eisenkern gewickelte Spule; ihre Enden sind mit X und Y bezeichnet.", 1),
      BB("Bir binanın elektrikli kapı kilidinde, akım geçince sürgüyü çeken bir akım makarası vardır; makaranın uçları X ve Y ile gösterilmiştir.",
        "A building's electric door lock contains a coil that pulls the bolt when a current flows; the ends of the coil are labelled X and Y.",
        "Ein elektrisches Türschloss enthält eine Spule, die bei Stromfluss den Riegel anzieht; die Enden der Spule sind mit X und Y bezeichnet.", 2),
      BB("Bir okul zilinin içinde, akım geçtiğinde demir çubuğu çekerek tokmağı zile vurduran bir akım makarası bulunur; makaranın uçları X ve Y ile gösterilmiştir.",
        "Inside a school bell there is a coil that, when a current flows, pulls an iron bar so that the hammer strikes the bell; the ends of the coil are labelled X and Y.",
        "In einer Schulklingel befindet sich eine Spule, die bei Stromfluss einen Eisenstab anzieht, sodass der Klöppel gegen die Glocke schlägt; die Enden der Spule sind mit X und Y bezeichnet.", 3),
      BB("Bir bilim merkezindeki oyuncak manyetik trenin rayına yerleştirilmiş akım makaralarından biri inceleniyor; makaranın uçları X ve Y ile gösterilmiştir.",
        "One of the coils built into the track of a toy magnetic train at a science centre is examined; the ends of the coil are labelled X and Y.",
        "Eine der Spulen in der Schiene einer Spielzeug-Magnetbahn in einem Wissenschaftszentrum wird untersucht; die Enden der Spule sind mit X und Y bezeichnet.", 4),
    ],
    figure: (v, f) => {
      const s = f.svg(320, 186);
      const x0 = 104, n = 5, pitch = 24, top = 62, bot = 122, cy = (top + bot) / 2;
      if (v.kurgu === 1) s.add(f.rect(x0 - 6, top + 4, n * pitch + 18, bot - top - 8, "ghost"));
      else s.add(f.rect(x0 - 10, top + 12, n * pitch + 26, bot - top - 24, "obj"));
      for (let i = 0; i < n; i++) {
        const xa = x0 + i * pitch;
        s.add(f.dashed(xa + 12, top, xa + 24, bot));
        s.add(f.line(xa, bot, xa + 12, top, "acc"));
        if (i === 1 || i === 3) {
          const mx = xa + 6, my = cy;
          s.add(v.u === 1 ? f.arrow(mx - 3, my + 9, mx + 3, my - 9, "acc", 8) : f.arrow(mx + 3, my - 9, mx - 3, my + 9, "acc", 8));
        }
      }
      const xe = x0 + n * pitch;
      s.add(f.line(x0, bot, x0 - 14, bot + 22), f.line(xe, bot, xe + 14, bot + 22));
      s.add(f.text(x0 - 24, cy, "X", { cls: "b" }), f.text(xe + 30, cy, "Y", { cls: "b" }));
      const comp = (x, y, L) => f.circle(x, y, 11) + f.text(x, y - 21, L, { cls: "b" });
      s.add(comp(30, cy, "A"), comp(292, cy, "B"), comp(x0 + (n * pitch) / 2 + 6, 32, "C"));
      s.add(f.text(160, 181, f.t([{ tr: "Karton borulu makara", en: "Cardboard-tube coil", de: "Spule auf Pappröhre" }, { tr: "Elektromıknatıslı vinç", en: "Electromagnet crane", de: "Elektromagnet-Kran" }, { tr: "Kapı kilidi", en: "Door lock", de: "Türschloss" }, { tr: "Okul zili", en: "School bell", de: "Schulklingel" }, { tr: "Manyetik tren", en: "Maglev toy", de: "Magnetbahn" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 3) Manyetik sapma ile pusula ↔ coğrafi yön ----------
  // Kerteriz (yön açısı) kuzeyden saat yönünde ölçülür. Manyetik kuzey, coğrafi kuzeyin dd° doğusunda (w = 1) ya da batısında (w = 2).
  // q = 1: pusula okuması al → coğrafi = al + s·dd;  q = 2: haritadaki coğrafi açı al → pusula = al − s·dd  (s = +1 doğu, −1 batı).
  const SP = (tr, en, de) => ({ text: T(
    tr + " Bu bölgede manyetik sapma {dd}° {if:w == 1|doğudur: pusulanın gösterdiği manyetik kuzey, coğrafi kuzeyin {dd}° doğusundadır|batıdır: pusulanın gösterdiği manyetik kuzey, coğrafi kuzeyin {dd}° batısındadır}. Açılar kuzeyden başlayarak saat yönünde ölçülür (şekil ölçekli değildir). {if:q == 1|Pusulayla ölçülen yön, manyetik kuzeyden {al}°'dir. Hedefin coğrafi kuzeyden ölçülen yönü kaç derecedir?|Haritada hedefin yönü coğrafi kuzeyden {al}° olarak ölçülmüştür. Pusulayla gidilecekse manyetik kuzeyden kaç derecelik yön izlenmelidir?}",
    en + " Here the magnetic declination is {dd}° {if:w == 1|east: the magnetic north shown by the compass lies {dd}° east of true north|west: the magnetic north shown by the compass lies {dd}° west of true north}. Angles are measured clockwise from north (figure not to scale). {if:q == 1|The bearing measured with the compass is {al}° from magnetic north. What is the bearing of the target from true north, in degrees?|On the map the target's bearing is measured as {al}° from true north. To go there with the compass, what bearing from magnetic north must be followed, in degrees?}",
    de + " Hier beträgt die Missweisung (Deklination) {dd}° {if:w == 1|Ost: der vom Kompass angezeigte magnetische Norden liegt {dd}° östlich von geografisch Nord|West: der vom Kompass angezeigte magnetische Norden liegt {dd}° westlich von geografisch Nord}. Winkel werden von Norden aus im Uhrzeigersinn gemessen (Abbildung nicht maßstabsgetreu). {if:q == 1|Mit dem Kompass wird die Richtung {al}° gegen magnetisch Nord gemessen. Wie viel Grad beträgt die Richtung zum Ziel gegen geografisch Nord?|Auf der Karte wird die Richtung zum Ziel mit {al}° gegen geografisch Nord gemessen. Welche Richtung gegen magnetisch Nord muss man mit dem Kompass einhalten (in Grad)?}") });
  const md = (x) => `((${x}) % 360 + 360) % 360`;
  QB.add({
    id: "fiz10-manyetizma-pusula-sapma-cografi-yon", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
    vars: { dd: { values: [3, 4, 5, 6, 7, 8, 9, 11, 12] }, w: [1, 2], q: [1, 2], al: { min: 25, max: 335, step: 5 },
      s: "if(w == 1, 1, -1)", k: "if(q == 1, 1, -1)", res: md("al + k * s * dd"),
      sh: "s * max(14, dd * 1.6)", ang: md("if(q == 1, sh + al, al)") },
    where: ["ang >= 60", "ang <= 300", "abs(res - 180) > 0.5"],
    answer: "res", decimals: 0, unit: "°",
    distractors: [md("al - k * s * dd"), "al", md("al + 2 * k * s * dd"), md("al + k * s * dd + 180"), md("360 - al - k * s * dd")],
    ...SP("Bir oryantiring yarışmasında bir sporcu, haritası ve pusulasıyla bir sonraki kontrol noktasına gitmeye hazırlanıyor.",
      "In an orienteering race, a runner prepares to go to the next control point using a map and a compass.",
      "Bei einem Orientierungslauf bereitet sich eine Läuferin mit Karte und Kompass auf den Weg zum nächsten Posten vor."),
    // Kurgular: oryantiring, yelkenli tekne, dağda arama-kurtarma, jeoloji saha çalışması, izci kampı
    scenarios: [
      {},
      SP("Bir yelkenli teknenin kaptanı, haritada işaretli bir koya dümen kırmak için teknenin pusulasını kullanıyor.",
        "The skipper of a sailing boat uses the boat's compass to steer towards a cove marked on the chart.",
        "Die Skipperin eines Segelboots steuert mit dem Bordkompass eine in der Seekarte markierte Bucht an."),
      SP("Bir arama-kurtarma ekibi, sisli bir dağda kaybolan yürüyüşçülere ulaşmak için harita ve pusulayla yön belirliyor.",
        "A search-and-rescue team uses a map and compass to find the direction to hikers lost on a foggy mountain.",
        "Ein Bergrettungsteam bestimmt mit Karte und Kompass die Richtung zu Wanderern, die sich in einem nebligen Gebirge verirrt haben."),
      SP("Bir jeolog, arazide incelediği kaya katmanlarının yönünü jeolog pusulasıyla ölçüp haritaya işliyor.",
        "A geologist measures the direction of rock layers in the field with a geological compass and plots it on a map.",
        "Eine Geologin misst im Gelände mit dem Geologenkompass die Richtung von Gesteinsschichten und trägt sie in eine Karte ein."),
      SP("Bir izci kampında grup lideri, ormandaki gözetleme kulesine yürümek için pusulayla rota belirliyor.",
        "At a scout camp, the group leader plans a route with a compass to walk to the lookout tower in the forest.",
        "In einem Pfadfinderlager legt die Gruppenleiterin mit dem Kompass eine Route zum Aussichtsturm im Wald fest."),
    ],
    figure: (v, f) => {
      const s = f.svg(300, 230);
      const cx = 150, cy = 120, r = 76, rad = (a) => ((a - 90) * Math.PI) / 180;
      const P = (a, rr) => [cx + rr * Math.cos(rad(a)), cy + rr * Math.sin(rad(a))];
      const sh = (v.w === 1 ? 1 : -1) * Math.max(14, v.dd * 1.6);
      s.add(f.circle(cx, cy, r, "ghost"));
      const [gx, gy] = P(0, r + 6), [mx, my] = P(sh, r + 6);
      s.add(f.dashed(cx, cy, gx, gy), f.text(gx, gy - 14, f.t({ tr: "Coğrafi K", en: "True N", de: "geogr. N" }), { cls: "mut" }));
      s.add(f.arrow(cx, cy, mx, my, "ln", 9), f.text(mx + (sh > 0 ? 8 : -8), my + 4, f.t({ tr: "Manyetik K", en: "Magnetic N", de: "magn. N" }), { a: sh > 0 ? "start" : "end" }));
      const base = v.q === 1 ? sh : 0;
      const [tx, ty] = P(base + v.al, r - 4);
      s.add(f.arrow(cx, cy, tx, ty, "acc", 10), f.dot(cx, cy, 3));
      const [lx, ly] = P(base + v.al, r + 14);
      s.add(f.text(lx, ly, f.t({ tr: "hedef", en: "target", de: "Ziel" }), { cls: "acc", halo: true }));
      s.add(f.text(150, 225, f.t([{ tr: "Oryantiring", en: "Orienteering", de: "Orientierungslauf" }, { tr: "Yelkenli tekne", en: "Sailboat", de: "Segelboot" }, { tr: "Arama kurtarma", en: "Search and rescue", de: "Suche und Rettung" }, { tr: "Jeoloji sahası", en: "Geology field work", de: "Geologie-Feldarbeit" }, { tr: "İzci kampı", en: "Scout camp", de: "Pfadfinderlager" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz10-manyetizma-uc-miknatis-kutup-yargi": {
      tr: ["Aynı kutuplar birbirini iter, zıt kutuplar çeker; bir çubuk mıknatısın iki ucu zıt kutuptur.",
        "{kn} numaralı uç verildiğinden K'nin uçları: 1 → {if:oK == 1|N|S}, 2 → {if:oK == 1|S|N}. 2 ve 3 {if:r1 == 1|ittiği için aynı|çektiği için zıt} kutuptur: 3 → {if:oL == 1|N|S}, 4 → {if:oL == 1|S|N}.",
        "4 ve 5 {if:r2 == 1|ittiği için aynı|çektiği için zıt} kutuptur: 5 → {if:oM == 1|N|S}, 6 → {if:oM == 1|S|N}.",
        "Yargılar bu kutuplarla karşılaştırılır: I {if:p1 == n1|doğru|yanlış}, II {if:p2 == n2|doğru|yanlış}, III {if:(px == py) == (i3 == 1)|doğru|yanlış}."],
      en: ["Like poles repel, unlike poles attract; the two ends of a bar magnet are opposite poles.",
        "End {kn} is given, so K's ends are: 1 → {if:oK == 1|N|S}, 2 → {if:oK == 1|S|N}. Ends 2 and 3 {if:r1 == 1|repel, so they are like|attract, so they are unlike} poles: 3 → {if:oL == 1|N|S}, 4 → {if:oL == 1|S|N}.",
        "Ends 4 and 5 {if:r2 == 1|repel, so they are like|attract, so they are unlike} poles: 5 → {if:oM == 1|N|S}, 6 → {if:oM == 1|S|N}.",
        "Compare the statements with these poles: I {if:p1 == n1|true|false}, II {if:p2 == n2|true|false}, III {if:(px == py) == (i3 == 1)|true|false}."],
      de: ["Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an; die beiden Enden eines Stabmagneten sind entgegengesetzte Pole.",
        "Ende {kn} ist gegeben, also hat K: 1 → {if:oK == 1|N|S}, 2 → {if:oK == 1|S|N}. 2 und 3 {if:r1 == 1|stoßen sich ab, also gleichnamig|ziehen sich an, also ungleichnamig}: 3 → {if:oL == 1|N|S}, 4 → {if:oL == 1|S|N}.",
        "4 und 5 {if:r2 == 1|stoßen sich ab, also gleichnamig|ziehen sich an, also ungleichnamig}: 5 → {if:oM == 1|N|S}, 6 → {if:oM == 1|S|N}.",
        "Aussagen mit diesen Polen vergleichen: I {if:p1 == n1|richtig|falsch}, II {if:p2 == n2|richtig|falsch}, III {if:(px == py) == (i3 == 1)|richtig|falsch}."],
    },
    "fiz10-manyetizma-bobin-kutup-pusula-yargi": {
      tr: ["Sağ el kuralı: dört parmak makaradaki akım yönünde kıvrılınca başparmak makaranın içindeki manyetik alanın yönünü, yani N kutbunu gösterir.",
        "Ön tellerde akım {if:u == 1|yukarı doğru olduğundan alan makaranın içinde sola doğrudur: X ucu N, Y ucu S olur.|aşağı doğru olduğundan alan makaranın içinde sağa doğrudur: Y ucu N, X ucu S olur.}",
        "Makara dışında alan çizgileri N'den çıkıp S'ye girer: eksen üzerindeki A ve B'de alan makara içindekiyle aynı yönde ({if:mR == 1|sağa|sola}), makaranın üstündeki C'de ters yöndedir ({if:mR == 1|sola|sağa}). Pusulanın N ucu alan yönünü gösterir. Akım ters çevrilirse kutuplar yer değiştirir.",
        "I {if:P1 == n1|doğru|yanlış}, II {if:mR == d2|doğru|yanlış}, III {if:R3 == d3|doğru|yanlış}."],
      en: ["Right-hand rule: curl the fingers in the direction of the current in the coil; the thumb gives the direction of the field inside the coil, i.e. the N pole.",
        "The current in the front wires is {if:u == 1|upwards, so the field inside the coil points left: X is N and Y is S.|downwards, so the field inside the coil points right: Y is N and X is S.}",
        "Outside the coil the field lines leave N and enter S: at A and B on the axis the field has the same direction as inside ({if:mR == 1|right|left}); at C above the coil it is reversed ({if:mR == 1|left|right}). A compass's N end points along the field. Reversing the current swaps the poles.",
        "I {if:P1 == n1|true|false}, II {if:mR == d2|true|false}, III {if:R3 == d3|true|false}."],
      de: ["Rechte-Hand-Regel: Die Finger zeigen in Stromrichtung um die Spule, der Daumen gibt die Feldrichtung im Inneren an, also den N-Pol.",
        "Der Strom in den vorderen Windungen fließt {if:u == 1|nach oben, das Feld im Inneren zeigt nach links: X ist N, Y ist S.|nach unten, das Feld im Inneren zeigt nach rechts: Y ist N, X ist S.}",
        "Außerhalb verlassen die Feldlinien N und treten in S ein: in A und B auf der Achse zeigt das Feld wie im Inneren ({if:mR == 1|nach rechts|nach links}), in C über der Spule entgegengesetzt ({if:mR == 1|nach links|nach rechts}). Der N-Pol der Nadel zeigt in Feldrichtung. Bei umgekehrtem Strom tauschen die Pole.",
        "I {if:P1 == n1|richtig|falsch}, II {if:mR == d2|richtig|falsch}, III {if:R3 == d3|richtig|falsch}."],
    },
    "fiz10-manyetizma-pusula-sapma-cografi-yon": {
      tr: ["Sapma {if:w == 1|doğu|batı} olduğundan manyetik kuzey, coğrafi kuzeyden saat yönünde {if:w == 1|+{dd}°|−{dd}°} döndürülmüş doğrultudadır.",
        "{if:q == 1|Coğrafi yön = pusula okuması + (manyetik kuzeyin açısı) = {al}° {if:w == 1|+|−} {dd}°.|Pusula okuması = coğrafi yön − (manyetik kuzeyin açısı) = {al}° {if:w == 1|−|+} {dd}°.}",
        "Sonuç {res}°'dir. (İşareti ters almak ya da sapmayı hiç hesaba katmamak sık yapılan hatadır.)"],
      en: ["The declination is {if:w == 1|east|west}, so magnetic north is true north turned clockwise by {if:w == 1|+{dd}°|−{dd}°}.",
        "{if:q == 1|True bearing = compass reading + (angle of magnetic north) = {al}° {if:w == 1|+|−} {dd}°.|Compass reading = true bearing − (angle of magnetic north) = {al}° {if:w == 1|−|+} {dd}°.}",
        "The result is {res}°. (Using the wrong sign or ignoring the declination are common mistakes.)"],
      de: ["Die Missweisung ist {if:w == 1|östlich|westlich}, magnetisch Nord ist also gegenüber geografisch Nord um {if:w == 1|+{dd}°|−{dd}°} im Uhrzeigersinn gedreht.",
        "{if:q == 1|Geografische Richtung = Kompasswert + (Winkel von magnetisch Nord) = {al}° {if:w == 1|+|−} {dd}°.|Kompasswert = geografische Richtung − (Winkel von magnetisch Nord) = {al}° {if:w == 1|−|+} {dd}°.}",
        "Ergebnis: {res}°. (Ein falsches Vorzeichen oder das Weglassen der Missweisung sind häufige Fehler.)"],
    },
  });
})();
