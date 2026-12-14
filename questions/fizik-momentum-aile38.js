// FİZİK · momentum (11. sınıf hücresi, Maarif 12: FİZ.12.1.3 / FİZ.12.1.4) — aile-38 (#68): 3 kolay test kalıbı.
// F–t grafiğinin altındaki alan (itme), ortalama kuvvet = Δp/Δt, çarpışmada bir cismin son hızı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile38.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;
  const E0 = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const ONCE = (f) => FC(f, "Önce", "Before", "Vorher");
  const SONRA = (f) => FC(f, "Sonra", "After", "Nachher");
  const DUR = (f) => FC(f, "durgun", "at rest", "in Ruhe");

  // önce/sonra iki panel (figures.js'teki iki panelli düzenle aynı; panel başlıkları çerçeve içinde kalsın diye y = 16)
  function osFig(f, o) {
    const W = 340, ph = 100, yz = 84, s = f.svg(W, 2 * ph);
    const pan = (araclar) => f.arabaDizisi({ x1: 14, x2: W - 14, yz, zemin: o.zemin, araclar });
    s.add(pan(o.once), `<g transform="translate(0 ${ph})">${pan(o.sonra)}</g>`, f.dashed(6, ph, W - 6, ph),
      f.text(8, 16, ONCE(f), { a: "start", cls: "b", halo: true }), f.text(8, ph + 16, SONRA(f), { a: "start", cls: "b", halo: true }));
    return s;
  }

  // F–t grafiği: pts [[t, F]…]; xt/yt işaretler; o: {tb ("s"/"ms"), ad (sağ üst nesne adı), fy (y etiket biçimi), ymin}
  function ftFig(f, pts, xt, yt, o = {}) {
    const tm = Math.max(...pts.map((p) => p[0])), pm = Math.max(...pts.map((p) => p[1]));
    const ymin = o.ymin || 0, s = f.svg(340, ymin ? 200 : 170);
    s.add(f.graph({ x: 70, y: 30, w: 200, h: ymin ? 140 : 110, xmax: tm * 1.18, ymin, ymax: pm * 1.25, xticks: xt, yticks: yt, pts,
      fx: (t) => f.n(t), fy: o.fy || ((F) => f.n(F)), xLabel: "t (" + (o.tb || "s") + ")", yLabel: "F (N)" }));
    if (o.ad) s.add(f.text(330, 14, o.ad, { a: "end", cls: "mut", halo: true }));
    return s;
  }

  // ---------- Aile "momentum-ft-alan" (11 | momentum | kolay): F–t grafiğinin altındaki alan = itme = Δp ----------
  QB.add({
    id: "fiz11-momentum-ft-alan-itme-kolay", subject: "fizik", topic: "momentum", grade: 11, level: 1,
    aile: "momentum-ft-alan", celdiriciIsaret: true,
    unit: "N·s",
    scenarios: [
      { // k1 tenis raketi: simetrik üçgen, süre ms
        vars: { Fm: { values: [300, 400, 500, 600] }, t: { values: [4, 5, 6, 8] } },
        answer: "Fm * t / 2000", decimals: 2, unit: "N·s",
        distractors: ["Fm * t / 1000", "Fm * t / 4000", "Fm * t / 2", "Fm * t / 200"],
        figure: (v, f) => ftFig(f, [[0, 0], [v.t / 2, v.Fm], [v.t, 0]], [v.t / 2, v.t], [v.Fm], { tb: "ms", ad: FC(f, "raket–top", "racket–ball", "Schläger–Ball") }),
        text: X((w) => w("Bir tenis oyuncusu topa vuruyor. Raketin topa uyguladığı kuvvetin temas süresince zamana göre değişimi grafikteki gibidir. Raketin topa uyguladığı itmenin büyüklüğü kaç N·s'dir?",
          "A tennis player hits the ball. The graph shows how the force of the racket on the ball changes with time during the contact. What is the magnitude of the impulse the racket gives the ball, in N·s?",
          "Eine Tennisspielerin schlägt den Ball. Das Diagramm zeigt, wie sich die Kraft des Schlägers auf den Ball während des Kontakts mit der Zeit ändert. Wie groß ist der Kraftstoß des Schlägers auf den Ball, in N·s?")),
        steps: X((w) => [
          w("İtme, F–t grafiğinin altında kalan alana eşittir. Grafik bir üçgendir; süre saniyeye çevrilir: {t} ms = {=t/1000:3} s.", "The impulse equals the area under the F–t graph. The graph is a triangle; convert the time to seconds: {t} ms = {=t/1000:3} s.", "Der Kraftstoß ist die Fläche unter dem F–t-Diagramm. Das Diagramm ist ein Dreieck; die Zeit in Sekunden: {t} ms = {=t/1000:3} s."),
          w("I = ½ · {Fm} · {=t/1000:3} = {=Fm*t/2000:2} N·s.", "I = ½ · {Fm} · {=t/1000:3} = {=Fm*t/2000:2} N·s.", "I = ½ · {Fm} · {=t/1000:3} = {=Fm*t/2000:2} N·s.")]),
      },
      { // k2 model roket motoru: yamuk itki eğrisi
        vars: { F: { values: [6, 8, 10, 12] }, a: { values: [0.2, 0.4] }, b: { values: [1, 1.5, 2] }, c: { values: [0.2, 0.4, 0.6] } },
        where: [E1("F * (b + (a + c) / 2)"), "c / (a + b + c) >= 0.153"], // son iki t işareti (a+b, a+b+c) grafikte en az 26 px ayrı
        answer: "F * (b + (a + c) / 2)", decimals: 1, unit: "N·s",
        distractors: ["F * (a + b + c)", "F * b", "F * (a + b + c) / 2", "F * (2 * b + a + c)"],
        figure: (v, f) => ftFig(f, [[0, 0], [v.a, v.F], [v.a + v.b, v.F], [v.a + v.b + v.c, 0]], [v.a, v.a + v.b, v.a + v.b + v.c], [v.F], { ad: FC(f, "roket motoru", "rocket motor", "Raketenmotor") }),
        text: X((w) => w("Bir model roket motorunun ürettiği itki kuvvetinin zamana göre değişimi grafikteki gibidir. Motor yanma süresince rokete toplam kaç N·s itme uygular?",
          "The graph shows how the thrust of a model rocket motor changes with time. What total impulse does the motor give the rocket during the burn, in N·s?",
          "Das Diagramm zeigt, wie sich die Schubkraft eines Modellraketenmotors mit der Zeit ändert. Welchen Gesamtkraftstoß erteilt der Motor der Rakete während der Brenndauer, in N·s?")),
        steps: X((w) => [
          w("İtme = grafiğin altındaki alan: yükselen üçgen + dikdörtgen + inen üçgen.", "Impulse = area under the graph: rising triangle + rectangle + falling triangle.", "Kraftstoß = Fläche unter dem Diagramm: ansteigendes Dreieck + Rechteck + abfallendes Dreieck."),
          w("I = ½·{F}·{a} + {F}·{b} + ½·{F}·{c} = {=F*a/2:2} + {=F*b:1} + {=F*c/2:2} = {=F*(b+(a+c)/2):1} N·s.", "I = ½·{F}·{a} + {F}·{b} + ½·{F}·{c} = {=F*a/2:2} + {=F*b:1} + {=F*c/2:2} = {=F*(b+(a+c)/2):1} N·s.", "I = ½·{F}·{a} + {F}·{b} + ½·{F}·{c} = {=F*a/2:2} + {=F*b:1} + {=F*c/2:2} = {=F*(b+(a+c)/2):1} N·s.")]),
      },
      { // k3 hava rayı arabası: önce ileri, sonra geri yönde kuvvet (net alan)
        vars: { F1: { values: [0.4, 0.6, 0.8] }, t1: { values: [2, 3, 4] }, F2: { values: [0.2, 0.3] }, t2: { values: [1, 2] } },
        where: ["F1 * t1 - F2 * t2 >= 0.2", "abs(F1 * t2 - F2 * t1) > 0.01", "abs(F1 * t1 - 2 * F2 * t2) > 0.01"],
        answer: "F1 * t1 - F2 * t2", decimals: 1, unit: "kg·m/s",
        distractors: ["F1 * t1 + F2 * t2", "F1 * t1", "F2 * t2", "(F1 - F2) * (t1 + t2)"],
        figure: (v, f) => ftFig(f, [[0, 0], [0, v.F1], [v.t1, v.F1], [v.t1, -v.F2], [v.t1 + v.t2, -v.F2], [v.t1 + v.t2, 0]], [v.t1, v.t1 + v.t2], [v.F1, -v.F2],
          { ymin: -v.F2 * 1.6, ad: FC(f, "hava rayı arabası", "air-track cart", "Luftkissenwagen") }),
        text: X((w) => w("Hava rayındaki bir arabaya ray doğrultusunda etki eden net kuvvetin zamana göre değişimi grafikteki gibidir (pozitif yön arabanın ilk hareket yönüdür). 0–{=t1+t2} s aralığında arabanın momentumundaki değişimin büyüklüğü kaç kg·m/s'dir?",
          "The graph shows the net force along the track on a cart on an air track as a function of time (positive is the cart's initial direction of motion). What is the magnitude of the change in the cart's momentum between 0 and {=t1+t2} s, in kg·m/s?",
          "Das Diagramm zeigt die Nettokraft längs der Schiene auf einen Wagen auf einer Luftkissenbahn in Abhängigkeit von der Zeit (positiv ist die anfängliche Bewegungsrichtung). Wie groß ist die Impulsänderung des Wagens zwischen 0 und {=t1+t2} s, in kg·m/s?")),
        steps: X((w) => [
          w("Momentum değişimi net itmeye eşittir: Δp = eksenin üstündeki alan − altındaki alan.", "The change in momentum equals the net impulse: Δp = area above the axis − area below the axis.", "Die Impulsänderung ist der Nettokraftstoß: Δp = Fläche oberhalb der Achse − Fläche unterhalb."),
          w("Δp = {F1}·{t1} − {F2}·{t2} = {=F1*t1:1} − {=F2*t2:1} = {=F1*t1-F2*t2:1} kg·m/s.", "Δp = {F1}·{t1} − {F2}·{t2} = {=F1*t1:1} − {=F2*t2:1} = {=F1*t1-F2*t2:1} kg·m/s.", "Δp = {F1}·{t1} − {F2}·{t2} = {=F1*t1:1} − {=F2*t2:1} = {=F1*t1-F2*t2:1} kg·m/s.")]),
      },
      { // k4 hareketli kızak arkadan itiliyor: kuvvet doğrusal azalıyor; ilk momentum verili, son momentum sorulur
        vars: { p0: { values: [40, 60, 80, 100] }, F0: { values: [40, 50, 60, 80] }, t: { values: [1, 2, 3, 4] } },
        answer: "p0 + F0 * t / 2", decimals: 0, unit: "kg·m/s",
        distractors: ["p0 + F0 * t", "F0 * t / 2", "(p0 + F0 * t) / 2", "p0 + F0 * t / 4"],
        figure: (v, f) => ftFig(f, [[0, 0], [0, v.F0], [v.t, 0]], [v.t], [v.F0], { ad: FC(f, "kızak", "sled", "Schlitten") }),
        text: X((w) => w("Sürtünmesiz sayılan buzda kayan, çocukla birlikte momentumu {p0} kg·m/s olan bir kızak, arkasından hareket yönünde itiliyor. İtme kuvvetinin zamana göre değişimi grafikteki gibidir. İtme bittiğinde kızağın momentumu kaç kg·m/s olur?",
          "A sled with a child, sliding on ice with negligible friction, has a momentum of {p0} kg·m/s. It is pushed from behind in its direction of motion; the graph shows the pushing force against time. What is the sled's momentum when the push ends, in kg·m/s?",
          "Ein Schlitten mit Kind gleitet auf nahezu reibungsfreiem Eis mit einem Impuls von {p0} kg·m/s. Er wird von hinten in Bewegungsrichtung geschoben; das Diagramm zeigt die Schubkraft über der Zeit. Wie groß ist der Impuls des Schlittens am Ende des Schiebens, in kg·m/s?")),
        steps: X((w) => [
          w("İtme = üçgenin alanı: I = ½·{F0}·{t} = {=F0*t/2} N·s (hareket yönünde).", "Impulse = triangle area: I = ½·{F0}·{t} = {=F0*t/2} N·s (in the direction of motion).", "Kraftstoß = Dreiecksfläche: I = ½·{F0}·{t} = {=F0*t/2} N·s (in Bewegungsrichtung)."),
          w("p_son = p_ilk + I = {p0} + {=F0*t/2} = {=p0+F0*t/2} kg·m/s.", "p_final = p_initial + I = {p0} + {=F0*t/2} = {=p0+F0*t/2} kg·m/s.", "p_End = p_Anfang + I = {p0} + {=F0*t/2} = {=p0+F0*t/2} kg·m/s.")]),
      },
      { // k5 ters soru: futbol topu durgunken vurulur; hız ve temas süresinden en büyük kuvvet
        vars: { v: { values: [20, 25, 30] }, tp: { values: [2, 3] }, t: { values: [8, 9, 10, 12] } },
        where: [E0("900 * v / t")],
        answer: "900 * v / t", decimals: 0, unit: "N",
        distractors: ["450 * v / t", "225 * v / t", "0.9 * v / t", "2000 * v / t"],
        figure: (v, f) => ftFig(f, [[0, 0], [v.tp, 1], [v.t, 0]], [v.tp, v.t], [1], { tb: "ms", fy: () => "F_{max}", ad: FC(f, "ayak–top", "foot–ball", "Fuß–Ball") }),
        text: X((w) => w("Bir futbolcu, durgun duran 0,45 kg kütleli topa vuruyor; top {v} m/s süratle ayağından ayrılıyor. Ayağın topa uyguladığı kuvvetin zamana göre değişimi grafikteki gibidir. F<sub>max</sub> kaç N'dur?",
          "A footballer kicks a 0.45 kg ball that is at rest; the ball leaves the foot at {v} m/s. The graph shows how the force of the foot on the ball changes with time. What is F<sub>max</sub>, in N?",
          "Ein Fußballer schießt einen ruhenden Ball der Masse 0,45 kg; der Ball verlässt den Fuß mit {v} m/s. Das Diagramm zeigt, wie sich die Kraft des Fußes auf den Ball mit der Zeit ändert. Wie groß ist F<sub>max</sub>, in N?")),
        steps: X((w) => [
          w("Topun momentum değişimi itmeye eşittir: Δp = 0,45·{v} = {=0.45*v:2} kg·m/s.", "The ball's change in momentum equals the impulse: Δp = 0.45·{v} = {=0.45*v:2} kg·m/s.", "Die Impulsänderung des Balls ist der Kraftstoß: Δp = 0,45·{v} = {=0.45*v:2} kg·m/s."),
          w("Grafiğin alanı üçgendir: ½·F<sub>max</sub>·{=t/1000:3} = {=0.45*v:2} → F<sub>max</sub> = {=900*v/t:0} N.", "The area under the graph is a triangle: ½·F<sub>max</sub>·{=t/1000:3} = {=0.45*v:2} → F<sub>max</sub> = {=900*v/t:0} N.", "Die Fläche unter dem Diagramm ist ein Dreieck: ½·F<sub>max</sub>·{=t/1000:3} = {=0.45*v:2} → F<sub>max</sub> = {=900*v/t:0} N.")]),
      },
    ],
  });

  // ---------- Aile "momentum-ortalama-kuvvet" (11 | momentum | kolay): F_ort = Δp / Δt ----------
  // trambolin çerçevesi + kişi (önce aşağı, sonra yukarı hız)
  QB.add({
    id: "fiz11-momentum-ortalama-kuvvet-kolay", subject: "fizik", topic: "momentum", grade: 11, level: 1,
    aile: "momentum-ortalama-kuvvet", celdiriciIsaret: true,
    unit: "N",
    scenarios: [
      { // k1 çarpışma testi: manken hava yastığıyla durur
        vars: { m: { values: [60, 70, 75, 80] }, v: { values: [10, 12, 15, 20] }, dt: { values: [0.1, 0.15, 0.2, 0.25] } },
        where: [E0("m * v / dt")],
        answer: "m * v / dt", decimals: 0, unit: "N",
        distractors: ["m * v * dt", "m * v", "m * v / (2 * dt)", "2 * m * v / dt"],
        figure: (v, f) => {
          const s = f.svg(340, 130);
          s.add(f.ground(14, 300, 104), f.duvar(300, 30, 104, 1), f.car(150, 103, 100),
            f.text(200, 64, FC(f, "manken: ", "dummy: ", "Dummy: ") + f.n(v.m) + " kg", { halo: true }),
            f.arrow(170, 40, 236, 40, "acc"), f.text(203, 26, "v = " + f.n(v.v) + " m/s", { cls: "b", halo: true }),
            f.text(300, 18, FC(f, "duvar", "wall", "Wand"), { cls: "mut", a: "end" }));
          return s;
        },
        text: X((w) => w("Bir çarpışma testinde kütlesi {m} kg olan bir test mankeni kullanılıyor. Manken, {v} m/s süratle giden otomobil duvara çarptığında hava yastığı sayesinde {dt} s içinde duruyor. Mankene etki eden ortalama net kuvvetin büyüklüğü kaç N'dur?",
          "In a crash test, a test dummy of mass {m} kg in a car moving at {v} m/s is brought to rest by the airbag in {dt} s. What is the magnitude of the average net force on the dummy, in N?",
          "Bei einem Crashtest wird ein Dummy der Masse {m} kg in einem Auto, das mit {v} m/s fährt, vom Airbag in {dt} s zum Stillstand gebracht. Wie groß ist die mittlere Nettokraft auf den Dummy, in N?")),
        steps: X((w) => [
          w("Mankenin momentum değişimi: Δp = m·v − 0 = {m}·{v} = {=m*v} kg·m/s.", "Change in the dummy's momentum: Δp = m·v − 0 = {m}·{v} = {=m*v} kg·m/s.", "Impulsänderung des Dummys: Δp = m·v − 0 = {m}·{v} = {=m*v} kg·m/s."),
          w("F<sub>ort</sub> = Δp / Δt = {=m*v} / {dt} = {=m*v/dt:0} N.", "F<sub>avg</sub> = Δp / Δt = {=m*v} / {dt} = {=m*v/dt:0} N.", "F<sub>mittel</sub> = Δp / Δt = {=m*v} / {dt} = {=m*v/dt:0} N.")]),
      },
      { // k2 golf: durgun top vurulur (0 → v), temas süresi ms
        vars: { v: { values: [50, 60, 70] }, dt: { values: [0.5, 0.6, 0.8, 1] } },
        where: [E0("46 * v / dt")],
        answer: "46 * v / dt", decimals: 0, unit: "N",
        distractors: ["0.046 * v / dt", "23 * v / dt", "92 * v / dt", "1000 * v / dt"],
        figure: (v, f) => {
          const s = f.svg(340, 130);
          s.add(f.zemin("cimen", 14, 326, 104), f.line(96, 28, 128, 96, "ln thick"), f.rect(118, 94, 22, 9, "obj", 3),
            f.circle(150, 98, 6), f.text(150, 80, "46 g", { halo: true }),
            f.arrow(170, 60, 240, 60, "acc"), f.text(205, 46, FC(f, "vuruştan sonra ", "after the hit ", "nach dem Schlag ") + f.n(v.v) + " m/s", { cls: "b", halo: true }),
            f.text(258, 92, "Δt = " + f.n(v.dt) + " ms", { halo: true }));
          return s;
        },
        text: X((w) => w("Bir golfçü, durgun duran 46 g kütleli golf topuna sopayla vuruyor. Sopa topa {dt} ms boyunca temas ediyor ve top {v} m/s süratle ayrılıyor. Sopanın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur?",
          "A golfer hits a 46 g golf ball that is at rest. The club is in contact with the ball for {dt} ms and the ball leaves at {v} m/s. What is the magnitude of the average force of the club on the ball, in N?",
          "Ein Golfer schlägt einen ruhenden Golfball der Masse 46 g. Der Schläger berührt den Ball {dt} ms lang, und der Ball fliegt mit {v} m/s davon. Wie groß ist die mittlere Kraft des Schlägers auf den Ball, in N?")),
        steps: X((w) => [
          w("Birimleri çevir: m = 0,046 kg, Δt = {dt} ms = {=dt/1000:4} s. Δp = 0,046·{v} = {=0.046*v:2} kg·m/s.", "Convert units: m = 0.046 kg, Δt = {dt} ms = {=dt/1000:4} s. Δp = 0.046·{v} = {=0.046*v:2} kg·m/s.", "Einheiten umrechnen: m = 0,046 kg, Δt = {dt} ms = {=dt/1000:4} s. Δp = 0,046·{v} = {=0.046*v:2} kg·m/s."),
          w("F<sub>ort</sub> = Δp / Δt = {=0.046*v:2} / {=dt/1000:4} = {=46*v/dt:0} N.", "F<sub>avg</sub> = Δp / Δt = {=0.046*v:2} / {=dt/1000:4} = {=46*v/dt:0} N.", "F<sub>mittel</sub> = Δp / Δt = {=0.046*v:2} / {=dt/1000:4} = {=46*v/dt:0} N.")]),
      },
      { // k3 trambolin: aşağı v1 ile iner, yukarı v2 ile ayrılır (yön değişimi)
        vars: { m: { values: [40, 50, 60] }, v1: { values: [7, 8, 9] }, v2: { values: [4, 5, 6] }, dt: { values: [0.2, 0.25, 0.4, 0.5] } },
        where: [E0("m * (v1 + v2) / dt")],
        answer: "m * (v1 + v2) / dt", decimals: 0, unit: "N",
        distractors: ["m * (v1 - v2) / dt", "m * v1 / dt", "m * (v1 + v2) / (2 * dt)", "m * (v1 + v2) * dt"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          const tram = (x) => f.line(x - 50, 132, x + 50, 132, "ln thick") + f.line(x - 46, 132, x - 54, 160) + f.line(x + 46, 132, x + 54, 160) + f.ground(x - 64, x + 64, 160);
          s.add(tram(90), tram(250), f.kisi(90, 124, 50, 1), f.kisi(250, 124, 50, 1),
            f.arrow(36, 70, 36, 116, "acc"), f.text(36, 56, f.n(v.v1) + " m/s", { cls: "b", halo: true }),
            f.arrow(304, 116, 304, 70, "acc"), f.text(304, 56, f.n(v.v2) + " m/s", { cls: "b", halo: true }),
            f.text(90, 16, FC(f, "iniş", "landing", "Landung"), { cls: "b" }), f.text(250, 16, FC(f, "ayrılış", "take-off", "Absprung"), { cls: "b" }),
            f.text(170, 90, f.n(v.m) + " kg", { halo: true }));
          return s;
        },
        text: X((w) => w("{m} kg kütleli bir sporcu trambolin ağına {v1} m/s süratle düşey olarak iniyor ve {dt} s sonra ağdan {v2} m/s süratle düşey yukarı ayrılıyor. Bu sürede sporcuya etki eden ortalama net kuvvetin büyüklüğü kaç N'dur?",
          "An athlete of mass {m} kg lands vertically on a trampoline at {v1} m/s and leaves it {dt} s later moving vertically upward at {v2} m/s. What is the magnitude of the average net force on the athlete during this time, in N?",
          "Ein Sportler der Masse {m} kg landet senkrecht mit {v1} m/s auf einem Trampolin und verlässt es {dt} s später senkrecht nach oben mit {v2} m/s. Wie groß ist die mittlere Nettokraft auf den Sportler in dieser Zeit, in N?")),
        steps: X((w) => [
          w("Yukarı yön (+) alınırsa: p<sub>ilk</sub> = −{m}·{v1}, p<sub>son</sub> = +{m}·{v2}. Yön değiştiği için Δp = {m}·({v2} + {v1}) = {=m*(v1+v2)} kg·m/s.", "Taking upward as (+): p<sub>initial</sub> = −{m}·{v1}, p<sub>final</sub> = +{m}·{v2}. Since the direction reverses, Δp = {m}·({v2} + {v1}) = {=m*(v1+v2)} kg·m/s.", "Mit aufwärts (+): p<sub>Anfang</sub> = −{m}·{v1}, p<sub>Ende</sub> = +{m}·{v2}. Wegen der Richtungsumkehr ist Δp = {m}·({v2} + {v1}) = {=m*(v1+v2)} kg·m/s."),
          w("F<sub>ort</sub> = Δp / Δt = {=m*(v1+v2)} / {dt} = {=m*(v1+v2)/dt:0} N (yukarı).", "F<sub>avg</sub> = Δp / Δt = {=m*(v1+v2)} / {dt} = {=m*(v1+v2)/dt:0} N (upward).", "F<sub>mittel</sub> = Δp / Δt = {=m*(v1+v2)} / {dt} = {=m*(v1+v2)/dt:0} N (nach oben).")]),
      },
      { // k4 kamyon yavaşlar (durmaz): kN
        vars: { m: { values: [8000, 10000, 12000] }, v1: { values: [20, 25] }, v2: { values: [10, 15] }, t: { values: [4, 5, 8, 10] } },
        where: [E1("m * (v1 - v2) / (1000 * t)")],
        answer: "m * (v1 - v2) / (1000 * t)", decimals: 1, unit: "kN",
        distractors: ["m * v1 / (1000 * t)", "m * (v1 + v2) / (1000 * t)", "m * (v1 - v2) * t / 1000", "m * (v1 - v2) / (2000 * t)"],
        figure: (v, f) => {
          const s = f.svg(340, 120);
          s.add(f.ground(14, 326, 96), f.car(24, 95, 84), f.car(222, 95, 84),
            f.arrow(46, 46, 96, 46, "acc"), f.text(71, 32, f.n(v.v1) + " m/s", { cls: "b", halo: true }),
            f.arrow(244, 46, 284, 46, "acc"), f.text(264, 32, f.n(v.v2) + " m/s", { cls: "b", halo: true }),
            f.dimH(108, 222, 70, "t = " + f.n(v.t) + " s"), f.text(170, 28, f.n(v.m / 1000) + FC(f, " ton", " t", " t"), { halo: true }));
          return s;
        },
        text: X((w) => w("Kütlesi {=m/1000} ton olan bir kamyon, düz yolda frenlenerek {t} s içinde süratini {v1} m/s'den {v2} m/s'ye düşürüyor. Bu sürede kamyona etki eden ortalama net kuvvetin büyüklüğü kaç kN'dur?",
          "A truck of mass {=m/1000} t brakes on a level road and slows from {v1} m/s to {v2} m/s in {t} s. What is the magnitude of the average net force on the truck during this time, in kN?",
          "Ein Lastwagen der Masse {=m/1000} t bremst auf ebener Straße in {t} s von {v1} m/s auf {v2} m/s ab. Wie groß ist die mittlere Nettokraft auf den Lastwagen in dieser Zeit, in kN?")),
        steps: X((w) => [
          w("Δp = m·(v<sub>son</sub> − v<sub>ilk</sub>) = {m}·({v2} − {v1}) = −{=m*(v1-v2)} kg·m/s (hareket yönüne zıt).", "Δp = m·(v<sub>final</sub> − v<sub>initial</sub>) = {m}·({v2} − {v1}) = −{=m*(v1-v2)} kg·m/s (opposite to the motion).", "Δp = m·(v<sub>Ende</sub> − v<sub>Anfang</sub>) = {m}·({v2} − {v1}) = −{=m*(v1-v2)} kg·m/s (entgegen der Bewegung)."),
          w("|F<sub>ort</sub>| = {=m*(v1-v2)} / {t} = {=m*(v1-v2)/t:0} N = {=m*(v1-v2)/(1000*t):1} kN.", "|F<sub>avg</sub>| = {=m*(v1-v2)} / {t} = {=m*(v1-v2)/t:0} N = {=m*(v1-v2)/(1000*t):1} kN.", "|F<sub>mittel</sub>| = {=m*(v1-v2)} / {t} = {=m*(v1-v2)/t:0} N = {=m*(v1-v2)/(1000*t):1} kN.")]),
      },
      { // k5 bilardo: yuvarlanan topa arkadan vurulur (aynı yönde hızlanma), ms
        vars: { v1: { values: [1, 1.5, 2] }, v2: { values: [4, 5, 6] }, dt: { values: [2, 4, 5] } },
        where: [E0("170 * (v2 - v1) / dt")],
        answer: "170 * (v2 - v1) / dt", decimals: 0, unit: "N",
        distractors: ["170 * v2 / dt", "170 * (v1 + v2) / dt", "85 * (v2 - v1) / dt", "1000 * (v2 - v1) / dt"],
        figure: (v, f) => {
          const s = osFig(f, { zemin: "hali",
            once: [{ x: 200, tur: "ball", r: 10, et: "", v: f.n(v.v1) + " m/s", yon: 1, ok: 28 }],
            sonra: [{ x: 230, tur: "ball", r: 10, et: "", v: f.n(v.v2) + " m/s", yon: 1, ok: 52 }] });
          s.add(f.line(60, 66, 188, 74, "ln thick"), f.text(110, 50, FC(f, "isteka", "cue", "Queue"), { cls: "mut", halo: true }),
            f.text(300, 40, "170 g", { halo: true }), f.text(300, 140, "Δt = " + f.n(v.dt) + " ms", { halo: true }));
          return s;
        },
        text: X((w) => w("Bilardo masasında {v1} m/s süratle yuvarlanan 170 g kütleli bir topa, istekayla arkasından hareket yönünde vuruluyor. İsteka topa {dt} ms temas ediyor ve topun sürati {v2} m/s'ye çıkıyor. İstekanın topa uyguladığı ortalama kuvvetin büyüklüğü kaç N'dur?",
          "A 170 g billiard ball rolling at {v1} m/s is struck from behind by a cue in its direction of motion. The cue touches the ball for {dt} ms and the ball's speed rises to {v2} m/s. What is the magnitude of the average force of the cue on the ball, in N?",
          "Eine Billardkugel der Masse 170 g, die mit {v1} m/s rollt, wird von hinten in Bewegungsrichtung mit dem Queue gestoßen. Der Queue berührt die Kugel {dt} ms lang, ihre Geschwindigkeit steigt auf {v2} m/s. Wie groß ist die mittlere Kraft des Queues auf die Kugel, in N?")),
        steps: X((w) => [
          w("Hız aynı yönde arttığı için Δp = 0,17·({v2} − {v1}) = {=0.17*(v2-v1):3} kg·m/s; Δt = {dt} ms = {=dt/1000:3} s.", "The speed increases in the same direction, so Δp = 0.17·({v2} − {v1}) = {=0.17*(v2-v1):3} kg·m/s; Δt = {dt} ms = {=dt/1000:3} s.", "Die Geschwindigkeit nimmt in derselben Richtung zu: Δp = 0,17·({v2} − {v1}) = {=0.17*(v2-v1):3} kg·m/s; Δt = {dt} ms = {=dt/1000:3} s."),
          w("F<sub>ort</sub> = Δp / Δt = {=0.17*(v2-v1):3} / {=dt/1000:3} = {=170*(v2-v1)/dt:0} N.", "F<sub>avg</sub> = Δp / Δt = {=0.17*(v2-v1):3} / {=dt/1000:3} = {=170*(v2-v1)/dt:0} N.", "F<sub>mittel</sub> = Δp / Δt = {=0.17*(v2-v1):3} / {=dt/1000:3} = {=170*(v2-v1)/dt:0} N.")]),
      },
    ],
  });

  // ---------- Aile "momentum-carpisma-son-hiz" (11 | momentum | kolay): m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂', bir son hız bilinir ----------
  QB.add({
    id: "fiz11-momentum-carpisma-son-hiz-kolay", subject: "fizik", topic: "momentum", grade: 11, level: 1,
    aile: "momentum-carpisma-son-hiz", celdiriciIsaret: true,
    unit: "m/s",
    scenarios: [
      { // k1 curling: durgun taşa çarpan taş yavaşlayarak aynı yönde devam eder
        vars: { m1: { values: [17, 18, 19, 20] }, m2: { values: [16, 17, 18, 19, 20] }, v1: { values: [1.5, 2, 2.5, 3] }, u1: { values: [0.2, 0.3, 0.5, 0.8] } },
        where: ["m1 != m2", E2("m1 * (v1 - u1) / m2"), "m1 * (v1 - u1) / m2 > u1", "m1 * v1 * v1 >= m1 * u1 * u1 + m2 * pow(m1 * (v1 - u1) / m2, 2)"],
        answer: "m1 * (v1 - u1) / m2", decimals: 2, unit: "m/s",
        distractors: ["v1 - u1", "m1 * (v1 + u1) / m2", "m1 * v1 / m2", "m2 * (v1 - u1) / m1"],
        figure: (v, f) => osFig(f, { zemin: "buz",
          once: [{ x: 90, tur: "stone", w: 54, h: 36, et: f.n(v.m1), v: f.n(v.v1) + " m/s", yon: 1 }, { x: 230, tur: "stone", w: 54, h: 36, et: f.n(v.m2), v: DUR(f), yon: 0 }],
          sonra: [{ x: 150, tur: "stone", w: 54, h: 36, et: f.n(v.m1), v: f.n(v.u1) + " m/s", yon: 1, ok: 22 }, { x: 270, tur: "stone", w: 54, h: 36, et: f.n(v.m2), v: "?", yon: 1 }] }),
        text: X((w) => w("Buz pistinde {m1} kg kütleli bir curling taşı {v1} m/s süratle, durgun duran {m2} kg kütleli başka bir taşa merkezî olarak çarpıyor. Çarpışmadan sonra ilk taş aynı yönde {u1} m/s süratle ilerliyor. Vurulan taşın sürati kaç m/s olur? (Sürtünme ihmal edilir; şekildeki sayılar kütleleri kg cinsinden gösterir.)",
          "On an ice rink a curling stone of mass {m1} kg moving at {v1} m/s hits a stone of mass {m2} kg at rest head-on. After the collision the first stone moves on in the same direction at {u1} m/s. What is the speed of the struck stone, in m/s? (Ignore friction; the numbers in the figure are masses in kg.)",
          "Auf einer Eisbahn stößt ein Curlingstein der Masse {m1} kg mit {v1} m/s zentral gegen einen ruhenden Stein der Masse {m2} kg. Danach bewegt sich der erste Stein in derselben Richtung mit {u1} m/s weiter. Wie groß ist die Geschwindigkeit des getroffenen Steins, in m/s? (Reibung vernachlässigt; die Zahlen in der Abbildung sind Massen in kg.)")),
        steps: X((w) => [
          w("Çarpışmada toplam momentum korunur: {m1}·{v1} + 0 = {m1}·{u1} + {m2}·v.", "Total momentum is conserved: {m1}·{v1} + 0 = {m1}·{u1} + {m2}·v.", "Der Gesamtimpuls bleibt erhalten: {m1}·{v1} + 0 = {m1}·{u1} + {m2}·v."),
          w("v = {m1}·({v1} − {u1}) / {m2} = {=m1*(v1-u1):1} / {m2} = {=m1*(v1-u1)/m2:2} m/s.", "v = {m1}·({v1} − {u1}) / {m2} = {=m1*(v1-u1):1} / {m2} = {=m1*(v1-u1)/m2:2} m/s.", "v = {m1}·({v1} − {u1}) / {m2} = {=m1*(v1-u1):1} / {m2} = {=m1*(v1-u1)/m2:2} m/s.")]),
      },
      { // k2 hava rayı: hafif araba ağır durgun arabaya çarpıp GERİ döner
        vars: { m1: { values: [0.2, 0.3, 0.4] }, m2: { values: [0.6, 0.8, 1, 1.2] }, v1: { values: [1, 1.5, 2] }, u1: { values: [0.2, 0.4, 0.5] } },
        where: [E2("m1 * (v1 + u1) / m2"), "m1 * v1 * v1 >= m1 * u1 * u1 + m2 * pow(m1 * (v1 + u1) / m2, 2)"],
        answer: "m1 * (v1 + u1) / m2", decimals: 2, unit: "m/s",
        distractors: ["m1 * (v1 - u1) / m2", "m1 * v1 / m2", "v1 + u1", "m1 * (v1 + u1) / (m1 + m2)"],
        figure: (v, f) => osFig(f, {
          once: [{ x: 100, tur: "cart", w: 48, h: 36, et: f.n(v.m1), v: f.n(v.v1) + " m/s", yon: 1 }, { x: 230, tur: "cart", w: 66, h: 38, et: f.n(v.m2), v: DUR(f), yon: 0 }],
          sonra: [{ x: 110, tur: "cart", w: 48, h: 36, et: f.n(v.m1), v: f.n(v.u1) + " m/s", yon: -1, ok: 24 }, { x: 260, tur: "cart", w: 66, h: 38, et: f.n(v.m2), v: "?", yon: 1 }] }),
        text: X((w) => w("Sürtünmesi önemsiz bir hava rayında {m1} kg kütleli bir araba {v1} m/s süratle, durgun duran {m2} kg kütleli arabaya çarpıyor. Çarpışmadan sonra hafif araba {u1} m/s süratle geri dönüyor. Ağır arabanın sürati kaç m/s olur? (Şekildeki sayılar kütleleri kg cinsinden gösterir.)",
          "On a frictionless air track a cart of mass {m1} kg moving at {v1} m/s hits a cart of mass {m2} kg at rest. After the collision the light cart bounces back at {u1} m/s. What is the speed of the heavy cart, in m/s? (The numbers in the figure are masses in kg.)",
          "Auf einer reibungsfreien Luftkissenbahn stößt ein Wagen der Masse {m1} kg mit {v1} m/s gegen einen ruhenden Wagen der Masse {m2} kg. Danach prallt der leichte Wagen mit {u1} m/s zurück. Wie groß ist die Geschwindigkeit des schweren Wagens, in m/s? (Die Zahlen in der Abbildung sind Massen in kg.)")),
        steps: X((w) => [
          w("İlk hareket yönü (+): {m1}·{v1} = {m1}·(−{u1}) + {m2}·v. Geri dönen arabanın hızı negatif yazılır.", "Initial direction (+): {m1}·{v1} = {m1}·(−{u1}) + {m2}·v. The rebounding cart's velocity is negative.", "Anfangsrichtung (+): {m1}·{v1} = {m1}·(−{u1}) + {m2}·v. Die Geschwindigkeit des zurückprallenden Wagens ist negativ."),
          w("v = {m1}·({v1} + {u1}) / {m2} = {=m1*(v1+u1):2} / {m2} = {=m1*(v1+u1)/m2:2} m/s.", "v = {m1}·({v1} + {u1}) / {m2} = {=m1*(v1+u1):2} / {m2} = {=m1*(v1+u1)/m2:2} m/s.", "v = {m1}·({v1} + {u1}) / {m2} = {=m1*(v1+u1):2} / {m2} = {=m1*(v1+u1)/m2:2} m/s.")]),
      },
      { // k3 lunapark: karşılıklı gelen iki çarpışan araba; A durur, B'nin son hızı
        vars: { m1: { values: [200, 220, 250] }, m2: { values: [150, 160, 180] }, v1: { values: [2, 2.5, 3] }, v2: { values: [1, 1.5] } },
        where: ["m1 * v1 - m2 * v2 > 0", E1("(m1 * v1 - m2 * v2) / m2"), "(m1 * v1 - m2 * v2) / m2 >= 0.3", "m1 * v1 * v1 + m2 * v2 * v2 >= m2 * pow((m1 * v1 - m2 * v2) / m2, 2)"],
        answer: "(m1 * v1 - m2 * v2) / m2", decimals: 1, unit: "m/s",
        distractors: ["(m1 * v1 + m2 * v2) / m2", "m1 * v1 / m2", "(m1 * v1 - m2 * v2) / (m1 + m2)", "v1 + v2"],
        figure: (v, f) => osFig(f, { zemin: "beton",
          once: [{ x: 110, tur: "cart", w: 58, h: 38, et: "A", v: f.n(v.v1) + " m/s", yon: 1 }, { x: 240, tur: "cart", w: 58, h: 38, et: "B", v: f.n(v.v2) + " m/s", yon: -1, ok: 26 }],
          sonra: [{ x: 150, tur: "cart", w: 58, h: 38, et: "A", v: "v = 0", yon: 0 }, { x: 250, tur: "cart", w: 58, h: 38, et: "B", v: "?", yon: 1 }] }),
        text: X((w) => w("Lunaparkta, sürücüsüyle birlikte kütlesi {m1} kg olan A çarpışan arabası {v1} m/s süratle doğuya, sürücüsüyle birlikte kütlesi {m2} kg olan B arabası {v2} m/s süratle batıya gidiyor ve kafa kafaya çarpışıyorlar. Çarpışmadan hemen sonra A arabası duruyor. B arabasının sürati kaç m/s olur? (Sürtünme ihmal edilir.)",
          "At a fairground, bumper car A (mass {m1} kg with its driver) moves east at {v1} m/s and bumper car B (mass {m2} kg with its driver) moves west at {v2} m/s; they collide head-on. Just after the collision car A is at rest. What is the speed of car B, in m/s? (Ignore friction.)",
          "Auf einem Rummelplatz fährt Autoscooter A (mit Fahrer {m1} kg) mit {v1} m/s nach Osten und Autoscooter B (mit Fahrer {m2} kg) mit {v2} m/s nach Westen; sie stoßen frontal zusammen. Direkt danach steht A still. Wie groß ist die Geschwindigkeit von B, in m/s? (Reibung vernachlässigt.)")),
        steps: X((w) => [
          w("Doğu (+): çarpışmadan önce toplam momentum {m1}·{v1} − {m2}·{v2} = {=m1*v1-m2*v2} kg·m/s.", "East (+): total momentum before the collision {m1}·{v1} − {m2}·{v2} = {=m1*v1-m2*v2} kg·m/s.", "Osten (+): Gesamtimpuls vor dem Stoß {m1}·{v1} − {m2}·{v2} = {=m1*v1-m2*v2} kg·m/s."),
          w("Sonra yalnız B hareketlidir: {m2}·v = {=m1*v1-m2*v2} → v = {=(m1*v1-m2*v2)/m2:1} m/s (doğuya).", "Afterwards only B moves: {m2}·v = {=m1*v1-m2*v2} → v = {=(m1*v1-m2*v2)/m2:1} m/s (east).", "Danach bewegt sich nur B: {m2}·v = {=m1*v1-m2*v2} → v = {=(m1*v1-m2*v2)/m2:1} m/s (nach Osten).")]),
      },
      { // k4 olukta bilyeler: arkadan çarpma, ikisi de aynı yönde devam eder (g)
        vars: { m1: { values: [20, 30, 40] }, m2: { values: [10, 20, 25] }, v1: { values: [2, 2.5, 3] }, v2: { values: [0.5, 1] }, u1: { values: [1, 1.5] } },
        where: ["v1 > u1", E2("v2 + m1 * (v1 - u1) / m2"), "v2 + m1 * (v1 - u1) / m2 > u1", "v2 + m1 * (v1 - u1) / m2 <= 5", "m1 * v1 * v1 + m2 * v2 * v2 >= m1 * u1 * u1 + m2 * pow(v2 + m1 * (v1 - u1) / m2, 2)"],
        answer: "v2 + m1 * (v1 - u1) / m2", decimals: 2, unit: "m/s",
        distractors: ["m1 * (v1 - u1) / m2", "v2 + v1 - u1", "v2 + m2 * (v1 - u1) / m1", "(m1 * v1 + m2 * v2) / m2"],
        figure: (v, f) => osFig(f, {
          once: [{ x: 80, tur: "ball", r: 14, et: "K", v: f.n(v.v1) + " m/s", yon: 1 }, { x: 200, tur: "ball", r: 12, et: "L", v: f.n(v.v2) + " m/s", yon: 1, ok: 20 }],
          sonra: [{ x: 150, tur: "ball", r: 14, et: "K", v: f.n(v.u1) + " m/s", yon: 1, ok: 24 }, { x: 260, tur: "ball", r: 12, et: "L", v: "?", yon: 1 }] }),
        text: X((w) => w("Yatay, sürtünmesiz bir olukta {m1} g kütleli K bilyesi {v1} m/s süratle, önünde aynı yönde {v2} m/s süratle giden {m2} g kütleli L bilyesine arkadan çarpıyor. Çarpışmadan sonra K bilyesi aynı yönde {u1} m/s süratle ilerliyor. L bilyesinin sürati kaç m/s olur?",
          "In a horizontal frictionless groove, marble K of mass {m1} g moving at {v1} m/s hits marble L of mass {m2} g from behind, which moves ahead in the same direction at {v2} m/s. After the collision K moves on in the same direction at {u1} m/s. What is the speed of marble L, in m/s?",
          "In einer waagerechten, reibungsfreien Rinne stößt Murmel K der Masse {m1} g mit {v1} m/s von hinten auf Murmel L der Masse {m2} g, die vor ihr in derselben Richtung mit {v2} m/s rollt. Danach rollt K in derselben Richtung mit {u1} m/s weiter. Wie groß ist die Geschwindigkeit von L, in m/s?")),
        steps: X((w) => [
          w("Momentum korunur (kütleler g olarak kalabilir, iki taraf aynı birimde): {m1}·{v1} + {m2}·{v2} = {m1}·{u1} + {m2}·v.", "Momentum is conserved (masses may stay in g, both sides use the same unit): {m1}·{v1} + {m2}·{v2} = {m1}·{u1} + {m2}·v.", "Der Impuls bleibt erhalten (Massen dürfen in g bleiben, beide Seiten gleiche Einheit): {m1}·{v1} + {m2}·{v2} = {m1}·{u1} + {m2}·v."),
          w("{m2}·v = {=m1*v1+m2*v2:1} − {=m1*u1:1} → v = {=v2+m1*(v1-u1)/m2:2} m/s.", "{m2}·v = {=m1*v1+m2*v2:1} − {=m1*u1:1} → v = {=v2+m1*(v1-u1)/m2:2} m/s.", "{m2}·v = {=m1*v1+m2*v2:1} − {=m1*u1:1} → v = {=v2+m1*(v1-u1)/m2:2} m/s.")]),
      },
      { // k5 ters soru: manevra vagonları; son hızlar biliniyor, çarpan vagonun ilk hızı
        vars: { m1: { values: [20, 30, 40] }, m2: { values: [20, 25, 40] }, u1: { values: [0.5, 1] }, u2: { values: [1.5, 2] } },
        where: ["m1 != m2", E2("u1 + m2 * u2 / m1"), "u1 + m2 * u2 / m1 <= 5", "m1 * pow(u1 + m2 * u2 / m1, 2) >= m1 * u1 * u1 + m2 * u2 * u2"],
        answer: "u1 + m2 * u2 / m1", decimals: 2, unit: "m/s",
        distractors: ["u1 + u2", "m2 * u2 / m1", "u1 + m1 * u2 / m2", "(m1 * u1 + m2 * u2) / (m1 + m2)"],
        figure: (v, f) => osFig(f, { zemin: "ray",
          once: [{ x: 90, tur: "wagon", w: 70, h: 42, et: f.n(v.m1) + " t", v: "v = ?", yon: 1 }, { x: 220, tur: "wagon", w: 70, h: 42, et: f.n(v.m2) + " t", v: DUR(f), yon: 0 }],
          sonra: [{ x: 140, tur: "wagon", w: 70, h: 42, et: f.n(v.m1) + " t", v: f.n(v.u1) + " m/s", yon: 1, ok: 22 }, { x: 260, tur: "wagon", w: 70, h: 42, et: f.n(v.m2) + " t", v: f.n(v.u2) + " m/s", yon: 1 }] }),
        text: X((w) => w("Bir manevra hattında {m1} ton kütleli bir vagon, rayda durgun duran {m2} ton kütleli vagona çarpıyor; vagonlar kenetlenmiyor. Çarpışmadan sonra çarpan vagon {u1} m/s, vurulan vagon {u2} m/s süratle aynı yönde ilerliyor. Çarpan vagonun çarpışmadan önceki sürati kaç m/s'dir? (Sürtünme ihmal edilir.)",
          "In a shunting yard a wagon of mass {m1} t hits a wagon of mass {m2} t standing at rest on the track; the wagons do not couple. After the collision the striking wagon moves at {u1} m/s and the struck wagon at {u2} m/s, both in the same direction. What was the speed of the striking wagon before the collision, in m/s? (Ignore friction.)",
          "Auf einem Rangiergleis stößt ein Wagen der Masse {m1} t gegen einen ruhenden Wagen der Masse {m2} t; die Wagen kuppeln nicht. Danach fährt der stoßende Wagen mit {u1} m/s und der gestoßene mit {u2} m/s in derselben Richtung. Wie groß war die Geschwindigkeit des stoßenden Wagens vor dem Stoß, in m/s? (Reibung vernachlässigt.)")),
        steps: X((w) => [
          w("Momentum korunur: {m1}·v = {m1}·{u1} + {m2}·{u2} = {=m1*u1+m2*u2:1} (ton·m/s; iki tarafta aynı birim).", "Momentum is conserved: {m1}·v = {m1}·{u1} + {m2}·{u2} = {=m1*u1+m2*u2:1} (t·m/s; same unit on both sides).", "Der Impuls bleibt erhalten: {m1}·v = {m1}·{u1} + {m2}·{u2} = {=m1*u1+m2*u2:1} (t·m/s; gleiche Einheit auf beiden Seiten)."),
          w("v = {=m1*u1+m2*u2:1} / {m1} = {=u1+m2*u2/m1:2} m/s.", "v = {=m1*u1+m2*u2:1} / {m1} = {=u1+m2*u2/m1:2} m/s.", "v = {=m1*u1+m2*u2:1} / {m1} = {=u1+m2*u2/m1:2} m/s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
