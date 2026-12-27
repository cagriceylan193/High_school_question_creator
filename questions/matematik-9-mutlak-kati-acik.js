// MATEMATİK · 9. sınıf (#306): açık uçlu mutlak değer-tolerans ve algoritma soruları, Pisagor-benzerlikle cisimler.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli (açık uçlularda kendi beş maddesi) vardır. Tüm metinler bu proje için
// özgün yazılmıştır; tools/solvers-matematik-9-mutlak-kati-acik.js aralıkları tarayarak, cisimleri koordinatlarla
// kurarak ve algoritmaları adım adım çalıştırarak bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const num = (points, unit, answer, text, solution, extra) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // ---------- ölçekli geometri çizimi: P = { ad: [x, y] } (y yukarı) ----------
  // o: { P, poly: [[adlar, cls]], seg: [[a, b, cls]], ad: { A: [dx, dy] | 0 (yazma) }, aci: [[V, U, W, yazi, r]], tik: [[a, b, n]], dik: [[V, U, W]], boy: [[a, b, yazi, yön]], yazi: [[x, y, s]], h }
  const geo = (f, o) => {
    const P = o.P, ns = Object.keys(P), xs = ns.map((n) => P[n][0]), ys = ns.map((n) => P[n][1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(256 / (x1 - x0 || 1), (o.h || 160) / (y1 - y0 || 1)), H = Math.round(k * (y1 - y0)) + 52;
    const S = (p) => [160 + k * (p[0] - (x0 + x1) / 2), 26 + k * (y1 - p[1])];
    const s = f.svg(320, H), g = S([xs.reduce((a, b) => a + b) / ns.length, ys.reduce((a, b) => a + b) / ns.length]);
    const bir = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    for (const [adlar, cls] of o.poly || []) s.add(f.poly(adlar.map((n) => S(P[n])), cls || "obj"));
    for (const [a, b, cls] of o.seg || []) s.add(f.line(...S(P[a]), ...S(P[b]), cls || "ln"));
    for (const [a, b, n] of o.tik || []) {
      const A = S(P[a]), B = S(P[b]), u = bir(A, B), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      for (let i = 0; i < (n || 1); i++) { const c = [m[0] + u[0] * 4 * (i - ((n || 1) - 1) / 2), m[1] + u[1] * 4 * (i - ((n || 1) - 1) / 2)]; s.add(f.line(c[0] + u[1] * 5, c[1] - u[0] * 5, c[0] - u[1] * 5, c[1] + u[0] * 5, "ln")); }
    }
    for (const [V, U, W] of o.dik || []) {
      const v = S(P[V]), a = bir(v, S(P[U])), b = bir(v, S(P[W]));
      s.add(f.polyline([[v[0] + 8 * a[0], v[1] + 8 * a[1]], [v[0] + 8 * (a[0] + b[0]), v[1] + 8 * (a[1] + b[1])], [v[0] + 8 * b[0], v[1] + 8 * b[1]]], "thin"));
    }
    for (const [V, U, W, t, r0] of o.aci || []) {
      const v = S(P[V]), a = bir(v, S(P[U])), b = bir(v, S(P[W])), r = r0 || 18, sw = a[0] * b[1] - a[1] * b[0] > 0 ? 1 : 0;
      s.add(f.path(`M${(v[0] + r * a[0]).toFixed(1)},${(v[1] + r * a[1]).toFixed(1)} A${r},${r} 0 0 ${sw} ${(v[0] + r * b[0]).toFixed(1)},${(v[1] + r * b[1]).toFixed(1)}`, "thin"));
      const m = bir([0, 0], [a[0] + b[0], a[1] + b[1]]), ac = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))), d = Math.max(r + 13, 11 / Math.tan(ac / 2) + 4);
      if (t !== "") s.add(yaz(f, v[0] + d * m[0], v[1] + d * m[1], t, { size: 11 }));
    }
    for (const [a, b, t, yon] of o.boy || []) {
      const A = S(P[a]), B = S(P[b]), u = bir(A, B), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      let n = [-u[1], u[0]];
      if (n[0] * (m[0] - g[0]) + n[1] * (m[1] - g[1]) < 0) n = [-n[0], -n[1]];
      if (yon === -1) n = [-n[0], -n[1]];
      const d = 9 + 8 * Math.abs(n[0]);
      s.add(yaz(f, m[0] + d * n[0], m[1] + d * n[1], t, { size: 11 }));
    }
    for (const n of ns) {
      if (o.ad && o.ad[n] === 0) continue;
      const p = S(P[n]), d = o.ad && o.ad[n] ? bir([0, 0], o.ad[n]) : bir(g, p);
      s.add(yaz(f, p[0] + 11 * d[0], p[1] + 11 * d[1], n));
    }
    for (const [x, y, t] of o.yazi || []) s.add(yaz(f, ...S([x, y]), t, { size: 11 }));
    return s;
  };
  const rad = (d) => (d * Math.PI) / 180;
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const eksi = (f, n) => (n < 0 ? "−" + f.n(-n) : f.n(n));
  const kayit = (id, topic, level, SAHNE) => QB.add({ id, subject: "matematik", type: "yazili", grade: 9, level, topic, skills: ["model", "hesap", "gerekce"], parts: SAHNE[0].parts,
    scenarios: SAHNE });
  const tablo = (f, widths, rows, H) => { const s = f.svg(320, rows.length * 30 + 20); s.add(f.table(160 - widths.reduce((a, b) => a + b, 0) / 2, 8, widths, 30, rows)); return s; };

  // ---------- 7) Açık uçlu: mutlak değer ve tolerans ----------
  // civata: ölçülen boylar onda bir mm olarak (hedef + e)
  const civV = { h: { values: [20, 25, 30, 40, 50] }, t: { values: [2, 4, 6] }, e1: { min: -8, max: 8 }, e2: { min: -8, max: 8 }, e3: { min: -8, max: 8 }, e4: { min: -8, max: 8 }, e5: { min: -8, max: 8 } };
  const civW = ["(abs(e1) <= t) + (abs(e2) <= t) + (abs(e3) <= t) + (abs(e4) <= t) + (abs(e5) <= t) >= 2", "(abs(e1) <= t) + (abs(e2) <= t) + (abs(e3) <= t) + (abs(e4) <= t) + (abs(e5) <= t) <= 4", "max(max(abs(e1), abs(e2)), max(abs(e3), max(abs(e4), abs(e5)))) > t"];
  const civP = [
    num(1, "mm", "h + t / 10", ["Kabul edilen en uzun cıvata kaç mm'dir?", "What is the longest accepted bolt, in mm?", "Wie lang ist die längste zulässige Schraube in mm?"], ["|x − {h}| ≤ {=t/10} olduğundan en büyük değer {=h+t/10} mm.", "|x − {h}| ≤ {=t/10}, so the largest value is {=h+t/10} mm.", "|x − {h}| ≤ {=t/10}, also höchstens {=h+t/10} mm."]),
    num(1, "mm", "h - t / 10", ["Kabul edilen en kısa cıvata kaç mm'dir?", "What is the shortest accepted bolt, in mm?", "Wie kurz ist die kürzeste zulässige Schraube in mm?"], ["En küçük değer {h} − {=t/10} = {=h-t/10} mm.", "The smallest value is {h} − {=t/10} = {=h-t/10} mm.", "Kleinster Wert: {h} − {=t/10} = {=h-t/10} mm."]),
    num(2, "", "(abs(e1) <= t) + (abs(e2) <= t) + (abs(e3) <= t) + (abs(e4) <= t) + (abs(e5) <= t)", ["Tablodaki beş cıvatadan kaç tanesi kabul edilir?", "How many of the five bolts in the table are accepted?", "Wie viele der fünf Schrauben in der Tabelle werden angenommen?"], ["Her ölçüm için |x − {h}| hesaplanır; {=t/10} değerini aşmayanlar kabul edilir.", "Compute |x − {h}| for each; accept those not exceeding {=t/10}.", "Für jede Messung |x − {h}| berechnen; angenommen werden die mit höchstens {=t/10}."], { partial: [{ points: 1, text: T("Her ölçümün hedeften uzaklığını bulur.", "Finds each measurement's distance from the target.", "Bestimmt jeden Abstand vom Sollwert.") }] }),
    num(2, "mm", "max(max(abs(e1), abs(e2)), max(abs(e3), max(abs(e4), abs(e5)))) / 10", ["Tablodaki ölçümlerde hedeften en büyük sapma kaç mm'dir?", "What is the largest deviation from the target among the measurements, in mm?", "Wie groß ist die größte Abweichung vom Sollwert unter den Messungen in mm?"], ["En büyük |x − {h}| değeri {=max(max(abs(e1),abs(e2)),max(abs(e3),max(abs(e4),abs(e5))))/10} mm.", "The largest |x − {h}| is {=max(max(abs(e1),abs(e2)),max(abs(e3),max(abs(e4),abs(e5))))/10} mm.", "Der größte Wert von |x − {h}| ist {=max(max(abs(e1),abs(e2)),max(abs(e3),max(abs(e4),abs(e5))))/10} mm."]),
    metin(["Kabul koşulunu mutlak değerli eşitsizlik olarak yazıp bu eşitsizliğin sayı doğrusunda ne anlama geldiğini açıklayınız.", "Write the acceptance condition as an absolute value inequality and explain what it means on the number line.", "Schreibe die Annahmebedingung als Betragsungleichung und erkläre ihre Bedeutung auf der Zahlengeraden."],
      ["|x − {h}| ≤ {=t/10}. x noktasının {h} noktasına uzaklığı en fazla {=t/10} birimdir; çözüm [{=h-t/10}, {=h+t/10}] kapalı aralığıdır.", "|x − {h}| ≤ {=t/10}. The distance of x from {h} is at most {=t/10}; the solution is the closed interval [{=h-t/10}, {=h+t/10}].", "|x − {h}| ≤ {=t/10}. Der Abstand von x zu {h} ist höchstens {=t/10}; Lösung ist das Intervall [{=h-t/10}, {=h+t/10}]."],
      [["Eşitsizliği doğru yazar.", "Writes the inequality correctly.", "Schreibt die Ungleichung richtig."], ["Uzaklık yorumunu ve aralığı verir.", "Gives the distance meaning and the interval.", "Nennt Abstandsdeutung und Intervall."]]),
  ];
  const civF = (v, f) => tablo(f, [78, 44, 44, 44, 44, 44], [[L(f, "cıvata", "bolt", "Schraube"), "1", "2", "3", "4", "5"], [L(f, "boy (mm)", "length (mm)", "Länge (mm)"), ...[v.e1, v.e2, v.e3, v.e4, v.e5].map((e) => f.n((10 * v.h + e) / 10))]]);

  const dolV = { a: { min: -6, max: 6 }, r: { min: 2, max: 4 }, lo: "a - r", hi: "a + r", k1: { min: -8, max: 8 }, k2: { min: -8, max: 8 }, k3: { min: -8, max: 8 }, k4: { min: -8, max: 8 }, k5: { min: -8, max: 8 } };
  const dolW = ["(abs(k1) > r) + (abs(k2) > r) + (abs(k3) > r) + (abs(k4) > r) + (abs(k5) > r) >= 1", "(abs(k1) > r) + (abs(k2) > r) + (abs(k3) > r) + (abs(k4) > r) + (abs(k5) > r) <= 4"];
  const dolS = "(abs(k1) > r) + (abs(k2) > r) + (abs(k3) > r) + (abs(k4) > r) + (abs(k5) > r)";
  const dolP = [
    num(1, "°C", "a", ["Uygun aralığın tam ortasındaki sıcaklık kaç °C'dir?", "What temperature lies exactly in the middle of the allowed range, in °C?", "Welche Temperatur liegt genau in der Mitte des zulässigen Bereichs (°C)?"], ["Orta nokta ({lo} + ({hi})) ÷ 2 = {a}.", "Midpoint ({lo} + ({hi})) ÷ 2 = {a}.", "Mitte ({lo} + ({hi})) ÷ 2 = {a}."]),
    num(1, "°C", "r", ["Aralık |x − a| ≤ b biçiminde yazılırsa b kaç olur?", "If the range is written as |x − a| ≤ b, what is b?", "Wird der Bereich als |x − a| ≤ b geschrieben, wie groß ist b?"], ["b = ({hi} − ({lo})) ÷ 2 = {r}.", "b = ({hi} − ({lo})) ÷ 2 = {r}.", "b = ({hi} − ({lo})) ÷ 2 = {r}."]),
    num(2, "", dolS, ["Tablodaki ölçümlerin kaç tanesi uygun aralığın dışındadır?", "How many readings in the table are outside the allowed range?", "Wie viele Messwerte der Tabelle liegen außerhalb des Bereichs?"], ["[{lo}, {hi}] aralığında olmayan ölçümler sayılır.", "Count the readings not in [{lo}, {hi}].", "Gezählt werden die Werte außerhalb von [{lo}, {hi}]."]),
    num(2, "°C", "max(max(abs(k1), abs(k2)), max(abs(k3), max(abs(k4), abs(k5))))", ["Ölçümlerin aralığın orta değerinden en büyük sapması kaç °C'dir?", "What is the largest deviation of a reading from the middle value, in °C?", "Wie groß ist die größte Abweichung eines Werts von der Mitte (°C)?"], ["Her ölçüm için |x − a| hesaplanır; en büyüğü alınır.", "Compute |x − a| for each reading and take the largest.", "Für jeden Wert |x − a| berechnen und das Größte nehmen."], { partial: [{ points: 1, text: T("Farkları mutlak değerle hesaplar.", "Computes the differences with absolute value.", "Berechnet die Differenzen mit Betrag.") }] }),
    metin(["Bir teknisyen \"Ölçüm aralığın üst sınırından yüksekse de alt sınırından düşükse de tek bir eşitsizlikle yakalayabilirim.\" diyor. Bu eşitsizliği yazıp doğruluğunu açıklayınız.", "A technician says: \"With a single inequality I can catch readings above the upper limit and below the lower limit.\" Write it and explain why it works.", "Ein Techniker sagt: \"Mit einer einzigen Ungleichung erfasse ich Werte über der oberen und unter der unteren Grenze.\" Schreibe sie und erkläre."],
      ["Orta değer {a}, yarı genişlik {r} olduğundan uygun olmayan ölçümler |x − a| > b, yani a = {a} ve b = {r} ile bulunur. Mutlak değer iki yöndeki uzaklığı birlikte ölçtüğü için x > {hi} ve x < {lo} durumlarını birden kapsar.", "With middle {a} and half-width {r}, unsuitable readings satisfy |x − a| > b with a = {a}, b = {r}. Absolute value measures distance in both directions, so it covers x > {hi} and x < {lo} at once.", "Mit Mitte {a} und halber Breite {r} gilt für unzulässige Werte |x − a| > b mit a = {a}, b = {r}. Der Betrag misst den Abstand in beide Richtungen und erfasst x > {hi} und x < {lo} zugleich."],
      [["Doğru eşitsizliği yazar.", "Writes the correct inequality.", "Schreibt die richtige Ungleichung."], ["İki yönü birlikte kapsadığını açıklar.", "Explains that both sides are covered.", "Erklärt, dass beide Seiten erfasst sind."]]),
  ];
  const dolF = (v, f) => { const s = f.svg(320, 102); s.add(f.text(160, 14, L(f, "uygun aralık: ", "allowed range: ", "zulässig: ") + "[" + eksi(f, v.lo) + " °C; " + eksi(f, v.hi) + " °C]", { size: 12, cls: "b" }), f.table(10, 30, [70, 46, 46, 46, 46, 46], 30, [[L(f, "saat", "hour", "Uhr"), "08", "10", "12", "14", "16"], ["°C", ...[v.k1, v.k2, v.k3, v.k4, v.k5].map((k) => eksi(f, v.a + k))]])); return s; };

  const yolV = { p: { min: 2, max: 9 }, m: { min: 2, max: 8 }, d: "3 * m", q: "p + d" };
  const yolP = [
    num(1, "km", "d", ["İki durak arasındaki uzaklık kaç km'dir?", "How far apart are the two stops, in km?", "Wie weit sind die beiden Haltestellen voneinander entfernt (km)?"], ["|{q} − {p}| = {d} km.", "|{q} − {p}| = {d} km.", "|{q} − {p}| = {d} km."]),
    num(1, "", "(p + q) / 2", ["İki durağa eşit uzaklıktaki noktaya büfe kurulacaktır. Büfe kaçıncı kilometrededir?", "A kiosk is built at equal distance from both stops. At which kilometre?", "Ein Kiosk steht gleich weit von beiden Haltestellen. Bei welchem Kilometer?"], ["|x − {p}| = |x − {q}| ise x = ({p} + {q}) ÷ 2 = {=(p+q)/2}.", "|x − {p}| = |x − {q}| gives x = ({p} + {q}) ÷ 2 = {=(p+q)/2}.", "|x − {p}| = |x − {q}| ergibt x = ({p} + {q}) ÷ 2 = {=(p+q)/2}."]),
    num(2, "", "p + 2 * m", ["Duraklar arasında, A'ya uzaklığı B'ye uzaklığının 2 katı olan nokta kaçıncı kilometrededir?", "Between the stops, which kilometre is twice as far from A as from B?", "Welcher Kilometer zwischen den Haltestellen ist doppelt so weit von A wie von B entfernt?"], ["x − {p} = 2 · ({q} − x) eşitliğinden x = {=p+2*m}.", "x − {p} = 2 · ({q} − x) gives x = {=p+2*m}.", "x − {p} = 2 · ({q} − x) ergibt x = {=p+2*m}."]),
    num(2, "", "q + d", ["Aynı koşulu (|x − {p}| = 2 · |x − {q}|) sağlayan, B'nin ilerisindeki nokta kaçıncı kilometrededir?", "Which point beyond B also satisfies |x − {p}| = 2 · |x − {q}|?", "Welcher Punkt hinter B erfüllt ebenfalls |x − {p}| = 2 · |x − {q}|?"], ["x > {q} için x − {p} = 2 · (x − {q}) ve x = {=q+d}.", "For x > {q}: x − {p} = 2 · (x − {q}), so x = {=q+d}.", "Für x > {q}: x − {p} = 2 · (x − {q}), also x = {=q+d}."], { partial: [{ points: 1, text: T("B'nin ilerisi için doğru denklemi kurar.", "Sets up the correct equation beyond B.", "Stellt für die Strecke hinter B die richtige Gleichung auf.") }] }),
    metin(["A ve B'ye uzaklıkları toplamının en küçük olduğu noktaların neden bir tek nokta olmadığını mutlak değerle açıklayınız.", "Using absolute value, explain why the smallest sum of distances to A and B is not attained at only one point.", "Erkläre mit dem Betrag, warum die kleinste Abstandssumme zu A und B nicht nur an einem Punkt erreicht wird."],
      ["{p} ≤ x ≤ {q} için |x − {p}| + |x − {q}| = (x − {p}) + ({q} − x) = {d} sabittir; dışarıda toplam {d} sayısından büyüktür. Bu yüzden aralıktaki her nokta en küçük toplamı verir.", "For {p} ≤ x ≤ {q}, |x − {p}| + |x − {q}| = (x − {p}) + ({q} − x) = {d} is constant; outside the sum is larger than {d}. So every point of the interval gives the minimum.", "Für {p} ≤ x ≤ {q} ist |x − {p}| + |x − {q}| = (x − {p}) + ({q} − x) = {d} konstant; außerhalb ist die Summe größer. Also liefert jeder Punkt des Intervalls das Minimum."],
      [["Aralıkta toplamın sabit olduğunu gösterir.", "Shows the sum is constant between the stops.", "Zeigt die konstante Summe zwischen den Haltestellen."], ["Dışarıda toplamın büyüdüğünü belirtir.", "States the sum grows outside.", "Sagt, dass die Summe außerhalb wächst."]]),
  ];
  const yolF = (v, f) => { const s = f.svg(320, 92), X = (k) => 50 + (220 * (k - v.p)) / v.d;
    s.add(f.line(14, 46, 306, 46, "ln thick"));
    [[v.p, "A"], [v.q, "B"]].forEach(([k, n]) => { s.add(f.circle(X(k), 46, 5, "dot"), yaz(f, X(k), 24, n), f.text(X(k), 66, "km " + f.n(k), { size: 11 })); });
    return s; };

  const tarV = { m: { values: [3, 4, 5, 6, 8] }, e: { values: [1, 2] }, e2: { values: [2, 3, 4] }, s: { values: [1, 2, 3] }, n: { min: 4, max: 9 }, r1: "10 * m", r2: "10 * m + s" };
  const tarW = ["e2 > e", "s < e + e2", "s > e2 - e"];
  const tarP = [
    num(1, "kg", "(r1 + e) / 10", ["Birinci terazi {=r1/10} kg gösterirken kolinin gerçek kütlesi en fazla kaç kg olabilir?", "Scale 1 reads {=r1/10} kg. What is the largest possible true mass, in kg?", "Waage 1 zeigt {=r1/10} kg. Wie groß kann die wahre Masse höchstens sein (kg)?"], ["|x − {=r1/10}| ≤ {=e/10} olduğundan x ≤ {=(r1+e)/10}.", "|x − {=r1/10}| ≤ {=e/10}, so x ≤ {=(r1+e)/10}.", "|x − {=r1/10}| ≤ {=e/10}, also x ≤ {=(r1+e)/10}."]),
    num(2, "kg", "(r2 - e2) / 10", ["Aynı koli iki terazide de tartılmıştır. İki sonuçla da uyuşan en küçük gerçek kütle kaç kg'dır?", "The same parcel was weighed on both scales. What is the smallest true mass consistent with both readings, in kg?", "Dasselbe Paket wurde auf beiden Waagen gewogen. Welche kleinste wahre Masse passt zu beiden Anzeigen (kg)?"], ["İki aralığın kesişimi [max({=(r1-e)/10}; {=(r2-e2)/10}), min({=(r1+e)/10}; {=(r2+e2)/10})]; alt uç {=max(r1-e,r2-e2)/10}.", "The intersection of both intervals starts at {=max(r1-e,r2-e2)/10}.", "Der Schnitt beider Intervalle beginnt bei {=max(r1-e,r2-e2)/10}."]),
    num(2, "kg", "(min(r1 + e, r2 + e2) - max(r1 - e, r2 - e2)) / 10", ["İki sonuçla uyuşan kütle değerlerinin oluşturduğu aralığın uzunluğu kaç kg'dır?", "How long is the interval of masses consistent with both readings, in kg?", "Wie lang ist das Intervall der zu beiden Anzeigen passenden Massen (kg)?"], ["{=min(r1+e,r2+e2)/10} − {=max(r1-e,r2-e2)/10} = {=(min(r1+e,r2+e2)-max(r1-e,r2-e2))/10}.", "{=min(r1+e,r2+e2)/10} − {=max(r1-e,r2-e2)/10} = {=(min(r1+e,r2+e2)-max(r1-e,r2-e2))/10}.", "{=min(r1+e,r2+e2)/10} − {=max(r1-e,r2-e2)/10} = {=(min(r1+e,r2+e2)-max(r1-e,r2-e2))/10}."], { partial: [{ points: 1, text: T("İki aralığı ayrı ayrı yazar.", "Writes both intervals.", "Schreibt beide Intervalle auf.") }] }),
    num(2, "kg", "n * (r1 + e) / 10", ["Birinci terazide ayrı ayrı her biri {=r1/10} kg gösteren {n} koli bir araca yükleniyor. Toplam yük en fazla kaç kg olabilir?", "{n} parcels, each reading {=r1/10} kg on scale 1, are loaded. What is the largest possible total load, in kg?", "{n} Pakete, die auf Waage 1 je {=r1/10} kg anzeigen, werden verladen. Wie groß kann die Gesamtlast höchstens sein (kg)?"], ["{n} · {=(r1+e)/10} = {=n*(r1+e)/10} kg.", "{n} · {=(r1+e)/10} = {=n*(r1+e)/10} kg.", "{n} · {=(r1+e)/10} = {=n*(r1+e)/10} kg."]),
    metin(["İki terazinin gösterdiği değerlerin farkı {=s/10} kg'dır. Fark kaç kg'dan büyük olsaydı terazilerden en az birinin hata payı dışında olduğu söylenebilirdi? Açıklayınız.", "The two readings differ by {=s/10} kg. How large would the difference have to be to conclude that at least one scale is outside its error limit? Explain.", "Die Anzeigen unterscheiden sich um {=s/10} kg. Ab welchem Unterschied wäre sicher, dass mindestens eine Waage außerhalb ihrer Fehlergrenze liegt? Erkläre."],
      ["Gerçek kütle x ise |{=r1/10} − x| ≤ {=e/10} ve |{=r2/10} − x| ≤ {=e2/10}. Bu durumda iki gösterge arası en fazla {=e/10} + {=e2/10} = {=(e+e2)/10} kg olabilir. Fark {=(e+e2)/10} kg'dan büyükse aralıklar kesişmez.", "With true mass x, |{=r1/10} − x| ≤ {=e/10} and |{=r2/10} − x| ≤ {=e2/10}, so the readings differ by at most {=(e+e2)/10} kg. A larger difference means the intervals do not meet.", "Ist x die wahre Masse, so gilt |{=r1/10} − x| ≤ {=e/10} und |{=r2/10} − x| ≤ {=e2/10}; die Anzeigen unterscheiden sich also höchstens um {=(e+e2)/10} kg. Ein größerer Unterschied heißt: Die Intervalle schneiden sich nicht."],
      [["Sınırın iki hata payının toplamı olduğunu bulur.", "Finds the limit as the sum of the two errors.", "Findet als Grenze die Summe der Fehler."], ["Aralıkların kesişmemesiyle gerekçelendirir.", "Justifies with disjoint intervals.", "Begründet mit disjunkten Intervallen."]]),
  ];
  const tarF = (v, f) => { const s = f.svg(320, 132);
    [[20, v.r1, v.e, "1"], [180, v.r2, v.e2, "2"]].forEach(([x, r, e, n]) => { s.add(f.rect(x + 34, 8, 52, 34, "liq2"), f.rect(x + 34, 8, 52, 34, "ln"), f.rect(x, 42, 120, 46, "obj", 6), f.rect(x + 26, 52, 68, 26, "thead", 3), f.text(x + 60, 65, f.n(r / 10) + " kg", { size: 13, cls: "b" }), f.text(x + 60, 104, L(f, n + ". terazi", "scale " + n, "Waage " + n), { size: 12, cls: "b" }), f.text(x + 60, 121, L(f, "hata en çok ", "error at most ", "Fehler max. ") + f.n(e / 10) + " kg", { size: 11 })); });
    return s; };

  const tahV = { c: { min: 120, max: 180 }, u: { min: 6, max: 20 }, g1: "c - u", g2: "c + u", w: { min: 1, max: 4 }, g3: "c + u + 5 * w", k: { values: [2, 3, 4] }, v: { min: 2, max: 5 }, g4: "c - v" };
  const tahW = ["u > v + 3", "g3 != g2"];
  const tahP = [
    num(2, "", "c", ["Ayşe ve Burak'ın hataları eşit olduğuna göre kavanozdaki gerçek bilye sayısı kaçtır?", "Ayşe and Burak have equal errors. How many marbles are really in the jar?", "Ayşe und Burak haben gleich große Fehler. Wie viele Murmeln sind wirklich im Glas?"], ["|x − {g1}| = |x − {g2}| ise x = ({g1} + {g2}) ÷ 2 = {c}.", "|x − {g1}| = |x − {g2}| gives x = ({g1} + {g2}) ÷ 2 = {c}.", "|x − {g1}| = |x − {g2}| ergibt x = ({g1} + {g2}) ÷ 2 = {c}."]),
    num(1, "", "u", ["Ayşe'nin hatası kaç bilyedir?", "By how many marbles is Ayşe off?", "Um wie viele Murmeln liegt Ayşe daneben?"], ["|{g1} − {c}| = {u}.", "|{g1} − {c}| = {u}.", "|{g1} − {c}| = {u}."]),
    num(2, "", "v", ["Yarışmayı kazanan (hatası en küçük olan) kişinin hatası kaç bilyedir?", "What is the winner's error (the smallest one), in marbles?", "Wie groß ist der Fehler des Siegers (der kleinste), in Murmeln?"], ["Hatalar: {u}, {u}, {=u+5*w}, {v}; en küçüğü {v}.", "Errors: {u}, {u}, {=u+5*w}, {v}; the smallest is {v}.", "Fehler: {u}, {u}, {=u+5*w}, {v}; der kleinste ist {v}."]),
    num(2, "", "100 - k * (u + 5 * w)", ["Her katılımcıya 100 − {k} · |tahmin − gerçek| puan veriliyor. Ceren kaç puan alır?", "Each player scores 100 − {k} · |guess − actual|. How many points does Ceren get?", "Jeder erhält 100 − {k} · |Schätzung − wahr| Punkte. Wie viele Punkte erhält Ceren?"], ["100 − {k} · {=u+5*w} = {=100-k*(u+5*w)}.", "100 − {k} · {=u+5*w} = {=100-k*(u+5*w)}.", "100 − {k} · {=u+5*w} = {=100-k*(u+5*w)}."], { partial: [{ points: 1, text: T("Ceren'in hatasını doğru bulur.", "Finds Ceren's error.", "Bestimmt Cerens Fehler.") }] }),
    metin(["Yalnız Ayşe'nin hatasının {u} olduğu bilinseydi gerçek sayı kesin bulunabilir miydi? Açıklayınız.", "If we only knew that Ayşe's error is {u}, could the true number be determined? Explain.", "Wüsste man nur, dass Ayşes Fehler {u} beträgt: Wäre die wahre Anzahl eindeutig? Erkläre."],
      ["Hayır. |x − {g1}| = {u} denkleminin iki çözümü vardır: x = {=g1-u} ve x = {=g1+u}. Hangisi olduğunu belirlemek için ikinci bir bilgi gerekir.", "No. |x − {g1}| = {u} has two solutions, x = {=g1-u} and x = {=g1+u}. A second piece of information is needed.", "Nein. |x − {g1}| = {u} hat zwei Lösungen, x = {=g1-u} und x = {=g1+u}. Es braucht eine weitere Angabe."],
      [["İki çözümü yazar.", "Writes both solutions.", "Nennt beide Lösungen."], ["Tek başına yeterli olmadığı sonucuna varır.", "Concludes it is not enough on its own.", "Folgert, dass die Angabe nicht genügt."]]),
  ];
  const tahF = (v, f) => tablo(f, [78, 56, 56, 56, 56], [[L(f, "kişi", "player", "Person"), "Ayşe", "Burak", "Ceren", "Deniz"], [L(f, "tahmin", "guess", "Tipp"), f.n(v.g1), f.n(v.g2), f.n(v.g3), f.n(v.g4)]]);

  kayit("yazili-mat-9-mutlak-tolerans", "mat-mutlak", 2, [
    { vars: civV, where: civW, parts: civP, figure: civF, text: gir("Bir atölyede boyu {h} mm olması gereken cıvatalar denetleniyor. Hedeften sapması en fazla {=t/10} mm olan cıvatalar kabul ediliyor. Tabloda beş cıvatanın ölçülen boyu verilmiştir.", "A workshop checks bolts that should be {h} mm long. A bolt is accepted if it deviates from the target by at most {=t/10} mm. The table lists five measured lengths.", "In einer Werkstatt werden Schrauben mit Solllänge {h} mm geprüft. Angenommen werden Schrauben mit höchstens {=t/10} mm Abweichung. Die Tabelle zeigt fünf Messungen.") },
    { vars: dolV, where: dolW, parts: dolP, figure: dolF, text: gir("Bir laboratuvar dolabının sıcaklığı belirli bir aralıkta kalmalıdır. Uygun aralık ve gün içinde okunan beş değer şekilde verilmiştir.", "The temperature of a laboratory cabinet must stay within a range. The figure shows the range and five readings taken during the day.", "Die Temperatur eines Laborschranks muss in einem Bereich bleiben. Die Abbildung zeigt den Bereich und fünf Messwerte des Tages.") },
    { vars: yolV, parts: yolP, figure: yolF, text: gir("Düz bir yolda A durağı {p}. kilometrede, B durağı {q}. kilometrededir.", "On a straight road stop A is at kilometre {p} and stop B at kilometre {q}.", "An einer geraden Straße liegt Haltestelle A bei Kilometer {p}, Haltestelle B bei Kilometer {q}.") },
    { vars: tarV, where: tarW, parts: tarP, figure: tarF, text: gir("Bir kargo şubesindeki iki terazinin hata payları farklıdır: gösterdikleri değer ile gerçek kütle arasındaki fark, şekilde yazılan sınırı aşmaz.", "Two scales at a parcel office have different error limits: the reading differs from the true mass by no more than the value shown.", "Zwei Waagen einer Paketstelle haben verschiedene Fehlergrenzen: Anzeige und wahre Masse unterscheiden sich höchstens um den angegebenen Wert.") },
    { vars: tahV, where: tahW, parts: tahP, figure: tahF, text: gir("Bir şenlikte kavanozdaki bilye sayısını tahmin etme yarışması yapılıyor. Dört kişinin tahmini tabloda verilmiştir; hata, tahmin ile gerçek sayı arasındaki uzaklıktır.", "At a fair, people guess the number of marbles in a jar. The table shows four guesses; the error is the distance between guess and true number.", "Bei einem Fest wird die Anzahl der Murmeln in einem Glas geschätzt. Die Tabelle zeigt vier Schätzungen; der Fehler ist der Abstand zwischen Schätzung und wahrer Anzahl.") },
  ]);

  // ---------- 8) Pisagor ve benzerlikle cisimler ----------
  const UCB = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17]];
  const kutu3 = (x, y, z) => [x + 0.45 * y, z + 0.32 * y]; // eğik izdüşüm (x sağ, y derinlik, z yukarı)
  const SEKIL8 = [
    (v, f) => { const n = v.n, P = { A: [0, 0] }, poly = ["A"]; for (let i = 0; i < n; i++) { P["u" + i] = [i * v.a, (i + 1) * v.b]; P["v" + i] = [(i + 1) * v.a, (i + 1) * v.b]; poly.push("u" + i, "v" + i); }
      P.z = [n * v.a, 0]; poly.push("z"); const g = 60, c = Math.hypot(v.a, v.b), ux = (v.a / c) * v.e, uy = (v.b / c) * v.e; P.K = [-ux, v.b + g - uy]; P.M = [n * v.a + ux, (n + 1) * v.b + g + uy]; P.K0 = [0, v.b + g]; P.M0 = [n * v.a, (n + 1) * v.b + g];
      const ad = {}; Object.keys(P).forEach((k) => (ad[k] = 0));
      return geo(f, { h: 180, P, ad, poly: [[poly, "liq"]], seg: [["K", "M", "ln thick"], ["u0", "K0"], ["v" + (n - 1), "M0"], ...poly.map((p, i) => [p, poly[(i + 1) % poly.length]])], dik: [],
        boy: [["K", "K0", f.n(v.e) + " cm"], ["M0", "M", f.n(v.e) + " cm"], ["u2", "v2", f.n(v.a) + " cm"], ["A", "u0", f.n(v.b) + " cm"]], yazi: [[n * v.a * 0.42, (n + 1) * v.b + g * 1.05, L(f, "tırabzan", "handrail", "Handlauf")]] }); },
    (v, f) => { const p = 3 * v.k, q = 4 * v.k, A = kutu3, P = { a: A(0, 0, 0), b: A(v.w - p, 0, 0), c: A(v.w, q, 0), d: A(v.w, v.d, 0), e: A(0, 0, v.h), ff: A(v.w - p, 0, v.h), g: A(v.w, q, v.h), h: A(v.w, v.d, v.h), i: A(0, v.d, v.h), K: A(v.w, 0, 0), L: A(v.w, 0, v.h) };
      const ad = {}; Object.keys(P).forEach((k) => (ad[k] = 0));
      return geo(f, { h: 170, P, ad, poly: [[["a", "b", "ff", "e"]], [["c", "d", "h", "g"]], [["e", "ff", "g", "h", "i"]], [["b", "c", "g", "ff"], "liq2"]], seg: [["b", "K", "dash"], ["K", "c", "dash"], ["ff", "L", "dash"], ["L", "g", "dash"], ["K", "L", "dash"]],
        boy: [["a", "b", f.n(v.w - p) + " cm"], ["b", "K", f.n(p) + " cm"], ["K", "c", f.n(q) + " cm"], ["c", "d", f.n(v.d - q) + " cm"], ["a", "e", f.n(v.h) + " cm"]] }); },
    (v, f) => { const A = kutu3, w = 2 * v.k, P = { a: A(0, 0, 0), b: A(w, 0, 0), c: A(w, w, 0), d: A(0, w, 0), T: A(v.k, v.k, v.hh), O: A(v.k, v.k, 0), M: A(v.k, 0, 0) };
      const ad = {}; Object.keys(P).forEach((k) => (ad[k] = 0));
      return geo(f, { h: 170, P, ad, poly: [[["a", "b", "T"], "liq"], [["b", "c", "T"], "liq2"]], seg: [["c", "d", "dash"], ["d", "a", "dash"], ["d", "T", "dash"], ["T", "O", "dash"], ["O", "M", "dash"], ["T", "M", "ln thick"]],
        boy: [["a", "b", f.n(w) + " cm"]], yazi: [[P.O[0] + w * 0.09, P.O[1] + v.hh * 0.45, f.n(v.hh) + " cm"]] }); },
    (v, f) => { const A = kutu3, W = 2 * v.A, w = 2 * v.B, o = v.A - v.B, P = { a: A(0, 0, 0), b: A(W, 0, 0), c: A(W, W, 0), d: A(0, W, 0), e: A(o, o, v.hh), ff: A(o + w, o, v.hh), g: A(o + w, o + w, v.hh), h: A(o, o + w, v.hh) };
      const ad = {}; Object.keys(P).forEach((k) => (ad[k] = 0));
      return geo(f, { h: 160, P, ad, poly: [[["a", "b", "ff", "e"], "liq"], [["b", "c", "g", "ff"], "liq2"], [["e", "ff", "g", "h"]]], seg: [["c", "d", "dash"], ["d", "a", "dash"], ["d", "h", "dash"]], boy: [["a", "b", f.n(W) + " cm"], ["e", "ff", f.n(w) + " cm", -1]], yazi: [[(P.c[0] + P.g[0]) / 2 + W * 0.3, v.hh * 0.75, L(f, "yükseklik ", "height ", "Höhe ") + f.n(v.hh) + " cm"]] }); },
    (v, f) => { const R = v.R, H = v.H, t = v.j / v.n, ry = R * 0.22, P = { S: [0, H], a: [-R, 0], b: [R, 0], c: [-R * t, H * (1 - t)], d: [R * t, H * (1 - t)], O: [0, 0], g: [0, -ry], m: [0, H * (1 - t)] };
      const ad = {}; Object.keys(P).forEach((k) => (ad[k] = 0));
      const s = geo(f, { h: 180, P, ad, poly: [[["a", "b", "d", "c"], "liq"]], seg: [["S", "a"], ["S", "b"], ["a", "b", "dash"], ["c", "d"], ["S", "O", "dash"]], boy: [["O", "b", f.n(R) + " cm"]],
        yazi: [[R * 0.13, H * (1 - t * 0.6), f.n(H * t) + " cm"], [-R * 0.95, H * 0.6, "h = " + f.n(H) + " cm"], [(R * (1 + t)) / 2 + R * 0.16, (H * (1 - t)) / 2, "?"]] });
      return s; },
  ];
  const q8 = K({ i: { min: 1, max: 4 }, a: "pick(i, 30, 24, 36, 40)", b: "pick(i, 16, 10, 15, 9)", c: "pick(i, 34, 26, 39, 41)", n: { min: 4, max: 9 }, e: { values: [20, 30] }, x: "n * c + 2 * e", d1: "n * c", d2: "n * (a + b) + 2 * e", d3: "n * c + e", d4: "c + 2 * e" }, [],
    T("Basamak genişliği {a} cm, basamak yüksekliği {b} cm olan {n} özdeş basamaklı bir merdivene tırabzan yapılacaktır. Tırabzanın eğik kısmı yatayda {n} basamak genişliği, düşeyde {n} basamak yüksekliği kadar ilerler; bu kısmın iki ucuna {e} cm'lik birer parça eklenir. Tırabzanın toplam boyu kaç cm'dir?",
      "A handrail is made for a staircase of {n} identical steps with tread {a} cm and rise {b} cm. Its slanted part runs {n} treads horizontally and {n} rises vertically; a piece of {e} cm is added at each end. What is the total length of the handrail, in cm?",
      "Für eine Treppe mit {n} gleichen Stufen (Auftritt {a} cm, Steigung {b} cm) wird ein Handlauf gebaut. Sein schräger Teil reicht waagerecht über {n} Auftritte und senkrecht über {n} Steigungen; an beiden Enden kommt ein Stück von {e} cm hinzu. Wie lang ist der Handlauf insgesamt (cm)?"),
    T(["Bir basamağın eğik uzunluğu √({a}² + {b}²) = {c} cm.", "Toplam {n} · {c} + 2 · {e} = {x} cm."], ["Slant length per step: √({a}² + {b}²) = {c} cm.", "Total {n} · {c} + 2 · {e} = {x} cm."], ["Schräge Länge je Stufe: √({a}² + {b}²) = {c} cm.", "Insgesamt {n} · {c} + 2 · {e} = {x} cm."]));
  add({
    id: "mat-9-pisagor-uzay", topic: "mat-kati", level: 3, ...q8,
    scenarios: [
      {},
      K({ k: { min: 1, max: 3 }, w: { min: 12, max: 20 }, d: { min: 14, max: 22 }, h: { min: 5, max: 12 }, T0: "2 * (w * d + w * h + d * h)", x: "T0 - 12 * k * k - 7 * k * h + 5 * k * h", d1: "T0", d2: "T0 - 12 * k * k", d3: "T0 - 12 * k * k - 7 * k * h", d4: "T0 - 6 * k * k - 2 * k * h" }, ["w > 3 * k + 5", "d > 4 * k + 5"],
        T("Boyutları {w} cm, {d} cm ve {h} cm olan dikdörtgenler prizması biçimindeki bir tahta bloğun düşey bir ayrıtı, şekildeki gibi düzlemsel bir kesimle atılıyor. Kesim, köşeden {=3*k} cm ve {=4*k} cm uzaklıktaki noktalardan geçiyor. Kalan cismin yüzey alanı kaç cm²'dir?",
          "A wooden rectangular block measuring {w} cm, {d} cm and {h} cm has one vertical edge cut off by a flat cut through points {=3*k} cm and {=4*k} cm from the corner. What is the surface area of the remaining solid, in cm²?",
          "Von einem quaderförmigen Holzblock mit {w} cm, {d} cm und {h} cm wird eine senkrechte Kante durch einen ebenen Schnitt abgetrennt, der {=3*k} cm bzw. {=4*k} cm von der Ecke verläuft. Wie groß ist die Oberfläche des Restkörpers (cm²)?"),
        T(["Yeni yüzün genişliği √({=3*k}² + {=4*k}²) = {=5*k} cm, alanı {=5*k*h} cm².", "Atılan: iki taban üçgeni {=12*k*k} cm² ve iki yan şerit {=7*k*h} cm².", "{T0} − {=12*k*k} − {=7*k*h} + {=5*k*h} = {x} cm²."],
          ["The new face is √({=3*k}² + {=4*k}²) = {=5*k} cm wide, area {=5*k*h} cm².", "Lost: two base triangles {=12*k*k} cm² and two side strips {=7*k*h} cm².", "{T0} − {=12*k*k} − {=7*k*h} + {=5*k*h} = {x} cm²."],
          ["Die neue Fläche ist √({=3*k}² + {=4*k}²) = {=5*k} cm breit, {=5*k*h} cm².", "Weg: zwei Grunddreiecke {=12*k*k} cm² und zwei Seitenstreifen {=7*k*h} cm².", "{T0} − {=12*k*k} − {=7*k*h} + {=5*k*h} = {x} cm²."])),
      K({ i: { min: 1, max: 4 }, m: { min: 1, max: 4 }, k0: "pick(i, 3, 4, 5, 8)", h0: "pick(i, 4, 3, 12, 15)", s0: "pick(i, 5, 5, 13, 17)", k: "m * k0", hh: "m * h0", s: "m * s0", x: "4 * k * s", d1: "4 * k * hh", d2: "2 * k * s", d3: "4 * k * s + 4 * k * k", d4: "8 * k * s" }, ["k <= 24", "hh <= 45"],
        T("Tabanının bir kenarı {=2*k} cm ve yüksekliği {hh} cm olan kare piramit biçimindeki bir çatı modelinin yalnız dört yan yüzü boyanacaktır. Boyanacak alan kaç cm²'dir?",
          "A model roof is a square pyramid with base side {=2*k} cm and height {hh} cm. Only its four side faces are to be painted. What area is painted, in cm²?",
          "Ein Dachmodell ist eine quadratische Pyramide mit Grundkante {=2*k} cm und Höhe {hh} cm. Nur die vier Seitenflächen werden bemalt. Wie groß ist die bemalte Fläche (cm²)?"),
        T(["Yan yüz yüksekliği √({k}² + {hh}²) = {s} cm.", "Alan 4 · {=2*k} · {s} ÷ 2 = {x} cm²."], ["Slant height √({k}² + {hh}²) = {s} cm.", "Area 4 · {=2*k} · {s} ÷ 2 = {x} cm²."], ["Seitenhöhe √({k}² + {hh}²) = {s} cm.", "Fläche 4 · {=2*k} · {s} ÷ 2 = {x} cm²."])),
      K({ i: { min: 1, max: 4 }, m: { min: 1, max: 3 }, o0: "pick(i, 3, 4, 5, 8)", h0: "pick(i, 4, 3, 12, 15)", s0: "pick(i, 5, 5, 13, 17)", o: "m * o0", hh: "m * h0", s: "m * s0", B: { min: 4, max: 10 }, A: "B + o", x: "4 * (A + B) * s", d1: "4 * (A + B) * hh", d2: "8 * A * s", d3: "(A + B) * s", d4: "4 * (A + B) * s + 4 * A * A + 4 * B * B" }, ["o <= 16", "hh <= 36", "hh >= o"],
        T("Bir abajurun kare tabanlarından alttakinin bir kenarı {=2*A} cm, üsttekinin bir kenarı {=2*B} cm ve iki taban arasındaki dik uzaklık {hh} cm'dir. Abajurun dört yan yüzü özdeş ikizkenar yamuktur. Yan yüzleri kaplamak için kaç cm² kumaş gerekir?",
          "A lampshade has a lower square of side {=2*A} cm and an upper square of side {=2*B} cm, {hh} cm apart. Its four side faces are congruent isosceles trapeziums. How many cm² of fabric cover the side faces?",
          "Ein Lampenschirm hat unten ein Quadrat mit Seite {=2*A} cm, oben eines mit {=2*B} cm, im Abstand {hh} cm. Die vier Seitenflächen sind kongruente gleichschenklige Trapeze. Wie viele cm² Stoff bedecken die Seiten?"),
        T(["Yan yüz yüksekliği √(({A} − {B})² + {hh}²) = {s} cm.", "Bir yamuk ({=2*A} + {=2*B}) ÷ 2 · {s}; dördü {x} cm²."], ["Slant height √(({A} − {B})² + {hh}²) = {s} cm.", "One trapezium is ({=2*A} + {=2*B}) ÷ 2 · {s}; four give {x} cm²."], ["Seitenhöhe √(({A} − {B})² + {hh}²) = {s} cm.", "Ein Trapez: ({=2*A} + {=2*B}) ÷ 2 · {s}; vier ergeben {x} cm²."])),
      K({ i: { min: 1, max: 4 }, m: { min: 1, max: 3 }, n: { values: [3, 4, 5] }, j: { min: 1, max: 3 }, R0: "pick(i, 3, 4, 5, 8)", H0: "pick(i, 4, 3, 12, 15)", l0: "pick(i, 5, 5, 13, 17)", R: "m * n * R0", H: "m * n * H0", l: "m * n * l0", x: "l * (n - j) / n", d1: "l * j / n", d2: "l", d3: "H * (n - j) / n", d4: "R * (n - j) / n" }, ["j < n", "H <= 90", "R <= 60", "n != 2 * j", "R0 != H0"],
        T("Taban yarıçapı {R} cm, yüksekliği {H} cm olan koni biçimindeki bir külah, tepesinden {=H*j/n} cm aşağıdan tabana paralel kesiliyor ve üstteki küçük koni atılıyor. Kalan parçanın yan yüzeyindeki eğik kenar (ana doğru parçası) kaç cm'dir?",
          "A cone-shaped funnel has base radius {R} cm and height {H} cm. It is cut parallel to the base {=H*j/n} cm below the tip and the small cone is removed. How long is the slant side of the remaining part, in cm?",
          "Ein kegelförmiger Trichter hat Radius {R} cm und Höhe {H} cm. Er wird {=H*j/n} cm unter der Spitze parallel zur Grundfläche abgeschnitten. Wie lang ist die Mantellinie des Reststücks (cm)?"),
        T(["Koninin ana doğrusu √({R}² + {H}²) = {l} cm.", "Küçük koni büyüğe benzerdir: onun ana doğrusu {l} · {j}/{n} = {=l*j/n} cm.", "Kalan {l} − {=l*j/n} = {x} cm."],
          ["Slant height of the cone √({R}² + {H}²) = {l} cm.", "The small cone is similar: its slant height is {l} · {j}/{n} = {=l*j/n} cm.", "Remaining {l} − {=l*j/n} = {x} cm."],
          ["Mantellinie √({R}² + {H}²) = {l} cm.", "Der kleine Kegel ist ähnlich: seine Mantellinie ist {l} · {j}/{n} = {=l*j/n} cm.", "Rest {l} − {=l*j/n} = {x} cm."])),
    ],
  }, SEKIL8);

  // ---------- 9) Açık uçlu: algoritma ----------
  const akis = (f, kutular) => {
    const s = f.svg(330, 20 + kutular.length * 44), cx = 130, w = 190, h = 28;
    kutular.forEach((k, i) => {
      const y = 10 + i * 44;
      if (k.karar) {
        s.add(f.poly([[cx, y - 2], [cx + w / 2 + 10, y + h / 2], [cx, y + h + 2], [cx - w / 2 - 10, y + h / 2]], "obj"), f.text(cx, y + h / 2, k.et, { size: 11 }));
        s.add(f.line(cx + w / 2 + 10, y + h / 2, 300, y + h / 2), f.line(300, y + h / 2, 300, y - 44 * k.geri + h / 2), f.arrow(300, y - 44 * k.geri + h / 2, cx + w / 2, y - 44 * k.geri + h / 2), f.text(cx + w / 2 + 16, y + h / 2 - 8, k.hayir, { size: 10, a: "start", cls: "mut" }));
        s.add(f.text(cx + 8, y + h + 7, k.evet, { size: 10, a: "start", cls: "mut" }));
      } else s.add(f.rect(cx - w / 2, y, w, h, "obj", k.uc ? 12 : 3), f.text(cx, y + h / 2, k.et, { size: 11 }));
      if (i < kutular.length - 1) s.add(f.arrow(cx, y + h + 2, cx, y + 42));
    });
    return s;
  };
  const satirlar = (f, list) => { const s = f.svg(320, 20 + list.length * 24); s.add(f.rect(20, 6, 280, 8 + list.length * 24, "obj", 6)); list.forEach(([girinti, t], i) => s.add(f.text(36 + 22 * girinti, 22 + i * 24, t, { size: 12, a: "start" }))); return s; };

  // k1: akış şeması — i, d'nin katıysa 2i, değilse i eklenir
  const akV = { n: { min: 6, max: 14 }, d: { values: [2, 3, 4] }, S: "n * (n + 1) / 2 + d * floor(n / d) * (floor(n / d) + 1) / 2", S2: "(n + d) * (n + d + 1) / 2 + d * (floor(n / d) + 1) * (floor(n / d) + 2) / 2", M: "d * floor(n / d) * (floor(n / d) + 1) / 2" };
  const akP = [
    num(1, "", "n + 1", ["Algoritma bittiğinde i değişkeninin değeri kaçtır?", "What is the value of i when the algorithm ends?", "Welchen Wert hat i am Ende des Algorithmus?"], ["Döngü i > {n} olunca biter: i = {=n+1}.", "The loop ends once i > {n}: i = {=n+1}.", "Die Schleife endet bei i > {n}: i = {=n+1}."]),
    num(3, "", "S", ["Yazılan S değeri kaçtır?", "What value of S is printed?", "Welcher Wert von S wird ausgegeben?"], ["1'den {n} sayısına kadar toplam {=n*(n+1)/2}; {d} katları bir kez daha eklenir: {M}. S = {S}.", "The sum 1 to {n} is {=n*(n+1)/2}; multiples of {d} are added once more: {M}. S = {S}.", "Die Summe von 1 bis {n} ist {=n*(n+1)/2}; Vielfache von {d} zählen ein weiteres Mal: {M}. S = {S}."], { partial: [{ points: 1, text: T("İzleme tablosunda katlarda i sayısının iki kez eklendiğini gösterir.", "Shows in a trace table that i is added twice at multiples.", "Zeigt in der Ablauftabelle, dass bei Vielfachen i zweimal addiert wird.") }] }),
    num(2, "", "S2", ["Karar koşulu i > {=n+d} olarak değiştirilirse yazılan S kaç olur?", "If the loop condition is changed to i > {=n+d}, what S is printed?", "Wird die Bedingung auf i > {=n+d} geändert, welches S wird ausgegeben?"], ["Aynı kuralla {=n+d} sayısına kadar: S = {S2}.", "The same rule up to {=n+d}: S = {S2}.", "Dieselbe Regel bis {=n+d}: S = {S2}."]),
    metin(["\"i = i + 1\" adımı silinirse algoritma nasıl davranır? Gerekçesiyle açıklayınız.", "What happens if the step \"i = i + 1\" is removed? Explain why.", "Was passiert, wenn der Schritt „i = i + 1“ gestrichen wird? Begründe."],
      ["i hep 1 kalır; i > {n} koşulu hiç sağlanmaz. Döngü sonsuza dek döner, S her turda artar ve algoritma sonuç yazmaz. Algoritmanın sonlu adımda bitmesi için sayaç değişmelidir.", "i stays 1, so i > {n} is never true. The loop runs forever, S keeps growing and nothing is printed. A counter must change for the algorithm to terminate.", "i bleibt 1, also wird i > {n} nie wahr. Die Schleife läuft endlos, S wächst und nichts wird ausgegeben. Zum Terminieren muss sich der Zähler ändern."],
      [["Koşulun hiç sağlanmayacağını belirtir.", "States the condition is never met.", "Sagt, dass die Bedingung nie erfüllt ist."], ["Sonsuz döngü olduğunu ve çıktı alınamayacağını söyler.", "Says it loops forever with no output.", "Nennt die Endlosschleife ohne Ausgabe."]]),
  ];
  const akF = (v, f) => akis(f, [{ uc: true, et: L(f, "Başla", "Start", "Start") }, { et: "S = 0, i = 1" }, { et: "S = S + i" }, { et: L(f, `i, ${v.d} ile bölünüyorsa S = S + i`, `if ${v.d} divides i: S = S + i`, `teilt ${v.d} i: S = S + i`) }, { et: "i = i + 1" }, { karar: true, et: "i > " + v.n + " ?", geri: 3, evet: L(f, "Evet", "Yes", "Ja"), hayir: L(f, "Hayır", "No", "Nein") }, { et: L(f, "S değerini yaz", "Print S", "S ausgeben") }, { uc: true, et: L(f, "Bitir", "End", "Ende") }]);

  // k2: robot — n kez: ileri a, sağa dön, ileri b, sola dön
  const roV = { i: { min: 1, max: 3 }, m: { min: 1, max: 2 }, a: "m * pick(i, 4, 3, 8)", b: "m * pick(i, 3, 4, 6)", c: "m * pick(i, 5, 5, 10)", n: { min: 2, max: 6 } };
  const roP = [
    num(1, "m", "n * (a + b)", ["Robot program bitene kadar toplam kaç metre yol alır?", "How many metres does the robot travel in total?", "Wie viele Meter fährt der Roboter insgesamt?"], ["{n} · ({a} + {b}) = {=n*(a+b)} m.", "{n} · ({a} + {b}) = {=n*(a+b)} m.", "{n} · ({a} + {b}) = {=n*(a+b)} m."]),
    num(1, "m", "n * a", ["Program sonunda robot başlangıç noktasının kaç metre kuzeyindedir?", "At the end, how many metres north of the start is the robot?", "Wie viele Meter nördlich des Starts ist der Roboter am Ende?"], ["Kuzeye her turda {a} m: {n} · {a} = {=n*a} m.", "Each round goes {a} m north: {n} · {a} = {=n*a} m.", "Jede Runde {a} m nach Norden: {n} · {a} = {=n*a} m."]),
    num(2, "m", "n * c", ["Robotun başlangıç noktasına kuş uçuşu uzaklığı kaç metredir?", "What is the straight-line distance from the start, in metres?", "Wie weit ist der Roboter in Luftlinie vom Start entfernt (m)?"], ["Doğuya {=n*b} m, kuzeye {=n*a} m: √({=n*b}² + {=n*a}²) = {=n*c} m.", "{=n*b} m east and {=n*a} m north: √({=n*b}² + {=n*a}²) = {=n*c} m.", "{=n*b} m Ost, {=n*a} m Nord: √({=n*b}² + {=n*a}²) = {=n*c} m."], { partial: [{ points: 1, text: T("Doğu ve kuzey yer değiştirmelerini ayrı bulur.", "Finds east and north displacements separately.", "Bestimmt Ost- und Nordverschiebung getrennt.") }] }),
    num(2, "", "2 * n", ["Program boyunca robot toplam kaç kez 90° döner?", "How many 90° turns does the robot make?", "Wie oft dreht sich der Roboter um 90°?"], ["Her tekrarda 2 dönüş: 2 · {n} = {=2*n}.", "Two turns per repetition: 2 · {n} = {=2*n}.", "Zwei Drehungen je Durchlauf: 2 · {n} = {=2*n}."]),
    metin(["Bir öğrenci, robotun aynı yoldan geçmeden başlangıca dönmesi için programın sonuna komutlar ekleyecek. Uygun bir komut dizisi yazıp doğru olduğunu açıklayınız.", "A student wants to add commands at the end so that the robot returns to the start without retracing its path. Write suitable commands and explain why they work.", "Ein Schüler will am Ende Befehle ergänzen, damit der Roboter zum Start zurückkehrt, ohne denselben Weg zu fahren. Schreibe passende Befehle und erkläre."],
      ["Robot sonda kuzeye bakar ve başlangıcın {=n*b} m doğusunda, {=n*a} m kuzeyindedir. SOLA DÖN, İLERİ {=n*b}, SOLA DÖN, İLERİ {=n*a} komutları önce batıya, sonra güneye götürür; yer değiştirmeler birbirini götürdüğü için robot başlangıca varır.", "The robot ends facing north, {=n*b} m east and {=n*a} m north of the start. TURN LEFT, FORWARD {=n*b}, TURN LEFT, FORWARD {=n*a} take it west and then south; the displacements cancel, so it reaches the start.", "Am Ende blickt der Roboter nach Norden, {=n*b} m östlich und {=n*a} m nördlich. LINKS, VOR {=n*b}, LINKS, VOR {=n*a} führt nach Westen und dann nach Süden; die Verschiebungen heben sich auf."],
      [["Uygun bir komut dizisi yazar.", "Writes a suitable command sequence.", "Schreibt eine passende Befehlsfolge."], ["Doğu-batı ve kuzey-güney yer değiştirmelerinin sıfırlandığını açıklar.", "Explains that east-west and north-south cancel.", "Erklärt, dass sich die Verschiebungen aufheben."]]),
  ];
  const roF = (v, f) => satirlar(f, [[0, L(f, "Başlangıçta robot kuzeye bakıyor.", "The robot starts facing north.", "Start: Blick nach Norden.")], [0, L(f, `${v.n} kez tekrarla:`, `Repeat ${v.n} times:`, `Wiederhole ${v.n}-mal:`)], [1, L(f, `İLERİ ${v.a} m`, `FORWARD ${v.a} m`, `VOR ${v.a} m`)], [1, L(f, "SAĞA DÖN (90°)", "TURN RIGHT (90°)", "RECHTS (90°)")], [1, L(f, `İLERİ ${v.b} m`, `FORWARD ${v.b} m`, `VOR ${v.b} m`)], [1, L(f, "SOLA DÖN (90°)", "TURN LEFT (90°)", "LINKS (90°)")]]);

  // k3: kabarcık sıralaması
  const sirV = { p: { min: 1, max: 120 }, a1: "pick(1 + floor((p - 1) / 24), 1, 2, 3, 4, 5)", r: "(p - 1) % 24", a2: "pick(1 + floor(r / 6), if(a1 == 1, 2, 1), if(a1 <= 2, 3, 2), if(a1 <= 3, 4, 3), if(a1 <= 4, 5, 4))", t: "r % 6" };
  // p'ninci permütasyon (1..5): kalan sayılar küçükten büyüğe r1 < r2 < r3
  const kalan = (k) => `(${k} + (${k} >= min(a1, a2)) + (${k} + (${k} >= min(a1, a2)) >= max(a1, a2)))`;
  sirV.a3 = `pick(1 + floor(t / 2), ${kalan(1)}, ${kalan(2)}, ${kalan(3)})`;
  sirV.u = "t % 2";
  sirV.a4 = `if(u == 0, if(floor(t / 2) == 0, ${kalan(2)}, ${kalan(1)}), if(floor(t / 2) == 2, ${kalan(2)}, ${kalan(3)}))`;
  sirV.a5 = "15 - a1 - a2 - a3 - a4";
  const b = (i, j) => `(a${i} > a${j})`;
  const ters = [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5], [3, 4], [3, 5], [4, 5]].map(([i, j]) => b(i, j)).join(" + ");
  // ilk geçiş: en büyük taşınır; yer değiştirme sayısı, önünde kendisinden büyük bulunan eleman sayısıdır
  const ilkGecis = "(a1 > a2) + (max(a1, a2) > a3) + (max(a1, max(a2, a3)) > a4) + (max(a1, max(a2, max(a3, a4))) > a5)";
  const sirW = [`${ters} >= 4`, `${ters} <= 8`];
  const sirP = [
    num(2, "", ilkGecis, ["İlk geçişte kaç yer değiştirme yapılır?", "How many swaps are made in the first pass?", "Wie viele Vertauschungen gibt es im ersten Durchgang?"], ["Yan yana çiftler sırayla karşılaştırılır; soldaki büyükse yerleri değişir.", "Neighbouring pairs are compared in turn and swapped if the left one is larger.", "Benachbarte Paare werden verglichen und vertauscht, falls die linke größer ist."]),
    num(1, "", "min(max(a1, max(a2, max(a3, a4))), a5)", ["İlk geçiş sonunda soldan dördüncü sırada hangi sayı bulunur?", "Which number is in the fourth position from the left after the first pass?", "Welche Zahl steht nach dem ersten Durchgang an vierter Stelle von links?"], ["İlk geçişte o ana dek görülen en büyük sayı sağa taşınır.", "During the first pass the largest number seen so far moves right.", "Im ersten Durchgang wandert die bisher größte Zahl nach rechts."]),
    num(2, "", ters, ["Liste tamamen sıralanana kadar toplam kaç yer değiştirme yapılır?", "How many swaps are made in total until the list is sorted?", "Wie viele Vertauschungen werden insgesamt bis zur Sortierung ausgeführt?"], ["Her yer değiştirme yanlış sıradaki tek bir çifti düzeltir: toplam {=" + ters + "}.", "Each swap fixes exactly one wrongly ordered pair: total {=" + ters + "}.", "Jede Vertauschung behebt genau ein falsch geordnetes Paar: insgesamt {=" + ters + "}."]),
    num(1, "", "4 + 3 + 2 + 1", ["Geçişlerde sona yerleşen sayılar yeniden karşılaştırılmazsa 5 sayı için toplam kaç karşılaştırma yapılır?", "If numbers already placed at the end are not compared again, how many comparisons are made for 5 numbers?", "Wie viele Vergleiche sind für 5 Zahlen nötig, wenn bereits platzierte Zahlen nicht erneut verglichen werden?"], ["4 + 3 + 2 + 1 = 10.", "4 + 3 + 2 + 1 = 10.", "4 + 3 + 2 + 1 = 10."]),
    metin(["Toplam yer değiştirme sayısının neden \"solda daha büyük sayı bulunan çiftlerin\" sayısına eşit olduğunu açıklayınız.", "Explain why the total number of swaps equals the number of pairs where the larger number stands to the left.", "Erkläre, warum die Gesamtzahl der Vertauschungen der Zahl der Paare entspricht, bei denen die größere Zahl links steht."],
      ["Yan yana iki sayının yeri değişince yalnız bu çiftin sırası değişir, öteki çiftlerin birbirine göre sırası aynı kalır. Her yer değiştirme yanlış sıralı çift sayısını tam 1 azaltır ve sıralı listede bu sayı 0'dır.", "Swapping two neighbours changes only the order of that pair; all other pairs keep their relative order. Each swap lowers the number of wrong pairs by exactly 1, and a sorted list has none.", "Ein Tausch von Nachbarn ändert nur die Ordnung dieses Paares; alle anderen bleiben. Jeder Tausch verringert die falschen Paare um genau 1, und eine sortierte Liste hat keines."],
      [["Yer değiştirmenin yalnız bir çifti etkilediğini belirtir.", "States that a swap affects only one pair.", "Sagt, dass ein Tausch nur ein Paar betrifft."], ["Sıralı listede yanlış çift kalmadığından sayıların eşit olduğunu gerekçelendirir.", "Concludes equality since a sorted list has no wrong pair.", "Folgert die Gleichheit, da sortiert kein falsches Paar bleibt."]]),
  ];
  const sirF = (v, f) => { const s = f.svg(320, 74); [v.a1, v.a2, v.a3, v.a4, v.a5].forEach((a, i) => s.add(f.rect(30 + 54 * i, 8, 44, 40, "obj", 4), f.text(52 + 54 * i, 28, f.n(a), { size: 16, cls: "b" }), f.text(52 + 54 * i, 63, f.n(i + 1) + ".", { size: 11 }))); return s; };

  // k4: bilet otomatı
  const bilV = { p1: { values: [20, 25, 30] }, ek: { values: [15, 20, 30] }, p2: "p1 + ek", p3: "p1 - 10", c: { min: 8, max: 17 }, g: { min: 66, max: 72 }, y: { min: 30, max: 45 }, k: { min: 3, max: 6 }, T0: "p2 * 2 + p1 + p3" };
  const bilP = [
    num(1, "TL", "p1", ["{c} yaşındaki bir çocuk bilet için kaç TL öder?", "How much does a {c}-year-old pay, in TL?", "Wie viel TL zahlt ein {c}-jähriges Kind?"], ["7 ≤ {c} ≤ 17 olduğundan ücret {p1} TL.", "7 ≤ {c} ≤ 17, so the fare is {p1} TL.", "7 ≤ {c} ≤ 17, also {p1} TL."]),
    num(2, "TL", "2 * p2 + p1 + p3", ["Yaşları {y}, {=y-2}, {c} ve {g} olan dört kişi birlikte bilet alırsa toplam kaç TL öder?", "Four people aged {y}, {=y-2}, {c} and {g} buy tickets together. How many TL in total?", "Vier Personen im Alter von {y}, {=y-2}, {c} und {g} kaufen gemeinsam. Wie viel TL insgesamt?"], ["{p2} + {p2} + {p1} + {p3} = {T0} TL.", "{p2} + {p2} + {p1} + {p3} = {T0} TL.", "{p2} + {p2} + {p1} + {p3} = {T0} TL."], { partial: [{ points: 1, text: T("Her kişinin yaş dalını doğru seçer.", "Chooses each person's age branch correctly.", "Wählt für jede Person den richtigen Zweig.") }] }),
    num(2, "TL", "k * (2 * p2 + p1 + p3) - floor(k / 3) * p1", ["Kampanyada otomat dörder kişilik her 3 gruptan sonra bir çocuk biletini ücretsiz veriyor. Böyle {k} grubun toplam ödemesi kaç TL'dir?", "In a promotion the machine gives one child ticket free for every 3 such groups of four. How many TL do {k} such groups pay in total?", "Bei einer Aktion ist je 3 solcher Vierergruppen ein Kinderticket frei. Wie viel TL zahlen {k} solche Gruppen insgesamt?"], ["{k} · {T0} − {=floor(k/3)} · {p1} = {=k*T0-floor(k/3)*p1} TL.", "{k} · {T0} − {=floor(k/3)} · {p1} = {=k*T0-floor(k/3)*p1} TL.", "{k} · {T0} − {=floor(k/3)} · {p1} = {=k*T0-floor(k/3)*p1} TL."]),
    num(1, "TL", "200 - (2 * p2 + p1 + p3)", ["İlk gruptaki dört kişi otomata 200 TL atarsa kaç TL para üstü alır?", "The group of four inserts 200 TL. How much change do they get?", "Die Vierergruppe wirft 200 TL ein. Wie viel Wechselgeld gibt es?"], ["200 − {T0} = {=200-T0} TL.", "200 − {T0} = {=200-T0} TL.", "200 − {T0} = {=200-T0} TL."]),
    metin(["Programcı \"yaş ≥ 65\" koşulu yerine \"yaş > 65\" yazmış olsaydı hangi kişiler yanlış ücret öderdi? Açıklayınız.", "If the programmer had written \"age > 65\" instead of \"age ≥ 65\", who would pay the wrong fare? Explain.", "Hätte der Programmierer „Alter > 65“ statt „Alter ≥ 65“ geschrieben: Wer würde falsch zahlen? Erkläre."],
      ["Yalnız tam 65 yaşındakiler. 65 > 65 yanlış olduğundan sonraki dala geçerler ve {p3} TL yerine {p2} TL öderler. Sınır değerleri mutlaka sınanmalıdır.", "Only people aged exactly 65. 65 > 65 is false, so they fall to the next branch and pay {p2} TL instead of {p3} TL. Boundary values must be tested.", "Nur genau 65-Jährige. 65 > 65 ist falsch, sie landen im nächsten Zweig und zahlen {p2} TL statt {p3} TL. Grenzwerte müssen getestet werden."],
      [["Yalnız 65 yaşındakilerin etkilendiğini söyler.", "Says only 65-year-olds are affected.", "Sagt, dass nur 65-Jährige betroffen sind."], ["Ödenecek yanlış ücreti koşulla gerekçelendirir.", "Justifies the wrong fare with the condition.", "Begründet den falschen Preis mit der Bedingung."]]),
  ];
  const bilF = (v, f) => satirlar(f, [[0, L(f, "Yaşı oku.", "Read the age.", "Alter einlesen.")], [0, L(f, "yaş < 7 ise: ücretsiz", "if age < 7: free", "falls Alter < 7: frei")], [0, L(f, `değilse, yaş ≥ 65 ise: ${v.p3} TL`, `else if age ≥ 65: ${v.p3} TL`, `sonst, falls Alter ≥ 65: ${v.p3} TL`)], [0, L(f, `değilse, yaş ≥ 18 ise: ${v.p2} TL`, `else if age ≥ 18: ${v.p2} TL`, `sonst, falls Alter ≥ 18: ${v.p2} TL`)], [0, L(f, `değilse: ${v.p1} TL`, `else: ${v.p1} TL`, `sonst: ${v.p1} TL`)]]);

  // k5: yarıya bölerek sayı tahmini
  const thV = { N: { values: [63, 127, 255] }, t: { min: 2, max: 250 }, m1: "floor((1 + N) / 2)", lo2: "if(t > m1, m1 + 1, 1)", hi2: "if(t > m1, N, m1 - 1)", m2: "floor((lo2 + hi2) / 2)", lo3: "if(t > m2, m2 + 1, lo2)", hi3: "if(t > m2, hi2, m2 - 1)", m3: "floor((lo3 + hi3) / 2)", K0: "if(N == 63, 6, if(N == 127, 7, 8))" };
  // t'nin bulunduğu derinlik: N = 2^K0 − 1 için t'nin içindeki 2 çarpanlarına bağlıdır
  const derin = "K0 - (t % 2 == 0) - (t % 4 == 0) - (t % 8 == 0) - (t % 16 == 0) - (t % 32 == 0) - (t % 64 == 0) - (t % 128 == 0)";
  const thP = [
    num(1, "", "m1", ["Algoritmanın ilk tahmini kaçtır?", "What is the algorithm's first guess?", "Was ist der erste Tipp des Algorithmus?"], ["⌊(1 + {N}) ÷ 2⌋ = {m1}.", "⌊(1 + {N}) ÷ 2⌋ = {m1}.", "⌊(1 + {N}) ÷ 2⌋ = {m1}."]),
    num(2, "", "m3", ["Tutulan sayı {t} ise algoritmanın üçüncü tahmini kaçtır?", "If the secret number is {t}, what is the third guess?", "Ist die gesuchte Zahl {t}: Was ist der dritte Tipp?"], ["İkinci aralık [{lo2}, {hi2}], tahmin {m2}; üçüncü aralık [{lo3}, {hi3}], tahmin {m3}.", "Second range [{lo2}, {hi2}], guess {m2}; third range [{lo3}, {hi3}], guess {m3}.", "Zweiter Bereich [{lo2}, {hi2}], Tipp {m2}; dritter Bereich [{lo3}, {hi3}], Tipp {m3}."], { partial: [{ points: 1, text: T("İkinci tahmini doğru bulur.", "Finds the second guess.", "Bestimmt den zweiten Tipp.") }] }),
    num(2, "", derin, ["Tutulan sayı {t} kaçıncı tahminde bulunur?", "At which guess is the number {t} found?", "Beim wievielten Tipp wird die Zahl {t} gefunden?"], ["Her tahminden sonra aralık yarıya iner; {t} sayısı {=" + derin + "}. tahminde bulunur.", "The range halves after each guess; {t} is found at guess {=" + derin + "}.", "Der Bereich halbiert sich; {t} wird beim {=" + derin + "}. Tipp gefunden."]),
    num(1, "", "K0", ["1 ile {N} arasındaki herhangi bir sayı için en fazla kaç tahmin gerekir?", "At most how many guesses are needed for any number from 1 to {N}?", "Wie viele Tipps sind für eine beliebige Zahl von 1 bis {N} höchstens nötig?"], ["{N} = {if:K0 == 6|2⁶|{if:K0 == 7|2⁷|2⁸}} − 1 olduğundan en fazla {K0} tahmin.", "Since {N} = {if:K0 == 6|2⁶|{if:K0 == 7|2⁷|2⁸}} − 1, at most {K0} guesses.", "Wegen {N} = {if:K0 == 6|2⁶|{if:K0 == 7|2⁷|2⁸}} − 1 höchstens {K0} Tipps."]),
    metin(["Sayıları 1'den başlayıp sırayla denemek yerine aralığı yarıya bölmek neden daha verimlidir? Açıklayınız.", "Why is halving the range more efficient than trying 1, 2, 3, …? Explain.", "Warum ist Halbieren effizienter als der Reihe nach 1, 2, 3, … zu probieren? Erkläre."],
      ["Sırayla denemede her tahmin yalnız bir sayıyı eler, en kötü durumda {N} tahmin gerekir. Yarıya bölmede her tahmin kalan sayıların yaklaşık yarısını eler; {K0} tahmin yeter. Bunun için \"daha büyük/daha küçük\" bilgisi ve sayıların sıralı olması gerekir.", "Trying in order removes one number per guess, up to {N} guesses. Halving removes about half of what remains, so {K0} guesses suffice. It needs the higher/lower answer and ordered numbers.", "Der Reihe nach fällt je Tipp nur eine Zahl weg, bis zu {N} Tipps. Halbieren entfernt etwa die Hälfte, {K0} Tipps genügen. Dafür braucht man „größer/kleiner“ und geordnete Zahlen."],
      [["En kötü durum adım sayılarını karşılaştırır.", "Compares worst-case step counts.", "Vergleicht die Schrittzahlen im schlechtesten Fall."], ["Her adımda aralığın yarılandığını açıklar.", "Explains that the range halves each step.", "Erklärt die Halbierung je Schritt."]]),
  ];
  const thF = (v, f) => satirlar(f, [[0, L(f, `Alt = 1, Üst = ${v.N}`, `low = 1, high = ${v.N}`, `unten = 1, oben = ${v.N}`)], [0, L(f, "Sayı bulunana kadar tekrarla:", "Repeat until the number is found:", "Wiederhole, bis die Zahl gefunden ist:")], [1, L(f, "tahmin = ⌊(Alt + Üst) ÷ 2⌋", "guess = ⌊(low + high) ÷ 2⌋", "Tipp = ⌊(unten + oben) ÷ 2⌋")], [1, L(f, "\"büyük\" ise Alt = tahmin + 1", "if \"higher\": low = guess + 1", "bei „größer“: unten = Tipp + 1")], [1, L(f, "\"küçük\" ise Üst = tahmin − 1", "if \"lower\": high = guess − 1", "bei „kleiner“: oben = Tipp − 1")]]);

  kayit("yazili-mat-9-algoritma", "mat-mantik", 3, [
    { vars: akV, parts: akP, figure: akF, text: gir("Şekildeki akış şemasıyla verilen algoritma çalıştırılıyor.", "The algorithm in the flowchart is run.", "Der Algorithmus im Flussdiagramm wird ausgeführt.") },
    { vars: roV, parts: roP, figure: roF, text: gir("Bir temizlik robotu şekildeki komut listesini uyguluyor.", "A cleaning robot follows the list of commands in the figure.", "Ein Reinigungsroboter führt die abgebildete Befehlsliste aus.") },
    { vars: sirV, where: sirW, parts: sirP, figure: sirF, text: gir("Şekildeki sayı kartları kabarcık sıralamasıyla küçükten büyüğe dizilecek: soldan sağa yan yana iki kart karşılaştırılır, soldaki büyükse yerleri değiştirilir; liste sıralanana dek geçişler yinelenir.", "The number cards in the figure are sorted with bubble sort: neighbouring cards are compared from left to right and swapped if the left one is larger; passes repeat until sorted.", "Die Zahlenkarten werden mit Bubblesort sortiert: Von links nach rechts werden Nachbarn verglichen und vertauscht, falls die linke größer ist; die Durchgänge werden bis zur Sortierung wiederholt.") },
    { vars: bilV, parts: bilP, figure: bilF, text: gir("Bir müzenin bilet otomatı ücreti şekildeki karar yapısıyla belirliyor.", "A museum ticket machine determines the fare with the decision structure shown.", "Ein Ticketautomat eines Museums bestimmt den Preis mit der abgebildeten Entscheidungsstruktur.") },
    { vars: thV, where: ["t <= N", "t != m1", "t != m2"], parts: thP, figure: thF, text: gir("Bir oyuncu 1 ile {N} arasında bir tam sayı tutuyor; bilgisayar şekildeki algoritmayla bu sayıyı tahmin ediyor. Her tahminden sonra oyuncu sayısının daha büyük ya da daha küçük olduğunu söylüyor.", "A player picks an integer from 1 to {N}; the computer guesses it with the algorithm shown. After each guess the player says whether the number is higher or lower.", "Ein Spieler wählt eine ganze Zahl von 1 bis {N}; der Computer rät sie mit dem abgebildeten Algorithmus. Nach jedem Tipp sagt der Spieler, ob die Zahl größer oder kleiner ist.") },
  ]);
})();
