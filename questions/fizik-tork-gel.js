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
  });

  // ---------- 2) Kareli zeminde delikli levhanın kütle merkezi (şekilli, zor) ----------
  // Kare levha (a×a) – kare delik (b×b): x_KM = (A·x_A − B·x_B) / (A − B).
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
    lures: [["1 - s1", "1 - s2", "s3"], ["s1", "s2", "1 - s3"]],
    text: T(
      "Ağırlığı {P} N, boyu {L} m olan türdeş bir çubuğun sol ucuna {G1} N, sağ ucuna {G2} N ağırlığında yükler asılmıştır. Çubuk, tavana bağlı düşey bir ipten asılarak yatay konumda dengeye getiriliyor. Buna göre,",
      "Loads of weight {G1} N and {G2} N hang from the left and right ends of a uniform rod of weight {P} N and length {L} m. The rod is hung from a vertical string tied to the ceiling and balanced horizontally. Therefore,",
      "An einem homogenen Stab (Gewichtskraft {P} N, Länge {L} m) hängen am linken Ende {G1} N und am rechten Ende {G2} N. Der Stab hängt an einem senkrechten Faden an der Decke und ist waagerecht im Gleichgewicht. Damit gilt:",
    ),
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
