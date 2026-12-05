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
})();
