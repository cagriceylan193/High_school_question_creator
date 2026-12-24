// FİZİK · Manyetizma (11. sınıf, açık uçlu) — k11p2 (#174): kütle spektrometresinde izotopların ayrılması
// (hız, yörünge yarıçapı, filmdeki iz aralığı, yarım tur süresi) ve akım makarasının içindeki alan, bir sarımdan
// geçen akı, istenen alan için gereken akım ve durum değişimi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k11p2.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;

  // ---------- şekil: hız seçici ya da hızlandırıcı → yarık → B bölgesinde yarım çember → film ----------
  const spekFig = (f, v, o) => {
    const s = f.svg(340, 220), x0 = 46, yF = 72, rp = 126;
    const cx = x0 + rp, ly = yF + rp / 2;
    for (let x = 30; x < 334; x += 28) for (let y = 92; y < 216; y += 26) {
      const d = Math.hypot(x - cx, y - yF);
      if (Math.abs(d - rp) < 9 || (Math.abs(x - cx) < 34 && Math.abs(y - ly) < 12) || (x > 296 && y > 190)) continue;
      s.add(f.text(x, y, "×", { cls: "mut" }));
    }
    s.add(f.line(14, yF, x0 - 6, yF, "ln thick"), f.line(x0 + 6, yF, 334, yF, "ln thick"),
      f.text(330, yF - 8, FC(f, "fotoğraf filmi", "photographic film", "Fotoplatte"), { a: "end", cls: "mut", halo: true }),
      f.text(322, 206, "B", { cls: "b", halo: true }));
    if (o.secici) {
      s.add(f.rect(x0 - 22, 10, 6, 50, "obj", 1), f.rect(x0 + 16, 10, 6, 50, "obj", 1), f.arrow(x0 - 14, 46, x0 + 14, 46, "acc", 6),
        f.text(x0 - 30, 26, "+", { cls: "b" }), f.text(x0 + 30, 26, "−", { cls: "b" }), f.text(x0 + 32, 50, "E", { a: "start", cls: "b", halo: true }),
        f.text(x0 + 32, 12, "B₁", { a: "start", cls: "b", halo: true }), f.text(x0 - 9, 24, "×", { cls: "mut", size: 10 }), f.text(x0 + 9, 24, "×", { cls: "mut", size: 10 }));
    } else {
      s.add(f.line(x0 - 28, 18, x0 - 4, 18, "ln thick"), f.line(x0 + 4, 18, x0 + 28, 18, "ln thick"),
        f.line(x0 - 28, 52, x0 - 4, 52, "ln thick"), f.line(x0 + 4, 52, x0 + 28, 52, "ln thick"),
        f.text(x0 + 34, 18, "+", { a: "start", cls: "b" }), f.text(x0 + 34, 52, "−", { a: "start", cls: "b" }), f.text(x0 + 48, 36, "U", { a: "start", cls: "b", halo: true }));
    }
    s.add(f.dot(x0, 6, 3), f.line(x0, 8, x0, yF, "ln"), f.arrow(x0, 60, x0, 70, "ln", 6),
      f.path(`M${x0},${yF} A${rp},${rp} 0 0 0 ${x0 + 2 * rp},${yF}`, "ln"), f.arrow(x0 + rp - 2, yF + rp, x0 + rp + 10, yF + rp, "ln", 7),
      f.dot(x0 + 2 * rp, yF, 3.5), f.text(cx, ly, o.iz, { cls: "b", halo: true }));
    return s;
  };
  const vEx = "hs * E * 1000 / B1 + (1 - hs) * sqrt(2 * z * 1.6e-19 * U / (A1 * 1.66e-27))";
  const v2Ex = "hs * E * 1000 / B1 + (1 - hs) * sqrt(2 * z * 1.6e-19 * U / (A2 * 1.66e-27))";
  const r1Ex = "A1 * 1.66e-27 * (" + vEx + ") / (z * 1.6e-19 * B)";
  const r2Ex = "A2 * 1.66e-27 * (" + v2Ex + ") / (z * 1.6e-19 * B)";

  const SABIT = { tr: "(e = 1,6·10⁻¹⁹ C, 1 u = 1,66·10⁻²⁷ kg; iyon kütlesini kütle numarası × 1 u alınız.)", en: "(e = 1.6·10⁻¹⁹ C, 1 u = 1.66·10⁻²⁷ kg; take the ion mass as mass number × 1 u.)", de: "(e = 1,6·10⁻¹⁹ C, 1 u = 1,66·10⁻²⁷ kg; nimm als Ionenmasse Massenzahl × 1 u.)" };
  const tx = (tr, en, de) => X((w) => w(tr + " " + SABIT.tr, en + " " + SABIT.en, de + " " + SABIT.de));

  QB.add({
    id: "fiz11-manyetizma-kutle-spektrometresi-acik", subject: "fizik", topic: "manyetizma", grade: 11, level: 3,
    aile: "k11p2-kutle-spektrometresi", outcome: "FİZ.11.2.8",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "·10⁵ m/s", answer: "(" + vEx + ") / 100000", decimals: 2,
        text: L3("Kütle numarası {A1} olan iyonların alana giriş hızı nedir?", "What is the speed of the ions with mass number {A1} as they enter the field?", "Mit welcher Geschwindigkeit treten die Ionen mit der Massenzahl {A1} in das Feld ein?"),
        partial: [{ points: 1, text: L3("Hız seçicide qE = qvB₁ ya da hızlandırmada qU = ½mv² eşitliğini kurar.", "Sets up qE = qvB₁ for the velocity selector or qU = ½mv² for the acceleration.", "Stellt qE = qvB₁ (Geschwindigkeitsfilter) bzw. qU = ½mv² (Beschleunigung) auf.") }],
        solution: L3("{if:hs == 1|Sapmadan geçmek için qE = qvB₁: v = E / B₁ = {E}·10³ / {B1}|qU = ½mv²: v = √(2qU / m) = √(2 · {z} · 1,6·10⁻¹⁹ · {U} / ({A1} · 1,66·10⁻²⁷))} = {=(" + vEx + ")/100000:3}·10⁵ m/s.", "{if:hs == 1|To pass undeflected qE = qvB₁: v = E / B₁ = {E}·10³ / {B1}|qU = ½mv²: v = √(2qU / m) = √(2 · {z} · 1.6·10⁻¹⁹ · {U} / ({A1} · 1.66·10⁻²⁷))} = {=(" + vEx + ")/100000:3}·10⁵ m/s.", "{if:hs == 1|Unabgelenkt gilt qE = qvB₁: v = E / B₁ = {E}·10³ / {B1}|qU = ½mv²: v = √(2qU / m) = √(2 · {z} · 1,6·10⁻¹⁹ · {U} / ({A1} · 1,66·10⁻²⁷))} = {=(" + vEx + ")/100000:3}·10⁵ m/s.") },
      { kind: "number", points: 2, unit: "cm", answer: "100 * " + r1Ex, decimals: 1,
        text: L3("Bu iyonların manyetik alandaki yörünge yarıçapı nedir?", "What is the radius of the path of these ions in the magnetic field?", "Wie groß ist der Bahnradius dieser Ionen im Magnetfeld?"),
        solution: L3("qvB = mv²/r → r = mv / (qB) = {A1} · 1,66·10⁻²⁷ · {=" + vEx + ":0} / ({z} · 1,6·10⁻¹⁹ · {B}) = {=100*" + r1Ex + ":2} cm.", "qvB = mv²/r → r = mv / (qB) = {A1} · 1.66·10⁻²⁷ · {=" + vEx + ":0} / ({z} · 1.6·10⁻¹⁹ · {B}) = {=100*" + r1Ex + ":2} cm.", "qvB = mv²/r → r = mv / (qB) = {A1} · 1,66·10⁻²⁷ · {=" + vEx + ":0} / ({z} · 1,6·10⁻¹⁹ · {B}) = {=100*" + r1Ex + ":2} cm.") },
      { kind: "number", points: 3, unit: "mm", answer: "2000 * (" + r2Ex + " - " + r1Ex + ")", decimals: 1,
        text: L3("Aynı elementin kütle numarası {A2} olan izotopu da aynı düzenekten geçiyor. İki izotopun filmde bıraktığı izler arasındaki uzaklık nedir?", "The isotope of the same element with mass number {A2} goes through the same apparatus. How far apart are the marks the two isotopes leave on the film?", "Das Isotop desselben Elements mit der Massenzahl {A2} durchläuft dieselbe Anordnung. Wie weit liegen die Spuren der beiden Isotope auf der Fotoplatte auseinander?"),
        partial: [{ points: 1, text: L3("İzin yarığa uzaklığının çap (2r) olduğunu belirtir.", "States that the mark's distance from the slit is the diameter (2r).", "Erkennt, dass der Abstand der Spur vom Spalt der Durchmesser (2r) ist.") }],
        solution: L3("{if:hs == 1|Hız seçici iki izotopa aynı hızı verir|Hızlandırma sonrası ağır izotop daha yavaştır: v₂ = {=(" + v2Ex + ")/100000:3}·10⁵ m/s}; r₂ = {=100*" + r2Ex + ":2} cm. İz, yarıktan 2r uzakta olduğundan aralık = 2(r₂ − r₁) = {=2000*(" + r2Ex + " - " + r1Ex + "):2} mm.", "{if:hs == 1|The velocity selector gives both isotopes the same speed|After acceleration the heavier isotope is slower: v₂ = {=(" + v2Ex + ")/100000:3}·10⁵ m/s}; r₂ = {=100*" + r2Ex + ":2} cm. Each mark lies 2r from the slit, so the gap is 2(r₂ − r₁) = {=2000*(" + r2Ex + " - " + r1Ex + "):2} mm.", "{if:hs == 1|Der Geschwindigkeitsfilter gibt beiden Isotopen dieselbe Geschwindigkeit|Nach der Beschleunigung ist das schwerere Isotop langsamer: v₂ = {=(" + v2Ex + ")/100000:3}·10⁵ m/s}; r₂ = {=100*" + r2Ex + ":2} cm. Jede Spur liegt 2r vom Spalt entfernt, also beträgt der Abstand 2(r₂ − r₁) = {=2000*(" + r2Ex + " - " + r1Ex + "):2} mm.") },
      { kind: "number", points: 2, unit: "μs", answer: "3.14 * A1 * 1.66e-27 / (z * 1.6e-19 * B) * 1000000", decimals: 2,
        text: L3("Kütle numarası {A1} olan bir iyon, yarıktan girdikten kaç mikrosaniye sonra filme çarpar? (π = 3,14)", "How many microseconds after passing the slit does an ion with mass number {A1} hit the film? (π = 3.14)", "Wie viele Mikrosekunden nach dem Spalt trifft ein Ion mit der Massenzahl {A1} auf die Fotoplatte? (π = 3,14)"),
        solution: L3("İyon yarım tur atar: t = πr / v = πm / (qB) = 3,14 · {A1} · 1,66·10⁻²⁷ / ({z} · 1,6·10⁻¹⁹ · {B}) = {=3.14*A1*1.66e-27/(z*1.6e-19*B)*1000000:3} μs. Süre hıza bağlı değildir.", "The ion makes half a turn: t = πr / v = πm / (qB) = 3.14 · {A1} · 1.66·10⁻²⁷ / ({z} · 1.6·10⁻¹⁹ · {B}) = {=3.14*A1*1.66e-27/(z*1.6e-19*B)*1000000:3} μs. The time does not depend on the speed.", "Das Ion legt einen halben Umlauf zurück: t = πr / v = πm / (qB) = 3,14 · {A1} · 1,66·10⁻²⁷ / ({z} · 1,6·10⁻¹⁹ · {B}) = {=3.14*A1*1.66e-27/(z*1.6e-19*B)*1000000:3} μs. Die Zeit hängt nicht von der Geschwindigkeit ab.") },
    ],
    scenarios: [
      { // k1 karbon-12/13, hız seçici
        vars: { hs: "1", z: "1", A1: "12", A2: "13", U: "1", E: { values: [80, 100, 120] }, B1: { values: [0.4, 0.5] }, B: { values: [0.4, 0.5] } },
        figure: (v, f) => spekFig(f, v, { secici: true, iz: "¹²C⁺" }),
        text: tx("Bir arkeometri laboratuvarında eski bir kemik örneğindeki karbonun izotop oranı ölçülüyor. Tek yüklü (+e) karbon-12 iyonları, elektrik alanı E = {E} kN/C ve manyetik alanı B₁ = {B1} T olan bir hız seçiciden sapmadan geçip yarıktan, sayfa düzleminden içeri yönlü B = {B} T büyüklüğündeki düzgün alana dik giriyor ve yarım çember çizip filme çarpıyor. Örnekteki karbon-13 iyonları da aynı hız seçiciden geçer. Aşağıdaki soruları cevaplayınız.",
          "An archaeometry laboratory measures the carbon isotope ratio in an old bone sample. Singly charged (+e) carbon-12 ions pass undeflected through a velocity selector with electric field E = {E} kN/C and magnetic field B₁ = {B1} T, then go through the slit at right angles into a uniform field of B = {B} T pointing into the page, trace a semicircle and hit the film. The sample's carbon-13 ions go through the same velocity selector. Answer the questions below.",
          "Ein Archäometrielabor misst das Kohlenstoff-Isotopenverhältnis einer alten Knochenprobe. Einfach geladene (+e) Kohlenstoff-12-Ionen durchlaufen unabgelenkt einen Geschwindigkeitsfilter mit E = {E} kN/C und B₁ = {B1} T, treten dann durch den Spalt senkrecht in ein homogenes Feld B = {B} T ein, das in die Zeichenebene zeigt, beschreiben einen Halbkreis und treffen die Fotoplatte. Die Kohlenstoff-13-Ionen der Probe durchlaufen denselben Filter. Beantworte die folgenden Fragen."),
      },
      { // k2 neon-20/22, hızlandırma
        vars: { hs: "0", z: "1", A1: "20", A2: "22", E: "0", B1: "1", U: { values: [1000, 2000] }, B: { values: [0.2, 0.25, 0.3] } },
        figure: (v, f) => spekFig(f, v, { secici: false, iz: "²⁰Ne⁺" }),
        text: tx("Neon gazının iki izotopu olduğu ilk kez kütle spektrometresiyle gösterilmiştir. Bu deneyi tekrarlayan bir düzenekte durgun hâldeki tek yüklü (+e) neon-20 iyonları U = {U} V gerilim altında hızlandırılıyor, yarıktan geçip sayfa düzleminden içeri yönlü B = {B} T büyüklüğündeki alana dik giriyor. Neon-22 iyonları da durgun hâlden aynı gerilimle hızlandırılır. Aşağıdaki soruları cevaplayınız.",
          "The fact that neon gas has two isotopes was first shown with a mass spectrometer. In an apparatus repeating this experiment, singly charged (+e) neon-20 ions start from rest and are accelerated through U = {U} V, then pass the slit and enter at right angles a field of B = {B} T pointing into the page. Neon-22 ions are accelerated from rest through the same voltage. Answer the questions below.",
          "Dass Neongas zwei Isotope hat, wurde zuerst mit einem Massenspektrometer gezeigt. In einem Aufbau, der diesen Versuch wiederholt, werden einfach geladene (+e) Neon-20-Ionen aus der Ruhe mit U = {U} V beschleunigt, treten durch den Spalt und gelangen senkrecht in ein Feld B = {B} T, das in die Zeichenebene zeigt. Neon-22-Ionen werden aus der Ruhe mit derselben Spannung beschleunigt. Beantworte die folgenden Fragen."),
      },
      { // k3 klor-35/37, hız seçici, daha güçlü alan
        vars: { hs: "1", z: "1", A1: "35", A2: "37", U: "1", E: { values: [150, 200] }, B1: { values: [0.4, 0.5] }, B: { values: [0.6, 0.8, 1] } },
        figure: (v, f) => spekFig(f, v, { secici: true, iz: "³⁵Cl⁺" }),
        text: tx("İçme suyu tesisinin kalite laboratuvarı, sudaki klorun izotop dağılımını inceliyor. Tek yüklü (+e) klor-35 ve klor-37 iyonları önce bir hız seçiciden geçiriliyor (E = {E} kN/C, B₁ = {B1} T); yalnızca sapmadan geçenler yarıktan, sayfa düzleminden içeri yönlü B = {B} T büyüklüğündeki ikinci alana girer. Aşağıdaki sorularda önce klor-35 iyonlarını ele alınız.",
          "The quality laboratory of a drinking-water plant studies the isotope mix of the chlorine in the water. Singly charged (+e) chlorine-35 and chlorine-37 ions are first sent through a velocity selector (E = {E} kN/C, B₁ = {B1} T); only the undeflected ones pass the slit into a second field of B = {B} T pointing into the page. In the questions below, consider the chlorine-35 ions first.",
          "Das Qualitätslabor eines Trinkwasserwerks untersucht die Isotopenzusammensetzung des Chlors im Wasser. Einfach geladene (+e) Chlor-35- und Chlor-37-Ionen laufen zuerst durch einen Geschwindigkeitsfilter (E = {E} kN/C, B₁ = {B1} T); nur die unabgelenkten gelangen durch den Spalt in ein zweites Feld B = {B} T, das in die Zeichenebene zeigt. Betrachte in den folgenden Fragen zuerst die Chlor-35-Ionen."),
      },
      { // k4 lityum-6/7, hızlandırma, zayıf alan
        vars: { hs: "0", z: "1", A1: "6", A2: "7", E: "0", B1: "1", U: { values: [400, 500, 800] }, B: { values: [0.1, 0.15] } },
        figure: (v, f) => spekFig(f, v, { secici: false, iz: "⁶Li⁺" }),
        text: tx("Pil üreten bir fabrika, aldığı lityum hammaddesinin izotop saflığını denetliyor. Örnekten elde edilen tek yüklü (+e) lityum-6 iyonları durgun hâlden U = {U} V ile hızlandırılıp sayfa düzleminden içeri yönlü, B = {B} T büyüklüğündeki alana dik gönderiliyor; aynı işlem lityum-7 iyonlarına da uygulanıyor. Aşağıdaki soruları cevaplayınız.",
          "A battery factory checks the isotopic purity of its lithium raw material. Singly charged (+e) lithium-6 ions from the sample are accelerated from rest through U = {U} V and sent at right angles into a field of B = {B} T pointing into the page; the lithium-7 ions are treated the same way. Answer the questions below.",
          "Eine Batteriefabrik prüft die Isotopenreinheit ihres Lithiumrohstoffs. Einfach geladene (+e) Lithium-6-Ionen aus der Probe werden aus der Ruhe mit U = {U} V beschleunigt und senkrecht in ein Feld B = {B} T geschickt, das in die Zeichenebene zeigt; mit den Lithium-7-Ionen geschieht dasselbe. Beantworte die folgenden Fragen."),
      },
      { // k5 uranyum-235/238, iki kez iyonlaşmış, hız seçici
        vars: { hs: "1", z: "2", A1: "235", A2: "238", U: "1", E: { values: [240, 300] }, B1: { values: [0.5, 0.6] }, B: { values: [1, 1.2] } },
        figure: (v, f) => spekFig(f, v, { secici: true, iz: "²³⁵U²⁺" }),
        text: tx("Uranyumun izotoplarını ayırmak için geçmişte büyük kütle spektrometreleri kullanıldı. Böyle bir cihazın modelinde iki kez iyonlaşmış (+2e) uranyum-235 iyonları, E = {E} kN/C ve B₁ = {B1} T alanlı bir hız seçiciden sapmadan geçip sayfa düzleminden içeri yönlü B = {B} T büyüklüğündeki alana dik giriyor. Aynı yükteki uranyum-238 iyonları da aynı yoldan gelir. Aşağıdaki soruları cevaplayınız.",
          "Large mass spectrometers were once used to separate the isotopes of uranium. In a model of such a device, doubly ionised (+2e) uranium-235 ions pass undeflected through a velocity selector with E = {E} kN/C and B₁ = {B1} T and enter at right angles a field of B = {B} T pointing into the page. Uranium-238 ions with the same charge arrive by the same route. Answer the questions below.",
          "Früher wurden große Massenspektrometer zur Trennung der Uranisotope eingesetzt. In einem Modell eines solchen Geräts durchlaufen zweifach ionisierte (+2e) Uran-235-Ionen unabgelenkt einen Geschwindigkeitsfilter mit E = {E} kN/C und B₁ = {B1} T und treten senkrecht in ein Feld B = {B} T ein, das in die Zeichenebene zeigt. Uran-238-Ionen gleicher Ladung kommen auf demselben Weg. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // ---------- şekil: akım makarası (sarım, boy, kesit) ----------
  const makaraFig = (f, v, o) => {
    const cap = Math.sqrt((4 * v.A) / Math.PI), w = 200, h = Math.max(24, Math.min(100, (w * cap) / v.l));   // çap/boy oranı ölçekli
    const s = f.svg(340, 200), x = 60, y = 100 - h / 2;
    s.add(f.bobin(x, y, w, h, o.n || 12, { akim: 1, uclar: 22 }),
      f.path(`M${x + w},${y} A10,${h / 2} 0 1 1 ${x + w},${y + h} A10,${h / 2} 0 1 1 ${x + w},${y}`, "ghost"),
      f.line(x + w + 10, y + h / 2, x + w + 34, y + h / 2, "thin"), f.text(x + w + 38, y + h / 2, "A", { a: "start", cls: "b", halo: true }),
      f.dimH(x, x + w, y - 18, "ℓ", false, true),
      f.text(x - 12, y + h + 36, "I", { cls: "b", halo: true }), f.text(x + w / 2, y + h + 30, FC(f, "N sarım", "N turns", "N Windungen"), { cls: "b", halo: true }));
    if (o.ust) s.add(f.text(8, Math.min(18, y - 46), o.ust, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const BT = "1.2e-6 * N * I / (l / 100)";
  const degisim = {
    tr: "{if:dk == 1|Makara, sarım sayısı ve akım aynı kalacak biçimde iki kat uzunluğa açılırsa|{if:dk == 2|Akım yavaşça {=I*fI:0} A'e indirilirse|{if:dk == 3|Aynı boya iki kat sarım sarılırsa (akım aynı)|{if:dk == 4|Kesit alanı iki katı olan bir makara kullanılırsa (N, ℓ ve I aynı)|Sarım sayısı iki katına çıkarılıp akım yarıya indirilirse (boy aynı)}}}}",
    en: "{if:dk == 1|If the coil is stretched to twice its length, keeping the number of turns and the current the same|{if:dk == 2|If the current is slowly reduced to {=I*fI:0} A|{if:dk == 3|If twice as many turns are wound on the same length (same current)|{if:dk == 4|If a coil with twice the cross-sectional area is used (same N, ℓ and I)|If the number of turns is doubled and the current halved (same length)}}}}",
    de: "{if:dk == 1|Wenn die Spule bei gleicher Windungszahl und gleichem Strom auf die doppelte Länge auseinandergezogen wird|{if:dk == 2|Wenn der Strom langsam auf {=I*fI:0} A verringert wird|{if:dk == 3|Wenn auf dieselbe Länge doppelt so viele Windungen gewickelt werden (gleicher Strom)|{if:dk == 4|Wenn eine Spule mit doppelter Querschnittsfläche verwendet wird (gleiche N, ℓ und I)|Wenn die Windungszahl verdoppelt und der Strom halbiert wird (gleiche Länge)}}}}",
  };

  QB.add({
    id: "fiz11-manyetizma-makara-aki-acik", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
    aile: "k11p2-makara-aki", outcome: "FİZ.11.2.6",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "mT", answer: BT + " * cB", decimals: 1,
        text: L3("Makaranın içindeki manyetik alanın büyüklüğü nedir? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)", "What is the magnitude of the magnetic field inside the coil? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)", "Wie groß ist das Magnetfeld im Inneren der Spule? (μ₀ = 4π·10⁻⁷ T·m/A, π = 3)"),
        solution: L3("B = μ₀·N·I / ℓ = 1,2·10⁻⁶ · {N} · {I} / {=l/100:3} = {=" + BT + ":5} T.", "B = μ₀·N·I / ℓ = 1.2·10⁻⁶ · {N} · {I} / {=l/100:3} = {=" + BT + ":5} T.", "B = μ₀·N·I / ℓ = 1,2·10⁻⁶ · {N} · {I} / {=l/100:3} = {=" + BT + ":5} T.") },
      { kind: "number", points: 2, unit: "μWb", answer: BT + " * A * 0.0001 * cF", decimals: 1,
        text: L3("Makaranın bir sarımından geçen manyetik akı nedir?", "What is the magnetic flux through one turn of the coil?", "Wie groß ist der magnetische Fluss durch eine Windung der Spule?"),
        solution: L3("Φ = B·A = {=" + BT + ":5} T · {A}·10⁻⁴ m² = {=" + BT + " * A * 0.0001:7} Wb.", "Φ = B·A = {=" + BT + ":5} T · {A}·10⁻⁴ m² = {=" + BT + " * A * 0.0001:7} Wb.", "Φ = B·A = {=" + BT + ":5} T · {A}·10⁻⁴ m² = {=" + BT + " * A * 0.0001:7} Wb.") },
      { kind: "number", points: 2, unit: "A", answer: "(Bh / cB) * (l / 100) / (1.2e-6 * N)", decimals: 1,
        text: L3("Makaranın içinde {Bh} büyüklüğünde alan elde etmek için akım kaç amper olmalıdır?", "What current is needed to produce a field of {Bh} inside the coil?", "Welcher Strom ist nötig, um im Inneren der Spule ein Feld von {Bh} zu erzeugen?"),
        partial: [{ points: 1, text: L3("Alanın akımla doğru orantılı olduğunu kullanır.", "Uses the fact that the field is proportional to the current.", "Nutzt, dass das Feld proportional zum Strom ist.") }],
        solution: L3("I = B·ℓ / (μ₀·N) = {=Bh/cB:5} · {=l/100:3} / (1,2·10⁻⁶ · {N}) = {=(Bh / cB) * (l / 100) / (1.2e-6 * N):2} A.", "I = B·ℓ / (μ₀·N) = {=Bh/cB:5} · {=l/100:3} / (1.2·10⁻⁶ · {N}) = {=(Bh / cB) * (l / 100) / (1.2e-6 * N):2} A.", "I = B·ℓ / (μ₀·N) = {=Bh/cB:5} · {=l/100:3} / (1,2·10⁻⁶ · {N}) = {=(Bh / cB) * (l / 100) / (1.2e-6 * N):2} A.") },
      { kind: "select", points: 1,
        text: X((w) => w(degisim.tr + ", makaranın içindeki manyetik alan nasıl değişir?", degisim.en + ", how does the magnetic field inside the coil change?", degisim.de + ", wie ändert sich das Magnetfeld im Inneren der Spule?")),
        change: { before: "N * I / l", after: "N * fN * I * fI / (l * fl)" },
        solution: L3("B = μ₀·N·I / ℓ yalnızca birim boydaki sarım sayısına ve akıma bağlıdır; kesit alanı alanı değiştirmez (yalnızca akıyı değiştirir). Önce N·I/ℓ = {=N*I/l:2}, sonra {=N*fN*I*fI/(l*fl):2}.", "B = μ₀·N·I / ℓ depends only on the turns per unit length and the current; the cross-section does not change the field (only the flux). Before N·I/ℓ = {=N*I/l:2}, after {=N*fN*I*fI/(l*fl):2}.", "B = μ₀·N·I / ℓ hängt nur von der Windungszahl pro Länge und vom Strom ab; der Querschnitt ändert das Feld nicht (nur den Fluss). Vorher N·I/ℓ = {=N*I/l:2}, nachher {=N*fN*I*fI/(l*fl):2}.") },
    ],
    scenarios: [
      { // k1 lab makarası, boy iki katına
        vars: { cB: "1000", cF: "1000000", dk: "1", fN: "1", fI: "1", fl: "2", N: { values: [300, 400, 600] }, l: { values: [20, 30] }, I: { values: [2, 3] }, A: { values: [10, 12] }, Bh: "12" },
        parts: [{ decimals: 2 }, { decimals: 2 }, { text: L3("Makaranın içinde 12 mT büyüklüğünde alan elde etmek için akım kaç amper olmalıdır?", "What current is needed to produce a field of 12 mT inside the coil?", "Welcher Strom ist nötig, um im Inneren der Spule ein Feld von 12 mT zu erzeugen?") }, {}],
        figure: (v, f) => makaraFig(f, v, { n: 14, ust: FC(f, "laboratuvar makarası", "laboratory coil", "Laborspule") }),
        text: X((w) => w("Okul laboratuvarındaki yaylı bir makarada N = {N} sarım vardır; makaranın boyu ℓ = {l} cm, kesit alanı A = {A} cm²'dir ve makaradan I = {I} A akım geçmektedir. Makaranın boyu çapına göre çok büyüktür. Aşağıdaki soruları cevaplayınız.",
          "A spring-like coil in a school laboratory has N = {N} turns; its length is ℓ = {l} cm, its cross-sectional area A = {A} cm², and a current of I = {I} A flows through it. The coil is much longer than its diameter. Answer the questions below.",
          "Eine federartige Spule im Schullabor hat N = {N} Windungen; ihre Länge beträgt ℓ = {l} cm, ihre Querschnittsfläche A = {A} cm², und es fließt ein Strom von I = {I} A. Die Spule ist viel länger als ihr Durchmesser. Beantworte die folgenden Fragen.")),
      },
      { // k2 MR mıknatısı (T, Wb), akım azaltılıyor
        vars: { cB: "1", cF: "1", dk: "2", fN: "1", fI: "0.5", fl: "1", N: { values: [4000, 5000] }, l: { values: [150, 200] }, I: { values: [300, 400] }, A: { values: [2500, 3000] }, Bh: "1.5" },
        parts: [{ unit: "T", decimals: 2 }, { unit: "Wb", decimals: 2 }, { decimals: 0, text: L3("Makaranın içinde 1,5 T büyüklüğünde alan elde etmek için akım kaç amper olmalıdır?", "What current is needed to produce a field of 1.5 T inside the coil?", "Welcher Strom ist nötig, um im Inneren der Spule ein Feld von 1,5 T zu erzeugen?") }, {}],
        figure: (v, f) => makaraFig(f, v, { n: 18, ust: FC(f, "MR cihazının süperiletken makarası", "superconducting coil of an MRI scanner", "supraleitende Spule eines MRT-Geräts") }),
        text: X((w) => w("Bir MR cihazının süperiletken makarası, ℓ = {l} cm boyunda ve A = {A} cm² kesit alanlı bir silindir üzerine sarılmış N = {N} sarımdan oluşur; makaradan I = {I} A akım geçmektedir. Makarayı uzun bir makara gibi düşününüz. Aşağıdaki soruları cevaplayınız; alanı tesla, akıyı weber cinsinden veriniz.",
          "The superconducting coil of an MRI scanner consists of N = {N} turns wound on a cylinder of length ℓ = {l} cm and cross-sectional area A = {A} cm²; a current of I = {I} A flows through it. Treat it as a long coil. Answer the questions below; give the field in tesla and the flux in weber.",
          "Die supraleitende Spule eines MRT-Geräts besteht aus N = {N} Windungen auf einem Zylinder der Länge ℓ = {l} cm mit der Querschnittsfläche A = {A} cm²; durch sie fließt ein Strom von I = {I} A. Betrachte sie als lange Spule. Beantworte die folgenden Fragen; gib das Feld in Tesla und den Fluss in Weber an.")),
      },
      { // k3 elektromanyetik kapı kilidi, sarım iki katına
        vars: { cB: "1000", cF: "1000000", dk: "3", fN: "2", fI: "1", fl: "1", N: { values: [800, 1000] }, l: { values: [4, 5] }, I: { values: [0.2, 0.3, 0.5] }, A: { values: [2, 3] }, Bh: "15" },
        parts: [{}, { decimals: 2 }, { decimals: 2, text: L3("Makaranın içinde 15 mT büyüklüğünde alan elde etmek için akım kaç amper olmalıdır?", "What current is needed to produce a field of 15 mT inside the coil?", "Welcher Strom ist nötig, um im Inneren der Spule ein Feld von 15 mT zu erzeugen?") }, {}],
        figure: (v, f) => makaraFig(f, v, { n: 16, ust: FC(f, "kapı kilidinin makarası (çekirdeksiz model)", "door-lock coil (model without core)", "Spule eines Türschlosses (Modell ohne Kern)") }),
        text: X((w) => w("Bir elektromanyetik kapı kilidinin makarası, demir çekirdeği çıkarılmış hâlde inceleniyor. Makarada N = {N} sarım vardır; boyu ℓ = {l} cm, kesit alanı A = {A} cm²'dir ve makaradan I = {I} A akım geçmektedir. Makarayı uzun bir makara gibi düşününüz. Aşağıdaki soruları cevaplayınız.",
          "The coil of an electromagnetic door lock is examined with its iron core removed. It has N = {N} turns, a length of ℓ = {l} cm and a cross-sectional area of A = {A} cm², and a current of I = {I} A flows through it. Treat it as a long coil. Answer the questions below.",
          "Die Spule eines elektromagnetischen Türschlosses wird ohne ihren Eisenkern untersucht. Sie hat N = {N} Windungen, die Länge ℓ = {l} cm und die Querschnittsfläche A = {A} cm², und es fließt ein Strom von I = {I} A. Betrachte sie als lange Spule. Beantworte die folgenden Fragen.")),
      },
      { // k4 karton ruloya sarılmış öğrenci makarası, kesit iki katı
        vars: { cB: "1000", cF: "1000000", dk: "4", fN: "1", fI: "1", fl: "1", N: { values: [100, 150, 200] }, l: { values: [10, 15] }, I: { values: [1, 1.5, 2] }, A: { values: [12, 16] }, Bh: "3" },
        parts: [{ decimals: 2 }, { decimals: 2 }, { decimals: 2, text: L3("Makaranın içinde 3 mT büyüklüğünde alan elde etmek için akım kaç amper olmalıdır?", "What current is needed to produce a field of 3 mT inside the coil?", "Welcher Strom ist nötig, um im Inneren der Spule ein Feld von 3 mT zu erzeugen?") }, {}],
        figure: (v, f) => makaraFig(f, v, { n: 10, ust: FC(f, "karton ruloya sarılmış makara", "coil wound on a cardboard tube", "auf eine Papprolle gewickelte Spule") }),
        text: X((w) => w("Bir öğrenci, kesit alanı A = {A} cm² olan karton bir rulonun ℓ = {l} cm'lik kısmına emaye telden N = {N} sarım sarıyor ve makaradan I = {I} A akım geçiriyor. Makarayı uzun bir makara gibi düşününüz. Aşağıdaki soruları cevaplayınız.",
          "A student winds N = {N} turns of enamelled wire over ℓ = {l} cm of a cardboard tube with cross-sectional area A = {A} cm² and passes a current of I = {I} A through the coil. Treat it as a long coil. Answer the questions below.",
          "Ein Schüler wickelt N = {N} Windungen Lackdraht auf ℓ = {l} cm einer Papprolle mit der Querschnittsfläche A = {A} cm² und schickt einen Strom von I = {I} A durch die Spule. Betrachte sie als lange Spule. Beantworte die folgenden Fragen.")),
      },
      { // k5 marş rölesi makarası, N iki kat I yarı
        vars: { cB: "1000", cF: "1000000", dk: "5", fN: "2", fI: "0.5", fl: "1", N: { values: [500, 700] }, l: { values: [6, 8] }, I: { values: [4, 5, 6] }, A: { values: [1.5, 2] }, Bh: "30" },
        parts: [{}, { decimals: 2 }, { decimals: 2, text: L3("Makaranın içinde 30 mT büyüklüğünde alan elde etmek için akım kaç amper olmalıdır?", "What current is needed to produce a field of 30 mT inside the coil?", "Welcher Strom ist nötig, um im Inneren der Spule ein Feld von 30 mT zu erzeugen?") }, {}],
        figure: (v, f) => makaraFig(f, v, { n: 15, ust: FC(f, "marş rölesinin makarası", "starter relay coil", "Spule eines Anlasserrelais") }),
        text: X((w) => w("Bir otomobilin marş rölesindeki makarada N = {N} sarım vardır; makaranın boyu ℓ = {l} cm, kesit alanı A = {A} cm²'dir. Marş anında makaradan I = {I} A akım geçmektedir. Makarayı uzun ve çekirdeksiz bir makara gibi düşününüz. Aşağıdaki soruları cevaplayınız.",
          "The coil in a car's starter relay has N = {N} turns; its length is ℓ = {l} cm and its cross-sectional area A = {A} cm². During starting, a current of I = {I} A flows through it. Treat it as a long coil without a core. Answer the questions below.",
          "Die Spule im Anlasserrelais eines Autos hat N = {N} Windungen; ihre Länge beträgt ℓ = {l} cm, ihre Querschnittsfläche A = {A} cm². Beim Starten fließt ein Strom von I = {I} A. Betrachte sie als lange Spule ohne Kern. Beantworte die folgenden Fragen.")),
      },
    ],
  });
})();
