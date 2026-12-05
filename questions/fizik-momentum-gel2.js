// FİZİK · İtme ve momentum — çeşitlendirme şablonları (2. tur)
// Maarif 2026, 12. sınıf Kuvvet ve Hareket: FİZ.12.1.3 itme ve momentum değişimi, FİZ.12.1.4 momentumun korunumu.
// (Eski programda 11. sınıf; AYT.)
//   hareketli vagondan atlayan çocuk ve ardından kenetlenme (çok adımlı, zor), momentum–zaman grafiğinden net
//   kuvvet (grafikli), yayla birbirinden itilen arabalarda momentum–itme–enerji yargıları (yanılgılı), yere
//   çarpıp seken/yapışan toplarda yerin itmesinin sıralaması (yanılgılı, tablolu), çarpışma testinde hava
//   yastığı (yazılı, zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "momentum", grade: 11, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;

  // ---------- 1) Hareketli vagondan geriye atlayan çocuk, ardından kenetlenme (çok adımlı, zor) ----------
  // (M + m)·υ0 = M·υ1 − m·u → υ1 = ((M + m)·υ0 + m·u) / M ; M·υ1 = (M + M2)·υ → υ = ((M + m)·υ0 + m·u) / (M + M2)
  add({
    id: "fiz12-momentum-vagondan-atlama-kenetlenme", level: 3,
    vars: {
      M: { values: [40, 50, 60, 80, 100] },
      m: { values: [20, 25, 30, 40, 50] },
      v0: { values: [2, 3, 4, 5] },
      u: { values: [1, 2, 3, 4] },
      M2: { values: [20, 30, 40, 50, 60, 80, 100] },
      p: "(M + m) * v0 + m * u",
      v1: "p / M",
      v: "p / (M + M2)",
      d1: "((M + m) * v0 - m * u) / (M + M2)",     // çocuğun momentumunun yönünü karıştırmak
      d2: "v1",                                     // ikinci adımı (kenetlenmeyi) unutmak
      d3: "p / (M + m + M2)",                       // çocuğu hâlâ vagonda saymak
      d4: "(M + m) * v0 / (M + M2)",                // atlamayı yok saymak
      d5: "M * v0 / (M + M2)",
    },
    where: [exact("v1", 2), exact("v", 2), "d1 > 0", ...distinct(["v", "d1", "d2", "d3", "d4"], 2)],
    answer: "v", decimals: 2, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Sürtünmesiz düz bir rayda {v0} m/s süratle giden {M} kg kütleli bir oyuncak vagonda {m} kg kütleli bir çocuk durmaktadır. Çocuk, vagonun hareket yönüne zıt yönde, yere göre {u} m/s yatay süratle vagondan atlıyor. Bir süre sonra vagon, rayda durmakta olan {M2} kg kütleli başka bir vagona çarpıyor ve iki vagon kenetlenerek birlikte hareket ediyor. Kenetlenen vagonların ortak sürati kaç m/s'dir?",
      "A child of mass {m} kg stands on a toy wagon of mass {M} kg moving at {v0} m/s on a straight frictionless track. The child jumps off horizontally, opposite to the direction of motion, at {u} m/s relative to the ground. Later the wagon hits another wagon of mass {M2} kg at rest on the track; the two couple and move together. What is their common speed, in m/s?",
      "Auf einem Spielzeugwagen (Masse {M} kg), der auf einer geraden, reibungsfreien Schiene mit {v0} m/s fährt, steht ein Kind mit der Masse {m} kg. Das Kind springt entgegen der Fahrtrichtung waagerecht mit {u} m/s relativ zum Boden ab. Später stößt der Wagen auf einen ruhenden Wagen mit {M2} kg; beide kuppeln und fahren gemeinsam weiter. Wie groß ist ihre gemeinsame Geschwindigkeit in m/s?",
    ),
    // Kurgular: aynı model (atlayan kişi ile vagon: momentum korunumu, sonra kenetlenme); farklı vagon ve kişi.
    scenarios: [
      {}, // 1: oyuncak vagon ve çocuk (ana şablon)
      { // 2: maden arabası
        text: T(
          "Sürtünmesiz düz bir rayda {v0} m/s süratle giden {M} kg kütleli bir maden vagonunda {m} kg kütleli bir işçi durmaktadır. İşçi, vagonun hareket yönüne zıt yönde, yere göre {u} m/s yatay süratle vagondan atlıyor. Bir süre sonra vagon, rayda durmakta olan {M2} kg kütleli başka bir vagona çarpıyor ve iki vagon kenetlenerek birlikte hareket ediyor. Kenetlenen vagonların ortak sürati kaç m/s'dir?",
          "A worker of mass {m} kg stands on a {M} kg mine wagon moving at {v0} m/s on a straight frictionless track. The worker jumps off the wagon opposite to its direction of motion with a horizontal speed of {u} m/s relative to the ground. Some time later the wagon hits another wagon of mass {M2} kg standing still on the track and the two wagons couple and move together. What is the common speed of the coupled wagons, in m/s?",
          "Ein Arbeiter der Masse {m} kg steht auf einem Grubenwagen der Masse {M} kg, der mit {v0} m/s auf einem geraden reibungsfreien Gleis fährt. Der Arbeiter springt entgegen der Fahrtrichtung mit einer waagerechten Geschwindigkeit von {u} m/s relativ zum Boden vom Wagen. Einige Zeit später stößt der Wagen gegen einen anderen, ruhenden Wagen der Masse {M2} kg und beide Wagen koppeln und bewegen sich gemeinsam. Wie groß ist die gemeinsame Geschwindigkeit der gekoppelten Wagen in m/s?",
        ),
      },
      { // 3: hava rayı arabası ve öğrenci (kütle taşıyan)
        text: T(
          "Sürtünmesiz düz bir rayda {v0} m/s süratle giden {M} kg kütleli bir yük vagonunda {m} kg kütleli bir hamal durmaktadır. Hamal, vagonun hareket yönüne zıt yönde, yere göre {u} m/s yatay süratle vagondan atlıyor. Bir süre sonra vagon, rayda durmakta olan {M2} kg kütleli başka bir vagona çarpıyor ve iki vagon kenetlenerek birlikte hareket ediyor. Kenetlenen vagonların ortak sürati kaç m/s'dir?",
          "A porter of mass {m} kg stands on a {M} kg freight wagon moving at {v0} m/s on a straight frictionless track. The porter jumps off the wagon opposite to its direction of motion with a horizontal speed of {u} m/s relative to the ground. Some time later the wagon hits another wagon of mass {M2} kg standing still on the track and the two wagons couple and move together. What is the common speed of the coupled wagons, in m/s?",
          "Ein Gepäckträger der Masse {m} kg steht auf einem Güterwagen der Masse {M} kg, der mit {v0} m/s auf einem geraden reibungsfreien Gleis fährt. Der Gepäckträger springt entgegen der Fahrtrichtung mit einer waagerechten Geschwindigkeit von {u} m/s relativ zum Boden vom Wagen. Einige Zeit später stößt der Wagen gegen einen anderen, ruhenden Wagen der Masse {M2} kg und beide Wagen koppeln und bewegen sich gemeinsam. Wie groß ist die gemeinsame Geschwindigkeit der gekoppelten Wagen in m/s?",
        ),
      },
      { // 4: eğlence parkı treni
        text: T(
          "Sürtünmesiz düz bir rayda {v0} m/s süratle giden {M} kg kütleli bir minyatür tren vagonunda {m} kg kütleli bir görevli durmaktadır. Görevli, vagonun hareket yönüne zıt yönde, yere göre {u} m/s yatay süratle vagondan atlıyor. Bir süre sonra vagon, rayda durmakta olan {M2} kg kütleli başka bir vagona çarpıyor ve iki vagon kenetlenerek birlikte hareket ediyor. Kenetlenen vagonların ortak sürati kaç m/s'dir?",
          "An attendant of mass {m} kg stands on a {M} kg miniature-train wagon moving at {v0} m/s on a straight frictionless track. The attendant jumps off the wagon opposite to its direction of motion with a horizontal speed of {u} m/s relative to the ground. Some time later the wagon hits another wagon of mass {M2} kg standing still on the track and the two wagons couple and move together. What is the common speed of the coupled wagons, in m/s?",
          "Ein Mitarbeiter der Masse {m} kg steht auf einem Miniaturzugwagen der Masse {M} kg, der mit {v0} m/s auf einem geraden reibungsfreien Gleis fährt. Der Mitarbeiter springt entgegen der Fahrtrichtung mit einer waagerechten Geschwindigkeit von {u} m/s relativ zum Boden vom Wagen. Einige Zeit später stößt der Wagen gegen einen anderen, ruhenden Wagen der Masse {M2} kg und beide Wagen koppeln und bewegen sich gemeinsam. Wie groß ist die gemeinsame Geschwindigkeit der gekoppelten Wagen in m/s?",
        ),
      },
      { // 5: laboratuvar arabası ve öğrenci
        text: T(
          "Sürtünmesiz düz bir rayda {v0} m/s süratle giden {M} kg kütleli bir laboratuvar arabasında {m} kg kütleli bir öğrenci durmaktadır. Öğrenci, arabanın hareket yönüne zıt yönde, yere göre {u} m/s yatay süratle arabadan atlıyor. Bir süre sonra araba, rayda durmakta olan {M2} kg kütleli başka bir vagona çarpıyor ve iki araç kenetlenerek birlikte hareket ediyor. Kenetlenen araçların ortak sürati kaç m/s'dir?",
          "A student of mass {m} kg stands on a {M} kg lab trolley moving at {v0} m/s on a straight frictionless track. The student jumps off the trolley opposite to its direction of motion with a horizontal speed of {u} m/s relative to the ground. Some time later the trolley hits another wagon of mass {M2} kg standing still on the track and the two vehicles couple and move together. What is the common speed of the coupled vehicles, in m/s?",
          "Eine Schülerin der Masse {m} kg steht auf einem Laborwagen der Masse {M} kg, der mit {v0} m/s auf einem geraden reibungsfreien Gleis fährt. Die Schülerin springt entgegen der Fahrtrichtung mit einer waagerechten Geschwindigkeit von {u} m/s relativ zum Boden vom Wagen. Einige Zeit später stößt der Wagen gegen einen anderen, ruhenden Wagen der Masse {M2} kg und beide Fahrzeuge koppeln und bewegen sich gemeinsam. Wie groß ist die gemeinsame Geschwindigkeit der gekoppelten Fahrzeuge in m/s?",
        ),
      },
    ],
  });

  // ---------- 2) Momentum–zaman grafiğinden net kuvvet (grafikli) ----------
  // F_net = Δp / Δt (grafiğin eğimi)
  // p–t grafiği şekli: üstte kurgunun nesnesi (simge büyütülmüş), altta p–t grafiği. ad: simge adı
  const ptSekil = (ad) => (v, f) => {
    const s = f.svg(340, 270), yt = [v.p0, v.p1, v.p3].filter((x, i, a) => x && a.indexOf(x) === i);
    s.add(f.line(10, 56, 330, 56), f.simgeBuyuk(ad, 60, 35), f.arrow(96, 36, 150, 36, "acc"),
      f.graph({
        x: 60, y: 84, w: 220, h: 150, xmax: v.t3 + 1, ymin: 0, ymax: v.p1 * 1.2,
        xticks: [v.t1, v.t2, v.t3], yticks: yt, fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "t (s)", yLabel: "p (kg·m/s)",
        pts: [[0, v.p0], [v.t1, v.p1], [v.t2, v.p1], [v.t3, v.p3]],
      }));
    return s;
  };
  add({
    id: "fiz12-momentum-pt-grafik-net-kuvvet", level: 2,
    vars: {
      p0: { values: [0, 10, 20] },
      p1: { values: [30, 40, 50, 60, 70, 80] },
      t1: { values: [2, 3, 4, 5] },
      t2: { min: "t1 + 2", max: "t1 + 3" },
      p3: { values: [0, 10, 20, 30] },
      t3: { min: "t2 + 2", max: "t2 + 5" },
      k: { values: [1, 3] },
      F: "if(k == 1, (p1 - p0) / t1, (p1 - p3) / (t3 - t2))",
      d1: "if(k == 1, p1 / t1, p1 / t3)",               // momentumu ya da Δp'yi aralığın başı yerine 0'dan alınan zamana bölmek
      d2: "if(k == 1, p1 - p0, p1 - p3)",               // itmeyi (Δp) kuvvet sanmak
      d3: "if(k == 1, (p0 + p1) / 2 * t1, (p1 + p3) / 2 * (t3 - t2))",   // grafiğin altındaki alan
      d4: "if(k == 1, (p1 - p0) / t2, (p1 - p3) / t3)",  // aralığı yanlış okumak
    },
    where: ["p3 < p1", "p0 < p1", exact("F", 1), ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
    answer: "F", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Düz bir yolda hareket eden bir cismin momentum–zaman grafiği şekildeki gibidir. {if:k == 1|0–{t1} s|{t2}–{t3} s} aralığında cisme etki eden net kuvvetin büyüklüğü kaç N'dur?",
      "The graph shows momentum against time for a body moving along a straight road. What is the magnitude of the net force on the body in the interval {if:k == 1|0–{t1} s|{t2}–{t3} s}, in N?",
      "Das Diagramm zeigt den Impuls eines Körpers, der sich auf einer geraden Straße bewegt, in Abhängigkeit von der Zeit. Wie groß ist die resultierende Kraft auf den Körper im Intervall {if:k == 1|0–{t1} s|{t2}–{t3} s} in N?",
    ),
    figure: ptSekil("body"),
    // Kurgular: aynı model (grafik eğimi = net kuvvet, F = Δp/Δt); farklı hareketli cisimler.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(340, 220);
        const yt = [v.p0, v.p1, v.p3].filter((x, i, a) => x && a.indexOf(x) === i);
        s.add(f.graph({
          x: 60, y: 30, w: 220, h: 150, xmax: v.t3 + 1, ymin: 0, ymax: v.p1 * 1.2,
          xticks: [v.t1, v.t2, v.t3], yticks: yt, fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: "t (s)", yLabel: "p (kg·m/s)",
          pts: [[0, v.p0], [v.t1, v.p1], [v.t2, v.p1], [v.t3, v.p3]],
        }));
        return s;
      },
    },
    scenarios: [
      {}, // 1: düz yolda cisim (ana şablon)
      { // 2: otomobil
        figure: ptSekil("car"),
        text: T(
          "Düz bir yolda giden bir otomobilin momentum–zaman grafiği şekildeki gibidir. {if:k == 1|0–{t1} s|{t2}–{t3} s} aralığında otomobile etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "The graph shows momentum against time for a car travelling along a straight road. What is the magnitude of the net force on the car in the interval {if:k == 1|0–{t1} s|{t2}–{t3} s}, in N?",
          "Das Diagramm zeigt den Impuls eines Autos, das auf einer geraden Straße fährt, in Abhängigkeit von der Zeit. Wie groß ist die resultierende Kraft auf das Auto im Intervall {if:k == 1|0–{t1} s|{t2}–{t3} s} in N?",
        ),
      },
      { // 3: koşucu
        figure: ptSekil("person"),
        text: T(
          "Düz bir pistte koşan bir atletin momentum–zaman grafiği şekildeki gibidir. {if:k == 1|0–{t1} s|{t2}–{t3} s} aralığında atlete etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "The graph shows momentum against time for an athlete running along a straight track. What is the magnitude of the net force on the athlete in the interval {if:k == 1|0–{t1} s|{t2}–{t3} s}, in N?",
          "Das Diagramm zeigt den Impuls einer Läuferin, die auf einer geraden Bahn läuft, in Abhängigkeit von der Zeit. Wie groß ist die resultierende Kraft auf die Läuferin im Intervall {if:k == 1|0–{t1} s|{t2}–{t3} s} in N?",
        ),
      },
      { // 4: tren
        figure: ptSekil("train"),
        text: T(
          "Düz bir rayda giden bir trenin momentum–zaman grafiği şekildeki gibidir. {if:k == 1|0–{t1} s|{t2}–{t3} s} aralığında trene etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "The graph shows momentum against time for a train travelling along a straight track. What is the magnitude of the net force on the train in the interval {if:k == 1|0–{t1} s|{t2}–{t3} s}, in N?",
          "Das Diagramm zeigt den Impuls eines Zuges, der auf einem geraden Gleis fährt, in Abhängigkeit von der Zeit. Wie groß ist die resultierende Kraft auf den Zug im Intervall {if:k == 1|0–{t1} s|{t2}–{t3} s} in N?",
        ),
      },
      { // 5: bisiklet
        figure: ptSekil("bike"),
        text: T(
          "Düz bir yolda giden bir bisikletlinin (bisiklet dahil) momentum–zaman grafiği şekildeki gibidir. {if:k == 1|0–{t1} s|{t2}–{t3} s} aralığında bisikletliye etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "The graph shows momentum against time for a cyclist (including the bicycle) riding along a straight road. What is the magnitude of the net force on the cyclist in the interval {if:k == 1|0–{t1} s|{t2}–{t3} s}, in N?",
          "Das Diagramm zeigt den Impuls einer Radfahrerin (samt Fahrrad), die auf einer geraden Straße fährt, in Abhängigkeit von der Zeit. Wie groß ist die resultierende Kraft auf die Radfahrerin im Intervall {if:k == 1|0–{t1} s|{t2}–{t3} s} in N?",
        ),
      },
    ],
  });

  // ---------- 3) Yayla birbirinden itilen arabalar: momentum, itme ve kinetik enerji yargıları (yanılgılı) ----------
  // 0 = mK·υK − mL·υL → υL = mK·υK / mL ; itmeler eşit ve zıt ; Ek = p² / 2m → EK / EL = mL / mK
  add({
    id: "fiz12-momentum-yay-arabalar-yargi", level: 2,
    vars: {
      mK: { values: [1, 2, 3, 4, 5, 6] },
      mL: { values: [1, 2, 3, 4, 5, 6] },
      vK: { values: [1, 2, 3, 4, 5, 6] },
      vL: "mK * vK / mL", vLw: "mL * vK / mK",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: ["mK != mL", exact("vL", 2), exact("vLw", 2), "vL <= 12", "vLw <= 12"],
    statements: [
      { text: T("L arabasının sürati {if:s1|{vL}|{vLw}} m/s'dir.", "The speed of cart L is {if:s1|{vL}|{vLw}} m/s.", "Die Geschwindigkeit des Wagens L beträgt {if:s1|{vL}|{vLw}} m/s."),
        truth: "s1" },
      { text: T("Yayın K arabasına uyguladığı itmenin büyüklüğü, L arabasına uyguladığı itmeninkinden {if:s2|farklı değildir, ikisi eşittir|{if:mK > mL|büyüktür|küçüktür}}.", "The magnitude of the impulse the spring gives to cart K is {if:s2|equal to|{if:mK > mL|greater than|less than}} that given to cart L.", "Der Betrag des Kraftstoßes der Feder auf den Wagen K ist {if:s2|gleich dem|{if:mK > mL|größer als der|kleiner als der}} Kraftstoß auf den Wagen L."),
        truth: "s2" },
      { text: T("K arabasının kinetik enerjisi, L arabasınınkinden {if:s3|küçüktür|büyüktür}.", "The kinetic energy of cart K is {if:s3|less|greater} than that of cart L.", "Die kinetische Energie des Wagens K ist {if:s3|kleiner|größer} als die des Wagens L."),
        truth: "if(s3, mK > mL, mK < mL)" },
    ],
    // L1: "Kütlesi büyük olana daha büyük itme etki eder"
    // L2: kütle oranını ters kuran (υ ∝ m) ve "kütlesi büyük olanın kinetik enerjisi de büyüktür" diyen öğrenci
    lures: [["if(s1 == 0 and s2 == 1 and not (if(s3, mK > mL, mK < mL)), 1, s1)", "1 - s2", "if(s3, mK > mL, mK < mL)"], ["1 - s1", "if(s1 == 1 and s2 == 0 and (if(s3, mK > mL, mK < mL)), 1, s2)", "if(s3, mK < mL, mK > mL)"]],
    text: T(
      "Sürtünmesiz yatay bir düzlemde, aralarına sıkıştırılmış hafif bir yay konmuş ve bir iple birbirine bağlanmış {mK} kg kütleli K ve {mL} kg kütleli L arabaları durmaktadır. İp yakılınca yay arabaları iterek birbirinden ayırıyor; yaydan ayrıldıktan sonra K arabası {vK} m/s süratle sola gidiyor. Buna göre,",
      "Carts K ({mK} kg) and L ({mL} kg) are at rest on a frictionless horizontal surface, tied together by a string with a light compressed spring between them. When the string is burnt, the spring pushes the carts apart; after leaving the spring, cart K moves to the left at {vK} m/s. Therefore,",
      "Die Wagen K ({mK} kg) und L ({mL} kg) ruhen auf einer reibungsfreien, waagerechten Ebene; sie sind durch einen Faden verbunden, zwischen ihnen ist eine leichte Feder zusammengedrückt. Wird der Faden durchgebrannt, drückt die Feder die Wagen auseinander; danach fährt K mit {vK} m/s nach links. Damit gilt:",
    ),
    // Kurgular: aynı model (yay ile ayrılan iki cisim, p = 0, E_k ∝ 1/m); farklı düzenek. Yargılar ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["s1", "1 - s2", "if(s3, mK > mL, mK < mL)"], ["1 - s1", "s2", "if(s3, mK < mL, mK > mL)"]],
    },
    scenarios: [
      {}, // 1: yaylı arabalar (ana şablon)
      { // 2: hava rayı arabaları
        text: T(
          "Sürtünmesiz yatay bir hava rayında, aralarına sıkıştırılmış hafif bir yay konmuş ve bir iple birbirine bağlanmış {mK} kg kütleli K ve {mL} kg kütleli L arabaları durmaktadır. İp yakılınca yay arabaları iterek birbirinden ayırıyor; yaydan ayrıldıktan sonra K arabası {vK} m/s süratle sola gidiyor. Buna göre,",
          "Carts K ({mK} kg) and L ({mL} kg) are at rest on a frictionless horizontal air track, tied together by a string with a light compressed spring between them. When the string is burnt, the spring pushes the carts apart; after leaving the spring, cart K moves to the left at {vK} m/s. Therefore,",
          "Die Wagen K ({mK} kg) und L ({mL} kg) ruhen auf einer reibungsfreien waagerechten Luftkissenbahn; sie sind durch einen Faden verbunden, zwischen ihnen ist eine leichte Feder zusammengedrückt. Wird der Faden durchgebrannt, drückt die Feder die Wagen auseinander; danach fährt K mit {vK} m/s nach links. Damit gilt:",
        ),
      },
      { // 3: buzda iki yük arabası
        text: T(
          "Buz pistinde, aralarına sıkıştırılmış hafif bir yay konmuş ve bir telle birbirine bağlanmış {mK} kg kütleli K ve {mL} kg kütleli L yük arabaları durmaktadır. Tel kesilince yay arabaları iterek birbirinden ayırıyor; yaydan ayrıldıktan sonra K arabası {vK} m/s süratle sola gidiyor. (Buzla sürtünme önemsizdir.) Buna göre,",
          "Freight carts K ({mK} kg) and L ({mL} kg) are at rest on an ice rink, tied together by a wire with a light compressed spring between them. When the wire is cut, the spring pushes the carts apart; after leaving the spring, cart K moves to the left at {vK} m/s. (Friction with the ice is negligible.) Therefore,",
          "Die Lastwagen K ({mK} kg) und L ({mL} kg) ruhen auf einer Eisfläche; sie sind durch einen Draht verbunden, zwischen ihnen ist eine leichte Feder zusammengedrückt. Wird der Draht durchtrennt, drückt die Feder die Wagen auseinander; danach fährt K mit {vK} m/s nach links. (Die Reibung mit dem Eis ist vernachlässigbar.) Damit gilt:",
        ),
      },
      { // 4: laboratuvar arabaları, kıskaç
        text: T(
          "Sürtünmesiz yatay bir laboratuvar rayında, bir mandalla sıkıştırılmış hafif bir yayın iki ucuna dayanan {mK} kg kütleli K ve {mL} kg kütleli L arabaları durmaktadır. Mandal çekilince yay arabaları iterek birbirinden ayırıyor; yaydan ayrıldıktan sonra K arabası {vK} m/s süratle sola gidiyor. Buna göre,",
          "Carts K ({mK} kg) and L ({mL} kg) rest against the two ends of a light spring held compressed by a catch on a frictionless horizontal lab track. When the catch is released, the spring pushes the carts apart; after leaving the spring, cart K moves to the left at {vK} m/s. Therefore,",
          "Die Wagen K ({mK} kg) und L ({mL} kg) liegen an den beiden Enden einer leichten Feder, die durch eine Klinke auf einer reibungsfreien waagerechten Laborschiene zusammengedrückt gehalten wird. Wird die Klinke gelöst, drückt die Feder die Wagen auseinander; danach fährt K mit {vK} m/s nach links. Damit gilt:",
        ),
      },
      { // 5: oyuncak arabalar
        text: T(
          "Sürtünmesiz yatay bir masada, aralarına sıkıştırılmış hafif bir yay konmuş ve bir ipliğe bağlanmış {mK} kg kütleli K ve {mL} kg kütleli L oyuncak arabaları durmaktadır. İplik yakılınca yay arabaları iterek birbirinden ayırıyor; yaydan ayrıldıktan sonra K arabası {vK} m/s süratle sola gidiyor. Buna göre,",
          "Toy carts K ({mK} kg) and L ({mL} kg) are at rest on a frictionless horizontal table, tied together by a thread with a light compressed spring between them. When the thread is burnt, the spring pushes the carts apart; after leaving the spring, cart K moves to the left at {vK} m/s. Therefore,",
          "Die Spielzeugwagen K ({mK} kg) und L ({mL} kg) ruhen auf einem reibungsfreien waagerechten Tisch; sie sind durch einen Faden verbunden, zwischen ihnen ist eine leichte Feder zusammengedrückt. Wird der Faden durchgebrannt, drückt die Feder die Wagen auseinander; danach fährt K mit {vK} m/s nach links. Damit gilt:",
        ),
      },
    ],
  });

  // ---------- 4) Yere çarpıp seken / yapışan toplar: yerin uyguladığı itmenin sıralaması (yanılgılı, tablolu) ----------
  // I = Δp = m·(υ1 + υ2) (yön değişir) ; çarpışma süresince ağırlığın itmesi ihmal
  // Sekme/yapışma tablosu şekli: üstte K, L, M topları zemine dik iner, altta tablo. o = {kind, surf}
  const sekmeSekil = (o) => (v, f) => {
    const s = f.svg(400, 200), y = 70;
    s.add(f.zemin(o.surf, 10, 390, y));
    ["K", "L", "M"].forEach((n, i) => s.add(f.nesne(o.kind, 76 + i * 110, y - 30, 30, 30, n), f.arrow(91 + i * 110, 6, 91 + i * 110, 36, "acc", 8)));
    s.add(f.table(10, 86, [60, 80, 120, 125], 28, [
      [f.t({ tr: "Top", en: "Ball", de: "Ball" }), f.t({ tr: "m (kg)", en: "m (kg)", de: "m (kg)" }), f.t({ tr: "çarpma (m/s)", en: "impact (m/s)", de: "Aufprall (m/s)" }), f.t({ tr: "sekme (m/s)", en: "rebound (m/s)", de: "Rückprall (m/s)" })],
      ["K", f.$("mK"), f.$("aK"), f.$("bK")],
      ["L", f.$("mL"), f.$("aL"), f.$("bL")],
      ["M", f.$("mM"), f.$("aM"), f.$("bM")],
    ]));
    return s;
  };
  add({
    id: "fiz12-itme-sekme-yapisma-siralama", level: 2,
    vars: {
      mK: { values: [0.2, 0.3, 0.4, 0.5, 0.6] }, mL: { values: [0.2, 0.3, 0.4, 0.5, 0.6] }, mM: { values: [0.2, 0.3, 0.4, 0.5, 0.6] },
      aK: { values: [4, 5, 6, 8, 10] }, aL: { values: [4, 5, 6, 8, 10] }, aM: { values: [4, 5, 6, 8, 10] },
      bK: { values: [0, 0, 2, 3, 4, 5, 6] }, bL: { values: [0, 0, 2, 3, 4, 5, 6] }, bM: { values: [0, 0, 2, 3, 4, 5, 6] },
    },
    where: ["bK < aK", "bL < aL", "bM < aM", "bK + bL + bM > 0", "bK * bL * bM == 0"],
    items: { K: "mK * (aK + bK)", L: "mL * (aL + bL)", M: "mM * (aM + bM)" },
    // yanılgılar: hızların yönünü hesaba katmamak (Δυ = υ1 − υ2); yalnız çarpma momentumuna bakmak
    lures: [{ K: "mK * (aK - bK)", L: "mL * (aL - bL)", M: "mM * (aM - bM)" }, { K: "mK * aK", L: "mL * aL", M: "mM * aM" }],
    symbol: "I",
    text: T(
      "K, L ve M topları yere dik olarak çarpıyor. Topların kütleleri, yere çarpma süratleri ve yerden geri sekme süratleri tablodaki gibidir (sekme sürati 0 olan top yere yapışıyor). Yerin toplara uyguladığı itmelerin büyüklükleri I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> arasındaki ilişki nedir? (Çarpışma süresince ağırlığın etkisi ihmal ediliyor.)",
      "Balls K, L and M hit the ground vertically. Their masses, impact speeds and rebound speeds are given in the table (a ball with rebound speed 0 sticks to the ground). How are the magnitudes I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> of the impulses the ground exerts on the balls related? (The effect of weight during the collision is neglected.)",
      "Die Bälle K, L und M treffen senkrecht auf den Boden. Massen, Aufprall- und Rückprallgeschwindigkeiten stehen in der Tabelle (ein Ball mit Rückprallgeschwindigkeit 0 bleibt am Boden haften). Wie verhalten sich die Beträge I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub> der Kraftstöße des Bodens auf die Bälle? (Das Gewicht während des Stoßes wird vernachlässigt.)",
    ),
    figure: sekmeSekil({ kind: "ball", surf: "plain" }),
    // Kurgular: aynı model (itme = |Δp| = m(v + v')); farklı nesneler. Tablo ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(400, 130);
        s.add(f.table(10, 8, [60, 80, 120, 125], 28, [
          [f.t({ tr: "Top", en: "Ball", de: "Ball" }), f.t({ tr: "m (kg)", en: "m (kg)", de: "m (kg)" }), f.t({ tr: "çarpma (m/s)", en: "impact (m/s)", de: "Aufprall (m/s)" }), f.t({ tr: "sekme (m/s)", en: "rebound (m/s)", de: "Rückprall (m/s)" })],
          ["K", f.$("mK"), f.$("aK"), f.$("bK")],
          ["L", f.$("mL"), f.$("aL"), f.$("bL")],
          ["M", f.$("mM"), f.$("aM"), f.$("bM")],
        ]));
        return s;
      },
    },
    scenarios: [
      {}, // 1: K, L, M topları (ana şablon)
      { // 2: bilyeler
        figure: sekmeSekil({ kind: "marble", surf: "beton" }),
        text: T(
          "K, L ve M çelik bilyeleri sert bir zemine dik olarak çarpıyor. Bilyelerin kütleleri, zemine çarpma süratleri ve zeminden geri sekme süratleri tablodaki gibidir (sekme sürati 0 olan bilye zemine yapışıyor). Zeminin bilyelere uyguladığı itmelerin büyüklükleri I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> arasındaki ilişki nedir? (Çarpışma süresince ağırlığın etkisi ihmal ediliyor.)",
          "Steel balls K, L and M hit a hard floor vertically. Their masses, impact speeds and rebound speeds are given in the table (a ball with rebound speed 0 sticks to the floor). How are the magnitudes I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> of the impulses the floor exerts on the balls related? (The effect of weight during the collision is neglected.)",
          "Die Stahlkugeln K, L und M treffen senkrecht auf einen harten Boden. Massen, Aufprall- und Rückprallgeschwindigkeiten stehen in der Tabelle (eine Kugel mit Rückprallgeschwindigkeit 0 bleibt am Boden haften). Wie verhalten sich die Beträge I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub> der Kraftstöße des Bodens auf die Kugeln? (Das Gewicht während des Stoßes wird vernachlässigt.)",
        ),
      },
      { // 3: kil/lastik toplar, laboratuvar
        figure: sekmeSekil({ kind: "ball", surf: "beton" }),
        text: T(
          "Laboratuvarda K, L ve M topları beton zemine dik olarak bırakılıyor. Topların kütleleri, zemine çarpma süratleri ve zeminden geri sekme süratleri tablodaki gibidir (sekme sürati 0 olan top zemine yapışıyor). Zeminin toplara uyguladığı itmelerin büyüklükleri I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> arasındaki ilişki nedir? (Çarpışma süresince ağırlığın etkisi ihmal ediliyor.)",
          "In the lab, balls K, L and M are dropped vertically onto a concrete floor. Their masses, impact speeds and rebound speeds are given in the table (a ball with rebound speed 0 sticks to the floor). How are the magnitudes I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> of the impulses the floor exerts on the balls related? (The effect of weight during the collision is neglected.)",
          "Im Labor werden die Bälle K, L und M senkrecht auf einen Betonboden fallen gelassen. Massen, Aufprall- und Rückprallgeschwindigkeiten stehen in der Tabelle (ein Ball mit Rückprallgeschwindigkeit 0 bleibt am Boden haften). Wie verhalten sich die Beträge I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub> der Kraftstöße des Bodens auf die Bälle? (Das Gewicht während des Stoßes wird vernachlässigt.)",
        ),
      },
      { // 4: spor topları
        figure: sekmeSekil({ kind: "ball", surf: "parke" }),
        text: T(
          "Bir spor salonunda K, L ve M topları parkeye dik olarak çarpıyor. Topların kütleleri, parkeye çarpma süratleri ve parkeden geri sekme süratleri tablodaki gibidir (sekme sürati 0 olan top parkeye yapışıyor). Parkenin toplara uyguladığı itmelerin büyüklükleri I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> arasındaki ilişki nedir? (Çarpışma süresince ağırlığın etkisi ihmal ediliyor.)",
          "In a gym, balls K, L and M hit the wooden floor vertically. Their masses, impact speeds and rebound speeds are given in the table (a ball with rebound speed 0 sticks to the floor). How are the magnitudes I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> of the impulses the floor exerts on the balls related? (The effect of weight during the collision is neglected.)",
          "In einer Sporthalle treffen die Bälle K, L und M senkrecht auf den Parkettboden. Massen, Aufprall- und Rückprallgeschwindigkeiten stehen in der Tabelle (ein Ball mit Rückprallgeschwindigkeit 0 bleibt am Boden haften). Wie verhalten sich die Beträge I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub> der Kraftstöße des Bodens auf die Bälle? (Das Gewicht während des Stoßes wird vernachlässigt.)",
        ),
      },
      { // 5: bir çocuk bahçesi / kum
        figure: sekmeSekil({ kind: "ball", surf: "cimen" }),
        text: T(
          "Bir oyun parkında K, L ve M topları yere dik olarak çarpıyor. Topların kütleleri, yere çarpma süratleri ve yerden geri sekme süratleri tablodaki gibidir (sekme sürati 0 olan top yere yapışıyor). Yerin toplara uyguladığı itmelerin büyüklükleri I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> arasındaki ilişki nedir? (Çarpışma süresince ağırlığın etkisi ihmal ediliyor.)",
          "In a playground, balls K, L and M hit the ground vertically. Their masses, impact speeds and rebound speeds are given in the table (a ball with rebound speed 0 sticks to the ground). How are the magnitudes I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> of the impulses the ground exerts on the balls related? (The effect of weight during the collision is neglected.)",
          "Auf einem Spielplatz treffen die Bälle K, L und M senkrecht auf den Boden. Massen, Aufprall- und Rückprallgeschwindigkeiten stehen in der Tabelle (ein Ball mit Rückprallgeschwindigkeit 0 bleibt am Boden haften). Wie verhalten sich die Beträge I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub> der Kraftstöße des Bodens auf die Bälle? (Das Gewicht während des Stoßes wird vernachlässigt.)",
        ),
      },
    ],
  });

  // ---------- 5) Yazılı: çarpışma testinde hava yastığı (MEB yazılı biçimi, zor) ----------
  QB.add({
    id: "yazili-momentum-carpisma-testi-hava-yastigi",
    subject: "fizik", topic: "momentum", grade: 11, level: 3,
    outcome: "FİZ.12.1.3",
    skills: ["hesap", "gerekce"],
    vars: {
      m: { values: [50, 60, 70, 75, 80] },
      v: { values: [10, 12, 15, 16, 20] },
      t2: { values: [0.1, 0.12, 0.15, 0.2, 0.25] },
      t1: { values: [0.01, 0.012, 0.015, 0.02] },
      p: "m * v", F2: "p / t2", F1: "p / t1", n: "t2 / t1",
    },
    where: [exact("F2", 0), exact("F1", 0), exact("n", 1)],
    text: T(
      "Bir çarpışma testinde {v} m/s süratle giden bir otomobil sabit bir bariyere çarpıp duruyor. Sürücü koltuğundaki {m} kg kütleli test mankeni, emniyet kemeri ve hava yastığı sayesinde {t2} s içinde duruyor. Hava yastığı olmasaydı manken başını ve göğsünü direksiyona çarparak {t1} s içinde duracaktı. Mankenin çarpışmadan önceki sürati otomobilinkine eşittir. Buna göre aşağıdaki soruları cevaplayınız.",
      "In a crash test a car moving at {v} m/s hits a fixed barrier and stops. The {m} kg test dummy in the driver's seat is stopped within {t2} s by the seat belt and the airbag. Without the airbag the dummy would hit the steering wheel and stop within {t1} s. Before the crash the dummy moves with the speed of the car. Answer the following questions.",
      "Bei einem Crashtest prallt ein Auto mit {v} m/s gegen eine feste Barriere und kommt zum Stehen. Der Dummy ({m} kg) auf dem Fahrersitz wird durch Gurt und Airbag innerhalb von {t2} s abgebremst. Ohne Airbag würde er gegen das Lenkrad prallen und innerhalb von {t1} s stehen bleiben. Vor dem Aufprall hat der Dummy die Geschwindigkeit des Autos. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "kg·m/s", answer: "p", decimals: 0,
        text: T("Mankenin momentumundaki değişimin büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the dummy's momentum, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung des Dummys in kg·m/s?"),
        solution: T("Δp = m·υ<sub>son</sub> − m·υ<sub>ilk</sub> = 0 − {m} · {v} → |Δp| = {p} kg·m/s", "Δp = m·υ<sub>final</sub> − m·υ<sub>initial</sub> = 0 − {m} · {v} → |Δp| = {p} kg·m/s", "Δp = m·υ<sub>end</sub> − m·υ<sub>anf</sub> = 0 − {m} · {v} → |Δp| = {p} kg·m/s"),
      },
      {
        kind: "number", points: 2, unit: "N", answer: "F2", decimals: 0,
        text: T("Hava yastığıyla durdurulan mankene etki eden ortalama kuvvet kaç N'dur?", "What is the average force on the dummy stopped by the airbag, in N?", "Wie groß ist die mittlere Kraft auf den vom Airbag abgebremsten Dummy in N?"),
        partial: [{ points: 1, text: T("İtme–momentum ilişkisini F·Δt = Δp olarak yazar.", "Writes the impulse–momentum relation F·Δt = Δp.", "Schreibt den Zusammenhang F·Δt = Δp.") }],
        solution: T("F = Δp / Δt = {p} / {t2} = {F2} N", "F = Δp / Δt = {p} / {t2} = {F2} N", "F = Δp / Δt = {p} / {t2} = {F2} N"),
      },
      {
        kind: "number", points: 2, unit: "N", answer: "F1", decimals: 0,
        text: T("Hava yastığı olmasaydı mankene etki eden ortalama kuvvet kaç N olurdu?", "Without the airbag, what would the average force on the dummy be, in N?", "Wie groß wäre die mittlere Kraft auf den Dummy ohne Airbag in N?"),
        solution: T("F = {p} / {t1} = {F1} N", "F = {p} / {t1} = {F1} N", "F = {p} / {t1} = {F1} N"),
      },
      {
        kind: "number", points: 1, unit: "", answer: "n", decimals: 1,
        text: T("Hava yastığı mankene etki eden ortalama kuvveti kaç kat azaltır?", "By what factor does the airbag reduce the average force on the dummy?", "Um welchen Faktor verringert der Airbag die mittlere Kraft auf den Dummy?"),
        solution: T("{F1} / {F2} = {t2} / {t1} = {n} (Δp aynı; kuvvet, süreyle ters orantılı)", "{F1} / {F2} = {t2} / {t1} = {n} (Δp is the same; the force is inversely proportional to the time)", "{F1} / {F2} = {t2} / {t1} = {n} (Δp ist gleich; die Kraft ist umgekehrt proportional zur Zeit)"),
      },
      {
        kind: "select", points: 1,
        text: T("Otomobil bariyere daha büyük süratle çarpsaydı mankene uygulanan itme nasıl değişirdi?", "If the car hit the barrier at a higher speed, how would the impulse on the dummy change?", "Wie würde sich der Kraftstoß auf den Dummy ändern, wenn das Auto schneller aufprallen würde?"),
        change: { before: "p", after: "m * (v + 5)" },
        solution: T("İtme = Δp = m·υ; sürat büyürse itme artar.", "Impulse = Δp = m·υ; a larger speed means a larger impulse.", "Kraftstoß = Δp = m·υ; größere Geschwindigkeit ergibt größeren Kraftstoß."),
      },
      {
        kind: "text",
        text: T(
          "Hava yastığının yaralanmayı nasıl azalttığını itme ve momentum kavramlarıyla açıklayınız.",
          "Explain, using impulse and momentum, how the airbag reduces injuries.",
          "Erkläre mit den Begriffen Kraftstoß und Impuls, wie der Airbag Verletzungen verringert.",
        ),
        model: T(
          "Manken her iki durumda da {v} m/s'den durur; momentum değişimi (itme) aynıdır: {p} kg·m/s. F·Δt = Δp olduğundan hava yastığı durma süresini {t1} s'den {t2} s'ye uzatarak ortalama kuvveti {F1} N'dan {F2} N'a, yani {n} kat düşürür. Ayrıca kuvvet daha geniş bir yüzeye yayılır; basınç azalır ve yaralanma riski düşer.",
          "In both cases the dummy stops from {v} m/s, so the change in momentum (the impulse) is the same: {p} kg·m/s. Since F·Δt = Δp, the airbag lengthens the stopping time from {t1} s to {t2} s and lowers the average force from {F1} N to {F2} N, i.e. by a factor of {n}. The force is also spread over a larger area, so the pressure and the risk of injury are smaller.",
          "In beiden Fällen kommt der Dummy aus {v} m/s zum Stehen; die Impulsänderung (der Kraftstoß) ist gleich: {p} kg·m/s. Wegen F·Δt = Δp verlängert der Airbag die Bremszeit von {t1} s auf {t2} s und senkt die mittlere Kraft von {F1} N auf {F2} N, also um den Faktor {n}. Außerdem verteilt sich die Kraft auf eine größere Fläche; Druck und Verletzungsgefahr sinken.",
        ),
        rubric: [
          { points: 1, text: T("Momentum değişiminin (itmenin) iki durumda aynı olduğunu belirtir.", "States that the change in momentum (impulse) is the same in both cases.", "Gibt an, dass die Impulsänderung (der Kraftstoß) in beiden Fällen gleich ist.") },
          { points: 2, text: T("F·Δt = Δp ile sürenin uzamasının kuvveti azalttığını sonuçlarla açıklar.", "Explains with F·Δt = Δp and the results that a longer time means a smaller force.", "Erklärt mit F·Δt = Δp und den Ergebnissen, dass längere Zeit kleinere Kraft bedeutet.") },
        ],
      },
    ],
    // Kurgular: aynı model (F_ort = Δp/Δt, uzun durma süresi = küçük kuvvet); farklı araç ve test düzeneği. Sorular ortak.
    scenarios: [
      {}, // 1: otomobil çarpışma testi (ana şablon)
      { // 2: elektrikli otomobil, beton duvar
        text: T(
          "Bir elektrikli otomobil çarpışma testinde {v} m/s süratle giden otomobil beton bir duvara çarpıp duruyor. Sürücü koltuğundaki {m} kg kütleli test mankeni, emniyet kemeri ve hava yastığı sayesinde {t2} s içinde duruyor. Hava yastığı olmasaydı manken başını ve göğsünü direksiyona çarparak {t1} s içinde duracaktı. Mankenin çarpışmadan önceki sürati otomobilinkine eşittir. Buna göre aşağıdaki soruları cevaplayınız.",
          "In an electric-car crash test, the car moving at {v} m/s hits a concrete wall and stops. The {m} kg test dummy in the driver's seat is stopped within {t2} s by the seat belt and the airbag. Without the airbag the dummy would hit the steering wheel and stop within {t1} s. Before the crash the dummy moves with the speed of the car. Answer the following questions.",
          "Bei einem Crashtest eines Elektroautos prallt das mit {v} m/s fahrende Auto gegen eine Betonwand und kommt zum Stehen. Der Dummy ({m} kg) auf dem Fahrersitz wird durch Gurt und Airbag innerhalb von {t2} s abgebremst. Ohne Airbag würde er gegen das Lenkrad prallen und innerhalb von {t1} s stehen bleiben. Vor dem Aufprall hat der Dummy die Geschwindigkeit des Autos. Beantworte die folgenden Fragen.",
        ),
      },
      { // 3: yan hava yastığı/ön koltuk yolcu
        text: T(
          "Bir otomobil üreticisinin test pistinde {v} m/s süratle giden bir otomobil, deformasyona uğrayan bir bariyere çarpıp duruyor. Ön yolcu koltuğundaki {m} kg kütleli test mankeni, emniyet kemeri ve hava yastığı sayesinde {t2} s içinde duruyor. Hava yastığı olmasaydı manken başını ve göğsünü torpidoya çarparak {t1} s içinde duracaktı. Mankenin çarpışmadan önceki sürati otomobilinkine eşittir. Buna göre aşağıdaki soruları cevaplayınız.",
          "On a car maker's test track, a car moving at {v} m/s hits a deformable barrier and stops. The {m} kg test dummy in the front passenger seat is stopped within {t2} s by the seat belt and the airbag. Without the airbag the dummy would hit the dashboard with head and chest and stop within {t1} s. Before the crash the dummy moves with the speed of the car. Answer the following questions.",
          "Auf der Teststrecke eines Autoherstellers prallt ein mit {v} m/s fahrendes Auto gegen eine deformierbare Barriere und kommt zum Stehen. Der Dummy ({m} kg) auf dem Beifahrersitz wird durch Gurt und Airbag innerhalb von {t2} s abgebremst. Ohne Airbag würde er mit Kopf und Brust gegen das Armaturenbrett prallen und innerhalb von {t1} s stehen bleiben. Vor dem Aufprall hat der Dummy die Geschwindigkeit des Autos. Beantworte die folgenden Fragen.",
        ),
      },
      { // 4: tüketici test kuruluşu
        text: T(
          "Bir tüketici test kuruluşunda {v} m/s süratle giden bir otomobil sabit bir çelik bariyere çarpıp duruyor. Arka koltuktaki {m} kg kütleli test mankeni, emniyet kemeri ve hava yastığı sayesinde {t2} s içinde duruyor. Hava yastığı olmasaydı manken başını ve göğsünü ön koltuğun arkalığına çarparak {t1} s içinde duracaktı. Mankenin çarpışmadan önceki sürati otomobilinkine eşittir. Buna göre aşağıdaki soruları cevaplayınız.",
          "At a consumer testing organisation a car moving at {v} m/s hits a fixed steel barrier and stops. The {m} kg test dummy on the rear seat is stopped within {t2} s by the seat belt and the airbag. Without the airbag the dummy would hit the back of the front seat with head and chest and stop within {t1} s. Before the crash the dummy moves with the speed of the car. Answer the following questions.",
          "Bei einer Verbrauchertestorganisation prallt ein mit {v} m/s fahrendes Auto gegen eine feste Stahlbarriere und kommt zum Stehen. Der Dummy ({m} kg) auf dem Rücksitz wird durch Gurt und Airbag innerhalb von {t2} s abgebremst. Ohne Airbag würde er mit Kopf und Brust gegen die Rückenlehne des Vordersitzes prallen und innerhalb von {t1} s stehen bleiben. Vor dem Aufprall hat der Dummy die Geschwindigkeit des Autos. Beantworte die folgenden Fragen.",
        ),
      },
      { // 5: kızılay/eğitim, taksi
        text: T(
          "Bir sürücü eğitim merkezinin gösteri testinde {v} m/s süratle giden bir otomobil, sabit bir beton blok bariyere çarpıp duruyor. Sürücü koltuğundaki {m} kg kütleli test mankeni, emniyet kemeri ve hava yastığı sayesinde {t2} s içinde duruyor. Hava yastığı olmasaydı manken başını ve göğsünü direksiyona çarparak {t1} s içinde duracaktı. Mankenin çarpışmadan önceki sürati otomobilinkine eşittir. Buna göre aşağıdaki soruları cevaplayınız.",
          "In a demonstration test at a driver-training centre, a car moving at {v} m/s hits a fixed concrete-block barrier and stops. The {m} kg test dummy in the driver's seat is stopped within {t2} s by the seat belt and the airbag. Without the airbag the dummy would hit the steering wheel and stop within {t1} s. Before the crash the dummy moves with the speed of the car. Answer the following questions.",
          "Bei einer Vorführung in einem Fahrsicherheitszentrum prallt ein mit {v} m/s fahrendes Auto gegen eine feste Betonblock-Barriere und kommt zum Stehen. Der Dummy ({m} kg) auf dem Fahrersitz wird durch Gurt und Airbag innerhalb von {t2} s abgebremst. Ohne Airbag würde er gegen das Lenkrad prallen und innerhalb von {t1} s stehen bleiben. Vor dem Aufprall hat der Dummy die Geschwindigkeit des Autos. Beantworte die folgenden Fragen.",
        ),
      },
    ],
  });

  QB.solve({
    "fiz12-momentum-vagondan-atlama-kenetlenme": {
      tr: [
        "Atlamada momentum korunur (hareket yönü +): ({M} + {m}) · {v0} = {M} · υ<sub>1</sub> + {m} · (−{u}) → υ<sub>1</sub> = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s.",
        "Kenetlenmede: {M} · {v1:2} = ({M} + {M2}) · υ → υ = {p} / {=M+M2} = {v:2} m/s.",
        "(Sık hatalar: çocuğun ters yöndeki momentumunu çıkarmak; kenetlenme adımını unutmak; çocuğu hâlâ vagonda saymak.)",
      ],
      en: [
        "Momentum is conserved when the child jumps (direction of motion +): ({M} + {m}) · {v0} = {M} · υ<sub>1</sub> + {m} · (−{u}) → υ<sub>1</sub> = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s.",
        "Coupling: {M} · {v1:2} = ({M} + {M2}) · υ → υ = {p} / {=M+M2} = {v:2} m/s.",
        "(Common mistakes: subtracting the child's backward momentum; forgetting the coupling step; still counting the child on the wagon.)",
      ],
      de: [
        "Beim Absprung bleibt der Impuls erhalten (Fahrtrichtung +): ({M} + {m}) · {v0} = {M} · υ<sub>1</sub> + {m} · (−{u}) → υ<sub>1</sub> = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s.",
        "Beim Kuppeln: {M} · {v1:2} = ({M} + {M2}) · υ → υ = {p} / {=M+M2} = {v:2} m/s.",
        "(Häufige Fehler: den rückwärts gerichteten Impuls des Kindes abziehen; das Kuppeln vergessen; das Kind weiter mitrechnen.)",
      ],
    },
    "fiz12-momentum-pt-grafik-net-kuvvet": {
      tr: [
        "Net kuvvet, momentumun değişim hızıdır: F = Δp / Δt (p–t grafiğinin eğimi). Grafiğin altındaki alan kuvvet değildir.",
        "{if:k == 1|0–{t1} s: Δp = {p1} − {p0} = {=p1-p0} kg·m/s, Δt = {t1} s|{t2}–{t3} s: Δp = {p3} − {p1} = −{=p1-p3} kg·m/s, Δt = {=t3-t2} s}.",
        "F = {if:k == 1|{=p1-p0} / {t1}|{=p1-p3} / {=t3-t2}} = {F:1} N.",
      ],
      en: [
        "The net force is the rate of change of momentum: F = Δp / Δt (the slope of the p–t graph). The area under the graph is not the force.",
        "{if:k == 1|0–{t1} s: Δp = {p1} − {p0} = {=p1-p0} kg·m/s, Δt = {t1} s|{t2}–{t3} s: Δp = {p3} − {p1} = −{=p1-p3} kg·m/s, Δt = {=t3-t2} s}.",
        "F = {if:k == 1|{=p1-p0} / {t1}|{=p1-p3} / {=t3-t2}} = {F:1} N.",
      ],
      de: [
        "Die resultierende Kraft ist die Änderungsrate des Impulses: F = Δp / Δt (Steigung des p–t-Diagramms). Die Fläche unter dem Graphen ist keine Kraft.",
        "{if:k == 1|0–{t1} s: Δp = {p1} − {p0} = {=p1-p0} kg·m/s, Δt = {t1} s|{t2}–{t3} s: Δp = {p3} − {p1} = −{=p1-p3} kg·m/s, Δt = {=t3-t2} s}.",
        "F = {if:k == 1|{=p1-p0} / {t1}|{=p1-p3} / {=t3-t2}} = {F:1} N.",
      ],
    },
    "fiz12-momentum-yay-arabalar-yargi": {
      tr: [
        "I. Başta toplam momentum sıfırdır: {mK} · {vK} = {mL} · υ<sub>L</sub> → υ<sub>L</sub> = {vL} m/s → I {if:s1|doğru|yanlış} ({vLw} m/s, kütle oranını ters kuran öğrencinin değeridir).",
        "II. Yay iki arabaya aynı süre boyunca eşit büyüklükte ve zıt yönde kuvvet uygular (etki–tepki); itmeler eşittir → II {if:s2|doğru|yanlış}.",
        "III. Momentumlar eşit büyüklükte olduğundan E<sub>k</sub> = p² / 2m: kütlesi küçük olanın enerjisi büyüktür. E<sub>K</sub> / E<sub>L</sub> = {mL} / {mK} → K'nin enerjisi {if:mK > mL|küçüktür|büyüktür} → III {if:s3 == (mK > mL)|doğru|yanlış}.",
      ],
      en: [
        "I. The total momentum is zero at the start: {mK} · {vK} = {mL} · υ<sub>L</sub> → υ<sub>L</sub> = {vL} m/s → I is {if:s1|true|false} ({vLw} m/s comes from inverting the mass ratio).",
        "II. The spring pushes both carts for the same time with equal and opposite forces (action–reaction); the impulses are equal → II is {if:s2|true|false}.",
        "III. The momenta have equal magnitudes, so E<sub>k</sub> = p² / 2m: the lighter cart has more energy. E<sub>K</sub> / E<sub>L</sub> = {mL} / {mK} → K's energy is {if:mK > mL|less|greater} → III is {if:s3 == (mK > mL)|true|false}.",
      ],
      de: [
        "I. Anfangs ist der Gesamtimpuls null: {mK} · {vK} = {mL} · υ<sub>L</sub> → υ<sub>L</sub> = {vL} m/s → I ist {if:s1|richtig|falsch} ({vLw} m/s erhält, wer das Massenverhältnis umdreht).",
        "II. Die Feder drückt beide Wagen gleich lange mit gleich großen, entgegengesetzten Kräften (actio = reactio); die Kraftstöße sind gleich → II ist {if:s2|richtig|falsch}.",
        "III. Die Impulse sind gleich groß, also E<sub>k</sub> = p² / 2m: Der leichtere Wagen hat mehr Energie. E<sub>K</sub> / E<sub>L</sub> = {mL} / {mK} → die Energie von K ist {if:mK > mL|kleiner|größer} → III ist {if:s3 == (mK > mL)|richtig|falsch}.",
      ],
    },
    "fiz12-itme-sekme-yapisma-siralama": {
      tr: [
        "Yukarı yön +: Δp = m·υ<sub>2</sub> − m·(−υ<sub>1</sub>) = m·(υ<sub>1</sub> + υ<sub>2</sub>). Top sekerse hız yön değiştirir; süratler toplanır.",
        "I<sub>K</sub> = {mK} · ({aK} + {bK}) = {=mK*(aK+bK):1}, I<sub>L</sub> = {mL} · ({aL} + {bL}) = {=mL*(aL+bL):1}, I<sub>M</sub> = {mM} · ({aM} + {bM}) = {=mM*(aM+bM):1} N·s.",
        "İtmeler bu değerlere göre sıralanır. (Sık yanılgılar: süratleri çıkarmak; yalnız çarpma momentumuna bakmak.)",
      ],
      en: [
        "Upwards +: Δp = m·υ<sub>2</sub> − m·(−υ<sub>1</sub>) = m·(υ<sub>1</sub> + υ<sub>2</sub>). When a ball rebounds its velocity reverses, so the speeds add.",
        "I<sub>K</sub> = {mK} · ({aK} + {bK}) = {=mK*(aK+bK):1}, I<sub>L</sub> = {mL} · ({aL} + {bL}) = {=mL*(aL+bL):1}, I<sub>M</sub> = {mM} · ({aM} + {bM}) = {=mM*(aM+bM):1} N·s.",
        "The impulses are ordered by these values. (Common misconceptions: subtracting the speeds; looking only at the impact momentum.)",
      ],
      de: [
        "Nach oben +: Δp = m·υ<sub>2</sub> − m·(−υ<sub>1</sub>) = m·(υ<sub>1</sub> + υ<sub>2</sub>). Beim Rückprall kehrt sich die Geschwindigkeit um, die Beträge addieren sich.",
        "I<sub>K</sub> = {mK} · ({aK} + {bK}) = {=mK*(aK+bK):1}, I<sub>L</sub> = {mL} · ({aL} + {bL}) = {=mL*(aL+bL):1}, I<sub>M</sub> = {mM} · ({aM} + {bM}) = {=mM*(aM+bM):1} N·s.",
        "Die Kraftstöße sind nach diesen Werten geordnet. (Häufige Irrtümer: die Geschwindigkeiten subtrahieren; nur den Aufprallimpuls betrachten.)",
      ],
    },
  });
})();
