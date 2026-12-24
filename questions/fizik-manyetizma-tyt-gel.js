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
      const [lx, ly] = P(base + v.al, r + 14 + (f.dimHalo ? 14 * Math.abs(Math.cos(rad(base + v.al))) : 0));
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

  // ---------- ISKELET fiz10-manyetizma-tel-denge-zor (aile-19, Muzaffer-A19): düzgün manyetik alanda akımlı çubuğun dengesi (kuvvet + denge, iki adım) ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    // Düzgün alan simgeleri (×, içeri): xs sütunları, ys satırları
    const alan = (f, xs, ys) => { let g = ""; for (const y of ys) for (const x of xs) g += f.text(x, y, "×", { cls: "mut" }); return g; };
    const seq = (a, b, st) => { const o = []; for (let x = a; x <= b; x += st) o.push(x); return o; };
    QB.add({
      id: "fiz10-manyetizma-tel-denge-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      aile: "manyetizma-tel-denge", unit: "A", decimals: 2,
      scenarios: [
        { // k1 iki ipe asılı çubuk, düşey alan, ipler 45° sapar → akım
          vars: { s: S, m: "pick(s, 20, 30, 40, 50, 60)", L: "pick(s, 0.5, 0.4, 0.5, 0.25, 0.5)", B: "pick(s, 0.2, 0.25, 0.4, 0.2, 0.3)", I: "m / 1000 * 10 / (B * L)", d1: "I * sin(45)", d2: "I * sqrt(2)", d3: "I * 2", d4: "m / 1000 * 10 / B" },
          where: [isInt("I", 2), ...dist(["I", "d1", "d2", "d3", "d4"], 2)],
          answer: "I", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 170), P = [120, 22], len = 96, R = [P[0] + len * Math.sin(Math.PI / 4), P[1] + len * Math.cos(Math.PI / 4)];
            s.add(f.line(80, P[1], 170, P[1], "ln thick"), f.line(P[0], P[1], P[0], 140, "dash"), f.line(P[0], P[1], R[0], R[1], "ln"), f.dikTel(R[0], R[1], false), f.arrow(R[0] + 12, R[1], R[0] + 62, R[1], "acc"),
              f.text(R[0] + 56, R[1] - 16, FC(f, "manyetik kuvvet", "magnetic force", "Magnetkraft"), { size: 11, cls: "mut" }), f.text(P[0] + 20, P[1] + 56, "45°", { size: 12 }), f.arrow(236, 150, 236, 108, "ln"), f.arrow(262, 150, 262, 108, "ln"),
              f.text(249, 162, "B = " + f.$("B") + " T", { size: 12 }), f.text(40, 70, FC(f, "çubuk: ", "rod: ", "Stab: ") + f.$("m") + " g", { a: "start", size: 11, cls: "mut" }), f.text(40, 88, "L = " + f.$("L") + " m", { a: "start", size: 11, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} g ve boyu L = {L} m olan düz bir iletken çubuk, ince yalıtkan iplerle yatay olarak asılmıştır. Çubuk, düşey yukarı yönlü B = {B} T'lık düzgün bir manyetik alan içindedir. Çubuktan sayfadan içeri doğru bir akım geçirildiğinde iplerin düşeyle yaptığı açı 45° oluyor ve denge kuruluyor. Çubuktaki akım kaç A'dir? (g = 10 m/s²; tan 45° = 1; ipler kütlesizdir.)",
            "A straight conducting rod of mass {m} g and length L = {L} m hangs horizontally on thin insulating strings. It is in a uniform magnetic field of B = {B} T pointing vertically upwards. When a current flows through the rod into the page, the strings make an angle of 45° with the vertical and equilibrium is reached. What is the current in the rod, in A? (g = 10 m/s²; tan 45° = 1; the strings are massless.)",
            "Ein gerader Leiterstab der Masse {m} g und der Länge L = {L} m hängt waagerecht an dünnen isolierenden Fäden. Er befindet sich in einem homogenen Magnetfeld von B = {B} T, das senkrecht nach oben zeigt. Fließt ein Strom in die Zeichenebene hinein durch den Stab, bilden die Fäden einen Winkel von 45° mit der Senkrechten und es stellt sich Gleichgewicht ein. Wie groß ist der Strom im Stab, in A? (g = 10 m/s²; tan 45° = 1; die Fäden sind masselos.)")),
          steps: X((w) => [
            w("Denge: gerilme düşey bileşeni ağırlığı, yatay bileşeni manyetik kuvveti dengeler; tan 45° = F / (m·g) = 1 ⇒ F = m·g = {=m/1000*10:3} N.", "Equilibrium: the vertical component of the tension balances the weight and the horizontal component balances the magnetic force; tan 45° = F / (m·g) = 1 ⇒ F = m·g = {=m/1000*10:3} N.", "Gleichgewicht: Die senkrechte Komponente der Fadenkraft hält das Gewicht, die waagerechte die Magnetkraft; tan 45° = F / (m·g) = 1 ⇒ F = m·g = {=m/1000*10:3} N."),
            w("F = B·I·L ⇒ I = F / (B·L) = {=m/1000*10:3} / ({B} · {L}) = {=m/1000*10/(B*L):2} A.", "F = B·I·L ⇒ I = F / (B·L) = {=m/1000*10:3} / ({B} · {L}) = {=m/1000*10/(B*L):2} A.", "F = B·I·L ⇒ I = F / (B·L) = {=m/1000*10:3} / ({B} · {L}) = {=m/1000*10/(B*L):2} A."),
          ]),
        },
        { // k2 yatay raylar, sürtünme: kaymaya başlamak için en az akım (üstten görünüş)
          vars: { s: S, m: "pick(s, 100, 200, 50, 150, 100)", mu: "pick(s, 0.2, 0.25, 0.4, 0.2, 0.3)", B: "pick(s, 0.1, 0.2, 0.2, 0.1, 0.1)", L: "pick(s, 0.5, 0.4, 0.5, 0.5, 0.5)", I: "mu * m / 1000 * 10 / (B * L)", d1: "m / 1000 * 10 / (B * L)", d2: "mu * m / 1000 * 10 / B", d3: "mu * m / 1000 * 10 * L / B", d4: "(1 + mu) * m / 1000 * 10 / (B * L)" },
          where: [isInt("I", 2), ...dist(["I", "d1", "d2", "d3", "d4"], 2)],
          answer: "I", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 160);
            s.add(f.rect(40, 36, 210, 90, "ghost"), alan(f, seq(52, 232, 20), [48, 68, 112]), f.line(30, 36, 262, 36, "ln thick"), f.line(30, 126, 262, 126, "ln thick"), f.line(145, 36, 145, 126, "ln thick"), f.arrow(145, 104, 145, 72, "acc"), f.text(158, 90, "I", { a: "start", size: 12 }),
              f.dimV(274, 36, 126, "L = " + f.$("L") + " m", false, true), f.text(40, 20, FC(f, "üstten görünüş, B sayfaya dik (içe)", "top view, B into the page", "Draufsicht, B in die Seite"), { a: "start", size: 11, cls: "mut" }), f.text(40, 148, "μ = " + f.$("mu") + ",  m = " + f.$("m") + " g", { a: "start", size: 11, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Birbirine paralel iki yatay iletken ray, aralarındaki çubukla birlikte düzgün ve düşey B = {B} T'lık bir manyetik alan içindedir (şekil: üstten görünüş). Ray aralığı (çubuğun boyu) L = {L} m, çubuğun kütlesi {m} g, çubuk–ray arasındaki statik sürtünme katsayısı μ = {mu} olarak veriliyor. Çubuk ray boyunca kaymaya başlayana kadar akım artırılıyor. Çubuğun kaymaya başlaması için gereken en küçük akım kaç A'dir? (g = 10 m/s²)",
            "Two parallel horizontal conducting rails and the rod between them are in a uniform vertical magnetic field of B = {B} T (figure: top view). The distance between the rails (the length of the rod) is L = {L} m, the rod has a mass of {m} g and the coefficient of static friction between rod and rails is μ = {mu}. The current is increased until the rod starts to slide along the rails. What is the smallest current, in A, at which the rod starts to slide? (g = 10 m/s²)",
            "Zwei parallele waagerechte Leiterschienen und der Stab dazwischen befinden sich in einem homogenen senkrechten Magnetfeld von B = {B} T (Abbildung: Draufsicht). Der Schienenabstand (die Länge des Stabs) beträgt L = {L} m, der Stab hat eine Masse von {m} g und die Haftreibungszahl zwischen Stab und Schienen ist μ = {mu}. Der Strom wird erhöht, bis der Stab auf den Schienen zu rutschen beginnt. Bei welchem kleinsten Strom, in A, beginnt der Stab zu rutschen? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kayma sınırında manyetik kuvvet en büyük statik sürtünmeye eşittir: f = μ·m·g = {mu} · {=m/1000*10:3} = {=mu*m/1000*10:3} N.", "At the point of sliding the magnetic force equals the maximum static friction: f = μ·m·g = {mu} · {=m/1000*10:3} = {=mu*m/1000*10:3} N.", "An der Rutschgrenze ist die Magnetkraft gleich der maximalen Haftreibung: f = μ·m·g = {mu} · {=m/1000*10:3} = {=mu*m/1000*10:3} N."),
            w("B·I·L = f ⇒ I = {=mu*m/1000*10:3} / ({B} · {L}) = {=mu*m/1000*10/(B*L):2} A.", "B·I·L = f ⇒ I = {=mu*m/1000*10:3} / ({B} · {L}) = {=mu*m/1000*10/(B*L):2} A.", "B·I·L = f ⇒ I = {=mu*m/1000*10:3} / ({B} · {L}) = {=mu*m/1000*10/(B*L):2} A."),
          ]),
        },
        { // k3 eğik düzlem: B düzleme dik, kuvvet eğim boyunca → m g sinα = B I L
          vars: { s: S, m: "pick(s, 100, 200, 50, 150, 100)", B: "pick(s, 0.5, 0.4, 0.25, 0.3, 0.2)", L: "pick(s, 0.4, 0.5, 0.5, 0.5, 0.5)", I: "m / 1000 * 10 * sin(30) / (B * L)", d1: "m / 1000 * 10 / (B * L)", d2: "m / 1000 * 10 * cos(30) / (B * L)", d3: "I / 2", d4: "m / 1000 * 10 / B" },
          unit: "A", decimals: 1,
          where: [isInt("I", 1), ...dist(["I", "d1", "d2", "d3", "d4"], 1)],
          answer: "I", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 178), a = Math.PI / 6, x0 = 36, x1 = 270, yb = 148, yt = yb - (x1 - x0) * Math.tan(a), t = 120, px = x0 + t * Math.cos(a), py = yb - t * Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a);
            s.add(f.poly([[x0, yb], [x1, yb], [x1, yt]], "ghost"), f.line(x0, yb, x1, yt, "ln thick"), f.ground(x0 - 6, x1 + 6, yb), f.dikTel(px + 13 * nx, py + 13 * ny, false));
            for (const q of [40, 200]) { const bx = x0 + q * Math.cos(a), by = yb - q * Math.sin(a); s.add(f.arrow(bx, by, bx + 46 * nx, by + 46 * ny, "ln", 7)); }
            s.add(f.text(40, 84, "B = " + f.$("B") + " T", { size: 12, halo: true }), f.text(x0 + 52, yb - 8, "30°", { size: 12 }), f.text(190, 168, FC(f, "çubuk: ", "rod: ", "Stab: ") + f.$("m") + " g, L = " + f.$("L") + " m", { size: 11, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Eğim açısı 30° olan sürtünmesiz bir eğik düzlemin üzerinde, kütlesi {m} g ve boyu L = {L} m olan iletken bir çubuk, sayfa düzlemine dik olarak yatay durmaktadır. Düzgün B = {B} T'lık manyetik alan, eğik düzleme diktir (şekil). Çubuktan sayfadan içeri doğru akım geçirildiğinde çubuk eğik düzlem üzerinde yukarı doğru kuvvet görerek dengede kalıyor. Çubuktan geçen akım kaç A'dir? (g = 10 m/s²; sin 30° = 0,5)",
            "On a frictionless inclined plane of angle 30° a conducting rod of mass {m} g and length L = {L} m lies horizontally, perpendicular to the plane of the page. A uniform magnetic field of B = {B} T is perpendicular to the incline (figure). When a current flows through the rod into the page, the rod feels a force up the incline and stays in equilibrium. What is the current through the rod, in A? (g = 10 m/s²; sin 30° = 0.5)",
            "Auf einer reibungsfreien schiefen Ebene mit dem Neigungswinkel 30° liegt ein Leiterstab der Masse {m} g und der Länge L = {L} m waagerecht, senkrecht zur Zeichenebene. Ein homogenes Magnetfeld von B = {B} T steht senkrecht zur schiefen Ebene (Abbildung). Fließt ein Strom in die Zeichenebene hinein durch den Stab, erfährt er eine Kraft die schiefe Ebene hinauf und bleibt im Gleichgewicht. Wie groß ist der Strom durch den Stab, in A? (g = 10 m/s²; sin 30° = 0,5)")),
          steps: X((w) => [
            w("B düzleme dik ve akım B'ye dik olduğundan manyetik kuvvet eğik düzlem boyunca yukarı doğrudur. Ağırlığın eğim boyunca bileşeni m·g·sin 30° = {=m/1000*10*0.5:3} N.", "B is perpendicular to the plane and the current is perpendicular to B, so the magnetic force points up the incline. The component of the weight along the incline is m·g·sin 30° = {=m/1000*10*0.5:3} N.", "B steht senkrecht zur Ebene und der Strom senkrecht zu B, also zeigt die Magnetkraft die Ebene hinauf. Die Hangabtriebskraft ist m·g·sin 30° = {=m/1000*10*0.5:3} N."),
            w("Denge: B·I·L = m·g·sin 30° ⇒ I = {=m/1000*10*0.5:3} / ({B} · {L}) = {=m/1000*10*0.5/(B*L):1} A.", "Equilibrium: B·I·L = m·g·sin 30° ⇒ I = {=m/1000*10*0.5:3} / ({B} · {L}) = {=m/1000*10*0.5/(B*L):1} A.", "Gleichgewicht: B·I·L = m·g·sin 30° ⇒ I = {=m/1000*10*0.5:3} / ({B} · {L}) = {=m/1000*10*0.5/(B*L):1} A."),
          ]),
        },
        { // k4 akım terazisi: N sarımlı çerçevenin alt kenarı → kütle
          vars: { s: S, N: "pick(s, 10, 20, 5, 10, 20)", B: "pick(s, 0.1, 0.05, 0.2, 0.1, 0.05)", I: "pick(s, 2, 1, 2, 5, 3)", L: "pick(s, 0.05, 0.1, 0.1, 0.04, 0.1)", m: "N * B * I * L / 10 * 1000", d1: "m / N", d2: "10 * m", d3: "2 * m", d4: "m / 2" },
          unit: "g", decimals: 1,
          where: [isInt("m", 1), ...dist(["m", "d1", "d2", "d3", "d4"], 1)],
          answer: "m", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 172);
            s.add(f.line(40, 44, 290, 44, "ln thick"), f.polyline([[160, 44], [150, 66], [170, 66], [160, 44]], "obj"), f.line(76, 44, 76, 70, "ln"), f.polyline([[52, 70], [100, 70], [100, 132], [52, 132], [52, 70]], "ln"), f.rect(30, 120, 92, 40, "ghost"), alan(f, seq(42, 112, 20), [145]),
              f.line(270, 44, 270, 92, "ln"), f.box(248, 92, 44, 28, "m = ?"), f.text(160, 28, FC(f, "akım terazisi", "current balance", "Stromwaage"), { size: 11, cls: "mut" }), f.text(134, 108, "N = " + f.$("N") + FC(f, " sarım", " turns", " Windungen"), { a: "start", size: 11, cls: "mut" }), f.text(134, 126, "L = " + f.$("L") + " m", { a: "start", size: 11, cls: "mut" }), f.text(134, 144, "B = " + f.$("B") + " T, I = " + f.$("I") + " A", { a: "start", size: 11, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir akım terazisinde dikdörtgen çerçeve, terazi koluna asılmıştır; çerçevenin N = {N} sarımlı telinin yatay alt kenarı (uzunluğu L = {L} m) B = {B} T'lık düzgün ve yatay (sayfaya dik) bir manyetik alanın içindedir; üst kenar alanın dışındadır. Çerçeveden I = {I} A akım geçirildiğinde manyetik kuvvet çerçeveyi aşağı çekiyor ve terazi, öbür kefedeki kütle ile dengeleniyor. Kefedeki kütle kaç g'dır? (g = 10 m/s²; çerçevenin kendi ağırlığı başlangıçta dengelenmiştir.)",
            "In a current balance a rectangular frame hangs from the balance arm; the horizontal lower side of its N = {N} turns of wire (length L = {L} m) is inside a uniform horizontal magnetic field of B = {B} T (perpendicular to the page) while the upper side is outside the field. When a current of I = {I} A flows through the frame, the magnetic force pulls the frame down and the balance is brought into equilibrium by a mass on the other pan. What is that mass, in g? (g = 10 m/s²; the weight of the frame itself was balanced beforehand.)",
            "Bei einer Stromwaage hängt ein rechteckiger Rahmen am Waagebalken; die waagerechte untere Seite seiner N = {N} Windungen (Länge L = {L} m) liegt in einem homogenen waagerechten Magnetfeld von B = {B} T (senkrecht zur Zeichenebene), die obere Seite liegt außerhalb des Feldes. Fließt ein Strom von I = {I} A durch den Rahmen, zieht die Magnetkraft den Rahmen nach unten und die Waage wird durch eine Masse auf der anderen Schale ausgeglichen. Wie groß ist diese Masse, in g? (g = 10 m/s²; das Eigengewicht des Rahmens wurde vorher ausgeglichen.)")),
          steps: X((w) => [
            w("Alt kenarın her sarımı manyetik kuvvet verir; N sarım olduğundan toplam kuvvet F = N·B·I·L = {N} · {B} · {I} · {L} = {=N*B*I*L:4} N.", "Every turn of the lower side gives a magnetic force; with N turns the total force is F = N·B·I·L = {N} · {B} · {I} · {L} = {=N*B*I*L:4} N.", "Jede Windung der unteren Seite liefert eine Magnetkraft; bei N Windungen ist die Gesamtkraft F = N·B·I·L = {N} · {B} · {I} · {L} = {=N*B*I*L:4} N."),
            w("Kefedeki kütlenin ağırlığı bu kuvvetle dengelenir: m·g = F ⇒ m = {=N*B*I*L:4} / 10 = {=N*B*I*L/10*1000:1} g.", "The weight of the mass on the pan balances this force: m·g = F ⇒ m = {=N*B*I*L:4} / 10 = {=N*B*I*L/10*1000:1} g.", "Das Gewicht der Masse auf der Schale hält dieser Kraft das Gleichgewicht: m·g = F ⇒ m = {=N*B*I*L:4} / 10 = {=N*B*I*L/10*1000:1} g."),
          ]),
        },
        { // k5 iki ipte asılı çubuk, kuvvet aşağı yönlü → her ipteki gerilme
          vars: { s: S, m: "pick(s, 60, 100, 80, 200, 100)", B: "pick(s, 0.2, 0.1, 0.25, 0.4, 0.5)", I: "pick(s, 5, 10, 4, 5, 2)", L: "pick(s, 0.5, 0.4, 0.5, 0.25, 0.6)", T: "(m / 1000 * 10 + B * I * L) / 2", d1: "m / 1000 * 10 + B * I * L", d2: "(m / 1000 * 10 - B * I * L) / 2", d3: "m / 1000 * 10 / 2", d4: "B * I * L / 2" },
          unit: "N", decimals: 2,
          where: [isInt("T", 2), ...dist(["T", "d1", "d2", "d3", "d4"], 2)],
          answer: "T", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 172);
            s.add(f.line(50, 16, 270, 16, "ln thick"), f.line(90, 16, 90, 84, "ln"), f.line(230, 16, 230, 84, "ln"), f.rect(36, 56, 248, 84, "ghost"), alan(f, seq(46, 274, 20), [66, 104, 124]), f.line(80, 84, 240, 84, "ln thick"), f.arrow(190, 84, 120, 84, "acc"), f.text(155, 95, "I", { size: 12 }),
              f.dimH(80, 240, 152, "L = " + f.$("L") + " m", true, true), f.text(160, 28, FC(f, "çubuk: ", "rod: ", "Stab: ") + f.$("m") + " g", { cls: "mut", size: 11 }), f.text(160, 44, "B = " + f.$("B") + " T, I = " + f.$("I") + " A", { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} g ve boyu L = {L} m olan yatay bir iletken çubuk, iki özdeş ince iple asılmıştır. Çubuk, sayfaya dik içeri doğru B = {B} T'lık düzgün bir manyetik alan içindedir (şekil). Çubuktan I = {I} A'lik akım, manyetik kuvvet aşağı yönlü olacak biçimde geçiriliyor ve çubuk dengede kalıyor. Her ipteki gerilme kuvveti kaç N'dur? (g = 10 m/s²; iplerin kütlesi önemsizdir.)",
            "A horizontal conducting rod of mass {m} g and length L = {L} m hangs from two identical thin strings. The rod is in a uniform magnetic field of B = {B} T pointing into the page (figure). A current of I = {I} A flows through the rod in such a direction that the magnetic force points downwards, and the rod stays in equilibrium. What is the tension in each string, in N? (g = 10 m/s²; ignore the mass of the strings.)",
            "Ein waagerechter Leiterstab der Masse {m} g und der Länge L = {L} m hängt an zwei gleichen dünnen Fäden. Der Stab befindet sich in einem homogenen Magnetfeld von B = {B} T, das in die Zeichenebene zeigt (Abbildung). Durch den Stab fließt ein Strom von I = {I} A in einer Richtung, sodass die Magnetkraft nach unten zeigt; der Stab bleibt im Gleichgewicht. Wie groß ist die Fadenkraft in jedem Faden, in N? (g = 10 m/s²; Masse der Fäden vernachlässigen.)")),
          steps: X((w) => [
            w("Manyetik kuvvet F = B·I·L = {B} · {I} · {L} = {=B*I*L:3} N (aşağı); ağırlık m·g = {=m/1000*10:3} N (aşağı).", "The magnetic force is F = B·I·L = {B} · {I} · {L} = {=B*I*L:3} N (downwards); the weight is m·g = {=m/1000*10:3} N (downwards).", "Die Magnetkraft ist F = B·I·L = {B} · {I} · {L} = {=B*I*L:3} N (nach unten); das Gewicht ist m·g = {=m/1000*10:3} N (nach unten)."),
            w("Düşey denge: 2T = m·g + F ⇒ T = ({=m/1000*10:3} + {=B*I*L:3}) / 2 = {=(m/1000*10+B*I*L)/2:2} N.", "Vertical equilibrium: 2T = m·g + F ⇒ T = ({=m/1000*10:3} + {=B*I*L:3}) / 2 = {=(m/1000*10+B*I*L)/2:2} N.", "Senkrechtes Gleichgewicht: 2T = m·g + F ⇒ T = ({=m/1000*10:3} + {=B*I*L:3}) / 2 = {=(m/1000*10+B*I*L)/2:2} N."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- ISKELET fiz10-manyetizma-halka-merkez-zor (aile-19, Muzaffer-A19): akım halkasının merkezindeki manyetik alan (B = μ₀·N·I / 2R; iki adım) ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    // Halka çizimi: merkez (cx, cy), yarıçap r; yon = 1 (saat yönü) ya da −1; cls ok sınıfı
    const halka = (f, cx, cy, r, yon, cls) => f.circle(cx, cy, r, "ghost") + f.arrow(cx - 9 * yon, cy - r, cx + 9 * yon, cy - r, cls || "ln", 7);
    QB.add({
      id: "fiz10-manyetizma-halka-merkez-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      aile: "manyetizma-halka", unit: "μT", decimals: 1,
      scenarios: [
        { // k1 eş merkezli iki halka, zıt yönlü akımlar → merkezdeki bileşke alan
          vars: { s: S, R1: "pick(s, 10, 10, 15, 12, 5)", I1: "pick(s, 4, 3, 5, 3, 2)", R2: "pick(s, 20, 15, 30, 30, 10)", I2: "pick(s, 2, 3, 2, 2, 2)", B: "60 * (I1 / R1 - I2 / R2)", d1: "60 * (I1 / R1 + I2 / R2)", d2: "60 * I1 / R1", d3: "B / 2", d4: "2 * B" },
          where: [isInt("B", 1), ...dist(["B", "d1", "d2", "d3", "d4"], 1)],
          answer: "B", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 170), k = 58 / v.R2, cx = 252, cy = 88;
            s.add(halka(f, cx, cy, v.R2 * k, -1, "ln"), halka(f, cx, cy, v.R1 * k, 1, "acc"), f.dot(cx, cy, 3), f.text(cx + 10, cy + 12, "O", { size: 12 }),
              f.text(6, 40, FC(f, "iç: saat yönünde", "inner: clockwise", "innen: im Uhrzeigersinn"), { a: "start", size: 11, cls: "mut" }), f.text(6, 56, "R₁ = " + f.$("R1") + " cm, I₁ = " + f.$("I1") + " A", { a: "start", size: 11 }),
              f.text(6, 100, FC(f, "dış: saat yönünün tersine", "outer: counter-clockwise", "außen: gegen den Uhrzeigersinn"), { a: "start", size: 11, cls: "mut" }), f.text(6, 116, "R₂ = " + f.$("R2") + " cm, I₂ = " + f.$("I2") + " A", { a: "start", size: 11 }));
            return s;
          },
          text: X((w) => w("Aynı düzlemde bulunan, ortak merkezli iki ince çembersel iletken halkadan iç halkanın yarıçapı R₁ = {R1} cm ve akımı I₁ = {I1} A (saat yönünde), dış halkanın yarıçapı R₂ = {R2} cm ve akımı I₂ = {I2} A (saat yönünün tersine)'dir. Ortak merkez O'daki manyetik alanın büyüklüğü kaç μT'dır? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Two thin circular conducting rings lie in the same plane with a common centre. The inner ring has a radius of R₁ = {R1} cm and carries I₁ = {I1} A (clockwise); the outer ring has a radius of R₂ = {R2} cm and carries I₂ = {I2} A (counter-clockwise). What is the magnitude of the magnetic field at the common centre O, in μT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)",
            "Zwei dünne kreisförmige Leiterringe liegen in derselben Ebene mit gemeinsamem Mittelpunkt. Der innere Ring hat den Radius R₁ = {R1} cm und führt I₁ = {I1} A (im Uhrzeigersinn); der äußere Ring hat den Radius R₂ = {R2} cm und führt I₂ = {I2} A (gegen den Uhrzeigersinn). Wie groß ist die Magnetfeldstärke im gemeinsamen Mittelpunkt O, in μT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)")),
          steps: X((w) => [
            w("Bir halkanın merkezindeki alan B = μ₀·I / (2R) = 2π·10⁻⁷·I / R = 6·10⁻⁷·I / R (π = 3). İç halka: B₁ = 6·10⁻⁷ · {I1} / {=R1/100:3} = {=60*I1/R1:2} μT; dış halka: B₂ = 6·10⁻⁷ · {I2} / {=R2/100:3} = {=60*I2/R2:2} μT.", "The field at the centre of a ring is B = μ₀·I / (2R) = 2π·10⁻⁷·I / R = 6·10⁻⁷·I / R (π = 3). Inner ring: B₁ = 6·10⁻⁷ · {I1} / {=R1/100:3} = {=60*I1/R1:2} μT; outer ring: B₂ = 6·10⁻⁷ · {I2} / {=R2/100:3} = {=60*I2/R2:2} μT.", "Das Feld im Mittelpunkt eines Rings ist B = μ₀·I / (2R) = 2π·10⁻⁷·I / R = 6·10⁻⁷·I / R (π = 3). Innerer Ring: B₁ = 6·10⁻⁷ · {I1} / {=R1/100:3} = {=60*I1/R1:2} μT; äußerer Ring: B₂ = 6·10⁻⁷ · {I2} / {=R2/100:3} = {=60*I2/R2:2} μT."),
            w("Akımlar zıt yönlü olduğundan alanlar zıttır: B = B₁ − B₂ = {=60*I1/R1:2} − {=60*I2/R2:2} = {=60*(I1/R1-I2/R2):1} μT.", "The currents are opposite, so the fields are opposite: B = B₁ − B₂ = {=60*I1/R1:2} − {=60*I2/R2:2} = {=60*(I1/R1-I2/R2):1} μT.", "Die Ströme sind entgegengesetzt, also auch die Felder: B = B₁ − B₂ = {=60*I1/R1:2} − {=60*I2/R2:2} = {=60*(I1/R1-I2/R2):1} μT."),
          ]),
        },
        { // k2 iç bobin N sarım, dış halka tek sarım: net alan sıfır → dış akım
          vars: { s: S, R1: "pick(s, 10, 10, 15, 12, 5)", N: "pick(s, 2, 5, 3, 3, 2)", I1: "pick(s, 2, 1, 2, 2, 2)", R2: "pick(s, 15, 25, 20, 30, 15)", I2: "N * I1 * R2 / R1", d1: "I1 * R2 / R1", d2: "N * I1 * R1 / R2", d3: "N * I1", d4: "N * I1 * (R2 / R1) * (R2 / R1)" },
          unit: "A", decimals: 1,
          where: [isInt("I2", 1), ...dist(["I2", "d1", "d2", "d3", "d4"], 1)],
          answer: "I2", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 170), k = 58 / v.R2, cx = 252, cy = 88;
            s.add(halka(f, cx, cy, v.R2 * k, -1, "ln"));
            for (let i = 0; i < v.N; i++) s.add(f.circle(cx, cy, v.R1 * k - 2.2 * i + 2.2 * (v.N - 1) / 2, "ghost"));
            s.add(f.arrow(cx - 9, cy - v.R1 * k - 2.2 * (v.N - 1) / 2 - 1, cx + 9, cy - v.R1 * k - 2.2 * (v.N - 1) / 2 - 1, "acc", 7), f.dot(cx, cy, 3), f.text(cx + 3, cy + 9, "O", { size: 11 }),
              f.text(6, 34, FC(f, "iç: ", "inner: ", "innen: ") + f.$("N") + FC(f, " sarım", " turns", " Windungen"), { a: "start", size: 11 }), f.text(6, 50, "R₁ = " + f.$("R1") + " cm, I₁ = " + f.$("I1") + " A", { a: "start", size: 11 }),
              f.text(6, 96, FC(f, "dış: tek sarım", "outer: one turn", "außen: eine Windung"), { a: "start", size: 11 }), f.text(6, 112, "R₂ = " + f.$("R2") + " cm, I₂ = ?", { a: "start", size: 11 }));
            return s;
          },
          text: X((w) => w("Aynı düzlemde ortak merkezli iki halkadan iç halka {N} sarımlı ince bir bobindir (yarıçapı R₁ = {R1} cm, akımı I₁ = {I1} A, saat yönünde); dış halka tek sarımlı olup yarıçapı R₂ = {R2} cm'dir ve saat yönünün tersine I₂ akımı taşır. Ortak merkezdeki bileşke manyetik alan sıfır olduğuna göre I₂ kaç A'dir?",
            "Of two rings in the same plane with a common centre, the inner one is a thin coil of {N} turns (radius R₁ = {R1} cm, current I₁ = {I1} A, clockwise); the outer one has a single turn of radius R₂ = {R2} cm and carries a current I₂ counter-clockwise. If the resultant magnetic field at the common centre is zero, what is I₂, in A?",
            "Von zwei Ringen in derselben Ebene mit gemeinsamem Mittelpunkt ist der innere eine dünne Spule mit {N} Windungen (Radius R₁ = {R1} cm, Strom I₁ = {I1} A, im Uhrzeigersinn); der äußere hat eine Windung mit dem Radius R₂ = {R2} cm und führt einen Strom I₂ gegen den Uhrzeigersinn. Ist das resultierende Magnetfeld im gemeinsamen Mittelpunkt null, wie groß ist I₂, in A?")),
          steps: X((w) => [
            w("Bobinin merkezindeki alan B₁ = N·6·10⁻⁷·I₁ / R₁ = {N} · 6·10⁻⁷ · {I1} / {=R1/100:3} = {=60*N*I1/R1:2} μT (π = 3).", "The field at the centre of the coil is B₁ = N·6·10⁻⁷·I₁ / R₁ = {N} · 6·10⁻⁷ · {I1} / {=R1/100:3} = {=60*N*I1/R1:2} μT (π = 3).", "Das Feld im Mittelpunkt der Spule ist B₁ = N·6·10⁻⁷·I₁ / R₁ = {N} · 6·10⁻⁷ · {I1} / {=R1/100:3} = {=60*N*I1/R1:2} μT (π = 3)."),
            w("Akımlar zıt yönlü: B₂ = B₁ olmalı. 6·10⁻⁷ · I₂ / {=R2/100:3} = {=60*N*I1/R1:2}·10⁻⁶ ⇒ I₂ = {=N*I1*R2/R1:1} A.", "The currents are opposite, so B₂ = B₁ is required: 6·10⁻⁷ · I₂ / {=R2/100:3} = {=60*N*I1/R1:2}·10⁻⁶ ⇒ I₂ = {=N*I1*R2/R1:1} A.", "Die Ströme sind entgegengesetzt, also muss B₂ = B₁ sein: 6·10⁻⁷ · I₂ / {=R2/100:3} = {=60*N*I1/R1:2}·10⁻⁶ ⇒ I₂ = {=N*I1*R2/R1:1} A."),
          ]),
        },
        { // k3 iki yarım çember (dolaşım zıt) → merkezde net alan
          vars: { s: S, I: "pick(s, 4, 6, 5, 3, 8)", R1: "pick(s, 10, 10, 5, 6, 10)", R2: "pick(s, 25, 40, 20, 15, 50)", B: "30 * I * (1 / R1 - 1 / R2)", d1: "30 * I * (1 / R1 + 1 / R2)", d2: "60 * I * (1 / R1 - 1 / R2)", d3: "30 * I / R1", d4: "30 * I * (1 / R1 - 1 / R2) / 2" },
          where: [isInt("B", 1), ...dist(["B", "d1", "d2", "d3", "d4"], 1)],
          answer: "B", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 170), k = 78 / v.R2, cx = 170, cy = 110, r1 = v.R1 * k, r2 = v.R2 * k;
            s.add(f.path(`M${cx - r2},${cy} A${r2},${r2} 0 0 1 ${cx + r2},${cy}`, "ln"), f.path(`M${cx - r1},${cy} A${r1},${r1} 0 0 1 ${cx + r1},${cy}`, "ln"), f.line(cx - r2, cy, cx - r1, cy, "ln"), f.line(cx + r1, cy, cx + r2, cy, "ln"),
              f.arrow(cx - 8, cy - r2, cx + 8, cy - r2, "ln", 7), f.arrow(cx + 8, cy - r1, cx - 8, cy - r1, "acc", 7), f.dot(cx, cy, 3), f.text(cx + 10, cy + 12, "O", { size: 12 }),
              f.text(6, 34, "R₁ = " + f.$("R1") + " cm", { a: "start", size: 11 }), f.text(6, 50, "R₂ = " + f.$("R2") + " cm", { a: "start", size: 11 }), f.text(6, 66, "I = " + f.$("I") + " A", { a: "start", size: 11 }), f.text(6, 140, FC(f, "tel iki yarım çember ve iki doğru parçasından oluşur", "the wire consists of two semicircles and two straight pieces", "der Draht besteht aus zwei Halbkreisen und zwei Geraden"), { a: "start", size: 10, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Şekildeki tel, ortak merkezli (O) iki yarım çemberden (yarıçaplar R₁ = {R1} cm ve R₂ = {R2} cm) ve bunları birleştiren iki doğru parçasından oluşan kapalı bir devredir; doğru parçalarının uzantısı O noktasından geçer. Devreden I = {I} A akım geçerken dış yarım çemberde saat yönünde, iç yarım çemberde saat yönünün tersine dolaşılır. O noktasındaki manyetik alanın büyüklüğü kaç μT'dır? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3; doğru parçaları O'da alan oluşturmaz.)",
            "The wire in the figure is a closed circuit made of two concentric semicircles (centre O, radii R₁ = {R1} cm and R₂ = {R2} cm) and two straight pieces joining them; the straight pieces lie on a line through O. While the current I = {I} A flows, it runs clockwise along the outer semicircle and counter-clockwise along the inner one. What is the magnitude of the magnetic field at O, in μT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3; the straight pieces produce no field at O.)",
            "Der Draht in der Abbildung ist ein geschlossener Stromkreis aus zwei konzentrischen Halbkreisen (Mittelpunkt O, Radien R₁ = {R1} cm und R₂ = {R2} cm) und zwei Geraden, die sie verbinden; die Geraden liegen auf einer Linie durch O. Bei einem Strom von I = {I} A wird der äußere Halbkreis im Uhrzeigersinn, der innere gegen den Uhrzeigersinn durchlaufen. Wie groß ist die Magnetfeldstärke in O, in μT? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3; die Geraden erzeugen in O kein Feld.)")),
          steps: X((w) => [
            w("Yarım çember, tam halkanın alanının yarısını verir: B = μ₀·I / (4R) = 3·10⁻⁷·I / R. İç: B₁ = 3·10⁻⁷ · {I} / {=R1/100:3} = {=30*I/R1:2} μT; dış: B₂ = 3·10⁻⁷ · {I} / {=R2/100:3} = {=30*I/R2:2} μT.", "A semicircle gives half the field of a full ring: B = μ₀·I / (4R) = 3·10⁻⁷·I / R. Inner: B₁ = 3·10⁻⁷ · {I} / {=R1/100:3} = {=30*I/R1:2} μT; outer: B₂ = 3·10⁻⁷ · {I} / {=R2/100:3} = {=30*I/R2:2} μT.", "Ein Halbkreis liefert das halbe Feld eines ganzen Rings: B = μ₀·I / (4R) = 3·10⁻⁷·I / R. Innen: B₁ = 3·10⁻⁷ · {I} / {=R1/100:3} = {=30*I/R1:2} μT; außen: B₂ = 3·10⁻⁷ · {I} / {=R2/100:3} = {=30*I/R2:2} μT."),
            w("Dolaşım yönleri zıt olduğundan alanlar zıttır: B = B₁ − B₂ = {=30*I/R1:2} − {=30*I/R2:2} = {=30*I*(1/R1-1/R2):1} μT.", "The senses of circulation are opposite, so the fields are opposite: B = B₁ − B₂ = {=30*I/R1:2} − {=30*I/R2:2} = {=30*I*(1/R1-1/R2):1} μT.", "Die Umlaufsinne sind entgegengesetzt, also auch die Felder: B = B₁ − B₂ = {=30*I/R1:2} − {=30*I/R2:2} = {=30*I*(1/R1-1/R2):1} μT."),
          ]),
        },
        { // k4 aynı tel, tek halka B0 → N sarımlı küçük halka
          vars: { s: S, B0: "pick(s, 5, 4, 6, 3, 2)", N: "pick(s, 2, 3, 4, 5, 2)", B: "N * N * B0", d1: "N * B0", d2: "B0 / N", d3: "N * (N + 1) * B0", d4: "N * N * N * B0" },
          where: [isInt("B", 1), ...dist(["B", "d1", "d2", "d3", "d4"], 1)],
          answer: "B", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 170), R = 52, r = R / v.N;
            s.add(f.circle(78, 86, R, "ghost"), f.arrow(70, 86 - R, 86, 86 - R, "acc", 7), f.dot(78, 86, 3), f.text(78, 160, "B₀ = " + f.$("B0") + " μT", { size: 12 }), f.text(78, 14, FC(f, "tek halka", "single ring", "ein Ring"), { cls: "mut", size: 11 }),
              f.arrow(150, 86, 190, 86, "ln", 8), f.text(170, 74, FC(f, "aynı tel", "same wire", "gleicher Draht"), { size: 11, cls: "mut" }));
            for (let i = 0; i < v.N; i++) s.add(f.circle(250, 86, r + 1.8 * i - 1.8 * (v.N - 1) / 2, "ghost"));
            s.add(f.arrow(242, 86 - r - 1.8 * (v.N - 1) / 2 - 1, 258, 86 - r - 1.8 * (v.N - 1) / 2 - 1, "acc", 6), f.dot(250, 86, 3), f.text(250, 160, "B = ?", { size: 12, cls: "b" }), f.text(250, 14, f.$("N") + FC(f, " sarımlı halka", "-turn ring", "-Windungs-Ring"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("İnce bir tel, yarıçapı R olan tek bir halka biçiminde bükülüp içinden I akımı geçirildiğinde halkanın merkezinde B₀ = {B0} μT'lık manyetik alan oluşuyor. Aynı tel, tamamı kullanılarak ve üst üste binen sarımlar eş merkezli olacak biçimde {N} sarımlı küçük bir halka hâline getiriliyor ve aynı I akımı geçiriliyor. Bu halkanın merkezindeki manyetik alan kaç μT olur?",
            "A thin wire is bent into a single ring of radius R and a current I flows through it; the magnetic field at the centre of the ring is B₀ = {B0} μT. The whole wire is then made into a small ring of {N} turns with concentric overlapping turns, and the same current I flows through it. What is the magnetic field at the centre of this ring, in μT?",
            "Ein dünner Draht wird zu einem einzelnen Ring mit dem Radius R gebogen und von einem Strom I durchflossen; das Magnetfeld im Mittelpunkt beträgt B₀ = {B0} μT. Der gesamte Draht wird dann zu einem kleinen Ring mit {N} konzentrisch übereinanderliegenden Windungen geformt und vom selben Strom I durchflossen. Wie groß ist das Magnetfeld im Mittelpunkt dieses Rings, in μT?")),
          steps: X((w) => [
            w("Tel uzunluğu sabit: tek halkada ℓ = 2πR; {N} sarımda ℓ = {N}·2πR' ⇒ R' = R / {N}. Alan B = μ₀·N·I / (2R) olduğundan hem sarım sayısı {N} kat, hem yarıçap 1/{N} olur.", "The wire length is fixed: for a single ring ℓ = 2πR; for {N} turns ℓ = {N}·2πR' ⇒ R' = R / {N}. Since B = μ₀·N·I / (2R), the number of turns is {N} times larger and the radius {N} times smaller.", "Die Drahtlänge ist fest: Beim einzelnen Ring ist ℓ = 2πR; bei {N} Windungen ist ℓ = {N}·2πR' ⇒ R' = R / {N}. Wegen B = μ₀·N·I / (2R) wird die Windungszahl {N}-mal größer und der Radius {N}-mal kleiner."),
            w("B = {N} · {N} · B₀ = {N}² · {B0} = {=N*N*B0:1} μT.", "B = {N} · {N} · B₀ = {N}² · {B0} = {=N*N*B0:1} μT.", "B = {N} · {N} · B₀ = {N}² · {B0} = {=N*N*B0:1} μT."),
          ]),
        },
        { // k5 halka merkezinde pusula: 45° sapma → akım
          vars: { s: S, BE: "pick(s, 30, 40, 24, 36, 30)", R: "pick(s, 10, 15, 5, 10, 12)", N: "pick(s, 10, 20, 10, 6, 10)", I: "BE * R / (60 * N)", d1: "2 * I", d2: "I / 2", d3: "BE * R / 60", d4: "I / 10" },
          unit: "A", decimals: 2,
          where: [isInt("I", 2), ...dist(["I", "d1", "d2", "d3", "d4"], 2)],
          answer: "I", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 170);
            s.add(f.path("M246,22 C262,22 262,150 246,150 C230,150 230,22 246,22 Z", "ln"), f.pusula(246, 86, 18, { aci: 45 }), f.arrow(62, 140, 62, 100, "ln"), f.text(62, 154, FC(f, "B_{Dünya} = ", "B_{Earth} = ", "B_{Erde} = ") + f.$("BE") + " μT", { size: 11 }), f.text(62, 88, FC(f, "kuzey", "north", "Nord"), { size: 11, cls: "mut" }),
              f.text(6, 34, FC(f, "bobin (üstten görünüş)", "coil (top view)", "Spule (Draufsicht)"), { a: "start", size: 11, cls: "mut" }), f.text(6, 50, f.$("N") + FC(f, " sarım, R = ", " turns, R = ", " Windungen, R = ") + f.$("R") + " cm", { a: "start", size: 11 }), f.text(6, 66, FC(f, "bobin düzlemi kuzey–güney", "coil plane north–south", "Spulenebene Nord–Süd"), { a: "start", size: 11, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Yarıçapı R = {R} cm olan {N} sarımlı ince bir akım makarasının düzlemi düşey ve kuzey–güney doğrultusundadır. Makaranın merkezine yerleştirilen küçük bir pusula, makaradan akım geçmezken kuzeyi gösteriyor. Bölgede Dünya'nın manyetik alanının yatay bileşeni {BE} μT'dır. Makaradan akım geçirildiğinde pusula iğnesi kuzeyden tam 45° sapıyor. Makaradan geçen akım kaç A'dır? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3; tan 45° = 1)",
            "A thin current coil of {N} turns and radius R = {R} cm has its plane vertical and along the north–south direction. A small compass at its centre points north when there is no current. The horizontal component of the Earth's magnetic field there is {BE} μT. When a current flows through the coil, the compass needle turns exactly 45° away from north. What is the current through the coil, in A? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3; tan 45° = 1)",
            "Eine dünne Stromspule mit {N} Windungen und dem Radius R = {R} cm steht senkrecht und liegt in Nord–Süd-Richtung. Ein kleiner Kompass in ihrem Mittelpunkt zeigt ohne Strom nach Norden. Die Horizontalkomponente des Erdmagnetfelds beträgt dort {BE} μT. Fließt ein Strom durch die Spule, dreht sich die Kompassnadel genau 45° von Norden weg. Wie groß ist der Strom durch die Spule, in A? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3; tan 45° = 1)")),
          steps: X((w) => [
            w("Spulenin alanı doğu–batı doğrultusundadır, Dünya'nın yatay alanına diktir. 45° sapmada tan 45° = B_bobin / B_Dünya = 1 ⇒ B_bobin = {BE} μT.", "The coil's field points east–west, perpendicular to the Earth's horizontal field. For a 45° deflection tan 45° = B_coil / B_Earth = 1 ⇒ B_coil = {BE} μT.", "Das Feld der Spule zeigt in Ost–West-Richtung, senkrecht zum horizontalen Erdfeld. Bei 45° Ablenkung gilt tan 45° = B_Spule / B_Erde = 1 ⇒ B_Spule = {BE} μT."),
            w("B_bobin = N·6·10⁻⁷·I / R ⇒ I = {BE}·10⁻⁶ · {=R/100:3} / (6·10⁻⁷ · {N}) = {=BE*R/(60*N):2} A.", "B_coil = N·6·10⁻⁷·I / R ⇒ I = {BE}·10⁻⁶ · {=R/100:3} / (6·10⁻⁷ · {N}) = {=BE*R/(60*N):2} A.", "B_Spule = N·6·10⁻⁷·I / R ⇒ I = {BE}·10⁻⁶ · {=R/100:3} / (6·10⁻⁷ · {N}) = {=BE*R/(60*N):2} A."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- ISKELET fiz10-manyetizma-iki-tel-kuvvet-zor (aile-19, Muzaffer-A19): paralel akımlı teller arasındaki kuvvet (alan + kuvvet, iki adım) ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    QB.add({
      id: "fiz10-manyetizma-iki-tel-kuvvet-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      aile: "manyetizma-iki-tel-kuvvet", unit: "mN", decimals: 2,
      scenarios: [
        { // k1 iki paralel tel (yandan görünüş), aynı yönlü akım → ℓ boyunca kuvvet
          vars: { s: S, I1: "pick(s, 10, 20, 30, 5, 40)", I2: "pick(s, 20, 10, 30, 10, 50)", d: "pick(s, 10, 20, 15, 5, 20)", l: "pick(s, 1, 1.5, 1.5, 0.5, 2)", F: "0.02 * I1 * I2 * l / d", d1: "100 * F", d2: "F / 2", d3: "0.02 * (I1 + I2) * l / d", d4: "10 * F" },
          where: [isInt("F", 2), ...dist(["F", "d1", "d2", "d3", "d4"], 2)],
          answer: "F", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 176), kd = 3.6, y1 = 40, y2 = y1 + v.d * kd, kl = 64, x0 = 60, x1 = x0 + v.l * kl;
            s.add(f.line(20, y1, 300, y1, "ln thick"), f.line(20, y2, 300, y2, "ln thick"), f.arrow(30, y1 - 12, 80, y1 - 12, "ln"), f.arrow(30, y2 + 12, 80, y2 + 12, "ln"), f.text(92, y1 - 12, "I₁ = " + f.$("I1") + " A", { a: "start", size: 12 }), f.text(92, y2 + 12, "I₂ = " + f.$("I2") + " A", { a: "start", size: 12 }),
              f.line(x0, y1 - 3, x0, y2 + 3, "dash"), f.line(x1, y1 - 3, x1, y2 + 3, "dash"), f.dimV(14, y1, y2, "d = " + f.$("d") + " cm", true, true), f.dimH(x0, x1, y2 + 30, "ℓ = " + f.$("l") + " m", true, true), f.text(160, 168, FC(f, "paralel, uzun, aynı yönlü akımlı teller", "long parallel wires, currents in the same direction", "lange parallele Drähte, Ströme gleichgerichtet"), { size: 10, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Birbirine paralel, çok uzun iki iletken tel aralarında d = {d} cm uzaklık olacak biçimde yerleştirilmiş ve ikisinden de aynı yönde sırasıyla I₁ = {I1} A ve I₂ = {I2} A akım geçmektedir. Tellerin ℓ = {l} m'lik bir kısmının birbirine uyguladığı karşılıklı kuvvet kaç mN'dur? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Two very long parallel conducting wires are placed d = {d} cm apart and carry currents of I₁ = {I1} A and I₂ = {I2} A in the same direction. What is the magnitude of the mutual force on a length of ℓ = {l} m of the wires, in mN? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Zwei sehr lange parallele Leiterdrähte stehen im Abstand d = {d} cm und führen Ströme von I₁ = {I1} A und I₂ = {I2} A in gleicher Richtung. Wie groß ist die gegenseitige Kraft auf ein Stück von ℓ = {l} m der Drähte, in mN? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Birinci telin ikinci telin bulunduğu yerde oluşturduğu alan B₁ = μ₀·I₁ / (2π·d) = 2·10⁻⁷ · {I1} / {=d/100:3} = {=2e-7*I1/(d/100)*1e6:1} μT.", "The field of the first wire at the position of the second is B₁ = μ₀·I₁ / (2π·d) = 2·10⁻⁷ · {I1} / {=d/100:3} = {=2e-7*I1/(d/100)*1e6:1} μT.", "Das Feld des ersten Drahts am Ort des zweiten ist B₁ = μ₀·I₁ / (2π·d) = 2·10⁻⁷ · {I1} / {=d/100:3} = {=2e-7*I1/(d/100)*1e6:1} μT."),
            w("İkinci telin ℓ kısmına etkiyen kuvvet F = B₁·I₂·ℓ = {=2e-7*I1/(d/100)*1e6:1}·10⁻⁶ · {I2} · {l} = {=0.02*I1*I2*l/d:2} mN (akımlar aynı yönlü: çekim).", "The force on the length ℓ of the second wire is F = B₁·I₂·ℓ = {=2e-7*I1/(d/100)*1e6:1}·10⁻⁶ · {I2} · {l} = {=0.02*I1*I2*l/d:2} mN (currents in the same direction: attraction).", "Die Kraft auf das Stück ℓ des zweiten Drahts ist F = B₁·I₂·ℓ = {=2e-7*I1/(d/100)*1e6:1}·10⁻⁶ · {I2} · {l} = {=0.02*I1*I2*l/d:2} mN (Ströme gleichgerichtet: Anziehung)."),
          ]),
        },
        { // k2 ters: birim uzunluk başına kuvvet verilmiş → ikinci akım (kesit görünüşü)
          vars: { s: S, fm: "pick(s, 0.4, 0.8, 0.3, 1.5, 0.6)", I1: "pick(s, 10, 20, 10, 20, 15)", d: "pick(s, 10, 20, 20, 10, 15)", I2: "50 * fm * d / I1", d1: "I2 / 2", d2: "2 * I2", d3: "I2 / 100", d4: "100 * I2" },
          unit: "A", decimals: 1,
          where: [isInt("I2", 1), ...dist(["I2", "d1", "d2", "d3", "d4"], 1)],
          answer: "I2", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150), k = 5.2, xa = 160 - v.d * k / 2, xb = 160 + v.d * k / 2, y = 70;
            s.add(f.dikTel(xa, y, true), f.dikTel(xb, y, true), f.arrow(xa + 14, y, xa + 40, y, "acc"), f.arrow(xb - 14, y, xb - 40, y, "acc"), f.dimH(xa, xb, y + 30, "d = " + f.$("d") + " cm", true, true), f.text(xa, y - 24, "I₁ = " + f.$("I1") + " A", { size: 12 }), f.text(xb, y - 24, "I₂ = ?", { size: 12, cls: "b" }),
              f.text(160, 20, "F/ℓ = " + f.$("fm") + " mN/m", { size: 12 }), f.text(160, 140, FC(f, "kesit görünüşü: akımlar sayfadan dışarı", "cross-section: currents out of the page", "Querschnitt: Ströme aus der Zeichenebene heraus"), { size: 10, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Birbirine paralel, çok uzun ve aralarında d = {d} cm uzaklık bulunan iki telden birinden I₁ = {I1} A akım geçmektedir; her iki telden de akım aynı yöndedir. Tellerin birim uzunluğuna etkiyen karşılıklı kuvvet F/ℓ = {fm} mN/m ölçüldüğüne göre ikinci telden geçen I₂ akımı kaç A'dir? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Two very long parallel wires are d = {d} cm apart; one carries I₁ = {I1} A and the currents in both wires have the same direction. The mutual force per unit length of the wires is measured as F/ℓ = {fm} mN/m. What is the current I₂ in the second wire, in A? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Zwei sehr lange parallele Drähte sind d = {d} cm voneinander entfernt; einer führt I₁ = {I1} A, beide Ströme haben dieselbe Richtung. Die gegenseitige Kraft je Längeneinheit wird zu F/ℓ = {fm} mN/m gemessen. Wie groß ist der Strom I₂ im zweiten Draht, in A? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Birim uzunluk başına kuvvet F/ℓ = μ₀·I₁·I₂ / (2π·d) = 2·10⁻⁷ · I₁ · I₂ / d.", "The force per unit length is F/ℓ = μ₀·I₁·I₂ / (2π·d) = 2·10⁻⁷ · I₁ · I₂ / d.", "Die Kraft je Längeneinheit ist F/ℓ = μ₀·I₁·I₂ / (2π·d) = 2·10⁻⁷ · I₁ · I₂ / d."),
            w("I₂ = (F/ℓ)·d / (2·10⁻⁷·I₁) = ({fm}·10⁻³ · {=d/100:3}) / (2·10⁻⁷ · {I1}) = {=50*fm*d/I1:1} A.", "I₂ = (F/ℓ)·d / (2·10⁻⁷·I₁) = ({fm}·10⁻³ · {=d/100:3}) / (2·10⁻⁷ · {I1}) = {=50*fm*d/I1:1} A.", "I₂ = (F/ℓ)·d / (2·10⁻⁷·I₁) = ({fm}·10⁻³ · {=d/100:3}) / (2·10⁻⁷ · {I1}) = {=50*fm*d/I1:1} A."),
          ]),
        },
        { // k3 üç paralel tel: ortadaki tele net kuvvet
          vars: { s: S, I1: "pick(s, 40, 50, 20, 35, 45)", I3: "pick(s, 10, 10, 5, 10, 5)", I2: "pick(s, 10, 20, 20, 10, 20)", d: "pick(s, 10, 20, 10, 10, 10)", l: "pick(s, 1, 2, 1.5, 0.5, 2)", F: "0.02 * I2 * l * (I1 - I3) / d", d1: "0.02 * I2 * l * (I1 + I3) / d", d2: "0.02 * I2 * l * I1 / d", d3: "0.02 * I2 * l * I3 / d", d4: "2 * F" },
          where: [isInt("F", 2), ...dist(["F", "d1", "d2", "d3", "d4"], 2)],
          answer: "F", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150), k = 6, xm = 160, y = 64, xl = xm - v.d * k, xr = xm + v.d * k;
            s.add(f.dikTel(xl, y, true), f.dikTel(xm, y, true), f.dikTel(xr, y, true), f.text(xl, y - 24, "I₁", { size: 12 }), f.text(xm, y - 24, "I₂", { size: 12 }), f.text(xr, y - 24, "I₃", { size: 12 }), f.text(160, 124, "I₁ = " + f.$("I1") + " A,  I₂ = " + f.$("I2") + " A,  I₃ = " + f.$("I3") + " A", { size: 11 }),
              f.dimH(xl, xm, y + 28, "d = " + f.$("d") + " cm", true, true), f.dimH(xm, xr, y + 28, "d", true, true), f.text(160, 14, FC(f, "kesit görünüşü: üç akım da sayfadan dışarı, ℓ = ", "cross-section: all three currents out of the page, ℓ = ", "Querschnitt: alle drei Ströme aus der Zeichenebene, ℓ = ") + f.$("l") + " m", { size: 10, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Birbirine paralel, çok uzun üç iletken tel aynı düzlemde ve eşit aralıklarla (d = {d} cm) yerleştirilmiştir. Tellerden aynı yönde sırasıyla I₁ = {I1} A, I₂ = {I2} A ve I₃ = {I3} A akım geçmektedir (I₂ ortadaki teldir). Ortadaki telin ℓ = {l} m'lik kısmına etkiyen net kuvvet kaç mN'dur? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Three very long parallel conducting wires lie in the same plane with equal spacing d = {d} cm. They carry currents of I₁ = {I1} A, I₂ = {I2} A and I₃ = {I3} A in the same direction (I₂ is the middle wire). What is the net force on a length of ℓ = {l} m of the middle wire, in mN? (μ₀ = 4π·10⁻⁷ T·m/A)",
            "Drei sehr lange parallele Leiterdrähte liegen in einer Ebene mit gleichem Abstand d = {d} cm. Sie führen Ströme von I₁ = {I1} A, I₂ = {I2} A und I₃ = {I3} A in gleicher Richtung (I₂ ist der mittlere Draht). Wie groß ist die resultierende Kraft auf ein Stück von ℓ = {l} m des mittleren Drahts, in mN? (μ₀ = 4π·10⁻⁷ T·m/A)")),
          steps: X((w) => [
            w("Aynı yönlü akımlar birbirini çeker: sol tel ortadaki teli sola, sağ tel sağa çeker. Kuvvetler: F₁ = 0,02 · I₂ · ℓ · I₁ / d = {=0.02*I2*l*I1/d:2} mN (sola), F₃ = 0,02 · I₂ · ℓ · I₃ / d = {=0.02*I2*l*I3/d:2} mN (sağa).", "Currents in the same direction attract: the left wire pulls the middle one to the left, the right wire to the right. The forces are F₁ = 0.02 · I₂ · ℓ · I₁ / d = {=0.02*I2*l*I1/d:2} mN (left), F₃ = 0.02 · I₂ · ℓ · I₃ / d = {=0.02*I2*l*I3/d:2} mN (right).", "Gleichgerichtete Ströme ziehen sich an: Der linke Draht zieht den mittleren nach links, der rechte nach rechts. Die Kräfte sind F₁ = 0,02 · I₂ · ℓ · I₁ / d = {=0.02*I2*l*I1/d:2} mN (links), F₃ = 0,02 · I₂ · ℓ · I₃ / d = {=0.02*I2*l*I3/d:2} mN (rechts)."),
            w("Net kuvvet F = F₁ − F₃ = {=0.02*I2*l*I1/d:2} − {=0.02*I2*l*I3/d:2} = {=0.02*I2*l*(I1-I3)/d:2} mN (sola).", "Net force F = F₁ − F₃ = {=0.02*I2*l*I1/d:2} − {=0.02*I2*l*I3/d:2} = {=0.02*I2*l*(I1-I3)/d:2} mN (to the left).", "Resultierende Kraft F = F₁ − F₃ = {=0.02*I2*l*I1/d:2} − {=0.02*I2*l*I3/d:2} = {=0.02*I2*l*(I1-I3)/d:2} mN (nach links)."),
          ]),
        },
        { // k4 akım ve uzaklık değişince kuvvet oranı
          vars: { s: S, F1: "pick(s, 0.4, 0.6, 0.5, 0.8, 1.2)", a: "pick(s, 3, 2, 4, 0.5, 3)", b: "pick(s, 0.5, 0.25, 2, 0.25, 2)", F2: "F1 * a / b", d1: "F1 * a * b", d2: "F1 * a", d3: "F1 / b", d4: "F1 * a / (b * b)" },
          unit: "mN", decimals: 1,
          where: [isInt("F2", 1), ...dist(["F2", "d1", "d2", "d3", "d4"], 1)],
          answer: "F2", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150), d0 = 36, d1 = Math.max(28, d0 * v.b), xa = 80, xb = 242;
            s.add(f.dikTel(xa - d0 / 2, 66, true), f.dikTel(xa + d0 / 2, 66, true), f.dikTel(xb - d1 / 2, 66, true), f.dikTel(xb + d1 / 2, 66, true), f.line(160, 30, 160, 130, "dash"),
              f.text(xa, 24, FC(f, "önce", "before", "vorher"), { cls: "mut", size: 11 }), f.text(xb, 24, FC(f, "sonra", "after", "nachher"), { cls: "mut", size: 11 }), f.text(xa - d0 / 2, 96, "I", { size: 12 }), f.text(xa + d0 / 2, 96, "I", { size: 12 }), f.text(xb - d1 / 2, 46, "I", { size: 12 }), f.text(xb + d1 / 2, 96, f.$("a") + " · I", { size: 12 }),
              f.text(xa, 120, "F₁ = " + f.$("F1") + " mN", { size: 12 }), f.text(xb, 120, "F₂ = ?", { size: 12, cls: "b" }), f.text(160, 142, FC(f, "tel arası uzaklık: d → ", "distance between the wires: d → ", "Abstand der Drähte: d → ") + f.$("b") + " · d", { size: 10, cls: "mut" }));
            return s;
          },
          text: X((w) => w("Paralel, uzun ve aralarında d uzaklığı olan iki tele aynı yönde I akımı uygulandığında tellerin belirli bir uzunluğuna etkiyen karşılıklı kuvvet F₁ = {F1} mN olmaktadır. Şimdi tellerden birinin akımı eski değerinin {a} katı yapılıyor ve tel arası uzaklık eski değerinin {b} katına getiriliyor (öbür akım değişmiyor). Aynı uzunluğa etkiyen yeni karşılıklı kuvvet F₂ kaç mN olur?",
            "Two long parallel wires a distance d apart carry the same current I in the same direction, and the mutual force on a certain length of them is F₁ = {F1} mN. Now the current in one of the wires is changed to {a} times its old value and the distance between the wires is changed to {b} times its old value (the other current stays the same). What is the new mutual force F₂ on the same length, in mN?",
            "Zwei lange parallele Drähte im Abstand d führen denselben Strom I in gleicher Richtung; die gegenseitige Kraft auf ein bestimmtes Stück beträgt F₁ = {F1} mN. Nun wird der Strom in einem der Drähte auf das {a}-Fache seines alten Wertes geändert und der Abstand der Drähte auf das {b}-Fache seines alten Wertes (der andere Strom bleibt gleich). Wie groß ist die neue gegenseitige Kraft F₂ auf dasselbe Stück, in mN?")),
          steps: X((w) => [
            w("F = 2·10⁻⁷ · I₁ · I₂ · ℓ / d olduğundan F, akımların çarpımıyla doğru, uzaklıkla ters orantılıdır.", "Since F = 2·10⁻⁷ · I₁ · I₂ · ℓ / d, the force is proportional to the product of the currents and inversely proportional to the distance.", "Da F = 2·10⁻⁷ · I₁ · I₂ · ℓ / d, ist die Kraft proportional zum Produkt der Ströme und umgekehrt proportional zum Abstand."),
            w("F₂ / F₁ = {a} / {b} = {=a/b:2} ⇒ F₂ = {F1} · {=a/b:2} = {=F1*a/b:1} mN.", "F₂ / F₁ = {a} / {b} = {=a/b:2} ⇒ F₂ = {F1} · {=a/b:2} = {=F1*a/b:1} mN.", "F₂ / F₁ = {a} / {b} = {=a/b:2} ⇒ F₂ = {F1} · {=a/b:2} = {=F1*a/b:1} mN."),
          ]),
        },
        { // k5 uzun tel + yakınındaki dikdörtgen çerçeve (aynı düzlem): net kuvvet
          vars: { s: S, I1: "pick(s, 10, 20, 30, 20, 40)", I2: "pick(s, 5, 5, 10, 10, 5)", l: "pick(s, 20, 30, 20, 10, 50)", a: "pick(s, 10, 5, 10, 20, 10)", b: "pick(s, 30, 15, 40, 30, 30)", F: "0.2 * I1 * I2 * l * (1 / a - 1 / (a + b))", d1: "0.2 * I1 * I2 * l / a", d2: "0.2 * I1 * I2 * l * (1 / a + 1 / (a + b))", d3: "0.2 * I1 * I2 * l / (a + b)", d4: "F / 2" },
          unit: "μN", decimals: 1,
          where: [isInt("F", 1), ...dist(["F", "d1", "d2", "d3", "d4"], 1)],
          answer: "F", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const k = Math.min(150 / (v.a + v.b), 90 / v.l), s = f.svg(320, 170), xw = 70, xn = xw + v.a * k, xf = xn + v.b * k, y0 = 24, y1 = y0 + v.l * k;
            s.add(f.line(xw, 10, xw, 160, "ln thick"), f.arrow(xw, 70, xw, 36, "acc"), f.text(xw - 12, 46, "I₁", { a: "end", size: 12 }), f.polyline([[xn, y0], [xf, y0], [xf, y1], [xn, y1], [xn, y0]], "ln"), f.arrow(xn, y1 - 6, xn, y0 + 6, "ln", 7), f.arrow(xf, y0 + 6, xf, y1 - 6, "ln", 7),
              f.text((xn + xf) / 2, (y0 + y1) / 2, "I₂", { size: 12, halo: true }), f.dimH(xw, xn, y1 + 14, "a", true, true), f.dimH(xn, xf, y1 + 34, "b", true, true), f.dimV(xf + 14, y0, y1, "ℓ", false, true),
              f.text(316, 30, "I₁ = " + f.$("I1") + " A", { a: "end", size: 11 }), f.text(316, 48, "I₂ = " + f.$("I2") + " A", { a: "end", size: 11 }), f.text(316, 100, "ℓ = " + f.$("l") + " cm", { a: "end", size: 11 }), f.text(316, 118, "a = " + f.$("a") + " cm", { a: "end", size: 11 }), f.text(316, 136, "b = " + f.$("b") + " cm", { a: "end", size: 11 }));
            return s;
          },
          text: X((w) => w("Çok uzun düz bir telden I₁ = {I1} A akım geçmektedir. Telin bulunduğu düzlemde, tele paralel kenarı ℓ = {l} cm olan dikdörtgen bir tel çerçeve bulunmaktadır; çerçevenin tele yakın kenarı telden a = {a} cm, uzak kenarı a + b uzaklıktadır (b = {b} cm). Çerçeveden I₂ = {I2} A akım, yakın kenarda I₁ ile aynı yönde olacak biçimde geçmektedir. Çerçeveye etkiyen net manyetik kuvvet kaç μN'dur? (μ₀ = 4π·10⁻⁷ T·m/A; çerçevenin tele dik kenarlarındaki kuvvetler birbirini götürür.)",
            "A very long straight wire carries a current of I₁ = {I1} A. In the plane of the wire lies a rectangular wire frame whose sides parallel to the wire have length ℓ = {l} cm; the near side of the frame is a = {a} cm from the wire and the far side is a + b away (b = {b} cm). A current I₂ = {I2} A flows in the frame, in the same direction as I₁ in the near side. What is the net magnetic force on the frame, in μN? (μ₀ = 4π·10⁻⁷ T·m/A; the forces on the sides perpendicular to the wire cancel.)",
            "Ein sehr langer gerader Draht führt einen Strom von I₁ = {I1} A. In der Ebene des Drahts liegt ein rechteckiger Drahtrahmen, dessen zum Draht parallele Seiten die Länge ℓ = {l} cm haben; die nahe Seite des Rahmens ist a = {a} cm vom Draht entfernt, die ferne Seite a + b (b = {b} cm). Im Rahmen fließt ein Strom I₂ = {I2} A, in der nahen Seite in gleicher Richtung wie I₁. Wie groß ist die resultierende Magnetkraft auf den Rahmen, in μN? (μ₀ = 4π·10⁻⁷ T·m/A; die Kräfte auf die zum Draht senkrechten Seiten heben sich auf.)")),
          steps: X((w) => [
            w("Yakın kenar I₁ ile aynı yönlü: çekilir. F_y = 2·10⁻⁷ · I₁ · I₂ · ℓ / a = {=0.2*I1*I2*l/a:1} μN. Uzak kenarda akım ters yönlü: itilir. F_u = 2·10⁻⁷ · I₁ · I₂ · ℓ / (a + b) = {=0.2*I1*I2*l/(a+b):1} μN.", "The near side carries current in the same direction as I₁: it is attracted. F_n = 2·10⁻⁷ · I₁ · I₂ · ℓ / a = {=0.2*I1*I2*l/a:1} μN. In the far side the current is opposite: it is repelled. F_f = 2·10⁻⁷ · I₁ · I₂ · ℓ / (a + b) = {=0.2*I1*I2*l/(a+b):1} μN.", "Die nahe Seite führt Strom in gleicher Richtung wie I₁: Sie wird angezogen. F_n = 2·10⁻⁷ · I₁ · I₂ · ℓ / a = {=0.2*I1*I2*l/a:1} μN. In der fernen Seite ist der Strom entgegengesetzt: Sie wird abgestoßen. F_f = 2·10⁻⁷ · I₁ · I₂ · ℓ / (a + b) = {=0.2*I1*I2*l/(a+b):1} μN."),
            w("İki kuvvet de telden çerçeveye doğru ya da tersine aynı doğrultudadır; yakın kenardaki daha büyük olduğundan net kuvvet F = {=0.2*I1*I2*l/a:1} − {=0.2*I1*I2*l/(a+b):1} = {=0.2*I1*I2*l*(1/a-1/(a+b)):1} μN (tele doğru).", "Both forces act along the same line (towards or away from the wire); the one on the near side is larger, so the net force is F = {=0.2*I1*I2*l/a:1} − {=0.2*I1*I2*l/(a+b):1} = {=0.2*I1*I2*l*(1/a-1/(a+b)):1} μN (towards the wire).", "Beide Kräfte wirken auf derselben Linie (zum Draht hin bzw. von ihm weg); die auf der nahen Seite ist größer, also ist die resultierende Kraft F = {=0.2*I1*I2*l/a:1} − {=0.2*I1*I2*l/(a+b):1} = {=0.2*I1*I2*l*(1/a-1/(a+b)):1} μN (zum Draht hin)."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }
})();
