// FİZİK · 12. sınıf vektör (denge) kolay hücresi + BHH ve elektromanyetik dalga kolay tamamlamaları — v12p1 (#195):
// kesişen kuvvetlerin dengesi (FİZ.12.1.2): iki iple asılı yük, yatay kuvvetle kenara çekilen yük, dik iki kuvveti
// dengeleyen üçüncü kuvvet, eğik düzlemde iple tutulan cisim (ip gerilmesi ve yüzey tepkisi), yatay ip + eğik ip,
// kareli düzlemde eksik kuvvet, ipin dayanımına göre en büyük yük, makaralı denge düzeneği, iki halatla çekme;
// BHH'de periyot oranları; elektromanyetik sinyallerin yol alma süresi (FİZ.12.3.7).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s² alınır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-v12p1.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));
  const RAD = Math.PI / 180;
  // 37° / 53° açıları: a = 1 → 37°, a = 2 → 53°; sin ve cos değerleri metinde verilir.
  const AC = { a: { values: [1, 2] }, deg: "pick(a, 37, 53)", s: "pick(a, 0.6, 0.8)", c: "pick(a, 0.8, 0.6)" };
  const TG = "(sin {deg}° = {s}; cos {deg}° = {c})";

  // Asılı yükün kendisi: tür, üst orta noktası (cx, y). Dönüş: svg parçası.
  const yuk = (f, tur, cx, y, et) => {
    switch (tur) {
      case "lamba": return f.line(cx, y, cx, y + 8) + f.poly([[cx - 6, y + 8], [cx + 6, y + 8], [cx + 18, y + 26], [cx - 18, y + 26]], "obj") + f.circle(cx, y + 30, 5, "acc");
      case "tabela": return f.line(cx - 14, y, cx - 14, y + 6) + f.line(cx + 14, y, cx + 14, y + 6) + f.rect(cx - 34, y + 6, 68, 24, "obj", 3) + (et ? f.text(cx, y + 18, Array.isArray(et) ? f.et(...et) : et, { cls: "b", size: 10 }) : "");
      case "saksi": return f.line(cx, y, cx - 14, y + 10) + f.line(cx, y, cx + 14, y + 10) + f.poly([[cx - 16, y + 10], [cx + 16, y + 10], [cx + 11, y + 32], [cx - 11, y + 32]], "obj") + f.path(`M${cx - 10},${y + 10} q 4,-14 10,-4 q 6,-12 10,4`, "thin");
      case "trafik": return f.rect(cx - 10, y, 20, 42, "obj", 3) + f.circle(cx, y + 9, 4.5) + f.circle(cx, y + 21, 4.5, "acc") + f.circle(cx, y + 33, 4.5);
      case "insan": return f.circle(cx, y + 6, 6) + f.line(cx, y + 12, cx, y + 32) + f.line(cx, y + 18, cx - 16, y + 12) + f.line(cx, y + 18, cx + 16, y + 12) + f.line(cx, y + 32, cx - 7, y + 46) + f.line(cx, y + 32, cx + 7, y + 46);
      case "hoparlor": return f.rect(cx - 16, y, 32, 40, "obj", 3) + f.circle(cx, y + 12, 5) + f.circle(cx, y + 28, 8);
      case "avize": return f.line(cx, y, cx, y + 10) + f.path(`M${cx - 26},${y + 18} Q${cx},${y + 34} ${cx + 26},${y + 18}`, "ln") + f.line(cx, y + 10, cx - 26, y + 18) + f.line(cx, y + 10, cx + 26, y + 18) + f.circle(cx - 26, y + 22, 4, "acc") + f.circle(cx + 26, y + 22, 4, "acc") + f.circle(cx, y + 28, 4, "acc");
      case "yemlik": return f.line(cx, y, cx, y + 6) + f.poly([[cx, y + 6], [cx + 18, y + 16], [cx - 18, y + 16]], "obj") + f.rect(cx - 12, y + 16, 24, 18, "obj") + f.line(cx - 18, y + 36, cx + 18, y + 36);
      case "torba": return f.line(cx, y, cx, y + 6) + f.rect(cx - 12, y + 6, 24, 46, "obj", 9);
      case "gondol": return f.line(cx, y, cx, y + 10) + f.rect(cx - 22, y + 10, 44, 28, "obj", 6) + f.rect(cx - 16, y + 16, 12, 9) + f.rect(cx + 4, y + 16, 12, 9);
      case "spot": return f.line(cx, y, cx, y + 8) + f.poly([[cx - 10, y + 8], [cx + 10, y + 8], [cx + 14, y + 30], [cx - 14, y + 30]], "obj") + f.line(cx - 14, y + 30, cx + 14, y + 30, "acc");
      case "kafes": return f.line(cx, y, cx, y + 6) + f.path(`M${cx - 16},${y + 40} L${cx - 16},${y + 16} Q${cx},${y} ${cx + 16},${y + 16} L${cx + 16},${y + 40} Z`, "obj") + f.line(cx - 8, y + 12, cx - 8, y + 40, "thin") + f.line(cx, y + 9, cx, y + 40, "thin") + f.line(cx + 8, y + 12, cx + 8, y + 40, "thin");
      default: return f.nesne(tur, cx - 20, y, 40, 30, et || "");
    }
  };

  // İki iple asılı yük. o: {aL, aR (iplerin düşeyle açıları, °), etL, etR (açı yazıları), ipL, ipR (ip yazıları),
  //   dayanak: "tavan" | "direk" | "duvar", tur (yük türü), G (yük yazısı), alt (alt yazı), tabela (tabela yazısı)}
  const asili = (f, o) => {
    const s = f.svg(340, 200), cx = 170, ty = 24, ky = o.ky || 96, h = ky - ty;
    const xL = cx - h * Math.tan(o.aL * RAD), xR = cx + h * Math.tan(o.aR * RAD);
    if (o.dayanak === "direk") s.add(f.ground(16, 324, 186), f.rect(xL - 7, ty - 4, 7, 190 - ty, "obj"), f.rect(xR, ty - 4, 7, 190 - ty, "obj"));
    else if (o.dayanak === "duvar") s.add(f.duvar(xL, ty - 18, ty + 26, -1), f.duvar(xR, ty - 18, ty + 26, 1));
    else s.add(f.tavan(Math.min(xL, cx - 40) - 16, Math.max(xR, cx + 40) + 16, ty));
    s.add(f.line(xL, ty, cx, ky), f.line(cx, ky, xR, ty), f.dashed(cx, ky, cx, ty + 6), f.dot(cx, ky, 2.5));
    s.add(H(f, cx - 13, ky - 36, o.etL, { size: 11, a: "end" }), H(f, cx + 13, ky - 36, o.etR, { size: 11, a: "start" }));
    if (o.ipL) s.add(H(f, (xL + cx) / 2 - 14, (ty + ky) / 2 + 8, o.ipL, { cls: "acc", a: "end" }));
    if (o.ipR) s.add(H(f, (xR + cx) / 2 + 14, (ty + ky) / 2 + 8, o.ipR, { cls: "acc", a: "start" }));
    s.add(f.line(cx, ky, cx, ky + 14), yuk(f, o.tur, cx, ky + 14, o.tabela));
    if (o.G) s.add(H(f, cx + 44, ky + 34, o.G, { a: "start" }));
    if (o.alt) s.add(H(f, 170, 194, o.alt, { cls: "mut" }));
    return s;
  };

  // =====================================================================================
  // Aile "v12p1-simetrik-ip" (12 | vektör | kolay): iki eşit açılı iple asılı yük (FİZ.12.1.2)
  // =====================================================================================
  const ST1 = X((w) => [
    w("Düğüm noktasında iki ip gerilmesi ve ağırlık dengededir. İpler düşeyle eşit açı yaptığından iki gerilme eşittir; yatay bileşenleri birbirini götürür.",
      "At the knot the two tensions and the weight are in equilibrium. The ropes make equal angles with the vertical, so the two tensions are equal and their horizontal components cancel.",
      "Am Knoten sind die zwei Seilkräfte und die Gewichtskraft im Gleichgewicht. Die Seile bilden gleiche Winkel mit der Senkrechten, also sind beide Seilkräfte gleich und ihre waagerechten Komponenten heben sich auf."),
    w("Düşey bileşenler: 2·T·cos {deg}° = G → T = {W} / (2·{c}) = {T} N.", "Vertical components: 2·T·cos {deg}° = G → T = {W} / (2·{c}) = {T} N.", "Senkrechte Komponenten: 2·T·cos {deg}° = G → T = {W} / (2·{c}) = {T} N.")]);
  const D1 = ["W / 2", "W * c / 2", "W / c", "W / (2 * s)"];
  const fg1 = (tur, dayanak, extra) => (v, f) => asili(f, Object.assign({ aL: v.deg, aR: v.deg, etL: v.deg + "°", etR: v.deg + "°", tur, dayanak, G: "G = " + f.n(v.W) + " N" }, extra || {}));
  QB.add({
    id: "fiz12-vektor-simetrik-ip-gerilme-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-simetrik-ip", unit: "N", decimals: 0,
    scenarios: [
      { // k1 tavandan iki iple asılı lamba
        vars: { W: { values: [24, 48, 72, 96, 120] }, ...AC, T: "W / (2 * c)" },
        where: [isInt("T"), ...dist(["T", ...D1])], answer: "T", distractors: D1, steps: ST1,
        figure: fg1("lamba", "tavan"),
        text: X((w) => w("Ağırlığı {W} N olan bir lamba, tavana bağlı iki iple şekildeki gibi asılı ve dengededir. İplerin her biri düşeyle {deg}° açı yapmaktadır. Her bir ipteki gerilme kuvveti kaç N'dur? " + TG,
          "A lamp of weight {W} N hangs in equilibrium from two ropes tied to the ceiling, as shown. Each rope makes {deg}° with the vertical. What is the tension in each rope, in N? " + TG,
          "Eine Lampe mit der Gewichtskraft {W} N hängt wie abgebildet im Gleichgewicht an zwei an der Decke befestigten Seilen. Jedes Seil bildet {deg}° mit der Senkrechten. Wie groß ist die Kraft in jedem Seil in N? " + TG)),
      },
      { // k2 iki direk arasına gerilmiş kablolardan asılı trafik lambası
        vars: { W: { values: [96, 120, 144, 192, 240] }, ...AC, T: "W / (2 * c)" },
        where: [isInt("T"), ...dist(["T", ...D1])], answer: "T", distractors: D1, steps: ST1,
        figure: fg1("trafik", "direk"),
        text: X((w) => w("Bir kavşakta ağırlığı {W} N olan trafik lambası, yolun iki yanındaki direklere bağlı iki kabloyla ortadan asılmıştır. Kabloların her biri düşeyle {deg}° açı yapıyor ve lamba dengededir. Kablolardan birindeki gerilme kuvveti kaç N'dur? " + TG,
          "At a junction a traffic light of weight {W} N hangs in the middle from two cables fixed to poles on both sides of the road. Each cable makes {deg}° with the vertical and the light is in equilibrium. What is the tension in one cable, in N? " + TG,
          "An einer Kreuzung hängt eine Ampel mit der Gewichtskraft {W} N in der Mitte an zwei Kabeln, die an Masten auf beiden Straßenseiten befestigt sind. Jedes Kabel bildet {deg}° mit der Senkrechten, und die Ampel ist im Gleichgewicht. Wie groß ist die Kraft in einem Kabel in N? " + TG)),
      },
      { // k3 dar sokakta iki bina duvarı arasına asılı tabela
        vars: { W: { values: [48, 72, 96, 144, 168] }, ...AC, T: "W / (2 * c)" },
        where: [isInt("T"), ...dist(["T", ...D1])], answer: "T", distractors: D1, steps: ST1,
        figure: fg1("tabela", "duvar", { tabela: ["KAFE", "CAFE", "CAFÉ"] }),
        text: X((w) => w("Dar bir sokakta karşılıklı iki bina duvarına bağlı iki zincirle bir kafe tabelası asılmıştır. Tabelanın ağırlığı {W} N'dur ve zincirlerin her biri düşeyle {deg}° açı yapmaktadır. Tabela dengede olduğuna göre zincirlerden birindeki gerilme kuvveti kaç N'dur? " + TG,
          "In a narrow street a café sign hangs from two chains fixed to the walls of facing buildings. The sign weighs {W} N and each chain makes {deg}° with the vertical. The sign is in equilibrium; what is the tension in one chain, in N? " + TG,
          "In einer engen Gasse hängt ein Café-Schild an zwei Ketten, die an den Wänden zweier gegenüberliegender Häuser befestigt sind. Das Schild hat die Gewichtskraft {W} N, und jede Kette bildet {deg}° mit der Senkrechten. Das Schild ist im Gleichgewicht; wie groß ist die Kraft in einer Kette in N? " + TG)),
      },
      { // k4 çardağın kirişine iki iple asılı saksı
        vars: { W: { values: [24, 36, 48, 60, 72] }, ...AC, T: "W / (2 * c)" },
        where: [isInt("T"), ...dist(["T", ...D1])], answer: "T", distractors: D1, steps: ST1,
        figure: fg1("saksi", "tavan"),
        text: X((w) => w("Bahçedeki çardağın kirişine bağlı iki iple, ağırlığı {W} N olan bir çiçek saksısı asılmıştır. İpler düşeyle {deg}° açı yapacak biçimde iki yana açılmış ve saksı dengededir. İplerden birindeki gerilme kuvveti kaç N'dur? " + TG,
          "A flower pot of weight {W} N hangs from two ropes tied to the beam of a garden pergola. The ropes spread out to make {deg}° each with the vertical, and the pot is in equilibrium. What is the tension in one rope, in N? " + TG,
          "Ein Blumentopf mit der Gewichtskraft {W} N hängt an zwei Seilen, die am Balken einer Gartenpergola befestigt sind. Die Seile spreizen sich so, dass jedes {deg}° mit der Senkrechten bildet, und der Topf ist im Gleichgewicht. Wie groß ist die Kraft in einem Seil in N? " + TG)),
      },
      { // k5 balkon tavanındaki iki kancaya asılı kuş kafesi
        vars: { W: { values: [12, 24, 36, 48, 60] }, ...AC, T: "W / (2 * c)" },
        where: [isInt("T"), ...dist(["T", ...D1])], answer: "T", distractors: D1, steps: ST1,
        figure: fg1("kafes", "tavan"),
        text: X((w) => w("Ağırlığı {W} N olan bir kuş kafesi, balkon tavanındaki iki kancaya bağlı iki ince zincirle asılıdır. Zincirlerin her biri düşeyle {deg}° açı yapmaktadır. Kafes dengede olduğuna göre zincirlerden birindeki gerilme kuvveti kaç N'dur? " + TG,
          "A bird cage of weight {W} N hangs from two thin chains attached to two hooks in a balcony ceiling. Each chain makes {deg}° with the vertical. The cage is in equilibrium; what is the tension in one chain, in N? " + TG,
          "Ein Vogelkäfig mit der Gewichtskraft {W} N hängt an zwei dünnen Ketten, die an zwei Haken an der Balkondecke befestigt sind. Jede Kette bildet {deg}° mit der Senkrechten. Der Käfig ist im Gleichgewicht; wie groß ist die Kraft in einer Kette in N? " + TG)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-yatay-itme" (12 | vektör | kolay): asılı yükü yatay kuvvetle kenarda tutma (FİZ.12.1.2)
  // =====================================================================================
  // Tek ip + düğümde yatay kuvvet. o: {deg, tur, G, Fet (yatay kuvvet yazısı), alt}
  const tekIp = (f, o) => {
    const s = f.svg(340, 200), ax = 110, ay = 22, L = 112, px = ax + L * Math.sin(o.deg * RAD), py = ay + L * Math.cos(o.deg * RAD);
    s.add(f.tavan(70, 160, ay), f.line(ax, ay, px, py), f.dashed(ax, ay, ax, ay + 70), f.dot(px, py, 2.5));
    s.add(H(f, ax + 9, ay + 46, o.deg + "°", { size: 11, a: "start" }));
    s.add(f.line(px, py, px, py + 12), yuk(f, o.tur, px, py + 12));
    s.add(f.arrow(px + 2, py, px + 62, py, "acc", 8), H(f, px + 46, py - 13, o.Fet, { cls: "acc" }));
    if (o.G) s.add(H(f, px - 28, py + 34, o.G, { a: "end" }));
    if (o.alt) s.add(H(f, 170, 194, o.alt, { cls: "mut" }));
    return s;
  };
  const ST2 = X((w) => [
    w("Düğümde üç kuvvet dengededir: ip gerilmesi T, yatay kuvvet F ve ağırlık G. Düşey: T·cos {deg}° = G; yatay: T·sin {deg}° = F.",
      "Three forces balance at the knot: the tension T, the horizontal force F and the weight G. Vertical: T·cos {deg}° = G; horizontal: T·sin {deg}° = F.",
      "Am Knoten sind drei Kräfte im Gleichgewicht: Seilkraft T, waagerechte Kraft F und Gewichtskraft G. Senkrecht: T·cos {deg}° = G; waagerecht: T·sin {deg}° = F."),
    w("İki denklem oranlanırsa F = G·sin {deg}° / cos {deg}° = {W}·{s} / {c} = {F} N.", "Dividing the two equations: F = G·sin {deg}° / cos {deg}° = {W}·{s} / {c} = {F} N.", "Division der beiden Gleichungen: F = G·sin {deg}° / cos {deg}° = {W}·{s} / {c} = {F} N.")]);
  const D2 = ["W * c / s", "W * s", "W * c", "W / c"];
  const fg2 = (tur) => (v, f) => tekIp(f, { deg: v.deg, tur, G: "G = " + f.n(v.W) + " N", Fet: "F = ?" });
  QB.add({
    id: "fiz12-vektor-yatay-kuvvet-denge-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-yatay-itme", unit: "N", decimals: 0,
    scenarios: [
      { // k1 bahçıvan asılı saksıyı yatay iple kenara çekiyor
        vars: { W: { values: [24, 36, 48, 60, 72] }, ...AC, F: "W * s / c" },
        where: [isInt("F"), ...dist(["F", ...D2])], answer: "F", distractors: D2, steps: ST2, figure: fg2("saksi"),
        text: X((w) => w("Çardağa tek iple asılı, ağırlığı {W} N olan bir saksıyı sulamak isteyen bahçıvan, saksıya bağladığı ikinci bir ipi yatay doğrultuda çekiyor. Saksı, asma ipi düşeyle {deg}° açı yapacak konumda dengede kalıyor. Bahçıvanın uyguladığı yatay kuvvet kaç N'dur? " + TG,
          "To water a pot of weight {W} N hanging from a pergola by one rope, a gardener pulls horizontally on a second rope tied to the pot. The pot stays in equilibrium with the hanging rope at {deg}° to the vertical. What horizontal force, in N, does the gardener exert? " + TG,
          "Um einen Topf mit der Gewichtskraft {W} N zu gießen, der an einem Seil an der Pergola hängt, zieht ein Gärtner waagerecht an einem zweiten, am Topf befestigten Seil. Der Topf bleibt im Gleichgewicht, wobei das Hängeseil {deg}° mit der Senkrechten bildet. Welche waagerechte Kraft in N übt der Gärtner aus? " + TG)),
      },
      { // k2 salıncaktaki çocuk yatay kuvvetle geride tutuluyor
        vars: { W: { values: [240, 300, 360, 420, 480] }, ...AC, F: "W * s / c" },
        where: [isInt("F"), ...dist(["F", ...D2])], answer: "F", distractors: D2, steps: ST2, figure: fg2("insan"),
        text: X((w) => w("Salıncakta oturan çocuk ile oturağın toplam ağırlığı {W} N'dur. Annesi, sallamaya başlamadan önce oturağı yatay bir kuvvetle geriye çekip tutuyor; bu konumda salıncak zincirleri düşeyle {deg}° açı yapıyor. Annenin uyguladığı yatay kuvvet kaç N'dur? (Zincirlerin ağırlığı önemsizdir.) " + TG,
          "A child sitting on a swing and the seat weigh {W} N together. Before pushing, the mother pulls the seat back with a horizontal force and holds it; in this position the swing chains make {deg}° with the vertical. What horizontal force, in N, does the mother exert? (The chains are light.) " + TG,
          "Ein Kind auf einer Schaukel und der Sitz haben zusammen die Gewichtskraft {W} N. Bevor sie anschubst, zieht die Mutter den Sitz mit einer waagerechten Kraft zurück und hält ihn; dabei bilden die Schaukelketten {deg}° mit der Senkrechten. Welche waagerechte Kraft in N übt die Mutter aus? (Die Ketten sind leicht.) " + TG)),
      },
      { // k3 vinç kancasındaki yük yatay kılavuz halatla yana çekiliyor
        vars: { W: { values: [1200, 2400, 3600, 4800, 6000] }, ...AC, F: "W * s / c" },
        where: [isInt("F"), ...dist(["F", ...D2])], answer: "F", distractors: D2, steps: ST2, figure: fg2("crate"),
        text: X((w) => w("Bir şantiyede vinç kancasına asılı, ağırlığı {W} N olan bir sandığı kamyon kasasının üzerine getirmek için bir işçi, sandığa bağlı kılavuz halatı yatay doğrultuda çekiyor. Sandık, vinç halatı düşeyle {deg}° açı yaparken dengede duruyor. Kılavuz halattaki gerilme kuvveti kaç N'dur? " + TG,
          "On a building site a crate of weight {W} N hangs from a crane hook. To bring it over a truck bed, a worker pulls the guide rope tied to the crate horizontally. The crate is in equilibrium while the crane cable makes {deg}° with the vertical. What is the tension in the guide rope, in N? " + TG,
          "Auf einer Baustelle hängt eine Kiste mit der Gewichtskraft {W} N am Kranhaken. Um sie über die Ladefläche eines Lkw zu bringen, zieht ein Arbeiter das an der Kiste befestigte Führungsseil waagerecht. Die Kiste ist im Gleichgewicht, während das Kranseil {deg}° mit der Senkrechten bildet. Wie groß ist die Kraft im Führungsseil in N? " + TG)),
      },
      { // k4 boks antrenmanında kum torbası yatay itilerek tutuluyor
        vars: { W: { values: [300, 360, 420, 480, 600] }, ...AC, F: "W * s / c" },
        where: [isInt("F"), ...dist(["F", ...D2])], answer: "F", distractors: D2, steps: ST2, figure: fg2("torba"),
        text: X((w) => w("Ağırlığı {W} N olan bir boks kum torbası tavandaki kancaya tek zincirle asılıdır. Antrenör torbayı yatay doğrultuda iterek, zincir düşeyle {deg}° açı yapacak konumda hareketsiz tutuyor. Antrenörün torbaya uyguladığı yatay kuvvet kaç N'dur? (Zincirin ağırlığı önemsizdir.) " + TG,
          "A boxing bag of weight {W} N hangs from a ceiling hook by a single chain. The coach pushes the bag horizontally and holds it still with the chain at {deg}° to the vertical. What horizontal force, in N, does the coach exert on the bag? (The chain is light.) " + TG,
          "Ein Boxsack mit der Gewichtskraft {W} N hängt an einer einzigen Kette an einem Deckenhaken. Der Trainer drückt den Sack waagerecht und hält ihn still, während die Kette {deg}° mit der Senkrechten bildet. Welche waagerechte Kraft in N übt der Trainer auf den Sack aus? (Die Kette ist leicht.) " + TG)),
      },
      { // k5 laboratuvarda sarkaç kütlesi yatay dinamometreyle tutuluyor
        vars: { W: { values: [12, 24, 36, 48, 60] }, ...AC, F: "W * s / c" },
        where: [isInt("F"), ...dist(["F", ...D2])], answer: "F", distractors: D2, steps: ST2, figure: fg2("weight"),
        text: X((w) => w("Fizik laboratuvarında ağırlığı {W} N olan bir sarkaç kütlesi ipe asılıdır. Bir öğrenci, kütleye taktığı dinamometreyi yatay tutup çekerek ipi düşeyle {deg}° açı yapacak konumda dengede tutuyor. Dinamometrenin gösterdiği değer kaç N'dur? " + TG,
          "In the physics lab a pendulum mass of weight {W} N hangs from a string. A student hooks a spring balance onto the mass, holds it horizontal and pulls until the string makes {deg}° with the vertical, keeping the mass in equilibrium. What does the spring balance read, in N? " + TG,
          "Im Physiklabor hängt ein Pendelkörper mit der Gewichtskraft {W} N an einem Faden. Eine Schülerin hängt einen Kraftmesser an den Körper, hält ihn waagerecht und zieht, bis der Faden {deg}° mit der Senkrechten bildet und der Körper im Gleichgewicht ist. Was zeigt der Kraftmesser in N an? " + TG)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-dengeleyici" (12 | vektör | kolay): dik iki kuvveti dengeleyen üçüncü kuvvet (FİZ.12.1.2)
  // =====================================================================================
  // Noktaya etki eden dik F1 (sağa), F2 (yukarı) ve aranan F3 (kesikli). o: {ciz: (f, cx, cy) => svg, F1, F2, F3et, alt}
  const dik3 = (f, o) => {
    const s = f.svg(340, 200), cx = 160, cy = 112;
    s.add(f.line(cx + 10, cy, cx + 10, cy - 10, "thin"), f.line(cx, cy - 10, cx + 10, cy - 10, "thin"));
    s.add(f.arrow(cx, cy, cx + 104, cy, "acc", 9), f.arrow(cx, cy, cx, cy - 84, "acc", 9));
    s.add(f.path(`M${cx},${cy} L${cx - 70},${cy + 56}`, "dash"), f.arrow(cx - 62, cy + 49.6, cx - 72, cy + 57.6, "ln", 8));
    s.add(o.ciz(f, cx, cy));
    s.add(H(f, cx + 74, cy + 15, o.F1, { cls: "acc" }), H(f, cx + 12, cy - 66, o.F2, { cls: "acc", a: "start" }), H(f, cx - 78, cy + 44, o.F3et || "F₃ = ?", { a: "end" }));
    if (o.alt) s.add(H(f, 170, 194, o.alt, { cls: "mut" }));
    return s;
  };
  const ST3 = X((w) => [
    w("Cisim dengede olduğundan üç kuvvetin bileşkesi sıfırdır; F₃, F₁ ile F₂ kuvvetlerinin bileşkesine eşit büyüklükte ve ona zıt yönlüdür.",
      "The body is in equilibrium, so the three forces add up to zero; F₃ is equal in size and opposite in direction to the resultant of F₁ and F₂.",
      "Der Körper ist im Gleichgewicht, also ist die Summe der drei Kräfte null; F₃ ist so groß wie die Resultierende aus F₁ und F₂ und ihr entgegengesetzt."),
    w("F₁ ile F₂ birbirine dik olduğundan bileşke √({F1}² + {F2}²) = {R} N; dolayısıyla F₃ = {R} N.",
      "F₁ and F₂ are perpendicular, so their resultant is √({F1}² + {F2}²) = {R} N; hence F₃ = {R} N.",
      "F₁ und F₂ stehen senkrecht aufeinander, ihre Resultierende ist √({F1}² + {F2}²) = {R} N; also F₃ = {R} N.")]);
  const D3 = ["F1 + F2", "abs(F2 - F1)", "(F1 + F2) / 2", "max(F1, F2)"];
  const V3 = (a, b) => ({ F1: { values: a }, F2: { values: b }, R: "sqrt(F1 * F1 + F2 * F2)" });
  const W3 = [isInt("R"), ...dist(["R", ...D3])];
  const fg3 = (ciz, alt) => (v, f) => dik3(f, { ciz, F1: "F₁ = " + v.F1 + " N", F2: "F₂ = " + v.F2 + " N", alt: alt ? alt(f) : "" });
  const ustten = (f) => FC(f, "üstten görünüş", "top view", "Draufsicht");
  QB.add({
    id: "fiz12-vektor-dengeleyici-kuvvet-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-dengeleyici", unit: "N", decimals: 0,
    scenarios: [
      { // k1 üç kişinin ip çektiği metal halka
        vars: V3([30, 45, 60, 90, 120], [40, 60, 80, 120, 160]), where: W3, answer: "R", distractors: D3, steps: ST3,
        figure: fg3((f, cx, cy) => f.circle(cx, cy, 8, "obj") + f.circle(cx, cy, 4), ustten),
        text: X((w) => w("Yatay bir zeminde duran metal bir halkaya bağlı üç ipten ikisi birbirine dik doğrultuda {F1} N ve {F2} N büyüklüğünde kuvvetlerle çekiliyor. Üçüncü ipi çeken kişi halkayı hareketsiz tutuyor. Zeminin sürtünmesi önemsiz olduğuna göre üçüncü ipteki kuvvet kaç N'dur?",
          "Three ropes are tied to a metal ring lying on level ground. Two of them pull at right angles to each other with forces of {F1} N and {F2} N. The person pulling the third rope keeps the ring at rest. Friction with the ground is negligible; what is the force in the third rope, in N?",
          "An einem Metallring auf ebenem Boden sind drei Seile befestigt. Zwei davon ziehen senkrecht zueinander mit {F1} N und {F2} N. Die Person am dritten Seil hält den Ring in Ruhe. Die Reibung mit dem Boden ist vernachlässigbar; wie groß ist die Kraft im dritten Seil in N?")),
      },
      { // k2 hava masasında lastiklerle tutulan disk
        vars: V3([6, 9, 12, 15, 24], [8, 12, 16, 20, 32]), where: W3, answer: "R", distractors: D3, steps: ST3,
        figure: fg3((f, cx, cy) => f.circle(cx, cy, 11, "obj") + f.circle(cx, cy, 3, "acc"), ustten),
        text: X((w) => w("Sürtünmesiz hava masasındaki bir disk, üç gergin lastik bantla hareketsiz tutuluyor. Bantlardan ikisinin diske uyguladığı kuvvetler birbirine diktir ve büyüklükleri {F1} N ile {F2} N'dur. Üçüncü bandın diske uyguladığı kuvvet kaç N'dur?",
          "A puck on a frictionless air table is held at rest by three stretched rubber bands. Two bands pull on the puck at right angles to each other with {F1} N and {F2} N. What force, in N, does the third band exert on the puck?",
          "Ein Puck auf einem reibungsfreien Lufttisch wird von drei gespannten Gummibändern in Ruhe gehalten. Zwei Bänder ziehen senkrecht zueinander mit {F1} N und {F2} N am Puck. Welche Kraft in N übt das dritte Band auf den Puck aus?")),
      },
      { // k3 iskeleye iki halatla bağlı tekne ve rüzgâr
        vars: V3([300, 450, 600, 900, 1200], [400, 600, 800, 1200, 1600]), where: W3, answer: "R", distractors: D3, steps: ST3,
        figure: fg3((f, cx, cy) => f.simgeBuyuk("boat", cx, cy, 0.8), ustten),
        text: X((w) => w("Limanda bir tekne iki halatla bağlıdır; halatların tekneye uyguladığı yatay kuvvetler birbirine diktir ve büyüklükleri {F1} N ile {F2} N'dur. Tekneye etki eden yatay rüzgâr kuvveti bu iki halat kuvvetini dengelediğine ve tekne hareketsiz olduğuna göre rüzgâr kuvveti kaç N'dur? (Suyun yatay etkisi önemsizdir.)",
          "In a harbour a boat is moored by two ropes; the horizontal forces they exert on the boat are perpendicular, {F1} N and {F2} N. The horizontal wind force on the boat balances these two rope forces and the boat is at rest. What is the wind force, in N? (Horizontal forces from the water are negligible.)",
          "Im Hafen ist ein Boot mit zwei Leinen festgemacht; die waagerechten Kräfte der Leinen auf das Boot stehen senkrecht aufeinander und betragen {F1} N und {F2} N. Die waagerechte Windkraft auf das Boot gleicht diese beiden Kräfte aus, und das Boot ruht. Wie groß ist die Windkraft in N? (Waagerechte Kräfte des Wassers sind vernachlässigbar.)")),
      },
      { // k4 iki işçinin dik itmesine karşın kımıldamayan sandık
        vars: V3([60, 90, 120, 150, 180], [80, 120, 160, 200, 240]), where: W3, answer: "R", distractors: D3, steps: ST3,
        figure: fg3((f, cx, cy) => f.rect(cx - 16, cy - 16, 32, 32, "obj", 2), ustten),
        text: X((w) => w("Depoda yatay zeminde duran ağır bir sandığı iki işçi aynı anda, biri doğuya {F1} N, diğeri kuzeye {F2} N büyüklüğünde yatay kuvvetle itiyor; sandık kımıldamıyor. Zeminin sandığa uyguladığı statik sürtünme kuvveti kaç N'dur?",
          "In a warehouse two workers push a heavy crate on the level floor at the same time, one east with {F1} N and the other north with {F2} N, both horizontally; the crate does not move. What is the static friction force of the floor on the crate, in N?",
          "In einem Lager schieben zwei Arbeiter gleichzeitig eine schwere Kiste auf ebenem Boden, einer mit {F1} N nach Osten, der andere mit {F2} N nach Norden, beide waagerecht; die Kiste bewegt sich nicht. Wie groß ist die Haftreibungskraft des Bodens auf die Kiste in N?")),
      },
      { // k5 üç köpeğin çektiği oyuncak
        vars: V3([9, 12, 15, 20, 24], [12, 16, 20, 21, 32]), where: W3, answer: "R", distractors: D3, steps: ST3,
        figure: fg3((f, cx, cy) => f.circle(cx, cy, 9, "obj") + f.line(cx - 5, cy, cx + 5, cy, "thin") + f.line(cx, cy - 5, cx, cy + 5, "thin"), ustten),
        text: X((w) => w("Bahçede üç köpek, ortasındaki düğümden üç kola ayrılan bir ip oyuncağı yatay olarak çekiştiriyor. İki köpeğin uyguladığı kuvvetler birbirine diktir ve büyüklükleri {F1} N ile {F2} N'dur. Oyuncak bir an hareketsiz kaldığına göre üçüncü köpeğin uyguladığı kuvvet kaç N'dur? (Zeminin etkisi önemsizdir.)",
          "In a garden three dogs tug horizontally at a rope toy whose three arms meet at a central knot. Two dogs pull at right angles to each other with {F1} N and {F2} N. For a moment the toy stays still; what force, in N, does the third dog exert? (The ground has no effect.)",
          "Im Garten zerren drei Hunde waagerecht an einem Seilspielzeug, dessen drei Arme sich in einem Knoten treffen. Zwei Hunde ziehen senkrecht zueinander mit {F1} N und {F2} N. Für einen Moment bleibt das Spielzeug still; welche Kraft in N übt der dritte Hund aus? (Der Boden hat keinen Einfluss.)")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-egik-ip" ve "v12p1-egik-tepki" (12 | vektör | kolay): sürtünmesiz eğik düzlemde iple tutulan cisim
  // =====================================================================================
  // o: {deg, ad (simge adı), k (ölçek), et (cisim yazısı), ip (true: eğime paralel ip + çivi), ask (sorulan kuvvet yazısı), N (true: yüzeye dik ok)}
  const egik = (f, o) => {
    const s = f.svg(340, 190), L = o.deg === 37 ? 196 : 108, E = { x: o.deg === 37 ? 64 : 112, yb: 172, L, aci: o.deg, yon: 1, aciEt: o.deg + "°", zemin: true };
    s.add(f.egikDuzlem(E));
    const a = o.deg * RAD, ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a), k = o.k || 0.9;
    const [px, py] = f.egikNokta(E, 0.42), cx = px + nx * 13 * k, cy = py + ny * 13 * k;
    s.add(f.simgeBuyuk(o.ad, cx, cy, k, -o.deg));
    if (o.ip) {
      const [tx, ty] = f.egikNokta(E, 0.97), b = 22 * k;
      s.add(f.line(cx + ux * b, cy + uy * b, tx + nx * 13 * k, ty + ny * 13 * k), f.line(tx, ty, tx + nx * 18 * k, ty + ny * 18 * k, "ln thick"));
    }
    if (o.N) s.add(f.arrow(cx, cy, cx + nx * 52, cy + ny * 52, "acc", 8));
    if (o.ask) s.add(H(f, o.N ? cx + nx * 60 - 8 : cx + ux * 36 + nx * 30, o.N ? cy + ny * 60 : cy + uy * 36 + ny * 30, o.ask, { cls: "acc", a: o.N ? "end" : "middle" }));
    if (o.et) s.add(H(f, 24, 24, o.et, { a: "start" }));
    return s;
  };
  const ST4 = X((w) => [
    w("Cisme üç kuvvet etki eder: ağırlık G = m·g = {=10*m} N, ip gerilmesi T (eğime paralel) ve yüzeyin tepkisi N (eğime dik). Ağırlığı eğime paralel ve dik bileşenlerine ayırın.",
      "Three forces act: the weight G = m·g = {=10*m} N, the tension T (parallel to the slope) and the normal force N (perpendicular to it). Split the weight into components along and perpendicular to the slope.",
      "Drei Kräfte wirken: Gewichtskraft G = m·g = {=10*m} N, Seilkraft T (parallel zur Ebene) und Normalkraft N (senkrecht dazu). Zerlegen Sie die Gewichtskraft in Komponenten parallel und senkrecht zur Ebene."),
    w("Eğime paralel denge: T = G·sin {deg}° = {=10*m}·{s} = {T} N.", "Balance along the slope: T = G·sin {deg}° = {=10*m}·{s} = {T} N.", "Gleichgewicht längs der Ebene: T = G·sin {deg}° = {=10*m}·{s} = {T} N.")]);
  const D4 = ["10 * m * c", "10 * m", "5 * m * s", "10 * m * s / c"];
  const V4 = (ms) => ({ m: { values: ms }, ...AC, T: "10 * m * s" });
  const W4 = [isInt("T"), ...dist(["T", ...D4])];
  const fg4 = (ad, k) => (v, f) => egik(f, { deg: v.deg, ad, k, ip: true, ask: "T = ?", et: "m = " + f.n(v.m) + " kg" });
  const SURT = ["Sürtünme önemsizdir.", "Friction is negligible.", "Reibung ist vernachlässigbar."];
  QB.add({
    id: "fiz12-vektor-egik-ip-gerilme-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-egik-ip", unit: "N", decimals: 0,
    scenarios: [
      { // k1 rampada çiviye bağlı oyuncak araba
        vars: V4([1, 2, 3, 4, 5]), where: W4, answer: "T", distractors: D4, steps: ST4, figure: fg4("cart", 0.8),
        text: X((w) => w("Kütlesi {m} kg olan bir oyuncak araba, eğim açısı {deg}° olan tahta bir rampada, rampanın tepesindeki çiviye bağlı ve rampaya paralel bir iple hareketsiz tutuluyor. İpteki gerilme kuvveti kaç N'dur? " + SURT[0] + " " + TG,
          "A toy car of mass {m} kg is held at rest on a wooden ramp inclined at {deg}° by a string parallel to the ramp, tied to a nail at the top. What is the tension in the string, in N? " + SURT[1] + " " + TG,
          "Ein Spielzeugauto der Masse {m} kg wird auf einer um {deg}° geneigten Holzrampe von einer zur Rampe parallelen Schnur gehalten, die oben an einem Nagel befestigt ist. Wie groß ist die Kraft in der Schnur in N? " + SURT[2] + " " + TG)),
      },
      { // k2 kamyon rampasında halatla tutulan sandık
        vars: V4([40, 50, 60, 80, 100]), where: W4, answer: "T", distractors: D4, steps: ST4, figure: fg4("crate", 0.9),
        text: X((w) => w("Taşınma günü, kütlesi {m} kg olan tekerlekli bir sandık kamyonun {deg}° eğimli yükleme rampası üzerinde, kamyon kasasına bağlı ve rampaya paralel bir halatla duruyor. Halattaki gerilme kuvveti kaç N'dur? (Tekerlekler sürtünmesiz döner.) " + TG,
          "On moving day a wheeled crate of mass {m} kg stands on a truck's loading ramp inclined at {deg}°, held by a rope parallel to the ramp and tied to the truck bed. What is the tension in the rope, in N? (The wheels turn without friction.) " + TG,
          "Am Umzugstag steht eine Kiste auf Rollen mit der Masse {m} kg auf der um {deg}° geneigten Laderampe eines Lkw, gehalten von einem zur Rampe parallelen Seil, das an der Ladefläche befestigt ist. Wie groß ist die Seilkraft in N? (Die Rollen laufen reibungsfrei.) " + TG)),
      },
      { // k3 buzlu yamaçta kızak
        vars: V4([8, 10, 12, 15, 20]), where: W4, answer: "T", distractors: D4, steps: ST4, figure: fg4("sled", 0.9),
        text: X((w) => w("Kütlesi {m} kg olan boş bir kızak, eğimi {deg}° olan buzlu bir yamaçta duruyor. Yamacın üstündeki ağaca bağlanmış, yamaca paralel bir ip kızağın kaymasını engelliyor. Buzun sürtünmesi önemsiz olduğuna göre ipteki gerilme kuvveti kaç N'dur? " + TG,
          "An empty sled of mass {m} kg rests on an icy slope inclined at {deg}°. A rope parallel to the slope, tied to a tree at the top, stops it from sliding. Ice friction is negligible; what is the tension in the rope, in N? " + TG,
          "Ein leerer Schlitten der Masse {m} kg steht auf einem vereisten Hang mit {deg}° Neigung. Ein zum Hang paralleles Seil, oben an einem Baum befestigt, verhindert das Abrutschen. Die Eisreibung ist vernachlässigbar; wie groß ist die Seilkraft in N? " + TG)),
      },
      { // k4 rampada iple tutulan tekerlekli valiz
        vars: V4([10, 15, 20, 25, 30]), where: W4, answer: "T", distractors: D4, steps: ST4, figure: fg4("wagon", 0.8),
        text: X((w) => w("Bir otelin girişinde, eğimi {deg}° olan engelli rampasında kütlesi {m} kg olan tekerlekli bir bagaj arabası duruyor. Görevli, arabayı rampaya paralel tuttuğu kayışla hareketsiz tutuyor. Kayıştaki gerilme kuvveti kaç N'dur? (Tekerlekler sürtünmesiz döner.) " + TG,
          "At a hotel entrance a wheeled luggage trolley of mass {m} kg stands on an access ramp inclined at {deg}°. A porter holds it still with a strap kept parallel to the ramp. What is the tension in the strap, in N? (The wheels turn without friction.) " + TG,
          "Am Hoteleingang steht ein Gepäckwagen der Masse {m} kg auf einer um {deg}° geneigten Rollstuhlrampe. Ein Page hält ihn mit einem zur Rampe parallelen Gurt still. Wie groß ist die Kraft im Gurt in N? (Die Räder laufen reibungsfrei.) " + TG)),
      },
      { // k5 çekici rampasında vinç halatıyla tutulan otomobil
        vars: V4([800, 900, 1000, 1200, 1500]), where: W4, answer: "T", distractors: D4, steps: ST4, figure: fg4("car", 0.9),
        text: X((w) => w("Kütlesi {m} kg olan arızalı bir otomobil, çekici aracın {deg}° eğimli rampasında, rampaya paralel vinç halatıyla tutuluyor; otomobilin el freni çekili değil. Halattaki gerilme kuvveti kaç N'dur? (Tekerleklerdeki sürtünme önemsizdir.) " + TG,
          "A broken-down car of mass {m} kg is held on a tow truck's ramp inclined at {deg}° by the winch cable, which is parallel to the ramp; the car's handbrake is off. What is the tension in the cable, in N? (Friction at the wheels is negligible.) " + TG,
          "Ein liegengebliebenes Auto der Masse {m} kg wird auf der um {deg}° geneigten Rampe eines Abschleppwagens vom Windenseil gehalten, das parallel zur Rampe verläuft; die Handbremse ist gelöst. Wie groß ist die Seilkraft in N? (Reibung an den Rädern ist vernachlässigbar.) " + TG)),
      },
    ],
  });
  const ST5 = X((w) => [
    w("Cisme ağırlık G = m·g = {=10*m} N, eğime paralel ip gerilmesi ve eğime dik yüzey tepkisi N etki eder. İp eğime paralel olduğundan dik doğrultuda bileşeni yoktur.",
      "The weight G = m·g = {=10*m} N, the tension parallel to the slope and the normal force N perpendicular to it act on the body. The rope is parallel to the slope, so it has no perpendicular component.",
      "Auf den Körper wirken die Gewichtskraft G = m·g = {=10*m} N, die zur Ebene parallele Seilkraft und die Normalkraft N senkrecht dazu. Das Seil ist parallel zur Ebene und hat keine senkrechte Komponente."),
    w("Eğime dik denge: N = G·cos {deg}° = {=10*m}·{c} = {N} N.", "Balance perpendicular to the slope: N = G·cos {deg}° = {=10*m}·{c} = {N} N.", "Gleichgewicht senkrecht zur Ebene: N = G·cos {deg}° = {=10*m}·{c} = {N} N.")]);
  const D5 = ["10 * m * s", "10 * m", "5 * m * c", "10 * m * c / s"];
  const V5 = (ms) => ({ m: { values: ms }, ...AC, N: "10 * m * c" });
  const W5 = [isInt("N"), ...dist(["N", ...D5])];
  const fg5 = (ad, k) => (v, f) => egik(f, { deg: v.deg, ad, k, ip: true, N: true, ask: "N = ?", et: "m = " + f.n(v.m) + " kg" });
  QB.add({
    id: "fiz12-vektor-egik-yuzey-tepki-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-egik-tepki", unit: "N", decimals: 0,
    scenarios: [
      { // k1 maden rampasında halatla tutulan vagon
        vars: V5([200, 250, 300, 400, 500]), where: W5, answer: "N", distractors: D5, steps: ST5, figure: fg5("wagon", 0.9),
        text: X((w) => w("Bir maden ocağında kütlesi {m} kg olan dolu bir vagon, {deg}° eğimli raylar üzerinde, raylara paralel çelik halatla hareketsiz tutuluyor. Rayların vagona uyguladığı tepki kuvveti kaç N'dur? (Sürtünme önemsizdir.) " + TG,
          "In a mine a loaded wagon of mass {m} kg is held at rest on rails inclined at {deg}° by a steel cable parallel to the rails. What is the normal force of the rails on the wagon, in N? (Friction is negligible.) " + TG,
          "In einem Bergwerk wird ein beladener Förderwagen der Masse {m} kg auf um {deg}° geneigten Schienen von einem zu den Schienen parallelen Stahlseil gehalten. Wie groß ist die Normalkraft der Schienen auf den Wagen in N? (Reibung ist vernachlässigbar.) " + TG)),
      },
      { // k2 laboratuvarda dinamometreyle tutulan blok
        vars: V5([1, 2, 3, 4, 5]), where: W5, answer: "N", distractors: D5, steps: ST5, figure: fg5("block", 0.8),
        text: X((w) => w("Bir deneyde kütlesi {m} kg olan tahta blok, eğimi {deg}° olan sürtünmesiz bir eğik düzlem üzerinde, düzleme paralel tutulan bir dinamometreyle hareketsiz tutuluyor. Eğik düzlemin bloğa uyguladığı tepki kuvveti kaç N'dur? " + TG,
          "In an experiment a wooden block of mass {m} kg is held at rest on a frictionless incline of {deg}° by a spring balance held parallel to the incline. What is the normal force of the incline on the block, in N? " + TG,
          "In einem Versuch wird ein Holzklotz der Masse {m} kg auf einer reibungsfreien schiefen Ebene mit {deg}° Neigung von einem parallel zur Ebene gehaltenen Kraftmesser festgehalten. Wie groß ist die Normalkraft der Ebene auf den Klotz in N? " + TG)),
      },
      { // k3 füniküler vagonu
        vars: V5([2000, 2500, 3000, 4000, 5000]), where: W5, answer: "N", distractors: D5, steps: ST5, figure: fg5("train", 0.9),
        text: X((w) => w("Bir tepeye çıkan füniküler hattında kütlesi {m} kg olan vagon, {deg}° eğimli rayda istasyonda bekliyor; vagonu raylara paralel çekme halatı tutuyor. Rayların vagona uyguladığı tepki kuvveti kaç N'dur? (Sürtünme önemsizdir.) " + TG,
          "On a funicular line up a hill a car of mass {m} kg waits at a station on track inclined at {deg}°; the haul cable, parallel to the track, holds it. What is the normal force of the track on the car, in N? (Friction is negligible.) " + TG,
          "Auf einer Standseilbahn wartet ein Wagen der Masse {m} kg an einer Station auf einem um {deg}° geneigten Gleis; das zum Gleis parallele Zugseil hält ihn. Wie groß ist die Normalkraft des Gleises auf den Wagen in N? (Reibung ist vernachlässigbar.) " + TG)),
      },
      { // k4 eğimli bahçe yolunda iple tutulan el arabası
        vars: V5([20, 25, 30, 40, 50]), where: W5, answer: "N", distractors: D5, steps: ST5, figure: fg5("cart", 0.9),
        text: X((w) => w("Toprak dolu, kütlesi {m} kg olan dört tekerlekli bir bahçe arabası, {deg}° eğimli beton yolda; yolun üst ucundaki kazığa bağlı ve yola paralel bir iple duruyor. Yolun arabaya uyguladığı tepki kuvveti kaç N'dur? (Tekerlekler sürtünmesiz döner.) " + TG,
          "A four-wheeled garden cart full of soil, mass {m} kg, stands on a concrete path inclined at {deg}°, held by a rope parallel to the path and tied to a stake at its upper end. What is the normal force of the path on the cart, in N? (The wheels turn without friction.) " + TG,
          "Ein vierrädriger Gartenwagen voller Erde, Masse {m} kg, steht auf einem um {deg}° geneigten Betonweg und wird von einem zum Weg parallelen Seil gehalten, das oben an einem Pflock befestigt ist. Wie groß ist die Normalkraft des Wegs auf den Wagen in N? (Die Räder laufen reibungsfrei.) " + TG)),
      },
      { // k5 robot süpürge eğimli rampada güvenlik ipiyle
        vars: V5([3, 4, 5, 6, 8]), where: W5, answer: "N", distractors: D5, steps: ST5, figure: fg5("robot", 0.8),
        text: X((w) => w("Kütlesi {m} kg olan bir robot, okul yarışmasında {deg}° eğimli pürüzsüz bir rampanın ortasında motoru kapalı olarak bekliyor; rampanın tepesine bağlı ve rampaya paralel bir güvenlik ipi robotu tutuyor. Rampanın robota uyguladığı tepki kuvveti kaç N'dur? " + SURT[0] + " " + TG,
          "At a school contest a robot of mass {m} kg waits with its motor off halfway up a smooth ramp inclined at {deg}°; a safety cord parallel to the ramp and tied at the top holds it. What is the normal force of the ramp on the robot, in N? " + SURT[1] + " " + TG,
          "Bei einem Schulwettbewerb wartet ein Roboter der Masse {m} kg mit abgeschaltetem Motor in der Mitte einer glatten, um {deg}° geneigten Rampe; eine oben befestigte, zur Rampe parallele Sicherungsschnur hält ihn. Wie groß ist die Normalkraft der Rampe auf den Roboter in N? " + SURT[2] + " " + TG)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-yatay-egik-ip" (12 | vektör | kolay): biri yatay, biri eğik iki iple asılı yük (FİZ.12.1.2)
  // =====================================================================================
  // Soldaki duvara yatay ip, sağ üstte tavana eğik ip. o: {deg, tur, G, ask, tabela}
  const yatayEgik = (f, o) => {
    const s = f.svg(340, 200), wx = 44, kx = 168, ky = 98, ty = 24, h = ky - ty, tx = kx + h * Math.tan(o.deg * RAD);
    s.add(f.duvar(wx, 40, 190, -1), f.tavan(kx - 20, tx + 30, ty));
    s.add(f.line(wx, ky, kx, ky), f.line(kx, ky, tx, ty), f.dashed(kx, ky, kx, ty + 6), f.dot(kx, ky, 2.5));
    s.add(H(f, kx + 10, ky - 40, o.deg + "°", { size: 11, a: "start" }), H(f, (kx + tx) / 2 + 16, (ky + ty) / 2 + 10, o.ask, { cls: "acc", a: "start" }));
    s.add(f.line(kx, ky, kx, ky + 14), yuk(f, o.tur, kx, ky + 14, o.tabela));
    if (o.G) s.add(H(f, kx + 44, ky + 40, o.G, { a: "start" }));
    return s;
  };
  const ST6 = X((w) => [
    w("Düğüm noktasında yatay ip gerilmesi, eğik ip gerilmesi T ve ağırlık G dengededir. Yatay ipin düşey bileşeni yoktur; bu yüzden ağırlığı yalnız eğik ipin düşey bileşeni taşır.",
      "At the knot the horizontal tension, the slanted tension T and the weight G balance. The horizontal rope has no vertical component, so only the vertical component of the slanted rope supports the weight.",
      "Am Knoten sind die waagerechte Seilkraft, die schräge Seilkraft T und die Gewichtskraft G im Gleichgewicht. Das waagerechte Seil hat keine senkrechte Komponente; nur die senkrechte Komponente des schrägen Seils trägt das Gewicht."),
    w("T·cos {deg}° = G → T = {W} / {c} = {T} N.", "T·cos {deg}° = G → T = {W} / {c} = {T} N.", "T·cos {deg}° = G → T = {W} / {c} = {T} N.")]);
  const D6 = ["W * c", "W * s / c", "W / s", "W"];
  const V6 = (ws) => ({ W: { values: ws }, ...AC, T: "W / c" });
  const W6 = [isInt("T"), ...dist(["T", ...D6])];
  const fg6 = (tur, tabela) => (v, f) => yatayEgik(f, { deg: v.deg, tur, tabela, G: "G = " + f.n(v.W) + " N", ask: "T = ?" });
  QB.add({
    id: "fiz12-vektor-yatay-egik-ip-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-yatay-egik-ip", unit: "N", decimals: 0,
    scenarios: [
      { // k1 balkonda fener
        vars: V6([24, 36, 48, 60, 72]), where: W6, answer: "T", distractors: D6, steps: ST6, figure: fg6("lamba"),
        text: X((w) => w("Ağırlığı {W} N olan bir fener, biri duvardaki halkaya yatay olarak bağlanmış, diğeri balkon tavanına bağlı ve düşeyle {deg}° açı yapan iki iple asılıdır. Fener dengede olduğuna göre eğik ipteki gerilme kuvveti kaç N'dur? " + TG,
          "A lantern of weight {W} N hangs from two ropes: one tied horizontally to a ring in the wall, the other tied to the balcony ceiling at {deg}° to the vertical. The lantern is in equilibrium; what is the tension in the slanted rope, in N? " + TG,
          "Eine Laterne mit der Gewichtskraft {W} N hängt an zwei Seilen: eines ist waagerecht an einem Ring in der Wand befestigt, das andere an der Balkondecke und bildet {deg}° mit der Senkrechten. Die Laterne ist im Gleichgewicht; wie groß ist die Kraft im schrägen Seil in N? " + TG)),
      },
      { // k2 kuş yemliği
        vars: V6([12, 24, 36, 48]), where: W6, answer: "T", distractors: D6, steps: ST6, figure: fg6("yemlik"),
        text: X((w) => w("Bahçedeki bir kuş yemliği, ağaç gövdesine yatay bağlanmış bir ip ile üstteki dala bağlı eğik bir ipe asılmıştır; eğik ip düşeyle {deg}° açı yapıyor. Yemliğin ağırlığı {W} N olduğuna göre eğik ipteki gerilme kuvveti kaç N'dur? " + TG,
          "A bird feeder hangs from a rope tied horizontally to a tree trunk and a slanted rope tied to the branch above; the slanted rope makes {deg}° with the vertical. The feeder weighs {W} N; what is the tension in the slanted rope, in N? " + TG,
          "Ein Vogelhäuschen hängt an einem waagerecht am Baumstamm befestigten Seil und an einem schrägen Seil zum Ast darüber; das schräge Seil bildet {deg}° mit der Senkrechten. Das Häuschen hat die Gewichtskraft {W} N; wie groß ist die Kraft im schrägen Seil in N? " + TG)),
      },
      { // k3 sahnede spot ışığı
        vars: V6([60, 72, 96, 120, 144]), where: W6, answer: "T", distractors: D6, steps: ST6, figure: fg6("spot"),
        text: X((w) => w("Bir tiyatro sahnesinde ağırlığı {W} N olan spot ışığı, yan duvara yatay bir çelik kabloyla ve tavandaki kirişe düşeyle {deg}° açı yapan ikinci bir kabloyla asılıdır. Kirişe bağlı kablodaki gerilme kuvveti kaç N'dur? (Kabloların ağırlığı önemsizdir.) " + TG,
          "On a theatre stage a spotlight of weight {W} N hangs from a horizontal steel cable to the side wall and a second cable to a ceiling beam at {deg}° to the vertical. What is the tension in the cable to the beam, in N? (The cables are light.) " + TG,
          "Auf einer Theaterbühne hängt ein Scheinwerfer mit der Gewichtskraft {W} N an einem waagerechten Stahlseil zur Seitenwand und einem zweiten Seil zu einem Deckenträger, das {deg}° mit der Senkrechten bildet. Wie groß ist die Kraft im Seil zum Träger in N? (Die Seile sind leicht.) " + TG)),
      },
      { // k4 market sepeti
        vars: V6([36, 48, 60, 72, 84]), where: W6, answer: "T", distractors: D6, steps: ST6, figure: fg6("basket"),
        text: X((w) => w("Bir pazarda ağırlığı {W} N olan dolu bir meyve sepeti, tezgâhın direğine yatay bağlanmış bir ip ile tente demirine bağlı eğik bir ipe asılı duruyor. Eğik ip düşeyle {deg}° açı yaptığına göre eğik ipteki gerilme kuvveti kaç N'dur? " + TG,
          "At a market a full fruit basket of weight {W} N hangs from a rope tied horizontally to a stall post and a slanted rope tied to the awning frame. The slanted rope makes {deg}° with the vertical; what is the tension in it, in N? " + TG,
          "Auf einem Markt hängt ein voller Obstkorb mit der Gewichtskraft {W} N an einem waagerecht am Standpfosten befestigten Seil und einem schrägen Seil zum Markisengestänge. Das schräge Seil bildet {deg}° mit der Senkrechten; wie groß ist die Kraft darin in N? " + TG)),
      },
      { // k5 dükkân tabelası
        vars: V6([48, 72, 96, 120, 168]), where: W6, answer: "T", distractors: D6, steps: ST6, figure: fg6("tabela", ["FIRIN", "BAKERY", "BÄCKER"]),
        text: X((w) => w("Bir fırının önündeki ağırlığı {W} N olan tabela, dükkânın duvarına yatay olarak bağlı bir zincir ile saçağa bağlı ve düşeyle {deg}° açı yapan ikinci bir zincirle asılıdır. Saçağa bağlı zincirdeki gerilme kuvveti kaç N'dur? (Zincirlerin ağırlığı önemsizdir.) " + TG,
          "In front of a bakery a sign of weight {W} N hangs from a chain fixed horizontally to the shop wall and a second chain fixed to the eaves at {deg}° to the vertical. What is the tension in the chain to the eaves, in N? (The chains are light.) " + TG,
          "Vor einer Bäckerei hängt ein Schild mit der Gewichtskraft {W} N an einer waagerecht an der Hauswand befestigten Kette und an einer zweiten Kette zur Dachtraufe, die {deg}° mit der Senkrechten bildet. Wie groß ist die Kraft in der Kette zur Traufe in N? (Die Ketten sind leicht.) " + TG)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-izgara-eksik" (12 | vektör | kolay): kareli düzlemde dengeyi sağlayan üçüncü kuvvet (FİZ.12.1.2)
  // =====================================================================================
  // F1 = (a1, b1), F2 = (Sx − a1, Sy − b1) kare; p seçimi bileşkeyi (Sx, Sy) belirler. Çizim: 10×7 kare, başlangıç (5, 4).
  const V7 = (sv) => ({ p: { values: [1, 2, 3, 4] }, Sx: "pick(p, 3, 4, -3, -4)", Sy: "pick(p, 4, 3, 4, -3)", a1: { values: [-3, -2, -1, 1, 2, 4, 5] }, b1: { values: [-3, -2, 1, 2, 3, 4] }, k: { values: sv },
    a2: "Sx - a1", b2: "Sy - b1", R: "k * sqrt(Sx * Sx + Sy * Sy)" });
  const W7 = ["abs(a2) <= 5", "b2 >= -3", "b2 <= 4", "a2 * a2 + b2 * b2 > 0", "a1 * b2 != a2 * b1", ...dist(["R", "k * (abs(Sx) + abs(Sy))", "k * abs(Sx)", "k * abs(Sy)", "k * (Sx * Sx + Sy * Sy)"])];
  const D7 = ["k * (abs(Sx) + abs(Sy))", "k * abs(Sx)", "k * abs(Sy)", "k * (Sx * Sx + Sy * Sy)"];
  const ST7 = X((w) => [
    w("Denge için F₁ + F₂ + F₃ = 0 olmalıdır; F₃, F₁ + F₂ bileşkesinin tersidir. Kareleri sayın: F₁ = ({a1}, {b1}), F₂ = ({a2}, {b2}) kare → F₁ + F₂ = ({Sx}, {Sy}) kare.",
      "For equilibrium F₁ + F₂ + F₃ = 0, so F₃ is the reverse of F₁ + F₂. Count squares: F₁ = ({a1}, {b1}), F₂ = ({a2}, {b2}) squares → F₁ + F₂ = ({Sx}, {Sy}) squares.",
      "Im Gleichgewicht gilt F₁ + F₂ + F₃ = 0; F₃ ist die Umkehrung von F₁ + F₂. Kästchen zählen: F₁ = ({a1}, {b1}), F₂ = ({a2}, {b2}) Kästchen → F₁ + F₂ = ({Sx}, {Sy}) Kästchen."),
    w("|F₃| = √({Sx}² + {Sy}²) = {=sqrt(Sx*Sx+Sy*Sy)} kare = {=sqrt(Sx*Sx+Sy*Sy)}·{k} N = {R} N.",
      "|F₃| = √({Sx}² + {Sy}²) = {=sqrt(Sx*Sx+Sy*Sy)} squares = {=sqrt(Sx*Sx+Sy*Sy)}·{k} N = {R} N.",
      "|F₃| = √({Sx}² + {Sy}²) = {=sqrt(Sx*Sx+Sy*Sy)} Kästchen = {=sqrt(Sx*Sx+Sy*Sy)}·{k} N = {R} N.")]);
  const fg7 = (ciz) => (v, f) => {
    const s = f.svg(340, 196), x0 = 64, y0 = 14, c = 22;
    s.add(f.vektorIzgara({ x: x0, y: y0, cols: 10, rows: 7, c, vektorler: [["F₁", 5, 4, v.a1, v.b1], ["F₂", 5, 4, v.a2, v.b2]], olcek: FC(f, "1 kare = " + v.k + " N", "1 square = " + v.k + " N", "1 Kästchen = " + v.k + " N") }));
    s.add(ciz(f, x0 + 5 * c, y0 + 4 * c));
    return s;
  };
  QB.add({
    id: "fiz12-vektor-izgara-eksik-kuvvet-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-izgara-eksik", unit: "N", decimals: 0,
    scenarios: [
      { // k1 masadaki halka
        vars: V7([1, 2, 3, 4, 5]), where: W7, answer: "R", distractors: D7, steps: ST7, figure: fg7((f, x, y) => f.circle(x, y, 6, "obj")),
        text: X((w) => w("Yatay masa üzerindeki hafif bir halkaya üç ip bağlıdır. İplerden ikisinin halkaya uyguladığı F₁ ve F₂ kuvvetleri, üstten görünüşü verilen kareli düzlemde gösterilmiştir (1 kare kenarı {k} N). Halka dengede olduğuna göre üçüncü ipin uyguladığı F₃ kuvvetinin büyüklüğü kaç N'dur? (Sürtünme önemsizdir.)",
          "Three strings are tied to a light ring on a level table. The forces F₁ and F₂ of two strings are drawn on the squared grid, seen from above (1 square side = {k} N). The ring is in equilibrium; what is the magnitude of the force F₃ of the third string, in N? (Friction is negligible.)",
          "An einem leichten Ring auf einem waagerechten Tisch sind drei Schnüre befestigt. Die Kräfte F₁ und F₂ zweier Schnüre sind im Kästchenraster in Draufsicht gezeichnet (1 Kästchenseite = {k} N). Der Ring ist im Gleichgewicht; wie groß ist die Kraft F₃ der dritten Schnur in N? (Reibung ist vernachlässigbar.)")),
      },
      { // k2 hava masasında mıknatıslarla tutulan disk
        vars: V7([2, 3, 4, 5, 6]), where: W7, answer: "R", distractors: D7, steps: ST7, figure: fg7((f, x, y) => f.circle(x, y, 8, "obj") + f.circle(x, y, 2.5, "acc")),
        text: X((w) => w("Hava masasında süzülen mıknatıslı bir diske masa kenarındaki üç mıknatıs yatay kuvvet uyguluyor ve disk durgun kalıyor. Mıknatıslardan ikisinin uyguladığı F₁ ve F₂ kuvvetleri kareli düzlemde verilmiştir (1 kare kenarı {k} N). Üçüncü mıknatısın uyguladığı kuvvetin büyüklüğü kaç N'dur?",
          "Three magnets at the edges of an air table exert horizontal forces on a magnetic puck, which stays at rest. The forces F₁ and F₂ of two magnets are given on the squared grid (1 square side = {k} N). What is the magnitude of the force of the third magnet, in N?",
          "Drei Magnete am Rand eines Lufttisches üben waagerechte Kräfte auf einen magnetischen Puck aus, der in Ruhe bleibt. Die Kräfte F₁ und F₂ zweier Magnete sind im Kästchenraster gegeben (1 Kästchenseite = {k} N). Wie groß ist die Kraft des dritten Magneten in N?")),
      },
      { // k3 uzayda iticilerle duran paket
        vars: V7([10, 20, 30, 40, 50]), where: W7, answer: "R", distractors: D7, steps: ST7, figure: fg7((f, x, y) => f.rect(x - 7, y - 7, 14, 14, "obj", 2)),
        text: X((w) => w("Uzay istasyonunun yakınında süzülen bir kargo modülünün üç iticisi aynı anda çalışıyor. İki iticinin modüle uyguladığı F₁ ve F₂ kuvvetleri, hareket düzlemini gösteren kareli şekilde verilmiştir (1 kare kenarı {k} N). Modülün hızı değişmediğine göre üçüncü iticinin kuvveti kaç N'dur?",
          "Three thrusters of a cargo module drifting near a space station fire at the same time. The forces F₁ and F₂ of two thrusters on the module are drawn on the squared grid showing the plane of motion (1 square side = {k} N). The module's velocity does not change; what is the force of the third thruster, in N?",
          "Bei einem Frachtmodul, das in der Nähe einer Raumstation treibt, zünden drei Triebwerke gleichzeitig. Die Kräfte F₁ und F₂ zweier Triebwerke sind im Kästchenraster der Bewegungsebene gezeichnet (1 Kästchenseite = {k} N). Die Geschwindigkeit des Moduls ändert sich nicht; wie groß ist die Kraft des dritten Triebwerks in N?")),
      },
      { // k4 römorkörlerle tutulan gemi
        vars: V7([100, 200, 300, 400, 500]), where: W7, answer: "R", distractors: D7, steps: ST7, figure: fg7((f, x, y) => f.simgeBuyuk("boat", x, y, 0.55)),
        text: X((w) => w("Limanda yanaşmayı bekleyen bir gemiye iki römorkör halatla F₁ ve F₂ yatay kuvvetlerini uyguluyor; kuvvetler üstten görünüşteki kareli düzlemde verilmiştir (1 kare kenarı {k} N). Gemi akıntının uyguladığı yatay kuvvet sayesinde hareketsiz kaldığına göre akıntının gemiye uyguladığı kuvvet kaç N'dur?",
          "In a harbour two tugs pull a waiting ship with horizontal rope forces F₁ and F₂, given on the squared grid in top view (1 square side = {k} N). The ship stays still because of the horizontal force of the current. What force, in N, does the current exert on the ship?",
          "Im Hafen ziehen zwei Schlepper ein wartendes Schiff mit den waagerechten Seilkräften F₁ und F₂, die im Kästchenraster in Draufsicht gegeben sind (1 Kästchenseite = {k} N). Das Schiff bleibt wegen der waagerechten Kraft der Strömung in Ruhe. Welche Kraft in N übt die Strömung auf das Schiff aus?")),
      },
      { // k5 çadır direği tepesindeki gergi ipleri
        vars: V7([5, 10, 15, 20, 25]), where: W7, answer: "R", distractors: D7, steps: ST7, figure: fg7((f, x, y) => f.circle(x, y, 6, "obj") + f.line(x - 4, y - 4, x + 4, y + 4, "thin") + f.line(x - 4, y + 4, x + 4, y - 4, "thin")),
        text: X((w) => w("Bir kamp çadırının düşey direğinin tepesine üç gergi ipi bağlıdır. İki ipin direğe uyguladığı kuvvetlerin yatay bileşenleri F₁ ve F₂, üstten görünüşteki kareli düzlemde verilmiştir (1 kare kenarı {k} N). Direk yana yatmadığına göre üçüncü ipin yatay bileşeninin büyüklüğü kaç N'dur?",
          "Three guy ropes are tied to the top of a tent's vertical pole. The horizontal components F₁ and F₂ of two ropes' forces on the pole are given on the squared grid in top view (1 square side = {k} N). The pole does not lean; what is the size of the horizontal component of the third rope, in N?",
          "An der Spitze der senkrechten Zeltstange sind drei Spannleinen befestigt. Die waagerechten Komponenten F₁ und F₂ der Kräfte zweier Leinen sind im Kästchenraster in Draufsicht gegeben (1 Kästchenseite = {k} N). Die Stange neigt sich nicht; wie groß ist die waagerechte Komponente der dritten Leine in N?")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-max-yuk" (12 | vektör | kolay): ip dayanımına göre asılabilecek en büyük kütle (FİZ.12.1.2)
  // =====================================================================================
  const ST8 = X((w) => [
    w("İpler düşeyle eşit açı yaptığından iki ipteki gerilme eşittir ve yük arttıkça ikisi birlikte artar. En büyük yükte her ipte T = {Tm} N olur.",
      "The ropes make equal angles with the vertical, so both tensions are equal and grow together with the load. At the largest load each rope carries T = {Tm} N.",
      "Die Seile bilden gleiche Winkel mit der Senkrechten, also sind beide Kräfte gleich und wachsen mit der Last. Bei der größten Last trägt jedes Seil T = {Tm} N."),
    w("Düşey denge: m·g = 2·T·cos {deg}° = 2·{Tm}·{c} = {=2*Tm*c} N → m = {=2*Tm*c} / 10 = {m} kg.",
      "Vertical balance: m·g = 2·T·cos {deg}° = 2·{Tm}·{c} = {=2*Tm*c} N → m = {=2*Tm*c} / 10 = {m} kg.",
      "Senkrechtes Gleichgewicht: m·g = 2·T·cos {deg}° = 2·{Tm}·{c} = {=2*Tm*c} N → m = {=2*Tm*c} / 10 = {m} kg.")]);
  const D8 = ["Tm * c / 10", "2 * Tm / 10", "2 * Tm * s / 10", "Tm / 10"];
  const V8 = (ts) => ({ Tm: { values: ts }, ...AC, m: "2 * Tm * c / 10" });
  const W8 = [isInt("m"), ...dist(["m", ...D8])];
  const fg8 = (tur, dayanak, tabela) => (v, f) => asili(f, { aL: v.deg, aR: v.deg, etL: v.deg + "°", etR: v.deg + "°", tur, dayanak, tabela, ipL: "T ≤ " + v.Tm + " N", G: "m = ?" });
  QB.add({
    id: "fiz12-vektor-ip-dayanim-max-kutle-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-max-yuk", unit: "kg", decimals: 0,
    scenarios: [
      { // k1 avize
        vars: V8([100, 150, 200, 250, 300]), where: W8, answer: "m", distractors: D8, steps: ST8, figure: fg8("avize", "tavan"),
        text: X((w) => w("Bir salonun tavanına, düşeyle {deg}° açı yapan iki eşit zincirle bir avize asılacaktır. Her bir zincir en çok {Tm} N gerilmeye dayanabildiğine göre asılabilecek avizenin kütlesi en çok kaç kg olabilir? (g = 10 m/s²) " + TG,
          "A chandelier is to be hung from a hall ceiling by two equal chains, each at {deg}° to the vertical. Each chain can withstand at most {Tm} N. What is the largest mass of chandelier, in kg, that can be hung? (g = 10 m/s²) " + TG,
          "Ein Kronleuchter soll an zwei gleichen Ketten, die jeweils {deg}° mit der Senkrechten bilden, an einer Saaldecke aufgehängt werden. Jede Kette hält höchstens {Tm} N aus. Wie groß darf die Masse des Kronleuchters höchstens sein, in kg? (g = 10 m/s²) " + TG)),
      },
      { // k2 konser hoparlörü iki direk arasında
        vars: V8([500, 600, 750, 800, 1000]), where: W8, answer: "m", distractors: D8, steps: ST8, figure: fg8("hoparlor", "direk"),
        text: X((w) => w("Açık hava konserinde bir hoparlör, iki çelik direğe bağlı ve düşeyle {deg}° açı yapan iki kabloyla sahnenin ortasına asılacaktır. Kabloların her biri en çok {Tm} N gerilmeye dayanıyor. Hoparlörün kütlesi en çok kaç kg olabilir? (g = 10 m/s²) " + TG,
          "At an open-air concert a loudspeaker is to be hung over the middle of the stage from two cables fixed to steel masts, each at {deg}° to the vertical. Each cable withstands at most {Tm} N. What is the largest possible mass of the loudspeaker, in kg? (g = 10 m/s²) " + TG,
          "Bei einem Open-Air-Konzert soll ein Lautsprecher an zwei Kabeln, die an Stahlmasten befestigt sind und jeweils {deg}° mit der Senkrechten bilden, über der Bühnenmitte hängen. Jedes Kabel hält höchstens {Tm} N aus. Wie groß darf die Masse des Lautsprechers höchstens sein, in kg? (g = 10 m/s²) " + TG)),
      },
      { // k3 sokak süsü / tabela iki duvar arasında
        vars: V8([150, 200, 250, 300, 400]), where: W8, answer: "m", distractors: D8, steps: ST8, figure: fg8("tabela", "duvar", ["BAYRAM", "PARTY", "FEST"]),
        text: X((w) => w("Belediye, bayram için karşılıklı iki bina duvarına bağlanan iki halatla sokağın ortasına bir afiş panosu asacak; halatlar düşeyle {deg}° açı yapacak. Her halat en çok {Tm} N gerilmeye dayanabiliyorsa panonun kütlesi en çok kaç kg olabilir? (g = 10 m/s²) " + TG,
          "For a festival the town will hang a banner board over the middle of a street from two ropes fixed to facing building walls; the ropes will make {deg}° with the vertical. If each rope can take at most {Tm} N, what is the largest mass of the board, in kg? (g = 10 m/s²) " + TG,
          "Zum Fest will die Gemeinde eine Plakattafel an zwei Seilen, die an gegenüberliegenden Hauswänden befestigt sind, über der Straßenmitte aufhängen; die Seile bilden {deg}° mit der Senkrechten. Hält jedes Seil höchstens {Tm} N aus, wie groß darf die Masse der Tafel höchstens sein, in kg? (g = 10 m/s²) " + TG)),
      },
      { // k4 çiçek sepeti
        vars: V8([50, 75, 100, 125, 150]), where: W8, answer: "m", distractors: D8, steps: ST8, figure: fg8("basket", "tavan"),
        text: X((w) => w("Bir kafenin girişine, tavandaki iki kancaya bağlı ve düşeyle {deg}° açı yapan iki ince iple çiçek sepeti asılacaktır. İplerin her biri en çok {Tm} N gerilmeye dayanabildiğine göre sepetin kütlesi en çok kaç kg olabilir? (g = 10 m/s²) " + TG,
          "A flower basket is to hang at a café entrance from two thin cords tied to two ceiling hooks, each at {deg}° to the vertical. Each cord can take at most {Tm} N. What is the largest mass of the basket, in kg? (g = 10 m/s²) " + TG,
          "Am Eingang eines Cafés soll ein Blumenkorb an zwei dünnen Schnüren hängen, die an zwei Deckenhaken befestigt sind und jeweils {deg}° mit der Senkrechten bilden. Jede Schnur hält höchstens {Tm} N aus. Wie groß darf die Masse des Korbs höchstens sein, in kg? (g = 10 m/s²) " + TG)),
      },
      { // k5 iki direk arasında spot
        vars: V8([200, 250, 300, 400, 500]), where: W8, answer: "m", distractors: D8, steps: ST8, figure: fg8("spot", "direk"),
        text: X((w) => w("Bir stadyumda iki aydınlatma direği arasına gerilen ve düşeyle {deg}° açı yapan iki halatın birleştiği noktaya bir projektör asılacaktır. Her halat en çok {Tm} N gerilmeye dayanıyor. Projektörün kütlesi en çok kaç kg olabilir? (g = 10 m/s²) " + TG,
          "In a stadium a floodlight is to be hung where two ropes stretched between two lighting masts meet; each rope makes {deg}° with the vertical. Each rope withstands at most {Tm} N. What is the largest mass of the floodlight, in kg? (g = 10 m/s²) " + TG,
          "In einem Stadion soll ein Strahler an der Stelle hängen, an der sich zwei zwischen zwei Lichtmasten gespannte Seile treffen; jedes Seil bildet {deg}° mit der Senkrechten. Jedes Seil hält höchstens {Tm} N aus. Wie groß darf die Masse des Strahlers höchstens sein, in kg? (g = 10 m/s²) " + TG)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-makara-denge" (12 | vektör | kolay): iki makaralı düzenekte ortadaki yükün dengesi (FİZ.12.1.2)
  // =====================================================================================
  // İki sabit makara; uçlarda eşit yükler, ortada düğüme asılı yük. o: {deg, yanTur, ortaTur, yanEt, ortaEt}
  const makaraDz = (f, o) => {
    const s = f.svg(340, 206), xa = 90, xb = 250, yp = 38, r = 11, cx = 170, ky = yp + 80 / Math.tan(o.deg * RAD);
    s.add(f.tavan(60, 280, 14), f.line(xa, 14, xa, yp), f.line(xb, 14, xb, yp), f.makara(xa, yp, r), f.makara(xb, yp, r));
    s.add(f.line(xa, yp - r, cx, ky), f.line(xb, yp - r, cx, ky), f.dashed(cx, ky, cx, ky - 54), f.dot(cx, ky, 2.5));
    s.add(f.line(xa - r, yp, xa - r, 112), f.line(xb + r, yp, xb + r, 112));
    s.add(yuk(f, o.yanTur, xa - r, 112), yuk(f, o.yanTur, xb + r, 112));
    s.add(H(f, xa - r - 26, 132, o.yanEt, { a: "end" }), H(f, xb + r + 26, 132, o.yanEt, { a: "start" }));
    s.add(H(f, cx - 10, ky - 34, o.deg + "°", { size: 11, a: "end" }), H(f, cx + 10, ky - 34, o.deg + "°", { size: 11, a: "start" }));
    s.add(f.line(cx, ky, cx, ky + 12), yuk(f, o.ortaTur, cx, ky + 12), H(f, cx + 34, ky + 30, o.ortaEt, { a: "start" }));
    return s;
  };
  const ST9 = X((w) => [
    w("Makaralar sürtünmesiz olduğundan ipin her parçasındaki gerilme, uçtaki yükün ağırlığına eşittir: T = {m1}·10 = {=10*m1} N.",
      "The pulleys are frictionless, so the tension everywhere in the rope equals the weight of an end load: T = {m1}·10 = {=10*m1} N.",
      "Die Rollen sind reibungsfrei, daher ist die Seilkraft überall gleich der Gewichtskraft einer Endlast: T = {m1}·10 = {=10*m1} N."),
    w("Düğümde düşey denge: 2·T·cos {deg}° = m₃·g → m₃ = 2·{m1}·{c} = {m3} kg.", "Vertical balance at the knot: 2·T·cos {deg}° = m₃·g → m₃ = 2·{m1}·{c} = {m3} kg.", "Senkrechtes Gleichgewicht am Knoten: 2·T·cos {deg}° = m₃·g → m₃ = 2·{m1}·{c} = {m3} kg.")]);
  const ST9b = X((w) => [
    w("Makaralar sürtünmesiz olduğundan ipteki gerilme her yerde T = m·g'dir (m: uçtaki yüklerden birinin kütlesi). Düğümde iki ip parçasının düşey bileşenleri ortadaki yükü taşır.",
      "The pulleys are frictionless, so the tension is T = m·g everywhere (m: mass of one end load). At the knot the vertical components of the two rope parts carry the middle load.",
      "Die Rollen sind reibungsfrei, die Seilkraft ist überall T = m·g (m: Masse einer Endlast). Am Knoten tragen die senkrechten Komponenten beider Seilstücke die mittlere Last."),
    w("2·m·g·cos {deg}° = {m3}·g → m = {m3} / (2·{c}) = {m1} kg.", "2·m·g·cos {deg}° = {m3}·g → m = {m3} / (2·{c}) = {m1} kg.", "2·m·g·cos {deg}° = {m3}·g → m = {m3} / (2·{c}) = {m1} kg.")]);
  const D9 = ["m1 * c", "2 * m1", "2 * m1 * s", "m1 / c"];
  const D9b = ["m3 / 2", "m3 / (2 * s)", "m3 * c", "m3 / c"];
  const V9 = (ms) => ({ m1: { values: ms }, ...AC, m3: "2 * m1 * c" });
  const V9b = (ms) => ({ m3: { values: ms }, ...AC, m1: "m3 / (2 * c)" });
  const W9 = [isInt("m3"), ...dist(["m3", ...D9])], W9b = [isInt("m1"), ...dist(["m1", ...D9b])];
  const fg9 = (yanTur, ortaTur, bilinen) => (v, f) => makaraDz(f, { deg: v.deg, yanTur, ortaTur, yanEt: bilinen ? f.n(v.m1) + " kg" : "m = ?", ortaEt: bilinen ? "m₃ = ?" : f.n(v.m3) + " kg" });
  QB.add({
    id: "fiz12-vektor-makara-denge-kutle-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-makara-denge", unit: "kg", decimals: 0,
    scenarios: [
      { // k1 spor salonu: makaralı ağırlık düzeneği
        vars: V9([5, 10, 15, 20, 25]), where: W9, answer: "m3", distractors: D9, steps: ST9, figure: fg9("weight", "weight", true),
        text: X((w) => w("Bir spor salonunda aynı yükseklikteki iki sürtünmesiz makaradan geçen bir halatın iki ucuna, her biri {m1} kg olan ağırlık plakaları asılmıştır. Halatın makaralar arasındaki ortasına bağlanan üçüncü ağırlık, iki ip parçası düşeyle {deg}° açı yapacak biçimde dengede kalıyor. Ortadaki kütle kaç kg'dır? " + TG,
          "In a gym a cable passes over two frictionless pulleys at the same height, with a weight plate of {m1} kg hung at each end. A third weight tied to the middle of the cable between the pulleys stays in equilibrium with both cable parts at {deg}° to the vertical. What is the middle mass, in kg? " + TG,
          "In einem Fitnessstudio läuft ein Seil über zwei reibungsfreie Rollen gleicher Höhe; an beiden Enden hängt je eine Hantelscheibe von {m1} kg. Ein drittes Gewicht in der Mitte des Seils zwischen den Rollen bleibt im Gleichgewicht, wobei beide Seilstücke {deg}° mit der Senkrechten bilden. Wie groß ist die mittlere Masse in kg? " + TG)),
      },
      { // k2 kum kovaları ve lamba
        vars: V9([5, 10, 15, 20, 25]), where: W9, answer: "m3", distractors: D9, steps: ST9, figure: fg9("bucket", "lamba", true),
        text: X((w) => w("Bir sanat atölyesinde tavandaki iki makaradan geçen halatın uçlarına her biri {m1} kg olan kum kovaları, ortasına ise bir sarkıt lamba asılmıştır. Halatın lambaya bağlı iki parçası düşeyle {deg}° açı yapıyor ve düzenek dengededir. Lambanın kütlesi kaç kg'dır? (Makaralar sürtünmesizdir.) " + TG,
          "In an art studio a rope runs over two ceiling pulleys; sand buckets of {m1} kg each hang at its ends and a pendant lamp hangs from its middle. The two rope parts at the lamp make {deg}° with the vertical and the set-up is in equilibrium. What is the mass of the lamp, in kg? (The pulleys are frictionless.) " + TG,
          "In einem Kunstatelier läuft ein Seil über zwei Deckenrollen; an den Enden hängen Sandeimer zu je {m1} kg, in der Mitte eine Hängelampe. Die beiden Seilstücke an der Lampe bilden {deg}° mit der Senkrechten, und die Anordnung ist im Gleichgewicht. Wie groß ist die Masse der Lampe in kg? (Die Rollen sind reibungsfrei.) " + TG)),
      },
      { // k3 tiyatro dekoru ve karşı ağırlık torbaları
        vars: V9([10, 15, 20, 25, 30]), where: W9, answer: "m3", distractors: D9, steps: ST9, figure: fg9("torba", "tabela", true),
        text: X((w) => w("Bir tiyatro sahnesinde dekor panosu, sahne üstündeki iki sürtünmesiz makaradan geçen halatın ortasına asılıdır; halatın iki ucunda her biri {m1} kg olan karşı ağırlık torbaları sarkıyor. Panoya bağlı halat parçaları düşeyle {deg}° açı yaparken sistem dengededir. Panonun kütlesi kaç kg'dır? " + TG,
          "On a theatre stage a scenery panel hangs from the middle of a rope that runs over two frictionless pulleys above the stage; counterweight bags of {m1} kg each hang at the rope's ends. The system is in equilibrium with the rope parts at the panel making {deg}° with the vertical. What is the mass of the panel, in kg? " + TG,
          "Auf einer Theaterbühne hängt eine Kulissentafel in der Mitte eines Seils, das über zwei reibungsfreie Rollen über der Bühne läuft; an den Seilenden hängen Gegengewichtssäcke zu je {m1} kg. Das System ist im Gleichgewicht, während die Seilstücke an der Tafel {deg}° mit der Senkrechten bilden. Wie groß ist die Masse der Tafel in kg? " + TG)),
      },
      { // k4 (ters) saksı ve su bidonları
        vars: V9b([12, 24, 36, 48, 60]), where: W9b, answer: "m1", distractors: D9b, steps: ST9b, figure: fg9("bucket", "saksi", false),
        text: X((w) => w("Bir serada {m3} kg kütleli bir saksı, aynı yükseklikteki iki sürtünmesiz makaradan geçen ipin ortasına asılacak; ipin iki ucuna eşit kütleli su bidonları bağlanacaktır. Dengede ipin saksıya bağlı iki parçasının düşeyle {deg}° açı yapması istendiğine göre her bir bidonun kütlesi kaç kg olmalıdır? " + TG,
          "In a greenhouse a plant pot of {m3} kg is to hang from the middle of a rope passing over two frictionless pulleys at the same height, with water cans of equal mass tied at the two ends. In equilibrium the two rope parts at the pot should make {deg}° with the vertical. What must the mass of each can be, in kg? " + TG,
          "In einem Gewächshaus soll ein Blumentopf von {m3} kg in der Mitte eines Seils hängen, das über zwei reibungsfreie Rollen gleicher Höhe läuft; an beiden Enden werden gleich schwere Wasserkanister befestigt. Im Gleichgewicht sollen die beiden Seilstücke am Topf {deg}° mit der Senkrechten bilden. Welche Masse muss jeder Kanister haben, in kg? " + TG)),
      },
      { // k5 (ters) kuş kafesi ve kum torbaları
        vars: V9b([8, 16, 24, 32, 40]), where: W9b, answer: "m1", distractors: D9b, steps: ST9b, figure: fg9("torba", "kafes", false),
        text: X((w) => w("Bir hayvanat bahçesinde {m3} kg kütleli bir kuş kafesi, iki ağaca asılı sürtünmesiz makaralardan geçen halatın ortasına bağlanacak; halatın uçlarına eşit kum torbaları asılacak. Dengede halatın kafese bağlı parçalarının düşeyle {deg}° açı yapması için her bir kum torbasının kütlesi kaç kg olmalıdır? " + TG,
          "At a zoo a bird cage of {m3} kg is to be tied to the middle of a rope that passes over frictionless pulleys hung on two trees; equal sand bags will hang at the rope's ends. For the rope parts at the cage to make {deg}° with the vertical in equilibrium, what must the mass of each sand bag be, in kg? " + TG,
          "In einem Zoo soll ein Vogelkäfig von {m3} kg in der Mitte eines Seils befestigt werden, das über an zwei Bäumen hängende reibungsfreie Rollen läuft; an den Seilenden hängen gleich schwere Sandsäcke. Damit die Seilstücke am Käfig im Gleichgewicht {deg}° mit der Senkrechten bilden, welche Masse muss jeder Sandsack haben, in kg? " + TG)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-iki-halat" (12 | vektör | kolay): simetrik iki halatla çekilen cisimde direnç kuvveti (FİZ.12.1.2)
  // =====================================================================================
  // Üstten görünüş: cisim sağda, iki halat sola açılır; direnç kuvveti sağa. o: {deg, ciz (cisim), cek (çeken simge adı), T, alt}
  const ikiHalat = (f, o) => {
    const s = f.svg(340, 196), cx = 256, cy = 98, L = o.deg === 37 ? 130 : 108, a = o.deg * RAD, dx = L * Math.cos(a), dy = L * Math.sin(a);
    s.add(f.dashed(cx - 170, cy, cx, cy), f.line(cx, cy, cx - dx, cy - dy), f.line(cx, cy, cx - dx, cy + dy));
    s.add(f.simgeBuyuk(o.cek, cx - dx - 8, cy - dy, 0.6), f.simgeBuyuk(o.cek, cx - dx - 8, cy + dy, 0.6));
    s.add(o.ciz(f, cx + 18, cy));
    s.add(f.arrow(cx + 40, cy, cx + 78, cy, "acc", 8), H(f, cx + 62, cy - 14, "F = ?", { cls: "acc" }));
    s.add(H(f, cx - 44, cy - 10, o.deg + "°", { size: 11, a: "end" }), H(f, cx - 44, cy + 12, o.deg + "°", { size: 11, a: "end" }));
    s.add(H(f, cx - dx / 2, cy - dy / 2 - 14, "T = " + o.T + " N", { cls: "b" }));
    s.add(H(f, 170, 190, o.alt || "", { cls: "mut" }));
    return s;
  };
  const ST10 = X((w) => [
    w("Hız sabit (ya da cisim durgun) olduğundan net kuvvet sıfırdır. Halatların harekete dik bileşenleri birbirini götürür; harekete paralel bileşenler direnç kuvvetini dengeler.",
      "The velocity is constant (or the body is at rest), so the net force is zero. The rope components perpendicular to the motion cancel; the components along it balance the resistive force.",
      "Die Geschwindigkeit ist konstant (oder der Körper ruht), also ist die resultierende Kraft null. Die Seilkomponenten senkrecht zur Bewegung heben sich auf; die Komponenten längs der Bewegung gleichen die Widerstandskraft aus."),
    w("F = 2·T·cos {deg}° = 2·{T}·{c} = {F} N.", "F = 2·T·cos {deg}° = 2·{T}·{c} = {F} N.", "F = 2·T·cos {deg}° = 2·{T}·{c} = {F} N.")]);
  const D10 = ["T * c", "2 * T", "2 * T * s", "T"];
  const V10 = (ts) => ({ T: { values: ts }, ...AC, F: "2 * T * c" });
  const W10 = [isInt("F"), ...dist(["F", ...D10])];
  const fg10 = (cek, ciz) => (v, f) => ikiHalat(f, { deg: v.deg, cek, ciz, T: v.T, alt: ustten(f) });
  QB.add({
    id: "fiz12-vektor-iki-halat-direnc-kolay", subject: "fizik", topic: "vektor", grade: 12, level: 1,
    aile: "v12p1-iki-halat", unit: "N", decimals: 0,
    scenarios: [
      { // k1 iki römorkör gemiyi sabit hızla çekiyor
        vars: V10([1000, 1500, 2000, 2500, 3000]), where: W10, answer: "F", distractors: D10, steps: ST10, figure: fg10("boat", (f, x, y) => f.rect(x - 22, y - 10, 44, 20, "obj", 8)),
        text: X((w) => w("Arızalanan bir gemiyi iki römorkör, gemiye bağlı iki halatla çekiyor. Halatların her biri geminin hareket doğrultusuyla {deg}° açı yapıyor ve her birindeki gerilme {T} N'dur. Gemi sabit hızla ilerlediğine göre suyun gemiye uyguladığı direnç kuvveti kaç N'dur? " + TG,
          "Two tugs tow a disabled ship with two ropes tied to it. Each rope makes {deg}° with the ship's direction of motion and carries a tension of {T} N. The ship moves at constant speed; what is the water's resistive force on the ship, in N? " + TG,
          "Zwei Schlepper ziehen ein manövrierunfähiges Schiff an zwei Seilen. Jedes Seil bildet {deg}° mit der Fahrtrichtung und hat die Seilkraft {T} N. Das Schiff fährt mit konstanter Geschwindigkeit; wie groß ist die Widerstandskraft des Wassers in N? " + TG)),
      },
      { // k2 kanal kıyısından mavna
        vars: V10([200, 250, 300, 400, 500]), where: W10, answer: "F", distractors: D10, steps: ST10, figure: fg10("person", (f, x, y) => f.rect(x - 24, y - 9, 48, 18, "obj", 3)),
        text: X((w) => w("Dar bir kanalda bir mavnayı, iki kıyıdan birer kişi halatla çekiyor. Halatların her biri kanal doğrultusuyla {deg}° açı yapıyor ve her birindeki gerilme {T} N'dur. Mavna sabit hızla ilerlediğine göre suyun uyguladığı direnç kuvveti kaç N'dur? " + TG,
          "In a narrow canal a barge is pulled by two people, one on each bank, using ropes. Each rope makes {deg}° with the canal and carries a tension of {T} N. The barge moves at constant speed; what is the resistive force of the water, in N? " + TG,
          "In einem schmalen Kanal ziehen zwei Personen, je eine an jedem Ufer, einen Lastkahn an Seilen. Jedes Seil bildet {deg}° mit dem Kanal und hat die Seilkraft {T} N. Der Kahn fährt mit konstanter Geschwindigkeit; wie groß ist die Widerstandskraft des Wassers in N? " + TG)),
      },
      { // k3 iki kişi kızağı karda çekiyor
        vars: V10([50, 75, 100, 125, 150]), where: W10, answer: "F", distractors: D10, steps: ST10, figure: fg10("person", (f, x, y) => f.simgeBuyuk("sled", x, y, 0.8)),
        text: X((w) => w("Karlı bir düzlükte iki arkadaş, odun yüklü bir kızağı iki iple yatay olarak çekiyor. İplerin her biri kızağın hareket doğrultusuyla {deg}° açı yapıyor ve her ipteki gerilme {T} N'dur. Kızak sabit hızla kaydığına göre karın kızağa uyguladığı sürtünme kuvveti kaç N'dur? " + TG,
          "On a snowy plain two friends pull a sled loaded with firewood horizontally with two ropes. Each rope makes {deg}° with the sled's direction of motion and carries {T} N. The sled slides at constant speed; what friction force, in N, does the snow exert on it? " + TG,
          "Auf einer verschneiten Ebene ziehen zwei Freunde einen mit Holz beladenen Schlitten mit zwei Seilen waagerecht. Jedes Seil bildet {deg}° mit der Bewegungsrichtung und hat die Seilkraft {T} N. Der Schlitten gleitet mit konstanter Geschwindigkeit; welche Reibungskraft in N übt der Schnee aus? " + TG)),
      },
      { // k4 iki traktör saplanan kamyonu çekiyor ama kımıldamıyor
        vars: V10([2000, 2500, 3000, 4000, 5000]), where: W10, answer: "F", distractors: D10, steps: ST10, figure: fg10("car", (f, x, y) => f.simgeBuyuk("car", x, y, 0.8)),
        text: X((w) => w("Çamura saplanan bir kamyonu iki traktör, kamyona bağlı iki halatla çekiyor; halatların her biri kamyonun ön-arka doğrultusuyla {deg}° açı yapıyor ve her birindeki gerilme {T} N'dur. Kamyon yerinden kımıldamadığına göre çamurun kamyona uyguladığı yatay direnç kuvveti kaç N'dur? " + TG,
          "Two tractors pull a truck stuck in mud with two ropes; each rope makes {deg}° with the truck's front-to-back line and carries {T} N. The truck does not move; what horizontal resistive force, in N, does the mud exert on it? " + TG,
          "Zwei Traktoren ziehen einen im Schlamm steckenden Lkw an zwei Seilen; jedes Seil bildet {deg}° mit der Längsachse des Lkw und hat die Seilkraft {T} N. Der Lkw bewegt sich nicht; welche waagerechte Widerstandskraft in N übt der Schlamm aus? " + TG)),
      },
      { // k5 iki çocuk çim üzerinde oyuncak vagonu çekiyor
        vars: V10([20, 25, 30, 40, 50]), where: W10, answer: "F", distractors: D10, steps: ST10, figure: fg10("person", (f, x, y) => f.simgeBuyuk("wagon", x, y, 0.8)),
        text: X((w) => w("İki çocuk, çimenlikte bir oyuncak vagonu iki iple yatay olarak çekiyor. İplerin her biri vagonun hareket doğrultusuyla {deg}° açı yapıyor ve her ipteki gerilme {T} N'dur. Vagon sabit hızla ilerlediğine göre çimin vagona uyguladığı toplam direnç kuvveti kaç N'dur? " + TG,
          "Two children pull a toy wagon across a lawn horizontally with two ropes. Each rope makes {deg}° with the wagon's direction of motion and carries {T} N. The wagon moves at constant speed; what is the total resistive force of the grass on it, in N? " + TG,
          "Zwei Kinder ziehen einen Spielzeugwagen mit zwei Seilen waagerecht über den Rasen. Jedes Seil bildet {deg}° mit der Bewegungsrichtung und hat die Seilkraft {T} N. Der Wagen fährt mit konstanter Geschwindigkeit; wie groß ist die gesamte Widerstandskraft des Grases in N? " + TG)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-bhh-periyot-oran" (12 | bhh | kolay): yay–kütle ve basit sarkaçta periyot oranları
  // =====================================================================================
  // İki düzenek yan yana: önce (sol) ve sonra (sağ). o: {tip: "yay" | "sarkac", solAd, sagAd, solEt, sagEt, solL, sagL}
  const ikiDuzenek = (f, o) => {
    const s = f.svg(340, 200);
    if (o.tip === "yay") s.add(f.duseyYay({ cx: 95, yT: 20, yc: o.solY || 120, ad: o.solAd, xT: 36 }), f.duseyYay({ cx: 245, yT: 20, yc: o.sagY || 120, ad: o.sagAd, xT: 36 }));
    else s.add(f.sarkac({ px: 95, py: 20, L: o.solL, aci: 12, r: 8, adL: o.solAd, tavanW: 34 }), f.sarkac({ px: 245, py: 20, L: o.sagL, aci: 12, r: 8, adL: o.sagAd, tavanW: 34 }));
    s.add(f.line(170, 16, 170, 184, "thin"), H(f, 95, 186, o.solEt, { cls: "b" }), H(f, 245, 186, o.sagEt, { cls: "acc" }));
    return s;
  };
  const DB1 = ["T1 * n", "T1 / sqrt(n)", "T1 / n", "T1 * (n + 1) / 2"];
  const DB2 = ["T1 * sqrt(n)", "T1 / n", "T1 * n", "T1"];
  const DB4 = ["L1 * p", "2 * L1 * p", "L1 * p * p * p", "L1 * (p + 1)"];
  const DB5 = ["f1 * sqrt(n)", "f1 / n", "f1 * n", "f1"];
  QB.add({
    id: "fiz12-bhh-periyot-oran-kolay", subject: "fizik", topic: "bhh", grade: 12, level: 1,
    aile: "v12p1-bhh-periyot-oran", unit: "s", decimals: 1,
    scenarios: [
      { // k1 yaydaki kütle n katına çıkıyor
        vars: { T1: { values: [0.4, 0.5, 0.6, 0.8, 1.2] }, n: { values: [4, 9] }, T2: "T1 * sqrt(n)" },
        where: [isInt("T2", 1), ...dist(["T2", ...DB1], 1)], answer: "T2", distractors: DB1,
        figure: (v, f) => ikiDuzenek(f, { tip: "yay", solAd: "m", sagAd: v.n + "m", solY: 112, sagY: 132, solEt: "T₁ = " + f.n(v.T1) + " s", sagEt: "T₂ = ?" }),
        text: X((w) => w("Bir yayın ucuna asılan m kütleli cisim, basit harmonik hareketi {T1} s periyotla yapıyor. Aynı yaya {n}m kütleli bir cisim asılıp titreştirilirse periyot kaç s olur?",
          "A body of mass m hung on a spring performs simple harmonic motion with period {T1} s. If a body of mass {n}m is hung on the same spring and set vibrating, what is the period, in s?",
          "Ein Körper der Masse m an einer Feder führt eine harmonische Schwingung mit der Periode {T1} s aus. Hängt man einen Körper der Masse {n}m an dieselbe Feder und lässt ihn schwingen, wie groß ist die Periode in s?")),
        steps: X((w) => [
          w("Yay–kütle sisteminde T = 2π·√(m/k); yay aynı olduğundan periyot √m ile orantılıdır.", "For a spring–mass system T = 2π·√(m/k); with the same spring the period is proportional to √m.", "Für ein Feder-Masse-System gilt T = 2π·√(m/k); bei gleicher Feder ist die Periode proportional zu √m."),
          w("T₂ / T₁ = √{n} = {=sqrt(n)} → T₂ = {=sqrt(n)}·{T1} = {T2} s.", "T₂ / T₁ = √{n} = {=sqrt(n)} → T₂ = {=sqrt(n)}·{T1} = {T2} s.", "T₂ / T₁ = √{n} = {=sqrt(n)} → T₂ = {=sqrt(n)}·{T1} = {T2} s.")]),
      },
      { // k2 aynı cisim n kat sert yaya
        vars: { T1: { values: [1.2, 1.8, 2.4, 3, 3.6] }, n: { values: [4, 9] }, T2: "T1 / sqrt(n)" },
        where: [isInt("T2", 1), ...dist(["T2", ...DB2], 1)], answer: "T2", distractors: DB2,
        figure: (v, f) => ikiDuzenek(f, { tip: "yay", solAd: "m", sagAd: "m", solY: 128, sagY: 104, solEt: "k  ·  T₁ = " + f.n(v.T1) + " s", sagEt: v.n + "k  ·  T₂ = ?" }),
        text: X((w) => w("Bir oyuncak, yay sabiti k olan bir yaya asılıyken {T1} s periyotla titreşiyor. Oyuncak, yay sabiti {n}k olan daha sert bir yaya asılırsa titreşim periyodu kaç s olur?",
          "A toy hanging on a spring of spring constant k vibrates with period {T1} s. If the toy is hung on a stiffer spring of spring constant {n}k, what is the period of vibration, in s?",
          "Ein Spielzeug an einer Feder mit der Federkonstante k schwingt mit der Periode {T1} s. Hängt man es an eine härtere Feder mit der Federkonstante {n}k, wie groß ist die Schwingungsdauer in s?")),
        steps: X((w) => [
          w("T = 2π·√(m/k); kütle aynı olduğundan periyot 1/√k ile orantılıdır.", "T = 2π·√(m/k); with the same mass the period is proportional to 1/√k.", "T = 2π·√(m/k); bei gleicher Masse ist die Periode proportional zu 1/√k."),
          w("T₂ = T₁ / √{n} = {T1} / {=sqrt(n)} = {T2} s.", "T₂ = T₁ / √{n} = {T1} / {=sqrt(n)} = {T2} s.", "T₂ = T₁ / √{n} = {T1} / {=sqrt(n)} = {T2} s.")]),
      },
      { // k3 sarkaç ipi n katına uzatılıyor
        vars: { T1: { values: [0.8, 1, 1.2, 1.5, 2] }, n: { values: [4, 9] }, T2: "T1 * sqrt(n)" },
        where: [isInt("T2", 1), ...dist(["T2", ...DB1], 1)], answer: "T2", distractors: DB1,
        figure: (v, f) => ikiDuzenek(f, { tip: "sarkac", solAd: "L", sagAd: v.n + "L", solL: 64, sagL: 140, solEt: "T₁ = " + f.n(v.T1) + " s", sagEt: "T₂ = ?" }),
        text: X((w) => w("İp uzunluğu L olan bir basit sarkacın küçük açılı salınımlarının periyodu {T1} s'dir. Aynı yerde ipin uzunluğu {n}L yapılırsa sarkacın periyodu kaç s olur?",
          "A simple pendulum with string length L has a period of {T1} s for small swings. At the same place the string length is made {n}L; what is the pendulum's period, in s?",
          "Ein Fadenpendel der Länge L hat bei kleinen Ausschlägen die Periode {T1} s. Am selben Ort wird die Fadenlänge auf {n}L gebracht; wie groß ist die Periode in s?")),
        steps: X((w) => [
          w("Basit sarkaçta T = 2π·√(L/g); g aynı olduğundan periyot √L ile orantılıdır.", "For a simple pendulum T = 2π·√(L/g); with the same g the period is proportional to √L.", "Für ein Fadenpendel gilt T = 2π·√(L/g); bei gleichem g ist die Periode proportional zu √L."),
          w("T₂ = √{n}·T₁ = {=sqrt(n)}·{T1} = {T2} s.", "T₂ = √{n}·T₁ = {=sqrt(n)}·{T1} = {T2} s.", "T₂ = √{n}·T₁ = {=sqrt(n)}·{T1} = {T2} s.")]),
      },
      { // k4 sarkaçlı saatte periyodu p katına çıkaran boy
        vars: { L1: { values: [10, 15, 20, 25, 30] }, p: { values: [2, 3] }, L2: "L1 * p * p" },
        where: [...dist(["L2", ...DB4])], answer: "L2", unit: "cm", decimals: 0, distractors: DB4,
        figure: (v, f) => ikiDuzenek(f, { tip: "sarkac", solAd: "L₁", sagAd: "L₂ = ?", solL: 50, sagL: 138, solEt: "L₁ = " + v.L1 + " cm · T", sagEt: v.p + "T" }),
        text: X((w) => w("Bir duvar saatinin sarkacının boyu {L1} cm'dir. Saatçi, sarkacın periyodunu {p} katına çıkarmak istiyor. Sarkacın yeni boyu kaç cm olmalıdır? (Sarkaç basit sarkaç gibi davranır.)",
          "The pendulum of a wall clock is {L1} cm long. The clockmaker wants to make its period {p} times as long. How long must the pendulum be, in cm? (It behaves like a simple pendulum.)",
          "Das Pendel einer Wanduhr ist {L1} cm lang. Der Uhrmacher will die Periode auf das {p}-Fache vergrößern. Wie lang muss das Pendel sein, in cm? (Es verhält sich wie ein Fadenpendel.)")),
        steps: X((w) => [
          w("T = 2π·√(L/g) → L, T² ile orantılıdır: L₂ / L₁ = (T₂ / T₁)².", "T = 2π·√(L/g) → L is proportional to T²: L₂ / L₁ = (T₂ / T₁)².", "T = 2π·√(L/g) → L ist proportional zu T²: L₂ / L₁ = (T₂ / T₁)²."),
          w("L₂ = {p}²·{L1} = {L2} cm.", "L₂ = {p}²·{L1} = {L2} cm.", "L₂ = {p}²·{L1} = {L2} cm.")]),
      },
      { // k5 yaydaki kütle artınca frekans
        vars: { f1: { values: [2, 3, 4, 6, 12] }, n: { values: [4, 9] }, f2: "f1 / sqrt(n)" },
        where: [isInt("f2", 1), ...dist(["f2", ...DB5], 1)], answer: "f2", unit: "Hz", distractors: DB5,
        figure: (v, f) => ikiDuzenek(f, { tip: "yay", solAd: "m", sagAd: v.n + "m", solY: 112, sagY: 132, solEt: "f₁ = " + v.f1 + " Hz", sagEt: "f₂ = ?" }),
        text: X((w) => w("Bir araç süspansiyonunu modelleyen yay–kütle düzeneğinde m kütleli cisim {f1} Hz frekansla titreşiyor. Aynı yaya {n}m kütleli bir cisim bağlanırsa titreşim frekansı kaç Hz olur?",
          "In a spring–mass model of a car suspension, a body of mass m vibrates at {f1} Hz. If a body of mass {n}m is attached to the same spring, what is the vibration frequency, in Hz?",
          "In einem Feder-Masse-Modell einer Autofederung schwingt ein Körper der Masse m mit {f1} Hz. Wird ein Körper der Masse {n}m an dieselbe Feder gehängt, wie groß ist die Schwingungsfrequenz in Hz?")),
        steps: X((w) => [
          w("f = 1/T = (1/2π)·√(k/m); yay aynı olduğundan frekans 1/√m ile orantılıdır.", "f = 1/T = (1/2π)·√(k/m); with the same spring the frequency is proportional to 1/√m.", "f = 1/T = (1/2π)·√(k/m); bei gleicher Feder ist die Frequenz proportional zu 1/√m."),
          w("f₂ = f₁ / √{n} = {f1} / {=sqrt(n)} = {f2} Hz.", "f₂ = f₁ / √{n} = {f1} / {=sqrt(n)} = {f2} Hz.", "f₂ = f₁ / √{n} = {f1} / {=sqrt(n)} = {f2} Hz.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-em-sinyal-sure" (12 | dalga | kolay): elektromanyetik sinyalin yol alma süresi (FİZ.12.3.7)
  // =====================================================================================
  // Sol ve sağ cisim, aralarında sinyal oku. o: {sol, sag: (f, x, y) => svg, d (uzaklık yazısı), gd (true: gidiş-dönüş), solEt, sagEt}
  const sinyal = (f, o) => {
    const s = f.svg(340, 170), y = 80;
    s.add(o.sol(f, 52, y), o.sag(f, 288, y));
    s.add(f.arrow(86, y - 8, 254, y - 8, "acc", 8));
    if (o.gd) s.add(f.arrow(254, y + 8, 86, y + 8, "acc", 8));
    s.add(f.dimH(52, 288, 140, o.d, false, true), H(f, 52, 22, o.solEt, { cls: "mut" }), H(f, 288, 22, o.sagEt, { cls: "mut" }));
    return s;
  };
  const dunya = (f, x, y) => f.circle(x, y, 26, "obj") + f.path(`M${x - 20},${y - 8} q 10,-6 18,2 q 8,8 18,-2`, "thin");
  const CNOT = ["Elektromanyetik dalgaların boşluktaki (ve havadaki) hızı c = 3·10⁸ m/s alınır.", "Take the speed of electromagnetic waves in vacuum (and air) as c = 3·10⁸ m/s.", "Die Geschwindigkeit elektromagnetischer Wellen im Vakuum (und in Luft) ist c = 3·10⁸ m/s."];
  const DD1 = ["d / 300000", "4 * d / 300000", "2 * d / 30000", "2 * d / 3000000"];
  const DD2 = ["2 * d / 300", "d / 30", "d / 3000", "d / 600"];
  const DD3 = ["2 * d * 10 / 3", "d / 3", "d * 100 / 3", "d * 10 / 6"];
  const DD4 = ["d / 3000", "d / 30", "2 * d / 300", "d / 600"];
  const DD5 = ["d * 10 / 3 / 60", "d / 3", "2 * d * 10 / 3", "d * 3"];
  QB.add({
    id: "fiz12-dalga-em-sinyal-sure-kolay", subject: "fizik", topic: "dalga", grade: 12, level: 1,
    aile: "v12p1-em-sinyal-sure", unit: "s", decimals: 1,
    scenarios: [
      { // k1 Ay'a lazer gidiş-dönüş
        vars: { d: { values: [360000, 375000, 390000, 405000] }, t: "2 * d / 300000" },
        where: [...dist(["t", ...DD1], 1)], answer: "t", distractors: DD1,
        figure: (v, f) => sinyal(f, { sol: dunya, sag: (f, x, y) => f.circle(x, y, 14, "obj") + f.circle(x - 4, y - 3, 3, "thin"), d: f.n(v.d) + " km", gd: true, solEt: FC(f, "Dünya", "Earth", "Erde"), sagEt: FC(f, "Ay", "Moon", "Mond") }),
        text: X((w) => w("Bir gözlemevinden Ay yüzeyindeki yansıtıcıya bir lazer atımı gönderiliyor. Ay o an {d} km uzaklıkta olduğuna göre atımın gidip yansıyarak geri dönmesi kaç s sürer? " + CNOT[0],
          "An observatory sends a laser pulse to a reflector on the Moon's surface. The Moon is {d} km away at that moment; how long, in s, does the pulse take to go there, reflect and come back? " + CNOT[1],
          "Eine Sternwarte sendet einen Laserpuls zu einem Reflektor auf der Mondoberfläche. Der Mond ist in diesem Moment {d} km entfernt; wie lange braucht der Puls in s für Hin- und Rückweg? " + CNOT[2])),
        steps: X((w) => [
          w("Atım Ay'a gidip geri döndüğünden toplam yol 2·d = {=2*d} km'dir.", "The pulse goes to the Moon and back, so the total path is 2·d = {=2*d} km.", "Der Puls läuft hin und zurück; der Gesamtweg ist 2·d = {=2*d} km."),
          w("t = 2·d / c = {=2*d} km / (3·10⁵ km/s) = {t} s.", "t = 2·d / c = {=2*d} km / (3·10⁵ km/s) = {t} s.", "t = 2·d / c = {=2*d} km / (3·10⁵ km/s) = {t} s.")]),
      },
      { // k2 GPS uydusundan alıcıya (ms)
        vars: { d: { values: [19800, 20100, 20400, 21000, 21600] }, t: "d / 300" },
        where: [isInt("t"), ...dist(["t", ...DD2])], answer: "t", unit: "ms", decimals: 0, distractors: DD2,
        figure: (v, f) => sinyal(f, { sol: (f, x, y) => f.rect(x - 10, y - 8, 20, 16, "obj", 2) + f.rect(x - 30, y - 4, 18, 8, "acc") + f.rect(x + 12, y - 4, 18, 8, "acc"), sag: (f, x, y) => f.simgeBuyuk("person", x, y, 1), d: f.n(v.d) + " km", solEt: FC(f, "GPS uydusu", "GPS satellite", "GPS-Satellit"), sagEt: FC(f, "alıcı", "receiver", "Empfänger") }),
        text: X((w) => w("Bir GPS uydusu ile yerdeki bir telefon alıcısı arasındaki uzaklık {d} km'dir. Uydudan gönderilen radyo sinyali alıcıya kaç ms'de ulaşır? " + CNOT[0],
          "The distance between a GPS satellite and a phone receiver on the ground is {d} km. In how many ms does the radio signal from the satellite reach the receiver? " + CNOT[1],
          "Die Entfernung zwischen einem GPS-Satelliten und einem Handyempfänger am Boden beträgt {d} km. Nach wie vielen ms erreicht das Funksignal des Satelliten den Empfänger? " + CNOT[2])),
        steps: X((w) => [
          w("Radyo dalgaları elektromanyetiktir ve c = 3·10⁵ km/s hızla yayılır; sinyal yolu yalnızca bir kez alır.", "Radio waves are electromagnetic and travel at c = 3·10⁵ km/s; the signal covers the path once.", "Funkwellen sind elektromagnetisch und breiten sich mit c = 3·10⁵ km/s aus; das Signal legt den Weg einmal zurück."),
          w("t = d / c = {d} / 300000 s = {t} ms.", "t = d / c = {d} / 300000 s = {t} ms.", "t = d / c = {d} / 300000 s = {t} ms.")]),
      },
      { // k3 Mars'taki keşif aracına komut (s)
        vars: { d: { values: [54, 72, 90, 108, 135, 180] }, t: "d * 10 / 3" },
        where: [isInt("t"), ...dist(["t", ...DD3])], answer: "t", decimals: 0, distractors: DD3,
        figure: (v, f) => sinyal(f, { sol: dunya, sag: (f, x, y) => f.circle(x, y, 16, "obj") + f.circle(x + 5, y - 4, 3, "thin") + f.circle(x - 6, y + 5, 2, "thin"), d: FC(f, v.d + " milyon km", v.d + " million km", v.d + " Mio. km"), solEt: FC(f, "kontrol merkezi", "mission control", "Kontrollzentrum"), sagEt: "Mars" }),
        text: X((w) => w("Dünya'daki kontrol merkezi, Mars yüzeyindeki keşif aracına bir radyo komutu gönderiyor. O gün iki gezegen arasındaki uzaklık {d} milyon km olduğuna göre komut araca kaç s sonra ulaşır? " + CNOT[0],
          "Mission control on Earth sends a radio command to a rover on the surface of Mars. On that day the planets are {d} million km apart; after how many s does the command reach the rover? " + CNOT[1],
          "Das Kontrollzentrum auf der Erde sendet einen Funkbefehl an einen Rover auf der Marsoberfläche. An diesem Tag sind die Planeten {d} Mio. km voneinander entfernt; nach wie vielen s erreicht der Befehl den Rover? " + CNOT[2])),
        steps: X((w) => [
          w("d = {d}·10⁶ km = {d}·10⁹ m; komut yolu bir kez alır.", "d = {d}·10⁶ km = {d}·10⁹ m; the command covers the path once.", "d = {d}·10⁶ km = {d}·10⁹ m; der Befehl legt den Weg einmal zurück."),
          w("t = d / c = {d}·10⁹ / (3·10⁸) s = {t} s.", "t = d / c = {d}·10⁹ / (3·10⁸) s = {t} s.", "t = d / c = {d}·10⁹ / (3·10⁸) s = {t} s.")]),
      },
      { // k4 radyo vericisinden eve (ms)
        vars: { d: { values: [150, 300, 450, 600, 750, 900] }, t: "d / 300" },
        where: [isInt("t", 1), ...dist(["t", ...DD4], 1)], answer: "t", unit: "ms", distractors: DD4,
        figure: (v, f) => sinyal(f, { sol: (f, x, y) => f.poly([[x, y - 34], [x - 16, y + 30], [x + 16, y + 30]], "obj") + f.circle(x, y - 34, 4, "acc"), sag: (f, x, y) => f.poly([[x - 22, y + 30], [x - 22, y], [x, y - 20], [x + 22, y], [x + 22, y + 30]], "obj"), d: f.n(v.d) + " km", solEt: FC(f, "verici", "transmitter", "Sender"), sagEt: FC(f, "ev", "house", "Haus") }),
        text: X((w) => w("Bir radyo istasyonunun vericisi, {d} km uzaktaki bir evde dinlenen yayını gönderiyor. Vericiden çıkan radyo dalgası eve kaç ms'de ulaşır? " + CNOT[0],
          "A radio station's transmitter sends a broadcast that is heard in a house {d} km away. In how many ms does the radio wave from the transmitter reach the house? " + CNOT[1],
          "Der Sender eines Radiosenders strahlt eine Sendung aus, die in einem {d} km entfernten Haus gehört wird. Nach wie vielen ms erreicht die Funkwelle vom Sender das Haus? " + CNOT[2])),
        steps: X((w) => [
          w("Radyo dalgası c = 3·10⁸ m/s = 3·10⁵ km/s hızla yol alır.", "The radio wave travels at c = 3·10⁸ m/s = 3·10⁵ km/s.", "Die Funkwelle läuft mit c = 3·10⁸ m/s = 3·10⁵ km/s."),
          w("t = d / c = {d} / 300000 s = {t} ms.", "t = d / c = {d} / 300000 s = {t} ms.", "t = d / c = {d} / 300000 s = {t} ms.")]),
      },
      { // k5 Güneş ışığının Dünya'ya gelişi (s)
        vars: { d: { values: [144, 147, 150, 153, 156] }, t: "d * 10 / 3" },
        where: [isInt("t"), ...dist(["t", ...DD5])], answer: "t", decimals: 0, distractors: DD5,
        figure: (v, f) => sinyal(f, { sol: (f, x, y) => f.circle(x, y, 30, "acc"), sag: dunya, d: FC(f, v.d + " milyon km", v.d + " million km", v.d + " Mio. km"), solEt: FC(f, "Güneş", "Sun", "Sonne"), sagEt: FC(f, "Dünya", "Earth", "Erde") }),
        text: X((w) => w("Yılın belirli bir gününde Güneş ile Dünya arasındaki uzaklık {d} milyon km'dir. Güneş yüzeyinden çıkan ışık Dünya'ya kaç s'de ulaşır? " + CNOT[0],
          "On a certain day of the year the Sun–Earth distance is {d} million km. In how many s does light leaving the Sun's surface reach Earth? " + CNOT[1],
          "An einem bestimmten Tag des Jahres beträgt die Entfernung Sonne–Erde {d} Mio. km. Nach wie vielen s erreicht das von der Sonnenoberfläche ausgehende Licht die Erde? " + CNOT[2])),
        steps: X((w) => [
          w("Işık elektromanyetik dalgadır; d = {d}·10⁹ m yolu c hızıyla bir kez alır.", "Light is an electromagnetic wave; it covers d = {d}·10⁹ m once at speed c.", "Licht ist eine elektromagnetische Welle; es legt d = {d}·10⁹ m einmal mit c zurück."),
          w("t = d / c = {d}·10⁹ / (3·10⁸) s = {t} s.", "t = d / c = {d}·10⁹ / (3·10⁸) s = {t} s.", "t = d / c = {d}·10⁹ / (3·10⁸) s = {t} s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
