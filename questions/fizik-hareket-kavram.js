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

  // ---------- Aile "hareket-esit-yol" (9 | hareket, zor): eşit yol parçalarında farklı süratler → ortalama sürat / süre / eksik sürat ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    QB.add({
      id: "fiz9-hareket-esit-yol-ortalama-surat-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
      aile: "hareket-esit-yol", unit: "km/sa", decimals: 1,
      scenarios: [
        { // k1 bisikletli: yolun ilk yarısı v1, ikinci yarısı v2
          vars: { s: S, v1: "pick(s, 12, 10, 15, 18, 20)", v2: "pick(s, 24, 15, 30, 36, 30)", P: "2 * v1 * v2 / (v1 + v2)", d1: "(v1 + v2) / 2", d2: "sqrt(v1 * v2)", d3: "v1 * v2 / (v1 + v2)", d4: "v1 + v2" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 132); s.add(f.zemin("beton", 20, 300, 92), f.simge("bike", 62, 79), f.line(160, 30, 160, 100, "dash"),
              f.dimH(20, 160, 36, "v₁ = " + f.$("v1") + " km/sa", false, true), f.dimH(160, 300, 36, "v₂ = " + f.$("v2") + " km/sa", false, true),
              f.text(20, 120, "A"), f.text(300, 120, "B"), f.text(160, 120, FC(f, "yolun yarısı", "halfway", "Wegmitte"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir bisikletli, A noktasından B noktasına düz bir yolda gidiyor. Yolun ilk yarısını {v1} km/sa, ikinci yarısını {v2} km/sa sabit süratle alıyor. Bisikletlinin A'dan B'ye tüm yoldaki ortalama sürati kaç km/sa'dır?",
            "A cyclist rides along a straight road from A to B. The first half of the distance is covered at a constant {v1} km/h and the second half at a constant {v2} km/h. What is the cyclist's average speed over the whole trip from A to B, in km/h?",
            "Ein Radfahrer fährt auf einer geraden Straße von A nach B. Die erste Hälfte der Strecke legt er mit konstant {v1} km/h zurück, die zweite Hälfte mit konstant {v2} km/h. Wie groß ist seine Durchschnittsgeschwindigkeit (Betrag) auf der ganzen Strecke von A nach B, in km/h?")),
          steps: X((w) => [
            w("Toplam yol x olsun. Süreler: t₁ = (x/2) / {v1} ve t₂ = (x/2) / {v2}. Toplam süre t = x/2 · (1/{v1} + 1/{v2}).", "Let the total distance be x. Times: t₁ = (x/2) / {v1} and t₂ = (x/2) / {v2}. Total time t = x/2 · (1/{v1} + 1/{v2}).", "Die Gesamtstrecke sei x. Zeiten: t₁ = (x/2) / {v1} und t₂ = (x/2) / {v2}. Gesamtzeit t = x/2 · (1/{v1} + 1/{v2})."),
            w("Ortalama sürat = toplam yol / toplam süre = 2 / (1/{v1} + 1/{v2}) = {=2*v1*v2/(v1+v2):1} km/sa. (Süratlerin aritmetik ortalaması {=(v1+v2)/2:1} değil; yarı yolda geçen süreler eşit değil.)", "Average speed = total distance / total time = 2 / (1/{v1} + 1/{v2}) = {=2*v1*v2/(v1+v2):1} km/h. (Not the arithmetic mean {=(v1+v2)/2:1}: the two halves take different times.)", "Durchschnittsgeschwindigkeit = Gesamtstrecke / Gesamtzeit = 2 / (1/{v1} + 1/{v2}) = {=2*v1*v2/(v1+v2):1} km/h. (Nicht das arithmetische Mittel {=(v1+v2)/2:1}: die Hälften dauern unterschiedlich lang.)"),
          ]),
        },
        { // k2 tren: iki istasyon arası L, yarı yol v1 / v2 → toplam süre (dk)
          vars: { s: S, L: "pick(s, 120, 180, 240, 200, 90)", v1: "pick(s, 60, 90, 80, 100, 45)", v2: "pick(s, 90, 60, 120, 50, 90)", t: "30 * L / v1 + 30 * L / v2", d1: "60 * L / ((v1 + v2) / 2)", d2: "30 * L / v1", d3: "30 * L / v2", d4: "60 * L / v1 + 60 * L / v2" },
          unit: "dk", decimals: 0,
          where: [isInt("t"), ...dist(["t", "d1", "d2", "d3", "d4"], 0)],
          answer: "t", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 124); s.add(f.zemin("ray", 20, 300, 78), f.simge("train", 62, 66), f.line(160, 28, 160, 90, "dash"),
              f.dimH(20, 160, 34, "v₁ = " + f.$("v1") + " km/sa", false, true), f.dimH(160, 300, 34, "v₂ = " + f.$("v2") + " km/sa", false, true),
              f.dimH(20, 300, 108, "L = " + f.$("L") + " km", false, true),
              f.text(20, 96, FC(f, "İst. 1", "Stn. 1", "Bf. 1")), f.text(300, 96, FC(f, "İst. 2", "Stn. 2", "Bf. 2")));
            return s;
          },
          text: X((w) => w("İki istasyon arasındaki demiryolunun uzunluğu {L} km'dir. Bir tren, bu yolun ilk yarısını {v1} km/sa, ikinci yarısını {v2} km/sa sabit süratle gidiyor (duraklama yok). Trenin bir istasyondan ötekine yolculuğu kaç dakika sürer?",
            "The railway between two stations is {L} km long. A train covers the first half of the line at a constant {v1} km/h and the second half at a constant {v2} km/h (no stops). How many minutes does the journey from one station to the other take?",
            "Die Bahnstrecke zwischen zwei Bahnhöfen ist {L} km lang. Ein Zug fährt die erste Hälfte der Strecke mit konstant {v1} km/h und die zweite Hälfte mit konstant {v2} km/h (ohne Halt). Wie viele Minuten dauert die Fahrt von einem Bahnhof zum anderen?")),
          steps: X((w) => [
            w("Her yarı {=L/2:0} km'dir. Birinci yarı: t₁ = {=L/2:0} / {v1} = {=L/2/v1:3} sa = {=30*L/v1:0} dk.", "Each half is {=L/2:0} km. First half: t₁ = {=L/2:0} / {v1} = {=L/2/v1:3} h = {=30*L/v1:0} min.", "Jede Hälfte ist {=L/2:0} km lang. Erste Hälfte: t₁ = {=L/2:0} / {v1} = {=L/2/v1:3} h = {=30*L/v1:0} min."),
            w("İkinci yarı: t₂ = {=L/2:0} / {v2} = {=L/2/v2:3} sa = {=30*L/v2:0} dk. Toplam süre t = {=30*L/v1:0} + {=30*L/v2:0} = {=30*L/v1+30*L/v2:0} dk.", "Second half: t₂ = {=L/2:0} / {v2} = {=L/2/v2:3} h = {=30*L/v2:0} min. Total time t = {=30*L/v1:0} + {=30*L/v2:0} = {=30*L/v1+30*L/v2:0} min.", "Zweite Hälfte: t₂ = {=L/2:0} / {v2} = {=L/2/v2:3} h = {=30*L/v2:0} min. Gesamtzeit t = {=30*L/v1:0} + {=30*L/v2:0} = {=30*L/v1+30*L/v2:0} min."),
          ]),
        },
        { // k3 koşucu: yokuş çıkış v1, iniş v2 → gidiş-dönüş ortalama sürat
          vars: { s: S, v1: "pick(s, 3, 2, 4, 3, 2)", v2: "pick(s, 6, 3, 6, 4.5, 6)", d: "pick(s, 600, 450, 800, 500, 720)", P: "2 * v1 * v2 / (v1 + v2)", d1: "(v1 + v2) / 2", d2: "sqrt(v1 * v2)", d3: "v1 * v2 / (v1 + v2)", d4: "abs(v2 - v1)" },
          unit: "m/s", decimals: 1,
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 132);
            s.add(f.polyline([[30, 104], [250, 44]], "ln thick"), f.polyline([[250, 44], [290, 44]], "ln"), f.kosucu(200, 58),
              f.arrow(60, 76, 110, 62, "acc"), f.arrow(236, 68, 196, 79, "ln"),
              f.text(20, 20, FC(f, "çıkış (A → B): v₁ = ", "uphill (A → B): v₁ = ", "bergauf (A → B): v₁ = ") + f.$("v1") + " m/s", { a: "start", cls: "mut" }),
              f.text(300, 120, FC(f, "iniş (B → A): v₂ = ", "downhill (B → A): v₂ = ", "bergab (B → A): v₂ = ") + f.$("v2") + " m/s", { a: "end", cls: "mut" }),
              f.text(30, 120, "A", { a: "start" }), f.text(250, 32, "B"), f.text(20, 38, FC(f, "yol (A → B): ", "path (A → B): ", "Weg (A → B): ") + f.$("d") + " m", { a: "start", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir koşucu, aynı yamaç yolu üzerinde A'dan tepedeki B'ye kadar {d} m yukarı çıkıp aynı yoldan geri iniyor. Çıkışta {v1} m/s, inişte {v2} m/s sabit süratle koşuyor. Koşucunun A'dan B'ye gidip geri A'ya dönüşü boyunca ortalama sürati kaç m/s'dir?",
            "A runner goes {d} m up a hillside path from A to the summit B and returns along the same path. The runner's constant speed is {v1} m/s uphill and {v2} m/s downhill. What is the runner's average speed for the whole round trip A → B → A, in m/s?",
            "Ein Läufer läuft auf einem Hangweg {d} m von A zum Gipfel B hinauf und auf demselben Weg zurück. Seine konstante Geschwindigkeit beträgt bergauf {v1} m/s und bergab {v2} m/s. Wie groß ist seine Durchschnittsgeschwindigkeit (Betrag der Bahngeschwindigkeit) auf dem gesamten Hin- und Rückweg A → B → A, in m/s?")),
          steps: X((w) => [
            w("Çıkış süresi t₁ = {d} / {v1} = {=d/v1:1} s, iniş süresi t₂ = {d} / {v2} = {=d/v2:1} s. Toplam süre t = {=d/v1+d/v2:1} s.", "Uphill time t₁ = {d} / {v1} = {=d/v1:1} s, downhill time t₂ = {d} / {v2} = {=d/v2:1} s. Total time t = {=d/v1+d/v2:1} s.", "Zeit bergauf t₁ = {d} / {v1} = {=d/v1:1} s, Zeit bergab t₂ = {d} / {v2} = {=d/v2:1} s. Gesamtzeit t = {=d/v1+d/v2:1} s."),
            w("Alınan toplam yol 2·{d} = {=2*d:0} m'dir (yer değiştirme sıfır olsa da sürat yolla hesaplanır). Ortalama sürat = {=2*d:0} / {=d/v1+d/v2:1} = {=2*v1*v2/(v1+v2):1} m/s.", "Total distance travelled is 2·{d} = {=2*d:0} m (the displacement is zero, but speed uses distance). Average speed = {=2*d:0} / {=d/v1+d/v2:1} = {=2*v1*v2/(v1+v2):1} m/s.", "Der zurückgelegte Weg ist 2·{d} = {=2*d:0} m (die Verschiebung ist null, die Geschwindigkeit nutzt aber den Weg). Durchschnittsgeschwindigkeit = {=2*d:0} / {=d/v1+d/v2:1} = {=2*v1*v2/(v1+v2):1} m/s."),
          ]),
        },
        { // k4 dron: gidişte v1 (yüklü), ortalama verilmiş → dönüş sürati (ters)
          vars: { s: S, v1: "pick(s, 6, 9, 10, 12, 15)", Vo: "pick(s, 8, 12, 12, 16, 20)", v2: "Vo * v1 / (2 * v1 - Vo)", d1: "2 * Vo - v1", d2: "Vo", d3: "Vo * v1 / (v1 + Vo)", d4: "Vo + v1" },
          unit: "m/s", decimals: 1,
          where: [isInt("v2", 1), ...dist(["v2", "d1", "d2", "d3", "d4"], 1)],
          answer: "v2", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 136);
            s.add(f.zemin("plain", 20, 300, 104), f.dron(60, 52), f.bayrak(280, 104), f.dimH(30, 280, 24, FC(f, "gidiş (yüklü): v₁ = ", "out (loaded): v₁ = ", "Hinflug (beladen): v₁ = ") + f.$("v1") + " m/s", false, true),
              f.arrow(270, 80, 50, 80, "ln"), f.text(160, 92, FC(f, "dönüş: v₂ = ?", "return: v₂ = ?", "Rückflug: v₂ = ?"), { halo: true }),
              f.text(30, 126, FC(f, "depo", "depot", "Lager")), f.text(280, 126, FC(f, "müşteri", "customer", "Kunde")), f.text(170, 52, FC(f, "gidiş-dönüş ort. sürat: ", "round-trip average: ", "Hin- und Rückflug Ø: ") + f.$("Vo") + " m/s", { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir kargo dronu, depodan müşteriye aynı düz hat boyunca yüklü olarak {v1} m/s sabit süratle gidiyor; yükü bırakıp aynı hatta depoya sabit bir süratle dönüyor. Gidiş-dönüş boyunca dronun ortalama sürati {Vo} m/s olduğuna göre dönüş sürati kaç m/s'dir?",
            "A cargo drone flies from the depot to the customer along a straight line at a constant {v1} m/s while loaded, drops the parcel and returns along the same line at some constant speed. The drone's average speed for the round trip is {Vo} m/s. What is its return speed, in m/s?",
            "Eine Lieferdrohne fliegt beladen vom Lager zum Kunden entlang einer geraden Linie mit konstant {v1} m/s, setzt das Paket ab und fliegt mit konstanter Geschwindigkeit auf derselben Linie zurück. Die Durchschnittsgeschwindigkeit (Bahn) für Hin- und Rückflug beträgt {Vo} m/s. Wie groß ist die Rückfluggeschwindigkeit, in m/s?")),
          steps: X((w) => [
            w("Tek yön mesafesi d olsun. Gidiş süresi d/{v1}; toplam yol 2d ve ortalama sürat {Vo} m/s olduğundan toplam süre 2d/{Vo}.", "Let the one-way distance be d. The outbound time is d/{v1}; the total distance is 2d and the average speed {Vo} m/s, so the total time is 2d/{Vo}.", "Die einfache Strecke sei d. Hinflugzeit d/{v1}; Gesamtweg 2d bei {Vo} m/s Durchschnitt, also Gesamtzeit 2d/{Vo}."),
            w("Dönüş süresi d/v₂ = 2d/{Vo} − d/{v1} → 1/v₂ = 2/{Vo} − 1/{v1} → v₂ = {=Vo*v1/(2*v1-Vo):1} m/s.", "Return time d/v₂ = 2d/{Vo} − d/{v1} → 1/v₂ = 2/{Vo} − 1/{v1} → v₂ = {=Vo*v1/(2*v1-Vo):1} m/s.", "Rückflugzeit d/v₂ = 2d/{Vo} − d/{v1} → 1/v₂ = 2/{Vo} − 1/{v1} → v₂ = {=Vo*v1/(2*v1-Vo):1} m/s."),
          ]),
        },
        { // k5 kamyon: yol üç eşit parça, üç farklı sürat
          vars: { s: S, v1: "pick(s, 12, 24, 18, 30, 36)", v2: "pick(s, 20, 40, 30, 50, 60)", v3: "pick(s, 30, 60, 45, 75, 90)", P: "3 / (1 / v1 + 1 / v2 + 1 / v3)", d1: "(v1 + v2 + v3) / 3", d2: "(v1 * v2 * v3) ^ (1 / 3)", d3: "P / 3", d4: "v2" },
          unit: "km/sa", decimals: 1,
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 124);
            s.add(f.zemin("plain", 20, 300, 84), f.car(36, 82, 44), f.line(113.3, 70, 113.3, 100, "dash"), f.line(206.7, 70, 206.7, 100, "dash"),
              f.dimH(20, 113.3, 44, "v₁ = " + f.$("v1"), false, true), f.dimH(113.3, 206.7, 44, "v₂ = " + f.$("v2"), false, true), f.dimH(206.7, 300, 44, "v₃ = " + f.$("v3"), false, true),
              f.text(160, 112, FC(f, "üç eşit uzunlukta bölüm (süratler km/sa)", "three equal sections (speeds in km/h)", "drei gleich lange Abschnitte (Geschwindigkeiten in km/h)"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir araç, kentler arası düz bir yolu eşit uzunlukta üç bölümde alıyor: dağ yolunda {v1} km/sa, ova yolunda {v2} km/sa, otoyolda {v3} km/sa sabit süratle gidiyor. Aracın tüm yol boyunca ortalama sürati kaç km/sa'dır?",
            "A vehicle drives a straight intercity route made of three sections of equal length: at a constant {v1} km/h on the mountain road, {v2} km/h on the plain road and {v3} km/h on the motorway. What is the vehicle's average speed over the whole route, in km/h?",
            "Ein Fahrzeug fährt eine gerade Fernstrecke aus drei gleich langen Abschnitten: auf der Bergstraße mit konstant {v1} km/h, auf der Landstraße mit {v2} km/h und auf der Autobahn mit {v3} km/h. Wie groß ist seine Durchschnittsgeschwindigkeit auf der gesamten Strecke, in km/h?")),
          steps: X((w) => [
            w("Her bölüm x uzunluğunda olsun. Süreler: x/{v1}, x/{v2}, x/{v3}. Toplam süre = x · (1/{v1} + 1/{v2} + 1/{v3}).", "Let each section have length x. Times: x/{v1}, x/{v2}, x/{v3}. Total time = x · (1/{v1} + 1/{v2} + 1/{v3}).", "Jeder Abschnitt habe die Länge x. Zeiten: x/{v1}, x/{v2}, x/{v3}. Gesamtzeit = x · (1/{v1} + 1/{v2} + 1/{v3})."),
            w("Ortalama sürat = 3x / toplam süre = 3 / (1/{v1} + 1/{v2} + 1/{v3}) = {=3/(1/v1+1/v2+1/v3):1} km/sa.", "Average speed = 3x / total time = 3 / (1/{v1} + 1/{v2} + 1/{v3}) = {=3/(1/v1+1/v2+1/v3):1} km/h.", "Durchschnittsgeschwindigkeit = 3x / Gesamtzeit = 3 / (1/{v1} + 1/{v2} + 1/{v3}) = {=3/(1/v1+1/v2+1/v3):1} km/h."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- Aile "hareket-dik-rota" (9 | hareket, zor): birbirine dik iki (üç) doğru parçalı rota → yer değiştirme (Pisagor) → ortalama hız / sürat ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    const pusulaK = (f, dy = 0) => f.arrow(292, 54 + dy, 292, 26 + dy, "ln") + f.text(292, 16 + dy, FC(f, "K", "N", "N")) + f.arrow(262, 66 + dy, 290, 66 + dy, "ln") + f.text(300, 66 + dy, FC(f, "D", "E", "O"), { a: "start" });
    // ölçekli harita rotası: A → (doğuya a) → (kuzeye b) [→ batıya c]. u = px/birim. bilgi: sol üstte satırlar
    const bilgi = (f, L) => L.map((t, i) => f.text(10, 10 + 16 * i, t, { a: "start", cls: "mut" })).join("");
    const rota = (f, a, b, c, o = {}) => {
      const u = 84 / Math.max(a, b), x0 = 54, y0 = 128, P = [x0 + a * u, y0], Q = [x0 + a * u, y0 - b * u], R = [Q[0] - (c || 0) * u, Q[1]];
      const E = c ? R : Q;
      const s = f.svg(320, 164);
      s.add(f.polyline(c ? [[x0, y0], P, Q, R] : [[x0, y0], P, Q], "ln thick"), f.line(x0, y0, E[0], E[1], "dash"), f.dot(x0, y0, 3.5), f.dot(E[0], E[1], 3.5),
        f.text(x0 - 12, y0 + 2, "A", { a: "end" }), f.text(E[0] + (c ? -10 : 0), E[1] - 10 + (c ? 8 : 0), "B", { a: c ? "end" : "middle" }), pusulaK(f), bilgi(f, o.bilgi || []),
        f.dimH(x0 + (o.ax || 0), P[0], y0 + 14, o.la, true, true), f.dimV(P[0] + 12, Q[1], P[1], o.lb, false, true));
      if (c) s.add(f.dimH(R[0], Q[0], Q[1] - 14, o.lc, false, true));
      if (o.ek) s.add(o.ek(x0, y0));
      return s;
    };
    QB.add({
      id: "fiz9-hareket-dik-rota-ortalama-hiz-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
      aile: "hareket-dik-rota", unit: "km/sa", decimals: 1,
      scenarios: [
        { // k1 bisikletli gezi: doğuya a, kuzeye b, süre dk → ortalama hız büyüklüğü
          vars: { s: S, a: "pick(s, 3, 6, 5, 9, 8)", b: "pick(s, 4, 8, 12, 12, 15)", t: "pick(s, 20, 40, 39, 45, 51)", P: "60 * sqrt(a * a + b * b) / t", d1: "60 * (a + b) / t", d2: "60 * abs(a - b) / t", d3: "60 * (a * a + b * b) / t", d4: "60 * max(a, b) / t" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => rota(f, v.a, v.b, 0, { la: "a = " + f.$("a") + " km", lb: "b = " + f.$("b") + " km", bilgi: [FC(f, "süre: ", "time: ", "Zeit: ") + f.$("t") + " " + FC(f, "dk", "min", "min")], ek: (x0, y0) => f.simge("bike", x0 + 4, y0 - 14) }),
          text: X((w) => w("Bir bisikletli, A noktasından çıkıp önce doğuya doğru {a} km, sonra kuzeye doğru {b} km gidiyor ve B noktasında duruyor; yolculuk toplam {t} dakika sürüyor. Bisikletlinin A'dan B'ye ortalama hızının büyüklüğü kaç km/sa'dır?",
            "A cyclist leaves point A, rides {a} km east, then {b} km north and stops at point B; the whole trip takes {t} minutes. What is the magnitude of the cyclist's average velocity from A to B, in km/h?",
            "Ein Radfahrer startet in A, fährt {a} km nach Osten, dann {b} km nach Norden und hält in B; die ganze Fahrt dauert {t} Minuten. Wie groß ist der Betrag seiner mittleren Geschwindigkeit (Vektor) von A nach B, in km/h?")),
          steps: X((w) => [
            w("Yer değiştirme A'dan B'ye düz çizgidir; iki yol dik olduğundan |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} km.", "The displacement is the straight line from A to B; the two legs are perpendicular, so |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} km.", "Die Verschiebung ist die Gerade von A nach B; die beiden Teilstrecken stehen senkrecht, also |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} km."),
            w("Süre t = {t} dk = {=t/60:3} sa. Ortalama hız büyüklüğü = {=sqrt(a*a+b*b):1} / {=t/60:3} = {=60*sqrt(a*a+b*b)/t:1} km/sa. (Yola göre ortalama sürat {=60*(a+b)/t:1} km/sa olurdu; hızda yer değiştirme kullanılır.)", "Time t = {t} min = {=t/60:3} h. Magnitude of average velocity = {=sqrt(a*a+b*b):1} / {=t/60:3} = {=60*sqrt(a*a+b*b)/t:1} km/h. (Average speed would be {=60*(a+b)/t:1} km/h; velocity uses the displacement.)", "Zeit t = {t} min = {=t/60:3} h. Betrag der mittleren Geschwindigkeit = {=sqrt(a*a+b*b):1} / {=t/60:3} = {=60*sqrt(a*a+b*b)/t:1} km/h. (Die mittlere Bahngeschwindigkeit wäre {=60*(a+b)/t:1} km/h; die Geschwindigkeit nutzt die Verschiebung.)"),
          ]),
        },
        { // k2 dron: yatay a m, sonra düşey b m → ortalama hız (m/s)
          vars: { s: S, a: "pick(s, 24, 48, 20, 36, 15)", b: "pick(s, 32, 14, 48, 48, 36)", t: "pick(s, 10, 10, 13, 12, 13)", P: "sqrt(a * a + b * b) / t", d1: "(a + b) / t", d2: "a / t", d3: "b / t", d4: "abs(a - b) / t" },
          unit: "m/s", decimals: 1,
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const u = 84 / Math.max(v.a, v.b), x0 = 54, y0 = 108, P = [x0 + v.a * u, y0], Q = [P[0], y0 - v.b * u], s = f.svg(320, 160);
            s.add(f.ground(20, 300, 146), f.polyline([[x0, y0], P, Q], "ln thick"), f.line(x0, y0, Q[0], Q[1], "dash"), f.dot(Q[0], Q[1], 3.5), f.dot(x0, y0, 3.5), f.dron(x0, y0 - 14), f.text(Q[0], Q[1] - 12, "B"),
              f.text(x0 - 12, y0 + 2, "A", { a: "end" }), f.dimH(x0, P[0], y0 + 14, "a = " + f.$("a") + " m", true, true), f.dimV(P[0] + 12, Q[1], P[1], FC(f, "yükselme: ", "climb: ", "Steigen: ") + f.$("b") + " m", false, true),
              f.text(10, 10, FC(f, "süre: ", "time: ", "Zeit: ") + f.$("t") + " s", { cls: "mut", a: "start" }));
            return s;
          },
          text: X((w) => w("Bir dron, aynı yükseklikte A noktasından yatay doğrultuda {a} m ileri gidiyor, sonra düşey olarak {b} m yükselip B noktasında havada duruyor. Tüm hareket {t} s sürdüğüne göre dronun A'dan B'ye ortalama hızının büyüklüğü kaç m/s'dir?",
            "A drone flies {a} m forward horizontally from point A at constant height, then climbs vertically {b} m and hovers at point B. The whole motion takes {t} s. What is the magnitude of the drone's average velocity from A to B, in m/s?",
            "Eine Drohne fliegt von A aus in konstanter Höhe {a} m waagerecht vorwärts, steigt dann senkrecht {b} m und schwebt in B. Die ganze Bewegung dauert {t} s. Wie groß ist der Betrag der mittleren Geschwindigkeit der Drohne von A nach B, in m/s?")),
          steps: X((w) => [
            w("Yatay ve düşey hareketler birbirine diktir: yer değiştirme |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} m.", "The horizontal and vertical legs are perpendicular: displacement |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} m.", "Waagerechte und senkrechte Teilbewegung stehen senkrecht: Verschiebung |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} m."),
            w("Ortalama hız büyüklüğü = |Δx| / t = {=sqrt(a*a+b*b):1} / {t} = {=sqrt(a*a+b*b)/t:1} m/s.", "Magnitude of average velocity = |Δx| / t = {=sqrt(a*a+b*b):1} / {t} = {=sqrt(a*a+b*b)/t:1} m/s.", "Betrag der mittleren Geschwindigkeit = |Δx| / t = {=sqrt(a*a+b*b):1} / {t} = {=sqrt(a*a+b*b)/t:1} m/s."),
          ]),
        },
        { // k3 motorlu kurye (ters): ortalama hız ve süre bilinir, ikinci ayağın uzunluğu sorulur
          vars: { s: S, a: "pick(s, 9, 12, 15, 18, 24)", V: "pick(s, 30, 26, 34, 40, 40)", t: "pick(s, 30, 30, 30, 45, 45)", D: "V * t / 60", P: "sqrt(D * D - a * a)", d1: "D - a", d2: "D", d3: "sqrt(D * D + a * a)", d4: "D + a" },
          unit: "km", decimals: 1,
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const b = Math.sqrt(Math.pow(v.V * v.t / 60, 2) - v.a * v.a);
            return rota(f, v.a, b, 0, { la: "a = " + f.$("a") + " km", lb: "b = ?", bilgi: [FC(f, "ort. hız büyüklüğü: ", "avg. velocity (magn.): ", "mittl. Geschw. (Betrag): ") + f.$("V") + " km/sa", FC(f, "süre: ", "time: ", "Zeit: ") + f.$("t") + " " + FC(f, "dk", "min", "min")] });
          },
          text: X((w) => w("Bir motorlu kurye, A noktasından çıkıp önce doğuya doğru {a} km gidiyor, sonra kuzeye doğru bir miktar daha gidip B noktasında duruyor. A'dan B'ye yolculuk {t} dakika sürüyor ve ortalama hızının büyüklüğü {V} km/sa olarak ölçülüyor. Kuryenin kuzeye doğru gittiği yol kaç km'dir?",
            "A motorcycle courier leaves point A, rides {a} km east, then some distance north and stops at point B. The trip from A to B takes {t} minutes and the magnitude of the average velocity is measured as {V} km/h. How many km did the courier ride north?",
            "Ein Motorradkurier startet in A, fährt {a} km nach Osten, dann noch eine Strecke nach Norden und hält in B. Die Fahrt von A nach B dauert {t} Minuten; der Betrag der mittleren Geschwindigkeit beträgt {V} km/h. Wie viele km ist der Kurier nach Norden gefahren?")),
          steps: X((w) => [
            w("Yer değiştirme: |Δx| = V · t = {V} · {=t/60:3} = {=V*t/60:1} km.", "Displacement: |Δx| = V · t = {V} · {=t/60:3} = {=V*t/60:1} km.", "Verschiebung: |Δx| = V · t = {V} · {=t/60:3} = {=V*t/60:1} km."),
            w("Dik üçgende |Δx|² = a² + b² olduğundan b = √({=V*t/60:1}² − {a}²) = {=sqrt(D*D-a*a):1} km.", "In the right triangle |Δx|² = a² + b², so b = √({=V*t/60:1}² − {a}²) = {=sqrt(D*D-a*a):1} km.", "Im rechtwinkligen Dreieck gilt |Δx|² = a² + b², also b = √({=V*t/60:1}² − {a}²) = {=sqrt(D*D-a*a):1} km."),
          ]),
        },
        { // k4 gemi: batıya a, güneye b; ortalama hız büyüklüğü verilir → ortalama sürat
          vars: { s: S, a: "pick(s, 30, 60, 50, 90, 80)", b: "pick(s, 40, 80, 120, 120, 150)", Vh: "pick(s, 10, 15, 26, 20, 17)", P: "Vh * (a + b) / sqrt(a * a + b * b)", d1: "Vh", d2: "Vh * sqrt(a * a + b * b) / (a + b)", d3: "Vh * abs(a - b) / sqrt(a * a + b * b)", d4: "Vh * (a + b) / max(a, b)" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const a = v.a, b = v.b, u = 96 / Math.max(a, b), xe = 240, y0 = 58, A = [xe, y0], P = [xe - a * u, y0], Q = [P[0], y0 + b * u], s = f.svg(320, 166);
            s.add(f.polyline([A, P, Q], "ln thick"), f.line(A[0], A[1], Q[0], Q[1], "dash"), f.dot(A[0], A[1], 3.5), f.dot(Q[0], Q[1], 3.5), f.tekne(A[0] + 42, A[1] - 4, "", 30), pusulaK(f, 84),
              f.text(A[0] + 8, A[1] + 14, "A", { a: "start" }), f.text(Q[0] + 10, Q[1] + 2, "B", { a: "start" }), f.dimH(P[0], A[0], A[1] - 14, FC(f, "batıya ", "west ", "nach Westen ") + f.$("a") + " km", false, true),
              f.dimV(P[0] - 10, P[1], Q[1], FC(f, "güneye ", "south ", "nach Süden ") + f.$("b") + " km", true, true),
              f.text(10, 10, FC(f, "ort. hız büyüklüğü: ", "avg. velocity (magn.): ", "mittl. Geschw. (Betrag): ") + f.$("Vh") + " km/sa", { a: "start", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir tekne, A limanından çıkıp önce batıya doğru {a} km, sonra güneye doğru {b} km gidiyor ve B noktasında duruyor. A'dan B'ye ortalama hızının büyüklüğü {Vh} km/sa olduğuna göre teknenin tüm yolculuk boyunca ortalama sürati kaç km/sa'dır?",
            "A boat leaves harbour A, sails {a} km west and then {b} km south and stops at point B. The magnitude of its average velocity from A to B is {Vh} km/h. What is the boat's average speed over the whole trip, in km/h?",
            "Ein Boot legt in Hafen A ab, fährt {a} km nach Westen, dann {b} km nach Süden und hält in B. Der Betrag der mittleren Geschwindigkeit von A nach B beträgt {Vh} km/h. Wie groß ist die mittlere Bahngeschwindigkeit des Bootes auf der gesamten Fahrt, in km/h?")),
          steps: X((w) => [
            w("Yer değiştirme: |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} km. Süre t = |Δx| / V_hız = {=sqrt(a*a+b*b):1} / {Vh} = {=sqrt(a*a+b*b)/Vh:3} sa.", "Displacement: |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} km. Time t = |Δx| / V_vel = {=sqrt(a*a+b*b):1} / {Vh} = {=sqrt(a*a+b*b)/Vh:3} h.", "Verschiebung: |Δx| = √({a}² + {b}²) = {=sqrt(a*a+b*b):1} km. Zeit t = |Δx| / V_Geschw. = {=sqrt(a*a+b*b):1} / {Vh} = {=sqrt(a*a+b*b)/Vh:3} h."),
            w("Alınan yol {a} + {b} = {=a+b:0} km. Ortalama sürat = yol / süre = {=a+b:0} / {=sqrt(a*a+b*b)/Vh:3} = {=Vh*(a+b)/sqrt(a*a+b*b):1} km/sa.", "Distance travelled {a} + {b} = {=a+b:0} km. Average speed = distance / time = {=a+b:0} / {=sqrt(a*a+b*b)/Vh:3} = {=Vh*(a+b)/sqrt(a*a+b*b):1} km/h.", "Zurückgelegter Weg {a} + {b} = {=a+b:0} km. Mittlere Bahngeschwindigkeit = Weg / Zeit = {=a+b:0} / {=sqrt(a*a+b*b)/Vh:3} = {=Vh*(a+b)/sqrt(a*a+b*b):1} km/h."),
          ]),
        },
        { // k5 laboratuvar robotu: doğuya a, kuzeye b, batıya c → ortalama hız (m/s)
          vars: { s: S, a: "pick(s, 7, 10, 9, 12, 11)", b: "pick(s, 4, 8, 12, 12, 15)", c: "pick(s, 4, 4, 4, 3, 3)", t: "pick(s, 10, 25, 26, 60, 34)", P: "sqrt((a - c) * (a - c) + b * b) / t", d1: "(a + b + c) / t", d2: "sqrt((a + c) * (a + c) + b * b) / t", d3: "(a + b - c) / t", d4: "sqrt(a * a + b * b) / t" },
          unit: "m/s", decimals: 2,
          where: [isInt("P", 2), ...dist(["P", "d1", "d2", "d3", "d4"], 2)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            return rota(f, v.a, v.b, v.c, { ax: 30, la: FC(f, "doğuya ", "east ", "nach Osten ") + f.$("a") + " m", lb: FC(f, "kuzeye ", "north ", "nach Norden ") + f.$("b") + " m", lc: FC(f, "batıya ", "west ", "nach Westen ") + f.$("c") + " m", bilgi: [FC(f, "süre: ", "time: ", "Zeit: ") + f.$("t") + " s"], ek: (x0, y0) => f.simge("robot", x0 + 14, y0 - 16) });
          },
          text: X((w) => w("Bir laboratuvar robotu, yatay zeminde A noktasından başlayıp önce doğuya {a} m, sonra kuzeye {b} m, en sonunda batıya {c} m gidiyor ve B noktasında duruyor. Hareket {t} s sürdüğüne göre robotun A'dan B'ye ortalama hızının büyüklüğü kaç m/s'dir?",
            "A laboratory robot starts at point A on a level floor, drives {a} m east, then {b} m north and finally {c} m west and stops at point B. The motion takes {t} s. What is the magnitude of the robot's average velocity from A to B, in m/s?",
            "Ein Laborroboter startet in A auf ebenem Boden, fährt {a} m nach Osten, dann {b} m nach Norden und zuletzt {c} m nach Westen und hält in B. Die Bewegung dauert {t} s. Wie groß ist der Betrag der mittleren Geschwindigkeit des Roboters von A nach B, in m/s?")),
          steps: X((w) => [
            w("Doğu–batı bileşeni: {a} − {c} = {=a-c:0} m (doğuya); kuzey bileşeni {b} m. Yer değiştirme |Δx| = √({=a-c:0}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b):2} m.", "East–west component: {a} − {c} = {=a-c:0} m (east); north component {b} m. Displacement |Δx| = √({=a-c:0}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b):2} m.", "Ost–West-Komponente: {a} − {c} = {=a-c:0} m (nach Osten); Nord-Komponente {b} m. Verschiebung |Δx| = √({=a-c:0}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b):2} m."),
            w("Ortalama hız büyüklüğü = {=sqrt((a-c)*(a-c)+b*b):2} / {t} = {=sqrt((a-c)*(a-c)+b*b)/t:2} m/s. (Alınan yol {=a+b+c:0} m, sürat {=(a+b+c)/t:2} m/s olurdu.)", "Magnitude of average velocity = {=sqrt((a-c)*(a-c)+b*b):2} / {t} = {=sqrt((a-c)*(a-c)+b*b)/t:2} m/s. (The distance travelled is {=a+b+c:0} m, giving a speed of {=(a+b+c)/t:2} m/s.)", "Betrag der mittleren Geschwindigkeit = {=sqrt((a-c)*(a-c)+b*b):2} / {t} = {=sqrt((a-c)*(a-c)+b*b)/t:2} m/s. (Der Weg beträgt {=a+b+c:0} m, die Bahngeschwindigkeit wäre {=(a+b+c)/t:2} m/s.)"),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }

  // ---------- Aile "hareket-etap-ortalama" (9 | hareket, zor): etaplı yolculuk (mola, süreye göre dilimler, eksik etap) → ortalama sürat ----------
  { // blok kapsamı (aile-19, Muzaffer-A19)
    const { X, FC } = QB.ORTAK;
    const T0 = QB.templates.length;
    const dist = (exprs, k) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
    const isInt = (x, k = 0) => `abs((${x}) * ${Math.pow(10, k)} - round((${x}) * ${Math.pow(10, k)})) < 0.000001`;
    const S = { min: 1, max: 5 };
    // zaman şeridi: etaplar süreyle orantılı genişlikte; segs: [{d (süre), ust (üst yazı), alt (alt yazı), cls}]
    const serit = (f, segs, x0, x1, y, h) => {
      const tot = segs.reduce((a, g) => a + g.d, 0); let x = x0, out = "";
      segs.forEach((g) => { const w = (x1 - x0) * g.d / tot; out += f.rect(x, y, w, h, g.cls || "obj") + (g.ust ? f.text(x + w / 2, y - 10, g.ust, { size: 12, halo: true }) : "") + (g.alt ? f.text(x + w / 2, y + h + 12, g.alt, { size: 12, cls: "mut" }) : ""); x += w; });
      return out;
    };
    QB.add({
      id: "fiz9-hareket-etap-ortalama-surat-zor", subject: "fizik", topic: "hareket", grade: 9, level: 3,
      aile: "hareket-etap-ortalama", unit: "km/sa", decimals: 1,
      scenarios: [
        { // k1 şehirlerarası otobüs: iki etap + mola → ortalama sürat
          vars: { s: S, v1: "pick(s, 60, 60, 50, 80, 72)", t1: "pick(s, 1, 2.5, 2, 1, 2.5)", m: "pick(s, 20, 30, 30, 45, 30)", v2: "pick(s, 90, 90, 72, 80, 100)", t2: "pick(s, 2, 1, 1.5, 2, 2)", P: "(v1 * t1 + v2 * t2) / (t1 + t2 + m / 60)", d1: "(v1 + v2) / 2", d2: "(v1 * t1 + v2 * t2) / (t1 + t2)", d3: "(v1 * t1 + v2 * t2) / (t1 + t2 + m)", d4: "(v1 + v2) / 2 * (t1 + t2) / (t1 + t2 + m / 60)" },
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 150);
            s.add(f.zemin("plain", 20, 300, 56), f.car(26, 55, 40), f.text(20, 72, "A"), f.text(300, 72, "B"),
              serit(f, [{ d: v.t1, ust: v.v1 + " km/sa", alt: v.t1 + " " + FC(f, "sa", "h", "h") }, { d: v.m / 60, ust: FC(f, "mola", "stop", "Pause"), alt: v.m + " " + FC(f, "dk", "min", "min"), cls: "ghost" }, { d: v.t2, ust: v.v2 + " km/sa", alt: v.t2 + " " + FC(f, "sa", "h", "h") }], 20, 300, 106, 18));
            return s;
          },
          text: X((w) => w("Bir şehirlerarası otobüs, A kentinden B kentine giderken ilk {t1} saat boyunca {v1} km/sa, ardından {m} dakika mola verip son {t2} saat boyunca {v2} km/sa sabit süratle gidiyor. Otobüsün A'dan B'ye yolculuk boyunca (mola dahil) ortalama sürati kaç km/sa'dır?",
            "An intercity bus travels from city A to city B: for the first {t1} h at a constant {v1} km/h, then it stops for {m} minutes, then for the last {t2} h at a constant {v2} km/h. What is the bus's average speed for the whole journey from A to B (stop included), in km/h?",
            "Ein Fernbus fährt von Stadt A nach Stadt B: die ersten {t1} Stunden mit konstant {v1} km/h, dann {m} Minuten Pause, dann die letzten {t2} Stunden mit konstant {v2} km/h. Wie groß ist die mittlere Bahngeschwindigkeit auf der ganzen Fahrt von A nach B (einschließlich Pause), in km/h?")),
          steps: X((w) => [
            w("Alınan yol: x = {v1}·{t1} + {v2}·{t2} = {=v1*t1+v2*t2:1} km.", "Distance covered: x = {v1}·{t1} + {v2}·{t2} = {=v1*t1+v2*t2:1} km.", "Zurückgelegter Weg: x = {v1}·{t1} + {v2}·{t2} = {=v1*t1+v2*t2:1} km."),
            w("Toplam süre mola dahil: t = {t1} + {m}/60 + {t2} = {=t1+t2+m/60:3} sa. Ortalama sürat = {=v1*t1+v2*t2:1} / {=t1+t2+m/60:3} = {=(v1*t1+v2*t2)/(t1+t2+m/60):1} km/sa.", "Total time including the stop: t = {t1} + {m}/60 + {t2} = {=t1+t2+m/60:3} h. Average speed = {=v1*t1+v2*t2:1} / {=t1+t2+m/60:3} = {=(v1*t1+v2*t2)/(t1+t2+m/60):1} km/h.", "Gesamtzeit mit Pause: t = {t1} + {m}/60 + {t2} = {=t1+t2+m/60:3} h. Mittlere Bahngeschwindigkeit = {=v1*t1+v2*t2:1} / {=t1+t2+m/60:3} = {=(v1*t1+v2*t2)/(t1+t2+m/60):1} km/h."),
          ]),
        },
        { // k2 yolculuğun yarı süresi v1, öbür yarı süresi v2 → toplam yol
          vars: { s: S, T: "pick(s, 2, 3, 4, 2.5, 1.5)", v1: "pick(s, 60, 80, 45, 60, 40)", v2: "pick(s, 90, 100, 75, 80, 60)", x: "v1 * T / 2 + v2 * T / 2", d1: "(v1 + v2) * T", d2: "(v1 + v2) * T / 4", d3: "v1 * T / 2", d4: "2 * v1 * v2 / (v1 + v2) * T" },
          unit: "km", decimals: 1,
          where: [isInt("x", 1), ...dist(["x", "d1", "d2", "d3", "d4"], 1)],
          answer: "x", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 122);
            s.add(f.simge("train", 52, 26), serit(f, [{ d: 1, ust: v.v1 + " km/sa", alt: FC(f, "yarı süre", "first half-time", "1. Zeithälfte") }, { d: 1, ust: v.v2 + " km/sa", alt: FC(f, "yarı süre", "second half-time", "2. Zeithälfte") }], 20, 300, 56, 18), f.dimH(20, 300, 96, "T = " + f.$("T") + " " + FC(f, "sa", "h", "h"), true, true));
            return s;
          },
          text: X((w) => w("Bir yolcu treni, A'dan B'ye toplam {T} saat süren yolculuğunun ilk yarı süresinde {v1} km/sa, ikinci yarı süresinde {v2} km/sa sabit süratle gidiyor. A ile B arasındaki yol kaç km'dir?",
            "A passenger train takes {T} hours to go from A to B: during the first half of the travel time it moves at a constant {v1} km/h and during the second half at a constant {v2} km/h. What is the distance between A and B, in km?",
            "Ein Personenzug braucht von A nach B insgesamt {T} Stunden: in der ersten Hälfte der Fahrzeit fährt er mit konstant {v1} km/h, in der zweiten Hälfte mit konstant {v2} km/h. Wie groß ist die Strecke zwischen A und B, in km?")),
          steps: X((w) => [
            w("Her yarı süre {=T/2:2} sa. İlk yarıda yol x₁ = {v1} · {=T/2:2} = {=v1*T/2:1} km.", "Each half lasts {=T/2:2} h. In the first half the distance is x₁ = {v1} · {=T/2:2} = {=v1*T/2:1} km.", "Jede Hälfte dauert {=T/2:2} h. In der ersten Hälfte ist der Weg x₁ = {v1} · {=T/2:2} = {=v1*T/2:1} km."),
            w("İkinci yarıda x₂ = {v2} · {=T/2:2} = {=v2*T/2:1} km. Toplam yol x = {=v1*T/2:1} + {=v2*T/2:1} = {=v1*T/2+v2*T/2:1} km.", "In the second half x₂ = {v2} · {=T/2:2} = {=v2*T/2:1} km. Total distance x = {=v1*T/2:1} + {=v2*T/2:1} = {=v1*T/2+v2*T/2:1} km.", "In der zweiten Hälfte x₂ = {v2} · {=T/2:2} = {=v2*T/2:1} km. Gesamtweg x = {=v1*T/2:1} + {=v2*T/2:1} = {=v1*T/2+v2*T/2:1} km."),
          ]),
        },
        { // k3 yetişme hedefi: ilk etap yapıldı, kalan yolda gereken sürat
          vars: { s: S, L: "pick(s, 120, 150, 180, 240, 300)", v1: "pick(s, 60, 80, 100, 90, 100)", t1: "pick(s, 0.5, 1.5, 1, 1, 2)", T: "pick(s, 2.5, 2, 2, 2.5, 4)", v: "(L - v1 * t1) / (T - t1)", d1: "L / T", d2: "(L - v1 * t1) / T", d3: "2 * L / T - v1", d4: "L / (T - t1) - v1" },
          where: [isInt("v", 1), ...dist(["v", "d1", "d2", "d3", "d4"], 1)],
          answer: "v", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const x1 = 20 + 280 * v.v1 * v.t1 / v.L, s = f.svg(320, 126);
            s.add(f.rect(20, 50, x1 - 20, 20, "obj"), f.rect(x1, 50, 300 - x1, 20, "ghost"), f.car(x1 - 44, 50, 40), f.text(20, 86, "A"), f.text(300, 86, "B"),
              f.dimH(20, 300, 24, "L = " + f.$("L") + " km", false, true), f.text((20 + x1) / 2, 62, v.v1 + " km/sa", { size: 11, halo: true }), f.text((x1 + 300) / 2, 62, "v = ?", { halo: true }),
              f.text(160, 110, FC(f, "toplam süre: ", "total time: ", "Gesamtzeit: ") + f.$("T") + " " + FC(f, "sa", "h", "h") + FC(f, " (ilk ", " (first ", " (erste ") + f.$("t1") + FC(f, " sa: ", " h: ", " h: ") + f.$("v1") + " km/sa)", { cls: "mut", size: 12 }));
            return s;
          },
          text: X((w) => w("Bir otomobil, uzunluğu {L} km olan bir yolu toplam {T} saatte almak istiyor. Yolculuğun ilk {t1} saatinde {v1} km/sa sabit süratle gidiyor. Hedefe tam {T} saatte varabilmesi için kalan yolu sabit kaç km/sa süratle gitmelidir?",
            "A car wants to cover a {L} km road in a total of {T} hours. During the first {t1} h it drives at a constant {v1} km/h. At what constant speed, in km/h, must it cover the rest of the road to arrive after exactly {T} hours?",
            "Ein Auto will eine {L} km lange Strecke in insgesamt {T} Stunden zurücklegen. In den ersten {t1} h fährt es mit konstant {v1} km/h. Mit welcher konstanten Geschwindigkeit in km/h muss es den Rest fahren, um nach genau {T} Stunden anzukommen?")),
          steps: X((w) => [
            w("İlk etapta alınan yol {v1}·{t1} = {=v1*t1:1} km; kalan yol {L} − {=v1*t1:1} = {=L-v1*t1:1} km.", "Distance covered in the first stage {v1}·{t1} = {=v1*t1:1} km; remaining distance {L} − {=v1*t1:1} = {=L-v1*t1:1} km.", "Weg im ersten Abschnitt {v1}·{t1} = {=v1*t1:1} km; Restweg {L} − {=v1*t1:1} = {=L-v1*t1:1} km."),
            w("Kalan süre {T} − {t1} = {=T-t1:2} sa. Gerekli sürat v = {=L-v1*t1:1} / {=T-t1:2} = {=(L-v1*t1)/(T-t1):1} km/sa.", "Remaining time {T} − {t1} = {=T-t1:2} h. Required speed v = {=L-v1*t1:1} / {=T-t1:2} = {=(L-v1*t1)/(T-t1):1} km/h.", "Restzeit {T} − {t1} = {=T-t1:2} h. Erforderliche Geschwindigkeit v = {=L-v1*t1:1} / {=T-t1:2} = {=(L-v1*t1)/(T-t1):1} km/h."),
          ]),
        },
        { // k4 metro hattı: hareket halinde ortalama sürat v, duraklar dahil V → toplam durma süresi (ters)
          vars: { s: S, L: "pick(s, 8, 9, 12, 15, 18)", v: "pick(s, 40, 60, 60, 60, 45)", V: "pick(s, 20, 30, 40, 50, 36)", w: "(L / V - L / v) * 60", d1: "L / V * 60", d2: "L / v * 60", d3: "(L / V - L / v) * 30", d4: "L / (v - V) * 60" },
          unit: "dk", decimals: 0,
          where: [isInt("w"), ...dist(["w", "d1", "d2", "d3", "d4"], 0)],
          answer: "w", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(320, 132);
            s.add(f.line(30, 50, 290, 50, "ln thick"), f.circle(30, 50, 7), f.circle(290, 50, 7), f.simge("train", 110, 36), f.dimH(30, 290, 22, "L = " + f.$("L") + " km", false, true),
              f.text(30, 70, FC(f, "ilk durak", "first stop", "erste Haltestelle")), f.text(290, 70, FC(f, "son durak", "last stop", "letzte Haltestelle")),
              f.text(160, 96, FC(f, "hareket hâlinde ort. sürat: ", "average speed while moving: ", "Ø-Geschw. in Fahrt: ") + f.$("v") + " km/sa", { cls: "mut", size: 12 }), f.text(160, 114, FC(f, "duraklar dahil ort. sürat: ", "average speed incl. stops: ", "Ø-Geschw. inkl. Halte: ") + f.$("V") + " km/sa", { cls: "mut", size: 12 }));
            return s;
          },
          text: X((w) => w("Bir metro hattı {L} km uzunluğundadır. Tren, ara duraklarda beklemediği anlarda ortalama {v} km/sa süratle gidiyor; ara duraklardaki beklemeler dahil tüm hat boyunca ortalama sürati {V} km/sa oluyor. Tren ara duraklarda toplam kaç dakika beklemiştir?",
            "A metro line is {L} km long. While moving the train averages {v} km/h; including the waits at intermediate stops its average speed over the whole line is {V} km/h. How many minutes in total does the train wait at the intermediate stops?",
            "Eine U-Bahn-Linie ist {L} km lang. In Fahrt erreicht der Zug im Mittel {v} km/h; einschließlich der Wartezeiten an den Zwischenhalten beträgt die mittlere Geschwindigkeit über die ganze Linie {V} km/h. Wie viele Minuten wartet der Zug insgesamt an den Zwischenhalten?")),
          steps: X((w) => [
            w("Toplam süre t = {L} / {V} = {=L/V:3} sa = {=L/V*60:0} dk; hareket süresi t₀ = {L} / {v} = {=L/v:3} sa = {=L/v*60:0} dk.", "Total time t = {L} / {V} = {=L/V:3} h = {=L/V*60:0} min; moving time t₀ = {L} / {v} = {=L/v:3} h = {=L/v*60:0} min.", "Gesamtzeit t = {L} / {V} = {=L/V:3} h = {=L/V*60:0} min; Fahrzeit t₀ = {L} / {v} = {=L/v:3} h = {=L/v*60:0} min."),
            w("Bekleme süresi = t − t₀ = {=L/V*60:0} − {=L/v*60:0} = {=(L/V-L/v)*60:0} dk.", "Waiting time = t − t₀ = {=L/V*60:0} − {=L/v*60:0} = {=(L/V-L/v)*60:0} min.", "Wartezeit = t − t₀ = {=L/V*60:0} − {=L/v*60:0} = {=(L/V-L/v)*60:0} min."),
          ]),
        },
        { // k5 üç süre diliminde farklı sürat (hız–zaman çubukları) → ortalama sürat
          vars: { s: S, v1: "pick(s, 3, 4, 2, 3, 5)", t1: "pick(s, 20, 30, 60, 30, 40)", v2: "pick(s, 6, 5, 5, 8, 8)", t2: "pick(s, 20, 30, 40, 10, 40)", v3: "pick(s, 2, 3, 1, 6, 2)", t3: "pick(s, 10, 30, 10, 30, 10)", P: "(v1 * t1 + v2 * t2 + v3 * t3) / (t1 + t2 + t3)", d1: "(v1 + v2 + v3) / 3", d2: "(v1 * t1 + v2 * t2 + v3 * t3) / 3", d3: "3 / (1 / v1 + 1 / v2 + 1 / v3)", d4: "v1 + v2 + v3" },
          unit: "m/s", decimals: 1,
          where: [isInt("P", 1), ...dist(["P", "d1", "d2", "d3", "d4"], 1)],
          answer: "P", distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const T = v.t1 + v.t2 + v.t3, W = 250, x0 = 46, yb = 100, k = 70 / 8, ts = [v.t1, v.t2, v.t3], vs = [v.v1, v.v2, v.v3], s = f.svg(320, 142);
            let x = x0;
            s.add(f.arrow(x0, yb, 304, yb, "ln"), f.arrow(x0, yb, x0, 14, "ln"), f.text(304, yb + 28, "t (s)", { a: "end", cls: "mut" }), f.text(x0 + 6, 10, "v (m/s)", { a: "start", cls: "mut" }));
            ts.forEach((t, i) => { const w = W * t / T, h = vs[i] * k; s.add(f.rect(x, yb - h, w, h, "obj"), f.text(x + w / 2, yb - h - 9, f.$("v" + (i + 1)), { size: 12, halo: true }), f.text(x + w / 2, yb + 12, f.$("t" + (i + 1)), { size: 12, cls: "mut" })); x += w; });
            return s;
          },
          text: X((w) => w("Bir skuterci düz bir yolda ardışık üç süre diliminde hareket ediyor: ilk {t1} s boyunca {v1} m/s, sonraki {t2} s boyunca {v2} m/s, son {t3} s boyunca {v3} m/s sabit süratle gidiyor (şekildeki çubukların yüksekliği süratleri, genişliği süreleri gösterir). Tüm hareket boyunca ortalama sürati kaç m/s'dir?",
            "A scooter rider moves along a straight road in three consecutive time intervals: a constant {v1} m/s for the first {t1} s, {v2} m/s for the next {t2} s and {v3} m/s for the last {t3} s (in the figure the bar heights show the speeds and the widths the durations). What is the average speed over the whole motion, in m/s?",
            "Ein Rollerfahrer bewegt sich auf gerader Strecke in drei aufeinanderfolgenden Zeitabschnitten: die ersten {t1} s mit konstant {v1} m/s, die nächsten {t2} s mit {v2} m/s und die letzten {t3} s mit {v3} m/s (in der Abbildung zeigen die Balkenhöhen die Geschwindigkeiten, die Breiten die Dauern). Wie groß ist die mittlere Bahngeschwindigkeit über die gesamte Bewegung, in m/s?")),
          steps: X((w) => [
            w("Alınan yol: x = {v1}·{t1} + {v2}·{t2} + {v3}·{t3} = {=v1*t1+v2*t2+v3*t3:0} m.", "Distance covered: x = {v1}·{t1} + {v2}·{t2} + {v3}·{t3} = {=v1*t1+v2*t2+v3*t3:0} m.", "Zurückgelegter Weg: x = {v1}·{t1} + {v2}·{t2} + {v3}·{t3} = {=v1*t1+v2*t2+v3*t3:0} m."),
            w("Toplam süre t = {t1} + {t2} + {t3} = {=t1+t2+t3:0} s. Ortalama sürat = {=v1*t1+v2*t2+v3*t3:0} / {=t1+t2+t3:0} = {=(v1*t1+v2*t2+v3*t3)/(t1+t2+t3):1} m/s (süratlerin düz ortalaması değil, sürelerle ağırlıklı).", "Total time t = {t1} + {t2} + {t3} = {=t1+t2+t3:0} s. Average speed = {=v1*t1+v2*t2+v3*t3:0} / {=t1+t2+t3:0} = {=(v1*t1+v2*t2+v3*t3)/(t1+t2+t3):1} m/s (weighted by durations, not the plain mean of the speeds).", "Gesamtzeit t = {t1} + {t2} + {t3} = {=t1+t2+t3:0} s. Mittlere Bahngeschwindigkeit = {=v1*t1+v2*t2+v3*t3:0} / {=t1+t2+t3:0} = {=(v1*t1+v2*t2+v3*t3)/(t1+t2+t3):1} m/s (nach Dauern gewichtet, nicht das einfache Mittel)."),
          ]),
        },
      ],
    });
    QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
  }
})();
