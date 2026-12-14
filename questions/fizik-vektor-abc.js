// FİZİK · Vektörler ve bağıl hareket — çeşitlendirme şablonları.
//   Kareli zeminde üç kuvvetin bileşkesi (şekilli; Maarif 9, FİZ.9.2.4), nehirde en kısa süre / en kısa yol
//   karşılaştırması (çok adımlı), yağmur–hareketli gözlemci bağıl hızı ve şemsiye eğimi (yargı), farklı
//   yönlerde giden araçların otobüse göre süratlerinin sıralanması, iki iple asılı lambada üç kuvvetin dengesi
//   (yazılı, bileşenlere ayırma). Bağıl hareket Maarif programında yoktur (yalnız TYT/AYT).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde) hepsinin
// birbirinden ve doğru cevaptan farklı ve pozitif olmasını sağlar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "vektor", ...t });
  // ifadeler k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const pickCol = (q, rows, k) => `pick(${q}, ${rows.map((r) => r[k]).join(", ")})`;

  // ---------- 1) Kareli zeminde üç kuvvetin bileşkesi (şekilli) ----------
  // Kuvvetler tam sayı bileşenli ve tam sayı büyüklüklüdür (eksenler üzerinde ya da 3-4-5 üçgeni).
  const GV = [];
  for (const [x, y] of [[1, 0], [2, 0], [3, 0], [4, 0], [3, 4], [4, 3]])
    for (const sx of [1, -1]) for (const sy of [1, -1])
      for (const v of [[sx * x, sy * y], [sy * y, sx * x]])
        if (!GV.some((w) => w[0] === v[0] && w[1] === v[1])) GV.push(v);
  const gx = (q) => pickCol(q, GV, 0), gy = (q) => pickCol(q, GV, 1);
  add({
    id: "fiz9-vektor-kareli-kuvvet-bileske", grade: 9, level: 2,
    vars: {
      iK: { min: 1, max: GV.length }, iL: { min: 1, max: GV.length }, iM: { min: 1, max: GV.length },
      Kx: gx("iK"), Ky: gy("iK"), Lx: gx("iL"), Ly: gy("iL"), Mx: gx("iM"), My: gy("iM"),
      p: { values: [1, 2, 3] },              // 1: üçü birden; 2: M ters çevrilir; 3: L ters çevrilir
      s: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15, 20] },   // bir kare kenarı kaç N
      cL: "if(p == 3, -1, 1)", cM: "if(p == 2, -1, 1)",
      rx: "Kx + cL * Lx + cM * Mx", ry: "Ky + cL * Ly + cM * My",
      R: "sqrt(rx * rx + ry * ry)",          // kare cinsinden
      F: "s * R",
      d1: "s * (sqrt(Kx * Kx + Ky * Ky) + sqrt(Lx * Lx + Ly * Ly) + sqrt(Mx * Mx + My * My))",   // büyüklükler skaler toplandı
      d2: "s * (abs(rx) + abs(ry))",         // bileşenler Pisagor yerine toplandı
      d3: "R",                               // kare sayısı verildi (ölçek unutuldu)
      d4: "s * max(abs(rx), abs(ry))",       // yalnız büyük bileşen okundu
    },
    where: ["iK != iL", "iL != iM", "iK != iM", "rx != 0", "ry != 0", "R == round(R)", ...distinct(["F", "d1", "d2", "d3", "d4"], 0)],
    answer: "F", decimals: 0, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kareli düzlemde gösterilen K, L ve M kuvvetleri aynı noktasal cisme etki ediyor. Karelerin bir kenarı {s} N büyüklüğündeki kuvveti gösteriyor. {if:p == 1|Buna göre cisme etki eden bileşke kuvvetin büyüklüğü kaç N'dir?|Diğer kuvvetler değişmeden {if:p == 2|M|L} kuvvetinin yönü ters çevrilirse cisme etki eden bileşke kuvvetin büyüklüğü kaç N olur?}",
      "Forces K, L and M, drawn on the square grid, act on the same point object. One side of a square represents a force of {s} N. {if:p == 1|What is the magnitude of the resultant force on the object, in N?|If the direction of force {if:p == 2|M|L} is reversed while the other forces stay the same, what is the magnitude of the resultant force on the object, in N?}",
      "Die im Kästchenraster gezeichneten Kräfte K, L und M greifen am selben punktförmigen Körper an. Eine Kästchenseite entspricht einer Kraft von {s} N. {if:p == 1|Wie groß ist der Betrag der resultierenden Kraft auf den Körper in N?|Wird die Richtung der Kraft {if:p == 2|M|L} umgekehrt und bleiben die anderen Kräfte gleich, wie groß ist dann der Betrag der resultierenden Kraft auf den Körper in N?}",
    ),
    figure: kareFig({ tr: "N", en: "N", de: "N" }, 1),
    // Kurgular: kareli zeminde üç vektörün toplamı; kuryenin yer değiştirmeleri, buzda kızağı çeken çocuklar, halkayı dengeleyen dördüncü kuvvet, gemiyi çeken römorkörler.
    scenarios: [
      {}, // 1: noktasal cisme üç kuvvet (ana şablon)
      { // 2: şehir haritasında kuryenin üç yer değiştirmesi
        answer: "10 * F", unit: "m",
        distractors: ["10 * d1", "10 * d2", "d3", "10 * d4"],
        text: T(
          "Kareli bir şehir haritasında bir kuryenin art arda yaptığı üç yer değiştirme K, L ve M vektörleriyle gösterilmiştir. Karelerin bir kenarı {=10*s} m'dir. {if:p == 1|Kuryenin başlangıç noktasına göre yer değiştirmesinin büyüklüğü kaç m'dir?|Kurye {if:p == 2|M|L} yer değiştirmesini aynı uzunlukta ama ters yönde yapsaydı, başlangıç noktasına göre yer değiştirmesinin büyüklüğü kaç m olurdu?}",
          "On a city map drawn on a square grid, three successive displacements of a courier are shown as vectors K, L and M. One side of a square is {=10*s} m. {if:p == 1|What is the magnitude of the courier's displacement from the starting point, in metres?|If the courier had made displacement {if:p == 2|M|L} with the same length but in the opposite direction, what would the magnitude of the displacement from the start be, in metres?}",
          "Auf einem Stadtplan mit Kästchenraster sind drei aufeinanderfolgende Verschiebungen eines Kuriers als Vektoren K, L und M eingezeichnet. Eine Kästchenseite entspricht {=10*s} m. {if:p == 1|Wie groß ist der Betrag der Verschiebung des Kuriers vom Startpunkt in Metern?|Hätte der Kurier die Verschiebung {if:p == 2|M|L} gleich lang, aber in Gegenrichtung gemacht, wie groß wäre dann der Betrag der Verschiebung vom Start in Metern?}"),
        figure: kareFig({ tr: "m", en: "m", de: "m" }, 10),
        steps: kareSteps({ tr: "{=10*s} m", en: "{=10*s} m", de: "{=10*s} m" }, "{=10*F} m",
          T("Yer değiştirmeler uç uca eklenir; toplam yer değiştirme bileşenlerin toplamıdır.", "Displacements are added tip to tail; the total displacement is the sum of the components.", "Verschiebungen werden aneinandergehängt; die Gesamtverschiebung ist die Summe der Komponenten.")),
      },
      { // 3: buzda kızağı farklı yönlere çeken üç çocuk (kuşbakışı)
        text: T(
          "Kuşbakışı çizilen kareli şekilde, donmuş bir göldeki kızağı iplerle çeken üç çocuğun uyguladığı K, L ve M kuvvetleri gösterilmiştir. Karelerin bir kenarı {s} N büyüklüğündeki kuvveti gösteriyor. {if:p == 1|Çocukların kızağa uyguladığı bileşke kuvvetin büyüklüğü kaç N'dir?|{if:p == 2|M|L} kuvvetini uygulayan çocuk ipini aynı büyüklükte ama ters yönde çekseydi, kızağa uygulanan bileşke kuvvetin büyüklüğü kaç N olurdu?}",
          "The square grid, seen from above, shows the forces K, L and M with which three children pull a sledge on a frozen lake using ropes. One side of a square represents a force of {s} N. {if:p == 1|What is the magnitude of the resultant force of the children on the sledge, in N?|If the child exerting force {if:p == 2|M|L} pulled with the same magnitude but in the opposite direction, what would the magnitude of the resultant force on the sledge be, in N?}",
          "Das Kästchenraster (Draufsicht) zeigt die Kräfte K, L und M, mit denen drei Kinder einen Schlitten auf einem zugefrorenen See an Seilen ziehen. Eine Kästchenseite entspricht einer Kraft von {s} N. {if:p == 1|Wie groß ist die resultierende Kraft der Kinder auf den Schlitten in N?|Würde das Kind mit der Kraft {if:p == 2|M|L} gleich stark, aber in Gegenrichtung ziehen, wie groß wäre dann die resultierende Kraft auf den Schlitten in N?}"),
        figure: kareFig({ tr: "N", en: "N", de: "N" }, 1, { tr: "Kızak (kuşbakışı)", en: "Sledge (top view)", de: "Schlitten (Draufsicht)" }),
        steps: kareSteps({ tr: "{s} N", en: "{s} N", de: "{s} N" }, "{F} N",
          T("Kızağa aynı anda etki eden ip kuvvetleri vektörel toplanır.", "The rope forces acting on the sledge at the same time add as vectors.", "Die gleichzeitig wirkenden Seilkräfte addieren sich vektoriell.")),
      },
      { // 4: halkayı dengede tutacak dördüncü kuvvet
        vars: {
          iK: { min: 1, max: GV.length }, iL: { min: 1, max: GV.length }, iM: { min: 1, max: GV.length },
          Kx: gx("iK"), Ky: gy("iK"), Lx: gx("iL"), Ly: gy("iL"), Mx: gx("iM"), My: gy("iM"),
          p: { values: [1] }, s: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15, 20] }, cL: "1", cM: "1",
          rx: "Kx + Lx + Mx", ry: "Ky + Ly + My", R: "sqrt(rx * rx + ry * ry)", F: "s * R",
          d1: "s * (sqrt(Kx * Kx + Ky * Ky) + sqrt(Lx * Lx + Ly * Ly) + sqrt(Mx * Mx + My * My))", d2: "s * (abs(rx) + abs(ry))", d3: "R", d4: "s * max(abs(rx), abs(ry))",
        },
        text: T(
          "Yatay ve sürtünmesiz bir masadaki hafif bir halkaya K, L ve M kuvvetleri etki ediyor (kuşbakışı, kareli şekil). Karelerin bir kenarı {s} N büyüklüğündeki kuvveti gösteriyor. Halkanın durgun kalması için ona dördüncü bir kuvvet uygulanacaktır. Bu dördüncü kuvvetin büyüklüğü kaç N olmalıdır?",
          "Forces K, L and M act on a light ring on a smooth horizontal table (view from above, square grid). One side of a square represents a force of {s} N. A fourth force is to be applied so that the ring stays at rest. What must the magnitude of this fourth force be, in N?",
          "Auf einen leichten Ring auf einem glatten waagerechten Tisch wirken die Kräfte K, L und M (Draufsicht, Kästchenraster). Eine Kästchenseite entspricht einer Kraft von {s} N. Damit der Ring in Ruhe bleibt, soll eine vierte Kraft angreifen. Wie groß muss diese vierte Kraft in N sein?"),
        figure: kareFig({ tr: "N", en: "N", de: "N" }, 1, { tr: "Halka (kuşbakışı)", en: "Ring (top view)", de: "Ring (Draufsicht)" }),
        steps: {
          tr: ["Bileşenler (kare): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}); toplam R<sub>x</sub> = {rx}, R<sub>y</sub> = {ry}.", "Dengede dört kuvvetin toplamı sıfırdır: dördüncü kuvvet −R = ({=-rx}, {=-ry}) kare olmalıdır.", "Büyüklüğü √({=rx*rx} + {=ry*ry}) = {R} kare = {R} · {s} = {F} N."],
          en: ["Components (squares): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}); sum R<sub>x</sub> = {rx}, R<sub>y</sub> = {ry}.", "In equilibrium the four forces add up to zero: the fourth force must be −R = ({=-rx}, {=-ry}) squares.", "Its magnitude is √({=rx*rx} + {=ry*ry}) = {R} squares = {R} · {s} = {F} N."],
          de: ["Komponenten (Kästchen): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}); Summe R<sub>x</sub> = {rx}, R<sub>y</sub> = {ry}.", "Im Gleichgewicht ist die Summe der vier Kräfte null: Die vierte Kraft muss −R = ({=-rx}, {=-ry}) Kästchen sein.", "Ihr Betrag ist √({=rx*rx} + {=ry*ry}) = {R} Kästchen = {R} · {s} = {F} N."],
        },
      },
      { // 5: limanda gemiyi çeken üç römorkör (kuşbakışı)
        unit: "kN",
        text: T(
          "Kuşbakışı çizilen kareli şekilde, limandaki bir gemiye üç römorkörün halatlarla uyguladığı K, L ve M kuvvetleri gösterilmiştir. Karelerin bir kenarı {s} kN büyüklüğündeki kuvveti gösteriyor. {if:p == 1|Halatların gemiye uyguladığı bileşke kuvvetin büyüklüğü kaç kN'dir?|{if:p == 2|M|L} kuvvetini uygulayan römorkör aynı büyüklükte kuvvetle ters yönde çekseydi, bileşke kuvvetin büyüklüğü kaç kN olurdu?}",
          "The square grid, seen from above, shows the forces K, L and M exerted on a ship in port by three tugboats through ropes. One side of a square represents a force of {s} kN. {if:p == 1|What is the magnitude of the resultant force of the ropes on the ship, in kN?|If the tugboat exerting force {if:p == 2|M|L} pulled with the same magnitude in the opposite direction, what would the magnitude of the resultant force be, in kN?}",
          "Das Kästchenraster (Draufsicht) zeigt die Kräfte K, L und M, mit denen drei Schlepper ein Schiff im Hafen an Trossen ziehen. Eine Kästchenseite entspricht einer Kraft von {s} kN. {if:p == 1|Wie groß ist die resultierende Kraft der Trossen auf das Schiff in kN?|Würde der Schlepper mit der Kraft {if:p == 2|M|L} gleich stark in Gegenrichtung ziehen, wie groß wäre dann die resultierende Kraft in kN?}"),
        figure: kareFig({ tr: "kN", en: "kN", de: "kN" }, 1),
        steps: kareSteps({ tr: "{s} kN", en: "{s} kN", de: "{s} kN" }, "{F} kN",
          T("Römorkörlerin halat kuvvetleri gemiye aynı anda etki eder ve vektörel toplanır.", "The tugboats' rope forces act on the ship at the same time and add as vectors.", "Die Trossenkräfte der Schlepper wirken gleichzeitig auf das Schiff und addieren sich vektoriell.")),
      },
    ],
  });
  function kareFig(u, mul, ad) { return (v, f) => {
      const c = 20, x0 = 10, y0 = 8, cols = 16, rows = 6;
      const s = f.svg(x0 * 2 + cols * c, y0 + rows * c + 30);
      s.add(f.grid(x0, y0, cols, rows, c));
      const vecs = [["K", v.Kx, v.Ky], ["L", v.Lx, v.Ly], ["M", v.Mx, v.My]];
      vecs.forEach(([name, dx, dy], i) => {
        const base = 1 + 5 * i;
        const sc = dx >= 0 ? base + Math.floor((4 - dx) / 2) : base + 4 - Math.floor((4 + dx) / 2);
        const sr = dy > 0 ? 5 - Math.floor((4 - dy) / 2) : dy < 0 ? 1 + Math.floor((4 + dy) / 2) : 3;
        const X1 = x0 + sc * c, Y1 = y0 + sr * c, X2 = X1 + dx * c, Y2 = Y1 - dy * c;
        s.add(f.vektorOk(X1, Y1, X2, Y2, name));
      });
      s.add(f.text(x0, y0 + rows * c + 16, f.t({ tr: "1 kare kenarı = ", en: "1 square side = ", de: "1 Kästchenseite = " }) + f.n(v.s * mul) + " " + f.t(u), { cls: "mut", a: "start" }));
      if (ad) s.add(f.text(x0 * 2 + cols * c - 10, y0 + rows * c + 16, f.t(ad), { cls: "mut", a: "end" }));
      return s;
    }; }
  // kareli kurgular için adım adım çözüm (birim/ölçek kurguya göre)
  function kareSteps(scale, result, intro) {
    const rev = { tr: "{if:p == 1|Üçü toplanır.|{if:p == 2|M ters çevrilince −M = ({=-Mx}, {=-My}) olur.|L ters çevrilince −L = ({=-Lx}, {=-Ly}) olur.}}", en: "{if:p == 1|Add all three.|{if:p == 2|Reversing M gives −M = ({=-Mx}, {=-My}).|Reversing L gives −L = ({=-Lx}, {=-Ly}).}}", de: "{if:p == 1|Alle drei addieren.|{if:p == 2|Umkehren von M ergibt −M = ({=-Mx}, {=-My}).|Umkehren von L ergibt −L = ({=-Lx}, {=-Ly}).}}" };
    return {
      tr: [intro.tr + " Bileşenler (kare): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}).", rev.tr + " Toplam: R<sub>x</sub> = {rx}, R<sub>y</sub> = {ry} kare.", "R = √({=rx*rx} + {=ry*ry}) = {R} kare.", `Bir kare ${scale.tr} olduğundan sonuç {R} · ${scale.tr} = ${result}.`],
      en: [intro.en + " Components (squares): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}).", rev.en + " Sum: R<sub>x</sub> = {rx}, R<sub>y</sub> = {ry} squares.", "R = √({=rx*rx} + {=ry*ry}) = {R} squares.", `One square is ${scale.en}, so the result is {R} · ${scale.en} = ${result}.`],
      de: [intro.de + " Komponenten (Kästchen): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}).", rev.de + " Summe: R<sub>x</sub> = {rx}, R<sub>y</sub> = {ry} Kästchen.", "R = √({=rx*rx} + {=ry*ry}) = {R} Kästchen.", `Ein Kästchen entspricht ${scale.de}, also ist das Ergebnis {R} · ${scale.de} = ${result}.`],
    };
  }

  // ---------- 2) Nehir: en kısa süre ile en kısa yol arasındaki süre farkı (çok adımlı) ----------
  // [akıntı v_a, karşıya dik bileşen v_y, kayığın suya göre sürati v_k]; v_a² + v_y² = v_k²
  const RIV = [
    [1.5, 2, 2.5], [1.8, 2.4, 3], [2.4, 3.2, 4], [3, 4, 5], [2, 1.5, 2.5], [2.4, 1.8, 3], [3.2, 2.4, 4],
    [1, 2.4, 2.6], [1.6, 3, 3.4], [0.7, 2.4, 2.5], [2, 2.1, 2.9], [2.1, 2, 2.9], [1.2, 1.6, 2], [1.6, 1.2, 2],
    [0.9, 1.2, 1.5], [3, 1.6, 3.4],
  ];
  add({
    id: "fiz11-bagil-nehir-yol-sure-farki", grade: 11, level: 3,
    vars: {
      q: { min: 1, max: RIV.length },
      va: pickCol("q", RIV, 0), vy: pickCol("q", RIV, 1), vk: pickCol("q", RIV, 2),
      L: { min: 50, max: 500, step: 10 },
      t1: "L / vk",                          // en kısa süre: burun kıyıya dik
      t2: "L / vy",                          // en kısa yol: yere göre hız kıyıya dik
      dt: "t2 - t1",
      d1: "t2",                              // yalnız ikinci geçişin süresi
      d2: "L / (vk - va) - t1",              // akıntıya karşı hız skaler çıkarıldı
      d3: "t2 - L / sqrt(vk * vk + va * va)", // birinci geçişte yere göre sürat kullanıldı
      d4: "t1",                              // yalnız birinci geçişin süresi
    },
    where: ["dt * 10 == round(dt * 10)", "t1 * 10 == round(t1 * 10)", "t2 <= 400", ...distinct(["dt", "d1", "d2", "d3", "d4"], 1)],
    answer: "dt", decimals: 1, unit: "s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kıyıları paralel ve genişliği {L} m olan bir nehirde akıntının sürati her yerde {va} m/s'dir. Suya göre sürati {vk} m/s olan bir motorlu kayık, A iskelesinden karşı kıyıya iki kez geçiyor. Birinci geçişte karşı kıyıya en kısa sürede ulaşıyor; ikinci geçişte ise burnunu uygun bir açıyla akıntıya karşı çevirerek A'nın tam karşısındaki B iskelesine ulaşıyor. Buna göre ikinci geçiş, birinci geçişten kaç s daha uzun sürer?",
      "In a river with parallel banks {L} m apart, the current has a speed of {va} m/s everywhere. A motorboat whose speed relative to the water is {vk} m/s crosses from pier A to the opposite bank twice. On the first crossing it reaches the other bank in the shortest possible time; on the second it points its bow upstream at a suitable angle and lands at pier B, directly opposite A. How many seconds longer does the second crossing take than the first?",
      "In einem Fluss mit parallelen Ufern im Abstand {L} m hat die Strömung überall den Betrag {va} m/s. Ein Motorboot mit {vk} m/s relativ zum Wasser fährt zweimal vom Steg A zum anderen Ufer. Bei der ersten Überfahrt erreicht es das andere Ufer in kürzester Zeit; bei der zweiten richtet es den Bug in einem passenden Winkel stromaufwärts und legt am Steg B genau gegenüber von A an. Wie viele Sekunden länger dauert die zweite Überfahrt als die erste?",
    ),
    // Kurgular: "en kısa süre" ile "dosdoğru karşıya" geçişin süre farkı; iki yüzücü, rüzgârlı vadide kargo dronu, taşıma bandında robot, yan rüzgârlı uçuş (dakika).
    scenarios: [
      {}, // 1: motorlu kayığın iki geçişi (ana şablon)
      { // 2: aynı anda suya giren iki yüzücü
        vars: rivVars([1, 5, 8, 10, 13, 14, 15], 1, { min: 40, max: 200, step: 10 }),
        text: T(
          "Kıyıları paralel ve genişliği {L} m olan bir nehirde akıntının sürati her yerde {va} m/s'dir. Suya göre süratleri {vk} m/s olan Ada ve Arda, aynı anda A noktasından suya giriyor. Ada karşı kıyıya en kısa sürede ulaşacak biçimde yüzüyor; Arda ise A'nın tam karşısındaki B noktasına çıkacak biçimde akıntıya karşı açılı yüzüyor. Arda karşı kıyıya Ada'dan kaç s sonra ulaşır?",
          "In a river with parallel banks {L} m apart the current flows at {va} m/s everywhere. Ada and Arda, who both swim at {vk} m/s relative to the water, enter the water at point A at the same time. Ada swims so as to reach the other bank in the shortest time; Arda swims at an angle upstream so as to land at point B directly opposite A. How many seconds after Ada does Arda reach the other bank?",
          "In einem Fluss mit parallelen Ufern im Abstand {L} m hat die Strömung überall {va} m/s. Ada und Arda schwimmen beide mit {vk} m/s relativ zum Wasser und steigen gleichzeitig am Punkt A ins Wasser. Ada schwimmt so, dass sie das andere Ufer in kürzester Zeit erreicht; Arda schwimmt schräg gegen die Strömung, um am Punkt B genau gegenüber von A anzukommen. Wie viele Sekunden nach Ada erreicht Arda das andere Ufer?"),
        steps: rivSteps(T("Ada", "Ada", "Ada"), T("Arda", "Arda", "Arda"), "m/s", "s"),
      },
      { // 3: rüzgârlı vadide kargo dronu
        vars: rivVars(null, 4, { min: 200, max: 1600, step: 40 }),
        text: T(
          "İki yamacı arasındaki genişlik {L} m olan bir vadide, vadi boyunca {va} m/s süratle sabit bir rüzgâr esiyor. Havaya göre sürati {vk} m/s olan bir kargo dronu, bir yamaçtaki A istasyonundan karşı yamaca iki kez uçuyor. Birinci uçuşta karşı yamaca en kısa sürede ulaşıyor; ikinci uçuşta burnunu rüzgâra karşı uygun açıyla çevirerek A'nın tam karşısındaki B istasyonuna iniyor. İkinci uçuş birinciden kaç s uzun sürer?",
          "In a valley whose slopes are {L} m apart, a steady wind blows along the valley at {va} m/s. A cargo drone with an airspeed of {vk} m/s flies twice from station A on one slope to the opposite slope. On the first flight it reaches the other slope in the shortest time; on the second it turns its nose into the wind at a suitable angle and lands at station B directly opposite A. How many seconds longer does the second flight take?",
          "In einem Tal mit {L} m Abstand zwischen den Hängen weht ein gleichmäßiger Wind mit {va} m/s talentlang. Eine Lastdrohne mit {vk} m/s relativ zur Luft fliegt zweimal von Station A an einem Hang zum gegenüberliegenden Hang. Beim ersten Flug erreicht sie den Hang in kürzester Zeit; beim zweiten dreht sie die Nase passend gegen den Wind und landet an Station B genau gegenüber von A. Wie viele Sekunden länger dauert der zweite Flug?"),
        steps: rivSteps(T("Birinci uçuş", "First flight", "Erster Flug"), T("İkinci uçuş", "Second flight", "Zweiter Flug"), "m/s", "s"),
      },
      { // 4: fabrikada hareketli taşıma bandını geçen robot araç
        vars: rivVars(null, 0.1, { min: 1, max: 8, step: 0.2 }),
        text: T(
          "Bir fabrikada genişliği {L} m olan bir taşıma bandı {va} m/s süratle hareket ediyor. Banda göre {vk} m/s süratle gidebilen küçük bir robot araç, bandın bir kenarındaki A noktasından karşı kenara iki kez geçiyor. Birinci geçişte karşı kenara en kısa sürede ulaşıyor; ikinci geçişte ise yönünü bandın hareketine karşı uygun açıyla çevirerek A'nın tam karşısındaki B noktasına ulaşıyor. İkinci geçiş birinciden kaç s uzun sürer?",
          "In a factory a conveyor belt {L} m wide moves at {va} m/s. A small robot vehicle that can move at {vk} m/s relative to the belt crosses twice from point A on one edge to the other edge. On the first crossing it reaches the other edge in the shortest time; on the second it turns against the belt's motion at a suitable angle and reaches point B directly opposite A. How many seconds longer does the second crossing take?",
          "In einer Fabrik läuft ein {L} m breites Förderband mit {va} m/s. Ein kleines Roboterfahrzeug, das relativ zum Band {vk} m/s fährt, überquert es zweimal vom Punkt A an einem Rand zum anderen Rand. Beim ersten Mal erreicht es den anderen Rand in kürzester Zeit; beim zweiten Mal dreht es passend gegen die Bandbewegung und erreicht den Punkt B genau gegenüber von A. Wie viele Sekunden länger dauert die zweite Überquerung?"),
        steps: rivSteps(T("Birinci geçiş", "First crossing", "Erste Überquerung"), T("İkinci geçiş", "Second crossing", "Zweite Überquerung"), "m/s", "s"),
      },
      { // 5: kuzeydeki şehre rüzgârsız ve yan rüzgârlı günde uçuş (dakika)
        vars: {
          r: { values: [1, 2] }, va: "pick(r, 140, 160)", vy: "pick(r, 480, 300)", vk: "pick(r, 500, 340)",
          j: { min: 1, max: 4 }, L: "pick(r, 600, 510) * j",
          t1: "L / vk", t2: "L / vy", dt: "60 * (t2 - t1)",
          d1: "60 * t2", d2: "60 * (L / (vk - va) - t1)", d3: "60 * (t2 - L / sqrt(vk * vk + va * va))", d4: "60 * t1",
        },
        where: ["r == 1 or j <= 3", ...distinct(["dt", "d1", "d2", "d3", "d4"], 0)],
        decimals: 0, unit: "min",
        text: T(
          "Bir yolcu uçağı, havaya göre {vk} km/h süratle, tam kuzeyindeki {L} km uzaklıktaki şehre uçuyor. Rüzgârsız bir günde uçuş t<sub>1</sub> sürüyor. Başka bir gün doğuya doğru {va} km/h süratle sabit bir rüzgâr esiyor; pilot uçağın burnunu rüzgâra karşı uygun açıyla çevirerek uçağın yine tam kuzeye ilerlemesini sağlıyor ve uçuş t<sub>2</sub> sürüyor. t<sub>2</sub> süresi t<sub>1</sub> süresinden kaç dakika uzundur?",
          "An airliner flies at {vk} km/h relative to the air to a city {L} km due north. On a windless day the flight takes t<sub>1</sub>. On another day a steady wind blows east at {va} km/h; the pilot turns the nose into the wind at a suitable angle so that the plane still travels due north, and the flight takes t<sub>2</sub>. How many minutes longer is t<sub>2</sub> than t<sub>1</sub>?",
          "Ein Verkehrsflugzeug fliegt mit {vk} km/h relativ zur Luft zu einer Stadt {L} km genau nördlich. An einem windstillen Tag dauert der Flug t<sub>1</sub>. An einem anderen Tag weht ein gleichmäßiger Wind mit {va} km/h nach Osten; die Pilotin dreht die Nase passend gegen den Wind, sodass das Flugzeug weiterhin genau nach Norden fliegt, und der Flug dauert t<sub>2</sub>. Um wie viele Minuten ist t<sub>2</sub> länger als t<sub>1</sub>?"),
        steps: {
          tr: ["Rüzgârsız günde: t<sub>1</sub> = {L} / {vk} = {t1:2} h = {=60*t1:1} dk.", "Rüzgârlı günde uçağın rüzgâra karşı bileşeni rüzgârı sıfırlar ({va} km/h); kuzeye bileşen √({vk}² − {va}²) = {vy} km/h → t<sub>2</sub> = {L} / {vy} = {t2:2} h = {=60*t2:1} dk.", "Fark: {=60*t2:1} − {=60*t1:1} = {dt} dk."],
          en: ["Windless day: t<sub>1</sub> = {L} / {vk} = {t1:2} h = {=60*t1:1} min.", "Windy day: the plane's component against the wind cancels it ({va} km/h); northward component √({vk}² − {va}²) = {vy} km/h → t<sub>2</sub> = {L} / {vy} = {t2:2} h = {=60*t2:1} min.", "Difference: {=60*t2:1} − {=60*t1:1} = {dt} min."],
          de: ["Windstiller Tag: t<sub>1</sub> = {L} / {vk} = {t1:2} h = {=60*t1:1} min.", "Windiger Tag: Die Komponente gegen den Wind hebt ihn auf ({va} km/h); Nordkomponente √({vk}² − {va}²) = {vy} km/h → t<sub>2</sub> = {L} / {vy} = {t2:2} h = {=60*t2:1} min.", "Differenz: {=60*t2:1} − {=60*t1:1} = {dt} min."],
        },
      },
    ],
  });
  // nehir kurguları: hız tablosu ölçeklenir (mul), q satırları ve L aralığı kurguya göre
  function rivVars(qs, mul, Lspec) {
    const rows = RIV.map((r) => r.map((x) => Math.round(x * mul * 1000) / 1000));
    return {
      q: qs ? { values: qs } : { min: 1, max: RIV.length },
      va: pickCol("q", rows, 0), vy: pickCol("q", rows, 1), vk: pickCol("q", rows, 2),
      L: Lspec, t1: "L / vk", t2: "L / vy", dt: "t2 - t1",
      d1: "t2", d2: "L / (vk - va) - t1", d3: "t2 - L / sqrt(vk * vk + va * va)", d4: "t1",
    };
  }
  function rivSteps(A, B, u, tu) {
    return {
      tr: [`${A.tr}: yön karşıya dik; dik bileşen {vk} ${u} → t<sub>1</sub> = {L} / {vk} = {t1:1} ${tu}.`, `${B.tr}: yere göre hız karşıya dik olmalı; akış yönündeki {va} ${u} sıfırlanır, dik bileşen √({vk}² − {va}²) = {vy} ${u} → t<sub>2</sub> = {L} / {vy} = {t2:1} ${tu}.`, `Fark: {t2:1} − {t1:1} = {dt:1} ${tu}.`],
      en: [`${A.en}: heading straight across; perpendicular component {vk} ${u} → t<sub>1</sub> = {L} / {vk} = {t1:1} ${tu}.`, `${B.en}: the velocity over the ground must point straight across; the {va} ${u} along the flow is cancelled, perpendicular component √({vk}² − {va}²) = {vy} ${u} → t<sub>2</sub> = {L} / {vy} = {t2:1} ${tu}.`, `Difference: {t2:1} − {t1:1} = {dt:1} ${tu}.`],
      de: [`${A.de}: Ausrichtung senkrecht hinüber; senkrechte Komponente {vk} ${u} → t<sub>1</sub> = {L} / {vk} = {t1:1} ${tu}.`, `${B.de}: Die Geschwindigkeit über Grund muss senkrecht hinüber zeigen; die {va} ${u} längs der Strömung werden aufgehoben, senkrechte Komponente √({vk}² − {va}²) = {vy} ${u} → t<sub>2</sub> = {L} / {vy} = {t2:1} ${tu}.`, `Differenz: {t2:1} − {t1:1} = {dt:1} ${tu}.`],
    };
  }

  // ---------- 3) Yağmur ve hareketli gözlemci: bağıl hız ve şemsiye eğimi (yargı) ----------
  // [gözlemcinin yatay sürati v_x, yağmurun düşey sürati v_y, bağıl sürat V]; 45°'ye çok yakın çiftler yok.
  const RAIN = [
    [1.1, 6, 6.1], [1.75, 6, 6.25], [1.8, 8, 8.2], [2, 4.8, 5.2], [2.4, 7, 7.4], [2.5, 6, 6.5], [3, 4, 5],
    [3.2, 6, 6.8], [4, 3, 5], [4, 7.5, 8.5], [4.5, 6, 7.5], [6, 4.5, 7.5], [6, 8, 10], [8, 6, 10], [7.5, 4, 8.5],
    [3.6, 7.7, 8.5],
  ].filter((r) => Math.abs(Math.hypot(r[0], r[1]) - r[2]) < 1e-9);
  add({
    id: "fiz11-bagil-yagmur-semsiye-yargi", grade: 11, level: 2,
    vars: {
      q: { min: 1, max: RAIN.length },
      vx: pickCol("q", RAIN, 0), vy: pickCol("q", RAIN, 1), V: pickCol("q", RAIN, 2),
      w: "if(vx <= 2, 1, if(vx <= 4, 2, 3))",       // 1 yaya, 2 koşucu, 3 bisikletli
      yon: { values: [0, 1] },                     // 0 doğuya, 1 batıya gidiyor
      wr: { values: [0, 1] },
      Vw: "if(wr, vx + vy, abs(vy - vx))",         // skaler toplama / çıkarma yanılgısı
      s1: { values: [0, 1] }, e2: { values: [0, 1] }, s3: { values: [0, 1] },
      t1: "s1",
      t2: "if(yon == 0, e2, 1 - e2)",              // tepe hareket yönüne (öne) eğilmeli
      t3: "if(s3, vx > vy, vx < vy)",
      k: { min: 0, max: 9 },                       // A–E dengesi: "Yalnız I" hep A, "I, II ve III" hep E olur; sıklıklarını azalt
    },
    where: ["k < 5 or not (t1 and t2 and t3)", "k < 6 or not (t3 and not t2 and not t1)"],
    statements: [
      {
        text: T("Şemsiyenin sapı düşeyle 45°'den {if:s3|büyük|küçük} bir açı yapmalıdır.",
          "The handle of the umbrella should make an angle {if:s3|larger|smaller} than 45° with the vertical.",
          "Der Schirmstock muss mit der Senkrechten einen Winkel {if:s3|größer|kleiner} als 45° bilden."),
        truth: "t3",
      },
      {
        text: T("Şemsiyenin tepesi {if:e2|doğuya|batıya} doğru eğilmelidir.",
          "The top of the umbrella should be tilted towards the {if:e2|east|west}.",
          "Die Spitze des Schirms muss nach {if:e2|Osten|Westen} geneigt werden."),
        truth: "t2",
      },
      {
        text: T("Yağmur damlalarının {if:w == 1|yayaya|{if:w == 2|koşucuya|bisikletliye}} göre sürati {if:s1|{V}|{Vw}} m/s'dir.",
          "The speed of the raindrops relative to the {if:w == 1|pedestrian|{if:w == 2|runner|cyclist}} is {if:s1|{V}|{Vw}} m/s.",
          "Die Geschwindigkeit der Regentropfen relativ zum {if:w == 1|Fußgänger|{if:w == 2|Läufer|Radfahrer}} beträgt {if:s1|{V}|{Vw}} m/s."),
        truth: "t1",
      },
    ],
    // yanılgılı öğrenci: hızları vektörel değil skaler toplar/çıkarır (III. yargıya ters karar verir)
    lures: [["if(t1 and not t2 and not t3, 1, t3)", "t2", "1 - t1"]],   // yalnız III doğruyken boş kalmasın
    text: T(
      "Rüzgârsız bir havada yağmur damlaları yere göre {vy} m/s sabit süratle düşey doğrultuda düşüyor. Yatay ve düz bir yolda bir {if:w == 1|yaya|{if:w == 2|koşucu|bisikletli}} {vx} m/s sabit süratle {if:yon == 0|doğuya|batıya} doğru ilerliyor ve şemsiyesini, sapı damlaların kendisine göre geliş doğrultusuna paralel olacak biçimde tutuyor. Buna göre,",
      "On a windless day, raindrops fall vertically at a constant {vy} m/s relative to the ground. On a straight, level road a {if:w == 1|pedestrian|{if:w == 2|runner|cyclist}} moves {if:yon == 0|east|west} at a constant {vx} m/s and holds the umbrella so that its handle is parallel to the direction from which the drops arrive relative to the {if:w == 1|pedestrian|{if:w == 2|runner|cyclist}}.",
      "An einem windstillen Tag fallen Regentropfen mit konstant {vy} m/s relativ zum Boden senkrecht nach unten. Auf einer geraden, ebenen Straße bewegt sich ein {if:w == 1|Fußgänger|{if:w == 2|Läufer|Radfahrer}} mit konstant {vx} m/s nach {if:yon == 0|Osten|Westen} und hält den Schirm so, dass der Stock parallel zu der Richtung ist, aus der die Tropfen relativ zu ihm kommen.",
    ),
    // Kurgular: düşey yağmur + yatay hareket eden gözlemci (bağıl hız); şemsiye, tramvay camındaki izler, araç üstündeki yağmur ölçer tüpü, yürüyen yoldaki yolcu, sürat teknesine düşen dolu.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["t3", "t2", "1 - t1"]],
    },
    scenarios: [
      {}, // 1: yaya / koşucu / bisikletli ve şemsiye (ana şablon)
      { // 2: tramvayın yan camındaki damla izleri
        text: T(
          "Rüzgârsız bir havada yağmur damlaları yere göre {vy} m/s sabit süratle düşey doğrultuda düşüyor. Yatay ve düz bir rayda {vx} m/s sabit süratle {if:yon == 0|doğuya|batıya} giden bir tramvayın yan camında damlalar düz çizgiler biçiminde izler bırakıyor. Buna göre,",
          "On a windless day raindrops fall vertically at a constant {vy} m/s relative to the ground. On the side window of a tram moving {if:yon == 0|east|west} at a constant {vx} m/s along a straight, level track, the drops leave straight streaks.",
          "An einem windstillen Tag fallen Regentropfen mit konstant {vy} m/s relativ zum Boden senkrecht. Auf der Seitenscheibe einer Straßenbahn, die auf geradem, ebenem Gleis mit konstant {vx} m/s nach {if:yon == 0|Osten|Westen} fährt, hinterlassen die Tropfen gerade Spuren."),
        statements: [
          { text: T("Camdaki izler düşeyle 45°'den {if:s3|büyük|küçük} bir açı yapar.", "The streaks on the window make an angle {if:s3|larger|smaller} than 45° with the vertical.", "Die Spuren auf der Scheibe bilden mit der Senkrechten einen Winkel {if:s3|größer|kleiner} als 45°.") },
          { text: T("İzlerin üst uçları, alt uçlarına göre {if:e2|doğu|batı} tarafındadır.", "The upper end of each streak lies to the {if:e2|east|west} of its lower end.", "Das obere Ende jeder Spur liegt {if:e2|östlich|westlich} des unteren Endes.") },
          { text: T("Damlaların tramvaya göre sürati {if:s1|{V}|{Vw}} m/s'dir.", "The speed of the drops relative to the tram is {if:s1|{V}|{Vw}} m/s.", "Die Geschwindigkeit der Tropfen relativ zur Straßenbahn beträgt {if:s1|{V}|{Vw}} m/s.") },
        ],
        steps: rainSteps(T("tramvaya", "the tram", "zur Straßenbahn"), T("İzler damlaların tramvaya göre hareket doğrultusundadır; üst uç öndedir (hareket yönü)", "The streaks follow the drops' motion relative to the tram; the upper end is at the front (direction of motion)", "Die Spuren folgen der Bewegung relativ zur Bahn; das obere Ende liegt vorn (Fahrtrichtung)")),
      },
      { // 3: araştırma aracının üstündeki yağmur ölçer tüpü
        text: T(
          "Rüzgârsız bir havada yağmur damlaları yere göre {vy} m/s sabit süratle düşey doğrultuda düşüyor. Düz bir yolda {vx} m/s sabit süratle {if:yon == 0|doğuya|batıya} giden bir araştırma aracının üstüne uzun ve dar bir yağmur ölçer tüpü takılıyor. Damlaların tüpe çeperlere değmeden girmesi için tüpün ekseni, damlaların araca göre geliş doğrultusuna paralel ayarlanıyor. Buna göre,",
          "On a windless day raindrops fall vertically at a constant {vy} m/s relative to the ground. A long, narrow rain-gauge tube is mounted on top of a research vehicle moving {if:yon == 0|east|west} at a constant {vx} m/s on a straight road. So that the drops enter the tube without touching its walls, the axis of the tube is set parallel to the direction from which the drops arrive relative to the vehicle.",
          "An einem windstillen Tag fallen Regentropfen mit konstant {vy} m/s relativ zum Boden senkrecht. Auf dem Dach eines Messfahrzeugs, das auf gerader Straße mit konstant {vx} m/s nach {if:yon == 0|Osten|Westen} fährt, ist ein langes, enges Regenmessrohr montiert. Damit die Tropfen das Rohr ohne Wandberührung durchfallen, wird seine Achse parallel zu der Richtung gestellt, aus der die Tropfen relativ zum Fahrzeug kommen."),
        statements: [
          { text: T("Tüpün ekseni düşeyle 45°'den {if:s3|büyük|küçük} bir açı yapar.", "The axis of the tube makes an angle {if:s3|larger|smaller} than 45° with the vertical.", "Die Rohrachse bildet mit der Senkrechten einen Winkel {if:s3|größer|kleiner} als 45°.") },
          { text: T("Tüpün üst ağzı {if:e2|doğuya|batıya} doğru eğiktir.", "The upper opening of the tube is tilted towards the {if:e2|east|west}.", "Die obere Öffnung des Rohrs ist nach {if:e2|Osten|Westen} geneigt.") },
          { text: T("Damlaların araca göre sürati {if:s1|{V}|{Vw}} m/s'dir.", "The speed of the drops relative to the vehicle is {if:s1|{V}|{Vw}} m/s.", "Die Geschwindigkeit der Tropfen relativ zum Fahrzeug beträgt {if:s1|{V}|{Vw}} m/s.") },
        ],
        steps: rainSteps(T("araca", "the vehicle", "zum Fahrzeug"), T("Damlalar araca önden eğik gelir; tüpün üst ağzı bu yöne, yani hareket yönüne bakmalıdır", "The drops arrive slanting from the front; the upper opening must face that way, i.e. the direction of motion", "Die Tropfen kommen schräg von vorn; die obere Öffnung muss dorthin, also in Fahrtrichtung, zeigen")),
      },
      { // 4: açık havadaki yürüyen yolda duran yolcu (yavaş gözlemci)
        vars: rainVars([1, 2, 3, 4]),
        text: T(
          "Rüzgârsız bir havada yağmur damlaları yere göre {vy} m/s sabit süratle düşey doğrultuda düşüyor. Açık havadaki yatay bir yürüyen yolda duran bir yolcu, bantla birlikte {vx} m/s sabit süratle {if:yon == 0|doğuya|batıya} taşınıyor ve şemsiyesini, sapı damlaların kendisine göre geliş doğrultusuna paralel olacak biçimde tutuyor. Buna göre,",
          "On a windless day raindrops fall vertically at a constant {vy} m/s relative to the ground. A passenger standing on an open-air horizontal moving walkway is carried {if:yon == 0|east|west} with the belt at a constant {vx} m/s and holds the umbrella with its handle parallel to the direction from which the drops arrive relative to the passenger.",
          "An einem windstillen Tag fallen Regentropfen mit konstant {vy} m/s relativ zum Boden senkrecht. Ein Fahrgast steht auf einem waagerechten Rollsteig im Freien, wird mit konstant {vx} m/s nach {if:yon == 0|Osten|Westen} befördert und hält den Schirm mit dem Stock parallel zu der Richtung, aus der die Tropfen relativ zu ihm kommen."),
        statements: [
          {},
          {},
          { text: T("Damlaların yolcuya göre sürati {if:s1|{V}|{Vw}} m/s'dir.", "The speed of the drops relative to the passenger is {if:s1|{V}|{Vw}} m/s.", "Die Geschwindigkeit der Tropfen relativ zum Fahrgast beträgt {if:s1|{V}|{Vw}} m/s.") },
        ],
        steps: rainSteps(T("yolcuya", "the passenger", "zum Fahrgast"), T("Yolcu yürümese de bantla hareket eder; damlalar ona önden eğik gelir ve şemsiyenin tepesi hareket yönüne eğilir", "The passenger does not walk but moves with the belt; the drops arrive slanting from the front and the top of the umbrella tilts in the direction of motion", "Der Fahrgast geht nicht, bewegt sich aber mit dem Band; die Tropfen kommen schräg von vorn, die Schirmspitze neigt sich in Fahrtrichtung")),
      },
      { // 5: göldeki sürat teknesine düşen küçük dolu taneleri
        text: T(
          "Rüzgârsız bir havada küçük dolu taneleri yere göre {vy} m/s sabit süratle düşey doğrultuda düşüyor. Durgun bir gölde bir sürat teknesi {vx} m/s sabit süratle {if:yon == 0|doğuya|batıya} gidiyor. Buna göre,",
          "On a windless day small hailstones fall vertically at a constant {vy} m/s relative to the ground. On a calm lake a speedboat moves {if:yon == 0|east|west} at a constant {vx} m/s.",
          "An einem windstillen Tag fallen kleine Hagelkörner mit konstant {vy} m/s relativ zum Boden senkrecht. Auf einem ruhigen See fährt ein Schnellboot mit konstant {vx} m/s nach {if:yon == 0|Osten|Westen}."),
        statements: [
          { text: T("Dolu tanelerinin tekneye göre hareket doğrultusu düşeyle 45°'den {if:s3|büyük|küçük} bir açı yapar.", "The direction of motion of the hailstones relative to the boat makes an angle {if:s3|larger|smaller} than 45° with the vertical.", "Die Bewegungsrichtung der Hagelkörner relativ zum Boot bildet mit der Senkrechten einen Winkel {if:s3|größer|kleiner} als 45°.") },
          { text: T("Teknedeki bir yolcuya göre dolu taneleri {if:e2|doğu|batı} tarafından eğik olarak gelir.", "Relative to a passenger in the boat, the hailstones arrive at a slant from the {if:e2|east|west}.", "Relativ zu einem Fahrgast im Boot kommen die Hagelkörner schräg von {if:e2|Osten|Westen}.") },
          { text: T("Dolu tanelerinin tekneye göre sürati {if:s1|{V}|{Vw}} m/s'dir.", "The speed of the hailstones relative to the boat is {if:s1|{V}|{Vw}} m/s.", "Die Geschwindigkeit der Hagelkörner relativ zum Boot beträgt {if:s1|{V}|{Vw}} m/s.") },
        ],
        steps: rainSteps(T("tekneye", "the boat", "zum Boot"), T("Taneler tekneye önden, yani hareket yönü tarafından eğik gelir", "The hailstones arrive slanting from the front, i.e. from the direction of motion", "Die Hagelkörner kommen schräg von vorn, also aus Fahrtrichtung")),
      },
    ],
  });
  // yağmur kurguları: değişkenler (yalnız seçilen satırlar), adım adım çözüm
  function rainVars(qs) {
    return {
      q: { values: qs }, vx: pickCol("q", RAIN, 0), vy: pickCol("q", RAIN, 1), V: pickCol("q", RAIN, 2),
      w: "if(vx <= 2, 1, if(vx <= 4, 2, 3))", yon: { values: [0, 1] }, wr: { values: [0, 1] },
      Vw: "if(wr, vx + vy, abs(vy - vx))", s1: { values: [0, 1] }, e2: { values: [0, 1] }, s3: { values: [0, 1] },
      t1: "s1", t2: "if(yon == 0, e2, 1 - e2)", t3: "if(s3, vx > vy, vx < vy)", k: { min: 0, max: 9 },
    };
  }
  function rainSteps(rel, dir) {
    return {
      tr: ["Bağıl hız = υ<sub>damla</sub> − υ<sub>gözlemci</sub>: düşey {vy} m/s (aşağı), yatay {vx} m/s (hareket yönünün tersine).", "Düşeyle açı: tan α = {vx} / {vy}; {if:vx > vy|α &gt; 45°|α &lt; 45°} → I. yargı {if:t3|doğru|yanlış}.", `${dir.tr} ({if:yon == 0|doğu|batı}) → II. yargı {if:t2|doğru|yanlış}.`, `Bileşenler dik: ${rel.tr} göre sürat √({vx}² + {vy}²) = {V} m/s → III. yargı {if:t1|doğru|yanlış}.`],
      en: ["Relative velocity = υ<sub>drop</sub> − υ<sub>observer</sub>: vertical {vy} m/s (down), horizontal {vx} m/s (opposite to the motion).", "Angle with the vertical: tan α = {vx} / {vy}; {if:vx > vy|α &gt; 45°|α &lt; 45°} → statement I is {if:t3|true|false}.", `${dir.en} ({if:yon == 0|east|west}) → statement II is {if:t2|true|false}.`, `The components are perpendicular: speed relative to ${rel.en} √({vx}² + {vy}²) = {V} m/s → statement III is {if:t1|true|false}.`],
      de: ["Relativgeschwindigkeit = υ<sub>Tropfen</sub> − υ<sub>Beobachter</sub>: senkrecht {vy} m/s (nach unten), waagerecht {vx} m/s (gegen die Bewegung).", "Winkel zur Senkrechten: tan α = {vx} / {vy}; {if:vx > vy|α &gt; 45°|α &lt; 45°} → Aussage I ist {if:t3|richtig|falsch}.", `${dir.de} ({if:yon == 0|Osten|Westen}) → Aussage II ist {if:t2|richtig|falsch}.`, `Die Komponenten stehen senkrecht: Geschwindigkeit relativ ${rel.de} √({vx}² + {vy}²) = {V} m/s → Aussage III ist {if:t1|richtig|falsch}.`],
    };
  }

  // ---------- 4) Farklı yönlerde giden araçların otobüse göre süratleri (sıralama) ----------
  // Hedeflenen yanılgı: yere göre süratlere göre sıralamak (where ile doğru sırayla aynı olamaz).
  const REL = (v, y) => `if(${y} == 1, abs(${v} - v0), if(${y} == 2, ${v} + v0, sqrt(${v} * ${v} + v0 * v0)))`;
  const SPD = [30, 40, 50, 60, 70, 80, 90, 100];
  add({
    id: "fiz11-bagil-hiz-araclar-siralama", grade: 11, level: 2,
    vars: {
      v0: { values: [40, 50, 60, 70, 80] },
      vK: { values: SPD }, vL: { values: SPD }, vM: { values: SPD },
      yK: { values: [1, 2, 3, 4] }, yL: { values: [1, 2, 3, 4] }, yM: { values: [1, 2, 3, 4] },   // 1 doğu, 2 batı, 3 kuzey, 4 güney
      rK: REL("vK", "yK"), rL: REL("vL", "yL"), rM: REL("vM", "yM"),
      wK: `if(yK == 1, abs(vK - v0), vK + v0)`, wL: `if(yL == 1, abs(vL - v0), vL + v0)`, wM: `if(yM == 1, abs(vM - v0), vM + v0)`,
    },
    where: [
      "vK != vL", "vL != vM", "vK != vM",
      "abs(rK - rL) >= 3", "abs(rL - rM) >= 3", "abs(rK - rM) >= 3",
      "(yK == 1 and vK != v0) or yK != 1", "(yL == 1 and vL != v0) or yL != 1", "(yM == 1 and vM != v0) or yM != 1",
      "yK == 1 or yL == 1 or yM == 1",          // en az biri otobüsle aynı yönde
      "yK >= 3 or yL >= 3 or yM >= 3",          // en az biri otobüse dik
      // yere göre süratlerin sırası doğru sırayla aynı olmasın
      "(rK - rL) * (vK - vL) < 0 or (rL - rM) * (vL - vM) < 0 or (rK - rM) * (vK - vM) < 0",
    ],
    items: { K: "rK", L: "rL", M: "rM" },
    // yanılgı şıkları: yere göre süratlerle sıralamak; dik giden araçta süratleri skaler toplamak (v + v0)
    lures: [{ K: "vK", L: "vL", M: "vM" }, { K: "wK", L: "wL", M: "wM" }],
    symbol: "v",
    text: T(
      "Düz ve geniş bir arazideki yollarda otobüs {v0} km/sa sabit süratle doğuya doğru gidiyor. Aynı anda K, L ve M araçları tablodaki yönlerde ve süratlerle (yere göre) sabit hızla hareket ediyor. Buna göre otobüsteki bir yolcunun ölçtüğü K, L ve M araçlarının süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir?",
      "On roads across a wide, flat area a bus moves east at a constant {v0} km/h. At the same time vehicles K, L and M move with constant velocity in the directions and at the speeds (relative to the ground) given in the table. How are the speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> of K, L and M, as measured by a passenger in the bus, related?",
      "Auf Straßen in einer weiten, flachen Gegend fährt ein Bus mit konstant {v0} km/h nach Osten. Gleichzeitig bewegen sich die Fahrzeuge K, L und M mit konstanter Geschwindigkeit in den Richtungen und mit den Beträgen (relativ zum Boden) aus der Tabelle. Wie verhalten sich die Geschwindigkeitsbeträge v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub> von K, L und M, die ein Fahrgast im Bus misst?",
    ),
    figure: relFig({ tr: "Araç", en: "Vehicle", de: "Fahrzeug" }),
    // Kurgular: farklı yönlerde giden cisimlerin hareketli bir gözlemciye göre süratleri; feribot–tekneler, zeplin–dronlar, kar motosikletleri, ralli kamera aracı.
    scenarios: [
      {}, // 1: otobüs ve araçlar (ana şablon)
      { // 2: açık denizde feribot ve tekneler
        text: T(
          "Açık denizde bir feribot {v0} km/sa sabit süratle doğuya doğru gidiyor. Aynı anda K, L ve M tekneleri tablodaki yönlerde ve süratlerle (suya göre, akıntı yok) sabit hızla ilerliyor. Buna göre feribottaki bir yolcunun ölçtüğü K, L ve M teknelerinin süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir?",
          "On the open sea a ferry moves east at a constant {v0} km/h. At the same time boats K, L and M move with constant velocity in the directions and at the speeds given in the table (relative to the water, no current). How are the speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> of the boats, as measured by a passenger on the ferry, related?",
          "Auf offener See fährt eine Fähre mit konstant {v0} km/h nach Osten. Gleichzeitig bewegen sich die Boote K, L und M mit konstanter Geschwindigkeit in den Richtungen und mit den Beträgen aus der Tabelle (relativ zum Wasser, keine Strömung). Wie verhalten sich die Beträge v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub>, die ein Fahrgast auf der Fähre misst?"),
        figure: relFig({ tr: "Tekne", en: "Boat", de: "Boot" }),
        steps: relSteps(T("Feribottaki yolcuya", "a passenger on the ferry", "zu einem Fahrgast auf der Fähre"), T("feribot", "the ferry", "Die Fähre")),
      },
      { // 3: rüzgârsız havada zeplin ve dronlar
        text: T(
          "Rüzgârsız bir havada bir zeplin {v0} km/sa sabit süratle doğuya doğru uçuyor. Aynı yükseklikte K, L ve M dronları tablodaki yönlerde ve süratlerle (yere göre) yatay olarak sabit hızla uçuyor. Buna göre zeplindeki bir kameranın ölçtüğü K, L ve M dronlarının süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir?",
          "In still air an airship flies east at a constant {v0} km/h. At the same altitude drones K, L and M fly horizontally with constant velocity in the directions and at the speeds (relative to the ground) given in the table. How are the speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> of the drones, as measured by a camera on the airship, related?",
          "In ruhiger Luft fliegt ein Luftschiff mit konstant {v0} km/h nach Osten. In gleicher Höhe fliegen die Drohnen K, L und M waagerecht mit konstanter Geschwindigkeit in den Richtungen und mit den Beträgen (relativ zum Boden) aus der Tabelle. Wie verhalten sich die Beträge v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub>, die eine Kamera am Luftschiff misst?"),
        figure: relFig({ tr: "Dron", en: "Drone", de: "Drohne" }),
        steps: relSteps(T("Zeplindeki kameraya", "the camera on the airship", "zur Kamera am Luftschiff"), T("zeplin", "the airship", "Das Luftschiff")),
      },
      { // 4: donmuş gölde kar motosikletleri
        text: T(
          "Donmuş geniş bir gölün üzerinde bir kar motosikleti {v0} km/sa sabit süratle doğuya doğru gidiyor. Aynı anda K, L ve M kar motosikletleri tablodaki yönlerde ve süratlerle (yere göre) sabit hızla hareket ediyor. Buna göre ilk kar motosikletinin sürücüsünün ölçtüğü K, L ve M'nin süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir?",
          "On a wide frozen lake a snowmobile moves east at a constant {v0} km/h. At the same time snowmobiles K, L and M move with constant velocity in the directions and at the speeds (relative to the ground) given in the table. How are the speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> of K, L and M, as measured by the rider of the first snowmobile, related?",
          "Auf einem weiten zugefrorenen See fährt ein Schneemobil mit konstant {v0} km/h nach Osten. Gleichzeitig bewegen sich die Schneemobile K, L und M mit konstanter Geschwindigkeit in den Richtungen und mit den Beträgen (relativ zum Boden) aus der Tabelle. Wie verhalten sich die Beträge v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub>, die die Fahrerin des ersten Schneemobils misst?"),
        figure: relFig({ tr: "Kar motosikleti", en: "Snowmobile", de: "Schneemobil" }),
        steps: relSteps(T("İlk kar motosikletinin sürücüsüne", "the rider of the first snowmobile", "zur Fahrerin des ersten Schneemobils"), T("ilk kar motosikleti", "the first snowmobile", "Das erste Schneemobil")),
      },
      { // 5: çöl rallisinde kamera aracı
        text: T(
          "Düz bir çöl ovasında çekim yapan bir kamera aracı {v0} km/sa sabit süratle doğuya doğru gidiyor. Aynı anda K, L ve M ralli araçları tablodaki yönlerde ve süratlerle (yere göre) sabit hızla ilerliyor. Buna göre kamera aracından görülen K, L ve M araçlarının süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir?",
          "On a flat desert plain a camera car moves east at a constant {v0} km/h while filming. At the same time rally cars K, L and M move with constant velocity in the directions and at the speeds (relative to the ground) given in the table. How are the speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> of K, L and M, as seen from the camera car, related?",
          "Auf einer flachen Wüstenebene fährt ein Kamerawagen beim Filmen mit konstant {v0} km/h nach Osten. Gleichzeitig fahren die Rallyeautos K, L und M mit konstanter Geschwindigkeit in den Richtungen und mit den Beträgen (relativ zum Boden) aus der Tabelle. Wie verhalten sich die Beträge v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub>, vom Kamerawagen aus gesehen?"),
        figure: relFig({ tr: "Ralli aracı", en: "Rally car", de: "Rallyeauto" }),
        steps: relSteps(T("Kamera aracına", "the camera car", "zum Kamerawagen"), T("kamera aracı", "the camera car", "Der Kamerawagen")),
      },
    ],
  });
  function relSteps(rel, obs) {
    return {
      tr: [`${rel.tr} göre hız: v<sub>bağıl</sub> = v<sub>cisim</sub> − v<sub>gözlemci</sub>; ${obs.tr} {v0} km/sa ile doğuya gidiyor.`, "Doğuya giden: |v − {v0}|; batıya giden: v + {v0}; kuzeye ya da güneye giden (dik): √(v² + {v0}²).", "v<sub>K</sub> ≈ {rK:1}, v<sub>L</sub> ≈ {rL:1}, v<sub>M</sub> ≈ {rM:1} km/sa; büyükten küçüğe sıralanır (yere göre süratlere göre sıralamak yanlıştır)."],
      en: [`Velocity relative to ${rel.en}: v<sub>rel</sub> = v<sub>object</sub> − v<sub>observer</sub>; ${obs.en} moves east at {v0} km/h.`, "Moving east: |v − {v0}|; moving west: v + {v0}; moving north or south (perpendicular): √(v² + {v0}²).", "v<sub>K</sub> ≈ {rK:1}, v<sub>L</sub> ≈ {rL:1}, v<sub>M</sub> ≈ {rM:1} km/h; order them from largest to smallest (ordering by ground speeds is wrong)."],
      de: [`Geschwindigkeit relativ ${rel.de}: v<sub>rel</sub> = v<sub>Körper</sub> − v<sub>Beobachter</sub>; ${obs.de} bewegt sich mit {v0} km/h nach Osten.`, "Nach Osten: |v − {v0}|; nach Westen: v + {v0}; nach Norden oder Süden (senkrecht): √(v² + {v0}²).", "v<sub>K</sub> ≈ {rK:1}, v<sub>L</sub> ≈ {rL:1}, v<sub>M</sub> ≈ {rM:1} km/h; vom größten zum kleinsten ordnen (nach Geschwindigkeiten über Grund zu ordnen ist falsch)."],
    };
  }
  function relFig(head) { return (v, f) => {
      const s = f.svg(330, 112);
      const dir = (y) => f.t([null,
        { tr: "doğu", en: "east", de: "Osten" }, { tr: "batı", en: "west", de: "Westen" },
        { tr: "kuzey", en: "north", de: "Norden" }, { tr: "güney", en: "south", de: "Süden" }][y]);
      s.add(f.table(10, 8, [150, 50, 50, 50], 32, [
        [f.t(head), "K", "L", "M"],
        [f.t({ tr: "Hareket yönü", en: "Direction", de: "Richtung" }), dir(v.yK), dir(v.yL), dir(v.yM)],
        [f.t({ tr: "Sürat (km/sa)", en: "Speed (km/h)", de: "Betrag (km/h)" }), f.n(v.vK), f.n(v.vL), f.n(v.vM)],
      ]));
      return s;
    }; }

  // ---------- 5) Yazılı: iki iple asılı lamba, üç kuvvetin dengesi (MEB yazılı biçimi, kısmi puanlı) ----------
  // [yatay uzaklık a, düşey uzaklık b, eğik ip boyu c] cm; a² + b² = c²
  const GEO = [
    [30, 40, 50], [40, 30, 50], [36, 48, 60], [48, 36, 60], [45, 60, 75], [60, 45, 75], [60, 80, 100], [80, 60, 100],
    [50, 120, 130], [40, 75, 85], [75, 40, 85], [20, 48, 52], [32, 60, 68], [60, 32, 68], [40, 42, 58], [42, 40, 58],
  ];
  QB.add({
    id: "yazili-vektor-lamba-uc-kuvvet",
    subject: "fizik", topic: "vektor", grade: 11, level: 3,
    outcome: "FİZ.12.1.2",
    vars: {
      q: { min: 1, max: GEO.length },
      a: pickCol("q", GEO, 0), b: pickCol("q", GEO, 1), c: pickCol("q", GEO, 2),
      W: { values: [12, 15, 18, 20, 24, 30, 36, 40, 45, 48, 50, 60, 72, 80, 90, 96, 100, 120] },
      T1: "W * c / b",                        // eğik ip
      T2: "W * a / b",                        // yatay ip
      u: { values: [0, 1] },                  // 1: lamba daha aşağıda (b büyür), 0: daha yukarıda
      b2: "b * if(u, 1.5, 0.5)",
      T1n: "W * sqrt(a * a + b2 * b2) / b2",
      who: { values: [0, 1] },                // c maddesinde sorulan ip: 1 eğik, 0 yatay
    },
    where: ["T1 * 10 == round(T1 * 10)", "T2 * 10 == round(T2 * 10)", "T1 <= 300"],
    text: T(
      "Bir kafenin bahçesinde ağırlığı {W} N olan bir süs lambası iki iple asılıdır. Eğik ip tavandaki O noktasına, diğer ip ise yatay olacak biçimde düşey bir duvara bağlıdır. Lamba, O noktasından yatayda a = {a} cm, düşeyde b = {b} cm uzaklıkta dengededir (şekil). İplerin kütlesi önemsizdir. Buna göre aşağıdaki soruları cevaplayınız.",
      "In a café garden a decorative lamp of weight {W} N hangs from two strings. The slanted string is tied to point O on the ceiling, the other string is tied horizontally to a vertical wall. The lamp is in equilibrium at a horizontal distance a = {a} cm and a vertical distance b = {b} cm from O (see figure). The strings have negligible mass. Answer the following questions.",
      "In einem Cafégarten hängt eine Zierlampe mit der Gewichtskraft {W} N an zwei Schnüren. Die schräge Schnur ist am Punkt O an der Decke befestigt, die andere waagerecht an einer senkrechten Wand. Die Lampe ist im Gleichgewicht, waagerecht a = {a} cm und senkrecht b = {b} cm von O entfernt (siehe Abbildung). Die Schnüre sind masselos. Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => asiliFig(v, f),
    parts: [
      {
        kind: "number", points: 3, unit: "N", answer: "T1", decimals: 1,
        text: T("Eğik ipteki gerilme kuvveti kaç N'dir?",
          "What is the tension in the slanted string, in N?",
          "Wie groß ist die Kraft in der schrägen Schnur in N?"),
        partial: [{ points: 1, text: T("Eğik ipin boyunu Pisagor bağıntısıyla bulur ve gerilmeyi yatay ve düşey bileşenlere ayırır.",
          "Finds the length of the slanted string with Pythagoras and resolves its tension into horizontal and vertical components.",
          "Bestimmt die Länge der schrägen Schnur mit dem Satz des Pythagoras und zerlegt die Kraft in waagerechte und senkrechte Komponenten.") },
        { points: 1, text: T("Düşey denge koşulunu yazar: T<sub>1</sub> · b / ℓ = G.",
          "Writes the vertical equilibrium condition: T<sub>1</sub> · b / ℓ = W.",
          "Schreibt die senkrechte Gleichgewichtsbedingung: T<sub>1</sub> · b / ℓ = G.") }],
        solution: T("Eğik ipin boyu: ℓ = √({a}² + {b}²) = {c} cm. Düşey bileşen ağırlığı dengeler: T<sub>1</sub> · {b}/{c} = {W} → T<sub>1</sub> = {W} · {c} / {b} = {T1:1} N.",
          "Length of the slanted string: ℓ = √({a}² + {b}²) = {c} cm. Its vertical component balances the weight: T<sub>1</sub> · {b}/{c} = {W} → T<sub>1</sub> = {W} · {c} / {b} = {T1:1} N.",
          "Länge der schrägen Schnur: ℓ = √({a}² + {b}²) = {c} cm. Die senkrechte Komponente hält der Gewichtskraft das Gleichgewicht: T<sub>1</sub> · {b}/{c} = {W} → T<sub>1</sub> = {W} · {c} / {b} = {T1:1} N."),
      },
      {
        kind: "number", points: 3, unit: "N", answer: "T2", decimals: 1,
        text: T("Yatay ipteki gerilme kuvveti kaç N'dir?",
          "What is the tension in the horizontal string, in N?",
          "Wie groß ist die Kraft in der waagerechten Schnur in N?"),
        partial: [{ points: 1, text: T("Yatay denge koşulunu yazar: T<sub>2</sub> = T<sub>1</sub> · a / ℓ.",
          "Writes the horizontal equilibrium condition: T<sub>2</sub> = T<sub>1</sub> · a / ℓ.",
          "Schreibt die waagerechte Gleichgewichtsbedingung: T<sub>2</sub> = T<sub>1</sub> · a / ℓ.") }],
        solution: T("Yatay bileşenler birbirini dengeler: T<sub>2</sub> = T<sub>1</sub> · {a}/{c} = {T1:1} · {a}/{c} = {T2:1} N. (Kısaca T<sub>2</sub> = G · a / b = {W} · {a}/{b}.)",
          "The horizontal components balance: T<sub>2</sub> = T<sub>1</sub> · {a}/{c} = {T1:1} · {a}/{c} = {T2:1} N. (In short T<sub>2</sub> = W · a / b = {W} · {a}/{b}.)",
          "Die waagerechten Komponenten heben sich auf: T<sub>2</sub> = T<sub>1</sub> · {a}/{c} = {T1:1} · {a}/{c} = {T2:1} N. (Kurz: T<sub>2</sub> = G · a / b = {W} · {a}/{b}.)"),
      },
      {
        kind: "select", points: 2,
        text: T("Lambanın O noktasına yatay uzaklığı a değişmeden, eğik ip {if:u|daha uzun|daha kısa} bir iple değiştiriliyor ve yatay ip duvarda {if:u|aşağı|yukarı} kaydırılarak yine yatay tutuluyor; lamba bu kez O noktasından düşeyde {=b2} cm uzakta dengede kalıyor. Buna göre {if:who|eğik|yatay} ipteki gerilme kuvveti nasıl değişir?",
          "Keeping the horizontal distance a from O unchanged, the slanted string is replaced by a {if:u|longer|shorter} one and the horizontal string is moved {if:u|down|up} the wall so that it stays horizontal; the lamp is now in equilibrium {=b2} cm below O. How does the tension in the {if:who|slanted|horizontal} string change?",
          "Bei unverändertem waagerechtem Abstand a zu O wird die schräge Schnur durch eine {if:u|längere|kürzere} ersetzt und die waagerechte Schnur an der Wand nach {if:u|unten|oben} verschoben, sodass sie waagerecht bleibt; die Lampe hängt jetzt {=b2} cm unterhalb von O im Gleichgewicht. Wie ändert sich die Kraft in der {if:who|schrägen|waagerechten} Schnur?"),
        change: { before: "if(who, T1, T2)", after: "if(who, T1n, W * a / b2)" },
        solution: T("Düşey uzaklık {if:u|arttığında|azaldığında} eğik ip düşeye {if:u|yaklaşır|uzaklaşır}. T<sub>2</sub> = G · a / b ve T<sub>1</sub> = G · ℓ / b = G · √(a² + b²) / b oranları b {if:u|büyüdükçe küçülür|küçüldükçe büyür}: yeni değerler T<sub>1</sub> ≈ {=T1n:1} N, T<sub>2</sub> = {=W*a/b2:1} N.",
          "When the vertical distance {if:u|increases|decreases}, the slanted string comes {if:u|closer to|further from} the vertical. T<sub>2</sub> = W · a / b and T<sub>1</sub> = W · √(a² + b²) / b {if:u|decrease as b grows|increase as b shrinks}: new values T<sub>1</sub> ≈ {=T1n:1} N, T<sub>2</sub> = {=W*a/b2:1} N.",
          "Wenn der senkrechte Abstand {if:u|größer|kleiner} wird, kommt die schräge Schnur der Senkrechten {if:u|näher|weniger nahe}. T<sub>2</sub> = G · a / b und T<sub>1</sub> = G · √(a² + b²) / b werden {if:u|kleiner, wenn b wächst|größer, wenn b schrumpft}: neue Werte T<sub>1</sub> ≈ {=T1n:1} N, T<sub>2</sub> = {=W*a/b2:1} N."),
      },
      {
        kind: "text",
        text: T("Eğik ipteki gerilme kuvvetinin lambanın ağırlığından neden büyük olduğunu ve yatay ip kesilirse lambanın bu konumda neden dengede kalamayacağını kuvvetleri bileşenlerine ayırarak açıklayınız.",
          "Explain, by resolving the forces into components, why the tension in the slanted string is larger than the weight of the lamp and why the lamp cannot stay in this position if the horizontal string is cut.",
          "Erkläre durch Zerlegen der Kräfte in Komponenten, warum die Kraft in der schrägen Schnur größer als die Gewichtskraft der Lampe ist und warum die Lampe in dieser Lage nicht im Gleichgewicht bleiben kann, wenn die waagerechte Schnur durchtrennt wird."),
        model: T("Lambaya üç kuvvet etki eder: ağırlık (düşey, aşağı), yatay ipin kuvveti (yatay, duvara doğru) ve eğik ipin kuvveti. Dengede her doğrultudaki bileşenlerin toplamı sıfırdır. Ağırlığı yalnız eğik ipin düşey bileşeni dengeleyebilir; bu bileşen gerilmenin b/ℓ = {b}/{c} katıdır ve 1'den küçük bir oranla çarpıldığı için gerilmenin kendisi ağırlıktan büyük olmalıdır ({T1:1} N &gt; {W} N). Eğik ipin bir de yatay bileşeni ({T2:1} N) vardır; bunu dengeleyen tek kuvvet yatay ipin kuvvetidir. Yatay ip kesilirse bu bileşen dengelenmez, net kuvvet sıfır olmaz ve lamba O noktasının altına doğru salınır.",
          "Three forces act on the lamp: its weight (vertically down), the pull of the horizontal string (horizontal, towards the wall) and the pull of the slanted string. In equilibrium the components in each direction add up to zero. Only the vertical component of the slanted string can balance the weight; this component is b/ℓ = {b}/{c} times the tension, and since that factor is smaller than 1 the tension itself must be larger than the weight ({T1:1} N &gt; {W} N). The slanted string also has a horizontal component ({T2:1} N), and the only force balancing it is the pull of the horizontal string. If the horizontal string is cut, this component is unbalanced, the net force is not zero and the lamp swings towards the point below O.",
          "Auf die Lampe wirken drei Kräfte: die Gewichtskraft (senkrecht nach unten), die Kraft der waagerechten Schnur (waagerecht zur Wand) und die Kraft der schrägen Schnur. Im Gleichgewicht ist die Summe der Komponenten in jeder Richtung null. Nur die senkrechte Komponente der schrägen Schnur kann die Gewichtskraft ausgleichen; sie ist das b/ℓ = {b}/{c}-Fache der Schnurkraft, und da dieser Faktor kleiner als 1 ist, muss die Schnurkraft selbst größer als die Gewichtskraft sein ({T1:1} N &gt; {W} N). Die schräge Schnur hat außerdem eine waagerechte Komponente ({T2:1} N), die nur von der waagerechten Schnur ausgeglichen wird. Wird diese durchtrennt, bleibt die Komponente unausgeglichen, die resultierende Kraft ist nicht null und die Lampe schwingt zur Stelle unterhalb von O."),
        rubric: [
          { points: 1, text: T("Lambaya etki eden üç kuvveti doğru belirtir ve dengede bileşenlerin toplamının sıfır olduğunu yazar.",
            "Names the three forces on the lamp correctly and states that in equilibrium the components add up to zero.",
            "Nennt die drei Kräfte auf die Lampe richtig und gibt an, dass im Gleichgewicht die Komponenten zusammen null ergeben.") },
          { points: 1, text: T("Ağırlığı yalnız eğik ipin düşey bileşeninin dengelediğini, bu bileşen gerilmeden küçük olduğu için gerilmenin ağırlıktan büyük olduğunu açıklar.",
            "Explains that only the vertical component of the slanted string balances the weight, and since this component is smaller than the tension, the tension is larger than the weight.",
            "Erklärt, dass nur die senkrechte Komponente der schrägen Schnur die Gewichtskraft ausgleicht und die Schnurkraft daher größer als die Gewichtskraft ist.") },
          { points: 1, text: T("Yatay ip kesilince eğik ipin yatay bileşeninin dengelenmediğini, net kuvvetin sıfır olmadığını belirtir.",
            "States that after the horizontal string is cut, the horizontal component of the slanted string is unbalanced and the net force is not zero.",
            "Gibt an, dass nach dem Durchtrennen die waagerechte Komponente der schrägen Schnur unausgeglichen und die resultierende Kraft nicht null ist.") },
        ],
      },
    ],
    // Kurgular: iki iple dengede asılı cisim (eğik ip + yatay ip); süs lambası, kavşaktaki trafik lambası, balkondaki kuş yemliği, dükkân tabelası, sundurmadaki saksı.
    scenarios: [
      {}, // 1: kafe bahçesindeki süs lambası (ana şablon)
      asiliKurgu(
        { sekil: "trafik", ad: { tr: "trafik lambası", en: "traffic light", de: "Ampel" }, tr: { n: "trafik lambası", g: "trafik lambasının", d: "trafik lambasına" }, en: "traffic light", de: { nom: "die Ampel", akk: "die Ampel", gen: "der Ampel" } },
        T("Bir kavşakta ağırlığı {W} N olan bir trafik lambası iki çelik halatla asılıdır. Eğik halat, yol kenarındaki direğin yatay kolunun altındaki O noktasına; diğer halat ise yatay olacak biçimde bir binanın düşey duvarına bağlıdır. Lamba, O noktasından yatayda a = {a} cm, düşeyde b = {b} cm uzaklıkta dengededir (şekil). Halatların kütlesi önemsizdir ve sorularda \"ip\" diye anılmaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
          "At a junction a traffic light of weight {W} N hangs from two steel cables. The slanted cable is tied to point O under the horizontal arm of a roadside pole; the other cable is tied horizontally to the vertical wall of a building. The light is in equilibrium at a horizontal distance a = {a} cm and a vertical distance b = {b} cm from O (see figure). The cables have negligible mass and are called \"strings\" in the questions. Answer the following questions.",
          "An einer Kreuzung hängt eine Ampel mit der Gewichtskraft {W} N an zwei Stahlseilen. Das schräge Seil ist am Punkt O unter dem waagerechten Ausleger eines Masts befestigt, das andere waagerecht an der senkrechten Wand eines Gebäudes. Die Ampel ist im Gleichgewicht, waagerecht a = {a} cm und senkrecht b = {b} cm von O entfernt (siehe Abbildung). Die Seile sind masselos und heißen in den Fragen \"Schnüre\". Beantworte die folgenden Fragen.")),
      asiliKurgu(
        { sekil: "yemlik", ad: { tr: "kuş yemliği", en: "bird feeder", de: "Vogelhäuschen" }, tr: { n: "kuş yemliği", g: "kuş yemliğinin", d: "kuş yemliğine" }, en: "bird feeder", de: { nom: "das Vogelhäuschen", akk: "das Vogelhäuschen", gen: "des Vogelhäuschens" } },
        T("Bir balkonda ağırlığı {W} N olan bir kuş yemliği iki iple asılıdır. Eğik ip balkon tavanındaki O kancasına, diğer ip ise yatay olacak biçimde balkonun düşey duvarına bağlıdır. Yemlik, O noktasından yatayda a = {a} cm, düşeyde b = {b} cm uzaklıkta dengededir (şekil). İplerin kütlesi önemsizdir. Buna göre aşağıdaki soruları cevaplayınız.",
          "On a balcony a bird feeder of weight {W} N hangs from two strings. The slanted string is tied to hook O in the balcony ceiling, the other string is tied horizontally to the vertical wall of the balcony. The feeder is in equilibrium at a horizontal distance a = {a} cm and a vertical distance b = {b} cm from O (see figure). The strings have negligible mass. Answer the following questions.",
          "Auf einem Balkon hängt ein Vogelhäuschen mit der Gewichtskraft {W} N an zwei Schnüren. Die schräge Schnur ist am Haken O in der Balkondecke befestigt, die andere waagerecht an der senkrechten Balkonwand. Das Häuschen ist im Gleichgewicht, waagerecht a = {a} cm und senkrecht b = {b} cm von O entfernt (siehe Abbildung). Die Schnüre sind masselos. Beantworte die folgenden Fragen.")),
      asiliKurgu(
        { sekil: "tabela", ad: { tr: "tabela", en: "sign", de: "Schild" }, tr: { n: "tabela", g: "tabelanın", d: "tabelaya" }, en: "sign", de: { nom: "das Schild", akk: "das Schild", gen: "des Schilds" } },
        T("Bir dükkânın girişinde ağırlığı {W} N olan bir tabela iki zincirle asılıdır. Eğik zincir saçağın altındaki O noktasına, diğer zincir ise yatay olacak biçimde yan binanın düşey duvarına bağlıdır. Tabela, O noktasından yatayda a = {a} cm, düşeyde b = {b} cm uzaklıkta dengededir (şekil). Zincirlerin kütlesi önemsizdir ve sorularda \"ip\" diye anılmaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
          "At a shop entrance a sign of weight {W} N hangs from two chains. The slanted chain is fixed to point O under the eaves, the other chain is fixed horizontally to the vertical wall of the neighbouring building. The sign is in equilibrium at a horizontal distance a = {a} cm and a vertical distance b = {b} cm from O (see figure). The chains have negligible mass and are called \"strings\" in the questions. Answer the following questions.",
          "Am Eingang eines Ladens hängt ein Schild mit der Gewichtskraft {W} N an zwei Ketten. Die schräge Kette ist am Punkt O unter dem Vordach befestigt, die andere waagerecht an der senkrechten Wand des Nachbarhauses. Das Schild ist im Gleichgewicht, waagerecht a = {a} cm und senkrecht b = {b} cm von O entfernt (siehe Abbildung). Die Ketten sind masselos und heißen in den Fragen \"Schnüre\". Beantworte die folgenden Fragen.")),
      asiliKurgu(
        { sekil: "saksi", ad: { tr: "saksı", en: "flowerpot", de: "Blumentopf" }, tr: { n: "saksı", g: "saksının", d: "saksıya" }, en: "flowerpot", de: { nom: "der Blumentopf", akk: "den Blumentopf", gen: "des Blumentopfs" } },
        T("Bir evin sundurmasında ağırlığı {W} N olan asma bir saksı iki iple asılıdır. Eğik ip sundurma kirişindeki O noktasına, diğer ip ise yatay olacak biçimde evin düşey duvarına bağlıdır. Saksı, O noktasından yatayda a = {a} cm, düşeyde b = {b} cm uzaklıkta dengededir (şekil). İplerin kütlesi önemsizdir. Buna göre aşağıdaki soruları cevaplayınız.",
          "On the porch of a house a hanging flowerpot of weight {W} N is held by two strings. The slanted string is tied to point O on the porch beam, the other string is tied horizontally to the vertical wall of the house. The pot is in equilibrium at a horizontal distance a = {a} cm and a vertical distance b = {b} cm from O (see figure). The strings have negligible mass. Answer the following questions.",
          "Auf der Veranda eines Hauses hängt ein Blumentopf mit der Gewichtskraft {W} N an zwei Schnüren. Die schräge Schnur ist am Punkt O am Verandabalken befestigt, die andere waagerecht an der senkrechten Hauswand. Der Topf ist im Gleichgewicht, waagerecht a = {a} cm und senkrecht b = {b} cm von O entfernt (siehe Abbildung). Die Schnüre sind masselos. Beantworte die folgenden Fragen.")),
    ],
  });

  // Asılı cisim şekli; o: kurguya özel nesne (sekil + ad). Ana şablonda o yok (aynı çizim).
  function nesneCiz(f, px, py, o) {
    if (!o) return f.rect(px - 11, py + 8, 22, 18, "obj", 4);
    const ad = f.text(px - (o.sekil === "tabela" ? 28 : 18), py + 18, f.t(o.ad), { cls: "mut", size: 11, a: "end" });
    if (o.sekil === "trafik") return f.rect(px - 7, py + 8, 14, 34, "obj", 3) + f.circle(px, py + 15, 3, "dot") + f.circle(px, py + 25, 3, "thin") + f.circle(px, py + 35, 3, "thin") + ad;
    if (o.sekil === "yemlik") return f.poly([[px - 14, py + 18], [px, py + 6], [px + 14, py + 18]], "obj") + f.rect(px - 10, py + 18, 20, 12, "obj", 2) + ad;
    if (o.sekil === "tabela") return f.rect(px - 22, py + 8, 44, 16, "obj", 2) + f.text(px, py + 16, "—", { cls: "mut", size: 10 }) + ad;
    return f.poly([[px - 12, py + 8], [px + 12, py + 8], [px + 8, py + 28], [px - 8, py + 28]], "obj") + ad;
  }
  function asiliFig(v, f, o) {
      const sc = Math.min(150 / v.a, 105 / v.b);
      const ox = 100, oy = 24, px = ox + v.a * sc, py = oy + v.b * sc, wx = px + 60;
      const s = f.svg(Math.max(330, wx + 40), py + 62);
      let hatch = f.line(20, oy, wx, oy);
      for (let x = 26; x <= wx; x += 10) hatch += f.line(x, oy - 1, x - 7, oy - 8, "thin");
      let wall = f.line(wx, oy, wx, py + 40);
      for (let y = oy + 6; y <= py + 40; y += 10) wall += f.line(wx + 1, y, wx + 8, y - 7, "thin");
      s.add(
        hatch, wall,
        f.dot(ox, oy, 3), f.text(ox - 10, oy + 10, "O", { cls: "b" }),
        f.line(ox, oy, px, py), f.line(px, py, wx, py),
        f.line(px, py, px, py + 8), nesneCiz(f, px, py, o),
        f.dashed(ox, oy, ox, py), f.dashed(ox, py, px, py),
        f.dimH(ox, px, py + 40, "a = " + f.$("a") + " cm", true),
        f.dimV(ox - 22, oy, py, "b = " + f.$("b") + " cm", true),
      );
      return s;
  }

  // Asılı cisim kurgusu: metin + nesne adına göre c ve d maddelerinin metinleri (geri kalanı ana şablondan)
  function asiliKurgu(o, text) {
    const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    return {
      text,
      figure: (v, f) => asiliFig(v, f, o),
      parts: [{}, {}, {
        text: T(`${cap(o.tr.g)} O noktasına yatay uzaklığı a değişmeden, eğik ip {if:u|daha uzun|daha kısa} bir iple değiştiriliyor ve yatay ip duvarda {if:u|aşağı|yukarı} kaydırılarak yine yatay tutuluyor; ${o.tr.n} bu kez O noktasından düşeyde {=b2} cm uzakta dengede kalıyor. Buna göre {if:who|eğik|yatay} ipteki gerilme kuvveti nasıl değişir?`,
          `Keeping the ${o.en}'s horizontal distance a from O unchanged, the slanted string is replaced by a {if:u|longer|shorter} one and the horizontal string is moved {if:u|down|up} the wall so that it stays horizontal; the ${o.en} is now in equilibrium {=b2} cm below O. How does the tension in the {if:who|slanted|horizontal} string change?`,
          `Bei unverändertem waagerechtem Abstand a zu O wird die schräge Schnur durch eine {if:u|längere|kürzere} ersetzt und die waagerechte Schnur an der Wand nach {if:u|unten|oben} verschoben, sodass sie waagerecht bleibt; ${o.de.nom} hängt jetzt {=b2} cm unterhalb von O im Gleichgewicht. Wie ändert sich die Kraft in der {if:who|schrägen|waagerechten} Schnur?`),
      }, {
        text: T(`Eğik ipteki gerilme kuvvetinin ${o.tr.g} ağırlığından neden büyük olduğunu ve yatay ip kesilirse ${o.tr.n} bu konumda neden dengede kalamayacağını kuvvetleri bileşenlerine ayırarak açıklayınız.`,
          `Explain, by resolving the forces into components, why the tension in the slanted string is larger than the weight of the ${o.en} and why the ${o.en} cannot stay in this position if the horizontal string is cut.`,
          `Erkläre durch Zerlegen der Kräfte in Komponenten, warum die Kraft in der schrägen Schnur größer als die Gewichtskraft ${o.de.gen} ist und warum ${o.de.nom} in dieser Lage nicht im Gleichgewicht bleiben kann, wenn die waagerechte Schnur durchtrennt wird.`),
        model: T(`${cap(o.tr.d)} üç kuvvet etki eder: ağırlık (düşey, aşağı), yatay ipin kuvveti (yatay, duvara doğru) ve eğik ipin kuvveti. Dengede her doğrultudaki bileşenlerin toplamı sıfırdır. Ağırlığı yalnız eğik ipin düşey bileşeni dengeleyebilir; bu bileşen gerilmenin b/ℓ = {b}/{c} katıdır ve 1'den küçük bir oranla çarpıldığı için gerilmenin kendisi ağırlıktan büyük olmalıdır ({T1:1} N &gt; {W} N). Eğik ipin yatay bileşenini ({T2:1} N) yalnız yatay ip dengeler; yatay ip kesilirse bu bileşen dengelenmez, net kuvvet sıfır olmaz ve ${o.tr.n} O noktasının altına doğru salınır.`,
          `Three forces act on the ${o.en}: its weight (vertically down), the pull of the horizontal string (towards the wall) and the pull of the slanted string. In equilibrium the components in each direction add up to zero. Only the vertical component of the slanted string can balance the weight; it is b/ℓ = {b}/{c} times the tension, and since that factor is smaller than 1 the tension must be larger than the weight ({T1:1} N &gt; {W} N). Only the horizontal string balances the horizontal component of the slanted string ({T2:1} N); if it is cut, that component is unbalanced, the net force is not zero and the ${o.en} swings towards the point below O.`,
          `Auf ${o.de.akk} wirken drei Kräfte: die Gewichtskraft (senkrecht nach unten), die Kraft der waagerechten Schnur (zur Wand) und die Kraft der schrägen Schnur. Im Gleichgewicht ist die Summe der Komponenten in jeder Richtung null. Nur die senkrechte Komponente der schrägen Schnur kann die Gewichtskraft ausgleichen; sie ist das b/ℓ = {b}/{c}-Fache der Schnurkraft, und da dieser Faktor kleiner als 1 ist, muss die Schnurkraft größer als die Gewichtskraft sein ({T1:1} N &gt; {W} N). Die waagerechte Komponente der schrägen Schnur ({T2:1} N) gleicht nur die waagerechte Schnur aus; wird sie durchtrennt, bleibt diese Komponente unausgeglichen, die resultierende Kraft ist nicht null und ${o.de.nom} schwingt zur Stelle unterhalb von O.`),
        rubric: [
          { points: 1, text: T(`${cap(o.tr.d)} etki eden üç kuvveti doğru belirtir ve dengede bileşenlerin toplamının sıfır olduğunu yazar.`,
            `Names the three forces on the ${o.en} correctly and states that in equilibrium the components add up to zero.`,
            `Nennt die drei Kräfte auf ${o.de.akk} richtig und gibt an, dass im Gleichgewicht die Komponenten zusammen null ergeben.`) },
          { points: 1, text: T("Ağırlığı yalnız eğik ipin düşey bileşeninin dengelediğini, bu bileşen gerilmeden küçük olduğu için gerilmenin ağırlıktan büyük olduğunu açıklar.",
            "Explains that only the vertical component of the slanted string balances the weight, and since this component is smaller than the tension, the tension is larger than the weight.",
            "Erklärt, dass nur die senkrechte Komponente der schrägen Schnur die Gewichtskraft ausgleicht und die Schnurkraft daher größer als die Gewichtskraft ist.") },
          { points: 1, text: T("Yatay ip kesilince eğik ipin yatay bileşeninin dengelenmediğini, net kuvvetin sıfır olmadığını belirtir.",
            "States that after the horizontal string is cut, the horizontal component of the slanted string is unbalanced and the net force is not zero.",
            "Gibt an, dass nach dem Durchtrennen die waagerechte Komponente der schrägen Schnur unausgeglichen und die resultierende Kraft nicht null ist.") },
        ],
      }],
    };
  }

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-vektor-kareli-kuvvet-bileske": {
      tr: [
        "Kuvvetleri kare sayısıyla bileşenlerine ayıralım (sağ ve yukarı pozitif): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}).",
        "{if:p == 1|Üç kuvvet toplanır.|{if:p == 2|M ters çevrilince −M = ({=-Mx}, {=-My}) olur.|L ters çevrilince −L = ({=-Lx}, {=-Ly}) olur.}} Bileşke: R<sub>x</sub> = {rx} kare, R<sub>y</sub> = {ry} kare.",
        "Büyüklük (Pisagor): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=rx*rx} + {=ry*ry}) = √{=rx*rx+ry*ry} = {R} kare.",
        "Bir kare {s} N olduğundan R = {R} · {s} = {F} N. (Sık hatalar: büyüklükleri skaler toplamak ({d1} N), bileşenleri Pisagor yerine toplamak ({d2} N), ölçeği unutmak ({d3}).)",
      ],
      en: [
        "Resolve the forces into components counted in squares (right and up positive): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}).",
        "{if:p == 1|Add the three forces.|{if:p == 2|Reversing M gives −M = ({=-Mx}, {=-My}).|Reversing L gives −L = ({=-Lx}, {=-Ly}).}} Resultant: R<sub>x</sub> = {rx} squares, R<sub>y</sub> = {ry} squares.",
        "Magnitude (Pythagoras): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=rx*rx} + {=ry*ry}) = √{=rx*rx+ry*ry} = {R} squares.",
        "One square is {s} N, so R = {R} · {s} = {F} N. (Common mistakes: adding the magnitudes as numbers ({d1} N), adding the components instead of using Pythagoras ({d2} N), forgetting the scale ({d3}).)",
      ],
      de: [
        "Zerlege die Kräfte in Komponenten in Kästchen (rechts und oben positiv): K = ({Kx}, {Ky}), L = ({Lx}, {Ly}), M = ({Mx}, {My}).",
        "{if:p == 1|Addiere die drei Kräfte.|{if:p == 2|Umkehren von M ergibt −M = ({=-Mx}, {=-My}).|Umkehren von L ergibt −L = ({=-Lx}, {=-Ly}).}} Resultierende: R<sub>x</sub> = {rx} Kästchen, R<sub>y</sub> = {ry} Kästchen.",
        "Betrag (Pythagoras): R = √(R<sub>x</sub>² + R<sub>y</sub>²) = √({=rx*rx} + {=ry*ry}) = √{=rx*rx+ry*ry} = {R} Kästchen.",
        "Ein Kästchen entspricht {s} N, also R = {R} · {s} = {F} N. (Häufige Fehler: die Beträge als Zahlen addieren ({d1} N), die Komponenten addieren statt Pythagoras ({d2} N), den Maßstab vergessen ({d3}).)",
      ],
    },
    "fiz11-bagil-nehir-yol-sure-farki": {
      tr: [
        "Kayığın yere göre hızı = suya göre hızı + akıntı hızı (vektörel). Karşıya geçiş süresi yalnızca kıyıya dik hız bileşenine bağlıdır.",
        "En kısa süre: burun kıyıya dik tutulur, dik bileşen {vk} m/s olur → t<sub>1</sub> = {L} / {vk} = {t1:1} s (kayık bu arada akıntı yönünde sürüklenir).",
        "En kısa yol: yere göre hız kıyıya dik olmalı; kayığın akıntıya karşı bileşeni akıntıyı sıfırlar ({va} m/s). Dik bileşen: v<sub>⊥</sub> = √({vk}² − {va}²) = √{=vk*vk-va*va:2} = {vy} m/s → t<sub>2</sub> = {L} / {vy} = {t2:1} s.",
        "Fark: Δt = t<sub>2</sub> − t<sub>1</sub> = {t2:1} − {t1:1} = {dt:1} s. (Sık hatalar: süratleri skaler çıkarmak ({vk} − {va}); birinci geçişte yere göre sürat √({vk}² + {va}²) ile hesap yapmak.)",
      ],
      en: [
        "Velocity of the boat relative to the ground = velocity relative to the water + current (as vectors). The crossing time depends only on the component perpendicular to the banks.",
        "Shortest time: the bow points straight across, the perpendicular component is {vk} m/s → t<sub>1</sub> = {L} / {vk} = {t1:1} s (meanwhile the boat drifts downstream).",
        "Shortest path: the velocity relative to the ground must be perpendicular to the banks; the boat's upstream component cancels the current ({va} m/s). Perpendicular component: v<sub>⊥</sub> = √({vk}² − {va}²) = √{=vk*vk-va*va:2} = {vy} m/s → t<sub>2</sub> = {L} / {vy} = {t2:1} s.",
        "Difference: Δt = t<sub>2</sub> − t<sub>1</sub> = {t2:1} − {t1:1} = {dt:1} s. (Common mistakes: subtracting the speeds as numbers ({vk} − {va}); using the ground speed √({vk}² + {va}²) for the first crossing.)",
      ],
      de: [
        "Geschwindigkeit des Boots relativ zum Ufer = Geschwindigkeit relativ zum Wasser + Strömung (vektoriell). Die Überfahrtszeit hängt nur von der Komponente senkrecht zum Ufer ab.",
        "Kürzeste Zeit: Der Bug zeigt senkrecht zum Ufer, die senkrechte Komponente ist {vk} m/s → t<sub>1</sub> = {L} / {vk} = {t1:1} s (dabei treibt das Boot stromabwärts).",
        "Kürzester Weg: Die Geschwindigkeit relativ zum Ufer muss senkrecht zum Ufer sein; die stromaufwärts gerichtete Komponente hebt die Strömung ({va} m/s) auf. Senkrechte Komponente: v<sub>⊥</sub> = √({vk}² − {va}²) = √{=vk*vk-va*va:2} = {vy} m/s → t<sub>2</sub> = {L} / {vy} = {t2:1} s.",
        "Differenz: Δt = t<sub>2</sub> − t<sub>1</sub> = {t2:1} − {t1:1} = {dt:1} s. (Häufige Fehler: die Beträge einfach subtrahieren ({vk} − {va}); bei der ersten Fahrt mit der Geschwindigkeit über Grund √({vk}² + {va}²) rechnen.)",
      ],
    },
    "fiz11-bagil-yagmur-semsiye-yargi": {
      tr: [
        "Damlaların gözlemciye göre hızı: v<sub>bağıl</sub> = v<sub>yağmur</sub> − v<sub>gözlemci</sub>. Gözlemcinin hızını ters çevirip yağmurun hızına ekleriz: düşey {vy} m/s (aşağı) ve yatay {vx} m/s ({if:yon == 0|batıya|doğuya}, yani hareketin tersine).",
        "Sapın düşeyle yaptığı açı için tan α = {vx} / {vy}; {if:vx > vy|{vx} &gt; {vy} olduğundan α &gt; 45°|{vx} &lt; {vy} olduğundan α &lt; 45°} → I. yargı {if:t3|doğru|yanlış}.",
        "Damlalar gözlemciye önden ({if:yon == 0|doğudan|batıdan}) eğik gelir; sap bu doğrultuya paralel tutulunca şemsiyenin tepesi hareket yönüne, yani {if:yon == 0|doğuya|batıya} eğilir → II. yargı {if:t2|doğru|yanlış}.",
        "Bu iki bileşen dik olduğundan V = √({vx}² + {vy}²) = {V} m/s; süratleri doğrudan toplamak ya da çıkarmak yanlıştır → III. yargı {if:t1|doğru|yanlış}.",
      ],
      en: [
        "Velocity of the drops relative to the observer: v<sub>rel</sub> = v<sub>rain</sub> − v<sub>observer</sub>. Reverse the observer's velocity and add it to the rain: vertical {vy} m/s (down) and horizontal {vx} m/s ({if:yon == 0|west|east}, i.e. opposite to the motion).",
        "For the angle of the handle with the vertical, tan α = {vx} / {vy}; {if:vx > vy|since {vx} &gt; {vy}, α &gt; 45°|since {vx} &lt; {vy}, α &lt; 45°} → statement I is {if:t3|true|false}.",
        "The drops arrive slanting from the front ({if:yon == 0|from the east|from the west}); with the handle parallel to this direction the top of the umbrella tilts in the direction of motion, i.e. {if:yon == 0|east|west} → statement II is {if:t2|true|false}.",
        "The two components are perpendicular, so V = √({vx}² + {vy}²) = {V} m/s; simply adding or subtracting the speeds is wrong → statement III is {if:t1|true|false}.",
      ],
      de: [
        "Geschwindigkeit der Tropfen relativ zum Beobachter: v<sub>rel</sub> = v<sub>Regen</sub> − v<sub>Beobachter</sub>. Kehre die Geschwindigkeit des Beobachters um und addiere sie zum Regen: senkrecht {vy} m/s (nach unten) und waagerecht {vx} m/s (nach {if:yon == 0|Westen|Osten}, also entgegen der Bewegung).",
        "Für den Winkel des Stocks mit der Senkrechten gilt tan α = {vx} / {vy}; {if:vx > vy|wegen {vx} &gt; {vy} ist α &gt; 45°|wegen {vx} &lt; {vy} ist α &lt; 45°} → Aussage I ist {if:t3|richtig|falsch}.",
        "Die Tropfen kommen schräg von vorn (von {if:yon == 0|Osten|Westen}); hält man den Stock parallel zu dieser Richtung, neigt sich die Schirmspitze in Bewegungsrichtung, also nach {if:yon == 0|Osten|Westen} → Aussage II ist {if:t2|richtig|falsch}.",
        "Die beiden Komponenten stehen senkrecht aufeinander, also V = √({vx}² + {vy}²) = {V} m/s; die Beträge einfach zu addieren oder zu subtrahieren ist falsch → Aussage III ist {if:t1|richtig|falsch}.",
      ],
    },
    "fiz11-bagil-hiz-araclar-siralama": {
      tr: [
        "Otobüsteki yolcuya göre hız: v<sub>bağıl</sub> = v<sub>araç</sub> − v<sub>otobüs</sub>. Doğuyu pozitif alalım; otobüsün hızı {v0} km/sa doğu.",
        "Doğuya giden araç: |v − {v0}|; batıya giden araç: v + {v0}; kuzeye ya da güneye giden araç (otobüse dik): √(v² + {v0}²).",
        "K ({if:yK == 1|doğu|{if:yK == 2|batı|{if:yK == 3|kuzey|güney}}}): v<sub>K</sub> ≈ {rK:1} km/sa; L ({if:yL == 1|doğu|{if:yL == 2|batı|{if:yL == 3|kuzey|güney}}}): v<sub>L</sub> ≈ {rL:1} km/sa; M ({if:yM == 1|doğu|{if:yM == 2|batı|{if:yM == 3|kuzey|güney}}}): v<sub>M</sub> ≈ {rM:1} km/sa.",
        "Bu değerler büyükten küçüğe sıralanır. (Dikkat: yere göre süratlere göre sıralama yanlıştır; aynı yönde giden hızlı bir araç otobüse göre yavaş görünebilir.)",
      ],
      en: [
        "Velocity relative to a passenger in the bus: v<sub>rel</sub> = v<sub>vehicle</sub> − v<sub>bus</sub>. Take east as positive; the bus moves at {v0} km/h east.",
        "Vehicle moving east: |v − {v0}|; moving west: v + {v0}; moving north or south (perpendicular to the bus): √(v² + {v0}²).",
        "K ({if:yK == 1|east|{if:yK == 2|west|{if:yK == 3|north|south}}}): v<sub>K</sub> ≈ {rK:1} km/h; L ({if:yL == 1|east|{if:yL == 2|west|{if:yL == 3|north|south}}}): v<sub>L</sub> ≈ {rL:1} km/h; M ({if:yM == 1|east|{if:yM == 2|west|{if:yM == 3|north|south}}}): v<sub>M</sub> ≈ {rM:1} km/h.",
        "Order these values from largest to smallest. (Careful: ordering by the speeds relative to the ground is wrong; a fast vehicle moving the same way can look slow from the bus.)",
      ],
      de: [
        "Geschwindigkeit relativ zu einem Fahrgast im Bus: v<sub>rel</sub> = v<sub>Fahrzeug</sub> − v<sub>Bus</sub>. Osten sei positiv; der Bus fährt mit {v0} km/h nach Osten.",
        "Fahrzeug nach Osten: |v − {v0}|; nach Westen: v + {v0}; nach Norden oder Süden (senkrecht zum Bus): √(v² + {v0}²).",
        "K ({if:yK == 1|Osten|{if:yK == 2|Westen|{if:yK == 3|Norden|Süden}}}): v<sub>K</sub> ≈ {rK:1} km/h; L ({if:yL == 1|Osten|{if:yL == 2|Westen|{if:yL == 3|Norden|Süden}}}): v<sub>L</sub> ≈ {rL:1} km/h; M ({if:yM == 1|Osten|{if:yM == 2|Westen|{if:yM == 3|Norden|Süden}}}): v<sub>M</sub> ≈ {rM:1} km/h.",
        "Ordne die Werte vom größten zum kleinsten. (Achtung: Die Reihenfolge nach den Geschwindigkeiten über Grund ist falsch; ein schnelles Fahrzeug in derselben Richtung kann vom Bus aus langsam wirken.)",
      ],
    },
  });
  // >>> aile20-vektor BAŞ
  // ---------- aile-20 (#23): 11. sınıf vektör — 3 kolay + 3 zor kalıp ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const D2R = Math.PI / 180;
    const TX = "pick(p, 3, 4, 6, 8, 5, 12, 9, 12)", TY = "pick(p, 4, 3, 8, 6, 12, 5, 12, 9)", TR = "pick(p, 5, 5, 10, 10, 13, 13, 15, 15)"; // x² + y² = R²
    const pusulaOk = (f, s, x, y) => s.add(f.arrow(x, y + 12, x, y - 14, "acc"), f.text(x, y - 24, FC(f, "kuzey", "north", "Nord"), { cls: "mut", size: 10 }));

    // ---------- 1) fiz11-vektor-yol-yer-degistirme-2b (kolay): üç-dört parçalı yolda yer değiştirme büyüklüğü ----------
    const yolFig = (f, legs, unit, ikon) => {
      const s = f.svg(340, 200), pts = [[0, 0]];
      legs.forEach((l) => pts.push([pts[pts.length - 1][0] + l[0], pts[pts.length - 1][1] + l[1]]));
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
      const k = Math.min(230 / Math.max(mxx - mnx, 1e-9), 122 / Math.max(mxy - mny, 1e-9));
      const P = pts.map((p) => [140 + (p[0] - (mnx + mxx) / 2) * k, 92 - (p[1] - (mny + mxy) / 2) * k]);
      const cg = [P.reduce((t, p) => t + p[0], 0) / P.length, P.reduce((t, p) => t + p[1], 0) / P.length];
      s.add(f.dashed(P[0][0], P[0][1], P[P.length - 1][0], P[P.length - 1][1]));
      legs.forEach((l, i) => {
        const [x1, y1] = P[i], [x2, y2] = P[i + 1], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
        let nx = -dy / L, ny = dx / L;
        if ((mx + nx - cg[0]) ** 2 + (my + ny - cg[1]) ** 2 < (mx - nx - cg[0]) ** 2 + (my - ny - cg[1]) ** 2) { nx = -nx; ny = -ny; }
        s.add(f.arrow(x1, y1, x2, y2, "acc"), f.text(mx + nx * 9, my + ny * 9, String(i + 1), { cls: "b", size: 11, halo: true }));
      });
      [0, P.length - 1].forEach((i) => { // A: ilk parçanın tersi yönünde, B: son parçanın devamında
        const p = P[i], q = i === 0 ? P[1] : P[P.length - 2], dx = i === 0 ? p[0] - q[0] : p[0] - q[0], dy = p[1] - q[1], L = Math.hypot(dx, dy) || 1;
        s.add(f.dot(p[0], p[1], 3), f.text(p[0] + dx / L * 13, p[1] + dy / L * 13, i === 0 ? "A" : "B", { cls: "b", halo: true }));
      });
      s.add(f.simgeBuyuk(ikon, 34, 184, 0.55), f.text(200, 187, legs.map((l, i) => (i + 1) + ": " + f.n(Math.abs(l[0] || l[1])) + " " + unit).join("   "), { halo: true }));
      pusulaOk(f, s, 312, 44);
      return s;
    };
    const yv = (extra) => { // önce değer kümeleri, sonra dx/dy/R, sonra türetilenler (değişkenler sırayla hesaplanır)
      const val = {}, der = {};
      Object.keys(extra).forEach((k) => { (typeof extra[k] === "string" ? der : val)[k] = extra[k]; });
      return Object.assign({ p: { values: [1, 2, 3, 4, 5, 6, 7, 8] } }, val, { dx: "s * " + TX, dy: "s * " + TY, R: "s * " + TR }, der);
    };
    const ay = (dxS, dyS, u, ayni) => X((w) => [
      w((ayni ? "Aynı yöndeki parçalar toplanır, zıt yöndekiler çıkarılır. " : "Zıt yönlü parçalar birbirinden çıkarılır. ") + "Doğu–batı yönünde net yer değiştirme " + dxS + " = {dx} " + u + "; kuzey–güney yönünde " + dyS + " = {dy} " + u + ".",
        (ayni ? "Parts in the same direction add, opposite parts subtract. " : "Opposite parts subtract. ") + "Net displacement east–west: " + dxS + " = {dx} " + u + "; north–south: " + dyS + " = {dy} " + u + ".",
        (ayni ? "Gleichgerichtete Teile addieren sich, entgegengesetzte werden subtrahiert. " : "Entgegengesetzte Teile werden subtrahiert. ") + "Netto-Verschiebung Ost–West: " + dxS + " = {dx} " + u + "; Nord–Süd: " + dyS + " = {dy} " + u + "."),
      w("Bileşenler birbirine dik olduğundan yer değiştirme = √({dx}² + {dy}²) = {R} " + u + ". (Alınan yol {L} " + u + "'dir; A ile B arasındaki doğrusal uzaklık yer değiştirmedir.)",
        "The components are perpendicular, so displacement = √({dx}² + {dy}²) = {R} " + u + ". (The distance travelled is {L} " + u + "; the straight-line distance from A to B is the displacement.)",
        "Die Anteile stehen senkrecht aufeinander, also Verschiebung = √({dx}² + {dy}²) = {R} " + u + ". (Der zurückgelegte Weg beträgt {L} " + u + "; der geradlinige Abstand von A nach B ist die Verschiebung.)"),
    ]);
    QB.add({
      id: "fiz11-vektor-yol-yer-degistirme-2b", subject: "fizik", topic: "vektor", grade: 11, level: 1,
      aile: "vektor-yol-2b", outcome: "FİZ.9.2.4", beceri: ["FBAB10"], // Maarif 9: vektörlerin toplanması
      unit: "m", decimals: 0,
      scenarios: [
        { // k1 yürüyüş: kuzey, doğu, güney
          vars: yv({ q: { values: [1, 2] }, s: { values: [10, 20] }, a: "dx", c: "s * q", b: "dy + c", L: "a + b + c" }),
          unit: "m", answer: "R", distractors: ["L", "a + b - c", "a + b", "b - c"],
          figure: (v, f) => yolFig(f, [[0, v.b], [v.a, 0], [0, -v.c]], "m", "person"),
          text: X((w) => w("Bir öğrenci okul bahçesinde A noktasından yürümeye başlıyor: önce {b} m kuzeye, sonra {a} m doğuya, en sonda {c} m güneye yürüyüp B noktasında duruyor (şekil). A ile B arasındaki doğrusal uzaklık kaç m'dir?",
            "A student starts walking at point A in a schoolyard: first {b} m north, then {a} m east, and finally {c} m south, stopping at point B (figure). What is the straight-line distance between A and B, in m?",
            "Eine Schülerin geht auf dem Schulhof von Punkt A los: zuerst {b} m nach Norden, dann {a} m nach Osten und zuletzt {c} m nach Süden, und bleibt in Punkt B stehen (Abbildung). Wie groß ist der geradlinige Abstand zwischen A und B, in m?")),
          steps: ay("{a}", "{b} − {c}", "m", false),
        },
        { // k2 gemi: doğu, kuzey, batı
          vars: yv({ q: { values: [1, 2] }, s: { values: [2, 4] }, a: "dy", c: "s * q", b: "dx + c", L: "a + b + c" }),
          unit: "km", answer: "R", distractors: ["L", "a + b - c", "a + b", "b - c"],
          figure: (v, f) => yolFig(f, [[v.b, 0], [0, v.a], [-v.c, 0]], "km", "boat"),
          text: X((w) => w("Bir yük gemisi limandan (A) çıkıp önce doğuya {b} km, sonra kuzeye {a} km gidiyor; yasak bölge yüzünden batıya {c} km dönüp demirliyor (B) (şekil). Geminin limana kuş uçuşu uzaklığı kaç km'dir?",
            "A cargo ship leaves port (A), sails {b} km east and then {a} km north; because of a restricted zone it turns back {c} km west and anchors (B) (figure). What is the ship's straight-line distance from the port, in km?",
            "Ein Frachtschiff verlässt den Hafen (A), fährt zuerst {b} km nach Osten und dann {a} km nach Norden; wegen eines Sperrgebiets kehrt es {c} km nach Westen um und ankert (B) (Abbildung). Wie groß ist die Luftlinie des Schiffes zum Hafen, in km?")),
          steps: ay("{b} − {c}", "{a}", "km", false),
        },
        { // k3 depo arabası: kuzey, doğu, kuzey
          vars: yv({ p: { values: [1, 2, 3, 4] }, q: { values: [1, 2] }, s: { values: [5, 10] }, a: "dx", c: "s * q", b: "dy - c", L: "a + b + c" }),
          unit: "m", answer: "R", distractors: ["abs(dy - dx)", "dx + dy", "dx", "dy"],
          figure: (v, f) => yolFig(f, [[0, v.b], [v.a, 0], [0, v.c]], "m", "cart"),
          text: X((w) => w("Depodaki otomatik yük arabası A noktasından çıkıp önce kuzeye {b} m, sonra doğuya {a} m gidiyor, yeniden kuzeye {c} m giderek B noktasında duruyor (şekil). A ile B arasındaki doğrusal uzaklık kaç m'dir?",
            "An automated guided cart in a warehouse leaves point A, moves {b} m north, then {a} m east, and then {c} m north again, stopping at point B (figure). What is the straight-line distance between A and B, in m?",
            "Ein fahrerloses Transportfahrzeug im Lager startet in Punkt A, fährt zuerst {b} m nach Norden, dann {a} m nach Osten und anschließend wieder {c} m nach Norden und hält in Punkt B (Abbildung). Wie groß ist der geradlinige Abstand zwischen A und B, in m?")),
          steps: ay("{b} + {c}", "{a}", "m", true),
        },
        { // k4 labirent robotu: doğu, kuzey, batı, kuzey
          vars: yv({ p: { values: [1, 2, 3, 4] }, q: { values: [1, 2] }, s: { values: [10, 20] }, b1: "s * q", a2: "dx", a1: "dx + a2", b2: "dy - b1", L: "a1 + b1 + a2 + b2" }),
          unit: "cm", answer: "R", distractors: ["L", "dx + dy", "a1 + b1", "dy"],
          figure: (v, f) => yolFig(f, [[v.a1, 0], [0, v.b1], [-v.a2, 0], [0, v.b2]], "cm", "robot"),
          text: X((w) => w("Bir labirent robotu A noktasından çıkıp sırasıyla {a1} cm doğuya, {b1} cm kuzeye, {a2} cm batıya ve {b2} cm kuzeye gidip B noktasında duruyor (şekil). Robotun A'ya göre yer değiştirmesinin büyüklüğü kaç cm'dir?",
            "A maze robot leaves point A and moves {a1} cm east, {b1} cm north, {a2} cm west and {b2} cm north in that order, stopping at point B (figure). What is the magnitude of the robot's displacement from A, in cm?",
            "Ein Labyrinth-Roboter startet in Punkt A und fährt nacheinander {a1} cm nach Osten, {b1} cm nach Norden, {a2} cm nach Westen und {b2} cm nach Norden und bleibt in Punkt B stehen (Abbildung). Wie groß ist der Betrag der Verschiebung des Roboters gegenüber A, in cm?")),
          steps: ay("{a1} − {a2}", "{b1} + {b2}", "cm", true),
        },
        { // k5 kurye: kuzey, doğu, güney, doğu
          vars: yv({ p: { values: [1, 2, 3, 4] }, q: { values: [1, 2] }, s: { values: [50, 100] }, b2: "s * q", b1: "dy + b2", a2: "dx / 2", a1: "dx / 2", L: "a1 + b1 + a2 + b2" }),
          unit: "m", answer: "R", distractors: ["L", "dx + dy", "b1 + a1", "dx"],
          figure: (v, f) => yolFig(f, [[0, v.b1], [v.a1, 0], [0, -v.b2], [v.a2, 0]], "m", "bike"),
          text: X((w) => w("Bisikletli bir kurye A noktasından çıkıp {b1} m kuzeye, {a1} m doğuya, {b2} m güneye ve son olarak {a2} m doğuya gidip B adresine ulaşıyor (şekil). Kuryenin A'ya göre yer değiştirmesinin büyüklüğü kaç m'dir?",
            "A cyclist courier leaves point A and rides {b1} m north, {a1} m east, {b2} m south and finally {a2} m east to reach address B (figure). What is the magnitude of the courier's displacement from A, in m?",
            "Ein Fahrradkurier startet in Punkt A und fährt {b1} m nach Norden, {a1} m nach Osten, {b2} m nach Süden und zuletzt {a2} m nach Osten bis zur Adresse B (Abbildung). Wie groß ist der Betrag der Verschiebung des Kuriers gegenüber A, in m?")),
          steps: ay("{a1} + {a2}", "{b1} − {b2}", "m", false),
        },
      ],
    });

    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- 2) fiz11-bagil-hiz-dik-yonler (kolay): birbirine dik hareketlerde bağıl hız ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const pu = (f, s, x, y) => s.add(f.arrow(x, y + 12, x, y - 14, "acc"), f.text(x, y - 24, FC(f, "kuzey", "north", "Nord"), { cls: "mut", size: 10 }));
    const lab = (f, ad, v, u) => ad + " = " + f.n(v) + " " + u;
    // k1: kavşakta K (kuzeye) ve L (doğuya) araçları
    const kavsakFig = (f, vK, vL, u) => {
      const s = f.svg(340, 190), m = Math.max(vK, vL), lK = 78 * vK / m, lL = 96 * vL / m;
      for (const x of [150, 190]) s.add(f.line(x, 8, x, 75, "thin"), f.line(x, 115, x, 182, "thin"));
      for (const y of [75, 115]) s.add(f.line(8, y, 150, y, "thin"), f.line(190, y, 332, y, "thin"));
      s.add(f.rect(160, 142, 20, 32, "obj", 3), f.text(170, 158, "K", { cls: "b", size: 12 }), f.arrow(170, 140, 170, 140 - lK, "acc"), f.text(196, 150, lab(f, "v_K", vK, u), { a: "start", halo: true }));
      s.add(f.rect(24, 85, 32, 20, "obj", 3), f.text(40, 95, "L", { cls: "b", size: 12 }), f.arrow(58, 95, 58 + lL, 95, "acc"), f.text(58 + lL * 0.5, 80, lab(f, "v_L", vL, u), { halo: true }));
      pu(f, s, 306, 44);
      return s;
    };
    // k2: açık denizde iki gemi
    const gemiFig = (f, vK, vL, u) => {
      const s = f.svg(340, 190), m = Math.max(vK, vL), lK = 100 * vK / m, lL = 100 * vL / m;
      s.add(f.simgeBuyuk("boat", 268, 70, 0.9), f.dashed(285, 70, 325, 70), f.arrow(250, 70, 250 - lK, 70, "acc"), f.text(250 - lK / 2, 52, lab(f, "v_K", vK, u), { halo: true }), f.text(268, 94, "K", { cls: "b", halo: true }));
      s.add(f.simgeBuyuk("boat", 90, 150, 0.9), f.dashed(90, 163, 90, 183), f.arrow(90, 134, 90, 134 - lL, "acc"), f.text(98, 134 - lL / 2, lab(f, "v_L", vL, u), { a: "start", halo: true }), f.text(70, 158, "L", { cls: "b", halo: true }));
      pu(f, s, 312, 118);
      return s;
    };
    // k3: yürüyen bant ve enine yürüyen yolcu
    const bantFig = (f, vB, vP, u) => {
      const s = f.svg(340, 190), m = Math.max(vB, vP), lB = 130 * vB / m, lP = 70 * vP / m;
      s.add(f.rect(30, 84, 280, 52, "obj"));
      for (let x = 50; x < 300; x += 40) s.add(f.polyline([[x, 100], [x + 8, 110], [x, 120]], "thin"));
      s.add(f.arrow(40, 70, 40 + lB, 70, "acc"), f.text(40 + lB / 2, 56, lab(f, "v_b", vB, u), { halo: true }));
      s.add(f.simgeBuyuk("person", 170, 118, 0.7), f.arrow(204, 108, 204, 108 - lP, "acc"), f.text(212, 70, lab(f, "v_y", vP, u), { a: "start", halo: true }));
      pu(f, s, 316, 50);
      return s;
    };
    // k4: tren ve düşey yağmur
    const yagmurFig = (f, vT, vY, u) => {
      const s = f.svg(340, 190), m = Math.max(vT, vY), lT = 90 * vT / m, lY = 90 * vY / m;
      s.add(f.line(10, 164, 330, 164, "ln thick"), f.simgeBuyuk("train", 80, 140, 1.1), f.arrow(130, 130, 130 + lT * 0.9, 130, "acc"), f.text(130 + lT * 0.45, 114, lab(f, "v_t", vT, u), { halo: true }));
      for (const x of [215, 255, 295]) s.add(f.arrow(x, 24, x, 24 + lY, "acc"));
      s.add(f.text(255, 24 + lY + 12, lab(f, "v_d", vY, u), { halo: true }));
      return s;
    };
    // k5: nehirde tekne (kıyıdan bakan gözlemci)
    const nehirFig = (f, vB, vA, u) => {
      const s = f.svg(340, 190), m = Math.max(vB, vA), lB = 70 * vB / m, lA = 120 * vA / m;
      s.add(f.line(12, 40, 328, 40, "ln thick"), f.line(12, 160, 328, 160, "ln thick"));
      for (let x = 230; x < 320; x += 50) s.add(f.path(`M ${x} 130 q 6 -5 12 0 q 6 5 12 0`, "thin"));
      s.add(f.simgeBuyuk("boat", 110, 140, 0.8), f.arrow(110, 122, 110, 122 - lB, "acc"), f.text(118, 122 - lB / 2, lab(f, "v_b", vB, u), { a: "start", halo: true }));
      s.add(f.arrow(180, 90, 180 + lA, 90, "acc"), f.text(180 + lA / 2, 106, lab(f, "v_a", vA, u), { halo: true }));
      pu(f, s, 312, 112);
      return s;
    };
    const ad = (kim, u) => X((w) => [
      w("Hızlar birbirine dik olduğundan " + kim[0] + " bileşke (bağıl) hızın büyüklüğü Pisagor ile bulunur: v = √({a}² + {b}²) = {R} " + u + ".",
        "The velocities are perpendicular, so the magnitude of " + kim[1] + " is found with Pythagoras: v = √({a}² + {b}²) = {R} " + u + ".",
        "Die Geschwindigkeiten stehen senkrecht aufeinander, daher folgt der Betrag " + kim[2] + " mit Pythagoras: v = √({a}² + {b}²) = {R} " + u + "."),
      w("Hızları ya da hız farkını doğrudan toplamak/çıkarmak yalnız aynı doğrultuda geçerlidir; burada vektörlerin dik olduğu unutulmamalıdır.",
        "Adding or subtracting the speeds directly is valid only along the same line; here the vectors are perpendicular.",
        "Das direkte Addieren oder Subtrahieren der Beträge gilt nur auf einer Geraden; hier stehen die Vektoren senkrecht."),
    ]);
    const dis = ["a + b", "abs(a - b)", "max(a, b)", "min(a, b)"];
    const tab = (...r) => (i) => "pick(p, " + r.map((x) => x[i]).join(", ") + ")";
    const P4 = tab([3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]);
    QB.add({
      id: "fiz11-bagil-hiz-dik-yonler", subject: "fizik", topic: "vektor", grade: 11, level: 1,
      aile: "vektor-bagil-dik", outcome: "FİZ.9.2.4", beceri: ["FBAB10"],
      unit: "m/s", decimals: 0,
      scenarios: [
        { // k1 kavşak, iki otomobil
          vars: { p: { values: [1, 2, 3, 4] }, s: { values: [2, 3] }, a: "s * " + P4(0), b: "s * " + P4(1), R: "s * " + P4(2) },
          unit: "m/s", answer: "R", distractors: dis, figure: (v, f) => kavsakFig(f, v.a, v.b, "m/s"),
          text: X((w) => w("Bir kavşakta K otomobili kuzeye doğru {a} m/s, L otomobili doğuya doğru {b} m/s sabit süratle gidiyor (şekil). K'nin içindeki sürücüye göre L otomobilinin hızının büyüklüğü kaç m/s'dir?",
            "At an intersection car K drives north at a constant {a} m/s and car L drives east at a constant {b} m/s (figure). What is the magnitude of the velocity of car L relative to the driver in K, in m/s?",
            "An einer Kreuzung fährt Auto K mit konstant {a} m/s nach Norden und Auto L mit konstant {b} m/s nach Osten (Abbildung). Wie groß ist der Betrag der Geschwindigkeit von Auto L relativ zum Fahrer in K, in m/s?")),
          steps: ad(["L'nin K'ye göre", "the velocity of L relative to K", "von L relativ zu K"], "m/s"),
        },
        { // k2 açık denizde iki gemi
          vars: { p: { values: [1, 2, 3, 4] }, s: { values: [2, 3, 4, 5] }, a: "s * " + P4(0), b: "s * " + P4(1), R: "s * " + P4(2) },
          unit: "km/h", answer: "R", distractors: dis, figure: (v, f) => gemiFig(f, v.a, v.b, "km/h"),
          text: X((w) => w("Açık denizde K gemisi batıya doğru {a} km/h, L gemisi kuzeye doğru {b} km/h sabit süratle ilerliyor (şekil). K gemisinin kaptanına göre L gemisinin sürati kaç km/h'dir?",
            "At sea, ship K sails west at a constant {a} km/h and ship L sails north at a constant {b} km/h (figure). What is the speed of ship L relative to the captain of ship K, in km/h?",
            "Auf See fährt Schiff K mit konstant {a} km/h nach Westen und Schiff L mit konstant {b} km/h nach Norden (Abbildung). Wie groß ist die Geschwindigkeit von Schiff L relativ zum Kapitän von Schiff K, in km/h?")),
          steps: ad(["L'nin K'ye göre", "the speed of L relative to K", "von L relativ zu K"], "km/h"),
        },
        { // k3 yürüyen bant
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, a: "pick(p, 0.9, 1.2, 0.5, 1.2, 0.6, 0.8)", b: "pick(p, 1.2, 0.9, 1.2, 0.5, 0.8, 0.6)", R: "pick(p, 1.5, 1.5, 1.3, 1.3, 1, 1)" },
          unit: "m/s", decimals: 1, answer: "R", distractors: dis, figure: (v, f) => bantFig(f, v.a, v.b, "m/s"),
          text: X((w) => w("Bir havalimanında yürüyen bant yere göre {a} m/s sürati ile ilerliyor; bandın üzerindeki bir yolcu bant boyuna dik doğrultuda, banda göre {b} m/s sürati ile yürüyor (şekil). Yolcunun yere göre sürati kaç m/s'dir?",
            "At an airport a moving walkway moves at {a} m/s relative to the ground; a passenger on it walks perpendicular to its length at {b} m/s relative to the walkway (figure). What is the passenger's speed relative to the ground, in m/s?",
            "In einem Flughafen bewegt sich ein Laufband mit {a} m/s gegenüber dem Boden; ein Fahrgast darauf geht senkrecht zur Bandrichtung mit {b} m/s gegenüber dem Band (Abbildung). Wie groß ist die Geschwindigkeit des Fahrgastes gegenüber dem Boden, in m/s?")),
          steps: ad(["yolcunun yere göre", "the passenger's velocity relative to the ground", "des Fahrgastes gegenüber dem Boden"], "m/s"),
        },
        { // k4 tren ve yağmur
          vars: { p: { values: [1, 2, 3, 4] }, a: "pick(p, 12, 8, 15, 6)", b: "pick(p, 5, 6, 8, 8)", R: "pick(p, 13, 10, 17, 10)" },
          unit: "m/s", answer: "R", distractors: dis, figure: (v, f) => yagmurFig(f, v.a, v.b, "m/s"),
          text: X((w) => w("Düşey doğrultuda {b} m/s sürati ile düşen yağmur damlaları yatay raylarda {a} m/s sürati ile giden bir trenin penceresinden bakan yolcu tarafından gözleniyor (şekil). Yolcuya göre damlaların sürati kaç m/s'dir?",
            "Raindrops fall vertically at {b} m/s and are observed by a passenger looking out of the window of a train moving at {a} m/s on horizontal rails (figure). What is the speed of the drops relative to the passenger, in m/s?",
            "Regentropfen fallen senkrecht mit {b} m/s und werden von einem Fahrgast am Fenster eines mit {a} m/s auf waagerechten Schienen fahrenden Zuges beobachtet (Abbildung). Wie groß ist die Geschwindigkeit der Tropfen relativ zum Fahrgast, in m/s?")),
          steps: ad(["damlaların yolcuya göre", "the drops relative to the passenger", "der Tropfen relativ zum Fahrgast"], "m/s"),
        },
        { // k5 nehirde tekne
          vars: { p: { values: [1, 2, 3] }, a: "pick(p, 4, 12, 15)", b: "pick(p, 3, 5, 8)", R: "pick(p, 5, 13, 17)" },
          unit: "m/s", answer: "R", distractors: dis, figure: (v, f) => nehirFig(f, v.a, v.b, "m/s"),
          text: X((w) => w("Kıyıları paralel bir nehirde akıntı {b} m/s süratle akıyor; bir tekne akıntıya dik doğrultuda, suya göre {a} m/s sürati ile gidiyor (şekil). Kıyıda duran bir gözlemciye göre teknenin sürati kaç m/s'dir?",
            "In a river with parallel banks the current flows at {b} m/s; a boat heads perpendicular to the current at {a} m/s relative to the water (figure). What is the boat's speed relative to an observer standing on the bank, in m/s?",
            "In einem Fluss mit parallelen Ufern fließt die Strömung mit {b} m/s; ein Boot fährt senkrecht zur Strömung mit {a} m/s gegenüber dem Wasser (Abbildung). Wie groß ist die Geschwindigkeit des Bootes gegenüber einem Beobachter am Ufer, in m/s?")),
          steps: ad(["teknenin kıyıya göre", "the boat's velocity relative to the bank", "des Bootes gegenüber dem Ufer"], "m/s"),
        },
      ],
    });

    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- 3) fiz11-vektor-dik-kuvvet-ivme (kolay): birbirine dik kuvvetlerin bileşkesi ve ivme ----------
  { // blok kapsamı
    const { X } = QB.ORTAK;
    const T0 = QB.templates.length;
    const D2R = Math.PI / 180;
    // merkezde cisim; kuvvetler: [{ac (°, 0 = sağ, 90 = yukarı), F, ad}] uzunluk ölçekli
    const kuvvetFig = (f, o) => {
      const s = f.svg(340, 190), cx = 170, cy = 100, mx = Math.max(...o.F.map((q) => q.F)), k = 48 / mx;
      if (o.ikon === "kure") s.add(f.cisimSekli(cx, cy, 30, 30, "kure"));
      else s.add(f.simgeBuyuk(o.ikon, cx, cy, 0.8));
      o.F.forEach((q) => {
        const c = Math.cos(q.ac * D2R), sn = -Math.sin(q.ac * D2R), L = q.F * k, x2 = cx + (20 + L) * c, y2 = cy + (20 + L) * sn;
        s.add(f.arrow(cx + 20 * c, cy + 20 * sn, x2, y2, "acc"), f.text(x2 + 12 * c + (c > 0.3 ? 14 : c < -0.3 ? -14 : 0), y2 + 12 * sn, q.ad + " = " + f.n(q.F) + " N", { halo: true, a: c > 0.3 ? "start" : c < -0.3 ? "end" : "middle" }));
      });
      s.add(f.text(295, 172, "m = " + f.n(o.m) + " " + o.mu, { halo: true }));
      return s;
    };
    const tb = (i) => "pick(p, " + [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10]].map((r) => r[i]).join(", ") + ")";
    const st = (net) => X((w) => [
      w("Kuvvetler birbirine dik olduğundan " + net[0] + " Pisagor ile bulunur: F = √({fa}² + {fb}²) = {R} N.",
        "The forces are perpendicular, so " + net[1] + " follows from Pythagoras: F = √({fa}² + {fb}²) = {R} N.",
        "Die Kräfte stehen senkrecht aufeinander, daher folgt " + net[2] + " mit Pythagoras: F = √({fa}² + {fb}²) = {R} N."),
      w("Newton'ın ikinci yasasından a = F / m = {R} / {m} = {=R/m} m/s² (ivme, net kuvvetle aynı yönlüdür).",
        "From Newton's second law, a = F / m = {R} / {m} = {=R/m} m/s² (the acceleration points along the net force).",
        "Nach dem zweiten Newtonschen Gesetz ist a = F / m = {R} / {m} = {=R/m} m/s² (die Beschleunigung zeigt in Richtung der Nettokraft)."),
    ]);
    const dis = ["(fa + fb) / m", "abs(fa - fb) / m", "R", "max(fa, fb) / m"];
    const vv = (m, s) => ({ p: { values: [1, 2, 3, 4] }, s: { values: s }, m: { values: m }, fa: "s * " + tb(0), fb: "s * " + tb(1), R: "s * " + tb(2) });
    QB.add({
      id: "fiz11-vektor-dik-kuvvet-ivme", subject: "fizik", topic: "vektor", grade: 11, level: 1,
      aile: "vektor-dik-kuvvet", outcome: "FİZ.11.1.4", beceri: ["FBAB10"], // Newton + vektör toplama
      unit: "m/s²", decimals: 0,
      scenarios: [
        { // k1 buzda sandık, iki halat (yatay/düşey)
          vars: vv([5, 10], [2, 4, 6]), where: ["R % m == 0"], answer: "R / m", distractors: dis, unit: "m/s²",
          figure: (v, f) => kuvvetFig(f, { ikon: "crate", m: v.m, mu: "kg", F: [{ ac: 0, F: v.fa, ad: "F_1" }, { ac: 90, F: v.fb, ad: "F_2" }] }),
          text: X((w) => w("Sürtünmesiz buz pistinde duran {m} kg kütleli bir sandığa, birbirine dik iki halatla F₁ = {fa} N ve F₂ = {fb} N büyüklüğünde yatay kuvvetler uygulanıyor (üstten görünüş). Sandığın ivmesi kaç m/s²'dir?",
            "Two ropes at right angles apply horizontal forces F₁ = {fa} N and F₂ = {fb} N to a {m} kg crate standing on a frictionless ice rink (top view). What is the crate's acceleration, in m/s²?",
            "Zwei zueinander senkrechte Seile üben waagerechte Kräfte F₁ = {fa} N und F₂ = {fb} N auf eine {m} kg schwere Kiste auf einer reibungsfreien Eisfläche aus (Draufsicht). Wie groß ist die Beschleunigung der Kiste, in m/s²?")),
          steps: st(["net kuvvet", "the net force", "die Nettokraft"]),
        },
        { // k2 kızak: F1 doğuya, F2 kuzeye, sürtünme F1'e ters
          vars: Object.assign(vv([5, 10], [2, 4, 6, 8]), { fa: "s * " + tb(0) + " + 2", f: "2", fb: "s * " + tb(1) }), where: ["R % m == 0"], answer: "R / m", distractors: ["(fa + fb - f) / m", "(fa + fb) / m", "fa / m", "R"], unit: "m/s²",
          figure: (v, f) => kuvvetFig(f, { ikon: "sled", m: v.m, mu: "kg", F: [{ ac: 0, F: v.fa, ad: "F" }, { ac: 90, F: v.fb, ad: "T" }, { ac: 180, F: v.f, ad: "f" }] }),
          text: X((w) => w("Yatay bir kar zemininde duran {m} kg kütleli bir kızağa doğuya F = {fa} N, kuzeye T = {fb} N büyüklüğünde yatay kuvvetler uygulanıyor; zemin batıya doğru f = {f} N sürtünme kuvveti uyguluyor (üstten görünüş). Kızağın ivmesi kaç m/s²'dir?",
            "Horizontal forces F = {fa} N east and T = {fb} N north act on a {m} kg sled on level snow; the ground exerts a friction force f = {f} N towards the west (top view). What is the sled's acceleration, in m/s²?",
            "Auf einen {m} kg schweren Schlitten auf ebenem Schnee wirken waagerechte Kräfte F = {fa} N nach Osten und T = {fb} N nach Norden; der Boden übt eine Reibungskraft f = {f} N nach Westen aus (Draufsicht). Wie groß ist die Beschleunigung des Schlittens, in m/s²?")),
          steps: X((w) => [
            w("Doğu–batı yönünde net kuvvet {fa} − {f} = {=fa-f} N, kuzey yönünde {fb} N'dur; bunlar birbirine diktir: F = √({=fa-f}² + {fb}²) = {R} N.",
              "Net force east–west is {fa} − {f} = {=fa-f} N and north it is {fb} N; these are perpendicular: F = √({=fa-f}² + {fb}²) = {R} N.",
              "Die Nettokraft in Ost–West-Richtung ist {fa} − {f} = {=fa-f} N, nach Norden {fb} N; beide stehen senkrecht: F = √({=fa-f}² + {fb}²) = {R} N."),
            w("a = F / m = {R} / {m} = {=R/m} m/s².", "a = F / m = {R} / {m} = {=R/m} m/s².", "a = F / m = {R} / {m} = {=R/m} m/s²."),
          ]),
        },
        { // k3 uydu, eğik eksenli iki itici
          vars: vv([5, 10, 25], [5, 10]), where: ["R % m == 0"], answer: "R / m", distractors: dis, unit: "m/s²",
          figure: (v, f) => kuvvetFig(f, { ikon: "kure", m: v.m, mu: "kg", F: [{ ac: 30, F: v.fa, ad: "F_1" }, { ac: 120, F: v.fb, ad: "F_2" }] }),
          text: X((w) => w("Uzayda serbest bir mikro uydunun ({m} kg) iki itici motoru birbirine dik doğrultuda F₁ = {fa} N ve F₂ = {fb} N itki uyguluyor; başka kuvvet yoktur (şekil). Uydunun ivmesinin büyüklüğü kaç m/s²'dir?",
            "Two thrusters of a free micro-satellite ({m} kg) in space push at right angles with F₁ = {fa} N and F₂ = {fb} N; no other force acts (figure). What is the magnitude of the satellite's acceleration, in m/s²?",
            "Zwei Triebwerke eines freien Mikrosatelliten ({m} kg) im Weltraum schieben senkrecht zueinander mit F₁ = {fa} N und F₂ = {fb} N; weitere Kräfte wirken nicht (Abbildung). Wie groß ist der Betrag der Beschleunigung des Satelliten, in m/s²?")),
          steps: st(["bileşke kuvvet", "the resultant force", "die resultierende Kraft"]),
        },
        { // k4 tekne: motor itkisi kuzeye, akıntı kuvveti doğuya
          vars: vv([20, 50, 100], [20, 40]), where: ["R % m == 0"], answer: "R / m", distractors: dis, unit: "m/s²",
          figure: (v, f) => kuvvetFig(f, { ikon: "boat", m: v.m, mu: "kg", F: [{ ac: 90, F: v.fa, ad: "F_m" }, { ac: 0, F: v.fb, ad: "F_a" }] }),
          text: X((w) => w("Kütlesi {m} kg olan bir sandal, motorunun kuzeye doğru uyguladığı F<sub>m</sub> = {fa} N itki ile akıntının doğuya doğru uyguladığı F<sub>a</sub> = {fb} N kuvvetin etkisindedir; başka yatay kuvvet yoktur (üstten görünüş). Sandalın ivmesi kaç m/s²'dir?",
            "A {m} kg dinghy is acted on by its motor's thrust F<sub>m</sub> = {fa} N towards the north and by the current's force F<sub>a</sub> = {fb} N towards the east; there is no other horizontal force (top view). What is the dinghy's acceleration, in m/s²?",
            "Ein {m} kg schweres Schlauchboot erfährt den Schub seines Motors F<sub>m</sub> = {fa} N nach Norden und die Kraft der Strömung F<sub>a</sub> = {fb} N nach Osten; weitere waagerechte Kräfte gibt es nicht (Draufsicht). Wie groß ist die Beschleunigung des Bootes, in m/s²?")),
          steps: st(["bileşke kuvvet", "the resultant force", "die resultierende Kraft"]),
        },
        { // k5 hava hokeyi: iki oyuncu, 60° değil dik, eksenler eğik
          vars: vv([2, 5], [1, 2, 3, 4]), where: ["R % m == 0"], answer: "R / m", distractors: dis, unit: "m/s²",
          figure: (v, f) => kuvvetFig(f, { ikon: "puck", m: v.m, mu: "kg", F: [{ ac: 150, F: v.fa, ad: "F_1" }, { ac: 240, F: v.fb, ad: "F_2" }] }),
          text: X((w) => w("Hava hokeyi masasında sürtünmesiz kayan {m} kg kütleli bir diske, iki oyuncu aynı anda dik doğrultularda F₁ = {fa} N ve F₂ = {fb} N büyüklüğünde yatay vuruşlar yapıyor ve vuruşlar sürerken başka kuvvet yoktur (üstten görünüş). Diskin ivmesi kaç m/s²'dir?",
            "On a frictionless air-hockey table two players hit a {m} kg puck at the same time along perpendicular lines with horizontal forces F₁ = {fa} N and F₂ = {fb} N; no other force acts while they push (top view). What is the puck's acceleration, in m/s²?",
            "Auf einem reibungsfreien Airhockey-Tisch schlagen zwei Spieler gleichzeitig senkrecht zueinander mit waagerechten Kräften F₁ = {fa} N und F₂ = {fb} N auf einen {m} kg schweren Puck; solange sie schieben, wirkt keine weitere Kraft (Draufsicht). Wie groß ist die Beschleunigung des Pucks, in m/s²?")),
          steps: st(["bileşke kuvvet", "the resultant force", "die resultierende Kraft"]),
        },
      ],
    });

    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- aile-20 (#23): 11. sınıf vektör — 3 zor kalıp (açılı kuvvetler + hareket, ortalama hız vektörü, dört kuvvetin dengesi) ----------
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const D2R = Math.PI / 180;
    const pickL = (p, arr) => "pick(p, " + arr.join(", ") + ")";
    // merkezde cisim; kuvvetler: [{ac (°, 0 = sağ, 90 = yukarı), F, ad}]; uzunluk ölçekli (en büyük kuvvet 62 px)
    const kFig = (f, o) => {
      const s = f.svg(340, 190), cx = 170, cy = 92, mx = Math.max(...o.F.map((q) => q.F)), k = 48 / mx;
      if (o.ikon === "kure") s.add(f.cisimSekli(cx, cy, 30, 30, "kure"));
      else s.add(f.simgeBuyuk(o.ikon, cx, cy, 0.8));
      o.F.forEach((q) => {
        const c = Math.cos(q.ac * D2R), sn = -Math.sin(q.ac * D2R), L = q.F * k, x2 = cx + (20 + L) * c, y2 = cy + (20 + L) * sn;
        s.add(f.arrow(cx + 20 * c, cy + 20 * sn, x2, y2, "acc"), f.text(x2 + 12 * c + (c > 0.3 ? 14 : c < -0.3 ? -14 : 0), y2 + 12 * sn, q.ad + " = " + (q.gizli ? "?" : f.n(q.F) + " " + (o.birim || "N")), { halo: true, a: c > 0.3 ? "start" : c < -0.3 ? "end" : "middle" }));
      });
      if (o.aci) s.add(f.text(cx + o.aci[0], cy + o.aci[1], o.aci[2], { halo: true, cls: "mut" }));
      if (o.alt) s.add(f.text(300, 176, o.alt, { halo: true, a: "end" }));
      return s;
    };

    // ---------- 1) fiz11-vektor-aci-kuvvet-yer-degistirme (zor): açılı iki kuvvet → bileşke → ivme → yer değiştirme ----------
    const P60 = [[3, 5, 7], [5, 3, 7], [7, 8, 13], [8, 7, 13]], P120 = [[5, 8, 7], [8, 3, 7], [7, 15, 13], [15, 7, 13]]; // a² + b² + ab = c² ve a² + b² − ab = c²
    const rot = (arr, n) => arr.slice(n % arr.length).concat(arr.slice(0, n % arr.length));
    const av = (P, mS, tS) => ({ p: { values: rot([1, 2, 3, 4], mS) }, s: { values: rot([2, 5, 10, 20], mS) }, a: { values: rot([1, 2, 3, 4], mS) }, t: { values: tS }, fa: "s * " + pickL("p", P.map((r) => r[0])), fb: "s * " + pickL("p", P.map((r) => r[1])), R: "s * " + pickL("p", P.map((r) => r[2])), m: "R / a" });
    const adim = (c, ad) => X((w) => [
      w("Kuvvetlerin arasındaki açı " + ad + "° olduğundan bileşke kosinüs teoremiyle bulunur: F² = {fa}² + {fb}² " + (c > 0 ? "+" : "−") + " {fa}·{fb} (cos " + ad + "° = " + (c > 0 ? "0,5" : "−0,5") + ") → F = {R} N.",
        "The angle between the forces is " + ad + "°, so the resultant follows from the law of cosines: F² = {fa}² + {fb}² " + (c > 0 ? "+" : "−") + " {fa}·{fb} (cos " + ad + "° = " + (c > 0 ? "0.5" : "−0.5") + ") → F = {R} N.",
        "Der Winkel zwischen den Kräften beträgt " + ad + "°, die Resultierende folgt also aus dem Kosinussatz: F² = {fa}² + {fb}² " + (c > 0 ? "+" : "−") + " {fa}·{fb} (cos " + ad + "° = " + (c > 0 ? "0,5" : "−0,5") + ") → F = {R} N."),
      w("İvme a = F / m = {R} / {m} = {a} m/s².", "Acceleration a = F / m = {R} / {m} = {a} m/s².", "Beschleunigung a = F / m = {R} / {m} = {a} m/s²."),
      w("Durgun halden hareket: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m.", "Starting from rest: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m.", "Aus der Ruhe: x = ½·a·t² = ½ · {a} · {t}² = {=a*t*t/2} m."),
    ]);
    const dis1 = ["(fa + fb) / m * t * t / 2", "sqrt(fa * fa + fb * fb) / m * t * t / 2", "R / m * t * t", "R / m * t / 2"];
    QB.add({
      id: "fiz11-vektor-aci-kuvvet-yer-degistirme", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-aci-kuvvet", outcome: "FİZ.11.1.4", beceri: ["FBAB10"], // Newton + vektör toplama
      unit: "m", decimals: 0,
      scenarios: [
        { // k1 buzda sandık, iki halat 60°
          vars: av(P60, 0, [2, 4, 6]), where: ["R % a == 0"], answer: "a * t * t / 2", distractors: dis1, unit: "m",
          figure: (v, f) => kFig(f, { ikon: "crate", F: [{ ac: 30, F: v.fa, ad: "F_1" }, { ac: -30, F: v.fb, ad: "F_2" }], alt: "m = " + f.n(v.m) + " kg", aci: [50, 0, "60°"] }),
          text: X((w) => w("Sürtünmesiz buz pistinde durmakta olan {m} kg kütleli bir sandığa, aralarındaki açı 60° olan iki halatla F₁ = {fa} N ve F₂ = {fb} N büyüklüğünde yatay kuvvetler uygulanıyor (üstten görünüş). Sandık {t} s sonra durduğu yerden kaç m uzaklıkta olur? (cos 60° = 0,5)",
            "Two ropes at 60° to each other apply horizontal forces F₁ = {fa} N and F₂ = {fb} N to a {m} kg crate at rest on a frictionless ice rink (top view). How far from its starting point is the crate after {t} s? (cos 60° = 0.5)",
            "Zwei Seile im Winkel von 60° zueinander üben waagerechte Kräfte F₁ = {fa} N und F₂ = {fb} N auf eine ruhende {m} kg schwere Kiste auf einer reibungsfreien Eisfläche aus (Draufsicht). Wie weit ist die Kiste nach {t} s von ihrem Startpunkt entfernt? (cos 60° = 0,5)")),
          steps: adim(1, "60"),
        },
        { // k2 hava hokeyi, 120° (kuvvetler arasında geniş açı)
          vars: av(P120, 1, [2, 4, 6, 8]), where: ["R % a == 0", "m >= 40"], answer: "a * t * t / 2", distractors: dis1, unit: "m",
          figure: (v, f) => kFig(f, { ikon: "person", F: [{ ac: 150, F: v.fa, ad: "F_1" }, { ac: 30, F: v.fb, ad: "F_2" }], alt: "m = " + f.n(v.m) + " kg", aci: [0, -22, "120°"] }),
          text: X((w) => w("Buz pistinde durmakta olan {m} kg kütleli bir patenciyi iki arkadaşı aynı anda, aralarındaki açı 120° olan doğrultularda F₁ = {fa} N ve F₂ = {fb} N büyüklüğünde yatay kuvvetlerle itiyor; kuvvetler sürekli etkir ve sürtünme yoktur (üstten görünüş). Patenci {t} s sonra başlangıç noktasından kaç m uzaklıkta olur? (cos 120° = −0,5)",
            "On an ice rink two friends push a {m} kg skater at rest at the same time along directions 120° apart with horizontal forces F₁ = {fa} N and F₂ = {fb} N; the forces act continuously and there is no friction (top view). How far from the starting point is the skater after {t} s? (cos 120° = −0.5)",
            "Auf einer Eisfläche schieben zwei Freunde eine ruhende, {m} kg schwere Eisläuferin gleichzeitig in Richtungen, die 120° auseinanderliegen, mit waagerechten Kräften F₁ = {fa} N und F₂ = {fb} N; die Kräfte wirken dauernd und es gibt keine Reibung (Draufsicht). Wie weit ist die Eisläuferin nach {t} s vom Startpunkt entfernt? (cos 120° = −0,5)")),
          steps: adim(-1, "120"),
        },
        { // k3 kar kızağı, iki traktör 60°: verilen yer değiştirmeden süre sorulur
          vars: Object.assign(av(P60, 2, [2, 3, 4, 5, 6, 8, 10]), { x: "a * t * t / 2" }), where: ["R % a == 0", "a <= 2", "a * t * t % 2 == 0"], answer: "t", distractors: ["sqrt(2 * x * m / (fa + fb))", "sqrt(2 * x * m / sqrt(fa * fa + fb * fb))", "2 * x / a", "sqrt(x / a)"], unit: "s",
          figure: (v, f) => kFig(f, { ikon: "sled", F: [{ ac: 150, F: v.fa, ad: "F_1" }, { ac: 90, F: v.fb, ad: "F_2" }], birim: "kN", alt: "m = " + f.n(v.m) + " t", aci: [-24, -36, "60°"] }),
          text: X((w) => w("Düz bir kar zemininde durmakta olan {m} ton kütleli bir kızağı, iki traktör aralarındaki açı 60° olacak biçimde F₁ = {fa} kN ve F₂ = {fb} kN büyüklüğünde yatay kuvvetlerle çekiyor; zeminin sürtünmesi ihmal edilecektir (üstten görünüş; cos 60° = 0,5). Kızağın başlangıç noktasından {x} m uzaklaşması için traktörler kaç saniye çekmelidir?",
            "Two tractors pull a {m} tonne sled at rest on level snow with horizontal forces F₁ = {fa} kN and F₂ = {fb} kN at 60° to each other; ground friction is neglected (top view; cos 60° = 0.5). For how many seconds must the tractors pull for the sled to move {x} m from its starting point?",
            "Zwei Traktoren ziehen einen ruhenden {m} t schweren Schlitten auf ebenem Schnee mit waagerechten Kräften F₁ = {fa} kN und F₂ = {fb} kN im Winkel von 60° zueinander; Bodenreibung wird vernachlässigt (Draufsicht; cos 60° = 0,5). Wie viele Sekunden müssen die Traktoren ziehen, damit sich der Schlitten {x} m vom Startpunkt entfernt?")),
          steps: X((w) => [
            w("Kuvvetlerin arasındaki açı 60° olduğundan bileşke: F² = {fa}² + {fb}² + {fa}·{fb} → F = {R} kN. İvme a = F / m = {R} / {m} = {a} m/s².", "The angle between the forces is 60°, so F² = {fa}² + {fb}² + {fa}·{fb} → F = {R} kN. Acceleration a = F / m = {R} / {m} = {a} m/s².", "Der Winkel zwischen den Kräften beträgt 60°, also F² = {fa}² + {fb}² + {fa}·{fb} → F = {R} kN. Beschleunigung a = F / m = {R} / {m} = {a} m/s²."),
            w("Durgun halden: x = ½·a·t² → t = √(2x / a) = √(2 · {x} / {a}) = {t} s.", "From rest: x = ½·a·t² → t = √(2x / a) = √(2 · {x} / {a}) = {t} s.", "Aus der Ruhe: x = ½·a·t² → t = √(2x / a) = √(2 · {x} / {a}) = {t} s."),
          ]),
        },
        { // k4 uzay: iki itici 120°
          vars: av(P120, 3, [2, 4, 6]), where: ["R % a == 0"], answer: "a * t * t / 2", distractors: dis1, unit: "m",
          figure: (v, f) => kFig(f, { ikon: "kure", F: [{ ac: 100, F: v.fa, ad: "F_1" }, { ac: 220, F: v.fb, ad: "F_2" }], alt: "m = " + f.n(v.m) + " kg", aci: [-42, -16, "120°"] }),
          text: X((w) => w("Uzayda göreli olarak durgun hâlde bulunan {m} kg kütleli bir uydunun iki itici motoru, itki doğrultuları arasındaki açı 120° olacak biçimde F₁ = {fa} N ve F₂ = {fb} N itki uyguluyor; başka kuvvet yoktur (şekil). Motorlar {t} s boyunca çalışırsa uydu bu sürede başlangıç noktasından kaç m uzaklaşır? (cos 120° = −0,5)",
            "A {m} kg satellite, at rest relative to its surroundings in space, has two thrusters pushing with F₁ = {fa} N and F₂ = {fb} N along directions 120° apart; no other force acts (figure). If the thrusters run for {t} s, how far does the satellite move from its starting point in that time? (cos 120° = −0.5)",
            "Ein {m} kg schwerer Satellit, der im Weltraum relativ ruht, wird von zwei Triebwerken mit F₁ = {fa} N und F₂ = {fb} N in Richtungen geschoben, die 120° auseinanderliegen; weitere Kräfte wirken nicht (Abbildung). Laufen die Triebwerke {t} s lang, wie weit entfernt sich der Satellit in dieser Zeit von seinem Startpunkt? (cos 120° = −0,5)")),
          steps: adim(-1, "120"),
        },
        { // k5 tekne: istenen ivme için ikinci ipin kuvveti sorulur
          vars: { p: { values: [4, 3, 2, 1] }, s: { values: [20, 10, 5] }, a: { values: [3, 1, 2] }, fa: "s * " + pickL("p", P60.map((r) => r[0])), fb: "s * " + pickL("p", P60.map((r) => r[1])), R: "s * " + pickL("p", P60.map((r) => r[2])), m: "R / a" },
          where: ["R % a == 0", "m >= 20"], answer: "fb", distractors: ["R - fa", "R", "sqrt(R * R - fa * fa)", "R * R / fa"], unit: "N",
          figure: (v, f) => kFig(f, { ikon: "boat", F: [{ ac: 60, F: v.fa, ad: "F_1" }, { ac: 120, F: v.fb, ad: "F_2", gizli: true }], alt: "m = " + f.n(v.m) + " kg", aci: [0, -36, "60°"] }),
          text: X((w) => w("Durgun gölde durmakta olan {m} kg kütleli bir botu iki kayakçı, aralarındaki açı 60° olacak biçimde iplerle çekiyor; birinci ip botu F₁ = {fa} N'luk kuvvetle çekiyor (üstten görünüş; cos 60° = 0,5). Su direnci ihmal edildiğine göre botun ivmesinin {a} m/s² olması için ikinci ipin uygulaması gereken kuvvet kaç N'dir?",
            "Two water-skiers pull a {m} kg boat at rest on a still lake with ropes at 60° to each other; the first rope pulls with F₁ = {fa} N (top view; cos 60° = 0.5). Neglecting water resistance, what force must the second rope apply so that the boat's acceleration is {a} m/s²?",
            "Zwei Wasserskifahrer ziehen ein ruhendes {m} kg schweres Boot auf einem stillen See mit Seilen im Winkel von 60° zueinander; das erste Seil zieht mit F₁ = {fa} N (Draufsicht; cos 60° = 0,5). Welche Kraft muss das zweite Seil ausüben, damit die Beschleunigung des Bootes {a} m/s² beträgt, wenn der Wasserwiderstand vernachlässigt wird?")),
          steps: X((w) => [
            w("Gereken bileşke kuvvet F = m · a = {m} · {a} = {R} N.", "The required resultant force is F = m · a = {m} · {a} = {R} N.", "Die erforderliche resultierende Kraft ist F = m · a = {m} · {a} = {R} N."),
            w("Açı 60° olduğundan F² = F₁² + F₂² + F₁·F₂ → {R}² = {fa}² + F₂² + {fa}·F₂. Bu denklemi sağlayan değer F₂ = {fb} N'dur (kontrol: {fa}² + {fb}² + {fa}·{fb} = {=fa*fa+fb*fb+fa*fb} = {R}²).", "With 60°, F² = F₁² + F₂² + F₁·F₂ → {R}² = {fa}² + F₂² + {fa}·F₂. The value that satisfies it is F₂ = {fb} N (check: {fa}² + {fb}² + {fa}·{fb} = {=fa*fa+fb*fb+fa*fb} = {R}²).", "Bei 60° gilt F² = F₁² + F₂² + F₁·F₂ → {R}² = {fa}² + F₂² + {fa}·F₂. Der Wert F₂ = {fb} N erfüllt dies (Kontrolle: {fa}² + {fb}² + {fa}·{fb} = {=fa*fa+fb*fb+fa*fb} = {R}²)."),
          ]),
        },
      ],
    });

    // ---------- 2) fiz11-vektor-ortalama-hiz-vektoru (zor): etaplı hareket → yer değiştirme vektörü → ortalama hız / sürat ----------
    const VS = [2, 3, 4, 5, 6, 8, 10], TS = [5, 10, 15, 20, 25, 30];
    const rr = (rows, keyf, off, cap) => { // cevap değerlerine göre dönüşümlü seç: çeşitli cevaplar
      const g = {}; rows.forEach((r) => { (g[keyf(r)] = g[keyf(r)] || []).push(r); });
      const ks = Object.keys(g).sort((a, b) => a - b), n = ks.length ? off % ks.length : 0, k0 = ks.slice(n).concat(ks.slice(0, n)), out = [];
      for (let i = 0; out.length < cap; i++) { let any = false; for (const k of k0) if (g[k][i]) { out.push(g[k][i]); any = true; if (out.length >= cap) break; } if (!any) break; }
      return out;
    };
    const ROW = [], ROW4 = [], ROW5 = [];
    for (const v1 of VS) for (const t1 of TS) for (const v2 of VS) for (const t2 of TS) {
      const a = v1 * t1, b = v2 * t2, r = Math.sqrt(a * a + b * b), T = t1 + t2;
      if (Number.isInteger(r) && a !== b && v1 !== v2 && (4 * r) % T === 0 && r / T >= 1 && r / T <= 12) ROW.push([v1, t1, v2, t2]);
      if (a !== b && (Math.abs(a - b) * 100) % T === 0 && Math.abs(a - b) / T >= 0.25) ROW4.push([v1, t1, v2, t2]);
      for (const v3 of VS) for (const t3 of TS) {
        const c = v3 * t3, d = a - c, r3 = Math.sqrt(d * d + b * b), T3 = T + t3;
        if (d !== 0 && Number.isInteger(r3) && (2 * r3) % T3 === 0 && r3 / T3 >= 0.5 && r3 / T3 <= 10 && v1 !== v3) ROW5.push([v1, t1, v2, t2, v3, t3]);
      }
    }
    const colV = (rows, names) => { const o = { p: { values: rows.map((_, i) => i + 1) } }; names.forEach((nm, i) => { o[nm] = pickL("p", rows.map((r) => r[i])); }); return o; };
    // etap listesi: [{d (yön °: 0 doğu, 90 kuzey, 180 batı, 270 güney), i (etap no)}]
    const oFig = (f, legs, v, ikon, bir) => {
      const s = f.svg(340, 200), pts = [[0, 0]];
      legs.forEach((q) => { const L = v["v" + q.i] * v["t" + q.i], p = pts[pts.length - 1]; pts.push([p[0] + Math.round(Math.cos(q.d * D2R)) * L, p[1] + Math.round(Math.sin(q.d * D2R)) * L]); });
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]), mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
      const k = Math.min(200 / Math.max(mxx - mnx, 1e-9), 100 / Math.max(mxy - mny, 1e-9)), P = pts.map((q) => [130 + (q[0] - (mnx + mxx) / 2) * k, 96 - (q[1] - (mny + mxy) / 2) * k]);
      const cg = [P.reduce((t, q) => t + q[0], 0) / P.length, P.reduce((t, q) => t + q[1], 0) / P.length];
      s.add(f.dashed(P[0][0], P[0][1], P[P.length - 1][0], P[P.length - 1][1]));
      legs.forEach((q, i) => {
        const [x1, y1] = P[i], [x2, y2] = P[i + 1], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, Ln = Math.hypot(dx, dy); let nx = -dy / Ln, ny = dx / Ln;
        if ((mx + nx - cg[0]) ** 2 + (my + ny - cg[1]) ** 2 < (mx - nx - cg[0]) ** 2 + (my - ny - cg[1]) ** 2) { nx = -nx; ny = -ny; }
        const sp = o_hide(q, v) ? "v" + "₁₂₃"[q.i - 1] + " = ?" : "v" + "₁₂₃"[q.i - 1] + " = " + f.n(v["v" + q.i]) + " " + bir, t2 = "t" + "₁₂₃"[q.i - 1] + " = " + f.n(v["t" + q.i]) + " s";
        s.add(f.arrow(x1, y1, x2, y2, "acc"), Math.abs(nx) > 0.5 ? f.text(mx + nx * 14, my - 8, sp, { halo: true, a: nx > 0 ? "start" : "end" }) + f.text(mx + nx * 14, my + 8, t2, { halo: true, a: nx > 0 ? "start" : "end" }) : f.text(mx, my + ny * 16, sp + ", " + t2, { halo: true }));
      });
      [0, P.length - 1].forEach((i) => { const j = i === 0 ? 1 : P.length - 2, dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1], Ln = Math.hypot(dx, dy) || 1; s.add(f.dot(P[i][0], P[i][1], 3), f.text(P[i][0] + dx / Ln * 13, P[i][1] + dy / Ln * 13, i === 0 ? "A" : "B", { cls: "b", halo: true })); });
      s.add(f.simgeBuyuk(ikon, 34, 184, 0.55), f.arrow(312, 54, 312, 28, "acc"), f.text(312, 16, FC(f, "kuzey", "north", "Nord"), { cls: "mut", size: 10 }));
      return s;
    };
    const o_hide = (q) => !!q.gizli;
    // doğu–batı geri dönüşlü iki etap: ikinci etap, çizim için 22 px aşağıda gösterilir
    const geriFig = (f, v, ikon) => {
      const s = f.svg(340, 200), a = v.v1 * v.t1, b = v.v2 * v.t2, k = 200 / Math.max(a, b), x0 = 50 + Math.max(0, b - a) * k, y = 70, p1 = x0 + a * k, p2 = p1 - b * k;
      s.add(f.arrow(x0, y, p1, y, "acc"), f.line(p1, y, p1, y + 22, "thin"), f.arrow(p1, y + 22, p2, y + 22, "acc"), f.dot(x0, y, 3), f.dot(p2, y + 22, 3), f.text(x0 - 12, y - 10, "A", { cls: "b", halo: true }), f.text(p2 + (p2 <= x0 ? -12 : 12), y + 34, "B", { cls: "b", halo: true }),
        f.text((x0 + p1) / 2, y - 30, "v₁ = " + f.n(v.v1) + " m/s,  t₁ = " + f.n(v.t1) + " s", { halo: true }), f.text((p1 + p2) / 2, y + 52, "v₂ = " + f.n(v.v2) + " m/s,  t₂ = " + f.n(v.t2) + " s", { halo: true }),
        f.simgeBuyuk(ikon, 34, 184, 0.55), f.arrow(312, 54, 312, 28, "acc"), f.text(312, 16, FC(f, "kuzey", "north", "Nord"), { cls: "mut", size: 10 }));
      return s;
    };
    const bsteps = (l1, l2, l3) => X((w) => [w(l1[0], l1[1], l1[2]), w(l2[0], l2[1], l2[2]), w(l3[0], l3[1], l3[2])]);
    QB.add({
      id: "fiz11-vektor-ortalama-hiz-vektoru", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-ortalama-hiz", outcome: "FİZ.9.2.6", beceri: ["FBAB10"], // yer değiştirme, sürat ve hız kavramları
      unit: "m/s", decimals: 2,
      scenarios: [
        { // k1 dik iki etap, ortalama hız
          vars: Object.assign(colV(rr(ROW, (r) => Math.sqrt((r[0] * r[1]) ** 2 + (r[2] * r[3]) ** 2) / (r[1] + r[3]), 0, 40), ["v1", "t1", "v2", "t2"]), { Lx: "v1 * t1", Ly: "v2 * t2", R: "sqrt(Lx * Lx + Ly * Ly)", T: "t1 + t2" }),
          answer: "R / T", distractors: ["(Lx + Ly) / T", "R / t1", "R / (T / 2)", "(v1 + v2) / 2"], unit: "m/s",
          figure: (v, f) => oFig(f, [{ d: 0, i: 1 }, { d: 90, i: 2 }], v, "robot", "m/s"),
          text: X((w) => w("Bir temizlik robotu A noktasından çıkıp önce doğuya {v1} m/s süratle {t1} s, sonra kuzeye {v2} m/s süratle {t2} s gidip B noktasında duruyor (şekil). Robotun A'dan B'ye ortalama hızının büyüklüğü kaç m/s'dir?",
            "A cleaning robot leaves point A, drives east at {v1} m/s for {t1} s and then north at {v2} m/s for {t2} s, and stops at point B (figure). What is the magnitude of the robot's average velocity from A to B, in m/s?",
            "Ein Reinigungsroboter startet in Punkt A, fährt {t1} s lang mit {v1} m/s nach Osten und dann {t2} s lang mit {v2} m/s nach Norden und bleibt in Punkt B stehen (Abbildung). Wie groß ist der Betrag der mittleren Geschwindigkeit des Roboters von A nach B, in m/s?")),
          steps: bsteps(["Her etapta yol = sürat · süre: {Lx} m ve {Ly} m; etaplar birbirine dik olduğundan yer değiştirme √({Lx}² + {Ly}²) = {R} m.", "In each leg distance = speed · time: {Lx} m and {Ly} m; the legs are perpendicular, so the displacement is √({Lx}² + {Ly}²) = {R} m.", "In jedem Abschnitt gilt Weg = Geschwindigkeit · Zeit: {Lx} m und {Ly} m; die Abschnitte stehen senkrecht, die Verschiebung ist √({Lx}² + {Ly}²) = {R} m."],
            ["Toplam süre T = {t1} + {t2} = {T} s.", "Total time T = {t1} + {t2} = {T} s.", "Gesamtzeit T = {t1} + {t2} = {T} s."],
            ["Ortalama hızın büyüklüğü = yer değiştirme / toplam süre = {R} / {T} = {=R/T:2} m/s.", "Magnitude of average velocity = displacement / total time = {R} / {T} = {=R/T:2} m/s.", "Betrag der mittleren Geschwindigkeit = Verschiebung / Gesamtzeit = {R} / {T} = {=R/T:2} m/s."]),
        },
        { // k2 ters soru: ortalama hız ve birinci etap verilmiş, ikinci etabın sürati soruluyor
          vars: Object.assign(colV(rr(ROW, (r) => r[2], 3, 40), ["v1", "t1", "v2", "t2"]), { Lx: "v1 * t1", Ly: "v2 * t2", R: "sqrt(Lx * Lx + Ly * Ly)", T: "t1 + t2", vo: "R / T" }),
          answer: "v2", distractors: ["R / t2", "vo", "(R - Lx) / t2", "Lx / t2"], unit: "m/s", decimals: 1,
          figure: (v, f) => oFig(f, [{ d: 90, i: 1 }, { d: 180, i: 2, gizli: true }], v, "boat", "m/s"),
          text: X((w) => w("Bir tekne A noktasından çıkıp önce kuzeye {v1} m/s süratle {t1} s gidiyor, sonra batıya sabit bir süratle {t2} s gidip B noktasında duruyor (şekil). Teknenin A'dan B'ye ortalama hızının büyüklüğü {vo} m/s olduğuna göre ikinci etaptaki sürat kaç m/s'dir?",
            "A boat leaves point A, goes north at {v1} m/s for {t1} s, then west at a constant speed for {t2} s and stops at point B (figure). The magnitude of its average velocity from A to B is {vo} m/s. What is its speed in the second leg, in m/s?",
            "Ein Boot startet in Punkt A, fährt {t1} s lang mit {v1} m/s nach Norden, dann {t2} s lang mit konstanter Geschwindigkeit nach Westen und bleibt in Punkt B stehen (Abbildung). Der Betrag seiner mittleren Geschwindigkeit von A nach B beträgt {vo} m/s. Wie groß ist die Geschwindigkeit im zweiten Abschnitt, in m/s?")),
          steps: bsteps(["Toplam süre T = {t1} + {t2} = {T} s; yer değiştirme R = ortalama hız · T = {vo} · {T} = {R} m.", "Total time T = {t1} + {t2} = {T} s; displacement R = average velocity · T = {vo} · {T} = {R} m.", "Gesamtzeit T = {t1} + {t2} = {T} s; Verschiebung R = mittlere Geschwindigkeit · T = {vo} · {T} = {R} m."],
            ["Birinci etapta yol {Lx} m (kuzey); etaplar dik olduğundan ikinci etabın yolu √({R}² − {Lx}²) = {Ly} m.", "The first leg is {Lx} m (north); the legs are perpendicular, so the second leg is √({R}² − {Lx}²) = {Ly} m.", "Der erste Abschnitt ist {Lx} m lang (Nord); da die Abschnitte senkrecht stehen, ist der zweite Abschnitt √({R}² − {Lx}²) = {Ly} m lang."],
            ["İkinci etabın süratı = {Ly} / {t2} = {v2} m/s.", "Speed in the second leg = {Ly} / {t2} = {v2} m/s.", "Geschwindigkeit im zweiten Abschnitt = {Ly} / {t2} = {v2} m/s."]),
        },
        { // k3 ortalama sürat ile ortalama hız farkı
          vars: Object.assign(colV(rr(ROW, (r) => Math.round(((r[0] * r[1] + r[2] * r[3]) - Math.sqrt((r[0] * r[1]) ** 2 + (r[2] * r[3]) ** 2)) / (r[1] + r[3]) * 100), 5, 40), ["v1", "t1", "v2", "t2"]), { Lx: "v1 * t1", Ly: "v2 * t2", R: "sqrt(Lx * Lx + Ly * Ly)", T: "t1 + t2" }),
          answer: "(Lx + Ly - R) / T", distractors: ["(Lx + Ly) / T", "R / T", "(Lx + Ly + R) / T", "Lx + Ly - R"], unit: "m/s",
          figure: (v, f) => oFig(f, [{ d: 180, i: 1 }, { d: 270, i: 2 }], v, "person", "m/s"),
          text: X((w) => w("Bir yürüyüşçü A noktasından çıkıp önce batıya {v1} m/s süratle {t1} s, sonra güneye {v2} m/s süratle {t2} s yürüyüp B noktasında duruyor (şekil). Yürüyüşçünün ortalama süratı ile ortalama hızının büyüklüğü arasındaki fark kaç m/s'dir?",
            "A hiker leaves point A, walks west at {v1} m/s for {t1} s and then south at {v2} m/s for {t2} s, stopping at point B (figure). What is the difference between the hiker's average speed and the magnitude of the average velocity, in m/s?",
            "Eine Wanderin startet in Punkt A, geht {t1} s lang mit {v1} m/s nach Westen und dann {t2} s lang mit {v2} m/s nach Süden und bleibt in Punkt B stehen (Abbildung). Wie groß ist der Unterschied zwischen ihrer mittleren Schnelligkeit und dem Betrag ihrer mittleren Geschwindigkeit, in m/s?")),
          steps: bsteps(["Toplam yol = {Lx} + {Ly} = {=Lx+Ly} m; yer değiştirme √({Lx}² + {Ly}²) = {R} m; toplam süre T = {T} s.", "Total distance = {Lx} + {Ly} = {=Lx+Ly} m; displacement √({Lx}² + {Ly}²) = {R} m; total time T = {T} s.", "Gesamtweg = {Lx} + {Ly} = {=Lx+Ly} m; Verschiebung √({Lx}² + {Ly}²) = {R} m; Gesamtzeit T = {T} s."],
            ["Ortalama sürat = toplam yol / T = {=Lx+Ly} / {T} = {=(Lx+Ly)/T:2} m/s.", "Average speed = total distance / T = {=Lx+Ly} / {T} = {=(Lx+Ly)/T:2} m/s.", "Mittlere Schnelligkeit = Gesamtweg / T = {=Lx+Ly} / {T} = {=(Lx+Ly)/T:2} m/s."],
            ["Ortalama hızın büyüklüğü = {R} / {T} = {=R/T:2} m/s; fark = {=(Lx+Ly-R)/T:2} m/s.", "Magnitude of average velocity = {R} / {T} = {=R/T:2} m/s; difference = {=(Lx+Ly-R)/T:2} m/s.", "Betrag der mittleren Geschwindigkeit = {R} / {T} = {=R/T:2} m/s; Unterschied = {=(Lx+Ly-R)/T:2} m/s."]),
        },
        { // k4 geri dönüşlü (zıt yönlü) iki etap
          vars: Object.assign(colV(rr(ROW4, (r) => Math.round(Math.abs(r[0] * r[1] - r[2] * r[3]) / (r[1] + r[3]) * 100), 2, 40), ["v1", "t1", "v2", "t2"]), { Lx: "v1 * t1", Ly: "v2 * t2", T: "t1 + t2" }),
          answer: "abs(Lx - Ly) / T", distractors: ["(Lx + Ly) / T", "abs(Lx - Ly) / t1", "abs(v1 - v2) / 2", "abs(Lx - Ly) / (T / 2)"], unit: "m/s",
          figure: (v, f) => geriFig(f, v, "cart"),
          text: X((w) => w("Düz bir rayda çalışan bir yük arabası A noktasından doğuya {v1} m/s süratle {t1} s gidiyor, sonra geri dönüp batıya {v2} m/s süratle {t2} s gidiyor ve B noktasında duruyor (şekilde etaplar görülebilsin diye ayrı çizgilerde gösterilmiştir). Arabanın A'dan B'ye ortalama hızının büyüklüğü kaç m/s'dir?",
            "A cart on a straight track leaves point A and goes east at {v1} m/s for {t1} s, then turns back and goes west at {v2} m/s for {t2} s, stopping at point B (the legs are drawn on separate lines for clarity). What is the magnitude of the cart's average velocity from A to B, in m/s?",
            "Ein Wagen auf einer geraden Schiene fährt von Punkt A {t1} s lang mit {v1} m/s nach Osten, kehrt dann um und fährt {t2} s lang mit {v2} m/s nach Westen und bleibt in Punkt B stehen (die Abschnitte sind zur Verdeutlichung auf getrennten Linien gezeichnet). Wie groß ist der Betrag der mittleren Geschwindigkeit des Wagens von A nach B, in m/s?")),
          steps: bsteps(["Gidiş yolu {Lx} m (doğu), dönüş yolu {Ly} m (batı); zıt yönlü olduklarından yer değiştirme |{Lx} − {Ly}| = {=abs(Lx-Ly)} m.", "Outward distance {Lx} m (east), return distance {Ly} m (west); being opposite, the displacement is |{Lx} − {Ly}| = {=abs(Lx-Ly)} m.", "Hinweg {Lx} m (Ost), Rückweg {Ly} m (West); da sie entgegengesetzt sind, ist die Verschiebung |{Lx} − {Ly}| = {=abs(Lx-Ly)} m."],
            ["Toplam süre T = {t1} + {t2} = {T} s.", "Total time T = {t1} + {t2} = {T} s.", "Gesamtzeit T = {t1} + {t2} = {T} s."],
            ["Ortalama hızın büyüklüğü = {=abs(Lx-Ly)} / {T} = {=abs(Lx-Ly)/T:2} m/s. (Ortalama sürat ise {=(Lx+Ly)/T:2} m/s'dir.)", "Magnitude of average velocity = {=abs(Lx-Ly)} / {T} = {=abs(Lx-Ly)/T:2} m/s. (The average speed is {=(Lx+Ly)/T:2} m/s.)", "Betrag der mittleren Geschwindigkeit = {=abs(Lx-Ly)} / {T} = {=abs(Lx-Ly)/T:2} m/s. (Die mittlere Schnelligkeit ist {=(Lx+Ly)/T:2} m/s.)"]),
        },
        { // k5 üç etap: doğu, kuzey, batı
          vars: Object.assign(colV(rr(ROW5, (r) => { const d = r[0] * r[1] - r[4] * r[5]; return Math.round(Math.sqrt(d * d + (r[2] * r[3]) ** 2) / (r[1] + r[3] + r[5]) * 100); }, 1, 40), ["v1", "t1", "v2", "t2", "v3", "t3"]), { Lx: "v1 * t1", Ly: "v2 * t2", Lz: "v3 * t3", dx: "Lx - Lz", R: "sqrt(dx * dx + Ly * Ly)", T: "t1 + t2 + t3" }),
          answer: "R / T", distractors: ["(Lx + Ly + Lz) / T", "Ly / T", "abs(dx) / T", "R / (T / 3)"], unit: "m/s",
          figure: (v, f) => oFig(f, [{ d: 0, i: 1 }, { d: 90, i: 2 }, { d: 180, i: 3 }], v, "bike", "m/s"),
          text: X((w) => w("Bir kurye A noktasından çıkıp önce doğuya {v1} m/s süratle {t1} s, sonra kuzeye {v2} m/s süratle {t2} s, en sonda batıya {v3} m/s süratle {t3} s gidip B adresine varıyor (şekil). Kuryenin ortalama hızının büyüklüğü kaç m/s'dir?",
            "A courier leaves point A and rides east at {v1} m/s for {t1} s, then north at {v2} m/s for {t2} s, and finally west at {v3} m/s for {t3} s to reach address B (figure). What is the magnitude of the courier's average velocity, in m/s?",
            "Ein Kurier startet in Punkt A und fährt {t1} s lang mit {v1} m/s nach Osten, dann {t2} s lang mit {v2} m/s nach Norden und zuletzt {t3} s lang mit {v3} m/s nach Westen bis zur Adresse B (Abbildung). Wie groß ist der Betrag der mittleren Geschwindigkeit des Kuriers, in m/s?")),
          steps: bsteps(["Yollar: {Lx} m (doğu), {Ly} m (kuzey), {Lz} m (batı). Doğu–batı yönünde net yer değiştirme |{Lx} − {Lz}| = {=abs(dx)} m, kuzey yönünde {Ly} m.", "Distances: {Lx} m (east), {Ly} m (north), {Lz} m (west). Net displacement east–west |{Lx} − {Lz}| = {=abs(dx)} m, north {Ly} m.", "Wege: {Lx} m (Ost), {Ly} m (Nord), {Lz} m (West). Netto-Verschiebung Ost–West |{Lx} − {Lz}| = {=abs(dx)} m, nach Norden {Ly} m."],
            ["Bu bileşenler dik olduğundan yer değiştirme √({=abs(dx)}² + {Ly}²) = {R} m; toplam süre T = {t1} + {t2} + {t3} = {T} s.", "These components are perpendicular, so the displacement is √({=abs(dx)}² + {Ly}²) = {R} m; total time T = {t1} + {t2} + {t3} = {T} s.", "Diese Komponenten stehen senkrecht, die Verschiebung ist √({=abs(dx)}² + {Ly}²) = {R} m; Gesamtzeit T = {t1} + {t2} + {t3} = {T} s."],
            ["Ortalama hızın büyüklüğü = {R} / {T} = {=R/T:2} m/s.", "Magnitude of average velocity = {R} / {T} = {=R/T:2} m/s.", "Betrag der mittleren Geschwindigkeit = {R} / {T} = {=R/T:2} m/s."]),
        },
      ],
    });

    // ---------- 3) fiz11-vektor-dorduncu-kuvvet-denge (zor): üç kuvvet → bileşenler → bileşke → dengeleyen dördüncü kuvvet ----------
    // yönler (+x doğu, +y kuzey; birim vektörler 3-4-5 üçgeninden): her kurgu için 3 yön
    const DIRS = {
      1: [[1, 0], [0.8, 0.6], [0, -1]], 2: [[0, 1], [-1, 0], [0.6, -0.8]], 3: [[-0.8, 0.6], [0.6, 0.8], [0, -1]], 4: [[1, 0], [-0.6, 0.8], [-0.8, -0.6]], 5: [[0, 1], [0.8, -0.6], [-1, 0]],
    };
    const MS = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60];
    const rows4 = (k) => {
      const out = [], D = DIRS[k];
      for (const a of MS) for (const b of MS) for (const c of MS) {
        const Sx = a * D[0][0] + b * D[1][0] + c * D[2][0], Sy = a * D[0][1] + b * D[1][1] + c * D[2][1], R = Math.sqrt(Sx * Sx + Sy * Sy);
        if (!Number.isInteger(Math.round(R * 1e9) / 1e9) || Math.abs(Sx) < 1e-9 || Math.abs(Sy) < 1e-9) continue;
        const set = new Set([R, a + b + c, Math.abs(Sx), Math.abs(Sy), Math.abs(Sx) + Math.abs(Sy)].map((x) => Math.round(x * 1e6)));
        if (set.size === 5 && (a !== b || b !== c) && Math.max(a, b, c) <= 4 * Math.min(a, b, c)) out.push([a, b, c, Math.round(R)]);
      }
      return rr(out, (r) => r[3], k, 24);
    };
    const dvars = (k) => {
      const R4 = rows4(k), D = DIRS[k], cf = (j, ax) => D[j][ax];
      return { p: { values: R4.map((_, i) => i + 1) }, m1: pickL("p", R4.map((r) => r[0])), m2: pickL("p", R4.map((r) => r[1])), m3: pickL("p", R4.map((r) => r[2])),
        Sx: "m1 * " + cf(0, 0) + " + m2 * " + cf(1, 0) + " + m3 * " + cf(2, 0), Sy: "m1 * " + cf(0, 1) + " + m2 * " + cf(1, 1) + " + m3 * " + cf(2, 1), R: "sqrt(Sx * Sx + Sy * Sy)" };
    };
    const d4 = ["m1 + m2 + m3", "abs(Sx)", "abs(Sy)", "abs(Sx) + abs(Sy)"];
    const d4st = (k) => { const D = DIRS[k], c = (j, ax, m) => "{=" + m + " * " + D[j][ax] + "}"; return X((w) => [
      w("Üç kuvveti doğu (+x) ve kuzey (+y) bileşenlerine ayıralım (3-4-5 üçgeni: 0,6 ve 0,8). F₁ = (" + c(0, 0, "m1") + "; " + c(0, 1, "m1") + "), F₂ = (" + c(1, 0, "m2") + "; " + c(1, 1, "m2") + "), F₃ = (" + c(2, 0, "m3") + "; " + c(2, 1, "m3") + ") N.",
        "Resolve the three forces into east (+x) and north (+y) components (3-4-5 triangle: 0.6 and 0.8). F₁ = (" + c(0, 0, "m1") + "; " + c(0, 1, "m1") + "), F₂ = (" + c(1, 0, "m2") + "; " + c(1, 1, "m2") + "), F₃ = (" + c(2, 0, "m3") + "; " + c(2, 1, "m3") + ") N.",
        "Wir zerlegen die drei Kräfte in Ost- (+x) und Nord-Komponenten (+y) (3-4-5-Dreieck: 0,6 und 0,8). F₁ = (" + c(0, 0, "m1") + "; " + c(0, 1, "m1") + "), F₂ = (" + c(1, 0, "m2") + "; " + c(1, 1, "m2") + "), F₃ = (" + c(2, 0, "m3") + "; " + c(2, 1, "m3") + ") N."),
      w("Bileşenleri ayrı ayrı toplarız: ΣFₓ = {Sx} N, ΣFᵧ = {Sy} N. Denge için dördüncü kuvvet bu bileşkenin tersi olmalıdır.", "Sum the components separately: ΣFₓ = {Sx} N, ΣFᵧ = {Sy} N. For equilibrium the fourth force must be the opposite of this resultant.", "Die Komponenten werden getrennt addiert: ΣFₓ = {Sx} N, ΣFᵧ = {Sy} N. Im Gleichgewicht muss die vierte Kraft das Gegenteil dieser Resultierenden sein."),
      w("Büyüklüğü F₄ = √({Sx}² + {Sy}²) = {R} N.", "Its magnitude is F₄ = √({Sx}² + {Sy}²) = {R} N.", "Ihr Betrag ist F₄ = √({Sx}² + {Sy}²) = {R} N."),
    ]); };
    const fz = (k, ikon, adlar) => (v, f) => kFig(f, { ikon, F: [0, 1, 2].map((j) => ({ ac: Math.atan2(DIRS[k][j][1], DIRS[k][j][0]) / D2R, F: [v.m1, v.m2, v.m3][j], ad: adlar ? adlar[j] : "F_" + (j + 1) })) });
    const dk = (k, ikon, tx, adlar) => ({ vars: dvars(k), answer: "R", distractors: d4, unit: "N", figure: fz(k, ikon, adlar), text: tx, steps: d4st(k) });
    QB.add({
      id: "fiz11-vektor-dorduncu-kuvvet-denge", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-dik-kuvvet", outcome: "FİZ.11.1.5", beceri: ["KB2.14"], // serbest cisim diyagramı
      unit: "N", decimals: 0,
      scenarios: [
        dk(1, "crate", X((w) => w("Düz bir zeminde duran bir sandığa üç kişi yatay kuvvet uyguluyor: F₁ = {m1} N doğuya, F₂ = {m2} N doğu ile 37° yapacak biçimde kuzeydoğuya, F₃ = {m3} N güneye (üstten görünüş; sin 37° = 0,6, cos 37° = 0,8). Sandığı hareketsiz tutmak için dördüncü bir kişinin uygulaması gereken yatay kuvvetin büyüklüğü kaç N'dir? (Sürtünme ihmal edilecektir.)",
          "Three people apply horizontal forces to a crate on level ground: F₁ = {m1} N east, F₂ = {m2} N north-east at 37° to east, F₃ = {m3} N south (top view; sin 37° = 0.6, cos 37° = 0.8). What is the magnitude of the horizontal force a fourth person must apply to keep the crate at rest? (Neglect friction.)",
          "Drei Personen üben waagerechte Kräfte auf eine Kiste auf ebenem Boden aus: F₁ = {m1} N nach Osten, F₂ = {m2} N nach Nordosten im Winkel von 37° zu Osten, F₃ = {m3} N nach Süden (Draufsicht; sin 37° = 0,6, cos 37° = 0,8). Wie groß muss die waagerechte Kraft einer vierten Person sein, damit die Kiste in Ruhe bleibt? (Reibung vernachlässigen.)"))),
        dk(2, "boat", X((w) => w("Bir tekne, rıhtıma bağlı üç halatın gerginlik kuvvetleriyle yerinde tutuluyor: F₁ = {m1} N kuzeye, F₂ = {m2} N batıya, F₃ = {m3} N doğu ile 53° yapacak biçimde güneydoğuya (üstten görünüş; sin 53° = 0,8, cos 53° = 0,6). Teknenin dengede kalması için dördüncü bir halatın uygulaması gereken kuvvetin büyüklüğü kaç N'dir?",
          "A boat is held in place by the tension forces of three mooring ropes: F₁ = {m1} N north, F₂ = {m2} N west, F₃ = {m3} N south-east at 53° to east (top view; sin 53° = 0.8, cos 53° = 0.6). What is the magnitude of the force a fourth rope must apply to keep the boat in equilibrium?",
          "Ein Boot wird von den Zugkräften dreier Festmacherleinen an Ort und Stelle gehalten: F₁ = {m1} N nach Norden, F₂ = {m2} N nach Westen, F₃ = {m3} N nach Südosten im Winkel von 53° zu Osten (Draufsicht; sin 53° = 0,8, cos 53° = 0,6). Wie groß muss die Kraft einer vierten Leine sein, damit das Boot im Gleichgewicht bleibt?"))),
        dk(3, "kure", X((w) => w("Uzayda sabit hızla ilerleyen bir uzay aracına üç itici motor aynı düzlemde itki uyguluyor: F₁ = {m1} N batı ile 37° yapacak biçimde kuzeybatıya, F₂ = {m2} N doğu ile 53° yapacak biçimde kuzeydoğuya, F₃ = {m3} N güneye (şekil; sin 37° = 0,6, sin 53° = 0,8). Aracın hızının değişmemesi için dördüncü bir motorun uygulaması gereken itkinin büyüklüğü kaç N'dir?",
          "Three thrusters apply thrust in one plane to a spacecraft moving at constant velocity in space: F₁ = {m1} N north-west at 37° to west, F₂ = {m2} N north-east at 53° to east, F₃ = {m3} N south (figure; sin 37° = 0.6, sin 53° = 0.8). What is the magnitude of thrust a fourth thruster must apply so that the craft's velocity does not change?",
          "Drei Triebwerke üben in einer Ebene Schub auf ein Raumfahrzeug aus, das sich im Weltraum mit konstanter Geschwindigkeit bewegt: F₁ = {m1} N nach Nordwesten im Winkel von 37° zu Westen, F₂ = {m2} N nach Nordosten im Winkel von 53° zu Osten, F₃ = {m3} N nach Süden (Abbildung; sin 37° = 0,6, sin 53° = 0,8). Wie groß muss der Schub eines vierten Triebwerks sein, damit sich die Geschwindigkeit nicht ändert?"))),
        dk(4, "sled", X((w) => w("Düz bir kar zemininde duran bir kızağı üç köpek çekiyor: F₁ = {m1} N doğuya, F₂ = {m2} N batı ile 53° yapacak biçimde kuzeybatıya, F₃ = {m3} N batı ile 37° yapacak biçimde güneybatıya (üstten görünüş; sin 37° = 0,6, cos 37° = 0,8). Kızağı hareketsiz tutmak için dördüncü bir kişinin uygulaması gereken yatay kuvvetin büyüklüğü kaç N'dir? (Sürtünme ihmal edilecektir.)",
          "Three dogs pull a sled standing on level snow: F₁ = {m1} N east, F₂ = {m2} N north-west at 53° to west, F₃ = {m3} N south-west at 37° to west (top view; sin 37° = 0.6, cos 37° = 0.8). What is the magnitude of the horizontal force a fourth person must apply to keep the sled at rest? (Neglect friction.)",
          "Drei Hunde ziehen einen Schlitten auf ebenem Schnee: F₁ = {m1} N nach Osten, F₂ = {m2} N nach Nordwesten im Winkel von 53° zu Westen, F₃ = {m3} N nach Südwesten im Winkel von 37° zu Westen (Draufsicht; sin 37° = 0,6, cos 37° = 0,8). Wie groß muss die waagerechte Kraft einer vierten Person sein, damit der Schlitten in Ruhe bleibt? (Reibung vernachlässigen.)"))),
        dk(5, "puck", X((w) => w("Hava hokeyi masasında durmakta olan bir diske üç oyuncu aynı anda yatay vuruş uyguluyor: F₁ = {m1} N kuzeye, F₂ = {m2} N doğu ile 37° yapacak biçimde güneydoğuya, F₃ = {m3} N batıya (üstten görünüş; sin 37° = 0,6, cos 37° = 0,8). Diskin yerinde kalması için dördüncü bir oyuncunun uygulaması gereken kuvvetin büyüklüğü kaç N'dir? (Sürtünme yok.)",
          "Three players hit a puck at rest on an air-hockey table at the same time with horizontal forces: F₁ = {m1} N north, F₂ = {m2} N south-east at 37° to east, F₃ = {m3} N west (top view; sin 37° = 0.6, cos 37° = 0.8). What is the magnitude of the force a fourth player must apply so that the puck stays where it is? (No friction.)",
          "Drei Spieler schlagen gleichzeitig mit waagerechten Kräften auf einen ruhenden Puck auf einem Airhockey-Tisch: F₁ = {m1} N nach Norden, F₂ = {m2} N nach Südosten im Winkel von 37° zu Osten, F₃ = {m3} N nach Westen (Draufsicht; sin 37° = 0,6, cos 37° = 0,8). Wie groß muss die Kraft eines vierten Spielers sein, damit der Puck an seinem Platz bleibt? (Keine Reibung.)"))),
      ],
    });

    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // <<< aile20-vektor SON
})();
