// FİZİK · Soru aileleri 2 (K7 parti 1) — boş test hücrelerini dolduran aileler.
// Aile = aynı düzenek, farklı soru; aynı `aile` alanını taşıyan kalıplar aynı v2 testine birlikte girmez.
//   bhh-yay-sarkac-temel (12|bhh kolay):   fiz12-bhh-periyot-yay-sarkac-temel, fiz12-bhh-maks-hiz-ivme-temel
//   dalga-em-girisim-temel (12|dalga kolay): fiz12-dalga-em-dalga-boyu-frekans, fiz12-dalga-girisim-yol-farki-lambda
//   basinc-iki-adim (9|basinc zor):        fiz9-basinc-kati-ust-uste-devirme, fiz9-basinc-sivi-katmanli-kap
//   vektor-iki-adim (9|vektor zor):        fiz9-vektor-uc-kuvvet-bileske, fiz9-vektor-ardisik-yer-degistirme
//   kaldirma-temel (10|kaldirma kolay):    fiz10-kaldirma-dinamometre-sivida, fiz10-kaldirma-yuzen-batan-hacim
//   hareket-iki-evre (10|hareket zor):     fiz10-hareket-iki-arac-yakalama, fiz10-hareket-vt-grafik-iki-evre
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js, tools/solvers-aile2.js içindeki bağımsız benzetimle yeniden hesaplar. g = 10 m/s², π = 3 (BHH).
(function () {
  "use strict";
  const { X, FC, add, yatayFig } = QB.ORTAK; // ortak yardımcılar: questions/_ortak.js

  // =============== AİLE: bhh-yay-sarkac-temel (12 | bhh, kolay) ===============
  const A_BHH = "bhh-yay-sarkac-temel";
  const bhh = (t) => add("bhh", 12, { aile: A_BHH, level: 1, ...t });
  // ---------- 1) Periyot: doğrudan formül ----------
  bhh({
    id: "fiz12-bhh-periyot-yay-sarkac-temel", unit: "s", decimals: 1,
    scenarios: [
      { // k1 yatay yay, m ve k verilmiş
        vars: { m: { values: [0.5, 1, 2, 4, 8] }, q: { values: [0.1, 0.2, 0.25, 0.5] }, k: "round(m / (q * q))" },
        where: "abs(m / (q * q) - round(m / (q * q))) < 0.001",
        answer: "6 * sqrt(m / k)",
        distractors: ["6 * sqrt(k / m)", "sqrt(m / k)", "6 * m / k", "3 * sqrt(m / k)"],
        figure: (v, f) => yatayFig(f, { tur: "cart", ad: "m", k: "k = " + f.$("k") + " N/m" }),
        text: X((w) => w("Sürtünmesiz yatay düzlemde, yay sabiti {k} N/m olan bir yayın ucuna bağlı {m} kg kütleli araba denge noktası etrafında basit harmonik hareket yapıyor. Buna göre hareketin periyodu kaç s'dir? (π = 3)",
          "A {m} kg cart attached to a spring with spring constant {k} N/m performs simple harmonic motion about its equilibrium point on a frictionless horizontal surface. What is the period of the motion, in s? (π = 3)",
          "Ein {m} kg schwerer Wagen an einer Feder mit der Federkonstante {k} N/m führt auf einer reibungsfreien waagerechten Fläche eine harmonische Schwingung um die Ruhelage aus. Wie groß ist die Periodendauer in s? (π = 3)")),
        steps: X((w) => [
          w("Yay–kütle sisteminin periyodu T = 2π√(m/k) bağıntısıyla bulunur.", "The period of a spring–mass system is T = 2π√(m/k).", "Die Periodendauer eines Feder-Masse-Systems ist T = 2π√(m/k)."),
          w("T = 2 · 3 · √({m} / {k}) = 6 · {=sqrt(m/k):3} = {=6*sqrt(m/k):1} s.", "T = 2 · 3 · √({m} / {k}) = 6 · {=sqrt(m/k):3} = {=6*sqrt(m/k):1} s.", "T = 2 · 3 · √({m} / {k}) = 6 · {=sqrt(m/k):3} = {=6*sqrt(m/k):1} s."),
        ]),
      },
      { // k2 düşey yay: uzamadan periyot (kütle verilmez)
        vars: { xcm: { values: [2.5, 10, 22.5, 40, 62.5, 90] } },
        answer: "6 * sqrt(xcm / 1000)",
        distractors: ["6 * sqrt(xcm / 10)", "6 * sqrt(1000 / xcm)", "sqrt(xcm / 1000)", "6 * xcm / 100"],
        figure: (v, f) => {
          const s = f.svg(340, 120), cx = 140;
          s.add(f.duseyYay({ cx, yT: 8, yc: 92, bw: 34, bh: 30, tur: "weight", ad: "m", n: 10 }),
            f.dashed(cx - 36, 52, cx + 52, 52), f.dimV(cx + 52, 52, 77, "", false),
            f.text(cx + 62, 64, f.$("xcm") + " cm", { a: "start", halo: true }), f.text(cx - 42, 52, FC(f, "doğal boy", "natural length", "natürliche Länge"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Tavana asılı bir yayın ucuna bir cisim takılınca yay, denge konumunda doğal boyuna göre {xcm} cm uzuyor. Cisim dengeden biraz aşağı çekilip bırakılınca düşey doğrultuda titreşiyor. Buna göre titreşimin periyodu kaç s'dir? (g = 10 m/s², π = 3)",
          "When an object is hung from a spring attached to the ceiling, the spring stretches by {xcm} cm from its natural length at equilibrium. The object is pulled slightly down and released, and oscillates vertically. What is the period of the oscillation, in s? (g = 10 m/s², π = 3)",
          "Hängt man einen Körper an eine an der Decke befestigte Feder, dehnt sich die Feder in der Ruhelage um {xcm} cm gegenüber ihrer natürlichen Länge. Der Körper wird etwas nach unten gezogen und losgelassen und schwingt senkrecht. Wie groß ist die Periodendauer in s? (g = 10 m/s², π = 3)")),
        steps: X((w) => [
          w("Dengede m·g = k·x olduğundan m/k = x/g; kütle ve yay sabiti ayrı ayrı gerekmez.", "At equilibrium m·g = k·x, so m/k = x/g; the mass and the spring constant are not needed separately.", "Im Gleichgewicht gilt m·g = k·x, also m/k = x/g; Masse und Federkonstante werden nicht einzeln gebraucht."),
          w("x = {xcm} cm = {=xcm/100:3} m ve T = 2π√(m/k) = 2π√(x/g) = 6 · √({=xcm/100:3} / 10) = {=6*sqrt(xcm/1000):1} s.", "x = {xcm} cm = {=xcm/100:3} m and T = 2π√(m/k) = 2π√(x/g) = 6 · √({=xcm/100:3} / 10) = {=6*sqrt(xcm/1000):1} s.", "x = {xcm} cm = {=xcm/100:3} m und T = 2π√(m/k) = 2π√(x/g) = 6 · √({=xcm/100:3} / 10) = {=6*sqrt(xcm/1000):1} s."),
        ]),
      },
      { // k3 salıncak / sarkaç
        vars: { L: { values: [0.1, 0.4, 0.9, 1.6, 2.5, 3.6] }, mc: { values: [20, 25, 30, 40] } },
        answer: "6 * sqrt(L / 10)",
        distractors: ["6 * sqrt(L * 10)", "sqrt(L / 10)", "6 * L / 10", "6 * sqrt(mc * L / 10)"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.sarkac({ px: 150, py: 12, L: 110, aci: 12, r: 11, ad: "m", adL: f.$("L") + " m", iki: true })); return s; },
        text: X((w) => w("Parktaki bir salıncağın zincir boyu {L} m'dir. Kütlesi {mc} kg olan çocuk, salıncakla küçük açılarla ileri geri salınıyor; salıncak ve zincirin kütlesi önemsizdir. Buna göre salınımın periyodu kaç s'dir? (g = 10 m/s², π = 3)",
          "The chain of a swing in a park is {L} m long. A child of mass {mc} kg swings back and forth through small angles; the masses of the seat and chain are negligible. What is the period of the swing, in s? (g = 10 m/s², π = 3)",
          "Die Kette einer Schaukel im Park ist {L} m lang. Ein Kind der Masse {mc} kg schwingt mit kleinen Winkeln hin und her; Sitz und Kette sind masselos. Wie groß ist die Periodendauer in s? (g = 10 m/s², π = 3)")),
        steps: X((w) => [
          w("Küçük açılı sarkacın periyodu T = 2π√(L/g) olup kütleye bağlı değildir ({mc} kg işe yaramaz).", "For a pendulum with small angles T = 2π√(L/g), independent of the mass (the {mc} kg is not needed).", "Für ein Pendel mit kleinen Winkeln gilt T = 2π√(L/g), unabhängig von der Masse (die {mc} kg werden nicht gebraucht)."),
          w("T = 6 · √({L} / 10) = {=6*sqrt(L/10):1} s.", "T = 6 · √({L} / 10) = {=6*sqrt(L/10):1} s.", "T = 6 · √({L} / 10) = {=6*sqrt(L/10):1} s."),
        ]),
      },
      { // k4 Ay'da sarkaç
        vars: { L: { values: [0.1, 0.4, 0.9, 1.6, 2.5, 3.6] } },
        answer: "6 * sqrt(L / 1.6)",
        distractors: ["6 * sqrt(L / 10)", "6 * sqrt(L * 1.6)", "sqrt(L / 1.6)", "6 * sqrt(1.6 / L)"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.sarkac({ px: 150, py: 12, L: 110, aci: 12, r: 11, ad: "m", adL: f.$("L") + " m", iki: true }), f.text(60, 130, "g = 1,6 m/s²".replace(",", f.lang === "en" ? "." : ","), { cls: "mut", halo: true })); return s; },
        text: X((w) => w("Bir astronot, Ay yüzeyinde boyu {L} m olan ipe bağlı küçük bir kütleyle sarkaç kuruyor. Ay'daki yerçekimi ivmesi 1,6 m/s²'dir. Sarkaç küçük açılarla salındığında periyodu kaç s olur? (π = 3)",
          "On the Moon's surface an astronaut sets up a pendulum with a small mass on a string {L} m long. The gravitational acceleration on the Moon is 1.6 m/s². What is the period of the pendulum for small swings, in s? (π = 3)",
          "Auf der Mondoberfläche baut ein Astronaut ein Pendel aus einer kleinen Masse an einem {L} m langen Faden. Die Fallbeschleunigung auf dem Mond beträgt 1,6 m/s². Wie groß ist die Periodendauer bei kleinen Ausschlägen in s? (π = 3)")),
        steps: X((w) => [
          w("T = 2π√(L/g) bağıntısında Ay için g = 1,6 m/s² alınır.", "In T = 2π√(L/g) the Moon's g = 1.6 m/s² is used.", "In T = 2π√(L/g) wird für den Mond g = 1,6 m/s² eingesetzt."),
          w("T = 6 · √({L} / 1,6) = 6 · {=sqrt(L/1.6):3} = {=6*sqrt(L/1.6):1} s.", "T = 6 · √({L} / 1.6) = 6 · {=sqrt(L/1.6):3} = {=6*sqrt(L/1.6):1} s.", "T = 6 · √({L} / 1,6) = 6 · {=sqrt(L/1.6):3} = {=6*sqrt(L/1.6):1} s."),
        ]),
      },
      { // k5 titreşim sayısından periyot
        vars: { n: { values: [4, 5, 6, 8, 10] }, T: { values: [0.5, 1, 1.5, 2, 2.5, 3] }, t: "n * T" },
        answer: "t / n",
        distractors: ["n / t", "t * n", "t / (2 * n)", "2 * t / n"],
        figure: (v, f) => {
          const s = f.svg(300, 150);
          s.add(f.duseyYay({ cx: 110, yT: 8, yc: 90, bw: 34, bh: 30, tur: "weight", ad: "m", yO: 70, A: 20, adA: "A", adO: "O", xT: 36 }),
            f.text(230, 70, FC(f, f.$("n") + " tam titreşim", f.$("n") + " full oscillations", f.$("n") + " volle Schwingungen"), { halo: true }),
            f.text(230, 90, "t = " + f.$("t") + " s", { halo: true }));
          return s;
        },
        text: X((w) => w("Düşey bir yaya asılı cisim titreşirken {t} s'de {n} tam titreşim yapıyor. Buna göre titreşimin periyodu kaç s'dir?",
          "A body hanging from a vertical spring completes {n} full oscillations in {t} s. What is the period of the oscillation, in s?",
          "Ein an einer senkrechten Feder hängender Körper führt in {t} s {n} volle Schwingungen aus. Wie groß ist die Periodendauer in s?")),
        steps: X((w) => [
          w("Periyot, bir tam titreşimin süresidir: T = toplam süre / titreşim sayısı.", "The period is the time of one full oscillation: T = total time / number of oscillations.", "Die Periodendauer ist die Zeit einer vollen Schwingung: T = Gesamtzeit / Anzahl der Schwingungen."),
          w("T = {t} / {n} = {=t/n:1} s.", "T = {t} / {n} = {=t/n:1} s.", "T = {t} / {n} = {=t/n:1} s."),
        ]),
      },
    ],
  });

  // ---------- 2) Genlik → en büyük hız / ivme ----------
  bhh({
    id: "fiz12-bhh-maks-hiz-ivme-temel", unit: "cm/s",
    scenarios: [
      { // k1 yatay yay, A ve T → v_maks (cm/s)
        vars: { A: { values: [3, 5, 8, 10, 12, 15] }, T: { values: [0.5, 1, 1.5, 2, 3] } },
        where: "abs(6 * A / T - round(6 * A / T)) < 0.001",
        answer: "6 * A / T", unit: "cm/s", decimals: 0,
        distractors: ["A / T", "3 * A / T", "36 * A / (T * T)", "6 * A * T"],
        figure: (v, f) => yatayFig(f, { tur: "sled", ad: "m", A: true, adA: "A = " + f.$("A") + " cm", zemin: "buz" }),
        text: X((w) => w("Sürtünmesiz buz yüzeyindeki yayın ucuna bağlı kızak, genliği {A} cm ve periyodu {T} s olan basit harmonik hareket yapıyor. Kızağın en büyük sürati kaç cm/s'dir? (π = 3)",
          "A sled attached to a spring on frictionless ice performs simple harmonic motion with an amplitude of {A} cm and a period of {T} s. What is the maximum speed of the sled, in cm/s? (π = 3)",
          "Ein Schlitten an einer Feder auf reibungsfreiem Eis führt eine harmonische Schwingung mit {A} cm Amplitude und {T} s Periodendauer aus. Wie groß ist die maximale Geschwindigkeit in cm/s? (π = 3)")),
        steps: X((w) => [
          w("En büyük sürat denge noktasındadır: v<sub>maks</sub> = A·ω ve ω = 2π/T.", "The maximum speed occurs at the equilibrium point: v<sub>max</sub> = A·ω with ω = 2π/T.", "Die maximale Geschwindigkeit tritt in der Ruhelage auf: v<sub>max</sub> = A·ω mit ω = 2π/T."),
          w("ω = 6 / {T} = {=6/T:2} rad/s; v<sub>maks</sub> = {A} · {=6/T:2} = {=6*A/T:0} cm/s.", "ω = 6 / {T} = {=6/T:2} rad/s; v<sub>max</sub> = {A} · {=6/T:2} = {=6*A/T:0} cm/s.", "ω = 6 / {T} = {=6/T:2} rad/s; v<sub>max</sub> = {A} · {=6/T:2} = {=6*A/T:0} cm/s."),
        ]),
      },
      { // k2 düşey yay, m ve k → ω; v_maks
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { m: { values: [0.25, 0.5, 1, 2, 4] }, wv: { values: [4, 5, 10, 20] }, k: "round(m * wv * wv)", A: { values: [2, 3, 4, 5, 6, 8] } },
        where: "abs(m * wv * wv - round(m * wv * wv)) < 0.001",
        answer: "wv * A", unit: "cm/s", decimals: 0,
        distractors: ["wv * wv * A", "A / wv", "k * A / m", "wv * A / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 150);
          s.add(f.duseyYay({ cx: 130, yT: 8, yc: 110, bw: 34, bh: 30, tur: "basket", ad: "m", yO: 84, A: 26, adA: "A = " + f.$("A") + " cm", adO: "O", xT: 36 }), f.text(224, 30, "k = " + f.$("k") + " N/m", { halo: true }), f.text(224, 50, "m = " + f.$("m") + " kg", { halo: true }));
          return s;
        },
        text: X((w) => w("Yay sabiti {k} N/m olan düşey bir yayın ucuna {m} kg kütleli bir sepet asılıp denge konumundan {A} cm aşağı çekilerek serbest bırakılıyor. Sepetin titreşirken ulaştığı en büyük sürat kaç cm/s'dir?",
          "A {m} kg basket is hung from a vertical spring with spring constant {k} N/m, pulled {A} cm below its equilibrium position and released. What is the maximum speed the basket reaches while oscillating, in cm/s?",
          "Ein {m} kg schwerer Korb hängt an einer senkrechten Feder mit der Federkonstante {k} N/m, wird {A} cm unter die Ruhelage gezogen und losgelassen. Welche maximale Geschwindigkeit erreicht der Korb beim Schwingen in cm/s?")),
        steps: X((w) => [
          w("Açısal frekans: ω = √(k/m) = √({k} / {m}) = {wv} rad/s.", "Angular frequency: ω = √(k/m) = √({k} / {m}) = {wv} rad/s.", "Kreisfrequenz: ω = √(k/m) = √({k} / {m}) = {wv} rad/s."),
          w("Genlik A = {A} cm olduğundan v<sub>maks</sub> = A·ω = {A} · {wv} = {=A*wv:0} cm/s.", "The amplitude is A = {A} cm, so v<sub>max</sub> = A·ω = {A} · {wv} = {=A*wv:0} cm/s.", "Die Amplitude ist A = {A} cm, also v<sub>max</sub> = A·ω = {A} · {wv} = {=A*wv:0} cm/s."),
        ]),
      },
      { // k3 sarkaç: A ve T → a_maks (m/s²)
        vars: { A: { values: [5, 10, 20, 25, 40] }, T: { values: [1, 2, 3, 4, 5] } },
        where: "abs(36 * A / (T * T) - round(36 * A / (T * T))) < 0.001",
        answer: "0.36 * A / (T * T)", unit: "m/s²", decimals: 2,
        distractors: ["6 * A / T", "0.06 * A / T", "0.36 * A / T", "0.6 * A / (T * T)"],
        figure: (v, f) => { const s = f.svg(320, 150); s.add(f.sarkac({ px: 160, py: 12, L: 112, aci: 14, r: 11, ad: "m", iki: true }), f.text(250, 40, "A = " + f.$("A") + " cm", { halo: true }), f.text(250, 60, "T = " + f.$("T") + " s", { halo: true })); return s; },
        text: X((w) => w("Saat sarkacı ucundaki kütle, denge konumunun iki yanında {A} cm genlikle ve {T} s periyotla basit harmonik hareket yapıyor. Kütlenin ivmesinin en büyük değeri kaç m/s²'dir? (π = 3)",
          "The bob of a clock pendulum performs simple harmonic motion on either side of its equilibrium position with an amplitude of {A} cm and a period of {T} s. What is the maximum magnitude of its acceleration, in m/s²? (π = 3)",
          "Das Pendelgewicht einer Uhr schwingt harmonisch beidseits der Ruhelage mit {A} cm Amplitude und {T} s Periodendauer. Wie groß ist der Höchstwert seiner Beschleunigung in m/s²? (π = 3)")),
        steps: X((w) => [
          w("İvme uç noktalarda en büyüktür: a<sub>maks</sub> = A·ω² ve ω = 2π/T = 6/{T} rad/s.", "The acceleration is greatest at the end points: a<sub>max</sub> = A·ω² with ω = 2π/T = 6/{T} rad/s.", "Die Beschleunigung ist an den Umkehrpunkten am größten: a<sub>max</sub> = A·ω² mit ω = 2π/T = 6/{T} rad/s."),
          w("A = {A} cm = {=A/100:2} m; a<sub>maks</sub> = {=A/100:2} · ({=6/T:2})² = {=0.36*A/(T*T):2} m/s².", "A = {A} cm = {=A/100:2} m; a<sub>max</sub> = {=A/100:2} · ({=6/T:2})² = {=0.36*A/(T*T):2} m/s².", "A = {A} cm = {=A/100:2} m; a<sub>max</sub> = {=A/100:2} · ({=6/T:2})² = {=0.36*A/(T*T):2} m/s²."),
        ]),
      },
      { // k4 x–t grafiğinden v_maks
        vars: { A: { values: [4, 5, 6, 8, 10, 12] }, T: { values: [0.5, 1, 1.5, 2, 3] } },
        where: "abs(6 * A / T - round(6 * A / T)) < 0.001",
        answer: "6 * A / T", unit: "cm/s", decimals: 0,
        distractors: ["A / T", "6 * A * T", "36 * A / (T * T)", "3 * A / T"],
        figure: (v, f) => { const s = f.svg(340, 170); s.add(f.salinimGrafik({ x: 56, y: 24, w: 230, h: 120, tur: "x", n: 1.4, yT: [[1, f.$("A")], [-1, "−" + f.$("A")]], xT: [[1, f.$("T"), "l"]], yEt: "x (cm)", xEt: "t (s)" })); return s; },
        text: X((w) => w("Bir cismin konum–zaman grafiği şekilde verilmiştir. Cisim, denge noktası etrafında basit harmonik hareket yapmaktadır. Buna göre cismin en büyük sürati kaç cm/s'dir? (π = 3)",
          "The position–time graph of an object is shown. The object performs simple harmonic motion about its equilibrium point. What is the maximum speed of the object, in cm/s? (π = 3)",
          "Das Ort-Zeit-Diagramm eines Körpers ist abgebildet. Der Körper führt eine harmonische Schwingung um seine Ruhelage aus. Wie groß ist die maximale Geschwindigkeit des Körpers in cm/s? (π = 3)")),
        steps: X((w) => [
          w("Grafikten genlik A = {A} cm, periyot T = {T} s okunur.", "From the graph the amplitude is A = {A} cm and the period is T = {T} s.", "Aus dem Diagramm liest man die Amplitude A = {A} cm und die Periodendauer T = {T} s ab."),
          w("v<sub>maks</sub> = A·ω = A · 2π/T = {A} · 6 / {T} = {=6*A/T:0} cm/s.", "v<sub>max</sub> = A·ω = A · 2π/T = {A} · 6 / {T} = {=6*A/T:0} cm/s.", "v<sub>max</sub> = A·ω = A · 2π/T = {A} · 6 / {T} = {=6*A/T:0} cm/s."),
        ]),
      },
      { // k5 ω verilmiş → a_maks, yatay yay
        vars: { A: { values: [2, 3, 5, 8, 10, 15] }, wv: { values: [2, 3, 4, 5, 6] } },
        answer: "A * wv * wv / 100", unit: "m/s²", decimals: 2,
        distractors: ["A * wv / 100", "A * wv * wv", "A * wv", "A / (wv * wv)"],
        figure: (v, f) => yatayFig(f, { tur: "cart", ad: "m", A: true, adA: "A = " + f.$("A") + " cm", k: "ω = " + f.$("wv") + " rad/s" }),
        text: X((w) => w("Sürtünmesiz yatay düzlemde yaya bağlı araba, genliği {A} cm ve açısal frekansı {wv} rad/s olan basit harmonik hareket yapıyor. Cismin ivmesinin büyüklüğü en çok kaç m/s² olur?",
          "A cart attached to a spring on a frictionless horizontal surface performs simple harmonic motion with an amplitude of {A} cm and an angular frequency of {wv} rad/s. What is the largest magnitude of the cart's acceleration, in m/s²?",
          "Ein Wagen an einer Feder führt auf einer reibungsfreien waagerechten Fläche eine harmonische Schwingung mit {A} cm Amplitude und {wv} rad/s Kreisfrequenz aus. Wie groß ist der größte Betrag seiner Beschleunigung in m/s²?")),
        steps: X((w) => [
          w("a<sub>maks</sub> = A·ω², uç noktalarda oluşur. A = {A} cm = {=A/100:2} m.", "a<sub>max</sub> = A·ω² and occurs at the end points. A = {A} cm = {=A/100:2} m.", "a<sub>max</sub> = A·ω² tritt an den Umkehrpunkten auf. A = {A} cm = {=A/100:2} m."),
          w("a<sub>maks</sub> = {=A/100:2} · {wv}² = {=A*wv*wv/100:2} m/s².", "a<sub>max</sub> = {=A/100:2} · {wv}² = {=A*wv*wv/100:2} m/s².", "a<sub>max</sub> = {=A/100:2} · {wv}² = {=A*wv*wv/100:2} m/s²."),
        ]),
      },
    ],
  });

  // =============== AİLE: dalga-em-girisim-temel (12 | dalga, kolay) ===============
  const A_DALGA = "dalga-em-girisim-temel";
  const dalga = (t) => add("dalga", 12, { aile: A_DALGA, level: 1, ...t });
  const lam = (f, x, y, l, a, len, et) => f.wave(x, y, l, a, len) + f.dimH(x + 0.25 * l, x + 1.25 * l, y + a + 16, et, false);

  // ---------- 3) Elektromanyetik dalga: λ = c / f ----------
  dalga({
    id: "fiz12-dalga-em-dalga-boyu-frekans", unit: "m",
    scenarios: [
      { // k1 radyo istasyonu: λ (m)
        vars: { fr: { values: [75, 100, 150, 200, 300, 600] } },
        answer: "300 / fr", unit: "m", decimals: 1,
        distractors: ["fr / 300", "3 * fr", "30 / fr", "300 * fr"],
        figure: (v, f) => { const s = f.svg(340, 120); s.add(f.kule(40, 16, 100), f.wave(70, 56, 56, 12, 240), f.dimH(70, 126, 84, "λ", false), f.text(40, 112, f.$("fr") + " MHz", { cls: "mut" })); return s; },
        text: X((w) => w("Bir radyo istasyonu {fr} MHz frekansında yayın yapıyor. Elektromanyetik dalgaların boşluktaki hızı 3·10⁸ m/s olduğuna göre bu yayının dalga boyu kaç m'dir?",
          "A radio station broadcasts at a frequency of {fr} MHz. Given that electromagnetic waves travel at 3·10⁸ m/s in vacuum, what is the wavelength of this broadcast, in m?",
          "Ein Radiosender sendet mit der Frequenz {fr} MHz. Elektromagnetische Wellen breiten sich im Vakuum mit 3·10⁸ m/s aus. Wie groß ist die Wellenlänge der Sendung in m?")),
        steps: X((w) => [
          w("Dalga hızı, dalga boyu ve frekans arasında c = λ·f vardır; buradan λ = c / f.", "Wave speed, wavelength and frequency are related by c = λ·f, so λ = c / f.", "Zwischen Wellengeschwindigkeit, Wellenlänge und Frequenz gilt c = λ·f, also λ = c / f."),
          w("f = {fr} MHz = {fr}·10⁶ Hz; λ = 3·10⁸ / ({fr}·10⁶) = {=300/fr:1} m.", "f = {fr} MHz = {fr}·10⁶ Hz; λ = 3·10⁸ / ({fr}·10⁶) = {=300/fr:1} m.", "f = {fr} MHz = {fr}·10⁶ Hz; λ = 3·10⁸ / ({fr}·10⁶) = {=300/fr:1} m."),
        ]),
      },
      { // k2 mikrodalga fırın: λ (cm)
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { fg: { values: [1, 1.5, 2, 3, 5, 6] } },
        answer: "30 / fg", unit: "cm", decimals: 0,
        distractors: ["3 / fg", "300 / fg", "fg / 30", "30 * fg"],
        figure: (v, f) => { const s = f.svg(340, 120); s.add(f.rect(50, 14, 150, 88, "obj", 6), f.rect(62, 26, 100, 64, "thead", 3), f.wave(66, 58, 34, 10, 92), f.circle(182, 38, 5), f.circle(182, 62, 5), f.text(250, 58, f.$("fg") + " GHz", { a: "start", cls: "mut" })); return s; },
        text: X((w) => w("Bir mikrodalga cihazı içindeki elektromanyetik dalgaları {fg} GHz frekansla üretiyor. Işık hızı 3·10⁸ m/s alınırsa bu dalgaların dalga boyu kaç cm'dir?",
          "A microwave appliance produces electromagnetic waves of frequency {fg} GHz inside it. Taking the speed of light as 3·10⁸ m/s, what is the wavelength of these waves, in cm?",
          "Ein Mikrowellengerät erzeugt in seinem Innenraum elektromagnetische Wellen der Frequenz {fg} GHz. Mit der Lichtgeschwindigkeit 3·10⁸ m/s: Wie groß ist die Wellenlänge in cm?")),
        steps: X((w) => [
          w("λ = c / f ve 1 GHz = 10⁹ Hz.", "λ = c / f and 1 GHz = 10⁹ Hz.", "λ = c / f und 1 GHz = 10⁹ Hz."),
          w("λ = 3·10⁸ / ({fg}·10⁹) = {=0.3/fg:3} m = {=30/fg:0} cm.", "λ = 3·10⁸ / ({fg}·10⁹) = {=0.3/fg:3} m = {=30/fg:0} cm.", "λ = 3·10⁸ / ({fg}·10⁹) = {=0.3/fg:3} m = {=30/fg:0} cm."),
        ]),
      },
      { // k3 görünür ışık: dalga boyundan frekans
        vars: { ln: { values: [300, 400, 500, 600, 750, 1000] } },
        answer: "3000 / ln", unit: { tr: "10¹⁴ Hz", en: "10¹⁴ Hz", de: "10¹⁴ Hz" }, decimals: 1,
        distractors: ["300 / ln", "ln / 3000", "30000 / ln", "3 * ln / 1000"],
        figure: (v, f) => { const s = f.svg(340, 120); s.add(f.wave(30, 50, 70, 14, 280), f.dimH(30 + 17.5, 30 + 87.5, 80, "λ = " + f.$("ln") + " nm", false)); return s; },
        text: X((w) => w("Bir lazerin yaydığı ışığın boşluktaki dalga boyu {ln} nm'dir. Işık hızı 3·10⁸ m/s olduğuna göre bu ışığın frekansı kaç ·10¹⁴ Hz'dir?",
          "The light emitted by a laser has a wavelength of {ln} nm in vacuum. Given the speed of light 3·10⁸ m/s, what is the frequency of this light, in units of 10¹⁴ Hz?",
          "Das Licht eines Lasers hat im Vakuum die Wellenlänge {ln} nm. Mit der Lichtgeschwindigkeit 3·10⁸ m/s: Wie groß ist die Frequenz des Lichts in Einheiten von 10¹⁴ Hz?")),
        steps: X((w) => [
          w("f = c / λ ve 1 nm = 10⁻⁹ m.", "f = c / λ and 1 nm = 10⁻⁹ m.", "f = c / λ und 1 nm = 10⁻⁹ m."),
          w("f = 3·10⁸ / ({ln}·10⁻⁹) = {=3000/ln:1}·10¹⁴ Hz.", "f = 3·10⁸ / ({ln}·10⁻⁹) = {=3000/ln:1}·10¹⁴ Hz.", "f = 3·10⁸ / ({ln}·10⁻⁹) = {=3000/ln:1}·10¹⁴ Hz."),
        ]),
      },
      { // k4 yer istasyonu–uydu: mesafe = c·t
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { t: { values: [0.12, 0.13, 0.14, 0.15, 0.2, 0.25] } },
        answer: "300 * t", unit: { tr: "bin km", en: "thousand km", de: "tausend km" }, decimals: 0,
        distractors: ["3 * t", "30 * t", "3000 * t", "150 * t"],
        figure: (v, f) => { const s = f.svg(340, 120); s.add(f.circle(36, 90, 22), f.text(36, 90, FC(f, "yer", "ground", "Boden"), { cls: "mut", size: 10 }), f.rect(270, 24, 36, 18, "obj", 2), f.line(256, 33, 270, 33), f.line(306, 33, 320, 33), f.arrow(60, 76, 262, 38, "acc"), f.text(160, 46, "t = " + f.$("t") + " s", { halo: true })); return s; },
        text: X((w) => w("Yer istasyonundan uyduya gönderilen radyo sinyali uyduya {t} s'de ulaşıyor. Sinyal 3·10⁸ m/s hızla düz bir yol izlediğine göre istasyon ile uydu arasındaki uzaklık kaç bin km'dir?",
          "A radio signal sent from a ground station reaches a satellite in {t} s. If the signal travels in a straight line at 3·10⁸ m/s, what is the distance between the station and the satellite, in thousand km?",
          "Ein Funksignal einer Bodenstation erreicht einen Satelliten nach {t} s. Breitet sich das Signal geradlinig mit 3·10⁸ m/s aus, wie groß ist der Abstand zwischen Station und Satellit in tausend km?")),
        steps: X((w) => [
          w("Elektromanyetik dalga sabit hızla ilerler: x = c·t.", "An electromagnetic wave travels at constant speed: x = c·t.", "Eine elektromagnetische Welle breitet sich mit konstanter Geschwindigkeit aus: x = c·t."),
          w("x = 3·10⁸ · {t} = {=3*t*100000000:0} m = {=300*t:0} bin km.", "x = 3·10⁸ · {t} = {=3*t*100000000:0} m = {=300*t:0} thousand km.", "x = 3·10⁸ · {t} = {=3*t*100000000:0} m = {=300*t:0} tausend km."),
        ]),
      },
      { // k5 dalga boyundan periyot
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { l: { values: [3, 6, 9, 12, 15, 30] } },
        answer: "l / 3", unit: { tr: "·10⁻⁸ s", en: "·10⁻⁸ s", de: "·10⁻⁸ s" }, decimals: 0,
        distractors: ["l * 3", "3 / l", "l / 30", "l"],
        figure: (v, f) => { const s = f.svg(340, 120); s.add(f.kule(40, 16, 100), f.wave(70, 56, 60, 12, 240), f.dimH(70, 130, 84, "λ = " + f.$("l") + " m", false)); return s; },
        text: X((w) => w("Bir vericiden yayılan elektromanyetik dalganın boşluktaki dalga boyu {l} m'dir. Dalganın periyodu kaç ·10⁻⁸ s'dir? (c = 3·10⁸ m/s)",
          "An electromagnetic wave emitted by a transmitter has a wavelength of {l} m in vacuum. What is the period of the wave, in units of 10⁻⁸ s? (c = 3·10⁸ m/s)",
          "Eine von einem Sender ausgehende elektromagnetische Welle hat im Vakuum die Wellenlänge {l} m. Wie groß ist die Periodendauer in Einheiten von 10⁻⁸ s? (c = 3·10⁸ m/s)")),
        steps: X((w) => [
          w("Dalga bir periyotta bir dalga boyu yol alır: λ = c·T, yani T = λ / c.", "A wave travels one wavelength in one period: λ = c·T, so T = λ / c.", "Eine Welle legt in einer Periode eine Wellenlänge zurück: λ = c·T, also T = λ / c."),
          w("T = {l} / (3·10⁸) = {=l/3:0}·10⁻⁸ s.", "T = {l} / (3·10⁸) = {=l/3:0}·10⁻⁸ s.", "T = {l} / (3·10⁸) = {=l/3:0}·10⁻⁸ s."),
        ]),
      },
    ],
  });

  // ---------- 4) Girişim: yol farkı kaç dalga boyu ----------
  // iki kaynak (S1, S2) ve P noktası; tür: hop (hoparlör), su, yarik (çift yarık), anten
  function ikiKaynak(f, o) {
    const s = f.svg(340, 150), A = [60, 40], B = [60, 110], P = [290, 75];
    if (o.tur === "yarik") {
      s.add(f.line(60, 8, 60, 34, "screen"), f.line(60, 46, 60, 104, "screen"), f.line(60, 116, 60, 142, "screen"), f.line(20, 75, 44, 75, "ln"), f.arrow(16, 75, 44, 75, "ln", 6));
    } else if (o.tur === "su") {
      for (const c of [A, B]) s.add(f.circle(c[0], c[1], 6, "ghost"), f.circle(c[0], c[1], 13, "ghost"));
    } else if (o.tur === "anten") {
      s.add(f.line(60, 40, 60, 24), f.line(54, 24, 66, 24), f.line(60, 110, 60, 94), f.line(54, 94, 66, 94));
    } else {
      for (const c of [A, B]) s.add(f.rect(c[0] - 16, c[1] - 8, 10, 16, "obj"), f.poly([[c[0] - 6, c[1] - 8], [c[0] + 6, c[1] - 14], [c[0] + 6, c[1] + 14], [c[0] - 6, c[1] + 8]], "obj"));
    }
    s.add(f.line(A[0], A[1], P[0], P[1]), f.line(B[0], B[1], P[0], P[1]), f.dot(P[0], P[1], 4), f.dot(A[0], A[1], 3), f.dot(B[0], B[1], 3),
      f.text(A[0] + 8, A[1] - 12, "S₁", { cls: "b", a: "start" }), f.text(B[0] + 8, B[1] + 14, "S₂", { cls: "b", a: "start" }), f.text(P[0] + 10, P[1], "P", { cls: "b", a: "start" }),
      f.text(175, 46, o.d1, { halo: true }), f.text(175, 112, o.d2, { halo: true }));
    return s;
  }
  dalga({
    id: "fiz12-dalga-girisim-yol-farki-lambda", unit: { tr: "λ (dalga boyu)", en: "λ (wavelengths)", de: "λ (Wellenlängen)" },
    scenarios: [
      { // k1 iki hoparlör, ses
        vars: { l: { values: [1, 2, 4] }, n1: { min: 5, max: 14 }, n2: { min: 2, max: 5 }, d1: "n1 * l", d2: "n1 * l + n2 * l" , N: "n2" },
        answer: "N",
        distractors: ["N + 1", "N * 2", "2 * N + 1", "N / 2", "d1 + d2"],
        figure: (v, f) => ikiKaynak(f, { tur: "hop", d1: f.$("d1") + " m", d2: f.$("d2") + " m" }),
        text: X((w) => w("Aynı fazda ve aynı frekansta ses yayan iki hoparlör S₁ ve S₂'dir. P noktasına uzaklıkları {d1} m ve {d2} m'dir. Sesin dalga boyu {l} m olduğuna göre P noktasına gelen iki dalganın yol farkı kaç dalga boyudur?",
          "Two loudspeakers S₁ and S₂ emit sound in phase at the same frequency. Their distances to point P are {d1} m and {d2} m. If the wavelength of the sound is {l} m, the path difference between the two waves arriving at P is how many wavelengths?",
          "Zwei Lautsprecher S₁ und S₂ senden gleichphasig Schall gleicher Frequenz. Ihre Abstände zum Punkt P betragen {d1} m und {d2} m. Bei einer Wellenlänge von {l} m: Der Gangunterschied der beiden in P ankommenden Wellen beträgt wie viele Wellenlängen?")),
        steps: X((w) => [
          w("Yol farkı Δx = |{d2} − {d1}| = {=d2-d1:0} m.", "Path difference Δx = |{d2} − {d1}| = {=d2-d1:0} m.", "Gangunterschied Δx = |{d2} − {d1}| = {=d2-d1:0} m."),
          w("Dalga boyu sayısı = Δx / λ = {=d2-d1:0} / {l} = {N}.", "Number of wavelengths = Δx / λ = {=d2-d1:0} / {l} = {N}.", "Anzahl der Wellenlängen = Δx / λ = {=d2-d1:0} / {l} = {N}."),
        ]),
      },
      { // k2 su dalgaları
        vars: { l: { values: [2, 3, 4, 5] }, n1: { min: 3, max: 9 }, n2: { min: 2, max: 6 }, d1: "n1 * l", d2: "n1 * l + n2 * l", N: "n2" },
        answer: "N",
        distractors: ["N + 1", "d2 / l", "N - 1", "d2 - d1", "2 * N"],
        figure: (v, f) => ikiKaynak(f, { tur: "su", d1: f.$("d1") + " cm", d2: f.$("d2") + " cm" }),
        text: X((w) => w("Bir su tankında aynı fazda çalışan iki noktasal kaynak S₁ ve S₂, dalga boyu {l} cm olan dairesel su dalgaları üretiyor. P noktasının kaynaklara uzaklıkları {d1} cm ve {d2} cm'dir. P noktasında iki dalganın yol farkı kaç dalga boyudur?",
          "Two point sources S₁ and S₂ working in phase in a water tank produce circular water waves of wavelength {l} cm. Point P is {d1} cm and {d2} cm away from the sources. The path difference of the two waves at P is how many wavelengths?",
          "In einem Wasserbecken erzeugen zwei gleichphasig arbeitende Punktquellen S₁ und S₂ kreisförmige Wasserwellen der Wellenlänge {l} cm. Der Punkt P ist {d1} cm bzw. {d2} cm von den Quellen entfernt. Der Gangunterschied der beiden Wellen in P beträgt wie viele Wellenlängen?")),
        steps: X((w) => [
          w("Yol farkı Δx = {d2} − {d1} = {=d2-d1:0} cm.", "Path difference Δx = {d2} − {d1} = {=d2-d1:0} cm.", "Gangunterschied Δx = {d2} − {d1} = {=d2-d1:0} cm."),
          w("Δx / λ = {=d2-d1:0} / {l} = {N}.", "Δx / λ = {=d2-d1:0} / {l} = {N}.", "Δx / λ = {=d2-d1:0} / {l} = {N}."),
        ]),
      },
      { // k3 çift yarık, ışık: yol farkı µm → dalga boyu sayısı
        vars: { l: { values: [400, 500, 600, 800] }, N: { min: 2, max: 6 } },
        answer: "N",
        distractors: ["N + 1", "N - 1", "2 * N", "N * l / 1000", "N / 2"],
        figure: (v, f) => ikiKaynak(f, { tur: "yarik", d1: "d₁", d2: "d₂ = d₁ + " + f.n(v.N * v.l / 1000, 1) + " µm" }),
        text: X((w) => w("Dalga boyu {l} nm olan tek renkli ışık, çift yarıklı engelden geçerek perdeye düşüyor. Perdedeki P noktasına gelen ışınlardan S₂ yarığından geleni, S₁ yarığından gelenden {=N*l/1000:1} µm daha uzun yol alıyor. (1 µm = 1000 nm) Bu iki ışının yol farkı kaç dalga boyudur?",
          "Monochromatic light of wavelength {l} nm passes through a double-slit barrier and falls on a screen. Of the rays arriving at point P on the screen, the one from slit S₂ travels {=N*l/1000:1} µm farther than the one from slit S₁. (1 µm = 1000 nm) The path difference of these two rays is how many wavelengths?",
          "Einfarbiges Licht der Wellenlänge {l} nm fällt durch einen Doppelspalt auf einen Schirm. Von den in P ankommenden Strahlen legt der aus Spalt S₂ {=N*l/1000:1} µm mehr Weg zurück als der aus Spalt S₁. (1 µm = 1000 nm) Der Gangunterschied beträgt wie viele Wellenlängen?")),
        steps: X((w) => [
          w("Birimleri eşitle: Δx = {=N*l/1000:1} µm = {=N*l:0} nm.", "Make the units equal: Δx = {=N*l/1000:1} µm = {=N*l:0} nm.", "Einheiten angleichen: Δx = {=N*l/1000:1} µm = {=N*l:0} nm."),
          w("Δx / λ = {=N*l:0} / {l} = {N}.", "Δx / λ = {=N*l:0} / {l} = {N}.", "Δx / λ = {=N*l:0} / {l} = {N}."),
        ]),
      },
      { // k4 iki anten: önce λ = c/f
        vars: { fr: { values: [50, 75, 100, 150] }, lm: "300 / fr", n1: { min: 3, max: 8 }, n2: { min: 2, max: 5 }, d1: "n1 * lm", d2: "(n1 + n2) * lm", N: "n2" },
        where: "abs(300 / fr - round(300 / fr)) < 0.001",
        answer: "N",
        distractors: ["N + 1", "2 * N", "N - 1", "d2 / lm", "N / 2"],
        figure: (v, f) => ikiKaynak(f, { tur: "anten", d1: f.$("d1") + " m", d2: f.$("d2") + " m" }),
        text: X((w) => w("S₁ ve S₂ antenleri aynı fazda, {fr} MHz frekansında radyo dalgası yayıyor. P noktasına uzaklıkları {d1} m ve {d2} m'dir. Dalgaların hızı 3·10⁸ m/s olduğuna göre P'deki yol farkı kaç dalga boyudur?",
          "Antennas S₁ and S₂ emit radio waves in phase at a frequency of {fr} MHz. Their distances to P are {d1} m and {d2} m. If the waves travel at 3·10⁸ m/s, the path difference at P is how many wavelengths?",
          "Die Antennen S₁ und S₂ senden gleichphasig Radiowellen der Frequenz {fr} MHz. Ihre Abstände zu P betragen {d1} m und {d2} m. Bei einer Wellengeschwindigkeit von 3·10⁸ m/s: Der Gangunterschied in P beträgt wie viele Wellenlängen?")),
        steps: X((w) => [
          w("Dalga boyu λ = c / f = 3·10⁸ / ({fr}·10⁶) = {lm} m.", "Wavelength λ = c / f = 3·10⁸ / ({fr}·10⁶) = {lm} m.", "Wellenlänge λ = c / f = 3·10⁸ / ({fr}·10⁶) = {lm} m."),
          w("Δx = {d2} − {d1} = {=d2-d1:0} m ve Δx / λ = {=d2-d1:0} / {lm} = {N}.", "Δx = {d2} − {d1} = {=d2-d1:0} m and Δx / λ = {=d2-d1:0} / {lm} = {N}.", "Δx = {d2} − {d1} = {=d2-d1:0} m und Δx / λ = {=d2-d1:0} / {lm} = {N}."),
        ]),
      },
      { // k5 ters: n'inci enerji... verilen dalga boyu sayısından d2
        vars: { l: { values: [2, 3, 4, 5, 6] }, n1: { min: 4, max: 10 }, N: { min: 2, max: 5 }, d1: "n1 * l" },
        answer: "d1 + N * l", unit: "m", decimals: 0,
        distractors: ["N * l", "d1 + N", "abs(d1 - N * l) + l", "d1 * N", "d1 + l"],
        figure: (v, f) => ikiKaynak(f, { tur: "hop", d1: f.$("d1") + " m", d2: "?" }),
        text: X((w) => w("Aynı fazda çalışan iki hoparlörden S₁, P noktasına {d1} m uzaktadır. Sesin dalga boyu {l} m'dir. P noktasına gelen iki sesin yol farkı tam {N} dalga boyu olduğuna göre S₂ hoparlörü P'den kaç m uzaktadır? (S₂ daha uzaktadır.)",
          "Of two loudspeakers working in phase, S₁ is {d1} m from point P. The wavelength of the sound is {l} m. The path difference of the two sounds arriving at P is exactly {N} wavelengths. How far is S₂ from P, given that S₂ is the farther one, in m?",
          "Von zwei gleichphasig arbeitenden Lautsprechern ist S₁ {d1} m vom Punkt P entfernt. Die Wellenlänge beträgt {l} m. Der Gangunterschied der in P ankommenden Töne beträgt genau {N} Wellenlängen. Wie weit ist S₂, der weiter entfernte Lautsprecher, von P entfernt, in m?")),
        steps: X((w) => [
          w("Yol farkı Δx = N·λ = {N} · {l} = {=N*l:0} m.", "Path difference Δx = N·λ = {N} · {l} = {=N*l:0} m.", "Gangunterschied Δx = N·λ = {N} · {l} = {=N*l:0} m."),
          w("S₂ daha uzak olduğundan d₂ = d₁ + Δx = {d1} + {=N*l:0} = {=d1+N*l:0} m.", "S₂ is farther, so d₂ = d₁ + Δx = {d1} + {=N*l:0} = {=d1+N*l:0} m.", "S₂ ist weiter entfernt, also d₂ = d₁ + Δx = {d1} + {=N*l:0} = {=d1+N*l:0} m."),
        ]),
      },
    ],
  });

  // =============== AİLE: basinc-iki-adim (9 | basinc, zor) ===============
  const A_BAS = "basinc-iki-adim";
  const basinc = (t) => add("basinc", 9, { aile: A_BAS, level: 3, ...t });
  const cm2 = (f, k) => k + " cm²";

  // ---------- 5) Katı basıncı: iki adımlı durumlar ----------
  basinc({
    id: "fiz9-basinc-kati-ust-uste-devirme", unit: "Pa",
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    scenarios: [
      { // k1 üstüne ikinci blok konuyor: yeni basınç
        vars: { m1: { values: [4, 6, 8, 10] }, m2: { values: [2, 3, 4, 5, 6] }, A: { values: [20, 25, 40, 50, 100] } },
        answer: "(m1 + m2) * 100000 / A", decimals: 0,
        distractors: ["m1 * 100000 / A", "(m1 + m2) * 10000 / A", "(m1 + m2) * 10 / A", "m2 * 100000 / A", "(m1 + m2) * 100000 / (2 * A)"],
        figure: (v, f) => { const s = f.svg(320, 150); s.add(f.zemin("plain", 20, 300, 128), f.nesne("block", 100, 94, 90, 34, "m₁"), f.nesne("block", 118, 62, 54, 32, "m₂"), f.text(210, 112, "A = " + f.$("A") + " cm²", { a: "start", cls: "mut", halo: true })); return s; },
        text: X((w) => w("Yatay masanın üzerindeki {m1} kg kütleli blokun masaya değen yüzeyinin alanı {A} cm²'dir. Bu bloğun üzerine, alt bloktan daha küçük yüzeyli {m2} kg kütleli ikinci bir blok konuluyor. Buna göre alt bloğun masaya uyguladığı basınç kaç Pa olur? (g = 10 m/s²)",
          "A {m1} kg block on a horizontal table touches the table with a face of area {A} cm². A second block of {m2} kg and smaller face is placed on top of it. What is the pressure the lower block then exerts on the table, in Pa? (g = 10 m/s²)",
          "Ein {m1} kg schwerer Block auf einem waagerechten Tisch berührt den Tisch mit einer Fläche von {A} cm². Auf ihn wird ein zweiter Block der Masse {m2} kg mit kleinerer Fläche gelegt. Welchen Druck übt der untere Block dann auf den Tisch aus, in Pa? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Masaya yapılan kuvvet iki bloğun toplam ağırlığıdır: F = (m₁ + m₂)·g = ({m1} + {m2}) · 10 = {=(m1+m2)*10:0} N.", "The force on the table is the total weight of both blocks: F = (m₁ + m₂)·g = ({m1} + {m2}) · 10 = {=(m1+m2)*10:0} N.", "Die Kraft auf den Tisch ist das Gesamtgewicht beider Blöcke: F = (m₁ + m₂)·g = ({m1} + {m2}) · 10 = {=(m1+m2)*10:0} N."),
          w("Alan masayla alt blok arasındadır: A = {A} cm² = {=A/10000:4} m². P = F / A = {=(m1+m2)*10:0} / {=A/10000:4} = {=(m1+m2)*100000/A:0} Pa.", "The area is that between the table and the lower block: A = {A} cm² = {=A/10000:4} m². P = F / A = {=(m1+m2)*10:0} / {=A/10000:4} = {=(m1+m2)*100000/A:0} Pa.", "Die Fläche ist die zwischen Tisch und unterem Block: A = {A} cm² = {=A/10000:4} m². P = F / A = {=(m1+m2)*10:0} / {=A/10000:4} = {=(m1+m2)*100000/A:0} Pa."),
        ]),
      },
      { // k2 dikdörtgen prizma yan yatırılıp dikilince: basınç artışı
        vars: { m: { values: [4, 6, 8, 10, 12] }, a: { values: [40, 50] }, b: { values: [20, 25] }, c: { values: [5, 10] } },
        answer: "m * 100000 * (1 / (b * c) - 1 / (a * b))", decimals: 0,
        distractors: ["m * 100000 / (b * c)", "m * 100000 / (a * b)", "m * 100000 * (1 / (b * c) + 1 / (a * b))", "m * 10000 * (1 / (b * c) - 1 / (a * b))", "m * 100000 * (1 / (a * c) - 1 / (a * b))"],
        figure: (v, f) => {
          const s = f.svg(340, 150), k = 1.4;
          const A = v.a * k * 0.9, C = v.c * k * 3, B = v.b * k * 0.9;
          s.add(f.zemin("plain", 10, 330, 128), f.cisimSekli(20 + A / 2, 128 - C / 2, A, C, "blok"), f.dimH(20, 20 + A, 128 - C - 8, "a = " + f.$("a") + " cm", false), f.dimV(20 + A + 8, 128 - C, 128, "c = " + f.$("c") + " cm", false),
            f.arrow(190, 80, 214, 80, "acc"), f.cisimSekli(250 + B / 2, 128 - A / 2.2, B, A / 1.1, "blok"), f.dimH(250, 250 + B, 128 - A / 1.1 - 8, "b = " + f.$("b") + " cm", false));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan dikdörtgenler prizması biçimli bir tahta blok, kenar uzunlukları a = {a} cm, b = {b} cm ve c = {c} cm olacak biçimde en geniş yüzeyi (a × b) üzerinde yatay masada duruyor. Blok, en dar yüzeyi (b × c) masaya gelecek biçimde ayakta durdurulursa masaya yaptığı basınç kaç Pa artar? (g = 10 m/s²)",
          "A wooden block shaped like a rectangular prism of mass {m} kg with edges a = {a} cm, b = {b} cm and c = {c} cm rests on a horizontal table on its largest face (a × b). If it is stood on its smallest face (b × c), by how many Pa does the pressure on the table increase? (g = 10 m/s²)",
          "Ein quaderförmiger Holzblock der Masse {m} kg mit den Kanten a = {a} cm, b = {b} cm und c = {c} cm liegt auf seiner größten Fläche (a × b) auf einem waagerechten Tisch. Wird er auf seine kleinste Fläche (b × c) gestellt, um wie viel Pa steigt der Druck auf den Tisch? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Kuvvet değişmez: F = m·g = {m} · 10 = {=m*10:0} N. Basınç yalnız alana bağlı olarak değişir.", "The force does not change: F = m·g = {m} · 10 = {=m*10:0} N. Only the area changes the pressure.", "Die Kraft ändert sich nicht: F = m·g = {m} · 10 = {=m*10:0} N. Nur die Fläche ändert den Druck."),
          w("Yatarken: A₁ = {a}·{b} = {=a*b:0} cm² = {=a*b/10000:4} m², P₁ = {=m*10:0} / {=a*b/10000:4} = {=m*100000/(a*b):0} Pa.", "Lying: A₁ = {a}·{b} = {=a*b:0} cm² = {=a*b/10000:4} m², P₁ = {=m*10:0} / {=a*b/10000:4} = {=m*100000/(a*b):0} Pa.", "Liegend: A₁ = {a}·{b} = {=a*b:0} cm² = {=a*b/10000:4} m², P₁ = {=m*10:0} / {=a*b/10000:4} = {=m*100000/(a*b):0} Pa."),
          w("Ayakta: A₂ = {b}·{c} = {=b*c:0} cm² = {=b*c/10000:4} m², P₂ = {=m*10:0} / {=b*c/10000:4} = {=m*100000/(b*c):0} Pa.", "Standing: A₂ = {b}·{c} = {=b*c:0} cm² = {=b*c/10000:4} m², P₂ = {=m*10:0} / {=b*c/10000:4} = {=m*100000/(b*c):0} Pa.", "Stehend: A₂ = {b}·{c} = {=b*c:0} cm² = {=b*c/10000:4} m², P₂ = {=m*10:0} / {=b*c/10000:4} = {=m*100000/(b*c):0} Pa."),
          w("Artış: ΔP = P₂ − P₁ = {=m*100000/(b*c):0} − {=m*100000/(a*b):0} = {=m*100000*(1/(b*c)-1/(a*b)):0} Pa.", "Increase: ΔP = P₂ − P₁ = {=m*100000/(b*c):0} − {=m*100000/(a*b):0} = {=m*100000*(1/(b*c)-1/(a*b)):0} Pa.", "Zunahme: ΔP = P₂ − P₁ = {=m*100000/(b*c):0} − {=m*100000/(a*b):0} = {=m*100000*(1/(b*c)-1/(a*b)):0} Pa."),
        ]),
      },
      { // k3 geniş blok üstünde dar blok: masa basıncı / ara yüz basıncı oranı
        vars: { m1: { values: [4, 5, 6, 8, 10] }, m2: { values: [2, 3, 4, 5] }, r: { values: [2, 3, 4] }, A2: { values: [20, 25, 40] }, A1: "r * A2", Z: "(m1 + m2) / (m2 * r)" },
        where: "abs(10 * Z - round(10 * Z)) < 0.000001",
        answer: "Z", unit: "", decimals: 1,
        distractors: ["(m1 + m2) / m2", "m1 / (m2 * r)", "(m1 + m2) * r / m2", "m2 * r / (m1 + m2)", "(m1 + m2) / (m2 * r) + 1"],
        figure: (v, f) => { const s = f.svg(330, 150); s.add(f.zemin("plain", 20, 310, 128), f.nesne("block", 60, 92, 150, 36, "K"), f.nesne("block", 100, 60, 70, 32, "L"), f.text(222, 112, "A₁ = " + f.$("A1") + " cm²", { a: "start", cls: "mut", halo: true }), f.text(182, 76, "A₂ = " + f.$("A2") + " cm²", { a: "start", cls: "mut", halo: true }), f.text(160, 146, "m₁ = " + f.$("m1") + " kg,  m₂ = " + f.$("m2") + " kg", { cls: "mut", halo: true })); return s; },
        text: X((w) => w("Masa üzerindeki K bloğunun kütlesi {m1} kg, masayla temas yüzeyi {A1} cm²'dir. K'nin üzerinde kütlesi {m2} kg olan L bloğu, K ile {A2} cm²'lik yüzeyle temas ediyor. K ve L birlikte masaya P<sub>masa</sub>, L ise K'ye P<sub>L</sub> basıncı uyguluyor. P<sub>masa</sub> / P<sub>L</sub> oranı kaçtır?",
          "Block K of mass {m1} kg stands on a table with a contact area of {A1} cm². Block L of mass {m2} kg rests on K with a contact area of {A2} cm². K and L together exert a pressure P<sub>table</sub> on the table, and L exerts P<sub>L</sub> on K. What is the ratio P<sub>table</sub> / P<sub>L</sub>?",
          "Der Block K der Masse {m1} kg steht mit einer Kontaktfläche von {A1} cm² auf einem Tisch. Der Block L der Masse {m2} kg liegt mit {A2} cm² Kontaktfläche auf K. K und L üben zusammen den Druck P<sub>Tisch</sub> auf den Tisch aus, L übt auf K den Druck P<sub>L</sub> aus. Wie groß ist das Verhältnis P<sub>Tisch</sub> / P<sub>L</sub>?")),
        steps: X((w) => [
          w("L'nin K'ye basıncı: P<sub>L</sub> = m₂·g / A₂ = {=m2*10:0} / A₂ ({A2} cm²).", "Pressure of L on K: P<sub>L</sub> = m₂·g / A₂ = {=m2*10:0} / A₂ ({A2} cm²).", "Druck von L auf K: P<sub>L</sub> = m₂·g / A₂ = {=m2*10:0} / A₂ ({A2} cm²)."),
          w("Masaya basınç: P<sub>masa</sub> = (m₁ + m₂)·g / A₁ = {=(m1+m2)*10:0} / A₁ ({A1} cm²).", "Pressure on the table: P<sub>table</sub> = (m₁ + m₂)·g / A₁ = {=(m1+m2)*10:0} / A₁ ({A1} cm²).", "Druck auf den Tisch: P<sub>Tisch</sub> = (m₁ + m₂)·g / A₁ = {=(m1+m2)*10:0} / A₁ ({A1} cm²)."),
          w("Oran = P<sub>masa</sub> / P<sub>L</sub> = [(m₁ + m₂) / m₂] · [A₂ / A₁] = {=(m1+m2)/m2:2} · 1/{r} = {Z}.", "Ratio = P<sub>table</sub> / P<sub>L</sub> = [(m₁ + m₂) / m₂] · [A₂ / A₁] = {=(m1+m2)/m2:2} · 1/{r} = {Z}.", "Verhältnis = P<sub>Tisch</sub> / P<sub>L</sub> = [(m₁ + m₂) / m₂] · [A₂ / A₁] = {=(m1+m2)/m2:2} · 1/{r} = {Z}."),
        ]),
      },
      { // k4 ip yukarı çekiyor: ağırlık − T
        vars: { m: { values: [4, 5, 6, 8, 10] }, T: { values: [10, 20, 30] }, A: { values: [20, 25, 40, 50] } },
        answer: "(10 * m - T) * 10000 / A", decimals: 0,
        distractors: ["(10 * m + T) * 10000 / A", "10 * m * 10000 / A", "(10 * m - T) / A", "abs(m - T) * 10000 / A", "T * 10000 / A"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.zemin("plain", 20, 280, 128), f.nesne("block", 110, 92, 70, 36, "m"), f.arrow(145, 90, 145, 30, "acc"), f.text(153, 52, "T = " + f.$("T") + " N", { a: "start", cls: "acc", halo: true }), f.text(200, 112, "A = " + f.$("A") + " cm²", { a: "start", cls: "mut", halo: true })); return s; },
        text: X((w) => w("Yatay zemindeki {m} kg kütleli bir sandığın zemine değen yüzeyi {A} cm²'dir. Sandığa bağlı bir ip düşey olarak yukarı doğru {T} N'luk kuvvetle çekiliyor, sandık yerde kalıyor. Buna göre sandığın zemine yaptığı basınç kaç Pa'dır? (g = 10 m/s²)",
          "A {m} kg crate stands on level ground with a contact area of {A} cm². A rope tied to it pulls vertically upward with a force of {T} N, and the crate stays on the ground. What is the pressure the crate exerts on the ground, in Pa? (g = 10 m/s²)",
          "Eine {m} kg schwere Kiste steht mit {A} cm² Kontaktfläche auf ebenem Boden. Ein an ihr befestigtes Seil zieht mit {T} N senkrecht nach oben, die Kiste bleibt am Boden. Welchen Druck übt die Kiste auf den Boden aus, in Pa? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Düşeyde denge: zeminin tepkisi N = m·g − T = {=m*10:0} − {T} = {=10*m-T:0} N. Sandığın zemine uyguladığı kuvvet de N kadardır.", "Vertical equilibrium: the normal force N = m·g − T = {=m*10:0} − {T} = {=10*m-T:0} N. The crate presses on the ground with the same force.", "Vertikales Gleichgewicht: Normalkraft N = m·g − T = {=m*10:0} − {T} = {=10*m-T:0} N. Mit derselben Kraft drückt die Kiste auf den Boden."),
          w("P = N / A = {=10*m-T:0} / {=A/10000:4} = {=(10*m-T)*10000/A:0} Pa.", "P = N / A = {=10*m-T:0} / {=A/10000:4} = {=(10*m-T)*10000/A:0} Pa.", "P = N / A = {=10*m-T:0} / {=A/10000:4} = {=(10*m-T)*10000/A:0} Pa."),
        ]),
      },
      { // k5 çantalı kişi tek ayak
        vars: { m: { values: [40, 50, 60, 70] }, b: { values: [5, 10] }, A: { values: [200, 250, 400, 500] } },
        answer: "(m + b) * 100000 / A", decimals: 0,
        distractors: ["(m + b) * 100000 / (2 * A)", "m * 100000 / A", "(m + b) * 10000 / A", "(m + b) * 10 / A"],
        figure: (v, f) => { const s = f.svg(300, 150); s.add(f.zemin("plain", 20, 280, 130), f.kisi(110, 130, 96, 1), f.rect(88, 66, 10, 20, "obj", 2), f.text(78, 56, FC(f, "çanta", "bag", "Rucksack"), { cls: "mut", halo: true, a: "end" }), f.text(150, 112, FC(f, "tek ayak: A = " + f.$("A") + " cm²", "one foot: A = " + f.$("A") + " cm²", "ein Fuß: A = " + f.$("A") + " cm²"), { a: "start", cls: "mut", halo: true })); return s; },
        text: X((w) => w("Kütlesi {m} kg olan bir kişi, kütlesi {b} kg olan bir çantayı sırtına alıp tek ayağı üzerinde duruyor. Ayakkabısının zemine değen alanı {A} cm² olduğuna göre zemine uyguladığı basınç kaç Pa'dır? (g = 10 m/s²)",
          "A person of mass {m} kg carries a {b} kg bag on the back and stands on one foot. If the area of the shoe touching the ground is {A} cm², what pressure does the person exert on the ground, in Pa? (g = 10 m/s²)",
          "Eine Person der Masse {m} kg trägt einen {b} kg schweren Rucksack und steht auf einem Bein. Wenn die Schuhfläche auf dem Boden {A} cm² beträgt, welchen Druck übt sie auf den Boden aus, in Pa? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Zemine uygulanan kuvvet kişi ve çantanın toplam ağırlığıdır: F = ({m} + {b}) · 10 = {=(m+b)*10:0} N.", "The force on the ground is the total weight of the person and the bag: F = ({m} + {b}) · 10 = {=(m+b)*10:0} N.", "Die Kraft auf den Boden ist das Gesamtgewicht von Person und Rucksack: F = ({m} + {b}) · 10 = {=(m+b)*10:0} N."),
          w("Tek ayak: A = {A} cm² = {=A/10000:4} m²; P = F / A = {=(m+b)*10:0} / {=A/10000:4} = {=(m+b)*100000/A:0} Pa.", "One foot: A = {A} cm² = {=A/10000:4} m²; P = F / A = {=(m+b)*10:0} / {=A/10000:4} = {=(m+b)*100000/A:0} Pa.", "Ein Fuß: A = {A} cm² = {=A/10000:4} m²; P = F / A = {=(m+b)*10:0} / {=A/10000:4} = {=(m+b)*100000/A:0} Pa."),
        ]),
      },
    ],
  });

  // ---------- 6) Sıvı basıncı: katmanlı kap, derinlik, U borusu, hidrolik, taban kuvveti ----------
  basinc({
    id: "fiz9-basinc-sivi-katmanli-kap", unit: "Pa",
    scenarios: [
      { // k1 üst üste iki sıvı: taban basıncı
        vars: { d: { values: [0.8, 0.9] }, h1: { values: [10, 15, 20, 25] }, h2: { values: [10, 15, 20, 30] } },
        answer: "100 * (d * h1 + h2)", decimals: 0,
        distractors: ["100 * d * h1", "100 * (h1 + h2)", "10 * (d * h1 + h2)", "100 * (d * h2 + h1)", "100 * h2"],
        figure: (v, f) => {
          const s = f.svg(300, 170), h2 = v.h2 * 2.4, h1 = v.h1 * 2.4, yb = 150;
          s.add(f.kapSivi(70, yb - 110, 120, 110, h2, { cls: "liq", lh2: h1, cls2: "liq2" }), f.dimV(58, yb - h2, yb, "", true), f.text(52, yb - h2 / 2, f.$("h2") + " cm", { a: "end", cls: "mut", halo: true }),
            f.dimV(204, yb - h2 - h1, yb - h2, "", false), f.text(212, yb - h2 - h1 / 2, f.$("h1") + " cm", { a: "start", cls: "mut", halo: true }),
            f.text(130, yb - h2 - h1 / 2, FC(f, "yağ", "oil", "Öl"), { halo: true }), f.text(130, yb - h2 / 2, FC(f, "su", "water", "Wasser"), { halo: true }), f.text(240, 24, "d = " + f.$("d") + " g/cm³", { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Şekildeki kapta karışmayan iki sıvı vardır: altta yüksekliği {h2} cm olan su (1 g/cm³), üstte yüksekliği {h1} cm olan yoğunluğu {d} g/cm³ olan yağ. Kabın tabanındaki sıvı basıncı kaç Pa'dır? (g = 10 m/s²)",
          "The vessel in the figure contains two immiscible liquids: water (1 g/cm³) {h2} cm deep at the bottom and oil of density {d} g/cm³ {h1} cm deep on top. What is the liquid pressure at the bottom of the vessel, in Pa? (g = 10 m/s²)",
          "Das Gefäß in der Abbildung enthält zwei nicht mischbare Flüssigkeiten: unten {h2} cm Wasser (1 g/cm³), oben {h1} cm Öl der Dichte {d} g/cm³. Wie groß ist der Flüssigkeitsdruck am Gefäßboden in Pa? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Her katmanın basıncı ρ·g·h ile bulunur ve katmanlar toplanır: P = ρ<sub>yağ</sub>·g·h₁ + ρ<sub>su</sub>·g·h₂.", "The pressure of each layer is ρ·g·h and the layers add up: P = ρ<sub>oil</sub>·g·h₁ + ρ<sub>water</sub>·g·h₂.", "Der Druck jeder Schicht ist ρ·g·h, die Schichten addieren sich: P = ρ<sub>Öl</sub>·g·h₁ + ρ<sub>Wasser</sub>·g·h₂."),
          w("Yağ: {=d*1000:0} · 10 · {=h1/100:2} = {=100*d*h1:0} Pa. Su: 1000 · 10 · {=h2/100:2} = {=100*h2:0} Pa.", "Oil: {=d*1000:0} · 10 · {=h1/100:2} = {=100*d*h1:0} Pa. Water: 1000 · 10 · {=h2/100:2} = {=100*h2:0} Pa.", "Öl: {=d*1000:0} · 10 · {=h1/100:2} = {=100*d*h1:0} Pa. Wasser: 1000 · 10 · {=h2/100:2} = {=100*h2:0} Pa."),
          w("P = {=100*d*h1:0} + {=100*h2:0} = {=100*(d*h1+h2):0} Pa.", "P = {=100*d*h1:0} + {=100*h2:0} = {=100*(d*h1+h2):0} Pa.", "P = {=100*d*h1:0} + {=100*h2:0} = {=100*(d*h1+h2):0} Pa."),
        ]),
      },
      { // k2 göl: açık hava basıncı + sıvı basıncı
        vars: { h: { values: [5, 8, 10, 12, 15, 20] } },
        answer: "100 + 10 * h", unit: "kPa", decimals: 0,
        distractors: ["10 * h", "100 * h", "100 + h", "10 * (100 + h)", "100 - 10 * h"],
        figure: (v, f) => {
          const s = f.svg(300, 170), top = 44, hy = Math.min(14 * v.h / 3, 100) + 6, ytop = top;
          s.add(f.rect(40, top, 220, 116, "liq"), f.su(40, 260, top), f.text(150, 26, "P₀ = 100 kPa", { cls: "mut", halo: true }), f.circle(110, top + hy + 10, 9, "obj"), f.text(110, top + hy + 10, FC(f, "D", "D", "T"), { size: 10 }),
            f.dimV(190, top, top + hy + 10, "", false), f.text(198, top + (hy + 10) / 2, "h = " + f.$("h") + " m", { a: "start", halo: true }), f.polyline([[40, top], [40, top + 116], [260, top + 116], [260, top]], "ln thick"));
          return s;
        },
        text: X((w) => w("Bir gölde su yüzeyinin {h} m altında bulunan dalgıç (D) üzerine gelen toplam basınç kaç kPa'dır? (Açık hava basıncı 100 kPa, suyun yoğunluğu 1000 kg/m³, g = 10 m/s²)",
          "What is the total pressure on a diver (D) {h} m below the surface of a lake, in kPa? (atmospheric pressure 100 kPa, density of water 1000 kg/m³, g = 10 m/s²)",
          "Wie groß ist der Gesamtdruck auf einen Taucher (T), der sich {h} m unter der Oberfläche eines Sees befindet, in kPa? (Luftdruck 100 kPa, Dichte des Wassers 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Su basıncı: P<sub>su</sub> = ρ·g·h = 1000 · 10 · {h} = {=10*h*1000:0} Pa = {=10*h:0} kPa.", "Water pressure: P<sub>water</sub> = ρ·g·h = 1000 · 10 · {h} = {=10*h*1000:0} Pa = {=10*h:0} kPa.", "Wasserdruck: P<sub>Wasser</sub> = ρ·g·h = 1000 · 10 · {h} = {=10*h*1000:0} Pa = {=10*h:0} kPa."),
          w("Dalgıç açık hava basıncını da taşır: P = P₀ + P<sub>su</sub> = 100 + {=10*h:0} = {=100+10*h:0} kPa.", "The diver also carries the atmospheric pressure: P = P₀ + P<sub>water</sub> = 100 + {=10*h:0} = {=100+10*h:0} kPa.", "Der Taucher trägt auch den Luftdruck: P = P₀ + P<sub>Wasser</sub> = 100 + {=10*h:0} = {=100+10*h:0} kPa."),
        ]),
      },
      { // k3 U borusu: yağın yoğunluğu
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { ho: { values: [10, 15, 20] }, hw: { values: [6, 8, 9, 12, 16, 18] } },
        where: ["hw < ho", "abs(1000 * hw / ho - round(1000 * hw / ho)) < 0.000001"],
        answer: "1000 * hw / ho", unit: "kg/m³", decimals: 0,
        distractors: ["1000 * ho / hw", "hw / ho", "1000 * (ho - hw)", "100 * hw / ho", "1000 * hw / (ho + hw)"],
        figure: (v, f) => {
          const s = f.svg(300, 218), yLA = 130, yRA = yLA - 3 * v.hw, yLB = yLA - 3 * v.ho;
          s.add(f.uTube({ yLA, yRA, A: "liq-stroke", yLB, B: "liq2-stroke" }), f.dashed(40, yLA, 200, yLA), f.dimV(42, yLB, yLA, "", true), f.text(36, (yLB + yLA) / 2, "h = " + f.$("ho") + " cm", { a: "end", cls: "mut", halo: true }),
            f.dimV(214, yRA, yLA, "", false), f.text(222, (yRA + yLA) / 2, "h = " + f.$("hw") + " cm", { a: "start", cls: "mut", halo: true }), f.text(83, 28, FC(f, "yağ", "oil", "Öl"), { halo: true }), f.text(183, 28, FC(f, "su", "water", "Wasser"), { halo: true }));
          return s;
        },
        text: X((w) => w("Şekildeki U borusunun sol koluna su ile karışmayan bir yağ konuyor. Denge kurulunca yağ sütununun yüksekliği {ho} cm, sağ koldaki su yüzeyinin, yağ–su ara yüzeyinin hizasından yüksekliği {hw} cm oluyor. Suyun yoğunluğu 1000 kg/m³ olduğuna göre yağın yoğunluğu kaç kg/m³'tür?",
          "An oil that does not mix with water is poured into the left arm of the U-tube shown. At equilibrium the oil column is {ho} cm high, and the water surface in the right arm stands {hw} cm above the level of the oil–water interface. If the density of water is 1000 kg/m³, what is the density of the oil, in kg/m³?",
          "In den linken Schenkel des gezeigten U-Rohres wird ein mit Wasser nicht mischbares Öl gegossen. Im Gleichgewicht ist die Ölsäule {ho} cm hoch, und die Wasseroberfläche im rechten Schenkel liegt {hw} cm über der Öl-Wasser-Grenzfläche. Die Dichte des Wassers beträgt 1000 kg/m³. Wie groß ist die Dichte des Öls in kg/m³?")),
        steps: X((w) => [
          w("Ara yüzey hizasında iki koldaki basınç eşittir: ρ<sub>yağ</sub>·g·h<sub>yağ</sub> = ρ<sub>su</sub>·g·h<sub>su</sub>.", "At the level of the interface the pressures in both arms are equal: ρ<sub>oil</sub>·g·h<sub>oil</sub> = ρ<sub>water</sub>·g·h<sub>water</sub>.", "In Höhe der Grenzfläche sind die Drücke in beiden Schenkeln gleich: ρ<sub>Öl</sub>·g·h<sub>Öl</sub> = ρ<sub>Wasser</sub>·g·h<sub>Wasser</sub>."),
          w("ρ<sub>yağ</sub> = 1000 · {hw} / {ho} = {=1000*hw/ho:0} kg/m³.", "ρ<sub>oil</sub> = 1000 · {hw} / {ho} = {=1000*hw/ho:0} kg/m³.", "ρ<sub>Öl</sub> = 1000 · {hw} / {ho} = {=1000*hw/ho:0} kg/m³."),
        ]),
      },
      { // k4 hidrolik kriko: gerekli kuvvet
        vars: { m: { values: [50, 100, 150, 200, 250, 300, 400, 500] }, r: { values: [5, 10, 20, 25, 50] }, A1: { values: [4, 5, 8, 10] }, A2: "r * A1" },
        answer: "10 * m / r", unit: "N", decimals: 0,
        distractors: ["10 * m * r", "m / r", "10 * m", "m * r", "10 * m / (r * r)"],
        figure: (v, f) => f.hidrolikSekli({ mod: "kriko", a1: "A₁ = " + f.$("A1") + " cm²", a2: "A₂ = " + f.$("A2") + " cm²" }),
        text: X((w) => w("Hidrolik krikonun küçük pistonunun alanı {A1} cm², büyük pistonunun alanı {A2} cm²'dir. Büyük piston üzerindeki {m} kg kütleli yükü dengede tutmak için küçük pistona uygulanması gereken kuvvet kaç N'dur? (Piston ağırlıkları önemsizdir, g = 10 m/s².)",
          "The small piston of a hydraulic jack has an area of {A1} cm² and the large piston {A2} cm². What force must be applied to the small piston to hold a {m} kg load on the large piston in equilibrium? (Piston weights are negligible, g = 10 m/s².)",
          "Der kleine Kolben eines hydraulischen Wagenhebers hat {A1} cm², der große {A2} cm² Fläche. Welche Kraft muss auf den kleinen Kolben wirken, damit eine {m} kg schwere Last auf dem großen Kolben im Gleichgewicht bleibt? (Kolbengewichte vernachlässigbar, g = 10 m/s².)")),
        steps: X((w) => [
          w("Büyük pistondaki yükün ağırlığı: F₂ = m·g = {m} · 10 = {=m*10:0} N.", "Weight of the load on the large piston: F₂ = m·g = {m} · 10 = {=m*10:0} N.", "Gewicht der Last auf dem großen Kolben: F₂ = m·g = {m} · 10 = {=m*10:0} N."),
          w("Pascal ilkesi: F₁ / A₁ = F₂ / A₂ → F₁ = {=m*10:0} · {A1} / {A2} = {=10*m/r:0} N.", "Pascal's principle: F₁ / A₁ = F₂ / A₂ → F₁ = {=m*10:0} · {A1} / {A2} = {=10*m/r:0} N.", "Pascalsches Prinzip: F₁ / A₁ = F₂ / A₂ → F₁ = {=m*10:0} · {A1} / {A2} = {=10*m/r:0} N."),
        ]),
      },
      { // k5 akvaryum: taban kuvveti
        vars: { L: { values: [40, 50, 60] }, W: { values: [20, 30] }, h: { values: [20, 30, 40] } },
        answer: "h * L * W / 100", unit: "N", decimals: 0,
        distractors: ["100 * h", "h * L * W / 10", "h * L * W / 1000", "h * L * W", "h * L / 10"],
        figure: (v, f) => {
          const s = f.svg(320, 160), w = v.L * 3.2, hh = v.h * 2.6;
          s.add(f.kapSivi(30, 140 - hh - 12, w, hh + 12, hh, { kind: "akvaryum" }), f.dimH(30, 30 + w, 150, "L = " + f.$("L") + " cm", true), f.dimV(30 + w + 12, 140 - hh, 140, "", false), f.text(30 + w + 20, 140 - hh / 2, "h = " + f.$("h") + " cm", { a: "start", cls: "mut", halo: true }), f.text(30 + w / 2, 140 - hh / 2, FC(f, "taban genişliği " + f.$("W") + " cm", "base width " + f.$("W") + " cm", "Bodenbreite " + f.$("W") + " cm"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Tabanı {L} cm × {W} cm olan dikdörtgen biçimli bir akvaryumda su yüksekliği {h} cm'dir. Suyun akvaryumun tabanına uyguladığı kuvvet kaç N'dur? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s², açık hava basıncı hesaba katılmayacak)",
          "A rectangular aquarium with a base of {L} cm × {W} cm holds water {h} cm deep. What is the force the water exerts on the base of the aquarium, in N? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 m/s², ignore atmospheric pressure)",
          "Ein rechteckiges Aquarium mit der Grundfläche {L} cm × {W} cm enthält Wasser bis {h} cm Höhe. Welche Kraft übt das Wasser auf den Boden des Aquariums aus, in N? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s², Luftdruck vernachlässigen)")),
        steps: X((w) => [
          w("Tabandaki sıvı basıncı: P = ρ·g·h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa.", "Liquid pressure at the base: P = ρ·g·h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa.", "Flüssigkeitsdruck am Boden: P = ρ·g·h = 1000 · 10 · {=h/100:2} = {=100*h:0} Pa."),
          w("Taban alanı A = {L}·{W} = {=L*W:0} cm² = {=L*W/10000:3} m²; F = P·A = {=100*h:0} · {=L*W/10000:3} = {=h*L*W/100:0} N.", "Base area A = {L}·{W} = {=L*W:0} cm² = {=L*W/10000:3} m²; F = P·A = {=100*h:0} · {=L*W/10000:3} = {=h*L*W/100:0} N.", "Grundfläche A = {L}·{W} = {=L*W:0} cm² = {=L*W/10000:3} m²; F = P·A = {=100*h:0} · {=L*W/10000:3} = {=h*L*W/100:0} N."),
        ]),
      },
    ],
  });

  // =============== AİLE: vektor-iki-adim (9 | vektor, zor) ===============
  const A_VEK = "vektor-iki-adim";
  const vektor = (t) => add("vektor", 9, { aile: A_VEK, level: 3, ...t });
  const kareEt = (f, q, b) => FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + f.$(q) + " " + b;
  // ortak başlangıç noktalı kuvvetler (kare ızgara): vec = [ad, dx, dy]
  function kuvIz(f, vec, olcek) {
    const c = 22, gx = 20, gy = 18, s = f.svg(12 * c + 40, 9 * c + 56);
    s.add(f.grid(gx, gy, 12, 9, c), f.text(gx + 12 * c, gy + 9 * c + 32, olcek, { cls: "mut", a: "end" }));
    for (const [ad, dx, dy] of vec) {
      const x1 = gx + 6 * c, y1 = gy + 5 * c, x2 = x1 + dx * c, y2 = y1 - dy * c, L = Math.hypot(dx, dy);
      s.add(f.vektorOk(x1, y1, x2, y2, "", {}), f.text(x2 + (dx / L) * 12, y2 - (dy / L) * 12, ad, { cls: "b", halo: true }));
    }
    return s;
  }
  const V4 = [-4, -3, -2, -1, 1, 2, 3, 4];
  const PYT5 = "rx * rx + ry * ry == 25";
  const V5 = [-5, -4, -3, 0, 3, 4, 5];

  // ---------- 7) Üç kuvvetin bileşkesi ve türevleri ----------
  vektor({
    id: "fiz9-vektor-uc-kuvvet-bileske", unit: "N", decimals: 0,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    scenarios: [
      { // k1 halka, üç kuvvet, bileşke büyüklüğü
        vars: { q: { values: [2, 3, 4, 5] }, rx: { values: V5 }, ry: { values: V5 }, kx: { values: V4 }, ky: { values: V4 }, lx: { values: V4 }, ly: { values: V4 }, mx: "rx - kx - lx", my: "ry - ky - ly" },
        where: [PYT5, "abs(mx) <= 5 and abs(my) <= 4 and mx * mx + my * my > 0"],
        answer: "5 * q",
        distractors: ["7 * q", "25 * q", "q * sqrt(kx * kx + ky * ky) + q * sqrt(lx * lx + ly * ly) + q * sqrt(mx * mx + my * my)", "q * sqrt((kx + lx) * (kx + lx) + (ky + ly) * (ky + ly))", "12 * q"],
        figure: (v, f) => kuvIz(f, [["K", v.kx, v.ky], ["L", v.lx, v.ly], ["M", v.mx, v.my]], kareEt(f, "q", "N")),
        text: X((w) => w("Düzlemde duran bir halkaya şekildeki K, L ve M kuvvetleri aynı anda etki ediyor. Zemindeki her karenin kenarı {q} N'luk kuvveti temsil ettiğine göre bu üç kuvvetin bileşkesinin büyüklüğü kaç N'dur?",
          "The forces K, L and M shown act on a ring lying in a plane at the same time. If the side of each square on the grid represents a force of {q} N, what is the magnitude of the resultant of these three forces, in N?",
          "Die gezeigten Kräfte K, L und M wirken gleichzeitig auf einen Ring in einer Ebene. Stellt die Seite jedes Kästchens eine Kraft von {q} N dar, wie groß ist der Betrag der Resultierenden der drei Kräfte in N?")),
        steps: X((w) => [
          w("Kuvvetleri yatay ve düşey bileşenlerine ayır (kare sayısı): yatay: ({kx}) + ({lx}) + ({mx}) = {=rx:0}; düşey: ({ky}) + ({ly}) + ({my}) = {=ry:0}.",
            "Split the forces into horizontal and vertical components (in squares): horizontal: ({kx}) + ({lx}) + ({mx}) = {=rx:0}; vertical: ({ky}) + ({ly}) + ({my}) = {=ry:0}.",
            "Zerlege die Kräfte in waagerechte und senkrechte Komponenten (in Kästchen): waagerecht: ({kx}) + ({lx}) + ({mx}) = {=rx:0}; senkrecht: ({ky}) + ({ly}) + ({my}) = {=ry:0}."),
          w("Bileşke = √({=rx:0}² + {=ry:0}²) = {=sqrt(rx*rx+ry*ry):0} kare; her kare {q} N olduğundan R = {=5*q:0} N.",
            "Resultant = √({=rx:0}² + {=ry:0}²) = {=sqrt(rx*rx+ry*ry):0} squares; each square is {q} N, so R = {=5*q:0} N.",
            "Resultierende = √({=rx:0}² + {=ry:0}²) = {=sqrt(rx*rx+ry*ry):0} Kästchen; jedes Kästchen ist {q} N, also R = {=5*q:0} N."),
        ]),
      },
      { // k2 denge: K ve L biliniyor, dengeleyici M'nin büyüklüğü
        vars: { q: { values: [2, 3, 4, 5] }, rx: { values: V5 }, ry: { values: V5 }, kx: { values: V4 }, ky: { values: V4 }, lx: "rx - kx", ly: "ry - ky" },
        where: [PYT5, "abs(lx) <= 5 and abs(ly) <= 4 and lx * lx + ly * ly > 0"],
        answer: "5 * q",
        distractors: ["7 * q", "q * (sqrt(kx * kx + ky * ky) + sqrt(lx * lx + ly * ly))", "25 * q", "q * sqrt(kx * kx + ky * ky)", "12 * q"],
        figure: (v, f) => kuvIz(f, [["K", v.kx, v.ky], ["L", v.lx, v.ly]], kareEt(f, "q", "N")),
        text: X((w) => w("Düz bir masada hareketsiz duran küçük bir plakaya şekildeki K ve L kuvvetleri etki ediyor. Plakanın dengede kalması için uygulanacak üçüncü kuvvetin büyüklüğü kaç N olmalıdır? (Her karenin kenarı {q} N'luk kuvveti gösterir.)",
          "The forces K and L shown act on a small plate that is at rest on a flat table. What must be the magnitude of a third force so that the plate stays in equilibrium, in N? (The side of each square stands for a force of {q} N.)",
          "Die gezeigten Kräfte K und L wirken auf ein kleines Plättchen, das auf einem ebenen Tisch ruht. Wie groß muss eine dritte Kraft sein, damit das Plättchen im Gleichgewicht bleibt, in N? (Die Seite jedes Kästchens steht für eine Kraft von {q} N.)")),
        steps: X((w) => [
          w("Dengede toplam kuvvet sıfırdır; üçüncü kuvvet, K ile L'nin bileşkesine eşit büyüklükte ve ters yönlüdür.",
            "In equilibrium the net force is zero; the third force equals the resultant of K and L in magnitude and points the opposite way.",
            "Im Gleichgewicht ist die Gesamtkraft null; die dritte Kraft ist so groß wie die Resultierende von K und L und zeigt entgegengesetzt."),
          w("K + L: yatay ({kx}) + ({lx}) = {=rx:0}, düşey ({ky}) + ({ly}) = {=ry:0} kare. Büyüklük = √({=rx:0}² + {=ry:0}²) = {=sqrt(rx*rx+ry*ry):0} kare = {=5*q:0} N.",
            "K + L: horizontal ({kx}) + ({lx}) = {=rx:0}, vertical ({ky}) + ({ly}) = {=ry:0} squares. Magnitude = √({=rx:0}² + {=ry:0}²) = {=sqrt(rx*rx+ry*ry):0} squares = {=5*q:0} N.",
            "K + L: waagerecht ({kx}) + ({lx}) = {=rx:0}, senkrecht ({ky}) + ({ly}) = {=ry:0} Kästchen. Betrag = √({=rx:0}² + {=ry:0}²) = {=sqrt(rx*rx+ry*ry):0} Kästchen = {=5*q:0} N."),
        ]),
      },
      { // k3 ivme: kütle verilir
        vars: { q: { values: [2, 4, 6, 8, 10] }, m: { values: [1, 2, 4, 5, 10] }, rx: { values: V5 }, ry: { values: V5 }, kx: { values: V4 }, ky: { values: V4 }, lx: { values: V4 }, ly: { values: V4 }, mx: "rx - kx - lx", my: "ry - ky - ly" },
        where: [PYT5, "abs(mx) <= 5 and abs(my) <= 4 and mx * mx + my * my > 0"],
        answer: "5 * q / m", unit: "m/s²", decimals: 1,
        distractors: ["5 * q * m", "7 * q / m", "q / m", "25 * q / m", "5 * q"],
        figure: (v, f) => kuvIz(f, [["F₁", v.kx, v.ky], ["F₂", v.lx, v.ly], ["F₃", v.mx, v.my]], kareEt(f, "q", "N")),
        text: X((w) => w("Sürtünmesiz yatay düzlemde duran {m} kg kütleli bir cisme, üstten görünüşü verilen F₁, F₂ ve F₃ kuvvetleri aynı anda uygulanıyor (her karenin kenarı {q} N). Cismin ivmesinin büyüklüğü kaç m/s² olur?",
          "Three forces F₁, F₂ and F₃ (top view shown; each square side is {q} N) are applied at the same time to a {m} kg body on a frictionless horizontal plane. What is the magnitude of the body's acceleration, in m/s²?",
          "Auf einen {m} kg schweren Körper auf einer reibungsfreien waagerechten Ebene wirken gleichzeitig die Kräfte F₁, F₂ und F₃ (Draufsicht; jede Kästchenseite entspricht {q} N). Wie groß ist der Betrag der Beschleunigung des Körpers in m/s²?")),
        steps: X((w) => [
          w("Önce net kuvvet: yatay ({kx}) + ({lx}) + ({mx}) = {=rx:0}, düşey ({ky}) + ({ly}) + ({my}) = {=ry:0} kare; F_net = √({=rx:0}² + {=ry:0}²) · {q} = {=5*q:0} N.",
            "First the net force: horizontal ({kx}) + ({lx}) + ({mx}) = {=rx:0}, vertical ({ky}) + ({ly}) + ({my}) = {=ry:0} squares; F_net = √({=rx:0}² + {=ry:0}²) · {q} = {=5*q:0} N.",
            "Zuerst die Gesamtkraft: waagerecht ({kx}) + ({lx}) + ({mx}) = {=rx:0}, senkrecht ({ky}) + ({ly}) + ({my}) = {=ry:0} Kästchen; F_ges = √({=rx:0}² + {=ry:0}²) · {q} = {=5*q:0} N."),
          w("Newton'ın ikinci yasası: a = F_net / m = {=5*q:0} / {m} = {=5*q/m:1} m/s².",
            "Newton's second law: a = F_net / m = {=5*q:0} / {m} = {=5*q/m:1} m/s².",
            "Zweites Newtonsches Gesetz: a = F_net / m = {=5*q:0} / {m} = {=5*q/m:1} m/s²."),
        ]),
      },
      { // k4 dik iki çekme + sürtünme: net kuvvet
        vars: { u: { values: [2, 3, 4, 5, 6] }, sw: { values: [3, 4] }, a: "sw * u", b: "(7 - sw) * u", fs: { values: [2, 3, 4, 5, 6, 8] } },
        where: "fs < 5 * u",
        answer: "5 * u - fs",
        distractors: ["7 * u - fs", "5 * u + fs", "7 * u", "5 * u", "4 * u - fs"],
        figure: (v, f) => {
          const s = f.svg(300, 190), cx = 130, cy = 130, k = Math.min(8, 96 / Math.max(v.a, v.b, v.fs));
          s.add(f.zemin("plain", 10, 290, 178), f.box(cx - 30, cy - 16, 60, 32, FC(f, "kızak", "sled", "Schlitten")),
            f.vektorOk(cx + 30, cy, cx + 30 + v.a * k, cy, ""), f.text(cx + 30 + v.a * k + 4, cy, v.a + " N", { a: "start", cls: "b" }), f.vektorOk(cx, cy - 16, cx, cy - 16 - v.b * k, ""), f.text(cx + 6, cy - 16 - v.b * k - 7, v.b + " N", { a: "start", cls: "b" }),
            f.vektorOk(cx - 30, cy + 6, cx - 30 - v.fs * k * 0.9, cy + 6, "", { cls: "ln" }), f.text(cx - 30 - v.fs * k * 0.45, cy + 28, "f = " + v.fs + " N", { cls: "b" }));
          return s;
        },
        text: X((w) => w("Düz zeminde duran bir kızağı iki çocuk birbirine dik doğrultularda {a} N ve {b} N'luk kuvvetlerle çekiyor. Zemin kızağa, hareket yönüne zıt {fs} N'luk sürtünme kuvveti uyguluyor. Kızağa etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "Two children pull a sled on level ground with forces of {a} N and {b} N in perpendicular directions. The ground exerts a friction force of {fs} N on the sled, opposite to its motion. What is the magnitude of the net force on the sled, in N?",
          "Zwei Kinder ziehen einen Schlitten auf ebenem Boden mit Kräften von {a} N und {b} N in zueinander senkrechten Richtungen. Der Boden übt eine Reibungskraft von {fs} N entgegen der Bewegungsrichtung aus. Wie groß ist der Betrag der Gesamtkraft auf den Schlitten in N?")),
        steps: X((w) => [
          w("Dik iki kuvvetin bileşkesi: R = √({a}² + {b}²) = {=sqrt(a*a+b*b):0} N.",
            "The resultant of the two perpendicular forces: R = √({a}² + {b}²) = {=sqrt(a*a+b*b):0} N.",
            "Resultierende der beiden senkrechten Kräfte: R = √({a}² + {b}²) = {=sqrt(a*a+b*b):0} N."),
          w("Sürtünme bu bileşkeye zıt yönde olduğundan F_net = {=5*u:0} − {fs} = {=5*u-fs:0} N.",
            "Friction points opposite to this resultant, so F_net = {=5*u:0} − {fs} = {=5*u-fs:0} N.",
            "Die Reibung wirkt der Resultierenden entgegen, also F_ges = {=5*u:0} − {fs} = {=5*u-fs:0} N."),
        ]),
      },
      { // k5 bir kuvvet ters çevrilirse
        vars: { u: { values: [2, 3, 4, 5] }, x: { values: [1, 2] }, a: "x * u", c: "(4 - x) * u", b: "3 * u" },
        answer: "5 * u",
        distractors: ["sqrt((c - a) * (c - a) + b * b)", "a + b + c", "a + c", "3 * u", "sqrt(a * a + b * b) + c"],
        figure: (v, f) => {
          const s = f.svg(340, 180), cx = 170, cy = 150, k = Math.min(8, 105 / Math.max(v.a, v.b, v.c));
          s.add(f.vektorOk(cx, cy, cx + v.a * k, cy, "", { nokta: 3.5 }), f.text(cx + v.a * k + 10, cy, "K = " + v.a + " N", { a: "start", cls: "b" }),
            f.vektorOk(cx, cy, cx, cy - v.b * k, "", { nokta: 0 }), f.text(cx + 6, cy - v.b * k - 7, "L = " + v.b + " N", { a: "start", cls: "b" }),
            f.vektorOk(cx, cy, cx - v.c * k, cy, "", { nokta: 0 }), f.text(cx - v.c * k - 10, cy, "M = " + v.c + " N", { a: "end", cls: "b" }));
          return s;
        },
        text: X((w) => w("Bir noktasal cisme aynı düzlemde K = {a} N (sağa), L = {b} N (yukarı) ve M = {c} N (sola) kuvvetleri etki ediyor. M kuvvetinin yönü ters çevrilip (sağa doğru) büyüklüğü değiştirilmeden uygulanırsa üç kuvvetin bileşkesinin büyüklüğü kaç N olur?",
          "Forces K = {a} N (right), L = {b} N (up) and M = {c} N (left) act on a point-like body in the same plane. If the direction of M is reversed (to the right) with its magnitude unchanged, what is the magnitude of the resultant of the three forces, in N?",
          "Auf einen punktförmigen Körper wirken in derselben Ebene die Kräfte K = {a} N (nach rechts), L = {b} N (nach oben) und M = {c} N (nach links). Wird die Richtung von M umgekehrt (nach rechts), ohne den Betrag zu ändern, wie groß ist dann der Betrag der Resultierenden der drei Kräfte in N?")),
        steps: X((w) => [
          w("M ters çevrilince üç kuvvetten K ve M aynı yöne (sağa) bakar: yatay bileşke = {a} + {c} = {=a+c:0} N; düşey bileşke = {b} N.",
            "After reversing M, K and M both point right: horizontal component = {a} + {c} = {=a+c:0} N; vertical component = {b} N.",
            "Nach dem Umkehren zeigen K und M beide nach rechts: waagerechte Komponente = {a} + {c} = {=a+c:0} N; senkrechte Komponente = {b} N."),
          w("R = √({=a+c:0}² + {b}²) = {=sqrt((a+c)*(a+c)+b*b):0} N.",
            "R = √({=a+c:0}² + {b}²) = {=sqrt((a+c)*(a+c)+b*b):0} N.",
            "R = √({=a+c:0}² + {b}²) = {=sqrt((a+c)*(a+c)+b*b):0} N."),
        ]),
      },
    ],
  });

  // ---------- 8) Ardışık yer değiştirmeler ----------
  // legs = [[dx, dy], …] (kare); A'dan başlar, B'de biter; fark: A–B kesikli çizgi
  function zincirFig(f, legs, olcek, fark, ek) {
    let x = 0, y = 0, mnx = 0, mxx = 0, mny = 0, mxy = 0;
    for (const [dx, dy] of legs) { x += dx; y += dy; mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); }
    const c = 24, cols = mxx - mnx + 2, rows = mxy - mny + 2, gx = 12, gy = 10, i0 = 1 - mnx, j0 = 1 + mxy;
    let ci = i0, cj = j0; const vec = [];
    legs.forEach(([dx, dy]) => { vec.push(["", ci, cj, dx, dy]); ci += dx; cj -= dy; });
    const s = f.svg(Math.max(cols * c + 24, 150), rows * c + (ek ? 50 : 36));
    s.add(f.vektorIzgara({ x: gx, y: gy, cols, rows, c, olcek, vektorler: vec }));
    const ax = gx + i0 * c, ay = gy + j0 * c, bx = gx + ci * c, by = gy + cj * c;
    if (fark) s.add(f.dashed(ax, ay, bx, by));
    s.add(f.text(ax - 9, ay + 11, "A", { cls: "b", halo: true }), f.text(bx + 9, by - 9, "B", { cls: "b", halo: true }));
    if (ek) s.add(f.text(gx, gy + rows * c + 32, ek, { a: "start", cls: "mut" }));
    return s;
  }
  const PYT2 = "abs(sqrt(n1 * n1 + n2 * n2) - round(sqrt(n1 * n1 + n2 * n2))) < 0.000001";
  vektor({
    id: "fiz9-vektor-ardisik-yer-degistirme", unit: "m", decimals: 0,
    scenarios: [
      { // k1 dron: doğu + kuzey
        vars: { n1: { values: [3, 4, 6, 8] }, n2: { values: [3, 4, 6, 8] }, s: { values: [10, 20, 50] } },
        where: PYT2,
        answer: "s * sqrt(n1 * n1 + n2 * n2)",
        distractors: ["s * (n1 + n2)", "s * abs(n1 - n2)", "s * (n1 * n1 + n2 * n2)", "s * (n1 + n2) / 2", "s * sqrt(n1 * n1 + n2 * n2) / 2"],
        figure: (v, f) => zincirFig(f, [[v.n1, 0], [0, v.n2]], kareEt(f, "s", "m"), false),
        text: X((w) => w("Bir dron A noktasından kalkıp şekildeki gibi önce doğuya, sonra kuzeye giderek B noktasına iniyor. Zemindeki her karenin kenarı {s} m olduğuna göre dronun yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A drone takes off from point A, flies first east and then north as shown, and lands at point B. If the side of each square on the ground is {s} m, what is the magnitude of the drone's displacement, in m?",
          "Eine Drohne startet an Punkt A, fliegt wie gezeigt zuerst nach Osten und dann nach Norden und landet an Punkt B. Ist die Seite jedes Kästchens am Boden {s} m, wie groß ist der Betrag der Verschiebung der Drohne in m?")),
        steps: X((w) => [
          w("Yer değiştirme, başlangıçtan son konuma çizilen vektördür: doğuya {n1} kare, kuzeye {n2} kare gidilmiş ve iki doğrultu birbirine diktir.",
            "Displacement is the vector from the start to the end point: {n1} squares east and {n2} squares north, and the two directions are perpendicular.",
            "Die Verschiebung ist der Vektor vom Start- zum Endpunkt: {n1} Kästchen nach Osten und {n2} nach Norden; die beiden Richtungen stehen senkrecht."),
          w("Uzunluk = √({n1}² + {n2}²) = {=sqrt(n1*n1+n2*n2):0} kare; her kare {s} m olduğundan yer değiştirme {=s*sqrt(n1*n1+n2*n2):0} m.",
            "Length = √({n1}² + {n2}²) = {=sqrt(n1*n1+n2*n2):0} squares; each square is {s} m, so the displacement is {=s*sqrt(n1*n1+n2*n2):0} m.",
            "Länge = √({n1}² + {n2}²) = {=sqrt(n1*n1+n2*n2):0} Kästchen; jedes Kästchen ist {s} m, die Verschiebung beträgt also {=s*sqrt(n1*n1+n2*n2):0} m."),
        ]),
      },
      { // k2 yol − yer değiştirme farkı
        vars: { n1: { values: [3, 4, 6, 8] }, n2: { values: [3, 4, 6, 8] }, s: { values: [10, 20, 50] } },
        where: PYT2,
        answer: "s * (n1 + n2 - sqrt(n1 * n1 + n2 * n2))",
        distractors: ["s * (n1 + n2)", "s * sqrt(n1 * n1 + n2 * n2)", "s * (n1 + n2 + sqrt(n1 * n1 + n2 * n2))", "s * abs(n1 - n2)", "s * (n1 + n2 - sqrt(n1 * n1 + n2 * n2)) / 2"],
        figure: (v, f) => zincirFig(f, [[0, v.n2], [v.n1, 0]], kareEt(f, "s", "m"), true),
        text: X((w) => w("Bir koşucu, şekildeki iki düz parkuru izleyerek A noktasından B noktasına gidiyor (karenin kenarı {s} m). Koşucunun aldığı yol, yer değiştirmesinin büyüklüğünden kaç m fazladır?",
          "A runner goes from point A to point B along the two straight stretches shown (square side {s} m). By how many metres is the distance the runner covers greater than the magnitude of the displacement?",
          "Eine Läuferin läuft auf den beiden gezeigten geraden Strecken von Punkt A nach Punkt B (Kästchenseite {s} m). Um wie viele Meter ist der zurückgelegte Weg größer als der Betrag der Verschiebung?")),
        steps: X((w) => [
          w("Alınan yol, iki parkurun uzunlukları toplamıdır: ({n1} + {n2}) · {s} = {=s*(n1+n2):0} m.",
            "The distance covered is the sum of the two stretches: ({n1} + {n2}) · {s} = {=s*(n1+n2):0} m.",
            "Der zurückgelegte Weg ist die Summe beider Strecken: ({n1} + {n2}) · {s} = {=s*(n1+n2):0} m."),
          w("Yer değiştirme A–B doğru parçasıdır: √({n1}² + {n2}²) · {s} = {=s*sqrt(n1*n1+n2*n2):0} m. Fark = {=s*(n1+n2):0} − {=s*sqrt(n1*n1+n2*n2):0} = {=s*(n1+n2-sqrt(n1*n1+n2*n2)):0} m.",
            "The displacement is the segment AB: √({n1}² + {n2}²) · {s} = {=s*sqrt(n1*n1+n2*n2):0} m. Difference = {=s*(n1+n2):0} − {=s*sqrt(n1*n1+n2*n2):0} = {=s*(n1+n2-sqrt(n1*n1+n2*n2)):0} m.",
            "Die Verschiebung ist die Strecke AB: √({n1}² + {n2}²) · {s} = {=s*sqrt(n1*n1+n2*n2):0} m. Unterschied = {=s*(n1+n2):0} − {=s*sqrt(n1*n1+n2*n2):0} = {=s*(n1+n2-sqrt(n1*n1+n2*n2)):0} m."),
        ]),
      },
      { // k3 üç parkur: doğu, kuzey, batı
        vars: { n1: { values: [4, 5, 6, 7, 8] }, n3: { values: [1, 2, 3, 4] }, n2: { values: [3, 4, 5, 6, 8, 12] }, s: { values: [10, 20, 50] } },
        where: ["n1 > n3", "abs(sqrt((n1 - n3) * (n1 - n3) + n2 * n2) - round(sqrt((n1 - n3) * (n1 - n3) + n2 * n2))) < 0.000001"],
        answer: "s * sqrt((n1 - n3) * (n1 - n3) + n2 * n2)",
        distractors: ["s * (n1 + n2 + n3)", "s * sqrt((n1 + n3) * (n1 + n3) + n2 * n2)", "s * sqrt(n1 * n1 + n2 * n2)", "s * (n1 - n3 + n2)", "s * n2"],
        figure: (v, f) => zincirFig(f, [[v.n1, 0], [0, v.n2], [-v.n3, 0]], kareEt(f, "s", "m"), false),
        text: X((w) => w("Bir kuş, A noktasından çıkıp şekildeki üç düz parçadan geçerek (doğu, kuzey, batı) B noktasına konuyor. Karenin kenarı {s} m ise kuşun yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A bird leaves point A and lands at point B after the three straight legs shown (east, north, west). If the side of a square is {s} m, what is the magnitude of the bird's displacement, in m?",
          "Ein Vogel startet an Punkt A und landet nach den drei gezeigten geraden Abschnitten (Osten, Norden, Westen) an Punkt B. Ist die Kästchenseite {s} m, wie groß ist der Betrag der Verschiebung des Vogels in m?")),
        steps: X((w) => [
          w("Doğu–batı doğrultusunda net yer değiştirme: {n1} − {n3} = {=n1-n3:0} kare (doğuya); kuzey–güney doğrultusunda: {n2} kare.",
            "Net displacement along east–west: {n1} − {n3} = {=n1-n3:0} squares (east); along north–south: {n2} squares.",
            "Netto-Verschiebung in Ost-West-Richtung: {n1} − {n3} = {=n1-n3:0} Kästchen (nach Osten); in Nord-Süd-Richtung: {n2} Kästchen."),
          w("Uzunluk = √({=n1-n3:0}² + {n2}²) = {=sqrt((n1-n3)*(n1-n3)+n2*n2):0} kare = {=s*sqrt((n1-n3)*(n1-n3)+n2*n2):0} m.",
            "Length = √({=n1-n3:0}² + {n2}²) = {=sqrt((n1-n3)*(n1-n3)+n2*n2):0} squares = {=s*sqrt((n1-n3)*(n1-n3)+n2*n2):0} m.",
            "Länge = √({=n1-n3:0}² + {n2}²) = {=sqrt((n1-n3)*(n1-n3)+n2*n2):0} Kästchen = {=s*sqrt((n1-n3)*(n1-n3)+n2*n2):0} m."),
        ]),
      },
      { // k4 ortalama hızın büyüklüğü
        vars: { n1: { values: [3, 4, 6, 8] }, n2: { values: [3, 4, 6, 8] }, s: { values: [10, 20, 50] }, t: { values: [10, 20, 25, 40, 50] } },
        where: [PYT2, "abs(s * sqrt(n1 * n1 + n2 * n2) * 10 / t - round(s * sqrt(n1 * n1 + n2 * n2) * 10 / t)) < 0.000001"],
        answer: "s * sqrt(n1 * n1 + n2 * n2) / t", unit: "m/s", decimals: 1,
        distractors: ["s * (n1 + n2) / t", "s * sqrt(n1 * n1 + n2 * n2) * t", "s * n1 / t", "sqrt(n1 * n1 + n2 * n2) / t", "s * (n1 + n2) / (2 * t)"],
        figure: (v, f) => zincirFig(f, [[v.n1, 0], [0, -v.n2]], kareEt(f, "s", "m"), false, "t = " + f.$("t") + " s"),
        text: X((w) => w("Bir robot, şekildeki iki düz parkuru (önce doğuya, sonra güneye) izleyerek A noktasından B noktasına toplam {t} s'de ulaşıyor (karenin kenarı {s} m). Robotun A'dan B'ye ortalama hızının büyüklüğü kaç m/s'dir?",
          "A robot travels from point A to point B along the two straight stretches shown (first east, then south) in a total of {t} s (square side {s} m). What is the magnitude of the robot's average velocity from A to B, in m/s?",
          "Ein Roboter fährt auf den beiden gezeigten geraden Strecken (erst nach Osten, dann nach Süden) in insgesamt {t} s von Punkt A nach Punkt B (Kästchenseite {s} m). Wie groß ist der Betrag der mittleren Geschwindigkeit des Roboters von A nach B in m/s?")),
        steps: X((w) => [
          w("Ortalama hız = yer değiştirme / süre. Yer değiştirme: √({n1}² + {n2}²) · {s} = {=s*sqrt(n1*n1+n2*n2):0} m.",
            "Average velocity = displacement / time. Displacement: √({n1}² + {n2}²) · {s} = {=s*sqrt(n1*n1+n2*n2):0} m.",
            "Mittlere Geschwindigkeit = Verschiebung / Zeit. Verschiebung: √({n1}² + {n2}²) · {s} = {=s*sqrt(n1*n1+n2*n2):0} m."),
          w("v = {=s*sqrt(n1*n1+n2*n2):0} / {t} = {=s*sqrt(n1*n1+n2*n2)/t:1} m/s. (Yol {=s*(n1+n2):0} m'dir; yol / süre ortalama sürati verir, hızı değil.)",
            "v = {=s*sqrt(n1*n1+n2*n2):0} / {t} = {=s*sqrt(n1*n1+n2*n2)/t:1} m/s. (The path length is {=s*(n1+n2):0} m; path / time gives the average speed, not the velocity.)",
            "v = {=s*sqrt(n1*n1+n2*n2):0} / {t} = {=s*sqrt(n1*n1+n2*n2)/t:1} m/s. (Der Weg ist {=s*(n1+n2):0} m; Weg / Zeit ergibt die mittlere Bahngeschwindigkeit, nicht die Geschwindigkeit.)"),
        ]),
      },
      { // k5 ters: ikinci parçanın uzunluğu
        vars: { u: { values: [2, 3, 4, 5, 6] }, sw: { values: [3, 4] }, x: "sw * u", y: "(7 - sw) * u", D: "5 * u" },
        answer: "y",
        distractors: ["D - x", "D + x", "sqrt(D * D + x * x)", "7 * u", "D"],
        figure: (v, f) => {
          const s = f.svg(300, 170), px = 30 * v.sw, py = 30 * (7 - v.sw), ax = 40, ay = 140;
          s.add(f.polyline([[ax, ay], [ax + px, ay], [ax + px, ay - py]], "ln"), f.dashed(ax, ay, ax + px, ay - py), f.dot(ax, ay, 3), f.dot(ax + px, ay - py, 3),
            f.text(ax - 9, ay + 4, "A", { cls: "b", halo: true }), f.text(ax + px + 10, ay - py - 6, "B", { cls: "b", halo: true }),
            f.dimH(ax, ax + px, ay + 14, v.x + " m", true), f.dimV(ax + px + 14, ay - py, ay, "?", false),
            f.text(ax + px / 2 - 8, ay - py / 2 - 8, v.D + " m", { halo: true, cls: "b", a: "end" }));
          return s;
        },
        text: X((w) => w("Bir bisikletçi A noktasından doğuya {x} m gittikten sonra yön değiştirip kuzeye doğru ilerleyerek B noktasına varıyor. A ile B arasındaki doğrusal uzaklık {D} m olduğuna göre bisikletçi kuzeye doğru kaç m gitmiştir?",
          "A cyclist rides {x} m east from point A, then turns and rides north to reach point B. The straight-line distance between A and B is {D} m. How far did the cyclist ride north, in m?",
          "Ein Radfahrer fährt von Punkt A aus {x} m nach Osten, biegt dann ab und fährt nach Norden bis Punkt B. Die Luftlinie zwischen A und B beträgt {D} m. Wie weit ist er nach Norden gefahren, in m?")),
        steps: X((w) => [
          w("Doğu ve kuzey doğrultuları diktir; A–B uzaklığı yer değiştirmenin büyüklüğüdür ve dik üçgenin hipotenüsüdür: {D}² = {x}² + y².",
            "East and north are perpendicular; the distance A–B is the magnitude of the displacement and the hypotenuse of a right triangle: {D}² = {x}² + y².",
            "Ost und Nord stehen senkrecht; der Abstand A–B ist der Betrag der Verschiebung und die Hypotenuse eines rechtwinkligen Dreiecks: {D}² = {x}² + y²."),
          w("y² = {=D*D:0} − {=x*x:0} = {=D*D-x*x:0} → y = {=y:0} m.",
            "y² = {=D*D:0} − {=x*x:0} = {=D*D-x*x:0} → y = {=y:0} m.",
            "y² = {=D*D:0} − {=x*x:0} = {=D*D-x*x:0} → y = {=y:0} m."),
        ]),
      },
    ],
  });

  // =============== AİLE: kaldirma-temel (10 | kaldirma, kolay) ===============
  const A_KAL = "kaldirma-temel";
  const kaldirma = (t) => add("kaldirma", 10, { aile: A_KAL, level: 1, ...t });
  // Havada ve sıvıda dinamometre: o = {havada, sivida (okuma yazıları), kind, cls}
  function dinPano(f, o) {
    const s = f.svg(340, 184);
    s.add(f.dinamometre(70, 4, o.havada, { uz: 50 }), f.cisimSekli(70, 131, 34, 34, o.kind),
      f.text(70, 176, FC(f, "havada", "in air", "in Luft"), { cls: "mut" }),
      f.kapSivi(190, 76, 120, 88, 66, { kind: "beher", cls: o.cls || "liq" }), f.dinamometre(250, 4, o.sivida, { uz: 50 }), f.cisimSekli(250, 131, 34, 34, o.kind),
      f.text(250, 176, FC(f, "sıvıda", "in the liquid", "in der Flüssigkeit"), { cls: "mut" }));
    return s;
  }
  // tamamen batmış cisim + hacim etiketi
  function batikFig(f, o) {
    const s = f.svg(300, 170);
    s.add(f.kapSivi(70, 20, 160, 130, 96, { kind: o.kap || "beher", cls: o.cls || "liq" }), f.cisimSekli(150, 112, 44, 40, o.kind), f.text(150, 160, o.et, { cls: "b" }));
    return s;
  }
  const dFl = ["d * V / 10", "d * V", "d * V / 1000", "2 * d * V / 100", "d * V / 50"];

  // ---------- 9) Dinamometre ve sıvı: temel ilişkiler ----------
  kaldirma({
    id: "fiz10-kaldirma-dinamometre-sivida", unit: "N", decimals: 0,
    scenarios: [
      { // k1 G ve sıvıdaki okumadan kaldırma kuvveti
        vars: { G: { values: [4, 5, 6, 8, 10, 12] }, F: { values: [1, 2, 3, 4, 5, 6, 7] } },
        where: "G > F + 1",
        answer: "G - F",
        distractors: ["G + F", "F", "G", "2 * (G - F)", "G * F"],
        figure: (v, f) => dinPano(f, { havada: v.G + " N", sivida: v.F + " N", kind: "tas" }),
        text: X((w) => w("Bir taş dinamometreye asıldığında dinamometre havada {G} N gösteriyor. Taş dinamometreye asılı hâlde suya tamamen daldırıldığında dinamometre {F} N gösteriyor. Suyun taşa uyguladığı kaldırma kuvveti kaç N'dur?",
          "A stone hung on a spring scale reads {G} N in air. When the stone, still hanging from the scale, is completely immersed in water, the scale reads {F} N. What is the buoyant force the water exerts on the stone, in N?",
          "Ein an einen Kraftmesser gehängter Stein zeigt in Luft {G} N an. Wird der Stein am Kraftmesser vollständig in Wasser getaucht, zeigt dieser {F} N an. Wie groß ist die Auftriebskraft, die das Wasser auf den Stein ausübt, in N?")),
        steps: X((w) => [
          w("Havadaki okuma cismin ağırlığıdır: G = {G} N. Sıvıdaki okuma, ağırlıktan kaldırma kuvvetinin çıkarılmasıyla bulunur: F = G − F_k.",
            "The reading in air is the weight: G = {G} N. The reading in the liquid is the weight minus the buoyant force: F = G − F_b.",
            "Die Anzeige in Luft ist das Gewicht: G = {G} N. Die Anzeige in der Flüssigkeit ist Gewicht minus Auftrieb: F = G − F_A."),
          w("F_k = G − F = {G} − {F} = {=G-F:0} N.", "F_b = G − F = {G} − {F} = {=G-F:0} N.", "F_A = G − F = {G} − {F} = {=G-F:0} N."),
        ]),
      },
      { // k2 ters: yer değiştiren sıvının ağırlığı verilmiş, dinamometre okuması
        vars: { G: { values: [6, 8, 9, 10, 12, 15] }, wv: { values: [1, 2, 3, 4] } },
        where: "G > 2 * wv",
        answer: "G - wv",
        distractors: ["G + wv", "wv", "G", "G - 2 * wv", "2 * G - wv"],
        figure: (v, f) => dinPano(f, { havada: v.G + " N", sivida: "?", kind: "blok", cls: "liq2" }),
        text: X((w) => w("Havada {G} N gelen bir metal blok, dinamometreye asılı hâlde yağa tamamen daldırılınca taşırma kabından {wv} N ağırlığında yağ taşıyor. Blok yağdayken dinamometre kaç N gösterir?",
          "A metal block that weighs {G} N in air is completely immersed in oil while hanging from a spring scale, and {wv} N worth of oil overflows from an overflow can. What does the scale read while the block is in the oil, in N?",
          "Ein Metallblock, der in Luft {G} N wiegt, wird am Kraftmesser vollständig in Öl getaucht; aus einem Überlaufgefäß fließen Öl mit einem Gewicht von {wv} N über. Was zeigt der Kraftmesser an, solange der Block im Öl hängt, in N?")),
        steps: X((w) => [
          w("Archimedes ilkesine göre kaldırma kuvveti, taşan (yer değiştiren) sıvının ağırlığına eşittir: F_k = {wv} N.",
            "By Archimedes' principle the buoyant force equals the weight of the displaced (overflowed) liquid: F_b = {wv} N.",
            "Nach dem Archimedischen Prinzip ist der Auftrieb gleich dem Gewicht der verdrängten (übergelaufenen) Flüssigkeit: F_A = {wv} N."),
          w("Dinamometre okuması = G − F_k = {G} − {wv} = {=G-wv:0} N.", "Scale reading = G − F_b = {G} − {wv} = {=G-wv:0} N.", "Anzeige = G − F_A = {G} − {wv} = {=G-wv:0} N."),
        ]),
      },
      { // k3 hacim ve özkütleden kaldırma kuvveti
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { d: { values: [0.8, 1, 1.2] }, V: { values: [50, 100, 150, 200, 250, 300, 400] } },
        where: "abs(d * V / 10 - round(d * V / 10)) < 0.000001",
        answer: "d * V / 100", decimals: 1,
        distractors: dFl,
        figure: (v, f) => batikFig(f, { kind: "kure", et: "V = " + f.$("V") + " cm³", cls: v.d < 1 ? "liq2" : "liq" }),
        text: X((w) => w("Hacmi {V} cm³ olan bir demir küre, özkütlesi {d} g/cm³ olan bir sıvıya tamamen daldırılıp bırakılıyor ve dibe batıyor. Sıvının küreye uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 m/s²)",
          "An iron sphere of volume {V} cm³ is completely immersed in a liquid of density {d} g/cm³ and released; it sinks to the bottom. What is the buoyant force the liquid exerts on the sphere, in N? (g = 10 m/s²)",
          "Eine Eisenkugel mit {V} cm³ Volumen wird vollständig in eine Flüssigkeit der Dichte {d} g/cm³ getaucht und losgelassen; sie sinkt auf den Boden. Wie groß ist die Auftriebskraft der Flüssigkeit auf die Kugel, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Cisim tamamen battığından yer değiştiren sıvının hacmi cismin hacmine eşittir. Birimler: {d} g/cm³ = {=d*1000:0} kg/m³, {V} cm³ = {=V/1000000:6} m³.",
            "Since the object is completely immersed, the displaced liquid has the object's volume. Units: {d} g/cm³ = {=d*1000:0} kg/m³, {V} cm³ = {=V/1000000:6} m³.",
            "Da der Körper vollständig eintaucht, hat die verdrängte Flüssigkeit sein Volumen. Einheiten: {d} g/cm³ = {=d*1000:0} kg/m³, {V} cm³ = {=V/1000000:6} m³."),
          w("F_k = d · V · g = {=d*1000:0} · {=V/1000000:6} · 10 = {=d*V/100:1} N.", "F_b = d · V · g = {=d*1000:0} · {=V/1000000:6} · 10 = {=d*V/100:1} N.", "F_A = d · V · g = {=d*1000:0} · {=V/1000000:6} · 10 = {=d*V/100:1} N."),
        ]),
      },
      { // k4 ters: kaldırma kuvvetinden hacim
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { d: { values: [0.8, 1.2, 1.5] }, Fk: { values: [0.6, 0.8, 1.2, 1.5, 1.6, 2, 2.4, 3, 3.6, 4, 5] } },
        where: "abs(100 * Fk / d - round(100 * Fk / d)) < 0.000001",
        answer: "100 * Fk / d", unit: "cm³", decimals: 0,
        distractors: ["100 * Fk * d", "Fk / d", "10 * Fk / d", "1000 * Fk / d", "Fk * d"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.kapSivi(70, 20, 160, 130, 96, { kind: "akvaryum", cls: v.d < 1 ? "liq2" : "liq3" }), f.cisimSekli(150, 114, 40, 40, "silindir", { et: "?" }),
            f.kuvvetOku(250, 132, 96, "F_k = " + f.$("Fk") + " N"));
          return s;
        },
        text: X((w) => w("Tamamen batmış hâlde duran bir silindire, özkütlesi {d} g/cm³ olan bir sıvı {Fk} N'luk kaldırma kuvveti uyguluyor. Silindirin hacmi kaç cm³'tür? (g = 10 m/s²)",
          "A liquid of density {d} g/cm³ exerts a buoyant force of {Fk} N on a cylinder that rests completely submerged. What is the volume of the cylinder, in cm³? (g = 10 m/s²)",
          "Eine Flüssigkeit der Dichte {d} g/cm³ übt auf einen vollständig eingetauchten Zylinder eine Auftriebskraft von {Fk} N aus. Wie groß ist das Volumen des Zylinders, in cm³? (g = 10 m/s²)")),
        steps: X((w) => [
          w("F_k = d · V · g bağıntısında V çözülür: V = F_k / (d · g). {d} g/cm³ = {=d*1000:0} kg/m³.",
            "Solve F_b = d · V · g for V: V = F_b / (d · g). {d} g/cm³ = {=d*1000:0} kg/m³.",
            "F_A = d · V · g nach V aufgelöst: V = F_A / (d · g). {d} g/cm³ = {=d*1000:0} kg/m³."),
          w("V = {Fk} / ({=d*1000:0} · 10) = {=Fk/(d*10000):6} m³ = {=100*Fk/d:0} cm³.", "V = {Fk} / ({=d*1000:0} · 10) = {=Fk/(d*10000):6} m³ = {=100*Fk/d:0} cm³.", "V = {Fk} / ({=d*1000:0} · 10) = {=Fk/(d*10000):6} m³ = {=100*Fk/d:0} cm³."),
        ]),
      },
      { // k5 ters: iki okumadan sıvının özkütlesi
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { d: { values: [0.8, 1, 1.2, 1.5] }, V: { values: [100, 150, 200, 250, 300, 400] }, G: { values: [4, 5, 6, 8, 10] }, F: "round((G - d * V / 100) * 10) / 10" },
        where: ["abs(d * V / 10 - round(d * V / 10)) < 0.000001", "F >= 0.5"],
        answer: "100 * (G - F) / V", unit: "g/cm³", decimals: 1,
        distractors: ["100 * (G + F) / V", "100 * G / V", "(G - F) / V", "10 * (G - F) / V", "1000 * (G - F) / V"],
        figure: (v, f) => dinPano(f, { havada: v.G + " N", sivida: v.F + " N", kind: "silindir", cls: "liq3" }),
        text: X((w) => w("Hacmi {V} cm³ olan bir cisim dinamometreye asılınca havada {G} N, bilinmeyen bir sıvıya tamamen daldırılınca {F} N gösteriyor. Sıvının özkütlesi kaç g/cm³'tür? (g = 10 m/s²)",
          "A body of volume {V} cm³ hung from a spring scale reads {G} N in air and {F} N when completely immersed in an unknown liquid. What is the density of the liquid, in g/cm³? (g = 10 m/s²)",
          "Ein Körper mit {V} cm³ Volumen am Kraftmesser zeigt in Luft {G} N und, vollständig in eine unbekannte Flüssigkeit getaucht, {F} N an. Wie groß ist die Dichte der Flüssigkeit, in g/cm³? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Kaldırma kuvveti: F_k = G − F = {G} − {F} = {=G-F:1} N.", "Buoyant force: F_b = G − F = {G} − {F} = {=G-F:1} N.", "Auftrieb: F_A = G − F = {G} − {F} = {=G-F:1} N."),
          w("d = F_k / (V · g) = {=G-F:1} / ({=V/1000000:6} · 10) = {=(G-F)*100000/V:0} kg/m³ = {=100*(G-F)/V:1} g/cm³.",
            "d = F_b / (V · g) = {=G-F:1} / ({=V/1000000:6} · 10) = {=(G-F)*100000/V:0} kg/m³ = {=100*(G-F)/V:1} g/cm³.",
            "d = F_A / (V · g) = {=G-F:1} / ({=V/1000000:6} · 10) = {=(G-F)*100000/V:0} kg/m³ = {=100*(G-F)/V:1} g/cm³."),
        ]),
      },
    ],
  });

  // yüzen cisim: p = batan oran (0–1); o = {kind, cls, et (cisim yazısı), alt (alt yazı), dim (batan derinlik etiketi)}
  function yuzFig(f, p, o) {
    const s = f.svg(300, 170), top = 60, bh = 44, cy = top + p * bh - bh / 2;
    s.add(f.kapSivi(40, 20, 180, 120, 80, { kind: "beher", cls: o.cls || "liq" }), f.cisimSekli(130, cy, 76, bh, o.kind, { et: o.et }));
    if (o.dim) s.add(f.dimV(238, top, top + p * bh, o.dim, false));
    if (o.alt) s.add(f.text(130, 158, o.alt, { cls: "b" }));
    return s;
  }
  // ---------- 10) Yüzen cisim: batan hacim, oran, derinlik ----------
  kaldirma({
    id: "fiz10-kaldirma-yuzen-batan-hacim", unit: "cm³", decimals: 0,
    scenarios: [
      { // k1 kütleden batan hacim
        vars: { m: { values: [60, 120, 180, 240, 300] }, d: { values: [0.8, 1.2, 1.5] } },
        where: "abs(m / d - round(m / d)) < 0.000001",
        answer: "m / d",
        distractors: ["m * d", "m", "m / (d * d)", "10 * m / d", "m / (10 * d)"],
        figure: (v, f) => yuzFig(f, 0.55, { kind: "tahta", cls: v.d < 1 ? "liq2" : "liq", alt: "m = " + f.$("m") + " g" }),
        text: X((w) => w("Kütlesi {m} g olan bir tahta blok, özkütlesi {d} g/cm³ olan bir sıvıda yüzüyor. Bloğun sıvı içinde kalan (batan) kısmının hacmi kaç cm³'tür?",
          "A wooden block of mass {m} g floats in a liquid of density {d} g/cm³. What is the volume of the part of the block that is below the liquid surface, in cm³?",
          "Ein Holzblock der Masse {m} g schwimmt in einer Flüssigkeit der Dichte {d} g/cm³. Wie groß ist das Volumen des eingetauchten Teils des Blocks in cm³?")),
        steps: X((w) => [
          w("Yüzen cisimde kaldırma kuvveti ağırlığa eşittir: d_sıvı · V_batan · g = m · g.",
            "For a floating object the buoyant force equals the weight: d_liquid · V_sub · g = m · g.",
            "Bei einem schwimmenden Körper ist der Auftrieb gleich dem Gewicht: d_Flüssigkeit · V_eingetaucht · g = m · g."),
          w("V_batan = m / d = {m} / {d} = {=m/d:0} cm³.", "V_sub = m / d = {m} / {d} = {=m/d:0} cm³.", "V_eingetaucht = m / d = {m} / {d} = {=m/d:0} cm³."),
        ]),
      },
      { // k2 özkütlelerden batan yüzde
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { dc: { values: [0.4, 0.5, 0.6, 0.75, 0.8] }, ds: { values: [0.8, 1, 1.2, 1.5] } },
        where: ["dc < ds", "abs(100 * dc / ds - round(100 * dc / ds)) < 0.000001", "abs(100 * dc / ds - 50) > 0.001"],
        answer: "100 * dc / ds", unit: "%", decimals: 0,
        distractors: ["100 * ds / dc", "100 - 100 * dc / ds", "10 * dc / ds", "100 * dc * ds", "dc / ds"],
        figure: (v, f) => yuzFig(f, v.dc / v.ds, { kind: "blok", cls: v.ds < 1 ? "liq2" : "liq", et: "d = " + f.$("dc"), alt: FC(f, "sıvı: d = ", "liquid: d = ", "Flüssigkeit: d = ") + f.$("ds") }),
        text: X((w) => w("Özkütlesi {dc} g/cm³ olan homojen bir cisim, özkütlesi {ds} g/cm³ olan bir sıvıda yüzüyor. Cismin hacminin yüzde kaçı sıvının içindedir?",
          "A homogeneous object of density {dc} g/cm³ floats in a liquid of density {ds} g/cm³. What percentage of the object's volume is below the liquid surface?",
          "Ein homogener Körper der Dichte {dc} g/cm³ schwimmt in einer Flüssigkeit der Dichte {ds} g/cm³. Wie viel Prozent seines Volumens befinden sich unter der Flüssigkeitsoberfläche?")),
        steps: X((w) => [
          w("Yüzme koşulu: d_cisim · V · g = d_sıvı · V_batan · g → V_batan / V = d_cisim / d_sıvı.",
            "Floating condition: d_object · V · g = d_liquid · V_sub · g → V_sub / V = d_object / d_liquid.",
            "Schwimmbedingung: d_Körper · V · g = d_Flüssigkeit · V_eingetaucht · g → V_eingetaucht / V = d_Körper / d_Flüssigkeit."),
          w("Oran = {dc} / {ds} = {=dc/ds:2} → %{=100*dc/ds:0}.", "Ratio = {dc} / {ds} = {=dc/ds:2} → {=100*dc/ds:0} %.", "Verhältnis = {dc} / {ds} = {=dc/ds:2} → {=100*dc/ds:0} %."),
        ]),
      },
      { // k3 prizma: batan derinlik
        vars: { h: { values: [10, 15, 20, 25, 30, 40] }, dc: { values: [0.4, 0.6, 0.75, 0.8] }, ds: { values: [0.8, 1, 1.2, 1.5] } },
        where: ["dc < ds", "abs(h * dc / ds * 10 - round(h * dc / ds * 10)) < 0.000001", "abs(100 * dc / ds - 50) > 0.001"],
        answer: "h * dc / ds", unit: "cm", decimals: 1,
        distractors: ["h * ds / dc", "h - h * dc / ds", "h * dc", "h * dc * ds", "h / 2"],
        figure: (v, f) => yuzFig(f, v.dc / v.ds, { kind: "tahta", cls: v.ds < 1 ? "liq2" : "liq", dim: "?", alt: "h = " + f.$("h") + " cm" }),
        text: X((w) => w("Yüksekliği {h} cm olan, düzgün kesitli (prizma biçimli) ve özkütlesi {dc} g/cm³ olan bir blok, özkütlesi {ds} g/cm³ olan bir sıvıda dik biçimde yüzüyor. Bloğun sıvı içindeki yüksekliği kaç cm'dir?",
          "A uniform prism-shaped block of height {h} cm and density {dc} g/cm³ floats upright in a liquid of density {ds} g/cm³. What is the height of the block below the liquid surface, in cm?",
          "Ein gleichmäßiger prismenförmiger Block der Höhe {h} cm und der Dichte {dc} g/cm³ schwimmt aufrecht in einer Flüssigkeit der Dichte {ds} g/cm³. Wie groß ist die Höhe des Blocks unterhalb der Flüssigkeitsoberfläche, in cm?")),
        steps: X((w) => [
          w("Kesit alanı A olsun. Ağırlık = kaldırma: d_cisim · A · h = d_sıvı · A · x. A sadeleşir, x = h · d_cisim / d_sıvı.",
            "Let the cross-section be A. Weight = buoyancy: d_object · A · h = d_liquid · A · x. A cancels, x = h · d_object / d_liquid.",
            "Der Querschnitt sei A. Gewicht = Auftrieb: d_Körper · A · h = d_Flüssigkeit · A · x. A kürzt sich, x = h · d_Körper / d_Flüssigkeit."),
          w("x = {h} · {dc} / {ds} = {=h*dc/ds:1} cm.", "x = {h} · {dc} / {ds} = {=h*dc/ds:1} cm.", "x = {h} · {dc} / {ds} = {=h*dc/ds:1} cm."),
        ]),
      },
      { // k4 sal/tekne: yük eklenince ek batma
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { mm: { values: [100, 200, 300, 400, 500, 600] }, A: { values: [2, 4, 5, 10] } },
        answer: "mm / (10 * A)", unit: "cm", decimals: 1,
        distractors: ["mm / A", "mm / (100 * A)", "mm / (1000 * A)", "mm / (5 * A)", "mm * A / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.su(5, 335, 80), f.gemiSekli(50, 54, 190, 36, { yuk: 2 }), f.dashed(20, 80, 290, 80), f.dimV(270, 80, 94, "", false), f.text(280, 98, "Δh = ?", { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Tabanı {A} m² olan, yan yüzleri dik bir yüzer iskele su üzerinde duruyor. İskeleye {mm} kg kütleli yük konulunca iskele denge konumunda ne kadar daha batar? (d<sub>su</sub> = 1000 kg/m³, g = 10 m/s²; sonucu cm cinsinden bulunuz.)",
          "A floating dock with vertical sides and a bottom area of {A} m² rests on water. When a load of mass {mm} kg is placed on it, how much deeper does the dock sink at equilibrium? (d<sub>water</sub> = 1000 kg/m³, g = 10 m/s²; give the result in cm.)",
          "Ein schwimmender Steg mit senkrechten Seitenwänden und {A} m² Grundfläche liegt auf dem Wasser. Legt man eine Last der Masse {mm} kg darauf, wie viel tiefer taucht der Steg im Gleichgewicht ein? (d<sub>Wasser</sub> = 1000 kg/m³, g = 10 m/s²; Ergebnis in cm.)")),
        steps: X((w) => [
          w("Ek yük, ek kaldırma kuvveti gerektirir: ΔF_k = m·g = {mm} · 10 = {=mm*10:0} N. Ek batan hacim ΔV = A · Δh olur.",
            "The extra load needs an extra buoyant force: ΔF_b = m·g = {mm} · 10 = {=mm*10:0} N. The extra submerged volume is ΔV = A · Δh.",
            "Die Zusatzlast braucht zusätzlichen Auftrieb: ΔF_A = m·g = {mm} · 10 = {=mm*10:0} N. Das zusätzliche Tauchvolumen ist ΔV = A · Δh."),
          w("1000 · 10 · {A} · Δh = {=mm*10:0} → Δh = {=mm/(1000*A):4} m = {=mm/(10*A):1} cm.",
            "1000 · 10 · {A} · Δh = {=mm*10:0} → Δh = {=mm/(1000*A):4} m = {=mm/(10*A):1} cm.",
            "1000 · 10 · {A} · Δh = {=mm*10:0} → Δh = {=mm/(1000*A):4} m = {=mm/(10*A):1} cm."),
        ]),
      },
      { // k5 ters: batan orandan cismin özkütlesi
        celdiriciIsaret: true, // #6: yuvarlama artığı "0" çeldiricisi alınmaz
        vars: { p: { values: [40, 60, 75, 80] }, ds: { values: [0.8, 1.2, 1.5] } },
        where: "abs(ds * p / 10 - round(ds * p / 10)) < 0.000001",
        answer: "ds * p / 100", unit: "g/cm³", decimals: 1,
        distractors: ["ds * (100 - p) / 100", "ds * p", "ds / p", "100 * ds / p", "ds * p / 10"],
        figure: (v, f) => yuzFig(f, v.p / 100, { kind: "kutuk", cls: v.ds < 1 ? "liq2" : "liq", alt: "%" + f.$("p") }),
        text: X((w) => w("Homojen bir tahta kütük, özkütlesi {ds} g/cm³ olan bir sıvıda hacmi yüzde {p} oranında sıvı içinde kalacak biçimde yüzüyor. Kütüğün özkütlesi kaç g/cm³'tür?",
          "A homogeneous log floats in a liquid of density {ds} g/cm³ with {p} % of its volume below the surface. What is the density of the log, in g/cm³?",
          "Ein homogener Holzstamm schwimmt in einer Flüssigkeit der Dichte {ds} g/cm³ so, dass {p} % seines Volumens eingetaucht sind. Wie groß ist die Dichte des Stammes in g/cm³?")),
        steps: X((w) => [
          w("Yüzme koşulundan d_cisim · V = d_sıvı · V_batan, yani d_cisim = d_sıvı · (V_batan / V).",
            "From the floating condition d_object · V = d_liquid · V_sub, so d_object = d_liquid · (V_sub / V).",
            "Aus der Schwimmbedingung d_Körper · V = d_Flüssigkeit · V_eingetaucht folgt d_Körper = d_Flüssigkeit · (V_eingetaucht / V)."),
          w("d_cisim = {ds} · {=p/100:2} = {=ds*p/100:2} g/cm³.", "d_object = {ds} · {=p/100:2} = {=ds*p/100:2} g/cm³.", "d_Körper = {ds} · {=p/100:2} = {=ds*p/100:2} g/cm³."),
        ]),
      },
    ],
  });

  // =============== AİLE: hareket-iki-evre (10 | hareket, zor) ===============
  const A_HAR = "hareket-iki-evre";
  const hareket = (t) => add("hareket", 10, { aile: A_HAR, level: 3, ...t });
  // yol çizimi: iki araç aynı doğrultuda; o = {xA, xB (araç sol uçları), lA, lB (etiketler), dim: [x1, x2, etiket], ek: [...parça]}
  function yolFig(f, o) {
    const s = f.svg(340, 124);
    s.add(f.zemin("plain", 10, 330, 78), f.car(o.xA, 78, 46, o.lA), f.car(o.xB, 78, 46, o.lB));
    if (o.dim) s.add(f.dimH(o.dim[0], o.dim[1], 100, o.dim[2], true));
    for (const p of o.ek || []) s.add(p);
    return s;
  }
  // ---------- 11) İki araç: yakalama ve karşılaşma ----------
  hareket({
    id: "fiz10-hareket-iki-arac-yakalama", unit: "s", decimals: 0,
    scenarios: [
      { // k1 aynı yönde, arkadaki yakalıyor
        vars: { v1: { values: [10, 15, 20, 25] }, v2: { values: [25, 30, 35, 40] }, d: { values: [60, 100, 150, 200, 300, 400] } },
        where: "v2 > v1 and abs(d / (v2 - v1) - round(d / (v2 - v1))) < 0.000001",
        answer: "d / (v2 - v1)",
        distractors: ["d / (v1 + v2)", "d / v2", "d / v1", "d * (v2 - v1)", "d / (2 * (v2 - v1))"],
        figure: (v, f) => yolFig(f, { xA: 190, xB: 40, lA: "A: " + v.v1 + " m/s", lB: "B: " + v.v2 + " m/s", dim: [86, 190, "d = " + v.d + " m"],
          ek: [f.arrow(120, 24, 150, 24, "acc"), f.arrow(260, 24, 290, 24, "acc")] }),
        text: X((w) => w("Aynı yönde, doğrusal bir yolda giden A aracı {v1} m/s, arkasındaki B aracı ise {v2} m/s sabit hızla ilerliyor. Başlangıçta araçlar arasındaki uzaklık {d} m olduğuna göre B aracı kaç saniye sonra A'ya yetişir?",
          "Car A moves along a straight road at a constant {v1} m/s and car B, behind it, at a constant {v2} m/s in the same direction. The initial distance between them is {d} m. After how many seconds does B catch up with A?",
          "Auto A fährt auf einer geraden Straße mit konstant {v1} m/s, Auto B dahinter mit konstant {v2} m/s in dieselbe Richtung. Der Anfangsabstand beträgt {d} m. Nach wie vielen Sekunden holt B A ein?")),
        steps: X((w) => [
          w("B'nin A'ya göre bağıl hızı: {v2} − {v1} = {=v2-v1:0} m/s. Aradaki {d} m bu hızla kapanır.",
            "The velocity of B relative to A is {v2} − {v1} = {=v2-v1:0} m/s. The gap of {d} m closes at this rate.",
            "Die Geschwindigkeit von B relativ zu A beträgt {v2} − {v1} = {=v2-v1:0} m/s. Der Abstand von {d} m schließt sich damit."),
          w("t = {d} / {=v2-v1:0} = {=d/(v2-v1):0} s.", "t = {d} / {=v2-v1:0} = {=d/(v2-v1):0} s.", "t = {d} / {=v2-v1:0} = {=d/(v2-v1):0} s."),
        ]),
      },
      { // k2 gecikmeli kalkış
        vars: { v1: { values: [10, 15, 20, 25] }, v2: { values: [20, 25, 30, 35, 40] }, t0: { values: [2, 3, 4, 5, 6, 8, 10] } },
        where: ["v2 > v1", "abs(v1 * t0 / (v2 - v1) - round(v1 * t0 / (v2 - v1))) < 0.000001", "abs(v1 * t0 / (v2 - v1) - t0) > 0.001"],
        answer: "v1 * t0 / (v2 - v1)",
        distractors: ["v2 * t0 / (v2 - v1)", "t0", "v1 * t0 / (v1 + v2)", "v1 * t0 / v2", "(v2 - v1) * t0"],
        figure: (v, f) => yolFig(f, { xA: 190, xB: 40, lA: "A: " + v.v1 + " m/s", lB: FC(f, "Polis: ", "Police: ", "Polizei: ") + v.v2 + " m/s", dim: [63, 213, "v₁ · t₀"] }),
        text: X((w) => w("Düz bir yolda {v1} m/s sabit hızla giden bir otomobil, duran bir polis aracının yanından geçiyor. Otomobil geçtikten {t0} s sonra polis aracı aynı yöne {v2} m/s sabit hızla harekete geçiyor. Polis aracı, hareketinden kaç saniye sonra otomobile yetişir?",
          "A car travelling at a constant {v1} m/s on a straight road passes a parked police car. {t0} s after the car has passed, the police car sets off in the same direction at a constant {v2} m/s. How many seconds after it starts does the police car catch the car?",
          "Ein Auto fährt mit konstant {v1} m/s auf einer geraden Straße an einem parkenden Polizeiwagen vorbei. {t0} s nach dem Vorbeifahren fährt der Polizeiwagen in dieselbe Richtung mit konstant {v2} m/s los. Wie viele Sekunden nach dem Start holt er das Auto ein?")),
        steps: X((w) => [
          w("Polis kalkarken otomobil {v1} · {t0} = {=v1*t0:0} m öndedir.", "When the police car starts, the car is {v1} · {t0} = {=v1*t0:0} m ahead.", "Beim Start des Polizeiwagens ist das Auto {v1} · {t0} = {=v1*t0:0} m voraus."),
          w("Aradaki mesafe {v2} − {v1} = {=v2-v1:0} m/s bağıl hızla kapanır: t = {=v1*t0:0} / {=v2-v1:0} = {=v1*t0/(v2-v1):0} s.",
            "The gap closes at the relative speed {v2} − {v1} = {=v2-v1:0} m/s: t = {=v1*t0:0} / {=v2-v1:0} = {=v1*t0/(v2-v1):0} s.",
            "Der Abstand schließt sich mit der Relativgeschwindigkeit {v2} − {v1} = {=v2-v1:0} m/s: t = {=v1*t0:0} / {=v2-v1:0} = {=v1*t0/(v2-v1):0} s."),
        ]),
      },
      { // k3 karşılıklı: karşılaşma noktası
        vars: { v1: { values: [10, 15, 20, 25] }, v2: { values: [10, 15, 20, 25, 30] }, d: { values: [100, 150, 200, 300, 400, 500, 600] } },
        where: ["v1 != v2", "abs(v1 * d / (v1 + v2) - round(v1 * d / (v1 + v2))) < 0.000001"],
        answer: "v1 * d / (v1 + v2)", unit: "m",
        distractors: ["v2 * d / (v1 + v2)", "d / 2", "v1 * d / v2", "2 * v1 * d / (v1 + v2)", "d - v1"],
        figure: (v, f) => {
          const xm = 63 + (v.v1 / (v.v1 + v.v2)) * 224;
          return yolFig(f, { xA: 40, xB: 254, lA: "A: " + v.v1 + " m/s", lB: "B: " + v.v2 + " m/s", dim: [63, 277, "d = " + v.d + " m"],
            ek: [f.dashed(xm, 30, xm, 78), f.dimH(63, xm, 22, "x = ?", false, true)] });
        },
        text: X((w) => w("Aralarında {d} m bulunan A ve B noktalarından aynı anda, birbirine doğru sabit hızlarla iki araç hareket ediyor: A'dan çıkan {v1} m/s, B'den çıkan {v2} m/s hızla gidiyor. Araçlar, A noktasından kaç m uzakta karşılaşır?",
          "Two cars start at the same moment from points A and B, {d} m apart, and drive toward each other at constant speeds: the one from A at {v1} m/s, the one from B at {v2} m/s. How far from point A do they meet, in m?",
          "Zwei Autos starten gleichzeitig an den {d} m voneinander entfernten Punkten A und B und fahren mit konstanter Geschwindigkeit aufeinander zu: das von A mit {v1} m/s, das von B mit {v2} m/s. In welchem Abstand von A begegnen sie sich, in m?")),
        steps: X((w) => [
          w("Birbirine doğru gelirken aradaki mesafe {v1} + {v2} = {=v1+v2:0} m/s hızla kapanır: karşılaşma süresi t = {d} / {=v1+v2:0} = {=d/(v1+v2):2} s.",
            "Moving toward each other the gap closes at {v1} + {v2} = {=v1+v2:0} m/s: time to meet t = {d} / {=v1+v2:0} = {=d/(v1+v2):2} s.",
            "Aufeinander zu schließt sich der Abstand mit {v1} + {v2} = {=v1+v2:0} m/s: Begegnungszeit t = {d} / {=v1+v2:0} = {=d/(v1+v2):2} s."),
          w("A'dan çıkan araç bu sürede x = {v1} · {=d/(v1+v2):2} = {=v1*d/(v1+v2):0} m yol alır.",
            "In this time the car from A covers x = {v1} · {=d/(v1+v2):2} = {=v1*d/(v1+v2):0} m.",
            "In dieser Zeit legt das Auto von A x = {v1} · {=d/(v1+v2):2} = {=v1*d/(v1+v2):0} m zurück."),
        ]),
      },
      { // k4 ters: yetişme süresi verilmiş, B'nin hızı
        vars: { v1: { values: [10, 15, 20, 25] }, t: { values: [5, 10, 20, 25] }, d: { values: [50, 100, 150, 200, 250, 400] } },
        where: "abs(d / t - round(d / t)) < 0.000001",
        answer: "v1 + d / t", unit: "m/s",
        distractors: ["v1 + d * t", "d / t", "v1 + d / (2 * t)", "v1 * d / t", "v1 + 2 * d / t"],
        figure: (v, f) => yolFig(f, { xA: 190, xB: 40, lA: "A: " + v.v1 + " m/s", lB: "B: ?", dim: [86, 190, "d = " + v.d + " m"],
          ek: [f.text(170, 24, FC(f, "yetişme: t = ", "catch-up: t = ", "Einholen: t = ") + v.t + " s", { cls: "b" })] }),
        text: X((w) => w("Sabit {v1} m/s hızla giden A aracının {d} m gerisindeki B aracı, sabit hızla giderek A'ya {t} s sonra yetişiyor. B aracının hızı kaç m/s'dir?",
          "Car B, {d} m behind car A which moves at a constant {v1} m/s, travels at a constant speed and catches up with A after {t} s. What is the speed of car B, in m/s?",
          "Auto B, {d} m hinter Auto A, das mit konstant {v1} m/s fährt, holt A mit konstanter Geschwindigkeit nach {t} s ein. Wie groß ist die Geschwindigkeit von B in m/s?")),
        steps: X((w) => [
          w("B, {t} s'de A'nın {d} m'lik farkını kapatır; bağıl hız = {d} / {t} = {=d/t:0} m/s.", "B closes the {d} m gap in {t} s, so the relative speed = {d} / {t} = {=d/t:0} m/s.", "B schließt den Abstand von {d} m in {t} s; Relativgeschwindigkeit = {d} / {t} = {=d/t:0} m/s."),
          w("v_B = v_A + bağıl hız = {v1} + {=d/t:0} = {=v1+d/t:0} m/s.", "v_B = v_A + relative speed = {v1} + {=d/t:0} = {=v1+d/t:0} m/s.", "v_B = v_A + Relativgeschwindigkeit = {v1} + {=d/t:0} = {=v1+d/t:0} m/s."),
        ]),
      },
      { // k5 durgun kalkışlı ivmeli araç sabit hızlıyı yakalıyor
        vars: { v: { values: [10, 15, 20, 25, 30] }, a: { values: [2, 4, 5] } },
        where: "abs(2 * v * v / a - round(2 * v * v / a)) < 0.000001",
        answer: "2 * v * v / a", unit: "m", decimals: 0,
        distractors: ["v * v / a", "v * v / (2 * a)", "2 * v / a", "4 * v * v / a", "v * v * a / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.zemin("plain", 10, 330, 54), f.car(84, 54, 46, FC(f, "Kamyon: ", "Truck: ", "Lkw: ") + v.v + " m/s"), f.arrow(136, 36, 172, 36, "acc"),
            f.zemin("plain", 10, 330, 110), f.car(84, 110, 46, FC(f, "Motosiklet ", "Motorbike ", "Motorrad ") + "a = " + v.a), f.dashed(40, 20, 40, 112),
            f.dashed(290, 20, 290, 112), f.dimH(40, 290, 134, "x = ?", true));
          return s;
        },
        text: X((w) => w("Sabit {v} m/s hızla giden bir kamyon, durmakta olan bir motosikletin yanından geçtiği anda motosiklet kamyonla aynı yönde, {a} m/s² sabit ivmeyle harekete başlıyor. Motosiklet kamyona yetiştiğinde, kalkış noktasından kaç m uzaktadır?",
          "At the instant a truck moving at a constant {v} m/s passes a motorbike standing at rest, the motorbike starts to move in the same direction with a constant acceleration of {a} m/s². How far from the starting point is the motorbike when it catches up with the truck, in m?",
          "In dem Moment, in dem ein Lkw mit konstant {v} m/s an einem stehenden Motorrad vorbeifährt, fährt das Motorrad in dieselbe Richtung mit der konstanten Beschleunigung {a} m/s² los. Wie weit vom Startpunkt entfernt ist das Motorrad, wenn es den Lkw einholt, in m?")),
        steps: X((w) => [
          w("Yetişince iki araç da aynı yolu almıştır: kamyon x = {v}·t, motosiklet x = ½·{a}·t². Eşitlenirse t = 2·{v}/{a} = {=2*v/a:1} s.",
            "At the catch-up both have covered the same distance: truck x = {v}·t, motorbike x = ½·{a}·t². Setting them equal gives t = 2·{v}/{a} = {=2*v/a:1} s.",
            "Beim Einholen haben beide dieselbe Strecke zurückgelegt: Lkw x = {v}·t, Motorrad x = ½·{a}·t². Gleichsetzen ergibt t = 2·{v}/{a} = {=2*v/a:1} s."),
          w("x = {v} · {=2*v/a:1} = {=2*v*v/a:0} m.", "x = {v} · {=2*v/a:1} = {=2*v*v/a:0} m.", "x = {v} · {=2*v/a:1} = {=2*v*v/a:0} m."),
        ]),
      },
    ],
  });

  // v–t grafiği: pts = [[t, v], …]; o = {tx: [t…], ty: [v…], fy (v etiket işlevi)}
  function vtFig(f, pts, o) {
    const s = f.svg(340, 190), vs = pts.map((p) => p[1]), tm = pts[pts.length - 1][0];
    const hi = Math.max(...vs), lo = Math.min(0, ...vs);
    s.add(f.graph({ x: 58, y: 26, w: 230, h: 140, xmax: tm * 1.1, ymin: lo < 0 ? lo * 1.35 : 0, ymax: hi * 1.25, xticks: o.tx, yticks: o.ty,
      fx: (x) => f.n(x), fy: o.fy || ((y) => f.n(y)), xLabel: "t (s)", yLabel: "v (m/s)", pts }));
    // evre etiketleri: o.et = [[t, v, yazı], …] (veri koordinatında; grafiğin içine halo'lu)
    const ymaxP = hi * 1.25, yminP = lo < 0 ? lo * 1.35 : 0;
    for (const [t, v, yz] of o.et || []) s.add(f.text(58 + (t / (tm * 1.1)) * 230, 26 + 140 - ((v - yminP) / (ymaxP - yminP)) * 140, yz, { cls: "mut", halo: true }));
    return s;
  }
  // ---------- 12) v–t grafiği: iki evreli hareket ----------
  hareket({
    id: "fiz10-hareket-vt-grafik-iki-evre", unit: "m", decimals: 0,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    scenarios: [
      { // k1 hızlanma + sabit hız: toplam yer değiştirme
        vars: { v: { values: [4, 6, 8, 10, 12, 16, 20] }, t1: { values: [2, 4, 5, 10] }, t2: { values: [3, 5, 6, 8, 10] } },
        where: "abs(v * t1 / 2 - round(v * t1 / 2)) < 0.000001",
        answer: "v * t1 / 2 + v * t2",
        distractors: ["v * (t1 + t2)", "v * t1 / 2", "v * t2", "v * (t1 + t2) / 2", "v * t1 + v * t2 / 2"],
        figure: (v, f) => vtFig(f, [[0, 0], [v.t1, v.v], [v.t1 + v.t2, v.v]], { tx: [v.t1, v.t1 + v.t2], ty: [v.v], et: [[v.t1 / 2, v.v * 0.3, FC(f, "hızlanma", "speeding up", "Beschleunigen")], [v.t1 + v.t2 / 2, v.v * 1.12, FC(f, "sabit hız", "constant speed", "konstant")]] }),
        text: X((w) => w("Duran bir otomobil doğrusal yolda {t1} s boyunca düzgün hızlanarak {v} m/s hıza ulaşıyor, ardından bu hızla {t2} s daha sabit hızlı gidiyor. Hız–zaman grafiği şekildeki gibi olan otomobil toplam kaç m yer değiştirmiştir?",
          "A car at rest accelerates uniformly along a straight road for {t1} s up to {v} m/s and then continues at this constant speed for another {t2} s. Its velocity–time graph is shown. What is the car's total displacement, in m?",
          "Ein ruhendes Auto beschleunigt auf einer geraden Straße {t1} s lang gleichmäßig auf {v} m/s und fährt dann weitere {t2} s mit dieser konstanten Geschwindigkeit. Sein Geschwindigkeit-Zeit-Diagramm ist gezeigt. Wie groß ist die gesamte Verschiebung des Autos in m?")),
        steps: X((w) => [
          w("v–t grafiğinin altında kalan alan yer değiştirmeyi verir. İlk evre üçgendir: ½ · {t1} · {v} = {=v*t1/2:0} m.",
            "The area under the v–t graph gives the displacement. The first phase is a triangle: ½ · {t1} · {v} = {=v*t1/2:0} m.",
            "Die Fläche unter dem v-t-Diagramm ergibt die Verschiebung. Die erste Phase ist ein Dreieck: ½ · {t1} · {v} = {=v*t1/2:0} m."),
          w("İkinci evre dikdörtgendir: {v} · {t2} = {=v*t2:0} m. Toplam = {=v*t1/2:0} + {=v*t2:0} = {=v*t1/2+v*t2:0} m.",
            "The second phase is a rectangle: {v} · {t2} = {=v*t2:0} m. Total = {=v*t1/2:0} + {=v*t2:0} = {=v*t1/2+v*t2:0} m.",
            "Die zweite Phase ist ein Rechteck: {v} · {t2} = {=v*t2:0} m. Gesamt = {=v*t1/2:0} + {=v*t2:0} = {=v*t1/2+v*t2:0} m."),
        ]),
      },
      { // k2 sabit hız + yavaşlayıp durma: ortalama sürat
        vars: { v: { values: [10, 12, 16, 20, 24, 30] }, t1: { values: [2, 4, 5, 6, 10] }, t2: { values: [2, 4, 6, 8, 10] } },
        where: ["abs(v * (t1 + t2 / 2) * 10 / (t1 + t2) - round(v * (t1 + t2 / 2) * 10 / (t1 + t2))) < 0.000001", "abs(v * (t1 + t2 / 2) / (t1 + t2) - v / 2) > 0.001"],
        answer: "v * (t1 + t2 / 2) / (t1 + t2)", unit: "m/s", decimals: 1,
        distractors: ["v", "v / 2", "v * (t1 + t2 / 2)", "v * t1 / (t1 + t2)", "v * (t1 + t2) / (2 * t1 + t2)"],
        figure: (v, f) => vtFig(f, [[0, v.v], [v.t1, v.v], [v.t1 + v.t2, 0]], { tx: [v.t1, v.t1 + v.t2], ty: [v.v], et: [[v.t1 / 2, v.v * 1.12, FC(f, "sabit hız", "constant speed", "konstant")], [v.t1 + v.t2 * 0.8, v.v * 0.62, FC(f, "durma", "stopping", "Bremsen")]] }),
        text: X((w) => w("Bir tren doğrusal rayda {v} m/s sabit hızla {t1} s gidiyor, sonra düzgün yavaşlayarak {t2} s'de duruyor (grafik şekildeki gibi). Trenin bu {=t1+t2:0} s boyunca ortalama sürati kaç m/s'dir?",
          "A train travels on a straight track at a constant {v} m/s for {t1} s, then decelerates uniformly and stops in {t2} s (graph shown). What is the train's average speed over these {=t1+t2:0} s, in m/s?",
          "Ein Zug fährt auf gerader Strecke {t1} s mit konstant {v} m/s, bremst dann gleichmäßig und steht nach {t2} s (Diagramm gezeigt). Wie groß ist die mittlere Bahngeschwindigkeit des Zuges in diesen {=t1+t2:0} s, in m/s?")),
        steps: X((w) => [
          w("Toplam yol, grafiğin altındaki alandır: dikdörtgen {v} · {t1} = {=v*t1:0} m ve üçgen ½ · {t2} · {v} = {=v*t2/2:0} m; toplam {=v*(t1+t2/2):0} m.",
            "The total distance is the area under the graph: rectangle {v} · {t1} = {=v*t1:0} m and triangle ½ · {t2} · {v} = {=v*t2/2:0} m; total {=v*(t1+t2/2):0} m.",
            "Der gesamte Weg ist die Fläche unter dem Graphen: Rechteck {v} · {t1} = {=v*t1:0} m und Dreieck ½ · {t2} · {v} = {=v*t2/2:0} m; gesamt {=v*(t1+t2/2):0} m."),
          w("Ortalama sürat = yol / süre = {=v*(t1+t2/2):0} / {=t1+t2:0} = {=v*(t1+t2/2)/(t1+t2):1} m/s.",
            "Average speed = distance / time = {=v*(t1+t2/2):0} / {=t1+t2:0} = {=v*(t1+t2/2)/(t1+t2):1} m/s.",
            "Mittlere Bahngeschwindigkeit = Weg / Zeit = {=v*(t1+t2/2):0} / {=t1+t2:0} = {=v*(t1+t2/2)/(t1+t2):1} m/s."),
        ]),
      },
      { // k3 sabit hız + hız değişimi: toplam yol (yamuk)
        vars: { v1: { values: [20, 24, 30, 36, 40] }, v2: { values: [4, 6, 8, 10, 12] }, t1: { values: [4, 6, 10] }, t2: { values: [2, 4, 5, 10] } },
        where: "abs((v1 + v2) * t2 / 2 - round((v1 + v2) * t2 / 2)) < 0.000001",
        answer: "v1 * t1 + (v1 + v2) * t2 / 2",
        distractors: ["v1 * (t1 + t2)", "(v1 + v2) * t2 / 2", "v1 * t1 + v2 * t2", "(v1 + v2) * (t1 + t2) / 2", "v1 * t1 + (v1 - v2) * t2 / 2"],
        figure: (v, f) => vtFig(f, [[0, v.v1], [v.t1, v.v1], [v.t1 + v.t2, v.v2]], { tx: [v.t1, v.t1 + v.t2], ty: [v.v2, v.v1] }),
        text: X((w) => w("Bir kamyon doğrusal bir yolda {v1} m/s hızla {t1} s gittikten sonra frene basıp hızını düzgün azaltarak sonraki {t2} s içinde {v2} m/s'ye düşürüyor (grafik şekildeki gibi). Kamyonun bu {=t1+t2:0} s'de aldığı toplam yol kaç m'dir?",
          "A truck drives along a straight road at {v1} m/s for {t1} s, then brakes and lowers its speed uniformly to {v2} m/s during the next {t2} s (graph shown). What is the total distance the truck covers in these {=t1+t2:0} s, in m?",
          "Ein Lkw fährt {t1} s lang mit {v1} m/s auf gerader Straße, bremst dann und verringert seine Geschwindigkeit gleichmäßig innerhalb der nächsten {t2} s auf {v2} m/s (Diagramm gezeigt). Welchen Weg legt der Lkw in diesen {=t1+t2:0} s insgesamt zurück, in m?")),
        steps: X((w) => [
          w("Birinci evre dikdörtgen: {v1} · {t1} = {=v1*t1:0} m.", "First phase, a rectangle: {v1} · {t1} = {=v1*t1:0} m.", "Erste Phase, ein Rechteck: {v1} · {t1} = {=v1*t1:0} m."),
          w("İkinci evre yamuktur (paralel kenarlar {v1} ve {v2}): ({v1} + {v2}) / 2 · {t2} = {=(v1+v2)*t2/2:0} m. Toplam = {=v1*t1:0} + {=(v1+v2)*t2/2:0} = {=v1*t1+(v1+v2)*t2/2:0} m.",
            "The second phase is a trapezoid (parallel sides {v1} and {v2}): ({v1} + {v2}) / 2 · {t2} = {=(v1+v2)*t2/2:0} m. Total = {=v1*t1:0} + {=(v1+v2)*t2/2:0} = {=v1*t1+(v1+v2)*t2/2:0} m.",
            "Die zweite Phase ist ein Trapez (parallele Seiten {v1} und {v2}): ({v1} + {v2}) / 2 · {t2} = {=(v1+v2)*t2/2:0} m. Gesamt = {=v1*t1:0} + {=(v1+v2)*t2/2:0} = {=v1*t1+(v1+v2)*t2/2:0} m."),
        ]),
      },
      { // k4 ters: toplam yer değiştirme verilmiş, tepe hız
        vars: { v: { values: [4, 6, 8, 10, 12] }, t1: { values: [2, 4, 6] }, t2: { values: [3, 5, 10] }, X: "v * (t1 / 2 + t2)" },
        answer: "v", unit: "m/s",
        distractors: ["X / (t1 + t2)", "X / t2", "2 * X / (t1 + t2)", "X / t1", "X / (2 * t1 + t2)"],
        figure: (v, f) => vtFig(f, [[0, 0], [v.t1, v.v], [v.t1 + v.t2, v.v]], { tx: [v.t1, v.t1 + v.t2], ty: [v.v], fy: () => "v" }),
        text: X((w) => w("Durgun hâlden harekete geçen bir bisikletçi {t1} s düzgün hızlanarak bir v hızına ulaşıyor ve sonraki {t2} s boyunca bu v hızıyla sabit gidiyor (grafik şekildeki gibi). Toplam yer değiştirmesi {X} m olduğuna göre v kaç m/s'dir?",
          "A cyclist starting from rest accelerates uniformly for {t1} s up to a speed v and then rides at this constant speed v for the next {t2} s (graph shown). If the total displacement is {X} m, what is v, in m/s?",
          "Ein aus der Ruhe startender Radfahrer beschleunigt {t1} s lang gleichmäßig auf eine Geschwindigkeit v und fährt dann die nächsten {t2} s mit dieser konstanten Geschwindigkeit v (Diagramm gezeigt). Beträgt die gesamte Verschiebung {X} m, wie groß ist v in m/s?")),
        steps: X((w) => [
          w("Yer değiştirme = üçgen + dikdörtgen alanı: X = ½ · {t1} · v + v · {t2} = v · ({=t1/2:1} + {t2}) = {=t1/2+t2:1} · v.",
            "Displacement = triangle + rectangle area: X = ½ · {t1} · v + v · {t2} = v · ({=t1/2:1} + {t2}) = {=t1/2+t2:1} · v.",
            "Verschiebung = Dreieck- + Rechteckfläche: X = ½ · {t1} · v + v · {t2} = v · ({=t1/2:1} + {t2}) = {=t1/2+t2:1} · v."),
          w("{X} = {=t1/2+t2:1} · v → v = {=X/(t1/2+t2):0} m/s.", "{X} = {=t1/2+t2:1} · v → v = {=X/(t1/2+t2):0} m/s.", "{X} = {=t1/2+t2:1} · v → v = {=X/(t1/2+t2):0} m/s."),
        ]),
      },
      { // k5 yön değiştirme: net yer değiştirme
        vars: { v: { values: [10, 12, 16, 20, 24] }, w2: { values: [4, 6, 8, 10] }, t1: { values: [4, 5, 6, 10] }, t2: { values: [2, 3, 4, 5] } },
        where: ["v * t1 > w2 * t2 + 10", "abs(v * t1 / 2 - w2 * t2 / 2 - round(v * t1 / 2 - w2 * t2 / 2)) < 0.000001"],
        answer: "v * t1 / 2 - w2 * t2 / 2",
        distractors: ["v * t1 / 2 + w2 * t2 / 2", "v * t1 / 2", "w2 * t2 / 2", "(v - w2) * (t1 + t2) / 2", "v * t1 - w2 * t2"],
        figure: (v, f) => vtFig(f, [[0, v.v], [v.t1, 0], [v.t1 + v.t2, -v.w2]], { tx: [v.t1, v.t1 + v.t2], ty: [v.v, -v.w2] }),
        text: X((w) => w("Bir araç doğrusal yolda ileri doğru {v} m/s hızla giderken frene basıyor, {t1} s'de durup hemen geri geri hızlanmaya başlıyor ve sonraki {t2} s'de geri yönde {w2} m/s hıza ulaşıyor (grafik şekildeki gibi; ileri yön pozitiftir). Aracın bu {=t1+t2:0} s'deki yer değiştirmesi kaç m'dir?",
          "A vehicle moving forward at {v} m/s on a straight road brakes, stops after {t1} s and immediately starts to speed up in reverse, reaching {w2} m/s backward during the next {t2} s (graph shown; forward is positive). What is the vehicle's displacement during these {=t1+t2:0} s, in m?",
          "Ein Fahrzeug fährt mit {v} m/s vorwärts auf gerader Straße, bremst, steht nach {t1} s und beschleunigt sofort rückwärts; in den nächsten {t2} s erreicht es {w2} m/s rückwärts (Diagramm gezeigt; vorwärts ist positiv). Wie groß ist die Verschiebung des Fahrzeugs in diesen {=t1+t2:0} s, in m?")),
        steps: X((w) => [
          w("Eksenin üstündeki alan ileri yönlü, altındaki alan geri yönlü yer değiştirmedir. İleri: ½ · {t1} · {v} = {=v*t1/2:0} m; geri: ½ · {t2} · {w2} = {=w2*t2/2:0} m.",
            "Area above the axis is forward displacement, area below is backward displacement. Forward: ½ · {t1} · {v} = {=v*t1/2:0} m; backward: ½ · {t2} · {w2} = {=w2*t2/2:0} m.",
            "Die Fläche über der Achse ist Verschiebung nach vorn, die darunter nach hinten. Vorwärts: ½ · {t1} · {v} = {=v*t1/2:0} m; rückwärts: ½ · {t2} · {w2} = {=w2*t2/2:0} m."),
          w("Net yer değiştirme = {=v*t1/2:0} − {=w2*t2/2:0} = {=v*t1/2-w2*t2/2:0} m (alınan yol ise {=v*t1/2+w2*t2/2:0} m olurdu).",
            "Net displacement = {=v*t1/2:0} − {=w2*t2/2:0} = {=v*t1/2-w2*t2/2:0} m (the distance travelled would be {=v*t1/2+w2*t2/2:0} m).",
            "Netto-Verschiebung = {=v*t1/2:0} − {=w2*t2/2:0} = {=v*t1/2-w2*t2/2:0} m (der zurückgelegte Weg wäre {=v*t1/2+w2*t2/2:0} m)."),
        ]),
      },
    ],
  });
})();
