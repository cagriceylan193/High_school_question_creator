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

  // ---------- Aile "vektor-a48" (9 | vektor, açık uçlu, zor): hızları 37°/53° doğrultulu iki vektörün farkı bileşenlerle (Δv = v₂ − v₁) + ortalama ivme ----------
  {
    const { X, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    // her kurguda yön katsayıları (cos, sin): e1x, e1y (v₁), e2x, e2y (v₂); +x sağ/doğu, +y yukarı/kuzey
    const ortak = { v1x: "v1 * e1x", v1y: "v1 * e1y", v2x: "v2 * e2x", v2y: "v2 * e2y", dvx: "v2x - v1x", dvy: "v2y - v1y", dx: "abs(dvx)", dv: "sqrt(dvx * dvx + dvy * dvy)", a: "dv / dt" };
    const P = [120, 88], R = 62;
    const nok = (r, deg) => [P[0] + r * Math.cos(deg * Math.PI / 180), P[1] - r * Math.sin(deg * Math.PI / 180)];
    // yay: a0'dan a1'e (matematik yönünde, a1 > a0) açı yayı + derece yazısı
    const yay = (f, a0, a1, r, et) => {
      const [sx, sy] = nok(r, a0), [ex, ey] = nok(r, a1), [tx, ty] = nok(r + 17, (a0 + a1) / 2);
      return f.path(`M${sx.toFixed(1)},${sy.toFixed(1)} A${r},${r} 0 0 0 ${ex.toFixed(1)},${ey.toFixed(1)}`, "ln") + f.text(tx, ty, et, { cls: "mut", halo: true });
    };
    // o: { d1: [x,y] v₁ yönü, d2: v₂ yönü, yz: vektör adlarının yanı (±1, açı yazısının karşısı), nesne(f), ref (f) (kesik çizgiler), yaylar(f), eks: [x,y] eksen oku yeri }
    const hFig = (o) => (v, f) => {
      const s = f.svg(320, 196), [d1x, d1y] = o.d1, [d2x, d2y] = o.d2;
      s.add(o.ref(f), o.yaylar(f), o.nesne(f));
      s.add(f.vektorOk(P[0] - R * d1x, P[1] + R * d1y, P[0] - 9 * d1x, P[1] + 9 * d1y, "v_1", { cls: "ln", nokta: 0, off: 12 * o.yz }));
      s.add(f.vektorOk(P[0] + 9 * d2x, P[1] - 9 * d2y, P[0] + R * d2x, P[1] - R * d2y, "v_2", { cls: "ln", nokta: 0, off: 12 * o.yz }));
      const [ax, ay] = o.eks;
      s.add(f.arrow(ax, ay, ax + 24, ay, "ln"), f.arrow(ax, ay, ax, ay - 24, "ln"), f.text(ax + 34, ay, "+x", { cls: "mut" }), f.text(ax, ay - 32, "+y", { cls: "mut" }));
      s.add(f.text(60, 182, "v_1 = " + f.$("v1") + " m/s", { halo: true }), f.text(165, 182, "v_2 = " + f.$("v2") + " m/s", { halo: true }), f.text(265, 182, "Δt = " + f.$("dt") + " s", { halo: true }));
      return s;
    };
    const yatay = (f) => f.line(P[0] - 85, P[1], P[0] + 85, P[1], "dash");
    const trig = { tr: "(sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)", en: "(sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8)", de: "(sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)" };
    QB.add({
      id: "yazili-vektor-hiz-degisimi-bilesen-ortalama-ivme", subject: "fizik", topic: "vektor", grade: 9, level: 3,
      aile: "vektor-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 3, unit: "m/s", answer: "dx", decimals: 2,
          text: L3("Hız değişimi vektörünün (Δv = v₂ − v₁) x bileşeninin büyüklüğü kaç m/s'dir?", "What is the magnitude of the x component of the change-in-velocity vector (Δv = v₂ − v₁), in m/s?", "Wie groß ist der Betrag der x-Komponente des Geschwindigkeitsänderungsvektors (Δv = v₂ − v₁) in m/s?"),
          partial: [{ points: 1, text: L3("v₁ ve v₂'yi x ve y bileşenlerine doğru ayırır.", "Resolves v₁ and v₂ correctly into x and y components.", "Zerlegt v₁ und v₂ richtig in x- und y-Komponenten.") }],
          solution: L3("Bileşenler: v₁ = ({=v1x:2}; {=v1y:2}) m/s, v₂ = ({=v2x:2}; {=v2y:2}) m/s. Δvₓ = v₂ₓ − v₁ₓ = {=v2x:2} − ({=v1x:2}) = {=dvx:2} m/s ⇒ büyüklüğü {=dx:2} m/s.",
            "Components: v₁ = ({=v1x:2}; {=v1y:2}) m/s, v₂ = ({=v2x:2}; {=v2y:2}) m/s. Δvₓ = v₂ₓ − v₁ₓ = {=v2x:2} − ({=v1x:2}) = {=dvx:2} m/s ⇒ magnitude {=dx:2} m/s.",
            "Komponenten: v₁ = ({=v1x:2}; {=v1y:2}) m/s, v₂ = ({=v2x:2}; {=v2y:2}) m/s. Δvₓ = v₂ₓ − v₁ₓ = {=v2x:2} − ({=v1x:2}) = {=dvx:2} m/s ⇒ Betrag {=dx:2} m/s.") },
        { kind: "number", points: 3, unit: "m/s", answer: "dv", decimals: 2,
          text: L3("Hız değişiminin büyüklüğü |Δv| kaç m/s'dir?", "What is the magnitude |Δv| of the change in velocity, in m/s?", "Wie groß ist der Betrag |Δv| der Geschwindigkeitsänderung in m/s?"),
          partial: [{ points: 1, text: L3("Δv<sub>y</sub> bileşenini doğru bulur.", "Finds the component Δv<sub>y</sub> correctly.", "Bestimmt die Komponente Δv<sub>y</sub> richtig.") }],
          solution: L3("Δv<sub>y</sub> = {=v2y:2} − ({=v1y:2}) = {=dvy:2} m/s. |Δv| = √(Δvₓ² + Δv<sub>y</sub>²) = √({=dvx:2}² + {=dvy:2}²) = {=dv:2} m/s.",
            "Δv<sub>y</sub> = {=v2y:2} − ({=v1y:2}) = {=dvy:2} m/s. |Δv| = √(Δvₓ² + Δv<sub>y</sub>²) = √({=dvx:2}² + {=dvy:2}²) = {=dv:2} m/s.",
            "Δv<sub>y</sub> = {=v2y:2} − ({=v1y:2}) = {=dvy:2} m/s. |Δv| = √(Δvₓ² + Δv<sub>y</sub>²) = √({=dvx:2}² + {=dvy:2}²) = {=dv:2} m/s.") },
        { kind: "number", points: 2, unit: "m/s²", answer: "a", decimals: 2,
          text: L3("Δt süresindeki ortalama ivmenin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the average acceleration during Δt, in m/s²?", "Wie groß ist der Betrag der mittleren Beschleunigung während Δt in m/s²?"),
          solution: L3("a<sub>ort</sub> = |Δv| / Δt = {=dv:2} / {dt} = {=a:2} m/s².", "a<sub>avg</sub> = |Δv| / Δt = {=dv:2} / {dt} = {=a:2} m/s².", "a<sub>m</sub> = |Δv| / Δt = {=dv:2} / {dt} = {=a:2} m/s².") },
      ],
      scenarios: [
        { // k1 kavşakta dönen otomobil (üstten): doğu → 53° kuzeydoğu
          vars: { p: { values: [1, 2, 3, 4] }, e1x: 1, e1y: 0, e2x: 0.6, e2y: 0.8, v1: pk(20, 15, 25, 10), v2: pk(15, 20, 20, 15), dt: pk(4, 5, 5, 2.5), ...ortak },
          figure: hFig({ d1: [1, 0], d2: [0.6, 0.8], yz: -1, eks: [250, 150], ref: yatay, yaylar: (f) => yay(f, 0, 53.13, 26, "53°"),
            nesne: (f) => f.rect(P[0] - 11, P[1] - 6, 22, 12, "obj", 3) }),
          text: X((w) => w("Üstten görünüşü verilen bir otomobil doğuya (+x) v₁ hızıyla giderken bir kavşakta dönüyor ve Δt süre sonra doğu yönüyle 53° açı yapan kuzeydoğu doğrultusunda v₂ hızıyla ilerliyor. Doğu +x, kuzey +y yönüdür. " + trig.tr + " Aşağıdaki soruları cevaplayınız.",
            "A car, shown from above, moves east (+x) with velocity v₁, turns at a junction and after Δt moves with velocity v₂ in a north-east direction at 53° to east. East is +x, north is +y. " + trig.en + " Answer the questions.",
            "Ein Auto (Draufsicht) fährt mit v₁ nach Osten (+x), biegt an einer Kreuzung ab und fährt nach Δt mit v₂ nach Nordosten, 53° gegen die Ostrichtung. Osten ist +x, Norden +y. " + trig.de + " Beantworte die Fragen.")),
        },
        { // k2 tenis topu rakete çarpıp geri dönüyor (yandan): −x → 37° yukarı +x
          vars: { p: { values: [1, 2, 3, 4] }, e1x: -1, e1y: 0, e2x: 0.8, e2y: 0.6, v1: pk(20, 18, 24, 15), v2: pk(25, 30, 20, 25), dt: pk(0.02, 0.015, 0.025, 0.01), ...ortak },
          figure: hFig({ d1: [-1, 0], d2: [0.8, 0.6], yz: -1, eks: [40, 150], ref: yatay, yaylar: (f) => yay(f, 0, 36.87, 30, "37°"),
            nesne: (f) => f.path(`M${P[0] - 14},${P[1] - 17} A7,17 0 1 0 ${P[0] - 14},${P[1] + 17} A7,17 0 1 0 ${P[0] - 14},${P[1] - 17}`, "ln") + f.line(P[0] - 16, P[1] + 17, P[0] - 24, P[1] + 44, "ln thick") + f.circle(P[0], P[1], 6, "obj") }),
          text: X((w) => w("Yandan görünüşü verilen bir tenis topu yatay olarak −x yönünde v₁ hızıyla gelip rakete çarpıyor; Δt süren temastan sonra yatayla 37° açı yapacak biçimde yukarı doğru v₂ hızıyla geri dönüyor. Yatay sağ +x, düşey yukarı +y yönüdür. " + trig.tr + " Aşağıdaki soruları cevaplayınız.",
            "A tennis ball, shown from the side, arrives horizontally in the −x direction with velocity v₁ and hits a racket; after a contact lasting Δt it flies back upward with velocity v₂ at 37° to the horizontal. Horizontal to the right is +x, vertically up is +y. " + trig.en + " Answer the questions.",
            "Ein Tennisball (Seitenansicht) fliegt waagerecht mit v₁ in −x-Richtung auf einen Schläger; nach einer Kontaktzeit Δt fliegt er mit v₂ unter 37° zur Waagerechten nach oben zurück. Waagerecht nach rechts ist +x, senkrecht nach oben +y. " + trig.de + " Beantworte die Fragen.")),
        },
        { // k3 bilardo topu banda çarpıp yavaşlayarak yansıyor (üstten): bantla 37° gelir, 37° gider
          vars: { p: { values: [1, 2, 3, 4] }, e1x: 0.8, e1y: 0.6, e2x: 0.8, e2y: -0.6, v1: pk(2.5, 3, 2, 4), v2: pk(2, 2.5, 1.5, 3), dt: pk(0.05, 0.04, 0.05, 0.08), ...ortak },
          figure: hFig({ d1: [0.8, 0.6], d2: [0.8, -0.6], yz: 1, eks: [40, 150], ref: (f) => f.rect(P[0] - 95, P[1] - 15, 190, 8, "obj"),
            yaylar: (f) => yay(f, 180, 216.87, 30, "37°") + yay(f, 323.13, 360, 30, "37°"), nesne: (f) => f.circle(P[0], P[1] - 1, 6, "obj") }),
          text: X((w) => w("Üstten görünüşü verilen bir bilardo topu, masanın bandıyla 37° açı yaparak v₁ hızıyla banda çarpıyor ve Δt süren çarpışmadan sonra bantla yine 37° açı yaparak, daha küçük v₂ hızıyla uzaklaşıyor. Bant doğrultusu +x, banda dik ve bant yönü +y'dir. " + trig.tr + " Aşağıdaki soruları cevaplayınız.",
            "A billiard ball, shown from above, hits the cushion with velocity v₁ at 37° to the cushion and, after a collision lasting Δt, moves away with the smaller velocity v₂, again at 37° to the cushion. The cushion line is +x; perpendicular to it, towards the cushion, is +y. " + trig.en + " Answer the questions.",
            "Eine Billardkugel (Draufsicht) trifft mit v₁ unter 37° zur Bande auf die Bande und entfernt sich nach einem Stoß der Dauer Δt mit der kleineren Geschwindigkeit v₂, wieder unter 37° zur Bande. Die Bande verläuft in +x-Richtung, senkrecht dazu zur Bande hin ist +y. " + trig.de + " Beantworte die Fragen.")),
        },
        { // k4 futbol topuna kafa vuruşu (yandan): yukarıdan 53° ile inerken kafayla 37° yukarı geri gönderiliyor
          vars: { p: { values: [1, 2, 3, 4] }, e1x: -0.6, e1y: -0.8, e2x: -0.8, e2y: 0.6, v1: pk(10, 15, 12, 8), v2: pk(12, 10, 15, 10), dt: pk(0.1, 0.08, 0.12, 0.1), ...ortak },
          figure: hFig({ d1: [-0.6, -0.8], d2: [-0.8, 0.6], yz: 1, eks: [250, 150], ref: yatay, yaylar: (f) => yay(f, 0, 53.13, 26, "53°") + yay(f, 143.13, 180, 30, "37°"),
            nesne: (f) => f.insan(P[0] + 9, P[1] + 52, "") + f.circle(P[0], P[1], 6, "obj") }),
          text: X((w) => w("Yandan görünüşü verilen bir futbol topu, yatayla 53° açı yapan doğrultuda aşağı doğru v₁ hızıyla inerken bir oyuncu topa kafa vuruyor. Δt süren temastan sonra top, yatayla 37° açı yaparak yukarı doğru v₂ hızıyla geri gidiyor. Yatay sağ +x, düşey yukarı +y yönüdür. " + trig.tr + " Aşağıdaki soruları cevaplayınız.",
            "A football, shown from the side, comes down with velocity v₁ along a line at 53° to the horizontal when a player heads it. After a contact lasting Δt the ball goes back upward with velocity v₂ at 37° to the horizontal. Horizontal to the right is +x, vertically up is +y. " + trig.en + " Answer the questions.",
            "Ein Fußball (Seitenansicht) fliegt mit v₁ unter 53° zur Waagerechten abwärts, als ein Spieler ihn köpft. Nach einer Kontaktzeit Δt fliegt der Ball mit v₂ unter 37° zur Waagerechten aufwärts zurück. Waagerecht nach rechts ist +x, senkrecht nach oben +y. " + trig.de + " Beantworte die Fragen.")),
        },
        { // k5 buz hokeyi diski sopayla vuruluyor (üstten): −y → +y ile 37° (kuzeybatı)
          vars: { p: { values: [1, 2, 3, 4] }, e1x: 0, e1y: -1, e2x: -0.6, e2y: 0.8, v1: pk(8, 10, 6, 12), v2: pk(15, 20, 18, 25), dt: pk(0.03, 0.04, 0.02, 0.05), ...ortak },
          figure: hFig({ d1: [0, -1], d2: [-0.6, 0.8], yz: -1, eks: [250, 150], ref: (f) => f.line(P[0], P[1] - 80, P[0], P[1] + 75, "dash"), yaylar: (f) => yay(f, 90, 126.87, 30, "37°"),
            nesne: (f) => f.line(P[0] + 10, P[1] + 8, P[0] + 46, P[1] + 44, "ln thick") + f.circle(P[0], P[1], 7, "obj") }),
          text: X((w) => w("Üstten görünüşü verilen buz pistinde bir hokey diski güneye (−y) v₁ hızıyla kayarken bir oyuncu sopayla diske vuruyor. Δt süren temastan sonra disk, kuzey yönüyle 37° açı yapan kuzeybatı doğrultusunda v₂ hızıyla kayıyor. Doğu +x, kuzey +y yönüdür. " + trig.tr + " Aşağıdaki soruları cevaplayınız.",
            "On an ice rink shown from above, a hockey puck slides south (−y) with velocity v₁ when a player hits it with a stick. After a contact lasting Δt the puck slides with velocity v₂ in a north-west direction at 37° to north. East is +x, north is +y. " + trig.en + " Answer the questions.",
            "Auf einer Eisfläche (Draufsicht) gleitet ein Puck mit v₁ nach Süden (−y), als ein Spieler ihn mit dem Schläger trifft. Nach einer Kontaktzeit Δt gleitet der Puck mit v₂ nach Nordwesten, 37° gegen die Nordrichtung. Osten ist +x, Norden +y. " + trig.de + " Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
