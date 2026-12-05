// FİZİK · Tork, denge ve kütle merkezi — çeşitlendirme şablonları
// Maarif 2026, 12. sınıf Kuvvet ve Hareket: FİZ.12.1.1 tork, FİZ.12.1.2 denge, kütle ve ağırlık merkezi.
//   menteşeli çubuk + eğik ip + yük (çok adımlı, zor), kareli zeminde delikli levhanın kütle merkezi
//   (şekilli, zor), ipe asılı çubuk yargıları (yanılgılı), masadan taşan tahtalar (sıralama, yanılgılı),
//   el arabası (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "tork", grade: 12, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  const exact = (x, k) => `abs(round(${Math.pow(10, k)} * (${x})) - ${Math.pow(10, k)} * (${x})) < 0.000001`;
  const SN = (a) => `if(${a} == 30, 0.5, if(${a} == 37, 0.6, 0.8))`;
  const CS = (a) => `if(${a} == 30, sqrt(3) / 2, if(${a} == 37, 0.8, 0.6))`;

  // ---------- 1) Menteşeli çubuk, eğik ip ve asılı yük (çok adımlı, zor) ----------
  // Menteşeye göre tork: T·sinθ·L = P·L/2 + G·x → T = (P/2 + G·x/L) / sinθ.
  add({
    id: "fiz12-tork-menteseli-cubuk-egik-ip", level: 3,
    vars: {
      L: { values: [2, 3, 4, 5] },
      xf: { values: [0.25, 0.5, 0.75, 1] },
      x: "xf * L",
      P: { values: [20, 40, 60, 80, 100] },
      G: { values: [50, 100, 150, 200, 250, 300] },
      th: { values: [30, 37, 53] },
      sn: SN("th"), cs: CS("th"),
      Tn: "(P / 2 + G * xf) / sn",
      d1: "P / 2 + G * xf",              // sinθ'yı unutmak (ipi çubuğa dik sanmak)
      d2: "(P / 2 + G * xf) / cs",       // sin yerine cos
      d3: "(P + G * xf) / sn",           // çubuğun ağırlığını uçta sanmak
      d4: "G * xf / sn",                 // çubuğun ağırlığını unutmak
      d5: "(P + G) / sn",
    },
    where: [exact("Tn", 1), ...distinct(["Tn", "d1", "d2", "d3", "d4"], 1)],
    answer: "Tn", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Ağırlığı {P} N, boyu {L} m olan türdeş bir çubuk, bir ucundan düşey duvara menteşeyle bağlanmıştır. Çubuğun diğer ucuna bağlı bir ip duvara tutturulmuştur; ip çubukla {th}° açı yapmaktadır. Çubuğun menteşeden {x} m uzaklıktaki noktasına {G} N ağırlığında bir yük asılıdır ve çubuk yatay olarak dengededir. İpteki gerilme kuvveti kaç N'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
      "A uniform rod of weight {P} N and length {L} m is hinged at one end to a vertical wall. A rope tied to the other end of the rod is fixed to the wall and makes an angle of {th}° with the rod. A load of weight {G} N hangs from the rod {x} m from the hinge, and the rod is in equilibrium in a horizontal position. What is the tension in the rope, in N? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8; cos 30° ≈ 0.87; cos 37° = 0.8; cos 53° = 0.6)",
      "Ein homogener Stab mit der Gewichtskraft {P} N und der Länge {L} m ist an einem Ende mit einem Scharnier an einer senkrechten Wand befestigt. Ein Seil am anderen Ende ist an der Wand befestigt und bildet mit dem Stab einen Winkel von {th}°. {x} m vom Scharnier entfernt hängt eine Last mit {G} N am Stab; der Stab ist waagerecht im Gleichgewicht. Wie groß ist die Seilkraft in N? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
    ),
    // Kurgular: aynı model (menteşeye göre tork dengesi, eğik ip: T·sinθ·L = P·L/2 + G·x); farklı düzenek.
    scenarios: [
      {}, // 1: menteşeli çubuk, eğik ip (ana şablon)
      { // 2: raf
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir raf çubuğu, bir ucundan düşey duvara menteşeyle bağlanmıştır. Çubuğun diğer ucuna bağlı bir halat duvara tutturulmuştur; halat çubukla {th}° açı yapmaktadır. Çubuğun menteşeden {x} m uzaklıktaki noktasına {G} N ağırlığında bir kitap yığını konmuştur ve çubuk yatay olarak dengededir. Halattaki gerilme kuvveti kaç N'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
          "A uniform shelf rod of weight {P} N and length {L} m is hinged at one end to a vertical wall. A rope tied to the other end of the rod is fixed to the wall and makes an angle of {th}° with the rod. A pile of books of weight {G} N rests on the rod {x} m from the hinge, and the rod is in horizontal equilibrium. What is the tension in the rope, in N? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8; cos 30° ≈ 0.87; cos 37° = 0.8; cos 53° = 0.6)",
          "Eine gleichförmige Regalstange mit {P} N Gewichtskraft und {L} m Länge ist an einem Ende gelenkig an einer senkrechten Wand befestigt. Ein am anderen Ende der Stange befestigtes Seil ist an der Wand fixiert und bildet mit der Stange einen Winkel von {th}°. Ein Bücherstapel mit {G} N Gewichtskraft liegt {x} m vom Gelenk entfernt auf der Stange, und die Stange ist waagerecht im Gleichgewicht. Wie groß ist die Seilkraft in N? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
        ),
      },
      { // 3: tabela
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir tabela kolu, bir ucundan düşey duvara menteşeyle bağlanmıştır. Kolun diğer ucuna bağlı bir tel duvara tutturulmuştur; tel kolla {th}° açı yapmaktadır. Kolun menteşeden {x} m uzaklıktaki noktasına {G} N ağırlığında bir tabela asılıdır ve kol yatay olarak dengededir. Teldeki gerilme kuvveti kaç N'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
          "A uniform sign arm of weight {P} N and length {L} m is hinged at one end to a vertical wall. A wire tied to the other end of the arm is fixed to the wall and makes an angle of {th}° with the arm. A sign of weight {G} N hangs from the arm {x} m from the hinge, and the arm is in horizontal equilibrium. What is the tension in the wire, in N? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8; cos 30° ≈ 0.87; cos 37° = 0.8; cos 53° = 0.6)",
          "Ein gleichförmiger Schilderarm mit {P} N Gewichtskraft und {L} m Länge ist an einem Ende gelenkig an einer senkrechten Wand befestigt. Ein am anderen Ende des Arms befestigter Draht ist an der Wand fixiert und bildet mit dem Arm einen Winkel von {th}°. Ein Schild mit {G} N Gewichtskraft hängt {x} m vom Gelenk entfernt am Arm, und der Arm ist waagerecht im Gleichgewicht. Wie groß ist die Drahtkraft in N? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
        ),
      },
      { // 4: vinç/çubuk, kova
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir direk kol, bir ucundan düşey duvara menteşeyle bağlanmıştır. Kolun diğer ucuna bağlı bir halat duvara tutturulmuştur; halat kolla {th}° açı yapmaktadır. Kolun menteşeden {x} m uzaklıktaki noktasına {G} N ağırlığında bir kova asılıdır ve kol yatay olarak dengededir. Halattaki gerilme kuvveti kaç N'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
          "A uniform pole arm of weight {P} N and length {L} m is hinged at one end to a vertical wall. A rope tied to the other end of the arm is fixed to the wall and makes an angle of {th}° with the arm. A bucket of weight {G} N hangs from the arm {x} m from the hinge, and the arm is in horizontal equilibrium. What is the tension in the rope, in N? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8; cos 30° ≈ 0.87; cos 37° = 0.8; cos 53° = 0.6)",
          "Ein gleichförmiger Mastarm mit {P} N Gewichtskraft und {L} m Länge ist an einem Ende gelenkig an einer senkrechten Wand befestigt. Ein am anderen Ende des Arms befestigtes Seil ist an der Wand fixiert und bildet mit dem Arm einen Winkel von {th}°. Ein Eimer mit {G} N Gewichtskraft hängt {x} m vom Gelenk entfernt am Arm, und der Arm ist waagerecht im Gleichgewicht. Wie groß ist die Seilkraft in N? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
        ),
      },
      { // 5: lamba
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir askı çubuğu, bir ucundan düşey duvara menteşeyle bağlanmıştır. Çubuğun diğer ucuna bağlı bir zincir duvara tutturulmuştur; zincir çubukla {th}° açı yapmaktadır. Çubuğun menteşeden {x} m uzaklıktaki noktasına {G} N ağırlığında bir fener asılıdır ve çubuk yatay olarak dengededir. Zincirdeki gerilme kuvveti kaç N'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
          "A uniform hanging rod of weight {P} N and length {L} m is hinged at one end to a vertical wall. A chain tied to the other end of the rod is fixed to the wall and makes an angle of {th}° with the rod. A lantern of weight {G} N hangs from the rod {x} m from the hinge, and the rod is in horizontal equilibrium. What is the tension in the chain, in N? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8; cos 30° ≈ 0.87; cos 37° = 0.8; cos 53° = 0.6)",
          "Eine gleichförmige Hängestange mit {P} N Gewichtskraft und {L} m Länge ist an einem Ende gelenkig an einer senkrechten Wand befestigt. Eine am anderen Ende der Stange befestigte Kette ist an der Wand fixiert und bildet mit der Stange einen Winkel von {th}°. Eine Laterne mit {G} N Gewichtskraft hängt {x} m vom Gelenk entfernt an der Stange, und die Stange ist waagerecht im Gleichgewicht. Wie groß ist die Kettenkraft in N? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8; cos 30° ≈ 0,87; cos 37° = 0,8; cos 53° = 0,6)",
        ),
      },
    ],
  });

  // ---------- 2) Kareli zeminde delikli levhanın kütle merkezi (şekilli, zor) ----------
  // Kare levha (a×a) – kare delik (b×b): x_KM = (A·x_A − B·x_B) / (A − B).
  // Delikli levha şekli: o = {fill: levha dolgu sınıfı, deco: steel|glass|card|"", ad: malzeme adı}
  const levhaSekil = (o) => (v, f) => {
    const u = Math.min(30, 180 / v.a), x0 = 40, y0 = 28, n = v.a, L = n * u;
    const s = f.svg(x0 + L + 70, y0 + L + 36);
    let deco = "";
    if (o.deco === "steel") deco = [[6, 6], [L - 6, 6], [6, L - 6], [L - 6, L - 6]].map(([dx, dy]) => f.circle(x0 + dx, y0 + dy, 1.8, "dot")).join("");
    else if (o.deco === "glass") deco = f.line(x0 + 6, y0 + 22, x0 + 22, y0 + 6, "thin") + f.line(x0 + 6, y0 + 32, x0 + 32, y0 + 6, "thin");
    else if (o.deco === "card") deco = f.rect(x0 + 3, y0 + 3, L - 6, L - 6, "ghost");
    s.add(
      f.rect(x0, y0, L, L, o.fill),
      f.rect(x0 + v.hx * u, y0 + (n - v.hy - v.b) * u, v.b * u, v.b * u, "obj"),
      Array.from({ length: n - 1 }, (_, i) => f.line(x0 + (i + 1) * u, y0, x0 + (i + 1) * u, y0 + L, "thin") + f.line(x0, y0 + (i + 1) * u, x0 + L, y0 + (i + 1) * u, "thin")).join(""),
      f.rect(x0 + v.hx * u, y0 + (n - v.hy - v.b) * u, v.b * u, v.b * u, "ghost"), deco,
      f.line(x0, y0, x0 + L, y0, "ln"), f.line(x0, y0 + L, x0 + L, y0 + L, "ln"),
      f.line(x0, y0, x0, y0 + L, "ln"), f.line(x0 + L, y0, x0 + L, y0 + L, "ln"),
      f.dot(x0, y0 + L, 3), f.text(x0 - 8, y0 + L + 10, "O", { a: "end" }),
      f.dimH(x0 + L - u, x0 + L, y0 + L + 14, f.$("c") + " cm", true),
      o.ad ? f.text(x0, 10, f.t(o.ad), { cls: "mut", a: "start" }) : "");
    return s;
  };
  add({
    id: "fiz12-tork-delikli-levha-kutle-merkezi", level: 3,
    vars: {
      a: { values: [4, 5, 6, 8] },
      b: { values: [1, 2, 2, 3] },
      hx: { min: 0, max: "a - b" },
      hy: { min: 0, max: "a - b" },
      c: { values: [5, 10, 20] },                        // bir karenin kenarı (cm)
      xh: "hx + b / 2",
      xc: "c * (a * a * a / 2 - b * b * xh) / (a * a - b * b)",
      d1: "c * (a * a * a / 2 + b * b * xh) / (a * a + b * b)",  // deliği eklemek
      d2: "c * a / 2",                                          // deliği yok saymak
      d3: "c * (a * a * a / 2 - b * b * xh) / (a * a)",         // tüm alana bölmek
      d4: "c * a - xc",                                         // kütle merkezini deliğe doğru kaydırmak
      d5: "c * xh",
    },
    where: ["b < a", "b <= a - 2", "abs(xh - a / 2) >= 0.5", "abs(10 * xc - floor(10 * xc) - 0.5) > 0.01", ...distinct(["xc", "d1", "d2", "d3", "d4"], 1)],
    answer: "xc", decimals: 1, unit: "cm",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Türdeş ve eşit kalınlıktaki kare biçimli bir levhadan şekildeki gibi kare biçimli bir parça kesilip çıkarılıyor. Kareli zemindeki her karenin kenarı {c} cm'dir. Kalan levhanın kütle merkezinin, levhanın sol kenarına (O noktasından geçen düşey kenar) uzaklığı kaç cm'dir?",
      "A square piece is cut out of a uniform square plate of constant thickness, as shown. Each square of the grid has a side of {c} cm. How far, in cm, is the centre of mass of the remaining plate from the left edge of the plate (the vertical edge through point O)?",
      "Aus einer homogenen, gleich dicken quadratischen Platte wird wie abgebildet ein quadratisches Stück herausgeschnitten. Jedes Kästchen hat die Seitenlänge {c} cm. Wie weit in cm ist der Schwerpunkt der Restplatte vom linken Rand der Platte (der senkrechten Kante durch O) entfernt?",
    ),
    figure: levhaSekil({ fill: "liq", deco: "", ad: null }),
    // Kurgular: aynı model (türdeş levhada delik açılınca kütle merkezi; şekil ortak); farklı malzeme/ortam.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const u = Math.min(30, 180 / v.a), x0 = 40, y0 = 20, n = v.a;
        const s = f.svg(x0 + n * u + 70, y0 + n * u + 36);
        s.add(
          f.rect(x0, y0, n * u, n * u, "liq"),
          f.rect(x0 + v.hx * u, y0 + (n - v.hy - v.b) * u, v.b * u, v.b * u, "obj"),
          // kareler sayılabilsin diye ızgara çizgileri levhanın ve deliğin üstünde
          Array.from({ length: n - 1 }, (_, i) => f.line(x0 + (i + 1) * u, y0, x0 + (i + 1) * u, y0 + n * u, "thin") + f.line(x0, y0 + (i + 1) * u, x0 + n * u, y0 + (i + 1) * u, "thin")).join(""),
          f.rect(x0 + v.hx * u, y0 + (n - v.hy - v.b) * u, v.b * u, v.b * u, "ghost"),
          f.line(x0, y0, x0 + n * u, y0, "ln"), f.line(x0, y0 + n * u, x0 + n * u, y0 + n * u, "ln"),
          f.line(x0, y0, x0, y0 + n * u, "ln"), f.line(x0 + n * u, y0, x0 + n * u, y0 + n * u, "ln"),
          f.dot(x0, y0 + n * u, 3), f.text(x0 - 8, y0 + n * u + 10, "O", { a: "end" }),
          f.dimH(x0 + n * u - u, x0 + n * u, y0 + n * u + 14, f.$("c") + " cm", true),
        );
        return s;
      },
    },
    scenarios: [
      {}, // 1: kare levha, sol kenara uzaklık (ana şablon)
      { // 2: çelik levha — kütle merkezinin alt kenara uzaklığı (düşey yön)
        vars: { a: { values: [4, 5, 6, 8] }, b: { values: [1, 2, 2, 3] }, hx: { min: 0, max: "a - b" }, hy: { min: 0, max: "a - b" }, c: { values: [5, 10, 20] }, xh: "hx + b / 2", yh: "hy + b / 2", xc: "c * (a * a * a / 2 - b * b * xh) / (a * a - b * b)", yc: "c * (a * a * a / 2 - b * b * yh) / (a * a - b * b)", e1: "c * (a * a * a / 2 + b * b * yh) / (a * a + b * b)", e2: "c * a / 2", e3: "c * (a * a * a / 2 - b * b * yh) / (a * a)", e4: "c * a - yc", e5: "c * yh" },
        where: ["b < a", "b <= a - 2", "abs(yh - a / 2) >= 0.5", "abs(10 * yc - floor(10 * yc) - 0.5) > 0.01", ...distinct(["yc", "e1", "e2", "e3", "e4"], 1)],
        answer: "yc", decimals: 1, unit: "cm",
        distractors: ["e1", "e2", "e3", "e4", "e5"],
        figure: levhaSekil({ fill: "liq", deco: "steel", ad: { tr: "çelik levha", en: "steel plate", de: "Stahlplatte" } }),
        text: T(
          "Çelikten kesilmiş türdeş, eşit kalınlıkta kare bir levhanın şekildeki gibi bir köşesine yakın kare bir delik açılmıştır. Zemindeki her karenin kenarı {c} cm'dir. Delikli levhanın kütle merkezi, levhanın alt kenarından (O noktasından geçen yatay kenar) kaç cm yukarıdadır?",
          "A square hole has been cut in a uniform steel square plate of constant thickness, as shown. Each grid square has side {c} cm. How many cm above the bottom edge of the plate (the horizontal edge through O) is the centre of mass of the plate with the hole?",
          "In eine homogene, gleich dicke quadratische Stahlplatte ist wie abgebildet ein quadratisches Loch geschnitten. Jedes Kästchen hat die Seitenlänge {c} cm. Wie viele cm über der unteren Kante der Platte (die waagerechte Kante durch O) liegt der Schwerpunkt der Platte mit Loch?",
        ),
        steps: {
          tr: ["Delikli levha = tam levha − delik. Alanlar: tam levha {=a*a} kare, delik {=b*b} kare. Bu kez alt kenardan (düşey) uzaklıklara bakılır.", "Tam levhanın merkezi {=a/2} kare, deliğin merkezi {yh} kare yüksekliktedir.", "y<sub>KM</sub> = ({=a*a} · {=a/2} − {=b*b} · {yh}) / ({=a*a} − {=b*b}) = {=yc/c:3} kare → {=yc/c:3} · {c} ≈ {yc:1} cm."],
          en: ["Plate with hole = full plate − hole. Areas: full plate {=a*a} squares, hole {=b*b} squares. This time use heights above the bottom edge.", "The full plate's centre is {=a/2} squares up, the hole's centre {yh} squares up.", "y<sub>CM</sub> = ({=a*a} · {=a/2} − {=b*b} · {yh}) / ({=a*a} − {=b*b}) = {=yc/c:3} squares → {=yc/c:3} · {c} ≈ {yc:1} cm."],
          de: ["Platte mit Loch = volle Platte − Loch. Flächen: volle Platte {=a*a} Kästchen, Loch {=b*b} Kästchen. Diesmal rechnet man mit Höhen über der unteren Kante.", "Die Mitte der vollen Platte liegt {=a/2} Kästchen hoch, die des Lochs {yh} Kästchen hoch.", "y<sub>S</sub> = ({=a*a} · {=a/2} − {=b*b} · {yh}) / ({=a*a} − {=b*b}) = {=yc/c:3} Kästchen → {=yc/c:3} · {c} ≈ {yc:1} cm."],
        },
      },
      { // 3: kontrplak — merkezin tam levhaya göre yatay kayması
        vars: { a: { values: [4, 5, 6, 8] }, b: { values: [1, 2, 2, 3] }, hx: { min: 0, max: "a - b" }, hy: { min: 0, max: "a - b" }, c: { values: [5, 10, 20] }, xh: "hx + b / 2", yh: "hy + b / 2", xc: "c * (a * a * a / 2 - b * b * xh) / (a * a - b * b)", yc: "c * (a * a * a / 2 - b * b * yh) / (a * a - b * b)", sh: "c * b * b * abs(xh - a / 2) / (a * a - b * b)", e1: "c * b * b * abs(xh - a / 2) / (a * a)", e2: "c * abs(xh - a / 2)", e3: "c * b * b * abs(xh - a / 2) / (a * a + b * b)", e4: "c * a / 2 - sh", e5: "c * b * b / (a * a - b * b)" },
        where: ["b < a", "b <= a - 2", "abs(xh - a / 2) >= 0.5", "sh >= 2", "abs(10 * sh - floor(10 * sh) - 0.5) > 0.01", ...distinct(["sh", "e1", "e2", "e3", "e4"], 1)],
        answer: "sh", decimals: 1, unit: "cm",
        distractors: ["e1", "e2", "e3", "e4", "e5"],
        figure: levhaSekil({ fill: "liq2", deco: "", ad: { tr: "kontrplak levha", en: "plywood sheet", de: "Sperrholzplatte" } }),
        text: T(
          "Şekildeki türdeş kontrplak levhadan kare bir parça çıkarılınca kütle merkezi, tam (deliksiz) levhanın geometrik merkezinden yatay doğrultuda kayar. Ölçekteki her karenin kenarı {c} cm'dir. Bu yatay kayma kaç cm'dir?",
          "When the square piece is removed from the uniform plywood sheet shown, its centre of mass moves horizontally away from the geometric centre of the complete sheet. Each grid square has side {c} cm. How large is this horizontal shift, in cm?",
          "Wird aus der abgebildeten homogenen Sperrholzplatte ein quadratisches Stück entfernt, verschiebt sich ihr Schwerpunkt waagerecht gegenüber dem geometrischen Mittelpunkt der vollständigen Platte. Jedes Kästchen hat die Seitenlänge {c} cm. Wie groß ist diese waagerechte Verschiebung in cm?",
        ),
        steps: {
          tr: ["Tam levhanın merkezi sol kenardan {=a/2} kare, deliğinki {xh} kare uzaktadır; delikli levhanın merkezi: x<sub>KM</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} kare.", "Kayma = |{=a/2} − {=xc/c:3}| = {=sh/c:3} kare → {=sh/c:3} · {c} ≈ {sh:1} cm. (Kısa yol: b² · |x<sub>delik</sub> − a/2| / (a² − b²).)"],
          en: ["The full plate's centre is {=a/2} squares from the left edge, the hole's {xh} squares; the centre of mass with the hole: x<sub>CM</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} squares.", "Shift = |{=a/2} − {=xc/c:3}| = {=sh/c:3} squares → {=sh/c:3} · {c} ≈ {sh:1} cm. (Shortcut: b² · |x<sub>hole</sub> − a/2| / (a² − b²).)"],
          de: ["Die Mitte der vollen Platte liegt {=a/2} Kästchen vom linken Rand, die des Lochs {xh} Kästchen; Schwerpunkt mit Loch: x<sub>S</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} Kästchen.", "Verschiebung = |{=a/2} − {=xc/c:3}| = {=sh/c:3} Kästchen → {=sh/c:3} · {c} ≈ {sh:1} cm. (Kurzform: b² · |x<sub>Loch</sub> − a/2| / (a² − b²).)"],
        },
      },
      { // 4: mukavva — sağ kenardan uzaklık
        vars: { a: { values: [4, 5, 6, 8] }, b: { values: [1, 2, 2, 3] }, hx: { min: 0, max: "a - b" }, hy: { min: 0, max: "a - b" }, c: { values: [5, 10, 20] }, xh: "hx + b / 2", yh: "hy + b / 2", xc: "c * (a * a * a / 2 - b * b * xh) / (a * a - b * b)", yc: "c * (a * a * a / 2 - b * b * yh) / (a * a - b * b)", e1: "c * a - c * (a * a * a / 2 + b * b * xh) / (a * a + b * b)", e2: "c * a / 2", e3: "xc", e4: "c * (a - xh)", rc: "c * a - xc" },
        where: ["b < a", "b <= a - 2", "abs(xh - a / 2) >= 0.5", "abs(10 * rc - floor(10 * rc) - 0.5) > 0.01", ...distinct(["rc", "e1", "e2", "e3", "e4"], 1)],
        answer: "rc", decimals: 1, unit: "cm",
        distractors: ["e1", "e2", "e3", "e4"],
        figure: levhaSekil({ fill: "liq2", deco: "card", ad: { tr: "mukavva", en: "cardboard", de: "Pappe" } }),
        text: T(
          "Kare biçimli türdeş bir mukavvanın içinden şekildeki kare parça makasla çıkarılıyor. Zeminin her karesi {c} cm kenarlıdır. Kalan mukavvayı bir iğneyle düşey doğrultuda asmak için, iğne kütle merkezinin tam hizasına konmalıdır. İğne, mukavvanın sağ kenarına kaç cm uzaklıkta olmalıdır?",
          "The square piece shown is cut out of a uniform square sheet of cardboard with scissors. Each grid square has side {c} cm. To hang the remaining sheet from a pin, the pin must lie vertically in line with the centre of mass. How far from the right edge of the sheet must the pin be, in cm?",
          "Aus einem homogenen quadratischen Pappkarton wird mit der Schere das abgebildete quadratische Stück herausgeschnitten. Jedes Kästchen hat die Seitenlänge {c} cm. Um den Rest an einer Nadel aufzuhängen, muss die Nadel senkrecht über dem Schwerpunkt liegen. Wie weit vom rechten Rand der Pappe entfernt muss die Nadel sein, in cm?",
        ),
        steps: {
          tr: ["Önce kütle merkezinin sol kenardan uzaklığını bulalım. Tam levha {=a*a} kare (merkez {=a/2}), delik {=b*b} kare (merkez {xh}).", "x<sub>KM</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} kare = {xc:1} cm.", "Sağ kenara uzaklık: {=a} · {c} − {xc:1} = {rc:1} cm."],
          en: ["First the distance of the centre of mass from the left edge: full plate {=a*a} squares (centre {=a/2}), hole {=b*b} squares (centre {xh}).", "x<sub>CM</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} squares = {xc:1} cm.", "Distance from the right edge: {=a} · {c} − {xc:1} = {rc:1} cm."],
          de: ["Zuerst der Abstand des Schwerpunkts vom linken Rand: volle Platte {=a*a} Kästchen (Mitte {=a/2}), Loch {=b*b} Kästchen (Mitte {xh}).", "x<sub>S</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} Kästchen = {xc:1} cm.", "Abstand vom rechten Rand: {=a} · {c} − {xc:1} = {rc:1} cm."],
        },
      },
      { // 5: cam — kütle merkezinin O köşesine uzaklığı
        vars: { a: { values: [4, 5, 6, 8] }, b: { values: [1, 2, 2, 3] }, hx: { min: 0, max: "a - b" }, hy: { min: 0, max: "a - b" }, c: { values: [5, 10, 20] }, xh: "hx + b / 2", yh: "hy + b / 2", xc: "c * (a * a * a / 2 - b * b * xh) / (a * a - b * b)", yc: "c * (a * a * a / 2 - b * b * yh) / (a * a - b * b)", dO: "sqrt(xc * xc + yc * yc)", e1: "sqrt(xc * xc + (c * a / 2) * (c * a / 2))", e2: "xc + yc", e3: "c * a / sqrt(2)", e4: "sqrt((c * a - xc) * (c * a - xc) + yc * yc)" },
        where: ["b < a", "b <= a - 2", "abs(xh - a / 2) >= 0.5", "abs(yh - a / 2) >= 0.5", "abs(10 * dO - floor(10 * dO) - 0.5) > 0.01", ...distinct(["dO", "e1", "e2", "e3", "e4"], 1)],
        answer: "dO", decimals: 1, unit: "cm",
        distractors: ["e1", "e2", "e3", "e4"],
        figure: levhaSekil({ fill: "liq", deco: "glass", ad: { tr: "cam levha", en: "glass pane", de: "Glasscheibe" } }),
        text: T(
          "Havalandırma deliği için kare biçimli türdeş bir cam levhadan şekildeki kare parça çıkarılıyor. Zeminin her karesi {c} cm kenarlıdır. Kalan levhanın kütle merkezi, levhanın sol alt köşesi olan O noktasından kaç cm uzaktadır?",
          "A square piece is removed from a uniform square glass pane to make a ventilation opening, as shown. Each grid square has side {c} cm. How far is the centre of mass of the remaining pane from the lower left corner O, in cm?",
          "Für eine Lüftungsöffnung wird aus einer homogenen quadratischen Glasscheibe das abgebildete quadratische Stück entfernt. Jedes Kästchen hat die Seitenlänge {c} cm. Wie weit ist der Schwerpunkt der Restscheibe von der linken unteren Ecke O entfernt, in cm?",
        ),
        steps: {
          tr: ["Koordinatlar O'dan ölçülür. Tam levha {=a*a} kare (merkez {=a/2}, {=a/2}), delik {=b*b} kare (merkez {xh}, {yh}).", "x<sub>KM</sub> = {xc:1} cm, y<sub>KM</sub> = {yc:1} cm (her biri (A·{=a/2} − B·konum) / (A − B) · {c} ile bulunur).", "O'ya uzaklık: √({xc:1}² + {yc:1}²) ≈ {dO:1} cm."],
          en: ["Coordinates are measured from O. Full plate {=a*a} squares (centre {=a/2}, {=a/2}), hole {=b*b} squares (centre {xh}, {yh}).", "x<sub>CM</sub> = {xc:1} cm, y<sub>CM</sub> = {yc:1} cm (each from (A·{=a/2} − B·position) / (A − B) · {c}).", "Distance from O: √({xc:1}² + {yc:1}²) ≈ {dO:1} cm."],
          de: ["Die Koordinaten werden von O aus gemessen. Volle Platte {=a*a} Kästchen (Mitte {=a/2}, {=a/2}), Loch {=b*b} Kästchen (Mitte {xh}, {yh}).", "x<sub>S</sub> = {xc:1} cm, y<sub>S</sub> = {yc:1} cm (jeweils aus (A·{=a/2} − B·Lage) / (A − B) · {c}).", "Abstand von O: √({xc:1}² + {yc:1}²) ≈ {dO:1} cm."],
        },
      },
    ],
  });

  // ---------- 3) İpe asılı çubuk yargıları (yanılgılı) ----------
  // Denge: T = P + G1 + G2 ; sol uca göre tork: T·x = P·L/2 + G2·L → x = (P·L/2 + G2·L) / (P + G1 + G2).
  add({
    id: "fiz12-tork-asili-cubuk-yargi", level: 2,
    vars: {
      L: { values: [1, 1.2, 1.5, 2, 2.4, 3] },
      P: { values: [10, 20, 30, 40, 60] },
      G1: { values: [10, 20, 30, 40, 50, 60, 80] },
      G2: { values: [10, 20, 30, 40, 50, 60, 80] },
      x: "(P * L / 2 + G2 * L) / (P + G1 + G2)",
      xw: "G2 * L / (G1 + G2)",                 // çubuğun ağırlığı unutulursa
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    },
    where: ["G1 != G2", exact("x", 2), exact("xw", 2), "round(100 * x) != round(100 * xw)"],
    statements: [
      { text: T("İpteki gerilme kuvveti {if:s1|{=P+G1+G2}|{=G1+G2}} N'dir.", "The tension in the string is {if:s1|{=P+G1+G2}|{=G1+G2}} N.", "Die Fadenkraft beträgt {if:s1|{=P+G1+G2}|{=G1+G2}} N."),
        truth: "s1" },
      { text: T("İp, çubuğun sol ucundan {if:s2|{x}|{xw}} m uzaklıktaki noktaya bağlıdır.", "The string is attached {if:s2|{x}|{xw}} m from the left end of the rod.", "Der Faden ist {if:s2|{x}|{xw}} m vom linken Stabende entfernt befestigt."),
        truth: "s2" },
      { text: T("Çubuk ve yüklerden oluşan sistemin kütle merkezi, çubuğun orta noktasının {if:s3|ağır yükün bulunduğu taraftadır|tam üzerindedir}.", "The centre of mass of the system of rod and loads {if:s3|is on the side of the heavier load from the midpoint of the rod|is exactly at the midpoint of the rod}.", "Der Schwerpunkt des Systems aus Stab und Lasten {if:s3|liegt von der Stabmitte aus auf der Seite der schwereren Last|liegt genau in der Stabmitte}."),
        truth: "s3" },
    ],
    // L1: çubuğun ağırlığını unutan öğrenci; L2: "türdeş çubuğun kütle merkezi hep ortadadır" diyen öğrenci
    lures: [["if(s1 == 1 and s2 == 1 and s3 == 0, 1, 1 - s1)", "1 - s2", "s3"], ["if(s1 == 0 and s2 == 0 and s3 == 1, 1, s1)", "s2", "1 - s3"]],
    text: T(
      "Ağırlığı {P} N, boyu {L} m olan türdeş bir çubuğun sol ucuna {G1} N, sağ ucuna {G2} N ağırlığında yükler asılmıştır. Çubuk, tavana bağlı düşey bir ipten asılarak yatay konumda dengeye getiriliyor. Buna göre,",
      "Loads of weight {G1} N and {G2} N hang from the left and right ends of a uniform rod of weight {P} N and length {L} m. The rod is hung from a vertical string tied to the ceiling and balanced horizontally. Therefore,",
      "An einem homogenen Stab (Gewichtskraft {P} N, Länge {L} m) hängen am linken Ende {G1} N und am rechten Ende {G2} N. Der Stab hängt an einem senkrechten Faden an der Decke und ist waagerecht im Gleichgewicht. Damit gilt:",
    ),
    // Kurgular: aynı model (ipten asılı çubuk, asılma noktası = ağırlık merkezi); farklı düzenek. Yargılar ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      lures: [["1 - s1", "1 - s2", "s3"], ["s1", "s2", "1 - s3"]],
    },
    // Kurgular: aynı model (ipten asılı çubuk, Στ = 0); her kurguda farklı yargılar (fark, uzaklık, tork, yer değiştirme).
    scenarios: [
      {}, // 1: ipten asılı çubuk (ana şablon)
      { // 2: mobil — yüklerin toplamına göre fark, ipin sağ uca uzaklığı, ip ortaya alınırsa
        where: ["G1 != G2", exact("x", 2), exact("xw", 2), "round(100 * x) != round(100 * xw)"],
        statements: [
          { text: T("İpteki gerilme, asılı iki süs cisminin ağırlıkları toplamından {if:s1|{P} N|{=P/2} N} fazladır.", "The tension in the string exceeds the total weight of the two ornaments by {if:s1|{P} N|{=P/2} N}.", "Die Fadenkraft ist um {if:s1|{P} N|{=P/2} N} größer als die Summe der Gewichtskräfte der beiden Schmuckstücke."),
            truth: "s1" },
          { text: T("İp, çubuğun sağ ucundan {if:s2|{=L-x}|{=L-xw}} m uzaklıktaki noktaya bağlıdır.", "The string is attached {if:s2|{=L-x}|{=L-xw}} m from the right end of the rod.", "Der Faden ist {if:s2|{=L-x}|{=L-xw}} m vom rechten Stabende entfernt befestigt."),
            truth: "s2" },
          { text: T("İp çubuğun tam orta noktasına bağlansaydı {if:s3|ağır cismin asılı olduğu uç aşağı doğru dönerdi|çubuk yatay dengede kalırdı}.", "If the string were tied exactly at the midpoint of the rod, {if:s3|the end carrying the heavier ornament would turn downward|the rod would stay in horizontal equilibrium}.", "Wäre der Faden genau in der Stabmitte befestigt, {if:s3|würde sich das Ende mit dem schwereren Schmuckstück nach unten drehen|bliebe der Stab waagerecht im Gleichgewicht}."),
            truth: "s3" },
        ],
        text: T(
          "Bir mobilin türdeş çubuğu {P} N ağırlığında ve {L} m uzunluğundadır. Çubuğun sol ucundan {G1} N'luk, sağ ucundan {G2} N'luk birer süs cismi sarkıyor; mobil tavandaki tek bir düşey ipten yatay biçimde asılı dengededir. Buna göre,",
          "A mobile has a uniform rod of weight {P} N and length {L} m. A {G1} N ornament dangles from its left end and a {G2} N ornament from its right end; the mobile hangs in horizontal equilibrium from a single vertical string on the ceiling. Therefore,",
          "Ein Mobile hat einen homogenen Stab mit {P} N Gewichtskraft und {L} m Länge. Am linken Ende baumelt ein Schmuckstück mit {G1} N, am rechten eines mit {G2} N; das Mobile hängt waagerecht im Gleichgewicht an einem einzigen senkrechten Faden an der Decke. Damit gilt:",
        ),
      },
      { // 3: kantar — ipin ortaya uzaklığı, sağ yük artırılırsa, çubuk ağırlığı artırılırsa
        where: ["G1 != G2", exact("x", 2), exact("xw", 2), "round(100 * x) != round(100 * xw)", "round(100 * abs(x - L / 2)) != round(100 * abs(xw - L / 2))"],
        statements: [
          { text: T("İpin bağlandığı nokta, çubuğun orta noktasından {if:s1|{=abs(x-L/2)}|{=abs(xw-L/2)}} m uzaktadır.", "The point where the string is attached is {if:s1|{=abs(x-L/2)}|{=abs(xw-L/2)}} m from the midpoint of the rod.", "Der Befestigungspunkt des Fadens liegt {if:s1|{=abs(x-L/2)}|{=abs(xw-L/2)}} m von der Stabmitte entfernt."),
            truth: "s1" },
          { text: T("Sağ kefeye yük eklenirse dengenin korunması için ip, {if:s2|sağ uca doğru|sol uca doğru} kaydırılmalıdır.", "If more load is added to the right pan, the string must be shifted {if:s2|towards the right end|towards the left end} to keep the balance.", "Wird die rechte Schale stärker belastet, muss der Faden zur Erhaltung des Gleichgewichts {if:s2|zum rechten Ende|zum linken Ende} verschoben werden."),
            truth: "s2" },
          { text: T("Kantar çubuğunun ağırlığı artırılırsa ipin bağlandığı nokta çubuğun orta noktasına {if:s3|yaklaşır|uzaklaşır}.", "If the weight of the balance beam is increased, the attachment point of the string {if:s3|moves closer to|moves farther from} the midpoint of the beam.", "Wird die Gewichtskraft des Waagebalkens erhöht, {if:s3|nähert sich|entfernt sich} der Befestigungspunkt des Fadens {if:s3|der|von der} Balkenmitte."),
            truth: "s3" },
        ],
        text: T(
          "Bir kantarın çubuğu türdeş olup {P} N ağırlığında, {L} m uzunluğundadır. Çubuğun sol ucundaki kefede toplam {G1} N, sağ ucundaki kefede toplam {G2} N ağırlık vardır. Kantar, tavana bağlı düşey tek ipin uygun bir noktasından yatay dengede tutuluyor. Bu durum için aşağıdakilerden hangisi ya da hangileri doğrudur?",
          "The beam of a scale is uniform, of weight {P} N and length {L} m. The pan at its left end holds a total of {G1} N, the pan at its right end a total of {G2} N. The scale is held in horizontal equilibrium by a single vertical string tied to the ceiling at a suitable point. Which of the following statements is (are) correct for this situation?",
          "Der Balken einer Waage ist homogen, {P} N schwer und {L} m lang. Die linke Schale trägt insgesamt {G1} N, die rechte {G2} N. Die Waage wird von einem einzigen senkrechten Faden an der Decke an einer geeigneten Stelle waagerecht im Gleichgewicht gehalten. Welche der folgenden Aussagen trifft (treffen) für diese Situation zu?",
        ),
      },
      { // 4: balkon — yüksüz gerilme, sol çiçeklik uzaklığı, yük yer değiştirirse
        where: ["G1 != G2", exact("x", 2), exact("xw", 2), "round(100 * x) != round(100 * xw)"],
        statements: [
          { text: T("Çiçeklikler çıkarılıp yalnız çubuk asılsaydı ipteki gerilme {if:s1|{P}|{=P/2}} N olurdu.", "If the baskets were removed and only the rod hung from the rope, the tension would be {if:s1|{P}|{=P/2}} N.", "Würde man die Körbe abnehmen und nur die Stange aufhängen, betrüge die Seilkraft {if:s1|{P}|{=P/2}} N."),
            truth: "s1" },
          { text: T("{G1} N'luk çiçeklik, ipin bağlandığı noktadan {if:s2|{=x}|{=L-x}} m uzaktadır.", "The {G1} N basket is {if:s2|{=x}|{=L-x}} m from the attachment point of the rope.", "Der Korb mit {G1} N hängt {if:s2|{=x}|{=L-x}} m vom Befestigungspunkt des Seils entfernt."),
            truth: "s2" },
          { text: T("İki çiçeklik birbiriyle yer değiştirirse ip bağlantı noktası çubuğun orta noktasına göre {if:s3|ilk konumun simetriğine gelir|aynı yerde kalır}.", "If the two baskets swap places, the rope attachment point {if:s3|moves to the mirror image of its first position about the midpoint of the rod|stays where it was}.", "Vertauschen die beiden Körbe ihre Plätze, {if:s3|rückt der Befestigungspunkt des Seils an die zur Stabmitte spiegelbildliche Stelle|bleibt der Befestigungspunkt des Seils an derselben Stelle}."),
            truth: "s3" },
        ],
        text: T(
          "Bir balkonda türdeş bir askı çubuğu ({P} N, {L} m) tavandan tek bir düşey halatla asılmıştır. Çubuğun uçlarına {G1} N (solda) ve {G2} N (sağda) ağırlığında iki çiçeklik takılmıştır ve çubuk yatay durmaktadır. Buna göre,",
          "On a balcony, a uniform hanging rod ({P} N, {L} m) is suspended from the ceiling by a single vertical rope. Flower baskets of {G1} N (left) and {G2} N (right) hang from its ends and the rod stays horizontal. Therefore,",
          "Auf einem Balkon hängt eine homogene Stange ({P} N, {L} m) an einem einzigen senkrechten Seil von der Decke. An den Enden hängen Blumenkörbe mit {G1} N (links) und {G2} N (rechts), und die Stange bleibt waagerecht. Damit gilt:",
        ),
      },
      { // 5: vitrin — torklar
        where: ["G1 != G2", exact("x", 2), exact("xw", 2), "round(100 * x) != round(100 * xw)"],
        statements: [
          { text: T("Soldaki tabelanın ipe göre torku {if:s1|{=G1*x}|{=G1*L/2}} N·m'dir.", "The torque of the left sign about the string is {if:s1|{=G1*x}|{=G1*L/2}} N·m.", "Das Drehmoment des linken Schildes bezüglich des Fadens beträgt {if:s1|{=G1*x}|{=G1*L/2}} N·m."),
            truth: "s1" },
          { text: T("Çubuğun kendi ağırlığının ipe göre torku {if:s2|{=P*abs(L/2-x)}|{=P*L/2}} N·m'dir.", "The torque of the rod's own weight about the string is {if:s2|{=P*abs(L/2-x)}|{=P*L/2}} N·m.", "Das Drehmoment der Eigengewichtskraft der Stange bezüglich des Fadens beträgt {if:s2|{=P*abs(L/2-x)}|{=P*L/2}} N·m."),
            truth: "s2" },
          { text: T("Üç ağırlığın ipe göre torklarının (yönleri dikkate alınarak) toplamı {if:s3|sıfırdır|{=G2*(L-x)-G1*x} N·m'dir}.", "The sum of the torques of the three weights about the string (taking directions into account) {if:s3|is zero|is {=G2*(L-x)-G1*x} N·m}.", "Die Summe der Drehmomente der drei Gewichtskräfte bezüglich des Fadens (unter Beachtung der Richtungen) {if:s3|ist null|beträgt {=G2*(L-x)-G1*x} N·m}."),
            truth: "s3" },
        ],
        text: T(
          "Bir mağaza vitrininde {L} m boyundaki, {P} N ağırlığındaki türdeş bir çubuğun sol ucunda {G1} N, sağ ucunda {G2} N ağırlığında birer tabela vardır. Çubuk, tavandaki düşey bir iple yatay konumda dengededir. İpin çubuğa bağlandığı noktanın sol uca uzaklığı x'tir. Buna göre,",
          "In a shop window a uniform rod {L} m long and weighing {P} N carries a {G1} N sign at its left end and a {G2} N sign at its right end. The rod is in horizontal equilibrium on a vertical cord from the ceiling. The distance of the attachment point from the left end is x. Therefore,",
          "In einem Schaufenster trägt eine homogene Stange ({L} m lang, {P} N schwer) am linken Ende ein Schild mit {G1} N und am rechten Ende eines mit {G2} N. Die Stange ist an einer senkrechten Schnur von der Decke waagerecht im Gleichgewicht. Der Abstand des Befestigungspunkts vom linken Ende ist x. Damit gilt:",
        ),
      },
    ],
  });

  // ---------- 4) Masadan taşan tahtalar: en büyük taşma uzunluğu (sıralama, yanılgılı) ----------
  // Masa kenarına göre tork: P·(L/2 − d) = G·d → d = P·L / (2·(P + G)).
  add({
    id: "fiz12-tork-tahta-tasma-siralama", level: 2,
    vars: {
      LK: { values: [1, 1.2, 1.5, 2, 2.4, 3] }, LL: { values: [1, 1.2, 1.5, 2, 2.4, 3] }, LM: { values: [1, 1.2, 1.5, 2, 2.4, 3] },
      PK: { values: [40, 60, 80, 100, 120] }, PL: { values: [40, 60, 80, 100, 120] }, PM: { values: [40, 60, 80, 100, 120] },
      GK: { values: [20, 40, 50, 60, 80] }, GL: { values: [20, 40, 50, 60, 80] }, GM: { values: [20, 40, 50, 60, 80] },
      dK: "PK * LK / (2 * (PK + GK))", dL: "PL * LL / (2 * (PL + GL))", dM: "PM * LM / (2 * (PM + GM))",
    },
    where: ["LK != LL or LK != LM", "PK != PL or PK != PM"],
    items: { K: "dK", L: "dL", M: "dM" },
    // yanılgılar: "uzun tahta daha çok taşar", "ağır tahta daha çok taşar"
    lures: [{ K: "LK", L: "LL", M: "LM" }, { K: "PK", L: "PL", M: "PM" }],
    symbol: "d",
    text: T(
      "Türdeş K, L ve M tahtaları yatay bir masanın kenarından dışarı doğru kaydırılıyor; her tahtanın masadan taşan ucunda bir yük durmaktadır. K tahtasının boyu {LK} m, ağırlığı {PK} N, ucundaki yük {GK} N; L tahtasının boyu {LL} m, ağırlığı {PL} N, yükü {GL} N; M tahtasının boyu {LM} m, ağırlığı {PM} N, yükü {GM} N'dir. Tahtaların devrilmeden masadan taşabilecekleri en büyük uzunluklar d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
      "Uniform planks K, L and M are pushed out over the edge of a horizontal table; a load sits on the overhanging end of each plank. Plank K is {LK} m long, weighs {PK} N and carries {GK} N; plank L is {LL} m long, weighs {PL} N and carries {GL} N; plank M is {LM} m long, weighs {PM} N and carries {GM} N. How are the largest overhangs d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> without tipping related?",
      "Die homogenen Bretter K, L und M werden über die Kante eines waagerechten Tisches hinausgeschoben; auf dem überstehenden Ende jedes Bretts liegt eine Last. K ist {LK} m lang, wiegt {PK} N und trägt {GK} N; L ist {LL} m lang, wiegt {PL} N und trägt {GL} N; M ist {LM} m lang, wiegt {PM} N und trägt {GM} N. Wie verhalten sich die größten Überhänge d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub> ohne Kippen zueinander?",
    ),
    // Kurgular: aynı denge ilkesi; farklı büyüklükler sıralanır (masada kalan boy, kenarın kuvveti, taşınabilen yük, tork).
    scenarios: [
      {}, // 1: taşan uzunluk (ana şablon)
      { // 2: iskele — masa/platform üstünde kalan uzunluk
        items: { K: "LK - dK", L: "LL - dL", M: "LM - dM" },
        lures: [{ K: "dK", L: "dL", M: "dM" }, { K: "LK", L: "LL", M: "LM" }],
        symbol: "x",
        text: T(
          "Bir iskele platformunun kenarına kaydırılan türdeş K, L ve M tahtalarının uçlarında işçi yükleri vardır. Tahtalar devrilmek üzereyken platformun üzerinde kalan kısımların uzunlukları x<sub>K</sub>, x<sub>L</sub> ve x<sub>M</sub>'dir. K: boy {LK} m, ağırlık {PK} N, yük {GK} N. L: boy {LL} m, ağırlık {PL} N, yük {GL} N. M: boy {LM} m, ağırlık {PM} N, yük {GM} N. Bu uzunluklar arasındaki ilişki nedir?",
          "Uniform planks K, L and M are slid over the edge of a scaffold platform, each with a worker's load at its outer end. When a plank is just about to tip, the part still lying on the platform has length x<sub>K</sub>, x<sub>L</sub> or x<sub>M</sub>. K: length {LK} m, weight {PK} N, load {GK} N. L: length {LL} m, weight {PL} N, load {GL} N. M: length {LM} m, weight {PM} N, load {GM} N. How are these lengths related?",
          "Die homogenen Bretter K, L und M werden über den Rand einer Gerüstplattform geschoben, am äußeren Ende jeweils mit einer Last. Kurz vor dem Kippen liegt noch ein Stück der Länge x<sub>K</sub>, x<sub>L</sub> bzw. x<sub>M</sub> auf der Plattform. K: Länge {LK} m, Gewichtskraft {PK} N, Last {GK} N. L: Länge {LL} m, {PL} N, Last {GL} N. M: Länge {LM} m, {PM} N, Last {GM} N. Wie verhalten sich diese Längen zueinander?",
        ),
        steps: {
          tr: ["Devrilme eşiğinde taşan kısım d = P·L / (2·(P + G)) (kenara göre tork dengesi).", "Platform üstünde kalan: x = L − d → x<sub>K</sub> = {LK} − {dK:3} = {=LK-dK:3} m, x<sub>L</sub> = {LL} − {dL:3} = {=LL-dL:3} m, x<sub>M</sub> = {LM} − {dM:3} = {=LM-dM:3} m."],
          en: ["At the tipping threshold the overhang is d = P·L / (2·(P + G)) (torque balance about the edge).", "Length left on the platform: x = L − d → x<sub>K</sub> = {LK} − {dK:3} = {=LK-dK:3} m, x<sub>L</sub> = {LL} − {dL:3} = {=LL-dL:3} m, x<sub>M</sub> = {LM} − {dM:3} = {=LM-dM:3} m."],
          de: ["An der Kippgrenze ist der Überstand d = P·L / (2·(P + G)) (Drehmomentgleichgewicht um die Kante).", "Auf der Plattform verbleibende Länge: x = L − d → x<sub>K</sub> = {LK} − {dK:3} = {=LK-dK:3} m, x<sub>L</sub> = {LL} − {dL:3} = {=LL-dL:3} m, x<sub>M</sub> = {LM} − {dM:3} = {=LM-dM:3} m."],
        },
      },
      { // 3: tezgâh — eşikte kenarın tahtaya uyguladığı kuvvet
        items: { K: "PK + GK", L: "PL + GL", M: "PM + GM" },
        lures: [{ K: "PK", L: "PL", M: "PM" }, { K: "GK", L: "GL", M: "GM" }],
        symbol: "N",
        text: T(
          "Bir atölye tezgâhının kenarından taşırılan türdeş K, L ve M tahtalarının her biri, ucundaki yükle birlikte tam devrilmek üzeredir. Bu anda tezgâh kenarının tahtaya uyguladığı kuvvetler N<sub>K</sub>, N<sub>L</sub> ve N<sub>M</sub>'dir. Tahtaların ağırlıkları {PK} N, {PL} N ve {PM} N; yükler {GK} N, {GL} N ve {GM} N; boylar {LK} m, {LL} m ve {LM} m'dir (sırasıyla K, L, M). Kuvvetler arasındaki ilişki nedir?",
          "Uniform planks K, L and M hang over the edge of a workshop bench, each with a load at its end and each just about to tip. At that moment the bench edge pushes on the planks with forces N<sub>K</sub>, N<sub>L</sub> and N<sub>M</sub>. The planks weigh {PK} N, {PL} N and {PM} N, the loads are {GK} N, {GL} N and {GM} N, and the lengths are {LK} m, {LL} m and {LM} m (K, L, M in order). How are the forces related?",
          "Die homogenen Bretter K, L und M ragen über die Kante einer Werkbank, jedes mit einer Last am Ende und jedes kurz vor dem Kippen. In diesem Moment drückt die Kante mit den Kräften N<sub>K</sub>, N<sub>L</sub> und N<sub>M</sub> auf die Bretter. Die Gewichtskräfte der Bretter betragen {PK} N, {PL} N und {PM} N, die Lasten {GK} N, {GL} N und {GM} N, die Längen {LK} m, {LL} m und {LM} m (jeweils K, L, M). Wie verhalten sich die Kräfte zueinander?",
        ),
        steps: {
          tr: ["Devrilme eşiğinde tahta yalnızca tezgâh kenarında desteklenir ve ötelenmez; düşey kuvvet dengesi uygulanır.", "N = P + G → N<sub>K</sub> = {=PK+GK} N, N<sub>L</sub> = {=PL+GL} N, N<sub>M</sub> = {=PM+GM} N. (Boy sonucu etkilemez.)"],
          en: ["At the tipping threshold the plank rests only on the bench edge and does not accelerate, so the vertical forces balance.", "N = P + G → N<sub>K</sub> = {=PK+GK} N, N<sub>L</sub> = {=PL+GL} N, N<sub>M</sub> = {=PM+GM} N. (The length does not matter.)"],
          de: ["An der Kippgrenze stützt sich das Brett nur auf der Kante ab und beschleunigt nicht; die senkrechten Kräfte sind im Gleichgewicht.", "N = P + G → N<sub>K</sub> = {=PK+GK} N, N<sub>L</sub> = {=PL+GL} N, N<sub>M</sub> = {=PM+GM} N. (Die Länge spielt keine Rolle.)"],
        },
      },
      { // 4: havuz — verilen taşmada taşınabilecek en büyük yük
        vars: {
          LK: { values: [1.2, 1.5, 2, 2.4, 3] }, LL: { values: [1.2, 1.5, 2, 2.4, 3] }, LM: { values: [1.2, 1.5, 2, 2.4, 3] },
          PK: { values: [40, 60, 80, 100, 120] }, PL: { values: [40, 60, 80, 100, 120] }, PM: { values: [40, 60, 80, 100, 120] },
          eK: { values: [0.2, 0.3, 0.4, 0.5] }, eL: { values: [0.2, 0.3, 0.4, 0.5] }, eM: { values: [0.2, 0.3, 0.4, 0.5] },
          gK: "PK * (LK / 2 - eK) / eK", gL: "PL * (LL / 2 - eL) / eL", gM: "PM * (LM / 2 - eM) / eM",
        },
        where: ["LK / 2 > eK", "LL / 2 > eL", "LM / 2 > eM", "abs(gK - gL) > 1", "abs(gL - gM) > 1", "abs(gK - gM) > 1"],
        items: { K: "gK", L: "gL", M: "gM" },
        lures: [{ K: "PK", L: "PL", M: "PM" }, { K: "1 / eK", L: "1 / eL", M: "1 / eM" }],
        symbol: "G",
        text: T(
          "Havuz kenarından suya doğru K, L ve M tahtaları kaydırılıyor; üç tahtanın kenardan taşan kısımları sırasıyla {eK} m, {eL} m ve {eM} m'dir. Tahtaların boyları {LK} m, {LL} m, {LM} m; ağırlıkları {PK} N, {PL} N, {PM} N'dur. Atlayıcılar tahtaların taşan uçlarında dururken tahtaların devrilmemesi için ucuna çıkabilecek en büyük ağırlıklar G<sub>K</sub>, G<sub>L</sub> ve G<sub>M</sub> arasındaki ilişki nedir?",
          "Planks K, L and M are pushed out over a pool edge so that they overhang by {eK} m, {eL} m and {eM} m. Their lengths are {LK} m, {LL} m, {LM} m and their weights {PK} N, {PL} N, {PM} N. A diver stands on the outer end of each plank. How are the largest weights G<sub>K</sub>, G<sub>L</sub> and G<sub>M</sub> that the planks can bear without tipping related?",
          "Die Bretter K, L und M werden über einen Beckenrand geschoben und ragen {eK} m, {eL} m bzw. {eM} m hinaus. Ihre Längen betragen {LK} m, {LL} m, {LM} m, ihre Gewichtskräfte {PK} N, {PL} N, {PM} N. Auf dem äußeren Ende jedes Bretts steht ein Springer. Wie verhalten sich die größten Gewichtskräfte G<sub>K</sub>, G<sub>L</sub> und G<sub>M</sub>, die die Bretter ohne zu kippen tragen?",
        ),
        steps: {
          tr: ["Sınır durumda kenara göre tork dengesi: G·e = P·(L/2 − e) → G = P·(L/2 − e) / e.", "G<sub>K</sub> = {PK} · ({=LK/2} − {eK}) / {eK} = {gK:1} N, G<sub>L</sub> = {PL} · ({=LL/2} − {eL}) / {eL} = {gL:1} N, G<sub>M</sub> = {PM} · ({=LM/2} − {eM}) / {eM} = {gM:1} N."],
          en: ["Limit case, torque balance about the edge: G·e = P·(L/2 − e) → G = P·(L/2 − e) / e.", "G<sub>K</sub> = {PK} · ({=LK/2} − {eK}) / {eK} = {gK:1} N, G<sub>L</sub> = {PL} · ({=LL/2} − {eL}) / {eL} = {gL:1} N, G<sub>M</sub> = {PM} · ({=LM/2} − {eM}) / {eM} = {gM:1} N."],
          de: ["Grenzfall, Drehmomentgleichgewicht um die Kante: G·e = P·(L/2 − e) → G = P·(L/2 − e) / e.", "G<sub>K</sub> = {PK} · ({=LK/2} − {eK}) / {eK} = {gK:1} N, G<sub>L</sub> = {PL} · ({=LL/2} − {eL}) / {eL} = {gL:1} N, G<sub>M</sub> = {PM} · ({=LM/2} − {eM}) / {eM} = {gM:1} N."],
        },
      },
      { // 5: inşaat duvarı — eşikte yükün kenara göre torku
        items: { K: "GK * dK", L: "GL * dL", M: "GM * dM" },
        lures: [{ K: "GK", L: "GL", M: "GM" }, { K: "dK", L: "dL", M: "dM" }],
        symbol: "τ",
        text: T(
          "Bir inşaat duvarının üst kenarından dışarı sarkıtılan türdeş K, L ve M tahtalarının uçlarında birer kova vardır ve her tahta tam devrilmek üzeredir. Duvar kenarına göre kovaların torkları τ<sub>K</sub>, τ<sub>L</sub> ve τ<sub>M</sub>'dir. Boylar {LK} m, {LL} m, {LM} m; tahta ağırlıkları {PK} N, {PL} N, {PM} N; kova ağırlıkları {GK} N, {GL} N, {GM} N'dir (K, L, M sırasıyla). Torklar arasındaki ilişki nedir?",
          "Uniform planks K, L and M overhang the top edge of a building wall, each with a bucket at its tip and each just about to tip. The torques of the buckets about the wall edge are τ<sub>K</sub>, τ<sub>L</sub> and τ<sub>M</sub>. Lengths are {LK} m, {LL} m, {LM} m, plank weights {PK} N, {PL} N, {PM} N and bucket weights {GK} N, {GL} N, {GM} N (K, L, M in order). How are the torques related?",
          "Die homogenen Bretter K, L und M ragen über die Oberkante einer Mauer hinaus, jedes mit einem Eimer an der Spitze und jedes kurz vor dem Kippen. Die Drehmomente der Eimer um die Mauerkante sind M<sub>K</sub>, M<sub>L</sub> und M<sub>M</sub>. Längen: {LK} m, {LL} m, {LM} m; Brettgewichte: {PK} N, {PL} N, {PM} N; Eimergewichte: {GK} N, {GL} N, {GM} N (jeweils K, L, M). Wie verhalten sich die Drehmomente zueinander?",
        ),
        steps: {
          tr: ["Eşikte yükün torku tahtanın torkuna eşittir: τ = G·d, d = P·L / (2·(P + G)).", "τ<sub>K</sub> = {GK} · {dK:3} = {=GK*dK:2} N·m, τ<sub>L</sub> = {GL} · {dL:3} = {=GL*dL:2} N·m, τ<sub>M</sub> = {GM} · {dM:3} = {=GM*dM:2} N·m."],
          en: ["At the threshold the bucket's torque equals the plank's torque: τ = G·d with d = P·L / (2·(P + G)).", "τ<sub>K</sub> = {GK} · {dK:3} = {=GK*dK:2} N·m, τ<sub>L</sub> = {GL} · {dL:3} = {=GL*dL:2} N·m, τ<sub>M</sub> = {GM} · {dM:3} = {=GM*dM:2} N·m."],
          de: ["An der Kippgrenze ist das Drehmoment des Eimers gleich dem des Bretts: M = G·d mit d = P·L / (2·(P + G)).", "M<sub>K</sub> = {GK} · {dK:3} = {=GK*dK:2} N·m, M<sub>L</sub> = {GL} · {dL:3} = {=GL*dL:2} N·m, M<sub>M</sub> = {GM} · {dM:3} = {=GM*dM:2} N·m."],
        },
      },
    ],
  });

  // ---------- 5) Yazılı: el arabası (MEB yazılı biçimi) ----------
  // Tekerlek miline göre tork: F·d2 = G·d1 → F = G·d1/d2 ; tekerleğe gelen tepki N = G − F.
  QB.add({
    id: "yazili-tork-el-arabasi",
    subject: "fizik", topic: "tork", grade: 12, level: 2,
    outcome: "FİZ.12.1.1",
    vars: {
      G: { values: [400, 500, 600, 750, 800, 900, 1000, 1200] },
      d1: { values: [0.3, 0.4, 0.5, 0.6] },
      d2: { values: [1.2, 1.4, 1.5, 1.6] },
      F: "G * d1 / d2",
      N: "G - F",
      q: { values: [0, 1, 2] },
    },
    where: [exact("F", 1)],
    text: T(
      "Bir işçi, yüklü bir el arabasının kollarından tutup düşey yukarı doğru kuvvet uygulayarak arabayı yerden hafifçe kaldırıyor ve hareketsiz tutuyor. Yük ve arabanın toplam ağırlığı {G} N'dir; bu ağırlığın etki çizgisi tekerlek milinden yatayda {d1} m, işçinin tuttuğu kollar ise milden yatayda {d2} m uzaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
      "A worker holds the handles of a loaded wheelbarrow, lifts it slightly off the ground by pulling vertically upwards and holds it still. The total weight of load and barrow is {G} N; its line of action is {d1} m horizontally from the wheel axle, and the handles are {d2} m horizontally from the axle. Answer the following questions.",
      "Ein Arbeiter hebt eine beladene Schubkarre an den Griffen mit einer senkrecht nach oben gerichteten Kraft leicht an und hält sie ruhig. Die Gewichtskraft von Last und Karre beträgt zusammen {G} N; ihre Wirkungslinie liegt waagerecht {d1} m von der Radachse entfernt, die Griffe {d2} m. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, unit: "N·m", answer: "G * d1", decimals: 0,
        text: T("Toplam ağırlığın tekerlek miline göre torkunun büyüklüğü kaç N·m'dir?", "What is the magnitude of the torque of the total weight about the wheel axle, in N·m?", "Wie groß ist das Drehmoment der Gewichtskraft bezüglich der Radachse in N·m?"),
        solution: T("τ = G·d<sub>1</sub> = {G} · {d1} = {=G*d1} N·m", "τ = G·d<sub>1</sub> = {G} · {d1} = {=G*d1} N·m", "τ = G·d<sub>1</sub> = {G} · {d1} = {=G*d1} N·m"),
      },
      {
        kind: "number", points: 3, unit: "N", answer: "F", decimals: 1,
        text: T("İşçinin kollara uyguladığı kuvvet kaç N'dir?", "What force does the worker apply to the handles, in N?", "Welche Kraft in N übt der Arbeiter auf die Griffe aus?"),
        partial: [{ points: 1, text: T("Tekerlek miline göre torkların eşitliğini yazar: F·d<sub>2</sub> = G·d<sub>1</sub>.", "Writes the balance of torques about the axle: F·d<sub>2</sub> = G·d<sub>1</sub>.", "Schreibt das Drehmomentgleichgewicht um die Achse: F·d<sub>2</sub> = G·d<sub>1</sub>.") }],
        solution: T("F·d<sub>2</sub> = G·d<sub>1</sub> → F = {=G*d1} / {d2} = {F:1} N", "F·d<sub>2</sub> = G·d<sub>1</sub> → F = {=G*d1} / {d2} = {F:1} N", "F·d<sub>2</sub> = G·d<sub>1</sub> → F = {=G*d1} / {d2} = {F:1} N"),
      },
      {
        kind: "number", points: 2, unit: "N", answer: "N", decimals: 1,
        text: T("Yerin tekerleğe uyguladığı tepki kuvveti kaç N'dir?", "What is the normal force of the ground on the wheel, in N?", "Wie groß ist die Normalkraft des Bodens auf das Rad in N?"),
        partial: [{ points: 1, text: T("Düşey kuvvetlerin dengesini yazar: N + F = G.", "Writes the balance of vertical forces: N + F = G.", "Schreibt das Gleichgewicht der senkrechten Kräfte: N + F = G.") }],
        solution: T("N + F = G → N = {G} − {F:1} = {N:1} N", "N + F = G → N = {G} − {F:1} = {N:1} N", "N + F = G → N = {G} − {F:1} = {N:1} N"),
      },
      {
        kind: "select", points: 1,
        text: T(
          "{if:q == 0|Yük tekerleğe daha yakın yerleştirilseydi|{if:q == 1|Yük kollara daha yakın yerleştirilseydi|Kolları daha uzun bir el arabası kullanılsaydı (yükün yeri aynı)}} işçinin uygulaması gereken kuvvet nasıl değişirdi?",
          "How would the force the worker must apply change {if:q == 0|if the load were placed closer to the wheel|{if:q == 1|if the load were placed closer to the handles|if a wheelbarrow with longer handles were used (load in the same place)}}?",
          "Wie würde sich die nötige Kraft des Arbeiters ändern, {if:q == 0|wenn die Last näher am Rad läge|{if:q == 1|wenn die Last näher an den Griffen läge|wenn eine Schubkarre mit längeren Griffen verwendet würde (Last an derselben Stelle)}}?",
        ),
        change: { before: "F", after: "if(q == 0, G * (d1 - 0.1) / d2, if(q == 1, G * (d1 + 0.1) / d2, G * d1 / (d2 + 0.2)))" },
        solution: T(
          "F = G·d<sub>1</sub> / d<sub>2</sub>: {if:q == 0|d<sub>1</sub> küçülür → F azalır.|{if:q == 1|d<sub>1</sub> büyür → F artar.|d<sub>2</sub> büyür → F azalır.}}",
          "F = G·d<sub>1</sub> / d<sub>2</sub>: {if:q == 0|d<sub>1</sub> gets smaller → F decreases.|{if:q == 1|d<sub>1</sub> gets larger → F increases.|d<sub>2</sub> gets larger → F decreases.}}",
          "F = G·d<sub>1</sub> / d<sub>2</sub>: {if:q == 0|d<sub>1</sub> wird kleiner → F nimmt ab.|{if:q == 1|d<sub>1</sub> wird größer → F nimmt zu.|d<sub>2</sub> wird größer → F nimmt ab.}}",
        ),
      },
      {
        kind: "text",
        text: T(
          "Bir arkadaşınız “El arabası işi kolaylaştırmaz; işçi yine yükün tamamını, {G} N'u kaldırır.” diyor. Bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.",
          "A classmate says: “A wheelbarrow does not make the job easier; the worker still lifts the whole load of {G} N.” Evaluate this claim using your results.",
          "Ein Mitschüler sagt: „Eine Schubkarre erleichtert die Arbeit nicht; der Arbeiter hebt trotzdem die ganze Last von {G} N.“ Beurteile diese Aussage mit deinen Ergebnissen.",
        ),
        model: T(
          "Katılmam. İşçi yalnız {F:1} N kuvvet uygular; ağırlığın geri kalanını ({N:1} N) tekerlek, yani yer taşır. El arabası, tekerlek mili destek noktası olan bir kaldıraçtır: işçinin kuvvetinin kolu ({d2} m) yükün kolundan ({d1} m) uzun olduğu için gereken kuvvet G·d<sub>1</sub>/d<sub>2</sub> kadar küçülür. Bu yüzden yük tekerleğe yakın konur ve kollar uzun yapılır.",
          "I disagree. The worker applies only {F:1} N; the rest of the weight ({N:1} N) is carried by the wheel, i.e. the ground. A wheelbarrow is a lever with the wheel axle as pivot: the arm of the worker's force ({d2} m) is longer than the arm of the load ({d1} m), so the force needed is reduced to G·d<sub>1</sub>/d<sub>2</sub>. That is why the load is placed near the wheel and the handles are long.",
          "Ich stimme nicht zu. Der Arbeiter übt nur {F:1} N aus; den Rest der Gewichtskraft ({N:1} N) trägt das Rad, also der Boden. Die Schubkarre ist ein Hebel mit der Radachse als Drehpunkt: Der Hebelarm der Kraft des Arbeiters ({d2} m) ist länger als der der Last ({d1} m), daher sinkt die nötige Kraft auf G·d<sub>1</sub>/d<sub>2</sub>. Deshalb liegt die Last nahe am Rad und die Griffe sind lang.",
        ),
        rubric: [
          { points: 1, text: T("İşçinin yalnız {F:1} N uyguladığını, kalanını tekerleğin taşıdığını belirtir.", "States that the worker applies only {F:1} N and the wheel carries the rest.", "Gibt an, dass der Arbeiter nur {F:1} N aufbringt und das Rad den Rest trägt.") },
          { points: 2, text: T("Kuvvet kolunun yük kolundan uzun olmasıyla (tork dengesi) açıklar.", "Explains it by the force arm being longer than the load arm (balance of torques).", "Erklärt es damit, dass der Kraftarm länger als der Lastarm ist (Drehmomentgleichgewicht).") },
        ],
      },
    ],
    // Kurgular: aynı ilke (destek noktasına göre tork dengesi); farklı düzenek ve bilinmeyen (ters soru, fındıkkıran, iki taşıyıcı, bilinmeyen uzaklık). Her kurgunun soruları ona özeldir.
    scenarios: [
      {}, // 1: yüklü el arabası (ana şablon)
      { // 2: ters soru — dinamometreyle ölçülen kuvvetten yükün ağırlığı
        vars: { d1: { values: [0.3, 0.4, 0.5, 0.6] }, d2: { values: [1.2, 1.4, 1.5, 1.6] }, F: { values: [100, 120, 150, 200, 250] }, G: "F * d2 / d1", N: "G - F", q: { values: [0, 1, 2] } },
        where: [exact("G", 1), "G <= 1500"],
        text: T(
          "Bir bahçıvan, toprak dolu bir el arabasının kollarına bağladığı dinamometreyle arabayı yerden hafifçe kaldırıp hareketsiz tutuyor; dinamometre düşey yukarı doğru {F} N gösteriyor. Arabanın ve içindeki toprağın ağırlığı bilinmiyor. Ağırlığın etki çizgisi tekerlek milinin {d1} m ötesinden geçiyor; dinamometrenin bağlandığı nokta milden yatayda {d2} m uzakta. Aşağıdaki soruları cevaplayınız.",
          "A gardener lifts a wheelbarrow full of soil slightly off the ground and holds it still with a spring balance attached to the handles; the balance reads {F} N vertically upward. The weight of the barrow and soil is unknown. Its line of action passes {d1} m from the wheel axle, and the balance is attached {d2} m horizontally from the axle. Answer the following questions.",
          "Ein Gärtner hält eine erdgefüllte Schubkarre mit einem an den Griffen befestigten Federkraftmesser leicht vom Boden abgehoben in Ruhe; der Kraftmesser zeigt senkrecht nach oben {F} N an. Die Gewichtskraft von Karre und Erde ist unbekannt. Ihre Wirkungslinie verläuft {d1} m von der Radachse entfernt, der Kraftmesser greift waagerecht {d2} m von der Achse entfernt an. Beantworte die folgenden Fragen.",
        ),
        parts: [
          { answer: "F * d2", unit: "N·m", decimals: 0,
            text: T("Dinamometrenin kuvvetinin tekerlek miline göre torkunun büyüklüğü kaç N·m'dir?", "What is the magnitude of the torque of the balance force about the wheel axle, in N·m?", "Wie groß ist das Drehmoment der Kraftmesser-Kraft bezüglich der Radachse in N·m?"),
            solution: T("τ = F·d<sub>2</sub> = {F} · {d2} = {=F*d2} N·m", "τ = F·d<sub>2</sub> = {F} · {d2} = {=F*d2} N·m", "τ = F·d<sub>2</sub> = {F} · {d2} = {=F*d2} N·m") },
          { answer: "G", unit: "N", decimals: 1,
            text: T("Arabanın ve toprağın ağırlığı kaç N'dir?", "What is the weight of the barrow and soil, in N?", "Wie groß ist die Gewichtskraft von Karre und Erde in N?"),
            partial: [{ points: 1, text: T("Tork dengesini yazar: G·d<sub>1</sub> = F·d<sub>2</sub>.", "Writes the torque balance: G·d<sub>1</sub> = F·d<sub>2</sub>.", "Schreibt das Drehmomentgleichgewicht: G·d<sub>1</sub> = F·d<sub>2</sub>.") }],
            solution: T("G·d<sub>1</sub> = F·d<sub>2</sub> → G = {=F*d2} / {d1} = {G:1} N", "G·d<sub>1</sub> = F·d<sub>2</sub> → G = {=F*d2} / {d1} = {G:1} N", "G·d<sub>1</sub> = F·d<sub>2</sub> → G = {=F*d2} / {d1} = {G:1} N") },
          { answer: "N", unit: "N", decimals: 1,
            text: T("Tekerleğin yere uyguladığı kuvvet kaç N'dir?", "With what force does the wheel press on the ground, in N?", "Mit welcher Kraft drückt das Rad auf den Boden in N?"),
            partial: [{ points: 1, text: T("Düşey kuvvetleri dengeler: N + F = G.", "Balances the vertical forces: N + F = G.", "Bilanziert die senkrechten Kräfte: N + F = G.") }],
            solution: T("N = G − F = {G:1} − {F} = {N:1} N (etki–tepki ile aynı büyüklükte)", "N = G − F = {G:1} − {F} = {N:1} N (equal by action–reaction)", "N = G − F = {G:1} − {F} = {N:1} N (nach actio–reactio gleich groß)") },
          { change: { before: "G", after: "if(q == 0, F * d2 / (d1 - 0.1), if(q == 1, F * (d2 + 0.2) / d1, F * d2 / (d1 + 0.1)))" },
            text: T("Dinamometre aynı {F} N'u göstermeye devam ederken {if:q == 0|yük tekerleğe daha yakın yerleştirilirse|{if:q == 1|dinamometre kolların daha uzağına bağlanırsa|yük kollara daha yakın yerleştirilirse}} kaldırılabilen ağırlık nasıl değişir?", "If the balance keeps reading {F} N, how does the weight that can be lifted change {if:q == 0|if the load is placed closer to the wheel|{if:q == 1|if the balance is attached farther along the handles|if the load is placed closer to the handles}}?", "Zeigt der Kraftmesser weiter {F} N an, wie ändert sich die hebbare Gewichtskraft, {if:q == 0|wenn die Last näher am Rad liegt|{if:q == 1|wenn der Kraftmesser weiter hinten an den Griffen greift|wenn die Last näher an den Griffen liegt}}?"),
            solution: T("G = F·d<sub>2</sub> / d<sub>1</sub>: {if:q == 0|d<sub>1</sub> küçülür → G artar.|{if:q == 1|d<sub>2</sub> büyür → G artar.|d<sub>1</sub> büyür → G azalır.}}", "G = F·d<sub>2</sub> / d<sub>1</sub>: {if:q == 0|d<sub>1</sub> gets smaller → G increases.|{if:q == 1|d<sub>2</sub> gets larger → G increases.|d<sub>1</sub> gets larger → G decreases.}}", "G = F·d<sub>2</sub> / d<sub>1</sub>: {if:q == 0|d<sub>1</sub> wird kleiner → G nimmt zu.|{if:q == 1|d<sub>2</sub> wird größer → G nimmt zu.|d<sub>1</sub> wird größer → G nimmt ab.}}") },
          { text: T("Bir öğrenci “Dinamometre yalnız {F} N gösterdiğine göre araba yerden kalkarken iş de azalmıştır.” diyor. Sonuçlarınızı kullanarak bu görüşü değerlendiriniz.", "A student says: “The balance reads only {F} N, so less work is done while the barrow is lifted.” Evaluate this claim using your results.", "Ein Schüler sagt: „Der Kraftmesser zeigt nur {F} N an, also wird beim Anheben weniger Arbeit verrichtet.“ Beurteile diese Aussage mit deinen Ergebnissen."),
            model: T("Katılmam. Kuvvetten kazanç vardır ({G:1} N yerine {F} N), ama kollar yükten daha uzun yol alır: kolların ucu {d2} m, yük {d1} m koldan hareket eder; kuvvet ile yolun çarpımı aynı kalır. Kaldıraç kuvveti küçültür, işi küçültmez.", "I disagree. Force is saved ({F} N instead of {G:1} N), but the handles move farther than the load: {d2} m of arm versus {d1} m; force times distance stays the same. A lever reduces the force, not the work.", "Ich stimme nicht zu. Man spart Kraft ({F} N statt {G:1} N), aber die Griffe legen einen längeren Weg zurück als die Last ({d2} m Hebelarm gegenüber {d1} m); Kraft mal Weg bleibt gleich. Ein Hebel verkleinert die Kraft, nicht die Arbeit."),
            rubric: [{ points: 1, text: T("Kuvvetin {F} N'a düştüğünü, ağırlığın {G:1} N olduğunu belirtir.", "States that the force drops to {F} N while the weight is {G:1} N.", "Gibt an, dass die Kraft auf {F} N sinkt, die Gewichtskraft aber {G:1} N beträgt.") }, { points: 2, text: T("Yolun aynı oranda uzadığını ve işin değişmediğini açıklar.", "Explains that the distance grows in the same ratio, so the work is unchanged.", "Erklärt, dass der Weg im gleichen Verhältnis wächst und die Arbeit gleich bleibt.") }] },
        ],
      },
      { // 3: fındıkkıran — ikinci tür kaldıraç
        vars: { F: { values: [20, 30, 40, 50] }, d1: { values: [2, 3, 4, 5] }, d2: { values: [10, 12, 15, 16, 20] }, Fk: "F * d2 / d1", R: "Fk - F", q: { values: [0, 1, 2] } },
        where: [exact("Fk", 1), "Fk <= 400"],
        text: T(
          "Bir fındıkkıran, bir ucundan mafsallı iki koldan oluşur. Fındık, mafsaldan {d1} cm uzakta iki kolun arasına konmuştur; kişi kolların serbest bölgesine mafsaldan {d2} cm uzakta, kollara dik, {F} N'luk kuvvetle bastırmaktadır ve fındık tam kırılmak üzeredir. Kolların ağırlığı önemsizdir. Aşağıdaki soruları cevaplayınız.",
          "A nutcracker consists of two arms hinged at one end. A nut sits between the arms {d1} cm from the hinge; a person squeezes the arms perpendicular to them with a force of {F} N at {d2} cm from the hinge and the nut is just about to crack. The weight of the arms is negligible. Answer the following questions.",
          "Ein Nussknacker besteht aus zwei an einem Ende gelenkig verbundenen Armen. Die Nuss liegt {d1} cm vom Gelenk entfernt zwischen den Armen; eine Person drückt {d2} cm vom Gelenk entfernt senkrecht zu den Armen mit {F} N, und die Nuss bricht gleich. Das Gewicht der Arme ist vernachlässigbar. Beantworte die folgenden Fragen.",
        ),
        parts: [
          { answer: "F * d2", unit: "N·cm", decimals: 0,
            text: T("Elin kuvvetinin mafsala göre torkunun büyüklüğü kaç N·cm'dir?", "What is the magnitude of the torque of the hand force about the hinge, in N·cm?", "Wie groß ist das Drehmoment der Handkraft bezüglich des Gelenks in N·cm?"),
            solution: T("τ = F·d<sub>2</sub> = {F} · {d2} = {=F*d2} N·cm", "τ = F·d<sub>2</sub> = {F} · {d2} = {=F*d2} N·cm", "τ = F·d<sub>2</sub> = {F} · {d2} = {=F*d2} N·cm") },
          { answer: "Fk", unit: "N", decimals: 1,
            text: T("Fındığa uygulanan sıkıştırma kuvveti kaç N'dir?", "What compressing force acts on the nut, in N?", "Welche Druckkraft wirkt auf die Nuss in N?"),
            partial: [{ points: 1, text: T("Mafsala göre tork dengesini yazar: F<sub>k</sub>·d<sub>1</sub> = F·d<sub>2</sub>.", "Writes the torque balance about the hinge: F<sub>k</sub>·d<sub>1</sub> = F·d<sub>2</sub>.", "Schreibt das Drehmomentgleichgewicht um das Gelenk: F<sub>k</sub>·d<sub>1</sub> = F·d<sub>2</sub>.") }],
            solution: T("F<sub>k</sub>·d<sub>1</sub> = F·d<sub>2</sub> → F<sub>k</sub> = {=F*d2} / {d1} = {Fk:1} N", "F<sub>k</sub>·d<sub>1</sub> = F·d<sub>2</sub> → F<sub>k</sub> = {=F*d2} / {d1} = {Fk:1} N", "F<sub>k</sub>·d<sub>1</sub> = F·d<sub>2</sub> → F<sub>k</sub> = {=F*d2} / {d1} = {Fk:1} N") },
          { answer: "R", unit: "N", decimals: 1,
            text: T("Mafsalın kola uyguladığı kuvvetin büyüklüğü kaç N'dir?", "What is the magnitude of the force the hinge exerts on the arm, in N?", "Wie groß ist die Kraft des Gelenks auf den Arm in N?"),
            partial: [{ points: 1, text: T("Kola etkiyen düşey kuvvetleri dengeler: R + F = F<sub>k</sub>.", "Balances the forces on the arm: R + F = F<sub>k</sub>.", "Bilanziert die Kräfte auf den Arm: R + F = F<sub>k</sub>.") }],
            solution: T("Fındık kola F<sub>k</sub> kadar iter, el F kadar bastırır: R = F<sub>k</sub> − F = {Fk:1} − {F} = {R:1} N", "The nut pushes the arm with F<sub>k</sub>, the hand presses with F: R = F<sub>k</sub> − F = {Fk:1} − {F} = {R:1} N", "Die Nuss drückt mit F<sub>k</sub> auf den Arm, die Hand mit F: R = F<sub>k</sub> − F = {Fk:1} − {F} = {R:1} N") },
          { change: { before: "Fk", after: "if(q == 0, F * (d2 + 2) / d1, if(q == 1, F * d2 / (d1 - 1), F * d2 / (d1 + 1)))" },
            text: T("Aynı {F} N'luk kuvvetle bastırılırken {if:q == 0|el mafsaldan daha uzak bir noktaya kaydırılırsa|{if:q == 1|fındık mafsala daha yakın yerleştirilirse|fındık mafsaldan daha uzağa yerleştirilirse}} fındığa uygulanan kuvvet nasıl değişir?", "With the same {F} N squeeze, how does the force on the nut change {if:q == 0|if the hand moves farther from the hinge|{if:q == 1|if the nut is placed closer to the hinge|if the nut is placed farther from the hinge}}?", "Wie ändert sich bei gleichem Druck von {F} N die Kraft auf die Nuss, {if:q == 0|wenn die Hand weiter vom Gelenk weg greift|{if:q == 1|wenn die Nuss näher am Gelenk liegt|wenn die Nuss weiter vom Gelenk entfernt liegt}}?"),
            solution: T("F<sub>k</sub> = F·d<sub>2</sub> / d<sub>1</sub>: {if:q == 0|d<sub>2</sub> büyür → F<sub>k</sub> artar.|{if:q == 1|d<sub>1</sub> küçülür → F<sub>k</sub> artar.|d<sub>1</sub> büyür → F<sub>k</sub> azalır.}}", "F<sub>k</sub> = F·d<sub>2</sub> / d<sub>1</sub>: {if:q == 0|d<sub>2</sub> gets larger → F<sub>k</sub> increases.|{if:q == 1|d<sub>1</sub> gets smaller → F<sub>k</sub> increases.|d<sub>1</sub> gets larger → F<sub>k</sub> decreases.}}", "F<sub>k</sub> = F·d<sub>2</sub> / d<sub>1</sub>: {if:q == 0|d<sub>2</sub> wird größer → F<sub>k</sub> nimmt zu.|{if:q == 1|d<sub>1</sub> wird kleiner → F<sub>k</sub> nimmt zu.|d<sub>1</sub> wird größer → F<sub>k</sub> nimmt ab.}}") },
          { text: T("Bir arkadaşınız “Fındıkkıran kuvveti {Fk:1} N'a çıkardığına göre enerji de kazandırır.” diyor. Bulduğunuz sonuçlarla bu görüşü değerlendiriniz.", "A classmate says: “The nutcracker raises the force to {Fk:1} N, so it also gains energy.” Evaluate this claim using your results.", "Ein Mitschüler sagt: „Der Nussknacker erhöht die Kraft auf {Fk:1} N, also gewinnt man auch Energie.“ Beurteile diese Aussage mit deinen Ergebnissen."),
            model: T("Katılmam. Kuvvet {F} N'dan {Fk:1} N'a büyür, fakat elin aldığı yol, fındığın sıkışma miktarının {d2} / {d1} katıdır; kuvvet × yol aynı kalır. Kaldıraç kuvveti çoğaltır, enerji kazandırmaz.", "I disagree. The force grows from {F} N to {Fk:1} N, but the hand moves {d2} / {d1} times as far as the nut is squeezed; force times distance stays the same. A lever multiplies force, it does not create energy.", "Ich stimme nicht zu. Die Kraft wächst von {F} N auf {Fk:1} N, aber die Hand legt {d2} / {d1} mal so viel Weg zurück, wie die Nuss zusammengedrückt wird; Kraft mal Weg bleibt gleich. Ein Hebel vervielfacht die Kraft, schafft aber keine Energie."),
            rubric: [{ points: 1, text: T("Kuvvetin {F} N'dan {Fk:1} N'a çıktığını belirtir.", "States that the force rises from {F} N to {Fk:1} N.", "Gibt an, dass die Kraft von {F} N auf {Fk:1} N steigt.") }, { points: 2, text: T("Yolun aynı oranda arttığını ve enerjinin değişmediğini açıklar.", "Explains that the distance grows in the same ratio and the energy is unchanged.", "Erklärt, dass der Weg im gleichen Verhältnis wächst und die Energie gleich bleibt.") }] },
        ],
      },
      { // 4: yükü iki işçi çubukla taşıyor
        vars: { G: { values: [400, 600, 800, 1000, 1200] }, a: { values: [0.4, 0.5, 0.6, 0.8] }, b: { values: [1.0, 1.2, 1.5, 2.0] }, F1: "G * b / (a + b)", F2: "G - F1", q: { values: [0, 1, 2] } },
        where: [exact("F1", 1), "a != b"],
        text: T(
          "İki işçi, {G} N ağırlığındaki bir yükü, ağırlığı önemsiz düz bir çubuğa asıp çubuğun iki ucundan tutarak yatay biçimde taşıyor. Yük, öndeki işçinin elinden {a} m, arkadaki işçinin elinden {b} m uzağa asılmıştır. İşçiler çubuğa düşey yukarı doğru kuvvet uygulamaktadır ve sistem dengededir. Aşağıdaki soruları cevaplayınız.",
          "Two workers carry a load of weight {G} N hung from a horizontal pole of negligible weight, each holding one end. The load hangs {a} m from the front worker's hand and {b} m from the rear worker's hand. The workers push vertically upward on the pole and the system is in equilibrium. Answer the following questions.",
          "Zwei Arbeiter tragen eine Last von {G} N, die an einer waagerechten Stange vernachlässigbarer Masse hängt; jeder hält ein Ende. Die Last hängt {a} m von der Hand des vorderen und {b} m von der Hand des hinteren Arbeiters entfernt. Die Arbeiter drücken senkrecht nach oben und das System ist im Gleichgewicht. Beantworte die folgenden Fragen.",
        ),
        parts: [
          { answer: "G * b", unit: "N·m", decimals: 0,
            text: T("Yükün ağırlığının arkadaki işçinin eline göre torkunun büyüklüğü kaç N·m'dir?", "What is the magnitude of the torque of the load's weight about the rear worker's hand, in N·m?", "Wie groß ist das Drehmoment der Gewichtskraft der Last bezüglich der Hand des hinteren Arbeiters in N·m?"),
            solution: T("τ = G·b = {G} · {b} = {=G*b} N·m", "τ = G·b = {G} · {b} = {=G*b} N·m", "τ = G·b = {G} · {b} = {=G*b} N·m") },
          { answer: "F1", unit: "N", decimals: 1,
            text: T("Öndeki işçinin çubuğa uyguladığı kuvvet kaç N'dir?", "What force does the front worker apply to the pole, in N?", "Welche Kraft übt der vordere Arbeiter auf die Stange aus in N?"),
            partial: [{ points: 1, text: T("Arkadaki işçinin eline göre tork dengesini yazar: F<sub>1</sub>·({a} + {b}) = G·{b}.", "Writes the torque balance about the rear hand: F<sub>1</sub>·({a} + {b}) = G·{b}.", "Schreibt das Drehmomentgleichgewicht um die hintere Hand: F<sub>1</sub>·({a} + {b}) = G·{b}.") }],
            solution: T("F<sub>1</sub>·({a} + {b}) = G·{b} → F<sub>1</sub> = {=G*b} / {=a+b} = {F1:1} N", "F<sub>1</sub>·({a} + {b}) = G·{b} → F<sub>1</sub> = {=G*b} / {=a+b} = {F1:1} N", "F<sub>1</sub>·({a} + {b}) = G·{b} → F<sub>1</sub> = {=G*b} / {=a+b} = {F1:1} N") },
          { answer: "F2", unit: "N", decimals: 1,
            text: T("Arkadaki işçinin çubuğa uyguladığı kuvvet kaç N'dir?", "What force does the rear worker apply to the pole, in N?", "Welche Kraft übt der hintere Arbeiter auf die Stange aus in N?"),
            partial: [{ points: 1, text: T("Düşey kuvvetlerin dengesini yazar: F<sub>1</sub> + F<sub>2</sub> = G.", "Writes the balance of vertical forces: F<sub>1</sub> + F<sub>2</sub> = G.", "Schreibt das Gleichgewicht der senkrechten Kräfte: F<sub>1</sub> + F<sub>2</sub> = G.") }],
            solution: T("F<sub>2</sub> = G − F<sub>1</sub> = {G} − {F1:1} = {F2:1} N", "F<sub>2</sub> = G − F<sub>1</sub> = {G} − {F1:1} = {F2:1} N", "F<sub>2</sub> = G − F<sub>1</sub> = {G} − {F1:1} = {F2:1} N") },
          { change: { before: "F1", after: "if(q == 0, G * (b + 0.1) / (a + b), if(q == 1, G * (b - 0.1) / (a + b), 1.2 * G * b / (a + b)))" },
            text: T("İşçiler aralarındaki mesafeyi korurken {if:q == 0|yük öndeki işçiye biraz yaklaştırılırsa|{if:q == 1|yük arkadaki işçiye biraz yaklaştırılırsa|yük yerinde kalıp ağırlığı %20 artırılırsa}} öndeki işçinin uyguladığı kuvvet nasıl değişir?", "With the workers keeping the same distance apart, how does the front worker's force change {if:q == 0|if the load is moved slightly toward the front worker|{if:q == 1|if the load is moved slightly toward the rear worker|if the load stays put but its weight is increased by 20 %}}?", "Wie ändert sich die Kraft des vorderen Arbeiters bei gleichem Abstand der Arbeiter, {if:q == 0|wenn die Last etwas zum vorderen Arbeiter verschoben wird|{if:q == 1|wenn die Last etwas zum hinteren Arbeiter verschoben wird|wenn die Last an ihrer Stelle bleibt, ihr Gewicht aber um 20 % wächst}}?"),
            solution: T("F<sub>1</sub> = G·b / (a + b): {if:q == 0|yük öne yaklaşınca b büyür → F<sub>1</sub> artar.|{if:q == 1|yük arkaya yaklaşınca b küçülür → F<sub>1</sub> azalır.|G %20 artınca F<sub>1</sub> de aynı oranda artar.}}", "F<sub>1</sub> = G·b / (a + b): {if:q == 0|moving the load forward makes b larger → F<sub>1</sub> increases.|{if:q == 1|moving the load backward makes b smaller → F<sub>1</sub> decreases.|a 20 % larger G makes F<sub>1</sub> 20 % larger.}}", "F<sub>1</sub> = G·b / (a + b): {if:q == 0|rückt die Last nach vorn, wird b größer → F<sub>1</sub> nimmt zu.|{if:q == 1|rückt die Last nach hinten, wird b kleiner → F<sub>1</sub> nimmt ab.|wächst G um 20 %, wächst F<sub>1</sub> im selben Verhältnis.}}") },
          { text: T("Yükün asıldığı noktanın iki işçiye eşit uzaklıkta olması durumunda işçilerin yükü nasıl paylaştığını gerekçesiyle yazınız. Bu düzenekte {G} N'luk yükte her işçinin uyguladığı kuvvet kaç N olur?", "Describe, with reasons, how the workers share the load if the load hangs exactly midway between them. How large is each worker's force for the {G} N load in that arrangement?", "Beschreibe mit Begründung, wie sich die Arbeiter die Last teilen, wenn sie genau in der Mitte zwischen ihnen hängt. Wie groß ist in dieser Anordnung bei der Last von {G} N die Kraft jedes Arbeiters?"),
            model: T("Yük tam ortadaysa her iki işçinin eline göre tork kolları eşittir; dolayısıyla kuvvetler eşit olur ve ağırlık yarı yarıya paylaşılır. Her işçi G/2 = {=G/2} N kuvvet uygular. Yük bir işçiye yaklaştıkça o işçi daha büyük kuvvet taşır; bu örnekte öndeki işçi {F1:1} N, arkadaki {F2:1} N uygulamıştır.", "With the load exactly in the middle the lever arms about both hands are equal, so the forces are equal and the weight is shared half and half: each applies G/2 = {=G/2} N. The closer the load is to one worker, the larger that worker's force; in this example the front worker applies {F1:1} N and the rear worker {F2:1} N.", "Hängt die Last genau in der Mitte, sind die Hebelarme um beide Hände gleich; die Kräfte sind gleich groß und die Gewichtskraft teilt sich je zur Hälfte: jeder wirkt mit G/2 = {=G/2} N. Je näher die Last an einem Arbeiter hängt, desto größer ist dessen Kraft; im Beispiel trägt der vordere {F1:1} N und der hintere {F2:1} N."),
            rubric: [{ points: 1, text: T("Eşit tork kollarından kuvvetlerin eşit olduğunu belirtir.", "States that equal lever arms give equal forces.", "Gibt an, dass gleiche Hebelarme gleiche Kräfte ergeben.") }, { points: 2, text: T("Her işçinin G/2 = {=G/2} N uyguladığını hesaplar.", "Calculates that each worker applies G/2 = {=G/2} N.", "Berechnet, dass jeder Arbeiter G/2 = {=G/2} N aufbringt.") }] },
        ],
      },
      { // 5: ters soru — bilinmeyen uzaklık
        vars: { G: { values: [400, 500, 600, 750, 800, 900, 1000, 1200] }, d1: { values: [0.3, 0.4, 0.5, 0.6] }, d2: { values: [1.2, 1.4, 1.5, 1.6] }, F: "G * d1 / d2", N: "G - F", q: { values: [0, 1, 2] } },
        where: [exact("F", 1)],
        text: T(
          "Bir çiftçi, {G} N ağırlığındaki patates yüklü el arabasını kollarından {F} N'luk düşey kuvvetle kaldırıp hareketsiz tutuyor; kollar tekerlek milinden yatayda {d2} m uzaktadır. Yükün ağırlık çizgisinin milden yatay uzaklığı ölçülmemiştir. Aşağıdaki soruları cevaplayınız.",
          "A farmer lifts a wheelbarrow of potatoes weighing {G} N by a vertical force of {F} N on the handles and holds it still; the handles are {d2} m horizontally from the wheel axle. The horizontal distance of the weight's line of action from the axle has not been measured. Answer the following questions.",
          "Ein Landwirt hält eine Schubkarre voller Kartoffeln mit einer Gewichtskraft von {G} N durch eine senkrechte Kraft von {F} N an den Griffen angehoben in Ruhe; die Griffe sind waagerecht {d2} m von der Radachse entfernt. Der waagerechte Abstand der Wirkungslinie der Gewichtskraft von der Achse wurde nicht gemessen. Beantworte die folgenden Fragen.",
        ),
        parts: [
          { answer: "F * d2", unit: "N·m", decimals: 0,
            text: T("İşçinin kuvvetinin tekerlek miline göre torkunun büyüklüğü kaç N·m'dir?", "What is the magnitude of the torque of the farmer's force about the wheel axle, in N·m?", "Wie groß ist das Drehmoment der Kraft des Landwirts bezüglich der Radachse in N·m?"),
            solution: T("τ = F·d<sub>2</sub> = {F:1} · {d2} = {=F*d2:1} N·m", "τ = F·d<sub>2</sub> = {F:1} · {d2} = {=F*d2:1} N·m", "τ = F·d<sub>2</sub> = {F:1} · {d2} = {=F*d2:1} N·m") },
          { answer: "d1", unit: "m", decimals: 2,
            text: T("Yükün ağırlık çizgisi tekerlek milinden yatayda kaç m uzaktadır?", "How far horizontally from the wheel axle is the line of action of the weight, in m?", "Wie weit ist die Wirkungslinie der Gewichtskraft waagerecht von der Radachse entfernt, in m?"),
            partial: [{ points: 1, text: T("Tork dengesini yazar: G·d<sub>1</sub> = F·d<sub>2</sub>.", "Writes the torque balance: G·d<sub>1</sub> = F·d<sub>2</sub>.", "Schreibt das Drehmomentgleichgewicht: G·d<sub>1</sub> = F·d<sub>2</sub>.") }],
            solution: T("G·d<sub>1</sub> = F·d<sub>2</sub> → d<sub>1</sub> = {=F*d2:1} / {G} = {d1:2} m", "G·d<sub>1</sub> = F·d<sub>2</sub> → d<sub>1</sub> = {=F*d2:1} / {G} = {d1:2} m", "G·d<sub>1</sub> = F·d<sub>2</sub> → d<sub>1</sub> = {=F*d2:1} / {G} = {d1:2} m") },
          { answer: "N", unit: "N", decimals: 1,
            text: T("Tekerleğin yere uyguladığı kuvvet kaç N'dir?", "With what force does the wheel press on the ground, in N?", "Mit welcher Kraft drückt das Rad auf den Boden in N?"),
            partial: [{ points: 1, text: T("Düşey kuvvetleri dengeler: N + F = G.", "Balances the vertical forces: N + F = G.", "Bilanziert die senkrechten Kräfte: N + F = G.") }],
            solution: T("N = G − F = {G} − {F:1} = {N:1} N", "N = G − F = {G} − {F:1} = {N:1} N", "N = G − F = {G} − {F:1} = {N:1} N") },
          { change: { before: "F", after: "if(q == 0, G * (d1 - 0.1) / d2, if(q == 1, G * (d1 + 0.1) / d2, G * d1 / (d2 + 0.2)))" },
            text: T("Çiftçi {if:q == 0|patatesleri tekerleğe daha yakın yığarsa|{if:q == 1|patatesleri kollara daha yakın yığarsa|kolları daha uzun bir arabaya geçerse (yük yeri aynı)}} gereken kuvvet nasıl değişir?", "How does the force needed change if the farmer {if:q == 0|piles the potatoes closer to the wheel|{if:q == 1|piles the potatoes closer to the handles|switches to a barrow with longer handles (load in the same place)}}?", "Wie ändert sich die nötige Kraft, wenn der Landwirt {if:q == 0|die Kartoffeln näher am Rad stapelt|{if:q == 1|die Kartoffeln näher an den Griffen stapelt|zu einer Schubkarre mit längeren Griffen wechselt (Last an derselben Stelle)}}?"),
            solution: T("F = G·d<sub>1</sub> / d<sub>2</sub>: {if:q == 0|d<sub>1</sub> küçülür → F azalır.|{if:q == 1|d<sub>1</sub> büyür → F artar.|d<sub>2</sub> büyür → F azalır.}}", "F = G·d<sub>1</sub> / d<sub>2</sub>: {if:q == 0|d<sub>1</sub> gets smaller → F decreases.|{if:q == 1|d<sub>1</sub> gets larger → F increases.|d<sub>2</sub> gets larger → F decreases.}}", "F = G·d<sub>1</sub> / d<sub>2</sub>: {if:q == 0|d<sub>1</sub> wird kleiner → F nimmt ab.|{if:q == 1|d<sub>1</sub> wird größer → F nimmt zu.|d<sub>2</sub> wird größer → F nimmt ab.}}") },
          { text: T("Çiftçi, yükün ağırlık çizgisini mile {d1} m yerine iki kat yakın ({=d1/2:2} m) yaparsa kolların ucunda gereken kuvvet kaç N olur? Hesabınızı kısaca gerekçelendiriniz.", "If the farmer moves the line of action of the load twice as close to the axle ({=d1/2:2} m instead of {d1} m), what force is then needed at the handles, in N? Justify your calculation briefly.", "Verlegt der Landwirt die Wirkungslinie der Last auf den halben Abstand zur Achse ({=d1/2:2} m statt {d1} m), welche Kraft in N ist dann an den Griffen nötig? Begründe die Rechnung kurz."),
            model: T("Tork dengesi F·d<sub>2</sub> = G·d<sub>1</sub> olduğundan d<sub>1</sub> yarıya inince gereken kuvvet de yarıya iner: F′ = G·{=d1/2:2} / {d2} = {=F/2:2} N. Ağırlık değişmediği için tekerleğin taşıdığı kuvvet {=G-F/2:2} N'a çıkar.", "Since F·d<sub>2</sub> = G·d<sub>1</sub>, halving d<sub>1</sub> halves the force: F′ = G·{=d1/2:2} / {d2} = {=F/2:2} N. The weight is unchanged, so the wheel now carries {=G-F/2:2} N.", "Da F·d<sub>2</sub> = G·d<sub>1</sub> gilt, halbiert sich mit d<sub>1</sub> auch die Kraft: F′ = G·{=d1/2:2} / {d2} = {=F/2:2} N. Die Gewichtskraft bleibt gleich, daher trägt das Rad nun {=G-F/2:2} N."),
            rubric: [{ points: 1, text: T("Tork dengesini F·d<sub>2</sub> = G·d<sub>1</sub> olarak yazar.", "Writes the torque balance F·d<sub>2</sub> = G·d<sub>1</sub>.", "Schreibt das Drehmomentgleichgewicht F·d<sub>2</sub> = G·d<sub>1</sub>.") }, { points: 2, text: T("Kuvvetin yarıya indiğini ({=F/2:2} N) bulur.", "Finds that the force halves ({=F/2:2} N).", "Findet, dass sich die Kraft halbiert ({=F/2:2} N).") }] },
        ],
      },
    ],
  });

  QB.solve({
    "fiz12-tork-menteseli-cubuk-egik-ip": {
      tr: [
        "Menteşeye göre tork alınır: menteşedeki kuvvetin torku sıfırdır. Çubuğun ağırlığı orta noktasından ({=L/2} m), yük {x} m'den, ip ise {L} m'den etki eder.",
        "İpin çubuğa dik bileşeni T·sin{th}° = {sn}·T'dir. Denge: {sn}·T · {L} = {P} · {=L/2} + {G} · {x} = {=P*L/2+G*x} N·m.",
        "T = {=P*L/2+G*x} / ({sn} · {L}) = {Tn:1} N. (Sık hatalar: sin açıyı unutmak; çubuğun ağırlığını uca koymak ya da unutmak.)",
      ],
      en: [
        "Take torques about the hinge: the hinge force has no torque there. The rod's weight acts at its midpoint ({=L/2} m), the load at {x} m and the rope at {L} m.",
        "The component of the tension perpendicular to the rod is T·sin{th}° = {sn}·T. Balance: {sn}·T · {L} = {P} · {=L/2} + {G} · {x} = {=P*L/2+G*x} N·m.",
        "T = {=P*L/2+G*x} / ({sn} · {L}) = {Tn:1} N. (Common mistakes: forgetting the sine; putting the rod's weight at its end or forgetting it.)",
      ],
      de: [
        "Drehmomente um das Scharnier: Die Scharnierkraft hat dort kein Drehmoment. Die Gewichtskraft des Stabs greift in der Mitte an ({=L/2} m), die Last bei {x} m, das Seil bei {L} m.",
        "Die zum Stab senkrechte Komponente der Seilkraft ist T·sin{th}° = {sn}·T. Gleichgewicht: {sn}·T · {L} = {P} · {=L/2} + {G} · {x} = {=P*L/2+G*x} N·m.",
        "T = {=P*L/2+G*x} / ({sn} · {L}) = {Tn:1} N. (Häufige Fehler: den Sinus vergessen; die Gewichtskraft des Stabs ans Ende setzen oder vergessen.)",
      ],
    },
    "fiz12-tork-delikli-levha-kutle-merkezi": {
      tr: [
        "Delikli levha = tam kare levha − kesilen parça. Türdeş levhada kütle alanla orantılıdır: tam levha {=a*a} kare, kesilen parça {=b*b} kare.",
        "Sol kenardan uzaklıklar (kare cinsinden): tam levhanın merkezi {=a/2}, kesilen parçanın merkezi {xh}.",
        "x<sub>KM</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} kare → {=xc/c:3} · {c} ≈ {xc:1} cm. (Kesilen parça kütle merkezini kendinden uzağa kaydırır.)",
      ],
      en: [
        "Plate with a hole = full square plate − cut-out piece. For a uniform plate the mass is proportional to the area: full plate {=a*a} squares, cut-out piece {=b*b} squares.",
        "Distances from the left edge (in squares): centre of the full plate {=a/2}, centre of the cut-out piece {xh}.",
        "x<sub>CM</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} squares → {=xc/c:3} · {c} ≈ {xc:1} cm. (Removing a piece shifts the centre of mass away from it.)",
      ],
      de: [
        "Platte mit Loch = volle quadratische Platte − ausgeschnittenes Stück. Bei einer homogenen Platte ist die Masse proportional zur Fläche: volle Platte {=a*a} Kästchen, ausgeschnittenes Stück {=b*b} Kästchen.",
        "Abstände vom linken Rand (in Kästchen): Mitte der vollen Platte {=a/2}, Mitte des ausgeschnittenen Stücks {xh}.",
        "x<sub>S</sub> = ({=a*a} · {=a/2} − {=b*b} · {xh}) / ({=a*a} − {=b*b}) = {=xc/c:3} Kästchen → {=xc/c:3} · {c} ≈ {xc:1} cm. (Das Ausschneiden verschiebt den Schwerpunkt vom Loch weg.)",
      ],
    },
    "fiz12-tork-asili-cubuk-yargi": {
      tr: [
        "I. Çubuk dengede: yukarı yönlü ip kuvveti, aşağı yönlü tüm ağırlıkların toplamına eşittir: T = {P} + {G1} + {G2} = {=P+G1+G2} N → I {if:s1|doğru|yanlış} (çubuğun ağırlığı unutulmamalı).",
        "II. Sol uca göre tork: T·x = {P} · {=L/2} + {G2} · {L} → x = {=P*L/2+G2*L} / {=P+G1+G2} = {x} m → II {if:s2|doğru|yanlış}. (Çubuğun ağırlığı unutulursa {xw} m bulunur.)",
        "III. İp sistemin kütle merkezinin tam üstündedir: x = {x} m, çubuğun ortası {=L/2} m. Kütle merkezi ağır yükün ({if:G1 > G2|sol|sağ} uç) tarafına kayar; ortada değildir → III {if:s3|doğru|yanlış}.",
      ],
      en: [
        "I. The rod is in equilibrium: the upward string force equals the sum of all downward weights: T = {P} + {G1} + {G2} = {=P+G1+G2} N → I is {if:s1|true|false} (the rod's own weight must not be forgotten).",
        "II. Torques about the left end: T·x = {P} · {=L/2} + {G2} · {L} → x = {=P*L/2+G2*L} / {=P+G1+G2} = {x} m → II is {if:s2|true|false}. (Forgetting the rod's weight gives {xw} m.)",
        "III. The string is directly above the system's centre of mass: x = {x} m, the midpoint is at {=L/2} m. The centre of mass shifts towards the heavier load (the {if:G1 > G2|left|right} end); it is not at the midpoint → III is {if:s3|true|false}.",
      ],
      de: [
        "I. Der Stab ist im Gleichgewicht: Die Fadenkraft nach oben ist gleich der Summe aller Gewichtskräfte: T = {P} + {G1} + {G2} = {=P+G1+G2} N → I ist {if:s1|richtig|falsch} (die Gewichtskraft des Stabs nicht vergessen).",
        "II. Drehmomente um das linke Ende: T·x = {P} · {=L/2} + {G2} · {L} → x = {=P*L/2+G2*L} / {=P+G1+G2} = {x} m → II ist {if:s2|richtig|falsch}. (Ohne Stabgewicht erhält man {xw} m.)",
        "III. Der Faden liegt genau über dem Schwerpunkt des Systems: x = {x} m, die Stabmitte bei {=L/2} m. Der Schwerpunkt verschiebt sich zur schwereren Last (zum {if:G1 > G2|linken|rechten} Ende); er liegt nicht in der Mitte → III ist {if:s3|richtig|falsch}.",
      ],
    },
    "fiz12-tork-tahta-tasma-siralama": {
      tr: [
        "Tahta devrilmek üzereyken masa kenarı dönme noktasıdır. Tahtanın ağırlığı orta noktasında, kenardan (L/2 − d) içeride; yük ise kenardan d dışarıdadır. Tork dengesi: P·(L/2 − d) = G·d → d = P·L / (2·(P + G)).",
        "d<sub>K</sub> = {PK} · {LK} / (2 · {=PK+GK}) = {dK:3} m, d<sub>L</sub> = {PL} · {LL} / (2 · {=PL+GL}) = {dL:3} m, d<sub>M</sub> = {PM} · {LM} / (2 · {=PM+GM}) = {dM:3} m.",
        "Taşma hem boya hem de tahta ağırlığının yükle oranına bağlıdır. (Sık yanılgılar: yalnız tahtanın boyuna ya da yalnız ağırlığına bakmak.)",
      ],
      en: [
        "When a plank is about to tip, the table edge is the pivot. The plank's weight acts at its midpoint, (L/2 − d) inside the edge; the load is d outside the edge. Torque balance: P·(L/2 − d) = G·d → d = P·L / (2·(P + G)).",
        "d<sub>K</sub> = {PK} · {LK} / (2 · {=PK+GK}) = {dK:3} m, d<sub>L</sub> = {PL} · {LL} / (2 · {=PL+GL}) = {dL:3} m, d<sub>M</sub> = {PM} · {LM} / (2 · {=PM+GM}) = {dM:3} m.",
        "The overhang depends on the length and on the ratio of plank weight to load. (Common misconceptions: looking only at the length or only at the weight of the plank.)",
      ],
      de: [
        "Kurz vor dem Kippen ist die Tischkante der Drehpunkt. Die Gewichtskraft des Bretts greift in seiner Mitte an, (L/2 − d) innerhalb der Kante; die Last liegt d außerhalb. Drehmomentgleichgewicht: P·(L/2 − d) = G·d → d = P·L / (2·(P + G)).",
        "d<sub>K</sub> = {PK} · {LK} / (2 · {=PK+GK}) = {dK:3} m, d<sub>L</sub> = {PL} · {LL} / (2 · {=PL+GL}) = {dL:3} m, d<sub>M</sub> = {PM} · {LM} / (2 · {=PM+GM}) = {dM:3} m.",
        "Der Überhang hängt von der Länge und vom Verhältnis Brettgewicht zu Last ab. (Häufige Irrtümer: nur auf die Länge oder nur auf das Gewicht des Bretts schauen.)",
      ],
    },
  });
})();
