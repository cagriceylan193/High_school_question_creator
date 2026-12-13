// FİZİK · kuvvet (9. sınıf, kolay) — aile-26 (#35): dengeleyen bilinmeyen kuvvet, yüzeyin tepki kuvveti ve
// statik sürtünme.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile26.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  // ok + yazı kısayolu
  const ok = (f, x1, y1, x2, y2, s, tx, ty, a) => f.arrow(x1, y1, x2, y2, "acc", 8) + f.text(tx, ty, s, { a: a || "middle", halo: true });
  // tavan: taralı üst çizgi
  const tavan = (f, x1, x2, y) => { let t = f.line(x1, y, x2, y, "thick"); for (let x = x1 + 4; x < x2; x += 10) t += f.line(x, y, x + 6, y - 6, "thin"); return t; };
  // masa: üst tabla ve iki ayak (tabla üstü y)
  const masa = (f, x1, x2, y) => f.rect(x1, y, x2 - x1, 8, "obj") + f.line(x1 + 10, y + 8, x1 + 10, 180, "thick") + f.line(x2 - 10, y + 8, x2 - 10, 180, "thick") + f.ground(x1 - 20, x2 + 20, 180);

  // ---------- Aile "kuvvet-denge-bilinmeyen" (9 | kuvvet | kolay): cismi dengede tutan bilinmeyen kuvvet ----------
  QB.add({
    id: "fiz9-kuvvet-denge-bilinmeyen-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "kuvvet-denge-bilinmeyen",
    unit: "N",
    scenarios: [
      { // k1 yere bağlı sıcak hava balonu: ip gerilmesi
        vars: { L: { values: [5000, 6000, 8000] }, G: { values: [3000, 4000] } },
        answer: "L - G",
        distractors: ["L + G", "L", "(L - G) / 2", "2 * (L - G)"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.ground(40, 280, 182), f.balonSekli(160, 62, 40, 46, { ip: 10, sepet: true }), f.line(160, 138, 160, 182, "thick"),
            ok(f, 96, 100, 96, 44, "F = " + f.n(v.L) + " N", 90, 72, "end"), ok(f, 222, 50, 222, 106, "G = " + f.n(v.G) + " N", 230, 78, "start"),
            ok(f, 176, 146, 176, 178, "T = ?", 184, 164, "start"));
          return s;
        },
        text: X((w) => w("Yere bir iple bağlı sıcak hava balonu durgun hâldedir. Havanın balona uyguladığı yukarı yönlü kaldırma kuvveti {L} N, balonun sepeti ve yolcularıyla birlikte toplam ağırlığı {G} N'dur. İp düşey olduğuna göre ipteki gerilme kuvveti kaç N'dur?",
          "A hot-air balloon tied to the ground by a rope is at rest. The upward buoyant force of the air on it is {L} N and its total weight, basket and passengers included, is {G} N. If the rope is vertical, what is the tension in the rope, in N?",
          "Ein mit einem Seil am Boden befestigter Heißluftballon ist in Ruhe. Die Auftriebskraft der Luft nach oben beträgt {L} N, das Gesamtgewicht mit Korb und Fahrgästen {G} N. Wie groß ist die Seilkraft im senkrechten Seil, in N?")),
        steps: X((w) => [
          w("Balon durgun, net kuvvet sıfır: yukarı kuvvet = aşağı kuvvetler, {L} = {G} + T.", "The balloon is at rest, so the net force is zero: up = down, {L} = {G} + T.", "Der Ballon ruht, die Nettokraft ist null: {L} = {G} + T."),
          w("T = {L} − {G} = {=L-G} N.", "T = {L} − {G} = {=L-G} N.", "T = {L} − {G} = {=L-G} N.")]),
      },
      { // k2 akıntıda tutulan gemi: römorkörün kuvveti
        vars: { F1: { values: [3000, 4000] }, F2: { values: [1000, 1500] }, F3: { values: [2000, 2500] } },
        answer: "F1 + F2 - F3",
        distractors: ["F1 + F2 + F3", "F1 + F2", "F1 - F3", "(F1 + F2 - F3) / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.rect(0, 120, 320, 80, "liq"), f.gemiSekli(120, 102, 100, 26, { kabin: true }),
            ok(f, 226, 70, 300, 70, FC(f, "rüzgâr: ", "wind: ", "Wind: ") + f.n(v.F2) + " N", 262, 58), ok(f, 226, 160, 300, 160, FC(f, "akıntı: ", "current: ", "Strömung: ") + f.n(v.F1) + " N", 262, 148),
            ok(f, 116, 70, 40, 70, FC(f, "motor: ", "engine: ", "Motor: ") + f.n(v.F3) + " N", 78, 58), ok(f, 116, 160, 40, 160, FC(f, "römorkör: ?", "tug: ?", "Schlepper: ?"), 78, 148));
          return s;
        },
        text: X((w) => w("Bir nehirde demirlenmemiş bir gemiye akıntı doğuya doğru {F1} N, rüzgâr da yine doğuya doğru {F2} N'luk kuvvet uyguluyor. Geminin motoru batıya doğru {F3} N'luk itme sağlıyor. Geminin durgun kalması için bir römorkörün gemiyi batıya doğru kaç N'luk kuvvetle çekmesi gerekir?",
          "On a river, the current pushes an unanchored ship east with {F1} N and the wind also pushes it east with {F2} N. The ship's engine gives a westward thrust of {F3} N. What westward force must a tugboat apply for the ship to stay at rest, in N?",
          "Auf einem Fluss drückt die Strömung ein nicht verankertes Schiff mit {F1} N nach Osten, der Wind ebenfalls mit {F2} N nach Osten. Der Motor liefert {F3} N Schub nach Westen. Mit welcher Kraft muss ein Schlepper nach Westen ziehen, damit das Schiff in Ruhe bleibt, in N?")),
        steps: X((w) => [
          w("Doğuya kuvvetler: {F1} + {F2} = {=F1+F2} N; batıya: {F3} + T.", "Eastward forces: {F1} + {F2} = {=F1+F2} N; westward: {F3} + T.", "Nach Osten: {F1} + {F2} = {=F1+F2} N; nach Westen: {F3} + T."),
          w("Durgun kalması için eşit olmalı: T = {=F1+F2} − {F3} = {=F1+F2-F3} N.", "For rest they must be equal: T = {=F1+F2} − {F3} = {=F1+F2-F3} N.", "Für Ruhe müssen sie gleich sein: T = {=F1+F2} − {F3} = {=F1+F2-F3} N.")]),
      },
      { // k3 iki zincirle asılı armatür
        vars: { m: { values: [2, 3, 4, 5] } },
        answer: "10 * m / 2",
        distractors: ["10 * m", "m / 2", "20 * m", "10 * m / 4"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(tavan(f, 60, 260, 30), f.line(115, 30, 115, 120, "thick"), f.line(205, 30, 205, 120, "thick"), f.rect(95, 120, 130, 16, "obj"),
            f.text(160, 128, "m = " + f.n(v.m) + " kg", { halo: true }),
            ok(f, 115, 110, 115, 62, "T = ?", 106, 82, "end"), ok(f, 205, 110, 205, 62, "T = ?", 214, 82, "start"), ok(f, 160, 138, 160, 182, "G", 170, 166, "start"));
          return s;
        },
        text: X((w) => w("Bir sınıfın tavanına, iki özdeş düşey zincirle {m} kg kütleli bir aydınlatma armatürü asılmıştır. Armatür durgundur ve iki zincir eşit gerilmededir. Zincirlerden birindeki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
          "A {m} kg light fitting hangs from a classroom ceiling on two identical vertical chains. It is at rest and both chains carry equal tension. What is the tension in one chain, in N? (g = 10 m/s²)",
          "Eine Leuchte mit {m} kg hängt an zwei gleichen senkrechten Ketten an der Decke eines Klassenzimmers. Sie ist in Ruhe, beide Ketten sind gleich gespannt. Wie groß ist die Kraft in einer Kette, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Ağırlık G = m·g = {m}·10 = {=10*m} N.", "Weight G = m·g = {m}·10 = {=10*m} N.", "Gewicht G = m·g = {m}·10 = {=10*m} N."),
          w("Denge: 2T = G ⇒ T = {=10*m}/2 = {=5*m} N.", "Balance: 2T = G ⇒ T = {=10*m}/2 = {=5*m} N.", "Gleichgewicht: 2T = G ⇒ T = {=10*m}/2 = {=5*m} N.")]),
      },
      { // k4 sabit hızla giden otomobil: motor kuvveti
        vars: { Fh: { values: [300, 400, 500] }, Fy: { values: [200, 300] } },
        answer: "Fh + Fy",
        distractors: ["Fh - Fy", "Fh", "(Fh + Fy) / 2", "2 * (Fh + Fy)"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.ground(10, 310, 170), f.simgeBuyuk("car", 160, 145, 2.2), f.text(160, 30, FC(f, "v sabit", "v constant", "v konstant"), { cls: "b", halo: true }),
            ok(f, 210, 140, 290, 140, "F = ?", 250, 128), ok(f, 112, 124, 30, 124, FC(f, "hava: ", "air: ", "Luft: ") + f.n(v.Fh) + " N", 72, 112),
            ok(f, 112, 160, 30, 160, FC(f, "yol: ", "road: ", "Straße: ") + f.n(v.Fy) + " N", 72, 152));
          return s;
        },
        text: X((w) => w("Düz ve yatay bir otoyolda sabit hızla giden bir otomobile hava direnci {Fh} N, yolun yuvarlanma direnci {Fy} N'luk kuvvet uyguluyor; ikisi de hareketin tersine yönelmiştir. Otomobilin tekerleklerine yolun uyguladığı itici kuvvet kaç N'dur?",
          "A car moves at constant velocity on a straight, level motorway. Air resistance exerts {Fh} N and rolling resistance {Fy} N on it, both opposite to the motion. What driving force does the road exert on the wheels, in N?",
          "Ein Auto fährt mit konstanter Geschwindigkeit auf einer geraden, ebenen Autobahn. Der Luftwiderstand beträgt {Fh} N, der Rollwiderstand {Fy} N, beide entgegen der Bewegung. Welche Antriebskraft übt die Straße auf die Räder aus, in N?")),
        steps: X((w) => [
          w("Sabit hız, net kuvvetin sıfır olduğunu gösterir (eylemsizlik ilkesi).", "Constant velocity means the net force is zero (law of inertia).", "Konstante Geschwindigkeit heißt Nettokraft null (Trägheitsgesetz)."),
          w("F = {Fh} + {Fy} = {=Fh+Fy} N.", "F = {Fh} + {Fy} = {=Fh+Fy} N.", "F = {Fh} + {Fy} = {=Fh+Fy} N.")]),
      },
      { // k5 vinçte asılı sandık, aşağı çeken kılavuz ip
        vars: { m: { values: [100, 200, 300] }, F: { values: [200, 300, 500] } },
        answer: "10 * m + F",
        distractors: ["10 * m - F", "10 * m", "m + F", "F"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.line(160, 8, 160, 70, "thick"), f.nesne("crate", 130, 70, 60, 50, ""), f.line(160, 120, 161, 154, "thin"), f.kisi(145, 196, 46, 1), f.ground(90, 230, 196),
            f.text(200, 98, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), ok(f, 176, 62, 176, 20, "T = ?", 184, 40, "start"),
            ok(f, 176, 124, 176, 160, "F = " + f.n(v.F) + " N", 184, 144, "start"));
          return s;
        },
        text: X((w) => w("Bir inşaatta {m} kg kütleli bir sandık, vinç halatına asılı olarak havada durgun tutuluyor. Sandığın sallanmaması için yerdeki bir işçi, sandığın altına bağlı kılavuz ipi düşey doğrultuda {F} N'luk kuvvetle aşağı çekiyor. Vinç halatındaki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
          "On a building site, a {m} kg crate hangs at rest from a crane cable. To keep it from swinging, a worker on the ground pulls a guide rope tied under the crate vertically downward with {F} N. What is the tension in the crane cable, in N? (g = 10 m/s²)",
          "Auf einer Baustelle hängt eine Kiste mit {m} kg ruhig am Kranseil. Damit sie nicht schwingt, zieht ein Arbeiter am Boden ein unten befestigtes Führungsseil senkrecht mit {F} N nach unten. Wie groß ist die Kraft im Kranseil, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sandığa aşağı yönde ağırlık {=10*m} N ve ip kuvveti {F} N etki eder.", "Downward on the crate: weight {=10*m} N and the rope force {F} N.", "Nach unten wirken Gewicht {=10*m} N und Seilkraft {F} N."),
          w("Durgun olduğundan T = {=10*m} + {F} = {=10*m+F} N.", "Since it is at rest, T = {=10*m} + {F} = {=10*m+F} N.", "Da sie ruht: T = {=10*m} + {F} = {=10*m+F} N.")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-tepki" (9 | kuvvet | kolay): yüzeyin cisme uyguladığı tepki kuvveti ----------
  QB.add({
    id: "fiz9-kuvvet-tepki-yuzey-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "kuvvet-tepki-yuzey",
    unit: "N",
    scenarios: [
      { // k1 iple yukarı çekilen ama kalkmayan kutu
        vars: { m: { values: [10, 15, 20] }, F: { values: [30, 40, 50] } },
        answer: "10 * m - F",
        distractors: ["10 * m + F", "10 * m", "F", "(10 * m - F) / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.ground(60, 260, 170), f.nesne("crate", 130, 120, 60, 50, ""), f.line(160, 120, 160, 30, "thin"),
            f.text(122, 145, "m = " + f.n(v.m) + " kg", { a: "end", halo: true }),
            ok(f, 172, 96, 172, 46, "F = " + f.n(v.F) + " N", 180, 70, "start"), ok(f, 206, 168, 206, 132, "N = ?", 214, 146, "start"));
          return s;
        },
        text: X((w) => w("Yatay zeminde duran {m} kg kütleli bir kutuya bağlı ip, düşey doğrultuda {F} N'luk kuvvetle yukarı çekiliyor; kutu yerden kalkmıyor. Zeminin kutuya uyguladığı tepki kuvveti kaç N'dur? (g = 10 m/s²)",
          "A rope tied to a {m} kg box resting on a horizontal floor is pulled vertically upward with {F} N; the box does not leave the floor. What support force does the floor exert on the box, in N? (g = 10 m/s²)",
          "An einer {m} kg schweren Kiste auf waagerechtem Boden wird ein Seil senkrecht mit {F} N nach oben gezogen; die Kiste hebt nicht ab. Welche Stützkraft übt der Boden auf die Kiste aus, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Kutu durgun: N + F = G ⇒ N = G − F.", "The box is at rest: N + F = G ⇒ N = G − F.", "Die Kiste ruht: N + F = G ⇒ N = G − F."),
          w("N = {=10*m} − {F} = {=10*m-F} N.", "N = {=10*m} − {F} = {=10*m-F} N.", "N = {=10*m} − {F} = {=10*m-F} N.")]),
      },
      { // k2 elle bastırılan kitap
        vars: { m: { values: [1, 2] }, F: { values: [5, 10, 15] } },
        answer: "10 * m + F",
        distractors: ["F", "10 * m", "m + F", "10 * m + 2 * F"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(masa(f, 70, 250, 110), f.rect(125, 92, 70, 18, "obj"), f.text(160, 101, "m = " + f.n(v.m) + " kg", { halo: true }),
            ok(f, 160, 40, 160, 88, "F = " + f.n(v.F) + " N", 170, 58, "start"));
          return s;
        },
        text: X((w) => w("Yatay bir masanın üzerinde duran {m} kg kütleli bir sözlüğe, sayfaları düzleşsin diye bir öğrenci eliyle düşey doğrultuda {F} N'luk kuvvetle bastırıyor. Masanın sözlüğe uyguladığı tepki kuvveti kaç N'dur? (g = 10 m/s²)",
          "A {m} kg dictionary lies on a horizontal table, and a student presses it vertically downward with {F} N to flatten its pages. What support force does the table exert on the dictionary, in N? (g = 10 m/s²)",
          "Ein Wörterbuch mit {m} kg liegt auf einem waagerechten Tisch; ein Schüler drückt es mit {F} N senkrecht nach unten, damit die Seiten flach werden. Welche Stützkraft übt der Tisch auf das Wörterbuch aus, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Aşağı yönde ağırlık ({=10*m} N) ve el kuvveti ({F} N) var; yukarı yönde yalnız tepki kuvveti.", "Downward: weight ({=10*m} N) and the hand's force ({F} N); upward: only the support force.", "Nach unten: Gewicht ({=10*m} N) und Handkraft ({F} N); nach oben nur die Stützkraft."),
          w("N = {=10*m} + {F} = {=10*m+F} N.", "N = {=10*m} + {F} = {=10*m+F} N.", "N = {=10*m} + {F} = {=10*m+F} N.")]),
      },
      { // k3 üst üste iki koli: zeminin alttakine tepkisi
        vars: { m1: { values: [20, 30] }, m2: { values: [5, 10, 15] } },
        answer: "10 * (m1 + m2)",
        distractors: ["10 * m1", "10 * m2", "10 * (m1 - m2)", "m1 + m2"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.zemin("beton", 60, 260, 170), f.nesne("parcel", 120, 120, 80, 50, "K"), f.nesne("parcel", 135, 85, 50, 35, "L"),
            f.text(206, 145, "m = " + f.n(v.m1) + " kg", { a: "start", halo: true }), f.text(191, 102, "m = " + f.n(v.m2) + " kg", { a: "start", halo: true }),
            ok(f, 108, 168, 108, 132, "N = ?", 100, 146, "end"));
          return s;
        },
        text: X((w) => w("Bir depoda, yatay zemindeki {m1} kg kütleli K kolisinin üzerine {m2} kg kütleli L kolisi konmuştur. Zeminin K kolisine uyguladığı tepki kuvveti kaç N'dur? (g = 10 m/s²)",
          "In a warehouse, parcel L ({m2} kg) is placed on top of parcel K ({m1} kg), which rests on the horizontal floor. What support force does the floor exert on parcel K, in N? (g = 10 m/s²)",
          "In einem Lager liegt Paket L ({m2} kg) auf Paket K ({m1} kg), das auf dem waagerechten Boden steht. Welche Stützkraft übt der Boden auf Paket K aus, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("L, K'nin üstüne {=10*m2} N'luk kuvvetle bastırır; K'nin ağırlığı {=10*m1} N.", "L presses on K with {=10*m2} N; K's weight is {=10*m1} N.", "L drückt mit {=10*m2} N auf K; K wiegt {=10*m1} N."),
          w("N = {=10*m1} + {=10*m2} = {=10*(m1+m2)} N.", "N = {=10*m1} + {=10*m2} = {=10*(m1+m2)} N.", "N = {=10*m1} + {=10*m2} = {=10*(m1+m2)} N.")]),
      },
      { // k4 tartıda duran kişi masaya bastırıyor
        vars: { M: { values: [50, 60, 70] }, F: { values: [50, 100, 150] } },
        answer: "10 * M - F",
        distractors: ["10 * M + F", "10 * M", "F", "10 * M - 2 * F"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.ground(40, 290, 180), f.rect(95, 168, 70, 12, "obj"), f.text(130, 194, FC(f, "tartı: ?", "scale: ?", "Waage: ?"), { halo: true }),
            f.kisi(130, 168, 70, 1), f.rect(155, 120, 100, 8, "obj"), f.line(165, 128, 165, 180, "thick"), f.line(245, 128, 245, 180, "thick"),
            ok(f, 158, 70, 158, 116, "F = " + f.n(v.F) + " N", 166, 86, "start"), f.text(60, 60, "m = " + f.n(v.M) + " kg", { halo: true }));
          return s;
        },
        text: X((w) => w("Kütlesi {M} kg olan bir kişi, banyo tartısının üzerinde dik duruyor ve ellerini yanındaki masaya koyup masaya düşey doğrultuda {F} N'luk kuvvetle aşağı bastırıyor. Kişi durgun olduğuna göre tartı kaç N gösterir? (g = 10 m/s²)",
          "A person of mass {M} kg stands upright on a bathroom scale, puts their hands on a table beside them and presses the table vertically downward with {F} N. The person is at rest. What does the scale read, in N? (g = 10 m/s²)",
          "Eine Person mit {M} kg steht aufrecht auf einer Personenwaage, legt die Hände auf einen Tisch daneben und drückt ihn senkrecht mit {F} N nach unten. Die Person ruht. Was zeigt die Waage an, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Masa, kişinin ellerine {F} N'luk kuvveti yukarı doğru geri uygular (etki–tepki).", "The table pushes back up on the hands with {F} N (action–reaction).", "Der Tisch drückt mit {F} N nach oben zurück (actio = reactio)."),
          w("Kişi için: N + {F} = {=10*M} ⇒ tartı N = {=10*M-F} N gösterir.", "For the person: N + {F} = {=10*M} ⇒ the scale reads N = {=10*M-F} N.", "Für die Person: N + {F} = {=10*M} ⇒ die Waage zeigt N = {=10*M-F} N.")]),
      },
      { // k5 dinamometreyle tutulan cisim tartıda: ağırlığı bulma
        vars: { N: { values: [30, 40, 50] }, T: { values: [10, 20, 30] } },
        where: ["N != 2 * T"],
        answer: "N + T",
        distractors: ["N - T", "N", "T", "(N + T) / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(tavan(f, 110, 210, 12), f.dinamometre(160, 12, f.n(v.T) + " N"), f.rect(130, 120, 60, 40, "obj"), f.text(160, 140, "G = ?", { halo: true }),
            f.line(160, 86, 160, 120, "thin"), f.rect(105, 160, 110, 14, "obj"), f.text(160, 192, FC(f, "tartı: ", "scale: ", "Waage: ") + f.n(v.N) + " N", { halo: true }));
          return s;
        },
        text: X((w) => w("Bir laboratuvarda, dijital bir tartının üzerine konan metal blok, aynı zamanda tavana asılı bir dinamometreye bağlıdır. Blok durgunken dinamometre {T} N, tartı {N} N gösteriyor. Bloğun ağırlığı kaç N'dur?",
          "In a lab, a metal block placed on a digital scale is also attached to a spring balance hanging from the ceiling. With the block at rest, the spring balance reads {T} N and the scale {N} N. What is the block's weight, in N?",
          "Im Labor steht ein Metallblock auf einer Digitalwaage und hängt zugleich an einem Federkraftmesser an der Decke. In Ruhe zeigt der Kraftmesser {T} N, die Waage {N} N. Wie schwer ist der Block, in N?")),
        steps: X((w) => [
          w("Blok durgun: yukarı yöndeki kuvvetler (ip ve tartının tepkisi) ağırlığı dengeler.", "The block is at rest: the upward forces (rope and the scale's support) balance its weight.", "Der Block ruht: die Kräfte nach oben (Seil und Waage) gleichen das Gewicht aus."),
          w("G = {T} + {N} = {=N+T} N.", "G = {T} + {N} = {=N+T} N.", "G = {T} + {N} = {=N+T} N.")]),
      },
    ],
  });

  // ---------- Aile "kuvvet-statik-surtunme" (9 | kuvvet | kolay): kaymayan cisimde sürtünme ve kaymaya başlama ----------
  QB.add({
    id: "fiz9-kuvvet-statik-surtunme-kolay", subject: "fizik", topic: "kuvvet", grade: 9, level: 1,
    aile: "kuvvet-statik-surtunme",
    unit: "N",
    scenarios: [
      { // k1 itilen ama kıpırdamayan dolap
        vars: { F: { values: [100, 150, 200] }, m: { values: [60, 80] } },
        answer: "F",
        distractors: ["0.5 * 10 * m", "10 * m", "F + 0.5 * 10 * m", "0.5 * F"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.zemin("parke", 40, 290, 170), f.nesne("wardrobe", 150, 70, 70, 100, ""), f.kisi(118, 170, 60, 1),
            ok(f, 90, 70, 146, 70, "F = " + f.n(v.F) + " N", 118, 58), f.text(230, 90, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }),
            f.text(230, 110, "μs = " + f.n(0.5), { a: "start", halo: true }), f.text(160, 24, FC(f, "dolap kıpırdamıyor", "the wardrobe does not move", "der Schrank bewegt sich nicht"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir kişi, parke zemindeki {m} kg kütleli bir dolabı {F} N'luk yatay kuvvetle itiyor, fakat dolap kıpırdamıyor. Dolap ile zemin arasındaki statik sürtünme katsayısı 0,5'tir. Bu durumda zeminin dolaba uyguladığı sürtünme kuvveti kaç N'dur? (g = 10 m/s²)",
          "A person pushes a {m} kg wardrobe on a parquet floor with a horizontal force of {F} N, but it does not move. The coefficient of static friction between wardrobe and floor is 0.5. What friction force does the floor exert on the wardrobe now, in N? (g = 10 m/s²)",
          "Eine Person schiebt einen Schrank ({m} kg) auf Parkett mit {F} N waagerecht, aber er bewegt sich nicht. Die Haftreibungszahl beträgt 0,5. Welche Reibungskraft übt der Boden jetzt auf den Schrank aus, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("En büyük statik sürtünme 0,5·{=10*m} = {=5*m} N; itme bundan küçük olduğundan dolap kaymaz.", "Maximum static friction is 0.5·{=10*m} = {=5*m} N; the push is smaller, so the wardrobe does not slide.", "Maximale Haftreibung 0,5·{=10*m} = {=5*m} N; der Schub ist kleiner, der Schrank rutscht nicht."),
          w("Dolap durgun, net kuvvet sıfır: sürtünme itmeye eşittir, f = {F} N.", "At rest the net force is zero: friction equals the push, f = {F} N.", "In Ruhe ist die Nettokraft null: Reibung = Schub, f = {F} N.")]),
      },
      { // k2 buzdolabını oynatmak için en küçük kuvvet
        vars: { mu: { values: [0.3, 0.4, 0.5] }, m: { values: [40, 50, 60] } },
        answer: "mu * 10 * m",
        distractors: ["10 * m", "mu * m", "mu * 10 * m / 2", "(1 - mu) * 10 * m"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.zemin("beton", 40, 290, 170), f.rect(140, 60, 64, 104, "obj"), f.line(140, 100, 204, 100, "thin"), f.line(196, 70, 196, 90, "thick"), f.line(196, 110, 196, 140, "thick"), f.rect(144, 164, 8, 6, "obj"), f.rect(192, 164, 8, 6, "obj"), ok(f, 70, 120, 136, 120, "F = ?", 103, 108),
            f.text(214, 120, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), f.text(214, 140, "μs = " + f.n(v.mu), { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Mutfağa yeni getirilen {m} kg kütleli bir buzdolabı fayans zemine konmuştur. Buzdolabının ayakları ile fayans arasındaki statik sürtünme katsayısı μs = {mu} olarak ölçülmüştür. Buzdolabını yerinden oynatabilmek için ona uygulanması gereken en küçük yatay kuvvet kaç N'dur? (g = 10 m/s²)",
          "A new {m} kg refrigerator has been placed on a tiled kitchen floor. The coefficient of static friction between its feet and the tiles is μs = {mu}. What is the smallest horizontal force that will shift the refrigerator, in N? (g = 10 m/s²)",
          "Ein neuer Kühlschrank ({m} kg) steht auf dem Fliesenboden der Küche. Die Haftreibungszahl zwischen seinen Füßen und den Fliesen ist μs = {mu}. Welche kleinste waagerechte Kraft bringt den Kühlschrank in Bewegung, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Yatay zeminde tepki kuvveti N = m·g = {=10*m} N.", "On a level floor the support force is N = m·g = {=10*m} N.", "Auf ebenem Boden ist die Normalkraft N = m·g = {=10*m} N."),
          w("Kaymanın başladığı kuvvet en büyük statik sürtünmeye eşittir: F = {mu}·{=10*m} = {=mu*10*m} N.", "Sliding starts when the force equals maximum static friction: F = {mu}·{=10*m} = {=mu*10*m} N.", "Rutschen beginnt bei maximaler Haftreibung: F = {mu}·{=10*m} = {=mu*10*m} N.")]),
      },
      { // k3 duvara bastırılan, kaymayan blok
        vars: { m: { values: [2, 3, 5] }, F: { values: [40, 60, 80] } },
        answer: "10 * m",
        distractors: ["F", "10 * m + F", "2 * F", "m"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.rect(222, 20, 24, 170, "liq3"), f.line(222, 20, 222, 190, "thick"), f.rect(172, 80, 50, 40, "obj"), f.text(197, 136, "m = " + f.n(v.m) + " kg", { halo: true }),
            ok(f, 100, 100, 168, 100, "F = " + f.n(v.F) + " N", 134, 88), ok(f, 197, 78, 197, 40, "f = ?", 188, 50, "end"));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir tahta blok, düşey bir duvara {F} N'luk yatay kuvvetle bastırılarak tutuluyor ve blok kaymadan durgun kalıyor. Duvarın bloğa uyguladığı sürtünme kuvveti kaç N'dur? (g = 10 m/s²)",
          "A {m} kg wooden block is held against a vertical wall by a horizontal force of {F} N and stays at rest without sliding. What friction force does the wall exert on the block, in N? (g = 10 m/s²)",
          "Ein Holzklotz ({m} kg) wird mit einer waagerechten Kraft von {F} N an eine senkrechte Wand gedrückt und bleibt ruhig, ohne zu rutschen. Welche Reibungskraft übt die Wand auf den Klotz aus, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşey doğrultuda yalnız ağırlık ({=10*m} N, aşağı) ve sürtünme (yukarı) vardır; F yataydır.", "Vertically there are only the weight ({=10*m} N, down) and friction (up); F is horizontal.", "Senkrecht wirken nur Gewicht ({=10*m} N, nach unten) und Reibung (nach oben); F ist waagerecht."),
          w("Blok durgun: f = {=10*m} N; F'nin değeri bu sonucu değiştirmez.", "The block is at rest: f = {=10*m} N; the value of F does not change this.", "Der Klotz ruht: f = {=10*m} N; F ändert daran nichts.")]),
      },
      { // k4 statik sürtünme katsayısı
        vars: { mu: { values: [0.2, 0.25, 0.3, 0.4, 0.5] }, m: { values: [20, 40, 50] }, F0: "mu * 10 * m" },
        answer: "F0 / (10 * m)", unit: "", decimals: 2,
        distractors: ["F0 / m", "F0 / (100 * m)", "2 * F0 / (10 * m)", "F0 / (10 * m) / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.zemin("hali", 40, 290, 170), f.nesne("crate", 140, 110, 70, 60, ""), ok(f, 70, 140, 136, 140, "F₀ = " + f.n(v.F0) + " N", 103, 128),
            f.text(220, 120, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), f.text(220, 140, "μs = ?", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Halı kaplı yatay bir zeminde duran {m} kg kütleli bir sandık, yatay kuvvet yavaş yavaş artırılarak itiliyor. Sandık, kuvvet {F0} N olduğu anda kaymaya başlıyor. Sandık ile halı arasındaki statik sürtünme katsayısı kaçtır? (g = 10 m/s²)",
          "A {m} kg crate on a carpeted level floor is pushed with a slowly increasing horizontal force. It starts to slide just as the force reaches {F0} N. What is the coefficient of static friction between crate and carpet? (g = 10 m/s²)",
          "Eine Kiste ({m} kg) auf waagerechtem Teppichboden wird mit langsam wachsender waagerechter Kraft geschoben. Sie beginnt bei {F0} N zu rutschen. Wie groß ist die Haftreibungszahl zwischen Kiste und Teppich? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Kayma başlarken itme en büyük statik sürtünmeye eşittir: {F0} = μs·{=10*m}.", "When sliding starts, the push equals maximum static friction: {F0} = μs·{=10*m}.", "Beim Rutschbeginn gilt: {F0} = μs·{=10*m}."),
          w("μs = {F0}/{=10*m} = {=F0/(10*m):2}.", "μs = {F0}/{=10*m} = {=F0/(10*m):2}.", "μs = {F0}/{=10*m} = {=F0/(10*m):2}.")]),
      },
      { // k5 kızağa çocuk binince gereken kuvvet
        vars: { mu: { values: [0.1, 0.2] }, m1: { values: [10, 20] }, m2: { values: [20, 30, 40] }, F1: "mu * 10 * m1" },
        where: ["m1 != m2"],
        answer: "mu * 10 * (m1 + m2)",
        distractors: ["F1 + 10 * m2", "F1", "mu * 10 * m2", "10 * (m1 + m2)"],
        figure: (v, f) => {
          const s = f.svg(320, 200);
          s.add(f.zemin("kar", 30, 290, 170), f.nesne("sled", 130, 140, 80, 30, ""), f.kisi(170, 140, 46, 1), f.line(130, 152, 70, 152, "thin"),
            ok(f, 66, 152, 30, 152, "F = ?", 48, 140), f.text(220, 112, FC(f, "kızak: ", "sled: ", "Schlitten: ") + f.n(v.m1) + " kg", { a: "start", halo: true }),
            f.text(220, 132, FC(f, "çocuk: ", "child: ", "Kind: ") + f.n(v.m2) + " kg", { a: "start", halo: true }), f.text(20, 40, FC(f, "boş kızak: ", "empty sled: ", "leer: ") + f.n(v.F1) + " N", { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Karlı yatay bir zeminde duran {m1} kg kütleli boş bir kızağı kaydırmaya başlatmak için en az {F1} N'luk yatay kuvvet gerekiyor. Kızağa {m2} kg kütleli bir çocuk oturduğunda, kızağı kaydırmaya başlatmak için gereken en küçük yatay kuvvet kaç N olur? (Statik sürtünme katsayısı değişmez; g = 10 m/s²)",
          "On level snow, an empty {m1} kg sled needs at least {F1} N of horizontal force to start sliding. When a {m2} kg child sits on it, what is the smallest horizontal force that starts it sliding, in N? (The static friction coefficient stays the same; g = 10 m/s²)",
          "Ein leerer Schlitten ({m1} kg) auf ebenem Schnee braucht mindestens {F1} N waagerechte Kraft, um loszurutschen. Setzt sich ein Kind ({m2} kg) darauf, welche kleinste waagerechte Kraft ist dann nötig, in N? (Die Haftreibungszahl bleibt gleich; g = 10 m/s²)")),
        steps: X((w) => [
          w("Boş kızak için μs = {F1}/{=10*m1} = {mu}.", "For the empty sled μs = {F1}/{=10*m1} = {mu}.", "Für den leeren Schlitten μs = {F1}/{=10*m1} = {mu}."),
          w("Çocukla tepki kuvveti {=10*(m1+m2)} N olur: F = {mu}·{=10*(m1+m2)} = {=mu*10*(m1+m2)} N.", "With the child the support force is {=10*(m1+m2)} N: F = {mu}·{=10*(m1+m2)} = {=mu*10*(m1+m2)} N.", "Mit Kind beträgt die Normalkraft {=10*(m1+m2)} N: F = {mu}·{=10*(m1+m2)} = {=mu*10*(m1+m2)} N.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
