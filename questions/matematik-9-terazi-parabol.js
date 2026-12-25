// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Denklemler ve eşitsizlikler, MAT.10 İkinci dereceden fonksiyonlar): eşit kollu
// terazi modeliyle denklem çözme ve parabol grafiğinden eşitsizlik çözümü (şekilli) (#254). Kalıplar TYT'de çıkar;
// Maarif eşlemesi _mufredat-matematik.js'te (terazi 9, parabol eşitsizliği 10). Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-terazi-parabol.js kutu ağırlığını 1'den başlayarak deneyip teraziyi dengeleyerek ve parabolün
// değerlerini tam sayılarda tek tek hesaplayıp işaret sayarak yeniden hesaplar.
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

  // ---------- şekil yardımcıları ----------
  // terazi: sol [kutu, ağırlık(kg), top], sağ [...]; egim: sol aşağı (+) / yukarı (−)
  const kefe = (f, s, cx, y, [kutu, kg, top]) => {
    const n = kutu + (kg ? 1 : 0) + top, w = 20, bas = cx - (n * (w + 3)) / 2;
    let i = 0;
    for (let k = 0; k < kutu; k++, i++) s.add(f.rect(bas + i * (w + 3), y - w, w, w, "obj", 2), f.text(bas + i * (w + 3) + w / 2, y - w / 2 + 4, "x", { size: 11, cls: "b" }));
    for (let k = 0; k < top; k++, i++) s.add(f.circle(bas + i * (w + 3) + w / 2, y - w / 2, w / 2, "liq3"), f.text(bas + i * (w + 3) + w / 2, y - w / 2 + 4, "y", { size: 11 }));
    if (kg) s.add(f.rect(bas + i * (w + 3) - 2, y - w, w + 10, w, "liq2", 2), f.text(bas + i * (w + 3) + w / 2 + 3, y - w / 2 + 4, f.n(kg), { size: 10 }));
  };
  const terazi = (f, sol, sag, o = {}) => {
    const s = f.svg(330, 190), cx = 165, y = 100, w = 180, e = o.egim || 0;
    s.add(f.esitKolluTerazi(cx, y, w, { egim: e, kw: 96 }));
    kefe(f, s, cx - w / 2, y - 14 + e, sol);
    kefe(f, s, cx + w / 2, y - 14 - e, sag);
    if (o.not) s.add(f.text(cx, 184, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const terazi2 = (f, a, b) => {
    const s = f.svg(330, 320), cx = 165, w = 180;
    s.add(f.esitKolluTerazi(cx, 96, w, { kw: 96 }), f.esitKolluTerazi(cx, 242, w, { kw: 96 }));
    kefe(f, s, cx - w / 2, 82, a[0]); kefe(f, s, cx + w / 2, 82, a[1]);
    kefe(f, s, cx - w / 2, 228, b[0]); kefe(f, s, cx + w / 2, 228, b[1]);
    return s;
  };
  // parabol: y = sg (x − r1)(x − r2), ızgara −5..5
  const parabol = (f, v, o = {}) => {
    const s = f.svg(300, 270), x0 = 150, y0 = 130, g = 24, X = (x) => x0 + x * g, Y = (y) => y0 - y * g * 0.5;
    for (let i = -5; i <= 5; i++) s.add(f.line(X(i), Y(-9), X(i), Y(9), "thin"));
    s.add(f.arrow(X(-5.6), y0, X(5.7), y0), f.arrow(x0, Y(-9.2), x0, Y(9.6)), f.text(X(5.7), y0 + 14, "x", { cls: "mut" }), f.text(x0 - 10, Y(9.4), "y", { cls: "mut" }));
    [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].forEach((i) => s.add(f.text(X(i), Y(-9) + 14, String(i).replace("-", "−"), { size: 10, cls: "mut" })));
    const P = []; for (let x = -5.4; x <= 5.4; x += 0.1) { const y = v.sg * (x - v.r1) * (x - v.r2); if (Math.abs(y) <= 9) P.push([X(x), Y(y)]); }
    s.add(f.polyline(P, "plot"), f.dot(X(v.r1), y0, 3.5), f.dot(X(v.r2), y0, 3.5));
    if (o.tam) for (let i = -5; i <= 5; i++) { const y = v.sg * (i - v.r1) * (i - v.r2); if (o.tam(y)) s.add(f.circle(X(i), y0, 5, "acc")); }
    if (o.not) s.add(f.text(X(-5), 18, o.not, { a: "start", size: 12, cls: "b" }));
    return s;
  };

  const SEKIL = {
    "mat-9-terazi": [
      (v, f) => terazi(f, [v.a, v.b, 0], [v.c, v.d, 0]),
      (v, f) => terazi2(f, [[2, 0, 0], [0, 0, 3]], [[1, 0, 1], [0, v.t, 0]]),
      (v, f) => terazi(f, [v.a, v.b, 0], [v.c, v.d, 0], { not: "?" }),
      (v, f) => terazi(f, [v.a, v.b, 0], [v.c, v.d, 0], { egim: 8 }),
      (v, f) => terazi(f, [v.a, v.b, 0], [0, 0, 0], { not: "x = " + v.x0 }),
    ],
    "mat-10-parabol-esitsizlik": [
      (v, f) => parabol(f, v, { not: "f(x) < 0" }),
      (v, f) => parabol(f, v, { not: "f(x) ≥ 0" }),
      (v, f) => parabol(f, v, { not: "x₁ + x₂ = ?" }),
      (v, f) => parabol(f, v, { not: "x₁ · x₂ = ?" }),
      (v, f) => parabol(f, v, {}),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Terazi modeli ----------
  const TR = { x0: { min: 2, max: 9 }, a: { min: 2, max: 4 }, c: { min: 1, max: 3 }, b: { min: 1, max: 9 }, d: "b + (a - c) * x0" };
  add({
    id: "mat-9-terazi", topic: "mat-cebir", level: 1,
    ...K({ ...TR, x: "x0", d1: "d - b", d2: "(d + b) / (a + c)", d3: "x0 + 1", d4: "d / a" }, ["a > c", "d <= 40"],
      T("Şekildeki eşit kollu terazi dengededir. Sol kefede {a} özdeş kutu ve {b} kg, sağ kefede {c} özdeş kutu ve {d} kg vardır. Bir kutu kaç kg'dır?",
        "The balance is level. The left pan holds {a} identical boxes and {b} kg, the right pan {c} identical boxes and {d} kg. How many kg is one box?",
        "Die Balkenwaage ist im Gleichgewicht. Links liegen {a} gleiche Kisten und {b} kg, rechts {c} gleiche Kisten und {d} kg. Wie viele kg wiegt eine Kiste?"),
      S(["Denge: {a}x + {b} = {c}x + {d}.", "İki kefeden {c} kutu ve {b} kg çıkarılırsa denge bozulmaz: {=a-c}x = {=d-b}.", "x = {x} kg."],
        ["Balance: {a}x + {b} = {c}x + {d}.", "Removing {c} boxes and {b} kg from both pans keeps the balance: {=a-c}x = {=d-b}.", "x = {x} kg."],
        ["Gleichgewicht: {a}x + {b} = {c}x + {d}.", "Nimmt man aus beiden Schalen {c} Kisten und {b} kg, bleibt das Gleichgewicht: {=a-c}x = {=d-b}.", "x = {x} kg."]), { unit: "kg" }),
    // Kurgular: tek terazi, iki terazi (iki bilinmeyen), bir kefenin toplamı, ağır basan kefe (eşitsizlik), x verilince toplam
    scenarios: [
      {},
      K({ u: { min: 1, max: 6 }, t: "5 * u", x: "3 * u", d1: "2 * u", d2: "5 * u", d3: "u", d4: "6 * u" }, [],
        T("Şekildeki iki terazi de dengededir: üstteki terazide 2 kutu ile 3 top, alttaki terazide 1 kutu ve 1 top ile {t} kg dengededir. Bir kutu kaç kg'dır?",
          "Both balances are level: on the upper one 2 boxes balance 3 balls, on the lower one 1 box and 1 ball balance {t} kg. How many kg is one box?",
          "Beide Waagen sind im Gleichgewicht: oben halten 2 Kisten 3 Bälle im Gleichgewicht, unten halten 1 Kiste und 1 Ball {t} kg im Gleichgewicht. Wie viele kg wiegt eine Kiste?"),
        S(["2x = 3y ve x + y = {t}.", "y = 2x/3 ⇒ x + 2x/3 = {t} ⇒ 5x/3 = {t}.", "x = {x} kg (top {=2*u} kg)."],
          ["2x = 3y and x + y = {t}.", "y = 2x/3 ⇒ x + 2x/3 = {t} ⇒ 5x/3 = {t}.", "x = {x} kg (ball {=2*u} kg)."],
          ["2x = 3y und x + y = {t}.", "y = 2x/3 ⇒ x + 2x/3 = {t} ⇒ 5x/3 = {t}.", "x = {x} kg (Ball {=2*u} kg)."]), { unit: "kg" }),
      K({ ...TR, x: "a * x0 + b", d1: "x0", d2: "a * x0", d3: "c * x0 + b", d4: "a + b + x0" }, ["a > c", "d <= 40"],
        T("Şekildeki terazi dengededir: sol kefede {a} özdeş kutu ve {b} kg, sağ kefede {c} özdeş kutu ve {d} kg vardır. Sol kefedeki toplam kütle kaç kg'dır?",
          "The balance is level: the left pan holds {a} identical boxes and {b} kg, the right pan {c} boxes and {d} kg. What is the total mass in the left pan, in kg?",
          "Die Waage ist im Gleichgewicht: links {a} gleiche Kisten und {b} kg, rechts {c} Kisten und {d} kg. Wie groß ist die Gesamtmasse in der linken Schale in kg?"),
        S(["{=a-c}x = {=d-b} ⇒ x = {x0} kg.", "Sol kefe: {a} · {x0} + {b} = {x} kg (sağ kefe de aynı)."],
          ["{=a-c}x = {=d-b} ⇒ x = {x0} kg.", "Left pan: {a} · {x0} + {b} = {x} kg (the right pan is the same)."],
          ["{=a-c}x = {=d-b} ⇒ x = {x0} kg.", "Linke Schale: {a} · {x0} + {b} = {x} kg (die rechte ebenso)."]), { unit: "kg" }),
      K({ a: { min: 2, max: 4 }, c: { min: 1, max: 3 }, b: { min: 1, max: 9 }, d: { min: 5, max: 30 }, x: "floor((d - b) / (a - c)) + 1", d1: "floor((d - b) / (a - c))", d2: "x + 1", d3: "d - b", d4: "floor((d + b) / (a + c)) + 1" }, ["a > c", "(d - b) % (a - c) != 0", "d > b"],
        T("Sol kefede {a} özdeş kutu ve {b} kg, sağ kefede {c} özdeş kutu ve {d} kg vardır; şekildeki gibi sol kefe ağır basıyor. Kutunun kütlesi tam sayı (kg) ise en az kaç kg'dır?",
          "The left pan holds {a} identical boxes and {b} kg, the right pan {c} boxes and {d} kg; as shown, the left pan is heavier. If a box has a whole-number mass in kg, what is the least it can be?",
          "Links liegen {a} gleiche Kisten und {b} kg, rechts {c} Kisten und {d} kg; wie abgebildet ist die linke Schale schwerer. Wie groß ist die Masse einer Kiste mindestens, wenn sie eine ganze Zahl (kg) ist?"),
        S(["{a}x + {b} &gt; {c}x + {d} ⇒ {=a-c}x &gt; {=d-b}.", "x &gt; {=(d-b)/(a-c)}, en küçük tam sayı {x}."],
          ["{a}x + {b} &gt; {c}x + {d} ⇒ {=a-c}x &gt; {=d-b}.", "x &gt; {=(d-b)/(a-c)}, smallest whole number {x}."],
          ["{a}x + {b} &gt; {c}x + {d} ⇒ {=a-c}x &gt; {=d-b}.", "x &gt; {=(d-b)/(a-c)}, kleinste ganze Zahl {x}."]), { unit: "kg" }),
      K({ x0: { min: 2, max: 9 }, a: { min: 2, max: 5 }, b: { min: 1, max: 9 }, x: "a * x0 + b", d1: "a + x0 + b", d2: "a * (x0 + b)", d3: "a * x0", d4: "x + x0" }, [],
        T("Bir kutunun kütlesi {x0} kg'dır. Şekildeki sol kefeye {a} kutu ve {b} kg konuyor. Teraziyi dengelemek için boş sağ kefeye kaç kg konmalıdır?",
          "A box has a mass of {x0} kg. The left pan gets {a} boxes and {b} kg. How many kg must be put on the empty right pan to balance it?",
          "Eine Kiste wiegt {x0} kg. In die linke Schale kommen {a} Kisten und {b} kg. Wie viele kg muss man in die leere rechte Schale legen, damit die Waage im Gleichgewicht ist?"),
        S(["Sol kefe: {a}x + {b}, x = {x0}.", "{a} · {x0} + {b} = {x} kg."],
          ["Left pan: {a}x + {b} with x = {x0}.", "{a} · {x0} + {b} = {x} kg."],
          ["Linke Schale: {a}x + {b} mit x = {x0}.", "{a} · {x0} + {b} = {x} kg."]), { unit: "kg" }),
    ],
  });

  // ---------- 2) Parabol grafiğinden eşitsizlik ----------
  const PB = { r1: { min: -4, max: 2 }, w: { min: 2, max: 6 }, r2: "r1 + w" };
  const PW = ["r2 <= 5", "abs(r1) + abs(r2) <= 7"];
  add({
    id: "mat-10-parabol-esitsizlik", topic: "mat-fonksiyon", grade: 10, level: 2,
    ...K({ ...PB, sg: 1, x: "w - 1", d1: "w + 1", d2: "w", d3: "w - 2", d4: "11 - w" }, [...PW, "w >= 3"],
      T("Şekilde y = f(x) parabolü ve x eksenini kestiği noktalar verilmiştir. f(x) &lt; 0 eşitsizliğini sağlayan kaç tam sayı vardır?",
        "The figure shows the parabola y = f(x) and the points where it meets the x-axis. How many integers satisfy f(x) &lt; 0?",
        "Die Abbildung zeigt die Parabel y = f(x) und ihre Schnittpunkte mit der x-Achse. Wie viele ganze Zahlen erfüllen f(x) &lt; 0?"),
      S(["Parabol {r1} ile {r2} arasında x ekseninin altındadır (kökler hariç).", "{r1} &lt; x &lt; {r2} aralığındaki tam sayılar: {r2} − {r1} − 1 = {x}."],
        ["The parabola is below the x-axis between {r1} and {r2} (roots excluded).", "Integers with {r1} &lt; x &lt; {r2}: {r2} − {r1} − 1 = {x}."],
        ["Die Parabel liegt zwischen {r1} und {r2} unter der x-Achse (Nullstellen ausgeschlossen).", "Ganze Zahlen mit {r1} &lt; x &lt; {r2}: {r2} − {r1} − 1 = {x}."])),
    // Kurgular: f &lt; 0 tam sayıları, aşağı açılan parabolde f ≥ 0, kökler toplamı, kökler çarpımı, [−5, 5]'te f &gt; 0
    scenarios: [
      {},
      K({ ...PB, sg: -1, x: "w + 1", d1: "w - 1", d2: "w", d3: "w + 2", d4: "11 - w" }, PW,
        T("Şekildeki aşağı açılan y = f(x) parabolüne göre f(x) ≥ 0 eşitsizliğini sağlayan kaç tam sayı vardır?",
          "For the downward-opening parabola y = f(x), how many integers satisfy f(x) ≥ 0?",
          "Wie viele ganze Zahlen erfüllen bei der nach unten geöffneten Parabel y = f(x) die Ungleichung f(x) ≥ 0?"),
        S(["Parabol köklerde sıfır, aralarında x ekseninin üstündedir.", "{r1} ≤ x ≤ {r2}: {r2} − {r1} + 1 = {x} tam sayı."],
          ["The parabola is zero at the roots and above the x-axis between them.", "{r1} ≤ x ≤ {r2}: {r2} − {r1} + 1 = {x} integers."],
          ["Die Parabel ist an den Nullstellen null und dazwischen über der x-Achse.", "{r1} ≤ x ≤ {r2}: {r2} − {r1} + 1 = {x} ganze Zahlen."])),
      K({ ...PB, sg: 1, x: "r1 + r2", d1: "r1 * r2 + 20", d2: "w", d3: "r2", d4: "r1 + r2 + 2" }, [...PW, "x > 0", "r1 != 0"],
        T("Şekildeki y = f(x) parabolünün x eksenini kestiği noktaların apsisleri x₁ ve x₂'dir. x₁ + x₂ kaçtır?",
          "The parabola y = f(x) meets the x-axis at x₁ and x₂. What is x₁ + x₂?",
          "Die Parabel y = f(x) schneidet die x-Achse bei x₁ und x₂. Wie groß ist x₁ + x₂?"),
        S(["Grafikten kökler {r1} ve {r2}.", "x₁ + x₂ = {x}; bu, tepe noktasının apsisinin iki katıdır."],
          ["From the graph the roots are {r1} and {r2}.", "x₁ + x₂ = {x}; this is twice the x-coordinate of the vertex."],
          ["Aus dem Graphen sind die Nullstellen {r1} und {r2}.", "x₁ + x₂ = {x}; das ist das Doppelte der x-Koordinate des Scheitels."])),
      K({ ...PB, sg: 1, x: "r1 * r2", d1: "r1 + r2 + 10", d2: "r1 * r2 + w", d3: "abs(r1) + r2", d4: "x + 1" }, [...PW, "x > 0"],
        T("Şekildeki y = f(x) = x² + bx + c parabolünün x eksenini kestiği noktaların apsisleri x₁ ve x₂'dir. x₁ · x₂ (yani c) kaçtır?",
          "The parabola y = f(x) = x² + bx + c meets the x-axis at x₁ and x₂. What is x₁ · x₂ (that is, c)?",
          "Die Parabel y = f(x) = x² + bx + c schneidet die x-Achse bei x₁ und x₂. Wie groß ist x₁ · x₂ (also c)?"),
        S(["Kökler {r1} ve {r2}: f(x) = (x − {r1})(x − {r2}).", "x₁ · x₂ = {r1} · {r2} = {x} = c."],
          ["Roots {r1} and {r2}: f(x) = (x − {r1})(x − {r2}).", "x₁ · x₂ = {r1} · {r2} = {x} = c."],
          ["Nullstellen {r1} und {r2}: f(x) = (x − {r1})(x − {r2}).", "x₁ · x₂ = {r1} · {r2} = {x} = c."])),
      K({ ...PB, sg: 1, x: "10 - w", d1: "11 - w", d2: "w - 1", d3: "9 - w", d4: "12 - w" }, [...PW, "x != w - 1"],
        T("Şekildeki y = f(x) parabolüne göre −5 ≤ x ≤ 5 aralığındaki tam sayılardan kaç tanesi f(x) &gt; 0 eşitsizliğini sağlar?",
          "For the parabola y = f(x), how many integers with −5 ≤ x ≤ 5 satisfy f(x) &gt; 0?",
          "Wie viele ganze Zahlen mit −5 ≤ x ≤ 5 erfüllen bei der Parabel y = f(x) die Ungleichung f(x) &gt; 0?"),
        S(["f(x) &gt; 0, köklerin dışında: x &lt; {r1} ya da x &gt; {r2}.", "−5 … 5 arasında 11 tam sayı var; [{r1}, {r2}] içindekiler {=w+1} tane.", "11 − {=w+1} = {x}."],
          ["f(x) &gt; 0 outside the roots: x &lt; {r1} or x &gt; {r2}.", "There are 11 integers from −5 to 5; {=w+1} lie in [{r1}, {r2}].", "11 − {=w+1} = {x}."],
          ["f(x) &gt; 0 außerhalb der Nullstellen: x &lt; {r1} oder x &gt; {r2}.", "Von −5 bis 5 gibt es 11 ganze Zahlen; {=w+1} liegen in [{r1}, {r2}].", "11 − {=w+1} = {x}."])),
    ],
  });
})();
