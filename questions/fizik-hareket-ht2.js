// FİZİK · hareket (9) — ht2 açık uçlu kalıpları (#165). Soru, metin ve şekiller bu proje için özgündür;
// cevaplar kodla hesaplanır, tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht2.js) yeniden hesaplar.
//   ht2-xt-grafik     : konum-zaman grafiğinden hız, yer değiştirme, ortalama sürat (hareket, bekleme, hareket)
//   ht2-bagil-yol     : ortam hareketliyken (yürüyen yol, akıntı…) yere göre hız ve süre
//   ht2-tablo-iki-arac: iki aracın konum-zaman tablosundan hızlar, sonraki bir andaki uzaklık
//   ht2-cember-tur    : sabit süratle çember üzerinde yol, tur sayısı, yer değiştirme, ortalama hız
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const P5 = { values: [1, 2, 3, 4, 5] };
  const pk = (...a) => "pick(p, " + a.join(", ") + ")";

  // ======================= xt-grafik =======================
  // x0 başlangıç konumu; 1. bölüm: s1·v1, t1 süre; bekleme tw; 3. bölüm: s3·v3, t3d süre
  function xtFig(f, v, o) {
    const s = f.svg(340, 190);
    const t3 = v.t1 + v.tw + v.t3d, ymx = Math.max(v.x0, v.x1, v.x3) * 1.1;
    const yt = [...new Set([v.x0, v.x1, v.x3])];
    s.add(f.graph({ x: 56, y: 26, w: 200, h: 130, xmax: t3, ymax: ymx, xticks: [v.t1, v.t1 + v.tw, t3], yticks: yt, fx: f.n, fy: f.n,
      xLabel: FC(f, o.t[0], o.t[1], o.t[2]), yLabel: FC(f, o.x[0], o.x[1], o.x[2]), xLabelDx: 26,
      pts: [[0, v.x0], [v.t1, v.x1], [v.t1 + v.tw, v.x1], [t3, v.x3]] }));
    s.add(f.text(170, 182, FC(f, o.ad[0], o.ad[1], o.ad[2]), { cls: "mut" }));
    return s;
  }
  const vx = (s1, s3, x0, v1, t1, tw, v3, t3d) => ({ p: P5, x0, v1: pk(...v1), t1: pk(...t1), tw: pk(...tw), v3: pk(...v3), t3d: pk(...t3d),
    x1: s1 > 0 ? "x0 + v1 * t1" : "x0 - v1 * t1", x3: s3 > 0 ? "x1 + v3 * t3d" : "x1 - v3 * t3d",
    t2: "t1 + tw", t3: "t1 + tw + t3d", Y: "v1 * t1 + v3 * t3d", D: "abs(x3 - x0)", vo: "Y / t3" });
  const UV = chain(["m/s", "m/s", "km/h", "m/s", "m/s"]), UX = chain(["m", "m", "km", "m", "m"]);
  const UT = [chain(["s", "s", "saat", "s", "s"]), chain(["s", "s", "h", "s", "s"]), chain(["s", "s", "Std.", "s", "s"])];
  QB.add({
    id: "yazili-hareket-konum-zaman-grafik-yer-degistirme", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "ht2-xt-grafik", type: "yazili", outcome: "FİZ.9.2.6",
    parts: [
      { kind: "number", points: 2, unit: "", answer: "v1", decimals: 1,
        partial: [{ points: 1, text: L3("Grafikten ilk bölümün başlangıç ve bitiş konumlarını okur.", "Reads the start and end positions of the first section from the graph.", "Liest Anfangs- und Endposition des ersten Abschnitts aus dem Diagramm.") }],
        text: L3(`Hareketin ilk bölümünde (0 – {t1} ${UT[0]}) hızın büyüklüğü kaç ${UV}'dir?`, `What is the magnitude of the velocity in the first section (0 – {t1} ${UT[1]}), in ${UV}?`, `Wie groß ist der Betrag der Geschwindigkeit im ersten Abschnitt (0 – {t1} ${UT[2]}), in ${UV}?`),
        solution: L3("Hız = konum değişimi / süre. Grafikten konum {x0} değerinden {x1} değerine değişiyor: |{x1} − {x0}| / {t1} = {v1}.", "Velocity = change of position / time. From the graph the position changes from {x0} to {x1}: |{x1} − {x0}| / {t1} = {v1}.", "Geschwindigkeit = Ortsänderung / Zeit. Laut Diagramm ändert sich der Ort von {x0} auf {x1}: |{x1} − {x0}| / {t1} = {v1}.") },
      { kind: "number", points: 2, unit: "", answer: "v3", decimals: 1,
        text: L3(`Hareketin son bölümünde ({t2} ${UT[0]} – {t3} ${UT[0]}) hızın büyüklüğü kaç ${UV}'dir?`, `What is the magnitude of the velocity in the last section ({t2} ${UT[1]} – {t3} ${UT[1]}), in ${UV}?`, `Wie groß ist der Betrag der Geschwindigkeit im letzten Abschnitt ({t2} ${UT[2]} – {t3} ${UT[2]}), in ${UV}?`),
        solution: L3("Son bölümde konum {x1} değerinden {x3} değerine değişiyor: |{x3} − {x1}| / ({t3} − {t2}) = {v3}.", "In the last section the position changes from {x1} to {x3}: |{x3} − {x1}| / ({t3} − {t2}) = {v3}.", "Im letzten Abschnitt ändert sich der Ort von {x1} auf {x3}: |{x3} − {x1}| / ({t3} − {t2}) = {v3}.") },
      { kind: "number", points: 2, unit: "", answer: "D", decimals: 1,
        partial: [{ points: 1, text: L3("Yer değiştirmeyi ilk ve son konumun farkı olarak yazar.", "Writes the displacement as the difference of final and initial position.", "Schreibt die Verschiebung als Differenz von End- und Anfangsort.") }],
        text: L3(`Hareketin tamamında yer değiştirmenin büyüklüğü kaç ${UX}'dir?`, `What is the magnitude of the displacement over the whole motion, in ${UX}?`, `Wie groß ist der Betrag der Verschiebung über die gesamte Bewegung, in ${UX}?`),
        solution: L3("Yer değiştirme = son konum − ilk konum = |{x3} − {x0}| = {D}.", "Displacement = final position − initial position = |{x3} − {x0}| = {D}.", "Verschiebung = Endort − Anfangsort = |{x3} − {x0}| = {D}.") },
      { kind: "number", points: 3, unit: "", answer: "vo", decimals: 2,
        partial: [{ points: 1, text: L3("Toplam yolu iki hareketli bölümün yolları toplamı olarak bulur (beklerken yol 0).", "Finds the total distance as the sum of the two moving sections (zero while waiting).", "Bestimmt den Gesamtweg als Summe der beiden Bewegungsabschnitte (beim Warten null).") }, { points: 1, text: L3("Ortalama sürati toplam yol / toplam süre olarak yazar.", "Writes average speed as total distance / total time.", "Schreibt die Durchschnittsgeschwindigkeit als Gesamtweg / Gesamtzeit.") }],
        text: L3(`Hareketin tamamında ortalama sürat kaç ${UV}'dir?`, `What is the average speed over the whole motion, in ${UV}?`, `Wie groß ist die Durchschnittsgeschwindigkeit (Betrag) über die gesamte Bewegung, in ${UV}?`),
        solution: L3("1. adım (toplam yol): {v1} · {t1} + {v3} · ({t3} − {t2}) = {Y}; beklerken yol alınmaz. 2. adım: ortalama sürat = toplam yol / toplam süre = {Y} / {t3} = {vo}.", "Step 1 (total distance): {v1} · {t1} + {v3} · ({t3} − {t2}) = {Y}; no distance while waiting. Step 2: average speed = total distance / total time = {Y} / {t3} = {vo}.", "Schritt 1 (Gesamtweg): {v1} · {t1} + {v3} · ({t3} − {t2}) = {Y}; beim Warten kein Weg. Schritt 2: Durchschnittsgeschwindigkeit = Gesamtweg / Gesamtzeit = {Y} / {t3} = {vo}.") },
    ],
    scenarios: [
      { // k1 bisikletli, kırmızı ışıkta bekler, aynı yönde devam eder
        vars: vx(1, 1, { values: [0] }, [4, 5, 6, 5, 4], [40, 60, 50, 80, 60], [20, 30, 40, 20, 40], [3, 2, 4, 3, 5], [40, 60, 40, 60, 40]),
        figure: (v, f) => xtFig(f, v, { ad: ["bisikletli", "cyclist", "Radfahrer"], t: ["t (s)", "t (s)", "t (s)"], x: ["x (m)", "x (m)", "x (m)"] }),
        text: X((w) => w("Düz bir yolda giden bir bisikletlinin konum-zaman grafiği şekilde verilmiştir. Bisikletli bir kavşakta bekledikten sonra aynı yönde yoluna devam ediyor. Aşağıdaki soruları cevaplayınız.",
          "The position-time graph of a cyclist on a straight road is shown. After waiting at a junction the cyclist continues in the same direction. Answer the questions.",
          "Das Ort-Zeit-Diagramm eines Radfahrers auf einer geraden Straße ist dargestellt. Nach einer Wartezeit an einer Kreuzung fährt er in dieselbe Richtung weiter. Beantworte die Fragen.")),
      },
      { // k2 yaya: kardeşini bekler, sonra geri döner
        vars: vx(1, -1, { values: [0] }, [1.5, 2, 1.5, 2, 1.5], [40, 50, 60, 40, 50], [20, 30, 20, 30, 20], [1, 1.5, 1, 1, 1.5], [20, 20, 30, 40, 30]),
        figure: (v, f) => xtFig(f, v, { ad: ["okula giden öğrenci", "student walking to school", "Schüler auf dem Schulweg"], t: ["t (s)", "t (s)", "t (s)"], x: ["x (m)", "x (m)", "x (m)"] }),
        text: X((w) => w("Okula giden bir öğrencinin evinden olan uzaklığını gösteren konum-zaman grafiği şekilde verilmiştir. Öğrenci bir süre yürüyor, arkadaşını bekliyor ve sonra evine doğru geri dönüyor. Aşağıdaki soruları cevaplayınız.",
          "The position-time graph showing a student's distance from home is given. The student walks for a while, waits for a friend, and then walks back toward home. Answer the questions.",
          "Das Ort-Zeit-Diagramm zeigt den Abstand eines Schülers von zu Hause. Er geht ein Stück, wartet auf einen Freund und geht dann zurück in Richtung Zuhause. Beantworte die Fragen.")),
      },
      { // k3 depo robotu başlangıçtan uzakta, kapıya doğru iki parça
        vars: vx(-1, -1, pk(100, 120, 150, 120, 100), [2, 2, 3, 2, 2], [20, 30, 20, 20, 25], [10, 20, 10, 20, 10], [1, 2, 2, 1, 2], [20, 20, 30, 40, 20]),
        figure: (v, f) => xtFig(f, v, { ad: ["depo robotu", "warehouse robot", "Lagerroboter"], t: ["t (s)", "t (s)", "t (s)"], x: ["x (m)", "x (m)", "x (m)"] }),
        text: X((w) => w("Bir depoda, kapıdan olan uzaklığı x ile gösterilen bir taşıma robotunun konum-zaman grafiği verilmiştir. Robot kapıya doğru ilerliyor, bir rafın önünde duruyor ve kapıya doğru hareketine devam ediyor. Aşağıdaki soruları cevaplayınız.",
          "The position-time graph of a transport robot in a warehouse is given, with x its distance from the door. The robot moves toward the door, stops at a shelf and continues toward the door. Answer the questions.",
          "Das Ort-Zeit-Diagramm eines Transportroboters in einem Lager ist gegeben, x ist sein Abstand zur Tür. Der Roboter fährt auf die Tür zu, hält an einem Regal und fährt weiter auf die Tür zu. Beantworte die Fragen.")),
      },
      { // k4 banliyö treni, km ve saat
        vars: vx(1, 1, pk(10, 20, 30, 10, 20), [60, 40, 80, 40, 60], [0.5, 1, 0.5, 1.5, 1], [0.25, 0.5, 0.5, 0.5, 0.25], [80, 60, 60, 80, 40], [0.5, 1, 0.5, 1, 1.5]),
        figure: (v, f) => xtFig(f, v, { ad: ["banliyö treni", "commuter train", "Vorortzug"], t: ["t (saat)", "t (h)", "t (Std.)"], x: ["x (km)", "x (km)", "x (km)"] }),
        text: X((w) => w("Bir banliyö treninin ilk duraktan olan uzaklığını gösteren konum-zaman grafiği verilmiştir (konum km, zaman saat cinsindendir). Tren bir istasyonda bekledikten sonra aynı yönde yoluna devam ediyor. Aşağıdaki soruları cevaplayınız.",
          "The position-time graph of a commuter train, showing its distance from the first stop, is given (position in km, time in hours). After waiting at a station the train continues in the same direction. Answer the questions.",
          "Das Ort-Zeit-Diagramm eines Vorortzugs mit dem Abstand von der ersten Haltestelle ist gegeben (Ort in km, Zeit in Stunden). Nach einem Halt im Bahnhof fährt der Zug in dieselbe Richtung weiter. Beantworte die Fragen.")),
      },
      { // k5 kayık: iskeleye yaklaşır, balık tutmak için bekler, iskeleden uzaklaşır
        vars: vx(-1, 1, pk(80, 100, 120, 90, 100), [2, 2, 3, 2, 1.5], [20, 30, 20, 25, 40], [30, 30, 40, 20, 30], [1.5, 2, 2, 2, 1.5], [20, 20, 20, 30, 20]),
        figure: (v, f) => xtFig(f, v, { ad: ["kayık", "boat", "Boot"], t: ["t (s)", "t (s)", "t (s)"], x: ["x (m)", "x (m)", "x (m)"] }),
        text: X((w) => w("Bir kayığın iskeleden olan uzaklığını gösteren konum-zaman grafiği verilmiştir. Kayık önce iskeleye yaklaşıyor, balık tutmak için duruyor, sonra iskeleden uzaklaşıyor. Aşağıdaki soruları cevaplayınız.",
          "The position-time graph of a boat, showing its distance from the pier, is given. The boat first approaches the pier, stops to fish, then moves away from the pier. Answer the questions.",
          "Das Ort-Zeit-Diagramm eines Boots mit dem Abstand vom Steg ist gegeben. Das Boot nähert sich zuerst dem Steg, hält zum Angeln an und entfernt sich dann vom Steg. Beantworte die Fragen.")),
      },
    ],
  });

  // ======================= bagil-yol =======================
  // Ortam (yürüyen yol, akıntı, bant) u hızıyla gider; cisim ortama göre v hızında. İleri: v + u, ters: v − u; yol uzunluğu yere göre L.
  const okSag = (f, s, x1, x2, y, et, cls) => s.add(f.arrow(x1, y, x2, y, cls || "ln"), f.text((x1 + x2) / 2, y - 10, et, { cls: "mut", halo: true }));
  function bagilFig(f, v, o) {
    const s = f.svg(340, 170);
    o.ciz(s, f, v);
    return s;
  }
  const bv = (u, vv, L) => ({ p: P5, u: pk(...u), v: pk(...vv), L: pk(...L), v1: "v + u", v2: "v - u", t1: "L / v1", t2: "L / v2" });
  QB.add({
    id: "yazili-hareket-hareketli-ortam-yere-gore-hiz", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "ht2-bagil-yol", type: "yazili", outcome: "FİZ.9.2.6",
    parts: [
      { kind: "number", points: 2, unit: "m/s", answer: "v1", decimals: 1,
        partial: [{ points: 1, text: L3("Aynı yönde hızların toplandığını yazar.", "Writes that velocities add when in the same direction.", "Schreibt, dass sich Geschwindigkeiten gleicher Richtung addieren.") }],
        text: K5(["Kişi yürüyen yolun yönünde yürürse yere göre hızı kaç m/s olur?", "Tekne akıntı yönünde giderse yere (kıyıya) göre hızı kaç m/s olur?", "Kişi merdiven yukarı çıkarken merdivenin yönünde yürürse yere göre hızı kaç m/s olur?", "Yüzücü akıntı yönünde yüzerse kıyıya göre hızı kaç m/s olur?", "Robot bandın hareket yönünde giderse yere göre hızı kaç m/s olur?"],
          ["If the person walks in the direction of the moving walkway, what is the velocity relative to the ground, in m/s?", "If the boat goes with the current, what is its velocity relative to the shore, in m/s?", "If the person walks up in the direction of the escalator's motion, what is the velocity relative to the ground, in m/s?", "If the swimmer swims with the current, what is the velocity relative to the bank, in m/s?", "If the robot moves in the direction of the belt, what is its velocity relative to the ground, in m/s?"],
          ["Wie groß ist die Geschwindigkeit relativ zum Boden in m/s, wenn die Person in Laufrichtung des Laufbands geht?", "Wie groß ist die Geschwindigkeit des Boots relativ zum Ufer in m/s, wenn es mit der Strömung fährt?", "Wie groß ist die Geschwindigkeit relativ zum Boden in m/s, wenn die Person in Bewegungsrichtung der Rolltreppe nach oben geht?", "Wie groß ist die Geschwindigkeit des Schwimmers relativ zum Ufer in m/s, wenn er mit der Strömung schwimmt?", "Wie groß ist die Geschwindigkeit des Roboters relativ zum Boden in m/s, wenn er in Bandrichtung fährt?"]),
        solution: L3("Aynı yönde hızlar toplanır: {v} + {u} = {v1} m/s.", "In the same direction the velocities add: {v} + {u} = {v1} m/s.", "In gleicher Richtung addieren sich die Geschwindigkeiten: {v} + {u} = {v1} m/s.") },
      { kind: "number", points: 2, unit: "m/s", answer: "v2", decimals: 1,
        text: K5(["Kişi yürüyen yolun tersi yönünde yürürse yere göre hızının büyüklüğü kaç m/s olur?", "Tekne akıntıya karşı giderse kıyıya göre hızının büyüklüğü kaç m/s olur?", "Kişi çalışan merdivende merdivenin hareketinin tersi yönünde yürürse yere göre hızının büyüklüğü kaç m/s olur?", "Yüzücü akıntıya karşı yüzerse kıyıya göre hızının büyüklüğü kaç m/s olur?", "Robot bandın hareketinin tersi yönünde giderse yere göre hızının büyüklüğü kaç m/s olur?"],
          ["If the person walks against the direction of the walkway, what is the magnitude of the velocity relative to the ground, in m/s?", "If the boat goes against the current, what is the magnitude of its velocity relative to the shore, in m/s?", "If the person walks against the direction of the escalator's motion, what is the magnitude of the velocity relative to the ground, in m/s?", "If the swimmer swims against the current, what is the magnitude of the velocity relative to the bank, in m/s?", "If the robot moves against the direction of the belt, what is the magnitude of its velocity relative to the ground, in m/s?"],
          ["Wie groß ist der Betrag der Geschwindigkeit relativ zum Boden in m/s, wenn die Person gegen die Laufrichtung des Laufbands geht?", "Wie groß ist der Betrag der Geschwindigkeit des Boots relativ zum Ufer in m/s, wenn es gegen die Strömung fährt?", "Wie groß ist der Betrag der Geschwindigkeit relativ zum Boden in m/s, wenn die Person gegen die Bewegungsrichtung der Rolltreppe geht?", "Wie groß ist der Betrag der Geschwindigkeit des Schwimmers relativ zum Ufer in m/s, wenn er gegen die Strömung schwimmt?", "Wie groß ist der Betrag der Geschwindigkeit des Roboters relativ zum Boden in m/s, wenn er gegen die Bandrichtung fährt?"]),
        solution: L3("Zıt yönde hızlar çıkarılır: {v} − {u} = {v2} m/s.", "In opposite directions the velocities subtract: {v} − {u} = {v2} m/s.", "In entgegengesetzter Richtung werden die Geschwindigkeiten subtrahiert: {v} − {u} = {v2} m/s.") },
      { kind: "number", points: 2, unit: "s", answer: "t1", decimals: 1,
        partial: [{ points: 1, text: L3("Süreyi yol / yere göre hız olarak yazar.", "Writes time as distance / velocity relative to the ground.", "Schreibt die Zeit als Weg / Geschwindigkeit relativ zum Boden.") }],
        text: L3("Aynı yönde giderken {L} m'lik yolu kaç saniyede alır?", "Moving in the same direction, how many seconds does it take to cover {L} m?", "Wie viele Sekunden braucht es für {L} m in gleicher Richtung?"),
        solution: L3("Süre = yol / yere göre hız = {L} / {v1} = {t1} s.", "Time = distance / velocity relative to the ground = {L} / {v1} = {t1} s.", "Zeit = Weg / Geschwindigkeit relativ zum Boden = {L} / {v1} = {t1} s.") },
      { kind: "number", points: 2, unit: "s", answer: "t2", decimals: 1,
        text: L3("Ters yönde giderken aynı {L} m'lik yolu kaç saniyede alır?", "Moving in the opposite direction, how many seconds does it take to cover the same {L} m?", "Wie viele Sekunden braucht es für dieselben {L} m in entgegengesetzter Richtung?"),
        solution: L3("Süre = {L} / {v2} = {t2} s.", "Time = {L} / {v2} = {t2} s.", "Zeit = {L} / {v2} = {t2} s.") },
    ],
    scenarios: [
      { // k1 havalimanı yürüyen yolu
        vars: bv([0.5, 0.6, 0.8, 0.5, 0.4], [1.5, 1.4, 1.6, 1.3, 1.2], [60, 80, 72, 72, 80]),
        figure: (v, f) => bagilFig(f, v, { ciz: (s) => {
          s.add(f.rect(30, 100, 280, 12, "ghost", 6), f.line(30, 118, 310, 118, "thin"));
          for (let x = 50; x < 300; x += 24) s.add(f.line(x, 106, x + 6, 106, "thin"));
          s.add(f.insan(80, 100, ""), f.dimH(30, 310, 148, "L = " + f.$("L") + " m"));
          okSag(f, s, 160, 240, 46, FC(f, "yürüyen yol: u = ", "walkway: u = ", "Laufband: u = ") + f.$("u") + " m/s");
          okSag(f, s, 98, 140, 80, "", "acc");
          s.add(f.text(80, 22, FC(f, "yolda yürüyen kişi: v = ", "walker: v = ", "Person: v = ") + f.$("v") + " m/s", { cls: "mut", a: "start", halo: true }));
        } }),
        text: X((w) => w("Bir havalimanında {L} m uzunluğundaki yürüyen yol, yere göre {u} m/s hızla sabit olarak hareket ediyor. Bir yolcu, yürüyen yola göre {v} m/s hızla yürüyor. Aşağıdaki soruları cevaplayınız.",
          "In an airport a moving walkway {L} m long moves steadily at {u} m/s relative to the ground. A passenger walks at {v} m/s relative to the walkway. Answer the questions.",
          "In einem Flughafen bewegt sich ein {L} m langes Laufband gleichmäßig mit {u} m/s relativ zum Boden. Ein Fahrgast geht mit {v} m/s relativ zum Laufband. Beantworte die Fragen.")),
      },
      { // k2 nehirde tekne, iki iskele arası
        vars: bv([2, 1, 3, 2, 1.5], [6, 5, 8, 5, 6], [80, 120, 110, 84, 90]),
        figure: (v, f) => bagilFig(f, v, { ciz: (s) => {
          s.add(f.su(10, 330, 100), f.tekne(80, 100, "", 56));
          s.add(f.line(30, 70, 30, 120, "ln thick"), f.line(310, 70, 310, 120, "ln thick"), f.text(30, 130, FC(f, "iskele 1", "pier 1", "Steg 1"), { cls: "mut" }), f.text(310, 130, FC(f, "iskele 2", "pier 2", "Steg 2"), { cls: "mut" }));
          s.add(f.dimH(30, 310, 150, "L = " + f.$("L") + " m"));
          okSag(f, s, 200, 290, 56, FC(f, "akıntı: u = ", "current: u = ", "Strömung: u = ") + f.$("u") + " m/s");
          s.add(f.text(10, 16, FC(f, "tekne: v = ", "boat: v = ", "Boot: v = ") + f.$("v") + " m/s", { cls: "mut", a: "start", halo: true }));
          s.add(f.text(10, 30, FC(f, "(durgun suya göre)", "(relative to still water)", "(relativ zum stehenden Wasser)"), { cls: "mut", a: "start", size: 10 }));
        } }),
        text: X((w) => w("Bir nehirde iki iskele arasındaki uzaklık {L} m'dir. Nehir, kıyıya göre {u} m/s hızla birinci iskeleden ikinci iskeleye doğru akıyor. Bir tekne, durgun suya göre {v} m/s hızla gidebiliyor. Aşağıdaki soruları cevaplayınız.",
          "The distance between two piers on a river is {L} m. The river flows from the first pier toward the second at {u} m/s relative to the bank. A boat can travel at {v} m/s relative to still water. Answer the questions.",
          "Der Abstand zwischen zwei Stegen an einem Fluss beträgt {L} m. Der Fluss strömt mit {u} m/s relativ zum Ufer vom ersten zum zweiten Steg. Ein Boot fährt mit {v} m/s relativ zum stehenden Wasser. Beantworte die Fragen.")),
      },
      { // k3 yürüyen merdiven (eğik)
        vars: bv([0.5, 0.5, 0.6, 0.4, 0.5], [1.0, 1.5, 1.4, 1.2, 0.9], [15, 20, 16, 16, 14]),
        figure: (v, f) => bagilFig(f, v, { ciz: (s) => {
          s.add(f.line(40, 140, 280, 60, "ln thick"), f.line(40, 140, 40, 150, "thin"), f.line(280, 60, 300, 60, "thin"));
          s.add(f.insan(120, 108, ""));
          s.add(f.arrow(190, 116, 238, 100, "ln"), f.text(200, 136, FC(f, "merdiven: u = ", "escalator: u = ", "Rolltreppe: u = ") + f.$("u") + " m/s", { cls: "mut", halo: true, a: "start", size: 10 }));
          s.add(f.text(130, 40, FC(f, "yürüyen kişi: v = ", "walker: v = ", "Person: v = ") + f.$("v") + " m/s", { cls: "mut", halo: true, a: "start" }));
          s.add(f.text(44, 160, FC(f, "merdivenin boyu L = ", "length of the escalator L = ", "Länge der Rolltreppe L = ") + f.$("L") + " m", { cls: "mut", a: "start", size: 11 }));
        } }),
        text: X((w) => w("Bir alışveriş merkezindeki yürüyen merdiven yukarı doğru, yere göre {u} m/s hızla çalışıyor; merdivenin boyu {L} m'dir. Bir müşteri, merdivene göre {v} m/s hızla yürüyor. Aşağıdaki soruları cevaplayınız.",
          "An escalator in a shopping mall moves upward at {u} m/s relative to the ground; it is {L} m long. A customer walks at {v} m/s relative to the escalator. Answer the questions.",
          "Eine Rolltreppe in einem Einkaufszentrum fährt mit {u} m/s relativ zum Boden nach oben; sie ist {L} m lang. Ein Kunde geht mit {v} m/s relativ zur Rolltreppe. Beantworte die Fragen.")),
      },
      { // k4 yüzücü, iki köprü, üstten görünüş
        vars: bv([0.4, 0.3, 0.5, 0.5, 0.4], [1.0, 1.2, 1.5, 1.0, 1.2], [42, 45, 80, 60, 64]),
        figure: (v, f) => bagilFig(f, v, { ciz: (s) => {
          s.add(f.rect(20, 40, 300, 80, "liq", 0), f.line(20, 40, 320, 40, "ln thick"), f.line(20, 120, 320, 120, "ln thick"));
          s.add(f.rect(70, 34, 8, 92, "obj", 1), f.rect(270, 34, 8, 92, "obj", 1), f.text(74, 140, FC(f, "köprü 1", "bridge 1", "Brücke 1"), { cls: "mut" }), f.text(274, 140, FC(f, "köprü 2", "bridge 2", "Brücke 2"), { cls: "mut" }));
          s.add(f.dimH(74, 274, 160, "L = " + f.$("L") + " m"));
          s.add(f.circle(130, 92, 6, "obj"), f.text(130, 108, FC(f, "yüzücü: v = ", "swimmer: v = ", "Schwimmer: v = ") + f.$("v") + " m/s", { cls: "mut", halo: true, a: "start", size: 10 }));
          okSag(f, s, 150, 220, 62, FC(f, "akıntı: u = ", "current: u = ", "Strömung: u = ") + f.$("u") + " m/s");
        } }),
        text: X((w) => w("Bir nehirde iki köprü arasındaki uzaklık {L} m'dir. Nehir, kıyıya göre {u} m/s hızla birinci köprüden ikinci köprüye doğru akıyor. Bir yüzücü, durgun suya göre {v} m/s hızla yüzebiliyor. Aşağıdaki soruları cevaplayınız.",
          "The distance between two bridges over a river is {L} m. The river flows from the first bridge toward the second at {u} m/s relative to the bank. A swimmer can swim at {v} m/s relative to still water. Answer the questions.",
          "Der Abstand zwischen zwei Brücken über einem Fluss beträgt {L} m. Der Fluss strömt mit {u} m/s relativ zum Ufer von der ersten zur zweiten Brücke. Ein Schwimmer schwimmt mit {v} m/s relativ zum stehenden Wasser. Beantworte die Fragen.")),
      },
      { // k5 depo taşıma bandı ve robot
        vars: bv([0.3, 0.4, 0.6, 0.4, 0.2], [0.8, 1.0, 1.2, 0.9, 0.7], [11, 21, 18, 13, 9]),
        figure: (v, f) => bagilFig(f, v, { ciz: (s) => {
          s.add(f.rect(30, 96, 280, 12, "ghost", 6));
          for (let x = 46; x < 310; x += 32) s.add(f.circle(x, 118, 5, "obj"));
          s.add(f.rect(70, 74, 30, 22, "obj", 3), f.text(85, 85, "R", { cls: "b" }));
          s.add(f.dimH(30, 310, 150, "L = " + f.$("L") + " m"));
          okSag(f, s, 150, 220, 56, FC(f, "bant: u = ", "belt: u = ", "Band: u = ") + f.$("u") + " m/s");
          s.add(f.text(120, 80, FC(f, "robot: v = ", "robot: v = ", "Roboter: v = ") + f.$("v") + " m/s", { cls: "mut", halo: true, a: "start", size: 10 }));
        } }),
        text: X((w) => w("Bir depoda {L} m uzunluğundaki taşıma bandı, yere göre {u} m/s hızla sabit olarak hareket ediyor. Bant üzerindeki bir robot, banda göre {v} m/s hızla ilerleyebiliyor. Aşağıdaki soruları cevaplayınız.",
          "In a warehouse a conveyor belt {L} m long moves steadily at {u} m/s relative to the ground. A robot on the belt can move at {v} m/s relative to the belt. Answer the questions.",
          "In einem Lager bewegt sich ein {L} m langes Förderband gleichmäßig mit {u} m/s relativ zum Boden. Ein Roboter auf dem Band fährt mit {v} m/s relativ zum Band. Beantworte die Fragen.")),
      },
    ],
  });

  // ======================= tablo-iki-arac =======================
  // x = x0 + v·t; tabloda t = dt, 2dt, 3dt, 4dt anları; sorulan: hızlar ve t = Tq anındaki uzaklık
  const trk = (f, s, ikon) => { // sol sahne: iki şerit + ikonlar
    s.add(f.line(10, 84, 136, 84, "thin"), f.line(10, 150, 136, 150, "thin"));
    ikon(s, f, 70, 84, "A"); ikon(s, f, 70, 150, "B");
  };
  function tabloFig(f, v, o) {
    const s = f.svg(340, 170);
    trk(f, s, o.ikon);
    const rows = [[FC(f, "t (" + o.t[0] + ")", "t (" + o.t[1] + ")", "t (" + o.t[2] + ")"), "A: x (" + o.x + ")", "B: x (" + o.x + ")"]];
    for (let k = 1; k <= 4; k++) rows.push([f.n(v.dt * k), f.n(v.xA0 + v.vA * v.dt * k), f.n(v.xB0 + v.vB * v.dt * k)]);
    s.add(f.table(146, 16, [56, 62, 62], 26, rows));
    return s;
  }
  const tv = (xA0, xB0, vA, vB, dt, Tq) => ({ p: P5, xA0: pk(...xA0), xB0: pk(...xB0), vA: pk(...vA), vB: pk(...vB), dt, Tq: pk(...Tq),
    xAq: "xA0 + vA * Tq", xBq: "xB0 + vB * Tq", d: "abs(xAq - xBq)" });
  QB.add({
    id: "yazili-hareket-iki-arac-konum-tablosu-hiz-uzaklik", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "ht2-tablo-iki-arac", type: "yazili", outcome: "FİZ.9.2.7",
    parts: [
      { kind: "number", points: 2, unit: "", answer: "vA", decimals: 1,
        partial: [{ points: 1, text: L3("Tablodan A'nın iki andaki konumunu okur.", "Reads A's position at two times from the table.", "Liest die Position von A zu zwei Zeitpunkten aus der Tabelle.") }],
        text: L3(`Düzgün doğrusal hareket yapan A'nın hızı kaç ${chain(["m/s", "m/s", "km/h", "m/s", "cm/s"])}'dir?`, `What is the velocity of A (uniform motion in a straight line), in ${chain(["m/s", "m/s", "km/h", "m/s", "cm/s"])}?`, `Wie groß ist die Geschwindigkeit von A (gleichförmig, geradlinig) in ${chain(["m/s", "m/s", "km/h", "m/s", "cm/s"])}?`),
        solution: L3("Hız = konum değişimi / süre = ({=xA0+vA*dt*4:1} − {=xA0+vA*dt:1}) / ({=dt*4:1} − {dt}) = {vA}.", "Velocity = change of position / time = ({=xA0+vA*dt*4:1} − {=xA0+vA*dt:1}) / ({=dt*4:1} − {dt}) = {vA}.", "Geschwindigkeit = Ortsänderung / Zeit = ({=xA0+vA*dt*4:1} − {=xA0+vA*dt:1}) / ({=dt*4:1} − {dt}) = {vA}.") },
      { kind: "number", points: 2, unit: "", answer: "vB", decimals: 1,
        text: L3(`B'nin hızı kaç ${chain(["m/s", "m/s", "km/h", "m/s", "cm/s"])}'dir?`, `What is the velocity of B, in ${chain(["m/s", "m/s", "km/h", "m/s", "cm/s"])}?`, `Wie groß ist die Geschwindigkeit von B in ${chain(["m/s", "m/s", "km/h", "m/s", "cm/s"])}?`),
        solution: L3("Hız = ({=xB0+vB*dt*4:1} − {=xB0+vB*dt:1}) / ({=dt*4:1} − {dt}) = {vB}.", "Velocity = ({=xB0+vB*dt*4:1} − {=xB0+vB*dt:1}) / ({=dt*4:1} − {dt}) = {vB}.", "Geschwindigkeit = ({=xB0+vB*dt*4:1} − {=xB0+vB*dt:1}) / ({=dt*4:1} − {dt}) = {vB}.") },
      { kind: "number", points: 3, unit: "", answer: "d", decimals: 1,
        partial: [{ points: 1, text: L3("Her aracın başlangıç konumunu (t = 0 anındaki konumu) bulur.", "Finds each vehicle's initial position (at t = 0).", "Bestimmt die Anfangsposition jedes Fahrzeugs (bei t = 0).") }, { points: 1, text: L3("İki aracın sorulan andaki konumlarını hesaplar.", "Calculates both positions at the given time.", "Berechnet beide Positionen zum gegebenen Zeitpunkt.") }],
        text: L3(`Hareketler aynı doğrultuda ve aynı biçimde sürdüğüne göre t = {Tq} ${chain(["s", "s", "saat", "s", "s"])} anında araçlar arasındaki uzaklık kaç ${chain(["m", "m", "km", "m", "cm"])}'dir?`, `Assuming the motions continue in the same way along the same line, how far apart are they at t = {Tq} ${chain(["s", "s", "h", "s", "s"])}, in ${chain(["m", "m", "km", "m", "cm"])}?`, `Wenn die Bewegungen auf derselben Geraden gleich weiterlaufen: Wie weit sind sie bei t = {Tq} ${chain(["s", "s", "Std.", "s", "s"])} voneinander entfernt, in ${chain(["m", "m", "km", "m", "cm"])}?`),
        solution: L3("1. adım (konum denklemi x = x<sub>0</sub> + v·t): A için x = {xA0} + {vA}·t, B için x = {xB0} + {vB}·t. 2. adım (t = {Tq} için): x<sub>A</sub> = {xAq}, x<sub>B</sub> = {xBq}; uzaklık = |{xAq} − {xBq}| = {d}.", "Step 1 (x = x<sub>0</sub> + v·t): for A x = {xA0} + {vA}·t, for B x = {xB0} + {vB}·t. Step 2 (t = {Tq}): x<sub>A</sub> = {xAq}, x<sub>B</sub> = {xBq}; distance = |{xAq} − {xBq}| = {d}.", "Schritt 1 (x = x<sub>0</sub> + v·t): für A x = {xA0} + {vA}·t, für B x = {xB0} + {vB}·t. Schritt 2 (t = {Tq}): x<sub>A</sub> = {xAq}, x<sub>B</sub> = {xBq}; Abstand = |{xAq} − {xBq}| = {d}.") },
      { kind: "text", points: 2,
        text: L3("Tablodaki verilere bakarak iki aracın da düzgün doğrusal hareket yaptığını nasıl anlarsınız? Hangi araç daha hızlıdır?", "How can you tell from the table that both vehicles move uniformly in a straight line? Which one is faster?", "Woran erkennt man an der Tabelle, dass sich beide Fahrzeuge gleichförmig geradlinig bewegen? Welches ist schneller?"),
        model: L3("Eşit zaman aralıklarında konum değişimleri eşittir (konum zamanla düzgün artar); bu yüzden hız sabittir. Birim sürede konumu daha çok değişen araç, yani hızı büyük olan araç daha hızlıdır.", "In equal time intervals the changes of position are equal (position increases uniformly with time), so the velocity is constant. The vehicle whose position changes more per unit time, i.e. the one with the larger velocity, is faster.", "In gleichen Zeitabständen sind die Ortsänderungen gleich (der Ort wächst gleichmäßig mit der Zeit), also ist die Geschwindigkeit konstant. Schneller ist das Fahrzeug, dessen Ort sich pro Zeiteinheit stärker ändert, also das mit der größeren Geschwindigkeit."),
        rubric: [
          { points: 1, text: L3("Eşit zaman aralıklarında eşit konum değişimi olduğunu belirtir.", "States that equal time intervals give equal changes of position.", "Nennt, dass gleiche Zeitabschnitte gleiche Ortsänderungen ergeben.") },
          { points: 1, text: L3("Hızları karşılaştırarak daha hızlı aracı doğru söyler.", "Names the faster vehicle by comparing the velocities.", "Nennt das schnellere Fahrzeug durch Vergleich der Geschwindigkeiten.") },
        ] },
    ],
    scenarios: [
      { // k1 iki otomobil
        vars: tv([0, 50, 0, 20, 30], [100, 0, 60, 0, 0], [20, 15, 25, 18, 22], [15, 20, 18, 25, 20], 2, [10, 12, 15, 10, 20]),
        figure: (v, f) => tabloFig(f, v, { t: ["s", "s", "s"], x: "m", ikon: (s, f, x, y, e) => s.add(f.car(x - 25, y - 22, 50, e)) }),
        text: X((w) => w("Aynı düz yolda aynı yönde giden iki otomobilin (A ve B) çeşitli anlardaki konumları tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "The positions of two cars (A and B) travelling in the same direction on the same straight road at various times are given in the table. Answer the questions.",
          "Die Positionen zweier Autos (A und B), die auf derselben geraden Straße in dieselbe Richtung fahren, sind zu verschiedenen Zeiten in der Tabelle angegeben. Beantworte die Fragen.")),
      },
      { // k2 iki koşucu
        vars: tv([10, 0, 20, 0, 30], [0, 20, 0, 40, 0], [4, 5, 6, 4, 5], [5, 3, 3, 6, 6], 5, [30, 20, 40, 25, 20]),
        figure: (v, f) => tabloFig(f, v, { t: ["s", "s", "s"], x: "m", ikon: (s, f, x, y, e) => s.add(f.kosucu(x, y, e)) }),
        text: X((w) => w("Düz bir koşu parkurunda aynı yönde koşan iki sporcunun (A ve B) çeşitli anlardaki konumları tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "The positions of two athletes (A and B) running in the same direction on a straight track at various times are given in the table. Answer the questions.",
          "Die Positionen zweier Sportler (A und B), die auf einer geraden Bahn in dieselbe Richtung laufen, sind zu verschiedenen Zeiten in der Tabelle angegeben. Beantworte die Fragen.")),
      },
      { // k3 iki gemi, km ve saat
        vars: tv([0, 20, 10, 0, 40], [20, 0, 0, 50, 0], [30, 25, 40, 35, 20], [40, 30, 30, 25, 35], 1, [6, 8, 5, 10, 6]),
        figure: (v, f) => tabloFig(f, v, { t: ["saat", "h", "Std."], x: "km", ikon: (s, f, x, y, e) => s.add(f.su(30, 120, y + 2), f.tekne(x, y, e, 46)) }),
        text: X((w) => w("Açık denizde aynı rotada ilerleyen iki geminin (A ve B) bir limandan olan uzaklıkları çeşitli anlarda tabloda verilmiştir (konum km, zaman saat cinsindendir). Aşağıdaki soruları cevaplayınız.",
          "The distances of two ships (A and B) sailing along the same route in the open sea from a harbour are given at various times (position in km, time in hours). Answer the questions.",
          "Die Abstände zweier Schiffe (A und B), die auf offener See auf derselben Route fahren, von einem Hafen sind zu verschiedenen Zeiten angegeben (Ort in km, Zeit in Stunden). Beantworte die Fragen.")),
      },
      { // k4 iki dron
        vars: tv([0, 0, 20, 10, 0], [30, 40, 0, 0, 60], [8, 10, 12, 6, 10], [10, 6, 8, 9, 12], 3, [15, 20, 12, 20, 15]),
        figure: (v, f) => tabloFig(f, v, { t: ["s", "s", "s"], x: "m", ikon: (s, f, x, y, e) => s.add(f.dron(x, y - 14, e)) }),
        text: X((w) => w("Aynı hat boyunca aynı yönde uçan iki kargo dronunun (A ve B) çeşitli anlardaki konumları tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "The positions of two cargo drones (A and B) flying in the same direction along the same line at various times are given in the table. Answer the questions.",
          "Die Positionen zweier Frachtdrohnen (A und B), die entlang derselben Linie in dieselbe Richtung fliegen, sind zu verschiedenen Zeiten in der Tabelle angegeben. Beantworte die Fragen.")),
      },
      { // k5 oyuncak arabalar, cm ve s
        vars: tv([0, 10, 0, 20, 0], [10, 0, 20, 0, 30], [10, 12, 8, 15, 9], [14, 9, 12, 10, 15], 1, [5, 6, 5, 8, 4]),
        figure: (v, f) => tabloFig(f, v, { t: ["s", "s", "s"], x: "cm", ikon: (s, f, x, y, e) => s.add(f.cisimSekli(x, y - 12, 36, 20, "blok", { et: e })) }),
        text: X((w) => w("Düz bir rayda aynı yönde ilerleyen iki oyuncak arabanın (A ve B) çeşitli anlardaki konumları tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "The positions of two toy cars (A and B) moving in the same direction on a straight rail at various times are given in the table. Answer the questions.",
          "Die Positionen zweier Spielzeugautos (A und B), die sich auf einer geraden Schiene in dieselbe Richtung bewegen, sind zu verschiedenen Zeiten in der Tabelle angegeben. Beantworte die Fragen.")),
      },
    ],
  });

  // ======================= cember-tur =======================
  // A'dan başlayan cisim, çember üzerinde sabit v süratle t süre gider ve çapın öbür ucu B'de durur (n = 0,5 / 1,5 / 2,5 tur). π = 3.
  const halka = (f, cx, cy, rr, cls) => f.path(`M ${cx - rr} ${cy} A ${rr} ${rr} 0 1 1 ${cx + rr} ${cy} A ${rr} ${rr} 0 1 1 ${cx - rr} ${cy}`, cls);
  function cemberFig(f, v, o) {
    const s = f.svg(340, 200), cx = 170, cy = 106, R = 70, P = (a, rr = R) => [cx + rr * Math.cos(a), cy - rr * Math.sin(a)];
    o.zemin(s, f, cx, cy, R, P);
    const [ax, ay] = P(Math.PI), [bx, by] = P(0);
    s.add(f.line(ax, ay, bx, by, "dash"), f.dot(cx, cy, 2), f.text(cx + 7, cy + 11, "O", { cls: "mut", halo: true }));
    s.add(f.dot(ax, ay, 4), f.text(ax - 10, ay, "A", { cls: "b", a: "end" }), f.dot(bx, by, 4), f.text(bx + 10, by, "B", { cls: "b", a: "start" }));
    const [q1x, q1y] = P(Math.PI * 1.25), [q2x, q2y] = P(Math.PI * 1.4);
    s.add(f.arrow(q1x, q1y, q2x, q2y, "ln"));
    const [rx, ry] = P(0.5);
    s.add(f.line(cx, cy, rx, ry, "thin"), f.text(...P(0.5, R + 24), "r = " + f.$("r") + " " + o.b, { cls: "mut", halo: true, a: "start", size: 11 }));
    s.add(f.text(cx, 10, FC(f, "sabit sürat: v = ", "constant speed: v = ", "konstante Geschwindigkeit: v = ") + f.$("v") + " " + o.b + "/s", { cls: "mut", halo: true }));
    return s;
  }
  const cv = (r, vv, n) => ({ p: P5, r: pk(...r), v: pk(...vv), n: pk(...n), t: "6 * r * n / v", Y: "v * t", D: "2 * r", vo: "D / t" });
  QB.add({
    id: "yazili-hareket-cember-yayi-yol-yer-degistirme-tur", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "ht2-cember-tur", type: "yazili", outcome: "FİZ.9.2.6",
    parts: [
      { kind: "number", points: 2, unit: "", answer: "Y", decimals: 1,
        text: L3(`Cismin bu süre içinde aldığı yol kaç ${chain(["m", "m", "m", "m", "cm"])}'dir?`, `What distance does the object travel in this time, in ${chain(["m", "m", "m", "m", "cm"])}?`, `Welchen Weg legt der Körper in dieser Zeit zurück, in ${chain(["m", "m", "m", "m", "cm"])}?`),
        solution: L3("Yol = sürat · süre = {v} · {t} = {Y}.", "Distance = speed · time = {v} · {t} = {Y}.", "Weg = Geschwindigkeit · Zeit = {v} · {t} = {Y}.") },
      { kind: "number", points: 2, unit: "tur", answer: "n", decimals: 1,
        partial: [{ points: 1, text: L3("Çemberin çevresini 2πr olarak yazar (π = 3).", "Writes the circumference as 2πr (π = 3).", "Schreibt den Umfang als 2πr (π = 3).") }],
        text: L3("Cisim bu sürede çemberin kaç turunu tamamlamıştır? (π = 3 alınız.)", "How many laps of the circle has the object completed in this time? (Take π = 3.)", "Wie viele Runden hat der Körper in dieser Zeit zurückgelegt? (π = 3.)"),
        solution: L3("Bir tur = 2πr = 6 · {r} = {=6*r:1}. Tur sayısı = yol / çevre = {Y} / {=6*r:1} = {n}.", "One lap = 2πr = 6 · {r} = {=6*r:1}. Number of laps = distance / circumference = {Y} / {=6*r:1} = {n}.", "Eine Runde = 2πr = 6 · {r} = {=6*r:1}. Anzahl der Runden = Weg / Umfang = {Y} / {=6*r:1} = {n}.") },
      { kind: "number", points: 2, unit: "", answer: "D", decimals: 1,
        partial: [{ points: 1, text: L3("Yer değiştirmenin ilk ve son konum arasındaki doğru parçası olduğunu belirtir.", "States that displacement is the straight segment between initial and final positions.", "Nennt, dass die Verschiebung die gerade Strecke zwischen Anfangs- und Endort ist.") }],
        text: L3(`Cismin yer değiştirmesinin büyüklüğü kaç ${chain(["m", "m", "m", "m", "cm"])}'dir? (A ve B çemberin çapının uçlarıdır.)`, `What is the magnitude of the displacement, in ${chain(["m", "m", "m", "m", "cm"])}? (A and B are the ends of a diameter.)`, `Wie groß ist der Betrag der Verschiebung in ${chain(["m", "m", "m", "m", "cm"])}? (A und B sind die Enden eines Durchmessers.)`),
        solution: L3("Yer değiştirme A'dan B'ye doğru çizilen düz çizgidir, yani çaptır: 2r = 2 · {r} = {D}.", "The displacement is the straight line from A to B, i.e. the diameter: 2r = 2 · {r} = {D}.", "Die Verschiebung ist die Gerade von A nach B, also der Durchmesser: 2r = 2 · {r} = {D}.") },
      { kind: "number", points: 2, unit: "", answer: "vo", decimals: 2,
        text: L3(`Cismin ortalama hızının büyüklüğü kaç ${chain(["m/s", "m/s", "m/s", "m/s", "cm/s"])}'dir?`, `What is the magnitude of the object's average velocity, in ${chain(["m/s", "m/s", "m/s", "m/s", "cm/s"])}?`, `Wie groß ist der Betrag der mittleren Geschwindigkeit des Körpers in ${chain(["m/s", "m/s", "m/s", "m/s", "cm/s"])}?`),
        solution: L3("Ortalama hız = yer değiştirme / süre = {D} / {t} = {vo}. (Sürat {v} olsa da ortalama hızın büyüklüğü daha küçüktür.)", "Average velocity = displacement / time = {D} / {t} = {vo}. (Although the speed is {v}, the magnitude of the average velocity is smaller.)", "Mittlere Geschwindigkeit = Verschiebung / Zeit = {D} / {t} = {vo}. (Obwohl der Betrag der Geschwindigkeit {v} beträgt, ist der Betrag der mittleren Geschwindigkeit kleiner.)") },
    ],
    scenarios: [
      { // k1 atlıkarınca: 6 kollu döner platform
        vars: cv([3, 4, 5, 2.5, 3], [1.5, 2, 2.5, 1.5, 1], [2.5, 1.5, 2.5, 1.5, 2.5]),
        figure: (v, f) => cemberFig(f, v, { b: "m", zemin: (s, f, cx, cy, R) => { s.add(halka(f, cx, cy, R, "ln thick")); for (let k = 0; k < 6; k++) s.add(f.line(cx, cy, cx + R * Math.cos(k * Math.PI / 3 + 0.5), cy - R * Math.sin(k * Math.PI / 3 + 0.5), "thin")); } }),
        text: X((w) => w("Bir atlıkarıncanın kenarındaki bir koltuk, çember biçimindeki yolda A noktasından başlayarak sabit süratle dönüyor. {t} s sonra koltuk, çapın öbür ucundaki B noktasında bulunuyor. Aşağıdaki soruları cevaplayınız.",
          "A seat at the edge of a carousel moves at constant speed along a circular path, starting at point A. After {t} s it is at point B, at the other end of the diameter. Answer the questions.",
          "Ein Sitz am Rand eines Karussells bewegt sich mit konstanter Geschwindigkeit auf einer Kreisbahn, beginnend bei Punkt A. Nach {t} s befindet er sich bei Punkt B am anderen Ende des Durchmessers. Beantworte die Fragen.")),
      },
      { // k2 koşu pisti: iki şeritli
        vars: cv([30, 40, 50, 25, 30], [6, 5, 7.5, 5, 6], [1.5, 2.5, 1.5, 0.5, 2.5]),
        figure: (v, f) => cemberFig(f, v, { b: "m", zemin: (s, f, cx, cy, R) => { s.add(halka(f, cx, cy, R, "ln thick"), halka(f, cx, cy, R - 12, "ln"), halka(f, cx, cy, R + 10, "thin")); } }),
        text: X((w) => w("Çember biçimindeki bir koşu pistinin iç şeridinde, A noktasından başlayan bir sporcu sabit süratle koşuyor. {t} s sonra sporcu, çapın öbür ucundaki B noktasında bulunuyor. Aşağıdaki soruları cevaplayınız.",
          "An athlete starts at point A on the inner lane of a circular running track and runs at constant speed. After {t} s the athlete is at point B, at the other end of the diameter. Answer the questions.",
          "Ein Sportler startet bei Punkt A auf der Innenbahn einer kreisförmigen Laufbahn und läuft mit konstanter Geschwindigkeit. Nach {t} s befindet er sich bei Punkt B am anderen Ende des Durchmessers. Beantworte die Fragen.")),
      },
      { // k3 dönme dolap: kabinler
        vars: cv([15, 20, 25, 12, 20], [0.5, 0.6, 0.5, 0.6, 0.6], [0.5, 0.5, 0.5, 2.5, 1.5]),
        figure: (v, f) => cemberFig(f, v, { b: "m", zemin: (s, f, cx, cy, R, P) => { s.add(halka(f, cx, cy, R, "ln")); for (let k = 0; k < 8; k++) { const [kx, ky] = P(k * Math.PI / 4 + 0.4); s.add(f.line(cx, cy, kx, ky, "thin"), f.rect(kx - 5, ky - 4, 10, 8, "obj", 2)); } } }),
        text: X((w) => w("Bir dönme dolabın kabinlerinden biri, çember biçimindeki yolda A noktasından başlayarak sabit süratle dönüyor. {t} s sonra kabin, çapın öbür ucundaki B noktasında bulunuyor. Aşağıdaki soruları cevaplayınız.",
          "One cabin of a Ferris wheel moves at constant speed along a circular path, starting at point A. After {t} s it is at point B, at the other end of the diameter. Answer the questions.",
          "Eine Gondel eines Riesenrads bewegt sich mit konstanter Geschwindigkeit auf einer Kreisbahn, beginnend bei Punkt A. Nach {t} s befindet sie sich bei Punkt B am anderen Ende des Durchmessers. Beantworte die Fragen.")),
      },
      { // k4 velodrom: bisikletli
        vars: cv([30, 40, 30, 40, 25], [9, 12, 10, 10, 7.5], [2.5, 1.5, 1.5, 2.5, 1.5]),
        figure: (v, f) => cemberFig(f, v, { b: "m", zemin: (s, f, cx, cy, R) => { s.add(halka(f, cx, cy, R, "ln thick"), halka(f, cx, cy, R - 14, "dash")); } }),
        text: X((w) => w("Çember biçimindeki bir bisiklet pistinde, A noktasından başlayan bir bisikletli sabit süratle gidiyor. {t} s sonra bisikletli, çapın öbür ucundaki B noktasında bulunuyor. Aşağıdaki soruları cevaplayınız.",
          "On a circular cycling track a cyclist starts at point A and rides at constant speed. After {t} s the cyclist is at point B, at the other end of the diameter. Answer the questions.",
          "Auf einer kreisförmigen Radrennbahn startet ein Radfahrer bei Punkt A und fährt mit konstanter Geschwindigkeit. Nach {t} s befindet er sich bei Punkt B am anderen Ende des Durchmessers. Beantworte die Fragen.")),
      },
      { // k5 oyuncak tren, cm ve cm/s
        vars: cv([50, 60, 40, 50, 80], [10, 20, 10, 15, 20], [1.5, 2.5, 0.5, 0.5, 2.5]),
        figure: (v, f) => cemberFig(f, v, { b: "cm", zemin: (s, f, cx, cy, R, P) => { s.add(halka(f, cx, cy, R, "ln")); for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12; const [x1, y1] = P(a, R - 5), [x2, y2] = P(a, R + 5); s.add(f.line(x1, y1, x2, y2, "thin")); } } }),
        text: X((w) => w("Çember biçimli bir oyuncak rayda, A noktasından hareket eden bir oyuncak tren sabit süratle gidiyor. {t} s sonra tren, çapın öbür ucundaki B noktasında bulunuyor. Aşağıdaki soruları cevaplayınız.",
          "A toy train on a circular toy track starts at point A and moves at constant speed. After {t} s the train is at point B, at the other end of the diameter. Answer the questions.",
          "Ein Spielzeugzug auf einer kreisförmigen Spielzeugschiene startet bei Punkt A und fährt mit konstanter Geschwindigkeit. Nach {t} s befindet er sich bei Punkt B am anderen Ende des Durchmessers. Beantworte die Fragen.")),
      },
    ],
  });
})();
