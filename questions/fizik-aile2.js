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
  const tr3 = (a) => a, en3 = (a, b) => b, de3 = (a, b, c) => c;
  // X(w => ...): w(tr, en, de) ile üç dilli metin (ya da dizi) üretir
  const X = (fn) => ({ tr: fn(tr3, "tr"), en: fn(en3, "en"), de: fn(de3, "de") });
  const add = (topic, grade, t) => QB.add({ subject: "fizik", topic, grade, ...t });
  const FC = (f, tr, en, de) => f.t({ tr, en, de });

  // =============== AİLE: bhh-yay-sarkac-temel (12 | bhh, kolay) ===============
  const A_BHH = "bhh-yay-sarkac-temel";
  const bhh = (t) => add("bhh", 12, { aile: A_BHH, level: 1, ...t });
  // yatay yay + kütle (genlik varsa hayalet kütle ve A ölçüsü)
  function yatayFig(f, o) {
    const s = f.svg(340, 122);
    s.add(f.yatayYay({ xW: 24, yZ: 84, xc: o.A ? 200 : 160, bw: 46, bh: 28, tur: o.tur, ad: o.ad, zemin: o.zemin || "plain", xEnd: 322, xO: 160, adO: "x = 0", A: o.A ? 40 : 0, adA: o.adA || "A" }));
    if (o.k) s.add(f.text(92, 48, o.k, { halo: true }));
    return s;
  }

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
        text: X((w) => w("Sürtünmesiz yatay düzlemde yaya bağlı araba, genliği {A} cm ve açısal frekansı {wv} rad/s olan basit harmonik hareket yapıyor. Arabanın ivmesinin büyüklüğü en çok kaç m/s² olur?",
          "A cart attached to a spring on a frictionless horizontal surface performs simple harmonic motion with an amplitude of {A} cm and an angular frequency of {wv} rad/s. What is the largest magnitude of the cart's acceleration, in m/s²?",
          "Ein Wagen an einer Feder führt auf einer reibungsfreien waagerechten Fläche eine harmonische Schwingung mit {A} cm Amplitude und {wv} rad/s Kreisfrequenz aus. Wie groß ist der größte Betrag seiner Beschleunigung in m/s²?")),
        steps: X((w) => [
          w("a<sub>maks</sub> = A·ω², uç noktalarda oluşur. A = {A} cm = {=A/100:2} m.", "a<sub>max</sub> = A·ω² and occurs at the end points. A = {A} cm = {=A/100:2} m.", "a<sub>max</sub> = A·ω² tritt an den Umkehrpunkten auf. A = {A} cm = {=A/100:2} m."),
          w("a<sub>maks</sub> = {=A/100:2} · {wv}² = {=A*wv*wv/100:2} m/s².", "a<sub>max</sub> = {=A/100:2} · {wv}² = {=A*wv*wv/100:2} m/s².", "a<sub>max</sub> = {=A/100:2} · {wv}² = {=A*wv*wv/100:2} m/s²."),
        ]),
      },
    ],
  });
})();
