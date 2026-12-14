// FİZİK · vektor (9. sınıf) — aile 48: açık uçlu iki kalıp (aynı doğrultudaki hızlar: gidiş–dönüşten cismin ve ortamın hızı; bileşenlerle hız değişimi vektörü).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile48.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "vektor-a48" (9 | vektor, açık uçlu, orta): aynı doğrultudaki hız vektörleri; gidiş (ortamla aynı yön) ve dönüş (zıt yön) sürelerinden cismin ve ortamın hızı (ters soru) ----------
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    const ortak = { t1: "d / (v + u)", t2: "d / (v - u)", vg: "d / t1", vd: "d / t2", vv: "(vg + vd) / 2", uu: "(vg - vd) / 2" };
    // düzenek + A–B arası uzaklık + ortamın akış oku; altta veri satırı
    const gFig = (ciz, x1, x2, oy, ad, ly = 98) => (v, f) => {
      const s = f.svg(320, 176);
      s.add(ciz(f), f.dimH(x1, x2, 112, "d", true));
      s.add(f.arrow(130, oy, 190, oy, "ln"), f.text(160, oy - 12, ad(f), { cls: "mut", halo: true }));
      s.add(f.text(x1, ly, "A", { cls: "b", halo: true }), f.text(x2, ly, "B", { cls: "b", halo: true }));
      s.add(f.text(70, 150, "d = " + f.$("d") + " m", { halo: true }), f.text(170, 150, "t_1 = " + f.$("t1") + " s", { halo: true }), f.text(260, 150, "t_2 = " + f.$("t2") + " s", { halo: true }));
      return s;
    };
    QB.add({
      id: "yazili-vektor-ayni-dogrultu-gidis-donus-hizlar", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "vektor-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: "vg", decimals: 2,
          text: L3("A'dan B'ye gidişte cismin yere göre hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of the body's velocity relative to the ground on the way from A to B, in m/s?", "Wie groß ist der Betrag der Geschwindigkeit des Körpers relativ zum Boden auf dem Hinweg von A nach B in m/s?"),
          solution: L3("v<sub>gidiş</sub> = d / t₁ = {d} / {t1} = {vg} m/s.", "v<sub>out</sub> = d / t₁ = {d} / {t1} = {vg} m/s.", "v<sub>hin</sub> = d / t₁ = {d} / {t1} = {vg} m/s.") },
        { kind: "number", points: 3, unit: "m/s", answer: "vv", decimals: 2,
          text: L3("Cismin ortama göre (kendi) hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of the body's own velocity relative to the medium, in m/s?", "Wie groß ist der Betrag der Eigengeschwindigkeit des Körpers relativ zum Medium in m/s?"),
          partial: [{ points: 1, text: L3("Gidişte hızların toplandığını, dönüşte çıkarıldığını yazar.", "States that the velocities add on the way out and subtract on the way back.", "Gibt an, dass sich die Geschwindigkeiten auf dem Hinweg addieren und auf dem Rückweg subtrahieren.") }],
          solution: L3("Dönüş: v<sub>dönüş</sub> = d / t₂ = {d} / {t2} = {vd} m/s. Vektörler aynı doğrultuda: gidişte v + u = {vg}, dönüşte v − u = {vd} ⇒ v = ({vg} + {vd}) / 2 = {vv} m/s.",
            "Return: v<sub>back</sub> = d / t₂ = {d} / {t2} = {vd} m/s. The vectors lie on one line: on the way out v + u = {vg}, on the way back v − u = {vd} ⇒ v = ({vg} + {vd}) / 2 = {vv} m/s.",
            "Rückweg: v<sub>zurück</sub> = d / t₂ = {d} / {t2} = {vd} m/s. Die Vektoren liegen auf einer Geraden: hin v + u = {vg}, zurück v − u = {vd} ⇒ v = ({vg} + {vd}) / 2 = {vv} m/s.") },
        { kind: "number", points: 2, unit: "m/s", answer: "uu", decimals: 2,
          text: L3("Ortamın ({if:kurgu == 1|akıntının|}{if:kurgu == 2|bandın|}{if:kurgu == 3|rüzgârın|}{if:kurgu == 4|merdivenin|}{if:kurgu == 5|suyun|}) yere göre hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of the velocity of the medium ({if:kurgu == 1|current|}{if:kurgu == 2|walkway|}{if:kurgu == 3|wind|}{if:kurgu == 4|escalator|}{if:kurgu == 5|water|}) relative to the ground, in m/s?", "Wie groß ist der Betrag der Geschwindigkeit des Mediums ({if:kurgu == 1|Strömung|}{if:kurgu == 2|Laufband|}{if:kurgu == 3|Wind|}{if:kurgu == 4|Rolltreppe|}{if:kurgu == 5|Wasser|}) relativ zum Boden in m/s?"),
          solution: L3("u = (v<sub>gidiş</sub> − v<sub>dönüş</sub>) / 2 = ({vg} − {vd}) / 2 = {uu} m/s.", "u = (v<sub>out</sub> − v<sub>back</sub>) / 2 = ({vg} − {vd}) / 2 = {uu} m/s.", "u = (v<sub>hin</sub> − v<sub>zurück</sub>) / 2 = ({vg} − {vd}) / 2 = {uu} m/s.") },
      ],
      scenarios: [
        { // k1 nehirde motorlu kayık: iki iskele arası akıntı yönünde gidiş, akıntıya karşı dönüş
          vars: { p: { values: [1, 2, 3, 4] }, d: pk(1200, 1800, 1350, 2400), v: pk(5, 4, 6, 7), u: pk(1, 2, 1.5, 1), ...ortak },
          figure: gFig((f) => f.su(20, 300, 80) + f.rect(16, 74, 22, 10, "obj") + f.rect(282, 74, 22, 10, "obj") + f.tekne(90, 80, "", 52), 27, 293, 40, (f) => FC(f, "akıntı", "current", "Strömung")),
          text: X((w) => w("Bir nehirde aralarında d = {d} m uzaklık bulunan A ve B iskeleleri arasında motorlu bir kayık sefer yapıyor. Kayık A'dan B'ye akıntı yönünde t₁ = {t1} s'de, B'den A'ya akıntıya karşı t₂ = {t2} s'de gidiyor. Kayığın suya göre hızı ve akıntının hızı sabittir ve aynı doğrultudadır. Aşağıdaki soruları cevaplayınız.",
            "A motorboat runs between the piers A and B on a river, which are d = {d} m apart. The boat goes from A to B with the current in t₁ = {t1} s and from B to A against the current in t₂ = {t2} s. The boat's velocity relative to the water and the velocity of the current are constant and lie on the same line. Answer the questions.",
            "Ein Motorboot pendelt auf einem Fluss zwischen den Anlegestellen A und B, die d = {d} m voneinander entfernt sind. Mit der Strömung fährt es von A nach B in t₁ = {t1} s, gegen die Strömung von B nach A in t₂ = {t2} s. Die Geschwindigkeit des Bootes relativ zum Wasser und die der Strömung sind konstant und liegen auf derselben Geraden. Beantworte die Fragen.")),
        },
        { // k2 havalimanında yürüyen bant: bant yönünde yürüyerek gidiş, bandın üzerinde ters yönde yürüyerek dönüş
          vars: { p: { values: [1, 2, 3, 4] }, d: pk(60, 48, 72, 90), v: pk(1.5, 1.4, 1.6, 1.2), u: pk(0.9, 1, 0.8, 0.6), ...ortak },
          figure: gFig((f) => f.rect(20, 80, 280, 10, "obj", 4) + f.circle(25, 85, 4) + f.circle(295, 85, 4) + f.insan(80, 80, ""), 20, 300, 30, (f) => FC(f, "bant", "walkway", "Laufband"), 104),
          text: X((w) => w("Bir havalimanında d = {d} m uzunluğundaki yürüyen bandın A ucundan bir yolcu bant üzerinde, bandın hareket yönünde yürüyerek t₁ = {t1} s'de B ucuna varıyor. Unuttuğu bavulu için aynı bandın üzerinde ters yönde aynı hızla yürüyerek B'den A'ya t₂ = {t2} s'de dönüyor. Yolcunun banda göre yürüme hızı ve bandın hızı sabittir. Aşağıdaki soruları cevaplayınız.",
            "At an airport a passenger walks on a moving walkway of length d = {d} m in the direction the walkway moves and gets from end A to end B in t₁ = {t1} s. To fetch a forgotten suitcase the passenger walks back on the same walkway against its motion at the same pace and returns from B to A in t₂ = {t2} s. The passenger's walking speed relative to the walkway and the walkway's speed are constant. Answer the questions.",
            "Auf einem Flughafen geht ein Fahrgast auf einem d = {d} m langen Laufband in dessen Bewegungsrichtung und gelangt in t₁ = {t1} s vom Ende A zum Ende B. Für einen vergessenen Koffer geht er auf demselben Band mit gleichem Tempo gegen die Laufrichtung zurück und braucht von B nach A t₂ = {t2} s. Die Gehgeschwindigkeit relativ zum Band und die Bandgeschwindigkeit sind konstant. Beantworte die Fragen.")),
        },
        { // k3 dron: iki direk arası rüzgârı arkasına alarak gidiş, rüzgâra karşı dönüş
          vars: { p: { values: [1, 2, 3, 4] }, d: pk(480, 540, 600, 720), v: pk(12, 15, 10, 14), u: pk(4, 3, 2, 4), ...ortak },
          figure: gFig((f) => f.kule(27, 46, 100) + f.kule(293, 46, 100) + f.dron(90, 70, "") + f.ground(10, 310, 100), 27, 293, 30, (f) => FC(f, "rüzgâr", "wind", "Wind"), 36),
          text: X((w) => w("Bir dron, aralarında d = {d} m bulunan A ve B direkleri arasında uçarak ölçüm yapıyor. A'dan B'ye rüzgârı arkasına alarak t₁ = {t1} s'de, B'den A'ya rüzgâra karşı t₂ = {t2} s'de uçuyor. Dronun havaya göre hızı ve rüzgârın hızı sabittir ve aynı doğrultudadır. Aşağıdaki soruları cevaplayınız.",
            "A drone takes measurements flying between the poles A and B, which are d = {d} m apart. It flies from A to B with the wind behind it in t₁ = {t1} s and from B to A against the wind in t₂ = {t2} s. The drone's velocity relative to the air and the wind velocity are constant and lie on the same line. Answer the questions.",
            "Eine Drohne misst im Flug zwischen den Masten A und B, die d = {d} m voneinander entfernt sind. Mit Rückenwind fliegt sie von A nach B in t₁ = {t1} s, gegen den Wind von B nach A in t₂ = {t2} s. Die Geschwindigkeit der Drohne relativ zur Luft und die Windgeschwindigkeit sind konstant und liegen auf derselben Geraden. Beantworte die Fragen.")),
        },
        { // k4 yürüyen merdiven: yukarı giden merdivende yukarı koşarak çıkış, aynı merdivende aşağı koşarak iniş
          vars: { p: { values: [1, 2, 3, 4] }, d: pk(15, 12, 18, 24), v: pk(2, 1.5, 2.5, 2.5), u: 0.5, ...ortak },
          figure: (v, f) => {
            const s = f.svg(320, 176), o = { x: 60, yb: 112, L: 200, aci: 24, aciEt: "" };
            const [ax, ay] = f.egikNokta(o, 0), [bx, by] = f.egikNokta(o, 1), [px, py] = f.egikNokta(o, 0.3);
            s.add(f.egikDuzlem(o), f.insan(px, py, ""), f.text(ax - 10, ay - 8, "A", { cls: "b", halo: true }), f.text(bx + 10, by, "B", { cls: "b", halo: true }));
            const [q1x, q1y] = f.egikNokta(o, 0.55), [q2x, q2y] = f.egikNokta(o, 0.8);
            s.add(f.arrow(q1x + 8, q1y + 22, q2x + 8, q2y + 22, "ln"), f.text(205, 101, FC(f, "merdiven", "escalator", "Rolltreppe"), { cls: "mut", halo: true }));
            s.add(f.text(70, 150, "d = " + f.$("d") + " m", { halo: true }), f.text(170, 150, "t_1 = " + f.$("t1") + " s", { halo: true }), f.text(260, 150, "t_2 = " + f.$("t2") + " s", { halo: true }));
            return s;
          },
          text: X((w) => w("Bir alışveriş merkezinde A'dan B'ye yukarı doğru hareket eden yürüyen merdivenin boyu d = {d} m'dir. Bir çocuk merdivenin üzerinde yukarı koşarak A'dan B'ye t₁ = {t1} s'de çıkıyor; sonra aynı merdivenin üzerinde aynı hızla aşağı koşarak B'den A'ya t₂ = {t2} s'de iniyor. Çocuğun merdivene göre koşma hızı ve merdivenin hızı sabittir. Aşağıdaki soruları cevaplayınız.",
            "In a shopping centre an escalator moving upward from A to B has a length of d = {d} m. A child runs up on the escalator from A to B in t₁ = {t1} s, then runs down on the same escalator at the same pace from B to A in t₂ = {t2} s. The child's running speed relative to the escalator and the escalator's speed are constant. Answer the questions.",
            "In einem Einkaufszentrum ist eine von A nach B aufwärts fahrende Rolltreppe d = {d} m lang. Ein Kind läuft auf ihr in t₁ = {t1} s von A nach B hinauf und dann mit gleichem Tempo auf derselben Rolltreppe in t₂ = {t2} s von B nach A hinunter. Die Laufgeschwindigkeit des Kindes relativ zur Treppe und die Geschwindigkeit der Treppe sind konstant. Beantworte die Fragen.")),
        },
        { // k5 su borusu içinde temizleme robotu: akış yönünde gidiş, akışa karşı dönüş
          vars: { p: { values: [1, 2, 3, 4] }, d: pk(30, 24, 36, 28), v: pk(0.5, 0.6, 0.45, 0.55), u: pk(0.25, 0.2, 0.15, 0.15), ...ortak },
          figure: gFig((f) => f.rect(20, 60, 280, 34, "liq") + f.line(20, 60, 300, 60, "ln thick") + f.line(20, 94, 300, 94, "ln thick") + f.simge("robot", 90, 79), 20, 300, 40, (f) => FC(f, "su akışı", "water flow", "Wasserstrom"), 52),
          text: X((w) => w("İçinden su akan düz bir borunun A ve B noktaları arasındaki d = {d} m'lik bölümünü bir temizleme robotu tarıyor. Robot A'dan B'ye su akışı yönünde t₁ = {t1} s'de, B'den A'ya akışa karşı t₂ = {t2} s'de gidiyor. Robotun suya göre hızı ve suyun akış hızı sabittir ve boru doğrultusundadır. Aşağıdaki soruları cevaplayınız.",
            "A cleaning robot scans the d = {d} m section between points A and B of a straight pipe through which water flows. The robot travels from A to B with the flow in t₁ = {t1} s and from B to A against the flow in t₂ = {t2} s. The robot's velocity relative to the water and the flow velocity of the water are constant and along the pipe. Answer the questions.",
            "Ein Reinigungsroboter fährt den d = {d} m langen Abschnitt zwischen den Punkten A und B eines geraden, wasserdurchflossenen Rohrs ab. Mit der Strömung fährt er von A nach B in t₁ = {t1} s, gegen die Strömung von B nach A in t₂ = {t2} s. Die Geschwindigkeit des Roboters relativ zum Wasser und die Strömungsgeschwindigkeit sind konstant und verlaufen entlang des Rohrs. Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
