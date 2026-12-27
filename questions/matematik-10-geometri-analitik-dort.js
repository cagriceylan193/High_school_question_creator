// MATEMATİK · 10. sınıf: üçgende özel doğru parçaları (hesap ve ispat) ile analitik geometri (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-geometri-analitik-dort.js koordinat kurup ölçer.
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
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const POZ = ANS.map((v) => `${v} > 0`);

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  // birim kareli koordinat düzlemi (iki eksende aynı birim)
  const kafes = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const u = Math.min((o.w || 264) / (xmax - xmin), (o.h || 190) / (ymax - ymin)), top = o.top || 18;
    const ox = 160 - ((xmin + xmax) / 2) * u, oy = top + ymax * u;
    const X = (x) => ox + x * u, Y = (y) => oy - y * u, adim = u < 9 ? 5 : u < 17 ? 2 : 1;
    for (let i = xmin; i <= xmax; i++) s.add(f.line(X(i), Y(ymin), X(i), Y(ymax), "grid"));
    for (let j = ymin; j <= ymax; j++) s.add(f.line(X(xmin), Y(j), X(xmax), Y(j), "grid"));
    s.add(f.arrow(X(xmin) - 4, Y(0), X(xmax) + 12, Y(0), "thin"), f.text(X(xmax) + 13, Y(0) - 5, o.xad || "x", { size: 11 }), f.arrow(X(0), Y(ymin) + 4, X(0), Y(ymax) - 10, "thin"), f.text(X(0) - 7, Y(ymax) - 7, o.yad || "y", { size: 11, a: "end" }));
    for (let i = xmin; i <= xmax; i++) if (i !== 0 && i % adim === 0) s.add(f.text(X(i), Y(0) + 12, eksi(i), { size: 10, halo: true }));
    for (let j = ymin; j <= ymax; j++) if (j !== 0 && j % adim === 0) s.add(f.text(X(0) - 5, Y(j) + 4, eksi(j), { size: 10, a: "end", halo: true }));
    return { X, Y, u, P: (x, y) => [X(x), Y(y)], alt: Y(ymin) };
  };
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps, figure) => ({ vars: { ...vars, ...FL }, where, text, statements, steps, figure });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const incele = (tr, en, de) => T(tr + " Aşağıdaki yargıları inceleyiniz.", en + " Examine the statements below.", de + " Prüfe die folgenden Aussagen.");

  const sut = (t, i) => `pick(i, ${t.map((r) => r[i]).join(", ")})`;
  const uc = (f, s, P, cls) => s.add(f.poly(P, cls || "liq"), f.polyline([...P, P[0]], "ln"));
  const kose = (f, s, p, ad, dx, dy) => s.add(et(f, p[0] + dx, p[1] + dy, ad, { size: 13 }));
  // verilen kenarlarla üçgeni kutuya yerleştirir: B solda, C sağda, A üstte
  const yerles = (a, b, c, w, h, y0) => {
    const xa = (c * c + a * a - b * b) / (2 * a), ya = Math.sqrt(Math.max(0, c * c - xa * xa)), lo = Math.min(0, xa), hi = Math.max(a, xa), k = Math.min(w / (hi - lo), h / ya), x0 = 160 - ((lo + hi) / 2) * k, yb = y0 + ya * k;
    const P = (x, y) => [x0 + x * k, yb - y * k];
    return { P, B: P(0, 0), C: P(a, 0), A: P(xa, ya), k };
  };
  const DIK = [[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29]];
  // [BC, AC, AB, alan]: alanı tam sayı olan üçgenler
  const HERON = [[14, 15, 13, 84], [21, 17, 10, 84], [20, 15, 7, 42], [17, 10, 9, 36], [20, 13, 11, 66], [21, 20, 13, 126], [37, 26, 15, 156], [36, 29, 25, 360], [15, 13, 4, 24], [28, 25, 17, 210]];
  // ---------- 1) Açık uçlu: üçgende özel doğru parçaları ----------
  const FOLD = [[8, 4, 5], [9, 3, 5], [16, 8, 10], [18, 6, 10], [18, 12, 13], [25, 5, 13], [24, 12, 15], [27, 9, 15], [25, 15, 17], [32, 8, 17], [32, 16, 20], [36, 12, 20], [36, 24, 26], [32, 24, 25], [49, 7, 25], [40, 20, 25], [45, 15, 25], [49, 21, 29], [50, 20, 29], [50, 10, 26], [48, 24, 30], [50, 30, 34], [54, 18, 30], [54, 36, 39], [64, 16, 34], [49, 35, 37]];
  const GI = [
    // --- levha dengesi: kenarortay ---
    {
      vars: { i: { min: 1, max: DIK.length }, k: { min: 1, max: 5 }, b: `${sut(DIK, 0)} * k`, c: `${sut(DIK, 1)} * k`, a: `${sut(DIK, 2)} * k` },
      where: [],
      text: T("A açısı dik olan ABC üçgeni biçimindeki ince bir levhada |AB| = {b} cm, |AC| = {c} cm'dir. Levha, kenarortayların kesiştiği G noktasından asılınca yatay durmaktadır. M, [BC] kenarının orta noktasıdır.",
        "A thin plate has the shape of a triangle ABC with a right angle at A, |AB| = {b} cm and |AC| = {c} cm. Hung from the centroid G, where the medians meet, it stays level. M is the midpoint of [BC].",
        "Eine dünne Platte hat die Form eines Dreiecks ABC mit rechtem Winkel bei A, |AB| = {b} cm, |AC| = {c} cm. Im Schwerpunkt G aufgehängt, bleibt sie waagerecht. M ist die Mitte von [BC]."),
      figure: (v, f) => {
        const s = f.svg(320, 190), en = Math.min(200 / v.c, 126 / v.b), A = [70, 156], B = [70, 156 - v.b * en], C = [70 + v.c * en, 156];
        const M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
        uc(f, s, [A, B, C]); s.add(f.line(A[0], A[1], M[0], M[1], "dash"), f.polyline([[A[0] + 10, 156], [A[0] + 10, 146], [A[0], 146]], "thin"));
        nokta(f, s, G); nokta(f, s, M);
        kose(f, s, A, "A", -10, 12); kose(f, s, B, "B", -10, -2); kose(f, s, C, "C", 10, 12); kose(f, s, M, "M", 10, -4); kose(f, s, G, "G", 6, 16);
        s.add(et(f, A[0] - 8, (A[1] + B[1]) / 2, v.b + " cm", { a: "end" }), et(f, (A[0] + C[0]) / 2, 176, v.c + " cm"));
        return s;
      },
      parts: [
        say(2, "a / 2", ["[AM] kenarortayının uzunluğu kaç cm'dir?", "How long is the median [AM] in cm?", "Wie lang ist die Seitenhalbierende [AM] (cm)?"], ["|BC| = √({b}² + {c}²) = {a} cm; dik açıdan çizilen kenarortay hipotenüsün yarısıdır: {=a/2} cm.", "|BC| = √({b}² + {c}²) = {a} cm; the median from the right angle is half the hypotenuse: {=a/2} cm.", "|BC| = √({b}² + {c}²) = {a} cm; die Seitenhalbierende vom rechten Winkel ist halb so lang: {=a/2} cm."]),
        say(2, "a / 3", ["|AG| kaç cm'dir? (Kesir olarak yazabilirsiniz.)", "What is |AG| in cm? (A fraction is fine.)", "Wie groß ist |AG| (cm)? (Als Bruch möglich.)"], ["Ağırlık merkezi kenarortayı köşeden 2 : 1 oranında böler: |AG| = 2/3 · {=a/2} = {=a/3:k} cm.", "The centroid divides the median 2 : 1 from the vertex: |AG| = 2/3 · {=a/2} = {=a/3:k} cm.", "Der Schwerpunkt teilt die Seitenhalbierende 2 : 1: |AG| = 2/3 · {=a/2} = {=a/3:k} cm."], { kesir: true }),
        say(2, "b * c / 6", ["GBC üçgeninin alanı kaç cm²'dir?", "What is the area of triangle GBC in cm²?", "Wie groß ist der Flächeninhalt von GBC (cm²)?"], ["ABC alanı {=b*c/2} cm²; GBC üçgeni bunun üçte biridir: {=b*c/6} cm².", "The area of ABC is {=b*c/2} cm²; GBC is a third of it: {=b*c/6} cm².", "Fläche ABC = {=b*c/2} cm²; GBC ist ein Drittel: {=b*c/6} cm²."]),
        say(2, "a / 6", ["|GM| kaç cm'dir? (Kesir olarak yazabilirsiniz.)", "What is |GM| in cm? (A fraction is fine.)", "Wie groß ist |GM| (cm)? (Als Bruch möglich.)"], ["|GM| = 1/3 · |AM| = {=a/6:k} cm.", "|GM| = 1/3 · |AM| = {=a/6:k} cm.", "|GM| = 1/3 · |AM| = {=a/6:k} cm."], { kesir: true }),
        yazi(["GBC üçgeninin alanının neden ABC alanının üçte biri olduğunu gösteriniz.", "Show why triangle GBC has one third of the area of ABC.", "Zeige, warum GBC ein Drittel der Fläche von ABC hat."],
          ["[BC] tabanı ortaktır. G noktası [AM] üzerinde |GM| = |AM|/3 olacak biçimdedir; G'den ve A'dan BC'ye inen dikmeler benzer dik üçgenler oluşturur, bu yüzden G'nin BC'ye uzaklığı A'nınkinin üçte biridir. Taban aynı, yükseklik üçte bir olduğundan alan da üçte birdir.", "Both triangles share the base [BC]. G lies on [AM] with |GM| = |AM|/3; the perpendiculars from G and A to BC form similar right triangles, so the distance of G from BC is one third of that of A. Same base, a third of the height: a third of the area.", "Beide Dreiecke haben die Grundseite [BC]. G liegt auf [AM] mit |GM| = |AM|/3; die Lote von G und A auf BC bilden ähnliche Dreiecke, also ist der Abstand von G ein Drittel. Gleiche Grundseite, ein Drittel der Höhe: ein Drittel der Fläche."],
          [["Tabanın ortak olduğunu belirtir.", "Notes the common base.", "Nennt die gemeinsame Grundseite."], ["Yüksekliklerin oranını 1/3 olarak gerekçelendirir.", "Justifies the height ratio 1/3.", "Begründet das Höhenverhältnis 1/3."], ["Alan oranını sonuç olarak yazar.", "Concludes the area ratio.", "Folgert das Flächenverhältnis."]]),
      ],
    },
    // --- bahçe: açıortay ---
    {
      vars: { i: { min: 1, max: HERON.length }, k: { min: 1, max: 4 }, a: `${sut(HERON, 0)} * k`, b: `${sut(HERON, 1)} * k`, c: `${sut(HERON, 2)} * k`, S: `${sut(HERON, 3)} * k * k` },
      where: [],
      text: T("ABC üçgeni biçimindeki bir bahçede |AB| = {c} m, |AC| = {b} m ve |BC| = {a} m'dir. A köşesindeki açıyı iki eş parçaya bölen [AD] boyunca bir sulama borusu döşeniyor. Bahçenin alanı {S} m²'dir.",
        "A garden is a triangle ABC with |AB| = {c} m, |AC| = {b} m and |BC| = {a} m. An irrigation pipe is laid along [AD], which bisects the angle at A. The garden's area is {S} m².",
        "Ein Garten ist ein Dreieck ABC mit |AB| = {c} m, |AC| = {b} m und |BC| = {a} m. Entlang [AD], der Winkelhalbierenden bei A, wird ein Bewässerungsrohr verlegt. Der Garten hat {S} m² Fläche."),
      figure: (v, f) => {
        const s = f.svg(320, 190), g = yerles(v.a, v.b, v.c, 220, 120, 28), D = g.P((v.a * v.c) / (v.b + v.c), 0);
        uc(f, s, [g.B, g.C, g.A]); s.add(f.line(g.A[0], g.A[1], D[0], D[1], "plot"));
        kose(f, s, g.A, "A", 0, -8); kose(f, s, g.B, "B", -10, 14); kose(f, s, g.C, "C", 10, 14); kose(f, s, D, "D", 0, 16);
        s.add(et(f, (g.A[0] + g.B[0]) / 2 - 8, (g.A[1] + g.B[1]) / 2, v.c + " m", { a: "end" }), et(f, (g.A[0] + g.C[0]) / 2 + 8, (g.A[1] + g.C[1]) / 2, v.b + " m", { a: "start" }), f.dimH(g.B[0], g.C[0], g.B[1] + 30, v.a + " m", true));
        return s;
      },
      parts: [
        say(2, "a * c / (b + c)", ["|BD| kaç metredir? (Kesir olarak yazabilirsiniz.)", "What is |BD| in metres? (A fraction is fine.)", "Wie groß ist |BD| (m)? (Als Bruch möglich.)"], ["|BD| : |DC| = {c} : {b}, |BD| = {a} · {c}/({b} + {c}) = {=a*c/(b+c):k} m.", "|BD| : |DC| = {c} : {b}, |BD| = {a} · {c}/({b} + {c}) = {=a*c/(b+c):k} m.", "|BD| : |DC| = {c} : {b}, |BD| = {a} · {c}/({b} + {c}) = {=a*c/(b+c):k} m."], { kesir: true }),
        say(2, "a * b / (b + c)", ["|DC| kaç metredir? (Kesir olarak yazabilirsiniz.)", "What is |DC| in metres? (A fraction is fine.)", "Wie groß ist |DC| (m)? (Als Bruch möglich.)"], ["|DC| = {a} · {b}/({b} + {c}) = {=a*b/(b+c):k} m.", "|DC| = {a} · {b}/({b} + {c}) = {=a*b/(b+c):k} m.", "|DC| = {a} · {b}/({b} + {c}) = {=a*b/(b+c):k} m."], { kesir: true }),
        say(2, "S * c / (b + c)", ["ABD bölümünün alanı kaç m²'dir? (Kesir olarak yazabilirsiniz.)", "What is the area of part ABD in m²? (A fraction is fine.)", "Wie groß ist die Fläche von ABD (m²)? (Als Bruch möglich.)"], ["ABD ve ADC üçgenlerinin yükseklikleri ortaktır; alanlar |BD| : |DC| = {c} : {b} oranındadır: {=S*c/(b+c):k} m².", "ABD and ADC share a height; areas are in ratio {c} : {b}: {=S*c/(b+c):k} m².", "ABD und ADC haben gleiche Höhe; Flächenverhältnis {c} : {b}: {=S*c/(b+c):k} m²."], { kesir: true }),
        say(2, "2 * S / a", ["A noktasının [BC] kenarına uzaklığı kaç metredir? (Kesir olarak yazabilirsiniz.)", "What is the distance from A to side [BC] in metres? (A fraction is fine.)", "Wie weit ist A von [BC] entfernt (m)? (Als Bruch möglich.)"], ["h = 2 · {S} / {a} = {=2*S/a:k} m.", "h = 2 · {S} / {a} = {=2*S/a:k} m.", "h = 2 · {S} / {a} = {=2*S/a:k} m."], { kesir: true }),
        yazi(["|BD| : |DC| = |AB| : |AC| olduğunu D noktasının iki kenara uzaklığını kullanarak gösteriniz.", "Using the distances from D to the two sides, show that |BD| : |DC| = |AB| : |AC|.", "Zeige mit den Abständen von D zu den beiden Seiten, dass |BD| : |DC| = |AB| : |AC|."],
          ["Açıortay üzerindeki D noktasının AB ve AC kenarlarına uzaklığı aynıdır (h). ABD alanı |AB| · h / 2, ADC alanı |AC| · h / 2 olduğundan alan oranı |AB| : |AC| olur. Aynı iki üçgenin A'dan BC'ye inen yüksekliği de ortaktır, bu yüzden alan oranı |BD| : |DC| olur. İki oran eşitlenir.", "D on the bisector is equidistant (h) from AB and AC. Area ABD = |AB| · h / 2 and area ADC = |AC| · h / 2, so the areas are in ratio |AB| : |AC|. The same triangles share the height from A to BC, so the ratio is also |BD| : |DC|. Equate them.", "D auf der Winkelhalbierenden hat von AB und AC denselben Abstand h. Fläche ABD = |AB| · h / 2, ADC = |AC| · h / 2, Verhältnis |AB| : |AC|. Beide haben dieselbe Höhe von A auf BC, also auch |BD| : |DC|."],
          [["D'nin iki kenara uzaklığının eşit olduğunu söyler.", "States that D is equidistant from both sides.", "Nennt den gleichen Abstand zu beiden Seiten."], ["Alan oranını kenar uzunluklarıyla yazar.", "Writes the area ratio using the sides.", "Schreibt das Flächenverhältnis mit den Seiten."], ["Aynı alan oranını BD ve DC ile yazıp eşitler.", "Writes it with BD and DC and equates.", "Schreibt es mit BD und DC und setzt gleich."]]),
      ],
    },
    // --- köprü: yükseklik ---
    {
      vars: { t: { min: 1, max: 14 }, y: { values: [0, 1] }, p: "if(y == 0, 9, 16) * t", q: "25 * t - p", h: "12 * t", ab: "if(y == 0, 15, 20) * t", ac: "35 * t - ab" },
      where: [],
      text: T("Bir köprünün [BC] tabliyesinin altında, birbirine dik AB ve AC çelik halatları A noktasında birleşiyor. A'dan tabliyeye indirilen [AH] dikmesinin ayağı için |BH| = {p} m ve |HC| = {q} m'dir.",
        "Below the deck [BC] of a bridge two steel cables AB and AC, perpendicular to each other, meet at A. For the foot H of the perpendicular [AH] to the deck, |BH| = {p} m and |HC| = {q} m.",
        "Unter der Fahrbahn [BC] einer Brücke treffen sich zwei zueinander senkrechte Stahlseile AB und AC im Punkt A. Für den Fußpunkt H des Lots [AH] auf die Fahrbahn gilt |BH| = {p} m, |HC| = {q} m."),
      figure: (v, f) => {
        const s = f.svg(320, 182), B = [40, 40], C = [280, 40], H = [40 + (240 * v.p) / (v.p + v.q), 40], A = [H[0], 40 + 240 * 0.48];
        s.add(f.line(14, 40, 306, 40, "ln thick"), f.line(B[0], B[1], A[0], A[1], "plot"), f.line(C[0], C[1], A[0], A[1], "plot"), f.line(H[0], H[1], A[0], A[1], "dash"), f.polyline([[H[0] + 10, 40], [H[0] + 10, 50], [H[0], 50]], "thin"));
        kose(f, s, B, "B", -6, -8); kose(f, s, C, "C", 6, -8); kose(f, s, H, "H", 0, -8); kose(f, s, A, "A", -10, 8);
        s.add(et(f, (B[0] + H[0]) / 2, 28, v.p + " m"), et(f, (H[0] + C[0]) / 2, 28, v.q + " m"));
        return s;
      },
      parts: [
        say(2, "h", ["[AH] dikmesinin uzunluğu kaç metredir?", "How long is [AH] in metres?", "Wie lang ist [AH] (m)?"], ["|AH|² = {p} · {q} = {=p*q}, |AH| = {h} m.", "|AH|² = {p} · {q} = {=p*q}, |AH| = {h} m.", "|AH|² = {p} · {q} = {=p*q}, |AH| = {h} m."]),
        say(2, "ab", ["AB halatının uzunluğu kaç metredir?", "How long is the cable AB in metres?", "Wie lang ist das Seil AB (m)?"], ["|AB|² = |BH| · |BC| = {p} · {=p+q} = {=p*(p+q)}, |AB| = {ab} m.", "|AB|² = |BH| · |BC| = {p} · {=p+q} = {=p*(p+q)}, |AB| = {ab} m.", "|AB|² = |BH| · |BC| = {p} · {=p+q} = {=p*(p+q)}, |AB| = {ab} m."]),
        say(2, "ac", ["AC halatının uzunluğu kaç metredir?", "How long is the cable AC in metres?", "Wie lang ist das Seil AC (m)?"], ["|AC|² = |CH| · |BC| = {q} · {=p+q} = {=q*(p+q)}, |AC| = {ac} m.", "|AC|² = |CH| · |BC| = {q} · {=p+q} = {=q*(p+q)}, |AC| = {ac} m.", "|AC|² = |CH| · |BC| = {q} · {=p+q} = {=q*(p+q)}, |AC| = {ac} m."]),
        say(2, "150 * t * t", ["ABC üçgeninin alanı kaç m²'dir?", "What is the area of triangle ABC in m²?", "Wie groß ist die Fläche von ABC (m²)?"], ["½ · {=p+q} · {h} = {=150*t*t} m².", "½ · {=p+q} · {h} = {=150*t*t} m².", "½ · {=p+q} · {h} = {=150*t*t} m²."]),
        yazi(["|AH|² = |BH| · |HC| eşitliğini benzer üçgenlerle ispatlayınız.", "Prove |AH|² = |BH| · |HC| using similar triangles.", "Beweise |AH|² = |BH| · |HC| mit ähnlichen Dreiecken."],
          ["m(ABH) + m(BAH) = 90° ve m(BAH) + m(HAC) = 90° olduğundan m(ABH) = m(HAC) olur. H'de ikisi de dik açı olan BHA ve AHC üçgenleri A.A. benzerliğine göre benzerdir. |BH| / |AH| = |AH| / |HC| yazılır, içler dışlar çarpımıyla |AH|² = |BH| · |HC| bulunur.", "m(ABH) + m(BAH) = 90° and m(BAH) + m(HAC) = 90°, so m(ABH) = m(HAC). Triangles BHA and AHC, both right-angled at H, are similar (AA). |BH| / |AH| = |AH| / |HC| gives |AH|² = |BH| · |HC|.", "m(ABH) + m(BAH) = 90° und m(BAH) + m(HAC) = 90°, also m(ABH) = m(HAC). BHA und AHC, beide rechtwinklig bei H, sind ähnlich (WW). |BH| / |AH| = |AH| / |HC| ergibt |AH|² = |BH| · |HC|."],
          [["Eş açıları gösterir.", "Shows the equal angles.", "Zeigt die gleichen Winkel."], ["Üçgenlerin benzer olduğunu gerekçesiyle söyler.", "States similarity with a reason.", "Begründet die Ähnlichkeit."], ["Orantıdan eşitliği elde eder.", "Obtains the equation from the ratio.", "Leitet die Gleichung aus dem Verhältnis ab."]]),
      ],
    },
    // --- kâğıt katlama: ikizkenar üçgen ---
    {
      vars: { i: { min: 1, max: FOLD.length }, a: sut(FOLD, 0), b: sut(FOLD, 1), e: sut(FOLD, 2) },
      where: [],
      text: T("ABCD dikdörtgeni biçimindeki bir kâğıtta |AB| = {a} cm, |BC| = {b} cm'dir. Kâğıt [AC] köşegeni boyunca katlanınca B köşesi B′ noktasına geliyor ve [AB′] kenarı [DC] kenarını E noktasında kesiyor (şekil).",
        "A rectangular sheet ABCD has |AB| = {a} cm and |BC| = {b} cm. Folding it along the diagonal [AC] moves B to B′, and [AB′] meets side [DC] at E (figure).",
        "Ein rechteckiges Blatt ABCD hat |AB| = {a} cm und |BC| = {b} cm. Beim Falten entlang der Diagonale [AC] gelangt B nach B′, und [AB′] schneidet die Seite [DC] in E (Abbildung)."),
      figure: (v, f) => {
        const m = v.b / v.a, yb = (2 * m * v.a) / (1 + m * m), k = Math.min(220 / v.a, 140 / yb), x0 = 160 - (v.a * k) / 2, taban = 28 + yb * k;
        const s = f.svg(320, Math.round(taban + 28)), P = (x, y) => [x0 + x * k, taban - y * k], A = P(0, 0), B = P(v.a, 0), C = P(v.a, v.b), D = P(0, v.b);
        const t = (2 * v.a) / (1 + m * m), Bp = P(t - v.a, m * t), E = P(v.a - v.e, v.b);
        s.add(f.poly([A, E, C], "liq"), f.polyline([A, B, C], "dash"), f.polyline([C, D, A], "ln"), f.polyline([A, Bp, C], "ln"), f.line(A[0], A[1], C[0], C[1], "plot"));
        kose(f, s, A, "A", -10, 8); kose(f, s, B, "B", 10, 8); kose(f, s, C, "C", 10, -2); kose(f, s, D, "D", -10, -2); kose(f, s, E, "E", 0, 16); kose(f, s, Bp, "B′", 0, -7);
        s.add(et(f, (A[0] + B[0]) / 2, A[1] + 18, v.a + " cm"), et(f, B[0] + 8, (B[1] + C[1]) / 2 + 4, v.b + " cm", { a: "start" }));
        return s;
      },
      parts: [
        say(2, "e", ["|EC| kaç cm'dir?", "What is |EC| in cm?", "Wie groß ist |EC| (cm)?"], ["|AE| = |EC| = n denirse |DE| = {a} − n ve n² = {b}² + ({a} − n)² olur; n = {e} cm.", "With |AE| = |EC| = n: |DE| = {a} − n and n² = {b}² + ({a} − n)², so n = {e} cm.", "Mit |AE| = |EC| = n: |DE| = {a} − n und n² = {b}² + ({a} − n)², also n = {e} cm."]),
        say(2, "a - e", ["|DE| kaç cm'dir?", "What is |DE| in cm?", "Wie groß ist |DE| (cm)?"], ["|DE| = {a} − {e} = {=a-e} cm.", "|DE| = {a} − {e} = {=a-e} cm.", "|DE| = {a} − {e} = {=a-e} cm."]),
        say(2, "e * b / 2", ["AEC üçgeninin alanı kaç cm²'dir?", "What is the area of triangle AEC in cm²?", "Wie groß ist die Fläche von AEC (cm²)?"], ["Taban |EC| = {e}, yükseklik {b}: alan {=e*b/2} cm².", "Base |EC| = {e}, height {b}: area {=e*b/2} cm².", "Grundseite |EC| = {e}, Höhe {b}: Fläche {=e*b/2} cm²."]),
        say(2, "a * b - e * b / 2", ["Katlanmış kâğıdın masada kapladığı alan kaç cm²'dir?", "What area does the folded sheet cover on the table in cm²?", "Welche Fläche bedeckt das gefaltete Blatt (cm²)?"], ["Üst üste binen bölge AEC üçgenidir: {=a*b} − {=e*b/2} = {=a*b-e*b/2} cm².", "The overlap is triangle AEC: {=a*b} − {=e*b/2} = {=a*b-e*b/2} cm².", "Überlappung ist das Dreieck AEC: {=a*b} − {=e*b/2} = {=a*b-e*b/2} cm²."]),
        yazi(["AEC üçgeninin ikizkenar olduğunu (|AE| = |EC|) ispatlayınız.", "Prove that triangle AEC is isosceles (|AE| = |EC|).", "Beweise, dass das Dreieck AEC gleichschenklig ist (|AE| = |EC|)."],
          ["Katlama simetri olduğundan m(B′AC) = m(BAC) olur. AB ∥ DC olduğundan iç ters açılar eşittir: m(BAC) = m(ACD). Öyleyse m(EAC) = m(ECA) olur; iki açısı eş olan AEC üçgeni ikizkenardır ve |AE| = |EC|.", "Folding is a reflection, so m(B′AC) = m(BAC). Since AB ∥ DC, alternate angles give m(BAC) = m(ACD). So m(EAC) = m(ECA): the triangle has two equal angles and |AE| = |EC|.", "Falten ist eine Spiegelung, also m(B′AC) = m(BAC). Wegen AB ∥ DC (Wechselwinkel) gilt m(BAC) = m(ACD). Somit m(EAC) = m(ECA), das Dreieck ist gleichschenklig: |AE| = |EC|."],
          [["Katlamanın açıyı koruduğunu belirtir.", "States that folding preserves the angle.", "Nennt die Winkeltreue des Faltens."], ["Paralellikten iç ters açıları eşitler.", "Uses parallel lines for alternate angles.", "Nutzt die Wechselwinkel."], ["İkizkenarlık sonucunu yazar.", "Concludes isosceles.", "Folgert die Gleichschenkligkeit."]]),
      ],
    },
    // --- orta taban ve kenarortay ---
    {
      vars: { u: { min: 4, max: 12 }, w: { min: 6, max: 24 }, BC: "2 * u", S: "4 * w" },
      where: ["w <= 2 * u", "S >= 3 * u"],
      text: T("ABC üçgeninde |BC| = {BC} cm ve alan {S} cm²'dir. D, [AB] kenarının; E, [AC] kenarının; M ise [BC] kenarının orta noktasıdır. [AM] kenarortayı [DE] doğru parçasını K noktasında kesiyor.",
        "In triangle ABC, |BC| = {BC} cm and the area is {S} cm². D, E and M are the midpoints of [AB], [AC] and [BC]. The median [AM] meets [DE] at K.",
        "Im Dreieck ABC ist |BC| = {BC} cm und der Flächeninhalt {S} cm². D, E, M sind die Mitten von [AB], [AC], [BC]. Die Seitenhalbierende [AM] schneidet [DE] in K."),
      figure: (v, f) => {
        const s = f.svg(320, 204), A = [110, 24], B = [50, 146], C = [270, 146], mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], D = mid(A, B), E = mid(A, C), M = mid(B, C), K = mid(D, E);
        uc(f, s, [B, C, A]); s.add(f.line(D[0], D[1], E[0], E[1], "plot"), f.line(A[0], A[1], M[0], M[1], "dash"));
        [D, E, M, K].forEach((p) => nokta(f, s, p));
        kose(f, s, A, "A", 0, -7); kose(f, s, B, "B", -10, 12); kose(f, s, C, "C", 10, 12); kose(f, s, D, "D", -10, 2); kose(f, s, E, "E", 11, 2); kose(f, s, M, "M", 0, 16); kose(f, s, K, "K", 9, -6);
        s.add(f.dimH(B[0], C[0], 180, v.BC + " cm", true));
        return s;
      },
      parts: [
        say(2, "u", ["|DE| kaç cm'dir?", "What is |DE| in cm?", "Wie groß ist |DE| (cm)?"], ["Orta taban tabanın yarısıdır: {=u} cm.", "A midsegment is half the base: {=u} cm.", "Die Mittellinie ist halb so lang: {=u} cm."]),
        say(2, "w", ["ADE üçgeninin alanı kaç cm²'dir?", "What is the area of triangle ADE in cm²?", "Wie groß ist die Fläche von ADE (cm²)?"], ["ADE, ABC ile 1/2 oranında benzerdir: alan {S} / 4 = {w} cm².", "ADE is similar to ABC with ratio 1/2: area {S} / 4 = {w} cm².", "ADE ist zu ABC im Verhältnis 1/2 ähnlich: {S} / 4 = {w} cm²."]),
        say(2, "3 * w", ["DBCE yamuğunun alanı kaç cm²'dir?", "What is the area of trapezoid DBCE in cm²?", "Wie groß ist die Fläche des Trapezes DBCE (cm²)?"], ["{S} − {w} = {=3*w} cm².", "{S} − {w} = {=3*w} cm².", "{S} − {w} = {=3*w} cm²."]),
        say(2, "u / 2", ["|DK| kaç cm'dir? (Kesir olarak yazabilirsiniz.)", "What is |DK| in cm? (A fraction is fine.)", "Wie groß ist |DK| (cm)? (Als Bruch möglich.)"], ["DK, ABM üçgeninde orta tabandır: |BM| / 2 = {=u/2:k} cm.", "DK is a midsegment of ABM: |BM| / 2 = {=u/2:k} cm.", "DK ist Mittellinie in ABM: |BM| / 2 = {=u/2:k} cm."], { kesir: true }),
        yazi(["[AM] kenarortayının [DE] parçasını iki eş parçaya böldüğünü ispatlayınız.", "Prove that the median [AM] bisects [DE].", "Beweise, dass die Seitenhalbierende [AM] die Strecke [DE] halbiert."],
          ["DE ∥ BC olduğundan ADK üçgeni ABM üçgenine, AKE üçgeni AMC üçgenine benzerdir; benzerlik oranı |AD| / |AB| = 1/2'dir. Buradan |DK| = |BM| / 2 ve |KE| = |MC| / 2 olur. M orta nokta olduğundan |BM| = |MC|, dolayısıyla |DK| = |KE|.", "Since DE ∥ BC, triangle ADK is similar to ABM and AKE to AMC with ratio |AD| / |AB| = 1/2. So |DK| = |BM| / 2 and |KE| = |MC| / 2. As M is a midpoint, |BM| = |MC|, hence |DK| = |KE|.", "Wegen DE ∥ BC ist ADK zu ABM und AKE zu AMC ähnlich (Verhältnis 1/2). Also |DK| = |BM| / 2 und |KE| = |MC| / 2. Da |BM| = |MC|, folgt |DK| = |KE|."],
          [["DE ∥ BC olduğunu kullanır.", "Uses DE ∥ BC.", "Nutzt DE ∥ BC."], ["İki benzerlik kurar.", "Sets up both similarities.", "Stellt beide Ähnlichkeiten auf."], ["|BM| = |MC| ile sonuca ulaşır.", "Concludes with |BM| = |MC|.", "Schließt mit |BM| = |MC|."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-geometri-ispat", topic: "mat-geometri", level: 2, type: "yazili", ...GI[0], scenarios: [{}, ...GI.slice(1)] });

  // ---------- 2) Analitik: tek adım ----------
  const noktaAd = (f, s, d, x, y, ad, o) => { nokta(f, s, d.P(x, y)); s.add(et(f, d.X(x) + (o && o.sol ? -7 : 7), d.Y(y) + (o && o.alt ? 16 : -7), ad, { a: o && o.sol ? "end" : "start" })); };
  const AK = [
    // --- dik doğrunun eğimi ---
    K({ p: { min: 2, max: 7 }, q: { min: 2, max: 7 }, x0: { min: 1, max: 2 }, y0: { min: 1, max: 2 }, x: "0 - q / p", d1: "p / q", d2: "q / p", d3: "0 - p / q", d4: "0 - q" }, ["gcd(p, q) == 1", "p != q"],
      T("Şekildeki d doğrusu birim kareli düzlemde işaretli iki kafes noktasından geçmektedir. d doğrusuna dik olan bir doğrunun eğimi kaçtır?",
        "The line d in the figure passes through the two marked grid points. What is the slope of a line perpendicular to d?",
        "Die Gerade d in der Abbildung verläuft durch die zwei markierten Gitterpunkte. Welche Steigung hat eine zu d senkrechte Gerade?"),
      L3(["d doğrusu {q} birim sağa giderken {p} birim yükselir; eğimi {=p/q:k}.", "Dik doğruların eğimleri çarpımı −1 olur: eğim {x:k}."], ["d rises {p} for every {q} units to the right; its slope is {=p/q:k}.", "Perpendicular slopes multiply to −1: the slope is {x:k}."], ["d steigt um {p} je {q} Einheiten nach rechts; Steigung {=p/q:k}.", "Senkrechte Steigungen haben das Produkt −1: Steigung {x:k}."]),
      { kesir: true, figure: (v, f) => {
        const s = f.svg(320, 230), d = kafes(f, s, 0, v.x0 + v.q + 1, 0, v.y0 + v.p + 1);
        const a = [v.x0, v.y0], b = [v.x0 + v.q, v.y0 + v.p];
        s.add(f.line(d.X(v.x0 - 0.6), d.Y(v.y0 - (0.6 * v.p) / v.q), d.X(b[0] + 0.6), d.Y(b[1] + (0.6 * v.p) / v.q), "plot"));
        nokta(f, s, d.P(...a)); nokta(f, s, d.P(...b)); s.add(et(f, d.X(b[0]) - 8, d.Y(b[1]) - 6, "d", { a: "end" }));
        return s;
      } }),
    // --- orta durak ---
    K({ ax: { min: 1, max: 3 }, ay: { min: 4, max: 9 }, dx: { values: [2, 4, 6, 8] }, dy: { min: 1, max: 3 }, bx: "ax + dx", by: "ay - 2 * dy", mx: "(ax + bx) / 2", my: "(ay + by) / 2", x: "mx + my", d1: "ax + ay + bx + by", d2: "(bx - ax + ay - by) / 2", d3: "mx", d4: "my" }, [...POZ, "by >= 1"],
      T("Bir şehir planında A ve B otobüs durakları şekilde gösterilmiştir. İki durağın tam ortasına yeni bir durak yapılacaktır. Yeni durağın koordinatlarının toplamı kaçtır?",
        "The figure shows bus stops A and B on a city plan. A new stop is to be built exactly halfway between them. What is the sum of its coordinates?",
        "Die Abbildung zeigt die Haltestellen A und B auf einem Stadtplan. Genau in der Mitte wird eine neue Haltestelle gebaut. Wie groß ist die Summe ihrer Koordinaten?"),
      L3(["A({ax}, {ay}), B({bx}, {by}) okunur.", "Orta nokta ({mx}, {my}); toplam {x}."], ["Read A({ax}, {ay}), B({bx}, {by}).", "The midpoint is ({mx}, {my}); sum {x}."], ["Ablesen: A({ax}, {ay}), B({bx}, {by}).", "Mittelpunkt ({mx}, {my}); Summe {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 230), d = kafes(f, s, 0, v.bx + 2, 0, v.ay + 1);
        s.add(f.line(d.X(v.ax), d.Y(v.ay), d.X(v.bx), d.Y(v.by), "dash"));
        noktaAd(f, s, d, v.ax, v.ay, "A"); noktaAd(f, s, d, v.bx, v.by, "B");
        return s;
      } }),
    // --- iki köy arası uzaklık ---
    K({ i: { min: 1, max: 4 }, dx: "pick(i, 3, 4, 6, 8)", dy: "pick(i, 4, 3, 8, 6)", h: "pick(i, 5, 5, 10, 10)", ax: { min: 1, max: 3 }, ay: { min: 1, max: 3 }, bx: "ax + dx", by: "ay + dy", x: "100 * h", d1: "100 * (dx + dy)", d2: "100 * (dx * dx + dy * dy)", d3: "100 * max(dx, dy)", d4: "100 * min(dx, dy)" }, [...POZ],
      T("Birimi 100 m olan bir haritada K ve L köyleri şekilde işaretlenmiştir. İki köy arasındaki kuş uçuşu uzaklık kaç metredir?",
        "On a map with unit 100 m the villages K and L are marked in the figure. What is the straight-line distance between them in metres?",
        "Auf einer Karte mit Einheit 100 m sind die Dörfer K und L markiert. Wie groß ist die Luftlinie zwischen ihnen in Metern?"),
      L3(["K({ax}, {ay}), L({bx}, {by}); farklar {dx} ve {dy} birimdir.", "Uzaklık √({dx}² + {dy}²) = {h} birim, yani {x} m."], ["K({ax}, {ay}), L({bx}, {by}); differences {dx} and {dy} units.", "Distance √({dx}² + {dy}²) = {h} units = {x} m."], ["K({ax}, {ay}), L({bx}, {by}); Differenzen {dx} und {dy}.", "Abstand √({dx}² + {dy}²) = {h} Einheiten = {x} m."]),
      { unit: "m", figure: (v, f) => {
        const s = f.svg(320, 236), d = kafes(f, s, 0, v.bx + 1, 0, v.by + 1);
        s.add(f.line(d.X(v.ax), d.Y(v.ay), d.X(v.bx), d.Y(v.by), "plot"));
        noktaAd(f, s, d, v.ax, v.ay, "K", { alt: false, sol: false }); noktaAd(f, s, d, v.bx, v.by, "L", { sol: true });
        return s;
      } }),
    // --- doğrunun dışarıdaki değeri ---
    K({ m: { min: 1, max: 3 }, n: { min: 2, max: 6 }, u: { min: 2, max: 3 }, t: { min: 12, max: 20 }, yu: "n + m * u", x: "n + m * t", d1: "m * t", d2: "t + n", d3: "n * t + m", d4: "m * (t - u) + n" }, [...POZ],
      T("Şekildeki d doğrusu üzerinde iki nokta işaretlenmiştir. d doğrusu üzerinde apsisi {t} olan noktanın ordinatı kaçtır?",
        "Two points are marked on line d in the figure. What is the y-coordinate of the point of d with x-coordinate {t}?",
        "Auf der Geraden d in der Abbildung sind zwei Punkte markiert. Welche y-Koordinate hat der Punkt von d mit x = {t}?"),
      L3(["İşaretli noktalar (0, {n}) ve ({u}, {yu}); eğim {m}.", "d: y = {if:m == 1||{m}}x + {n}; x = {t} için y = {x}."], ["The marked points are (0, {n}) and ({u}, {yu}); slope {m}.", "d: y = {if:m == 1||{m}}x + {n}; at x = {t}, y = {x}."], ["Die Punkte sind (0, {n}) und ({u}, {yu}); Steigung {m}.", "d: y = {if:m == 1||{m}}x + {n}; bei x = {t} ist y = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 230), d = kafes(f, s, -1, v.u + 3, 0, v.yu + 2);
        const x1 = v.u + 1;
        s.add(f.line(d.X(-0.3), d.Y(v.n - 0.3 * v.m), d.X(x1), d.Y(Math.min(v.yu + 2, v.n + v.m * x1)), "plot"));
        nokta(f, s, d.P(0, v.n)); nokta(f, s, d.P(v.u, v.yu)); s.add(et(f, d.X(v.u) + 9, d.Y(v.yu) + 5, "d", { a: "start" }));
        return s;
      } }),
    // --- paralel doğrunun y eksenini kestiği yer ---
    K({ m: { min: 1, max: 3 }, n: { min: 1, max: 3 }, r: { min: 2, max: 4 }, e: { min: 1, max: 5 }, s: "m * r + e", x: "e", d1: "s + m * r", d2: "n", d3: "s - r", d4: "s" }, [...POZ, "e != n"],
      T("Şekilde d doğrusu ve P noktası verilmiştir. P noktasından geçen ve d doğrusuna paralel olan doğru, y eksenini ordinatı kaç olan noktada keser?",
        "The figure shows line d and point P. The line through P parallel to d meets the y-axis at which y-value?",
        "Die Abbildung zeigt die Gerade d und den Punkt P. Bei welchem y-Wert schneidet die Parallele zu d durch P die y-Achse?"),
      L3(["d doğrusu (0, {n}) ve (1, {=n+m}) noktalarından geçer; eğimi {m}.", "Paralel doğru: y − {s} = {if:m == 1||{m}}(x − {r}); x = 0 için y = {x}."], ["d passes through (0, {n}) and (1, {=n+m}); slope {m}.", "Parallel: y − {s} = {if:m == 1||{m}}(x − {r}); at x = 0, y = {x}."], ["d geht durch (0, {n}) und (1, {=n+m}); Steigung {m}.", "Parallele: y − {s} = {if:m == 1||{m}}(x − {r}); bei x = 0 ist y = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), top = Math.max(v.s, v.n + v.m) + 2, d = kafes(f, s, -1, v.r + 3, 0, top);
        const x1 = Math.min(v.r + 3, (top - v.n) / v.m);
        s.add(f.line(d.X(-0.3), d.Y(v.n - 0.3 * v.m), d.X(x1), d.Y(v.n + v.m * x1), "plot"));
        nokta(f, s, d.P(0, v.n)); nokta(f, s, d.P(1, v.n + v.m)); noktaAd(f, s, d, v.r, v.s, "P");
        const xd = v.r > x1 / 2 + 0.75 ? x1 * 0.55 : x1 * 0.85;
        s.add(et(f, d.X(xd) + 8, d.Y(v.n + v.m * xd) + 8, "d", { a: "start" }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-analitik-kolay-dort", topic: "mat-analitik", level: 1, ...AK[0], scenarios: [{}, ...AK.slice(1)] });

  // ---------- 3) Analitik: iki adım, bağlamlı ----------
  const AO = [
    // --- iki kablonun kesişimi ---
    K({ m1: { min: 1, max: 2 }, m2: { min: 1, max: 2 }, x0: { min: 5, max: 9 }, n1: { min: 1, max: 3 }, n2: "n1 + (m1 + m2) * x0", y0: "m1 * x0 + n1", x: "x0 + y0", d1: "x0", d2: "y0", d3: "n1 + n2", d4: "x0 * y0" }, [...POZ, "n2 <= 30"],
      T("Bir sahne planında iki kablo düz doğrular boyunca uzanıyor. Birinci kablo A(0, {n1}) ve B(2, {=n1+2*m1}), ikinci kablo C(0, {n2}) ve D(2, {=n2-2*m2}) noktalarından geçiyor (şekil). Kabloların kesiştiği yere bağlantı kutusu konacaktır. Kutunun koordinatlarının toplamı kaçtır?",
        "On a stage plan two cables run along straight lines. One passes through A(0, {n1}) and B(2, {=n1+2*m1}), the other through C(0, {n2}) and D(2, {=n2-2*m2}) (figure). A junction box goes where they cross. What is the sum of the box's coordinates?",
        "In einem Bühnenplan verlaufen zwei Kabel entlang von Geraden: eines durch A(0, {n1}) und B(2, {=n1+2*m1}), das andere durch C(0, {n2}) und D(2, {=n2-2*m2}) (Abbildung). Am Schnittpunkt kommt ein Verteilerkasten hin. Wie groß ist die Summe seiner Koordinaten?"),
      L3(["Doğrular y = {if:m1 == 1||{m1}}x + {n1} ve y = −{if:m2 == 1||{m2}}x + {n2}.", "Eşitlenirse {=m1+m2}x = {=n2-n1}, x = {x0} ve y = {y0}.", "Toplam {x}."], ["The lines are y = {if:m1 == 1||{m1}}x + {n1} and y = −{if:m2 == 1||{m2}}x + {n2}.", "{=m1+m2}x = {=n2-n1} gives x = {x0}, y = {y0}.", "Sum {x}."], ["Geraden: y = {if:m1 == 1||{m1}}x + {n1} und y = −{if:m2 == 1||{m2}}x + {n2}.", "{=m1+m2}x = {=n2-n1}, x = {x0}, y = {y0}.", "Summe {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 200), ym = v.n2 + 2, X = (x) => 56 + x * 62, Y = (y) => 180 - (y / ym) * 160;
        s.add(f.arrow(X(0) - 8, Y(0), 300, Y(0), "thin"), f.arrow(X(0), Y(0) + 8, X(0), 10, "thin"), f.text(298, Y(0) + 14, "x", { size: 11 }), f.text(X(0) - 8, 16, "y", { size: 11, a: "end" }));
        s.add(f.line(X(0), Y(v.n1), X(3.2), Y(v.n1 + 3.2 * v.m1), "plot"), f.line(X(0), Y(v.n2), X(3.2), Y(v.n2 - 3.2 * v.m2), "ln"));
        [["A", 0, v.n1, -8, -6], ["B", 2, v.n1 + 2 * v.m1, 0, -11], ["C", 0, v.n2, -8, 4], ["D", 2, v.n2 - 2 * v.m2, 0, -11]].forEach(([ad, x, y, dx, dy]) => { nokta(f, s, [X(x), Y(y)]); s.add(et(f, X(x) + dx, Y(y) + dy, ad, { a: dx ? "end" : "middle" })); });
        s.add(f.text(X(2), Y(0) + 14, "2", { size: 11 }));
        return s;
      } }),
    // --- köyden yola en kısa bağlantı ve maliyet ---
    K({ px: { min: 1, max: 6 }, py: { min: 1, max: 6 }, j: { min: 2, max: 7 }, c: "4 * px + 3 * py + 5 * j", fy: { values: [40, 60, 80, 120] }, x: "j * fy", d1: "5 * j * fy", d2: "round(5 * j * fy / 7)", d3: "round(5 * j * fy / 4)", d4: "j + fy" }, [...POZ, "c % 4 == 0 || c % 3 == 0", "c <= 75"],
      T("Birimi 1 km olan bir haritada P({px}, {py}) köyü ile denklemi 4x + 3y = {c} olan düz karayolu veriliyor (şekil). Köyden karayoluna en kısa düz bağlantı yolu yapılacaktır. Yolun kilometresi {fy} bin TL ise maliyet kaç bin TL olur?",
        "On a map with unit 1 km there are a village P({px}, {py}) and a straight highway 4x + 3y = {c} (figure). The shortest straight link road from the village to the highway is built at {fy} thousand TL per km. What does it cost in thousand TL?",
        "Auf einer Karte (Einheit 1 km) liegen das Dorf P({px}, {py}) und die gerade Landstraße 4x + 3y = {c} (Abbildung). Die kürzeste gerade Verbindung wird für {fy} Tausend TL je km gebaut. Wie hoch sind die Kosten in Tausend TL?"),
      L3(["En kısa yol P'den doğruya dik uzaklıktır: |4 · {px} + 3 · {py} − {c}| / 5.", "= {=5*j} / 5 = {j} km.", "Maliyet {j} · {fy} = {x} bin TL."], ["The shortest link is the perpendicular distance |4 · {px} + 3 · {py} − {c}| / 5.", "= {=5*j} / 5 = {j} km.", "Cost {j} · {fy} = {x} thousand TL."], ["Kürzeste Verbindung: Abstand |4 · {px} + 3 · {py} − {c}| / 5.", "= {=5*j} / 5 = {j} km.", "Kosten {j} · {fy} = {x} Tausend TL."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), xm = Math.ceil(v.c / 4) + 1, ym = Math.ceil(v.c / 3) + 1, k = Math.min(250 / xm, 190 / ym), X = (x) => 40 + x * k, Y = (y) => 210 - y * k;
        s.add(f.arrow(X(0) - 8, Y(0), X(xm) + 12, Y(0), "thin"), f.arrow(X(0), Y(0) + 8, X(0), Y(ym) - 6, "thin"), f.text(X(xm) + 14, Y(0) - 7, "x", { size: 11 }), f.text(X(0) - 8, Y(ym) - 2, "y", { size: 11, a: "end" }));
        s.add(f.line(X(0), Y(v.c / 3), X(v.c / 4), Y(0), "plot"));
        nokta(f, s, [X(v.px), Y(v.py)]); s.add(et(f, X(v.px) + 6, Y(v.py) - 8, "P(" + v.px + ", " + v.py + ")", { a: "start" }), et(f, X(v.c / 8) + 8, Y(v.c / 6) - 4, "4x + 3y = " + v.c, { a: "start" }));
        return s;
      } }),
    // --- iki rampa ve zemin ---
    K({ m: { min: 1, max: 3 }, n: { min: 1, max: 3 }, k: { min: 1, max: 6 }, W: "(m + n) * k", h: "m * n * k", x: "W * h / 2", d1: "W * h", d2: "W * n * W / 2", d3: "W * m * W / 2", d4: "W * h / 4" }, [...POZ, "m != n", "W >= 4"],
      T("Bir kaykay pistinin yandan görünüşünde zemin x ekseni, iki rampa ise y = {if:m == 1||{m}}x ve y = −{if:n == 1||{n}}x + {=n*W} doğrularıdır (birim metre, şekil). İki rampa ile zemin arasında kalan üçgen bölgenin alanı kaç m²'dir?",
        "In the side view of a skate ramp the ground is the x-axis and the two ramps are the lines y = {if:m == 1||{m}}x and y = −{if:n == 1||{n}}x + {=n*W} (metres, figure). What is the area of the triangle between the ramps and the ground in m²?",
        "In der Seitenansicht einer Skateanlage ist der Boden die x-Achse, die zwei Rampen sind die Geraden y = {if:m == 1||{m}}x und y = −{if:n == 1||{n}}x + {=n*W} (Meter, Abbildung). Welchen Flächeninhalt (m²) hat das Dreieck zwischen Rampen und Boden?"),
      L3(["Doğrular {if:m == 1||{m}}x = −{if:n == 1||{n}}x + {=n*W} iken kesişir: x = {=n*k}, y = {h}.", "Taban, ikinci rampanın x eksenini kestiği {W} m'dir.", "Alan {W} · {h} / 2 = {x} m²."], ["The lines meet when {if:m == 1||{m}}x = −{if:n == 1||{n}}x + {=n*W}: x = {=n*k}, y = {h}.", "The base ends where the second ramp meets the x-axis: {W} m.", "Area {W} · {h} / 2 = {x} m²."], ["Schnitt bei {if:m == 1||{m}}x = −{if:n == 1||{n}}x + {=n*W}: x = {=n*k}, y = {h}.", "Grundseite bis zum Schnitt der zweiten Rampe mit der x-Achse: {W} m.", "Fläche {W} · {h} / 2 = {x} m²."]),
      { unit: "m²", figure: (v, f) => {
        const s = f.svg(320, 180), kk = Math.min(240 / v.W, 120 / v.h), X = (x) => 40 + x * kk, Y = (y) => 144 - y * kk, ax = v.n * v.k;
        s.add(f.poly([[X(0), Y(0)], [X(ax), Y(v.h)], [X(v.W), Y(0)]], "liq"), f.arrow(16, Y(0), 306, Y(0), "thin"), f.arrow(X(0), Y(0) + 8, X(0), 8, "thin"), f.text(304, Y(0) + 14, "x", { size: 11 }), f.text(X(0) - 8, 16, "y", { size: 11, a: "end" }));
        s.add(f.line(X(0), Y(0), X(ax), Y(v.h), "plot"), f.line(X(ax), Y(v.h), X(v.W), Y(0), "ln"));
        s.add(et(f, X(ax / 2) - 8, Y(v.h / 2) - 6, "y = " + (v.m === 1 ? "" : v.m) + "x", { a: "end" }), et(f, X((ax + v.W) / 2) + 8, Y(v.h / 2) - 6, "y = −" + (v.n === 1 ? "" : v.n) + "x + " + v.n * v.W, { a: "start" }), et(f, X(0), Y(0) + 16, "O"));
        return s;
      } }),
    // --- ayna doğrusuna göre yansıma ---
    K({ ax: { min: 3, max: 12 }, ay: { min: 5, max: 14 }, t: { min: 1, max: 3 }, c: "ax + 2 * ay - 5 * t", x: "ax + ay - 6 * t", d1: "ax + ay - 3 * t", d2: "ax + ay - 4 * t", d3: "ax + ay - 2 * t", d4: "ax + ay + 6 * t" }, [...POZ, "c >= 4", "ax > 2 * t", "ay > 4 * t"],
      T("Bir bilgisayar oyununda x + 2y = {c} doğrusu ayna görevi görüyor. A({ax}, {ay}) noktasındaki karakterin bu aynadaki görüntüsü A′ noktasıdır (şekilde ayna ve A gösterilmiştir). A′ noktasının koordinatları toplamı kaçtır?",
        "In a computer game the line x + 2y = {c} acts as a mirror. A′ is the mirror image of the character at A({ax}, {ay}) (the figure shows the mirror and A). What is the sum of the coordinates of A′?",
        "In einem Computerspiel wirkt die Gerade x + 2y = {c} als Spiegel. A′ ist das Spiegelbild der Figur im Punkt A({ax}, {ay}) (Abbildung zeigt Spiegel und A). Wie groß ist die Koordinatensumme von A′?"),
      L3(["AA′ aynaya diktir, eğimi 2'dir: A′ = ({ax} − s, {ay} − 2s).", "AA′ orta noktası aynadadır: ({ax} − s/2) + 2({ay} − s) = {c}, s = {=2*t}.", "A′({=ax-2*t}, {=ay-4*t}); toplam {x}."], ["AA′ is perpendicular to the mirror, slope 2: A′ = ({ax} − s, {ay} − 2s).", "The midpoint lies on the mirror: ({ax} − s/2) + 2({ay} − s) = {c}, s = {=2*t}.", "A′({=ax-2*t}, {=ay-4*t}); sum {x}."], ["AA′ steht senkrecht auf dem Spiegel (Steigung 2): A′ = ({ax} − s, {ay} − 2s).", "Die Mitte liegt auf dem Spiegel: ({ax} − s/2) + 2({ay} − s) = {c}, s = {=2*t}.", "A′({=ax-2*t}, {=ay-4*t}); Summe {x}."]),
      { figure: (v, f) => {
        const xm = Math.max(v.c, v.ax) + 1, ym = Math.max(v.c / 2, v.ay) + 1, k = Math.min(250 / xm, 180 / ym), s = f.svg(320, 222), X = (x) => 40 + x * k, Y = (y) => 200 - y * k;
        s.add(f.arrow(X(0) - 8, Y(0), X(xm) + 12, Y(0), "thin"), f.arrow(X(0), Y(0) + 8, X(0), Y(ym) - 8, "thin"), f.text(X(xm) + 14, Y(0) - 7, "x", { size: 11 }), f.text(X(0) - 8, Y(ym) - 3, "y", { size: 11, a: "end" }));
        s.add(f.line(X(0), Y(v.c / 2), X(v.c), Y(0), "plot"));
        nokta(f, s, [X(v.ax), Y(v.ay)]); s.add(et(f, X(v.ax) + 7, Y(v.ay) - 4, "A(" + v.ax + ", " + v.ay + ")", { a: "start" }), et(f, X(v.c * 0.7), Y(v.c * 0.15) - 8, "x + 2y = " + v.c, { a: "start" }));
        return s;
      } }),
    // --- bölen nokta ve okul ---
    K({ i: { min: 1, max: 4 }, m: "pick(i, 1, 2, 1, 3)", n: "pick(i, 2, 1, 3, 1)", dx: { min: 2, max: 4 }, dy: { min: 1, max: 3 }, ax: { min: 2, max: 6 }, ay: { min: 2, max: 4 }, k: { min: 1, max: 2 }, px: "ax + m * dx", py: "ay + m * dy", bx: "ax + (m + n) * dx", by: "ay + (m + n) * dy", cx: "px - 3 * k", cy: "py + 4 * k", x: "5 * k", d1: "round(sqrt((ax + bx) * (ax + bx) / 4 - (ax + bx) * cx + cx * cx + (ay + by) * (ay + by) / 4 - (ay + by) * cy + cy * cy))", d2: "round(sqrt((ax + n * dx - cx) * (ax + n * dx - cx) + (ay + n * dy - cy) * (ay + n * dy - cy)))", d3: "7 * k", d4: "round(sqrt((ax - cx) * (ax - cx) + (ay - cy) * (ay - cy)))" }, [...POZ, "cx >= 0"],
      T("Birimi 100 m olan bir planda A({ax}, {ay}) ve B({bx}, {by}) noktaları arasındaki düz yol üzerinde, |AP| : |PB| = {m} : {n} olacak biçimde bir P kavşağı vardır. Okul C({cx}, {cy}) noktasındadır (şekil). P kavşağının okula uzaklığı kaç birimdir?",
        "On a plan with unit 100 m, a junction P lies on the straight road from A({ax}, {ay}) to B({bx}, {by}) with |AP| : |PB| = {m} : {n}. The school is at C({cx}, {cy}) (figure). How many units is P from the school?",
        "Auf einem Plan (Einheit 100 m) liegt auf der geraden Straße von A({ax}, {ay}) nach B({bx}, {by}) eine Kreuzung P mit |AP| : |PB| = {m} : {n}. Die Schule steht bei C({cx}, {cy}) (Abbildung). Wie viele Einheiten ist P von der Schule entfernt?"),
      L3(["AP, [AB]'nin {m}/{=m+n} kadarıdır: P({px}, {py}).", "|PC| = √({=3*k}² + {=4*k}²) = {x} birim."], ["AP is {m}/{=m+n} of [AB]: P({px}, {py}).", "|PC| = √({=3*k}² + {=4*k}²) = {x} units."], ["AP ist {m}/{=m+n} von [AB]: P({px}, {py}).", "|PC| = √({=3*k}² + {=4*k}²) = {x} Einheiten."]),
      { figure: (v, f) => {
        const s = f.svg(320, 232), d = kafes(f, s, 0, Math.max(v.bx, v.cx) + 2, 0, Math.max(v.by, v.cy) + 1);
        s.add(f.line(d.X(v.ax), d.Y(v.ay), d.X(v.bx), d.Y(v.by), "plot"));
        noktaAd(f, s, d, v.ax, v.ay, "A", { alt: true }); noktaAd(f, s, d, v.bx, v.by, "B", { alt: true }); noktaAd(f, s, d, v.cx, v.cy, "C");
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-analitik-orta-dort", topic: "mat-analitik", level: 2, ...AO[0], scenarios: [{}, ...AO.slice(1)] });
})();
