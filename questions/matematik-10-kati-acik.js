// MATEMATİK · 10. sınıf, katı cisimler: ambalaj problemleri (açık uçlu), katı cisim yargıları ve temel uygulamalar (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-10-kati-acik.js küp sayarak, dilim toplayarak ve yüzeyleri parça parça kurarak hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const kati = (f, o) => f.katiSekli({ W: 300, H: 200, ...o });
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, topic: "mat-kati", ...t }));

  // ---------- 7) Ambalaj (açık uçlu) ----------
  const N = (points, o) => ({ kind: "number", points, unit: "", kesir: false, decimals: undefined, partial: undefined, ...o });
  const TX = (text, model, r1, r2, r3) => ({ kind: "text", points: 3, text, model, rubric: [{ points: 1, text: r1 }, { points: 1, text: r2 }, { points: 1, text: r3 }] });
  const SOR = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const metin = (tr, en, de) => T(tr + " " + SOR[0], en + " " + SOR[1], de + " " + SOR[2]);
  SEKIL["yazili-mat-10-kati-ambalaj"] = [
    (v, f) => kati(f, { tur: "prizma", a: v.b * v.k, b: v.a * v.k, c: v.c * v.k, etA: v.b * v.k + " cm", etB: v.a * v.k + " cm", etC: v.c * v.k + " cm" }),
    (v, f) => kati(f, { tur: "silindir", r: v.r, h: v.h, etR: v.r + " cm", etH: v.h + " cm" }),
    // ağzı yukarıda külah
    (v, f) => {
      const s = f.svg(320, 210), k = Math.min(100 / v.r, 150 / v.h), R = v.r * k, H = v.h * k, cx = 160, y = 40, ry = R * 0.2;
      s.add(f.path(`M${cx - R},${y} L${cx},${y + H} L${cx + R},${y} A${R},${ry} 0 0 1 ${cx - R},${y} Z`, "obj"), f.path(`M${cx - R},${y} A${R},${ry} 0 0 1 ${cx + R},${y}`, "ln"));
      s.add(f.line(cx, y, cx + R, y, "thin"), f.circle(cx, y, 3, "dot"), f.text(cx + R / 2, y - ry - 8, v.r * v.k + " cm", { size: 12, halo: true }));
      const xl = cx - R - 14;
      s.add(f.line(xl, y, xl, y + H, "thin"), f.line(xl - 4, y, xl + 4, y, "thin"), f.line(xl - 4, y + H, xl + 4, y + H, "thin"), f.text(xl - 8, y + H / 2 + 4, v.h * v.k + " cm", { size: 12, a: "end" }));
      return s;
    },
    (v, f) => kati(f, { tur: "piramit", a: 2 * v.u * v.k, h: v.h * v.k, etA: 2 * v.u * v.k + " dm", etH: v.h * v.k + " dm" }),
    // tüp içinde toplar (düşey kesit)
    (v, f) => {
      const s = f.svg(320, 240), rp = Math.min(96 / v.n, 34), w = 2 * rp, x0 = 130 - rp, y0 = 224;
      s.add(f.rect(x0, y0 - v.n * w, w, v.n * w, "obj"));
      for (let i = 0; i < v.n; i++) s.add(f.circle(130, y0 - rp - i * w, rp, "ln"));
      s.add(f.line(130, y0 - rp, 130 + rp, y0 - rp, "thin"), f.text(130 + rp + 12, y0 - rp + 4, "r = " + v.r + " cm", { size: 12, a: "start" }));
      s.add(f.text(x0 + w + 12, y0 - v.n * w + 14, v.n + L(f, " top", " balls", " Bälle"), { size: 12, a: "start" }));
      return s;
    },
  ];
  const KUTU = {
    vars: { i: { min: 1, max: 10 }, k: { min: 1, max: 3 }, a: "pick(i, 2, 3, 4, 5, 4, 9, 8, 6, 4, 8)", b: "pick(i, 4, 8, 8, 10, 10, 12, 12, 12, 18, 8)", c: "pick(i, 8, 9, 16, 20, 25, 16, 18, 24, 24, 27)", e: "pick(i, 4, 6, 8, 10, 10, 12, 12, 12, 12, 12)" },
    where: [],
    text: metin("Bir şirket ürününü ayrıtları {=a*k} cm, {=b*k} cm ve {=c*k} cm olan dikdörtgenler prizması biçimindeki kutularda satmaktadır (şekil). Şirket, aynı hacimde küp biçimli bir kutuya geçmeyi düşünmektedir.",
      "A company sells its product in cuboid boxes with edges {=a*k} cm, {=b*k} cm and {=c*k} cm (figure). It is considering a cube-shaped box of the same volume.",
      "Eine Firma verkauft ihr Produkt in quaderförmigen Schachteln mit den Kanten {=a*k} cm, {=b*k} cm und {=c*k} cm (Abbildung). Sie erwägt eine würfelförmige Schachtel mit gleichem Volumen."),
    parts: [
      N(2, { unit: "cm³", answer: "a * b * c * k * k * k", text: T("Kutunun hacmi kaç cm³'tür?", "What is the volume of the box, in cm³?", "Wie groß ist das Volumen der Schachtel in cm³?"),
        solution: T("{=a*k} · {=b*k} · {=c*k} = {=a*b*c*k*k*k} cm³.", "{=a*k} · {=b*k} · {=c*k} = {=a*b*c*k*k*k} cm³.", "{=a*k} · {=b*k} · {=c*k} = {=a*b*c*k*k*k} cm³.") }),
      N(2, { unit: "cm²", answer: "2 * (a * b + a * c + b * c) * k * k", text: T("Bir kutu için (üst üste binme yok sayılarak) kaç cm² karton gerekir?", "How many cm² of cardboard does one box need (ignore overlaps)?", "Wie viele cm² Karton braucht eine Schachtel (ohne Überlappung)?"),
        solution: T("2 · ({=a*k}·{=b*k} + {=a*k}·{=c*k} + {=b*k}·{=c*k}) = {=2*(a*b+a*c+b*c)*k*k} cm².", "2 · ({=a*k}·{=b*k} + {=a*k}·{=c*k} + {=b*k}·{=c*k}) = {=2*(a*b+a*c+b*c)*k*k} cm².", "2 · ({=a*k}·{=b*k} + {=a*k}·{=c*k} + {=b*k}·{=c*k}) = {=2*(a*b+a*c+b*c)*k*k} cm².") }),
      N(2, { unit: "cm", answer: "e * k", text: T("Aynı hacimli küpün bir ayrıtı kaç cm olur?", "What is the edge of the cube with the same volume, in cm?", "Wie lang ist die Kante des volumengleichen Würfels in cm?"),
        solution: T("∛{=a*b*c*k*k*k} = {=e*k} cm.", "∛{=a*b*c*k*k*k} = {=e*k} cm.", "∛{=a*b*c*k*k*k} = {=e*k} cm.") }),
      N(3, { unit: "cm²", answer: "2 * (a * b + a * c + b * c) * k * k - 6 * e * e * k * k", text: T("Küp kutuya geçilirse kutu başına kaç cm² karton tasarruf edilir?", "How many cm² of cardboard per box are saved with the cube?", "Wie viele cm² Karton spart man je Schachtel mit dem Würfel?"),
        solution: T("Küp yüzeyi 6 · {=e*k}² = {=6*e*e*k*k} cm²; tasarruf {=2*(a*b+a*c+b*c)*k*k} − {=6*e*e*k*k} = {=(2*(a*b+a*c+b*c)-6*e*e)*k*k} cm².", "Cube surface 6 · {=e*k}² = {=6*e*e*k*k} cm²; saving {=2*(a*b+a*c+b*c)*k*k} − {=6*e*e*k*k} = {=(2*(a*b+a*c+b*c)-6*e*e)*k*k} cm².", "Würfeloberfläche 6 · {=e*k}² = {=6*e*e*k*k} cm²; Ersparnis {=2*(a*b+a*c+b*c)*k*k} − {=6*e*e*k*k} = {=(2*(a*b+a*c+b*c)-6*e*e)*k*k} cm².") }),
      TX(T("Şirket karton tasarrufuna rağmen uzun ve ince kutuyu neden tercih edebilir? İki gerekçe yazınız ve küpün karton açısından üstünlüğünü belirtiniz.", "Why might the company still prefer the long box despite the saving? Give two reasons and state the advantage of the cube in cardboard.", "Warum könnte die Firma trotz der Ersparnis die längliche Schachtel bevorzugen? Nenne zwei Gründe und den Vorteil des Würfels beim Karton."),
        T("Eşit hacimli dikdörtgenler prizmaları içinde en küçük yüzey alanı küptedir; bu yüzden küp en az kartonu kullanır ({=(2*(a*b+a*c+b*c)-6*e*e)*k*k} cm² daha az). Yine de uzun kutu elde tutmayı kolaylaştırabilir, raf yüzünde daha büyük görünür ya da ürünün biçimine uyar; küpe geçmek ürünün sığmamasına yol açabilir.", "Among cuboids of equal volume the cube has the smallest surface, so it uses the least cardboard ({=(2*(a*b+a*c+b*c)-6*e*e)*k*k} cm² less). The long box may still be easier to hold, show a larger face on the shelf or fit the shape of the product.", "Unter volumengleichen Quadern hat der Würfel die kleinste Oberfläche, braucht also den wenigsten Karton ({=(2*(a*b+a*c+b*c)-6*e*e)*k*k} cm² weniger). Die längliche Schachtel kann dennoch griffiger sein, im Regal größer wirken oder zur Form des Produkts passen."),
        T("Küpün eşit hacimde en az yüzeye sahip olduğunu belirtir.", "States that the cube has the least surface for a given volume.", "Gibt an, dass der Würfel bei gleichem Volumen die kleinste Oberfläche hat."),
        T("Uzun kutu için geçerli bir gerekçe yazar.", "Gives a valid reason for the long box.", "Nennt einen gültigen Grund für die längliche Schachtel."),
        T("İkinci ve farklı bir gerekçe yazar.", "Gives a second, different reason.", "Nennt einen zweiten, anderen Grund.")),
    ],
  };
  const KONSERVE = {
    vars: { r: { min: 3, max: 6 }, h: { min: 8, max: 15 } },
    where: ["h >= 2 * r"],
    text: metin("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindir biçimindeki konserve kutularının (şekil) altısı, 3 sıra hâlinde ikişer tane olacak biçimde dikdörtgenler prizması biçimindeki bir koliye sıkıca yerleştiriliyor. π = 3 alınız.",
      "Six cylindrical cans with base radius {r} cm and height {h} cm (figure) are packed tightly, 3 rows of 2, into a cuboid carton. Take π = 3.",
      "Sechs zylinderförmige Dosen mit Radius {r} cm und Höhe {h} cm (Abbildung) werden in 3 Reihen zu je 2 dicht in einen quaderförmigen Karton gepackt. Verwende π = 3."),
    parts: [
      N(2, { unit: "cm³", answer: "3 * r * r * h", text: T("Bir konserve kutusunun hacmi kaç cm³'tür?", "What is the volume of one can, in cm³?", "Wie groß ist das Volumen einer Dose in cm³?"),
        solution: T("π · r² · h = 3 · {r}² · {h} = {=3*r*r*h} cm³.", "π · r² · h = 3 · {r}² · {h} = {=3*r*r*h} cm³.", "π · r² · h = 3 · {r}² · {h} = {=3*r*r*h} cm³.") }),
      N(2, { unit: "cm²", answer: "6 * r * h", text: T("Bir kutunun yan yüzünü tam kaplayan etiketin alanı kaç cm²'dir?", "What is the area of a label covering the side of one can, in cm²?", "Wie groß ist das Etikett, das den Mantel einer Dose bedeckt, in cm²?"),
        solution: T("2π · r · h = 6 · {r} · {h} = {=6*r*h} cm².", "2π · r · h = 6 · {r} · {h} = {=6*r*h} cm².", "2π · r · h = 6 · {r} · {h} = {=6*r*h} cm².") }),
      N(2, { unit: "cm³", answer: "24 * r * r * h", text: T("Koli hacmi kaç cm³'tür?", "What is the volume of the carton, in cm³?", "Wie groß ist das Volumen des Kartons in cm³?"),
        solution: T("Koli ayrıtları {=6*r} cm, {=4*r} cm, {h} cm: hacim {=24*r*r*h} cm³.", "The carton measures {=6*r} cm, {=4*r} cm, {h} cm: volume {=24*r*r*h} cm³.", "Der Karton misst {=6*r} cm, {=4*r} cm, {h} cm: Volumen {=24*r*r*h} cm³.") }),
      N(3, { unit: "cm³", answer: "6 * r * r * h", text: T("Kolide kutuların dışında kalan boşluk kaç cm³'tür?", "What volume of the carton is not filled by cans, in cm³?", "Wie groß ist der Hohlraum im Karton außerhalb der Dosen in cm³?"),
        solution: T("{=24*r*r*h} − 6 · {=3*r*r*h} = {=6*r*r*h} cm³.", "{=24*r*r*h} − 6 · {=3*r*r*h} = {=6*r*r*h} cm³.", "{=24*r*r*h} − 6 · {=3*r*r*h} = {=6*r*r*h} cm³.") }),
      TX(T("Kutuların yarıçapı ve buna uygun koli iki katına çıkarılırsa (yükseklik aynı) boşluğun koli hacmine oranı değişir mi? Gerekçesiyle açıklayınız.", "If the radius of the cans, and the carton accordingly, is doubled (same height), does the fraction of empty space change? Justify.", "Ändert sich der Anteil des Hohlraums, wenn der Dosenradius und entsprechend der Karton verdoppelt werden (gleiche Höhe)? Begründe."),
        T("Değişmez. Yarıçap iki katına çıkınca hem koli hacmi hem kutuların toplam hacmi 4 katına çıkar; boşluk da 4 katına çıkar ve oran {=6*r*r*h} / {=24*r*r*h} = 1/4 olarak kalır. Oran yalnız dairenin içine yazıldığı karenin alanına oranına (π/4) bağlıdır.", "No. Doubling the radius multiplies both the carton and the cans by 4, so the empty space is also 4 times larger and the fraction {=6*r*r*h} / {=24*r*r*h} = 1/4 is unchanged. It depends only on the ratio of a circle to its circumscribed square (π/4).", "Nein. Bei doppeltem Radius werden Karton und Dosen 4-mal so groß, also auch der Hohlraum; der Anteil {=6*r*r*h} / {=24*r*r*h} = 1/4 bleibt. Er hängt nur vom Verhältnis Kreis zu umschriebenem Quadrat (π/4) ab."),
        T("Oranın değişmediğini söyler.", "States that the fraction does not change.", "Gibt an, dass der Anteil gleich bleibt."),
        T("Koli ve kutu hacimlerinin aynı oranda (4 kat) arttığını belirtir.", "Notes that carton and cans grow by the same factor 4.", "Merkt an, dass Karton und Dosen um denselben Faktor 4 wachsen."),
        T("Boşluk oranını 1/4 olarak hesaplar.", "Computes the empty fraction as 1/4.", "Berechnet den Anteil 1/4.")),
    ],
  };
  const KULAH = {
    vars: { j: { values: [1, 3, 4, 5] }, k: { min: 1, max: 2 }, r: "pick(j, 3, 5, 6, 4, 8)", h: "pick(j, 4, 12, 8, 3, 6)", l: "pick(j, 5, 13, 10, 5, 10)", n: { values: [50, 100, 150, 200, 250] } },
    where: ["h * k <= 26", "r * k <= 12"],
    text: metin("Bir dondurmacı, taban yarıçapı {=r*k} cm, yüksekliği {=h*k} cm olan dik koni biçiminde külahlar (şekil) hazırlıyor; {n} adet külah sipariş edecektir. Külahın ağzı açıktır. π = 3 alınız.",
      "An ice-cream maker uses right cone cups with base radius {=r*k} cm and height {=h*k} cm (figure) and orders {n} of them. The cup is open at the top. Take π = 3.",
      "Eine Eisdiele nutzt Waffeltüten in Form eines geraden Kegels mit Radius {=r*k} cm und Höhe {=h*k} cm (Abbildung) und bestellt {n} Stück. Die Tüte ist oben offen. Verwende π = 3."),
    parts: [
      N(2, { unit: "cm", answer: "l * k", text: T("Külahın ana doğrusu kaç cm'dir?", "What is the slant height of the cone, in cm?", "Wie lang ist die Mantellinie in cm?"),
        solution: T("ℓ² = {=r*k}² + {=h*k}² = {=l*l*k*k}, ℓ = {=l*k} cm.", "ℓ² = {=r*k}² + {=h*k}² = {=l*l*k*k}, ℓ = {=l*k} cm.", "s² = {=r*k}² + {=h*k}² = {=l*l*k*k}, s = {=l*k} cm.") }),
      N(2, { unit: "cm³", answer: "r * r * h * k * k * k", text: T("Bir külah kaç cm³ dondurma alır (ağza kadar)?", "How many cm³ of ice cream does one cone hold, up to the rim?", "Wie viele cm³ Eis fasst eine Tüte bis zum Rand?"),
        solution: T("V = π r² h ÷ 3 = {=r*k}² · {=h*k} = {=r*r*h*k*k*k} cm³.", "V = π r² h ÷ 3 = {=r*k}² · {=h*k} = {=r*r*h*k*k*k} cm³.", "V = π r² h ÷ 3 = {=r*k}² · {=h*k} = {=r*r*h*k*k*k} cm³.") }),
      N(2, { unit: "cm²", answer: "n * 3 * r * l * k * k", text: T("{n} külahın yapımında toplam kaç cm² kâğıt kullanılır?", "How many cm² of paper are used for the {n} cones?", "Wie viele cm² Papier braucht man für die {n} Tüten?"),
        solution: T("Bir külah: π r ℓ = 3 · {=r*k} · {=l*k} = {=3*r*l*k*k} cm²; toplam {=n*3*r*l*k*k} cm².", "One cone: π r ℓ = 3 · {=r*k} · {=l*k} = {=3*r*l*k*k} cm²; total {=n*3*r*l*k*k} cm².", "Eine Tüte: π r s = 3 · {=r*k} · {=l*k} = {=3*r*l*k*k} cm²; insgesamt {=n*3*r*l*k*k} cm².") }),
      N(2, { unit: "°", decimals: 1, answer: "360 * r / l", text: T("Külahın yan yüzü açılınca oluşan daire diliminin merkez açısı kaç derecedir?", "What is the central angle of the sector obtained by unrolling the cone, in degrees?", "Wie groß ist der Mittelpunktswinkel des abgewickelten Mantels in Grad?"),
        solution: T("Merkez açı = 360 · r ÷ ℓ = 360 · {=r*k} ÷ {=l*k} = {=360*r/l}°.", "Central angle = 360 · r ÷ ℓ = 360 · {=r*k} ÷ {=l*k} = {=360*r/l}°.", "Mittelpunktswinkel = 360 · r ÷ s = 360 · {=r*k} ÷ {=l*k} = {=360*r/l}°.") }),
      TX(T("Külaha yarıçapı külahın taban yarıçapına eşit küre biçimli bir dondurma topu konuyor. Top tamamen erirse (hacim değişmeden) külahtan taşar mı? Açıklayınız.", "A ball of ice cream with the same radius as the cone is put on it. If it melts completely (same volume), does it overflow? Explain.", "Auf die Tüte wird eine Eiskugel mit dem Radius der Tüte gesetzt. Läuft sie über, wenn sie ganz schmilzt (gleiches Volumen)? Erkläre."),
        T("Kürenin hacmi (4/3)π r³ = {=4*r*r*r*k*k*k} cm³, külahın hacmi π r² h ÷ 3 = {=r*r*h*k*k*k} cm³'tür. {=4*r*r*r*k*k*k} {if:4 * r <= h|≤|&gt;} {=r*r*h*k*k*k} olduğundan top {if:4 * r <= h|taşmaz|taşar}.", "The sphere has volume (4/3)π r³ = {=4*r*r*r*k*k*k} cm³, the cone π r² h ÷ 3 = {=r*r*h*k*k*k} cm³. Since {=4*r*r*r*k*k*k} {if:4 * r <= h|≤|&gt;} {=r*r*h*k*k*k}, it {if:4 * r <= h|does not overflow|overflows}.", "Die Kugel hat das Volumen (4/3)π r³ = {=4*r*r*r*k*k*k} cm³, der Kegel π r² h ÷ 3 = {=r*r*h*k*k*k} cm³. Wegen {=4*r*r*r*k*k*k} {if:4 * r <= h|≤|&gt;} {=r*r*h*k*k*k} läuft sie {if:4 * r <= h|nicht über|über}."),
        T("Kürenin hacmini {=4*r*r*r*k*k*k} cm³ olarak bulur.", "Finds the sphere volume {=4*r*r*r*k*k*k} cm³.", "Bestimmt das Kugelvolumen {=4*r*r*r*k*k*k} cm³."),
        T("Koni hacmiyle karşılaştırır.", "Compares it with the cone volume.", "Vergleicht es mit dem Kegelvolumen."),
        T("Taşma durumunu doğru sonuçlandırır.", "Draws the correct conclusion about overflow.", "Zieht den richtigen Schluss zum Überlaufen.")),
    ],
  };
  const CADIR = {
    vars: { j: { min: 1, max: 5 }, k: { min: 2, max: 5 }, u: "pick(j, 3, 5, 6, 8, 12)", h: "pick(j, 4, 12, 8, 6, 5)", s: "pick(j, 5, 13, 10, 10, 13)", f: { values: [120, 150, 200, 250] } },
    where: ["2 * u * k <= 60", "h * k <= 40", "h * k >= 12"],
    text: metin("Bir kamp firması, taban ayrıtı {=2*u*k} dm, yüksekliği {=h*k} dm olan kare dik piramit biçimli çadırlar (şekil) üretiyor. Dört yan yüz brezentle kaplanacak, taban kaplanmayacaktır. Brezentin metrekaresi {f} TL'dir (1 m² = 100 dm²).",
      "A camping firm makes tents shaped as right square pyramids with base edge {=2*u*k} dm and height {=h*k} dm (figure). The four lateral faces are covered in canvas, the base is not. Canvas costs {f} TL per m² (1 m² = 100 dm²).",
      "Eine Campingfirma fertigt Zelte in Form gerader quadratischer Pyramiden mit Grundkante {=2*u*k} dm und Höhe {=h*k} dm (Abbildung). Die vier Seitenflächen werden mit Zeltstoff bespannt, der Boden nicht. Der Stoff kostet {f} TL je m² (1 m² = 100 dm²)."),
    parts: [
      N(2, { unit: "dm", answer: "s * k", text: T("Bir yan yüzün yüksekliği kaç dm'dir?", "What is the height of a lateral face, in dm?", "Wie groß ist die Höhe einer Seitenfläche in dm?"),
        solution: T("s² = {=h*k}² + {=u*k}² = {=s*s*k*k}, s = {=s*k} dm.", "s² = {=h*k}² + {=u*k}² = {=s*s*k*k}, s = {=s*k} dm.", "s² = {=h*k}² + {=u*k}² = {=s*s*k*k}, s = {=s*k} dm.") }),
      N(2, { unit: "dm²", answer: "4 * u * s * k * k", text: T("Bir çadır için kaç dm² brezent gerekir?", "How many dm² of canvas does one tent need?", "Wie viele dm² Stoff braucht ein Zelt?"),
        solution: T("4 · ½ · {=2*u*k} · {=s*k} = {=4*u*s*k*k} dm².", "4 · ½ · {=2*u*k} · {=s*k} = {=4*u*s*k*k} dm².", "4 · ½ · {=2*u*k} · {=s*k} = {=4*u*s*k*k} dm².") }),
      N(2, { unit: "TL", decimals: 2, answer: "4 * u * s * k * k * f / 100", text: T("Bir çadırın brezent maliyeti kaç TL'dir?", "What is the canvas cost of one tent, in TL?", "Was kostet der Stoff für ein Zelt in TL?"),
        solution: T("{=4*u*s*k*k} dm² = {=4*u*s*k*k/100} m²; {=4*u*s*k*k/100} · {f} = {=4*u*s*k*k*f/100} TL.", "{=4*u*s*k*k} dm² = {=4*u*s*k*k/100} m²; {=4*u*s*k*k/100} · {f} = {=4*u*s*k*k*f/100} TL.", "{=4*u*s*k*k} dm² = {=4*u*s*k*k/100} m²; {=4*u*s*k*k/100} · {f} = {=4*u*s*k*k*f/100} TL.") }),
      N(3, { unit: "dm³", kesir: true, answer: "4 * u * u * h * k * k * k / 3", text: T("Çadırın iç hacmi kaç dm³'tür? (Kesir olarak yazabilirsiniz.)", "What is the volume inside the tent, in dm³? (You may give a fraction.)", "Wie groß ist das Innenvolumen des Zelts in dm³? (Ein Bruch ist erlaubt.)"),
        solution: T("V = ⅓ · {=2*u*k}² · {=h*k} = {=4*u*u*h*k*k*k/3:k} dm³.", "V = ⅓ · {=2*u*k}² · {=h*k} = {=4*u*u*h*k*k*k/3:k} dm³.", "V = ⅓ · {=2*u*k}² · {=h*k} = {=4*u*u*h*k*k*k/3:k} dm³.") }),
      TX(T("Taban aynı kalmak üzere yükseklik iki katına çıkarılırsa çadırın hacmi ve brezent alanı kaç katına çıkar? Açıklayınız.", "If the height is doubled with the same base, by what factors do the volume and canvas area change? Explain.", "Wie ändern sich Volumen und Stofffläche, wenn bei gleicher Grundfläche die Höhe verdoppelt wird? Erkläre."),
        T("Hacim ⅓ · taban · yükseklik olduğundan tam 2 katına çıkar. Brezent alanı yan yüz yüksekliği s = √(h² + u²) ile orantılıdır; h iki katına çıkınca s = √({=4*h*h*k*k} + {=u*u*k*k}) olur ve bu {=2*s*k} dm'den küçüktür. Bu yüzden brezent alanı 2 katından az artar.", "Volume is ⅓ · base · height, so it exactly doubles. The canvas is proportional to the face height s = √(h² + u²); doubling h gives √({=4*h*h*k*k} + {=u*u*k*k}), which is less than {=2*s*k} dm, so the canvas less than doubles.", "Das Volumen ist ⅓ · Grundfläche · Höhe und verdoppelt sich genau. Die Stofffläche ist zur Seitenhöhe s = √(h² + u²) proportional; bei doppeltem h ist sie √({=4*h*h*k*k} + {=u*u*k*k}), also kleiner als {=2*s*k} dm, die Fläche wird weniger als doppelt so groß."),
        T("Hacmin 2 katına çıktığını gerekçeler.", "Justifies that the volume doubles.", "Begründet, dass sich das Volumen verdoppelt."),
        T("Yeni yan yüz yüksekliğini Pisagor bağıntısıyla yazar.", "Writes the new face height with Pythagoras.", "Schreibt die neue Seitenhöhe mit Pythagoras."),
        T("Brezent alanının 2 katından az arttığını söyler.", "States that the canvas less than doubles.", "Gibt an, dass die Stofffläche weniger als doppelt so groß wird.")),
    ],
  };
  const TUP = {
    vars: { r: { min: 3, max: 7 }, n: { min: 3, max: 9 } },
    where: ["r * n <= 42"],
    text: metin("Yarıçapı {r} cm olan {n} küre biçimindeki top, tabanının yarıçapı {r} cm olan silindir biçimindeki bir tüpe üst üste, boşluk bırakmadan (uçlarda kapaklara değecek biçimde) yerleştiriliyor (şekil).",
      "{n} balls of radius {r} cm are stacked in a cylindrical tube of radius {r} cm so that the column just touches both lids (figure).",
      "{n} Kugeln mit Radius {r} cm werden in eine zylinderförmige Röhre mit Radius {r} cm übereinander gestapelt, sodass die Säule beide Deckel berührt (Abbildung)."),
    parts: [
      N(2, { unit: "cm", answer: "2 * r * n", text: T("Tüpün yüksekliği kaç cm'dir?", "What is the height of the tube, in cm?", "Wie hoch ist die Röhre in cm?"),
        solution: T("Her top {=2*r} cm yer kaplar: {n} · {=2*r} = {=2*r*n} cm.", "Each ball takes {=2*r} cm: {n} · {=2*r} = {=2*r*n} cm.", "Jeder Ball nimmt {=2*r} cm ein: {n} · {=2*r} = {=2*r*n} cm.") }),
      N(2, { answer: "2 * r * r * r * n", text: T("Tüpün hacmi kπ cm³ ise k kaçtır?", "If the volume of the tube is kπ cm³, what is k?", "Wenn das Volumen der Röhre kπ cm³ ist, wie groß ist k?"),
        solution: T("π · {r}² · {=2*r*n} = {=2*r*r*r*n}π cm³.", "π · {r}² · {=2*r*n} = {=2*r*r*r*n}π cm³.", "π · {r}² · {=2*r*n} = {=2*r*r*r*n}π cm³.") }),
      N(3, { kesir: true, answer: "4 * r * r * r * n / 3", text: T("Topların toplam hacmi mπ cm³ ise m kaçtır? (Kesir olarak yazabilirsiniz.)", "If the total volume of the balls is mπ cm³, what is m? (You may give a fraction.)", "Wenn die Kugeln zusammen mπ cm³ haben, wie groß ist m? (Ein Bruch ist erlaubt.)"),
        solution: T("{n} · (4/3)π · {r}³ = {=4*r*r*r*n/3:k}π cm³.", "{n} · (4/3)π · {r}³ = {=4*r*r*r*n/3:k}π cm³.", "{n} · (4/3)π · {r}³ = {=4*r*r*r*n/3:k}π cm³.") }),
      N(2, { answer: "4 * r * r * n", text: T("Tüpün yan yüzünü kaplayan etiketin alanı pπ cm² ise p kaçtır?", "If the label round the tube has area pπ cm², what is p?", "Wenn das Etikett um die Röhre pπ cm² groß ist, wie groß ist p?"),
        solution: T("2π · {r} · {=2*r*n} = {=4*r*r*n}π cm².", "2π · {r} · {=2*r*n} = {=4*r*r*n}π cm².", "2π · {r} · {=2*r*n} = {=4*r*r*n}π cm².") }),
      TX(T("Tüpte toplar dışında kalan boşluğun tüp hacmine oranı top sayısına ya da yarıçapa bağlı mıdır? Gerekçesiyle açıklayınız.", "Does the fraction of the tube not occupied by balls depend on the number of balls or on the radius? Justify.", "Hängt der Anteil des Hohlraums in der Röhre von der Ballzahl oder vom Radius ab? Begründe."),
        T("Bağlı değildir. Her top, yarıçapı r ve yüksekliği 2r olan bir silindir dilimindedir: top hacmi (4/3)π r³, dilim hacmi 2π r³ olup oran 2/3, boşluk oranı 1/3'tür. n tane dilim yan yana olduğundan n ve r sadeleşir; burada topların hacmi {=4*r*r*r*n/3:k}π, tüpünki {=2*r*r*r*n}π olup boşluk oranı 1/3 çıkar.", "No. Each ball sits in a cylindrical slice of radius r and height 2r: ball (4/3)π r³, slice 2π r³, so the ratio is 2/3 and the empty fraction 1/3. n cancels and so does r; here the balls have {=4*r*r*r*n/3:k}π and the tube {=2*r*r*r*n}π, giving 1/3 empty.", "Nein. Jeder Ball liegt in einem Zylinderstück mit Radius r und Höhe 2r: Ball (4/3)π r³, Stück 2π r³, Verhältnis 2/3, Hohlraum 1/3. n und r kürzen sich; hier haben die Bälle {=4*r*r*r*n/3:k}π, die Röhre {=2*r*r*r*n}π, also 1/3 Hohlraum."),
        T("Oranın n ve r'den bağımsız olduğunu söyler.", "States that the fraction depends on neither n nor r.", "Gibt an, dass der Anteil weder von n noch von r abhängt."),
        T("Tek top ve dilim üzerinden gerekçe verir.", "Argues with one ball and its slice.", "Argumentiert mit einem Ball und seinem Stück."),
        T("Boşluk oranını 1/3 olarak bulur.", "Finds the empty fraction 1/3.", "Bestimmt den Anteil 1/3.")),
    ],
  };
  add({ id: "yazili-mat-10-kati-ambalaj", type: "yazili", level: 3, ...KUTU, scenarios: [{}, KONSERVE, KULAH, CADIR, TUP] });

  // ---------- 8) Katı cisim yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps) => ({ vars: { ...vars, ...FL }, where, text, statements, steps });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const sb = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  SEKIL["mat-10-kati-yargi"] = [
    // benzer prizmalar
    (v, f) => {
      const s = f.svg(320, 170), kare = (x0, k, e) => {
        const W = v.a * k, D = v.b * k * 0.5, H = v.c * k, y0 = 130;
        const A = [x0, y0], B2 = [x0 + W, y0], E = [x0, y0 - H], Fp = [x0 + W, y0 - H], C = [x0 + W + D, y0 - D * 0.6], G = [x0 + W + D, y0 - H - D * 0.6], Hh = [x0 + D, y0 - H - D * 0.6];
        s.add(f.poly([A, B2, Fp, E], "obj"), f.poly([B2, C, G, Fp], "obj"), f.poly([E, Fp, G, Hh], "obj"), f.text(x0 + W / 2, y0 + 18, e, { size: 12 }));
      };
      const kk = Math.min(100 / (v.q * v.c), 120 / (v.q * (v.a + v.b * 0.5)));
      kare(26, kk * v.p, v.a * v.p + " cm"); kare(166, kk * v.q, v.a * v.q + " cm");
      return s;
    },
    // piramit ve prizma
    (v, f) => {
      const s = f.svg(320, 180), k = Math.min(100 / v.h, 90 / v.a), a = v.a * k, h = v.h * k, d = a * 0.35, y0 = 140;
      const solid = (x0, pir) => {
        const A = [x0, y0], B2 = [x0 + a, y0], C = [x0 + a + d, y0 - d * 0.6], D = [x0 + d, y0 - d * 0.6];
        if (pir) {
          const T2 = [x0 + (a + d) / 2, y0 - d * 0.3 - h];
          s.add(f.poly([A, B2, T2], "obj"), f.poly([B2, C, T2], "obj"), f.line(D[0], D[1], T2[0], T2[1], "dash"), f.line(A[0], A[1], D[0], D[1], "dash"), f.line(D[0], D[1], C[0], C[1], "dash"));
        } else {
          const E = [A[0], A[1] - h], Fp = [B2[0], B2[1] - h], G = [C[0], C[1] - h], Hh = [D[0], D[1] - h];
          s.add(f.poly([A, B2, Fp, E], "obj"), f.poly([B2, C, G, Fp], "obj"), f.poly([E, Fp, G, Hh], "obj"), f.line(D[0], D[1], Hh[0], Hh[1], "dash"), f.line(A[0], A[1], D[0], D[1], "dash"), f.line(D[0], D[1], C[0], C[1], "dash"));
        }
        s.add(f.text(x0 + a / 2, y0 + 18, v.a + " cm", { size: 12 }));
      };
      solid(30, false); solid(190, true);
      s.add(f.text(160, 172, L(f, "yükseklikler: ", "heights: ", "Höhen: ") + v.h + " cm", { size: 12 }));
      return s;
    },
    // dönel cisim
    (v, f) => {
      const s = f.svg(320, 200), k = Math.min(130 / v.p, 90 / v.q), x0 = 110, y0 = 160, P = v.p * k, Q = v.q * k;
      s.add(f.line(x0, 14, x0, 182, "dash"), f.poly([[x0, y0], [x0 + Q, y0], [x0, y0 - P]], "liq"), f.line(x0, y0, x0 + Q, y0, "ln thick"), f.line(x0 + Q, y0, x0, y0 - P, "ln thick"), f.line(x0, y0 - P, x0, y0, "ln thick"));
      s.add(f.text(x0 - 8, y0 - P / 2, v.p + " cm", { size: 12, a: "end" }), f.text(x0 + Q / 2, y0 + 16, v.q + " cm", { size: 12 }), f.text(x0 + Q / 2 + 14, y0 - P / 2 - 4, v.m + " cm", { size: 12, a: "start" }), f.text(x0 + 10, 20, L(f, "dönme ekseni", "axis of rotation", "Drehachse"), { size: 11, a: "start" }));
      return s;
    },
    // küre kesiti
    (v, f) => {
      const s = f.svg(320, 210), R = 86, cx = 150, cy = 104, k = R / v.R, y = cy + v.u * k, rr = Math.sqrt(v.R * v.R - v.u * v.u) * k;
      s.add(f.circle(cx, cy, R, "obj"), f.path(`M${cx - rr},${y} A${rr},${rr * 0.25} 0 0 0 ${cx + rr},${y}`, "ln thick"), f.path(`M${cx - rr},${y} A${rr},${rr * 0.25} 0 0 1 ${cx + rr},${y}`, "dash"));
      s.add(f.line(cx, cy, cx, y, "dash"), f.line(cx, cy, cx + rr, y, "thin"), f.circle(cx, cy, 3, "dot"), f.circle(cx, y, 3, "dot"));
      s.add(f.text(cx - 8, (cy + y) / 2 + 4, v.u + " cm", { size: 12, a: "end", halo: true }), f.text(cx + rr / 2 + 12, (cy + y) / 2 - 6, "R = " + v.R + " cm", { size: 12, a: "start", halo: true }));
      return s;
    },
    // silindir
    (v, f) => kati(f, { tur: "silindir", r: v.r, h: v.h, etR: v.r + " cm", etH: v.h + " cm" }),
  ];
  const KY = [
    yargi({ i: { min: 1, max: 6 }, p: "pick(i, 1, 1, 2, 2, 3, 3)", q: "pick(i, 2, 3, 3, 5, 4, 5)", a: { min: 3, max: 6 }, b: { min: 2, max: 5 }, c: { min: 3, max: 7 } }, ["a != b", "b != c"],
      T("Ayrıtları {=a*p} cm, {=b*p} cm, {=c*p} cm olan bir dikdörtgenler prizması ile ayrıtları {=a*q} cm, {=b*q} cm, {=c*q} cm olan bir prizma benzerdir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "A cuboid with edges {=a*p} cm, {=b*p} cm, {=c*p} cm is similar to one with edges {=a*q} cm, {=b*q} cm, {=c*q} cm (figure). Examine the statements below.",
        "Ein Quader mit den Kanten {=a*p} cm, {=b*p} cm, {=c*p} cm ist ähnlich zu einem mit {=a*q} cm, {=b*q} cm, {=c*q} cm (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Küçük prizmanın yüzey alanının büyüğünkine oranı {=(s1*p*p + (1-s1)*p*q)/(q*q):k} olur.", "The surface areas are in the ratio {=(s1*p*p + (1-s1)*p*q)/(q*q):k} (small to large).", "Das Verhältnis der Oberflächen (klein zu groß) ist {=(s1*p*p + (1-s1)*p*q)/(q*q):k}.", "s1 == 1"),
        B("Küçük prizmanın hacminin büyüğünkine oranı {=(s2*p*p*p + (1-s2)*p*p*q)/(q*q*q):k} olur.", "The volumes are in the ratio {=(s2*p*p*p + (1-s2)*p*p*q)/(q*q*q):k} (small to large).", "Das Verhältnis der Volumina (klein zu groß) ist {=(s2*p*p*p + (1-s2)*p*p*q)/(q*q*q):k}.", "s2 == 1"),
        B("Büyük prizmanın cisim köşegeni, küçüğünkinin {=(s3*q + (1-s3)*(q+1))/p:k} katıdır.", "The space diagonal of the large cuboid is {=(s3*q + (1-s3)*(q+1))/p:k} times that of the small one.", "Die Raumdiagonale des großen Quaders ist das {=(s3*q + (1-s3)*(q+1))/p:k}-Fache der kleinen.", "s3 == 1")],
      L3(["Benzerlik oranı {=p/q:k}.", "Alanlar oranı ({=p/q:k})² = {=p*p/(q*q):k}; hacimler oranı ({=p/q:k})³ = {=p*p*p/(q*q*q):k}.", "Uzunluklar (köşegen dâhil) {=q/p:k} katıdır."],
        ["The similarity ratio is {=p/q:k}.", "Areas: ({=p/q:k})² = {=p*p/(q*q):k}; volumes: ({=p/q:k})³ = {=p*p*p/(q*q*q):k}.", "Lengths (including diagonals) differ by the factor {=q/p:k}."],
        ["Das Ähnlichkeitsverhältnis ist {=p/q:k}.", "Flächen: ({=p/q:k})² = {=p*p/(q*q):k}; Volumina: ({=p/q:k})³ = {=p*p*p/(q*q*q):k}.", "Längen (auch Diagonalen) unterscheiden sich um den Faktor {=q/p:k}."])),
    yargi({ j: { min: 1, max: 4 }, m: { min: 1, max: 8 }, u: "pick(j, 3, 5, 8, 12)", a: "2 * m * pick(j, 3, 5, 8, 12)", h: "m * pick(j, 4, 12, 6, 5)", s: "m * pick(j, 5, 13, 10, 13)" }, ["a <= 120", "h <= 80"],
      T("Taban ayrıtı {a} cm, yüksekliği {h} cm olan bir kare dik prizma ile taban ayrıtı ve yüksekliği aynı olan bir kare dik piramit veriliyor; piramidin yan yüz yüksekliği {s} cm'dir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "A right square prism with base edge {a} cm and height {h} cm and a right square pyramid with the same base edge and height are given; the face height of the pyramid is {s} cm (figure). Examine the statements below.",
        "Gegeben sind eine gerade quadratische Säule mit Grundkante {a} cm und Höhe {h} cm und eine gerade quadratische Pyramide mit gleicher Grundkante und Höhe; die Seitenhöhe der Pyramide ist {s} cm (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Piramidin hacmi prizmanın hacminin {=1/(3-s1):k} kadarıdır.", "The pyramid's volume is {=1/(3-s1):k} of the prism's.", "Das Pyramidenvolumen ist {=1/(3-s1):k} des Säulenvolumens.", "s1 == 0"),
        B("Taban ayrıtı aynı, yüksekliği {=(3-s2)*h} cm olan bir kare piramidin hacmi prizmanın hacmine eşittir.", "A square pyramid with the same base edge and height {=(3-s2)*h} cm has the same volume as the prism.", "Eine quadratische Pyramide mit gleicher Grundkante und Höhe {=(3-s2)*h} cm hat dasselbe Volumen wie die Säule.", "s2 == 0"),
        B(`Piramidin yanal alanı, prizmanın yanal alanından ${sb("s3", "küçüktür", "büyüktür")}.`, `The pyramid's lateral area is ${sb("s3", "smaller", "larger")} than the prism's.`, `Die Mantelfläche der Pyramide ist ${sb("s3", "kleiner", "größer")} als die der Säule.`, "(s3 == 1 && s < 2 * h) || (s3 == 0 && s > 2 * h)")],
      L3(["Piramidin hacmi ⅓ · taban · yükseklik: prizmanın ⅓ katı.", "Eşit hacim için piramidin yüksekliği 3 · {h} = {=3*h} cm olmalıdır.", "Yanal alanlar: piramit 4 · ½ · {a} · {s} = {=2*a*s} cm², prizma 4 · {a} · {h} = {=4*a*h} cm²."],
        ["A pyramid has volume ⅓ · base · height: one third of the prism.", "Equal volume needs pyramid height 3 · {h} = {=3*h} cm.", "Lateral areas: pyramid 4 · ½ · {a} · {s} = {=2*a*s} cm², prism 4 · {a} · {h} = {=4*a*h} cm²."],
        ["Die Pyramide hat ⅓ · Grundfläche · Höhe: ein Drittel der Säule.", "Gleiches Volumen verlangt die Pyramidenhöhe 3 · {h} = {=3*h} cm.", "Mantelflächen: Pyramide 4 · ½ · {a} · {s} = {=2*a*s} cm², Säule 4 · {a} · {h} = {=4*a*h} cm²."])),
    yargi({ j: { min: 1, max: 4 }, k: { min: 1, max: 8 }, p: "k * pick(j, 4, 12, 8, 6)", q: "k * pick(j, 3, 5, 6, 8)", m: "k * pick(j, 5, 13, 10, 10)" }, ["p <= 96", "q <= 64"],
      T("Dik kenarları {p} cm ve {q} cm, hipotenüsü {m} cm olan bir dik üçgen, uzunluğu {p} cm olan dik kenarı etrafında 360° döndürülüyor (şekil). Aşağıdaki yargıları inceleyiniz.",
        "A right triangle with legs {p} cm and {q} cm and hypotenuse {m} cm is rotated through 360° about the leg of length {p} cm (figure). Examine the statements below.",
        "Ein rechtwinkliges Dreieck mit den Katheten {p} cm und {q} cm und der Hypotenuse {m} cm wird um 360° um die Kathete der Länge {p} cm gedreht (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Oluşan cismin taban yarıçapı {=s1*q + (1-s1)*p} cm, yüksekliği {=s1*p + (1-s1)*q} cm'dir.", "The solid has base radius {=s1*q + (1-s1)*p} cm and height {=s1*p + (1-s1)*q} cm.", "Der Körper hat den Grundradius {=s1*q + (1-s1)*p} cm und die Höhe {=s1*p + (1-s1)*q} cm.", "s1 == 1"),
        B("Oluşan cismin hacmi {=(s2*q*q*p + (1-s2)*p*p*q)/3:k}π cm³'tür.", "The volume of the solid is {=(s2*q*q*p + (1-s2)*p*p*q)/3:k}π cm³.", "Das Volumen des Körpers ist {=(s2*q*q*p + (1-s2)*p*p*q)/3:k}π cm³.", "s2 == 1"),
        B("Oluşan cismin yanal alanı {=(s3*q + (1-s3)*p)*m}π cm²'dir.", "The lateral area of the solid is {=(s3*q + (1-s3)*p)*m}π cm².", "Die Mantelfläche des Körpers ist {=(s3*q + (1-s3)*p)*m}π cm².", "s3 == 1")],
      L3(["Koni oluşur: taban yarıçapı {q} cm, yükseklik {p} cm, ana doğru {m} cm.", "V = ⅓ · π · {q}² · {p} = {=q*q*p/3:k}π cm³.", "Yanal alan = π · r · ℓ = π · {q} · {m} = {=q*m}π cm²."],
        ["A cone results: base radius {q} cm, height {p} cm, slant height {m} cm.", "V = ⅓ · π · {q}² · {p} = {=q*q*p/3:k}π cm³.", "Lateral area = π · r · s = π · {q} · {m} = {=q*m}π cm²."],
        ["Es entsteht ein Kegel: Radius {q} cm, Höhe {p} cm, Mantellinie {m} cm.", "V = ⅓ · π · {q}² · {p} = {=q*q*p/3:k}π cm³.", "Mantelfläche = π · r · s = π · {q} · {m} = {=q*m}π cm²."])),
    yargi({ j: { min: 1, max: 6 }, k: { min: 1, max: 6 }, R: "k * pick(j, 5, 5, 10, 13, 13, 17)", u: "k * pick(j, 3, 4, 6, 5, 12, 8)", r0: "k * pick(j, 4, 3, 8, 12, 5, 15)" }, ["R <= 80"],
      T("Yarıçapı {R} cm olan bir küre, merkezden {u} cm uzaklıktaki bir düzlemle kesiliyor (şekil). Aşağıdaki yargıları inceleyiniz.",
        "A sphere of radius {R} cm is cut by a plane {u} cm from its centre (figure). Examine the statements below.",
        "Eine Kugel mit Radius {R} cm wird von einer Ebene geschnitten, die {u} cm vom Mittelpunkt entfernt ist (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Kesitin yarıçapı {=s1*r0 + (1-s1)*(R-u)} cm'dir.", "The radius of the cross-section is {=s1*r0 + (1-s1)*(R-u)} cm.", "Der Radius des Schnittkreises ist {=s1*r0 + (1-s1)*(R-u)} cm.", "s1 == 1"),
        B("Kesitin alanı {=s2*r0*r0 + (1-s2)*(R*R - u)}π cm²'dir.", "The area of the cross-section is {=s2*r0*r0 + (1-s2)*(R*R - u)}π cm².", "Die Schnittfläche ist {=s2*r0*r0 + (1-s2)*(R*R - u)}π cm².", "s2 == 1"),
        B(`Düzlem merkezden uzaklaştırılırsa kesitin alanı ${sb("s3", "küçülür", "büyür")}.`, `If the plane moves farther from the centre, the cross-section ${sb("s3", "shrinks", "grows")}.`, `Rückt die Ebene weiter vom Mittelpunkt weg, so wird die Schnittfläche ${sb("s3", "kleiner", "größer")}.`, "s3 == 1")],
      L3(["Kesit bir dairedir: r² + {u}² = {R}², r = {r0} cm.", "Alan = π r² = {=r0*r0}π cm².", "r² = R² − d² olduğundan d büyüdükçe kesit küçülür."],
        ["The cross-section is a circle: r² + {u}² = {R}², r = {r0} cm.", "Area = π r² = {=r0*r0}π cm².", "Since r² = R² − d², the section shrinks as d grows."],
        ["Der Schnitt ist ein Kreis: r² + {u}² = {R}², r = {r0} cm.", "Fläche = π r² = {=r0*r0}π cm².", "Wegen r² = R² − d² wird der Schnitt mit wachsendem d kleiner."])),
    yargi({ r: { min: 2, max: 8 }, h: { min: 5, max: 14 } }, ["h != r"],
      T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan bir dik silindir veriliyor (şekil). Aşağıdaki yargıları inceleyiniz.",
        "A right cylinder with base radius {r} cm and height {h} cm is given (figure). Examine the statements below.",
        "Gegeben ist ein gerader Zylinder mit Radius {r} cm und Höhe {h} cm (Abbildung). Prüfe die folgenden Aussagen."),
      [B("Yan yüzün açınımı, kenarları {=(1+s1)*r}π cm ve {h} cm olan bir dikdörtgendir.", "The lateral surface unrolls into a rectangle with sides {=(1+s1)*r}π cm and {h} cm.", "Der Mantel lässt sich zu einem Rechteck mit den Seiten {=(1+s1)*r}π cm und {h} cm abwickeln.", "s1 == 1"),
        B("Silindirin eksenini içeren bir düzlemle alınan kesitin alanı {=(1+s2)*r*h} cm² olur.", "A cross-section by a plane containing the axis has area {=(1+s2)*r*h} cm².", "Der Schnitt mit einer Ebene durch die Achse hat die Fläche {=(1+s2)*r*h} cm².", "s2 == 1"),
        B("Yükseklik aynı kalıp yarıçap iki katına çıkarılırsa hacim {=2+2*s3} katına çıkar.", "If the radius is doubled and the height kept, the volume becomes {=2+2*s3} times as large.", "Verdoppelt man den Radius bei gleicher Höhe, wird das Volumen {=2+2*s3}-mal so groß.", "s3 == 1")],
      L3(["Açınımın bir kenarı taban çevresidir: 2π · {r} = {=2*r}π cm.", "Eksenel kesit {=2*r} cm × {h} cm dikdörtgendir: {=2*r*h} cm².", "V = π r² h olduğundan yarıçap 2 katına çıkınca hacim 4 katına çıkar."],
        ["One side of the net is the circumference: 2π · {r} = {=2*r}π cm.", "The axial section is a {=2*r} cm × {h} cm rectangle: {=2*r*h} cm².", "V = π r² h, so doubling r multiplies the volume by 4."],
        ["Eine Seite der Abwicklung ist der Umfang: 2π · {r} = {=2*r}π cm.", "Der Achsenschnitt ist ein Rechteck {=2*r} cm × {h} cm: {=2*r*h} cm².", "V = π r² h: bei doppeltem r vervierfacht sich das Volumen."])),
  ];
  add({ id: "mat-10-kati-yargi", type: "statements", level: 2, ...KY[0], scenarios: [{}, ...KY.slice(1)] });

  // ---------- 9) Temel uygulamalar ----------
  SEKIL["mat-10-kati-kolay"] = [
    (v, f) => kati(f, { tur: "prizma", a: v.a, b: v.a, c: v.h, etA: v.a + " dm", etC: v.h + " dm" }),
    (v, f) => kati(f, { tur: "silindir", r: v.r, h: v.h, etR: v.r + " cm", etH: v.h + " cm" }),
    (v, f) => {
      // huni: ters çevrilmiş koni
      const s = f.svg(300, 200), k = Math.min(100 / v.r, 130 / v.h), R = v.r * k, H = v.h * k, cx = 150, y = 34, ry = R * 0.2;
      s.add(f.path(`M${cx - R},${y} L${cx},${y + H} L${cx + R},${y} A${R},${ry} 0 0 1 ${cx - R},${y} Z`, "obj"), f.path(`M${cx - R},${y} A${R},${ry} 0 0 1 ${cx + R},${y}`, "ln"));
      s.add(f.line(cx, y, cx + R, y, "thin"), f.circle(cx, y, 3, "dot"), f.text(cx + R / 2, y - 6, v.r + " cm", { size: 12, halo: true }), f.text(cx + R / 2 + 14, y + H / 2 + 4, v.l + " cm", { size: 12, halo: true, a: "start" }));
      return s;
    },
    (v, f) => kati(f, { tur: "piramit", a: v.a, h: v.h, etA: v.a + " cm", etH: v.h + " cm" }),
    (v, f) => kati(f, { tur: "kure", etR: v.r + " cm", H: 180 }),
  ];
  const KK = [
    K({ a: { min: 3, max: 9 }, h: { min: 10, max: 30 }, x: "4 * a * h", d1: "a * a * h", d2: "4 * a * h + 2 * a * a", d3: "2 * a * h", d4: "4 * a * h + a * a" }, [],
      T("Taban ayrıtı {a} dm, yüksekliği {h} dm olan kare dik prizma biçimindeki bir sütunun yalnız yan yüzleri boyanacaktır (şekil). Boyanacak alan kaç dm²'dir?",
        "Only the side faces of a square prism column with base edge {a} dm and height {h} dm are to be painted (figure). What area is painted, in dm²?",
        "An einer Säule in Form einer quadratischen Säule mit Grundkante {a} dm und Höhe {h} dm werden nur die Seitenflächen gestrichen (Abbildung). Wie groß ist die Fläche in dm²?"),
      L3(["Yanal alan 4 eş dikdörtgendir: 4 · {a} · {h} = {x} dm²."], ["The lateral surface is 4 equal rectangles: 4 · {a} · {h} = {x} dm²."], ["Der Mantel sind 4 gleiche Rechtecke: 4 · {a} · {h} = {x} dm²."]), { unit: "dm²" }),
    K({ r: { min: 3, max: 8 }, h: { min: 7, max: 15 }, x: "r * r * h", d1: "2 * r * h", d2: "r * h", d3: "4 * r * r * h", d4: "2 * r * (r + h)" }, [],
      T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindir biçimindeki bir kupa (şekil) ağzına kadar doldurulduğunda kπ cm³ sıvı alıyor. k kaçtır?",
        "A cylindrical mug with base radius {r} cm and height {h} cm (figure) holds kπ cm³ when filled to the rim. What is k?",
        "Eine zylinderförmige Tasse hat den Radius {r} cm und die Höhe {h} cm (Abbildung). Sie fasst kπ cm³. Wie groß ist k?"),
      L3(["V = π · r² · h = π · {r}² · {h} = {x}π cm³, k = {x}."], ["V = π · r² · h = π · {r}² · {h} = {x}π cm³, k = {x}."], ["V = π · r² · h = π · {r}² · {h} = {x}π cm³, k = {x}."])),
    K({ j: { min: 1, max: 5 }, k: { min: 1, max: 6 }, r: "k * pick(j, 3, 5, 6, 8, 7)", h: "k * pick(j, 4, 12, 8, 15, 24)", l: "k * pick(j, 5, 13, 10, 17, 25)", x: "r * l", d1: "r * h", d2: "2 * r * l", d3: "r * (r + l)", d4: "r * r" }, ["r <= 48", "l <= 102"],
      T("Ağzının yarıçapı {r} cm, ana doğrusu {l} cm olan koni biçimindeki bir huni yapılıyor; yalnız yan yüz için kâğıt kullanılıyor (şekil). Gereken kâğıdın alanı kπ cm² ise k kaçtır?",
        "A cone-shaped funnel with mouth radius {r} cm and slant height {l} cm is made from paper used only for its side surface (figure). The paper needed has area kπ cm². What is k?",
        "Ein kegelförmiger Trichter mit Öffnungsradius {r} cm und Mantellinie {l} cm wird aus Papier gefertigt, das nur den Mantel bildet (Abbildung). Die Papierfläche ist kπ cm². Wie groß ist k?"),
      L3(["Koninin yanal alanı π · r · ℓ = π · {r} · {l} = {x}π cm², k = {x}."], ["The lateral area of a cone is π · r · s = π · {r} · {l} = {x}π cm², k = {x}."], ["Die Mantelfläche eines Kegels ist π · r · s = π · {r} · {l} = {x}π cm², k = {x}."])),
    K({ a: { values: [3, 6, 9, 12] }, h: { min: 4, max: 14 }, x: "a * a * h / 3", d1: "a * a * h", d2: "a * h / 3", d3: "a * a * h / 2", d4: "4 * a * h / 3" }, [],
      T("Taban ayrıtı {a} cm, yüksekliği {h} cm olan kare dik piramit biçimli cam bir kâğıt ağırlığı yapılıyor (şekil). Bu ağırlık için kaç cm³ cam gerekir?",
        "A glass paperweight is shaped like a right square pyramid with base edge {a} cm and height {h} cm (figure). How many cm³ of glass are needed?",
        "Ein Briefbeschwerer aus Glas hat die Form einer geraden quadratischen Pyramide mit Grundkante {a} cm und Höhe {h} cm (Abbildung). Wie viele cm³ Glas braucht man?"),
      L3(["V = ⅓ · a² · h = ⅓ · {a}² · {h} = {x} cm³."], ["V = ⅓ · a² · h = ⅓ · {a}² · {h} = {x} cm³."], ["V = ⅓ · a² · h = ⅓ · {a}² · {h} = {x} cm³."]), { unit: "cm³" }),
    K({ r: { min: 4, max: 30 }, x: "4 * r * r", d1: "4 * r * r * r / 3", d2: "2 * r * r", d3: "r * r", d4: "4 * r" }, ["r != 3"],
      T("Yarıçapı {r} cm olan küre biçimli bir lambanın dış yüzeyinin tamamı cam ile kaplanacaktır (şekil). Gereken cam alanı kπ cm² ise k kaçtır?",
        "The whole outer surface of a spherical lamp of radius {r} cm is to be covered with glass (figure). The area needed is kπ cm². What is k?",
        "Die gesamte Außenfläche einer kugelförmigen Lampe mit Radius {r} cm wird mit Glas bedeckt (Abbildung). Die Fläche ist kπ cm². Wie groß ist k?"),
      L3(["Küre yüzeyi 4π r² = 4π · {r}² = {x}π cm², k = {x}."], ["The surface of a sphere is 4π r² = 4π · {r}² = {x}π cm², k = {x}."], ["Die Kugeloberfläche ist 4π r² = 4π · {r}² = {x}π cm², k = {x}."])),
  ];
  add({ id: "mat-10-kati-kolay", level: 1, ...KK[0], scenarios: [{}, ...KK.slice(1)] });
})();
