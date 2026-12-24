// FİZİK · Vektörler — Maarif 2026, 9. sınıf:
//   1) aynı doğrultudaki üç vektörün bileşkesi, farkın yönü, toplamın yönü (kareli, statements, FİZ.9.2.3),
//   2) yazılı: kargo dronunun kareli haritadaki üç yer değiştirmesi, uç uca ekleme ve bileşenler (FİZ.9.2.4).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;
  const sgn = (x) => `(((${x}) > 0) - ((${x}) < 0))`;
  const NZ = { values: [-4, -3, -2, -1, 1, 2, 3, 4] };

  // ---------- 1) Aynı doğrultudaki vektörler (kareli, FİZ.9.2.3) ----------
  // Yanılgılı öğrenci yönü önemsemez: I'de büyüklükleri toplar, II'de K − L'nin yönünü |K| − |L|'nin
  // işaretinden çıkarır; III'te doğru karar verir.
  QB.add({
    id: "fiz9-vektor-ayni-dogrultu-kareli-yargi", subject: "fizik", topic: "vektor", grade: 9, level: 2,
    outcome: "FİZ.9.2.3", beceri: ["FBAB8"],
    vars: {
      k: NZ, l: NZ, m: NZ,
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      R: "abs(k + l + m)", Rw: "abs(k) + abs(l) + abs(m)",
      dKL: sgn("k - l"),
      c2: "if(s2, dKL, -dKL)",
      real3: "if((l + m) * k > 0, 1, 0)",
      c3: "if(s3, real3, 1 - real3)",
      dAbs: sgn("abs(k) - abs(l)"),
    },
    where: ["R != Rw", "k != l", "l + m != 0"],
    statements: [
      { text: T("K + L + M vektörünün büyüklüğü {if:s1|{R}|{Rw}} birimdir.",
        "The magnitude of the vector K + L + M is {if:s1|{R}|{Rw}} units.",
        "Der Betrag des Vektors K + L + M beträgt {if:s1|{R}|{Rw}} Einheiten."), truth: "s1" },
      { text: T("K − L vektörünün yönü {if:c2 > 0|+x yönüdür (sağa doğru)|−x yönüdür (sola doğru)}.",
        "The vector K − L points in the {if:c2 > 0|+x direction (to the right)|−x direction (to the left)}.",
        "Der Vektor K − L zeigt in {if:c2 > 0|+x-Richtung (nach rechts)|−x-Richtung (nach links)}."), truth: "s2" },
      { text: T("L + M vektörü, K vektörüyle {if:c3|aynı|zıt} yönlüdür.",
        "The vector L + M points in the {if:c3|same direction as|opposite direction to} the vector K.",
        "Der Vektor L + M ist {if:c3|gleich gerichtet wie|entgegengesetzt gerichtet zu} K."), truth: "s3" },
    ],
    lures: [["1 - s1", "c2 == dAbs", "s3"]],
    text: T(
      "Şekildeki kareli düzlemde, aynı doğrultuda (yatay) olan K, L ve M vektörleri verilmiştir. Karelerin kenar uzunluğu 1 birimdir. Buna göre,",
      "The vectors K, L and M drawn on the grid are all horizontal, that is, parallel to the same line. Each grid square has a side of 1 unit. Accordingly,",
      "Im Karoraster sind die Vektoren K, L und M gezeichnet; sie liegen alle in derselben (waagerechten) Richtung. Jedes Kästchen hat die Seitenlänge 1 Einheit.",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 166);
      const c = 18, gx = 30, gy = 12, cols = 16, rows = 7;
      s.add(f.grid(gx, gy, cols, rows, c));
      [["K", v.k, 1], ["L", v.l, 3], ["M", v.m, 5]].forEach(([n, L, r], i) => {
        const start = 8 + (i - 1) * 1 - Math.trunc(L / 2);
        const y = gy + (r + 0.5) * c, x1 = gx + start * c, x2 = x1 + L * c;
        s.add(f.arrow(x1, y, x2, y, "acc"), f.text(gx - 12, y, n, { cls: "b" }));
      });
      s.add(f.arrow(gx + 12 * c, gy + rows * c + 12, gx + 15 * c, gy + rows * c + 12), f.text(gx + 11.5 * c, gy + rows * c + 12, "+x", { a: "end", cls: "mut" }));
      return s;
    },
  });

  // ---------- 2) Yazılı: kargo dronu, kareli haritada üç yer değiştirme (FİZ.9.2.4) ----------
  const AX = (d, a) => [`pick(${d}, ${a}, 0, -${a}, 0)`, `pick(${d}, 0, ${a}, 0, -${a})`];
  const [d1x, d1y] = AX("u1", "a"), [d3x, d3y] = AX("u3", "b");
  QB.add({
    id: "yazili-vektor-dron-kareli-harita", subject: "fizik", topic: "vektor", grade: 9, level: 2,
    outcome: "FİZ.9.2.4", beceri: ["FBAB10"],
    vars: {
      u1: { min: 1, max: 4 }, a: { min: 2, max: 4 },
      w: { min: 1, max: 8 },
      u3: { min: 1, max: 4 }, b: { min: 1, max: 4 },
      x1: d1x, y1: d1y,
      x2: "pick(w, 3, 3, -3, -3, 4, 4, -4, -4)", y2: "pick(w, 4, -4, 4, -4, 3, -3, 3, -3)",
      x3: d3x, y3: d3y,
      Rx: "x1 + x2 + x3", Ry: "y1 + y2 + y3", R: "sqrt(Rx^2 + Ry^2)",
      yol: "a + 5 + b",
      px: "max(0, x1, x1 + x2, Rx) - min(0, x1, x1 + x2, Rx)",
      py: "max(0, y1, y1 + y2, Ry) - min(0, y1, y1 + y2, Ry)",
    },
    where: [isInt("R"), "R > 0", "Rx != 0", "Ry != 0", "R < yol", "px <= 11", "py <= 8", "u1 != u3 or a != b"],
    text: T(
      "Bir kargo dronu depodan (D) kalkıyor ve şekildeki kareli haritada gösterilen d<sub>1</sub>, d<sub>2</sub>, d<sub>3</sub> yer değiştirmelerini bu sırayla yaparak teslimat noktasına (T) ulaşıyor. Haritada her karenin kenarı 100 m'dir; yukarı yön kuzey, sağ yön doğudur. Dron her adımda düz bir çizgi boyunca uçuyor; yükseklik değişimi önemsenmeyecektir. Buna göre aşağıdaki soruları cevaplayınız.",
      "A delivery drone takes off from the depot (D) and reaches the delivery point (T) by making the displacements d<sub>1</sub>, d<sub>2</sub>, d<sub>3</sub> shown on the grid map, in this order. Each grid square on the map has a side of 100 m; up is north and right is east. In each step the drone flies along a straight line; changes in height are ignored. Answer the following questions.",
      "Eine Lieferdrohne startet am Lager (D) und erreicht den Lieferort (T), indem sie nacheinander die auf der Karokarte gezeigten Verschiebungen d<sub>1</sub>, d<sub>2</sub>, d<sub>3</sub> ausführt. Jedes Kästchen der Karte hat die Seitenlänge 100 m; oben ist Norden, rechts ist Osten. In jedem Schritt fliegt die Drohne geradlinig; Höhenänderungen werden vernachlässigt. Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const P = [[0, 0], [v.x1, v.y1], [v.x1 + v.x2, v.y1 + v.y2], [v.Rx, v.Ry]];
      const minx = Math.min(...P.map((p) => p[0])) - 1, maxx = Math.max(...P.map((p) => p[0])) + 1;
      const miny = Math.min(...P.map((p) => p[1])) - 1, maxy = Math.max(...P.map((p) => p[1])) + 1;
      const cols = maxx - minx, rows = maxy - miny;
      const c = Math.min(24, 260 / cols, 200 / rows);
      const W = Math.max(300, cols * c + (f.dimHalo ? 110 : 70)), H = rows * c + 40;
      const s = f.svg(Math.round(W), Math.round(H));
      const gx = 20, gy = 20;
      const X = (x) => gx + (x - minx) * c, Y = (y) => gy + (maxy - y) * c;
      s.add(f.grid(gx, gy, cols, rows, c));
      for (let i = 0; i < 3; i++) {
        const [ax, ay] = P[i], [bx, by] = P[i + 1];
        s.add(f.arrow(X(ax), Y(ay), X(bx), Y(by), "acc"));
        const mx = (X(ax) + X(bx)) / 2, my = (Y(ay) + Y(by)) / 2;
        const dx = X(bx) - X(ax), dy = Y(by) - Y(ay), L = Math.hypot(dx, dy) || 1;
        s.add(f.text(mx - (dy / L) * 11, my + (dx / L) * 11, "d_" + (i + 1), { cls: "b", size: 12 }));
      }
      s.add(f.dot(X(0), Y(0), 4), f.text(X(0) - 9, Y(0) - 9, "D", { cls: "b" }));
      s.add(f.dot(X(v.Rx), Y(v.Ry), 4), f.text(X(v.Rx) + 9, Y(v.Ry) - 9, "T", { cls: "b" }));
      const ex = gx + cols * c + 30;
      s.add(f.arrow(ex, gy + 40, ex, gy + 8), f.text(ex, gy, f.t({ tr: "K", en: "N", de: "N" }), { cls: "b", size: 11 }));
      s.add(f.dimHalo ? f.text(ex - 20, gy + 58, "1 □ = 100 m", { cls: "mut", size: 10, a: "start" }) : f.text(ex, gy + 58, "1 □ = 100 m", { cls: "mut", size: 10 }));
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, unit: "m", answer: "100 * Rx", decimals: 0,
        text: T("Dronun D'den T'ye bileşke yer değiştirmesinin doğu–batı bileşeni kaç metredir? (Doğu +, batı −)",
          "What is the east–west component of the drone's resultant displacement from D to T, in metres? (East +, west −)",
          "Wie groß ist die Ost-West-Komponente der resultierenden Verschiebung der Drohne von D nach T in Metern? (Osten +, Westen −)"),
        solution: T("Kareler sayılır: d<sub>1</sub> → {x1}, d<sub>2</sub> → {x2}, d<sub>3</sub> → {x3} kare. Uç uca eklemede bileşenler toplanır: {x1} + ({x2}) + ({x3}) = {Rx} kare = {=100*Rx} m.",
          "Counting squares: d<sub>1</sub> → {x1}, d<sub>2</sub> → {x2}, d<sub>3</sub> → {x3} squares. When the vectors are added tip to tail, the components add: {x1} + ({x2}) + ({x3}) = {Rx} squares = {=100*Rx} m.",
          "Kästchen zählen: d<sub>1</sub> → {x1}, d<sub>2</sub> → {x2}, d<sub>3</sub> → {x3} Kästchen. Beim Aneinanderhängen addieren sich die Komponenten: {x1} + ({x2}) + ({x3}) = {Rx} Kästchen = {=100*Rx} m."),
      },
      {
        kind: "number", points: 2, unit: "m", answer: "100 * Ry", decimals: 0,
        text: T("Bileşke yer değiştirmenin kuzey–güney bileşeni kaç metredir? (Kuzey +, güney −)",
          "What is the north–south component of the resultant displacement, in metres? (North +, south −)",
          "Wie groß ist die Nord-Süd-Komponente der resultierenden Verschiebung in Metern? (Norden +, Süden −)"),
        solution: T("d<sub>1</sub> → {y1}, d<sub>2</sub> → {y2}, d<sub>3</sub> → {y3} kare: {y1} + ({y2}) + ({y3}) = {Ry} kare = {=100*Ry} m.",
          "d<sub>1</sub> → {y1}, d<sub>2</sub> → {y2}, d<sub>3</sub> → {y3} squares: {y1} + ({y2}) + ({y3}) = {Ry} squares = {=100*Ry} m.",
          "d<sub>1</sub> → {y1}, d<sub>2</sub> → {y2}, d<sub>3</sub> → {y3} Kästchen: {y1} + ({y2}) + ({y3}) = {Ry} Kästchen = {=100*Ry} m."),
      },
      {
        kind: "number", points: 3, unit: "m", answer: "100 * R", decimals: 0,
        text: T("Dronun yer değiştirmesinin büyüklüğü kaç metredir?",
          "What is the magnitude of the drone's displacement, in metres?",
          "Wie groß ist der Betrag der Verschiebung der Drohne in Metern?"),
        partial: [{ points: 1, text: T("Bileşenleri dik kenar alarak Pisagor bağıntısını kurar.",
          "Sets up Pythagoras' theorem with the components as the legs.",
          "Stellt den Satz des Pythagoras mit den Komponenten als Katheten auf.") }],
        solution: T("Bileşenler birbirine diktir: |R| = √(({=100*Rx})² + ({=100*Ry})²) = {=100*R} m.",
          "The components are perpendicular: |R| = √(({=100*Rx})² + ({=100*Ry})²) = {=100*R} m.",
          "Die Komponenten stehen senkrecht aufeinander: |R| = √(({=100*Rx})² + ({=100*Ry})²) = {=100*R} m."),
      },
      {
        kind: "number", points: 2, unit: "m", answer: "100 * yol", decimals: 0,
        text: T("Dronun bu üç adımda aldığı toplam yol kaç metredir?",
          "What total distance does the drone travel in these three steps, in metres?",
          "Welchen Gesamtweg legt die Drohne in diesen drei Schritten in Metern zurück?"),
        solution: T("Her adımın uzunluğu: |d<sub>1</sub>| = {=100*a} m, |d<sub>2</sub>| = √(3² + 4²) · 100 = 500 m, |d<sub>3</sub>| = {=100*b} m. Toplam yol = {=100*yol} m.",
          "Length of each step: |d<sub>1</sub>| = {=100*a} m, |d<sub>2</sub>| = √(3² + 4²) · 100 = 500 m, |d<sub>3</sub>| = {=100*b} m. Total distance = {=100*yol} m.",
          "Länge jedes Schritts: |d<sub>1</sub>| = {=100*a} m, |d<sub>2</sub>| = √(3² + 4²) · 100 = 500 m, |d<sub>3</sub>| = {=100*b} m. Gesamtweg = {=100*yol} m."),
      },
      {
        kind: "select", points: 1,
        text: T("Dron aynı üç yer değiştirmeyi d<sub>3</sub>, d<sub>1</sub>, d<sub>2</sub> sırasıyla yapsaydı, bileşke yer değiştirmenin büyüklüğü nasıl olurdu?",
          "If the drone made the same three displacements in the order d<sub>3</sub>, d<sub>1</sub>, d<sub>2</sub>, how would the magnitude of the resultant displacement compare?",
          "Wie würde sich der Betrag der resultierenden Verschiebung ändern, wenn die Drohne dieselben drei Verschiebungen in der Reihenfolge d<sub>3</sub>, d<sub>1</sub>, d<sub>2</sub> ausführte?"),
        change: { before: "R", after: "sqrt((x3 + x1 + x2)^2 + (y3 + y1 + y2)^2)" },
        solution: T("Vektör toplamada sıra önemli değildir (değişme özelliği); bileşenlerin toplamı aynı kalır, bileşke yine {=100*R} m olur. Yalnız izlenen yol (rota) değişir.",
          "The order does not matter in vector addition (it is commutative); the sums of the components stay the same, so the resultant is again {=100*R} m. Only the route changes.",
          "Bei der Vektoraddition spielt die Reihenfolge keine Rolle (Kommutativgesetz); die Summen der Komponenten bleiben gleich, die Resultierende ist wieder {=100*R} m. Nur die Route ändert sich."),
      },
      {
        kind: "text", points: 3,
        text: T("Vektörleri uç uca ekleme yöntemini kullanarak bileşke yer değiştirmeyi nasıl bulduğunuzu anlatınız ve toplam yolun yer değiştirmenin büyüklüğünden neden büyük olduğunu açıklayınız.",
          "Describe how you found the resultant displacement using the tip-to-tail method, and explain why the total distance is greater than the magnitude of the displacement.",
          "Beschreibe, wie du die resultierende Verschiebung mit der Aneinanderhänge-Methode gefunden hast, und erkläre, warum der Gesamtweg größer ist als der Betrag der Verschiebung."),
        model: T("Her vektörün başlangıcı bir öncekinin ucuna konur (uç uca ekleme); bileşke, ilk vektörün başlangıcından (D) son vektörün ucuna (T) çizilen vektördür. Kareli haritada bileşenleri sayarak R = ({=100*Rx} m, {=100*Ry} m), |R| = {=100*R} m bulunur. Yol skalerdir ve her adımın uzunluğu yönden bağımsız toplanır ({=100*yol} m); yer değiştirme ise yalnız ilk ve son konuma bağlıdır. Adımlar aynı doğrultuda ve aynı yönde olmadığı için kırık çizgi, D ile T arasındaki doğru parçasından uzundur.",
          "Each vector is placed with its tail at the tip of the previous one (tip to tail); the resultant is the vector from the start of the first (D) to the tip of the last (T). Counting the components on the grid gives R = ({=100*Rx} m, {=100*Ry} m) and |R| = {=100*R} m. Distance is a scalar: the lengths of the steps add regardless of direction ({=100*yol} m), whereas displacement depends only on the first and last positions. Since the steps are not all in the same direction, the broken path is longer than the straight segment from D to T.",
          "Jeder Vektor wird mit seinem Anfang an die Spitze des vorigen gesetzt (Aneinanderhängen); die Resultierende reicht vom Anfang des ersten (D) zur Spitze des letzten (T). Durch Abzählen der Komponenten ergibt sich R = ({=100*Rx} m, {=100*Ry} m) und |R| = {=100*R} m. Der Weg ist skalar: Die Schrittlängen addieren sich unabhängig von der Richtung ({=100*yol} m); die Verschiebung hängt nur vom Anfangs- und Endort ab. Da die Schritte nicht alle in dieselbe Richtung zeigen, ist der Streckenzug länger als die gerade Strecke von D nach T."),
        rubric: [
          { points: 1, text: T("Uç uca ekleme yöntemini doğru tarif eder (bileşke: ilk başlangıçtan son uca).",
            "Describes the tip-to-tail method correctly (resultant: from the first tail to the last tip).",
            "Beschreibt die Aneinanderhänge-Methode richtig (Resultierende: vom ersten Anfang zur letzten Spitze).") },
          { points: 1, text: T("Yolun skaler, yer değiştirmenin vektörel olduğunu belirtir.",
            "States that distance is a scalar and displacement is a vector.",
            "Gibt an, dass der Weg skalar und die Verschiebung vektoriell ist.") },
          { points: 1, text: T("Adımların yönleri farklı olduğu için yolun daha büyük olduğunu gerekçelendirir.",
            "Justifies that the distance is greater because the steps point in different directions.",
            "Begründet, dass der Weg größer ist, weil die Schritte in verschiedene Richtungen zeigen.") },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz9-vektor-ayni-dogrultu-kareli-yargi": {
      tr: [
        "Sağ yönü + alalım. Kareler sayılır: K = {k}, L = {l}, M = {m} birim.",
        "I. K + L + M = {k} + ({l}) + ({m}) = {=k+l+m} birim; büyüklüğü {R} birimdir. Büyüklükleri yön gözetmeden toplamak {Rw} verir ve yanlıştır → I. yargı {if:s1|doğru|yanlış}.",
        "II. K − L = K + (−L) = {k} − ({l}) = {=k-l} birim; yönü {if:k - l > 0|+x|−x} → II. yargı {if:s2|doğru|yanlış}.",
        "III. L + M = {l} + ({m}) = {=l+m} birim; K ile {if:(l + m) * k > 0|aynı|zıt} yönlüdür → III. yargı {if:s3|doğru|yanlış}.",
      ],
      en: [
        "Take right as +. Counting squares: K = {k}, L = {l}, M = {m} units.",
        "I. K + L + M = {k} + ({l}) + ({m}) = {=k+l+m} units; its magnitude is {R} units. Adding the magnitudes regardless of direction gives {Rw}, which is wrong → statement I is {if:s1|true|false}.",
        "II. K − L = K + (−L) = {k} − ({l}) = {=k-l} units; direction {if:k - l > 0|+x|−x} → statement II is {if:s2|true|false}.",
        "III. L + M = {l} + ({m}) = {=l+m} units; it points in the {if:(l + m) * k > 0|same|opposite} direction to K → statement III is {if:s3|true|false}.",
      ],
      de: [
        "Rechts sei +. Kästchen zählen: K = {k}, L = {l}, M = {m} Einheiten.",
        "I. K + L + M = {k} + ({l}) + ({m}) = {=k+l+m} Einheiten; der Betrag ist {R} Einheiten. Die Beträge ohne Richtung zu addieren ergibt {Rw} und ist falsch → Aussage I ist {if:s1|richtig|falsch}.",
        "II. K − L = K + (−L) = {k} − ({l}) = {=k-l} Einheiten; Richtung {if:k - l > 0|+x|−x} → Aussage II ist {if:s2|richtig|falsch}.",
        "III. L + M = {l} + ({m}) = {=l+m} Einheiten; {if:(l + m) * k > 0|gleich gerichtet wie|entgegengesetzt zu} K → Aussage III ist {if:s3|richtig|falsch}.",
      ],
    },
  });
})();
