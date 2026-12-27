// MATEMATİK · 10. sınıf: ikinci derece denklem yargıları, eşitsizlik modelleri (açık uçlu) ve çarpanlı eşitsizlikler (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-cebir-yargi-acik.js kökleri ve aralıkları tarayarak bulur.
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
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = 36, y0 = 24, w = o.w || 248, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 61 }, (_, i) => { const x = a + ((b - a) * i) / 60; return [X(x), Y(fn(x))]; }), cls || "ln thick");
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 4, bos ? "obj" : "dot"));
  const sec = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (t1, truth1, t2, truth2, t3, truth3) => [{ text: t1, truth: truth1 }, { text: t2, truth: truth2 }, { text: t3, truth: truth3 }];
  // açık uçlu bölümler
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const ek = (e) => `{if:${e} < 0|− {=0-(${e})}|+ {=${e}}}`;
  const tnum = (n) => (n < 0 ? " − " + -n : " + " + n);
  // sayı doğrusu
  const dogru = (f, s, lo, hi, y) => {
    const X = (v) => 24 + ((v - lo) / (hi - lo)) * 272;
    s.add(f.arrow(12, y, 310, y, "ln", 7));
    const adim = hi - lo > 16 ? 2 : 1;
    for (let v = lo; v <= hi; v += adim) s.add(f.line(X(v), y - 4, X(v), y + 4, "thin"), f.text(X(v), y + 15, eksi(v), { size: 10 }));
    return X;
  };

  // ---------- 1) İkinci derece denklem yargıları ----------
  const YARGI = [
    // --- üç denklemin ayırtacı ---
    {
      vars: { p: { values: [-5, -4, -3, -2, 2, 3, 4, 5] }, u: { min: 1, max: 6 }, q: { values: [-6, -5, -4, -3, 3, 4, 5, 6] }, w: { min: 1, max: 5 }, m: { values: [-9, -7, -5, -3, 3, 5, 7, 9] }, v: { min: 1, max: 3 }, ...FL, cA: "p * p - (2 * s1 - 1) * u", cB: "q * q + (1 - s2) * w", nC: "floor(m * m / 8) + (2 * s3 - 1) * v" },
      where: ["cA != 0", "nC != 0"],
      text: T("Tabloda A, B ve C ikinci derece denklemleri verilmiştir. Aşağıdaki yargıları inceleyiniz.",
        "The table lists the quadratic equations A, B and C. Examine the statements below.",
        "Die Tabelle zeigt die quadratischen Gleichungen A, B und C. Prüfe die folgenden Aussagen."),
      statements: Y3(
        T("A denkleminin iki farklı gerçek kökü vardır.", "Equation A has two distinct real roots.", "Gleichung A hat zwei verschiedene reelle Lösungen."), "s1 == 1",
        T("B denkleminin birbirine eşit iki gerçek kökü vardır.", "Equation B has two equal real roots.", "Gleichung B hat zwei gleiche reelle Lösungen."), "s2 == 1",
        T("C denkleminin gerçek kökü yoktur.", "Equation C has no real root.", "Gleichung C hat keine reelle Lösung."), "s3 == 1"),
      steps: L3(["A için Δ = {=4*p*p} − 4 · ({cA}) = {=4*p*p-4*cA}: {if:4 * p * p - 4 * cA > 0|pozitif, iki farklı kök|negatif, gerçek kök yok}.", "B için Δ = {=4*q*q} − 4 · {cB} = {=4*q*q-4*cB}: {if:4 * q * q - 4 * cB == 0|sıfır, eşit kökler|negatif, gerçek kök yok}.", "C için Δ = {=m*m} − 8 · ({nC}) = {=m*m-8*nC}: {if:m * m - 8 * nC < 0|negatif, gerçek kök yok|pozitif, iki farklı kök}."],
        ["For A, Δ = {=4*p*p} − 4 · ({cA}) = {=4*p*p-4*cA}: {if:4 * p * p - 4 * cA > 0|positive, two distinct roots|negative, no real root}.", "For B, Δ = {=4*q*q} − 4 · {cB} = {=4*q*q-4*cB}: {if:4 * q * q - 4 * cB == 0|zero, equal roots|negative, no real root}.", "For C, Δ = {=m*m} − 8 · ({nC}) = {=m*m-8*nC}: {if:m * m - 8 * nC < 0|negative, no real root|positive, two distinct roots}."],
        ["Für A ist Δ = {=4*p*p} − 4 · ({cA}) = {=4*p*p-4*cA}: {if:4 * p * p - 4 * cA > 0|positiv, zwei Lösungen|negativ, keine reelle Lösung}.", "Für B ist Δ = {=4*q*q} − 4 · {cB} = {=4*q*q-4*cB}: {if:4 * q * q - 4 * cB == 0|null, gleiche Lösungen|negativ, keine reelle Lösung}.", "Für C ist Δ = {=m*m} − 8 · ({nC}) = {=m*m-8*nC}: {if:m * m - 8 * nC < 0|negativ, keine reelle Lösung|positiv, zwei Lösungen}."]),
      figure: (v, f) => {
        const s = f.svg(320, 128);
        const d = (a, b, c) => (a === 1 ? "" : a) + "x²" + (b < 0 ? " − " + (b === -1 ? "" : -b) : " + " + (b === 1 ? "" : b)) + "x" + tnum(c) + " = 0";
        s.add(f.table(40, 8, [50, 190], 27, [["", L(f, "denklem", "equation", "Gleichung")], ["A", d(1, -2 * v.p, v.cA)], ["B", d(1, -2 * v.q, v.cB)], ["C", d(2, v.m, v.nC)]]));
        return s;
      },
    },
    // --- kök–katsayı ilişkisi ---
    {
      vars: { a: { values: [2, 3, 4, 5] }, b: { values: [-11, -9, -7, -5, -3, 3, 5, 7, 9, 11] }, c: { values: [-8, -6, -4, -2, -1, 1, 2, 4, 6] }, ...FL },
      where: ["b * b - 4 * a * c > 0", "abs(b) != abs(c)"],
      text: T("{a}x² " + ek("b") + "x " + ek("c") + " = 0 denkleminin kökleri x₁ ve x₂'dir. Aşağıdaki yargıları inceleyiniz.",
        "x₁ and x₂ are the roots of {a}x² " + ek("b") + "x " + ek("c") + " = 0. Examine the statements below.",
        "x₁ und x₂ sind die Lösungen von {a}x² " + ek("b") + "x " + ek("c") + " = 0. Prüfe die folgenden Aussagen."),
      statements: Y3(
        T(`x₁ + x₂ = ${sec("s1", "{=(0-b)/a:k}", "{=b/a:k}")} olur.`, `x₁ + x₂ = ${sec("s1", "{=(0-b)/a:k}", "{=b/a:k}")} holds.`, `Es gilt x₁ + x₂ = ${sec("s1", "{=(0-b)/a:k}", "{=b/a:k}")}.`), "s1 == 1",
        T(`x₁ · x₂ = ${sec("s2", "{=c/a:k}", "{=(0-c)/a:k}")} olur.`, `x₁ · x₂ = ${sec("s2", "{=c/a:k}", "{=(0-c)/a:k}")} holds.`, `Es gilt x₁ · x₂ = ${sec("s2", "{=c/a:k}", "{=(0-c)/a:k}")}.`), "s2 == 1",
        T(`1/x₁ + 1/x₂ = ${sec("s3", "{=(0-b)/c:k}", "{=(0-c)/b:k}")} olur.`, `1/x₁ + 1/x₂ = ${sec("s3", "{=(0-b)/c:k}", "{=(0-c)/b:k}")} holds.`, `Es gilt 1/x₁ + 1/x₂ = ${sec("s3", "{=(0-b)/c:k}", "{=(0-c)/b:k}")}.`), "s3 == 1"),
      steps: L3(["x₁ + x₂ = −b/a = {=(0-b)/a:k}.", "x₁ · x₂ = c/a = {=c/a:k}.", "1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁ · x₂) = −b/c = {=(0-b)/c:k}."],
        ["x₁ + x₂ = −b/a = {=(0-b)/a:k}.", "x₁ · x₂ = c/a = {=c/a:k}.", "1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁ · x₂) = −b/c = {=(0-b)/c:k}."],
        ["x₁ + x₂ = −b/a = {=(0-b)/a:k}.", "x₁ · x₂ = c/a = {=c/a:k}.", "1/x₁ + 1/x₂ = (x₁ + x₂)/(x₁ · x₂) = −b/c = {=(0-b)/c:k}."]),
      figure: (v, f) => {
        const s = f.svg(320, 150);
        kutu(f, s, 60, 8, 200, 34, "liq"); s.add(f.text(160, 25, v.a + "x²" + tnum(v.b) + "x" + tnum(v.c) + " = 0", { size: 13, cls: "b" }));
        s.add(f.arrow(130, 44, 80, 74, "ln", 7), f.arrow(190, 44, 240, 74, "ln", 7));
        [[80, "x₁"], [240, "x₂"]].forEach(([x, t]) => s.add(f.circle(x, 90, 15, "liq2"), f.circle(x, 90, 15, "ln"), f.text(x, 90, t, { size: 13, cls: "b" })));
        s.add(f.text(160, 126, "x₁ + x₂ = ?   x₁ · x₂ = ?", { size: 12 }));
        return s;
      },
    },
    // --- köklerin işareti ---
    {
      vars: { r1: { values: [-9, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5] }, r2: { values: [-8, -5, -4, -3, -2, -1, 1, 3, 6, 7, 8] }, ...FL, S: "r1 + r2", P: "r1 * r2" },
      where: ["S != 0", "r1 != r2"],
      text: T("x² " + ek("0-S") + "x " + ek("P") + " = 0 denkleminin iki farklı gerçek kökü vardır. Kökleri bulmadan ya da bularak aşağıdaki yargıları inceleyiniz.",
        "The equation x² " + ek("0-S") + "x " + ek("P") + " = 0 has two distinct real roots. Examine the statements below, with or without finding the roots.",
        "Die Gleichung x² " + ek("0-S") + "x " + ek("P") + " = 0 hat zwei verschiedene reelle Lösungen. Prüfe die Aussagen, mit oder ohne die Lösungen zu berechnen."),
      statements: Y3(
        T(`Kökler ${sec("s1", "aynı", "zıt")} işaretlidir.`, `The roots have ${sec("s1", "the same sign", "opposite signs")}.`, `Die Lösungen haben ${sec("s1", "dasselbe Vorzeichen", "verschiedene Vorzeichen")}.`), "(s1 == 1 && P > 0) || (s1 == 0 && P < 0)",
        T(`Mutlak değeri büyük olan kök ${sec("s2", "pozitiftir", "negatiftir")}.`, `The root with the larger absolute value is ${sec("s2", "positive", "negative")}.`, `Die Lösung mit dem größeren Betrag ist ${sec("s2", "positiv", "negativ")}.`), "(s2 == 1 && S > 0) || (s2 == 0 && S < 0)",
        T("Köklerin kareleri toplamı {=S*S-2*P*(2*s3-1)} olur.", "The sum of the squares of the roots is {=S*S-2*P*(2*s3-1)}.", "Die Summe der Quadrate der Lösungen ist {=S*S-2*P*(2*s3-1)}."), "s3 == 1"),
      steps: L3(["x₁ · x₂ = {P} {if:P > 0|pozitif: kökler aynı işaretli|negatif: kökler zıt işaretli}.", "x₁ + x₂ = {S} {if:S > 0|pozitif: büyük mutlak değerli kök pozitiftir|negatif: büyük mutlak değerli kök negatiftir}.", "x₁² + x₂² = ({S})² − 2 · ({P}) = {=S*S-2*P}."],
        ["x₁ · x₂ = {P} is {if:P > 0|positive: same signs|negative: opposite signs}.", "x₁ + x₂ = {S} is {if:S > 0|positive: the root with larger absolute value is positive|negative: the root with larger absolute value is negative}.", "x₁² + x₂² = ({S})² − 2 · ({P}) = {=S*S-2*P}."],
        ["x₁ · x₂ = {P} ist {if:P > 0|positiv: gleiche Vorzeichen|negativ: verschiedene Vorzeichen}.", "x₁ + x₂ = {S} ist {if:S > 0|positiv: die betragsgrößere Lösung ist positiv|negativ: die betragsgrößere Lösung ist negativ}.", "x₁² + x₂² = ({S})² − 2 · ({P}) = {=S*S-2*P}."]),
      figure: (v, f) => {
        const s = f.svg(320, 112);
        s.add(f.arrow(16, 62, 308, 62, "ln", 7), f.line(160, 55, 160, 69, "ln"), f.text(160, 80, "0", { size: 11 }));
        s.add(f.text(80, 36, L(f, "negatif kök?", "negative root?", "negative Lösung?"), { size: 12 }), f.text(240, 36, L(f, "pozitif kök?", "positive root?", "positive Lösung?"), { size: 12 }), f.text(160, 98, "x₁ = ?   x₂ = ?", { size: 12 }));
        return s;
      },
    },
    // --- çarpanlı biçim ve grafik ---
    {
      vars: { p: { min: 1, max: 6 }, q: { min: 1, max: 6 }, m: { min: 1, max: 4 }, ...FL, Kk: "m * (m + p + q)" },
      where: ["p != q"],
      text: T("Şekilde f(x) = x − {p} ve g(x) = x + {q} doğrusal fonksiyonlarının grafikleri verilmiştir; h(x) = f(x) · g(x) olsun. Aşağıdaki yargıları inceleyiniz.",
        "The figure shows the graphs of the linear functions f(x) = x − {p} and g(x) = x + {q}; let h(x) = f(x) · g(x). Examine the statements below.",
        "Die Abbildung zeigt die Graphen der linearen Funktionen f(x) = x − {p} und g(x) = x + {q}; sei h(x) = f(x) · g(x). Prüfe die folgenden Aussagen."),
      statements: Y3(
        T(`h(x) = 0 denkleminin kökler toplamı ${sec("s1", "{=p-q}", "{=q-p}")} olur.`, `The sum of the roots of h(x) = 0 is ${sec("s1", "{=p-q}", "{=q-p}")}.`, `Die Summe der Lösungen von h(x) = 0 ist ${sec("s1", "{=p-q}", "{=q-p}")}.`), "s1 == 1",
        T("h(x) = {Kk} denkleminin köklerinden biri {=p+m+1-s2} olur.", "One root of h(x) = {Kk} is {=p+m+1-s2}.", "Eine Lösung von h(x) = {Kk} ist {=p+m+1-s2}."), "s2 == 1",
        T(`−{q} &lt; x &lt; {p} koşulunu sağlayan her x için h(x) ${sec("s3", "&lt; 0", "&gt; 0")} olur.`, `For every x with −{q} &lt; x &lt; {p}, h(x) ${sec("s3", "&lt; 0", "&gt; 0")} holds.`, `Für alle x mit −{q} &lt; x &lt; {p} gilt h(x) ${sec("s3", "&lt; 0", "&gt; 0")}.`), "s3 == 1"),
      steps: L3(["h(x) = 0 ancak f(x) = 0 ya da g(x) = 0 olunca sağlanır: kökler {p} ve −{q}, toplam {=p-q}.", "h({=p+m}) = {m} · {=p+m+q} = {Kk}; h({=p+m+1}) = {=(m+1)*(m+1+p+q)}.", "Aralıkta f negatif, g pozitif olduğundan h &lt; 0."],
        ["h(x) = 0 exactly when f(x) = 0 or g(x) = 0: roots {p} and −{q}, sum {=p-q}.", "h({=p+m}) = {m} · {=p+m+q} = {Kk}; h({=p+m+1}) = {=(m+1)*(m+1+p+q)}.", "On the interval f is negative and g positive, so h &lt; 0."],
        ["h(x) = 0 genau wenn f(x) = 0 oder g(x) = 0: Lösungen {p} und −{q}, Summe {=p-q}.", "h({=p+m}) = {m} · {=p+m+q} = {Kk}; h({=p+m+1}) = {=(m+1)*(m+1+p+q)}.", "Im Intervall ist f negativ und g positiv, also h &lt; 0."]),
      figure: (v, f) => {
        const s = f.svg(320, 214), a = -v.q - 2, b = v.p + 2;
        const d = duzlem(f, s, a, b, a - v.p, b + v.q, { h: 160 });
        s.add(d.egri((x) => x - v.p, a, b), d.egri((x) => x + v.q, a, b, "plot"));
        nokta(f, s, d.P(v.p, 0)); nokta(f, s, d.P(-v.q, 0));
        s.add(et(f, d.X(v.p) + 5, d.Y(0) + 13, String(v.p), { a: "start" }), et(f, d.X(-v.q) - 5, d.Y(0) - 12, eksi(-v.q), { a: "end" }), et(f, d.X(b) + 9, d.Y(b - v.p), "f"), et(f, d.X(b) + 9, d.Y(b + v.q), "g"));
        return s;
      },
    },
    // --- model denklemi ---
    {
      vars: { x: { min: 6, max: 15 }, d: { min: 2, max: 8 }, e: { min: 2, max: 5 }, ...FL, A: "x * (x + d) - e * e" },
      where: ["A > e * e"],
      text: T("Uzun kenarı kısa kenarından {d} cm fazla olan dikdörtgen biçimli bir kartonun bir köşesinden kenarı {e} cm olan kare kesilip atılıyor; kalan parçanın alanı {A} cm²'dir (şekil). Kartonun kısa kenarı x cm'dir. Aşağıdaki yargıları inceleyiniz.",
        "A rectangular card whose long side is {d} cm longer than its short side has a square of side {e} cm cut from one corner; the remaining piece has area {A} cm² (see figure). The short side is x cm. Examine the statements below.",
        "Bei einem rechteckigen Karton, dessen lange Seite {d} cm länger ist als die kurze, wird an einer Ecke ein Quadrat mit Seite {e} cm abgeschnitten; der Rest hat {A} cm² (Abbildung). Die kurze Seite ist x cm. Prüfe die folgenden Aussagen."),
      statements: Y3(
        T(`x, x² + {d}x − ${sec("s1", "{=A+e*e}", "{=A-e*e}")} = 0 denklemini sağlar.`, `x satisfies x² + {d}x − ${sec("s1", "{=A+e*e}", "{=A-e*e}")} = 0.`, `x erfüllt x² + {d}x − ${sec("s1", "{=A+e*e}", "{=A-e*e}")} = 0.`), "s1 == 1",
        T(`Kalan alan koşulundan kurulan doğru denklemin ${sec("s2", "yalnız bir kökü kısa kenar olabilir", "iki kökü de kısa kenar olabilir")}.`, `Of the correct equation built from the area condition, ${sec("s2", "only one root can be the short side", "both roots can be the short side")}.`, `Von der richtig aufgestellten Flächengleichung ${sec("s2", "kommt nur eine Lösung als kurze Seite infrage", "kommen beide Lösungen als kurze Seite infrage")}.`), "s2 == 1",
        T("Kalan parçanın çevresi {=4*x+2*d-(1-s3)*2*e} cm'dir.", "The perimeter of the remaining piece is {=4*x+2*d-(1-s3)*2*e} cm.", "Der Umfang des Reststücks beträgt {=4*x+2*d-(1-s3)*2*e} cm."), "s3 == 1"),
      steps: L3(["x(x + {d}) − {=e*e} = {A}, yani x² + {d}x − {=A+e*e} = 0.", "Köklerin çarpımı negatif olduğundan biri negatiftir; x = {x}.", "Köşeden kare kesmek çevreyi değiştirmez: 4 · {x} + 2 · {d} = {=4*x+2*d} cm."],
        ["x(x + {d}) − {=e*e} = {A}, i.e. x² + {d}x − {=A+e*e} = 0.", "The product of the roots is negative, so one root is negative; x = {x}.", "Cutting a square from a corner keeps the perimeter: 4 · {x} + 2 · {d} = {=4*x+2*d} cm."],
        ["x(x + {d}) − {=e*e} = {A}, also x² + {d}x − {=A+e*e} = 0.", "Das Produkt der Lösungen ist negativ, eine Lösung ist negativ; x = {x}.", "Ein Eckquadrat ändert den Umfang nicht: 4 · {x} + 2 · {d} = {=4*x+2*d} cm."]),
      figure: (v, f) => {
        const k = 190 / (v.x + v.d), W = (v.x + v.d) * k, H = v.x * k, e = v.e * k, X0 = 60, Y0 = 22, s = f.svg(320, H + 70);
        const p = [[X0, Y0], [X0 + W - e, Y0], [X0 + W - e, Y0 + e], [X0 + W, Y0 + e], [X0 + W, Y0 + H], [X0, Y0 + H]];
        s.add(f.poly(p, "liq"), f.polyline([...p, p[0]], "ln"), f.rect(X0 + W - e, Y0, e, e, "dash"));
        s.add(f.dimH(X0, X0 + W, Y0 + H + 16, "x + " + v.d, true), f.dimV(X0 - 14, Y0, Y0 + H, "x", true), f.text(X0 + W + 8, Y0 + e / 2, v.e + " cm", { size: 11, a: "start" }), f.text(X0 + W - e / 2, Y0 - 10, v.e + " cm", { size: 11 }));
        return s;
      },
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-ikinci-derece-yargi", topic: "mat-cebir", level: 2, type: "statements", ...YARGI[0], scenarios: [{}, ...YARGI.slice(1)] });

  // ---------- 2) Açık uçlu: eşitsizlik modelleri ----------
  const AC = [
    // --- kâr aralığı ---
    {
      vars: { r1: { min: 2, max: 8 }, w: { min: 3, max: 6 }, j: { min: 1, max: 4 }, u: { min: 2, max: 4 }, v: "r1 + w" },
      where: ["j < w", "u < w", "j != u"],
      text: gir("Bir atölyede x yüz adet ürün satıldığında elde edilen aylık kâr, bin TL cinsinden K(x) = −x² + {=2*v}x − {=r1*(r1+2*w)} fonksiyonuyla modelleniyor. Kâr negatifse atölye zarar eder.",
        "The monthly profit of a workshop when x hundred items are sold is modelled, in thousand TL, by K(x) = −x² + {=2*v}x − {=r1*(r1+2*w)}. A negative value means a loss.",
        "Der monatliche Gewinn einer Werkstatt bei x Hundert verkauften Stück wird in Tausend TL durch K(x) = −x² + {=2*v}x − {=r1*(r1+2*w)} beschrieben. Negative Werte bedeuten Verlust."),
      figure: (v, f) => {
        const s = f.svg(320, 150);
        s.add(f.arrow(40, 100, 292, 100, "ln", 7), f.arrow(60, 140, 60, 16, "ln", 7), f.text(308, 138, L(f, "x (yüz adet)", "x (hundreds)", "x (Hundert)"), { size: 11, a: "end" }), f.text(68, 16, L(f, "K (bin TL)", "K (thousand TL)", "K (Tsd. TL)"), { size: 11, a: "start" }));
        s.add(f.polyline(Array.from({ length: 41 }, (_, i) => { const t = -1.15 + (2.3 * i) / 40; return [176 + t * 82, 40 + t * t * 60]; }), "plot"), f.text(236, 24, L(f, "kâr eğrisi", "profit curve", "Gewinnkurve"), { size: 11 }));
        return s;
      },
      parts: [
        say(2, "2 * w - 1", ["x tam sayı olmak üzere atölye kaç farklı x değeri için kâr eder?", "For how many integer values of x does the workshop make a profit?", "Für wie viele ganzzahlige x macht die Werkstatt Gewinn?"], ["K(x) = −(x − {r1})(x − {=r1+2*w}) &gt; 0: {r1} &lt; x &lt; {=r1+2*w}; {=2*w-1} tam sayı.", "K(x) = −(x − {r1})(x − {=r1+2*w}) &gt; 0: {r1} &lt; x &lt; {=r1+2*w}; {=2*w-1} integers.", "K(x) = −(x − {r1})(x − {=r1+2*w}) &gt; 0: {r1} &lt; x &lt; {=r1+2*w}; {=2*w-1} ganze Zahlen."]),
        say(2, "w * w", ["Atölyenin elde edebileceği en büyük aylık kâr kaç bin TL'dir?", "What is the largest possible monthly profit in thousand TL?", "Wie groß ist der größtmögliche Monatsgewinn in Tausend TL?"], ["Tepe x = {v}: K({v}) = {=w*w}.", "Vertex x = {v}: K({v}) = {=w*w}.", "Scheitel x = {v}: K({v}) = {=w*w}."]),
        say(2, "2 * j + 1", ["Kârın en az {=w*w-j*j} bin TL olduğu kaç tam sayı x değeri vardır?", "For how many integers x is the profit at least {=w*w-j*j} thousand TL?", "Für wie viele ganze x ist der Gewinn mindestens {=w*w-j*j} Tsd. TL?"], ["(x − {v})² ≤ {=j*j}: {=v-j} ≤ x ≤ {=v+j}; {=2*j+1} tam sayı.", "(x − {v})² ≤ {=j*j}: {=v-j} ≤ x ≤ {=v+j}; {=2*j+1} integers.", "(x − {v})² ≤ {=j*j}: {=v-j} ≤ x ≤ {=v+j}; {=2*j+1} ganze Zahlen."]),
        say(2, "2 * u - 1", ["Kira artışı yüzünden her ayki gider {=w*w-u*u} bin TL artarsa kaç tam sayı x değeri için yine kâr edilir?", "If the monthly costs rise by {=w*w-u*u} thousand TL, for how many integers x is there still a profit?", "Steigen die monatlichen Kosten um {=w*w-u*u} Tsd. TL, für wie viele ganze x bleibt ein Gewinn?"], ["K(x) &gt; {=w*w-u*u} ⇔ (x − {v})² &lt; {=u*u}: {=2*u-1} tam sayı.", "K(x) &gt; {=w*w-u*u} ⇔ (x − {v})² &lt; {=u*u}: {=2*u-1} integers.", "K(x) &gt; {=w*w-u*u} ⇔ (x − {v})² &lt; {=u*u}: {=2*u-1} ganze Zahlen."]),
        yazi(["Atölye sahibi \"Ne kadar çok satarsak o kadar çok kâr ederiz\" diyor. Bu görüş doğru mu? Modele göre gerekçesiyle açıklayınız.", "The owner says: the more we sell, the higher the profit. Is this right? Justify using the model.", "Der Inhaber sagt: Je mehr wir verkaufen, desto höher der Gewinn. Stimmt das? Begründe mit dem Modell."],
          ["Doğru değil. Parabolün kolları aşağıya doğru olduğundan kâr x = {v} değerine kadar artar, sonra azalır; x = {=r1+2*w} değerinde kâr sıfırlanır ve daha büyük x için zarar edilir.", "No. The parabola opens downwards, so profit rises up to x = {v} and then falls; at x = {=r1+2*w} it is zero and beyond that there is a loss.", "Nein. Die Parabel ist nach unten geöffnet: Der Gewinn wächst bis x = {v} und fällt dann; bei x = {=r1+2*w} ist er null, darüber entsteht Verlust."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is wrong.", "Sagt, dass die Behauptung falsch ist."], ["Kârın x = {v} değerinden sonra azaldığını belirtir.", "States that profit falls after x = {v}.", "Nennt den Rückgang nach x = {v}."], ["Büyük x değerlerinde zarar edildiğini gösterir.", "Shows that large x gives a loss.", "Zeigt, dass große x Verlust bringen."]]),
      ],
    },
    // --- bahçe genişletme ---
    {
      vars: { b: { min: 4, max: 9 }, ek: { min: 2, max: 7 }, x1: { min: 2, max: 5 }, n: { min: 2, max: 5 }, fz: { values: [120, 150, 200, 250] }, a: "b + ek", x2: "x1 + n" },
      where: [],
      text: gir("Kenarları {a} m ve {b} m olan dikdörtgen biçimli bir bahçe, bir uzun ve bir kısa kenarından aynı x metre genişletiliyor (x tam sayı). Yeni bahçenin alanı en az {=(a+x1)*(b+x1)} m², en çok {=(a+x2)*(b+x2)} m² olacaktır.",
        "A rectangular garden with sides {a} m and {b} m is extended by the same x metres along one long and one short side (x an integer). The new area must be at least {=(a+x1)*(b+x1)} m² and at most {=(a+x2)*(b+x2)} m².",
        "Ein rechteckiger Garten mit den Seiten {a} m und {b} m wird an einer langen und einer kurzen Seite um dieselben x Meter vergrößert (x ganzzahlig). Die neue Fläche soll mindestens {=(a+x1)*(b+x1)} m² und höchstens {=(a+x2)*(b+x2)} m² betragen."),
      figure: (v, f) => {
        const e = v.x1 + 1, k = 200 / (v.a + e), W = v.a * k, H = v.b * k, E = e * k, s = f.svg(320, H + E + 66), X0 = 56, Y0 = 26;
        s.add(f.rect(X0, Y0, W + E, H + E, "liq2"), f.rect(X0, Y0, W + E, H + E, "dash"), f.rect(X0, Y0, W, H, "liq"), f.rect(X0, Y0, W, H, "ln"));
        s.add(f.text(X0 + W / 2, Y0 + H / 2, L(f, "bahçe", "garden", "Garten"), { size: 12, cls: "b" }), f.dimH(X0, X0 + W, Y0 - 8, v.a + " m"), f.dimV(X0 - 14, Y0, Y0 + H, v.b + " m", true), f.dimH(X0 + W, X0 + W + E, Y0 + H + E + 14, "x", true), f.dimV(X0 + W + E + 10, Y0 + H, Y0 + H + E, "x"));
        return s;
      },
      parts: [
        say(2, "x1", ["x en az kaç olabilir?", "What is the smallest possible x?", "Wie klein kann x mindestens sein?"], ["({a} + x)({b} + x) ≥ {=(a+x1)*(b+x1)}; x &gt; 0 için sol yan artar ve x = {x1} eşitliği verir.", "({a} + x)({b} + x) ≥ {=(a+x1)*(b+x1)}; the left side increases for x &gt; 0 and equality holds at x = {x1}.", "({a} + x)({b} + x) ≥ {=(a+x1)*(b+x1)}; links wächst für x &gt; 0, Gleichheit bei x = {x1}."]),
        say(2, "x2", ["x en çok kaç olabilir?", "What is the largest possible x?", "Wie groß kann x höchstens sein?"], ["x = {x2} için ({a} + {x2})({b} + {x2}) = {=(a+x2)*(b+x2)}: x en çok {x2}.", "For x = {x2}: ({a} + {x2})({b} + {x2}) = {=(a+x2)*(b+x2)}: at most {x2}.", "Für x = {x2}: ({a} + {x2})({b} + {x2}) = {=(a+x2)*(b+x2)}: höchstens {x2}."]),
        say(2, "x2 - x1 + 1", ["Koşulu sağlayan kaç tam sayı x değeri vardır?", "How many integer values of x satisfy the condition?", "Wie viele ganze x erfüllen die Bedingung?"], ["{x1} ≤ x ≤ {x2}: {=x2-x1+1} değer.", "{x1} ≤ x ≤ {x2}: {=x2-x1+1} values.", "{x1} ≤ x ≤ {x2}: {=x2-x1+1} Werte."]),
        say(2, "2 * (a + b + 2 * x1) * fz", ["x en küçük seçilip yeni bahçenin çevresine metresi {fz} TL'lik çit çekilirse kaç TL ödenir?", "If x is chosen as small as possible and the new garden is fenced at {fz} TL per metre, what is the cost in TL?", "Wählt man x minimal und zäunt den neuen Garten für {fz} TL pro Meter ein, wie viel kostet das in TL?"], ["Çevre 2 · ({=a+x1} + {=b+x1}) = {=2*(a+b+2*x1)} m; maliyet {=2*(a+b+2*x1)*fz} TL.", "Perimeter 2 · ({=a+x1} + {=b+x1}) = {=2*(a+b+2*x1)} m; cost {=2*(a+b+2*x1)*fz} TL.", "Umfang 2 · ({=a+x1} + {=b+x1}) = {=2*(a+b+2*x1)} m; Kosten {=2*(a+b+2*x1)*fz} TL."]),
        yazi(["Bir öğrenci \"x iki katına çıkarsa alandaki artış da iki katına çıkar\" diyor. Alan artışını x cinsinden yazarak bu görüşü değerlendiriniz.", "A student claims that doubling x doubles the increase in area. Write the increase in terms of x and evaluate the claim.", "Jemand behauptet: Verdoppelt man x, verdoppelt sich der Flächenzuwachs. Schreibe den Zuwachs in x und bewerte die Aussage."],
          ["Alan artışı ({a} + x)({b} + x) − {=a*b} = x² + {=a+b}x olur. x yerine 2x yazılırsa 4x² + {=2*(a+b)}x elde edilir; bu, ilk artışın iki katından 2x² fazladır. Görüş yanlıştır.", "The increase is ({a} + x)({b} + x) − {=a*b} = x² + {=a+b}x. With 2x it is 4x² + {=2*(a+b)}x, which is 2x² more than twice the first increase. The claim is false.", "Der Zuwachs ist ({a} + x)({b} + x) − {=a*b} = x² + {=a+b}x. Für 2x erhält man 4x² + {=2*(a+b)}x, das sind 2x² mehr als das Doppelte. Die Aussage ist falsch."],
          [["Artışı x² + {=a+b}x olarak yazar.", "Writes the increase as x² + {=a+b}x.", "Schreibt den Zuwachs als x² + {=a+b}x."], ["2x için artışı doğru hesaplar.", "Computes the increase for 2x correctly.", "Berechnet den Zuwachs für 2x richtig."], ["Görüşün yanlış olduğunu gerekçeyle söyler.", "Rejects the claim with a reason.", "Verwirft die Aussage begründet."]]),
      ],
    },
    // --- topun yükseklikte kalma süresi ---
    {
      vars: { V: { min: 3, max: 9 }, w: { min: 1, max: 7 }, k: { min: 1, max: 3 }, H: "5 * (V * V - w * w)" },
      where: ["w < V"],
      text: gir("Yerden yukarı atılan bir topun t saniye sonraki yüksekliği metre cinsinden h(t) = −5t² + {=10*V}t fonksiyonuyla modelleniyor. Sporcular topun en az {H} m yükseklikte olduğu süreyi inceliyor.",
        "A ball thrown upwards from the ground has, t seconds later, the height h(t) = −5t² + {=10*V}t in metres. The athletes study how long the ball is at least {H} m high.",
        "Ein vom Boden hochgeworfener Ball hat nach t Sekunden die Höhe h(t) = −5t² + {=10*V}t in Metern. Untersucht wird, wie lange er mindestens {H} m hoch ist."),
      figure: (v, f) => {
        const s = f.svg(320, 168), top = 5 * v.V * v.V, Y = (h) => 140 - (h / top) * 108, yH = Y(v.H);
        s.add(f.ground(20, 300, 140), f.polyline(Array.from({ length: 49 }, (_, i) => { const t = (2 * v.V * i) / 48; return [40 + (t / (2 * v.V)) * 230, Y(-5 * t * t + 10 * v.V * t)]; }), "dash"));
        s.add(f.line(30, yH, 292, yH, "thin"), f.text(296, yH - 10, v.H + " m", { size: 11, a: "end" }), f.circle(40 + 0.18 * 230, Y(top * 4 * 0.18 * 0.82), 6, "obj"));
        return s;
      },
      parts: [
        say(2, "5 * V * V", ["Top en çok kaç metre yükselir?", "How high does the ball rise at most (in m)?", "Wie hoch steigt der Ball höchstens (in m)?"], ["Tepe t = {V}: h({V}) = {=5*V*V} m.", "Vertex t = {V}: h({V}) = {=5*V*V} m.", "Scheitel t = {V}: h({V}) = {=5*V*V} m."]),
        say(2, "V - w", ["Top atıldıktan en az kaç saniye sonra {H} m yüksekliğe ulaşır?", "After how many seconds does the ball first reach {H} m?", "Nach wie vielen Sekunden erreicht der Ball zum ersten Mal {H} m?"], ["−5t² + {=10*V}t ≥ {H} ⇔ (t − {V})² ≤ {=w*w}: {=V-w} ≤ t ≤ {=V+w}.", "−5t² + {=10*V}t ≥ {H} ⇔ (t − {V})² ≤ {=w*w}: {=V-w} ≤ t ≤ {=V+w}.", "−5t² + {=10*V}t ≥ {H} ⇔ (t − {V})² ≤ {=w*w}: {=V-w} ≤ t ≤ {=V+w}."]),
        say(2, "2 * w", ["Top kaç saniye boyunca en az {H} m yükseklikte kalır?", "For how many seconds is the ball at least {H} m high?", "Wie viele Sekunden ist der Ball mindestens {H} m hoch?"], ["{=V+w} − {=V-w} = {=2*w} s.", "{=V+w} − {=V-w} = {=2*w} s.", "{=V+w} − {=V-w} = {=2*w} s."]),
        say(2, "w / V", ["Bu süre, topun havada kaldığı toplam sürenin kaçta kaçıdır?", "What fraction of the total flight time is this?", "Welcher Bruchteil der gesamten Flugzeit ist das?"], ["Toplam uçuş {=2*V} s: {=2*w} / {=2*V} = {=w/V:k}.", "Total flight {=2*V} s: {=2*w} / {=2*V} = {=w/V:k}.", "Flugzeit {=2*V} s: {=2*w} / {=2*V} = {=w/V:k}."], { kesir: true }),
        yazi(["Topun {H} m yükseklikten iki farklı anda geçmesini ve bu iki anın toplamının {=2*V} olmasını parabolün özelliğiyle açıklayınız.", "Explain with a property of the parabola why the ball passes {H} m at two instants whose sum is {=2*V}.", "Erkläre mit einer Eigenschaft der Parabel, warum der Ball {H} m zu zwei Zeitpunkten passiert, deren Summe {=2*V} ist."],
          ["Parabol t = {V} doğrusuna göre simetriktir ve kolları aşağıdır. {H} m, tepe yüksekliğinden küçük olduğundan yatay doğru parabolü iki noktada keser; bu noktalar simetri ekseninden eşit uzaklıkta ({w} s) olduğu için anların toplamı {=2*V} olur.", "The parabola is symmetric about t = {V} and opens downwards. Since {H} m is below the vertex, the horizontal line cuts it twice; both points are {w} s from the axis, so the instants add up to {=2*V}.", "Die Parabel ist symmetrisch zu t = {V} und nach unten geöffnet. Da {H} m unter dem Scheitel liegt, schneidet die waagerechte Gerade sie zweimal; beide Punkte haben {w} s Abstand zur Achse, also ist die Summe {=2*V}."],
          [["Simetri eksenini t = {V} olarak belirtir.", "Names the axis t = {V}.", "Nennt die Achse t = {V}."], ["İki kesişim olduğunu tepe yüksekliğiyle gerekçelendirir.", "Justifies two intersections using the vertex height.", "Begründet zwei Schnittpunkte mit der Scheitelhöhe."], ["Eşit uzaklıktan toplamın {=2*V} olduğunu sonuçlandırır.", "Concludes the sum from equal distances.", "Folgert die Summe aus gleichen Abständen."]]),
      ],
    },
    // --- reklam panosu ---
    {
      vars: { m: { min: 6, max: 13 }, u: { min: 1, max: 5 }, fz: { values: [200, 250, 300, 400] } },
      where: ["u <= m - 3"],
      text: gir("Çevresi {=4*m} m olan dikdörtgen biçimli bir reklam panosunun bir kenarı x metredir. Panonun alanının en az {=m*m-u*u} m² olması isteniyor.",
        "A rectangular billboard has perimeter {=4*m} m and one side of x metres. Its area must be at least {=m*m-u*u} m².",
        "Eine rechteckige Werbetafel hat den Umfang {=4*m} m und eine Seite von x Metern. Ihre Fläche soll mindestens {=m*m-u*u} m² betragen."),
      figure: (v, f) => {
        const s = f.svg(320, 178);
        s.add(f.ground(30, 290, 164)); kutu(f, s, 70, 32, 180, 86, "liq"); s.add(f.line(100, 118, 100, 164, "ln"), f.line(220, 118, 220, 164, "ln"));
        s.add(f.text(160, 75, L(f, "REKLAM", "ADVERT", "WERBUNG"), { size: 14, cls: "b" }), f.dimH(70, 250, 24, "x m"), f.text(160, 142, L(f, "çevre", "perimeter", "Umfang") + " " + 4 * v.m + " m", { size: 12 }));
        return s;
      },
      parts: [
        say(2, "m - u", ["x en az kaç olabilir?", "What is the smallest possible x?", "Wie klein kann x sein?"], ["Öteki kenar {=2*m} − x. x({=2*m} − x) ≥ {=m*m-u*u} ⇔ (x − {m})² ≤ {=u*u}: x en az {=m-u}.", "The other side is {=2*m} − x. x({=2*m} − x) ≥ {=m*m-u*u} ⇔ (x − {m})² ≤ {=u*u}: at least {=m-u}.", "Die andere Seite ist {=2*m} − x. x({=2*m} − x) ≥ {=m*m-u*u} ⇔ (x − {m})² ≤ {=u*u}: mindestens {=m-u}."]),
        say(2, "2 * u + 1", ["x tam sayı olmak üzere koşulu sağlayan kaç farklı x değeri vardır?", "How many integer values of x satisfy the condition?", "Wie viele ganze Werte von x erfüllen die Bedingung?"], ["{=m-u} ≤ x ≤ {=m+u}: {=2*u+1} değer.", "{=m-u} ≤ x ≤ {=m+u}: {=2*u+1} values.", "{=m-u} ≤ x ≤ {=m+u}: {=2*u+1} Werte."]),
        say(2, "m * m", ["Bu çevreyle yapılabilecek panonun alanı en çok kaç m² olur?", "What is the largest possible area in m² with this perimeter?", "Wie groß ist die größtmögliche Fläche in m²?"], ["x = {m} için alan {=m*m} m².", "For x = {m} the area is {=m*m} m².", "Für x = {m} ist die Fläche {=m*m} m²."]),
        say(2, "fz * m * m", ["Baskı ücreti metrekare başına {fz} TL ise en büyük alanlı panonun baskısı kaç TL tutar?", "Printing costs {fz} TL per m². What does the print for the largest billboard cost in TL?", "Der Druck kostet {fz} TL pro m². Was kostet der Druck der größten Tafel in TL?"], ["{=m*m} · {fz} = {=fz*m*m} TL.", "{=m*m} · {fz} = {=fz*m*m} TL.", "{=m*m} · {fz} = {=fz*m*m} TL."]),
        yazi(["Panoyu yapacak firma, en büyük alan için kare biçimli pano öneriyor. Alanı x cinsinden yazıp bu önerinin doğruluğunu gerekçelendiriniz.", "The maker suggests a square for the largest area. Write the area in terms of x and justify whether this is right.", "Die Firma empfiehlt für die größte Fläche ein Quadrat. Schreibe die Fläche in x und begründe, ob das stimmt."],
          ["Alan x({=2*m} − x) = {=m*m} − (x − {m})² olur. Kare hiçbir zaman negatif olmadığından alan en çok {=m*m} m² olur ve bu yalnız x = {m} için, yani kenarlar eşitken gerçekleşir. Öneri doğrudur.", "The area is x({=2*m} − x) = {=m*m} − (x − {m})². A square is never negative, so the area is at most {=m*m} m², attained only for x = {m}, i.e. equal sides. The suggestion is right.", "Die Fläche ist x({=2*m} − x) = {=m*m} − (x − {m})². Ein Quadrat ist nie negativ, also höchstens {=m*m} m², nur für x = {m}, also gleiche Seiten. Der Vorschlag stimmt."],
          [["Alanı x({=2*m} − x) olarak yazar.", "Writes the area as x({=2*m} − x).", "Schreibt die Fläche als x({=2*m} − x)."], ["{=m*m} − (x − {m})² biçimine getirir ya da tepe noktasını kullanır.", "Completes the square or uses the vertex.", "Ergänzt quadratisch oder nutzt den Scheitel."], ["Kare önerisinin doğru olduğunu söyler.", "Confirms the square.", "Bestätigt das Quadrat."]]),
      ],
    },
    // --- sera sıcaklığı ---
    {
      vars: { v: { min: 4, max: 7 }, w: { min: 3, max: 5 }, u: { min: 1, max: 4 }, fz: { values: [30, 40, 50, 60] } },
      where: ["w < v", "u < w"],
      text: gir("Soğuk bir gecede bir seranın dışındaki sıcaklık, saat 20.00'den t saat sonra (0 ≤ t ≤ {=2*v}) °C cinsinden S(t) = t² − {=2*v}t + {=v*v-w*w} fonksiyonuyla modelleniyor. Sıcaklık 0 °C'nin altına düşünce seranın ısıtıcısı çalışıyor.",
        "On a cold night the temperature outside a greenhouse, t hours after 8 p.m. (0 ≤ t ≤ {=2*v}), is modelled in °C by S(t) = t² − {=2*v}t + {=v*v-w*w}. When it drops below 0 °C the heater runs.",
        "In einer kalten Nacht wird die Außentemperatur eines Gewächshauses t Stunden nach 20 Uhr (0 ≤ t ≤ {=2*v}) in °C durch S(t) = t² − {=2*v}t + {=v*v-w*w} beschrieben. Unter 0 °C läuft die Heizung."),
      figure: (v, f) => {
        const s = f.svg(320, 160);
        s.add(f.ground(20, 300, 140), f.poly([[60, 140], [60, 90], [120, 54], [180, 90], [180, 140]], "liq"), f.polyline([[60, 140], [60, 90], [120, 54], [180, 90], [180, 140]], "ln"), f.line(60, 90, 180, 90, "thin"), f.line(120, 90, 120, 140, "thin"));
        s.add(f.rect(236, 40, 12, 80, "obj", 6), f.rect(239, 86, 6, 34, "liq2"), f.circle(242, 126, 11, "liq2"), f.circle(242, 126, 11, "ln"), f.circle(282, 38, 16, "liq2"), f.circle(290, 32, 14, "obj"));
        s.add(f.text(120, 118, L(f, "sera", "greenhouse", "Gewächshaus"), { size: 12, cls: "b", halo: true }));
        return s;
      },
      parts: [
        say(2, "0 - w * w", ["Gecenin en düşük sıcaklığı kaç °C'dir?", "What is the lowest temperature of the night in °C?", "Wie tief ist die niedrigste Temperatur der Nacht in °C?"], ["Tepe t = {v}: S({v}) = −{=w*w} °C.", "Vertex t = {v}: S({v}) = −{=w*w} °C.", "Scheitel t = {v}: S({v}) = −{=w*w} °C."]),
        say(2, "2 * w", ["Sıcaklık kaç saat boyunca 0 °C'nin altında kalır?", "For how many hours is the temperature below 0 °C?", "Wie viele Stunden liegt die Temperatur unter 0 °C?"], ["(t − {v})² &lt; {=w*w}: {=v-w} &lt; t &lt; {=v+w}, yani {=2*w} saat.", "(t − {v})² &lt; {=w*w}: {=v-w} &lt; t &lt; {=v+w}, i.e. {=2*w} hours.", "(t − {v})² &lt; {=w*w}: {=v-w} &lt; t &lt; {=v+w}, also {=2*w} Stunden."]),
        say(2, "2 * u", ["Sıcaklık kaç saat boyunca en çok −{=w*w-u*u} °C olur?", "For how many hours is the temperature at most −{=w*w-u*u} °C?", "Wie viele Stunden beträgt die Temperatur höchstens −{=w*w-u*u} °C?"], ["(t − {v})² ≤ {=u*u}: {=v-u} ≤ t ≤ {=v+u}, yani {=2*u} saat.", "(t − {v})² ≤ {=u*u}: {=v-u} ≤ t ≤ {=v+u}, i.e. {=2*u} hours.", "(t − {v})² ≤ {=u*u}: {=v-u} ≤ t ≤ {=v+u}, also {=2*u} Stunden."]),
        say(2, "2 * w * fz", ["Isıtıcının bir saatlik çalışması {fz} TL'ye mal oluyorsa bu gecenin gideri kaç TL olur?", "One hour of heating costs {fz} TL. What does this night cost in TL?", "Eine Stunde Heizen kostet {fz} TL. Was kostet diese Nacht in TL?"], ["{=2*w} · {fz} = {=2*w*fz} TL.", "{=2*w} · {fz} = {=2*w*fz} TL.", "{=2*w} · {fz} = {=2*w*fz} TL."]),
        yazi(["Bu model, saat 20.00'den {=2*v} saatten çok sonra kullanılabilir mi? t büyüdükçe modelin verdiği değerleri inceleyerek açıklayınız.", "Can this model be used long after {=2*v} hours? Explain by looking at its values as t grows.", "Ist das Modell lange nach {=2*v} Stunden brauchbar? Erkläre anhand der Werte bei wachsendem t."],
          ["Kullanılamaz. t büyüdükçe t² terimi baskın olur ve model sıcaklığın sınırsız artacağını söyler; gerçekte sıcaklık böyle artmaz. Model yalnız 0 ≤ t ≤ {=2*v} aralığındaki geceyi anlatır.", "No. As t grows the t² term dominates and the model predicts an unbounded rise, which does not happen. The model only describes the night 0 ≤ t ≤ {=2*v}.", "Nein. Für große t dominiert t² und das Modell sagt unbegrenzten Anstieg voraus, was nicht passiert. Es gilt nur für 0 ≤ t ≤ {=2*v}."],
          [["Modelin kullanılamayacağını söyler.", "States it cannot be used.", "Sagt, dass es nicht brauchbar ist."], ["t büyüdükçe değerlerin sınırsız arttığını belirtir.", "Notes that the values grow without bound.", "Nennt das unbegrenzte Wachsen."], ["Geçerlilik aralığını belirtir.", "States the range of validity.", "Nennt den Gültigkeitsbereich."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-esitsizlik-model", topic: "mat-cebir", level: 2, type: "yazili", ...AC[0], scenarios: [{}, ...AC.slice(1)] });

  // ---------- 3) Çarpanlı eşitsizlik (kolay) ----------
  const EK = [
    // --- çözüm aralığındaki tam sayıların toplamı ---
    K({ a: { min: 1, max: 8 }, n: { min: 3, max: 8 }, b: "a + n", x: "(a + b) * (n - 1) / 2", d1: "(a + b) * (n + 1) / 2", d2: "n - 1", d3: "a + b", d4: "(a + b) * (n - 1) / 2 + b" }, [],
      T("(x − {a})(x − {b}) &lt; 0 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?", "What is the sum of the integers satisfying (x − {a})(x − {b}) &lt; 0?", "Wie groß ist die Summe der ganzen Zahlen mit (x − {a})(x − {b}) &lt; 0?"),
      L3(["Çarpım, iki kök arasında negatiftir: {a} &lt; x &lt; {b}.", "Tam sayılar {=a+1} sayısından {=b-1} sayısına kadardır; toplam {x}."], ["The product is negative between the roots: {a} &lt; x &lt; {b}.", "Integers from {=a+1} to {=b-1}; sum {x}."], ["Das Produkt ist zwischen den Nullstellen negativ: {a} &lt; x &lt; {b}.", "Ganze Zahlen von {=a+1} bis {=b-1}; Summe {x}."]),
      { figure: (v, f) => { const s = f.svg(320, 86); dogru(f, s, 0, v.b + 2, 46); s.add(f.text(160, 18, "(x − " + v.a + ")(x − " + v.b + ") < 0", { size: 13, cls: "b" })); return s; } }),
    // --- işaret tablosu ---
    K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, x: "a + b + 1", d1: "a + b - 1", d2: "a + b", d3: "a + b + 2", d4: "2 * (a + b)" }, [],
      T("f(x) = x − {a} ve g(x) = x + {b} ifadelerinin işaretleri tabloda verilmiştir. f(x) · g(x) ≤ 0 eşitsizliğini sağlayan kaç tam sayı vardır?",
        "The table shows the signs of f(x) = x − {a} and g(x) = x + {b}. How many integers satisfy f(x) · g(x) ≤ 0?",
        "Die Tabelle zeigt die Vorzeichen von f(x) = x − {a} und g(x) = x + {b}. Wie viele ganze Zahlen erfüllen f(x) · g(x) ≤ 0?"),
      L3(["Tabloda çarpım −{b} ile {a} arasında negatif, uçlarda sıfırdır: −{b} ≤ x ≤ {a}.", "Tam sayı sayısı {a} − (−{b}) + 1 = {x}."], ["The product is negative between −{b} and {a} and zero at both ends: −{b} ≤ x ≤ {a}.", "Count {a} − (−{b}) + 1 = {x}."], ["Das Produkt ist zwischen −{b} und {a} negativ, an den Enden null: −{b} ≤ x ≤ {a}.", "Anzahl {a} − (−{b}) + 1 = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 118);
        s.add(f.table(10, 8, [70, 44, 40, 44, 40, 44], 30, [["x", "", "−" + v.b, "", String(v.a), ""], ["f(x)", "−", "−", "−", "0", "+"], ["g(x)", "−", "0", "+", "+", "+"]]));
        return s;
      } }),
    // --- alan koşulu ---
    K({ k: { min: 7, max: 40 }, x: "k - 1", d1: "k", d2: "k + 1", d3: "k - 2", d4: "floor(k / 2)" }, [],
      T("Kenarı x cm olan karenin alanı, kenarları x cm ve {k} cm olan dikdörtgenin alanından küçüktür (şekil). x kaç farklı tam sayı değeri alabilir?",
        "A square of side x cm has a smaller area than a rectangle with sides x cm and {k} cm. How many integer values can x take?",
        "Ein Quadrat mit Seite x cm hat eine kleinere Fläche als ein Rechteck mit den Seiten x cm und {k} cm. Wie viele ganze Werte kann x annehmen?"),
      L3(["x² &lt; {k}x ⇔ x(x − {k}) &lt; 0: 0 &lt; x &lt; {k}.", "x = 1, 2, …, {=k-1}: {x} değer."], ["x² &lt; {k}x ⇔ x(x − {k}) &lt; 0: 0 &lt; x &lt; {k}.", "x = 1, 2, …, {=k-1}: {x} values."], ["x² &lt; {k}x ⇔ x(x − {k}) &lt; 0: 0 &lt; x &lt; {k}.", "x = 1, 2, …, {=k-1}: {x} Werte."]),
      { figure: (v, f) => {
        const s = f.svg(320, 150);
        kutu(f, s, 30, 36, 74, 74, "liq"); kutu(f, s, 160, 36, 140, 74, "liq2");
        s.add(f.dimH(30, 104, 124, "x", true), f.dimV(18, 36, 110, "x", true), f.dimH(160, 300, 124, v.k + " cm", true), f.dimV(148, 36, 110, "x", true));
        return s;
      } }),
    // --- rasyonel ifade ---
    K({ a: { min: 1, max: 9 }, n: { min: 3, max: 10 }, b: "a + n", x: "n", d1: "n + 1", d2: "n - 1", d3: "a + b", d4: "a + b - 1" }, [],
      T("(x − {a}) / (x − {b}) ≤ 0 eşitsizliğini sağlayan kaç tam sayı vardır?", "How many integers satisfy (x − {a}) / (x − {b}) ≤ 0?", "Wie viele ganze Zahlen erfüllen (x − {a}) / (x − {b}) ≤ 0?"),
      L3(["Kesir, pay ile payda zıt işaretliyken negatiftir; x = {a} için sıfırdır, x = {b} için tanımsızdır: {a} ≤ x &lt; {b}.", "{=b-a} tam sayı."], ["The fraction is negative when numerator and denominator differ in sign; zero at x = {a}, not defined at x = {b}: {a} ≤ x &lt; {b}.", "{=b-a} integers."], ["Der Bruch ist bei verschiedenen Vorzeichen negativ; null bei x = {a}, nicht definiert bei x = {b}: {a} ≤ x &lt; {b}.", "{=b-a} ganze Zahlen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 112);
        kutu(f, s, 110, 10, 100, 32, "liq"); kutu(f, s, 110, 70, 100, 32, "liq2");
        s.add(f.line(96, 56, 224, 56, "ln thick"), f.text(160, 26, "x − " + v.a, { size: 14, cls: "b" }), f.text(160, 86, "x − " + v.b, { size: 14, cls: "b" }), f.text(240, 56, "≤ 0", { size: 14, cls: "b", a: "start" }));
        return s;
      } }),
    // --- iki doğrunun grafiğinden ---
    K({ p: { min: 1, max: 6 }, q: { min: 1, max: 6 }, x: "p + q - 1", d1: "p + q + 1", d2: "p + q", d3: "p + q - 2", d4: "p * q" }, ["p + q >= 4"],
      T("Şekilde f ve g doğrusal fonksiyonlarının grafikleri verilmiştir; grafiklerin x eksenini kestiği noktalar işaretlidir. f(x) · g(x) &gt; 0 eşitsizliğini sağlayan kaç tam sayı vardır?",
        "The figure shows the graphs of the linear functions f and g with their x-intercepts marked. How many integers satisfy f(x) · g(x) &gt; 0?",
        "Die Abbildung zeigt die Graphen der linearen Funktionen f und g mit markierten Nullstellen. Wie viele ganze Zahlen erfüllen f(x) · g(x) &gt; 0?"),
      L3(["f, x = −{p} noktasında; g, x = {q} noktasında işaret değiştirir. İkisi de yalnız −{p} &lt; x &lt; {q} aralığında pozitiftir; dışarıda işaretleri zıttır.", "Tam sayı sayısı {=p+q-1}."], ["f changes sign at x = −{p}, g at x = {q}. Both are positive only for −{p} &lt; x &lt; {q}; elsewhere they differ in sign.", "{=p+q-1} integers."], ["f wechselt bei x = −{p}, g bei x = {q} das Vorzeichen. Nur für −{p} &lt; x &lt; {q} sind beide positiv, sonst verschieden.", "{=p+q-1} ganze Zahlen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 214), a = -v.p - 2.5, b = v.q + 2.5, F = (x) => x + v.p, G = (x) => v.q - x;
        const d = duzlem(f, s, a, b, -3, v.p + v.q + 3, { h: 160 });
        s.add(d.egri(F, Math.max(a, -v.p - 2.5), b), d.egri(G, a, Math.min(b, v.q + 2.5), "plot"));
        nokta(f, s, d.P(-v.p, 0)); nokta(f, s, d.P(v.q, 0));
        s.add(et(f, d.X(-v.p) - 5, d.Y(0) - 12, "−" + v.p, { a: "end" }), et(f, d.X(v.q) + 5, d.Y(0) - 12, String(v.q), { a: "start" }), et(f, d.X(b) + 9, d.Y(F(b)), "f"), et(f, d.X(a) - 9, d.Y(G(a)), "g"));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-esitsizlik-kolay", topic: "mat-cebir", level: 1, ...EK[0], scenarios: [{}, ...EK.slice(1)] });
})();
