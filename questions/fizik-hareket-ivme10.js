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
})();
