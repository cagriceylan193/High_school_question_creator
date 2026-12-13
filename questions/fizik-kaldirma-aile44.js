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
})();
