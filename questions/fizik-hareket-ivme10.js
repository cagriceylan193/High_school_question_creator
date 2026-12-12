// FİZİK · Sabit hızlı ve sabit ivmeli hareket, 10. sınıf 4. tur — Maarif 2026 (FİZ.10.1.1, FİZ.10.1.2, FİZ.10.1.3):
//   1) farklı birimlerle verilen üç aracın ivme büyüklüklerinin sıralaması (tablolu, order),
//   2) iki aracın konum–zaman grafiği: hızlarını koruyunca daha sonraki bir anda aralarındaki uzaklık (grafikli, mc),
//   3) piste inen uçak: koşul değişince durma süresi, durma mesafesi ve ortalama sürat (changes),
//   4) sürücünün tepki süresi ve fren mesafesi (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Adım adım çözümler dosyanın sonundadır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "hareket", grade: 10, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;

  // ---------- 1) Üç aracın ivme büyüklüğü sıralaması (FİZ.10.1.2) ----------
  // a = |Δv| / Δt (m/s'ye çevirerek). Yanılgılar: yalnız hız değişimine bakmak; birimleri çevirmeden karşılaştırmak.
  const veh = (X) => ({
    [`u${X}`]: { values: [1, 2] }, [`i${X}`]: { min: 1, max: 7 }, [`j${X}`]: { min: 1, max: 7 }, [`t${X}`]: { values: [2, 4, 5, 8, 10, 20] },
    [`p${X}`]: `if(u${X} == 1, pick(i${X}, 0, 2, 4, 6, 8, 10, 15), pick(i${X}, 0, 18, 36, 54, 72, 90, 108))`,
    [`q${X}`]: `if(u${X} == 1, pick(j${X}, 0, 2, 4, 6, 8, 10, 15), pick(j${X}, 0, 18, 36, 54, 72, 90, 108))`,
    [`w${X}`]: `abs(q${X} - p${X}) / if(u${X} == 1, 1, 3.6)`,
    [`a${X}`]: `w${X} / t${X}`,
    [`r${X}`]: `abs(q${X} - p${X}) / t${X}`,
  });
  add({
    id: "fiz10-hareket-uc-arac-ivme-birim-siralama", level: 2,
    outcome: "FİZ.10.1.2", beceri: ["FBAB10"],
    vars: { ...veh("K"), ...veh("L"), ...veh("M") },
    where: ["iK != jK", "iL != jL", "iM != jM", "uK + uL + uM > 3", "uK + uL + uM < 6",
      "abs(aK - aL) > 0.05", "abs(aL - aM) > 0.05", "abs(aK - aM) > 0.05", "(jK < iK) or (jL < iL) or (jM < iM)"],
    items: { K: "aK", L: "aL", M: "aM" },
    lures: [{ K: "wK", L: "wL", M: "wM" }, { K: "rK", L: "rL", M: "rM" }],
    symbol: "a",
    text: T(
      "Düz bir yolda hareket eden K, L ve M araçlarının hızlarını düzgün olarak değiştirdikleri birer zaman aralığına ait ilk süratleri, son süratleri ve bu değişimin ne kadar sürdüğü tabloda verilmiştir. Araçların hareket yönü değişmemektedir. Bu aralıklarda araçların ivmelerinin büyüklükleri a<sub>K</sub>, a<sub>L</sub> ve a<sub>M</sub> arasındaki ilişki nedir?",
      "Vehicles K, L and M move along a straight road. The table gives, for one time interval in which each vehicle changes its velocity uniformly, the initial speed, the final speed and how long the change took. The vehicles do not change direction. How are the magnitudes of their accelerations a<sub>K</sub>, a<sub>L</sub> and a<sub>M</sub> in these intervals related?",
      "Die Fahrzeuge K, L und M fahren auf einer geraden Straße. Die Tabelle nennt für je einen Zeitraum, in dem sich die Geschwindigkeit gleichmäßig ändert, das Anfangstempo, das Endtempo und die Dauer der Änderung. Die Fahrzeuge ändern ihre Richtung nicht. Wie verhalten sich die Beträge der Beschleunigungen a<sub>K</sub>, a<sub>L</sub> und a<sub>M</sub> in diesen Zeiträumen?",
    ),
    // Kurgular: yoldaki araçlar, raylı sistem trenleri, motosiklet testi, sürat tekneleri, piste çıkan uçaklar
    scenarios: [
      {},
      { text: T("Bir raylı sistem işletmesi; metro, banliyö ve hızlı tren hatlarından birer tren seçerek (K, L, M) düz hatta hızlarını düzgün olarak değiştirdikleri birer aralığı kaydediyor. İlk süratler, son süratler ve değişimin süresi tabloda verilmiştir; trenlerin hareket yönü değişmemektedir. Bu aralıklarda ivmelerin büyüklükleri a<sub>K</sub>, a<sub>L</sub> ve a<sub>M</sub> arasındaki ilişki nedir?",
        "A rail operator picks one train each from its metro, suburban and high-speed lines (K, L, M) and records an interval on straight track in which each train changes its velocity uniformly. The table gives the initial speeds, final speeds and durations; the trains do not change direction. How are the magnitudes of the accelerations a<sub>K</sub>, a<sub>L</sub> and a<sub>M</sub> in these intervals related?",
        "Ein Bahnbetreiber wählt je einen Zug aus U-Bahn, S-Bahn und Schnellzug (K, L, M) und zeichnet auf gerader Strecke einen Zeitraum auf, in dem sich ihre Geschwindigkeit gleichmäßig ändert. Die Tabelle nennt Anfangstempo, Endtempo und Dauer; die Züge ändern ihre Richtung nicht. Wie verhalten sich die Beträge der Beschleunigungen a<sub>K</sub>, a<sub>L</sub> und a<sub>M</sub> in diesen Zeiträumen?") },
      { text: T("Bir dergi, düz bir test pistinde üç motosikleti (K, L, M) deniyor. Her motosikletin hızını düzgün olarak değiştirdiği bir denemede ölçülen ilk sürat, son sürat ve süre tabloda verilmiştir; motosikletler yön değiştirmemektedir. Bu aralıklarda ivmelerin büyüklükleri a<sub>K</sub>, a<sub>L</sub> ve a<sub>M</sub> arasındaki ilişki nedir?",
        "A magazine tests three motorcycles (K, L, M) on a straight test track. For one run in which each motorcycle changes its velocity uniformly, the table gives the measured initial speed, final speed and time; the motorcycles do not change direction. How are the magnitudes of the accelerations a<sub>K</sub>, a<sub>L</sub> and a<sub>M</sub> in these intervals related?",
        "Eine Zeitschrift testet drei Motorräder (K, L, M) auf einer geraden Teststrecke. Für je einen Versuch, in dem sich die Geschwindigkeit gleichmäßig ändert, nennt die Tabelle Anfangstempo, Endtempo und Dauer; die Motorräder ändern ihre Richtung nicht. Wie verhalten sich die Beträge der Beschleunigungen a<sub>K</sub>, a<sub>L</sub> und a<sub>M</sub> in diesen Zeiträumen?") },
      { text: T("Düz bir kıyı boyunca yapılan bir yarışta K, L ve M sürat teknelerinin hızlarını düzgün olarak değiştirdikleri birer aralıktaki ilk süratleri, son süratleri ve değişimin süresi tabloda verilmiştir. Tekneler yön değiştirmemektedir. Bu aralıklarda ivmelerin büyüklükleri a<sub>K</sub>, a<sub>L</sub> ve a<sub>M</sub> arasındaki ilişki nedir?",
        "In a race along a straight coast, the table gives for powerboats K, L and M the initial speed, final speed and duration of an interval in which each changes its velocity uniformly. The boats do not change direction. How are the magnitudes of the accelerations a<sub>K</sub>, a<sub>L</sub> and a<sub>M</sub> in these intervals related?",
        "Bei einem Rennen entlang einer geraden Küste nennt die Tabelle für die Rennboote K, L und M Anfangstempo, Endtempo und Dauer je eines Zeitraums, in dem sich ihre Geschwindigkeit gleichmäßig ändert. Die Boote ändern ihre Richtung nicht. Wie verhalten sich die Beträge der Beschleunigungen a<sub>K</sub>, a<sub>L</sub> und a<sub>M</sub> in diesen Zeiträumen?") },
      { text: T("Bir havalimanında K, L ve M uçaklarının düz pist ve taksi yolu üzerinde hızlarını düzgün olarak değiştirdikleri birer aralık kaydediliyor. İlk süratler, son süratler ve değişimin süresi tabloda verilmiştir; uçaklar yön değiştirmemektedir. Bu aralıklarda ivmelerin büyüklükleri a<sub>K</sub>, a<sub>L</sub> ve a<sub>M</sub> arasındaki ilişki nedir?",
        "At an airport, for aircraft K, L and M an interval on the straight runway or taxiway is recorded in which each changes its velocity uniformly. The table gives the initial speeds, final speeds and durations; the aircraft do not change direction. How are the magnitudes of the accelerations a<sub>K</sub>, a<sub>L</sub> and a<sub>M</sub> in these intervals related?",
        "Auf einem Flughafen wird für die Flugzeuge K, L und M je ein Zeitraum auf gerader Start- oder Rollbahn aufgezeichnet, in dem sich ihre Geschwindigkeit gleichmäßig ändert. Die Tabelle nennt Anfangstempo, Endtempo und Dauer; die Flugzeuge ändern ihre Richtung nicht. Wie verhalten sich die Beträge der Beschleunigungen a<sub>K</sub>, a<sub>L</sub> und a<sub>M</sub> in diesen Zeiträumen?") },
    ],
    figure: (v, f) => {
      const s = f.svg(330, 112);
      const un = (u) => (u === 1 ? " m/s" : f.t({ tr: " km/sa", en: " km/h", de: " km/h" }));
      s.add(f.table(4, 4, [70, 92, 92, 62], 26, [
        [f.t([{ tr: "Araç", en: "Vehicle", de: "Fahrzeug" }, { tr: "Tren", en: "Train", de: "Zug" }, { tr: "Motor", en: "Bike", de: "Motorrad" }, { tr: "Tekne", en: "Boat", de: "Boot" }, { tr: "Uçak", en: "Aircraft", de: "Flugzeug" }][(v.kurgu || 1) - 1]), f.t({ tr: "İlk sürat", en: "Initial speed", de: "Anfangstempo" }), f.t({ tr: "Son sürat", en: "Final speed", de: "Endtempo" }), f.t({ tr: "Süre (s)", en: "Time (s)", de: "Zeit (s)" })],
        ...["K", "L", "M"].map((X) => [X, f.n(v["p" + X]) + un(v["u" + X]), f.n(v["q" + X]) + un(v["u" + X]), f.n(v["t" + X])]),
      ]));
      return s;
    },
  });

  // ---------- 2) İki aracın konum–zaman grafiği (grafikli, FİZ.10.1.1) ----------
  // Grafik 0–10 s; araçlar hızlarını koruyor. Sorulan: t anında aralarındaki uzaklık.
  // Çeldiriciler: 10. saniyedeki uzaklık, ilk uzaklığı yok saymak, ilk uzaklık + hız farkı · t, iki konumun toplamı.
  const XV = { min: 0, max: 10 };
  add({
    id: "fiz10-hareket-xt-iki-arac-sonraki-uzaklik", level: 2,
    outcome: "FİZ.10.1.1", beceri: ["KB2.14"],
    vars: {
      k0: XV, k1: XV, l0: XV, l1: XV, tq: { values: [15, 20, 25, 30] },
      xK0: "20 * k0", xK1: "20 * k1", xL0: "20 * l0", xL1: "20 * l1",
      vK: "(xK1 - xK0) / 10", vL: "(xL1 - xL0) / 10",
      xKq: "xK0 + vK * tq", xLq: "xL0 + vL * tq",
      A: "abs(xKq - xLq)",
      e1: "abs(xK1 - xL1)", e2: "abs(vK - vL) * tq", e3: "abs(xK0 - xL0) + abs(vK - vL) * tq", e4: "abs(xKq) + abs(xLq)",
    },
    where: ["k0 != k1", "l0 != l1", "k0 != l0", "k1 != l1", "k0 != l1", "k1 != l0", "vK != vL", "A > 0", "abs(xK1 - xL1) >= 40",
      ...distinct(["A", "e1", "e2", "e3", "e4"], 0)],
    answer: "A", decimals: 0, unit: "m",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Düz bir yolda hareket eden K ve L araçlarının ilk 10 saniyedeki konum–zaman grafikleri şekildeki gibidir. Araçlar hızlarını değiştirmeden hareketlerini sürdürdüğüne göre t = {tq} s anında aralarındaki uzaklık kaç metredir?",
      "The figure shows the position–time graphs of vehicles K and L on a straight road for the first 10 seconds. The vehicles keep their velocities unchanged. How far apart are they, in metres, at t = {tq} s?",
      "Die Abbildung zeigt die Ort-Zeit-Diagramme der Fahrzeuge K und L auf einer geraden Straße für die ersten 10 Sekunden. Die Fahrzeuge behalten ihre Geschwindigkeiten bei. Wie weit sind sie zur Zeit t = {tq} s in Metern voneinander entfernt?",
    ),
    // Kurgular: yoldaki araçlar, paralel raylarda trenler, kanalda tekneler, kargo dronları, lojistik GPS kaydı
    scenarios: [
      {},
      { text: T("Paralel iki düz rayda hareket eden K ve L trenlerinin, istasyondaki bir işarete göre ölçülen konumlarının ilk 10 saniyedeki zamanla değişimi şekildeki grafikte verilmiştir. Trenler hızlarını değiştirmeden hareketlerini sürdürdüğüne göre t = {tq} s anında aralarındaki uzaklık kaç metredir?",
        "The graph shows how the positions of trains K and L on two parallel straight tracks, measured from a marker at a station, change during the first 10 seconds. The trains keep their velocities unchanged. How far apart are they, in metres, at t = {tq} s?",
        "Das Diagramm zeigt, wie sich die von einer Markierung am Bahnhof aus gemessenen Orte der Züge K und L auf zwei parallelen geraden Gleisen in den ersten 10 Sekunden ändern. Die Züge behalten ihre Geschwindigkeiten bei. Wie weit sind sie zur Zeit t = {tq} s in Metern voneinander entfernt?") },
      { text: T("Düz bir kanalda ilerleyen K ve L teknelerinin bir köprüye göre konumlarının ilk 10 saniyedeki konum–zaman grafikleri şekildeki gibidir. Tekneler hızlarını değiştirmeden hareketlerini sürdürdüğüne göre t = {tq} s anında aralarındaki uzaklık kaç metredir?",
        "The figure shows the position–time graphs, measured from a bridge, of boats K and L on a straight canal for the first 10 seconds. The boats keep their velocities unchanged. How far apart are they, in metres, at t = {tq} s?",
        "Die Abbildung zeigt die Ort-Zeit-Diagramme der Boote K und L auf einem geraden Kanal, gemessen von einer Brücke aus, für die ersten 10 Sekunden. Die Boote behalten ihre Geschwindigkeiten bei. Wie weit sind sie zur Zeit t = {tq} s in Metern voneinander entfernt?") },
      { text: T("Düz bir hat boyunca aynı yükseklikte uçan K ve L kargo dronlarının, kalkış istasyonuna göre konumlarının ilk 10 saniyedeki konum–zaman grafikleri şekilde verilmiştir. Dronlar hızlarını değiştirmeden hareketlerini sürdürdüğüne göre t = {tq} s anında aralarındaki uzaklık kaç metredir?",
        "The figure gives the position–time graphs, measured from the launch station, of cargo drones K and L flying at the same height along a straight line for the first 10 seconds. The drones keep their velocities unchanged. How far apart are they, in metres, at t = {tq} s?",
        "Die Abbildung zeigt die Ort-Zeit-Diagramme der Lieferdrohnen K und L, die in gleicher Höhe entlang einer Geraden fliegen, gemessen von der Startstation aus, für die ersten 10 Sekunden. Die Drohnen behalten ihre Geschwindigkeiten bei. Wie weit sind sie zur Zeit t = {tq} s in Metern voneinander entfernt?") },
      { text: T("Bir lojistik firmasının takip ekranında, düz bir otoyolda giden K ve L kamyonlarının bir gişeye göre GPS konumlarından çizilen ilk 10 saniyelik konum–zaman grafikleri görülüyor. Kamyonlar hızlarını değiştirmeden hareketlerini sürdürdüğüne göre t = {tq} s anında aralarındaki uzaklık kaç metredir?",
        "A logistics company's tracking screen shows the position–time graphs, drawn from GPS positions relative to a toll booth, of lorries K and L on a straight motorway for the first 10 seconds. The lorries keep their velocities unchanged. How far apart are they, in metres, at t = {tq} s?",
        "Der Bildschirm einer Spedition zeigt die aus GPS-Daten relativ zu einer Mautstelle erstellten Ort-Zeit-Diagramme der Lastwagen K und L auf einer geraden Autobahn für die ersten 10 Sekunden. Die Lastwagen behalten ihre Geschwindigkeiten bei. Wie weit sind sie zur Zeit t = {tq} s in Metern voneinander entfernt?") },
    ],
    figure: (v, f) => {
      const s = f.svg(320, 226);
      const o = { x: 56, y: 26, w: 200, h: 150, xmax: 10, ymin: 0, ymax: 200, xticks: [5, 10], yticks: [], xLabel: "t (s)", yLabel: "x (m)", pts: [[0, v.xK0], [10, v.xK1]] };
      s.add(f.graph(o));
      const X = (t) => o.x + (t / o.xmax) * o.w, Y = (x) => o.y + o.h - (x / o.ymax) * o.h;
      s.add(f.polyline([[X(0), Y(v.xL0)], [X(10), Y(v.xL1)]], "acc"));
      const ys = [...new Set([v.xK0, v.xK1, v.xL0, v.xL1])].filter((x) => x !== 0);
      ys.forEach((x) => s.add(f.dashed(X(0), Y(x), X(10), Y(x)), f.text(X(0) - 6, Y(x), f.n(x), { cls: "mut", a: "end", size: 11 })));
      s.add(f.text(X(10) + 10, Y(v.xK1) - (v.xK1 === 0 ? 12 : 0), "K", { cls: "b", a: "start" }), f.text(X(10) + 10, Y(v.xL1) - (v.xL1 === 0 ? 12 : 0), "L", { cls: "b", a: "start" }));
      s.add(f.text(160, 221, f.t([{ tr: "Karayolu araçları", en: "Road vehicles", de: "Straßenfahrzeuge" }, { tr: "Trenler", en: "Trains", de: "Züge" }, { tr: "Tekneler", en: "Boats", de: "Boote" }, { tr: "Kargo dronları", en: "Cargo drones", de: "Frachtdrohnen" }, { tr: "Kamyonlar", en: "Trucks", de: "Lkw" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 3) Sabit ivmeyle durma: koşul değişince (FİZ.10.1.3) ----------
  const dv = (vs, as) => ({
    v0: { values: vs }, a: { values: as }, m: { min: 1, max: 5 },
    v2: "pick(m, v0, v0 + 10, v0 - 10, v0, v0)",
    a2: "pick(m, 0.6 * a, a, a, a, 1.5 * a)",
  });
  // Durma süresi t = v / a, durma mesafesi x = v² / (2a), ortalama sürat = v / 2 (sabit ivmeli yavaşlama).
  // m: 1 ıslak pist (a azalır), 2 daha hızlı iniş, 3 daha yavaş iniş, 4 daha ağır yük (a aynı), 5 ters itki (a artar).
  add({
    id: "fiz10-hareket-ucak-pist-durma-degisim", level: 2,
    outcome: "FİZ.10.1.3", beceri: ["KB2.14"],
    vars: dv([60, 64, 70, 72, 80], [2, 2.5, 3, 4, 5]),
    changes: [
      { label: T("Durma süresi", "Stopping time", "Anhaltezeit"), before: "v0 / a", after: "v2 / a2" },
      { label: T("Durma mesafesi", "Stopping distance", "Anhalteweg"), before: "v0 ^ 2 / (2 * a)", after: "v2 ^ 2 / (2 * a2)" },
      { label: T("Frenleme süresince ortalama sürat", "Average speed while braking", "Durchschnittstempo beim Bremsen"), before: "v0 / 2", after: "v2 / 2" },
    ],
    text: T(
      "Piste inen bir yolcu uçağı, tekerlekleri piste değdiği anda {v0} m/s süratle ilerliyor ve büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Ertesi gün aynı uçak aynı piste iniyor; ancak bu kez {if:m == 1|pist ıslak olduğu için yavaşlama ivmesinin büyüklüğü azalıyor, piste değme sürati aynı kalıyor|{if:m == 2|uçak piste {=v0+10} m/s süratle değiyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 3|uçak piste {=v0-10} m/s süratle değiyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 4|uçak daha ağır yük taşıyor; piste değme sürati ve yavaşlama ivmesinin büyüklüğü aynı kalıyor|pilot frenlere ek olarak motorların ters itkisini de kullandığı için yavaşlama ivmesinin büyüklüğü artıyor, piste değme sürati aynı kalıyor}}}}. İlk güne göre ikinci gün aşağıdaki büyüklükler nasıl değişir?",
      "An airliner lands with a speed of {v0} m/s at the moment its wheels touch the runway, and stops with a constant deceleration of magnitude {a} m/s². The next day the same aircraft lands on the same runway, but this time {if:m == 1|the runway is wet, so the magnitude of the deceleration is smaller; the touchdown speed is the same|{if:m == 2|it touches down at {=v0+10} m/s; the magnitude of the deceleration is the same|{if:m == 3|it touches down at {=v0-10} m/s; the magnitude of the deceleration is the same|{if:m == 4|it carries a heavier load; the touchdown speed and the magnitude of the deceleration are the same|the pilot uses reverse thrust as well as the brakes, so the magnitude of the deceleration is larger; the touchdown speed is the same}}}}. Compared with the first day, how do the following quantities change on the second day?",
      "Ein Verkehrsflugzeug setzt mit {v0} m/s auf der Landebahn auf und kommt mit einer konstanten Verzögerung vom Betrag {a} m/s² zum Stehen. Am nächsten Tag landet dasselbe Flugzeug auf derselben Bahn, diesmal aber {if:m == 1|ist die Bahn nass, sodass der Betrag der Verzögerung kleiner ist; das Aufsetztempo ist gleich|{if:m == 2|setzt es mit {=v0+10} m/s auf; der Betrag der Verzögerung ist gleich|{if:m == 3|setzt es mit {=v0-10} m/s auf; der Betrag der Verzögerung ist gleich|{if:m == 4|trägt es eine schwerere Last; Aufsetztempo und Betrag der Verzögerung sind gleich|nutzt der Pilot zusätzlich zu den Bremsen die Schubumkehr, sodass der Betrag der Verzögerung größer ist; das Aufsetztempo ist gleich}}}}. Wie ändern sich die folgenden Größen am zweiten Tag im Vergleich zum ersten?",
    ),
    // Kurgular: inen uçak, istasyona giren hızlı tren, dragster, motosiklet testi, piste inen uzay aracı
    scenarios: [
      {},
      { vars: dv([60, 64, 70, 72, 80], [0.8, 1, 1.25, 1.6]), text: T("Hızlı bir tren düz bir hatta istasyona yaklaşırken {v0} m/s süratle frenlemeye başlıyor ve büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Başka bir sefer aynı tren aynı yerde duruyor; ancak bu kez {if:m == 1|raylar yağmurdan ıslak olduğu için yavaşlama ivmesinin büyüklüğü azalıyor, frenlemeye başlama sürati aynı kalıyor|{if:m == 2|tren frenlemeye {=v0+10} m/s süratle başlıyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 3|tren frenlemeye {=v0-10} m/s süratle başlıyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 4|tren daha kalabalık, yani daha ağır; frenlemeye başlama sürati ve yavaşlama ivmesinin büyüklüğü aynı kalıyor|makinist tekerlek frenlerine ek olarak ray frenini de kullandığı için yavaşlama ivmesinin büyüklüğü artıyor, frenlemeye başlama sürati aynı kalıyor}}}}. İlk duruma göre ikinci durumda aşağıdaki büyüklükler nasıl değişir?",
        "A high-speed train approaching a station on straight track starts braking at {v0} m/s and stops with a constant deceleration of magnitude {a} m/s². On another trip the same train stops at the same place, but this time {if:m == 1|the rails are wet from rain, so the magnitude of the deceleration is smaller; the speed at the start of braking is the same|{if:m == 2|it starts braking at {=v0+10} m/s; the magnitude of the deceleration is the same|{if:m == 3|it starts braking at {=v0-10} m/s; the magnitude of the deceleration is the same|{if:m == 4|it is more crowded, so heavier; the speed at the start of braking and the magnitude of the deceleration are the same|the driver uses the track brake as well as the wheel brakes, so the magnitude of the deceleration is larger; the speed at the start of braking is the same}}}}. Compared with the first case, how do the following quantities change in the second case?",
        "Ein Hochgeschwindigkeitszug beginnt vor einem Bahnhof auf gerader Strecke bei {v0} m/s zu bremsen und hält mit einer konstanten Verzögerung vom Betrag {a} m/s². Bei einer anderen Fahrt hält derselbe Zug an derselben Stelle, diesmal aber {if:m == 1|sind die Schienen nass vom Regen, sodass der Betrag der Verzögerung kleiner ist; das Tempo bei Bremsbeginn ist gleich|{if:m == 2|beginnt er bei {=v0+10} m/s zu bremsen; der Betrag der Verzögerung ist gleich|{if:m == 3|beginnt er bei {=v0-10} m/s zu bremsen; der Betrag der Verzögerung ist gleich|{if:m == 4|ist er voller, also schwerer; Tempo bei Bremsbeginn und Betrag der Verzögerung sind gleich|nutzt der Triebfahrzeugführer zusätzlich die Schienenbremse, sodass der Betrag der Verzögerung größer ist; das Tempo bei Bremsbeginn ist gleich}}}}. Wie ändern sich die folgenden Größen im zweiten Fall im Vergleich zum ersten?") },
      { vars: dv([60, 70, 80, 90], [4, 5, 6, 8]), text: T("Düz bir drag yarışı pistinde bitiş çizgisini {v0} m/s süratle geçen bir yarış aracı, büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Bir sonraki yarışta {if:m == 1|pistin yavaşlama bölümü tozlu olduğu için yavaşlama ivmesinin büyüklüğü azalıyor, bitişteki sürat aynı kalıyor|{if:m == 2|araç bitiş çizgisini {=v0+10} m/s süratle geçiyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 3|araç bitiş çizgisini {=v0-10} m/s süratle geçiyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 4|araca daha ağır bir motor takılıyor; bitişteki sürat ve yavaşlama ivmesinin büyüklüğü aynı kalıyor|pilot frenlere ek olarak fren paraşütünü de açtığı için yavaşlama ivmesinin büyüklüğü artıyor, bitişteki sürat aynı kalıyor}}}}. İlk duruma göre ikinci durumda aşağıdaki büyüklükler nasıl değişir?",
        "A dragster crosses the finish line of a straight drag strip at {v0} m/s and stops with a constant deceleration of magnitude {a} m/s². In the next race {if:m == 1|the shutdown area is dusty, so the magnitude of the deceleration is smaller; the speed at the finish is the same|{if:m == 2|it crosses the finish at {=v0+10} m/s; the magnitude of the deceleration is the same|{if:m == 3|it crosses the finish at {=v0-10} m/s; the magnitude of the deceleration is the same|{if:m == 4|a heavier engine is fitted; the speed at the finish and the magnitude of the deceleration are the same|the driver also opens the brake parachute, so the magnitude of the deceleration is larger; the speed at the finish is the same}}}}. Compared with the first case, how do the following quantities change in the second case?",
        "Ein Dragster überquert die Ziellinie einer geraden Rennstrecke mit {v0} m/s und hält mit einer konstanten Verzögerung vom Betrag {a} m/s². Im nächsten Rennen {if:m == 1|ist der Auslaufbereich staubig, sodass der Betrag der Verzögerung kleiner ist; das Tempo im Ziel ist gleich|{if:m == 2|überquert er die Ziellinie mit {=v0+10} m/s; der Betrag der Verzögerung ist gleich|{if:m == 3|überquert er die Ziellinie mit {=v0-10} m/s; der Betrag der Verzögerung ist gleich|{if:m == 4|hat er einen schwereren Motor; Tempo im Ziel und Betrag der Verzögerung sind gleich|öffnet der Fahrer zusätzlich den Bremsfallschirm, sodass der Betrag der Verzögerung größer ist; das Tempo im Ziel ist gleich}}}}. Wie ändern sich die folgenden Größen im zweiten Fall im Vergleich zum ersten?") },
      { vars: dv([20, 25, 30, 35, 40], [4, 5, 6, 8]), text: T("Bir lastik firması, düz bir test pistinde {v0} m/s süratle giden bir motosikleti frenletiyor; motosiklet büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. İkinci denemede {if:m == 1|pist sulandığı için yavaşlama ivmesinin büyüklüğü azalıyor, frenlemeye başlama sürati aynı kalıyor|{if:m == 2|motosiklet frenlemeye {=v0+10} m/s süratle başlıyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 3|motosiklet frenlemeye {=v0-10} m/s süratle başlıyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 4|motosiklete bir yolcu biniyor; frenlemeye başlama sürati ve yavaşlama ivmesinin büyüklüğü aynı kalıyor|sürücü ön ve arka freni birlikte kullandığı için yavaşlama ivmesinin büyüklüğü artıyor, frenlemeye başlama sürati aynı kalıyor}}}}. İlk duruma göre ikinci durumda aşağıdaki büyüklükler nasıl değişir?",
        "A tyre company has a motorcycle travelling at {v0} m/s on a straight test track brake; it stops with a constant deceleration of magnitude {a} m/s². In the second run {if:m == 1|the track has been watered, so the magnitude of the deceleration is smaller; the speed at the start of braking is the same|{if:m == 2|the motorcycle starts braking at {=v0+10} m/s; the magnitude of the deceleration is the same|{if:m == 3|the motorcycle starts braking at {=v0-10} m/s; the magnitude of the deceleration is the same|{if:m == 4|a passenger rides along; the speed at the start of braking and the magnitude of the deceleration are the same|the rider uses the front and rear brakes together, so the magnitude of the deceleration is larger; the speed at the start of braking is the same}}}}. Compared with the first case, how do the following quantities change in the second case?",
        "Ein Reifenhersteller lässt ein Motorrad, das auf einer geraden Teststrecke mit {v0} m/s fährt, bremsen; es hält mit einer konstanten Verzögerung vom Betrag {a} m/s². Im zweiten Versuch {if:m == 1|ist die Strecke bewässert, sodass der Betrag der Verzögerung kleiner ist; das Tempo bei Bremsbeginn ist gleich|{if:m == 2|beginnt das Motorrad bei {=v0+10} m/s zu bremsen; der Betrag der Verzögerung ist gleich|{if:m == 3|beginnt das Motorrad bei {=v0-10} m/s zu bremsen; der Betrag der Verzögerung ist gleich|{if:m == 4|fährt ein Beifahrer mit; Tempo bei Bremsbeginn und Betrag der Verzögerung sind gleich|nutzt der Fahrer Vorder- und Hinterradbremse zusammen, sodass der Betrag der Verzögerung größer ist; das Tempo bei Bremsbeginn ist gleich}}}}. Wie ändern sich die folgenden Größen im zweiten Fall im Vergleich zum ersten?") },
      { vars: dv([80, 90, 100], [2, 2.5, 4, 5]), text: T("Yörüngeden dönen kanatlı bir uzay aracı, tekerlekleri piste değdiğinde {v0} m/s süratle ilerliyor ve büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Bir sonraki görevde {if:m == 1|pist buzlandığı için yavaşlama ivmesinin büyüklüğü azalıyor, piste değme sürati aynı kalıyor|{if:m == 2|araç piste {=v0+10} m/s süratle değiyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 3|araç piste {=v0-10} m/s süratle değiyor, yavaşlama ivmesinin büyüklüğü aynı kalıyor|{if:m == 4|araç yük bölmesinde daha ağır bir deney düzeneğiyle dönüyor; piste değme sürati ve yavaşlama ivmesinin büyüklüğü aynı kalıyor|tekerlek frenleri daha güçlü uygulandığı için yavaşlama ivmesinin büyüklüğü artıyor, piste değme sürati aynı kalıyor}}}}. İlk duruma göre ikinci durumda aşağıdaki büyüklükler nasıl değişir?",
        "A winged spacecraft returning from orbit moves at {v0} m/s when its wheels touch the runway, and stops with a constant deceleration of magnitude {a} m/s². On the next mission {if:m == 1|the runway is icy, so the magnitude of the deceleration is smaller; the touchdown speed is the same|{if:m == 2|it touches down at {=v0+10} m/s; the magnitude of the deceleration is the same|{if:m == 3|it touches down at {=v0-10} m/s; the magnitude of the deceleration is the same|{if:m == 4|it returns with a heavier experiment in its payload bay; the touchdown speed and the magnitude of the deceleration are the same|the wheel brakes are applied harder, so the magnitude of the deceleration is larger; the touchdown speed is the same}}}}. Compared with the first case, how do the following quantities change in the second case?",
        "Ein geflügeltes Raumfahrzeug, das aus der Umlaufbahn zurückkehrt, hat beim Aufsetzen {v0} m/s und hält mit einer konstanten Verzögerung vom Betrag {a} m/s². Bei der nächsten Mission {if:m == 1|ist die Landebahn vereist, sodass der Betrag der Verzögerung kleiner ist; das Aufsetztempo ist gleich|{if:m == 2|setzt es mit {=v0+10} m/s auf; der Betrag der Verzögerung ist gleich|{if:m == 3|setzt es mit {=v0-10} m/s auf; der Betrag der Verzögerung ist gleich|{if:m == 4|kehrt es mit einem schwereren Experiment im Laderaum zurück; Aufsetztempo und Betrag der Verzögerung sind gleich|werden die Radbremsen stärker betätigt, sodass der Betrag der Verzögerung größer ist; das Aufsetztempo ist gleich}}}}. Wie ändern sich die folgenden Größen im zweiten Fall im Vergleich zum ersten?") },
    ],
  });

  // ---------- 4) Yazılı: sürücünün tepki süresi ve fren mesafesi (FİZ.10.1.1, FİZ.10.1.3) ----------
  QB.add({
    id: "yazili-hareket-surucu-tepki-fren-mesafesi", subject: "fizik", topic: "hareket", grade: 10, level: 2,
    outcome: "FİZ.10.1.3", beceri: ["KB2.14"],
    vars: {
      vk: { values: [36, 54, 72, 90, 108] }, tr: { values: [0.5, 0.8, 1, 1.2, 1.5] }, a: { values: [4, 5, 6, 8] }, q: { min: 1, max: 3 },
      v: "vk / 3.6", xt: "v * tr", xf: "v ^ 2 / (2 * a)", xd: "xt + xf",
      xn: "pick(q, xf, xt * 2, xt)",
    },
    where: [isInt("10 * xt"), isInt("10 * xf")],
    text: T(
      "Bir otomobil düz bir yolda {vk} km/sa sabit süratle giderken sürücü yolda bir engel görüyor. Sürücünün frene basması {tr} s sürüyor (tepki süresi); bu sürede otomobil süratini koruyor. Frene basıldıktan sonra otomobil büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "A car travels at a constant {vk} km/h on a straight road when the driver sees an obstacle. It takes the driver {tr} s to press the brake (reaction time); during this time the car keeps its speed. After braking starts, the car slows down with a constant deceleration of magnitude {a} m/s² and stops. Answer the following questions.",
      "Ein Auto fährt mit konstant {vk} km/h auf einer geraden Straße, als der Fahrer ein Hindernis sieht. Bis er auf die Bremse tritt, vergehen {tr} s (Reaktionszeit); in dieser Zeit behält das Auto sein Tempo. Danach bremst es mit einer konstanten Verzögerung vom Betrag {a} m/s² bis zum Stillstand. Beantworte die folgenden Fragen.",
    ),
    // Kurgular: otomobil, şehir otobüsü, kamyon, motosikletli kurye, sürücü kursu simülatörü
    scenarios: [
      {},
      { // şehir otobüsü en çok 54 km/sa
        vars: {
          vk: { values: [36, 54] }, tr: { values: [0.5, 0.8, 1, 1.2, 1.5] }, a: { values: [4, 5, 6, 8] }, q: { min: 1, max: 3 },
          v: "vk / 3.6", xt: "v * tr", xf: "v ^ 2 / (2 * a)", xd: "xt + xf",
          xn: "pick(q, xf, xt * 2, xt)",
        },
        text: T("Bir şehir otobüsü düz bir caddede {vk} km/sa sabit süratle giderken şoför yola çıkan bir çocuğu görüyor. Şoförün frene basması {tr} s sürüyor (tepki süresi); bu sürede otobüs süratini koruyor. Frene basıldıktan sonra otobüs büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Buna göre aşağıdaki soruları cevaplayınız.",
        "A city bus travels at a constant {vk} km/h on a straight street when the driver sees a child stepping onto the road. It takes the driver {tr} s to press the brake (reaction time); during this time the bus keeps its speed. Then the bus slows down with a constant deceleration of magnitude {a} m/s² and stops. Answer the following questions.",
        "Ein Stadtbus fährt mit konstant {vk} km/h auf einer geraden Straße, als der Fahrer ein Kind auf die Fahrbahn treten sieht. Bis er bremst, vergehen {tr} s (Reaktionszeit); in dieser Zeit behält der Bus sein Tempo. Danach bremst er mit einer konstanten Verzögerung vom Betrag {a} m/s² bis zum Stillstand. Beantworte die folgenden Fragen.") },
      { text: T("Yük taşıyan bir kamyon düz bir otoyolda {vk} km/sa sabit süratle giderken sürücü ilerideki kaza uyarı ışıklarını görüyor. Sürücünün frene basması {tr} s sürüyor (tepki süresi); bu sürede kamyon süratini koruyor. Sonra kamyon büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Buna göre aşağıdaki soruları cevaplayınız.",
        "A loaded lorry travels at a constant {vk} km/h on a straight motorway when the driver sees accident warning lights ahead. It takes the driver {tr} s to press the brake (reaction time); during this time the lorry keeps its speed. Then it slows down with a constant deceleration of magnitude {a} m/s² and stops. Answer the following questions.",
        "Ein beladener Lastwagen fährt mit konstant {vk} km/h auf einer geraden Autobahn, als der Fahrer vorne Unfallwarnlichter sieht. Bis er bremst, vergehen {tr} s (Reaktionszeit); in dieser Zeit behält der Lastwagen sein Tempo. Danach bremst er mit einer konstanten Verzögerung vom Betrag {a} m/s² bis zum Stillstand. Beantworte die folgenden Fragen.") },
      { text: T("Motosikletli bir kurye düz bir yolda {vk} km/sa sabit süratle giderken önündeki aracın aniden durduğunu görüyor. Kuryenin frene basması {tr} s sürüyor (tepki süresi); bu sürede motosiklet süratini koruyor. Sonra motosiklet büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Buna göre aşağıdaki soruları cevaplayınız.",
        "A motorcycle courier travels at a constant {vk} km/h on a straight road when he sees the vehicle in front stop suddenly. It takes him {tr} s to press the brake (reaction time); during this time the motorcycle keeps its speed. Then it slows down with a constant deceleration of magnitude {a} m/s² and stops. Answer the following questions.",
        "Ein Motorradkurier fährt mit konstant {vk} km/h auf einer geraden Straße, als er das Fahrzeug vor sich plötzlich anhalten sieht. Bis er bremst, vergehen {tr} s (Reaktionszeit); in dieser Zeit behält das Motorrad sein Tempo. Danach bremst es mit einer konstanten Verzögerung vom Betrag {a} m/s² bis zum Stillstand. Beantworte die folgenden Fragen.") },
      { text: T("Bir sürücü kursundaki simülatörde aday, ekrandaki düz yolda {vk} km/sa sabit süratle giderken yola fırlayan bir top görüyor. Simülatör, adayın frene basmasının {tr} s sürdüğünü (tepki süresi) ve bu sürede aracın süratini koruduğunu kaydediyor. Frene basıldıktan sonra sanal araç büyüklüğü {a} m/s² olan sabit ivmeyle yavaşlayarak duruyor. Buna göre aşağıdaki soruları cevaplayınız.",
        "In a driving-school simulator, a learner driving at a constant {vk} km/h on a straight on-screen road sees a ball roll onto the road. The simulator records that pressing the brake took {tr} s (reaction time) and that the vehicle kept its speed meanwhile. After braking starts, the virtual vehicle slows down with a constant deceleration of magnitude {a} m/s² and stops. Answer the following questions.",
        "Im Simulator einer Fahrschule fährt ein Fahrschüler mit konstant {vk} km/h auf einer geraden Straße am Bildschirm, als ein Ball auf die Fahrbahn rollt. Der Simulator zeichnet auf, dass das Bremsen {tr} s dauerte (Reaktionszeit) und das Fahrzeug dabei sein Tempo behielt. Danach bremst das virtuelle Fahrzeug mit einer konstanten Verzögerung vom Betrag {a} m/s² bis zum Stillstand. Beantworte die folgenden Fragen.") },
    ],
    parts: [
      {
        kind: "number", points: 1, unit: "m/s", answer: "v", decimals: 0,
        text: T("Aracın ilk sürati kaç m/s'dir?", "What is the vehicle's initial speed in m/s?", "Wie groß ist das Anfangstempo in m/s?"),
        solution: T("{vk} km/sa = {vk} / 3,6 = {v} m/s.", "{vk} km/h = {vk} / 3.6 = {v} m/s.", "{vk} km/h = {vk} / 3,6 = {v} m/s."),
      },
      {
        kind: "number", points: 2, unit: "m", answer: "xt", decimals: 1,
        text: T("Tepki süresi boyunca araç kaç metre yol alır?", "How far does the vehicle travel during the reaction time, in metres?", "Welchen Weg legt das Fahrzeug während der Reaktionszeit in Metern zurück?"),
        solution: T("Sabit süratli hareket: x = v · t = {v} · {tr} = {xt} m.", "Constant speed: x = v · t = {v} · {tr} = {xt} m.", "Konstantes Tempo: x = v · t = {v} · {tr} = {xt} m."),
      },
      {
        kind: "number", points: 2, unit: "m", answer: "xf", decimals: 1,
        text: T("Frenleme başladıktan sonra araç duruncaya kadar kaç metre yol alır?", "How far does the vehicle travel from the start of braking until it stops, in metres?", "Welchen Weg legt das Fahrzeug vom Bremsbeginn bis zum Stillstand in Metern zurück?"),
        solution: T("v<sub>son</sub>² = v² − 2 · a · x → 0 = {v}² − 2 · {a} · x → x = {=v*v} / {=2*a} = {xf} m. (Ya da: durma süresi {v}/{a} s, ortalama sürat {=v/2} m/s.)",
          "v<sub>final</sub>² = v² − 2 · a · x → 0 = {v}² − 2 · {a} · x → x = {=v*v} / {=2*a} = {xf} m. (Or: stopping time {v}/{a} s, average speed {=v/2} m/s.)",
          "v<sub>Ende</sub>² = v² − 2 · a · x → 0 = {v}² − 2 · {a} · x → x = {=v*v} / {=2*a} = {xf} m. (Oder: Bremszeit {v}/{a} s, Durchschnittstempo {=v/2} m/s.)"),
      },
      {
        kind: "number", points: 1, unit: "m", answer: "xd", decimals: 1,
        text: T("Sürücünün engeli gördüğü andan durana kadar aracın aldığı toplam yol kaç metredir?", "What total distance does the vehicle cover from the moment the driver sees the obstacle until it stops, in metres?", "Welchen Gesamtweg legt das Fahrzeug vom Erkennen des Hindernisses bis zum Stillstand in Metern zurück?"),
        solution: T("{xt} + {xf} = {xd} m.", "{xt} + {xf} = {xd} m.", "{xt} + {xf} = {xd} m."),
      },
      {
        kind: "select", points: 1,
        text: T("{if:q == 1|Sürücü yorgun olsaydı ve tepki süresi iki katına çıksaydı|{if:q == 2|Aracın ilk sürati iki katı olsaydı|Yol buzlu olsaydı ve frenleme ivmesinin büyüklüğü azalsaydı}} {if:q == 3|tepki süresi boyunca alınan yol|{if:q == 1|frenleme başladıktan sonra alınan yol|tepki süresi boyunca alınan yol}} nasıl değişirdi?",
          "If {if:q == 1|the driver were tired and the reaction time doubled|{if:q == 2|the vehicle's initial speed were doubled|the road were icy and the magnitude of the deceleration smaller}}, how would {if:q == 1|the distance travelled after braking starts|the distance travelled during the reaction time} change?",
          "Wie würde sich {if:q == 1|der Weg nach Bremsbeginn|der Weg während der Reaktionszeit} ändern, wenn {if:q == 1|der Fahrer müde wäre und sich die Reaktionszeit verdoppelte|{if:q == 2|das Anfangstempo doppelt so groß wäre|die Straße vereist und der Betrag der Verzögerung kleiner wäre}}?"),
        change: { before: "if(q == 1, xf, xt)", after: "xn" },
        solution: T("{if:q == 1|Fren mesafesi v²/(2a) yalnız sürat ve ivmeye bağlıdır; tepki süresi onu etkilemez (değişmez).|{if:q == 2|Tepki mesafesi v · t'dir; sürat iki katına çıkınca {=2*xt} m olur (artar).|Tepki süresince araç fren yapmadığı için ivme bu mesafeyi etkilemez (değişmez).}}",
          "{if:q == 1|The braking distance v²/(2a) depends only on speed and deceleration; the reaction time does not affect it (unchanged).|{if:q == 2|The reaction distance is v · t; with double speed it becomes {=2*xt} m (increases).|During the reaction time the vehicle is not braking, so the deceleration does not affect this distance (unchanged).}}",
          "{if:q == 1|Der Bremsweg v²/(2a) hängt nur von Tempo und Verzögerung ab; die Reaktionszeit beeinflusst ihn nicht (unverändert).|{if:q == 2|Der Reaktionsweg ist v · t; bei doppeltem Tempo wird er {=2*xt} m (nimmt zu).|Während der Reaktionszeit wird nicht gebremst, die Verzögerung beeinflusst diesen Weg nicht (unverändert).}}"),
      },
      {
        kind: "text", points: 3,
        text: T("Hareketin hız–zaman grafiğinin biçimini tarif ediniz. Toplam yolun bu grafikten nasıl bulunacağını açıklayınız.",
          "Describe the shape of the velocity–time graph of the motion. Explain how the total distance can be found from this graph.",
          "Beschreibe die Form des Geschwindigkeit-Zeit-Diagramms der Bewegung. Erkläre, wie man den Gesamtweg aus dem Diagramm erhält."),
        model: T("İlk {tr} s boyunca grafik {v} m/s değerinde yatay bir doğrudur (sabit hız). Sonra hız doğrusal olarak azalır ve {=tr+v/a} s anında sıfır olur (eğimi −{a} m/s² olan doğru). Toplam yol grafiğin altındaki alandır: dikdörtgen ({v} · {tr} = {xt} m) + üçgen (½ · {=v/a} · {v} = {xf} m) = {xd} m.",
          "For the first {tr} s the graph is a horizontal line at {v} m/s (constant velocity). Then the velocity falls linearly and reaches zero at t = {=tr+v/a} s (a line with slope −{a} m/s²). The total distance is the area under the graph: rectangle ({v} · {tr} = {xt} m) + triangle (½ · {=v/a} · {v} = {xf} m) = {xd} m.",
          "In den ersten {tr} s ist das Diagramm eine waagerechte Linie bei {v} m/s (konstante Geschwindigkeit). Dann fällt die Geschwindigkeit linear und erreicht bei t = {=tr+v/a} s null (Gerade mit Steigung −{a} m/s²). Der Gesamtweg ist die Fläche unter dem Diagramm: Rechteck ({v} · {tr} = {xt} m) + Dreieck (½ · {=v/a} · {v} = {xf} m) = {xd} m."),
        rubric: [
          { points: 1, text: T("Önce yatay (sabit hız) bölümü belirtir.", "Mentions the horizontal (constant velocity) part first.", "Nennt zuerst den waagerechten Teil (konstante Geschwindigkeit).") },
          { points: 1, text: T("Sonra sıfıra doğrusal azalan bölümü belirtir.", "Mentions the part decreasing linearly to zero.", "Nennt den linear auf null fallenden Teil.") },
          { points: 1, text: T("Yolun grafiğin altındaki alan (dikdörtgen + üçgen) olduğunu açıklar.", "Explains that the distance is the area under the graph (rectangle + triangle).", "Erklärt, dass der Weg die Fläche unter dem Diagramm ist (Rechteck + Dreieck).") },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  const row = (l, X) => `${X}: |{q${X}} − {p${X}}|${"{if:u" + X + " == 2| km/" + (l === "tr" ? "sa" : "h") + " = {=abs(q" + X + "-p" + X + ")/3.6} m/s| m/s}"} → a<sub>${X}</sub> = {w${X}} / {t${X}} = {a${X}:2} m/s².`;
  QB.solve({
    "fiz10-hareket-uc-arac-ivme-birim-siralama": {
      tr: ["İvmenin büyüklüğü, hız değişiminin büyüklüğünün geçen süreye oranıdır: a = |Δv| / Δt. Karşılaştırmadan önce bütün süratler m/s'ye çevrilir (1 km/sa = 1/3,6 m/s).", row("tr", "K"), row("tr", "L"), row("tr", "M"), "Değerler büyükten küçüğe sıralanır. (Yalnız hız değişimine bakmak ya da birim çevirmeden karşılaştırmak yanlış sıralama verebilir.)"],
      en: ["The magnitude of acceleration is the size of the velocity change divided by the time: a = |Δv| / Δt. Convert all speeds to m/s first (1 km/h = 1/3.6 m/s).", row("en", "K"), row("en", "L"), row("en", "M"), "Order the values from largest to smallest. (Comparing only the velocity change, or comparing without converting units, can give the wrong order.)"],
      de: ["Der Betrag der Beschleunigung ist die Geschwindigkeitsänderung durch die Zeit: a = |Δv| / Δt. Zuerst alle Tempos in m/s umrechnen (1 km/h = 1/3,6 m/s).", row("de", "K"), row("de", "L"), row("de", "M"), "Die Werte der Größe nach ordnen. (Nur die Geschwindigkeitsänderung oder Werte ohne Umrechnung zu vergleichen, kann falsch sein.)"],
    },
    "fiz10-hareket-xt-iki-arac-sonraki-uzaklik": {
      tr: [
        "Grafiklerin eğimi hızı verir: v<sub>K</sub> = ({xK1} − {xK0}) / 10 = {vK} m/s, v<sub>L</sub> = ({xL1} − {xL0}) / 10 = {vL} m/s.",
        "Hızlar değişmediği için t = {tq} s anında: x<sub>K</sub> = {xK0} + ({vK}) · {tq} = {xKq} m, x<sub>L</sub> = {xL0} + ({vL}) · {tq} = {xLq} m.",
        "Aradaki uzaklık |x<sub>K</sub> − x<sub>L</sub>| = |{xKq} − ({xLq})| = {A} m.",
      ],
      en: [
        "The slopes give the velocities: v<sub>K</sub> = ({xK1} − {xK0}) / 10 = {vK} m/s, v<sub>L</sub> = ({xL1} − {xL0}) / 10 = {vL} m/s.",
        "The velocities stay the same, so at t = {tq} s: x<sub>K</sub> = {xK0} + ({vK}) · {tq} = {xKq} m, x<sub>L</sub> = {xL0} + ({vL}) · {tq} = {xLq} m.",
        "Separation |x<sub>K</sub> − x<sub>L</sub>| = |{xKq} − ({xLq})| = {A} m.",
      ],
      de: [
        "Die Steigungen liefern die Geschwindigkeiten: v<sub>K</sub> = ({xK1} − {xK0}) / 10 = {vK} m/s, v<sub>L</sub> = ({xL1} − {xL0}) / 10 = {vL} m/s.",
        "Die Geschwindigkeiten bleiben gleich, also bei t = {tq} s: x<sub>K</sub> = {xK0} + ({vK}) · {tq} = {xKq} m, x<sub>L</sub> = {xL0} + ({vL}) · {tq} = {xLq} m.",
        "Abstand |x<sub>K</sub> − x<sub>L</sub>| = |{xKq} − ({xLq})| = {A} m.",
      ],
    },
    "fiz10-hareket-ucak-pist-durma-degisim": {
      tr: [
        "Sabit ivmeyle duran bir cisim için: durma süresi t = v / a, durma mesafesi x = v² / (2a), ortalama sürat (v + 0) / 2 = v / 2.",
        "1. durum: t = {v0} / {a} = {=v0/a:2} s, x = {=v0*v0} / {=2*a} = {=v0*v0/(2*a):1} m, ortalama sürat {=v0/2} m/s.",
        "2. durum: v = {v2} m/s, a = {a2} m/s² → t = {=v2/a2:2} s, x = {=v2*v2/(2*a2):1} m, ortalama sürat {=v2/2} m/s.",
        "{if:m == 4|Kütle, ivme aynı kaldığı sürece bu üç büyüklüğü etkilemez.|Değerler karşılaştırılarak her büyüklüğün artıp azaldığı ya da aynı kaldığı bulunur.}",
      ],
      en: [
        "For a body stopping with constant deceleration: stopping time t = v / a, stopping distance x = v² / (2a), average speed (v + 0) / 2 = v / 2.",
        "Case 1: t = {v0} / {a} = {=v0/a:2} s, x = {=v0*v0} / {=2*a} = {=v0*v0/(2*a):1} m, average speed {=v0/2} m/s.",
        "Case 2: v = {v2} m/s, a = {a2} m/s² → t = {=v2/a2:2} s, x = {=v2*v2/(2*a2):1} m, average speed {=v2/2} m/s.",
        "{if:m == 4|As long as the deceleration is the same, the mass does not affect these three quantities.|Compare the values to see whether each quantity increases, decreases or stays the same.}",
      ],
      de: [
        "Für einen Körper, der mit konstanter Verzögerung anhält: Anhaltezeit t = v / a, Anhalteweg x = v² / (2a), Durchschnittstempo (v + 0) / 2 = v / 2.",
        "Fall 1: t = {v0} / {a} = {=v0/a:2} s, x = {=v0*v0} / {=2*a} = {=v0*v0/(2*a):1} m, Durchschnittstempo {=v0/2} m/s.",
        "Fall 2: v = {v2} m/s, a = {a2} m/s² → t = {=v2/a2:2} s, x = {=v2*v2/(2*a2):1} m, Durchschnittstempo {=v2/2} m/s.",
        "{if:m == 4|Solange die Verzögerung gleich ist, beeinflusst die Masse diese drei Größen nicht.|Durch Vergleich der Werte ergibt sich, ob jede Größe zu- oder abnimmt oder gleich bleibt.}",
      ],
    },
  });

  // ======================================================================
  // aile-21 (K14 parti 18, #27): 10. sınıf hareket +6 kalıp — ortalama sürat, v–t eğimi, işaretli hız.
  // Aileler: hareket-ortalama (kolay + orta), hareket-vt-egim (kolay + orta), hareket-isaretli (kolay + orta).
  // Bağımsız çözümler: tools/solvers-aile21.js. Tüm metin ve şekiller bu proje için özgündür.
  // ======================================================================
  {
    const { X, FC } = QB.ORTAK;
    const T21 = QB.templates.length;
    const add21 = (t) => QB.add({ subject: "fizik", topic: "hareket", grade: 10, ...t });
    const ok = (x) => `abs((${x}) - round(${x})) < 0.000001`;

    // yol şeridi: seg [{f (uzunluk oranı), ust (hız etiketi), alt (uzaklık/süre etiketi)}], names noktalar, obj(f, x, y) başlangıç nesnesi
    function yolFig(f, o) {
      const s = f.svg(340, 158), X0 = 26, X1 = 314, Y = 100, W = X1 - X0;
      const tot = o.seg.reduce((a, g) => a + g.f, 0);
      let c = 0; const xs = [X0];
      for (const g of o.seg) { c += g.f; xs.push(X0 + W * c / tot); }
      s.add(f.line(X0, Y, X1, Y));
      xs.forEach((x, i) => s.add(f.line(x, Y - 5, x, Y + 5), f.text(x, Y + 16, o.names[i], { cls: "mut" })));
      o.seg.forEach((g, i) => {
        const xa = xs[i], xb = xs[i + 1];
        if (g.ust) s.add(f.arrow(xa + 5, Y - 44, xb - 5, Y - 44), f.text((xa + xb) / 2, Y - 56, g.ust, { halo: true }));
        if (g.alt) s.add(f.dimH(xa, xb, Y + 34, g.alt, true, true));
      });
      if (o.obj) s.add(o.obj(f, X0, Y));
      if (o.olcekSiz) s.add(f.text(336, 12, FC(f, "Şekil ölçekli değildir", "Figure not to scale", "Abbildung nicht maßstäblich"), { cls: "mut", size: 11, a: "end" }));
      return s;
    }
    // zaman şeridi: parts [{t, et, cls}] (genişlik süreyle orantılı)
    function zamanFig(f, parts, ust, olcekSiz) {
      const s = f.svg(340, 130), X0 = 24, W = 292, Y = 52, H = 34, tot = parts.reduce((a, p) => a + p.t, 0);
      let x = X0;
      for (const p of parts) {
        const w = olcekSiz ? W / parts.length : W * p.t / tot;   // ölçeksiz şeritte eşit genişlik (etiketler sığsın)
        s.add(f.rect(x, Y, w, H, p.cls || "obj"), f.text(x + w / 2, Y - 11, p.et, { halo: true }), f.dimH(x, x + w, Y + H + 18, p.alt, true, true));
        x += w;
      }
      s.add(f.text(X0, 22, ust, { a: "start" }));
      if (olcekSiz) s.add(f.text(336, 12, FC(f, "Şekil ölçekli değildir", "Figure not to scale", "Abbildung nicht maßstäblich"), { cls: "mut", size: 11, a: "end" }));
      return s;
    }
    // v–t grafiği: pts çizgi, ext kesikli uzantı [[t1,v1],[t2,v2]], mark [[t, v, yazı, dx, dy]], icon(f)
    function vtG(f, o) {
      const s = f.svg(340, 172), gx = 52, gy = 22, gw = 226, gh = 120, ymin = o.ymin ?? 0;
      const Xg = (t) => gx + t / o.xmax * gw, Yg = (v) => gy + gh - (v - ymin) / (o.ymax - ymin) * gh;
      s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: o.xmax, ymax: o.ymax, ymin, xticks: o.xt || [], yticks: o.yt || [], pts: o.pts, yLabel: "v (m/s)", xLabel: "t (s)" }));
      for (const l of o.lines || []) s.add(f.polyline(l.pts.map(([t, v]) => [Xg(t), Yg(v)]), l.cls || "plot"));
      for (const m of o.ext || []) s.add(f.line(Xg(m[0][0]), Yg(m[0][1]), Xg(m[1][0]), Yg(m[1][1]), "dash"));
      for (const m of o.mark || []) s.add(f.dot(Xg(m[0]), Yg(m[1])), m[2] ? f.text(Xg(m[0]) + (m[3] ?? 7), Yg(m[1]) + (m[4] ?? -11), m[2], { a: "start", halo: true }) : "");
      if (o.icon) s.add(o.icon(f));
      return s;
    }
    const carI = (f, x, y) => f.car(x + 2, y + 4, 38);

    // ---------- A1) KOLAY: ortalama sürat ----------
    const AO = "hareket-ortalama";
    add21({
      id: "fiz10-hareket-ortalama-surat-kolay", level: 1, aile: AO, unit: "km/h", decimals: 0,
      scenarios: [
        { // k1 otomobil: ilk yarı yol v1, ikinci yarı v2
          vars: { s: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, v1: "pick(s, 20, 30, 40, 60, 10, 12, 20, 30, 50)", v2: "pick(s, 30, 60, 60, 90, 15, 36, 60, 45, 75)" },
          answer: "2 * v1 * v2 / (v1 + v2)",
          distractors: ["(v1 + v2) / 2", "v1 * v2 / (v1 + v2)", "sqrt(v1 * v2) + 1", "v1 + v2", "abs(v2 - v1)"],
          figure: (v, f) => yolFig(f, { names: "ABC", seg: [{ f: 1, ust: "v₁ = " + f.$("v1") + " km/h", alt: "x" }, { f: 1, ust: "v₂ = " + f.$("v2") + " km/h", alt: "x" }], obj: carI }),
          text: X((w) => w("Bir otomobil, A kentinden C kentine giderken yolun ilk yarısını {v1} km/h, ikinci yarısını {v2} km/h sabit süratle alıyor; yolda hiç durmuyor. Otomobilin tüm yol boyunca ortalama sürati kaç km/h'tir?",
            "A car travelling from city A to city C covers the first half of the route at a constant speed of {v1} km/h and the second half at {v2} km/h, without stopping. What is the car's average speed over the whole route, in km/h?",
            "Ein Auto fährt von Stadt A nach Stadt C; die erste Hälfte der Strecke legt es mit konstanten {v1} km/h zurück, die zweite Hälfte mit {v2} km/h, ohne anzuhalten. Wie groß ist die Durchschnittsgeschwindigkeit (Tempo) über die ganze Strecke, in km/h?")),
          steps: X((w) => [
            w("Yolun yarısı x olsun, toplam yol 2x'tir. Süreler: t₁ = x/{v1} ve t₂ = x/{v2}.", "Let half the route be x, so the total distance is 2x. The times are t₁ = x/{v1} and t₂ = x/{v2}.", "Die halbe Strecke sei x, die Gesamtstrecke also 2x. Die Zeiten sind t₁ = x/{v1} und t₂ = x/{v2}."),
            w("Ortalama sürat = toplam yol / toplam süre = 2x / (x/{v1} + x/{v2}) = 2·{v1}·{v2} / ({v1} + {v2}) = {=2*v1*v2/(v1+v2):0} km/h. (Hızların aritmetik ortalaması, {=(v1+v2)/2:1} km/h, doğru değildir: yavaş kısımda daha uzun süre geçer.)",
              "Average speed = total distance / total time = 2x / (x/{v1} + x/{v2}) = 2·{v1}·{v2} / ({v1} + {v2}) = {=2*v1*v2/(v1+v2):0} km/h. (The arithmetic mean of the speeds, {=(v1+v2)/2:1} km/h, is wrong: more time is spent on the slow half.)",
              "Durchschnittstempo = Gesamtstrecke / Gesamtzeit = 2x / (x/{v1} + x/{v2}) = 2·{v1}·{v2} / ({v1} + {v2}) = {=2*v1*v2/(v1+v2):0} km/h. (Das arithmetische Mittel der Tempi, {=(v1+v2)/2:1} km/h, ist falsch: Auf dem langsamen Abschnitt vergeht mehr Zeit.)"),
          ]),
        },
        { // k2 koşucu: eşit sürelerde v1 ve v2
          unit: "m/s",
          vars: { v1: { values: [2, 4, 6, 8, 10] }, v2: { values: [4, 6, 8, 10, 12] }, t: { values: [20, 30, 40, 60] } },
          where: ["v1 != v2"],
          answer: "(v1 + v2) / 2",
          distractors: ["2 * v1 * v2 / (v1 + v2)", "sqrt(v1 * v2)", "v1 + v2", "abs(v2 - v1)", "v1 * v2 / (v1 + v2)"],
          figure: (v, f) => yolFig(f, { names: "KLM", seg: [{ f: v.v1, ust: "v₁ = " + f.$("v1") + " m/s", alt: "t = " + f.$("t") + " s" }, { f: v.v2, ust: "v₂ = " + f.$("v2") + " m/s", alt: "t = " + f.$("t") + " s" }], obj: (f, x, y) => f.kisi(x + 12, y + 2, 38, 1) }),
          text: X((w) => w("Bir koşucu düz bir parkurda önce {t} s boyunca {v1} m/s, hemen ardından yine {t} s boyunca {v2} m/s sabit süratle koşuyor. Koşucunun bu toplam süre boyunca ortalama sürati kaç m/s'dir?",
            "A runner on a straight track runs at a constant {v1} m/s for {t} s and then at a constant {v2} m/s for another {t} s. What is the runner's average speed over the whole time, in m/s?",
            "Eine Läuferin läuft auf einer geraden Bahn zuerst {t} s lang mit konstanten {v1} m/s und gleich danach weitere {t} s mit konstanten {v2} m/s. Wie groß ist ihr Durchschnittstempo über die gesamte Zeit, in m/s?")),
          steps: X((w) => [
            w("Yollar: x₁ = {v1}·{t} = {=v1*t:0} m ve x₂ = {v2}·{t} = {=v2*t:0} m. Toplam yol {=(v1+v2)*t:0} m, toplam süre {=2*t:0} s.", "Distances: x₁ = {v1}·{t} = {=v1*t:0} m and x₂ = {v2}·{t} = {=v2*t:0} m. Total distance {=(v1+v2)*t:0} m, total time {=2*t:0} s.", "Strecken: x₁ = {v1}·{t} = {=v1*t:0} m und x₂ = {v2}·{t} = {=v2*t:0} m. Gesamtstrecke {=(v1+v2)*t:0} m, Gesamtzeit {=2*t:0} s."),
            w("Ortalama sürat = {=(v1+v2)*t:0} / {=2*t:0} = {=(v1+v2)/2:0} m/s. (Süreler eşit olduğundan sonuç iki hızın aritmetik ortalamasıdır.)", "Average speed = {=(v1+v2)*t:0} / {=2*t:0} = {=(v1+v2)/2:0} m/s. (The times are equal, so the result is the arithmetic mean of the two speeds.)", "Durchschnittstempo = {=(v1+v2)*t:0} / {=2*t:0} = {=(v1+v2)/2:0} m/s. (Die Zeiten sind gleich, also ist das Ergebnis das arithmetische Mittel beider Tempi.)"),
          ]),
        },
        { // k3 kargo robotu: üç evre (v, t)
          unit: "m/s",
          vars: { v1: { values: [2, 4, 5, 6, 8] }, t1: { values: [10, 20, 30] }, v2: { values: [3, 5, 6, 8, 10] }, t2: { values: [10, 20, 30] }, v3: { values: [2, 4, 6, 7, 9] }, t3: { values: [10, 20, 30, 40] }, d: "v1 * t1 + v2 * t2 + v3 * t3", T: "t1 + t2 + t3" },
          where: [ok("d / T"), "abs(d / T - (v1 + v2 + v3) / 3) > 0.5", "v1 != v2", "v2 != v3", "v1 != v3", "v1 * t1 >= 0.2 * d", "v2 * t2 >= 0.2 * d", "v3 * t3 >= 0.2 * d"],
          answer: "d / T",
          distractors: ["(v1 + v2 + v3) / 3", "d / (t1 + t2)", "d / 3", "v1 + v2 + v3", "(v1 * t1 + v2 * t2) / (t1 + t2)"],
          figure: (v, f) => yolFig(f, { names: "ABCD", seg: [{ f: v.v1 * v.t1, ust: "v₁ = " + f.$("v1"), alt: f.$("t1") + " s" }, { f: v.v2 * v.t2, ust: "v₂ = " + f.$("v2"), alt: f.$("t2") + " s" }, { f: v.v3 * v.t3, ust: "v₃ = " + f.$("v3"), alt: f.$("t3") + " s" }], obj: (f, x, y) => f.nesne("robot", x + 2, y - 28, 30, 28) }),
          text: X((w) => w("Bir depoda düz bir koridorda ilerleyen kargo robotu, aynı yönde önce {t1} s boyunca {v1} m/s, sonra {t2} s boyunca {v2} m/s ve en son {t3} s boyunca {v3} m/s sabit süratle gidiyor (hızlar m/s cinsindendir; ara sürelerde duraksama yok). Robotun tüm yolculuk boyunca ortalama sürati kaç m/s'dir?",
            "A cargo robot moving along a straight corridor in a warehouse goes in the same direction at a constant {v1} m/s for {t1} s, then {v2} m/s for {t2} s and finally {v3} m/s for {t3} s (speeds in m/s; no pauses in between). What is the robot's average speed over the whole trip, in m/s?",
            "Ein Lagerroboter fährt in einem geraden Gang in gleicher Richtung zuerst {t1} s lang mit konstanten {v1} m/s, dann {t2} s lang mit {v2} m/s und zuletzt {t3} s lang mit {v3} m/s (Tempi in m/s; keine Pausen dazwischen). Wie groß ist sein Durchschnittstempo über die ganze Fahrt, in m/s?")),
          steps: X((w) => [
            w("Evre yolları: {v1}·{t1} = {=v1*t1:0} m, {v2}·{t2} = {=v2*t2:0} m, {v3}·{t3} = {=v3*t3:0} m. Toplam yol {=d:0} m.", "Distances per phase: {v1}·{t1} = {=v1*t1:0} m, {v2}·{t2} = {=v2*t2:0} m, {v3}·{t3} = {=v3*t3:0} m. Total distance {=d:0} m.", "Strecken je Abschnitt: {v1}·{t1} = {=v1*t1:0} m, {v2}·{t2} = {=v2*t2:0} m, {v3}·{t3} = {=v3*t3:0} m. Gesamtstrecke {=d:0} m."),
            w("Toplam süre {t1} + {t2} + {t3} = {=T:0} s. Ortalama sürat = {=d:0} / {=T:0} = {=d/T:0} m/s. (Üç hızın ortalaması, {=(v1+v2+v3)/3:1} m/s, süreleri hesaba katmadığı için yanlıştır.)", "Total time {t1} + {t2} + {t3} = {=T:0} s. Average speed = {=d:0} / {=T:0} = {=d/T:0} m/s. (The mean of the three speeds, {=(v1+v2+v3)/3:1} m/s, ignores the durations and is wrong.)", "Gesamtzeit {t1} + {t2} + {t3} = {=T:0} s. Durchschnittstempo = {=d:0} / {=T:0} = {=d/T:0} m/s. (Das Mittel der drei Tempi, {=(v1+v2+v3)/3:1} m/s, ignoriert die Dauern und ist falsch.)"),
          ]),
        },
        { // k4 kargo dronu: hareket + havada bekleme
          unit: "m/s",
          vars: { v1: { values: [4, 5, 6, 8, 10] }, t1: { values: [20, 30, 40, 50] }, tb: { values: [10, 20, 30] }, v2: { values: [3, 4, 5, 6, 8, 9] }, t3: { values: [10, 20, 30, 40] }, d: "v1 * t1 + v2 * t3", T: "t1 + tb + t3" },
          where: [ok("d / T"), "abs(d / T - (v1 + v2) / 3) > 0.5", "abs(d / T - d / (t1 + t3)) > 0.5", "tb >= 0.18 * T", "t3 >= 0.18 * T"],
          answer: "d / T",
          distractors: ["d / (t1 + t3)", "(v1 + v2) / 2", "(v1 + v2) / 3", "d / (tb + t3)", "v1 + v2"],
          figure: (v, f) => zamanFig(f, [{ t: v.t1, et: "v₁ = " + f.$("v1"), alt: f.$("t1") + " s" }, { t: v.tb, et: FC(f, "bekleme", "hover", "Warten"), cls: "ghost", alt: f.$("tb") + " s" }, { t: v.t3, et: "v₂ = " + f.$("v2"), alt: f.$("t3") + " s" }], FC(f, "Zaman şeridi (m/s)", "Time strip (m/s)", "Zeitstreifen (m/s)")),
          text: X((w) => w("Bir kargo dronu düz bir hat boyunca {t1} s boyunca {v1} m/s sabit süratle ilerliyor; paketi bırakmak için {tb} s havada hareketsiz kalıyor, sonra aynı yönde {t3} s boyunca {v2} m/s süratle devam ediyor. Dronun tüm hareketi boyunca (bekleme süresi dâhil) ortalama sürati kaç m/s'dir?",
            "A delivery drone flies along a straight line at a constant {v1} m/s for {t1} s, hovers motionless for {tb} s to drop a parcel, and then continues in the same direction at {v2} m/s for {t3} s. What is the drone's average speed over the whole flight, including the hovering time, in m/s?",
            "Eine Lieferdrohne fliegt {t1} s lang mit konstanten {v1} m/s entlang einer Geraden, schwebt zum Abwerfen eines Pakets {tb} s lang still und fliegt dann in gleicher Richtung {t3} s lang mit {v2} m/s weiter. Wie groß ist ihr Durchschnittstempo über den gesamten Flug einschließlich der Schwebezeit, in m/s?")),
          steps: X((w) => [
            w("Alınan yol yalnız hareketli evrelerde artar: {v1}·{t1} + {v2}·{t3} = {=v1*t1:0} + {=v2*t3:0} = {=d:0} m.", "Distance grows only during the moving phases: {v1}·{t1} + {v2}·{t3} = {=v1*t1:0} + {=v2*t3:0} = {=d:0} m.", "Die Strecke wächst nur in den Flugabschnitten: {v1}·{t1} + {v2}·{t3} = {=v1*t1:0} + {=v2*t3:0} = {=d:0} m."),
            w("Bekleme de toplam süreye girer: {t1} + {tb} + {t3} = {=T:0} s. Ortalama sürat = {=d:0} / {=T:0} = {=d/T:0} m/s.", "The hovering counts in the total time: {t1} + {tb} + {t3} = {=T:0} s. Average speed = {=d:0} / {=T:0} = {=d/T:0} m/s.", "Das Schweben zählt zur Gesamtzeit: {t1} + {tb} + {t3} = {=T:0} s. Durchschnittstempo = {=d:0} / {=T:0} = {=d/T:0} m/s."),
          ]),
        },
        { // k5 tren: yolun 1/3'ü v1, 2/3'ü v2
          vars: { s: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, v1: "pick(s, 30, 20, 40, 60, 10, 30, 50, 24, 40)", v2: "pick(s, 60, 40, 80, 120, 20, 15, 100, 48, 20)" },
          answer: "3 * v1 * v2 / (v2 + 2 * v1)",
          distractors: ["(v1 + v2) / 2", "(v1 + 2 * v2) / 3", "(2 * v1 + v2) / 3", "2 * v1 * v2 / (v1 + v2)", "v1 * v2 / (v1 + v2)"],
          figure: (v, f) => yolFig(f, { names: "ABC", seg: [{ f: 1, ust: "v₁ = " + f.$("v1") + " km/h", alt: "x/3" }, { f: 2, ust: "v₂ = " + f.$("v2") + " km/h", alt: "2x/3" }], obj: (f, x, y) => f.nesne("wagon", x + 2, y - 26, 34, 26) }),
          text: X((w) => w("Düz bir demiryolunda giden bir tren, A istasyonundan C istasyonuna kadar olan yolun ilk üçte birini {v1} km/h, kalan üçte ikisini {v2} km/h sabit süratle alıyor (durmuyor). Trenin A–C arasındaki ortalama sürati kaç km/h'tir?",
            "A train on a straight railway covers the first third of the distance from station A to station C at a constant {v1} km/h and the remaining two thirds at {v2} km/h (no stops). What is the train's average speed between A and C, in km/h?",
            "Ein Zug auf einer geraden Bahnstrecke legt das erste Drittel der Strecke von Bahnhof A nach Bahnhof C mit konstanten {v1} km/h zurück, die restlichen zwei Drittel mit {v2} km/h (keine Halte). Wie groß ist sein Durchschnittstempo zwischen A und C, in km/h?")),
          steps: X((w) => [
            w("Toplam yol x olsun. t₁ = (x/3)/{v1} = x/{=3*v1:0} ve t₂ = (2x/3)/{v2} = x/{=1.5*v2:1}.", "Let the total distance be x. t₁ = (x/3)/{v1} = x/{=3*v1:0} and t₂ = (2x/3)/{v2} = x/{=1.5*v2:1}.", "Die Gesamtstrecke sei x. t₁ = (x/3)/{v1} = x/{=3*v1:0} und t₂ = (2x/3)/{v2} = x/{=1.5*v2:1}."),
            w("Ortalama sürat = x / (t₁ + t₂) = 1 / (1/{=3*v1:0} + 1/{=1.5*v2:1}) = {=3*v1*v2/(v2+2*v1):0} km/h.", "Average speed = x / (t₁ + t₂) = 1 / (1/{=3*v1:0} + 1/{=1.5*v2:1}) = {=3*v1*v2/(v2+2*v1):0} km/h.", "Durchschnittstempo = x / (t₁ + t₂) = 1 / (1/{=3*v1:0} + 1/{=1.5*v2:1}) = {=3*v1*v2/(v2+2*v1):0} km/h."),
          ]),
        },
      ],
    });

    // ---------- A2) ORTA: ortalama sürat verilmiş, bilinmeyen hız ya da süre ----------
    add21({
      id: "fiz10-hareket-ortalama-ters-orta", level: 2, aile: AO, unit: "km/h", decimals: 0,
      scenarios: [
        { // k1 ilk yarı v1, tüm yolun ortalaması vo → ikinci yarının sürati
          vars: { s: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, v1: "pick(s, 20, 30, 40, 60, 10, 12, 20, 30, 50)", vo: "pick(s, 24, 40, 48, 72, 12, 18, 30, 36, 60)" },
          answer: "v1 * vo / (2 * v1 - vo)",
          distractors: ["2 * vo - v1", "vo", "v1 + vo", "abs(vo - v1)", "v1 * vo / (v1 + vo)"],
          figure: (v, f) => yolFig(f, { names: "ABC", seg: [{ f: 1, ust: "v₁ = " + f.$("v1") + " km/h", alt: "x" }, { f: 1, ust: "v₂ = ?", alt: "x" }], obj: carI }),
          text: X((w) => w("Bir otomobil, A kentinden C kentine giderken yolun ilk yarısını {v1} km/h sabit süratle gidiyor. Tüm yol boyunca ortalama sürati {vo} km/h olduğuna göre otomobil yolun ikinci yarısını kaç km/h sabit süratle gitmiştir?",
            "A car travelling from city A to city C covers the first half of the route at a constant {v1} km/h. Its average speed over the whole route is {vo} km/h. At what constant speed did it cover the second half, in km/h?",
            "Ein Auto fährt von Stadt A nach Stadt C und legt die erste Hälfte der Strecke mit konstanten {v1} km/h zurück. Sein Durchschnittstempo über die ganze Strecke beträgt {vo} km/h. Mit welchem konstanten Tempo fuhr es die zweite Hälfte, in km/h?")),
          steps: X((w) => [
            w("Yarı yol x ise toplam yol 2x ve toplam süre 2x/{vo}. İlk yarı t₁ = x/{v1} sürer.", "If half the route is x, the total distance is 2x and the total time is 2x/{vo}. The first half takes t₁ = x/{v1}.", "Ist die halbe Strecke x, beträgt die Gesamtstrecke 2x und die Gesamtzeit 2x/{vo}. Die erste Hälfte dauert t₁ = x/{v1}."),
            w("İkinci yarının süresi: t₂ = 2x/{vo} − x/{v1}; buradan v₂ = x/t₂ = 1 / (2/{vo} − 1/{v1}) = {=v1*vo/(2*v1-vo):0} km/h.", "Time for the second half: t₂ = 2x/{vo} − x/{v1}; so v₂ = x/t₂ = 1 / (2/{vo} − 1/{v1}) = {=v1*vo/(2*v1-vo):0} km/h.", "Zeit für die zweite Hälfte: t₂ = 2x/{vo} − x/{v1}; also v₂ = x/t₂ = 1 / (2/{vo} − 1/{v1}) = {=v1*vo/(2*v1-vo):0} km/h."),
          ]),
        },
        { // k2 eşit süreler: v1 ve ortalama → v2
          unit: "m/s",
          vars: { v1: { values: [2, 4, 6, 8] }, vo: { values: [4, 5, 6, 7] }, t: { values: [20, 30, 40, 60] }, v2: "2 * vo - v1" },
          where: ["v2 > 0", "v2 != v1", "2 * v1 != vo"],
          answer: "2 * vo - v1",
          distractors: ["vo", "vo - v1", "vo + v1", "v1 * vo / (2 * v1 - vo)", "2 * v1 * vo / (v1 + vo)"],
          figure: (v, f) => yolFig(f, { olcekSiz: true, names: "KLM", seg: [{ f: 1, ust: "v₁ = " + f.$("v1") + " m/s", alt: "t = " + f.$("t") + " s" }, { f: 1, ust: "v₂ = ?", alt: "t = " + f.$("t") + " s" }], obj: (f, x, y) => f.kisi(x + 12, y + 2, 38, 1) }),
          text: X((w) => w("Bir kurye, mopediyle trafik ışıkları arasındaki düz bir caddede iki eşit süreli bölüm gidiyor: ilk {t} saniyede sürati sabit {v1} m/s, sonraki {t} saniyede ise sabit ama bilinmeyen bir v₂ değerindedir. Kuryenin bu iki bölümdeki ortalama sürati {vo} m/s ölçüldüğüne göre v₂ kaç m/s'dir?",
            "A courier on a moped rides two parts of equal duration along a straight street between traffic lights: in the first {t} seconds the speed is a constant {v1} m/s, in the next {t} seconds a constant but unknown v₂. The courier's average speed over the two parts is measured as {vo} m/s. What is v₂, in m/s?",
            "Ein Kurier fährt mit dem Moped auf einer geraden Straße zwischen zwei Ampeln zwei gleich lange Abschnitte: in den ersten {t} Sekunden mit konstanten {v1} m/s, in den nächsten {t} Sekunden mit einem konstanten, unbekannten Tempo v₂. Das gemessene Durchschnittstempo über beide Abschnitte beträgt {vo} m/s. Wie groß ist v₂, in m/s?")),
          steps: X((w) => [
            w("Toplam süre 2·{t} = {=2*t:0} s; toplam yol = {vo}·{=2*t:0} = {=vo*2*t:0} m.", "Total time 2·{t} = {=2*t:0} s; total distance = {vo}·{=2*t:0} = {=vo*2*t:0} m.", "Gesamtzeit 2·{t} = {=2*t:0} s; Gesamtstrecke = {vo}·{=2*t:0} = {=vo*2*t:0} m."),
            w("İlk evre {v1}·{t} = {=v1*t:0} m; ikinci evre {=vo*2*t:0} − {=v1*t:0} = {=vo*2*t-v1*t:0} m. v₂ = {=vo*2*t-v1*t:0} / {t} = {=2*vo-v1:0} m/s.", "First phase {v1}·{t} = {=v1*t:0} m; second phase {=vo*2*t:0} − {=v1*t:0} = {=vo*2*t-v1*t:0} m. v₂ = {=vo*2*t-v1*t:0} / {t} = {=2*vo-v1:0} m/s.", "Erste Phase {v1}·{t} = {=v1*t:0} m; zweite Phase {=vo*2*t:0} − {=v1*t:0} = {=vo*2*t-v1*t:0} m. v₂ = {=vo*2*t-v1*t:0} / {t} = {=2*vo-v1:0} m/s."),
          ]),
        },
        { // k3 bisikletli antrenman: son evrenin sürati
          unit: "m/s",
          vars: { v1: { values: [2, 4, 5, 6, 8] }, t1: { values: [10, 20, 30] }, v2: { values: [3, 5, 6, 8, 10] }, t2: { values: [10, 20, 30] }, t3: { values: [10, 20, 30, 40] }, vo: { values: [4, 5, 6, 7, 8, 9, 10] }, T: "t1 + t2 + t3", v3: "(vo * T - v1 * t1 - v2 * t2) / t3" },
          where: [ok("v3"), "v3 >= 2", "v3 <= 16", "v3 != v1", "v3 != v2", "v1 != v2"],
          answer: "v3",
          distractors: ["3 * vo - v1 - v2", "vo * T / t3", "(vo * T - v1 * t1 - v2 * t2) / T", "vo", "(vo * T - v1 * t1 - v2 * t2) / (t1 + t2)"],
          figure: (v, f) => yolFig(f, { olcekSiz: true, names: "ABCD", seg: [{ f: v.t1, ust: "v₁ = " + f.$("v1"), alt: f.$("t1") + " s" }, { f: v.t2, ust: "v₂ = " + f.$("v2"), alt: f.$("t2") + " s" }, { f: v.t3, ust: "v₃ = ?", alt: f.$("t3") + " s" }], obj: (f, x, y) => f.kisi(x + 12, y + 2, 38, 1) }),
          text: X((w) => w("Bir bisikletli, düz bir sahil yolunda üç bölümlük bir antrenman yapıyor. İlk bölümde {t1} s pedal çevirerek {v1} m/s, ikinci bölümde {t2} s boyunca {v2} m/s süratle gidiyor; son {t3} s'lik bölümde ise süratini sabit tutuyor. Saatinin ölçtüğü ortalama sürat {vo} m/s ise bisikletli son bölümde hangi sabit süratle (m/s) gitmiştir?",
            "A cyclist does a three-part workout on a straight seaside road. In the first part they ride at {v1} m/s for {t1} s, in the second at {v2} m/s for {t2} s; in the last part, lasting {t3} s, they keep a steady speed. If their watch shows an average speed of {vo} m/s, at what steady speed (in m/s) did they ride the last part?",
            "Eine Radfahrerin absolviert auf einer geraden Uferstraße ein Training in drei Abschnitten: zuerst {t1} s mit {v1} m/s, dann {t2} s mit {v2} m/s; im letzten Abschnitt von {t3} s fährt sie mit gleichbleibendem Tempo. Ihre Uhr zeigt ein Durchschnittstempo von {vo} m/s. Mit welchem gleichbleibenden Tempo (in m/s) fuhr sie den letzten Abschnitt?")),
          steps: X((w) => [
            w("Toplam süre {=T:0} s olduğundan toplam yol = {vo}·{=T:0} = {=vo*T:0} m.", "The total time is {=T:0} s, so the total distance = {vo}·{=T:0} = {=vo*T:0} m.", "Die Gesamtzeit beträgt {=T:0} s, also ist die Gesamtstrecke = {vo}·{=T:0} = {=vo*T:0} m."),
            w("İlk iki evre {v1}·{t1} + {v2}·{t2} = {=v1*t1+v2*t2:0} m; kalan yol {=vo*T-v1*t1-v2*t2:0} m, {t3} s'de alınıyor: v₃ = {=vo*T-v1*t1-v2*t2:0} / {t3} = {=v3:0} m/s.", "The first two phases give {v1}·{t1} + {v2}·{t2} = {=v1*t1+v2*t2:0} m; the remaining {=vo*T-v1*t1-v2*t2:0} m is covered in {t3} s: v₃ = {=vo*T-v1*t1-v2*t2:0} / {t3} = {=v3:0} m/s.", "Die ersten beiden Abschnitte ergeben {v1}·{t1} + {v2}·{t2} = {=v1*t1+v2*t2:0} m; die restlichen {=vo*T-v1*t1-v2*t2:0} m werden in {t3} s zurückgelegt: v₃ = {=vo*T-v1*t1-v2*t2:0} / {t3} = {=v3:0} m/s."),
          ]),
        },
        { // k4 dron: toplam ortalama verilmiş → bekleme süresi
          unit: "s",
          vars: { v1: { values: [4, 5, 6, 8, 10] }, t1: { values: [20, 30, 40, 50] }, v2: { values: [3, 4, 5, 6, 8, 9] }, t3: { values: [10, 20, 30, 40] }, vo: { values: [2, 3, 4, 5] }, d: "v1 * t1 + v2 * t3", tb: "d / vo - t1 - t3" },
          where: [ok("tb"), "tb >= 10", "tb <= 80"],
          answer: "tb",
          distractors: ["d / vo", "d / vo - t1", "d / vo - t3", "t1 + t3", "d / vo - t1 - t3 + t3 / 2"],
          figure: (v, f) => zamanFig(f, [{ t: v.t1, et: "v₁ = " + f.$("v1"), alt: f.$("t1") + " s" }, { t: (v.t1 + v.t3) / 2, et: FC(f, "bekleme", "hover", "Warten"), cls: "ghost", alt: "t_b = ?" }, { t: v.t3, et: "v₂ = " + f.$("v2"), alt: f.$("t3") + " s" }], FC(f, "Zaman şeridi (m/s)", "Time strip (m/s)", "Zeitstreifen (m/s)"), true),
          text: X((w) => w("Bir kargo dronu düz bir hat boyunca {t1} s boyunca {v1} m/s sabit süratle ilerliyor, paketi bırakmak için bir süre havada hareketsiz kalıyor, sonra aynı yönde {t3} s boyunca {v2} m/s süratle devam ediyor. Dronun bekleme dâhil tüm hareketi boyunca ortalama sürati {vo} m/s olduğuna göre havada kaç s beklemiştir?",
            "A delivery drone flies along a straight line at a constant {v1} m/s for {t1} s, hovers motionless for a while to drop a parcel and then continues in the same direction at {v2} m/s for {t3} s. Its average speed over the whole flight, hovering included, is {vo} m/s. For how many seconds did it hover?",
            "Eine Lieferdrohne fliegt {t1} s lang mit konstanten {v1} m/s entlang einer Geraden, schwebt eine Zeit lang still, um ein Paket abzuwerfen, und fliegt dann in gleicher Richtung {t3} s lang mit {v2} m/s weiter. Ihr Durchschnittstempo über den gesamten Flug einschließlich Schwebezeit beträgt {vo} m/s. Wie viele Sekunden hat sie geschwebt?")),
          steps: X((w) => [
            w("Alınan yol yalnız hareketli evrelerdendir: {v1}·{t1} + {v2}·{t3} = {=d:0} m.", "The distance comes only from the moving phases: {v1}·{t1} + {v2}·{t3} = {=d:0} m.", "Die Strecke stammt nur aus den Flugabschnitten: {v1}·{t1} + {v2}·{t3} = {=d:0} m."),
            w("Toplam süre = {=d:0} / {vo} = {=d/vo:0} s. Bekleme = {=d/vo:0} − {t1} − {t3} = {=tb:0} s.", "Total time = {=d:0} / {vo} = {=d/vo:0} s. Hovering = {=d/vo:0} − {t1} − {t3} = {=tb:0} s.", "Gesamtzeit = {=d:0} / {vo} = {=d/vo:0} s. Schweben = {=d/vo:0} − {t1} − {t3} = {=tb:0} s."),
          ]),
        },
        { // k5 yolun 1/3'ü v1, ortalama biliniyor → kalan 2/3'ün sürati
          vars: { s: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, v1: "pick(s, 30, 20, 40, 60, 10, 30, 50, 24, 40)", vo: "pick(s, 45, 30, 60, 90, 15, 18, 75, 36, 24)" },
          answer: "2 * v1 * vo / (3 * v1 - vo)",
          distractors: ["2 * vo - v1", "(3 * vo - v1) / 2", "vo", "v1 * vo / (2 * v1 - vo)", "(3 * vo - 2 * v1) / 1"],
          figure: (v, f) => yolFig(f, { names: "ABC", seg: [{ f: 1, ust: "v₁ = " + f.$("v1") + " km/h", alt: "x/3" }, { f: 2, ust: "v₂ = ?", alt: "2x/3" }], obj: (f, x, y) => f.nesne("cart", x + 2, y - 24, 38, 24) }),
          text: X((w) => w("A ile C köyleri arasındaki düz yolun A tarafındaki üçte birlik kısmında yol çalışması var; bir tur otobüsü bu kısımda süratini {v1} km/h'te sabit tutuyor. Çalışma bitince kalan yolu başka bir sabit süratle tamamlıyor. Otobüsün A–C yolculuğundaki ortalama sürati {vo} km/h olduğuna göre çalışmadan sonraki sürati kaç km/h'tir?",
            "On the straight road between villages A and C there are road works on the third nearest A; a tour bus keeps its speed at {v1} km/h there. After the works it finishes the rest at another constant speed. The bus's average speed for the A–C trip is {vo} km/h. What was its speed after the road works, in km/h?",
            "Auf der geraden Straße zwischen den Dörfern A und C gibt es auf dem Drittel bei A eine Baustelle; ein Reisebus fährt dort konstant {v1} km/h. Danach fährt er den Rest mit einem anderen konstanten Tempo. Sein Durchschnittstempo für die Fahrt von A nach C beträgt {vo} km/h. Wie schnell fuhr er nach der Baustelle, in km/h?")),
          steps: X((w) => [
            w("Toplam yol x ise toplam süre x/{vo}; ilk üçte bir t₁ = (x/3)/{v1} = x/{=3*v1:0} sürer.", "With total distance x the total time is x/{vo}; the first third takes t₁ = (x/3)/{v1} = x/{=3*v1:0}.", "Bei der Gesamtstrecke x ist die Gesamtzeit x/{vo}; das erste Drittel dauert t₁ = (x/3)/{v1} = x/{=3*v1:0}."),
            w("Kalan süre t₂ = x/{vo} − x/{=3*v1:0}. v₂ = (2x/3) / t₂ = (2/3) / (1/{vo} − 1/{=3*v1:0}) = {=2*v1*vo/(3*v1-vo):0} km/h.", "Remaining time t₂ = x/{vo} − x/{=3*v1:0}. v₂ = (2x/3) / t₂ = (2/3) / (1/{vo} − 1/{=3*v1:0}) = {=2*v1*vo/(3*v1-vo):0} km/h.", "Restzeit t₂ = x/{vo} − x/{=3*v1:0}. v₂ = (2x/3) / t₂ = (2/3) / (1/{vo} − 1/{=3*v1:0}) = {=2*v1*vo/(3*v1-vo):0} km/h."),
          ]),
        },
      ],
    });

    // ---------- B1) KOLAY: v–t grafiğinin eğiminden ivme ----------
    const AV = "hareket-vt-egim";
    add21({
      id: "fiz10-hareket-vt-egim-kolay", level: 1, aile: AV, unit: "m/s²", decimals: 0,
      scenarios: [
        { // k1 hızlanan otomobil
          vars: { v0: { values: [4, 6, 8, 10, 12] }, a: { values: [1, 2, 3, 4, 5, 6] }, t: { values: [4, 5, 6, 8, 10] }, v1: "v0 + a * t" },
          where: ["v1 <= 40"],
          answer: "(v1 - v0) / t",
          distractors: ["v1 / t", "(v1 + v0) / t", "v1 - v0", "(v1 - v0) / (t * t)", "t / (v1 - v0) + 1"],
          figure: (v, f) => vtG(f, { xmax: v.t, ymax: v.v1 * 1.2, pts: [[0, v.v0], [v.t, v.v1]], xt: [v.t], yt: [v.v0, v.v1], mark: [[0, v.v0], [v.t, v.v1]], icon: (f) => f.car(296, 60, 38) }),
          text: X((w) => w("Düz bir yolda giden bir otomobilin hız–zaman grafiği şekildeki gibidir (grafik doğrusaldır). Otomobilin ivmesi kaç m/s²'dir?",
            "The velocity–time graph of a car on a straight road is shown (the graph is a straight line). What is the car's acceleration, in m/s²?",
            "Das Geschwindigkeit-Zeit-Diagramm eines Autos auf einer geraden Straße ist abgebildet (das Diagramm ist eine Gerade). Wie groß ist die Beschleunigung des Autos, in m/s²?")),
          steps: X((w) => [
            w("v–t grafiğinin eğimi ivmeyi verir: a = Δv / Δt.", "The slope of the v–t graph gives the acceleration: a = Δv / Δt.", "Die Steigung des v-t-Diagramms ergibt die Beschleunigung: a = Δv / Δt."),
            w("a = ({v1} − {v0}) / {t} = {=v1-v0:0} / {t} = {=(v1-v0)/t:0} m/s².", "a = ({v1} − {v0}) / {t} = {=v1-v0:0} / {t} = {=(v1-v0)/t:0} m/s².", "a = ({v1} − {v0}) / {t} = {=v1-v0:0} / {t} = {=(v1-v0)/t:0} m/s²."),
          ]),
        },
        { // k2 yavaşlayan tren (ivmenin büyüklüğü)
          vars: { v0: { values: [24, 30, 36, 40, 48] }, d: { values: [2, 3, 4, 5, 6, 7] }, t: { values: [3, 4, 5, 6] }, v1: "v0 - d * t" },
          where: ["v1 >= 2"],
          answer: "(v0 - v1) / t",
          distractors: ["(v0 + v1) / t", "v0 / t", "v1 / t", "v0 - v1", "(v0 - v1) / (t * t)"],
          figure: (v, f) => vtG(f, { xmax: v.t, ymax: v.v0 * 1.2, pts: [[0, v.v0], [v.t, v.v1]], xt: [v.t], yt: [v.v1, v.v0], mark: [[0, v.v0, null], [v.t, v.v1, null]], icon: (f) => f.nesne("wagon", 296, 40, 38, 26) }),
          text: X((w) => w("İstasyona yaklaşan bir trenin hız–zaman grafiği şekildeki gibidir (frenleme sırasında grafik doğrusaldır). Trenin ivmesinin büyüklüğü kaç m/s²'dir?",
            "The velocity–time graph of a train approaching a station is shown (the graph is a straight line while braking). What is the magnitude of the train's acceleration, in m/s²?",
            "Das Geschwindigkeit-Zeit-Diagramm eines Zuges bei der Einfahrt in einen Bahnhof ist abgebildet (beim Bremsen ist das Diagramm eine Gerade). Wie groß ist der Betrag der Beschleunigung des Zuges, in m/s²?")),
          steps: X((w) => [
            w("Eğim negatiftir (hız azalıyor); büyüklüğü için |Δv| / Δt hesaplanır.", "The slope is negative (the speed decreases); its magnitude is |Δv| / Δt.", "Die Steigung ist negativ (das Tempo nimmt ab); ihr Betrag ist |Δv| / Δt."),
            w("|a| = |{v1} − {v0}| / {t} = {=v0-v1:0} / {t} = {=(v0-v1)/t:0} m/s² (yön hareketin tersinedir).", "|a| = |{v1} − {v0}| / {t} = {=v0-v1:0} / {t} = {=(v0-v1)/t:0} m/s² (directed opposite to the motion).", "|a| = |{v1} − {v0}| / {t} = {=v0-v1:0} / {t} = {=(v0-v1)/t:0} m/s² (der Bewegung entgegengerichtet)."),
          ]),
        },
        { // k3 doğru başlangıçtan geçmiyor: iki işaretli nokta
          vars: { a: { values: [1, 2, 3, 4, 5, 6] }, T1: { values: [2, 3, 4] }, dT: { values: [2, 3, 4, 5] }, vA: { values: [6, 8, 10, 12] }, T2: "T1 + dT", vB: "vA + a * dT" },
          answer: "(vB - vA) / (T2 - T1)",
          distractors: ["vB / T2", "(vB - vA) / T1", "vB - vA", "(vB + vA) / (T2 + T1)", "vA / T1"],
          figure: (v, f) => vtG(f, { xmax: v.T2 + 1, ymax: v.vB * 1.2, pts: [[v.T1, v.vA], [v.T2, v.vB]], xt: [v.T1, v.T2], yt: [v.vA, v.vB], mark: [[v.T1, v.vA, null], [v.T2, v.vB, null]], icon: (f) => f.kisi(316, 62, 34, 1) }),
          text: X((w) => w("Bir bisikletçinin hızı, grafikte gösterilen zaman aralığında doğrusal biçimde değişmiştir (hız–zaman grafiği şekildeki gibidir). Bisikletçinin ivmesi kaç m/s²'dir?",
            "A cyclist's speed changes linearly during the time interval shown (the velocity–time graph is as in the figure). What is the cyclist's acceleration, in m/s²?",
            "Das Tempo eines Radfahrers ändert sich im gezeigten Zeitintervall linear (das Geschwindigkeit-Zeit-Diagramm ist abgebildet). Wie groß ist die Beschleunigung des Radfahrers, in m/s²?")),
          steps: X((w) => [
            w("Doğru orijinden geçmediği için v/t oranı ivmeyi vermez; eğim iki nokta arasındaki değişimden bulunur: a = Δv / Δt.", "The line does not pass through the origin, so v/t is not the acceleration; the slope comes from the change between two points: a = Δv / Δt.", "Die Gerade geht nicht durch den Ursprung, daher ist v/t nicht die Beschleunigung; die Steigung folgt aus der Änderung zwischen zwei Punkten: a = Δv / Δt."),
            w("a = ({vB} − {vA}) / ({T2} − {T1}) = {=vB-vA:0} / {=T2-T1:0} = {=(vB-vA)/(T2-T1):0} m/s².", "a = ({vB} − {vA}) / ({T2} − {T1}) = {=vB-vA:0} / {=T2-T1:0} = {=(vB-vA)/(T2-T1):0} m/s².", "a = ({vB} − {vA}) / ({T2} − {T1}) = {=vB-vA:0} / {=T2-T1:0} = {=(vB-vA)/(T2-T1):0} m/s²."),
          ]),
        },
        { // k4 grafiğin devamı: T anındaki hız
          unit: "m/s",
          vars: { v0: { values: [4, 6, 8, 10] }, a: { values: [1, 2, 3] }, t: { values: [3, 4, 5] }, T: { values: [8, 10, 12] }, v1: "v0 + a * t" },
          where: ["T > t + 2"],
          answer: "v0 + a * T",
          distractors: ["a * T", "v1 + a * T", "v1 * T / t", "v1", "v0 + T"],
          figure: (v, f) => vtG(f, { xmax: v.T, ymax: (v.v0 + v.a * v.T) * 1.1, pts: [[0, v.v0], [v.t, v.v1]], ext: [[[v.t, v.v1], [v.T, v.v0 + v.a * v.T]]], xt: [v.t, v.T], yt: [v.v0, v.v1], mark: [[0, v.v0, null], [v.t, v.v1, null], [v.T, v.v0 + v.a * v.T, "?", -14, -11]], icon: (f) => f.nesne("sled", 296, 42, 38, 24) }),
          text: X((w) => w("Düz bir buz pistinde hızlanan bir kızağın hız–zaman grafiğinin ilk {t} s'lik kısmı şekilde sürekli çizgiyle verilmiştir; kızak aynı ivmeyle hızlanmayı sürdürüyor (kesikli çizgi). Kızağın {T}. saniyedeki hızı kaç m/s olur?",
            "The first {t} s of the velocity–time graph of a sled speeding up on a straight ice track are drawn with a solid line; the sled keeps accelerating at the same rate (dashed line). What is the sled's speed at t = {T} s, in m/s?",
            "Die ersten {t} s des Geschwindigkeit-Zeit-Diagramms eines Schlittens auf einer geraden Eisbahn sind durchgezogen gezeichnet; der Schlitten beschleunigt gleichmäßig weiter (gestrichelt). Wie groß ist seine Geschwindigkeit bei t = {T} s, in m/s?")),
          steps: X((w) => [
            w("Önce ivme grafikten okunur: a = ({v1} − {v0}) / {t} = {a} m/s².", "First read the acceleration from the graph: a = ({v1} − {v0}) / {t} = {a} m/s².", "Zuerst wird die Beschleunigung aus dem Diagramm abgelesen: a = ({v1} − {v0}) / {t} = {a} m/s²."),
            w("v = v₀ + a·t = {v0} + {a}·{T} = {=v0+a*T:0} m/s.", "v = v₀ + a·t = {v0} + {a}·{T} = {=v0+a*T:0} m/s.", "v = v₀ + a·t = {v0} + {a}·{T} = {=v0+a*T:0} m/s."),
          ]),
        },
        { // k5 hız işaret değiştiriyor (yön değişimi), ivmenin büyüklüğü
          vars: { v0: { values: [6, 8, 10, 12] }, w1: { values: [2, 4, 6, 8] }, t: { values: [2, 3, 4, 5, 6] } },
          where: [ok("(v0 + w1) / t"), "v0 != w1"],
          answer: "(v0 + w1) / t",
          distractors: ["(v0 - w1) / t", "v0 / t", "w1 / t", "v0 + w1", "(v0 + w1) / (t * t)"],
          figure: (v, f) => vtG(f, { xmax: v.t, ymax: v.v0 * 1.25, ymin: -v.w1 * 1.4, pts: [[0, v.v0], [v.t, -v.w1]], xt: [v.t], yt: [v.v0, -v.w1], mark: [[0, v.v0, null], [v.t, -v.w1, null, -34, 11]], icon: (f) => f.nesne("cart", 296, 40, 38, 24) }),
          text: X((w) => w("Düz bir rayda hareket eden bir deney arabasının hız–zaman grafiği şekildeki gibidir; araba bir süre ileri gittikten sonra geri dönmektedir (ivme sabittir). Arabanın ivmesinin büyüklüğü kaç m/s²'dir?",
            "The velocity–time graph of a lab cart on a straight track is shown; the cart first moves forward and then turns back (the acceleration is constant). What is the magnitude of the cart's acceleration, in m/s²?",
            "Das Geschwindigkeit-Zeit-Diagramm eines Experimentierwagens auf einer geraden Schiene ist abgebildet; der Wagen fährt zuerst vorwärts und kehrt dann um (die Beschleunigung ist konstant). Wie groß ist der Betrag der Beschleunigung des Wagens, in m/s²?")),
          steps: X((w) => [
            w("Hız {v0} m/s'den −{w1} m/s'ye değişiyor (işaret değiştirmesi yön değişimidir); Δv = −{w1} − {v0} = −{=v0+w1:0} m/s.", "The velocity changes from {v0} m/s to −{w1} m/s (the sign change is the reversal); Δv = −{w1} − {v0} = −{=v0+w1:0} m/s.", "Die Geschwindigkeit ändert sich von {v0} m/s auf −{w1} m/s (der Vorzeichenwechsel ist die Umkehr); Δv = −{w1} − {v0} = −{=v0+w1:0} m/s."),
            w("|a| = {=v0+w1:0} / {t} = {=(v0+w1)/t:0} m/s².", "|a| = {=v0+w1:0} / {t} = {=(v0+w1)/t:0} m/s².", "|a| = {=v0+w1:0} / {t} = {=(v0+w1)/t:0} m/s²."),
          ]),
        },
      ],
    });

    // ---------- B2) ORTA: v–t grafiğinden zaman / başlangıç hızı ----------
    add21({
      id: "fiz10-hareket-vt-egim-ters-orta", level: 2, aile: AV, unit: "s", decimals: 0,
      scenarios: [
        { // k1 iki araç: hızların eşit olduğu an
          vars: { v0K: { values: [2, 4, 6] }, aK: { values: [3, 4, 5] }, aL: { values: [1, 2] }, tx: { values: [2, 3, 4, 5, 6, 7] }, tend: { values: [10, 12, 14] }, v0L: "v0K + (aK - aL) * tx", vK: "v0K + aK * tend", vL: "v0L + aL * tend" },
          where: ["tend > tx + 2", "v0L - v0K >= 0.14 * max(vK, vL)"],
          answer: "(v0L - v0K) / (aK - aL)",
          distractors: ["(v0L - v0K) / aK", "(v0L - v0K) / (aK + aL)", "tend / 2", "(vK - v0L) / aK", "(v0L + v0K) / (aK + aL)"],
          figure: (v, f) => vtG(f, { xmax: v.tend, ymax: Math.max(v.vK, v.vL) * 1.15, pts: [[0, v.v0K], [v.tend, v.vK]], lines: [{ pts: [[0, v.v0L], [v.tend, v.vL]], cls: "acc" }], xt: [v.tend], yt: [v.v0K, v.v0L], mark: [[v.tend, v.vK, "K  " + v.vK, 6, 0], [v.tend, v.vL, "L  " + v.vL, 6, 0], [0, v.v0K, null], [0, v.v0L, null]] }),
          text: X((w) => w("Aynı doğru üzerinde hareket eden K ve L araçlarının hız–zaman grafikleri şekildeki gibidir (iki grafik de doğrusaldır). Araçların hızlarının büyüklükçe eşit olduğu an, hareketin başlangıcından kaç s sonradır?",
            "The velocity–time graphs of vehicles K and L moving along the same straight line are shown (both graphs are straight lines). How many seconds after the start are the speeds of the two vehicles equal?",
            "Die Geschwindigkeit-Zeit-Diagramme der Fahrzeuge K und L auf derselben Geraden sind abgebildet (beide sind Geraden). Wie viele Sekunden nach dem Start sind die Geschwindigkeiten beider Fahrzeuge gleich?")),
          steps: X((w) => [
            w("Eğimlerden ivmeler: a_K = ({vK} − {v0K}) / {tend} = {aK} m/s², a_L = ({vL} − {v0L}) / {tend} = {aL} m/s².", "Accelerations from the slopes: a_K = ({vK} − {v0K}) / {tend} = {aK} m/s², a_L = ({vL} − {v0L}) / {tend} = {aL} m/s².", "Beschleunigungen aus den Steigungen: a_K = ({vK} − {v0K}) / {tend} = {aK} m/s², a_L = ({vL} − {v0L}) / {tend} = {aL} m/s²."),
            w("Hızlar eşit: {v0K} + {aK}t = {v0L} + {aL}t ⇒ t = ({v0L} − {v0K}) / ({aK} − {aL}) = {=(v0L-v0K)/(aK-aL):0} s (grafiklerin kesiştiği an).", "Equal speeds: {v0K} + {aK}t = {v0L} + {aL}t ⇒ t = ({v0L} − {v0K}) / ({aK} − {aL}) = {=(v0L-v0K)/(aK-aL):0} s (where the graphs cross).", "Gleiche Geschwindigkeit: {v0K} + {aK}t = {v0L} + {aL}t ⇒ t = ({v0L} − {v0K}) / ({aK} − {aL}) = {=(v0L-v0K)/(aK-aL):0} s (Schnittpunkt der Graphen)."),
          ]),
        },
        { // k2 frenleyen otomobil: grafiğin devamında durma anı
          vars: { v0: { values: [20, 24, 30, 36] }, d: { values: [2, 3, 4, 6] }, t: { values: [3, 4, 5] }, v1: "v0 - d * t", ts: "v0 / d" },
          where: [ok("v0 / d"), "v1 >= 4", "ts > t + 1"],
          answer: "v0 / d",
          distractors: ["v1 / d", "t * v1 / v0", "v0 / (v0 - v1)", "t + d", "v0 * d / 10"],
          figure: (v, f) => vtG(f, { xmax: v.ts, ymax: v.v0 * 1.2, pts: [[0, v.v0], [v.t, v.v1]], ext: [[[v.t, v.v1], [v.ts, 0]]], xt: [v.t], yt: [v.v0, v.v1], mark: [[0, v.v0, null], [v.t, v.v1, null], [v.ts, 0, "?", -4, -12]], icon: (f) => f.car(296, 60, 38) }),
          text: X((w) => w("Bir otomobil düz yolda düzgün yavaşlıyor; hız–zaman grafiğinin ilk {t} s'lik kısmı sürekli çizgiyle gösterilmiştir. Yavaşlama aynı ivmeyle sürerse (kesikli çizgi) otomobil, yavaşlamanın başladığı andan kaç s sonra durur?",
            "A car decelerates uniformly on a straight road; the first {t} s of its velocity–time graph are drawn as a solid line. If the deceleration continues at the same rate (dashed line), how many seconds after the start of braking does the car stop?",
            "Ein Auto bremst auf einer geraden Straße gleichmäßig; die ersten {t} s seines Geschwindigkeit-Zeit-Diagramms sind durchgezogen gezeichnet. Wie viele Sekunden nach Bremsbeginn steht das Auto, wenn die Verzögerung gleich bleibt (gestrichelt)?")),
          steps: X((w) => [
            w("İvmenin büyüklüğü: ({v0} − {v1}) / {t} = {d} m/s².", "Magnitude of the acceleration: ({v0} − {v1}) / {t} = {d} m/s².", "Betrag der Beschleunigung: ({v0} − {v1}) / {t} = {d} m/s²."),
            w("Durma anında v = 0: {v0} − {d}·t = 0 ⇒ t = {v0} / {d} = {=v0/d:0} s (başlangıçtan itibaren).", "At rest v = 0: {v0} − {d}·t = 0 ⇒ t = {v0} / {d} = {=v0/d:0} s (from the start of braking).", "Im Stillstand ist v = 0: {v0} − {d}·t = 0 ⇒ t = {v0} / {d} = {=v0/d:0} s (ab Bremsbeginn)."),
          ]),
        },
        { // k3 ivme verilmiş, grafikte son hız: başlangıç hızı
          unit: "m/s",
          vars: { a: { values: [2, 3, 4] }, T: { values: [3, 4, 5, 6] }, v0: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, vT: "v0 + a * T" },
          answer: "vT - a * T",
          distractors: ["vT - a", "vT + a * T", "a * T", "vT", "vT / T"],
          figure: (v, f) => vtG(f, { xmax: v.T, ymax: v.vT * 1.25, pts: [[0, v.v0], [v.T, v.vT]], xt: [v.T], yt: [v.vT], mark: [[0, v.v0, "v₀ = ?", 8, 14], [v.T, v.vT, null]], icon: (f) => f.kisi(316, 62, 34, 1) }),
          text: X((w) => w("Bir bisikletçi düz yolda {a} m/s² sabit ivmeyle hızlanıyor; hız–zaman grafiği şekildeki gibidir. Bisikletçinin hareketin başında (t = 0) hızı kaç m/s'dir?",
            "A cyclist speeds up on a straight road with a constant acceleration of {a} m/s²; the velocity–time graph is shown. What is the cyclist's speed at the start (t = 0), in m/s?",
            "Ein Radfahrer beschleunigt auf gerader Straße mit konstanter Beschleunigung {a} m/s²; das Geschwindigkeit-Zeit-Diagramm ist abgebildet. Wie groß ist sein Tempo zu Beginn (t = 0), in m/s?")),
          steps: X((w) => [
            w("Grafikten t = {T} s için v = {vT} m/s. Hız artışı Δv = a·t = {a}·{T} = {=a*T:0} m/s.", "From the graph v = {vT} m/s at t = {T} s. The speed gain is Δv = a·t = {a}·{T} = {=a*T:0} m/s.", "Aus dem Diagramm ist v = {vT} m/s bei t = {T} s. Der Tempozuwachs beträgt Δv = a·t = {a}·{T} = {=a*T:0} m/s."),
            w("v₀ = v − a·t = {vT} − {=a*T:0} = {=vT-a*T:0} m/s.", "v₀ = v − a·t = {vT} − {=a*T:0} = {=vT-a*T:0} m/s.", "v₀ = v − a·t = {vT} − {=a*T:0} = {=vT-a*T:0} m/s."),
          ]),
        },
        { // k4 yük treni: sınır hıza ulaşma anı
          vars: { v0: { values: [2, 4, 6] }, a: { values: [1, 2, 3] }, t: { values: [3, 4, 5] }, tX: { values: [8, 9, 10, 11, 12, 14, 15, 16] }, v1: "v0 + a * t", X: "v0 + a * tX" },
          where: ["tX > t + 3"],
          answer: "(X - v0) / a",
          distractors: ["X / a", "(X - v1) / a", "X - v0", "t * X / v1", "(X - v0) / (a + 1)"],
          figure: (v, f) => vtG(f, { xmax: v.tX, ymax: v.X * 1.15, pts: [[0, v.v0], [v.t, v.v1]], ext: [[[v.t, v.v1], [v.tX, v.X]]], xt: [v.t], yt: [v.v0, v.v1, v.X], mark: [[0, v.v0, null], [v.t, v.v1, null], [v.tX, v.X, "?", -4, -12]], icon: (f) => f.nesne("wagon", 294, 42, 40, 24) }),
          text: X((w) => w("Bir yük treni, düz bir hatta bir sinyal direğini geçtiği andan itibaren düzgün hızlanıyor. Sinyalden sonraki ilk {t} s'de kaydedilen hızlar grafikte sürekli çizgiyle gösterilmiştir. Makinist, tren hattın sınır hızı olan {X} m/s'ye ulaşınca hızlanmayı durduracaktır. Bu, sinyal direği geçildikten kaç s sonra olur?",
            "A freight train speeds up uniformly on a straight track from the moment it passes a signal post. The speeds recorded during the first {t} s after the signal are plotted as a solid line. The driver will stop accelerating when the train reaches the line's speed limit of {X} m/s. How many seconds after passing the signal post will that be?",
            "Ein Güterzug beschleunigt auf gerader Strecke gleichmäßig ab dem Moment, in dem er ein Signal passiert. Die in den ersten {t} s nach dem Signal aufgezeichneten Geschwindigkeiten sind durchgezogen eingetragen. Der Lokführer hört auf zu beschleunigen, sobald der Zug die Streckenhöchstgeschwindigkeit {X} m/s erreicht. Wie viele Sekunden nach dem Signal ist das?")),
          steps: X((w) => [
            w("Eğimden ivme: a = ({v1} − {v0}) / {t} = {a} m/s².", "Acceleration from the slope: a = ({v1} − {v0}) / {t} = {a} m/s².", "Beschleunigung aus der Steigung: a = ({v1} − {v0}) / {t} = {a} m/s²."),
            w("v = v₀ + a·t ⇒ t = (v − v₀) / a = ({X} − {v0}) / {a} = {=(X-v0)/a:0} s.", "v = v₀ + a·t ⇒ t = (v − v₀) / a = ({X} − {v0}) / {a} = {=(X-v0)/a:0} s.", "v = v₀ + a·t ⇒ t = (v − v₀) / a = ({X} − {v0}) / {a} = {=(X-v0)/a:0} s."),
          ]),
        },
        { // k5 yön değişimi anı
          vars: { v0: { values: [6, 8, 10, 12] }, w1: { values: [2, 4, 6, 8] }, T: { values: [4, 5, 6, 8, 10, 12, 15, 20] }, t0: "v0 * T / (v0 + w1)" },
          where: [ok("v0 * T / (v0 + w1)"), "v0 != w1", "t0 >= 1"],
          answer: "v0 * T / (v0 + w1)",
          distractors: ["T / 2", "w1 * T / (v0 + w1)", "v0 / T", "T", "(v0 + w1) / T"],
          figure: (v, f) => vtG(f, { xmax: v.T, ymax: v.v0 * 1.25, ymin: -v.w1 * 1.4, pts: [[0, v.v0], [v.T, -v.w1]], xt: [v.T], yt: [v.v0, -v.w1], mark: [[0, v.v0, null], [v.T, -v.w1, null, -34, 11], [v.t0, 0, "?", 2, -12]], icon: (f) => f.nesne("cart", 296, 40, 38, 24) }),
          text: X((w) => w("Düz bir rayda hareket eden bir deney arabasının hız–zaman grafiği şekildeki gibidir (ivme sabittir). Araba, hareketin başlangıcından kaç s sonra yön değiştirir?",
            "The velocity–time graph of a lab cart on a straight track is shown (constant acceleration). How many seconds after the start does the cart reverse its direction?",
            "Das Geschwindigkeit-Zeit-Diagramm eines Experimentierwagens auf einer geraden Schiene ist abgebildet (konstante Beschleunigung). Wie viele Sekunden nach dem Start kehrt der Wagen seine Richtung um?")),
          steps: X((w) => [
            w("İvmenin büyüklüğü: ({v0} + {w1}) / {T} = {=(v0+w1)/T:2} m/s².", "Magnitude of the acceleration: ({v0} + {w1}) / {T} = {=(v0+w1)/T:2} m/s².", "Betrag der Beschleunigung: ({v0} + {w1}) / {T} = {=(v0+w1)/T:2} m/s²."),
            w("Yön değişimi v = 0 anıdır: t = v₀ / |a| = {v0} / {=(v0+w1)/T:2} = {=v0*T/(v0+w1):0} s.", "The direction reverses when v = 0: t = v₀ / |a| = {v0} / {=(v0+w1)/T:2} = {=v0*T/(v0+w1):0} s.", "Die Richtung kehrt sich bei v = 0 um: t = v₀ / |a| = {v0} / {=(v0+w1)/T:2} = {=v0*T/(v0+w1):0} s."),
          ]),
        },
      ],
    });

    // ---------- C) işaretli hız / konum: +x ekseni, hız ve ivme okları ----------
    // o: {kind (nesne türü), px (cismin x'i; orijin 170), sv, sa (±1 yön), vet, aet, ox (orijin ölçüsü: x₀ etiketi), kuvvet (sağda makara + asılı kütle)}
    function axFig(f, o) {
      const s = f.svg(340, o.ox ? 168 : 150), Y = 92, O = 170, px = o.px ?? O, h = o.kh || 26, w = o.kw || 34, aE = o.makara ? 270 : 322;
      s.add(f.arrow(16, Y, aE, Y), f.text(aE, o.makara ? Y + 13 : Y - 13, "+x", { a: "end" }), f.line(O, Y - 4, O, Y + 4), f.text(O, Y + 14, "0", { cls: "mut" }));
      if (o.ox) s.add(f.dimH(Math.min(O, px), Math.max(O, px), Y + 56, o.ox, true, true));
      s.add(f.nesne(o.kind, px - w / 2, Y - h, w, h));
      if (o.sv) s.add(f.arrow(px, Y - h - 16, px + o.sv * 56, Y - h - 16), f.text(px + o.sv * 28, Y - h - 28, o.vet, { halo: true }));
      if (o.sa) s.add(f.arrow(px, Y + 28, px + o.sa * 40, Y + 28, "acc"), f.text(px + o.sa * 20, Y + 40, o.aet, { halo: true, cls: "mut" }));
      if (o.makara) s.add(f.line(px + w / 2, Y - h / 2, 296, Y - h / 2 - 7), f.circle(296, Y - h / 2, 7, "obj"), f.line(303, Y - h / 2, 303, Y + 8), f.nesne("weight", 293, Y + 8, 20, 18));
      return s;
    }
    const AI = "hareket-isaretli";
    const sg = (n) => `{if:${n} == 1|sağa (+x yönünde)|sola (−x yönünde)}`;
    const sgE = (n) => `{if:${n} == 1|to the right (+x direction)|to the left (−x direction)}`;
    const sgD = (n) => `{if:${n} == 1|nach rechts (+x-Richtung)|nach links (−x-Richtung)}`;

    // ---------- C1) KOLAY: işaretli hız, yer değiştirme, konum ----------
    add21({
      id: "fiz10-hareket-isaretli-hiz-kolay", level: 1, aile: AI, unit: "m/s", decimals: 0,
      scenarios: [
        { // k1 hava hokeyi diski: sağa giderken sola ivme
          vars: { v0: { values: [4, 6, 8, 10] }, c: { values: [1, 2, 3, 4] }, t: { values: [3, 5, 6, 8] }, v: "v0 - c * t" },
          where: ["v != 0", "abs(v) <= 24", "v0 != c", "v0 != c * t / 2"],
          answer: "v0 - c * t",
          distractors: ["v0 + c * t", "c * t - v0", "v0 - c", "abs(v0 - c * t) + 1", "v0 - c * t / 2"],
          figure: (v, f) => axFig(f, { kind: "puck", kw: 30, kh: 20, px: 120, sv: 1, sa: -1, vet: "v₀ = " + f.$("v0") + " m/s", aet: "a = " + f.$("c") + " m/s²" }),
          text: X((w) => w("Hava hokeyi masasında bir disk, +x yönünü sağa seçilen bir doğru boyunca t = 0 anında sağa doğru {v0} m/s hızla geçiyor; disk, sola doğru ve büyüklüğü {c} m/s² olan sabit bir ivmeyle hareket ediyor. t = {t} s anında diskin hızı, +x yönüne göre işaretli olarak kaç m/s'dir?",
            "On an air-hockey table a puck passes t = 0 moving to the right (+x direction) at {v0} m/s, with a constant acceleration of {c} m/s² directed to the left. What is the puck's velocity at t = {t} s, as a signed value along +x, in m/s?",
            "Auf einem Lufthockeytisch gleitet eine Scheibe bei t = 0 mit {v0} m/s nach rechts (+x-Richtung) und hat eine konstante Beschleunigung von {c} m/s² nach links. Wie groß ist ihre Geschwindigkeit bei t = {t} s, vorzeichenbehaftet in +x-Richtung, in m/s?")),
          steps: X((w) => [
            w("+x sağa seçildiğinden v₀ = +{v0} m/s ve a = −{c} m/s² (sola).", "With +x to the right, v₀ = +{v0} m/s and a = −{c} m/s² (to the left).", "Mit +x nach rechts ist v₀ = +{v0} m/s und a = −{c} m/s² (nach links)."),
            w("v = v₀ + a·t = {v0} + (−{c})·{t} = {=v0-c*t:0} m/s. {if:v < 0|Eksi işaret: disk artık sola gidiyor.|Artı işaret: disk hâlâ sağa gidiyor.}", "v = v₀ + a·t = {v0} + (−{c})·{t} = {=v0-c*t:0} m/s. {if:v < 0|The minus sign means the puck now moves to the left.|The plus sign means it still moves to the right.}", "v = v₀ + a·t = {v0} + (−{c})·{t} = {=v0-c*t:0} m/s. {if:v < 0|Das Minus bedeutet: die Scheibe bewegt sich jetzt nach links.|Das Plus bedeutet: sie bewegt sich noch nach rechts.}"),
          ]),
        },
        { // k2 sola giden tren sola ivmeli (hızlanıyor)
          vars: { u: { values: [5, 8, 10, 12] }, c: { values: [1, 2, 3] }, t: { values: [2, 4, 5, 6] }, v: "0 - u - c * t" },
          where: ["u != c * t"],
          answer: "-u - c * t",
          distractors: ["u + c * t", "-u + c * t", "u - c * t", "-u - c", "-u"],
          figure: (v, f) => axFig(f, { kind: "wagon", kw: 38, kh: 26, px: 220, sv: -1, sa: -1, vet: "v₀ = " + f.$("u") + " m/s", aet: "a = " + f.$("c") + " m/s²" }),
          text: X((w) => w("Düz bir rayda, +x yönü sağa olacak biçimde seçilen bir doğru boyunca sola doğru {u} m/s hızla giden bir tren vagonu, yine sola doğru ve büyüklüğü {c} m/s² olan sabit ivmeyle hızlanıyor. Hareketin başlamasından {t} s sonra vagonun hızı, +x yönüne göre işaretli olarak kaç m/s'dir?",
            "A wagon on a straight track, with +x chosen to the right, moves to the left at {u} m/s and speeds up with a constant acceleration of {c} m/s² also directed to the left. What is the wagon's velocity {t} s later, as a signed value along +x, in m/s?",
            "Ein Waggon auf einer geraden Schiene (+x nach rechts gewählt) fährt mit {u} m/s nach links und beschleunigt mit konstant {c} m/s², ebenfalls nach links. Wie groß ist seine Geschwindigkeit {t} s später, vorzeichenbehaftet in +x-Richtung, in m/s?")),
          steps: X((w) => [
            w("Sola yön −x olduğundan v₀ = −{u} m/s ve a = −{c} m/s² (ikisi de aynı yönde, hız büyüyor).", "Left is the −x direction, so v₀ = −{u} m/s and a = −{c} m/s² (same direction, so the speed grows).", "Links ist −x, also v₀ = −{u} m/s und a = −{c} m/s² (gleiche Richtung, das Tempo wächst)."),
            w("v = v₀ + a·t = −{u} + (−{c})·{t} = {=-u-c*t:0} m/s (sola doğru {=u+c*t:0} m/s büyüklüğünde).", "v = v₀ + a·t = −{u} + (−{c})·{t} = {=-u-c*t:0} m/s (magnitude {=u+c*t:0} m/s, to the left).", "v = v₀ + a·t = −{u} + (−{c})·{t} = {=-u-c*t:0} m/s (Betrag {=u+c*t:0} m/s, nach links)."),
          ]),
        },
        { // k3 sola giden, sağa ivme (yön değiştirebilir)
          vars: { u: { values: [6, 8, 10, 12] }, c: { values: [1, 2, 3, 4] }, t: { values: [2, 3, 5, 6] }, v: "c * t - u" },
          where: ["v != 0", "abs(v) <= 20", "u != c"],
          answer: "-u + c * t",
          distractors: ["-u - c * t", "u + c * t", "u - c * t", "-u + c", "abs(c * t - u) + 1"],
          figure: (v, f) => axFig(f, { kind: "cart", kw: 34, kh: 24, px: 230, sv: -1, sa: 1, vet: "v₀ = " + f.$("u") + " m/s", aet: "a = " + f.$("c") + " m/s²" }),
          text: X((w) => w("Sürtünmesiz yatay bir rayda, +x yönü sağa olacak biçimde seçilen bir doğru boyunca sola doğru {u} m/s hızla giden bir deney arabasına, sağa doğru ve büyüklüğü {c} m/s² olan sabit ivme kazandıran bir kuvvet etki ediyor. {t} s sonra arabanın hızı, +x yönüne göre işaretli olarak kaç m/s'dir?",
            "A lab cart on a frictionless horizontal track, with +x chosen to the right, moves to the left at {u} m/s while a force gives it a constant acceleration of {c} m/s² to the right. What is the cart's velocity {t} s later, as a signed value along +x, in m/s?",
            "Ein Experimentierwagen auf einer reibungsfreien waagerechten Schiene (+x nach rechts gewählt) bewegt sich mit {u} m/s nach links; eine Kraft verleiht ihm eine konstante Beschleunigung von {c} m/s² nach rechts. Wie groß ist seine Geschwindigkeit {t} s später, vorzeichenbehaftet in +x-Richtung, in m/s?")),
          steps: X((w) => [
            w("v₀ = −{u} m/s (sola), a = +{c} m/s² (sağa): ivme hıza zıt, araba önce yavaşlar.", "v₀ = −{u} m/s (left), a = +{c} m/s² (right): the acceleration opposes the velocity, so the cart first slows down.", "v₀ = −{u} m/s (links), a = +{c} m/s² (rechts): die Beschleunigung ist der Geschwindigkeit entgegengerichtet, der Wagen wird zuerst langsamer."),
            w("v = −{u} + {c}·{t} = {=c*t-u:0} m/s. {if:v > 0|Hız artı: araba yön değiştirip sağa gidiyor.|Hız eksi: araba hâlâ sola gidiyor.}", "v = −{u} + {c}·{t} = {=c*t-u:0} m/s. {if:v > 0|Positive: the cart has reversed and moves to the right.|Negative: the cart still moves to the left.}", "v = −{u} + {c}·{t} = {=c*t-u:0} m/s. {if:v > 0|Positiv: der Wagen hat umgekehrt und fährt nach rechts.|Negativ: der Wagen fährt noch nach links.}"),
          ]),
        },
        { // k4 robot: yer değiştirme (yön işaretleri değişken)
          unit: "m",
          vars: { sv: { values: [1, -1] }, sa: { values: [1, -1] }, u: { values: [4, 6, 8, 10] }, c: { values: [2, 4] }, t: { values: [2, 4, 6] }, dx: "sv * u * t + sa * c * t * t / 2" },
          where: ["dx != 0", "sv * u * t - sa * c * t * t / 2 != 0", "sv * u * t + sa * c * t != 0"],
          answer: "sv * u * t + sa * c * t * t / 2",
          distractors: ["sv * u * t", "sa * c * t * t / 2", "sv * u * t - sa * c * t * t / 2", "abs(sv * u * t + sa * c * t * t / 2) + 2", "sv * u * t + sa * c * t"],
          figure: (v, f) => axFig(f, { kind: "robot", kw: 30, kh: 28, px: v.sv === 1 ? 110 : 230, sv: v.sv, sa: v.sa, vet: "v₀ = " + f.$("u") + " m/s", aet: "a = " + f.$("c") + " m/s²" }),
          text: X((w) => w("Bir depoda +x yönü sağa seçilen düz bir koridorda hareket eden robot, t = 0 anında " + sg("sv") + " {u} m/s hızla gidiyor ve " + sg("sa") + " doğru yönelen, büyüklüğü {c} m/s² olan sabit ivmeyle hareket ediyor. t = 0 ile t = {t} s arasında robotun yer değiştirmesi, +x yönüne göre işaretli olarak kaç m'dir?",
            "A robot moves along a straight warehouse corridor with +x to the right. At t = 0 it moves " + sgE("sv") + " at {u} m/s with a constant acceleration of {c} m/s² directed " + sgE("sa") + ". What is the robot's displacement between t = 0 and t = {t} s, as a signed value along +x, in m?",
            "Ein Roboter fährt in einem geraden Lagergang (+x nach rechts). Bei t = 0 bewegt er sich " + sgD("sv") + " mit {u} m/s und hat eine konstante Beschleunigung von {c} m/s², gerichtet " + sgD("sa") + ". Wie groß ist seine Verschiebung zwischen t = 0 und t = {t} s, vorzeichenbehaftet in +x-Richtung, in m?")),
          steps: X((w) => [
            w("İşaretler: v₀ = {=sv*u:0} m/s, a = {=sa*c:0} m/s² (sağ artı, sol eksi).", "Signs: v₀ = {=sv*u:0} m/s, a = {=sa*c:0} m/s² (right positive, left negative).", "Vorzeichen: v₀ = {=sv*u:0} m/s, a = {=sa*c:0} m/s² (rechts positiv, links negativ)."),
            w("Δx = v₀·t + ½·a·t² = {=sv*u*t:0} + ½·({=sa*c:0})·{t}² = {=sv*u*t:0} + ({=sa*c*t*t/2:0}) = {=sv*u*t+sa*c*t*t/2:0} m.", "Δx = v₀·t + ½·a·t² = {=sv*u*t:0} + ½·({=sa*c:0})·{t}² = {=sv*u*t:0} + ({=sa*c*t*t/2:0}) = {=sv*u*t+sa*c*t*t/2:0} m.", "Δx = v₀·t + ½·a·t² = {=sv*u*t:0} + ½·({=sa*c:0})·{t}² = {=sv*u*t:0} + ({=sa*c*t*t/2:0}) = {=sv*u*t+sa*c*t*t/2:0} m."),
          ]),
        },
        { // k5 kızak: başlangıç konumu orijinin solunda/sağında; son konum
          unit: "m",
          vars: { x0: { values: [-20, -12, -8, 10, 16] }, sv: { values: [1, -1] }, sa: { values: [1, -1] }, u: { values: [4, 6, 8] }, c: { values: [2, 4] }, t: { values: [2, 4] }, xf: "x0 + sv * u * t + sa * c * t * t / 2" },
          where: ["xf != 0", "xf != x0", "x0 + sv * u * t != 0", "x0 + sa * c * t * t / 2 != 0", "x0 - sv * u * t - sa * c * t * t / 2 != 0", "sv * u * t + sa * c * t * t / 2 != 0"],
          answer: "x0 + sv * u * t + sa * c * t * t / 2",
          distractors: ["sv * u * t + sa * c * t * t / 2", "x0 + sv * u * t", "x0 - sv * u * t - sa * c * t * t / 2", "abs(x0) + sv * u * t + sa * c * t * t / 2", "x0 + sa * c * t * t / 2"],
          figure: (v, f) => axFig(f, { kind: "sled", kw: 36, kh: 24, px: 170 + 3 * v.x0, sv: v.sv, sa: v.sa, vet: "v₀ = " + f.$("u") + " m/s", aet: "a = " + f.$("c") + " m/s²", ox: "x₀ = " + f.$("x0") + " m" }),
          text: X((w) => w("Düz bir kar yolunda, orijin ve +x yönü (sağa) seçilmiş bir doğru boyunca hareket eden bir kızak, t = 0 anında x₀ = {x0} m konumundadır ve " + sg("sv") + " {u} m/s hızla gidiyor; ivmesi " + sg("sa") + " yönelen, büyüklüğü {c} m/s² olan sabit bir ivmedir. t = {t} s anında kızağın konumu kaç m'dir?",
            "A sled moves along a straight snow track with an origin and +x chosen to the right. At t = 0 it is at x₀ = {x0} m, moving " + sgE("sv") + " at {u} m/s, with a constant acceleration of {c} m/s² directed " + sgE("sa") + ". What is the sled's position at t = {t} s, in m?",
            "Ein Schlitten bewegt sich auf einer geraden Schneebahn (Ursprung und +x nach rechts gewählt). Bei t = 0 befindet er sich bei x₀ = {x0} m und bewegt sich " + sgD("sv") + " mit {u} m/s; die konstante Beschleunigung beträgt {c} m/s², gerichtet " + sgD("sa") + ". Wo befindet sich der Schlitten bei t = {t} s, in m?")),
          steps: X((w) => [
            w("Konum için x = x₀ + v₀·t + ½·a·t²; işaretli değerler: x₀ = {x0} m, v₀ = {=sv*u:0} m/s, a = {=sa*c:0} m/s².", "Position: x = x₀ + v₀·t + ½·a·t²; signed values: x₀ = {x0} m, v₀ = {=sv*u:0} m/s, a = {=sa*c:0} m/s².", "Ort: x = x₀ + v₀·t + ½·a·t²; vorzeichenbehaftete Werte: x₀ = {x0} m, v₀ = {=sv*u:0} m/s, a = {=sa*c:0} m/s²."),
            w("x = {x0} + ({=sv*u*t:0}) + ({=sa*c*t*t/2:0}) = {=x0+sv*u*t+sa*c*t*t/2:0} m.", "x = {x0} + ({=sv*u*t:0}) + ({=sa*c*t*t/2:0}) = {=x0+sv*u*t+sa*c*t*t/2:0} m.", "x = {x0} + ({=sv*u*t:0}) + ({=sa*c*t*t/2:0}) = {=x0+sv*u*t+sa*c*t*t/2:0} m."),
          ]),
        },
      ],
    });

    // ---------- C2) ORTA: dönüş (durma) anı, en uzak konum, toplam yol ----------
    add21({
      id: "fiz10-hareket-donus-ani-orta", level: 2, aile: AI, unit: "s", decimals: 0,
      scenarios: [
        { // k1 hava rayı: ipin ucundaki asılı kütle sola çekiyor → anlık durma anı
          vars: { u: { values: [6, 8, 9, 10, 12, 15, 16, 18, 20, 24] }, c: { values: [2, 3, 4, 5] } },
          where: [ok("u / c")],
          answer: "u / c",
          distractors: ["u * c", "u / (2 * c)", "2 * u / c", "u / c + 1", "u * u / (2 * c)"],
          figure: (v, f) => axFig(f, { kind: "cart", kw: 34, kh: 24, px: 90, sv: 1, sa: -1, makara: true, vet: "v₀ = " + f.$("u") + " m/s", aet: "a = " + f.$("c") + " m/s²" }),
          text: X((w) => w("Sürtünmesiz yatay bir hava rayında bir araba, t = 0 anında sağa doğru {u} m/s hızla geçiyor. Arabaya bağlı ip, rayın sağ ucundaki makaradan geçip asılı bir kütleye bağlıdır; sistem arabaya sola doğru yönelen, büyüklüğü {c} m/s² olan sabit bir ivme kazandırıyor. Araba, t = 0'dan kaç s sonra anlık olarak durur?",
            "A cart on a frictionless horizontal air track passes t = 0 moving to the right at {u} m/s. Its string runs over a pulley at the right end of the track to a hanging mass; the system gives the cart a constant acceleration of {c} m/s² directed to the left. How many seconds after t = 0 does the cart come momentarily to rest?",
            "Ein Wagen auf einer reibungsfreien waagerechten Luftkissenschiene passiert bei t = 0 mit {u} m/s die Schiene nach rechts. Sein Faden läuft über eine Rolle am rechten Schienenende zu einer hängenden Masse; das System gibt dem Wagen eine konstante Beschleunigung von {c} m/s² nach links. Wie viele Sekunden nach t = 0 kommt der Wagen kurzzeitig zum Stillstand?")),
          steps: X((w) => [
            w("Sağ artı: v₀ = +{u} m/s, a = −{c} m/s². Anlık durma v = 0 anıdır.", "Right is positive: v₀ = +{u} m/s, a = −{c} m/s². The momentary stop is at v = 0.", "Rechts ist positiv: v₀ = +{u} m/s, a = −{c} m/s². Der kurzzeitige Stillstand liegt bei v = 0."),
            w("0 = {u} − {c}·t ⇒ t = {u} / {c} = {=u/c:0} s. (Bu andan sonra araba sola doğru hızlanarak geri döner.)", "0 = {u} − {c}·t ⇒ t = {u} / {c} = {=u/c:0} s. (After this the cart speeds up to the left and comes back.)", "0 = {u} − {c}·t ⇒ t = {u} / {c} = {=u/c:0} s. (Danach beschleunigt der Wagen nach links und kommt zurück.)"),
          ]),
        },
        { // k2 tramvay: başlangıç noktasına geri dönüş anı
          vars: { u: { values: [4, 6, 8, 10, 12] }, c: { values: [1, 2, 3, 4] } },
          where: [ok("2 * u / c")],
          answer: "2 * u / c",
          distractors: ["u / c", "u / (2 * c)", "4 * u / c", "u * c", "2 * u * c"],
          figure: (v, f) => axFig(f, { kind: "wagon", kw: 40, kh: 26, px: 170, sv: 1, sa: -1, vet: "v₀ = " + f.$("u") + " m/s", aet: "a = " + f.$("c") + " m/s²" }),
          text: X((w) => w("Düz bir rayda, orijin ve +x yönü sağa seçilmiş bir doğru boyunca giden bir test vagonu t = 0 anında orijinden sağa doğru {u} m/s hızla geçiyor; sola doğru yönelen, büyüklüğü {c} m/s² olan sabit ivmeyle hareket ediyor. Vagon, orijine geri dönmek için t = 0'dan itibaren kaç s harcar?",
            "A test wagon on a straight track, with the origin and +x to the right, passes the origin at t = 0 moving to the right at {u} m/s; its constant acceleration of {c} m/s² points to the left. How many seconds after t = 0 does the wagon return to the origin?",
            "Ein Testwaggon auf einer geraden Schiene (Ursprung und +x nach rechts) passiert bei t = 0 den Ursprung mit {u} m/s nach rechts; seine konstante Beschleunigung von {c} m/s² zeigt nach links. Wie viele Sekunden nach t = 0 kehrt der Waggon zum Ursprung zurück?")),
          steps: X((w) => [
            w("Konum: x = {u}·t − ½·{c}·t². Orijinde x = 0 olmalı: t·({u} − ½·{c}·t) = 0.", "Position: x = {u}·t − ½·{c}·t². At the origin x = 0: t·({u} − ½·{c}·t) = 0.", "Ort: x = {u}·t − ½·{c}·t². Im Ursprung ist x = 0: t·({u} − ½·{c}·t) = 0."),
            w("t = 0 başlangıç anıdır; geri dönüş t = 2·{u} / {c} = {=2*u/c:0} s (gidiş süresinin iki katı).", "t = 0 is the start; the return happens at t = 2·{u} / {c} = {=2*u/c:0} s (twice the time of the outward leg).", "t = 0 ist der Start; die Rückkehr erfolgt bei t = 2·{u} / {c} = {=2*u/c:0} s (doppelt so lang wie der Hinweg)."),
          ]),
        },
        { // k3 kayakçı kızağı ... en uzak konum
          unit: "m",
          vars: { u: { values: [4, 6, 8, 10, 12] }, c: { values: [1, 2, 3, 4] } },
          where: [ok("u * u / (2 * c)"), "u * u / (2 * c) >= 4"],
          answer: "u * u / (2 * c)",
          distractors: ["u * u / c", "u * u * c / 2", "u / c", "u * u / (4 * c)", "u * u / (2 * c) + u"],
          figure: (v, f) => axFig(f, { kind: "sled", kw: 38, kh: 24, px: 90, sv: 1, sa: -1, vet: "v₀ = " + f.$("u") + " m/s", aet: "a = " + f.$("c") + " m/s²" }),
          text: X((w) => w("Düz bir buz pistinde sağa (+x yönünde) itilen bir kızak orijinden {u} m/s hızla geçiyor; kızağı geri çeken bir ip yüzünden kızağın ivmesi sola yönelen, büyüklüğü {c} m/s² olan sabit bir ivmedir (sürtünme önemsenmiyor). Kızak orijinden en fazla kaç m uzaklaşır?",
            "A sled pushed to the right (+x direction) along a straight ice track passes the origin at {u} m/s; a rope pulling it back gives it a constant acceleration of {c} m/s² directed to the left (friction is neglected). How far from the origin does the sled get at most, in m?",
            "Ein auf einer geraden Eisbahn nach rechts (+x-Richtung) angeschobener Schlitten passiert den Ursprung mit {u} m/s; ein zurückziehendes Seil verleiht ihm eine konstante Beschleunigung von {c} m/s² nach links (Reibung wird vernachlässigt). Wie weit entfernt er sich höchstens vom Ursprung, in m?")),
          steps: X((w) => [
            w("En uzak noktada kızak anlık durur: t = {u} / {c} = {=u/c:2} s.", "At the farthest point the sled is momentarily at rest: t = {u} / {c} = {=u/c:2} s.", "Am weitesten Punkt steht der Schlitten kurz still: t = {u} / {c} = {=u/c:2} s."),
            w("x = v₀·t − ½·a·t² = {u}·{=u/c:2} − ½·{c}·{=u/c:2}² = {=u*u/(2*c):0} m. (Kısa yol: x = v₀² / (2a).)", "x = v₀·t − ½·a·t² = {u}·{=u/c:2} − ½·{c}·{=u/c:2}² = {=u*u/(2*c):0} m. (Shortcut: x = v₀² / (2a).)", "x = v₀·t − ½·a·t² = {u}·{=u/c:2} − ½·{c}·{=u/c:2}² = {=u*u/(2*c):0} m. (Kurzform: x = v₀² / (2a).)"),
          ]),
        },
        { // k4 robot: T s sonra alınan toplam yol (dönüşten sonra geri gelir)
          unit: "m",
          vars: { u: { values: [4, 6, 8, 10] }, c: { values: [2, 4] }, dl: { values: [2, 4, 6] }, ts: "u / c", T: "ts + dl", ileri: "u * u / (2 * c)", geri: "c * dl * dl / 2" },
          where: [ok("u / c"), ok("ileri"), "ts >= 2"],
          answer: "u * u / (2 * c) + c * dl * dl / 2",
          distractors: ["u * u / (2 * c) - c * dl * dl / 2", "u * T - c * T * T / 2", "u * u / (2 * c)", "u * T", "u * u / (2 * c) + c * dl * dl"],
          figure: (v, f) => axFig(f, { kind: "robot", kw: 30, kh: 28, px: 90, sv: 1, sa: -1, vet: "v₀ = " + f.$("u") + " m/s", aet: "a = " + f.$("c") + " m/s²" }),
          text: X((w) => w("Bir depoda düz bir koridorda (+x sağa) giden robot, t = 0 anında sağa doğru {u} m/s hızla geçiyor; sola doğru yönelen, büyüklüğü {c} m/s² olan sabit ivmeyle hareket ediyor. Robotun t = 0 ile t = {T} s arasında aldığı toplam yol kaç m'dir?",
            "A robot moves along a straight warehouse corridor (+x to the right); at t = 0 it passes moving to the right at {u} m/s, with a constant acceleration of {c} m/s² directed to the left. What is the total distance travelled by the robot between t = 0 and t = {T} s, in m?",
            "Ein Roboter fährt in einem geraden Lagergang (+x nach rechts); bei t = 0 bewegt er sich mit {u} m/s nach rechts und hat eine konstante Beschleunigung von {c} m/s² nach links. Welchen Gesamtweg legt er zwischen t = 0 und t = {T} s zurück, in m?")),
          steps: X((w) => [
            w("Durma anı t = {u} / {c} = {=ts:0} s; ileri yol x₁ = {u}² / (2·{c}) = {=ileri:0} m. Sonraki {dl} s boyunca robot geri gelir.", "Stopping time t = {u} / {c} = {=ts:0} s; outward distance x₁ = {u}² / (2·{c}) = {=ileri:0} m. During the next {dl} s the robot comes back.", "Haltezeit t = {u} / {c} = {=ts:0} s; Hinweg x₁ = {u}² / (2·{c}) = {=ileri:0} m. In den nächsten {dl} s kommt der Roboter zurück."),
            w("Geri yol x₂ = ½·{c}·{dl}² = {=geri:0} m. Toplam yol = {=ileri:0} + {=geri:0} = {=ileri+geri:0} m (yer değiştirme değil, yol).", "Return distance x₂ = ½·{c}·{dl}² = {=geri:0} m. Total distance = {=ileri:0} + {=geri:0} = {=ileri+geri:0} m (distance, not displacement).", "Rückweg x₂ = ½·{c}·{dl}² = {=geri:0} m. Gesamtweg = {=ileri:0} + {=geri:0} = {=ileri+geri:0} m (Weg, nicht Verschiebung)."),
          ]),
        },
        { // k5 ters: dönüş anı ve ilerleme mesafesi → ilk hız
          unit: "m/s",
          vars: { t0: { values: [2, 4, 5, 10] }, d: { values: [6, 8, 10, 12, 15, 20, 25, 30, 40, 50] }, u: "2 * d / t0" },
          where: [ok("2 * d / t0"), "u >= 2", "u <= 20"],
          answer: "2 * d / t0",
          distractors: ["d / t0", "d * t0", "d / (t0 * t0)", "4 * d / t0", "2 * d / (t0 * t0)"],
          figure: (v, f) => axFig(f, { kind: "puck", kw: 30, kh: 20, px: 90, sv: 1, sa: -1, vet: "v₀ = ?", aet: "a" }),
          text: X((w) => w("Hava hokeyi masasında düz bir doğru boyunca sağa doğru kayan bir disk, sola yönelen sabit bir ivmeyle yavaşlıyor; t = 0 anından {t0} s sonra anlık olarak duruyor ve bu sürede {d} m yol alıyor. Diskin t = 0 anındaki hızı kaç m/s'dir?",
            "A puck sliding to the right along a straight line on an air-hockey table slows down with a constant acceleration directed to the left; {t0} s after t = 0 it comes momentarily to rest, having covered {d} m. What was the puck's speed at t = 0, in m/s?",
            "Eine Scheibe gleitet auf einem Lufthockeytisch auf einer Geraden nach rechts und wird mit einer konstanten, nach links gerichteten Beschleunigung langsamer; {t0} s nach t = 0 steht sie kurz still und hat dabei {d} m zurückgelegt. Wie groß war ihr Tempo bei t = 0, in m/s?")),
          steps: X((w) => [
            w("Düzgün yavaşlayan hareketin ortalama hızı (v₀ + 0) / 2'dir; yol = ortalama hız · süre: {d} = (v₀/2)·{t0}.", "For uniformly decelerated motion the average velocity is (v₀ + 0) / 2; distance = average velocity · time: {d} = (v₀/2)·{t0}.", "Bei gleichmäßig verzögerter Bewegung ist die mittlere Geschwindigkeit (v₀ + 0) / 2; Weg = mittlere Geschwindigkeit · Zeit: {d} = (v₀/2)·{t0}."),
            w("v₀ = 2·{d} / {t0} = {=2*d/t0:0} m/s.", "v₀ = 2·{d} / {t0} = {=2*d/t0:0} m/s.", "v₀ = 2·{d} / {t0} = {=2*d/t0:0} m/s."),
          ]),
        },
      ],
    });

    QB.templates.slice(T21).forEach((t) => { if (t.id !== "fiz10-hareket-isaretli-hiz-kolay") t.celdiriciIsaret = true; });
  }
})();
