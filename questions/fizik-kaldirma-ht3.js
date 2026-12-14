// FİZİK · kaldırma kuvveti — ht3 açık uçlu kalıpları (issue #167, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s²; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht3.js) yeniden hesaplar.
//   9. sınıf: iki-sivi (aynı cisim iki farklı sıvıda yüzer: özkütle, batık oran, kaldırma kuvveti),
//             tasma-kabi (taşırma kabında batan ve yüzen cisim: taşan sıvının kütlesi/hacmi, kaldırma kuvveti)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const OLC = (V, max, a, b) => a + (b - a) * Math.min(1, V / max);

  // ---- şekil: aynı cisim iki ayrı kapta yüzer (sol: sıvı 1, sağ: sıvı 2) ----
  // o: {obj: {kind, w, h}, r1, r2 (batık oran), s1, s2: {ad: [tr, en, de], cls, d (yazı)}}
  function ikiFig(f, o) {
    const s = f.svg(340, 190), W = 130, BY = 44, BH = 110, YB = BY + BH, lh = 72, yT = YB - lh, b = o.obj;
    [[20, o.r1, o.s1], [190, o.r2, o.s2]].forEach(([x0, r, sv], i) => {
      const cx = x0 + W / 2, yTop = yT - (1 - r) * b.h;
      s.add(f.kapSivi(x0, BY, W, BH, lh, { kind: "beher", cls: sv.cls }), f.cisimSekli(cx, yTop + b.h / 2, b.w, b.h, b.kind),
        f.text(cx, 16, FC(f, ...sv.ad), { halo: true }), f.text(cx, 32, sv.d, { halo: true }));
    });
    s.add(f.text(170, 176, o.alt, { cls: "mut" }));
    return s;
  }

  // ======================= 9 · kaldırma · iki-sivi =======================
  {
    QB.add({
      id: "yazili-kaldirma-iki-sivi-yuzen-cisim-batik-oran", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
      aile: "ht3-iki-sivi", type: "yazili", outcome: "FİZ.9.3.5",
      parts: [
        { kind: "number", points: 2, unit: U("g/cm³"), answer: "d", decimals: 2,
          partial: [{ points: 1, text: L3("Yüzen cisimde F_k = G yazar.", "Writes F_b = G for the floating body.", "Schreibt F_A = G für den schwimmenden Körper.") }],
          text: L3("Cismin özkütlesi kaç g/cm³'tür?", "What is the density of the body, in g/cm³?", "Wie groß ist die Dichte des Körpers, in g/cm³?"),
          solution: L3("Yüzdüğü için F_k = G: d₁ · V_batık = d_c · V. d_c = d₁ · (V_batık / V) = {d1} · {=p1/100:2} = {d} g/cm³.", "Since it floats, F_b = G: d₁ · V_sub = d_b · V. d_b = d₁ · (V_sub / V) = {d1} · {=p1/100:2} = {d} g/cm³.", "Da er schwimmt, gilt F_A = G: d₁ · V_eingetaucht = d_K · V. d_K = d₁ · (V_eingetaucht / V) = {d1} · {=p1/100:2} = {d} g/cm³.") },
        { kind: "number", points: 3, unit: U("%"), answer: "r2", decimals: 1,
          partial: [{ points: 1, text: L3("Cismin özkütlesini iki sıvı için de kullanır.", "Uses the body's density for both liquids.", "Verwendet die Dichte des Körpers für beide Flüssigkeiten.") }, { points: 1, text: L3("Batık hacim oranını d_cisim / d_sıvı olarak yazar.", "Writes the submerged fraction as d_body / d_liquid.", "Schreibt den eingetauchten Anteil als d_Körper / d_Flüssigkeit.") }],
          text: L3("Aynı cisim ikinci sıvıya konduğunda hacminin yüzde kaçı sıvıya batar?", "When the same body is placed in the second liquid, what percentage of its volume is submerged?", "Wie viel Prozent seines Volumens tauchen ein, wenn derselbe Körper in die zweite Flüssigkeit gelegt wird?"),
          solution: L3("Yine F_k = G olur: d₂ · V_batık = d_c · V. V_batık / V = d_c / d₂ = {d} / {d2} = {=d/d2:3}, yani %{r2}.", "Again F_b = G: d₂ · V_sub = d_b · V. V_sub / V = d_b / d₂ = {d} / {d2} = {=d/d2:3}, i.e. {r2} %.", "Wieder F_A = G: d₂ · V_eingetaucht = d_K · V. V_eingetaucht / V = d_K / d₂ = {d} / {d2} = {=d/d2:3}, also {r2} %.") },
        { kind: "number", points: 2, unit: U("N"), answer: "Fk", decimals: 2,
          partial: [{ points: 1, text: L3("Cismin kütlesini m = d · V ile bulur.", "Finds the mass from m = d · V.", "Bestimmt die Masse mit m = d · V.") }],
          text: L3("Cismin hacmi {V} cm³'tür. Cisme sıvı 2'de etki eden kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "The body has a volume of {V} cm³. How large is the buoyant force on it in liquid 2, in N? (g = 10 m/s²)", "Der Körper hat ein Volumen von {V} cm³. Wie groß ist der Auftrieb auf ihn in Flüssigkeit 2, in N? (g = 10 m/s²)"),
          solution: L3("Cisim yüzdüğü için F_k = G = m · g. m = d · V = {d} · {V} = {=d*V:1} g = {=d*V/1000:4} kg. F_k = {=d*V/1000:4} · 10 = {Fk} N.", "Since the body floats, F_b = G = m · g. m = d · V = {d} · {V} = {=d*V:1} g = {=d*V/1000:4} kg. F_b = {=d*V/1000:4} · 10 = {Fk} N.", "Da der Körper schwimmt, gilt F_A = G = m · g. m = d · V = {d} · {V} = {=d*V:1} g = {=d*V/1000:4} kg. F_A = {=d*V/1000:4} · 10 = {Fk} N.") },
        { kind: "text", points: 2,
          text: L3("Kaldırma kuvveti iki sıvıda aynı mıdır? Cismin iki sıvıdaki batma miktarının neden farklı olduğunu açıklayınız.", "Is the buoyant force the same in both liquids? Explain why the body sinks to different depths in them.", "Ist der Auftrieb in beiden Flüssigkeiten gleich? Erklären Sie, warum der Körper unterschiedlich tief eintaucht."),
          model: L3("Evet, aynıdır: cisim iki sıvıda da yüzdüğü için kaldırma kuvveti her ikisinde de cismin ağırlığına eşittir. Kaldırma kuvveti d_sıvı · V_batık · g olduğundan, aynı kuvveti özkütlesi büyük olan sıvı daha az batık hacimle verir. Bu yüzden cisim özkütlesi büyük sıvıda daha az, küçük sıvıda daha çok batar.", "Yes, it is the same: since the body floats in both liquids, the buoyant force equals its weight in each. As the buoyant force is d_liquid · V_sub · g, the denser liquid provides the same force with a smaller submerged volume. So the body sinks less in the denser liquid and more in the less dense one.", "Ja, er ist gleich: Da der Körper in beiden Flüssigkeiten schwimmt, ist der Auftrieb jeweils gleich seinem Gewicht. Da der Auftrieb d_Flüssigkeit · V_eingetaucht · g beträgt, liefert die dichtere Flüssigkeit dieselbe Kraft mit kleinerem eingetauchtem Volumen. Der Körper taucht also in der dichteren Flüssigkeit weniger und in der weniger dichten stärker ein."),
          rubric: [
            { points: 1, text: L3("Yüzen cisimde kaldırma kuvvetinin her iki sıvıda ağırlığa eşit, dolayısıyla aynı olduğunu belirtir.", "States that for a floating body the buoyant force equals the weight in both liquids, so it is the same.", "Gibt an, dass der Auftrieb beim schwimmenden Körper in beiden Flüssigkeiten gleich dem Gewicht, also gleich ist.") },
            { points: 1, text: L3("Özkütlesi büyük sıvıda batık hacmin daha küçük olduğunu F_k = d · V_batık · g ile gerekçelendirir.", "Justifies with F_b = d · V_sub · g that the submerged volume is smaller in the denser liquid.", "Begründet mit F_A = d · V_eingetaucht · g, dass das eingetauchte Volumen in der dichteren Flüssigkeit kleiner ist.") },
          ] },
      ],
      scenarios: [
        { // k1 çam kütüğü, su → zeytinyağı
          vars: { p1: { values: [40, 48, 56, 60] }, V: { values: [200, 300, 400, 500] }, d1: 1, d2: 0.8, d: "d1 * p1 / 100", r2: "d / d2 * 100", Fk: "d * V / 100" },
          figure: (v, f) => ikiFig(f, { obj: { kind: "kutuk", w: OLC(v.V, 500, 56, 72), h: OLC(v.V, 500, 28, 36) }, r1: v.p1 / 100, r2: v.r2 / 100,
            s1: { ad: ["su", "water", "Wasser"], cls: "liq", d: "d_1 = " + f.n(1, 1) + " g/cm³" }, s2: { ad: ["zeytinyağı", "olive oil", "Olivenöl"], cls: "liq2", d: "d_2 = " + f.n(0.8, 1) + " g/cm³" },
            alt: FC(f, "V = ", "V = ", "V = ") + f.$("V") + " cm³" }),
          text: X((w) => w("Hacmi {V} cm³ olan bir çam parçası, özkütlesi 1 g/cm³ olan suda yüzerken hacminin %{p1} kadarı batıyor. Aynı parça özkütlesi 0,8 g/cm³ olan zeytinyağına konuluyor ve burada da yüzüyor.",
            "A pine block of volume {V} cm³ floats in water (density 1 g/cm³) with {p1} % of its volume submerged. The same block is placed in olive oil of density 0.8 g/cm³ and floats there too.",
            "Ein Kiefernholzstück mit {V} cm³ Volumen schwimmt in Wasser (Dichte 1 g/cm³) mit {p1} % seines Volumens unter der Oberfläche. Dasselbe Stück wird in Olivenöl der Dichte 0,8 g/cm³ gelegt und schwimmt auch dort.")),
        },
        { // k2 kumlu plastik şişe, su → tuzlu su
          vars: { p1: { values: [50, 60, 75, 80] }, V: { values: [400, 500, 600, 800] }, d1: 1, d2: 1.25, d: "d1 * p1 / 100", r2: "d / d2 * 100", Fk: "d * V / 100" },
          figure: (v, f) => ikiFig(f, { obj: { kind: "silindir", w: OLC(v.V, 800, 30, 40), h: OLC(v.V, 800, 44, 56) }, r1: v.p1 / 100, r2: v.r2 / 100,
            s1: { ad: ["su", "water", "Wasser"], cls: "liq", d: "d_1 = " + f.n(1, 1) + " g/cm³" }, s2: { ad: ["tuzlu su", "salt water", "Salzwasser"], cls: "liq3", d: "d_2 = " + f.n(1.25, 2) + " g/cm³" },
            alt: "V = " + f.$("V") + " cm³" }),
          text: X((w) => w("İçine bir miktar kum konmuş, hacmi {V} cm³ olan kapalı bir plastik şişe tatlı suda (1 g/cm³) hacminin %{p1} kadarı batacak şekilde yüzüyor. Şişe, özkütlesi 1,25 g/cm³ olan doygun tuzlu suya aktarılıyor ve orada da yüzüyor.",
            "A sealed plastic bottle of volume {V} cm³ with some sand inside floats in fresh water (1 g/cm³) with {p1} % of its volume submerged. The bottle is moved to saturated salt water of density 1.25 g/cm³ and floats there as well.",
            "Eine verschlossene Plastikflasche mit {V} cm³ Volumen und etwas Sand darin schwimmt in Süßwasser (1 g/cm³) mit {p1} % ihres Volumens unter Wasser. Sie wird in gesättigtes Salzwasser der Dichte 1,25 g/cm³ umgesetzt und schwimmt auch dort.")),
        },
        { // k3 mantar, alkol → su
          vars: { p1: { values: [25, 30, 35, 40] }, V: { values: [40, 60, 80, 100] }, d1: 0.8, d2: 1, d: "d1 * p1 / 100", r2: "d / d2 * 100", Fk: "d * V / 100" },
          figure: (v, f) => ikiFig(f, { obj: { kind: "mantar", w: OLC(v.V, 100, 26, 36), h: OLC(v.V, 100, 32, 44) }, r1: v.p1 / 100, r2: v.r2 / 100,
            s1: { ad: ["alkol", "alcohol", "Alkohol"], cls: "liq2", d: "d_1 = " + f.n(0.8, 1) + " g/cm³" }, s2: { ad: ["su", "water", "Wasser"], cls: "liq", d: "d_2 = " + f.n(1, 1) + " g/cm³" },
            alt: "V = " + f.$("V") + " cm³" }),
          text: X((w) => w("Hacmi {V} cm³ olan bir mantar tıpa, özkütlesi 0,8 g/cm³ olan etil alkolde hacminin %{p1} kadarı batacak şekilde yüzüyor. Tıpa alkolden alınıp özkütlesi 1 g/cm³ olan suya bırakılıyor ve burada da yüzüyor.",
            "A cork stopper of volume {V} cm³ floats in ethyl alcohol (density 0.8 g/cm³) with {p1} % of its volume submerged. It is taken out and put into water of density 1 g/cm³, where it floats as well.",
            "Ein Korken mit {V} cm³ Volumen schwimmt in Ethanol (Dichte 0,8 g/cm³) mit {p1} % seines Volumens unter der Oberfläche. Er wird herausgenommen und in Wasser der Dichte 1 g/cm³ gelegt, wo er ebenfalls schwimmt.")),
        },
        { // k4 plastik küp, gliserin → su
          vars: { p1: { values: [40, 48, 56, 64] }, V: { values: [125, 216, 343, 512] }, d1: 1.25, d2: 1, d: "d1 * p1 / 100", r2: "d / d2 * 100", Fk: "d * V / 100" },
          figure: (v, f) => ikiFig(f, { obj: { kind: "blok", w: OLC(v.V, 512, 38, 52), h: OLC(v.V, 512, 38, 52) }, r1: v.p1 / 100, r2: v.r2 / 100,
            s1: { ad: ["gliserin", "glycerine", "Glycerin"], cls: "liq3", d: "d_1 = " + f.n(1.25, 2) + " g/cm³" }, s2: { ad: ["su", "water", "Wasser"], cls: "liq", d: "d_2 = " + f.n(1, 1) + " g/cm³" },
            alt: "V = " + f.$("V") + " cm³" }),
          text: X((w) => w("Hacmi {V} cm³ olan bir plastik küp, özkütlesi 1,25 g/cm³ olan gliserinde hacminin %{p1} kadarı batacak şekilde yüzüyor. Küp gliserinden çıkarılıp suya (1 g/cm³) bırakılıyor ve suda da yüzüyor.",
            "A plastic cube of volume {V} cm³ floats in glycerine (density 1.25 g/cm³) with {p1} % of its volume submerged. The cube is taken out and put into water (1 g/cm³), where it floats too.",
            "Ein Plastikwürfel mit {V} cm³ Volumen schwimmt in Glycerin (Dichte 1,25 g/cm³) mit {p1} % seines Volumens unter der Oberfläche. Der Würfel wird herausgenommen und in Wasser (1 g/cm³) gelegt, wo er ebenfalls schwimmt.")),
        },
        { // k5 ahşap top, zeytinyağı → gliserin
          vars: { p1: { values: [25, 50, 75] }, V: { values: [100, 150, 200, 250] }, d1: 0.8, d2: 1.25, d: "d1 * p1 / 100", r2: "d / d2 * 100", Fk: "d * V / 100" },
          figure: (v, f) => ikiFig(f, { obj: { kind: "top", w: OLC(v.V, 250, 34, 46), h: OLC(v.V, 250, 34, 46) }, r1: v.p1 / 100, r2: v.r2 / 100,
            s1: { ad: ["zeytinyağı", "olive oil", "Olivenöl"], cls: "liq2", d: "d_1 = " + f.n(0.8, 1) + " g/cm³" }, s2: { ad: ["gliserin", "glycerine", "Glycerin"], cls: "liq3", d: "d_2 = " + f.n(1.25, 2) + " g/cm³" },
            alt: "V = " + f.$("V") + " cm³" }),
          text: X((w) => w("Hacmi {V} cm³ olan hafif bir ahşap top, özkütlesi 0,8 g/cm³ olan zeytinyağında hacminin %{p1} kadarı batacak şekilde yüzüyor. Top yağdan alınıp özkütlesi 1,25 g/cm³ olan gliserine bırakılıyor ve orada da yüzüyor.",
            "A light wooden ball of volume {V} cm³ floats in olive oil (density 0.8 g/cm³) with {p1} % of its volume submerged. The ball is taken out and put into glycerine of density 1.25 g/cm³, where it floats as well.",
            "Eine leichte Holzkugel mit {V} cm³ Volumen schwimmt in Olivenöl (Dichte 0,8 g/cm³) mit {p1} % ihres Volumens unter der Oberfläche. Die Kugel wird herausgenommen und in Glycerin der Dichte 1,25 g/cm³ gelegt, wo sie ebenfalls schwimmt.")),
        },
      ],
    });
  }

  // ---- şekil: taşırma kabı, solda batan cisim, sağda yüzen cisim; oluğun altında toplama kabı ----
  // o: {cls, ad: [tr,en,de], d (yazı), kap: "tup" | "beher", obj1: {kind, w, h}, obj2: {kind, w, h}, v1 (yazı), m2 (yazı)}
  function tasFig(f, o) {
    const s = f.svg(340, 190), W = 88, KY = 40, KH = 90, sy = KY + KH * 0.22, yb = KY + KH;
    [[14, 1], [190, 2]].forEach(([xk, n]) => {
      const cx = xk + W / 2, ob = n === 1 ? o.obj1 : o.obj2, kw = o.kap === "tup" ? 30 : 34, kx = xk + W + 23 - kw / 2;
      s.add(f.tasmaKabi(xk, KY, W, KH, { cls: o.cls, damla: true }), f.kapSivi(kx, sy + 24, kw, 56, 14, { kind: o.kap, cls: o.cls }));
      if (n === 1) s.add(f.cisimSekli(cx, yb - 4 - ob.h / 2, ob.w, ob.h, ob.kind));
      else s.add(f.cisimSekli(cx, sy + 0.1 * ob.h, ob.w, ob.h, ob.kind));
      s.add(f.text(cx, 14, n === 1 ? FC(f, "batan cisim", "sinking body", "sinkender Körper") : FC(f, "yüzen cisim", "floating body", "schwimmender Körper"), { halo: true }),
        f.text(cx, 29, n === 1 ? o.v1 : o.m2, { halo: true }), f.text(cx, 150, FC(f, ...o.ad), { halo: true }), f.text(cx, 168, o.d, { halo: true }));
    });
    return s;
  }
  {
    QB.add({
      id: "yazili-kaldirma-tasma-kabi-tasan-sivi", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
      aile: "ht3-tasma", type: "yazili", outcome: "FİZ.9.3.5",
      parts: [
        { kind: "number", points: 2, unit: U("g"), answer: "mk", decimals: 1,
          partial: [{ points: 1, text: L3("Taşan sıvının hacminin batan cismin hacmine eşit olduğunu yazar.", "Writes that the displaced volume equals the volume of the sunk body.", "Schreibt, dass das verdrängte Volumen dem Volumen des versunkenen Körpers entspricht.") }],
          text: L3("Cisim batırıldığında kaptan taşan sıvının kütlesi kaç g'dır?", "What is the mass of the liquid that overflows when the body is submerged, in g?", "Wie groß ist die Masse der Flüssigkeit, die beim Eintauchen des Körpers überläuft, in g?"),
          solution: L3("Tamamen batan cisim kendi hacmi kadar sıvıyı taşırır: V_taşan = {V1} cm³. m = d · V = {d} · {V1} = {mk} g.", "A fully submerged body displaces a volume equal to its own: V_displaced = {V1} cm³. m = d · V = {d} · {V1} = {mk} g.", "Ein vollständig eingetauchter Körper verdrängt sein eigenes Volumen: V_verdrängt = {V1} cm³. m = d · V = {d} · {V1} = {mk} g.") },
        { kind: "number", points: 2, unit: U("N"), answer: "Fk", decimals: 2,
          partial: [{ points: 1, text: L3("Kaldırma kuvvetini taşan sıvının ağırlığına eşitler.", "Sets the buoyant force equal to the weight of the displaced liquid.", "Setzt den Auftrieb gleich dem Gewicht der verdrängten Flüssigkeit.") }],
          text: L3("Batan cisme etki eden kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "How large is the buoyant force on the sunk body, in N? (g = 10 m/s²)", "Wie groß ist der Auftrieb auf den versunkenen Körper, in N? (g = 10 m/s²)"),
          solution: L3("Kaldırma kuvveti taşan sıvının ağırlığına eşittir: F_k = m · g = {=mk/1000:4} kg · 10 = {Fk} N. (Aynı sonuç F_k = d · V · g ile de bulunur.)", "The buoyant force equals the weight of the displaced liquid: F_b = m · g = {=mk/1000:4} kg · 10 = {Fk} N. (The same result follows from F_b = d · V · g.)", "Der Auftrieb ist gleich dem Gewicht der verdrängten Flüssigkeit: F_A = m · g = {=mk/1000:4} kg · 10 = {Fk} N. (Dasselbe Ergebnis liefert F_A = d · V · g.)") },
        { kind: "number", points: 3, unit: U("cm³"), answer: "V2", decimals: 1,
          partial: [{ points: 1, text: L3("Yüzen cisimde F_k = G olduğundan taşan sıvının ağırlığının cismin ağırlığına eşit olduğunu yazar.", "Writes that for a floating body F_b = G, so the displaced liquid weighs as much as the body.", "Schreibt, dass beim schwimmenden Körper F_A = G gilt, die verdrängte Flüssigkeit also so schwer ist wie der Körper.") }, { points: 1, text: L3("Taşan sıvının kütlesinden hacmi V = m / d ile bulur.", "Finds the volume from the displaced mass with V = m / d.", "Bestimmt das Volumen aus der verdrängten Masse mit V = m / d.") }],
          text: L3("Kap yeniden ağzına kadar doldurulup kütlesi {m2} g olan ikinci cisim sıvıya bırakılıyor ve cisim yüzüyor. Bu kez kaptan taşan sıvının hacmi kaç cm³'tür?", "The vessel is filled to the brim again and a second body of mass {m2} g is put in; it floats. What is the volume of liquid that overflows this time, in cm³?", "Das Gefäß wird wieder randvoll gefüllt und ein zweiter Körper der Masse {m2} g hineingelegt; er schwimmt. Wie groß ist das Volumen der Flüssigkeit, die diesmal überläuft, in cm³?"),
          solution: L3("Yüzen cisimde F_k = G olduğundan taşan sıvının ağırlığı cismin ağırlığına eşittir, kütleleri de eşit: m_taşan = {m2} g. V = m / d = {m2} / {d} = {V2} cm³.", "For a floating body F_b = G, so the displaced liquid weighs as much as the body: m_displaced = {m2} g. V = m / d = {m2} / {d} = {V2} cm³.", "Beim schwimmenden Körper gilt F_A = G, die verdrängte Flüssigkeit ist also gleich schwer: m_verdrängt = {m2} g. V = m / d = {m2} / {d} = {V2} cm³.") },
        { kind: "text", points: 2,
          text: L3("Yüzen cismin hacmi taşan sıvının hacminden büyük müdür, küçük müdür, eşit midir? Gerekçenizi yazınız.", "Is the volume of the floating body larger than, smaller than or equal to the volume of the overflowed liquid? Justify.", "Ist das Volumen des schwimmenden Körpers größer, kleiner oder gleich dem Volumen der übergelaufenen Flüssigkeit? Begründen Sie."),
          model: L3("Yüzen cismin yalnızca batan kısmı sıvıyı yer değiştirir; taşan sıvının hacmi cismin batık hacmine eşittir. Cismin bir kısmı sıvının dışında kaldığı için toplam hacmi taşan sıvının hacminden büyüktür. (Cisim sıvıyı tamamen batıp askıda kalsaydı hacimler eşit olurdu.)", "Only the submerged part of a floating body displaces liquid, so the overflow volume equals the submerged volume. Since part of the body stays above the liquid, its total volume is larger than the overflow volume. (If it were fully submerged, the volumes would be equal.)", "Nur der eingetauchte Teil des schwimmenden Körpers verdrängt Flüssigkeit, das übergelaufene Volumen entspricht also dem eingetauchten Volumen. Da ein Teil des Körpers aus der Flüssigkeit ragt, ist sein Gesamtvolumen größer als das übergelaufene Volumen. (Wäre er ganz eingetaucht, wären die Volumina gleich.)"),
          rubric: [
            { points: 1, text: L3("Taşan hacmin cismin yalnızca batık hacmine eşit olduğunu belirtir.", "States that the overflow volume equals only the submerged volume.", "Gibt an, dass das übergelaufene Volumen nur dem eingetauchten Volumen entspricht.") },
            { points: 1, text: L3("Cismin bir kısmı dışarıda kaldığı için toplam hacmin daha büyük olduğu sonucuna varır.", "Concludes that the total volume is larger because part of the body is above the surface.", "Schließt, dass das Gesamtvolumen größer ist, weil ein Teil des Körpers aus der Flüssigkeit ragt.") },
          ] },
      ],
      scenarios: [
        { // k1 taş (batan), tahta (yüzen), su
          vars: { V1: { values: [40, 60, 80, 100] }, m2: { values: [20, 30, 40, 50] }, d: 1, mk: "d * V1", Fk: "mk / 100", V2: "m2 / d" },
          figure: (v, f) => tasFig(f, { cls: "liq", ad: ["su", "water", "Wasser"], d: "d = " + f.n(1, 1) + " g/cm³", kap: "tup", obj1: { kind: "tas", w: OLC(v.V1, 100, 20, 32), h: OLC(v.V1, 100, 20, 30) }, obj2: { kind: "tahta", w: OLC(v.m2, 50, 30, 42), h: OLC(v.m2, 50, 20, 28) }, v1: "V = " + f.$("V1") + " cm³", m2: "m = " + f.$("m2") + " g" }),
          text: X((w) => w("Ağzına kadar su (1 g/cm³) dolu bir taşırma kabına, hacmi {V1} cm³ olan bir taş bırakılıyor; taş dibe batıyor ve oluktan taşan su bir ölçü kabında toplanıyor.",
            "A stone of volume {V1} cm³ is dropped into an overflow can filled to the brim with water (1 g/cm³); it sinks and the water that spills from the spout is collected in a measuring vessel.",
            "In ein randvoll mit Wasser (1 g/cm³) gefülltes Überlaufgefäß wird ein Stein mit {V1} cm³ Volumen geworfen; er sinkt, und das aus der Tülle überlaufende Wasser wird in einem Messgefäß aufgefangen.")),
        },
        { // k2 alüminyum silindir (batan), mantar (yüzen), zeytinyağı
          vars: { V1: { values: [50, 70, 90, 120] }, m2: { values: [9, 18, 27, 36] }, d: 0.9, mk: "d * V1", Fk: "mk / 100", V2: "m2 / d" },
          figure: (v, f) => tasFig(f, { cls: "liq2", ad: ["zeytinyağı", "olive oil", "Olivenöl"], d: "d = " + f.n(0.9, 1) + " g/cm³", kap: "beher", obj1: { kind: "silindir", w: OLC(v.V1, 120, 18, 26), h: OLC(v.V1, 120, 24, 34) }, obj2: { kind: "mantar", w: OLC(v.m2, 36, 22, 32), h: OLC(v.m2, 36, 22, 30) }, v1: "V = " + f.$("V1") + " cm³", m2: "m = " + f.$("m2") + " g" }),
          text: X((w) => w("Ağzına kadar zeytinyağı (0,9 g/cm³) dolu bir taşırma kabına, hacmi {V1} cm³ olan bir alüminyum silindir bırakılıyor; silindir batıyor ve taşan yağ bir beherde toplanıyor.",
            "An aluminium cylinder of volume {V1} cm³ is dropped into an overflow can filled to the brim with olive oil (0.9 g/cm³); it sinks and the oil that spills over is collected in a beaker.",
            "In ein randvoll mit Olivenöl (0,9 g/cm³) gefülltes Überlaufgefäß wird ein Aluminiumzylinder mit {V1} cm³ Volumen geworfen; er sinkt, und das überlaufende Öl wird in einem Becherglas aufgefangen.")),
        },
        { // k3 çelik bilye (batan), buz (yüzen), tuzlu su
          vars: { V1: { values: [25, 50, 75, 100] }, m2: { values: [12, 24, 36, 48] }, d: 1.2, mk: "d * V1", Fk: "mk / 100", V2: "m2 / d" },
          figure: (v, f) => tasFig(f, { cls: "liq3", ad: ["tuzlu su", "salt water", "Salzwasser"], d: "d = " + f.n(1.2, 1) + " g/cm³", kap: "tup", obj1: { kind: "kure", w: OLC(v.V1, 100, 18, 30), h: OLC(v.V1, 100, 18, 30) }, obj2: { kind: "buz", w: OLC(v.m2, 48, 26, 38), h: OLC(v.m2, 48, 24, 32) }, v1: "V = " + f.$("V1") + " cm³", m2: "m = " + f.$("m2") + " g" }),
          text: X((w) => w("Ağzına kadar tuzlu su (1,2 g/cm³) dolu bir taşırma kabına, hacmi {V1} cm³ olan bir çelik bilye bırakılıyor; bilye batıyor ve taşan tuzlu su bir ölçü silindirinde toplanıyor.",
            "A steel ball of volume {V1} cm³ is dropped into an overflow can filled to the brim with salt water (1.2 g/cm³); it sinks and the salt water that spills is collected in a measuring cylinder.",
            "In ein randvoll mit Salzwasser (1,2 g/cm³) gefülltes Überlaufgefäß wird eine Stahlkugel mit {V1} cm³ Volumen geworfen; sie sinkt, und das überlaufende Salzwasser wird in einem Messzylinder aufgefangen.")),
        },
        { // k4 alüminyum blok (batan), kütük (yüzen), alkol
          vars: { V1: { values: [50, 100, 150, 200] }, m2: { values: [8, 16, 24, 40] }, d: 0.8, mk: "d * V1", Fk: "mk / 100", V2: "m2 / d" },
          figure: (v, f) => tasFig(f, { cls: "liq2", ad: ["alkol", "alcohol", "Alkohol"], d: "d = " + f.n(0.8, 1) + " g/cm³", kap: "beher", obj1: { kind: "blok", w: OLC(v.V1, 200, 22, 34), h: OLC(v.V1, 200, 22, 34) }, obj2: { kind: "kutuk", w: OLC(v.m2, 40, 30, 42), h: OLC(v.m2, 40, 18, 26) }, v1: "V = " + f.$("V1") + " cm³", m2: "m = " + f.$("m2") + " g" }),
          text: X((w) => w("Bir laboratuvarda ağzına kadar etil alkol (0,8 g/cm³) dolu bir taşırma kabına, hacmi {V1} cm³ olan bir alüminyum blok bırakılıyor; blok batıyor ve taşan alkol bir beherde toplanıyor.",
            "In a lab an aluminium block of volume {V1} cm³ is dropped into an overflow can filled to the brim with ethyl alcohol (0.8 g/cm³); it sinks and the alcohol that spills is collected in a beaker.",
            "In einem Labor wird ein Aluminiumblock mit {V1} cm³ Volumen in ein randvoll mit Ethanol (0,8 g/cm³) gefülltes Überlaufgefäß geworfen; er sinkt, und das überlaufende Ethanol wird in einem Becherglas aufgefangen.")),
        },
        { // k5 taş (batan), ahşap top (yüzen), gliserin
          vars: { V1: { values: [20, 40, 60, 80] }, m2: { values: [10, 15, 25, 30] }, d: 1.25, mk: "d * V1", Fk: "mk / 100", V2: "m2 / d" },
          figure: (v, f) => tasFig(f, { cls: "liq3", ad: ["gliserin", "glycerine", "Glycerin"], d: "d = " + f.n(1.25, 2) + " g/cm³", kap: "tup", obj1: { kind: "tas", w: OLC(v.V1, 80, 18, 30), h: OLC(v.V1, 80, 18, 28) }, obj2: { kind: "top", w: OLC(v.m2, 30, 22, 32), h: OLC(v.m2, 30, 22, 32) }, v1: "V = " + f.$("V1") + " cm³", m2: "m = " + f.$("m2") + " g" }),
          text: X((w) => w("Ağzına kadar gliserin (1,25 g/cm³) dolu bir taşırma kabına, hacmi {V1} cm³ olan bir taş bırakılıyor; taş batıyor ve taşan gliserin bir ölçü silindirinde toplanıyor.",
            "A stone of volume {V1} cm³ is dropped into an overflow can filled to the brim with glycerine (1.25 g/cm³); it sinks and the glycerine that spills is collected in a measuring cylinder.",
            "In ein randvoll mit Glycerin (1,25 g/cm³) gefülltes Überlaufgefäß wird ein Stein mit {V1} cm³ Volumen geworfen; er sinkt, und das überlaufende Glycerin wird in einem Messzylinder aufgefangen.")),
        },
      ],
    });
  }
})();
