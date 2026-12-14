// FİZİK · vektörler (Maarif 9) — aile101 (#156): iki vektör arasındaki açı (ters soru), toplam/fark vektörlerinden
// vektörleri bulma ve iki iple asılı yükte bileşenlerle denge (orta/zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile101.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  // ---------- 1) fiz9-vektor-iki-kuvvet-aci-ters-orta: büyüklükler ve bileşkeden aradaki açı ----------
  // Açı yayı + "θ = ?"; şekil ölçeksizdir (açı soruluyor), okların boyları büyüklükle orantılı.
  const RAD = Math.PI / 180;
  const aciFig = (f, o) => {
    const s = f.svg(400, 200), { ox, oy } = o, m = Math.max(o.A, o.B), L1 = (o.Lmax || 120) * o.A / m, L2 = (o.Lmax || 120) * o.B / m;
    const uc = (d, L) => [ox + L * Math.cos(d * RAD), oy - L * Math.sin(d * RAD)];
    if (o.zemin) o.zemin(s);
    const [x1, y1] = uc(o.d1, L1), [x2, y2] = uc(o.d2, L2), r = 26, a1 = uc(Math.min(o.d1, o.d2), r), a2 = uc(Math.max(o.d1, o.d2), r), am = uc((o.d1 + o.d2) / 2, 46);
    s.add(f.path(`M${a1[0].toFixed(1)} ${a1[1].toFixed(1)} A${r} ${r} 0 0 0 ${a2[0].toFixed(1)} ${a2[1].toFixed(1)}`, "ln"));
    s.add(f.vektorOk(ox, oy, x1, y1, "", { nokta: 0 }), f.vektorOk(ox, oy, x2, y2, "", { nokta: 0 }));
    s.add(f.text(x1 + (o.e1 ? o.e1[0] : 8), y1 + (o.e1 ? o.e1[1] : 4), o.et1, { a: "start", cls: "b", halo: true }), f.text(x2 + (o.e2 ? o.e2[0] : 8), y2 + (o.e2 ? o.e2[1] : 4), o.et2, { a: "start", cls: "b", halo: true }));
    s.add(f.text(am[0], am[1] + 4, "θ = ?", { halo: true }));
    if (o.cisim) o.cisim(s);
    (o.et || []).forEach((t, i) => s.add(f.text(o.ex || 250, (o.ey || 150) + i * 20, t, { a: "start", halo: true })));
    s.add(f.text(396, 194, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "end", size: 10, cls: "mut" }));
    return s;
  };
  // açıya göre çeldiriciler (53°, 60°, 90°, 120°, 127°, 143°; cos 53° = 0,6, cos 37° = 0,8 metinde verilir)
  const DT = { 53: [37, 127, 90, 60], 60: [120, 30, 90, 150], 90: [45, 60, 120, 180], 120: [60, 90, 150, 30], 127: [53, 143, 120, 90], 143: [37, 127, 120, 150] };
  const uclu = (rows) => ({ p: { values: rows.map((_, i) => i + 1) }, A: "pick(p, " + rows.map((r) => r[0]).join(", ") + ")", B: "pick(p, " + rows.map((r) => r[1]).join(", ") + ")", R: "pick(p, " + rows.map((r) => r[2]).join(", ") + ")" });
  const celd = (rows) => [0, 1, 2, 3].map((j) => "pick(p, " + rows.map((r) => DT[r[3]][j]).join(", ") + ")");
  const ACI = "round(acos((R * R - A * A - B * B) / (2 * A * B)))";
  const adimlar = (bir, birEn) => X((w) => [
    w("İki vektörün bileşkesi için R² = A² + B² + 2·A·B·cos θ yazılır.", "For the resultant of two vectors, R² = A² + B² + 2·A·B·cos θ.", "Für die Resultierende zweier Vektoren gilt R² = A² + B² + 2·A·B·cos θ."),
    w("cos θ = (R² − A² − B²)/(2·A·B) = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.",
      "cos θ = (R² − A² − B²)/(2·A·B) = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.",
      "cos θ = (R² − A² − B²)/(2·A·B) = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.")]);
  const K1 = [[30, 50, 70, 60], [60, 80, 100, 90], [70, 150, 200, 53], [90, 100, 170, 53], [50, 120, 130, 90]];
  const K2 = [[30, 80, 70, 120], [30, 50, 40, 127], [60, 100, 80, 127], [40, 50, 30, 143], [60, 80, 100, 90]];
  const K3 = [[30, 50, 70, 60], [50, 80, 70, 120], [50, 60, 50, 127], [60, 80, 100, 90], [70, 150, 200, 53]];
  const K4 = [[8, 3, 7, 120], [5, 3, 7, 60], [8, 6, 10, 90], [15, 4, 13, 127], [10, 8, 6, 143]];
  const K5 = [[3, 5, 7, 60], [5, 8, 7, 120], [8, 15, 17, 90], [5, 16, 19, 60], [9, 10, 17, 53], [5, 8, 5, 143]];
  QB.add({
    id: "fiz9-vektor-iki-kuvvet-aci-ters-orta", subject: "fizik", topic: "vektor", grade: 9, level: 2,
    aile: "a101-vektor-aci", outcome: "FİZ.9.2.4", beceri: ["FBAB10"], decimals: 0, unit: "°",
    scenarios: [
      { // k1 iki römorkör bir gemiyi çekiyor
        vars: uclu(K1), answer: ACI, distractors: celd(K1),
        figure: (v, f) => aciFig(f, { ox: 90, oy: 110, d1: 40, d2: -35, A: v.A, B: v.B, et1: "F₁ = " + f.n(v.A) + " kN", et2: "F₂ = " + f.n(v.B) + " kN",
          cisim: (s) => s.add(f.poly([[20, 98], [78, 98], [92, 110], [78, 122], [20, 122]], "obj"), f.text(48, 114, FC(f, "gemi", "ship", "Schiff"), { size: 11 })),
          et: [FC(f, "bileşke: ", "resultant: ", "Resultierende: ") + f.n(v.R) + " kN"], ex: 240, ey: 40 }),
        text: X((w) => w("Limandan çıkan bir gemi, iki römorkör tarafından halatlarla çekiliyor. Halatlardaki kuvvetler F₁ = {A} kN ve F₂ = {B} kN, gemiye etki eden bu iki kuvvetin bileşkesi {R} kN'dur. Halatlar arasındaki θ açısı kaç derecedir? (cos 53° = 0,6; cos 37° = 0,8)",
          "A ship leaving the harbour is pulled by two tugboats with ropes. The forces in the ropes are F₁ = {A} kN and F₂ = {B} kN, and the resultant of these two forces on the ship is {R} kN. What is the angle θ between the ropes, in degrees? (cos 53° = 0.6; cos 37° = 0.8)",
          "Ein Schiff, das den Hafen verlässt, wird von zwei Schleppern an Seilen gezogen. Die Seilkräfte sind F₁ = {A} kN und F₂ = {B} kN, die Resultierende dieser beiden Kräfte auf das Schiff beträgt {R} kN. Wie groß ist der Winkel θ zwischen den Seilen in Grad? (cos 53° = 0,6; cos 37° = 0,8)")),
        steps: adimlar(),
      },
      { // k2 iki çocuk kızağı iplerle çekiyor
        vars: uclu(K2), answer: ACI, distractors: celd(K2),
        figure: (v, f) => aciFig(f, { ox: 110, oy: 120, d1: 50, d2: -25, A: v.A, B: v.B, Lmax: 110, et1: "F₁ = " + f.n(v.A) + " N", et2: "F₂ = " + f.n(v.B) + " N",
          cisim: (s) => s.add(f.rect(40, 108, 64, 24, "obj", 4), f.line(36, 136, 108, 136, "ln thick"), f.text(72, 124, FC(f, "kızak", "sled", "Schlitten"), { size: 11 })),
          et: [FC(f, "bileşke: ", "resultant: ", "Resultierende: ") + f.n(v.R) + " N"], ex: 240, ey: 40 }),
        text: X((w) => w("Karla kaplı bir bahçede iki çocuk bir kızağı iplerle çekiyor. Çocukların uyguladığı kuvvetler F₁ = {A} N ve F₂ = {B} N'dur ve bu iki kuvvetin bileşkesi {R} N'dur. Yukarıdan bakıldığında iki ip arasındaki θ açısı kaç derecedir? (İpler yere paralel kabul edilecek; cos 53° = 0,6; cos 37° = 0,8)",
          "In a snow-covered garden, two children pull a sled with ropes. The forces applied by the children are F₁ = {A} N and F₂ = {B} N, and the resultant of these two forces is {R} N. Seen from above, what is the angle θ between the two ropes, in degrees? (Assume the ropes are parallel to the ground; cos 53° = 0.6; cos 37° = 0.8)",
          "In einem verschneiten Garten ziehen zwei Kinder einen Schlitten an Seilen. Die Kräfte der Kinder sind F₁ = {A} N und F₂ = {B} N, die Resultierende dieser beiden Kräfte beträgt {R} N. Wie groß ist von oben gesehen der Winkel θ zwischen den beiden Seilen in Grad? (Die Seile verlaufen parallel zum Boden; cos 53° = 0,6; cos 37° = 0,8)")),
        steps: adimlar(),
      },
      { // k3 iki telle asılı avize: gerilmelerin bileşkesi ağırlığı dengeler
        vars: uclu(K3), answer: ACI, distractors: celd(K3),
        figure: (v, f) => aciFig(f, { ox: 150, oy: 150, d1: 125, d2: 50, A: v.A, B: v.B, Lmax: 110, et1: "T₁ = " + f.n(v.A) + " N", et2: "T₂ = " + f.n(v.B) + " N", e1: [-84, 12], e2: [12, 12],
          zemin: (s) => s.add(f.line(40, 20, 300, 20, "ln thick"), f.line(150, 150, 150 + 130 / Math.tan(125 * RAD), 20, "dash"), f.line(150, 150, 150 + 130 / Math.tan(50 * RAD), 20, "dash")),
          cisim: (s) => s.add(f.poly([[132, 150], [168, 150], [178, 172], [122, 172]], "obj"), f.arrow(150, 172, 150, 196, "acc"), f.text(158, 192, "G", { a: "start", cls: "b" })),
          et: ["G = " + f.n(v.R) + " N"], ex: 280, ey: 120 }),
        text: X((w) => w("Ağırlığı G = {R} N olan bir avize, tavana tutturulmuş iki telle asılı olarak dengededir. Tellerdeki gerilme kuvvetleri T₁ = {A} N ve T₂ = {B} N'dur. İki tel arasındaki θ açısı kaç derecedir? (cos 53° = 0,6; cos 37° = 0,8)",
          "A chandelier of weight G = {R} N hangs in equilibrium from two wires attached to the ceiling. The tension forces in the wires are T₁ = {A} N and T₂ = {B} N. What is the angle θ between the two wires, in degrees? (cos 53° = 0.6; cos 37° = 0.8)",
          "Ein Kronleuchter mit dem Gewicht G = {R} N hängt im Gleichgewicht an zwei an der Decke befestigten Drähten. Die Zugkräfte in den Drähten betragen T₁ = {A} N und T₂ = {B} N. Wie groß ist der Winkel θ zwischen den beiden Drähten in Grad? (cos 53° = 0,6; cos 37° = 0,8)")),
        steps: X((w) => [
          w("Denge: T₁ ve T₂'nin bileşkesi ağırlığa eşit ve zıt yönlüdür, R = G = {R} N. R² = T₁² + T₂² + 2·T₁·T₂·cos θ.", "Equilibrium: the resultant of T₁ and T₂ is equal and opposite to the weight, R = G = {R} N. R² = T₁² + T₂² + 2·T₁·T₂·cos θ.", "Gleichgewicht: Die Resultierende von T₁ und T₂ ist gleich groß wie das Gewicht und entgegengesetzt, R = G = {R} N. R² = T₁² + T₂² + 2·T₁·T₂·cos θ."),
          w("cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.", "cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.", "cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.")]),
      },
      { // k4 rüzgârda dron: havaya göre hız + rüzgâr hızı = yere göre hız
        vars: uclu(K4), answer: ACI, distractors: celd(K4),
        figure: (v, f) => aciFig(f, { ox: 90, oy: 130, d1: 20, d2: 95, A: v.A, B: v.B, Lmax: 110, et1: "v₁ = " + f.n(v.A) + " m/s", et2: "v₂ = " + f.n(v.B) + " m/s",
          cisim: (s) => s.add(f.rect(78, 126, 24, 8, "obj", 2), f.line(68, 124, 112, 124), f.text(90, 150, FC(f, "dron", "drone", "Drohne"), { size: 11, cls: "mut" })),
          et: [FC(f, "v₁: havaya göre", "v₁: relative to air", "v₁: relativ zur Luft"), FC(f, "v₂: rüzgâr", "v₂: wind", "v₂: Wind"), FC(f, "yere göre: ", "ground: ", "über Grund: ") + f.n(v.R) + " m/s"], ex: 220, ey: 120 }),
        text: X((w) => w("Bir dronun havaya göre hızının büyüklüğü v₁ = {A} m/s, rüzgârın yere göre hızı v₂ = {B} m/s'dir. Dronun yere göre hızının büyüklüğü {R} m/s ölçülüyor. Dronun havaya göre hızı ile rüzgârın hızı arasındaki θ açısı kaç derecedir? (cos 53° = 0,6; cos 37° = 0,8)",
          "The speed of a drone relative to the air is v₁ = {A} m/s, and the velocity of the wind relative to the ground has magnitude v₂ = {B} m/s. The drone's speed relative to the ground is measured as {R} m/s. What is the angle θ between the drone's velocity relative to the air and the wind velocity, in degrees? (cos 53° = 0.6; cos 37° = 0.8)",
          "Der Betrag der Geschwindigkeit einer Drohne relativ zur Luft ist v₁ = {A} m/s, der Wind hat relativ zum Boden die Geschwindigkeit v₂ = {B} m/s. Die Geschwindigkeit der Drohne über Grund wird zu {R} m/s gemessen. Wie groß ist der Winkel θ zwischen der Geschwindigkeit der Drohne relativ zur Luft und der Windgeschwindigkeit in Grad? (cos 53° = 0,6; cos 37° = 0,8)")),
        steps: X((w) => [
          w("Yere göre hız, iki hızın vektörel toplamıdır: v² = v₁² + v₂² + 2·v₁·v₂·cos θ.", "The velocity relative to the ground is the vector sum of the two velocities: v² = v₁² + v₂² + 2·v₁·v₂·cos θ.", "Die Geschwindigkeit über Grund ist die Vektorsumme beider Geschwindigkeiten: v² = v₁² + v₂² + 2·v₁·v₂·cos θ."),
          w("cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.", "cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.", "cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.")]),
      },
      { // k5 iki etaplık yürüyüş: yer değiştirme vektörleri arasındaki açı
        vars: uclu(K5), answer: ACI, distractors: celd(K5),
        figure: (v, f) => aciFig(f, { ox: 70, oy: 150, d1: 10, d2: 80, A: v.A, B: v.B, Lmax: 120, et1: "d₁ = " + f.n(v.A) + " km", et2: "d₂ = " + f.n(v.B) + " km",
          cisim: (s) => s.add(f.dot(70, 150, 3.5), f.text(66, 168, FC(f, "başlangıç", "start", "Start"), { size: 11, cls: "mut" })),
          et: [FC(f, "net yer değiştirme:", "net displacement:", "Gesamtverschiebung:"), f.n(v.R) + " km"], ex: 230, ey: 60 }),
        text: X((w) => w("Bir doğa yürüyüşünde grup önce d₁ = {A} km'lik, sonra yön değiştirerek d₂ = {B} km'lik düz bir yol yürüyor. Grubun başlangıç noktasına göre net yer değiştirmesinin büyüklüğü {R} km'dir. Şekildeki gibi başlangıç noktaları çakıştırılan d₁ ve d₂ yer değiştirme vektörleri arasındaki θ açısı kaç derecedir? (cos 53° = 0,6; cos 37° = 0,8)",
          "On a nature hike, a group first walks a straight path of d₁ = {A} km and then, after changing direction, a straight path of d₂ = {B} km. The magnitude of the group's net displacement from the starting point is {R} km. What is the angle θ between the displacement vectors d₁ and d₂ when they are drawn from a common starting point as in the figure, in degrees? (cos 53° = 0.6; cos 37° = 0.8)",
          "Bei einer Wanderung geht eine Gruppe zuerst eine gerade Strecke von d₁ = {A} km und nach einem Richtungswechsel eine gerade Strecke von d₂ = {B} km. Der Betrag der Gesamtverschiebung vom Startpunkt beträgt {R} km. Wie groß ist der Winkel θ zwischen den Verschiebungsvektoren d₁ und d₂ in Grad, wenn sie wie in der Abbildung von einem gemeinsamen Anfangspunkt aus gezeichnet werden? (cos 53° = 0,6; cos 37° = 0,8)")),
        steps: X((w) => [
          w("Net yer değiştirme d₁ ve d₂'nin vektörel toplamıdır: d² = d₁² + d₂² + 2·d₁·d₂·cos θ.", "The net displacement is the vector sum of d₁ and d₂: d² = d₁² + d₂² + 2·d₁·d₂·cos θ.", "Die Gesamtverschiebung ist die Vektorsumme von d₁ und d₂: d² = d₁² + d₂² + 2·d₁·d₂·cos θ."),
          w("cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.", "cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.", "cos θ = ({R}² − {A}² − {B}²)/(2 · {A} · {B}) = {=(R*R-A*A-B*B)/(2*A*B):1} → θ = {=round(acos((R*R-A*A-B*B)/(2*A*B))):0}°.")]),
      },
    ],
  });

  // ---------- 2) fiz9-vektor-toplam-fark-ayirma-zor: A + B ve A − B bilgisinden A ya da B ----------
  const etiketler = (s, f, x, y0, et, dy = 20) => et.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true })));
  // k1 kareli zemin satırları: [Ax, Ay, Bx, By, S başlangıcı (i, j), D başlangıcı (i, j)]
  const IZ = [[3, 4, 1, -2, [1, 6], [8, 7]], [4, -3, -2, 1, [1, 2], [7, 1]], [0, 4, 2, 1, [1, 7], [10, 6]], [4, 0, 1, 3, [1, 6], [8, 2]]];
  const K73 = [[4, 7, 9, 7], [7, 9, 14, 8], [5, 10, 13, 9], [8, 11, 17, 9], [6, 13, 17, 11]];
  const K74 = [[1, 2, 3, 4], [10, 4, -6, 8], [2, 7, 4, 3], [7, 0, 5, 12]]; // Ax, Ay, Bx, By (km)
  const sutun = (rows, j) => "pick(p, " + rows.map((r) => r[j]).join(", ") + ")";
  QB.add({
    id: "fiz9-vektor-toplam-fark-ayirma-zor", subject: "fizik", topic: "vektor", grade: 9, level: 3,
    aile: "a101-vektor-toplam-fark", outcome: "FİZ.9.2.4", beceri: ["FBAB10"], decimals: 0, unit: "N",
    scenarios: [
      { // k1 kareli zeminde A + B ve A − B → |A|
        decimals: 1,
        vars: { p: { values: [1, 2, 3, 4] }, u: { values: [1, 2] }, Ax: sutun(IZ, 0), Ay: sutun(IZ, 1), Bx: sutun(IZ, 2), By: sutun(IZ, 3) },
        answer: "u * sqrt(Ax * Ax + Ay * Ay)", distractors: ["u * sqrt(Bx * Bx + By * By)", "u * sqrt((Ax + Bx) * (Ax + Bx) + (Ay + By) * (Ay + By))", "u * sqrt((Ax - Bx) * (Ax - Bx) + (Ay - By) * (Ay - By))", "2 * u * sqrt(Ax * Ax + Ay * Ay)"],
        figure: (v, f) => {
          const s = f.svg(400, 200), r = IZ[v.p - 1], S = [r[0] + r[2], r[1] + r[3]], D = [r[0] - r[2], r[1] - r[3]];
          s.add(f.vektorIzgara({ x: 10, y: 14, cols: 14, rows: 8, c: 20, olcek: "1 " + FC(f, "kare", "square", "Kästchen") + " = " + f.n(v.u) + " N",
            vektorler: [["", r[4][0], r[4][1], S[0], S[1]], ["", r[5][0], r[5][1], D[0], D[1]]] }));
          [["A + B", r[4], S], ["A − B", r[5], D]].forEach(([ad, b, V]) => s.add(f.text(10 + b[0] * 20 - (V[0] >= 0 ? 6 : -6), 14 + b[1] * 20 + (V[1] >= 0 ? 16 : -8), ad, { a: V[0] >= 0 ? "end" : "start", cls: "b", halo: true })));
          s.add(f.text(310, 60, "|A| = ?", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Kareli zeminde iki kuvvetin toplamı A + B ve farkı A − B gösterilmiştir (1 kare = {u} N). A kuvvetinin büyüklüğü kaç N'dur?",
          "The sum A + B and the difference A − B of two forces are shown on a square grid (1 square = {u} N). What is the magnitude of force A, in N?",
          "Auf einem Kästchenraster sind die Summe A + B und die Differenz A − B zweier Kräfte dargestellt (1 Kästchen = {u} N). Wie groß ist der Betrag der Kraft A in N?")),
        steps: X((w) => [
          w("(A + B) + (A − B) = 2A olduğundan A = [(A + B) + (A − B)]/2. Bileşenler (kare): A + B = ({=Ax+Bx:0}, {=Ay+By:0}), A − B = ({=Ax-Bx:0}, {=Ay-By:0}) → A = ({Ax}, {Ay}).", "Since (A + B) + (A − B) = 2A, A = [(A + B) + (A − B)]/2. Components (squares): A + B = ({=Ax+Bx:0}, {=Ay+By:0}), A − B = ({=Ax-Bx:0}, {=Ay-By:0}) → A = ({Ax}, {Ay}).", "Da (A + B) + (A − B) = 2A ist, gilt A = [(A + B) + (A − B)]/2. Komponenten (Kästchen): A + B = ({=Ax+Bx:0}, {=Ay+By:0}), A − B = ({=Ax-Bx:0}, {=Ay-By:0}) → A = ({Ax}, {Ay})."),
          w("|A| = √({Ax}² + {Ay}²) = {=sqrt(Ax*Ax+Ay*Ay):0} kare = {=u*sqrt(Ax*Ax+Ay*Ay):1} N.", "|A| = √({Ax}² + {Ay}²) = {=sqrt(Ax*Ax+Ay*Ay):0} squares = {=u*sqrt(Ax*Ax+Ay*Ay):1} N.", "|A| = √({Ax}² + {Ay}²) = {=sqrt(Ax*Ax+Ay*Ay):0} Kästchen = {=u*sqrt(Ax*Ax+Ay*Ay):1} N.")]),
      },
      { // k2 |A + B| = |A − B| → A ⊥ B → |B|
        vars: { p: { values: [1, 2, 3, 4] }, A: "pick(p, 6, 5, 9, 8)", S: "pick(p, 10, 13, 15, 17)" },
        answer: "sqrt(S * S - A * A)", distractors: ["S - A", "sqrt(S * S + A * A)", "S", "S + A"],
        figure: (v, f) => {
          const s = f.svg(400, 200), ox = 120, oy = 130;
          s.add(f.circle(ox, oy, 9, "obj"), f.vektorOk(ox + 8, oy - 4, ox + 8 + v.A * 10, oy - 4 - v.A * 3, "F₁", { nokta: 0 }), f.vektorOk(ox - 2, oy - 9, ox - 30, oy - 9 - v.A * 9, "F₂", { nokta: 0, off: -14 }));
          etiketler(s, f, 220, 40, ["F₁ = " + f.n(v.A) + " N", "F₂ = ?", "|F₁ + F₂| = " + f.n(v.S) + " N", "|F₁ − F₂| = " + f.n(v.S) + " N"]);
          s.add(f.text(396, 194, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "end", size: 10, cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir halkaya aynı düzlemde F₁ ve F₂ kuvvetleri etki ediyor. F₁ = {A} N'dur. Bu iki kuvvetin toplamının büyüklüğü de farkının büyüklüğü de {S} N olarak ölçülüyor. F₂ kuvvetinin büyüklüğü kaç N'dur?",
          "Two forces F₁ and F₂ act on a ring in the same plane, with F₁ = {A} N. The magnitude of their sum and the magnitude of their difference are both measured as {S} N. What is the magnitude of F₂, in N?",
          "Auf einen Ring wirken in derselben Ebene die Kräfte F₁ und F₂, mit F₁ = {A} N. Sowohl der Betrag ihrer Summe als auch der Betrag ihrer Differenz wird zu {S} N gemessen. Wie groß ist der Betrag von F₂ in N?")),
        steps: X((w) => [
          w("|F₁ + F₂|² − |F₁ − F₂|² = 4·F₁·F₂·cos θ = 0 → cos θ = 0, kuvvetler birbirine diktir (θ = 90°).", "|F₁ + F₂|² − |F₁ − F₂|² = 4·F₁·F₂·cos θ = 0 → cos θ = 0, the forces are perpendicular (θ = 90°).", "|F₁ + F₂|² − |F₁ − F₂|² = 4·F₁·F₂·cos θ = 0 → cos θ = 0, die Kräfte stehen senkrecht aufeinander (θ = 90°)."),
          w("Dik kuvvetlerde {S}² = {A}² + F₂² → F₂ = √({=S*S:0} − {=A*A:0}) = {=sqrt(S*S-A*A):0} N.", "For perpendicular forces {S}² = {A}² + F₂² → F₂ = √({=S*S:0} − {=A*A:0}) = {=sqrt(S*S-A*A):0} N.", "Für senkrechte Kräfte gilt {S}² = {A}² + F₂² → F₂ = √({=S*S:0} − {=A*A:0}) = {=sqrt(S*S-A*A):0} N.")]),
      },
      { // k3 paralelkenar kuralı: köşegenler |A + B| ve |A − B| → |B|
        vars: { p: { values: [1, 2, 3, 4, 5] }, A: sutun(K73, 0), S: sutun(K73, 2), D: sutun(K73, 3) },
        answer: "sqrt((S * S + D * D) / 2 - A * A)", distractors: ["sqrt((S * S + D * D) / 2)", "S - A", "(S * S - D * D) / (4 * A)", "S"],
        figure: (v, f) => {
          const s = f.svg(400, 200), O = [40, 160], a = [150, 0], b = [70, -110];
          const A1 = [O[0] + a[0], O[1] + a[1]], B1 = [O[0] + b[0], O[1] + b[1]], C = [A1[0] + b[0], A1[1] + b[1]];
          s.add(f.line(...A1, ...C, "dash"), f.line(...B1, ...C, "dash"), f.arrow(...O, ...C, "ghost"), f.arrow(...B1, ...A1, "ghost"));
          s.add(f.vektorOk(...O, ...A1, "", { nokta: 0 }), f.vektorOk(...O, ...B1, "", { nokta: 0 }));
          s.add(f.text(O[0] + a[0] / 2, O[1] + 18, "|F₁| = " + f.n(v.A) + " N", { halo: true }), f.text(O[0] + b[0] / 2 - 10, O[1] + b[1] / 2, "|F₂| = ?", { a: "end", halo: true }));
          s.add(f.text(C[0] + 8, C[1] + 4, "|F₁ + F₂| = " + f.n(v.S) + " N", { a: "start", halo: true, size: 12 }));
          s.add(f.text(A1[0] + 12, A1[1] + 20, "|F₁ − F₂| = " + f.n(v.D) + " N", { a: "start", halo: true, size: 12 }));
          s.add(f.text(396, 194, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "end", size: 10, cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir kancaya etki eden F₁ ve F₂ kuvvetlerinin oluşturduğu paralelkenarın köşegenleri |F₁ + F₂| = {S} N ve |F₁ − F₂| = {D} N'dur. F₁ = {A} N olduğuna göre F₂ kuvvetinin büyüklüğü kaç N'dur?",
          "The diagonals of the parallelogram formed by the forces F₁ and F₂ acting on a hook are |F₁ + F₂| = {S} N and |F₁ − F₂| = {D} N. Given F₁ = {A} N, what is the magnitude of F₂, in N?",
          "Die Diagonalen des Parallelogramms aus den Kräften F₁ und F₂, die an einem Haken angreifen, sind |F₁ + F₂| = {S} N und |F₁ − F₂| = {D} N. Mit F₁ = {A} N: Wie groß ist der Betrag von F₂ in N?")),
        steps: X((w) => [
          w("|F₁ + F₂|² = F₁² + F₂² + 2F₁F₂·cos θ ve |F₁ − F₂|² = F₁² + F₂² − 2F₁F₂·cos θ; toplanınca {S}² + {D}² = 2(F₁² + F₂²).", "|F₁ + F₂|² = F₁² + F₂² + 2F₁F₂·cos θ and |F₁ − F₂|² = F₁² + F₂² − 2F₁F₂·cos θ; adding gives {S}² + {D}² = 2(F₁² + F₂²).", "|F₁ + F₂|² = F₁² + F₂² + 2F₁F₂·cos θ und |F₁ − F₂|² = F₁² + F₂² − 2F₁F₂·cos θ; addiert: {S}² + {D}² = 2(F₁² + F₂²)."),
          w("F₁² + F₂² = ({=S*S:0} + {=D*D:0})/2 = {=(S*S+D*D)/2:0} → F₂² = {=(S*S+D*D)/2:0} − {=A*A:0} = {=(S*S+D*D)/2-A*A:0} → F₂ = {=sqrt((S*S+D*D)/2-A*A):0} N.", "F₁² + F₂² = ({=S*S:0} + {=D*D:0})/2 = {=(S*S+D*D)/2:0} → F₂² = {=(S*S+D*D)/2:0} − {=A*A:0} = {=(S*S+D*D)/2-A*A:0} → F₂ = {=sqrt((S*S+D*D)/2-A*A):0} N.", "F₁² + F₂² = ({=S*S:0} + {=D*D:0})/2 = {=(S*S+D*D)/2:0} → F₂² = {=(S*S+D*D)/2:0} − {=A*A:0} = {=(S*S+D*D)/2-A*A:0} → F₂ = {=sqrt((S*S+D*D)/2-A*A):0} N.")]),
      },
      { // k4 harita uygulaması: A + B ve A − B bileşenleri (km) → |B|
        unit: "km",
        vars: { p: { values: [1, 2, 3, 4] }, Ax: sutun(K74, 0), Ay: sutun(K74, 1), Bx: sutun(K74, 2), By: sutun(K74, 3), Sx: "Ax + Bx", Sy: "Ay + By", Dx: "Ax - Bx", Dy: "Ay - By" },
        answer: "sqrt(Bx * Bx + By * By)", distractors: ["sqrt(Ax * Ax + Ay * Ay)", "sqrt(Sx * Sx + Sy * Sy) / 2", "sqrt(Dx * Dx + Dy * Dy) / 2", "sqrt(Sx * Sx + Sy * Sy)"],
        figure: (v, f) => {
          const s = f.svg(400, 200), ox = 70, oy = 120;
          s.add(f.arrow(ox - 50, oy, ox + 60, oy), f.arrow(ox, oy + 50, ox, oy - 70), f.text(ox + 66, oy + 4, FC(f, "D (x)", "E (x)", "O (x)"), { a: "start", size: 12 }), f.text(ox + 6, oy - 66, FC(f, "K (y)", "N (y)", "N (y)"), { a: "start", size: 12 }));
          etiketler(s, f, 170, 60, ["A + B = (" + f.n(v.Sx) + "; " + f.n(v.Sy) + ") km", "A − B = (" + f.n(v.Dx) + "; " + f.n(v.Dy) + ") km", "|B| = ?"], 26);
          return s;
        },
        text: X((w) => w("Bir harita uygulamasında x ekseni doğuyu, y ekseni kuzeyi gösteriyor. İki yer değiştirme vektörü için A + B = ({Sx}; {Sy}) km ve A − B = ({Dx}; {Dy}) km bulunuyor. B vektörünün büyüklüğü kaç km'dir?",
          "In a map app the x-axis points east and the y-axis points north. For two displacement vectors, A + B = ({Sx}; {Sy}) km and A − B = ({Dx}; {Dy}) km. What is the magnitude of vector B, in km?",
          "In einer Karten-App zeigt die x-Achse nach Osten und die y-Achse nach Norden. Für zwei Verschiebungsvektoren gilt A + B = ({Sx}; {Sy}) km und A − B = ({Dx}; {Dy}) km. Wie groß ist der Betrag des Vektors B in km?")),
        steps: X((w) => [
          w("(A + B) − (A − B) = 2B → B = [({Sx}) − ({Dx}); ({Sy}) − ({Dy})]/2 = ({Bx}; {By}) km.", "(A + B) − (A − B) = 2B → B = [({Sx}) − ({Dx}); ({Sy}) − ({Dy})]/2 = ({Bx}; {By}) km.", "(A + B) − (A − B) = 2B → B = [({Sx}) − ({Dx}); ({Sy}) − ({Dy})]/2 = ({Bx}; {By}) km."),
          w("|B| = √(({Bx})² + ({By})²) = {=sqrt(Bx*Bx+By*By):0} km.", "|B| = √(({Bx})² + ({By})²) = {=sqrt(Bx*Bx+By*By):0} km.", "|B| = √(({Bx})² + ({By})²) = {=sqrt(Bx*Bx+By*By):0} km.")]),
      },
      { // k5 sabit süratle dönen araç: |v₁ + v₂| ve |v₂ − v₁| → sürat
        unit: "m/s",
        vars: { p: { values: [1, 2, 3, 4, 5] }, S: "pick(p, 16, 24, 30, 8, 24)", D: "pick(p, 12, 10, 16, 6, 18)" },
        answer: "sqrt(S * S + D * D) / 2", distractors: ["(S + D) / 2", "S / 2", "sqrt(S * S + D * D)", "D"],
        figure: (v, f) => {
          const s = f.svg(400, 200);
          s.add(f.path("M40 170 A130 130 0 0 1 170 40", "dash"), f.car(30, 150, 40), f.vektorOk(50, 128, 50, 80, "v₁", { nokta: 0 }), f.vektorOk(160, 60, 208, 60, "v₂", { nokta: 0, off: -12 }));
          s.add(f.dot(160, 60, 3));
          etiketler(s, f, 230, 110, ["|v₂ − v₁| = " + f.n(v.D) + " m/s", "|v₁ + v₂| = " + f.n(v.S) + " m/s", FC(f, "sürat = ?", "speed = ?", "Tempo = ?")], 24);
          return s;
        },
        text: X((w) => w("Bir araç bir virajı sabit süratle dönüyor; virajın başındaki hızı v₁, sonundaki hızı v₂'dir. Hız değişiminin büyüklüğü |v₂ − v₁| = {D} m/s, iki hızın toplamının büyüklüğü |v₁ + v₂| = {S} m/s'dir. Aracın sürati kaç m/s'dir?",
          "A car goes round a bend at constant speed; its velocity at the start of the bend is v₁ and at the end v₂. The magnitude of the change in velocity is |v₂ − v₁| = {D} m/s and the magnitude of the sum of the two velocities is |v₁ + v₂| = {S} m/s. What is the speed of the car, in m/s?",
          "Ein Auto durchfährt eine Kurve mit konstantem Tempo; seine Geschwindigkeit am Anfang der Kurve ist v₁, am Ende v₂. Der Betrag der Geschwindigkeitsänderung ist |v₂ − v₁| = {D} m/s, der Betrag der Summe beider Geschwindigkeiten |v₁ + v₂| = {S} m/s. Wie groß ist das Tempo des Autos in m/s?")),
        steps: X((w) => [
          w("Sürat sabit olduğundan |v₁| = |v₂| = v. Toplanınca |v₁ + v₂|² + |v₂ − v₁|² = 2(v₁² + v₂²) = 4v².", "Since the speed is constant, |v₁| = |v₂| = v. Adding, |v₁ + v₂|² + |v₂ − v₁|² = 2(v₁² + v₂²) = 4v².", "Da das Tempo konstant ist, gilt |v₁| = |v₂| = v. Addiert: |v₁ + v₂|² + |v₂ − v₁|² = 2(v₁² + v₂²) = 4v²."),
          w("4v² = {=S*S:0} + {=D*D:0} = {=S*S+D*D:0} → v = √{=S*S+D*D:0}/2 = {=sqrt(S*S+D*D)/2:0} m/s.", "4v² = {=S*S:0} + {=D*D:0} = {=S*S+D*D:0} → v = √{=S*S+D*D:0}/2 = {=sqrt(S*S+D*D)/2:0} m/s.", "4v² = {=S*S:0} + {=D*D:0} = {=S*S+D*D:0} → v = √{=S*S+D*D:0}/2 = {=sqrt(S*S+D*D)/2:0} m/s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
