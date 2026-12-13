// FİZİK · Vektörler, 9. sınıf 2. tur — Maarif 2026 (FİZ.9.2.3 aynı doğrultudaki vektörler, FİZ.9.2.4 toplama ve bileşenler):
//   1) taşıma arabasına aynı doğrultuda uygulanan dört kuvvetin bileşkesi (şekilli, mc, işaretli cevap),
//   2) gemiyi çeken iki römorkör: bileşkenin alabileceği değerler ve açıyla değişimi (şekilli, statements),
//   3) kuşbakışı iki iple çekilen sandık: bileşenlere ayırma ve bileşke (şekilli, yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8. Adım adım çözümler dosyanın sonundadır; tools/dogruluk.js bağımsız denetler.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "vektor", grade: 9, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };

  // ---------- 1) Taşıma arabası: aynı doğrultudaki dört kuvvet (FİZ.9.2.3) ----------
  // Sağ (+). Çeldiriciler: işaret hatası, büyüklükleri toplama, bir kuvvetin yönünü ters okuma (iki farklı kuvvet).
  const F = { values: [10, 15, 20, 25, 30, 35, 40, 45, 50, 60] }, D = { values: [-1, 1] };
  add({
    id: "fiz9-vektor-tasima-arabasi-dort-kuvvet", level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    outcome: "FİZ.9.2.3", beceri: ["FBAB8"],
    vars: {
      f1: F, f2: F, f3: F, f4: F, s1: D, s2: D, s3: D, s4: D,
      R: "s1 * f1 + s2 * f2 + s3 * f3 + s4 * f4",
      e1: "-R", e2: "f1 + f2 + f3 + f4", e3: "R - 2 * s1 * f1", e4: "R - 2 * s4 * f4",
    },
    where: ["R != 0", "s1 + s2 + s3 + s4 != 4", "s1 + s2 + s3 + s4 != -4", "f1 != f4", ...distinct(["R", "e1", "e2", "e3", "e4"], 0)],
    answer: "R", decimals: 0, unit: "N",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Düz ve yatay bir koridorda duran bir taşıma arabasına dört kişi aynı anda, şekildeki gibi yatay ve aynı doğrultuda kuvvet uyguluyor. Kuvvetlerin büyüklükleri ve yönleri şekilde gösterilmiştir. Sağ yön (+) kabul edildiğine göre arabaya etki eden bu dört kuvvetin bileşkesi kaç N'dur? (Yönünü işaretiyle belirtiniz.)",
      "Four people simultaneously apply horizontal forces along the same line to a hand truck standing in a straight, level corridor, as in the figure. The magnitudes and directions of the forces are shown. Taking the right as positive (+), what is the resultant of these four forces on the truck, in N? (Give its direction by the sign.)",
      "Vier Personen üben gleichzeitig waagerechte Kräfte entlang derselben Geraden auf einen Transportwagen in einem geraden, ebenen Flur aus (siehe Abbildung). Beträge und Richtungen der Kräfte sind eingezeichnet. Rechts ist positiv (+). Wie groß ist die resultierende Kraft dieser vier Kräfte auf den Wagen in N? (Richtung durch das Vorzeichen.)",
    ),
    // Kurgular: taşıma arabası, buzda kızak, sal, manevra vagonu, sahnede dekor platformu
    scenarios: [
      {},
      { text: T("Donmuş bir gölde duran bir yük kızağına dört kişi aynı anda, şekildeki gibi yatay ve aynı doğrultuda kuvvet uyguluyor; bazıları iterek, bazıları iple çekerek. Sağ yön (+) kabul edildiğine göre bu dört kuvvetin bileşkesi kaç N'dur? (Yönünü işaretiyle belirtiniz.)",
        "Four people simultaneously apply horizontal forces along one line to a cargo sledge standing on a frozen lake, as in the figure, some pushing and some pulling with ropes. Taking the right as positive (+), what is the resultant of these four forces, in N? (Give its direction by the sign.)",
        "Vier Personen üben gleichzeitig waagerechte Kräfte entlang einer Geraden auf einen Lastschlitten auf einem zugefrorenen See aus, wie abgebildet, manche schiebend, manche mit Seilen ziehend. Rechts ist positiv (+). Wie groß ist die Resultierende dieser vier Kräfte in N? (Richtung durch das Vorzeichen.)") },
      { text: T("Durgun bir derede yüzen bir sala aynı doğrultuda dört yatay kuvvet etki ediyor: iki kürekçinin kuvvetleri, rüzgârın kuvveti ve kıyıdan bir ipin çekme kuvveti. Kuvvetlerin büyüklükleri ve yönleri şekilde gösterilmiştir. Sağ yön (+) kabul edildiğine göre bu dört kuvvetin bileşkesi kaç N'dur? (Yönünü işaretiyle belirtiniz.)",
        "Four horizontal forces along one line act on a raft floating on a calm stream: the forces of two paddlers, the wind and a rope pulled from the bank. The figure shows their magnitudes and directions. Taking the right as positive (+), what is the resultant of these four forces, in N? (Give its direction by the sign.)",
        "Auf ein Floß in einem ruhigen Bach wirken vier waagerechte Kräfte entlang einer Geraden: zwei Paddler, der Wind und ein Seil vom Ufer. Die Abbildung zeigt Beträge und Richtungen. Rechts ist positiv (+). Wie groß ist die Resultierende dieser vier Kräfte in N? (Richtung durch das Vorzeichen.)") },
      { text: T("Bir istasyonda raylar üzerinde duran boş bir yük vagonunu dört işçi aynı anda, raylar doğrultusunda iterek ya da çekerek hareket ettirmeye çalışıyor. Kuvvetler şekilde gösterilmiştir. Sağ yön (+) kabul edildiğine göre bu dört kuvvetin bileşkesi kaç N'dur? (Yönünü işaretiyle belirtiniz.)",
        "At a station, four workers try to move an empty goods wagon standing on the rails by pushing or pulling it along the rails at the same time. The forces are shown in the figure. Taking the right as positive (+), what is the resultant of these four forces, in N? (Give its direction by the sign.)",
        "In einem Bahnhof versuchen vier Arbeiter, einen leeren Güterwagen auf den Schienen gleichzeitig entlang der Schienen schiebend oder ziehend zu bewegen. Die Kräfte sind eingezeichnet. Rechts ist positiv (+). Wie groß ist die Resultierende dieser vier Kräfte in N? (Richtung durch das Vorzeichen.)") },
      { text: T("Bir tiyatro sahnesinde tekerlekli bir dekor platformu, perde arasında dört sahne görevlisi tarafından aynı anda yatay ve aynı doğrultuda itilip çekiliyor. Kuvvetler şekilde gösterilmiştir. Sağ yön (+) kabul edildiğine göre bu dört kuvvetin bileşkesi kaç N'dur? (Yönünü işaretiyle belirtiniz.)",
        "On a theatre stage, a wheeled set platform is pushed and pulled horizontally along one line by four stagehands at the same time during the interval. The forces are shown in the figure. Taking the right as positive (+), what is the resultant of these four forces, in N? (Give its direction by the sign.)",
        "Auf einer Theaterbühne wird in der Pause eine fahrbare Kulissenplattform von vier Bühnenarbeitern gleichzeitig waagerecht entlang einer Geraden geschoben und gezogen. Die Kräfte sind eingezeichnet. Rechts ist positiv (+). Wie groß ist die Resultierende dieser vier Kräfte in N? (Richtung durch das Vorzeichen.)") },
    ],
    figure: (v, f) => {
      const s = f.svg(330, 186);
      const cx = 165, y0 = 110, half = 28, k = 1.15;
      const kg = v.kurgu || 1;
      if (kg === 2) s.add(f.line(10, y0 + 22, 320, y0 + 22, "thin"), f.nesne("sled", cx - half, y0 - 12, 2 * half, 34, ""));          // yük kızağı: tekersiz, kayaklı
      else if (kg === 3) s.add(f.path(`M10,${y0 + 20} q20,-6 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0`, "thin"), f.nesne("wood", cx - half, y0 - 8, 2 * half, 28, ""));   // sal: dalgalı su üstünde tahta
      else s.add(f.line(10, y0 + 22, 320, y0 + 22, "thin"), f.rect(cx - half, y0 - 12, 2 * half, 26, "obj", 3), f.circle(cx - 16, y0 + 17, 5), f.circle(cx + 16, y0 + 17, 5));
      const Fs = [[v.f1, v.s1], [v.f2, v.s2], [v.f3, v.s3], [v.f4, v.s4]];
      let nl = 0, nr = 0;
      Fs.forEach(([m, d], i) => {
        const row = d > 0 ? nr++ : nl++, yy = y0 - 22 - row * 24, L = m * k;
        const x1 = d > 0 ? cx + 4 : cx - 4, x2 = x1 + d * L;
        s.add(f.dashed(cx + d * 4, y0 - 12, cx + d * 4, yy), f.arrow(x1, yy, x2, yy, "acc"));
        s.add(f.text(x2 + d * 6, yy, "F_" + (i + 1) + " = " + f.n(m) + " N", { a: d > 0 ? "start" : "end", size: 11 }));
      });
      s.add(f.arrow(250, 160, 290, 160), f.text(296, 160, "+", { a: "start", cls: "mut" }));
      s.add(f.text(165, 181, f.t([{ tr: "Taşıma arabası", en: "Cart", de: "Transportwagen" }, { tr: "Yük kızağı", en: "Cargo sled", de: "Lastenschlitten" }, { tr: "Sal", en: "Raft", de: "Floß" }, { tr: "Yük vagonu", en: "Freight wagon", de: "Güterwagen" }, { tr: "Dekor platformu", en: "Set platform", de: "Bühnenplattform" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 2) Gemiyi çeken iki römorkör (FİZ.9.2.4) ----------
  // |F1 − F2| ≤ R ≤ F1 + F2; açı arttıkça R azalır; 90°'de R = √(F1² + F2²).
  add({
    id: "fiz9-vektor-romorkor-bileske-aralik-yargi", level: 2,
    outcome: "FİZ.9.2.4", beceri: ["FBAB10"],
    vars: {
      p: { min: 1, max: 5 },
      F1: "pick(p, 6, 9, 5, 8, 12)", F2: "pick(p, 8, 12, 12, 15, 16)", R90: "pick(p, 10, 15, 13, 17, 20)",
      s1: { values: [0, 1] }, o1: { values: [1, 2] }, a1: { min: 1, max: 3 },
      x1: "if(s1, F1 + F2 - a1, if(o1 == 1, F1 + F2 + a1, F2 - F1 - 1))",
      s2: { values: [0, 1] }, s3: { values: [0, 1] },
      x3: "if(s3, R90, F1 + F2)",
    },
    statements: [
      { text: T("Halatlar arasındaki açı uygun seçilerek bileşke kuvvet {x1} kN yapılabilir.",
        "By choosing a suitable angle between the ropes, the resultant force can be made {x1} kN.",
        "Durch einen passenden Winkel zwischen den Seilen kann die resultierende Kraft {x1} kN betragen."), truth: "x1 >= F2 - F1 and x1 <= F1 + F2" },
      { text: T("Halatlar arasındaki açı 0° ile 180° arasında büyütüldükçe bileşke kuvvetin büyüklüğü {if:s2|azalır|artar}.",
        "As the angle between the ropes is increased between 0° and 180°, the magnitude of the resultant {if:s2|decreases|increases}.",
        "Wird der Winkel zwischen den Seilen zwischen 0° und 180° vergrößert, so {if:s2|nimmt der Betrag der Resultierenden ab|nimmt der Betrag der Resultierenden zu}."), truth: "s2 == 1" },
      { text: T("Halatlar birbirine dik olduğunda bileşke kuvvetin büyüklüğü {x3} kN olur.",
        "When the ropes are perpendicular, the magnitude of the resultant is {x3} kN.",
        "Stehen die Seile senkrecht aufeinander, beträgt der Betrag der Resultierenden {x3} kN."), truth: "x3 == R90" },
    ],
    lures: [["1", "1 - s2", "x3 == F1 + F2"]],
    text: T(
      "Limana yanaşan bir gemi, iki römorkör tarafından iki halatla aynı noktasından yatay olarak çekiliyor. Römorkörlerin halatlara uyguladığı kuvvetlerin büyüklükleri F<sub>1</sub> = {F1} kN ve F<sub>2</sub> = {F2} kN'dur ve kaptanlar halatlar arasındaki θ açısını değiştirebiliyor. Buna göre,",
      "A ship coming into port is pulled horizontally at one point by two tugboats with two ropes. The tugs pull with forces of magnitude F<sub>1</sub> = {F1} kN and F<sub>2</sub> = {F2} kN, and the captains can change the angle θ between the ropes. Accordingly,",
      "Ein Schiff, das in den Hafen einläuft, wird an einem Punkt von zwei Schleppern mit zwei Seilen waagerecht gezogen. Die Schlepper ziehen mit F<sub>1</sub> = {F1} kN und F<sub>2</sub> = {F2} kN, und die Kapitäne können den Winkel θ zwischen den Seilen ändern. Demnach:",
    ),
    // Kurgular: gemi ve römorkörler, çamura saplanan kamyon, kanal mavnası, devrilmiş ağaç gövdesi, yüzer iskele
    scenarios: [
      {},
      { text: T("Çamura saplanan bir kamyon, aynı noktaya bağlanmış iki halatla iki traktör tarafından yatay olarak çekiliyor. Traktörlerin uyguladığı kuvvetlerin büyüklükleri F<sub>1</sub> = {F1} kN ve F<sub>2</sub> = {F2} kN'dur; sürücüler halatlar arasındaki θ açısını değiştirebiliyor. Buna göre,",
        "A lorry stuck in mud is pulled horizontally by two tractors with two ropes tied to the same point. The tractors pull with F<sub>1</sub> = {F1} kN and F<sub>2</sub> = {F2} kN; the drivers can change the angle θ between the ropes. Accordingly,",
        "Ein im Schlamm steckender Lastwagen wird von zwei Traktoren mit zwei Seilen, die am selben Punkt befestigt sind, waagerecht gezogen. Die Traktoren ziehen mit F<sub>1</sub> = {F1} kN und F<sub>2</sub> = {F2} kN; die Fahrer können den Winkel θ zwischen den Seilen ändern. Demnach:") },
      { text: T("Eski bir kanalda yük taşıyan bir mavna, iki kıyıdaki yollarda ilerleyen iki çekici araçla, mavnanın burnuna bağlı iki halatla çekiliyor. Halatlardaki kuvvetlerin büyüklükleri F<sub>1</sub> = {F1} kN ve F<sub>2</sub> = {F2} kN'dur; araçların kıyıdan uzaklığı değiştikçe halatlar arasındaki θ açısı değişebiliyor. Buna göre,",
        "A barge on an old canal is towed by two vehicles driving on the paths along both banks, with two ropes tied to the barge's bow. The rope forces are F<sub>1</sub> = {F1} kN and F<sub>2</sub> = {F2} kN; the angle θ between the ropes can change as the vehicles' positions change. Accordingly,",
        "Ein Lastkahn auf einem alten Kanal wird von zwei Fahrzeugen auf den Wegen beider Ufer mit zwei am Bug befestigten Seilen gezogen. Die Seilkräfte sind F<sub>1</sub> = {F1} kN und F<sub>2</sub> = {F2} kN; der Winkel θ zwischen den Seilen kann sich ändern. Demnach:") },
      { text: T("Fırtınada devrilen bir ağacın gövdesi, aynı noktasına bağlanmış iki halatla iki iş makinesi tarafından yatay olarak çekiliyor. Makinelerin uyguladığı kuvvetler F<sub>1</sub> = {F1} kN ve F<sub>2</sub> = {F2} kN büyüklüğündedir; operatörler halatlar arasındaki θ açısını ayarlayabiliyor. Buna göre,",
        "The trunk of a tree blown down in a storm is pulled horizontally by two machines with two ropes tied to the same point. The machines pull with F<sub>1</sub> = {F1} kN and F<sub>2</sub> = {F2} kN; the operators can adjust the angle θ between the ropes. Accordingly,",
        "Der Stamm eines im Sturm umgestürzten Baumes wird von zwei Baumaschinen mit zwei am selben Punkt befestigten Seilen waagerecht gezogen. Sie ziehen mit F<sub>1</sub> = {F1} kN und F<sub>2</sub> = {F2} kN; die Fahrer können den Winkel θ zwischen den Seilen einstellen. Demnach:") },
      { text: T("Bir limandaki yüzer iskele, aynı noktasına bağlı iki halatla iki ayrı çapaya bağlanmıştır. Fırtınada halatlar iskeleye F<sub>1</sub> = {F1} kN ve F<sub>2</sub> = {F2} kN büyüklüğünde yatay kuvvetler uyguluyor; çapaların yeri değiştirilerek halatlar arasındaki θ açısı ayarlanabiliyor. Buna göre,",
        "A floating pontoon in a harbour is tied at one point to two separate anchors by two ropes. In a storm the ropes exert horizontal forces F<sub>1</sub> = {F1} kN and F<sub>2</sub> = {F2} kN on it; moving the anchors changes the angle θ between the ropes. Accordingly,",
        "Ein Schwimmsteg im Hafen ist an einem Punkt mit zwei Seilen an zwei Ankern befestigt. Im Sturm üben die Seile waagerechte Kräfte F<sub>1</sub> = {F1} kN und F<sub>2</sub> = {F2} kN aus; durch Versetzen der Anker lässt sich der Winkel θ zwischen den Seilen ändern. Demnach:") },
    ],
    figure: (v, f) => {
      const s = f.svg(320, 186);
      s.add(v.kurgu === 1 ? f.poly([[20, 70], [120, 70], [140, 85], [120, 100], [20, 100]], "obj") : f.rect(60, 68, 80, 34, "obj", 4), f.dot(140, 85, 3));
      const a1 = -0.38, a2 = 0.42, L1 = 70 + v.F1 * 4, L2 = 70 + v.F2 * 4;
      const P1 = [140 + L1 * Math.cos(a1), 85 + L1 * Math.sin(a1)], P2 = [140 + L2 * Math.cos(a2), 85 + L2 * Math.sin(a2)];
      s.add(f.line(140, 85, P1[0], P1[1]), f.line(140, 85, P2[0], P2[1]));
      s.add(f.rect(P1[0] - 2, P1[1] - 9, 30, 16, "obj", 3), f.rect(P2[0] - 2, P2[1] - 9, 30, 16, "obj", 3));
      s.add(f.arrow(140, 85, 140 + 44 * Math.cos(a1), 85 + 44 * Math.sin(a1), "acc"), f.arrow(140, 85, 140 + 44 * Math.cos(a2), 85 + 44 * Math.sin(a2), "acc"));
      s.add(f.text(P1[0] - 6, P1[1] - 18, "F_1", { cls: "b" }), f.text(P2[0] - 6, P2[1] + 18, "F_2", { cls: "b" }));
      s.add(f.path(`M${140 + 26 * Math.cos(a1)},${85 + 26 * Math.sin(a1)} A26,26 0 0,1 ${140 + 26 * Math.cos(a2)},${85 + 26 * Math.sin(a2)}`, "thin"), f.text(176, 86, "θ", { cls: "mut" }));
      s.add(f.text(160, 181, f.t([{ tr: "Römorkörler", en: "Tugboats", de: "Schlepper" }, { tr: "Traktörler", en: "Tractors", de: "Traktoren" }, { tr: "Kanal mavnası", en: "Canal barge", de: "Kanalkahn" }, { tr: "İş makineleri", en: "Work machines", de: "Baumaschinen" }, { tr: "Yüzer iskele", en: "Floating pier", de: "Schwimmsteg" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 3) Yazılı: kuşbakışı iki iple çekilen sandık (FİZ.9.2.4) ----------
  QB.add({
    id: "yazili-vektor-sandik-iki-ip-bilesen", subject: "fizik", topic: "vektor", grade: 9, level: 2,
    outcome: "FİZ.9.2.4", beceri: ["FBAB10"],
    vars: {
      F1: { values: [10, 16, 20, 24, 30, 40] }, F2: { values: [10, 15, 20, 25, 30, 40, 50] }, a: { values: [37, 53] },
      m: { values: [1, 2, 3] },
      cs: "if(a == 37, 0.8, 0.6)", sn: "if(a == 37, 0.6, 0.8)",
      Fx: "F2 * cs", Fy: "F2 * sn", Rx: "F1 + Fx", R: "sqrt(Rx ^ 2 + Fy ^ 2)",
      Rm: "pick(m, sqrt((F1 + 10 + Fx) ^ 2 + Fy ^ 2), sqrt(F1 ^ 2 + F2 ^ 2), F1 + F2)",
    },
    text: T(
      "Düz bir zeminde duran ağır bir sandık, iki iple yatay olarak çekiliyor. Şekil, düzeneğin yukarıdan (kuşbakışı) görünümüdür: 1. ip doğu yönünde F<sub>1</sub> = {F1} N'luk, 2. ip ise doğu yönüyle {a}°'lik açı yapacak biçimde kuzeydoğuya doğru F<sub>2</sub> = {F2} N'luk kuvvet uyguluyor. Doğu yönü +x, kuzey yönü +y ekseni olarak alınıyor. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)",
      "A heavy crate standing on a level floor is pulled horizontally by two ropes. The figure is a top view: rope 1 pulls east with F<sub>1</sub> = {F1} N, rope 2 pulls towards the north-east with F<sub>2</sub> = {F2} N at {a}° to the east direction. East is the +x axis and north the +y axis. (sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8)",
      "Eine schwere Kiste auf ebenem Boden wird mit zwei Seilen waagerecht gezogen. Die Abbildung zeigt die Draufsicht: Seil 1 zieht nach Osten mit F<sub>1</sub> = {F1} N, Seil 2 nach Nordosten mit F<sub>2</sub> = {F2} N unter {a}° zur Ostrichtung. Osten ist die +x-Achse, Norden die +y-Achse. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)",
    ),
    // Kurgular: iki iple sandık, karda kızak, iskeleye çekilen kayık, rüzgâr ve akıntıdaki şişme bot, halı makinesi
    scenarios: [
      {},
      { text: T("Karla kaplı düz bir alanda bir kızak, iki çocuk tarafından iki iple yatay olarak çekiliyor. Şekil kuşbakışı görünümdür: 1. çocuk doğuya F<sub>1</sub> = {F1} N'luk, 2. çocuk doğuyla {a}°'lik açı yaparak kuzeydoğuya F<sub>2</sub> = {F2} N'luk kuvvet uyguluyor. Doğu yönü +x, kuzey yönü +y ekseni olarak alınıyor. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)",
        "On a flat snowy field, a sledge is pulled horizontally by two children with two ropes. The figure is a top view: child 1 pulls east with F<sub>1</sub> = {F1} N, child 2 pulls north-east with F<sub>2</sub> = {F2} N at {a}° to east. East is the +x axis and north the +y axis. (sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8)",
        "Auf einer ebenen Schneefläche ziehen zwei Kinder einen Schlitten mit zwei Seilen waagerecht. Die Abbildung zeigt die Draufsicht: Kind 1 zieht nach Osten mit F<sub>1</sub> = {F1} N, Kind 2 nach Nordosten mit F<sub>2</sub> = {F2} N unter {a}° zur Ostrichtung. Osten ist die +x-Achse, Norden die +y-Achse. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)") },
      { text: T("Durgun bir göldeki bir kayık, iskeleden iki kişi tarafından iki halatla yatay olarak çekiliyor. Kuşbakışı şekilde 1. halat doğuya F<sub>1</sub> = {F1} N'luk, 2. halat doğuyla {a}°'lik açıyla kuzeydoğuya F<sub>2</sub> = {F2} N'luk kuvvet uyguluyor. Doğu yönü +x, kuzey yönü +y ekseni olarak alınıyor. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)",
        "A rowing boat on a still lake is pulled horizontally from the jetty by two people with two ropes. In the top-view figure rope 1 pulls east with F<sub>1</sub> = {F1} N and rope 2 pulls north-east with F<sub>2</sub> = {F2} N at {a}° to east. East is the +x axis and north the +y axis. (sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8)",
        "Ein Ruderboot auf einem stillen See wird vom Steg aus von zwei Personen mit zwei Seilen waagerecht gezogen. In der Draufsicht zieht Seil 1 nach Osten mit F<sub>1</sub> = {F1} N, Seil 2 nach Nordosten mit F<sub>2</sub> = {F2} N unter {a}° zur Ostrichtung. Osten ist die +x-Achse, Norden die +y-Achse. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)") },
      { text: T("Durgun suda duran bir şişme bota yatayda iki kuvvet etki ediyor: rüzgâr doğuya F<sub>1</sub> = {F1} N'luk, su akıntısı ise doğuyla {a}°'lik açı yaparak kuzeydoğuya F<sub>2</sub> = {F2} N'luk kuvvet uyguluyor. Şekil kuşbakışı görünümdür. Doğu yönü +x, kuzey yönü +y ekseni olarak alınıyor. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)",
        "Two horizontal forces act on an inflatable boat on the water: the wind pushes east with F<sub>1</sub> = {F1} N and the current pushes north-east with F<sub>2</sub> = {F2} N at {a}° to east. The figure is a top view. East is the +x axis and north the +y axis. (sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8)",
        "Auf ein Schlauchboot wirken zwei waagerechte Kräfte: Der Wind drückt nach Osten mit F<sub>1</sub> = {F1} N, die Strömung nach Nordosten mit F<sub>2</sub> = {F2} N unter {a}° zur Ostrichtung. Die Abbildung zeigt die Draufsicht. Osten ist die +x-Achse, Norden die +y-Achse. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)") },
      { text: T("Bir halı yıkama makinesi, iki görevli tarafından iki tutamağından yatay olarak çekiliyor. Kuşbakışı şekilde 1. görevli doğuya F<sub>1</sub> = {F1} N'luk, 2. görevli doğuyla {a}°'lik açı yaparak kuzeydoğuya F<sub>2</sub> = {F2} N'luk kuvvet uyguluyor. Doğu yönü +x, kuzey yönü +y ekseni olarak alınıyor. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)",
        "A carpet-cleaning machine is pulled horizontally by two workers at its two handles. In the top-view figure worker 1 pulls east with F<sub>1</sub> = {F1} N and worker 2 pulls north-east with F<sub>2</sub> = {F2} N at {a}° to east. East is the +x axis and north the +y axis. (sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8)",
        "Eine Teppichreinigungsmaschine wird von zwei Mitarbeitern an zwei Griffen waagerecht gezogen. In der Draufsicht zieht Person 1 nach Osten mit F<sub>1</sub> = {F1} N, Person 2 nach Nordosten mit F<sub>2</sub> = {F2} N unter {a}° zur Ostrichtung. Osten ist die +x-Achse, Norden die +y-Achse. (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)") },
    ],
    figure: (v, f) => {
      const s = f.svg(320, 206);
      const ox = 90, oy = 146, k = 2.4, rad = (v.a * Math.PI) / 180; const ra = Math.min(30, Math.round(0.6 * v.F2 * k));
      s.add(f.grid(20, 20, 14, 7, 20), f.box(ox - 22, oy - 14, 44, 28, ""));
      s.add(f.arrow(ox + 22, oy, ox + 22 + v.F1 * k, oy, "acc"), f.text(ox + 22 + v.F1 * k + 6, oy + 12, "F_1", { cls: "b", a: "start" }));
      const ex = ox + 16 + v.F2 * k * Math.cos(rad), ey = oy - 14 - v.F2 * k * Math.sin(rad);
      s.add(f.arrow(ox + 16, oy - 14, ex, ey, "acc"), f.text(ex + 8, ey, "F_2", { cls: "b", a: "start" }));
      s.add(f.path(`M${ox + 16 + ra},${oy - 14} A${ra},${ra} 0 0,0 ${ox + 16 + ra * Math.cos(rad)},${oy - 14 - ra * Math.sin(rad)}`, "thin"), f.text(ox + 56, oy - 24, f.n(v.a) + "°", { cls: "mut", size: 11, a: "start" }));
      s.add(f.arrow(34, 56, 66, 56), f.text(70, 56, "+x", { cls: "mut", size: 10, a: "start" }), f.arrow(34, 56, 34, 24), f.text(40, 26, "+y", { cls: "mut", size: 10, a: "start" }));
      s.add(f.text(160, 201, f.t([{ tr: "Sandık", en: "Crate", de: "Kiste" }, { tr: "Kızak", en: "Sled", de: "Schlitten" }, { tr: "Kayık", en: "Rowing boat", de: "Ruderboot" }, { tr: "Şişme bot", en: "Inflatable boat", de: "Schlauchboot" }, { tr: "Halı yıkama makinesi", en: "Carpet washer", de: "Teppichwäscher" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "N", answer: "Fx", decimals: 0,
        text: T("F<sub>2</sub> kuvvetinin x bileşeni kaç N'dur?", "What is the x-component of F<sub>2</sub>, in N?", "Wie groß ist die x-Komponente von F<sub>2</sub> in N?"),
        solution: T("F<sub>2x</sub> = F<sub>2</sub> · cos {a}° = {F2} · {cs} = {Fx} N.", "F<sub>2x</sub> = F<sub>2</sub> · cos {a}° = {F2} · {cs} = {Fx} N.", "F<sub>2x</sub> = F<sub>2</sub> · cos {a}° = {F2} · {cs} = {Fx} N."),
      },
      {
        kind: "number", points: 2, unit: "N", answer: "Fy", decimals: 0,
        text: T("F<sub>2</sub> kuvvetinin y bileşeni kaç N'dur?", "What is the y-component of F<sub>2</sub>, in N?", "Wie groß ist die y-Komponente von F<sub>2</sub> in N?"),
        solution: T("F<sub>2y</sub> = F<sub>2</sub> · sin {a}° = {F2} · {sn} = {Fy} N.", "F<sub>2y</sub> = F<sub>2</sub> · sin {a}° = {F2} · {sn} = {Fy} N.", "F<sub>2y</sub> = F<sub>2</sub> · sin {a}° = {F2} · {sn} = {Fy} N."),
      },
      {
        kind: "number", points: 3, unit: "N", answer: "R", decimals: 1,
        text: T("İki kuvvetin bileşkesinin büyüklüğü kaç N'dur?", "What is the magnitude of the resultant of the two forces, in N?", "Wie groß ist der Betrag der Resultierenden der beiden Kräfte in N?"),
        solution: T("R<sub>x</sub> = {F1} + {Fx} = {Rx} N, R<sub>y</sub> = 0 + {Fy} = {Fy} N. R = √({Rx}² + {Fy}²) ≈ {R:1} N.",
          "R<sub>x</sub> = {F1} + {Fx} = {Rx} N, R<sub>y</sub> = 0 + {Fy} = {Fy} N. R = √({Rx}² + {Fy}²) ≈ {R:1} N.",
          "R<sub>x</sub> = {F1} + {Fx} = {Rx} N, R<sub>y</sub> = 0 + {Fy} = {Fy} N. R = √({Rx}² + {Fy}²) ≈ {R:1} N."),
      },
      {
        kind: "select", points: 1,
        text: T("{if:m == 1|F<sub>1</sub> kuvveti 10 N artırılırsa|{if:m == 2|F<sub>2</sub> kuvvetinin büyüklüğü değişmeden yönü tam kuzeye çevrilirse|F<sub>2</sub> kuvvetinin büyüklüğü değişmeden yönü tam doğuya çevrilirse}} bileşke kuvvetin büyüklüğü nasıl değişir?",
          "How does the magnitude of the resultant change if {if:m == 1|F<sub>1</sub> is increased by 10 N|{if:m == 2|F<sub>2</sub> is turned to point due north, its size unchanged|F<sub>2</sub> is turned to point due east, its size unchanged}}?",
          "Wie ändert sich der Betrag der Resultierenden, wenn {if:m == 1|F<sub>1</sub> um 10 N vergrößert wird|{if:m == 2|F<sub>2</sub> bei gleichem Betrag genau nach Norden gedreht wird|F<sub>2</sub> bei gleichem Betrag genau nach Osten gedreht wird}}?"),
        change: { before: "R", after: "Rm" },
        solution: T("{if:m == 1|R<sub>x</sub> 10 N artar, R<sub>y</sub> aynı kalır|{if:m == 2|Kuvvetler arasındaki açı {a}°'den 90°'ye büyür|Kuvvetler aynı yönde olur, açı 0°'ye iner}}: yeni bileşke ≈ {Rm:1} N, önceki {R:1} N.",
          "{if:m == 1|R<sub>x</sub> grows by 10 N, R<sub>y</sub> stays|{if:m == 2|The angle between the forces grows from {a}° to 90°|The forces point the same way, the angle drops to 0°}}: new resultant ≈ {Rm:1} N, before {R:1} N.",
          "{if:m == 1|R<sub>x</sub> wächst um 10 N, R<sub>y</sub> bleibt|{if:m == 2|Der Winkel zwischen den Kräften wächst von {a}° auf 90°|Die Kräfte zeigen in dieselbe Richtung, der Winkel sinkt auf 0°}}: neue Resultierende ≈ {Rm:1} N, vorher {R:1} N."),
      },
      {
        kind: "text", points: 3,
        text: T("Bileşkeyi paralelkenar yöntemiyle çizerek bulmak isteyen bir öğrencinin hangi adımları izlemesi gerektiğini yazınız. Bileşenlere ayırma yönteminin bu soruda neden kolaylık sağladığını açıklayınız.",
          "Write the steps a student should follow to find the resultant by drawing with the parallelogram method. Explain why resolving into components makes this problem easier.",
          "Beschreibe die Schritte, mit denen man die Resultierende zeichnerisch mit dem Parallelogrammverfahren findet. Erkläre, warum die Zerlegung in Komponenten diese Aufgabe erleichtert."),
        model: T("İki kuvvet aynı başlangıç noktasından, ölçekli olarak çizilir. Her kuvvetin ucundan ötekine paralel bir doğru çizilerek paralelkenar tamamlanır. Başlangıç noktasından karşı köşeye çizilen köşegen bileşkedir; uzunluğu ölçekle çevrilerek büyüklük bulunur. Bileşenlere ayırınca x ve y bileşenleri ayrı ayrı toplanır (aynı doğrultudaki vektörler gibi), sonra dik iki bileşenden Pisagor ile büyüklük hesaplanır; açı ölçmeye ya da hassas çizime gerek kalmaz.",
          "Draw both forces to scale from the same starting point. Through the tip of each force draw a line parallel to the other to complete the parallelogram. The diagonal from the starting point to the opposite corner is the resultant; its length, converted with the scale, gives the magnitude. With components, the x- and y-parts are added separately (like vectors on one line), then Pythagoras gives the magnitude from two perpendicular parts; no angle measuring or precise drawing is needed.",
          "Beide Kräfte maßstabsgerecht vom selben Anfangspunkt zeichnen. Durch die Spitze jeder Kraft eine Parallele zur anderen ziehen und so das Parallelogramm ergänzen. Die Diagonale vom Anfangspunkt zur gegenüberliegenden Ecke ist die Resultierende; ihre Länge ergibt mit dem Maßstab den Betrag. Bei Komponenten werden x- und y-Anteile getrennt addiert (wie Vektoren auf einer Geraden), dann liefert Pythagoras den Betrag aus zwei senkrechten Anteilen; Winkelmessen oder genaues Zeichnen entfällt."),
        rubric: [
          { points: 1, text: T("Kuvvetleri aynı noktadan ölçekli çizmeyi belirtir.", "Mentions drawing the forces to scale from one point.", "Nennt das maßstabsgerechte Zeichnen ab einem Punkt.") },
          { points: 1, text: T("Paralel çizip köşegenin bileşke olduğunu belirtir.", "Mentions drawing parallels and that the diagonal is the resultant.", "Nennt Parallelen und dass die Diagonale die Resultierende ist.") },
          { points: 1, text: T("Bileşenlerin dik eksenlerde ayrı toplandığını ve Pisagor ile hesaplandığını açıklar.", "Explains that components are added separately on perpendicular axes and combined with Pythagoras.", "Erklärt getrennte Addition der Komponenten auf senkrechten Achsen und Pythagoras.") },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  const sg = (k) => `{if:s${k} > 0|+|−}`;
  QB.solve({
    "fiz9-vektor-tasima-arabasi-dort-kuvvet": {
      tr: [
        "Kuvvetlerin hepsi aynı doğrultudadır; sağa doğru olanlar (+), sola doğru olanlar (−) işaretle yazılır.",
        `R = ${sg(1)}{f1} ${sg(2)} {f2} ${sg(3)} {f3} ${sg(4)} {f4}`.replace("R = {if:s1 > 0|+|−}", "R = {if:s1 > 0||−}") + " = {R} N.",
        "Bileşke {if:R > 0|sağa|sola} doğrudur ve büyüklüğü {=abs(R)} N'dur. (Büyüklükleri doğrudan toplamak, {e2} N, yönleri yok sayar.)",
      ],
      en: [
        "All forces lie on one line; those to the right get (+), those to the left (−).",
        `R = ${sg(1)}{f1} ${sg(2)} {f2} ${sg(3)} {f3} ${sg(4)} {f4}`.replace("R = {if:s1 > 0|+|−}", "R = {if:s1 > 0||−}") + " = {R} N.",
        "The resultant points to the {if:R > 0|right|left}; its magnitude is {=abs(R)} N. (Simply adding the magnitudes, {e2} N, ignores the directions.)",
      ],
      de: [
        "Alle Kräfte liegen auf einer Geraden; nach rechts (+), nach links (−).",
        `R = ${sg(1)}{f1} ${sg(2)} {f2} ${sg(3)} {f3} ${sg(4)} {f4}`.replace("R = {if:s1 > 0|+|−}", "R = {if:s1 > 0||−}") + " = {R} N.",
        "Die Resultierende zeigt nach {if:R > 0|rechts|links}; ihr Betrag ist {=abs(R)} N. (Einfaches Addieren der Beträge, {e2} N, übersieht die Richtungen.)",
      ],
    },
    "fiz9-vektor-romorkor-bileske-aralik-yargi": {
      tr: [
        "İki kuvvetin bileşkesi, aralarındaki açı 0° iken en büyük (F<sub>1</sub> + F<sub>2</sub> = {=F1+F2} kN), 180° iken en küçüktür (F<sub>2</sub> − F<sub>1</sub> = {=F2-F1} kN). Arada her değeri alabilir.",
        "I. {x1} kN bu aralıkta {if:x1 >= F2 - F1 and x1 <= F1 + F2|olduğu için yargı doğrudur|olmadığı için yargı yanlıştır}.",
        "II. Açı büyüdükçe kuvvetler birbirini daha az destekler; bileşke azalır → yargı {if:s2|doğru|yanlış}.",
        "III. Dik kuvvetlerde R = √({F1}² + {F2}²) = √{=F1*F1+F2*F2} = {R90} kN → yargı {if:s3|doğru|yanlış (kuvvetler skaler gibi toplanmış)}.",
      ],
      en: [
        "The resultant is largest at 0° (F<sub>1</sub> + F<sub>2</sub> = {=F1+F2} kN) and smallest at 180° (F<sub>2</sub> − F<sub>1</sub> = {=F2-F1} kN); it can take any value in between.",
        "I. {x1} kN {if:x1 >= F2 - F1 and x1 <= F1 + F2|is in this range, so the statement is true|is outside this range, so the statement is false}.",
        "II. A larger angle means the forces support each other less; the resultant decreases → statement {if:s2|true|false}.",
        "III. For perpendicular forces R = √({F1}² + {F2}²) = √{=F1*F1+F2*F2} = {R90} kN → statement {if:s3|true|false (forces added like scalars)}.",
      ],
      de: [
        "Die Resultierende ist bei 0° am größten (F<sub>1</sub> + F<sub>2</sub> = {=F1+F2} kN) und bei 180° am kleinsten (F<sub>2</sub> − F<sub>1</sub> = {=F2-F1} kN); dazwischen ist jeder Wert möglich.",
        "I. {x1} kN {if:x1 >= F2 - F1 and x1 <= F1 + F2|liegt in diesem Bereich, die Aussage ist richtig|liegt außerhalb, die Aussage ist falsch}.",
        "II. Je größer der Winkel, desto weniger unterstützen sich die Kräfte; die Resultierende nimmt ab → Aussage {if:s2|richtig|falsch}.",
        "III. Senkrechte Kräfte: R = √({F1}² + {F2}²) = √{=F1*F1+F2*F2} = {R90} kN → Aussage {if:s3|richtig|falsch (Kräfte wie Skalare addiert)}.",
      ],
    },
  });
})();
