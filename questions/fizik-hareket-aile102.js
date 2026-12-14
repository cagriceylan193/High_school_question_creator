// FİZİK · hareket (9. sınıf) — aile102 (#157): iki hareketli arasında gidip gelen üçüncü hareketlinin yolu ve yer değiştirmesi (zor),
// ardışık eşit aralıklar ve sayma sıklığından sürat ve süre (zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile102.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  const notlar = (f, s, ts, x, y0) => ts.forEach((t, i) => s.add(f.text(x || 334, (y0 || 22) + 20 * i, t, { a: "end", size: 12, halo: true })));
  const ms = (f, v) => f.n(v) + " m/s";

  // ---------- Gidip gelen hareketli sahnesi ----------
  // o: {xA, xB (hareketlilerin x'i), ciz: (x, y) => svg (A ve B çizimi), vA, vB (ok yönü: +1 sağa, −1 sola, etiket), dy (zemin y), d (aralık yazısı), zik (true: zikzak yol)}
  const mekik = (f, s, o) => {
    const y = o.y || 130;
    if (o.su) s.add(f.rect(10, y - 2, 320, 18, "liq"), f.line(10, y - 2, 330, y - 2, "liq-edge"));
    else s.add(f.ground(10, 330, y));
    s.add(o.ciz(o.xA, y, "A"), o.ciz(o.xB, y, "B"));
    const ok = (x, yy, yon, et) => s.add(f.arrow(x, yy, x + 30 * yon, yy), f.text(x + 15 * yon, yy - 9, et, { size: 11, halo: true }));
    const yo = o.yOk || 64;
    if (o.vA) ok(o.xA + 12 * o.vA[0], yo, o.vA[0], o.vA[1]);
    if (o.vB) ok(o.xB + 12 * o.vB[0], yo, o.vB[0], o.vB[1]);
    if (o.zik) { // A'dan B'ye, sonra geri: ortaya doğru daralan gidiş-gelişler
      const x1 = o.xA + 10, x2 = o.xB - 10, xm = o.xm || (x1 + x2) / 2, pts = [];
      for (let i = 0; i < 6; i++) { const k = i / 6, uc = i % 2 ? x1 + (xm - x1) * k : x2 - (x2 - xm) * k; pts.push([i ? uc : x1, 26 + i * 4]); }
      pts[1][0] = x2;
      s.add(f.polyline(pts, "dash"), f.circle(x1, 26, 4, "obj"), f.text(x1 + 10, 14, o.mekikEt, { a: "start", size: 11, halo: true }));
    }
    if (o.d) s.add(f.dimH(o.xA, o.xB, o.su ? y + 26 : y + 16, o.d, true));
  };

  // ---------- fiz9-hareket-mekik-yol-zor (9 | hareket | zor) ----------
  // Üçüncü hareketli (köpek, dron, martı) sabit süratle gidip gelir; gidip gelme süresi, iki hareketlinin karşılaşma/yetişme süresidir.
  QB.add({
    id: "fiz9-hareket-mekik-yol-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "aile102",
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 birbirine yürüyen iki kişi, aralarında koşan köpek → köpeğin toplam yolu
        vars: { v1: { values: [1, 1.2] }, v2: { values: [1.5, 2] }, v3: { values: [4, 5, 6] }, d: { values: [300, 500, 700] } },
        answer: "v3 * d / (v1 + v2)",
        distractors: ["d", "v3 * d / (2 * (v1 + v2))", "(v3 - v1) * d / (v1 + v2)", "(v3 + v2) * d / (v1 + v2)"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          mekik(f, s, { xA: 40, xB: 300, ciz: (x, y, ad) => f.insan(x, y, ad), vA: [1, ms(f, v.v1)], vB: [-1, ms(f, v.v2)], zik: true, mekikEt: FC(f, "köpek: ", "dog: ", "Hund: ") + ms(f, v.v3), d: "d = " + f.n(v.d) + " m" });
          return s;
        },
        text: X((w) => w("Düz bir sahil yolunda aralarında {d} m bulunan A ve B arkadaşları aynı anda birbirlerine doğru yürümeye başlıyor; A'nın sürati {v1} m/s, B'ninki {v2} m/s'dir. A'nın köpeği aynı anda A'nın yanından B'ye doğru {v3} m/s sabit süratle koşuyor; B'ye ulaşınca hemen dönüp A'ya koşuyor ve iki arkadaş karşılaşana kadar aralarında böyle gidip geliyor. Köpeğin bu sürede aldığı toplam yol kaç m'dir? (Dönüşlerde zaman kaybı yoktur.)",
          "On a straight seaside path, friends A and B, {d} m apart, start walking towards each other at the same moment; A's speed is {v1} m/s and B's is {v2} m/s. At the same moment A's dog runs from A towards B at a constant speed of {v3} m/s; on reaching B it immediately turns back to A, and it keeps running back and forth like this until the friends meet. What total distance does the dog cover, in m? (No time is lost at the turns.)",
          "Auf einem geraden Uferweg beginnen die {d} m voneinander entfernten Freunde A und B gleichzeitig, aufeinander zuzugehen; A geht mit {v1} m/s, B mit {v2} m/s. Im selben Moment läuft A's Hund mit der konstanten Geschwindigkeit {v3} m/s von A zu B, kehrt dort sofort um zu A und läuft so hin und her, bis sich die Freunde treffen. Welche Gesamtstrecke legt der Hund zurück, in m? (Beim Umkehren geht keine Zeit verloren.)")),
        steps: X((w) => [
          w("Köpek, arkadaşlar karşılaşana kadar koşar. Birbirine yaklaşma sürati {v1} + {v2} = {=v1+v2} m/s → karşılaşma süresi t = {d}/{=v1+v2} = {=d/(v1+v2):1} s.", "The dog runs until the friends meet. Closing speed {v1} + {v2} = {=v1+v2} m/s → meeting time t = {d}/{=v1+v2} = {=d/(v1+v2):1} s.", "Der Hund läuft, bis sich die Freunde treffen. Annäherungsgeschwindigkeit {v1} + {v2} = {=v1+v2} m/s → Treffzeit t = {d}/{=v1+v2} = {=d/(v1+v2):1} s."),
          w("Köpeğin sürati hep {v3} m/s olduğundan aldığı yol x = {v3}·{=d/(v1+v2):1} = {=v3*d/(v1+v2):0} m (gidiş-dönüşleri tek tek hesaplamak gerekmez).", "The dog's speed is always {v3} m/s, so its distance is x = {v3}·{=d/(v1+v2):1} = {=v3*d/(v1+v2):0} m (no need to add the trips one by one).", "Der Hund läuft immer mit {v3} m/s, also x = {v3}·{=d/(v1+v2):1} = {=v3*d/(v1+v2):0} m (die einzelnen Wege muss man nicht addieren).")]),
      },
      { // k2 aynı yönde giden iki bisikletli (yetişme), aralarında uçan dron → dronun yolu
        vars: { v1: { values: [8, 10] }, v2: { values: [5, 6] }, v3: { values: [15, 20] }, d: { values: [200, 300, 600] } },
        answer: "v3 * d / (v1 - v2)",
        distractors: ["v3 * d / (v1 + v2)", "d", "v1 * d / (v1 - v2)", "(v3 - v2) * d / (v1 - v2)"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          mekik(f, s, { xA: 40, xB: 280, ciz: (x, y, ad) => f.kosucu(x, y, ad), vA: [1, ms(f, v.v1)], vB: [1, ms(f, v.v2)], zik: true, mekikEt: FC(f, "dron: ", "drone: ", "Drohne: ") + ms(f, v.v3), d: "d = " + f.n(v.d) + " m" });
          return s;
        },
        text: X((w) => w("Düz bir yolda aynı yönde giden iki bisikletliden öndeki B {v2} m/s, {d} m arkasındaki A ise {v1} m/s sabit süratle gidiyor. Bir çekim dronu, A'nın üstünden B'ye doğru {v3} m/s sabit süratle uçuyor; B'ye ulaşınca hemen dönüp A'ya, A'ya ulaşınca yine B'ye uçuyor ve A, B'ye yetişene kadar aralarında böyle gidip geliyor. Dronun bu sürede aldığı toplam yol kaç m'dir? (Dönüşlerde zaman kaybı yoktur.)",
          "Two cyclists ride in the same direction on a straight road: B in front at {v2} m/s and A, {d} m behind, at {v1} m/s, both at constant speed. A filming drone flies from above A towards B at a constant speed of {v3} m/s; on reaching B it turns straight back to A, then back to B again, and keeps going back and forth until A catches up with B. What total distance does the drone cover, in m? (No time is lost at the turns.)",
          "Zwei Radfahrer fahren auf einer geraden Straße in dieselbe Richtung: vorne B mit {v2} m/s, {d} m dahinter A mit {v1} m/s, beide mit konstanter Geschwindigkeit. Eine Kameradrohne fliegt von über A mit der konstanten Geschwindigkeit {v3} m/s zu B, kehrt dort sofort zu A um, dann wieder zu B und fliegt so hin und her, bis A B einholt. Welche Gesamtstrecke legt die Drohne zurück, in m? (Beim Umkehren geht keine Zeit verloren.)")),
        steps: X((w) => [
          w("A, B'ye {v1} − {v2} = {=v1-v2} m/s bağıl süratle yaklaşır → yetişme süresi t = {d}/{=v1-v2} = {=d/(v1-v2):1} s.", "A closes in on B at a relative speed of {v1} − {v2} = {=v1-v2} m/s → catch-up time t = {d}/{=v1-v2} = {=d/(v1-v2):1} s.", "A nähert sich B mit der Relativgeschwindigkeit {v1} − {v2} = {=v1-v2} m/s → Einholzeit t = {d}/{=v1-v2} = {=d/(v1-v2):1} s."),
          w("Dron bu süre boyunca {v3} m/s ile uçar: x = {v3}·{=d/(v1-v2):1} = {=v3*d/(v1-v2):0} m.", "The drone flies at {v3} m/s all this time: x = {v3}·{=d/(v1-v2):1} = {=v3*d/(v1-v2):0} m.", "Die Drohne fliegt die ganze Zeit mit {v3} m/s: x = {v3}·{=d/(v1-v2):1} = {=v3*d/(v1-v2):0} m.")]),
      },
      { // k3 ters: martının toplam yolundan teknelerin ilk uzaklığı
        vars: { v1: { values: [3, 4] }, v2: { values: [5, 6] }, v3: { values: [12, 15] }, t: { values: [60, 80, 100] }, L: "v3 * t" },
        answer: "L * (v1 + v2) / v3",
        distractors: ["L", "L * v3 / (v1 + v2)", "L * (v1 + v2) / (2 * v3)", "L * v1 / v3"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          mekik(f, s, { su: true, y: 120, xA: 50, xB: 290, ciz: (x, y, ad) => f.tekne(x, y, ad, 50), vA: [1, ms(f, v.v1)], vB: [-1, ms(f, v.v2)], zik: true, mekikEt: FC(f, "martı: ", "gull: ", "Möwe: ") + ms(f, v.v3), d: "d = ?" });
          return s;
        },
        text: X((w) => w("Durgun bir gölde A ve B tekneleri aynı doğru üzerinde, aynı anda birbirlerine doğru sırasıyla {v1} m/s ve {v2} m/s sabit süratlerle hareket etmeye başlıyor. Aynı anda A'nın direğinden kalkan bir martı {v3} m/s sabit süratle B'ye uçuyor, B'ye varınca hemen A'ya dönüyor ve tekneler karşılaşana kadar aralarında böyle gidip geliyor. Martının toplam uçuş yolu {L} m olduğuna göre teknelerin başlangıçtaki uzaklığı kaç m'dir? (Dönüşlerde zaman kaybı yoktur.)",
          "On a calm lake, boats A and B on the same line start moving towards each other at the same moment at constant speeds of {v1} m/s and {v2} m/s. At that moment a gull leaves A's mast and flies to B at a constant speed of {v3} m/s, turns straight back to A on reaching B, and keeps flying back and forth until the boats meet. If the gull's total flight path is {L} m, how far apart were the boats at the start, in m? (No time is lost at the turns.)",
          "Auf einem ruhigen See setzen sich die Boote A und B auf derselben Geraden gleichzeitig mit den konstanten Geschwindigkeiten {v1} m/s und {v2} m/s aufeinander zu in Bewegung. Im selben Moment fliegt eine Möwe vom Mast von A mit {v3} m/s zu B, kehrt dort sofort zu A um und fliegt so hin und her, bis sich die Boote treffen. Die gesamte Flugstrecke der Möwe beträgt {L} m. Wie weit waren die Boote anfangs voneinander entfernt, in m? (Beim Umkehren geht keine Zeit verloren.)")),
        steps: X((w) => [
          w("Martı, tekneler karşılaşana kadar uçar: uçuş süresi t = {L}/{v3} = {t} s.", "The gull flies until the boats meet: flight time t = {L}/{v3} = {t} s.", "Die Möwe fliegt, bis sich die Boote treffen: Flugzeit t = {L}/{v3} = {t} s."),
          w("Bu sürede teknelerin aldığı yolların toplamı ilk uzaklıktır: d = ({v1} + {v2})·{t} = {=(v1+v2)*t} m.", "In this time the boats together cover the initial gap: d = ({v1} + {v2})·{t} = {=(v1+v2)*t} m.", "In dieser Zeit legen beide Boote zusammen den Anfangsabstand zurück: d = ({v1} + {v2})·{t} = {=(v1+v2)*t} m.")]),
      },
      { // k4 köpeğin yer değiştirmesi (yol değil)
        vars: { v1: { values: [1, 1.5] }, v2: { values: [2, 2.5] }, v3: { values: [5, 6] }, d: { values: [350, 700] } },
        answer: "v1 * d / (v1 + v2)",
        distractors: ["v3 * d / (v1 + v2)", "v2 * d / (v1 + v2)", "d / 2", "d"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          mekik(f, s, { xA: 40, xB: 300, ciz: (x, y, ad) => f.insan(x, y, ad), vA: [1, ms(f, v.v1)], vB: [-1, ms(f, v.v2)], zik: true, mekikEt: FC(f, "köpek: ", "dog: ", "Hund: ") + ms(f, v.v3), d: "d = " + f.n(v.d) + " m" });
          return s;
        },
        text: X((w) => w("Bir parkın düz yürüyüş yolunun iki ucundaki A ve B aynı anda birbirlerine doğru yürümeye başlıyor; A'nın sürati {v1} m/s, B'ninki {v2} m/s ve aralarındaki uzaklık {d} m'dir. A'nın yanındaki köpek aynı anda B'ye doğru {v3} m/s sabit süratle koşmaya başlıyor ve A ile B karşılaşana kadar aralarında gidip geliyor; karşılaştıklarında köpek de onların yanında duruyor. Köpeğin başlangıç noktasına göre yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A and B, at the two ends of a straight path in a park, start walking towards each other at the same moment; A's speed is {v1} m/s, B's is {v2} m/s and they are {d} m apart. At the same moment the dog next to A starts running towards B at a constant speed of {v3} m/s and runs back and forth between them until A and B meet; when they meet, the dog stops beside them. What is the magnitude of the dog's displacement from its starting point, in m?",
          "A und B an den beiden Enden eines geraden Parkwegs beginnen gleichzeitig, aufeinander zuzugehen; A geht mit {v1} m/s, B mit {v2} m/s, und sie sind {d} m voneinander entfernt. Im selben Moment läuft der Hund neben A mit der konstanten Geschwindigkeit {v3} m/s auf B zu und läuft hin und her, bis sich A und B treffen; dann bleibt er bei ihnen stehen. Wie groß ist der Betrag der Verschiebung des Hundes gegenüber seinem Startpunkt, in m?")),
        steps: X((w) => [
          w("Karşılaşma süresi t = {d}/({v1} + {v2}) = {=d/(v1+v2):1} s. Köpek, A'nın yanından başlayıp karşılaşma noktasında durur.", "Meeting time t = {d}/({v1} + {v2}) = {=d/(v1+v2):1} s. The dog starts beside A and ends at the meeting point.", "Treffzeit t = {d}/({v1} + {v2}) = {=d/(v1+v2):1} s. Der Hund startet bei A und endet am Treffpunkt."),
          w("Yer değiştirme yalnız ilk ve son konuma bağlıdır: A'nın yürüdüğü {v1}·{=d/(v1+v2):1} = {=v1*d/(v1+v2):0} m. (Köpeğin yolu ise {=v3*d/(v1+v2):0} m'dir.)", "Displacement depends only on the first and last positions: the distance A walked, {v1}·{=d/(v1+v2):1} = {=v1*d/(v1+v2):0} m. (The dog's path length is {=v3*d/(v1+v2):0} m.)", "Die Verschiebung hängt nur von Anfangs- und Endlage ab: A ging {v1}·{=d/(v1+v2):1} = {=v1*d/(v1+v2):0} m. (Der Weg des Hundes ist {=v3*d/(v1+v2):0} m.)")]),
      },
      { // k5 dronun ilk varışı: B'ye ilk ulaştığında gemiler arası uzaklık
        vars: { v1: { values: [4, 6] }, v2: { values: [5, 8] }, v3: { values: [20, 25] }, d: { values: [3000, 4500] } },
        answer: "d * (v3 - v1) / (v3 + v2)",
        distractors: ["d * v3 / (v3 + v2)", "d * (v3 - v2) / (v3 + v1)", "d * (v3 - v1) / (v3 - v2)", "d * v1 / (v3 + v2)"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          mekik(f, s, { su: true, y: 120, xA: 50, xB: 290, ciz: (x, y, ad) => f.tekne(x, y, ad, 50), vA: [1, ms(f, v.v1)], vB: [-1, ms(f, v.v2)], d: "d = " + f.n(v.d) + " m" });
          s.add(f.dron(64, 34, ""), f.arrow(80, 34, 140, 34, "dash"), f.text(90, 20, FC(f, "dron: ", "drone: ", "Drohne: ") + ms(f, v.v3), { a: "start", size: 11, halo: true }));
          return s;
        },
        text: X((w) => w("Aynı doğru üzerinde birbirine doğru gelen A ve B gemilerinin süratleri sırasıyla {v1} m/s ve {v2} m/s, aralarındaki uzaklık ise {d} m'dir. Bu anda A'dan kalkan bir kargo dronu, {v3} m/s sabit süratle düz bir çizgi boyunca B'ye uçuyor. Dron B'ye ilk ulaştığı anda iki gemi arasındaki uzaklık kaç m'dir?",
          "Ships A and B approach each other on the same line at speeds of {v1} m/s and {v2} m/s; at this moment they are {d} m apart. A cargo drone leaves A at this moment and flies straight to B at a constant speed of {v3} m/s. How far apart are the two ships at the moment the drone first reaches B, in m?",
          "Die Schiffe A und B fahren auf derselben Geraden mit {v1} m/s und {v2} m/s aufeinander zu; in diesem Moment sind sie {d} m voneinander entfernt. Eine Lastdrohne startet jetzt von A und fliegt mit der konstanten Geschwindigkeit {v3} m/s geradlinig zu B. Wie weit sind die Schiffe voneinander entfernt, wenn die Drohne B zum ersten Mal erreicht, in m?")),
        steps: X((w) => [
          w("Dron ile B birbirine {v3} + {v2} = {=v3+v2} m/s ile yaklaşır → dronun B'ye varış süresi t = {d}/{=v3+v2} = {=d/(v3+v2):1} s.", "The drone and B approach each other at {v3} + {v2} = {=v3+v2} m/s → time to reach B: t = {d}/{=v3+v2} = {=d/(v3+v2):1} s.", "Drohne und B nähern sich mit {v3} + {v2} = {=v3+v2} m/s → Zeit bis B: t = {d}/{=v3+v2} = {=d/(v3+v2):1} s."),
          w("Bu sürede gemiler ({v1} + {v2})·t = {=(v1+v2)*d/(v3+v2):0} m yaklaşır → uzaklık {d} − {=(v1+v2)*d/(v3+v2):0} = {=d*(v3-v1)/(v3+v2):0} m.", "Meanwhile the ships close by ({v1} + {v2})·t = {=(v1+v2)*d/(v3+v2):0} m → gap {d} − {=(v1+v2)*d/(v3+v2):0} = {=d*(v3-v1)/(v3+v2):0} m.", "In dieser Zeit nähern sich die Schiffe um ({v1} + {v2})·t = {=(v1+v2)*d/(v3+v2):0} m → Abstand {d} − {=(v1+v2)*d/(v3+v2):0} = {=d*(v3-v1)/(v3+v2):0} m.")]),
      },
    ],
  });

  // ---------- fiz9-hareket-aralik-siklik-zor (9 | hareket | zor) ----------
  // Eşit aralıklı şeyler (kutular, trenler, kalp atımları, direkler, adımlar) sabit süratle geçiyorsa: sürat = aralık × birim zamandaki sayı.
  QB.add({
    id: "fiz9-hareket-aralik-siklik-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "aile102",
    unit: "s", decimals: 0,
    scenarios: [
      { // k1 taşıyıcı bant: kutu aralığı ve sayma sıklığından bant sürati, sonra geçiş süresi
        vars: { a: { values: [40, 50, 60] }, n: { values: [30, 45, 60] }, L: { values: [12, 18] } },
        answer: "6000 * L / (a * n)",
        distractors: ["L * a * n / 6000", "60 * L / n", "3000 * L / (a * n)", "12000 * L / (a * n)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), y = 100, k = 1.1;
          s.add(f.rect(20, y, 300, 10, "obj", 5), f.circle(25, y + 5, 5), f.circle(315, y + 5, 5), f.line(60, y + 10, 60, 154, "thin"), f.line(280, y + 10, 280, 154, "thin"), f.ground(30, 310, 154));
          for (let i = 0; i < 4; i++) s.add(f.rect(40 + i * v.a * k * 1.2, y - 22, 22, 22, "obj", 2));
          s.add(f.dimH(51, 51 + v.a * k * 1.2, y - 34, "a = " + f.n(v.a) + " cm"), f.dimH(20, 320, y + 24, "L = " + f.n(v.L) + " m", true));
          s.add(f.rect(296, y - 46, 18, 12, "obj", 2), f.line(305, y - 34, 305, y - 4, "dash"));
          notlar(f, s, [FC(f, "sensör: ", "sensor: ", "Sensor: ") + f.n(v.n) + FC(f, " kutu/dk", " boxes/min", " Kisten/min")]);
          return s;
        },
        text: X((w) => w("Bir fabrikada sabit süratle hareket eden taşıyıcı bantın üzerindeki kutular, ardışık iki kutunun ön yüzleri arasında {a} cm olacak biçimde eşit aralıklarla diziliyor. Bandın ucundaki sensör dakikada {n} kutu sayıyor. Bir kutu, bandın {L} m uzunluğundaki bölümünü kaç saniyede geçer?",
          "In a factory, the boxes on a conveyor belt moving at constant speed are placed at equal intervals, with {a} cm between the front faces of consecutive boxes. A sensor at the end of the belt counts {n} boxes per minute. How many seconds does a box take to pass a {L} m long section of the belt?",
          "In einer Fabrik stehen die Kisten auf einem Förderband, das sich mit konstanter Geschwindigkeit bewegt, in gleichen Abständen: Zwischen den Vorderseiten aufeinanderfolgender Kisten liegen {a} cm. Ein Sensor am Bandende zählt {n} Kisten pro Minute. In wie vielen Sekunden durchläuft eine Kiste einen {L} m langen Abschnitt des Bandes?")),
        steps: X((w) => [
          w("Sensörün önünden 1 dakikada {n} aralık geçer: bant 60 s'de {n}·{a} = {=n*a} cm = {=n*a/100} m yol alır → v = {=n*a/100}/60 = {=a*n/6000:3} m/s.", "{n} intervals pass the sensor in 1 minute: the belt moves {n}·{a} = {=n*a} cm = {=n*a/100} m in 60 s → v = {=n*a/100}/60 = {=a*n/6000:3} m/s.", "In 1 Minute laufen {n} Abstände am Sensor vorbei: das Band bewegt sich in 60 s um {n}·{a} = {=n*a} cm = {=n*a/100} m → v = {=n*a/100}/60 = {=a*n/6000:3} m/s."),
          w("Geçiş süresi t = {L}/{=a*n/6000:3} = {=6000*L/(a*n):0} s.", "Time to pass t = {L}/{=a*n/6000:3} = {=6000*L/(a*n):0} s.", "Durchlaufzeit t = {L}/{=a*n/6000:3} = {=6000*L/(a*n):0} s.")]),
      },
      { // k2 metro hattı: trenler arası uzaklık ve hattaki tren sayısı
        vars: { N: { values: [8, 10, 12] }, v: { values: [36, 48] }, T: { values: [3, 5] }, L: "N * v * T / 60" },
        answer: "N", unit: "", decimals: 0,
        distractors: ["N + 1", "N - 1", "2 * N", "N / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170), y = 110, kp = 300 / v.L, ara = v.v * v.T / 60 * kp;
          s.add(f.line(20, y, 320, y, "ln thick"), f.line(20, y + 6, 320, y + 6, "thin"));
          const ar = Math.min(ara, 70);
          for (let i = 0; i < 3; i++) s.add(f.rect(40 + i * ar - 9, y - 12, 18, 10, "obj", 2));
          s.add(f.dimH(40, 40 + ar, y - 22, "?", false), f.text(40 + 3 * ar + 10, y - 6, "…", { a: "start" }));
          s.add(f.rect(10, y - 30, 12, 30, "ghost"), f.rect(318, y - 30, 12, 30, "ghost"));
          s.add(f.dimH(20, 320, y + 26, "L = " + f.n(v.L, 1) + " km", true), f.arrow(250, y - 28, 290, y - 28), f.text(270, y - 36, f.n(v.v) + " km/h", { size: 11, halo: true }));
          notlar(f, s, [FC(f, "her ", "every ", "alle ") + f.n(v.T) + FC(f, " dk'da bir tren", " min a train", " min ein Zug")]);
          return s;
        },
        text: X((w) => w("Bir metro hattının tek yönlü rayının uzunluğu {L} km'dir. Bu yönde giden bütün trenler {v} km/h sabit süratle ve aralarında eşit uzaklık olacak biçimde gidiyor; bu yüzden hattaki bir istasyondan her {T} dakikada bir tren geçiyor. Bu yönde hat üzerinde aynı anda kaç tren bulunur? (Trenlerin boyu ve duraklardaki bekleme ihmal edilecek.)",
          "The one-way track of a metro line is {L} km long. All trains in this direction run at a constant speed of {v} km/h with equal distances between them, so a train passes any station every {T} minutes. How many trains are on the line in this direction at the same time? (Neglect the length of the trains and stops at stations.)",
          "Das Gleis einer U-Bahn-Linie in einer Richtung ist {L} km lang. Alle Züge in dieser Richtung fahren mit der konstanten Geschwindigkeit {v} km/h und in gleichen Abständen, sodass an jeder Station alle {T} Minuten ein Zug vorbeikommt. Wie viele Züge sind in dieser Richtung gleichzeitig auf der Linie? (Zuglänge und Halte vernachlässigen.)")),
        steps: X((w) => [
          w("Ardışık iki tren arasındaki uzaklık, bir trenin {T} dakikada aldığı yoldur: s = {v}·{T}/60 = {=v*T/60:1} km.", "The distance between consecutive trains is what a train covers in {T} minutes: s = {v}·{T}/60 = {=v*T/60:1} km.", "Der Abstand zweier Züge ist die Strecke, die ein Zug in {T} Minuten fährt: s = {v}·{T}/60 = {=v*T/60:1} km."),
          w("Tren sayısı = hat uzunluğu / aralık = {L}/{=v*T/60:1} = {N}.", "Number of trains = line length / spacing = {L}/{=v*T/60:1} = {N}.", "Anzahl der Züge = Linienlänge / Abstand = {L}/{=v*T/60:1} = {N}.")]),
      },
      { // k3 EKG kağıdı: tepe aralığı ve kağıt süratinden kalp atım sayısı
        vars: { a: { values: [15, 20, 30] }, u: { values: [25] } },
        answer: "60 * u / a", unit: "", decimals: 0,
        distractors: ["60 * a / u", "30 * u / a", "120 * u / a", "u / a"],
        figure: (v, f) => {
          const s = f.svg(340, 170), y0 = 44, y1 = 140, kp = 2.4;
          for (let x = 20; x <= 320; x += 12) s.add(f.line(x, y0, x, y1, "thin"));
          for (let y = y0; y <= y1; y += 12) s.add(f.line(20, y, 320, y, "thin"));
          const yb = 110, pts = [[20, yb]];
          for (let x = 40; x + 20 < 320; x += v.a * kp) pts.push([x, yb], [x + 4, yb - 6], [x + 8, yb + 6], [x + 11, yb - 50], [x + 14, yb + 10], [x + 18, yb], [x + v.a * kp - 2 > x + 20 ? x + 20 : x + 18, yb]);
          s.add(f.polyline(pts.filter((p) => p[0] <= 320), "ln thick"));
          s.add(f.dimH(51, 51 + v.a * kp, y0 - 12, "a = " + f.n(v.a) + " mm", false));
          notlar(f, s, [FC(f, "kağıt: ", "paper: ", "Papier: ") + f.n(v.u) + " mm/s"], 334, 162);
          return s;
        },
        text: X((w) => w("Bir elektrokardiyografi (EKG) cihazında kâğıt şerit {u} mm/s sabit süratle akıyor. Bir hastanın kaydında ardışık iki kalp atımının tepeleri arasındaki uzaklık her yerde {a} mm ölçülüyor. Hastanın kalbi bir dakikada kaç kez atar?",
          "In an electrocardiograph (ECG), the paper strip runs at a constant speed of {u} mm/s. In a patient's record, the distance between the peaks of consecutive heartbeats is measured as {a} mm everywhere. How many times per minute does the patient's heart beat?",
          "In einem Elektrokardiographen (EKG) läuft der Papierstreifen mit der konstanten Geschwindigkeit {u} mm/s. In der Aufzeichnung eines Patienten beträgt der Abstand der Spitzen aufeinanderfolgender Herzschläge überall {a} mm. Wie oft schlägt das Herz des Patienten pro Minute?")),
        steps: X((w) => [
          w("İki atım arasındaki süre, kağıdın {a} mm akma süresidir: T = {a}/{u} = {=a/u:1} s.", "The time between two beats is the time for {a} mm of paper to pass: T = {a}/{u} = {=a/u:1} s.", "Die Zeit zwischen zwei Schlägen ist die Zeit, in der {a} mm Papier durchlaufen: T = {a}/{u} = {=a/u:1} s."),
          w("Bir dakikadaki atım sayısı 60/T = 60/{=a/u:1} = {=60*u/a:0}.", "Beats per minute = 60/T = 60/{=a/u:1} = {=60*u/a:0}.", "Schläge pro Minute = 60/T = 60/{=a/u:1} = {=60*u/a:0}.")]),
      },
      { // k4 trenden direk sayma: aralık sayısı (n − 1), sonra km/h
        vars: { a: { values: [50, 60] }, n: { values: [11, 16, 21] }, t: { values: [20, 30] } },
        answer: "3.6 * (n - 1) * a / t", unit: "km/h",
        distractors: ["3.6 * n * a / t", "(n - 1) * a / t", "3.6 * (n + 1) * a / t", "(n - 1) * a / (3.6 * t)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), y = 124, ara = 58;
          s.add(f.ground(10, 330, y));
          for (let i = 0; i < 6; i++) { const x = 24 + i * ara; s.add(f.line(x, y, x, y - 70, "ln thick"), f.line(x - 8, y - 66, x + 8, y - 66)); }
          s.add(f.line(10, y - 62, 330, y - 62, "thin"), f.dimH(24, 24 + ara, y + 22, "a = " + f.n(v.a) + " m", true));
          notlar(f, s, ["n = " + f.n(v.n), "t = " + f.n(v.t) + " s"], 334, 22);
          return s;
        },
        text: X((w) => w("Düz bir hatta sabit süratle giden bir trenin yolcusu, hat boyunca aralarında {a} m bulunan elektrik direklerini sayıyor. Bir direk penceresinin önünden geçtiği anda kronometreyi başlatıp bu direği 1 sayıyor; {n}. direk geçtiği anda kronometre {t} s gösteriyor. Trenin sürati kaç km/h'tir?",
          "A passenger on a train moving at constant speed on a straight line counts the electricity poles along the track, which are {a} m apart. As one pole passes the window, the passenger starts a stopwatch and counts this pole as 1; when pole number {n} passes, the stopwatch shows {t} s. What is the speed of the train, in km/h?",
          "Ein Fahrgast in einem Zug, der auf gerader Strecke mit konstanter Geschwindigkeit fährt, zählt die Strommasten entlang der Strecke, die {a} m voneinander entfernt sind. Als ein Mast am Fenster vorbeizieht, startet er eine Stoppuhr und zählt diesen Mast als 1; als Mast Nummer {n} vorbeizieht, zeigt die Stoppuhr {t} s. Wie groß ist die Geschwindigkeit des Zuges, in km/h?")),
        steps: X((w) => [
          w("1. direkten {n}. direğe kadar {n} − 1 = {=n-1} aralık vardır: alınan yol {=n-1}·{a} = {=(n-1)*a} m.", "From pole 1 to pole {n} there are {n} − 1 = {=n-1} gaps: distance {=n-1}·{a} = {=(n-1)*a} m.", "Von Mast 1 bis Mast {n} gibt es {n} − 1 = {=n-1} Abstände: Strecke {=n-1}·{a} = {=(n-1)*a} m."),
          w("v = {=(n-1)*a}/{t} = {=(n-1)*a/t:1} m/s = {=(n-1)*a/t:1}·3,6 = {=3.6*(n-1)*a/t:0} km/h.", "v = {=(n-1)*a}/{t} = {=(n-1)*a/t:1} m/s = {=(n-1)*a/t:1}·3.6 = {=3.6*(n-1)*a/t:0} km/h.", "v = {=(n-1)*a}/{t} = {=(n-1)*a/t:1} m/s = {=(n-1)*a/t:1}·3,6 = {=3.6*(n-1)*a/t:0} km/h.")]),
      },
      { // k5 koşucu: adım uzunluğu × adım sıklığı → sürat, sonra yarış süresi
        vars: { a: { values: [1.2, 1.5] }, fr: { values: [160, 180] }, L: { values: [4320, 8640] } },
        answer: "L / (a * fr)", unit: "min", decimals: 1,
        distractors: ["L / fr", "L * a / fr", "L / (2 * a * fr)", "60 * L / (a * fr)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), y = 120, kp = 40;
          s.add(f.ground(10, 330, y), f.kosucu(60, y, ""));
          for (let i = 0; i < 4; i++) s.add(f.rect(110 + i * v.a * kp, y - 6, 16, 5, "obj", 2));
          s.add(f.dimH(110, 110 + v.a * kp, y + 24, "a = " + f.n(v.a) + " m", true));
          notlar(f, s, [f.n(v.fr) + FC(f, " adım/dk", " steps/min", " Schritte/min"), "L = " + f.n(v.L) + " m"]);
          return s;
        },
        text: X((w) => w("Uzun mesafe koşan bir atletin her adımında aldığı yol {a} m'dir ve atlet dakikada {fr} adım atıyor. Atlet bu adım uzunluğu ve sıklığıyla sabit süratle koşarsa {L} m'lik parkuru kaç dakikada tamamlar?",
          "A long-distance runner covers {a} m with each step and takes {fr} steps per minute. If the runner keeps this step length and rate at constant speed, how many minutes does it take to complete a {L} m course?",
          "Ein Langstreckenläufer legt mit jedem Schritt {a} m zurück und macht {fr} Schritte pro Minute. Wie viele Minuten braucht er bei gleicher Schrittlänge und Schrittfrequenz für eine {L} m lange Strecke?")),
        steps: X((w) => [
          w("Atletin sürati = adım uzunluğu × adım sıklığı = {a}·{fr} = {=a*fr} m/dk.", "Runner's speed = step length × step rate = {a}·{fr} = {=a*fr} m/min.", "Geschwindigkeit = Schrittlänge × Schrittfrequenz = {a}·{fr} = {=a*fr} m/min."),
          w("Süre t = {L}/{=a*fr} = {=L/(a*fr):1} dk.", "Time t = {L}/{=a*fr} = {=L/(a*fr):1} min.", "Zeit t = {L}/{=a*fr} = {=L/(a*fr):1} min.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
