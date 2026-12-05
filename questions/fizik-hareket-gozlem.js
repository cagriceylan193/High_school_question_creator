// FİZİK · Hareket kavramları, 2. tur — Maarif 2026, 9. sınıf (FİZ.9.2.6 hareketin temel kavramları, FİZ.9.2.7 hareket türleri):
//   1) çoklu pozlamalı fotoğraf: oyuncak arabanın iki kare arasındaki ortalama sürati (şekilli + tablolu, mc),
//   2) havuzda boy yüzen yüzücü: ilk boy ile tüm hareket arasında yol, yer değiştirme, ortalama sürat ve hız (changes),
//   3) çember biçimli koşu yolunda ortalama hız / ortalama sürat (şekilli, mc),
//   4) yörünge (doğrusal / eğrisel) ve sürat (sabit / değişen) sınıflaması (statements).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından alınmamıştır).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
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
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");

  // ---------- 1) Çoklu pozlamalı fotoğraf (FİZ.9.2.6) ----------
  // Ortalama sürat = iki kare arasındaki yol / (aralık sayısı · Δt). Kare sayısı ile aralık sayısı karıştırılır (çit direği hatası).
  // Araba hep aynı yönde gittiği için yol = konum farkı.
  add({
    id: "fiz9-hareket-coklu-pozlama-ortalama-surat", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      dt: { values: [0.1, 0.2, 0.5] }, x0: { values: [0, 2, 4, 5] },
      d1: { min: 4, max: 14 }, d2: { min: 4, max: 14 }, d3: { min: 4, max: 14 }, d4: { min: 4, max: 14 }, d5: { min: 4, max: 14 },
      X1: "x0", X2: "x0 + d1", X3: "x0 + d1 + d2", X4: "x0 + d1 + d2 + d3", X5: "x0 + d1 + d2 + d3 + d4", X6: "x0 + d1 + d2 + d3 + d4 + d5",
      p1: { min: 1, max: 4 }, p2: { min: "p1 + 2", max: 6 },
      Xa: "pick(p1, X1, X2, X3, X4, X5, X6)", Xb: "pick(p2, X1, X2, X3, X4, X5, X6)",
      n: "p2 - p1", A: "(Xb - Xa) / 100 / (n * dt)",
      e1: "A * n", e2: "(Xb - Xa) / 100 / ((n + 1) * dt)", e3: "Xb / 100 / (n * dt)", e4: "100 * A",
    },
    where: ["X6 <= 80", isInt("100 * A"), "abs(d1 - d5) >= 3", ...distinct(["A", "e1", "e2", "e3", "e4"], 2)],
    answer: "A", decimals: 2, unit: "m/s",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Düz bir pistte hareket eden oyuncak bir araba, yanına konmuş bir metre cetveliyle birlikte karanlık bir odada fotoğraflanıyor. Fotoğraf makinesinin flaşı her {dt} saniyede bir çakıyor ve aynı kareye arabanın ardışık konumları düşüyor. Şekilde ve tabloda arabanın ön ucunun 1'den 6'ya kadar numaralanan çakmalardaki konumları verilmiştir. Araba hep aynı yönde gittiğine göre {p1} ve {p2} numaralı çakmalar arasındaki ortalama sürati kaç m/s'dir?",
      "A toy car moving along a straight track is photographed in a dark room next to a metre stick. The camera flash fires every {dt} s and the successive positions of the car fall on the same frame. The figure and the table give the position of the front of the car at the flashes numbered 1 to 6. The car always moves in the same direction. What is its average speed, in m/s, between flashes {p1} and {p2}?",
      "Ein Spielzeugauto, das auf einer geraden Bahn fährt, wird in einem dunklen Raum neben einem Meterstab fotografiert. Der Blitz leuchtet alle {dt} s auf, und die aufeinanderfolgenden Positionen des Autos landen auf demselben Bild. Abbildung und Tabelle zeigen die Position der Vorderkante des Autos bei den Blitzen 1 bis 6. Das Auto fährt immer in dieselbe Richtung. Wie groß ist sein Durchschnittstempo in m/s zwischen Blitz {p1} und Blitz {p2}?",
    ),
    // Kurgular: flaşlı fotoğraf, hava masası videosu, stroboskop, video analizli bilye, hızlandırılmış çekim robot
    scenarios: [
      {},
      { text: T(
        "Hava masasında itilen bir hokey diski, masanın kenarındaki cetvelle birlikte telefonun ağır çekim kamerasıyla kaydediliyor. Videodan her {dt} saniyede bir alınan karelerde diskin ön kenarının konumu okunuyor; kare numaraları ve konumlar şekilde ve tabloda verilmiştir. Disk hep aynı yönde gittiğine göre {p1} ve {p2} numaralı kareler arasındaki ortalama sürati kaç m/s'dir?",
        "A puck pushed on an air-hockey table is filmed in slow motion with a phone, next to a ruler on the table edge. In frames taken from the video every {dt} s, the position of the front edge of the puck is read; the frame numbers and positions are given in the figure and table. The puck always moves the same way. What is its average speed, in m/s, between frames {p1} and {p2}?",
        "Ein Puck auf einem Airhockeytisch wird neben einem Lineal am Tischrand mit der Zeitlupe eines Handys gefilmt. In Einzelbildern, die alle {dt} s aus dem Video genommen werden, wird die Position der Vorderkante abgelesen; Bildnummern und Positionen stehen in Abbildung und Tabelle. Der Puck bewegt sich immer in dieselbe Richtung. Wie groß ist sein Durchschnittstempo in m/s zwischen Bild {p1} und Bild {p2}?") },
      { text: T(
        "Bir laboratuvarda hava rayı üzerinde kayan bir kızak, rayın üstündeki ölçekle birlikte stroboskop ışığında fotoğraflanıyor. Stroboskop her {dt} saniyede bir çakıyor; kızağın ön ucunun numaralanan çakmalardaki konumları şekilde ve tabloda verilmiştir. Kızak hep aynı yönde gittiğine göre {p1} ve {p2} numaralı çakmalar arasındaki ortalama sürati kaç m/s'dir?",
        "In a laboratory, a glider sliding on an air track is photographed under a stroboscope next to the scale on the track. The stroboscope flashes every {dt} s; the positions of the front of the glider at the numbered flashes are given in the figure and table. The glider always moves the same way. What is its average speed, in m/s, between flashes {p1} and {p2}?",
        "Im Labor wird ein Gleiter auf einer Luftkissenbahn neben der Skala der Bahn unter Stroboskoplicht fotografiert. Das Stroboskop blitzt alle {dt} s; die Positionen der Gleitervorderkante bei den nummerierten Blitzen stehen in Abbildung und Tabelle. Der Gleiter fährt immer in dieselbe Richtung. Wie groß ist sein Durchschnittstempo in m/s zwischen Blitz {p1} und Blitz {p2}?") },
      { text: T(
        "Bir öğrenci, düz bir olukta yuvarlanan bilyeyi telefonuyla çekiyor ve bir video analiz uygulamasıyla her {dt} saniyede bir bilyenin konumunu işaretliyor. Oluğun yanındaki cetvele göre okunan konumlar, işaret numaralarıyla birlikte şekilde ve tabloda verilmiştir. Bilye hep aynı yönde gittiğine göre {p1} ve {p2} numaralı işaretler arasındaki ortalama sürati kaç m/s'dir?",
        "A student films a marble rolling in a straight groove and uses a video-analysis app to mark its position every {dt} s. The positions read from the ruler beside the groove are given with the mark numbers in the figure and table. The marble always moves the same way. What is its average speed, in m/s, between marks {p1} and {p2}?",
        "Eine Schülerin filmt eine Murmel, die in einer geraden Rinne rollt, und markiert mit einer Videoanalyse-App alle {dt} s ihre Position. Die am Lineal neben der Rinne abgelesenen Positionen stehen mit den Markennummern in Abbildung und Tabelle. Die Murmel rollt immer in dieselbe Richtung. Wie groß ist ihr Durchschnittstempo in m/s zwischen Marke {p1} und Marke {p2}?") },
      { text: T(
        "Masada ilerleyen kurmalı oyuncak bir robot, yanına konmuş cetvelle birlikte hızlandırılmış çekim yapan bir kamerayla her {dt} saniyede bir fotoğraflanıyor. Robotun burnunun numaralanan fotoğraflardaki konumları şekilde ve tabloda verilmiştir. Robot hep aynı yönde gittiğine göre {p1} ve {p2} numaralı fotoğraflar arasındaki ortalama sürati kaç m/s'dir?",
        "A wind-up toy robot walking across a table is photographed every {dt} s by a time-lapse camera, next to a ruler. The positions of the robot's nose in the numbered photos are given in the figure and table. The robot always moves the same way. What is its average speed, in m/s, between photos {p1} and {p2}?",
        "Ein aufziehbarer Spielzeugroboter, der über einen Tisch läuft, wird neben einem Lineal von einer Zeitrafferkamera alle {dt} s fotografiert. Die Positionen seiner Nase auf den nummerierten Fotos stehen in Abbildung und Tabelle. Der Roboter läuft immer in dieselbe Richtung. Wie groß ist sein Durchschnittstempo in m/s zwischen Foto {p1} und Foto {p2}?") },
    ],
    figure: (v, f) => {
      const s = f.svg(320, 166);
      const X = (c) => 18 + c * 3.5, y0 = 46;
      s.add(f.rect(X(0), y0, 280, 10, "obj"));
      for (let c = 0; c <= 80; c += 5) s.add(f.line(X(c), y0, X(c), y0 + (c % 10 === 0 ? 7 : 4), "thin"));
      for (let c = 0; c <= 80; c += 20) s.add(f.text(X(c), y0 + 18, f.n(c), { cls: "mut", size: 9 }));
      s.add(f.text(X(70), y0 + 18, "(cm)", { cls: "mut", size: 9 }));
      const P = [v.X1, v.X2, v.X3, v.X4, v.X5, v.X6];
      P.forEach((p, i) => s.add(f.line(X(p), y0 - 16, X(p), y0, "acc"), f.dot(X(p), y0 - 18, 3), f.text(X(p), y0 - 29, String(i + 1), { size: 10, cls: i + 1 === v.p1 || i + 1 === v.p2 ? "b" : "mut" })));
      s.add(f.table(5, 86, [70, 40, 40, 40, 40, 40, 40], 26, [
        [f.t(v.kurgu === 1 || v.kurgu === 3 ? { tr: "Çakma", en: "Flash", de: "Blitz" } : v.kurgu === 4 ? { tr: "İşaret", en: "Mark", de: "Marke" } : v.kurgu === 5 ? { tr: "Fotoğraf", en: "Photo", de: "Foto" } : { tr: "Kare", en: "Frame", de: "Bild" }), "1", "2", "3", "4", "5", "6"],
        ["x (cm)", ...P.map((p) => f.n(p))],
      ]));
      s.add(f.text(160, 161, f.t([{ tr: "Oyuncak araba", en: "Toy car", de: "Spielzeugauto" }, { tr: "Hava masası", en: "Air table", de: "Lufttisch" }, { tr: "Hava rayı", en: "Air track", de: "Luftkissenbahn" }, { tr: "Bilyeli oluk", en: "Marble chute", de: "Murmelrinne" }, { tr: "Kurmalı robot", en: "Wind-up robot", de: "Aufzugroboter" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 2) İki nokta arasında gidip gelme: ilk etap ile hareketin tamamı (FİZ.9.2.6) ----------
  const hv = (Ls, vs, tws) => ({
    L: { values: Ls }, n: { values: [2, 3] }, m: { values: [1, 2, 3] },
    v1: { values: vs }, v2: { values: vs }, v3: { values: vs }, tw: { values: tws },
    Tn: "L / v1 + tw + L / v2 + if(n == 3, tw + L / v3, 0)",
    oa: "n * L / Tn",
  });
  // İlk boy (önce) ile hareketin tamamı (sonra): yol artar; 2 boyda yer değiştirme 0'a iner, 3 boyda aynı kalır;
  // ortalama sürat sonraki boyların sürati ve dönüş süresine göre artabilir, azalabilir ya da değişmeyebilir.
  add({
    id: "fiz9-hareket-havuz-boy-yuzucu-degisim", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: hv([25, 50], [1, 1.25, 1.5, 2], [0, 2, 4]),
    where: [
      "if(m == 1, oa > v1 + 0.01, if(m == 2, oa < v1 - 0.01, abs(oa - v1) < 0.000001))",
    ],
    changes: [
      { label: T("Yer değiştirmenin büyüklüğü", "Magnitude of the displacement", "Betrag der Verschiebung"), before: "L", after: "if(n == 2, 0, L)" },
      { label: T("Ortalama sürat", "Average speed", "Durchschnittstempo"), before: "v1", after: "oa" },
      { label: T("Ortalama hızın büyüklüğü", "Magnitude of the average velocity", "Betrag der mittleren Geschwindigkeit"), before: "v1", after: "if(n == 2, 0, L / Tn)" },
    ],
    text: T(
      "Bir yüzücü, uzunluğu {L} m olan bir havuzun bir ucundan karşı ucuna {v1} m/s sabit süratle yüzüyor (1. boy). Duvara dokunup geri dönerken {if:tw == 0|zaman kaybetmiyor|her dönüşte {tw} s harcıyor}. 2. boyu {v2} m/s sabit süratle yüzüyor{if:n == 3|; 3. boyu ise {v3} m/s sabit süratle yüzüp havuzun karşı ucunda duruyor|, başladığı uçta duruyor}. Yalnız 1. boy için hesaplanan değerlerle karşılaştırıldığında, hareketin tamamı ({n} boy) için hesaplanan aşağıdaki büyüklükler nasıl değişir?",
      "A swimmer swims from one end of a {L} m pool to the other at a constant {v1} m/s (length 1). When touching the wall and turning, {if:tw == 0|she loses no time|she spends {tw} s at each turn}. She swims length 2 at a constant {v2} m/s{if:n == 3|; she swims length 3 at a constant {v3} m/s and stops at the far end|, and stops at the end where she started}. Compared with the values for length 1 alone, how do the following quantities for the whole motion ({n} lengths) change?",
      "Eine Schwimmerin schwimmt in einem {L}-m-Becken mit konstant {v1} m/s von einem Ende zum anderen (Bahn 1). Beim Anschlagen und Wenden {if:tw == 0|verliert sie keine Zeit|braucht sie jeweils {tw} s}. Bahn 2 schwimmt sie mit konstant {v2} m/s{if:n == 3|; Bahn 3 mit konstant {v3} m/s, dann hält sie am gegenüberliegenden Ende|, dann hält sie an dem Ende, an dem sie gestartet ist}. Wie ändern sich die folgenden Größen für die ganze Bewegung ({n} Bahnen) im Vergleich zu den Werten nur für Bahn 1?",
    ),
    // Kurgular: havuzda yüzücü, mekik koşusu, kürek teknesi, depo forklifti, ring tramvayı (aralıklar bağlama göre)
    scenarios: [
      {},
      { vars: hv([10, 20], [2.5, 4, 5], [0, 1, 2]), text: T(
        "Beden eğitimi dersinde bir öğrenci, aralarında {L} m bulunan iki koni arasında mekik koşusu yapıyor. 1. etabı {v1} m/s sabit süratle koşuyor. Konide dönerken {if:tw == 0|zaman kaybetmiyor|her dönüşte {tw} s harcıyor}. 2. etabı {v2} m/s sabit süratle koşuyor{if:n == 3|; 3. etabı ise {v3} m/s sabit süratle koşup karşı konide duruyor|, başladığı konide duruyor}. Yalnız 1. etap için hesaplanan değerlerle karşılaştırıldığında, hareketin tamamı ({n} etap) için hesaplanan aşağıdaki büyüklükler nasıl değişir?",
        "In a PE lesson a student does a shuttle run between two cones {L} m apart. She runs stage 1 at a constant {v1} m/s. Turning at a cone, {if:tw == 0|she loses no time|she spends {tw} s each time}. She runs stage 2 at a constant {v2} m/s{if:n == 3|; she runs stage 3 at a constant {v3} m/s and stops at the far cone|, and stops at the cone where she started}. Compared with the values for stage 1 alone, how do the following quantities for the whole motion ({n} stages) change?",
        "Im Sportunterricht läuft eine Schülerin Pendelläufe zwischen zwei {L} m entfernten Hütchen. Etappe 1 läuft sie mit konstant {v1} m/s. Beim Wenden am Hütchen {if:tw == 0|verliert sie keine Zeit|braucht sie jeweils {tw} s}. Etappe 2 läuft sie mit konstant {v2} m/s{if:n == 3|; Etappe 3 mit konstant {v3} m/s, dann hält sie am anderen Hütchen|, dann hält sie am Start-Hütchen}. Wie ändern sich die folgenden Größen für die ganze Bewegung ({n} Etappen) im Vergleich zu den Werten nur für Etappe 1?") },
      { vars: hv([200, 400], [2.5, 4, 5], [0, 10, 20]), text: T(
        "Bir kürek teknesi, düz bir kanalda aralarında {L} m bulunan iki şamandıra arasında antrenman yapıyor. 1. etabı {v1} m/s sabit süratle çekiyor. Şamandırada dönerken {if:tw == 0|zaman kaybetmiyor|her dönüşte {tw} s harcıyor}. 2. etabı {v2} m/s sabit süratle çekiyor{if:n == 3|; 3. etabı ise {v3} m/s sabit süratle çekip karşı şamandırada duruyor|, başladığı şamandırada duruyor}. Yalnız 1. etap için hesaplanan değerlerle karşılaştırıldığında, hareketin tamamı ({n} etap) için hesaplanan aşağıdaki büyüklükler nasıl değişir?",
        "A rowing boat trains on a straight canal between two buoys {L} m apart. It rows stage 1 at a constant {v1} m/s. Turning at a buoy, {if:tw == 0|it loses no time|it spends {tw} s each time}. It rows stage 2 at a constant {v2} m/s{if:n == 3|; it rows stage 3 at a constant {v3} m/s and stops at the far buoy|, and stops at the buoy where it started}. Compared with the values for stage 1 alone, how do the following quantities for the whole motion ({n} stages) change?",
        "Ein Ruderboot trainiert auf einem geraden Kanal zwischen zwei {L} m entfernten Bojen. Etappe 1 rudert es mit konstant {v1} m/s. Beim Wenden an der Boje {if:tw == 0|verliert es keine Zeit|braucht es jeweils {tw} s}. Etappe 2 rudert es mit konstant {v2} m/s{if:n == 3|; Etappe 3 mit konstant {v3} m/s, dann hält es an der anderen Boje|, dann hält es an der Start-Boje}. Wie ändern sich die folgenden Größen für die ganze Bewegung ({n} Etappen) im Vergleich zu den Werten nur für Etappe 1?") },
      { vars: hv([30, 60], [1.5, 2, 3], [0, 5, 10]), text: T(
        "Bir depoda forklift, aralarında {L} m bulunan iki raf arasında düz bir koridorda yük taşıyor. 1. etabı {v1} m/s sabit süratle gidiyor. Rafta yük alıp bırakırken {if:tw == 0|hiç beklemiyor|her seferinde {tw} s bekliyor}. 2. etabı {v2} m/s sabit süratle gidiyor{if:n == 3|; 3. etabı ise {v3} m/s sabit süratle gidip karşı rafta duruyor|, başladığı rafta duruyor}. Yalnız 1. etap için hesaplanan değerlerle karşılaştırıldığında, hareketin tamamı ({n} etap) için hesaplanan aşağıdaki büyüklükler nasıl değişir?",
        "In a warehouse a forklift carries goods along a straight aisle between two racks {L} m apart. It drives stage 1 at a constant {v1} m/s. At a rack, picking up or dropping a load, {if:tw == 0|it does not wait|it waits {tw} s each time}. It drives stage 2 at a constant {v2} m/s{if:n == 3|; it drives stage 3 at a constant {v3} m/s and stops at the far rack|, and stops at the rack where it started}. Compared with the values for stage 1 alone, how do the following quantities for the whole motion ({n} stages) change?",
        "In einem Lager fährt ein Gabelstapler in einem geraden Gang zwischen zwei {L} m entfernten Regalen. Etappe 1 fährt er mit konstant {v1} m/s. Am Regal beim Auf- oder Abladen {if:tw == 0|wartet er nicht|wartet er jeweils {tw} s}. Etappe 2 fährt er mit konstant {v2} m/s{if:n == 3|; Etappe 3 mit konstant {v3} m/s, dann hält er am anderen Regal|, dann hält er am Start-Regal}. Wie ändern sich die folgenden Größen für die ganze Bewegung ({n} Etappen) im Vergleich zu den Werten nur für Etappe 1?") },
      { vars: hv([600, 1200], [10, 12, 15, 20], [0, 20, 30]), text: T(
        "Bir kampüste düz bir hat üzerinde çalışan ring tramvayı, aralarında {L} m bulunan iki durak arasında gidip geliyor. 1. etabı {v1} m/s sabit süratle gidiyor (hızlanma ve yavaşlama süreleri önemsiz). Durakta {if:tw == 0|beklemeden geri dönüyor|her seferinde {tw} s bekliyor}. 2. etabı {v2} m/s sabit süratle gidiyor{if:n == 3|; 3. etabı ise {v3} m/s sabit süratle gidip karşı durakta duruyor|, başladığı durakta duruyor}. Yalnız 1. etap için hesaplanan değerlerle karşılaştırıldığında, hareketin tamamı ({n} etap) için hesaplanan aşağıdaki büyüklükler nasıl değişir?",
        "A campus shuttle tram runs on a straight line between two stops {L} m apart. It travels stage 1 at a constant {v1} m/s (speeding-up and slowing-down times are negligible). At a stop {if:tw == 0|it turns back without waiting|it waits {tw} s each time}. It travels stage 2 at a constant {v2} m/s{if:n == 3|; it travels stage 3 at a constant {v3} m/s and stops at the far stop|, and stops where it started}. Compared with the values for stage 1 alone, how do the following quantities for the whole motion ({n} stages) change?",
        "Eine Campus-Pendelbahn fährt auf gerader Strecke zwischen zwei {L} m entfernten Haltestellen. Etappe 1 fährt sie mit konstant {v1} m/s (Anfahr- und Bremszeiten vernachlässigbar). An der Haltestelle {if:tw == 0|kehrt sie ohne Wartezeit um|wartet sie jeweils {tw} s}. Etappe 2 fährt sie mit konstant {v2} m/s{if:n == 3|; Etappe 3 mit konstant {v3} m/s, dann hält sie an der anderen Haltestelle|, dann hält sie am Ausgangspunkt}. Wie ändern sich die folgenden Größen für die ganze Bewegung ({n} Etappen) im Vergleich zu den Werten nur für Etappe 1?") },
    ],
  });

  // ---------- 3) Çember biçimli koşu yolu (şekilli, FİZ.9.2.6) ----------
  // π = 3. k: 1/6, 1/2, 5/6, 3/2, 7/6 tur → yay = 6·r·f; kiriş (yer değiştirme) = r, 2r, r, 2r, r.
  add({
    id: "fiz9-hareket-cember-yol-ortalama-hiz-surat", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      r: { values: [30, 40, 45, 60, 75, 90] }, k: { min: 1, max: 5 }, tdk: { values: [1, 2, 3, 4, 5] }, q: { values: [1, 2] },
      fr: "pick(k, 1/6, 1/2, 5/6, 3/2, 7/6)",
      ch: "pick(k, r, 2 * r, r, 2 * r, r)", arc: "6 * r * fr", t: "60 * tdk",
      A: "if(q == 1, ch, arc) / t",
      e1: "if(q == 1, arc, ch) / t",
      e2: "if(q == 1, if(ch == r, 2 * r, r), 6 * r) / t",
      e3: "60 * A", e4: "60 * e1",
    },
    where: [isInt("100 * A"), "A <= 8", ...distinct(["A", "e1", "e2", "e3", "e4"], 2)],
    answer: "A", decimals: 2, unit: "m/s",
    distractors: ["e1", "e2", "e3", "e4"],
    text: T(
      "Bir parktaki çember biçimli koşu yolunun yarıçapı {r} m'dir. Bir koşucu A noktasından başlayıp yol boyunca şekilde gösterilen yönde koşuyor ve {if:k > 3|1 tam turu bitirdikten sonra |}çemberin {if:k == 1 or k == 5|altıda birini|{if:k == 3|altıda beşini|yarısını}}{if:k > 3| daha|} koşarak B noktasında duruyor. Bu hareket {tdk} dakika sürdüğüne göre koşucunun A'dan B'ye {if:q == 1|ortalama hızının büyüklüğü|ortalama sürati} kaç m/s'dir? (π = 3 alınız.)",
      "A circular running path in a park has a radius of {r} m. A runner starts at point A, runs along the path in the direction shown and, {if:k > 3|after completing 1 full lap, |}runs {if:k == 1 or k == 5|one sixth|{if:k == 3|five sixths|half}} of the circle{if:k > 3| more|} and stops at point B. The motion takes {tdk} min. What is the runner's {if:q == 1|magnitude of average velocity|average speed} from A to B, in m/s? (Take π = 3.)",
      "Ein kreisförmiger Laufweg in einem Park hat den Radius {r} m. Ein Läufer startet im Punkt A, läuft in der gezeigten Richtung und hält, {if:k > 3|nachdem er 1 volle Runde beendet hat, |}nach {if:k == 1 or k == 5|einem Sechstel|{if:k == 3|fünf Sechsteln|der Hälfte}} des Kreises{if:k > 3| zusätzlich|} im Punkt B an. Die Bewegung dauert {tdk} min. Wie groß ist {if:q == 1|der Betrag seiner mittleren Geschwindigkeit|sein Durchschnittstempo} von A nach B in m/s? (Nimm π = 3.)",
    ),
    // Kurgular: koşu yolu, velodrom, gölet kıyısı, kale surları, meydanda devriye
    scenarios: [
      {},
      { // velodrom: bisikletlinin sürati (alınan yol / süre) gerçekçi, 4–8 m/s
        vars: {
          r: { values: [30, 40, 45, 60, 75, 90] }, k: { min: 1, max: 5 }, tdk: { values: [1, 2] }, q: { values: [1, 2] },
          fr: "pick(k, 1/6, 1/2, 5/6, 3/2, 7/6)",
          ch: "pick(k, r, 2 * r, r, 2 * r, r)", arc: "6 * r * fr", t: "60 * tdk",
          A: "if(q == 1, ch, arc) / t",
          e1: "if(q == 1, arc, ch) / t",
          e2: "if(q == 1, if(ch == r, 2 * r, r), 6 * r) / t",
          e3: "60 * A", e4: "60 * e1",
        },
        where: [isInt("100 * A"), "A <= 8", "arc / t >= 4", "arc / t <= 8", ...distinct(["A", "e1", "e2", "e3", "e4"], 2)],
        text: T("Çember biçimli bir velodromun (bisiklet pistinin) yarıçapı {r} m'dir. Bir bisikletli A noktasından başlayıp şekildeki yönde pedal çeviriyor ve {if:k > 3|1 tam turu bitirdikten sonra |}çemberin {if:k == 1 or k == 5|altıda birini|{if:k == 3|altıda beşini|yarısını}}{if:k > 3| daha|} giderek B noktasında duruyor. Bu hareket {tdk} dakika sürdüğüne göre bisikletlinin A'dan B'ye {if:q == 1|ortalama hızının büyüklüğü|ortalama sürati} kaç m/s'dir? (π = 3 alınız.)",
        "A circular velodrome (cycling track) has a radius of {r} m. A cyclist starts at A, rides in the direction shown and, {if:k > 3|after completing 1 full lap, |}covers {if:k == 1 or k == 5|one sixth|{if:k == 3|five sixths|half}} of the circle{if:k > 3| more|}, stops at B. The ride takes {tdk} min. What is the cyclist's {if:q == 1|magnitude of average velocity|average speed} from A to B, in m/s? (Take π = 3.)",
        "Eine kreisförmige Radrennbahn hat den Radius {r} m. Ein Radfahrer startet in A, fährt in der gezeigten Richtung {if:k > 3|nach 1 voller Runde |}{if:k == 1 or k == 5|ein Sechstel|{if:k == 3|fünf Sechstel|die Hälfte}} des Kreises{if:k > 3| zusätzlich|} und hält in B. Die Fahrt dauert {tdk} min. Wie groß ist {if:q == 1|der Betrag seiner mittleren Geschwindigkeit|sein Durchschnittstempo} von A nach B in m/s? (Nimm π = 3.)") },
      { text: T("Çember biçimli küçük bir göletin kıyısındaki yürüyüş yolunun yarıçapı {r} m'dir. Köpeğini gezdiren biri A noktasından başlayıp şekildeki yönde yürüyor ve {if:k > 3|1 tam turu bitirdikten sonra |}çemberin {if:k == 1 or k == 5|altıda birini|{if:k == 3|altıda beşini|yarısını}}{if:k > 3| daha|} yürüyerek B noktasındaki bankta oturuyor. Yürüyüş {tdk} dakika sürdüğüne göre A'dan B'ye {if:q == 1|ortalama hızın büyüklüğü|ortalama sürat} kaç m/s'dir? (π = 3 alınız.)",
        "The path around a small circular pond has a radius of {r} m. A dog walker starts at A, walks in the direction shown and, {if:k > 3|after completing 1 full lap, |}covers {if:k == 1 or k == 5|one sixth|{if:k == 3|five sixths|half}} of the circle{if:k > 3| more|}, sits down on a bench at B. The walk takes {tdk} min. What is the {if:q == 1|magnitude of the average velocity|average speed} from A to B, in m/s? (Take π = 3.)",
        "Der Weg um einen kleinen runden Teich hat den Radius {r} m. Jemand führt den Hund aus, startet in A, geht in der gezeigten Richtung {if:k > 3|nach 1 voller Runde |}{if:k == 1 or k == 5|ein Sechstel|{if:k == 3|fünf Sechstel|die Hälfte}} des Kreises{if:k > 3| zusätzlich|} und setzt sich in B auf eine Bank. Der Spaziergang dauert {tdk} min. Wie groß ist {if:q == 1|der Betrag der mittleren Geschwindigkeit|das Durchschnittstempo} von A nach B in m/s? (Nimm π = 3.)") },
      { text: T("Çember biçimli surlarla çevrili eski bir kalenin sur yolu, kale merkezinden {r} m uzaklıktadır. Bir rehber A kulesinden başlayıp şekildeki yönde yürüyor ve {if:k > 3|1 tam turu bitirdikten sonra |}çemberin {if:k == 1 or k == 5|altıda birini|{if:k == 3|altıda beşini|yarısını}}{if:k > 3| daha|} yürüyerek B kulesinde duruyor. Bu yürüyüş {tdk} dakika sürdüğüne göre rehberin A'dan B'ye {if:q == 1|ortalama hızının büyüklüğü|ortalama sürati} kaç m/s'dir? (π = 3 alınız.)",
        "The wall walk of an old castle with circular walls is {r} m from the castle centre. A guide starts at tower A, walks in the direction shown and, {if:k > 3|after completing 1 full lap, |}covers {if:k == 1 or k == 5|one sixth|{if:k == 3|five sixths|half}} of the circle{if:k > 3| more|}, stops at tower B. The walk takes {tdk} min. What is the guide's {if:q == 1|magnitude of average velocity|average speed} from A to B, in m/s? (Take π = 3.)",
        "Der Wehrgang einer alten Burg mit kreisrunder Mauer liegt {r} m vom Burgmittelpunkt entfernt. Eine Führerin startet am Turm A, geht in der gezeigten Richtung {if:k > 3|nach 1 voller Runde |}{if:k == 1 or k == 5|ein Sechstel|{if:k == 3|fünf Sechstel|die Hälfte}} des Kreises{if:k > 3| zusätzlich|} und hält am Turm B. Der Gang dauert {tdk} min. Wie groß ist {if:q == 1|der Betrag ihrer mittleren Geschwindigkeit|ihr Durchschnittstempo} von A nach B in m/s? (Nimm π = 3.)") },
      { text: T("Çember biçimli bir meydanın çevresindeki kaldırımın yarıçapı {r} m'dir. Devriye gezen bir güvenlik görevlisi A noktasından başlayıp şekildeki yönde yürüyor ve {if:k > 3|1 tam turu bitirdikten sonra |}çemberin {if:k == 1 or k == 5|altıda birini|{if:k == 3|altıda beşini|yarısını}}{if:k > 3| daha|} yürüyerek B noktasındaki kulübede duruyor. Bu yürüyüş {tdk} dakika sürdüğüne göre görevlinin A'dan B'ye {if:q == 1|ortalama hızının büyüklüğü|ortalama sürati} kaç m/s'dir? (π = 3 alınız.)",
        "The pavement around a circular square has a radius of {r} m. A security guard on patrol starts at A, walks in the direction shown and, {if:k > 3|after completing 1 full lap, |}covers {if:k == 1 or k == 5|one sixth|{if:k == 3|five sixths|half}} of the circle{if:k > 3| more|}, stops at the booth at B. The walk takes {tdk} min. What is the guard's {if:q == 1|magnitude of average velocity|average speed} from A to B, in m/s? (Take π = 3.)",
        "Der Gehweg um einen runden Platz hat den Radius {r} m. Ein Wachmann auf Streife startet in A, geht in der gezeigten Richtung {if:k > 3|nach 1 voller Runde |}{if:k == 1 or k == 5|ein Sechstel|{if:k == 3|fünf Sechstel|die Hälfte}} des Kreises{if:k > 3| zusätzlich|} und hält am Häuschen in B. Der Gang dauert {tdk} min. Wie groß ist {if:q == 1|der Betrag seiner mittleren Geschwindigkeit|sein Durchschnittstempo} von A nach B in m/s? (Nimm π = 3.)") },
    ],
    figure: (v, f) => {
      const s = f.svg(300, 216);
      const cx = 150, cy = 100, R = 72;
      const angB = 2 * Math.PI * v.fr;
      const P = (a, rr = R) => [cx + rr * Math.cos(a), cy - rr * Math.sin(a)];
      s.add(f.circle(cx, cy, R, "ghost"), f.dot(cx, cy, 2.5), f.text(cx - 8, cy + 10, "O", { cls: "mut", size: 11 }));
      const A = P(0), B = P(angB);
      s.add(f.line(cx, cy, cx, cy + R, "thin"), f.text(cx + 6, cy + R / 2, "r = " + f.$("r") + " m", { cls: "mut", size: 11, a: "start" }));
      const pts = [];
      for (let a = 0; a <= 0.55; a += 0.05) pts.push(P(a, R + 12));
      s.add(f.polyline(pts, "acc"), f.arrow(pts[pts.length - 2][0], pts[pts.length - 2][1], pts[pts.length - 1][0], pts[pts.length - 1][1], "acc", 8));
      s.add(f.dot(A[0], A[1], 4), f.text(A[0] + 10, A[1] + 14, "A", { cls: "b", a: "start" }));
      s.add(f.dot(B[0], B[1], 4), f.text(B[0] + 14 * Math.cos(angB), B[1] - 14 * Math.sin(angB), "B", { cls: "b" }));
      s.add(f.text(150, 211, f.t([{ tr: "Koşu yolu", en: "Running track", de: "Laufbahn" }, { tr: "Velodrom", en: "Velodrome", de: "Radrennbahn" }, { tr: "Gölet kıyısı", en: "Pond shore", de: "Teichufer" }, { tr: "Kale surları", en: "Castle walls", de: "Burgmauer" }, { tr: "Meydan kaldırımı", en: "Square pavement", de: "Platzweg" }][(v.kurgu || 1) - 1]), { cls: "mut", size: 10, halo: true }));
      return s;
    },
  });

  // ---------- 4) Yörünge ve sürata göre hareket sınıflaması (FİZ.9.2.7) ----------
  // Y: 1 doğrusal, 2 eğrisel; S: 1 sürat sabit, 2 sürat değişiyor. Yanlış yargıda o = 1 → yörünge, o = 2 → sürat ters söylenir.
  const ORN = {
    tr: ["Düz bir rayda sabit süratle ilerleyen metro treninin hareketi",
      "Kırmızı ışıkta bekleyen bir otomobilin yeşil ışık yanınca düz yolda hızlanması",
      "Duvar saatinin akrebinin ucunun hareketi",
      "Sabit süratle dönen bir dönme dolaptaki kabinin hareketi",
      "Potaya atılan bir basketbol topunun havadaki hareketi",
      "U biçimli bir rampada inip çıkan bir kaykaycının hareketi",
      "Atıştan önce gittikçe hızlanarak döndürülen çekiç atma topunun hareketi",
      "Bir balkondan serbest bırakılan taşın düşüşü"],
    en: ["The motion of a metro train moving at constant speed along a straight track",
      "A car that was waiting at a red light speeding up along a straight road when the light turns green",
      "The motion of the tip of the hour hand of a wall clock",
      "The motion of a cabin on a Ferris wheel turning at constant speed",
      "The motion of a basketball through the air after it is thrown at the hoop",
      "The motion of a skateboarder rolling down and up a U-shaped ramp",
      "The motion of a hammer-throw ball that is swung round faster and faster before the throw",
      "The fall of a stone dropped from a balcony"],
    de: ["Die Bewegung einer U-Bahn, die mit konstantem Tempo auf einem geraden Gleis fährt",
      "Ein Auto, das an einer roten Ampel gewartet hat und bei Grün auf einer geraden Straße beschleunigt",
      "Die Bewegung der Spitze des Stundenzeigers einer Wanduhr",
      "Die Bewegung einer Gondel an einem Riesenrad, das sich mit konstantem Tempo dreht",
      "Die Bewegung eines Basketballs in der Luft, nachdem er auf den Korb geworfen wurde",
      "Die Bewegung eines Skateboarders, der in einer U-förmigen Rampe hinab- und hinauffährt",
      "Die Bewegung einer Hammerwurfkugel, die vor dem Wurf immer schneller herumgeschleudert wird",
      "Der Fall eines Steins, der von einem Balkon losgelassen wird"],
  };
  // Her kurgunun kendi örnek havuzu ve sınıf kodları (Y: 1 doğrusal, 2 eğrisel; S: 1 sürat sabit, 2 değişiyor).
  const POOLS = [
    { o: ORN, Y: [1, 1, 2, 2, 2, 2, 2, 1], S: [1, 2, 1, 1, 2, 2, 2, 2],
      intro: T("Hareketler, izlenen yola (yörüngeye) göre doğrusal ya da eğrisel; sürate göre ise süratin sabit kaldığı ya da değiştiği hareketler olarak sınıflandırılabilir. Buna göre,",
        "Motions can be classified by their path as straight-line or curved, and by their speed as motions at constant speed or with changing speed. Accordingly,",
        "Bewegungen lassen sich nach ihrer Bahn in geradlinige und gekrümmte, nach ihrem Tempo in Bewegungen mit konstantem oder sich änderndem Tempo einteilen. Demnach:") },
    { o: {
        tr: ["Sabit süratle dönen atlı karıncadaki bir atın hareketi", "Düz ve eğik bir kaydıraktan hızlanarak inen bir çocuğun hareketi", "Serbest düşme kulesinde düşey olarak düşen koltukların hareketi",
          "Hız treninin tepeden inip virajlara giren vagonunun hareketi", "Sabit süratle dönen zincirli salıncak oyuncağındaki koltuğun hareketi", "Düz bir rayda sabit süratle ilerleyen lunapark trenciğinin hareketi"],
        en: ["The motion of a horse on a carousel turning at constant speed", "The motion of a child sliding faster and faster down a straight, sloping slide", "The motion of the seats falling vertically on a drop tower",
          "The motion of a roller-coaster car coming down a hill and into the bends", "The motion of a seat on a chain swing ride turning at constant speed", "The motion of a fairground mini-train moving at constant speed along a straight track"],
        de: ["Die Bewegung eines Pferdes auf einem Karussell, das sich mit konstantem Tempo dreht", "Die Bewegung eines Kindes, das eine gerade, schräge Rutsche immer schneller hinunterrutscht", "Die Bewegung der Sitze, die in einem Freifallturm senkrecht fallen",
          "Die Bewegung eines Achterbahnwagens, der einen Hügel hinunter in die Kurven fährt", "Die Bewegung eines Sitzes im Kettenkarussell, das sich mit konstantem Tempo dreht", "Die Bewegung einer Jahrmarkt-Minibahn, die mit konstantem Tempo auf geradem Gleis fährt"] },
      Y: [2, 1, 1, 2, 2, 1], S: [1, 2, 2, 2, 1, 1],
      intro: T("Bir lunaparkı gezen öğrenciler, gördükleri hareketleri yörüngelerine (doğrusal ya da eğrisel) ve süratlerine (sabit ya da değişen) göre sınıflandırıyor. Buna göre,",
        "Students visiting a funfair classify the motions they see by path (straight or curved) and by speed (constant or changing). Accordingly,",
        "Schüler auf einem Jahrmarkt ordnen die Bewegungen, die sie sehen, nach Bahn (gerade oder gekrümmt) und Tempo (konstant oder veränderlich). Demnach:") },
    { o: {
        tr: ["Kaleye doğru havada eğri çizerek giden bir frikik topunun hareketi", "100 m koşusunda startan sonra düz kulvarda hızlanan bir atletin hareketi", "Pistin düz bölümünde sabit süratle pedal çeviren bir bisikletlinin hareketi",
          "Kayak atlama rampasından havalanan bir kayakçının havadaki hareketi", "Buz pistinde sabit süratle çember çizen bir patencinin hareketi", "Sürtünmesi önemsiz bir pistte düz ve sabit süratle ilerleyen bir bowling topunun hareketi"],
        en: ["The motion of a free-kick ball curving through the air towards the goal", "The motion of a 100 m sprinter speeding up along a straight lane after the start", "The motion of a cyclist pedalling at constant speed on the straight part of a track",
          "The motion of a ski jumper in the air after leaving the ramp", "The motion of a skater tracing a circle at constant speed on the ice", "The motion of a bowling ball rolling straight at constant speed on a lane with negligible friction"],
        de: ["Die Bewegung eines Freistoßballs, der im Bogen auf das Tor fliegt", "Die Bewegung eines 100-m-Läufers, der nach dem Start auf gerader Bahn beschleunigt", "Die Bewegung eines Radfahrers, der auf der Geraden einer Bahn mit konstantem Tempo fährt",
          "Die Bewegung eines Skispringers in der Luft nach dem Absprung", "Die Bewegung einer Eisläuferin, die mit konstantem Tempo einen Kreis fährt", "Die Bewegung einer Bowlingkugel, die auf einer reibungsarmen Bahn gerade und mit konstantem Tempo rollt"] },
      Y: [2, 1, 1, 2, 2, 1], S: [2, 2, 1, 2, 1, 1],
      intro: T("Bir spor programında yorumcu, maçlardan ve yarışlardan görüntülerdeki hareketleri yörüngelerine (doğrusal ya da eğrisel) ve süratlerine (sabit ya da değişen) göre sınıflandırıyor. Buna göre,",
        "On a sports programme a commentator classifies motions in clips from matches and races by path (straight or curved) and by speed (constant or changing). Accordingly,",
        "In einer Sportsendung ordnet ein Kommentator Bewegungen aus Spiel- und Rennszenen nach Bahn (gerade oder gekrümmt) und Tempo (konstant oder veränderlich). Demnach:") },
    { o: {
        tr: ["Otoyolda hız sabitleyicisiyle düz bir yolda giden bir otobüsün hareketi", "Kalkış pistinde hızlanan bir uçağın hareketi", "Döner kavşakta sabit süratle dönen bir otomobilin hareketi",
          "Durağa yaklaşırken düz yolda yavaşlayan bir tramvayın hareketi", "Virajlı bir dağ yolunda yavaşlayarak ilerleyen bir kamyonun hareketi", "Dünya çevresinde çembersel yörüngede sabit süratle dolanan bir uydunun hareketi"],
        en: ["The motion of a coach on a straight motorway with its cruise control on", "The motion of an aircraft speeding up on the take-off runway", "The motion of a car going round a roundabout at constant speed",
          "The motion of a tram slowing down on a straight road as it approaches a stop", "The motion of a lorry slowing down on a winding mountain road", "The motion of a satellite orbiting the Earth in a circular orbit at constant speed"],
        de: ["Die Bewegung eines Reisebusses mit Tempomat auf einer geraden Autobahn", "Die Bewegung eines Flugzeugs, das auf der Startbahn beschleunigt", "Die Bewegung eines Autos, das mit konstantem Tempo durch einen Kreisverkehr fährt",
          "Die Bewegung einer Straßenbahn, die vor einer Haltestelle auf gerader Strecke bremst", "Die Bewegung eines Lastwagens, der auf einer kurvigen Bergstraße langsamer wird", "Die Bewegung eines Satelliten, der die Erde auf einer Kreisbahn mit konstantem Tempo umrundet"] },
      Y: [1, 1, 2, 1, 2, 2], S: [1, 2, 1, 2, 2, 1],
      intro: T("Bir trafik mühendisliği atölyesinde öğrencilere ulaşım araçlarının hareketleri gösteriliyor ve bu hareketleri yörüngelerine (doğrusal ya da eğrisel) ve süratlerine (sabit ya da değişen) göre sınıflandırmaları isteniyor. Buna göre,",
        "In a transport engineering workshop, students are shown the motions of vehicles and asked to classify them by path (straight or curved) and by speed (constant or changing). Accordingly,",
        "In einer Verkehrstechnik-Werkstatt sollen Schüler die Bewegungen von Verkehrsmitteln nach Bahn (gerade oder gekrümmt) und Tempo (konstant oder veränderlich) einordnen. Demnach:") },
    { o: {
        tr: ["Rüzgârsız havada ağaçtan kopup düşen bir elmanın hareketi", "Sabit süratle dönen tavan vantilatörünün kanat ucunun hareketi", "Havaya eğik atılıp yere düşene kadar bir yay çizen taşın hareketi",
          "Sabit süratle akan düz bir kanalda sürüklenen bir yaprağın hareketi", "Duvar saatinin saniye ibresinin ucunun hareketi", "Limit hıza ulaştıktan sonra düşey olarak düşmeye devam eden bir yağmur damlasının hareketi"],
        en: ["The motion of an apple that falls from a tree in still air", "The motion of the blade tip of a ceiling fan turning at constant speed", "The motion of a stone thrown at an angle that traces an arc until it lands",
          "The motion of a leaf drifting in a straight canal whose water flows at constant speed", "The motion of the tip of the second hand of a wall clock", "The motion of a raindrop that keeps falling vertically after reaching its terminal velocity"],
        de: ["Die Bewegung eines Apfels, der bei Windstille vom Baum fällt", "Die Bewegung der Flügelspitze eines Deckenventilators, der sich mit konstantem Tempo dreht", "Die Bewegung eines schräg geworfenen Steins, der bis zum Aufprall einen Bogen beschreibt",
          "Die Bewegung eines Blattes, das in einem geraden Kanal mit gleichmäßig fließendem Wasser treibt", "Die Bewegung der Spitze des Sekundenzeigers einer Wanduhr", "Die Bewegung eines Regentropfens, der nach Erreichen seiner Endgeschwindigkeit weiter senkrecht fällt"] },
      Y: [1, 2, 2, 1, 2, 1], S: [2, 1, 2, 1, 1, 1],
      intro: T("Bir fen kulübü, doğada ve evde gözlenen hareketleri yörüngelerine (doğrusal ya da eğrisel) ve süratlerine (sabit ya da değişen) göre sınıflandıran bir pano hazırlıyor. Panodaki bilgilere göre,",
        "A science club prepares a board that classifies motions seen in nature and at home by path (straight or curved) and by speed (constant or changing). According to the board,",
        "Eine Naturwissenschafts-AG gestaltet eine Tafel, die Bewegungen aus Natur und Haushalt nach Bahn (gerade oder gekrümmt) und Tempo (konstant oder veränderlich) einordnet. Laut der Tafel:") },
  ];
  const yorKurgu = (P) => {
    const n = P.Y.length, Ys = P.Y.join(", "), Ss = P.S.join(", "), vars = {};
    for (const j of [1, 2, 3]) { vars["e" + j] = { min: 1, max: n }; vars["s" + j] = { values: [0, 1] }; vars["o" + j] = { values: [1, 2] }; }
    for (const j of [1, 2, 3]) {
      vars["Y" + j] = `pick(e${j}, ${Ys})`; vars["S" + j] = `pick(e${j}, ${Ss})`;
      vars["yc" + j] = `if(s${j} or o${j} == 2, Y${j}, 3 - Y${j})`;
      vars["sc" + j] = `if(s${j} or o${j} == 1, S${j}, 3 - S${j})`;
    }
    const st = (j) => ({ text: T(
      `${sel("e" + j, P.o.tr)}, {if:yc${j} == 1|doğrusal|eğrisel} yörüngeli ve {if:sc${j} == 1|süratin sabit kaldığı|süratin değiştiği} bir harekettir.`,
      `${sel("e" + j, P.o.en)} is a motion along a {if:yc${j} == 1|straight|curved} path {if:sc${j} == 1|at constant speed|with changing speed}.`,
      `${sel("e" + j, P.o.de)} ist eine Bewegung auf einer {if:yc${j} == 1|geraden|gekrümmten} Bahn {if:sc${j} == 1|mit konstantem Tempo|mit sich änderndem Tempo}.`),
      truth: `yc${j} == Y${j} and sc${j} == S${j}` });
    return { vars, statements: [st(1), st(2), st(3)], text: P.intro };
  };
  add({
    id: "fiz9-hareket-yorunge-surat-siniflama-yargi", level: 1,
    outcome: "FİZ.9.2.7", beceri: ["FBAB2"],
    ...yorKurgu(POOLS[0]),
    where: ["e1 != e2", "e1 != e3", "e2 != e3"],
    // Kurgular: genel örnekler, lunapark, spor, ulaşım, doğa ve ev (her biri kendi örnek havuzuyla)
    scenarios: POOLS.map((P, i) => (i === 0 ? {} : yorKurgu(P))),
  });

  // ---------- adım adım çözümler ----------
  const YT = { tr: ["doğrusal", "eğrisel"], en: ["straight", "curved"], de: ["geradlinig", "gekrümmt"] };
  const ST = { tr: ["sürat sabit", "sürat değişiyor"], en: ["constant speed", "changing speed"], de: ["konstantes Tempo", "Tempo ändert sich"] };
  const yorLine = (l, j, word) => `${["I", "II", "III"][j - 1]}. ` +
    `{if:Y${j} == 1|${YT[l][0]}|${YT[l][1]}}, {if:S${j} == 1|${ST[l][0]}|${ST[l][1]}} → ${word} {if:yc${j} == Y${j} and sc${j} == S${j}|${word === "yargı" ? "doğru" : word === "statement" ? "true" : "richtig"}|${word === "yargı" ? "yanlış" : word === "statement" ? "false" : "falsch"}}.`;
  QB.solve({
    "fiz9-hareket-coklu-pozlama-ortalama-surat": {
      tr: [
        "{p1}. kayıtta x = {Xa} cm, {p2}. kayıtta x = {Xb} cm. Cisim hep aynı yönde gittiği için alınan yol {Xb} − {Xa} = {=Xb-Xa} cm = {=(Xb-Xa)/100} m.",
        "{p1}. ile {p2}. kayıt arasında {n} aralık vardır (kayıt sayısı {=n+1} değil, aralık sayısı {n}). Geçen süre {n} · {dt} = {=n*dt} s.",
        "Ortalama sürat = yol / süre = {=(Xb-Xa)/100} / {=n*dt} = {A} m/s.",
      ],
      en: [
        "At record {p1}, x = {Xa} cm; at record {p2}, x = {Xb} cm. The body always moves the same way, so the distance is {Xb} − {Xa} = {=Xb-Xa} cm = {=(Xb-Xa)/100} m.",
        "Between records {p1} and {p2} there are {n} intervals (not {=n+1}: count gaps, not records). Elapsed time {n} · {dt} = {=n*dt} s.",
        "Average speed = distance / time = {=(Xb-Xa)/100} / {=n*dt} = {A} m/s.",
      ],
      de: [
        "Bei Aufnahme {p1} ist x = {Xa} cm, bei Aufnahme {p2} ist x = {Xb} cm. Der Körper bewegt sich immer in dieselbe Richtung, der Weg ist also {Xb} − {Xa} = {=Xb-Xa} cm = {=(Xb-Xa)/100} m.",
        "Zwischen Aufnahme {p1} und {p2} liegen {n} Abstände (nicht {=n+1}: Lücken zählen, nicht Aufnahmen). Zeit {n} · {dt} = {=n*dt} s.",
        "Durchschnittstempo = Weg / Zeit = {=(Xb-Xa)/100} / {=n*dt} = {A} m/s.",
      ],
    },
    "fiz9-hareket-havuz-boy-yuzucu-degisim": {
      tr: [
        "Yalnız 1. etap: yol = yer değiştirme = {L} m, süre {L} / {v1} = {=L/v1:2} s; ortalama sürat = ortalama hızın büyüklüğü = {v1} m/s.",
        "Tamamı: yol = {n} · {L} = {=n*L} m (artar). Hareketli {if:n == 2|başladığı noktaya döndüğü için yer değiştirme 0 olur (azalır)|karşı noktada durduğu için yer değiştirme yine {L} m'dir (değişmez)}.",
        "Toplam süre = {=L/v1:2} + {tw} + {=L/v2:2}{if:n == 3| + {tw} + {=L/v3:2}|} = {Tn:2} s. Ortalama sürat = {=n*L} / {Tn:2} ≈ {oa:2} m/s; {v1} m/s ile karşılaştırınca {if:oa > v1 + 0.000001|artar|{if:oa < v1 - 0.000001|azalır|değişmez}}.",
        "Ortalama hızın büyüklüğü = yer değiştirme / süre = {if:n == 2|0 (azalır)|{L} / {Tn:2} ≈ {=L/Tn:2} m/s, {v1} m/s'den küçük (azalır)}.",
      ],
      en: [
        "Stage 1 only: distance = displacement = {L} m, time {L} / {v1} = {=L/v1:2} s; average speed = magnitude of average velocity = {v1} m/s.",
        "Whole motion: distance = {n} · {L} = {=n*L} m (increases). {if:n == 2|It ends where it started, so the displacement is 0 (decreases)|It ends at the far point, so the displacement is still {L} m (unchanged)}.",
        "Total time = {=L/v1:2} + {tw} + {=L/v2:2}{if:n == 3| + {tw} + {=L/v3:2}|} = {Tn:2} s. Average speed = {=n*L} / {Tn:2} ≈ {oa:2} m/s; compared with {v1} m/s it {if:oa > v1 + 0.000001|increases|{if:oa < v1 - 0.000001|decreases|is unchanged}}.",
        "Magnitude of average velocity = displacement / time = {if:n == 2|0 (decreases)|{L} / {Tn:2} ≈ {=L/Tn:2} m/s, less than {v1} m/s (decreases)}.",
      ],
      de: [
        "Nur Etappe 1: Weg = Verschiebung = {L} m, Zeit {L} / {v1} = {=L/v1:2} s; Durchschnittstempo = Betrag der mittleren Geschwindigkeit = {v1} m/s.",
        "Ganze Bewegung: Weg = {n} · {L} = {=n*L} m (nimmt zu). {if:n == 2|Die Bewegung endet am Startpunkt, die Verschiebung ist 0 (nimmt ab)|Die Bewegung endet am anderen Punkt, die Verschiebung bleibt {L} m (unverändert)}.",
        "Gesamtzeit = {=L/v1:2} + {tw} + {=L/v2:2}{if:n == 3| + {tw} + {=L/v3:2}|} = {Tn:2} s. Durchschnittstempo = {=n*L} / {Tn:2} ≈ {oa:2} m/s; verglichen mit {v1} m/s {if:oa > v1 + 0.000001|nimmt es zu|{if:oa < v1 - 0.000001|nimmt es ab|bleibt es gleich}}.",
        "Betrag der mittleren Geschwindigkeit = Verschiebung / Zeit = {if:n == 2|0 (nimmt ab)|{L} / {Tn:2} ≈ {=L/Tn:2} m/s, kleiner als {v1} m/s (nimmt ab)}.",
      ],
    },
    "fiz9-hareket-cember-yol-ortalama-hiz-surat": {
      tr: [
        "Süre: {tdk} dk = {t} s. Hareketli toplam {=fr:3} tur dolanmıştır; alınan yol = {=fr:3} · 2πr = {=fr:3} · 2 · 3 · {r} = {arc} m.",
        "Yer değiştirme A'dan B'ye çizilen doğru parçasıdır: {if:ch == r|A ile B arasındaki merkez açı 60° olduğundan OAB eşkenar üçgendir, AB = r = {r} m|A ile B çemberin karşılıklı noktalarıdır, AB = 2r = {ch} m}.",
        "{if:q == 1|Ortalama hızın büyüklüğü = yer değiştirme / süre = {ch} / {t} = {A} m/s.|Ortalama sürat = yol / süre = {arc} / {t} = {A} m/s.}",
      ],
      en: [
        "Time: {tdk} min = {t} s. The body covers {=fr:3} laps; distance = {=fr:3} · 2πr = {=fr:3} · 2 · 3 · {r} = {arc} m.",
        "The displacement is the straight segment from A to B: {if:ch == r|the central angle is 60°, so OAB is equilateral and AB = r = {r} m|A and B are opposite points, AB = 2r = {ch} m}.",
        "{if:q == 1|Magnitude of average velocity = displacement / time = {ch} / {t} = {A} m/s.|Average speed = distance / time = {arc} / {t} = {A} m/s.}",
      ],
      de: [
        "Zeit: {tdk} min = {t} s. Insgesamt werden {=fr:3} Runden zurückgelegt; Weg = {=fr:3} · 2πr = {=fr:3} · 2 · 3 · {r} = {arc} m.",
        "Die Verschiebung ist die Strecke von A nach B: {if:ch == r|der Mittelpunktswinkel ist 60°, OAB ist gleichseitig, AB = r = {r} m|A und B liegen sich gegenüber, AB = 2r = {ch} m}.",
        "{if:q == 1|Betrag der mittleren Geschwindigkeit = Verschiebung / Zeit = {ch} / {t} = {A} m/s.|Durchschnittstempo = Weg / Zeit = {arc} / {t} = {A} m/s.}",
      ],
    },
    "fiz9-hareket-yorunge-surat-siniflama-yargi": {
      tr: ["Önce her örneğin yörüngesini (düz bir çizgi mi, eğri mi) ve süratinin sabit olup olmadığını belirleyelim. Bir yargının doğru olması için ikisinin de doğru söylenmesi gerekir.", ...[1, 2, 3].map((j) => yorLine("tr", j, "yargı"))],
      en: ["First decide for each example whether the path is a straight line or a curve and whether the speed is constant. A statement is true only if both parts are right.", ...[1, 2, 3].map((j) => yorLine("en", j, "statement"))],
      de: ["Bestimme zuerst für jedes Beispiel, ob die Bahn gerade oder gekrümmt ist und ob das Tempo konstant ist. Eine Aussage stimmt nur, wenn beide Teile stimmen.", ...[1, 2, 3].map((j) => yorLine("de", j, "Aussage"))],
    },
  });
})();
