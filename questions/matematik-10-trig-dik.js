// MATEMATİK · 10. sınıf (Maarif MAT.10 Trigonometri): dik üçgende dar açının trigonometrik oranları (şekilli) (#269).
// Kalıp TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli
// vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-trig-dik.js üçgeni koordinatlarla kurup açıyı Math.atan2 ile bulur ve oranları
// Math.sin / Math.cos / Math.tan ile yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // dik üçgen: A (α açısı) solda, B dik köşe, C üstte; et = [AB, BC, AC] yazıları; o.not: altta
  const ucgen = (f, a, b, et, o = {}) => f.geoSahne({
    noktalar: { A: [0, 0], B: [a, 0], C: [a, b] }, dolgu: [["A", "B", "C"]], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"]],
    acilar: [{ k: ["B", "A", "C"], et: "α" }, { k: ["A", "B", "C"], dik: true }],
    etiket: [{ s: ["A", "B"], et: et[0] }, { s: ["B", "C"], et: et[1] }, { s: ["C", "A"], et: et[2] }].filter((e) => e.et),
    yazi: o.not ? [{ p: [a / 2, -Math.max(a, b) * 0.22], et: o.not }] : [], w: 280, h: 220,
  });
  // Pisagor üçlüleri (a, b, c): a komşu dik kenar, b karşı dik kenar
  const UC = { i: { min: 1, max: 8 }, a: "pick(i, 3, 4, 5, 12, 8, 15, 7, 24)", b: "pick(i, 4, 3, 12, 5, 15, 8, 24, 7)", c: "pick(i, 5, 5, 13, 13, 17, 17, 25, 25)" };

  const SEKIL = {
    "mat-10-trig-dik": [
      (v, f) => ucgen(f, v.a, v.b, [String(v.a), String(v.b), ""], { not: "tan α = ?" }),
      (v, f) => ucgen(f, v.a, v.b, [String(v.a), String(v.b), ""], { not: "sin α = ?" }),
      (v, f) => ucgen(f, v.a, v.b, ["", String(v.b), String(v.c)], { not: "cos α = ?" }),
      (v, f) => ucgen(f, v.a, v.b, [String(v.a), "", String(v.c)]),
      (v, f) => ucgen(f, v.a, v.b, [String(v.a * v.t), "?", ""]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };

  QB.add(sekilli({
    subject: "matematik", grade: 10, id: "mat-10-trig-dik", topic: "mat-trigonometri", level: 2,
    ...K({ ...UC, x: "b / a", d1: "a / b", d2: "b / c", d3: "a / c", d4: "c / a" }, [],
      T("Şekildeki ABC dik üçgeninde |AB| = {a} ve |BC| = {b} birimdir. tan α kaçtır?",
        "In right triangle ABC, |AB| = {a} and |BC| = {b}. What is tan α?",
        "Im rechtwinkligen Dreieck ABC ist |AB| = {a} und |BC| = {b}. Wie groß ist tan α?"),
      S(["tan α = karşı dik kenar ÷ komşu dik kenar.", "α açısının karşısı BC = {b}, komşusu AB = {a}.", "tan α = {b} / {a} = {=x:k}."],
        ["tan α = opposite leg ÷ adjacent leg.", "Opposite α is BC = {b}; adjacent is AB = {a}.", "tan α = {b} / {a} = {=x:k}."],
        ["tan α = Gegenkathete ÷ Ankathete.", "Gegenüber von α liegt BC = {b}, anliegend AB = {a}.", "tan α = {b} / {a} = {=x:k}."]), { kesir: true }),
    // Kurgular: tan, iki dik kenardan sin, hipotenüs ve karşı kenardan cos, sin + cos, tan ile kenar bulma
    scenarios: [
      {},
      K({ ...UC, x: "b / c", d1: "a / c", d2: "b / a", d3: "c / b", d4: "a / b" }, [],
        T("Şekildeki dik üçgende α açısına komşu dik kenar {a}, karşı dik kenar {b} birimdir. sin α kaçtır?",
          "In the right triangle the leg next to α is {a} and the leg opposite α is {b}. What is sin α?",
          "Im rechtwinkligen Dreieck ist die Ankathete von α {a} und die Gegenkathete {b}. Wie groß ist sin α?"),
        S(["Önce hipotenüs: √({a}² + {b}²) = √{=c*c} = {c}.", "sin α = karşı dik kenar ÷ hipotenüs.", "sin α = {b} / {c} = {=x:k}."],
          ["First the hypotenuse: √({a}² + {b}²) = √{=c*c} = {c}.", "sin α = opposite ÷ hypotenuse.", "sin α = {b} / {c} = {=x:k}."],
          ["Zuerst die Hypotenuse: √({a}² + {b}²) = √{=c*c} = {c}.", "sin α = Gegenkathete ÷ Hypotenuse.", "sin α = {b} / {c} = {=x:k}."]), { kesir: true }),
      K({ ...UC, x: "a / c", d1: "b / c", d2: "a / b", d3: "c / a", d4: "b / a" }, [],
        T("Şekildeki ABC dik üçgeninde hipotenüs {c}, α açısının karşısındaki dik kenar {b} birimdir. cos α kaçtır?",
          "In right triangle ABC the hypotenuse is {c} and the leg opposite α is {b}. What is cos α?",
          "Im rechtwinkligen Dreieck ABC ist die Hypotenuse {c} und die Gegenkathete von α {b}. Wie groß ist cos α?"),
        S(["Komşu dik kenar: √({c}² − {b}²) = √{=a*a} = {a}.", "cos α = komşu dik kenar ÷ hipotenüs.", "cos α = {a} / {c} = {=x:k}."],
          ["Adjacent leg: √({c}² − {b}²) = √{=a*a} = {a}.", "cos α = adjacent ÷ hypotenuse.", "cos α = {a} / {c} = {=x:k}."],
          ["Ankathete: √({c}² − {b}²) = √{=a*a} = {a}.", "cos α = Ankathete ÷ Hypotenuse.", "cos α = {a} / {c} = {=x:k}."]), { kesir: true }),
      K({ ...UC, x: "(a + b) / c", d1: "(a + b) / a", d2: "b / c", d3: "(c + b) / c", d4: "(a * b) / (c * c)" }, [],
        T("Şekildeki dik üçgende α açısına komşu dik kenar {a}, hipotenüs {c} birimdir. sin α + cos α toplamı kaçtır?",
          "In the right triangle the leg next to α is {a} and the hypotenuse is {c}. What is sin α + cos α?",
          "Im rechtwinkligen Dreieck ist die Ankathete von α {a} und die Hypotenuse {c}. Wie groß ist sin α + cos α?"),
        S(["Karşı dik kenar: √({c}² − {a}²) = {b}.", "sin α = {b}/{c}, cos α = {a}/{c}.", "Toplam = ({b} + {a}) / {c} = {=x:k}."],
          ["Opposite leg: √({c}² − {a}²) = {b}.", "sin α = {b}/{c}, cos α = {a}/{c}.", "Sum = ({b} + {a}) / {c} = {=x:k}."],
          ["Gegenkathete: √({c}² − {a}²) = {b}.", "sin α = {b}/{c}, cos α = {a}/{c}.", "Summe = ({b} + {a}) / {c} = {=x:k}."]), { kesir: true }),
      K({ ...UC, t: { min: 2, max: 4 }, x: "b * t", d1: "a * t", d2: "c * t", d3: "b * t + t", d4: "b + t" }, ["d4 != x"],
        T("Şekildeki ABC dik üçgeninde tan α = {b}/{a} ve |AB| = {=a*t} birimdir. |BC| kaç birimdir?",
          "In right triangle ABC, tan α = {b}/{a} and |AB| = {=a*t}. How long is |BC|?",
          "Im rechtwinkligen Dreieck ABC ist tan α = {b}/{a} und |AB| = {=a*t}. Wie lang ist |BC|?"),
        S(["tan α = |BC| / |AB|.", "|BC| = |AB| · tan α = {=a*t} · {b} / {a}.", "|BC| = {x}."],
          ["tan α = |BC| / |AB|.", "|BC| = |AB| · tan α = {=a*t} · {b} / {a}.", "|BC| = {x}."],
          ["tan α = |BC| / |AB|.", "|BC| = |AB| · tan α = {=a*t} · {b} / {a}.", "|BC| = {x}."])),
    ],
  }));
})();
