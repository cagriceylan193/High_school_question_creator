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
  });

  // ---------- 2) Dik üçgenin dik köşesindeki yüke bileşke Coulomb kuvveti (şekilli) ----------
  // F₁ = 90·q₀·|q₁| / a², F₂ = 90·q₀·|q₂| / b² (N; μC, cm) ; kuvvetler dik → F = √(F₁² + F₂²)
  add({
    id: "fiz11-coulomb-dik-ucgen-bileske-kuvvet", grade: 11, level: 2,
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
