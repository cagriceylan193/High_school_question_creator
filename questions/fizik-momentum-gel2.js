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
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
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
    // Kurgular: aynı model (atlamada ve kenetlenmede momentum korunumu); farklı bilinen/istenen (ara hız, ileri atlama, atlama sürati, ikinci vagonun kütlesi).
    scenarios: [
      {}, // 1: oyuncak vagon ve çocuk, ortak sürat (ana şablon)
      { // 2: maden vagonu — yalnız atlamadan sonra vagonun sürati
        answer: "v1", decimals: 2, unit: "m/s",
        distractors: ["((M + m) * v0 - m * u) / M", "v0", "(M + m) * v0 / M", "p / (M + m)", "m * u / M"],
        text: T(
          "Bir maden ocağında raydaki {M} kg kütleli vagon, içindeki {m} kg kütleli işçiyle birlikte sürtünmesiz rayda {v0} m/s süratle ilerlemektedir. İşçi vagonun hareket yönünün tersine, yere göre {u} m/s süratle yatay olarak dışarı atlıyor. İşçi atladıktan hemen sonra vagonun yere göre sürati kaç m/s olur?",
          "In a mine a wagon of mass {M} kg carrying a worker of mass {m} kg moves at {v0} m/s on a frictionless track. The worker jumps out horizontally, opposite to the direction of motion, at {u} m/s relative to the ground. What is the speed of the wagon relative to the ground just after the worker jumps?",
          "In einem Bergwerk fährt ein Wagen der Masse {M} kg mit einem Arbeiter von {m} kg reibungsfrei mit {v0} m/s. Der Arbeiter springt entgegen der Fahrtrichtung waagerecht mit {u} m/s relativ zum Boden ab. Wie groß ist die Geschwindigkeit des Wagens relativ zum Boden unmittelbar nach dem Absprung?",
        ),
        steps: {
          tr: ["Atlamada momentum korunur (hareket yönü +): ({M} + {m}) · {v0} = {M} · υ + {m} · (−{u}).", "υ = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s (işçinin geriye atlaması vagonu hızlandırır)."],
          en: ["In the jump momentum is conserved (direction of motion +): ({M} + {m}) · {v0} = {M} · υ + {m} · (−{u}).", "υ = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s (the worker jumping backwards speeds the wagon up)."],
          de: ["Beim Absprung bleibt der Impuls erhalten (Fahrtrichtung +): ({M} + {m}) · {v0} = {M} · υ + {m} · (−{u}).", "υ = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s (der rückwärts abspringende Arbeiter beschleunigt den Wagen)."],
        },
      },
      { // 3: yük vagonu — hamal ileri yönde atlıyor
        vars: { M: { values: [40, 50, 60, 80, 100] }, m: { values: [20, 25, 30, 40, 50] }, v0: { values: [3, 4, 5, 6] }, u: { values: [1, 2, 3, 4] }, M2: { values: [20, 30, 40, 50, 60, 80, 100] }, p: "(M + m) * v0 + m * u", w: "((M + m) * v0 - m * u) / M", f: "M * w / (M + M2)", g1: "p / (M + M2)", g2: "w", g3: "M * w / (M + m + M2)", g4: "(M + m) * v0 / (M + M2)" },
        where: [exact("w", 2), exact("f", 2), "w > 0", ...distinct(["f", "g1", "g2", "g3", "g4"], 2)],
        answer: "f", decimals: 2, unit: "m/s",
        distractors: ["g1", "g2", "g3", "g4"],
        text: T(
          "Rayda {v0} m/s süratle giden {M} kg kütleli yük vagonunda {m} kg kütleli bir hamal bulunuyor. Hamal, vagonla aynı yönde ileri doğru, yere göre {u} m/s süratle yatay olarak atlıyor. Ardından vagon, rayda durmakta olan {M2} kg kütleli boş bir vagona çarpıp ona kenetleniyor (sürtünme yok). Kenetlenen vagonların ortak sürati kaç m/s'dir?",
          "A porter of mass {m} kg stands in a freight wagon of mass {M} kg moving at {v0} m/s. The porter jumps forward, in the direction of motion, horizontally at {u} m/s relative to the ground. The wagon then hits an empty wagon of mass {M2} kg at rest and couples to it (no friction). What is the common speed of the coupled wagons, in m/s?",
          "In einem Güterwagen der Masse {M} kg, der mit {v0} m/s fährt, steht ein Träger von {m} kg. Er springt in Fahrtrichtung waagerecht mit {u} m/s relativ zum Boden nach vorn ab. Danach stößt der Wagen auf einen ruhenden leeren Wagen von {M2} kg und kuppelt an (keine Reibung). Wie groß ist die gemeinsame Geschwindigkeit der gekuppelten Wagen in m/s?",
        ),
        steps: {
          tr: ["Atlamada momentum korunur (hareket yönü +): ({M} + {m}) · {v0} = {M} · υ<sub>1</sub> + {m} · {u} → υ<sub>1</sub> = ({=(M+m)*v0} − {=m*u}) / {M} = {w:2} m/s.", "Kenetlenmede: {M} · {w:2} = ({M} + {M2}) · υ → υ = {=M*w:2} / {=M+M2} = {f:2} m/s."],
          en: ["In the jump momentum is conserved (direction of motion +): ({M} + {m}) · {v0} = {M} · υ<sub>1</sub> + {m} · {u} → υ<sub>1</sub> = ({=(M+m)*v0} − {=m*u}) / {M} = {w:2} m/s.", "Coupling: {M} · {w:2} = ({M} + {M2}) · υ → υ = {=M*w:2} / {=M+M2} = {f:2} m/s."],
          de: ["Beim Absprung bleibt der Impuls erhalten (Fahrtrichtung +): ({M} + {m}) · {v0} = {M} · υ<sub>1</sub> + {m} · {u} → υ<sub>1</sub> = ({=(M+m)*v0} − {=m*u}) / {M} = {w:2} m/s.", "Kuppeln: {M} · {w:2} = ({M} + {M2}) · υ → υ = {=M*w:2} / {=M+M2} = {f:2} m/s."],
        },
      },
      { // 4: minyatür tren — ortak sürat verilmiş, atlama sürati sorulur
        vars: { M: { values: [40, 50, 60, 80, 100] }, m: { values: [20, 25, 30, 40, 50] }, v0: { values: [2, 3, 4, 5] }, u: { values: [1, 2, 3, 4, 5, 6] }, M2: { values: [20, 30, 40, 50, 60, 80, 100] }, p: "(M + m) * v0 + m * u", v1: "p / M", v: "p / (M + M2)" },
        where: [exact("v1", 2), exact("v", 2)],
        answer: "u", decimals: 0, unit: "m/s",
        distractors: ["((M + M2) * v + (M + m) * v0) / m", "(M + M2) * v / m", "((M + M2) * v - M * v0) / m", "((M + M2) * v - (M + m) * v0) / (M + m)"],
        text: T(
          "Sürtünmesiz düz bir rayda {v0} m/s süratle giden {M} kg kütleli minyatür tren vagonunda {m} kg kütleli bir görevli vardır. Görevli vagonun hareket yönüne zıt yönde yatay olarak atlıyor; sonra vagon, durmakta olan {M2} kg kütleli bir vagona çarpıp kenetleniyor ve ikisi birlikte {v:2} m/s süratle gidiyor. Görevli yere göre kaç m/s süratle atlamıştır?",
          "A staff member of mass {m} kg stands in a miniature-train wagon of mass {M} kg moving at {v0} m/s on a frictionless straight track. The staff member jumps horizontally opposite to the direction of motion; the wagon then hits a wagon of mass {M2} kg at rest and couples to it, and the two move on together at {v:2} m/s. At what speed relative to the ground did the staff member jump, in m/s?",
          "Im Wagen einer Miniaturbahn der Masse {M} kg, der mit {v0} m/s auf geradem, reibungsfreiem Gleis fährt, steht ein Mitarbeiter von {m} kg. Er springt waagerecht entgegen der Fahrtrichtung ab; danach stößt der Wagen auf einen ruhenden Wagen von {M2} kg, kuppelt an, und beide fahren gemeinsam mit {v:2} m/s weiter. Mit welcher Geschwindigkeit relativ zum Boden ist der Mitarbeiter abgesprungen, in m/s?",
        ),
        steps: {
          tr: ["Toplam momentum (vagon + görevli) kenetlenmeden sonra ({M} + {M2}) · {v:2} değerine eşittir: atlama ve kenetlenme sırasında momentum korunur.", "Atlamadan sonra vagonun momentumu M · υ<sub>1</sub> = ({M} + {M2}) · {v:2} = {=(M+M2)*v:2} kg·m/s olmalıdır (kenetlenmede momentum korunur).", "Atlamada: ({M} + {m}) · {v0} = {=(M+M2)*v:2} − {m} · u → {m} · u = {=(M+M2)*v:2} − {=(M+m)*v0} → u = {u} m/s."],
          en: ["The total momentum (wagon + staff member) equals ({M} + {M2}) · {v:2} after coupling: momentum is conserved in the jump and the coupling.", "After the jump the cart's momentum must be M · υ<sub>1</sub> = ({M} + {M2}) · {v:2} = {=(M+M2)*v:2} kg·m/s (momentum is conserved in coupling).", "In the jump: ({M} + {m}) · {v0} = {=(M+M2)*v:2} − {m} · u → {m} · u = {=(M+M2)*v:2} − {=(M+m)*v0} → u = {u} m/s."],
          de: ["Der Gesamtimpuls (Wagen + Mitarbeiter) ist nach dem Kuppeln gleich ({M} + {M2}) · {v:2}: beim Absprung und beim Kuppeln bleibt der Impuls erhalten.", "Nach dem Absprung muss der Impuls des Wagens M · υ<sub>1</sub> = ({M} + {M2}) · {v:2} = {=(M+M2)*v:2} kg·m/s betragen (beim Kuppeln bleibt der Impuls erhalten).", "Beim Absprung: ({M} + {m}) · {v0} = {=(M+M2)*v:2} − {m} · u → {m} · u = {=(M+M2)*v:2} − {=(M+m)*v0} → u = {u} m/s."],
        },
      },
      { // 5: laboratuvar arabası — ikinci vagonun kütlesi sorulur
        answer: "M2", decimals: 0, unit: "kg",
        distractors: ["p / v", "p / v + M", "p / v - m", "(M + m) * v0 / v", "M * v1 / v + M"],
        text: T(
          "Laboratuvardaki sürtünmesiz rayda {v0} m/s süratle giden {M} kg kütleli arabada {m} kg kütleli bir öğrenci durmaktadır. Öğrenci, arabanın hareket yönünün tersine, yere göre {u} m/s süratle yatay olarak atlıyor. Araba, rayda duran ve kütlesi bilinmeyen başka bir arabaya çarpıp kenetleniyor; birlikte {v:2} m/s süratle hareket ediyorlar. Duran arabanın kütlesi kaç kg'dır?",
          "A student of mass {m} kg stands in a lab cart of mass {M} kg moving at {v0} m/s on a frictionless track. The student jumps horizontally, opposite to the direction of motion, at {u} m/s relative to the ground. The cart then hits another cart of unknown mass standing on the track and couples to it; together they move at {v:2} m/s. What is the mass of the cart that was standing still, in kg?",
          "Ein Schüler von {m} kg steht auf einem Laborwagen der Masse {M} kg, der mit {v0} m/s reibungsfrei fährt. Der Schüler springt entgegen der Fahrtrichtung waagerecht mit {u} m/s relativ zum Boden ab. Der Wagen stößt dann auf einen ruhenden Wagen unbekannter Masse und kuppelt an; gemeinsam fahren sie mit {v:2} m/s weiter. Welche Masse hat der ruhende Wagen in kg?",
        ),
        steps: {
          tr: ["Atlamada: υ<sub>1</sub> = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s; wagon momentumu {M} · {v1:2} = {p} kg·m/s olur.", "Kenetlenmede: {p} = ({M} + M<sub>2</sub>) · {v:2} → M<sub>2</sub> = {p} / {v:2} − {M} = {M2} kg."],
          en: ["In the jump: υ<sub>1</sub> = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s; the cart's momentum is {M} · {v1:2} = {p} kg·m/s.", "Coupling: {p} = ({M} + M<sub>2</sub>) · {v:2} → M<sub>2</sub> = {p} / {v:2} − {M} = {M2} kg."],
          de: ["Beim Absprung: υ<sub>1</sub> = ({=(M+m)*v0} + {=m*u}) / {M} = {v1:2} m/s; der Impuls des Wagens beträgt {M} · {v1:2} = {p} kg·m/s.", "Kuppeln: {p} = ({M} + M<sub>2</sub>) · {v:2} → M<sub>2</sub> = {p} / {v:2} − {M} = {M2} kg."],
        },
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
      {}, // 1: yayla ayrılan arabalar (ana şablon)
      { // 2: hava rayı — toplam momentum, depolanan enerji, L'nin momentumu
        vars: { mK: { values: [1, 2, 3, 4, 5, 6] }, mL: { values: [1, 2, 3, 4, 5, 6] }, vK: { values: [1, 2, 3, 4, 5, 6] }, vL: "mK * vK / mL", vLw: "mL * vK / mK", EK: "0.5 * mK * vK * vK", EL: "0.5 * mL * vL * vL", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["mK != mL", exact("vL", 2), exact("vLw", 2), "vL <= 12", "vLw <= 12", exact("EK + EL", 2), exact("EK", 2), exact("EL", 2)],
        lures: [["1 - s1", "s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
        statements: [
          { text: T("Yay açılırken iki arabadan oluşan sistemin toplam momentumu {if:s1|sıfırdır|{=mK*vK} kg·m/s'dir}.", "While the spring expands the total momentum of the two carts is {if:s1|zero|{=mK*vK} kg·m/s}.", "Während sich die Feder entspannt, ist der Gesamtimpuls der beiden Wagen {if:s1|null|{=mK*vK} kg·m/s}."),
            truth: "s1" },
          { text: T("Yayda depolanan esneklik enerjisi {if:s2|{=EK+EL} J|{=EK} J}'dür.", "The elastic energy stored in the spring is {if:s2|{=EK+EL} J|{=EK} J}.", "Die in der Feder gespeicherte Spannenergie beträgt {if:s2|{=EK+EL} J|{=EK} J}."),
            truth: "s2" },
          { text: T("L arabasının momentumunun büyüklüğü {if:s3|{=mK*vK}|{=mL*vK}} kg·m/s'dir.", "The magnitude of cart L's momentum is {if:s3|{=mK*vK}|{=mL*vK}} kg·m/s.", "Der Betrag des Impulses von Wagen L beträgt {if:s3|{=mK*vK}|{=mL*vK}} kg·m/s."),
            truth: "s3" },
        ],
        text: T(
          "Hava rayında, sürtünmesiz biçimde, {mK} kg kütleli K ve {mL} kg kütleli L kızakları arasında sıkıştırılmış bir yayla durmaktadır. Kızaklar bir mandalla tutuluyor; mandal çekilince yay açılıyor ve K kızağı yaydan ayrıldıktan sonra {vK} m/s süratle sola gidiyor. Yay hafiftir. Buna göre,",
          "On a frictionless air track sleds K ({mK} kg) and L ({mL} kg) rest with a compressed spring between them, held by a catch. When the catch is released the spring expands and, after leaving the spring, K moves left at {vK} m/s. The spring is light. Therefore,",
          "Auf einer reibungsfreien Luftkissenbahn ruhen die Gleiter K ({mK} kg) und L ({mL} kg) mit einer dazwischen gespannten Feder, von einer Sperre gehalten. Nach dem Lösen der Sperre entspannt sich die Feder, und K fährt nach dem Verlassen der Feder mit {vK} m/s nach links. Die Feder ist leicht. Damit gilt:",
        ),
      },
      { // 3: buz pisti — kinetik enerjiler
        vars: { mK: { values: [1, 2, 3, 4, 5, 6] }, mL: { values: [1, 2, 3, 4, 5, 6] }, vK: { values: [1, 2, 3, 4, 5, 6] }, vL: "mK * vK / mL", vLw: "mL * vK / mK", EK: "0.5 * mK * vK * vK", EL: "0.5 * mL * vL * vL", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["mK != mL", exact("vL", 2), exact("vLw", 2), "vL <= 12", "vLw <= 12", exact("EK", 2), exact("EL", 2), "0.5 * mL * vK * vK == round(100 * 0.5 * mL * vK * vK) / 100"],
        lures: [["1 - s1", "s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
        statements: [
          { text: T("K yük arabasının kinetik enerjisi {if:s1|{=EK} J|{=2*EK} J}'dür.", "The kinetic energy of freight car K is {if:s1|{=EK} J|{=2*EK} J}.", "Die kinetische Energie des Güterwagens K beträgt {if:s1|{=EK} J|{=2*EK} J}."),
            truth: "s1" },
          { text: T("L yük arabasının kinetik enerjisi {if:s2|{=EL} J|{=0.5*mL*vK*vK} J}'dür.", "The kinetic energy of freight car L is {if:s2|{=EL} J|{=0.5*mL*vK*vK} J}.", "Die kinetische Energie des Güterwagens L beträgt {if:s2|{=EL} J|{=0.5*mL*vK*vK} J}."),
            truth: "s2" },
          { text: T("İki arabanın kinetik enerjileri toplamı, yalnız K'nin kinetik enerjisinden {if:s3|büyüktür|küçüktür}.", "The sum of the kinetic energies of the two cars is {if:s3|greater|smaller} than the kinetic energy of K alone.", "Die Summe der kinetischen Energien beider Wagen ist {if:s3|größer|kleiner} als die kinetische Energie von K allein."),
            truth: "s3" },
        ],
        text: T(
          "Buz pistinde, sürtünmesiz sayılabilecek bir yüzeyde, {mK} kg kütleli K ve {mL} kg kütleli L yük arabaları bir telle bağlanmış, aralarında sıkıştırılmış hafif bir yay bulunmaktadır. Tel kesilince yay arabaları iter; yaydan ayrılınca K arabası {vK} m/s süratle sola gider. Buna göre aşağıdaki yargılardan hangileri doğrudur?",
          "On an ice rink, on a surface that can be treated as frictionless, freight cars K ({mK} kg) and L ({mL} kg) are tied together by a wire with a light compressed spring between them. When the wire is cut the spring pushes the cars apart; after leaving the spring, K moves left at {vK} m/s. Which of the following statements are correct?",
          "Auf einer Eisfläche, die als reibungsfrei gelten kann, sind die Güterwagen K ({mK} kg) und L ({mL} kg) durch einen Draht verbunden, dazwischen sitzt eine leichte gespannte Feder. Wird der Draht durchtrennt, stößt die Feder die Wagen auseinander; nach dem Verlassen der Feder fährt K mit {vK} m/s nach links. Welche der folgenden Aussagen sind richtig?",
        ),
      },
      { // 4: laboratuvar rayı — itme, kütle merkezi, süratlerin oranı
        vars: { mK: { values: [1, 2, 3, 4, 5, 6] }, mL: { values: [1, 2, 3, 4, 5, 6] }, vK: { values: [1, 2, 3, 4, 5, 6] }, vL: "mK * vK / mL", vLw: "mL * vK / mK", EK: "0.5 * mK * vK * vK", EL: "0.5 * mL * vL * vL", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["mK != mL", exact("vL", 2), exact("vLw", 2), "vL <= 12", "vLw <= 12"],
        lures: [["1 - s1", "s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
        statements: [
          { text: T("Yayın K arabasına uyguladığı itmenin büyüklüğü {if:s1|{=mK*vK}|{=mK*vK/2}} N·s'dir.", "The magnitude of the impulse the spring gives to cart K is {if:s1|{=mK*vK}|{=mK*vK/2}} N·s.", "Der Betrag des Kraftstoßes der Feder auf Wagen K beträgt {if:s1|{=mK*vK}|{=mK*vK/2}} N·s."),
            truth: "s1" },
          { text: T("Yay açılırken iki arabanın kütle merkezi {if:s2|hareketsiz kalır|K'nin gittiği yönde ilerler}.", "While the spring expands the centre of mass of the two carts {if:s2|stays at rest|moves in the direction of K}.", "Während sich die Feder entspannt, {if:s2|bleibt der Schwerpunkt der beiden Wagen in Ruhe|bewegt sich der Schwerpunkt in Richtung von K}."),
            truth: "s2" },
          { text: T("L arabasının süratinin K'ninkine oranı {if:s3|{mK}/{mL}|{mL}/{mK}}'dir.", "The ratio of the speed of cart L to that of cart K is {if:s3|{mK}/{mL}|{mL}/{mK}}.", "Das Verhältnis der Geschwindigkeit von Wagen L zu der von Wagen K beträgt {if:s3|{mK}/{mL}|{mL}/{mK}}."),
            truth: "s3" },
        ],
        text: T(
          "Sürtünmesiz yatay bir laboratuvar rayında, bir mandalla sıkıştırılmış hafif bir yayın iki ucuna dayanan {mK} kg kütleli K ve {mL} kg kütleli L arabaları durmaktadır. Mandal açılınca yay arabaları ayırır ve K arabası yaydan çıktıktan sonra sola {vK} m/s süratle gider. Bu durumda,",
          "On a frictionless horizontal laboratory track carts K ({mK} kg) and L ({mL} kg) rest against the two ends of a light spring compressed by a catch. When the catch is opened the spring separates the carts and K leaves it moving left at {vK} m/s. In this situation,",
          "Auf einer reibungsfreien waagerechten Laborbahn ruhen die Wagen K ({mK} kg) und L ({mL} kg) an den beiden Enden einer leichten Feder, die durch eine Sperre gespannt ist. Öffnet man die Sperre, trennt die Feder die Wagen, und K fährt nach dem Verlassen der Feder mit {vK} m/s nach links. In dieser Situation gilt:",
        ),
      },
      { // 5: masa — göreli sürat, etki–tepki, hız oranı
        vars: { mK: { values: [1, 2, 3, 4, 5, 6] }, mL: { values: [1, 2, 3, 4, 5, 6] }, vK: { values: [1, 2, 3, 4, 5, 6] }, vL: "mK * vK / mL", vLw: "mL * vK / mK", EK: "0.5 * mK * vK * vK", EL: "0.5 * mL * vL * vL", s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["mK != mL", exact("vL", 2), exact("vLw", 2), "vL <= 12", "vLw <= 12", "abs(vL - vK) > 0.001"],
        lures: [["1 - s1", "s2", "s3"], ["s1", "1 - s2", "1 - s3"]],
        statements: [
          { text: T("İki araba birbirinden {if:s1|{=vK+vL}|{=abs(vL-vK)}} m/s'lik bağıl süratle uzaklaşır.", "The two cars move apart with a relative speed of {if:s1|{=vK+vL}|{=abs(vL-vK)}} m/s.", "Die beiden Wagen entfernen sich mit einer Relativgeschwindigkeit von {if:s1|{=vK+vL}|{=abs(vL-vK)}} m/s voneinander."),
            truth: "s1" },
          { text: T("Yay, arabaların her birine {if:s2|aynı büyüklükte|farklı büyüklükte} bir kuvvet uygular.", "The spring exerts a force of {if:s2|the same|a different} magnitude on each of the cars.", "Die Feder übt auf jeden der Wagen eine Kraft {if:s2|gleichen|unterschiedlichen} Betrags aus."),
            truth: "s2" },
          { text: T("Kütlesi {if:s3|daha küçük olan|daha büyük olan} araba daha büyük süratle gider.", "The car with the {if:s3|smaller|larger} mass moves with the greater speed.", "Der Wagen mit der {if:s3|kleineren|größeren} Masse fährt mit der größeren Geschwindigkeit."),
            truth: "s3" },
        ],
        text: T(
          "Sürtünmesiz yatay bir masada, ipliğe bağlanmış ve arası sıkıştırılmış hafif bir yayla ayrılan {mK} kg kütleli K ve {mL} kg kütleli L oyuncak arabaları durmaktadır. İplik yakılınca arabalar ayrılıyor ve yaydan ayrıldıktan sonra K arabası {vK} m/s süratle sola gidiyor. Buna göre,",
          "On a frictionless horizontal table toy cars K ({mK} kg) and L ({mL} kg) rest tied by a thread with a light compressed spring between them. When the thread is burnt the cars separate and, after leaving the spring, K moves left at {vK} m/s. Therefore,",
          "Auf einem reibungsfreien waagerechten Tisch ruhen die Spielzeugautos K ({mK} kg) und L ({mL} kg), durch einen Faden zusammengehalten, mit einer leichten gespannten Feder dazwischen. Wird der Faden verbrannt, trennen sich die Autos, und K fährt nach dem Verlassen der Feder mit {vK} m/s nach links. Damit gilt:",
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
          "Oyun parkındaki sert zemine üç top, K, L ve M, düşey olarak çarpıyor; kütle, çarpma sürati ve geri sekme sürati tabloda verilmiştir (sekme sürati 0 ise top zemine yapışmıştır). Zemin her topa bir itme uyguluyor. Bu itmelerin büyüklükleri I<sub>K</sub>, I<sub>L</sub> ve I<sub>M</sub> nasıl sıralanır? (Çarpışma anında ağırlık ihmal edilir.)",
          "Three balls K, L and M strike the hard playground surface vertically; mass, impact speed and rebound speed are in the table (rebound speed 0 means the ball sticks). The ground gives each ball an impulse. How do the magnitudes I<sub>K</sub>, I<sub>L</sub> and I<sub>M</sub> of these impulses compare? (Weight during the collision is neglected.)",
          "Drei Bälle K, L und M prallen senkrecht auf den harten Spielplatzboden; Masse, Aufprall- und Rückprallgeschwindigkeit stehen in der Tabelle (Rückprall 0 heißt: der Ball bleibt haften). Der Boden übt auf jeden Ball einen Kraftstoß aus. Wie verhalten sich die Beträge I<sub>K</sub>, I<sub>L</sub> und I<sub>M</sub> dieser Kraftstöße? (Das Gewicht beim Stoß wird vernachlässigt.)",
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
    // Kurgular: aynı model (F_ort = Δp/Δt); farklı bilinen/istenen (kuvvetten hıza, ivme ve g katı, enerji ve yol, kuvvet sınırı ve gereken süre). Son iki madde (seçim, açıklama) ortak.
    scenarios: [
      {}, // 1: otomobil çarpışma testi (ana şablon)
      { // 2: elektrikli otomobil, beton duvar — ortalama kuvvetten başlayıp hıza
        vars: { m: { values: [50, 60, 70, 75, 80] }, v: { values: [10, 12, 15, 16, 20] }, t2: { values: [0.1, 0.12, 0.15, 0.2, 0.25] }, t1: { values: [0.01, 0.012, 0.015, 0.02] }, p: "m * v", F2: "p / t2", F1: "p / t1", n: "t2 / t1", d2: "v * t2 / 2", d1: "v * t1 / 2", a2: "v / t2", a1: "v / t1", g2: "a2 / 10", E: "0.5 * m * v * v" },
        where: [exact("F2", 0), exact("F1", 0), exact("n", 1), exact("d2", 2), exact("a2", 1)],
        text: T("Bir elektrikli otomobil çarpışma testinde beton duvara çarpıp duruyor. Sürücü koltuğundaki {m} kg kütleli manken, emniyet kemeri ve hava yastığıyla {t2} s içinde durdurulurken ona ortalama {F2} N kuvvet etki ediyor. Manken çarpışmadan önce otomobille aynı süratle gidiyordu. Aşağıdaki soruları cevaplayınız.", "An electric car is crash-tested against a concrete wall and stops. The {m} kg dummy in the driver's seat is stopped within {t2} s by the belt and airbag with an average force of {F2} N. Before the crash the dummy moved with the same speed as the car. Answer the following questions.", "Ein Elektroauto wird im Crashtest gegen eine Betonwand gefahren und bleibt stehen. Der Dummy ({m} kg) auf dem Fahrersitz wird von Gurt und Airbag innerhalb von {t2} s mit einer mittleren Kraft von {F2} N abgebremst. Vor dem Aufprall bewegte er sich so schnell wie das Auto. Beantworte die folgenden Fragen."),
        parts: [
          { answer: "p", decimals: 0, unit: "kg·m/s",
            text: T("Mankenin momentumundaki değişimin büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the dummy's momentum, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung des Dummys in kg·m/s?"),
            partial: [{ points: 1, text: T("İtme–momentum ilişkisini F·Δt = Δp olarak yazar.", "Writes the impulse–momentum relation F·Δt = Δp.", "Schreibt den Zusammenhang F·Δt = Δp.") }],
            solution: T("F·Δt = Δp → Δp = {F2} · {t2} = {p} kg·m/s", "F·Δt = Δp → Δp = {F2} · {t2} = {p} kg·m/s", "F·Δt = Δp → Δp = {F2} · {t2} = {p} kg·m/s") },
          { answer: "v", decimals: 0, unit: "m/s",
            text: T("Otomobilin çarpışmadan önceki sürati kaç m/s'dir?", "What was the speed of the car before the crash, in m/s?", "Wie schnell war das Auto vor dem Aufprall in m/s?"),
            solution: T("Δp = m·υ → υ = {p} / {m} = {v} m/s", "Δp = m·υ → υ = {p} / {m} = {v} m/s", "Δp = m·υ → υ = {p} / {m} = {v} m/s") },
          { answer: "d2", decimals: 2, unit: "m",
            text: T("Manken durana kadar ortalama süratle ne kadar yol alır (kaç m)?", "How far does the dummy travel while stopping, taking the average speed, in m?", "Welche Strecke legt der Dummy beim Abbremsen mit der mittleren Geschwindigkeit zurück, in m?"),
            solution: T("Ortalama sürat {v} / 2 m/s olduğundan yol = ({v} / 2) · {t2} = {d2:2} m", "The average speed is {v} / 2 m/s, so the distance = ({v} / 2) · {t2} = {d2:2} m", "Die mittlere Geschwindigkeit beträgt {v} / 2 m/s, also Strecke = ({v} / 2) · {t2} = {d2:2} m") },
          { answer: "a2", decimals: 1, unit: "m/s²",
            text: T("Mankenin ortalama ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the dummy's average acceleration, in m/s²?", "Wie groß ist der Betrag der mittleren Beschleunigung des Dummys in m/s²?"),
            solution: T("a = Δυ / Δt = {v} / {t2} = {a2:1} m/s²", "a = Δυ / Δt = {v} / {t2} = {a2:1} m/s²", "a = Δυ / Δt = {v} / {t2} = {a2:1} m/s²") },
          {},
          {},
        ],
      },
      { // 3: üretici test pisti — ivme ve g katı
        vars: { m: { values: [50, 60, 70, 75, 80] }, v: { values: [10, 12, 15, 16, 20] }, t2: { values: [0.1, 0.12, 0.15, 0.2, 0.25] }, t1: { values: [0.01, 0.012, 0.015, 0.02] }, p: "m * v", F2: "p / t2", F1: "p / t1", n: "t2 / t1", d2: "v * t2 / 2", d1: "v * t1 / 2", a2: "v / t2", a1: "v / t1", g2: "a2 / 10", E: "0.5 * m * v * v" },
        where: [exact("F2", 0), exact("F1", 0), exact("n", 1), exact("a2", 1), exact("a1", 1), exact("g2", 2)],
        text: T("Bir otomobil üreticisinin test pistinde {v} m/s süratle giden otomobil, ezilen bir bariyere çarpıp duruyor. Sürücü koltuğundaki {m} kg kütleli mankenin hava yastığıyla durma süresi {t2} s, hava yastığı olmasaydı {t1} s olacaktı. İvmeler g = 10 m/s² ile karşılaştırılacaktır. Aşağıdaki soruları cevaplayınız.", "On a manufacturer's test track a car moving at {v} m/s hits a crushable barrier and stops. The {m} kg dummy in the driver's seat stops in {t2} s with the airbag and would have stopped in {t1} s without it. The accelerations are to be compared with g = 10 m/s². Answer the following questions.", "Auf der Teststrecke eines Herstellers prallt ein Auto mit {v} m/s gegen eine Knautschbarriere und bleibt stehen. Der Dummy ({m} kg) auf dem Fahrersitz kommt mit Airbag in {t2} s zum Stehen, ohne Airbag wären es {t1} s gewesen. Die Beschleunigungen sollen mit g = 10 m/s² verglichen werden. Beantworte die folgenden Fragen."),
        parts: [
          { answer: "a2", decimals: 1, unit: "m/s²",
            text: T("Hava yastığı varken mankenin ortalama ivmesinin büyüklüğü kaç m/s²'dir?", "With the airbag, what is the magnitude of the dummy's average acceleration, in m/s²?", "Wie groß ist der Betrag der mittleren Beschleunigung des Dummys mit Airbag in m/s²?"),
            solution: T("a = Δυ / Δt = {v} / {t2} = {a2:1} m/s²", "a = Δυ / Δt = {v} / {t2} = {a2:1} m/s²", "a = Δυ / Δt = {v} / {t2} = {a2:1} m/s²") },
          { answer: "a1", decimals: 1, unit: "m/s²",
            text: T("Hava yastığı olmasaydı ortalama ivmenin büyüklüğü kaç m/s² olurdu?", "Without the airbag, what would the magnitude of the average acceleration be, in m/s²?", "Wie groß wäre der Betrag der mittleren Beschleunigung ohne Airbag in m/s²?"),
            solution: T("a = {v} / {t1} = {a1:1} m/s²", "a = {v} / {t1} = {a1:1} m/s²", "a = {v} / {t1} = {a1:1} m/s²") },
          { answer: "g2", decimals: 2, unit: "",
            text: T("Hava yastığıyla ortalama ivme, yer çekimi ivmesinin (g = 10 m/s²) kaç katıdır?", "With the airbag, the average acceleration is how many times g = 10 m/s²?", "Das Wievielfache von g = 10 m/s² ist die mittlere Beschleunigung mit Airbag?"),
            solution: T("{a2:1} / 10 = {g2:2} katı", "{a2:1} / 10 = {g2:2} times g", "{a2:1} / 10 = {g2:2}-faches von g") },
          { answer: "n", decimals: 1, unit: "",
            text: T("Hava yastığı ivmeyi kaç kat azaltır?", "By what factor does the airbag reduce the acceleration?", "Um welchen Faktor verringert der Airbag die Beschleunigung?"),
            solution: T("{a1:1} / {a2:1} = {t2} / {t1} = {n}", "{a1:1} / {a2:1} = {t2} / {t1} = {n}", "{a1:1} / {a2:1} = {t2} / {t1} = {n}") },
          {},
          {},
        ],
      },
      { // 4: tüketici test kuruluşu — enerji ve yol
        vars: { m: { values: [50, 60, 70, 75, 80] }, v: { values: [10, 12, 15, 16, 20] }, t2: { values: [0.1, 0.12, 0.15, 0.2, 0.25] }, t1: { values: [0.01, 0.012, 0.015, 0.02] }, p: "m * v", F2: "p / t2", F1: "p / t1", n: "t2 / t1", d2: "v * t2 / 2", d1: "v * t1 / 2", a2: "v / t2", a1: "v / t1", g2: "a2 / 10", E: "0.5 * m * v * v" },
        where: [exact("F2", 0), exact("F1", 0), exact("n", 1), exact("d2", 2), exact("d1", 2), exact("E", 0)],
        text: T("Bir tüketici test kuruluşunda {v} m/s süratle giden otomobil, sabit çelik bariyere çarpıp duruyor. Sürücü koltuğundaki {m} kg kütleli manken hava yastığıyla {t2} s, hava yastığı olmasaydı {t1} s içinde duruyor. Durma sırasında sürat düzgün azalmaktadır. Aşağıdaki soruları cevaplayınız.", "At a consumer test organisation a car moving at {v} m/s hits a fixed steel barrier and stops. The {m} kg dummy in the driver's seat stops in {t2} s with the airbag and in {t1} s without it. During stopping the speed decreases uniformly. Answer the following questions.", "Bei einer Verbraucherschutz-Prüfstelle prallt ein Auto mit {v} m/s gegen eine feste Stahlbarriere und bleibt stehen. Der Dummy ({m} kg) auf dem Fahrersitz kommt mit Airbag in {t2} s, ohne Airbag in {t1} s zum Stehen. Beim Abbremsen nimmt die Geschwindigkeit gleichmäßig ab. Beantworte die folgenden Fragen."),
        parts: [
          { answer: "E", decimals: 0, unit: "J",
            text: T("Mankenin çarpışmadan önceki kinetik enerjisi kaç J'dür?", "What was the dummy's kinetic energy before the crash, in J?", "Wie groß war die kinetische Energie des Dummys vor dem Aufprall in J?"),
            solution: T("K = ½ · m · υ² = ½ · {m} · {v}² = {E} J", "K = ½ · m · υ² = ½ · {m} · {v}² = {E} J", "K = ½ · m · υ² = ½ · {m} · {v}² = {E} J") },
          { answer: "d2", decimals: 2, unit: "m",
            text: T("Hava yastığıyla manken durana kadar kaç m yol alır?", "With the airbag, how far does the dummy travel before stopping, in m?", "Welche Strecke legt der Dummy mit Airbag bis zum Stillstand zurück, in m?"),
            solution: T("Düzgün yavaşlayan harekette ortalama sürat {v} / 2: yol = ({v} / 2) · {t2} = {d2:2} m", "For uniform deceleration the average speed is {v} / 2: distance = ({v} / 2) · {t2} = {d2:2} m", "Bei gleichmäßiger Verzögerung ist die mittlere Geschwindigkeit {v} / 2: Strecke = ({v} / 2) · {t2} = {d2:2} m") },
          { answer: "d1", decimals: 2, unit: "m",
            text: T("Hava yastığı olmasaydı manken durana kadar kaç m yol alırdı?", "Without the airbag, how far would the dummy travel before stopping, in m?", "Welche Strecke hätte der Dummy ohne Airbag bis zum Stillstand zurückgelegt, in m?"),
            solution: T("yol = ({v} / 2) · {t1} = {d1:2} m", "distance = ({v} / 2) · {t1} = {d1:2} m", "Strecke = ({v} / 2) · {t1} = {d1:2} m") },
          { answer: "F2", decimals: 0, unit: "N",
            text: T("İş–enerji teoremini kullanarak hava yastığıyla mankene etki eden ortalama kuvveti kaç N bulursunuz?", "Using the work–energy theorem, what average force on the dummy do you find with the airbag, in N?", "Welche mittlere Kraft auf den Dummy ergibt sich mit Airbag nach dem Arbeits-Energie-Satz, in N?"),
            solution: T("F · d = K → F = {E} / {d2:2} = {F2} N (itme–momentumla bulunan değerle aynı)", "F · d = K → F = {E} / {d2:2} = {F2} N (the same as from impulse–momentum)", "F · d = K → F = {E} / {d2:2} = {F2} N (gleich wie nach Impuls–Kraftstoß)") },
          {},
          {},
        ],
      },
      { // 5: sürücü eğitim merkezi — kuvvet sınırı ve gereken süre
        vars: { m: { values: [50, 60, 70, 75, 80] }, v: { values: [10, 12, 15, 16, 20] }, t2: { values: [0.1, 0.12, 0.15, 0.2, 0.25] }, t1: { values: [0.01, 0.012, 0.015, 0.02] }, p: "m * v", F2: "p / t2", F1: "p / t1", n: "t2 / t1", d2: "v * t2 / 2", d1: "v * t1 / 2", a2: "v / t2", a1: "v / t1", g2: "a2 / 10", E: "0.5 * m * v * v", Fm: { values: [2500, 3000, 4000, 5000] }, tr: "p / Fm", rt: "tr / t1" },
        where: [exact("F2", 0), exact("F1", 0), exact("n", 1), exact("tr", 2), exact("rt", 1), "tr > t2 * 0.5"],
        text: T("Bir sürücü eğitim merkezinin gösteri testinde {v} m/s süratle giden otomobil beton blok bariyere çarpıp duruyor. Sürücü koltuğundaki {m} kg kütleli mankenin üzerindeki ortalama kuvvetin güvenlik sınırı olan {Fm} N'u aşmaması isteniyor. Hava yastığıyla manken {t2} s, hava yastığı olmadan {t1} s içinde durmaktadır. Aşağıdaki soruları cevaplayınız.", "In a demonstration at a driver-training centre a car moving at {v} m/s hits a concrete-block barrier and stops. The average force on the {m} kg dummy in the driver's seat is not to exceed the safety limit of {Fm} N. With the airbag the dummy stops in {t2} s, without it in {t1} s. Answer the following questions.", "Bei einer Vorführung in einem Fahrsicherheitszentrum prallt ein Auto mit {v} m/s gegen eine Betonblock-Barriere und bleibt stehen. Die mittlere Kraft auf den Dummy ({m} kg) auf dem Fahrersitz soll die Sicherheitsgrenze von {Fm} N nicht überschreiten. Mit Airbag kommt der Dummy in {t2} s zum Stehen, ohne Airbag in {t1} s. Beantworte die folgenden Fragen."),
        parts: [
          { answer: "p", decimals: 0, unit: "kg·m/s",
            text: T("Mankenin momentumundaki değişimin büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the change in the dummy's momentum, in kg·m/s?", "Wie groß ist der Betrag der Impulsänderung des Dummys in kg·m/s?"),
            solution: T("Δp = m·υ = {m} · {v} = {p} kg·m/s", "Δp = m·υ = {m} · {v} = {p} kg·m/s", "Δp = m·υ = {m} · {v} = {p} kg·m/s") },
          { answer: "tr", decimals: 2, unit: "s",
            text: T("Ortalama kuvvet {Fm} N'u aşmasın diye mankenin en az kaç s içinde durması gerekir?", "For the average force not to exceed {Fm} N, in at least how many seconds must the dummy stop?", "In mindestens wie vielen Sekunden muss der Dummy zum Stehen kommen, damit die mittlere Kraft {Fm} N nicht überschreitet?"),
            partial: [{ points: 1, text: T("İtme–momentum ilişkisini F·Δt = Δp olarak yazar.", "Writes the impulse–momentum relation F·Δt = Δp.", "Schreibt den Zusammenhang F·Δt = Δp.") }],
            solution: T("F·Δt = Δp → Δt = {p} / {Fm} = {tr:2} s", "F·Δt = Δp → Δt = {p} / {Fm} = {tr:2} s", "F·Δt = Δp → Δt = {p} / {Fm} = {tr:2} s") },
          { answer: "rt", decimals: 1, unit: "",
            text: T("Gereken en kısa durma süresi, hava yastığı olmadan geçen süreden kaç kat uzundur?", "The shortest allowed stopping time is how many times the stopping time without the airbag?", "Das Wievielfache der Bremszeit ohne Airbag ist die geforderte kürzeste Bremszeit?"),
            solution: T("{tr:2} / {t1} = {rt:1}", "{tr:2} / {t1} = {rt:1}", "{tr:2} / {t1} = {rt:1}") },
          { answer: "F2", decimals: 0, unit: "N",
            text: T("Hava yastığıyla ({t2} s) mankene etki eden ortalama kuvvet kaç N'dur?", "With the airbag ({t2} s), what is the average force on the dummy, in N?", "Wie groß ist die mittlere Kraft auf den Dummy mit Airbag ({t2} s) in N?"),
            solution: T("F = {p} / {t2} = {F2} N", "F = {p} / {t2} = {F2} N", "F = {p} / {t2} = {F2} N") },
          {},
          {},
        ],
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
