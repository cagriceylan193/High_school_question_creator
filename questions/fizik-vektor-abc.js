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
    figure: (v, f) => {
      const c = 20, x0 = 10, y0 = 8, cols = 16, rows = 6;
      const s = f.svg(x0 * 2 + cols * c, y0 + rows * c + 30);
      s.add(f.grid(x0, y0, cols, rows, c));
      const vecs = [["K", v.Kx, v.Ky], ["L", v.Lx, v.Ly], ["M", v.Mx, v.My]];
      vecs.forEach(([name, dx, dy], i) => {
        const base = 1 + 5 * i;
        const sc = dx >= 0 ? base + Math.floor((4 - dx) / 2) : base + 4 - Math.floor((4 + dx) / 2);
        const sr = dy > 0 ? 5 - Math.floor((4 - dy) / 2) : dy < 0 ? 1 + Math.floor((4 + dy) / 2) : 3;
        const X1 = x0 + sc * c, Y1 = y0 + sr * c, X2 = X1 + dx * c, Y2 = Y1 - dy * c;
        const L = Math.hypot(X2 - X1, Y2 - Y1), nx = -(Y2 - Y1) / L, ny = (X2 - X1) / L;
        s.add(f.dot(X1, Y1, 2.5), f.arrow(X1, Y1, X2, Y2, "acc"),
          f.text((X1 + X2) / 2 + 11 * nx, (Y1 + Y2) / 2 + 11 * ny, name, { cls: "b" }));
      });
      s.add(f.text(x0, y0 + rows * c + 16, f.t({ tr: "1 kare kenarı = ", en: "1 square side = ", de: "1 Kästchenseite = " }) + f.$("s") + " N", { cls: "mut", a: "start" }));
      return s;
    },
  });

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
  });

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
    lures: [["t3", "t2", "1 - t1"]],
    text: T(
      "Rüzgârsız bir havada yağmur damlaları yere göre {vy} m/s sabit süratle düşey doğrultuda düşüyor. Yatay ve düz bir yolda bir {if:w == 1|yaya|{if:w == 2|koşucu|bisikletli}} {vx} m/s sabit süratle {if:yon == 0|doğuya|batıya} doğru ilerliyor ve şemsiyesini, sapı damlaların kendisine göre geliş doğrultusuna paralel olacak biçimde tutuyor. Buna göre,",
      "On a windless day, raindrops fall vertically at a constant {vy} m/s relative to the ground. On a straight, level road a {if:w == 1|pedestrian|{if:w == 2|runner|cyclist}} moves {if:yon == 0|east|west} at a constant {vx} m/s and holds the umbrella so that its handle is parallel to the direction from which the drops arrive relative to the {if:w == 1|pedestrian|{if:w == 2|runner|cyclist}}.",
      "An einem windstillen Tag fallen Regentropfen mit konstant {vy} m/s relativ zum Boden senkrecht nach unten. Auf einer geraden, ebenen Straße bewegt sich ein {if:w == 1|Fußgänger|{if:w == 2|Läufer|Radfahrer}} mit konstant {vx} m/s nach {if:yon == 0|Osten|Westen} und hält den Schirm so, dass der Stock parallel zu der Richtung ist, aus der die Tropfen relativ zu ihm kommen.",
    ),
  });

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
    figure: (v, f) => {
      const s = f.svg(330, 112);
      const dir = (y) => f.t([null,
        { tr: "doğu", en: "east", de: "Osten" }, { tr: "batı", en: "west", de: "Westen" },
        { tr: "kuzey", en: "north", de: "Norden" }, { tr: "güney", en: "south", de: "Süden" }][y]);
      s.add(f.table(10, 8, [150, 50, 50, 50], 32, [
        [f.t({ tr: "Araç", en: "Vehicle", de: "Fahrzeug" }), "K", "L", "M"],
        [f.t({ tr: "Hareket yönü", en: "Direction", de: "Richtung" }), dir(v.yK), dir(v.yL), dir(v.yM)],
        [f.t({ tr: "Sürat (km/sa)", en: "Speed (km/h)", de: "Betrag (km/h)" }), f.n(v.vK), f.n(v.vL), f.n(v.vM)],
      ]));
      return s;
    },
  });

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
    figure: (v, f) => {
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
        f.line(px, py, px, py + 8), f.rect(px - 11, py + 8, 22, 18, "obj", 4),
        f.dashed(ox, oy, ox, py), f.dashed(ox, py, px, py),
        f.dimH(ox, px, py + 40, "a = " + f.$("a") + " cm", true),
        f.dimV(ox - 22, oy, py, "b = " + f.$("b") + " cm", true),
      );
      return s;
    },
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
  });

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
})();
