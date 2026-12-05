// FİZİK · Basit harmonik hareket — çeşitlendirme şablonları
// Maarif 2026 programında basit harmonik hareket yok (questions/_mufredat.js → 0); eski programda 12. sınıf, AYT.
//   ilk hızla bırakılan yay–kütle: genlik ve en büyük sürat (çok adımlı, zor), konum–zaman grafiğinden
//   en büyük sürat/ivme (şekilli; çeyrek periyot tuzağı), sarkaç yargıları: boy, kütle, asansör (yanılgılı),
//   yay ve sarkaçlardan oluşan üç sistemin periyot sıralaması (yanılgılı), düşey yay ve Ay'da periyot (yazılı, zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.  g = 10 m/s², π = 3.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "bhh", grade: 12, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };

  // ---------- 1) İlk hızla bırakılan yay–kütle: genlik ve en büyük sürat (çok adımlı, zor) ----------
  // ω = √(k/m) ; ½kA² = ½kx² + ½mv0² → A = √(x² + (v0/ω)²) ; v_maks = ω·A.
  add({
    id: "fiz12-bhh-ilk-hiz-genlik-vmaks", level: 3,
    vars: {
      p: { min: 1, max: 15 },
      k: "pick(p, 100, 200, 50, 400, 50, 25, 100, 32, 16, 80, 400, 800, 200, 64, 128)",
      m: "pick(p, 1, 2, 0.5, 4, 2, 1, 4, 2, 1, 5, 1, 2, 0.5, 1, 2)",
      w: "sqrt(k / m)",
      t: { min: 1, max: 12 },
      x: "pick(t, 3, 4, 6, 8, 5, 12, 9, 12, 8, 15, 12, 16)",    // cm
      y: "pick(t, 4, 3, 8, 6, 12, 5, 12, 9, 15, 8, 16, 12)",    // v0/ω, cm
      A: "sqrt(x * x + y * y)",
      v0: "w * y / 100",
      vm: "w * A / 100",
      d1: "w * x / 100",            // ilk hızı hesaba katmamak (genliği x sanmak)
      d2: "v0 + w * x / 100",       // süratleri doğrudan toplamak
      d3: "v0",                     // verilen ilk sürati en büyük sürat sanmak
      d4: "w * w * A / 100",        // en büyük ivmeyi hesaplamak
      d5: "2 * w * A / 100",        // tepeden tepeye uzaklığı genlik almak
    },
    where: ["vm <= 6", ...distinct(["vm", "d1", "d2", "d3", "d4"], 2), "round(100 * d5) != round(100 * vm)"],
    answer: "vm", decimals: 2, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Yay sabiti {k} N/m olan yatay bir yayın ucuna {m} kg kütleli bir cisim bağlanmıştır. Cisim sürtünmesiz yatay düzlemde denge konumundan {x} cm uzaklaştırılıyor ve bu konumda yayın doğrultusunda {v0} m/s sürat verilerek serbest bırakılıyor. Cisim basit harmonik hareket yaptığına göre en büyük sürati kaç m/s olur?",
      "A body of mass {m} kg is attached to the end of a horizontal spring with spring constant {k} N/m. On a frictionless horizontal surface the body is pulled {x} cm from its equilibrium position and released there with a speed of {v0} m/s along the spring. The body performs simple harmonic motion. What is its maximum speed, in m/s?",
      "Ein Körper der Masse {m} kg hängt am Ende einer waagerechten Feder mit der Federkonstante {k} N/m. Auf einer reibungsfreien waagerechten Fläche wird er {x} cm aus der Ruhelage ausgelenkt und dort mit einer Geschwindigkeit von {v0} m/s in Federrichtung losgelassen. Der Körper führt eine harmonische Schwingung aus. Wie groß ist seine maximale Geschwindigkeit in m/s?",
    ),
  });

  // ---------- 2) Konum–zaman grafiğinden en büyük sürat ya da ivme (şekilli) ----------
  // Grafik +A'dan başlar; t1 ilk denge geçişi = T/4. T = 4·t1, ω = 2π/T = 1,5/t1 (π = 3).
  // Çeldiricilerin hangileri çıkacağı r ile değişir: doğru cevabın şıklar arasındaki sırası sabit kalmasın.
  add({
    id: "fiz12-bhh-xt-grafik-vmaks-amaks", level: 2,
    vars: {
      q: { values: [0, 1] },
      A: { values: [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20] },
      t1: { values: [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.75, 1, 1.5] },
      w: "1.5 / t1",
      ans: "if(q, w * w * A / 100, w * A)",
      // aday çeldiriciler: periyodu t1 ya da 2·t1 okumak, 2π'yi unutmak, tepeden tepeye 2A'yı genlik almak, öbür büyüklüğü hesaplamak
      c1: "if(q, 16 * ans, 4 * ans)",
      c2: "if(q, 4 * ans, 2 * ans)",
      c3: "if(q, 2 * ans, A / t1)",
      c4: "if(q, w * A / 100, w * w * A / 100)",
      c5: "if(q, ans / 4, ans / 2)",
      r: { min: 1, max: 5 },
      d1: "pick(r, c2, c1, c1, c1, c1)",
      d2: "pick(r, c3, c3, c2, c2, c2)",
      d3: "pick(r, c4, c4, c4, c3, c3)",
      d4: "pick(r, c5, c5, c5, c5, c4)",
    },
    where: [...distinct(["ans", "d1", "d2", "d3", "d4"], 2), "ans >= 0.2", "abs(round(100 * ans) - 100 * ans) < 0.000001", "abs(round(100 * d1) - 100 * d1) < 0.000001", "abs(round(100 * d2) - 100 * d2) < 0.000001", "abs(round(100 * d3) - 100 * d3) < 0.000001", "abs(round(100 * d4) - 100 * d4) < 0.000001"],
    answer: "ans", decimals: 2,
    unit: "",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Sürtünmesiz yatay düzlemde yaya bağlı bir cisim, denge konumu (x = 0) çevresinde basit harmonik hareket yapıyor. Cismin konumunun zamana göre grafiği şekildeki gibidir. Buna göre cismin {if:q|en büyük ivmesinin büyüklüğü kaç m/s² olur|en büyük sürati kaç cm/s olur}? (π = 3)",
      "A body attached to a spring performs simple harmonic motion on a frictionless horizontal surface about its equilibrium position (x = 0). The graph shows its position against time. What is the {if:q|magnitude of its maximum acceleration, in m/s²|maximum speed of the body, in cm/s}? (π = 3)",
      "Ein an einer Feder befestigter Körper schwingt auf einer reibungsfreien waagerechten Fläche harmonisch um seine Ruhelage (x = 0). Das Diagramm zeigt seinen Ort in Abhängigkeit von der Zeit. Wie groß ist {if:q|der Betrag seiner maximalen Beschleunigung in m/s²|seine maximale Geschwindigkeit in cm/s}? (π = 3)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 200);
      const pts = [];
      for (let i = 0; i <= 80; i++) { const t = (5.2 * v.t1 * i) / 80; pts.push([t, v.A * Math.cos((Math.PI * t) / (2 * v.t1))]); }
      s.add(
        f.graph({
          x: 56, y: 26, w: 230, h: 150, xmax: 5.2 * v.t1, ymin: -1.25 * v.A, ymax: 1.25 * v.A,
          xticks: [], yticks: [v.A, -v.A], pts,
          fy: (y) => f.n(y), xLabel: "t (s)", yLabel: "x (cm)",
        }),
      );
      // t1 ve 3·t1 anlarındaki geçişler: etiketler eğrinin boş tarafında (t1: sol alt, 3·t1: sağ alt)
      const X = (t) => 56 + (t / (5.2 * v.t1)) * 230, Y0 = 26 + 75;
      s.add(
        f.dot(X(v.t1), Y0, 3), f.dot(X(3 * v.t1), Y0, 3),
        f.text(X(v.t1) - 4, Y0 + 13, f.n(v.t1), { cls: "mut", a: "end" }),
        f.text(X(3 * v.t1) + 5, Y0 + 13, f.n(3 * v.t1), { cls: "mut", a: "start" }),
      );
      return s;
    },
    scenarios: [
      {},
      { // 2: hız–zaman grafiği verilmiş; genlik ya da en büyük ivme sorulur
        vars: {
          q: { values: [0, 1] }, V: { values: [6, 9, 12, 15, 18, 24, 30, 36, 45, 60, 90] }, t1: { values: [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.75, 1] },
          w: "1.5 / t1", ans: "if(q, w * V / 100, V / w)",
          c1: "if(q, 4 * ans, ans / 4)", c2: "if(q, 2 * ans, ans / 2)", c3: "if(q, V / 100, V * w)", c4: "if(q, w * w * V / 100, V / (w * w))",
        },
        where: [...distinct(["ans", "c1", "c2", "c3", "c4"], 2), "abs(round(100 * ans) - 100 * ans) < 0.000001", "ans >= 0.5", "if(q, 1, ans <= 25)"],
        answer: "ans", decimals: 2, unit: "",
        distractors: ["c1", "c2", "c3", "c4"],
        text: T(
          "Yaya bağlı bir cisim, sürtünmesiz yatay düzlemde denge konumu çevresinde basit harmonik hareket yapıyor. Cismin hızının zamana göre grafiği şekildeki gibidir (t = 0'da cisim denge konumundan geçiyor). Buna göre cismin {if:q|en büyük ivmesinin büyüklüğü kaç m/s² olur|hareketin genliği kaç cm olur}? (π = 3)",
          "An object attached to a spring performs simple harmonic motion about its equilibrium position on a frictionless horizontal surface. The graph shows its velocity against time (at t = 0 the object passes through equilibrium). What is {if:q|the maximum magnitude of its acceleration, in m/s²|the amplitude of the motion, in cm}? (π = 3)",
          "Ein an einer Feder befestigter Körper schwingt auf einer reibungsfreien waagerechten Fläche harmonisch um seine Ruhelage. Das Diagramm zeigt seine Geschwindigkeit in Abhängigkeit von der Zeit (bei t = 0 geht der Körper durch die Ruhelage). Wie groß ist {if:q|der Betrag seiner maximalen Beschleunigung in m/s²|die Amplitude der Schwingung in cm}? (π = 3)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.salinimGrafik({ x: 56, y: 26, w: 230, h: 150, tur: "x", n: 1.3, yT: [[1, f.n(v.V)], [-1, "−" + f.n(v.V)]], xT: [[0.25, f.n(v.t1), "l"], [0.75, f.n(3 * v.t1), "r"]], yEt: "v (cm/s)", xEt: "t (s)" }));
          return s;
        },
        steps: {
          tr: ["Grafikte hız ilk kez t = {t1} s'de sıfır oluyor: denge konumundan uç noktaya çeyrek periyotta ulaşılır, T / 4 = {t1} s → T = {=4*t1:2} s. Açısal frekans: ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "En büyük sürat grafikteki tepe değerdir: v<sub>maks</sub> = ω·A = {V} cm/s. Buradan A = v<sub>maks</sub> / ω ve a<sub>maks</sub> = ω²·A = ω·v<sub>maks</sub>.", "{if:q|a<sub>maks</sub> = {w:2} · {V} = {=w*V:2} cm/s² = {ans:2} m/s².|A = {V} / {w:2} = {ans:2} cm.}"],
          en: ["On the graph the velocity first becomes zero at t = {t1} s: the turning point is reached a quarter period after equilibrium, T / 4 = {t1} s → T = {=4*t1:2} s. Angular frequency: ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "The maximum speed is the peak value on the graph: v<sub>max</sub> = ω·A = {V} cm/s. Hence A = v<sub>max</sub> / ω and a<sub>max</sub> = ω²·A = ω·v<sub>max</sub>.", "{if:q|a<sub>max</sub> = {w:2} · {V} = {=w*V:2} cm/s² = {ans:2} m/s².|A = {V} / {w:2} = {ans:2} cm.}"],
          de: ["Im Diagramm wird die Geschwindigkeit erstmals bei t = {t1} s null: Der Umkehrpunkt wird eine Viertelperiode nach der Gleichgewichtslage erreicht, T / 4 = {t1} s → T = {=4*t1:2} s. Kreisfrequenz: ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "Die größte Geschwindigkeit ist der Scheitelwert im Diagramm: v<sub>max</sub> = ω·A = {V} cm/s. Daraus A = v<sub>max</sub> / ω und a<sub>max</sub> = ω²·A = ω·v<sub>max</sub>.", "{if:q|a<sub>max</sub> = {w:2} · {V} = {=w*V:2} cm/s² = {ans:2} m/s².|A = {V} / {w:2} = {ans:2} cm.}"],
        },
      },
      { // 3: ivme–zaman grafiği verilmiş; en büyük sürat ya da genlik sorulur
        vars: {
          q: { values: [0, 1] }, a0: { values: [1.5, 2, 3, 4, 6, 8, 12] }, t1: { values: [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.75, 1] },
          w: "1.5 / t1", ans: "if(q, 100 * a0 / (w * w), 100 * a0 / w)",
          c1: "if(q, ans / 16, ans / 4)", c2: "if(q, ans / 4, ans / 2)", c3: "if(q, 100 * a0 / w, 100 * a0)", c4: "if(q, 100 * a0 * 4 / (w * w * 4 * 4), 100 * a0 * w)",
        },
        where: [...distinct(["ans", "c1", "c2", "c3", "c4"], 2), "abs(round(100 * ans) - 100 * ans) < 0.000001", "ans >= 1", "ans <= 40"],
        answer: "ans", decimals: 2, unit: "",
        distractors: ["c1", "c2", "c3", "c4"],
        text: T(
          "Bir ucu duvara bağlı yayın diğer ucundaki araba, sürtünmesiz hava rayında basit harmonik hareket yapıyor. Arabanın ivmesinin zamana göre grafiği şekildeki gibidir (t = 0'da araba uç noktadadır). Buna göre {if:q|hareketin genliği kaç cm olur|arabanın en büyük sürati kaç cm/s olur}? (π = 3)",
          "A cart on a frictionless air track attached to a wall by a spring performs simple harmonic motion. The graph shows its acceleration against time (at t = 0 the cart is at a turning point). What is {if:q|the amplitude of the motion, in cm|the maximum speed of the cart, in cm/s}? (π = 3)",
          "Ein Wagen auf einer reibungsfreien Luftkissenbahn, über eine Feder mit einer Wand verbunden, schwingt harmonisch. Das Diagramm zeigt seine Beschleunigung in Abhängigkeit von der Zeit (bei t = 0 befindet sich der Wagen in einem Umkehrpunkt). Wie groß ist {if:q|die Amplitude der Schwingung in cm|die maximale Geschwindigkeit des Wagens in cm/s}? (π = 3)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 200);
          s.add(f.salinimGrafik({ x: 56, y: 26, w: 230, h: 150, tur: "a", n: 1.3, yT: [[1, f.n(v.a0)], [-1, "−" + f.n(v.a0)]], xT: [[0.25, f.n(v.t1), "r"], [0.75, f.n(3 * v.t1), "l"]], yEt: "a (m/s²)", xEt: "t (s)" }));
          return s;
        },
        steps: {
          tr: ["İvme ilk kez t = {t1} s'de sıfır oluyor: cisim denge konumundan geçiyor, bu uç noktadan çeyrek periyot sonradır. T / 4 = {t1} s → T = {=4*t1:2} s, ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "Grafikteki tepe değeri a<sub>maks</sub> = ω²·A = {a0} m/s² = {=100*a0:2} cm/s². En büyük sürat v<sub>maks</sub> = ω·A = a<sub>maks</sub> / ω.", "{if:q|A = {=100*a0:2} / {w:2}² = {ans:2} cm.|v<sub>maks</sub> = {=100*a0:2} / {w:2} = {ans:2} cm/s.}"],
          en: ["The acceleration first becomes zero at t = {t1} s: the cart passes through equilibrium, a quarter period after the turning point. T / 4 = {t1} s → T = {=4*t1:2} s, ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "The peak value on the graph is a<sub>max</sub> = ω²·A = {a0} m/s² = {=100*a0:2} cm/s². The maximum speed is v<sub>max</sub> = ω·A = a<sub>max</sub> / ω.", "{if:q|A = {=100*a0:2} / {w:2}² = {ans:2} cm.|v<sub>max</sub> = {=100*a0:2} / {w:2} = {ans:2} cm/s.}"],
          de: ["Die Beschleunigung wird erstmals bei t = {t1} s null: Der Wagen geht durch die Gleichgewichtslage, eine Viertelperiode nach dem Umkehrpunkt. T / 4 = {t1} s → T = {=4*t1:2} s, ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "Der Scheitelwert im Diagramm ist a<sub>max</sub> = ω²·A = {a0} m/s² = {=100*a0:2} cm/s². Die größte Geschwindigkeit ist v<sub>max</sub> = ω·A = a<sub>max</sub> / ω.", "{if:q|A = {=100*a0:2} / {w:2}² = {ans:2} cm.|v<sub>max</sub> = {=100*a0:2} / {w:2} = {ans:2} cm/s.}"],
        },
      },
      { // 4: hava rayındaki araba, hareket sensörü sinüs eğrisi çizdi (şekil: düzenek + grafik)
        text: T(
          "Hava rayında yaya bağlı bir araba, denge konumu (x = 0) çevresinde basit harmonik hareket yapıyor. Arabayı t = 0'da denge konumundan geçerken izlemeye başlayan konum sensörü, şekildeki x–t grafiğini çizmiştir. Buna göre arabanın {if:q|en büyük ivmesinin büyüklüğü kaç m/s² olur|en büyük sürati kaç cm/s olur}? (π = 3)",
          "A cart attached to a spring on an air track performs simple harmonic motion about its equilibrium position (x = 0). A position sensor that starts tracking the cart at t = 0, as it passes through equilibrium, has drawn the x–t graph shown. What is the {if:q|magnitude of the cart's maximum acceleration, in m/s²|maximum speed of the cart, in cm/s}? (π = 3)",
          "Ein Wagen an einer Feder auf einer Luftkissenbahn schwingt harmonisch um seine Gleichgewichtslage (x = 0). Ein Ortssensor, der den Wagen ab t = 0 beim Durchgang durch die Gleichgewichtslage verfolgt, hat das gezeigte x–t-Diagramm aufgezeichnet. Wie groß ist {if:q|der Betrag der maximalen Beschleunigung des Wagens in m/s²|die maximale Geschwindigkeit des Wagens in cm/s}? (π = 3)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 300);
          s.add(f.yatayYay({ xW: 24, yZ: 84, xc: 200, bw: 46, bh: 28, tur: "cart", ad: "", zemin: "plain", xEnd: 322, xO: 160, adO: "x = 0", A: 40, adA: "A" }),
            f.salinimGrafik({ x: 56, y: 128, w: 230, h: 130, tur: "sin", n: 1.3, yT: [[1, f.n(v.A)], [-1, "−" + f.n(v.A)]], xT: [[0.25, f.n(v.t1)], [0.75, f.n(3 * v.t1)]], yEt: "x (cm)", xEt: "t (s)" }));
          return s;
        },
        steps: {
          tr: ["Konum ilk kez t = {t1} s'de en büyük (uç nokta): denge konumundan uç noktaya çeyrek periyotta ulaşılır, T / 4 = {t1} s → T = {=4*t1:2} s. Açısal frekans: ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "Grafikten genlik A = {A} cm = {=A/100:3} m. En büyük sürat: v<sub>maks</sub> = ω·A, en büyük ivme: a<sub>maks</sub> = ω²·A.", "{if:q|a<sub>maks</sub> = {w:2}² · {=A/100:3} = {ans:2} m/s².|v<sub>maks</sub> = {w:2} · {A} = {ans:2} cm/s.}"],
          en: ["The position is greatest for the first time at t = {t1} s (turning point): it takes a quarter period from equilibrium, T / 4 = {t1} s → T = {=4*t1:2} s. Angular frequency: ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "From the graph the amplitude is A = {A} cm = {=A/100:3} m. Maximum speed: v<sub>max</sub> = ω·A, maximum acceleration: a<sub>max</sub> = ω²·A.", "{if:q|a<sub>max</sub> = {w:2}² · {=A/100:3} = {ans:2} m/s².|v<sub>max</sub> = {w:2} · {A} = {ans:2} cm/s.}"],
          de: ["Die Auslenkung ist erstmals bei t = {t1} s am größten (Umkehrpunkt): Das dauert eine Viertelperiode ab der Gleichgewichtslage, T / 4 = {t1} s → T = {=4*t1:2} s. Kreisfrequenz: ω = 2π / T = 2 · 3 / {=4*t1:2} = {w:2} rad/s.", "Aus dem Diagramm ist A = {A} cm = {=A/100:3} m. Größte Geschwindigkeit: v<sub>max</sub> = ω·A, größte Beschleunigung: a<sub>max</sub> = ω²·A.", "{if:q|a<sub>max</sub> = {w:2}² · {=A/100:3} = {ans:2} m/s².|v<sub>max</sub> = {w:2} · {A} = {ans:2} cm/s.}"],
        },
      },
      { // 5: tam salınım sayısı ve süre verilmiş; periyot grafikten sayılarak bulunur
        vars: {
          q: { values: [0, 1] }, A: { values: [2, 3, 4, 5, 6, 8, 10] }, t1: { values: [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.75, 1] }, n: { values: [2, 3] },
          w: "1.5 / t1", tau: "4 * n * t1", ans: "if(q, w * w * A / 100, w * A)",
          c1: "if(q, 16 * ans, 4 * ans)", c2: "if(q, 4 * ans, 2 * ans)", c3: "if(q, 2 * ans, A / t1)", c4: "if(q, w * A / 100, w * w * A / 100)",
        },
        where: [...distinct(["ans", "c1", "c2", "c3", "c4"], 2), "ans >= 0.2", "abs(round(100 * ans) - 100 * ans) < 0.000001", "tau <= 6"],
        answer: "ans", decimals: 2, unit: "",
        distractors: ["c1", "c2", "c3", "c4"],
        text: T(
          "Bir yaya bağlı cisim, sürtünmesiz yatay düzlemde denge konumu çevresinde basit harmonik hareket yapıyor. Konumun zamana göre grafiğinde {n} tam salınımın {tau} s'de tamamlandığı görülüyor. Buna göre cismin {if:q|en büyük ivmesinin büyüklüğü kaç m/s² olur|en büyük sürati kaç cm/s olur}? (π = 3)",
          "An object attached to a spring performs simple harmonic motion about its equilibrium position on a frictionless horizontal surface. The position–time graph shows {n} complete oscillations taking {tau} s. What is the {if:q|magnitude of its maximum acceleration, in m/s²|maximum speed of the object, in cm/s}? (π = 3)",
          "Ein an einer Feder befestigter Körper schwingt auf einer reibungsfreien waagerechten Fläche harmonisch um seine Ruhelage. Im Ort-Zeit-Diagramm dauern {n} volle Schwingungen {tau} s. Wie groß ist {if:q|der Betrag der maximalen Beschleunigung in m/s²|die maximale Geschwindigkeit des Körpers in cm/s}? (π = 3)",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 220);
          s.add(f.salinimGrafik({ x: 56, y: 24, w: 230, h: 140, tur: "x", n: v.n, yT: [[1, f.n(v.A)], [-1, "−" + f.n(v.A)]], yEt: "x (cm)", xEt: "t (s)" }),
            f.dimH(56, 286, 190, f.n(v.tau) + " s", true));
          return s;
        },
        steps: {
          tr: ["{n} tam salınım {tau} s sürüyor: T = {tau} / {n} = {=tau/n:2} s. Genlik grafikten A = {A} cm. Açısal frekans: ω = 2π / T = 2 · 3 / {=tau/n:2} = {w:2} rad/s.", "En büyük sürat v<sub>maks</sub> = ω·A, en büyük ivme a<sub>maks</sub> = ω²·A.", "{if:q|a<sub>maks</sub> = {w:2}² · {=A/100:3} = {ans:2} m/s².|v<sub>maks</sub> = {w:2} · {A} = {ans:2} cm/s.}"],
          en: ["{n} complete oscillations take {tau} s: T = {tau} / {n} = {=tau/n:2} s. The amplitude from the graph is A = {A} cm. Angular frequency: ω = 2π / T = 2 · 3 / {=tau/n:2} = {w:2} rad/s.", "Maximum speed v<sub>max</sub> = ω·A, maximum acceleration a<sub>max</sub> = ω²·A.", "{if:q|a<sub>max</sub> = {w:2}² · {=A/100:3} = {ans:2} m/s².|v<sub>max</sub> = {w:2} · {A} = {ans:2} cm/s.}"],
          de: ["{n} volle Schwingungen dauern {tau} s: T = {tau} / {n} = {=tau/n:2} s. Die Amplitude aus dem Diagramm ist A = {A} cm. Kreisfrequenz: ω = 2π / T = 2 · 3 / {=tau/n:2} = {w:2} rad/s.", "Größte Geschwindigkeit v<sub>max</sub> = ω·A, größte Beschleunigung a<sub>max</sub> = ω²·A.", "{if:q|a<sub>max</sub> = {w:2}² · {=A/100:3} = {ans:2} m/s².|v<sub>max</sub> = {w:2} · {A} = {ans:2} cm/s.}"],
        },
      },
    ],
  });

  // ---------- 3) Sarkaç yargıları: boy, kütle, asansör (yanılgılı) ----------
  // T = 2π√(L/g): boy n katına → T √n katına; kütle etkilemez; asansör ivmesi yukarı → g_etkin büyür → T küçülür.
  add({
    id: "fiz12-bhh-sarkac-boy-kutle-asansor-yargi", level: 2,
    vars: {
      L: { values: [0.1, 0.4, 0.9, 1.6, 2.5, 3.6] },
      T0: "6 * sqrt(L / 10)",
      n: { values: [4, 9] },
      k: { values: [2, 4, 9] },
      // e: 1 yukarı çıkarken yavaşlayan, 3 aşağı inerken yavaşlayan, 4 sabit hızla yukarı çıkan asansör
      e: { values: [1, 3, 3, 4] },
      s1: { values: [0, 1] }, s2: { values: [0, 1] },
    },
    where: ["n * L <= 15"],
    statements: [
      { text: T("Sarkacın boyu {=n*L} m yapılırsa periyodu {if:s1|{=sqrt(n)*T0}|{=n*T0}} s olur.", "If the length of the pendulum is made {=n*L} m, its period becomes {if:s1|{=sqrt(n)*T0}|{=n*T0}} s.", "Wird die Pendellänge auf {=n*L} m gebracht, beträgt die Periodendauer {if:s1|{=sqrt(n)*T0}|{=n*T0}} s."),
        truth: "s1" },
      { text: T("Sarkacın topu, aynı büyüklükte ama {k} kat kütleli bir topla değiştirilirse periyodu {if:s2|yine {T0} s olur|{=sqrt(k)*T0:2} s olur}.", "If the bob is replaced by one of the same size but {k} times the mass, the period {if:s2|stays {T0} s|becomes {=sqrt(k)*T0:2} s}.", "Wird die Pendelkugel durch eine gleich große, aber {k}-mal so schwere ersetzt, beträgt die Periodendauer {if:s2|weiterhin {T0} s|{=sqrt(k)*T0:2} s}."),
        truth: "s2" },
      { text: T("Sarkaç, {if:e == 1|yukarı çıkarken yavaşlayan|{if:e == 3|aşağı inerken yavaşlayan|sabit hızla yukarı çıkan}} bir asansörün tavanına asılırsa periyodu {T0} s'den küçük olur.", "If the pendulum is hung from the ceiling of a lift that is {if:e == 1|moving up and slowing down|{if:e == 3|moving down and slowing down|moving up at constant speed}}, its period is less than {T0} s.", "Hängt man das Pendel an die Decke eines Aufzugs, der {if:e == 1|nach oben fährt und abbremst|{if:e == 3|nach unten fährt und abbremst|mit konstanter Geschwindigkeit nach oben fährt}}, ist die Periodendauer kleiner als {T0} s."),
        truth: "e == 3" },
    ],
    // L1: periyodu boyla doğru orantılı sanan ve yaydaki T = 2π√(m/k) bağıntısını sarkaca uygulayan öğrenci
    // L2: asansörde hareket yönüne bakan ("yukarı çıkıyorsa g artar") öğrenci
    lures: [["1 - s1", "1 - s2", "e == 3"], ["s1", "s2", "e != 3"]],
    text: T(
      "Boyu {L} m olan bir basit sarkaç, yerde küçük açılarla salınırken periyodu {T0} s olarak ölçülüyor. Sürtünmeler önemsiz olduğuna göre (g = 10 m/s²),",
      "A simple pendulum of length {L} m swings with small angles on the ground; its period is measured as {T0} s. Ignoring friction (g = 10 m/s²),",
      "Ein Fadenpendel der Länge {L} m schwingt am Boden mit kleinen Ausschlägen; seine Periodendauer wird zu {T0} s gemessen. Ohne Reibung (g = 10 m/s²) gilt:",
    ),
    scenarios: [
      {},
      { // 2: Ay'a götürülen sarkaç, uzay istasyonu
        text: T(
          "Boyu {L} m olan bir basit sarkaç, yerde küçük açılarla salınırken periyodu {T0} s olarak ölçülüyor. Sarkaç, çekim ivmesi yerdekinin altıda biri olan Ay'a götürülüyor (g<sub>Ay</sub> = g / 6). Sürtünmeler önemsiz olduğuna göre (g = 10 m/s²),",
          "A simple pendulum of length {L} m swings with small angles on the ground; its period is measured as {T0} s. The pendulum is taken to the Moon, where the gravitational acceleration is one sixth of that on Earth (g<sub>Moon</sub> = g / 6). Ignoring friction (g = 10 m/s²),",
          "Ein Fadenpendel der Länge {L} m schwingt am Boden mit kleinen Ausschlägen; seine Periodendauer wird zu {T0} s gemessen. Das Pendel wird zum Mond gebracht, wo die Fallbeschleunigung ein Sechstel der irdischen beträgt (g<sub>Mond</sub> = g / 6). Ohne Reibung (g = 10 m/s²) gilt:",
        ),
        statements: [
          { text: T("Ay'da sarkacın periyodu {if:s1|{=sqrt(6)*T0:2}|{=6*T0:2}} s olur.", "On the Moon the period of the pendulum is {if:s1|{=sqrt(6)*T0:2}|{=6*T0:2}} s.", "Auf dem Mond beträgt die Periodendauer des Pendels {if:s1|{=sqrt(6)*T0:2}|{=6*T0:2}} s.") },
          { text: T("Ay'da periyodun {T0} s kalması için sarkacın boyu {if:s2|altıda birine indirilmelidir|6 katına çıkarılmalıdır}.", "For the period on the Moon to remain {T0} s, the length of the pendulum must be {if:s2|reduced to one sixth|increased to 6 times}.", "Damit die Periodendauer auf dem Mond {T0} s bleibt, muss die Pendellänge {if:s2|auf ein Sechstel verkürzt|auf das Sechsfache verlängert} werden.") },
          { text: T("{if:e == 3|Dünya çevresinde dolanan bir uzay istasyonunun içinde aynı sarkaç, dengeden çekilip bırakılırsa salınım yapmaz.|{if:e == 1|Dünya çevresinde dolanan bir uzay istasyonunun içinde aynı sarkacın periyodu {=T0/2:2} s olur.|Dünya çevresinde dolanan bir uzay istasyonunun içinde aynı sarkacın periyodu {=2*T0:2} s olur.}}", "{if:e == 3|In a space station orbiting the Earth the same pendulum does not oscillate when pulled aside and released.|{if:e == 1|In a space station orbiting the Earth the period of the same pendulum is {=T0/2:2} s.|In a space station orbiting the Earth the period of the same pendulum is {=2*T0:2} s.}}", "{if:e == 3|In einer die Erde umkreisenden Raumstation schwingt dasselbe Pendel nach dem Auslenken und Loslassen nicht.|{if:e == 1|In einer die Erde umkreisenden Raumstation beträgt die Periodendauer desselben Pendels {=T0/2:2} s.|In einer die Erde umkreisenden Raumstation beträgt die Periodendauer desselben Pendels {=2*T0:2} s.}}") },
        ],
        steps: {
          tr: ["T = 2π·√(L / g): g altıda birine inince periyot √6 katına çıkar (6 katına değil): T<sub>Ay</sub> = {T0} · √6 = {=sqrt(6)*T0:2} s. Aynı periyot için L / g sabit kalmalı; g 6 kat azaldığı için L altıda birine indirilir.", "I. yargı → {if:s1|doğru|yanlış}. II. yargı → {if:s2|doğru|yanlış}.", "Yörüngedeki istasyonda her şey serbest düşme hâlindedir (görünür ağırlık yok): g<sub>eş</sub> = 0, geri çağırıcı kuvvet oluşmaz; sarkaç salınmaz. III. yargı → {if:e == 3|doğru|yanlış}."],
          en: ["T = 2π·√(L / g): when g falls to one sixth the period grows by √6 (not 6): T<sub>Moon</sub> = {T0} · √6 = {=sqrt(6)*T0:2} s. To keep the same period L / g must stay constant; g is 6 times smaller, so L is reduced to one sixth.", "Statement I → {if:s1|true|false}. Statement II → {if:s2|true|false}.", "In an orbiting station everything is in free fall (no apparent weight): g<sub>eff</sub> = 0, there is no restoring force and the pendulum does not oscillate. Statement III → {if:e == 3|true|false}."],
          de: ["T = 2π·√(L / g): Sinkt g auf ein Sechstel, wächst die Periodendauer um den Faktor √6 (nicht 6): T<sub>Mond</sub> = {T0} · √6 = {=sqrt(6)*T0:2} s. Für gleiche Periodendauer muss L / g konstant bleiben; g ist 6-mal kleiner, also wird L auf ein Sechstel verkürzt.", "Aussage I → {if:s1|richtig|falsch}. Aussage II → {if:s2|richtig|falsch}.", "In einer umlaufenden Station herrscht freier Fall (kein scheinbares Gewicht): g<sub>eff</sub> = 0, es gibt keine Rückstellkraft, das Pendel schwingt nicht. Aussage III → {if:e == 3|richtig|falsch}."],
        },
      },
      { // 3: ivmeli vagonda sarkaç
        text: T(
          "Boyu {L} m olan bir basit sarkaç, yerde küçük açılarla salınırken periyodu {T0} s olarak ölçülüyor. Sarkaç bir yük vagonunun tavanına asılıyor; vagon düz rayda 7,5 m/s² sabit ivmeyle hızlanıyor. Sürtünmeler ve hava direnci önemsiz olduğuna göre (g = 10 m/s²; tan 37° = 3/4),",
          "A simple pendulum of length {L} m swings with small angles on the ground; its period is measured as {T0} s. The pendulum is hung from the ceiling of a freight wagon that accelerates uniformly at 7.5 m/s² on a straight track. Ignoring friction and air resistance (g = 10 m/s²; tan 37° = 3/4),",
          "Ein Fadenpendel der Länge {L} m schwingt am Boden mit kleinen Ausschlägen; seine Periodendauer wird zu {T0} s gemessen. Das Pendel hängt an der Decke eines Güterwagens, der auf gerader Strecke mit 7,5 m/s² gleichmäßig beschleunigt. Ohne Reibung und Luftwiderstand (g = 10 m/s²; tan 37° = 3/4) gilt:",
        ),
        statements: [
          { text: T("Sarkaç vagona göre dengedeyken ipi düşeyle {if:s1|37°|53°} açı yapar.", "When the pendulum is at rest relative to the wagon, its string makes an angle of {if:s1|37°|53°} with the vertical.", "Ruht das Pendel relativ zum Wagen, bildet der Faden mit der Senkrechten einen Winkel von {if:s1|37°|53°}.") },
          { text: T("Vagona göre küçük salınımlarının periyodu {T0} s'den {if:s2|küçüktür|büyüktür}.", "The period of its small oscillations relative to the wagon is {if:s2|less|greater} than {T0} s.", "Die Periodendauer seiner kleinen Schwingungen relativ zum Wagen ist {if:s2|kleiner|größer} als {T0} s.") },
          { text: T("{if:e == 3|Vagon sabit hızla düz rayda giderken|{if:e == 1|Vagon düz rayda frenleyip yavaşlarken|Vagon sabit süratle bir virajı dönerken}} sarkacın periyodu {T0} s olarak kalır.", "{if:e == 3|While the wagon moves at constant velocity on a straight track|{if:e == 1|While the wagon brakes and slows down on a straight track|While the wagon takes a bend at constant speed}} the period of the pendulum stays {T0} s.", "{if:e == 3|Fährt der Wagen mit konstanter Geschwindigkeit geradeaus|{if:e == 1|Bremst der Wagen auf gerader Strecke ab|Fährt der Wagen mit konstantem Tempo durch eine Kurve}}, bleibt die Periodendauer des Pendels {T0} s.") },
        ],
        steps: {
          tr: ["Vagonda sarkaca etkiyen görünür çekim ivmesi, g ile a'nın vektörel bileşkesidir: g<sub>eş</sub> = √(10² + 7,5²) = 12,5 m/s², düşeyle açı tan θ = a / g = 7,5 / 10 = 3/4 → θ = 37°.", "g<sub>eş</sub> = 12,5 m/s² > g olduğundan T = 2π·√(L / g<sub>eş</sub>) küçülür. I. yargı → {if:s1|doğru|yanlış}. II. yargı → {if:s2|doğru|yanlış}.", "Periyot yalnızca sabit hızlı hareketle (ivme sıfır) değişmez; frenleme ve viraj ivme demektir ve g<sub>eş</sub> ile periyodu değiştirir. III. yargı → {if:e == 3|doğru|yanlış}."],
          en: ["In the wagon the pendulum feels an effective gravity equal to the vector sum of g and a: g<sub>eff</sub> = √(10² + 7.5²) = 12.5 m/s², and the string makes an angle with the vertical given by tan θ = a / g = 7.5 / 10 = 3/4 → θ = 37°.", "Since g<sub>eff</sub> = 12.5 m/s² > g, T = 2π·√(L / g<sub>eff</sub>) decreases. Statement I → {if:s1|true|false}. Statement II → {if:s2|true|false}.", "The period is unchanged only for motion at constant velocity (zero acceleration); braking and bends mean acceleration, which changes g<sub>eff</sub> and the period. Statement III → {if:e == 3|true|false}."],
          de: ["Im Wagen wirkt auf das Pendel die effektive Fallbeschleunigung als Vektorsumme von g und a: g<sub>eff</sub> = √(10² + 7,5²) = 12,5 m/s²; der Faden bildet mit der Senkrechten den Winkel tan θ = a / g = 7,5 / 10 = 3/4 → θ = 37°.", "Da g<sub>eff</sub> = 12,5 m/s² > g, wird T = 2π·√(L / g<sub>eff</sub>) kleiner. Aussage I → {if:s1|richtig|falsch}. Aussage II → {if:s2|richtig|falsch}.", "Die Periodendauer bleibt nur bei Bewegung mit konstanter Geschwindigkeit (Beschleunigung null) unverändert; Bremsen und Kurven bedeuten Beschleunigung, die g<sub>eff</sub> und die Periodendauer ändert. Aussage III → {if:e == 3|richtig|falsch}."],
        },
      },
      { // 4: saat sarkacı
        text: T(
          "Sarkacı {L} m olan bir duvar saati başlangıçta doğru zamanı gösteriyor; sarkacın periyodu {T0} s'dir. Saatin hızı yalnızca sarkacın periyoduna bağlıdır: periyot kısalırsa saat ileri gider, uzarsa geri kalır. Buna göre,",
          "A wall clock with a pendulum of length {L} m shows the correct time at first; the period of the pendulum is {T0} s. The rate of the clock depends only on the period of the pendulum: if the period gets shorter the clock runs fast, if it gets longer the clock runs slow. Accordingly,",
          "Eine Wanduhr mit einem {L} m langen Pendel zeigt zunächst die richtige Zeit an; die Periodendauer des Pendels beträgt {T0} s. Der Gang der Uhr hängt nur von der Periodendauer des Pendels ab: Wird sie kürzer, geht die Uhr vor, wird sie länger, geht sie nach. Demnach gilt:",
        ),
        statements: [
          { text: T("Sarkacın ipi kısaltılırsa saat {if:s1|ileri gider|geri kalır}.", "If the string of the pendulum is shortened the clock {if:s1|runs fast|runs slow}.", "Wird der Faden des Pendels verkürzt, {if:s1|geht die Uhr vor|geht die Uhr nach}.") },
          { text: T("Sıcaklık artınca sarkaç çubuğu uzarsa saat {if:s2|geri kalır|ileri gider}.", "If the pendulum rod expands when the temperature rises, the clock {if:s2|runs slow|runs fast}.", "Dehnt sich die Pendelstange bei steigender Temperatur aus, {if:s2|geht die Uhr nach|geht die Uhr vor}.") },
          { text: T("{if:e == 3|Saat yüksek bir dağın tepesine götürülürse geri kalır.|{if:e == 1|Saat ekvatordan kutba götürülürse geri kalır.|Sarkacın topu daha ağır bir topla değiştirilirse saat geri kalır.}}", "{if:e == 3|If the clock is taken to the top of a high mountain it runs slow.|{if:e == 1|If the clock is taken from the equator to a pole it runs slow.|If the bob is replaced by a heavier one the clock runs slow.}}", "{if:e == 3|Wird die Uhr auf einen hohen Berggipfel gebracht, geht sie nach.|{if:e == 1|Wird die Uhr vom Äquator zu einem Pol gebracht, geht sie nach.|Wird die Pendelkugel durch eine schwerere ersetzt, geht die Uhr nach.}}") },
        ],
        steps: {
          tr: ["T = 2π·√(L / g): boy kısalırsa periyot küçülür, saat ileri gider; boy uzarsa (çubuk genleşirse) periyot büyür, saat geri kalır. I. yargı → {if:s1|doğru|yanlış}. II. yargı → {if:s2|doğru|yanlış}.", "Yüksek yerde g biraz azalır → T büyür → saat geri kalır; kutupta g biraz artar → T küçülür → saat ileri gider.", "Periyot topun kütlesine bağlı değildir; daha ağır top saati etkilemez. III. yargı → {if:e == 3|doğru|yanlış}."],
          en: ["T = 2π·√(L / g): a shorter string gives a shorter period, so the clock runs fast; a longer string (expanding rod) gives a longer period, so the clock runs slow. Statement I → {if:s1|true|false}. Statement II → {if:s2|true|false}.", "At a high altitude g is slightly smaller → T is longer → the clock runs slow; at a pole g is slightly larger → T is shorter → the clock runs fast.", "The period does not depend on the mass of the bob; a heavier bob does not affect the clock. Statement III → {if:e == 3|true|false}."],
          de: ["T = 2π·√(L / g): Ein kürzerer Faden ergibt eine kürzere Periodendauer, die Uhr geht vor; ein längerer (sich ausdehnende Stange) eine längere, die Uhr geht nach. Aussage I → {if:s1|richtig|falsch}. Aussage II → {if:s2|richtig|falsch}.", "In großer Höhe ist g etwas kleiner → T größer → die Uhr geht nach; an einem Pol ist g etwas größer → T kleiner → die Uhr geht vor.", "Die Periodendauer hängt nicht von der Masse der Kugel ab; eine schwerere Kugel beeinflusst die Uhr nicht. Aussage III → {if:e == 3|richtig|falsch}."],
        },
      },
      { // 5: yay–kütle ve basit sarkaç karşılaştırması
        text: T(
          "Aynı laboratuvarda iki salınım sistemi kuruluyor: biri yaya bağlı bir cisim (periyodu {T0} s), öbürü boyu {L} m olan basit bir sarkaçtır. Sürtünmeler önemsiz olduğuna göre (g = 10 m/s²),",
          "Two oscillating systems are set up in the same laboratory: an object on a spring (period {T0} s) and a simple pendulum of length {L} m. Ignoring friction (g = 10 m/s²),",
          "Im selben Labor werden zwei Schwingsysteme aufgebaut: ein Körper an einer Feder (Periodendauer {T0} s) und ein Fadenpendel der Länge {L} m. Ohne Reibung (g = 10 m/s²) gilt:",
        ),
        statements: [
          { text: T("İkisi de Ay'a götürülürse yay–kütle sisteminin periyodu {if:s1|değişmez|artar}.", "If both are taken to the Moon, the period of the mass–spring system {if:s1|stays the same|increases}.", "Werden beide zum Mond gebracht, {if:s1|bleibt die Periodendauer des Federpendels gleich|nimmt die Periodendauer des Federpendels zu}.") },
          { text: T("Basit sarkacın periyodu {if:s2|topunun kütlesine bağlı değildir|topunun kütlesi arttıkça artar}.", "The period of the simple pendulum {if:s2|does not depend on the mass of its bob|increases as the mass of its bob increases}.", "Die Periodendauer des Fadenpendels {if:s2|hängt nicht von der Masse der Kugel ab|nimmt mit der Masse der Kugel zu}.") },
          { text: T("{if:e == 3|Serbest düşen bir asansörde yay–kütle sistemi titreşmeyi sürdürür, basit sarkaç ise salınmaz.|{if:e == 1|Serbest düşen bir asansörde iki sistem de salınmayı sürdürür.|Serbest düşen bir asansörde iki sistem de salınmaz.}}", "{if:e == 3|In a freely falling lift the mass–spring system keeps oscillating, but the simple pendulum does not.|{if:e == 1|In a freely falling lift both systems keep oscillating.|In a freely falling lift neither system oscillates.}}", "{if:e == 3|In einem frei fallenden Aufzug schwingt das Federpendel weiter, das Fadenpendel dagegen nicht.|{if:e == 1|In einem frei fallenden Aufzug schwingen beide Systeme weiter.|In einem frei fallenden Aufzug schwingt keines der beiden Systeme.}}") },
        ],
        steps: {
          tr: ["Yay–kütle sisteminde T = 2π·√(m / k): g yoktur; Ay'da da, serbest düşen asansörde de aynı kalır (yay kuvveti hâlâ geri çağırıcıdır). Basit sarkaçta T = 2π·√(L / g) ve kütle sadeleşir.", "I. yargı → {if:s1|doğru|yanlış}. II. yargı → {if:s2|doğru|yanlış}.", "Serbest düşen asansörde g<sub>eş</sub> = 0: sarkaçta geri çağırıcı kuvvet kalmaz (salınmaz), yaylı sistemde kalır (salınır). III. yargı → {if:e == 3|doğru|yanlış}."],
          en: ["For the mass–spring system T = 2π·√(m / k): there is no g in it, so it stays the same on the Moon and in a freely falling lift (the spring force is still restoring). For the simple pendulum T = 2π·√(L / g) and the mass cancels.", "Statement I → {if:s1|true|false}. Statement II → {if:s2|true|false}.", "In a freely falling lift g<sub>eff</sub> = 0: the pendulum has no restoring force (it does not oscillate), the spring system still has one (it oscillates). Statement III → {if:e == 3|true|false}."],
          de: ["Beim Federpendel gilt T = 2π·√(m / k): g kommt nicht vor, also bleibt T auf dem Mond und im frei fallenden Aufzug gleich (die Federkraft wirkt weiter rückstellend). Beim Fadenpendel gilt T = 2π·√(L / g), die Masse kürzt sich.", "Aussage I → {if:s1|richtig|falsch}. Aussage II → {if:s2|richtig|falsch}.", "Im frei fallenden Aufzug ist g<sub>eff</sub> = 0: Das Fadenpendel hat keine Rückstellkraft (es schwingt nicht), das Federsystem schon (es schwingt). Aussage III → {if:e == 3|richtig|falsch}."],
        },
      },
    ],
  });

  // ---------- 4) Yay ve sarkaçlardan oluşan üç sistemin periyot sıralaması (yanılgılı) ----------
  // Yay: T = 2π√(m/k) ; sarkaç: T = 2π√(ℓ/g). Kıyaslama T² ∝ m/k ya da ℓ/g ile.
  add({
    id: "fiz12-bhh-yay-sarkac-periyot-siralama", level: 2,
    vars: {
      mK: { values: [0.2, 0.5, 1, 2, 4] }, kK: { values: [20, 50, 80, 100, 200, 500] }, AK: { min: 2, max: 10 },
      lL: { values: [0.1, 0.2, 0.4, 0.5, 0.9, 1.6] }, mL: { values: [0.2, 0.5, 1, 2, 4] }, AL: { min: 2, max: 10 },
      tM: { values: [0, 1] },
      mM: { values: [0.2, 0.5, 1, 2, 4] }, kM: { values: [20, 50, 80, 100, 200, 500] }, lM: { values: [0.1, 0.2, 0.4, 0.5, 0.9, 1.6] }, AM: { min: 2, max: 10 },
      qK: "mK / kK", qL: "lL / 10", qM: "if(tM, lM / 10, mM / kM)",
    },
    where: ["AK != AL and AK != AM and AL != AM", "qK <= 0.2"],
    items: { K: "qK", L: "qL", M: "qM" },
    // yanılgılar: "kütlesi büyük olan yavaş salınır", "genliği büyük olan daha uzun sürede salınır"
    lures: [{ K: "mK", L: "mL", M: "mM" }, { K: "AK", L: "AL", M: "AM" }],
    symbol: "T",
    text: T(
      "K: Yay sabiti {kK} N/m olan bir yaya bağlı {mK} kg kütleli cisim, sürtünmesiz yatay düzlemde {AK} cm genlikle titreşiyor.<br>L: Boyu {lL} m olan ipe bağlı {mL} kg kütleli sarkaç topu {AL} cm genlikle salınıyor.<br>M: {if:tM|Boyu {lM} m olan ipe bağlı {mM} kg kütleli sarkaç topu {AM} cm genlikle salınıyor.|Yay sabiti {kM} N/m olan bir yaya bağlı {mM} kg kütleli cisim, sürtünmesiz yatay düzlemde {AM} cm genlikle titreşiyor.}<br>Bu sistemlerin periyotları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²; sarkaçlar küçük açılarla salınıyor)",
      "K: A body of mass {mK} kg on a spring with spring constant {kK} N/m oscillates with an amplitude of {AK} cm on a frictionless horizontal surface.<br>L: A pendulum bob of mass {mL} kg on a string {lL} m long swings with an amplitude of {AL} cm.<br>M: {if:tM|A pendulum bob of mass {mM} kg on a string {lM} m long swings with an amplitude of {AM} cm.|A body of mass {mM} kg on a spring with spring constant {kM} N/m oscillates with an amplitude of {AM} cm on a frictionless horizontal surface.}<br>How are the periods T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> of these systems related? (g = 10 m/s²; the pendulums swing with small angles)",
      "K: Ein Körper der Masse {mK} kg an einer Feder mit der Federkonstante {kK} N/m schwingt auf einer reibungsfreien waagerechten Fläche mit {AK} cm Amplitude.<br>L: Eine Pendelkugel der Masse {mL} kg an einem {lL} m langen Faden schwingt mit {AL} cm Amplitude.<br>M: {if:tM|Eine Pendelkugel der Masse {mM} kg an einem {lM} m langen Faden schwingt mit {AM} cm Amplitude.|Ein Körper der Masse {mM} kg an einer Feder mit der Federkonstante {kM} N/m schwingt auf einer reibungsfreien waagerechten Fläche mit {AM} cm Amplitude.}<br>Wie verhalten sich die Periodendauern T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> zueinander? (g = 10 m/s²; die Pendel schwingen mit kleinen Ausschlägen)",
    ),
  });

  // ---------- 5) Yazılı: düşey yay, periyot ve Ay'da aynı düzenek (MEB yazılı biçimi, zor) ----------
  // Denge: k·x0 = m·g → k = m·g/x0 ; T = 2π√(m/k) = 2π√(x0/g) ; ω = √(g/x0) ; v_maks = ω·A.
  QB.add({
    id: "yazili-bhh-dusey-yay-ay",
    subject: "fizik", topic: "bhh", grade: 12, level: 3,
    skills: ["hesap", "gerekce"],
    vars: {
      x0: { values: [1.6, 2.5, 6.4, 10, 25.6, 40] },   // cm
      m: { values: [0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 2] },
      A: { values: [1, 1.5, 2, 3, 4, 5, 8, 10, 15, 20] },
      k: "m * 10 / (x0 / 100)",
      Tp: "6 * sqrt(x0 / 1000)",
      w: "sqrt(1000 / x0)",
      vm: "w * A / 100",
      q: { values: [0, 1, 2] },
    },
    where: ["A <= x0", "k <= 1000", "vm >= 0.2"],
    text: T(
      "Tavana asılı hafif bir yayın ucuna {m} kg kütleli bir cisim asıldığında yay {x0} cm uzayarak dengeye geliyor. Cisim denge konumundan {A} cm aşağı çekilip serbest bırakılıyor ve düşey doğrultuda basit harmonik hareket yapıyor. Hava direnci önemsiz olduğuna göre aşağıdaki soruları cevaplayınız. (g = 10 m/s², π = 3)",
      "When a body of mass {m} kg is hung from a light spring attached to the ceiling, the spring stretches by {x0} cm and comes to rest. The body is pulled {A} cm down from this equilibrium position and released; it performs simple harmonic motion vertically. Ignoring air resistance, answer the following questions. (g = 10 m/s², π = 3)",
      "Hängt man an eine leichte, an der Decke befestigte Feder einen Körper der Masse {m} kg, dehnt sich die Feder um {x0} cm und kommt zur Ruhe. Der Körper wird {A} cm unter diese Gleichgewichtslage gezogen und losgelassen; er schwingt senkrecht harmonisch. Ohne Luftwiderstand: Beantworte die folgenden Fragen. (g = 10 m/s², π = 3)",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "N/m", answer: "k", decimals: 1,
        text: T("Yayın yay sabiti kaç N/m'dir?", "What is the spring constant, in N/m?", "Wie groß ist die Federkonstante in N/m?"),
        partial: [{ points: 1, text: T("Dengede yay kuvvetinin ağırlığa eşit olduğunu yazar: k·x<sub>0</sub> = m·g.", "States that at equilibrium the spring force equals the weight: k·x<sub>0</sub> = m·g.", "Gibt an, dass im Gleichgewicht die Federkraft gleich der Gewichtskraft ist: k·x<sub>0</sub> = m·g.") }],
        solution: T(
          "k·x<sub>0</sub> = m·g → k = {m} · 10 / {=x0/100} = {k:1} N/m",
          "k·x<sub>0</sub> = m·g → k = {m} · 10 / {=x0/100} = {k:1} N/m",
          "k·x<sub>0</sub> = m·g → k = {m} · 10 / {=x0/100} = {k:1} N/m",
        ),
      },
      {
        kind: "number", points: 2, unit: "s", answer: "Tp", decimals: 2,
        text: T("Cismin titreşim periyodu kaç saniyedir?", "What is the period of the oscillation, in seconds?", "Wie groß ist die Periodendauer der Schwingung in Sekunden?"),
        partial: [{ points: 1, text: T("T = 2π√(m/k) bağıntısını yazar.", "Writes T = 2π√(m/k).", "Schreibt T = 2π√(m/k).") }],
        solution: T(
          "T = 2π√(m/k) = 2 · 3 · √({m} / {k:1}) = 6 · {=sqrt(x0/1000):2} = {Tp:2} s (m/k = x<sub>0</sub>/g olduğundan)",
          "T = 2π√(m/k) = 2 · 3 · √({m} / {k:1}) = 6 · {=sqrt(x0/1000):2} = {Tp:2} s (since m/k = x<sub>0</sub>/g)",
          "T = 2π√(m/k) = 2 · 3 · √({m} / {k:1}) = 6 · {=sqrt(x0/1000):2} = {Tp:2} s (da m/k = x<sub>0</sub>/g)",
        ),
      },
      {
        kind: "number", points: 2, unit: "m/s", answer: "vm", decimals: 2,
        text: T("Cismin en büyük sürati kaç m/s'dir?", "What is the maximum speed of the body, in m/s?", "Wie groß ist die maximale Geschwindigkeit des Körpers in m/s?"),
        partial: [{ points: 1, text: T("En büyük süratin denge konumunda olduğunu ve v = ω·A ile bulunduğunu belirtir.", "States that the maximum speed occurs at the equilibrium position and equals ω·A.", "Gibt an, dass die maximale Geschwindigkeit in der Gleichgewichtslage auftritt und ω·A beträgt.") }],
        solution: T(
          "ω = √(k/m) = √(g/x<sub>0</sub>) = √(10 / {=x0/100}) = {w:2} rad/s → v<sub>maks</sub> = ω·A = {w:2} · {=A/100} = {vm:2} m/s",
          "ω = √(k/m) = √(g/x<sub>0</sub>) = √(10 / {=x0/100}) = {w:2} rad/s → v<sub>max</sub> = ω·A = {w:2} · {=A/100} = {vm:2} m/s",
          "ω = √(k/m) = √(g/x<sub>0</sub>) = √(10 / {=x0/100}) = {w:2} rad/s → v<sub>max</sub> = ω·A = {w:2} · {=A/100} = {vm:2} m/s",
        ),
      },
      {
        kind: "select", points: 2,
        text: T(
          "{if:q == 0|Aynı yay ve cisimle düzenek Ay'da (g = 1,6 m/s²) kurulsaydı|{if:q == 1|Yaya {=4*m} kg kütleli bir cisim asılsaydı|Cisim denge konumundan {=2*A} cm çekilip bırakılsaydı}} periyot nasıl değişirdi?",
          "How would the period change {if:q == 0|if the same spring and body were set up on the Moon (g = 1.6 m/s²)|{if:q == 1|if a body of mass {=4*m} kg were hung on the spring|if the body were pulled {=2*A} cm from equilibrium and released}}?",
          "Wie würde sich die Periodendauer ändern, {if:q == 0|wenn dieselbe Feder mit demselben Körper auf dem Mond (g = 1,6 m/s²) aufgebaut würde|{if:q == 1|wenn ein Körper der Masse {=4*m} kg an die Feder gehängt würde|wenn der Körper {=2*A} cm aus der Gleichgewichtslage gezogen und losgelassen würde}}?",
        ),
        change: { before: "Tp", after: "if(q == 1, 2 * Tp, Tp)" },
        solution: T(
          "T = 2π√(m/k) yalnız kütleye ve yay sabitine bağlıdır. {if:q == 0|Ay'da yay daha az uzar ama m ve k aynıdır: periyot değişmez.|{if:q == 1|Kütle 4 katına çıkınca periyot √4 = 2 katına çıkar: artar.|Genlik periyodu etkilemez: değişmez.}}",
          "T = 2π√(m/k) depends only on the mass and the spring constant. {if:q == 0|On the Moon the spring stretches less, but m and k are the same: the period does not change.|{if:q == 1|With 4 times the mass the period becomes √4 = 2 times as large: it increases.|The amplitude does not affect the period: no change.}}",
          "T = 2π√(m/k) hängt nur von Masse und Federkonstante ab. {if:q == 0|Auf dem Mond dehnt sich die Feder weniger, aber m und k bleiben gleich: keine Änderung.|{if:q == 1|Bei 4-facher Masse wird die Periodendauer √4 = 2-mal so groß: sie nimmt zu.|Die Amplitude beeinflusst die Periodendauer nicht: keine Änderung.}}",
        ),
      },
      {
        kind: "text",
        text: T(
          "Bir öğrenci “Ay'da çekim ivmesi küçük olduğu için hem bu yay sisteminin hem de bir basit sarkacın periyodu artar.” diyor. Bu görüşü iki sistem için ayrı ayrı değerlendiriniz.",
          "A student says: “Since gravity is weaker on the Moon, the period of both this spring system and a simple pendulum increases there.” Evaluate this claim separately for the two systems.",
          "Eine Schülerin sagt: „Weil die Fallbeschleunigung auf dem Mond kleiner ist, wird dort die Periodendauer sowohl dieses Federpendels als auch eines Fadenpendels größer.“ Beurteile diese Aussage getrennt für beide Systeme.",
        ),
        model: T(
          "Sarkaç için doğrudur: T = 2π√(ℓ/g); g küçülünce periyot artar (Ay'da yaklaşık √(10/1,6) = 2,5 katı). Yay sistemi için yanlıştır: geri çağırıcı kuvveti yay sağlar ve T = 2π√(m/k) bağıntısında g yoktur. Ay'da yay dengede daha az uzar (x<sub>0</sub> = m·g/k küçülür) ama cisim yine aynı m ve k ile titreşir; periyot {Tp:2} s olarak kalır.",
          "True for the pendulum: T = 2π√(ℓ/g); a smaller g gives a longer period (on the Moon about √(10/1.6) = 2.5 times). False for the spring system: the restoring force comes from the spring and T = 2π√(m/k) does not contain g. On the Moon the spring stretches less at equilibrium (x<sub>0</sub> = m·g/k is smaller), but the body still oscillates with the same m and k; the period stays {Tp:2} s.",
          "Für das Fadenpendel richtig: T = 2π√(ℓ/g); kleineres g ergibt eine größere Periodendauer (auf dem Mond etwa √(10/1,6) = 2,5-mal). Für das Federpendel falsch: Die rücktreibende Kraft liefert die Feder, und T = 2π√(m/k) enthält kein g. Auf dem Mond dehnt sich die Feder im Gleichgewicht weniger (x<sub>0</sub> = m·g/k ist kleiner), der Körper schwingt aber mit demselben m und k; die Periodendauer bleibt {Tp:2} s.",
        ),
        rubric: [
          { points: 1, text: T("Sarkaç için görüşün doğru olduğunu T = 2π√(ℓ/g) ile gösterir.", "Shows with T = 2π√(ℓ/g) that the claim is true for the pendulum.", "Zeigt mit T = 2π√(ℓ/g), dass die Aussage für das Fadenpendel stimmt.") },
          { points: 2, text: T("Yay sistemi için periyodun değişmediğini, T = 2π√(m/k) bağıntısında g bulunmadığını belirterek açıklar.", "Explains that the period of the spring system does not change because T = 2π√(m/k) does not contain g.", "Erklärt, dass sich die Periodendauer des Federpendels nicht ändert, weil T = 2π√(m/k) kein g enthält.") },
          { points: 1, text: T("Ay'da yalnız denge uzamasının değiştiğini (x<sub>0</sub> küçülür) belirtir.", "States that on the Moon only the equilibrium stretch changes (x<sub>0</sub> is smaller).", "Gibt an, dass sich auf dem Mond nur die Gleichgewichtsdehnung ändert (x<sub>0</sub> wird kleiner).") },
        ],
      },
    ],
  });

  QB.solve({
    "fiz12-bhh-ilk-hiz-genlik-vmaks": {
      tr: [
        "Açısal frekans: ω = √(k/m) = √({k} / {m}) = {w} rad/s.",
        "Mekanik enerji korunur: ½·k·A² = ½·k·x² + ½·m·v<sub>0</sub>² → A² = x² + (v<sub>0</sub>/ω)². v<sub>0</sub>/ω = {v0} / {w} = {=y/100} m = {y} cm → A = √({x}² + {y}²) = {A} cm.",
        "En büyük sürat denge konumundadır: v<sub>maks</sub> = ω·A = {w} · {=A/100} = {vm:2} m/s. (Sık hatalar: genliği {x} cm sanmak, süratleri doğrudan toplamak.)",
      ],
      en: [
        "Angular frequency: ω = √(k/m) = √({k} / {m}) = {w} rad/s.",
        "Mechanical energy is conserved: ½·k·A² = ½·k·x² + ½·m·v<sub>0</sub>² → A² = x² + (v<sub>0</sub>/ω)². v<sub>0</sub>/ω = {v0} / {w} = {=y/100} m = {y} cm → A = √({x}² + {y}²) = {A} cm.",
        "The speed is greatest at the equilibrium position: v<sub>max</sub> = ω·A = {w} · {=A/100} = {vm:2} m/s. (Common mistakes: taking the amplitude as {x} cm, adding the speeds directly.)",
      ],
      de: [
        "Kreisfrequenz: ω = √(k/m) = √({k} / {m}) = {w} rad/s.",
        "Die mechanische Energie bleibt erhalten: ½·k·A² = ½·k·x² + ½·m·v<sub>0</sub>² → A² = x² + (v<sub>0</sub>/ω)². v<sub>0</sub>/ω = {v0} / {w} = {=y/100} m = {y} cm → A = √({x}² + {y}²) = {A} cm.",
        "Die Geschwindigkeit ist in der Ruhelage am größten: v<sub>max</sub> = ω·A = {w} · {=A/100} = {vm:2} m/s. (Häufige Fehler: die Amplitude als {x} cm annehmen, die Geschwindigkeiten einfach addieren.)",
      ],
    },
    "fiz12-bhh-xt-grafik-vmaks-amaks": {
      tr: [
        "Grafikten genlik A = {A} cm. Cisim t = 0'da uç noktadadır (x = +{A} cm) ve ilk kez t = {t1} s'de denge konumundan geçer: bu süre çeyrek periyottur. T = 4 · {t1} = {=4*t1} s ({t1} s ile {=3*t1} s arası yarım periyottur).",
        "ω = 2π / T = 2 · 3 / {=4*t1} = {w:2} rad/s.",
        "{if:q|a<sub>maks</sub> = ω²·A = {w:2}² · {=A/100} = {ans:2} m/s².|v<sub>maks</sub> = ω·A = {w:2} · {A} = {ans:2} cm/s.} (Sık hatalar: {t1} s'yi periyot sanmak; tepeden tepeye uzaklığı genlik almak.)",
      ],
      en: [
        "From the graph the amplitude is A = {A} cm. At t = 0 the body is at an end point (x = +{A} cm) and first passes the equilibrium position at t = {t1} s: this is a quarter of a period. T = 4 · {t1} = {=4*t1} s (from {t1} s to {=3*t1} s is half a period).",
        "ω = 2π / T = 2 · 3 / {=4*t1} = {w:2} rad/s.",
        "{if:q|a<sub>max</sub> = ω²·A = {w:2}² · {=A/100} = {ans:2} m/s².|v<sub>max</sub> = ω·A = {w:2} · {A} = {ans:2} cm/s.} (Common mistakes: taking {t1} s as the period; taking the peak-to-peak distance as the amplitude.)",
      ],
      de: [
        "Aus dem Diagramm: Amplitude A = {A} cm. Bei t = 0 ist der Körper im Umkehrpunkt (x = +{A} cm) und passiert die Ruhelage zum ersten Mal bei t = {t1} s: Das ist eine Viertelperiode. T = 4 · {t1} = {=4*t1} s (von {t1} s bis {=3*t1} s vergeht eine halbe Periode).",
        "ω = 2π / T = 2 · 3 / {=4*t1} = {w:2} rad/s.",
        "{if:q|a<sub>max</sub> = ω²·A = {w:2}² · {=A/100} = {ans:2} m/s².|v<sub>max</sub> = ω·A = {w:2} · {A} = {ans:2} cm/s.} (Häufige Fehler: {t1} s für die Periodendauer halten; den Abstand Berg–Tal als Amplitude nehmen.)",
      ],
    },
    "fiz12-bhh-sarkac-boy-kutle-asansor-yargi": {
      tr: [
        "I. T = 2π√(L/g): boy {n} katına çıkınca periyot √{n} = {=sqrt(n)} katına çıkar: {=sqrt(n)} · {T0} = {=sqrt(n)*T0} s → I {if:s1|doğru|yanlış} (periyot boyla doğru orantılı değildir).",
        "II. Sarkacın periyodu kütleye bağlı değildir; top değişince periyot {T0} s kalır → II {if:s2|doğru|yanlış} (T = 2π√(m/k) yay için geçerlidir, sarkaç için değil).",
        "III. Asansörün ivmesi {if:e == 3|yukarı yöndedir (aşağı inerken yavaşlıyor): etkin çekim ivmesi g + a olur, periyot küçülür|{if:e == 1|aşağı yöndedir (yukarı çıkarken yavaşlıyor): etkin çekim ivmesi g − a olur, periyot büyür|sıfırdır (sabit hız): periyot değişmez}} → III {if:e == 3|doğru|yanlış}. Belirleyici olan hareket yönü değil, ivmenin yönüdür.",
      ],
      en: [
        "I. T = 2π√(L/g): making the length {n} times as long multiplies the period by √{n} = {=sqrt(n)}: {=sqrt(n)} · {T0} = {=sqrt(n)*T0} s → I is {if:s1|true|false} (the period is not proportional to the length).",
        "II. The period of a pendulum does not depend on the mass; with the new bob it stays {T0} s → II is {if:s2|true|false} (T = 2π√(m/k) applies to a spring, not to a pendulum).",
        "III. The lift's acceleration is {if:e == 3|upwards (moving down and slowing down): the effective gravity is g + a and the period gets shorter|{if:e == 1|downwards (moving up and slowing down): the effective gravity is g − a and the period gets longer|zero (constant velocity): the period does not change}} → III is {if:e == 3|true|false}. What matters is the direction of the acceleration, not of the motion.",
      ],
      de: [
        "I. T = 2π√(L/g): bei {n}-facher Länge wird die Periodendauer √{n} = {=sqrt(n)}-mal so groß: {=sqrt(n)} · {T0} = {=sqrt(n)*T0} s → I ist {if:s1|richtig|falsch} (die Periodendauer ist nicht proportional zur Länge).",
        "II. Die Periodendauer eines Fadenpendels hängt nicht von der Masse ab; mit der neuen Kugel bleibt sie {T0} s → II ist {if:s2|richtig|falsch} (T = 2π√(m/k) gilt für eine Feder, nicht für ein Fadenpendel).",
        "III. Die Beschleunigung des Aufzugs zeigt {if:e == 3|nach oben (er fährt abwärts und bremst): die wirksame Fallbeschleunigung ist g + a, die Periodendauer wird kleiner|{if:e == 1|nach unten (er fährt aufwärts und bremst): die wirksame Fallbeschleunigung ist g − a, die Periodendauer wird größer|null (konstante Geschwindigkeit): die Periodendauer ändert sich nicht}} → III ist {if:e == 3|richtig|falsch}. Entscheidend ist die Richtung der Beschleunigung, nicht die der Bewegung.",
      ],
    },
    "fiz12-bhh-yay-sarkac-periyot-siralama": {
      tr: [
        "Yay–kütle sisteminde T = 2π√(m/k), basit sarkaçta T = 2π√(ℓ/g). Periyotları kıyaslamak için karekök içindeki değerler yeterlidir. Genlik (küçük salınımlarda) ve sarkaç topunun kütlesi periyodu etkilemez.",
        "K: m/k = {mK} / {kK} = {qK:3} s². L: ℓ/g = {lL} / 10 = {qL:3} s². M: {if:tM|ℓ/g = {lM} / 10|m/k = {mM} / {kM}} = {qM:3} s².",
        "Periyotlar aynı sırayla dizilir. (Sık yanılgılar: “kütlesi büyük olan yavaş salınır”, “genliği büyük olanın periyodu büyüktür”.)",
      ],
      en: [
        "For a mass on a spring T = 2π√(m/k), for a simple pendulum T = 2π√(ℓ/g). To compare the periods it is enough to compare the quantities under the square root. The amplitude (for small oscillations) and the mass of a pendulum bob do not affect the period.",
        "K: m/k = {mK} / {kK} = {qK:3} s². L: ℓ/g = {lL} / 10 = {qL:3} s². M: {if:tM|ℓ/g = {lM} / 10|m/k = {mM} / {kM}} = {qM:3} s².",
        "The periods are in the same order. (Common misconceptions: “the heavier one oscillates more slowly”, “a larger amplitude means a longer period”.)",
      ],
      de: [
        "Beim Federpendel gilt T = 2π√(m/k), beim Fadenpendel T = 2π√(ℓ/g). Zum Vergleich genügen die Größen unter der Wurzel. Die Amplitude (bei kleinen Schwingungen) und die Masse der Pendelkugel beeinflussen die Periodendauer nicht.",
        "K: m/k = {mK} / {kK} = {qK:3} s². L: ℓ/g = {lL} / 10 = {qL:3} s². M: {if:tM|ℓ/g = {lM} / 10|m/k = {mM} / {kM}} = {qM:3} s².",
        "Die Periodendauern haben dieselbe Reihenfolge. (Häufige Irrtümer: „Der schwerere Körper schwingt langsamer“, „größere Amplitude bedeutet größere Periodendauer“.)",
      ],
    },
  });
})();
