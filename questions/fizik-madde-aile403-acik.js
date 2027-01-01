// FİZİK · madde ve özellikleri (eski programda 9. sınıf, açık uçlu) — #403: 10'un altındaki hücreyi tamamlama.
// Özkütle, karışımlar ve kılcallık Maarif 2026 fizik programında yer almadığından _mufredat.js'te 0 (yalnız TYT).
//   yazili-madde-karisim-hedef-ozkutle: iki sıvının karışımı, istenen özkütle için eklenecek sıvı
//   yazili-madde-kutle-hacim-grafik-iki-madde: kütle–hacim grafiği/tablosundan özkütle ve eşit hacimli karışım
//   yazili-madde-kilcal-boru-yukseklik: kılcal yükselme (h ∝ 1/r)
//   yazili-madde-ici-bos-cisim-bosluk: içi boş cismin boşluk hacmi, suda yüzer mi
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const rk = (e, k) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const add = (t) => QB.add({ subject: "fizik", topic: "madde", grade: 9, type: "yazili", ...t });

  // ======================= 1) karışım: özkütle ve hedef özkütle =======================
  {
    // şekil: iki beher (sıvı 1, sıvı 2) + ok + büyük kap
    const fig = (f, v, o) => {
      const s = f.svg(340, 200);
      s.add(f.kapSivi(20, 60, 70, 90, 20 + 60 * v.V1 / o.Vm, { kind: "beher", cls: o.c1 }), f.text(55, 164, o.a1, { size: 12, halo: true }), f.text(55, 178, f.$("V1") + " cm³", { size: 11, cls: "mut", halo: true }), f.text(55, 192, f.n(v.d1, 2) + " g/cm³", { size: 11, cls: "mut", halo: true }),
        f.kapSivi(110, 60, 70, 90, 20 + 60 * v.V2 / o.Vm, { kind: "beher", cls: o.c2 }), f.text(145, 164, o.a2, { size: 12, halo: true }), f.text(145, 178, f.$("V2") + " cm³", { size: 11, cls: "mut", halo: true }), f.text(145, 192, f.n(v.d2, 2) + " g/cm³", { size: 11, cls: "mut", halo: true }),
        f.arrow(190, 100, 222, 100, "ln", 8), f.kapSivi(232, 40, 90, 110, 50, { kind: "beher", cls: o.c3 || o.c1 }), f.text(277, 164, FC(f, "karışım", "mixture", "Mischung"), { size: 12, halo: true }));
      return s;
    };
    add({
      id: "yazili-madde-karisim-hedef-ozkutle", level: 3, aile: "madde-karisim-hedef-yazili",
      parts: [
        { kind: "number", points: 2, unit: U("g/cm³"), answer: "dk", decimals: 2,
          partial: [{ points: 1, text: L3("Karışımın kütlesini iki sıvının kütleleri toplamı olarak bulur.", "Finds the mixture's mass as the sum of the two masses.", "Bestimmt die Masse der Mischung als Summe der Massen.") }],
          text: L3("Karışımın özkütlesi kaç g/cm³'tür? (Karışımın hacmi, karışan sıvıların hacimleri toplamıdır.)", "What is the density of the mixture, in g/cm³? (The mixture's volume is the sum of the volumes mixed.)", "Wie groß ist die Dichte der Mischung, in g/cm³? (Das Volumen der Mischung ist die Summe der Volumina.)"),
          solution: L3("m = {d1} · {V1} + {d2} · {V2} = {=d1*V1+d2*V2:1} g; V = {V1} + {V2} = {=V1+V2} cm³; d = {=d1*V1+d2*V2:1} / {=V1+V2} = {dk} g/cm³.",
            "m = {d1} · {V1} + {d2} · {V2} = {=d1*V1+d2*V2:1} g; V = {V1} + {V2} = {=V1+V2} cm³; d = {=d1*V1+d2*V2:1} / {=V1+V2} = {dk} g/cm³.",
            "m = {d1} · {V1} + {d2} · {V2} = {=d1*V1+d2*V2:1} g; V = {V1} + {V2} = {=V1+V2} cm³; d = {=d1*V1+d2*V2:1} / {=V1+V2} = {dk} g/cm³.") },
        { kind: "number", points: 3, unit: U("cm³"), answer: "x", decimals: 0,
          partial: [{ points: 1, text: L3("Eklenen hacim için kütle ve hacim toplamlarını yazar.", "Writes the total mass and volume with the added volume.", "Stellt Gesamtmasse und -volumen mit dem Zusatzvolumen auf.") }, { points: 1, text: L3("Denklemi çözer.", "Solves the equation.", "Löst die Gleichung.") }],
          text: L3("Karışımın özkütlesini {dt} g/cm³ yapmak için karışıma ikinci sıvıdan kaç cm³ daha eklenmelidir?", "How many more cm³ of the second liquid must be added to make the mixture's density {dt} g/cm³?", "Wie viele cm³ der zweiten Flüssigkeit müssen noch hinzugefügt werden, damit die Mischung die Dichte {dt} g/cm³ hat?"),
          solution: L3("({=d1*V1+d2*V2:1} + {d2} · x) / ({=V1+V2} + x) = {dt} → x = ({=d1*V1+d2*V2:1} − {dt} · {=V1+V2}) / ({dt} − {d2}) = {x} cm³.",
            "({=d1*V1+d2*V2:1} + {d2} · x) / ({=V1+V2} + x) = {dt} → x = ({=d1*V1+d2*V2:1} − {dt} · {=V1+V2}) / ({dt} − {d2}) = {x} cm³.",
            "({=d1*V1+d2*V2:1} + {d2} · x) / ({=V1+V2} + x) = {dt} → x = ({=d1*V1+d2*V2:1} − {dt} · {=V1+V2}) / ({dt} − {d2}) = {x} cm³.") },
        { kind: "text", points: 2,
          text: L3("Eşit hacimli iki sıvıdan yapılan karışımın özkütlesi neden iki özkütlenin ortalamasına eşittir, eşit kütleli karışımda neden eşit değildir? Açıklayınız.", "Why is the density of a mixture of equal volumes the average of the two densities, but not for equal masses? Explain.", "Warum ist die Dichte einer Mischung gleicher Volumina der Mittelwert der beiden Dichten, bei gleichen Massen aber nicht? Erklären Sie."),
          model: L3("Eşit hacimde her sıvı karışımın hacminin yarısını oluşturur; kütleler d₁V ve d₂V olduğundan d = (d₁ + d₂)/2 çıkar. Eşit kütlede özkütlesi küçük sıvının hacmi daha büyüktür, karışımın çoğunu o oluşturur; bu yüzden özkütle küçük olana daha yakındır.",
            "With equal volumes each liquid makes up half the volume; the masses are d₁V and d₂V, so d = (d₁ + d₂)/2. With equal masses, the less dense liquid takes up more volume and dominates the mixture, so the density lies closer to the smaller one.",
            "Bei gleichen Volumina bildet jede Flüssigkeit die Hälfte des Volumens; die Massen sind d₁V und d₂V, also d = (d₁ + d₂)/2. Bei gleichen Massen nimmt die weniger dichte Flüssigkeit mehr Volumen ein und überwiegt, daher liegt die Dichte näher an der kleineren."),
          rubric: [{ points: 1, text: L3("Eşit hacimde ortalamanın nasıl çıktığını gösterir.", "Shows how the average arises for equal volumes.", "Zeigt, wie bei gleichen Volumina der Mittelwert entsteht.") },
            { points: 1, text: L3("Eşit kütlede az yoğun sıvının hacmen baskın olduğunu açıklar.", "Explains that the less dense liquid dominates by volume for equal masses.", "Erklärt, dass bei gleichen Massen die weniger dichte Flüssigkeit volumenmäßig überwiegt.") }] },
      ],
      scenarios: [
        { // k1 su + alkol (dezenfektan)
          vars: { V1: { values: [100, 200, 300] }, V2: { values: [100, 200, 300] }, d1: 1, d2: 0.8, dt: { values: [0.85, 0.88, 0.9] }, dk: "(d1 * V1 + d2 * V2) / (V1 + V2)", x: "(d1 * V1 + d2 * V2 - dt * (V1 + V2)) / (dt - d2)" },
          where: ["dt < dk - 0.01", rk("dk", 2), rk("x", 0), "x >= 20"],
          figure: (v, f) => fig(f, v, { Vm: 300, c1: "liq", c2: "liq3", a1: FC(f, "su", "water", "Wasser"), a2: FC(f, "alkol", "alcohol", "Alkohol") }),
          text: X((w) => w("Bir eczacı dezenfektan hazırlamak için {V1} cm³ su (1 g/cm³) ile {V2} cm³ alkolü (0,8 g/cm³) karıştırıyor.",
            "A pharmacist mixes {V1} cm³ of water (1 g/cm³) with {V2} cm³ of alcohol (0.8 g/cm³) to make a disinfectant.",
            "Eine Apothekerin mischt {V1} cm³ Wasser (1 g/cm³) mit {V2} cm³ Alkohol (0,8 g/cm³) für ein Desinfektionsmittel.")),
        },
        { // k2 su + tuzlu su (akvaryum)
          vars: { V1: { values: [1000, 2000, 3000] }, V2: { values: [500, 1000, 2000] }, d1: 1, d2: 1.2, dt: { values: [1.1, 1.12, 1.15] }, dk: "(d1 * V1 + d2 * V2) / (V1 + V2)", x: "(d1 * V1 + d2 * V2 - dt * (V1 + V2)) / (dt - d2)" },
          where: ["dt > dk + 0.01", rk("dk", 2), rk("x", 0), "x >= 100"],
          figure: (v, f) => fig(f, v, { Vm: 3000, c1: "liq", c2: "liq3", a1: FC(f, "su", "water", "Wasser"), a2: FC(f, "tuzlu su", "brine", "Salzlösung") }),
          text: X((w) => w("Bir akvaryumcu deniz akvaryumu için {V1} cm³ tatlı suya (1 g/cm³) {V2} cm³ derişik tuzlu su (1,2 g/cm³) katıyor.",
            "An aquarist preparing a marine tank adds {V2} cm³ of concentrated brine (1.2 g/cm³) to {V1} cm³ of fresh water (1 g/cm³).",
            "Ein Aquarianer gibt für ein Meerwasseraquarium {V2} cm³ konzentrierte Salzlösung (1,2 g/cm³) zu {V1} cm³ Süßwasser (1 g/cm³).")),
        },
        { // k3 su + şeker şurubu (limonata)
          vars: { V1: { values: [400, 500, 600, 800] }, V2: { values: [100, 200] }, d1: 1, d2: 1.4, dt: { values: [1.1, 1.15, 1.2] }, dk: "(d1 * V1 + d2 * V2) / (V1 + V2)", x: "(d1 * V1 + d2 * V2 - dt * (V1 + V2)) / (dt - d2)" },
          where: ["dt > dk + 0.01", rk("dk", 2), rk("x", 0), "x >= 20"],
          figure: (v, f) => fig(f, v, { Vm: 800, c1: "liq", c2: "liq2", c3: "liq2", a1: FC(f, "su", "water", "Wasser"), a2: FC(f, "şurup", "syrup", "Sirup") }),
          text: X((w) => w("Limonata yapan bir aşçı {V1} cm³ suya (1 g/cm³) {V2} cm³ şeker şurubu (1,4 g/cm³) ekliyor.",
            "A cook making lemonade adds {V2} cm³ of sugar syrup (1.4 g/cm³) to {V1} cm³ of water (1 g/cm³).",
            "Ein Koch gibt für Limonade {V2} cm³ Zuckersirup (1,4 g/cm³) zu {V1} cm³ Wasser (1 g/cm³).")),
        },
        { // k4 antifriz: su + glikol
          vars: { V1: { values: [2000, 3000, 4000] }, V2: { values: [1000, 2000] }, d1: 1, d2: 1.1, dt: { values: [1.05, 1.06, 1.08] }, dk: "(d1 * V1 + d2 * V2) / (V1 + V2)", x: "(d1 * V1 + d2 * V2 - dt * (V1 + V2)) / (dt - d2)" },
          where: ["dt > dk + 0.005", rk("dk", 2), rk("x", 0), "x >= 100"],
          figure: (v, f) => fig(f, v, { Vm: 4000, c1: "liq", c2: "liq2", a1: FC(f, "su", "water", "Wasser"), a2: FC(f, "glikol", "glycol", "Glykol") }),
          text: X((w) => w("Bir servis çalışanı aracın radyatörü için {V1} cm³ suyu (1 g/cm³) {V2} cm³ glikolle (1,1 g/cm³) karıştırarak antifriz hazırlıyor.",
            "A mechanic makes antifreeze for a car radiator by mixing {V1} cm³ of water (1 g/cm³) with {V2} cm³ of glycol (1.1 g/cm³).",
            "Ein Mechaniker stellt Frostschutz für einen Kühler her, indem er {V1} cm³ Wasser (1 g/cm³) mit {V2} cm³ Glykol (1,1 g/cm³) mischt.")),
        },
        { // k5 boya + tiner (inceltme): özkütle düşürülür
          vars: { V1: { values: [600, 800, 1000] }, V2: { values: [200, 400] }, d1: 1.6, d2: 0.8, dt: { values: [1.2, 1.25, 1.3] }, dk: "(d1 * V1 + d2 * V2) / (V1 + V2)", x: "(d1 * V1 + d2 * V2 - dt * (V1 + V2)) / (dt - d2)" },
          where: ["dt < dk - 0.01", rk("dk", 2), rk("x", 0), "x >= 20"],
          figure: (v, f) => fig(f, v, { Vm: 1000, c1: "liq3", c2: "liq2", c3: "liq3", a1: FC(f, "boya", "paint", "Farbe"), a2: FC(f, "tiner", "thinner", "Verdünner") }),
          text: X((w) => w("Bir boyacı {V1} cm³ boyayı (1,6 g/cm³) inceltmek için içine {V2} cm³ tiner (0,8 g/cm³) katıyor.",
            "A painter thins {V1} cm³ of paint (1.6 g/cm³) by adding {V2} cm³ of thinner (0.8 g/cm³).",
            "Ein Maler verdünnt {V1} cm³ Farbe (1,6 g/cm³) mit {V2} cm³ Verdünner (0,8 g/cm³).")),
        },
      ],
    });
  }

  // ======================= 2) kütle–hacim grafiği: iki madde =======================
  {
    // iki doğru: K ve L; mK = dK·V, mL = dL·V; V ekseni 0..Vmax
    const fig = (f, v, o) => {
      const s = f.svg(340, 200), gx = 50, gy = 26, gw = 210, gh = 140, Vmax = o.Vmax, mmax = o.mmax;
      const Xp = (V) => gx + V / Vmax * gw, Yp = (m) => gy + gh - m / mmax * gh;
      s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: Vmax, ymax: mmax, xticks: o.xt, yticks: o.yt, pts: [[0, 0], [Vmax, v.dK * Vmax]].map(([a, b]) => b > mmax ? [mmax / v.dK, mmax] : [a, b]), fx: f.n, fy: f.n, xLabel: "V (cm³)", yLabel: "m (g)" }));
      const Lend = v.dL * Vmax > mmax ? [mmax / v.dL, mmax] : [Vmax, v.dL * Vmax], Kend = v.dK * Vmax > mmax ? [mmax / v.dK, mmax] : [Vmax, v.dK * Vmax];
      s.add(f.polyline([[Xp(0), Yp(0)], [Xp(Lend[0]), Yp(Lend[1])]], "plot"), f.text(Xp(Kend[0]) + 6, Yp(Kend[1]) - 6, "K", { a: "start", cls: "b", halo: true }), f.text(Xp(Lend[0]) + 6, Yp(Lend[1]) - 6, "L", { a: "start", cls: "b", halo: true }));
      if (o.not) s.add(f.text(330, 14, o.not, { a: "end", cls: "mut", halo: true }));
      return s;
    };
    add({
      id: "yazili-madde-kutle-hacim-grafik-iki-madde", level: 2, aile: "madde-grafik-iki-madde-yazili",
      parts: [
        { kind: "number", points: 2, unit: U("g/cm³"), answer: "dK", decimals: 2,
          text: L3("K maddesinin özkütlesi kaç g/cm³'tür?", "What is the density of substance K, in g/cm³?", "Wie groß ist die Dichte des Stoffes K, in g/cm³?"),
          solution: L3("Özkütle = kütle / hacim; grafikteki bir noktadan: d_K = {=dK*VK:1} g / {VK} cm³ = {dK} g/cm³.", "Density = mass / volume; from a point on the graph: d_K = {=dK*VK:1} g / {VK} cm³ = {dK} g/cm³.", "Dichte = Masse / Volumen; aus einem Punkt des Graphen: d_K = {=dK*VK:1} g / {VK} cm³ = {dK} g/cm³.") },
        { kind: "number", points: 3, unit: U("g/cm³"), answer: "dm", decimals: 2,
          partial: [{ points: 1, text: L3("L'nin özkütlesini grafikten bulur.", "Finds L's density from the graph.", "Bestimmt die Dichte von L aus dem Graphen.") }],
          text: L3("K ve L'den eşit hacimler alınarak hazırlanan türdeş karışımın özkütlesi kaç g/cm³'tür?", "What is the density of a uniform mixture made from equal volumes of K and L, in g/cm³?", "Wie groß ist die Dichte einer gleichmäßigen Mischung aus gleichen Volumina von K und L, in g/cm³?"),
          solution: L3("d_L = {=dL*VL:1} / {VL} = {dL} g/cm³. Eşit hacimde d = (d_K + d_L) / 2 = ({dK} + {dL}) / 2 = {dm} g/cm³.", "d_L = {=dL*VL:1} / {VL} = {dL} g/cm³. For equal volumes d = (d_K + d_L) / 2 = ({dK} + {dL}) / 2 = {dm} g/cm³.", "d_L = {=dL*VL:1} / {VL} = {dL} g/cm³. Bei gleichen Volumina d = (d_K + d_L) / 2 = ({dK} + {dL}) / 2 = {dm} g/cm³.") },
        { kind: "text", points: 2,
          text: L3("Eşit kütleli K ve L parçalarından hangisinin hacmi daha büyüktür? Grafikle açıklayınız.", "Of pieces of K and L with equal mass, which has the larger volume? Explain using the graph.", "Welches von zwei gleich schweren Stücken K und L hat das größere Volumen? Erklären Sie mit dem Graphen."),
          model: L3("Aynı kütle değerinden yatay bir çizgi çizilirse önce eğimi büyük olan K'nin doğrusu kesilir, yani K o kütleye daha küçük hacimde ulaşır. Eğimi küçük olan L (özkütlesi küçük) aynı kütle için daha büyük hacim kaplar.",
            "A horizontal line at the same mass meets the steeper line K first, so K reaches that mass at a smaller volume. L, with the smaller slope (smaller density), takes up more volume for the same mass.",
            "Eine waagerechte Linie bei gleicher Masse trifft zuerst die steilere Gerade K; K erreicht diese Masse also bei kleinerem Volumen. L mit kleinerer Steigung (kleinerer Dichte) nimmt bei gleicher Masse mehr Volumen ein."),
          rubric: [{ points: 1, text: L3("L'nin hacminin büyük olduğunu belirtir.", "States that L has the larger volume.", "Gibt an, dass L das größere Volumen hat.") },
            { points: 1, text: L3("Eğimin özkütle olduğunu kullanarak açıklar.", "Explains using that the slope is the density.", "Begründet mit der Steigung als Dichte.") }] },
      ],
      scenarios: [
        { // k1 iki metal parça (alüminyum, demir benzeri)
          vars: { dK: 7.8, dL: 2.7, VK: 10, VL: 20, dm: "(dK + dL) / 2" },
          figure: (v, f) => fig(f, v, { Vmax: 30, mmax: 280, xt: [10, 20, 30], yt: [54, 78], not: FC(f, "iki metal", "two metals", "zwei Metalle") }),
          text: X((w) => w("Bir laboratuvarda iki farklı metalin (K ve L) parçalarının kütleleri ve hacimleri ölçülerek şekildeki kütle–hacim grafiği çiziliyor.",
            "In a lab the masses and volumes of pieces of two metals, K and L, are measured and plotted on the mass–volume graph shown.",
            "In einem Labor werden Massen und Volumina von Stücken zweier Metalle K und L gemessen und im abgebildeten Masse-Volumen-Diagramm dargestellt.")),
        },
        { // k2 iki sıvı (gliserin ve yağ)
          vars: { dK: 1.25, dL: 0.9, VK: 40, VL: 80, dm: "(dK + dL) / 2" },
          figure: (v, f) => fig(f, v, { Vmax: 80, mmax: 120, xt: [40, 80], yt: [50, 72], not: FC(f, "iki sıvı", "two liquids", "zwei Flüssigkeiten") }),
          text: X((w) => w("Bir öğrenci, dereceli silindirle ölçtüğü farklı hacimlerdeki iki sıvının (K ve L) kütlelerini tartarak şekildeki grafiği çiziyor.",
            "A student measures different volumes of two liquids, K and L, in a graduated cylinder, weighs them and draws the graph shown.",
            "Eine Schülerin misst verschiedene Volumina zweier Flüssigkeiten K und L im Messzylinder, wiegt sie und zeichnet den abgebildeten Graphen.")),
        },
        { // k3 iki plastik
          vars: { dK: 1.4, dL: 0.95, VK: 50, VL: 100, dm: "(dK + dL) / 2" },
          figure: (v, f) => fig(f, v, { Vmax: 100, mmax: 170, xt: [50, 100], yt: [70, 95], not: FC(f, "iki plastik", "two plastics", "zwei Kunststoffe") }),
          text: X((w) => w("Geri dönüşüm tesisinde iki plastik türünün (K ve L) örneklerinden ölçülen kütle ve hacim değerleri şekildeki grafikte gösterilmiştir.",
            "At a recycling plant the masses and volumes measured for samples of two kinds of plastic, K and L, are shown on the graph.",
            "In einer Recyclinganlage sind gemessene Massen und Volumina von Proben zweier Kunststoffarten K und L im Graphen dargestellt.")),
        },
        { // k4 iki ağaç türü
          vars: { dK: 0.8, dL: 0.5, VK: 100, VL: 200, dm: "(dK + dL) / 2" },
          figure: (v, f) => fig(f, v, { Vmax: 250, mmax: 240, xt: [100, 200], yt: [80, 100], not: FC(f, "iki ağaç türü", "two kinds of wood", "zwei Holzarten") }),
          text: X((w) => w("Bir marangoz, iki ağaç türünden (K ve L) kestiği takozların kütle ve hacimlerini ölçerek şekildeki grafiği çiziyor.",
            "A carpenter measures the masses and volumes of blocks cut from two kinds of wood, K and L, and draws the graph shown.",
            "Ein Tischler misst Massen und Volumina von Klötzen aus zwei Holzarten K und L und zeichnet den abgebildeten Graphen.")),
        },
        { // k5 tablo: iki taş türü
          vars: { dK: 3, dL: 2.2, VK: 20, VL: 30, dm: "(dK + dL) / 2" },
          figure: (v, f) => {
            const s = f.svg(340, 150);
            s.add(f.table(40, 24, [90, 80, 80], 26, [[FC(f, "örnek", "sample", "Probe"), "V (cm³)", "m (g)"], ["K₁", "20", "60"], ["K₂", "35", "105"], ["L₁", "30", "66"], ["L₂", "45", "99"]]));
            return s;
          },
          text: X((w) => w("Bir jeoloji öğrencisi iki taş türünden (K ve L) aldığı örneklerin hacim ve kütlelerini tablodaki gibi ölçüyor. (Grafik yerine tablo verilmiştir; sorularda tabloyu kullanınız.)",
            "A geology student measures the volumes and masses of samples of two kinds of stone, K and L, as in the table. (A table is given instead of a graph; use the table in the questions.)",
            "Ein Geologiestudent misst Volumina und Massen von Proben zweier Gesteinsarten K und L wie in der Tabelle. (Statt eines Graphen ist eine Tabelle gegeben; verwenden Sie sie in den Fragen.)")),
        },
      ],
    });
  }

  // ======================= 3) kılcallık: h ∝ 1/r =======================
  {
    // kaptaki sıvıya daldırılmış iki boru; ilk borudaki düzey farkı verili, ikincisi "?" (ölçekli değil, yönü doğru)
    const fig = (f, v, o) => {
      const s = f.svg(340, 218), yS = 150, yB = 186, k = o.k, cls = o.cls || "liq";
      const t1 = { x: 100, r: Math.max(1.5, v.r1 * o.rp), hp: v.h1 * k }, t2 = { x: 230, r: Math.max(1.5, v.r2 * o.rp) };
      t2.hp = Math.max(8, Math.min(o.sg > 0 ? 125 : 30, t1.hp * v.r1 / v.r2));
      // kaptaki sıvı, boruların içi hariç
      const kes = [[20, t1.x - t1.r], [t1.x + t1.r, t2.x - t2.r], [t2.x + t2.r, 320]];
      kes.forEach(([a, b]) => s.add(f.rect(a, yS, b - a, yB - yS, cls), f.line(a, yS, b, yS, "liq-edge")));
      const boru = (t, et, alt) => {
        const yT = yS - o.sg * t.hp;
        s.add(f.rect(t.x - t.r, yT, 2 * t.r, yB - yT, cls), f.line(t.x - t.r - 1, 20, t.x - t.r - 1, yB - 2, "ln"), f.line(t.x + t.r + 1, 20, t.x + t.r + 1, yB - 2, "ln"),
          f.text(t.x, 12, et, { cls: "b", halo: true }), f.text(t.x + t.r + 6, o.sg > 0 ? (yS + yT) / 2 : yS - 14, alt, { a: "start", size: 11, halo: true }));
      };
      boru(t1, "1", "h₁ = " + f.$("h1") + " mm"); boru(t2, "2", "h₂ = ?");
      s.add(f.line(20, yB, 320, yB, "ln"), f.text(100, 198, "r₁ = " + f.$("r1") + " mm", { size: 11, halo: true }), f.text(230, 198, "r₂ = " + f.$("r2") + " mm", { size: 11, halo: true }));
      if (o.not) s.add(f.text(170, 213, o.not, { cls: "mut", size: 11, halo: true }));
      return s;
    };
    add({
      id: "yazili-madde-kilcal-boru-yukseklik", level: 2, aile: "madde-kilcallik-yazili",
      parts: [
        { kind: "number", points: 3, unit: U("mm"), answer: "h2", decimals: 1,
          partial: [{ points: 1, text: L3("Kılcal yükselmenin boru yarıçapıyla ters orantılı olduğunu kullanır.", "Uses that capillary rise is inversely proportional to the tube radius.", "Nutzt, dass der Kapillaranstieg umgekehrt proportional zum Rohrradius ist.") }],
          text: L3("2. borudaki sıvı düzeyinin kaptaki sıvı yüzeyinden farkı kaç mm'dir?", "By how many mm does the liquid level in tube 2 differ from the liquid surface in the vessel?", "Um wie viele mm unterscheidet sich der Flüssigkeitsspiegel in Rohr 2 von der Oberfläche im Gefäß?"),
          solution: L3("Aynı sıvı ve aynı malzemede h · r sabittir: h₂ = h₁ · r₁ / r₂ = {h1} · {r1} / {r2} = {h2} mm.", "For the same liquid and material h · r is constant: h₂ = h₁ · r₁ / r₂ = {h1} · {r1} / {r2} = {h2} mm.", "Bei gleicher Flüssigkeit und gleichem Material ist h · r konstant: h₂ = h₁ · r₁ / r₂ = {h1} · {r1} / {r2} = {h2} mm.") },
        { kind: "number", points: 2, unit: U("mm"), answer: "rH", decimals: 2,
          text: L3("Aynı düzenekte düzey farkının {H} mm olması için borunun yarıçapı kaç mm olmalıdır?", "What tube radius, in mm, would give a level difference of {H} mm in the same setup?", "Welcher Rohrradius in mm ergibt im selben Aufbau einen Spiegelunterschied von {H} mm?"),
          solution: L3("r = h₁ · r₁ / H = {h1} · {r1} / {H} = {rH} mm.", "r = h₁ · r₁ / H = {h1} · {r1} / {H} = {rH} mm.", "r = h₁ · r₁ / H = {h1} · {r1} / {H} = {rH} mm.") },
        { kind: "text", points: 2,
          text: L3("Bu düzenekte sıvının boruda {if:sg == 1|yükselmesinin|alçalmasının} nedenini yapışma ve birbirini tutma kuvvetleriyle açıklayınız.", "Explain, using adhesion and cohesion, why the liquid {if:sg == 1|rises|falls} in the tube in this setup.", "Erklären Sie mit Adhäsion und Kohäsion, warum die Flüssigkeit in diesem Aufbau im Rohr {if:sg == 1|steigt|sinkt}."),
          model: L3("{if:sg == 1|Sıvı molekülleriyle boru çeperi arasındaki yapışma kuvveti, sıvı molekülleri arasındaki birbirini tutma kuvvetinden büyüktür; sıvı çepere tırmanır ve yüzeyi içbükey olur. Boru inceldikçe çeper etkisi görece artar, sıvı daha yükseğe çıkar.|Sıvı molekülleri arasındaki birbirini tutma kuvveti, sıvı ile çeper arasındaki yapışma kuvvetinden büyüktür; sıvı çeperden uzaklaşır, yüzeyi dışbükey olur ve borudaki düzey aşağıda kalır. Boru inceldikçe düzey farkı artar.}",
            "{if:sg == 1|Adhesion between the liquid and the tube wall is stronger than cohesion within the liquid, so the liquid climbs the wall and the surface is concave. The narrower the tube, the stronger the wall's relative effect and the higher the rise.|Cohesion within the liquid is stronger than adhesion to the wall, so the liquid pulls away from it, the surface is convex and the level in the tube stays lower. The narrower the tube, the larger the difference.}",
            "{if:sg == 1|Die Adhäsion zwischen Flüssigkeit und Rohrwand ist stärker als die Kohäsion in der Flüssigkeit; sie steigt an der Wand hoch, die Oberfläche ist konkav. Je enger das Rohr, desto größer der Anstieg.|Die Kohäsion in der Flüssigkeit ist stärker als die Adhäsion zur Wand; die Flüssigkeit zieht sich zurück, die Oberfläche ist konvex, der Spiegel im Rohr bleibt tiefer. Je enger das Rohr, desto größer der Unterschied.}"),
          rubric: [{ points: 1, text: L3("Yapışma ve birbirini tutma kuvvetlerini doğru karşılaştırır.", "Compares adhesion and cohesion correctly.", "Vergleicht Adhäsion und Kohäsion richtig.") },
            { points: 1, text: L3("Boru yarıçapının etkisini açıklar.", "Explains the effect of the tube radius.", "Erklärt den Einfluss des Rohrradius.") }] },
      ],
      scenarios: [
        { // k1 cam borular, su
          vars: { sg: 1, r1: { values: [0.5, 1] }, h1: { values: [15, 20, 30] }, r2: { values: [0.25, 0.4, 2] }, H: { values: [50, 60] }, h2: "h1 * r1 / r2", rH: "h1 * r1 / H" },
          where: ["r2 != r1", rk("h2", 1), rk("rH", 2)],
          figure: (v, f) => fig(f, v, { sg: 1, k: 2, rp: 8, not: FC(f, "cam boru, su", "glass tube, water", "Glasrohr, Wasser") }),
          text: X((w) => w("Bir kaptaki suya yarıçapları farklı iki ince cam boru dik olarak daldırılıyor. Yarıçapı {r1} mm olan 1. boruda su, kaptaki su yüzeyinden {h1} mm yukarı çıkıyor. 2. borunun yarıçapı {r2} mm'dir.",
            "Two thin glass tubes of different radii are dipped vertically into water in a vessel. In tube 1, of radius {r1} mm, the water rises {h1} mm above the water surface in the vessel. Tube 2 has a radius of {r2} mm.",
            "Zwei dünne Glasrohre mit unterschiedlichen Radien werden senkrecht in Wasser getaucht. Im Rohr 1 (Radius {r1} mm) steigt das Wasser {h1} mm über die Oberfläche im Gefäß. Rohr 2 hat den Radius {r2} mm.")),
        },
        { // k2 cam borular, cıva (alçalma)
          vars: { sg: -1, r1: { values: [0.5, 1] }, h1: { values: [6, 8, 12] }, r2: { values: [0.25, 0.4, 2] }, H: { values: [20, 24] }, h2: "h1 * r1 / r2", rH: "h1 * r1 / H" },
          where: ["r2 != r1", rk("h2", 1), rk("rH", 2)],
          figure: (v, f) => fig(f, v, { sg: -1, k: 3, rp: 8, cls: "liq3", not: FC(f, "cam boru, cıva", "glass tube, mercury", "Glasrohr, Quecksilber") }),
          text: X((w) => w("Bir kaptaki cıvaya yarıçapları farklı iki ince cam boru dik olarak daldırılıyor. Yarıçapı {r1} mm olan 1. boruda cıva düzeyi, kaptaki cıva yüzeyinin {h1} mm altında kalıyor. 2. borunun yarıçapı {r2} mm'dir.",
            "Two thin glass tubes of different radii are dipped vertically into mercury in a vessel. In tube 1, of radius {r1} mm, the mercury level stays {h1} mm below the mercury surface in the vessel. Tube 2 has a radius of {r2} mm.",
            "Zwei dünne Glasrohre mit unterschiedlichen Radien werden senkrecht in Quecksilber getaucht. Im Rohr 1 (Radius {r1} mm) bleibt der Quecksilberspiegel {h1} mm unter der Oberfläche im Gefäß. Rohr 2 hat den Radius {r2} mm.")),
        },
        { // k3 bitki: kereviz sapındaki ince kanallar, boyalı su
          vars: { sg: 1, r1: { values: [0.02, 0.04] }, h1: { values: [300, 400, 600] }, r2: { values: [0.01, 0.05, 0.08] }, H: { values: [800, 1200] }, h2: "h1 * r1 / r2", rH: "h1 * r1 / H" },
          where: ["r2 != r1", rk("h2", 1), rk("rH", 2), "rH >= 0.01"],
          figure: (v, f) => fig(f, v, { sg: 1, k: 0.12, rp: 100, cls: "liq2", not: FC(f, "bitki kanalları (model)", "plant channels (model)", "Pflanzenkanäle (Modell)") }),
          text: X((w) => w("Bir öğrenci, boyalı suya batırdığı kereviz sapındaki ince kanalları aynı malzemeden yapılmış borular gibi düşünüyor. Yarıçapı {r1} mm olan kanalda boyalı su, kaptaki yüzeyden {h1} mm yukarı çıkıyor. Yarıçapı {r2} mm olan ikinci bir kanalı inceliyor. (Kanalları aynı malzemeden, dik borular sayınız.)",
            "A student treats the thin channels in a celery stalk standing in dyed water as tubes of the same material. In a channel of radius {r1} mm the dyed water rises {h1} mm above the surface in the vessel. She studies a second channel of radius {r2} mm. (Treat the channels as vertical tubes of the same material.)",
            "Eine Schülerin betrachtet die feinen Kanäle in einem Selleriestängel in gefärbtem Wasser als Rohre aus gleichem Material. In einem Kanal mit Radius {r1} mm steigt das Wasser {h1} mm über die Oberfläche im Gefäß. Sie untersucht einen zweiten Kanal mit Radius {r2} mm. (Die Kanäle als senkrechte Rohre gleichen Materials ansehen.)")),
        },
        { // k4 plastik pipetler, alkol
          vars: { sg: 1, r1: { values: [0.5, 0.8] }, h1: { values: [8, 10, 12] }, r2: { values: [0.2, 0.4, 1.6] }, H: { values: [16, 20, 40] }, h2: "h1 * r1 / r2", rH: "h1 * r1 / H" },
          where: ["r2 != r1", rk("h2", 1), rk("rH", 2)],
          figure: (v, f) => fig(f, v, { sg: 1, k: 4, rp: 10, cls: "liq3", not: FC(f, "ince pipet, alkol", "thin pipette, alcohol", "dünne Pipette, Alkohol") }),
          text: X((w) => w("Laboratuvarda alkole dik olarak daldırılan, aynı camdan yapılmış iki ince pipetten yarıçapı {r1} mm olanında alkol, kaptaki yüzeyden {h1} mm yukarı çıkıyor. Öbür pipetin yarıçapı {r2} mm'dir.",
            "In a lab, two thin pipettes made of the same glass are dipped vertically into alcohol. In the one of radius {r1} mm the alcohol rises {h1} mm above the surface in the vessel. The other pipette has a radius of {r2} mm.",
            "Im Labor werden zwei dünne Pipetten aus gleichem Glas senkrecht in Alkohol getaucht. In der mit Radius {r1} mm steigt der Alkohol {h1} mm über die Oberfläche im Gefäß. Die andere hat den Radius {r2} mm.")),
        },
        { // k5 toprak gözenekleri (model): ince ve kaba toprak
          vars: { sg: 1, r1: { values: [0.01, 0.02] }, h1: { values: [500, 750, 1000] }, r2: { values: [0.05, 0.1, 0.005] }, H: { values: [2000, 2500] }, h2: "h1 * r1 / r2", rH: "h1 * r1 / H" },
          where: ["r2 != r1", rk("h2", 1), rk("rH", 2), "rH >= 0.01"],
          figure: (v, f) => fig(f, v, { sg: 1, k: 0.08, rp: 200, cls: "liq2", not: FC(f, "toprak gözenekleri (model)", "soil pores (model)", "Bodenporen (Modell)") }),
          text: X((w) => w("Bir tarım mühendisi, topraktaki gözenekleri yeraltı suyuna dik inen ince borular gibi düşünüyor. Gözenek yarıçapı {r1} mm olan toprakta su, yeraltı suyu düzeyinden {h1} mm yukarı çıkıyor. Gözenek yarıçapı {r2} mm olan başka bir toprağı inceliyor. (Gözenekleri aynı malzemeden, dik borular sayınız.)",
            "An agricultural engineer treats soil pores as thin vertical tubes reaching down to the groundwater. In soil with a pore radius of {r1} mm the water rises {h1} mm above the groundwater level. She studies another soil with a pore radius of {r2} mm. (Treat the pores as vertical tubes of the same material.)",
            "Eine Agraringenieurin betrachtet Bodenporen als dünne senkrechte Rohre bis zum Grundwasser. Im Boden mit Porenradius {r1} mm steigt das Wasser {h1} mm über den Grundwasserspiegel. Sie untersucht einen anderen Boden mit Porenradius {r2} mm. (Die Poren als senkrechte Rohre gleichen Materials ansehen.)")),
        },
      ],
    });
  }

  // ======================= 4) içi boş cisim: boşluk hacmi, yüzer mi =======================
  {
    const SEC = [L3("Yüzer.", "It floats.", "Er schwimmt."), L3("Askıda kalır.", "It stays suspended.", "Er schwebt."), L3("Batar.", "It sinks.", "Er sinkt.")];
    // kesit: dış şekil + iç boşluk (kesikli), değer notları
    const fig = (f, v, o) => {
      const s = f.svg(340, 190), cx = 100, cy = 96, R = 70, ri = R * Math.cbrt(v.Vb / v.V);
      if (o.kup) s.add(f.rect(cx - R, cy - R, 2 * R, 2 * R, "obj"), f.rect(cx - ri, cy - ri, 2 * ri, 2 * ri, "liq3"));
      else s.add(f.circle(cx, cy, R, "obj"), f.circle(cx, cy, ri, "liq3"));
      s.add(f.text(cx, cy, FC(f, "boşluk", "cavity", "Hohlraum"), { size: 11, halo: true }), f.text(cx, cy + R + 14, FC(f, "kesit", "cross-section", "Schnitt"), { cls: "mut", size: 11 }));
      o.not.forEach((t, i) => s.add(f.text(196, 40 + 24 * i, t, { a: "start", halo: true })));
      return s;
    };
    add({
      id: "yazili-madde-ici-bos-cisim-bosluk", level: 3, aile: "madde-ici-bos-yazili",
      parts: [
        { kind: "number", points: 2, unit: U("cm³"), answer: "Vm", decimals: 1,
          text: L3("Cismin yapıldığı malzemenin hacmi kaç cm³'tür?", "What is the volume of the material the body is made of, in cm³?", "Wie groß ist das Volumen des Materials, aus dem der Körper besteht, in cm³?"),
          solution: L3("V_malzeme = m / d = {m} / {d} = {Vm} cm³.", "V_material = m / d = {m} / {d} = {Vm} cm³.", "V_Material = m / d = {m} / {d} = {Vm} cm³.") },
        { kind: "number", points: 2, unit: U("cm³"), answer: "Vb", decimals: 1,
          text: L3("Cismin içindeki boşluğun hacmi kaç cm³'tür?", "What is the volume of the cavity inside the body, in cm³?", "Wie groß ist das Volumen des Hohlraums im Körper, in cm³?"),
          solution: L3("V_boşluk = V_dış − V_malzeme = {V} − {Vm} = {Vb} cm³.", "V_cavity = V_outer − V_material = {V} − {Vm} = {Vb} cm³.", "V_Hohlraum = V_außen − V_Material = {V} − {Vm} = {Vb} cm³.") },
        { kind: "select", points: 1, options: SEC, answer: "ys",
          text: L3("Cisim, boşluğu kapalıyken suya (1 g/cm³) bırakılırsa ne olur?", "What happens if the body, with its cavity sealed, is placed in water (1 g/cm³)?", "Was geschieht, wenn der Körper mit verschlossenem Hohlraum in Wasser (1 g/cm³) gelegt wird?"),
          solution: L3("Ortalama özkütle = {m} / {V} = {=m/V:2} g/cm³. {if:ys == 1|Sudan küçük: yüzer.|{if:ys == 2|Suya eşit: askıda kalır.|Sudan büyük: batar.}}", "Average density = {m} / {V} = {=m/V:2} g/cm³. {if:ys == 1|Less than water: it floats.|{if:ys == 2|Equal to water: it stays suspended.|Greater than water: it sinks.}}", "Mittlere Dichte = {m} / {V} = {=m/V:2} g/cm³. {if:ys == 1|Kleiner als Wasser: er schwimmt.|{if:ys == 2|Gleich wie Wasser: er schwebt.|Größer als Wasser: er sinkt.}}") },
        { kind: "text", points: 2,
          text: L3("Yoğunluğu sudan büyük bir malzemeden yapılmış bir cisim nasıl olur da suda yüzebilir? Açıklayınız.", "How can a body made of a material denser than water float? Explain.", "Wie kann ein Körper aus einem Material, das dichter als Wasser ist, schwimmen? Erklären Sie."),
          model: L3("Yüzmeyi malzemenin değil cismin ortalama özkütlesi belirler. İçi boş bırakılan cismin dış hacmi büyüktür; toplam kütlesi bu hacme bölündüğünde ortalama özkütle suyunkinden küçük olabilir. Gemiler bu yüzden yüzer.",
            "Floating depends on the body's average density, not the material's. A hollow body has a large outer volume; its total mass divided by that volume can be less than water's density. That is why ships float.",
            "Ob ein Körper schwimmt, hängt von seiner mittleren Dichte ab, nicht von der des Materials. Ein hohler Körper hat ein großes Außenvolumen; seine Masse geteilt durch dieses Volumen kann kleiner als die Dichte von Wasser sein. Deshalb schwimmen Schiffe."),
          rubric: [{ points: 1, text: L3("Ortalama özkütle kavramını kullanır.", "Uses the idea of average density.", "Verwendet den Begriff mittlere Dichte.") },
            { points: 1, text: L3("Boşluğun dış hacmi büyüttüğünü açıklar.", "Explains that the cavity enlarges the outer volume.", "Erklärt, dass der Hohlraum das Außenvolumen vergrößert.") }] },
      ],
      scenarios: [
        { // k1 içi boş demir küre (şamandıra)
          vars: { d: 7.9, V: { values: [500, 800, 1000] }, m: { values: [395, 790, 1185] }, Vm: "m / d", Vb: "V - Vm", ys: "if(m < V, 1, if(m == V, 2, 3))" },
          where: ["Vb > 0"],
          figure: (v, f) => fig(f, v, { not: [FC(f, "demir küre", "iron sphere", "Eisenkugel"), "V_{" + FC(f, "dış", "outer", "außen") + "} = " + f.$("V") + " cm³", "m = " + f.$("m") + " g", "d_{demir} = " + f.n(7.9, 1) + " g/cm³"] }),
          text: X((w) => w("Bir liman şamandırasının içi boş demir küresinin dış hacmi {V} cm³, kütlesi {m} g'dır. Demirin özkütlesi 7,9 g/cm³'tür.",
            "The hollow iron sphere of a harbour buoy has an outer volume of {V} cm³ and a mass of {m} g. Iron has a density of 7.9 g/cm³.",
            "Die hohle Eisenkugel einer Hafenboje hat ein Außenvolumen von {V} cm³ und eine Masse von {m} g. Eisen hat die Dichte 7,9 g/cm³.")),
        },
        { // k2 içi boş alüminyum küp
          vars: { d: 2.7, V: { values: [216, 512, 1000] }, m: { values: [270, 540, 810] }, Vm: "m / d", Vb: "V - Vm", ys: "if(m < V, 1, if(m == V, 2, 3))" },
          where: ["Vb > 0"],
          figure: (v, f) => fig(f, v, { kup: true, not: [FC(f, "alüminyum küp", "aluminium cube", "Aluminiumwürfel"), "V_{" + FC(f, "dış", "outer", "außen") + "} = " + f.$("V") + " cm³", "m = " + f.$("m") + " g", "d_{Al} = " + f.n(2.7, 1) + " g/cm³"] }),
          text: X((w) => w("Bir tasarım öğrencisi içi boş, kapalı bir alüminyum küp yapıyor. Küpün dış hacmi {V} cm³, kütlesi {m} g'dır. Alüminyumun özkütlesi 2,7 g/cm³'tür.",
            "A design student makes a closed, hollow aluminium cube. The cube has an outer volume of {V} cm³ and a mass of {m} g. Aluminium has a density of 2.7 g/cm³.",
            "Eine Designstudentin baut einen geschlossenen, hohlen Aluminiumwürfel. Er hat ein Außenvolumen von {V} cm³ und eine Masse von {m} g. Aluminium hat die Dichte 2,7 g/cm³.")),
        },
        { // k3 bakır süs topu
          vars: { d: 8.9, V: { values: [100, 150, 200] }, m: { values: [89, 178, 267] }, Vm: "m / d", Vb: "V - Vm", ys: "if(m < V, 1, if(m == V, 2, 3))" },
          where: ["Vb > 0"],
          figure: (v, f) => fig(f, v, { not: [FC(f, "bakır top", "copper ball", "Kupferkugel"), "V_{" + FC(f, "dış", "outer", "außen") + "} = " + f.$("V") + " cm³", "m = " + f.$("m") + " g", "d_{bakır} = " + f.n(8.9, 1) + " g/cm³"] }),
          text: X((w) => w("Bakırdan yapılmış, içi boş ve kapalı bir süs topunun dış hacmi {V} cm³, kütlesi {m} g'dır. Bakırın özkütlesi 8,9 g/cm³'tür.",
            "A closed, hollow decorative ball made of copper has an outer volume of {V} cm³ and a mass of {m} g. Copper has a density of 8.9 g/cm³.",
            "Eine geschlossene, hohle Zierkugel aus Kupfer hat ein Außenvolumen von {V} cm³ und eine Masse von {m} g. Kupfer hat die Dichte 8,9 g/cm³.")),
        },
        { // k4 kapaklı cam kavanoz (boş): cam hacmi
          vars: { d: 2.5, V: { values: [300, 400, 500] }, m: { values: [250, 375, 500, 625] }, Vm: "m / d", Vb: "V - Vm", ys: "if(m < V, 1, if(m == V, 2, 3))" },
          where: ["Vb > 0"],
          figure: (v, f) => fig(f, v, { kup: true, not: [FC(f, "kapalı cam kavanoz", "closed glass jar", "geschlossenes Glas"), "V_{" + FC(f, "dış", "outer", "außen") + "} = " + f.$("V") + " cm³", "m = " + f.$("m") + " g", "d_{cam} = " + f.n(2.5, 1) + " g/cm³"] }),
          text: X((w) => w("Kapağı sıkıca kapatılmış boş bir cam kavanozun dış hacmi {V} cm³, kütlesi {m} g'dır. Camın özkütlesi 2,5 g/cm³'tür; kapağın kütlesini ve içindeki havayı önemsemeyiniz.",
            "An empty glass jar with a tightly closed lid has an outer volume of {V} cm³ and a mass of {m} g. Glass has a density of 2.5 g/cm³; ignore the lid's mass and the air inside.",
            "Ein leeres Glas mit fest verschlossenem Deckel hat ein Außenvolumen von {V} cm³ und eine Masse von {m} g. Glas hat die Dichte 2,5 g/cm³; Deckelmasse und Luft im Inneren vernachlässigen.")),
        },
        { // k5 içi boş çelik sandık (dalgıç çantası): batar mı
          vars: { d: 8, V: { values: [2000, 3000] }, m: { values: [4000, 6000, 8000] }, Vm: "m / d", Vb: "V - Vm", ys: "if(m < V, 1, if(m == V, 2, 3))" },
          where: ["Vb > 0"],
          figure: (v, f) => fig(f, v, { kup: true, not: [FC(f, "çelik kutu", "steel box", "Stahlkasten"), "V_{" + FC(f, "dış", "outer", "außen") + "} = " + f.$("V") + " cm³", "m = " + f.$("m") + " g", "d_{çelik} = " + f.n(8) + " g/cm³"] }),
          text: X((w) => w("Bir dalgıcın kullandığı kapalı, içi boş çelik kutunun dış hacmi {V} cm³, kütlesi {m} g'dır. Çeliğin özkütlesi 8 g/cm³'tür.",
            "A closed, hollow steel box used by a diver has an outer volume of {V} cm³ and a mass of {m} g. Steel has a density of 8 g/cm³.",
            "Ein geschlossener, hohler Stahlkasten eines Tauchers hat ein Außenvolumen von {V} cm³ und eine Masse von {m} g. Stahl hat die Dichte 8 g/cm³.")),
        },
      ],
    });
  }
})();
