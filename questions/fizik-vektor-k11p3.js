// FİZİK · Vektörler (11. sınıf, açık uçlu) — k11p3 (#174): akıntılı suda karşıya geçiş, eğik düzlemde yüzeyle açı yapan
// iple çekilen cismin bileşenleri ve ivmesi, dik yollarda giden iki aracın bağıl hızı ve en yakın uzaklığı, üç boyutta
// adım adım yer değiştirme.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k11p3.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;

  // ---------- şekil: iki kıyı, akıntı okları, kayığın yönelişi, genişlik ölçüsü ----------
  const nehirFig = (f, v, o) => {
    const s = f.svg(340, 210), y1 = 40, y2 = 170, x0 = 110;
    s.add(f.line(10, y1, 330, y1, "ln thick"), f.line(10, y2, 330, y2, "ln thick"),
      f.text(330, y1 - 10, o.ust, { a: "end", cls: "mut", halo: true }), f.text(330, y2 + 22, o.alt, { a: "end", cls: "mut", halo: true }));
    for (const [x, y] of [[190, 70], [260, 70], [190, 140], [260, 140]]) s.add(f.arrow(x, y, x + 46, y, "thin", 7));
    s.add(f.text(286, 105, FC(f, "akıntı", "current", "Strömung"), { a: "end", cls: "mut", halo: true }),
      f.rect(x0 - 10, y2 - 22, 20, 14, "obj", 6), f.arrow(x0, y2 - 24, x0, y2 - 84, "acc", 8), f.text(x0 + 8, y2 - 62, "v", { a: "start", cls: "b", halo: true }),
      f.dimV(40, y1, y2, "W", true, true));
    return s;
  };
  const vy = "sqrt(vs * vs + vr * vr)";

  QB.add({
    id: "fiz11-vektor-nehir-gecis-acik", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "k11p3-nehir-gecis", outcome: "FİZ.9.2.4",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "m/s", answer: vy, decimals: 1,
        text: L3("Burun karşı kıyıya dik tutulduğunda, yere (kıyıya) göre hızın büyüklüğü nedir?", "With the bow held at right angles to the bank, what is the magnitude of the velocity relative to the ground (the bank)?", "Wie groß ist die Geschwindigkeit gegenüber dem Ufer, wenn der Bug senkrecht zum Ufer gehalten wird?"),
        solution: L3("Suya göre hız ile akıntı hızı diktir: v = √(v<sub>s</sub>² + v<sub>a</sub>²) = √({vs}² + {vr}²) = {=" + vy + ":2} m/s.", "The velocity relative to the water is perpendicular to the current: v = √(v<sub>w</sub>² + v<sub>c</sub>²) = √({vs}² + {vr}²) = {=" + vy + ":2} m/s.", "Geschwindigkeit gegenüber dem Wasser und Strömung stehen senkrecht: v = √(v<sub>W</sub>² + v<sub>S</sub>²) = √({vs}² + {vr}²) = {=" + vy + ":2} m/s.") },
      { kind: "number", points: 2, unit: "s", answer: "W / vs", decimals: 0,
        text: L3("Bu durumda karşı kıyıya kaç saniyede ulaşılır?", "In this case, how many seconds does it take to reach the opposite bank?", "Nach wie vielen Sekunden wird in diesem Fall das andere Ufer erreicht?"),
        solution: L3("Karşıya geçişi yalnız kıyıya dik bileşen sağlar: t = W / v<sub>s</sub> = {W} / {vs} = {=W/vs:1} s.", "Only the component perpendicular to the bank carries it across: t = W / v<sub>w</sub> = {W} / {vs} = {=W/vs:1} s.", "Nur die Komponente senkrecht zum Ufer bringt es hinüber: t = W / v<sub>W</sub> = {W} / {vs} = {=W/vs:1} s.") },
      { kind: "number", points: 2, unit: "m", answer: "vr * W / vs", decimals: 0,
        text: L3("Karşı kıyıda, tam karşıdaki noktadan akıntı yönünde ne kadar uzağa varılır?", "How far downstream from the point directly opposite does it land on the other bank?", "Wie weit stromabwärts vom genau gegenüberliegenden Punkt kommt es am anderen Ufer an?"),
        solution: L3("x = v<sub>a</sub>·t = {vr} · {=W/vs:1} = {=vr*W/vs:1} m.", "x = v<sub>c</sub>·t = {vr} · {=W/vs:1} = {=vr*W/vs:1} m.", "x = v<sub>S</sub>·t = {vr} · {=W/vs:1} = {=vr*W/vs:1} m.") },
      { kind: "number", points: 3, unit: "s", answer: "W / sqrt(vs * vs - vr * vr)", decimals: 1,
        text: L3("Tam karşıdaki noktaya varmak için burun akıntıya karşı uygun açıyla çevriliyor (suya göre hızın büyüklüğü aynı). Karşıya geçiş kaç saniye sürer?", "To land at the point directly opposite, the bow is turned upstream by a suitable angle (same speed relative to the water). How many seconds does the crossing take?", "Um genau gegenüber anzukommen, wird der Bug passend stromaufwärts gedreht (gleicher Betrag der Geschwindigkeit gegenüber dem Wasser). Wie viele Sekunden dauert die Überfahrt?"),
        partial: [{ points: 1, text: L3("Suya göre hızın akıntıya karşı bileşeninin akıntıyı yok etmesi gerektiğini belirtir.", "States that the upstream component of the velocity relative to the water must cancel the current.", "Erkennt, dass die stromaufwärts gerichtete Komponente die Strömung aufheben muss.") }],
        solution: L3("Akıntıya karşı bileşen {vr} m/s olmalı; kıyıya dik bileşen √({vs}² − {vr}²) = {=sqrt(vs*vs-vr*vr):2} m/s. t = {W} / {=sqrt(vs*vs-vr*vr):2} = {=W/sqrt(vs*vs-vr*vr):1} s.", "The upstream component must be {vr} m/s; the component across is √({vs}² − {vr}²) = {=sqrt(vs*vs-vr*vr):2} m/s. t = {W} / {=sqrt(vs*vs-vr*vr):2} = {=W/sqrt(vs*vs-vr*vr):1} s.", "Die Komponente stromaufwärts muss {vr} m/s sein; quer bleibt √({vs}² − {vr}²) = {=sqrt(vs*vs-vr*vr):2} m/s. t = {W} / {=sqrt(vs*vs-vr*vr):2} = {=W/sqrt(vs*vs-vr*vr):1} s.") },
    ],
    scenarios: [
      { // k1 kürekli kayık
        vars: { vs: { values: [2, 2.5] }, vr: { values: [1.2, 1.5] }, W: { values: [60, 80, 100] } },
        figure: (v, f) => nehirFig(f, v, { ust: FC(f, "karşı kıyı", "far bank", "gegenüberliegendes Ufer"), alt: FC(f, "iskele", "jetty", "Steg") }),
        text: X((w) => w("Genişliği W = {W} m olan bir nehirde su, kıyılara paralel olarak {vr} m/s hızla akıyor. Bir kürekçi kayığı, suya göre {vs} m/s hızla iskeleden karşı kıyıya götürmek istiyor. Aşağıdaki soruları cevaplayınız.",
          "In a river W = {W} m wide the water flows parallel to the banks at {vr} m/s. A rower wants to take a boat from the jetty to the far bank at {vs} m/s relative to the water. Answer the questions below.",
          "In einem W = {W} m breiten Fluss fließt das Wasser parallel zu den Ufern mit {vr} m/s. Ein Ruderer will ein Boot mit {vs} m/s gegenüber dem Wasser vom Steg zum anderen Ufer bringen. Beantworte die folgenden Fragen.")),
      },
      { // k2 boğazda yolcu motoru
        vars: { vs: { values: [5, 6] }, vr: { values: [2, 3] }, W: { values: [600, 900, 1200] } },
        figure: (v, f) => nehirFig(f, v, { ust: FC(f, "Anadolu yakası", "Asian shore", "asiatisches Ufer"), alt: FC(f, "Avrupa yakası", "European shore", "europäisches Ufer") }),
        text: X((w) => w("Boğazın W = {W} m genişliğindeki bir kesiminde yüzey akıntısı kıyıya paralel ve {vr} m/s'dir. Bir yolcu motoru suya göre {vs} m/s hızla Avrupa yakasından Anadolu yakasına geçecektir. Akıntının her yerde aynı olduğunu kabul ediniz. Aşağıdaki soruları cevaplayınız.",
          "In a section of the strait W = {W} m wide, the surface current runs parallel to the shore at {vr} m/s. A passenger boat will cross from the European to the Asian shore at {vs} m/s relative to the water. Assume the current is the same everywhere. Answer the questions below.",
          "In einem W = {W} m breiten Abschnitt der Meerenge verläuft die Oberflächenströmung parallel zur Küste mit {vr} m/s. Ein Fahrgastschiff fährt mit {vs} m/s gegenüber dem Wasser vom europäischen zum asiatischen Ufer. Nimm an, dass die Strömung überall gleich ist. Beantworte die folgenden Fragen.")),
      },
      { // k3 yüzücü
        vars: { vs: { values: [1.2, 1.5] }, vr: { values: [0.5, 0.9] }, W: { values: [30, 45, 60] } },
        figure: (v, f) => nehirFig(f, v, { ust: FC(f, "karşı kıyı", "far bank", "anderes Ufer"), alt: FC(f, "çakıllı kıyı", "pebble beach", "Kiesufer") }),
        text: X((w) => w("Bir yüzücü, akıntı hızı {vr} m/s olan ve W = {W} m genişliğindeki bir çayda karşıya geçecektir. Yüzücünün durgun sudaki hızı {vs} m/s'dir. Aşağıdaki soruları cevaplayınız.",
          "A swimmer is going to cross a stream W = {W} m wide whose current is {vr} m/s. The swimmer's speed in still water is {vs} m/s. Answer the questions below.",
          "Jemand will schwimmend einen W = {W} m breiten Bach mit der Strömung {vr} m/s durchqueren. Die Schwimmgeschwindigkeit in stehendem Wasser beträgt {vs} m/s. Beantworte die folgenden Fragen.")),
      },
      { // k4 sulama kanalı, bakım botu
        vars: { vs: { values: [3, 4] }, vr: { values: [1, 2] }, W: { values: [24, 36] } },
        figure: (v, f) => nehirFig(f, v, { ust: FC(f, "kanal duvarı", "canal wall", "Kanalmauer"), alt: FC(f, "kanal duvarı", "canal wall", "Kanalmauer") }),
        text: X((w) => w("Düz bir sulama kanalında su, duvarlara paralel {vr} m/s hızla akıyor; iki duvar arası W = {W} m'dir. Bakım ekibinin motorlu botu suya göre {vs} m/s hızla bir duvardan karşı duvara gidecektir. Aşağıdaki soruları cevaplayınız.",
          "In a straight irrigation canal the water flows parallel to the walls at {vr} m/s; the walls are W = {W} m apart. The maintenance crew's motorboat will go from one wall to the other at {vs} m/s relative to the water. Answer the questions below.",
          "In einem geraden Bewässerungskanal fließt das Wasser parallel zu den Mauern mit {vr} m/s; die Mauern sind W = {W} m voneinander entfernt. Das Motorboot des Wartungsteams fährt mit {vs} m/s gegenüber dem Wasser von einer Mauer zur anderen. Beantworte die folgenden Fragen.")),
      },
      { // k5 kano eğitimi, geniş nehir
        vars: { vs: { values: [3, 3.5] }, vr: { values: [1.8, 2.4] }, W: { values: [150, 210] } },
        figure: (v, f) => nehirFig(f, v, { ust: FC(f, "hedef şamandıra hattı", "target buoy line", "Zielbojenlinie"), alt: FC(f, "start iskelesi", "start pontoon", "Startsteg") }),
        text: X((w) => w("Kano eğitiminde sporcular, W = {W} m genişliğindeki bir nehirde start iskelesinden karşıdaki şamandıra hattına kürek çekiyor. Nehir {vr} m/s hızla akıyor, bir sporcunun suya göre hızı {vs} m/s'dir. Aşağıdaki soruları cevaplayınız.",
          "In canoe training, athletes paddle from the start pontoon to the buoy line on the other side of a river W = {W} m wide. The river flows at {vr} m/s, and an athlete's speed relative to the water is {vs} m/s. Answer the questions below.",
          "Beim Kanutraining paddeln die Sportler in einem W = {W} m breiten Fluss vom Startsteg zur Bojenlinie gegenüber. Der Fluss fließt mit {vr} m/s, die Geschwindigkeit eines Sportlers gegenüber dem Wasser beträgt {vs} m/s. Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ---------- şekil: eğik düzlem, blok, eğik yüzeyle α açısı yapan ip ----------
  const rampaFig = (f, v, o) => {
    const s = f.svg(340, 230), th = 37, E = { x: 40, yb: 200, L: 250, aci: th, aciEt: "θ", zemin: true, blok: { s: 0.42, w: 58, h: 32, et: "m" } };
    s.add(f.egikDuzlem(E));
    const a = (th * Math.PI) / 180, [px, py] = f.egikNokta(E, 0.42), ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a);
    const sx = px + 29 * ux + 16 * nx, sy = py + 29 * uy + 16 * ny;          // bloğun ön yüzünün ortası
    const b = a + (v.al * Math.PI) / 180, L = 78;
    s.add(f.dashed(sx, sy, sx + 70 * ux, sy + 70 * uy), f.arrow(sx, sy, sx + L * Math.cos(b), sy - L * Math.sin(b), "acc", 9),
      f.text(sx + L * Math.cos(b) + 6, sy - L * Math.sin(b) - 2, "F", { a: "start", cls: "b", halo: true }),
      f.text(sx + 40 * Math.cos(a + (v.al * Math.PI) / 360), sy - 40 * Math.sin(a + (v.al * Math.PI) / 360), "α", { cls: "b", halo: true }),
      f.text(330, 222, o.alt, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  // Eğim hep 37°, ipin yüzeyle açısı 37° ya da 53° (soruda verilen sin/cos değerleri).
  const sT = "0.6", cT = "0.8";
  const cA = "if(al == 37, 0.8, 0.6)", sA = "if(al == 37, 0.6, 0.8)";
  const Fp = "F * " + cA, Nr = "m * 10 * " + cT + " - F * " + sA, ar = "(" + Fp + " - m * 10 * " + sT + " - mu * (" + Nr + ")) / m";

  QB.add({
    id: "fiz11-vektor-rampa-ip-bilesen-acik", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "k11p3-rampa-ip", outcome: "FİZ.11.1.5",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "N", answer: Fp, decimals: 0,
        text: L3("İpteki kuvvetin eğik yüzeye paralel bileşeni kaç newtondur? (sin 37° = 0,6; cos 37° = 0,8; sin 53° = 0,8; cos 53° = 0,6)", "What is the component of the rope force parallel to the slope, in newtons? (sin 37° = 0.6; cos 37° = 0.8; sin 53° = 0.8; cos 53° = 0.6)", "Wie groß ist die zur Schräge parallele Komponente der Seilkraft? (sin 37° = 0,6; cos 37° = 0,8; sin 53° = 0,8; cos 53° = 0,6)"),
        solution: L3("Bileşenler eğik yüzeye göre alınır: F<sub>∥</sub> = F·cos α = {F} · {=" + cA + ":1} = {=" + Fp + ":1} N.", "Take components along the slope: F<sub>∥</sub> = F·cos α = {F} · {=" + cA + ":1} = {=" + Fp + ":1} N.", "Komponenten bezogen auf die Schräge: F<sub>∥</sub> = F·cos α = {F} · {=" + cA + ":1} = {=" + Fp + ":1} N.") },
      { kind: "number", points: 3, unit: "N", answer: Nr, decimals: 0,
        text: L3("Eğik yüzeyin cisme uyguladığı tepki kuvveti kaç newtondur? (g = 10 m/s²)", "What is the normal force of the slope on the object in newtons? (g = 10 m/s²)", "Wie groß ist die Normalkraft der Schräge auf den Körper? (g = 10 m/s²)"),
        partial: [{ points: 1, text: L3("Ağırlığın yüzeye dik bileşenini mg·cos θ olarak yazar.", "Writes the weight component perpendicular to the surface as mg·cos θ.", "Schreibt die zur Fläche senkrechte Gewichtskomponente als mg·cos θ.") }],
        solution: L3("Yüzeye dik doğrultuda denge: N + F·sin α = mg·cos θ → N = {=m*10*" + cT + ":0} − {=F*" + sA + ":1} = {=" + Nr + ":1} N.", "Balance perpendicular to the surface: N + F·sin α = mg·cos θ → N = {=m*10*" + cT + ":0} − {=F*" + sA + ":1} = {=" + Nr + ":1} N.", "Gleichgewicht senkrecht zur Fläche: N + F·sin α = mg·cos θ → N = {=m*10*" + cT + ":0} − {=F*" + sA + ":1} = {=" + Nr + ":1} N.") },
      { kind: "number", points: 1, unit: "N", answer: "mu * (" + Nr + ")", decimals: 1,
        text: L3("Cisim yukarı doğru kayarken etki eden kinetik sürtünme kuvveti kaç newtondur?", "What is the kinetic friction force on the object while it slides up the slope?", "Wie groß ist die Gleitreibungskraft, während der Körper die Schräge hinaufgleitet?"),
        solution: L3("f = μ·N = {mu} · {=" + Nr + ":1} = {=mu*(" + Nr + "):2} N (yokuş aşağı yönlü).", "f = μ·N = {mu} · {=" + Nr + ":1} = {=mu*(" + Nr + "):2} N (directed down the slope).", "f = μ·N = {mu} · {=" + Nr + ":1} = {=mu*(" + Nr + "):2} N (hangabwärts gerichtet).") },
      { kind: "number", points: 3, unit: "m/s²", answer: ar, decimals: 2,
        text: L3("Cismin yokuş yukarı ivmesi kaç m/s²'dir?", "What is the object's acceleration up the slope in m/s²?", "Wie groß ist die Beschleunigung des Körpers hangaufwärts in m/s²?"),
        partial: [{ points: 1, text: L3("Yokuş aşağı yönlü kuvvetleri (mg·sin θ ve sürtünme) doğru belirler.", "Identifies the forces down the slope (mg·sin θ and friction) correctly.", "Bestimmt die hangabwärts wirkenden Kräfte (mg·sin θ und Reibung) richtig.") }],
        solution: L3("a = (F<sub>∥</sub> − mg·sin θ − f) / m = ({=" + Fp + ":1} − {=m*10*" + sT + ":0} − {=mu*(" + Nr + "):2}) / {m} = {=" + ar + ":3} m/s².", "a = (F<sub>∥</sub> − mg·sin θ − f) / m = ({=" + Fp + ":1} − {=m*10*" + sT + ":0} − {=mu*(" + Nr + "):2}) / {m} = {=" + ar + ":3} m/s².", "a = (F<sub>∥</sub> − mg·sin θ − f) / m = ({=" + Fp + ":1} − {=m*10*" + sT + ":0} − {=mu*(" + Nr + "):2}) / {m} = {=" + ar + ":3} m/s².") },
    ],
    scenarios: [
      { // k1 depo rampası, sandık
        vars: { th: "37", m: { values: [20, 25] }, F: { values: [250, 300] }, al: { values: [37, 53] }, mu: { values: [0.2, 0.25] } },
        where: ar + " > 0.3 && " + Nr + " > 0",
        figure: (v, f) => rampaFig(f, v, { alt: FC(f, "yükleme rampası", "loading ramp", "Laderampe") }),
        text: X((w) => w("Bir depoda, eğimi θ = 37° olan yükleme rampasında {m} kg kütleli bir sandık, rampa yüzeyiyle α = {al}° açı yapan bir halatla F = {F} N kuvvetle yukarı doğru çekiliyor. Sandık ile rampa arasındaki kinetik sürtünme katsayısı μ = {mu} alınız. Aşağıdaki soruları cevaplayınız.",
          "In a warehouse, a crate of mass {m} kg is pulled up a loading ramp inclined at θ = 37° by a rope making α = {al}° with the ramp surface, with a force F = {F} N. Take the coefficient of kinetic friction between crate and ramp as μ = {mu}. Answer the questions below.",
          "In einem Lager wird eine Kiste der Masse {m} kg auf einer um θ = 37° geneigten Laderampe an einem Seil, das mit der Rampenfläche den Winkel α = {al}° bildet, mit F = {F} N hinaufgezogen. Die Gleitreibungszahl zwischen Kiste und Rampe sei μ = {mu}. Beantworte die folgenden Fragen.")),
      },
      { // k2 tekne rampası, kayık
        vars: { th: "37", m: { values: [40, 50] }, F: { values: [500, 600] }, al: { values: [37, 53] }, mu: { values: [0.15, 0.2] } },
        where: ar + " > 0.3 && " + Nr + " > 0",
        figure: (v, f) => rampaFig(f, v, { alt: FC(f, "beton tekne rampası", "concrete boat ramp", "Slipanlage aus Beton") }),
        text: X((w) => w("Sezon bitince küçük bir fiber kayık ({m} kg), limandaki θ = 37° eğimli beton rampadan bir vinç halatıyla sudan çıkarılıyor. Halat rampa yüzeyiyle α = {al}° açı yapıyor ve F = {F} N kuvvet uyguluyor. Kayık ile ıslak beton arasındaki kinetik sürtünme katsayısı μ = {mu} alınız (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
          "At the end of the season, a small fibreglass boat ({m} kg) is hauled out of the water up a concrete harbour ramp inclined at θ = 37° by a winch rope. The rope makes α = {al}° with the ramp surface and exerts F = {F} N. Take the coefficient of kinetic friction between boat and wet concrete as μ = {mu} (g = 10 m/s²). Answer the questions below.",
          "Am Saisonende wird ein kleines Kunststoffboot ({m} kg) mit einem Windenseil über eine um θ = 37° geneigte Betonslipanlage aus dem Wasser gezogen. Das Seil bildet mit der Rampenfläche den Winkel α = {al}° und zieht mit F = {F} N. Die Gleitreibungszahl zwischen Boot und nassem Beton sei μ = {mu} (g = 10 m/s²). Beantworte die folgenden Fragen.")),
      },
      { // k3 kayak pistinde malzeme kızağı
        vars: { th: "37", m: { values: [15, 18] }, F: { values: [150, 180] }, al: { values: [37, 53] }, mu: { values: [0.05, 0.1] } },
        where: ar + " > 0.3 && " + Nr + " > 0",
        figure: (v, f) => rampaFig(f, v, { alt: FC(f, "pistte malzeme kızağı", "supply sled on the slope", "Materialschlitten am Hang") }),
        text: X((w) => w("Kurtarma ekibi, θ = 37° eğimli karlı bir yamaçta {m} kg kütleli malzeme kızağını, yamaç yüzeyiyle α = {al}° açı yapan iple F = {F} N kuvvetle yukarı çekiyor. Kızak ile kar arasındaki kinetik sürtünme katsayısı μ = {mu} alınız (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
          "A rescue team pulls a {m} kg supply sled up a snowy slope inclined at θ = 37° with a rope at α = {al}° to the slope surface, using a force of F = {F} N. Take the coefficient of kinetic friction between sled and snow as μ = {mu} (g = 10 m/s²). Answer the questions below.",
          "Ein Rettungsteam zieht einen {m} kg schweren Materialschlitten an einem Seil, das mit der Hangfläche den Winkel α = {al}° bildet, mit F = {F} N einen um θ = 37° geneigten Schneehang hinauf. Die Gleitreibungszahl zwischen Schlitten und Schnee sei μ = {mu} (g = 10 m/s²). Beantworte die folgenden Fragen.")),
      },
      { // k4 inşaatta mermer blok, iskele rampası
        vars: { th: "37", m: { values: [60, 80] }, F: { values: [800, 900] }, al: { values: [37, 53] }, mu: { values: [0.25, 0.3] } },
        where: ar + " > 0.3 && " + Nr + " > 0",
        figure: (v, f) => rampaFig(f, v, { alt: FC(f, "ahşap kalaslı rampa", "plank ramp", "Bohlenrampe") }),
        text: X((w) => w("Bir inşaatta {m} kg kütleli mermer blok, ahşap kalaslardan yapılmış θ = 37° eğimli bir rampada motorlu vinçle çekiliyor. Vinç halatı rampa yüzeyiyle α = {al}° açı yapıyor ve F = {F} N kuvvet uyguluyor. Blok ile kalaslar arasındaki kinetik sürtünme katsayısı μ = {mu} alınız (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
          "On a building site, a {m} kg marble block is hauled by a motor winch up a ramp of wooden planks inclined at θ = 37°. The winch rope makes α = {al}° with the ramp surface and exerts F = {F} N. Take the coefficient of kinetic friction between block and planks as μ = {mu} (g = 10 m/s²). Answer the questions below.",
          "Auf einer Baustelle wird ein {m} kg schwerer Marmorblock mit einer Motorwinde eine um θ = 37° geneigte Rampe aus Holzbohlen hinaufgezogen. Das Windenseil bildet mit der Rampenfläche den Winkel α = {al}° und zieht mit F = {F} N. Die Gleitreibungszahl zwischen Block und Bohlen sei μ = {mu} (g = 10 m/s²). Beantworte die folgenden Fragen.")),
      },
      { // k5 kum tepesinde soğutucu çanta
        vars: { th: "37", m: { values: [8, 10] }, F: { values: [90, 100, 120] }, al: { values: [37, 53] }, mu: { values: [0.3, 0.35] } },
        where: ar + " > 0.3 && " + Nr + " > 0",
        figure: (v, f) => rampaFig(f, v, { alt: FC(f, "kumul yamacı", "sand dune slope", "Dünenhang") }),
        text: X((w) => w("Piknikçiler {m} kg kütleli dolu bir soğutucu çantayı, θ = 37° eğimli bir kumulun yamacında, çanta tutacağına bağlı ve yamaç yüzeyiyle α = {al}° açı yapan bir kayışla F = {F} N kuvvetle sürükleyerek çıkarıyor. Çanta ile kum arasındaki kinetik sürtünme katsayısı μ = {mu} alınız (g = 10 m/s²). Aşağıdaki soruları cevaplayınız.",
          "Picnickers drag a full {m} kg cool box up the side of a dune inclined at θ = 37°, using a strap tied to its handle at α = {al}° to the slope surface and pulling with F = {F} N. Take the coefficient of kinetic friction between box and sand as μ = {mu} (g = 10 m/s²). Answer the questions below.",
          "Eine Picknickgruppe zieht eine volle {m} kg schwere Kühlbox an einem am Griff befestigten Gurt, der mit der Hangfläche den Winkel α = {al}° bildet, mit F = {F} N eine um θ = 37° geneigte Düne hinauf. Die Gleitreibungszahl zwischen Box und Sand sei μ = {mu} (g = 10 m/s²). Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ---------- şekil: dik kesişen iki yol; A güneyden kuzeye, B kavşaktan doğuya ----------
  const kavsakFig = (f, v, o) => {
    const s = f.svg(340, 220), kx = 110, ky = 70;
    if (o.yol) s.add(f.rect(kx - 14, 8, 28, 206, "ghost", 0), f.rect(20, ky - 14, 310, 28, "ghost", 0));
    else s.add(f.dashed(kx, 12, kx, 210), f.dashed(24, ky, 326, ky));
    s.add(f.dot(kx, ky, 3), f.text(kx - 20, ky - 20, "K", { cls: "b", halo: true }));
    const ay = ky + 120;
    s.add(f.rect(kx - 7, ay - 10, 14, 20, "obj", 3), f.arrow(kx, ay - 14, kx, ay - 50, "acc", 8), f.text(kx + 22, ay - 34, "A", { a: "start", cls: "b", halo: true }),
      f.rect(kx + 18, ky - 7, 20, 14, "obj", 3), f.arrow(kx + 42, ky, kx + 86, ky, "acc", 8), f.text(kx + 64, ky - 22, "B", { cls: "b", halo: true }),
      f.dimV(kx - 34, ky, ay, "D", true, true), f.text(328, 16, o.k, { a: "end", cls: "mut", halo: true }),
      f.text(328, 206, o.alt, { a: "end", cls: "mut", halo: true }),
      f.arrow(300, 150, 300, 120, "thin", 6), f.text(300, 110, FC(f, "kuzey", "north", "Nord"), { cls: "mut", halo: true }));
    return s;
  };
  const vbg = "sqrt(vA * vA + vB * vB)";

  QB.add({
    id: "fiz11-vektor-kavsak-en-yakin-uzaklik-acik", subject: "fizik", topic: "vektor", grade: 11, level: 3,
    aile: "k11p3-kavsak-uzaklik", outcome: "FİZ.9.2.4",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "km/h", answer: vbg, decimals: 1,
        text: L3("B'nin A'ya göre hızının büyüklüğü nedir?", "What is the magnitude of B's velocity relative to A?", "Wie groß ist die Geschwindigkeit von B relativ zu A?"),
        solution: L3("v<sub>BA</sub> = v<sub>B</sub> − v<sub>A</sub>; vektörler dik olduğundan |v<sub>BA</sub>| = √({vB}² + {vA}²) = {=" + vbg + ":2} km/h.", "v<sub>BA</sub> = v<sub>B</sub> − v<sub>A</sub>; the vectors are perpendicular, so |v<sub>BA</sub>| = √({vB}² + {vA}²) = {=" + vbg + ":2} km/h.", "v<sub>BA</sub> = v<sub>B</sub> − v<sub>A</sub>; die Vektoren stehen senkrecht, also |v<sub>BA</sub>| = √({vB}² + {vA}²) = {=" + vbg + ":2} km/h.") },
      { kind: "number", points: 2, unit: "km", answer: "sqrt((vB * t1 / 60)^2 + (D - vA * t1 / 60)^2)", decimals: 2,
        text: L3("Başlangıçtan {t1} dakika sonra iki araç arasındaki uzaklık kaç kilometredir?", "How many kilometres apart are the two vehicles {t1} minutes after the start?", "Wie viele Kilometer sind die beiden Fahrzeuge {t1} Minuten nach dem Start voneinander entfernt?"),
        solution: L3("A kavşağa {=D - vA*t1/60:3} km uzakta (kavşağın {if:D - vA*t1/60 >= 0|güneyinde|kuzeyinde}), B kavşaktan {=vB*t1/60:3} km doğuda. Uzaklık = √({=vB*t1/60:3}² + {=D - vA*t1/60:3}²) = {=sqrt((vB * t1 / 60)^2 + (D - vA * t1 / 60)^2):3} km.", "A is {=D - vA*t1/60:3} km from the junction ({if:D - vA*t1/60 >= 0|south|north} of it), B is {=vB*t1/60:3} km east of it. Distance = √({=vB*t1/60:3}² + {=D - vA*t1/60:3}²) = {=sqrt((vB * t1 / 60)^2 + (D - vA * t1 / 60)^2):3} km.", "A ist {=D - vA*t1/60:3} km von der Kreuzung entfernt ({if:D - vA*t1/60 >= 0|südlich|nördlich} davon), B {=vB*t1/60:3} km östlich. Abstand = √({=vB*t1/60:3}² + {=D - vA*t1/60:3}²) = {=sqrt((vB * t1 / 60)^2 + (D - vA * t1 / 60)^2):3} km.") },
      { kind: "number", points: 3, unit: "min", answer: "60 * vA * D / (vA * vA + vB * vB)", decimals: 1,
        text: L3("İki araç başlangıçtan kaç dakika sonra birbirine en yakın olur?", "How many minutes after the start are the two vehicles closest to each other?", "Wie viele Minuten nach dem Start sind sich die beiden Fahrzeuge am nächsten?"),
        partial: [{ points: 1, text: L3("A'ya göre B'nin doğrusal ve sabit hızla hareket ettiğini kullanarak en yakın noktayı bağıl hıza dik doğrultuda arar.", "Uses the fact that, relative to A, B moves in a straight line at constant velocity and looks for the closest point perpendicular to the relative velocity.", "Nutzt, dass sich B relativ zu A geradlinig gleichförmig bewegt, und sucht den nächsten Punkt senkrecht zur Relativgeschwindigkeit.") }],
        solution: L3("A'ya göre B, başlangıçta {D} km kuzeyde ve |v<sub>BA</sub>| hızıyla gidiyor. En yakın an t = D·v<sub>A</sub> / (v<sub>A</sub>² + v<sub>B</sub>²) = {D} · {vA} / {=vA*vA+vB*vB:0} h = {=60 * vA * D / (vA * vA + vB * vB):2} dk.", "Relative to A, B starts {D} km to the north and moves with |v<sub>BA</sub>|. The closest moment is t = D·v<sub>A</sub> / (v<sub>A</sub>² + v<sub>B</sub>²) = {D} · {vA} / {=vA*vA+vB*vB:0} h = {=60 * vA * D / (vA * vA + vB * vB):2} min.", "Relativ zu A startet B {D} km nördlich und bewegt sich mit |v<sub>BA</sub>|. Der nächste Augenblick ist t = D·v<sub>A</sub> / (v<sub>A</sub>² + v<sub>B</sub>²) = {D} · {vA} / {=vA*vA+vB*vB:0} h = {=60 * vA * D / (vA * vA + vB * vB):2} min.") },
      { kind: "number", points: 3, unit: "km", answer: "D * vB / " + vbg, decimals: 2,
        text: L3("İki araç arasındaki en küçük uzaklık kaç kilometredir?", "What is the smallest distance between the two vehicles in kilometres?", "Wie groß ist der kleinste Abstand der beiden Fahrzeuge in Kilometern?"),
        solution: L3("d<sub>en küçük</sub> = D·v<sub>B</sub> / |v<sub>BA</sub>| = {D} · {vB} / {=" + vbg + ":2} = {=D * vB / " + vbg + ":3} km.", "d<sub>min</sub> = D·v<sub>B</sub> / |v<sub>BA</sub>| = {D} · {vB} / {=" + vbg + ":2} = {=D * vB / " + vbg + ":3} km.", "d<sub>min</sub> = D·v<sub>B</sub> / |v<sub>BA</sub>| = {D} · {vB} / {=" + vbg + ":2} = {=D * vB / " + vbg + ":3} km.") },
    ],
    scenarios: [
      { // k1 iki otomobil
        vars: { vA: { values: [60, 80] }, vB: { values: [45, 60] }, D: { values: [3, 4, 5] }, t1: "2" },
        figure: (v, f) => kavsakFig(f, v, { k: FC(f, "K: kavşak", "K: junction", "K: Kreuzung"), yol: true, alt: FC(f, "iki otomobil", "two cars", "zwei Autos") }),
        text: X((w) => w("Dik kesişen iki yoldan birinde A otomobili, kavşağın D = {D} km güneyinden kuzeye doğru {vA} km/h sabit hızla gidiyor. Aynı anda B otomobili kavşaktan geçip doğuya doğru {vB} km/h sabit hızla ilerliyor. Aşağıdaki soruları cevaplayınız.",
          "On one of two roads crossing at right angles, car A starts D = {D} km south of the junction and drives north at a constant {vA} km/h. At the same moment car B passes the junction and drives east at a constant {vB} km/h. Answer the questions below.",
          "Auf einer von zwei sich rechtwinklig kreuzenden Straßen fährt Auto A von einem Punkt D = {D} km südlich der Kreuzung mit konstant {vA} km/h nach Norden. Im selben Moment passiert Auto B die Kreuzung und fährt mit konstant {vB} km/h nach Osten. Beantworte die folgenden Fragen.")),
      },
      { // k2 bisikletli ve koşucu
        vars: { vA: { values: [8, 10, 12] }, vB: { values: [15, 18] }, D: { values: [1, 1.5] }, t1: "3" },
        figure: (v, f) => kavsakFig(f, v, { k: FC(f, "K: patikaların kesişimi", "K: path crossing", "K: Wegkreuzung"), yol: true, alt: FC(f, "A: koşucu, B: bisikletli", "A: runner, B: cyclist", "A: Läufer, B: Radfahrer") }),
        text: X((w) => w("Bir parkta dik kesişen iki patikadan birinde koşucu A, kesişme noktasının D = {D} km güneyinden kuzeye {vA} km/h hızla koşuyor. Aynı anda bisikletli B kesişme noktasından doğuya doğru {vB} km/h hızla geçiyor. Hızlar sabittir. Aşağıdaki soruları cevaplayınız.",
          "In a park, runner A on one of two paths crossing at right angles starts D = {D} km south of the crossing and runs north at {vA} km/h. At the same moment cyclist B passes the crossing heading east at {vB} km/h. Both speeds are constant. Answer the questions below.",
          "In einem Park läuft Läufer A auf einem von zwei sich rechtwinklig kreuzenden Wegen von einem Punkt D = {D} km südlich der Kreuzung mit {vA} km/h nach Norden. Im selben Moment fährt Radfahrer B mit {vB} km/h nach Osten über die Kreuzung. Beide Geschwindigkeiten sind konstant. Beantworte die folgenden Fragen.")),
      },
      { // k3 iki gemi
        vars: { vA: { values: [20, 24] }, vB: { values: [30, 36] }, D: { values: [6, 8, 10] }, t1: "6" },
        figure: (v, f) => kavsakFig(f, v, { k: FC(f, "K: şamandıra", "K: buoy", "K: Boje"), alt: FC(f, "iki gemi, açık deniz", "two ships at sea", "zwei Schiffe auf See") }),
        text: X((w) => w("Açık denizde A gemisi, bir şamandıranın D = {D} km güneyinden tam kuzeye {vA} km/h hızla seyrediyor. Aynı anda B gemisi şamandıranın yanından tam doğuya {vB} km/h hızla geçiyor. Şekildeki K noktası şamandıradır; rotalar dik ve hızlar sabittir. Aşağıdaki soruları cevaplayınız.",
          "At sea, ship A sails due north at {vA} km/h starting D = {D} km south of a buoy. At the same moment ship B passes the buoy heading due east at {vB} km/h. Point K in the figure is the buoy; the courses are perpendicular and the speeds constant. Answer the questions below.",
          "Auf offener See fährt Schiff A von einem Punkt D = {D} km südlich einer Boje mit {vA} km/h genau nach Norden. Im selben Moment passiert Schiff B die Boje genau nach Osten mit {vB} km/h. Punkt K in der Abbildung ist die Boje; die Kurse stehen senkrecht, die Geschwindigkeiten sind konstant. Beantworte die folgenden Fragen.")),
      },
      { // k4 kar küreme aracı ve otobüs
        vars: { vA: { values: [20, 30] }, vB: { values: [40, 50] }, D: { values: [2, 2.5] }, t1: "2" },
        figure: (v, f) => kavsakFig(f, v, { k: FC(f, "K: kavşak", "K: junction", "K: Kreuzung"), yol: true, alt: FC(f, "A: kar küreme aracı, B: otobüs", "A: snowplough, B: bus", "A: Schneepflug, B: Bus") }),
        text: X((w) => w("Bir kasabada kar küreme aracı A, ana caddedeki kavşağın D = {D} km güneyinden kuzeye {vA} km/h hızla ilerliyor. Aynı anda belediye otobüsü B kavşaktan geçip dik kesişen caddede doğuya {vB} km/h hızla gidiyor. Hızlar sabittir. Aşağıdaki soruları cevaplayınız.",
          "In a small town, snowplough A moves north along the main street at {vA} km/h, starting D = {D} km south of a junction. At the same moment town bus B passes the junction and heads east along the crossing street at {vB} km/h. The speeds are constant. Answer the questions below.",
          "In einer Kleinstadt fährt Schneepflug A auf der Hauptstraße von einem Punkt D = {D} km südlich einer Kreuzung mit {vA} km/h nach Norden. Im selben Moment passiert Stadtbus B die Kreuzung und fährt auf der Querstraße mit {vB} km/h nach Osten. Die Geschwindigkeiten sind konstant. Beantworte die folgenden Fragen.")),
      },
      { // k5 iki küçük uçak (aynı irtifa)
        vars: { vA: { values: [180, 240] }, vB: { values: [240, 300] }, D: { values: [20, 30] }, t1: "3" },
        figure: (v, f) => kavsakFig(f, v, { k: FC(f, "K: radyo vericisi", "K: radio beacon", "K: Funkfeuer"), alt: FC(f, "iki eğitim uçağı (aynı irtifa)", "two trainer aircraft (same altitude)", "zwei Schulflugzeuge (gleiche Höhe)") }),
        text: X((w) => w("Aynı irtifada uçan iki eğitim uçağından A, bir radyo vericisinin D = {D} km güneyinden kuzeye {vA} km/h hızla uçuyor. Aynı anda B uçağı vericinin tam üstünden doğuya {vB} km/h hızla geçiyor. Şekildeki K noktası vericidir; hızlar sabittir. Hava trafik kontrolü uçaklar arasındaki uzaklığı izliyor. Aşağıdaki soruları cevaplayınız.",
          "Of two trainer aircraft flying at the same altitude, A flies north at {vA} km/h starting D = {D} km south of a radio beacon. At the same moment aircraft B passes directly over the beacon heading east at {vB} km/h. Point K in the figure is the beacon; the speeds are constant. Air traffic control is watching the distance between them. Answer the questions below.",
          "Von zwei Schulflugzeugen in gleicher Höhe fliegt A von einem Punkt D = {D} km südlich eines Funkfeuers mit {vA} km/h nach Norden. Im selben Moment überfliegt B das Funkfeuer genau nach Osten mit {vB} km/h. Punkt K in der Abbildung ist das Funkfeuer; die Geschwindigkeiten sind konstant. Die Flugsicherung beobachtet den Abstand. Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ---------- şekil: eğik izdüşümle üç eksen ve adım adım yol ----------
  const ucBoyutFig = (f, v, o) => {
    const s = f.svg(340, 240);
    const Q = (x, y, z) => [x + 0.55 * y, z + 0.4 * y];                       // eğik izdüşüm (birim: metre)
    const pts = [[0, 0, 0], [v.a, 0, 0], [v.a, v.b, 0], [v.a, v.b, v.c], [v.a - v.e, v.b, v.c]];
    const uc = pts.map((p) => Q(...p));
    const W = Math.max(...uc.map((p) => p[0])), H = Math.max(...uc.map((p) => p[1]));
    const sk = Math.min(200 / W, 150 / H), ox = 120, oy = 200;
    const P = (x, y, z) => { const q = Q(x, y, z); return [ox + sk * q[0], oy - sk * q[1]]; };
    const tx = 24, ty = 92;                                                   // sol üstte eksen üçlüsü
    s.add(f.arrow(tx, ty, tx + 40, ty, "thin", 6), f.arrow(tx, ty, tx + 22, ty - 16, "thin", 6), f.arrow(tx, ty, tx, ty - 40, "thin", 6),
      f.text(tx + 40, ty + 14, o.x, { a: "middle", cls: "mut", halo: true, size: 11 }), f.text(tx + 26, ty - 20, o.y, { a: "start", cls: "mut", halo: true, size: 11 }),
      f.text(tx - 2, ty - 46, o.z, { a: "start", cls: "mut", halo: true, size: 11 }));
    const pp = pts.map((p) => P(...p)), n = pp.length - (v.e > 0 ? 1 : 2);
    s.add(f.polyline(pp.slice(0, n + 1), "ln thick"), f.dashed(pp[0][0], pp[0][1], pp[n][0], pp[n][1]));
    const off = [[0, 14], [12, 4], [12, 0], [0, -10]];                         // parça numaraları
    for (let i = 0; i < n; i++) s.add(f.text((pp[i][0] + pp[i + 1][0]) / 2 + off[i][0], (pp[i][1] + pp[i + 1][1]) / 2 + off[i][1], String(i + 1), { cls: "b", halo: true, size: 11 }));
    s.add(f.dot(pp[0][0], pp[0][1], 3.5), f.dot(pp[n][0], pp[n][1], 3.5),
      f.text(pp[0][0] - 6, pp[0][1] + 14, "O", { a: "end", cls: "b", halo: true }), f.text(pp[n][0] - 8, pp[n][1] - 8, o.son, { a: "end", cls: "b", halo: true }),
      f.text(334, 16, o.ust, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  const dX = "(a - e)", dmag = "sqrt(" + dX + "^2 + b * b + c * c)";

  QB.add({
    id: "fiz11-vektor-uc-boyut-yer-degistirme-acik", subject: "fizik", topic: "vektor", grade: 11, level: 2,
    aile: "k11p3-uc-boyut", outcome: "FİZ.9.2.4",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "m", answer: "sqrt(" + dX + "^2 + b * b)", decimals: 1,
        text: L3("Toplam yer değiştirmenin yatay düzlemdeki bileşeninin büyüklüğü nedir?", "What is the magnitude of the horizontal-plane component of the total displacement?", "Wie groß ist der Betrag der Komponente der Gesamtverschiebung in der waagerechten Ebene?"),
        solution: L3("Yatay bileşenler: x yönünde {a} − {e} = {=" + dX + ":1} m, y yönünde {b} m. |Δr<sub>yatay</sub>| = √({=" + dX + ":1}² + {b}²) = {=sqrt(" + dX + "^2 + b * b):2} m.", "Horizontal components: {a} − {e} = {=" + dX + ":1} m along x and {b} m along y. |Δr<sub>horizontal</sub>| = √({=" + dX + ":1}² + {b}²) = {=sqrt(" + dX + "^2 + b * b):2} m.", "Waagerechte Komponenten: {a} − {e} = {=" + dX + ":1} m in x-Richtung, {b} m in y-Richtung. |Δr<sub>waagerecht</sub>| = √({=" + dX + ":1}² + {b}²) = {=sqrt(" + dX + "^2 + b * b):2} m.") },
      { kind: "number", points: 2, unit: "m", answer: dmag, decimals: 1,
        text: L3("Toplam yer değiştirmenin büyüklüğü nedir?", "What is the magnitude of the total displacement?", "Wie groß ist der Betrag der Gesamtverschiebung?"),
        partial: [{ points: 1, text: L3("Yer değiştirmeyi bileşenleriyle (x, y, z) doğru yazar.", "Writes the displacement correctly in components (x, y, z).", "Schreibt die Verschiebung richtig in Komponenten (x, y, z).") }],
        solution: L3("Δr = ({=" + dX + ":1}, {b}, {c}) m; |Δr| = √({=" + dX + ":1}² + {b}² + {c}²) = {=" + dmag + ":2} m.", "Δr = ({=" + dX + ":1}, {b}, {c}) m; |Δr| = √({=" + dX + ":1}² + {b}² + {c}²) = {=" + dmag + ":2} m.", "Δr = ({=" + dX + ":1}, {b}, {c}) m; |Δr| = √({=" + dX + ":1}² + {b}² + {c}²) = {=" + dmag + ":2} m.") },
      { kind: "number", points: 2, unit: "m/s", answer: dmag + " / T", decimals: 2,
        text: L3("Hareketin tamamı {T} s sürdüğüne göre ortalama hızın büyüklüğü nedir?", "The whole motion takes {T} s. What is the magnitude of the average velocity?", "Die ganze Bewegung dauert {T} s. Wie groß ist der Betrag der Durchschnittsgeschwindigkeit?"),
        solution: L3("v<sub>ort</sub> = |Δr| / t = {=" + dmag + ":2} / {T} = {=" + dmag + " / T:3} m/s.", "v<sub>avg</sub> = |Δr| / t = {=" + dmag + ":2} / {T} = {=" + dmag + " / T:3} m/s.", "v<sub>m</sub> = |Δr| / t = {=" + dmag + ":2} / {T} = {=" + dmag + " / T:3} m/s.") },
      { kind: "number", points: 2, unit: "m/s", answer: "(a + b + c + e) / T", decimals: 2,
        text: L3("Ortalama sürat nedir?", "What is the average speed?", "Wie groß ist die durchschnittliche Bahngeschwindigkeit?"),
        solution: L3("Alınan yol = {a} + {b} + {c} + {e} = {=a+b+c+e:1} m; ortalama sürat = {=a+b+c+e:1} / {T} = {=(a + b + c + e) / T:3} m/s. Yol, yer değiştirmeden büyüktür.", "Path length = {a} + {b} + {c} + {e} = {=a+b+c+e:1} m; average speed = {=a+b+c+e:1} / {T} = {=(a + b + c + e) / T:3} m/s. The path is longer than the displacement.", "Weglänge = {a} + {b} + {c} + {e} = {=a+b+c+e:1} m; durchschnittliche Bahngeschwindigkeit = {=a+b+c+e:1} / {T} = {=(a + b + c + e) / T:3} m/s. Der Weg ist länger als die Verschiebung.") },
    ],
    scenarios: [
      { // k1 kargo dronu
        vars: { a: { values: [120, 160] }, b: { values: [90, 120] }, c: { values: [40, 60] }, e: { values: [30, 40] }, T: { values: [50, 60] } },
        figure: (v, f) => ucBoyutFig(f, v, { x: FC(f, "doğu", "east", "Ost"), y: FC(f, "kuzey", "north", "Nord"), z: FC(f, "yukarı", "up", "oben"), son: "S", ust: FC(f, "kargo dronu", "delivery drone", "Lieferdrohne") }),
        text: X((w) => w("Bir kargo dronu O noktasından kalkıp yerden düşük bir yükseklikte önce {a} m doğuya, sonra {b} m kuzeye gidiyor; ardından {c} m dikey yükselip bir apartmanın çatısındaki teslim kutusuna ulaşmak için {e} m batıya ilerliyor ve S noktasında duruyor. Aşağıdaki soruları cevaplayınız (doğu x, kuzey y, yukarı z yönüdür).",
          "A delivery drone leaves point O and, flying low, goes {a} m east and then {b} m north; it then climbs {c} m vertically and moves {e} m west to reach a delivery box on a roof, stopping at point S. Answer the questions below (east is x, north is y, up is z).",
          "Eine Lieferdrohne startet in O und fliegt dicht über dem Boden zuerst {a} m nach Osten, dann {b} m nach Norden; danach steigt sie {c} m senkrecht und fliegt {e} m nach Westen zu einer Paketbox auf einem Dach, wo sie in S anhält. Beantworte die folgenden Fragen (Osten ist x, Norden y, oben z).")),
      },
      { // k2 inşaat vinci kancası
        vars: { a: { values: [20, 25, 30] }, b: { values: [12, 16] }, c: { values: [18, 24] }, e: { values: [6, 8] }, T: { values: [40, 50] } },
        figure: (v, f) => ucBoyutFig(f, v, { x: FC(f, "ray", "rail", "Schiene"), y: FC(f, "kol", "jib", "Ausleger"), z: FC(f, "yukarı", "up", "oben"), son: "S", ust: FC(f, "vinç kancası", "crane hook", "Kranhaken") }),
        text: X((w) => w("Bir kule vinç, kancasını O noktasından S noktasına taşıyor: kanca önce vincin rayı boyunca (x) {a} m, sonra kol boyunca (y) {b} m kayıyor, ardından {c} m yukarı çekiliyor ve son olarak ray boyunca {e} m geri gelerek S'de duruyor. Eksenler birbirine diktir. Aşağıdaki soruları cevaplayınız.",
          "A tower crane moves its hook from point O to point S: the hook first travels {a} m along the crane's rail (x), then {b} m along the jib (y), is then lifted {c} m and finally moves {e} m back along the rail, stopping at S. The axes are mutually perpendicular. Answer the questions below.",
          "Ein Turmdrehkran bewegt seinen Haken von O nach S: Der Haken fährt zuerst {a} m entlang der Kranschiene (x), dann {b} m entlang des Auslegers (y), wird dann {c} m gehoben und fährt schließlich {e} m auf der Schiene zurück, bis er in S anhält. Die Achsen stehen senkrecht aufeinander. Beantworte die folgenden Fragen.")),
      },
      { // k3 binada yürüyen kişi + asansör
        vars: { a: { values: [30, 40] }, b: { values: [15, 20] }, c: { values: [12, 15, 18] }, e: { values: [10, 12] }, T: { values: [120, 150] } },
        figure: (v, f) => ucBoyutFig(f, v, { x: FC(f, "koridor", "corridor", "Flur"), y: FC(f, "yan koridor", "side corridor", "Seitenflur"), z: FC(f, "yukarı", "up", "oben"), son: "S", ust: FC(f, "hastanede yürüyüş", "walk in a hospital", "Weg im Krankenhaus") }),
        text: X((w) => w("Bir ziyaretçi hastanenin girişindeki O noktasından ana koridor boyunca {a} m yürüyor, sağdaki dik yan koridora girip {b} m daha yürüyor, asansörle {c} m yukarı çıkıyor ve üst kattaki koridorda geri yönde {e} m yürüyerek S odasına ulaşıyor. Aşağıdaki soruları cevaplayınız (koridorlar ve asansör birbirine diktir).",
          "A visitor walks {a} m along the main corridor from the hospital entrance O, turns into the perpendicular side corridor and walks {b} m more, goes {c} m up in the lift and walks {e} m back along the upper corridor to reach room S. Answer the questions below (the corridors and the lift shaft are mutually perpendicular).",
          "Ein Besucher geht vom Krankenhauseingang O {a} m den Hauptflur entlang, biegt in den senkrechten Seitenflur ein und geht {b} m weiter, fährt mit dem Aufzug {c} m nach oben und geht im oberen Flur {e} m zurück bis zum Zimmer S. Beantworte die folgenden Fragen (Flure und Aufzugsschacht stehen senkrecht aufeinander).")),
      },
      { // k4 yuvaya dönen kuş (yükselip uzaklaşma)
        vars: { a: { values: [50, 60] }, b: { values: [40, 45] }, c: { values: [20, 30] }, e: "0", T: { values: [15, 20] } },
        figure: (v, f) => ucBoyutFig(f, v, { x: FC(f, "doğu", "east", "Ost"), y: FC(f, "kuzey", "north", "Nord"), z: FC(f, "yukarı", "up", "oben"), son: FC(f, "yuva", "nest", "Nest"), ust: FC(f, "kuşun uçuşu (basitleştirilmiş)", "bird's flight (simplified)", "Flug eines Vogels (vereinfacht)") }),
        text: X((w) => w("Bir leylek, tarladaki O noktasından kalkıp yere yakın uçarak {a} m doğuya, sonra {b} m kuzeye gidiyor; ardından {c} m dikey yükselerek bir direğin tepesindeki yuvasına konuyor. Kuşun yolunu birbirine dik bu üç parçadan oluşmuş gibi düşününüz. Aşağıdaki soruları cevaplayınız.",
          "A stork takes off from point O in a field and, flying close to the ground, goes {a} m east and then {b} m north; it then rises {c} m vertically and lands on its nest on top of a pole. Treat the bird's path as made of these three perpendicular parts. Answer the questions below.",
          "Ein Storch startet in O auf einem Feld und fliegt dicht über dem Boden {a} m nach Osten, dann {b} m nach Norden; danach steigt er {c} m senkrecht und landet auf seinem Nest auf einem Mast. Betrachte den Weg als aus diesen drei senkrechten Teilstücken zusammengesetzt. Beantworte die folgenden Fragen.")),
      },
      { // k5 madende kafes ve galeri
        vars: { a: { values: [80, 100] }, b: { values: [60, 75] }, c: { values: [45, 60] }, e: { values: [20, 25] }, T: { values: [300, 400] } },
        figure: (v, f) => ucBoyutFig(f, v, { x: FC(f, "galeri 1", "tunnel 1", "Stollen 1"), y: FC(f, "galeri 2", "tunnel 2", "Stollen 2"), z: FC(f, "yukarı", "up", "oben"), son: "S", ust: FC(f, "maden ocağı", "mine", "Bergwerk") }),
        text: X((w) => w("Bir maden ocağında işçi, alt kattaki O noktasından birinci galeri boyunca {a} m, ona dik ikinci galeri boyunca {b} m yürüyor; kafes asansörle {c} m yukarı çıkıp üst katta birinci galeriye paralel bir tünelde geri yönde {e} m ilerleyerek S çıkış noktasına varıyor. Aşağıdaki soruları cevaplayınız.",
          "In a mine, a worker walks {a} m along the first tunnel from point O on the lower level and {b} m along a second, perpendicular tunnel; then rides the cage {c} m up and walks {e} m back along an upper tunnel parallel to the first, reaching exit S. Answer the questions below.",
          "In einem Bergwerk geht ein Arbeiter vom Punkt O auf der unteren Sohle {a} m den ersten Stollen entlang und {b} m einen dazu senkrechten zweiten Stollen; dann fährt er mit dem Förderkorb {c} m nach oben und geht oben in einem zum ersten parallelen Stollen {e} m zurück bis zum Ausgang S. Beantworte die folgenden Fragen.")),
      },
    ],
  });
})();
