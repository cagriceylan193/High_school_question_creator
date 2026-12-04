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
    figure: (v, f) => {
      const s = f.svg(320, 130);
      const x1 = 50, x2 = 280, y = 60, px = x1 + (x2 - x1) * (v.k / (v.k + 1));
      s.add(f.circle(x1, y, 30), f.text(x1, y, "X", { cls: "b" }), f.circle(x2, y, 10), f.text(x2, y - 20, "Y", { cls: "b" }));
      s.add(f.dashed(x1, y, x2, y), f.dot(px, y, 4), f.text(px, y - 14, "P", { cls: "b" }));
      s.add(f.dimH(x1, x2, 112, f.n(v.d) + f.t({ tr: " bin km", en: " thousand km", de: " Tausend km" }), true));
      return s;
    },
  });

  // ---------- 3) Yay–kütle: potansiyel enerji–konum grafiği yargıları (grafikli) ----------
  // E = ½·k·A² ; x = A/2'de E_k = E − ½·k·(A/2)² = ¾·E ; periyot genlikten bağımsız.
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
      s.add(f.text(X(v.A) + 8, Y(v.E), f.n(v.E) + " J", { a: "start", cls: "mut" }), f.text(xc + 6, 14, "E_p (J)", { a: "start" }), f.text(304, y0 + 14, "x (cm)", { a: "end" }));
      return s;
    },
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
