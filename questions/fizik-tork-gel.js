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
    scenarios: [
      {}, // 1: ipten asılı çubuk (ana şablon)
      { // 2: mobil
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir mobil çubuğunun sol ucuna {G1} N, sağ ucuna {G2} N ağırlığında süs cisimleri asılmıştır. Çubuk, tavana bağlı düşey bir ipten asılarak yatay konumda dengeye getiriliyor. Buna göre,",
          "Ornaments of weight {G1} N and {G2} N hang from the left and right ends of a uniform mobile rod of weight {P} N and length {L} m. The rod is hung from a vertical string tied to the ceiling and brought to equilibrium in a horizontal position. Therefore,",
          "An den Enden eines gleichförmigen Mobilestabs mit {P} N Gewichtskraft und {L} m Länge hängen links ein Schmuckstück mit {G1} N und rechts eines mit {G2} N Gewichtskraft. Der Stab wird an einem senkrechten, an der Decke befestigten Faden aufgehängt und waagerecht ins Gleichgewicht gebracht. Damit gilt:",
        ),
      },
      { // 3: kantar / terazi çubuğu
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir kantar çubuğunun sol ucuna {G1} N, sağ ucuna {G2} N ağırlığında kefeler ve yükler asılmıştır. Çubuk, tavana bağlı düşey bir ipten asılarak yatay konumda dengeye getiriliyor. Buna göre,",
          "Pans with loads of weight {G1} N and {G2} N hang from the left and right ends of a uniform balance beam of weight {P} N and length {L} m. The beam is hung from a vertical string tied to the ceiling and brought to equilibrium in a horizontal position. Therefore,",
          "An den Enden eines gleichförmigen Waagebalkens mit {P} N Gewichtskraft und {L} m Länge hängen links eine Schale samt Last mit {G1} N und rechts eine mit {G2} N Gewichtskraft. Der Balken wird an einem senkrechten, an der Decke befestigten Faden aufgehängt und waagerecht ins Gleichgewicht gebracht. Damit gilt:",
        ),
      },
      { // 4: balkon çiçeklikleri
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir balkon askı çubuğunun sol ucuna {G1} N, sağ ucuna {G2} N ağırlığında çiçeklikler asılmıştır. Çubuk, tavana bağlı düşey bir ipten asılarak yatay konumda dengeye getiriliyor. Buna göre,",
          "Flower baskets of weight {G1} N and {G2} N hang from the left and right ends of a uniform balcony hanging rod of weight {P} N and length {L} m. The rod is hung from a vertical rope tied to the ceiling and brought to equilibrium in a horizontal position. Therefore,",
          "An den Enden einer gleichförmigen Balkon-Hängestange mit {P} N Gewichtskraft und {L} m Länge hängen links ein Blumenkorb mit {G1} N und rechts einer mit {G2} N Gewichtskraft. Die Stange wird an einem senkrechten, an der Decke befestigten Seil aufgehängt und waagerecht ins Gleichgewicht gebracht. Damit gilt:",
        ),
      },
      { // 5: sergi/mağaza
        text: T(
          "Ağırlığı {P} N, boyu {L} m olan türdeş bir vitrin çubuğunun sol ucuna {G1} N, sağ ucuna {G2} N ağırlığında tabelalar asılmıştır. Çubuk, tavana bağlı düşey bir ipten asılarak yatay konumda dengeye getiriliyor. Buna göre,",
          "Signs of weight {G1} N and {G2} N hang from the left and right ends of a uniform shop-window rod of weight {P} N and length {L} m. The rod is hung from a vertical cord tied to the ceiling and brought to equilibrium in a horizontal position. Therefore,",
          "An den Enden einer gleichförmigen Schaufensterstange mit {P} N Gewichtskraft und {L} m Länge hängen links ein Schild mit {G1} N und rechts eines mit {G2} N Gewichtskraft. Die Stange wird an einer senkrechten, an der Decke befestigten Schnur aufgehängt und waagerecht ins Gleichgewicht gebracht. Damit gilt:",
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
    // Kurgular: aynı model (masadan taşan tahta, devrilme eşiği ile sıralama); farklı ortam.
    scenarios: [
      {}, // 1: masa kenarından taşan tahtalar (ana şablon)
      { // 2: iskele
        text: T(
          "Türdeş K, L ve M tahtaları bir iskele platformunun kenarından dışarı doğru kaydırılıyor; her tahtanın dışarı taşan ucunda bir işçi yükü durmaktadır. K tahtasının boyu {LK} m, ağırlığı {PK} N, ucundaki yük {GK} N; L tahtasının boyu {LL} m, ağırlığı {PL} N, yükü {GL} N; M tahtasının boyu {LM} m, ağırlığı {PM} N, yükü {GM} N'dir. Tahtaların devrilmeden platformdan taşabilecekleri en büyük uzunluklar d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
          "Uniform planks K, L and M are slid outward over the edge of a scaffold platform; a load stands on the overhanging end of each plank. Plank K has length {LK} m, weight {PK} N and end load {GK} N; plank L has length {LL} m, weight {PL} N and load {GL} N; plank M has length {LM} m, weight {PM} N and load {GM} N. How are the greatest lengths d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> by which the planks can overhang the platform without tipping related?",
          "Gleichförmige Bretter K, L und M werden über die Kante einer Gerüstplattform hinausgeschoben; auf dem überstehenden Ende jedes Brettes steht eine Last. Brett K hat die Länge {LK} m, die Gewichtskraft {PK} N und die Endlast {GK} N; Brett L die Länge {LL} m, {PL} N und die Last {GL} N; Brett M die Länge {LM} m, {PM} N und die Last {GM} N. Wie verhalten sich die größten Überstände d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub>, mit denen die Bretter über die Plattform hinausragen können, ohne zu kippen?",
        ),
      },
      { // 3: tezgâh
        text: T(
          "Türdeş K, L ve M tahtaları bir atölye tezgâhının kenarından dışarı doğru kaydırılıyor; her tahtanın tezgâhtan taşan ucunda bir yük durmaktadır. K tahtasının boyu {LK} m, ağırlığı {PK} N, ucundaki yük {GK} N; L tahtasının boyu {LL} m, ağırlığı {PL} N, yükü {GL} N; M tahtasının boyu {LM} m, ağırlığı {PM} N, yükü {GM} N'dir. Tahtaların devrilmeden tezgâhtan taşabilecekleri en büyük uzunluklar d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
          "Uniform planks K, L and M are slid outward over the edge of a workshop bench; a load stands on the overhanging end of each plank. Plank K has length {LK} m, weight {PK} N and end load {GK} N; plank L has length {LL} m, weight {PL} N and load {GL} N; plank M has length {LM} m, weight {PM} N and load {GM} N. How are the greatest lengths d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> by which the planks can overhang the bench without tipping related?",
          "Gleichförmige Bretter K, L und M werden über die Kante einer Werkbank hinausgeschoben; auf dem überstehenden Ende jedes Brettes steht eine Last. Brett K hat die Länge {LK} m, die Gewichtskraft {PK} N und die Endlast {GK} N; Brett L die Länge {LL} m, {PL} N und die Last {GL} N; Brett M die Länge {LM} m, {PM} N und die Last {GM} N. Wie verhalten sich die größten Überstände d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub>, mit denen die Bretter über die Werkbank hinausragen können, ohne zu kippen?",
        ),
      },
      { // 4: havuz kenarı
        text: T(
          "Türdeş K, L ve M tahtaları bir havuz kenarından suya doğru kaydırılıyor; her tahtanın havuzdan taşan ucunda bir yük durmaktadır. K tahtasının boyu {LK} m, ağırlığı {PK} N, ucundaki yük {GK} N; L tahtasının boyu {LL} m, ağırlığı {PL} N, yükü {GL} N; M tahtasının boyu {LM} m, ağırlığı {PM} N, yükü {GM} N'dir. Tahtaların devrilmeden havuz kenarından taşabilecekleri en büyük uzunluklar d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
          "Uniform planks K, L and M are slid outward over the edge of a pool towards the water; a load stands on the overhanging end of each plank. Plank K has length {LK} m, weight {PK} N and end load {GK} N; plank L has length {LL} m, weight {PL} N and load {GL} N; plank M has length {LM} m, weight {PM} N and load {GM} N. How are the greatest lengths d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> by which the planks can overhang the pool edge without tipping related?",
          "Gleichförmige Bretter K, L und M werden über den Beckenrand zum Wasser hin hinausgeschoben; auf dem überstehenden Ende jedes Brettes steht eine Last. Brett K hat die Länge {LK} m, die Gewichtskraft {PK} N und die Endlast {GK} N; Brett L die Länge {LL} m, {PL} N und die Last {GL} N; Brett M die Länge {LM} m, {PM} N und die Last {GM} N. Wie verhalten sich die größten Überstände d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub>, mit denen die Bretter über den Beckenrand hinausragen können, ohne zu kippen?",
        ),
      },
      { // 5: balkon/duvar çıkıntısı
        text: T(
          "Türdeş K, L ve M tahtaları bir inşaat duvarının üst kenarından dışarı doğru kaydırılıyor; her tahtanın duvardan taşan ucunda bir yük durmaktadır. K tahtasının boyu {LK} m, ağırlığı {PK} N, ucundaki yük {GK} N; L tahtasının boyu {LL} m, ağırlığı {PL} N, yükü {GL} N; M tahtasının boyu {LM} m, ağırlığı {PM} N, yükü {GM} N'dir. Tahtaların devrilmeden duvardan taşabilecekleri en büyük uzunluklar d<sub>K</sub>, d<sub>L</sub> ve d<sub>M</sub> arasındaki ilişki nedir?",
          "Uniform planks K, L and M are slid outward over the top edge of a building wall; a load stands on the overhanging end of each plank. Plank K has length {LK} m, weight {PK} N and end load {GK} N; plank L has length {LL} m, weight {PL} N and load {GL} N; plank M has length {LM} m, weight {PM} N and load {GM} N. How are the greatest lengths d<sub>K</sub>, d<sub>L</sub> and d<sub>M</sub> by which the planks can overhang the wall without tipping related?",
          "Gleichförmige Bretter K, L und M werden über die Oberkante einer Mauer hinausgeschoben; auf dem überstehenden Ende jedes Brettes steht eine Last. Brett K hat die Länge {LK} m, die Gewichtskraft {PK} N und die Endlast {GK} N; Brett L die Länge {LL} m, {PL} N und die Last {GL} N; Brett M die Länge {LM} m, {PM} N und die Last {GM} N. Wie verhalten sich die größten Überstände d<sub>K</sub>, d<sub>L</sub> und d<sub>M</sub>, mit denen die Bretter über die Mauer hinausragen können, ohne zu kippen?",
        ),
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
    // Kurgular: aynı model (tekerlek miline göre tork dengesi, kaldırma kuvveti F = G·d1/(d1+d2)); farklı el arabası ve iş. Sorular ortak.
    scenarios: [
      {}, // 1: yüklü el arabası (ana şablon)
      { // 2: bahçıvan
        text: T(
          "Bir bahçıvan, toprak yüklü bir el arabasının kollarından tutup düşey yukarı doğru kuvvet uygulayarak arabayı yerden hafifçe kaldırıyor ve hareketsiz tutuyor. Yük ve arabanın toplam ağırlığı {G} N'dir; bu ağırlığın etki çizgisi tekerlek milinden yatayda {d1} m, bahçıvanın tuttuğu kollar ise milden yatayda {d2} m uzaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
          "A gardener holds a wheelbarrow loaded with soil motionless and slightly raised off the ground by gripping its handles and pushing vertically upwards. The total weight of load and barrow is {G} N; the line of action of this weight is {d1} m horizontally from the wheel axle, and the handles the gardener grips are {d2} m horizontally from the axle. Answer the following questions.",
          "Ein Gärtner hält eine mit Erde beladene Schubkarre an den Griffen mit senkrecht nach oben gerichteter Kraft leicht vom Boden abgehoben in Ruhe. Die Gesamtgewichtskraft von Last und Karre beträgt {G} N; die Wirkungslinie dieser Gewichtskraft ist waagerecht {d1} m von der Radachse entfernt, die Griffe, an denen der Gärtner hält, sind waagerecht {d2} m von der Achse entfernt. Beantworte die folgenden Fragen.",
        ),
      },
      { // 3: inşaat işçisi
        text: T(
          "Bir inşaat işçisi, harç yüklü bir el arabasının kollarından tutup düşey yukarı doğru kuvvet uygulayarak arabayı yerden hafifçe kaldırıyor ve hareketsiz tutuyor. Yük ve arabanın toplam ağırlığı {G} N'dir; bu ağırlığın etki çizgisi tekerlek milinden yatayda {d1} m, işçinin tuttuğu kollar ise milden yatayda {d2} m uzaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
          "A construction worker holds a wheelbarrow loaded with mortar motionless and slightly raised off the ground by gripping its handles and pushing vertically upwards. The total weight of load and barrow is {G} N; the line of action of this weight is {d1} m horizontally from the wheel axle, and the handles the worker grips are {d2} m horizontally from the axle. Answer the following questions.",
          "Ein Bauarbeiter hält eine mit Mörtel beladene Schubkarre an den Griffen mit senkrecht nach oben gerichteter Kraft leicht vom Boden abgehoben in Ruhe. Die Gesamtgewichtskraft von Last und Karre beträgt {G} N; die Wirkungslinie dieser Gewichtskraft ist waagerecht {d1} m von der Radachse entfernt, die Griffe, an denen der Arbeiter hält, sind waagerecht {d2} m von der Achse entfernt. Beantworte die folgenden Fragen.",
        ),
      },
      { // 4: market çalışanı
        text: T(
          "Bir fidanlık çalışanı, saksı yüklü bir el arabasının kollarından tutup düşey yukarı doğru kuvvet uygulayarak arabayı yerden hafifçe kaldırıyor ve hareketsiz tutuyor. Yük ve arabanın toplam ağırlığı {G} N'dir; bu ağırlığın etki çizgisi tekerlek milinden yatayda {d1} m, çalışanın tuttuğu kollar ise milden yatayda {d2} m uzaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
          "A nursery worker holds a wheelbarrow loaded with flowerpots motionless and slightly raised off the ground by gripping its handles and pushing vertically upwards. The total weight of load and barrow is {G} N; the line of action of this weight is {d1} m horizontally from the wheel axle, and the handles the worker grips are {d2} m horizontally from the axle. Answer the following questions.",
          "Ein Gärtnereimitarbeiter hält eine mit Blumentöpfen beladene Schubkarre an den Griffen mit senkrecht nach oben gerichteter Kraft leicht vom Boden abgehoben in Ruhe. Die Gesamtgewichtskraft von Last und Karre beträgt {G} N; die Wirkungslinie dieser Gewichtskraft ist waagerecht {d1} m von der Radachse entfernt, die Griffe, an denen der Mitarbeiter hält, sind waagerecht {d2} m von der Achse entfernt. Beantworte die folgenden Fragen.",
        ),
      },
      { // 5: çiftçi
        text: T(
          "Bir çiftçi, patates yüklü bir el arabasının kollarından tutup düşey yukarı doğru kuvvet uygulayarak arabayı yerden hafifçe kaldırıyor ve hareketsiz tutuyor. Yük ve arabanın toplam ağırlığı {G} N'dir; bu ağırlığın etki çizgisi tekerlek milinden yatayda {d1} m, çiftçinin tuttuğu kollar ise milden yatayda {d2} m uzaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
          "A farmer holds a wheelbarrow loaded with potatoes motionless and slightly raised off the ground by gripping its handles and pushing vertically upwards. The total weight of load and barrow is {G} N; the line of action of this weight is {d1} m horizontally from the wheel axle, and the handles the farmer grips are {d2} m horizontally from the axle. Answer the following questions.",
          "Ein Landwirt hält eine mit Kartoffeln beladene Schubkarre an den Griffen mit senkrecht nach oben gerichteter Kraft leicht vom Boden abgehoben in Ruhe. Die Gesamtgewichtskraft von Last und Karre beträgt {G} N; die Wirkungslinie dieser Gewichtskraft ist waagerecht {d1} m von der Radachse entfernt, die Griffe, an denen der Landwirt hält, sind waagerecht {d2} m von der Achse entfernt. Beantworte die folgenden Fragen.",
        ),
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
