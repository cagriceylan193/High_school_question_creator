// FİZİK · Elektrik alan — çeşitlendirme şablonları (2. tur)
// Maarif 2026, 11. sınıf Elektrik ve Manyetizma: FİZ.11.2.2 elektriksel alanın matematiksel modeli,
// FİZ.11.2.3 Faraday kafesi.
//   düzgün alanda yavaşlayan protonun bölgeden çıkış sürati (çok adımlı, zor), karenin köşelerindeki
//   dört yükün merkezdeki bileşke alanı (şekilli), yüklü iletken küresel kabukta iç/dış alan ve Faraday
//   kafesi yargıları (yanılgılı), aynı alanda serbest bırakılan parçacıklarda sürat / kinetik enerji
//   sıralaması (yanılgılı, zor), baca gazındaki elektrostatik toz filtresi (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "elektrikalan", grade: 11, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  const sg = (x) => `{if:${x} > 0|+|−}{=abs(${x})}`;

  // ---------- 1) Düzgün alanda yavaşlayan proton: bölgeden çıkış sürati (çok adımlı, zor) ----------
  // a = qE/m = 10⁸·E (q/m = 1,6·10⁻¹⁹ / 1,6·10⁻²⁷) ; υ² = υ0² − 2·a·L → km/s ve cm ile υ = √(υ0² − 2·E·L)
  add({
    id: "fiz11-ealan-proton-yavaslama-cikis-surati", level: 3,
    vars: {
      v0: { min: 200, max: 1000, step: 50 },                                     // km/s
      E: { values: [500, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 8000, 10000] },  // N/C
      L: { values: [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40] },          // cm
      a: "1e8 * E",
      v: "sqrt(v0 * v0 - 2 * E * L)",
      d1: "sqrt(v0 * v0 + 2 * E * L)",     // alanın protonu hızlandırdığını sanmak
      d2: "sqrt(v0 * v0 - E * L)",         // υ² = υ0² − a·L (2 unutuldu)
      d3: "v0 - sqrt(2 * E * L)",          // karekökü terimlere dağıtmak
      d4: "sqrt(2 * E * L)",               // kaybedilen sürati cevap sanmak
    },
    where: ["v0 * v0 - 2 * E * L >= 0.04 * v0 * v0", "2 * E * L >= 0.15 * v0 * v0", exact("v", 0), "d3 > 0", ...distinct(["v", "d1", "d2", "d3", "d4"], 0)],
    answer: "v", decimals: 0, unit: "km/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir proton, büyüklüğü {E} N/C olan düzgün bir elektrik alanın bulunduğu {L} cm genişliğindeki bölgeye, alan çizgilerine paralel ve alanla zıt yönde {v0} km/s süratle giriyor. Proton bölgenin öbür ucundan çıkarken sürati kaç km/s olur? (Proton için m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; yer çekimi ihmal ediliyor.)",
      "A proton enters a region {L} cm wide containing a uniform electric field of magnitude {E} N/C. It moves parallel to the field lines but opposite to the field, with a speed of {v0} km/s. What is its speed, in km/s, as it leaves the region at the other side? (Proton: m = 1.6·10⁻²⁷ kg, q = +1.6·10<sup>−19</sup> C; gravity is neglected.)",
      "Ein Proton tritt mit {v0} km/s in einen {L} cm breiten Bereich mit einem homogenen elektrischen Feld der Stärke {E} N/C ein. Es bewegt sich parallel zu den Feldlinien, aber entgegen der Feldrichtung. Wie groß ist seine Geschwindigkeit in km/s, wenn es den Bereich auf der anderen Seite verlässt? (Proton: m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; die Schwerkraft wird vernachlässigt.)",
    ),
    // Kurgular: alan bölgesi, doğrusal hızlandırıcıda yavaşlatıcı aralık, proton tedavi cihazı, kütle spektrometresi ön seçicisi, iyon kaynağı çıkışı
    scenarios: [
      {},
      { text: T(
        "Bir doğrusal hızlandırıcıda protonlar, {L} cm uzunluğundaki bir elektrot aralığına alanla zıt yönde ve alan çizgilerine paralel {v0} km/s süratle giriyor; aralıktaki düzgün alanın büyüklüğü {E} N/C'dir. Proton aralığın öbür ucunda çıkarken sürati kaç km/s olur? (Proton için m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; yer çekimi ihmal ediliyor.)",
        "In a linear accelerator, protons enter a {L} cm electrode gap moving parallel to the field lines but opposite to the field, at {v0} km/s; the uniform field in the gap has magnitude {E} N/C. What is a proton's speed, in km/s, as it leaves at the other end? (Proton: m = 1.6·10⁻²⁷ kg, q = +1.6·10<sup>−19</sup> C; gravity is neglected.)",
        "In einem Linearbeschleuniger treten Protonen mit {v0} km/s parallel zu den Feldlinien, aber entgegen der Feldrichtung in eine {L} cm lange Elektrodenlücke ein; das homogene Feld dort hat den Betrag {E} N/C. Wie groß ist die Geschwindigkeit eines Protons in km/s, wenn es die Lücke am anderen Ende verlässt? (Proton: m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; Schwerkraft vernachlässigt.)") },
      { text: T(
        "Bir kanser tedavisi cihazında proton demeti, ışın doğrultusuna paralel ve ışınla zıt yönlü, büyüklüğü {E} N/C olan düzgün alanlı {L} cm genişliğindeki bir yavaşlatıcı bölgeden geçiriliyor. Protonlar bölgeye {v0} km/s süratle giriyor. Bölgeden çıktıklarındaki sürat kaç km/s olur? (Proton için m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; yer çekimi ihmal ediliyor.)",
        "In a cancer-therapy machine, a proton beam passes through a {L} cm wide decelerating region whose uniform field of magnitude {E} N/C points opposite to the beam direction. The protons enter at {v0} km/s. What is their speed, in km/s, on leaving the region? (Proton: m = 1.6·10⁻²⁷ kg, q = +1.6·10<sup>−19</sup> C; gravity is neglected.)",
        "In einem Gerät zur Krebstherapie läuft ein Protonenstrahl durch einen {L} cm breiten Bremsbereich, dessen homogenes Feld vom Betrag {E} N/C der Strahlrichtung entgegengerichtet ist. Die Protonen treten mit {v0} km/s ein. Wie groß ist ihre Geschwindigkeit in km/s beim Verlassen des Bereichs? (Proton: m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; Schwerkraft vernachlässigt.)") },
      { text: T(
        "Bir kütle spektrometresinin ön seçicisinde yüklü parçacıklar, alan çizgilerine paralel ve alanın tersi yönde ilerleyerek {L} cm uzunluğundaki, büyüklüğü {E} N/C olan düzgün alan bölgesine giriyor. Giriş sürati {v0} km/s olan bir H<sup>+</sup> iyonu (proton) bölgeden çıkarken kaç km/s süratle hareket eder? (m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; yer çekimi ihmal ediliyor.)",
        "In the pre-selector of a mass spectrometer, charged particles travel parallel to the field lines but opposite to the field into a {L} cm long region of uniform field of magnitude {E} N/C. An H<sup>+</sup> ion (a proton) entering at {v0} km/s leaves the region at what speed, in km/s? (m = 1.6·10⁻²⁷ kg, q = +1.6·10<sup>−19</sup> C; gravity is neglected.)",
        "Im Vorselektor eines Massenspektrometers laufen geladene Teilchen parallel zu den Feldlinien, aber entgegen der Feldrichtung, in einen {L} cm langen Bereich mit homogenem Feld vom Betrag {E} N/C. Mit welcher Geschwindigkeit in km/s verlässt ein H<sup>+</sup>-Ion (Proton), das mit {v0} km/s eintritt, den Bereich? (m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; Schwerkraft vernachlässigt.)") },
      { text: T(
        "Bir iyon kaynağından çıkan protonlar, kaynağın hemen önündeki {L} cm kalınlığındaki bir gözenekli levha (ızgara) bölgesine giriyor. Bölgede, protonların hareketine zıt yönde büyüklüğü {E} N/C olan düzgün bir alan vardır ve protonlar bölgeye {v0} km/s süratle giriyor. Protonlar ızgaradan çıktığında sürati kaç km/s olur? (m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; yer çekimi ihmal ediliyor.)",
        "Protons leaving an ion source enter a {L} cm thick grid region just in front of the source. In this region there is a uniform field of magnitude {E} N/C pointing opposite to the protons' motion, and the protons enter at {v0} km/s. What is their speed, in km/s, on leaving the grid? (m = 1.6·10⁻²⁷ kg, q = +1.6·10<sup>−19</sup> C; gravity is neglected.)",
        "Aus einer Ionenquelle austretende Protonen laufen in einen {L} cm dicken Gitterbereich direkt vor der Quelle. Dort herrscht ein homogenes Feld vom Betrag {E} N/C entgegen der Bewegungsrichtung der Protonen; sie treten mit {v0} km/s ein. Wie groß ist ihre Geschwindigkeit in km/s beim Verlassen des Gitters? (m = 1,6·10⁻²⁷ kg, q = +1,6·10<sup>−19</sup> C; Schwerkraft vernachlässigt.)") },
    ],
  });

  // ---------- 2) Karenin köşelerindeki dört yük: merkezdeki bileşke alan (şekilli) ----------
  // r² = a²/2 ; köşegen boyunca E = k·(q_A − q_C)/r² (A→C yönü), diğer köşegen k·(q_B − q_D)/r² ; dik → Pisagor.
  // q nC, a cm: k·q/r² = 1,8·10⁵·q/a² N/C
  // Karenin köşelerinde yükler: yük daireleri, alan sondası, çerçeve ve ek ölçü çizgisi kurguya göre değişir.
  const KARE_FIG = (o) => (v, f) => {
    const s = f.svg(o.dimV ? 372 : 320, 250);
    const x0 = 90, y0 = 40, w = 150;
    const lab = (q) => (q > 0 ? "+" : "−") + f.n(Math.abs(q)) + " nC";
    const P = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + w], [x0, y0 + w]], g = 11;
    const cx = x0 + w / 2, cy = y0 + w / 2;
    if (o.kutu) s.add(f.rect(4, 6, o.dimV ? 364 : 312, 240, "ghost", 8), f.text(160, 18, f.t(o.kutu), { cls: "mut" }));
    if (o.kure) {
      for (let i = 0; i < 4; i++) {
        const [ax, ay] = P[i], [bx, by] = P[(i + 1) % 4], d = Math.hypot(bx - ax, by - ay);
        const ux = (bx - ax) / d, uy = (by - ay) / d;
        s.add(f.line(ax + ux * g, ay + uy * g, bx - ux * g, by - uy * g, "thin"));
      }
      const dg = (g / Math.SQRT2) * Math.SQRT2 * 0.98, e = g / Math.SQRT2;
      s.add(f.dashed(x0 + e, y0 + e, x0 + w - e, y0 + w - e), f.dashed(x0 + w - e, y0 + e, x0 + e, y0 + w - e));
      [v.qA, v.qB, v.qC, v.qD].forEach((q, i) => s.add(f.yuk(P[i][0], P[i][1], q, { r: g, yaziCls: "b" })));
    } else {
      s.add(
        f.rect(x0, y0, w, w, "thin"),
        f.dashed(x0, y0, x0 + w, y0 + w), f.dashed(x0 + w, y0, x0, y0 + w),
        f.dot(x0, y0, 5), f.dot(x0 + w, y0, 5), f.dot(x0 + w, y0 + w, 5), f.dot(x0, y0 + w, 5));
    }
    s.add(
      f.text(x0 - 10 - (o.kure ? 6 : 0), y0 - 14 - (o.kure ? 6 : 0), "A: " + lab(v.qA), { a: "end", cls: "b" }),
      f.text(x0 + w + 10 + (o.kure ? 6 : 0), y0 - 14 - (o.kure ? 6 : 0), "B: " + lab(v.qB), { a: "start", cls: "b" }),
      f.text(x0 + w + 10 + (o.kure ? 6 : 0), y0 + w + 14 + (o.kure ? 6 : 0), "C: " + lab(v.qC), { a: "start", cls: "b" }),
      f.text(x0 - 10 - (o.kure ? 6 : 0), y0 + w + 14 + (o.kure ? 6 : 0), "D: " + lab(v.qD), { a: "end", cls: "b" }),
      o.sonda ? f.rect(cx - 5, cy - 5, 10, 10, "obj") + f.text(cx + 16, cy, f.t({ tr: "O (sonda)", en: "O (probe)", de: "O (Sonde)" }), { a: "start", halo: true }) : f.dot(cx, cy, 3) + f.text(cx + 14, cy, "O"),
      f.dimH(x0, x0 + w, y0 + w + 30, f.$("a") + " cm", true),
    );
    if (o.dimV) s.add(f.dimV(x0 + w + 70, y0, y0 + w, f.$("a") + " cm"));
    return s;
  };

  add({
    id: "fiz11-ealan-kare-kose-merkez-bileske", level: 2,
    vars: {
      a: { values: [20, 30, 60] },
      qA: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8] },
      qB: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8] },
      qC: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8] },
      qD: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 8] },
      K: "180000 / (a * a)",
      x: "qA - qC", y: "qB - qD",
      En: "K * sqrt(x * x + y * y)",
      d1: "K * (abs(qA) + abs(qB) + abs(qC) + abs(qD))",   // yönleri yok sayıp hepsini toplamak
      d2: "K * (abs(x) + abs(y))",                         // iki dik bileşeni cebirsel toplamak
      d3: "K * sqrt((qA + qC) ^ 2 + (qB + qD) ^ 2)",       // karşı köşelerin alanlarını aynı yönlü sanmak
      d4: "En / 2",                                        // uzaklığı köşegenin yarısı yerine kenar almak
    },
    where: ["x != 0", "y != 0", exact("En", 0), "En >= 50", ...distinct(["En", "d1", "d2", "d3", "d4"], 0)],
    answer: "En", decimals: 0, unit: "N/C",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir kenarı {a} cm olan karenin A, B, C ve D köşelerine şekildeki noktasal yükler sabitlenmiştir. Karenin köşegenlerinin kesiştiği O noktasındaki bileşke elektrik alanın büyüklüğü kaç N/C'dir? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
      "The point charges shown are fixed at the corners A, B, C and D of a square of side {a} cm. What is the magnitude of the resultant electric field, in N/C, at the point O where the diagonals intersect? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
      "An den Ecken A, B, C und D eines Quadrats mit der Seitenlänge {a} cm sind die gezeigten Punktladungen befestigt. Wie groß ist die resultierende elektrische Feldstärke in N/C im Diagonalenschnittpunkt O? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
    ),
    figure: KARE_FIG({ eski: true }),
    // Kurgular: karenin köşelerinde yükler; yalıtkan ayaklı küreler (masa), alan sondası, kare tahta, cam levha + ek ölçü
    scenarios: [
      { figure: KARE_FIG({}) },
      { figure: KARE_FIG({ kure: true, kutu: { tr: "masa", en: "table", de: "Tisch" } }), text: T(
        "Bir masanın üzerinde, kenarı {a} cm olan bir karenin A, B, C ve D köşelerine yalıtkan ayaklı küçük küreler yerleştirilmiş ve şekildeki yüklerle yüklenmiştir. Karenin köşegenlerinin kesiştiği O noktasındaki bileşke elektrik alanın büyüklüğü kaç N/C'dir? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
        "On a table, small spheres on insulating stands are placed at the corners A, B, C and D of a square of side {a} cm and carry the charges shown. What is the magnitude of the resultant electric field, in N/C, at the point O where the diagonals of the square intersect? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
        "Auf einem Tisch stehen an den Ecken A, B, C und D eines Quadrats mit der Seitenlänge {a} cm kleine Kugeln auf Isolierfüßen mit den gezeigten Ladungen. Wie groß ist die resultierende elektrische Feldstärke in N/C im Diagonalenschnittpunkt O des Quadrats? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)") },
      { figure: KARE_FIG({ sonda: true }), text: T(
        "Kenarı {a} cm olan bir karenin köşelerine şekildeki noktasal yükler sabitlenmiştir. Karenin merkezine, köşegenlerin kesiştiği O noktasına bir elektrik alan sondası yerleştirilecektir. Karenin köşegenlerinin kesiştiği O noktasındaki bileşke elektrik alanın büyüklüğü kaç N/C'dir? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
        "The point charges shown are fixed at the corners of a square of side {a} cm. An electric-field probe is to be placed at the centre of the square, the point O where the diagonals intersect. What is the magnitude of the resultant electric field, in N/C, at the point O where the diagonals of the square intersect? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
        "An den Ecken eines Quadrats mit der Seitenlänge {a} cm sind die gezeigten Punktladungen befestigt. Im Mittelpunkt O, dem Schnittpunkt der Diagonalen, soll eine Feldsonde platziert werden. Wie groß ist die resultierende elektrische Feldstärke in N/C im Diagonalenschnittpunkt O des Quadrats? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)") },
      { figure: KARE_FIG({ kure: true, kutu: { tr: "kare tahta", en: "square board", de: "quadratische Tafel" }, dimV: true }), text: T(
        "Kenarı {a} cm olan kare bir tahtanın köşelerine A, B, C ve D raptiyeleriyle yüklü küçük toplar tutturulmuştur; yükleri şekilde gösterilmiştir. Karenin köşegenlerinin kesiştiği O noktasındaki bileşke elektrik alanın büyüklüğü kaç N/C'dir? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
        "Charged small balls are attached with pins to the corners A, B, C and D of a square board of side {a} cm; their charges are shown in the figure. What is the magnitude of the resultant electric field, in N/C, at the point O where the diagonals of the square intersect? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
        "An den Ecken A, B, C und D eines quadratischen Brettes mit der Seitenlänge {a} cm sind geladene kleine Kugeln mit Nadeln befestigt; ihre Ladungen sind in der Abbildung angegeben. Wie groß ist die resultierende elektrische Feldstärke in N/C im Diagonalenschnittpunkt O des Quadrats? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)") },
      { figure: KARE_FIG({ sonda: true, dimV: true, kutu: { tr: "cam levha", en: "glass plate", de: "Glasplatte" } }), text: T(
        "Kenarı {a} cm olan kare biçimli bir cam levhanın köşelerinde A, B, C ve D noktalarında yalıtkan tutucularla sabitlenmiş küçük yükler vardır (şekil). Levhanın tam ortasındaki O noktasına küçük bir sonda konulmuştur. Karenin köşegenlerinin kesiştiği O noktasındaki bileşke elektrik alanın büyüklüğü kaç N/C'dir? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
        "At the corners A, B, C and D of a square glass plate of side {a} cm there are small charges held by insulating clamps (figure). A small probe is placed at point O in the exact middle of the plate. What is the magnitude of the resultant electric field, in N/C, at the point O where the diagonals of the square intersect? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)",
        "An den Ecken A, B, C und D einer quadratischen Glasplatte mit der Seitenlänge {a} cm befinden sich kleine, mit Isolierklemmen gehaltene Ladungen (Abbildung). Im Mittelpunkt O der Platte liegt eine kleine Sonde. Wie groß ist die resultierende elektrische Feldstärke in N/C im Diagonalenschnittpunkt O des Quadrats? (k = 9·10<sup>9</sup> N·m²/C²; 1 nC = 10<sup>−9</sup> C)") },
    ],
  });

  // Kurgular (v2) için iletken küre şekli: merkez O, K içeride (sola), L dışarıda (sağa); altta ölçekli r(K), R, r(L) ölçüleri.
  //   tur: "kabuk" | "kubbe" (yalıtkan sütunlu Van de Graaff kubbesi) | "kafes" (ayaklı tel kafes) | "delikli" (üstte delik + yalıtkan saplı bilye)
  //        | "folyo" (iple asılı folyo kaplı top). u: uzunluk birimi ("cm" | "m").
  const KB_FIG = (tur, u) => (v, f) => {
    const S = Math.min(200 / v.r2, 62 / v.R), cx = 120, cy = 104, Rp = v.R * S, xK = cx - v.r1 * S, xL = cx + v.r2 * S;
    const P = [], ol = (x1, x2, y) => f.line(x1, y, x2, y, "thin") + f.line(x1, y - 4, x1, y + 4, "thin") + f.line(x2, y - 4, x2, y + 4, "thin");
    const yay = (a) => [cx + Rp * Math.cos((a * Math.PI) / 180), cy - Rp * Math.sin((a * Math.PI) / 180)];
    let yb = cy + Rp;
    if (tur === "kabuk") P.push(f.circle(cx, cy, Rp, "ln"), f.circle(cx, cy, Rp - 3, "thin"));
    if (tur === "kubbe") { P.push(f.circle(cx, cy, Rp, "ln"), f.rect(cx - 7, cy + Rp, 14, 34, "obj"), f.rect(cx - 30, cy + Rp + 34, 60, 14, "obj", 2)); yb += 48; }
    if (tur === "kafes") {
      const rx = Rp * 0.45, ry = Rp * 0.35;
      P.push(f.circle(cx, cy, Rp, "ln"),
        f.path(`M ${cx} ${cy - Rp} A ${rx} ${Rp} 0 1 0 ${cx} ${cy + Rp} A ${rx} ${Rp} 0 1 0 ${cx} ${cy - Rp}`, "thin"),
        f.path(`M ${cx - Rp} ${cy} A ${Rp} ${ry} 0 1 0 ${cx + Rp} ${cy} A ${Rp} ${ry} 0 1 0 ${cx - Rp} ${cy}`, "thin"));
      const [a1, b1] = yay(240), [a2, b2] = yay(300);
      P.push(f.line(a1, b1, a1 - 8, cy + Rp + 22), f.line(a2, b2, a2 + 8, cy + Rp + 22), f.ground(cx - Rp - 12, cx + Rp + 12, cy + Rp + 22));
      yb += 30;
    }
    if (tur === "delikli") {
      const [a1, b1] = yay(100), [a2, b2] = yay(80), yB = cy - Rp - 20;
      P.push(f.path(`M ${a1} ${b1} A ${Rp} ${Rp} 0 1 0 ${a2} ${b2}`), f.circle(cx, yB, 7), f.line(cx, yB - 7, cx, 6, "ln thick"),
        f.text(cx + 14, yB, f.t({ tr: "bilye", en: "bead", de: "Kugel" }), { a: "start", halo: true }));
    }
    if (tur === "folyo") P.push(f.tavan(cx - 30, cx + 30, 12), f.line(cx, 12, cx, cy - Rp), f.circle(cx, cy, Rp));
    const y1 = yb + 18, y2 = y1 + 26, y3 = y2 + 26, s = f.svg(360, y3 + 24);
    s.add(...P,
      f.dot(cx, cy, 2.5), f.dot(xK, cy, 3.5), f.dot(xL, cy, 3.5),
      f.line(xK, cy, cx - Rp - 9, cy - Rp * 0.7 - 6, "thin"), f.text(cx - Rp - 15, cy - Rp * 0.7 - 12, "K", { cls: "b", halo: true }),
      f.text(xL, cy - 15, "L", { cls: "b", halo: true }),
      f.line(xK, cy + 5, xK, y1 + 4, "dash"), f.line(cx, cy + 4, cx, y3 + 4, "dash"), f.line(cx + Rp, cy, cx + Rp, y2 + 4, "dash"), f.line(xL, cy + 5, xL, y3 + 4, "dash"),
      ol(xK, cx, y1), f.text(xK - 7, y1, f.n(v.r1) + " " + u, { a: "end", cls: "mut" }),
      ol(cx, cx + Rp, y2), f.text(cx - 7, y2, "R = " + f.n(v.R) + " " + u, { a: "end", cls: "mut" }),
      ol(cx, xL, y3), f.text((cx + xL) / 2, y3 + 13, f.n(v.r2) + " " + u, { cls: "mut" }),
    );
    return s;
  };
  // Kurgular (v2) için çözüm adımları. o: { E: alan birimi, u: uzunluk birimi, kf: k·birimler katsayısı (HTML), on: ilk adım (T, isteğe bağlı), uc: III. adım (T) }
  const KB_ADIM = (o) => {
    const tr = [
      "I. Yük iletkenin dış yüzeyine dağılır; iletkenin içinde elektrik alan sıfırdır (Faraday kafesi). K içeride ({r1} " + o.u + " < {R} " + o.u + ") → I {if:s1|doğru|yanlış} ({EK} " + o.E + ", yükü noktasal sanan öğrencinin değeridir).",
      "II. Dışarıda iletken, merkezindeki noktasal yük gibi davranır; uzaklık merkezden ölçülür: E = " + o.kf + " · {Q} / {r2}² = {EL} " + o.E + " → II {if:s2|doğru|yanlış} ({ELw} " + o.E + ", uzaklığı yüzeyden ölçünce bulunur).",
      o.uc.tr,
    ];
    const en = [
      "I. The charge spreads over the outer surface; inside a conductor the electric field is zero (Faraday cage). K is inside ({r1} " + o.u + " < {R} " + o.u + ") → I is {if:s1|true|false} ({EK} " + o.E + " is what a student treating the charge as a point charge would get).",
      "II. Outside, the conductor acts like a point charge at its centre; the distance is measured from the centre: E = " + o.kf + " · {Q} / {r2}² = {EL} " + o.E + " → II is {if:s2|true|false} ({ELw} " + o.E + " comes from measuring from the surface).",
      o.uc.en,
    ];
    const de = [
      "I. Die Ladung verteilt sich auf der Außenfläche; im Inneren eines Leiters ist das Feld null (Faradayscher Käfig). K liegt innen ({r1} " + o.u + " < {R} " + o.u + ") → I ist {if:s1|richtig|falsch} ({EK} " + o.E + " erhält, wer die Ladung als Punktladung behandelt).",
      "II. Außen wirkt der Leiter wie eine Punktladung in seinem Mittelpunkt; der Abstand wird vom Mittelpunkt gemessen: E = " + o.kf + " · {Q} / {r2}² = {EL} " + o.E + " → II ist {if:s2|richtig|falsch} ({ELw} " + o.E + " ergibt sich, wenn man von der Oberfläche aus misst).",
      o.uc.de,
    ];
    if (o.on) { tr.unshift(o.on.tr); en.unshift(o.on.en); de.unshift(o.on.de); }
    return { tr, en, de };
  };
  // Kurgu değişkenleri: Q, R, r1, r2 değer listeleri; c: alan katsayısı (E = c·Q/r²); ek: ek koşullar.
  const KB_VARS = (Q, R, r1, r2, c) => ({
    Q, R: { values: R }, r1: { values: r1 }, r2: { values: r2 },
    EK: c + " * Q / (r1 * r1)", EL: c + " * Q / (r2 * r2)", ELw: c + " * Q / ((r2 - R) * (r2 - R))",
    s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, w: { values: [0, 1, 2] },
  });
  const KB_WHERE = (ek) => ["s1 + s2 + s3 < 3 or w == 0", "not (s2 and s3 and not s1) or w < 2", "not (s1 and not s2 and not s3) or w > 0", "r1 < R", "r2 > R", exact("EK", 0), exact("EL", 0), exact("ELw", 0), ...ek];
  const K9 = "(k = 9·10<sup>9</sup> N·m²/C²)";
  // ---------- 3) Yüklü iletken küresel kabuk: iç ve dış alan, Faraday kafesi (yanılgılı) ----------
  // İletkenin içinde E = 0 ; dışarıda E = kQ/r² (r merkezden) ; q nC, r cm: E = 9·10⁴·Q / r² N/C
  add({
    id: "fiz11-ealan-iletken-kabuk-faraday-yargi", level: 2,
    vars: {
      Q: { values: [2, 3, 4, 5, 6, 8, 10, 12] },
      R: { values: [5, 10, 15, 20] },
      r1: { values: [2, 3, 4, 5, 6, 8, 10, 12] },
      r2: { values: [10, 15, 20, 25, 30, 40, 50, 60] },
      EK: "90000 * Q / (r1 * r1)",
      EL: "90000 * Q / (r2 * r2)",
      ELw: "90000 * Q / ((r2 - R) * (r2 - R))",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      w: { values: [0, 1, 2] },   // şık harfi dengesi için: "üçü de doğru" ve "II–III" durumları seyreltilir
    },
    where: ["s1 + s2 + s3 < 3 or w == 0", "not (s2 and s3 and not s1) or w < 2", "not (s1 and not s2 and not s3) or w > 0", "r1 < R", "r2 > R", exact("EK", 0), exact("EL", 0), exact("ELw", 0), "EL >= 50"],
    statements: [
      { text: T("K noktasındaki elektrik alan {if:s1|sıfırdır|{EK} N/C'dir}.", "The electric field at point K is {if:s1|zero|{EK} N/C}.", "Die elektrische Feldstärke im Punkt K ist {if:s1|null|{EK} N/C}."),
        truth: "s1" },
      { text: T("L noktasındaki elektrik alanın büyüklüğü {if:s2|{EL}|{ELw}} N/C'dir.", "The magnitude of the electric field at point L is {if:s2|{EL}|{ELw}} N/C.", "Die elektrische Feldstärke im Punkt L beträgt {if:s2|{EL}|{ELw}} N/C."),
        truth: "s2" },
      { text: T("Kabuğun içine, kabuğa değmeyecek biçimde konan yüksüz bir elektroskobun yaprakları {if:s3|kapalı kalır|açılır}.", "If an uncharged electroscope is placed inside the shell without touching it, its leaves {if:s3|stay closed|spread apart}.", "Stellt man ein ungeladenes Elektroskop in die Kugelschale, ohne sie zu berühren, {if:s3|bleiben seine Blättchen geschlossen|spreizen sich seine Blättchen}."),
        truth: "s3" },
    ],
    // L1: içerideki alanı noktasal yük gibi hesaplayan öğrenci (iç alan sıfır değil, elektroskop açılır)
    // L2: uzaklığı kabuğun yüzeyinden ölçen öğrenci
    lures: [["1 - s1", "if(s1 + s3 == 2 and s2 == 0, 1, s2)", "1 - s3"], ["if(s2 == 1 and s1 + s3 == 0, 1, s1)", "1 - s2", "s3"]],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1 - s1", "s2", "1 - s3"], ["s1", "1 - s2", "s3"]],
    },
    text: T(
      "Yarıçapı {R} cm olan ince, içi boş iletken bir küresel kabuğa +{Q} nC yük veriliyor. K noktası kabuğun merkezinden {r1} cm, L noktası ise merkezden {r2} cm uzaklıktadır. Buna göre, (k = 9·10<sup>9</sup> N·m²/C²)",
      "A thin, hollow conducting spherical shell of radius {R} cm is given a charge of +{Q} nC. Point K is {r1} cm and point L is {r2} cm from the centre of the shell. Therefore, (k = 9·10<sup>9</sup> N·m²/C²)",
      "Eine dünne, hohle, leitende Kugelschale mit dem Radius {R} cm erhält die Ladung +{Q} nC. Der Punkt K ist {r1} cm, der Punkt L {r2} cm vom Mittelpunkt der Schale entfernt. Damit gilt: (k = 9·10<sup>9</sup> N·m²/C²)",
    ),
    // Kurgular (yalnız v2): kurgu 1 = ana kalıp (yalnız şekil eklenir). Fizik aynı (iletkenin içinde E = 0, dışarıda
    // merkezdeki noktasal yük gibi); düzenek ve durum değişir: Van de Graaff kubbesi, tel kafes, iç yüzeye değen bilye, elektronla yüklenen top.
    scenarios: [
      { figure: KB_FIG("kabuk", "cm") },
      { // k2: durdurulmuş Van de Graaff üretecinin kubbesi (μC, kN/C)
        vars: KB_VARS({ values: [1, 2, 3, 4] }, [15, 20, 25], [5, 8, 10, 12], [30, 40, 50, 60, 75], "90000"),
        where: KB_WHERE(["EL >= 10"]),
        text: T(
          "Bir Van de Graaff üretecinin yalıtkan sütun üzerindeki içi boş metal kubbesi +{Q} μC yükle yüklenmiş ve üreteç durdurulmuştur. Kubbenin yarıçapı {R} cm'dir. Kubbenin içindeki K noktası kubbenin merkezinden {r1} cm, dışarıdaki L noktası ise {r2} cm uzaklıktadır. " + K9 + " Buna göre,",
          "The hollow metal dome of a Van de Graaff generator, mounted on an insulating column, has been charged to +{Q} μC and the generator switched off. The dome's radius is {R} cm. Point K inside the dome is {r1} cm from its centre, point L outside is {r2} cm from it. " + K9,
          "Die hohle Metallkuppel eines Van-de-Graaff-Generators auf einer isolierenden Säule wurde auf +{Q} μC aufgeladen, danach wurde der Generator abgeschaltet. Der Kuppelradius beträgt {R} cm. Der Punkt K in der Kuppel ist {r1} cm, der Punkt L außerhalb {r2} cm von ihrem Mittelpunkt entfernt. " + K9),
        statements: [
          { text: T("Kubbenin içindeki K noktasında elektrik alan {if:s1|sıfırdır|{EK} kN/C'dir}.", "Inside the dome, at point K, the electric field is {if:s1|zero|{EK} kN/C}.", "Im Punkt K in der Kuppel ist die elektrische Feldstärke {if:s1|null|{EK} kN/C}.") },
          { text: T("Kubbenin dışındaki L noktasında elektrik alanın büyüklüğü {if:s2|{EL}|{ELw}} kN/C'dir.", "Outside the dome, at point L, the field has a magnitude of {if:s2|{EL}|{ELw}} kN/C.", "Außerhalb der Kuppel, im Punkt L, beträgt die Feldstärke {if:s2|{EL}|{ELw}} kN/C.") },
          { text: T("Kubbenin tepesindeki açıklıktan yalıtkan bir çubukla içeri sarkıtılan, kubbeye değmeyen yüksüz bir elektroskobun yaprakları {if:s3|kapalı kalır|açılır}.", "An uncharged electroscope lowered on an insulating rod through the opening at the top of the dome, without touching it, {if:s3|keeps its leaves closed|has its leaves spread apart}.", "Ein ungeladenes Elektroskop, das an einem Isolierstab durch die Öffnung oben in die Kuppel hinabgelassen wird, ohne sie zu berühren, {if:s3|behält geschlossene Blättchen|spreizt seine Blättchen}.") },
        ],
        steps: KB_ADIM({ E: "kN/C", u: "cm", kf: "9·10<sup>4</sup>",
          on: T("Kubbe içi boş bir iletkendir; üreteç durunca yük kubbenin dış yüzeyinde durgun kalır. Q μC ve r cm ile E = 9·10<sup>9</sup> · Q·10<sup>−6</sup> / (r·10<sup>−2</sup>)² N/C = 9·10<sup>4</sup> · Q / r² kN/C.",
            "The dome is a hollow conductor; once the generator stops, the charge stays at rest on the outer surface of the dome. With Q in μC and r in cm, E = 9·10<sup>9</sup> · Q·10<sup>−6</sup> / (r·10<sup>−2</sup>)² N/C = 9·10<sup>4</sup> · Q / r² kN/C.",
            "Die Kuppel ist ein hohler Leiter; steht der Generator still, ruht die Ladung auf ihrer Außenfläche. Mit Q in μC und r in cm gilt E = 9·10<sup>9</sup> · Q·10<sup>−6</sup> / (r·10<sup>−2</sup>)² N/C = 9·10<sup>4</sup> · Q / r² kN/C."),
          uc: T("III. Kubbenin içinde alan olmadığı için elektroskop etkiyle yüklenmez, yaprakları kapalı kalır → III {if:s3|doğru|yanlış}.",
            "III. There is no field inside the dome, so the electroscope is not charged by induction and its leaves stay closed → III is {if:s3|true|false}.",
            "III. In der Kuppel gibt es kein Feld, das Elektroskop wird nicht durch Influenz geladen, die Blättchen bleiben geschlossen → III ist {if:s3|richtig|falsch}.") }),
        figure: KB_FIG("kubbe", "cm"),
      },
      { // k3: içinde görevli bulunan, ayaklar üzerindeki küresel tel kafes (μC, m)
        vars: KB_VARS({ values: [10, 20, 30, 40] }, [1, 1.5, 2], [0.5, 1], [3, 4, 5, 6], "9000"),
        where: KB_WHERE([]),
        text: T(
          "Bir bilim merkezindeki gösteride, yarıçapı {R} m olan küresel bir tel kafes yalıtkan ayaklar üzerinde duruyor ve içinde bir görevli bulunuyor. Kafese +{Q} μC yük veriliyor; kafes ince, iletken bir küresel kabuk gibi davranıyor. Kafesin içindeki K noktası merkezden {r1} m, kafesin dışındaki L noktası ise {r2} m uzaklıktadır. " + K9 + " Buna göre,",
          "In a science-centre show, a spherical wire cage of radius {R} m stands on insulating legs with a presenter inside. The cage is given a charge of +{Q} μC and behaves like a thin conducting spherical shell. Point K inside the cage is {r1} m from the centre, point L outside the cage is {r2} m away. " + K9,
          "Bei einer Vorführung in einem Science Center steht ein kugelförmiger Drahtkäfig mit dem Radius {R} m auf isolierenden Beinen, in ihm befindet sich eine Vorführerin. Der Käfig erhält die Ladung +{Q} μC und verhält sich wie eine dünne leitende Kugelschale. Der Punkt K im Käfig ist {r1} m, der Punkt L außerhalb {r2} m vom Mittelpunkt entfernt. " + K9),
        statements: [
          { text: T("Görevlinin bulunduğu K noktasında kafesin yükünden kaynaklanan elektrik alan {if:s1|sıfırdır|{EK} N/C'dir}.", "At point K, where the presenter is, the electric field due to the cage's charge is {if:s1|zero|{EK} N/C}.", "Im Punkt K, wo sich die Vorführerin befindet, ist das von der Käfigladung erzeugte Feld {if:s1|null|{EK} N/C}.") },
          { text: T("Kafesin dışındaki L noktasında alanın büyüklüğü {if:s2|{EL}|{ELw}} N/C'dir.", "At point L outside the cage the field strength is {if:s2|{EL}|{ELw}} N/C.", "Im Punkt L außerhalb des Käfigs beträgt die Feldstärke {if:s2|{EL}|{ELw}} N/C.") },
          { text: T("Görevlinin elinde tuttuğu yüksüz elektroskobun yaprakları {if:s3|kapalı kalır|açılır}.", "The leaves of an uncharged electroscope held by the presenter {if:s3|stay closed|spread apart}.", "Die Blättchen eines ungeladenen Elektroskops in der Hand der Vorführerin {if:s3|bleiben geschlossen|spreizen sich}.") },
        ],
        steps: KB_ADIM({ E: "N/C", u: "m", kf: "9·10<sup>3</sup>",
          on: T("Q μC ve r m ile E = 9·10<sup>9</sup> · Q·10<sup>−6</sup> / r² = 9·10<sup>3</sup> · Q / r² N/C. Tel kafes, içi boş iletken gibi yükü dış yüzeyinde taşır.",
            "With Q in μC and r in m, E = 9·10<sup>9</sup> · Q·10<sup>−6</sup> / r² = 9·10<sup>3</sup> · Q / r² N/C. Like a hollow conductor, the wire cage carries its charge on the outside.",
            "Mit Q in μC und r in m gilt E = 9·10<sup>9</sup> · Q·10<sup>−6</sup> / r² = 9·10<sup>3</sup> · Q / r² N/C. Wie ein hohler Leiter trägt der Drahtkäfig seine Ladung außen."),
          uc: T("III. Kafesin içinde alan olmadığından görevlinin elindeki elektroskop etkiyle yüklenmez; yaprakları kapalı kalır → III {if:s3|doğru|yanlış}.",
            "III. There is no field inside the cage, so the electroscope in the presenter's hand is not charged by induction; its leaves stay closed → III is {if:s3|true|false}.",
            "III. Im Käfig gibt es kein Feld, das Elektroskop in der Hand der Vorführerin wird nicht durch Influenz geladen; die Blättchen bleiben geschlossen → III ist {if:s3|richtig|falsch}.") }),
        figure: KB_FIG("kafes", "m"),
      },
      { // k4: başta yüksüz, delikli kabuk; yüklü bilye iç yüzeye değdirilip çıkarılıyor (durum değişimi)
        vars: KB_VARS({ values: [2, 3, 4, 5, 6, 8] }, [8, 10, 12, 15], [2, 3, 4, 5, 6], [20, 25, 30, 40], "90000"),
        where: KB_WHERE(["EL >= 50"]),
        text: T(
          "Başlangıçta yüksüz olan, yarıçapı {R} cm ve tepesinde küçük bir delik bulunan ince metal küresel kabuk vardır. +{Q} nC yüklü küçük bir metal bilye yalıtkan sapından tutularak delikten içeri sokuluyor, kabuğun iç yüzeyine değdiriliyor ve geri çıkarılıyor. Kabuğun merkezinden K noktası {r1} cm (içeride), L noktası {r2} cm (dışarıda) uzaklıktadır. " + K9 + " Bilye çıkarıldıktan sonra,",
          "A thin metal spherical shell of radius {R} cm, initially uncharged, has a small hole at the top. A small metal bead carrying +{Q} nC is held by its insulating handle, put in through the hole, touched to the inner surface of the shell and taken out again. Point K is {r1} cm (inside) and point L {r2} cm (outside) from the centre of the shell. " + K9 + " After the bead has been removed:",
          "Eine anfangs ungeladene dünne Metallkugelschale mit dem Radius {R} cm hat oben ein kleines Loch. Eine kleine Metallkugel mit +{Q} nC wird an ihrem isolierenden Griff durch das Loch eingeführt, an die Innenfläche der Schale gehalten und wieder herausgezogen. Der Punkt K ist {r1} cm (innen), der Punkt L {r2} cm (außen) vom Mittelpunkt der Schale entfernt. " + K9 + " Nachdem die Kugel herausgezogen wurde, gilt:"),
        statements: [
          { text: T("Kabuğun içindeki K noktasında bileşke elektrik alan {if:s1|sıfır olur|{EK} N/C olur}.", "At point K inside the shell the resultant field is {if:s1|zero|{EK} N/C}.", "Im Punkt K in der Schale ist das resultierende Feld {if:s1|null|{EK} N/C}.") },
          { text: T("Kabuğun dışındaki L noktasında alanın büyüklüğü {if:s2|{EL}|{ELw}} N/C olur.", "At point L outside the shell the field has a magnitude of {if:s2|{EL}|{ELw}} N/C.", "Im Punkt L außerhalb der Schale hat das Feld den Betrag {if:s2|{EL}|{ELw}} N/C.") },
          { text: T("Dışarı çıkarılan bilye {if:s3|yüksüzdür|yükünün yarısını korur}.", "The bead that was taken out {if:s3|is uncharged|keeps half of its charge}.", "Die herausgezogene Kugel {if:s3|ist ungeladen|behält die Hälfte ihrer Ladung}.") },
        ],
        steps: KB_ADIM({ E: "N/C", u: "cm", kf: "9·10<sup>4</sup>",
          on: T("Bilye iç yüzeye değince bilye ile kabuk tek bir iletken olur; iletkenin yükü dış yüzeyde toplanır. Bilye bu iletkenin içinde kaldığı için bütün yükünü kabuğun dış yüzeyine verir: kabuk +{Q} nC olur.",
            "When the bead touches the inner surface, bead and shell form a single conductor whose charge gathers on its outer surface. The bead is inside this conductor, so all its charge moves to the outer surface of the shell: the shell carries +{Q} nC.",
            "Berührt die Kugel die Innenfläche, bilden Kugel und Schale einen einzigen Leiter, dessen Ladung sich auf der Außenfläche sammelt. Die Kugel liegt in diesem Leiter, also geht ihre gesamte Ladung auf die Außenfläche der Schale: die Schale trägt +{Q} nC."),
          uc: T("III. Bilyenin yükünün tamamı kabuğa geçtiğinden çıkarılan bilye yüksüzdür → III {if:s3|doğru|yanlış}.",
            "III. All of the bead's charge has gone to the shell, so the bead taken out is uncharged → III is {if:s3|true|false}.",
            "III. Die gesamte Ladung der Kugel ist auf die Schale übergegangen, die herausgezogene Kugel ist ungeladen → III ist {if:s3|richtig|falsch}.") }),
        figure: KB_FIG("delikli", "cm"),
      },
      { // k5: iple asılı, folyo kaplı top; yük fazla elektron sayısıyla verilir (negatif, |q| = n·e)
        vars: Object.assign({ n: { values: [1, 2, 3, 4, 5] } }, KB_VARS("1.6 * n", [5, 6, 8, 10], [2, 3, 4], [12, 15, 20, 24, 30], "90000")),
        where: KB_WHERE(["EL >= 50"]),
        text: T(
          "İçi boş, ince bir plastik top alüminyum folyoyla kaplanmış ve yalıtkan bir iple tavana asılmıştır; topun yarıçapı {R} cm'dir. Yünlü kumaşa sürtülmüş ebonit bir çubuk topa değdirilerek topa {n}·10<sup>10</sup> fazla elektron aktarılıyor. Topun merkezinden K noktası {r1} cm, L noktası {r2} cm uzaklıktadır. (e = 1,6·10<sup>−19</sup> C; k = 9·10<sup>9</sup> N·m²/C²) Buna göre,",
          "A thin hollow plastic ball covered with aluminium foil hangs from the ceiling on an insulating thread; its radius is {R} cm. An ebonite rod rubbed with wool is touched to the ball, giving it {n}·10<sup>10</sup> extra electrons. Point K is {r1} cm and point L {r2} cm from the centre of the ball. (e = 1.6·10<sup>−19</sup> C; k = 9·10<sup>9</sup> N·m²/C²)",
          "Ein dünner, hohler Kunststoffball ist mit Alufolie überzogen und hängt an einem isolierenden Faden von der Decke; sein Radius beträgt {R} cm. Ein mit Wolle geriebener Ebonitstab wird an den Ball gehalten und überträgt {n}·10<sup>10</sup> zusätzliche Elektronen. Der Punkt K ist {r1} cm, der Punkt L {r2} cm vom Mittelpunkt des Balls entfernt. (e = 1,6·10<sup>−19</sup> C; k = 9·10<sup>9</sup> N·m²/C²)"),
        statements: [
          { text: T("Topun içindeki K noktasında elektrik alan {if:s1|yoktur|{EK} N/C büyüklüğündedir}.", "At point K inside the ball there {if:s1|is no electric field|is an electric field of {EK} N/C}.", "Im Punkt K im Ball {if:s1|gibt es kein elektrisches Feld|herrscht ein Feld von {EK} N/C}.") },
          { text: T("Topun dışındaki L noktasında elektrik alanın büyüklüğü {if:s2|{EL}|{ELw}} N/C'dir.", "The field strength at point L outside the ball is {if:s2|{EL}|{ELw}} N/C.", "Die Feldstärke im Punkt L außerhalb des Balls beträgt {if:s2|{EL}|{ELw}} N/C.") },
          { text: T("Topun içine küçük bir delikten sokulan yüklü bir toz tanesine, topun yükünden dolayı {if:s3|elektriksel kuvvet etki etmez|elektriksel bir kuvvet etki eder}.", "A charged dust grain pushed into the ball through a small hole {if:s3|feels no electric force|feels an electric force} due to the ball's charge.", "Auf ein geladenes Staubkorn, das durch ein kleines Loch in den Ball gebracht wird, {if:s3|wirkt keine elektrische Kraft|wirkt eine elektrische Kraft} der Ballladung.") },
        ],
        steps: KB_ADIM({ E: "N/C", u: "cm", kf: "9·10<sup>4</sup>",
          on: T("Topun yükü q = −n·e = −{n}·10<sup>10</sup> · 1,6·10<sup>−19</sup> C = −{Q} nC. Folyo iletken olduğundan yük dış yüzeye dağılır; alanın büyüklüğünde |q| = {Q} nC kullanılır.",
            "The ball's charge is q = −n·e = −{n}·10<sup>10</sup> · 1.6·10<sup>−19</sup> C = −{Q} nC. The foil is a conductor, so the charge spreads over the outer surface; the field magnitude uses |q| = {Q} nC.",
            "Die Ladung des Balls ist q = −n·e = −{n}·10<sup>10</sup> · 1,6·10<sup>−19</sup> C = −{Q} nC. Die Folie leitet, die Ladung verteilt sich auf der Außenfläche; für den Feldbetrag zählt |q| = {Q} nC."),
          uc: T("III. Topun içinde alan olmadığından içerideki yüklü toz tanesi topun yükünden kuvvet görmez → III {if:s3|doğru|yanlış}.",
            "III. There is no field inside the ball, so the charged grain inside feels no force from the ball's charge → III is {if:s3|true|false}.",
            "III. Im Ball gibt es kein Feld, das geladene Korn innen erfährt keine Kraft von der Ballladung → III ist {if:s3|richtig|falsch}.") }),
        figure: KB_FIG("folyo", "cm"),
      },
    ],
  });

  // ---------- 4) Aynı düzgün alanda serbest bırakılan parçacıklar: sürat ya da kinetik enerji sıralaması (zor) ----------
  // F = qE ; a = qE/m → eşit sürede υ = qEt/m ∝ q/m ; eşit yolda Ek = qEd ∝ q (kütleden bağımsız)
  add({
    id: "fiz11-ealan-parcacik-surat-enerji-siralama", level: 3,
    vars: {
      qK: { values: [1, 2, 3, 4] }, qL: { values: [1, 2, 3, 4] }, qM: { values: [1, 2, 3, 4] },
      mK: { values: [1, 2, 3, 4, 6, 8] }, mL: { values: [1, 2, 3, 4, 6, 8] }, mM: { values: [1, 2, 3, 4, 6, 8] },
      s: { values: [0, 1] },     // 0: eşit süre sonra sürat, 1: eşit yol sonra kinetik enerji
    },
    where: ["qK != qL or qK != qM", "mK != mL or mK != mM"],
    items: { K: "if(s, qK, qK / mK)", L: "if(s, qL, qL / mL)", M: "if(s, qM, qM / mM)" },
    // yanılgılar: sürat ile kinetik enerjiyi karıştırmak (q ↔ q/m); kütleye bakmak (ağır olan yavaş / enerjisi büyük)
    lures: [{ K: "if(s, qK / mK, qK)", L: "if(s, qL / mL, qL)", M: "if(s, qM / mM, qM)" },
            { K: "if(s, mK, 1 / mK)", L: "if(s, mL, 1 / mL)", M: "if(s, mM, 1 / mM)" }],
    text: T(
      "Pozitif yüklü K, L ve M parçacıklarının yükleri sırasıyla {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q; kütleleri ise {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m'dir. Parçacıklar aynı düzgün elektrik alanın içinde durgun hâlden serbest bırakılıyor. {if:s|Her biri alan doğrultusunda eşit uzunlukta yol aldığı anda kinetik enerjileri E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> arasındaki ilişki nedir?|Serbest bırakıldıktan eşit süre sonra süratleri υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> arasındaki ilişki nedir?} (Yer çekimi ve parçacıkların birbirine etkisi ihmal ediliyor.)",
      "Positively charged particles K, L and M have charges {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q and masses {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. They are released from rest in the same uniform electric field. {if:s|When each has moved the same distance along the field, how are their kinetic energies E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> related?|How are their speeds υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> related after the same time?} (Gravity and the interaction between the particles are neglected.)",
      "Die positiv geladenen Teilchen K, L und M haben die Ladungen {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q und die Massen {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. Sie werden im selben homogenen elektrischen Feld aus der Ruhe losgelassen. {if:s|Wie verhalten sich ihre kinetischen Energien E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub>, wenn jedes Teilchen dieselbe Strecke in Feldrichtung zurückgelegt hat?|Wie verhalten sich ihre Geschwindigkeiten υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> nach derselben Zeit?} (Schwerkraft und Wechselwirkung der Teilchen werden vernachlässigt.)",
    ),
    // Kurgular: alandaki parçacıklar, toz tutucudaki zerreler, iyon motoru, mürekkep damlacıkları, lazer yazıcı toner taneleri
    scenarios: [
      {},
      { text: T(
        "Bir toz tutucuda pozitif yüklenmiş K, L ve M toz zerrelerinin yükleri sırasıyla {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q; kütleleri ise {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m'dir. Zerreler, levhalar arasındaki düzgün alanda durgun hâlden serbest bırakılıyor. {if:s|Her biri alan doğrultusunda eşit uzunlukta yol aldığı anda kinetik enerjileri E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> arasındaki ilişki nedir?|Serbest bırakıldıktan eşit süre sonra süratleri υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> arasındaki ilişki nedir?} (Yer çekimi, hava direnci ve zerrelerin birbirine etkisi ihmal ediliyor.)",
        "In a dust precipitator, positively charged dust particles K, L and M have charges {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q and masses {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. They are released from rest in the uniform field between the plates. {if:s|When each has moved the same distance along the field, how are their kinetic energies E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> related?|How are their speeds υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> related after the same time?} (Gravity, air resistance and the interaction between the particles are neglected.)",
        "In einem Staubfilter haben die positiv geladenen Staubteilchen K, L und M die Ladungen {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q und die Massen {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. Sie werden im homogenen Feld zwischen den Platten aus der Ruhe losgelassen. {if:s|Wie verhalten sich ihre kinetischen Energien E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub>, wenn jedes Teilchen dieselbe Strecke in Feldrichtung zurückgelegt hat?|Wie verhalten sich ihre Geschwindigkeiten υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> nach derselben Zeit?} (Schwerkraft, Luftwiderstand und Wechselwirkung der Teilchen werden vernachlässigt.)") },
      { text: T(
        "Bir iyon motorunun hızlandırma bölgesinde pozitif yüklü K, L ve M iyonlarının yükleri sırasıyla {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q; kütleleri ise {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m'dir. İyonlar aynı düzgün elektrik alanda durgun hâlden hızlandırılıyor. {if:s|Her biri alan doğrultusunda eşit uzunlukta yol aldığı anda kinetik enerjileri E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> arasındaki ilişki nedir?|Hızlanmaya başladıktan eşit süre sonra süratleri υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> arasındaki ilişki nedir?} (İyonların birbirine etkisi ihmal ediliyor.)",
        "In the acceleration region of an ion thruster, positive ions K, L and M have charges {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q and masses {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. They are accelerated from rest in the same uniform electric field. {if:s|When each has moved the same distance along the field, how are their kinetic energies E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> related?|How are their speeds υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> related after the same time of acceleration?} (The interaction between the ions is neglected.)",
        "Im Beschleunigungsbereich eines Ionentriebwerks haben die positiven Ionen K, L und M die Ladungen {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q und die Massen {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. Sie werden im selben homogenen elektrischen Feld aus der Ruhe beschleunigt. {if:s|Wie verhalten sich ihre kinetischen Energien E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub>, wenn jedes Ion dieselbe Strecke in Feldrichtung zurückgelegt hat?|Wie verhalten sich ihre Geschwindigkeiten υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> nach derselben Beschleunigungszeit?} (Die Wechselwirkung der Ionen wird vernachlässigt.)") },
      { text: T(
        "Mürekkep püskürtmeli bir yazıcıda pozitif yüklenen K, L ve M mürekkep damlacıklarının yükleri sırasıyla {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q; kütleleri ise {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m'dir. Damlacıklar, sapma levhalarının arasındaki düzgün alana, alan doğrultusunda durgun hâlden bırakılıyor. {if:s|Her biri alan doğrultusunda eşit uzunlukta yol aldığı anda kinetik enerjileri E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> arasındaki ilişki nedir?|Bırakıldıktan eşit süre sonra süratleri υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> arasındaki ilişki nedir?} (Yer çekimi, hava direnci ve damlacıkların birbirine etkisi ihmal ediliyor.)",
        "In an inkjet printer, positively charged ink droplets K, L and M have charges {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q and masses {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. The droplets are released from rest, along the field direction, in the uniform field between the deflection plates. {if:s|When each has moved the same distance along the field, how are their kinetic energies E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> related?|How are their speeds υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> related after the same time?} (Gravity, air resistance and the interaction between the droplets are neglected.)",
        "In einem Tintenstrahldrucker haben die positiv geladenen Tintentröpfchen K, L und M die Ladungen {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q und die Massen {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. Sie werden im homogenen Feld zwischen den Ablenkplatten in Feldrichtung aus der Ruhe losgelassen. {if:s|Wie verhalten sich ihre kinetischen Energien E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub>, wenn jedes Tröpfchen dieselbe Strecke in Feldrichtung zurückgelegt hat?|Wie verhalten sich ihre Geschwindigkeiten υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> nach derselben Zeit?} (Schwerkraft, Luftwiderstand und Wechselwirkung der Tröpfchen werden vernachlässigt.)") },
      { text: T(
        "Bir fotokopi makinesinin tambur bölgesinde pozitif yüklenmiş K, L ve M toner tanelerinin yükleri sırasıyla {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q; kütleleri ise {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m'dir. Taneler, tambur ile kâğıt arasındaki düzgün elektrik alanda durgun hâlden serbest bırakılıyor. {if:s|Her biri alan doğrultusunda eşit uzunlukta yol aldığı anda kinetik enerjileri E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> arasındaki ilişki nedir?|Serbest bırakıldıktan eşit süre sonra süratleri υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> arasındaki ilişki nedir?} (Yer çekimi ve tanelerin birbirine etkisi ihmal ediliyor.)",
        "In the drum region of a photocopier, positively charged toner grains K, L and M have charges {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q and masses {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. The grains are released from rest in the uniform electric field between the drum and the paper. {if:s|When each has moved the same distance along the field, how are their kinetic energies E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub> related?|How are their speeds υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> related after the same time?} (Gravity and the interaction between the grains are neglected.)",
        "Im Trommelbereich eines Fotokopierers haben die positiv geladenen Tonerkörner K, L und M die Ladungen {if:qK == 1||{qK}}q, {if:qL == 1||{qL}}q, {if:qM == 1||{qM}}q und die Massen {if:mK == 1||{mK}}m, {if:mL == 1||{mL}}m, {if:mM == 1||{mM}}m. Sie werden im homogenen elektrischen Feld zwischen Trommel und Papier aus der Ruhe losgelassen. {if:s|Wie verhalten sich ihre kinetischen Energien E<sub>K</sub>, E<sub>L</sub>, E<sub>M</sub>, wenn jedes Korn dieselbe Strecke in Feldrichtung zurückgelegt hat?|Wie verhalten sich ihre Geschwindigkeiten υ<sub>K</sub>, υ<sub>L</sub>, υ<sub>M</sub> nach derselben Zeit?} (Schwerkraft und Wechselwirkung der Körner werden vernachlässigt.)") },
    ],
  });

  // ---------- 5) Yazılı: bacadaki elektrostatik toz filtresi (MEB yazılı biçimi) ----------
  // F = qE ; a = F/m ; levhaya uzaklık D/2 = ½·a·t² ; gerekli levha yüksekliği h = υ_gaz·t
  QB.add({
    id: "yazili-ealan-elektrostatik-toz-filtresi",
    subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    outcome: "FİZ.11.2.2",
    skills: ["hesap", "gerekce"],
    vars: {
      qn: { values: [1, 2, 4, 5, 8] },          // ·10⁻¹⁶ C
      En: { values: [1, 2, 4, 5, 10] },         // ·10⁴ N/C
      mn: { values: [1, 2, 4, 5] },             // ·10⁻¹² kg
      D: { values: [10, 16, 20, 25, 32, 36, 40] },   // cm
      vg: { values: [2, 3, 4, 5, 6] },          // m/s
      neg: { values: [0, 1] },                  // 1: parçacık negatif yüklü
      a: "qn * En / mn",                        // m/s²
      t: "sqrt(D / (100 * a))",                 // s  (D/2 cm = ½·a·t²)
      h: "vg * t",                              // m
    },
    where: ["a >= 4", exact("t", 2), exact("h", 2), "t >= 0.02", "h <= 3"],
    text: T(
      "Bir fabrika bacasındaki elektrostatik toz filtresinde, aralarında {D} cm uzaklık bulunan düşey iki metal levha arasında yatay doğrultuda, büyüklüğü {En}·10<sup>4</sup> N/C olan düzgün bir elektrik alan oluşturulmuştur. Kütlesi {mn}·10⁻¹² kg ve yükü {if:neg|−|+}{qn}·10<sup>−16</sup> C olan bir toz parçacığı, levhaların tam ortasından alana giriyor. Parçacık baca gazıyla birlikte düşey doğrultuda sabit {vg} m/s süratle yükselmektedir; yatay doğrultuda durgun hâlden başlıyor. Yer çekiminin ve havanın yatay doğrultudaki direncinin etkisi ihmal ediliyor (basitleştirilmiş model). Buna göre aşağıdaki soruları cevaplayınız.",
      "In the electrostatic dust filter of a factory chimney there is a uniform horizontal electric field of magnitude {En}·10<sup>4</sup> N/C between two vertical metal plates {D} cm apart. A dust particle of mass {mn}·10⁻¹² kg and charge {if:neg|−|+}{qn}·10<sup>−16</sup> C enters the field exactly midway between the plates. The particle rises with the flue gas at a constant vertical speed of {vg} m/s and starts from rest horizontally. Gravity and the horizontal air resistance are neglected (simplified model). Answer the following questions.",
      "Im elektrostatischen Staubfilter eines Fabrikschornsteins herrscht zwischen zwei senkrechten Metallplatten im Abstand {D} cm ein homogenes, waagerechtes elektrisches Feld der Stärke {En}·10<sup>4</sup> N/C. Ein Staubteilchen mit der Masse {mn}·10⁻¹² kg und der Ladung {if:neg|−|+}{qn}·10<sup>−16</sup> C tritt genau in der Mitte zwischen den Platten ins Feld ein. Es steigt mit dem Rauchgas mit der konstanten Geschwindigkeit {vg} m/s senkrecht auf und ist waagerecht anfangs in Ruhe. Schwerkraft und waagerechter Luftwiderstand werden vernachlässigt (vereinfachtes Modell). Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "m/s²", answer: "a", decimals: 2,
        text: T("Parçacığın yatay doğrultudaki ivmesi kaç m/s² olur?", "What is the horizontal acceleration of the particle, in m/s²?", "Wie groß ist die waagerechte Beschleunigung des Teilchens in m/s²?"),
        partial: [{ points: 1, text: T("Elektriksel kuvveti F = q·E ile yazar.", "Writes the electric force as F = q·E.", "Schreibt die elektrische Kraft als F = q·E.") }],
        solution: T(
          "F = q·E = {qn}·10<sup>−16</sup> · {En}·10<sup>4</sup> = {=qn*En}·10<sup>−12</sup> N → a = F / m = {=qn*En}·10<sup>−12</sup> / ({mn}·10<sup>−12</sup>) = {a} m/s²",
          "F = q·E = {qn}·10<sup>−16</sup> · {En}·10<sup>4</sup> = {=qn*En}·10<sup>−12</sup> N → a = F / m = {=qn*En}·10<sup>−12</sup> / ({mn}·10<sup>−12</sup>) = {a} m/s²",
          "F = q·E = {qn}·10<sup>−16</sup> · {En}·10<sup>4</sup> = {=qn*En}·10<sup>−12</sup> N → a = F / m = {=qn*En}·10<sup>−12</sup> / ({mn}·10<sup>−12</sup>) = {a} m/s²",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("Parçacık hangi levhaya doğru sapar?", "Towards which plate is the particle deflected?", "Zu welcher Platte wird das Teilchen abgelenkt?"),
        options: [
          T("Pozitif (+) yüklü levhaya", "Towards the positive (+) plate", "Zur positiv (+) geladenen Platte"),
          T("Negatif (−) yüklü levhaya", "Towards the negative (−) plate", "Zur negativ (−) geladenen Platte"),
        ],
        answer: "if(neg, 1, 2)",
        solution: T(
          "Zıt yükler birbirini çeker: {if:neg|negatif yüklü parçacık pozitif (+) levhaya|pozitif yüklü parçacık negatif (−) levhaya} gider.",
          "Opposite charges attract: the {if:neg|negatively charged particle moves to the positive (+) plate|positively charged particle moves to the negative (−) plate}.",
          "Ungleichnamige Ladungen ziehen sich an: Das {if:neg|negativ geladene Teilchen wandert zur positiven (+) Platte|positiv geladene Teilchen wandert zur negativen (−) Platte}.",
        ),
      },
      {
        kind: "number", points: 2, unit: "s", answer: "t", decimals: 2,
        text: T("Parçacık kaç saniyede levhaya ulaşır?", "After how many seconds does the particle reach the plate?", "Nach wie vielen Sekunden erreicht das Teilchen die Platte?"),
        partial: [{ points: 1, text: T("Levhaya uzaklığın D/2 olduğunu ve x = ½·a·t² bağıntısını yazar.", "Uses the distance D/2 to the plate and x = ½·a·t².", "Verwendet den Abstand D/2 zur Platte und x = ½·a·t².") }],
        solution: T(
          "x = D/2 = {=D/200} m = ½ · {a} · t² → t² = 2 · {=D/200} / {a} = {=t*t} → t = {t} s",
          "x = D/2 = {=D/200} m = ½ · {a} · t² → t² = 2 · {=D/200} / {a} = {=t*t} → t = {t} s",
          "x = D/2 = {=D/200} m = ½ · {a} · t² → t² = 2 · {=D/200} / {a} = {=t*t} → t = {t} s",
        ),
      },
      {
        kind: "number", points: 2, unit: "m", answer: "h", decimals: 2,
        text: T("Parçacığın levhaya çarpıp tutulabilmesi için levhaların düşey uzunluğu en az kaç m olmalıdır?", "What is the minimum vertical length of the plates, in m, so that the particle hits a plate and is captured?", "Wie lang müssen die Platten senkrecht mindestens sein (in m), damit das Teilchen auf eine Platte trifft und festgehalten wird?"),
        solution: T(
          "Düşey hareket düzgün: h = υ<sub>gaz</sub> · t = {vg} · {t} = {h} m",
          "The vertical motion is uniform: h = υ<sub>gas</sub> · t = {vg} · {t} = {h} m",
          "Die senkrechte Bewegung ist gleichförmig: h = υ<sub>Gas</sub> · t = {vg} · {t} = {h} m",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("Levhalar arasındaki elektrik alan büyütülürse gereken en küçük levha uzunluğu nasıl değişir?", "If the electric field between the plates is increased, how does the minimum plate length change?", "Wie ändert sich die nötige Mindestlänge der Platten, wenn das elektrische Feld vergrößert wird?"),
        change: { before: "h", after: "vg * sqrt(D / (100 * a * 2))" },
        solution: T(
          "E büyürse F = qE ve a büyür; t = √(D / a) küçülür, h = υ·t de küçülür → azalır.",
          "A larger E gives a larger F = qE and a; t = √(D / a) becomes smaller, so h = υ·t decreases.",
          "Größeres E ergibt größere F = qE und a; t = √(D / a) wird kleiner, also nimmt h = υ·t ab.",
        ),
      },
      {
        kind: "text",
        text: T(
          "Filtreye girmeden önce tozların yüklenmesi neden gereklidir? Yükü daha büyük olan ama kütlesi aynı bir parçacık için levhalar daha kısa olabilir mi? Bulduğunuz bağıntılarla açıklayınız.",
          "Why must the dust be charged before it enters the filter? Could the plates be shorter for a particle with a larger charge but the same mass? Explain using your relations.",
          "Warum muss der Staub vor dem Filter aufgeladen werden? Könnten die Platten für ein Teilchen mit größerer Ladung, aber gleicher Masse kürzer sein? Begründe mit deinen Beziehungen.",
        ),
        model: T(
          "Elektrik alan yalnız yüklü cisimlere F = q·E kuvveti uygular; yüksüz tozlar sapmadan bacadan çıkar. Bu yüzden tozlar önce yüklenir. Kütle aynıyken q büyürse a = qE/m büyür, levhaya ulaşma süresi t = √(D/a) kısalır ve h = υ·t küçülür; levhalar daha kısa olabilir (bu soruda {h} m yerine daha az).",
          "An electric field exerts a force F = q·E only on charged bodies; uncharged dust would leave the chimney undeflected, so the dust is charged first. With the same mass, a larger q gives a larger a = qE/m, the time t = √(D/a) to reach a plate is shorter and h = υ·t is smaller; the plates could be shorter (less than {h} m here).",
          "Ein elektrisches Feld übt nur auf geladene Körper eine Kraft F = q·E aus; ungeladener Staub verließe den Schornstein unabgelenkt, daher wird er zuerst aufgeladen. Bei gleicher Masse ergibt größeres q eine größere Beschleunigung a = qE/m, die Zeit t = √(D/a) bis zur Platte wird kürzer und h = υ·t kleiner; die Platten könnten kürzer sein (hier weniger als {h} m).",
        ),
        rubric: [
          { points: 1, text: T("Elektriksel kuvvetin yalnız yüklü parçacıklara etki ettiğini (F = qE) belirtir.", "States that the electric force acts only on charged particles (F = qE).", "Gibt an, dass die elektrische Kraft nur auf geladene Teilchen wirkt (F = qE).") },
          { points: 1, text: T("q büyüyünce ivmenin büyüdüğünü ve sürenin kısaldığını açıklar.", "Explains that a larger q gives a larger acceleration and a shorter time.", "Erklärt, dass größeres q eine größere Beschleunigung und kürzere Zeit ergibt.") },
          { points: 1, text: T("Levha uzunluğunun h = υ·t ile azaldığı sonucuna varır.", "Concludes via h = υ·t that the plate length can be smaller.", "Folgert über h = υ·t, dass die Platten kürzer sein können.") },
        ],
      },
    ],
    // Kurgular: fabrika bacası filtresi, evde hava temizleyici, ameliyathane hava filtresi, çimento fabrikası, boya kabini
    scenarios: [
      {},
      { text: T(
        "Evde kullanılan bir hava temizleyicinin içinde dikey iki metal plaka yan yana durur; aralarındaki {D} cm'lik boşlukta yatay yönde {En}·10<sup>4</sup> N/C'lik düzgün bir alan vardır. Fan, havayı yukarı doğru {vg} m/s hızla üfler ve bu akımla taşınan, kütlesi {mn}·10⁻¹² kg, yükü {if:neg|−|+}{qn}·10<sup>−16</sup> C olan bir polen tanesi plakaların tam ortasından alana girer. Polenin yatay hızı başlangıçta sıfırdır; ağırlığı ve yatay hava sürtünmesi yok sayılır (sade model). Soruları yanıtlayınız.",
        "Inside a home air purifier two vertical metal plates stand side by side; in the {D} cm gap between them there is a uniform horizontal field of {En}·10<sup>4</sup> N/C. A fan blows air upwards at {vg} m/s, and a pollen grain carried by this stream, of mass {mn}·10⁻¹² kg and charge {if:neg|−|+}{qn}·10<sup>−16</sup> C, enters the field exactly midway between the plates. The pollen's horizontal velocity is initially zero; its weight and horizontal air friction are ignored (simple model). Answer the questions.",
        "In einem Haushalts-Luftreiniger stehen zwei senkrechte Metallplatten nebeneinander; im {D} cm breiten Spalt dazwischen herrscht ein homogenes waagerechtes Feld von {En}·10<sup>4</sup> N/C. Ein Ventilator bläst die Luft mit {vg} m/s nach oben, und ein von diesem Strom getragenes Pollenkorn mit der Masse {mn}·10⁻¹² kg und der Ladung {if:neg|−|+}{qn}·10<sup>−16</sup> C tritt genau in der Mitte zwischen den Platten in das Feld ein. Die waagerechte Geschwindigkeit des Pollens ist anfangs null; sein Gewicht und die waagerechte Luftreibung bleiben unberücksichtigt (einfaches Modell). Beantworte die Fragen.") },
      { text: T(
        "Bir ameliyathanenin havalandırma kanalında, {D} cm aralıklı dikey iki iletken levha, yatay doğrultuda {En}·10<sup>4</sup> N/C büyüklüğünde düzgün bir elektrik alan kurar. Kanaldaki temiz hava akımı yukarı yönde {vg} m/s sabit hızla ilerler. Bakteri taşıyan, kütlesi {mn}·10⁻¹² kg ve yükü {if:neg|−|+}{qn}·10<sup>−16</sup> C olan bir toz parçacığı, levhaların orta hizasından alana yetişir ve yatayda durgun başlar. Çekim kuvveti ile akışa dik direnç göz ardı edilecektir (basit model). Aşağıdakileri cevaplayınız.",
        "In the ventilation duct of an operating theatre, two vertical conducting plates {D} cm apart set up a uniform horizontal electric field of {En}·10<sup>4</sup> N/C. The clean air stream in the duct moves upwards at a constant {vg} m/s. A dust particle carrying bacteria, of mass {mn}·10⁻¹² kg and charge {if:neg|−|+}{qn}·10<sup>−16</sup> C, reaches the field along the mid-line between the plates and starts at rest horizontally. Gravity and the drag across the flow are ignored (simple model). Answer the following.",
        "Im Lüftungskanal eines Operationssaals erzeugen zwei senkrechte leitende Platten im Abstand {D} cm ein homogenes waagerechtes elektrisches Feld von {En}·10<sup>4</sup> N/C. Der saubere Luftstrom im Kanal bewegt sich mit konstant {vg} m/s nach oben. Ein Bakterien tragendes Staubteilchen mit der Masse {mn}·10⁻¹² kg und der Ladung {if:neg|−|+}{qn}·10<sup>−16</sup> C erreicht das Feld auf der Mittellinie zwischen den Platten und startet waagerecht in Ruhe. Die Schwerkraft und der Widerstand quer zur Strömung werden nicht berücksichtigt (einfaches Modell). Beantworte Folgendes.") },
      { text: T(
        "Bir çimento fabrikasında fırın gazları bacadan çıkmadan önce elektrostatik filtreye girer. Filtrede dikey duran iki metal levhanın arası {D} cm'dir ve levhalar arasında yatay, {En}·10<sup>4</sup> N/C şiddetinde düzgün bir alan bulunur. Gaz akımıyla birlikte düşey olarak {vg} m/s hızla yükselen, {mn}·10⁻¹² kg kütleli ve {if:neg|−|+}{qn}·10<sup>−16</sup> C yüklü bir çimento tozu parçacığı levhaların tam ortasından alana girer; yatayda ilk hızı yoktur. Yer çekimi ve yatay sürtünme önemsizdir (sadeleştirilmiş model). Sorulara cevap veriniz.",
        "In a cement factory, kiln gases pass through an electrostatic filter before leaving the chimney. In the filter, two vertical metal plates are {D} cm apart and there is a uniform horizontal field of {En}·10<sup>4</sup> N/C between them. A cement-dust particle of mass {mn}·10⁻¹² kg and charge {if:neg|−|+}{qn}·10<sup>−16</sup> C, rising vertically with the gas stream at {vg} m/s, enters the field exactly midway between the plates with no initial horizontal velocity. Gravity and horizontal friction are negligible (simplified model). Answer the questions.",
        "In einem Zementwerk durchlaufen die Ofengase vor dem Schornstein einen elektrostatischen Filter. Im Filter stehen zwei senkrechte Metallplatten {D} cm auseinander, und zwischen ihnen herrscht ein homogenes waagerechtes Feld von {En}·10<sup>4</sup> N/C. Ein Zementstaubteilchen der Masse {mn}·10⁻¹² kg und der Ladung {if:neg|−|+}{qn}·10<sup>−16</sup> C, das mit dem Gasstrom mit {vg} m/s senkrecht aufsteigt, tritt genau in der Mitte zwischen den Platten ohne waagerechte Anfangsgeschwindigkeit in das Feld ein. Schwerkraft und waagerechte Reibung sind vernachlässigbar (vereinfachtes Modell). Beantworte die Fragen.") },
      { text: T(
        "Bir otomobil boya kabininin egzoz bölümünde, yatay doğrultuda {En}·10<sup>4</sup> N/C'lik düzgün alan oluşturan iki dikey levha {D} cm ara ile yerleştirilmiştir. Kabinin egzoz havası yukarı doğru {vg} m/s sabit hızla akar. Havadaki, {mn}·10⁻¹² kg kütleli ve {if:neg|−|+}{qn}·10<sup>−16</sup> C yüklü bir boya sisi parçacığı levhalar arasına tam orta noktadan girer; yatay doğrultudaki ilk hızı sıfırdır. Ağırlık ve yatay hava direnci hesaba katılmaz (basit model). Aşağıdaki soruları çözünüz.",
        "In the exhaust section of a car paint booth, two vertical plates {D} cm apart create a uniform horizontal field of {En}·10<sup>4</sup> N/C. The booth's exhaust air flows upwards at a constant {vg} m/s. A paint-mist particle in the air, of mass {mn}·10⁻¹² kg and charge {if:neg|−|+}{qn}·10<sup>−16</sup> C, enters between the plates exactly at the midpoint; its initial horizontal velocity is zero. Weight and horizontal air resistance are not taken into account (simple model). Solve the following questions.",
        "Im Abluftbereich einer Autolackierkabine stehen zwei senkrechte Platten im Abstand {D} cm und erzeugen ein homogenes waagerechtes Feld von {En}·10<sup>4</sup> N/C. Die Abluft der Kabine strömt mit konstant {vg} m/s nach oben. Ein Farbnebelteilchen in der Luft mit der Masse {mn}·10⁻¹² kg und der Ladung {if:neg|−|+}{qn}·10<sup>−16</sup> C tritt genau in der Mitte zwischen die Platten ein; seine waagerechte Anfangsgeschwindigkeit ist null. Gewicht und waagerechter Luftwiderstand werden nicht berücksichtigt (einfaches Modell). Löse die folgenden Aufgaben.") },
    ],
  });

  QB.solve({
    "fiz11-ealan-proton-yavaslama-cikis-surati": {
      tr: [
        "Protona etki eden kuvvet alan yönündedir; proton alana zıt gittiği için yavaşlar. a = qE / m = 1,6·10<sup>−19</sup> · {E} / 1,6·10<sup>−27</sup> = {=E/10}·10<sup>9</sup> m/s².",
        "υ² = υ<sub>0</sub>² − 2·a·L: υ<sub>0</sub> = {v0}·10<sup>3</sup> m/s, L = {=L/100} m → υ² = {=v0*v0}·10<sup>6</sup> − 2 · {=E/10}·10<sup>9</sup> · {=L/100} = {=v*v}·10<sup>6</sup> m²/s².",
        "υ = √({=v*v})·10<sup>3</sup> m/s = {v} km/s. (Sık hata: alanın protonu hızlandırdığını sanmak → {=sqrt(v0*v0+2*E*L):0} km/s.)",
      ],
      en: [
        "The force on the proton points along the field; the proton moves against the field, so it slows down. a = qE / m = 1.6·10<sup>−19</sup> · {E} / 1.6·10<sup>−27</sup> = {=E/10}·10<sup>9</sup> m/s².",
        "υ² = υ<sub>0</sub>² − 2·a·L: υ<sub>0</sub> = {v0}·10<sup>3</sup> m/s, L = {=L/100} m → υ² = {=v0*v0}·10<sup>6</sup> − 2 · {=E/10}·10<sup>9</sup> · {=L/100} = {=v*v}·10<sup>6</sup> m²/s².",
        "υ = √({=v*v})·10<sup>3</sup> m/s = {v} km/s. (Common mistake: thinking the field speeds the proton up → {=sqrt(v0*v0+2*E*L):0} km/s.)",
      ],
      de: [
        "Die Kraft auf das Proton zeigt in Feldrichtung; das Proton bewegt sich gegen das Feld und wird langsamer. a = qE / m = 1,6·10<sup>−19</sup> · {E} / 1,6·10<sup>−27</sup> = {=E/10}·10<sup>9</sup> m/s².",
        "υ² = υ<sub>0</sub>² − 2·a·L: υ<sub>0</sub> = {v0}·10<sup>3</sup> m/s, L = {=L/100} m → υ² = {=v0*v0}·10<sup>6</sup> − 2 · {=E/10}·10<sup>9</sup> · {=L/100} = {=v*v}·10<sup>6</sup> m²/s².",
        "υ = √({=v*v})·10<sup>3</sup> m/s = {v} km/s. (Häufiger Fehler: annehmen, das Feld beschleunige das Proton → {=sqrt(v0*v0+2*E*L):0} km/s.)",
      ],
    },
    "fiz11-ealan-kare-kose-merkez-bileske": {
      tr: [
        "O noktasının her köşeye uzaklığı köşegenin yarısıdır: r² = a²/2 = {=a*a/2} cm². Bir köşedeki 1 nC'lik yükün O'daki alanı k·q/r² = 9·10<sup>9</sup> · 10<sup>−9</sup> / {=a*a/20000} = {K} N/C.",
        "Pozitif yükün alanı yükten dışarı, negatifinki yüke doğrudur. AC köşegeni boyunca (A → C yönü): {K} · ({qA} − ({qC})) = {=K*x} N/C; BD köşegeni boyunca (B → D yönü): {K} · ({qB} − ({qD})) = {=K*y} N/C.",
        "Köşegenler birbirine diktir: E = √({=K*x}² + {=K*y}²) = {En} N/C.",
      ],
      en: [
        "O is half a diagonal from each corner: r² = a²/2 = {=a*a/2} cm². The field of 1 nC at a corner is k·q/r² = 9·10<sup>9</sup> · 10<sup>−9</sup> / {=a*a/20000} = {K} N/C at O.",
        "A positive charge's field points away from it, a negative one's towards it. Along diagonal AC (direction A → C): {K} · ({qA} − ({qC})) = {=K*x} N/C; along diagonal BD (direction B → D): {K} · ({qB} − ({qD})) = {=K*y} N/C.",
        "The diagonals are perpendicular: E = √({=K*x}² + {=K*y}²) = {En} N/C.",
      ],
      de: [
        "O ist von jeder Ecke eine halbe Diagonale entfernt: r² = a²/2 = {=a*a/2} cm². Das Feld von 1 nC an einer Ecke ist in O k·q/r² = 9·10<sup>9</sup> · 10<sup>−9</sup> / {=a*a/20000} = {K} N/C.",
        "Das Feld einer positiven Ladung zeigt von ihr weg, das einer negativen zu ihr hin. Längs AC (Richtung A → C): {K} · ({qA} − ({qC})) = {=K*x} N/C; längs BD (Richtung B → D): {K} · ({qB} − ({qD})) = {=K*y} N/C.",
        "Die Diagonalen stehen senkrecht aufeinander: E = √({=K*x}² + {=K*y}²) = {En} N/C.",
      ],
    },
    "fiz11-ealan-iletken-kabuk-faraday-yargi": {
      tr: [
        "I. Yük iletkenin dış yüzeyine dağılır; iletken kabuğun içinde elektrik alan sıfırdır (Faraday kafesi). K içeride ({r1} cm < {R} cm) → I {if:s1|doğru|yanlış} ({EK} N/C, yükü noktasal sanan öğrencinin değeridir).",
        "II. Dışarıda kabuk, merkezdeki noktasal yük gibi davranır; uzaklık merkezden ölçülür: E = 9·10<sup>4</sup> · {Q} / {r2}² = {EL} N/C → II {if:s2|doğru|yanlış} ({ELw} N/C, uzaklığı yüzeyden ölçünce bulunur).",
        "III. İçeride alan olmadığı için elektroskop etkiyle yüklenmez, yaprakları kapalı kalır → III {if:s3|doğru|yanlış}.",
      ],
      en: [
        "I. The charge spreads over the outer surface; inside a conducting shell the electric field is zero (Faraday cage). K is inside ({r1} cm < {R} cm) → I is {if:s1|true|false} ({EK} N/C is what a student treating the charge as a point charge would get).",
        "II. Outside, the shell acts like a point charge at its centre; the distance is measured from the centre: E = 9·10<sup>4</sup> · {Q} / {r2}² = {EL} N/C → II is {if:s2|true|false} ({ELw} N/C comes from measuring from the surface).",
        "III. There is no field inside, so the electroscope is not charged by induction and its leaves stay closed → III is {if:s3|true|false}.",
      ],
      de: [
        "I. Die Ladung verteilt sich auf der Außenfläche; im Inneren einer leitenden Schale ist das Feld null (Faradayscher Käfig). K liegt innen ({r1} cm < {R} cm) → I ist {if:s1|richtig|falsch} ({EK} N/C erhält, wer die Ladung als Punktladung behandelt).",
        "II. Außen wirkt die Schale wie eine Punktladung im Mittelpunkt; der Abstand wird vom Mittelpunkt gemessen: E = 9·10<sup>4</sup> · {Q} / {r2}² = {EL} N/C → II ist {if:s2|richtig|falsch} ({ELw} N/C ergibt sich, wenn man von der Oberfläche aus misst).",
        "III. Innen gibt es kein Feld, das Elektroskop wird nicht durch Influenz geladen, die Blättchen bleiben geschlossen → III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz11-ealan-parcacik-surat-enerji-siralama": {
      tr: [
        "Her parçacığa F = q·E kuvveti etki eder; alan aynı olduğu için kuvvet yükle orantılıdır.",
        "{if:s|Eşit d yolunda iş W = F·d = q·E·d kinetik enerjiye dönüşür: E<sub>k</sub> ∝ q, kütleden bağımsızdır. K: {qK}, L: {qL}, M: {qM}.|a = qE/m, eşit t süresinde υ = a·t ∝ q/m. K: {qK}/{mK} = {=qK/mK:2}, L: {qL}/{mL} = {=qL/mL:2}, M: {qM}/{mM} = {=qM/mM:2}.}",
        "Sıralama bu değerlere göredir. (Sık yanılgılar: sürat ile kinetik enerjiyi karıştırmak; yalnız kütleye bakmak.)",
      ],
      en: [
        "Each particle feels F = q·E; the field is the same, so the force is proportional to the charge.",
        "{if:s|Over the same distance d the work W = F·d = q·E·d becomes kinetic energy: E<sub>k</sub> ∝ q, independent of mass. K: {qK}, L: {qL}, M: {qM}.|a = qE/m, so after the same time t, υ = a·t ∝ q/m. K: {qK}/{mK} = {=qK/mK:2}, L: {qL}/{mL} = {=qL/mL:2}, M: {qM}/{mM} = {=qM/mM:2}.}",
        "The order follows these values. (Common misconceptions: mixing up speed and kinetic energy; looking only at the mass.)",
      ],
      de: [
        "Auf jedes Teilchen wirkt F = q·E; das Feld ist gleich, die Kraft also proportional zur Ladung.",
        "{if:s|Auf derselben Strecke d wird die Arbeit W = F·d = q·E·d zu kinetischer Energie: E<sub>k</sub> ∝ q, unabhängig von der Masse. K: {qK}, L: {qL}, M: {qM}.|a = qE/m, nach derselben Zeit t gilt υ = a·t ∝ q/m. K: {qK}/{mK} = {=qK/mK:2}, L: {qL}/{mL} = {=qL/mL:2}, M: {qM}/{mM} = {=qM/mM:2}.}",
        "Die Reihenfolge ergibt sich aus diesen Werten. (Häufige Irrtümer: Geschwindigkeit und kinetische Energie verwechseln; nur auf die Masse achten.)",
      ],
    },
  });
})();
