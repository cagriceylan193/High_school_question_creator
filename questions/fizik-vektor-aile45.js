// FİZİK · vektör (Maarif 9: FİZ.9.2.4) — aile-45 (#91, K14 parti 42): orta kalıplar.
//   1) bileşkenin alabileceği değer aralığı, 2) ağırlığın eğik düzleme paralel/dik bileşenleri, 3) uç uca ekleme (zincir) ve yer değiştirme.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45.js) yeniden hesaplar.
(function () {
  "use strict";
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const FARK = (...a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `round(${x}) != round(${y})`));
  const RAD = Math.PI / 180;

  // okEt: (x, y) noktasından açı (°, 0 = sağ, 90 = yukarı) ve uzunluk ile ok; etiket okun ucunun ötesinde (yan = 1: ok yönünde, 0: ortada üstte)
  function okEt(f, s, x, y, ang, len, et, o = {}) {
    const x2 = x + len * Math.cos(ang * RAD), y2 = y - len * Math.sin(ang * RAD);
    s.add(f.arrow(x, y, x2, y2, o.cls || "acc"));
    if (et) {
      if (o.orta) s.add(f.text((x + x2) / 2 + (o.dx || 0), (y + y2) / 2 + (o.dy == null ? -10 : o.dy), et, { halo: true, size: 11 }));
      else s.add(f.text(x2 + (o.dx == null ? 16 : o.dx) * Math.cos(ang * RAD), y2 - (o.dy == null ? 12 : o.dy) * Math.sin(ang * RAD), et, { halo: true, size: 11, a: o.a || "middle" }));
    }
    return [x2, y2];
  }

  // zincir: [[ad, dx, dy], …] → vektorIzgara vektörleri (uç uca); başlangıç (i0, j0) (j yukarıdan)
  function zincir(legs, i0, j0) {
    let i = i0, j = j0;
    return legs.map(([ad, dx, dy]) => { const r = [ad, i, j, dx, dy]; i += dx; j -= dy; return r; });
  }
  const izg = (f, cols, rows, c, legs, i0, j0, s, extra = []) => {
    const sv = f.svg(Math.max(340, cols * c + 40), rows * c + 40);
    sv.add(f.vektorIzgara({ x: 14, y: 8, cols, rows, c, vektorler: zincir(legs, i0, j0).concat(extra), olcek: s }));
    return sv;
  };

  // ======================================================================================================
  // 1) fiz11-vektor-bileske-aralik-orta — iki/üç vektörün bileşkesinin alabileceği en büyük / en küçük değer
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz11-vektor-bileske-aralik-orta", subject: "fizik", topic: "vektor", grade: 11, level: 2,
      aile: "aile45-vektor-aralik",
      celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 iki halatla çekilen tekne: en çok S, en az D → F₁ = (S + D) / 2
          vars: {
            F1: { values: [14, 16, 18, 20] }, F2: { values: [4, 6, 8, 10] },
            S: "F1 + F2", D: "F1 - F2",
            d1: "S", d2: "D", d3: "F2", d4: "S + D",
          },
          where: ["F1 - F2 >= 4", ...FARK("F1", "d1", "d2", "d3", "d4")],
          answer: "F1", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 150), px = 4.6;
            s.add(f.poly([[150, 118], [150, 86], [172, 62], [194, 86], [194, 118]], "obj"), f.text(172, 98, FC(f, "tekne", "boat", "Boot"), { size: 11 }));
            okEt(f, s, 172, 62, 35, px * v.F1 * 0.62, "F_1", { dx: 14, dy: 10 });
            okEt(f, s, 172, 62, 128, px * v.F2 * 0.62 + 12, "F_2", { dx: 12, dy: 10 });
            s.add(f.text(12, 20, FC(f, "yukarıdan görünüş", "top view", "Draufsicht"), { a: "start", cls: "mut" }));
            return s;
          },
          text: X((w) => w("Bir tekne, aynı noktasına bağlı iki halatla çekiliyor. Halatların kuvvetleri F<sub>1</sub> ve F<sub>2</sub> (F<sub>1</sub> &gt; F<sub>2</sub>) olup halatlar arasındaki açı değiştirilebiliyor. Bileşke kuvvetin büyüklüğü en çok {S} N, en az {D} N olabildiğine göre F<sub>1</sub> kaç N'dur?",
            "A boat is pulled by two ropes attached to the same point. The rope forces are F<sub>1</sub> and F<sub>2</sub> (F<sub>1</sub> &gt; F<sub>2</sub>) and the angle between the ropes can be changed. The magnitude of the resultant force can be at most {S} N and at least {D} N. What is F<sub>1</sub> in N?",
            "Ein Boot wird von zwei Seilen gezogen, die am selben Punkt befestigt sind. Die Seilkräfte sind F<sub>1</sub> und F<sub>2</sub> (F<sub>1</sub> &gt; F<sub>2</sub>); der Winkel zwischen den Seilen ist veränderbar. Der Betrag der resultierenden Kraft kann höchstens {S} N und mindestens {D} N betragen. Wie groß ist F<sub>1</sub> in N?")),
          steps: X((w) => [
            w("En büyük bileşke vektörler aynı yönlüyken (F₁ + F₂ = {S} N), en küçük bileşke zıt yönlüyken (F₁ − F₂ = {D} N) elde edilir.", "The largest resultant occurs for parallel vectors (F₁ + F₂ = {S} N), the smallest for opposite vectors (F₁ − F₂ = {D} N).", "Die größte Resultierende ergibt sich bei gleicher Richtung (F₁ + F₂ = {S} N), die kleinste bei entgegengesetzter (F₁ − F₂ = {D} N)."),
            w("İki denklem toplanır: 2F₁ = {S} + {D} = {=S+D} → F₁ = {F1} N.", "Adding the two equations: 2F₁ = {S} + {D} = {=S+D} → F₁ = {F1} N.", "Addition der Gleichungen: 2F₁ = {S} + {D} = {=S+D} → F₁ = {F1} N."),
          ]),
        },
        { // k2 üç kuvvet, en küçük bileşke: c > a + b → c − a − b
          vars: {
            a: { values: [6, 8, 10] }, b: { values: [7, 9, 11] }, c: { values: [30, 34, 40] },
            R: "c - a - b",
            d1: "c - a", d2: "a + b + c", d3: "c + a - b", d4: "c + b - a",
          },
          where: ["R >= 9", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 190), ox = 96, oy = 96, px = 4;
            s.add(f.circle(ox, oy, 8, "obj"), f.text(ox + 14, oy + 24, FC(f, "şamandıra", "buoy", "Boje"), { size: 11, cls: "mut", a: "start" }));
            okEt(f, s, ox, oy, 140, px * v.a, "K = " + f.n(v.a) + " N", { dx: 30, dy: 12 });
            okEt(f, s, ox, oy, 225, px * v.b, "L = " + f.n(v.b) + " N", { dx: 30, dy: 12 });
            okEt(f, s, ox, oy, 12, px * v.c, "M = " + f.n(v.c) + " N", { dx: 32, dy: 14 });
            return s;
          },
          text: X((w) => w("Bir deniz şamandırasına aynı noktadan üç halat bağlıdır. Halatlardaki kuvvetler K = {a} N, L = {b} N ve M = {c} N'dur; halatların yönleri istenildiği gibi değiştirilebilir. Üç kuvvetin bileşkesinin büyüklüğü en az kaç N olabilir?",
            "Three ropes are tied to the same point of a sea buoy. The rope forces are K = {a} N, L = {b} N and M = {c} N; the directions of the ropes can be changed freely. What is the smallest possible magnitude of the resultant of the three forces, in N?",
            "An einem Punkt einer Seeboje sind drei Seile befestigt. Die Seilkräfte sind K = {a} N, L = {b} N und M = {c} N; die Richtungen der Seile sind frei wählbar. Wie groß kann der Betrag der Resultierenden der drei Kräfte mindestens sein, in N?")),
          steps: X((w) => [
            w("M kuvveti, K ve L'nin toplamından ({=a+b} N) büyük olduğundan üçü birbirini dengeleyemez; bileşke sıfır olamaz.", "Since M is larger than the sum of K and L ({=a+b} N), the three cannot balance; the resultant cannot be zero.", "Da M größer ist als die Summe von K und L ({=a+b} N), können sich die drei nicht aufheben; die Resultierende kann nicht null sein."),
            w("En küçük bileşke, K ve L'nin M'ye zıt yönlü olduğu durumdadır: {c} − {a} − {b} = {R} N.", "The smallest resultant occurs when K and L are both opposite to M: {c} − {a} − {b} = {R} N.", "Die kleinste Resultierende tritt auf, wenn K und L beide M entgegengerichtet sind: {c} − {a} − {b} = {R} N."),
          ]),
        },
        { // k3 durum değişimi: aynı yönlü → zıt yönlü, bileşkedeki azalma = 2·F₂
          vars: {
            F1: { values: [300, 450, 500, 600] }, F2: { values: [100, 150, 200, 250] },
            R: "2 * F2",
            d1: "F1 + F2", d2: "F1 - F2", d3: "F2", d4: "2 * F1",
          },
          where: ["F1 > F2", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 150), px = 0.13;
            s.add(f.text(70, 22, "θ = 0°", { cls: "b" }), f.text(255, 22, "θ = 180°", { cls: "b" }), f.dashed(160, 10, 160, 140));
            // sol: ikisi de sağa
            s.add(f.circle(20, 84, 3, "dot"));
            okEt(f, s, 20, 66, 0, px * v.F1, "F_1 = " + f.n(v.F1) + " N", { orta: true, dy: -10 });
            okEt(f, s, 20, 102, 0, px * v.F2, "F_2 = " + f.n(v.F2) + " N", { orta: true, dy: 12 });
            // sağ: zıt yönlü
            s.add(f.circle(245, 84, 3, "dot"));
            okEt(f, s, 245, 66, 0, px * v.F1, "F_1 = " + f.n(v.F1) + " N", { orta: true, dy: -10 });
            okEt(f, s, 245, 102, 180, px * v.F2, "F_2 = " + f.n(v.F2) + " N", { orta: true, dy: 12 });
            return s;
          },
          text: X((w) => w("Bir bot, motorlarından birinin {F1} N, ötekinin {F2} N'luk kuvvet uygulamasıyla çalışıyor. Başlangıçta iki kuvvet aynı yönlüdür (θ = 0°); sonra ikinci motor ters çevrilerek kuvvetler zıt yönlü (θ = 180°) yapılıyor. Bileşke kuvvetin büyüklüğü kaç N azalır?",
            "A boat runs with one motor exerting {F1} N and the other {F2} N. At first the two forces point in the same direction (θ = 0°); then the second motor is reversed so the forces are opposite (θ = 180°). By how many N does the magnitude of the resultant force decrease?",
            "Ein Boot fährt mit zwei Motoren, der eine übt {F1} N, der andere {F2} N aus. Zuerst zeigen beide Kräfte in dieselbe Richtung (θ = 0°); dann wird der zweite Motor umgekehrt, sodass die Kräfte entgegengesetzt sind (θ = 180°). Um wie viel N nimmt der Betrag der resultierenden Kraft ab?")),
          steps: X((w) => [
            w("θ = 0° iken R₁ = F₁ + F₂ = {=F1+F2} N; θ = 180° iken R₂ = F₁ − F₂ = {=F1-F2} N.", "At θ = 0°, R₁ = F₁ + F₂ = {=F1+F2} N; at θ = 180°, R₂ = F₁ − F₂ = {=F1-F2} N.", "Bei θ = 0° ist R₁ = F₁ + F₂ = {=F1+F2} N; bei θ = 180° ist R₂ = F₁ − F₂ = {=F1-F2} N."),
            w("Azalma: R₁ − R₂ = 2F₂ = {R} N.", "Decrease: R₁ − R₂ = 2F₂ = {R} N.", "Abnahme: R₁ − R₂ = 2F₂ = {R} N."),
          ]),
        },
        { // k4 nehirde tekne: yer hızı en çok S, en az D → akıntı = (S − D) / 2
          vars: {
            vb: { values: [8, 10, 12] }, vc: { values: [2, 3, 4] },
            S: "vb + vc", D: "vb - vc", R: "vc",
            d1: "vb", d2: "S - D", d3: "D", d4: "S",
          },
          where: ["vb - vc >= 4", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "m/s",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.line(10, 34, 330, 34), f.line(10, 150, 330, 150), f.text(168, 20, FC(f, "kıyı", "bank", "Ufer"), { cls: "mut" }), f.text(168, 164, FC(f, "kıyı", "bank", "Ufer"), { cls: "mut" }));
            for (const x of [20, 128, 236]) okEt(f, s, x, 52, 0, 38, "", { cls: "ln" });
            s.add(f.text(168, 70, FC(f, "akıntı (v_a = ?)", "current (v_a = ?)", "Strömung (v_a = ?)"), { size: 11, halo: true }));
            s.add(f.poly([[92, 122], [162, 122], [178, 108], [92, 108]], "obj"));
            okEt(f, s, 178, 115, 0, 60, "v_t", { dx: 14, dy: 0 });
            s.add(f.text(130, 138, FC(f, "tekne (suya göre)", "boat (rel. to water)", "Boot (zum Wasser)"), { size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Bir nehirde akıntının hızı sabittir. Suya göre sabit süratli bir tekne nehirde ilerlerken yönünü değiştirerek kıyıya göre aldığı hızın büyüklüğünü ölçüyor: en büyük değer {S} m/s, en küçük değer {D} m/s bulunuyor. Akıntının hızı kaç m/s'dir?",
            "The current of a river has a constant velocity. A boat moving at constant speed relative to the water changes its heading and measures the magnitude of its velocity relative to the bank: the largest value is {S} m/s and the smallest is {D} m/s. What is the speed of the current, in m/s?",
            "In einem Fluss ist die Strömungsgeschwindigkeit konstant. Ein Boot mit konstantem Tempo relativ zum Wasser ändert seinen Kurs und misst den Betrag seiner Geschwindigkeit relativ zum Ufer: größter Wert {S} m/s, kleinster Wert {D} m/s. Wie groß ist die Strömungsgeschwindigkeit in m/s?")),
          steps: X((w) => [
            w("En büyük değerde tekne akıntıyla aynı yönde (v_t + v_a = {S}), en küçük değerde akıntıya karşı (v_t − v_a = {D}) gidiyordur.", "The largest value is with the current (v_b + v_c = {S}), the smallest against it (v_b − v_c = {D}).", "Der größte Wert gilt mit der Strömung (v_B + v_S = {S}), der kleinste gegen sie (v_B − v_S = {D})."),
            w("Taraf tarafa çıkarılır: 2v_a = {S} − {D} → v_a = {R} m/s.", "Subtracting: 2v_c = {S} − {D} → v_c = {R} m/s.", "Subtraktion: 2v_S = {S} − {D} → v_S = {R} m/s."),
          ]),
        },
        { // k5 ızgarada iki vektör: bileşkenin alabileceği tam sayı değerlerinin sayısı
          vars: {
            am: { values: [1, 2, 3] }, bv: { values: [0, 1] },
            ax: "3 * am", ay: "4 * am", bx: "if(bv == 0, 5, 8)", by: "if(bv == 0, 12, 15)",
            A: "5 * am", B: "if(bv == 0, 13, 17)",
            R: "2 * min(A, B) + 1",
            d1: "2 * min(A, B)", d2: "A + B + 1", d3: "A + B - abs(A - B) + 3", d4: "abs(A - B) + 1",
          },
          where: [...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const c = 10, rows = v.by + 1, cols = v.bx + v.ax + 1;
            const s = f.svg(Math.max(340, cols * c + 40), rows * c + 36);
            s.add(f.vektorIzgara({ x: 14, y: 8, cols, rows, c, vektorler: [["K", v.bx, rows, v.ax, v.ay], ["L", v.bx, rows, -v.bx, v.by]], olcek: FC(f, "1 kare = 1 N", "1 square = 1 N", "1 Kästchen = 1 N") }));
            return s;
          },
          text: X((w) => w("Şekildeki kareli zeminde, aynı noktadan çıkan K ve L kuvvet vektörleri gösterilmiştir. K ve L'nin aralarındaki açı değiştirilirse bileşkenin büyüklüğü tam sayı (N) olarak kaç farklı değer alabilir? (Vektörlerin büyüklüğü kareler sayılarak bulunur.)",
            "The squared grid shows force vectors K and L starting from the same point. If the angle between K and L is varied, how many different whole-number values (in N) can the magnitude of the resultant take? (Find the magnitudes by counting squares.)",
            "Im Karogitter sind die von einem Punkt ausgehenden Kraftvektoren K und L gezeichnet. Wird der Winkel zwischen K und L verändert, wie viele verschiedene ganzzahlige Werte (in N) kann der Betrag der Resultierenden annehmen? (Die Beträge ergeben sich durch Abzählen der Kästchen.)")),
          steps: X((w) => [
            w("Büyüklükler: |K| = √({ax}² + {ay}²) = {A} N, |L| = √({bx}² + {by}²) = {B} N.", "Magnitudes: |K| = √({ax}² + {ay}²) = {A} N, |L| = √({bx}² + {by}²) = {B} N.", "Beträge: |K| = √({ax}² + {ay}²) = {A} N, |L| = √({bx}² + {by}²) = {B} N."),
            w("Bileşke |{B} − {A}| = {=abs(B-A)} N ile {=A+B} N arasında değişir; bu aralıktaki tam sayıların adedi {=A+B} − {=abs(B-A)} + 1 = {R}.", "The resultant varies between |{B} − {A}| = {=abs(B-A)} N and {=A+B} N; the number of whole numbers in this range is {=A+B} − {=abs(B-A)} + 1 = {R}.", "Die Resultierende liegt zwischen |{B} − {A}| = {=abs(B-A)} N und {=A+B} N; die Anzahl der ganzen Zahlen darin ist {=A+B} − {=abs(B-A)} + 1 = {R}."),
          ]),
        },
      ],
    });
  }

  // ======================================================================================================
  // 2) fiz11-vektor-agirlik-bilesenleri-orta — ağırlığın eğik düzleme paralel ve dik bileşenleri
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const SIN = (t) => `if(${t} == 37, 0.6, if(${t} == 53, 0.8, 0.5))`;
    const COS = (t) => `if(${t} == 37, 0.8, if(${t} == 53, 0.6, 0.866))`;
    // eğik düzlem + blok (yon 1: tepe sağda; −1: tepe solda); blok etiketi bloğun dışında (yukarı-yana), halo ile
    const Lf = (a, mx = 150) => Math.min(mx, Math.round(112 / Math.tan(a * RAD)));
    const eg = (f, s, x, yb, aci, et, blok, o = {}) => {
      const L = o.L || Lf(aci), a = aci * RAD, yon = o.yon || 1, sr = o.s || 0.55, base = { x, yb, L, aci, yon };
      s.add(f.egikDuzlem({ ...base, zemin: true, aciEt: aci + "°", blok: { s: sr, w: 34, h: 22 } }));
      if (blok) {
        const [px, py] = f.egikNokta(base, sr), nx = (yon > 0 ? -1 : 1) * Math.sin(a), ny = -Math.cos(a);
        s.add(f.text(px + nx * 40 + (yon > 0 ? -4 : 4), py + ny * 40, blok, { halo: true, size: 11, a: yon > 0 ? "end" : "start" }));
      }
      if (et) s.add(f.text(x + L / 2, yb + 24, et, { cls: "mut", size: 11 }));
    };
    QB.add({
      id: "fiz11-vektor-agirlik-bilesenleri-orta", subject: "fizik", topic: "vektor", grade: 11, level: 2,
      aile: "aile45-vektor-agirlik",
      celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 kar yamacında kızak: yüzeye paralel bileşen
          vars: {
            m: { values: [30, 40, 50, 60] }, th: { values: [37, 53] },
            R: "10 * m * " + SIN("th"),
            d1: "10 * m * " + COS("th"), d2: "10 * m", d3: "m * " + SIN("th"), d4: "10 * m * if(th == 37, 0.75, 4 / 3)",
          },
          where: [TAM("R"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const L = Lf(v.th), yb = L * Math.tan(v.th * RAD) + 26, s = f.svg(340, yb + 40); eg(f, s, 90, yb, v.th, FC(f, "kar yamacı", "snow slope", "Schneehang"), "m = " + f.n(v.m) + " kg", { L }); return s; },
          text: X((w) => w("Bir çocuk ile kızağının toplam kütlesi {m} kg'dır. Kızak, yatayla {th}° açı yapan kar yamacında duruyor (g = 10 m/s²; sin37° = cos53° = 0,6; sin53° = cos37° = 0,8). Ağırlığın yamaç yüzeyine paralel bileşeni kaç N'dur?",
            "A child and the sled have a total mass of {m} kg. The sled rests on a snow slope that makes an angle of {th}° with the horizontal (g = 10 m/s²; sin37° = cos53° = 0.6; sin53° = cos37° = 0.8). What is the component of the weight parallel to the slope, in N?",
            "Ein Kind und sein Schlitten haben zusammen die Masse {m} kg. Der Schlitten steht an einem Schneehang, der mit der Horizontalen {th}° einschließt (g = 10 m/s²; sin37° = cos53° = 0,6; sin53° = cos37° = 0,8). Wie groß ist die Komponente der Gewichtskraft parallel zum Hang in N?")),
          steps: X((w) => [
            w("Ağırlık W = m·g = {=10*m} N. Ağırlık, yamaca paralel ve dik iki bileşene ayrılır; paralel bileşen W·sin{th}°'dir.", "Weight W = m·g = {=10*m} N. It is resolved into components parallel and perpendicular to the slope; the parallel one is W·sin{th}°.", "Gewichtskraft W = m·g = {=10*m} N. Sie wird in Komponenten parallel und senkrecht zum Hang zerlegt; die parallele ist W·sin{th}°."),
            w("W∥ = {=10*m} · {if:th == 37|0,6|0,8} = {R} N.", "W∥ = {=10*m} · {if:th == 37|0.6|0.8} = {R} N.", "W∥ = {=10*m} · {if:th == 37|0,6|0,8} = {R} N."),
          ]),
        },
        { // k2 çatıda kar (ters): dik bileşen N verilir → kütle
          vars: {
            m: { values: [20, 30, 40, 50, 60] }, th: { values: [37, 53] },
            Nd: "10 * m * " + COS("th"), R: "m",
            d1: "Nd / 10", d2: "Nd / (10 * " + SIN("th") + ")", d3: "Nd * " + COS("th") + " / 10", d4: "Nd / " + COS("th"),
          },
          where: [TAM("Nd"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "kg",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => { const L = Lf(v.th), yb = L * Math.tan(v.th * RAD) + 26, s = f.svg(340, yb + 40); eg(f, s, 60, yb, v.th, FC(f, "çatı", "roof", "Dach"), FC(f, "kar: ?", "snow: ?", "Schnee: ?"), { yon: -1, L }); return s; },
          text: X((w) => w("Yatayla {th}° açı yapan düz bir çatının üzerinde kar birikmiştir. Karın ağırlığının çatı yüzeyine dik bileşeni {Nd} N olduğuna göre karın kütlesi kaç kg'dır? (g = 10 m/s²; sin37° = cos53° = 0,6; sin53° = cos37° = 0,8)",
            "Snow has piled up on a flat roof inclined at {th}° to the horizontal. If the component of the snow's weight perpendicular to the roof is {Nd} N, what is the mass of the snow in kg? (g = 10 m/s²; sin37° = cos53° = 0.6; sin53° = cos37° = 0.8)",
            "Auf einem ebenen Dach, das {th}° gegen die Horizontale geneigt ist, liegt Schnee. Die Komponente der Gewichtskraft des Schnees senkrecht zum Dach beträgt {Nd} N. Wie groß ist die Masse des Schnees in kg? (g = 10 m/s²; sin37° = cos53° = 0,6; sin53° = cos37° = 0,8)")),
          steps: X((w) => [
            w("Yüzeye dik bileşen W·cos{th}° = m·g·cos{th}° = {Nd} N.", "The perpendicular component is W·cos{th}° = m·g·cos{th}° = {Nd} N.", "Die Normalkomponente ist W·cos{th}° = m·g·cos{th}° = {Nd} N."),
            w("m = {Nd} / (10 · {if:th == 37|0,8|0,6}) = {R} kg.", "m = {Nd} / (10 · {if:th == 37|0.8|0.6}) = {R} kg.", "m = {Nd} / (10 · {if:th == 37|0,8|0,6}) = {R} kg."),
          ]),
        },
        { // k3 rampadaki kasa: bileşenler verilir → ağırlık
          vars: {
            kk: { values: [2, 3, 4] }, p: { values: [0, 1] },
            par: "10 * kk * if(p == 0, 3, 4)", perp: "10 * kk * if(p == 0, 4, 3)", th: "if(p == 0, 37, 53)",
            R: "50 * kk",
            d1: "par + perp", d2: "abs(par - perp)", d3: "(par + perp) / 2", d4: "max(par, perp)",
          },
          where: [...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const L = Lf(v.th), x0 = 80, yb = L * Math.tan(v.th * RAD) + 30, s = f.svg(340, yb + 40), o = { x: x0, yb, L, aci: v.th, yon: 1 }, a = v.th * RAD, k = 1.4 / v.kk;
            s.add(f.egikDuzlem({ ...o, zemin: true, aciEt: v.th + "°", blok: { s: 0.55, w: 34, h: 22 } }));
            const [px, py] = f.egikNokta(o, 0.55), cx = px - 11 * Math.sin(a), cy = py - 11 * Math.cos(a);
            const [qx, qy] = okEt(f, s, cx, cy, 180 + v.th, k * v.par, null);
            s.add(f.text(qx - 6, qy - 12, "W∥ = " + f.n(v.par) + " N", { halo: true, size: 11, a: "end" }));
            const tx = cx + k * v.perp * Math.sin(a), ty = cy + k * v.perp * Math.cos(a);
            s.add(f.arrow(cx, cy, tx, ty, "acc"), f.text(x0 + L + 8, ty, "W⊥ = " + f.n(v.perp) + " N", { halo: true, size: 11, a: "start" }));
            s.add(f.text(x0 + L / 2, yb + 24, FC(f, "yükleme rampası", "loading ramp", "Laderampe"), { cls: "mut", size: 11 }));
            return s;
          },
          text: X((w) => w("Bir kamyonun yükleme rampasında duran kasanın ağırlığı, rampa yüzeyine paralel ve dik iki bileşene ayrılmıştır. Paralel bileşen {par} N, dik bileşen {perp} N olduğuna göre kasanın ağırlığı kaç N'dur?",
            "The weight of a crate resting on a truck's loading ramp is resolved into components parallel and perpendicular to the ramp surface. The parallel component is {par} N and the perpendicular component is {perp} N. What is the weight of the crate, in N?",
            "Die Gewichtskraft einer Kiste auf der Laderampe eines Lkw wird in Komponenten parallel und senkrecht zur Rampe zerlegt. Die Parallelkomponente beträgt {par} N, die Normalkomponente {perp} N. Wie groß ist die Gewichtskraft der Kiste in N?")),
          steps: X((w) => [
            w("İki bileşen birbirine diktir; ağırlık bunların bileşkesidir: W² = W∥² + W⊥².", "The two components are perpendicular; the weight is their resultant: W² = W∥² + W⊥².", "Die beiden Komponenten stehen senkrecht aufeinander; die Gewichtskraft ist ihre Resultierende: W² = W∥² + W⊥²."),
            w("W = √({par}² + {perp}²) = {R} N.", "W = √({par}² + {perp}²) = {R} N.", "W = √({par}² + {perp}²) = {R} N."),
          ]),
        },
        { // k4 durum değişimi: rampa eğimi artırılıyor → paralel bileşendeki artış
          vars: {
            m: { values: [25, 35, 45, 60, 75] }, q: { values: [0, 1, 2] },
            a1: "if(q == 0, 37, 30)", a2: "if(q == 2, 37, 53)",
            s1: "if(q == 0, 0.6, 0.5)", s2: "if(q == 2, 0.6, 0.8)",
            R: "10 * m * (s2 - s1)",
            d1: "10 * m * s2", d2: "10 * m * s1", d3: "10 * m * (s1 + s2)", d4: "m * (s2 - s1)",
          },
          where: [TAM("R"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const L1 = Lf(v.a1, 120), L2 = Lf(v.a2, 120), yb = Math.max(L1 * Math.tan(v.a1 * RAD), L2 * Math.tan(v.a2 * RAD)) + 26, s = f.svg(340, yb + 40);
            eg(f, s, 32, yb, v.a1, FC(f, "önce", "before", "vorher"), "m = " + f.n(v.m) + " kg", { L: L1 });
            eg(f, s, 190, yb, v.a2, FC(f, "sonra", "after", "nachher"), "m = " + f.n(v.m) + " kg", { L: L2 });
            return s;
          },
          text: X((w) => w("Bir depoda {m} kg'lık kasa, eğimi ayarlanabilen bir rampada duruyor. Rampanın eğimi {a1}°'den {a2}°'ye çıkarılıyor. Kasanın ağırlığının rampa yüzeyine paralel bileşeni kaç N artar? (g = 10 m/s²; sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)",
            "A crate of {m} kg rests on a ramp whose inclination can be adjusted in a warehouse. The inclination is raised from {a1}° to {a2}°. By how many N does the component of the crate's weight parallel to the ramp increase? (g = 10 m/s²; sin30° = 0.5; sin37° = 0.6; sin53° = 0.8)",
            "In einem Lager steht eine Kiste von {m} kg auf einer Rampe mit verstellbarer Neigung. Die Neigung wird von {a1}° auf {a2}° erhöht. Um wie viel N nimmt die Komponente der Gewichtskraft parallel zur Rampe zu? (g = 10 m/s²; sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)")),
          steps: X((w) => [
            w("W = m·g = {=10*m} N. Paralel bileşen W·sinθ: önce {=10*m*s1} N, sonra {=10*m*s2} N.", "W = m·g = {=10*m} N. Parallel component W·sinθ: before {=10*m*s1} N, after {=10*m*s2} N.", "W = m·g = {=10*m} N. Parallelkomponente W·sinθ: vorher {=10*m*s1} N, nachher {=10*m*s2} N."),
            w("Artış: {=10*m*s2} − {=10*m*s1} = {R} N.", "Increase: {=10*m*s2} − {=10*m*s1} = {R} N.", "Zunahme: {=10*m*s2} − {=10*m*s1} = {R} N."),
          ]),
        },
        { // k5 iki eğik düzlem: paralel bileşenler eşit → m₂
          vars: {
            m1: { values: [16, 24, 30, 32, 40, 48, 60] }, p: { values: [0, 1] },
            t1: "if(p == 0, 30, 37)", t2: "if(p == 0, 53, 30)",
            sn1: "if(p == 0, 0.5, 0.6)", sn2: "if(p == 0, 0.8, 0.5)",
            R: "m1 * sn1 / sn2",
            d1: "m1", d2: "m1 * sn2 / sn1", d3: "m1 * sn2", d4: "m1 * sn1",
          },
          where: [TAM("R"), "R != m1", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0, unit: "kg",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const L1 = Lf(v.t1, 120), L2 = Lf(v.t2, 120), yb = Math.max(L1 * Math.tan(v.t1 * RAD), L2 * Math.tan(v.t2 * RAD)) + 26, s = f.svg(340, yb + 40);
            eg(f, s, 30, yb, v.t1, "K", "m_1 = " + f.n(v.m1) + " kg", { L: L1 });
            eg(f, s, 190, yb, v.t2, "L", "m_2 = ?", { yon: -1, L: L2 });
            return s;
          },
          text: X((w) => w("K ve L eğik düzlemleri yatayla sırasıyla {t1}° ve {t2}° açı yapıyor. K düzlemindeki m<sub>1</sub> = {m1} kg kütleli cisim ile L düzlemindeki m<sub>2</sub> kütleli cismin ağırlıklarının düzlemlere paralel bileşenleri eşit olduğuna göre m<sub>2</sub> kaç kg'dır? (sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)",
            "Inclined planes K and L make angles of {t1}° and {t2}° with the horizontal, respectively. The weights of body m<sub>1</sub> = {m1} kg on K and body m<sub>2</sub> on L have equal components parallel to their planes. What is m<sub>2</sub> in kg? (sin30° = 0.5; sin37° = 0.6; sin53° = 0.8)",
            "Die schiefen Ebenen K und L schließen mit der Horizontalen {t1}° bzw. {t2}° ein. Die Gewichtskräfte des Körpers m<sub>1</sub> = {m1} kg auf K und des Körpers m<sub>2</sub> auf L haben gleich große Komponenten parallel zu ihren Ebenen. Wie groß ist m<sub>2</sub> in kg? (sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)")),
          steps: X((w) => [
            w("Paralel bileşenler eşit: m₁·g·sin{t1}° = m₂·g·sin{t2}°.", "Equal parallel components: m₁·g·sin{t1}° = m₂·g·sin{t2}°.", "Gleiche Parallelkomponenten: m₁·g·sin{t1}° = m₂·g·sin{t2}°."),
            w("m₂ = {m1} · {sn1} / {sn2} = {R} kg.", "m₂ = {m1} · {sn1} / {sn2} = {R} kg.", "m₂ = {m1} · {sn1} / {sn2} = {R} kg."),
          ]),
        },
      ],
    });
  }

  // ======================================================================================================
  // 3) fiz11-vektor-ucuca-yol-orta — uç uca ekleme (zincir) ile yer değiştirme; kareli zeminde okuma
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const olc = (f, s, ters) => ters ? FC(f, "1 kare = ? m", "1 square = ? m", "1 Kästchen = ? m") : FC(f, "1 kare = " + f.n(s) + " m", "1 square = " + f.n(s) + " m", "1 Kästchen = " + f.n(s) + " m");
    QB.add({
      id: "fiz11-vektor-ucuca-yol-orta", subject: "fizik", topic: "vektor", grade: 11, level: 2,
      aile: "aile45-vektor-ucuca",
      celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1 robot süpürge: doğu a, kuzey b, batı c → başlangıca uzaklık
          vars: {
            a: { values: [8, 9, 10, 11] }, c: { values: [2, 3, 4, 5, 6] }, b: { values: [4, 6, 8, 12] }, s: { values: [10, 20, 50] },
            R: "sqrt((a - c) * (a - c) + b * b) * s",
            d1: "(a + b + c) * s", d2: "(a - c + b) * s", d3: "sqrt((a + c) * (a + c) + b * b) * s", d4: "sqrt(a * a + b * b) * s",
          },
          where: [TAM("R"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => izg(f, v.a + 2, v.b + 2, 12, [["K", v.a, 0], ["L", 0, v.b], ["M", -v.c, 0]], 1, v.b + 1, olc(f, v.s)),
          text: X((w) => w("Bir robot süpürge, kareli zemin üzerinde şekildeki K, L ve M yollarını sırayla izleyerek duruyor (her kare kenarı {s} m'dir). Robotun durduğu nokta başlangıç noktasından kaç m uzaktadır?",
            "A robot vacuum cleaner follows paths K, L and M shown on a squared floor in turn and stops (each square side is {s} m). How far, in m, is the stopping point from the starting point?",
            "Ein Saugroboter folgt nacheinander den im Karogitter gezeichneten Wegen K, L und M und bleibt stehen (jede Kästchenseite ist {s} m). Wie weit ist der Haltepunkt vom Startpunkt entfernt, in m?")),
          steps: X((w) => [
            w("Uç uca eklenince net yer değiştirme: yatayda {a} − {c} = {=a-c} kare, düşeyde {b} kare.", "Adding the legs head to tail: net displacement is {a} − {c} = {=a-c} squares horizontally and {b} squares vertically.", "Beim Aneinanderreihen: Netto-Verschiebung {a} − {c} = {=a-c} Kästchen horizontal und {b} Kästchen vertikal."),
            w("Büyüklük: √({=a-c}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b)} kare = {=sqrt((a-c)*(a-c)+b*b)} · {s} = {R} m.", "Magnitude: √({=a-c}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b)} squares = {=sqrt((a-c)*(a-c)+b*b)} · {s} = {R} m.", "Betrag: √({=a-c}² + {b}²) = {=sqrt((a-c)*(a-c)+b*b)} Kästchen = {=sqrt((a-c)*(a-c)+b*b)} · {s} = {R} m."),
          ]),
        },
        { // k2 drone: K doğu, L kuzey, M doğu, N güney → alınan yol − yer değiştirme
          vars: {
            a: { values: [2, 3, 4, 5] }, c: { values: [4, 5, 6] }, b: { values: [8, 9, 10, 12] }, d: { values: [2, 3, 4, 6, 7] }, s: { values: [5, 10, 20] },
            h: "sqrt((a + c) * (a + c) + (b - d) * (b - d))",
            R: "(a + b + c + d - h) * s",
            d1: "(a + b + c + d) * s", d2: "h * s", d3: "(a + c + b - d) * s", d4: "(a + b + c + d + h) * s",
          },
          where: [TAM("h"), "b > d", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => izg(f, v.a + v.c + 2, v.b + 2, 12, [["K", v.a, 0], ["L", 0, v.b], ["M", v.c, 0], ["N", 0, -v.d]], 1, v.b + 1, olc(f, v.s)),
          text: X((w) => w("Bir kargo dronu, kareli haritada şekildeki K, L, M ve N yollarını sırayla izleyerek teslimat noktasına ulaşıyor (her kare kenarı {s} m'dir). Dronun aldığı yol, başlangıç ve bitiş noktaları arasındaki yer değiştirmenin büyüklüğünden kaç m fazladır?",
            "A cargo drone reaches the delivery point by following paths K, L, M and N in turn on a squared map (each square side is {s} m). By how many metres is the distance travelled greater than the magnitude of the displacement between the start and end points?",
            "Eine Lieferdrohne erreicht den Zielpunkt, indem sie nacheinander den Wegen K, L, M und N auf einer Karo-Karte folgt (jede Kästchenseite ist {s} m). Um wie viele Meter ist die zurückgelegte Strecke größer als der Betrag der Verschiebung zwischen Start und Ziel?")),
          steps: X((w) => [
            w("Alınan yol: ({a} + {b} + {c} + {d}) kare = {=a+b+c+d} kare. Net yer değiştirme: yatayda {=a+c}, düşeyde {=b-d} kare → √({=a+c}² + {=b-d}²) = {h} kare.", "Distance: ({a} + {b} + {c} + {d}) squares = {=a+b+c+d} squares. Net displacement: {=a+c} horizontally, {=b-d} vertically → √({=a+c}² + {=b-d}²) = {h} squares.", "Strecke: ({a} + {b} + {c} + {d}) Kästchen = {=a+b+c+d} Kästchen. Netto-Verschiebung: {=a+c} horizontal, {=b-d} vertikal → √({=a+c}² + {=b-d}²) = {h} Kästchen."),
            w("Fark: ({=a+b+c+d} − {h}) · {s} = {R} m.", "Difference: ({=a+b+c+d} − {h}) · {s} = {R} m.", "Differenz: ({=a+b+c+d} − {h}) · {s} = {R} m."),
          ]),
        },
        { // k3 durum değişimi: 2. etaptan 3. etaba geçişte başlangıca uzaklığın artışı
          vars: {
            a: { values: [5, 6, 8, 9] }, c: { values: [4, 7, 9, 11, 12] }, b: { values: [8, 12, 15] }, s: { values: [10, 20] },
            h2: "sqrt(a * a + b * b)", h3: "sqrt((a + c) * (a + c) + b * b)",
            R: "(h3 - h2) * s",
            d1: "h3 * s", d2: "h2 * s", d3: "c * s", d4: "(h3 + h2) * s",
          },
          where: [TAM("h2"), TAM("h3"), ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => izg(f, v.a + v.c + 2, v.b + 2, 10, [["K", v.a, 0], ["L", 0, v.b], ["M", v.c, 0]], 1, v.b + 1, olc(f, v.s)),
          text: X((w) => w("Bir kaşif, kareli haritada şekildeki K, L ve M yollarını sırayla yürüyor (her kare kenarı {s} m'dir). Kaşifin başlangıç noktasına olan uzaklığı, K ve L yollarını bitirdiğinde ile M yolunu da bitirdiğinde karşılaştırılıyor. Başlangıç noktasına uzaklık M yolunda kaç m artmıştır?",
            "An explorer walks paths K, L and M in turn on a squared map (each square side is {s} m). The explorer's distance from the starting point after finishing K and L is compared with the distance after also finishing M. By how many metres has the distance from the start increased during M?",
            "Ein Entdecker geht nacheinander die Wege K, L und M auf einer Karo-Karte (jede Kästchenseite ist {s} m). Sein Abstand vom Startpunkt nach K und L wird mit dem Abstand nach zusätzlichem M verglichen. Um wie viele Meter hat der Abstand vom Start während M zugenommen?")),
          steps: X((w) => [
            w("K ve L sonunda uzaklık √({a}² + {b}²) = {h2} kare; M sonunda √({=a+c}² + {b}²) = {h3} kare.", "After K and L the distance is √({a}² + {b}²) = {h2} squares; after M it is √({=a+c}² + {b}²) = {h3} squares.", "Nach K und L beträgt der Abstand √({a}² + {b}²) = {h2} Kästchen; nach M ist er √({=a+c}² + {b}²) = {h3} Kästchen."),
            w("Artış: ({h3} − {h2}) · {s} = {R} m.", "Increase: ({h3} − {h2}) · {s} = {R} m.", "Zunahme: ({h3} − {h2}) · {s} = {R} m."),
          ]),
        },
        { // k4 ters: yer değiştirme verilir → kare kenarı
          vars: {
            a: { values: [3, 4, 6, 8] }, b: { values: [8, 9, 10, 12] }, d: { values: [2, 4, 5, 6] }, R: { values: [5, 10, 20, 25] },
            h: "sqrt(a * a + (b - d) * (b - d))", Rm: "h * R",
            d1: "Rm / (a + b + d)", d2: "Rm / (a + b - d)", d3: "Rm / (b - d)", d4: "Rm / a",
          },
          where: [TAM("h"), "b > d", ...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => izg(f, v.a + 2, v.b + 2, 12, [["K", 0, v.b], ["L", v.a, 0], ["M", 0, -v.d]], 1, v.b + 1, olc(f, 0, true)),
          text: X((w) => w("Bir dağcı, kareli haritada şekildeki K, L ve M yollarını sırayla izleyerek kamp alanına varıyor. Haritada bir karenin kenarı gerçekte kaç m'dir? (Dağcının başlangıç noktasına göre yer değiştirmesinin büyüklüğü {Rm} m'dir.)",
            "A mountaineer reaches the camp by following paths K, L and M in turn on a squared map. How many metres does the side of one square represent in reality? (The magnitude of the mountaineer's displacement from the starting point is {Rm} m.)",
            "Ein Bergsteiger erreicht das Lager, indem er nacheinander den Wegen K, L und M auf einer Karo-Karte folgt. Wie viele Meter stellt die Seite eines Kästchens in Wirklichkeit dar? (Der Betrag der Verschiebung vom Startpunkt beträgt {Rm} m.)")),
          steps: X((w) => [
            w("Haritada net yer değiştirme: yatayda {a}, düşeyde {b} − {d} = {=b-d} kare → √({a}² + {=b-d}²) = {h} kare.", "On the map the net displacement is {a} squares horizontally and {b} − {d} = {=b-d} vertically → √({a}² + {=b-d}²) = {h} squares.", "Auf der Karte beträgt die Netto-Verschiebung {a} Kästchen horizontal und {b} − {d} = {=b-d} vertikal → √({a}² + {=b-d}²) = {h} Kästchen."),
            w("Bir kare = {Rm} / {h} = {R} m.", "One square = {Rm} / {h} = {R} m.", "Ein Kästchen = {Rm} / {h} = {R} m."),
          ]),
        },
        { // k5 iki güzergâh: L biçimli yol (K + L) ile doğrudan yol (M) → yol farkı
          vars: {
            kk: { values: [1, 2, 3] }, p: { values: [0, 1] }, s: { values: [10, 20, 50] },
            a: "kk * if(p == 0, 3, 4)", b: "kk * if(p == 0, 4, 3)", h: "5 * kk",
            R: "(a + b - h) * s",
            d1: "(a + b) * s", d2: "h * s", d3: "(a + b + h) * s", d4: "abs(a - b) * s",
          },
          where: [...FARK("R", "d1", "d2", "d3", "d4")],
          answer: "R", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => izg(f, v.a + 2, v.b + 2, v.b > 9 ? 11 : 13, [["K", v.a, 0], ["L", 0, v.b]], 1, v.b + 1, olc(f, v.s), [["M", 1, v.b + 1, v.a, v.b]]),
          text: X((w) => w("İki arkadaş, kareli haritada aynı başlangıç noktasından aynı varış noktasına gidiyor (her kare kenarı {s} m'dir). Biri K ve L yolunu, diğeri M yolunu kullanıyor. K ve L yolunu kullanan arkadaş, M yolunu kullanandan kaç m fazla yol alır?",
            "Two friends go from the same starting point to the same destination on a squared map (each square side is {s} m). One takes path K and then L, the other takes path M. By how many metres is the first friend's route longer than the second's?",
            "Zwei Freunde gehen auf einer Karo-Karte vom selben Startpunkt zum selben Ziel (jede Kästchenseite ist {s} m). Einer geht den Weg K und dann L, der andere den Weg M. Um wie viele Meter ist die Strecke des Ersten länger als die des Zweiten?")),
          steps: X((w) => [
            w("K + L yolu: ({a} + {b}) kare = {=a+b} kare. M yolu (doğrudan, hipotenüs): √({a}² + {b}²) = {h} kare.", "Route K + L: ({a} + {b}) squares = {=a+b} squares. Route M (direct, hypotenuse): √({a}² + {b}²) = {h} squares.", "Weg K + L: ({a} + {b}) Kästchen = {=a+b} Kästchen. Weg M (direkt, Hypotenuse): √({a}² + {b}²) = {h} Kästchen."),
            w("Fark: ({=a+b} − {h}) · {s} = {R} m.", "Difference: ({=a+b} − {h}) · {s} = {R} m.", "Differenz: ({=a+b} − {h}) · {s} = {R} m."),
          ]),
        },
      ],
    });
  }
})();
