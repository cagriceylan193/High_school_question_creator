// FİZİK · Hareket kavramları — Maarif 2026, 9. sınıf (FİZ.9.2.6 hareketin temel kavramları, FİZ.9.2.7 hareket türleri):
//   1) raydaki depo robotu: sayı doğrusunda alınan yol / yer değiştirme (şekilli, mc),
//   2) dikdörtgen parkta yürüyüş: ortalama sürat – ortalama hız yargıları (şekilli, statements),
//   3) öteleme / dönme / titreşim sınıflaması (statements),
//   4) iki etaplı teslimat turlarında ortalama sürat sıralaması (tablolu, order).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "hareket", grade: 9, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  // k değişkenine göre listedeki metni seçer (iç içe olmayan {if:…} dizisi)
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const selT = (k, tr, en, de) => T(sel(k, tr), sel(k, en), sel(k, de));

  const oc = QB.MAARIF && QB.MAARIF.outcomes["FİZ.9.2.7"];
  if (oc && !oc.en) Object.assign(oc, { en: "Classifying types of motion", de: "Bewegungsarten klassifizieren" });

  // ---------- 1) Depo robotu: sayı doğrusunda yol ve yer değiştirme (şekilli, FİZ.9.2.6) ----------
  // Yol = etap büyüklüklerinin toplamı; yer değiştirme = son konum − ilk konum (işaretli).
  // Çeldiriciler: |yer değiştirme|, son konum (konum ≠ yer değiştirme), son etabı unutmak, ters işaret.
  add({
    id: "fiz9-hareket-robot-ray-yol-yerdegistirme", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      xK: { min: -7, max: 7 }, xL: { min: -8, max: 8 }, xM: { min: -8, max: 8 }, xN: { min: -8, max: 8 },
      q: { values: [1, 2] },
      P: "abs(xL - xK) + abs(xM - xL) + abs(xN - xM)",
      D: "xN - xK",
      A: "if(q == 1, P, D)",
      d1: "if(q == 1, abs(D), -D)",
      d2: "if(q == 1, abs(xN), xN)",
      d3: "if(q == 1, P - abs(xN - xM), P)",
      d4: "if(q == 1, abs(xL) + abs(xM) + abs(xN), xN + xK)",
    },
    where: [
      "xK != 0", "xK != xL", "xK != xM", "xK != xN", "xL != xM", "xL != xN", "xM != xN",
      "(xL - xK) * (xM - xL) < 0 or (xM - xL) * (xN - xM) < 0",
      "D != 0", "P <= 36",
      ...distinct(["A", "d1", "d2", "d3", "d4"], 0),
    ],
    answer: "A", decimals: 0, unit: "m",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir depoda yük taşıyan bir robot, düz bir ray üzerinde hareket ediyor. Şekildeki sayılar, raydaki noktaların 0 noktasına göre konumlarını metre cinsinden gösterir; sağ yön (+) yön kabul edilmiştir. Robot K noktasından harekete başlıyor; önce L noktasına, oradan M noktasına, en son da N noktasına gidip duruyor. Buna göre robotun K'den N'ye kadar {if:q == 1|aldığı toplam yol kaç metredir?|yer değiştirmesi kaç metredir? (Yönünü işaretiyle belirtiniz.)}",
      "A robot that carries goods in a warehouse moves along a straight rail. The numbers in the figure give the positions of points on the rail, in metres, measured from point 0; the direction to the right is taken as positive (+). The robot starts at point K, goes first to L, then to M, and finally to N, where it stops. From K to N, {if:q == 1|what total distance does the robot travel, in metres?|what is the robot's displacement, in metres? (Show its direction with the sign.)}",
      "Ein Lagerroboter bewegt sich auf einer geraden Schiene. Die Zahlen in der Abbildung geben die Orte der Punkte auf der Schiene in Metern bezogen auf den Punkt 0 an; die Richtung nach rechts ist positiv (+). Der Roboter startet in K, fährt zuerst nach L, dann nach M und schließlich nach N, wo er anhält. {if:q == 1|Welchen Gesamtweg in Metern legt der Roboter von K bis N zurück?|Wie groß ist die Verschiebung (Ortsänderung) des Roboters von K bis N in Metern? (Gib die Richtung durch das Vorzeichen an.)}",
    ),
    figure: (v, f) => {
      const w2 = !!f.dimHalo, s = f.svg(w2 ? 380 : 340, 150);
      const y0 = 104, u = 18, x0 = 170, X = (p) => x0 + p * u;
      s.add(f.arrow(X(-8.8), y0, X(8.9), y0), w2 ? f.text(X(8.9) + 6, y0, "x (m)", { a: "start", size: 11 }) : f.text(X(8.9) + 4, y0 - 12, "x (m)", { a: "end", size: 11 }));
      for (let p = -8; p <= 8; p++) {
        s.add(f.line(X(p), y0 - (p % 2 === 0 ? 5 : 3), X(p), y0 + (p % 2 === 0 ? 5 : 3), p % 2 === 0 ? "ln" : "thin"));
        if (p % 2 === 0) s.add(f.text(X(p), y0 + 15, f.n(p), { cls: "mut", size: 10 }));
      }
      const P = [["K", v.xK], ["L", v.xL], ["M", v.xM], ["N", v.xN]];
      P.forEach(([n, p]) => s.add(f.dot(X(p), y0, 3.5), f.text(X(p), y0 + 31, n, { cls: "b" })));
      for (let i = 0; i < 3; i++) {
        const a = P[i][1], b = P[i + 1][1], yy = y0 - 22 - 22 * i;
        s.add(f.dashed(X(a), yy, X(a), y0 - 4), f.arrow(X(a), yy, X(b), yy, "acc"));
        s.add(f.text(X(a) - 8 * Math.sign(b - a), yy - 7, String(i + 1), { cls: "mut", size: 10 }));
      }
      return s;
    },
  });

  // ---------- 2) Dikdörtgen parkta yürüyüş: ortalama sürat ve ortalama hız (şekilli, FİZ.9.2.6) ----------
  // Ortalama sürat = yol / süre; ortalama hız = yer değiştirme / süre. Yanılgılı öğrenci ikisini karıştırır
  // ve sabit süratli hareketi sabit hızlı sanır (lure: her yargıda ters karar).
  add({
    id: "fiz9-hareket-park-surat-hiz-yargi", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      p: { min: 1, max: 5 },
      a: "pick(p, 60, 90, 120, 150, 300)", b: "pick(p, 80, 120, 160, 200, 400)", c: "pick(p, 100, 150, 200, 250, 500)",
      r: { values: [1, 2, 3] },
      t: { values: [40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400] },
      yol: "pick(r, a + b, 2 * a + b, 2 * a + 2 * b)",
      yd: "pick(r, c, b, 0)",
      vs: "yol / t", vh: "yd / t",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, c3: { values: [1, 2] },
      t3: "c3 == 1",
    },
    where: [isInt("100 * vs"), isInt("100 * vh"), "vs <= 4", "vs >= 0.5"],
    statements: [
      { text: T("Yürüyüşçünün ortalama sürati {if:s1|{vs}|{vh}} m/s'dir.",
        "The walker's average speed is {if:s1|{vs}|{vh}} m/s.",
        "Die Durchschnittsgeschwindigkeit (mittlere Bahngeschwindigkeit) der Spaziergängerin beträgt {if:s1|{vs}|{vh}} m/s."), truth: "s1" },
      { text: T("Yürüyüşçünün ortalama hızının büyüklüğü {if:s2|{vh}|{vs}} m/s'dir.",
        "The magnitude of the walker's average velocity is {if:s2|{vh}|{vs}} m/s.",
        "Der Betrag der mittleren Geschwindigkeit (Verschiebung durch Zeit) der Spaziergängerin beträgt {if:s2|{vh}|{vs}} m/s."), truth: "s2" },
      { text: T("{if:c3 == 1|Yürüyüşçünün sürati sabit olduğu hâlde köşelerde hareket yönü değiştiği için hızı değişmiştir.|Yürüyüşçü her kenarı aynı süratle yürüdüğü için hızı hareket boyunca değişmemiştir.}",
        "{if:c3 == 1|Although the walker's speed is constant, the velocity has changed, because the direction of motion changes at the corners.|Since the walker covers every side at the same speed, the velocity does not change during the motion.}",
        "{if:c3 == 1|Obwohl der Betrag der Geschwindigkeit konstant ist, hat sich die Geschwindigkeit geändert, weil sich an den Ecken die Bewegungsrichtung ändert.|Da die Spaziergängerin jede Seite gleich schnell geht, ändert sich ihre Geschwindigkeit während der Bewegung nicht.}"), truth: "t3" },
    ],
    lures: [["if(s1 + s2 + t3 == 3, 1, 1 - s1)", "1 - s2", "1 - t3"]],   // üçü doğruyken yanılgı boş kalmasın
    text: T(
      "Dikdörtgen biçimli bir parkın kenarları AB = {a} m ve BC = {b} m'dir. Bir yürüyüşçü A köşesinden başlayıp parkın kenarları boyunca sabit süratle {if:r == 1|A → B → C yolunu|{if:r == 2|A → B → C → D yolunu|A → B → C → D → A yolunu (bir tam tur)}} {t} saniyede yürüyor. Buna göre,",
      "A rectangular park has sides AB = {a} m and BC = {b} m. A walker starts at corner A and, moving along the sides of the park at constant speed, walks the route {if:r == 1|A → B → C|{if:r == 2|A → B → C → D|A → B → C → D → A (one full lap)}} in {t} seconds. Accordingly,",
      "Ein rechteckiger Park hat die Seiten AB = {a} m und BC = {b} m. Eine Spaziergängerin startet in der Ecke A und geht mit gleichbleibendem Tempo entlang der Parkseiten den Weg {if:r == 1|A → B → C|{if:r == 2|A → B → C → D|A → B → C → D → A (eine volle Runde)}} in {t} Sekunden.",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 190);
      const k = Math.min(200 / v.a, 120 / v.b), W = v.a * k, H = v.b * k;
      const x0 = 50, y0 = 160;
      const A = [x0, y0], B = [x0 + W, y0], C = [x0 + W, y0 - H], D = [x0, y0 - H];
      s.add(f.poly([A, B, C, D], "obj"));
      s.add(f.text(A[0] - 10, A[1] + 8, "A", { cls: "b" }), f.text(B[0] + 10, B[1] + 8, "B", { cls: "b" }),
        f.text(C[0] + 10, C[1] - 8, "C", { cls: "b" }), f.text(D[0] - 10, D[1] - 8, "D", { cls: "b" }));
      s.add(f.text((A[0] + B[0]) / 2, y0 + 14, f.$("a") + " m", { cls: "mut" }), f.text(B[0] + 8, (B[1] + C[1]) / 2, f.$("b") + " m", { cls: "mut", a: "start" }));
      const route = [A, B, C, D, A].slice(0, v.r + 2);
      const inset = 8, cx = x0 + W / 2, cy = y0 - H / 2;
      const In = ([x, y]) => [x + Math.sign(cx - x) * inset, y + Math.sign(cy - y) * inset];
      for (let i = 0; i < route.length - 1; i++) {
        const p = In(route[i]), q = In(route[i + 1]);
        s.add(f.arrow(p[0], p[1], q[0], q[1], "acc"));
      }
      return s;
    },
  });

  // ---------- 3) Hareket türleri: öteleme / dönme / titreşim (FİZ.9.2.7) ----------
  const EX_TR = [
    "Katlar arasında düşey doğrultuda aşağı inen bir asansör kabininin hareketi",
    "Düz ve yatay bir masada itilip kaydırılan bir kitabın hareketi",
    "Düz bir hat boyunca ilerleyen bir yük vagonunun gövdesinin hareketi",
    "Çalışan bir tavan vantilatörünün pervanesinin hareketi",
    "Rüzgârda dönen bir rüzgâr türbininin kanatlarının hareketi",
    "Çalışmakta olan bir çamaşır makinesinin tamburunun hareketi",
    "Çekilip bırakılan bir gitar telinin hareketi",
    "Tokmakla vurulan bir diyapazonun kollarının hareketi",
    "Bir yaya asılı cismin aşağı çekilip bırakıldıktan sonraki hareketi",
  ];
  const EX_EN = [
    "The motion of a lift car moving vertically down between floors",
    "The motion of a book pushed so that it slides across a flat, horizontal table",
    "The motion of the body of a freight wagon travelling along a straight track",
    "The motion of the blades of a running ceiling fan",
    "The motion of the blades of a wind turbine turning in the wind",
    "The motion of the drum of a running washing machine",
    "The motion of a guitar string that is plucked and released",
    "The motion of the prongs of a tuning fork struck with a mallet",
    "The motion of a body hanging on a spring after it is pulled down and released",
  ];
  const EX_DE = [
    "Die Bewegung einer Aufzugskabine, die senkrecht zwischen den Stockwerken nach unten fährt,",
    "Die Bewegung eines Buches, das über einen ebenen, waagerechten Tisch geschoben wird,",
    "Die Bewegung des Aufbaus eines Güterwagens auf einer geraden Strecke",
    "Die Bewegung der Flügel eines laufenden Deckenventilators",
    "Die Bewegung der Rotorblätter einer Windkraftanlage, die sich im Wind drehen,",
    "Die Bewegung der Trommel einer laufenden Waschmaschine",
    "Die Bewegung einer gezupften und losgelassenen Gitarrensaite",
    "Die Bewegung der Zinken einer mit einem Hammer angeschlagenen Stimmgabel",
    "Die Bewegung eines an einer Feder hängenden Körpers, nachdem er nach unten gezogen und losgelassen wurde,",
  ];
  const KIND_TR = ["öteleme", "dönme", "titreşim"], KIND_EN = ["translational", "rotational", "vibrational (oscillating)"], KIND_DE = ["eine Translationsbewegung", "eine Rotationsbewegung", "eine Schwingung"];
  const typeStmt = (j) => ({
    text: T(
      `${sel("e" + j, EX_TR)}, ${sel("c" + j, KIND_TR)} hareketine örnektir.`,
      `${sel("e" + j, EX_EN)} is an example of ${sel("c" + j, KIND_EN)} motion.`,
      `${sel("e" + j, EX_DE)} ist ein Beispiel für ${sel("c" + j, KIND_DE)}.`),
    truth: `c${j} == ceil(e${j} / 3)`,
  });
  add({
    id: "fiz9-hareket-turleri-siniflama-yargi", level: 1,
    outcome: "FİZ.9.2.7", beceri: ["FBAB2"],
    vars: {
      e1: { min: 1, max: 9 }, e2: { min: 1, max: 9 }, e3: { min: 1, max: 9 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      o1: { values: [1, 2] }, o2: { values: [1, 2] }, o3: { values: [1, 2] },
      c1: "if(s1, ceil(e1 / 3), ((ceil(e1 / 3) - 1 + o1) % 3) + 1)",
      c2: "if(s2, ceil(e2 / 3), ((ceil(e2 / 3) - 1 + o2) % 3) + 1)",
      c3: "if(s3, ceil(e3 / 3), ((ceil(e3 / 3) - 1 + o3) % 3) + 1)",
    },
    where: ["e1 != e2", "e1 != e3", "e2 != e3", "ceil(e1 / 3) != ceil(e2 / 3) or ceil(e2 / 3) != ceil(e3 / 3)"],
    statements: [typeStmt(1), typeStmt(2), typeStmt(3)],
    text: T(
      "Hareketler; cismin bütün noktalarının aynı yönde eşit yer değiştirdiği öteleme, cismin bir eksen çevresinde döndüğü dönme ve bir denge konumu çevresinde gidip gelinen titreşim hareketi olarak sınıflandırılabilir. Buna göre,",
      "Motions can be classified as translational (every point of the body has the same displacement), rotational (the body turns about an axis) and vibrational (the body moves back and forth about an equilibrium position).",
      "Bewegungen lassen sich einteilen in Translation (alle Punkte des Körpers werden gleich verschoben), Rotation (der Körper dreht sich um eine Achse) und Schwingung (der Körper bewegt sich um eine Gleichgewichtslage hin und her).",
    ),
  });

  // ---------- 4) İki etaplı teslimat: ortalama sürat sıralaması (tablolu, FİZ.9.2.6) ----------
  // Ortalama sürat = toplam yol / toplam süre. Yanılgı: etap süratlerinin aritmetik ortalaması.
  const row = (X) => ({
    [`t${X}`]: `d1${X} / v1${X} + d2${X} / v2${X}`,
    [`o${X}`]: `(d1${X} + d2${X}) / (d1${X} / v1${X} + d2${X} / v2${X})`,
    [`m${X}`]: `(v1${X} + v2${X}) / 2`,
  });
  const V = { values: [10, 12, 15, 20, 24, 30] }, Dd = { values: [3, 4, 6, 8, 9, 12] };
  add({
    id: "fiz9-hareket-kurye-ortalama-surat-siralama", level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      d1K: Dd, v1K: V, d2K: Dd, v2K: V,
      d1L: Dd, v1L: V, d2L: Dd, v2L: V,
      d1M: Dd, v1M: V, d2M: Dd, v2M: V,
      ...row("K"), ...row("L"), ...row("M"),
    },
    where: [
      "v1K != v2K", "v1L != v2L", "v1M != v2M",
      "abs(oK - oL) > 0.05", "abs(oL - oM) > 0.05", "abs(oK - oM) > 0.05",
      "abs(mK - mL) > 0.05", "abs(mL - mM) > 0.05", "abs(mK - mM) > 0.05",
    ],
    items: { K: "oK", L: "oL", M: "oM" },
    lures: [{ K: "mK", L: "mL", M: "mM" }],
    symbol: "v",
    text: T(
      "Bisikletli üç kurye (K, L ve M), birer teslimat turunu iki etapta tamamlıyor. Tabloda x<sub>1</sub>, x<sub>2</sub> etapların uzunluklarını, v<sub>1</sub>, v<sub>2</sub> ise etaplardaki sabit süratleri göstermektedir (teslimat sırasında beklenen süre ihmal edilecektir). Kuryelerin tüm tur boyunca ortalama süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir?",
      "Three cycle couriers (K, L and M) each complete a delivery round in two stages. In the table x<sub>1</sub>, x<sub>2</sub> are the lengths of the stages and v<sub>1</sub>, v<sub>2</sub> the constant speeds on them (time spent at the drop-off is neglected). How are the couriers' average speeds over the whole round, v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub>, related?",
      "Drei Fahrradkuriere (K, L und M) legen je eine Liefertour in zwei Etappen zurück. In der Tabelle sind x<sub>1</sub>, x<sub>2</sub> die Längen der Etappen und v<sub>1</sub>, v<sub>2</sub> die konstanten Tempos darauf (die Zeit bei der Übergabe wird vernachlässigt). Wie verhalten sich die Durchschnittsgeschwindigkeiten v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub> über die ganze Tour?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 136), w2 = !!f.dimHalo;
      const kmh = f.t({ tr: "km/sa", en: "km/h", de: "km/h" });
      s.add(f.table(4, 8, w2 ? [50, 64, 74, 64, 84] : [58, 68, 70, 68, 70], 30, [
        [f.t({ tr: "Kurye", en: "Courier", de: "Kurier" }), "x_1 (km)", "v_1 (" + kmh + ")", "x_2 (km)", "v_2 (" + kmh + ")"],
        ["K", f.n(v.d1K), f.n(v.v1K), f.n(v.d2K), f.n(v.v2K)],
        ["L", f.n(v.d1L), f.n(v.v1L), f.n(v.d2L), f.n(v.v2L)],
        ["M", f.n(v.d1M), f.n(v.v1M), f.n(v.d2M), f.n(v.v2M)],
      ]));
      return s;
    },
  });

  // ---------- 5) Yazılı: asansörün düşey konum ekseninde hareketi (FİZ.9.2.6) ----------
  // Konum ekseni düşey, zemin kat tabanı 0, yukarı (+); her kat 3 m. Yön değiştiren iki yolculuk.
  QB.add({
    id: "yazili-hareket-asansor-konum-surat-hiz", subject: "fizik", topic: "hareket", grade: 9, level: 2,
    outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    vars: {
      f0: { min: -2, max: 7 }, f1: { min: -2, max: 7 }, f2: { min: -2, max: 7 },
      u: { values: [1.5, 2, 2.5, 3] }, w: { values: [10, 12, 15, 20, 24, 30] },
      x0: "3 * f0", x1: "3 * f1", x2: "3 * f2",
      yd: "x2 - x0", yol: "abs(x1 - x0) + abs(x2 - x1)",
      t1: "abs(x1 - x0) / u", t2: "abs(x2 - x1) / u", Tt: "t1 + w + t2",
      vs: "yol / Tt", vh: "abs(yd) / Tt",
    },
    where: ["(f1 - f0) * (f2 - f1) < 0", "f0 != f2", isInt("10 * t1"), isInt("10 * t2"), isInt("100 * vs"), isInt("100 * vh"), "f1 != 0"],
    text: T(
      "Bir alışveriş merkezindeki asansörün konumu, zemin katın tabanı başlangıç noktası (0) ve yukarı yön (+) alınarak metre cinsinden ölçülüyor; her kat 3 m yüksekliğindedir. Katlar zemin kat 0 olmak üzere yukarı doğru 1, 2, 3, …, bodrum katlar ise −1, −2 diye numaralandırılmıştır. Asansör {f0} numaralı kattan harekete başlıyor, {f1} numaralı katta {w} s bekliyor, sonra {f2} numaralı kata gidip duruyor. Asansör hareket ederken sürati {u} m/s'dir (hızlanma ve yavaşlama süreleri önemsizdir). Buna göre aşağıdaki soruları cevaplayınız.",
      "The position of a lift in a shopping centre is measured in metres, with the floor of the ground level as the origin (0) and upwards as positive; each storey is 3 m high. The levels are numbered 0 for the ground floor, 1, 2, 3, … upwards and −1, −2 for the basements. The lift starts at level {f0}, waits {w} s at level {f1}, then travels to level {f2} and stops. While moving, the lift has a speed of {u} m/s (the times for speeding up and slowing down are negligible). Answer the following questions.",
      "Die Position eines Aufzugs in einem Einkaufszentrum wird in Metern gemessen; der Boden des Erdgeschosses ist der Nullpunkt (0), nach oben ist positiv; jedes Stockwerk ist 3 m hoch. Die Ebenen sind nummeriert: Erdgeschoss 0, nach oben 1, 2, 3, …, Untergeschosse −1, −2. Der Aufzug startet in Ebene {f0}, wartet {w} s in Ebene {f1}, fährt dann in Ebene {f2} und hält. Während der Fahrt hat er das Tempo {u} m/s (Anfahr- und Bremszeiten sind vernachlässigbar). Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const lo = Math.min(v.f0, v.f1, v.f2, 0) - 1, hi = Math.max(v.f0, v.f1, v.f2, 0) + 1;
      const step = Math.min(22, 200 / (hi - lo));
      const H = (hi - lo) * step + 30, s = f.svg(320, Math.round(H));
      const Y = (fl) => 15 + (hi - fl) * step, ax = 60;
      s.add(f.arrow(ax, Y(lo) + 4, ax, Y(hi) - 6), f.text(ax + 6, Y(hi) - 8, "x (m)", { a: "start", cls: "mut", size: 11 }));
      for (let fl = lo; fl <= hi - 1; fl++) {
        s.add(f.line(ax - 4, Y(fl), ax + 4, Y(fl)), f.text(ax - 8, Y(fl), f.n(3 * fl), { a: "end", cls: "mut", size: 10 }));
        s.add(f.line(ax + 40, Y(fl), ax + 180, Y(fl), fl === 0 ? "ln" : "thin"));
        s.add(f.text(ax + 186, Y(fl) - step / 2, f.t({ tr: fl === 0 ? "zemin (0)" : "kat " + f.n(fl), en: fl === 0 ? "ground (0)" : "level " + f.n(fl), de: fl === 0 ? "EG (0)" : "Ebene " + f.n(fl) }), { a: "start", cls: "mut", size: 10 }));
      }
      s.add(f.arrow(ax + 80, Y(v.f0), ax + 80, Y(v.f1), "acc"), f.arrow(ax + 130, Y(v.f1), ax + 130, Y(v.f2), "acc"));
      s.add(f.dot(ax + 80, Y(v.f0), 3), f.dashed(ax + 80, Y(v.f1), ax + 130, Y(v.f1)));
      s.add(f.text(ax + 72, (Y(v.f0) + Y(v.f1)) / 2, "1", { a: "end", cls: "mut", size: 10, halo: !!f.dimHalo }), f.text(ax + 138, (Y(v.f1) + Y(v.f2)) / 2, "2", { a: "start", cls: "mut", size: 10, halo: !!f.dimHalo }));
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "m", answer: "yd", decimals: 0,
        text: T("Asansörün ilk konumdan son konuma yer değiştirmesi kaç metredir? (Yukarı +, aşağı −)",
          "What is the lift's displacement from its first to its last position, in metres? (Up +, down −)",
          "Wie groß ist die Verschiebung des Aufzugs von der ersten zur letzten Position in Metern? (Oben +, unten −)"),
        solution: T("x<sub>ilk</sub> = 3 · ({f0}) = {x0} m, x<sub>son</sub> = 3 · ({f2}) = {x2} m. Δx = x<sub>son</sub> − x<sub>ilk</sub> = {x2} − ({x0}) = {yd} m.",
          "x<sub>first</sub> = 3 · ({f0}) = {x0} m, x<sub>last</sub> = 3 · ({f2}) = {x2} m. Δx = x<sub>last</sub> − x<sub>first</sub> = {x2} − ({x0}) = {yd} m.",
          "x<sub>Anfang</sub> = 3 · ({f0}) = {x0} m, x<sub>Ende</sub> = 3 · ({f2}) = {x2} m. Δx = x<sub>Ende</sub> − x<sub>Anfang</sub> = {x2} − ({x0}) = {yd} m."),
      },
      {
        kind: "number", points: 2, unit: "m", answer: "yol", decimals: 0,
        text: T("Asansörün aldığı toplam yol kaç metredir?", "What total distance does the lift travel, in metres?", "Welchen Gesamtweg legt der Aufzug in Metern zurück?"),
        solution: T("1. yolculuk: |{x1} − ({x0})| = {=abs(x1-x0)} m; 2. yolculuk: |{x2} − ({x1})| = {=abs(x2-x1)} m. Yol = {yol} m (yön değiştirdiği için yer değiştirmenin büyüklüğünden büyüktür).",
          "Trip 1: |{x1} − ({x0})| = {=abs(x1-x0)} m; trip 2: |{x2} − ({x1})| = {=abs(x2-x1)} m. Distance = {yol} m (larger than the size of the displacement because the lift reverses).",
          "Fahrt 1: |{x1} − ({x0})| = {=abs(x1-x0)} m; Fahrt 2: |{x2} − ({x1})| = {=abs(x2-x1)} m. Weg = {yol} m (größer als der Betrag der Verschiebung, weil der Aufzug umkehrt)."),
      },
      {
        kind: "number", points: 2, unit: "s", answer: "Tt", decimals: 1,
        text: T("Hareketin başından sonuna kadar geçen toplam süre kaç saniyedir? (Bekleme süresi dahil)",
          "How many seconds pass from the start to the end of the motion? (Including the waiting time)",
          "Wie viele Sekunden vergehen vom Anfang bis zum Ende der Bewegung? (Einschließlich Wartezeit)"),
        solution: T("t<sub>1</sub> = {=abs(x1-x0)} / {u} = {t1} s, t<sub>2</sub> = {=abs(x2-x1)} / {u} = {t2} s. Toplam: {t1} + {w} + {t2} = {Tt} s.",
          "t<sub>1</sub> = {=abs(x1-x0)} / {u} = {t1} s, t<sub>2</sub> = {=abs(x2-x1)} / {u} = {t2} s. Total: {t1} + {w} + {t2} = {Tt} s.",
          "t<sub>1</sub> = {=abs(x1-x0)} / {u} = {t1} s, t<sub>2</sub> = {=abs(x2-x1)} / {u} = {t2} s. Gesamt: {t1} + {w} + {t2} = {Tt} s."),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "vs", decimals: 2,
        text: T("Asansörün tüm hareket boyunca ortalama sürati kaç m/s'dir?", "What is the lift's average speed over the whole motion, in m/s?", "Wie groß ist das Durchschnittstempo des Aufzugs über die ganze Bewegung in m/s?"),
        solution: T("Ortalama sürat = toplam yol / toplam süre = {yol} / {Tt} = {vs} m/s.",
          "Average speed = total distance / total time = {yol} / {Tt} = {vs} m/s.",
          "Durchschnittstempo = Gesamtweg / Gesamtzeit = {yol} / {Tt} = {vs} m/s."),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "vh", decimals: 2,
        text: T("Asansörün ortalama hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of the lift's average velocity, in m/s?", "Wie groß ist der Betrag der mittleren Geschwindigkeit des Aufzugs in m/s?"),
        solution: T("Ortalama hız = yer değiştirme / toplam süre = {yd} / {Tt}; büyüklüğü {vh} m/s, yönü {if:yd > 0|yukarı|aşağı}.",
          "Average velocity = displacement / total time = {yd} / {Tt}; magnitude {vh} m/s, direction {if:yd > 0|up|down}.",
          "Mittlere Geschwindigkeit = Verschiebung / Gesamtzeit = {yd} / {Tt}; Betrag {vh} m/s, Richtung {if:yd > 0|nach oben|nach unten}."),
      },
      {
        kind: "text", points: 3,
        text: T("Başlangıç noktası (0) zemin kat yerine {f1} numaralı katın tabanı seçilseydi asansörün ilk konumu, son konumu ve yer değiştirmesi bu seçimden nasıl etkilenirdi? Açıklayınız.",
          "If the floor of level {f1} were chosen as the origin (0) instead of the ground floor, how would the lift's first position, last position and displacement be affected? Explain.",
          "Wenn statt des Erdgeschosses der Boden von Ebene {f1} als Nullpunkt (0) gewählt würde, wie wären die erste Position, die letzte Position und die Verschiebung des Aufzugs davon betroffen? Erkläre."),
        model: T("Konum, seçilen başlangıç noktasına göre ölçüldüğü için ilk ve son konum değişir: ilk konum {=x0-x1} m, son konum {=x2-x1} m olur. Yer değiştirme ise iki konumun farkıdır; iki konum da aynı miktar ({x1} m) kaydığı için fark değişmez: {=x2-x1} − ({=x0-x1}) = {yd} m. Yani konum referans noktasına bağlıdır, yer değiştirme bağlı değildir.",
          "Positions are measured from the chosen origin, so the first and last positions change: the first becomes {=x0-x1} m and the last {=x2-x1} m. The displacement is the difference of the two positions; both shift by the same amount ({x1} m), so the difference is unchanged: {=x2-x1} − ({=x0-x1}) = {yd} m. Position depends on the reference point; displacement does not.",
          "Positionen werden vom gewählten Nullpunkt aus gemessen, daher ändern sich erste und letzte Position: die erste wird {=x0-x1} m, die letzte {=x2-x1} m. Die Verschiebung ist die Differenz beider Positionen; beide verschieben sich um denselben Betrag ({x1} m), die Differenz bleibt: {=x2-x1} − ({=x0-x1}) = {yd} m. Die Position hängt vom Bezugspunkt ab, die Verschiebung nicht."),
        rubric: [
          { points: 1, text: T("İlk ve son konumun değişeceğini belirtir (yeni değerleri verebilir).", "States that the first and last positions change (may give the new values).", "Gibt an, dass sich erste und letzte Position ändern (evtl. mit neuen Werten).") },
          { points: 1, text: T("Yer değiştirmenin değişmeyeceğini belirtir.", "States that the displacement does not change.", "Gibt an, dass sich die Verschiebung nicht ändert.") },
          { points: 1, text: T("Yer değiştirmenin iki konumun farkı olduğunu, her ikisinin aynı miktar kaydığını gerekçe olarak yazar.", "Justifies it: displacement is a difference of positions, and both shift by the same amount.", "Begründet: Die Verschiebung ist eine Differenz zweier Positionen, die sich beide gleich verschieben.") },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-hareket-robot-ray-yol-yerdegistirme": {
      tr: [
        "Konumlar: x<sub>K</sub> = {xK} m, x<sub>L</sub> = {xL} m, x<sub>M</sub> = {xM} m, x<sub>N</sub> = {xN} m.",
        "Etaplardaki yer değiştirmeler: Δx<sub>1</sub> = {xL} − ({xK}) = {=xL-xK} m, Δx<sub>2</sub> = {xM} − ({xL}) = {=xM-xL} m, Δx<sub>3</sub> = {xN} − ({xM}) = {=xN-xM} m.",
        "Alınan yol, etapların büyüklüklerinin toplamıdır (yön önemsizdir): {=abs(xL-xK)} + {=abs(xM-xL)} + {=abs(xN-xM)} = {P} m.",
        "Yer değiştirme yalnız ilk ve son konuma bağlıdır: Δx = x<sub>N</sub> − x<sub>K</sub> = {xN} − ({xK}) = {D} m. Son konum ({xN} m), robot 0 noktasından başlamadığı için yer değiştirmeye eşit değildir.",
        "{if:q == 1|Soru alınan yolu istiyor: {P} m.|Soru yer değiştirmeyi istiyor: {D} m (işaret, yönün {if:D > 0|+ (sağ)|− (sol)} olduğunu gösterir).}",
      ],
      en: [
        "Positions: x<sub>K</sub> = {xK} m, x<sub>L</sub> = {xL} m, x<sub>M</sub> = {xM} m, x<sub>N</sub> = {xN} m.",
        "Displacements of the stages: Δx<sub>1</sub> = {xL} − ({xK}) = {=xL-xK} m, Δx<sub>2</sub> = {xM} − ({xL}) = {=xM-xL} m, Δx<sub>3</sub> = {xN} − ({xM}) = {=xN-xM} m.",
        "The distance travelled is the sum of the sizes of the stages (direction does not matter): {=abs(xL-xK)} + {=abs(xM-xL)} + {=abs(xN-xM)} = {P} m.",
        "The displacement depends only on the first and last positions: Δx = x<sub>N</sub> − x<sub>K</sub> = {xN} − ({xK}) = {D} m. The final position ({xN} m) is not the displacement, because the robot did not start at 0.",
        "{if:q == 1|The question asks for the distance: {P} m.|The question asks for the displacement: {D} m (the sign shows the direction is {if:D > 0|+ (right)|− (left)}).}",
      ],
      de: [
        "Orte: x<sub>K</sub> = {xK} m, x<sub>L</sub> = {xL} m, x<sub>M</sub> = {xM} m, x<sub>N</sub> = {xN} m.",
        "Verschiebungen der Etappen: Δx<sub>1</sub> = {xL} − ({xK}) = {=xL-xK} m, Δx<sub>2</sub> = {xM} − ({xL}) = {=xM-xL} m, Δx<sub>3</sub> = {xN} − ({xM}) = {=xN-xM} m.",
        "Der Weg ist die Summe der Beträge der Etappen (die Richtung spielt keine Rolle): {=abs(xL-xK)} + {=abs(xM-xL)} + {=abs(xN-xM)} = {P} m.",
        "Die Verschiebung hängt nur vom Anfangs- und Endort ab: Δx = x<sub>N</sub> − x<sub>K</sub> = {xN} − ({xK}) = {D} m. Der Endort ({xN} m) ist nicht die Verschiebung, weil der Roboter nicht bei 0 gestartet ist.",
        "{if:q == 1|Gefragt ist der Weg: {P} m.|Gefragt ist die Verschiebung: {D} m (das Vorzeichen zeigt die Richtung {if:D > 0|+ (rechts)|− (links)}).}",
      ],
    },
    "fiz9-hareket-park-surat-hiz-yargi": {
      tr: [
        "Alınan yol: {if:r == 1|AB + BC = {a} + {b}|{if:r == 2|AB + BC + CD = {a} + {b} + {a}|bir tam tur = 2 · ({a} + {b})}} = {yol} m.",
        "Yer değiştirme, başlangıç (A) ile bitiş noktasını birleştiren vektördür: {if:r == 1|AC köşegeni, √({a}² + {b}²) = {c} m|{if:r == 2|AD kenarı, {b} m|başlangıç ve bitiş aynı nokta, 0 m}}.",
        "Ortalama sürat = yol / süre = {yol} / {t} = {vs} m/s. Ortalama hızın büyüklüğü = yer değiştirme / süre = {yd} / {t} = {vh} m/s. → I. yargı {if:s1|doğru|yanlış}, II. yargı {if:s2|doğru|yanlış}.",
        "Hız vektöreldir: sürat sabit olsa bile köşelerde yön değiştiği için hız değişir. → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "Distance travelled: {if:r == 1|AB + BC = {a} + {b}|{if:r == 2|AB + BC + CD = {a} + {b} + {a}|one full lap = 2 · ({a} + {b})}} = {yol} m.",
        "The displacement is the vector from the start (A) to the end point: {if:r == 1|diagonal AC, √({a}² + {b}²) = {c} m|{if:r == 2|side AD, {b} m|start and end coincide, 0 m}}.",
        "Average speed = distance / time = {yol} / {t} = {vs} m/s. Magnitude of average velocity = displacement / time = {yd} / {t} = {vh} m/s. → Statement I is {if:s1|true|false}, statement II is {if:s2|true|false}.",
        "Velocity is a vector: even at constant speed it changes when the direction changes at the corners. → Statement III is {if:t3|true|false}.",
      ],
      de: [
        "Zurückgelegter Weg: {if:r == 1|AB + BC = {a} + {b}|{if:r == 2|AB + BC + CD = {a} + {b} + {a}|eine volle Runde = 2 · ({a} + {b})}} = {yol} m.",
        "Die Verschiebung ist der Vektor vom Start (A) zum Endpunkt: {if:r == 1|Diagonale AC, √({a}² + {b}²) = {c} m|{if:r == 2|Seite AD, {b} m|Start und Ende fallen zusammen, 0 m}}.",
        "Durchschnittstempo = Weg / Zeit = {yol} / {t} = {vs} m/s. Betrag der mittleren Geschwindigkeit = Verschiebung / Zeit = {yd} / {t} = {vh} m/s. → Aussage I ist {if:s1|richtig|falsch}, Aussage II ist {if:s2|richtig|falsch}.",
        "Die Geschwindigkeit ist ein Vektor: Auch bei gleichem Tempo ändert sie sich, wenn sich an den Ecken die Richtung ändert. → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
    "fiz9-hareket-turleri-siniflama-yargi": {
      tr: [
        "Öteleme: cisim bir eksen çevresinde dönmeden yer değiştirir (asansör kabini, kayan kitap, vagon gövdesi). Dönme: cisim bir eksen çevresinde döner (pervane, türbin kanadı, tambur). Titreşim: cisim bir denge konumu çevresinde gidip gelir (gitar teli, diyapazon, yaydaki cisim).",
        "I. örnek {=ceil(e1/3)}. gruptadır (1 = öteleme, 2 = dönme, 3 = titreşim) → I. yargı {if:s1|doğru|yanlış}.",
        "II. örnek {=ceil(e2/3)}. gruptadır → II. yargı {if:s2|doğru|yanlış}.",
        "III. örnek {=ceil(e3/3)}. gruptadır → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Translation: the body moves without turning about an axis (lift car, sliding book, wagon body). Rotation: the body turns about an axis (fan blades, turbine blades, drum). Vibration: the body moves back and forth about an equilibrium position (guitar string, tuning fork, body on a spring).",
        "Example I is in group {=ceil(e1/3)} (1 = translation, 2 = rotation, 3 = vibration) → statement I is {if:s1|true|false}.",
        "Example II is in group {=ceil(e2/3)} → statement II is {if:s2|true|false}.",
        "Example III is in group {=ceil(e3/3)} → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Translation: Der Körper bewegt sich, ohne sich um eine Achse zu drehen (Aufzugskabine, rutschendes Buch, Wagenaufbau). Rotation: Der Körper dreht sich um eine Achse (Ventilatorflügel, Rotorblätter, Trommel). Schwingung: Der Körper bewegt sich um eine Gleichgewichtslage hin und her (Gitarrensaite, Stimmgabel, Körper an der Feder).",
        "Beispiel I gehört zur Gruppe {=ceil(e1/3)} (1 = Translation, 2 = Rotation, 3 = Schwingung) → Aussage I ist {if:s1|richtig|falsch}.",
        "Beispiel II gehört zur Gruppe {=ceil(e2/3)} → Aussage II ist {if:s2|richtig|falsch}.",
        "Beispiel III gehört zur Gruppe {=ceil(e3/3)} → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz9-hareket-kurye-ortalama-surat-siralama": {
      tr: [
        "Ortalama sürat = toplam yol / toplam süre. Her etabın süresi t = yol / sürat'tir; etap süratlerinin aritmetik ortalaması alınamaz (etap süreleri farklıdır).",
        "K: süre {d1K}/{v1K} + {d2K}/{v2K} = {tK:3} sa, v<sub>K</sub> = {=d1K+d2K} / {tK:3} ≈ {oK:2} km/sa.",
        "L: süre {d1L}/{v1L} + {d2L}/{v2L} = {tL:3} sa, v<sub>L</sub> = {=d1L+d2L} / {tL:3} ≈ {oL:2} km/sa.",
        "M: süre {d1M}/{v1M} + {d2M}/{v2M} = {tM:3} sa, v<sub>M</sub> = {=d1M+d2M} / {tM:3} ≈ {oM:2} km/sa.",
        "(Sık hata: süratlerin ortalamasını almak; K için {mK:1}, L için {mL:1}, M için {mM:1} km/sa bulunur ve sıralama değişebilir.)",
      ],
      en: [
        "Average speed = total distance / total time. Each stage takes t = distance / speed; the stage speeds cannot simply be averaged (the stage times differ).",
        "K: time {d1K}/{v1K} + {d2K}/{v2K} = {tK:3} h, v<sub>K</sub> = {=d1K+d2K} / {tK:3} ≈ {oK:2} km/h.",
        "L: time {d1L}/{v1L} + {d2L}/{v2L} = {tL:3} h, v<sub>L</sub> = {=d1L+d2L} / {tL:3} ≈ {oL:2} km/h.",
        "M: time {d1M}/{v1M} + {d2M}/{v2M} = {tM:3} h, v<sub>M</sub> = {=d1M+d2M} / {tM:3} ≈ {oM:2} km/h.",
        "(Common mistake: averaging the speeds gives {mK:1}, {mL:1} and {mM:1} km/h for K, L and M, and the order may change.)",
      ],
      de: [
        "Durchschnittsgeschwindigkeit = Gesamtweg / Gesamtzeit. Jede Etappe dauert t = Weg / Tempo; die Etappentempos darf man nicht einfach mitteln (die Etappenzeiten sind verschieden).",
        "K: Zeit {d1K}/{v1K} + {d2K}/{v2K} = {tK:3} h, v<sub>K</sub> = {=d1K+d2K} / {tK:3} ≈ {oK:2} km/h.",
        "L: Zeit {d1L}/{v1L} + {d2L}/{v2L} = {tL:3} h, v<sub>L</sub> = {=d1L+d2L} / {tL:3} ≈ {oL:2} km/h.",
        "M: Zeit {d1M}/{v1M} + {d2M}/{v2M} = {tM:3} h, v<sub>M</sub> = {=d1M+d2M} / {tM:3} ≈ {oM:2} km/h.",
        "(Häufiger Fehler: Mittelwert der Tempos; das ergibt {mK:1}, {mL:1} und {mM:1} km/h für K, L und M, und die Reihenfolge kann sich ändern.)",
      ],
    },
  });
})();
