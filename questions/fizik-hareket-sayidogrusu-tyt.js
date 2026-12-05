// FİZİK · Hareket, sayı doğrusunda konum / yer değiştirme / yol (Maarif 2026, FİZ.9.2.6; TYT):
//   1) K→L→M gidiş-dönüş: alınan yol ya da yer değiştirmenin büyüklüğü (şekilli, mc),
//   2) K→L→M→N üç etaplı hareket: ortalama sürat ya da ortalama hızın büyüklüğü (şekilli, mc).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "hareket", grade: 9, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;

  // Ortak sahne: zemin + hareketli (başlangıç noktasında) + sayı doğrusu (m); noktalar iki sıra etiketli.
  const sahne = (kind, zem, ow, oh) => (v, f) => {
    const pts = ["x0", "x1", "x2", "x3"].filter((k) => v[k] !== undefined).map((k, i) => ({ x: v[k], n: "KLMN"[i] }));
    const s = f.svg(300, 190), gy = 84, ay = 116, X = (x) => 150 + x * 4.6;
    s.add(f.zemin(zem, 8, 292, gy), f.nesne(kind, X(pts[0].x) - ow / 2, gy - oh, ow, oh, ""));
    s.add(f.line(8, ay, 292, ay));
    for (let t = -30; t <= 30; t += 10) s.add(f.line(X(t), ay - 3, X(t), ay + 3, "thin"), f.text(X(t), ay - 8, String(t).replace("-", "−"), { cls: "mut", size: 9 }));
    // Etiket satırı: yakın noktalar farklı satıra (aynı satırda >= 46 px, en çok 4 satır).
    const rows = [];
    pts.forEach((p, i) => {
      let r = 0;
      while (r < 3 && rows.some((q, j) => q === r && Math.abs(X(pts[j].x) - X(p.x)) < 46)) r++;
      rows.push(r);
    });
    pts.forEach((p, i) => {
      const ty = ay + 26 + 14 * rows[i];
      s.add(f.line(X(p.x), ay, X(p.x), ty - 10, "thin"), f.dot(X(p.x), ay, 3.5), f.text(X(p.x), ty, p.n + ": " + String(p.x).replace("-", "−"), { size: 11, cls: "b", halo: true }));
    });
    s.add(f.text(292, ay + 14, "m", { a: "end", cls: "mut", size: 10 }));
    return s;
  };

  // ---------- 1) Gidiş-dönüş: yol ve yer değiştirme ----------
  const Q1 = (a, b, c) => T(a, b, c);
  add({
    id: "fiz9-hareket-sayi-dogrusu-yol-yer-degistirme", level: 1,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      sg: { values: [1, -1] }, d1: { min: 6, max: 24 }, d2: { min: 6, max: 24 }, x0: { min: -10, max: 10 }, q: { values: [1, 2] },
      x1: "x0 + sg * d1", x2: "x1 - sg * d2",
      A: "if(q == 1, d1 + d2, abs(d1 - d2))",
      e1: "if(q == 1, abs(d1 - d2), d1 + d2)", e2: "d1", e3: "abs(x2)", e4: "if(q == 1, d1 + d2 + abs(x0), abs(x2 - x0) + d2)",
    },
    where: ["abs(d1 - d2) >= 8", "abs(x1) <= 28", "abs(x2) <= 28", ...distinct(["A", "e1", "e2", "e3", "e4"], 0)],
    answer: "A", decimals: 0, unit: "m",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Demir yolu hattı boyunca işaretli konum ekseni çizilmiştir. Hattın K noktasında duran bir vagon önce L noktasına, ardından M noktasına itilip durduruluyor. Konumlar şekilde metre cinsinden verilmiştir. Vagonun {if:q == 1|aldığı yol kaç metredir?|yer değiştirmesinin büyüklüğü kaç metredir?}",
      "A position axis marked in metres is drawn along a railway line. A wagon standing at point K on the line is first pushed to point L and then to point M, where it is stopped. The positions are given in the figure in metres. What is the {if:q == 1|distance travelled by the wagon, in metres?|magnitude of the wagon's displacement, in metres?}",
      "Entlang einer Bahnstrecke ist eine Ortsachse in Metern eingezeichnet. Ein Waggon am Punkt K wird zuerst zum Punkt L und dann zum Punkt M geschoben und dort angehalten. Die Orte sind in der Abbildung in Metern angegeben. Wie groß ist {if:q == 1|der zurückgelegte Weg des Waggons in Metern?|der Betrag der Verschiebung des Waggons in Metern?}"
    ),
    figure: sahne("wagon", "ray", 36, 22),
    // Kurgular: vagon (ray), depo robotu (beton), kitap arabası (parke), kızak (kar), hokey diski (buz)
    scenarios: [
      {},
      { figure: sahne("robot", "beton", 26, 24),
        text: T("Bir deponun koridoru boyunca konum ekseni boyanmıştır. K noktasındaki kargo robotu önce L paletinin önüne, sonra M raf kapısına gidip bekliyor. Noktaların konumları şekilde metre cinsinden gösterilmiştir. Robotun {if:q == 1|katettiği yol kaç metredir?|yer değiştirmesinin büyüklüğü kaç metredir?}",
          "A position axis is painted along the aisle of a warehouse. A cargo robot at K first drives to the front of pallet L, then to shelf door M, and waits there. The positions of the points are shown in the figure in metres. What is the {if:q == 1|distance covered by the robot, in metres?|magnitude of the robot's displacement, in metres?}",
          "Entlang des Gangs eines Lagers ist eine Ortsachse aufgemalt. Ein Transportroboter fährt von K zuerst vor Palette L, dann zur Regaltür M und wartet dort. Die Orte der Punkte sind in der Abbildung in Metern angegeben. Wie groß ist {if:q == 1|der vom Roboter zurückgelegte Weg in Metern?|der Betrag der Verschiebung des Roboters in Metern?}") },
      { figure: sahne("cart", "parke", 32, 22),
        text: T("Bir kütüphanenin parke koridorunda konumlar metre cinsinden işaretlenmiştir. Görevli, K rafının yanındaki kitap arabasını önce L masasına kadar, sonra iadeleri toplamak için M noktasına kadar sürüyor. Şekildeki konumlara göre arabanın {if:q == 1|yolu kaç metredir?|yer değiştirmesinin büyüklüğü kaç metredir?}",
          "Positions are marked in metres along the parquet corridor of a library. An attendant pushes the book trolley from beside shelf K first to desk L and then to point M to collect returns. Using the positions in the figure, what is the {if:q == 1|trolley's distance travelled, in metres?|magnitude of the trolley's displacement, in metres?}",
          "Im Parkettflur einer Bibliothek sind Orte in Metern markiert. Eine Mitarbeiterin schiebt den Bücherwagen von Regal K zuerst zum Tisch L und dann zum Punkt M, um Rückgaben einzusammeln. Wie groß ist nach den Orten in der Abbildung {if:q == 1|der Weg des Wagens in Metern?|der Betrag der Verschiebung des Wagens in Metern?}") },
      { figure: sahne("sled", "kar", 38, 22),
        text: T("Karla kaplı düz bir yamaçta kayak merkezinin personeli, yakıt kızağını K direğinden L direğine, orada yükünü aldıktan sonra M direğine çekiyor. Direklerin konumları şekilde metre cinsinden gösterilmiştir. Kızağın {if:q == 1|aldığı yol kaç metredir?|yer değiştirmesinin büyüklüğü kaç metredir?}",
          "On a straight snow-covered slope, a ski-resort worker tows a fuel sled from pole K to pole L and, after picking up a load there, on to pole M. The positions of the poles are shown in the figure in metres. What is the {if:q == 1|distance covered by the sled, in metres?|magnitude of the sled's displacement, in metres?}",
          "Auf einem geraden, verschneiten Hang zieht ein Mitarbeiter des Skigebiets einen Tankschlitten von Mast K zu Mast L und nach dem Aufladen weiter zu Mast M. Die Orte der Masten sind in der Abbildung in Metern angegeben. Wie groß ist {if:q == 1|der vom Schlitten zurückgelegte Weg in Metern?|der Betrag der Verschiebung des Schlittens in Metern?}") },
      { figure: sahne("puck", "buz", 28, 18),
        text: T("Buz pateni pistinin kenarına metre cinsinden konum ekseni çizilmiştir. Antrenör K noktasındaki hokey diskine vuruyor; disk önce L çizgisine kadar gidip banttan geri seker, sonra M noktasında duruyor. Şekildeki konumlara göre diskin {if:q == 1|aldığı yol kaç metredir?|yer değiştirmesinin büyüklüğü kaç metredir?}",
          "A position axis in metres is drawn beside an ice rink. The coach hits a puck at point K; it slides to line L, bounces back off the boards and finally stops at point M. Using the positions in the figure, what is the {if:q == 1|distance travelled by the puck, in metres?|magnitude of the puck's displacement, in metres?}",
          "Neben einer Eisbahn ist eine Ortsachse in Metern gezeichnet. Der Trainer schlägt einen Puck am Punkt K an; er gleitet bis zur Linie L, prallt von der Bande zurück und bleibt schließlich am Punkt M liegen. Wie groß ist nach den Orten in der Abbildung {if:q == 1|der vom Puck zurückgelegte Weg in Metern?|der Betrag der Verschiebung des Pucks in Metern?}") },
    ],
  });

  // ---------- 2) Üç etap: ortalama sürat ve ortalama hız ----------
  add({
    id: "fiz9-hareket-sayi-dogrusu-ortalama-surat-hiz", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      sg: { values: [1, -1] }, d1: { min: 6, max: 20 }, d2: { min: 6, max: 22 }, d3: { min: 4, max: 20 }, x0: { min: -8, max: 8 },
      t: { values: [4, 5, 8, 10] }, q: { values: [1, 2] },
      x1: "x0 + sg * d1", x2: "x1 - sg * d2", x3: "x2 + sg * d3",
      yol: "d1 + d2 + d3", net: "abs(d1 - d2 + d3)",
      A: "if(q == 1, yol, net) / t",
      e1: "if(q == 1, net, yol) / t", e2: "abs(x3) / t", e3: "abs(d1 - d2 - d3) / t", e4: "(if(q == 1, yol, net) / t) * 2",
    },
    where: ["abs(d1 - d2) >= 8", "abs(d2 - d3) >= 8", "net >= 2", "abs(x1) <= 28", "abs(x2) <= 28", "abs(x3) <= 28", "d1 + d2 + d3 <= 60",
      isInt("100 * A"), "A <= 12", ...distinct(["A", "e1", "e2", "e3", "e4"], 2)],
    answer: "A", decimals: 2, unit: "m/s",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Doğrusal bir yolda K noktasından geçen bir bisikletli önce L'ye, oradan M'ye, sonra N'ye gidip N'de duruyor. Bisikletlinin K'den çıkışından N'de durmasına kadar geçen süre {t} saniyedir. Noktaların konumları şekilde metre cinsinden gösterilmiştir. Bisikletlinin bu hareket boyunca {if:q == 1|ortalama sürati kaç m/s'dir?|ortalama hızının büyüklüğü kaç m/s'dir?}",
      "A cyclist passes point K on a straight road, rides to L, then to M, then to N and stops at N. The time from leaving K to stopping at N is {t} s. The positions of the points are shown in the figure in metres. What is the cyclist's {if:q == 1|average speed over this motion, in m/s?|magnitude of average velocity over this motion, in m/s?}",
      "Ein Radfahrer fährt auf einer geraden Straße an Punkt K los, dann nach L, weiter nach M und nach N, wo er anhält. Die Zeit vom Start in K bis zum Halt in N beträgt {t} s. Die Orte der Punkte sind in der Abbildung in Metern angegeben. Wie groß ist {if:q == 1|das Durchschnittstempo des Radfahrers bei dieser Bewegung in m/s?|der Betrag der mittleren Geschwindigkeit des Radfahrers bei dieser Bewegung in m/s?}"
    ),
    figure: sahne("cart", "beton", 30, 20),
    // Kurgular: bisikletli, tren, vinç arabası, oyuncak araba, yük arabası
    scenarios: [
      {},
      { figure: sahne("wagon", "ray", 36, 22),
        text: T("Bir manevra hattında lokomotif K noktasından hareket edip ilk olarak L, ardından M ve en sonunda N makasına gidiyor ve orada duruyor. Hareket {t} s sürüyor. Makasların konumları şekilde metre cinsinden gösterilmiştir. Bu hareketin {if:q == 1|ortalama sürati kaç m/s'dir?|ortalama hızının büyüklüğü kaç m/s'dir?}",
          "On a shunting track a locomotive leaves point K, goes first to switch L, then to M and finally to N, where it stops. The motion takes {t} s. The positions of the switches are shown in the figure in metres. What is the {if:q == 1|average speed of this motion, in m/s?|magnitude of the average velocity of this motion, in m/s?}",
          "Auf einem Rangiergleis fährt eine Lokomotive von Punkt K los, zuerst zur Weiche L, dann zu M und schließlich zu N, wo sie hält. Die Bewegung dauert {t} s. Die Orte der Weichen sind in der Abbildung in Metern angegeben. Wie groß ist {if:q == 1|das Durchschnittstempo dieser Bewegung in m/s?|der Betrag der mittleren Geschwindigkeit dieser Bewegung in m/s?}") },
      { figure: sahne("robot", "parke", 26, 24),
        text: T("Bir müzede rehberlik yapan robot, K noktasındaki girişten başlayıp sırasıyla L, M ve N eserlerinin önünde durarak koridorda ilerliyor; N'deki durağında turu bitiriyor. Başlangıçtan bitişe {t} s geçiyor. Konumlar şekilde metre cinsindendir. Robotun {if:q == 1|ortalama sürati kaç m/s'dir?|ortalama hızının büyüklüğü kaç m/s'dir?}",
          "A guide robot in a museum starts at the entrance at K and moves along the corridor, stopping in front of exhibits L, M and N in turn, and ends its tour at N. {t} s pass from start to finish. The positions are in metres in the figure. What is the robot's {if:q == 1|average speed, in m/s?|magnitude of average velocity, in m/s?}",
          "Ein Führungsroboter in einem Museum startet am Eingang bei K, hält nacheinander vor den Exponaten L, M und N im Korridor an und beendet seine Tour bei N. Vom Start bis zum Ende vergehen {t} s. Die Orte sind in der Abbildung in Metern angegeben. Wie groß ist {if:q == 1|das Durchschnittstempo des Roboters in m/s?|der Betrag der mittleren Geschwindigkeit des Roboters in m/s?}") },
      { figure: sahne("sled", "kar", 38, 22),
        text: T("Kutup araştırma istasyonunda bir kızak, K çadırından yüklenip L, M ve N işaret bayraklarına sırayla uğrayarak N'de durdurulmuştur. Kızağın hareketi {t} s sürmüştür ve bayrakların konumu şekilde metre olarak verilmiştir. Kızağın bu yolculuktaki {if:q == 1|ortalama sürati kaç m/s'dir?|ortalama hızının büyüklüğü kaç m/s'dir?}",
          "At a polar research station a sled is loaded at tent K, passes marker flags L, M and N in turn and is stopped at N. The sled's motion lasted {t} s, and the flag positions are given in the figure in metres. What is the sled's {if:q == 1|average speed on this trip, in m/s?|magnitude of average velocity on this trip, in m/s?}",
          "An einer Polarstation wird ein Schlitten am Zelt K beladen, passiert nacheinander die Markierungsfahnen L, M und N und wird bei N gestoppt. Die Fahrt dauerte {t} s; die Orte der Fahnen sind in der Abbildung in Metern angegeben. Wie groß ist {if:q == 1|das Durchschnittstempo des Schlittens auf dieser Fahrt in m/s?|der Betrag der mittleren Geschwindigkeit des Schlittens auf dieser Fahrt in m/s?}") },
      { figure: sahne("puck", "buz", 28, 18),
        text: T("Curling salonunda kayan bir taş K çizgisinden fırlatılıyor; L, M ve N işaretlerinden sırayla geçerken fırçalama ve çarpışmalarla yön değiştirip N'de duruyor. Bu {t} s süren hareketin konumları şekilde metre cinsinden gösterilmiştir. Taşın {if:q == 1|ortalama sürati kaç m/s'dir?|ortalama hızının büyüklüğü kaç m/s'dir?}",
          "In a curling hall a stone is launched from line K; passing marks L, M and N in turn, it changes direction through sweeping and collisions and stops at N. The positions of this {t} s motion are shown in the figure in metres. What is the stone's {if:q == 1|average speed, in m/s?|magnitude of average velocity, in m/s?}",
          "In einer Curlinghalle wird ein Stein von der Linie K abgeschickt; er passiert nacheinander die Marken L, M und N, ändert durch Wischen und Stöße die Richtung und bleibt bei N liegen. Die Orte dieser {t} s langen Bewegung sind in der Abbildung in Metern angegeben. Wie groß ist {if:q == 1|das Durchschnittstempo des Steins in m/s?|der Betrag der mittleren Geschwindigkeit des Steins in m/s?}") },
    ],
  });

  QB.solve({
    "fiz9-hareket-sayi-dogrusu-yol-yer-degistirme": {
      tr: [
        "Önce şekilden K, L ve M konumlarını okuyalım: K'den L'ye {if:sg == 1|sağa|sola} {d1} m, L'den M'ye geri yönde {d2} m gidilmiştir.",
        "{if:q == 1|Alınan yol, etapların uzunlukları toplanarak bulunur (yön önemli değildir): {d1} + {d2} = {A} m.|Yer değiştirme, ilk ve son konum arasındaki farktır: M − K = {x2} − ({x0}). Büyüklüğü {=max(d1,d2)} − {=min(d1,d2)} = {A} m'dir.}",
      ],
      en: [
        "First read the positions K, L and M from the figure: from K to L the body moves {d1} m {if:sg == 1|to the right|to the left}, then back {d2} m from L to M.",
        "{if:q == 1|The distance is the sum of the leg lengths (direction does not matter): {d1} + {d2} = {A} m.|The displacement is the difference between the final and initial positions: M − K = {x2} − ({x0}). Its magnitude is {=max(d1,d2)} − {=min(d1,d2)} = {A} m.}",
      ],
      de: [
        "Zuerst lesen wir K, L und M aus der Abbildung ab: von K nach L {d1} m {if:sg == 1|nach rechts|nach links}, dann {d2} m zurück von L nach M.",
        "{if:q == 1|Der Weg ist die Summe der Teilstrecken (die Richtung spielt keine Rolle): {d1} + {d2} = {A} m.|Die Verschiebung ist die Differenz von End- und Anfangsort: M − K = {x2} − ({x0}). Ihr Betrag ist {=max(d1,d2)} − {=min(d1,d2)} = {A} m.}",
      ],
    },
    "fiz9-hareket-sayi-dogrusu-ortalama-surat-hiz": {
      tr: [
        "Şekilden etap uzunlukları: K→L {d1} m, L→M {d2} m (geri yön), M→N {d3} m (yine ileri yön). Toplam yol = {d1} + {d2} + {d3} = {yol} m.",
        "Yer değiştirme = son konum − ilk konum = {x3} − ({x0}); büyüklüğü |{d1} − {d2} + {d3}| = {net} m.",
        "{if:q == 1|Ortalama sürat = yol / süre = {yol} / {t} = {A} m/s.|Ortalama hızın büyüklüğü = yer değiştirmenin büyüklüğü / süre = {net} / {t} = {A} m/s.}",
      ],
      en: [
        "Leg lengths from the figure: K→L {d1} m, L→M {d2} m (reverse direction), M→N {d3} m (forward again). Total distance = {d1} + {d2} + {d3} = {yol} m.",
        "Displacement = final position − initial position = {x3} − ({x0}); its magnitude is |{d1} − {d2} + {d3}| = {net} m.",
        "{if:q == 1|Average speed = distance / time = {yol} / {t} = {A} m/s.|Magnitude of average velocity = magnitude of displacement / time = {net} / {t} = {A} m/s.}",
      ],
      de: [
        "Teilstrecken aus der Abbildung: K→L {d1} m, L→M {d2} m (Gegenrichtung), M→N {d3} m (wieder vorwärts). Gesamtweg = {d1} + {d2} + {d3} = {yol} m.",
        "Verschiebung = Endort − Anfangsort = {x3} − ({x0}); ihr Betrag ist |{d1} − {d2} + {d3}| = {net} m.",
        "{if:q == 1|Durchschnittstempo = Weg / Zeit = {yol} / {t} = {A} m/s.|Betrag der mittleren Geschwindigkeit = Betrag der Verschiebung / Zeit = {net} / {t} = {A} m/s.}",
      ],
    },
  });
})();
