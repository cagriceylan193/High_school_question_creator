// MATEMATİK · 10. sınıf (Maarif MAT.10 Üçgende trigonometri): kosinüs teoremi ve sinüslü alan formülünün şekilli
// uygulamaları (#254). Kalıp AYT/TYT'de ve Maarif 10. sınıfta (_mufredat-matematik.js: 10) çıkar. 5 kurgu, her kurgunun
// kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-kosinus-sekil.js üçgeni koordinatla kurup (bir köşe orijinde, açı Math.cos/sin ile)
// kenar uzunluklarını, köşegeni, açının kosinüsünü ve alanı ölçerek yeniden hesaplar.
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

  // ---------- şekil: A köşesinde açı, iki kenar etiketli ----------
  const ucgen = (f, aci, o) => {
    const r = (aci * Math.PI) / 180, L1 = 3.4, L2 = aci > 90 ? 2.2 : 3;
    const N = { A: [0, 0], B: [L1, 0], C: [L2 * Math.cos(r), L2 * Math.sin(r)] };
    if (o.para) N.D = [N.B[0] + N.C[0], N.C[1]];
    const ken = o.para ? [["A", "B"], ["B", "D"], ["D", "C"], ["C", "A"], { s: ["B", "C"], kesik: true }, ["A", "D"]] : [["A", "B"], ["A", "C"], o.bcKesik ? { s: ["B", "C"], kesik: true } : ["B", "C"]];
    return f.geoSahne({ noktalar: N, kenarlar: ken, dolgu: o.dolgu ? [{ p: ["A", "B", "C"], cls: "liq" }] : undefined, acilar: [{ k: ["B", "A", "C"], et: o.aciEt }], etiket: o.etiket, yazi: o.yazi, w: 300, h: 220 });
  };

  const SEKIL = {
    "mat-10-kosinus-sekil": [
      (v, f) => ucgen(f, 60, { bcKesik: true, aciEt: "60°", etiket: [{ s: ["A", "B"], et: v.a + " km" }, { s: ["A", "C"], et: v.b + " km" }, { s: ["B", "C"], et: "?" }] }),
      (v, f) => ucgen(f, 120, { bcKesik: true, aciEt: "120°", etiket: [{ s: ["A", "B"], et: f.n(v.a) }, { s: ["A", "C"], et: f.n(v.b) }, { s: ["B", "C"], et: "?" }] }),
      (v, f) => ucgen(f, 70, { aciEt: "α", etiket: [{ s: ["A", "B"], et: f.n(v.a) }, { s: ["A", "C"], et: f.n(v.b) }, { s: ["B", "C"], et: f.n(v.c) }] }),
      (v, f) => ucgen(f, 60, { para: true, uzun: true, aciEt: "60°", etiket: [{ s: ["A", "B"], et: f.n(v.a) }, { s: ["A", "C"], et: f.n(v.b) }] }),
      (v, f) => ucgen(f, 150, { dolgu: true, yazi: [{ p: [-0.2, -0.5], et: "Â = 150°" }], etiket: [{ s: ["A", "B"], et: f.n(v.a) }, { s: ["A", "C"], et: f.n(v.b) }] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // 60° ile tam sayı üçlüler (a, b, c): c² = a² + b² − ab; 120° ile: c² = a² + b² + ab
  const T60 = { i: { min: 1, max: 6 }, a: "pick(i, 3, 8, 5, 8, 8, 15)", b: "pick(i, 8, 3, 8, 5, 15, 8)", c: "pick(i, 7, 7, 7, 7, 13, 13)" };
  const T120 = { i: { min: 1, max: 6 }, a: "pick(i, 3, 5, 7, 8, 5, 16)", b: "pick(i, 5, 3, 8, 7, 16, 5)", c: "pick(i, 7, 7, 13, 13, 19, 19)" };
  add({
    id: "mat-10-kosinus-sekil", topic: "mat-trigonometri", level: 2,
    ...K({ ...T60, x: "c", d1: "a + b", d2: "c + 1", d3: "abs(a - b) + 2", d4: "c - 1" }, [],
      T("Bir kasabadan çıkan iki düz yol arasındaki açı 60°'dir. Birinci yol üzerindeki B köyü kasabaya {a} km, ikinci yol üzerindeki C köyü {b} km uzaklıktadır. B ile C arası kuş uçuşu kaç km'dir?",
        "Two straight roads leave a town at an angle of 60°. Village B on the first road is {a} km from the town and village C on the second is {b} km away. How far apart are B and C in a straight line, in km?",
        "Zwei gerade Straßen verlassen eine Stadt unter einem Winkel von 60°. Dorf B an der ersten Straße ist {a} km von der Stadt entfernt, Dorf C an der zweiten {b} km. Wie weit sind B und C in Luftlinie voneinander entfernt, in km?"),
      S(["Kosinüs teoremi: |BC|² = {a}² + {b}² − 2 · {a} · {b} · cos 60°.", "cos 60° = 1/2: |BC|² = {=a*a+b*b} − {=a*b} = {=c*c}.", "|BC| = {x} km."],
        ["Law of cosines: |BC|² = {a}² + {b}² − 2 · {a} · {b} · cos 60°.", "cos 60° = 1/2: |BC|² = {=a*a+b*b} − {=a*b} = {=c*c}.", "|BC| = {x} km."],
        ["Kosinussatz: |BC|² = {a}² + {b}² − 2 · {a} · {b} · cos 60°.", "cos 60° = 1/2: |BC|² = {=a*a+b*b} − {=a*b} = {=c*c}.", "|BC| = {x} km."]), { unit: "km" }),
    // Kurgular: 60° ile üçüncü kenar, 120° ile üçüncü kenar, üç kenardan cos α, paralelkenarın uzun köşegeni, 150° ile alan
    scenarios: [
      {},
      K({ ...T120, x: "c", d1: "a + b", d2: "c - 2", d3: "c + 1", d4: "a * b / c" }, [],
        T("Şekildeki ABC üçgeninde |AB| = {a}, |AC| = {b} ve A açısı 120°'dir. |BC| kaçtır?",
          "In triangle ABC, |AB| = {a}, |AC| = {b} and angle A is 120°. What is |BC|?",
          "Im Dreieck ABC ist |AB| = {a}, |AC| = {b} und der Winkel bei A beträgt 120°. Wie lang ist |BC|?"),
        S(["cos 120° = −1/2.", "|BC|² = {a}² + {b}² − 2 · {a} · {b} · (−1/2) = {=a*a+b*b} + {=a*b} = {=c*c}.", "|BC| = {x}."],
          ["cos 120° = −1/2.", "|BC|² = {a}² + {b}² − 2 · {a} · {b} · (−1/2) = {=a*a+b*b} + {=a*b} = {=c*c}.", "|BC| = {x}."],
          ["cos 120° = −1/2.", "|BC|² = {a}² + {b}² − 2 · {a} · {b} · (−1/2) = {=a*a+b*b} + {=a*b} = {=c*c}.", "|BC| = {x}."])),
      K({ a: { min: 4, max: 9 }, b: { min: 4, max: 9 }, c: { min: 3, max: 9 }, x: "(a * a + b * b - c * c) / (2 * a * b)", d1: "(a * a + b * b - c * c) / (a * b)", d2: "c / (a + b)", d3: "(a * a + c * c - b * b) / (2 * a * c)", d4: "(a * a + b * b + c * c) / (2 * a * b)" },
        ["a + b > c", "a + c > b", "b + c > a", "a * a + b * b > c * c", "a != b", "d3 > 0"],
        T("Şekildeki ABC üçgeninde |AB| = {a}, |AC| = {b}, |BC| = {c} birimdir. A köşesindeki α açısı için cos α kaçtır?",
          "In triangle ABC, |AB| = {a}, |AC| = {b} and |BC| = {c}. For the angle α at A, what is cos α?",
          "Im Dreieck ABC ist |AB| = {a}, |AC| = {b} und |BC| = {c}. Wie groß ist cos α für den Winkel α bei A?"),
        S(["Kosinüs teoremi α'nın karşısındaki kenar için: {c}² = {a}² + {b}² − 2 · {a} · {b} · cos α.", "cos α = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b} = {=x:k}."],
          ["Law of cosines for the side opposite α: {c}² = {a}² + {b}² − 2 · {a} · {b} · cos α.", "cos α = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b} = {=x:k}."],
          ["Kosinussatz für die Seite gegenüber α: {c}² = {a}² + {b}² − 2 · {a} · {b} · cos α.", "cos α = ({=a*a} + {=b*b} − {=c*c}) / {=2*a*b} = {=x:k}."]), { kesir: true }),
      K({ ...T120, x: "c", d1: "a + b", d2: "c - 2", d3: "c + 3", d4: "2 * c" }, [],
        T("Şekildeki paralelkenarın kenarları {a} cm ve {b} cm, dar açısı 60°'dir. Uzun köşegeni (kesiksiz çizilen [AD]) kaç cm'dir?",
          "A parallelogram has sides {a} cm and {b} cm and an acute angle of 60°. How long is its longer diagonal ([AD], drawn solid), in cm?",
          "Ein Parallelogramm hat die Seiten {a} cm und {b} cm und einen spitzen Winkel von 60°. Wie lang ist die längere Diagonale ([AD], durchgezogen), in cm?"),
        S(["Uzun köşegen 120°'lik açının karşısındadır (komşu açılar bütünler).", "|AD|² = {a}² + {b}² − 2 · {a} · {b} · cos 120° = {=a*a+b*b} + {=a*b} = {=c*c}.", "|AD| = {x} cm."],
          ["The longer diagonal lies opposite the 120° angle (adjacent angles are supplementary).", "|AD|² = {a}² + {b}² − 2 · {a} · {b} · cos 120° = {=a*a+b*b} + {=a*b} = {=c*c}.", "|AD| = {x} cm."],
          ["Die längere Diagonale liegt dem 120°-Winkel gegenüber (Nachbarwinkel ergänzen sich).", "|AD|² = {a}² + {b}² − 2 · {a} · {b} · cos 120° = {=a*a+b*b} + {=a*b} = {=c*c}.", "|AD| = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 2, max: 16 }, b: { min: 2, max: 16 }, x: "a * b / 4", d1: "a * b / 2", d2: "a * b", d3: "a * b / 4 + a", d4: "(a + b) / 2" }, ["(a * b) % 4 == 0", "a != b"],
        T("Şekildeki ABC üçgeninde |AB| = {a} cm, |AC| = {b} cm ve A açısı 150°'dir. Taralı üçgenin alanı kaç cm²'dir?",
          "In triangle ABC, |AB| = {a} cm, |AC| = {b} cm and angle A is 150°. What is the area of the shaded triangle, in cm²?",
          "Im Dreieck ABC ist |AB| = {a} cm, |AC| = {b} cm und der Winkel bei A beträgt 150°. Wie groß ist der Flächeninhalt des schraffierten Dreiecks in cm²?"),
        S(["Alan = (1/2) · |AB| · |AC| · sin A.", "sin 150° = sin 30° = 1/2.", "Alan = (1/2) · {a} · {b} · (1/2) = {x} cm²."],
          ["Area = (1/2) · |AB| · |AC| · sin A.", "sin 150° = sin 30° = 1/2.", "Area = (1/2) · {a} · {b} · (1/2) = {x} cm²."],
          ["Fläche = (1/2) · |AB| · |AC| · sin A.", "sin 150° = sin 30° = 1/2.", "Fläche = (1/2) · {a} · {b} · (1/2) = {x} cm²."]), { unit: "cm²" }),
    ],
  });
})();
