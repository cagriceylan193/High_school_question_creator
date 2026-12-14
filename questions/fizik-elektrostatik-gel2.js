// FİZİK · Elektrostatik — Coulomb kuvveti ve elektriklenme, çeşitlendirme şablonları (2. tur)
// Maarif 2026, 11. sınıf: FİZ.11.2.1 elektriksel kuvvetin matematiksel modeli. Etki ile elektriklenme
// Maarif programında yoktur (TYT, 10. sınıf eski program).
//   sürtünmesiz yalıtkan eğik rayda yüklü kürenin denge uzaklığı (çok adımlı, zor), dik üçgenin dik
//   köşesindeki yüke bileşke Coulomb kuvveti (şekilli), birbirine dokunan iki kürenin etkiyle yüklenmesi
//   yargıları (yanılgılı), üç yük çiftinde kuvvet sıralaması (yanılgılı), burulma terazisi veri
//   tablosundan Coulomb yasası (yazılı, zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// Birim kısaltması: q μC, r cm → F = 90·q₁·q₂ / r² N ; q nC, r cm → F = 0,09·q₁·q₂ / r² mN.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "elektrostatik", ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  const sg = (x) => `{if:${x} > 0|+|−}{=abs(${x})}`;
  const sgq = (x) => `{if:${x} > 0|+|−}{if:abs(${x}) == 1||{=abs(${x})}}q`;   // ±1q yerine ±q

  // ---------- 1) Sürtünmesiz yalıtkan eğik rayda yüklü kürenin dengesi (çok adımlı, zor) ----------
  // Ray boyunca: k·q₁·q₂ / d² = m·g·sinθ → d = √(k·q₁·q₂ / (m·g·sinθ)) ; q μC, m g → d² = 0,9·q₁·q₂ / (m·sinθ) m²
  add({
    id: "fiz11-coulomb-egik-ray-denge-uzaklik", grade: 11, level: 3,
    vars: {
      th: { values: [30, 37, 53] },
      q1: { values: [1, 2, 3, 4, 5, 6, 8, 10] },
      q2: { values: [1, 2, 3, 4, 5, 6, 8, 10] },
      m: { values: [4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 40, 45, 50] },
      sn: "if(th == 30, 0.5, if(th == 37, 0.6, 0.8))",
      cs: "if(th == 30, sqrt(3) / 2, if(th == 37, 0.8, 0.6))",
      d: "100 * sqrt(0.9 * q1 * q2 / (m * sn))",
      d1: "100 * sqrt(0.9 * q1 * q2 / m)",           // eğimi yok sayıp ağırlığın tamamını almak
      d2: "100 * sqrt(0.9 * q1 * q2 / (m * cs))",    // sin yerine cos
      d3: "d * sqrt(10)",                            // ağırlık yerine kütle (g unutuldu)
      d4: "d * d / 100",                             // karekök alınmadı
    },
    where: [exact("d", 0), "d >= 5", "d <= 120", ...distinct(["d", "d1", "d2", "d3", "d4"], 0)],
    answer: "d", decimals: 0, unit: "cm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Yatayla {th}° açı yapan yalıtkan ve sürtünmesiz eğik bir rayın alt ucuna +{q1} μC yüklü küçük K küresi sabitlenmiştir. Ray üzerinde serbestçe kayabilen, kütlesi {m} g ve yükü +{q2} μC olan küçük L küresi, K'nin itmesiyle ray üzerinde dengede durmaktadır. K ile L arasındaki uzaklık kaç cm'dir? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 30° = 0,5; cos 30° ≈ 0,87; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)",
      "A small sphere K with charge +{q1} μC is fixed at the lower end of an insulating, frictionless rail inclined at {th}° to the horizontal. A small sphere L of mass {m} g and charge +{q2} μC, free to slide along the rail, is held in equilibrium on the rail by the repulsion of K. What is the distance between K and L, in cm? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 30° = 0.5; cos 30° ≈ 0.87; sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)",
      "Am unteren Ende einer isolierenden, reibungsfreien Schiene, die um {th}° gegen die Waagerechte geneigt ist, ist eine kleine Kugel K mit der Ladung +{q1} μC befestigt. Eine kleine Kugel L (Masse {m} g, Ladung +{q2} μC), die frei auf der Schiene gleiten kann, wird durch die Abstoßung von K auf der Schiene im Gleichgewicht gehalten. Wie groß ist der Abstand zwischen K und L in cm? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 30° = 0,5; cos 30° ≈ 0,87; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)",
    ),
    // Kurgular: eğik ray (özgün), ters soru (L'nin yükü), sürtünmeli eğik düzlem (en küçük/en büyük uzaklık), yük/kütle değişince yeni denge, düşey cam boruda havada duran küre
    scenarios: [
      {},
      {
        vars: {
          th: { values: [30, 37, 53] },
          q1: { values: [1, 2, 3, 4, 5, 6, 8, 10] }, q2: { values: [1, 2, 3, 4, 5, 6, 8, 10] },
          m: { values: [4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 40, 45, 50] },
          sn: "if(th == 30, 0.5, if(th == 37, 0.6, 0.8))",
          cs: "if(th == 30, sqrt(3) / 2, if(th == 37, 0.8, 0.6))",
          d: "100 * sqrt(0.9 * q1 * q2 / (m * sn))",
          d1: "m * d * d / (9000 * q1)",             // eğimi yok sayıp ağırlığın tamamını almak
          d2: "m * cs * d * d / (9000 * q1)",        // sin yerine cos
          d3: "q2 / 10",                             // g unutuldu (ağırlık yerine kütle)
          d4: "q1 * q2",                             // q<sub>1</sub>'e bölmek yerine çarpmak
        },
        where: [exact("d", 0), "d >= 5", "d <= 120", ...distinct(["q2", "d1", "d2", "d3", "d4"], 1)],
        answer: "q2", decimals: 1, unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yatayla {th}° açı yapan, yalıtkan ve sürtünmesiz eğik bir tahta rayın alt ucuna +{q1} μC yüklü küçük K küresi sabitlenmiştir. Ray üzerinde serbestçe kayabilen, kütlesi {m} g olan ve pozitif yüklü L küresi, K'nin itmesiyle K'den {d} cm uzaklıkta dengede durmaktadır. L küresinin yükü kaç μC'dir? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)",
          "A small sphere K with charge +{q1} μC is fixed at the lower end of an insulating, frictionless wooden rail inclined at {th}° to the horizontal. A positively charged sphere L of mass {m} g, free to slide along the rail, stays in equilibrium {d} cm from K because K repels it. What is the charge of L in μC? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)",
          "Am unteren Ende einer isolierenden, reibungsfreien Holzschiene, die um {th}° gegen die Waagerechte geneigt ist, ist eine kleine Kugel K mit der Ladung +{q1} μC befestigt. Eine positiv geladene Kugel L der Masse {m} g, die frei auf der Schiene gleiten kann, bleibt durch die Abstoßung von K im Abstand {d} cm von K im Gleichgewicht. Wie groß ist die Ladung von L in μC? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)",
        ),
        steps: {
          tr: ["L dengededir: ray boyunca K'nin itme kuvveti, ağırlığın ray boyunca bileşenine eşittir. F = m·g·sin {th}° = {=m/1000*10:3} · {sn:2} = {=m/1000*10*sn:4} N.", "Coulomb: F = k·q<sub>1</sub>·q<sub>2</sub> / d² → q<sub>2</sub> = F·d² / (k·q<sub>1</sub>) (d = {=d/100:2} m).", "q<sub>2</sub> = {=m/1000*10*sn:4} · {=d/100:2}² / (9·10<sup>9</sup> · {q1}·10<sup>−6</sup>) = {q2} μC. (Sık hata: sin yerine cos almak, eğimi yok saymak.)"],
          en: ["L is in equilibrium: along the rail the repulsion of K equals the component of the weight along the rail. F = m·g·sin {th}° = {=m/1000*10:3} · {sn:2} = {=m/1000*10*sn:4} N.", "Coulomb: F = k·q<sub>1</sub>·q<sub>2</sub> / d² → q<sub>2</sub> = F·d² / (k·q<sub>1</sub>) (d = {=d/100:2} m).", "q<sub>2</sub> = {=m/1000*10*sn:4} · {=d/100:2}² / (9·10<sup>9</sup> · {q1}·10<sup>−6</sup>) = {q2} μC. (Common mistakes: using cos instead of sin, ignoring the slope.)"],
          de: ["L ist im Gleichgewicht: Längs der Schiene ist die Abstoßung durch K gleich der Hangabtriebskomponente der Gewichtskraft. F = m·g·sin {th}° = {=m/1000*10:3} · {sn:2} = {=m/1000*10*sn:4} N.", "Coulomb: F = k·q<sub>1</sub>·q<sub>2</sub> / d² → q<sub>2</sub> = F·d² / (k·q<sub>1</sub>) (d = {=d/100:2} m).", "q<sub>2</sub> = {=m/1000*10*sn:4} · {=d/100:2}² / (9·10<sup>9</sup> · {q1}·10<sup>−6</sup>) = {q2} μC. (Häufige Fehler: cos statt sin verwenden, die Neigung ignorieren.)"],
        },
      },
      {
        vars: {
          th: { values: [37, 53] },
          q1: { values: [1, 2, 3, 4, 5, 6, 8, 10] }, q2: { values: [1, 2, 3, 4, 5, 6, 8, 10] },
          m: { values: [4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 40, 45, 50] },
          mu: { values: [0.1, 0.2, 0.25, 0.3, 0.4] },
          p: { values: [0, 1] },                       // 0 → en küçük uzaklık (yukarı kaymak üzere), 1 → en büyük uzaklık (aşağı kaymak üzere)
          sn: "if(th == 37, 0.6, 0.8)", cs: "if(th == 37, 0.8, 0.6)",
          sg: "if(p == 0, 1, -1)",
          Wf: "sn + sg * mu * cs",
          d: "100 * sqrt(0.9 * q1 * q2 / (m * Wf))",
          d1: "100 * sqrt(0.9 * q1 * q2 / (m * sn))",                 // sürtünmeyi yok saymak
          d2: "100 * sqrt(0.9 * q1 * q2 / (m * (sn - sg * mu * cs)))", // sürtünmenin yönünü ters almak
          d3: "100 * sqrt(0.9 * q1 * q2 / (m * (sn + sg * mu)))",      // normal kuvveti m·g almak
          d4: "d * d / 100",                                           // karekök alınmadı
        },
        where: [exact("d", 0), "d >= 5", "d <= 120", "sn - mu * cs > 0.05", ...distinct(["d", "d1", "d2", "d3", "d4"], 0)],
        answer: "d", decimals: 0, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yatayla {th}° açı yapan yalıtkan eğik bir rayın alt ucuna +{q1} μC yüklü K küresi sabitlenmiştir. Rayla kütlesi {m} g olan, +{q2} μC yüklü L küresi arasındaki sürtünme katsayısı μ = {mu} olarak verilmiştir. L küresi, K'nin itmesi ve sürtünme sayesinde ray üzerinde durabilmektedir. L'nin K'ye uzaklığı {if:p == 0|en az|en fazla} kaç cm olabilir? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)",
          "A small sphere K with charge +{q1} μC is fixed at the lower end of an insulating inclined rail at {th}° to the horizontal. The coefficient of friction between the rail and the sphere L (mass {m} g, charge +{q2} μC) is {mu}. Sphere L can stay at rest on the rail thanks to the repulsion of K and the friction. What is the {if:p == 0|smallest|largest} distance from K at which L can stay at rest, in cm? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)",
          "Am unteren Ende einer isolierenden Schiene, die um {th}° gegen die Waagerechte geneigt ist, ist eine kleine Kugel K mit der Ladung +{q1} μC befestigt. Die Reibungszahl zwischen der Schiene und der Kugel L (Masse {m} g, Ladung +{q2} μC) beträgt {mu}. L kann dank der Abstoßung von K und der Reibung auf der Schiene in Ruhe bleiben. Wie groß ist der {if:p == 0|kleinste|größte} Abstand von K in cm, bei dem L in Ruhe bleiben kann? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)",
        ),
        steps: {
          tr: ["Sınır durumunda L kaymak üzeredir; sürtünme kuvveti f = μ·m·g·cos {th}° = {=mu*m/1000*10*cs:4} N'dur ve {if:p == 0|L yukarı kaymak üzere olduğundan aşağı yönlüdür: F = m·g·sin {th}° + f|L aşağı kaymak üzere olduğundan yukarı yönlüdür: F = m·g·sin {th}° − f}.", "F = m·g·({sn:2} {if:p == 0|+|−} {mu}·{cs:2}) = {=m/1000*10*Wf:4} N. {if:p == 0|Uzaklık küçüldükçe itme büyür: bu, olabilecek en küçük uzaklıktır.|Uzaklık büyüdükçe itme azalır: bu, olabilecek en büyük uzaklıktır.}", "F = k·q<sub>1</sub>·q<sub>2</sub> / d² → d = √(9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=m/1000*10*Wf:4}) = {d} cm. (Sık hata: sürtünmeyi yok saymak ya da yönünü ters almak.)"],
          en: ["At the limit L is about to slide; the friction force is f = μ·m·g·cos {th}° = {=mu*m/1000*10*cs:4} N and {if:p == 0|since L is about to slide up, it points down the slope: F = m·g·sin {th}° + f|since L is about to slide down, it points up the slope: F = m·g·sin {th}° − f}.", "F = m·g·({sn:2} {if:p == 0|+|−} {mu}·{cs:2}) = {=m/1000*10*Wf:4} N. {if:p == 0|The closer L gets, the stronger the repulsion: this is the smallest possible distance.|The farther L is, the weaker the repulsion: this is the largest possible distance.}", "F = k·q<sub>1</sub>·q<sub>2</sub> / d² → d = √(9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=m/1000*10*Wf:4}) = {d} cm. (Common mistakes: ignoring the friction or taking its direction the wrong way round.)"],
          de: ["Im Grenzfall steht L kurz vor dem Gleiten; die Reibungskraft ist f = μ·m·g·cos {th}° = {=mu*m/1000*10*cs:4} N und {if:p == 0|weil L kurz vor dem Hinaufgleiten steht, zeigt sie hangabwärts: F = m·g·sin {th}° + f|weil L kurz vor dem Hinabgleiten steht, zeigt sie hangaufwärts: F = m·g·sin {th}° − f}.", "F = m·g·({sn:2} {if:p == 0|+|−} {mu}·{cs:2}) = {=m/1000*10*Wf:4} N. {if:p == 0|Je näher L kommt, desto stärker die Abstoßung: Das ist der kleinstmögliche Abstand.|Je weiter L entfernt ist, desto schwächer die Abstoßung: Das ist der größtmögliche Abstand.}", "F = k·q<sub>1</sub>·q<sub>2</sub> / d² → d = √(9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=m/1000*10*Wf:4}) = {d} cm. (Häufige Fehler: die Reibung ignorieren oder ihre Richtung vertauschen.)"],
        },
      },
      {
        vars: {
          th: { values: [30, 37, 53] },
          q1: { values: [1, 2, 3, 4, 5, 6, 8, 10] }, q2: { values: [1, 2, 3, 4, 5, 6, 8, 10] },
          m: { values: [4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 40, 45, 50] },
          n: { values: [4, 9, 16] }, p: { values: [0, 1] },            // 0 → K'nin yükü n katına, 1 → L'nin kütlesi n'de bire iner
          sn: "if(th == 30, 0.5, if(th == 37, 0.6, 0.8))",
          d: "100 * sqrt(0.9 * q1 * q2 / (m * sn))",
          r: "sqrt(n)",
          d2: "d * r",
          e1: "d", e2: "d * n", e3: "d / r", e4: "d * r / 2",
        },
        where: [exact("d", 0), "d >= 5", "d <= 60", "d2 <= 150", ...distinct(["d2", "e1", "e2", "e3", "e4"], 0)],
        answer: "d2", decimals: 0, unit: "cm", distractors: ["e1", "e2", "e3", "e4"],
        text: T(
          "Yatayla {th}° açı yapan yalıtkan ve sürtünmesiz eğik bir rayın alt ucuna +{q1} μC yüklü K küresi sabitlenmiştir. Ray üzerinde serbestçe kayabilen, kütlesi {m} g ve yükü +{q2} μC olan L küresi K'nin itmesiyle dengede durmaktadır. Sonra {if:p == 0|K'nin yükü {n} katına çıkarılıyor|L küresi, yükü değişmeden kütlesi {n} kat küçük bir küreyle değiştiriliyor} ve L yeni denge konumuna geliyor. K ile L arasındaki uzaklık kaç cm olur? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
          "A small sphere K with charge +{q1} μC is fixed at the lower end of an insulating, frictionless rail inclined at {th}° to the horizontal. A sphere L of mass {m} g and charge +{q2} μC, free to slide along the rail, is in equilibrium because K repels it. Then {if:p == 0|the charge of K is made {n} times as large|sphere L is replaced by one of the same charge whose mass is {n} times smaller} and L comes to its new equilibrium position. What is the distance between K and L, in cm? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
          "Am unteren Ende einer isolierenden, reibungsfreien Schiene, die um {th}° gegen die Waagerechte geneigt ist, ist eine kleine Kugel K mit der Ladung +{q1} μC befestigt. Eine Kugel L (Masse {m} g, Ladung +{q2} μC), die frei auf der Schiene gleiten kann, ist durch die Abstoßung von K im Gleichgewicht. Dann {if:p == 0|wird die Ladung von K auf das {n}-Fache erhöht|wird L durch eine Kugel gleicher Ladung mit {n}-mal kleinerer Masse ersetzt}, und L stellt sich auf die neue Gleichgewichtslage ein. Wie groß ist der Abstand zwischen K und L in cm? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²; sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
        ),
        steps: {
          tr: ["Önce ilk denge uzaklığı: m·g·sin {th}° = k·q<sub>1</sub>·q<sub>2</sub> / d<sub>1</sub>² → d<sub>1</sub> = {d} cm.", "{if:p == 0|Yeni durumda k·(n·q<sub>1</sub>)·q<sub>2</sub> / d² = m·g·sin {th}° olur: d² ∝ q<sub>1</sub>, yani d = d<sub>1</sub>·√{n} = {d} · {r}.|Yeni durumda k·q<sub>1</sub>·q<sub>2</sub> / d² = (m/n)·g·sin {th}° olur: d² ∝ 1/m, yani d = d<sub>1</sub>·√{n} = {d} · {r}.}", "d = {d2} cm. (Sık hata: uzaklığı {n} ile çarpmak; karekökü unutmak; uzaklığın küçüleceğini sanmak.)"],
          en: ["First the initial equilibrium distance: m·g·sin {th}° = k·q<sub>1</sub>·q<sub>2</sub> / d<sub>1</sub>² → d<sub>1</sub> = {d} cm.", "{if:p == 0|In the new situation k·(n·q<sub>1</sub>)·q<sub>2</sub> / d² = m·g·sin {th}°: d² ∝ q<sub>1</sub>, so d = d<sub>1</sub>·√{n} = {d} · {r}.|In the new situation k·q<sub>1</sub>·q<sub>2</sub> / d² = (m/n)·g·sin {th}°: d² ∝ 1/m, so d = d<sub>1</sub>·√{n} = {d} · {r}.}", "d = {d2} cm. (Common mistakes: multiplying the distance by {n}; forgetting the square root; thinking the distance decreases.)"],
          de: ["Zuerst der anfängliche Gleichgewichtsabstand: m·g·sin {th}° = k·q<sub>1</sub>·q<sub>2</sub> / d<sub>1</sub>² → d<sub>1</sub> = {d} cm.", "{if:p == 0|Im neuen Zustand gilt k·(n·q<sub>1</sub>)·q<sub>2</sub> / d² = m·g·sin {th}°: d² ∝ q<sub>1</sub>, also d = d<sub>1</sub>·√{n} = {d} · {r}.|Im neuen Zustand gilt k·q<sub>1</sub>·q<sub>2</sub> / d² = (m/n)·g·sin {th}°: d² ∝ 1/m, also d = d<sub>1</sub>·√{n} = {d} · {r}.}", "d = {d2} cm. (Häufige Fehler: den Abstand mit {n} multiplizieren; die Wurzel vergessen; glauben, der Abstand nehme ab.)"],
        },
      },
      {
        vars: {
          q1: { values: [1, 2, 3, 4, 5, 6, 8, 10] }, q2: { values: [1, 2, 3, 4, 5, 6, 8, 10] },
          m: { values: [4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30, 40, 45, 50, 60, 80, 90, 100] },
          d: "sqrt(9000 * q1 * q2 / m)",
          d1: "d * d / 100",                       // karekök alınmadı
          d2: "d * sqrt(10)",                       // g unutuldu
          d3: "sqrt(9000 * (q1 + q2) / m)",         // q<sub>1</sub>·q<sub>2</sub> yerine q<sub>1</sub> + q<sub>2</sub>
          d4: "d / 2",
        },
        where: [exact("d", 0), "d >= 5", "d <= 60", ...distinct(["d", "d1", "d2", "d3", "d4"], 0)],
        answer: "d", decimals: 0, unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Düşey duran, yalıtkan ve sürtünmesiz bir cam borunun tabanına +{q1} μC yüklü K küresi sabitlenmiştir. Borunun içine bırakılan, kütlesi {m} g ve yükü +{q2} μC olan L küresi, K'nin itmesiyle havada dengede kalmaktadır. K ile L arasındaki uzaklık kaç cm'dir? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²)",
          "A small sphere K with charge +{q1} μC is fixed at the bottom of a vertical, insulating, frictionless glass tube. A sphere L of mass {m} g and charge +{q2} μC, dropped into the tube, stays suspended in equilibrium because K repels it. What is the distance between K and L, in cm? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²)",
          "Am Boden eines senkrecht stehenden, isolierenden, reibungsfreien Glasrohrs ist eine kleine Kugel K mit der Ladung +{q1} μC befestigt. Eine in das Rohr gelegte Kugel L (Masse {m} g, Ladung +{q2} μC) schwebt durch die Abstoßung von K im Gleichgewicht. Wie groß ist der Abstand zwischen K und L in cm? (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²)",
        ),
        steps: {
          tr: ["L havada durduğuna göre itme kuvveti ağırlığına eşittir (boru düşey olduğundan ağırlığın tamamı kuvvetle dengelenir): F = m·g = {=m/1000*10:3} N.", "k·q<sub>1</sub>·q<sub>2</sub> / d² = m·g → d² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=m/1000*10:3}.", "d = {=d/100:3} m = {d} cm. (Sık hata: karekökü unutmak, g'yi unutmak, q<sub>1</sub>·q<sub>2</sub> yerine toplam almak.)"],
          en: ["Since L hovers, the repulsion equals its weight (the tube is vertical, so the whole weight is balanced): F = m·g = {=m/1000*10:3} N.", "k·q<sub>1</sub>·q<sub>2</sub> / d² = m·g → d² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=m/1000*10:3}.", "d = {=d/100:3} m = {d} cm. (Common mistakes: forgetting the square root or g, adding the charges instead of multiplying.)"],
          de: ["Da L schwebt, ist die Abstoßung gleich seiner Gewichtskraft (das Rohr ist senkrecht, die ganze Gewichtskraft wird ausgeglichen): F = m·g = {=m/1000*10:3} N.", "k·q<sub>1</sub>·q<sub>2</sub> / d² = m·g → d² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> / {=m/1000*10:3}.", "d = {=d/100:3} m = {d} cm. (Häufige Fehler: die Wurzel oder g vergessen, die Ladungen addieren statt multiplizieren.)"],
        },
      },
    ],
  });

  // ---------- 2) Dik üçgenin dik köşesindeki yüke bileşke Coulomb kuvveti (şekilli) ----------
  // F₁ = 90·q₀·|q₁| / a², F₂ = 90·q₀·|q₂| / b² (N; μC, cm) ; kuvvetler dik → F = √(F₁² + F₂²)
  add({
    id: "fiz11-coulomb-dik-ucgen-bileske-kuvvet", grade: 11, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      q0: { values: [1, 2, 3, 4, 5] },
      q1: { values: [-8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8] },
      q2: { values: [-8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8] },
      a: { values: [10, 15, 20, 30] },
      b: { values: [10, 15, 20, 30] },
      F1: "90 * q0 * abs(q1) / (a * a)",
      F2: "90 * q0 * abs(q2) / (b * b)",
      F: "sqrt(F1 * F1 + F2 * F2)",
      d1: "F1 + F2",                // kuvvetleri cebirsel toplamak
      d2: "abs(F1 - F2)",           // zıt yönlü sanıp çıkarmak
      d3: "F1", d4: "F2",           // yalnız bir yükü hesaba katmak
    },
    where: [exact("F1", 2), exact("F2", 2), exact("F", 2), "F >= 0.2", "F <= 60", ...distinct(["F", "d1", "d2", "d3", "d4"], 2)],
    answer: "F", decimals: 2, unit: "N",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Şekildeki dik üçgenin dik açılı köşesi O'da +{q0} μC, K köşesinde q<sub>K</sub> = " + sg("q1") + " μC, L köşesinde q<sub>L</sub> = " + sg("q2") + " μC yüklü noktasal cisimler sabitlenmiştir. O'nun K'ye uzaklığı {a} cm, L'ye uzaklığı {b} cm'dir. O'daki yüke etki eden bileşke elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10<sup>9</sup> N·m²/C²)",
      "Point charges are fixed at the corners of the right triangle shown: +{q0} μC at the right-angle corner O, q<sub>K</sub> = " + sg("q1") + " μC at corner K and q<sub>L</sub> = " + sg("q2") + " μC at corner L. O is {a} cm from K and {b} cm from L. What is the magnitude of the resultant electric force on the charge at O, in N? (k = 9·10<sup>9</sup> N·m²/C²)",
      "An den Ecken des gezeigten rechtwinkligen Dreiecks sind Punktladungen befestigt: +{q0} μC an der Ecke O mit dem rechten Winkel, q<sub>K</sub> = " + sg("q1") + " μC an der Ecke K und q<sub>L</sub> = " + sg("q2") + " μC an der Ecke L. O ist {a} cm von K und {b} cm von L entfernt. Wie groß ist die resultierende elektrische Kraft auf die Ladung in O in N? (k = 9·10<sup>9</sup> N·m²/C²)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 220);
      const sc = 150 / Math.max(v.a, v.b), ox = 70, oy = 180, kx = ox + v.a * sc, ly = oy - v.b * sc;
      const lab = (q) => (q > 0 ? "+" : "−") + f.n(Math.abs(q)) + " μC";
      s.add(
        f.line(ox, oy, kx, oy, "thin"), f.line(ox, oy, ox, ly, "thin"), f.dashed(kx, oy, ox, ly),
        f.polyline([[ox + 10, oy], [ox + 10, oy - 10], [ox, oy - 10]], "thin"),
        f.dot(ox, oy, 5), f.dot(kx, oy, 5), f.dot(ox, ly, 5),
        f.text(ox - 8, oy + 14, "O: +" + f.$("q0") + " μC", { a: "end", cls: "b" }),
        f.text(kx, oy + 16, "K: " + lab(v.q1), { cls: "b" }),
        f.text(ox + 10, ly - 12, "L: " + lab(v.q2), { a: "start", cls: "b" }),
        f.text((ox + kx) / 2, oy - 12, f.$("a") + " cm", { cls: "mut" }),
        f.text(ox - 8, (oy + ly) / 2, f.$("b") + " cm", { cls: "mut", a: "end" }),
      );
      return s;
    },
    // Kurgular: dik üçgen (özgün), ters soru (O'daki yük), karenin köşesindeki yük (üç yük), ikizkenar düzende simetri ekseni, kuvvet vektörleri ve açı
    scenarios: [
      {},
      { vars: { q0: { values: [1, 2, 3, 4, 5] }, q1: { values: [-8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8] }, q2: { values: [-8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8] }, a: { values: [10, 15, 20, 30] }, b: { values: [10, 15, 20, 30] },
          F1: "90 * q0 * abs(q1) / (a * a)", F2: "90 * q0 * abs(q2) / (b * b)", F: "sqrt(F1 * F1 + F2 * F2)",
          d1: "F / (90 * (abs(q1) / (a * a) + abs(q2) / (b * b)))", d2: "F / (90 * abs(abs(q1) / (a * a) - abs(q2) / (b * b)))", d3: "F / (90 * abs(q1) / (a * a))", d4: "F / (90 * abs(q2) / (b * b))" },
        where: [exact("F1", 2), exact("F2", 2), exact("F", 2), "F >= 0.2", "F <= 60", "abs(abs(q1) / (a * a) - abs(q2) / (b * b)) > 0.0001", ...distinct(["q0", "d1", "d2", "d3", "d4"], 1), "d2 < 50"],
        answer: "q0", decimals: 1, unit: "μC", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Şekildeki dik üçgenin dik açılı köşesi O'da q<sub>0</sub> yüklü, K köşesinde q<sub>K</sub> = " + sg("q1") + " μC, L köşesinde q<sub>L</sub> = " + sg("q2") + " μC yüklü noktasal cisimler sabitlenmiştir (q<sub>0</sub> pozitiftir). O'nun K'ye uzaklığı {a} cm, L'ye uzaklığı {b} cm'dir. O'daki yüke etki eden bileşke elektriksel kuvvetin büyüklüğü {F:2} N olduğuna göre q<sub>0</sub> kaç μC'dir? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Point charges are fixed at the corners of the right triangle shown: q<sub>0</sub> at the right-angle corner O, q<sub>K</sub> = " + sg("q1") + " μC at corner K and q<sub>L</sub> = " + sg("q2") + " μC at corner L (q<sub>0</sub> is positive). O is {a} cm from K and {b} cm from L. The resultant electric force on the charge at O has magnitude {F:2} N. What is q<sub>0</sub> in μC? (k = 9·10<sup>9</sup> N·m²/C²)",
          "An den Ecken des gezeigten rechtwinkligen Dreiecks sind Punktladungen befestigt: q<sub>0</sub> an der Ecke O mit dem rechten Winkel, q<sub>K</sub> = " + sg("q1") + " μC an der Ecke K und q<sub>L</sub> = " + sg("q2") + " μC an der Ecke L (q<sub>0</sub> ist positiv). O ist {a} cm von K und {b} cm von L entfernt. Die resultierende elektrische Kraft auf die Ladung in O beträgt {F:2} N. Wie groß ist q<sub>0</sub> in μC? (k = 9·10<sup>9</sup> N·m²/C²)"),
        figure: (v, f) => {
          const s = f.svg(340, 230), sc = 150 / Math.max(v.a, v.b), ox = 70, oy = 180, kx = ox + v.a * sc, ly = oy - v.b * sc, lab = (q) => (q > 0 ? "+" : "−") + f.n(Math.abs(q)) + " μC";
          s.add(f.line(ox, oy, kx, oy, "thin"), f.line(ox, oy, ox, ly, "thin"), f.dashed(kx, oy, ox, ly), f.polyline([[ox + 10, oy], [ox + 10, oy - 10], [ox, oy - 10]], "thin"),
            f.dot(ox, oy, 5), f.dot(kx, oy, 5), f.dot(ox, ly, 5), f.text(ox - 8, oy + 14, "O: q₀ = ?", { a: "end", cls: "b" }), f.text(kx, oy + 16, "K: " + lab(v.q1), { cls: "b" }),
            f.text(ox + 10, ly - 12, "L: " + lab(v.q2), { a: "start", cls: "b" }), f.text((ox + kx) / 2, oy - 12, f.$("a") + " cm", { cls: "mut" }), f.text(ox - 8, (oy + ly) / 2, f.$("b") + " cm", { cls: "mut", a: "end" }),
            f.text((ox + kx) / 2, oy + 38, "F = " + f.n(v.F) + " N", { cls: "acc" }));
          return s;
        },
        steps: { tr: ["Kuvvetler q<sub>0</sub> ile orantılıdır. Birim q<sub>0</sub> (1 μC) için: K'nin kuvveti 90 · {=abs(q1)} / {a}² = {=90*abs(q1)/(a*a):3} N, L'nin kuvveti 90 · {=abs(q2)} / {b}² = {=90*abs(q2)/(b*b):3} N.", "OK ⊥ OL olduğundan bileşke: F = q<sub>0</sub> · √({=90*abs(q1)/(a*a):3}² + {=90*abs(q2)/(b*b):3}²) = q<sub>0</sub> · {=sqrt((90*abs(q1)/(a*a))^2+(90*abs(q2)/(b*b))^2):3} N.", "q<sub>0</sub> = {F:2} / {=sqrt((90*abs(q1)/(a*a))^2+(90*abs(q2)/(b*b))^2):3} = {q0} μC."],
          en: ["The forces are proportional to q<sub>0</sub>. For a unit q<sub>0</sub> (1 μC): the force of K is 90 · {=abs(q1)} / {a}² = {=90*abs(q1)/(a*a):3} N, that of L is 90 · {=abs(q2)} / {b}² = {=90*abs(q2)/(b*b):3} N.", "Since OK ⊥ OL, the resultant is F = q<sub>0</sub> · √({=90*abs(q1)/(a*a):3}² + {=90*abs(q2)/(b*b):3}²) = q<sub>0</sub> · {=sqrt((90*abs(q1)/(a*a))^2+(90*abs(q2)/(b*b))^2):3} N.", "q<sub>0</sub> = {F:2} / {=sqrt((90*abs(q1)/(a*a))^2+(90*abs(q2)/(b*b))^2):3} = {q0} μC."],
          de: ["Die Kräfte sind proportional zu q<sub>0</sub>. Für q<sub>0</sub> = 1 μC: Kraft von K 90 · {=abs(q1)} / {a}² = {=90*abs(q1)/(a*a):3} N, Kraft von L 90 · {=abs(q2)} / {b}² = {=90*abs(q2)/(b*b):3} N.", "Wegen OK ⊥ OL gilt F = q<sub>0</sub> · √({=90*abs(q1)/(a*a):3}² + {=90*abs(q2)/(b*b):3}²) = q<sub>0</sub> · {=sqrt((90*abs(q1)/(a*a))^2+(90*abs(q2)/(b*b))^2):3} N.", "q<sub>0</sub> = {F:2} / {=sqrt((90*abs(q1)/(a*a))^2+(90*abs(q2)/(b*b))^2):3} = {q0} μC."] } },
      { vars: { q0: { values: [1, 2, 3, 4, 5] }, q1: { values: [-6, -4, -3, -2, 2, 3, 4, 6] }, q2: { values: [-6, -4, -3, -2, 2, 3, 4, 6] }, q3: { values: [-8, -6, -4, 4, 6, 8] }, a: { values: [10, 15, 20, 30] },
          cc: "q3 / (2 * sqrt(2))", F: "90 * q0 / (a * a) * sqrt((q1 + cc) ^ 2 + (q2 + cc) ^ 2)",
          d1: "90 * q0 / (a * a) * sqrt(q1 ^ 2 + q2 ^ 2)", d2: "90 * q0 / (a * a) * sqrt((q1 + q3 / sqrt(2)) ^ 2 + (q2 + q3 / sqrt(2)) ^ 2)", d3: "90 * q0 / (a * a) * (abs(q1) + abs(q2) + abs(q3) / 2)", d4: "90 * q0 / (a * a) * sqrt((q1 + q3 / 2) ^ 2 + (q2 + q3 / 2) ^ 2)" },
        where: ["F >= 0.3", "F <= 60", "abs(round(100 * F) - 100 * F) < 0.45", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
        answer: "F", decimals: 2, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenar uzunluğu {a} cm olan karenin üç köşesine K, L ve M noktasal yükleri sabitlenmiştir: q<sub>K</sub> = " + sg("q1") + " μC, q<sub>L</sub> = " + sg("q2") + " μC (O köşesine komşu köşeler) ve köşegen üzerindeki M köşesinde q<sub>M</sub> = " + sg("q3") + " μC. Dördüncü köşe O'ya +{q0} μC yüklü bir cisim konuyor. Bu cisme etki eden bileşke elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Point charges are fixed at three corners of a square of side {a} cm: q<sub>K</sub> = " + sg("q1") + " μC and q<sub>L</sub> = " + sg("q2") + " μC (the corners adjacent to corner O) and q<sub>M</sub> = " + sg("q3") + " μC at the diagonally opposite corner M. A charge of +{q0} μC is placed at the fourth corner, O. What is the magnitude of the resultant electric force on it, in N? (k = 9·10<sup>9</sup> N·m²/C²)",
          "An drei Ecken eines Quadrats der Seitenlänge {a} cm sind Punktladungen befestigt: q<sub>K</sub> = " + sg("q1") + " μC und q<sub>L</sub> = " + sg("q2") + " μC (die zu O benachbarten Ecken) sowie q<sub>M</sub> = " + sg("q3") + " μC an der gegenüberliegenden Ecke M. An die vierte Ecke O wird eine Ladung von +{q0} μC gesetzt. Wie groß ist die resultierende elektrische Kraft auf sie in N? (k = 9·10<sup>9</sup> N·m²/C²)"),
        figure: (v, f) => {
          const s = f.svg(340, 230), S = 120, x0 = 100, y0 = 170, xk = x0 + S, ym = y0 - S, R = 11, sq = Math.SQRT1_2;
          s.add(f.line(x0 + R, y0, xk - R, y0, "thin"), f.line(xk, y0 - R, xk, ym + R, "thin"), f.line(xk - R, ym, x0 + R, ym, "thin"), f.line(x0, ym + R, x0, y0 - R, "thin"), f.dashed(x0 + R * sq, y0 - R * sq, xk - R * sq, ym + R * sq),
            f.yuk(x0, y0, "+", { r: R, size: 13 }), f.yuk(xk, y0, v.q1, { r: R, size: 13 }), f.yuk(x0, ym, v.q2, { r: R, size: 13 }), f.yuk(xk, ym, v.q3, { r: R, size: 13 }),
            f.text(x0 - 16, y0 + 2, "O: +" + f.$("q0") + " μC", { a: "end", cls: "b" }), f.text(xk + 16, y0, "K: " + (v.q1 > 0 ? "+" : "−") + Math.abs(v.q1) + " μC", { a: "start", cls: "b" }),
            f.text(x0 - 16, ym, "L: " + (v.q2 > 0 ? "+" : "−") + Math.abs(v.q2) + " μC", { a: "end", cls: "b" }), f.text(xk + 16, ym, "M: " + (v.q3 > 0 ? "+" : "−") + Math.abs(v.q3) + " μC", { a: "start", cls: "b" }),
            f.dimH(x0, xk, 204, f.$("a") + " cm", true));
          return s;
        },
        steps: { tr: ["K ve L, O'ya a = {a} cm uzaklıktadır; M köşegen üzerindedir: uzaklığı a√2, yani r² = 2a². Her kuvvet 90 · q<sub>0</sub> · |q| / r² (N; μC, cm).", "x ve y bileşenleri (itme/çekme işareti ile): F<sub>x</sub> ∝ q<sub>K</sub> + q<sub>M</sub> / (2√2) = {=q1+q3/(2*sqrt(2)):3}, F<sub>y</sub> ∝ q<sub>L</sub> + q<sub>M</sub> / (2√2) = {=q2+q3/(2*sqrt(2)):3} (M'nin kuvveti x ve y'ye cos45° = 1/√2 ile bölünür).", "F = 90 · {q0} / {a}² · √({=q1+q3/(2*sqrt(2)):3}² + {=q2+q3/(2*sqrt(2)):3}²) = {F:2} N. (Sık hata: köşegen yükün uzaklığını a almak; bileşenlere ayırmadan toplamak.)"],
          en: ["K and L are at a = {a} cm from O; M lies on the diagonal at a√2, so r² = 2a². Each force is 90 · q<sub>0</sub> · |q| / r² (N; μC, cm).", "Components (with repulsion/attraction signs): F<sub>x</sub> ∝ q<sub>K</sub> + q<sub>M</sub> / (2√2) = {=q1+q3/(2*sqrt(2)):3}, F<sub>y</sub> ∝ q<sub>L</sub> + q<sub>M</sub> / (2√2) = {=q2+q3/(2*sqrt(2)):3} (the force of M is split with cos45° = 1/√2).", "F = 90 · {q0} / {a}² · √({=q1+q3/(2*sqrt(2)):3}² + {=q2+q3/(2*sqrt(2)):3}²) = {F:2} N. (Common mistakes: using a as the distance of M; adding without resolving into components.)"],
          de: ["K und L sind a = {a} cm von O entfernt; M liegt auf der Diagonalen bei a√2, also r² = 2a². Jede Kraft ist 90 · q<sub>0</sub> · |q| / r² (N; μC, cm).", "Komponenten (mit Vorzeichen für Abstoßung/Anziehung): F<sub>x</sub> ∝ q<sub>K</sub> + q<sub>M</sub> / (2√2) = {=q1+q3/(2*sqrt(2)):3}, F<sub>y</sub> ∝ q<sub>L</sub> + q<sub>M</sub> / (2√2) = {=q2+q3/(2*sqrt(2)):3} (die Kraft von M wird mit cos45° = 1/√2 zerlegt).", "F = 90 · {q0} / {a}² · √({=q1+q3/(2*sqrt(2)):3}² + {=q2+q3/(2*sqrt(2)):3}²) = {F:2} N. (Häufige Fehler: a als Abstand von M nehmen; ohne Zerlegung addieren.)"] } },
      { vars: { s: { min: 1, max: 6 }, a: "pick(s, 6, 8, 9, 12, 12, 16)", h: "pick(s, 8, 6, 12, 9, 16, 12)", r: "pick(s, 10, 10, 15, 15, 20, 20)", q: { values: [2, 3, 4, 5, 6, 8] }, q0: { values: [1, 2, 3] }, p: { values: [0, 1] },
          F1: "90 * q0 * q / (r * r)", F: "2 * F1 * if(p == 0, h, a) / r",
          d1: "2 * F1", d2: "F1", d3: "2 * F1 * if(p == 0, a, h) / r", d4: "F1 * if(p == 0, h, a) / r" },
        where: ["F >= 0.3", "F <= 60", "abs(round(100 * F) - 100 * F) < 0.45", ...distinct(["F", "d1", "d2", "d3", "d4"], 1)],
        answer: "F", decimals: 2, unit: "N", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yalıtkan bir levha üzerinde K ve L noktasal yükleri arasında {=2*a} cm uzaklık vardır; yükler {if:p == 0|aynı işaretli: ikisi de +{q} μC|zıt işaretli: q<sub>K</sub> = +{q} μC, q<sub>L</sub> = −{q} μC}. O noktası KL doğru parçasının orta dikmesi üzerinde olup doğru parçasına {h} cm uzaklıktadır. O'ya konan +{q0} μC'luk yüke etki eden bileşke elektriksel kuvvetin büyüklüğü kaç N'dur? (k = 9·10<sup>9</sup> N·m²/C²)",
          "On an insulating sheet the point charges K and L are {=2*a} cm apart; the charges are {if:p == 0|of the same sign: both +{q} μC|of opposite sign: q<sub>K</sub> = +{q} μC, q<sub>L</sub> = −{q} μC}. Point O lies on the perpendicular bisector of KL, {h} cm from the segment. What is the magnitude of the resultant electric force on a +{q0} μC charge placed at O, in N? (k = 9·10<sup>9</sup> N·m²/C²)",
          "Auf einer isolierenden Platte sind die Punktladungen K und L {=2*a} cm voneinander entfernt; die Ladungen sind {if:p == 0|gleichnamig: beide +{q} μC|ungleichnamig: q<sub>K</sub> = +{q} μC, q<sub>L</sub> = −{q} μC}. Der Punkt O liegt auf der Mittelsenkrechten von KL im Abstand {h} cm von der Strecke. Wie groß ist die resultierende elektrische Kraft auf eine bei O liegende Ladung von +{q0} μC in N? (k = 9·10<sup>9</sup> N·m²/C²)"),
        figure: (v, f) => {
          const s = f.svg(340, 200), sc = 6.5, cx = 170, yk = 62, xk = cx - v.a * sc, xl = cx + v.a * sc, yo = yk + v.h * sc, same = v.p === 0, R = 11, ln = (x1, y1, x2, y2, c) => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return (c === "dash" ? f.dashed : (a1, b1, a2, b2) => f.line(a1, b1, a2, b2, "thin"))(x1 + ux * R, y1 + uy * R, x2 - (c === "dash" ? 0 : ux * R), y2 - (c === "dash" ? 0 : uy * R)); };
          s.add(ln(xk, yk, cx, yo, "dash"), ln(xl, yk, cx, yo, "dash"), ln(xk, yk, xl, yk, "thin"), f.dashed(cx, yk, cx, yo),
            f.yuk(xk, yk, "+", { r: R, size: 13 }), f.yuk(xl, yk, same ? "+" : "−", { r: R, size: 13 }), f.dot(cx, yo, 5),
            f.text(xk, yk - 22, "K", { cls: "b" }), f.text(xl, yk - 22, "L", { cls: "b" }), f.text(cx + 12, yo + 2, "O: +" + f.$("q0") + " μC", { a: "start", cls: "b" }),
            f.text(cx + 8, (yk + yo) / 2 + 8, f.$("h") + " cm", { a: "start", cls: "mut", halo: true }), f.dimH(xk, xl, 26, "2a = " + 2 * v.a + " cm", false, true));
          return s;
        },
        steps: { tr: ["Her yük O'ya r = √({a}² + {h}²) = {r} cm uzaklıktadır: F<sub>1</sub> = 90 · {q0} · {q} / {r}² = {F1:3} N (her ikisi de aynı büyüklükte).", "Kuvvetler KO ve LO doğrultularındadır. {if:p == 0|Yükler aynı işaretli: yatay bileşenler birbirini götürür, dikey (orta dikme boyunca) bileşenler toplanır: F = 2F<sub>1</sub> · h / r.|Yükler zıt işaretli: dikey bileşenler birbirini götürür, KL'ye paralel bileşenler toplanır: F = 2F<sub>1</sub> · a / r.}", "F = 2 · {F1:3} · {=if(p == 0, h, a)} / {r} = {F:2} N. (Sık hata: kuvvetleri doğrudan toplamak: 2F<sub>1</sub> = {=2*F1:2} N.)"],
          en: ["Each charge is r = √({a}² + {h}²) = {r} cm from O: F<sub>1</sub> = 90 · {q0} · {q} / {r}² = {F1:3} N (equal magnitudes).", "The forces lie along KO and LO. {if:p == 0|Same sign: the horizontal components cancel and the vertical ones (along the bisector) add: F = 2F<sub>1</sub> · h / r.|Opposite signs: the vertical components cancel and the components parallel to KL add: F = 2F<sub>1</sub> · a / r.}", "F = 2 · {F1:3} · {=if(p == 0, h, a)} / {r} = {F:2} N. (Common mistake: adding the forces directly: 2F<sub>1</sub> = {=2*F1:2} N.)"],
          de: ["Jede Ladung ist r = √({a}² + {h}²) = {r} cm von O entfernt: F<sub>1</sub> = 90 · {q0} · {q} / {r}² = {F1:3} N (gleich groß).", "Die Kräfte liegen längs KO und LO. {if:p == 0|Gleichnamig: die waagerechten Komponenten heben sich auf, die senkrechten (längs der Mittelsenkrechten) addieren sich: F = 2F<sub>1</sub> · h / r.|Ungleichnamig: die senkrechten Komponenten heben sich auf, die zu KL parallelen addieren sich: F = 2F<sub>1</sub> · a / r.}", "F = 2 · {F1:3} · {=if(p == 0, h, a)} / {r} = {F:2} N. (Häufiger Fehler: die Kräfte direkt addieren: 2F<sub>1</sub> = {=2*F1:2} N.)"] } },
      { vars: { q0: { values: [1, 2, 3, 4, 5] }, q1: { values: [-8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8] }, q2: { values: [-8, -6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 8] }, a: { values: [10, 15, 20, 30] }, b: { values: [10, 15, 20, 30] },
          F1: "90 * q0 * abs(q1) / (a * a)", F2: "90 * q0 * abs(q2) / (b * b)", t: "F2 / F1", d1: "F1 / F2", d2: "abs(q2) / abs(q1)", d3: "b / a", d4: "(F2 / F1) ^ 2" },
        where: ["t >= 0.2", "t <= 5", "abs(round(100 * t) - 100 * t) < 0.45", ...distinct(["t", "d1", "d2", "d3", "d4"], 2)],
        answer: "t", decimals: 2, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Şekildeki dik üçgenin dik açılı köşesi O'da +{q0} μC, K köşesinde q<sub>K</sub> = " + sg("q1") + " μC, L köşesinde q<sub>L</sub> = " + sg("q2") + " μC yüklü noktasal cisimler sabitlenmiştir. O'nun K'ye uzaklığı {a} cm, L'ye uzaklığı {b} cm'dir. L yükünün O'daki yüke uyguladığı kuvvetin, K yükünün uyguladığı kuvvete oranı F<sub>L</sub> / F<sub>K</sub> kaçtır?",
          "Point charges are fixed at the corners of the right triangle shown: +{q0} μC at the right-angle corner O, q<sub>K</sub> = " + sg("q1") + " μC at corner K and q<sub>L</sub> = " + sg("q2") + " μC at corner L. O is {a} cm from K and {b} cm from L. What is the ratio F<sub>L</sub> / F<sub>K</sub> of the force that L exerts on the charge at O to the force that K exerts on it?",
          "An den Ecken des gezeigten rechtwinkligen Dreiecks sind Punktladungen befestigt: +{q0} μC an der Ecke O mit dem rechten Winkel, q<sub>K</sub> = " + sg("q1") + " μC an der Ecke K und q<sub>L</sub> = " + sg("q2") + " μC an der Ecke L. O ist {a} cm von K und {b} cm von L entfernt. Wie groß ist das Verhältnis F<sub>L</sub> / F<sub>K</sub> der Kraft von L auf die Ladung in O zur Kraft von K auf sie?"),
        figure: (v, f) => {
          const s = f.svg(340, 290), cx = 90, cy = 200, m = Math.max(v.F1, v.F2), L1 = (50 * v.F1) / m, L2 = (50 * v.F2) / m, sx = v.q1 > 0 ? -1 : 1, sy = v.q2 > 0 ? 1 : -1, mx = Math.max(v.a, v.b), ax = (210 * v.a) / mx, by = (170 * v.b) / mx, ox = cx - sx * 14, oy = cy - sy * 14;
          s.add(f.line(cx, cy, cx + ax, cy, "thin"), f.line(cx, cy, cx, cy - by, "thin"), f.dot(cx + ax, cy, 4), f.dot(cx, cy - by, 4), f.dot(cx, cy, 5),
            f.text(cx + ax, cy + 16, "K", { cls: "b" }), f.text(cx + 12, cy - by, "L", { cls: "b", a: "start" }), f.text(ox, oy, "O", { cls: "b", a: ox < cx ? "end" : "start" }),
            f.arrow(cx, cy, cx + sx * L1, cy, "acc"), f.arrow(cx, cy, cx, cy + sy * L2, "acc"), f.arrow(cx, cy, cx + sx * L1, cy + sy * L2, "ln"),
            f.text(cx + sx * L1 / 2, cy + (sy > 0 ? -14 : 14), "F_K", { cls: "b", halo: true }), f.text(cx - 14, cy + sy * L2 / 2, "F_L", { cls: "b", halo: true, a: "end" }),
            f.text(170, 278, f.t({ tr: "oklar kuvvetlerin yönünü ve göreli büyüklüğünü gösterir", en: "arrows show direction and relative size of the forces", de: "Pfeile zeigen Richtung und relative Größe der Kräfte" }), { size: 11, cls: "mut" }));
          return s;
        },
        steps: { tr: ["OK ⊥ OL olduğundan iki kuvvet birbirinden bağımsızdır; yalnız büyüklükleri karşılaştırılır. F<sub>K</sub> = 90 · {q0} · {=abs(q1)} / {a}² = {F1:3} N.", "F<sub>L</sub> = 90 · {q0} · {=abs(q2)} / {b}² = {F2:3} N.", "F<sub>L</sub> / F<sub>K</sub> = ({=abs(q2)} / {=abs(q1)}) · ({a} / {b})² = {t:2}. (Sık hata: uzaklığın karesi yerine uzaklık oranını almak; yük oranını tek başına vermek.)"],
          en: ["Since OK ⊥ OL, the two forces are independent; only their magnitudes are compared. F<sub>K</sub> = 90 · {q0} · {=abs(q1)} / {a}² = {F1:3} N.", "F<sub>L</sub> = 90 · {q0} · {=abs(q2)} / {b}² = {F2:3} N.", "F<sub>L</sub> / F<sub>K</sub> = ({=abs(q2)} / {=abs(q1)}) · ({a} / {b})² = {t:2}. (Common mistakes: using the distance ratio instead of its square; giving only the charge ratio.)"],
          de: ["Wegen OK ⊥ OL sind die beiden Kräfte unabhängig; nur ihre Beträge werden verglichen. F<sub>K</sub> = 90 · {q0} · {=abs(q1)} / {a}² = {F1:3} N.", "F<sub>L</sub> = 90 · {q0} · {=abs(q2)} / {b}² = {F2:3} N.", "F<sub>L</sub> / F<sub>K</sub> = ({=abs(q2)} / {=abs(q1)}) · ({a} / {b})² = {t:2}. (Häufige Fehler: das Abstandsverhältnis statt seines Quadrats nehmen; nur das Ladungsverhältnis angeben.)"] } },
    ],
  });

  // ---------- 3) Birbirine dokunan iki kürenin etkiyle yüklenmesi: yargılar (yanılgılı) ----------
  // Çubuğa yakın kürede zıt, uzak kürede aynı işaretli yük toplanır; çubuk dururken ayrılan küreler
  // eşit büyüklükte, zıt işaretli yükle kalır; yeniden dokunurlarsa nötrleşir.
  add({
    id: "fiz10-elektrostatik-etki-iki-kure-yargi", grade: 10, level: 2,
    vars: {
      r: { values: [0, 1] },          // 1: çubuk pozitif, 0: negatif
      mt: { values: [0, 1, 2] },      // çubuğun cinsi (her işaret için üç örnek)
      yk: { values: [0, 1] },         // 0: çubuk K'ye, 1: çubuk L'ye yaklaştırılıyor
      v2: { values: [0, 1, 2] },      // II. yargının biçimi (aynı fizik: eşit büyüklükte zıt yük)
      v3: { values: [0, 1, 2] },      // III. yargının biçimi (yeniden dokunma → nötrleşme)
      p1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      w: { values: [0, 1, 2] },
      kz: "if(yk, r, 1 - r)",         // K'nin yükünün işareti (1: +)
    },
    where: ["not (s2 and s3 and (p1 == kz)) or w == 0"],
    statements: [
      { text: T("K küresi {if:p1|pozitif (+)|negatif (−)} yüklüdür.", "Sphere K is {if:p1|positively (+)|negatively (−)} charged.", "Die Kugel K ist {if:p1|positiv (+)|negativ (−)} geladen."),
        truth: "p1 == kz" },
      { text: T(
          "{if:v2 == 0|K ve L kürelerinin yüklerinin büyüklükleri {if:s2|eşittir|eşit değildir}.|{if:v2 == 1|K ve L kürelerinin yüklerinin toplamı {if:s2|sıfırdır|sıfır değildir}.|K küresinin fazla ya da eksik elektron sayısı L küresininkine {if:s2|eşittir|eşit değildir}.}}",
          "{if:v2 == 0|The magnitudes of the charges on K and L are {if:s2|equal|not equal}.|{if:v2 == 1|The sum of the charges on K and L is {if:s2|zero|not zero}.|The number of excess or missing electrons on K is {if:s2|equal|not equal} to that on L.}}",
          "{if:v2 == 0|Die Beträge der Ladungen auf K und L sind {if:s2|gleich|nicht gleich}.|{if:v2 == 1|Die Summe der Ladungen auf K und L ist {if:s2|null|nicht null}.|Die Zahl der überschüssigen bzw. fehlenden Elektronen auf K ist {if:s2|gleich|nicht gleich} der auf L.}}"),
        truth: "s2" },
      { text: T(
          "{if:v3 == 0|Küreler yeniden birbirine dokundurulursa {if:s3|ikisi de yüksüz olur|ikisi de yaklaştırılan cismin yüküyle aynı işaretli yüklenir}.|{if:v3 == 1|Küreler yeniden birbirine dokundurulursa K küresinin yükü {if:s3|sıfır olur|iki katına çıkar}.|Küreler, yaklaştırılan cisim yokken yeniden birbirine dokundurulup ayrılırsa {if:s3|ikisi de yüksüz kalır|ikisi de yaklaştırılan cismin yüküyle aynı işaretli yüklü kalır}.}}",
          "{if:v3 == 0|If the spheres are made to touch again, {if:s3|both become neutral|both become charged with the same sign as the charged object}.|{if:v3 == 1|If the spheres are made to touch again, the charge on K {if:s3|becomes zero|doubles}.|If, with the charged object absent, the spheres touch again and are separated, {if:s3|both stay neutral|both stay charged with the same sign as the charged object}.}}",
          "{if:v3 == 0|Berühren sich die Kugeln erneut, {if:s3|werden beide neutral|werden beide gleichnamig wie der geladene Körper geladen}.|{if:v3 == 1|Berühren sich die Kugeln erneut, {if:s3|wird die Ladung von K null|verdoppelt sich die Ladung von K}.|Werden die Kugeln ohne den geladenen Körper erneut in Kontakt gebracht und getrennt, {if:s3|bleiben beide neutral|bleiben beide gleichnamig wie der geladene Körper geladen}.}}"),
        truth: "s3" },
    ],
    // L1: "Etkiyle de yük aktarılır: küreler çubukla aynı işaretli yüklenir"
    // L2: "Çubuğa yakın küre daha çok yüklenir" (yük büyüklükleri eşit değil, toplam sıfır değil)
    lures: [["p1 == r", "s2", "1 - s3"], ["if(s2 == 1 and s3 == 0 and p1 != kz, 1, p1 == kz)", "1 - s2", "s3"]],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["p1 == r", "s2", "1 - s3"], ["p1 == kz", "1 - s2", "s3"]],
    },
    text: T(
      "Yalıtkan ayaklar üzerindeki yüksüz ve özdeş iletken K ve L küreleri birbirine dokunmaktadır. {if:r|{if:mt == 0|İpek kumaşa sürtülerek pozitif (+) yüklenmiş bir cam çubuk|{if:mt == 1|Kâğıt havluya sürtülerek pozitif (+) yüklenmiş bir cam çubuk|Pozitif (+) yüklü yalıtkan bir çubuk}}|{if:mt == 0|Yünlü kumaşa sürtülerek negatif (−) yüklenmiş bir plastik çubuk|{if:mt == 1|Saça sürtülerek negatif (−) yüklenmiş bir plastik tarak|Saça sürtülerek negatif (−) yüklenmiş bir balon}}}, dokundurulmadan {if:yk|L|K} küresine yaklaştırılıyor. {if:r|Çubuk|{if:mt == 2|Balon|Çubuk}} yerinde tutulurken küreler birbirinden ayrılıyor, ardından {if:r|çubuk|{if:mt == 2|balon|çubuk}} uzaklaştırılıyor. Buna göre,",
      "Identical, uncharged conducting spheres K and L on insulating stands touch each other. {if:r|{if:mt == 0|A glass rod charged positively (+) by rubbing with silk|{if:mt == 1|A glass rod charged positively (+) by rubbing with a paper towel|A positively (+) charged insulating rod}}|{if:mt == 0|A plastic rod charged negatively (−) by rubbing with wool|{if:mt == 1|A plastic comb charged negatively (−) by rubbing with hair|A balloon charged negatively (−) by rubbing with hair}}} is brought near sphere {if:yk|L|K} without touching it. While the {if:r|rod|{if:mt == 2|balloon|rod}} is held in place the spheres are separated, then it is taken away. Therefore,",
      "Die gleichen, ungeladenen, leitenden Kugeln K und L auf isolierenden Ständern berühren sich. {if:r|{if:mt == 0|Ein mit Seide positiv (+) geriebener Glasstab|{if:mt == 1|Ein mit einem Papiertuch positiv (+) geriebener Glasstab|Ein positiv (+) geladener, isolierender Stab}}|{if:mt == 0|Ein mit Wolle negativ (−) geriebener Kunststoffstab|{if:mt == 1|Ein an den Haaren negativ (−) geriebener Kunststoffkamm|Ein an den Haaren negativ (−) geriebener Luftballon}}} wird der Kugel {if:yk|L|K} genähert, ohne sie zu berühren. Während er festgehalten wird, trennt man die Kugeln; danach wird er entfernt. Damit gilt:",
    ),
    // Kurgular: iki küre (özgün), üç küre dizisi, topraklama ile yükleme, dokunarak (iletimle) yükleme, ayırma/uzaklaştırma sırası
    scenarios: [
      {},
      {
        vars: {
          r: { values: [0, 1] }, mt: { values: [0, 1] }, yk: { values: [0, 1] },      // r: 1 → çubuk pozitif; yk: 0 → çubuk K'ye, 1 → M'ye yaklaşır
          v2: { values: [0, 1, 2] }, v3: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
          c1: { values: [0, 1] }, w1: { values: [0, 1] },
          kidx: "if(yk == 0, r, 1 - r)",                                  // K'nin yükü: 0 → (+), 1 → (−)
          a1: "if(c1 == 1, kidx, if(w1 == 0, 1 - kidx, 2))",
        },
        where: [],
        lures: [],
        statements: [
          {
            text: T(
              "K küresi {if:a1 == 0|pozitif (+) yüklüdür|{if:a1 == 1|negatif (−) yüklüdür|yüksüzdür}}.",
              "Sphere K is {if:a1 == 0|positively (+)|{if:a1 == 1|negatively (−)|not}} charged.",
              "Die Kugel K ist {if:a1 == 0|positiv (+)|{if:a1 == 1|negativ (−)|nicht}} geladen.",
            ),
            truth: "a1 == kidx",
          },
          {
            text: T(
              "{if:v2 == 0|L küresi {if:s2|yüksüzdür|yüklüdür}.|{if:v2 == 1|K ve M kürelerinin yükleri {if:s2|eşit büyüklükte ve zıt işaretlidir|aynı işaretlidir}.|Üç kürenin yüklerinin toplamı {if:s2|sıfırdır|sıfırdan farklıdır}.}}",
              "{if:v2 == 0|Sphere L is {if:s2|uncharged|charged}.|{if:v2 == 1|The charges on K and M are {if:s2|equal in magnitude and opposite in sign|of the same sign}.|The sum of the charges on the three spheres is {if:s2|zero|not zero}.}}",
              "{if:v2 == 0|Die Kugel L ist {if:s2|ungeladen|geladen}.|{if:v2 == 1|Die Ladungen auf K und M sind {if:s2|betragsgleich und entgegengesetzt|gleichnamig}.|Die Summe der Ladungen der drei Kugeln ist {if:s2|null|nicht null}.}}",
            ),
            truth: "s2",
          },
          {
            text: T(
              "Küreler ayrıldıktan sonra yüklü bir uç küre ile L küresi dokundurulup ayrılırsa {if:v3 == 0|L küresi {if:s3|uç kürenin yüküyle aynı işaretli yüklenir|yüksüz kalır}|uç kürenin yükü {if:s3|yarıya iner|değişmez}}.",
              "If, after the spheres have been separated, a charged end sphere is touched to L and separated again, {if:v3 == 0|L {if:s3|becomes charged with the same sign as the end sphere|stays uncharged}|the charge on the end sphere {if:s3|is halved|does not change}}.",
              "Wird nach dem Trennen eine geladene Endkugel mit L in Kontakt gebracht und wieder getrennt, {if:v3 == 0|{if:s3|wird L gleichnamig wie die Endkugel geladen|bleibt L ungeladen}|{if:s3|halbiert sich die Ladung der Endkugel|bleibt die Ladung der Endkugel unverändert}}.",
            ),
            truth: "s3",
          },
        ],
        text: T(
          "Yalıtkan ayaklar üzerindeki yüksüz ve özdeş iletken K, L ve M küreleri yan yana ve birbirine değecek biçimde dizilmiştir (L ortadadır). {if:r|{if:mt == 0|İpek kumaşa sürtülerek pozitif (+) yüklenmiş bir cam çubuk|Kâğıt havluya sürtülerek pozitif (+) yüklenmiş bir cam çubuk}|{if:mt == 0|Yünlü kumaşa sürtülerek negatif (−) yüklenmiş bir plastik çubuk|Saça sürtülerek negatif (−) yüklenmiş bir plastik tarak}}, dokundurulmadan {if:yk == 0|K|M} küresine yaklaştırılıyor. Yüklü cisim yerinde tutulurken küreler birbirinden ayrılıyor, ardından cisim uzaklaştırılıyor. Buna göre,",
          "Identical, uncharged conducting spheres K, L and M on insulating stands are lined up touching each other (L is in the middle). {if:r|{if:mt == 0|A glass rod charged positively (+) by rubbing with silk|A glass rod charged positively (+) by rubbing with a paper towel}|{if:mt == 0|A plastic rod charged negatively (−) by rubbing with wool|A plastic comb charged negatively (−) by rubbing with hair}} is brought near sphere {if:yk == 0|K|M} without touching it. While the charged object is held in place the spheres are separated, then the object is taken away. Therefore,",
          "Die gleichen, ungeladenen, leitenden Kugeln K, L und M auf isolierenden Ständern stehen sich berührend nebeneinander (L in der Mitte). {if:r|{if:mt == 0|Ein mit Seide positiv (+) geriebener Glasstab|Ein mit einem Papiertuch positiv (+) geriebener Glasstab}|{if:mt == 0|Ein mit Wolle negativ (−) geriebener Kunststoffstab|Ein an den Haaren negativ (−) geriebener Kunststoffkamm}} wird der Kugel {if:yk == 0|K|M} genähert, ohne sie zu berühren. Während der geladene Körper festgehalten wird, trennt man die Kugeln; danach wird er entfernt. Damit gilt:",
        ),
        steps: {
          tr: [
            "Uçtaki {if:yk == 0|K|M} küresine yaklaşan cisim, bütün iletken dizide etkiyle yük ayrışması yapar: yakın uç {if:r|negatif (−)|pozitif (+)}, uzak uç {if:r|pozitif (+)|negatif (−)} olur. Ortadaki L'de yük birikmez, yüksüz kalır. Yani K {if:kidx == 0|pozitif (+)|negatif (−)} yüklüdür.",
            "Cisim yerindeyken küreler ayrıldığı için uçlardaki yükler kürelerde kalır: iki uç küre eşit büyüklükte, zıt yüklüdür; toplam yük sıfırdır, L yüksüzdür.",
            "Yüklü bir uç küre ile yüksüz L dokundurulursa özdeş küreler yükü eşit paylaşır: L, uç kürenin işaretiyle yüklenir, uç kürenin yükü yarıya iner.",
          ],
          en: [
            "The object near the end sphere {if:yk == 0|K|M} separates charge by induction along the whole conducting row: the near end becomes {if:r|negative (−)|positive (+)}, the far end {if:r|positive (+)|negative (−)}. The middle sphere L collects no charge and stays neutral. So K is {if:kidx == 0|positive (+)|negative (−)}.",
            "Because the spheres are separated while the object is present, the charges at the ends stay: the two end spheres carry equal and opposite charges; the total charge is zero and L is uncharged.",
            "If a charged end sphere touches the neutral L, the identical spheres share the charge equally: L gets the sign of the end sphere and the charge on the end sphere is halved.",
          ],
          de: [
            "Der Körper nahe der Endkugel {if:yk == 0|K|M} trennt Ladung durch Influenz in der ganzen leitenden Reihe: Das nahe Ende wird {if:r|negativ (−)|positiv (+)}, das ferne Ende {if:r|positiv (+)|negativ (−)}. Die mittlere Kugel L sammelt keine Ladung und bleibt neutral. Also ist K {if:kidx == 0|positiv (+)|negativ (−)} geladen.",
            "Da die Kugeln bei anwesendem Körper getrennt werden, bleiben die Ladungen an den Enden: Die beiden Endkugeln tragen gleich große, entgegengesetzte Ladungen; die Gesamtladung ist null, L ist ungeladen.",
            "Berührt eine geladene Endkugel das neutrale L, teilen sich die gleichen Kugeln die Ladung zu gleichen Teilen: L erhält das Vorzeichen der Endkugel, deren Ladung halbiert sich.",
          ],
        },
      },
      {
        vars: {
          r: { values: [0, 1] }, mt: { values: [0, 1] }, p1: { values: [0, 1] },
          v2: { values: [0, 1, 2] }, v3: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, f: { values: [0, 1] },
        },
        where: [],
        lures: [],
        statements: [
          {
            text: T("K küresi {if:p1|negatif (−)|pozitif (+)} yüklüdür.", "Sphere K is {if:p1|negatively (−)|positively (+)} charged.", "Die Kugel K ist {if:p1|negativ (−)|positiv (+)} geladen."),
            truth: "p1 == r",
          },
          {
            text: T(
              "{if:v2 == 0|K ve L kürelerinin yüklerinin toplamı {if:s2|sıfırdan farklıdır|sıfırdır}.|{if:v2 == 1|K ve L küreleri {if:s2|aynı işaretli|zıt işaretli} yüklüdür.|K ve L kürelerinin yük işareti, yaklaştırılan cismin işaretiyle {if:s2|zıttır|aynıdır}.}}",
              "{if:v2 == 0|The sum of the charges on K and L is {if:s2|not zero|zero}.|{if:v2 == 1|K and L are charged with {if:s2|the same sign|opposite signs}.|The sign of the charge on K and L is {if:s2|opposite to|the same as} that of the charged object.}}",
              "{if:v2 == 0|Die Summe der Ladungen auf K und L ist {if:s2|nicht null|null}.|{if:v2 == 1|K und L sind {if:s2|gleichnamig|ungleichnamig} geladen.|Das Vorzeichen der Ladung auf K und L ist dem des geladenen Körpers {if:s2|entgegengesetzt|gleich}.}}",
            ),
            truth: "s2",
          },
          {
            text: T(
              "Küreler yeniden dokundurulursa {if:v3 == 0|{if:s3|ikisi de yüklü kalır|ikisi de yüksüz olur}|toplam yük {if:s3|değişmez|sıfır olur}}.",
              "If the spheres touch again, {if:v3 == 0|{if:s3|both stay charged|both become neutral}|the total charge {if:s3|does not change|becomes zero}}.",
              "Berühren sich die Kugeln erneut, {if:v3 == 0|{if:s3|bleiben beide geladen|werden beide neutral}|{if:s3|ändert sich die Gesamtladung nicht|wird die Gesamtladung null}}.",
            ),
            truth: "s3",
          },
        ],
        text: T(
          "Yalıtkan ayaklar üzerindeki yüksüz ve özdeş iletken K ve L küreleri birbirine değmektedir. {if:r|{if:mt == 0|İpek kumaşa sürtülerek pozitif (+) yüklenmiş bir cam çubuk|Kâğıt havluya sürtülerek pozitif (+) yüklenmiş bir cam çubuk}|{if:mt == 0|Yünlü kumaşa sürtülerek negatif (−) yüklenmiş bir plastik çubuk|Saça sürtülerek negatif (−) yüklenmiş bir plastik tarak}}, dokundurulmadan K küresine yaklaştırılıyor. Yüklü cisim yerindeyken L küresine {if:f == 0|parmakla dokunulup parmak çekiliyor|su borusuna bağlı iletken bir telle dokunulup tel ayrılıyor}. Daha sonra küreler birbirinden ayrılıyor ve yüklü cisim uzaklaştırılıyor. Buna göre,",
          "Identical, uncharged conducting spheres K and L on insulating stands touch each other. {if:r|{if:mt == 0|A glass rod charged positively (+) by rubbing with silk|A glass rod charged positively (+) by rubbing with a paper towel}|{if:mt == 0|A plastic rod charged negatively (−) by rubbing with wool|A plastic comb charged negatively (−) by rubbing with hair}} is brought near sphere K without touching it. While the charged object is in place, sphere L is touched {if:f == 0|with a finger, which is then taken away|with a conducting wire attached to a water pipe, which is then removed}. Afterwards the spheres are separated and the charged object is taken away. Therefore,",
          "Die gleichen, ungeladenen, leitenden Kugeln K und L auf isolierenden Ständern berühren sich. {if:r|{if:mt == 0|Ein mit Seide positiv (+) geriebener Glasstab|Ein mit einem Papiertuch positiv (+) geriebener Glasstab}|{if:mt == 0|Ein mit Wolle negativ (−) geriebener Kunststoffstab|Ein an den Haaren negativ (−) geriebener Kunststoffkamm}} wird der Kugel K genähert, ohne sie zu berühren. Bei anwesendem geladenem Körper wird die Kugel L {if:f == 0|mit dem Finger berührt, der danach weggenommen wird|mit einem leitenden Draht an einem Wasserrohr berührt, der danach entfernt wird}. Anschließend werden die Kugeln getrennt und der geladene Körper wird entfernt. Damit gilt:",
        ),
        steps: {
          tr: [
            "Yüklü cisim K'ye yaklaşınca küre sistemi etkiyle kutuplanır. L'ye {if:f == 0|parmakla|telle} dokunulunca sistem topraklanır: {if:r|(+) cisim elektronları çektiği için topraktan kürelere elektron geçer|(−) cisim elektronları ittiği için kürelerden toprağa elektron geçer}.",
            "Bağlantı kesilince küre sisteminde artık net yük vardır; bu yük cisme zıt işaretlidir: {if:r|negatif (−)|pozitif (+)}. Küreler ayrılınca ikisi de aynı işaretli yüklü kalır → K {if:r|negatif (−)|pozitif (+)}; toplam yük sıfır değildir.",
            "Küreler yeniden dokundurulursa aynı işaretli yükler birbirini nötrlemez, yalnız paylaşılır: ikisi de yüklü kalır, toplam yük korunur (değişmez).",
          ],
          en: [
            "When the charged object approaches K, the pair of spheres is polarised by induction. When L is touched {if:f == 0|with a finger|with the wire}, the system is earthed: {if:r|the (+) object attracts electrons, so electrons flow from the earth to the spheres|the (−) object repels electrons, so electrons flow from the spheres to the earth}.",
            "When the connection is broken, the spheres carry a net charge opposite in sign to the object: {if:r|negative (−)|positive (+)}. After separation both stay charged with the same sign → K is {if:r|negative (−)|positive (+)}; the total charge is not zero.",
            "If the spheres touch again, like charges do not cancel but are only shared: both stay charged and the total charge is conserved (does not change).",
          ],
          de: [
            "Nähert sich der geladene Körper K, wird das Kugelpaar durch Influenz polarisiert. Berührt man L {if:f == 0|mit dem Finger|mit dem Draht}, ist das System geerdet: {if:r|Der (+) Körper zieht Elektronen an, daher fließen Elektronen von der Erde zu den Kugeln|Der (−) Körper stößt Elektronen ab, daher fließen Elektronen von den Kugeln zur Erde}.",
            "Nach dem Trennen der Verbindung tragen die Kugeln eine Nettoladung mit dem dem Körper entgegengesetzten Vorzeichen: {if:r|negativ (−)|positiv (+)}. Nach dem Trennen bleiben beide gleichnamig geladen → K ist {if:r|negativ (−)|positiv (+)}; die Gesamtladung ist nicht null.",
            "Berühren sich die Kugeln erneut, heben sich gleichnamige Ladungen nicht auf, sondern werden nur verteilt: beide bleiben geladen, die Gesamtladung bleibt erhalten.",
          ],
        },
      },
      {
        vars: {
          r: { values: [0, 1] }, mt: { values: [0, 1] }, p1: { values: [0, 1] },
          v2: { values: [0, 1, 2] }, v3: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, a3: { values: [0, 1] },
        },
        where: [],
        lures: [],
        statements: [
          {
            text: T("K küresi {if:p1|pozitif (+)|negatif (−)} yüklüdür.", "Sphere K is {if:p1|positively (+)|negatively (−)} charged.", "Die Kugel K ist {if:p1|positiv (+)|negativ (−)} geladen."),
            truth: "p1 == r",
          },
          {
            text: T(
              "{if:v2 == 0|K ve L kürelerinin yükleri {if:s2|eşit büyüklüktedir|eşit büyüklükte değildir}.|{if:v2 == 1|K ve L küreleri {if:s2|aynı işaretli|zıt işaretli} yüklüdür.|K ve L kürelerinin yüklerinin toplamı {if:s2|sıfırdan farklıdır|sıfırdır}.}}",
              "{if:v2 == 0|The charges on K and L are {if:s2|equal in magnitude|not equal in magnitude}.|{if:v2 == 1|K and L are charged with {if:s2|the same sign|opposite signs}.|The sum of the charges on K and L is {if:s2|not zero|zero}.}}",
              "{if:v2 == 0|Die Ladungen auf K und L sind {if:s2|betragsgleich|nicht betragsgleich}.|{if:v2 == 1|K und L sind {if:s2|gleichnamig|ungleichnamig} geladen.|Die Summe der Ladungen auf K und L ist {if:s2|nicht null|null}.}}",
            ),
            truth: "s2",
          },
          {
            text: T(
              "{if:v3 == 0|Yük aktarımı {if:s3|elektronların|protonların} geçişiyle olmuştur.|Dokunma sırasında elektronlar {if:a3 == 0|yüklü cisimden küreye|küreden yüklü cisme} geçmiştir.}",
              "{if:v3 == 0|The charge was transferred by the movement of {if:s3|electrons|protons}.|During the contact, electrons moved {if:a3 == 0|from the charged object to the sphere|from the sphere to the charged object}.}",
              "{if:v3 == 0|Die Ladung wurde durch die Bewegung von {if:s3|Elektronen|Protonen} übertragen.|Beim Berühren sind Elektronen {if:a3 == 0|vom geladenen Körper zur Kugel|von der Kugel zum geladenen Körper} gewandert.}",
            ),
            truth: "if(v3 == 0, s3 == 1, (a3 == 0) == (r == 0))",
          },
        ],
        text: T(
          "Yalıtkan ayaklar üzerindeki yüksüz ve özdeş iletken K ve L küreleri birbirine değmektedir. {if:r|{if:mt == 0|İpek kumaşa sürtülerek pozitif (+) yüklenmiş bir cam çubuk|Kâğıt havluya sürtülerek pozitif (+) yüklenmiş bir cam çubuk}|{if:mt == 0|Yünlü kumaşa sürtülerek negatif (−) yüklenmiş bir plastik çubuk|Saça sürtülerek negatif (−) yüklenmiş bir plastik tarak}}, K küresine dokundurulup uzaklaştırılıyor. Daha sonra küreler birbirinden ayrılıyor. Buna göre,",
          "Identical, uncharged conducting spheres K and L on insulating stands touch each other. {if:r|{if:mt == 0|A glass rod charged positively (+) by rubbing with silk|A glass rod charged positively (+) by rubbing with a paper towel}|{if:mt == 0|A plastic rod charged negatively (−) by rubbing with wool|A plastic comb charged negatively (−) by rubbing with hair}} is touched to sphere K and taken away. Afterwards the spheres are separated. Therefore,",
          "Die gleichen, ungeladenen, leitenden Kugeln K und L auf isolierenden Ständern berühren sich. {if:r|{if:mt == 0|Ein mit Seide positiv (+) geriebener Glasstab|Ein mit einem Papiertuch positiv (+) geriebener Glasstab}|{if:mt == 0|Ein mit Wolle negativ (−) geriebener Kunststoffstab|Ein an den Haaren negativ (−) geriebener Kunststoffkamm}} wird die Kugel K berührt und wieder entfernt. Danach werden die Kugeln getrennt. Damit gilt:",
        ),
        steps: {
          tr: [
            "Dokundurmada yük aktarılır: küreler, cisimle aynı işaretli yüklenir. {if:r|(+) cisim kürelerden elektron alır; küreler (+) olur|(−) cisim kürelere elektron verir; küreler (−) olur}. Yani K {if:r|pozitif (+)|negatif (−)} yüklüdür; yer değiştiren yük elektrondur, proton değil.",
            "Cisim uzaklaştırıldığında özdeş iletken küreler yükü eşit paylaşır: K ve L eşit büyüklükte ve aynı işaretli yüklüdür; toplam yük sıfır değildir.",
            "Elektronların yönü: {if:r|kürelerden yüklü cisme (cisimde elektron eksiği vardır)|yüklü cisimden kürelere (cisimde elektron fazlası vardır)}.",
          ],
          en: [
            "Contact transfers charge: the spheres get the same sign as the object. {if:r|The (+) object takes electrons from the spheres; the spheres become (+)|The (−) object gives electrons to the spheres; the spheres become (−)}. So K is {if:r|positive (+)|negative (−)}; the moving charges are electrons, not protons.",
            "When the object is removed, the identical conducting spheres share the charge equally: K and L carry equal charges of the same sign; the total charge is not zero.",
            "Direction of the electrons: {if:r|from the spheres to the charged object (it lacks electrons)|from the charged object to the spheres (it has excess electrons)}.",
          ],
          de: [
            "Beim Berühren wird Ladung übertragen: Die Kugeln erhalten das Vorzeichen des Körpers. {if:r|Der (+) Körper nimmt den Kugeln Elektronen ab; die Kugeln werden (+)|Der (−) Körper gibt den Kugeln Elektronen; die Kugeln werden (−)}. Also ist K {if:r|positiv (+)|negativ (−)} geladen; es bewegen sich Elektronen, keine Protonen.",
            "Nach dem Entfernen des Körpers teilen sich die gleichen leitenden Kugeln die Ladung gleichmäßig: K und L tragen gleich große, gleichnamige Ladungen; die Gesamtladung ist nicht null.",
            "Richtung der Elektronen: {if:r|von den Kugeln zum geladenen Körper (er hat Elektronenmangel)|vom geladenen Körper zu den Kugeln (er hat Elektronenüberschuss)}.",
          ],
        },
      },
      {
        vars: {
          r: { values: [0, 1] }, mt: { values: [0, 1] }, o: { values: [0, 1] },       // o: 0 → önce küreler ayrılır sonra cisim uzaklaşır, 1 → önce cisim uzaklaşır
          p1: { values: [0, 1] }, c2: { values: [0, 1] }, w2: { values: [0, 1] }, c3: { values: [0, 1] }, w3: { values: [0, 1] },
          fin: "if(o == 0, r, 2)",                                              // K'nin son yükü: 0 → (+), 1 → (−), 2 → yüksüz
          a2: "if(c2 == 1, fin, if(fin == 0, 1 + w2, if(fin == 1, 2 * w2, w2)))",
          f3: "if(o == 0, 0, 2)",                                               // 0 → çekim, 2 → kuvvet yok
          a3: "if(c3 == 1, f3, if(f3 == 0, 1 + w3, w3))",                       // 1 → itme
        },
        where: [],
        lures: [],
        statements: [
          {
            text: T(
              "Yüklü cisim K'ye yaklaştırıldığında K küresinde {if:p1|pozitif (+)|negatif (−)} yük toplanır.",
              "When the charged object is brought near K, {if:p1|positive (+)|negative (−)} charge gathers on sphere K.",
              "Wird der geladene Körper K genähert, sammelt sich auf der Kugel K {if:p1|positive (+)|negative (−)} Ladung.",
            ),
            truth: "p1 == 1 - r",
          },
          {
            text: T(
              "Son durumda K küresi {if:a2 == 0|pozitif (+) yüklüdür|{if:a2 == 1|negatif (−) yüklüdür|yüksüzdür}}.",
              "Finally sphere K is {if:a2 == 0|positively (+) charged|{if:a2 == 1|negatively (−) charged|uncharged}}.",
              "Am Ende ist die Kugel K {if:a2 == 0|positiv (+) geladen|{if:a2 == 1|negativ (−) geladen|ungeladen}}.",
            ),
            truth: "a2 == fin",
          },
          {
            text: T(
              "Son durumda K ile L arasında {if:a3 == 0|çekim kuvveti|{if:a3 == 1|itme kuvveti|elektriksel kuvvet}} {if:a3 == 2|yoktur|vardır}.",
              "Finally there {if:a3 == 2|is no electric force|is {if:a3 == 0|an attractive|a repulsive} force} between K and L.",
              "Am Ende {if:a3 == 2|wirkt zwischen K und L keine elektrische Kraft|wirkt zwischen K und L eine {if:a3 == 0|anziehende|abstoßende} Kraft}.",
            ),
            truth: "a3 == f3",
          },
        ],
        text: T(
          "Bir deneyde, birbirine değen ve yalıtkan ayaklar üzerinde duran özdeş, yüksüz iki metal küre (K ve L) kullanılıyor. {if:r|{if:mt == 0|İpek kumaşa sürtülerek pozitif (+) yüklenmiş bir cam çubuk|Kâğıt havluya sürtülerek pozitif (+) yüklenmiş bir cam çubuk}|{if:mt == 0|Yünlü kumaşa sürtülerek negatif (−) yüklenmiş bir plastik çubuk|Saça sürtülerek negatif (−) yüklenmiş bir plastik tarak}}, dokundurulmadan K küresine yaklaştırılıyor. {if:o == 0|Yüklü cisim yerindeyken küreler birbirinden ayrılıyor, sonra cisim uzaklaştırılıyor.|Önce yüklü cisim uzaklaştırılıyor, sonra küreler birbirinden ayrılıyor.} Buna göre,",
          "In an experiment, two identical, uncharged metal spheres (K and L) stand touching each other on insulating stands. {if:r|{if:mt == 0|A glass rod charged positively (+) by rubbing with silk|A glass rod charged positively (+) by rubbing with a paper towel}|{if:mt == 0|A plastic rod charged negatively (−) by rubbing with wool|A plastic comb charged negatively (−) by rubbing with hair}} is brought near sphere K without touching it. {if:o == 0|While the charged object is in place the spheres are separated, then the object is taken away.|First the charged object is taken away, then the spheres are separated.} Therefore,",
          "Bei einem Versuch stehen zwei gleiche, ungeladene Metallkugeln (K und L) auf isolierenden Ständern und berühren sich. {if:r|{if:mt == 0|Ein mit Seide positiv (+) geriebener Glasstab|Ein mit einem Papiertuch positiv (+) geriebener Glasstab}|{if:mt == 0|Ein mit Wolle negativ (−) geriebener Kunststoffstab|Ein an den Haaren negativ (−) geriebener Kunststoffkamm}} wird der Kugel K genähert, ohne sie zu berühren. {if:o == 0|Bei anwesendem geladenem Körper werden die Kugeln getrennt, danach wird der Körper entfernt.|Zuerst wird der geladene Körper entfernt, danach werden die Kugeln getrennt.} Damit gilt:",
        ),
        steps: {
          tr: [
            "Yüklü cisim yaklaşınca etkiyle yük ayrışır: K'de {if:r|negatif (−)|pozitif (+)}, L'de {if:r|pozitif (+)|negatif (−)} yük toplanır (I yargısı).",
            "{if:o == 0|Küreler cisim yerindeyken ayrıldığından yükler kürelerde kalır: K {if:r|negatif (−)|pozitif (+)}, L {if:r|pozitif (+)|negatif (−)} yüklüdür; yükleri eşit büyüklükte ve zıttır.|Cisim önce uzaklaştırılınca ayrışmış yükler birbirine geri döner (kürelere yük aktarılmadı, sistem yüksüzdü); küreler ayrıldığında ikisi de yüksüzdür.}",
            "{if:o == 0|Zıt yüklü küreler birbirini çeker.|Yüksüz küreler arasında elektriksel kuvvet yoktur.}",
          ],
          en: [
            "As the charged object approaches, induction separates the charge: K gets {if:r|negative (−)|positive (+)} charge, L gets {if:r|positive (+)|negative (−)} charge (statement I).",
            "{if:o == 0|Since the spheres are separated while the object is in place, the charges stay: K is {if:r|negative (−)|positive (+)}, L is {if:r|positive (+)|negative (−)}; their charges are equal in magnitude and opposite.|When the object is removed first, the separated charges return to each other (no charge was transferred, the system was neutral); after separation both spheres are uncharged.}",
            "{if:o == 0|Oppositely charged spheres attract each other.|There is no electric force between uncharged spheres.}",
          ],
          de: [
            "Nähert sich der geladene Körper, trennt Influenz die Ladung: K erhält {if:r|negative (−)|positive (+)}, L {if:r|positive (+)|negative (−)} Ladung (Aussage I).",
            "{if:o == 0|Da die Kugeln bei anwesendem Körper getrennt werden, bleiben die Ladungen: K ist {if:r|negativ (−)|positiv (+)}, L {if:r|positiv (+)|negativ (−)}; ihre Ladungen sind betragsgleich und entgegengesetzt.|Wird der Körper zuerst entfernt, fließen die getrennten Ladungen zurück (es wurde keine Ladung übertragen, das System war neutral); nach dem Trennen sind beide Kugeln ungeladen.}",
            "{if:o == 0|Entgegengesetzt geladene Kugeln ziehen sich an.|Zwischen ungeladenen Kugeln wirkt keine elektrische Kraft.}",
          ],
        },
      },
    ],
  });

  // ---------- 4) Üç yük çiftinde Coulomb kuvveti sıralaması (yanılgılı) ----------
  // F = k·|q₁·q₂| / r²
  add({
    id: "fiz11-coulomb-yuk-ciftleri-kuvvet-siralama", grade: 11, level: 2,
    vars: {
      aK: { values: [-4, -3, -2, -1, 1, 2, 3, 4, 6] }, bK: { values: [-4, -3, -2, -1, 1, 2, 3, 4, 6] },
      aL: { values: [-4, -3, -2, -1, 1, 2, 3, 4, 6] }, bL: { values: [-4, -3, -2, -1, 1, 2, 3, 4, 6] },
      aM: { values: [-4, -3, -2, -1, 1, 2, 3, 4, 6] }, bM: { values: [-4, -3, -2, -1, 1, 2, 3, 4, 6] },
      rK: { values: [1, 2, 3] }, rL: { values: [1, 2, 3] }, rM: { values: [1, 2, 3] },
    },
    where: ["rK != rL or rK != rM", "aK * bK < 0 or aL * bL < 0 or aM * bM < 0"],
    items: { K: "abs(aK * bK) / (rK * rK)", L: "abs(aL * bL) / (rL * rL)", M: "abs(aM * bM) / (rM * rM)" },
    // yanılgılar: uzaklığın karesini almamak; çekme kuvvetini işaretiyle (negatif, "küçük") almak
    lures: [{ K: "abs(aK * bK) / rK", L: "abs(aL * bL) / rL", M: "abs(aM * bM) / rM" },
            { K: "aK * bK / (rK * rK)", L: "aL * bL / (rL * rL)", M: "aM * bM / (rM * rM)" }],
    symbol: "F",
    text: T(
      "K, L ve M yük çiftlerinin her birinde iki noktasal yük bulunmaktadır. K çiftinde " + sgq("aK") + " ve " + sgq("bK") + " yükleri arasındaki uzaklık {if:rK == 1||{rK}}d; L çiftinde " + sgq("aL") + " ve " + sgq("bL") + " yükleri arasındaki uzaklık {if:rL == 1||{rL}}d; M çiftinde " + sgq("aM") + " ve " + sgq("bM") + " yükleri arasındaki uzaklık {if:rM == 1||{rM}}d'dir. Her çiftteki yüklerin birbirine uyguladığı elektriksel kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (Çiftler birbirinden çok uzaktadır.)",
      "Each of the pairs K, L and M contains two point charges. In pair K the charges " + sgq("aK") + " and " + sgq("bK") + " are {if:rK == 1||{rK}}d apart; in pair L the charges " + sgq("aL") + " and " + sgq("bL") + " are {if:rL == 1||{rL}}d apart; in pair M the charges " + sgq("aM") + " and " + sgq("bM") + " are {if:rM == 1||{rM}}d apart. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the electric forces between the charges of each pair related? (The pairs are very far from each other.)",
      "Jedes der Paare K, L und M besteht aus zwei Punktladungen. Im Paar K sind die Ladungen " + sgq("aK") + " und " + sgq("bK") + " {if:rK == 1||{rK}}d voneinander entfernt, im Paar L die Ladungen " + sgq("aL") + " und " + sgq("bL") + " {if:rL == 1||{rL}}d, im Paar M die Ladungen " + sgq("aM") + " und " + sgq("bM") + " {if:rM == 1||{rM}}d. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der elektrischen Kräfte innerhalb der Paare? (Die Paare sind sehr weit voneinander entfernt.)",
    ),
    // Kurgular: yük çiftleri (özgün), dokundurulup ayrılan özdeş küre çiftleri, birimleri karışık çiftler (nC/μC, mm/cm), yük ve uzaklık değişiminden sonra, doğru üzerinde üç yük
    scenarios: [
      {},
      {
        vars: {
          aK: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] }, bK: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] },
          aL: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] }, bL: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] },
          aM: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] }, bM: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] },
          rK: { values: [1, 2, 3] }, rL: { values: [1, 2, 3] }, rM: { values: [1, 2, 3] },
        },
        where: ["rK != rL or rK != rM", "aK + bK != 0 or aL + bL != 0 or aM + bM != 0", "aK * bK < 0 or aL * bL < 0 or aM * bM < 0"],
        items: { K: "(aK + bK) ^ 2 / (4 * rK * rK)", L: "(aL + bL) ^ 2 / (4 * rL * rL)", M: "(aM + bM) ^ 2 / (4 * rM * rM)" },
        // yanılgılar: dokundurmayı hesaba katmamak (ilk yüklerin çarpımı) · yüklerin büyüklüklerinin ortalamasını almak · uzaklığın karesini almamak
        lures: [{ K: "abs(aK * bK) / (rK * rK)", L: "abs(aL * bL) / (rL * rL)", M: "abs(aM * bM) / (rM * rM)" },
          { K: "(abs(aK) + abs(bK)) ^ 2 / (4 * rK * rK)", L: "(abs(aL) + abs(bL)) ^ 2 / (4 * rL * rL)", M: "(abs(aM) + abs(bM)) ^ 2 / (4 * rM * rM)" },
          { K: "(aK + bK) ^ 2 / (4 * rK)", L: "(aL + bL) ^ 2 / (4 * rL)", M: "(aM + bM) ^ 2 / (4 * rM)" }],
        symbol: "F",
        text: T(
          "K, L ve M çiftlerinin her birinde, yalıtkan ayaklı özdeş iki iletken küre vardır. Kürelerin yükleri K çiftinde " + sgq("aK") + " ve " + sgq("bK") + ", L çiftinde " + sgq("aL") + " ve " + sgq("bL") + ", M çiftinde " + sgq("aM") + " ve " + sgq("bM") + "'dir. Her çiftte küreler önce birbirine dokundurulup ayrılıyor, sonra merkezleri arasındaki uzaklık K çiftinde {if:rK == 1||{rK}}d, L çiftinde {if:rL == 1||{rL}}d, M çiftinde {if:rM == 1||{rM}}d olacak biçimde yerleştiriliyor. Son durumda her çiftteki kürelerin birbirine uyguladığı elektriksel kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (Çiftler birbirinden çok uzaktadır.)",
          "Each of the pairs K, L and M consists of two identical conducting spheres on insulating stands. The charges of the spheres are " + sgq("aK") + " and " + sgq("bK") + " in pair K, " + sgq("aL") + " and " + sgq("bL") + " in pair L, " + sgq("aM") + " and " + sgq("bM") + " in pair M. In each pair the spheres are first touched together and separated, then placed so that their centres are {if:rK == 1||{rK}}d apart in pair K, {if:rL == 1||{rL}}d in pair L and {if:rM == 1||{rM}}d in pair M. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the electric forces between the spheres of each pair related in the final state? (The pairs are very far from each other.)",
          "Jedes der Paare K, L und M besteht aus zwei gleichen leitenden Kugeln auf isolierenden Ständern. Die Ladungen der Kugeln sind im Paar K " + sgq("aK") + " und " + sgq("bK") + ", im Paar L " + sgq("aL") + " und " + sgq("bL") + ", im Paar M " + sgq("aM") + " und " + sgq("bM") + ". In jedem Paar werden die Kugeln zuerst in Kontakt gebracht und getrennt, dann so aufgestellt, dass ihre Mittelpunkte im Paar K {if:rK == 1||{rK}}d, im Paar L {if:rL == 1||{rL}}d und im Paar M {if:rM == 1||{rM}}d voneinander entfernt sind. Wie verhalten sich im Endzustand die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der elektrischen Kräfte innerhalb der Paare? (Die Paare sind sehr weit voneinander entfernt.)",
        ),
        steps: {
          tr: ["Özdeş iletken küreler dokununca toplam yükü eşit paylaşır: her birinde q' = (a + b) / 2. Dokunmadan önceki yüklerin çarpımı artık geçerli değildir.", "K: q' = ({aK} + ({bK})) / 2 = {=(aK+bK)/2:2}, L: q' = {=(aL+bL)/2:2}, M: q' = {=(aM+bM)/2:2}. Ayrıldıktan sonra her çiftte iki küre de q' yüklüdür; F = k·q'² / r².", "F<sub>K</sub> ∝ {=(aK+bK)^2/(4*rK*rK):3}, F<sub>L</sub> ∝ {=(aL+bL)^2/(4*rL*rL):3}, F<sub>M</sub> ∝ {=(aM+bM)^2/(4*rM*rM):3} (k·(μC)²/d² biriminde). Toplam yükü sıfır olan çiftte kuvvet de sıfırdır."],
          en: ["Identical conducting spheres that touch share the total charge equally: each gets q' = (a + b) / 2. The product of the original charges no longer applies.", "K: q' = ({aK} + ({bK})) / 2 = {=(aK+bK)/2:2}, L: q' = {=(aL+bL)/2:2}, M: q' = {=(aM+bM)/2:2}. After separation both spheres of a pair carry q'; F = k·q'² / r².", "F<sub>K</sub> ∝ {=(aK+bK)^2/(4*rK*rK):3}, F<sub>L</sub> ∝ {=(aL+bL)^2/(4*rL*rL):3}, F<sub>M</sub> ∝ {=(aM+bM)^2/(4*rM*rM):3} (in units of k·(μC)²/d²). A pair with zero total charge has zero force."],
          de: ["Sich berührende gleiche leitende Kugeln teilen die Gesamtladung gleichmäßig: jede erhält q' = (a + b) / 2. Das Produkt der ursprünglichen Ladungen gilt nicht mehr.", "K: q' = ({aK} + ({bK})) / 2 = {=(aK+bK)/2:2}, L: q' = {=(aL+bL)/2:2}, M: q' = {=(aM+bM)/2:2}. Nach dem Trennen tragen beide Kugeln eines Paares q'; F = k·q'² / r².", "F<sub>K</sub> ∝ {=(aK+bK)^2/(4*rK*rK):3}, F<sub>L</sub> ∝ {=(aL+bL)^2/(4*rL*rL):3}, F<sub>M</sub> ∝ {=(aM+bM)^2/(4*rM*rM):3} (in Einheiten von k·(μC)²/d²). Ein Paar mit der Gesamtladung null hat die Kraft null."],
        },
      },
      {
        vars: {
          aK: { values: [1, 2, 3, 4, 5, 6] }, bK: { values: [1, 2, 3, 4, 5, 6] }, uaK: { values: [0, 1] }, ubK: { values: [0, 1] }, urK: { values: [0, 1] }, rK: { values: [1, 2, 3, 4, 5] },
          aL: { values: [1, 2, 3, 4, 5, 6] }, bL: { values: [1, 2, 3, 4, 5, 6] }, uaL: { values: [0, 1] }, ubL: { values: [0, 1] }, urL: { values: [0, 1] }, rL: { values: [1, 2, 3, 4, 5] },
          aM: { values: [1, 2, 3, 4, 5, 6] }, bM: { values: [1, 2, 3, 4, 5, 6] }, uaM: { values: [0, 1] }, ubM: { values: [0, 1] }, urM: { values: [0, 1] }, rM: { values: [1, 2, 3, 4, 5] },
        },
        where: ["not (uaK == uaL and ubK == ubL and urK == urL and uaK == uaM and ubK == ubM and urK == urM)", "uaK + ubK + urK != uaL + ubL + urL or uaK + ubK + urK != uaM + ubM + urM"],
        items: { K: "aK * bK * 10 ^ (3 * (uaK + ubK) - 2 * urK) / (rK * rK)", L: "aL * bL * 10 ^ (3 * (uaL + ubL) - 2 * urL) / (rL * rL)", M: "aM * bM * 10 ^ (3 * (uaM + ubM) - 2 * urM) / (rM * rM)" },
        // yanılgılar: birimleri hiç dönüştürmemek · yalnız yük birimlerini dönüştürmek · yalnız uzaklık birimlerini dönüştürmek
        lures: [{ K: "aK * bK / (rK * rK)", L: "aL * bL / (rL * rL)", M: "aM * bM / (rM * rM)" },
          { K: "aK * bK * 10 ^ (3 * (uaK + ubK)) / (rK * rK)", L: "aL * bL * 10 ^ (3 * (uaL + ubL)) / (rL * rL)", M: "aM * bM * 10 ^ (3 * (uaM + ubM)) / (rM * rM)" },
          { K: "aK * bK / (rK * rK * 10 ^ (2 * urK))", L: "aL * bL / (rL * rL * 10 ^ (2 * urL))", M: "aM * bM / (rM * rM * 10 ^ (2 * urM))" }],
        symbol: "F",
        text: T(
          "K, L ve M çiftlerinin her birinde iki noktasal yüklü cisim bulunmaktadır. K çiftinde {aK} {if:uaK == 0|nC|μC} ve {bK} {if:ubK == 0|nC|μC} yüklü iki küçük küre birbirinden {rK} {if:urK == 0|mm|cm}; L çiftinde {aL} {if:uaL == 0|nC|μC} ve {bL} {if:ubL == 0|nC|μC} yüklü iki küçük küre birbirinden {rL} {if:urL == 0|mm|cm}; M çiftinde {aM} {if:uaM == 0|nC|μC} ve {bM} {if:ubM == 0|nC|μC} yüklü iki küçük küre birbirinden {rM} {if:urM == 0|mm|cm} uzaklıktadır. Her çiftteki yüklerin birbirine uyguladığı elektriksel kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir? (Yükler aynı işaretlidir; çiftler birbirinden çok uzaktadır.)",
          "Each of the pairs K, L and M contains two charged point-like bodies. In pair K two small spheres carrying {aK} {if:uaK == 0|nC|μC} and {bK} {if:ubK == 0|nC|μC} are {rK} {if:urK == 0|mm|cm} apart; in pair L two small spheres carrying {aL} {if:uaL == 0|nC|μC} and {bL} {if:ubL == 0|nC|μC} are {rL} {if:urL == 0|mm|cm} apart; in pair M two small spheres carrying {aM} {if:uaM == 0|nC|μC} and {bM} {if:ubM == 0|nC|μC} are {rM} {if:urM == 0|mm|cm} apart. How are the magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> of the electric forces between the charges of each pair related? (The charges in a pair have the same sign; the pairs are very far from each other.)",
          "Jedes der Paare K, L und M besteht aus zwei geladenen punktförmigen Körpern. Im Paar K sind zwei kleine Kugeln mit {aK} {if:uaK == 0|nC|μC} und {bK} {if:ubK == 0|nC|μC} {rK} {if:urK == 0|mm|cm} voneinander entfernt; im Paar L zwei kleine Kugeln mit {aL} {if:uaL == 0|nC|μC} und {bL} {if:ubL == 0|nC|μC} {rL} {if:urL == 0|mm|cm}; im Paar M zwei kleine Kugeln mit {aM} {if:uaM == 0|nC|μC} und {bM} {if:ubM == 0|nC|μC} {rM} {if:urM == 0|mm|cm}. Wie verhalten sich die Beträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> der elektrischen Kräfte innerhalb der Paare? (Die Ladungen eines Paares sind gleichnamig; die Paare sind sehr weit voneinander entfernt.)",
        ),
        steps: {
          tr: ["Önce birimler SI'ye çevrilir: 1 nC = 10<sup>−9</sup> C, 1 μC = 10<sup>−6</sup> C; 1 mm = 10<sup>−3</sup> m, 1 cm = 10<sup>−2</sup> m. Sonra F = k·q<sub>1</sub>·q<sub>2</sub> / r² her çift için hesaplanır.", "K: q<sub>1</sub>q<sub>2</sub> = {aK}·{bK} · 10<sup>{=-18+3*(uaK+ubK)}</sup> C², r<sup>2</sup> = {rK}² · 10<sup>{=-6+2*urK}</sup> m² → F<sub>K</sub> = k · {=aK*bK/(rK*rK):3} · 10<sup>{=3*(uaK+ubK)-2*urK-12}</sup> N.", "L ve M için aynı işlem yapılır: F<sub>L</sub> ∝ {=aL*bL*10^(3*(uaL+ubL)-2*urL)/(rL*rL):3}, F<sub>M</sub> ∝ {=aM*bM*10^(3*(uaM+ubM)-2*urM)/(rM*rM):3}, F<sub>K</sub> ∝ {=aK*bK*10^(3*(uaK+ubK)-2*urK)/(rK*rK):3} (ortak 9·10<sup>−18</sup>·10<sup>−6</sup> çarpanı atılmış göreli değerler). (Sık hata: birimleri dönüştürmeden yalnız sayılara bakmak.)"],
          en: ["First convert to SI: 1 nC = 10<sup>−9</sup> C, 1 μC = 10<sup>−6</sup> C; 1 mm = 10<sup>−3</sup> m, 1 cm = 10<sup>−2</sup> m. Then compute F = k·q<sub>1</sub>·q<sub>2</sub> / r² for each pair.", "K: q<sub>1</sub>q<sub>2</sub> = {aK}·{bK} · 10<sup>{=-18+3*(uaK+ubK)}</sup> C², r<sup>2</sup> = {rK}² · 10<sup>{=-6+2*urK}</sup> m² → F<sub>K</sub> = k · {=aK*bK/(rK*rK):3} · 10<sup>{=3*(uaK+ubK)-2*urK-12}</sup> N.", "The same for L and M: relative values F<sub>L</sub> ∝ {=aL*bL*10^(3*(uaL+ubL)-2*urL)/(rL*rL):3}, F<sub>M</sub> ∝ {=aM*bM*10^(3*(uaM+ubM)-2*urM)/(rM*rM):3}, F<sub>K</sub> ∝ {=aK*bK*10^(3*(uaK+ubK)-2*urK)/(rK*rK):3} (common factor dropped). (Common mistake: comparing only the numbers without converting units.)"],
          de: ["Zuerst in SI umrechnen: 1 nC = 10<sup>−9</sup> C, 1 μC = 10<sup>−6</sup> C; 1 mm = 10<sup>−3</sup> m, 1 cm = 10<sup>−2</sup> m. Dann F = k·q<sub>1</sub>·q<sub>2</sub> / r² für jedes Paar berechnen.", "K: q<sub>1</sub>q<sub>2</sub> = {aK}·{bK} · 10<sup>{=-18+3*(uaK+ubK)}</sup> C², r<sup>2</sup> = {rK}² · 10<sup>{=-6+2*urK}</sup> m² → F<sub>K</sub> = k · {=aK*bK/(rK*rK):3} · 10<sup>{=3*(uaK+ubK)-2*urK-12}</sup> N.", "Ebenso für L und M: relative Werte F<sub>L</sub> ∝ {=aL*bL*10^(3*(uaL+ubL)-2*urL)/(rL*rL):3}, F<sub>M</sub> ∝ {=aM*bM*10^(3*(uaM+ubM)-2*urM)/(rM*rM):3}, F<sub>K</sub> ∝ {=aK*bK*10^(3*(uaK+ubK)-2*urK)/(rK*rK):3} (gemeinsamer Faktor weggelassen). (Häufiger Fehler: nur die Zahlen vergleichen, ohne Einheiten umzurechnen.)"],
        },
      },
      {
        vars: {
          mAK: { values: [1, 2, 3] }, mBK: { values: [1, 2, 3] }, rrK: { values: [1, 2, 3] }, rdK: { values: [0, 1] },
          mAL: { values: [1, 2, 3] }, mBL: { values: [1, 2, 3] }, rrL: { values: [1, 2, 3] }, rdL: { values: [0, 1] },
          mAM: { values: [1, 2, 3] }, mBM: { values: [1, 2, 3] }, rrM: { values: [1, 2, 3] }, rdM: { values: [0, 1] },
        },
        where: ["not (mAK * mBK * if(rdK == 0, 1, rrK * rrK) / if(rdK == 0, rrK * rrK, 1) == mAL * mBL * if(rdL == 0, 1, rrL * rrL) / if(rdL == 0, rrL * rrL, 1) and mAL * mBL * if(rdL == 0, 1, rrL * rrL) / if(rdL == 0, rrL * rrL, 1) == mAM * mBM * if(rdM == 0, 1, rrM * rrM) / if(rdM == 0, rrM * rrM, 1))"],
        items: { K: "mAK * mBK * if(rdK == 0, 1 / (rrK * rrK), rrK * rrK)", L: "mAL * mBL * if(rdL == 0, 1 / (rrL * rrL), rrL * rrL)", M: "mAM * mBM * if(rdM == 0, 1 / (rrM * rrM), rrM * rrM)" },
        // yanılgılar: uzaklığın etkisini kare almadan katmak · yükleri çarpmak yerine toplamak
        lures: [{ K: "mAK * mBK * if(rdK == 0, 1 / rrK, rrK)", L: "mAL * mBL * if(rdL == 0, 1 / rrL, rrL)", M: "mAM * mBM * if(rdM == 0, 1 / rrM, rrM)" },
          { K: "(mAK + mBK) * if(rdK == 0, 1 / (rrK * rrK), rrK * rrK)", L: "(mAL + mBL) * if(rdL == 0, 1 / (rrL * rrL), rrL * rrL)", M: "(mAM + mBM) * if(rdM == 0, 1 / (rrM * rrM), rrM * rrM)" }],
        symbol: "F",
        text: T(
          "K, L ve M çiftlerinin her birinde, aynı işaretli iki noktasal yük arasında başlangıçta aynı büyüklükte bir elektriksel kuvvet vardır. Sonra K çiftinde {if:mAK == 1|birinci yük değişmiyor|birinci yük {mAK} katına çıkarılıyor}, {if:mBK == 1|ikinci yük değişmiyor|ikinci yük {mBK} katına çıkarılıyor} ve {if:rrK == 1|uzaklık değişmiyor|{if:rdK == 0|uzaklık {rrK} katına çıkarılıyor|uzaklık {rrK} kat küçültülüyor}}; L çiftinde {if:mAL == 1|birinci yük değişmiyor|birinci yük {mAL} katına çıkarılıyor}, {if:mBL == 1|ikinci yük değişmiyor|ikinci yük {mBL} katına çıkarılıyor} ve {if:rrL == 1|uzaklık değişmiyor|{if:rdL == 0|uzaklık {rrL} katına çıkarılıyor|uzaklık {rrL} kat küçültülüyor}}; M çiftinde {if:mAM == 1|birinci yük değişmiyor|birinci yük {mAM} katına çıkarılıyor}, {if:mBM == 1|ikinci yük değişmiyor|ikinci yük {mBM} katına çıkarılıyor} ve {if:rrM == 1|uzaklık değişmiyor|{if:rdM == 0|uzaklık {rrM} katına çıkarılıyor|uzaklık {rrM} kat küçültülüyor}}. Son durumda kuvvetlerin büyüklükleri F<sub>K</sub>, F<sub>L</sub> ve F<sub>M</sub> arasındaki ilişki nedir?",
          "In each of the pairs K, L and M two point charges of the same sign initially exert electric forces of the same magnitude on each other. Then in pair K {if:mAK == 1|the first charge is unchanged|the first charge is made {mAK} times as large}, {if:mBK == 1|the second charge is unchanged|the second charge is made {mBK} times as large} and {if:rrK == 1|the distance is unchanged|{if:rdK == 0|the distance is made {rrK} times as large|the distance is made {rrK} times smaller}}; in pair L {if:mAL == 1|the first charge is unchanged|the first charge is made {mAL} times as large}, {if:mBL == 1|the second charge is unchanged|the second charge is made {mBL} times as large} and {if:rrL == 1|the distance is unchanged|{if:rdL == 0|the distance is made {rrL} times as large|the distance is made {rrL} times smaller}}; in pair M {if:mAM == 1|the first charge is unchanged|the first charge is made {mAM} times as large}, {if:mBM == 1|the second charge is unchanged|the second charge is made {mBM} times as large} and {if:rrM == 1|the distance is unchanged|{if:rdM == 0|the distance is made {rrM} times as large|the distance is made {rrM} times smaller}}. How are the final force magnitudes F<sub>K</sub>, F<sub>L</sub> and F<sub>M</sub> related?",
          "In jedem der Paare K, L und M üben zwei gleichnamige Punktladungen zunächst Kräfte gleichen Betrags aufeinander aus. Dann wird im Paar K {if:mAK == 1|die erste Ladung nicht verändert|die erste Ladung auf das {mAK}-Fache erhöht}, {if:mBK == 1|die zweite Ladung nicht verändert|die zweite Ladung auf das {mBK}-Fache erhöht} und {if:rrK == 1|der Abstand nicht verändert|{if:rdK == 0|der Abstand auf das {rrK}-Fache vergrößert|der Abstand auf den {rrK}-ten Teil verkleinert}}; im Paar L {if:mAL == 1|die erste Ladung nicht verändert|die erste Ladung auf das {mAL}-Fache erhöht}, {if:mBL == 1|die zweite Ladung nicht verändert|die zweite Ladung auf das {mBL}-Fache erhöht} und {if:rrL == 1|der Abstand nicht verändert|{if:rdL == 0|der Abstand auf das {rrL}-Fache vergrößert|der Abstand auf den {rrL}-ten Teil verkleinert}}; im Paar M {if:mAM == 1|die erste Ladung nicht verändert|die erste Ladung auf das {mAM}-Fache erhöht}, {if:mBM == 1|die zweite Ladung nicht verändert|die zweite Ladung auf das {mBM}-Fache erhöht} und {if:rrM == 1|der Abstand nicht verändert|{if:rdM == 0|der Abstand auf das {rrM}-Fache vergrößert|der Abstand auf den {rrM}-ten Teil verkleinert}}. Wie verhalten sich die Kraftbeträge F<sub>K</sub>, F<sub>L</sub> und F<sub>M</sub> im Endzustand?",
        ),
        steps: {
          tr: ["Coulomb: F ∝ q<sub>1</sub>·q<sub>2</sub> / r². Başlangıçta kuvvetler eşit olduğundan son kuvvetlerin oranı yalnız değişim çarpanlarından bulunur: F'/F = (q<sub>1</sub> çarpanı)·(q<sub>2</sub> çarpanı) / (uzaklık çarpanı)².", "K: {mAK}·{mBK} {if:rdK == 0|/ {rrK}²|· {rrK}²} = {=mAK*mBK*if(rdK == 0, 1/(rrK*rrK), rrK*rrK):3}; L: {=mAL*mBL*if(rdL == 0, 1/(rrL*rrL), rrL*rrL):3}; M: {=mAM*mBM*if(rdM == 0, 1/(rrM*rrM), rrM*rrM):3} (başlangıç kuvvetinin katı).", "Sıralama bu çarpanlara göre yapılır. (Sık hata: uzaklığın etkisini kare almadan katmak; yükleri çarpmak yerine toplamak; uzaklık küçülünce kuvveti azaltmak.)"],
          en: ["Coulomb: F ∝ q<sub>1</sub>·q<sub>2</sub> / r². Since the forces were equal at the start, the final forces compare through the change factors only: F'/F = (factor of q<sub>1</sub>)·(factor of q<sub>2</sub>) / (factor of distance)².", "K: {mAK}·{mBK} {if:rdK == 0|/ {rrK}²|· {rrK}²} = {=mAK*mBK*if(rdK == 0, 1/(rrK*rrK), rrK*rrK):3}; L: {=mAL*mBL*if(rdL == 0, 1/(rrL*rrL), rrL*rrL):3}; M: {=mAM*mBM*if(rdM == 0, 1/(rrM*rrM), rrM*rrM):3} (multiples of the initial force).", "The order follows these factors. (Common mistakes: not squaring the effect of distance; adding instead of multiplying the charge factors; decreasing the force when the distance decreases.)"],
          de: ["Coulomb: F ∝ q<sub>1</sub>·q<sub>2</sub> / r². Da die Kräfte anfangs gleich waren, ergibt sich der Vergleich allein aus den Änderungsfaktoren: F'/F = (Faktor von q<sub>1</sub>)·(Faktor von q<sub>2</sub>) / (Faktor des Abstands)².", "K: {mAK}·{mBK} {if:rdK == 0|/ {rrK}²|· {rrK}²} = {=mAK*mBK*if(rdK == 0, 1/(rrK*rrK), rrK*rrK):3}; L: {=mAL*mBL*if(rdL == 0, 1/(rrL*rrL), rrL*rrL):3}; M: {=mAM*mBM*if(rdM == 0, 1/(rrM*rrM), rrM*rrM):3} (Vielfache der Anfangskraft).", "Die Reihenfolge ergibt sich aus diesen Faktoren. (Häufige Fehler: den Abstandseinfluss nicht quadrieren; die Ladungsfaktoren addieren statt multiplizieren; bei kleinerem Abstand die Kraft verkleinern.)"],
        },
      },
      {
        vars: {
          qa: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] }, qb: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] }, qc: { values: [-6, -4, -3, -2, -1, 1, 2, 3, 4, 6] },
          a: { values: [1, 2, 3] }, b: { values: [1, 2, 3] },
        },
        where: ["a != b", "abs(qa) != abs(qb) or abs(qb) != abs(qc)"],
        items: { KL: "abs(qa * qb) / (a * a)", LM: "abs(qb * qc) / (b * b)", KM: "abs(qa * qc) / ((a + b) * (a + b))" },
        // yanılgılar: uzaklığın karesini almamak · çekme kuvvetini işaretiyle (negatif) almak
        lures: [{ KL: "abs(qa * qb) / a", LM: "abs(qb * qc) / b", KM: "abs(qa * qc) / (a + b)" },
          { KL: "qa * qb / (a * a)", LM: "qb * qc / (b * b)", KM: "qa * qc / ((a + b) * (a + b))" }],
        symbol: "F",
        text: T(
          "Bir doğru üzerinde sırasıyla K, L ve M noktasal yükleri bulunmaktadır: q<sub>K</sub> = " + sgq("qa") + ", q<sub>L</sub> = " + sgq("qb") + ", q<sub>M</sub> = " + sgq("qc") + ". K ile L arası {if:a == 1||{a}}d, L ile M arası {if:b == 1||{b}}d'dir. Yük çiftlerinin birbirine uyguladığı elektriksel kuvvetlerin büyüklükleri F<sub>KL</sub>, F<sub>LM</sub> ve F<sub>KM</sub> arasındaki ilişki nedir? (Her çiftin kuvveti, öbür yük yokmuş gibi hesaplanacaktır.)",
          "Point charges K, L and M lie in this order on a straight line: q<sub>K</sub> = " + sgq("qa") + ", q<sub>L</sub> = " + sgq("qb") + ", q<sub>M</sub> = " + sgq("qc") + ". K and L are {if:a == 1||{a}}d apart, L and M are {if:b == 1||{b}}d apart. How are the magnitudes F<sub>KL</sub>, F<sub>LM</sub> and F<sub>KM</sub> of the electric forces that the pairs of charges exert on each other related? (Each pair's force is to be calculated as if the third charge were absent.)",
          "Auf einer Geraden liegen in dieser Reihenfolge die Punktladungen K, L und M: q<sub>K</sub> = " + sgq("qa") + ", q<sub>L</sub> = " + sgq("qb") + ", q<sub>M</sub> = " + sgq("qc") + ". K und L sind {if:a == 1||{a}}d, L und M {if:b == 1||{b}}d voneinander entfernt. Wie verhalten sich die Beträge F<sub>KL</sub>, F<sub>LM</sub> und F<sub>KM</sub> der elektrischen Kräfte, die je zwei Ladungen aufeinander ausüben? (Die Kraft jedes Paares wird so berechnet, als gäbe es die dritte Ladung nicht.)",
        ),
        figure: (v, f) => {
          const s = f.svg(380, 120), u = 40, x0 = 40, y = 54, xl = x0 + v.a * u, xm = xl + v.b * u, R = 12, tag = (q) => (q > 0 ? "+" : "−") + Math.abs(q) + "q";
          s.add(f.line(x0 + R, y, xl - R, y, "thin"), f.line(xl + R, y, xm - R, y, "thin"), f.yuk(x0, y, v.qa, { r: R, size: 13 }), f.yuk(xl, y, v.qb, { r: R, size: 13 }), f.yuk(xm, y, v.qc, { r: R, size: 13 }),
            f.text(x0, y - 28, "K: " + tag(v.qa), { cls: "b" }), f.text(xl, Math.min(v.a, v.b) === 1 ? y - 44 : y - 28, "L: " + tag(v.qb), { cls: "b" }), f.text(xm, y - 28, "M: " + tag(v.qc), { cls: "b" }),
            f.dimH(x0, xl, y + 32, v.a + "d", true), f.dimH(xl, xm, y + 32, v.b + "d", true));
          return s;
        },
        steps: {
          tr: ["Her çiftin kuvveti ayrı hesaplanır: F = k·|q<sub>1</sub>·q<sub>2</sub>| / r². K–L uzaklığı {a}d, L–M uzaklığı {b}d, K–M uzaklığı {=a+b}d'dir (uzaklıklar toplanır).", "F<sub>KL</sub> ∝ {=abs(qa*qb)} / {a}² = {=abs(qa*qb)/(a*a):3}; F<sub>LM</sub> ∝ {=abs(qb*qc)} / {b}² = {=abs(qb*qc)/(b*b):3}; F<sub>KM</sub> ∝ {=abs(qa*qc)} / {=a+b}² = {=abs(qa*qc)/((a+b)*(a+b)):3} (k·q²/d² biriminde).", "Büyüklükler karşılaştırılır; işaret yalnız itme/çekme yönünü belirler. (Sık hata: uzaklığın karesini almamak; çekme kuvvetini negatif sayıp küçük saymak; K–M uzaklığını yanlış almak.)"],
          en: ["The force of each pair is calculated separately: F = k·|q<sub>1</sub>·q<sub>2</sub>| / r². K–L is {a}d, L–M is {b}d, so K–M is {=a+b}d (distances add).", "F<sub>KL</sub> ∝ {=abs(qa*qb)} / {a}² = {=abs(qa*qb)/(a*a):3}; F<sub>LM</sub> ∝ {=abs(qb*qc)} / {b}² = {=abs(qb*qc)/(b*b):3}; F<sub>KM</sub> ∝ {=abs(qa*qc)} / {=a+b}² = {=abs(qa*qc)/((a+b)*(a+b)):3} (in units of k·q²/d²).", "The magnitudes are compared; the sign only gives attraction or repulsion. (Common mistakes: not squaring the distance; counting an attraction as a negative, smaller value; taking the wrong K–M distance.)"],
          de: ["Die Kraft jedes Paares wird einzeln berechnet: F = k·|q<sub>1</sub>·q<sub>2</sub>| / r². K–L sind {a}d, L–M {b}d, also K–M {=a+b}d (Abstände addieren sich).", "F<sub>KL</sub> ∝ {=abs(qa*qb)} / {a}² = {=abs(qa*qb)/(a*a):3}; F<sub>LM</sub> ∝ {=abs(qb*qc)} / {b}² = {=abs(qb*qc)/(b*b):3}; F<sub>KM</sub> ∝ {=abs(qa*qc)} / {=a+b}² = {=abs(qa*qc)/((a+b)*(a+b)):3} (in Einheiten von k·q²/d²).", "Die Beträge werden verglichen; das Vorzeichen gibt nur Anziehung oder Abstoßung an. (Häufige Fehler: den Abstand nicht quadrieren; eine Anziehung als negativen, kleineren Wert zählen; den falschen K–M-Abstand nehmen.)"],
        },
      },
    ],
  });

  // ---------- 5) Yazılı: burulma terazisi veri tablosundan Coulomb yasası (MEB yazılı biçimi, zor) ----------
  QB.add({
    id: "yazili-coulomb-burulma-terazisi-tablo",
    subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    outcome: "FİZ.11.2.1",
    skills: ["veri", "hesap", "gerekce"],
    vars: {
      q: { min: 10, max: 100, step: 10 },              // nC
      r0: { values: [2, 3, 4, 5, 6, 8, 10] },          // cm
      kk: { values: [4, 5] },
      F0: "0.09 * q * q / (r0 * r0)",                  // mN
      F2: "F0 / 4", F3: "F0 / 9", Fk: "F0 / (kk * kk)",
    },
    where: [exact("F0", 2), "F3 >= 0.5", "F0 <= 500"],
    text: T(
      "Bir öğrenci, burulma terazisine benzer bir düzenekte, yükleri eşit iki küçük iletken küre arasındaki elektriksel kuvveti farklı uzaklıklarda ölçüyor. Kürelerin yükleri ölçümler boyunca değişmiyor. Ölçüm sonuçları tablodaki gibidir. Buna göre aşağıdaki soruları cevaplayınız. (k = 9·10<sup>9</sup> N·m²/C²)",
      "Using an apparatus similar to a torsion balance, a student measures the electric force between two small conducting spheres with equal charges at different distances. The charges do not change during the measurements. The results are given in the table. Answer the following questions. (k = 9·10<sup>9</sup> N·m²/C²)",
      "Mit einer Anordnung ähnlich einer Drehwaage misst eine Schülerin die elektrische Kraft zwischen zwei kleinen, gleich geladenen leitenden Kugeln bei verschiedenen Abständen. Die Ladungen ändern sich während der Messungen nicht. Die Ergebnisse stehen in der Tabelle. Beantworte die folgenden Fragen. (k = 9·10<sup>9</sup> N·m²/C²)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 80);
      s.add(f.table(20, 10, [100, 70, 70, 70], 28, [
        [f.t({ tr: "r (cm)", en: "r (cm)", de: "r (cm)" }), f.n(v.r0), f.n(2 * v.r0), f.n(3 * v.r0)],
        ["F (mN)", f.n(v.F0, 2), f.n(v.F2, 2), f.n(v.F3, 2)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "select", points: 1,
        text: T("Tablodaki verilere göre kuvvet (F) ile uzaklık (r) arasındaki ilişki hangisidir?", "According to the data, which relation holds between the force F and the distance r?", "Welche Beziehung zwischen der Kraft F und dem Abstand r folgt aus den Daten?"),
        options: ["F ∝ 1/r", "F ∝ 1/r²", "F ∝ r"],
        answer: "2",
        solution: T(
          "r 2 katına çıkınca F {F0:2} → {F2:2} (¼'üne), 3 katına çıkınca {F3:2} (1/9'una) iner: F·r² sabittir → F ∝ 1/r².",
          "When r doubles F goes {F0:2} → {F2:2} (to ¼); when r triples it goes to {F3:2} (to 1/9): F·r² is constant → F ∝ 1/r².",
          "Verdoppelt sich r, sinkt F von {F0:2} auf {F2:2} (auf ¼); bei dreifachem r auf {F3:2} (auf 1/9): F·r² ist konstant → F ∝ 1/r².",
        ),
      },
      {
        kind: "number", points: 2, unit: "mN", answer: "Fk", decimals: 2,
        text: T("Küreler arasındaki uzaklık {=kk*r0} cm yapılsaydı ölçülen kuvvet kaç mN olurdu?", "What force, in mN, would be measured at a distance of {=kk*r0} cm?", "Welche Kraft in mN würde man beim Abstand {=kk*r0} cm messen?"),
        solution: T("Uzaklık {kk} katına çıkınca kuvvet {=kk*kk} kat azalır: F = {F0:2} / {=kk*kk} = {Fk:2} mN", "Distance × {kk} → force ÷ {=kk*kk}: F = {F0:2} / {=kk*kk} = {Fk:2} mN", "Abstand × {kk} → Kraft ÷ {=kk*kk}: F = {F0:2} / {=kk*kk} = {Fk:2} mN"),
      },
      {
        kind: "number", points: 3, unit: "nC", answer: "q", decimals: 0,
        text: T("Kürelerin her birinin yükü kaç nC'dir?", "What is the charge on each sphere, in nC?", "Wie groß ist die Ladung jeder Kugel in nC?"),
        partial: [
          { points: 1, text: T("F = k·q² / r² bağıntısını yazar.", "Writes F = k·q² / r².", "Schreibt F = k·q² / r².") },
          { points: 1, text: T("Birimleri (mN → N, cm → m) doğru çevirir.", "Converts the units (mN → N, cm → m) correctly.", "Rechnet die Einheiten (mN → N, cm → m) richtig um.") },
        ],
        solution: T(
          "q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q}·10<sup>−9</sup> C = {q} nC",
          "q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q}·10<sup>−9</sup> C = {q} nC",
          "q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q}·10<sup>−9</sup> C = {q} nC",
        ),
      },
      {
        kind: "select", points: 1,
        text: T("Kürelerin ikisinin de yükü 2 katına, aralarındaki uzaklık da 2 katına çıkarılırsa kuvvet nasıl değişir?", "If both charges are doubled and the distance is also doubled, how does the force change?", "Wie ändert sich die Kraft, wenn beide Ladungen und auch der Abstand verdoppelt werden?"),
        change: { before: "F0", after: "0.09 * (2 * q) ^ 2 / ((2 * r0) ^ 2)" },
        solution: T("F = k·(2q)·(2q) / (2r)² = 4kq² / 4r² → değişmez.", "F = k·(2q)·(2q) / (2r)² = 4kq² / 4r² → it does not change.", "F = k·(2q)·(2q) / (2r)² = 4kq² / 4r² → sie ändert sich nicht."),
      },
      {
        kind: "text",
        text: T(
          "Tablodaki verilerden F ∝ 1/r² sonucuna nasıl ulaştığınızı açıklayınız. Tek bir ölçüm çiftiyle aynı sonuca güvenle varılabilir miydi?",
          "Explain how you reached F ∝ 1/r² from the data. Could you have reached the same conclusion reliably from a single pair of measurements?",
          "Erkläre, wie du aus den Daten auf F ∝ 1/r² geschlossen hast. Hätte ein einziges Messwertpaar für diesen Schluss sicher genügt?",
        ),
        model: T(
          "Her ölçümde F·r² çarpımı aynıdır: {F0:2} · {r0}² = {F2:2} · {=2*r0}² = {F3:2} · {=3*r0}² = {=F0*r0*r0:2}. Uzaklık 2 katına çıkınca kuvvet 4'te birine, 3 katına çıkınca 9'da birine iniyor; bu düzenli örüntüden F ∝ 1/r² genellemesi yapılır (tümevarım). Tek bir ölçüm çifti hem 1/r hem 1/r² ile açıklanmaya çalışılabilir ve ölçüm hatası içerebilir; genelleme için birden fazla, farklı uzaklıkta ölçüm gerekir.",
          "The product F·r² is the same in every measurement: {F0:2} · {r0}² = {F2:2} · {=2*r0}² = {F3:2} · {=3*r0}² = {=F0*r0*r0:2}. Doubling the distance gives a quarter of the force, tripling gives a ninth; from this regular pattern we generalise F ∝ 1/r² (induction). A single pair of measurements may contain errors and cannot rule out other relations; several measurements at different distances are needed to generalise.",
          "Das Produkt F·r² ist bei jeder Messung gleich: {F0:2} · {r0}² = {F2:2} · {=2*r0}² = {F3:2} · {=3*r0}² = {=F0*r0*r0:2}. Doppelter Abstand ergibt ein Viertel der Kraft, dreifacher ein Neuntel; aus diesem regelmäßigen Muster verallgemeinert man F ∝ 1/r² (Induktion). Ein einzelnes Messwertpaar kann fehlerhaft sein und andere Zusammenhänge nicht ausschließen; zum Verallgemeinern braucht man mehrere Messungen bei verschiedenen Abständen.",
        ),
        rubric: [
          { points: 1, text: T("F·r² çarpımının sabit kaldığını ya da 2 kat → ¼, 3 kat → 1/9 örüntüsünü gösterir.", "Shows that F·r² is constant or the pattern ×2 → ¼, ×3 → 1/9.", "Zeigt, dass F·r² konstant ist, oder das Muster ×2 → ¼, ×3 → 1/9.") },
          { points: 1, text: T("Sonucu F ∝ 1/r² olarak genelleştirir.", "Generalises the result as F ∝ 1/r².", "Verallgemeinert das Ergebnis zu F ∝ 1/r².") },
          { points: 1, text: T("Genelleme için birden çok ölçüm gerektiğini gerekçelendirir.", "Justifies that several measurements are needed to generalise.", "Begründet, dass zum Verallgemeinern mehrere Messungen nötig sind.") },
        ],
      },
    ],
    // Kurgular: uzaklık tablosu (özgün), yük tablosu (bir kürenin yükü değişir), elektronik terazi okuması, burulma terazisi açı skalası, hatalı ölçümü bulma
    scenarios: [
      {},
      {
        vars: {
          q1: { values: [10, 20, 30, 40, 50, 60] }, qb: { values: [10, 20, 30] }, r: { values: [3, 4, 5, 6, 8, 10] }, kk: { values: [4, 5] },
          F0: "0.09 * q1 * qb / (r * r)", F2: "2 * F0", F3: "3 * F0", Fk: "kk * F0",
        },
        where: [exact("F0", 2), "F0 >= 0.2", "F3 <= 500"],
        text: T(
          "Bir öğrenci, aralarındaki uzaklığı {r} cm'de sabit tutarak iki küçük iletken küre arasındaki elektriksel kuvveti ölçüyor. Birinci kürenin yükü hep aynıdır; ikinci kürenin yükü her ölçümde değiştirilir. Ölçüm sonuçları tablodaki gibidir. Buna göre aşağıdaki soruları cevaplayınız. (k = 9·10<sup>9</sup> N·m²/C²)",
          "A student measures the electric force between two small conducting spheres while keeping the distance between them fixed at {r} cm. The charge of the first sphere is always the same; the charge of the second sphere is changed for each measurement. The results are given in the table. Answer the following questions. (k = 9·10<sup>9</sup> N·m²/C²)",
          "Eine Schülerin misst die elektrische Kraft zwischen zwei kleinen leitenden Kugeln bei festem Abstand von {r} cm. Die Ladung der ersten Kugel bleibt gleich; die Ladung der zweiten wird bei jeder Messung geändert. Die Ergebnisse stehen in der Tabelle. Beantworte die folgenden Fragen. (k = 9·10<sup>9</sup> N·m²/C²)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 80);
          s.add(f.table(20, 10, [100, 70, 70, 70], 28, [
            ["q₂ (nC)", f.n(v.qb), f.n(2 * v.qb), f.n(3 * v.qb)],
            ["F (mN)", f.n(v.F0, 2), f.n(v.F2, 2), f.n(v.F3, 2)],
          ]));
          return s;
        },
        parts: [
          {
            kind: "select", points: 1,
            text: T("Tablodaki verilere göre kuvvet (F) ile ikinci kürenin yükü (q<sub>2</sub>) arasındaki ilişki hangisidir?", "According to the data, which relation holds between the force F and the charge q<sub>2</sub> of the second sphere?", "Welche Beziehung zwischen der Kraft F und der Ladung q<sub>2</sub> der zweiten Kugel folgt aus den Daten?"),
            options: ["F ∝ q₂", "F ∝ q₂²", "F ∝ 1/q₂"],
            answer: "1",
            solution: T("q<sub>2</sub> 2 katına çıkınca F {F0:2} → {F2:2} (2 katı), 3 katına çıkınca {F3:2} (3 katı) olur: F / q<sub>2</sub> sabittir → F ∝ q<sub>2</sub>.", "When q<sub>2</sub> doubles F goes {F0:2} → {F2:2} (twice); when it triples F is {F3:2} (three times): F / q<sub>2</sub> is constant → F ∝ q<sub>2</sub>.", "Verdoppelt sich q<sub>2</sub>, steigt F von {F0:2} auf {F2:2} (das Doppelte); bei dreifachem q<sub>2</sub> ist F = {F3:2} (das Dreifache): F / q<sub>2</sub> ist konstant → F ∝ q<sub>2</sub>."),
          },
          {
            kind: "number", points: 2, unit: "mN", answer: "Fk", decimals: 2,
            text: T("İkinci kürenin yükü {=kk*qb} nC yapılsaydı ölçülen kuvvet kaç mN olurdu?", "What force, in mN, would be measured if the charge of the second sphere were {=kk*qb} nC?", "Welche Kraft in mN würde man messen, wenn die Ladung der zweiten Kugel {=kk*qb} nC betrüge?"),
            solution: T("Yük {kk} katına çıkınca kuvvet de {kk} katına çıkar: F = {kk} · {F0:2} = {Fk:2} mN", "Charge × {kk} → force × {kk}: F = {kk} · {F0:2} = {Fk:2} mN", "Ladung × {kk} → Kraft × {kk}: F = {kk} · {F0:2} = {Fk:2} mN"),
          },
          {
            kind: "number", points: 3, unit: "nC", answer: "q1", decimals: 0,
            text: T("Birinci kürenin yükü kaç nC'dir?", "What is the charge of the first sphere, in nC?", "Wie groß ist die Ladung der ersten Kugel in nC?"),
            partial: [
              { points: 1, text: T("F = k·q<sub>1</sub>·q<sub>2</sub> / r² bağıntısını yazar.", "Writes F = k·q<sub>1</sub>·q<sub>2</sub> / r².", "Schreibt F = k·q<sub>1</sub>·q<sub>2</sub> / r².") },
              { points: 1, text: T("Birimleri (mN → N, cm → m, nC → C) doğru çevirir.", "Converts the units (mN → N, cm → m, nC → C) correctly.", "Rechnet die Einheiten (mN → N, cm → m, nC → C) richtig um.") },
            ],
            solution: T("q<sub>1</sub> = F·r² / (k·q<sub>2</sub>) = {=F0/1000:5} · {=r/100}² / (9·10<sup>9</sup> · {qb}·10<sup>−9</sup>) = {q1}·10<sup>−9</sup> C = {q1} nC", "q<sub>1</sub> = F·r² / (k·q<sub>2</sub>) = {=F0/1000:5} · {=r/100}² / (9·10<sup>9</sup> · {qb}·10<sup>−9</sup>) = {q1}·10<sup>−9</sup> C = {q1} nC", "q<sub>1</sub> = F·r² / (k·q<sub>2</sub>) = {=F0/1000:5} · {=r/100}² / (9·10<sup>9</sup> · {qb}·10<sup>−9</sup>) = {q1}·10<sup>−9</sup> C = {q1} nC"),
          },
          {
            kind: "select", points: 1,
            text: T("Birinci kürenin yükü 2 katına, aralarındaki uzaklık da 2 katına çıkarılırsa kuvvet nasıl değişir?", "If the charge of the first sphere and the distance are both doubled, how does the force change?", "Wie ändert sich die Kraft, wenn die Ladung der ersten Kugel und der Abstand verdoppelt werden?"),
            change: { before: "F0", after: "0.09 * (2 * q1) * qb / ((2 * r) ^ 2)" },
            solution: T("F' = k·(2q<sub>1</sub>)·q<sub>2</sub> / (2r)² = 2kq<sub>1</sub>q<sub>2</sub> / 4r² = F / 2 → azalır (yarısı olur).", "F' = k·(2q<sub>1</sub>)·q<sub>2</sub> / (2r)² = 2kq<sub>1</sub>q<sub>2</sub> / 4r² = F / 2 → it decreases (halves).", "F' = k·(2q<sub>1</sub>)·q<sub>2</sub> / (2r)² = 2kq<sub>1</sub>q<sub>2</sub> / 4r² = F / 2 → sie nimmt ab (halbiert sich)."),
          },
          {
            kind: "text",
            text: T("Tablodaki verilerden F ∝ q<sub>2</sub> sonucuna nasıl ulaştığınızı açıklayınız. Kuvvet ile yük arasındaki bu ilişki, uzaklıkla olan ilişkiden nasıl ayrılır?", "Explain how you reached F ∝ q<sub>2</sub> from the data. How does this relation differ from the relation between force and distance?", "Erkläre, wie du aus den Daten auf F ∝ q<sub>2</sub> geschlossen hast. Wie unterscheidet sich diese Beziehung von der zwischen Kraft und Abstand?"),
            model: T(
              "Her ölçümde F / q<sub>2</sub> oranı aynıdır: {F0:2} / {qb} = {F2:2} / {=2*qb} = {F3:2} / {=3*qb} = {=F0/qb:4}. Yük 2 katına çıkınca kuvvet 2 katına, 3 katına çıkınca 3 katına çıkıyor: kuvvet yükle doğru orantılıdır (tümevarım). Uzaklıkta ise yük artınca kuvvet azalır: F ∝ 1/r²; yani yükle doğru orantı, uzaklığın karesiyle ters orantı vardır. Yalnız bir değişken (q<sub>2</sub>) değiştirilip öbürleri sabit tutulduğu için sonuç güvenilirdir.",
              "The ratio F / q<sub>2</sub> is the same in every measurement: {F0:2} / {qb} = {F2:2} / {=2*qb} = {F3:2} / {=3*qb} = {=F0/qb:4}. Doubling the charge doubles the force and tripling it triples the force: force is directly proportional to the charge (induction). With distance, by contrast, the force decreases as the distance grows: F ∝ 1/r²; so it is directly proportional to the charge and inversely proportional to the square of the distance. Only one variable (q<sub>2</sub>) was changed while the others were kept constant, so the result is reliable.",
              "Das Verhältnis F / q<sub>2</sub> ist bei jeder Messung gleich: {F0:2} / {qb} = {F2:2} / {=2*qb} = {F3:2} / {=3*qb} = {=F0/qb:4}. Verdoppelt man die Ladung, verdoppelt sich die Kraft, bei dreifacher Ladung verdreifacht sie sich: Die Kraft ist proportional zur Ladung (Induktion). Beim Abstand nimmt die Kraft dagegen mit wachsendem Abstand ab: F ∝ 1/r²; sie ist also direkt proportional zur Ladung und umgekehrt proportional zum Quadrat des Abstands. Es wurde nur eine Größe (q<sub>2</sub>) verändert, die anderen blieben konstant; deshalb ist das Ergebnis zuverlässig.",
            ),
            rubric: [
              { points: 1, text: T("F / q<sub>2</sub> oranının sabit kaldığını ya da 2 kat → 2 kat, 3 kat → 3 kat örüntüsünü gösterir.", "Shows that F / q<sub>2</sub> is constant or the pattern ×2 → ×2, ×3 → ×3.", "Zeigt, dass F / q<sub>2</sub> konstant ist, oder das Muster ×2 → ×2, ×3 → ×3.") },
              { points: 1, text: T("Sonucu F ∝ q<sub>2</sub> (doğru orantı) olarak genelleştirir.", "Generalises the result as F ∝ q<sub>2</sub> (direct proportion).", "Verallgemeinert das Ergebnis zu F ∝ q<sub>2</sub> (direkte Proportionalität).") },
              { points: 1, text: T("Uzaklıkla ilişkinin farklı (ters kare) olduğunu belirtir ya da yalnız bir değişkenin değiştirildiğini gerekçelendirir.", "States that the relation with distance is different (inverse square) or justifies that only one variable was changed.", "Nennt, dass die Beziehung zum Abstand anders ist (umgekehrt quadratisch), oder begründet, dass nur eine Größe verändert wurde.") },
            ],
          },
        ],
      },
      {
        vars: {
          q: { values: [20, 30, 40, 50, 60, 80] }, r0: { values: [2, 3, 4, 5, 6, 8, 10] }, kk: { values: [4, 5] }, m0: { values: [40, 50, 60, 80, 100, 120] },
          F0: "0.09 * q * q / (r0 * r0)",
          D1: "F0 / 10", D2: "F0 / 40", D3: "F0 / 90",
          m1: "m0 - D1", m2: "m0 - D2", m3: "m0 - D3", mk: "m0 - F0 / (10 * kk * kk)",
        },
        where: [exact("D1", 3), exact("D2", 3), exact("D3", 3), exact("mk", 3), "F0 >= 0.5", "F0 <= 60"],
        text: T(
          "Bir öğrenci, elektronik terazinin kefesine yerleştirilmiş iletken bir kürenin tam üstüne, yalıtkan bir tutacakla başka bir iletken küre tutuyor. İki kürenin yükü eşit ve aynı işaretlidir; yükler ölçümler boyunca değişmiyor. Kefedeki küre yüksüzken terazi {m0} g gösteriyor. Merkezler arasındaki uzaklık r değiştirilerek terazi okumaları tablodaki gibi bulunuyor. Buna göre aşağıdaki soruları cevaplayınız. (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²)",
          "A student holds a second conducting sphere on an insulating handle directly above a conducting sphere placed on the pan of an electronic balance. The two spheres have equal charges of the same sign; the charges do not change during the measurements. With the lower sphere uncharged the balance reads {m0} g. The distance r between the centres is varied and the balance readings are given in the table. Answer the following questions. (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²)",
          "Eine Schülerin hält mit einem isolierenden Griff eine zweite leitende Kugel genau über eine leitende Kugel, die auf der Schale einer elektronischen Waage liegt. Beide Kugeln tragen gleich große, gleichnamige Ladungen; die Ladungen ändern sich während der Messungen nicht. Bei ungeladener unterer Kugel zeigt die Waage {m0} g. Der Abstand r der Mittelpunkte wird verändert; die Anzeigen der Waage stehen in der Tabelle. Beantworte die folgenden Fragen. (k = 9·10<sup>9</sup> N·m²/C²; g = 10 m/s²)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 80);
          s.add(f.table(20, 10, [100, 70, 70, 70], 28, [
            ["r (cm)", f.n(v.r0), f.n(2 * v.r0), f.n(3 * v.r0)],
            [f.t({ tr: "Okuma (g)", en: "Reading (g)", de: "Anzeige (g)" }), f.n(v.m1, 3), f.n(v.m2, 3), f.n(v.m3, 3)],
          ]));
          return s;
        },
        parts: [
          {
            kind: "select", points: 1,
            text: T("Terazi okumasındaki azalma, kürelerin birbirine uyguladığı itme kuvvetinin ağırlık cinsinden ölçüsüdür. Tablodaki verilere göre kuvvet (F) ile uzaklık (r) arasındaki ilişki hangisidir?", "The decrease in the balance reading measures the repulsive force between the spheres in terms of weight. According to the data, which relation holds between the force F and the distance r?", "Die Abnahme der Waagenanzeige misst die Abstoßung der Kugeln als Gewichtskraft. Welche Beziehung zwischen der Kraft F und dem Abstand r folgt aus den Daten?"),
            options: ["F ∝ 1/r", "F ∝ 1/r²", "F ∝ r"],
            answer: "2",
            solution: T("Azalma Δm = {m0} − okuma: {D1:3} g, {D2:3} g, {D3:3} g. r 2 katına çıkınca Δm ¼'üne, 3 katına çıkınca 1/9'una iner → F ∝ 1/r².", "The decrease Δm = {m0} − reading: {D1:3} g, {D2:3} g, {D3:3} g. When r doubles Δm falls to ¼, when it triples to 1/9 → F ∝ 1/r².", "Die Abnahme Δm = {m0} − Anzeige: {D1:3} g, {D2:3} g, {D3:3} g. Bei doppeltem r sinkt Δm auf ¼, bei dreifachem auf 1/9 → F ∝ 1/r²."),
          },
          {
            kind: "number", points: 2, unit: "g", answer: "mk", decimals: 3,
            text: T("Uzaklık {=kk*r0} cm yapılsaydı terazi kaç g gösterirdi?", "What would the balance read, in g, at a distance of {=kk*r0} cm?", "Was würde die Waage beim Abstand {=kk*r0} cm in g anzeigen?"),
            solution: T("Uzaklık {kk} katına çıkınca azalma {=kk*kk} kat küçülür: Δm = {D1:3} / {=kk*kk} = {=D1/(kk*kk):4} g → okuma = {m0} − {=D1/(kk*kk):4} = {mk:3} g", "Distance × {kk} → the decrease ÷ {=kk*kk}: Δm = {D1:3} / {=kk*kk} = {=D1/(kk*kk):4} g → reading = {m0} − {=D1/(kk*kk):4} = {mk:3} g", "Abstand × {kk} → die Abnahme ÷ {=kk*kk}: Δm = {D1:3} / {=kk*kk} = {=D1/(kk*kk):4} g → Anzeige = {m0} − {=D1/(kk*kk):4} = {mk:3} g"),
          },
          {
            kind: "number", points: 3, unit: "nC", answer: "q", decimals: 0,
            text: T("r = {r0} cm iken kürelerin her birinin yükü kaç nC'dir?", "What is the charge of each sphere, in nC, at r = {r0} cm?", "Wie groß ist die Ladung jeder Kugel in nC bei r = {r0} cm?"),
            partial: [
              { points: 1, text: T("Elektriksel kuvveti F = Δm·g olarak bulur.", "Finds the electric force as F = Δm·g.", "Bestimmt die elektrische Kraft als F = Δm·g.") },
              { points: 1, text: T("Birimleri (g → kg, cm → m) doğru çevirir.", "Converts the units (g → kg, cm → m) correctly.", "Rechnet die Einheiten (g → kg, cm → m) richtig um.") },
            ],
            solution: T("F = Δm·g = {=D1/1000:5} kg · 10 = {=D1/100:5} N. F = k·q² / r² → q² = F·r² / k = {=D1/100:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC", "F = Δm·g = {=D1/1000:5} kg · 10 = {=D1/100:5} N. F = k·q² / r² → q² = F·r² / k = {=D1/100:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC", "F = Δm·g = {=D1/1000:5} kg · 10 = {=D1/100:5} N. F = k·q² / r² → q² = F·r² / k = {=D1/100:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC"),
          },
          {
            kind: "select", points: 1,
            text: T("Üstteki kürenin yükü 2 katına çıkarılırsa (alttakinin yükü ve uzaklık aynı kalır) terazinin okuması nasıl değişir?", "If the charge of the upper sphere is doubled (the lower charge and the distance unchanged), how does the balance reading change?", "Wie ändert sich die Waagenanzeige, wenn die Ladung der oberen Kugel verdoppelt wird (untere Ladung und Abstand unverändert)?"),
            change: { before: "m1", after: "m0 - 2 * D1" },
            solution: T("Kuvvet 2 katına çıkar, itme yukarı olduğundan azalma da 2 katına çıkar: okuma {m0} − {=2*D1:3} = {=m0-2*D1:3} g → azalır.", "The force doubles; since it pushes upward, the decrease also doubles: reading {m0} − {=2*D1:3} = {=m0-2*D1:3} g → it decreases.", "Die Kraft verdoppelt sich; da sie nach oben wirkt, verdoppelt sich auch die Abnahme: Anzeige {m0} − {=2*D1:3} = {=m0-2*D1:3} g → sie nimmt ab."),
          },
          {
            kind: "text",
            text: T("Terazi okumasının neden yüksüz durumdakinden küçük olduğunu açıklayınız ve tablodaki verilerden F ∝ 1/r² sonucuna nasıl ulaştığınızı yazınız.", "Explain why the balance reading is smaller than in the uncharged state and describe how you reach F ∝ 1/r² from the table.", "Erkläre, warum die Waagenanzeige kleiner ist als im ungeladenen Zustand, und beschreibe, wie du aus der Tabelle auf F ∝ 1/r² schließt."),
            model: T(
              "Üstteki küre alttakini yukarı doğru iter; itme kuvveti kefeye binen kuvveti azaltır, bu yüzden terazi daha az kütle gösterir (okuma {m0} g'dan küçüktür). Kuvvetin ağırlık karşılığı Δm = {m0} − okuma: {D1:3} g, {D2:3} g, {D3:3} g. Δm·r² çarpımı sabittir ({=D1*r0*r0:3} = {=D2*4*r0*r0:3} = {=D3*9*r0*r0:3}): uzaklık 2 katına çıkınca kuvvet ¼'üne, 3 katına çıkınca 1/9'una iner; bu örüntüden F ∝ 1/r² genellemesi yapılır.",
              "The upper sphere pushes the lower one upward; the repulsion reduces the force on the pan, so the balance shows less mass (a reading below {m0} g). The weight equivalent of the force is Δm = {m0} − reading: {D1:3} g, {D2:3} g, {D3:3} g. The product Δm·r² is constant ({=D1*r0*r0:3} = {=D2*4*r0*r0:3} = {=D3*9*r0*r0:3}): doubling the distance gives a quarter of the force, tripling gives a ninth; from this pattern we generalise F ∝ 1/r².",
              "Die obere Kugel drückt die untere nach oben; die Abstoßung verringert die Kraft auf die Schale, daher zeigt die Waage weniger Masse an (Anzeige unter {m0} g). Das Gewichtsäquivalent der Kraft ist Δm = {m0} − Anzeige: {D1:3} g, {D2:3} g, {D3:3} g. Das Produkt Δm·r² ist konstant ({=D1*r0*r0:3} = {=D2*4*r0*r0:3} = {=D3*9*r0*r0:3}): Doppelter Abstand ergibt ein Viertel der Kraft, dreifacher ein Neuntel; daraus verallgemeinert man F ∝ 1/r².",
            ),
            rubric: [
              { points: 1, text: T("Elektriksel itmenin kefeye binen kuvveti azalttığını açıklar.", "Explains that the electric repulsion reduces the force on the pan.", "Erklärt, dass die elektrische Abstoßung die Kraft auf die Schale verringert.") },
              { points: 1, text: T("Okuma azalmasından (Δm) yararlanarak Δm·r² sabitliğini ya da 2 kat → ¼, 3 kat → 1/9 örüntüsünü gösterir.", "Uses the decrease Δm to show that Δm·r² is constant or the pattern ×2 → ¼, ×3 → 1/9.", "Zeigt anhand der Abnahme Δm, dass Δm·r² konstant ist oder das Muster ×2 → ¼, ×3 → 1/9.") },
              { points: 1, text: T("Sonucu F ∝ 1/r² olarak genelleştirir.", "Generalises the result as F ∝ 1/r².", "Verallgemeinert das Ergebnis zu F ∝ 1/r².") },
            ],
          },
        ],
      },
      {
        vars: {
          q: { values: [10, 20, 30, 40, 50, 60, 80] }, r0: { values: [2, 3, 4, 5, 6, 8, 10] }, kk: { values: [4, 5] }, c: { values: [0.5, 1, 2] },
          F0: "0.09 * q * q / (r0 * r0)",
          t1: "F0 / c", t2: "F0 / (4 * c)", t3: "F0 / (9 * c)", tk: "F0 / (kk * kk * c)",
        },
        where: [exact("t1", 2), exact("t2", 2), exact("t3", 2), exact("tk", 2), "F0 >= 0.3", "F0 <= 60"],
        text: T(
          "Coulomb'un burulma terazisine benzer bir düzenekte, yükleri eşit ve aynı işaretli iki küçük iletken küre arasındaki itme kuvveti, terazinin iğnesinin dönme açısından okunur. Terazi önceden ayarlanmıştır: iğne 1° döndüğünde kürelere {c} mN'luk kuvvet uygulanmış olur. Kürelerin yükleri ölçümler boyunca değişmiyor; farklı uzaklıklarda okunan açılar tablodaki gibidir. Buna göre aşağıdaki soruları cevaplayınız. (k = 9·10<sup>9</sup> N·m²/C²)",
          "In an apparatus similar to Coulomb's torsion balance, the repulsion between two small conducting spheres with equal charges of the same sign is read from the angle through which the pointer turns. The balance has been calibrated: when the pointer turns through 1° the force applied to the spheres is {c} mN. The charges do not change during the measurements; the angles read at different distances are given in the table. Answer the following questions. (k = 9·10<sup>9</sup> N·m²/C²)",
          "In einer Anordnung ähnlich der Coulombschen Drehwaage wird die Abstoßung zwischen zwei kleinen leitenden Kugeln mit gleich großen, gleichnamigen Ladungen am Drehwinkel des Zeigers abgelesen. Die Waage ist kalibriert: Dreht sich der Zeiger um 1°, entspricht das einer Kraft von {c} mN auf die Kugeln. Die Ladungen ändern sich während der Messungen nicht; die bei verschiedenen Abständen abgelesenen Winkel stehen in der Tabelle. Beantworte die folgenden Fragen. (k = 9·10<sup>9</sup> N·m²/C²)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 80);
          s.add(f.table(20, 10, [100, 70, 70, 70], 28, [
            ["r (cm)", f.n(v.r0), f.n(2 * v.r0), f.n(3 * v.r0)],
            [f.t({ tr: "Açı (°)", en: "Angle (°)", de: "Winkel (°)" }), f.n(v.t1, 2), f.n(v.t2, 2), f.n(v.t3, 2)],
          ]));
          return s;
        },
        parts: [
          {
            kind: "select", points: 1,
            text: T("Okunan açı kuvvetle orantılıdır. Tablodaki verilere göre kuvvet (F) ile uzaklık (r) arasındaki ilişki hangisidir?", "The angle read is proportional to the force. According to the data, which relation holds between the force F and the distance r?", "Der abgelesene Winkel ist der Kraft proportional. Welche Beziehung zwischen der Kraft F und dem Abstand r folgt aus den Daten?"),
            options: ["F ∝ 1/r", "F ∝ 1/r²", "F ∝ r"],
            answer: "2",
            solution: T("r 2 katına çıkınca açı {t1:2}° → {t2:2}° (¼'üne), 3 katına çıkınca {t3:2}° (1/9'una) iner; kuvvet açıyla orantılı olduğundan F·r² sabittir → F ∝ 1/r².", "When r doubles the angle goes {t1:2}° → {t2:2}° (to ¼), when it triples to {t3:2}° (to 1/9); since the force is proportional to the angle, F·r² is constant → F ∝ 1/r².", "Verdoppelt sich r, sinkt der Winkel von {t1:2}° auf {t2:2}° (auf ¼), bei dreifachem r auf {t3:2}° (auf 1/9); da die Kraft dem Winkel proportional ist, ist F·r² konstant → F ∝ 1/r²."),
          },
          {
            kind: "number", points: 2, unit: "°", answer: "tk", decimals: 2,
            text: T("Uzaklık {=kk*r0} cm yapılsaydı iğne kaç derece dönerdi?", "Through what angle, in degrees, would the pointer turn at a distance of {=kk*r0} cm?", "Um welchen Winkel in Grad würde sich der Zeiger beim Abstand {=kk*r0} cm drehen?"),
            solution: T("Uzaklık {kk} katına çıkınca kuvvet, dolayısıyla açı {=kk*kk} kat küçülür: θ = {t1:2} / {=kk*kk} = {tk:2}°", "Distance × {kk} → force and angle ÷ {=kk*kk}: θ = {t1:2} / {=kk*kk} = {tk:2}°", "Abstand × {kk} → Kraft und Winkel ÷ {=kk*kk}: θ = {t1:2} / {=kk*kk} = {tk:2}°"),
          },
          {
            kind: "number", points: 3, unit: "nC", answer: "q", decimals: 0,
            text: T("r = {r0} cm iken kürelerin her birinin yükü kaç nC'dir?", "What is the charge of each sphere, in nC, at r = {r0} cm?", "Wie groß ist die Ladung jeder Kugel in nC bei r = {r0} cm?"),
            partial: [
              { points: 1, text: T("Açıyı kuvvete çevirir: F = θ·{c} mN.", "Converts the angle to force: F = θ·{c} mN.", "Rechnet den Winkel in Kraft um: F = θ·{c} mN.") },
              { points: 1, text: T("Birimleri (mN → N, cm → m) doğru çevirir.", "Converts the units (mN → N, cm → m) correctly.", "Rechnet die Einheiten (mN → N, cm → m) richtig um.") },
            ],
            solution: T("F = {t1:2} · {c} = {F0:2} mN = {=F0/1000:5} N. q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC", "F = {t1:2} · {c} = {F0:2} mN = {=F0/1000:5} N. q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC", "F = {t1:2} · {c} = {F0:2} mN = {=F0/1000:5} N. q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC"),
          },
          {
            kind: "select", points: 1,
            text: T("Kürelerin ikisinin de yükü 2 katına çıkarılırsa (uzaklık aynı kalır) iğnenin dönme açısı nasıl değişir?", "If both charges are doubled (distance unchanged), how does the angle of the pointer change?", "Wie ändert sich der Drehwinkel des Zeigers, wenn beide Ladungen verdoppelt werden (Abstand unverändert)?"),
            change: { before: "t1", after: "4 * t1" },
            solution: T("F ∝ q<sub>1</sub>·q<sub>2</sub> olduğundan kuvvet 4 katına çıkar; açı kuvvetle orantılı olduğundan {t1:2}° → {=4*t1:2}° (artar).", "Since F ∝ q<sub>1</sub>·q<sub>2</sub> the force becomes 4 times as large; the angle is proportional to the force: {t1:2}° → {=4*t1:2}° (it increases).", "Da F ∝ q<sub>1</sub>·q<sub>2</sub>, wird die Kraft 4-mal so groß; der Winkel ist der Kraft proportional: {t1:2}° → {=4*t1:2}° (er nimmt zu)."),
          },
          {
            kind: "text",
            text: T("Bu düzenekte kuvvetin doğrudan ölçülmesi yerine neden açı okunduğunu ve tablodan F ∝ 1/r² sonucuna nasıl ulaştığınızı açıklayınız.", "Explain why an angle is read in this apparatus instead of measuring the force directly, and how you reach F ∝ 1/r² from the table.", "Erkläre, warum in dieser Anordnung ein Winkel abgelesen statt die Kraft direkt gemessen wird, und wie du aus der Tabelle auf F ∝ 1/r² schließt."),
            model: T(
              "Bu kuvvetler çok küçüktür ({F0:2} mN gibi) ve doğrudan ölçülemez; burulma teli küçük kuvveti ölçülebilir bir dönme açısına çevirir ve açı kuvvetle orantılıdır (kalibrasyon: 1° = {c} mN). Tablodaki açılar {t1:2}°, {t2:2}°, {t3:2}°: θ·r² çarpımı sabittir ({=t1*r0*r0:2} = {=t2*4*r0*r0:2} = {=t3*9*r0*r0:2}). Uzaklık 2 katına çıkınca kuvvet ¼'üne, 3 katına çıkınca 1/9'una iner; F ∝ 1/r² genellemesi yapılır.",
              "These forces are very small (e.g. {F0:2} mN) and cannot be measured directly; the torsion wire turns a small force into a measurable angle that is proportional to the force (calibration: 1° = {c} mN). The angles in the table are {t1:2}°, {t2:2}°, {t3:2}°: the product θ·r² is constant ({=t1*r0*r0:2} = {=t2*4*r0*r0:2} = {=t3*9*r0*r0:2}). Doubling the distance gives a quarter of the force, tripling gives a ninth; we generalise F ∝ 1/r².",
              "Diese Kräfte sind sehr klein (z. B. {F0:2} mN) und nicht direkt messbar; der Torsionsdraht wandelt die kleine Kraft in einen messbaren Drehwinkel um, der der Kraft proportional ist (Kalibrierung: 1° = {c} mN). Die Winkel in der Tabelle sind {t1:2}°, {t2:2}°, {t3:2}°: Das Produkt θ·r² ist konstant ({=t1*r0*r0:2} = {=t2*4*r0*r0:2} = {=t3*9*r0*r0:2}). Doppelter Abstand ergibt ein Viertel der Kraft, dreifacher ein Neuntel; wir verallgemeinern F ∝ 1/r².",
            ),
            rubric: [
              { points: 1, text: T("Kuvvetin çok küçük olduğunu ve burulmanın bunu ölçülebilir açıya çevirdiğini belirtir.", "States that the force is very small and the torsion converts it into a measurable angle.", "Nennt, dass die Kraft sehr klein ist und die Torsion sie in einen messbaren Winkel umwandelt.") },
              { points: 1, text: T("θ·r² çarpımının sabit kaldığını ya da 2 kat → ¼, 3 kat → 1/9 örüntüsünü gösterir.", "Shows that θ·r² is constant or the pattern ×2 → ¼, ×3 → 1/9.", "Zeigt, dass θ·r² konstant ist, oder das Muster ×2 → ¼, ×3 → 1/9.") },
              { points: 1, text: T("Sonucu F ∝ 1/r² olarak genelleştirir.", "Generalises the result as F ∝ 1/r².", "Verallgemeinert das Ergebnis zu F ∝ 1/r².") },
            ],
          },
        ],
      },
      {
        vars: {
          q: { values: [20, 40, 60, 80, 100] }, r0: { values: [2, 3, 4, 5, 10] }, w: { values: [2, 3, 4] }, fe: { values: [0.5, 2, 3] },   // w: hatalı ölçümün uzaklık katı
          F0: "0.09 * q * q / (r0 * r0)",
          Fc: "F0 / (w * w)",
          Fw: "fe * Fc",
          F2: "if(w == 2, Fw, F0 / 4)", F3: "if(w == 3, Fw, F0 / 9)", F4: "if(w == 4, Fw, F0 / 16)",
        },
        where: [exact("F0", 2), exact("F0 / 4", 2), exact("F0 / 9", 2), exact("F0 / 16", 2), exact("Fw", 2), "F0 >= 0.5", "F0 <= 300", "Fw <= 500"],
        text: T(
          "Bir öğrenci, yükleri eşit ve aynı işaretli iki küçük iletken küre arasındaki elektriksel kuvveti burulma terazisine benzer bir düzenekte dört farklı uzaklıkta ölçüyor. Kürelerin yükleri ölçümler boyunca değişmiyor. Öğrenci tabloyu doldururken ölçümlerden birini yanlış kaydetmiştir. Buna göre aşağıdaki soruları cevaplayınız. (k = 9·10<sup>9</sup> N·m²/C²)",
          "A student measures the electric force between two small conducting spheres with equal charges of the same sign at four different distances in an apparatus similar to a torsion balance. The charges do not change during the measurements. While filling in the table the student recorded one of the measurements wrongly. Answer the following questions. (k = 9·10<sup>9</sup> N·m²/C²)",
          "Eine Schülerin misst in einer Anordnung ähnlich einer Drehwaage die elektrische Kraft zwischen zwei kleinen leitenden Kugeln mit gleich großen, gleichnamigen Ladungen bei vier verschiedenen Abständen. Die Ladungen ändern sich während der Messungen nicht. Beim Ausfüllen der Tabelle hat die Schülerin eine der Messungen falsch notiert. Beantworte die folgenden Fragen. (k = 9·10<sup>9</sup> N·m²/C²)",
        ),
        figure: (v, f) => {
          const s = f.svg(380, 80);
          s.add(f.table(20, 10, [100, 65, 65, 65, 65], 28, [
            ["r (cm)", f.n(v.r0), f.n(2 * v.r0), f.n(3 * v.r0), f.n(4 * v.r0)],
            ["F (mN)", f.n(v.F0, 2), f.n(v.F2, 2), f.n(v.F3, 2), f.n(v.F4, 2)],
          ]));
          return s;
        },
        parts: [
          {
            kind: "select", points: 1,
            text: T("Hangi uzaklıktaki ölçüm yanlış kaydedilmiştir? (İlk ölçüm doğrudur ve F ∝ 1/r² geçerlidir.)", "Which distance has the wrongly recorded measurement? (The first measurement is correct and F ∝ 1/r² holds.)", "Bei welchem Abstand wurde die Messung falsch notiert? (Die erste Messung ist richtig und F ∝ 1/r² gilt.)"),
            options: ["2r₀", "3r₀", "4r₀"],
            answer: "w - 1",
            solution: T("F·r² çarpımına bakılır: ilk ölçümde {=F0*r0*r0:2}. {w}r₀ uzaklığında F·r² = {=Fw*w*w*r0*r0:2} bulunur, öbürlerinde {=F0*r0*r0:2} — tutarsız olan {w}r₀ ölçümüdür.", "Look at F·r²: the first measurement gives {=F0*r0*r0:2}. At {w}r₀ one finds F·r² = {=Fw*w*w*r0*r0:2}, while the others give {=F0*r0*r0:2} — the {w}r₀ measurement is the inconsistent one.", "Man betrachtet F·r²: Die erste Messung ergibt {=F0*r0*r0:2}. Bei {w}r₀ findet man F·r² = {=Fw*w*w*r0*r0:2}, bei den anderen {=F0*r0*r0:2} — die Messung bei {w}r₀ ist die unstimmige."),
          },
          {
            kind: "number", points: 2, unit: "mN", answer: "Fc", decimals: 2,
            text: T("Yanlış kaydedilen ölçümün doğru değeri kaç mN olmalıdır?", "What should the correct value of the wrongly recorded measurement be, in mN?", "Welchen Wert in mN müsste die falsch notierte Messung richtig haben?"),
            solution: T("Uzaklık {w} katı olduğundan F = {F0:2} / {=w*w} = {Fc:2} mN olmalıdır (tabloda {Fw:2} mN yazılmıştır).", "Since the distance is {w} times the first one, F should be {F0:2} / {=w*w} = {Fc:2} mN (the table says {Fw:2} mN).", "Da der Abstand das {w}-Fache beträgt, müsste F = {F0:2} / {=w*w} = {Fc:2} mN sein (in der Tabelle steht {Fw:2} mN)."),
          },
          {
            kind: "number", points: 3, unit: "nC", answer: "q", decimals: 0,
            text: T("İlk ölçüme göre kürelerin her birinin yükü kaç nC'dir?", "From the first measurement, what is the charge of each sphere, in nC?", "Wie groß ist die Ladung jeder Kugel in nC nach der ersten Messung?"),
            partial: [
              { points: 1, text: T("F = k·q² / r² bağıntısını yazar.", "Writes F = k·q² / r².", "Schreibt F = k·q² / r².") },
              { points: 1, text: T("Birimleri (mN → N, cm → m) doğru çevirir.", "Converts the units (mN → N, cm → m) correctly.", "Rechnet die Einheiten (mN → N, cm → m) richtig um.") },
            ],
            solution: T("q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC", "q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC", "q² = F·r² / k = {=F0/1000:5} · {=r0/100}² / (9·10<sup>9</sup>) = {=q*q}·10<sup>−18</sup> C² → q = {q} nC"),
          },
          {
            kind: "select", points: 1,
            text: T("Kürelerin arasındaki uzaklık yarıya indirilirse (yükler aynı) kuvvet nasıl değişir?", "If the distance between the spheres is halved (charges unchanged), how does the force change?", "Wie ändert sich die Kraft, wenn der Abstand der Kugeln halbiert wird (Ladungen unverändert)?"),
            change: { before: "F0", after: "0.09 * q * q / ((r0 / 2) ^ 2)" },
            solution: T("F ∝ 1/r² olduğundan uzaklık yarıya inince kuvvet 4 katına çıkar → artar.", "Since F ∝ 1/r², halving the distance makes the force 4 times as large → it increases.", "Da F ∝ 1/r², vervierfacht sich die Kraft beim Halbieren des Abstands → sie nimmt zu."),
          },
          {
            kind: "text",
            text: T("Hatalı ölçümü nasıl belirlediğinizi açıklayınız. Hatanın olası nedeni ne olabilir ve bu nedenle aynı uzaklıkta ölçüm nasıl güvenilir hâle getirilir?", "Explain how you identified the faulty measurement. What could be a possible cause of the error and how can the measurement at this distance be made reliable?", "Erkläre, wie du die fehlerhafte Messung erkannt hast. Was könnte die Fehlerursache sein und wie lässt sich die Messung bei diesem Abstand zuverlässig machen?"),
            model: T(
              "F·r² çarpımı doğru ölçümlerde sabit olmalıdır ({=F0*r0*r0:2}); {w}r₀ uzaklığındaki ölçümde bu çarpım {=Fw*w*w*r0*r0:2} çıktığı için ölçüm tutarsızdır. Olası nedenler: değeri tabloya yanlış aktarmak, okuma hatası ya da yüklerin ölçüm sırasında sızması. Aynı uzaklıkta ölçümü birkaç kez tekrarlayıp ortalamasını almak, kürelerin yükünü ölçümler arasında yeniden kontrol etmek sonucu güvenilir kılar.",
              "The product F·r² should be constant for correct measurements ({=F0*r0*r0:2}); at {w}r₀ it comes out as {=Fw*w*w*r0*r0:2}, so that measurement is inconsistent. Possible causes: copying the value wrongly into the table, a reading error or charge leaking away during the measurement. Repeating the measurement at the same distance several times and averaging, and re-checking the charge of the spheres between measurements, makes the result reliable.",
              "Das Produkt F·r² müsste bei richtigen Messungen konstant sein ({=F0*r0*r0:2}); bei {w}r₀ ergibt es {=Fw*w*w*r0*r0:2}, die Messung ist also unstimmig. Mögliche Ursachen: falsch in die Tabelle übertragen, Ablesefehler oder Ladungsverlust während der Messung. Die Messung beim selben Abstand mehrmals zu wiederholen und zu mitteln sowie die Ladung der Kugeln zwischen den Messungen zu prüfen, macht das Ergebnis zuverlässig.",
            ),
            rubric: [
              { points: 1, text: T("F·r² çarpımını karşılaştırarak ya da 1/r² örüntüsünden sapmayı göstererek hatalı ölçümü belirler.", "Identifies the faulty measurement by comparing F·r² or by showing the deviation from the 1/r² pattern.", "Erkennt die fehlerhafte Messung durch Vergleich von F·r² oder durch die Abweichung vom 1/r²-Muster.") },
              { points: 1, text: T("Olası bir hata kaynağı belirtir (kayıt/okuma hatası, yük sızması).", "Names a possible source of error (recording/reading error, charge leakage).", "Nennt eine mögliche Fehlerquelle (Notier-/Ablesefehler, Ladungsverlust).") },
              { points: 1, text: T("Ölçümü tekrarlama/ortalama alma gibi güvenilirlik önlemi önerir.", "Suggests a reliability measure such as repeating the measurement and averaging.", "Schlägt eine Maßnahme zur Zuverlässigkeit vor, z. B. Wiederholen und Mitteln.") },
            ],
          },
        ],
      },
    ],
  });

  QB.solve({
    "fiz11-coulomb-egik-ray-denge-uzaklik": {
      tr: [
        "L'ye ray boyunca iki kuvvet etki eder: aşağı doğru ağırlığın ray bileşeni m·g·sin{th}°, yukarı doğru K'nin itme kuvveti k·q<sub>1</sub>·q<sub>2</sub> / d². (Ağırlığın raya dik bileşenini tepki kuvveti dengeler.)",
        "m·g·sinθ = {=m/1000} · 10 · {sn} = {=m*sn/100:4} N; k·q<sub>1</sub>·q<sub>2</sub> = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> = {=0.009*q1*q2:3} N·m².",
        "d² = {=0.009*q1*q2:3} / {=m*sn/100:4} = {=d*d/10000:4} m² → d = {=d/100:2} m = {d} cm. (Sık hatalar: sinθ yerine cosθ almak; eğimi yok sayıp ağırlığın tamamını almak.)",
      ],
      en: [
        "Two forces act on L along the rail: the component of its weight down the rail m·g·sin{th}° and the repulsion of K up the rail k·q<sub>1</sub>·q<sub>2</sub> / d². (The normal force balances the weight component perpendicular to the rail.)",
        "m·g·sinθ = {=m/1000} · 10 · {sn} = {=m*sn/100:4} N; k·q<sub>1</sub>·q<sub>2</sub> = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> = {=0.009*q1*q2:3} N·m².",
        "d² = {=0.009*q1*q2:3} / {=m*sn/100:4} = {=d*d/10000:4} m² → d = {=d/100:2} m = {d} cm. (Common mistakes: using cosθ instead of sinθ; ignoring the incline and using the whole weight.)",
      ],
      de: [
        "Längs der Schiene wirken auf L zwei Kräfte: die Hangabtriebskraft m·g·sin{th}° nach unten und die Abstoßung durch K k·q<sub>1</sub>·q<sub>2</sub> / d² nach oben. (Die Normalkraft gleicht die Gewichtskomponente senkrecht zur Schiene aus.)",
        "m·g·sinθ = {=m/1000} · 10 · {sn} = {=m*sn/100:4} N; k·q<sub>1</sub>·q<sub>2</sub> = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> · {q2}·10<sup>−6</sup> = {=0.009*q1*q2:3} N·m².",
        "d² = {=0.009*q1*q2:3} / {=m*sn/100:4} = {=d*d/10000:4} m² → d = {=d/100:2} m = {d} cm. (Häufige Fehler: cosθ statt sinθ; die Neigung ignorieren und das ganze Gewicht nehmen.)",
      ],
    },
    "fiz11-coulomb-dik-ucgen-bileske-kuvvet": {
      tr: [
        "K'nin O'ya uyguladığı kuvvet OK doğrultusunda ({if:q1 > 0|itme|çekme}): F<sub>K</sub> = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(q1)}·10<sup>−6</sup> / {=a/100}² = {F1:2} N.",
        "L'nin uyguladığı kuvvet OL doğrultusunda ({if:q2 > 0|itme|çekme}): F<sub>L</sub> = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / {=b/100}² = {F2:2} N.",
        "OK ⊥ OL olduğundan kuvvetler diktir (yükün işareti yalnız yönü değiştirir): F = √({F1:2}² + {F2:2}²) = {F:2} N.",
      ],
      en: [
        "The force of K on O lies along OK ({if:q1 > 0|repulsion|attraction}): F<sub>K</sub> = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(q1)}·10<sup>−6</sup> / {=a/100}² = {F1:2} N.",
        "The force of L lies along OL ({if:q2 > 0|repulsion|attraction}): F<sub>L</sub> = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / {=b/100}² = {F2:2} N.",
        "OK ⊥ OL, so the forces are perpendicular (the sign only changes the direction): F = √({F1:2}² + {F2:2}²) = {F:2} N.",
      ],
      de: [
        "Die Kraft von K auf O liegt längs OK ({if:q1 > 0|Abstoßung|Anziehung}): F<sub>K</sub> = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(q1)}·10<sup>−6</sup> / {=a/100}² = {F1:2} N.",
        "Die Kraft von L liegt längs OL ({if:q2 > 0|Abstoßung|Anziehung}): F<sub>L</sub> = 9·10<sup>9</sup> · {q0}·10<sup>−6</sup> · {=abs(q2)}·10<sup>−6</sup> / {=b/100}² = {F2:2} N.",
        "OK ⊥ OL, die Kräfte stehen senkrecht (das Vorzeichen ändert nur die Richtung): F = √({F1:2}² + {F2:2}²) = {F:2} N.",
      ],
    },
    "fiz10-elektrostatik-etki-iki-kure-yargi": {
      tr: [
        "I. Yaklaştırılan cisim {if:r|pozitif|negatif}; etkiyle ona yakın kürede ({if:yk|L|K}) {if:r|negatif|pozitif}, uzak kürede ({if:yk|K|L}) {if:r|pozitif|negatif} yük toplanır. Cisim dururken ayrıldıkları için bu yükler kürelerde kalır: K {if:kz|pozitif|negatif} → I {if:p1 == kz|doğru|yanlış}.",
        "II. Cisim dokunmadığı için kürelere yük aktarılmaz; sistemin toplam yükü sıfırdır, K ve L eşit büyüklükte zıt yükler taşır (K'nin fazla/eksik elektron sayısı L'ninkine eşittir) → II {if:s2|doğru|yanlış}.",
        "III. Yeniden dokunduklarında eşit ve zıt yükler birbirini nötrler; ikisi de yüksüz olur → III {if:s3|doğru|yanlış}.",
      ],
      en: [
        "I. The charged object is {if:r|positive|negative}; by induction the sphere near it ({if:yk|L|K}) gets {if:r|negative|positive} and the far sphere ({if:yk|K|L}) {if:r|positive|negative} charge. They are separated while the object is present, so the charges stay: K is {if:kz|positive|negative} → I is {if:p1 == kz|true|false}.",
        "II. The object does not touch, so no charge is transferred; the total charge is zero and K and L carry equal and opposite charges → II is {if:s2|true|false}.",
        "III. When they touch again the equal and opposite charges cancel; both become neutral → III is {if:s3|true|false}.",
      ],
      de: [
        "I. Der geladene Körper ist {if:r|positiv|negativ}; durch Influenz sammelt sich auf der Kugel nahe am Körper ({if:yk|L|K}) {if:r|negative|positive}, auf der fernen Kugel ({if:yk|K|L}) {if:r|positive|negative} Ladung. Da die Kugeln bei anwesendem Körper getrennt werden, bleiben die Ladungen: K ist {if:kz|positiv|negativ} → I ist {if:p1 == kz|richtig|falsch}.",
        "II. Der Körper berührt nicht, es wird keine Ladung übertragen; die Gesamtladung ist null, K und L tragen gleich große, entgegengesetzte Ladungen → II ist {if:s2|richtig|falsch}.",
        "III. Bei erneuter Berührung heben sich die entgegengesetzten Ladungen auf; beide werden neutral → III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz11-coulomb-yuk-ciftleri-kuvvet-siralama": {
      tr: [
        "F = k·|q<sub>1</sub>·q<sub>2</sub>| / r²; k, q ve d ortak olduğundan |çarpım| / (uzaklık katsayısı)² karşılaştırılır. Çekme ya da itme olması kuvvetin büyüklüğünü değiştirmez.",
        "K: {=abs(aK*bK)} / {=rK*rK} = {=abs(aK*bK)/(rK*rK):2}, L: {=abs(aL*bL)} / {=rL*rL} = {=abs(aL*bL)/(rL*rL):2}, M: {=abs(aM*bM)} / {=rM*rM} = {=abs(aM*bM)/(rM*rM):2} (k·q² / d² biriminde).",
        "Kuvvetler bu değerlere göre sıralanır. (Sık yanılgılar: uzaklığın karesini almamak; çekme kuvvetini negatif sayıp küçük sanmak.)",
      ],
      en: [
        "F = k·|q<sub>1</sub>·q<sub>2</sub>| / r²; k, q and d are common, so compare |product| / (distance factor)². Attraction or repulsion does not change the magnitude.",
        "K: {=abs(aK*bK)} / {=rK*rK} = {=abs(aK*bK)/(rK*rK):2}, L: {=abs(aL*bL)} / {=rL*rL} = {=abs(aL*bL)/(rL*rL):2}, M: {=abs(aM*bM)} / {=rM*rM} = {=abs(aM*bM)/(rM*rM):2} (in units of k·q² / d²).",
        "The forces are ordered by these values. (Common misconceptions: not squaring the distance; treating attraction as a negative, i.e. smaller, force.)",
      ],
      de: [
        "F = k·|q<sub>1</sub>·q<sub>2</sub>| / r²; k, q und d sind gemeinsam, verglichen wird |Produkt| / (Abstandsfaktor)². Anziehung oder Abstoßung ändert den Betrag nicht.",
        "K: {=abs(aK*bK)} / {=rK*rK} = {=abs(aK*bK)/(rK*rK):2}, L: {=abs(aL*bL)} / {=rL*rL} = {=abs(aL*bL)/(rL*rL):2}, M: {=abs(aM*bM)} / {=rM*rM} = {=abs(aM*bM)/(rM*rM):2} (in Einheiten von k·q² / d²).",
        "Die Kräfte sind nach diesen Werten geordnet. (Häufige Irrtümer: den Abstand nicht quadrieren; Anziehung als negative, also kleinere Kraft werten.)",
      ],
    },
  });
})();
