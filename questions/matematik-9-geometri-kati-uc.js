// MATEMATİK · 9. sınıf (#306): iki adımlı benzerlik ve açı soruları, geometri proje açık uçluları, katı cisim uygulamaları.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-geometri-kati-uc.js koordinat kurarak, tarayarak ve sayarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, unit, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const br = (f, x, u) => f.n(x) + " " + u;

  // ---------- 1) Zor: benzerlik ve açı, iki adım ----------
  add({
    id: "mat-9-geometri-zor-uc", topic: "mat-geometri", level: 3, kesir: true,
    // k1: dikdörtgen kâğıt katlama
    ...K({ t: { min: 1, max: 6 }, k: { min: 1, max: 8 }, a: "k * pick(t, 3, 4, 5, 12, 8, 15)", df: "k * pick(t, 4, 3, 12, 5, 15, 8)", b: "k * pick(t, 5, 5, 13, 13, 17, 17)", x: "b * (b - df) / a", d1: "a - x", d2: "b - df", d3: "df", d4: "a / 2" }, ["2 * b * (b - df) % a == 0", "a <= 60", "b <= 80"], "cm",
      T("Dikdörtgen biçimli ABCD kâğıdında |AB| = {a} cm, |BC| = {b} cm'dir. Kâğıt [CE] doğru parçası boyunca katlanınca (E, [AB] üzerinde) B köşesi [AD] kenarı üzerindeki F noktasına geliyor. |BE| kaç cm'dir?",
        "In the rectangular sheet ABCD, |AB| = {a} cm and |BC| = {b} cm. The sheet is folded along segment CE (E on AB) so that corner B lands on point F on side AD. How long is BE in cm?",
        "Im rechteckigen Blatt ABCD ist |AB| = {a} cm und |BC| = {b} cm. Es wird entlang der Strecke CE (E auf AB) so gefaltet, dass die Ecke B auf den Punkt F der Seite AD fällt. Wie lang ist BE in cm?"),
      T(["|CF| = |CB| = {b} olduğundan CDF dik üçgeninde |DF|² = {b}² − {a}², |DF| = {df}; |AF| = {b} − {df} = {=b-df}.", "|EF| = |EB| = y diyelim: AEF dik üçgeninde ({a} − y)² + {=b-df}² = y².", "Çözüm y = {x:k} cm."],
        ["|CF| = |CB| = {b}, so in right triangle CDF: |DF|² = {b}² − {a}², |DF| = {df}; |AF| = {b} − {df} = {=b-df}.", "Let |EF| = |EB| = y: in triangle AEF, ({a} − y)² + {=b-df}² = y².", "So y = {x:k} cm."],
        ["|CF| = |CB| = {b}, also im Dreieck CDF: |DF|² = {b}² − {a}², |DF| = {df}; |AF| = {b} − {df} = {=b-df}.", "Sei |EF| = |EB| = y: im Dreieck AEF gilt ({a} − y)² + {=b-df}² = y².", "Also y = {x:k} cm."])),
    scenarios: [
      {},
      // k2: ayna ile boy, sonra aynı anda gölge
      { kesir: false, decimals: 2, ...K({ h: { values: [1.5, 1.6, 1.8, 2] }, e: { values: [2, 3, 4] }, m: { min: 3, max: 10 }, p: "m * e", s: { values: [2, 3] }, g: { values: [1.5, 2, 2.5, 3, 4] }, H: "m * h", x: "H * g / s", d1: "H", d2: "H * s / g", d3: "H * g", d4: "p * g / s" }, ["abs(x - round(x)) < 0.0001", "g != s", "abs(10 * d2 - round(10 * d2)) < 0.0001", "abs(10 * d4 - round(10 * d4)) < 0.0001"], "m",
        T("Göz hizası yerden {h} m yükseklikte olan Ela, yere konan küçük aynadan {e} m uzakta durunca ağacın tepesini aynada görüyor; ayna ağacın dibinden {p} m uzaktadır. Aynı anda {s} m boyundaki dik bir çubuğun gölgesi {g} m'dir (şekil). Ağacın gölgesi kaç m olur?",
          "Ela's eyes are {h} m above the ground. Standing {e} m from a small mirror on the ground she sees the treetop in it; the mirror is {p} m from the foot of the tree. At the same moment a {s} m vertical stick casts a {g} m shadow (figure). How long is the tree's shadow in m?",
          "Elas Augen sind {h} m über dem Boden. Sie steht {e} m von einem kleinen Spiegel entfernt und sieht darin die Baumspitze; der Spiegel ist {p} m vom Stamm entfernt. Gleichzeitig wirft ein senkrechter Stab von {s} m einen {g} m langen Schatten (Abbildung). Wie lang ist der Baumschatten in m?"),
        T(["Aynadaki iki dik üçgen benzerdir: ağaç boyu / {h} = {p} / {e}; boy {H} m.", "Güneş ışınları paraleldir: gölge / {H} = {g} / {s}.", "Gölge {x} m."],
          ["The two mirror triangles are similar: tree height / {h} = {p} / {e}; height {H} m.", "Sun rays are parallel: shadow / {H} = {g} / {s}.", "Shadow {x} m."],
          ["Die Spiegeldreiecke sind ähnlich: Baumhöhe / {h} = {p} / {e}; Höhe {H} m.", "Sonnenstrahlen sind parallel: Schatten / {H} = {g} / {s}.", "Schatten {x} m."])) },
      // k3: üçgene çizilen kare
      { kesir: false, decimals: 2, ...K({ a: { min: 6, max: 72 }, h: { min: 3, max: 45 }, k: "a * h / (a + h)", x: "k * k", d1: "k", d2: "h * h / 4", d3: "a * h / 2 - k * k", d4: "(a * h / (2 * (a + h)))^2" }, ["a * h % (a + h) == 0", "a > h", "k >= 2"], "cm²",
        T("Tabanı |BC| = {a} cm, bu tabana ait yüksekliği {h} cm olan ABC üçgeninin içine, bir kenarı [BC] üzerinde, öteki iki köşesi [AB] ile [AC] üzerinde olan bir kare çiziliyor (şekil). Karenin alanı kaç cm²'dir?",
          "Triangle ABC has base BC = {a} cm and height {h} cm on it. A square is drawn with one side on BC and the other two corners on AB and AC (figure). What is the area of the square in cm²?",
          "Das Dreieck ABC hat die Grundseite BC = {a} cm und die Höhe {h} cm. Ein Quadrat liegt mit einer Seite auf BC und mit den anderen Ecken auf AB und AC (Abbildung). Wie groß ist sein Flächeninhalt in cm²?"),
        T(["Karenin kenarı y olsun; üstteki küçük üçgen ABC ile benzerdir: y / {a} = ({h} − y) / {h}.", "y · {h} = {a} · ({h} − y) eşitliğinden y = {=a*h} / {=a+h} = {k} cm.", "Alan {k} · {k} = {x} cm²."],
          ["Let the side be y; the small top triangle is similar to ABC: y / {a} = ({h} − y) / {h}.", "From y · {h} = {a} · ({h} − y): y = {=a*h} / {=a+h} = {k} cm.", "Area {k} · {k} = {x} cm²."],
          ["Sei y die Seite; das kleine Dreieck oben ist zu ABC ähnlich: y / {a} = ({h} − y) / {h}.", "Aus y · {h} = {a} · ({h} − y): y = {=a*h} / {=a+h} = {k} cm.", "Fläche {k} · {k} = {x} cm²."])) },
      // k4: tabana paralel iki doğru, orta şeridin alanı
      K({ p: { min: 1, max: 4 }, q: { min: 1, max: 4 }, r: { min: 1, max: 4 }, N: { min: 1, max: 5 }, S: "N * (p + q + r)^2", x: "N * ((p + q)^2 - p^2)", d1: "N * q * q", d2: "N * (p + q + r) * q", d3: "N * (p + q)^2", d4: "N * ((p + q + r)^2 - (p + q)^2)" }, ["q != r"], "cm²",
        T("ABC üçgeninde D ve F noktaları [AB] üzerinde, E ve G noktaları [AC] üzerindedir; [DE] ∥ [FG] ∥ [BC]. |AD|, |DF|, |FB| uzunlukları sırasıyla {p}, {q}, {r} sayılarıyla orantılıdır ve ABC üçgeninin alanı {S} cm²'dir (şekil). DFGE yamuğunun alanı kaç cm²'dir?",
          "In triangle ABC, D and F lie on AB, E and G on AC, and DE ∥ FG ∥ BC. |AD|, |DF|, |FB| are in the ratio {p} : {q} : {r} and the area of ABC is {S} cm² (figure). What is the area of trapezoid DFGE in cm²?",
          "Im Dreieck ABC liegen D und F auf AB, E und G auf AC, und DE ∥ FG ∥ BC. |AD|, |DF|, |FB| verhalten sich wie {p} : {q} : {r}; die Fläche von ABC ist {S} cm² (Abbildung). Wie groß ist die Fläche des Trapezes DFGE in cm²?"),
        T(["Benzerlik oranları |AD| : |AF| : |AB| = {p} : {=p+q} : {=p+q+r}; alanlar oranların karesiyle orantılıdır.", "ADE alanı = {S} · {=p*p}/{=(p+q+r)^2} = {=N*p*p}; AFG alanı = {=N*(p+q)^2}.", "Yamuk: {=N*(p+q)^2} − {=N*p*p} = {x} cm²."],
          ["Similarity ratios |AD| : |AF| : |AB| = {p} : {=p+q} : {=p+q+r}; areas go with the squares.", "Area ADE = {S} · {=p*p}/{=(p+q+r)^2} = {=N*p*p}; area AFG = {=N*(p+q)^2}.", "Trapezoid: {=N*(p+q)^2} − {=N*p*p} = {x} cm²."],
          ["Ähnlichkeitsfaktoren |AD| : |AF| : |AB| = {p} : {=p+q} : {=p+q+r}; Flächen wachsen quadratisch.", "Fläche ADE = {S} · {=p*p}/{=(p+q+r)^2} = {=N*p*p}; Fläche AFG = {=N*(p+q)^2}.", "Trapez: {=N*(p+q)^2} − {=N*p*p} = {x} cm²."])),
      // k5: ikizkenar üçgende BD = BC, açı kovalama
      K({ A: { min: 16, max: 58, step: 2 }, C: "90 - A / 2", x: "90 - 3 * A / 2", d1: "C", d2: "A", d3: "C / 2", d4: "180 - 2 * A" }, ["x >= 3"], "°",
        T("ABC üçgeninde |AB| = |AC| ve m(BAC) = {A}° veriliyor. D noktası [AC] üzerindedir ve |BD| = |BC|'dir (şekil). m(ABD) kaç derecedir?",
          "In triangle ABC, |AB| = |AC| and the angle BAC is {A}°. Point D lies on AC with |BD| = |BC| (figure). What is the angle ABD in degrees?",
          "Im Dreieck ABC ist |AB| = |AC| und der Winkel BAC ist {A}°. D liegt auf AC mit |BD| = |BC| (Abbildung). Wie groß ist der Winkel ABD in Grad?"),
        T(["İkizkenar ABC'de m(ABC) = m(ACB) = (180° − {A}°) : 2 = {C}°.", "|BD| = |BC| olduğundan m(BDC) = {C}°, dolayısıyla m(DBC) = 180° − 2 · {C}° = {A}°.", "m(ABD) = {C}° − {A}° = {x}°."],
          ["In isosceles ABC, angle B = angle C = (180° − {A}°) : 2 = {C}°.", "|BD| = |BC|, so angle BDC = {C}° and angle DBC = 180° − 2 · {C}° = {A}°.", "Angle ABD = {C}° − {A}° = {x}°."],
          ["Im gleichschenkligen ABC sind die Winkel B und C je (180° − {A}°) : 2 = {C}°.", "Wegen |BD| = |BC| ist Winkel BDC = {C}°, also DBC = 180° − 2 · {C}° = {A}°.", "Winkel ABD = {C}° − {A}° = {x}°."])),
    ],
  }, [
    (v, f) => f.geoSahne({ w: 300, h: 220, noktalar: { B: [0, 0], C: [v.b, 0], D: [v.b, v.a], A: [0, v.a], E: [0, v.x], F: [v.b - v.df, v.a] },
      kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["E", "F"], ["F", "C"], { s: ["C", "E"], kesik: true }],
      dolgu: [{ p: ["E", "F", "C"], cls: "liq" }] }),
    (v, f) => { const s = f.svg(320, 160), yer = 128, H = 96; s.add(f.line(6, yer, 200, yer, "ln"), f.line(24, yer, 24, yer - H, "ln thick"), f.circle(24, yer - H, 14, "obj"));
      const ax = 126, ex = 126 + 58, hh = 46; s.add(f.line(ax - 9, yer, ax + 9, yer, "ln thick"), f.line(ex, yer, ex, yer - hh, "ln"), f.circle(ex, yer - hh, 6, "obj"), f.line(24, yer - H, ax, yer, "dash"), f.line(ax, yer, ex, yer - hh, "dash"));
      s.add(yaz(f, 75, yer + 14, br(f, v.p, "m")), yaz(f, 156, yer + 14, br(f, v.e, "m")), yaz(f, 196, yer - 26, br(f, v.h, "m"), { a: "start" }), yaz(f, 46, yer - 56, "?", { size: 16, cls: "b" }));
      s.add(f.line(236, yer, 312, yer, "ln"), f.line(246, yer, 246, yer - 48, "ln thick"), f.line(246, yer - 48, 296, yer, "dash"), yaz(f, 236, yer - 60, br(f, v.s, "m"), { a: "start" }), yaz(f, 274, yer + 14, br(f, v.g, "m"))); return s; },
    (v, f) => { const a = v.a, h = v.h, k = v.k, px = a * 0.42, y = (u) => u; const B = [0, 0], C = [a, 0], A = [px, y(h)];
      const t = k / h, P = [px * t, k], Q = [a + (px - a) * t, k];
      return f.geoSahne({ w: 300, h: 210, noktalar: { A, B, C, _P: P, _Q: Q, _R: [P[0], 0], _S: [Q[0], 0], _H: [px, 0] },
        kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["_R", "_P"], ["_P", "_Q"], ["_Q", "_S"], { s: ["A", "_H"], kesik: true }], dolgu: [{ p: ["_R", "_S", "_Q", "_P"], cls: "liq" }],
        yazi: [{ p: [a * 0.5, -0.08 * a], et: br(f, a, "cm") }, { p: [a * 0.96, h * 0.8], et: L(f, "yükseklik " + h + " cm", "height " + h + " cm", "Höhe " + h + " cm") }] }); },
    (v, f) => { const n = v.p + v.q + v.r, A = [n * 0.55, n], B = [0, 0], C = [n * 1.4, 0], al = (P, t) => [A[0] + (P[0] - A[0]) * t, A[1] + (P[1] - A[1]) * t];
      return f.geoSahne({ w: 300, h: 220, noktalar: { A, B, C, D: al(B, v.p / n), E: al(C, v.p / n), F: al(B, (v.p + v.q) / n), G: al(C, (v.p + v.q) / n) },
        kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["D", "E"], ["F", "G"]], dolgu: [{ p: ["D", "F", "G", "E"], cls: "liq" }],
        konum: { D: [-13, 0], F: [-13, 0], E: [13, 0], G: [13, 0] },
        yazi: [{ p: [n * 1.15, n * 0.92], et: v.p + " : " + v.q + " : " + v.r, cls: "b" }] }); },
    (v, f) => { const t = (v.A / 2) * Math.PI / 180, B = [-Math.sin(t), -Math.cos(t)], C = [Math.sin(t), -Math.cos(t)], A = [0, 0];
      // D, AC üzerinde |BD| = |BC|: C'nin B'den AC'ye dik izdüşümüne göre simetriği
      const u = [C[0], C[1]], uu = u[0] * u[0] + u[1] * u[1], pr = (B[0] * u[0] + B[1] * u[1]) / uu, D = [2 * pr * u[0] - C[0], 2 * pr * u[1] - C[1]];
      return f.geoSahne({ w: 300, h: 230, noktalar: { A, B, C, D }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["B", "D"]], esit: [{ s: ["B", "D"], n: 2 }, { s: ["B", "C"], n: 2 }, { s: ["A", "B"], n: 1 }, { s: ["A", "C"], n: 1 }],
        acilar: [{ k: ["B", "A", "C"], et: v.A + "°", r: 30, uzak: 14 }], konum: { C: [12, 8], D: [13, -8], B: [-12, 8] } }); },
  ]);

  // ---------- 2) Açık uçlu: geometri projeleri ----------
  const num = (points, unit, answer, text, solution, extra) => ({ kind: "number", points, unit, answer, kesir: undefined, decimals: undefined, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, kesir: undefined, decimals: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const D2 = { decimals: 2 };

  const PR = [
    // k1: rampa
    { vars: { H: { values: [24, 36, 48, 60, 72] }, n: { min: 7, max: 11 }, L: "H * n", j: { min: 3, max: 9 }, P: "n * j", y: { min: 5, max: 20 } }, where: ["j < H - 2", "y < H - 2", "y != j"],
      text: gir("Bir okul girişine, yatay uzunluğu {L} cm ve en yüksek noktası {H} cm olan düz bir rampa yapılacaktır (şekil). Rampanın altına yere dik destek ayakları konacaktır.",
        "A straight ramp with horizontal length {L} cm and top height {H} cm is to be built at a school entrance (figure). Vertical supports go under it.",
        "Vor einem Schuleingang soll eine gerade Rampe mit {L} cm waagerechter Länge und {H} cm Höhe gebaut werden (Abbildung). Darunter kommen senkrechte Stützen."),
      parts: [
        num(2, "cm", "j", ["Başlangıçtan yatay {P} cm uzağa konacak ayağın boyu kaç cm olmalıdır?", "How tall must the support placed {P} cm (horizontally) from the start be?", "Wie hoch muss die Stütze {P} cm (waagerecht) vom Anfang sein?"],
          ["Benzer üçgenler: boy / {H} = {P} / {L}; boy = {j} cm.", "Similar triangles: height / {H} = {P} / {L}; height = {j} cm.", "Ähnliche Dreiecke: Höhe / {H} = {P} / {L}; Höhe = {j} cm."]),
        num(2, "cm", "y * n", ["Boyu {y} cm olan bir ayak başlangıçtan yatay kaç cm uzağa konmalıdır?", "How far from the start (horizontally) goes a support {y} cm tall?", "Wie weit (waagerecht) vom Anfang steht eine {y} cm hohe Stütze?"],
          ["x / {L} = {y} / {H}; x = {y} · {n} = {=y*n} cm.", "x / {L} = {y} / {H}; x = {y} · {n} = {=y*n} cm.", "x / {L} = {y} / {H}; x = {y} · {n} = {=y*n} cm."]),
        num(2, "cm", "12 * H - L", ["Kurala göre yükseklik, yatay uzunluğun en çok 12'de 1'i olabilir. Yükseklik aynı kalırsa yatay uzunluk en az kaç cm artırılmalıdır?", "The rule allows a height of at most 1/12 of the horizontal length. Keeping the height, by at least how many cm must the horizontal length grow?", "Die Höhe darf höchstens ein Zwölftel der waagerechten Länge betragen. Um wie viele cm muss die Länge bei gleicher Höhe mindestens wachsen?"],
          ["En az yatay uzunluk 12 · {H} = {=12*H} cm; artış {=12*H} − {L} = {=12*H-L} cm.", "Minimum length 12 · {H} = {=12*H} cm; increase {=12*H} − {L} = {=12*H-L} cm.", "Mindestlänge 12 · {H} = {=12*H} cm; Zunahme {=12*H} − {L} = {=12*H-L} cm."]),
        metin(["Destek ayaklarının boylarının başlangıçtan uzaklıkla neden orantılı olduğunu benzerlikle açıklayınız.", "Explain with similarity why the support heights are proportional to their distance from the start.", "Erkläre mit Ähnlichkeit, warum die Stützenhöhen proportional zum Abstand vom Anfang sind."],
          ["Her ayak yere diktir ve rampanın yerle yaptığı açı ortaktır; bu yüzden oluşan üçgenler iki açıları eşit olduğu için (AA) benzerdir. Benzer üçgenlerde karşılıklı kenarlar orantılı olduğundan boy / uzaklık oranı her ayak için aynıdır.", "Every support is perpendicular to the ground and the ramp angle is shared, so the triangles are similar (AA). Corresponding sides are proportional, so height / distance is the same for each support.", "Jede Stütze steht senkrecht und der Rampenwinkel ist gemeinsam, also sind die Dreiecke ähnlich (WW). Die Seiten sind proportional, also ist Höhe / Abstand für jede Stütze gleich."],
          [["İki eş açıyı (dik açı ve ortak açı) gösterir.", "Shows the two equal angles (right and common).", "Nennt die zwei gleichen Winkel (rechter und gemeinsamer)."], ["Benzerlikten sabit oranı elde eder.", "Deduces the constant ratio from similarity.", "Folgert das konstante Verhältnis."]]),
      ] },
    // k2: uçurtma
    { vars: { t: { min: 1, max: 8 }, m: { min: 1, max: 4 }, w: "m * pick(t, 12, 12, 12, 24, 24, 15, 12, 24)", u: "m * pick(t, 5, 9, 5, 7, 10, 8, 9, 18)", s1: "m * pick(t, 13, 15, 13, 25, 26, 17, 15, 30)", e: "m * pick(t, 16, 16, 35, 32, 45, 36, 35, 45)", s2: "m * pick(t, 20, 20, 37, 40, 51, 39, 37, 51)" }, where: ["w <= 72"],
      text: gir("Bir uçurtmanın [AC] ve [BD] çıtaları O noktasında dik kesişiyor. |OB| = |OD| = {w} cm, |AO| = {u} cm, |OC| = {e} cm'dir (şekil).",
        "A kite has two sticks AC and BD that cross at right angles at O. |OB| = |OD| = {w} cm, |AO| = {u} cm, |OC| = {e} cm (figure).",
        "Ein Drachen hat zwei Leisten AC und BD, die sich in O rechtwinklig kreuzen. |OB| = |OD| = {w} cm, |AO| = {u} cm, |OC| = {e} cm (Abbildung)."),
      parts: [
        num(1, "cm", "s1", ["|AB| kaç cm'dir?", "How long is AB?", "Wie lang ist AB?"], ["|AB|² = {u}² + {w}², |AB| = {s1} cm.", "|AB|² = {u}² + {w}², |AB| = {s1} cm.", "|AB|² = {u}² + {w}², |AB| = {s1} cm."]),
        num(1, "cm", "s2", ["|BC| kaç cm'dir?", "How long is BC?", "Wie lang ist BC?"], ["|BC|² = {e}² + {w}², |BC| = {s2} cm.", "|BC|² = {e}² + {w}², |BC| = {s2} cm.", "|BC|² = {e}² + {w}², |BC| = {s2} cm."]),
        num(2, "cm²", "w * (u + e)", ["Uçurtmanın kâğıt yüzeyinin alanı kaç cm²'dir?", "What is the area of the kite in cm²?", "Wie groß ist die Fläche des Drachens in cm²?"], ["Alan = |AC| · |BD| : 2 = {=u+e} · {=2*w} : 2 = {=w*(u+e)} cm².", "Area = |AC| · |BD| : 2 = {=u+e} · {=2*w} : 2 = {=w*(u+e)} cm².", "Fläche = |AC| · |BD| : 2 = {=u+e} · {=2*w} : 2 = {=w*(u+e)} cm²."]),
        num(1, "cm", "2 * (s1 + s2)", ["Kenarlara bant yapıştırmak için kaç cm bant gerekir?", "How much tape is needed for the four edges (cm)?", "Wie viel Band braucht man für die vier Kanten (cm)?"], ["2 · ({s1} + {s2}) = {=2*(s1+s2)} cm.", "2 · ({s1} + {s2}) = {=2*(s1+s2)} cm.", "2 · ({s1} + {s2}) = {=2*(s1+s2)} cm."]),
        metin(["ABC ve ADC üçgenlerinin neden eş olduğunu açıklayınız.", "Explain why triangles ABC and ADC are congruent.", "Erkläre, warum die Dreiecke ABC und ADC kongruent sind."],
          ["|AB| = |AD| = {s1} cm ve |CB| = |CD| = {s2} cm'dir (aynı dik kenarlardan aynı hipotenüsler çıkar); [AC] ortak kenardır. Üç kenar karşılıklı eşit olduğundan ABC ≅ ADC (KKK). Bu yüzden [AC] uçurtmanın simetri eksenidir.", "|AB| = |AD| = {s1} cm and |CB| = |CD| = {s2} cm (equal legs give equal hypotenuses); AC is shared. All three sides match, so ABC ≅ ADC (SSS). Hence AC is the axis of symmetry.", "|AB| = |AD| = {s1} cm und |CB| = |CD| = {s2} cm (gleiche Katheten, gleiche Hypotenusen); AC ist gemeinsam. Drei Seiten gleich, also ABC ≅ ADC (SSS). AC ist Symmetrieachse."],
          [["Karşılıklı kenar eşitliklerini gerekçelendirir.", "Justifies the equal sides.", "Begründet die gleichen Seiten."], ["KKK eşlik kuralını adlandırır.", "Names the SSS criterion.", "Nennt das Kongruenzkriterium SSS."]]),
      ] },
    // k3: harita ölçeği
    { vars: { S: { values: [20000, 50000, 100000, 200000, 250000] }, t: { min: 1, max: 6 }, a: "pick(t, 3, 6, 5, 8, 7, 9)", b: "pick(t, 4, 8, 12, 15, 24, 12)", c: "pick(t, 5, 10, 13, 17, 25, 15)", u: "S / 100000" }, where: [],
      text: gir("1 : {S} ölçekli bir haritada üç köyü birleştiren yollar, K köyünde dik açı yapan bir üçgen oluşturuyor. Haritada |KL| = {a} cm, |KM| = {b} cm'dir (şekil).",
        "On a map of scale 1 : {S}, the roads joining three villages form a triangle with a right angle at village K. On the map |KL| = {a} cm and |KM| = {b} cm (figure).",
        "Auf einer Karte im Maßstab 1 : {S} bilden die Straßen zwischen drei Dörfern ein Dreieck mit rechtem Winkel in K. Auf der Karte ist |KL| = {a} cm und |KM| = {b} cm (Abbildung)."),
      parts: [
        num(1, "km", "a * S / 100000", ["K ile L köyleri arasındaki gerçek uzaklık kaç km'dir?", "What is the real distance from K to L in km?", "Wie weit ist es in Wirklichkeit von K nach L (km)?"], ["{a} · {S} cm = {=a*u} km.", "{a} · {S} cm = {=a*u} km.", "{a} · {S} cm = {=a*u} km."], D2),
        num(2, "km", "c * S / 100000", ["L ile M köyleri arasındaki gerçek uzaklık kaç km'dir?", "What is the real distance from L to M in km?", "Wie weit ist es in Wirklichkeit von L nach M (km)?"], ["Haritada |LM|² = {a}² + {b}², |LM| = {c} cm; gerçekte {=c*u} km.", "On the map |LM|² = {a}² + {b}², |LM| = {c} cm; in reality {=c*u} km.", "Auf der Karte |LM|² = {a}² + {b}², |LM| = {c} cm; in Wirklichkeit {=c*u} km."], D2),
        num(2, "km²", "a * b / 2 * (S / 100000) * (S / 100000)", ["Üç köyün sınırladığı bölgenin gerçek alanı kaç km²'dir?", "What is the real area of the triangle in km²?", "Wie groß ist die wirkliche Fläche des Dreiecks in km²?"], ["Kenarlar {=a*u} km ve {=b*u} km: alan {=a*u} · {=b*u} : 2 = {=a*b*u*u/2} km².", "Legs {=a*u} km and {=b*u} km: area {=a*u} · {=b*u} : 2 = {=a*b*u*u/2} km².", "Katheten {=a*u} km und {=b*u} km: Fläche {=a*u} · {=b*u} : 2 = {=a*b*u*u/2} km²."], D2),
        metin(["Alanı hesaplarken haritadaki alanı ölçek çarpanıyla bir kez değil iki kez çarpmak gerekir. Nedenini açıklayınız.", "For areas the scale factor must be applied twice, not once. Explain why.", "Bei Flächen muss man den Maßstabsfaktor zweimal anwenden. Erkläre warum."],
          ["Alan iki uzunluğun çarpımıdır. Benzer şekillerde her iki uzunluk da ölçek çarpanıyla büyür; bu yüzden alan çarpanın karesiyle büyür. Burada 1 cm gerçekte {=u} km olduğundan 1 cm² gerçekte {=u*u} km² olur.", "An area is a product of two lengths. In similar figures both are multiplied by the scale factor, so the area grows with its square. Here 1 cm is {=u} km, so 1 cm² is {=u*u} km².", "Eine Fläche ist ein Produkt zweier Längen. Beide wachsen mit dem Faktor, die Fläche also mit seinem Quadrat. Hier ist 1 cm = {=u} km, also 1 cm² = {=u*u} km²."],
          [["Alanın iki boyuta bağlı olduğunu belirtir.", "Notes that area depends on two lengths.", "Sagt, dass Fläche von zwei Längen abhängt."], ["Alan oranının uzunluk oranının karesi olduğunu söyler.", "States that the area ratio is the square of the length ratio.", "Sagt: Flächenverhältnis = Quadrat des Längenverhältnisses."]]),
      ] },
    // k4: duvar rafı desteği
    { vars: { g: { values: [3, 4, 6, 8, 9, 12] }, p: { min: 1, max: 3 }, q: { min: 2, max: 4 }, a: "3 * g * q / 1", b: "4 * g * q / 1", c: "5 * g * q", ic: "5 * g * p" }, where: ["p < q", "gcd(p, q) == 1", "b <= 120"],
      text: gir("Bir duvar rafını taşıyan dik üçgen biçimli desteğin duvardaki kenarı {a} cm, raftaki kenarı {b} cm'dir. Üçgenin içine, eğik kenara paralel bir takviye çıtası konmuştur; çıta duvar ve raf kenarlarını köşeden {p}/{q} oranında keser (şekil).",
        "A right-triangle shelf bracket has a {a} cm side on the wall and a {b} cm side on the shelf. A brace parallel to the slanted side is fitted inside; it cuts both sides at {p}/{q} of their length from the corner (figure).",
        "Eine rechtwinklige Regalstütze hat eine {a} cm lange Seite an der Wand und eine {b} cm lange am Brett. Innen sitzt eine Leiste parallel zur Schräge, die beide Seiten bei {p}/{q} der Länge ab der Ecke schneidet (Abbildung)."),
      parts: [
        num(1, "cm", "c", ["Desteğin eğik kenarı kaç cm'dir?", "How long is the slanted side (cm)?", "Wie lang ist die Schräge (cm)?"], ["√({a}² + {b}²) = {c} cm.", "√({a}² + {b}²) = {c} cm.", "√({a}² + {b}²) = {c} cm."]),
        num(2, "cm", "5 * g * p", ["Takviye çıtası kaç cm'dir?", "How long is the brace (cm)?", "Wie lang ist die Leiste (cm)?"], ["Benzerlik oranı {p}/{q}: {c} · {p}/{q} = {ic} cm.", "Similarity ratio {p}/{q}: {c} · {p}/{q} = {ic} cm.", "Ähnlichkeitsfaktor {p}/{q}: {c} · {p}/{q} = {ic} cm."]),
        num(2, "cm²", "a * b / 2 * (q * q - p * p) / (q * q)", ["Çıtanın altında kalan yamuk bölgenin alanı kaç cm²'dir?", "What is the area of the trapezoid between the brace and the slanted side (cm²)?", "Wie groß ist die Trapezfläche zwischen Leiste und Schräge (cm²)?"], ["Büyük üçgen {=a*b/2} cm², küçük üçgen bunun {=p*p}/{=q*q} katı; fark {=a*b/2*(q*q-p*p)/(q*q)} cm².", "Large triangle {=a*b/2} cm², small one {=p*p}/{=q*q} of it; difference {=a*b/2*(q*q-p*p)/(q*q)} cm².", "Großes Dreieck {=a*b/2} cm², kleines {=p*p}/{=q*q} davon; Differenz {=a*b/2*(q*q-p*p)/(q*q)} cm²."]),
        metin(["Çıta ile eğik kenarın paralelliğinin hangi benzerliği verdiğini açıklayınız.", "Explain which similarity follows from the brace being parallel to the slanted side.", "Erkläre, welche Ähnlichkeit aus der Parallelität folgt."],
          ["Paralel doğruların kesenlerle yaptığı yöndeş açılar eşittir ve dik açı ortaktır; iki açıları eşit olduğundan küçük üçgen büyük üçgene benzerdir (AA). Benzerlik oranı {p}/{q} olur ve tüm uzunluklar bu oranda küçülür.", "Corresponding angles formed by the parallel lines are equal and the right angle is shared, so the small triangle is similar to the large one (AA) with ratio {p}/{q}; all lengths scale by it.", "Stufenwinkel an Parallelen sind gleich, der rechte Winkel ist gemeinsam: die Dreiecke sind ähnlich (WW) mit Faktor {p}/{q}; alle Längen skalieren so."],
          [["Yöndeş açıların eşitliğini belirtir.", "Mentions equal corresponding angles.", "Nennt gleiche Stufenwinkel."], ["AA benzerliğinden oranın {p}/{q} olduğunu söyler.", "Concludes AA similarity with ratio {p}/{q}.", "Folgert WW-Ähnlichkeit mit Faktor {p}/{q}."]]),
      ] },
    // k5: bahçede orta taban yolu
    { vars: { t: { min: 1, max: 5 }, m: { min: 1, max: 4 }, a: "2 * m * pick(t, 3, 5, 8, 7, 20)", b: "2 * m * pick(t, 4, 12, 15, 24, 21)", c: "2 * m * pick(t, 5, 13, 17, 25, 29)", fiyat: { values: [40, 50, 60, 80, 100] } }, where: ["c <= 100"],
      text: gir("Dik kenarları {a} m ve {b} m, eğik kenarı {c} m olan dik üçgen biçimli bir bahçede, kenarların orta noktaları birleştirilerek yürüyüş yolları yapılıyor (şekil). Ortadaki üçgene çiçek ekilecektir.",
        "A right-triangle garden with legs {a} m and {b} m and hypotenuse {c} m gets paths joining the midpoints of its sides (figure). Flowers go in the middle triangle.",
        "Ein Garten in Form eines rechtwinkligen Dreiecks mit Katheten {a} m und {b} m und Hypotenuse {c} m bekommt Wege zwischen den Seitenmitten (Abbildung). Im mittleren Dreieck kommen Blumen."),
      parts: [
        num(1, "m", "(a + b + c) / 2", ["Yolların toplam uzunluğu kaç m'dir?", "What is the total length of the paths (m)?", "Wie lang sind die Wege insgesamt (m)?"], ["Orta tabanlar kenarların yarısıdır: ({a} + {b} + {c}) : 2 = {=(a+b+c)/2} m.", "Midsegments are half the sides: ({a} + {b} + {c}) : 2 = {=(a+b+c)/2} m.", "Mittellinien sind halbe Seiten: ({a} + {b} + {c}) : 2 = {=(a+b+c)/2} m."]),
        num(2, "m²", "a * b / 8", ["Çiçek ekilecek bölgenin alanı kaç m²'dir?", "What is the flower area (m²)?", "Wie groß ist die Blumenfläche (m²)?"], ["Bahçe {=a*b/2} m²; dört eş üçgenden biri {=a*b/8} m².", "Garden {=a*b/2} m²; one of four congruent triangles {=a*b/8} m².", "Garten {=a*b/2} m²; eines von vier kongruenten Dreiecken {=a*b/8} m²."]),
        num(2, "TL", "(a + b + c) * fiyat", ["Bahçenin çevresine metresi {fiyat} TL olan tel çekilirse kaç TL ödenir?", "If fencing the garden costs {fiyat} TL per metre, how much is paid (TL)?", "Der Zaun kostet {fiyat} TL je Meter. Wie viel kostet der Gartenzaun (TL)?"], ["({a} + {b} + {c}) · {fiyat} = {=(a+b+c)*fiyat} TL.", "({a} + {b} + {c}) · {fiyat} = {=(a+b+c)*fiyat} TL.", "({a} + {b} + {c}) · {fiyat} = {=(a+b+c)*fiyat} TL."]),
        metin(["Yolların bahçeyi neden dört eş üçgene ayırdığını açıklayınız.", "Explain why the paths split the garden into four congruent triangles.", "Erkläre, warum die Wege den Garten in vier kongruente Dreiecke teilen."],
          ["Orta taban, karşısındaki kenara paralel ve onun yarısı uzunluktadır. Bu yüzden dört küçük üçgenin her birinin kenarları bahçe kenarlarının yarıları olan {=a/2} m, {=b/2} m, {=c/2} m'dir. Üç kenarı karşılıklı eşit olduğundan dördü de eştir (KKK).", "A midsegment is parallel to the opposite side and half as long. So each of the four small triangles has sides {=a/2} m, {=b/2} m, {=c/2} m; with all three sides equal they are congruent (SSS).", "Eine Mittellinie ist parallel zur Gegenseite und halb so lang. Jedes der vier Dreiecke hat die Seiten {=a/2} m, {=b/2} m, {=c/2} m; nach SSS sind alle kongruent."],
          [["Orta tabanın paralel ve yarım uzunlukta olduğunu belirtir.", "States midsegment is parallel and half.", "Sagt: Mittellinie parallel und halb so lang."], ["Kenar eşitliğinden eşliği gerekçelendirir.", "Justifies congruence by equal sides.", "Begründet Kongruenz mit gleichen Seiten."]]),
      ] },
  ];
  add({ id: "yazili-mat-9-geometri-proje", type: "yazili", topic: "mat-geometri", level: 2, skills: ["model", "hesap", "gerekce"], parts: PR[0].parts, ...PR[0], scenarios: [{}, ...PR.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 130), x0 = 20, x1 = 296, yb = 100, yt = yb - (x1 - x0) * v.H / v.L; s.add(f.poly([[x0, yb], [x1, yb], [x1, yt]], "liq"), f.line(x0, yb, x1, yt, "ln thick"), f.line(x0, yb, x1, yb, "ln"), f.line(x1, yb, x1, yt, "ln"));
      const xp = x0 + 0.4 * (x1 - x0), yp = yb - 0.4 * (yb - yt); s.add(f.line(xp, yb, xp, yp, "ln"), f.rect(x1 - 10, yb - 10, 10, 10, "thin"));
      s.add(f.dimH(x0, x1, 124, br(f, v.L, "cm")), yaz(f, x1 - 6, yt - 12, br(f, v.H, "cm"), { a: "end" })); return s; },
    (v, f) => f.geoSahne({ w: 300, h: 250, noktalar: { A: [0, v.u], B: [v.w, 0], C: [0, -v.e], D: [-v.w, 0], O: [0, 0] },
      kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], { s: ["A", "C"], kesik: true }, { s: ["B", "D"], kesik: true }], dolgu: [{ p: ["A", "B", "C", "D"], cls: "liq" }],
      acilar: [{ k: ["A", "O", "B"], dik: true, r: 8 }], konum: { O: [-10, 11] } }),
    (v, f) => f.geoSahne({ w: 300, h: 210, pad: 40, noktalar: { K: [0, 0], L: [v.a, 0], M: [0, v.b] }, kenarlar: [["K", "L"], ["L", "M"], ["M", "K"]],
      etiket: [{ s: ["K", "L"], et: br(f, v.a, "cm") }, { s: ["K", "M"], et: br(f, v.b, "cm") }], acilar: [{ k: ["L", "K", "M"], dik: true }] }),
    (v, f) => { const t = v.p / v.q; return f.geoSahne({ w: 310, h: 220, pad: 40, noktalar: { _K: [0, 0], _R: [v.b, 0], _W: [0, -v.a], _P: [v.b * t, 0], _Q: [0, -v.a * t] },
      kenarlar: [["_K", "_R"], ["_R", "_W"], ["_W", "_K"], ["_P", "_Q"]], dolgu: [{ p: ["_P", "_R", "_W", "_Q"], cls: "liq" }],
      etiket: [{ s: ["_K", "_R"], et: br(f, v.b, "cm") }, { s: ["_K", "_W"], et: br(f, v.a, "cm") }], acilar: [{ k: ["_R", "_K", "_W"], dik: true }] }); },
    (v, f) => f.geoSahne({ w: 320, h: 220, pad: 40, noktalar: { C: [0, 0], A: [v.a, 0], B: [0, v.b], _D: [v.a / 2, 0], _E: [0, v.b / 2], _F: [v.a / 2, v.b / 2] },
      kenarlar: [["C", "A"], ["A", "B"], ["B", "C"], ["_D", "_E"], ["_E", "_F"], ["_F", "_D"]], dolgu: [{ p: ["_D", "_E", "_F"], cls: "liq" }],
      etiket: [{ s: ["C", "A"], et: br(f, v.a, "m") }, { s: ["C", "B"], et: br(f, v.b, "m") }, { s: ["A", "B"], et: br(f, v.c, "m") }] }),
  ]);

  // ---------- 3) Katı cisimler: uygulama ----------
  const silindir = (f, s, cx, yb, R, H) => { const ry = R * 0.25;
    s.add(f.path(`M${cx - R},${yb - H} L${cx - R},${yb} a${R},${ry} 0 0 0 ${2 * R},0 L${cx + R},${yb - H}`, "obj"), f.path(`M${cx - R},${yb - H} a${R},${ry} 0 0 0 ${2 * R},0 a${R},${ry} 0 0 0 ${-2 * R},0`, "ln")); };
  const prizma = (f, s, x, y, w, h, d, cls) => { const dx = d * 0.55, dy = d * 0.4;
    s.add(f.poly([[x, y], [x + w, y], [x + w, y - h], [x, y - h]], cls || "obj"), f.poly([[x, y - h], [x + w, y - h], [x + w + dx, y - h - dy], [x + dx, y - h - dy]], "obj"), f.poly([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y - h - dy], [x + w, y - h]], "obj")); };
  add({
    id: "mat-9-kati-orta-iki", topic: "mat-kati", level: 2,
    // k1: su taşmadan atılabilecek küp sayısı
    ...K({ a: { min: 12, max: 30 }, b: { min: 8, max: 20 }, H: { min: 20, max: 40 }, h: { min: 10, max: 35 }, e: { values: [2, 3, 4, 5] }, x: "floor(a * b * (H - h) / (e^3))", d1: "floor(a * b * H / (e^3))", d2: "floor(a * b * h / (e^3))", d3: "floor(a * b / (e * e))", d4: "floor(a * b * (H - h) / (e * e))" }, ["h <= H - 4", "h >= e", "floor(a / e) * floor(b / e) * floor(H / e) >= x", "x <= 500", "x >= 8"], "",
      T("İç ölçüleri {a} cm, {b} cm (taban) ve {H} cm (yükseklik) olan dikdörtgenler prizması biçimli kapta {h} cm yüksekliğinde su vardır (şekil). Ayrıtı {e} cm olan demir küplerden, suyu taşırmadan en çok kaç tanesi tamamen suya batırılabilir?",
        "A rectangular tank with inner base {a} cm × {b} cm and height {H} cm holds water {h} cm deep (figure). What is the largest number of iron cubes with edge {e} cm that can be fully submerged without the water overflowing?",
        "Ein Quadergefäß mit Innenmaßen {a} cm × {b} cm (Boden) und {H} cm Höhe enthält {h} cm hoch Wasser (Abbildung). Wie viele Eisenwürfel mit Kante {e} cm lassen sich höchstens ganz eintauchen, ohne dass Wasser überläuft?"),
      T(["Boş kalan hacim {a} · {b} · ({H} − {h}) = {=a*b*(H-h)} cm³.", "Bir küpün hacmi {e}³ = {=e^3} cm³.", "{=a*b*(H-h)} ÷ {=e^3} bölümünün tam kısmı {x}."],
        ["Free volume {a} · {b} · ({H} − {h}) = {=a*b*(H-h)} cm³.", "One cube has {e}³ = {=e^3} cm³.", "Integer part of {=a*b*(H-h)} ÷ {=e^3}: {x}."],
        ["Freies Volumen {a} · {b} · ({H} − {h}) = {=a*b*(H-h)} cm³.", "Ein Würfel hat {e}³ = {=e^3} cm³.", "Ganzzahliger Teil von {=a*b*(H-h)} ÷ {=e^3}: {x}."])),
    scenarios: [
      {},
      // k2: kartondan silindir
      K({ r: { min: 2, max: 8 }, H: { min: 8, max: 30 }, w: "6 * r", x: "3 * r * r * H", d1: "r * r * H", d2: "3 * w * w * H", d3: "w * H", d4: "12 * r * r * H" }, [], "cm³",
        T("Kenarları {w} cm ve {H} cm olan dikdörtgen karton, {w} cm'lik kenarları taban çemberi olacak biçimde kıvrılıp uçları yapıştırılarak silindirin yan yüzü yapılıyor (şekil). Silindirin hacmi kaç cm³ olur? (π yerine 3 alınız.)",
          "A rectangular card with sides {w} cm and {H} cm is rolled so that the {w} cm edges form the base circles, giving the side surface of a cylinder (figure). What is its volume in cm³? (Take π = 3.)",
          "Ein rechteckiger Karton mit den Seiten {w} cm und {H} cm wird so gerollt, dass die {w} cm langen Kanten die Grundkreise bilden (Abbildung). Welches Volumen hat der Zylinder in cm³? (π = 3)"),
        T(["Taban çevresi {w} cm olduğundan 2 · 3 · r = {w}, r = {r} cm.", "Hacim = 3 · {r}² · {H} = {x} cm³."],
          ["Circumference {w} cm: 2 · 3 · r = {w}, so r = {r} cm.", "Volume = 3 · {r}² · {H} = {x} cm³."],
          ["Umfang {w} cm: 2 · 3 · r = {w}, also r = {r} cm.", "Volumen = 3 · {r}² · {H} = {x} cm³."])),
      // k3: benzer kutular
      K({ t: { min: 1, max: 6 }, p: "pick(t, 2, 1, 3, 2, 1, 3)", q: "pick(t, 3, 2, 4, 5, 3, 5)", m: { min: 1, max: 9 }, V: "10 * m * p^3", h1: "3 * p", h2: "3 * q", x: "10 * m * q^3", d1: "V * q / p", d2: "V * q * q / (p * p)", d3: "V * 3 * q / p", d4: "V * (q^3 - p^3) / p^3" }, [], "mL",
        T("Benzer iki konserve kutusundan küçüğünün yüksekliği {h1} cm ve {V} mL sıvı alır. Büyüğünün yüksekliği {h2} cm'dir (şekil). Büyük kutu kaç mL sıvı alır?",
          "Of two similar cans, the small one is {h1} cm tall and holds {V} mL. The large one is {h2} cm tall (figure). How many mL does the large can hold?",
          "Von zwei ähnlichen Dosen ist die kleine {h1} cm hoch und fasst {V} mL. Die große ist {h2} cm hoch (Abbildung). Wie viele mL fasst die große?"),
        T(["Uzunluk oranı {h2} : {h1} = {q} : {p}.", "Benzer cisimlerde hacim oranı uzunluk oranının küpüdür: {=q^3} : {=p^3}.", "{V} · {=q^3} ÷ {=p^3} = {x} mL."],
          ["Length ratio {h2} : {h1} = {q} : {p}.", "Volumes of similar solids go with the cube: {=q^3} : {=p^3}.", "{V} · {=q^3} ÷ {=p^3} = {x} mL."],
          ["Längenverhältnis {h2} : {h1} = {q} : {p}.", "Volumina ähnlicher Körper gehen mit der dritten Potenz: {=q^3} : {=p^3}.", "{V} · {=q^3} ÷ {=p^3} = {x} mL."])),
      // k4: boyanan prizmada bilinmeyen ayrıt
      K({ a: { min: 4, max: 8 }, b: { min: 4, max: 8 }, c: { min: 4, max: 12 }, N: "(a - 2) * (b - 2) * (c - 2)", x: "c", d1: "c - 2", d2: "c - 1", d3: "c + 2", d4: "floor(N / (a * b)) + 2" }, [], "",
        T("Birim küplerden, ayrıtları {a}, {b} ve h birim olan bir dikdörtgenler prizması yapılıp bütün dış yüzü boyanıyor (şekil). Küpler ayrılınca hiçbir yüzü boyalı olmayan {N} küp olduğu görülüyor. h kaçtır?",
          "A rectangular prism with edges {a}, {b} and h units is built from unit cubes and painted all over (figure). After taking it apart, {N} cubes have no painted face. What is h?",
          "Aus Einheitswürfeln wird ein Quader mit den Kanten {a}, {b} und h gebaut und außen ganz bemalt (Abbildung). Nach dem Zerlegen sind {N} Würfel ohne Farbe. Wie groß ist h?"),
        T(["Boyasız küpler içteki ({a} − 2) × ({b} − 2) × (h − 2) prizmasını oluşturur.", "{=(a-2)*(b-2)} · (h − 2) = {N}, h − 2 = {=c-2}.", "h = {x}."],
          ["The unpainted cubes form the inner ({a} − 2) × ({b} − 2) × (h − 2) block.", "{=(a-2)*(b-2)} · (h − 2) = {N}, h − 2 = {=c-2}.", "h = {x}."],
          ["Die unbemalten Würfel bilden den inneren Quader ({a} − 2) × ({b} − 2) × (h − 2).", "{=(a-2)*(b-2)} · (h − 2) = {N}, h − 2 = {=c-2}.", "h = {x}."])),
      // k5: boruyla havuz doldurma
      K({ a: { values: [40, 50, 60, 80, 90] }, b: { values: [30, 40, 45, 60] }, h: { values: [20, 30, 36, 45, 50] }, r: { values: [1, 2] }, v: { values: [10, 20, 30, 50, 100] }, V: "a * b * h", x: "V / (3 * r * r * v)", d1: "V / (r * r * v)", d2: "V / (6 * r * v)", d3: "V / (12 * r * r * v)", d4: "V / (3 * r * r)" }, ["V % (3 * r * r * v) == 0", "x <= 1200", "x >= 20"], "s",
        T("İç yarıçapı {r} cm olan bir borudan su {v} cm/s hızla akıyor ve ölçüleri {a} cm × {b} cm × {h} cm olan boş dikdörtgenler prizması kaba doluyor (şekil). Kap kaç saniyede dolar? (π yerine 3 alınız.)",
          "Water flows at {v} cm/s through a pipe with inner radius {r} cm into an empty rectangular tank measuring {a} cm × {b} cm × {h} cm (figure). How many seconds does it take to fill the tank? (Take π = 3.)",
          "Wasser fließt mit {v} cm/s durch ein Rohr mit Innenradius {r} cm in ein leeres Quaderbecken von {a} cm × {b} cm × {h} cm (Abbildung). Nach wie vielen Sekunden ist es voll? (π = 3)"),
        T(["Kabın hacmi {a} · {b} · {h} = {V} cm³.", "Bir saniyede akan su, yarıçapı {r} cm, boyu {v} cm olan silindirdir: 3 · {r}² · {v} = {=3*r*r*v} cm³.", "Süre {V} ÷ {=3*r*r*v} = {x} s."],
          ["Tank volume {a} · {b} · {h} = {V} cm³.", "Per second a cylinder of radius {r} cm and length {v} cm flows out: 3 · {r}² · {v} = {=3*r*r*v} cm³.", "Time {V} ÷ {=3*r*r*v} = {x} s."],
          ["Beckenvolumen {a} · {b} · {h} = {V} cm³.", "Pro Sekunde fließt ein Zylinder mit Radius {r} cm und Länge {v} cm: 3 · {r}² · {v} = {=3*r*r*v} cm³.", "Zeit {V} ÷ {=3*r*r*v} = {x} s."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 180), k = Math.min(170 / v.a, 120 / v.H, 150 / v.b), W = v.a * k, H = v.H * k, D = v.b * k * 0.5, x = 40, y = 158, hw = v.h * k;
      s.add(f.rect(x, y - hw, W, hw, "liq"), f.rect(x, y - H, W, H, "ln"), f.line(x, y - H, x + D, y - H - D * 0.6, "ln"), f.line(x + W, y - H, x + W + D, y - H - D * 0.6, "ln"), f.line(x + D, y - H - D * 0.6, x + W + D, y - H - D * 0.6, "ln"), f.line(x + W, y, x + W + D, y - D * 0.6, "ln"), f.line(x + W + D, y - D * 0.6, x + W + D, y - H - D * 0.6, "ln"));
      s.add(yaz(f, x + W / 2, y + 14, br(f, v.a, "cm")), yaz(f, x + W + D + 30, y - H / 2, br(f, v.H, "cm")), yaz(f, x + W / 2, y - hw / 2, L(f, "su " + v.h + " cm", "water " + v.h + " cm", "Wasser " + v.h + " cm")), yaz(f, x + W + D / 2 + 26, y - D * 0.3 + 6, br(f, v.b, "cm")));
      return s; },
    (v, f) => { const s = f.svg(320, 150), k = Math.min(140 / v.w, 100 / v.H), W = v.w * k, H = v.H * k;
      s.add(f.rect(56, 122 - H, W, H, "obj"), yaz(f, 56 + W / 2, 138, br(f, v.w, "cm")), yaz(f, 26, 122 - H / 2, br(f, v.H, "cm")));
      s.add(f.arrow(56 + W + 10, 72, 56 + W + 40, 72, "ln", 8)); silindir(f, s, 268, 122, W / (2 * Math.PI), H); return s; },
    (v, f) => { const s = f.svg(320, 180), yb = 152, H2 = 120, H1 = H2 * v.p / v.q, R2 = 44, R1 = R2 * v.p / v.q;
      silindir(f, s, 80, yb, R1, H1); silindir(f, s, 220, yb, R2, H2);
      s.add(f.dimV(80 + R1 + 18, yb - H1, yb, "", false), yaz(f, 80 + R1 + 30, yb - H1 / 2, br(f, v.h1, "cm"), { a: "start" }), f.dimV(220 + R2 + 18, yb - H2, yb, "", false), yaz(f, 220 + R2 + 28, yb - H2 / 2, br(f, v.h2, "cm"), { a: "start" }), yaz(f, 80, yb + 22, br(f, v.V, "mL"), { cls: "b" }), yaz(f, 220, yb + 22, "?", { cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 180), k = Math.min(150 / v.a, 150 / v.b, 22), W = v.a * k, D = v.b * k, x = 40, H = 80; prizma(f, s, x, 150, W, H, D);
      s.add(yaz(f, x + W / 2, 166, L(f, v.a + " birim", v.a + " units", v.a + " Einh.")), yaz(f, x + W + D * 0.28 + 30, 150 - D * 0.2 + 8, L(f, v.b + " birim", v.b + " units", v.b + " Einh.")), yaz(f, x - 18, 110, "h", { size: 16, cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 180), x = 96, y = 160, k = Math.min(130 / v.a, 76 / v.h, 110 / v.b), W = v.a * k, H = v.h * k, D = v.b * k; prizma(f, s, x, y, W, H, D, "obj");
      s.add(f.rect(10, 20, 100, 16, "obj"), f.rect(98, 20, 16, 34, "obj"), f.arrow(106, 56, 106, 74, "acc", 8), yaz(f, 58, 12, L(f, "boru: r = " + v.r + " cm", "pipe: r = " + v.r + " cm", "Rohr: r = " + v.r + " cm")), yaz(f, 58, 50, br(f, v.v, "cm/s")));
      s.add(yaz(f, x + W / 2, y + 12, br(f, v.a, "cm")), yaz(f, x + W + D * 0.28 + 30, y - D * 0.2 + 8, br(f, v.b, "cm")), yaz(f, x - 26, y - H / 2, br(f, v.h, "cm"))); return s; },
  ]);
})();
