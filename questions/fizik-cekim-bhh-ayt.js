// FİZİK · AYT kütle çekim ve basit harmonik hareket (4. tur kalıplar).
//   Uyduyu daha yüksek yörüngeye taşımak için gereken enerji; gezegen ile uydusu arasında net kütle çekim
//   kuvvetinin sıfır olduğu nokta (şekilli); yay–kütle sisteminde potansiyel enerji–konum grafiği yargıları
//   (grafikli); kütle, genlik ya da yay değişince periyot, en büyük sürat ve enerji (artar/azalır/değişmez).
//   Kütle çekim potansiyel enerjisi ve BHH Maarif programında yok: yalnız AYT (_mufredat.js → 0).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar
// (kuvvet integrali, ikiye bölme ile kök bulma, adım adım hareket benzetimi).
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k), out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;

  // ---------- 1) Uyduyu yüksek yörüngeye taşıma enerjisi ----------
  // Dairesel yörüngede E = −G·M·m / (2r) ; G·M = g·R² ; r = R + h.
  // ΔE = m·g·R/2 · (1/a − 1/b), a = 1 + h₁/R, b = 1 + h₂/R ; GJ cinsinden (R = 6400 km, g = 10 m/s²).
  QB.add({
    id: "fiz-kutlecekim-yorunge-yukseltme-enerji",
    subject: "fizik", topic: "kutlecekim", grade: 12, level: 3,
    vars: {
      m: { values: [200, 400, 500, 800, 1000] },
      hA: { values: [1, 2] }, hB: { values: [2, 3, 5] },
      a: "1 + hA", b: "1 + hB",
      E: "m * 0.032 * (1 / a - 1 / b)",
      d1: "m * 0.064 * (1 / a - 1 / b)",          // yalnız potansiyel enerji farkı
      d2: "m * 0.064 * (hB - hA)",                // m·g·h (yüzeydeki g sabit sanıldı)
      d3: "m * 0.032 * (1 / hA - 1 / hB)",        // yükseklik yarıçap yerine alındı
      d4: "m * 0.032 * (1 / (a * a) - 1 / (b * b))", // 1/r² ile hesap
    },
    where: ["hB > hA", exact("E", 2), ...distinct(["E", "d1", "d2", "d3", "d4"], 2)],
    answer: "E", decimals: 2, unit: "GJ",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Kütlesi {m} kg olan bir uydu, Dünya'nın çevresinde yerden yüksekliği {if:hA == 1|R|{hA}R} olan dairesel bir yörüngede dolanıyor. Uydu, yerden yüksekliği {hB}R olan dairesel bir yörüngeye taşınıyor. Buna göre uydunun toplam mekanik enerjisi kaç GJ artar? (R: Dünya'nın yarıçapı = 6400 km; yer yüzeyinde g = 10 m/s²; 1 GJ = 10⁹ J.)",
      "A satellite of mass {m} kg orbits the Earth in a circular orbit at a height of {if:hA == 1|R|{hA}R} above the ground. It is moved to a circular orbit at a height of {hB}R. By how many GJ does the total mechanical energy of the satellite increase? (R: Earth's radius = 6400 km; g = 10 m/s² at the surface; 1 GJ = 10⁹ J.)",
      "Ein Satellit der Masse {m} kg umkreist die Erde auf einer Kreisbahn in der Höhe {if:hA == 1|R|{hA}R} über dem Boden. Er wird auf eine Kreisbahn in der Höhe {hB}R gebracht. Um wie viele GJ nimmt seine mechanische Gesamtenergie zu? (R: Erdradius = 6400 km; g = 10 m/s² an der Oberfläche; 1 GJ = 10⁹ J.)",
    ),
  });

  // ---------- 2) Gezegen ile uydusu arasında net kuvvetin sıfır olduğu nokta (şekilli) ----------
  // G·M₁/x² = G·M₂/(d − x)² → x = d·√M₁ / (√M₁ + √M₂) = d·k/(k + 1), k = √(M₁/M₂)
  QB.add({
    id: "fiz-kutlecekim-gezegen-uydu-sifir-noktasi",
    subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
    vars: {
      k: { values: [2, 3, 4, 5, 6, 9] },
      n: "k * k",
      d: { values: [60, 120, 180, 240, 300, 360, 400] },
      x: "d * k / (k + 1)",
      d1: "d * n / (n + 1)",                  // kütle oranı (karekök alınmadan)
      d2: "d / (k + 1)",                      // uyduya olan uzaklık
      d3: "d / 2",                            // tam orta
      d4: "d * sqrt(k) / (sqrt(k) + 1)",      // kütle oranının dördüncü kökü
    },
    where: [exact("x", 1), ...distinct(["x", "d1", "d2", "d3", "d4"], 1)],
    answer: "x", decimals: 1, unit: T("bin km", "thousand km", "Tausend km"),
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Hayali bir X gezegeninin kütlesi, Y uydusunun kütlesinin {n} katıdır; merkezleri arasındaki uzaklık {d} bin km'dir. İki gökcisminin merkezlerini birleştiren doğru üzerinde, aralarındaki P noktasına konan bir cisme etki eden net kütle çekim kuvveti sıfırdır. Buna göre P noktası X gezegeninin merkezinden kaç bin km uzaktadır? (Diğer gökcisimlerinin etkisi önemsizdir.)",
      "The mass of an imaginary planet X is {n} times that of its moon Y; their centres are {d} thousand km apart. On the line joining their centres, at a point P between them, the net gravitational force on an object is zero. How far is P from the centre of planet X, in thousand km? (Other bodies have no effect.)",
      "Die Masse eines gedachten Planeten X ist {n}-mal so groß wie die seines Mondes Y; ihre Mittelpunkte sind {d} Tausend km voneinander entfernt. Auf der Verbindungslinie liegt zwischen ihnen ein Punkt P, an dem die resultierende Gravitationskraft auf einen Körper null ist. Wie weit ist P vom Mittelpunkt des Planeten X entfernt, in Tausend km? (Andere Himmelskörper haben keinen Einfluss.)",
    ),
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(320, 130);
        const x1 = 50, x2 = 280, y = 60, px = x1 + (x2 - x1) * (v.k / (v.k + 1));
        s.add(f.circle(x1, y, 30), f.text(x1, y, "X", { cls: "b" }), f.circle(x2, y, 10), f.text(x2, y - 20, "Y", { cls: "b" }));
        s.add(f.dashed(x1, y, x2, y), f.dot(px, y, 4), f.text(px, y - 14, "P", { cls: "b" }));
        s.add(f.dimH(x1, x2, 112, f.n(v.d) + f.t({ tr: " bin km", en: " thousand km", de: " Tausend km" }), true));
        return s;
      },
    },
    figure: (v, f) => {
      const s = f.svg(320, 130);
      const x1 = 50, x2 = 280, y = 60, px = x1 + (x2 - x1) * (v.k / (v.k + 1));
      s.add(f.dashed(x1 + 30, y, x2 - 10, y), f.circle(x1, y, 30), f.text(x1, y, "X", { cls: "b" }), f.circle(x2, y, 10), f.text(x2, y - 20, "Y", { cls: "b" }));
      s.add(f.dot(px, y, 4), f.text(px, y - 14, "P", { cls: "b" }));
      s.add(f.dimH(x1, x2, 112, f.n(v.d) + f.t({ tr: " bin km", en: " thousand km", de: " Tausend km" }), true));
      return s;
    },
  });

  // ---------- 3) Yay–kütle: potansiyel enerji–konum grafiği yargıları (grafikli) ----------
  // E = ½·k·A² ; x = A/2'de E_k = E − ½·k·(A/2)² = ¾·E ; periyot genlikten bağımsız.
  // BHH enerji–konum grafiği: sahne (üstte, kurguya özel) + E_p(x) parabolü ve toplam enerji çizgisi; dy: grafiğin aşağı kayması
  function bhhEgraf(v, f, sahne) {
    const s = f.svg(320, 308), dy = 118;
    const xc = 160, y0 = 160 + dy, W = 110, H = 120;
    const X = (x) => xc + (x / v.A) * W, Y = (e) => y0 - (e / v.E) * H;
    const pts = [];
    for (let i = -50; i <= 50; i++) { const x = (i / 50) * v.A; pts.push([X(x), Y(v.E * (x / v.A) ** 2)]); }
    s.add(sahne, f.arrow(30, y0, 300, y0), f.arrow(xc, y0 + 4, xc, 14 + dy), f.polyline(pts, "plot"));
    s.add(f.dashed(X(-v.A), Y(v.E), X(v.A), Y(v.E)), f.dashed(X(-v.A), Y(v.E), X(-v.A), y0), f.dashed(X(v.A), Y(v.E), X(v.A), y0));
    s.add(f.text(X(-v.A), y0 + 12, "−" + f.n(v.A), { cls: "mut", halo: true }), f.text(X(v.A), y0 + 12, f.n(v.A), { cls: "mut", halo: true }), f.text(xc, y0 + 12, "O", { cls: "mut", halo: true }));
    s.add(f.text(X(v.A) + 8, Y(v.E), f.n(v.E) + " J", { a: "start", cls: "mut", halo: true }), f.text(xc + 6, 14 + dy, "E_p (J)", { a: "start", halo: true }), f.text(314, y0 - 10, "x (cm)", { a: "end", halo: true }));
    return s;
  }

  QB.add({
    id: "fiz-bhh-enerji-konum-grafik-yargi",
    subject: "fizik", topic: "bhh", grade: 12, level: 2,
    vars: {
      E: { values: [0.4, 0.8, 1.2, 1.6, 2, 3.2] },
      A: { values: [10, 20, 40] },
      k: "2 * E / (A / 100) ^ 2",
      kw: "E / (A / 100) ^ 2",
      Ek: "0.75 * E", Ekw: "0.5 * E",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, q3: { values: [1, 1, 2, 3] },   // III yarı yarıya doğru
      ks: "if(s1 == 1, k, kw)", Eks: "if(s2 == 1, Ek, Ekw)",
    },
    where: [exact("k", 1)],
    statements: [
      {
        text: T("Yayın yay sabiti {ks} N/m'dir.", "The spring constant is {ks} N/m.", "Die Federkonstante beträgt {ks} N/m."),
        truth: "abs(ks - k) < 0.000001",
      },
      {
        text: T("Cisim x = {=A/2} cm konumundan geçerken kinetik enerjisi {Eks} J'dür.", "When the object passes x = {=A/2} cm, its kinetic energy is {Eks} J.", "Beim Durchgang durch x = {=A/2} cm beträgt die kinetische Energie des Körpers {Eks} J."),
        truth: "abs(Eks - Ek) < 0.000001",
      },
      {
        text: T(
          "Aynı sistem {=2*A} cm genlikle titreştirilirse periyodu {if:q3 == 1|değişmez|{if:q3 == 2|2 katına çıkar|√2 katına çıkar}}.",
          "If the same system oscillates with an amplitude of {=2*A} cm, its period {if:q3 == 1|stays the same|{if:q3 == 2|doubles|increases by a factor of √2}}.",
          "Schwingt dasselbe System mit der Amplitude {=2*A} cm, so {if:q3 == 1|bleibt seine Periodendauer gleich|{if:q3 == 2|verdoppelt sich seine Periodendauer|wird seine Periodendauer √2-mal so groß}}.",
        ),
        truth: "q3 == 1",
      },
    ],
    // yanılgı: kinetik enerji konumla doğrusal azalır (x = A/2'de E/2) ve büyük genlikte periyot uzar
    lures: [["if(s1 + (1 - s2) + (q3 != 1) == 0, 1, abs(ks - k) < 0.000001)", "abs(Eks - Ekw) < 0.000001", "q3 != 1"]],   // yanılgı boş kalmasın (II ve III doğruyken)
    text: T(
      "Sürtünmesiz yatay düzlemde yaya bağlı bir cisim, O denge noktası çevresinde basit harmonik hareket yapıyor. Sistemin esneklik potansiyel enerjisinin konuma bağlı grafiği ve toplam mekanik enerjisi şekildeki gibidir. Buna göre,",
      "An object attached to a spring oscillates in simple harmonic motion about the equilibrium point O on a frictionless horizontal plane. The graph shows the elastic potential energy of the system against position, together with the total mechanical energy. Accordingly,",
      "Ein an einer Feder befestigter Körper schwingt auf einer reibungsfreien waagerechten Ebene harmonisch um die Gleichgewichtslage O. Das Diagramm zeigt die Spannenergie des Systems in Abhängigkeit vom Ort sowie die mechanische Gesamtenergie. Demnach gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 190);
      const xc = 160, y0 = 160, W = 110, H = 120;
      const X = (x) => xc + (x / v.A) * W, Y = (e) => y0 - (e / v.E) * H;
      const pts = [];
      for (let i = -50; i <= 50; i++) { const x = (i / 50) * v.A; pts.push([X(x), Y(v.E * (x / v.A) ** 2)]); }
      s.add(f.arrow(30, y0, 300, y0), f.arrow(xc, y0 + 4, xc, 14), f.polyline(pts, "plot"));
      s.add(f.dashed(X(-v.A), Y(v.E), X(v.A), Y(v.E)), f.dashed(X(-v.A), Y(v.E), X(-v.A), y0), f.dashed(X(v.A), Y(v.E), X(v.A), y0));
      s.add(f.text(X(-v.A), y0 + 12, "−" + f.n(v.A), { cls: "mut" }), f.text(X(v.A), y0 + 12, f.n(v.A), { cls: "mut" }), f.text(xc, y0 + 12, "O", { cls: "mut" }));
      s.add(f.text(X(v.A) + 8, Y(v.E), f.n(v.E) + " J", { a: "start", cls: "mut" }), f.text(xc + 6, 14, "E_p (J)", { a: "start" }), f.text(314, y0 - 10, "x (cm)", { a: "end", halo: true }));
      return s;
    },
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(320, 190);
        const xc = 160, y0 = 160, W = 110, H = 120;
        const X = (x) => xc + (x / v.A) * W, Y = (e) => y0 - (e / v.E) * H;
        const pts = [];
        for (let i = -50; i <= 50; i++) { const x = (i / 50) * v.A; pts.push([X(x), Y(v.E * (x / v.A) ** 2)]); }
        s.add(f.arrow(30, y0, 300, y0), f.arrow(xc, y0 + 4, xc, 14), f.polyline(pts, "plot"));
        s.add(f.dashed(X(-v.A), Y(v.E), X(v.A), Y(v.E)), f.dashed(X(-v.A), Y(v.E), X(-v.A), y0), f.dashed(X(v.A), Y(v.E), X(v.A), y0));
        s.add(f.text(X(-v.A), y0 + 12, "−" + f.n(v.A), { cls: "mut" }), f.text(X(v.A), y0 + 12, f.n(v.A), { cls: "mut" }), f.text(xc, y0 + 12, "O", { cls: "mut" }));
        s.add(f.text(X(v.A) + 8, Y(v.E), f.n(v.E) + " J", { a: "start", cls: "mut" }), f.text(xc + 6, 14, "E_p (J)", { a: "start" }), f.text(304, y0 + 14, "x (cm)", { a: "end" }));
        return s;
      },
    },
    scenarios: [
      {},
      { // 2: tavandan asılı düşey yay (toplam potansiyel enerji: yay + yer çekimi, denge konumundan ölçülen uzanım)
        text: T(
          "Tavana asılı bir yayın ucundaki cisim, O denge noktası çevresinde düşey doğrultuda basit harmonik hareket yapıyor (yay hep gergin kalıyor). Sistemin (yay + yer çekimi) toplam potansiyel enerjisinin O'dan ölçülen konuma bağlı grafiği ve toplam mekanik enerjisi şekildeki gibidir. Buna göre,",
          "An object at the end of a spring hung from the ceiling performs vertical simple harmonic motion about the equilibrium point O (the spring stays taut). The graph shows the total potential energy of the system (spring plus gravity) against position measured from O, together with the total mechanical energy. Accordingly,",
          "Ein Körper an einer von der Decke hängenden Feder schwingt senkrecht harmonisch um die Gleichgewichtslage O (die Feder bleibt gespannt). Das Diagramm zeigt die gesamte potenzielle Energie des Systems (Feder plus Gravitation) in Abhängigkeit vom Ort ab O sowie die mechanische Gesamtenergie. Demnach gilt:",
        ),
        figure: (v, f) => bhhEgraf(v, f, f.duseyYay({ cx: 160, yT: 10, yc: 72, bw: 34, bh: 30, tur: "weight", ad: "m", yO: 72, A: 18, adA: "A", adO: "O" })),
      },
      { // 3: hava rayında araba
        text: T(
          "Hava rayında yaya bağlı bir araba, O denge noktası çevresinde basit harmonik hareket yapıyor (sürtünme yok). Sistemin esneklik potansiyel enerjisinin konuma bağlı grafiği ve toplam mekanik enerjisi şekildeki gibidir. Buna göre,",
          "A cart attached to a spring on an air track oscillates in simple harmonic motion about the equilibrium point O (no friction). The graph shows the elastic potential energy of the system against position, together with the total mechanical energy. Accordingly,",
          "Ein Wagen an einer Feder auf einer Luftkissenbahn schwingt reibungsfrei harmonisch um die Gleichgewichtslage O. Das Diagramm zeigt die Spannenergie des Systems in Abhängigkeit vom Ort sowie die mechanische Gesamtenergie. Demnach gilt:",
        ),
        figure: (v, f) => bhhEgraf(v, f, f.yatayYay({ xW: 30, yZ: 84, xc: 200, bw: 46, bh: 28, tur: "cart", ad: "", zemin: "plain", xEnd: 310, xO: 160, A: 40, adA: "A", adO: "O" })),
      },
      { // 4: buz üstünde kızak
        text: T(
          "Buz pistinde bir kızak, bir duvara yayla bağlı ve O denge noktası çevresinde basit harmonik hareket yapıyor (buzda sürtünme önemsiz). Sistemin esneklik potansiyel enerjisinin konuma bağlı grafiği ve toplam mekanik enerjisi şekildeki gibidir. Buna göre,",
          "On an ice rink a sled is attached to a wall by a spring and oscillates in simple harmonic motion about the equilibrium point O (friction on ice is negligible). The graph shows the elastic potential energy of the system against position, together with the total mechanical energy. Accordingly,",
          "Auf einer Eisbahn ist ein Schlitten über eine Feder mit einer Wand verbunden und schwingt harmonisch um die Gleichgewichtslage O (Reibung auf Eis vernachlässigbar). Das Diagramm zeigt die Spannenergie des Systems in Abhängigkeit vom Ort sowie die mechanische Gesamtenergie. Demnach gilt:",
        ),
        figure: (v, f) => bhhEgraf(v, f, f.yatayYay({ xW: 30, yZ: 84, xc: 200, bw: 56, bh: 30, tur: "sled", ad: "", zemin: "buz", xEnd: 310, xO: 160, A: 40, adA: "A", adO: "O" })),
      },
      { // 5: iki duvar arası, iki yay (toplam esneklik enerjisi, eşdeğer yay sabiti)
        text: T(
          "İki duvar arasına, her biri doğal boyunda iki özdeş yayla bağlanmış bir blok, sürtünmesiz zeminde O denge noktası çevresinde basit harmonik hareket yapıyor. İki yayın toplam esneklik potansiyel enerjisinin konuma bağlı grafiği ve toplam mekanik enerji şekildeki gibidir. Buna göre,",
          "A block held between two walls by two identical springs, both at natural length at rest, oscillates in simple harmonic motion about the equilibrium point O on a frictionless floor. The graph shows the total elastic potential energy of the two springs against position, together with the total mechanical energy. Accordingly,",
          "Ein Block, der über zwei gleiche Federn (im Gleichgewicht ungedehnt) zwischen zwei Wänden gehalten wird, schwingt auf reibungsfreiem Boden harmonisch um die Gleichgewichtslage O. Das Diagramm zeigt die gesamte Spannenergie beider Federn in Abhängigkeit vom Ort sowie die mechanische Gesamtenergie. Demnach gilt:",
        ),
        statements: [
          { text: T("İki yayın eşdeğer yay sabiti {ks} N/m'dir.", "The equivalent spring constant of the two springs is {ks} N/m.", "Die gesamte Federkonstante der beiden Federn beträgt {ks} N/m."), truth: "abs(ks - k) < 0.000001" },
          { text: T("Blok x = {=A/2} cm konumundan geçerken kinetik enerjisi {Eks} J'dür.", "When the block passes x = {=A/2} cm, its kinetic energy is {Eks} J.", "Beim Durchgang durch x = {=A/2} cm beträgt die kinetische Energie des Blocks {Eks} J."), truth: "abs(Eks - Ek) < 0.000001" },
          { text: T("Aynı sistem {=2*A} cm genlikle titreştirilirse periyodu {if:q3 == 1|değişmez|{if:q3 == 2|2 katına çıkar|√2 katına çıkar}}.", "If the same system oscillates with an amplitude of {=2*A} cm, its period {if:q3 == 1|stays the same|{if:q3 == 2|doubles|increases by a factor of √2}}.", "Schwingt dasselbe System mit der Amplitude {=2*A} cm, so {if:q3 == 1|bleibt seine Periodendauer gleich|{if:q3 == 2|verdoppelt sich seine Periodendauer|wird seine Periodendauer √2-mal so groß}}."), truth: "q3 == 1" },
        ],
        figure: (v, f) => bhhEgraf(v, f, f.zemin("plain", 30, 310, 84) + f.duvar(30, 40, 84, -1) + f.duvar(310, 40, 84, 1) + f.yayCiz(30, 66, 137, 66, 7, 6) + f.yayCiz(223, 66, 310, 66, 6, 6) + f.nesne("crate", 137, 40, 86, 44, "m") + f.dashed(180, 84, 180, 30) + f.text(180, 104, "O", { cls: "b", halo: true })),
      },
    ],
  });

  // ---------- 4) Yay–kütle: değişiklikte periyot, en büyük sürat, enerji ----------
  // sc 1: kütle 4 katı ; 2: genlik 2 katı ; 3: yay sabiti 4 katı olan yay ; 4: özdeş ikinci yay seri eklenir (k/2).
  QB.add({
    id: "fiz-bhh-yay-kutle-genlik-degisim",
    subject: "fizik", topic: "bhh", grade: 12, level: 2,
    vars: {
      sc: { min: 1, max: 4 },
      m: { values: [0.2, 0.5, 1, 2] },
      k: { values: [20, 50, 80, 200] },
      A: { values: [5, 10, 20] },
      fm: "if(sc == 1, 4, 1)", fA: "if(sc == 2, 2, 1)", fk: "pick(sc, 1, 1, 4, 0.5)",
      T1: "sqrt(m / k)", T2: "sqrt(fm * m / (fk * k))",
      V1: "A * sqrt(k / m)", V2: "fA * A * sqrt(fk * k / (fm * m))",
      E1: "k * A * A", E2: "fk * k * fA * fA * A * A",
    },
    changes: [
      { label: T("Periyot", "Period", "Periodendauer"), before: "T1", after: "T2" },
      { label: T("Cismin en büyük sürati", "Maximum speed of the object", "Höchstgeschwindigkeit des Körpers"), before: "V1", after: "V2" },
      { label: T("Sistemin toplam mekanik enerjisi", "Total mechanical energy of the system", "Mechanische Gesamtenergie des Systems"), before: "E1", after: "E2" },
    ],
    text: T(
      "Sürtünmesiz yatay düzlemde yay sabiti {k} N/m olan bir yaya bağlı {m} kg kütleli cisim, {A} cm genlikle basit harmonik hareket yapıyor. " +
        "{if:sc == 1|Cismin yerine kütlesi {=4*m} kg olan bir cisim bağlanıp aynı genlikle titreştiriliyor.|}{if:sc == 2|Aynı cisim {=2*A} cm genlikle titreştiriliyor.|}{if:sc == 3|Yay, yay sabiti {=4*k} N/m olan bir yayla değiştirilip cisim aynı genlikle titreştiriliyor.|}{if:sc == 4|Yayın ucuna özdeş ikinci bir yay eklenerek yaylar seri bağlanıyor ve cisim aynı genlikle titreştiriliyor.|}" +
        " Buna göre periyot, cismin en büyük sürati ve sistemin toplam mekanik enerjisi nasıl değişir?",
      "On a frictionless horizontal plane an object of mass {m} kg attached to a spring with a spring constant of {k} N/m oscillates in simple harmonic motion with an amplitude of {A} cm. " +
        "{if:sc == 1|The object is replaced by one of mass {=4*m} kg, which oscillates with the same amplitude.|}{if:sc == 2|The same object oscillates with an amplitude of {=2*A} cm.|}{if:sc == 3|The spring is replaced by one with a spring constant of {=4*k} N/m, and the object oscillates with the same amplitude.|}{if:sc == 4|A second identical spring is attached to the end of the spring so that the springs are in series, and the object oscillates with the same amplitude.|}" +
        " How do the period, the maximum speed of the object and the total mechanical energy of the system change?",
      "Auf einer reibungsfreien waagerechten Ebene schwingt ein Körper der Masse {m} kg an einer Feder mit der Federkonstante {k} N/m harmonisch mit der Amplitude {A} cm. " +
        "{if:sc == 1|Der Körper wird durch einen Körper der Masse {=4*m} kg ersetzt, der mit gleicher Amplitude schwingt.|}{if:sc == 2|Derselbe Körper schwingt mit der Amplitude {=2*A} cm.|}{if:sc == 3|Die Feder wird durch eine Feder mit der Federkonstante {=4*k} N/m ersetzt, und der Körper schwingt mit gleicher Amplitude.|}{if:sc == 4|An das Ende der Feder wird eine zweite gleiche Feder gehängt (Reihenschaltung), und der Körper schwingt mit gleicher Amplitude.|}" +
        " Wie ändern sich die Periodendauer, die Höchstgeschwindigkeit des Körpers und die mechanische Gesamtenergie des Systems?",
    ),
    scenarios: [
      {},
      { // 2: tavandan asılı düşey yay–kütle; yay hep gergin
        vars: {
          sc: { min: 1, max: 4 },
          m: { values: [0.2, 0.5, 1, 2] }, k: { values: [20, 50, 80, 200] }, A: { values: [2, 3, 5, 8] },
          fm: "pick(sc, 1, 4, 1, 1)", fA: "pick(sc, 1, 1, 2, 1)", fk: "pick(sc, 1, 1, 1, 2)",
          T1: "sqrt(m / k)", T2: "sqrt(fm * m / (fk * k))",
          V1: "A * sqrt(k / m)", V2: "fA * A * sqrt(fk * k / (fm * m))",
          E1: "k * A * A", E2: "fk * k * fA * fA * A * A",
        },
        where: ["4 * A / 100 <= m * 10 / k"],
        text: T(
          "Tavana asılı bir yayın ucundaki {m} kg kütleli cisim, denge konumundan {A} cm aşağı çekilip bırakılıyor ve düşey doğrultuda basit harmonik hareket yapıyor (yay yay sabiti {k} N/m olup hareket boyunca hep gergin kalır; hava direnci önemsizdir). " +
            "{if:sc == 1|Aynı düzenek Ay'a götürülüp aynı genlikle titreştiriliyor.|}{if:sc == 2|Cismin yerine kütlesi {=4*m} kg olan bir cisim asılıp aynı genlikle titreştiriliyor.|}{if:sc == 3|Cisim denge konumundan {=2*A} cm aşağı çekilip bırakılıyor.|}{if:sc == 4|Yaya, özdeş ikinci bir yay paralel bağlanıyor ve cisim aynı genlikle titreştiriliyor.|}" +
            " Buna göre periyot, cismin en büyük sürati ve sistemin toplam mekanik enerjisi (denge konumuna göre yay ve yer çekimi enerjisi toplamı) nasıl değişir?",
          "An object of mass {m} kg at the end of a spring hung from the ceiling is pulled {A} cm down from its equilibrium position and released, and performs vertical simple harmonic motion (the spring constant is {k} N/m and the spring stays taut throughout; air resistance is negligible). " +
            "{if:sc == 1|The same setup is taken to the Moon and oscillates with the same amplitude.|}{if:sc == 2|The object is replaced by one of mass {=4*m} kg, which oscillates with the same amplitude.|}{if:sc == 3|The object is pulled {=2*A} cm down from equilibrium and released.|}{if:sc == 4|A second identical spring is connected in parallel to the spring and the object oscillates with the same amplitude.|}" +
            " How do the period, the maximum speed of the object and the total mechanical energy of the system (spring plus gravitational energy relative to the equilibrium position) change?",
          "Ein Körper der Masse {m} kg an einer von der Decke hängenden Feder wird {A} cm unter die Gleichgewichtslage gezogen, losgelassen und schwingt senkrecht harmonisch (Federkonstante {k} N/m; die Feder bleibt stets gespannt; Luftwiderstand vernachlässigbar). " +
            "{if:sc == 1|Derselbe Aufbau wird zum Mond gebracht und schwingt mit gleicher Amplitude.|}{if:sc == 2|Der Körper wird durch einen Körper der Masse {=4*m} kg ersetzt, der mit gleicher Amplitude schwingt.|}{if:sc == 3|Der Körper wird {=2*A} cm unter die Gleichgewichtslage gezogen und losgelassen.|}{if:sc == 4|Parallel zur Feder wird eine zweite gleiche Feder geschaltet, und der Körper schwingt mit gleicher Amplitude.|}" +
            " Wie ändern sich die Periodendauer, die Höchstgeschwindigkeit des Körpers und die mechanische Gesamtenergie des Systems (Feder- plus Gravitationsenergie bezogen auf die Gleichgewichtslage)?",
        ),
        steps: {
          tr: ["Bağıntılar: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A² (denge konumundan ölçülen uzanım için yay ve yer çekimi enerjisinin toplamı); g bu bağıntılarda yoktur.", "{if:sc == 1|Ay'da g değişir ama m, k ve A aynıdır: T, υ<sub>max</sub> ve E değişmez.|}{if:sc == 2|m 4 katı → T 2 katı, υ<sub>max</sub> yarıya iner, E (k ve A aynı) değişmez.|}{if:sc == 3|A 2 katı → T değişmez, υ<sub>max</sub> 2 katı, E 4 katı.|}{if:sc == 4|Paralel bağlamada k<sub>eş</sub> = 2k → T 1/√2 katı (azalır), υ<sub>max</sub> √2 katı (artar), E 2 katı (artar).|}"],
          en: ["Relations: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A² (spring plus gravitational energy for displacement measured from equilibrium); g does not appear in them.", "{if:sc == 1|On the Moon g changes but m, k and A are the same: T, υ<sub>max</sub> and E do not change.|}{if:sc == 2|m four times → T doubles, υ<sub>max</sub> halves, E (same k and A) stays the same.|}{if:sc == 3|A doubles → T unchanged, υ<sub>max</sub> doubles, E four times.|}{if:sc == 4|In parallel k<sub>eq</sub> = 2k → T becomes 1/√2 times (decreases), υ<sub>max</sub> √2 times (increases), E doubles (increases).|}"],
          de: ["Beziehungen: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A² (Feder- plus Gravitationsenergie bei Auslenkung von der Gleichgewichtslage); g kommt darin nicht vor.", "{if:sc == 1|Auf dem Mond ändert sich g, aber m, k und A bleiben gleich: T, υ<sub>max</sub> und E ändern sich nicht.|}{if:sc == 2|m vierfach → T verdoppelt, υ<sub>max</sub> halbiert, E (k und A gleich) bleibt gleich.|}{if:sc == 3|A verdoppelt → T gleich, υ<sub>max</sub> verdoppelt, E vierfach.|}{if:sc == 4|Bei Parallelschaltung k<sub>ges</sub> = 2k → T wird 1/√2-mal so groß (nimmt ab), υ<sub>max</sub> √2-mal (nimmt zu), E verdoppelt (nimmt zu).|}"],
        },
      },
      { // 3: basit sarkaç (küçük açı); boy, kütle, genlik, Ay
        vars: {
          sc: { min: 1, max: 4 },
          L: { values: [0.4, 0.9, 1.6, 2.5] }, m: { values: [0.1, 0.2, 0.5, 1] }, A: { values: [2, 3, 4, 5] },
          fL: "pick(sc, 4, 1, 1, 1)", fm: "pick(sc, 1, 4, 1, 1)", fA: "pick(sc, 1, 1, 2, 1)", fg: "pick(sc, 1, 1, 1, 1 / 6)",
          T1: "sqrt(L / 10)", T2: "sqrt(fL * L / (fg * 10))",
          V1: "A * sqrt(10 / L)", V2: "fA * A * sqrt(fg * 10 / (fL * L))",
          E1: "m * 10 * A * A / L", E2: "fm * m * fg * 10 * fA * fA * A * A / (fL * L)",
        },
        where: ["2 * A / 100 <= 0.17 * L"],
        text: T(
          "Boyu {L} m olan ipe bağlı {m} kg kütleli bir sarkaç topu, denge konumundan yatayda {A} cm uzağa çekilip bırakılıyor ve küçük açılarla basit harmonik hareket yapıyor (sürtünmeler önemsiz). " +
            "{if:sc == 1|Sarkacın ipi {=4*L} m'ye uzatılıp top aynı uzaklıktan bırakılıyor.|}{if:sc == 2|Top yerine {=4*m} kg kütleli bir top bağlanıp aynı uzaklıktan bırakılıyor.|}{if:sc == 3|Top denge konumundan yatayda {=2*A} cm uzağa çekilip bırakılıyor.|}{if:sc == 4|Aynı sarkaç, çekim ivmesi yerdekinin altıda biri olan Ay'a götürülüp aynı uzaklıktan bırakılıyor.|}" +
            " Buna göre periyot, topun denge konumundaki en büyük sürati ve sistemin toplam mekanik enerjisi nasıl değişir?",
          "A pendulum bob of mass {m} kg on a string {L} m long is pulled {A} cm horizontally from its equilibrium position and released, and performs simple harmonic motion with small angles (friction is negligible). " +
            "{if:sc == 1|The string is lengthened to {=4*L} m and the bob is released from the same distance.|}{if:sc == 2|A bob of mass {=4*m} kg replaces the bob and is released from the same distance.|}{if:sc == 3|The bob is pulled {=2*A} cm horizontally from equilibrium and released.|}{if:sc == 4|The same pendulum is taken to the Moon, where gravity is one sixth of that on Earth, and released from the same distance.|}" +
            " How do the period, the maximum speed of the bob at the equilibrium position and the total mechanical energy of the system change?",
          "Eine Pendelkugel der Masse {m} kg an einem {L} m langen Faden wird {A} cm waagerecht aus der Ruhelage gezogen, losgelassen und schwingt mit kleinen Winkeln harmonisch (Reibung vernachlässigbar). " +
            "{if:sc == 1|Der Faden wird auf {=4*L} m verlängert, und die Kugel wird aus demselben Abstand losgelassen.|}{if:sc == 2|Eine Kugel der Masse {=4*m} kg ersetzt die Kugel und wird aus demselben Abstand losgelassen.|}{if:sc == 3|Die Kugel wird {=2*A} cm waagerecht aus der Ruhelage gezogen und losgelassen.|}{if:sc == 4|Dasselbe Pendel wird zum Mond gebracht, wo die Fallbeschleunigung ein Sechstel der irdischen beträgt, und aus demselben Abstand losgelassen.|}" +
            " Wie ändern sich die Periodendauer, die Höchstgeschwindigkeit der Kugel in der Ruhelage und die mechanische Gesamtenergie des Systems?",
        ),
        steps: {
          tr: ["Küçük açılarda T = 2π·√(L/g), υ<sub>max</sub> = A·ω = A·√(g/L), E = ½·m·g·A²/L.", "{if:sc == 1|L 4 katı → T 2 katı, υ<sub>max</sub> yarıya iner, E dörtte birine iner.|}{if:sc == 2|m 4 katı → T ve υ<sub>max</sub> değişmez, E 4 katı.|}{if:sc == 3|A 2 katı → T değişmez, υ<sub>max</sub> 2 katı, E 4 katı.|}{if:sc == 4|g altıda birine iner → T √6 katına çıkar, υ<sub>max</sub> 1/√6 katına iner, E altıda birine iner.|}"],
          en: ["For small angles T = 2π·√(L/g), υ<sub>max</sub> = A·ω = A·√(g/L), E = ½·m·g·A²/L.", "{if:sc == 1|L four times → T doubles, υ<sub>max</sub> halves, E falls to a quarter.|}{if:sc == 2|m four times → T and υ<sub>max</sub> unchanged, E four times.|}{if:sc == 3|A doubles → T unchanged, υ<sub>max</sub> doubles, E four times.|}{if:sc == 4|g falls to one sixth → T becomes √6 times, υ<sub>max</sub> becomes 1/√6 times, E falls to a sixth.|}"],
          de: ["Bei kleinen Winkeln gilt T = 2π·√(L/g), υ<sub>max</sub> = A·ω = A·√(g/L), E = ½·m·g·A²/L.", "{if:sc == 1|L vierfach → T verdoppelt, υ<sub>max</sub> halbiert, E sinkt auf ein Viertel.|}{if:sc == 2|m vierfach → T und υ<sub>max</sub> gleich, E vierfach.|}{if:sc == 3|A verdoppelt → T gleich, υ<sub>max</sub> verdoppelt, E vierfach.|}{if:sc == 4|g sinkt auf ein Sechstel → T wird √6-mal so groß, υ<sub>max</sub> 1/√6-mal, E sinkt auf ein Sechstel.|}"],
        },
      },
      { // 4: yay–kütle; yapışma, kopma, yay kesme (momentum korunumu)
        vars: {
          sc: { min: 1, max: 4 },
          m: { values: [0.5, 1, 2] }, k: { values: [50, 100, 200] }, A: { values: [5, 10, 20] },
          T1: "sqrt(m / k)", T2: "T1 * pick(sc, sqrt(2), sqrt(2), sqrt(0.75), 1 / sqrt(2))",
          V1: "A * sqrt(k / m)", V2: "V1 * pick(sc, 0.5, 1 / sqrt(2), 1, sqrt(2))",
          E1: "k * A * A", E2: "E1 * pick(sc, 0.5, 1, 0.75, 2)",
        },
        text: T(
          "Sürtünmesiz yatay düzlemde yay sabiti {k} N/m olan bir yaya bağlı {m} kg kütleli cisim, {A} cm genlikle basit harmonik hareket yapıyor. " +
            "{if:sc == 1|Cisim denge konumundan geçerken üzerine kütlesi {m} kg olan bir plastilin parçası düşüp yapışıyor.|}{if:sc == 2|Cisim uç noktada anlık durduğu anda üzerine kütlesi {m} kg olan bir plastilin parçası bırakılıp yapıştırılıyor.|}{if:sc == 3|Cisim denge konumundan geçerken kütlesinin dörtte biri kadar bir parça ayrılıp aynı hızla yoluna devam ediyor; cismin kalan kısmı yaya bağlı kalıyor.|}{if:sc == 4|Yay tam ortasından kesilip yarısı atılıyor; cisim kalan yarım yaya bağlanıp aynı genlikle titreştiriliyor.|}" +
            " Buna göre bundan sonraki harekette periyot, cismin en büyük sürati ve sistemin toplam mekanik enerjisi nasıl değişir?",
          "On a frictionless horizontal plane an object of mass {m} kg attached to a spring with a spring constant of {k} N/m oscillates in simple harmonic motion with an amplitude of {A} cm. " +
            "{if:sc == 1|As the object passes the equilibrium position a lump of putty of mass {m} kg falls onto it and sticks.|}{if:sc == 2|At the instant the object is momentarily at rest at a turning point, a lump of putty of mass {m} kg is placed on it and sticks.|}{if:sc == 3|As the object passes the equilibrium position, a quarter of its mass breaks off and continues with the same velocity; the rest stays attached to the spring.|}{if:sc == 4|The spring is cut exactly in the middle and one half is thrown away; the object is attached to the remaining half and oscillates with the same amplitude.|}" +
            " How do the period, the maximum speed of the object and the total mechanical energy of the system change in the following motion?",
          "Auf einer reibungsfreien waagerechten Ebene schwingt ein Körper der Masse {m} kg an einer Feder mit der Federkonstante {k} N/m harmonisch mit der Amplitude {A} cm. " +
            "{if:sc == 1|Beim Durchgang durch die Gleichgewichtslage fällt ein Knetklumpen der Masse {m} kg auf den Körper und bleibt haften.|}{if:sc == 2|In dem Moment, in dem der Körper im Umkehrpunkt kurz ruht, wird ein Knetklumpen der Masse {m} kg aufgelegt und bleibt haften.|}{if:sc == 3|Beim Durchgang durch die Gleichgewichtslage löst sich ein Viertel der Masse und fliegt mit unveränderter Geschwindigkeit weiter; der Rest bleibt an der Feder.|}{if:sc == 4|Die Feder wird genau in der Mitte durchgeschnitten und eine Hälfte weggeworfen; der Körper hängt an der übrigen Hälfte und schwingt mit gleicher Amplitude.|}" +
            " Wie ändern sich in der folgenden Bewegung die Periodendauer, die Höchstgeschwindigkeit des Körpers und die mechanische Gesamtenergie des Systems?",
        ),
        steps: {
          tr: ["Bağıntılar: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A². Yapışma/kopma sırasında yatay momentum korunur (denge konumunda sürat en büyüktür).", "{if:sc == 1|Denge konumunda yapışma: m·υ = 2m·υ' → υ' = υ/2. T √2 katı (artar), υ<sub>max</sub> yarıya iner, E = ½·(2m)·(υ/2)² = E/2 (azalır; esnek olmayan çarpışmada enerji kaybolur).|}{if:sc == 2|Uç noktada cisim durgundur, yapışma enerji kaybettirmez: A ve E aynı kalır. m 2 katı → T √2 katı (artar), υ<sub>max</sub> = A·ω' → 1/√2 katına iner (azalır), E değişmez.|}{if:sc == 3|Ayrılan parça kinetik enerjinin bir kısmını götürür: kalan 3m/4 aynı υ ile devam eder. T √(3/4) katına iner (azalır), en büyük sürat υ değişmez, E = ½·(3m/4)·υ² = ¾·E (azalır).|}{if:sc == 4|Yarım yayın yay sabiti 2k'dır: T 1/√2 katına iner (azalır), υ<sub>max</sub> √2 katına çıkar (artar), E = ½·2k·A² = 2E (artar).|}"],
          en: ["Relations: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A². During sticking or breaking off, horizontal momentum is conserved (the speed is greatest at equilibrium).", "{if:sc == 1|Sticking at equilibrium: m·υ = 2m·υ' → υ' = υ/2. T becomes √2 times (increases), υ<sub>max</sub> halves, E = ½·(2m)·(υ/2)² = E/2 (decreases; energy is lost in an inelastic collision).|}{if:sc == 2|At the turning point the object is at rest, so sticking loses no energy: A and E stay the same. m doubles → T becomes √2 times (increases), υ<sub>max</sub> = A·ω' becomes 1/√2 times (decreases), E unchanged.|}{if:sc == 3|The piece that leaves takes part of the kinetic energy: the remaining 3m/4 continues with the same υ. T becomes √(3/4) times (decreases), the maximum speed υ is unchanged, E = ½·(3m/4)·υ² = ¾·E (decreases).|}{if:sc == 4|The half spring has spring constant 2k: T becomes 1/√2 times (decreases), υ<sub>max</sub> becomes √2 times (increases), E = ½·2k·A² = 2E (increases).|}"],
          de: ["Beziehungen: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A². Beim Anhaften oder Abtrennen bleibt der waagerechte Impuls erhalten (die Geschwindigkeit ist in der Gleichgewichtslage am größten).", "{if:sc == 1|Anhaften in der Gleichgewichtslage: m·υ = 2m·υ' → υ' = υ/2. T wird √2-mal so groß (nimmt zu), υ<sub>max</sub> halbiert sich, E = ½·(2m)·(υ/2)² = E/2 (nimmt ab; beim inelastischen Stoß geht Energie verloren).|}{if:sc == 2|Im Umkehrpunkt ruht der Körper, das Anhaften kostet keine Energie: A und E bleiben gleich. m verdoppelt → T wird √2-mal so groß (nimmt zu), υ<sub>max</sub> = A·ω' wird 1/√2-mal so groß (nimmt ab), E unverändert.|}{if:sc == 3|Das abgetrennte Stück nimmt einen Teil der kinetischen Energie mit: Die restlichen 3m/4 laufen mit demselben υ weiter. T wird √(3/4)-mal so groß (nimmt ab), die Höchstgeschwindigkeit υ bleibt gleich, E = ½·(3m/4)·υ² = ¾·E (nimmt ab).|}{if:sc == 4|Die halbe Feder hat die Federkonstante 2k: T wird 1/√2-mal so groß (nimmt ab), υ<sub>max</sub> √2-mal so groß (nimmt zu), E = ½·2k·A² = 2E (nimmt zu).|}"],
        },
      },
      { // 5: ivmeli çerçevelerde sarkaç (asansör, vagon); etiketler sarkaca göre
        vars: {
          sc: { min: 1, max: 4 },
          L: { values: [0.4, 0.9, 1.6, 2.5] }, m: { values: [0.1, 0.2, 0.5, 1] }, A: { values: [2, 3, 4, 5] },
          ge: "pick(sc, 12.5, 7.5, 12.5, 10)",
          T1: "sqrt(L / 10)", T2: "sqrt(L / ge)",
          V1: "A * sqrt(10 / L)", V2: "A * sqrt(ge / L)",
          E1: "m * 10", E2: "m * ge",
        },
        where: ["A / 100 <= 0.17 * L"],
        changes: [
          { label: T("Periyot", "Period", "Periodendauer"), before: "T1", after: "T2" },
          { label: T("Cismin araca göre en büyük sürati", "Maximum speed of the bob relative to the vehicle", "Höchstgeschwindigkeit der Kugel relativ zum Fahrzeug"), before: "V1", after: "V2" },
          { label: T("Dengede ipteki gerilme", "Tension in the string at rest", "Seilkraft in der Ruhelage"), before: "E1", after: "E2" },
        ],
        text: T(
          "Boyu {L} m olan ipe bağlı {m} kg kütleli bir sarkaç topu, yerde duran bir düzenekte denge konumundan yatayda {A} cm uzağa çekilip bırakılıyor ve küçük açılarla salınıyor (g = 10 m/s²). " +
            "{if:sc == 1|Aynı sarkaç, düşey yukarı doğru 2,5 m/s² ivmeyle hızlanan bir asansörün tavanına asılıp aynı uzaklıktan bırakılıyor.|}{if:sc == 2|Aynı sarkaç, düşey aşağı doğru 2,5 m/s² ivmeyle hızlanan bir asansörün tavanına asılıp aynı uzaklıktan bırakılıyor.|}{if:sc == 3|Aynı sarkaç, düz rayda 7,5 m/s² ivmeyle hızlanan bir vagonun tavanına asılıyor ve vagona göre denge konumundan aynı uzaklıktan bırakılıyor.|}{if:sc == 4|Aynı sarkaç, düşey yukarı doğru sabit hızla çıkan bir asansörün tavanına asılıp aynı uzaklıktan bırakılıyor.|}" +
            " Buna göre periyot, topun araca göre en büyük sürati ve denge konumunda (top araca göre durgunken) ipteki gerilme nasıl değişir?",
          "A pendulum bob of mass {m} kg on a string {L} m long is pulled {A} cm horizontally from its equilibrium position in a setup on the ground and released, and swings with small angles (g = 10 m/s²). " +
            "{if:sc == 1|The same pendulum is hung from the ceiling of a lift accelerating vertically upward at 2.5 m/s² and released from the same distance.|}{if:sc == 2|The same pendulum is hung from the ceiling of a lift accelerating vertically downward at 2.5 m/s² and released from the same distance.|}{if:sc == 3|The same pendulum is hung from the ceiling of a wagon accelerating at 7.5 m/s² on a straight track and released from the same distance relative to the wagon.|}{if:sc == 4|The same pendulum is hung from the ceiling of a lift rising at constant speed and released from the same distance.|}" +
            " How do the period, the maximum speed of the bob relative to the vehicle and the tension in the string at the equilibrium position (bob at rest relative to the vehicle) change?",
          "Eine Pendelkugel der Masse {m} kg an einem {L} m langen Faden wird bei einem Aufbau am Boden {A} cm waagerecht aus der Ruhelage gezogen, losgelassen und schwingt mit kleinen Winkeln (g = 10 m/s²). " +
            "{if:sc == 1|Dasselbe Pendel wird an die Decke eines Aufzugs gehängt, der senkrecht nach oben mit 2,5 m/s² beschleunigt, und aus demselben Abstand losgelassen.|}{if:sc == 2|Dasselbe Pendel wird an die Decke eines Aufzugs gehängt, der senkrecht nach unten mit 2,5 m/s² beschleunigt, und aus demselben Abstand losgelassen.|}{if:sc == 3|Dasselbe Pendel wird an die Decke eines Wagens gehängt, der auf gerader Strecke mit 7,5 m/s² beschleunigt, und relativ zum Wagen aus demselben Abstand losgelassen.|}{if:sc == 4|Dasselbe Pendel wird an die Decke eines Aufzugs gehängt, der mit konstanter Geschwindigkeit aufwärts fährt, und aus demselben Abstand losgelassen.|}" +
            " Wie ändern sich die Periodendauer, die Höchstgeschwindigkeit der Kugel relativ zum Fahrzeug und die Seilkraft in der Ruhelage (Kugel ruht relativ zum Fahrzeug)?",
        ),
        steps: {
          tr: ["İvmeli araçta görünür çekim ivmesi g<sub>eş</sub> kullanılır: T = 2π·√(L/g<sub>eş</sub>), υ<sub>max</sub> = A·√(g<sub>eş</sub>/L), dengede gerilme m·g<sub>eş</sub>.", "{if:sc == 1|Yukarı ivme: g<sub>eş</sub> = 10 + 2,5 = 12,5 m/s² > g → T azalır, υ<sub>max</sub> artar, gerilme artar.|}{if:sc == 2|Aşağı ivme: g<sub>eş</sub> = 10 − 2,5 = 7,5 m/s² < g → T artar, υ<sub>max</sub> azalır, gerilme azalır.|}{if:sc == 3|Yatay ivme: g<sub>eş</sub> = √(10² + 7,5²) = 12,5 m/s² > g → T azalır, υ<sub>max</sub> artar, gerilme artar.|}{if:sc == 4|Sabit hızla hareket eylemsiz çerçevedir: g<sub>eş</sub> = g → hiçbiri değişmez.|}"],
          en: ["In an accelerating vehicle the effective gravity g<sub>eff</sub> is used: T = 2π·√(L/g<sub>eff</sub>), υ<sub>max</sub> = A·√(g<sub>eff</sub>/L), tension at rest m·g<sub>eff</sub>.", "{if:sc == 1|Upward acceleration: g<sub>eff</sub> = 10 + 2.5 = 12.5 m/s² > g → T decreases, υ<sub>max</sub> increases, tension increases.|}{if:sc == 2|Downward acceleration: g<sub>eff</sub> = 10 − 2.5 = 7.5 m/s² < g → T increases, υ<sub>max</sub> decreases, tension decreases.|}{if:sc == 3|Horizontal acceleration: g<sub>eff</sub> = √(10² + 7.5²) = 12.5 m/s² > g → T decreases, υ<sub>max</sub> increases, tension increases.|}{if:sc == 4|Motion at constant speed is an inertial frame: g<sub>eff</sub> = g → nothing changes.|}"],
          de: ["Im beschleunigten Fahrzeug gilt die effektive Fallbeschleunigung g<sub>eff</sub>: T = 2π·√(L/g<sub>eff</sub>), υ<sub>max</sub> = A·√(g<sub>eff</sub>/L), Seilkraft in Ruhe m·g<sub>eff</sub>.", "{if:sc == 1|Beschleunigung nach oben: g<sub>eff</sub> = 10 + 2,5 = 12,5 m/s² > g → T nimmt ab, υ<sub>max</sub> nimmt zu, Seilkraft nimmt zu.|}{if:sc == 2|Beschleunigung nach unten: g<sub>eff</sub> = 10 − 2,5 = 7,5 m/s² < g → T nimmt zu, υ<sub>max</sub> nimmt ab, Seilkraft nimmt ab.|}{if:sc == 3|Waagerechte Beschleunigung: g<sub>eff</sub> = √(10² + 7,5²) = 12,5 m/s² > g → T nimmt ab, υ<sub>max</sub> nimmt zu, Seilkraft nimmt zu.|}{if:sc == 4|Bewegung mit konstanter Geschwindigkeit ist ein Inertialsystem: g<sub>eff</sub> = g → nichts ändert sich.|}"],
        },
      },
    ],
  });

  QB.solve({
    "fiz-kutlecekim-yorunge-yukseltme-enerji": {
      tr: [
        "Yörünge yarıçapları merkezden ölçülür: r₁ = R + {if:hA == 1|R|{hA}R} = {a}R, r₂ = R + {hB}R = {b}R.",
        "Dairesel yörüngede toplam enerji E = −G·M·m / (2r); G·M = g·R². ΔE = (m·g·R/2) · (1/{a} − 1/{b}).",
        "m·g·R/2 = {m} · 10 · 6,4·10⁶ / 2 = {=m*0.032} GJ → ΔE = {=m*0.032} · {=1/a-1/b:4} = {E} GJ. (Sık hatalar: yüksekliği yarıçap sanmak, yalnız potansiyel enerji farkını almak, g'yi sabit sanmak.)",
      ],
      en: [
        "Orbit radii are measured from the centre: r₁ = R + {if:hA == 1|R|{hA}R} = {a}R, r₂ = R + {hB}R = {b}R.",
        "In a circular orbit the total energy is E = −G·M·m / (2r); G·M = g·R². ΔE = (m·g·R/2) · (1/{a} − 1/{b}).",
        "m·g·R/2 = {m} · 10 · 6.4·10⁶ / 2 = {=m*0.032} GJ → ΔE = {=m*0.032} · {=1/a-1/b:4} = {E} GJ. (Common mistakes: taking the height as the radius, using only the potential-energy difference, treating g as constant.)",
      ],
      de: [
        "Bahnradien werden vom Mittelpunkt gemessen: r₁ = R + {if:hA == 1|R|{hA}R} = {a}R, r₂ = R + {hB}R = {b}R.",
        "Auf einer Kreisbahn ist die Gesamtenergie E = −G·M·m / (2r); G·M = g·R². ΔE = (m·g·R/2) · (1/{a} − 1/{b}).",
        "m·g·R/2 = {m} · 10 · 6,4·10⁶ / 2 = {=m*0.032} GJ → ΔE = {=m*0.032} · {=1/a-1/b:4} = {E} GJ. (Häufige Fehler: Höhe als Radius nehmen, nur die Differenz der Lageenergie, g als konstant ansehen.)",
      ],
    },
    "fiz-kutlecekim-gezegen-uydu-sifir-noktasi": {
      tr: [
        "P'de iki çekim kuvveti eşit ve zıt: G·M<sub>X</sub>·m / x² = G·M<sub>Y</sub>·m / (d − x)².",
        "x / (d − x) = √(M<sub>X</sub> / M<sub>Y</sub>) = √{n} = {k} → x = {k}·(d − x).",
        "x = d · {k} / {=k+1} = {d} · {k} / {=k+1} = {x:1} bin km. (P, kütlesi küçük olan uyduya yakındır.)",
      ],
      en: [
        "At P the two attractions are equal and opposite: G·M<sub>X</sub>·m / x² = G·M<sub>Y</sub>·m / (d − x)².",
        "x / (d − x) = √(M<sub>X</sub> / M<sub>Y</sub>) = √{n} = {k} → x = {k}·(d − x).",
        "x = d · {k} / {=k+1} = {d} · {k} / {=k+1} = {x:1} thousand km. (P lies closer to the lighter moon.)",
      ],
      de: [
        "In P sind beide Anziehungskräfte gleich groß und entgegengesetzt: G·M<sub>X</sub>·m / x² = G·M<sub>Y</sub>·m / (d − x)².",
        "x / (d − x) = √(M<sub>X</sub> / M<sub>Y</sub>) = √{n} = {k} → x = {k}·(d − x).",
        "x = d · {k} / {=k+1} = {d} · {k} / {=k+1} = {x:1} Tausend km. (P liegt näher am leichteren Mond.)",
      ],
    },
    "fiz-bhh-enerji-konum-grafik-yargi": {
      tr: [
        "I. Uç noktada tüm enerji potansiyeldir: E = ½·k·A² → k = 2 · {E} / {=A/100}² = {k} N/m. I {if:s1 == 1|doğru|yanlış (½ unutulmuş)}.",
        "II. x = A/2'de E<sub>p</sub> = ½·k·(A/2)² = E/4 → E<sub>k</sub> = E − E/4 = ¾ · {E} = {Ek} J. II {if:s2 == 1|doğru|yanlış (kinetik enerji konumla doğrusal değişmez)}.",
        "III. Yay–kütle sisteminin periyodu T = 2π·√(m/k) genliğe bağlı değildir → periyot değişmez. III {if:q3 == 1|doğru|yanlış}.",
      ],
      en: [
        "I. At the turning point all energy is potential: E = ½·k·A² → k = 2 · {E} / {=A/100}² = {k} N/m. I is {if:s1 == 1|true|false (the ½ was forgotten)}.",
        "II. At x = A/2, E<sub>p</sub> = ½·k·(A/2)² = E/4 → E<sub>k</sub> = E − E/4 = ¾ · {E} = {Ek} J. II is {if:s2 == 1|true|false (the kinetic energy does not change linearly with position)}.",
        "III. The period of a spring–mass system T = 2π·√(m/k) does not depend on the amplitude → it stays the same. III is {if:q3 == 1|true|false}.",
      ],
      de: [
        "I. Im Umkehrpunkt ist die ganze Energie Spannenergie: E = ½·k·A² → k = 2 · {E} / {=A/100}² = {k} N/m. I ist {if:s1 == 1|richtig|falsch (das ½ vergessen)}.",
        "II. Bei x = A/2 ist E<sub>p</sub> = ½·k·(A/2)² = E/4 → E<sub>k</sub> = E − E/4 = ¾ · {E} = {Ek} J. II ist {if:s2 == 1|richtig|falsch (die kinetische Energie ändert sich nicht linear mit dem Ort)}.",
        "III. Die Periodendauer eines Federpendels T = 2π·√(m/k) hängt nicht von der Amplitude ab → sie bleibt gleich. III ist {if:q3 == 1|richtig|falsch}.",
      ],
    },
    "fiz-bhh-yay-kutle-genlik-degisim": {
      tr: [
        "Bağıntılar: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A².",
        "{if:sc == 1|m 4 katı → T 2 katı, υ<sub>max</sub> yarıya iner, E (k ve A aynı) değişmez.|}{if:sc == 2|A 2 katı → T değişmez, υ<sub>max</sub> 2 katı, E 4 katı.|}{if:sc == 3|k 4 katı → T yarıya iner, υ<sub>max</sub> 2 katı, E 4 katı.|}{if:sc == 4|Özdeş iki yay seri → k<sub>eş</sub> = k/2: T √2 katı, υ<sub>max</sub> √2'ye bölünür, E yarıya iner.|}",
      ],
      en: [
        "Relations: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A².",
        "{if:sc == 1|m four times → T doubles, υ<sub>max</sub> halves, E (same k and A) stays the same.|}{if:sc == 2|A doubles → T unchanged, υ<sub>max</sub> doubles, E four times.|}{if:sc == 3|k four times → T halves, υ<sub>max</sub> doubles, E four times.|}{if:sc == 4|Two identical springs in series → k<sub>eq</sub> = k/2: T × √2, υ<sub>max</sub> ÷ √2, E halves.|}",
      ],
      de: [
        "Beziehungen: T = 2π·√(m/k), υ<sub>max</sub> = A·ω = A·√(k/m), E = ½·k·A².",
        "{if:sc == 1|m vierfach → T verdoppelt, υ<sub>max</sub> halbiert, E (k und A gleich) bleibt gleich.|}{if:sc == 2|A verdoppelt → T gleich, υ<sub>max</sub> verdoppelt, E vierfach.|}{if:sc == 3|k vierfach → T halbiert, υ<sub>max</sub> verdoppelt, E vierfach.|}{if:sc == 4|Zwei gleiche Federn in Reihe → k<sub>ers</sub> = k/2: T × √2, υ<sub>max</sub> ÷ √2, E halbiert.|}",
      ],
    },
  });
})();
