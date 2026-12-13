// FİZİK · elektrik alan (11. sınıf) — aile 30: açık uçlu iki kalıp (iki noktasal yükün bileşke alanı; düzgün alanda yüklü parçacığın ivmesi).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile30.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC, L3 } = QB.ORTAK;

  // ---------- Aile "ealan-iki-yuk-bileske" (11 | elektrik alan, açık uçlu): iki noktasal yükün bir noktadaki alanı ----------
  {
    // yüzde yük işareti: s2 = +1 / −1; konumlar cm, ölçekli. o: {yerler(v) → {K: [x, y], L: [x, y], P: [x, y]}, sc}
    const yukFig = (o) => (v, f) => {
      const s = f.svg(340, 172), ox = 40, oy = o.oy || 90, X = (c) => ox + c * o.sc, Y = (c) => oy - c * o.sc, y = o.yerler(v);
      s.add(f.yuk(X(y.K[0]), Y(y.K[1]), 1, { yaziCls: "b", r: 11, et: "" }), f.yuk(X(y.L[0]), Y(y.L[1]), v.s2, { yaziCls: "b", r: 11, et: "" }));
      s.add(f.text(X(y.K[0]), Y(y.K[1]) - 22, "K", { cls: "b", halo: true }), f.text(X(y.L[0]), Y(y.L[1]) - 22, "L", { cls: "b", halo: true }));
      s.add(f.dot(X(y.P[0]), Y(y.P[1]), 3.5), f.text(X(y.P[0]) + 8, Y(y.P[1]) - 12, "P", { cls: "b", halo: true, a: "start" }));
      (o.olcu || []).forEach((q) => s.add(q(f, v, X, Y, y)));
      s.add(f.text(16, 14, "q_K = " + f.$("q1") + " μC,  q_L = " + (v.s2 < 0 ? "−" : "+") + f.$("q2") + " μC", { cls: "mut", a: "start" }));
      return s;
    };
    const ek = { E1: "90000 * q1 / (r1 * r1)", E2: "90000 * q2 / (r2 * r2)" };
    QB.add({
      id: "yazili-ealan-iki-yuk-bileske-nokta", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
      aile: "ealan-iki-yuk-bileske",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "kN/C", answer: "E1", decimals: 1,
          text: L3("Yalnız K yükünün P noktasında oluşturduğu elektrik alanın büyüklüğü kaç kN/C'dur? (k = 9·10<sup>9</sup> N·m²/C²)", "What is the magnitude of the electric field that charge K alone produces at point P, in kN/C? (k = 9·10<sup>9</sup> N·m²/C²)", "Wie groß ist der Betrag des elektrischen Feldes, das die Ladung K allein im Punkt P erzeugt, in kN/C? (k = 9·10<sup>9</sup> N·m²/C²)"),
          solution: L3("E<sub>K</sub> = k·q<sub>K</sub> / r<sub>K</sub>² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> / ({=r1/100:2})² = {=E1*1000:0} N/C = {E1} kN/C.", "E<sub>K</sub> = k·q<sub>K</sub> / r<sub>K</sub>² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> / ({=r1/100:2})² = {=E1*1000:0} N/C = {E1} kN/C.", "E<sub>K</sub> = k·q<sub>K</sub> / r<sub>K</sub>² = 9·10<sup>9</sup> · {q1}·10<sup>−6</sup> / ({=r1/100:2})² = {=E1*1000:0} N/C = {E1} kN/C.") },
        { kind: "number", points: 2, unit: "kN/C", answer: "E2", decimals: 1,
          text: L3("Yalnız L yükünün P noktasında oluşturduğu elektrik alanın büyüklüğü kaç kN/C'dur?", "What is the magnitude of the electric field that charge L alone produces at point P, in kN/C?", "Wie groß ist der Betrag des elektrischen Feldes, das die Ladung L allein im Punkt P erzeugt, in kN/C?"),
          solution: L3("E<sub>L</sub> = k·q<sub>L</sub> / r<sub>L</sub>² = 9·10<sup>9</sup> · {q2}·10<sup>−6</sup> / ({=r2/100:2})² = {=E2*1000:0} N/C = {E2} kN/C.", "E<sub>L</sub> = k·q<sub>L</sub> / r<sub>L</sub>² = 9·10<sup>9</sup> · {q2}·10<sup>−6</sup> / ({=r2/100:2})² = {=E2*1000:0} N/C = {E2} kN/C.", "E<sub>L</sub> = k·q<sub>L</sub> / r<sub>L</sub>² = 9·10<sup>9</sup> · {q2}·10<sup>−6</sup> / ({=r2/100:2})² = {=E2*1000:0} N/C = {E2} kN/C.") },
        { kind: "number", points: 4, unit: "kN/C", answer: "En", decimals: 1,
          text: L3("P noktasındaki bileşke elektrik alanın büyüklüğü kaç kN/C'dur? (Her yükün alan yönünü (uzaklaşan/yaklaşan) belirleyiniz.)", "What is the magnitude of the resultant electric field at P, in kN/C? (Find the direction of each charge's field: away from or towards the charge.)", "Wie groß ist der Betrag des resultierenden elektrischen Feldes in P in kN/C? (Bestimme die Richtung des Feldes jeder Ladung: von der Ladung weg oder zu ihr hin.)"),
          partial: [{ points: 2, text: L3("Alan yönlerini doğru belirler ({if:kurgu == 5|birbirine dik|{if:kurgu == 1|zıt yönlü|{if:kurgu == 2|aynı yönlü|{if:kurgu == 3|aynı yönlü|zıt yönlü}}}}).", "Finds the field directions correctly ({if:kurgu == 5|perpendicular|{if:kurgu == 1|opposite|{if:kurgu == 2|the same|{if:kurgu == 3|the same|opposite}}}}).", "Bestimmt die Feldrichtungen richtig ({if:kurgu == 5|senkrecht zueinander|{if:kurgu == 1|entgegengesetzt|{if:kurgu == 2|gleichgerichtet|{if:kurgu == 3|gleichgerichtet|entgegengesetzt}}}}).") }],
          solution: L3("{if:kurgu == 5|PK ve PL doğruları birbirine dik olduğundan alanlar da birbirine diktir: E = √(E<sub>K</sub>² + E<sub>L</sub>²) = √({E1}² + {E2}²) = {En} kN/C.|{if:kurgu == 1|Aynı işaretli yüklerin arasındaki P noktasında iki alan zıt yönlüdür: E = {=max(E1,E2):1} − {=min(E1,E2):1} = {En} kN/C.|{if:kurgu == 2|Zıt işaretli yüklerin arasındaki P noktasında iki alan aynı yönlüdür: E = {E1} + {E2} = {En} kN/C.|{if:kurgu == 3|Aynı işaretli yüklerin dışındaki P noktasında iki alan aynı yönlüdür (ikisi de yükten uzaklaşır): E = {E1} + {E2} = {En} kN/C.|Zıt işaretli yüklerin dışındaki P noktasında iki alan zıt yönlüdür: E = {=max(E1,E2):1} − {=min(E1,E2):1} = {En} kN/C.}}}}", "{if:kurgu == 5|Since PK and PL are perpendicular, the fields are perpendicular too: E = √(E<sub>K</sub>² + E<sub>L</sub>²) = √({E1}² + {E2}²) = {En} kN/C.|{if:kurgu == 1|At P between like charges the two fields point in opposite directions: E = {=max(E1,E2):1} − {=min(E1,E2):1} = {En} kN/C.|{if:kurgu == 2|At P between unlike charges the two fields point the same way: E = {E1} + {E2} = {En} kN/C.|{if:kurgu == 3|At P outside two like charges the two fields point the same way (both away from the charges): E = {E1} + {E2} = {En} kN/C.|At P outside two unlike charges the two fields point in opposite directions: E = {=max(E1,E2):1} − {=min(E1,E2):1} = {En} kN/C.}}}}", "{if:kurgu == 5|Da PK und PL senkrecht zueinander stehen, sind auch die Felder senkrecht: E = √(E<sub>K</sub>² + E<sub>L</sub>²) = √({E1}² + {E2}²) = {En} kN/C.|{if:kurgu == 1|In P zwischen gleichnamigen Ladungen sind die beiden Felder entgegengesetzt gerichtet: E = {=max(E1,E2):1} − {=min(E1,E2):1} = {En} kN/C.|{if:kurgu == 2|In P zwischen ungleichnamigen Ladungen sind die beiden Felder gleichgerichtet: E = {E1} + {E2} = {En} kN/C.|{if:kurgu == 3|In P außerhalb zweier gleichnamiger Ladungen sind die Felder gleichgerichtet (beide von den Ladungen weg): E = {E1} + {E2} = {En} kN/C.|In P außerhalb zweier ungleichnamiger Ladungen sind die Felder entgegengesetzt gerichtet: E = {=max(E1,E2):1} − {=min(E1,E2):1} = {En} kN/C.}}}}") },
      ],
      scenarios: [
        { // k1 aynı işaretli yüklerin arası
          vars: { s2: 1, q1: { values: [2, 4, 6] }, q2: { values: [1, 2, 3, 8] }, r1: { values: [30, 40, 60] }, r2: { values: [30, 40, 60] }, ...ek, En: "abs(E1 - E2)" },
          where: ["E1 != E2"],
          figure: yukFig({ sc: 2.4, yerler: (v) => ({ K: [0, 0], L: [v.r1 + v.r2, 0], P: [v.r1, 0] }), olcu: [(f, v, X, Y) => f.dimH(X(0), X(v.r1), Y(0) + 34, "r_K = " + f.$("r1") + " cm", true, true), (f, v, X, Y) => f.dimH(X(v.r1), X(v.r1 + v.r2), Y(0) + 56, "r_L = " + f.$("r2") + " cm", true, true)] }),
          text: X((w) => w("Yalıtkan ayaklar üzerinde, birbirinden {=r1+r2} cm uzaktaki iki küçük küre eşit işaretle yüklenmiştir: K küresinin yükü +{q1} μC, L küresinin yükü +{q2} μC (noktasal yük kabul ediniz). Kürelerin tam arasında kalan P noktası K'dan {r1} cm, L'den {r2} cm uzaktadır (şekil). P noktasındaki alanla ilgili soruları cevaplayınız.",
            "Two small spheres on insulating stands, {=r1+r2} cm apart, carry charges of the same sign: sphere K has +{q1} μC and sphere L has +{q2} μC (treat them as point charges). Point P on the line between them is {r1} cm from K and {r2} cm from L (figure). Answer the questions about the field at P.",
            "Zwei kleine Kugeln auf isolierenden Ständen, {=r1+r2} cm voneinander entfernt, tragen Ladungen gleichen Vorzeichens: Kugel K hat +{q1} μC, Kugel L hat +{q2} μC (als Punktladungen behandeln). Der Punkt P auf der Verbindungslinie zwischen ihnen ist {r1} cm von K und {r2} cm von L entfernt (Abbildung). Beantworte die Fragen zum Feld in P.")),
        },
        { // k2 zıt işaretli yüklerin arası
          vars: { s2: -1, q1: { values: [2, 4, 6] }, q2: { values: [1, 2, 3, 8] }, r1: { values: [20, 30, 40] }, r2: { values: [20, 30, 60] }, ...ek, En: "E1 + E2" },
          figure: yukFig({ sc: 2.4, yerler: (v) => ({ K: [0, 0], L: [v.r1 + v.r2, 0], P: [v.r1, 0] }), olcu: [(f, v, X, Y) => f.dimH(X(0), X(v.r1), Y(0) + 34, "r_K = " + f.$("r1") + " cm", true, true), (f, v, X, Y) => f.dimH(X(v.r1), X(v.r1 + v.r2), Y(0) + 56, "r_L = " + f.$("r2") + " cm", true, true)] }),
          text: X((w) => w("Bir elektrostatik deneyde K ve L noktasal yükleri zıt işaretlidir (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = −{q2} μC). Aralarındaki P noktası K'dan {r1} cm, L'den {r2} cm uzaktadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "In an electrostatics experiment point charges K and L have opposite signs (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = −{q2} μC). Point P between them is {r1} cm from K and {r2} cm from L (figure). Answer the questions.",
            "In einem Elektrostatikversuch haben die Punktladungen K und L entgegengesetzte Vorzeichen (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = −{q2} μC). Der Punkt P zwischen ihnen ist {r1} cm von K und {r2} cm von L entfernt (Abbildung). Beantworte die Fragen.")),
        },
        { // k3 aynı işaretli yüklerin dışı
          vars: { s2: 1, q1: { values: [2, 4, 6] }, q2: { values: [1, 2, 3, 8] }, r1: { values: [20, 30, 40] }, d: { values: [20, 30, 40] }, r2: "r1 + d", ...ek, En: "E1 + E2" },
          figure: yukFig({ sc: 2.2, yerler: (v) => ({ L: [0, 0], K: [v.d, 0], P: [v.d + v.r1, 0] }), olcu: [(f, v, X, Y) => f.dimH(X(v.d), X(v.d + v.r1), Y(0) + 34, "r_K = " + f.$("r1") + " cm", true, true), (f, v, X, Y) => f.dimH(X(0), X(v.d), Y(0) + 34, "", true, true), (f, v, X, Y) => f.text(X(v.d / 2), Y(0) + 70, "d = " + f.$("d") + " cm", { cls: "mut", halo: true })] }),
          text: X((w) => w("Aynı işaretli K ve L noktasal yükleri bir doğru üzerinde {d} cm arayla bulunur (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = +{q2} μC). P noktası, K yükünün L'ye zıt tarafında, K'dan {r1} cm uzaktadır; yani L'den {r2} cm uzaktadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "Like point charges K and L lie on a line {d} cm apart (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = +{q2} μC). Point P is on the side of K away from L, {r1} cm from K and therefore {r2} cm from L (figure). Answer the questions.",
            "Die gleichnamigen Punktladungen K und L liegen {d} cm voneinander entfernt auf einer Geraden (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = +{q2} μC). Der Punkt P liegt auf der von L abgewandten Seite von K, {r1} cm von K und damit {r2} cm von L entfernt (Abbildung). Beantworte die Fragen.")),
        },
        { // k4 zıt işaretli yüklerin dışı
          vars: { s2: -1, q1: { values: [2, 4, 6] }, q2: { values: [1, 2, 3, 8] }, r1: { values: [20, 30, 40] }, d: { values: [20, 30, 40] }, r2: "r1 + d", ...ek, En: "abs(E1 - E2)" },
          where: ["E1 != E2"],
          figure: yukFig({ sc: 2.2, yerler: (v) => ({ L: [0, 0], K: [v.d, 0], P: [v.d + v.r1, 0] }), olcu: [(f, v, X, Y) => f.dimH(X(v.d), X(v.d + v.r1), Y(0) + 34, "r_K = " + f.$("r1") + " cm", true, true), (f, v, X, Y) => f.dimH(X(0), X(v.d), Y(0) + 34, "", true, true), (f, v, X, Y) => f.text(X(v.d / 2), Y(0) + 70, "d = " + f.$("d") + " cm", { cls: "mut", halo: true })] }),
          text: X((w) => w("Bir laboratuvarda, {d} cm arayla duran bir artı yüklü (K: +{q1} μC) ve bir eksi yüklü (L: −{q2} μC) küçük küre, bir elektrik çifti oluşturur. Küreleri birleştiren doğrunun uzantısında, L'den uzak tarafta ve K'dan {r1} cm ötede bir P noktası işaretlenmiştir (L'ye uzaklığı {r2} cm; şekil). P noktasındaki alanı inceleyiniz.",
            "In a laboratory a positively charged small sphere (K: +{q1} μC) and a negatively charged one (L: −{q2} μC), {d} cm apart, form an electric pair. A point P is marked on the extension of the line joining them, beyond K and {r1} cm from it ({r2} cm from L; figure). Examine the field at P.",
            "In einem Labor bilden eine positiv geladene (K: +{q1} μC) und eine negativ geladene (L: −{q2} μC) kleine Kugel im Abstand von {d} cm ein elektrisches Paar. Auf der Verlängerung der Verbindungslinie ist jenseits von K, {r1} cm von K entfernt, ein Punkt P markiert ({r2} cm von L; Abbildung). Untersuche das Feld in P.")),
        },
        { // k5 P'de PK ⟂ PL (dik üçgen)
          vars: { p: { values: [1, 2, 3] }, s2: { values: [1, -1] }, r1: "pick(p, 30, 60, 90)", r2: "pick(p, 40, 80, 120)", q1: { values: [2, 4, 6] }, q2: { values: [2, 3, 6, 8] }, ...ek, En: "sqrt(E1 * E1 + E2 * E2)" },
          figure: (v, f) => {
            const s = f.svg(340, 172), k = 120 / Math.max(v.r1, v.r2), P = [60, 34], Kx = P[0], Ky = P[1] + v.r1 * k, Lx = P[0] + v.r2 * k, Ly = P[1];
            s.add(f.yuk(Kx, Ky, 1, { yaziCls: "b", r: 11, et: "" }), f.yuk(Lx, Ly, v.s2, { yaziCls: "b", r: 11, et: "" }), f.text(Kx - 24, Ky, "K", { cls: "b", halo: true }), f.text(Lx, Ly - 24, "L", { cls: "b", halo: true }));
            s.add(f.dot(P[0], P[1], 3.5), f.text(P[0] + 8, P[1] - 12, "P", { cls: "b", halo: true, a: "start" }), f.dashed(P[0], P[1] + 3, Kx, Ky - 12), f.dashed(P[0] + 3, P[1], Lx - 12, Ly));
            s.add(f.text(Kx + 14, (P[1] + Ky) / 2, "r_K = " + f.$("r1") + " cm", { cls: "mut", halo: true, a: "start" }), f.text((P[0] + Lx) / 2, P[1] + 14, "r_L = " + f.$("r2") + " cm", { cls: "mut", halo: true }), f.text(200, 150, "q_K = " + f.$("q1") + " μC,  q_L = " + (v.s2 < 0 ? "−" : "+") + f.$("q2") + " μC", { cls: "mut", a: "start" }));
            return s;
          },
          text: X((w) => w("K ve L noktasal yükleri (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = {if:s2 == 1|+|−}{q2} μC) ile P noktası, P köşesinde dik açı olan bir üçgenin köşeleridir; P noktası K'ya {r1} cm, L'ye {r2} cm uzaktadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "Point charges K and L (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = {if:s2 == 1|+|−}{q2} μC) and point P are the vertices of a triangle with a right angle at P; P is {r1} cm from K and {r2} cm from L (figure). Answer the questions.",
            "Die Punktladungen K und L (q<sub>K</sub> = +{q1} μC, q<sub>L</sub> = {if:s2 == 1|+|−}{q2} μC) und der Punkt P sind die Ecken eines Dreiecks mit rechtem Winkel bei P; P ist {r1} cm von K und {r2} cm von L entfernt (Abbildung). Beantworte die Fragen.")),
        },
      ],
    });
  }

  // ---------- Aile "ealan-yuklu-parcacik-ivme" (11 | elektrik alan, açık uçlu): düzgün alanda yüklü parçacığın net kuvveti, ivmesi, hızı ----------
  {
    // plakalar arası düzenek. o: {yatay (alan yatay: plakalar düşey), ters (alan zıt yönde), g (ağırlık oku)}
    const levha = (o) => (v, f) => {
      const s = f.svg(340, 174), cx = 170, cy = 88;
      if (o.yatay) {
        s.add(f.line(60, 22, 60, 150, "ln thick"), f.line(280, 22, 280, 150, "ln thick"), f.text(60, 12, o.sol || "+", { cls: "b" }), f.text(280, 12, o.sag || "−", { cls: "b" }));
        [44, 140].forEach((y) => s.add(f.arrow(o.ters ? 270 : 70, y, o.ters ? 70 : 270, y, "ln")));
      } else {
        s.add(f.line(50, 22, 290, 22, "ln thick"), f.line(50, 150, 290, 150, "ln thick"), f.text(30, 22, o.ust || "+", { cls: "b" }), f.text(30, 150, o.alt || "−", { cls: "b" }));
        [90, 280].forEach((x) => s.add(f.arrow(x, o.ters ? 142 : 30, x, o.ters ? 30 : 142, "ln")));
      }
      if (o.zemin) s.add(f.line(60, 150, 280, 150, "dash"));
      s.add(f.yuk(cx, cy, v.sq, { yaziCls: "b", r: 11, et: "" }), o.yatay ? f.text(cx, cy - 24, o.ad(f), { cls: "mut", halo: true }) : f.text(cx + 18, cy - 8, o.ad(f), { cls: "mut", halo: true, a: "start" }));
      if (o.g) s.add(f.arrow(cx, cy + 14, cx, cy + 44, "acc"), f.text(cx + 8, cy + 38, "m·g", { cls: "mut", halo: true, a: "start" }));
      s.add(f.text(170, 164, "E = " + f.$("E") + " kN/C · m = " + f.$("m") + " mg · |q| = " + f.$("q") + " nC", { cls: "mut" }));
      return s;
    };
    const ek = { Fe: "q * E", W: "10 * m" };
    QB.add({
      id: "yazili-ealan-yuklu-parcacik-ivme-hiz", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
      aile: "ealan-yuklu-parcacik-ivme",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "μN", answer: "Fe", decimals: 1,
          text: L3("Elektrik alanın parçacığa uyguladığı kuvvetin büyüklüğü kaç μN'dur? (1 nC·kN/C = 1 μN)", "What is the magnitude of the force the electric field exerts on the particle, in μN? (1 nC·kN/C = 1 μN)", "Wie groß ist der Betrag der Kraft, die das elektrische Feld auf das Teilchen ausübt, in μN? (1 nC·kN/C = 1 μN)"),
          solution: L3("F<sub>e</sub> = |q|·E = {q} nC · {E} kN/C = {Fe} μN.", "F<sub>e</sub> = |q|·E = {q} nC · {E} kN/C = {Fe} μN.", "F<sub>e</sub> = |q|·E = {q} nC · {E} kN/C = {Fe} μN.") },
        { kind: "number", points: 3, unit: "m/s²", answer: "a", decimals: 1,
          text: L3("Parçacığın ivmesinin büyüklüğü kaç m/s²'dir? (g = 10 m/s²; ağırlık: 1 mg·10 m/s² = 10 μN; {if:kurgu == 4|sürtünme kuvveti {fr} μN|{if:kurgu == 5|ağırlık ve elektriksel kuvveti vektörel toplayınız|ağırlığı gerekiyorsa katınız}})", "What is the magnitude of the particle's acceleration, in m/s²? (g = 10 m/s²; weight: 1 mg·10 m/s² = 10 μN; {if:kurgu == 4|friction force {fr} μN|{if:kurgu == 5|add the weight and the electric force as vectors|include the weight if needed}})", "Wie groß ist der Betrag der Beschleunigung des Teilchens in m/s²? (g = 10 m/s²; Gewichtskraft: 1 mg·10 m/s² = 10 μN; {if:kurgu == 4|Reibungskraft {fr} μN|{if:kurgu == 5|Gewichtskraft und elektrische Kraft vektoriell addieren|Gewichtskraft falls nötig berücksichtigen}})"),
          partial: [{ points: 1, text: L3("Net kuvveti doğru kurar (ΣF = m·a).", "Sets up the net force correctly (ΣF = m·a).", "Stellt die Nettokraft richtig auf (ΣF = m·a).") }],
          solution: L3("{if:kurgu == 1|Yatay doğrultuda yalnız elektriksel kuvvet vardır (ağırlık yüzeyin tepkisiyle dengelenir): a = F<sub>e</sub> / m = {Fe} / {m} = {a} m/s².|{if:kurgu == 2|Alan aşağı yönlü ve yük pozitif: elektriksel kuvvet de aşağıdır, ağırlıkla aynı yönlüdür: ΣF = F<sub>e</sub> + m·g = {Fe} + {W} = {=Fe+W:1} μN; a = {a} m/s².|{if:kurgu == 3|Alan yukarı yönlü ve yük pozitif: elektriksel kuvvet yukarı, ağırlık aşağıdır: ΣF = F<sub>e</sub> − m·g = {Fe} − {W} = {=Fe-W:1} μN; a = {=Fe-W:1} / {m} = {a} m/s² (yukarı).|{if:kurgu == 4|Yük negatiftir, kuvvet alana zıt yönlüdür; hareket yönünde ΣF = F<sub>e</sub> − f = {Fe} − {fr} = {=Fe-fr:1} μN; a = {=Fe-fr:1} / {m} = {a} m/s².|Elektriksel kuvvet yatay ({Fe} μN), ağırlık düşeydir ({W} μN); dik iki kuvvetin bileşkesi: ΣF = √({Fe}² + {W}²) = {=sqrt(Fe*Fe+W*W):1} μN; a = {a} m/s².}}}}", "{if:kurgu == 1|Horizontally only the electric force acts (the weight is balanced by the support): a = F<sub>e</sub> / m = {Fe} / {m} = {a} m/s².|{if:kurgu == 2|The field points down and the charge is positive: the electric force also points down, along with the weight: ΣF = F<sub>e</sub> + m·g = {Fe} + {W} = {=Fe+W:1} μN; a = {a} m/s².|{if:kurgu == 3|The field points up and the charge is positive: the electric force is up and the weight down: ΣF = F<sub>e</sub> − m·g = {Fe} − {W} = {=Fe-W:1} μN; a = {=Fe-W:1} / {m} = {a} m/s² (upwards).|{if:kurgu == 4|The charge is negative, so the force is opposite to the field; in the direction of motion ΣF = F<sub>e</sub> − f = {Fe} − {fr} = {=Fe-fr:1} μN; a = {=Fe-fr:1} / {m} = {a} m/s².|The electric force is horizontal ({Fe} μN) and the weight vertical ({W} μN); resultant of the two perpendicular forces: ΣF = √({Fe}² + {W}²) = {=sqrt(Fe*Fe+W*W):1} μN; a = {a} m/s².}}}}", "{if:kurgu == 1|Waagerecht wirkt nur die elektrische Kraft (die Gewichtskraft wird von der Unterlage aufgehoben): a = F<sub>e</sub> / m = {Fe} / {m} = {a} m/s².|{if:kurgu == 2|Das Feld zeigt nach unten und die Ladung ist positiv: die elektrische Kraft zeigt ebenfalls nach unten, wie die Gewichtskraft: ΣF = F<sub>e</sub> + m·g = {Fe} + {W} = {=Fe+W:1} μN; a = {a} m/s².|{if:kurgu == 3|Das Feld zeigt nach oben und die Ladung ist positiv: die elektrische Kraft zeigt nach oben, die Gewichtskraft nach unten: ΣF = F<sub>e</sub> − m·g = {Fe} − {W} = {=Fe-W:1} μN; a = {=Fe-W:1} / {m} = {a} m/s² (nach oben).|{if:kurgu == 4|Die Ladung ist negativ, die Kraft also dem Feld entgegengerichtet; in Bewegungsrichtung ΣF = F<sub>e</sub> − f = {Fe} − {fr} = {=Fe-fr:1} μN; a = {=Fe-fr:1} / {m} = {a} m/s².|Die elektrische Kraft ist waagerecht ({Fe} μN), die Gewichtskraft senkrecht ({W} μN); Resultierende der zwei senkrechten Kräfte: ΣF = √({Fe}² + {W}²) = {=sqrt(Fe*Fe+W*W):1} μN; a = {a} m/s².}}}}") },
        { kind: "number", points: 2, unit: "m/s", answer: "v", decimals: 1,
          text: L3("Parçacık durgun hâlden bırakılırsa t = {t} s sonraki hızının büyüklüğü kaç m/s olur? (Kuvvetler sabit kalır.)", "If the particle is released from rest, what is the magnitude of its velocity after t = {t} s, in m/s? (The forces stay constant.)", "Wird das Teilchen aus der Ruhe losgelassen, wie groß ist der Betrag seiner Geschwindigkeit nach t = {t} s in m/s? (Die Kräfte bleiben konstant.)"),
          solution: L3("v = a·t = {a} · {t} = {v} m/s.", "v = a·t = {a} · {t} = {v} m/s.", "v = a·t = {a} · {t} = {v} m/s.") },
      ],
      scenarios: [
        { // k1 yalıtkan masa üstünde yatay alan
          vars: { sq: 1, q: { values: [2, 4, 5, 10] }, E: { values: [1, 2, 3, 5] }, m: { values: [1, 2, 5, 10] }, t: { values: [2, 3, 4] }, fr: 0, ...ek, a: "Fe / m", v: "a * t" },
          figure: levha({ yatay: true, ad: (f) => FC(f, "boncuk (masa üstünde)", "bead (on a table)", "Perle (auf Tisch)"), sol: "+", sag: "−" }),
          text: X((w) => w("Sürtünmesiz yalıtkan yatay bir masanın üzerinde duran, kütlesi {m} mg ve yükü +{q} nC olan bir boncuk, düşey iki levha arasındaki yatay düzgün E = {E} kN/C'lık alana bırakılıyor (şekil, yandan görünüş; alan boncuğu levhaya doğru yönlendirir). Aşağıdaki soruları cevaplayınız.",
            "A bead of mass {m} mg and charge +{q} nC on a frictionless insulating horizontal table is placed in the horizontal uniform field E = {E} kN/C between two vertical plates (figure, side view; the field pushes the bead towards a plate). Answer the questions.",
            "Eine Perle der Masse {m} mg und der Ladung +{q} nC auf einem reibungsfreien, isolierenden waagerechten Tisch wird in das waagerechte homogene Feld E = {E} kN/C zwischen zwei senkrechten Platten gebracht (Abbildung, Seitenansicht; das Feld treibt die Perle zu einer Platte). Beantworte die Fragen.")),
        },
        { // k2 alan aşağı yönlü, yük +
          vars: { sq: 1, q: { values: [2, 4, 5] }, E: { values: [1, 2, 3, 5] }, m: { values: [1, 2, 4] }, t: { values: [1, 2, 3] }, fr: 0, ...ek, a: "(Fe + W) / m", v: "a * t" },
          figure: levha({ g: true, ad: (f) => FC(f, "mürekkep damlası", "ink drop", "Tintentropfen"), ust: "+", alt: "−" }),
          text: X((w) => w("Bir mürekkep püskürtmeli yazıcıda yatay iki levha arasında, düşey ve aşağı yönlü E = {E} kN/C'lık düzgün alan vardır. Kütlesi {m} mg ve yükü +{q} nC olan bir mürekkep damlası bu alanda serbest bırakılıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "In an inkjet printer there is a vertical, downward uniform field E = {E} kN/C between two horizontal plates. An ink drop of mass {m} mg and charge +{q} nC is released in this field (figure). Answer the questions.",
            "In einem Tintenstrahldrucker herrscht zwischen zwei waagerechten Platten ein senkrechtes, nach unten gerichtetes homogenes Feld E = {E} kN/C. Ein Tintentropfen der Masse {m} mg und der Ladung +{q} nC wird in diesem Feld losgelassen (Abbildung). Beantworte die Fragen.")),
        },
        { // k3 alan yukarı yönlü, yük +, elektriksel kuvvet ağırlıktan büyük
          vars: { sq: 1, q: { values: [5, 10, 20] }, E: { values: [2, 3, 5, 8] }, m: { values: [1, 2, 5] }, t: { values: [1, 2, 3] }, fr: 0, ...ek, a: "(Fe - W) / m", v: "a * t" },
          where: ["Fe > W"],
          figure: levha({ g: true, ters: true, ad: (f) => FC(f, "toz tanesi", "dust grain", "Staubkorn"), ust: "−", alt: "+" }),
          text: X((w) => w("Bir elektrostatik filtrenin yatay iki levhası arasında düşey ve yukarı yönlü E = {E} kN/C'lık düzgün alan vardır. Kütlesi {m} mg ve yükü +{q} nC olan bir toz tanesi bu alanda serbest bırakılıyor (şekil). Aşağıdaki soruları cevaplayınız.",
            "Between the two horizontal plates of an electrostatic filter there is a vertical, upward uniform field E = {E} kN/C. A dust grain of mass {m} mg and charge +{q} nC is released in this field (figure). Answer the questions.",
            "Zwischen den beiden waagerechten Platten eines elektrostatischen Filters herrscht ein senkrechtes, nach oben gerichtetes homogenes Feld E = {E} kN/C. Ein Staubkorn der Masse {m} mg und der Ladung +{q} nC wird in diesem Feld losgelassen (Abbildung). Beantworte die Fragen.")),
        },
        { // k4 negatif yük, pürüzlü yüzeyde sürtünme
          vars: { sq: -1, q: { values: [4, 5, 10] }, E: { values: [2, 3, 5] }, m: { values: [2, 5, 10] }, t: { values: [2, 3, 4] }, fr: { values: [5, 10, 15] }, ...ek, a: "(Fe - fr) / m", v: "a * t" },
          where: ["Fe > fr"],
          figure: levha({ yatay: true, ters: true, zemin: true, ad: (f) => FC(f, "yüklü kızak", "charged sled", "geladener Schlitten"), sol: "−", sag: "+" }),
          text: X((w) => w("Pürüzlü yatay bir yüzeyde duran, kütlesi {m} mg ve yükü −{q} nC olan küçük bir kızağa düşey iki levha arasındaki yatay E = {E} kN/C'lık düzgün alan etki ediyor; alan kızağı hareket ettirecek yöndedir ve kızağa hareketi boyunca sabit {fr} μN'luk sürtünme kuvveti etki eder (şekil, yandan görünüş). Aşağıdaki soruları cevaplayınız.",
            "A small sled of mass {m} mg and charge −{q} nC rests on a rough horizontal surface; the horizontal uniform field E = {E} kN/C between two vertical plates acts to set it moving, and a constant friction force of {fr} μN acts on it during its motion (figure, side view). Answer the questions.",
            "Ein kleiner Schlitten der Masse {m} mg und der Ladung −{q} nC liegt auf einer rauen waagerechten Fläche; das waagerechte homogene Feld E = {E} kN/C zwischen zwei senkrechten Platten setzt ihn in Bewegung, und während der Bewegung wirkt eine konstante Reibungskraft von {fr} μN (Abbildung, Seitenansicht). Beantworte die Fragen.")),
        },
        { // k5 yatay alan + ağırlık: yüklü top ipi koptu, serbest düşer
          vars: { sq: 1, q: { values: [5, 10, 20] }, E: { values: [2, 4, 6] }, m: { values: [2, 5, 10] }, t: { values: [1, 2, 3] }, fr: 0, ...ek, a: "sqrt(Fe * Fe + W * W) / m", v: "a * t" },
          figure: levha({ yatay: true, g: true, ad: (f) => FC(f, "yüklü top", "charged ball", "geladene Kugel"), sol: "+", sag: "−" }),
          text: X((w) => w("Düşey iki levha arasındaki yatay E = {E} kN/C'lık düzgün alanda bir iple asılı duran, kütlesi {m} mg ve yükü +{q} nC olan küçük bir top, ip kopunca serbest kalıyor (şekil, yandan görünüş). Top ip koptuktan sonra levhalara çarpmadan hareket eder. Aşağıdaki soruları cevaplayınız.",
            "A small ball of mass {m} mg and charge +{q} nC hangs on a string in the horizontal uniform field E = {E} kN/C between two vertical plates; the string breaks and the ball is free (figure, side view). After the string breaks, the ball moves without hitting the plates. Answer the questions.",
            "Eine kleine Kugel der Masse {m} mg und der Ladung +{q} nC hängt an einem Faden im waagerechten homogenen Feld E = {E} kN/C zwischen zwei senkrechten Platten; der Faden reißt und die Kugel ist frei (Abbildung, Seitenansicht). Nach dem Reißen bewegt sich die Kugel, ohne die Platten zu berühren. Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
