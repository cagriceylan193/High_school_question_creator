// FİZİK · kaldırma kuvveti — aile44 açık uçlu kalıpları (K14 parti 41, issue #87, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s²; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile44.js) yeniden hesaplar.
//   9. sınıf : ipli-batik (ipe bağlı tam batık cisim: ip gerilmesi), yuzme-orani (yüzen cismin batık oranı)
//   10. sınıf: bagli-cisimler (iki cisim birlikte yüzer/batar), iki-sivi-katman (ara yüzeydeki cisim)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const OLC = (V, max, a, b) => a + (b - a) * Math.min(1, V / max);

  // ---- şekil: ipli cisim kapta (dip: dibe bağlı; tavan: tavandan asılı, tam batık) ----
  // o: {kind, cls, bagli: "dip" | "tavan", obj: {kind, w, h}, not: [yazı...]}
  function ipFig(f, o) {
    const s = f.svg(340, 190), tup = o.kind === "tup", W = tup ? 90 : 150, X0 = tup ? 70 : 40, BY = 40, BH = 120, YB = BY + BH, lh = o.lh ?? 92, yT = YB - lh, cx = X0 + W / 2;
    const b = o.obj;
    s.add(f.kapSivi(X0, BY, W, BH, lh, { kind: o.kind || "beher", cls: o.cls || "liq" }));
    if (o.bagli === "dip") {
      const cy = YB - 34 - b.h / 2;
      s.add(f.line(cx, cy + b.h / 2, cx, YB, "ln"), f.dot(cx, YB, 3), f.cisimSekli(cx, cy, b.w, b.h, b.kind),
        f.text(cx + 10, (cy + b.h / 2 + YB) / 2, FC(f, "ip", "string", "Faden"), { a: "start", halo: true }));
    } else {
      const cy = yT + 14 + b.h / 2;
      s.add(f.tavan(cx - 26, cx + 26, 12), f.line(cx, 12, cx, cy - b.h / 2, "ln"), f.cisimSekli(cx, cy, b.w, b.h, b.kind),
        f.text(cx + 10, 28, FC(f, "ip", "string", "Faden"), { a: "start", halo: true }));
    }
    o.not.forEach((t, i) => s.add(f.text(204, 70 + 20 * i, t, { a: "start", halo: true })));
    return s;
  }

  // ======================= 9. sınıf · kaldırma · ipli-batik =======================
  {
    const SEC = [L3("Yükselir ve sıvının yüzeyinde yüzer.", "It rises and floats on the surface.", "Er steigt auf und schwimmt an der Oberfläche."),
      L3("Olduğu yerde askıda kalır.", "It stays suspended where it is.", "Er bleibt in der Schwebe."),
      L3("Dibe batar.", "It sinks to the bottom.", "Er sinkt auf den Boden.")];
    QB.add({
      id: "yazili-kaldirma-ipli-batik-gerilme", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
      aile: "kaldirma-ipli-batik", type: "yazili", outcome: "FİZ.9.3.5",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "Fk", decimals: 2,
          partial: [{ points: 1, text: L3("F_k = d · V · g bağıntısını doğru yazar.", "Writes F_b = d · V · g correctly.", "Schreibt F_A = d · V · g richtig.") }],
          text: L3("Cisim sıvıya tamamen batmışken ona etki eden kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "How large is the buoyant force on the body while it is completely submerged, in N? (g = 10 m/s²)", "Wie groß ist der Auftrieb auf den vollständig eingetauchten Körper, in N? (g = 10 m/s²)"),
          solution: L3("F_k = d · V · g = {=rho*1000:0} kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.", "F_b = d · V · g = {=rho*1000:0} kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.", "F_A = d · V · g = {=rho*1000:0} kg/m³ · {=V/1000000:6} m³ · 10 m/s² = {Fk} N.") },
        { kind: "number", points: 3, unit: U("N"), answer: "T", decimals: 2,
          partial: [{ points: 1, text: L3("Cismin ağırlığını G = m · g ile bulur.", "Finds the weight G = m · g.", "Bestimmt das Gewicht G = m · g."), }, { points: 1, text: L3("Kuvvetleri doğru yönleriyle denge denklemine yazar.", "Writes the balance of forces with the correct directions.", "Stellt das Kräftegleichgewicht mit den richtigen Richtungen auf.") }],
          text: L3("İpteki gerilme kuvveti kaç N'dur?", "How large is the tension in the string, in N?", "Wie groß ist die Zugkraft im Faden, in N?"),
          solution: L3("Ağırlık G = m · g = {=m/1000:3} kg · 10 = {=G:2} N. {if:ds == 3|Cisim asılı ve durgun olduğundan yukarı kuvvet (T + F_k) aşağı kuvvete (G) eşittir: T = G − F_k = {=G:2} − {=Fk:2} = {T} N.|Cisim durgun olduğundan yukarı kuvvet (F_k) aşağı kuvvetlere (G + T) eşittir: T = F_k − G = {=Fk:2} − {=G:2} = {T} N.}",
            "Weight G = m · g = {=m/1000:3} kg · 10 = {=G:2} N. {if:ds == 3|The body hangs at rest, so upward forces (T + F_b) equal the downward force (G): T = G − F_b = {=G:2} − {=Fk:2} = {T} N.|The body is at rest, so the upward force (F_b) equals the downward forces (G + T): T = F_b − G = {=Fk:2} − {=G:2} = {T} N.}",
            "Gewicht G = m · g = {=m/1000:3} kg · 10 = {=G:2} N. {if:ds == 3|Der Körper hängt in Ruhe: Aufwärtskräfte (T + F_A) = Abwärtskraft (G): T = G − F_A = {=G:2} − {=Fk:2} = {T} N.|Der Körper ruht: Aufwärtskraft (F_A) = Abwärtskräfte (G + T): T = F_A − G = {=Fk:2} − {=G:2} = {T} N.}") },
        { kind: "select", points: 1,
          text: L3("İp kesilirse cisim ne yapar?", "What does the body do if the string is cut?", "Was macht der Körper, wenn der Faden durchgeschnitten wird?"),
          options: SEC, answer: "ds",
          solution: L3("Cismin özkütlesi {=m/V:2} g/cm³, sıvının özkütlesi {rho} g/cm³. {if:ds == 3|Cisim sıvıdan yoğun olduğundan G > F_k olur ve cisim batar.|Cisim sıvıdan az yoğun olduğundan F_k > G olur; cisim yükselir ve yüzer.}",
            "The body's density is {=m/V:2} g/cm³, the liquid's density is {rho} g/cm³. {if:ds == 3|The body is denser than the liquid, so G > F_b and it sinks.|The body is less dense than the liquid, so F_b > G; it rises and floats.}",
            "Die Dichte des Körpers beträgt {=m/V:2} g/cm³, die der Flüssigkeit {rho} g/cm³. {if:ds == 3|Der Körper ist dichter als die Flüssigkeit, also G > F_A, und er sinkt.|Der Körper ist weniger dicht, also F_A > G; er steigt und schwimmt.}") },
        { kind: "text", points: 2,
          text: L3("Cisme etki eden kuvvetleri adlandırarak ipteki gerilmenin neden bu değerde olduğunu açıklayınız.", "Name the forces on the body and explain why the tension has this value.", "Benennen Sie die Kräfte auf den Körper und erklären Sie, warum die Zugkraft diesen Wert hat."),
          model: L3("Cisme ağırlık (aşağı), kaldırma kuvveti ve ip gerilmesi etki eder. Cisim durgun olduğundan bileşke kuvvet sıfırdır; ip, ağırlık ile kaldırma kuvveti arasındaki farkı dengeler. Büyük olan kuvvetin tersi yönünde çeker.", "The weight (down), the buoyant force and the string tension act on the body. The body is at rest, so the net force is zero; the string balances the difference between weight and buoyancy, pulling opposite to the larger force.", "Auf den Körper wirken Gewicht (abwärts), Auftrieb und Fadenkraft. Der Körper ruht, die Resultierende ist null; der Faden gleicht den Unterschied zwischen Gewicht und Auftrieb aus und zieht entgegen der größeren Kraft."),
          rubric: [
            { points: 1, text: L3("Ağırlık, kaldırma kuvveti ve ip gerilmesini yönleriyle sayar.", "Lists weight, buoyancy and tension with their directions.", "Nennt Gewicht, Auftrieb und Fadenkraft mit Richtungen.") },
            { points: 1, text: L3("Cisim durgun olduğundan kuvvetlerin dengede (bileşke sıfır) olduğunu belirtir.", "States that the forces balance (net force zero) because the body is at rest.", "Gibt an, dass die Kräfte im Gleichgewicht sind (Resultierende null).") },
          ] },
      ],
      scenarios: [
        { // k1 tahta blok, su, dibe bağlı
          vars: { V: { values: [500, 600, 800, 1000] }, rho: 1, m: "0.6 * V", Fk: "rho * V / 100", G: "m / 100", T: "Fk - G", ds: 1 },
          figure: (v, f) => ipFig(f, { kind: "beher", bagli: "dip", obj: { kind: "tahta", w: OLC(v.V, 1000, 34, 54), h: OLC(v.V, 1000, 24, 36) }, not: [FC(f, "su", "water", "Wasser"), "d = " + f.n(1) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Bir deney kabındaki suyun içinde, hacmi {V} cm³ ve kütlesi {m} g olan bir tahta blok, kabın dibine bağlı bir iple tamamen batık tutuluyor. Suyun özkütlesi 1 g/cm³'tür.",
            "A wooden block of volume {V} cm³ and mass {m} g is held completely under water in a test vessel by a string tied to the bottom. The density of water is 1 g/cm³.",
            "Ein Holzklotz mit {V} cm³ Volumen und {m} g Masse wird in einem Gefäß von einem am Boden befestigten Faden vollständig unter Wasser gehalten. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k2 taş, su, tavandan asılı
          vars: { V: { values: [100, 150, 200, 250] }, rho: 1, m: "2.5 * V", Fk: "rho * V / 100", G: "m / 100", T: "G - Fk", ds: 3 },
          figure: (v, f) => ipFig(f, { kind: "akvaryum", bagli: "tavan", obj: { kind: "tas", w: OLC(v.V, 250, 30, 48), h: OLC(v.V, 250, 26, 40) }, not: [FC(f, "su", "water", "Wasser"), "d = " + f.n(1) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Bir akvaryumun üstündeki çubuğa ipin bir ucu bağlanmış; ipin ucundaki, hacmi {V} cm³ ve kütlesi {m} g olan bir taş tamamen suya daldırılmış ve durgun. Suyun özkütlesi 1 g/cm³'tür.",
            "A string is tied to a bar above an aquarium; the stone on its end, of volume {V} cm³ and mass {m} g, is completely immersed in the water and at rest. The density of water is 1 g/cm³.",
            "Ein Faden ist an einer Stange über einem Aquarium befestigt; der Stein am Ende (Volumen {V} cm³, Masse {m} g) taucht ganz ins Wasser und ruht. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k3 buz, tuzlu su, dibe bağlı (havuz)
          vars: { V: { values: [200, 300, 400, 500] }, rho: 1.2, m: "0.9 * V", Fk: "rho * V / 100", G: "m / 100", T: "Fk - G", ds: 1 },
          figure: (v, f) => ipFig(f, { kind: "havuz", cls: "liq", bagli: "dip", obj: { kind: "buz", w: OLC(v.V, 500, 32, 52), h: OLC(v.V, 500, 24, 34) }, not: [FC(f, "tuzlu su", "salt water", "Salzwasser"), "d = " + f.n(1.2) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Bir araştırmacı, özkütlesi 1,2 g/cm³ olan tuzlu suya, hacmi {V} cm³ ve kütlesi {m} g olan bir buz parçasını kabın dibine bağlı bir iple tamamen batık tutuyor.",
            "A researcher holds a piece of ice of volume {V} cm³ and mass {m} g completely submerged in salt water of density 1.2 g/cm³ with a string tied to the bottom of the vessel.",
            "Eine Forscherin hält ein Eisstück (Volumen {V} cm³, Masse {m} g) mit einem am Gefäßboden befestigten Faden vollständig in Salzwasser der Dichte 1,2 g/cm³ unter.")),
        },
        { // k4 mantar, zeytinyağı, dibe bağlı (kova)
          vars: { V: { values: [400, 600, 800, 1000] }, rho: 0.8, m: "0.25 * V", Fk: "rho * V / 100", G: "m / 100", T: "Fk - G", ds: 1 },
          figure: (v, f) => ipFig(f, { kind: "kova", cls: "liq2", bagli: "dip", obj: { kind: "mantar", w: OLC(v.V, 1000, 30, 50), h: OLC(v.V, 1000, 22, 34) }, not: [FC(f, "zeytinyağı", "olive oil", "Olivenöl"), "d = " + f.n(0.8) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Bir mutfak kovasındaki zeytinyağının (özkütlesi 0,8 g/cm³) dibine bağlanan ipin ucunda, hacmi {V} cm³ ve kütlesi {m} g olan bir mantar tıpa tamamen yağın içinde tutuluyor.",
            "In a kitchen pail of olive oil (density 0.8 g/cm³), a cork of volume {V} cm³ and mass {m} g is held completely inside the oil by a string tied to the bottom.",
            "In einem Kücheneimer mit Olivenöl (Dichte 0,8 g/cm³) wird ein Korken (Volumen {V} cm³, Masse {m} g) von einem am Boden befestigten Faden ganz im Öl gehalten.")),
        },
        { // k5 alüminyum silindir, zeytinyağı, tavandan asılı (tüp)
          vars: { V: { values: [50, 100, 150, 200] }, rho: 0.8, m: "2.7 * V", Fk: "rho * V / 100", G: "m / 100", T: "G - Fk", ds: 3 },
          figure: (v, f) => ipFig(f, { kind: "tup", cls: "liq2", bagli: "tavan", lh: 100, obj: { kind: "silindir", w: OLC(v.V, 200, 20, 30), h: OLC(v.V, 200, 28, 44) }, not: [FC(f, "yağ", "oil", "Öl"), "d = " + f.n(0.8) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Bir kimya laboratuvarında hacmi {V} cm³ ve kütlesi {m} g olan alüminyum bir silindir, ipin ucunda özkütlesi 0,8 g/cm³ olan bir yağın içine tamamen daldırılmış ve ip üstteki bir çubuğa bağlı, sistem durgundur.",
            "In a chemistry lab an aluminium cylinder of volume {V} cm³ and mass {m} g hangs on a string completely immersed in an oil of density 0.8 g/cm³; the string is tied to a bar above and the system is at rest.",
            "In einem Chemielabor hängt ein Aluminiumzylinder (Volumen {V} cm³, Masse {m} g) an einem Faden vollständig in einem Öl der Dichte 0,8 g/cm³; der Faden ist an einer Stange darüber befestigt, das System ruht.")),
        },
      ],
    });
  }

  // ---- şekil: yüzen cisim (batık oran r), kap + not listesi ----
  // o: {kind, cls, obj: {kind, w, h, yuk}, r (batık oran), not: [yazı...], gemi}
  function yuzFig(f, o) {
    const s = f.svg(340, 190), X0 = 30, W = 160, BY = 50, BH = 110, YB = BY + BH, lh = o.lh ?? 70, yT = YB - lh, b = o.obj, cx = X0 + W / 2;
    s.add(f.kapSivi(X0, BY, W, BH, lh, { kind: o.kind || "beher", cls: o.cls || "liq" }));
    const yTop = yT - (1 - o.r) * b.h;
    if (o.gemi) s.add(f.gemiSekli(cx - b.w / 2, yTop, b.w, b.h, { kabin: true, yuk: b.yuk || 0 }));
    else s.add(f.cisimSekli(cx, yTop + b.h / 2, b.w, b.h, b.kind));
    o.not.forEach((t, i) => s.add(f.text(204, 66 + 20 * i, t, { a: "start", halo: true })));
    return s;
  }

  // ======================= 9. sınıf · kaldırma · yuzme-orani =======================
  {
    QB.add({
      id: "yazili-kaldirma-yuzme-batik-hacim-orani", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
      aile: "kaldirma-yuzme-orani", type: "yazili", outcome: "FİZ.9.3.5",
      parts: [
        { kind: "number", points: 1, unit: U("g/cm³"), answer: "rc", decimals: 2,
          text: L3("Cismin özkütlesi kaç g/cm³'tür?", "What is the density of the body, in g/cm³?", "Wie groß ist die Dichte des Körpers, in g/cm³?"),
          solution: L3("d = m / V = {m} / {V} = {rc} g/cm³.", "d = m / V = {m} / {V} = {rc} g/cm³.", "d = m / V = {m} / {V} = {rc} g/cm³.") },
        { kind: "number", points: 3, unit: U("cm³"), answer: "sub", decimals: 0,
          partial: [{ points: 1, text: L3("Yüzen cisimde kaldırma kuvvetinin ağırlığa eşit olduğunu yazar (F_k = G).", "Writes that the buoyant force equals the weight for a floating body (F_b = G).", "Schreibt, dass der Auftrieb beim schwimmenden Körper dem Gewicht entspricht (F_A = G).") }, { points: 1, text: L3("F_k = d_sıvı · V_batık · g ile denklemi kurar.", "Sets up the equation with F_b = d_liquid · V_sub · g.", "Stellt die Gleichung mit F_A = d_Flüssigkeit · V_eingetaucht · g auf.") }],
          text: L3("Cismin sıvıya batan kısmının hacmi kaç cm³'tür?", "What is the volume of the part of the body below the liquid surface, in cm³?", "Wie groß ist das Volumen des eingetauchten Teils des Körpers, in cm³?"),
          solution: L3("Cisim yüzdüğü için F_k = G: d_sıvı · V_batık · g = m · g. V_batık = m / d_sıvı = {m} g / {rs} g/cm³ = {sub} cm³.", "The body floats, so F_b = G: d_liquid · V_sub · g = m · g. V_sub = m / d_liquid = {m} g / {rs} g/cm³ = {sub} cm³.", "Der Körper schwimmt, also F_A = G: d_Flüssigkeit · V_eing · g = m · g. V_eing = m / d_Flüssigkeit = {m} g / {rs} g/cm³ = {sub} cm³.") },
        { kind: "number", points: 2, unit: U("%"), answer: "yuzde", decimals: 0,
          partial: [{ points: 1, text: L3("Batık hacmi toplam hacme böler.", "Divides the submerged volume by the total volume.", "Teilt das eingetauchte Volumen durch das Gesamtvolumen.") }],
          text: L3("Cismin hacminin yüzde kaçı sıvının dışında kalır?", "What percentage of the body's volume stays above the liquid?", "Wie viel Prozent des Körpervolumens ragen aus der Flüssigkeit?"),
          solution: L3("Dışarıda kalan hacim = {V} − {sub} = {=V-sub:0} cm³. Oran = {=V-sub:0} / {V} · 100 = %{yuzde}.", "Volume above = {V} − {sub} = {=V-sub:0} cm³. Ratio = {=V-sub:0} / {V} · 100 = {yuzde} %.", "Herausragendes Volumen = {V} − {sub} = {=V-sub:0} cm³. Anteil = {=V-sub:0} / {V} · 100 = {yuzde} %.") },
        { kind: "text", points: 2,
          text: L3("Aynı cisim özkütlesi daha büyük bir sıvıya konursa dışarıda kalan hacim nasıl değişir? Gerekçenizi yazınız.", "How does the volume above the surface change if the same body is placed in a liquid of larger density? Give your reason.", "Wie ändert sich das herausragende Volumen, wenn derselbe Körper in eine Flüssigkeit größerer Dichte gelegt wird? Begründen Sie."),
          model: L3("Dışarıda kalan hacim artar. Cisim yine yüzer ve F_k = G sabit kalır; d_sıvı · V_batık sabit olduğundan sıvının özkütlesi artınca batık hacim azalır, böylece dışarıda kalan hacim artar.", "The volume above the surface increases. The body still floats and F_b = G stays the same; since d_liquid · V_sub is constant, a denser liquid means a smaller submerged volume and therefore more volume above.", "Das herausragende Volumen wächst. Der Körper schwimmt weiter und F_A = G bleibt gleich; da d_Flüssigkeit · V_eing konstant ist, wird das eingetauchte Volumen kleiner, das herausragende also größer."),
          rubric: [
            { points: 1, text: L3("Kaldırma kuvvetinin cismin ağırlığına eşit (sabit) kaldığını belirtir.", "States that the buoyant force remains equal to the weight (constant).", "Gibt an, dass der Auftrieb gleich dem Gewicht (konstant) bleibt.") },
            { points: 1, text: L3("Özkütle arttıkça batık hacmin azaldığı, dışarıdakinin arttığı sonucuna varır.", "Concludes that the submerged volume decreases and the volume above increases.", "Folgert, dass das eingetauchte Volumen sinkt und das herausragende steigt.") },
          ] },
      ],
      scenarios: [
        { // k1 buz küpü suda
          vars: { V: { values: [100, 200, 300, 400] }, rs: 1, m: "0.9 * V", rc: "m / V", sub: "m / rs", yuzde: "100 * (V - sub) / V" },
          figure: (v, f) => yuzFig(f, { kind: "beher", r: 0.9, obj: { kind: "buz", w: OLC(v.V, 400, 40, 60), h: OLC(v.V, 400, 30, 44) }, not: [FC(f, "su", "water", "Wasser"), "d = " + f.n(1) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Bir bardaktaki suda hacmi {V} cm³ ve kütlesi {m} g olan bir buz küpü yüzüyor. Suyun özkütlesi 1 g/cm³'tür.", "An ice cube of volume {V} cm³ and mass {m} g floats in a glass of water. The density of water is 1 g/cm³.", "Ein Eiswürfel (Volumen {V} cm³, Masse {m} g) schwimmt in einem Glas Wasser. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k2 tahta kütük havuzda
          vars: { V: { values: [500, 1000, 1500, 2000] }, rs: 1, m: "0.6 * V", rc: "m / V", sub: "m / rs", yuzde: "100 * (V - sub) / V" },
          figure: (v, f) => yuzFig(f, { kind: "havuz", r: 0.6, lh: 76, obj: { kind: "kutuk", w: OLC(v.V, 2000, 56, 92), h: OLC(v.V, 2000, 26, 40) }, not: [FC(f, "su", "water", "Wasser"), "d = " + f.n(1) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Bir yüzme havuzunda hacmi {V} cm³ ve kütlesi {m} g olan bir tahta kütük yüzüyor. Suyun özkütlesi 1 g/cm³'tür.", "A wooden log of volume {V} cm³ and mass {m} g floats in a swimming pool. The density of water is 1 g/cm³.", "In einem Schwimmbecken schwimmt ein Holzstamm (Volumen {V} cm³, Masse {m} g). Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k3 buz tuzlu suda
          vars: { V: { values: [200, 400, 600, 800] }, rs: 1.2, m: "0.9 * V", rc: "m / V", sub: "m / rs", yuzde: "100 * (V - sub) / V" },
          figure: (v, f) => yuzFig(f, { kind: "akvaryum", r: 0.75, obj: { kind: "silindir", w: OLC(v.V, 800, 24, 34), h: OLC(v.V, 800, 44, 62) }, not: [FC(f, "tuzlu su", "salt water", "Salzwasser"), "d = " + f.n(1.2) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Özkütlesi 1,2 g/cm³ olan tuzlu su dolu bir akvaryumda, dik duran, hacmi {V} cm³ ve kütlesi {m} g olan kapalı bir plastik bidon yüzüyor.", "An upright, sealed plastic canister of volume {V} cm³ and mass {m} g floats in an aquarium filled with salt water of density 1.2 g/cm³.", "In einem Aquarium mit Salzwasser der Dichte 1,2 g/cm³ schwimmt ein aufrecht stehender, verschlossener Plastikkanister (Volumen {V} cm³, Masse {m} g).")),
        },
        { // k4 mantar zeytinyağında
          vars: { V: { values: [100, 200, 300, 400] }, rs: 0.8, m: "0.4 * V", rc: "m / V", sub: "m / rs", yuzde: "100 * (V - sub) / V" },
          figure: (v, f) => yuzFig(f, { kind: "kova", cls: "liq2", r: 0.5, obj: { kind: "mantar", w: OLC(v.V, 400, 34, 54), h: OLC(v.V, 400, 28, 42) }, not: [FC(f, "zeytinyağı", "olive oil", "Olivenöl"), "d = " + f.n(0.8) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Özkütlesi 0,8 g/cm³ olan zeytinyağı dolu bir kovada, hacmi {V} cm³ ve kütlesi {m} g olan bir mantar yüzüyor.", "A cork of volume {V} cm³ and mass {m} g floats in a pail of olive oil of density 0.8 g/cm³.", "In einem Eimer Olivenöl der Dichte 0,8 g/cm³ schwimmt ein Korken (Volumen {V} cm³, Masse {m} g).")),
        },
        { // k5 oyuncak tekne yüklü
          vars: { V: { values: [1000, 1500, 2000, 2500] }, rs: 1, m: "0.4 * V", rc: "m / V", sub: "m / rs", yuzde: "100 * (V - sub) / V" },
          figure: (v, f) => yuzFig(f, { kind: "havuz", gemi: true, r: 0.4, lh: 70, obj: { w: OLC(v.V, 2500, 70, 110), h: 34, yuk: 2 }, not: [FC(f, "su", "water", "Wasser"), "d = " + f.n(1) + " g/cm³", "V = " + f.$("V") + " cm³", "m = " + f.$("m") + " g"] }),
          text: X((w) => w("Yükü ile birlikte kütlesi {m} g, toplam (gövde + içi) hacmi {V} cm³ olan bir oyuncak tekne bir havuzdaki suda yüzüyor. Suyun özkütlesi 1 g/cm³'tür. (Tekne için «cismin özkütlesi» ortalama özkütledir.)", "A toy boat with its load has a mass of {m} g and a total (hull + inside) volume of {V} cm³ and floats in a pool of water. The density of water is 1 g/cm³. (For the boat, “density of the body” means the average density.)", "Ein Spielzeugboot samt Ladung hat {m} g Masse und ein Gesamtvolumen (Rumpf + Innenraum) von {V} cm³ und schwimmt in einem Becken mit Wasser. Die Dichte von Wasser beträgt 1 g/cm³. (Beim Boot ist die „Dichte des Körpers“ die mittlere Dichte.)")),
        },
      ],
    });
  }

  // ---- şekil: yüzen A cismi + ona bağlı/üstüne konan B (10. sınıf bagli-cisimler) ----
  // o: {kind, cls, mod: "alt" (B ipte A'nın altında, tam batık) | "ust" (B, A'nın üstünde), r (A'nın batık oranı), A: {kind, w, h, gemi}, B: {kind, w, h}, not}
  function bagFig(f, o) {
    const s = f.svg(340, 200), X0 = 30, W = 160, BY = 40, BH = 130, YB = BY + BH, lh = 100, yT = YB - lh, cx = X0 + W / 2, a = o.A, b = o.B;
    s.add(f.kapSivi(X0, BY, W, BH, lh, { kind: o.kind || "beher", cls: o.cls || "liq" }));
    const yTop = yT - (1 - o.r) * a.h;
    if (a.gemi) s.add(f.gemiSekli(cx - a.w / 2, yTop, a.w, a.h, { kabin: true, yuk: a.yuk || 0 }));
    else s.add(f.cisimSekli(cx, yTop + a.h / 2, a.w, a.h, a.kind));
    if (o.mod === "alt") {
      const by = yTop + a.h + 20 + b.h / 2;
      s.add(f.line(cx, yTop + a.h, cx, by - b.h / 2, "ln"), f.cisimSekli(cx, by, b.w, b.h, b.kind), f.text(cx + 8, yTop + a.h + 10, FC(f, "ip", "string", "Faden"), { a: "start", halo: true }));
    } else if (!a.gemi) s.add(f.cisimSekli(cx, yTop - b.h / 2, b.w, b.h, b.kind));
    o.not.forEach((t, i) => s.add(f.text(204, 56 + 20 * i, t, { a: "start", halo: true })));
    return s;
  }

  // ======================= 10. sınıf · kaldırma · bagli-cisimler =======================
  {
    QB.add({
      id: "yazili-kaldirma-bagli-cisimler-batik-hacim", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
      aile: "kaldirma-bagli-cisimler", type: "yazili", outcome: "FİZ.9.3.5",
      parts: [
        { kind: "number", points: 3, unit: U("cm³"), answer: "Vs", decimals: 0,
          partial: [{ points: 1, text: L3("A ve B'yi tek sistem sayıp toplam kaldırma kuvvetini toplam ağırlığa eşitler.", "Treats A and B as one system and equates total buoyancy to total weight.", "Betrachtet A und B als ein System und setzt den gesamten Auftrieb gleich dem Gesamtgewicht.") }, { points: 1, text: L3("B'nin kaldırma kuvvetini (batıksa) ya da B'nin A'ya yük olduğunu doğru işler.", "Treats B's buoyancy (if submerged) or B as a load on A correctly.", "Berücksichtigt den Auftrieb von B (wenn eingetaucht) bzw. B als Last auf A richtig.") }],
          text: L3("A cisminin sıvıya batan kısmının hacmi kaç cm³'tür?", "What is the volume of the part of body A below the liquid surface, in cm³?", "Wie groß ist das Volumen des eingetauchten Teils von Körper A, in cm³?"),
          solution: L3("{if:md == 1|A ve B birlikte durgun: toplam kaldırma = toplam ağırlık. d · V_A,batık + d · V_B = m_A + m_B (g cinsinden, d g/cm³). V_A,batık = ({mA} + {mB}) / {rs} − {VB} = {Vs} cm³.|A (üstündeki yükle) yüzüyor: F_k = G_A + G_B. d · V_batık = m_A + m_B. V_batık = ({mA} + {mB}) / {rs} = {Vs} cm³.}",
            "{if:md == 1|A and B are at rest together: total buoyancy = total weight. d · V_A,sub + d · V_B = m_A + m_B (in g, d in g/cm³). V_A,sub = ({mA} + {mB}) / {rs} − {VB} = {Vs} cm³.|A floats with its load: F_b = G_A + G_B. d · V_sub = m_A + m_B. V_sub = ({mA} + {mB}) / {rs} = {Vs} cm³.}",
            "{if:md == 1|A und B ruhen gemeinsam: gesamter Auftrieb = gesamtes Gewicht. d · V_A,eing + d · V_B = m_A + m_B (in g, d in g/cm³). V_A,eing = ({mA} + {mB}) / {rs} − {VB} = {Vs} cm³.|A schwimmt mit seiner Last: F_A = G_A + G_B. d · V_eing = m_A + m_B. V_eing = ({mA} + {mB}) / {rs} = {Vs} cm³.}") },
        { kind: "number", points: 1, unit: U("N"), answer: "FkA", decimals: 2,
          text: L3("Sıvının yalnız A cismine uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "How large is the buoyant force the liquid exerts on body A alone, in N? (g = 10 m/s²)", "Wie groß ist der Auftrieb, den die Flüssigkeit allein auf Körper A ausübt, in N? (g = 10 m/s²)"),
          solution: L3("F_k = d · V_batık · g = {=rs*1000:0} kg/m³ · {=Vs/1000000:6} m³ · 10 m/s² = {FkA} N.", "F_b = d · V_sub · g = {=rs*1000:0} kg/m³ · {=Vs/1000000:6} m³ · 10 m/s² = {FkA} N.", "F_A = d · V_eing · g = {=rs*1000:0} kg/m³ · {=Vs/1000000:6} m³ · 10 m/s² = {FkA} N.") },
        { kind: "number", points: 2, unit: U("%"), answer: "yuzde", decimals: 0,
          partial: [{ points: 1, text: L3("Batık hacmi A'nın toplam hacmine böler.", "Divides the submerged volume by the total volume of A.", "Teilt das eingetauchte Volumen durch das Gesamtvolumen von A.") }],
          text: L3("A cisminin hacminin yüzde kaçı sıvının içindedir?", "What percentage of A's volume is inside the liquid?", "Wie viel Prozent von A's Volumen liegen in der Flüssigkeit?"),
          solution: L3("{Vs} / {VA} · 100 = %{yuzde}.", "{Vs} / {VA} · 100 = {yuzde} %.", "{Vs} / {VA} · 100 = {yuzde} %.") },
        { kind: "text", points: 2,
          text: L3("B cismi A'dan ayrılırsa (ipi kesilir ya da yük alınırsa) A'nın batık hacmi nasıl değişir? Gerekçenizi yazınız.", "How does the submerged volume of A change if B is separated from A (string cut or load removed)? Give your reason.", "Wie ändert sich das eingetauchte Volumen von A, wenn B von A getrennt wird (Faden durchgeschnitten oder Last abgenommen)? Begründen Sie."),
          model: L3("A'nın batık hacmi azalır. Artık yalnız A'nın ağırlığı dengelenir: V_batık = m_A / d. Önceden A'nın kaldırma kuvveti, B'nin ağırlığını (ya da B'nin ağırlığı ile kaldırma kuvveti farkını) da taşıyordu.", "The submerged volume of A decreases. Only A's own weight must now be balanced: V_sub = m_A / d. Before, A's buoyancy also carried B's weight (or the difference between B's weight and buoyancy).", "Das eingetauchte Volumen von A nimmt ab. Nun muss nur noch A's Gewicht ausgeglichen werden: V_eing = m_A / d. Zuvor trug A's Auftrieb auch B's Gewicht (bzw. die Differenz aus B's Gewicht und Auftrieb)."),
          rubric: [
            { points: 1, text: L3("Batık hacmin azaldığını belirtir.", "States that the submerged volume decreases.", "Gibt an, dass das eingetauchte Volumen abnimmt.") },
            { points: 1, text: L3("Gerekçe olarak A'nın artık yalnız kendi ağırlığını dengelediğini (F_k = G_A) yazar.", "Gives as reason that A now balances only its own weight (F_b = G_A).", "Begründet, dass A nun nur noch sein eigenes Gewicht ausgleicht (F_A = G_A).") },
          ] },
      ],
      scenarios: [
        { // k1 tahta blok + ipte taş (batık), su
          vars: { md: 1, VA: { values: [1000, 1200, 1500] }, mA: "0.6 * VA", VB: { values: [100, 150, 200] }, mB: "2.5 * VB", rs: 1, Vs: "(mA + mB) / rs - VB", FkA: "rs * Vs / 100", yuzde: "100 * Vs / VA" },
          figure: (v, f) => bagFig(f, { kind: "beher", mod: "alt", r: (0.6 * v.VA + 1.5 * v.VB) / v.VA, A: { kind: "tahta", w: OLC(v.VA, 1500, 50, 66), h: 32 }, B: { kind: "tas", w: OLC(v.VB, 200, 18, 26), h: OLC(v.VB, 200, 14, 20) }, not: ["A: " + f.$("VA") + " cm³", "m_A = " + f.$("mA") + " g", "B: " + f.$("VB") + " cm³", "m_B = " + f.$("mB") + " g", "d = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Su dolu bir kapta, hacmi {VA} cm³ ve kütlesi {mA} g olan tahta bir blok (A) yüzüyor. Bloğun altına ince bir iple, hacmi {VB} cm³ ve kütlesi {mB} g olan bir taş (B) bağlanmış; taş tamamen suyun içinde asılı. Suyun özkütlesi 1 g/cm³'tür.",
            "In a vessel of water a wooden block (A) of volume {VA} cm³ and mass {mA} g floats. A stone (B) of volume {VB} cm³ and mass {mB} g hangs from it on a thin string, completely under water. The density of water is 1 g/cm³.",
            "In einem mit Wasser gefüllten Gefäß schwimmt ein Holzklotz (A) mit {VA} cm³ Volumen und {mA} g Masse. An einem dünnen Faden hängt darunter ein Stein (B) mit {VB} cm³ Volumen und {mB} g Masse, ganz unter Wasser. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k2 deniz şamandırası + çapa (tuzlu su)
          vars: { md: 1, VA: { values: [600, 900, 1200] }, mA: "0.4 * VA", VB: { values: [50, 100, 150] }, mB: "2.4 * VB", rs: 1.2, Vs: "(mA + mB) / rs - VB", FkA: "rs * Vs / 100", yuzde: "100 * Vs / VA" },
          figure: (v, f) => bagFig(f, { kind: "akvaryum", mod: "alt", r: (v.VA / 3 + v.VB) / v.VA, A: { kind: "top", w: OLC(v.VA, 1200, 40, 56), h: OLC(v.VA, 1200, 40, 56) }, B: { kind: "blok", w: OLC(v.VB, 150, 16, 24), h: OLC(v.VB, 150, 14, 20) }, not: ["A: " + f.$("VA") + " cm³", "m_A = " + f.$("mA") + " g", "B: " + f.$("VB") + " cm³", "m_B = " + f.$("mB") + " g", "d = " + f.n(1.2) + " g/cm³"] }),
          text: X((w) => w("Bir deney akvaryumundaki tuzlu suda (özkütlesi 1,2 g/cm³) şamandıra görevi gören küre biçimli bir kap (A) yüzüyor; hacmi {VA} cm³, kütlesi {mA} g. Ona bir iple bağlı çapa görevindeki beton blok (B) tamamen batık ve asılı; hacmi {VB} cm³, kütlesi {mB} g.",
            "A spherical float (A) of volume {VA} cm³ and mass {mA} g floats in the salt water (density 1.2 g/cm³) of a test aquarium. A concrete block (B) serving as an anchor, volume {VB} cm³ and mass {mB} g, hangs from it on a string, completely submerged.",
            "In einem Versuchsaquarium mit Salzwasser (Dichte 1,2 g/cm³) schwimmt eine kugelförmige Boje (A) mit {VA} cm³ Volumen und {mA} g Masse. Ein als Anker dienender Betonblock (B) mit {VB} cm³ und {mB} g hängt an einem Faden daran, vollständig eingetaucht.")),
        },
        { // k3 buz + demir bilya (su)
          vars: { md: 1, VA: { values: [1200, 1500, 2000] }, mA: "0.9 * VA", VB: { values: [5, 10, 15] }, mB: "7.8 * VB", rs: 1, Vs: "(mA + mB) / rs - VB", FkA: "rs * Vs / 100", yuzde: "100 * Vs / VA" },
          where: ["6.8 * VB < 0.1 * VA"],
          figure: (v, f) => bagFig(f, { kind: "kova", mod: "alt", r: (0.9 * v.VA + 6.8 * v.VB) / v.VA, A: { kind: "buz", w: OLC(v.VA, 2000, 54, 72), h: 30 }, B: { kind: "kure", w: 14, h: 14 }, not: ["A: " + f.$("VA") + " cm³", "m_A = " + f.$("mA") + " g", "B: " + f.$("VB") + " cm³", "m_B = " + f.$("mB") + " g", "d = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Bir kovadaki suda hacmi {VA} cm³ ve kütlesi {mA} g olan bir buz kalıbı (A) yüzüyor. Kalıbın altına iple, hacmi {VB} cm³ ve kütlesi {mB} g olan bir demir bilya (B) asılmış ve bilya tamamen suyun içinde. Suyun özkütlesi 1 g/cm³'tür.",
            "An ice block (A) of volume {VA} cm³ and mass {mA} g floats in water in a pail. An iron ball (B) of volume {VB} cm³ and mass {mB} g hangs below it on a string, completely under water. The density of water is 1 g/cm³.",
            "In einem Eimer mit Wasser schwimmt ein Eisblock (A) mit {VA} cm³ Volumen und {mA} g Masse. Darunter hängt an einem Faden eine Eisenkugel (B) mit {VB} cm³ und {mB} g, ganz unter Wasser. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k4 tahta sal + taş yük (su, havuz)
          vars: { md: 2, VA: { values: [2000, 3000, 4000] }, mA: "0.5 * VA", mB: { values: [400, 600, 800] }, VB: "mB / 2.5", rs: 1, Vs: "(mA + mB) / rs", FkA: "rs * Vs / 100", yuzde: "100 * Vs / VA" },
          figure: (v, f) => bagFig(f, { kind: "havuz", mod: "ust", r: (0.5 * v.VA + v.mB) / v.VA, A: { kind: "tahta", w: OLC(v.VA, 4000, 70, 110), h: 30 }, B: { kind: "tas", w: OLC(v.mB, 800, 20, 30), h: OLC(v.mB, 800, 16, 24) }, not: ["A: " + f.$("VA") + " cm³", "m_A = " + f.$("mA") + " g", "m_B = " + f.$("mB") + " g", "d = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Bir havuzdaki suda hacmi {VA} cm³ ve kütlesi {mA} g olan tahta bir sal (A) yüzüyor. Salın üstüne kütlesi {mB} g olan bir taş (B) konulmuş; sal ve taş durgun, taş suya değmiyor. Suyun özkütlesi 1 g/cm³'tür.",
            "A wooden raft (A) of volume {VA} cm³ and mass {mA} g floats in a pool of water. A stone (B) of mass {mB} g lies on top of the raft; raft and stone are at rest and the stone does not touch the water. The density of water is 1 g/cm³.",
            "In einem Becken mit Wasser schwimmt ein Holzfloß (A) mit {VA} cm³ Volumen und {mA} g Masse. Auf dem Floß liegt ein Stein (B) mit {mB} g Masse; Floß und Stein ruhen, der Stein berührt das Wasser nicht. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
        { // k5 oyuncak tekne + yük (su; gemi)
          vars: { md: 2, VA: { values: [2000, 2500, 3000] }, mA: "0.3 * VA", mB: { values: [300, 400, 500] }, VB: "mB / 2", rs: 1, Vs: "(mA + mB) / rs", FkA: "rs * Vs / 100", yuzde: "100 * Vs / VA" },
          figure: (v, f) => bagFig(f, { kind: "akvaryum", mod: "ust", r: (0.3 * v.VA + v.mB) / v.VA, A: { gemi: true, yuk: 2, w: OLC(v.VA, 3000, 84, 112), h: 32 }, B: { kind: "blok", w: 10, h: 10 }, not: ["A: " + f.$("VA") + " cm³", "m_A = " + f.$("mA") + " g", "m_B = " + f.$("mB") + " g", "d = " + f.n(1) + " g/cm³"] }),
          text: X((w) => w("Bir akvaryumdaki suda, hacmi (gövde + içi) {VA} cm³ ve kütlesi {mA} g olan bir oyuncak tekne (A) yüzüyor. Teknenin güvertesine toplam kütlesi {mB} g olan yük kutuları (B) yerleştirilmiş; sistem durgun ve su tekneye girmiyor. Suyun özkütlesi 1 g/cm³'tür.",
            "A toy boat (A) of volume (hull + inside) {VA} cm³ and mass {mA} g floats in the water of an aquarium. Cargo boxes (B) of total mass {mB} g are placed on its deck; the system is at rest and no water enters the boat. The density of water is 1 g/cm³.",
            "In einem Aquarium schwimmt ein Spielzeugboot (A) mit {VA} cm³ Volumen (Rumpf + Innenraum) und {mA} g Masse. Auf dem Deck liegen Frachtkisten (B) mit {mB} g Gesamtmasse; das System ruht und es dringt kein Wasser ins Boot. Die Dichte von Wasser beträgt 1 g/cm³.")),
        },
      ],
    });
  }

  // ---- şekil: iki sıvının ara yüzeyinde yüzen cisim ----
  // o: {kind, c1 (alt sıvı sınıfı), c2 (üst), obj: {kind, w, h}, fr (alt kısmın oranı), not}
  function ikiFig(f, o) {
    const s = f.svg(340, 190), X0 = 30, W = 160, BY = 30, BH = 130, YB = BY + BH, l1 = 60, l2 = 48, yI = YB - l1, cx = X0 + W / 2, b = o.obj;
    s.add(f.kapSivi(X0, BY, W, BH, l1, { kind: o.kind || "beher", cls: o.c1, cls2: o.c2, lh2: l2 }));
    const bot = yI + o.fr * b.h;
    s.add(f.cisimSekli(cx, bot - b.h / 2, b.w, b.h, b.kind));
    o.not.forEach((t, i) => s.add(f.text(204, 44 + 19 * i, t, { a: "start", halo: true })));
    return s;
  }

  // ======================= 10. sınıf · kaldırma · iki-sivi-katman =======================
  {
    QB.add({
      id: "yazili-kaldirma-iki-sivi-arayuzde-yuzen", subject: "fizik", topic: "kaldirma", grade: 10, level: 3,
      aile: "kaldirma-iki-sivi", type: "yazili", outcome: "FİZ.9.3.5",
      parts: [
        { kind: "number", points: 3, unit: U("g/cm³"), answer: "rc", decimals: 2,
          partial: [{ points: 1, text: L3("Her sıvıdaki batık hacmi h · A olarak yazar.", "Writes each submerged volume as h · A.", "Schreibt jedes eingetauchte Volumen als h · A.") }, { points: 1, text: L3("Toplam kaldırma kuvvetini (iki sıvının toplamı) ağırlığa eşitler.", "Equates the total buoyancy (sum from both liquids) to the weight.", "Setzt den gesamten Auftrieb (Summe beider Flüssigkeiten) gleich dem Gewicht.") }],
          text: L3("Cismin özkütlesi kaç g/cm³'tür?", "What is the density of the body, in g/cm³?", "Wie groß ist die Dichte des Körpers, in g/cm³?"),
          solution: L3("Cisim yüzdüğü için F_alt + F_üst = G: d₁ · A · h₁ + d₂ · A · h₂ = d_c · A · H. Buradan d_c = (d₁ h₁ + d₂ h₂) / H = ({r1} · {h1} + {r2} · {=H-h1:0}) / {H} = {rc} g/cm³.", "The body floats, so F_lower + F_upper = G: d₁ · A · h₁ + d₂ · A · h₂ = d_b · A · H. So d_b = (d₁ h₁ + d₂ h₂) / H = ({r1} · {h1} + {r2} · {=H-h1:0}) / {H} = {rc} g/cm³.", "Der Körper schwimmt, also F_unten + F_oben = G: d₁ · A · h₁ + d₂ · A · h₂ = d_K · A · H. Daraus d_K = (d₁ h₁ + d₂ h₂) / H = ({r1} · {h1} + {r2} · {=H-h1:0}) / {H} = {rc} g/cm³.") },
        { kind: "number", points: 1, unit: U("N"), answer: "Fk1", decimals: 2,
          text: L3("Alttaki sıvının cisme uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 m/s²)", "How large is the buoyant force exerted on the body by the lower liquid, in N? (g = 10 m/s²)", "Wie groß ist der Auftrieb, den die untere Flüssigkeit auf den Körper ausübt, in N? (g = 10 m/s²)"),
          solution: L3("F₁ = d₁ · V₁ · g = {=r1*1000:0} kg/m³ · {=A*h1/1000000:6} m³ · 10 m/s² = {Fk1} N.", "F₁ = d₁ · V₁ · g = {=r1*1000:0} kg/m³ · {=A*h1/1000000:6} m³ · 10 m/s² = {Fk1} N.", "F₁ = d₁ · V₁ · g = {=r1*1000:0} kg/m³ · {=A*h1/1000000:6} m³ · 10 m/s² = {Fk1} N.") },
        { kind: "number", points: 2, unit: U("g"), answer: "m", decimals: 1,
          partial: [{ points: 1, text: L3("Cismin hacmini A · H ile bulur.", "Finds the volume of the body as A · H.", "Bestimmt das Volumen des Körpers als A · H.") }],
          text: L3("Cismin kütlesi kaç g'dır?", "What is the mass of the body, in g?", "Wie groß ist die Masse des Körpers, in g?"),
          solution: L3("m = d_c · V = {rc} · ({A} · {H}) = {m} g.", "m = d_b · V = {rc} · ({A} · {H}) = {m} g.", "m = d_K · V = {rc} · ({A} · {H}) = {m} g.") },
        { kind: "text", points: 2,
          text: L3("Cismin iki sıvının arasında dengede kalabilmesi için özkütlesi hangi aralıkta olmalıdır? Nedenini yazınız.", "In what range must the density of the body lie so that it can rest between the two liquids? Explain why.", "In welchem Bereich muss die Dichte des Körpers liegen, damit er zwischen den beiden Flüssigkeiten ruhen kann? Begründen Sie."),
          model: L3("Özkütlesi üstteki sıvınınkinden büyük, alttaki sıvınınkinden küçük olmalıdır. Cisim üst sıvıdan yoğunsa onun içinde batar; alt sıvıdan az yoğunsa alttaki sıvı onu yukarı iter. Ara yüzeyde kaldırma kuvvetleri toplamı ağırlığa eşit olur.", "Its density must be larger than that of the upper liquid and smaller than that of the lower liquid. If it is denser than the upper liquid it sinks through it; if it is less dense than the lower liquid, that liquid pushes it up. At the interface the buoyant forces add up to the weight.", "Seine Dichte muss größer als die der oberen und kleiner als die der unteren Flüssigkeit sein. Ist er dichter als die obere, sinkt er hindurch; ist er weniger dicht als die untere, drückt sie ihn nach oben. An der Grenzfläche ergeben die Auftriebskräfte zusammen das Gewicht."),
          rubric: [
            { points: 1, text: L3("d_üst < d_cisim < d_alt aralığını yazar.", "Writes the range d_upper < d_body < d_lower.", "Schreibt den Bereich d_oben < d_Körper < d_unten.") },
            { points: 1, text: L3("Gerekçe olarak kaldırma kuvvetleri toplamının ağırlığa eşit olduğunu kullanır.", "Uses as reasoning that the buoyant forces add up to the weight.", "Begründet mit der Summe der Auftriebskräfte gleich dem Gewicht.") },
          ] },
      ],
      scenarios: [
        { // k1 su (alt) – yağ (üst), blok
          vars: { H: 10, h1: { values: [4, 5, 6] }, A: { values: [20, 25, 40] }, r1: 1, r2: 0.8, rc: "(r1 * h1 + r2 * (H - h1)) / H", Fk1: "r1 * A * h1 / 100", m: "rc * A * H" },
          figure: (v, f) => ikiFig(f, { kind: "beher", c1: "liq", c2: "liq2", fr: v.h1 / v.H, obj: { kind: "blok", w: 44, h: 40 }, not: [FC(f, "alt: su", "lower: water", "unten: Wasser"), "d₁ = " + f.n(1) + " g/cm³", FC(f, "üst: yağ", "upper: oil", "oben: Öl"), "d₂ = " + f.n(0.8) + " g/cm³", "H = " + f.$("H") + " cm", FC(f, "alt sıvıda: ", "in lower liquid: ", "unten: ") + f.$("h1") + " cm", "A = " + f.$("A") + " cm²"] }),
          text: X((w) => w("Bir kapta su ile onun üstünde yağ (özkütlesi 0,8 g/cm³) tabakası var. Yüksekliği {H} cm, taban alanı {A} cm² olan bir blok iki sıvının ara yüzeyinde dengede yüzüyor; bloğun {h1} cm'lik kısmı suyun içinde.", "A vessel holds water with a layer of oil (density 0.8 g/cm³) on top. A block of height {H} cm and base area {A} cm² floats in equilibrium at the interface of the two liquids; {h1} cm of the block is in the water.", "In einem Gefäß liegt auf Wasser eine Ölschicht (Dichte 0,8 g/cm³). Ein Klotz der Höhe {H} cm und der Grundfläche {A} cm² schwimmt im Gleichgewicht an der Grenzfläche beider Flüssigkeiten; {h1} cm des Klotzes liegen im Wasser.")),
        },
        { // k2 civa (alt) – su (üst), metal küp
          vars: { H: { values: [8, 10] }, h1: { values: [1, 2] }, A: { values: [10, 16] }, r1: 13.6, r2: 1, rc: "(r1 * h1 + r2 * (H - h1)) / H", Fk1: "r1 * A * h1 / 100", m: "rc * A * H" },
          figure: (v, f) => ikiFig(f, { kind: "akvaryum", c1: "liq3", c2: "liq", fr: v.h1 / v.H, obj: { kind: "blok", w: 36, h: OLC(v.H, 10, 34, 42) }, not: [FC(f, "alt: cıva", "lower: mercury", "unten: Quecksilber"), "d₁ = " + f.n(13.6) + " g/cm³", FC(f, "üst: su", "upper: water", "oben: Wasser"), "d₂ = " + f.n(1) + " g/cm³", "H = " + f.$("H") + " cm", FC(f, "cıvada: ", "in mercury: ", "im Quecksilber: ") + f.$("h1") + " cm", "A = " + f.$("A") + " cm²"] }),
          text: X((w) => w("Bir deney kabında cıva ile onun üstünde su var. Yüksekliği {H} cm, taban alanı {A} cm² olan metal bir küp suyla cıvanın ara yüzeyinde dengede yüzüyor; küpün {h1} cm'lik kısmı cıvanın içinde. Cıvanın özkütlesi 13,6 g/cm³'tür.", "A test container holds mercury with water on top. A metal cube of height {H} cm and base area {A} cm² floats in equilibrium at the water–mercury interface; {h1} cm of it is in the mercury. The density of mercury is 13.6 g/cm³.", "In einem Versuchsbehälter liegt Wasser auf Quecksilber. Ein Metallwürfel der Höhe {H} cm und der Grundfläche {A} cm² schwimmt im Gleichgewicht an der Grenzfläche; {h1} cm von ihm liegen im Quecksilber. Die Dichte von Quecksilber beträgt 13,6 g/cm³.")),
        },
        { // k3 tuzlu su (alt) – yağ (üst), plastik silindir
          vars: { H: { values: [10, 12] }, h1: { values: [5, 6, 8] }, A: { values: [15, 20] }, r1: 1.2, r2: 0.8, rc: "(r1 * h1 + r2 * (H - h1)) / H", Fk1: "r1 * A * h1 / 100", m: "rc * A * H" },
          figure: (v, f) => ikiFig(f, { kind: "havuz", c1: "liq", c2: "liq2", fr: v.h1 / v.H, obj: { kind: "silindir", w: 28, h: OLC(v.H, 12, 38, 46) }, not: [FC(f, "alt: tuzlu su", "lower: salt water", "unten: Salzwasser"), "d₁ = " + f.n(1.2) + " g/cm³", FC(f, "üst: yağ", "upper: oil", "oben: Öl"), "d₂ = " + f.n(0.8) + " g/cm³", "H = " + f.$("H") + " cm", FC(f, "tuzlu suda: ", "in salt water: ", "im Salzwasser: ") + f.$("h1") + " cm", "A = " + f.$("A") + " cm²"] }),
          text: X((w) => w("Bir havuzda özkütlesi 1,2 g/cm³ olan tuzlu suyun üstünde özkütlesi 0,8 g/cm³ olan bir yağ tabakası var. Yüksekliği {H} cm, taban alanı {A} cm² olan dik duran bir plastik silindir, ara yüzeyde dengede yüzüyor; {h1} cm'lik kısmı tuzlu suyun içinde.", "In a pool an oil layer (density 0.8 g/cm³) lies on salt water of density 1.2 g/cm³. An upright plastic cylinder of height {H} cm and base area {A} cm² floats in equilibrium at the interface; {h1} cm of it is in the salt water.", "In einem Becken liegt eine Ölschicht (Dichte 0,8 g/cm³) auf Salzwasser der Dichte 1,2 g/cm³. Ein aufrechter Plastikzylinder der Höhe {H} cm und der Grundfläche {A} cm² schwimmt im Gleichgewicht an der Grenzfläche; {h1} cm davon liegen im Salzwasser.")),
        },
        { // k4 gliserin (alt) – su (üst), tahta çubuk
          vars: { H: { values: [8, 12] }, h1: { values: [2, 4, 6] }, A: { values: [10, 12, 16] }, r1: 1.25, r2: 1, rc: "(r1 * h1 + r2 * (H - h1)) / H", Fk1: "r1 * A * h1 / 100", m: "rc * A * H" },
          figure: (v, f) => ikiFig(f, { kind: "beher", c1: "liq3", c2: "liq", fr: v.h1 / v.H, obj: { kind: "tahta", w: 54, h: OLC(v.H, 12, 30, 44) }, not: [FC(f, "alt: gliserin", "lower: glycerol", "unten: Glyzerin"), "d₁ = " + f.n(1.25) + " g/cm³", FC(f, "üst: su", "upper: water", "oben: Wasser"), "d₂ = " + f.n(1) + " g/cm³", "H = " + f.$("H") + " cm", FC(f, "gliserinde: ", "in glycerol: ", "im Glyzerin: ") + f.$("h1") + " cm", "A = " + f.$("A") + " cm²"] }),
          text: X((w) => w("Bir kaba önce gliserin (özkütlesi 1,25 g/cm³), sonra üstüne su konmuş ve karışmamışlar. Yüksekliği {H} cm, taban alanı {A} cm² olan bir tahta blok iki sıvının ara yüzeyinde dengede yüzüyor; {h1} cm'lik kısmı gliserinin içinde.", "Glycerol (density 1.25 g/cm³) was poured into a beaker first, then water on top, and they do not mix. A wooden block of height {H} cm and base area {A} cm² floats in equilibrium at the interface; {h1} cm of it is in the glycerol.", "In ein Becherglas wurde zuerst Glyzerin (Dichte 1,25 g/cm³), dann Wasser gegossen; sie mischen sich nicht. Ein Holzklotz der Höhe {H} cm und der Grundfläche {A} cm² schwimmt im Gleichgewicht an der Grenzfläche; {h1} cm davon liegen im Glyzerin.")),
        },
        { // k5 su (alt) – benzin (üst), mum/plastik çubuk
          vars: { H: { values: [10, 15] }, h1: { values: [4, 6, 9] }, A: { values: [10, 20, 30] }, r1: 1, r2: 0.7, rc: "(r1 * h1 + r2 * (H - h1)) / H", Fk1: "r1 * A * h1 / 100", m: "rc * A * H" },
          figure: (v, f) => ikiFig(f, { kind: "havuz", c1: "liq", c2: "liq2", fr: v.h1 / v.H, obj: { kind: "kutuk", w: 62, h: OLC(v.H, 15, 28, 40) }, not: [FC(f, "alt: su", "lower: water", "unten: Wasser"), "d₁ = " + f.n(1) + " g/cm³", FC(f, "üst: benzin", "upper: petrol", "oben: Benzin"), "d₂ = " + f.n(0.7) + " g/cm³", "H = " + f.$("H") + " cm", FC(f, "suda: ", "in water: ", "im Wasser: ") + f.$("h1") + " cm", "A = " + f.$("A") + " cm²"] }),
          text: X((w) => w("Bir atölye havuzunda suyun üstünde özkütlesi 0,7 g/cm³ olan bir benzin tabakası var. Yüksekliği {H} cm, kesit alanı {A} cm² olan, yatay yüzen bir plastik şamandıra iki sıvının ara yüzeyinde dengede; kalınlığının {h1} cm'lik kısmı suyun içinde.", "In a workshop tank a layer of petrol (density 0.7 g/cm³) lies on water. A plastic float of thickness {H} cm and cross-section {A} cm² lies horizontally in equilibrium at the interface; {h1} cm of its thickness is in the water.", "In einem Werkstattbecken liegt eine Benzinschicht (Dichte 0,7 g/cm³) auf Wasser. Ein waagerecht liegender Plastikschwimmer der Dicke {H} cm und der Querschnittsfläche {A} cm² schwimmt im Gleichgewicht an der Grenzfläche; {h1} cm seiner Dicke liegen im Wasser.")),
        },
      ],
    });
  }
})();
