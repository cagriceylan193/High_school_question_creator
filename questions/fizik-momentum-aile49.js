// FİZİK · momentum (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile49.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "kutle-merkezi-yurume" (11 | momentum | orta): dış kuvvet yokken iç hareketle cisimlerin yer değiştirmesi ----------
  // Ortak model: başlangıçta durgun sistemde momentum sıfır kalır, kütle merkezi yerinde durur: m·x₁ = M·x₂, göreli yer değiştirme x₁ + x₂.
  {
    const { X, FC } = QB.ORTAK;
    const Ed = (e, d) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    const su = (f, x1, x2, y) => f.path(`M${x1},${y} ` + Array.from({ length: Math.floor((x2 - x1) / 20) }, (_, i) => `q5,-4 10,0 q5,4 10,0`).join(" "), "thin");
    QB.add({
      id: "fiz11-momentum-kutle-merkezi-yurume-orta", subject: "fizik", topic: "momentum", grade: 11, level: 2,
      aile: "kutle-merkezi-yurume", celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1 durgun gölde kayığın bir ucundan öbür ucuna yürüyen kişi → kayığın yer değiştirmesi
          vars: { M: { values: [60, 80, 100, 120] }, m: { values: [40, 50, 60, 70] }, L: { values: [3, 4, 5] } },
          where: ["M >= m", Ed("m * L / (m + M)", 2)],
          answer: "m * L / (m + M)", decimals: 2, unit: "m",
          distractors: ["M * L / (m + M)", "m * L / M", "L / 2", "m * L / (M - m + 10)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yw = 96;
            s.add(su(f, 14, 326, yw + 4), f.poly([[60, yw - 16], [280, yw - 16], [262, yw + 6], [78, yw + 6]], "obj"), f.simge("person", 80, yw - 29),
              f.arrow(100, yw - 52, 250, yw - 52), et(f, 175, yw - 60, FC(f, "yürüyor", "walks", "geht")), f.dimH(80, 260, yw + 30, "L = " + f.n(v.L) + " m", true),
              et(f, 300, yw - 30, f.n(v.M) + " kg", "end"), et(f, 50, yw - 44, f.n(v.m) + " kg", "end"));
            return s;
          },
          text: X((w) => w("Durgun bir göldeki {M} kg kütleli kayığın bir ucunda {m} kg kütleli bir kişi duruyor; kayık da sudadır ve durgundur. Kişi kayık üzerinde, kayığa göre {L} m yürüyerek kayığın öbür ucuna geçiyor. Suyun direnci önemsiz olduğuna göre bu sırada kayık suya göre kaç m yer değiştirir?",
            "On a calm lake a boat of mass {M} kg is at rest with a person of mass {m} kg standing at one end. The person walks {L} m relative to the boat to the other end. With the water's resistance negligible, how many metres does the boat move relative to the water meanwhile?",
            "Auf einem stillen See liegt ein Boot der Masse {M} kg in Ruhe; an einem Ende steht eine Person der Masse {m} kg. Die Person geht relativ zum Boot {L} m bis zum anderen Ende. Um wie viele Meter verschiebt sich das Boot dabei relativ zum Wasser, wenn der Wasserwiderstand vernachlässigbar ist?")),
          steps: X((w) => [
            w("Dış yatay kuvvet yok ve sistem başta durgun → kütle merkezi yerinde kalır: m·x<sub>kişi</sub> = M·x<sub>kayık</sub>, ayrıca x<sub>kişi</sub> + x<sub>kayık</sub> = {L} m.", "No external horizontal force and the system starts at rest → the centre of mass stays put: m·x<sub>person</sub> = M·x<sub>boat</sub>, and x<sub>person</sub> + x<sub>boat</sub> = {L} m.", "Keine äußere waagerechte Kraft und anfangs Ruhe → der Schwerpunkt bleibt liegen: m·x<sub>Person</sub> = M·x<sub>Boot</sub>, außerdem x<sub>Person</sub> + x<sub>Boot</sub> = {L} m."),
            w("x<sub>kayık</sub> = m·L/(m + M) = {m}·{L}/{=m+M} = {=m*L/(m+M):2} m (kişinin ters yönünde).", "x<sub>boat</sub> = m·L/(m + M) = {m}·{L}/{=m+M} = {=m*L/(m+M):2} m (opposite to the person).", "x<sub>Boot</sub> = m·L/(m + M) = {m}·{L}/{=m+M} = {=m*L/(m+M):2} m (entgegen der Person).")]),
        },
        { // k2 havada asılı duran balondan sarkan ip merdivene tırmanan kişi → kişinin yere göre yükselmesi
          vars: { M: { values: [300, 400, 500] }, m: { values: [60, 75, 80, 100] }, h: { values: [4, 5, 6, 8] } },
          where: [Ed("h * M / (m + M)", 2)],
          answer: "h * M / (m + M)", decimals: 2, unit: "m",
          distractors: ["h", "h * m / (m + M)", "h * (m + M) / M", "h * M / (M - m)"],
          figure: (v, f) => {
            const s = f.svg(340, 220), cx = 150;
            s.add(f.path(`M${cx - 30},74 C${cx - 70},40 ${cx - 40},6 ${cx},6 C${cx + 40},6 ${cx + 70},40 ${cx + 30},74`), f.line(cx - 30, 74, cx - 16, 92), f.line(cx + 30, 74, cx + 16, 92),
              f.rect(cx - 18, 92, 36, 22, "obj", 2), f.line(cx - 6, 114, cx - 6, 206), f.line(cx + 6, 114, cx + 6, 206));
            for (let y = 124; y <= 200; y += 12) s.add(f.line(cx - 6, y, cx + 6, y, "thin"));
            s.add(f.simge("person", cx + 22, 176), f.arrow(cx + 44, 196, cx + 44, 150), et(f, cx + 52, 176, FC(f, "merdivene göre ", "relative to ladder ", "relativ zur Leiter ") + f.n(v.h) + " m", "start"),
              et(f, cx + 26, 106, FC(f, "balon + sepet ", "balloon + basket ", "Ballon + Korb ") + f.n(v.M) + " kg", "start"), et(f, cx + 16, 212, f.n(v.m) + " kg", "start"));
            return s;
          },
          text: X((w) => w("Rüzgârsız havada yere göre hareketsiz asılı duran bir sıcak hava balonunun, sepetiyle birlikte kütlesi {M} kg'dır. Sepetten sarkan ip merdivenin alt ucunda {m} kg kütleli bir kişi tutunmaktadır. Kişi merdivene göre {h} m yukarı tırmanırsa yere göre kaç m yükselir? (Balonu taşıyan kaldırma kuvveti değişmiyor, hava direnci önemsiz.)",
            "In still air, a hot-air balloon hangs motionless relative to the ground; balloon and basket together have a mass of {M} kg. A person of mass {m} kg holds on to the lower end of a rope ladder hanging from the basket. If the person climbs {h} m up relative to the ladder, how many metres does the person rise relative to the ground? (The buoyant force on the balloon does not change; air resistance is negligible.)",
            "Bei Windstille schwebt ein Heißluftballon relativ zum Boden still; Ballon und Korb haben zusammen die Masse {M} kg. Am unteren Ende einer vom Korb hängenden Strickleiter hält sich eine Person der Masse {m} kg fest. Um wie viele Meter steigt die Person relativ zum Boden, wenn sie relativ zur Leiter {h} m hochklettert? (Der Auftrieb des Ballons ändert sich nicht, Luftwiderstand vernachlässigbar.)")),
          steps: X((w) => [
            w("Başta sistem dengede ve durgun; düşey dış kuvvetlerin toplamı sıfır kalır → kütle merkezi yükselmez: m·y<sub>kişi</sub> = M·y<sub>balon</sub> (balon iner), y<sub>kişi</sub> + y<sub>balon</sub> = {h} m.", "The system starts at rest in equilibrium; the net vertical external force stays zero → the centre of mass does not rise: m·y<sub>person</sub> = M·y<sub>balloon</sub> (the balloon sinks), y<sub>person</sub> + y<sub>balloon</sub> = {h} m.", "Das System ruht anfangs im Gleichgewicht; die äußere Gesamtkraft bleibt null → der Schwerpunkt steigt nicht: m·y<sub>Person</sub> = M·y<sub>Ballon</sub> (der Ballon sinkt), y<sub>Person</sub> + y<sub>Ballon</sub> = {h} m."),
            w("y<sub>kişi</sub> = M·h/(m + M) = {M}·{h}/{=m+M} = {=h*M/(m+M):2} m.", "y<sub>person</sub> = M·h/(m + M) = {M}·{h}/{=m+M} = {=h*M/(m+M):2} m.", "y<sub>Person</sub> = M·h/(m + M) = {M}·{h}/{=m+M} = {=h*M/(m+M):2} m.")]),
        },
        { // k3 uzayda iki astronot gergin ipi çekerek buluşuyor → A'nın aldığı yol
          vars: { mA: { values: [80, 90, 100] }, mB: { values: [60, 70, 120] }, L: { values: [6, 8, 10, 12] } },
          where: ["abs(mA - mB) >= 10", Ed("L * mB / (mA + mB)", 2)],
          answer: "L * mB / (mA + mB)", decimals: 2, unit: "m",
          distractors: ["L / 2", "L * mA / (mA + mB)", "L * mB / mA", "L * mA / mB"],
          figure: (v, f) => {
            const s = f.svg(340, 140), y = 64;
            s.add(f.simge("person", 50, y), f.simge("person", 290, y), f.line(58, y - 2, 282, y - 2), et(f, 50, y - 24, "A: " + f.n(v.mA) + " kg"), et(f, 290, y - 24, "B: " + f.n(v.mB) + " kg"),
              f.dimH(50, 290, y + 44, f.n(v.L) + " m", true), et(f, 170, y - 30, FC(f, "gergin ip", "taut rope", "straffes Seil")));
            return s;
          },
          text: X((w) => w("Uzay istasyonunun dışında, istasyona göre durgun olan iki astronotun giysileriyle birlikte kütleleri A için {mA} kg, B için {mB} kg'dır. Astronotlar aralarında gergin duran {L} m uzunluğundaki hafif bir ipi elleriyle çekerek birbirine yaklaşıyor ve buluşuyor. Buluşuncaya kadar A astronotu istasyona göre kaç m yol alır?",
            "Outside a space station, two astronauts are at rest relative to the station; with their suits their masses are {mA} kg for A and {mB} kg for B. Pulling hand over hand on a light taut rope of length {L} m between them, they move towards each other and meet. How many metres does astronaut A travel relative to the station until they meet?",
            "Außerhalb einer Raumstation ruhen zwei Astronauten relativ zur Station; mit Anzügen haben sie die Massen {mA} kg (A) und {mB} kg (B). Sie ziehen sich an einem leichten, straffen Seil der Länge {L} m zwischen ihnen Hand über Hand zueinander und treffen sich. Wie viele Meter legt Astronaut A relativ zur Station bis zum Treffen zurück?")),
          steps: X((w) => [
            w("Dış kuvvet yok, sistem başta durgun → kütle merkezi yerinde kalır; buluşma noktası kütle merkezidir: m<sub>A</sub>·x<sub>A</sub> = m<sub>B</sub>·x<sub>B</sub>, x<sub>A</sub> + x<sub>B</sub> = {L} m.", "No external force and the system starts at rest → the centre of mass stays put; they meet at the centre of mass: m<sub>A</sub>·x<sub>A</sub> = m<sub>B</sub>·x<sub>B</sub>, x<sub>A</sub> + x<sub>B</sub> = {L} m.", "Keine äußere Kraft, anfangs Ruhe → der Schwerpunkt bleibt liegen; Treffpunkt ist der Schwerpunkt: m<sub>A</sub>·x<sub>A</sub> = m<sub>B</sub>·x<sub>B</sub>, x<sub>A</sub> + x<sub>B</sub> = {L} m."),
            w("x<sub>A</sub> = m<sub>B</sub>·L/(m<sub>A</sub> + m<sub>B</sub>) = {mB}·{L}/{=mA+mB} = {=L*mB/(mA+mB):2} m.", "x<sub>A</sub> = m<sub>B</sub>·L/(m<sub>A</sub> + m<sub>B</sub>) = {mB}·{L}/{=mA+mB} = {=L*mB/(mA+mB):2} m.", "x<sub>A</sub> = m<sub>B</sub>·L/(m<sub>A</sub> + m<sub>B</sub>) = {mB}·{L}/{=mA+mB} = {=L*mB/(mA+mB):2} m.")]),
        },
        { // k4 sürtünmesiz raydaki yük vagonunda işçi sandığı taban boyunca itiyor → vagonun kayması (cm)
          vars: { M: { values: [1500, 2000, 2500] }, m: { values: [100, 150, 200, 250] }, L: { values: [6, 8, 10] } },
          where: [Ed("100 * m * L / (m + M)", 0)],
          answer: "100 * m * L / (m + M)", decimals: 0, unit: "cm",
          distractors: ["100 * m * L / M", "100 * L * m / (M - m)", "10 * m * L / (m + M)", "100 * m * L / (m + M) / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 160), yr = 116, x1 = 40, x2 = 300, yt = yr - 14;
            s.add(f.line(14, yr, 326, yr, "ln thick"), f.polyline([[x1, 40], [x1, yt], [x2, yt], [x2, 40]]), f.circle(x1 + 40, yr - 7, 7, "obj"), f.circle(x2 - 40, yr - 7, 7, "obj"),
              f.simge("person", x1 + 18, yt - 13), f.rect(x1 + 30, yt - 26, 44, 26, "obj", 2), et(f, x1 + 52, yt - 34, f.n(v.m) + " kg"), f.arrow(x1 + 52, yt - 54, x1 + 132, yt - 54),
              f.dimH(x1 + 52, x1 + 52 + 20 * v.L, 22, f.n(v.L) + " m"), et(f, x2, yr + 24, FC(f, "vagon + işçi ", "wagon + worker ", "Wagen + Arbeiter ") + f.n(v.M) + " kg", "end"));
            return s;
          },
          text: X((w) => w("Sürtünmesiz düz bir rayda durgun duran bir yük vagonunun içinde bir işçi ve {m} kg kütleli bir sandık bulunuyor; vagon ile işçinin toplam kütlesi {M} kg'dır. İşçi yerinden kıpırdamadan sandığı iterek vagonun tabanında {L} m kaydırıyor; sandık tabanla sürtünme yüzünden durup kalıyor. Bu sırada vagon raya göre kaç cm yer değiştirir?",
            "A freight wagon is at rest on a straight frictionless track with a worker and a crate of mass {m} kg inside; wagon and worker together have a mass of {M} kg. Without moving from the spot, the worker pushes the crate so that it slides {L} m along the wagon floor; friction with the floor brings the crate to rest. How many centimetres does the wagon move relative to the track meanwhile?",
            "Ein Güterwagen ruht auf einer geraden, reibungsfreien Schiene; darin befinden sich ein Arbeiter und eine Kiste der Masse {m} kg, Wagen und Arbeiter haben zusammen die Masse {M} kg. Ohne sich von der Stelle zu bewegen, schiebt der Arbeiter die Kiste, sodass sie {L} m über den Wagenboden gleitet und durch die Reibung liegen bleibt. Um wie viele Zentimeter verschiebt sich der Wagen dabei relativ zur Schiene?")),
          steps: X((w) => [
            w("İtme ve sürtünme sistemin iç kuvvetleridir; raydan yatay dış kuvvet gelmez, sistem başta durgun → kütle merkezi yerinde kalır: m·x<sub>sandık</sub> = M·x<sub>vagon</sub>, x<sub>sandık</sub> + x<sub>vagon</sub> = {L} m.", "The push and the friction are internal forces; the track exerts no horizontal force and the system starts at rest → the centre of mass stays put: m·x<sub>crate</sub> = M·x<sub>wagon</sub>, x<sub>crate</sub> + x<sub>wagon</sub> = {L} m.", "Schieben und Reibung sind innere Kräfte; die Schiene übt keine waagerechte Kraft aus, anfangs Ruhe → der Schwerpunkt bleibt liegen: m·x<sub>Kiste</sub> = M·x<sub>Wagen</sub>, x<sub>Kiste</sub> + x<sub>Wagen</sub> = {L} m."),
            w("x<sub>vagon</sub> = m·L/(m + M) = {m}·{L}/{=m+M} = {=m*L/(m+M):2} m = {=100*m*L/(m+M)} cm (sandığın ters yönünde).", "x<sub>wagon</sub> = m·L/(m + M) = {m}·{L}/{=m+M} = {=m*L/(m+M):2} m = {=100*m*L/(m+M)} cm (opposite to the crate).", "x<sub>Wagen</sub> = m·L/(m + M) = {m}·{L}/{=m+M} = {=m*L/(m+M):2} m = {=100*m*L/(m+M)} cm (entgegen der Kiste).")]),
        },
        { // k5 durgun sudaki sal; köpek salın bir ucundan öbürüne koşuyor, salın kaymasından köpeğin kütlesi (ters)
          vars: { M: { values: [150, 200, 240] }, L: { values: [4, 5, 6] }, m: { values: [20, 30, 40] }, x: "m * L / (m + M)" },
          where: [Ed("x", 2)],
          answer: "M * x / (L - x)", decimals: 1, unit: "kg",
          distractors: ["M * x / L", "M * x / (L + x)", "M * (L - x) / x / 10", "2 * M * x / (L - x)"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yw = 96;
            s.add(su(f, 14, 326, yw + 4), f.rect(60, yw - 18, 220, 20, "obj", 2), f.rect(66, yw - 32, 28, 14, "obj", 4), et(f, 80, yw - 40, FC(f, "köpek", "dog", "Hund")),
              f.arrow(104, yw - 44, 240, yw - 44), f.dimH(60, 280, yw + 30, "L = " + f.n(v.L) + " m", true), et(f, 170, yw - 3, f.n(v.M) + " kg"),
              f.arrow(318, yw - 28, 286, yw - 28), et(f, 302, yw - 38, FC(f, "sal: ", "raft: ", "Floß: ") + f.n(v.x) + " m"));
            return s;
          },
          text: X((w) => w("Durgun bir göldeki {M} kg kütleli tahta salın bir ucunda bir köpek duruyor; sal ve köpek durgundur. Köpek salın üzerinde koşarak {L} m uzunluğundaki salın öbür ucuna gidiyor ve duruyor. Bu sırada sal, suya göre köpeğin koştuğu yönün tersine {x} m kayıyor. Suyun direnci önemsiz olduğuna göre köpeğin kütlesi kaç kg'dır?",
            "On a calm lake a wooden raft of mass {M} kg is at rest with a dog standing at one end. The dog runs to the other end of the {L} m long raft and stops. Meanwhile the raft shifts {x} m relative to the water, opposite to the dog's running direction. With the water's resistance negligible, what is the mass of the dog in kg?",
            "Auf einem stillen See ruht ein Holzfloß der Masse {M} kg; an einem Ende steht ein Hund. Der Hund läuft zum anderen Ende des {L} m langen Floßes und bleibt stehen. Dabei verschiebt sich das Floß relativ zum Wasser um {x} m entgegen der Laufrichtung des Hundes. Wie groß ist die Masse des Hundes in kg, wenn der Wasserwiderstand vernachlässigbar ist?")),
          steps: X((w) => [
            w("Kütle merkezi yerinde kalır. Köpek suya göre {L} − {x} = {=L-x:2} m ilerler: m·{=L-x:2} = {M}·{x}.", "The centre of mass stays put. The dog moves {L} − {x} = {=L-x:2} m relative to the water: m·{=L-x:2} = {M}·{x}.", "Der Schwerpunkt bleibt liegen. Der Hund bewegt sich relativ zum Wasser {L} − {x} = {=L-x:2} m: m·{=L-x:2} = {M}·{x}."),
            w("m = {M}·{x}/{=L-x:2} = {=M*x/(L-x):1} kg.", "m = {M}·{x}/{=L-x:2} = {=M*x/(L-x):1} kg.", "m = {M}·{x}/{=L-x:2} = {=M*x/(L-x):1} kg.")]),
        },
      ],
    });
  }

  // ---------- Aile "kutle-degisimi" (11 | momentum | orta): hareket hâlindeki bir cismin kütlesi değişirken yatay momentumun korunması ----------
  // Ortak model: yatay dış kuvvet yok → sistemin yatay momentumu korunur; eklenen ya da ayrılan parçanın yere göre yatay hızı hesaba katılır.
  {
    const { X, FC } = QB.ORTAK;
    const Ed = (e, d) => `abs(${Math.pow(10, d)} * (${e}) - round(${Math.pow(10, d)} * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    const tek = (f, x, y, r = 6) => f.circle(x, y, r, "obj");
    QB.add({
      id: "fiz11-momentum-kutle-degisimi-orta", subject: "fizik", topic: "momentum", grade: 11, level: 2,
      aile: "kutle-degisimi", celdiriciIsaret: true,
      unit: "m/s",
      scenarios: [
        { // k1 siloların altından geçen maden vagonuna düşey cevher boşaltılıyor → yeni hız
          vars: { M: { values: [400, 500, 600] }, m: { values: [100, 200, 300] }, v: { values: [2, 3, 4] } },
          where: [Ed("M * v / (M + m)", 2)],
          answer: "M * v / (M + m)", decimals: 2, unit: "m/s",
          distractors: ["v * (M + m) / M", "v * m / (M + m)", "v * (M - m) / M", "v * M / (M + 2 * m)"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yr = 150, x1 = 130, x2 = 210;
            s.add(f.line(14, yr, 326, yr, "ln thick"), f.rect(x1, yr - 46, x2 - x1, 34, "obj", 2), tek(f, x1 + 16, yr - 6), tek(f, x2 - 16, yr - 6),
              f.rect(140, 10, 60, 34, "obj", 2), f.poly([[140, 44], [200, 44], [178, 64], [162, 64]], "obj"));
            for (const [x, y] of [[164, 76], [176, 82], [168, 90], [172, 70]]) s.add(f.dot(x, y, 2.5));
            s.add(f.arrow(x2 + 10, yr - 30, x2 + 50, yr - 30), et(f, x2 + 62, yr - 30, "v = " + f.n(v.v) + " m/s", "start"), et(f, 210, 30, FC(f, "silo", "hopper", "Bunker"), "start"),
              et(f, x1 - 8, yr - 26, f.n(v.M) + " kg", "end"), et(f, 130, 84, f.n(v.m) + " kg", "end"));
            return s;
          },
          text: X((w) => w("Sürtünmesi önemsiz düz bir rayda {M} kg kütleli boş bir maden vagonu {v} m/s hızla ilerliyor. Vagon bir silonun altından geçerken silodan vagona düşey doğrultuda {m} kg cevher dökülüyor ve cevher vagonda kalıyor. Cevher döküldükten sonra vagonun hızı kaç m/s olur?",
            "On a straight track with negligible friction, an empty mine wagon of mass {M} kg rolls at {v} m/s. As it passes under a hopper, {m} kg of ore falls vertically into it and stays there. What is the wagon's speed, in m/s, after the ore has been loaded?",
            "Auf einer geraden Schiene mit vernachlässigbarer Reibung rollt ein leerer Grubenwagen der Masse {M} kg mit {v} m/s. Als er unter einem Bunker durchfährt, fallen {m} kg Erz senkrecht in den Wagen und bleiben darin. Wie groß ist die Geschwindigkeit des Wagens danach, in m/s?")),
          steps: X((w) => [
            w("Cevherin yatay hızı yoktur; yatay momentum korunur: {M}·{v} + {m}·0 = ({M} + {m})·v'.", "The ore has no horizontal velocity; horizontal momentum is conserved: {M}·{v} + {m}·0 = ({M} + {m})·v'.", "Das Erz hat keine waagerechte Geschwindigkeit; der waagerechte Impuls bleibt erhalten: {M}·{v} + {m}·0 = ({M} + {m})·v'."),
            w("v' = {=M*v}/{=M+m} = {=M*v/(M+m):2} m/s.", "v' = {=M*v}/{=M+m} = {=M*v/(M+m):2} m/s.", "v' = {=M*v}/{=M+m} = {=M*v/(M+m):2} m/s.")]),
        },
        { // k2 buzda kayan kızaktaki sporcu ağırlık topunu geriye atıyor; top yere göre durgun kalıyor → kızağın yeni hızı
          vars: { M: { values: [80, 90, 100] }, m: { values: [4, 5, 8, 10] }, v: { values: [2, 3, 4] } },
          where: [Ed("(M + m) * v / M", 2)],
          answer: "(M + m) * v / M", decimals: 2, unit: "m/s",
          distractors: ["v * M / (M + m)", "v * (M + 2 * m) / M", "v * m / M", "v * (M - m) / M"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yg = 112;
            s.add(f.line(14, yg, 326, yg, "ln thick"), f.path(`M150,${yg - 2} L222,${yg - 2} Q232,${yg - 2} 232,${yg - 10}`), f.line(166, yg - 2, 166, yg - 12), f.line(206, yg - 2, 206, yg - 12),
              f.rect(156, yg - 22, 62, 10, "obj", 2), f.simgeBuyuk("person", 190, yg - 44, 1.6), f.circle(156, yg - 52, 7, "obj"),
              et(f, 146, yg - 52, FC(f, "top ", "ball ", "Kugel ") + f.n(v.m) + " kg", "end"),
              f.arrow(240, yg - 46, 290, yg - 46), et(f, 265, yg - 56, "v = " + f.n(v.v) + " m/s"), et(f, 230, yg - 26, f.n(v.M) + " kg", "start"));
            return s;
          },
          text: X((w) => w("Sürtünmesi önemsiz bir buz pistinde bir kızak, üzerindeki sporcuyla birlikte {v} m/s hızla kayıyor. Sporcunun elinde {m} kg kütleli bir ağırlık topu vardır; sporcu, kızak ve top birlikte hareket etmektedir. Sporcu topu geriye doğru öyle atıyor ki top atıldıktan sonra yere göre yatay hızı sıfır oluyor. Sporcu ile kızağın toplam kütlesi {M} kg olduğuna göre atıştan sonra kızağın hızı kaç m/s olur?",
            "On an ice rink with negligible friction, a sledge with an athlete on it slides at {v} m/s. The athlete holds a {m} kg medicine ball; athlete, sledge and ball move together. The athlete throws the ball backwards in such a way that afterwards its horizontal velocity relative to the ground is zero. The athlete and sledge together have a mass of {M} kg. What is the sledge's speed after the throw, in m/s?",
            "Auf einer Eisbahn mit vernachlässigbarer Reibung gleitet ein Schlitten mit einer Sportlerin darauf mit {v} m/s. Sie hält einen Medizinball von {m} kg; Sportlerin, Schlitten und Ball bewegen sich gemeinsam. Sie wirft den Ball so nach hinten, dass seine waagerechte Geschwindigkeit relativ zum Boden danach null ist. Sportlerin und Schlitten haben zusammen die Masse {M} kg. Wie schnell ist der Schlitten nach dem Wurf, in m/s?")),
          steps: X((w) => [
            w("Atış iç kuvvetle olur; yatay momentum korunur: ({M} + {m})·{v} = {M}·v' + {m}·0.", "The throw involves internal forces; horizontal momentum is conserved: ({M} + {m})·{v} = {M}·v' + {m}·0.", "Der Wurf erfolgt durch innere Kräfte; der waagerechte Impuls bleibt erhalten: ({M} + {m})·{v} = {M}·v' + {m}·0."),
            w("v' = {=(M+m)*v}/{M} = {=(M+m)*v/M:2} m/s.", "v' = {=(M+m)*v}/{M} = {=(M+m)*v/M:2} m/s.", "v' = {=(M+m)*v}/{M} = {=(M+m)*v/M:2} m/s.")]),
        },
        { // k3 su tankeri vagonu tabandaki vanadan (vagona göre düşey) su akıtıyor → hız değişmez
          vars: { M: { values: [20000, 24000, 30000] }, m: { values: [4000, 6000] }, v: { values: [5, 6, 8] } },
          where: [],
          answer: "v", decimals: 1, unit: "m/s",
          distractors: ["v * M / (M - m)", "v * (M - m) / M", "v * M / (M + m)", "v * (M + m) / M"],
          figure: (v, f) => {
            const s = f.svg(340, 160), yr = 136, x1 = 90, x2 = 250;
            s.add(f.line(14, yr, 326, yr, "ln thick"), f.rect(x1, yr - 26, x2 - x1, 8, "obj", 1), f.rect(x1 + 6, yr - 66, x2 - x1 - 12, 40, "obj", 16),
              tek(f, x1 + 24, yr - 9), tek(f, x2 - 24, yr - 9), f.line(170, yr - 18, 170, yr - 12));
            for (const y of [yr - 8, yr - 2]) s.add(f.line(170, y, 170, y + 3, "thin"));
            s.add(f.arrow(x2 + 6, yr - 46, x2 + 56, yr - 46), et(f, x2 + 30, yr - 56, "v = " + f.n(v.v) + " m/s"), et(f, 170, yr - 42, f.n(v.M) + " kg"),
              et(f, 180, yr + 18, FC(f, "vana: ", "valve: ", "Ventil: ") + f.n(v.m) + " kg " + FC(f, "su", "water", "Wasser"), "start"));
            return s;
          },
          text: X((w) => w("Sürtünmesi önemsiz düz bir rayda, içi suyla dolu bir tanker vagonu {v} m/s hızla ilerliyor; vagonun su ile birlikte kütlesi {M} kg'dır. Vagon tabanındaki vana açılınca su, vagona göre düşey doğrultuda aşağı akarak boşalıyor. Vanadan {m} kg su aktıktan sonra vagonun hızı kaç m/s olur?",
            "On a straight track with negligible friction, a tank wagon full of water moves at {v} m/s; together with the water its mass is {M} kg. When a valve in the floor is opened, the water drains out flowing vertically downwards relative to the wagon. What is the wagon's speed, in m/s, after {m} kg of water has flowed out?",
            "Auf einer geraden Schiene mit vernachlässigbarer Reibung fährt ein mit Wasser gefüllter Kesselwagen mit {v} m/s; mit Wasser hat er die Masse {M} kg. Wird ein Ventil im Boden geöffnet, fließt das Wasser relativ zum Wagen senkrecht nach unten ab. Wie schnell ist der Wagen, nachdem {m} kg Wasser ausgeflossen sind, in m/s?")),
          steps: X((w) => [
            w("Su vagona göre düşey aktığından ayrılırken yere göre yatay hızı vagonunkiyle aynıdır ({v} m/s); vagona yatay itme uygulamaz.", "Because the water leaves vertically relative to the wagon, its horizontal velocity relative to the ground equals the wagon's ({v} m/s); it gives the wagon no horizontal push.", "Da das Wasser relativ zum Wagen senkrecht abfließt, hat es beim Austritt dieselbe waagerechte Geschwindigkeit wie der Wagen ({v} m/s); es übt keinen waagerechten Schub aus."),
            w("Momentum: {M}·{v} = {=M-m}·v' + {m}·{v} → v' = {v} m/s; hız değişmez.", "Momentum: {M}·{v} = {=M-m}·v' + {m}·{v} → v' = {v} m/s; the speed does not change.", "Impuls: {M}·{v} = {=M-m}·v' + {m}·{v} → v' = {v} m/s; die Geschwindigkeit ändert sich nicht.")]),
        },
        { // k4 rayda ilerleyen atış arabası ileri doğru mermi atıyor → arabanın yeni hızı
          vars: { Mb: { values: [400, 500, 800, 1000] }, m: { values: [10, 20] }, u: { values: [100, 150, 200] }, v: { values: [4, 5, 6] }, M: "Mb + m" },
          where: ["M * v - m * u >= 0.5 * M", Ed("(M * v - m * u) / (M - m)", 2)],
          answer: "(M * v - m * u) / (M - m)", decimals: 2, unit: "m/s",
          distractors: ["(M * v - m * u) / (M + m)", "(M * v + m * u) / (M - m)", "v", "(M * v - m * u) / (M - m) / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yr = 124, x1 = 70, x2 = 170;
            s.add(f.line(14, yr, 326, yr, "ln thick"), f.rect(x1, yr - 32, x2 - x1, 22, "obj", 2), tek(f, x1 + 18, yr - 6), tek(f, x2 - 18, yr - 6),
              f.poly([[130, yr - 32], [198, yr - 50], [200, yr - 42], [134, yr - 24]], "obj"), f.circle(222, yr - 56, 5, "obj"), f.arrow(232, yr - 59, 286, yr - 73),
              et(f, 290, yr - 84, "u = " + f.n(v.u) + " m/s", "end"), f.arrow(x1 - 4, yr - 54, x1 + 42, yr - 54), et(f, x1 + 18, yr - 64, "v = " + f.n(v.v) + " m/s"),
              et(f, 222, yr - 38, f.n(v.m) + " kg", "start"), et(f, 120, yr + 20, FC(f, "toplam ", "total ", "gesamt ") + f.n(v.M) + " kg"));
            return s;
          },
          text: X((w) => w("Sürtünmesi önemsiz düz bir rayda, üzerinde bir atış düzeneği bulunan araba {v} m/s hızla ilerliyor; arabanın düzenek ve içindeki mermiyle birlikte toplam kütlesi {M} kg'dır. Düzenek, hareket yönünde {m} kg kütleli bir mermiyi yere göre yatay {u} m/s hızla fırlatıyor. Atıştan hemen sonra arabanın hızı kaç m/s olur?",
            "On a straight track with negligible friction, a cart carrying a launcher moves at {v} m/s; cart, launcher and projectile together have a mass of {M} kg. The launcher fires a {m} kg projectile forward with a horizontal speed of {u} m/s relative to the ground. What is the cart's speed, in m/s, just after the shot?",
            "Auf einer geraden Schiene mit vernachlässigbarer Reibung fährt ein Wagen mit einer Abschussvorrichtung mit {v} m/s; Wagen, Vorrichtung und Geschoss haben zusammen die Masse {M} kg. Die Vorrichtung schießt ein Geschoss der Masse {m} kg in Fahrtrichtung mit der waagerechten Geschwindigkeit {u} m/s relativ zum Boden ab. Wie schnell ist der Wagen unmittelbar nach dem Schuss, in m/s?")),
          steps: X((w) => [
            w("Yatay momentum korunur: {M}·{v} = ({M} − {m})·v' + {m}·{u}.", "Horizontal momentum is conserved: {M}·{v} = ({M} − {m})·v' + {m}·{u}.", "Der waagerechte Impuls bleibt erhalten: {M}·{v} = ({M} − {m})·v' + {m}·{u}."),
            w("v' = ({=M*v} − {=m*u})/{=M-m} = {=(M*v-m*u)/(M-m):2} m/s (araba yavaşlar).", "v' = ({=M*v} − {=m*u})/{=M-m} = {=(M*v-m*u)/(M-m):2} m/s (the cart slows down).", "v' = ({=M*v} − {=m*u})/{=M-m} = {=(M*v-m*u)/(M-m):2} m/s (der Wagen wird langsamer).")]),
        },
        { // k5 kendi kendine giden boş kaykaya arkadan koşan çocuk atlıyor → ortak hız
          vars: { M: { values: [3, 4, 5] }, m: { values: [30, 35, 40] }, v1: { values: [1, 1.5, 2] }, v2: { values: [3, 4] } },
          where: [Ed("(M * v1 + m * v2) / (M + m)", 2)],
          answer: "(M * v1 + m * v2) / (M + m)", decimals: 2, unit: "m/s",
          distractors: ["(v1 + v2) / 2", "m * v2 / (M + m)", "v2", "(M * v1 + m * v2) / m"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yg = 118;
            s.add(f.ground(14, 326, yg), f.path(`M180,${yg - 14} L250,${yg - 14} Q256,${yg - 14} 258,${yg - 20}`), f.path(`M180,${yg - 14} Q174,${yg - 14} 172,${yg - 20}`), tek(f, 192, yg - 5, 4.5), tek(f, 238, yg - 5, 4.5),
              f.simgeBuyuk("person", 90, yg - 26, 2), f.arrow(110, yg - 70, 150, yg - 70), et(f, 156, yg - 66, "v₂ = " + f.n(v.v2) + " m/s", "start"),
              f.arrow(196, yg - 34, 240, yg - 34), et(f, 246, yg - 30, "v₁ = " + f.n(v.v1) + " m/s", "start"),
              et(f, 60, yg - 36, f.n(v.m) + " kg", "end"), et(f, 215, yg + 26, FC(f, "kaykay ", "skateboard ", "Skateboard ") + f.n(v.M) + " kg"));
            return s;
          },
          text: X((w) => w("Düz ve yatay bir yolda {M} kg kütleli boş bir kaykay {v1} m/s hızla kendi kendine ilerliyor. Arkasından aynı yönde {v2} m/s hızla koşan {m} kg kütleli bir çocuk kaykayın üzerine atlıyor ve kaykayla birlikte hareket ediyor. Sürtünme önemsiz olduğuna göre çocuk atladıktan sonra kaykayın hızı kaç m/s olur?",
            "On a straight horizontal path an empty skateboard of mass {M} kg rolls on its own at {v1} m/s. A child of mass {m} kg running behind it in the same direction at {v2} m/s jumps onto it and moves on together with the board. With friction negligible, what is the skateboard's speed after the child lands on it, in m/s?",
            "Auf einem geraden, waagerechten Weg rollt ein leeres Skateboard der Masse {M} kg von selbst mit {v1} m/s. Ein Kind der Masse {m} kg, das in derselben Richtung mit {v2} m/s hinterherläuft, springt auf und fährt mit dem Brett weiter. Wie schnell ist das Skateboard danach bei vernachlässigbarer Reibung, in m/s?")),
          steps: X((w) => [
            w("Çocuk ile kaykay birlikte hareket eder (tam esnek olmayan çarpışma); yatay momentum korunur: {M}·{v1} + {m}·{v2} = ({M} + {m})·v'.", "Child and skateboard move together (perfectly inelastic collision); horizontal momentum is conserved: {M}·{v1} + {m}·{v2} = ({M} + {m})·v'.", "Kind und Skateboard bewegen sich gemeinsam (vollkommen unelastischer Stoß); der waagerechte Impuls bleibt erhalten: {M}·{v1} + {m}·{v2} = ({M} + {m})·v'."),
            w("v' = ({=M*v1} + {=m*v2})/{=M+m} = {=(M*v1+m*v2)/(M+m):2} m/s.", "v' = ({=M*v1} + {=m*v2})/{=M+m} = {=(M*v1+m*v2)/(M+m):2} m/s.", "v' = ({=M*v1} + {=m*v2})/{=M+m} = {=(M*v1+m*v2)/(M+m):2} m/s.")]),
        },
      ],
    });
  }
})();
