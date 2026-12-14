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
