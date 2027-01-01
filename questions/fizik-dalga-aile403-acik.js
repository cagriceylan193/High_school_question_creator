// FİZİK · dalga (eski programda 10. sınıf, Maarif 10; açık uçlu) — #403: 10'un altındaki hücreyi tamamlama.
//   yazili-dalga-yay-boyuna-sikisma (FİZ.10.4.3): sarmal yayda boyuna dalga, sıkışma aralıklarından dalga boyu ve sürat
//   yazili-dalga-ip-gerginlik-tablo (FİZ.10.4.4): gerilme kuvveti–sürat ölçümlerinden v ∝ √F, ipin birim uzunluk kütlesi
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const rk = (e, k) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const add = (t) => QB.add({ subject: "fizik", topic: "dalga", grade: 10, type: "yazili", ...t });

  // ======================= 1) sarmal yayda boyuna dalga =======================
  {
    // halkalar: denge konumu u, çizim konumu u + A·sin(2πu/λ); sıkışma merkezleri u = λ/2 + mλ. o: {lam px, L px, olcu: [[m1, m2, etiket]] (sıkışma sıraları), cetvel (cm/px), yazi}
    const fig = (f, v, o) => {
      const s = f.svg(340, o.cetvel ? 160 : 180), x0 = 24, y1 = 62, y2 = 102, lam = o.lam, A = (0.8 * lam) / (2 * Math.PI), adim = lam / 12;
      s.add(f.rect(4, 70, 18, 24, "obj", 3), f.text(13, 58, FC(f, "el", "hand", "Hand"), { size: 11 }));
      for (let u = 0; u <= o.L; u += adim) { const x = x0 + u + A * Math.sin((2 * Math.PI * u) / lam); s.add(f.line(x, y1, x, y2, "thin")); }
      s.add(f.line(x0, y1 + 20, x0 + o.L, y1 + 20, "thin"));
      const xs = (m) => x0 + lam / 2 + (m - 1) * lam;
      s.add(f.text(xs(1), 44, FC(f, "sıkışma", "compression", "Verdichtung"), { size: 11, halo: true }), f.text(xs(1) + lam / 2, 30, FC(f, "seyrelme", "rarefaction", "Verdünnung"), { size: 11, halo: true }));
      s.add(f.line(xs(1), 50, xs(1), 60, "thin"), f.line(xs(1) + lam / 2, 36, xs(1) + lam / 2, 60, "thin"));
      (o.olcu || []).forEach(([a, b, et], i) => s.add(f.dimH(a === 0 ? x0 : xs(a), b === -1 ? x0 + o.L : b === 0.5 ? xs(a) + lam / 2 : xs(b), 124 + 26 * i, et, true, true)));
      if (o.cetvel) { // cetvel: 10 cm'de bir çentik
        const k = 1 / o.cetvel, yC = 124; s.add(f.line(x0, yC, x0 + o.L, yC, "ln"));
        for (let c = 0; c * k <= o.L + 0.1; c += 10) s.add(f.line(x0 + c * k, yC, x0 + c * k, yC + (c % 50 === 0 ? 10 : 6), "thin"), c % 20 === 0 ? f.text(x0 + c * k, yC + 20, String(c), { size: 10 }) : "");
        s.add(f.text(x0 + o.L + 14, yC + 20, "cm", { a: "start", size: 10 }));
      }
      if (o.yazi) s.add(f.text(336, 14, o.yazi, { a: "end", size: 12, halo: true }));
      return s;
    };
    // kurguya göre açıklama: {if:kurgu == 1|…|{if:kurgu == 2|…|…}} (en çok 4 iç içe)
    const K = (...a) => a.slice(0, -1).reduceRight((acc, t, i) => `{if:kurgu == ${i + 1}|${t}|${acc}}`, a[a.length - 1]);
    const LAM = L3(
      K("1. ve 4. sıkışma arasında 3 dalga boyu var: 3λ = {d} cm →", "Bir sıkışma merkezi ile yanındaki seyrelme merkezi arası yarım dalga boyudur: λ/2 = {e} cm →", "1. ve 5. sıkışma arasında 4 dalga boyu var: 4λ = {d} cm →", "Cetvelde ardışık sıkışma merkezleri arası okunur:", "Yayın {Ly} cm'lik boyunda {nL} tam dalga var: λ = {Ly} / {nL} →"),
      K("There are 3 wavelengths between the 1st and 4th compressions: 3λ = {d} cm →", "A compression centre and the neighbouring rarefaction centre are half a wavelength apart: λ/2 = {e} cm →", "There are 4 wavelengths between the 1st and 5th compressions: 4λ = {d} cm →", "On the ruler, read the distance between neighbouring compression centres:", "The spring's {Ly} cm length holds {nL} whole waves: λ = {Ly} / {nL} →"),
      K("Zwischen der 1. und 4. Verdichtung liegen 3 Wellenlängen: 3λ = {d} cm →", "Verdichtungsmitte und benachbarte Verdünnungsmitte liegen eine halbe Wellenlänge auseinander: λ/2 = {e} cm →", "Zwischen der 1. und 5. Verdichtung liegen 4 Wellenlängen: 4λ = {d} cm →", "Am Lineal liest man den Abstand benachbarter Verdichtungsmitten ab:", "Auf der Federlänge von {Ly} cm liegen {nL} ganze Wellen: λ = {Ly} / {nL} →"));
    const FRK = L3("{if:kurgu == 2|f = 1 / T = {=ff:0} Hz; |{if:kurgu == 3|Her saniye geçen sıkışma sayısı frekanstır: f = {nG} / {t} = {=ff:0} Hz; |}}",
      "{if:kurgu == 2|f = 1 / T = {=ff:0} Hz; |{if:kurgu == 3|The number of compressions passing each second is the frequency: f = {nG} / {t} = {=ff:0} Hz; |}}",
      "{if:kurgu == 2|f = 1 / T = {=ff:0} Hz; |{if:kurgu == 3|Die Zahl der je Sekunde vorbeilaufenden Verdichtungen ist die Frequenz: f = {nG} / {t} = {=ff:0} Hz; |}}");
    const cat = (a, b) => L3(a.tr + b.tr, a.en + b.en, a.de + b.de);
    const TUR = [L3("Boyuna dalga", "Longitudinal wave", "Longitudinalwelle"), L3("Enine dalga", "Transverse wave", "Transversalwelle")];
    add({
      id: "yazili-dalga-yay-boyuna-sikisma", level: 2, aile: "dalga-yay-boyuna-yazili", outcome: "FİZ.10.4.3",
      parts: [
        { kind: "select", points: 1, options: TUR, answer: "1",
          text: L3("Yayda oluşan dalga hangi türdendir?", "What type of wave forms in the spring?", "Welche Art von Welle entsteht in der Feder?"),
          solution: L3("Halkalar dalganın ilerleme doğrultusunda ileri geri titreşir, sıkışma ve seyrelmeler oluşur: boyuna dalga.", "The coils vibrate back and forth along the direction of travel, forming compressions and rarefactions: a longitudinal wave.", "Die Windungen schwingen in Ausbreitungsrichtung hin und her, es entstehen Verdichtungen und Verdünnungen: eine Longitudinalwelle.") },
        { kind: "number", points: 2, unit: U("cm"), answer: "lam", decimals: 0,
          partial: [{ points: 1, text: L3("Ardışık iki sıkışma merkezi arasının bir dalga boyu olduğunu kullanır.", "Uses that the distance between two neighbouring compression centres is one wavelength.", "Nutzt, dass der Abstand zweier benachbarter Verdichtungsmitten eine Wellenlänge ist.") }],
          text: L3("Dalganın dalga boyu kaç cm'dir?", "What is the wavelength of the wave, in cm?", "Wie groß ist die Wellenlänge in cm?"),
          solution: cat(LAM, L3(" λ = {lam} cm.", " λ = {lam} cm.", " λ = {lam} cm.")) },
        { kind: "number", points: 2, unit: U("cm/s"), answer: "vv", decimals: 0,
          text: L3("Dalganın yayılma sürati kaç cm/s'dir?", "What is the speed of the wave, in cm/s?", "Wie groß ist die Ausbreitungsgeschwindigkeit der Welle in cm/s?"),
          solution: cat(FRK, U("v = λ · f = {lam} · {=ff:0} = {vv} cm/s.")) },
        { kind: "text", points: 2,
          text: L3("Yaydaki bir halka hangi doğrultuda titreşir? Aynı yayda enine dalga oluşturmak için el nasıl hareket ettirilmelidir?", "In which direction does a coil of the spring vibrate? How must the hand move to make a transverse wave in the same spring?", "In welcher Richtung schwingt eine Windung der Feder? Wie muss die Hand bewegt werden, um in derselben Feder eine Transversalwelle zu erzeugen?"),
          model: L3("Boyuna dalgada halkalar, dalganın ilerlediği doğrultuda (yay boyunca) ileri geri titreşir; yerinden ayrılıp dalgayla birlikte gitmez. Enine dalga için el, yay doğrultusuna dik olarak (örneğin sağa sola ya da yukarı aşağı) titreştirilmelidir; o zaman halkalar ilerleme doğrultusuna dik titreşir.",
            "In a longitudinal wave the coils vibrate back and forth along the direction of travel (along the spring); they do not travel with the wave. For a transverse wave the hand must move perpendicular to the spring (for example side to side or up and down); then the coils vibrate perpendicular to the direction of travel.",
            "Bei einer Longitudinalwelle schwingen die Windungen in Ausbreitungsrichtung (entlang der Feder) hin und her; sie wandern nicht mit der Welle. Für eine Transversalwelle muss die Hand senkrecht zur Feder bewegt werden (z. B. seitlich oder auf und ab); dann schwingen die Windungen senkrecht zur Ausbreitungsrichtung."),
          rubric: [{ points: 1, text: L3("Halkaların ilerleme doğrultusunda titreştiğini ve dalgayla taşınmadığını belirtir.", "States that the coils vibrate along the direction of travel and are not carried along.", "Gibt an, dass die Windungen in Ausbreitungsrichtung schwingen und nicht mitgeführt werden.") },
            { points: 1, text: L3("Enine dalga için elin yay doğrultusuna dik hareket etmesi gerektiğini belirtir.", "States that the hand must move perpendicular to the spring for a transverse wave.", "Gibt an, dass die Hand für eine Transversalwelle senkrecht zur Feder bewegt werden muss.") }] },
      ],
      scenarios: [
        { // k1 1. ve 4. sıkışma arası uzaklık, frekans verili
          vars: { d: { values: [90, 120, 150] }, ff: { values: [2, 4] }, lam: "d / 3", vv: "lam * ff" },
          figure: (v, f) => fig(f, v, { lam: 80, L: 300, olcu: [[1, 4, "d = " + f.$("d") + " cm"]], yazi: "f = " + f.$("ff") + " Hz" }),
          text: X((w) => w("Yerde duran uzun bir sarmal yayın bir ucu, elle yay doğrultusunda ileri geri {ff} Hz frekansla titreştiriliyor. Yayda oluşan sıkışmalardan 1. ile 4.'nün merkezleri arasındaki uzaklık {d} cm ölçülüyor.",
            "One end of a long coiled spring lying on the floor is moved back and forth along the spring by hand at {ff} Hz. The distance between the centres of the 1st and the 4th compressions is measured as {d} cm.",
            "Ein Ende einer langen Schraubenfeder, die auf dem Boden liegt, wird mit der Hand in Federrichtung mit {ff} Hz hin und her bewegt. Der Abstand zwischen den Mitten der 1. und der 4. Verdichtung beträgt {d} cm.")),
        },
        { // k2 sıkışma–seyrelme arası, periyot verili
          vars: { e: { values: [15, 20, 25] }, T: { values: [0.5, 0.25] }, ff: "1 / T", lam: "2 * e", vv: "lam * ff" },
          where: [rk("vv", 0)],
          figure: (v, f) => fig(f, v, { lam: 96, L: 300, olcu: [[1, 0.5, f.$("e") + " cm"]], yazi: "T = " + f.n(v.T, 2) + " s" }),
          text: X((w) => w("Bir öğrenci, gergin bir sarmal yayın ucunu yay doğrultusunda ileri geri iterek periyodu {T} s olan bir dalga oluşturuyor. Bir sıkışmanın merkezi ile hemen yanındaki seyrelmenin merkezi arasındaki uzaklık {e} cm'dir.",
            "A student pushes the end of a stretched coiled spring back and forth along its length, making a wave with a period of {T} s. The distance from the centre of a compression to the centre of the neighbouring rarefaction is {e} cm.",
            "Ein Schüler stößt das Ende einer gespannten Schraubenfeder in Längsrichtung hin und her und erzeugt eine Welle mit der Periode {T} s. Der Abstand von der Mitte einer Verdichtung zur Mitte der benachbarten Verdünnung beträgt {e} cm.")),
        },
        { // k3 1. ve 5. sıkışma; belli sürede geçen sıkışma sayısından frekans
          vars: { d: { values: [80, 120] }, t: { values: [3, 4] }, nG: 12, ff: "nG / t", lam: "d / 4", vv: "lam * ff" },
          figure: (v, f) => fig(f, v, { lam: 64, L: 300, olcu: [[1, 5, "d = " + f.$("d") + " cm"]], yazi: "12 " + FC(f, "sıkışma", "compressions", "Verdichtungen") + " / " + f.$("t") + " s" }),
          text: X((w) => w("Sarmal bir yayda boyuna dalga oluşturuluyor. Yayın yanına konan bir işaretin önünden {t} s içinde {nG} sıkışma geçiyor. Yaydaki 1. ve 5. sıkışmaların merkezleri arası {d} cm'dir.",
            "A longitudinal wave is made in a coiled spring. In {t} s, {nG} compressions pass a marker placed beside the spring. The centres of the 1st and 5th compressions are {d} cm apart.",
            "In einer Schraubenfeder wird eine Longitudinalwelle erzeugt. An einer Markierung neben der Feder laufen in {t} s {nG} Verdichtungen vorbei. Die Mitten der 1. und 5. Verdichtung liegen {d} cm auseinander.")),
        },
        { // k4 cetvel üzerinden okuma
          vars: { lam: { values: [20, 25] }, ff: { values: [3, 5] }, vv: "lam * ff" },
          figure: (v, f) => fig(f, v, { lam: v.lam * 3, L: 300, cetvel: 1 / 3, yazi: "f = " + f.$("ff") + " Hz" }),
          text: X((w) => w("Laboratuvar masasında bir cetvelin yanına konan sarmal yayda, {ff} Hz frekanslı bir titreşim üreteciyle boyuna dalga oluşturuluyor. Şekilde yayın fotoğraftaki görünümü ve cetvel verilmiştir.",
            "On a lab bench, a longitudinal wave is made in a coiled spring lying next to a ruler, using a vibration generator at {ff} Hz. The figure shows the spring as photographed, with the ruler.",
            "Auf einem Labortisch wird in einer Schraubenfeder neben einem Lineal mit einem Schwingungserzeuger von {ff} Hz eine Longitudinalwelle erzeugt. Die Abbildung zeigt die Feder wie fotografiert samt Lineal.")),
        },
        { // k5 yay boyunca tam sayıda dalga boyu
          vars: { Ly: 200, nL: { values: [4, 5] }, ff: { values: [2, 3] }, lam: "Ly / nL", vv: "lam * ff" },
          figure: (v, f) => fig(f, v, { lam: 300 / v.nL, L: 300, olcu: [[0, -1, f.$("Ly") + " cm"]], yazi: "f = " + f.$("ff") + " Hz" }),
          text: X((w) => w("Gerili hâldeki boyu {Ly} cm olan bir sarmal yayda, {ff} Hz frekanslı boyuna dalga oluşturuluyor. Belli bir anda yayın tamamında tam {nL} dalga boyu bulunduğu görülüyor.",
            "A longitudinal wave of {ff} Hz is made in a coiled spring that is {Ly} cm long when stretched. At one moment the whole spring holds exactly {nL} wavelengths.",
            "In einer gespannten Schraubenfeder von {Ly} cm Länge wird eine Longitudinalwelle mit {ff} Hz erzeugt. In einem Augenblick liegen auf der ganzen Feder genau {nL} Wellenlängen.")),
        },
      ],
    });
  }

  // ======================= 2) ipte sürat: gerilme kuvveti ölçüm tablosu =======================
  {
    // üstte düzenek (o.tur: "makara" | "dinamometre" | "direk"), altta ölçüm tablosu (o.sutun başlığı, o.satir [[x, v], …])
    const fig = (f, v, o) => {
      const s = f.svg(340, 214), yI = 52;
      const atma = (xa) => { const P = []; for (let x = xa - 22; x <= xa + 22; x += 2) P.push([x, yI - 12 * Math.exp(-((x - xa) * (x - xa)) / 60)]); return f.polyline(P, "ln"); };
      if (o.tur === "direk") {
        s.add(f.line(40, 30, 40, 96, "ln thick"), f.line(290, 30, 290, 96, "ln thick"), f.line(20, 96, 310, 96, "ln"), f.line(40, yI, 290, yI, "ln"), atma(110));
        s.add(f.rect(206, yI - 4, 22, 8, "obj", 2), f.text(217, yI + 16, FC(f, "gergi", "tensioner", "Spanner"), { size: 10 }));
      } else {
        s.add(f.duvar(30, 28, 80, -1), atma(110));
        if (o.tur === "makara") {
          s.add(f.line(30, yI, 262, yI, "ln"), f.makara(262, yI + 8, 8), f.line(270, yI + 8, 270, 74, "ln"), f.rect(258, 74, 24, 20, "obj", 2), f.text(270, 84, "m", { size: 11 }), f.line(262, yI + 8, 240, 104, "ln"), f.line(224, 104, 256, 104, "ln"));
        } else {
          s.add(f.line(30, yI, 196, yI, "ln"), f.rect(196, yI - 7, 46, 14, "obj", 3), f.line(242, yI, 256, yI, "ln"), f.arrow(256, yI, 300, yI, "acc"), f.text(308, yI, "F", { a: "start", cls: "b" }));
        }
      }
      s.add(f.table(70, 112, [110, 110], 24, [[o.sutun, "v (m/s)"], ...o.satir.map((r) => r.map(String))]));
      return s;
    };
    add({
      id: "yazili-dalga-ip-gerginlik-tablo", level: 3, aile: "dalga-ip-gerginlik-yazili", outcome: "FİZ.10.4.4",
      parts: [
        { kind: "number", points: 2, unit: U("m/s"), answer: "v3", decimals: 0,
          partial: [{ points: 1, text: L3("Gerilme kuvveti k² katına çıkınca süratin k katına çıktığını (v ∝ √F) tablodan çıkarır.", "Infers from the table that multiplying the tension by k² multiplies the speed by k (v ∝ √F).", "Folgert aus der Tabelle, dass k²-fache Spannkraft k-fache Geschwindigkeit bedeutet (v ∝ √F).") }],
          text: L3("Tablodaki son ölçümde atmanın sürati kaç m/s'dir?", "What is the pulse speed in the last measurement of the table, in m/s?", "Wie groß ist die Geschwindigkeit des Pulses bei der letzten Messung der Tabelle, in m/s?"),
          solution: L3("İlk iki ölçümde gerilme kuvveti k² katına çıkınca sürat k katına çıkıyor: v ∝ √F. Son satırda F = {=F3:0} N, yani F₁'in {=F3/F1:2} katı: v = {v1} · √{=F3/F1:2} = {v3} m/s.",
            "In the first two measurements, k² times the tension gives k times the speed: v ∝ √F. In the last row F = {=F3:0} N, which is {=F3/F1:2} times F₁: v = {v1} · √{=F3/F1:2} = {v3} m/s.",
            "In den ersten beiden Messungen führt die k²-fache Spannkraft zur k-fachen Geschwindigkeit: v ∝ √F. In der letzten Zeile ist F = {=F3:0} N, also das {=F3/F1:2}-fache von F₁: v = {v1} · √{=F3/F1:2} = {v3} m/s.") },
        { kind: "number", points: 2, unit: U("g/m"), answer: "mu", decimals: 1,
          partial: [{ points: 1, text: L3("v = √(F / μ) bağıntısını kullanır.", "Uses v = √(F / μ).", "Verwendet v = √(F / μ).") }],
          text: L3("İpin birim uzunluğunun kütlesi kaç g/m'dir? (v = √(F / μ))", "What is the mass per unit length of the rope, in g/m? (v = √(F / μ))", "Wie groß ist die Masse pro Längeneinheit des Seils in g/m? (v = √(F / μ))"),
          solution: L3("İlk satırdan: μ = F₁ / v₁² = {=F1:1} / {v1}² = {=mu/1000:4} kg/m = {mu} g/m.", "From the first row: μ = F₁ / v₁² = {=F1:1} / {v1}² = {=mu/1000:4} kg/m = {mu} g/m.", "Aus der ersten Zeile: μ = F₁ / v₁² = {=F1:1} / {v1}² = {=mu/1000:4} kg/m = {mu} g/m.") },
        { kind: "number", points: 2, unit: U("s"), answer: "tt", decimals: 2,
          text: L3("İpin boyu {l} m ve gerilme kuvveti {F4} N iken bir atma ipin bir ucundan öbür ucuna kaç saniyede ulaşır?", "With the rope {l} m long and the tension {F4} N, how many seconds does a pulse take to go from one end of the rope to the other?", "Wie viele Sekunden braucht ein Puls bei {l} m Seillänge und {F4} N Spannkraft von einem Ende zum anderen?"),
          solution: L3("v = √({F4} / {=mu/1000:4}) = {=sqrt(F4/(mu/1000)):0} m/s; t = {l} / {=sqrt(F4/(mu/1000)):0} = {tt} s.", "v = √({F4} / {=mu/1000:4}) = {=sqrt(F4/(mu/1000)):0} m/s; t = {l} / {=sqrt(F4/(mu/1000)):0} = {tt} s.", "v = √({F4} / {=mu/1000:4}) = {=sqrt(F4/(mu/1000)):0} m/s; t = {l} / {=sqrt(F4/(mu/1000)):0} = {tt} s.") },
        { kind: "text", points: 2,
          text: L3("Aynı gerilme kuvvetinde, aynı maddeden yapılmış daha kalın bir ip kullanılsaydı atmanın sürati nasıl değişirdi? Gerekçesiyle açıklayınız.", "If a thicker rope of the same material were used at the same tension, how would the pulse speed change? Explain why.", "Wie würde sich die Pulsgeschwindigkeit bei gleicher Spannkraft mit einem dickeren Seil aus demselben Material ändern? Begründen Sie."),
          model: L3("Kalın ipin birim uzunluğunun kütlesi (μ) daha büyüktür. Sürat v = √(F / μ) olduğundan, F aynı kalırken μ büyüyünce sürat azalır; atma daha yavaş ilerler.",
            "A thicker rope has a larger mass per unit length (μ). Since v = √(F / μ), a larger μ at the same F means a lower speed; the pulse travels more slowly.",
            "Ein dickeres Seil hat eine größere Masse pro Länge (μ). Wegen v = √(F / μ) sinkt bei gleichem F mit größerem μ die Geschwindigkeit; der Puls läuft langsamer."),
          rubric: [{ points: 1, text: L3("Kalın ipte birim uzunluk kütlesinin arttığını belirtir.", "States that the thicker rope has a larger mass per unit length.", "Gibt an, dass das dickere Seil eine größere Masse pro Länge hat.") },
            { points: 1, text: L3("Süratin azalacağını v = √(F / μ) ile gerekçelendirir.", "Justifies the lower speed with v = √(F / μ).", "Begründet die kleinere Geschwindigkeit mit v = √(F / μ).") }] },
      ],
      scenarios: [
        { // k1 makaradan asılı kütleler (g): F = m·g
          vars: { m1: 100, F1: "m1 / 1000 * 10", F3: "9 * F1", v1: { values: [10, 20] }, v3: "v1 * sqrt(F3 / F1)", mu: "F1 / (v1 * v1) * 1000", F4: { values: [16, 25] }, l: { values: [4, 6] }, tt: "l / sqrt(F4 / (mu / 1000))" },
          where: [rk("tt", 2)],
          figure: (v, f) => fig(f, v, { tur: "makara", sutun: "m (g)", satir: [[100, v.v1], [400, 2 * v.v1], [900, "?"]] }),
          text: X((w) => w("Bir ucu duvara bağlı ip, makaranın üzerinden geçirilerek ucuna kütleler asılıyor; ipte bir atma oluşturulup sürati ölçülüyor. Asılan kütleye göre ölçülen süratler tabloda verilmiştir. (g = 10 m/s²)",
            "A rope tied to a wall passes over a pulley, and masses are hung from its end; a pulse is sent along the rope and its speed is measured. The table gives the measured speeds for each hanging mass. (g = 10 m/s²)",
            "Ein an der Wand befestigtes Seil läuft über eine Rolle, am Ende hängen Massestücke; ein Puls wird erzeugt und seine Geschwindigkeit gemessen. Die Tabelle zeigt die Messwerte je angehängter Masse. (g = 10 m/s²)")),
        },
        { // k2 dinamometreyle çekilen halat
          vars: { F1: { values: [2, 8] }, F3: "9 * F1", v1: 4, v3: "v1 * sqrt(F3 / F1)", mu: "F1 / (v1 * v1) * 1000", F4: { values: [50, 72] }, l: { values: [6, 12] }, tt: "l / sqrt(F4 / (mu / 1000))" },
          where: [rk("tt", 2)],
          figure: (v, f) => fig(f, v, { tur: "dinamometre", sutun: "F (N)", satir: [[v.F1, 4], [4 * v.F1, 8], [9 * v.F1, "?"]] }),
          text: X((w) => w("Duvara bağlı kalın bir halat, ucundaki dinamometreden çekilerek geriliyor. Dinamometrenin gösterdiği gerilme kuvvetine göre halatta ölçülen atma süratleri tabloda verilmiştir.",
            "A thick rope tied to a wall is pulled tight through a spring balance at its end. The table gives the pulse speeds measured for each tension shown by the spring balance.",
            "Ein dickes, an der Wand befestigtes Seil wird über einen Kraftmesser am Ende gespannt. Die Tabelle zeigt die gemessenen Pulsgeschwindigkeiten zu jeder angezeigten Spannkraft.")),
        },
        { // k3 iki direk arası çelik halat; 1, 4, 16 kat
          vars: { F1: 9, F3: "16 * F1", v1: { values: [15, 30] }, v3: "v1 * sqrt(F3 / F1)", mu: "F1 / (v1 * v1) * 1000", F4: 100, l: { values: [10, 20] }, tt: "l / sqrt(F4 / (mu / 1000))" },
          where: [rk("tt", 2)],
          figure: (v, f) => fig(f, v, { tur: "direk", sutun: "F (N)", satir: [[9, v.v1], [36, 2 * v.v1], [144, "?"]] }),
          text: X((w) => w("İki direk arasına gerilen ince bir çelik halatın gerilme kuvveti bir gergi vidasıyla ayarlanıyor ve halata vurularak oluşturulan atmanın sürati ölçülüyor. Ölçümler tabloda verilmiştir.",
            "The tension of a thin steel cable stretched between two posts is set with a tensioner, and the speed of a pulse made by tapping the cable is measured. The measurements are in the table.",
            "Die Spannkraft eines dünnen Stahlseils zwischen zwei Masten wird mit einem Spanner eingestellt; gemessen wird die Geschwindigkeit eines durch Anschlagen erzeugten Pulses. Die Messwerte stehen in der Tabelle.")),
        },
        { // k4 makarada kilogramlık kütleler, satırlar karışık sırada
          vars: { m1: 0.5, F1: "m1 * 10", F3: "4 * F1", v1: { values: [5, 10] }, v3: "v1 * sqrt(F3 / F1)", mu: "F1 / (v1 * v1) * 1000", F4: 80, l: { values: [3, 4] }, tt: "l / sqrt(F4 / (mu / 1000))" },
          where: [rk("tt", 2)],
          figure: (v, f) => fig(f, v, { tur: "makara", sutun: "m (kg)", satir: [[f.n(0.5, 1), v.v1], [f.n(4.5, 1), 3 * v.v1], [2, "?"]] }),
          text: X((w) => w("Bir deneyde makaradan geçen ipin ucuna sırayla 0,5 kg, 4,5 kg ve 2 kg kütleler asılıyor ve ipteki atmanın sürati ölçülüyor. Sonuçlar ölçüm sırasıyla tabloda verilmiştir. (g = 10 m/s²)",
            "In an experiment, masses of 0.5 kg, 4.5 kg and 2 kg are hung in turn from the end of a rope that runs over a pulley, and the pulse speed in the rope is measured. The results are in the table in the order measured. (g = 10 m/s²)",
            "In einem Versuch werden nacheinander 0,5 kg, 4,5 kg und 2 kg an ein über eine Rolle laufendes Seil gehängt und die Pulsgeschwindigkeit gemessen. Die Ergebnisse stehen in Messreihenfolge in der Tabelle. (g = 10 m/s²)")),
        },
        { // k5 gerilme azaltılıyor: F/4 → v/2
          vars: { F1: 8, F3: "F1 / 4", v1: { values: [4, 8] }, v3: "v1 * sqrt(F3 / F1)", mu: "F1 / (v1 * v1) * 1000", F4: { values: [18, 50] }, l: { values: [3, 6] }, tt: "l / sqrt(F4 / (mu / 1000))" },
          where: [rk("tt", 2)],
          figure: (v, f) => fig(f, v, { tur: "dinamometre", sutun: "F (N)", satir: [[8, v.v1], [32, 2 * v.v1], [2, "?"]] }),
          text: X((w) => w("Bir öğrenci, duvara bağladığı ipi dinamometreyle farklı kuvvetlerle gererek ipte atmalar oluşturuyor. İlk iki ölçümün sonucu ve son ölçümdeki gerilme kuvveti tabloda verilmiştir.",
            "A student stretches a rope tied to a wall with a spring balance at different forces and sends pulses along it. The table gives the first two results and the tension in the last measurement.",
            "Ein Schüler spannt ein an der Wand befestigtes Seil mit einem Kraftmesser unterschiedlich stark und erzeugt Pulse. Die Tabelle zeigt die ersten beiden Ergebnisse und die Spannkraft der letzten Messung.")),
        },
      ],
    });
  }
})();
