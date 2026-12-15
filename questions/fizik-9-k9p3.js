// FİZİK · 9. sınıf bilim, hareket ve ısı test hücreleri — k9p3 (#190):
// konum–zaman grafiğinden yol/ortalama sürat/ortalama hız, kapalı yollarda yol ve yer değiştirme,
// aynı doğrultudaki hızların toplanması, hedef ortalama sürat, sesle uzaklık ölçme, ölçekli görüntüden sürat;
// ısıtıcı gücüyle ısınma/erime süresi, aynı ısıtıcıda iki maddenin karşılaştırılması; SI ön ekleri ve
// deney verisinden ilişki kurma. Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-k9p3.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));

  // Konum–zaman (ya da başka) grafiği. o: {pts, xmax, ymax, ymin, xt, yt, xl, yl, alt, q: [[t, v, etiket]]}
  const gr = (f, o) => {
    const gx = 58, gy = 30, gw = 200, gh = 126, ymin = o.ymin || 0;
    const s = f.svg(330, 206);
    s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: o.xmax, ymax: o.ymax, ymin, xticks: o.xt, yticks: o.yt, xLabel: o.xl || "t (s)", xLabelDx: 30, yLabel: o.yl || "x (m)", pts: o.pts, fx: f.n, fy: f.n }));
    const PX = (t) => gx + (t / o.xmax) * gw, PY = (v) => gy + gh - ((v - ymin) / (o.ymax - ymin)) * gh;
    if (o.pts2) s.add(f.polyline(o.pts2.map(([t, v]) => [PX(t), PY(v)]), "plot"));
    (o.lb || []).forEach(([t, v, et]) => s.add(H(f, PX(t), PY(v), et, { cls: "b" })));
    (o.q || []).forEach(([t, v, et]) => s.add(f.dot(PX(t), PY(v), 3), H(f, PX(t) + 8, PY(v) - 8, et, { a: "start", cls: "b" })));
    if (o.alt) s.add(H(f, 165, 198, o.alt, { cls: "mut" }));
    return s;
  };

  // =====================================================================================
  // Aile "k9p3-konum-grafik" (9 | hareket | kolay, orta, zor): parçalı konum–zaman grafiği
  // =====================================================================================
  QB.add({
    id: "fiz9-hareket-konum-grafik-yol-kolay", subject: "fizik", topic: "hareket", grade: 9, level: 1,
    aile: "k9p3-konum-grafik",
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 robot süpürge: gider, bekler, kısmen geri döner
        vars: { x1: { values: [3, 4, 5, 6] }, x3: { values: [1, 2] }, t1: { values: [8, 10, 12] }, t2: "t1 + 5", t3: "t2 + 10", y: "2 * x1 - x3" },
        where: dist(["y", "x3", "x1", "x1 + x3", "2 * x1"]),
        answer: "y", distractors: ["x3", "x1", "x1 + x3", "2 * x1"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.t2, v.x1], [v.t3, v.x3]], xmax: v.t3 * 1.15, ymax: v.x1 * 1.3, xt: [v.t1, v.t2, v.t3], yt: [v.x3, v.x1], alt: FC(f, "robot süpürge, düz hat", "robot vacuum, straight line", "Saugroboter, gerade Linie") }),
        text: X((w) => w("Bir odada düz bir hat boyunca çalışan robot süpürgenin konum–zaman grafiği şekildeki gibidir. Robot, t = 0 ile t = {t3} s arasında toplam kaç m yol almıştır?",
          "The position–time graph of a robot vacuum working along a straight line in a room is shown. What total distance, in m, does the robot travel between t = 0 and t = {t3} s?",
          "Das Ort-Zeit-Diagramm eines Saugroboters, der in einem Zimmer entlang einer geraden Linie arbeitet, ist abgebildet. Welchen Weg in m legt der Roboter zwischen t = 0 und t = {t3} s insgesamt zurück?")),
        steps: X((w) => [
          w("Gidiş: 0 → {x1} m, yol {x1} m. {t1}–{t2} s arasında konum değişmiyor (bekleme).", "Out: 0 → {x1} m, distance {x1} m. Between {t1} and {t2} s the position does not change (waiting).", "Hin: 0 → {x1} m, Weg {x1} m. Zwischen {t1} und {t2} s ändert sich der Ort nicht (Stillstand)."),
          w("Geri dönüş: {x1} → {x3} m, yol {=x1-x3} m. Toplam yol = {x1} + {=x1-x3} = {y} m (yer değiştirme ise yalnız {x3} m).", "Back: {x1} → {x3} m, distance {=x1-x3} m. Total distance = {x1} + {=x1-x3} = {y} m (the displacement is only {x3} m).", "Zurück: {x1} → {x3} m, Weg {=x1-x3} m. Gesamtweg = {x1} + {=x1-x3} = {y} m (die Verschiebung beträgt nur {x3} m).")]),
      },
      { // k2 asansör: iki aşamada çıkar, sonra zemine iner
        vars: { h1: { values: [6, 9, 12] }, dh: { values: [6, 9, 12] }, h2: "h1 + dh", y: "2 * h2" },
        where: dist(["y", "h2", "h1 + h2", "dh", "2 * h1 + h2"]),
        answer: "y", distractors: ["h2", "h1 + h2", "dh", "2 * h1 + h2"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [6, v.h1], [12, v.h1], [18, v.h2], [26, v.h2], [40, 0]], xmax: 46, ymax: v.h2 * 1.25, xt: [6, 12, 18, 26, 40], yt: [v.h1, v.h2], yl: "h (m)", alt: FC(f, "asansör kabini", "lift car", "Aufzugskabine") }),
        text: X((w) => w("Bir binadaki asansör kabininin zemine göre yüksekliğinin zamanla değişimi grafikteki gibidir: kabin önce {h1} m'ye çıkıp bekliyor, sonra {h2} m'ye çıkıp yine bekliyor ve en sonunda zemine iniyor. Kabin bu 40 s'de toplam kaç m yol almıştır?",
          "The graph shows how the height of a lift car above the ground floor changes with time: it rises to {h1} m and waits, rises to {h2} m and waits again, and finally comes down to the ground. What total distance, in m, does the car travel in these 40 s?",
          "Das Diagramm zeigt die Höhe einer Aufzugskabine über dem Erdgeschoss: Sie fährt auf {h1} m und wartet, fährt auf {h2} m und wartet wieder und fährt zuletzt ins Erdgeschoss zurück. Welchen Weg in m legt die Kabine in diesen 40 s insgesamt zurück?")),
        steps: X((w) => [
          w("Çıkış: 0 → {h1} → {h2} m, toplam {h2} m. Yatay parçalar beklemedir, yol eklemez.", "Up: 0 → {h1} → {h2} m, {h2} m altogether. The flat parts are waiting and add no distance.", "Aufwärts: 0 → {h1} → {h2} m, zusammen {h2} m. Die waagerechten Abschnitte sind Wartezeiten ohne Weg."),
          w("İniş: {h2} → 0 m, {h2} m. Toplam yol = {h2} + {h2} = {y} m; yer değiştirme sıfırdır.", "Down: {h2} → 0 m, {h2} m. Total distance = {h2} + {h2} = {y} m; the displacement is zero.", "Abwärts: {h2} → 0 m, {h2} m. Gesamtweg = {h2} + {h2} = {y} m; die Verschiebung ist null.")]),
      },
      { // k3 köpek: sahibine koşar, bekler, atılan topun peşinden koşar
        vars: { x0: { values: [10, 15, 20] }, x2: { values: [25, 30, 35] }, t1: { values: [4, 5] }, t2: "t1 + 3", t3: "t2 + 6", y: "x0 + x2" },
        where: dist(["y", "x2 - x0", "x2", "x0", "2 * x0 + x2"]),
        answer: "y", distractors: ["x2 - x0", "x2", "x0", "2 * x0 + x2"],
        figure: (v, f) => gr(f, { pts: [[0, v.x0], [v.t1, 0], [v.t2, 0], [v.t3, v.x2]], xmax: v.t3 * 1.15, ymax: v.x2 * 1.25, xt: [v.t1, v.t2, v.t3], yt: [v.x0, v.x2], alt: FC(f, "köpek; x = 0: sahibi", "dog; x = 0: owner", "Hund; x = 0: Besitzer") }),
        text: X((w) => w("Parkta düz bir yolda sahibinden {x0} m uzakta duran bir köpek, çağrılınca sahibine koşuyor, kısa bir süre yanında bekliyor, sonra atılan topun peşinden aynı yönde koşuyor. Sahibinin bulunduğu nokta x = 0 alındığında köpeğin konum–zaman grafiği şekildeki gibidir. Köpek t = 0 ile t = {t3} s arasında kaç m yol almıştır?",
          "In a park a dog stands on a straight path {x0} m from its owner. Called, it runs to the owner, waits beside them for a moment, then runs after a thrown ball back in the same direction. With the owner at x = 0, the dog's position–time graph is shown. What distance, in m, does the dog travel between t = 0 and t = {t3} s?",
          "Im Park steht ein Hund auf einem geraden Weg {x0} m von seinem Besitzer entfernt. Gerufen läuft er zum Besitzer, wartet kurz und rennt dann einem geworfenen Ball in dieselbe Richtung nach. Mit dem Besitzer bei x = 0 ergibt sich das abgebildete Ort-Zeit-Diagramm. Welchen Weg in m legt der Hund zwischen t = 0 und t = {t3} s zurück?")),
        steps: X((w) => [
          w("Sahibine koşarken: {x0} → 0 m, yol {x0} m.", "Running to the owner: {x0} → 0 m, distance {x0} m.", "Zum Besitzer: {x0} → 0 m, Weg {x0} m."),
          w("Topun peşinden: 0 → {x2} m, yol {x2} m. Toplam yol = {x0} + {x2} = {y} m (yer değiştirme {=x2-x0} m).", "After the ball: 0 → {x2} m, distance {x2} m. Total distance = {x0} + {x2} = {y} m (displacement {=x2-x0} m).", "Dem Ball nach: 0 → {x2} m, Weg {x2} m. Gesamtweg = {x0} + {x2} = {y} m (Verschiebung {=x2-x0} m).")]),
      },
      { // k4 yüzücü: havuz boyu gidiş–dönüş + bir kısım daha
        vars: { L: { values: [25, 50] }, p: { values: [0.4, 0.6, 0.8] }, e: "p * L", t1: "0.8 * L", t2: "1.6 * L", t3: "t2 + 0.8 * e", y: "2 * L + e" },
        where: dist(["y", "e", "2 * L", "L + e", "2 * L - e"]),
        answer: "y", distractors: ["e", "2 * L", "L + e", "2 * L - e"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.L], [v.t2, 0], [v.t3, v.e]], xmax: v.t3 * 1.15, ymax: v.L * 1.25, xt: [v.t1, v.t2, v.t3], yt: [v.e, v.L], alt: FC(f, "yüzücü, " + v.L + " m'lik havuz", "swimmer, " + v.L + " m pool", "Schwimmerin, " + v.L + "-m-Becken") }),
        text: X((w) => w("{L} m uzunluğundaki bir havuzda antrenman yapan yüzücünün, başladığı duvara göre konum–zaman grafiği verilmiştir. Yüzücü havuzun karşı duvarına gidip geri dönüyor, sonra yeniden yüzmeye devam ediyor. Yüzücü t = {t3} s'ye kadar toplam kaç m yüzmüştür?",
          "The position–time graph of a swimmer training in a {L} m pool, measured from the starting wall, is shown. The swimmer swims to the far wall and back, then sets off again. What total distance, in m, has the swimmer covered by t = {t3} s?",
          "Das Ort-Zeit-Diagramm einer Schwimmerin in einem {L}-m-Becken, gemessen von der Startwand, ist abgebildet. Sie schwimmt zur gegenüberliegenden Wand und zurück und startet dann erneut. Welche Strecke in m hat sie bis t = {t3} s insgesamt geschwommen?")),
        steps: X((w) => [
          w("Gidiş ve dönüş: {L} + {L} = {=2*L} m (bu sırada yer değiştirme sıfıra döner).", "Out and back: {L} + {L} = {=2*L} m (the displacement returns to zero).", "Hin und zurück: {L} + {L} = {=2*L} m (die Verschiebung ist wieder null)."),
          w("Son bölüm: 0 → {e} m. Toplam yol = {=2*L} + {e} = {y} m.", "Last part: 0 → {e} m. Total distance = {=2*L} + {e} = {y} m.", "Letzter Abschnitt: 0 → {e} m. Gesamtweg = {=2*L} + {e} = {y} m.")]),
      },
      { // k5 oyuncak tren: önce geri gider, bekler, sonra ileri gider (negatif konum)
        vars: { a: { values: [2, 3, 4] }, b: { values: [3, 5, 6] }, y: "2 * a + b" },
        where: dist(["y", "b", "a + b", "abs(b - a)", "2 * b + a"]),
        answer: "y", distractors: ["b", "a + b", "abs(b - a)", "2 * b + a"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [4, -v.a], [7, -v.a], [15, v.b]], xmax: 17, ymax: v.b + 1.5, ymin: -v.a - 1.5, xt: [4, 7, 15], yt: [-v.a, v.b], alt: FC(f, "oyuncak tren rayı", "toy train track", "Spielzeugbahn") }),
        text: X((w) => w("Düz bir rayda hareket eden oyuncak trenin konum–zaman grafiği şekildeki gibidir. Tren önce geri geri gidip bir süre duruyor, sonra ileri doğru hareket ediyor. Tren 15 s içinde toplam kaç m yol almıştır?",
          "The position–time graph of a toy train on a straight track is shown. The train first reverses, stops for a while, then moves forwards. What total distance, in m, does the train travel in the 15 s?",
          "Das Ort-Zeit-Diagramm einer Spielzeugbahn auf geraden Schienen ist abgebildet. Der Zug fährt zuerst rückwärts, hält eine Weile und fährt dann vorwärts. Welchen Weg in m legt er in den 15 s insgesamt zurück?")),
        steps: X((w) => [
          w("Geri gidiş: 0 → −{a} m, yol {a} m.", "Reversing: 0 → −{a} m, distance {a} m.", "Rückwärts: 0 → −{a} m, Weg {a} m."),
          w("İleri gidiş: −{a} → {b} m, yol {a} + {b} = {=a+b} m. Toplam yol = {a} + {=a+b} = {y} m.", "Forwards: −{a} → {b} m, distance {a} + {b} = {=a+b} m. Total distance = {a} + {=a+b} = {y} m.", "Vorwärts: −{a} → {b} m, Weg {a} + {b} = {=a+b} m. Gesamtweg = {a} + {=a+b} = {y} m.")]),
      },
    ],
  });

  QB.add({
    id: "fiz9-hareket-konum-grafik-ortalama-orta", subject: "fizik", topic: "hareket", grade: 9, level: 2,
    aile: "k9p3-konum-grafik",
    unit: "m/s", decimals: 0,
    scenarios: [
      { // k1 bisikletli: gider, bekler, devam eder → ortalama sürat
        vars: { vb: { values: [4, 5, 6] }, t3: { values: [40, 50, 60] }, x3: "vb * t3", x1: "x3 / 2", t1: "0.3 * t3", t2: "0.5 * t3", y: "x3 / t3" },
        where: dist(["y", "x3 / (t3 - t2 + t1)", "x1 / t1", "x3 / t1", "x1 / t3"]),
        answer: "y", distractors: ["x3 / (t3 - t2 + t1)", "x1 / t1", "x3 / t1", "x1 / t3"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.t2, v.x1], [v.t3, v.x3]], xmax: v.t3 * 1.15, ymax: v.x3 * 1.2, xt: [v.t1, v.t2, v.t3], yt: [v.x1, v.x3], alt: FC(f, "bisikletli, ışıkta bekleme", "cyclist, wait at a light", "Radfahrer, Halt an der Ampel") }),
        text: X((w) => w("Düz bir caddede giden bir bisikletli, yolda bir trafik ışığında bir süre bekliyor. Bisikletlinin konum–zaman grafiği şekildeki gibi olduğuna göre t = 0 ile t = {t3} s arasındaki ortalama sürati kaç m/s'dir?",
          "A cyclist on a straight street waits at a traffic light for a while. Using the position–time graph shown, what is the cyclist's average speed, in m/s, between t = 0 and t = {t3} s?",
          "Ein Radfahrer auf einer geraden Straße wartet eine Weile an einer Ampel. Wie groß ist laut dem abgebildeten Ort-Zeit-Diagramm seine Durchschnittsgeschwindigkeit (Bahngeschwindigkeit) zwischen t = 0 und t = {t3} s in m/s?")),
        steps: X((w) => [
          w("Toplam yol: 0 → {x1} → {x3} m, yani {x3} m. Bekleme süresi de toplam süreye katılır: {t3} s.", "Total distance: 0 → {x1} → {x3} m, i.e. {x3} m. The waiting time counts in the total time: {t3} s.", "Gesamtweg: 0 → {x1} → {x3} m, also {x3} m. Die Wartezeit zählt zur Gesamtzeit: {t3} s."),
          w("Ortalama sürat = toplam yol / toplam süre = {x3} / {t3} = {y} m/s.", "Average speed = total distance / total time = {x3} / {t3} = {y} m/s.", "Durchschnittliche Bahngeschwindigkeit = Gesamtweg / Gesamtzeit = {x3} / {t3} = {y} m/s.")]),
      },
      { // k2 koşucu: ters soru — ortalama sürat verilmiş, son konum bilinmiyor
        unit: "m",
        vars: { vb: { values: [2, 3, 4] }, T: { values: [40, 50, 60] }, x1: { values: [60, 80, 100, 120] }, t1: "T / 2", x3: "2 * x1 - vb * T", y: "x3" },
        where: ["x3 > 0", "x3 < x1 - 5", ...dist(["y", "vb * T - x1", "vb * T", "x1 - vb * T / 2", "2 * x1"])],
        answer: "y", distractors: ["vb * T - x1", "vb * T", "x1 - vb * T / 2", "2 * x1"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.T, v.x3]], xmax: v.T * 1.15, ymax: v.x1 * 1.25, xt: [v.t1, v.T], yt: [v.x1], q: [[v.T, v.x3, "?"]], alt: FC(f, "koşucu, düz parkur", "runner, straight course", "Läuferin, gerade Strecke") }),
        text: X((w) => w("Düz bir parkurda koşan bir sporcu, başlangıçtan {x1} m uzaktaki işarete koşup aynı süratle geri dönüyor; t = {T} s'de durduğu noktanın konumu grafikte \"?\" ile gösterilmiştir. Sporcunun t = 0 ile t = {T} s arasındaki ortalama sürati {vb} m/s olduğuna göre, durduğu noktanın başlangıca uzaklığı kaç m'dir?",
          "A runner on a straight course runs to a marker {x1} m from the start and turns back at the same speed; the point where she stops at t = {T} s is marked \"?\" on the graph. Her average speed between t = 0 and t = {T} s is {vb} m/s. How far, in m, from the start does she stop?",
          "Eine Läuferin läuft auf einer geraden Strecke zu einer Markierung {x1} m vom Start und kehrt gleich schnell um; der Punkt, an dem sie bei t = {T} s anhält, ist im Diagramm mit \"?\" markiert. Ihre durchschnittliche Bahngeschwindigkeit zwischen t = 0 und t = {T} s beträgt {vb} m/s. Wie weit vom Start entfernt hält sie an (in m)?")),
        steps: X((w) => [
          w("Toplam yol = ortalama sürat · süre = {vb} · {T} = {=vb*T} m.", "Total distance = average speed · time = {vb} · {T} = {=vb*T} m.", "Gesamtweg = Durchschnittsgeschwindigkeit · Zeit = {vb} · {T} = {=vb*T} m."),
          w("Gidiş {x1} m, dönüşte alınan yol {=vb*T} − {x1} = {=vb*T-x1} m. Son konum = {x1} − {=vb*T-x1} = {y} m.", "Out {x1} m, so the way back is {=vb*T} − {x1} = {=vb*T-x1} m. Final position = {x1} − {=vb*T-x1} = {y} m.", "Hin {x1} m, zurück also {=vb*T} − {x1} = {=vb*T-x1} m. Endposition = {x1} − {=vb*T-x1} = {y} m.")]),
      },
      { // k3 köpek: gider, kısmen geri döner → ortalama hız
        vars: { vh: { values: [1, 2, 3] }, t2: { values: [20, 25, 30] }, r: { values: [10, 20, 30] }, x3: "vh * t2", x1: "x3 + r", t1: "0.6 * t2", y: "x3 / t2" },
        where: dist(["y", "(2 * x1 - x3) / t2", "x1 / t2", "x1 / t1", "r / t2"]),
        answer: "y", distractors: ["(2 * x1 - x3) / t2", "x1 / t2", "x1 / t1", "r / t2"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.t2, v.x3]], xmax: v.t2 * 1.15, ymax: v.x1 * 1.25, xt: [v.t1, v.t2], yt: [v.x3, v.x1], alt: FC(f, "çoban köpeği, sürü kenarı", "sheepdog along the flock", "Hütehund am Herdenrand") }),
        text: X((w) => w("Bir çoban köpeği sürünün kenarı boyunca düz bir hatta koşuyor, sonra bir kuzuyu geri çevirmek için bir miktar geri dönüyor. Köpeğin konum–zaman grafiği şekildeki gibi olduğuna göre t = 0 ile t = {t2} s arasındaki ortalama hızının büyüklüğü kaç m/s'dir?",
          "A sheepdog runs along a straight line beside the flock, then turns back a little to bring a lamb back. Using the position–time graph shown, what is the magnitude of the dog's average velocity, in m/s, between t = 0 and t = {t2} s?",
          "Ein Hütehund läuft auf einer geraden Linie am Rand der Herde entlang und kehrt dann ein Stück um, um ein Lamm zurückzuholen. Wie groß ist laut dem abgebildeten Ort-Zeit-Diagramm der Betrag seiner Durchschnittsgeschwindigkeit (Verschiebung durch Zeit) zwischen t = 0 und t = {t2} s in m/s?")),
        steps: X((w) => [
          w("Ortalama hız için yalnız ilk ve son konum gerekir: yer değiştirme = {x3} − 0 = {x3} m (geri dönüş hesaba yol olarak girmez).", "Average velocity needs only the first and last positions: displacement = {x3} − 0 = {x3} m (the turn-back does not count as distance here).", "Für die Durchschnittsgeschwindigkeit zählen nur Anfangs- und Endort: Verschiebung = {x3} − 0 = {x3} m."),
          w("Ortalama hız = {x3} / {t2} = {y} m/s.", "Average velocity = {x3} / {t2} = {y} m/s.", "Durchschnittsgeschwindigkeit = {x3} / {t2} = {y} m/s.")]),
      },
      { // k4 ters: ortalama sürattan bekleme süresi
        unit: "s",
        vars: { vb: { values: [2, 3, 4] }, x1: { values: [40, 60] }, dx: { values: [30, 40, 60] }, a: { values: [10, 15, 20] }, b: { values: [10, 15] }, x2: "x1 + dx", T: "x2 / vb", y: "T - a - b" },
        where: [isInt("T"), "y >= 5", ...dist(["y", "T", "x2 / vb - a", "T - b", "x1 / vb"])],
        answer: "y", distractors: ["T", "x2 / vb - a", "T - b", "x1 / vb"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.a, v.x1], [v.a + v.y, v.x1], [v.T, v.x2]], xmax: v.T * 1.15, ymax: v.x2 * 1.2, xt: [v.a], yt: [v.x1, v.x2], q: [[v.a + v.y, v.x1, FC(f, "bekleme bitti ?", "wait ends ?", "Warten endet ?")]], alt: FC(f, "posta dağıtıcısı", "postal worker", "Postbotin") }),
        text: X((w) => w("Düz bir sokakta yürüyen posta dağıtıcısı ilk {a} s'de {x1} m gidiyor, bir binanın önünde bir süre bekliyor, sonra {b} s daha yürüyerek {x2} m konumuna ulaşıyor. Dağıtıcının bütün hareket boyunca ortalama sürati {vb} m/s olduğuna göre bina önünde kaç s beklemiştir?",
          "A postal worker walking along a straight street covers {x1} m in the first {a} s, waits in front of a building, then walks another {b} s to reach position {x2} m. If her average speed over the whole trip is {vb} m/s, how many seconds did she wait at the building?",
          "Eine Postbotin geht auf einer geraden Straße in den ersten {a} s {x1} m, wartet vor einem Haus und geht dann noch {b} s bis zur Position {x2} m. Ihre durchschnittliche Bahngeschwindigkeit über den ganzen Weg beträgt {vb} m/s. Wie viele Sekunden hat sie vor dem Haus gewartet?")),
        steps: X((w) => [
          w("Toplam yol {x2} m; toplam süre = yol / ortalama sürat = {x2} / {vb} = {T} s (bekleme dahil).", "Total distance {x2} m; total time = distance / average speed = {x2} / {vb} = {T} s (waiting included).", "Gesamtweg {x2} m; Gesamtzeit = Weg / Durchschnittsgeschwindigkeit = {x2} / {vb} = {T} s (mit Wartezeit)."),
          w("Bekleme = {T} − {a} − {b} = {y} s.", "Waiting time = {T} − {a} − {b} = {y} s.", "Wartezeit = {T} − {a} − {b} = {y} s.")]),
      },
      { // k5 asansör: çıkış, bekleme, iniş → ortalama sürat (ondalıklı)
        decimals: 1,
        vars: { h: { values: [12, 15, 18, 24] }, t1: { values: [8, 10, 12] }, wb: { values: [8, 10, 14] }, T: "2 * t1 + wb", y: "2 * h / T" },
        where: [isInt("y", 1), ...dist(["y", "h / T", "2 * h / (t1 + wb)", "h / t1", "0"], 1)],
        answer: "y", distractors: ["h / T", "2 * h / (t1 + wb)", "h / t1", "0"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.h], [v.t1 + v.wb, v.h], [v.T, 0]], xmax: v.T * 1.15, ymax: v.h * 1.3, xt: [v.t1, v.t1 + v.wb, v.T], yt: [v.h], yl: "h (m)", alt: FC(f, "yük asansörü", "goods lift", "Lastenaufzug") }),
        text: X((w) => w("Bir depodaki yük asansörü zeminden {h} m yükseğe çıkıyor, orada yük boşaltılırken bekliyor ve tekrar zemine iniyor. Yüksekliğin zamanla değişimi grafikteki gibi olduğuna göre asansörün t = 0 ile t = {T} s arasındaki ortalama sürati kaç m/s'dir?",
          "A goods lift in a warehouse rises {h} m from the ground, waits there while it is unloaded and comes back down. Using the height–time graph shown, what is the lift's average speed, in m/s, between t = 0 and t = {T} s?",
          "Ein Lastenaufzug in einem Lager fährt {h} m nach oben, wartet dort beim Entladen und fährt wieder hinunter. Wie groß ist laut dem Höhe-Zeit-Diagramm seine durchschnittliche Bahngeschwindigkeit zwischen t = 0 und t = {T} s in m/s?")),
        steps: X((w) => [
          w("Toplam yol = çıkış + iniş = {h} + {h} = {=2*h} m; toplam süre {T} s (bekleme dahil).", "Total distance = up + down = {h} + {h} = {=2*h} m; total time {T} s (waiting included).", "Gesamtweg = hoch + runter = {h} + {h} = {=2*h} m; Gesamtzeit {T} s (mit Wartezeit)."),
          w("Ortalama sürat = {=2*h} / {T} = {y} m/s (ortalama hız ise sıfırdır, çünkü kabin başladığı yere döndü).", "Average speed = {=2*h} / {T} = {y} m/s (the average velocity is zero, because the car is back where it started).", "Durchschnittliche Bahngeschwindigkeit = {=2*h} / {T} = {y} m/s (die Durchschnittsgeschwindigkeit als Vektor ist null).")]),
      },
    ],
  });

  QB.add({
    id: "fiz9-hareket-konum-grafik-iki-adim-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "k9p3-konum-grafik",
    unit: "", decimals: 0,
    scenarios: [
      { // k1 ortalama sürat / ortalama hız oranı
        vars: { x3: { values: [10, 20, 30] }, r: { values: [2, 3, 5, 7] }, x1: "x3 * (r + 1) / 2", t1: { values: [10, 12, 15] }, t2: "2 * t1", y: "(2 * x1 - x3) / x3" },
        where: dist(["y", "x1 / x3", "x3 / (2 * x1 - x3)", "(x1 + x3) / x3", "2 * x1 / x3"], 1),
        answer: "y", distractors: ["x1 / x3", "x3 / (2 * x1 - x3)", "(x1 + x3) / x3", "2 * x1 / x3"],
        decimals: 1,
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.t2, v.x3]], xmax: v.t2 * 1.15, ymax: v.x1 * 1.25, xt: [v.t1, v.t2], yt: [v.x3, v.x1], alt: FC(f, "kaykaycı, düz rampa yolu", "skateboarder, straight lane", "Skateboarder, gerade Bahn") }),
        text: X((w) => w("Düz bir yolda kaykay süren bir öğrencinin konum–zaman grafiği şekildeki gibidir. Öğrencinin t = 0 ile t = {t2} s arasındaki ortalama süratinin ortalama hızının büyüklüğüne oranı kaçtır?",
          "The position–time graph of a student skateboarding on a straight lane is shown. What is the ratio of the student's average speed to the magnitude of the average velocity between t = 0 and t = {t2} s?",
          "Das Ort-Zeit-Diagramm einer Schülerin, die auf einer geraden Bahn Skateboard fährt, ist abgebildet. Wie groß ist das Verhältnis ihrer durchschnittlichen Bahngeschwindigkeit zum Betrag ihrer Durchschnittsgeschwindigkeit zwischen t = 0 und t = {t2} s?")),
        steps: X((w) => [
          w("Yol: {x1} m gidiş + {=x1-x3} m dönüş = {=2*x1-x3} m. Yer değiştirme: {x3} m.", "Distance: {x1} m out + {=x1-x3} m back = {=2*x1-x3} m. Displacement: {x3} m.", "Weg: {x1} m hin + {=x1-x3} m zurück = {=2*x1-x3} m. Verschiebung: {x3} m."),
          w("Aynı süreye bölündükleri için oran = yol / yer değiştirme = {=2*x1-x3} / {x3} = {y}.", "Both are divided by the same time, so the ratio = distance / displacement = {=2*x1-x3} / {x3} = {y}.", "Beide werden durch dieselbe Zeit geteilt: Verhältnis = Weg / Verschiebung = {=2*x1-x3} / {x3} = {y}.")]),
      },
      { // k2 son bölüm süratiyle devam ederse başlangıca dönüş anı
        unit: "s",
        vars: { u: { values: [2, 3, 4] }, x1: { values: [36, 48, 60] }, t1: { values: [10, 15] }, wb: { values: [5, 10] }, n: { values: [4, 5, 6] }, t2: "t1 + wb", t3: "t2 + n", x3: "x1 - u * n", y: "t3 + x3 / u" },
        where: ["x3 > 4", isInt("x3 / u"), ...dist(["y", "x3 / u", "t3 + x1 / u", "2 * t3", "t3 + x3"])],
        answer: "y", distractors: ["x3 / u", "t3 + x1 / u", "2 * t3", "t3 + x3"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.t2, v.x1], [v.t3, v.x3]], xmax: v.y * 1.1, ymax: v.x1 * 1.25, xt: [v.t1, v.t2, v.t3], yt: [v.x3, v.x1], alt: FC(f, "tekerlekli sandalye, koridor", "wheelchair, corridor", "Rollstuhl, Flur") }),
        text: X((w) => w("Hastane koridorunda düz bir hat boyunca ilerleyen tekerlekli sandalyenin konum–zaman grafiği t = {t3} s'ye kadar şekildeki gibidir. Sandalye son bölümdeki sabit süratiyle aynı yönde hareketini sürdürürse başlangıç noktasına (x = 0) hangi anda (kaçıncı saniyede) ulaşır?",
          "The position–time graph of a wheelchair moving along a straight hospital corridor is shown up to t = {t3} s. If it keeps going in the same direction with the constant speed of the last part, at what time (in s) does it reach the starting point (x = 0)?",
          "Das Ort-Zeit-Diagramm eines Rollstuhls in einem geraden Krankenhausflur ist bis t = {t3} s abgebildet. Wenn er mit der konstanten Geschwindigkeit des letzten Abschnitts in dieselbe Richtung weiterfährt, zu welchem Zeitpunkt (in s) erreicht er den Startpunkt (x = 0)?")),
        steps: X((w) => [
          w("Son bölümde sürat: ({x1} − {x3}) / ({t3} − {t2}) = {=x1-x3} / {n} = {u} m/s, başlangıca doğru.", "Speed in the last part: ({x1} − {x3}) / ({t3} − {t2}) = {=x1-x3} / {n} = {u} m/s, towards the start.", "Geschwindigkeit im letzten Abschnitt: ({x1} − {x3}) / ({t3} − {t2}) = {=x1-x3} / {n} = {u} m/s, Richtung Start."),
          w("Kalan {x3} m için {x3} / {u} = {=x3/u} s gerekir: t = {t3} + {=x3/u} = {y} s.", "The remaining {x3} m take {x3} / {u} = {=x3/u} s: t = {t3} + {=x3/u} = {y} s.", "Für die restlichen {x3} m braucht er {x3} / {u} = {=x3/u} s: t = {t3} + {=x3/u} = {y} s.")]),
      },
      { // k3 tramvay: ikinci bölümde ara bir andaki konum
        unit: "m",
        vars: { v1: { values: [5, 6, 8] }, t1: { values: [20, 30] }, v2: { values: [10, 12, 15] }, d2: { values: [20, 40] }, x1: "v1 * t1", t2: "t1 + d2", x2: "x1 + v2 * d2", q: { values: [1, 3] }, T: "t1 + d2 / 4 * q", y: "x1 + v2 * (T - t1)" },
        where: dist(["y", "x2 * T / t2", "v1 * T", "x1 + (v1 + v2) / 2 * (T - t1)", "x2 - v2 * (T - t1)"]),
        answer: "y", distractors: ["x2 * T / t2", "v1 * T", "x1 + (v1 + v2) / 2 * (T - t1)", "x2 - v2 * (T - t1)"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.t2, v.x2]], xmax: v.t2 * 1.15, ymax: v.x2 * 1.2, xt: [v.t1, v.t2], yt: [v.x1, v.x2], alt: FC(f, "tramvay, düz hat", "tram, straight line", "Straßenbahn, gerade Strecke") }),
        text: X((w) => w("Düz bir hatta duraktan çıkan tramvayın konum–zaman grafiği şekildeki gibidir; tramvay iki bölümün her birinde sabit süratle gidiyor. Tramvay t = {T} s anında duraktan kaç m uzaktadır?",
          "The position–time graph of a tram leaving a stop on a straight line is shown; in each of the two parts the tram moves at constant speed. How far, in m, from the stop is the tram at t = {T} s?",
          "Das Ort-Zeit-Diagramm einer Straßenbahn, die von einer Haltestelle auf gerader Strecke losfährt, ist abgebildet; in jedem der zwei Abschnitte fährt sie mit konstanter Geschwindigkeit. Wie weit in m ist sie zum Zeitpunkt t = {T} s von der Haltestelle entfernt?")),
        steps: X((w) => [
          w("İkinci bölümün sürati (eğim): ({x2} − {x1}) / ({t2} − {t1}) = {=x2-x1} / {d2} = {v2} m/s.", "Speed in the second part (slope): ({x2} − {x1}) / ({t2} − {t1}) = {=x2-x1} / {d2} = {v2} m/s.", "Geschwindigkeit im zweiten Abschnitt (Steigung): ({x2} − {x1}) / ({t2} − {t1}) = {=x2-x1} / {d2} = {v2} m/s."),
          w("t = {t1} s'den sonra {=T-t1} s geçer: x = {x1} + {v2} · {=T-t1} = {y} m.", "After t = {t1} s another {=T-t1} s pass: x = {x1} + {v2} · {=T-t1} = {y} m.", "Nach t = {t1} s vergehen weitere {=T-t1} s: x = {x1} + {v2} · {=T-t1} = {y} m.")]),
      },
      { // k4 ortalama hızdan son konum, oradan toplam yol
        unit: "m",
        vars: { vh: { values: [1, 2] }, T: { values: [30, 40, 50] }, x1: { values: [70, 80, 100] }, t1: "0.6 * T", x3: "vh * T", y: "2 * x1 - x3" },
        where: ["x3 < x1 - 10", ...dist(["y", "x3", "x1", "x1 + x3", "2 * x1"])],
        answer: "y", distractors: ["x3", "x1", "x1 + x3", "2 * x1"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.T, v.x3]], xmax: v.T * 1.15, ymax: v.x1 * 1.25, xt: [v.t1, v.T], yt: [v.x1], q: [[v.T, v.x3, "?"]], alt: FC(f, "elektrikli scooter", "e-scooter", "E-Scooter") }),
        text: X((w) => w("Düz bir bisiklet yolunda giden elektrikli scooterın konum–zaman grafiği şekildeki gibidir; scooter {x1} m'ye kadar gidip aynı yolda geri dönüyor ve son konumu grafikte \"?\" ile gösterilmiştir. Scooterın t = 0 ile t = {T} s arasındaki ortalama hızının büyüklüğü {vh} m/s olduğuna göre bu sürede aldığı toplam yol kaç m'dir?",
          "The position–time graph of an e-scooter on a straight bike lane is shown; it goes as far as {x1} m and comes back along the same lane, and its final position is marked \"?\". The magnitude of its average velocity between t = 0 and t = {T} s is {vh} m/s. What total distance, in m, does it travel in this time?",
          "Das Ort-Zeit-Diagramm eines E-Scooters auf einem geraden Radweg ist abgebildet; er fährt bis {x1} m und kehrt auf demselben Weg zurück, seine Endposition ist mit \"?\" markiert. Der Betrag seiner Durchschnittsgeschwindigkeit zwischen t = 0 und t = {T} s ist {vh} m/s. Welchen Gesamtweg in m legt er in dieser Zeit zurück?")),
        steps: X((w) => [
          w("Ortalama hızdan son konum: yer değiştirme = {vh} · {T} = {x3} m, yani \"?\" = {x3} m.", "From the average velocity: displacement = {vh} · {T} = {x3} m, so \"?\" = {x3} m.", "Aus der Durchschnittsgeschwindigkeit: Verschiebung = {vh} · {T} = {x3} m, also \"?\" = {x3} m."),
          w("Yol = gidiş {x1} m + dönüş ({x1} − {x3}) = {=x1-x3} m → toplam {y} m.", "Distance = out {x1} m + back ({x1} − {x3}) = {=x1-x3} m → total {y} m.", "Weg = hin {x1} m + zurück ({x1} − {x3}) = {=x1-x3} m → insgesamt {y} m.")]),
      },
      { // k5 otobüs: dakika ve km ekseni → km/h
        unit: "km/h",
        vars: { t3: { values: [20, 30, 40, 60] }, x3: { values: [10, 12, 15, 18, 20] }, t1: "t3 * 0.4", t2: "t3 * 0.55", x1: "x3 * 0.5", y: "60 * x3 / t3" },
        where: [isInt("y"), isInt("t1"), isInt("t2"), "y <= 60", ...dist(["y", "x3 / t3", "60 * x3 / (t3 - t2 + t1)", "60 * x1 / t1", "x3 * t3 / 60"])],
        answer: "y", distractors: ["x3 / t3", "60 * x3 / (t3 - t2 + t1)", "60 * x1 / t1", "x3 * t3 / 60"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.t1, v.x1], [v.t2, v.x1], [v.t3, v.x3]], xmax: v.t3 * 1.15, ymax: v.x3 * 1.2, xt: [v.t1, v.t2, v.t3], yt: [v.x1, v.x3], xl: FC(f, "t (dk)", "t (min)", "t (min)"), yl: "x (km)", alt: FC(f, "şehir içi otobüs", "city bus", "Stadtbus") }),
        text: X((w) => w("Düz bir caddede ilerleyen şehir içi otobüsün konum–zaman grafiği şekilde verilmiştir; zaman dakika, konum kilometre cinsindendir. Otobüsün t = 0 ile t = {t3} dk arasındaki ortalama sürati kaç km/h'tir?",
          "The position–time graph of a city bus on a straight avenue is shown; time is in minutes and position in kilometres. What is the bus's average speed, in km/h, between t = 0 and t = {t3} min?",
          "Das Ort-Zeit-Diagramm eines Stadtbusses auf einer geraden Straße ist abgebildet; die Zeit ist in Minuten, der Ort in Kilometern angegeben. Wie groß ist die durchschnittliche Bahngeschwindigkeit des Busses zwischen t = 0 und t = {t3} min in km/h?")),
        steps: X((w) => [
          w("Toplam yol {x3} km; toplam süre {t3} dk = {t3}/60 h = {=t3/60:2} h (durakta bekleme dahil).", "Total distance {x3} km; total time {t3} min = {t3}/60 h = {=t3/60:2} h (stop included).", "Gesamtweg {x3} km; Gesamtzeit {t3} min = {t3}/60 h = {=t3/60:2} h (Halt eingeschlossen)."),
          w("Ortalama sürat = {x3} / ({t3}/60) = {y} km/h.", "Average speed = {x3} / ({t3}/60) = {y} km/h.", "Durchschnittliche Bahngeschwindigkeit = {x3} / ({t3}/60) = {y} km/h.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "k9p3-kapali-yol" (9 | hareket | orta, zor): kapalı yollarda yol ve yer değiştirme
  // =====================================================================================
  // Şekil: o.tip "dik" (a×b), "cember" (yarım tur), "kare" (iki kenar), "ucgen" (iki kenar), "dolap" (çeyrek tur)
  const yolFig = (f, o) => {
    const s = f.svg(320, 200), cx = 160, cy = 100;
    if (o.tip === "dik") {
      const x0 = 70, y0 = 40, w = 180, h = 120;
      s.add(f.rect(x0, y0, w, h, "ghost"), f.arrow(x0, y0 + h, x0 + w, y0 + h, "acc", 8), f.arrow(x0 + w, y0 + h, x0 + w, y0, "acc", 8), f.dashed(x0, y0 + h, x0 + w, y0),
        f.dot(x0, y0 + h, 4), H(f, x0 - 10, y0 + h + 14, "A"), H(f, x0 + w + 12, y0 - 6, "B"), H(f, x0 + w / 2, y0 + h + 16, o.a), H(f, x0 + w + 8, y0 + h / 2, o.b, { a: "start" }));
    } else if (o.tip === "cember" || o.tip === "dolap") {
      const R = 70;
      s.add(f.circle(cx, cy, R, "ghost"), f.dot(cx, cy, 2.5));
      if (o.tip === "cember") s.add(f.path(`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`, "acc"), f.dot(cx - R, cy, 4), f.dot(cx + R, cy, 4), H(f, cx - R - 12, cy + 4, "A"), H(f, cx + R + 12, cy + 4, "B"), f.dashed(cx - R, cy, cx + R, cy));
      else s.add(f.path(`M${cx},${cy + R} A${R},${R} 0 0 0 ${cx + R},${cy}`, "acc"), f.dot(cx, cy + R, 4), f.dot(cx + R, cy, 4), H(f, cx - 4, cy + R + 14, "A"), H(f, cx + R + 12, cy + 4, "B"), f.dashed(cx, cy + R, cx + R, cy), f.line(cx, cy, cx, cy + R, "thin"));
      if (o.r) s.add(H(f, cx - 30, cy - 8, o.r));
    } else if (o.tip === "kare") {
      const x0 = 90, y0 = 30, a = 140;
      s.add(f.rect(x0, y0, a, a, "ghost"), f.arrow(x0, y0 + a, x0 + a, y0 + a, "acc", 8), f.arrow(x0 + a, y0 + a, x0 + a, y0, "acc", 8), f.dashed(x0, y0 + a, x0 + a, y0),
        f.dot(x0, y0 + a, 4), H(f, x0 - 10, y0 + a + 14, "A"), H(f, x0 + a + 12, y0 - 6, "B"), H(f, x0 + a / 2, y0 + a + 16, o.a));
    } else {
      const A = [80, 170], B = [240, 170], C = [160, 31];
      s.add(f.path(`M${A[0]},${A[1]} L${B[0]},${B[1]} L${C[0]},${C[1]} Z`, "ghost"), f.arrow(A[0], A[1], B[0], B[1], "acc", 8), f.arrow(B[0], B[1], C[0], C[1], "acc", 8), f.dashed(A[0], A[1], C[0], C[1]),
        f.dot(A[0], A[1], 4), H(f, A[0] - 12, A[1] + 4, "A"), H(f, C[0], C[1] - 10, "B"), H(f, 160, 186, o.a));
    }
    if (o.cap) s.add(H(f, 8, 16, o.cap, { a: "start", cls: "mut" }));
    return s;
  };

  QB.add({
    id: "fiz9-hareket-kapali-yol-yer-degistirme-orta", subject: "fizik", topic: "hareket", grade: 9, level: 2,
    aile: "k9p3-kapali-yol",
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 dikdörtgen park: iki kenar → köşegen
        vars: { k: { values: [5, 10, 15, 20] }, a: "4 * k", b: "3 * k", y: "5 * k" },
        where: dist(["y", "a + b", "a - b", "(a + b) / 2", "2.5 * k"]),
        answer: "y", distractors: ["a + b", "a - b", "(a + b) / 2", "2.5 * k"],
        figure: (v, f) => yolFig(f, { tip: "dik", a: v.a + " m", b: v.b + " m", cap: FC(f, "dikdörtgen park", "rectangular park", "rechteckiger Park") }),
        text: X((w) => w("Kenarları {a} m ve {b} m olan dikdörtgen bir parkın A köşesinden yürüyüşe başlayan bir kişi, parkın kenarları boyunca önce {a} m'lik, sonra {b} m'lik kenarı yürüyerek B köşesine varıyor. Kişinin yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A person starts walking at corner A of a rectangular park with sides {a} m and {b} m. Walking along the edges, they first cover the {a} m side and then the {b} m side, arriving at corner B. What is the magnitude of the person's displacement, in m?",
          "Eine Person startet an der Ecke A eines rechteckigen Parks mit den Seiten {a} m und {b} m. Sie geht am Rand entlang zuerst die {a}-m-Seite, dann die {b}-m-Seite und kommt an der Ecke B an. Wie groß ist der Betrag ihrer Verschiebung in m?")),
        steps: X((w) => [
          w("Alınan yol {a} + {b} = {=a+b} m'dir, ama yer değiştirme A'dan B'ye düz doğru parçasıdır (köşegen).", "The distance walked is {a} + {b} = {=a+b} m, but the displacement is the straight segment from A to B (the diagonal).", "Der Weg ist {a} + {b} = {=a+b} m, die Verschiebung aber die gerade Strecke von A nach B (Diagonale)."),
          w("Dik üçgende: √({a}² + {b}²) = √{=a*a+b*b} = {y} m.", "Right triangle: √({a}² + {b}²) = √{=a*a+b*b} = {y} m.", "Rechtwinkliges Dreieck: √({a}² + {b}²) = √{=a*a+b*b} = {y} m.")]),
      },
      { // k2 çember pist: yarım tur yolundan yarıçap → çap
        vars: { L: { values: [150, 180, 210, 240, 300] }, r: "L / 3", y: "2 * r" },
        where: dist(["y", "L", "r", "L / 2", "2 * L"]),
        answer: "y", distractors: ["L", "r", "L / 2", "2 * L"],
        figure: (v, f) => yolFig(f, { tip: "cember", cap: FC(f, "dairesel bisiklet pisti (yarım tur)", "circular cycle track (half lap)", "kreisförmige Radbahn (halbe Runde)") }),
        text: X((w) => w("Çember biçimindeki bir bisiklet pistinin A noktasından başlayan bisikletli, pistin yarısını dolaşarak tam karşıdaki B noktasına geliyor ve bu sırada {L} m yol alıyor. Bisikletlinin yer değiştirmesinin büyüklüğü kaç m'dir? (π = 3)",
          "A cyclist starts at point A of a circular cycle track and rides half of the track to point B directly opposite, covering {L} m. What is the magnitude of the cyclist's displacement, in m? (π = 3)",
          "Ein Radfahrer startet am Punkt A einer kreisförmigen Radbahn und fährt eine halbe Runde bis zum gegenüberliegenden Punkt B; dabei legt er {L} m zurück. Wie groß ist der Betrag seiner Verschiebung in m? (π = 3)")),
        steps: X((w) => [
          w("Yarım çember yolu = π·r: {L} = 3·r → r = {r} m.", "Half-circle distance = π·r: {L} = 3·r → r = {r} m.", "Halbkreisweg = π·r: {L} = 3·r → r = {r} m."),
          w("A ile B çapın uçlarıdır: yer değiştirme = 2r = {y} m.", "A and B are the ends of a diameter: displacement = 2r = {y} m.", "A und B sind Enden eines Durchmessers: Verschiebung = 2r = {y} m.")]),
      },
      { // k3 kare oyun alanı: iki kenar → a√2
        decimals: 1,
        vars: { a: { values: [10, 20, 30, 40] }, y: "a * sqrt(2)" },
        where: dist(["y", "2 * a", "a", "a * sqrt(3)", "a / sqrt(2)"], 1),
        answer: "y", distractors: ["2 * a", "a", "a * sqrt(3)", "a / sqrt(2)"],
        figure: (v, f) => yolFig(f, { tip: "kare", a: v.a + " m", cap: FC(f, "kare oyun alanı", "square playground", "quadratischer Spielplatz") }),
        text: X((w) => w("Kenar uzunluğu {a} m olan kare biçimli bir oyun alanının A köşesinden koşmaya başlayan bir çocuk, alanın iki kenarı boyunca koşarak B köşesine varıyor. Çocuğun yer değiştirmesinin büyüklüğü kaç m'dir? (√2 ≈ 1,41)",
          "A child starts running at corner A of a square playground of side {a} m and runs along two of its sides to corner B. What is the magnitude of the child's displacement, in m? (√2 ≈ 1.41)",
          "Ein Kind startet an der Ecke A eines quadratischen Spielplatzes mit {a} m Seitenlänge und läuft zwei Seiten entlang bis zur Ecke B. Wie groß ist der Betrag seiner Verschiebung in m? (√2 ≈ 1,41)")),
        steps: X((w) => [
          w("Yol: {a} + {a} = {=2*a} m. A ve B karenin karşı köşeleridir.", "Distance: {a} + {a} = {=2*a} m. A and B are opposite corners of the square.", "Weg: {a} + {a} = {=2*a} m. A und B sind gegenüberliegende Ecken."),
          w("Yer değiştirme = köşegen = {a}·√2 ≈ {y} m.", "Displacement = diagonal = {a}·√2 ≈ {y} m.", "Verschiebung = Diagonale = {a}·√2 ≈ {y} m.")]),
      },
      { // k4 eşkenar üçgen bahçe: çevreden kenar, iki kenar → bir kenar
        vars: { C: { values: [90, 120, 150, 180] }, a: "C / 3", y: "a" },
        where: dist(["y", "2 * a", "C", "C / 2", "a * sqrt(3)"]),
        answer: "y", distractors: ["2 * a", "C", "C / 2", "a * sqrt(3)"],
        figure: (v, f) => yolFig(f, { tip: "ucgen", a: FC(f, "çevre " + v.C + " m", "perimeter " + v.C + " m", "Umfang " + v.C + " m"), cap: FC(f, "eşkenar üçgen çiçek bahçesi", "equilateral flower bed", "gleichseitiges Blumenbeet") }),
        text: X((w) => w("Çevresi {C} m olan eşkenar üçgen biçimli bir çiçek bahçesinin A köşesinden yürümeye başlayan bahçıvan, bahçenin iki kenarını yürüyerek B köşesine geliyor. Bahçıvanın yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A gardener starts at corner A of an equilateral triangular flower bed with perimeter {C} m and walks along two of its sides to corner B. What is the magnitude of the gardener's displacement, in m?",
          "Eine Gärtnerin startet an der Ecke A eines gleichseitigen dreieckigen Blumenbeets mit {C} m Umfang und geht zwei Seiten entlang bis zur Ecke B. Wie groß ist der Betrag ihrer Verschiebung in m?")),
        steps: X((w) => [
          w("Bir kenar = {C} / 3 = {a} m; alınan yol 2·{a} = {=2*a} m.", "One side = {C} / 3 = {a} m; distance walked 2·{a} = {=2*a} m.", "Eine Seite = {C} / 3 = {a} m; Weg 2·{a} = {=2*a} m."),
          w("A ile B arasındaki doğru parçası üçgenin üçüncü kenarıdır: yer değiştirme = {y} m.", "The segment from A to B is the third side: displacement = {y} m.", "Die Strecke von A nach B ist die dritte Seite: Verschiebung = {y} m.")]),
      },
      { // k5 dönme dolap: çeyrek tur yolundan yarıçap → r√2
        decimals: 1,
        vars: { Y: { values: [15, 18, 24, 30] }, r: "Y / 1.5", y: "r * sqrt(2)" },
        where: dist(["y", "Y", "r", "2 * r", "Y * sqrt(2)"], 1),
        answer: "y", distractors: ["Y", "r", "2 * r", "Y * sqrt(2)"],
        figure: (v, f) => yolFig(f, { tip: "dolap", r: "r", cap: FC(f, "dönme dolap kabini (çeyrek tur)", "Ferris wheel cabin (quarter turn)", "Riesenradgondel (Vierteldrehung)") }),
        text: X((w) => w("Bir dönme dolabın en alttaki A noktasında bulunan kabini, dolap çeyrek tur döndüğünde B noktasına geliyor ve bu sırada {Y} m yol alıyor. Kabinin yer değiştirmesinin büyüklüğü kaç m'dir? (π = 3, √2 ≈ 1,41)",
          "A Ferris wheel cabin at the lowest point A reaches point B when the wheel turns a quarter turn, covering {Y} m. What is the magnitude of the cabin's displacement, in m? (π = 3, √2 ≈ 1.41)",
          "Eine Riesenradgondel am tiefsten Punkt A erreicht nach einer Vierteldrehung den Punkt B und legt dabei {Y} m zurück. Wie groß ist der Betrag ihrer Verschiebung in m? (π = 3, √2 ≈ 1,41)")),
        steps: X((w) => [
          w("Çeyrek çember yolu = 2πr/4 = 1,5·r: {Y} = 1,5·r → r = {r} m.", "Quarter-circle distance = 2πr/4 = 1.5·r: {Y} = 1.5·r → r = {r} m.", "Viertelkreisweg = 2πr/4 = 1,5·r: {Y} = 1,5·r → r = {r} m."),
          w("A ve B merkeze dik iki yarıçapın ucudur: yer değiştirme = r·√2 ≈ {y} m.", "A and B are the ends of two perpendicular radii: displacement = r·√2 ≈ {y} m.", "A und B sind Enden zweier senkrechter Radien: Verschiebung = r·√2 ≈ {y} m.")]),
      },
    ],
  });

  QB.add({
    id: "fiz9-hareket-kapali-yol-ortalama-hiz-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "k9p3-kapali-yol",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 dikdörtgen park: sürat → süre → ortalama hız
        vars: { k: { values: [10, 20, 30] }, a: "4 * k", b: "3 * k", v: { values: [1.4, 2.1, 2.8] }, t: "(a + b) / v", y: "5 * k / t" },
        where: [isInt("t"), ...dist(["y", "v", "(a - b) / t", "v / 2", "5 * k / (a + b)"], 1)],
        answer: "y", distractors: ["v", "(a - b) / t", "v / 2", "5 * k / (a + b)"],
        figure: (v, f) => yolFig(f, { tip: "dik", a: v.a + " m", b: v.b + " m", cap: FC(f, "fabrika bahçesi, bekçi turu", "factory yard, guard's round", "Fabrikhof, Wachrunde") }),
        text: X((w) => w("Kenarları {a} m ve {b} m olan dikdörtgen bir fabrika bahçesinde bekçi, A köşesinden başlayıp sabit {v} m/s süratle önce {a} m'lik, sonra {b} m'lik kenarı yürüyerek B köşesine varıyor. Bekçinin ortalama hızının büyüklüğü kaç m/s'dir?",
          "In a rectangular factory yard with sides {a} m and {b} m, a guard starts at corner A and walks at a constant {v} m/s first along the {a} m side and then along the {b} m side to corner B. What is the magnitude of the guard's average velocity, in m/s?",
          "In einem rechteckigen Fabrikhof mit den Seiten {a} m und {b} m startet ein Wachmann an der Ecke A und geht mit konstant {v} m/s zuerst die {a}-m-Seite, dann die {b}-m-Seite entlang bis zur Ecke B. Wie groß ist der Betrag seiner Durchschnittsgeschwindigkeit in m/s?")),
        steps: X((w) => [
          w("Süre: yol / sürat = ({a} + {b}) / {v} = {t} s.", "Time: distance / speed = ({a} + {b}) / {v} = {t} s.", "Zeit: Weg / Geschwindigkeit = ({a} + {b}) / {v} = {t} s."),
          w("Yer değiştirme = √({a}² + {b}²) = {=5*k} m; ortalama hız = {=5*k} / {t} = {y} m/s.", "Displacement = √({a}² + {b}²) = {=5*k} m; average velocity = {=5*k} / {t} = {y} m/s.", "Verschiebung = √({a}² + {b}²) = {=5*k} m; Durchschnittsgeschwindigkeit = {=5*k} / {t} = {y} m/s.")]),
      },
      { // k2 atletizm pisti yarım tur: ortalama hız = 2v/π
        vars: { r: { values: [20, 30, 40] }, v: { values: [3, 4.5, 6, 7.5] }, t: "3 * r / v", y: "2 * r / t" },
        where: [isInt("t", 1), ...dist(["y", "v", "v / 2", "4 * r / t", "r / t"], 1)],
        answer: "y", distractors: ["v", "v / 2", "4 * r / t", "r / t"],
        figure: (v, f) => yolFig(f, { tip: "cember", r: "r = " + v.r + " m", cap: FC(f, "dairesel koşu parkuru", "circular running track", "kreisförmige Laufbahn") }),
        text: X((w) => w("Yarıçapı {r} m olan çember biçimli bir koşu parkurunda A noktasından başlayan koşucu, sabit {v} m/s süratle parkurun yarısını koşarak tam karşıdaki B noktasına geliyor. Koşucunun A'dan B'ye ortalama hızının büyüklüğü kaç m/s'dir? (π = 3)",
          "On a circular running track of radius {r} m a runner starts at A and runs half the track at a constant {v} m/s to point B directly opposite. What is the magnitude of the runner's average velocity from A to B, in m/s? (π = 3)",
          "Auf einer kreisförmigen Laufbahn mit {r} m Radius startet eine Läuferin bei A und läuft mit konstant {v} m/s eine halbe Runde bis zum gegenüberliegenden Punkt B. Wie groß ist der Betrag ihrer Durchschnittsgeschwindigkeit von A nach B in m/s? (π = 3)")),
        steps: X((w) => [
          w("Yol = π·r = 3·{r} = {=3*r} m; süre = {=3*r} / {v} = {t} s.", "Distance = π·r = 3·{r} = {=3*r} m; time = {=3*r} / {v} = {t} s.", "Weg = π·r = 3·{r} = {=3*r} m; Zeit = {=3*r} / {v} = {t} s."),
          w("Yer değiştirme = çap = {=2*r} m; ortalama hız = {=2*r} / {t} = {y} m/s.", "Displacement = diameter = {=2*r} m; average velocity = {=2*r} / {t} = {y} m/s.", "Verschiebung = Durchmesser = {=2*r} m; Durchschnittsgeschwindigkeit = {=2*r} / {t} = {y} m/s.")]),
      },
      { // k3 kare havuz kenarı: üç kenar → bir kenar
        vars: { a: { values: [12, 15, 20, 25] }, v: { values: [1.5, 3, 4.5] }, t: "3 * a / v", y: "a / t" },
        where: [isInt("t"), ...dist(["y", "v", "a * sqrt(2) / t", "v / 2", "3 * a / (t + a)"], 1)],
        answer: "y", distractors: ["v", "a * sqrt(2) / t", "v / 2", "3 * a / (t + a)"],
        figure: (v, f) => yolFig(f, { tip: "kare", a: v.a + " m", cap: FC(f, "kare havuz, cankurtaran", "square pool, lifeguard", "quadratisches Becken, Rettungsschwimmer") }),
        text: X((w) => w("Kenarı {a} m olan kare biçimli bir havuzun bir köşesinden yürümeye başlayan cankurtaran, havuzun kenarı boyunca sabit {v} m/s süratle üç kenarı yürüyüp duruyor. Cankurtaranın ortalama hızının büyüklüğü kaç m/s'dir?",
          "A lifeguard starts at one corner of a square pool of side {a} m and walks around the edge at a constant {v} m/s along three sides, then stops. What is the magnitude of the lifeguard's average velocity, in m/s?",
          "Ein Rettungsschwimmer startet an einer Ecke eines quadratischen Beckens mit {a} m Seitenlänge und geht mit konstant {v} m/s drei Seiten am Rand entlang, dann bleibt er stehen. Wie groß ist der Betrag seiner Durchschnittsgeschwindigkeit in m/s?")),
        steps: X((w) => [
          w("Yol 3·{a} = {=3*a} m; süre = {=3*a} / {v} = {t} s.", "Distance 3·{a} = {=3*a} m; time = {=3*a} / {v} = {t} s.", "Weg 3·{a} = {=3*a} m; Zeit = {=3*a} / {v} = {t} s."),
          w("Üç kenardan sonra başlangıca komşu köşedesiniz: yer değiştirme = {a} m; ortalama hız = {a} / {t} = {y} m/s.", "After three sides he is at the corner next to the start: displacement = {a} m; average velocity = {a} / {t} = {y} m/s.", "Nach drei Seiten steht er an der Nachbarecke des Starts: Verschiebung = {a} m; Durchschnittsgeschwindigkeit = {a} / {t} = {y} m/s.")]),
      },
      { // k4 ters: üçgen parkur, ortalama hız verilmiş → sürat
        vars: { a: { values: [60, 80, 100] }, vh: { values: [1, 1.5, 2, 2.5] }, t: "a / vh", y: "2 * a / t" },
        where: [isInt("t"), ...dist(["y", "vh", "vh / 2", "3 * vh", "1.5 * vh"], 1)],
        answer: "y", distractors: ["vh", "vh / 2", "3 * vh", "1.5 * vh"],
        figure: (v, f) => yolFig(f, { tip: "ucgen", a: FC(f, "kenar " + v.a + " m", "side " + v.a + " m", "Seite " + v.a + " m"), cap: FC(f, "eşkenar üçgen kros parkuru", "equilateral cross-country loop", "gleichseitige Crosslaufstrecke") }),
        text: X((w) => w("Kenarı {a} m olan eşkenar üçgen biçimli bir kros parkurunda bir sporcu A köşesinden başlayıp sabit süratle iki kenarı koşarak B köşesine varıyor. Sporcunun ortalama hızının büyüklüğü {vh} m/s olduğuna göre sürati kaç m/s'dir?",
          "On an equilateral triangular cross-country loop of side {a} m, an athlete starts at corner A and runs at constant speed along two sides to corner B. The magnitude of her average velocity is {vh} m/s. What is her speed, in m/s?",
          "Auf einer gleichseitigen dreieckigen Crosslaufstrecke mit {a} m Seitenlänge startet eine Sportlerin an der Ecke A und läuft mit konstanter Geschwindigkeit zwei Seiten bis zur Ecke B. Der Betrag ihrer Durchschnittsgeschwindigkeit ist {vh} m/s. Wie groß ist ihre Bahngeschwindigkeit in m/s?")),
        steps: X((w) => [
          w("Yer değiştirme = A ile B arası = {a} m; süre = {a} / {vh} = {t} s.", "Displacement = A to B = {a} m; time = {a} / {vh} = {t} s.", "Verschiebung = A nach B = {a} m; Zeit = {a} / {vh} = {t} s."),
          w("Alınan yol = 2·{a} = {=2*a} m; sürat = {=2*a} / {t} = {y} m/s.", "Distance = 2·{a} = {=2*a} m; speed = {=2*a} / {t} = {y} m/s.", "Weg = 2·{a} = {=2*a} m; Bahngeschwindigkeit = {=2*a} / {t} = {y} m/s.")]),
      },
      { // k5 dönme dolap çeyrek tur: sürat → ortalama hız
        decimals: 2,
        vars: { r: { values: [10, 20, 30] }, v: { values: [0.3, 0.45, 0.6] }, t: "1.5 * r / v", y: "r * sqrt(2) / t" },
        where: [isInt("t"), ...dist(["y", "v", "r / t", "2 * r / t", "v * sqrt(2)"], 2)],
        answer: "y", distractors: ["v", "r / t", "2 * r / t", "v * sqrt(2)"],
        figure: (v, f) => yolFig(f, { tip: "dolap", r: "r = " + v.r + " m", cap: FC(f, "dönme dolap (çeyrek tur)", "Ferris wheel (quarter turn)", "Riesenrad (Vierteldrehung)") }),
        text: X((w) => w("Yarıçapı {r} m olan bir dönme dolabın kabinleri sabit {v} m/s süratle dönüyor. En alttaki A noktasından geçen bir kabin, çeyrek tur sonra B noktasına geliyor. Kabinin A'dan B'ye ortalama hızının büyüklüğü kaç m/s'dir? (π = 3, √2 ≈ 1,41)",
          "The cabins of a Ferris wheel of radius {r} m move at a constant {v} m/s. A cabin passing the lowest point A reaches point B a quarter turn later. What is the magnitude of the cabin's average velocity from A to B, in m/s? (π = 3, √2 ≈ 1.41)",
          "Die Gondeln eines Riesenrads mit {r} m Radius bewegen sich mit konstant {v} m/s. Eine Gondel, die den tiefsten Punkt A passiert, erreicht nach einer Vierteldrehung den Punkt B. Wie groß ist der Betrag ihrer Durchschnittsgeschwindigkeit von A nach B in m/s? (π = 3, √2 ≈ 1,41)")),
        steps: X((w) => [
          w("Çeyrek tur yolu = 2πr/4 = 1,5·{r} = {=1.5*r} m; süre = {=1.5*r} / {v} = {t} s.", "Quarter-turn distance = 2πr/4 = 1.5·{r} = {=1.5*r} m; time = {=1.5*r} / {v} = {t} s.", "Weg einer Vierteldrehung = 2πr/4 = 1,5·{r} = {=1.5*r} m; Zeit = {=1.5*r} / {v} = {t} s."),
          w("Yer değiştirme = {r}·√2 ≈ {=r*sqrt(2):1} m; ortalama hız ≈ {=r*sqrt(2):1} / {t} = {y} m/s.", "Displacement = {r}·√2 ≈ {=r*sqrt(2):1} m; average velocity ≈ {=r*sqrt(2):1} / {t} = {y} m/s.", "Verschiebung = {r}·√2 ≈ {=r*sqrt(2):1} m; Durchschnittsgeschwindigkeit ≈ {=r*sqrt(2):1} / {t} = {y} m/s.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "k9p3-hiz-toplama" (9 | hareket | zor): aynı doğrultudaki hızların toplanması (FİZ.9.2.3)
  // =====================================================================================
  const hizFig = (f, o) => {
    const s = f.svg(320, 170);
    if (o.tip === "merdiven") {
      s.add(f.line(40, 140, 260, 40), f.line(40, 152, 260, 52, "thin"), f.ground(10, 60, 152), f.line(260, 52, 310, 52), f.kisi(150, 92, 40, 1),
        f.arrow(200, 98, 250, 76, "acc", 8), H(f, 250, 104, o.e1, { a: "start" }), H(f, 70, 40, o.e2, { a: "start" }));
    } else if (o.tip === "nehir") {
      s.add(f.su(10, 310, 110), f.rect(14, 96, 26, 14, "obj"), f.rect(280, 96, 26, 14, "obj"), f.simgeBuyuk("boat", 110, 96, 1.2),
        f.arrow(170, 140, 240, 140, "acc", 8), H(f, 205, 158, o.e1), f.dimH(27, 293, 72, o.e2), H(f, 27, 128, "A"), H(f, 293, 128, "B"));
    } else if (o.tip === "ucak") {
      s.add(f.dot(40, 120, 4), f.dot(280, 120, 4), H(f, 40, 138, "A"), H(f, 280, 138, "B"), f.dashed(40, 120, 280, 120), f.poly([[96, 100], [150, 96], [160, 100], [150, 104]], "obj"), f.poly([[124, 98], [116, 80], [126, 80], [136, 98]], "obj"), f.poly([[124, 102], [116, 120], [126, 120], [136, 102]], "obj"),
        f.arrow(60, 40, 130, 40, "acc", 8), H(f, 95, 28, o.e1), f.dimH(40, 280, 156, o.e2, true));
    } else if (o.tip === "tren") {
      s.add(f.line(10, 130, 310, 130), f.simgeBuyuk("train", 160, 100, 2.4), f.arrow(220, 46, 290, 46, "acc", 8), H(f, 255, 34, o.e1), f.arrow(140, 70, 180, 70, "acc", 7), H(f, 160, 58, o.e2));
    } else {
      s.add(f.rect(40, 110, 240, 12, "ghost", 6), f.circle(46, 116, 6), f.circle(274, 116, 6), f.ground(10, 310, 140), f.kisi(120, 110, 40, 1),
        f.arrow(170, 96, 240, 96, "acc", 8), H(f, 205, 84, o.e1), f.dimH(40, 280, 158, o.e2, false));
    }
    if (o.cap) s.add(H(f, 8, 16, o.cap, { a: "start", cls: "mut" }));
    return s;
  };

  QB.add({
    id: "fiz9-hareket-hiz-toplama-iki-adim-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "k9p3-hiz-toplama",
    unit: "s", decimals: 0,
    scenarios: [
      { // k1 yürüyen merdiven: durarak t1, merdiven dururken yürüyerek t2 → ikisi birlikte
        vars: { p: { values: [1, 2, 3, 4, 5] }, t1: "pick(p, 30, 40, 20, 60, 45)", t2: "pick(p, 60, 60, 30, 90, 90)", y: "t1 * t2 / (t1 + t2)" },
        where: dist(["y", "(t1 + t2) / 2", "t2 - t1", "t1 + t2", "t1 * t2 / (t2 - t1)"]),
        answer: "y", distractors: ["(t1 + t2) / 2", "t2 - t1", "t1 + t2", "t1 * t2 / (t2 - t1)"],
        figure: (v, f) => hizFig(f, { tip: "merdiven", e1: FC(f, "yürüyerek", "walking", "gehend"), e2: FC(f, "yürüyen merdiven", "escalator", "Rolltreppe"), cap: FC(f, "AVM", "shopping centre", "Einkaufszentrum") }),
        text: X((w) => w("Bir alışveriş merkezindeki yürüyen merdivende hiç yürümeden duran bir kişi üst kata {t1} s'de çıkıyor. Merdiven çalışmazken aynı kişi basamaklarda yürüyerek üst kata {t2} s'de çıkıyor. Merdiven çalışırken kişi aynı biçimde yürürse üst kata kaç s'de çıkar?",
          "Standing still on an escalator in a shopping centre, a person reaches the upper floor in {t1} s. When the escalator is switched off, the same person walks up its steps in {t2} s. If the person walks the same way while the escalator is running, how many seconds does it take to reach the upper floor?",
          "Auf einer Rolltreppe in einem Einkaufszentrum erreicht eine Person stehend das obere Stockwerk in {t1} s. Ist die Rolltreppe ausgeschaltet, geht sie die Stufen in {t2} s hinauf. Wie viele Sekunden braucht sie, wenn sie bei laufender Rolltreppe genauso geht?")),
        steps: X((w) => [
          w("Merdiven boyu L ise merdivenin sürati L/{t1}, kişinin merdivene göre sürati L/{t2}; aynı yönde oldukları için yere göre sürat L/{t1} + L/{t2}.", "With escalator length L, the escalator's speed is L/{t1} and the person's speed relative to the steps is L/{t2}; they point the same way, so the speed relative to the ground is L/{t1} + L/{t2}.", "Bei Länge L ist die Rolltreppe L/{t1} schnell, die Person relativ zu den Stufen L/{t2}; gleiche Richtung, also relativ zum Boden L/{t1} + L/{t2}."),
          w("Süre = L / (L/{t1} + L/{t2}) = {t1}·{t2} / ({t1} + {t2}) = {y} s.", "Time = L / (L/{t1} + L/{t2}) = {t1}·{t2} / ({t1} + {t2}) = {y} s.", "Zeit = L / (L/{t1} + L/{t2}) = {t1}·{t2} / ({t1} + {t2}) = {y} s.")]),
      },
      { // k2 nehirde tekne: gidiş akıntıyla, dönüş akıntıya karşı → toplam süre
        vars: { v: { values: [4, 5, 6] }, u: { values: [1, 2] }, d: { values: [600, 1200, 1800, 2400] }, y: "d / (v + u) + d / (v - u)" },
        where: [isInt("d / (v + u)"), isInt("d / (v - u)"), ...dist(["y", "2 * d / v", "2 * d / (v + u)", "2 * d / (v - u)", "d / (v - u) - d / (v + u)"])],
        answer: "y", distractors: ["2 * d / v", "2 * d / (v + u)", "2 * d / (v - u)", "d / (v - u) - d / (v + u)"],
        figure: (v, f) => hizFig(f, { tip: "nehir", e1: FC(f, "akıntı " + v.u + " m/s", "current " + v.u + " m/s", "Strömung " + v.u + " m/s"), e2: v.d + " m", cap: FC(f, "nehir, iki iskele", "river, two piers", "Fluss, zwei Anleger") }),
        text: X((w) => w("Bir nehirde aynı kıyıdaki A ve B iskeleleri arası {d} m'dir ve akıntı A'dan B'ye doğru {u} m/s süratle akıyor. Durgun sudaki sürati {v} m/s olan bir motorlu tekne A'dan B'ye gidip hiç beklemeden A'ya dönüyor. Gidiş-dönüş kaç s sürer?",
          "Piers A and B on the same bank of a river are {d} m apart, and the current flows from A towards B at {u} m/s. A motor boat with a speed of {v} m/s in still water goes from A to B and comes straight back to A. How many seconds does the round trip take?",
          "Die Anleger A und B am selben Flussufer liegen {d} m auseinander; die Strömung fließt mit {u} m/s von A nach B. Ein Motorboot mit {v} m/s in ruhigem Wasser fährt von A nach B und sofort zurück nach A. Wie viele Sekunden dauert die Hin- und Rückfahrt?")),
        steps: X((w) => [
          w("Gidişte hızlar aynı yönde: {v} + {u} = {=v+u} m/s → {d} / {=v+u} = {=d/(v+u)} s.", "Downstream the velocities add: {v} + {u} = {=v+u} m/s → {d} / {=v+u} = {=d/(v+u)} s.", "Stromabwärts addieren sich die Geschwindigkeiten: {v} + {u} = {=v+u} m/s → {d} / {=v+u} = {=d/(v+u)} s."),
          w("Dönüşte zıt yönde: {v} − {u} = {=v-u} m/s → {d} / {=v-u} = {=d/(v-u)} s. Toplam = {y} s.", "Upstream they subtract: {v} − {u} = {=v-u} m/s → {d} / {=v-u} = {=d/(v-u)} s. Total = {y} s.", "Stromaufwärts subtrahieren sie sich: {v} − {u} = {=v-u} m/s → {d} / {=v-u} = {=d/(v-u)} s. Gesamt = {y} s.")]),
      },
      { // k3 uçak ve rüzgâr: gidişte arkadan, dönüşte önden → dakika
        unit: { tr: "dk", en: "min", de: "min" },
        vars: { V: { values: [500, 600, 800] }, u: { values: [100, 200] }, D: { values: [1200, 1800, 2400] }, y: "60 * (D / (V + u) + D / (V - u))" },
        where: [isInt("y"), ...dist(["y", "120 * D / V", "60 * 2 * D / (V + u)", "60 * 2 * D / (V - u)", "D / (V + u) + D / (V - u)"])],
        answer: "y", distractors: ["120 * D / V", "60 * 2 * D / (V + u)", "60 * 2 * D / (V - u)", "D / (V + u) + D / (V - u)"],
        figure: (v, f) => hizFig(f, { tip: "ucak", e1: FC(f, "rüzgâr " + v.u + " km/h", "wind " + v.u + " km/h", "Wind " + v.u + " km/h"), e2: v.D + " km", cap: FC(f, "uçak, A → B → A", "aircraft, A → B → A", "Flugzeug, A → B → A") }),
        text: X((w) => w("Havaya göre sürati {V} km/h olan bir uçak, aralarında {D} km bulunan A ve B şehirleri arasında gidip geliyor. Yol boyunca rüzgâr A'dan B'ye doğru {u} km/h süratle esiyor. Uçağın gidiş-dönüş uçuş süresi toplam kaç dakikadır? (Uçak hep A–B doğrultusunda uçar.)",
          "An aircraft with an airspeed of {V} km/h flies from city A to city B, {D} km apart, and back. Along the route the wind blows from A towards B at {u} km/h. How many minutes does the round-trip flight take in total? (The aircraft always flies along the line AB.)",
          "Ein Flugzeug mit {V} km/h Eigengeschwindigkeit fliegt zwischen den {D} km entfernten Städten A und B hin und zurück. Entlang der Strecke weht der Wind mit {u} km/h von A nach B. Wie viele Minuten dauert der Hin- und Rückflug insgesamt? (Das Flugzeug fliegt stets entlang der Linie AB.)")),
        steps: X((w) => [
          w("Gidiş (arka rüzgâr): {V} + {u} = {=V+u} km/h → {D} / {=V+u} = {=D/(V+u):2} h.", "Out (tailwind): {V} + {u} = {=V+u} km/h → {D} / {=V+u} = {=D/(V+u):2} h.", "Hin (Rückenwind): {V} + {u} = {=V+u} km/h → {D} / {=V+u} = {=D/(V+u):2} h."),
          w("Dönüş (karşı rüzgâr): {V} − {u} = {=V-u} km/h → {=D/(V-u):2} h. Toplam {=D/(V+u)+D/(V-u):2} h = {y} dk.", "Back (headwind): {V} − {u} = {=V-u} km/h → {=D/(V-u):2} h. Total {=D/(V+u)+D/(V-u):2} h = {y} min.", "Zurück (Gegenwind): {V} − {u} = {=V-u} km/h → {=D/(V-u):2} h. Gesamt {=D/(V+u)+D/(V-u):2} h = {y} min.")]),
      },
      { // k4 trende yürüyen yolcu: ileri ve geri yürüyüş → yere göre yer değiştirme
        unit: "m",
        vars: { vt: { values: [10, 15, 20] }, u: { values: [1, 2] }, t1: { values: [20, 30] }, t2: { values: [10, 20] }, y: "(vt + u) * t1 + (vt - u) * t2" },
        where: dist(["y", "vt * (t1 + t2)", "(vt + u) * (t1 + t2)", "u * (t1 - t2)", "(vt + u) * t1 - (vt - u) * t2"]),
        answer: "y", distractors: ["vt * (t1 + t2)", "(vt + u) * (t1 + t2)", "u * (t1 - t2)", "(vt + u) * t1 - (vt - u) * t2"],
        figure: (v, f) => hizFig(f, { tip: "tren", e1: FC(f, "tren " + v.vt + " m/s", "train " + v.vt + " m/s", "Zug " + v.vt + " m/s"), e2: FC(f, "yolcu " + v.u + " m/s", "passenger " + v.u + " m/s", "Fahrgast " + v.u + " m/s"), cap: FC(f, "düz hatta yolcu treni", "passenger train on a straight line", "Personenzug auf gerader Strecke") }),
        text: X((w) => w("Düz bir hatta yere göre {vt} m/s sabit süratle giden bir trende yolcu, trene göre {u} m/s süratle önce {t1} s boyunca trenin gidiş yönünde, sonra {t2} s boyunca ters yönde yürüyor. Bu {=t1+t2} s içinde yolcunun yere göre yer değiştirmesi kaç m'dir?",
          "In a train moving at a constant {vt} m/s relative to the ground on a straight line, a passenger walks at {u} m/s relative to the train, first for {t1} s in the direction of travel and then for {t2} s the other way. What is the passenger's displacement relative to the ground in these {=t1+t2} s, in m?",
          "In einem Zug, der auf gerader Strecke mit konstant {vt} m/s relativ zum Boden fährt, geht ein Fahrgast mit {u} m/s relativ zum Zug zuerst {t1} s in Fahrtrichtung und dann {t2} s in die Gegenrichtung. Wie groß ist seine Verschiebung relativ zum Boden in diesen {=t1+t2} s in m?")),
        steps: X((w) => [
          w("İleri yürürken yere göre hız {vt} + {u} = {=vt+u} m/s → {=(vt+u)*t1} m.", "Walking forwards, velocity relative to the ground {vt} + {u} = {=vt+u} m/s → {=(vt+u)*t1} m.", "Vorwärts: Geschwindigkeit relativ zum Boden {vt} + {u} = {=vt+u} m/s → {=(vt+u)*t1} m."),
          w("Geri yürürken {vt} − {u} = {=vt-u} m/s, yine trenin yönünde → {=(vt-u)*t2} m. Toplam = {y} m.", "Walking backwards {vt} − {u} = {=vt-u} m/s, still in the train's direction → {=(vt-u)*t2} m. Total = {y} m.", "Rückwärts {vt} − {u} = {=vt-u} m/s, immer noch in Fahrtrichtung → {=(vt-u)*t2} m. Gesamt = {y} m.")]),
      },
      { // k5 havalimanı yürüyen bandı (ters): yanında yürüyerek t2, üzerinde yürüyerek t3 → üzerinde durarak
        vars: { p: { values: [1, 2, 3, 4, 5] }, t2: "pick(p, 60, 45, 90, 80, 100)", t3: "pick(p, 40, 30, 60, 48, 75)", y: "t2 * t3 / (t2 - t3)" },
        where: dist(["y", "t2 - t3", "t2 + t3", "t2 * t3 / (t2 + t3)", "(t2 + t3) / 2"]),
        answer: "y", distractors: ["t2 - t3", "t2 + t3", "t2 * t3 / (t2 + t3)", "(t2 + t3) / 2"],
        figure: (v, f) => hizFig(f, { tip: "bant", e1: FC(f, "bant", "walkway", "Laufband"), e2: FC(f, "bant boyu L", "walkway length L", "Bandlänge L"), cap: FC(f, "havalimanı yürüyen bandı", "airport moving walkway", "Rollsteig am Flughafen") }),
        text: X((w) => w("Bir havalimanında yürüyen bandın yanındaki zeminde yürüyen bir yolcu bant boyunca {t2} s'de ilerliyor. Aynı yolcu aynı biçimde bandın üzerinde, bantla aynı yönde yürüdüğünde aynı uzunluğu {t3} s'de alıyor. Yolcu bandın üzerinde hiç yürümeden durursa bu uzunluğu kaç s'de alır?",
          "At an airport a passenger walking on the floor beside a moving walkway covers its length in {t2} s. Walking the same way on the walkway, in its direction of motion, the passenger covers the same length in {t3} s. How many seconds would it take if the passenger stood still on the walkway?",
          "Am Flughafen geht ein Fahrgast auf dem Boden neben einem Rollsteig dessen Länge in {t2} s entlang. Geht er genauso auf dem Rollsteig in dessen Laufrichtung, braucht er {t3} s. Wie viele Sekunden bräuchte er, wenn er auf dem Rollsteig stehen bliebe?")),
        steps: X((w) => [
          w("Bant boyu L: yolcunun sürati L/{t2}; bant üzerinde yere göre sürat L/{t3}. Bandın sürati = L/{t3} − L/{t2}.", "Length L: the passenger's own speed is L/{t2}; on the walkway the speed relative to the ground is L/{t3}. Walkway speed = L/{t3} − L/{t2}.", "Länge L: eigene Geschwindigkeit L/{t2}; auf dem Band relativ zum Boden L/{t3}. Bandgeschwindigkeit = L/{t3} − L/{t2}."),
          w("Durarak: süre = L / (L/{t3} − L/{t2}) = {t2}·{t3} / ({t2} − {t3}) = {y} s.", "Standing still: time = L / (L/{t3} − L/{t2}) = {t2}·{t3} / ({t2} − {t3}) = {y} s.", "Stehend: Zeit = L / (L/{t3} − L/{t2}) = {t2}·{t3} / ({t2} − {t3}) = {y} s.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "k9p3-hedef-ortalama" (9 | hareket | zor): ortalama sürat hedefi ve molalı yolculuk
  // =====================================================================================
  // Etap şekli: düz yol A → B, parçalar [{p: oran, ust, alt}], o.geri: dönüş oku, o.ikon
  const etapFig = (f, o) => {
    const s = f.svg(320, 150), x0 = 30, x1 = 290, y = 90;
    s.add(f.line(x0, y, x1, y), f.dot(x0, y, 4), f.dot(x1, y, 4), H(f, x0, y + 18, "A"), H(f, x1, y + 18, "B"));
    let x = x0;
    o.parca.forEach((p, i) => {
      const xe = x + (x1 - x0) * p.p;
      if (i < o.parca.length - 1) s.add(f.line(xe, y - 6, xe, y + 6));
      if (i === 0 && o.durak) s.add(f.circle(xe, y, 6, "acc"), H(f, xe, y - 32, o.durak, { cls: "mut" }));
      s.add(H(f, (x + xe) / 2, y - 12, p.ust), H(f, (x + xe) / 2, y + 30, p.alt, { cls: "mut" }));
      x = xe;
    });
    s.add(f.simgeBuyuk(o.ikon, x0 + 24, y - 40, 1.1), f.arrow(x0 + 50, y - 40, x0 + 90, y - 40, "acc", 7));
    if (o.geri) s.add(f.arrow(x1 - 10, y + 48, x0 + 10, y + 48, "acc", 7), H(f, (x0 + x1) / 2, y + 60, o.geri, { cls: "mut" }));
    if (o.cap) s.add(H(f, 8, 16, o.cap, { a: "start", cls: "mut" }));
    return s;
  };

  QB.add({
    id: "fiz9-hareket-hedef-ortalama-surat-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "k9p3-hedef-ortalama",
    unit: "km/h", decimals: 0,
    scenarios: [
      { // k1 bisikletli: ilk etap biliniyor, toplam ortalama hedefi → ikinci etap sürati
        vars: { v1: { values: [12, 15, 20, 24] }, t1: { values: [0.5, 1] }, v2: { values: [10, 12, 15, 18, 20, 24, 30] }, tt2: { values: [0.5, 1, 1.5] }, d1: "v1 * t1", d2: "v2 * tt2", vb: "(d1 + d2) / (t1 + tt2)", T: "(d1 + d2) / vb", t2: "T - d1 / v1", y: "d2 / t2" },
        where: ["v1 != v2", "t1 != tt2", isInt("vb"), isInt("d1"), isInt("d2"), isInt("y"), "y >= 6", "y <= 45", ...dist(["y", "2 * vb - v1", "d2 / T", "(d1 + d2) / t2", "vb * d2 / d1"])],
        answer: "y", distractors: ["2 * vb - v1", "d2 / T", "(d1 + d2) / t2", "vb * d2 / d1"],
        figure: (v, f) => etapFig(f, { ikon: "bike", parca: [{ p: v.d1 / (v.d1 + v.d2), ust: v.d1 + " km", alt: v.v1 + " km/h" }, { p: v.d2 / (v.d1 + v.d2), ust: v.d2 + " km", alt: "v = ?" }], cap: FC(f, "bisiklet turu, hedef ortalama " + v.vb + " km/h", "bike tour, target average " + v.vb + " km/h", "Radtour, Zielschnitt " + v.vb + " km/h") }),
        text: X((w) => w("Bir bisikletli {=d1+d2} km'lik düz bir parkurun ilk {d1} km'sini {v1} km/h süratle gidiyor. Bütün parkurdaki ortalama süratinin {vb} km/h olması için kalan {d2} km'yi sabit kaç km/h süratle gitmelidir?",
          "A cyclist rides the first {d1} km of a straight {=d1+d2} km course at {v1} km/h. At what constant speed, in km/h, must the remaining {d2} km be ridden so that the average speed over the whole course is {vb} km/h?",
          "Ein Radfahrer fährt die ersten {d1} km einer geraden {=d1+d2}-km-Strecke mit {v1} km/h. Mit welcher konstanten Geschwindigkeit in km/h muss er die restlichen {d2} km fahren, damit sein Schnitt über die ganze Strecke {vb} km/h beträgt?")),
        steps: X((w) => [
          w("Hedef toplam süre = {=d1+d2} / {vb} = {=T:2} h; ilk etap {d1} / {v1} = {=d1/v1:2} h sürdü.", "Target total time = {=d1+d2} / {vb} = {=T:2} h; the first part took {d1} / {v1} = {=d1/v1:2} h.", "Sollzeit = {=d1+d2} / {vb} = {=T:2} h; der erste Teil dauerte {d1} / {v1} = {=d1/v1:2} h."),
          w("Kalan süre {=t2:2} h: v = {d2} / {=t2:2} = {y} km/h.", "Time left {=t2:2} h: v = {d2} / {=t2:2} = {y} km/h.", "Restzeit {=t2:2} h: v = {d2} / {=t2:2} = {y} km/h.")]),
      },
      { // k2 koşu bandı antrenmanı: süre bölümlü, ortalama hedefi → ikinci bölüm sürati (m/s)
        unit: "m/s", decimals: 1,
        vars: { T: { values: [20, 30, 40] }, t1: { values: [10, 15] }, v1: { values: [2, 2.5, 3, 4] }, vb: { values: [3, 3.5, 4, 5] }, y: "(vb * T - v1 * t1) / (T - t1)" },
        where: ["T > t1", isInt("y", 1), "y >= 1", "y <= 7", ...dist(["y", "2 * vb - v1", "vb * T / (T - t1)", "(vb + v1) / 2", "vb * T / t1 - v1"], 1)],
        answer: "y", distractors: ["2 * vb - v1", "vb * T / (T - t1)", "(vb + v1) / 2", "vb * T / t1 - v1"],
        figure: (v, f) => etapFig(f, { ikon: "person", parca: [{ p: v.t1 / v.T, ust: v.t1 + FC(f, " dk", " min", " min"), alt: v.v1 + " m/s" }, { p: (v.T - v.t1) / v.T, ust: (v.T - v.t1) + FC(f, " dk", " min", " min"), alt: "v = ?" }], cap: FC(f, "koşu antrenmanı, hedef ortalama " + v.vb + " m/s", "running session, target average " + v.vb + " m/s", "Lauftraining, Zielschnitt " + v.vb + " m/s") }),
        text: X((w) => w("Bir atlet {T} dakikalık bir antrenmanda düz bir yolda koşuyor. İlk {t1} dakika {v1} m/s süratle koşan atletin bütün antrenmandaki ortalama süratinin {vb} m/s olması için kalan sürede sabit kaç m/s süratle koşması gerekir?",
          "An athlete runs on a straight road during a {T}-minute session. Having run the first {t1} minutes at {v1} m/s, at what constant speed, in m/s, must she run for the rest of the time so that her average speed for the whole session is {vb} m/s?",
          "Eine Athletin läuft in einem {T}-minütigen Training auf einer geraden Straße. Die ersten {t1} Minuten läuft sie mit {v1} m/s. Mit welcher konstanten Geschwindigkeit in m/s muss sie die restliche Zeit laufen, damit ihr Schnitt über das ganze Training {vb} m/s beträgt?")),
        steps: X((w) => [
          w("Toplam yol hedefi: {vb} · {T}·60 = {=vb*T*60} m; ilk bölümde {v1} · {t1}·60 = {=v1*t1*60} m koşuldu.", "Target total distance: {vb} · {T}·60 = {=vb*T*60} m; the first part covered {v1} · {t1}·60 = {=v1*t1*60} m.", "Ziel-Gesamtweg: {vb} · {T}·60 = {=vb*T*60} m; im ersten Teil {v1} · {t1}·60 = {=v1*t1*60} m."),
          w("Kalan {=vb*T*60-v1*t1*60} m, {=(T-t1)*60} s'de: v = {y} m/s.", "Remaining {=vb*T*60-v1*t1*60} m in {=(T-t1)*60} s: v = {y} m/s.", "Rest {=vb*T*60-v1*t1*60} m in {=(T-t1)*60} s: v = {y} m/s.")]),
      },
      { // k3 tren gecikmesi: arıza beklemesinden sonra tarifeye yetişmek
        vars: { D: { values: [240, 300, 360] }, T: { values: [3, 4] }, d1: { values: [120, 150] }, v1: { values: [80, 100, 120] }, tb: { values: [15, 30] }, t2: "T - d1 / v1 - tb / 60", y: "(D - d1) / t2" },
        where: ["t2 >= 0.5", isInt("y"), "y <= 160", ...dist(["y", "(D - d1) / (T - d1 / v1)", "D / T", "(D - d1) / (T - tb / 60)", "D / t2"])],
        answer: "y", distractors: ["(D - d1) / (T - d1 / v1)", "D / T", "(D - d1) / (T - tb / 60)", "D / t2"],
        figure: (v, f) => etapFig(f, { ikon: "train", durak: FC(f, "arıza", "fault", "Störung"), parca: [{ p: v.d1 / v.D, ust: v.d1 + " km", alt: v.v1 + " km/h" }, { p: (v.D - v.d1) / v.D, ust: (v.D - v.d1) + " km", alt: "v = ?" }], cap: FC(f, "tren, arızada " + v.tb + " dk bekleme", "train, " + v.tb + " min stop for a fault", "Zug, " + v.tb + " min Halt wegen Störung") }),
        text: X((w) => w("Tarifesine göre {D} km'lik düz hattı {T} saatte alması gereken bir tren, ilk {d1} km'yi {v1} km/h süratle gidiyor, sonra bir arıza yüzünden {tb} dakika duruyor. Trenin tarifedeki saatte varması için kalan yolu sabit kaç km/h süratle gitmesi gerekir?",
          "According to the timetable a train should cover a straight {D} km line in {T} hours. It covers the first {d1} km at {v1} km/h, then stops for {tb} minutes because of a fault. At what constant speed, in km/h, must it cover the rest to arrive on time?",
          "Laut Fahrplan soll ein Zug eine gerade {D}-km-Strecke in {T} Stunden zurücklegen. Er fährt die ersten {d1} km mit {v1} km/h und hält dann wegen einer Störung {tb} Minuten. Mit welcher konstanten Geschwindigkeit in km/h muss er den Rest fahren, um pünktlich anzukommen?")),
        steps: X((w) => [
          w("Kullanılan süre: {d1} / {v1} = {=d1/v1:2} h yolculuk + {tb} dk = {=tb/60:2} h bekleme.", "Time used: {d1} / {v1} = {=d1/v1:2} h travelling + {tb} min = {=tb/60:2} h waiting.", "Verbrauchte Zeit: {d1} / {v1} = {=d1/v1:2} h Fahrt + {tb} min = {=tb/60:2} h Halt."),
          w("Kalan süre {T} − {=d1/v1:2} − {=tb/60:2} = {=t2:2} h; v = {=D-d1} / {=t2:2} = {y} km/h.", "Time left {T} − {=d1/v1:2} − {=tb/60:2} = {=t2:2} h; v = {=D-d1} / {=t2:2} = {y} km/h.", "Restzeit {T} − {=d1/v1:2} − {=tb/60:2} = {=t2:2} h; v = {=D-d1} / {=t2:2} = {y} km/h.")]),
      },
      { // k4 bisiklet maratonu: iki etap ve mola → ortalama sürat (mola dahil)
        decimals: 1,
        vars: { v1: { values: [10, 12, 15] }, t1: { values: [30, 40, 60] }, tm: { values: [5, 10, 20] }, v2: { values: [8, 9, 10] }, t2: { values: [20, 30, 40] }, y: "(v1 * t1 + v2 * t2) / (t1 + tm + t2)" },
        where: [isInt("y", 1), ...dist(["y", "(v1 * t1 + v2 * t2) / (t1 + t2)", "(v1 + v2) / 2", "(v1 * t1 + v2 * t2) / (t1 + t2 + 2 * tm)", "(v1 + v2) / 2 * (t1 + t2) / (t1 + tm + t2)"], 1)],
        answer: "y", distractors: ["(v1 * t1 + v2 * t2) / (t1 + t2)", "(v1 + v2) / 2", "(v1 * t1 + v2 * t2) / (t1 + t2 + 2 * tm)", "(v1 + v2) / 2 * (t1 + t2) / (t1 + tm + t2)"],
        figure: (v, f) => etapFig(f, { ikon: "person", parca: [{ p: 0.5, ust: v.t1 + FC(f, " dk", " min", " min"), alt: v.v1 + " km/h" }, { p: 0.12, ust: FC(f, "mola", "break", "Pause"), alt: v.tm + FC(f, " dk", " min", " min") }, { p: 0.38, ust: v.t2 + FC(f, " dk", " min", " min"), alt: v.v2 + " km/h" }], cap: FC(f, "yürüyüş kampı", "hiking camp", "Wanderlager") }),
        text: X((w) => w("Bir izci grubu düz bir orman yolunda önce {t1} dakika {v1} km/h süratle yürüyor, {tm} dakika mola veriyor, sonra {t2} dakika {v2} km/h süratle aynı yönde yürümeye devam ediyor. Grubun mola dahil bütün yürüyüşteki ortalama sürati kaç km/h'tir?",
          "A scout group walks along a straight forest road first for {t1} minutes at {v1} km/h, takes a {tm}-minute break, then walks on in the same direction for {t2} minutes at {v2} km/h. What is the group's average speed, in km/h, over the whole walk including the break?",
          "Eine Pfadfindergruppe geht auf einem geraden Waldweg zuerst {t1} Minuten mit {v1} km/h, macht {tm} Minuten Pause und geht dann {t2} Minuten mit {v2} km/h in dieselbe Richtung weiter. Wie groß ist die durchschnittliche Bahngeschwindigkeit der Gruppe über die ganze Wanderung einschließlich Pause in km/h?")),
        steps: X((w) => [
          w("Yollar: {v1}·{t1}/60 = {=v1*t1/60:2} km ve {v2}·{t2}/60 = {=v2*t2/60:2} km; toplam {=(v1*t1+v2*t2)/60:2} km.", "Distances: {v1}·{t1}/60 = {=v1*t1/60:2} km and {v2}·{t2}/60 = {=v2*t2/60:2} km; total {=(v1*t1+v2*t2)/60:2} km.", "Wege: {v1}·{t1}/60 = {=v1*t1/60:2} km und {v2}·{t2}/60 = {=v2*t2/60:2} km; gesamt {=(v1*t1+v2*t2)/60:2} km."),
          w("Toplam süre mola dahil {=t1+tm+t2} dk = {=(t1+tm+t2)/60:2} h; ortalama sürat = {y} km/h.", "Total time with the break {=t1+tm+t2} min = {=(t1+tm+t2)/60:2} h; average speed = {y} km/h.", "Gesamtzeit mit Pause {=t1+tm+t2} min = {=(t1+tm+t2)/60:2} h; Schnitt = {y} km/h.")]),
      },
      { // k5 kargo dronu: gidiş, teslimat beklemesi, dönüş → ortalama sürat (m/s)
        unit: "m/s", decimals: 1,
        vars: { d: { values: [600, 900, 1200, 1800] }, v1: { values: [10, 12, 15] }, v2: { values: [15, 18, 20] }, tb: { values: [30, 60] }, y: "2 * d / (d / v1 + tb + d / v2)" },
        where: [isInt("d / v1"), isInt("d / v2"), isInt("y", 1), ...dist(["y", "(v1 + v2) / 2", "2 * d / (d / v1 + d / v2)", "0", "d / (d / v1 + tb + d / v2)"], 1)],
        answer: "y", distractors: ["(v1 + v2) / 2", "2 * d / (d / v1 + d / v2)", "0", "d / (d / v1 + tb + d / v2)"],
        figure: (v, f) => etapFig(f, { ikon: "parcel", parca: [{ p: 1, ust: v.d + " m · " + v.v1 + " m/s", alt: FC(f, "teslimatta " + v.tb + " s bekleme", "waits " + v.tb + " s at delivery", "wartet " + v.tb + " s bei Zustellung") }], geri: FC(f, "dönüş " + v.v2 + " m/s", "return " + v.v2 + " m/s", "zurück " + v.v2 + " m/s"), cap: FC(f, "kargo dronu (düz rota)", "delivery drone (straight route)", "Lieferdrohne (gerade Route)") }),
        text: X((w) => w("Bir kargo dronu depodan {d} m uzaktaki teslimat noktasına düz bir rotada {v1} m/s süratle uçuyor, paketi bırakırken {tb} s havada bekliyor ve aynı rotadan {v2} m/s süratle depoya dönüyor. Dronun bütün uçuştaki ortalama sürati kaç m/s'dir?",
          "A delivery drone flies along a straight route from the depot to a drop point {d} m away at {v1} m/s, hovers for {tb} s while releasing the parcel and returns along the same route at {v2} m/s. What is the drone's average speed for the whole flight, in m/s?",
          "Eine Lieferdrohne fliegt auf gerader Route mit {v1} m/s vom Lager zu einem {d} m entfernten Zustellpunkt, schwebt beim Absetzen {tb} s und kehrt auf derselben Route mit {v2} m/s zurück. Wie groß ist ihre durchschnittliche Bahngeschwindigkeit über den ganzen Flug in m/s?")),
        steps: X((w) => [
          w("Süreler: gidiş {d}/{v1} = {=d/v1} s, bekleme {tb} s, dönüş {d}/{v2} = {=d/v2} s → toplam {=d/v1+tb+d/v2} s.", "Times: out {d}/{v1} = {=d/v1} s, hover {tb} s, back {d}/{v2} = {=d/v2} s → total {=d/v1+tb+d/v2} s.", "Zeiten: hin {d}/{v1} = {=d/v1} s, Schweben {tb} s, zurück {d}/{v2} = {=d/v2} s → gesamt {=d/v1+tb+d/v2} s."),
          w("Toplam yol {=2*d} m; ortalama sürat = {=2*d} / {=d/v1+tb+d/v2} = {y} m/s (ortalama hız ise sıfır).", "Total distance {=2*d} m; average speed = {=2*d} / {=d/v1+tb+d/v2} = {y} m/s (the average velocity is zero).", "Gesamtweg {=2*d} m; Schnitt = {=2*d} / {=d/v1+tb+d/v2} = {y} m/s (die Durchschnittsgeschwindigkeit als Vektor ist null).")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "k9p3-ses-uzaklik" (9 | hareket | zor): sabit süratli sesle uzaklık ve sürat ölçme
  // =====================================================================================
  const sesFig = (f, o) => {
    const s = f.svg(320, 170);
    if (o.tip === "simsek") {
      s.add(f.path("M70,20 l-14,34 h14 l-12,34", "acc"), f.circle(80, 18, 14, "ghost"), f.circle(60, 20, 12, "ghost"), f.ground(10, 310, 130), f.kisi(270, 130, 40, -1),
        f.dimH(70, 270, 150, o.e1, true), H(f, 160, 60, o.e2));
    } else if (o.tip === "ray") {
      s.add(f.line(20, 110, 300, 110), f.line(20, 118, 300, 118), f.kisi(40, 106, 34, 1), f.circle(280, 92, 10), H(f, 280, 74, FC(f, "çekiç", "hammer", "Hammer")), f.dimH(40, 280, 144, o.e1, true), H(f, 160, 40, o.e2));
    } else if (o.tip === "kanyon") {
      s.add(f.rect(10, 40, 30, 110, "obj"), f.rect(280, 40, 30, 110, "obj"), f.ground(40, 280, 150), f.kisi(120, 150, 40, 1), H(f, 120, 70, o.e2), f.dimH(40, 280, 30, o.e1));
    } else if (o.tip === "sonar") {
      s.add(f.su(10, 310, 40), f.simgeBuyuk("boat", 160, 30, 1.3), f.balik(200, 92, 34), f.balik(150, 100, 30), f.line(10, 158, 310, 158), f.dashed(160, 44, 160, 156),
        H(f, 214, 120, o.e1, { a: "start" }), H(f, 40, 150, o.e2, { a: "start" }));
    } else {
      s.add(f.line(60, 40, 60, 140), f.line(280, 40, 280, 140), H(f, 60, 30, FC(f, "başlangıç", "start", "Start")), H(f, 280, 30, FC(f, "bitiş", "finish", "Ziel")), f.kisi(70, 120, 34, 1), f.kisi(290, 140, 34, -1),
        f.dimH(60, 280, 158, o.e1, true), H(f, 170, 80, o.e2));
    }
    if (o.cap) s.add(H(f, 8, 14, o.cap, { a: "start", cls: "mut" }));
    return s;
  };

  QB.add({
    id: "fiz9-hareket-ses-uzaklik-iki-adim-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "k9p3-ses-uzaklik",
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 iki şimşek: fırtınanın yaklaşma sürati
        unit: "m/s", decimals: 1,
        vars: { d1: { values: [9, 10, 12, 15] }, d2: { values: [3, 4, 5, 6] }, T: { values: [2, 4, 5] }, y: "340 * (d1 - d2) / (60 * T)" },
        where: [isInt("y", 1), ...dist(["y", "340 * (d1 - d2) / T", "340 * d1 / (60 * T)", "(d1 - d2) / (60 * T)", "340 * (d1 + d2) / (60 * T)"], 1)],
        answer: "y", distractors: ["340 * (d1 - d2) / T", "340 * d1 / (60 * T)", "(d1 - d2) / (60 * T)", "340 * (d1 + d2) / (60 * T)"],
        figure: (v, f) => sesFig(f, { tip: "simsek", e1: "d = ?", e2: "Δt₁ = " + f.n(v.d1) + " s, Δt₂ = " + f.n(v.d2) + " s", cap: FC(f, "yaklaşan fırtına", "approaching storm", "nahendes Gewitter") }),
        text: X((w) => w("Bir kişi şimşeği gördükten {d1} s sonra gök gürültüsünü duyuyor. {T} dakika sonra çakan ikinci şimşekte bu süre {d2} s oluyor. Fırtına kişiye doğru düz bir doğrultuda sabit süratle yaklaştığına göre fırtınanın sürati kaç m/s'dir? (Sesin havadaki sürati 340 m/s; ışığın yolda geçirdiği süre önemsizdir.)",
          "A person hears the thunder {d1} s after seeing a flash of lightning. For a second flash {T} minutes later this delay is {d2} s. The storm approaches the person along a straight line at constant speed. What is the storm's speed, in m/s? (Speed of sound in air 340 m/s; the travel time of light is negligible.)",
          "Eine Person hört den Donner {d1} s, nachdem sie einen Blitz gesehen hat. Bei einem zweiten Blitz {T} Minuten später beträgt diese Verzögerung {d2} s. Das Gewitter nähert sich geradlinig mit konstanter Geschwindigkeit. Wie schnell ist das Gewitter in m/s? (Schallgeschwindigkeit in Luft 340 m/s; die Laufzeit des Lichts ist vernachlässigbar.)")),
        steps: X((w) => [
          w("Uzaklıklar: 340 · {d1} = {=340*d1} m ve 340 · {d2} = {=340*d2} m; fırtına {=340*(d1-d2)} m yaklaşmış.", "Distances: 340 · {d1} = {=340*d1} m and 340 · {d2} = {=340*d2} m; the storm came {=340*(d1-d2)} m closer.", "Entfernungen: 340 · {d1} = {=340*d1} m und 340 · {d2} = {=340*d2} m; das Gewitter kam {=340*(d1-d2)} m näher."),
          w("Sürat = {=340*(d1-d2)} m / ({T}·60 s) = {y} m/s.", "Speed = {=340*(d1-d2)} m / ({T}·60 s) = {y} m/s.", "Geschwindigkeit = {=340*(d1-d2)} m / ({T}·60 s) = {y} m/s.")]),
      },
      { // k2 rayda ve havada ses: iki sesin arasındaki süreden uzaklık
        vars: { dt: { values: [0.75, 1.5, 2.25, 3] }, y: "dt * 340 * 5440 / 5100" },
        where: dist(["y", "340 * dt", "5440 * dt", "dt * 5100", "dt * 340 * 5440 / 5780"]),
        answer: "y", distractors: ["340 * dt", "5440 * dt", "dt * 5100", "dt * 340 * 5440 / 5780"],
        figure: (v, f) => sesFig(f, { tip: "ray", e1: "d = ?", e2: "Δt = " + f.n(v.dt) + " s", cap: FC(f, "çelik ray ve hava", "steel rail and air", "Stahlschiene und Luft") }),
        text: X((w) => w("Bir demiryolu bakım ekibinden bir işçi, uzaktaki arkadaşının rayına çekiçle vurduğu sesi önce kulağını raya dayayarak, {dt} s sonra da havadan duyuyor. Sesin çelik raydaki sürati 5440 m/s, havadaki sürati 340 m/s olduğuna göre iki işçi arasındaki uzaklık kaç m'dir?",
          "A railway maintenance worker, with an ear against the rail, hears a colleague strike the rail with a hammer some distance away, and hears the same blow through the air {dt} s later. The speed of sound is 5440 m/s in the steel rail and 340 m/s in air. How far apart, in m, are the two workers?",
          "Ein Gleisarbeiter hört mit dem Ohr an der Schiene, wie ein entfernter Kollege mit dem Hammer auf die Schiene schlägt, und {dt} s später denselben Schlag durch die Luft. Die Schallgeschwindigkeit beträgt in der Stahlschiene 5440 m/s und in Luft 340 m/s. Wie weit sind die beiden Arbeiter voneinander entfernt (in m)?")),
        steps: X((w) => [
          w("Aynı d uzaklığı için süreler d/340 ve d/5440; fark: d·(1/340 − 1/5440) = {dt} s.", "For the same distance d the times are d/340 and d/5440; difference: d·(1/340 − 1/5440) = {dt} s.", "Für dieselbe Entfernung d sind die Zeiten d/340 und d/5440; Differenz: d·(1/340 − 1/5440) = {dt} s."),
          w("1/340 − 1/5440 = 5100/(340·5440) → d = {dt} · 340 · 5440 / 5100 = {y} m.", "1/340 − 1/5440 = 5100/(340·5440) → d = {dt} · 340 · 5440 / 5100 = {y} m.", "1/340 − 1/5440 = 5100/(340·5440) → d = {dt} · 340 · 5440 / 5100 = {y} m.")]),
      },
      { // k3 kanyon: iki duvardan yankı → genişlik
        vars: { t1: { values: [0.4, 0.6, 0.8, 1] }, t2: { values: [1.2, 1.5, 2] }, y: "170 * (t1 + t2)" },
        where: dist(["y", "340 * (t1 + t2)", "170 * (t2 - t1)", "340 * t2", "170 * t2"]),
        answer: "y", distractors: ["340 * (t1 + t2)", "170 * (t2 - t1)", "340 * t2", "170 * t2"],
        figure: (v, f) => sesFig(f, { tip: "kanyon", e1: FC(f, "genişlik = ?", "width = ?", "Breite = ?"), e2: f.n(v.t1) + " s · " + f.n(v.t2) + " s", cap: FC(f, "dar kanyon", "narrow canyon", "enge Schlucht") }),
        text: X((w) => w("Dik duvarlı dar bir kanyonda iki duvar arasında duran bir dağcı bağırıyor; yankılardan birini {t1} s, diğerini {t2} s sonra duyuyor. Sesin havadaki sürati 340 m/s olduğuna göre kanyonun iki duvarı arasındaki uzaklık kaç m'dir?",
          "A climber standing between the two steep walls of a narrow canyon shouts and hears one echo after {t1} s and the other after {t2} s. The speed of sound in air is 340 m/s. How far apart, in m, are the two walls of the canyon?",
          "Eine Bergsteigerin steht zwischen den zwei steilen Wänden einer engen Schlucht und ruft; ein Echo hört sie nach {t1} s, das andere nach {t2} s. Die Schallgeschwindigkeit in Luft ist 340 m/s. Wie weit sind die beiden Wände voneinander entfernt (in m)?")),
        steps: X((w) => [
          w("Yankıda ses gidip döner: yakın duvar 340·{t1}/2 = {=170*t1} m, uzak duvar 340·{t2}/2 = {=170*t2} m uzakta.", "An echo goes there and back: near wall 340·{t1}/2 = {=170*t1} m, far wall 340·{t2}/2 = {=170*t2} m away.", "Ein Echo legt den Weg hin und zurück: nahe Wand 340·{t1}/2 = {=170*t1} m, ferne Wand 340·{t2}/2 = {=170*t2} m."),
          w("Dağcı duvarların arasında: genişlik = {=170*t1} + {=170*t2} = {y} m.", "The climber is between the walls: width = {=170*t1} + {=170*t2} = {y} m.", "Sie steht zwischen den Wänden: Breite = {=170*t1} + {=170*t2} = {y} m.")]),
      },
      { // k4 balıkçı teknesi sonarı: sürü ve dip yankısı
        vars: { t1: { values: [0.04, 0.06, 0.08] }, t2: { values: [0.12, 0.16, 0.2] }, y: "750 * (t2 - t1)" },
        where: dist(["y", "1500 * (t2 - t1)", "750 * t2", "750 * t1", "1500 * t2"]),
        answer: "y", distractors: ["1500 * (t2 - t1)", "750 * t2", "750 * t1", "1500 * t2"],
        figure: (v, f) => sesFig(f, { tip: "sonar", e1: FC(f, "sürü: " + f.n(v.t1) + " s", "shoal: " + f.n(v.t1) + " s", "Schwarm: " + f.n(v.t1) + " s"), e2: FC(f, "dip: " + f.n(v.t2) + " s", "bottom: " + f.n(v.t2) + " s", "Grund: " + f.n(v.t2) + " s"), cap: FC(f, "balıkçı teknesi sonarı", "fishing boat sonar", "Echolot eines Fischerboots") }),
        text: X((w) => w("Bir balıkçı teknesinin sonarı suya düşey doğrultuda ses gönderiyor. Bir balık sürüsünden gelen yankı {t1} s, deniz tabanından gelen yankı {t2} s sonra alınıyor. Sesin sudaki sürati 1500 m/s olduğuna göre balık sürüsü deniz tabanından kaç m yukarıdadır?",
          "A fishing boat's sonar sends sound straight down into the water. The echo from a shoal of fish returns after {t1} s and the echo from the sea bed after {t2} s. The speed of sound in water is 1500 m/s. How high, in m, above the sea bed is the shoal?",
          "Das Echolot eines Fischerboots sendet Schall senkrecht ins Wasser. Das Echo eines Fischschwarms kommt nach {t1} s, das Echo vom Meeresgrund nach {t2} s zurück. Die Schallgeschwindigkeit in Wasser beträgt 1500 m/s. Wie hoch über dem Grund befindet sich der Schwarm (in m)?")),
        steps: X((w) => [
          w("Derinlikler (gidiş-dönüş yarısı): sürü 1500·{t1}/2 = {=750*t1} m, dip 1500·{t2}/2 = {=750*t2} m.", "Depths (half the round trip): shoal 1500·{t1}/2 = {=750*t1} m, bottom 1500·{t2}/2 = {=750*t2} m.", "Tiefen (halber Hin- und Rückweg): Schwarm 1500·{t1}/2 = {=750*t1} m, Grund 1500·{t2}/2 = {=750*t2} m."),
          w("Sürünün dibe uzaklığı = {=750*t2} − {=750*t1} = {y} m.", "Height of the shoal above the bottom = {=750*t2} − {=750*t1} = {y} m.", "Höhe des Schwarms über dem Grund = {=750*t2} − {=750*t1} = {y} m.")]),
      },
      { // k5 kronometre sesle başlatılınca: gerçek süre ve ortalama sürat
        unit: "m/s", decimals: 2,
        vars: { L: { values: [100, 200] }, tg: { values: [10, 12.5, 20, 25] }, d: { values: [68, 102, 136] }, to: "tg - d / 340", y: "L / tg" },
        where: ["y >= 7", "y <= 10.5", ...dist(["y", "L / to", "L / (to - d / 340)", "(L + d) / tg", "L / (tg + d / 340)"], 2)],
        answer: "y", distractors: ["L / to", "L / (to - d / 340)", "(L + d) / tg", "L / (tg + d / 340)"],
        figure: (v, f) => sesFig(f, { tip: "pist", e1: v.d + FC(f, " m (hakem ile tabanca arası)", " m (timer to starter)", " m (Zeitnehmer zum Starter)"), e2: "L = " + v.L + " m", cap: FC(f, "düz koşu, kronometre sesle", "sprint, stopwatch started by sound", "Sprint, Stoppuhr per Schall gestartet") }),
        text: X((w) => w("{L} m'lik düz koşuda bitiş çizgisindeki görevli, başlangıçtaki tabancanın sesini duyunca kronometreyi başlatıyor ve koşucunun süresini {to} s ölçüyor. Görevli ile tabanca arasındaki uzaklık {d} m, sesin havadaki sürati 340 m/s olduğuna göre koşucunun gerçek ortalama sürati kaç m/s'dir?",
          "In a {L} m sprint the timekeeper at the finish line starts the stopwatch on hearing the starting pistol and measures the runner's time as {to} s. The timekeeper is {d} m from the pistol and the speed of sound in air is 340 m/s. What is the runner's true average speed, in m/s?",
          "Bei einem {L}-m-Sprint startet die Zeitnehmerin am Ziel die Stoppuhr, sobald sie den Startschuss hört, und misst {to} s. Sie steht {d} m von der Pistole entfernt, die Schallgeschwindigkeit in Luft beträgt 340 m/s. Wie groß ist die wahre Durchschnittsgeschwindigkeit des Läufers in m/s?")),
        steps: X((w) => [
          w("Ses görevliye {d}/340 = {=d/340:1} s geç ulaşır; kronometre bu kadar geç başlamıştır: gerçek süre = {to} + {=d/340:1} = {tg} s.", "The sound reaches the timekeeper {d}/340 = {=d/340:1} s late, so the watch started that much late: true time = {to} + {=d/340:1} = {tg} s.", "Der Schall kommt {d}/340 = {=d/340:1} s später an, so spät startete die Uhr: wahre Zeit = {to} + {=d/340:1} = {tg} s."),
          w("Ortalama sürat = {L} / {tg} = {y} m/s.", "Average speed = {L} / {tg} = {y} m/s.", "Durchschnittsgeschwindigkeit = {L} / {tg} = {y} m/s.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "k9p3-olcekli-goruntu" (9 | hareket | zor): ölçekli fotoğraf/video/haritadan sürat
  // =====================================================================================
  const goruntuFig = (f, o) => {
    const s = f.svg(320, 170);
    if (o.tip === "strob") {
      s.add(f.rect(20, 40, 280, 90, "ghost", 4));
      for (let i = 0; i < 5; i++) s.add(f.circle(50 + i * 55, 86, 10, "obj"));
      s.add(f.dimH(50, 105, 150, o.e1, true), H(f, 160, 30, o.e2));
    } else if (o.tip === "video") {
      s.add(f.line(10, 120, 310, 120), f.line(70, 60, 70, 130, "acc"), f.line(250, 60, 250, 130, "acc"), f.simgeBuyuk("car", 110, 104, 1.4), f.dimH(70, 250, 146, o.e1, true), H(f, 160, 40, o.e2));
    } else if (o.tip === "uydu") {
      s.add(f.grid(30, 30, 10, 5, 24), f.simgeBuyuk("gemi", 78, 102, 0.9), f.simgeBuyuk("gemi", 222, 54, 0.9), f.dashed(78, 102, 222, 54), H(f, 160, 162, o.e1), H(f, 290, 22, o.e2, { a: "end" }));
    } else if (o.tip === "kosu") {
      s.add(f.ground(10, 310, 124));
      for (let i = 0; i < 5; i++) s.add(f.simgeBuyuk("person", 40 + i * 60, 108, 1.2));
      s.add(f.dimH(40, 280, 146, o.e1, true), H(f, 160, 30, o.e2));
    } else {
      s.add(f.rect(20, 24, 280, 120, "ghost", 4), f.path("M40,120 L90,70 L150,96 L210,50 L270,62", "acc"), f.dot(40, 120, 4), f.dot(270, 62, 4), H(f, 40, 136, "A"), H(f, 270, 50, "B"),
        f.line(200, 132, 280, 132), H(f, 240, 124, o.e2), H(f, 120, 40, o.e1));
    }
    if (o.cap) s.add(H(f, 8, 14, o.cap, { a: "start", cls: "mut" }));
    return s;
  };

  QB.add({
    id: "fiz9-hareket-olcekli-goruntu-surat-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "k9p3-olcekli-goruntu",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 hava masasında disk: flaşlı fotoğraf, ölçek 1:k
        vars: { dt: { values: [0.1, 0.2] }, k: { values: [5, 10, 20] }, s: { values: [1, 1.5, 2, 3] }, y: "s * k / dt / 100" },
        where: [isInt("y", 1), "y >= 0.5", "y <= 6", ...dist(["y", "s / dt / 100", "s * k * dt / 100", "s * k / dt", "s * k / (4 * dt) / 100"], 1)],
        answer: "y", distractors: ["s / dt / 100", "s * k * dt / 100", "s * k / dt", "s * k / (4 * dt) / 100"],
        figure: (v, f) => goruntuFig(f, { tip: "strob", e1: f.n(v.s) + " cm", e2: FC(f, "flaş aralığı " + f.n(v.dt) + " s, ölçek 1 : " + v.k, "flash interval " + f.n(v.dt) + " s, scale 1 : " + v.k, "Blitzabstand " + f.n(v.dt) + " s, Maßstab 1 : " + v.k), cap: FC(f, "hava masası fotoğrafı", "air-table photo", "Foto vom Lufttisch") }),
        text: X((w) => w("Hava masasında kayan bir disk, her {dt} s'de bir çakan flaşla karanlık odada tek kareye fotoğraflanıyor. Fotoğrafta diskin ardışık iki görüntüsü arası {s} cm'dir ve fotoğraftaki 1 cm gerçekte {k} cm'lik uzunluğa karşılık geliyor (ölçek 1 : {k}). Diskin sürati kaç m/s'dir?",
          "A puck gliding on an air table is photographed on a single frame in a dark room with a flash that fires every {dt} s. On the photo consecutive images of the puck are {s} cm apart, and the photo's scale is 1 : {k} (1 cm on the photo is {k} cm in reality). What is the puck's speed, in m/s?",
          "Ein Puck auf einem Lufttisch wird im dunklen Raum auf einem einzigen Bild mit einem Blitz fotografiert, der alle {dt} s aufleuchtet. Auf dem Foto liegen aufeinanderfolgende Bilder {s} cm auseinander; der Maßstab ist 1 : {k} (1 cm auf dem Foto sind {k} cm in Wirklichkeit). Wie schnell ist der Puck in m/s?")),
        steps: X((w) => [
          w("Gerçek aralık = {s} · {k} = {=s*k} cm = {=s*k/100} m.", "Real spacing = {s} · {k} = {=s*k} cm = {=s*k/100} m.", "Wirklicher Abstand = {s} · {k} = {=s*k} cm = {=s*k/100} m."),
          w("Bu yol {dt} s'de alınır: v = {=s*k/100} / {dt} = {y} m/s.", "This distance takes {dt} s: v = {=s*k/100} / {dt} = {y} m/s.", "Dafür braucht er {dt} s: v = {=s*k/100} / {dt} = {y} m/s.")]),
      },
      { // k2 trafik videosu: kare hızı ve kare sayısı → km/h
        unit: "km/h", decimals: 0,
        vars: { fps: { values: [25, 30, 50] }, D: { values: [10, 15, 20] }, n: { values: [15, 20, 25, 30] }, y: "D * fps / n * 3.6" },
        where: [isInt("y"), "y >= 30", "y <= 130", ...dist(["y", "D * fps / n", "D * n / fps * 3.6", "D / n * 3.6", "D * fps / n / 3.6"])],
        answer: "y", distractors: ["D * fps / n", "D * n / fps * 3.6", "D / n * 3.6", "D * fps / n / 3.6"],
        figure: (v, f) => goruntuFig(f, { tip: "video", e1: v.D + " m", e2: v.fps + FC(f, " kare/s · " + v.n + " kare", " frames/s · " + v.n + " frames", " Bilder/s · " + v.n + " Bilder"), cap: FC(f, "trafik kamerası videosu", "traffic camera video", "Video der Verkehrskamera") }),
        text: X((w) => w("Saniyede {fps} kare kaydeden bir trafik kamerasının videosunda, yolda aralarında {D} m bulunan iki beyaz çizgiyi bir otomobilin ön tamponu {n} karede geçiyor. Otomobilin bu aralıktaki sürati kaç km/h'tir?",
          "In the video of a traffic camera that records {fps} frames per second, the front bumper of a car takes {n} frames to go from one white line on the road to another {D} m further on. What is the car's speed over this stretch, in km/h?",
          "Im Video einer Verkehrskamera mit {fps} Bildern pro Sekunde braucht die Frontstoßstange eines Autos {n} Bilder von einer weißen Linie bis zu einer zweiten, {D} m entfernten. Wie schnell ist das Auto auf diesem Abschnitt in km/h?")),
        steps: X((w) => [
          w("Süre = kare sayısı / kare hızı = {n} / {fps} = {=n/fps:2} s; sürat = {D} / {=n/fps:2} = {=D*fps/n:1} m/s.", "Time = frames / frame rate = {n} / {fps} = {=n/fps:2} s; speed = {D} / {=n/fps:2} = {=D*fps/n:1} m/s.", "Zeit = Bilder / Bildrate = {n} / {fps} = {=n/fps:2} s; Geschwindigkeit = {D} / {=n/fps:2} = {=D*fps/n:1} m/s."),
          w("km/h'e çevir: {=D*fps/n:1} · 3,6 = {y} km/h.", "Convert to km/h: {=D*fps/n:1} · 3.6 = {y} km/h.", "In km/h: {=D*fps/n:1} · 3,6 = {y} km/h.")]),
      },
      { // k3 uydu görüntüsü: gemi konumu iki görüntü arasında
        unit: "km/h", decimals: 0,
        vars: { s: { values: [1.5, 2, 2.5, 3] }, k: { values: [2, 4, 5] }, T: { values: [10, 15, 20, 30] }, y: "s * k * 60 / T" },
        where: [isInt("y"), "y >= 10", "y <= 60", ...dist(["y", "s * k / T", "s * 60 / T", "s * k * T / 60", "s * k"])],
        answer: "y", distractors: ["s * k / T", "s * 60 / T", "s * k * T / 60", "s * k"],
        figure: (v, f) => goruntuFig(f, { tip: "uydu", e1: FC(f, "iki konum arası " + f.n(v.s) + " cm", "gap between positions " + f.n(v.s) + " cm", "Abstand der Positionen " + f.n(v.s) + " cm"), e2: "1 cm = " + v.k + " km", cap: FC(f, "uydu görüntüleri, " + v.T + " dk arayla", "satellite images, " + v.T + " min apart", "Satellitenbilder, " + v.T + " min Abstand") }),
        text: X((w) => w("Bir limana yaklaşan geminin {T} dakika arayla çekilmiş iki uydu görüntüsü üst üste konunca, geminin iki konumu arası haritada {s} cm ölçülüyor. Haritanın ölçeği 1 cm = {k} km olduğuna ve gemi bu sürede düz bir rotada sabit süratle gittiğine göre geminin sürati kaç km/h'tir?",
          "Two satellite images of a ship approaching a port, taken {T} minutes apart, are laid on top of each other; on the map the ship's two positions are {s} cm apart. The map scale is 1 cm = {k} km, and the ship moved on a straight route at constant speed. What is its speed, in km/h?",
          "Zwei Satellitenbilder eines Schiffs vor einem Hafen, im Abstand von {T} Minuten aufgenommen, werden übereinandergelegt; auf der Karte liegen die beiden Positionen {s} cm auseinander. Der Kartenmaßstab ist 1 cm = {k} km, das Schiff fuhr geradlinig mit konstanter Geschwindigkeit. Wie schnell ist es in km/h?")),
        steps: X((w) => [
          w("Gerçek yol = {s} · {k} = {=s*k} km; süre {T} dk = {=T/60:2} h.", "Real distance = {s} · {k} = {=s*k} km; time {T} min = {=T/60:2} h.", "Wirklicher Weg = {s} · {k} = {=s*k} km; Zeit {T} min = {=T/60:2} h."),
          w("Sürat = {=s*k} / {=T/60:2} = {y} km/h.", "Speed = {=s*k} / {=T/60:2} = {y} km/h.", "Geschwindigkeit = {=s*k} / {=T/60:2} = {y} km/h.")]),
      },
      { // k4 çoklu pozlama: koşucunun n görüntüsü, ilk–son arası ölçek 1:k (mm)
        vars: { n: { values: [5, 6, 7] }, dt: { values: [0.5] }, s: { values: [20, 25, 30, 40] }, k: { values: [200, 500] }, y: "s * k / 1000 / ((n - 1) * dt)" },
        where: [isInt("y", 1), "y >= 2", "y <= 10", ...dist(["y", "s * k / 1000 / (n * dt)", "s * k / 1000 / dt", "s / ((n - 1) * dt)", "s * k / 1000 * (n - 1) * dt"], 1)],
        answer: "y", distractors: ["s * k / 1000 / (n * dt)", "s * k / 1000 / dt", "s / ((n - 1) * dt)", "s * k / 1000 * (n - 1) * dt"],
        figure: (v, f) => goruntuFig(f, { tip: "kosu", e1: FC(f, "ilk–son: " + v.s + " mm", "first–last: " + v.s + " mm", "erstes–letztes: " + v.s + " mm"), e2: FC(f, v.n + " görüntü, " + f.n(v.dt) + " s arayla, ölçek 1 : " + v.k, v.n + " images, " + f.n(v.dt) + " s apart, scale 1 : " + v.k, v.n + " Bilder, " + f.n(v.dt) + " s Abstand, Maßstab 1 : " + v.k), cap: FC(f, "çoklu pozlama fotoğrafı", "multiple-exposure photo", "Mehrfachbelichtung") }),
        text: X((w) => w("Düz bir pistte sabit süratle koşan bir sporcunun {dt} s arayla çekilmiş {n} görüntüsü tek fotoğrafta toplanmış. Fotoğrafta ilk ve son görüntü arası {s} mm ölçülüyor; fotoğrafın ölçeği 1 : {k} olarak verilmiş. Sporcunun sürati kaç m/s'dir?",
          "{n} images of an athlete running at constant speed on a straight track, taken {dt} s apart, are combined in one photo. On the photo the first and last images are {s} mm apart, and the scale is 1 : {k}. What is the athlete's speed, in m/s?",
          "{n} Bilder einer Sportlerin, die mit konstanter Geschwindigkeit auf einer geraden Bahn läuft, im Abstand von {dt} s aufgenommen, sind in einem Foto vereint. Auf dem Foto liegen das erste und letzte Bild {s} mm auseinander, der Maßstab ist 1 : {k}. Wie schnell läuft sie in m/s?")),
        steps: X((w) => [
          w("Gerçek uzaklık = {s} mm · {k} = {=s*k} mm = {=s*k/1000} m. {n} görüntü arasında {=n-1} aralık var: süre = {=n-1} · {dt} = {=(n-1)*dt} s.", "Real distance = {s} mm · {k} = {=s*k} mm = {=s*k/1000} m. {n} images have {=n-1} gaps: time = {=n-1} · {dt} = {=(n-1)*dt} s.", "Wirkliche Strecke = {s} mm · {k} = {=s*k} mm = {=s*k/1000} m. {n} Bilder haben {=n-1} Abstände: Zeit = {=n-1} · {dt} = {=(n-1)*dt} s."),
          w("Sürat = {=s*k/1000} / {=(n-1)*dt} = {y} m/s.", "Speed = {=s*k/1000} / {=(n-1)*dt} = {y} m/s.", "Geschwindigkeit = {=s*k/1000} / {=(n-1)*dt} = {y} m/s.")]),
      },
      { // k5 ters: haritada rota uzunluğu ve yürüyüş sürati → süre (dk)
        unit: { tr: "dk", en: "min", de: "min" }, decimals: 0,
        vars: { L: { values: [12, 16, 20, 24] }, v: { values: [3, 4, 5, 6] }, k: { values: [25000, 50000] }, y: "L * k / 100000 / v * 60" },
        where: [isInt("y"), "y <= 300", ...dist(["y", "L * k / 100000 / v", "L / v * 60", "L * k / 1000 / v * 60", "v * L * k / 100000"])],
        answer: "y", distractors: ["L * k / 100000 / v", "L / v * 60", "L * k / 1000 / v * 60", "v * L * k / 100000"],
        figure: (v, f) => goruntuFig(f, { tip: "harita", e1: FC(f, "rota haritada " + v.L + " cm", "route " + v.L + " cm on the map", "Route " + v.L + " cm auf der Karte"), e2: "1 : " + v.k, cap: FC(f, "yürüyüş haritası", "hiking map", "Wanderkarte") }),
        text: X((w) => w("Ölçeği 1 : {k} olan bir yürüyüş haritasında A ile B arasındaki patikanın uzunluğu bir iple ölçülerek {L} cm bulunuyor. Bu patikada ortalama {v} km/h süratle yürüyen bir grup A'dan B'ye kaç dakikada varır?",
          "On a hiking map of scale 1 : {k}, the trail from A to B is measured with a piece of string and is {L} cm long. A group walking this trail at an average speed of {v} km/h takes how many minutes to get from A to B?",
          "Auf einer Wanderkarte im Maßstab 1 : {k} wird der Pfad von A nach B mit einem Faden gemessen: {L} cm. Eine Gruppe geht diesen Pfad im Schnitt mit {v} km/h. Wie viele Minuten braucht sie von A nach B?")),
        steps: X((w) => [
          w("Gerçek uzunluk = {L} cm · {k} = {=L*k} cm = {=L*k/100000} km.", "Real length = {L} cm · {k} = {=L*k} cm = {=L*k/100000} km.", "Wirkliche Länge = {L} cm · {k} = {=L*k} cm = {=L*k/100000} km."),
          w("Süre = {=L*k/100000} / {v} = {=L*k/100000/v:2} h = {y} dk.", "Time = {=L*k/100000} / {v} = {=L*k/100000/v:2} h = {y} min.", "Zeit = {=L*k/100000} / {v} = {=L*k/100000/v:2} h = {y} min.")]),
      },
    ],
  });

  // =====================================================================================
  // Isı şekli: bir ya da iki kap, altında/içinde ısıtıcı, sağda veri satırları
  // o = {kaplar: [{tur, kaynak, sivi, buz, cls, et, kapak}], satir: [..], cap, panel}
  // =====================================================================================
  const isiFig = (f, o) => {
    const s = f.svg(320, 180);
    o.kaplar.forEach((k, i) => {
      const x = 22 + i * 82, y = 70, w = 62, h = 56;
      s.add(f.isiKap(x, y, w, h, k.tur || "beher", { sivi: k.sivi ?? 0.6, cls: k.cls || (i ? "liq2" : "liq"), buz: k.buz, kapak: k.kapak, etiket: k.et }));
      if (k.kaynak === "daldirma") s.add(f.isitici(x + 6, y + 10, 20, "daldirma"));
      if (k.kaynak2 === "daldirma") s.add(f.isitici(x + 34, y + 10, 20, "daldirma"));
      else if (k.kaynak && k.kaynak !== "daldirma") s.add(f.isitici(x - 4, y + h + 4, w + 8, k.kaynak));
    });
    if (o.panel) s.add(f.circle(40, 24, 12, "lamp"), f.poly([[20, 150], [100, 96], [112, 104], [32, 158]], "obj"), f.rect(126, 80, 30, 70, "obj", 4), f.line(112, 104, 126, 104), f.line(32, 158, 126, 140),
      H(f, 66, 172, o.panel[0], { cls: "mut" }), H(f, 141, 72, o.panel[1], { cls: "mut" }));
    const x0 = o.kaplar.length > 1 || o.panel ? 186 : 112;
    o.satir.forEach((t, i) => s.add(H(f, x0, 52 + i * 22, t, { a: "start" })));
    if (o.cap) s.add(H(f, 8, 16, o.cap, { a: "start", cls: "mut" }));
    return s;
  };

  // =====================================================================================
  // Aile "k9p3-isi-guc" (9 | ısı | zor): ısıtıcı gücü, erime ve ısınma süresi, verim
  // =====================================================================================
  QB.add({
    id: "fiz9-isi-isitici-guc-sure-zor", subject: "fizik", topic: "isi", grade: 9, level: 3,
    aile: "k9p3-isi-guc",
    unit: "s", decimals: 0,
    scenarios: [
      { // k1 buz → erime → su ısınması, süre
        vars: { m: { values: [0.5, 1, 2] }, Tb: { values: [10, 20] }, Ts: { values: [20, 40] }, P: { values: [1000, 1500, 2000, 2100] }, Q: "m * (2100 * Tb + 336000 + 4200 * Ts)", y: "Q / P" },
        where: [isInt("y"), "y >= 120", "y <= 1500", ...dist(["y", "m * (2100 * Tb + 4200 * Ts) / P", "m * (336000 + 4200 * Ts) / P", "m * (4200 * Tb + 336000 + 4200 * Ts) / P", "m * (2100 * Tb + 336000) / P"])],
        answer: "y", distractors: ["m * (2100 * Tb + 4200 * Ts) / P", "m * (336000 + 4200 * Ts) / P", "m * (4200 * Tb + 336000 + 4200 * Ts) / P", "m * (2100 * Tb + 336000) / P"],
        figure: (v, f) => isiFig(f, { kaplar: [{ kaynak: "plaka", buz: 3, sivi: 0.25 }], satir: ["m = " + f.n(v.m) + " kg", "−" + v.Tb + " °C → " + v.Ts + " °C", "P = " + v.P + " W"], cap: FC(f, "buzun eritilip ısıtılması", "melting and warming ice", "Eis schmelzen und erwärmen") }),
        text: X((w) => w("Derin dondurucudan çıkarılan −{Tb} °C'deki {m} kg buz bir kaba konuyor ve gücü {P} W olan bir ısıtıcıyla ısıtılıyor. Isıtıcının verdiği ısının tamamı buza ve suya geçtiğine göre buz tamamen eriyip su {Ts} °C olana kadar kaç saniye geçer? (c<sub>buz</sub> = 2100 J/(kg·°C), c<sub>su</sub> = 4200 J/(kg·°C), L<sub>erime</sub> = 336 000 J/kg)",
          "{m} kg of ice at −{Tb} °C, taken from a freezer, is put in a container and heated with a {P} W heater. All the heat from the heater goes into the ice and water. How many seconds pass until all the ice has melted and the water is at {Ts} °C? (c<sub>ice</sub> = 2100 J/(kg·°C), c<sub>water</sub> = 4200 J/(kg·°C), L<sub>fusion</sub> = 336 000 J/kg)",
          "{m} kg Eis von −{Tb} °C aus der Tiefkühltruhe wird in ein Gefäß gelegt und mit einem {P}-W-Heizer erwärmt. Die gesamte Wärme geht in Eis und Wasser. Wie viele Sekunden vergehen, bis das Eis ganz geschmolzen ist und das Wasser {Ts} °C hat? (c<sub>Eis</sub> = 2100 J/(kg·°C), c<sub>Wasser</sub> = 4200 J/(kg·°C), L<sub>Schmelz</sub> = 336 000 J/kg)")),
        steps: X((w) => [
          w("Üç aşama: buzu 0 °C'ye ısıt {=m*2100*Tb} J, erit {=m*336000} J, suyu {Ts} °C'ye ısıt {=m*4200*Ts} J; toplam Q = {Q} J.", "Three stages: warm the ice to 0 °C {=m*2100*Tb} J, melt it {=m*336000} J, warm the water to {Ts} °C {=m*4200*Ts} J; total Q = {Q} J.", "Drei Stufen: Eis auf 0 °C {=m*2100*Tb} J, schmelzen {=m*336000} J, Wasser auf {Ts} °C {=m*4200*Ts} J; gesamt Q = {Q} J."),
          w("t = Q / P = {Q} / {P} = {y} s.", "t = Q / P = {Q} / {P} = {y} s.", "t = Q / P = {Q} / {P} = {y} s.")]),
      },
      { // k2 kettle: ısınma süresinden erime süresi (kütle sadeleşir)
        vars: { T1: { values: [10, 20] }, dT: { values: [20, 40, 60, 80] }, t1: { values: [60, 90, 120, 150] }, y: "80 * t1 / dT" },
        where: ["T1 + dT <= 100", isInt("y"), ...dist(["y", "t1 * dT / 80", "40 * t1 / dT", "160 * t1 / dT", "80 * t1 / dT + t1"])],
        answer: "y", distractors: ["t1 * dT / 80", "40 * t1 / dT", "160 * t1 / dT", "80 * t1 / dT + t1"],
        figure: (v, f) => isiFig(f, { kaplar: [{ kaynak: "daldirma", sivi: 0.6 }, { kaynak: "daldirma", buz: 3, sivi: 0.2 }], satir: [v.T1 + " → " + (v.T1 + v.dT) + " °C", v.t1 + " s", "0 °C " + FC(f, "buz: t = ?", "ice: t = ?", "Eis: t = ?")], cap: FC(f, "aynı daldırma ısıtıcısı, aynı kütle", "same immersion heater, same mass", "gleicher Tauchsieder, gleiche Masse") }),
        text: X((w) => w("Bir daldırma ısıtıcısı bir miktar suyu {T1} °C'den {=T1+dT} °C'ye {t1} s'de ısıtıyor. Aynı ısıtıcı, bu suyla aynı kütlede ve 0 °C'deki buzu kaç saniyede tamamen eritir? (Isı kaybı yok; c<sub>su</sub> = 4200 J/(kg·°C), L<sub>erime</sub> = 336 000 J/kg)",
          "An immersion heater warms some water from {T1} °C to {=T1+dT} °C in {t1} s. In how many seconds does the same heater completely melt ice at 0 °C with the same mass as this water? (No heat loss; c<sub>water</sub> = 4200 J/(kg·°C), L<sub>fusion</sub> = 336 000 J/kg)",
          "Ein Tauchsieder erwärmt Wasser in {t1} s von {T1} °C auf {=T1+dT} °C. In wie vielen Sekunden schmilzt derselbe Tauchsieder Eis von 0 °C derselben Masse vollständig? (Kein Wärmeverlust; c<sub>Wasser</sub> = 4200 J/(kg·°C), L<sub>Schmelz</sub> = 336 000 J/kg)")),
        steps: X((w) => [
          w("Güç aynı: P = m·4200·{dT} / {t1} = m·336 000 / t.", "The power is the same: P = m·4200·{dT} / {t1} = m·336 000 / t.", "Die Leistung ist gleich: P = m·4200·{dT} / {t1} = m·336 000 / t."),
          w("m sadeleşir: t = 336 000·{t1} / (4200·{dT}) = 80·{t1} / {dT} = {y} s.", "m cancels: t = 336 000·{t1} / (4200·{dT}) = 80·{t1} / {dT} = {y} s.", "m kürzt sich: t = 336 000·{t1} / (4200·{dT}) = 80·{t1} / {dT} = {y} s.")]),
      },
      { // k3 kamp ocağı: verim (%)
        unit: "%",
        vars: { P: { values: [1000, 1200, 1500, 2000] }, m: { values: [0.5, 1, 1.5, 2] }, T1: { values: [10, 20] }, dT: { values: [60, 70, 80] }, t: { values: [3, 4, 5, 6, 7, 8] }, y: "m * 4200 * dT / (P * t * 60) * 100" },
        where: ["T1 + dT <= 100", isInt("y"), "y >= 40", "y <= 90", ...dist(["y", "m * 4200 * (T1 + dT) / (P * t * 60) * 100", "100 - y", "m * 4200 * dT / (P * t * 60) * 100 * 60 / 100", "m * 4200 * T1 / (P * t * 60) * 100"])],
        answer: "y", distractors: ["m * 4200 * (T1 + dT) / (P * t * 60) * 100", "100 - y", "m * 4200 * dT / (P * t * 60) * 100 * 60 / 100", "m * 4200 * T1 / (P * t * 60) * 100"],
        figure: (v, f) => isiFig(f, { kaplar: [{ tur: "tencere", kaynak: "ocak", kapak: true }], satir: ["P = " + v.P + " W", "m = " + f.n(v.m) + " kg", v.T1 + " → " + (v.T1 + v.dT) + " °C", "t = " + v.t + FC(f, " dk", " min", " min")], cap: FC(f, "kamp ocağı", "camping stove", "Campingkocher") }),
        text: X((w) => w("Gücü {P} W olan elektrikli bir kamp ocağı, tenceredeki {m} kg suyu {t} dakikada {T1} °C'den {=T1+dT} °C'ye ısıtıyor. Ocağın verdiği enerjinin yüzde kaçı suya geçmiştir? (c<sub>su</sub> = 4200 J/(kg·°C))",
          "An electric camping stove of power {P} W heats {m} kg of water in a pot from {T1} °C to {=T1+dT} °C in {t} minutes. What percentage of the energy supplied by the stove went into the water? (c<sub>water</sub> = 4200 J/(kg·°C))",
          "Ein elektrischer Campingkocher mit {P} W erwärmt {m} kg Wasser im Topf in {t} Minuten von {T1} °C auf {=T1+dT} °C. Wie viel Prozent der abgegebenen Energie gingen ins Wasser? (c<sub>Wasser</sub> = 4200 J/(kg·°C))")),
        steps: X((w) => [
          w("Suyun aldığı ısı: Q = {m}·4200·{dT} = {=m*4200*dT} J; ocağın verdiği enerji: E = {P}·{t}·60 = {=P*t*60} J.", "Heat taken by the water: Q = {m}·4200·{dT} = {=m*4200*dT} J; energy from the stove: E = {P}·{t}·60 = {=P*t*60} J.", "Vom Wasser aufgenommen: Q = {m}·4200·{dT} = {=m*4200*dT} J; abgegeben: E = {P}·{t}·60 = {=P*t*60} J."),
          w("Verim = Q / E · 100 = %{y}.", "Efficiency = Q / E · 100 = {y} %.", "Wirkungsgrad = Q / E · 100 = {y} %.")]),
      },
      { // k4 alüminyum tencere + su: kabın da ısınması
        vars: { mk: { values: [0.5, 1] }, m: { values: [1, 1.5, 2, 3] }, T1: { values: [20, 25] }, dT: { values: [50, 60, 75] }, P: { values: [1500, 1800, 2000, 2400] }, y: "(mk * 900 + m * 4200) * dT / P" },
        where: ["T1 + dT <= 100", isInt("y"), "y >= 60", ...dist(["y", "m * 4200 * dT / P", "(mk + m) * 4200 * dT / P", "(mk * 900 + m * 4200) * (T1 + dT) / P", "mk * 900 * dT / P"])],
        answer: "y", distractors: ["m * 4200 * dT / P", "(mk + m) * 4200 * dT / P", "(mk * 900 + m * 4200) * (T1 + dT) / P", "mk * 900 * dT / P"],
        figure: (v, f) => isiFig(f, { kaplar: [{ tur: "tencere", kaynak: "plaka" }], satir: [FC(f, "tencere ", "pot ", "Topf ") + f.n(v.mk) + " kg (Al)", FC(f, "su ", "water ", "Wasser ") + f.n(v.m) + " kg", v.T1 + " → " + (v.T1 + v.dT) + " °C", "P = " + v.P + " W"], cap: FC(f, "ocakta alüminyum tencere", "aluminium pot on a hob", "Aluminiumtopf auf der Herdplatte") }),
        text: X((w) => w("Kütlesi {mk} kg olan alüminyum bir tencerede {m} kg su vardır. Tencere ve su birlikte {T1} °C'den {=T1+dT} °C'ye, gücü {P} W olan bir ısıtıcı plakayla ısıtılıyor. Isı kaybı olmadığına göre bu ısınma kaç saniye sürer? (c<sub>Al</sub> = 900 J/(kg·°C), c<sub>su</sub> = 4200 J/(kg·°C))",
          "An aluminium pot of mass {mk} kg holds {m} kg of water. Pot and water are heated together from {T1} °C to {=T1+dT} °C on a {P} W hot plate. With no heat loss, how many seconds does this take? (c<sub>Al</sub> = 900 J/(kg·°C), c<sub>water</sub> = 4200 J/(kg·°C))",
          "Ein Aluminiumtopf der Masse {mk} kg enthält {m} kg Wasser. Topf und Wasser werden zusammen auf einer {P}-W-Kochplatte von {T1} °C auf {=T1+dT} °C erwärmt. Wie viele Sekunden dauert das ohne Wärmeverlust? (c<sub>Al</sub> = 900 J/(kg·°C), c<sub>Wasser</sub> = 4200 J/(kg·°C))")),
        steps: X((w) => [
          w("İkisi de {dT} °C ısınır: Q = ({mk}·900 + {m}·4200)·{dT} = {=(mk*900+m*4200)*dT} J.", "Both warm by {dT} °C: Q = ({mk}·900 + {m}·4200)·{dT} = {=(mk*900+m*4200)*dT} J.", "Beide erwärmen sich um {dT} °C: Q = ({mk}·900 + {m}·4200)·{dT} = {=(mk*900+m*4200)*dT} J."),
          w("t = Q / P = {y} s.", "t = Q / P = {y} s.", "t = Q / P = {y} s.")]),
      },
      { // k5 güneş kolektörü: güç = I·A·verim, süre (dk)
        unit: { tr: "dk", en: "min", de: "min" },
        vars: { I: { values: [600, 800, 1000] }, A: { values: [2, 3, 4] }, n: { values: [50, 60, 70] }, m: { values: [100, 150, 200] }, dT: { values: [10, 15, 20, 25] }, y: "m * 4200 * dT / (I * A * n / 100) / 60" },
        where: [isInt("y"), "y >= 30", "y <= 480", ...dist(["y", "m * 4200 * dT / (I * A) / 60", "m * 4200 * dT / (I * n / 100) / 60", "m * 4200 * dT * n / 100 / (I * A) / 60", "m * 4200 * dT / (I * A * n / 100) / 3600"])],
        answer: "y", distractors: ["m * 4200 * dT / (I * A) / 60", "m * 4200 * dT / (I * n / 100) / 60", "m * 4200 * dT * n / 100 / (I * A) / 60", "m * 4200 * dT / (I * A * n / 100) / 3600"],
        figure: (v, f) => isiFig(f, { kaplar: [], panel: [v.A + " m²", v.m + " kg"], satir: [v.I + " W/m²", FC(f, "verim %", "efficiency ", "Wirkungsgrad ") + v.n + FC(f, "", " %", " %"), "ΔT = " + v.dT + " °C"], cap: FC(f, "güneş kolektörü ve depo", "solar collector and tank", "Sonnenkollektor und Speicher") }),
        text: X((w) => w("Çatıdaki {A} m²'lik bir güneş kolektörüne metrekare başına {I} W güneş enerjisi düşüyor. Kolektör bu enerjiyi %{n} verimle depodaki {m} kg suya aktarıyor. Depodaki su kaç dakikada {dT} °C ısınır? (c<sub>su</sub> = 4200 J/(kg·°C); depodan ısı kaybı yok)",
          "Sunlight delivers {I} W per square metre to a {A} m² solar collector on a roof. The collector passes {n} % of this energy to {m} kg of water in a tank. In how many minutes does the water warm by {dT} °C? (c<sub>water</sub> = 4200 J/(kg·°C); no heat loss from the tank)",
          "Auf einen {A}-m²-Sonnenkollektor auf dem Dach fallen {I} W pro Quadratmeter. Der Kollektor gibt {n} % dieser Energie an {m} kg Wasser im Speicher ab. In wie vielen Minuten erwärmt sich das Wasser um {dT} °C? (c<sub>Wasser</sub> = 4200 J/(kg·°C); kein Wärmeverlust)")),
        steps: X((w) => [
          w("Suya aktarılan güç: {I}·{A}·{n}/100 = {=I*A*n/100} W; gereken ısı: {m}·4200·{dT} = {=m*4200*dT} J.", "Power passed to the water: {I}·{A}·{n}/100 = {=I*A*n/100} W; heat needed: {m}·4200·{dT} = {=m*4200*dT} J.", "An das Wasser abgegebene Leistung: {I}·{A}·{n}/100 = {=I*A*n/100} W; nötige Wärme: {m}·4200·{dT} = {=m*4200*dT} J."),
          w("t = {=m*4200*dT} / {=I*A*n/100} = {=m*4200*dT/(I*A*n/100)} s = {y} dk.", "t = {=m*4200*dT} / {=I*A*n/100} = {=m*4200*dT/(I*A*n/100)} s = {y} min.", "t = {=m*4200*dT} / {=I*A*n/100} = {=m*4200*dT/(I*A*n/100)} s = {y} min.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "k9p3-isi-oran" (9 | ısı | zor): aynı ısıtıcıda maddelerin karşılaştırılması
  // =====================================================================================
  QB.add({
    id: "fiz9-isi-ayni-isitici-karsilastirma-zor", subject: "fizik", topic: "isi", grade: 9, level: 3,
    aile: "k9p3-isi-oran",
    unit: "J/(kg·°C)", decimals: 0,
    scenarios: [
      { // k1 X sıvısının öz ısısı: su ile karşılaştırma
        vars: { m1: { values: [1, 2] }, d1: { values: [10, 20] }, t1: { values: [60, 120, 180] }, m2: { values: [0.5, 1, 2] }, d2: { values: [20, 30, 40] }, t2: { values: [30, 45, 60, 90] }, y: "4200 * m1 * d1 * t2 / (t1 * m2 * d2)" },
        where: [isInt("y"), "y >= 500", "y <= 3000", "y != 4200", ...dist(["y", "4200 * m1 * d1 * t1 / (t2 * m2 * d2)", "4200 * m2 * d1 * t2 / (t1 * m1 * d2)", "4200 * d1 / d2", "4200 * m1 * d2 * t2 / (t1 * m2 * d1)"])],
        answer: "y", distractors: ["4200 * m1 * d1 * t1 / (t2 * m2 * d2)", "4200 * m2 * d1 * t2 / (t1 * m1 * d2)", "4200 * d1 / d2", "4200 * m1 * d2 * t2 / (t1 * m2 * d1)"],
        figure: (v, f) => isiFig(f, { kaplar: [{ kaynak: "plaka", et: FC(f, "su", "water", "Wasser") }, { kaynak: "plaka", et: "X" }], satir: [FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.m1) + " kg, +" + v.d1 + " °C, " + v.t1 + " s", "X: " + f.n(v.m2) + " kg, +" + v.d2 + " °C, " + v.t2 + " s"], cap: FC(f, "özdeş ısıtıcılar", "identical heaters", "baugleiche Heizplatten") }),
        text: X((w) => w("Özdeş iki ısıtıcıdan biri {m1} kg suyun sıcaklığını {t1} s'de {d1} °C, diğeri {m2} kg X sıvısının sıcaklığını {t2} s'de {d2} °C artırıyor. Isı kayıpları önemsiz olduğuna göre X sıvısının öz ısısı kaç J/(kg·°C)'dir? (c<sub>su</sub> = 4200 J/(kg·°C))",
          "Of two identical heaters, one raises the temperature of {m1} kg of water by {d1} °C in {t1} s, the other raises the temperature of {m2} kg of liquid X by {d2} °C in {t2} s. Heat losses are negligible. What is the specific heat of X, in J/(kg·°C)? (c<sub>water</sub> = 4200 J/(kg·°C))",
          "Von zwei baugleichen Heizern erhöht der eine die Temperatur von {m1} kg Wasser in {t1} s um {d1} °C, der andere die von {m2} kg Flüssigkeit X in {t2} s um {d2} °C. Wärmeverluste sind vernachlässigbar. Wie groß ist die spezifische Wärmekapazität von X in J/(kg·°C)? (c<sub>Wasser</sub> = 4200 J/(kg·°C))")),
        steps: X((w) => [
          w("Isıtıcı gücü sudan: P = {m1}·4200·{d1} / {t1} = {=m1*4200*d1/t1} W.", "Heater power from the water: P = {m1}·4200·{d1} / {t1} = {=m1*4200*d1/t1} W.", "Heizleistung aus dem Wasser: P = {m1}·4200·{d1} / {t1} = {=m1*4200*d1/t1} W."),
          w("X için P·{t2} = {m2}·c·{d2} → c = {=m1*4200*d1/t1}·{t2} / ({m2}·{d2}) = {y} J/(kg·°C).", "For X, P·{t2} = {m2}·c·{d2} → c = {=m1*4200*d1/t1}·{t2} / ({m2}·{d2}) = {y} J/(kg·°C).", "Für X: P·{t2} = {m2}·c·{d2} → c = {=m1*4200*d1/t1}·{t2} / ({m2}·{d2}) = {y} J/(kg·°C).")]),
      },
      { // k2 grafik: iki maddenin T–t doğruları → öz ısı oranı
        unit: "", decimals: 2,
        vars: { q: { values: [1, 2, 3] }, dK: { values: [20, 30, 40, 60] }, dL: { values: [30, 40, 60, 80] }, tg: { values: [4, 6, 8] }, y: "dL / (q * dK)" },
        where: ["dK != dL", isInt("y", 2), ...dist(["y", "q * dL / dK", "dK / (q * dL)", "dL / dK", "q * dK / dL"], 2)],
        answer: "y", distractors: ["q * dL / dK", "dK / (q * dL)", "dL / dK", "q * dK / dL"],
        figure: (v, f) => gr(f, { pts: [[0, 20], [v.tg, 20 + v.dK]], pts2: [[0, 20], [v.tg, 20 + v.dL]], lb: [[v.tg * 1.06, 20 + v.dK, "K"], [v.tg * 1.06, 20 + v.dL, "L"]], xmax: v.tg * 1.15, ymin: 0, ymax: 20 + Math.max(v.dK, v.dL) + 15, xt: [v.tg], yt: [20, 20 + v.dK, 20 + v.dL], xl: FC(f, "t (dk)", "t (min)", "t (min)"), yl: "T (°C)", alt: FC(f, "özdeş ısıtıcılar; m(K) = " + v.q + "·m(L)", "identical heaters; m(K) = " + v.q + "·m(L)", "baugleiche Heizer; m(K) = " + v.q + "·m(L)") }),
        text: X((w) => w("K ve L katı maddeleri özdeş ısıtıcılarla ısıtılıyor; grafik sıcaklıklarının zamana göre değişimini gösteriyor. K'nin kütlesi L'ninkinin {q} katı olduğuna göre K'nin öz ısısının L'nin öz ısısına oranı c<sub>K</sub>/c<sub>L</sub> kaçtır? (Hal değişimi ve ısı kaybı yok.)",
          "Solids K and L are heated with identical heaters; the graph shows how their temperatures change with time. The mass of K is {q} times that of L. What is the ratio c<sub>K</sub>/c<sub>L</sub> of their specific heats? (No change of state, no heat loss.)",
          "Die Festkörper K und L werden mit baugleichen Heizern erwärmt; das Diagramm zeigt ihre Temperatur über der Zeit. Die Masse von K ist das {q}-Fache der Masse von L. Wie groß ist das Verhältnis c<sub>K</sub>/c<sub>L</sub> der spezifischen Wärmekapazitäten? (Keine Zustandsänderung, kein Wärmeverlust.)")),
        steps: X((w) => [
          w("{tg} dk'da ikisi de aynı ısıyı alır: Q = m<sub>K</sub>·c<sub>K</sub>·{dK} = m<sub>L</sub>·c<sub>L</sub>·{dL}.", "In {tg} min both receive the same heat: Q = m<sub>K</sub>·c<sub>K</sub>·{dK} = m<sub>L</sub>·c<sub>L</sub>·{dL}.", "In {tg} min erhalten beide dieselbe Wärme: Q = m<sub>K</sub>·c<sub>K</sub>·{dK} = m<sub>L</sub>·c<sub>L</sub>·{dL}."),
          w("c<sub>K</sub>/c<sub>L</sub> = {dL} / ({q}·{dK}) = {y}.", "c<sub>K</sub>/c<sub>L</sub> = {dL} / ({q}·{dK}) = {y}.", "c<sub>K</sub>/c<sub>L</sub> = {dL} / ({q}·{dK}) = {y}.")]),
      },
      { // k3 iki ısıtıcı birlikte: güçler toplanır
        unit: { tr: "dk", en: "min", de: "min" }, decimals: 1,
        vars: { t1: { values: [6, 10, 12, 15, 20] }, t2: { values: [12, 15, 20, 30, 60] }, y: "t1 * t2 / (t1 + t2)" },
        where: ["t1 < t2", isInt("y", 1), ...dist(["y", "(t1 + t2) / 2", "t1 + t2", "t2 - t1", "t1 / 2"], 1)],
        answer: "y", distractors: ["(t1 + t2) / 2", "t1 + t2", "t2 - t1", "t1 / 2"],
        figure: (v, f) => isiFig(f, { kaplar: [{ tur: "beher", kaynak: "daldirma", kaynak2: "daldirma", sivi: 0.7 }], satir: ["A: " + v.t1 + FC(f, " dk", " min", " min"), "B: " + v.t2 + FC(f, " dk", " min", " min"), "A + B: ?"], cap: FC(f, "iki daldırma ısıtıcısı", "two immersion heaters", "zwei Tauchsieder") }),
        text: X((w) => w("Bir kovadaki suyu A daldırma ısıtıcısı tek başına {t1} dakikada, B ısıtıcısı tek başına {t2} dakikada kaynatıyor. İki ısıtıcı aynı kovaya birlikte daldırılırsa aynı su, aynı başlangıç sıcaklığından kaç dakikada kaynar? (Isı kaybı yok; güçler sabit.)",
          "Immersion heater A alone brings the water in a bucket to the boil in {t1} minutes, heater B alone in {t2} minutes. If both heaters are put in the bucket together, in how many minutes does the same water, from the same starting temperature, boil? (No heat loss; constant powers.)",
          "Der Tauchsieder A allein bringt das Wasser in einem Eimer in {t1} Minuten zum Kochen, B allein in {t2} Minuten. Wie viele Minuten braucht dasselbe Wasser von derselben Anfangstemperatur, wenn beide zusammen im Eimer sind? (Kein Wärmeverlust; konstante Leistungen.)")),
        steps: X((w) => [
          w("Gereken ısı Q aynı: P<sub>A</sub> = Q/{t1}, P<sub>B</sub> = Q/{t2}; birlikte güç P<sub>A</sub> + P<sub>B</sub>.", "The heat needed Q is the same: P<sub>A</sub> = Q/{t1}, P<sub>B</sub> = Q/{t2}; together the power is P<sub>A</sub> + P<sub>B</sub>.", "Die nötige Wärme Q ist gleich: P<sub>A</sub> = Q/{t1}, P<sub>B</sub> = Q/{t2}; zusammen P<sub>A</sub> + P<sub>B</sub>."),
          w("t = Q / (Q/{t1} + Q/{t2}) = {t1}·{t2} / ({t1} + {t2}) = {y} dk.", "t = Q / (Q/{t1} + Q/{t2}) = {t1}·{t2} / ({t1} + {t2}) = {y} min.", "t = Q / (Q/{t1} + Q/{t2}) = {t1}·{t2} / ({t1} + {t2}) = {y} min.")]),
      },
      { // k4 erime platosundan ısınma süresi (grafik)
        unit: { tr: "dk", en: "min", de: "min" }, decimals: 1,
        vars: { tp: { values: [4, 8, 12, 16, 20] }, T: { values: [20, 40, 60, 80, 100] }, y: "tp * T / 80" },
        where: [isInt("y", 1), ...dist(["y", "80 * tp / T", "tp * T / 40", "tp", "tp * T / 100"], 1)],
        answer: "y", distractors: ["80 * tp / T", "tp * T / 40", "tp", "tp * T / 100"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.tp, 0], [v.tp + v.tp * v.T / 80, v.T]], xmax: (v.tp + v.tp * v.T / 80) * 1.15, ymin: -10, ymax: v.T * 1.2, xt: [v.tp], yt: [0, v.T], xl: FC(f, "t (dk)", "t (min)", "t (min)"), yl: "T (°C)", q: [[v.tp + v.tp * v.T / 80, v.T, "?"]], alt: FC(f, "0 °C buz, sabit güçlü ısıtıcı", "ice at 0 °C, constant-power heater", "Eis bei 0 °C, Heizer mit konstanter Leistung") }),
        text: X((w) => w("0 °C'deki bir miktar buz sabit güçlü bir ısıtıcıyla ısıtılıyor. Grafikte görüldüğü gibi buzun tamamı {tp} dakikada eriyor. Isı kaybı olmadığına göre, eriyen su 0 °C'den {T} °C'ye kaç dakikada ısınır? (L<sub>erime</sub> = 336 000 J/kg, c<sub>su</sub> = 4200 J/(kg·°C))",
          "Some ice at 0 °C is heated with a constant-power heater. As the graph shows, all the ice melts in {tp} minutes. With no heat loss, in how many minutes does the meltwater warm from 0 °C to {T} °C? (L<sub>fusion</sub> = 336 000 J/kg, c<sub>water</sub> = 4200 J/(kg·°C))",
          "Eis von 0 °C wird mit einem Heizer konstanter Leistung erwärmt. Wie das Diagramm zeigt, schmilzt das ganze Eis in {tp} Minuten. In wie vielen Minuten erwärmt sich das Schmelzwasser ohne Wärmeverlust von 0 °C auf {T} °C? (L<sub>Schmelz</sub> = 336 000 J/kg, c<sub>Wasser</sub> = 4200 J/(kg·°C))")),
        steps: X((w) => [
          w("Erime: P·{tp} = m·336 000; ısınma: P·t = m·4200·{T}.", "Melting: P·{tp} = m·336 000; warming: P·t = m·4200·{T}.", "Schmelzen: P·{tp} = m·336 000; Erwärmen: P·t = m·4200·{T}."),
          w("Oranla: t = {tp}·4200·{T} / 336 000 = {tp}·{T} / 80 = {y} dk.", "Divide: t = {tp}·4200·{T} / 336 000 = {tp}·{T} / 80 = {y} min.", "Verhältnis: t = {tp}·4200·{T} / 336 000 = {tp}·{T} / 80 = {y} min.")]),
      },
      { // k5 yağ ve su: aynı sürede yağın son sıcaklığı
        unit: "°C",
        vars: { T0: { values: [20] }, mw: { values: [1, 2] }, mo: { values: [1, 2, 3] }, dw: { values: [15, 20, 30] }, y: "T0 + 4200 * mw * dw / (2100 * mo)" },
        where: ["y <= 200", isInt("y"), ...dist(["y", "T0 + dw * mw / mo", "T0 + 2 * dw", "4200 * mw * dw / (2100 * mo)", "T0 + 2 * dw * mo / mw"])],
        answer: "y", distractors: ["T0 + dw * mw / mo", "T0 + 2 * dw", "4200 * mw * dw / (2100 * mo)", "T0 + 2 * dw * mo / mw"],
        figure: (v, f) => isiFig(f, { kaplar: [{ tur: "tencere", kaynak: "ocak", et: FC(f, "su", "water", "Wasser") }, { tur: "tencere", kaynak: "ocak", cls: "liq3", et: FC(f, "yağ", "oil", "Öl") }], satir: [FC(f, "su ", "water ", "Wasser ") + v.mw + " kg: " + v.T0 + " → " + (v.T0 + v.dw) + " °C", FC(f, "yağ ", "oil ", "Öl ") + v.mo + " kg: " + v.T0 + " → ?"], cap: FC(f, "özdeş ocaklar, aynı süre", "identical hobs, same time", "baugleiche Herdplatten, gleiche Zeit") }),
        text: X((w) => w("Özdeş iki ocaktan birindeki tencerede {mw} kg su, diğerindekinde {mo} kg ayçiçek yağı var; ikisi de {T0} °C'de. Aynı süre ısıtıldıklarında suyun sıcaklığı {=T0+dw} °C oluyor. Yağın sıcaklığı kaç °C olur? (Tencereler ve ısı kaybı önemsiz; c<sub>su</sub> = 4200, c<sub>yağ</sub> = 2100 J/(kg·°C))",
          "On two identical hobs, one pot holds {mw} kg of water and the other {mo} kg of sunflower oil, both at {T0} °C. After being heated for the same time, the water is at {=T0+dw} °C. What is the temperature of the oil, in °C? (Pots and heat loss negligible; c<sub>water</sub> = 4200, c<sub>oil</sub> = 2100 J/(kg·°C))",
          "Auf zwei baugleichen Herdplatten steht ein Topf mit {mw} kg Wasser und einer mit {mo} kg Sonnenblumenöl, beide bei {T0} °C. Nach gleich langem Erwärmen hat das Wasser {=T0+dw} °C. Welche Temperatur hat das Öl in °C? (Töpfe und Wärmeverlust vernachlässigbar; c<sub>Wasser</sub> = 4200, c<sub>Öl</sub> = 2100 J/(kg·°C))")),
        steps: X((w) => [
          w("Aynı sürede aynı ısı: Q = {mw}·4200·{dw} = {=mw*4200*dw} J.", "Same time, same heat: Q = {mw}·4200·{dw} = {=mw*4200*dw} J.", "Gleiche Zeit, gleiche Wärme: Q = {mw}·4200·{dw} = {=mw*4200*dw} J."),
          w("Yağda ΔT = {=mw*4200*dw} / ({mo}·2100) = {=y-T0} °C → T = {T0} + {=y-T0} = {y} °C.", "For the oil ΔT = {=mw*4200*dw} / ({mo}·2100) = {=y-T0} °C → T = {T0} + {=y-T0} = {y} °C.", "Beim Öl ΔT = {=mw*4200*dw} / ({mo}·2100) = {=y-T0} °C → T = {T0} + {=y-T0} = {y} °C.")]),
      },
    ],
  });

  // =====================================================================================
  // Bilim şekilleri: ön ek "nesne + değer" kartı ve veri tablosu
  // =====================================================================================
  // nesneFig: solda simge ya da basit çizim, sağda satırlar
  const nesneFig = (f, o) => {
    const s = f.svg(320, 150);
    if (o.ciz === "hucre") s.add(f.path("M30,75 c0,-30 70,-30 70,0 c0,30 -70,30 -70,0", "obj"), f.circle(64, 72, 9, "liq2"), f.circle(140, 74, 7, "obj"), f.line(140, 60, 140, 64), f.line(150, 74, 154, 74), f.line(140, 84, 140, 88), f.line(130, 74, 126, 74));
    else if (o.ciz === "tablet") s.add(f.circle(50, 76, 22, "obj"), f.line(28, 76, 72, 76), f.circle(100, 76, 22, "obj"), f.line(78, 76, 122, 76));
    else if (o.ciz === "radyo") s.add(f.rect(30, 60, 90, 50, "obj", 6), f.circle(56, 85, 14, "ghost"), f.rect(82, 72, 28, 12, "liq"), f.line(110, 60, 130, 24));
    else if (o.ciz === "santral") s.add(f.rect(30, 70, 40, 50, "obj"), f.poly([[80, 120], [88, 50], [112, 50], [120, 120]], "obj"), f.ground(20, 140, 120));
    else if (o.ciz === "kagit") { for (let i = 0; i < 5; i++) s.add(f.rect(30 + i * 3, 50 + i * 12, 100, 8, "obj", 1)); }
    else if (o.ciz === "kamera") s.add(f.rect(30, 60, 90, 56, "obj", 6), f.circle(75, 88, 18, "ghost"), f.rect(90, 50, 22, 10, "lamp"));
    else if (o.ciz === "karinca") s.add(f.circle(50, 90, 7, "obj"), f.circle(64, 90, 5, "obj"), f.circle(76, 90, 8, "obj"), f.ground(20, 140, 100), f.line(50, 90, 44, 100), f.line(64, 90, 64, 100), f.line(76, 90, 82, 100));
    else if (o.ciz === "tuz") { for (let i = 0; i < 9; i++) s.add(f.rect(40 + (i % 3) * 18, 60 + Math.floor(i / 3) * 18, 10, 10, "ghost", 1)); }
    else if (o.ciz === "musluk") s.add(f.rect(30, 40, 60, 14, "obj", 3), f.rect(80, 54, 12, 22, "obj", 2), f.dashed(86, 80, 86, 104), f.isiKap(50, 104, 80, 40, "beher", { sivi: 0.4 }));
    else if (o.ciz === "damla") s.add(f.rect(60, 30, 20, 40, "obj", 4), f.poly([[64, 70], [76, 70], [70, 84]], "obj"), f.path("M70,96 c-8,12 8,12 0,0", "liq"), f.isiKap(40, 110, 60, 30, "beher", { sivi: 0.5 }));
    else if (o.ciz) s.add(f.simgeBuyuk(o.ciz, 75, 85, 1.6));
    o.satir.forEach((t, i) => s.add(H(f, 172, 56 + i * 24, t, { a: "start" })));
    if (o.cap) s.add(H(f, 8, 16, o.cap, { a: "start", cls: "mut" }));
    return s;
  };
  // tabFig: iki satırlı veri tablosu (rows: [[etiket, ...], [etiket, ...]])
  const tabFig = (f, rows, cap, alt) => {
    const s = f.svg(320, 132), n = rows[0].length, w0 = 86, wi = Math.floor((300 - w0) / (n - 1));
    s.add(f.table(10, 30, [w0, ...Array(n - 1).fill(wi)], 30, rows.map((r) => r.map((c) => (typeof c === "number" ? f.n(c) : c)))));
    if (cap) s.add(H(f, 8, 16, cap, { a: "start", cls: "mut" }));
    if (alt) s.add(H(f, 160, 120, alt, { cls: "mut" }));
    return s;
  };

  // =====================================================================================
  // Aile "k9p3-bilim-onek" (9 | bilim | kolay, orta, zor): SI ön ekleri ve birim dönüşümü
  // =====================================================================================
  QB.add({
    id: "fiz9-bilim-onek-donusum-kolay", subject: "fizik", topic: "bilim", grade: 9, level: 1,
    aile: "k9p3-bilim-onek",
    unit: "nm", decimals: 0,
    scenarios: [
      { // k1 bakteri boyu µm → nm
        vars: { a: { values: [2, 3, 5, 8] }, y: "1000 * a" },
        where: dist(["y", "a / 1000", "100 * a", "1000000 * a", "10 * a"], 3),
        answer: "y", distractors: ["a / 1000", "100 * a", "1000000 * a", "10 * a"],
        figure: (v, f) => nesneFig(f, { ciz: "hucre", satir: [FC(f, "boy: ", "length: ", "Länge: ") + v.a + " µm", "1 µm = 1000 nm"], cap: FC(f, "mikroskopta bakteri", "bacterium under a microscope", "Bakterie unter dem Mikroskop") }),
        text: X((w) => w("Mikroskopla incelenen bir bakterinin boyu {a} µm (mikrometre) ölçülüyor. Bu uzunluk kaç nm (nanometre) eder?",
          "A bacterium examined under a microscope is {a} µm (micrometres) long. How many nm (nanometres) is this?",
          "Ein Bakterium unter dem Mikroskop ist {a} µm (Mikrometer) lang. Wie viele nm (Nanometer) sind das?")),
        steps: X((w) => [
          w("µ = 10⁻⁶, n = 10⁻⁹: 1 µm = 1000 nm.", "µ = 10⁻⁶, n = 10⁻⁹: 1 µm = 1000 nm.", "µ = 10⁻⁶, n = 10⁻⁹: 1 µm = 1000 nm."),
          w("{a} µm = {a} · 1000 = {y} nm.", "{a} µm = {a} · 1000 = {y} nm.", "{a} µm = {a} · 1000 = {y} nm.")]),
      },
      { // k2 ilaç tableti mg → g
        unit: "g", decimals: 3,
        vars: { m: { values: [250, 400, 500, 750] }, y: "m / 1000" },
        where: dist(["y", "m / 100", "m / 10", "m / 10000", "m"], 4),
        answer: "y", distractors: ["m / 100", "m / 10", "m / 10000", "m"],
        figure: (v, f) => nesneFig(f, { ciz: "tablet", satir: [FC(f, "etken madde: ", "active ingredient: ", "Wirkstoff: ") + v.m + " mg", "1 g = 1000 mg"], cap: FC(f, "ilaç kutusu", "medicine box", "Medikamentenschachtel") }),
        text: X((w) => w("Bir ilaç kutusunda her tabletteki etken maddenin kütlesi {m} mg (miligram) olarak yazıyor. Bu kütle kaç g (gram) eder?",
          "A medicine box states that each tablet contains {m} mg (milligrams) of active ingredient. How many g (grams) is this mass?",
          "Auf einer Medikamentenschachtel steht, dass jede Tablette {m} mg (Milligramm) Wirkstoff enthält. Wie viele g (Gramm) sind das?")),
        steps: X((w) => [
          w("m (mili) = 10⁻³: 1 mg = 0,001 g.", "m (milli) = 10⁻³: 1 mg = 0.001 g.", "m (Milli) = 10⁻³: 1 mg = 0,001 g."),
          w("{m} mg = {m} / 1000 = {y} g.", "{m} mg = {m} / 1000 = {y} g.", "{m} mg = {m} / 1000 = {y} g.")]),
      },
      { // k3 radyo frekansı MHz → kHz
        unit: "kHz", decimals: 0,
        vars: { fr: { values: [88.6, 95.2, 101.4, 104.8] }, y: "fr * 1000" },
        where: dist(["y", "fr * 100", "fr * 10", "fr * 10000", "fr * 1000000"]),
        answer: "y", distractors: ["fr * 100", "fr * 10", "fr * 10000", "fr * 1000000"],
        figure: (v, f) => nesneFig(f, { ciz: "radyo", satir: [f.n(v.fr) + " MHz", "1 MHz = 1000 kHz"], cap: FC(f, "radyo istasyonu", "radio station", "Radiosender") }),
        text: X((w) => w("Bir radyo istasyonu {fr} MHz (megahertz) frekansında yayın yapıyor. Bu frekans kaç kHz (kilohertz) eder?",
          "A radio station broadcasts at {fr} MHz (megahertz). How many kHz (kilohertz) is this frequency?",
          "Ein Radiosender sendet auf {fr} MHz (Megahertz). Wie viele kHz (Kilohertz) sind das?")),
        steps: X((w) => [
          w("M = 10⁶, k = 10³: 1 MHz = 1000 kHz.", "M = 10⁶, k = 10³: 1 MHz = 1000 kHz.", "M = 10⁶, k = 10³: 1 MHz = 1000 kHz."),
          w("{fr} MHz = {fr} · 1000 = {y} kHz.", "{fr} MHz = {fr} · 1000 = {y} kHz.", "{fr} MHz = {fr} · 1000 = {y} kHz.")]),
      },
      { // k4 santral gücü GW → MW
        unit: "MW", decimals: 0,
        vars: { P: { values: [1.2, 2.4, 3.6, 4.5] }, y: "P * 1000" },
        where: dist(["y", "P * 1000000", "P * 100", "P / 1000", "P * 10"], 3),
        answer: "y", distractors: ["P * 1000000", "P * 100", "P / 1000", "P * 10"],
        figure: (v, f) => nesneFig(f, { ciz: "santral", satir: ["P = " + f.n(v.P) + " GW", "1 GW = 1000 MW"], cap: FC(f, "elektrik santrali", "power station", "Kraftwerk") }),
        text: X((w) => w("Bir elektrik santralinin kurulu gücü {P} GW (gigavat) olarak açıklanıyor. Bu güç kaç MW (megavat) eder?",
          "A power station's installed capacity is given as {P} GW (gigawatts). How many MW (megawatts) is this?",
          "Die installierte Leistung eines Kraftwerks wird mit {P} GW (Gigawatt) angegeben. Wie viele MW (Megawatt) sind das?")),
        steps: X((w) => [
          w("G = 10⁹, M = 10⁶: 1 GW = 1000 MW.", "G = 10⁹, M = 10⁶: 1 GW = 1000 MW.", "G = 10⁹, M = 10⁶: 1 GW = 1000 MW."),
          w("{P} GW = {P} · 1000 = {y} MW.", "{P} GW = {P} · 1000 = {y} MW.", "{P} GW = {P} · 1000 = {y} MW.")]),
      },
      { // k5 kâğıt kalınlığı mm → µm
        unit: "µm", decimals: 0,
        vars: { t: { values: [0.08, 0.1, 0.12, 0.15] }, y: "t * 1000" },
        where: dist(["y", "t * 100", "t * 10", "t * 10000", "t * 1000000"]),
        answer: "y", distractors: ["t * 100", "t * 10", "t * 10000", "t * 1000000"],
        figure: (v, f) => nesneFig(f, { ciz: "kagit", satir: [FC(f, "kalınlık: ", "thickness: ", "Dicke: ") + f.n(v.t) + " mm", "1 mm = 1000 µm"], cap: FC(f, "fotokopi kâğıdı", "copy paper", "Kopierpapier") }),
        text: X((w) => w("Bir fotokopi kâğıdının kalınlığı mikrometre vidasıyla {t} mm ölçülüyor. Bu kalınlık kaç µm (mikrometre) eder?",
          "The thickness of a sheet of copy paper is measured with a micrometer screw gauge as {t} mm. How many µm (micrometres) is this?",
          "Die Dicke eines Blattes Kopierpapier wird mit einer Bügelmessschraube zu {t} mm gemessen. Wie viele µm (Mikrometer) sind das?")),
        steps: X((w) => [
          w("m (mili) = 10⁻³, µ = 10⁻⁶: 1 mm = 1000 µm.", "m (milli) = 10⁻³, µ = 10⁻⁶: 1 mm = 1000 µm.", "m (Milli) = 10⁻³, µ = 10⁻⁶: 1 mm = 1000 µm."),
          w("{t} mm = {t} · 1000 = {y} µm.", "{t} mm = {t} · 1000 = {y} µm.", "{t} mm = {t} · 1000 = {y} µm.")]),
      },
    ],
  });

  QB.add({
    id: "fiz9-bilim-onek-kac-kati-orta", subject: "fizik", topic: "bilim", grade: 9, level: 2,
    aile: "k9p3-bilim-onek",
    unit: "", decimals: 0,
    scenarios: [
      { // k1 bakteri / virüs
        vars: { a: { values: [1, 2, 3, 4] }, b: { values: [20, 50, 100, 200] }, y: "1000 * a / b" },
        where: [isInt("y"), "y >= 5", ...dist(["y", "a / b", "100 * a / b", "1000000 * a / b", "10 * a / b"], 2)],
        answer: "y", distractors: ["a / b", "100 * a / b", "1000000 * a / b", "10 * a / b"],
        figure: (v, f) => nesneFig(f, { ciz: "hucre", satir: [FC(f, "bakteri: ", "bacterium: ", "Bakterium: ") + v.a + " µm", FC(f, "virüs: ", "virus: ", "Virus: ") + v.b + " nm"], cap: FC(f, "bakteri ve virüs", "bacterium and virus", "Bakterium und Virus") }),
        text: X((w) => w("Bir bakterinin boyu {a} µm, bir virüsün çapı {b} nm'dir. Bakterinin boyu virüsün çapının kaç katıdır?",
          "A bacterium is {a} µm long and a virus is {b} nm across. How many times the virus's diameter is the bacterium's length?",
          "Ein Bakterium ist {a} µm lang, ein Virus hat {b} nm Durchmesser. Das Wievielfache des Virusdurchmessers ist die Bakterienlänge?")),
        steps: X((w) => [
          w("Aynı birime çevir: {a} µm = {=1000*a} nm.", "Use the same unit: {a} µm = {=1000*a} nm.", "Gleiche Einheit: {a} µm = {=1000*a} nm."),
          w("Oran = {=1000*a} / {b} = {y}.", "Ratio = {=1000*a} / {b} = {y}.", "Verhältnis = {=1000*a} / {b} = {y}.")]),
      },
      { // k2 enstantane (ms) / flaş (µs)
        vars: { a: { values: [2, 4, 5, 8, 10] }, b: { values: [50, 100, 200, 250, 500] }, y: "1000 * a / b" },
        where: [isInt("y"), "y >= 4", ...dist(["y", "a / b", "100 * a / b", "1000000 * a / b", "b / a"], 2)],
        answer: "y", distractors: ["a / b", "100 * a / b", "1000000 * a / b", "b / a"],
        figure: (v, f) => nesneFig(f, { ciz: "kamera", satir: [FC(f, "enstantane: ", "shutter: ", "Verschluss: ") + v.a + " ms", FC(f, "flaş: ", "flash: ", "Blitz: ") + v.b + " µs"], cap: FC(f, "fotoğraf makinesi", "camera", "Kamera") }),
        text: X((w) => w("Bir fotoğraf makinesinin enstantane (deklanşör açık kalma) süresi {a} ms, flaşın ışık verme süresi {b} µs'dir. Enstantane süresi flaş süresinin kaç katıdır?",
          "A camera's shutter stays open for {a} ms, and its flash gives light for {b} µs. How many times the flash duration is the shutter time?",
          "Der Verschluss einer Kamera ist {a} ms offen, der Blitz leuchtet {b} µs. Das Wievielfache der Blitzdauer ist die Verschlusszeit?")),
        steps: X((w) => [
          w("Aynı birime çevir: {a} ms = {=1000*a} µs.", "Use the same unit: {a} ms = {=1000*a} µs.", "Gleiche Einheit: {a} ms = {=1000*a} µs."),
          w("Oran = {=1000*a} / {b} = {y}.", "Ratio = {=1000*a} / {b} = {y}.", "Verhältnis = {=1000*a} / {b} = {y}.")]),
      },
      { // k3 santral (GW) kaç evi besler (kW)
        vars: { P: { values: [0.5, 1, 1.5] }, q: { values: [2, 2.5, 4, 5] }, y: "P * 1000000 / q" },
        where: [isInt("y"), ...dist(["y", "P * 1000 / q", "P * 1000000000 / q", "P * 1000000 * q", "P * 100000 / q"])],
        answer: "y", distractors: ["P * 1000 / q", "P * 1000000000 / q", "P * 1000000 * q", "P * 100000 / q"],
        figure: (v, f) => nesneFig(f, { ciz: "santral", satir: [FC(f, "santral: ", "station: ", "Kraftwerk: ") + f.n(v.P) + " GW", FC(f, "bir ev: ", "one home: ", "ein Haus: ") + f.n(v.q) + " kW"], cap: FC(f, "santral ve evler", "power station and homes", "Kraftwerk und Haushalte") }),
        text: X((w) => w("Gücü {P} GW olan bir santralin ürettiği gücün tamamı, her biri ortalama {q} kW güç çeken evlere dağıtılıyor. Santral aynı anda en çok kaç evin ihtiyacını karşılar?",
          "All the power of a {P} GW power station is shared among homes that each draw {q} kW on average. At most how many homes can the station supply at the same time?",
          "Die gesamte Leistung eines {P}-GW-Kraftwerks wird auf Haushalte verteilt, die jeweils im Mittel {q} kW beziehen. Wie viele Haushalte kann das Kraftwerk höchstens gleichzeitig versorgen?")),
        steps: X((w) => [
          w("{P} GW = {P}·10⁶ kW = {=P*1000000} kW.", "{P} GW = {P}·10⁶ kW = {=P*1000000} kW.", "{P} GW = {P}·10⁶ kW = {=P*1000000} kW."),
          w("Ev sayısı = {=P*1000000} / {q} = {y}.", "Number of homes = {=P*1000000} / {q} = {y}.", "Anzahl = {=P*1000000} / {q} = {y}.")]),
      },
      { // k4 yol (km) / karınca boyu (mm)
        vars: { L: { values: [1, 2, 5] }, a: { values: [4, 5, 8] }, y: "L * 1000000 / a" },
        where: [isInt("y"), ...dist(["y", "L * 1000 / a", "L * 100000 / a", "L * 1000000000 / a", "L * 10000 / a"])],
        answer: "y", distractors: ["L * 1000 / a", "L * 100000 / a", "L * 1000000000 / a", "L * 10000 / a"],
        figure: (v, f) => nesneFig(f, { ciz: "karinca", satir: [FC(f, "karınca: ", "ant: ", "Ameise: ") + v.a + " mm", FC(f, "yol: ", "path: ", "Weg: ") + v.L + " km"], cap: FC(f, "karınca yolu", "ant trail", "Ameisenstraße") }),
        text: X((w) => w("Boyu {a} mm olan bir karınca yuvasından {L} km uzaktaki bir ağaca gidip geliyor. Tek yöndeki {L} km'lik yol, karıncanın boyunun kaç katıdır?",
          "An ant {a} mm long travels between its nest and a tree {L} km away. How many times the ant's length is the {L} km one-way path?",
          "Eine {a} mm lange Ameise läuft zwischen ihrem Bau und einem {L} km entfernten Baum. Das Wievielfache ihrer Körperlänge ist der {L}-km-Weg in eine Richtung?")),
        steps: X((w) => [
          w("{L} km = {L}·10⁶ mm = {=L*1000000} mm.", "{L} km = {L}·10⁶ mm = {=L*1000000} mm.", "{L} km = {L}·10⁶ mm = {=L*1000000} mm."),
          w("Oran = {=L*1000000} / {a} = {y}.", "Ratio = {=L*1000000} / {a} = {y}.", "Verhältnis = {=L*1000000} / {a} = {y}.")]),
      },
      { // k5 tuz paketi (g) / tuz tanesi (mg)
        vars: { m: { values: [1, 2, 5] }, a: { values: [0.1, 0.2, 0.5] }, y: "1000 * m / a" },
        where: [isInt("y"), ...dist(["y", "m / a", "100 * m / a", "1000000 * m / a", "1000 * m * a"])],
        answer: "y", distractors: ["m / a", "100 * m / a", "1000000 * m / a", "1000 * m * a"],
        figure: (v, f) => nesneFig(f, { ciz: "tuz", satir: [FC(f, "tuz: ", "salt: ", "Salz: ") + v.m + " g", FC(f, "bir tane: ", "one grain: ", "ein Korn: ") + f.n(v.a) + " mg"], cap: FC(f, "sofra tuzu", "table salt", "Speisesalz") }),
        text: X((w) => w("Bir tartıyla {m} g sofra tuzu tartılıyor. Bir tuz tanesinin ortalama kütlesi {a} mg olduğuna göre bu tuzda yaklaşık kaç tane vardır?",
          "{m} g of table salt is weighed on a balance. If one grain of salt has an average mass of {a} mg, about how many grains are there?",
          "Auf einer Waage werden {m} g Speisesalz abgewogen. Ein Salzkorn hat im Mittel {a} mg. Wie viele Körner sind es ungefähr?")),
        steps: X((w) => [
          w("{m} g = {=1000*m} mg.", "{m} g = {=1000*m} mg.", "{m} g = {=1000*m} mg."),
          w("Tane sayısı = {=1000*m} / {a} = {y}.", "Number of grains = {=1000*m} / {a} = {y}.", "Anzahl = {=1000*m} / {a} = {y}.")]),
      },
    ],
  });

  QB.add({
    id: "fiz9-bilim-onek-turetilmis-birim-zor", subject: "fizik", topic: "bilim", grade: 9, level: 3,
    aile: "k9p3-bilim-onek",
    unit: "kg/m³", decimals: 0,
    scenarios: [
      { // k1 özkütle g/cm³ → kg/m³
        vars: { r: { values: [0.8, 2.7, 7.9, 11.3] }, y: "r * 1000" },
        where: dist(["y", "r", "r * 100", "r * 1000000", "r / 1000"], 3),
        answer: "y", distractors: ["r", "r * 100", "r * 1000000", "r / 1000"],
        figure: (v, f) => nesneFig(f, { ciz: "crate", satir: ["ρ = " + f.n(v.r) + " g/cm³", "1 g = 10⁻³ kg", "1 cm³ = 10⁻⁶ m³"], cap: FC(f, "malzeme tablosu", "materials table", "Stofftabelle") }),
        text: X((w) => w("Bir malzeme tablosunda bir maddenin özkütlesi {r} g/cm³ olarak verilmiş. Bu özkütle kaç kg/m³ eder?",
          "A materials table gives the density of a substance as {r} g/cm³. How many kg/m³ is this density?",
          "In einer Stofftabelle ist die Dichte eines Stoffs mit {r} g/cm³ angegeben. Wie viele kg/m³ sind das?")),
        steps: X((w) => [
          w("Pay: {r} g = {r}·10⁻³ kg. Payda: 1 cm³ = 10⁻⁶ m³.", "Numerator: {r} g = {r}·10⁻³ kg. Denominator: 1 cm³ = 10⁻⁶ m³.", "Zähler: {r} g = {r}·10⁻³ kg. Nenner: 1 cm³ = 10⁻⁶ m³."),
          w("ρ = {r}·10⁻³ / 10⁻⁶ = {r}·10³ = {y} kg/m³.", "ρ = {r}·10⁻³ / 10⁻⁶ = {r}·10³ = {y} kg/m³.", "ρ = {r}·10⁻³ / 10⁻⁶ = {r}·10³ = {y} kg/m³.")]),
      },
      { // k2 hücre hızı µm/s → mm/dk
        unit: { tr: "mm/dk", en: "mm/min", de: "mm/min" }, decimals: 1,
        vars: { v: { values: [5, 10, 25, 50] }, y: "v * 60 / 1000" },
        where: dist(["y", "v * 60", "v / 1000", "v / 60 / 1000", "v * 60 / 100"], 3),
        answer: "y", distractors: ["v * 60", "v / 1000", "v / 60 / 1000", "v * 60 / 100"],
        figure: (v, f) => nesneFig(f, { ciz: "hucre", satir: ["v = " + v.v + " µm/s", "1 mm = 1000 µm", "1 dk = 60 s"], cap: FC(f, "kamçılı hücre", "flagellated cell", "Geißelzelle") }),
        text: X((w) => w("Mikroskop altında kamçısıyla yüzen bir hücrenin sürati {v} µm/s ölçülüyor. Bu sürat kaç mm/dk eder?",
          "Under a microscope a cell swimming with its flagellum moves at {v} µm/s. How many mm per minute is this speed?",
          "Unter dem Mikroskop schwimmt eine Zelle mit ihrer Geißel mit {v} µm/s. Wie viele mm pro Minute sind das?")),
        steps: X((w) => [
          w("1 dakikada {v}·60 = {=v*60} µm yol alır.", "In 1 minute it covers {v}·60 = {=v*60} µm.", "In 1 Minute legt sie {v}·60 = {=v*60} µm zurück."),
          w("{=v*60} µm = {=v*60} / 1000 = {y} mm → {y} mm/dk.", "{=v*60} µm = {=v*60} / 1000 = {y} mm → {y} mm/min.", "{=v*60} µm = {=v*60} / 1000 = {y} mm → {y} mm/min.")]),
      },
      { // k3 top kâğıt kalınlığından tek yaprak (µm)
        unit: "µm", decimals: 0,
        vars: { Hc: { values: [4.5, 5, 5.5, 6] }, y: "Hc * 10000 / 500" },
        where: dist(["y", "Hc * 10 / 500", "Hc * 1000 / 500", "Hc / 500", "Hc * 100000 / 500"], 3),
        answer: "y", distractors: ["Hc * 10 / 500", "Hc * 1000 / 500", "Hc / 500", "Hc * 100000 / 500"],
        figure: (v, f) => nesneFig(f, { ciz: "kagit", satir: [FC(f, "500 yaprak", "500 sheets", "500 Blatt"), FC(f, "yükseklik: ", "height: ", "Höhe: ") + f.n(v.Hc) + " cm"], cap: FC(f, "bir top kâğıt", "a ream of paper", "ein Paket Papier") }),
        text: X((w) => w("500 yapraklık bir top fotokopi kâğıdının yüksekliği cetvelle {Hc} cm ölçülüyor. Bir yaprağın kalınlığı kaç µm'dir?",
          "A ream of 500 sheets of copy paper is measured with a ruler and is {Hc} cm high. How thick is one sheet, in µm?",
          "Ein Paket mit 500 Blatt Kopierpapier ist laut Lineal {Hc} cm hoch. Wie dick ist ein Blatt in µm?")),
        steps: X((w) => [
          w("Bir yaprak: {Hc} / 500 = {=Hc/500:3} cm.", "One sheet: {Hc} / 500 = {=Hc/500:3} cm.", "Ein Blatt: {Hc} / 500 = {=Hc/500:3} cm."),
          w("1 cm = 10 000 µm → {=Hc/500:3} · 10 000 = {y} µm.", "1 cm = 10 000 µm → {=Hc/500:3} · 10 000 = {y} µm.", "1 cm = 10 000 µm → {=Hc/500:3} · 10 000 = {y} µm.")]),
      },
      { // k4 debi L/dk → m³/h
        unit: "m³/h", decimals: 2,
        vars: { q: { values: [10, 12, 15, 20, 25] }, y: "q * 60 / 1000" },
        where: dist(["y", "q * 60", "q / 1000", "q * 60 / 100", "q / 60"], 2),
        answer: "y", distractors: ["q * 60", "q / 1000", "q * 60 / 100", "q / 60"],
        figure: (v, f) => nesneFig(f, { ciz: "musluk", satir: [v.q + " L/dk", "1 m³ = 1000 L", "1 h = 60 dk"], cap: FC(f, "bahçe musluğu", "garden tap", "Gartenhahn") }),
        text: X((w) => w("Bir bahçe musluğundan dakikada {q} L su akıyor. Bu akış hızı kaç m³/h (metreküp/saat) eder?",
          "{q} L of water flows from a garden tap every minute. How many m³/h (cubic metres per hour) is this flow rate?",
          "Aus einem Gartenhahn fließen pro Minute {q} L Wasser. Wie viele m³/h (Kubikmeter pro Stunde) sind das?")),
        steps: X((w) => [
          w("1 saatte {q}·60 = {=q*60} L akar.", "In 1 hour {q}·60 = {=q*60} L flows.", "In 1 Stunde fließen {q}·60 = {=q*60} L."),
          w("{=q*60} L = {=q*60} / 1000 = {y} m³ → {y} m³/h.", "{=q*60} L = {=q*60} / 1000 = {y} m³ → {y} m³/h.", "{=q*60} L = {=q*60} / 1000 = {y} m³ → {y} m³/h.")]),
      },
      { // k5 bir litrede kaç damla (µL)
        unit: "", decimals: 0,
        vars: { d: { values: [40, 50, 80, 100] }, y: "1000000 / d" },
        where: [isInt("y"), ...dist(["y", "1000 / d", "100000 / d", "1000 * d", "10000000 / d"])],
        answer: "y", distractors: ["1000 / d", "100000 / d", "1000 * d", "10000000 / d"],
        figure: (v, f) => nesneFig(f, { ciz: "damla", satir: [FC(f, "bir damla: ", "one drop: ", "ein Tropfen: ") + v.d + " µL", "1 L = 10⁶ µL"], cap: FC(f, "damlalık", "dropper", "Tropfpipette") }),
        text: X((w) => w("Bir damlalıktan düşen her damlanın hacmi {d} µL (mikrolitre) ölçülüyor. 1 L su bu damlalıkla kaç damlada boşaltılır?",
          "Each drop falling from a dropper has a volume of {d} µL (microlitres). How many drops does it take to empty 1 L of water with this dropper?",
          "Jeder Tropfen aus einer Tropfpipette hat {d} µL (Mikroliter). Wie viele Tropfen braucht man, um 1 L Wasser zu entleeren?")),
        steps: X((w) => [
          w("µ = 10⁻⁶: 1 L = 1 000 000 µL.", "µ = 10⁻⁶: 1 L = 1 000 000 µL.", "µ = 10⁻⁶: 1 L = 1 000 000 µL."),
          w("Damla sayısı = 1 000 000 / {d} = {y}.", "Number of drops = 1 000 000 / {d} = {y}.", "Anzahl = 1 000 000 / {d} = {y}.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "k9p3-bilim-veri" (9 | bilim | orta, zor): deney tablosundan ilişki kurma
  // =====================================================================================
  QB.add({
    id: "fiz9-bilim-veri-tablo-dogrusal-orta", subject: "fizik", topic: "bilim", grade: 9, level: 2,
    aile: "k9p3-bilim-veri",
    unit: { tr: "dk", en: "min", de: "min" }, decimals: 0,
    scenarios: [
      { // k1 mum boyu – zaman: ne zaman biter
        vars: { L0: { values: [20, 24, 30] }, r: { values: [0.2, 0.25, 0.4] }, y: "L0 / r" },
        where: [isInt("y"), "y <= 150", "L0 - 30 * r > 0", ...dist(["y", "L0 / (10 * r)", "L0 * r", "(L0 - 30 * r) / r", "2 * L0 / r"])],
        answer: "y", distractors: ["L0 / (10 * r)", "L0 * r", "(L0 - 30 * r) / r", "2 * L0 / r"],
        figure: (v, f) => tabFig(f, [[FC(f, "t (dk)", "t (min)", "t (min)"), 0, 10, 20, 30], [FC(f, "boy (cm)", "length (cm)", "Länge (cm)"), v.L0, v.L0 - 10 * v.r, v.L0 - 20 * v.r, v.L0 - 30 * v.r]], FC(f, "yanan mumun boyu", "length of a burning candle", "Länge einer brennenden Kerze")),
        text: X((w) => w("Bir öğrenci yanan bir mumun boyunu 10 dakikada bir ölçüp tabloya yazıyor. Mum aynı hızla kısalmaya devam ederse, yakıldığı andan kaç dakika sonra tamamen biter?",
          "A student measures the length of a burning candle every 10 minutes and writes it in the table. If the candle keeps getting shorter at the same rate, how many minutes after being lit does it burn out completely?",
          "Ein Schüler misst alle 10 Minuten die Länge einer brennenden Kerze und trägt sie in die Tabelle ein. Wie viele Minuten nach dem Anzünden ist die Kerze ganz abgebrannt, wenn sie gleichmäßig weiter kürzer wird?")),
        steps: X((w) => [
          w("Her 10 dk'da {=10*r} cm kısalıyor: dakikada {r} cm.", "It gets {=10*r} cm shorter every 10 min: {r} cm per minute.", "Alle 10 min {=10*r} cm kürzer: {r} cm pro Minute."),
          w("Başlangıç boyu {L0} cm → t = {L0} / {r} = {y} dk.", "Starting length {L0} cm → t = {L0} / {r} = {y} min.", "Anfangslänge {L0} cm → t = {L0} / {r} = {y} min.")]),
      },
      { // k2 kitap kolisi: dara (boş koli kütlesi)
        unit: "kg", decimals: 1,
        vars: { a: { values: [0.4, 0.5, 0.6, 0.8] }, b: { values: [1.2, 1.5, 2] }, y: "b" },
        where: dist(["y", "b + 2 * a", "a", "b + a", "2 * a"], 1),
        answer: "y", distractors: ["b + 2 * a", "a", "b + a", "2 * a"],
        figure: (v, f) => tabFig(f, [[FC(f, "kitap sayısı", "books", "Bücher"), 2, 4, 6, 8], [FC(f, "kütle (kg)", "mass (kg)", "Masse (kg)"), v.b + 2 * v.a, v.b + 4 * v.a, v.b + 6 * v.a, v.b + 8 * v.a]], FC(f, "koli + özdeş kitaplar", "box + identical books", "Karton + gleiche Bücher")),
        text: X((w) => w("Bir koliye özdeş kitaplar konarak koli ile kitapların toplam kütlesi tabloda verilmiştir. Boş kolinin kütlesi kaç kg'dır?",
          "Identical books are put into a box; the table gives the total mass of the box and books. What is the mass of the empty box, in kg?",
          "In einen Karton werden gleiche Bücher gelegt; die Tabelle zeigt die Gesamtmasse von Karton und Büchern. Wie groß ist die Masse des leeren Kartons in kg?")),
        steps: X((w) => [
          w("Her 2 kitapta kütle {=2*a} kg artıyor: bir kitap {a} kg.", "Every 2 books add {=2*a} kg: one book is {a} kg.", "Je 2 Bücher kommen {=2*a} kg dazu: ein Buch wiegt {a} kg."),
          w("2 kitapla {=b+2*a} kg → koli = {=b+2*a} − 2·{a} = {y} kg.", "With 2 books {=b+2*a} kg → box = {=b+2*a} − 2·{a} = {y} kg.", "Mit 2 Büchern {=b+2*a} kg → Karton = {=b+2*a} − 2·{a} = {y} kg.")]),
      },
      { // k3 depodaki yakıt – yol: menzil
        unit: "km", decimals: 0,
        vars: { V0: { values: [40, 45, 50] }, c: { values: [5, 6, 8] }, y: "V0 * 100 / c" },
        where: [isInt("y"), "V0 - 3 * c > 0", ...dist(["y", "V0 / c", "V0 * c", "V0 * 100 / c - 300", "V0 * 10 / c"])],
        answer: "y", distractors: ["V0 / c", "V0 * c", "V0 * 100 / c - 300", "V0 * 10 / c"],
        figure: (v, f) => tabFig(f, [[FC(f, "yol (km)", "distance (km)", "Strecke (km)"), 0, 100, 200, 300], [FC(f, "yakıt (L)", "fuel (L)", "Kraftstoff (L)"), v.V0, v.V0 - v.c, v.V0 - 2 * v.c, v.V0 - 3 * v.c]], FC(f, "depodaki yakıt", "fuel in the tank", "Kraftstoff im Tank")),
        text: X((w) => w("Bir otomobilin deposundaki yakıt miktarı, gidilen yola göre tablodaki gibi değişiyor. Otomobil aynı şekilde yakıt harcamaya devam ederse, depo dolu iken yola çıktığı noktadan itibaren toplam kaç km gidebilir?",
          "The amount of fuel in a car's tank changes with the distance driven as shown in the table. If the car keeps using fuel the same way, how many km in total can it go from the starting point, where the tank was full?",
          "Die Kraftstoffmenge im Tank eines Autos ändert sich mit der Strecke wie in der Tabelle. Wie viele km kann das Auto ab dem Start mit vollem Tank insgesamt fahren, wenn es gleich weiter verbraucht?")),
        steps: X((w) => [
          w("Her 100 km'de {c} L azalıyor; depo başta {V0} L.", "It drops by {c} L every 100 km; the tank starts with {V0} L.", "Pro 100 km {c} L weniger; der Tank hat anfangs {V0} L."),
          w("Menzil = {V0} / {c} · 100 = {y} km.", "Range = {V0} / {c} · 100 = {y} km.", "Reichweite = {V0} / {c} · 100 = {y} km.")]),
      },
      { // k4 fide boyu – gün: kaçıncı gün H cm
        unit: { tr: "gün", en: "days", de: "Tage" }, decimals: 0,
        vars: { h0: { values: [2, 3, 4] }, g: { values: [0.5, 0.8, 1.2] }, k: { values: [10, 12, 15] }, Hh: "h0 + g * k", y: "k" },
        where: dist(["y", "Hh / g", "(Hh - h0) / (2 * g)", "2 * k", "(Hh + h0) / g"]),
        answer: "y", distractors: ["Hh / g", "(Hh - h0) / (2 * g)", "2 * k", "(Hh + h0) / g"],
        figure: (v, f) => tabFig(f, [[FC(f, "gün", "day", "Tag"), 0, 2, 4, 6], [FC(f, "boy (cm)", "height (cm)", "Höhe (cm)"), v.h0, v.h0 + 2 * v.g, v.h0 + 4 * v.g, v.h0 + 6 * v.g]], FC(f, "fasulye fidesi", "bean seedling", "Bohnenkeimling")),
        text: X((w) => w("Bir fasulye fidesinin boyu iki günde bir ölçülüp tabloya yazılıyor. Fide aynı hızla uzamaya devam ederse boyu ölçümün başlangıcından kaç gün sonra {Hh} cm olur?",
          "A bean seedling's height is measured every two days and written in the table. If it keeps growing at the same rate, how many days after the first measurement is it {Hh} cm tall?",
          "Die Höhe eines Bohnenkeimlings wird alle zwei Tage gemessen und in die Tabelle eingetragen. Nach wie vielen Tagen ab der ersten Messung ist er {Hh} cm hoch, wenn er gleichmäßig weiterwächst?")),
        steps: X((w) => [
          w("Her 2 günde {=2*g} cm uzuyor: günde {g} cm.", "It grows {=2*g} cm every 2 days: {g} cm per day.", "Alle 2 Tage {=2*g} cm: {g} cm pro Tag."),
          w("Gereken uzama {Hh} − {h0} = {=Hh-h0} cm → {=Hh-h0} / {g} = {y} gün.", "Growth needed {Hh} − {h0} = {=Hh-h0} cm → {=Hh-h0} / {g} = {y} days.", "Nötiges Wachstum {Hh} − {h0} = {=Hh-h0} cm → {=Hh-h0} / {g} = {y} Tage.")]),
      },
      { // k5 dereceli silindir + bilye: N bilyede okunan hacim
        unit: "mL", decimals: 0,
        vars: { V0: { values: [40, 50, 60] }, a: { values: [2, 2.5, 4] }, N: { values: [24, 30, 36] }, y: "V0 + a * N" },
        where: ["y <= 250", isInt("y"), ...dist(["y", "a * N", "V0 + a * N / 5", "V0 + 15 * a + a * N", "V0 * N / 15"])],
        answer: "y", distractors: ["a * N", "V0 + a * N / 5", "V0 + 15 * a + a * N", "V0 * N / 15"],
        figure: (v, f) => tabFig(f, [[FC(f, "bilye sayısı", "marbles", "Murmeln"), 0, 5, 10, 15], [FC(f, "okunan (mL)", "reading (mL)", "Anzeige (mL)"), v.V0, v.V0 + 5 * v.a, v.V0 + 10 * v.a, v.V0 + 15 * v.a]], FC(f, "dereceli silindirde su ve bilyeler", "water and marbles in a measuring cylinder", "Wasser und Murmeln im Messzylinder")),
        text: X((w) => w("Su dolu bir dereceli silindire özdeş bilyeler atılarak su seviyesi okunuyor; ölçümler tabloda verilmiştir. Silindirde {N} bilye varken su seviyesi kaç mL okunur? (Su taşmıyor.)",
          "Identical marbles are dropped into a measuring cylinder holding water and the level is read; the readings are in the table. What does the cylinder read, in mL, with {N} marbles in it? (The water does not overflow.)",
          "In einen Messzylinder mit Wasser werden gleiche Murmeln gegeben und der Pegel abgelesen; die Werte stehen in der Tabelle. Welcher Wert in mL wird bei {N} Murmeln abgelesen? (Das Wasser läuft nicht über.)")),
        steps: X((w) => [
          w("Her 5 bilyede {=5*a} mL artıyor: bir bilye {a} mL; başta {V0} mL su.", "Every 5 marbles add {=5*a} mL: one marble is {a} mL; there are {V0} mL of water at first.", "Je 5 Murmeln {=5*a} mL mehr: eine Murmel {a} mL; anfangs {V0} mL Wasser."),
          w("{N} bilyede: {V0} + {a}·{N} = {y} mL.", "With {N} marbles: {V0} + {a}·{N} = {y} mL.", "Mit {N} Murmeln: {V0} + {a}·{N} = {y} mL.")]),
      },
    ],
  });

  QB.add({
    id: "fiz9-bilim-veri-dogrusal-olmayan-zor", subject: "fizik", topic: "bilim", grade: 9, level: 3,
    aile: "k9p3-bilim-veri",
    unit: "cm", decimals: 0,
    scenarios: [
      { // k1 sarkaç: T² ∝ L
        vars: { L1: { values: [10, 20, 25] }, T1: { values: [0.6, 0.9, 1] }, k: { values: [4, 5] }, y: "k * k * L1" },
        where: dist(["y", "k * L1", "2 * k * L1", "k * k * L1 / 2", "pow(k, 3) * L1"]),
        answer: "y", distractors: ["k * L1", "2 * k * L1", "k * k * L1 / 2", "pow(k, 3) * L1"],
        figure: (v, f) => tabFig(f, [["L (cm)", v.L1, 4 * v.L1, 9 * v.L1], [FC(f, "periyot (s)", "period (s)", "Periode (s)"), v.T1, 2 * v.T1, 3 * v.T1]], FC(f, "basit sarkaç deneyi", "simple pendulum experiment", "Fadenpendel-Versuch"), FC(f, "periyot = bir tam salınım süresi", "period = time of one full swing", "Periode = Dauer einer vollen Schwingung")),
        text: X((w) => w("Bir sarkaç deneyinde ip boyu L değiştirilerek periyot ölçülüyor; sonuçlar tabloda verilmiştir. Tablodaki ilişki sürdüğüne göre periyodun {=k*T1} s olması için ip boyu kaç cm olmalıdır?",
          "In a pendulum experiment the string length L is changed and the period is measured; the results are in the table. If the relation in the table continues, how long, in cm, must the string be for a period of {=k*T1} s?",
          "Bei einem Pendelversuch wird die Fadenlänge L verändert und die Periode gemessen; die Ergebnisse stehen in der Tabelle. Wie lang in cm muss der Faden für eine Periode von {=k*T1} s sein, wenn der Zusammenhang gilt?")),
        steps: X((w) => [
          w("Periyot 2 ve 3 katına çıkınca boy 4 ve 9 katına çıkıyor: L, periyodun karesiyle orantılı.", "When the period doubles and triples, the length becomes 4 and 9 times: L is proportional to the square of the period.", "Bei doppelter und dreifacher Periode wird die Länge 4- und 9-mal so groß: L ist proportional zum Quadrat der Periode."),
          w("{=k*T1} s = {k}·{T1} s → L = {k}²·{L1} = {y} cm.", "{=k*T1} s = {k}·{T1} s → L = {k}²·{L1} = {y} cm.", "{=k*T1} s = {k}·{T1} s → L = {k}²·{L1} = {y} cm.")]),
      },
      { // k2 kare levhalar: m ∝ a²
        unit: "g", decimals: 0,
        vars: { c: { values: [0.5, 0.75, 1, 1.5] }, A: { values: [8, 10, 12] }, y: "c * A * A" },
        where: [isInt("y"), isInt("4 * c"), ...dist(["y", "6 * c * A", "2 * c * A", "c * pow(A, 3) / 6", "c * A * A / 2"])],
        answer: "y", distractors: ["6 * c * A", "2 * c * A", "c * pow(A, 3) / 6", "c * A * A / 2"],
        figure: (v, f) => tabFig(f, [[FC(f, "kenar (cm)", "side (cm)", "Seite (cm)"), 2, 4, 6], [FC(f, "kütle (g)", "mass (g)", "Masse (g)"), 4 * v.c, 16 * v.c, 36 * v.c]], FC(f, "aynı kalınlıkta kare levhalar", "square plates of equal thickness", "quadratische Platten gleicher Dicke")),
        text: X((w) => w("Aynı sacdan kesilmiş, aynı kalınlıkta kare levhaların kenar uzunlukları ve kütleleri tabloda verilmiştir. Aynı sacdan kesilen {A} cm kenarlı kare bir levhanın kütlesi kaç g'dır?",
          "Square plates cut from the same metal sheet, all of the same thickness, have the side lengths and masses shown in the table. What is the mass, in g, of a square plate with {A} cm sides cut from the same sheet?",
          "Quadratische Platten aus demselben Blech mit gleicher Dicke haben die Seitenlängen und Massen der Tabelle. Welche Masse in g hat eine quadratische Platte mit {A} cm Seitenlänge aus demselben Blech?")),
        steps: X((w) => [
          w("Kenar 2 ve 3 katına çıkınca kütle 4 ve 9 katına çıkıyor: m, kenarın karesiyle (alanla) orantılı.", "When the side becomes 2 and 3 times, the mass becomes 4 and 9 times: m is proportional to the square of the side (the area).", "Bei 2- und 3-facher Seite wird die Masse 4- und 9-mal so groß: m ist proportional zum Quadrat der Seite (zur Fläche)."),
          w("1 cm²'nin kütlesi {=4*c} / 4 = {c} g → m = {c}·{A}² = {y} g.", "1 cm² has mass {=4*c} / 4 = {c} g → m = {c}·{A}² = {y} g.", "1 cm² hat {=4*c} / 4 = {c} g → m = {c}·{A}² = {y} g.")]),
      },
      { // k3 küpler: m ∝ a³ → kenar
        decimals: 1,
        vars: { r: { values: [2.7, 7.9, 8.9, 11.3] }, k: { values: [4, 5, 6] }, M: "r * pow(k, 3)", y: "k" },
        where: dist(["y", "k * k", "pow(k, 1.5)", "3 * k", "pow(k, 3) / 9"], 1),
        answer: "y", distractors: ["k * k", "pow(k, 1.5)", "3 * k", "pow(k, 3) / 9"],
        figure: (v, f) => tabFig(f, [[FC(f, "kenar (cm)", "edge (cm)", "Kante (cm)"), 1, 2, 3], [FC(f, "kütle (g)", "mass (g)", "Masse (g)"), v.r, 8 * v.r, 27 * v.r]], FC(f, "aynı maddeden dolu küpler", "solid cubes of the same material", "Vollwürfel aus demselben Stoff")),
        text: X((w) => w("Aynı maddeden yapılmış dolu küplerin kenar uzunlukları ve kütleleri tabloda verilmiştir. Aynı maddeden yapılmış {M} g kütleli dolu bir küpün bir kenarı kaç cm'dir?",
          "Solid cubes made of the same material have the edge lengths and masses in the table. How long, in cm, is the edge of a solid cube of the same material with a mass of {M} g?",
          "Vollwürfel aus demselben Stoff haben die Kantenlängen und Massen der Tabelle. Wie lang in cm ist die Kante eines Vollwürfels aus demselben Stoff mit {M} g?")),
        steps: X((w) => [
          w("Kenar 2 ve 3 katına çıkınca kütle 8 ve 27 katına çıkıyor: m, kenarın küpüyle (hacimle) orantılı.", "When the edge becomes 2 and 3 times, the mass becomes 8 and 27 times: m is proportional to the cube of the edge (the volume).", "Bei 2- und 3-facher Kante wird die Masse 8- und 27-mal so groß: m ist proportional zur dritten Potenz der Kante (zum Volumen)."),
          w("{M} / {r} = {=M/r} = a³ → a = {y} cm.", "{M} / {r} = {=M/r} = a³ → a = {y} cm.", "{M} / {r} = {=M/r} = a³ → a = {y} cm.")]),
      },
      { // k4 aydınlanma ∝ 1/r²
        unit: "lx", decimals: 0,
        vars: { E1: { values: [360, 720, 1800, 3600] }, k: { values: [4, 5, 6] }, y: "E1 / (k * k)" },
        where: [isInt("y"), isInt("E1 / 9"), ...dist(["y", "E1 / k", "E1 / (2 * k)", "E1 / pow(k, 3)", "E1 / 9 - E1 / 4"])],
        answer: "y", distractors: ["E1 / k", "E1 / (2 * k)", "E1 / pow(k, 3)", "E1 / 9 - E1 / 4"],
        figure: (v, f) => tabFig(f, [[FC(f, "uzaklık (m)", "distance (m)", "Abstand (m)"), 1, 2, 3], [FC(f, "aydınlanma (lx)", "illuminance (lx)", "Beleuchtung (lx)"), v.E1, v.E1 / 4, v.E1 / 9]], FC(f, "lamba ve ışık ölçer", "lamp and light meter", "Lampe und Luxmeter")),
        text: X((w) => w("Bir lambadan farklı uzaklıklarda ışık ölçerle ölçülen aydınlanma değerleri tabloda verilmiştir. Aynı ilişki sürdüğüne göre lambadan {k} m uzaklıkta aydınlanma kaç lx olur?",
          "The table gives the illuminance measured with a light meter at different distances from a lamp. If the same relation holds, what is the illuminance, in lx, {k} m from the lamp?",
          "Die Tabelle zeigt die mit einem Luxmeter gemessene Beleuchtungsstärke in verschiedenen Abständen von einer Lampe. Wie groß ist sie in {k} m Abstand in lx, wenn der Zusammenhang gilt?")),
        steps: X((w) => [
          w("Uzaklık 2 ve 3 katına çıkınca aydınlanma 1/4 ve 1/9'una iniyor: E, uzaklığın karesiyle ters orantılı.", "When the distance becomes 2 and 3 times, the illuminance drops to 1/4 and 1/9: E is inversely proportional to the square of the distance.", "Bei 2- und 3-fachem Abstand sinkt die Beleuchtung auf 1/4 und 1/9: E ist umgekehrt proportional zum Quadrat des Abstands."),
          w("{k} m'de: E = {E1} / {k}² = {y} lx.", "At {k} m: E = {E1} / {k}² = {y} lx.", "Bei {k} m: E = {E1} / {k}² = {y} lx.")]),
      },
      { // k5 kap + sıvı: iki noktadan özkütle
        unit: "g/mL", decimals: 2,
        vars: { r: { values: [0.8, 0.9, 1.2, 1.5] }, m0: { values: [120, 150, 200] }, y: "r" },
        where: dist(["y", "(m0 + 100 * r) / 100", "(m0 + 300 * r) / 300", "m0 / 100", "(m0 + 200 * r) / 200"], 2),
        answer: "y", distractors: ["(m0 + 100 * r) / 100", "(m0 + 300 * r) / 300", "m0 / 100", "(m0 + 200 * r) / 200"],
        figure: (v, f) => tabFig(f, [[FC(f, "sıvı (mL)", "liquid (mL)", "Flüssigkeit (mL)"), 100, 200, 300], [FC(f, "toplam (g)", "total (g)", "gesamt (g)"), v.m0 + 100 * v.r, v.m0 + 200 * v.r, v.m0 + 300 * v.r]], FC(f, "kap + sıvı tartımı", "weighing container + liquid", "Gefäß + Flüssigkeit wiegen")),
        text: X((w) => w("Bir kaba farklı hacimlerde aynı sıvıdan konup kap ile sıvının toplam kütlesi tartılıyor; sonuçlar tabloda verilmiştir. Sıvının özkütlesi kaç g/mL'dir?",
          "Different volumes of the same liquid are poured into a container and the total mass of container and liquid is weighed; the results are in the table. What is the density of the liquid, in g/mL?",
          "In ein Gefäß werden verschiedene Volumen derselben Flüssigkeit gegeben und Gefäß samt Flüssigkeit gewogen; die Ergebnisse stehen in der Tabelle. Wie groß ist die Dichte der Flüssigkeit in g/mL?")),
        steps: X((w) => [
          w("Her 100 mL sıvı kütleyi {=100*r} g artırıyor (kabın kütlesi sabit kalır).", "Every 100 mL of liquid adds {=100*r} g (the container's mass stays the same).", "Je 100 mL Flüssigkeit kommen {=100*r} g dazu (die Gefäßmasse bleibt gleich)."),
          w("ρ = {=100*r} g / 100 mL = {y} g/mL (boş kap {m0} g).", "ρ = {=100*r} g / 100 mL = {y} g/mL (the empty container is {m0} g).", "ρ = {=100*r} g / 100 mL = {y} g/mL (leeres Gefäß {m0} g).")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
