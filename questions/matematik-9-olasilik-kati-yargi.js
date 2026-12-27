// MATEMATİK · 9. sınıf (#306): olasılık ve katı cisim yargıları, iki adımlı hacim problemleri. Her kalıpta 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-olasilik-kati-yargi.js sonuçları tek tek sayarak, küpleri birer birer inceleyerek ve
// hacimleri dilimleyerek bağımsız hesaplar.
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
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const tablo = (f, widths, rows, h) => { const s = f.svg(320, rows.length * (h || 30) + 18); s.add(f.table(160 - widths.reduce((a, b) => a + b, 0) / 2, 8, widths, h || 30, rows)); return s; };
  const elips = (f, cx, cy, rx, ry, cls) => f.path(`M${cx - rx},${cy} a${rx},${ry} 0 1 0 ${2 * rx},0 a${rx},${ry} 0 1 0 ${-2 * rx},0`, cls);
  // dik silindir: alt merkez (cx, yb), yarıçap r, yükseklik h (piksel)
  const silindir = (f, s, cx, yb, r, h, sivi) => {
    const ry = r * 0.25;
    if (sivi) s.add(f.rect(cx - r, yb - sivi, 2 * r, sivi, "liq"), elips(f, cx, yb, r, ry, "liq"), elips(f, cx, yb - sivi, r, ry, "liq2"));
    s.add(elips(f, cx, yb - h, r, ry, "ln"), f.line(cx - r, yb, cx - r, yb - h, "ln"), f.line(cx + r, yb, cx + r, yb - h, "ln"), f.path(`M${cx - r},${yb} a${r},${ry} 0 0 0 ${2 * r},0`, "ln"), f.path(`M${cx - r},${yb} a${r},${ry} 0 0 1 ${2 * r},0`, "dash"));
  };
  // eğik izdüşümlü dikdörtgenler prizması: ön yüzün sol alt köşesi (x, y), en w, boy h, derinlik d (piksel)
  const prizma = (f, s, x, y, w, h, d, cls) => {
    const e = 0.55 * d, u = 0.4 * d;
    s.add(f.poly([[x, y], [x + w, y], [x + w, y - h], [x, y - h]], cls || "obj"), f.poly([[x, y - h], [x + e, y - h - u], [x + w + e, y - h - u], [x + w, y - h]], cls || "obj"), f.poly([[x + w, y], [x + w + e, y - u], [x + w + e, y - h - u], [x + w, y - h]], cls || "obj"));
  };

  // ---------- 7) Olasılık: yargılar ----------
  const OY = [
    {
      vars: { ...FL, f1: { min: 6, max: 14 }, f2: { min: 6, max: 14 }, f3: { min: 6, max: 14 }, f4: { min: 6, max: 14 }, f5: { min: 6, max: 14 }, f6: "60 - f1 - f2 - f3 - f4 - f5", E: "f2 + f4 + f6", Q: "if(s1 == 1, f6, f6 + 2)", R: "if(s3 == 1, 10, f1)" },
      where: ["f6 >= 6", "f6 <= 14", "E != 30", "f1 != 10"],
      text: yg("Hilesiz bir zar 60 kez atılmış, gelen sayıların kaçar kez görüldüğü tabloya yazılmıştır.", "A fair die was rolled 60 times; the table records how often each number appeared.", "Ein fairer Würfel wurde 60-mal geworfen; die Tabelle zeigt, wie oft jede Zahl erschien."),
      statements: Y3(T("Bu deneyde 6 gelmesinin deneysel olasılığı {=Q/60:k} olur.", "The experimental probability of a 6 in this experiment is {=Q/60:k}.", "Die experimentelle Wahrscheinlichkeit für eine 6 ist {=Q/60:k}."), "s1 == 1",
        T("Çift sayı gelmesinin deneysel olasılığı teorik olasılığından {if:s2 == 1|büyüktür|küçüktür}.", "The experimental probability of an even number is {if:s2 == 1|greater|smaller} than the theoretical one.", "Die experimentelle Wahrscheinlichkeit einer geraden Zahl ist {if:s2 == 1|größer|kleiner} als die theoretische."), "(s2 == 1 and E > 30) or (s2 == 0 and E < 30)",
        T("1 gelmesinin teorik olasılığı {=R/60:k} olur.", "The theoretical probability of a 1 is {=R/60:k}.", "Die theoretische Wahrscheinlichkeit für eine 1 ist {=R/60:k}."), "s3 == 1"),
      steps: T(["6 gelme sayısı {f6}; deneysel olasılık {=f6/60:k}.", "Çift sayılar {f2} + {f4} + {f6} = {E} kez geldi; teorik olasılık {=1/2:k}, yani 60 atışta beklenen 30'dur.", "Teorik olasılık deneye bağlı değildir: 1 için {=1/6:k}."],
        ["6 appeared {f6} times; experimental probability {=f6/60:k}.", "Even numbers appeared {f2} + {f4} + {f6} = {E} times; theory gives {=1/2:k}, i.e. 30 of 60.", "The theoretical probability does not depend on the experiment: {=1/6:k} for a 1."],
        ["Die 6 erschien {f6}-mal; experimentell {=f6/60:k}.", "Gerade Zahlen: {f2} + {f4} + {f6} = {E}-mal; theoretisch {=1/2:k}, also 30 von 60.", "Die theoretische Wahrscheinlichkeit hängt nicht vom Versuch ab: für die 1 {=1/6:k}."]),
    },
    {
      vars: { ...FL, r: { min: 2, max: 5 }, b: { min: 2, max: 5 }, y: { min: 2, max: 5 }, n: "r + b + y", Q: "if(s1 == 1, r, r + 1)", R: "if(s2 == 1, n - b, b)" }, where: ["r != y", "2 * b != n"],
      text: yg("Şekildeki çark eş dilimlere ayrılmıştır; her dilime K (kırmızı), M (mavi) ya da S (sarı) yazılıdır. Çark bir kez çevriliyor.", "The spinner is divided into equal slices marked R (red), B (blue) or Y (yellow). It is spun once.", "Das Glücksrad ist in gleiche Felder mit R (rot), B (blau) oder G (gelb) geteilt. Es wird einmal gedreht."),
      statements: Y3(T("Kırmızı gelme olasılığı {=Q/n:k} olur.", "The probability of red is {=Q/n:k}.", "Die Wahrscheinlichkeit für Rot ist {=Q/n:k}."), "s1 == 1",
        T("Mavi gelmeme olasılığı {=R/n:k} olur.", "The probability of not getting blue is {=R/n:k}.", "Die Wahrscheinlichkeit, nicht Blau zu erhalten, ist {=R/n:k}."), "s2 == 1",
        T("Sarı gelme olasılığı kırmızı gelme olasılığından {if:s3 == 1|büyüktür|küçüktür}.", "Yellow is {if:s3 == 1|more|less} likely than red.", "Gelb ist {if:s3 == 1|wahrscheinlicher|unwahrscheinlicher} als Rot."), "(s3 == 1 and y > r) or (s3 == 0 and y < r)"),
      steps: T(["Dilim sayısı {n}; kırmızı {r}, olasılık {=r/n:k}.", "Mavi gelmeme tümleyen olaydır: 1 − {=b/n:k} = {=(n-b)/n:k}.", "Sarı {y}, kırmızı {r} dilim."],
        ["{n} slices; red {r}, probability {=r/n:k}.", "Not blue is the complement: 1 − {=b/n:k} = {=(n-b)/n:k}.", "Yellow has {y} slices, red {r}."],
        ["{n} Felder; Rot {r}, Wahrscheinlichkeit {=r/n:k}.", "Nicht Blau ist das Gegenereignis: 1 − {=b/n:k} = {=(n-b)/n:k}.", "Gelb hat {y} Felder, Rot {r}."]),
    },
    {
      vars: { ...FL, n: { min: 4, max: 6 }, t: { min: 4, max: 9 }, le: "if(t <= n + 1, t * (t - 1) / 2, n * n - (2 * n - t) * (2 * n - t + 1) / 2)", c: "if(t <= n + 1, t - 1, 2 * n + 1 - t)", Q: "if(s1 == 1, c, c + 1)", M: "if(s2 == 1, n + 1, n + 2)" }, where: ["2 * le != n * n"],
      text: yg("Yüzleri 1'den {n} sayısına kadar numaralanmış iki zar birlikte atılıyor. Tablo, üste gelen sayıların toplamlarını gösteriyor.", "Two dice with faces numbered 1 to {n} are rolled together. The table shows the sums.", "Zwei Würfel mit den Zahlen 1 bis {n} werden gleichzeitig geworfen. Die Tabelle zeigt die Summen."),
      statements: Y3(T("Toplamın {t} olma olasılığı {=Q/(n*n):k} olur.", "The probability of the sum {t} is {=Q/(n*n):k}.", "Die Wahrscheinlichkeit der Summe {t} ist {=Q/(n*n):k}."), "s1 == 1",
        T("En büyük olasılıklı toplam {M} sayısıdır.", "The most likely sum is {M}.", "Die wahrscheinlichste Summe ist {M}."), "s2 == 1",
        T("Toplamın en çok {t} olma olasılığı, {t} sayısından büyük olma olasılığından {if:s3 == 1|büyüktür|küçüktür}.", "Getting a sum of at most {t} is {if:s3 == 1|more|less} likely than a sum greater than {t}.", "Eine Summe höchstens {t} ist {if:s3 == 1|wahrscheinlicher|unwahrscheinlicher} als eine Summe über {t}."), "(s3 == 1 and 2 * le > n * n) or (s3 == 0 and 2 * le < n * n)"),
      steps: T(["Toplam {=n*n} eş olasılıklı çift vardır; toplamı {t} olan {c} çift.", "En çok yinelenen toplam {=n+1} sayısıdır.", "En çok {t} olan {le} çift, {t} sayısından büyük olan {=n*n-le} çift."],
        ["There are {=n*n} equally likely pairs; {c} have sum {t}.", "The most frequent sum is {=n+1}.", "{le} pairs have sum at most {t}, {=n*n-le} have a larger sum."],
        ["Es gibt {=n*n} gleich wahrscheinliche Paare; {c} haben die Summe {t}.", "Am häufigsten ist die Summe {=n+1}.", "{le} Paare haben höchstens {t}, {=n*n-le} mehr."]),
    },
    {
      vars: { ...FL, k1: { min: 2, max: 7 }, m1: { min: 2, max: 7 }, k2: { min: 2, max: 7 }, m2: { min: 2, max: 7 }, T1: "k1 + m1", T2: "k2 + m2", Q: "if(s2 == 1, k1 + k2, k1 + k2 + 1)" }, where: ["k1 * T2 != k2 * T1", "(k1 + 1) * T2 != k2 * (T1 + 1)"],
      text: yg("Şekilde iki torbadaki kırmızı (K) ve mavi (M) bilyeler gösterilmiştir. Bilyeler renkleri dışında özdeştir.", "The figure shows the red (R) and blue (B) marbles in two bags. They differ only in colour.", "Die Abbildung zeigt die roten (R) und blauen (B) Murmeln in zwei Beuteln, die sich nur in der Farbe unterscheiden."),
      statements: Y3(T("1. torbadan kırmızı bilye çekme olasılığı 2. torbadakinden {if:s1 == 1|büyüktür|küçüktür}.", "Drawing red from bag 1 is {if:s1 == 1|more|less} likely than from bag 2.", "Rot aus Beutel 1 ist {if:s1 == 1|wahrscheinlicher|unwahrscheinlicher} als aus Beutel 2."), "(s1 == 1 and k1 * T2 > k2 * T1) or (s1 == 0 and k1 * T2 < k2 * T1)",
        T("Bütün bilyeler tek torbada toplanırsa kırmızı çekme olasılığı {=Q/(T1+T2):k} olur.", "If all marbles are put into one bag, the probability of red is {=Q/(T1+T2):k}.", "Legt man alle Murmeln in einen Beutel, ist die Wahrscheinlichkeit für Rot {=Q/(T1+T2):k}."), "s2 == 1",
        T("1. torbaya bir kırmızı bilye daha atılırsa kırmızı çekme olasılığı 2. torbadakinden {if:s3 == 1|büyük|küçük} olur.", "If one more red marble is put into bag 1, red becomes {if:s3 == 1|more|less} likely there than in bag 2.", "Kommt eine rote Murmel in Beutel 1, ist Rot dort {if:s3 == 1|wahrscheinlicher|unwahrscheinlicher} als in Beutel 2."), "(s3 == 1 and (k1 + 1) * T2 > k2 * (T1 + 1)) or (s3 == 0 and (k1 + 1) * T2 < k2 * (T1 + 1))"),
      steps: T(["1. torba {=k1/T1:k}, 2. torba {=k2/T2:k}.", "Birleşik torbada {=k1+k2} kırmızı, {=T1+T2} bilye: {=(k1+k2)/(T1+T2):k}.", "Ek bilyeden sonra 1. torba {=(k1+1)/(T1+1):k}; {=k2/T2:k} ile karşılaştırılır."],
        ["Bag 1: {=k1/T1:k}, bag 2: {=k2/T2:k}.", "Combined: {=k1+k2} red of {=T1+T2}: {=(k1+k2)/(T1+T2):k}.", "With the extra marble bag 1 gives {=(k1+1)/(T1+1):k}; compare with {=k2/T2:k}."],
        ["Beutel 1: {=k1/T1:k}, Beutel 2: {=k2/T2:k}.", "Zusammen {=k1+k2} rote von {=T1+T2}: {=(k1+k2)/(T1+T2):k}.", "Mit der Zusatzmurmel: {=(k1+1)/(T1+1):k}; Vergleich mit {=k2/T2:k}."]),
    },
    {
      vars: { ...FL, a: { min: 3, max: 9 }, b: { min: 6, max: 14 }, c: { min: 3, max: 9 }, d: { min: 6, max: 14 }, N: "a + b + c + d", Q: "if(s1 == 1, b + d, a + c)", R: "if(s2 == 1, N - d, N - b)" }, where: ["a + c != b + d", "b != d", "a + b != c + d"],
      text: yg("Tablo, bir sınıftaki öğrencilerin cinsiyete ve gözlük kullanımına göre dağılımını gösteriyor. Sınıftan rastgele bir öğrenci seçiliyor.", "The table shows the students of a class by gender and glasses. One student is chosen at random.", "Die Tabelle zeigt die Schüler einer Klasse nach Geschlecht und Brille. Ein Schüler wird zufällig gewählt."),
      statements: Y3(T("Seçilen öğrencinin gözlüksüz olma olasılığı {=Q/N:k} olur.", "The probability that the student does not wear glasses is {=Q/N:k}.", "Die Wahrscheinlichkeit, dass der Schüler keine Brille trägt, ist {=Q/N:k}."), "s1 == 1",
        T("Seçilen öğrencinin kız ya da gözlüklü olma olasılığı {=R/N:k} olur.", "The probability that the student is a girl or wears glasses is {=R/N:k}.", "Die Wahrscheinlichkeit, dass der Schüler ein Mädchen ist oder eine Brille trägt, ist {=R/N:k}."), "s2 == 1",
        T("Seçilen öğrencinin kız olma olasılığı erkek olma olasılığından {if:s3 == 1|büyüktür|küçüktür}.", "Choosing a girl is {if:s3 == 1|more|less} likely than choosing a boy.", "Ein Mädchen ist {if:s3 == 1|wahrscheinlicher|unwahrscheinlicher} als ein Junge."), "(s3 == 1 and a + b > c + d) or (s3 == 0 and a + b < c + d)"),
      steps: T(["Toplam {N} öğrenci; gözlüksüz {=b+d}.", "\"Kız ya da gözlüklü\" olayının tümleyeni gözlüksüz erkektir ({d} kişi): {=N-d}/{N}.", "Kız {=a+b}, erkek {=c+d} kişi."],
        ["{N} students; {=b+d} without glasses.", "The complement of \"girl or glasses\" is a boy without glasses ({d}): {=N-d}/{N}.", "{=a+b} girls, {=c+d} boys."],
        ["{N} Schüler; {=b+d} ohne Brille.", "Das Gegenereignis zu „Mädchen oder Brille“ ist ein Junge ohne Brille ({d}): {=N-d}/{N}.", "{=a+b} Mädchen, {=c+d} Jungen."]),
    },
  ];
  add({ id: "mat-9-olasilik-yargi", topic: "mat-olasilik", level: 2, type: "statements", ...OY[0], scenarios: [{}, ...OY.slice(1)] }, [
    (v, f) => tablo(f, [78, 36, 36, 36, 36, 36, 36], [[L(f, "sayı", "number", "Zahl"), "1", "2", "3", "4", "5", "6"], [L(f, "kaç kez", "times", "Anzahl"), ...[v.f1, v.f2, v.f3, v.f4, v.f5, v.f6].map((t) => f.n(t))]]),
    (v, f) => { const s = f.svg(320, 196), cx = 160, cy = 100, r = 86, n = v.n;
      const sira = [], kalan = [[v.r, L(f, "K", "R", "R")], [v.b, L(f, "M", "B", "B")], [v.y, L(f, "S", "Y", "G")]].map((x) => [...x]);
      while (sira.length < n) for (const k of kalan) if (k[0] > 0) { sira.push(k[1]); k[0]--; }
      s.add(f.circle(cx, cy, r, "obj"));
      sira.forEach((h, i) => { const t = (2 * Math.PI * i) / n - Math.PI / 2, m = t + Math.PI / n; s.add(f.line(cx, cy, cx + r * Math.cos(t), cy + r * Math.sin(t), "ln"), f.text(cx + 0.72 * r * Math.cos(m), cy + 0.72 * r * Math.sin(m), h, { size: 13, cls: "b" })); });
      s.add(f.circle(cx, cy, 4, "dot"), f.arrow(cx, 4, cx, 24, "ln", 9));
      return s; },
    (v, f) => { const ids = Array.from({ length: v.n }, (_, i) => i + 1);
      return tablo(f, [40, ...ids.map(() => 34)], [["+", ...ids.map((i) => f.n(i))], ...ids.map((i) => [f.n(i), ...ids.map((j) => f.n(i + j))])], 24); },
    (v, f) => { const s = f.svg(320, 132);
      [[14, v.k1, v.m1, 1], [176, v.k2, v.m2, 2]].forEach(([x, k, m, no]) => {
        s.add(f.rect(x, 6, 130, 104, "ln", 12), f.text(x + 65, 122, L(f, no + ". torba", "Bag " + no, "Beutel " + no), { size: 12, cls: "b" }));
        [...Array(k).fill(L(f, "K", "R", "R")), ...Array(m).fill(L(f, "M", "B", "B"))].forEach((h, i) => { const cx = x + 20 + (i % 4) * 30, cy = 22 + Math.floor(i / 4) * 24; s.add(f.circle(cx, cy, 11, i < k ? "liq2" : "liq"), f.circle(cx, cy, 11, "ln"), f.text(cx, cy, h, { size: 11, cls: "b" })); });
      });
      return s; },
    (v, f) => tablo(f, [80, 80, 80], [["", L(f, "gözlüklü", "glasses", "Brille"), L(f, "gözlüksüz", "no glasses", "ohne Brille")], [L(f, "kız", "girl", "Mädchen"), f.n(v.a), f.n(v.b)], [L(f, "erkek", "boy", "Junge"), f.n(v.c), f.n(v.d)]]),
  ]);
  // ---------- 8) Katı cisimler: yargılar ----------
  // açınım kareleri: 0 üst, 1 sol, 2 ön, 3 sağ, 4 alt, 5 arka; karşılıklar (0,4), (1,3), (2,5)
  const PERM = [[1, 2, 3, 5, 6, 4], [2, 1, 3, 6, 5, 4], [3, 1, 2, 6, 4, 5], [1, 4, 2, 3, 6, 5], [1, 2, 3, 4, 5, 6], [2, 3, 6, 4, 1, 5], [5, 3, 1, 4, 6, 2], [6, 2, 4, 5, 3, 1]];
  const lab = (i) => `pick(j, ${PERM.map((p) => p[i]).join(", ")})`;
  const sec = (ad, list) => `pick(${ad}, ${list.join(", ")})`;
  const KY = [
    {
      vars: { ...FL, j: { min: 1, max: 8 }, i: { min: 1, max: 3 }, l0: lab(0), l1: lab(1), l2: lab(2), l3: lab(3), l4: lab(4), l5: lab(5), A: sec("i", ["l0", "l1", "l2"]), Ak: sec("i", ["l4", "l3", "l5"]), Ay: sec("i", ["l2", "l0", "l1"]), B: "if(s1 == 1, Ak, Ay)",
        C: sec("i", ["l1", "l2", "l0"]), D: "if(s3 == 1, C, Ak)", top7: "(l0 + l4 == 7) and (l1 + l3 == 7) and (l2 + l5 == 7)" }, where: [],
      text: yg("Şekildeki açınım katlanarak bir küp yapılıyor.", "The net shown is folded into a cube.", "Das abgebildete Netz wird zu einem Würfel gefaltet."),
      statements: Y3(T("{A} yazan yüzün karşısındaki yüzde {B} yazar.", "The face opposite the face marked {A} is marked {B}.", "Gegenüber der Fläche mit {A} liegt die Fläche mit {B}."), "s1 == 1",
        T("Karşılıklı her yüz çiftindeki sayıların toplamı {if:s2 == 1|7'dir|7 değildir}.", "{if:s2 == 1|Every pair of opposite faces sums to 7|Not every pair of opposite faces sums to 7}.", "{if:s2 == 1|Jedes Paar gegenüberliegender Flächen hat die Summe 7|Nicht jedes Paar gegenüberliegender Flächen hat die Summe 7}."), "(s2 == 1 and top7) or (s2 == 0 and not top7)",
        T("{A} ve {D} yazan yüzler ortak bir ayrıta sahiptir.", "The faces marked {A} and {D} share an edge.", "Die Flächen mit {A} und {D} haben eine gemeinsame Kante."), "s3 == 1"),
      steps: T(["Açınımda arada bir kare kalan karelerin yüzleri küpte karşılıklı olur.", "Karşılıklı çiftler: {l0} ile {l4}, {l1} ile {l3}, {l2} ile {l5}.", "Karşılıklı olmayan her iki yüzün ortak ayrıtı vardır."],
        ["In a net, squares with one square between them end up opposite.", "Opposite pairs: {l0} and {l4}, {l1} and {l3}, {l2} and {l5}.", "Any two faces that are not opposite share an edge."],
        ["Im Netz liegen Quadrate mit einem dazwischen später gegenüber.", "Gegenüber: {l0} und {l4}, {l1} und {l3}, {l2} und {l5}.", "Zwei nicht gegenüberliegende Flächen haben eine gemeinsame Kante."]),
    },
    {
      vars: { ...FL, r: { min: 2, max: 9 }, h: { min: 3, max: 12 }, m: "if(s2 == 1, 3, 2)", K: "if(s1 == 1, 3, 2)" }, where: [],
      text: yg("Taban yarıçapları {r} cm, yükseklikleri {h} cm olan bir silindir ile bir koni şekildeki gibidir.", "A cylinder and a cone both have base radius {r} cm and height {h} cm, as shown.", "Ein Zylinder und ein Kegel haben beide den Grundkreisradius {r} cm und die Höhe {h} cm."),
      statements: Y3(T("Silindirin hacmi koninin hacminin {K} katıdır.", "The volume of the cylinder is {K} times that of the cone.", "Das Zylindervolumen ist das {K}-Fache des Kegelvolumens."), "s1 == 1",
        T("Koninin yüksekliği {m} katına çıkarılırsa hacmi silindirin hacmine eşit olur.", "If the cone's height is multiplied by {m}, its volume equals that of the cylinder.", "Wird die Kegelhöhe mit {m} multipliziert, ist sein Volumen gleich dem des Zylinders."), "s2 == 1",
        T("Silindirin yarıçapı 2 katına çıkarılıp yüksekliği yarıya indirilirse hacmi {if:s3 == 1|2 katına çıkar|değişmez}.", "If the cylinder's radius is doubled and its height halved, its volume {if:s3 == 1|doubles|stays the same}.", "Verdoppelt man den Zylinderradius und halbiert die Höhe, {if:s3 == 1|verdoppelt sich das Volumen|bleibt das Volumen gleich}."), "s3 == 1"),
      steps: T(["Koninin hacmi aynı taban ve yükseklikli silindirin üçte biridir.", "Koninin yüksekliği 3 katına çıkınca hacimler eşitlenir.", "Yarıçap 2 katı: hacim 4 katı; yükseklik yarı: toplamda 2 katı."],
        ["A cone holds a third of the cylinder with the same base and height.", "Tripling the cone's height makes the volumes equal.", "Doubling the radius gives 4 times the volume; halving the height leaves 2 times."],
        ["Ein Kegel fasst ein Drittel des Zylinders mit gleicher Grundfläche und Höhe.", "Verdreifacht man die Kegelhöhe, sind die Volumen gleich.", "Doppelter Radius: 4-faches Volumen; halbe Höhe: insgesamt 2-fach."]),
    },
    {
      vars: { ...FL, a: { min: 2, max: 8 }, b: { min: 3, max: 9 }, c: { min: 2, max: 8 }, k: { min: 2, max: 4 }, K: "if(s1 == 1, k * k * k, k * k)", R: "if(s2 == 1, k * k, k)" }, where: ["b != 2 * a"],
      text: yg("Ayrıtları {a} cm, {b} cm ve {c} cm olan dikdörtgenler prizması şekildeki gibidir.", "A rectangular prism with edges {a} cm, {b} cm and {c} cm is shown.", "Abgebildet ist ein Quader mit den Kanten {a} cm, {b} cm und {c} cm."),
      statements: Y3(T("Bütün ayrıtlar {k} katına çıkarılırsa hacim {K} katına çıkar.", "If all edges are multiplied by {k}, the volume is multiplied by {K}.", "Werden alle Kanten mit {k} multipliziert, wächst das Volumen auf das {K}-Fache."), "s1 == 1",
        T("Bütün ayrıtlar {k} katına çıkarılırsa yüzey alanı {R} katına çıkar.", "If all edges are multiplied by {k}, the surface area is multiplied by {R}.", "Werden alle Kanten mit {k} multipliziert, wächst die Oberfläche auf das {R}-Fache."), "s2 == 1",
        T("{a} cm'lik ayrıt 2 katına çıkarılıp {b} cm'lik ayrıt yarıya indirilirse {if:s3 == 1|hacim|yüzey alanı} değişmez.", "If the {a} cm edge is doubled and the {b} cm edge halved, the {if:s3 == 1|volume|surface area} does not change.", "Verdoppelt man die Kante von {a} cm und halbiert die von {b} cm, ändert sich {if:s3 == 1|das Volumen|die Oberfläche} nicht."), "s3 == 1"),
      steps: T(["Hacim üç uzunluğun çarpımıdır: {k}·{k}·{k} = {=k*k*k} katı.", "Alan iki uzunluğun çarpımıdır: {=k*k} katı.", "2a · b/2 · c = abc olduğundan hacim aynı kalır; yüzey alanı {=2*(a*b+b*c+a*c)} cm² iken {=2*(a*b+2*a*c+b*c/2)} cm² olur."],
        ["Volume is a product of three lengths: {=k*k*k} times.", "Area is a product of two lengths: {=k*k} times.", "2a · b/2 · c = abc keeps the volume; the surface goes from {=2*(a*b+b*c+a*c)} cm² to {=2*(a*b+2*a*c+b*c/2)} cm²."],
        ["Das Volumen ist ein Produkt dreier Längen: {=k*k*k}-fach.", "Flächen sind Produkte zweier Längen: {=k*k}-fach.", "2a · b/2 · c = abc, also gleiches Volumen; die Oberfläche geht von {=2*(a*b+b*c+a*c)} cm² auf {=2*(a*b+2*a*c+b*c/2)} cm²."]),
    },
    {
      vars: { ...FL, a: { min: 3, max: 5 }, b: { min: 3, max: 6 }, c: { min: 3, max: 5 }, m: "a - 2", n: "b - 2", p: "c - 2", Q: "if(s1 == 1, 8, 12)", R: "if(s2 == 1, 4 * (m + n + p), 8 * (m + n + p))", S: "if(s3 == 1, m * n * p, (m + 1) * n * p)" }, where: [],
      text: yg("{a} × {b} × {c} boyutlarında, birim küplerden yapılmış dikdörtgenler prizmasının dış yüzeyinin tamamı boyanıp küpler ayrılıyor.", "An {a} × {b} × {c} prism built from unit cubes is painted on its whole outer surface and then taken apart.", "Ein Quader {a} × {b} × {c} aus Einheitswürfeln wird außen ganz bemalt und dann zerlegt."),
      statements: Y3(T("Üç yüzü boyalı birim küp sayısı {Q} tanedir.", "{Q} unit cubes have three painted faces.", "{Q} Einheitswürfel haben drei bemalte Flächen."), "s1 == 1",
        T("İki yüzü boyalı birim küp sayısı {R} tanedir.", "{R} unit cubes have two painted faces.", "{R} Einheitswürfel haben zwei bemalte Flächen."), "s2 == 1",
        T("Hiçbir yüzü boyalı olmayan birim küp sayısı {S} tanedir.", "{S} unit cubes have no painted face.", "{S} Einheitswürfel haben keine bemalte Fläche."), "s3 == 1"),
      steps: T(["Üç yüzü boyalı küpler 8 köşededir.", "İki yüzü boyalılar ayrıtlardadır: 4 · ({m} + {n} + {p}) = {=4*(m+n+p)}.", "Boyasızlar içtedir: {m} · {n} · {p} = {=m*n*p}."],
        ["Three painted faces: the 8 corner cubes.", "Two painted faces: along edges, 4 · ({m} + {n} + {p}) = {=4*(m+n+p)}.", "Unpainted cubes are inside: {m} · {n} · {p} = {=m*n*p}."],
        ["Drei bemalte Flächen: die 8 Eckwürfel.", "Zwei bemalte Flächen: an den Kanten, 4 · ({m} + {n} + {p}) = {=4*(m+n+p)}.", "Unbemalt sind die inneren: {m} · {n} · {p} = {=m*n*p}."]),
    },
    {
      vars: { ...FL, r: { min: 2, max: 9 }, Q: "if(s1 == 1, 2, 1)", S: "if(s3 == 1, 2, 4)" }, where: [],
      text: yg("Yarıçapı {r} cm olan bir küre, içine tam sığacağı bir silindirin içindedir (silindirin taban yarıçapı {r} cm, yüksekliği {=2*r} cm).", "A sphere of radius {r} cm fits exactly inside a cylinder (base radius {r} cm, height {=2*r} cm).", "Eine Kugel mit Radius {r} cm passt genau in einen Zylinder (Grundkreisradius {r} cm, Höhe {=2*r} cm)."),
      statements: Y3(T("Kürenin hacmi silindirin hacminin {=Q/3:k} katıdır.", "The volume of the sphere is {=Q/3:k} of the cylinder's volume.", "Das Kugelvolumen ist das {=Q/3:k}-Fache des Zylindervolumens."), "s1 == 1",
        T("Kürenin yüzey alanı silindirin yanal alanına {if:s2 == 1|eşittir|eşit değildir}.", "The surface area of the sphere {if:s2 == 1|equals|does not equal} the lateral area of the cylinder.", "Die Kugeloberfläche ist {if:s2 == 1|gleich der|nicht gleich der} Mantelfläche des Zylinders."), "s2 == 1",
        T("Silindirde kürenin dışında kalan boşluğun hacmi {=S*r*r*r/3:k}π cm³ olur.", "The empty space in the cylinder outside the sphere has volume {=S*r*r*r/3:k}π cm³.", "Der freie Raum im Zylinder außerhalb der Kugel hat das Volumen {=S*r*r*r/3:k}π cm³."), "s3 == 1"),
      steps: T(["Küre: (4/3)π · {r}³; silindir: π · {r}² · {=2*r}; oran {=2/3:k}.", "Küre alanı 4π{r}², yanal alan 2π · {r} · {=2*r} = 4π{r}²: eşittir.", "Boşluk: {=2*r*r*r}π − {=4*r*r*r/3:k}π = {=2*r*r*r/3:k}π."],
        ["Sphere: (4/3)π · {r}³; cylinder: π · {r}² · {=2*r}; ratio {=2/3:k}.", "Sphere area 4π{r}², lateral area 2π · {r} · {=2*r} = 4π{r}²: equal.", "Empty space: {=2*r*r*r}π − {=4*r*r*r/3:k}π = {=2*r*r*r/3:k}π."],
        ["Kugel: (4/3)π · {r}³; Zylinder: π · {r}² · {=2*r}; Verhältnis {=2/3:k}.", "Kugelfläche 4π{r}², Mantel 2π · {r} · {=2*r} = 4π{r}²: gleich.", "Freiraum: {=2*r*r*r}π − {=4*r*r*r/3:k}π = {=2*r*r*r/3:k}π."]),
    },
  ];
  add({ id: "mat-9-kati-yargi", topic: "mat-kati", level: 2, type: "statements", ...KY[0], scenarios: [{}, ...KY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 196), a = 46, p = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]], l = [v.l0, v.l1, v.l2, v.l3, v.l4, v.l5];
      p.forEach(([x, y], i) => s.add(f.rect(91 + a * x, 6 + a * y, a, a, "obj"), f.text(91 + a * x + a / 2, 6 + a * y + a / 2, f.n(l[i]), { size: 16, cls: "b" })));
      return s; },
    (v, f) => { const s = f.svg(320, 180), k = Math.min(100 / v.h, 50 / v.r), R = v.r * k, H = v.h * k, ry = R * 0.25, yb = 136;
      silindir(f, s, 90, yb, R, H);
      s.add(f.line(230 - R, yb, 230, yb - H, "ln"), f.line(230 + R, yb, 230, yb - H, "ln"), f.path(`M${230 - R},${yb} a${R},${ry} 0 0 0 ${2 * R},0`, "ln"), f.path(`M${230 - R},${yb} a${R},${ry} 0 0 1 ${2 * R},0`, "dash"), f.line(230, yb, 230, yb - H, "dash"), f.line(90, yb, 90 + R, yb, "dash"), f.line(230, yb, 230 + R, yb, "dash"));
      s.add(f.text(90, 156, "r = " + v.r + " cm, h = " + v.h + " cm", { size: 11 }), f.text(230, 156, "r = " + v.r + " cm, h = " + v.h + " cm", { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 170), k = Math.min(150 / v.a, 100 / v.c, 90 / v.b), W = v.a * k, H = v.c * k, D = v.b * k, x = 160 - (W + 0.55 * D) / 2, y = 140;
      prizma(f, s, x, y, W, H, D);
      s.add(yaz(f, x + W / 2, y + 14, f.n(v.a) + " cm", { size: 11 }), yaz(f, x - 22, y - H / 2, f.n(v.c) + " cm", { size: 11 }), yaz(f, x + W + 0.55 * D / 2 + 22, y - 0.4 * D / 2 + 8, f.n(v.b) + " cm", { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 196), k = 24, x = 160 - (v.a * k + 0.55 * v.b * k) / 2, y = 172;
      for (let d = v.b - 1; d >= 0; d--) for (let h = 0; h < v.c; h++) for (let w = 0; w < v.a; w++) if (d === 0 || h === v.c - 1 || w === v.a - 1) prizma(f, s, x + w * k + 0.55 * d * k, y - h * k - 0.4 * d * k, k, k, k);
      return s; },
    (v, f) => { const s = f.svg(320, 180), R = 58, ry = R * 0.25, yb = 156;
      s.add(f.circle(160, yb - R, R, "liq"), f.circle(160, yb - R, R, "ln"), elips(f, 160, yb - R, R, ry, "dash"));
      silindir(f, s, 160, yb, R, 2 * R);
      s.add(f.line(160, yb - R, 160 + R, yb - R, "ln"), f.circle(160, yb - R, 3, "dot"), yaz(f, 190, yb - R - 10, f.n(v.r) + " cm", { size: 11 }), f.dimV(160 + R + 20, yb - 2 * R, yb, f.n(2 * v.r) + " cm", false));
      return s; },
  ]);

  // ---------- 9) Katı cisimler: iki adımlı hacim ----------
  add({
    id: "mat-9-kati-hacim-zor", topic: "mat-kati", level: 3,
    ...K({ R: { values: [5, 10] }, H: { values: [8, 12, 16, 20, 24] }, a: { values: [10, 15, 20, 30] }, b: { values: [10, 15, 20, 25, 30] }, h0: { min: 2, max: 9 }, art: "3 * R * R * H / (a * b)", x: "h0 + art", d1: "art", d2: "h0 + R * R * H / (a * b)", d3: "h0 + 4 * art", d4: "h0 + H" }, ["art % 1 == 0", "art >= 3", "art <= 40", "a >= b"],
      T("Taban yarıçapı {R} cm, yüksekliği {H} cm olan silindir biçimli kap ağzına kadar su doludur. Bu suyun tamamı, taban ayrıtları {a} cm ve {b} cm olan, içinde {h0} cm yüksekliğinde su bulunan dikdörtgenler prizması biçimli kaba boşaltılıyor. Kap taşmadığına göre son su yüksekliği kaç cm olur? (π yerine 3 alınız.)",
        "A cylindrical vessel with base radius {R} cm and height {H} cm is full of water. All of it is poured into a rectangular tank with base edges {a} cm and {b} cm that already holds water {h0} cm deep. The tank does not overflow. What is the final water height in cm? (Take π = 3.)",
        "Ein zylindrisches Gefäß mit Grundradius {R} cm und Höhe {H} cm ist randvoll mit Wasser. Alles wird in ein quaderförmiges Becken mit den Grundkanten {a} cm und {b} cm gegossen, in dem das Wasser schon {h0} cm hoch steht. Es läuft nicht über. Wie hoch steht das Wasser dann (cm)? (π = 3)"),
      T(["Silindirdeki su: 3 · {R}² · {H} = {=3*R*R*H} cm³.", "Prizmada yükselme: {=3*R*R*H} ÷ ({a} · {b}) = {art} cm.", "Son yükseklik: {h0} + {art} = {x} cm."],
        ["Water in the cylinder: 3 · {R}² · {H} = {=3*R*R*H} cm³.", "Rise in the tank: {=3*R*R*H} ÷ ({a} · {b}) = {art} cm.", "Final height: {h0} + {art} = {x} cm."],
        ["Wasser im Zylinder: 3 · {R}² · {H} = {=3*R*R*H} cm³.", "Anstieg im Becken: {=3*R*R*H} ÷ ({a} · {b}) = {art} cm.", "Endhöhe: {h0} + {art} = {x} cm."])),
    scenarios: [
      {},
      K({ R: { min: 4, max: 10 }, r: { min: 2, max: 8 }, Lb: { values: [20, 30, 40, 50, 60, 80, 90, 100] }, s: { min: 2, max: 6 }, x: "(R * R - r * r) * Lb / (s * s)", d1: "(R - r) * (R - r) * Lb / (s * s)", d2: "R * R * Lb / (s * s)", d3: "(R * R - r * r) * Lb / s", d4: "(R - r) * Lb / s" }, ["R >= r + 2", "x % 1 == 0", "d1 % 1 == 0", "d2 % 1 == 0", "x <= 300"],
        T("Dış yarıçapı {R} cm, iç yarıçapı {r} cm ve boyu {Lb} cm olan içi boş metal boru eritilerek taban yarıçapı {s} cm olan içi dolu bir silindir çubuk dökülüyor. Metal kaybı olmadığına göre çubuğun boyu kaç cm olur?",
          "A hollow metal pipe with outer radius {R} cm, inner radius {r} cm and length {Lb} cm is melted and cast into a solid cylindrical rod of radius {s} cm. No metal is lost. How long is the rod, in cm?",
          "Ein hohles Metallrohr (Außenradius {R} cm, Innenradius {r} cm, Länge {Lb} cm) wird geschmolzen und zu einem massiven Zylinderstab mit Radius {s} cm gegossen, ohne Verlust. Wie lang ist der Stab (cm)?"),
        T(["Borunun metal hacmi: π · ({R}² − {r}²) · {Lb}.", "Çubuğun hacmi: π · {s}² · boy.", "Boy = ({=R*R-r*r} · {Lb}) ÷ {=s*s} = {x} cm (π sadeleşir)."],
          ["Metal volume of the pipe: π · ({R}² − {r}²) · {Lb}.", "Volume of the rod: π · {s}² · length.", "Length = ({=R*R-r*r} · {Lb}) ÷ {=s*s} = {x} cm (π cancels)."],
          ["Metallvolumen des Rohrs: π · ({R}² − {r}²) · {Lb}.", "Volumen des Stabs: π · {s}² · Länge.", "Länge = ({=R*R-r*r} · {Lb}) ÷ {=s*s} = {x} cm (π kürzt sich)."])),
      K({ l: { values: [10, 12, 20, 25] }, w: { values: [6, 8, 10, 12] }, h1: { values: [1, 1.2, 1.5] }, fr: { values: [0.8, 1, 1.5] }, h2: "h1 + fr", q: { values: [2, 3, 4, 5, 6, 8, 10] }, V: "w * l * (h1 + h2) / 2", x: "V / q", d1: "w * l * h2 / q", d2: "w * l * h1 / q", d3: "w * l * (h1 + h2) / q", d4: "w * l * (h2 - h1) / (2 * q)" }, ["x % 1 == 0", "d1 % 1 == 0", "d2 % 1 == 0"],
        T("Bir havuzun yan kesiti dik yamuktur (şekil): uzunluğu {l} m, derinliği bir ucunda {h1} m, öteki ucunda {h2} m'dir. Havuzun genişliği {w} m'dir. Boş havuz, dakikada {q} m³ su akıtan bir pompayla kaç dakikada tamamen dolar?",
          "The side section of a pool is a right trapezium (figure): it is {l} m long, {h1} m deep at one end and {h2} m at the other. The pool is {w} m wide. A pump delivers {q} m³ per minute. In how many minutes is the empty pool completely full?",
          "Der Seitenschnitt eines Beckens ist ein rechtwinkliges Trapez (Abbildung): {l} m lang, an einem Ende {h1} m, am anderen {h2} m tief; Breite {w} m. Eine Pumpe liefert {q} m³ pro Minute. Nach wie vielen Minuten ist das leere Becken voll?"),
        T(["Yan kesit alanı: ({h1} + {h2}) ÷ 2 · {l} = {=(h1+h2)*l/2} m².", "Hacim: {=(h1+h2)*l/2} · {w} = {V} m³.", "Süre: {V} ÷ {q} = {x} dakika."],
          ["Section area: ({h1} + {h2}) ÷ 2 · {l} = {=(h1+h2)*l/2} m².", "Volume: {=(h1+h2)*l/2} · {w} = {V} m³.", "Time: {V} ÷ {q} = {x} minutes."],
          ["Schnittfläche: ({h1} + {h2}) ÷ 2 · {l} = {=(h1+h2)*l/2} m².", "Volumen: {=(h1+h2)*l/2} · {w} = {V} m³.", "Zeit: {V} ÷ {q} = {x} Minuten."])),
      K({ r: { values: [1, 2, 3] }, m: { min: 2, max: 6 }, H: { values: [4, 8, 12, 16, 24, 32, 36] }, R: "r * m", x: "3 * R * R * H / (4 * r * r * r)", d1: "R * R * H / (r * r * r)", d2: "3 * R * R * H / (r * r * r)", d3: "3 * R * R * H / (4 * r * r)", d4: "R * R * H / (4 * r * r * r)" }, ["x % 1 == 0", "x <= 2000", "d4 % 1 == 0", "H > r"],
        T("Taban yarıçapı {R} cm, yüksekliği {H} cm olan dolu metal silindir eritilip yarıçapı {r} cm olan eş küreler dökülüyor. Metal kaybı olmadığına göre kaç küre elde edilir?",
          "A solid metal cylinder with radius {R} cm and height {H} cm is melted and cast into equal spheres of radius {r} cm. No metal is lost. How many spheres are obtained?",
          "Ein massiver Metallzylinder (Radius {R} cm, Höhe {H} cm) wird geschmolzen und zu gleichen Kugeln mit Radius {r} cm gegossen, ohne Verlust. Wie viele Kugeln entstehen?"),
        T(["Silindir hacmi: π · {R}² · {H} = {=R*R*H}π cm³.", "Bir küre: (4/3)π · {r}³ = {=4*r*r*r/3:k}π cm³.", "Küre sayısı: {=R*R*H} ÷ {=4*r*r*r/3:k} = {x}."],
          ["Cylinder: π · {R}² · {H} = {=R*R*H}π cm³.", "One sphere: (4/3)π · {r}³ = {=4*r*r*r/3:k}π cm³.", "Number: {=R*R*H} ÷ {=4*r*r*r/3:k} = {x}."],
          ["Zylinder: π · {R}² · {H} = {=R*R*H}π cm³.", "Eine Kugel: (4/3)π · {r}³ = {=4*r*r*r/3:k}π cm³.", "Anzahl: {=R*R*H} ÷ {=4*r*r*r/3:k} = {x}."])),
      K({ w: { values: [20, 30, 40, 50] }, dp: { values: [20, 25, 30] }, H: { values: [30, 40, 50, 60] }, h1: { values: [10, 20, 30, 40] }, sv: "(H + h1) / 2", x: "w * dp * (H - sv) / 1000", d1: "w * dp * sv / 1000", d2: "w * dp * (H - h1) / 1000", d3: "sv", d4: "w * dp * H / 1000" }, ["h1 < H", "(10 * x) % 1 == 0"],
        T("Taban ayrıtları {w} cm ve {dp} cm, yüksekliği {H} cm olan üstü açık dikdörtgenler prizması kap, {dp} cm'lik taban ayrıtı üzerinde eğik tutulduğunda su bir yanda ağza kadar, karşı yanda {h1} cm yüksekliğe kadar geliyor (şekil: yandan görünüş). Kap düz konulursa dolması için kaç litre daha su gerekir?",
          "An open rectangular vessel with base edges {w} cm and {dp} cm and height {H} cm is tilted on a {dp} cm base edge: the water reaches the rim on one side and {h1} cm up the other side (figure: side view). Put upright, how many more litres of water are needed to fill it?",
          "Ein offenes quaderförmiges Gefäß (Grundkanten {w} cm und {dp} cm, Höhe {H} cm) wird auf einer {dp}-cm-Kante schräg gehalten: Das Wasser reicht auf einer Seite bis zum Rand, gegenüber {h1} cm hoch (Abbildung: Seitenansicht). Wie viele Liter fehlen bis zum Rand, wenn es aufrecht steht?"),
        T(["Su, iki yanda {H} cm ve {h1} cm yüksek olan bir yamuk prizma oluşturur.", "Düz kapta su yüksekliği ({H} + {h1}) ÷ 2 = {sv} cm olur.", "Boş kısım: {w} · {dp} · ({H} − {sv}) = {=w*dp*(H-sv)} cm³ = {x} L."],
          ["The water forms a prism over a trapezium with heights {H} cm and {h1} cm.", "Upright, the water is ({H} + {h1}) ÷ 2 = {sv} cm deep.", "Empty part: {w} · {dp} · ({H} − {sv}) = {=w*dp*(H-sv)} cm³ = {x} L."],
          ["Das Wasser bildet ein Prisma über einem Trapez mit den Höhen {H} cm und {h1} cm.", "Aufrecht steht es ({H} + {h1}) ÷ 2 = {sv} cm hoch.", "Leerer Teil: {w} · {dp} · ({H} − {sv}) = {=w*dp*(H-sv)} cm³ = {x} L."]), { decimals: 1 }),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 190), k = Math.min(100 / v.H, 36 / v.R), R = v.R * k, H = v.H * k;
      silindir(f, s, 66, 140, R, H, H);
      s.add(f.arrow(112, 70, 152, 70, "ln", 9));
      const kk = Math.min(100 / v.a, 100 / (v.a + 0.55 * v.b)), W = v.a * kk, D = v.b * kk, x = 164;
      prizma(f, s, x, 140, W, 74, D * 0.8, "obj"); s.add(f.rect(x, 140 - 22, W, 22, "liq"), f.line(x, 118, x + W, 118, "ln"));
      s.add(f.text(66, 160, "r = " + v.R + " cm, h = " + v.H + " cm", { size: 11 }), f.text(228, 160, L(f, "taban: ", "base: ", "Grund: ") + v.a + " cm × " + v.b + " cm", { size: 11 }), f.text(228, 178, L(f, "su: ", "water: ", "Wasser: ") + v.h0 + " cm", { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 176), R = 44, r = Math.max(10, (R * v.r) / v.R), ry = 12;
      s.add(f.path(`M${40},40 a${R},${ry} 0 1 0 ${2 * R},0 a${R},${ry} 0 1 0 ${-2 * R},0`, "obj"), elips(f, 40 + R, 40, r, (ry * r) / R, "ln"), f.line(40, 40, 40, 124, "ln"), f.line(40 + 2 * R, 40, 40 + 2 * R, 124, "ln"), f.path(`M40,124 a${R},${ry} 0 0 0 ${2 * R},0`, "ln"));
      s.add(f.arrow(146, 84, 190, 84, "ln", 9));
      const q = Math.max(10, (R * v.s) / v.R);
      silindir(f, s, 236, 144, q, 118);
      s.add(f.text(84, 152, "R = " + v.R + " cm, r = " + v.r + " cm", { size: 11 }), f.text(84, 168, L(f, "boy: ", "length: ", "Länge: ") + v.Lb + " cm", { size: 11 }), f.text(236, 164, L(f, "yarıçap: ", "radius: ", "Radius: ") + v.s + " cm", { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 146), x0 = 40, x1 = 280, y = 30, k = 36, a = y + v.h1 * k, b = y + v.h2 * k;
      s.add(f.poly([[x0, y], [x1, y], [x1, b], [x0, a]], "liq"), f.poly([[x0, y], [x1, y], [x1, b], [x0, a]], "ln"), f.dimH(x0, x1, 16, v.l + " m", false), f.dimV(x0 - 12, y, a, f.n(v.h1) + " m", true), f.dimV(x1 + 8, y, b, f.n(v.h2) + " m", false), yaz(f, 160, 54, L(f, "genişlik " + v.w + " m", "width " + v.w + " m", "Breite " + v.w + " m"), { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 150), k = Math.min(100 / v.H, 40 / v.R), R = v.R * k, H = v.H * k, q = Math.max(6, v.r * k);
      silindir(f, s, 76, 118, R, H);
      s.add(f.arrow(130, 70, 172, 70, "ln", 9));
      for (let i = 0; i < 6; i++) { const cx = 200 + (i % 3) * 38, cy = 52 + Math.floor(i / 3) * 38; s.add(f.circle(cx, cy, Math.min(q, 16), "liq2"), f.circle(cx, cy, Math.min(q, 16), "ln")); }
      s.add(f.text(238, 118, "r = " + v.r + " cm", { size: 11 }), f.text(76, 140, "R = " + v.R + " cm, h = " + v.H + " cm", { size: 11 }));
      return s; },
    (v, f) => { const al = Math.atan((v.H - v.h1) / v.w), co = Math.cos(al), si = Math.sin(al), k = Math.min(160 / (v.H * co), 230 / (v.w * co + v.H * si)), W = v.w * k, H = v.H * k, h1 = v.h1 * k;
      // tank koordinatı (x: taban boyunca, y: duvar boyunca) al açısıyla döndürülür: su yüzeyi yatay olur
      const P = (x, y) => [x * co - y * si, -(x * si + y * co)], pts = [P(0, 0), P(W, 0), P(W, h1), P(0, H), P(W, H)];
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), ox = 160 - (Math.min(...xs) + Math.max(...xs)) / 2, oy = 24 - Math.min(...ys), yb = 24 - Math.min(...ys) + Math.max(...ys);
      const s = f.svg(320, Math.round(yb + 40)), [A, B, C, D, E] = pts.map((p) => [p[0] + ox, p[1] + oy]);
      s.add(f.poly([A, B, C, D], "liq"), f.line(...A, ...B, "ln thick"), f.line(...A, ...D, "ln thick"), f.line(...B, ...E, "ln thick"), f.line(...C, ...D, "ln"), f.line(20, yb + 3, 300, yb + 3, "thin"));
      const orta = (p, q, dx, dy, t) => s.add(yaz(f, (p[0] + q[0]) / 2 + dx, (p[1] + q[1]) / 2 + dy, t, { size: 11 }));
      orta(A, B, 20 * si + 8, 16 * co + 4, f.n(v.w) + " cm"); orta(A, D, -26 * co - 4, 18 * si, f.n(v.H) + " cm"); orta(B, C, 26 * co + 4, -16 * si, f.n(v.h1) + " cm");
      return s; },
  ]);
})();
