// MATEMATİK · 9. ve 10. sınıf (Maarif MAT.9 Geometri, MAT.10 Sayma ve Cebir): üçgende ve çokgende dış açılar; kurul ve
// ekip seçimlerinde kombinasyon; alan bilgisiyle kurulan ikinci dereceden denklem problemleri (şekilli) (#288). Kalıplar
// TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli
// vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-dis-aci-komite-alan.js üçgeni koordinatlarla kurup açıları ölçerek, kurulları tek tek
// listeleyerek ve uzunlukları tam sayılarla deneyerek bağımsız olarak hesaplar.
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
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  // üçgen ABC, BC doğrultusu C'den uzatılmış; açı yazıları
  const TA = [120, 30], TB = [40, 160], TC = [210, 160];
  const ucgen = (f, o = {}) => {
    const s = f.svg(320, 190);
    s.add(f.poly([TA, TB, TC], "liq"), f.poly([TA, TB, TC], "ln thick"));
    if (o.uzatC) s.add(f.line(TC[0], TC[1], 300, 160, "ln"), f.text(TC[0] + 26, TC[1] - 8, o.uzatC, { size: 12, cls: "b", halo: true, a: "start" }));
    if (o.uzatB) s.add(f.line(TB[0], TB[1], 10, 160, "ln"));
    if (o.uzatA) s.add(f.line(TA[0], TA[1], TA[0] - 34, TA[1] - 30, "ln"), f.text(TA[0] - 6, TA[1] - 12, o.uzatA, { size: 12, cls: "b", halo: true, a: "end" }));
    if (o.uzatB2) s.add(f.text(TB[0] - 8, TB[1] - 12, o.uzatB2, { size: 12, cls: "b", halo: true, a: "end" }));
    s.add(f.text(TA[0], TA[1] - 8, "A", { cls: "b" }), f.text(TB[0] - 4, TB[1] + 16, "B", { cls: "b" }), f.text(TC[0], TC[1] + 16, "C", { cls: "b" }));
    if (o.a) s.add(f.text(TA[0] + 4, TA[1] + 30, o.a, { size: 12, cls: "b", halo: true }));
    if (o.b) s.add(f.text(TB[0] + 30, TB[1] - 10, o.b, { size: 12, cls: "b", halo: true }));
    if (o.c) s.add(f.text(TC[0] - 26, TC[1] - 10, o.c, { size: 12, cls: "b", halo: true }));
    if (o.esit) s.add(f.text((TA[0] + TB[0]) / 2 - 12, (TA[1] + TB[1]) / 2, "|", { size: 12, cls: "b" }), f.text((TA[0] + TC[0]) / 2 + 12, (TA[1] + TC[1]) / 2, "|", { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 184, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // düzgün çokgen ve bir dış açı
  const cokgen = (f, n, o = {}) => {
    const s = f.svg(320, 210), g = Math.min(n, 12), cx = 150, cy = 112, R = 66, P = [];
    for (let i = 0; i < g; i++) { const a = -Math.PI / 2 + (2 * Math.PI * i) / g; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    s.add(f.poly(P, "liq"), f.poly(P, "ln thick"));
    const [p0, p1] = [P[0], P[1]], dx = p0[0] - p1[0], dy = p0[1] - p1[1];
    s.add(f.line(p0[0], p0[1], p0[0] + dx * 0.7, p0[1] + dy * 0.7, "dash"), f.text(p0[0] + 8, p0[1] - 6, o.et, { size: 12, cls: "b", halo: true, a: "start" }));
    if (o.alt) s.add(f.text(160, 204, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // kişiler: iki grup, seçim kutusu
  const kisiler = (f, m, b, k, o = {}) => {
    const s = f.svg(320, 170), gm = Math.min(m, 10), gb = Math.min(b, 10);
    for (let i = 0; i < gm; i++) s.add(f.circle(24 + i * 26, 40, 9, "liq2"), f.circle(24 + i * 26, 40, 9, "ln"));
    for (let i = 0; i < gb; i++) s.add(f.circle(24 + i * 26, 74, 9, "liq3"), f.circle(24 + i * 26, 74, 9, "ln"));
    if (m > gm) s.add(f.text(24 + gm * 26, 44, "…", { size: 13 }));
    if (b > gb) s.add(f.text(24 + gb * 26, 78, "…", { size: 13 }));
    s.add(f.rect(30, 104, 260, 36, "ghost", 8), f.rect(30, 104, 260, 36, "dash", 8), f.text(160, 126, k, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 160, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // dikdörtgen ve iç dikdörtgen (yol ya da çerçeve)
  const dikd = (f, o) => {
    const s = f.svg(320, 190), x = 60, y = 30, w = 200, h = 120;
    s.add(f.rect(x, y, w, h, o.dis ? "liq3" : "liq"), f.rect(x, y, w, h, "ln thick"));
    if (o.ic) s.add(f.rect(x + 18, y + 18, w - 36, h - 36, "liq"), f.rect(x + 18, y + 18, w - 36, h - 36, "ln"));
    if (o.alan) s.add(f.text(x + w / 2, y + h / 2 + 4, o.alan, { size: 12, cls: "b", halo: true }));
    if (o.alt1) s.add(f.text(x + w / 2, y + h + 18, o.alt1, { size: 12, cls: "b" }));
    if (o.yan) s.add(f.text(x - 8, y + h / 2 + 4, o.yan, { size: 12, cls: "b", a: "end" }));
    if (o.serit) s.add(f.text(x + 9, y + 12, o.serit, { size: 10, cls: "b", halo: true }));
    if (o.alt) s.add(f.text(160, 184, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // dik üçgen
  const dik = (f, o) => {
    const s = f.svg(320, 180), A = [60, 150], B = [250, 150], C = [60, 40];
    s.add(f.poly([A, B, C], "liq"), f.poly([A, B, C], "ln thick"), f.polyline([[60, 138], [72, 138], [72, 150]], "thin"));
    s.add(f.text(155, 168, o.taban, { size: 12, cls: "b" }), f.text(52, 98, o.yuk, { size: 12, cls: "b", a: "end" }), f.text(150, 112, o.alan, { size: 12, cls: "b", halo: true }));
    return s;
  };

  const SEKIL = {
    "mat-9-ucgen-dis-aci": [
      (v, f) => ucgen(f, { a: v.A + "°", b: v.B + "°", uzatC: "?" }),
      (v, f) => ucgen(f, { a: v.A + "°", b: "?", uzatC: v.E + "°" }),
      (v, f) => cokgen(f, v.n, { et: v.e + "°", alt: L(f, "düzgün çokgen: kaç kenar?", "regular polygon: how many sides?", "regelmäßiges Vieleck: wie viele Seiten?") }),
      (v, f) => ucgen(f, { uzatA: v.EA + "°", uzatB: true, uzatB2: v.EB + "°", c: "?" }),
      (v, f) => ucgen(f, { esit: true, uzatC: v.e + "°", a: "?", alt: L(f, "|AB| = |AC|", "AB = AC", "AB = AC") }),
    ],
    "mat-10-komite-secim": [
      (v, f) => kisiler(f, v.n, 0, L(f, v.k + " kişilik kurul", v.k + "-person committee", v.k + "er-Gremium"), { alt: v.n + L(f, " aday", " candidates", " Kandidaten") }),
      (v, f) => kisiler(f, v.m, v.b, L(f, "2 kız + 2 erkek", "2 girls + 2 boys", "2 Mädchen + 2 Jungen"), { alt: v.m + L(f, " kız, ", " girls, ", " Mädchen, ") + v.b + L(f, " erkek", " boys", " Jungen") }),
      (v, f) => kisiler(f, v.m, v.b, L(f, "3 kişi, en az 1 kız", "3 people, at least 1 girl", "3 Personen, mind. 1 Mädchen"), { alt: v.m + L(f, " kız, ", " girls, ", " Mädchen, ") + v.b + L(f, " erkek", " boys", " Jungen") }),
      (v, f) => kisiler(f, v.n, 0, L(f, "başkan + sekreter + 2 üye", "chair + secretary + 2 members", "Vorsitz + Schriftführung + 2"), { alt: v.n + L(f, " kişi", " people", " Personen") }),
      (v, f) => kisiler(f, v.n - 2, 2, L(f, v.k + " kişi, ikisi birlikte değil", v.k + " people, not both", v.k + " Personen, nicht beide"), { alt: L(f, "alt sıradaki iki kişi aynı kurulda olamaz", "the two people in the lower row cannot both be chosen", "die zwei Personen unten nicht zusammen") }),
    ],
    "mat-10-alan-denklem": [
      (v, f) => dikd(f, { alan: L(f, "alan " + v.A + " m²", "area " + v.A + " m²", "Fläche " + v.A + " m²"), alt1: "x + " + v.r, yan: "x" }),
      (v, f) => dikd(f, { ic: true, dis: true, alan: "?", serit: "1 m", alt: L(f, "toplam alan " + v.T + " m²", "total area " + v.T + " m²", "Gesamtfläche " + v.T + " m²") }),
      (v, f) => dikd(f, { alan: L(f, "alan " + v.A, "area " + v.A, "Fläche " + v.A), alt1: "?", alt: L(f, "çevre " + v.P + " cm", "perimeter " + v.P + " cm", "Umfang " + v.P + " cm") }),
      (v, f) => dikd(f, { ic: true, dis: true, alan: v.a + " × " + v.b, serit: "x", alt: L(f, "çerçeveyle alan " + v.T + " cm²", "area with frame " + v.T + " cm²", "Fläche mit Rahmen " + v.T + " cm²") }),
      (v, f) => dik(f, { taban: "x + " + v.d, yuk: "x", alan: L(f, "alan " + v.A, "area " + v.A, "Fläche " + v.A) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const DER = { tr: "derece", en: "degrees", de: "Grad" };

  // ---------- 1) Dış açı ----------
  add({
    id: "mat-9-ucgen-dis-aci", topic: "mat-geometri", level: 1,
    ...K({ a5: { min: 6, max: 16 }, b5: { min: 6, max: 16 }, A: "5 * a5", B: "5 * b5", x: "A + B", d1: "180 - A - B", d2: "180 - A", d3: "A + B - 10", d4: "2 * A" }, ["A != B"],
      T("Şekildeki ABC üçgeninde m(A) = {A}°, m(B) = {B}° ve [BC] kenarı C'den uzatılmıştır. C köşesindeki dış açı kaç derecedir?",
        "In triangle ABC in the figure, angle A = {A}°, angle B = {B}°, and side BC is extended beyond C. What is the exterior angle at C, in degrees?",
        "Im Dreieck ABC der Abbildung ist Winkel A = {A}° und Winkel B = {B}°; die Seite BC ist über C hinaus verlängert. Wie groß ist der Außenwinkel bei C, in Grad?"),
      S(["Bir dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir.", "Dış açı = {A}° + {B}°.", "Dış açı = {x}°."],
        ["An exterior angle equals the sum of the two interior angles not next to it.", "Exterior angle = {A}° + {B}°.", "Exterior angle = {x}°."],
        ["Ein Außenwinkel ist gleich der Summe der beiden nicht anliegenden Innenwinkel.", "Außenwinkel = {A}° + {B}°.", "Außenwinkel = {x}°."]), { unit: DER }),
    // Kurgular: dış açı toplamı, dış açıdan iç açı, düzgün çokgenin kenar sayısı, iki dış açıdan üçüncü iç açı, ikizkenar üçgende tepe açısı
    scenarios: [
      {},
      K({ a5: { min: 6, max: 16 }, b5: { min: 6, max: 16 }, A: "5 * a5", B: "5 * b5", E: "A + B", x: "B", d1: "180 - E", d2: "E - 90", d3: "A", d4: "B + 10" }, ["A != B", "E < 170"],
        T("Şekildeki ABC üçgeninde m(A) = {A}° ve C köşesindeki dış açı {E}°'dir. m(B) kaç derecedir?",
          "In triangle ABC in the figure, angle A = {A}° and the exterior angle at C is {E}°. What is angle B, in degrees?",
          "Im Dreieck ABC der Abbildung ist Winkel A = {A}°, der Außenwinkel bei C ist {E}°. Wie groß ist Winkel B, in Grad?"),
        S(["C'deki dış açı = m(A) + m(B).", "{E}° = {A}° + m(B).", "m(B) = {x}°."],
          ["The exterior angle at C = angle A + angle B.", "{E}° = {A}° + B.", "B = {x}°."],
          ["Außenwinkel bei C = Winkel A + Winkel B.", "{E}° = {A}° + B.", "B = {x}°."]), { unit: DER }),
      K({ i: { min: 1, max: 7 }, n: "pick(i, 5, 6, 8, 9, 10, 12, 15)", e: "360 / n", x: "n", d1: "n + 2", d2: "n + 1", d3: "n - 1", d4: "2 * n" }, [],
        T("Bir düzgün çokgenin her dış açısı {e}°'dir (şekil). Bu çokgenin kaç kenarı vardır?",
          "Each exterior angle of a regular polygon is {e}° (figure). How many sides does it have?",
          "Jeder Außenwinkel eines regelmäßigen Vielecks ist {e}° (Abbildung). Wie viele Seiten hat es?"),
        S(["Bir çokgenin dış açılarının toplamı 360°'dir.", "Düzgün çokgende dış açılar eşittir: n · {e}° = 360°.", "n = {x}."],
          ["The exterior angles of a polygon add up to 360°.", "In a regular polygon they are equal: n · {e}° = 360°.", "n = {x}."],
          ["Die Außenwinkel eines Vielecks ergeben zusammen 360°.", "Im regelmäßigen Vieleck sind sie gleich: n · {e}° = 360°.", "n = {x}."]), { unit: { tr: "kenar", en: "sides", de: "Seiten" } }),
      K({ ea: { min: 20, max: 32 }, eb: { min: 20, max: 32 }, EA: "5 * ea", EB: "5 * eb", x: "EA + EB - 180", d1: "360 - EA - EB", d2: "540 - EA - EB", d3: "x + 10", d4: "x + 20" }, ["EA + EB > 200", "EA != EB"],
        T("Şekildeki ABC üçgeninde A köşesindeki dış açı {EA}°, B köşesindeki dış açı {EB}°'dir. m(C) kaç derecedir?",
          "In triangle ABC in the figure, the exterior angle at A is {EA}° and the exterior angle at B is {EB}°. What is angle C, in degrees?",
          "Im Dreieck ABC der Abbildung ist der Außenwinkel bei A {EA}° und bei B {EB}°. Wie groß ist Winkel C, in Grad?"),
        S(["İç açılar: m(A) = 180° − {EA}° = {=180-EA}°, m(B) = 180° − {EB}° = {=180-EB}°.", "m(C) = 180° − {=180-EA}° − {=180-EB}°.", "m(C) = {x}°."],
          ["Interior angles: A = 180° − {EA}° = {=180-EA}°, B = 180° − {EB}° = {=180-EB}°.", "C = 180° − {=180-EA}° − {=180-EB}°.", "C = {x}°."],
          ["Innenwinkel: A = 180° − {EA}° = {=180-EA}°, B = 180° − {EB}° = {=180-EB}°.", "C = 180° − {=180-EA}° − {=180-EB}°.", "C = {x}°."]), { unit: DER, level: 2 }),
      K({ e5: { min: 19, max: 34 }, e: "5 * e5", x: "2 * e - 180", d1: "180 - e", d2: "e - 90", d3: "360 - 2 * e", d4: "x + 10" }, [],
        T("Şekildeki ABC üçgeninde |AB| = |AC| ve C köşesindeki dış açı {e}°'dir. m(A) kaç derecedir?",
          "In triangle ABC in the figure, AB = AC and the exterior angle at C is {e}°. What is angle A, in degrees?",
          "Im Dreieck ABC der Abbildung ist AB = AC, und der Außenwinkel bei C ist {e}°. Wie groß ist Winkel A, in Grad?"),
        S(["m(C) = 180° − {e}° = {=180-e}°; ikizkenar üçgende m(B) = m(C).", "m(A) = 180° − 2 · {=180-e}°.", "m(A) = {x}°."],
          ["C = 180° − {e}° = {=180-e}°; in an isosceles triangle B = C.", "A = 180° − 2 · {=180-e}°.", "A = {x}°."],
          ["C = 180° − {e}° = {=180-e}°; im gleichschenkligen Dreieck ist B = C.", "A = 180° − 2 · {=180-e}°.", "A = {x}°."]), { unit: DER, level: 2 }),
    ],
  });

  // ---------- 2) Kurul seçimi ----------
  const YOL = { tr: "farklı seçim", en: "ways", de: "Möglichkeiten" };
  add({
    id: "mat-10-komite-secim", topic: "mat-olasilik", grade: 10, level: 1,
    ...K({ n: { min: 6, max: 14 }, k: { min: 2, max: 4 }, x: "comb(n, k)", d1: "perm(n, k)", d2: "n * k", d3: "comb(n, k - 1)", d4: "comb(n, k) + n" }, [],
      T("{n} aday arasından {k} kişilik bir okul kurulu seçilecektir (şekil). Kurul kaç farklı biçimde oluşturulabilir?",
        "A school committee of {k} is to be chosen from {n} candidates (figure). In how many different ways can it be formed?",
        "Aus {n} Kandidaten wird ein Schulgremium mit {k} Personen gewählt (Abbildung). Auf wie viele Arten kann es gebildet werden?"),
      S(["Kurulda görev ayrımı yoktur; sıra önemsizdir.", "Seçim sayısı C({n}, {k}).", "C({n}, {k}) = {x}."],
        ["The members have no separate roles, so order does not matter.", "Number of choices C({n}, {k}).", "C({n}, {k}) = {x}."],
        ["Es gibt keine getrennten Rollen; die Reihenfolge zählt nicht.", "Anzahl C({n}, {k}).", "C({n}, {k}) = {x}."]), { unit: YOL }),
    // Kurgular: düz kurul, iki gruptan belirli sayıda, en az bir kız, görevli seçim, iki kişinin birlikte olmaması
    scenarios: [
      {},
      K({ m: { min: 3, max: 8 }, b: { min: 3, max: 8 }, x: "comb(m, 2) * comb(b, 2)", d1: "comb(m + b, 4)", d2: "comb(m, 2) + comb(b, 2)", d3: "m * b", d4: "x + m * b" }, ["m != b"],
        T("Bir sınıftaki {m} kız ve {b} erkek öğrenci arasından 2 kız ve 2 erkekten oluşan 4 kişilik bir proje ekibi seçilecektir (şekil). Kaç farklı ekip kurulabilir?",
          "From {m} girls and {b} boys in a class, a project team of 2 girls and 2 boys is to be chosen (figure). How many different teams are possible?",
          "Aus {m} Mädchen und {b} Jungen einer Klasse wird ein Projektteam aus 2 Mädchen und 2 Jungen gewählt (Abbildung). Wie viele verschiedene Teams sind möglich?"),
        S(["Kızlar: C({m}, 2) = {=comb(m,2)}.", "Erkekler: C({b}, 2) = {=comb(b,2)}.", "Ekip sayısı = {=comb(m,2)} · {=comb(b,2)} = {x}."],
          ["Girls: C({m}, 2) = {=comb(m,2)}.", "Boys: C({b}, 2) = {=comb(b,2)}.", "Teams = {=comb(m,2)} · {=comb(b,2)} = {x}."],
          ["Mädchen: C({m}, 2) = {=comb(m,2)}.", "Jungen: C({b}, 2) = {=comb(b,2)}.", "Teams = {=comb(m,2)} · {=comb(b,2)} = {x}."]), { unit: YOL }),
      K({ m: { min: 2, max: 7 }, b: { min: 3, max: 8 }, x: "comb(m + b, 3) - comb(b, 3)", d1: "comb(m + b, 3)", d2: "m * comb(m + b - 1, 2)", d3: "comb(m, 3)", d4: "x - m" }, ["m != b"],
        T("{m} kız ve {b} erkek arasından 3 kişilik bir temsilci grubu seçilecek ve grupta en az bir kız bulunacaktır (şekil). Kaç farklı grup seçilebilir?",
          "A group of 3 representatives is to be chosen from {m} girls and {b} boys, with at least one girl (figure). How many different groups can be chosen?",
          "Aus {m} Mädchen und {b} Jungen wird eine Dreiergruppe gewählt, mit mindestens einem Mädchen (Abbildung). Wie viele verschiedene Gruppen sind möglich?"),
        S(["Tüm üçlü gruplar: C({=m+b}, 3) = {=comb(m+b,3)}.", "Hiç kız olmayanlar: C({b}, 3) = {=comb(b,3)}.", "En az bir kızlı = {=comb(m+b,3)} − {=comb(b,3)} = {x}."],
          ["All groups of 3: C({=m+b}, 3) = {=comb(m+b,3)}.", "Groups with no girl: C({b}, 3) = {=comb(b,3)}.", "At least one girl = {=comb(m+b,3)} − {=comb(b,3)} = {x}."],
          ["Alle Dreiergruppen: C({=m+b}, 3) = {=comb(m+b,3)}.", "Ohne Mädchen: C({b}, 3) = {=comb(b,3)}.", "Mindestens ein Mädchen = {=comb(m+b,3)} − {=comb(b,3)} = {x}."]), { unit: YOL, level: 2 }),
      K({ n: { min: 5, max: 10 }, x: "n * (n - 1) * comb(n - 2, 2)", d1: "comb(n, 4)", d2: "perm(n, 4)", d3: "n * (n - 1) * (n - 2)", d4: "x / 2" }, [],
        T("{n} kişilik bir kulüpten bir başkan, bir sekreter ve görevi olmayan 2 üye seçilecektir (şekil). Bu seçim kaç farklı biçimde yapılabilir?",
          "From a club of {n} people, a chair, a secretary and 2 members without roles are to be chosen (figure). In how many different ways can this be done?",
          "Aus einem Verein mit {n} Personen werden ein Vorsitz, eine Schriftführung und 2 Mitglieder ohne Amt gewählt (Abbildung). Auf wie viele Arten geht das?"),
        S(["Başkan {n}, sekreter {=n-1} biçimde seçilir.", "Kalan {=n-2} kişiden 2 üye: C({=n-2}, 2) = {=comb(n-2,2)}.", "Toplam = {n} · {=n-1} · {=comb(n-2,2)} = {x}."],
          ["The chair can be chosen in {n} ways, the secretary in {=n-1}.", "2 members from the remaining {=n-2}: C({=n-2}, 2) = {=comb(n-2,2)}.", "Total = {n} · {=n-1} · {=comb(n-2,2)} = {x}."],
          ["Vorsitz auf {n}, Schriftführung auf {=n-1} Arten.", "2 Mitglieder aus den übrigen {=n-2}: C({=n-2}, 2) = {=comb(n-2,2)}.", "Gesamt = {n} · {=n-1} · {=comb(n-2,2)} = {x}."]), { unit: YOL, level: 2 }),
      K({ n: { min: 6, max: 12 }, k: { min: 3, max: 4 }, x: "comb(n, k) - comb(n - 2, k - 2)", d1: "comb(n, k)", d2: "comb(n - 2, k)", d3: "comb(n - 2, k - 2)", d4: "x + 1" }, [],
        T("{n} kişi arasından {k} kişilik bir kurul seçilecektir; ancak belirli iki kişi aynı kurulda birlikte yer alamaz (şekil). Kaç farklı kurul seçilebilir?",
          "A committee of {k} is to be chosen from {n} people, but two particular people cannot both be on it (figure). How many different committees can be chosen?",
          "Aus {n} Personen wird ein Gremium mit {k} Personen gewählt; zwei bestimmte Personen dürfen nicht beide hinein (Abbildung). Wie viele verschiedene Gremien sind möglich?"),
        S(["Kısıtsız seçim: C({n}, {k}) = {=comb(n,k)}.", "İkisinin birlikte olduğu kurullar: C({=n-2}, {=k-2}) = {=comb(n-2,k-2)}.", "İstenen = {=comb(n,k)} − {=comb(n-2,k-2)} = {x}."],
          ["Without the rule: C({n}, {k}) = {=comb(n,k)}.", "Committees with both of them: C({=n-2}, {=k-2}) = {=comb(n-2,k-2)}.", "Wanted = {=comb(n,k)} − {=comb(n-2,k-2)} = {x}."],
          ["Ohne Regel: C({n}, {k}) = {=comb(n,k)}.", "Gremien mit beiden: C({=n-2}, {=k-2}) = {=comb(n-2,k-2)}.", "Gesucht = {=comb(n,k)} − {=comb(n-2,k-2)} = {x}."]), { unit: YOL, level: 2 }),
    ],
  });

  // ---------- 3) Alanla kurulan denklemler ----------
  add({
    id: "mat-10-alan-denklem", topic: "mat-cebir", grade: 10, level: 2,
    ...K({ w: { min: 3, max: 20 }, r: { min: 1, max: 10 }, A: "w * (w + r)", x: "w", d1: "w + r", d2: "A / 2", d3: "w + 1", d4: "w - 1" }, ["w > 1"],
      T("Dikdörtgen biçimindeki bir bahçenin uzun kenarı kısa kenarından {r} m fazladır ve bahçenin alanı {A} m²'dir (şekil). Bahçenin kısa kenarı kaç m'dir?",
        "A rectangular garden is {r} m longer than it is wide, and its area is {A} m² (figure). How wide is the garden, in m?",
        "Ein rechteckiger Garten ist {r} m länger als breit und hat {A} m² Fläche (Abbildung). Wie breit ist der Garten, in m?"),
      S(["Kısa kenar x olsun: x · (x + {r}) = {A}.", "x² + {r}x − {A} = 0.", "Pozitif kök x = {x} m."],
        ["Let the width be x: x · (x + {r}) = {A}.", "x² + {r}x − {A} = 0.", "The positive root is x = {x} m."],
        ["Breite x: x · (x + {r}) = {A}.", "x² + {r}x − {A} = 0.", "Die positive Lösung ist x = {x} m."]), { unit: "m" }),
    // Kurgular: kenar farkı ve alan, çevresindeki yol, çevre ve alandan kenar, fotoğraf çerçevesinin eni, dik üçgenin dik kenarı
    scenarios: [
      {},
      K({ sk: { min: 4, max: 20 }, T: "(sk + 2) * (sk + 2)", x: "sk", d1: "sk + 2", d2: "sk + 1", d3: "sk * sk", d4: "sk - 2" }, [],
        T("Kare biçimindeki bir havuzun çevresine 1 m genişliğinde bir yürüme yolu yapılıyor. Havuz ve yolun kapladığı toplam alan {T} m²'dir (şekil). Havuzun bir kenarı kaç m'dir?",
          "A 1 m wide path is built all around a square pool. The pool and path together cover {T} m² (figure). How long is one side of the pool, in m?",
          "Um ein quadratisches Becken wird ein 1 m breiter Weg angelegt. Becken und Weg bedecken zusammen {T} m² (Abbildung). Wie lang ist eine Seite des Beckens, in m?"),
        S(["Havuzun kenarı x ise yolla birlikte kenar x + 2 olur.", "(x + 2)² = {T} ⇒ x + 2 = {=sk+2}.", "x = {x} m."],
          ["If the pool side is x, with the path the side is x + 2.", "(x + 2)² = {T} ⇒ x + 2 = {=sk+2}.", "x = {x} m."],
          ["Ist die Beckenseite x, so ist sie mit Weg x + 2.", "(x + 2)² = {T} ⇒ x + 2 = {=sk+2}.", "x = {x} m."]), { unit: "m" }),
      K({ u: { min: 3, max: 15 }, v: { min: 4, max: 20 }, P: "2 * (u + v)", A: "u * v", x: "v", d1: "u", d2: "P / 4", d3: "u + v", d4: "v + 2" }, ["v > u + 1"],
        T("Bir dikdörtgenin çevresi {P} cm, alanı {A} cm²'dir (şekil). Bu dikdörtgenin uzun kenarı kaç cm'dir?",
          "A rectangle has perimeter {P} cm and area {A} cm² (figure). How long is its longer side, in cm?",
          "Ein Rechteck hat den Umfang {P} cm und die Fläche {A} cm² (Abbildung). Wie lang ist die längere Seite, in cm?"),
        S(["Kenarlar a ve b: a + b = {=P/2}, a · b = {A}.", "a ve b, t² − {=P/2}t + {A} = 0 denkleminin kökleridir.", "Kökler {u} ve {v}; uzun kenar {x} cm."],
          ["Sides a and b: a + b = {=P/2}, a · b = {A}.", "a and b are the roots of t² − {=P/2}t + {A} = 0.", "The roots are {u} and {v}; the longer side is {x} cm."],
          ["Seiten a und b: a + b = {=P/2}, a · b = {A}.", "a und b sind Lösungen von t² − {=P/2}t + {A} = 0.", "Die Lösungen sind {u} und {v}; die längere Seite ist {x} cm."]), { unit: "cm" }),
      K({ a: { min: 10, max: 30 }, b: { min: 10, max: 30 }, w: { min: 1, max: 5 }, T: "(a + 2 * w) * (b + 2 * w)", x: "w", d1: "2 * w", d2: "w + 1", d3: "(T - a * b) / 4", d4: "w + 2" }, ["a != b", "((T - a * b) % 4) == 0"],
        T("{a} cm × {b} cm boyutundaki bir fotoğraf, her yanda aynı genişlikte bir çerçeveye konuyor. Çerçeveyle birlikte toplam alan {T} cm²'dir (şekil). Çerçevenin genişliği kaç cm'dir?",
          "A photo of {a} cm × {b} cm is put in a frame of the same width on every side. With the frame the total area is {T} cm² (figure). How wide is the frame, in cm?",
          "Ein Foto von {a} cm × {b} cm bekommt einen Rahmen gleicher Breite auf allen Seiten. Mit Rahmen beträgt die Fläche {T} cm² (Abbildung). Wie breit ist der Rahmen, in cm?"),
        S(["Çerçeve genişliği x: ({a} + 2x)({b} + 2x) = {T}.", "4x² + {=2*(a+b)}x + {=a*b} − {T} = 0.", "Pozitif kök x = {x} cm."],
          ["Frame width x: ({a} + 2x)({b} + 2x) = {T}.", "4x² + {=2*(a+b)}x + {=a*b} − {T} = 0.", "The positive root is x = {x} cm."],
          ["Rahmenbreite x: ({a} + 2x)({b} + 2x) = {T}.", "4x² + {=2*(a+b)}x + {=a*b} − {T} = 0.", "Die positive Lösung ist x = {x} cm."]), { unit: "cm", level: 3 }),
      K({ y: { min: 3, max: 20 }, d: { min: 1, max: 8 }, A: "y * (y + d) / 2", x: "y", d1: "y + d", d2: "2 * A / d", d3: "y + 1", d4: "y - 1" }, ["(y * (y + d)) % 2 == 0", "y > 1"],
        T("Bir dik üçgenin dik kenarlarından biri diğerinden {d} cm uzundur ve üçgenin alanı {A} cm²'dir (şekil). Kısa dik kenar kaç cm'dir?",
          "One leg of a right triangle is {d} cm longer than the other, and its area is {A} cm² (figure). How long is the shorter leg, in cm?",
          "Eine Kathete eines rechtwinkligen Dreiecks ist {d} cm länger als die andere; die Fläche ist {A} cm² (Abbildung). Wie lang ist die kürzere Kathete, in cm?"),
        S(["Kısa dik kenar x: x · (x + {d}) ÷ 2 = {A}.", "x² + {d}x − {=2*A} = 0.", "Pozitif kök x = {x} cm."],
          ["Shorter leg x: x · (x + {d}) ÷ 2 = {A}.", "x² + {d}x − {=2*A} = 0.", "The positive root is x = {x} cm."],
          ["Kürzere Kathete x: x · (x + {d}) ÷ 2 = {A}.", "x² + {d}x − {=2*A} = 0.", "Die positive Lösung ist x = {x} cm."]), { unit: "cm" }),
    ],
  });
})();
