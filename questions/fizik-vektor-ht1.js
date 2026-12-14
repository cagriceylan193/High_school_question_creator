// FİZİK · vektor (9. sınıf) — #164 (ht1): kareli zeminde iki vektörün katı ve farkı (kolay, test).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-ht1.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC } = QB.ORTAK;

  // Kareli zemin: iki vektör (K sol, L sağ), kuyruklar aynı satırda. Şekilde yalnız vektörler ve ölçek var.
  const vFig = (ad1, ad2, olcek, ikon) => (v, f) => {
    const s = f.svg(280, 186), c = 15, x0 = 10, y0 = 6;
    s.add(f.grid(x0, y0, 17, 10, c));
    for (const [ad, i, dx, dy] of [[ad1, 4, v.kx, v.ky], [ad2, 12, v.lx, v.ly]]) {
      const X1 = x0 + i * c, Y1 = y0 + 5 * c;
      s.add(f.simgeBuyuk(ikon, X1, Y1, 0.5), f.vektorOk(X1, Y1, X1 + dx * c, Y1 - dy * c, ad, { off: 18 }));
    }
    s.add(f.text(x0 + 17 * c, y0 + 10 * c + 14, olcek(f, v), { cls: "mut", a: "end" }));
    return s;
  };
  // D = a·K − L bileşenleri 3-4 (ya da 4-3) üçlüsü: büyüklük 5 kare
  const dVars = { t: { values: [0, 1] }, sx: { values: [-1, 1] }, sy: { values: [-1, 1] }, dx: "sx * (3 + t)", dy: "sy * (4 - t)" };
  const dWhere = (a) => ["abs(lx) <= 4", "abs(ly) <= 4", "abs(kx) + abs(ky) > 0", "abs(lx) + abs(ly) > 0"];
  const kv = (a) => ({ values: a === 1 ? [-3, -2, -1, 0, 1, 2, 3] : a === 2 ? [-2, -1, 0, 1, 2] : [-1, 0, 1] });
  const dagit = (a) => ({
    answer: `sqrt((${a} * kx - lx) * (${a} * kx - lx) + (${a} * ky - ly) * (${a} * ky - ly)) * p`,
    distractors: [
      `sqrt((${a} * kx + lx) * (${a} * kx + lx) + (${a} * ky + ly) * (${a} * ky + ly)) * p`,
      `(sqrt(${a * a} * (kx * kx + ky * ky)) + sqrt(lx * lx + ly * ly)) * p`,
      `abs(sqrt(${a * a} * (kx * kx + ky * ky)) - sqrt(lx * lx + ly * ly)) * p`,
      `(abs(${a} * kx - lx) + abs(${a} * ky - ly)) * p`],
  });
  const sc = (a, pv) => ({
    vars: { kx: kv(a), ky: kv(a), p: { values: pv }, ...dVars, lx: `${a} * kx - dx`, ly: `${a} * ky - dy` },
    where: dWhere(a),
    ...dagit(a),
  });
  const olc = (b) => (f, v) => FC(f, "1 kare = " + f.n(v.p) + " " + b, "1 square = " + f.n(v.p) + " " + b, "1 Kästchen = " + f.n(v.p) + " " + b);

  QB.add({
    id: "fiz9-vektor-ht1-fark-kareli-kolay", subject: "fizik", topic: "vektor", grade: 9, level: 1,
    aile: "ht1-vektor-fark", celdiriciIsaret: true,
    unit: "", decimals: 1,
    scenarios: [
      { // k1 iki kuvvetin farkı
        ...sc(1, [1, 2, 3, 4]), unit: "N",
        figure: vFig("K", "L", olc("N"), "crate"),
        text: X((w) => w("Bir cisme etki eden K ve L kuvvetleri kareli zeminde gösterilmiştir. Bir karenin kenarı {p} N'luk kuvveti temsil ettiğine göre K − L vektörünün büyüklüğü kaç N'dur?",
          "Forces K and L acting on an object are shown on a square grid. If the side of one square represents {p} N, what is the magnitude of the vector K − L, in N?",
          "Die auf einen Körper wirkenden Kräfte K und L sind auf einem Karogitter dargestellt. Wenn die Seite eines Kästchens {p} N entspricht, wie groß ist der Betrag des Vektors K − L in N?")),
        steps: X((w) => [
          w("K − L'nin bileşenleri: x yönünde {=kx-lx} kare, y yönünde {=ky-ly} kare.", "Components of K − L: {=kx-lx} squares in x and {=ky-ly} squares in y.", "Komponenten von K − L: {=kx-lx} Kästchen in x- und {=ky-ly} Kästchen in y-Richtung."),
          w("Büyüklük = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} kare; × {p} N = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} N.", "Magnitude = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} squares; × {p} N = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} N.", "Betrag = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} Kästchen; × {p} N = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} N.")]),
      },
      { // k2 bağıl hız: tekneler
        ...sc(1, [1, 2]), unit: "m/s",
        figure: vFig("v_A", "v_B", olc("m/s"), "boat"),
        text: X((w) => w("Bir nehirde A ve B tekneleri hareket ediyor. Teknelerin kıyıya göre hız vektörleri v<sub>A</sub> ve v<sub>B</sub> kareli zeminde gösterilmiştir; bir kare {p} m/s'yi temsil etmektedir. A teknesinin B teknesine göre hızının büyüklüğü (v<sub>A</sub> − v<sub>B</sub>) kaç m/s'dir?",
          "Boats A and B move on a river. Their velocity vectors relative to the bank, v<sub>A</sub> and v<sub>B</sub>, are shown on a square grid; one square represents {p} m/s. What is the magnitude of the velocity of boat A relative to boat B (v<sub>A</sub> − v<sub>B</sub>), in m/s?",
          "Auf einem Fluss fahren die Boote A und B. Ihre Geschwindigkeitsvektoren relativ zum Ufer, v<sub>A</sub> und v<sub>B</sub>, sind auf einem Karogitter dargestellt; ein Kästchen entspricht {p} m/s. Wie groß ist der Betrag der Geschwindigkeit von Boot A relativ zu Boot B (v<sub>A</sub> − v<sub>B</sub>) in m/s?")),
        steps: X((w) => [
          w("Bağıl hız v<sub>A</sub> − v<sub>B</sub>: bileşenler {=kx-lx} ve {=ky-ly} kare.", "Relative velocity v<sub>A</sub> − v<sub>B</sub>: components {=kx-lx} and {=ky-ly} squares.", "Relativgeschwindigkeit v<sub>A</sub> − v<sub>B</sub>: Komponenten {=kx-lx} und {=ky-ly} Kästchen."),
          w("Büyüklük = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} kare; × {p} m/s = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} m/s.", "Magnitude = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} squares; × {p} m/s = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} m/s.", "Betrag = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} Kästchen; × {p} m/s = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} m/s.")]),
      },
      { // k3 yer değiştirme: d1 iki kez, d2'nin tersi bir kez
        ...sc(2, [10, 20, 30, 50]), unit: "m",
        figure: vFig("d_1", "d_2", olc("m"), "person"),
        text: X((w) => w("Bir gezgin önce d<sub>1</sub> yer değiştirmesini art arda iki kez yapıyor, sonra d<sub>2</sub> yer değiştirmesinin tersi yönünde d<sub>2</sub> kadar gidiyor. Vektörler kareli zeminde gösterilmiştir; bir kare {p} m'dir. Gezginin toplam yer değiştirmesinin büyüklüğü (2d<sub>1</sub> − d<sub>2</sub>) kaç m'dir?",
          "A hiker first makes the displacement d<sub>1</sub> twice in a row, then moves by d<sub>2</sub> in the direction opposite to d<sub>2</sub>. The vectors are shown on a square grid; one square is {p} m. What is the magnitude of the hiker's total displacement (2d<sub>1</sub> − d<sub>2</sub>), in m?",
          "Ein Wanderer macht zuerst die Verschiebung d<sub>1</sub> zweimal hintereinander und geht dann um d<sub>2</sub> entgegen der Richtung von d<sub>2</sub>. Die Vektoren sind auf einem Karogitter dargestellt; ein Kästchen entspricht {p} m. Wie groß ist der Betrag der gesamten Verschiebung (2d<sub>1</sub> − d<sub>2</sub>) in m?")),
        steps: X((w) => [
          w("2d<sub>1</sub> − d<sub>2</sub>: x yönünde 2·({kx}) − ({lx}) = {=2*kx-lx}, y yönünde 2·({ky}) − ({ly}) = {=2*ky-ly} kare.", "2d<sub>1</sub> − d<sub>2</sub>: in x 2·({kx}) − ({lx}) = {=2*kx-lx}, in y 2·({ky}) − ({ly}) = {=2*ky-ly} squares.", "2d<sub>1</sub> − d<sub>2</sub>: in x 2·({kx}) − ({lx}) = {=2*kx-lx}, in y 2·({ky}) − ({ly}) = {=2*ky-ly} Kästchen."),
          w("Büyüklük = √({=(2*kx-lx)*(2*kx-lx)} + {=(2*ky-ly)*(2*ky-ly)}) = {=sqrt((2*kx-lx)*(2*kx-lx)+(2*ky-ly)*(2*ky-ly))} kare; × {p} m = {=sqrt((2*kx-lx)*(2*kx-lx)+(2*ky-ly)*(2*ky-ly))*p} m.", "Magnitude = √({=(2*kx-lx)*(2*kx-lx)} + {=(2*ky-ly)*(2*ky-ly)}) = {=sqrt((2*kx-lx)*(2*kx-lx)+(2*ky-ly)*(2*ky-ly))} squares; × {p} m = {=sqrt((2*kx-lx)*(2*kx-lx)+(2*ky-ly)*(2*ky-ly))*p} m.", "Betrag = √({=(2*kx-lx)*(2*kx-lx)} + {=(2*ky-ly)*(2*ky-ly)}) = {=sqrt((2*kx-lx)*(2*kx-lx)+(2*ky-ly)*(2*ky-ly))} Kästchen; × {p} m = {=sqrt((2*kx-lx)*(2*kx-lx)+(2*ky-ly)*(2*ky-ly))*p} m.")]),
      },
      { // k4 hız değişimi (çarpışma)
        ...sc(1, [1, 2, 3]), unit: "m/s",
        figure: vFig("v_1", "v_2", olc("m/s"), "ball"),
        text: X((w) => w("Bir top bir engele çarpıp geri dönüyor. Topun çarpmadan önceki hızı v<sub>1</sub> ve sonraki hızı v<sub>2</sub> kareli zeminde gösterilmiştir; bir kare {p} m/s'yi temsil etmektedir. Topun hız değişiminin büyüklüğü (v<sub>1</sub> − v<sub>2</sub> farkının büyüklüğü) kaç m/s'dir?",
          "A ball hits an obstacle and bounces back. Its velocity v<sub>1</sub> before and v<sub>2</sub> after the impact are shown on a square grid; one square represents {p} m/s. What is the magnitude of the change in the ball's velocity (the magnitude of the difference v<sub>1</sub> − v<sub>2</sub>), in m/s?",
          "Ein Ball trifft auf ein Hindernis und prallt zurück. Seine Geschwindigkeit v<sub>1</sub> vor und v<sub>2</sub> nach dem Stoß sind auf einem Karogitter dargestellt; ein Kästchen entspricht {p} m/s. Wie groß ist der Betrag der Geschwindigkeitsänderung (Betrag der Differenz v<sub>1</sub> − v<sub>2</sub>) in m/s?")),
        steps: X((w) => [
          w("Fark vektörünün bileşenleri: x yönünde {=kx-lx} kare, y yönünde {=ky-ly} kare (büyüklük için işaret önemsiz).", "Components of the difference vector: {=kx-lx} squares in x and {=ky-ly} squares in y (the sign does not matter for the magnitude).", "Komponenten des Differenzvektors: {=kx-lx} Kästchen in x und {=ky-ly} Kästchen in y (das Vorzeichen ist für den Betrag unerheblich)."),
          w("Büyüklük = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} kare; × {p} m/s = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} m/s.", "Magnitude = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} squares; × {p} m/s = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} m/s.", "Betrag = √({=(kx-lx)*(kx-lx)} + {=(ky-ly)*(ky-ly)}) = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))} Kästchen; × {p} m/s = {=sqrt((kx-lx)*(kx-lx)+(ky-ly)*(ky-ly))*p} m/s.")]),
      },
      { // k5 üç katı ve ters yönlü kuvvet
        ...sc(3, [2, 4, 5]), unit: "N",
        figure: vFig("F_1", "F_2", olc("N"), "cart"),
        text: X((w) => w("Bir cisme F<sub>1</sub> kuvvetinin yönünde ve 3 katı büyüklüğünde bir kuvvet, ayrıca F<sub>2</sub> kuvvetine eşit büyüklükte fakat ters yönde başka bir kuvvet uygulanıyor. F<sub>1</sub> ve F<sub>2</sub> kareli zeminde gösterilmiştir; bir kare {p} N'dur. Bu iki kuvvetin bileşkesinin büyüklüğü (3F<sub>1</sub> − F<sub>2</sub>) kaç N'dur?",
          "A force in the direction of F<sub>1</sub> and with 3 times its magnitude, and another force equal in magnitude to F<sub>2</sub> but opposite in direction, act on an object. F<sub>1</sub> and F<sub>2</sub> are shown on a square grid; one square is {p} N. What is the magnitude of the resultant of these two forces (3F<sub>1</sub> − F<sub>2</sub>), in N?",
          "Auf einen Körper wirken eine Kraft in Richtung von F<sub>1</sub> mit dem 3-fachen Betrag und eine weitere Kraft mit dem Betrag von F<sub>2</sub>, aber entgegengesetzter Richtung. F<sub>1</sub> und F<sub>2</sub> sind auf einem Karogitter dargestellt; ein Kästchen entspricht {p} N. Wie groß ist der Betrag der Resultierenden dieser beiden Kräfte (3F<sub>1</sub> − F<sub>2</sub>) in N?")),
        steps: X((w) => [
          w("3F<sub>1</sub> − F<sub>2</sub>: x yönünde 3·({kx}) − ({lx}) = {=3*kx-lx}, y yönünde 3·({ky}) − ({ly}) = {=3*ky-ly} kare.", "3F<sub>1</sub> − F<sub>2</sub>: in x 3·({kx}) − ({lx}) = {=3*kx-lx}, in y 3·({ky}) − ({ly}) = {=3*ky-ly} squares.", "3F<sub>1</sub> − F<sub>2</sub>: in x 3·({kx}) − ({lx}) = {=3*kx-lx}, in y 3·({ky}) − ({ly}) = {=3*ky-ly} Kästchen."),
          w("Büyüklük = √({=(3*kx-lx)*(3*kx-lx)} + {=(3*ky-ly)*(3*ky-ly)}) = {=sqrt((3*kx-lx)*(3*kx-lx)+(3*ky-ly)*(3*ky-ly))} kare; × {p} N = {=sqrt((3*kx-lx)*(3*kx-lx)+(3*ky-ly)*(3*ky-ly))*p} N.", "Magnitude = √({=(3*kx-lx)*(3*kx-lx)} + {=(3*ky-ly)*(3*ky-ly)}) = {=sqrt((3*kx-lx)*(3*kx-lx)+(3*ky-ly)*(3*ky-ly))} squares; × {p} N = {=sqrt((3*kx-lx)*(3*kx-lx)+(3*ky-ly)*(3*ky-ly))*p} N.", "Betrag = √({=(3*kx-lx)*(3*kx-lx)} + {=(3*ky-ly)*(3*ky-ly)}) = {=sqrt((3*kx-lx)*(3*kx-lx)+(3*ky-ly)*(3*ky-ly))} Kästchen; × {p} N = {=sqrt((3*kx-lx)*(3*kx-lx)+(3*ky-ly)*(3*ky-ly))*p} N.")]),
      },
    ],
  });
})();
