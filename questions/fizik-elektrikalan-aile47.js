// FİZİK · elektrikalan (sınıf alanı 11; Maarif 11 · FİZ.11.2.1–2) — K14 aile-47 (#99): açık uçlu kalıplar.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile47.js) yeniden hesaplar.
(function () {
  "use strict";

  // >> yazili-elektrikalan-sifir-alan-noktasi
  // ---------- yazili-elektrikalan-sifir-alan-noktasi (11, orta) ----------
  // Bileşke elektrik alanın sıfır olduğu nokta: iki noktasal yük (aynı / zıt işaretli), yük + düzgün alan; ters sorular (gereken yük).
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const uC = (f, q, s) => (s < 0 ? "−" : "+") + f.n(q) + " μC";
    // k1 yalıtkan ayaklı iki küre, aynı işaretli
    function ikiKureFig(f, v) {
      const W = 340, sc = 240 / v.d, xk = 50, xl = xk + v.d * sc, y = 80;
      const s = f.svg(W, 190);
      s.add(f.ground(20, 320, 150), f.yukluKure(xk, y, 16, "+", { n: 4, ayak: 54 }), f.yukluKure(xl, y, 16, "+", { n: 4, ayak: 54 }));
      s.add(et(f, xk, y - 28, "K: " + uC(f, v.q1, 1)), et(f, xl, y - 28, "L: " + uC(f, v.q2, 1)), f.dimH(xk, xl, 172, "d = " + f.n(v.d) + " cm", true, true));
      return s;
    }
    // k2 zıt işaretli iki noktasal yük (sıfır noktası dışarıda, küçük yükün yanında)
    function zitFig(f, v) {
      const W = 340, sc = 180 / v.d, xk = 40, xl = xk + v.d * sc, y = 70;
      const s = f.svg(W, 150);
      s.add(f.line(14, y, 326, y, "thin"), f.yuk(xk, y, "+", {}), f.yuk(xl, y, "−", {}));
      s.add(et(f, xk, y - 26, "K: " + uC(f, v.q1, 1)), et(f, xl, y - 26, "L: " + uC(f, v.q2, -1)), f.dimH(xk, xl, y + 36, "d = " + f.n(v.d) + " cm", true, true));
      return s;
    }
    // k3 geniş levhalar arasındaki düzgün alanda noktasal yük
    function levhaFig(f, v) {
      const W = 340, y = 92;
      const s = f.svg(W, 190);
      s.add(f.rect(20, 18, 10, 150, "obj"), f.rect(310, 18, 10, 150, "obj"));
      for (let i = 0; i < 6; i++) s.add(f.text(42, 30 + i * 25, "+", { size: 12 }), f.text(298, 30 + i * 25, "−", { size: 12 }));
      for (const yy of [40, 150]) s.add(f.arrow(70, yy, 270, yy, "ln", 8));
      s.add(et(f, 170, 28, "E_0 = " + f.n(v.E0) + " kN/C"), f.yuk(200, y, "+", {}), et(f, 200, y + 26, "q = +" + f.n(v.q) + " nC"));
      return s;
    }
    // k4 K yükü ve P noktası; L yükünün konacağı yer (ters soru)
    function tersFig(f, v) {
      const W = 340, sc = 260 / (v.r1 + v.r2), xk = 40, xp = xk + v.r1 * sc, xl = xp + v.r2 * sc, y = 70;
      const s = f.svg(W, 170);
      s.add(f.line(14, y, 326, y, "thin"), f.yuk(xk, y, "+", {}), f.dot(xp, y, 3), f.circle(xl, y, 12, "ghost"));
      s.add(et(f, xk, y - 26, "K: " + uC(f, v.q1, 1)), et(f, xp, y - 16, "P", { cls: "b" }), et(f, xl, y - 26, "L"));
      s.add(f.dimH(xk, xp, y + 34, "r_1 = " + f.n(v.r1) + " cm", true, true), f.dimH(xp, xl, y + 64, "r_2 = " + f.n(v.r2) + " cm", true, true));
      return s;
    }
    // k5 açık havada yerin düşey elektrik alanı ve yalıtkan ayak üstündeki yüklü küre
    function havaFig(f, v) {
      const W = 340, sc = 2.4, yb = 186, yk = 120, xk = 150, yp = yk - v.h * sc;
      const s = f.svg(W, 214);
      s.add(f.ground(20, 320, yb), f.yukluKure(xk, yk, 13, "+", { n: 4, ayak: yb - yk - 13 }));
      for (const x of [40, 270, 300]) s.add(f.arrow(x, 40, x, 110, "ln", 8));
      s.add(et(f, 300, 24, "E = " + f.n(v.E) + " N/C", { a: "end" }), f.dot(xk, yp, 3), et(f, xk - 12, yp, "P", { cls: "b", a: "end" }), f.dimV(xk + 24, yp, yk, "h = " + f.n(v.h) + " cm", false, true));
      return s;
    }

    QB.add({
      id: "yazili-elektrikalan-sifir-alan-noktasi", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
      aile: "elektrikalan-sifir-alan-noktasi", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.2.2",
      parts: [
        { kind: "number", points: 2, unit: "cm", answer: "A1", decimals: 1,
          text: L3("Bileşke elektrik alanın sıfır olduğu nokta K'den kaç cm uzaktadır?", "How far from K, in cm, is the point where the resultant electric field is zero?", "Wie weit von K, in cm, liegt der Punkt, an dem das resultierende elektrische Feld null ist?"),
          partial: [{ points: 1, text: L3("Aynı işaretli yüklerde noktanın yüklerin arasında olduğunu söyler.", "States that for like charges the point lies between the charges.", "Gibt an, dass der Punkt bei gleichnamigen Ladungen zwischen den Ladungen liegt.") }],
          solution: L3("Aynı işaretli yüklerin alanları aralarında zıt yönlüdür. k·q<sub>K</sub> / x² = k·q<sub>L</sub> / (d − x)² → x / (d − x) = √({q1} / {q2}) = {=sqrt(q1/q2):2} → x = {A1:1} cm", "The fields of like charges are opposite between them. k·q<sub>K</sub> / x² = k·q<sub>L</sub> / (d − x)² → x / (d − x) = √({q1} / {q2}) = {=sqrt(q1/q2):2} → x = {A1:1} cm", "Die Felder gleichnamiger Ladungen sind zwischen ihnen entgegengesetzt. k·q<sub>K</sub> / x² = k·q<sub>L</sub> / (d − x)² → x / (d − x) = √({q1} / {q2}) = {=sqrt(q1/q2):2} → x = {A1:1} cm") },
        { kind: "number", points: 2, unit: "kN/C", answer: "A2", decimals: 1,
          text: L3("K yükünün tek başına bu noktada oluşturduğu elektrik alanın büyüklüğü kaç kN/C'dur?", "What is the magnitude of the electric field produced by charge K alone at this point, in kN/C?", "Wie groß ist das elektrische Feld, das die Ladung K allein an diesem Punkt erzeugt, in kN/C?"),
          partial: [{ points: 1, text: L3("E = k·q / r² bağıntısını SI birimleriyle yazar.", "Writes E = k·q / r² in SI units.", "Schreibt E = k·q / r² in SI-Einheiten.") }],
          solution: L3("E<sub>K</sub> = k·q<sub>K</sub> / x² = 9·10⁹·{q1}·10⁻⁶ / {=A1/100:3}² = {A2:1} kN/C (L'nin alanı da aynı büyüklükte, zıt yönde)", "E<sub>K</sub> = k·q<sub>K</sub> / x² = 9·10⁹·{q1}·10⁻⁶ / {=A1/100:3}² = {A2:1} kN/C (L's field has the same size, opposite direction)", "E<sub>K</sub> = k·q<sub>K</sub> / x² = 9·10⁹·{q1}·10⁻⁶ / {=A1/100:3}² = {A2:1} kN/C (das Feld von L ist gleich groß und entgegengesetzt)") },
        { kind: "number", points: 2, unit: "kN/C", answer: "A3", decimals: 1,
          text: L3("K ile L'nin tam ortasındaki noktada bileşke elektrik alan kaç kN/C'dur?", "What is the resultant electric field at the point exactly midway between K and L, in kN/C?", "Wie groß ist das resultierende elektrische Feld genau in der Mitte zwischen K und L, in kN/C?"),
          partial: [{ points: 1, text: L3("Ortada iki alanın zıt yönlü olduğunu görüp farkını alır.", "Sees that the two fields are opposite at the midpoint and subtracts them.", "Erkennt, dass die Felder in der Mitte entgegengesetzt sind, und subtrahiert.") }],
          solution: L3("Ortanın iki yüke uzaklığı {=d/2} cm. E = k·|q<sub>K</sub> − q<sub>L</sub>| / (d/2)² = 9·10⁹·{=max(q1,q2)-min(q1,q2)}·10⁻⁶ / {=d/200:2}² = {A3:1} kN/C (büyük yükten uzağa doğru)", "The midpoint is {=d/2} cm from each charge. E = k·|q<sub>K</sub> − q<sub>L</sub>| / (d/2)² = 9·10⁹·{=max(q1,q2)-min(q1,q2)}·10⁻⁶ / {=d/200:2}² = {A3:1} kN/C (pointing away from the larger charge)", "Die Mitte ist {=d/2} cm von jeder Ladung entfernt. E = k·|q<sub>K</sub> − q<sub>L</sub>| / (d/2)² = 9·10⁹·{=max(q1,q2)-min(q1,q2)}·10⁻⁶ / {=d/200:2}² = {A3:1} kN/C (von der größeren Ladung weg)") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Bileşke alanın sıfır olduğu noktada yüklerin hiçbiri alan oluşturmuyor; bu yüzden oraya konan yüke de hiçbir yük kuvvet uygulamaz.” diyor. Bu görüşü bu sorudaki sonuçlarınızı kullanarak değerlendiriniz.",
            "A classmate says: “At the point where the resultant field is zero, none of the sources produces a field; so no source exerts a force on a charge placed there.” Evaluate this view using your results in this question.",
            "Ein Mitschüler sagt: „Im Punkt, an dem das resultierende Feld null ist, erzeugt keine der Quellen ein Feld; deshalb übt auch keine Quelle eine Kraft auf eine dort hingesetzte Ladung aus.“ Beurteile diese Aussage mit deinen Ergebnissen dieser Aufgabe."),
          model: L3("Katılmam. Elektrik alan vektörel bir büyüklüktür. Bu noktada her kaynağın alanı sıfırdan farklıdır (bu soruda da kaynaklardan birinin oradaki alanını sıfırdan farklı buldum); ancak alanlar eşit büyüklükte ve zıt yönlü olduğu için vektörel toplamları sıfırdır. Oraya konan bir yüke her kaynak ayrı ayrı kuvvet uygular; bu kuvvetler de eşit büyüklükte ve zıt yönlü olduğundan net kuvvet sıfır olur. Kaynaklardan biri kaldırılırsa yüke hemen net kuvvet etkir.",
            "I disagree. The electric field is a vector. At this point the field of each source is not zero (in this question I also found a non-zero field of one of the sources there); but the fields have equal magnitudes and opposite directions, so their vector sum is zero. Each source exerts its own force on a charge placed there; these forces are also equal and opposite, so the net force is zero. If one source is removed, a net force acts on the charge at once.",
            "Ich stimme nicht zu. Das elektrische Feld ist eine vektorielle Größe. An diesem Punkt ist das Feld jeder Quelle von null verschieden (auch in dieser Aufgabe habe ich dort ein Feld einer Quelle ungleich null berechnet); die Felder sind aber gleich groß und entgegengesetzt, daher ist ihre Vektorsumme null. Jede Quelle übt auf eine dort hingesetzte Ladung ihre eigene Kraft aus; auch diese Kräfte sind gleich groß und entgegengesetzt, also ist die Gesamtkraft null. Entfernt man eine Quelle, wirkt sofort eine Gesamtkraft."),
          rubric: [
            { points: 1, text: L3("Alanın vektörel olduğunu ve alanların zıt yönlü olduğunu söyler.", "States that the field is a vector and the fields are opposite.", "Sagt, dass das Feld ein Vektor ist und die Felder entgegengesetzt sind.") },
            { points: 2, text: L3("Her kaynağın alanının orada sıfırdan farklı olduğunu kendi sonucuyla gösterir.", "Shows with the result obtained that each source's field there is non-zero.", "Zeigt mit dem eigenen Ergebnis, dass das Feld jeder Quelle dort ungleich null ist.") },
            { points: 1, text: L3("Kuvvetlerin ayrı ayrı var olup net kuvvetin sıfır olduğunu belirtir.", "States that the individual forces exist but the net force is zero.", "Gibt an, dass die Einzelkräfte bestehen, die Gesamtkraft aber null ist.") },
          ] },
      ],
      scenarios: [
        { // k1 aynı işaretli iki küre: sıfır noktası aralarında
          vars: { T: { values: [1, 2, 3, 4, 5] }, c: { values: [1, 2] }, d: { values: [60, 120] },
            a: "pick(T, 1, 2, 1, 3, 2)", b: "pick(T, 2, 1, 3, 1, 3)", q1: "a * a * c", q2: "b * b * c",
            A1: "d * a / (a + b)", A2: "90000 * q1 / (d * a / (a + b))^2", A3: "90000 * abs(q1 - q2) / (d / 2)^2" },
          figure: (v, f) => ikiKureFig(f, v),
          text: L3("Yalıtkan ayaklar üzerindeki K ve L küçük iletken kürelerinin merkezleri arasındaki uzaklık d = {d} cm'dir. K'nin yükü +{q1} μC, L'nin yükü +{q2} μC'dur; küreler noktasal yük gibi düşünülebilir. Buna göre aşağıdaki soruları cevaplayınız (k = 9·10⁹ N·m²/C²).",
            "The centres of two small conducting spheres K and L on insulating stands are d = {d} cm apart. K carries +{q1} μC and L carries +{q2} μC; the spheres can be treated as point charges. Answer the following questions (k = 9·10⁹ N·m²/C²).",
            "Die Mittelpunkte zweier kleiner leitender Kugeln K und L auf isolierenden Ständern sind d = {d} cm voneinander entfernt. K trägt +{q1} μC, L trägt +{q2} μC; die Kugeln können als Punktladungen gelten. Beantworte die folgenden Fragen (k = 9·10⁹ N·m²/C²)."),
        },
        { // k2 zıt işaretli yükler: sıfır noktası dışarıda, küçük yükün yanında
          vars: { T: { values: [1, 2, 3] }, c: { values: [1, 2] }, d: { values: [20, 30, 40] },
            a: "pick(T, 2, 3, 3)", b: "pick(T, 1, 1, 2)", q1: "a * a * c", q2: "b * b * c",
            A1: "d * b / (a - b)", A2: "90000 * q2 / (d * b / (a - b))^2", A3: "90000 * (q1 + q2) / (d / 2)^2" },
          figure: (v, f) => zitFig(f, v),
          text: L3("Bir doğru üzerinde, aralarında d = {d} cm uzaklık bulunan K ve L noktasal yükleri sabitlenmiştir. K'nin yükü +{q1} μC, L'nin yükü −{q2} μC'dur. Buna göre aşağıdaki soruları cevaplayınız (k = 9·10⁹ N·m²/C²).",
            "Point charges K and L are fixed on a line, d = {d} cm apart. K carries +{q1} μC and L carries −{q2} μC. Answer the following questions (k = 9·10⁹ N·m²/C²).",
            "Die Punktladungen K und L sind auf einer Geraden im Abstand d = {d} cm befestigt. K trägt +{q1} μC, L trägt −{q2} μC. Beantworte die folgenden Fragen (k = 9·10⁹ N·m²/C²)."),
          parts: [
            { text: L3("Bileşke elektrik alanın sıfır olduğu nokta L'den kaç cm uzaktadır?", "How far from L, in cm, is the point where the resultant electric field is zero?", "Wie weit von L, in cm, liegt der Punkt, an dem das resultierende elektrische Feld null ist?"),
              partial: [{ points: 1, text: L3("Noktanın yüklerin dışında, küçük yükün yanında olduğunu söyler.", "States that the point is outside the charges, next to the smaller one.", "Gibt an, dass der Punkt außerhalb, neben der kleineren Ladung liegt.") }],
              solution: L3("Zıt işaretli yüklerin alanları aralarında aynı yönlüdür; nokta dışarıda, küçük yük L'nin yanındadır. k·{q1} / (d + y)² = k·{q2} / y² → (d + y) / y = √({q1} / {q2}) = {=sqrt(q1/q2)} → y = {A1:1} cm", "Between unlike charges the fields point the same way; the point is outside, next to the smaller charge L. k·{q1} / (d + y)² = k·{q2} / y² → (d + y) / y = √({q1} / {q2}) = {=sqrt(q1/q2)} → y = {A1:1} cm", "Zwischen ungleichnamigen Ladungen sind die Felder gleichgerichtet; der Punkt liegt außerhalb, neben der kleineren Ladung L. k·{q1} / (d + y)² = k·{q2} / y² → (d + y) / y = √({q1} / {q2}) = {=sqrt(q1/q2)} → y = {A1:1} cm") },
            { text: L3("L yükünün tek başına bu noktada oluşturduğu elektrik alanın büyüklüğü kaç kN/C'dur?", "What is the magnitude of the electric field produced by charge L alone at this point, in kN/C?", "Wie groß ist das elektrische Feld, das die Ladung L allein an diesem Punkt erzeugt, in kN/C?"),
              solution: L3("E<sub>L</sub> = k·|q<sub>L</sub>| / y² = 9·10⁹·{q2}·10⁻⁶ / {=A1/100:2}² = {A2:1} kN/C (K'nin alanı da aynı büyüklükte, zıt yönde)", "E<sub>L</sub> = k·|q<sub>L</sub>| / y² = 9·10⁹·{q2}·10⁻⁶ / {=A1/100:2}² = {A2:1} kN/C (K's field has the same size, opposite direction)", "E<sub>L</sub> = k·|q<sub>L</sub>| / y² = 9·10⁹·{q2}·10⁻⁶ / {=A1/100:2}² = {A2:1} kN/C (das Feld von K ist gleich groß und entgegengesetzt)") },
            { partial: [{ points: 1, text: L3("Ortada iki alanın aynı yönlü olduğunu görüp toplar.", "Sees that both fields point the same way at the midpoint and adds them.", "Erkennt, dass beide Felder in der Mitte gleichgerichtet sind, und addiert.") }],
              solution: L3("Ortada iki alan da K'den L'ye doğrudur: E = k·(q<sub>K</sub> + |q<sub>L</sub>|) / (d/2)² = 9·10⁹·{=q1+q2}·10⁻⁶ / {=d/200:2}² = {A3:1} kN/C", "At the midpoint both fields point from K towards L: E = k·(q<sub>K</sub> + |q<sub>L</sub>|) / (d/2)² = 9·10⁹·{=q1+q2}·10⁻⁶ / {=d/200:2}² = {A3:1} kN/C", "In der Mitte zeigen beide Felder von K nach L: E = k·(q<sub>K</sub> + |q<sub>L</sub>|) / (d/2)² = 9·10⁹·{=q1+q2}·10⁻⁶ / {=d/200:2}² = {A3:1} kN/C") },
            {}],
        },
        { // k3 noktasal yük + levhaların düzgün alanı
          vars: { q: { values: [2, 4, 5] }, E0: { values: [10, 20, 50] },
            A1: "sqrt(90 * q / E0)", A2: "3 * E0", A3: "sqrt(180 * q / E0)" },
          figure: (v, f) => levhaFig(f, v),
          text: L3("Büyük, paralel iki levha arasında soldan sağa doğru E<sub>0</sub> = {E0} kN/C büyüklüğünde düzgün bir elektrik alan vardır. Levhalardan uzak bir yere q = +{q} nC'luk küçük bir noktasal yük sabitleniyor. Buna göre aşağıdaki soruları cevaplayınız (k = 9·10⁹ N·m²/C²).",
            "Between two large parallel plates there is a uniform electric field of magnitude E<sub>0</sub> = {E0} kN/C pointing from left to right. A small point charge q = +{q} nC is fixed far from the plates. Answer the following questions (k = 9·10⁹ N·m²/C²).",
            "Zwischen zwei großen parallelen Platten herrscht ein homogenes elektrisches Feld E<sub>0</sub> = {E0} kN/C von links nach rechts. Weit von den Platten wird eine kleine Punktladung q = +{q} nC befestigt. Beantworte die folgenden Fragen (k = 9·10⁹ N·m²/C²)."),
          parts: [
            { text: L3("Bileşke elektrik alanın sıfır olduğu nokta q yükünden kaç cm uzaktadır?", "How far from charge q, in cm, is the point where the resultant electric field is zero?", "Wie weit von der Ladung q, in cm, liegt der Punkt, an dem das resultierende elektrische Feld null ist?"),
              partial: [{ points: 1, text: L3("Noktanın yükün solunda olduğunu (yükün alanı orada E<sub>0</sub>'a zıt) söyler.", "States that the point is to the left of the charge (where its field opposes E<sub>0</sub>).", "Gibt an, dass der Punkt links von der Ladung liegt (dort ist ihr Feld E<sub>0</sub> entgegengesetzt).") }],
              solution: L3("+q'nun alanı solunda sola doğrudur, E<sub>0</sub>'a zıttır: k·q / r² = E<sub>0</sub> → r = √(9·10⁹·{q}·10⁻⁹ / ({E0}·10³)) = {A1:1} cm", "The field of +q points left on its left side, opposite to E<sub>0</sub>: k·q / r² = E<sub>0</sub> → r = √(9·10⁹·{q}·10⁻⁹ / ({E0}·10³)) = {A1:1} cm", "Das Feld von +q zeigt links von ihr nach links, also E<sub>0</sub> entgegen: k·q / r² = E<sub>0</sub> → r = √(9·10⁹·{q}·10⁻⁹ / ({E0}·10³)) = {A1:1} cm") },
            { text: L3("q ile bu nokta arasındaki uzaklığın tam ortasında bileşke elektrik alan kaç kN/C'dur?", "What is the resultant electric field exactly halfway between q and this point, in kN/C?", "Wie groß ist das resultierende elektrische Feld genau in der Mitte zwischen q und diesem Punkt, in kN/C?"),
              partial: [{ points: 1, text: L3("Uzaklık yarıya inince yükün alanının 4 katına çıktığını söyler.", "States that the charge's field becomes 4 times larger at half the distance.", "Gibt an, dass das Feld der Ladung bei halbem Abstand viermal so groß ist.") }],
              solution: L3("r/2 uzaklıkta yükün alanı 4·E<sub>0</sub> = {=4*E0} kN/C (sola), levhaların alanı {E0} kN/C (sağa): E = {=4*E0} − {E0} = {A2:0} kN/C, sola doğru", "At r/2 the charge's field is 4·E<sub>0</sub> = {=4*E0} kN/C (to the left), the plates' field {E0} kN/C (to the right): E = {=4*E0} − {E0} = {A2:0} kN/C, to the left", "Bei r/2 ist das Feld der Ladung 4·E<sub>0</sub> = {=4*E0} kN/C (nach links), das Feld der Platten {E0} kN/C (nach rechts): E = {=4*E0} − {E0} = {A2:0} kN/C, nach links") },
            { unit: "cm", text: L3("q yükü +{=2*q} nC olsaydı sıfır noktası yükten kaç cm uzakta olurdu?", "If the charge were +{=2*q} nC, how far from it, in cm, would the zero-field point be?", "Wäre die Ladung +{=2*q} nC, wie weit von ihr, in cm, läge der feldfreie Punkt?"),
              partial: [{ points: 1, text: L3("r ∝ √q olduğunu söyler.", "States that r ∝ √q.", "Gibt an, dass r ∝ √q.") }],
              solution: L3("r ∝ √q: r' = r·√2 = {A1:1}·√2 = {A3:1} cm", "r ∝ √q: r' = r·√2 = {A1:1}·√2 = {A3:1} cm", "r ∝ √q: r' = r·√2 = {A1:1}·√2 = {A3:1} cm") },
            {}],
        },
        { // k4 ters: P'de alanın sıfır olması için L'ye konacak yük
          vars: { q1: { values: [2, 4, 8] }, r1: { values: [10, 20, 30] }, r2: { values: [15, 20, 40] },
            A1: "q1 * r2^2 / r1^2", A2: "90000 * q1 / r1^2", A3: "2 * 90000 * q1 / r1^2" },
          where: ["r1 != r2"],
          figure: (v, f) => tersFig(f, v),
          text: L3("+{q1} μC'luk K noktasal yükünden r<sub>1</sub> = {r1} cm uzaklıkta bir P noktası vardır. K ile P'yi birleştiren doğru üzerinde, P'nin öbür yanında ve P'den r<sub>2</sub> = {r2} cm uzaktaki L noktasına ikinci bir noktasal yük konacaktır. Buna göre aşağıdaki soruları cevaplayınız (k = 9·10⁹ N·m²/C²).",
            "Point P is r<sub>1</sub> = {r1} cm from point charge K of +{q1} μC. A second point charge is to be placed at L, on the line through K and P, on the other side of P and r<sub>2</sub> = {r2} cm from it. Answer the following questions (k = 9·10⁹ N·m²/C²).",
            "Der Punkt P liegt r<sub>1</sub> = {r1} cm von der Punktladung K (+{q1} μC) entfernt. Auf der Geraden durch K und P soll auf der anderen Seite von P im Abstand r<sub>2</sub> = {r2} cm von P, im Punkt L, eine zweite Punktladung angebracht werden. Beantworte die folgenden Fragen (k = 9·10⁹ N·m²/C²)."),
          parts: [
            { unit: "μC", decimals: 2, text: L3("P'de bileşke alanın sıfır olması için L'ye konacak yük kaç μC olmalıdır (işaretiyle düşününüz)?", "What charge, in μC, must be placed at L for the resultant field at P to be zero (think about its sign)?", "Welche Ladung, in μC, muss in L angebracht werden, damit das resultierende Feld in P null ist (denke an das Vorzeichen)?"),
              partial: [{ points: 1, text: L3("L'nin yükünün K ile aynı işaretli olması gerektiğini söyler.", "States that L's charge must have the same sign as K.", "Gibt an, dass L dasselbe Vorzeichen wie K haben muss.") }],
              solution: L3("P iki yükün arasında olduğundan L'nin yükü de pozitif olmalı. k·q<sub>K</sub> / r<sub>1</sub>² = k·q<sub>L</sub> / r<sub>2</sub>² → q<sub>L</sub> = {q1}·({r2} / {r1})² = +{A1:2} μC", "Since P is between the charges, L's charge must also be positive. k·q<sub>K</sub> / r<sub>1</sub>² = k·q<sub>L</sub> / r<sub>2</sub>² → q<sub>L</sub> = {q1}·({r2} / {r1})² = +{A1:2} μC", "Da P zwischen den Ladungen liegt, muss auch L positiv sein. k·q<sub>K</sub> / r<sub>1</sub>² = k·q<sub>L</sub> / r<sub>2</sub>² → q<sub>L</sub> = {q1}·({r2} / {r1})² = +{A1:2} μC") },
            { solution: L3("E<sub>K</sub> = k·q<sub>K</sub> / r<sub>1</sub>² = 9·10⁹·{q1}·10⁻⁶ / {=r1/100:2}² = {A2:1} kN/C", "E<sub>K</sub> = k·q<sub>K</sub> / r<sub>1</sub>² = 9·10⁹·{q1}·10⁻⁶ / {=r1/100:2}² = {A2:1} kN/C", "E<sub>K</sub> = k·q<sub>K</sub> / r<sub>1</sub>² = 9·10⁹·{q1}·10⁻⁶ / {=r1/100:2}² = {A2:1} kN/C"),
              text: L3("K yükünün P noktasında oluşturduğu elektrik alanın büyüklüğü kaç kN/C'dur?", "What is the magnitude of the electric field of charge K at point P, in kN/C?", "Wie groß ist das elektrische Feld der Ladung K im Punkt P, in kN/C?") },
            { text: L3("L'ye yanlışlıkla aynı büyüklükte ama zıt işaretli yük konursa P'deki bileşke alan kaç kN/C olur?", "If by mistake a charge of the same size but opposite sign is placed at L, what is the resultant field at P, in kN/C?", "Wird in L versehentlich eine gleich große Ladung mit entgegengesetztem Vorzeichen angebracht, wie groß ist dann das resultierende Feld in P, in kN/C?"),
              partial: [{ points: 1, text: L3("Alanların bu kez aynı yönlü olduğunu söyler.", "States that the fields now point the same way.", "Gibt an, dass die Felder jetzt gleichgerichtet sind.") }],
              solution: L3("L'nin alanının büyüklüğü yine E<sub>K</sub>'ye eşittir ama yönü K'nin alanıyla aynıdır (L'ye doğru): E = 2·{A2:1} = {A3:1} kN/C", "L's field still has the size of E<sub>K</sub> but now points the same way as K's field (towards L): E = 2·{A2:1} = {A3:1} kN/C", "Das Feld von L ist weiterhin so groß wie E<sub>K</sub>, zeigt aber jetzt in dieselbe Richtung wie das Feld von K (zu L hin): E = 2·{A2:1} = {A3:1} kN/C") },
            {}],
        },
        { // k5 açık havadaki düşey alan + yerden yalıtılmış yüklü küre (ters soru: yük)
          vars: { E: { values: [100, 120, 150] }, h: { values: [20, 30, 40] },
            A1: "E * h^2 / 90000", A2: "0.75 * E", A3: "2 * E" },
          figure: (v, f) => havaFig(f, v),
          text: L3("Açık havada yerin yakınında düşey ve aşağı yönlü, büyüklüğü E = {E} N/C olan bir elektrik alanı vardır. Yalıtkan bir ayağın üstündeki küçük bir küre pozitif yükleniyor. Kürenin h = {h} cm üstündeki P noktasında bileşke elektrik alanın sıfır olduğu ölçülüyor. Buna göre aşağıdaki soruları cevaplayınız (k = 9·10⁹ N·m²/C²).",
            "In fair weather there is a downward vertical electric field of magnitude E = {E} N/C near the ground. A small sphere on an insulating stand is charged positively. The resultant electric field is measured to be zero at point P, h = {h} cm above the sphere. Answer the following questions (k = 9·10⁹ N·m²/C²).",
            "Bei schönem Wetter herrscht in Bodennähe ein senkrecht nach unten gerichtetes elektrisches Feld E = {E} N/C. Eine kleine Kugel auf einem isolierenden Ständer wird positiv geladen. Im Punkt P, h = {h} cm über der Kugel, wird ein resultierendes Feld von null gemessen. Beantworte die folgenden Fragen (k = 9·10⁹ N·m²/C²)."),
          parts: [
            { unit: "nC", decimals: 2, text: L3("Kürenin yükü kaç nC'dur?", "What is the charge of the sphere, in nC?", "Wie groß ist die Ladung der Kugel, in nC?"),
              partial: [{ points: 1, text: L3("P'de kürenin alanının yukarı yönlü ve E'ye eşit olduğunu söyler.", "States that at P the sphere's field points up and equals E.", "Gibt an, dass das Feld der Kugel in P nach oben zeigt und gleich E ist.") }],
              solution: L3("Kürenin alanı üstünde yukarı doğrudur: k·q / h² = E → q = {E}·{=h/100:2}² / 9·10⁹ = {A1:2} nC", "Above the sphere its field points up: k·q / h² = E → q = {E}·{=h/100:2}² / 9·10⁹ = {A1:2} nC", "Über der Kugel zeigt ihr Feld nach oben: k·q / h² = E → q = {E}·{=h/100:2}² / 9·10⁹ = {A1:2} nC") },
            { unit: "N/C", decimals: 0, text: L3("Kürenin {=2*h} cm üstündeki noktada bileşke elektrik alan kaç N/C'dur?", "What is the resultant electric field at the point {=2*h} cm above the sphere, in N/C?", "Wie groß ist das resultierende elektrische Feld im Punkt {=2*h} cm über der Kugel, in N/C?"),
              partial: [{ points: 1, text: L3("Uzaklık iki katına çıkınca kürenin alanının dörtte birine indiğini söyler.", "States that the sphere's field drops to a quarter at twice the distance.", "Gibt an, dass das Feld der Kugel bei doppeltem Abstand auf ein Viertel sinkt.") }],
              solution: L3("Kürenin alanı E/4 = {=E/4} N/C (yukarı), yerin alanı {E} N/C (aşağı): E<sub>net</sub> = {E} − {=E/4} = {A2:0} N/C, aşağı doğru", "The sphere's field is E/4 = {=E/4} N/C (up), the ground field {E} N/C (down): E<sub>net</sub> = {E} − {=E/4} = {A2:0} N/C, downwards", "Das Feld der Kugel ist E/4 = {=E/4} N/C (nach oben), das Bodenfeld {E} N/C (nach unten): E<sub>ges</sub> = {E} − {=E/4} = {A2:0} N/C, nach unten") },
            { unit: "N/C", decimals: 0, text: L3("Kürenin {h} cm altındaki (ayağın yanındaki) noktada bileşke elektrik alan kaç N/C'dur?", "What is the resultant electric field at the point {h} cm below the sphere (beside the stand), in N/C?", "Wie groß ist das resultierende elektrische Feld im Punkt {h} cm unter der Kugel (neben dem Ständer), in N/C?"),
              partial: [{ points: 1, text: L3("Kürenin altında alanının aşağı yönlü olduğunu söyler.", "States that below the sphere its field points down.", "Gibt an, dass das Feld der Kugel unter ihr nach unten zeigt.") }],
              solution: L3("Kürenin alanı altında aşağı doğrudur ve büyüklüğü yine E'dir: E<sub>net</sub> = {E} + {E} = {A3:0} N/C", "Below the sphere its field points down and again has magnitude E: E<sub>net</sub> = {E} + {E} = {A3:0} N/C", "Unter der Kugel zeigt ihr Feld nach unten und ist wieder gleich E: E<sub>ges</sub> = {E} + {E} = {A3:0} N/C") },
            {}],
        },
      ],
    });
  }
  // << yazili-elektrikalan-sifir-alan-noktasi
})();
