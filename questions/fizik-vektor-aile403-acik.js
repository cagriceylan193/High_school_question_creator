// FİZİK · vektörler (9. sınıf, açık uçlu) — #403: 10'un altındaki hücreyi tamamlama.
//   yazili-vektor-kareli-uc-kuvvet-bileske (FİZ.9.2.4): kareli zeminde üç kuvvetin bileşkesi, biri kaldırılınca bileşke
//   yazili-vektor-ayni-dogrultu-net-kuvvet (FİZ.9.2.3): aynı doğrultudaki kuvvetler, net kuvvet ve dengelemek için gereken kuvvet
//   yazili-vektor-dik-kuvvetler-bileske-aci (FİZ.9.2.4): dik iki kuvvetin bileşkesi, doğrultusu ve dengeleyici kuvvet
//   yazili-vektor-yol-yer-degistirme (FİZ.9.2.2): skaler yol ile vektörel yer değiştirme; ortalama sürat ve hız
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-aile403.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const D2R = Math.PI / 180;
  const r1 = (e) => `abs((${e}) * 10 - round((${e}) * 10)) < 0.000001`;

  // ======================= 1) kareli zeminde üç kuvvet =======================
  {
    const SET = { t: { min: 1, max: 5 }, ax: "pick(t, -1, 5, -4, -3, 0)", ay: "pick(t, 3, 0, -1, 5, -5)", bx: "pick(t, 5, -2, 1, -5, 4)", by: "pick(t, 0, -4, 5, 1, 2)",
      cx: "pick(t, 2, 3, -3, 5, 4)", cy: "pick(t, 5, -4, 4, -2, -3)", Rx: "ax + bx + cx", Ry: "ay + by + cy", Px: "ax + bx", Py: "ay + by" };
    const fig = (f, v, o) => {
      const xs = [0, v.ax, v.bx, v.cx], ys = [0, v.ay, v.by, v.cy], c = 20;
      const i0 = 1 - Math.min(...xs), j0 = 1 + Math.max(...ys), cols = Math.max(...xs) - Math.min(...xs) + 2, rows = Math.max(...ys) - Math.min(...ys) + 2, x = 20;
      const s = f.svg(340, rows * c + 40), X0 = x + i0 * c, Y0 = 10 + j0 * c;
      s.add(f.vektorIzgara({ x, y: 10, cols, rows, c, vektorler: [["F₁", i0, j0, v.ax, v.ay], ["F₂", i0, j0, v.bx, v.by], ["F₃", i0, j0, v.cx, v.cy]], olcek: "1 " + FC(f, "kare", "square", "Kästchen") + " = " + f.$("s") + " N" }));
      s.add(o.cisim(X0, Y0));
      o.not.forEach((t, i) => s.add(f.text(x + cols * c + 16, 24 + 20 * i, t, { a: "start", size: 12, halo: true })));
      return s;
    };
    QB.add({
      id: "yazili-vektor-kareli-uc-kuvvet-bileske", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "vektor-uc-kuvvet-yazili", type: "yazili", outcome: "FİZ.9.2.4",
      parts: [
        { kind: "number", points: 3, unit: U("N"), answer: "R", decimals: 0,
          partial: [{ points: 1, text: L3("Her kuvveti kareden x ve y bileşenlerine ayırır.", "Resolves each force into x and y components from the grid.", "Zerlegt jede Kraft am Raster in x- und y-Komponenten.") }, { points: 1, text: L3("Bileşenleri işaretleriyle toplar.", "Adds the components with their signs.", "Addiert die Komponenten mit Vorzeichen.") }],
          text: L3("Üç kuvvetin bileşkesinin büyüklüğü kaç N'dur?", "What is the magnitude of the resultant of the three forces, in N?", "Wie groß ist die Resultierende der drei Kräfte, in N?"),
          solution: L3("R_x = {ax} + ({bx}) + ({cx}) = {Rx} kare, R_y = {ay} + ({by}) + ({cy}) = {Ry} kare. R = √({Rx}² + {Ry}²) = {=sqrt(Rx*Rx+Ry*Ry):0} kare = {R} N.",
            "R_x = {ax} + ({bx}) + ({cx}) = {Rx} squares, R_y = {ay} + ({by}) + ({cy}) = {Ry} squares. R = √({Rx}² + {Ry}²) = {=sqrt(Rx*Rx+Ry*Ry):0} squares = {R} N.",
            "R_x = {ax} + ({bx}) + ({cx}) = {Rx} Kästchen, R_y = {ay} + ({by}) + ({cy}) = {Ry} Kästchen. R = √({Rx}² + {Ry}²) = {=sqrt(Rx*Rx+Ry*Ry):0} Kästchen = {R} N.") },
        { kind: "number", points: 2, unit: U("N"), answer: "P", decimals: 0,
          text: L3("F₃ kaldırılırsa kalan iki kuvvetin bileşkesi kaç N olur?", "If F₃ is removed, what is the resultant of the remaining two forces, in N?", "Wie groß ist die Resultierende der übrigen zwei Kräfte, wenn F₃ entfernt wird, in N?"),
          solution: L3("F₁ + F₂: ({Px}, {Py}) kare → √({Px}² + {Py}²) = {=sqrt(Px*Px+Py*Py):0} kare = {P} N.", "F₁ + F₂: ({Px}, {Py}) squares → √({Px}² + {Py}²) = {=sqrt(Px*Px+Py*Py):0} squares = {P} N.", "F₁ + F₂: ({Px}, {Py}) Kästchen → √({Px}² + {Py}²) = {=sqrt(Px*Px+Py*Py):0} Kästchen = {P} N.") },
        { kind: "text", points: 2,
          text: L3("Bir kuvvetin kaldırılması bileşkeyi neden büyütebilir? Bu durumu kuvvetlerin bileşenleriyle açıklayınız.", "Why can removing a force make the resultant larger? Explain with the components of the forces.", "Warum kann das Entfernen einer Kraft die Resultierende vergrößern? Erklären Sie mit den Komponenten."),
          model: L3("Bileşke, bileşenlerin işaretleriyle toplanmasıyla bulunur. Kaldırılan kuvvetin bileşenleri ötekilerin bileşenleriyle zıt işaretliyse onları azaltıyordu; kaldırılınca bu azaltma ortadan kalkar ve bileşke büyüyebilir. Aynı işaretliyse bileşke küçülür.",
            "The resultant comes from adding the components with their signs. If the removed force had components opposite to the others, it was reducing them; once removed, that reduction is gone and the resultant can grow. If its components had the same signs, the resultant shrinks.",
            "Die Resultierende entsteht durch vorzeichenrichtige Addition der Komponenten. Hatte die entfernte Kraft entgegengesetzte Komponenten, verringerte sie die Summe; ohne sie entfällt diese Verringerung und die Resultierende kann wachsen. Bei gleichem Vorzeichen wird sie kleiner."),
          rubric: [{ points: 1, text: L3("Bileşenlerin işaretleriyle toplandığını belirtir.", "States that components add with their signs.", "Gibt an, dass Komponenten mit Vorzeichen addiert werden.") },
            { points: 1, text: L3("Zıt yönlü bileşenin bileşkeyi azalttığını açıklar.", "Explains that an opposite component reduces the resultant.", "Erklärt, dass eine entgegengesetzte Komponente die Resultierende verkleinert.") }] },
      ],
      scenarios: [
        { // k1 masadaki halka, üç ip
          vars: { ...SET, t: { values: [1, 2] }, s: { values: [2, 5, 10] }, R: "s * sqrt(Rx * Rx + Ry * Ry)", P: "s * sqrt(Px * Px + Py * Py)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.circle(x, y, 6, "obj"), not: [FC(f, "kuşbakışı", "top view", "Draufsicht"), FC(f, "masadaki halka", "ring on table", "Ring auf Tisch")] }),
          text: X((w) => w("Yatay bir masadaki halkaya bağlı üç iple F₁, F₂ ve F₃ yatay kuvvetleri uygulanıyor. Kuvvetler şekildeki kareli zeminde kuşbakışı çizilmiştir (1 kare = {s} N).",
            "Three strings tied to a ring on a horizontal table apply the horizontal forces F₁, F₂ and F₃. The forces are drawn from above on the grid (1 square = {s} N).",
            "Drei an einem Ring auf einem waagerechten Tisch befestigte Fäden üben die waagerechten Kräfte F₁, F₂ und F₃ aus. Die Kräfte sind von oben im Raster gezeichnet (1 Kästchen = {s} N).")),
        },
        { // k2 gölette sandal, üç çocuk iple çekiyor
          vars: { ...SET, t: { values: [3] }, s: { values: [10, 20] }, R: "s * sqrt(Rx * Rx + Ry * Ry)", P: "s * sqrt(Px * Px + Py * Py)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.path(`M${x - 12} ${y - 5} Q${x} ${y - 11} ${x + 12} ${y - 5} L${x + 8} ${y + 6} L${x - 8} ${y + 6} Z`, "obj"), not: [FC(f, "kuşbakışı", "top view", "Draufsicht"), FC(f, "gölette sandal", "boat on a pond", "Boot auf Teich")] }),
          text: X((w) => w("Bir gölette durgun suda bekleyen sandala bağlı üç ipi, kıyıdaki üç çocuk yatay olarak çekiyor. Çocukların uyguladığı F₁, F₂ ve F₃ kuvvetleri şekilde kuşbakışı kareli zeminde çizilmiştir (1 kare = {s} N).",
            "Three children on the bank pull horizontally on three ropes tied to a boat resting on a pond. Their forces F₁, F₂ and F₃ are drawn from above on the grid (1 square = {s} N).",
            "Drei Kinder am Ufer ziehen waagerecht an drei Seilen, die an einem Boot auf einem Teich befestigt sind. Ihre Kräfte F₁, F₂ und F₃ sind von oben im Raster gezeichnet (1 Kästchen = {s} N).")),
        },
        { // k3 çadır direğinin tepesi: üç gergi ipinin yatay bileşenleri
          vars: { ...SET, t: { values: [5, 1] }, s: { values: [5, 10] }, R: "s * sqrt(Rx * Rx + Ry * Ry)", P: "s * sqrt(Px * Px + Py * Py)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.dot(x, y, 4), not: [FC(f, "kuşbakışı", "top view", "Draufsicht"), FC(f, "direk tepesi", "top of pole", "Mastspitze"), FC(f, "yatay bileşenler", "horizontal parts", "waagerechte Anteile")] }),
          text: X((w) => w("Bir çadır direğinin tepesine bağlı üç gergi ipinin direğe uyguladığı kuvvetlerin yatay bileşenleri F₁, F₂ ve F₃, şekilde yukarıdan bakılarak kareli zeminde çizilmiştir (1 kare = {s} N). (Yalnız yatay bileşenleri düşününüz.)",
            "The horizontal components F₁, F₂ and F₃ of the forces from three guy ropes tied to the top of a tent pole are drawn on the grid as seen from above (1 square = {s} N). (Consider only the horizontal components.)",
            "Die waagerechten Komponenten F₁, F₂ und F₃ der Kräfte dreier Abspannseile an der Spitze eines Zeltmasts sind, von oben gesehen, im Raster gezeichnet (1 Kästchen = {s} N). (Nur die waagerechten Komponenten betrachten.)")),
        },
        { // k4 buz pistinde kızak, üç köpek koşumu
          vars: { ...SET, t: { values: [2, 4] }, s: { values: [20, 25] }, R: "s * sqrt(Rx * Rx + Ry * Ry)", P: "s * sqrt(Px * Px + Py * Py)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.rect(x - 9, y - 6, 18, 12, "obj", 2), not: [FC(f, "kuşbakışı", "top view", "Draufsicht"), FC(f, "buzda kızak", "sled on ice", "Schlitten auf Eis")] }),
          text: X((w) => w("Donmuş bir gölde duran bir kızağa üç köpek koşulmuş; köpeklerin kızağa uyguladığı yatay F₁, F₂ ve F₃ kuvvetleri şekilde yukarıdan bakılarak kareli zeminde çizilmiştir (1 kare = {s} N). (Sürtünmeyi önemsemeyiniz.)",
            "Three dogs are harnessed to a sled standing on a frozen lake; the horizontal forces F₁, F₂ and F₃ they exert on the sled are drawn on the grid as seen from above (1 square = {s} N). (Ignore friction.)",
            "Drei Hunde sind vor einen Schlitten auf einem zugefrorenen See gespannt; ihre waagerechten Kräfte F₁, F₂ und F₃ sind, von oben gesehen, im Raster gezeichnet (1 Kästchen = {s} N). (Reibung vernachlässigen.)")),
        },
        { // k5 laboratuvarda üç dinamometre, halka cetvelli tablada
          vars: { ...SET, t: { values: [4] }, s: { values: [1, 2] }, R: "s * sqrt(Rx * Rx + Ry * Ry)", P: "s * sqrt(Px * Px + Py * Py)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.circle(x, y, 5, "obj") + f.circle(x, y, 2, "obj"), not: [FC(f, "kuvvet masası", "force table", "Kräftetisch"), FC(f, "üç dinamometre", "three balances", "drei Kraftmesser")] }),
          text: X((w) => w("Laboratuvardaki kuvvet masasında ortadaki halkaya üç dinamometre takılıyor. Dinamometrelerin uyguladığı F₁, F₂ ve F₃ kuvvetleri, masanın kareli yüzeyinde şekildeki gibidir (1 kare = {s} N). Halka bir pimle yerinde tutulmaktadır.",
            "On a lab force table, three spring balances are hooked to the central ring. The forces F₁, F₂ and F₃ they apply are as shown on the table's grid surface (1 square = {s} N). A pin holds the ring in place.",
            "Auf einem Kräftetisch im Labor sind drei Kraftmesser am mittleren Ring eingehängt. Ihre Kräfte F₁, F₂ und F₃ sind wie abgebildet auf der karierten Tischfläche (1 Kästchen = {s} N). Ein Stift hält den Ring fest.")),
        },
      ],
    });
  }

  // ======================= 2) aynı doğrultudaki kuvvetler =======================
  {
    const YON = [L3("Şekildeki (+) yönünde", "In the (+) direction of the figure", "In (+)-Richtung der Abbildung"), L3("Şekildeki (−) yönünde", "In the (−) direction of the figure", "In (−)-Richtung der Abbildung"), L3("Bileşke sıfırdır", "The resultant is zero", "Die Resultierende ist null")];
    // doğru üzerinde cisim + okları; art: + yöndeki kuvvet listesi, eks: − yöndeki; dikey: düşey doğru
    const fig = (f, v, o) => {
      const s = f.svg(340, o.dikey ? 220 : 170), cx = 170, cy = o.dikey ? 110 : 80, k = o.k;
      s.add(o.cisim(cx, cy));
      const ciz = (lst, sg) => lst.forEach((F, i) => {
        if (o.dikey) { const x = cx + (i - (lst.length - 1) / 2) * 30, y0 = cy + sg * -24, y1 = y0 - sg * F * k; s.add(f.arrow(x, y0, x, y1, "acc", 7), f.text(x + 6, sg > 0 ? y1 + 10 : y1 + 12, F + " N", { a: "start", size: 11, halo: true })); }
        else { const y = cy + (i - (lst.length - 1) / 2) * 18, x0 = cx + sg * 30, x1 = x0 + sg * F * k; s.add(f.arrow(x0, y, x1, y, "acc", 7), f.text(x1 + sg * 4, y, F + " N", { a: sg > 0 ? "start" : "end", size: 11, halo: true })); }
      });
      ciz(o.art, 1); ciz(o.eks, -1);
      if (o.dikey) s.add(f.arrow(20, 200, 20, 170, "ln", 6), f.text(28, 176, "+", { a: "start", cls: "mut" }));
      else s.add(f.arrow(20, 158, 50, 158, "ln", 6), f.text(56, 158, "+", { a: "start", cls: "mut" }));
      if (o.not) s.add(f.text(330, 14, o.not, { a: "end", cls: "mut", halo: true }));
      return s;
    };
    QB.add({
      id: "yazili-vektor-ayni-dogrultu-net-kuvvet", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "vektor-ayni-dogrultu-yazili", type: "yazili", outcome: "FİZ.9.2.3",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "abs(N)", decimals: 0,
          partial: [{ points: 1, text: L3("Bir yönü + seçip kuvvetleri işaretleriyle toplar.", "Chooses one direction as + and adds the forces with their signs.", "Wählt eine Richtung als + und addiert die Kräfte mit Vorzeichen.") }],
          text: L3("Cisme etki eden bileşke (net) kuvvetin büyüklüğü kaç N'dur?", "What is the magnitude of the net force on the body, in N?", "Wie groß ist die resultierende Kraft auf den Körper, in N?"),
          solution: L3("(+) yöndekiler: {Sp} N; (−) yöndekiler: {Sm} N. Net = {Sp} − {Sm} = {N} N; büyüklüğü {=abs(N)} N.", "Forces in (+): {Sp} N; in (−): {Sm} N. Net = {Sp} − {Sm} = {N} N; magnitude {=abs(N)} N.", "Kräfte in (+): {Sp} N; in (−): {Sm} N. Netto = {Sp} − {Sm} = {N} N; Betrag {=abs(N)} N.") },
        { kind: "select", points: 1, options: YON, answer: "yon",
          text: L3("Bileşke kuvvet hangi yöndedir?", "In which direction is the resultant?", "In welche Richtung zeigt die Resultierende?"),
          solution: L3("{if:yon == 1|Net kuvvet pozitif: (+) yönde.|Net kuvvet negatif: (−) yönde.}", "{if:yon == 1|The net force is positive: in the (+) direction.|The net force is negative: in the (−) direction.}", "{if:yon == 1|Die Nettokraft ist positiv: in (+)-Richtung.|Die Nettokraft ist negativ: in (−)-Richtung.}") },
        { kind: "number", points: 2, unit: U("N"), answer: "abs(N)", decimals: 0,
          text: L3("Cismin dengede kalması için aynı doğrultuda eklenmesi gereken kuvvetin büyüklüğü kaç N'dur? Yönünü de belirtiniz.", "What is the magnitude of the force that must be added along the same line to keep the body in balance, in N? State its direction too.", "Wie groß muss eine zusätzliche Kraft auf derselben Geraden sein, damit der Körper im Gleichgewicht ist, in N? Geben Sie auch die Richtung an."),
          solution: L3("Eklenen kuvvet net kuvveti sıfırlamalı: büyüklüğü {=abs(N)} N, yönü {if:yon == 1|(−)|(+)} yöndür.", "The added force must cancel the net force: {=abs(N)} N in the {if:yon == 1|(−)|(+)} direction.", "Die zusätzliche Kraft muss die Nettokraft aufheben: {=abs(N)} N in {if:yon == 1|(−)|(+)}-Richtung.") },
        { kind: "text", points: 2,
          text: L3("Aynı doğrultudaki kuvvetleri toplarken neden yönlerini işaretle göstermek gerekir? Açıklayınız.", "Why must directions be shown with signs when adding forces along one line? Explain.", "Warum muss man beim Addieren von Kräften auf einer Geraden die Richtung mit Vorzeichen angeben? Erklären Sie."),
          model: L3("Kuvvet vektörel bir büyüklüktür: büyüklüğü kadar yönü de etkisini belirler. Zıt yönlü kuvvetler birbirinin etkisini azaltır; işaret kullanınca aynı yöndekiler toplanır, zıt yöndekiler çıkarılır ve net kuvvetin hem büyüklüğü hem yönü bulunur.",
            "Force is a vector: its direction matters as much as its size. Opposite forces reduce each other's effect; with signs, forces in the same direction add, opposite ones subtract, and both the size and direction of the net force come out.",
            "Kraft ist ein Vektor: Ihre Richtung zählt ebenso wie ihr Betrag. Entgegengesetzte Kräfte schwächen sich; mit Vorzeichen addieren sich gleichgerichtete, entgegengesetzte werden abgezogen, und Betrag und Richtung der Nettokraft ergeben sich."),
          rubric: [{ points: 1, text: L3("Kuvvetin vektörel olduğunu belirtir.", "States that force is a vector.", "Gibt an, dass Kraft ein Vektor ist.") },
            { points: 1, text: L3("Zıt yönlülerin çıkarıldığını, aynı yönlülerin toplandığını açıklar.", "Explains that opposite forces subtract and same-direction forces add.", "Erklärt: entgegengesetzte werden subtrahiert, gleichgerichtete addiert.") }] },
      ],
      scenarios: [
        { // k1 halat çekme: solda iki, sağda iki kişi
          vars: { p1: { values: [300, 350, 400] }, p2: { values: [250, 300, 450] }, m1: { values: [280, 320, 380] }, m2: { values: [260, 340, 400] },
            Sp: "p1 + p2", Sm: "m1 + m2", N: "Sp - Sm", yon: "if(N > 0, 1, 2)" },
          where: ["abs(N) >= 20"],
          figure: (v, f) => fig(f, v, { k: 0.16, art: [v.p1, v.p2], eks: [v.m1, v.m2], cisim: (x, y) => f.line(x - 30, y, x + 30, y, "ln thick") + f.rect(x - 4, y - 10, 8, 20, "obj"), not: FC(f, "halat ortasındaki bez", "marker on the rope", "Markierung am Seil") }),
          text: X((w) => w("Halat çekme yarışında halatın ortasındaki bez işarete etki eden kuvvetler şekildedir: (+) yönde iki yarışmacı {p1} N ve {p2} N, (−) yönde iki yarışmacı {m1} N ve {m2} N'luk kuvvetle çekiyor. Halatın kütlesini önemsemeyiniz.",
            "In a tug of war, the forces on the marker at the middle of the rope are as shown: two players pull in the (+) direction with {p1} N and {p2} N, and two in the (−) direction with {m1} N and {m2} N. Ignore the rope's mass.",
            "Beim Tauziehen wirken auf die Markierung in der Seilmitte die abgebildeten Kräfte: Zwei Spieler ziehen in (+)-Richtung mit {p1} N und {p2} N, zwei in (−)-Richtung mit {m1} N und {m2} N. Die Masse des Seils vernachlässigen.")),
        },
        { // k2 dolap itme: iki kişi iter, sürtünme ve bir kişinin geri çekmesi
          vars: { p1: { values: [120, 150, 180] }, p2: { values: [90, 110, 140] }, m1: { values: [80, 100, 120] }, m2: { values: [60, 90, 150] },
            Sp: "p1 + p2", Sm: "m1 + m2", N: "Sp - Sm", yon: "if(N > 0, 1, 2)" },
          where: ["abs(N) >= 10"],
          figure: (v, f) => fig(f, v, { k: 0.4, art: [v.p1, v.p2], eks: [v.m1, v.m2], cisim: (x, y) => f.rect(x - 24, y - 36, 48, 72, "obj", 2) + f.ground(60, 280, y + 36), not: FC(f, "yandan görünüş", "side view", "Seitenansicht") }),
          text: X((w) => w("Bir dolap yatay zeminde (+) yönde iki kişi tarafından {p1} N ve {p2} N'luk kuvvetle itiliyor. Dolaba (−) yönde {m1} N'luk sürtünme kuvveti etki ediyor ve öbür taraftaki bir kişi de dolabı {m2} N'luk kuvvetle (−) yönde çekiyor.",
            "A cupboard on a level floor is pushed in the (+) direction by two people with {p1} N and {p2} N. A friction force of {m1} N acts on it in the (−) direction, and a person on the other side pulls it in the (−) direction with {m2} N.",
            "Ein Schrank auf waagerechtem Boden wird von zwei Personen mit {p1} N und {p2} N in (+)-Richtung geschoben. Eine Reibungskraft von {m1} N wirkt in (−)-Richtung, und eine Person auf der anderen Seite zieht ihn mit {m2} N in (−)-Richtung.")),
        },
        { // k3 tekne: iki motor ileri, akıntı ve rüzgâr geri
          vars: { p1: { values: [800, 1000, 1200] }, p2: { values: [600, 800] }, m1: { values: [700, 900, 1100] }, m2: { values: [500, 600, 900] },
            Sp: "p1 + p2", Sm: "m1 + m2", N: "Sp - Sm", yon: "if(N > 0, 1, 2)" },
          where: ["abs(N) >= 100"],
          figure: (v, f) => fig(f, v, { k: 0.05, art: [v.p1, v.p2], eks: [v.m1, v.m2], cisim: (x, y) => f.path(`M${x - 28} ${y - 10} L${x + 20} ${y - 10} L${x + 30} ${y} L${x + 20} ${y + 10} L${x - 28} ${y + 10} Z`, "obj"), not: FC(f, "kuşbakışı, nehir", "top view, river", "Draufsicht, Fluss") }),
          text: X((w) => w("Bir nehirdeki teknenin iki motoru tekneyi (+) yönde {p1} N ve {p2} N'luk kuvvetle itiyor. Akıntı tekneye (−) yönde {m1} N, karşıdan esen rüzgâr da (−) yönde {m2} N'luk kuvvet uyguluyor.",
            "The two engines of a boat on a river push it in the (+) direction with {p1} N and {p2} N. The current exerts {m1} N on it in the (−) direction, and a headwind {m2} N in the (−) direction.",
            "Die zwei Motoren eines Boots auf einem Fluss schieben es mit {p1} N und {p2} N in (+)-Richtung. Die Strömung übt {m1} N in (−)-Richtung aus, der Gegenwind {m2} N in (−)-Richtung.")),
        },
        { // k4 vinç: yük düşey doğrultuda (ağırlık aşağı, halat yukarı, yönlendirme ipi aşağı)
          vars: { p1: { values: [2400, 2600, 3000] }, m1: { values: [2000, 2500, 2800] }, m2: { values: [150, 200, 300] },
            Sp: "p1", Sm: "m1 + m2", N: "Sp - Sm", yon: "if(N > 0, 1, 2)" },
          where: ["abs(N) >= 50"],
          figure: (v, f) => fig(f, v, { dikey: true, k: 0.025, art: [v.p1], eks: [v.m1, v.m2], cisim: (x, y) => f.rect(x - 22, y - 18, 44, 36, "obj", 2), not: FC(f, "yukarı (+)", "up (+)", "oben (+)") }),
          text: X((w) => w("Bir vinç, halatıyla bir beton bloğa yukarı (+) yönde {p1} N'luk kuvvet uyguluyor. Bloğun ağırlığı {m1} N'dur; bir işçi de bloğu yönlendirmek için alttaki iple {m2} N'luk kuvvetle aşağı (−) çekiyor.",
            "A crane's cable pulls up (+) on a concrete block with {p1} N. The block weighs {m1} N, and a worker pulls down (−) on a guide rope below it with {m2} N.",
            "Das Seil eines Krans zieht einen Betonblock mit {p1} N nach oben (+). Der Block wiegt {m1} N, und ein Arbeiter zieht unten an einem Führungsseil mit {m2} N nach unten (−).")),
        },
        { // k5 yay dinamometreleriyle yatay raydaki araba: (+) iki, (−) üç dinamometre
          vars: { p1: { values: [6, 8, 10] }, p2: { values: [5, 7, 9] }, m1: { values: [4, 6] }, m2: { values: [3, 5] }, m3: { values: [2, 3, 4] },
            Sp: "p1 + p2", Sm: "m1 + m2 + m3", N: "Sp - Sm", yon: "if(N > 0, 1, 2)" },
          where: ["abs(N) >= 1"],
          figure: (v, f) => fig(f, v, { k: 6, art: [v.p1, v.p2], eks: [v.m1, v.m2, v.m3], cisim: (x, y) => f.rect(x - 22, y - 16, 44, 32, "obj", 2), not: FC(f, "hava rayındaki araba", "cart on an air track", "Wagen auf Luftkissenbahn") }),
          text: X((w) => w("Sürtünmesiz bir hava rayındaki arabaya beş dinamometre bağlı: (+) yöndekiler {p1} N ve {p2} N, (−) yöndekiler {m1} N, {m2} N ve {m3} N gösteriyor.",
            "Five spring balances are attached to a cart on a frictionless air track: those in the (+) direction read {p1} N and {p2} N, those in the (−) direction read {m1} N, {m2} N and {m3} N.",
            "An einem Wagen auf einer reibungsfreien Luftkissenbahn hängen fünf Kraftmesser: in (+)-Richtung zeigen sie {p1} N und {p2} N, in (−)-Richtung {m1} N, {m2} N und {m3} N.")),
        },
      ],
    });
  }

  // ======================= 3) dik iki kuvvet: bileşke, doğrultusu, dengeleyici =======================
  {
    // dik iki kuvvet: F₁ yatay (+x), F₂ düşey (+y); ölçekli. ac: R'nin F₁ ile açısı
    const fig = (f, v, o) => {
      const s = f.svg(340, 200), ox = 80, oy = 160, k = Math.min(200 / v.F1, 130 / v.F2), x1 = ox + v.F1 * k, y2 = oy - v.F2 * k;
      s.add(f.arrow(ox, oy, x1, oy, "acc", 8), f.arrow(ox, oy, ox, y2, "acc", 8), f.dashed(x1, oy, x1, y2), f.dashed(ox, y2, x1, y2),
        f.text((ox + x1) / 2, o.f1Ust ? oy - 12 : oy + 16, "F₁ = " + f.$("F1") + " N", { halo: true }), f.text(ox - 6, (oy + y2) / 2, "F₂ = " + f.$("F2") + " N", { a: "end", halo: true }));
      s.add(o.cisim(ox, oy));
      if (o.not) s.add(f.text(330, 14, o.not, { a: "end", cls: "mut", halo: true }));
      return s;
    };
    const SET = { t: { min: 1, max: 4 }, u: "pick(t, 3, 4, 6, 8)", w: "pick(t, 4, 3, 8, 6)", ac: "pick(t, 53, 37, 53, 37)" };
    QB.add({
      id: "yazili-vektor-dik-kuvvetler-bileske-aci", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "vektor-dik-kuvvet-yazili", type: "yazili", outcome: "FİZ.9.2.4",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "R", decimals: 0,
          partial: [{ points: 1, text: L3("Dik kuvvetlerde bileşke için Pisagor bağıntısını yazar.", "Writes the Pythagorean relation for perpendicular forces.", "Stellt für senkrechte Kräfte den Satz des Pythagoras auf.") }],
          text: L3("F₁ ve F₂ kuvvetlerinin bileşkesinin büyüklüğü kaç N'dur?", "What is the magnitude of the resultant of F₁ and F₂, in N?", "Wie groß ist die Resultierende von F₁ und F₂, in N?"),
          solution: L3("Kuvvetler dik: R = √({F1}² + {F2}²) = {R} N.", "The forces are perpendicular: R = √({F1}² + {F2}²) = {R} N.", "Die Kräfte stehen senkrecht: R = √({F1}² + {F2}²) = {R} N.") },
        { kind: "number", points: 2, unit: U("°"), answer: "ac", decimals: 0,
          text: L3("Bileşke kuvvet F₁ ile kaç derecelik açı yapar? (sin 37° = 0,6; sin 53° = 0,8)", "What angle, in degrees, does the resultant make with F₁? (sin 37° = 0.6; sin 53° = 0.8)", "Welchen Winkel in Grad bildet die Resultierende mit F₁? (sin 37° = 0,6; sin 53° = 0,8)"),
          solution: L3("sin α = F₂ / R = {F2} / {R} = {=F2/R:1} → α = {ac}°.", "sin α = F₂ / R = {F2} / {R} = {=F2/R:1} → α = {ac}°.", "sin α = F₂ / R = {F2} / {R} = {=F2/R:1} → α = {ac}°.") },
        { kind: "text", points: 2,
          text: L3("Cismi dengede tutacak üçüncü kuvvetin büyüklüğünü ve yönünü açıklayınız.", "Describe the size and direction of a third force that would keep the body in balance.", "Beschreiben Sie Betrag und Richtung einer dritten Kraft, die den Körper im Gleichgewicht hält."),
          model: L3("Üçüncü kuvvet bileşkeyle aynı büyüklükte ({R} N) ve ona zıt yönde olmalıdır; yani F₁'in tersiyle {ac}° açı yapacak biçimde, F₁ ile F₂'nin arasındaki bölgenin tam karşısına yönelir. Böylece üç kuvvetin bileşkesi sıfır olur.",
            "The third force must be as large as the resultant ({R} N) and point opposite to it, i.e. at {ac}° to the reverse of F₁, into the region directly opposite the one between F₁ and F₂. Then the three forces add up to zero.",
            "Die dritte Kraft muss so groß wie die Resultierende ({R} N) sein und ihr entgegengesetzt zeigen, also unter {ac}° zur Gegenrichtung von F₁, in den Bereich gegenüber dem zwischen F₁ und F₂. Dann ist die Summe der drei Kräfte null."),
          rubric: [{ points: 1, text: L3("Büyüklüğün bileşkeye eşit olduğunu belirtir.", "States that its size equals the resultant.", "Gibt an, dass der Betrag der Resultierenden entspricht.") },
            { points: 1, text: L3("Yönün bileşkenin tersi olduğunu açıklar.", "Explains that it points opposite to the resultant.", "Erklärt, dass sie der Resultierenden entgegengesetzt ist.") }] },
      ],
      scenarios: [
        { // k1 iki römorkör dik açıyla
          vars: { ...SET, s: { values: [100, 200, 500] }, F1: "u * s", F2: "w * s", R: "sqrt(F1 * F1 + F2 * F2)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.path(`M${x - 44} ${y - 8} L${x - 6} ${y - 8} L${x} ${y} L${x - 6} ${y + 8} L${x - 44} ${y + 8} Z`, "obj"), not: FC(f, "kuşbakışı", "top view", "Draufsicht") }),
          text: X((w) => w("Limanda duran bir gemiye bağlı halatlarla iki römorkör, şekildeki gibi birbirine dik F₁ = {F1} N ve F₂ = {F2} N'luk yatay kuvvetler uyguluyor.",
            "Two tugboats pull on ropes tied to a ship in harbour with the horizontal forces F₁ = {F1} N and F₂ = {F2} N, perpendicular to each other as shown.",
            "Zwei Schlepper ziehen an Seilen, die an einem Schiff im Hafen befestigt sind, mit den waagerechten, zueinander senkrechten Kräften F₁ = {F1} N und F₂ = {F2} N.")),
        },
        { // k2 çamura saplanan araba, iki kişi dik doğrultularda çekiyor
          vars: { ...SET, s: { values: [20, 30, 50] }, F1: "u * s", F2: "w * s", R: "sqrt(F1 * F1 + F2 * F2)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.rect(x - 40, y - 12, 36, 24, "obj", 3), not: FC(f, "kuşbakışı, çamurdaki araba", "top view, car in mud", "Draufsicht, Auto im Schlamm") }),
          text: X((w) => w("Çamura saplanan bir arabayı kurtarmak için iki kişi iplerle yatay olarak, birbirine dik doğrultularda F₁ = {F1} N ve F₂ = {F2} N'luk kuvvetlerle çekiyor.",
            "To free a car stuck in mud, two people pull horizontally on ropes in perpendicular directions with F₁ = {F1} N and F₂ = {F2} N.",
            "Um ein im Schlamm festsitzendes Auto zu befreien, ziehen zwei Personen waagerecht an Seilen in zueinander senkrechten Richtungen mit F₁ = {F1} N und F₂ = {F2} N.")),
        },
        { // k3 bahçedeki genç ağaç, iki gergi ipiyle destekleniyor (yatay bileşenler)
          vars: { ...SET, s: { values: [10, 20] }, F1: "u * s", F2: "w * s", R: "sqrt(F1 * F1 + F2 * F2)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.circle(x, y, 7, "obj") + f.circle(x, y, 3, "dot"), not: FC(f, "yukarıdan: ağaç gövdesi", "from above: tree trunk", "von oben: Baumstamm") }),
          text: X((w) => w("Rüzgârdan korunmak için bir fidanın gövdesine bağlanan iki ip, gövdeye yatay düzlemde birbirine dik F₁ = {F1} N ve F₂ = {F2} N'luk kuvvetler uyguluyor (yukarıdan bakış).",
            "Two ropes tied to a sapling's trunk to protect it from the wind exert horizontal forces on it, F₁ = {F1} N and F₂ = {F2} N, perpendicular to each other (seen from above).",
            "Zwei an einem jungen Baum befestigte Seile schützen ihn vor dem Wind und üben waagerechte, zueinander senkrechte Kräfte F₁ = {F1} N und F₂ = {F2} N auf den Stamm aus (von oben gesehen).")),
        },
        { // k4 düşey düzlem: yatay çekiş ve yukarı kaldırış (sandığın düşey düzlemdeki iki kuvveti; ağırlık zeminle dengede)
          vars: { ...SET, s: { values: [10, 20] }, F1: "u * s", F2: "w * s", R: "sqrt(F1 * F1 + F2 * F2)" },
          figure: (v, f) => fig(f, v, { f1Ust: true, cisim: (x, y) => f.rect(x - 14, y - 14, 28, 28, "obj", 2) + f.ground(20, 320, y + 14), not: FC(f, "yandan görünüş", "side view", "Seitenansicht") }),
          text: X((w) => w("Yerdeki ağır bir sandığa bir kişi yatay F₁ = {F1} N, bir vinç halatı da düşey yukarı F₂ = {F2} N'luk kuvvet uyguluyor; sandık yerinden kıpırdamıyor. (Yalnız bu iki kuvvetin bileşkesini düşününüz.)",
            "A person pulls a heavy crate on the ground horizontally with F₁ = {F1} N, and a crane cable pulls it vertically up with F₂ = {F2} N; the crate does not move. (Consider only the resultant of these two forces.)",
            "Eine Person zieht eine schwere Kiste am Boden waagerecht mit F₁ = {F1} N, ein Kranseil zieht sie senkrecht nach oben mit F₂ = {F2} N; die Kiste bewegt sich nicht. (Nur die Resultierende dieser beiden Kräfte betrachten.)")),
        },
        { // k5 laboratuvar: halkaya dik iki dinamometre
          vars: { ...SET, s: { values: [1, 2, 3] }, F1: "u * s", F2: "w * s", R: "sqrt(F1 * F1 + F2 * F2)" },
          figure: (v, f) => fig(f, v, { cisim: (x, y) => f.circle(x, y, 6, "obj"), not: FC(f, "kuşbakışı, kuvvet masası", "top view, force table", "Draufsicht, Kräftetisch") }),
          text: X((w) => w("Kuvvet masasındaki bir halkaya iki dinamometre dik açıyla takılmış; dinamometreler F₁ = {F1} N ve F₂ = {F2} N gösteriyor.",
            "Two spring balances are hooked to a ring on a force table at right angles; they read F₁ = {F1} N and F₂ = {F2} N.",
            "Zwei Kraftmesser sind im rechten Winkel an einem Ring auf einem Kräftetisch eingehängt; sie zeigen F₁ = {F1} N und F₂ = {F2} N.")),
        },
      ],
    });
  }

  // ======================= 4) yol (skaler) ve yer değiştirme (vektörel) =======================
  {
    QB.add({
      id: "yazili-vektor-yol-yer-degistirme", subject: "fizik", topic: "vektor", grade: 9, level: 3,
      aile: "vektor-yol-yazili", type: "yazili", outcome: "FİZ.9.2.2",
      parts: [
        { kind: "number", points: 1, unit: U("m"), answer: "yol", decimals: 0,
          text: L3("Alınan yol kaç m'dir?", "How long is the distance travelled, in m?", "Wie lang ist der zurückgelegte Weg, in m?"),
          solution: L3("Yol, hareket boyunca gidilen uzunlukların toplamıdır: {yol} m.", "The distance is the sum of the lengths travelled: {yol} m.", "Der Weg ist die Summe der zurückgelegten Strecken: {yol} m.") },
        { kind: "number", points: 2, unit: U("m"), answer: "yd", decimals: 0,
          partial: [{ points: 1, text: L3("Başlangıç ve bitiş noktalarını birleştiren doğru parçasını kullanır.", "Uses the straight segment from start to end.", "Verwendet die Strecke vom Start- zum Endpunkt.") }],
          text: L3("Yer değiştirmenin büyüklüğü kaç m'dir?", "What is the magnitude of the displacement, in m?", "Wie groß ist der Betrag der Verschiebung, in m?"),
          solution: L3("Yer değiştirme başlangıçtan bitişe çizilen vektördür: |Δx| = {yd} m.", "The displacement is the vector from start to finish: |Δx| = {yd} m.", "Die Verschiebung ist der Vektor vom Start zum Ziel: |Δx| = {yd} m.") },
        { kind: "number", points: 2, unit: U("m/s"), answer: "yd / t", decimals: 2,
          text: L3("Hareket {t} s sürdüğüne göre ortalama hızın büyüklüğü kaç m/s'dir?", "The motion lasts {t} s. What is the magnitude of the average velocity, in m/s?", "Die Bewegung dauert {t} s. Wie groß ist der Betrag der Durchschnittsgeschwindigkeit, in m/s?"),
          solution: L3("Ortalama hız = yer değiştirme / süre = {yd} / {t} = {=yd/t:2} m/s. (Ortalama sürat ise {yol} / {t} = {=yol/t:2} m/s'dir.)", "Average velocity = displacement / time = {yd} / {t} = {=yd/t:2} m/s. (The average speed is {yol} / {t} = {=yol/t:2} m/s.)", "Durchschnittsgeschwindigkeit = Verschiebung / Zeit = {yd} / {t} = {=yd/t:2} m/s. (Die Durchschnittsschnelligkeit ist {yol} / {t} = {=yol/t:2} m/s.)") },
        { kind: "text", points: 2,
          text: L3("Bu harekette yol ile yer değiştirmenin neden farklı çıktığını skaler ve vektörel büyüklük kavramlarıyla açıklayınız.", "Explain, using scalar and vector quantities, why the distance and the displacement differ in this motion.", "Erklären Sie mit den Begriffen Skalar und Vektor, warum Weg und Verschiebung hier verschieden sind."),
          model: L3("Yol skalerdir: yalnız gidilen uzunlukları toplar, yön içermez. Yer değiştirme vektördür: yalnız başlangıç ve bitiş noktalarına bağlıdır ve yönü vardır. Hareket düz bir çizgide tek yönde olmadığından yol, yer değiştirmenin büyüklüğünden büyüktür.",
            "Distance is a scalar: it just adds up lengths, with no direction. Displacement is a vector: it depends only on the start and end points and has a direction. As the motion is not along one straight line in one direction, the distance is larger than the size of the displacement.",
            "Der Weg ist ein Skalar: Er summiert nur Längen, ohne Richtung. Die Verschiebung ist ein Vektor: Sie hängt nur von Start- und Endpunkt ab und hat eine Richtung. Da die Bewegung nicht geradlinig in eine Richtung verläuft, ist der Weg größer als der Betrag der Verschiebung."),
          rubric: [{ points: 1, text: L3("Yolun skaler, yer değiştirmenin vektörel olduğunu belirtir.", "States that distance is scalar and displacement is a vector.", "Gibt an: Weg skalar, Verschiebung vektoriell.") },
            { points: 1, text: L3("Yer değiştirmenin yalnız ilk ve son konuma bağlı olduğunu açıklar.", "Explains that displacement depends only on the initial and final positions.", "Erklärt, dass die Verschiebung nur von Anfangs- und Endlage abhängt.") }] },
      ],
      scenarios: [
        { // k1 dikdörtgen parkın iki kenarı boyunca koşu
          vars: { t0: { min: 1, max: 3 }, a: "pick(t0, 60, 120, 90)", b: "pick(t0, 80, 160, 120)", yol: "a + b", yd: "sqrt(a * a + b * b)", t: { values: [50, 60, 80, 100] } },
          where: [r1("yd / t * 10")],
          figure: (v, f) => {
            const s = f.svg(340, 190), k = Math.min(240 / v.b, 130 / v.a), x0 = 50, y0 = 160, x1 = x0 + v.b * k, y1 = y0 - v.a * k;
            s.add(f.rect(x0, y1, v.b * k, v.a * k, "liq3"), f.arrow(x0, y0, x1, y0, "acc", 8), f.arrow(x1, y0, x1, y1, "acc", 8), f.dashed(x0, y0, x1, y1),
              f.text(x0 - 6, y0 + 4, "A", { a: "end", cls: "b" }), f.text(x1 + 6, y1 - 4, "B", { a: "start", cls: "b" }),
              f.text((x0 + x1) / 2, y0 + 16, f.$("b") + " m", { halo: true }), f.text(x1 + 8, (y0 + y1) / 2, f.$("a") + " m", { a: "start", halo: true }), f.text((x0 + x1) / 2, (y0 + y1) / 2, FC(f, "park", "park", "Park"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir koşucu dikdörtgen biçimli bir parkın A köşesinden başlayıp önce {b} m'lik kenar, sonra {a} m'lik kenar boyunca koşarak karşı köşe olan B'ye varıyor.",
            "A runner starts at corner A of a rectangular park, runs first along the {b} m side and then along the {a} m side, and reaches the opposite corner B.",
            "Eine Läuferin startet an Ecke A eines rechteckigen Parks, läuft zuerst die {b} m lange Seite und dann die {a} m lange Seite entlang und erreicht die gegenüberliegende Ecke B.")),
        },
        { // k2 dairesel pistte yarım tur (π = 3)
          vars: { r: { values: [30, 40, 50, 60] }, yol: "3 * r", yd: "2 * r", t: { values: [30, 40, 50] } },
          where: [r1("yd / t * 10")],
          figure: (v, f) => {
            const s = f.svg(340, 196), cx = 160, cy = 110, R = 66;
            s.add(f.circle(cx, cy, R, "ln"), f.dot(cx, cy, 2.5), f.line(cx, cy, cx + R, cy, "thin"), f.text(cx + R / 2, cy - 8, "r = " + f.$("r") + " m", { halo: true }),
              f.dot(cx - R, cy, 4), f.dot(cx + R, cy, 4), f.text(cx - R - 18, cy + 10, "A", { a: "end", cls: "b" }), f.text(cx + R + 18, cy + 10, "B", { a: "start", cls: "b" }),
              f.polyline(Array.from({ length: 25 }, (_, i) => [cx - (R + 10) * Math.cos(Math.PI * i / 24), cy - (R + 10) * Math.sin(Math.PI * i / 24)]), "acc"), f.arrow(cx + R + 10, cy - 14, cx + R + 10, cy - 2, "acc", 7), f.dashed(cx - R, cy, cx - 4, cy),
              f.text(cx, cy - R - 20, FC(f, "üst yarı çember", "upper half", "obere Hälfte"), { cls: "mut", halo: true }),
              f.text(330, 180, "π = 3", { a: "end", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir bisikletli, yarıçapı {r} m olan dairesel bir pistin A noktasından başlayıp pistin üst yarısı boyunca ilerleyerek tam karşıdaki B noktasına varıyor. (π = 3 alınız.)",
            "A cyclist starts at point A of a circular track of radius {r} m, rides along the upper half of the track and reaches point B directly opposite. (Take π = 3.)",
            "Ein Radfahrer startet an Punkt A einer kreisförmigen Bahn mit dem Radius {r} m, fährt die obere Hälfte entlang und erreicht den gegenüberliegenden Punkt B. (π = 3)")),
        },
        { // k3 merdiven: yükseklik ve yatay uzunluk
          vars: { t0: { min: 1, max: 3 }, h: "pick(t0, 9, 12, 15)", d: "pick(t0, 12, 16, 20)", yol: "h + d", yd: "sqrt(h * h + d * d)", t: { values: [20, 25, 30, 40] } },
          where: [r1("yd / t * 10")],
          figure: (v, f) => {
            const s = f.svg(340, 190), k = Math.min(220 / v.d, 140 / v.h), x0 = 60, y0 = 170, n = 6, sx = v.d * k / n, sy = v.h * k / n, pts = [[x0, y0]];
            for (let i = 0; i < n; i++) { pts.push([x0 + i * sx, y0 - (i + 1) * sy], [x0 + (i + 1) * sx, y0 - (i + 1) * sy]); }
            s.add(f.polyline(pts, "ln"), f.dashed(x0, y0, x0 + v.d * k, y0 - v.h * k), f.dimH(x0, x0 + v.d * k, y0 + 12, FC(f, "yatay ", "horizontal ", "waagerecht ") + f.$("d") + " m", true, true),
              f.dimV(x0 + v.d * k + 14, y0 - v.h * k, y0, FC(f, "düşey ", "vertical ", "senkrecht ") + f.$("h") + " m", false, true), f.text(x0 - 6, y0, "A", { a: "end", cls: "b" }), f.text(x0 + v.d * k, y0 - v.h * k - 12, "B", { cls: "b" }));
            return s;
          },
          text: X((w) => w("Bir öğrenci, şekildeki merdivenin A ucundan B ucuna basamaklar üzerinden çıkıyor. Basamakların düşey yüksekliklerinin toplamı {h} m, yatay genişliklerinin toplamı {d} m'dir. (Yol, basamakların düşey ve yatay kısımlarının toplamı olarak alınacaktır.)",
            "A student climbs the stairs in the figure from end A to end B. The rises of the steps add up to {h} m and their treads to {d} m. (Take the distance as the sum of the vertical and horizontal parts of the steps.)",
            "Ein Schüler steigt die abgebildete Treppe von A nach B hinauf. Die Stufenhöhen ergeben zusammen {h} m, die Stufentiefen {d} m. (Der Weg ist die Summe der senkrechten und waagerechten Stufenteile.)")),
        },
        { // k4 sokaklarda otobüs güzergâhı: doğu, kuzey, doğu
          vars: { t0: { min: 1, max: 3 }, x1: "pick(t0, 200, 300, 500)", y: "pick(t0, 600, 1200, 900)", x2: "pick(t0, 600, 600, 700)", yol: "x1 + y + x2", yd: "sqrt((x1 + x2) * (x1 + x2) + y * y)", t: { values: [120, 150, 200, 250] } },
          where: [r1("yd / t * 10")],
          figure: (v, f) => {
            const s = f.svg(340, 190), W = v.x1 + v.x2, k = Math.min(240 / W, 140 / v.y), x0 = 50, y0 = 165, p1 = [x0 + v.x1 * k, y0], p2 = [p1[0], y0 - v.y * k], p3 = [p2[0] + v.x2 * k, p2[1]];
            s.add(f.grid(30, 15, 14, 8, 20), f.arrow(x0, y0, p1[0], p1[1], "acc", 8), f.arrow(p1[0], p1[1], p2[0], p2[1], "acc", 8), f.arrow(p2[0], p2[1], p3[0], p3[1], "acc", 8), f.dashed(x0, y0, p3[0], p3[1]),
              f.text(x0 - 6, y0, FC(f, "D", "S", "S"), { a: "end", cls: "b", halo: true }), f.text(p3[0] + 4, p3[1] - 10, FC(f, "V", "E", "Z"), { a: "start", cls: "b", halo: true }),
              f.text((x0 + p1[0]) / 2, y0 + 14, f.$("x1") + " m", { halo: true }), f.text(p1[0] + 6, (p1[1] + p2[1]) / 2, f.$("y") + " m", { a: "start", halo: true }), f.text((p2[0] + p3[0]) / 2, p2[1] - 10, f.$("x2") + " m", { halo: true }),
              f.arrow(322, 180, 322, 160, "ln", 6), f.text(322, 152, FC(f, "K", "N", "N"), { cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir otobüs durak D'den kalkıp düz sokaklarda önce {x1} m doğuya, sonra {y} m kuzeye, sonra da {x2} m doğuya giderek varış durağı V'ye ulaşıyor.",
            "A bus leaves stop D and drives along straight streets: first {x1} m east, then {y} m north, then {x2} m east, reaching the destination stop E.",
            "Ein Bus fährt von Haltestelle S ab, auf geraden Straßen zuerst {x1} m nach Osten, dann {y} m nach Norden und dann {x2} m nach Osten, bis zur Zielhaltestelle Z.")),
        },
        { // k5 yüzme havuzu: 1,5 uzunluk (git-gel-git yarısı değil: üç uzunluk, sonunda karşı duvarda)
          vars: { L: { values: [25, 50] }, n: { values: [3, 5] }, yol: "n * L", yd: "L", t: { values: [100, 125, 200, 250] } },
          where: [r1("yd / t * 10")],
          figure: (v, f) => {
            const s = f.svg(340, 170), x0 = 40, x1 = 300, y = 60;
            s.add(f.rect(x0, 30, x1 - x0, 90, "liq"), f.line(x0, 30, x0, 120, "ln thick"), f.line(x1, 30, x1, 120, "ln thick"),
              f.text(x0 - 6, 40, "A", { a: "end", cls: "b" }), f.text(x1 + 6, 110, "B", { a: "start", cls: "b" }),
              f.dimH(x0, x1, 140, "L = " + f.$("L") + " m", true, true), f.text(170, 18, FC(f, "havuz boyu: ", "pool lengths: ", "Bahnlängen: ") + f.$("n"), { cls: "mut", halo: true }));
            for (let i = 0; i < v.n; i++) { const yy = 40 + (70 / (v.n - 1)) * i, d = i % 2 === 0; s.add(f.arrow(d ? x0 + 10 : x1 - 10, yy, d ? x1 - 10 : x0 + 10, yy, "acc", 7)); }
            return s;
          },
          text: X((w) => w("Bir yüzücü, {L} m uzunluğundaki havuzun A duvarından başlayıp havuzu {n} kez boydan boya yüzüyor ve karşı taraftaki B duvarında duruyor.",
            "A swimmer starts at wall A of a {L} m pool, swims its full length {n} times and stops at wall B on the opposite side.",
            "Eine Schwimmerin startet an Wand A eines {L} m langen Beckens, schwimmt {n}-mal die ganze Länge und hält an Wand B auf der gegenüberliegenden Seite an.")),
        },
      ],
    });
  }
})();
