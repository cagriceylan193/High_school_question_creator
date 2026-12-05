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
    lures: [["if(s1 == 1 and s2 == 1 and e != 3, 1, 1 - s1)", "1 - s2", "e == 3"], ["if(s1 == 0 and s2 == 0 and e == 3, 1, s1)", "s2", "e != 3"]],
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1 - s1", "1 - s2", "e == 3"], ["s1", "s2", "e != 3"]],
    },
    text: T(
      "Boyu {L} m olan bir basit sarkaç, yerde küçük açılarla salınırken periyodu {T0} s olarak ölçülüyor. Sürtünmeler önemsiz olduğuna göre (g = 10 m/s²),",
      "A simple pendulum of length {L} m swings with small angles on the ground; its period is measured as {T0} s. Ignoring friction (g = 10 m/s²),",
      "Ein Fadenpendel der Länge {L} m schwingt am Boden mit kleinen Ausschlägen; seine Periodendauer wird zu {T0} s gemessen. Ohne Reibung (g = 10 m/s²) gilt:",
    ),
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
