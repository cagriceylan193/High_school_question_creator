// MATEMATİK · 10. sınıf: parabol yargıları, ikinci derece kuralını yazma, ters/rasyonel/karekök fonksiyonlar (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-fonksiyon-yargi-donusum.js kökleri ve değerleri tarayarak bulur.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = 36, y0 = 24, w = 248, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, o.yad ? y0 - 15 : y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 61 }, (_, i) => { const x = a + ((b - a) * i) / 60; return [X(x), Y(fn(x))]; }), cls || "ln thick");
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };
  const nokta = (f, s, p) => s.add(f.circle(p[0], p[1], 4, "dot"));

  // ---------- 1) Parabol yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (t1, truth1, t2, truth2, t3, truth3) => [{ text: t1, truth: truth1 }, { text: t2, truth: truth2 }, { text: t3, truth: truth3 }];
  const sec = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const YARGI = [
    // --- grafikten a, b, c ---
    {
      vars: { r1: { values: [-6, -5, -4, -3, -2, -1, 2, 3] }, r2: { values: [-4, -3, -2, -1, 2, 3, 4, 5, 6] }, sa: { values: [-1, 1] }, ...FL },
      where: ["r2 - r1 >= 2", "r2 - r1 <= 8", "r1 + r2 != 0", "abs((1 - r1) * (1 - r2)) >= 3", "abs(r1 * r2) >= 3"],
      text: T("Şekilde f(x) = ax² + bx + c fonksiyonunun grafiği verilmiştir. Grafikte apsisi 1 olan nokta işaretlenmiştir. Aşağıdaki yargıları inceleyiniz.",
        "The figure shows the graph of f(x) = ax² + bx + c. The point with x-coordinate 1 is marked. Examine the statements below.",
        "Die Abbildung zeigt den Graphen von f(x) = ax² + bx + c. Der Punkt mit x = 1 ist markiert. Prüfe die folgenden Aussagen."),
      statements: Y3(
        T(`a ile b ${sec("s1", "aynı", "zıt")} işaretlidir.`, `a and b have ${sec("s1", "the same sign", "opposite signs")}.`, `a und b haben ${sec("s1", "dasselbe Vorzeichen", "verschiedene Vorzeichen")}.`), "(s1 == 1 && r1 + r2 < 0) || (s1 == 0 && r1 + r2 > 0)",
        T(`c ${sec("s2", "&gt; 0", "&lt; 0")} olur.`, `c ${sec("s2", "&gt; 0", "&lt; 0")} holds.`, `Es gilt c ${sec("s2", "&gt; 0", "&lt; 0")}.`), "(s2 == 1 && sa * r1 * r2 > 0) || (s2 == 0 && sa * r1 * r2 < 0)",
        T(`a + b + c ${sec("s3", "&gt; 0", "&lt; 0")} olur.`, `a + b + c ${sec("s3", "&gt; 0", "&lt; 0")} holds.`, `Es gilt a + b + c ${sec("s3", "&gt; 0", "&lt; 0")}.`), "(s3 == 1 && sa * (1 - r1) * (1 - r2) > 0) || (s3 == 0 && sa * (1 - r1) * (1 - r2) < 0)"),
      steps: L3(["Kollar {if:sa == 1|yukarı olduğundan a &gt; 0|aşağı olduğundan a &lt; 0}. Simetri ekseni x = −b/(2a), y ekseninin {if:r1 + r2 < 0|solunda: a ile b aynı|sağında: a ile b zıt} işaretlidir.", "c = f(0): grafik y eksenini x ekseninin {if:sa * r1 * r2 > 0|üstünde|altında} keser.", "a + b + c = f(1): apsisi 1 olan nokta x ekseninin {if:sa * (1 - r1) * (1 - r2) > 0|üstündedir|altındadır}."],
        ["The parabola opens {if:sa == 1|upwards, so a &gt; 0|downwards, so a &lt; 0}. The axis x = −b/(2a) lies {if:r1 + r2 < 0|left of the y-axis: a and b have the same sign|right of the y-axis: a and b have opposite signs}.", "c = f(0): the graph meets the y-axis {if:sa * r1 * r2 > 0|above|below} the x-axis.", "a + b + c = f(1): the point with x = 1 is {if:sa * (1 - r1) * (1 - r2) > 0|above|below} the x-axis."],
        ["Die Parabel ist {if:sa == 1|nach oben geöffnet, also a &gt; 0|nach unten geöffnet, also a &lt; 0}. Die Achse x = −b/(2a) liegt {if:r1 + r2 < 0|links der y-Achse: a und b haben dasselbe Vorzeichen|rechts der y-Achse: a und b haben verschiedene Vorzeichen}.", "c = f(0): der Graph schneidet die y-Achse {if:sa * r1 * r2 > 0|oberhalb|unterhalb} der x-Achse.", "a + b + c = f(1): der Punkt mit x = 1 liegt {if:sa * (1 - r1) * (1 - r2) > 0|oberhalb|unterhalb} der x-Achse."]),
      figure: (v, f) => {
        const fn = (x) => v.sa * (x - v.r1) * (x - v.r2), tepe = fn((v.r1 + v.r2) / 2), g = v.r2 - v.r1, a = v.r1 - g * 0.18, b = v.r2 + g * 0.18;
        const ys = [0, tepe, fn(0), fn(1), fn(a), fn(b)], s = f.svg(320, 204);
        const d = duzlem(f, s, Math.min(a, 0) - 0.6, Math.max(b, 1) + 0.6, Math.min(...ys), Math.max(...ys));
        s.add(d.egri(fn, a, b), f.line(d.X(1), d.Y(0), d.X(1), d.Y(fn(1)), "dash"));
        nokta(f, s, d.P(1, fn(1)));
        s.add(et(f, d.X(1), d.Y(0) + (fn(1) > 0 ? 12 : -10), "1", { size: 11 }), et(f, d.X(0) + 9, d.Y(0) + (fn(0) > 0 ? 12 : -10), "O", { size: 10 }));
        return s;
      },
    },
    // --- tepe noktası ve simetri ---
    {
      vars: { h: { values: [-3, -2, -1, 2, 3, 4] }, k: { values: [-3, -2, -1, 1, 2, 3, 4] }, sa: { values: [-1, 1] }, t: { min: 1, max: 3 }, d: { min: 1, max: 4 }, ...FL },
      where: ["k + sa * d != 0"],
      text: T("Şekilde tepe noktası T olan f ikinci derece fonksiyonunun grafiği verilmiştir. Aşağıdaki yargıları inceleyiniz.",
        "The figure shows the graph of a quadratic function f with vertex T. Examine the statements below.",
        "Die Abbildung zeigt den Graphen einer quadratischen Funktion f mit Scheitel T. Prüfe die folgenden Aussagen."),
      statements: Y3(
        T("f({=h-t}) = f({=h+t+1-s1}) eşitliği sağlanır.", "f({=h-t}) = f({=h+t+1-s1}) holds.", "Es gilt f({=h-t}) = f({=h+t+1-s1})."), "s1 == 1",
        T("f(x) = {=k+(2*s2-1)*sa*d} denkleminin iki farklı gerçek kökü vardır.", "The equation f(x) = {=k+(2*s2-1)*sa*d} has two distinct real roots.", "Die Gleichung f(x) = {=k+(2*s2-1)*sa*d} hat zwei verschiedene reelle Lösungen."), "s2 == 1",
        T(`x &gt; {h} iken x büyüdükçe f(x) ${sec("s3", "artar", "azalır")}.`, `For x &gt; {h}, f(x) ${sec("s3", "increases", "decreases")} as x grows.`, `Für x &gt; {h} ${sec("s3", "wächst", "fällt")} f(x), wenn x wächst.`), "(s3 == 1 && sa == 1) || (s3 == 0 && sa == -1)"),
      steps: L3(["Simetri ekseni x = {h}; eksene eşit uzaklıktaki apsislerde değerler eşittir. {=h-t} eksene {t} birim, {=h+t+1-s1} ise {=t+1-s1} birim uzaktır.", "Kollar {if:sa == 1|yukarı|aşağı} ve tepe ordinatı {k}: iki kök için y = {=k+(2*s2-1)*sa*d} doğrusu tepenin {if:sa == 1|üstünde|altında} olmalıdır.", "Kollar {if:sa == 1|yukarı olduğundan eksenin sağında f artar|aşağı olduğundan eksenin sağında f azalır}."],
        ["The axis is x = {h}; x-values equally far from it give equal values. {=h-t} is {t} units away, {=h+t+1-s1} is {=t+1-s1} units away.", "The parabola opens {if:sa == 1|upwards|downwards} with vertex value {k}: two roots require the line y = {=k+(2*s2-1)*sa*d} to lie {if:sa == 1|above|below} the vertex.", "It opens {if:sa == 1|upwards, so f increases right of the axis|downwards, so f decreases right of the axis}."],
        ["Die Achse ist x = {h}; gleich weit entfernte x-Werte liefern gleiche Funktionswerte. {=h-t} hat Abstand {t}, {=h+t+1-s1} hat Abstand {=t+1-s1}.", "Die Parabel ist {if:sa == 1|nach oben|nach unten} geöffnet, Scheitelwert {k}: für zwei Lösungen muss die Gerade y = {=k+(2*s2-1)*sa*d} {if:sa == 1|über|unter} dem Scheitel liegen.", "Sie ist {if:sa == 1|nach oben geöffnet, also wächst f rechts der Achse|nach unten geöffnet, also fällt f rechts der Achse}."]),
      figure: (v, f) => {
        const fn = (x) => v.sa * 0.6 * (x - v.h) * (x - v.h) + v.k, a = v.h - 3.2, b = v.h + 3.2, ys = [0, v.k, fn(a)], s = f.svg(320, 204);
        const d = duzlem(f, s, Math.min(a, 0) - 0.6, Math.max(b, 0) + 0.6, Math.min(...ys) - 1, Math.max(...ys) + 1);
        s.add(d.egri(fn, a, b));
        nokta(f, s, d.P(v.h, v.k));
        s.add(et(f, d.X(v.h), d.Y(v.k) + (v.sa > 0 ? -14 : 16), "T(" + eksi(v.h) + ", " + eksi(v.k) + ")"));
        return s;
      },
    },
    // --- iki parabol ---
    {
      vars: { h1: { values: [-3, -2, -1] }, h2: { values: [1, 2, 3] }, a1: { min: 1, max: 3 }, a2: { min: 1, max: 3 }, k1: { values: [-2, -1, 1, 2, 3] }, k2: { values: [-2, -1, 1, 2, 3, 4, 5, 6] }, ...FL, m: "k1 - k2 + a1 * a2 * (h2 - h1) * (h2 - h1) / (a1 + a2)" },
      where: ["a1 != a2", "abs(m) >= 1.5", "k2 - k1 <= 8", "h2 - h1 <= 5"],
      text: T("Şekilde ikinci dereceden f ve g fonksiyonlarının grafikleri, tepe noktaları ve birer noktaları verilmiştir. Aşağıdaki yargıları inceleyiniz.",
        "The figure shows the graphs of two quadratic functions f and g with their vertices and one further point each. Examine the statements below.",
        "Die Abbildung zeigt die Graphen zweier quadratischer Funktionen f und g mit Scheiteln und je einem weiteren Punkt. Prüfe die folgenden Aussagen."),
      statements: Y3(
        T(`f fonksiyonunun baş katsayısının mutlak değeri, g fonksiyonununkinden ${sec("s1", "büyüktür", "küçüktür")}.`, `The absolute value of the leading coefficient of f is ${sec("s1", "greater", "smaller")} than that of g.`, `Der Betrag des Leitkoeffizienten von f ist ${sec("s1", "größer", "kleiner")} als der von g.`), "(s1 == 1 && a1 > a2) || (s1 == 0 && a1 < a2)",
        T("İki grafiğin simetri eksenleri arasındaki uzaklık {=h2-h1+1-s2} birimdir.", "The distance between the two axes of symmetry is {=h2-h1+1-s2} units.", "Der Abstand der beiden Symmetrieachsen beträgt {=h2-h1+1-s2} Einheiten."), "s2 == 1",
        T(`f(x) = g(x) denkleminin ${sec("s3", "iki farklı gerçek kökü vardır", "gerçek kökü yoktur")}.`, `The equation f(x) = g(x) has ${sec("s3", "two distinct real roots", "no real root")}.`, `Die Gleichung f(x) = g(x) hat ${sec("s3", "zwei verschiedene reelle Lösungen", "keine reelle Lösung")}.`), "(s3 == 1 && m < 0) || (s3 == 0 && m > 0)"),
      steps: L3(["Tepeden apsisçe 1 birim gidince f değeri {a1} birim artar, g değeri {a2} birim azalır: baş katsayıların mutlak değerleri {a1} ve {a2}.", "Simetri eksenleri x = {h1} ve x = {h2}: aradaki uzaklık {=h2-h1} birim.", "Grafikler {if:m < 0|iki noktada kesiştiğinden denklemin iki kökü vardır|kesişmediğinden denklemin kökü yoktur}."],
        ["One unit from the vertex f rises by {a1} and g falls by {a2}: the leading coefficients have absolute values {a1} and {a2}.", "The axes are x = {h1} and x = {h2}: their distance is {=h2-h1} units.", "The graphs {if:m < 0|meet in two points, so the equation has two roots|do not meet, so the equation has no root}."],
        ["Eine Einheit neben dem Scheitel steigt f um {a1} und g fällt um {a2}: die Beträge der Leitkoeffizienten sind {a1} und {a2}.", "Die Achsen sind x = {h1} und x = {h2}: ihr Abstand beträgt {=h2-h1} Einheiten.", "Die Graphen {if:m < 0|schneiden sich in zwei Punkten, also gibt es zwei Lösungen|schneiden sich nicht, also gibt es keine Lösung}."]),
      figure: (v, f) => {
        const F = (x) => v.a1 * (x - v.h1) * (x - v.h1) + v.k1, G = (x) => -v.a2 * (x - v.h2) * (x - v.h2) + v.k2;
        const w1 = Math.sqrt(11 / v.a1), w2 = Math.sqrt(11 / v.a2), s = f.svg(320, 232);
        const d = duzlem(f, s, Math.min(v.h1 - w1, -1) - 0.5, Math.max(v.h2 + w2, 1) + 0.5, Math.min(v.k1, v.k2 - 11, 0) - 1.5, Math.max(v.k2, v.k1 + 11, 0) + 0.5, { h: 180 });
        s.add(d.egri(F, v.h1 - w1, v.h1 + w1), d.egri(G, v.h2 - w2, v.h2 + w2, "plot"));
        const P = [[v.h1, v.k1], [v.h1 - 1, v.k1 + v.a1], [v.h2, v.k2], [v.h2 + 1, v.k2 - v.a2]];
        P.forEach((p) => nokta(f, s, d.P(p[0], p[1])));
        const ad = (p) => "(" + eksi(p[0]) + ", " + eksi(p[1]) + ")";
        s.add(et(f, d.X(v.h1), d.Y(v.k1) + 14, ad(P[0]), { size: 11 }), et(f, d.X(v.h1 - 1) - 7, d.Y(P[1][1]), ad(P[1]), { a: "end", size: 11 }), et(f, d.X(v.h2), d.Y(v.k2) - 12, ad(P[2]), { size: 11 }), et(f, d.X(v.h2 + 1) + 7, d.Y(P[3][1]), ad(P[3]), { a: "start", size: 11 }));
        s.add(et(f, d.X(v.h1 + w1) + 9, d.Y(F(v.h1 + w1)) + 4, "f"), et(f, d.X(v.h2 - w2) - 9, d.Y(G(v.h2 - w2)) - 4, "g"));
        return s;
      },
    },
    // --- atış grafiği ---
    {
      vars: { T: { values: [2, 3, 4] }, h0: { values: [10, 15, 20, 25, 30, 35, 40] }, u: { min: 1, max: 3 }, ...FL, H: "h0 + 5 * T * T" },
      where: ["u < T"],
      text: T("Yüksekliği bilinen bir terastan yukarı doğru atılan bir topun yerden yüksekliğinin zamana göre grafiği, parabol biçiminde şekilde verilmiştir. Aşağıdaki yargıları inceleyiniz.",
        "A ball is thrown upwards from a terrace. The figure shows its height above the ground over time, which is a parabola. Examine the statements below.",
        "Ein Ball wird von einer Terrasse nach oben geworfen. Die Abbildung zeigt seine Höhe über dem Boden in Abhängigkeit von der Zeit; der Graph ist eine Parabel. Prüfe die folgenden Aussagen."),
      statements: Y3(
        T("Top, atıldıktan {=2*T+1-s1} saniye sonra yine {h0} m yüksekliktedir.", "{=2*T+1-s1} seconds after the throw the ball is at a height of {h0} m again.", "{=2*T+1-s1} Sekunden nach dem Abwurf ist der Ball wieder in {h0} m Höhe."), "s1 == 1",
        T("Topun {=T-u}. ve {=T+u+1-s2}. saniyedeki yükseklikleri eşittir.", "The ball has the same height after {=T-u} s and after {=T+u+1-s2} s.", "Nach {=T-u} s und nach {=T+u+1-s2} s ist der Ball gleich hoch."), "s2 == 1",
        T(`Top, atıldığı noktadan en fazla ${sec("s3", "{=H-h0}", "{H}")} m daha yükseğe çıkar.`, `The ball rises at most ${sec("s3", "{=H-h0}", "{H}")} m above its launch point.`, `Der Ball steigt höchstens ${sec("s3", "{=H-h0}", "{H}")} m über den Abwurfpunkt.`), "s3 == 1"),
      steps: L3(["Grafik t = {T} doğrusuna göre simetriktir; {h0} m yüksekliğe t = 0 ve t = {=2*T} anlarında gelinir.", "{=T-u} saniyenin eksene uzaklığı {u}; {=T+u+1-s2} saniyeninki {=u+1-s2} saniyedir: {if:s2 == 1|yükseklikler eşittir|yükseklikler farklıdır}.", "Atış noktasından yükselme {H} − {h0} = {=H-h0} m'dir."],
        ["The graph is symmetric about t = {T}; the height {h0} m occurs at t = 0 and t = {=2*T}.", "{=T-u} s is {u} from the axis and {=T+u+1-s2} s is {=u+1-s2}: {if:s2 == 1|the heights are equal|the heights differ}.", "The rise above the launch point is {H} − {h0} = {=H-h0} m."],
        ["Der Graph ist symmetrisch zu t = {T}; die Höhe {h0} m tritt bei t = 0 und t = {=2*T} auf.", "{=T-u} s hat Abstand {u} zur Achse, {=T+u+1-s2} s den Abstand {=u+1-s2}: {if:s2 == 1|die Höhen sind gleich|die Höhen sind verschieden}.", "Der Anstieg über den Abwurfpunkt ist {H} − {h0} = {=H-h0} m."]),
      figure: (v, f) => {
        const h = (t) => v.h0 + 10 * v.T * t - 5 * t * t, son = v.T + Math.sqrt(v.H / 5), s = f.svg(320, 214);
        const d = duzlem(f, s, 0, son * 1.08, 0, v.H * 1.15, { h: 156, xad: "t (s)", yad: L(f, "h (m)", "h (m)", "h (m)") });
        s.add(d.egri(h, 0, son), f.line(d.X(v.T), d.Y(0), d.X(v.T), d.Y(v.H), "dash"), f.line(d.X(0), d.Y(v.H), d.X(v.T), d.Y(v.H), "dash"));
        nokta(f, s, d.P(0, v.h0)); nokta(f, s, d.P(v.T, v.H));
        s.add(et(f, d.X(0) - 6, d.Y(v.H), String(v.H), { a: "end" }), et(f, d.X(0) - 6, d.Y(v.h0), String(v.h0), { a: "end" }), et(f, d.X(v.T), d.Y(0) + 14, String(v.T)));
        return s;
      },
    },
    // --- tablo ---
    {
      vars: { h: { values: [-2, -1, 1, 2, 3, 4] }, k: { values: [-4, -3, -2, -1, 1, 2, 3, 5, 6] }, a: { values: [-2, -1, 1, 2] }, ...FL },
      where: [],
      text: T("İkinci dereceden bir f fonksiyonunun bazı değerleri tabloda verilmiştir. Aşağıdaki yargıları inceleyiniz.",
        "The table gives some values of a quadratic function f. Examine the statements below.",
        "Die Tabelle gibt einige Werte einer quadratischen Funktion f an. Prüfe die folgenden Aussagen."),
      statements: Y3(
        T("f fonksiyonunun grafiğinin simetri ekseni x = {=h+1-s1} doğrusudur.", "The axis of symmetry of the graph of f is the line x = {=h+1-s1}.", "Die Symmetrieachse des Graphen von f ist die Gerade x = {=h+1-s1}."), "s1 == 1",
        T("f({=h+3}) = {=k + (7 + 2*s2) * a} olur.", "f({=h+3}) = {=k + (7 + 2*s2) * a} holds.", "Es gilt f({=h+3}) = {=k + (7 + 2*s2) * a}."), "s2 == 1",
        T(`f fonksiyonunun alabileceği en ${sec("s3", "küçük", "büyük")} değer {k} olur.`, `The ${sec("s3", "smallest", "largest")} value of f is {k}.`, `Der ${sec("s3", "kleinste", "größte")} Funktionswert von f ist {k}.`), "(s3 == 1 && a > 0) || (s3 == 0 && a < 0)"),
      steps: L3(["f({=h-1}) = f({=h+1}) olduğundan simetri ekseni x = {h} doğrusudur.", "Simetriden f({=h+2}) = f({=h-2}) = {=k+4*a}. Ardışık farklar {a}, {=3*a}, {=5*a} biçiminde artar: f({=h+3}) = {=k+4*a} + ({=5*a}) = {=k+9*a}.", "Değerler eksenden uzaklaştıkça {if:a > 0|büyür: en küçük|küçülür: en büyük} değer f({h}) = {k} olur."],
        ["Since f({=h-1}) = f({=h+1}), the axis of symmetry is x = {h}.", "By symmetry f({=h+2}) = f({=h-2}) = {=k+4*a}. The consecutive differences are {a}, {=3*a}, {=5*a}: f({=h+3}) = {=k+4*a} + ({=5*a}) = {=k+9*a}.", "Away from the axis the values {if:a > 0|increase, so the smallest|decrease, so the largest} value is f({h}) = {k}."],
        ["Wegen f({=h-1}) = f({=h+1}) ist die Symmetrieachse x = {h}.", "Aus der Symmetrie folgt f({=h+2}) = f({=h-2}) = {=k+4*a}. Die Differenzen sind {a}, {=3*a}, {=5*a}: f({=h+3}) = {=k+4*a} + ({=5*a}) = {=k+9*a}.", "Weg von der Achse werden die Werte {if:a > 0|größer, also ist der kleinste|kleiner, also ist der größte} Wert f({h}) = {k}."]),
      figure: (v, f) => {
        const s = f.svg(320, 96);
        s.add(f.table(20, 16, [56, 56, 56, 56, 56], 32, [["x", ...[-2, -1, 0, 1].map((i) => eksi(v.h + i))], ["f(x)", ...[4, 1, 0, 1].map((i) => eksi(v.k + i * v.a))]]));
        return s;
      },
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-parabol-yargi", topic: "mat-fonksiyon", level: 2, type: "statements", ...YARGI[0], scenarios: [{}, ...YARGI.slice(1)] });

  // ---------- 2) Kuralı yazma ----------
  const KURAL = [
    // tepe + nokta
    K({ h: { min: 1, max: 4 }, k: { min: 1, max: 9 }, a: { min: 2, max: 3 }, e: { min: 1, max: 3 }, g: { values: [-4, -3, -2, -1, 2, 3, 4, 5] }, q: "k + a * e * e", x: "a * g * g + k", d1: "a * e * g * g + k", d2: "a * (g + 2 * h) * (g + 2 * h) + k", d3: "a * g * g", d4: "g * g + k" }, ["abs(g) != e", "x <= 90"],
      T("Tepe noktası T({h}, {k}) olan bir parabol A({=h+e}, {q}) noktasından geçmektedir. Bu parabolün apsisi {=h+g} olan noktasının ordinatı kaçtır?",
        "A parabola with vertex T({h}, {k}) passes through A({=h+e}, {q}). What is the y-coordinate of its point with x-coordinate {=h+g}?",
        "Eine Parabel mit Scheitel T({h}, {k}) verläuft durch A({=h+e}, {q}). Welche y-Koordinate hat ihr Punkt mit der x-Koordinate {=h+g}?"),
      L3(["Kural y = a(x − {h})² + {k} biçimindedir.", "A noktası: {q} = a · {=e*e} + {k}, a = {a}.", "x = {=h+g} için y = {a} · {=g*g} + {k} = {x}."],
        ["The rule is y = a(x − {h})² + {k}.", "Point A: {q} = a · {=e*e} + {k}, so a = {a}.", "For x = {=h+g}: y = {a} · {=g*g} + {k} = {x}."],
        ["Die Gleichung hat die Form y = a(x − {h})² + {k}.", "Punkt A: {q} = a · {=e*e} + {k}, also a = {a}.", "Für x = {=h+g}: y = {a} · {=g*g} + {k} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 200), e = v.e, fn = (x) => v.a * (x - v.h) * (x - v.h) + v.k, a = v.h - e * 1.4, b = v.h + e * 1.4;
        const d = duzlem(f, s, Math.min(a, 0) - 0.5, b + 0.8, 0, fn(b) * 1.05);
        s.add(d.egri(fn, a, b));
        nokta(f, s, d.P(v.h, v.k)); nokta(f, s, d.P(v.h + e, v.q));
        s.add(et(f, d.X(v.h), d.Y(v.k) + (d.Y(0) - d.Y(v.k) > 32 ? 15 : -12), "T(" + v.h + ", " + v.k + ")"), et(f, d.X(v.h + e) + 8, d.Y(v.q) + 3, "A(" + (v.h + e) + ", " + v.q + ")", { a: "start" }));
        return s;
      } }),
    // kökler + nokta: fıskiye
    K({ L: { values: [4, 6, 8, 10, 12] }, p: { min: 1, max: 5 }, j: { min: 1, max: 12 }, q: "j * p * (L - p) / 8", x: "j * L * L / 32", d1: "q", d2: "j * L * L / 16", d3: "q * L / (2 * p)", d4: "j * L / 8" }, ["2 * p < L", "(j * p * (L - p)) % 4 == 0", "x <= 10", "x >= 1.5"],
      T("Bir süs havuzunda zemindeki fıskiyeden çıkan su parabol biçiminde bir yol izleyip fıskiyeden {L} m ileride zemine düşüyor. Fıskiyeden yatayda {p} m ileride suyun yüksekliği {q} m'dir. Su en fazla kaç metre yükselir?",
        "Water from a ground-level fountain follows a parabola and lands {L} m away. At a horizontal distance of {p} m from the nozzle the water is {q} m high. What is the greatest height of the water, in metres?",
        "Das Wasser eines Bodenspringbrunnens beschreibt eine Parabel und trifft {L} m entfernt wieder auf. In waagerechtem Abstand {p} m von der Düse ist es {q} m hoch. Welche größte Höhe in Metern erreicht es?"),
      L3(["Kökler 0 ve {L}: h(x) = a · x · ({L} − x).", "{q} = a · {p} · {=L-p}, a = {=j/8:k}.", "Tepe x = {=L/2} noktasındadır: h = {=j/8:k} · {=L/2} · {=L/2} = {=x:k} m."],
        ["Zeros 0 and {L}: h(x) = a · x · ({L} − x).", "{q} = a · {p} · {=L-p}, so a = {=j/8:k}.", "The vertex is at x = {=L/2}: h = {=j/8:k} · {=L/2} · {=L/2} = {=x:k} m."],
        ["Nullstellen 0 und {L}: h(x) = a · x · ({L} − x).", "{q} = a · {p} · {=L-p}, also a = {=j/8:k}.", "Der Scheitel liegt bei x = {=L/2}: h = {=j/8:k} · {=L/2} · {=L/2} = {=x:k} m."]),
      { unit: "m", figure: (v, f) => {
        const s = f.svg(320, 196), k = Math.min(264 / v.L, 112 / v.x), x0 = 160 - (v.L * k) / 2, y0 = 140, X = (x) => x0 + x * k, Y = (y) => y0 - y * k;
        const fn = (x) => (v.j / 8) * x * (v.L - x);
        s.add(f.line(12, y0, 308, y0, "ln thick"), f.polyline(Array.from({ length: 61 }, (_, i) => [X((v.L * i) / 60), Y(fn((v.L * i) / 60))]), "plot"), f.rect(X(0) - 6, y0 - 6, 12, 12, "obj"), f.line(X(v.p), y0, X(v.p), Y(v.q), "dash"), f.circle(X(v.p), Y(v.q), 4, "dot"));
        s.add(et(f, X(v.p) + 6, (y0 + Y(v.q)) / 2, f.n(v.q) + " m", { a: "start" }), f.dimH(X(0), X(v.p), y0 + 22, v.p + " m"), f.dimH(X(0), X(v.L), y0 + 46, v.L + " m"));
        return s;
      } }),
    // simetrik iki nokta
    K({ p: { values: [-3, -2, -1, 1, 2] }, w: { min: 1, max: 4 }, v: { min: 1, max: 9 }, e: { min: 1, max: 4 }, q: "p + 2 * w", m: "p + w", r: "q + e", s: "(r - m) * (r - m) + v", x: "v", d1: "s", d2: "m * m + v", d3: "s - v", d4: "(r - p - q) * (r - p - q) + v" }, ["m != 0", "r != 0"],
      T("f(x) = x² + bx + c fonksiyonu için f({p}) = f({q}) ve f({r}) = {s} eşitlikleri veriliyor. f fonksiyonunun alabileceği en küçük değer kaçtır?",
        "For f(x) = x² + bx + c we have f({p}) = f({q}) and f({r}) = {s}. What is the smallest value of f?",
        "Für f(x) = x² + bx + c gilt f({p}) = f({q}) und f({r}) = {s}. Welcher ist der kleinste Funktionswert von f?"),
      L3(["f({p}) = f({q}) olduğundan simetri ekseni x = {m} doğrusudur: f(x) = (x {if:m < 0|+ {=0-m}|− {m}})² + k.", "f({r}) = {s}: {=(r-m)*(r-m)} + k = {s}, k = {v}.", "En küçük değer {x} olur."],
        ["Since f({p}) = f({q}), the axis is x = {m}: f(x) = (x {if:m < 0|+ {=0-m}|− {m}})² + k.", "f({r}) = {s}: {=(r-m)*(r-m)} + k = {s}, so k = {v}.", "The smallest value is {x}."],
        ["Wegen f({p}) = f({q}) ist die Achse x = {m}: f(x) = (x {if:m < 0|+ {=0-m}|− {m}})² + k.", "f({r}) = {s}: {=(r-m)*(r-m)} + k = {s}, also k = {v}.", "Der kleinste Wert ist {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 204), fn = (x) => (x - v.m) * (x - v.m) + v.v, g = v.r - v.m + 0.4, a = v.m - g, b = v.m + g;
        const d = duzlem(f, s, Math.min(a, 0) - 1, Math.max(b, 0) + 1, 0, fn(b));
        s.add(d.egri(fn, a, b), f.line(d.X(v.p), d.Y(fn(v.p)), d.X(v.q), d.Y(fn(v.q)), "dash"));
        [v.p, v.q, v.r].forEach((x) => { nokta(f, s, d.P(x, fn(x))); s.add(f.line(d.X(x), d.Y(0) - 3, d.X(x), d.Y(0) + 3, "ln")); });
        s.add(et(f, d.X(v.p), d.Y(0) + 14, eksi(v.p), { size: 11 }), et(f, d.X(v.q), d.Y(0) + 14, eksi(v.q), { size: 11 }), et(f, d.X(v.r), d.Y(0) + 14, eksi(v.r), { size: 11 }), et(f, d.X(v.r) - 12, d.Y(v.s) - 2, "(" + eksi(v.r) + ", " + v.s + ")", { a: "end", size: 11 }));
        return s;
      } }),
    // öteleme: ters soru
    K({ a: { min: 2, max: 3 }, h: { min: 2, max: 7 }, k: { min: 1, max: 8 }, c: "a * h * h + k", x: "h", d1: "c - k", d2: "h * h", d3: "a * h", d4: "h + k" }, ["h != a"],
      T("y = {a}x² parabolü sağa doğru birkaç birim ve yukarı doğru {k} birim ötelendiğinde elde edilen parabol y eksenini (0, {c}) noktasında kesiyor. Parabol kaç birim sağa ötelenmiştir?",
        "The parabola y = {a}x² is shifted some units to the right and {k} units up. The new parabola meets the y-axis at (0, {c}). By how many units was it shifted to the right?",
        "Die Parabel y = {a}x² wird um einige Einheiten nach rechts und um {k} Einheiten nach oben verschoben. Die neue Parabel schneidet die y-Achse in (0, {c}). Um wie viele Einheiten wurde sie nach rechts verschoben?"),
      L3(["Ötelenen parabol: y = {a}(x − r)² + {k}, r &gt; 0.", "x = 0: {a}r² + {k} = {c}, r² = {=h*h}.", "r = {x}."],
        ["Shifted parabola: y = {a}(x − r)² + {k}, r &gt; 0.", "x = 0: {a}r² + {k} = {c}, r² = {=h*h}.", "r = {x}."],
        ["Verschobene Parabel: y = {a}(x − r)² + {k}, r &gt; 0.", "x = 0: {a}r² + {k} = {c}, r² = {=h*h}.", "r = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 204), t = 4.2, fn = (x) => (x - t) * (x - t) + 3, g = (x) => x * x, d = duzlem(f, s, -3.5, t + 4, 0, 27);
        s.add(d.egri(g, -3.3, 3.3, "dash"), d.egri(fn, 0, t + 3.6));
        nokta(f, s, d.P(0, fn(0)));
        s.add(f.arrow(d.X(0.3), d.Y(1), d.X(t - 0.8), d.Y(1.8), "ln"), et(f, d.X(0) - 8, d.Y(fn(0)) - 6, "(0, " + v.c + ")", { a: "end" }), et(f, 310, 12, L(f, "kesikli: y = " + v.a + "x²", "dashed: y = " + v.a + "x²", "gestrichelt: y = " + v.a + "x²"), { a: "end", size: 11 }));
        return s;
      } }),
    // üç değerli tablo
    K({ a: { min: 1, max: 3 }, b: { values: [-3, -2, -1, 1, 2, 3, 4] }, c: { min: 1, max: 9 }, n: { min: 4, max: 6 }, y1: "a + b + c", y2: "4 * a + 2 * b + c", x: "a * n * n + b * n + c", d1: "y2 + (n - 2) * (y2 - y1)", d2: "a * n * n + c", d3: "y2 * n / 2", d4: "a * n * n + (a + b) * n + c" }, ["y1 > 0", "y2 > 0"],
      T("İkinci dereceden bir f fonksiyonu için tablodaki değerler veriliyor. Buna göre f({n}) kaçtır?",
        "The table gives values of a quadratic function f. What is f({n})?",
        "Die Tabelle gibt Werte einer quadratischen Funktion f an. Wie groß ist f({n})?"),
      L3(["f(x) = ax² + bx + c; f(0) = {c} olduğundan c = {c}.", "f(1) = {y1} ve f(2) = {y2}: a + b = {=y1-c}, 4a + 2b = {=y2-c}; a = {a}, b = {b}.", "f({n}) = {a} · {=n*n} + {if:b < 0|({b})|{b}} · {n} + {c} = {x}."],
        ["f(x) = ax² + bx + c; f(0) = {c} gives c = {c}.", "f(1) = {y1} and f(2) = {y2}: a + b = {=y1-c}, 4a + 2b = {=y2-c}; a = {a}, b = {b}.", "f({n}) = {a} · {=n*n} + {if:b < 0|({b})|{b}} · {n} + {c} = {x}."],
        ["f(x) = ax² + bx + c; aus f(0) = {c} folgt c = {c}.", "f(1) = {y1} und f(2) = {y2}: a + b = {=y1-c}, 4a + 2b = {=y2-c}; a = {a}, b = {b}.", "f({n}) = {a} · {=n*n} + {if:b < 0|({b})|{b}} · {n} + {c} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 96);
        s.add(f.table(20, 16, [56, 56, 56, 56, 56], 32, [["x", "0", "1", "2", String(v.n)], ["f(x)", String(v.c), String(v.y1), String(v.y2), "?"]]));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-parabol-kural-yazma", topic: "mat-fonksiyon", level: 2, kesir: true, ...KURAL[0], scenarios: [{}, ...KURAL.slice(1)] });

  // ---------- 3) Ters, rasyonel, karekök: iki adım ----------
  const TERS = [
    // f(x) = f⁻¹(x)
    K({ b: { min: 2, max: 10 }, r: { min: 4, max: 20 }, a: "(r - b) * (r - b) - r", x: "r", d1: "2 * b + 1 - r", d2: "r - b", d3: "r + b", d4: "b * b - a" }, ["r >= b + 2", "r <= 2 * b", "a != 0"],
      T("f(x) = √(x {if:a < 0|− {=0-a}|+ {a}}) + {b} fonksiyonunun grafiği ile tersi olan f⁻¹ fonksiyonunun grafiği şekildeki noktada kesişiyor. Bu noktanın apsisi kaçtır?",
        "The graph of f(x) = √(x {if:a < 0|− {=0-a}|+ {a}}) + {b} and the graph of its inverse f⁻¹ intersect at the point shown. What is the x-coordinate of this point?",
        "Der Graph von f(x) = √(x {if:a < 0|− {=0-a}|+ {a}}) + {b} und der Graph der Umkehrfunktion f⁻¹ schneiden sich im gezeigten Punkt. Welche x-Koordinate hat er?"),
      L3(["f artan olduğundan kesişim y = x doğrusu üzerindedir: √(x {if:a < 0|− {=0-a}|+ {a}}) = x − {b}.", "Kare alınca x² − {=2*b+1}x {if:b*b-a < 0|− {=a-b*b}|+ {=b*b-a}} = 0; kökler {r} ve {=2*b+1-r}.", "x − {b} ≥ 0 olmalıdır; yalnız x = {x} sağlar."],
        ["f is increasing, so the graphs meet on y = x: √(x {if:a < 0|− {=0-a}|+ {a}}) = x − {b}.", "Squaring: x² − {=2*b+1}x {if:b*b-a < 0|− {=a-b*b}|+ {=b*b-a}} = 0; roots {r} and {=2*b+1-r}.", "We need x − {b} ≥ 0; only x = {x} works."],
        ["f ist wachsend, also liegt der Schnittpunkt auf y = x: √(x {if:a < 0|− {=0-a}|+ {a}}) = x − {b}.", "Quadrieren: x² − {=2*b+1}x {if:b*b-a < 0|− {=a-b*b}|+ {=b*b-a}} = 0; Lösungen {r} und {=2*b+1-r}.", "Es muss x − {b} ≥ 0 gelten; nur x = {x} passt."]),
      { figure: (v, f) => {
        const s = f.svg(320, 244), F = (x) => Math.sqrt(x + v.a) + v.b, x1 = -v.a, x2 = v.r * 1.5 - x1 * 0.2, mx = Math.max(x2, F(x2)), mn = Math.min(0, x1, v.b);
        const k = 200 / (mx - mn), X = (x) => 56 + (x - mn) * k, Y = (y) => 222 - (y - mn) * k;
        const P = Array.from({ length: 81 }, (_, i) => { const t = (i / 80) ** 2, x = x1 + (x2 - x1) * t; return [x, F(x)]; });
        s.add(f.arrow(40, Y(0), 284, Y(0), "thin"), f.text(286, Y(0) + 13, "x", { size: 11 }), f.arrow(X(0), 234, X(0), 8, "thin"), f.text(X(0) - 10, 14, "y", { size: 11 }));
        s.add(f.line(X(mn), Y(mn), X(mx), Y(mx), "dash"), f.polyline(P.map((p) => [X(p[0]), Y(p[1])]), "ln thick"), f.polyline(P.map((p) => [X(p[1]), Y(p[0])]), "plot"), f.circle(X(v.r), Y(v.r), 4, "dot"));
        s.add(et(f, X(x2) + 10, Y(F(x2)), "f"), et(f, X(F(x2)) + 10, Y(x2) + 4, "f⁻¹"), et(f, X(mx) + 14, Y(mx), "y = x", { size: 11 }), et(f, X(v.r) + 12, Y(v.r) + 12, "?", { size: 13 }));
        return s;
      } }),
    // ters fonksiyonun tanım kümesi
    K({ a: { values: [-4, -3, -2, -1, 1, 2, 3, 4, 5, 6] }, b: { min: 1, max: 5 }, n: { min: 5, max: 45 }, c: "a + n", q: "floor(sqrt(n))", x: "q + 1", d1: "2 * q + 1", d2: "q", d3: "n + 1", d4: "floor(sqrt(c)) + b + 1" }, ["c > 0"],
      T("f(x) = √(x {if:a > 0|− {a}|+ {=0-a}}) + {b} fonksiyonunun tersi f⁻¹ olsun. f⁻¹(x) ≤ {c} eşitsizliğini sağlayan kaç tam sayı x vardır?",
        "Let f⁻¹ be the inverse of f(x) = √(x {if:a > 0|− {a}|+ {=0-a}}) + {b}. How many integers x satisfy f⁻¹(x) ≤ {c}?",
        "f⁻¹ sei die Umkehrfunktion von f(x) = √(x {if:a > 0|− {a}|+ {=0-a}}) + {b}. Wie viele ganze Zahlen x erfüllen f⁻¹(x) ≤ {c}?"),
      L3(["f⁻¹(x) = (x − {b})² {if:a > 0|+ {a}|− {=0-a}}; tanım kümesi f fonksiyonunun görüntü kümesidir: x ≥ {b}.", "(x − {b})² ≤ {n} ve x ≥ {b}: {b} ≤ x ≤ {b} + √{n}.", "Tam sayılar {b}, …, {=b+q}: toplam {x} tane."],
        ["f⁻¹(x) = (x − {b})² {if:a > 0|+ {a}|− {=0-a}}; its domain is the range of f: x ≥ {b}.", "(x − {b})² ≤ {n} and x ≥ {b}: {b} ≤ x ≤ {b} + √{n}.", "Integers {b}, …, {=b+q}: {x} of them."],
        ["f⁻¹(x) = (x − {b})² {if:a > 0|+ {a}|− {=0-a}}; der Definitionsbereich ist der Wertebereich von f: x ≥ {b}.", "(x − {b})² ≤ {n} und x ≥ {b}: {b} ≤ x ≤ {b} + √{n}.", "Ganze Zahlen {b}, …, {=b+q}: {x} Stück."]),
      { figure: (v, f) => {
        const s = f.svg(320, 196), w = 9, F = (x) => Math.sqrt(x - v.a) + v.b, d = duzlem(f, s, Math.min(v.a, 0) - 1.5, v.a + w + 1, 0, F(v.a + w) + 1);
        s.add(f.polyline(Array.from({ length: 61 }, (_, i) => { const x = v.a + w * (i / 60) ** 2; return d.P(x, F(x)); }), "ln thick"), f.line(d.X(v.a), d.Y(v.b), d.X(v.a), d.Y(0), "dash"));
        nokta(f, s, d.P(v.a, v.b));
        s.add(et(f, d.X(v.a) + 6, d.Y(v.b) + 13, "(" + eksi(v.a) + ", " + v.b + ")", { a: "start" }), et(f, d.X(v.a + w) - 4, d.Y(F(v.a + w)) - 11, "f"));
        return s;
      } }),
    // rasyonel: asimptot kesişiminin uzaklığı
    K({ j: { min: 1, max: 6 }, sx: { values: [-1, 1] }, a: { min: 2, max: 7 }, c: { values: [-3, -2, -1, 1, 2, 3, 4, 5] }, b: { min: 1, max: 9 }, dx: "pick(j, 3, 4, 6, 8, 5, 12)", dy: "pick(j, 4, 3, 8, 6, 12, 5)", z: "pick(j, 5, 5, 10, 10, 13, 13)", p: "c - sx * dx", r: "a - dy", x: "z", d1: "dx + dy", d2: "z * z", d3: "max(dx, dy)", d4: "abs(dx - dy)" }, ["b + a * c != 0"],
      T("f(x) = ({a}x + {b}) / (x {if:c > 0|− {c}|+ {=0-c}}) fonksiyonu x = m için tanımsızdır ve hiçbir x için n değerini almaz. A(m, n) noktasının P({p}, {r}) noktasına uzaklığı kaç birimdir?",
        "f(x) = ({a}x + {b}) / (x {if:c > 0|− {c}|+ {=0-c}}) has no value for x = m and never takes the value n. What is the distance from A(m, n) to P({p}, {r})?",
        "f(x) = ({a}x + {b}) / (x {if:c > 0|− {c}|+ {=0-c}}) ist für x = m nicht definiert und nimmt den Wert n nie an. Wie weit ist A(m, n) von P({p}, {r}) entfernt?"),
      L3(["Payda x = {c} için sıfırdır: m = {c}. f(x) = {a} + {=b+a*c} / (x {if:c > 0|− {c}|+ {=0-c}}) olduğundan n = {a}.", "A({c}, {a}) ile P({p}, {r}) arasında yatay fark {dx}, düşey fark {dy}.", "Uzaklık √({=dx*dx} + {=dy*dy}) = {x} birim."],
        ["The denominator is zero at x = {c}: m = {c}. Since f(x) = {a} + {=b+a*c} / (x {if:c > 0|− {c}|+ {=0-c}}), n = {a}.", "Between A({c}, {a}) and P({p}, {r}) the horizontal difference is {dx}, the vertical one {dy}.", "Distance √({=dx*dx} + {=dy*dy}) = {x}."],
        ["Der Nenner ist bei x = {c} null: m = {c}. Wegen f(x) = {a} + {=b+a*c} / (x {if:c > 0|− {c}|+ {=0-c}}) ist n = {a}.", "Zwischen A({c}, {a}) und P({p}, {r}) beträgt der waagerechte Unterschied {dx}, der senkrechte {dy}.", "Abstand √({=dx*dx} + {=dy*dy}) = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), k = v.b + v.a * v.c, F = (x) => v.a + k / (x - v.c), sg = Math.sign(k);
        const w = Math.max(8, 2.8 * Math.sqrt(Math.abs(k))), e = Math.abs(k) / w;
        const xa = Math.min(v.p, v.c - w) - 1, xb = Math.max(v.p, v.c + w) + 1, ya = Math.min(v.r, v.a - w) - 1, yb = Math.max(v.r, v.a + w, 0) + 1;
        const d = duzlem(f, s, Math.min(xa, -1), Math.max(xb, 1), Math.min(ya, -1), yb, { h: 180 });
        s.add(d.egri(F, v.c + e, v.c + w), d.egri(F, v.c - w, v.c - e));
        nokta(f, s, d.P(v.p, v.r));
        s.add(et(f, d.X(v.p), d.Y(v.r) + (v.r >= 0 ? -13 : 14), "P(" + eksi(v.p) + ", " + eksi(v.r) + ")"), et(f, d.X(v.c + w), d.Y(F(v.c + w)) - sg * 12, "f"));
        return s;
      } }),
    // ardışık dönüşüm
    K({ n: { min: 1, max: 7 }, s: { min: 2, max: 7 }, b: "n + s", m: "b * b - s * s", x: "s * s", d1: "s", d2: "b * b", d3: "m - n * n", d4: "b * b - n * n" }, [],
      T("f(x) = √x fonksiyonunun grafiği a birim sola ötelenip x eksenine göre yansıtılıyor, sonra b birim yukarı öteleniyor (a, b pozitif). Elde edilen g fonksiyonunun grafiği y eksenini (0, {n}), x eksenini ({m}, 0) noktasında kesiyor. a kaçtır?",
        "The graph of f(x) = √x is shifted a units to the left, reflected in the x-axis and then shifted b units up (a, b positive). The graph of the resulting g meets the y-axis at (0, {n}) and the x-axis at ({m}, 0). What is a?",
        "Der Graph von f(x) = √x wird um a Einheiten nach links verschoben, an der x-Achse gespiegelt und dann um b Einheiten nach oben verschoben (a, b positiv). Der Graph der neuen Funktion g schneidet die y-Achse in (0, {n}) und die x-Achse in ({m}, 0). Wie groß ist a?"),
      L3(["g(x) = b − √(x + a). g(0) = {n} olduğundan b = {n} + √a.", "g({m}) = 0 olduğundan b² = {m} + a.", "({n} + √a)² = {m} + a: {=2*n}√a = {=m-n*n}, √a = {s}, a = {x}."],
        ["g(x) = b − √(x + a). g(0) = {n} gives b = {n} + √a.", "g({m}) = 0 gives b² = {m} + a.", "({n} + √a)² = {m} + a: {=2*n}√a = {=m-n*n}, √a = {s}, a = {x}."],
        ["g(x) = b − √(x + a). Aus g(0) = {n} folgt b = {n} + √a.", "Aus g({m}) = 0 folgt b² = {m} + a.", "({n} + √a)² = {m} + a: {=2*n}√a = {=m-n*n}, √a = {s}, a = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 214), a = v.s * v.s, G = (x) => v.b - Math.sqrt(x + a), xa = -a, xb = v.m * 1.25;
        const d = duzlem(f, s, xa - (xb - xa) * 0.06, xb, Math.min(G(xb), -1), v.b + 1.5, { h: 160 });
        s.add(f.polyline(Array.from({ length: 61 }, (_, i) => { const x = xa + (xb - xa) * (i / 60) ** 2; return d.P(x, G(x)); }), "ln thick"));
        nokta(f, s, d.P(0, v.n)); nokta(f, s, d.P(v.m, 0)); nokta(f, s, d.P(xa, v.b));
        s.add(et(f, d.X(0) + 8, d.Y(v.n) - 9, "(0, " + v.n + ")", { a: "start" }), et(f, d.X(v.m), d.Y(0) - 12, "(" + v.m + ", 0)"), et(f, d.X(xa + (xb - xa) * 0.2) + 6, d.Y(G(xa + (xb - xa) * 0.2)) - 11, "g"));
        return s;
      } }),
    // karekök fonksiyonu ve kare alanı
    K({ e: { min: 1, max: 6 }, s: { min: 4, max: 15 }, E: "2 * e * s + e * e", x: "s * s", d1: "s", d2: "E - e * e", d3: "(s + e) * (s + e)", d4: "(E / (2 * e)) * (E / (2 * e))" }, ["s != 2 * e"],
      T("Alanı x cm² olan kare biçimli bir seramik karonun kenarı {e} cm uzatılınca yeni karenin kenar uzunluğu f(x) = √x + {e} cm oluyor. Yeni karonun alanı eskisinden {E} cm² fazla olduğuna göre x kaçtır?",
        "A square tile has area x cm². If its side is lengthened by {e} cm, the side of the new square is f(x) = √x + {e} cm. The new tile's area is {E} cm² larger than the old one. What is x?",
        "Eine quadratische Fliese hat die Fläche x cm². Verlängert man die Seite um {e} cm, hat das neue Quadrat die Seitenlänge f(x) = √x + {e} cm. Die neue Fliese ist {E} cm² größer. Wie groß ist x?"),
      L3(["Yeni alan (√x + {e})² = x + {=2*e}√x + {=e*e}.", "x + {=2*e}√x + {=e*e} = x + {E}: {=2*e}√x = {=E-e*e}.", "√x = {s}, x = {x}."],
        ["New area (√x + {e})² = x + {=2*e}√x + {=e*e}.", "x + {=2*e}√x + {=e*e} = x + {E}: {=2*e}√x = {=E-e*e}.", "√x = {s}, x = {x}."],
        ["Neue Fläche (√x + {e})² = x + {=2*e}√x + {=e*e}.", "x + {=2*e}√x + {=e*e} = x + {E}: {=2*e}√x = {=E-e*e}.", "√x = {s}, x = {x}."]),
      { figure: (v, f) => {
        const k = 150 / (v.s + v.e), a = v.s * k, b = v.e * k, x = 130 - (a + b) / 2, s = f.svg(320, 196);
        s.add(f.rect(x, 14, a + b, a + b, "liq"), f.rect(x, 14, a + b, a + b, "ln"), f.rect(x, 14 + b, a, a, "liq2"), f.rect(x, 14 + b, a, a, "ln"));
        s.add(et(f, x + a / 2, 14 + b + a / 2, "x cm²"), f.dimH(x + a, x + a + b, 182, v.e + " cm"), et(f, x + a + b + 8, 14 + b + a / 2, "√x + " + v.e, { a: "start" }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-ters-rasyonel-karekok-zor", topic: "mat-fonksiyon", level: 3, kesir: true, ...TERS[0], scenarios: [{}, ...TERS.slice(1)] });
})();
