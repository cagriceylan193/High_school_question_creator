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
  // R = a·K + b·L bileşke/fark vektörü; |R| 5 kare (3-4 üçlüsü). Her kurgu kendi K aralığı ve L'si ile (L = (R − a·K)/b).
  const rVars = { t: { values: [0, 1] }, sx: { values: [-1, 1] }, sy: { values: [-1, 1] }, rx: "sx * (3 + t)", ry: "sy * (4 - t)" };
  const cx = (a, b) => `(${a} * kx + ${b} * lx)`, cy = (a, b) => `(${a} * ky + ${b} * ly)`;
  const sc = (a, b, kxv, kyv, pv, extra) => ({
    vars: { kx: { values: kxv }, ky: { values: kyv }, p: { values: pv }, ...rVars, lx: `(rx - ${a} * kx) / ${b}`, ly: `(ry - ${a} * ky) / ${b}` },
    where: ["abs(lx) <= 4", "abs(ly) <= 4", "abs(kx) + abs(ky) > 0", "abs(lx) + abs(ly) > 0", ...(extra || [])],
    answer: `sqrt(${cx(a, b)} * ${cx(a, b)} + ${cy(a, b)} * ${cy(a, b)}) * p`,
    distractors: [
      `sqrt((${a} * kx - ${b} * lx) * (${a} * kx - ${b} * lx) + (${a} * ky - ${b} * ly) * (${a} * ky - ${b} * ly)) * p`,
      `(sqrt(${a * a} * (kx * kx + ky * ky)) + sqrt(lx * lx + ly * ly)) * p`,
      `abs(sqrt(${a * a} * (kx * kx + ky * ky)) - sqrt(lx * lx + ly * ly)) * p`,
      `(abs(${cx(a, b)}) + abs(${cy(a, b)})) * p`],
  });
  const olc = (b) => (f, v) => FC(f, "1 kare = " + f.n(v.p) + " " + b, "1 square = " + f.n(v.p) + " " + b, "1 Kästchen = " + f.n(v.p) + " " + b);
  // Ortak adımlar: işlem adı, bileşen ifadeleri (kare), büyüklük, birimle çarpım.
  const adim = (a, b, ad, u) => X((w) => [
    w(`${ad}: x yönünde ${a}·({kx}) + (${b})·({lx}) = {=${cx(a, b)}}, y yönünde ${a}·({ky}) + (${b})·({ly}) = {=${cy(a, b)}} kare.`,
      `${ad}: in x ${a}·({kx}) + (${b})·({lx}) = {=${cx(a, b)}}, in y ${a}·({ky}) + (${b})·({ly}) = {=${cy(a, b)}} squares.`,
      `${ad}: in x ${a}·({kx}) + (${b})·({lx}) = {=${cx(a, b)}}, in y ${a}·({ky}) + (${b})·({ly}) = {=${cy(a, b)}} Kästchen.`),
    w(`Büyüklük = √({=${cx(a, b)}*${cx(a, b)}} + {=${cy(a, b)}*${cy(a, b)}}) = {=sqrt(${cx(a, b)}*${cx(a, b)}+${cy(a, b)}*${cy(a, b)})} kare; × {p} ${u} = {=sqrt(${cx(a, b)}*${cx(a, b)}+${cy(a, b)}*${cy(a, b)})*p} ${u}.`,
      `Magnitude = √({=${cx(a, b)}*${cx(a, b)}} + {=${cy(a, b)}*${cy(a, b)}}) = {=sqrt(${cx(a, b)}*${cx(a, b)}+${cy(a, b)}*${cy(a, b)})} squares; × {p} ${u} = {=sqrt(${cx(a, b)}*${cx(a, b)}+${cy(a, b)}*${cy(a, b)})*p} ${u}.`,
      `Betrag = √({=${cx(a, b)}*${cx(a, b)}} + {=${cy(a, b)}*${cy(a, b)}}) = {=sqrt(${cx(a, b)}*${cx(a, b)}+${cy(a, b)}*${cy(a, b)})} Kästchen; × {p} ${u} = {=sqrt(${cx(a, b)}*${cx(a, b)}+${cy(a, b)}*${cy(a, b)})*p} ${u}.`)]);

  QB.add({
    id: "fiz9-vektor-ht1-fark-kareli-kolay", subject: "fizik", topic: "vektor", grade: 9, level: 1,
    aile: "ht1-vektor-fark", celdiriciIsaret: true,
    unit: "", decimals: 1,
    scenarios: [
      { // k1 iki kuvvetin bileşkesi (toplam): K sağ-yukarı
        ...sc(1, 1, [1, 2, 3], [1, 2, 3], [1, 2, 3, 4]), unit: "N",
        figure: vFig("K", "L", olc("N"), "crate"),
        text: X((w) => w("Bir sandığa etki eden K ve L kuvvetleri kareli zeminde gösterilmiştir. Bir karenin kenarı {p} N'luk kuvveti temsil ettiğine göre bu iki kuvvetin bileşkesinin (K + L) büyüklüğü kaç N'dur?",
          "Forces K and L acting on a crate are shown on a square grid. If the side of one square represents {p} N, what is the magnitude of the resultant of these two forces (K + L), in N?",
          "Die auf eine Kiste wirkenden Kräfte K und L sind auf einem Karogitter dargestellt. Wenn die Seite eines Kästchens {p} N entspricht, wie groß ist der Betrag der Resultierenden (K + L) in N?")),
        steps: adim(1, 1, "K + L", "N"),
      },
      { // k2 bağıl hız: tekneler (A doğuya doğru, B her yönde)
        ...sc(1, -1, [2, 3, 4], [-1, 0, 1], [1, 2]), unit: "m/s",
        figure: vFig("v_A", "v_B", olc("m/s"), "boat"),
        text: X((w) => w("Bir nehirde A ve B tekneleri hareket ediyor. Teknelerin kıyıya göre hız vektörleri v<sub>A</sub> ve v<sub>B</sub> kareli zeminde gösterilmiştir; bir kare {p} m/s'yi temsil etmektedir. A teknesinin B teknesine göre hızının büyüklüğü (v<sub>A</sub> − v<sub>B</sub>) kaç m/s'dir?",
          "Boats A and B move on a river. Their velocity vectors relative to the bank, v<sub>A</sub> and v<sub>B</sub>, are shown on a square grid; one square represents {p} m/s. What is the magnitude of the velocity of boat A relative to boat B (v<sub>A</sub> − v<sub>B</sub>), in m/s?",
          "Auf einem Fluss fahren die Boote A und B. Ihre Geschwindigkeitsvektoren relativ zum Ufer, v<sub>A</sub> und v<sub>B</sub>, sind auf einem Karogitter dargestellt; ein Kästchen entspricht {p} m/s. Wie groß ist der Betrag der Geschwindigkeit von Boot A relativ zu Boot B (v<sub>A</sub> − v<sub>B</sub>) in m/s?")),
        steps: adim(1, -1, "v<sub>A</sub> − v<sub>B</sub>", "m/s"),
      },
      { // k3 yer değiştirme: 2·d1 − d2 (d1 sol-aşağı)
        ...sc(2, -1, [-2, -1], [-2, -1, 1], [10, 20, 30, 50]), unit: "m",
        figure: vFig("d_1", "d_2", olc("m"), "person"),
        text: X((w) => w("Bir gezgin önce d<sub>1</sub> yer değiştirmesini art arda iki kez yapıyor, sonra d<sub>2</sub> yer değiştirmesinin tersi yönünde d<sub>2</sub> kadar gidiyor. Vektörler kareli zeminde gösterilmiştir; bir kare {p} m'dir. Gezginin toplam yer değiştirmesinin büyüklüğü (2d<sub>1</sub> − d<sub>2</sub>) kaç m'dir?",
          "A hiker first makes the displacement d<sub>1</sub> twice in a row, then moves by d<sub>2</sub> in the direction opposite to d<sub>2</sub>. The vectors are shown on a square grid; one square is {p} m. What is the magnitude of the hiker's total displacement (2d<sub>1</sub> − d<sub>2</sub>), in m?",
          "Ein Wanderer macht zuerst die Verschiebung d<sub>1</sub> zweimal hintereinander und geht dann um d<sub>2</sub> entgegen der Richtung von d<sub>2</sub>. Die Vektoren sind auf einem Karogitter dargestellt; ein Kästchen entspricht {p} m. Wie groß ist der Betrag der gesamten Verschiebung (2d<sub>1</sub> − d<sub>2</sub>) in m?")),
        steps: adim(2, -1, "2d<sub>1</sub> − d<sub>2</sub>", "m"),
      },
      { // k4 hız değişimi (çarpışma): v1 sağa, v2 sola (geri yönlü bileşen)
        ...sc(-1, 1, [2, 3, 4], [-2, -1, 0, 1, 2], [1, 2, 3], ["lx < 0"]), unit: "m/s",
        figure: vFig("v_1", "v_2", olc("m/s"), "ball"),
        text: X((w) => w("Bir top sağa doğru gelip bir duvara çarpıyor ve geri dönüyor. Topun çarpmadan önceki hızı v<sub>1</sub> ve sonraki hızı v<sub>2</sub> kareli zeminde gösterilmiştir; bir kare {p} m/s'yi temsil etmektedir. Topun hız değişiminin büyüklüğü (v<sub>2</sub> − v<sub>1</sub>) kaç m/s'dir?",
          "A ball moving to the right hits a wall and bounces back. Its velocity v<sub>1</sub> before and v<sub>2</sub> after the impact are shown on a square grid; one square represents {p} m/s. What is the magnitude of the change in the ball's velocity (v<sub>2</sub> − v<sub>1</sub>), in m/s?",
          "Ein Ball fliegt nach rechts, trifft auf eine Wand und prallt zurück. Seine Geschwindigkeit v<sub>1</sub> vor und v<sub>2</sub> nach dem Stoß sind auf einem Karogitter dargestellt; ein Kästchen entspricht {p} m/s. Wie groß ist der Betrag der Geschwindigkeitsänderung (v<sub>2</sub> − v<sub>1</sub>) in m/s?")),
        steps: adim(-1, 1, "v<sub>2</sub> − v<sub>1</sub>", "m/s"),
      },
      { // k5 3·F1 − F2 (F1 dikeye yakın, kısa)
        ...sc(3, -1, [-1, 0, 1], [-1, 1], [2, 4, 5]), unit: "N",
        figure: vFig("F_1", "F_2", olc("N"), "cart"),
        text: X((w) => w("Bir cisme F<sub>1</sub> kuvvetinin yönünde ve 3 katı büyüklüğünde bir kuvvet, ayrıca F<sub>2</sub> kuvvetine eşit büyüklükte fakat ters yönde başka bir kuvvet uygulanıyor. F<sub>1</sub> ve F<sub>2</sub> kareli zeminde gösterilmiştir; bir kare {p} N'dur. Bu iki kuvvetin bileşkesinin büyüklüğü (3F<sub>1</sub> − F<sub>2</sub>) kaç N'dur?",
          "A force in the direction of F<sub>1</sub> and with 3 times its magnitude, and another force equal in magnitude to F<sub>2</sub> but opposite in direction, act on an object. F<sub>1</sub> and F<sub>2</sub> are shown on a square grid; one square is {p} N. What is the magnitude of the resultant of these two forces (3F<sub>1</sub> − F<sub>2</sub>), in N?",
          "Auf einen Körper wirken eine Kraft in Richtung von F<sub>1</sub> mit dem 3-fachen Betrag und eine weitere Kraft mit dem Betrag von F<sub>2</sub>, aber entgegengesetzter Richtung. F<sub>1</sub> und F<sub>2</sub> sind auf einem Karogitter dargestellt; ein Kästchen entspricht {p} N. Wie groß ist der Betrag der Resultierenden dieser beiden Kräfte (3F<sub>1</sub> − F<sub>2</sub>) in N?")),
        steps: adim(3, -1, "3F<sub>1</sub> − F<sub>2</sub>", "N"),
      },
    ],
  });
})();
