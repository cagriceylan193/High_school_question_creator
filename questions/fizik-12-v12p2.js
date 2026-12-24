// FİZİK · 12. sınıf vektör (kesişen kuvvetlerin dengesi, FİZ.12.1.2) orta ve zor hücreleri — v12p2 (#203):
// orta: eğik düzlemde yatay kuvvetle tutma, duvara dayalı küre, 60°/120° açılı iki kuvveti dengeleme, iki eğik düzlemde
// makaralı iki cisim, eğik düzlem + makaradaki asılı yük, ip uzunluklarından açı, yatay çekilen asılı yükte ip gerilmesi,
// dik iki ipten yük, kareli düzlemde dört kuvvet, eğik düzlemde duran cismin statik sürtünmesi;
// zor: kaymayı önleyen en küçük kuvvet, eğik iple çekmede kayma eşiği, iki düğümlü ip, V oluktaki silindir,
// sürtünmeli eğik düzlem + makara sınırı, duvara dayalı küre (geometri), uzunluklarla verilen dik ipler,
// iki ipin dayanımına göre en büyük yük, sapma uzaklığından yatay kuvvet.
// Orta/zor kalıplar ilgili kolay düzeneğin ailesini paylaşır (aynı teste aynı aileden ikinci kalıp girmez).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s² alınır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-v12p2.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));
  const RAD = Math.PI / 180;
  const AC = { a: { values: [1, 2] }, deg: "pick(a, 37, 53)", s: "pick(a, 0.6, 0.8)", c: "pick(a, 0.8, 0.6)" };
  const TG = "(sin {deg}° = {s}; cos {deg}° = {c})";
  const T37 = "(sin 37° = 0,6; cos 37° = 0,8)", T37en = "(sin 37° = 0.6; cos 37° = 0.8)";
  const SURT = ["Sürtünme önemsizdir.", "Friction is negligible.", "Reibung ist vernachlässigbar."];

  // Asılı yükün kendisi: tür, üst orta noktası (cx, y).
  const yuk = (f, tur, cx, y, et) => {
    switch (tur) {
      case "lamba": return f.line(cx, y, cx, y + 8) + f.poly([[cx - 6, y + 8], [cx + 6, y + 8], [cx + 18, y + 26], [cx - 18, y + 26]], "obj") + f.circle(cx, y + 30, 5, "acc");
      case "tabela": return f.line(cx - 14, y, cx - 14, y + 6) + f.line(cx + 14, y, cx + 14, y + 6) + f.rect(cx - 34, y + 6, 68, 24, "obj", 3) + (et ? f.text(cx, y + 18, Array.isArray(et) ? f.et(...et) : et, { cls: "b", size: 10 }) : "");
      case "saksi": return f.line(cx, y, cx - 14, y + 10) + f.line(cx, y, cx + 14, y + 10) + f.poly([[cx - 16, y + 10], [cx + 16, y + 10], [cx + 11, y + 32], [cx - 11, y + 32]], "obj") + f.path(`M${cx - 10},${y + 10} q 4,-14 10,-4 q 6,-12 10,4`, "thin");
      case "trafik": return f.rect(cx - 10, y, 20, 42, "obj", 3) + f.circle(cx, y + 9, 4.5) + f.circle(cx, y + 21, 4.5, "acc") + f.circle(cx, y + 33, 4.5);
      case "hoparlor": return f.rect(cx - 16, y, 32, 40, "obj", 3) + f.circle(cx, y + 12, 5) + f.circle(cx, y + 28, 8);
      case "avize": return f.line(cx, y, cx, y + 10) + f.path(`M${cx - 26},${y + 18} Q${cx},${y + 34} ${cx + 26},${y + 18}`, "ln") + f.line(cx, y + 10, cx - 26, y + 18) + f.line(cx, y + 10, cx + 26, y + 18) + f.circle(cx - 26, y + 22, 4, "acc") + f.circle(cx + 26, y + 22, 4, "acc") + f.circle(cx, y + 28, 4, "acc");
      case "yemlik": return f.line(cx, y, cx, y + 6) + f.poly([[cx, y + 6], [cx + 18, y + 16], [cx - 18, y + 16]], "obj") + f.rect(cx - 12, y + 16, 24, 18, "obj") + f.line(cx - 18, y + 36, cx + 18, y + 36);
      case "torba": return f.line(cx, y, cx, y + 6) + f.rect(cx - 12, y + 6, 24, 46, "obj", 9);
      case "spot": return f.line(cx, y, cx, y + 8) + f.poly([[cx - 10, y + 8], [cx + 10, y + 8], [cx + 14, y + 30], [cx - 14, y + 30]], "obj") + f.line(cx - 14, y + 30, cx + 14, y + 30, "acc");
      case "kafes": return f.line(cx, y, cx, y + 6) + f.path(`M${cx - 16},${y + 40} L${cx - 16},${y + 16} Q${cx},${y} ${cx + 16},${y + 16} L${cx + 16},${y + 40} Z`, "obj") + f.line(cx - 8, y + 12, cx - 8, y + 40, "thin") + f.line(cx, y + 9, cx, y + 40, "thin") + f.line(cx + 8, y + 12, cx + 8, y + 40, "thin");
      case "kova": return f.path(`M${cx - 12},${y + 8} Q${cx},${y - 6} ${cx + 12},${y + 8}`, "thin") + f.line(cx, y, cx, y + 1) + f.poly([[cx - 13, y + 8], [cx + 13, y + 8], [cx + 10, y + 32], [cx - 10, y + 32]], "obj");
      case "gulle": return f.line(cx, y, cx, y + 6) + f.circle(cx, y + 20, 14, "obj");
      case "kutu": return f.line(cx, y, cx - 12, y + 8) + f.line(cx, y, cx + 12, y + 8) + f.rect(cx - 16, y + 8, 32, 26, "obj", 2);
      default: return f.nesne(tur, cx - 20, y, 40, 30, et || "");
    }
  };

  // Eğik düzlem (tepe sağda) üzerinde cisim. o: {deg, ad, k, et, F (yatay itme yazısı), P (eğime paralel yukarı kuvvet yazısı), mu (sürtünme yazısı), ask}
  const egikF = (f, o) => {
    const s = f.svg(340, 190), L = o.deg <= 37 ? 190 : 112, x0 = o.deg <= 37 ? 92 : 150;
    const E = { x: x0, yb: 172, L, aci: o.deg, yon: 1, aciEt: o.deg + "°", zemin: true };
    s.add(f.egikDuzlem(E));
    const a = o.deg * RAD, ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a), k = o.k || 0.9;
    const [px, py] = f.egikNokta(E, o.yer || 0.42), cx = px + nx * 13 * k, cy = py + ny * 13 * k;
    s.add(f.simgeBuyuk(o.ad, cx, cy, k, -o.deg));
    if (o.F) s.add(f.arrow(cx - 86, cy, cx - 20 * k, cy, "acc", 8), H(f, cx - 62, cy - 12, o.F, { cls: "acc" }));
    if (o.P) s.add(f.arrow(cx + ux * 22 * k, cy + uy * 22 * k, cx + ux * 76, cy + uy * 76, "acc", 8), H(f, cx + ux * 50 + nx * 24, cy + uy * 50 + ny * 24, o.P, { cls: "acc" }));
    if (o.mu) s.add(H(f, px + ux * 30 - nx * 14, py + uy * 30 - ny * 14 + 6, o.mu, { cls: "mut", a: "start" }));
    if (o.et) s.add(H(f, 22, 24, o.et, { a: "start" }));
    if (o.ask) s.add(H(f, 22, 44, o.ask, { cls: "acc", a: "start" }));
    return s;
  };

  // =====================================================================================
  // Aile "v12p2-egik-yatay" (12 | vektör | orta): sürtünmesiz eğik düzlemde yatay kuvvetle tutulan cisim
  // =====================================================================================
  const SO1 = X((w) => [
    w("Cisme üç kuvvet etki eder: ağırlık G = m·g = {=10*m} N (düşey), yüzeyin tepkisi N (yüzeye dik) ve yatay F. Eğime paralel doğrultuda bileşenler dengelenir: F·cos {deg}° = G·sin {deg}°.",
      "Three forces act on the body: weight G = m·g = {=10*m} N (vertical), the normal force N (perpendicular to the surface) and the horizontal F. Components along the slope balance: F·cos {deg}° = G·sin {deg}°.",
      "Auf den Körper wirken drei Kräfte: Gewichtskraft G = m·g = {=10*m} N (senkrecht), Normalkraft N (senkrecht zur Fläche) und die waagerechte Kraft F. Entlang der Schräge gleichen sich die Komponenten aus: F·cos {deg}° = G·sin {deg}°."),
    w("F = G·sin {deg}° / cos {deg}° = {=10*m}·{s} / {c} = {F} N.", "F = G·sin {deg}° / cos {deg}° = {=10*m}·{s} / {c} = {F} N.", "F = G·sin {deg}° / cos {deg}° = {=10*m}·{s} / {c} = {F} N.")]);
  const DO1 = ["10 * m * s", "10 * m * c", "10 * m * c / s", "10 * m / c"];
  const VO1 = (ms) => ({ m: { values: ms }, ...AC, F: "10 * m * s / c" });
  const WO1 = [isInt("F"), ...dist(["F", ...DO1])];
  const fO1 = (ad, k) => (v, f) => egikF(f, { deg: v.deg, ad, k, F: "F = ?", et: "m = " + f.n(v.m) + " kg" });
  QB.add({
    id: "fiz12-vektor-egik-yatay-kuvvet-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p2-egik-yatay", unit: "N", decimals: 0,
    scenarios: [
      { // k1 rampada sandık, işçi yatay itiyor
        vars: VO1([6, 12, 18, 24, 30]), where: WO1, answer: "F", distractors: DO1, steps: SO1, figure: fO1("crate", 1),
        text: X((w) => w("Kütlesi {m} kg olan bir sandık, eğim açısı {deg}° olan sürtünmesiz bir yükleme rampasında duruyor. Bir işçi sandığı yatay doğrultuda iterek şekildeki gibi dengede tutuyor. İşçinin uyguladığı yatay F kuvveti kaç N'dur? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "A crate of mass {m} kg rests on a frictionless loading ramp inclined at {deg}°. A worker keeps it in equilibrium by pushing it horizontally, as shown. What is the horizontal force F of the worker, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "Eine Kiste der Masse {m} kg steht auf einer reibungsfreien Laderampe mit {deg}° Neigung. Ein Arbeiter hält sie wie abgebildet durch waagerechtes Schieben im Gleichgewicht. Wie groß ist die waagerechte Kraft F des Arbeiters in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k2 buz bloğu, yatay sırıkla
        vars: VO1([12, 18, 24, 30, 36]), where: WO1, answer: "F", distractors: DO1, steps: SO1, figure: fO1("block", 0.9),
        text: X((w) => w("Bir buz heykeli atölyesinde {m} kg kütleli bir buz bloğu, {deg}° eğimli buzlu bir kızağın üzerinde duruyor. Kızağın yüzeyi sürtünmesiz sayılıyor. Blok, yatay tutulan bir sırıkla itilerek dengede kalıyor. Sırığın bloğa uyguladığı yatay kuvvet kaç N'dur? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "In an ice-sculpture workshop a {m} kg block of ice rests on an icy chute inclined at {deg}°, whose surface is taken as frictionless. The block is held in equilibrium by a horizontal pole pushing on it. What horizontal force does the pole exert on the block, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "In einer Eisskulpturen-Werkstatt liegt ein Eisblock der Masse {m} kg auf einer vereisten Rutsche mit {deg}° Neigung, deren Oberfläche als reibungsfrei gilt. Eine waagerecht gehaltene Stange drückt den Block ins Gleichgewicht. Welche waagerechte Kraft übt die Stange auf den Block aus, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k3 kızak, buzlu yamaçta
        vars: VO1([6, 12, 18, 24]), where: WO1, answer: "F", distractors: DO1, steps: SO1, figure: fO1("sled", 1.1),
        text: X((w) => w("Bir çocuk, {m} kg kütleli boş kızağını {deg}° eğimli buzlu bir yamaçta yatay doğrultuda iterek kaymadan tutuyor. Buz ile kızak arasındaki sürtünme önemsizdir. Çocuğun kızağa uyguladığı yatay kuvvet kaç N'dur? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "A child keeps an empty sled of mass {m} kg from sliding on an icy slope inclined at {deg}° by pushing it horizontally. Friction between the ice and the sled is negligible. What horizontal force does the child exert on the sled, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "Ein Kind hält seinen leeren Schlitten der Masse {m} kg an einem vereisten Hang mit {deg}° Neigung durch waagerechtes Schieben fest. Die Reibung zwischen Eis und Schlitten ist vernachlässigbar. Welche waagerechte Kraft übt das Kind auf den Schlitten aus, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k4 tekerlekli el arabası
        vars: VO1([12, 24, 36, 48]), where: WO1, answer: "F", distractors: DO1, steps: SO1, figure: fO1("wagon", 1),
        text: X((w) => w("Toplam kütlesi {m} kg olan dolu bir el arabası, {deg}° eğimli bir rampada duruyor. Tekerleklerdeki sürtünme önemsizdir. Bir bahçıvan, arabanın sapını yatay doğrultuda iterek arabayı dengede tutuyor. Bahçıvanın uyguladığı yatay kuvvet kaç N'dur? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "A loaded handcart of total mass {m} kg stands on a ramp inclined at {deg}°. Friction at the wheels is negligible. A gardener holds the cart in equilibrium by pushing its handle horizontally. What horizontal force does the gardener exert, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "Ein beladener Handwagen mit der Gesamtmasse {m} kg steht auf einer Rampe mit {deg}° Neigung. Die Reibung an den Rädern ist vernachlässigbar. Ein Gärtner hält den Wagen durch waagerechtes Schieben am Griff im Gleichgewicht. Welche waagerechte Kraft übt der Gärtner aus, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k5 beton küre, robot kol
        vars: VO1([18, 30, 42, 54]), where: WO1, answer: "F", distractors: DO1, steps: SO1, figure: fO1("ball", 1.5),
        text: X((w) => w("Bir fabrikada {m} kg kütleli beton bir küre, {deg}° eğimli pürüzsüz çelik bir oluğa bırakılmış ve bir robot kolun yatay doğrultuda uyguladığı kuvvetle hareketsiz tutuluyor. Sürtünme önemsizdir. Robot kolun küreye uyguladığı yatay kuvvet kaç N'dur? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "In a factory a concrete sphere of mass {m} kg lies in a smooth steel chute inclined at {deg}° and is held at rest by a robot arm pushing horizontally. Friction is negligible. What horizontal force does the robot arm exert on the sphere, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})",
          "In einer Fabrik liegt eine Betonkugel der Masse {m} kg in einer glatten Stahlrinne mit {deg}° Neigung und wird von einem Roboterarm durch waagerechtes Drücken in Ruhe gehalten. Reibung ist vernachlässigbar. Welche waagerechte Kraft übt der Roboterarm auf die Kugel aus, in N? (g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-kure-duvar" (12 | vektör | orta): iple asılı, düşey duvara dayalı küre — duvarın tepkisi
  // =====================================================================================
  // Sol duvar x = 70, ip duvardan (70, yA) küre merkezine doğru. o: {deg, r, cizim (küre süsü), G, ask, ipEt, Lr (true: L ve r yazıları)}
  const kureDuvar = (f, o) => {
    const s = f.svg(340, 200), wx = 92, r = o.r || 34, yA = 36, a = o.deg * RAD, yc = yA + r / Math.tan(a), cx = wx + r; // ip merkezden geçer: tan θ = r / düşey uzaklık
    const dx = cx - wx, dy = yc - yA, d = Math.hypot(dx, dy), ex = cx - (dx / d) * r, ey = yc - (dy / d) * r;
    s.add(f.duvar(wx, 10, 192, -1), f.line(wx, yA, ex, ey), f.dashed(wx + 1, yA, wx + 1, yA + 60), f.dot(wx, yA, 2.5));
    s.add(f.circle(cx, yc, r, "obj"));
    if (o.cizim === "top") s.add(f.path(`M${cx - r},${yc} Q${cx},${yc - r * 0.5} ${cx + r},${yc}`, "thin"), f.path(`M${cx},${yc - r} Q${cx - r * 0.45},${yc} ${cx},${yc + r}`, "thin"));
    else if (o.cizim === "file") s.add(f.path(`M${cx - r * 0.7},${yc - r * 0.7} L${cx + r * 0.7},${yc + r * 0.7} M${cx + r * 0.7},${yc - r * 0.7} L${cx - r * 0.7},${yc + r * 0.7} M${cx - r},${yc} L${cx + r},${yc}`, "thin"));
    else if (o.cizim === "saat") s.add(f.line(cx, yc, cx, yc - r * 0.6), f.line(cx, yc, cx + r * 0.45, yc), f.dot(cx, yc, 2));
    else if (o.cizim === "cam") s.add(f.path(`M${cx - r * 0.5},${yc - r * 0.55} Q${cx - r * 0.2},${yc - r * 0.8} ${cx + r * 0.1},${yc - r * 0.7}`, "thin"));
    else if (o.cizim === "samandira") s.add(f.line(cx - r, yc, cx + r, yc, "acc"), f.line(cx, yc - r, cx, yc - r - 8));
    s.add(f.path(`M${wx},${yA + 15} A15,15 0 0 0 ${wx + 15 * Math.sin(a)},${yA + 15 * Math.cos(a)}`, "thin"), H(f, wx + 6, yA - 14, o.aEt || o.deg + "°", { size: 11, a: "start" }));
    if (o.Tet) s.add(H(f, wx + 34, yA - 20, o.Tet, { cls: "acc", a: "start" }));
    if (o.ipEt) s.add(H(f, (wx + ex) / 2 + 12, (yA + ey) / 2 - 4, o.ipEt, { cls: "acc", a: "start" }));
    if (o.ask) s.add(f.arrow(wx + 2, yc, wx + 2 + 1.5 * r, yc, "acc", 8), H(f, wx + 1.08 * r, yc + 14, o.ask, { cls: "acc" }));
    if (o.G) s.add(H(f, cx + r + 10, yc + 6, o.G, { a: "start" }));
    if (o.Lr) s.add(H(f, cx + r + 10, yc - 18, o.Lr, { cls: "mut", a: "start" }));
    return s;
  };
  const SO2 = X((w) => [
    w("Küreye üç kuvvet etki eder: ağırlık G (düşey), ip gerilmesi T (ip doğrultusunda) ve duvarın tepkisi N (duvara dik, yatay). Düşey: T·cos {deg}° = G; yatay: T·sin {deg}° = N.",
      "Three forces act on the sphere: weight G (vertical), the rope tension T (along the rope) and the wall's normal force N (perpendicular to the wall, horizontal). Vertical: T·cos {deg}° = G; horizontal: T·sin {deg}° = N.",
      "Auf die Kugel wirken drei Kräfte: Gewichtskraft G (senkrecht), Seilkraft T (in Seilrichtung) und die Normalkraft N der Wand (senkrecht zur Wand, waagerecht). Senkrecht: T·cos {deg}° = G; waagerecht: T·sin {deg}° = N."),
    w("İki eşitliği taraf tarafa bölelim: N = G·sin {deg}° / cos {deg}° = {W}·{s} / {c} = {N} N.", "Divide the two equations: N = G·sin {deg}° / cos {deg}° = {W}·{s} / {c} = {N} N.", "Division der beiden Gleichungen: N = G·sin {deg}° / cos {deg}° = {W}·{s} / {c} = {N} N.")]);
  const DO2 = ["W * s", "W / c", "W * c / s", "W * c"];
  const VO2 = (ws) => ({ W: { values: ws }, ...AC, N: "W * s / c" });
  const WO2 = [isInt("N"), ...dist(["N", ...DO2])];
  const fO2 = (cizim, r) => (v, f) => kureDuvar(f, { deg: v.deg, r, cizim, G: "G = " + f.n(v.W) + " N", ask: "N = ?" });
  QB.add({
    id: "fiz12-vektor-kure-duvar-tepki-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p2-kure-duvar", unit: "N", decimals: 0,
    scenarios: [
      { // k1 file içinde basketbol topları
        vars: VO2([24, 36, 48, 60, 72]), where: WO2, answer: "N", distractors: DO2, steps: SO2, figure: fO2("file", 36),
        text: X((w) => w("Basketbol toplarıyla dolu, küre biçimli bir file, spor salonunun düşey duvarındaki bir kancaya iple asılmış ve duvara dayanıyor. İp duvarla {deg}° açı yapıyor ve uzantısı filenin merkezinden geçiyor. Dolu filenin ağırlığı {W} N olduğuna göre duvarın fileye uyguladığı tepki kuvveti kaç N'dur? (Duvar sürtünmesizdir; sin {deg}° = {s}; cos {deg}° = {c})",
          "A spherical net full of basketballs hangs by a rope from a hook on the vertical wall of a gym and rests against the wall. The rope makes {deg}° with the wall and its extension passes through the centre of the net. The full net weighs {W} N. What normal force does the wall exert on the net, in N? (The wall is frictionless; sin {deg}° = {s}; cos {deg}° = {c})",
          "Ein kugelförmiges Netz voller Basketbälle hängt an einem Seil an einem Haken der senkrechten Hallenwand und liegt an der Wand an. Das Seil bildet {deg}° mit der Wand, seine Verlängerung geht durch den Mittelpunkt des Netzes. Das volle Netz wiegt {W} N. Welche Normalkraft übt die Wand auf das Netz aus, in N? (Die Wand ist reibungsfrei; sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k2 cam süs küresi
        vars: VO2([12, 24, 36, 48, 60]), where: WO2, answer: "N", distractors: DO2, steps: SO2, figure: fO2("cam", 30),
        text: X((w) => w("Bir mağaza vitrininde {W} N ağırlığındaki büyük bir cam süs küresi, tavana yakın bir noktadan duvara bağlı ince bir telle asılı ve pürüzsüz duvara yaslanmış durumda. Tel duvarla {deg}° açı yapıyor ve uzantısı kürenin merkezinden geçiyor. Duvarın küreye uyguladığı kuvvet kaç N'dur? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In a shop window a large glass ornament sphere of weight {W} N hangs from a thin wire fixed to the wall and leans against the smooth wall. The wire makes {deg}° with the wall and its extension passes through the centre of the sphere. What force does the wall exert on the sphere, in N? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In einem Schaufenster hängt eine große Glaszierkugel mit der Gewichtskraft {W} N an einem dünnen, an der Wand befestigten Draht und lehnt an der glatten Wand. Der Draht bildet {deg}° mit der Wand, seine Verlängerung geht durch den Kugelmittelpunkt. Welche Kraft übt die Wand auf die Kugel aus, in N? (sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k3 sağlık topu
        vars: VO2([24, 36, 48, 60]), where: WO2, answer: "N", distractors: DO2, steps: SO2, figure: fO2("top", 28),
        text: X((w) => w("Bir fizyoterapi odasında {W} N ağırlığındaki bir sağlık topu, düşey duvara vidalı bir halkaya kayışla asılmış ve duvara yaslanıyor. Kayış duvarla {deg}° açı yapıyor; uzantısı topun merkezinden geçiyor. Duvar sürtünmesiz olduğuna göre duvarın topa uyguladığı tepki kuvveti kaç N'dur? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In a physiotherapy room a medicine ball of weight {W} N hangs by a strap from a ring screwed into the vertical wall and leans against the wall. The strap makes {deg}° with the wall and its extension passes through the centre of the ball. The wall is frictionless. What normal force does the wall exert on the ball, in N? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In einem Physiotherapieraum hängt ein Medizinball mit der Gewichtskraft {W} N an einem Gurt an einem in die senkrechte Wand geschraubten Ring und lehnt an der Wand. Der Gurt bildet {deg}° mit der Wand, seine Verlängerung geht durch den Ballmittelpunkt. Die Wand ist reibungsfrei. Welche Normalkraft übt die Wand auf den Ball aus, in N? (sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k4 bahçe duvarında beton süs küresi
        vars: VO2([120, 240, 360, 480]), where: WO2, answer: "N", distractors: DO2, steps: SO2, figure: fO2("", 38),
        text: X((w) => w("Bir bahçe duvarının önünde {W} N ağırlığındaki beton bir süs küresi, duvara gömülü bir çelik halkaya zincirle asılmış ve düzgün duvar yüzeyine dayanıyor. Zincir duvarla {deg}° açı yapıyor ve uzantısı kürenin merkezinden geçiyor. Duvarın küreye uyguladığı tepki kuvveti kaç N'dur? (Duvar sürtünmesizdir; sin {deg}° = {s}; cos {deg}° = {c})",
          "In front of a garden wall a decorative concrete sphere of weight {W} N hangs by a chain from a steel ring set into the wall and rests against the smooth wall surface. The chain makes {deg}° with the wall and its extension passes through the centre of the sphere. What normal force does the wall exert on the sphere, in N? (The wall is frictionless; sin {deg}° = {s}; cos {deg}° = {c})",
          "Vor einer Gartenmauer hängt eine Beton-Zierkugel mit der Gewichtskraft {W} N an einer Kette an einem in die Mauer eingelassenen Stahlring und liegt an der glatten Mauerfläche an. Die Kette bildet {deg}° mit der Mauer, ihre Verlängerung geht durch den Kugelmittelpunkt. Welche Normalkraft übt die Mauer auf die Kugel aus, in N? (Die Mauer ist reibungsfrei; sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k5 iskele duvarında şamandıra
        vars: VO2([240, 360, 480, 600]), where: WO2, answer: "N", distractors: DO2, steps: SO2, figure: fO2("samandira", 38),
        text: X((w) => w("Bir limanda karaya çekilmiş, {W} N ağırlığındaki küresel bir şamandıra, iskelenin düşey beton duvarındaki bir babaya halatla asılı ve duvara yaslanıyor. Halat duvarla {deg}° açı yapıyor; uzantısı şamandıranın merkezinden geçiyor. Duvarın şamandıraya uyguladığı tepki kuvveti kaç N'dur? (Duvar sürtünmesiz sayılır; sin {deg}° = {s}; cos {deg}° = {c})",
          "In a harbour a spherical buoy of weight {W} N, lifted out of the water, hangs by a rope from a bollard on the vertical concrete wall of the pier and leans against the wall. The rope makes {deg}° with the wall and its extension passes through the centre of the buoy. What normal force does the wall exert on the buoy, in N? (Take the wall as frictionless; sin {deg}° = {s}; cos {deg}° = {c})",
          "In einem Hafen hängt eine aus dem Wasser gehobene Kugelboje mit der Gewichtskraft {W} N an einem Seil an einem Poller der senkrechten Betonwand des Kais und lehnt an der Wand. Das Seil bildet {deg}° mit der Wand, seine Verlängerung geht durch den Bojenmittelpunkt. Welche Normalkraft übt die Wand auf die Boje aus, in N? (Die Wand gilt als reibungsfrei; sin {deg}° = {s}; cos {deg}° = {c})")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-dengeleyici" (12 | vektör | orta): aralarında 60° ya da 120° olan iki kuvveti dengeleyen üçüncü kuvvet
  // =====================================================================================
  // o: {F1, F2, R, ang, ciz: (f, cx, cy) => svg, e1, e2, e3, alt}
  const aciUc = (f, o) => {
    const s = f.svg(340, 200), cx = 150, cy = 120, k = 92 / Math.max(o.F1, o.F2, o.R), a = o.ang * RAD;
    const x1 = cx + o.F1 * k, y1 = cy, x2 = cx + o.F2 * k * Math.cos(a), y2 = cy - o.F2 * k * Math.sin(a);
    const x3 = cx - (x1 - cx) - (x2 - cx), y3 = cy - (y1 - cy) - (y2 - cy);
    s.add(f.path(`M${cx + 22},${cy} A 22 22 0 0 0 ${cx + 22 * Math.cos(a)},${cy - 22 * Math.sin(a)}`, "thin"));
    s.add(H(f, cx + 36 * Math.cos(a / 2), cy - 36 * Math.sin(a / 2) + 4, o.ang + "°", { size: 11 }));
    s.add(f.arrow(cx, cy, x1, y1, "acc", 9), f.arrow(cx, cy, x2, y2, "acc", 9));
    s.add(f.path(`M${cx},${cy} L${x3},${y3}`, "dash"), f.arrow(cx + (x3 - cx) * 0.9, cy + (y3 - cy) * 0.9, x3, y3, "ln", 8));
    s.add(o.ciz(f, cx, cy));
    s.add(H(f, x1 + 8, y1 + 4, o.e1, { cls: "acc", a: "start" }), H(f, x2 + (o.ang > 90 ? -8 : 8), y2 - 8, o.e2, { cls: "acc", a: o.ang > 90 ? "end" : "start" }));
    s.add(H(f, x3 + (x3 < cx ? -6 : 6), y3 + (y3 > cy ? 14 : -6), o.e3 || "F₃ = ?", { a: x3 < cx ? "end" : "start" }));
    if (o.alt) s.add(H(f, 8, 194, o.alt, { cls: "mut", a: "start" }));
    return s;
  };
  const VO3 = (ks) => ({ p: { values: [1, 2, 3, 4, 5, 6] }, k: { values: ks }, ang: "pick(p, 60, 60, 60, 120, 120, 120)", cs: "pick(p, 0.5, 0.5, 0.5, -0.5, -0.5, -0.5)",
    F1: "k * pick(p, 3, 7, 5, 3, 5, 8)", F2: "k * pick(p, 5, 8, 16, 8, 8, 15)", R: "sqrt(F1 * F1 + F2 * F2 + 2 * F1 * F2 * cs)" });
  const DO3 = ["F1 + F2", "abs(F1 - F2)", "sqrt(F1 * F1 + F2 * F2)", "sqrt(F1 * F1 + F2 * F2 - 2 * F1 * F2 * cs)"];
  const WO3 = [isInt("R"), ...dist(["R", ...DO3])];
  const SO3 = (u) => X((w) => [
    w("Üç kuvvet dengede olduğundan üçüncü kuvvet, F₁ ile F₂ bileşkesine eşit büyüklükte ve ona zıt yöndedir.",
      "The three forces are in equilibrium, so the third force has the same magnitude as the resultant of F₁ and F₂ and points opposite to it.",
      "Die drei Kräfte sind im Gleichgewicht; die dritte Kraft ist so groß wie die Resultierende von F₁ und F₂ und ihr entgegengerichtet."),
    w("R² = F₁² + F₂² + 2·F₁·F₂·cos {ang}° = {F1}² + {F2}² + 2·{F1}·{F2}·({cs}) = {=R*R} → R = {R} " + u + ".",
      "R² = F₁² + F₂² + 2·F₁·F₂·cos {ang}° = {F1}² + {F2}² + 2·{F1}·{F2}·({cs}) = {=R*R} → R = {R} " + u + ".",
      "R² = F₁² + F₂² + 2·F₁·F₂·cos {ang}° = {F1}² + {F2}² + 2·{F1}·{F2}·({cs}) = {=R*R} → R = {R} " + u + ".")]);
  const fO3 = (ciz, u, alt) => (v, f) => aciUc(f, { F1: v.F1, F2: v.F2, R: v.R, ang: v.ang, ciz, e1: "F₁ = " + f.n(v.F1) + " " + u, e2: "F₂ = " + f.n(v.F2) + " " + u, alt: alt ? alt(f) : "" });
  const ust = (f) => FC(f, "üstten görünüş", "top view", "Draufsicht");
  QB.add({
    id: "fiz12-vektor-acili-iki-kuvvet-denge-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p1-dengeleyici", unit: "N", decimals: 0,
    scenarios: [
      { // k1 iki römorkör ve gemi
        vars: VO3([1, 2, 3]), where: WO3, answer: "R", distractors: DO3, steps: SO3("kN"), unit: "kN",
        figure: fO3((f, x, y) => f.simgeBuyuk("boat", x, y, 0.9), "kN", ust),
        text: X((w) => w("Limanda duran bir gemiye iki römorkör, halatları arasında {ang}° açı olacak biçimde {F1} kN ve {F2} kN büyüklüğünde yatay kuvvetler uyguluyor. Geminin hareketsiz kalması için rıhtıma bağlı üçüncü halatın gemiye uyguladığı yatay kuvvet kaç kN olmalıdır? (Suyun etkisi önemsizdir; cos {ang}° = {cs})",
          "Two tugboats exert horizontal forces of {F1} kN and {F2} kN on a ship in harbour, with {ang}° between their hawsers. For the ship to stay at rest, what horizontal force must a third rope, tied to the quay, exert on the ship, in kN? (Neglect the water; cos {ang}° = {cs})",
          "Zwei Schlepper üben auf ein Schiff im Hafen waagerechte Kräfte von {F1} kN und {F2} kN aus; zwischen ihren Trossen liegen {ang}°. Welche waagerechte Kraft muss ein drittes, am Kai befestigtes Seil auf das Schiff ausüben, damit es in Ruhe bleibt, in kN? (Wasser vernachlässigen; cos {ang}° = {cs})")),
      },
      { // k2 üç takımlı halat çekme halkası
        vars: VO3([20, 30, 40, 50]), where: WO3, answer: "R", distractors: DO3, steps: SO3("N"),
        figure: fO3((f, x, y) => f.circle(x, y, 9, "obj") + f.circle(x, y, 4), "N", ust),
        text: X((w) => w("Üç takımlı bir halat çekme oyununda halatlar ortadaki çelik halkaya bağlı. İki takım, halatları arasında {ang}° olacak biçimde {F1} N ve {F2} N kuvvet uyguluyor. Halka yerinde kaldığına göre üçüncü takımın uyguladığı kuvvet kaç N'dur? (Kuvvetler yataydır; cos {ang}° = {cs})",
          "In a three-team tug of war the ropes are tied to a steel ring in the middle. Two teams pull with {F1} N and {F2} N, with {ang}° between their ropes. The ring stays where it is. What force does the third team exert, in N? (The forces are horizontal; cos {ang}° = {cs})",
          "Bei einem Tauziehen mit drei Mannschaften sind die Seile an einem Stahlring in der Mitte befestigt. Zwei Mannschaften ziehen mit {F1} N und {F2} N, zwischen ihren Seilen liegen {ang}°. Der Ring bleibt an seinem Platz. Welche Kraft übt die dritte Mannschaft aus, in N? (Die Kräfte sind waagerecht; cos {ang}° = {cs})")),
      },
      { // k3 iskelede iki halatla bağlı kayık, akıntı
        vars: VO3([10, 20, 30, 40]), where: WO3, answer: "R", distractors: DO3, steps: SO3("N"),
        figure: fO3((f, x, y) => f.simgeBuyuk("boat", x, y, 0.7), "N", ust),
        text: X((w) => w("Bir nehir iskelesinde kayık, iki halatla bağlı ve akıntıda hareketsiz duruyor. Halatlar arasında {ang}° var; halatlardaki gerilmeler {F1} N ve {F2} N. Halatlar yatay kabul edildiğine göre akıntının kayığa uyguladığı yatay kuvvet kaç N'dur? (cos {ang}° = {cs})",
          "At a river jetty a rowing boat is tied with two ropes and stays at rest in the current. There is {ang}° between the ropes, whose tensions are {F1} N and {F2} N. Taking the ropes as horizontal, what horizontal force does the current exert on the boat, in N? (cos {ang}° = {cs})",
          "An einem Flusssteg ist ein Ruderboot mit zwei Seilen festgemacht und liegt in der Strömung still. Zwischen den Seilen liegen {ang}°, die Seilkräfte betragen {F1} N und {F2} N. Die Seile gelten als waagerecht. Welche waagerechte Kraft übt die Strömung auf das Boot aus, in N? (cos {ang}° = {cs})")),
      },
      { // k4 masadaki bilye, iki mıknatıs, statik sürtünme
        vars: VO3([1, 2, 3]), where: WO3, answer: "R", distractors: DO3, steps: SO3("N"),
        figure: fO3((f, x, y) => f.circle(x, y, 7, "obj") + f.rect(x + 96, y - 8, 14, 16, "obj", 2), "N", ust),
        text: X((w) => w("Yatay bir masada duran demir bir bilyeyi iki mıknatıs, aralarında {ang}° açı olacak doğrultularda {F1} N ve {F2} N kuvvetle çekiyor; bilye yine de kımıldamıyor. Masanın bilyeye uyguladığı statik sürtünme kuvveti kaç N'dur? (cos {ang}° = {cs})",
          "An iron ball lying on a level table is pulled by two magnets with forces of {F1} N and {F2} N along directions {ang}° apart, yet the ball does not move. What static friction force does the table exert on the ball, in N? (cos {ang}° = {cs})",
          "Eine Eisenkugel auf einem waagerechten Tisch wird von zwei Magneten mit {F1} N und {F2} N in Richtungen gezogen, die {ang}° einschließen; trotzdem bewegt sich die Kugel nicht. Welche Haftreibungskraft übt der Tisch auf die Kugel aus, in N? (cos {ang}° = {cs})")),
      },
      { // k5 elektrik direği ve gergi teli
        vars: VO3([100, 200, 300]), where: WO3, answer: "R", distractors: DO3, steps: SO3("N"),
        figure: fO3((f, x, y) => f.circle(x, y, 8, "obj") + f.dot(x, y, 2), "N", ust),
        text: X((w) => w("Bir elektrik direğine bağlı iki hattın direğe uyguladığı yatay kuvvetler {F1} N ve {F2} N, aralarındaki açı ise {ang}°'dir. Direğin eğilmemesi için bir gergi teli takılıyor. Gergi telinin direğe uygulaması gereken kuvvetin yatay bileşeni kaç N'dur? (cos {ang}° = {cs})",
          "Two power lines attached to a utility pole pull it horizontally with {F1} N and {F2} N, at {ang}° to each other. A guy wire is fitted so that the pole does not lean. What must the horizontal component of the guy wire's force on the pole be, in N? (cos {ang}° = {cs})",
          "Zwei an einem Strommast befestigte Leitungen ziehen ihn waagerecht mit {F1} N und {F2} N, unter {ang}° zueinander. Damit sich der Mast nicht neigt, wird ein Abspannseil angebracht. Wie groß muss die waagerechte Komponente der Kraft des Abspannseils auf den Mast sein, in N? (cos {ang}° = {cs})")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-iki-egik" (12 | vektör | orta): iki sürtünmesiz eğik yüzeyde, tepedeki makaradan bağlı iki cisim
  // =====================================================================================
  // o: {dL, dR, ad1, ad2, k, e1, e2}
  const ikiEgik = (f, o) => {
    const s = f.svg(340, 196), h = 128, yb = 178, aL = o.dL * RAD, aR = o.dR * RAD, rL = h / Math.tan(aL), rR = h / Math.tan(aR);
    const xl = (340 - rL - rR) / 2, xa = xl + rL, xr = xa + rR, ya = yb - h;
    s.add(f.ground(xl - 14, xr + 14, yb), f.poly([[xl, yb], [xa, ya], [xr, yb]], "obj"));
    s.add(f.path(`M${xl + 24},${yb} A 24 24 0 0 0 ${xl + 24 * Math.cos(aL)},${yb - 24 * Math.sin(aL)}`, "thin"), H(f, xl + 30, yb - 8, o.dL + "°", { cls: "mut", size: 11, a: "start" }));
    s.add(f.path(`M${xr - 24},${yb} A 24 24 0 0 1 ${xr - 24 * Math.cos(aR)},${yb - 24 * Math.sin(aR)}`, "thin"), H(f, xr - 30, yb - 8, o.dR + "°", { cls: "mut", size: 11, a: "end" }));
    const pr = 8, px = xa, py = ya - pr - 2, k = o.k || 0.8;
    s.add(f.line(xa, ya, px, py), f.makara(px, py, pr));
    const yer = (sL, a, yon) => { const t = h / Math.sin(a) * sL; return [yon > 0 ? xl + t * Math.cos(a) : xr - t * Math.cos(a), yb - t * Math.sin(a)]; };
    const [p1x, p1y] = yer(0.5, aL, 1), [p2x, p2y] = yer(0.5, aR, -1);
    const n1x = -Math.sin(aL), n1y = -Math.cos(aL), n2x = Math.sin(aR), n2y = -Math.cos(aR), d = 13 * k;
    const c1x = p1x + n1x * d, c1y = p1y + n1y * d, c2x = p2x + n2x * d, c2y = p2y + n2y * d;
    s.add(f.line(c1x + Math.cos(aL) * 20 * k, c1y - Math.sin(aL) * 20 * k, px - pr * Math.sin(aL), py - pr * Math.cos(aL)));
    s.add(f.line(c2x - Math.cos(aR) * 20 * k, c2y - Math.sin(aR) * 20 * k, px + pr * Math.sin(aR), py - pr * Math.cos(aR)));
    s.add(f.simgeBuyuk(o.ad1, c1x, c1y, k, -o.dL), f.simgeBuyuk(o.ad2, c2x, c2y, k, o.dR));
    s.add(H(f, c1x - 26, c1y - 22, o.e1, { a: "end" }), H(f, c2x + 26, c2y - 22, o.e2, { a: "start", cls: "acc" }));
    return s;
  };
  const VO4 = (ms) => ({ b: { values: [1, 2] }, dL: "pick(b, 37, 53)", dR: "pick(b, 53, 37)", sL: "pick(b, 0.6, 0.8)", sR: "pick(b, 0.8, 0.6)", m1: { values: ms }, m2: "m1 * sL / sR" });
  const DO4 = ["m1", "m1 * sR / sL", "m1 * sL", "m1 * sR"];
  const WO4 = [isInt("m2"), ...dist(["m2", ...DO4])];
  const SO4 = X((w) => [
    w("Makara sürtünmesiz olduğundan ipteki gerilme iki tarafta da aynıdır (T). Her cisim için eğime paralel doğrultuda denge: T = m₁·g·sin {dL}° ve T = m₂·g·sin {dR}°.",
      "The pulley is frictionless, so the tension is the same on both sides (T). Equilibrium along each slope: T = m₁·g·sin {dL}° and T = m₂·g·sin {dR}°.",
      "Die Rolle ist reibungsfrei, daher ist die Seilkraft auf beiden Seiten gleich (T). Gleichgewicht entlang jeder Schräge: T = m₁·g·sin {dL}° und T = m₂·g·sin {dR}°."),
    w("m₂ = m₁·sin {dL}° / sin {dR}° = {m1}·{sL} / {sR} = {m2} kg.", "m₂ = m₁·sin {dL}° / sin {dR}° = {m1}·{sL} / {sR} = {m2} kg.", "m₂ = m₁·sin {dL}° / sin {dR}° = {m1}·{sL} / {sR} = {m2} kg.")]);
  const fO4 = (ad1, ad2, k) => (v, f) => ikiEgik(f, { dL: v.dL, dR: v.dR, ad1, ad2, k, e1: "m₁ = " + f.n(v.m1) + " kg", e2: "m₂ = ?" });
  const SN4 = "(sin 37° = 0,6; sin 53° = 0,8)";
  const SN4en = "(sin 37° = 0.6; sin 53° = 0.8)";
  QB.add({
    id: "fiz12-vektor-iki-egik-duzlem-kutle-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p2-iki-egik", unit: "kg", decimals: 0,
    scenarios: [
      { // k1 depo rampası, iki sandık
        vars: VO4([12, 24, 36, 48, 60]), where: WO4, answer: "m2", distractors: DO4, steps: SO4, figure: fO4("crate", "crate", 0.8),
        text: X((w) => w("Bir depoda sırt sırta iki rampanın tepesinde sürtünmesiz bir makara var. Eğimi {dL}° olan sol rampadaki {m1} kg kütleli sandık, makaradan geçen bir iple eğimi {dR}° olan sağ rampadaki ikinci sandığa bağlı. Rampalar sürtünmesiz ve sistem dengede olduğuna göre ikinci sandığın kütlesi kaç kg'dır? " + SN4,
          "In a warehouse two ramps meet back to back, with a frictionless pulley at the top. A {m1} kg crate on the left ramp (inclined at {dL}°) is tied by a rope over the pulley to a second crate on the right ramp (inclined at {dR}°). The ramps are frictionless and the system is in equilibrium. What is the mass of the second crate, in kg? " + SN4en,
          "In einem Lager stoßen zwei Rampen Rücken an Rücken aneinander; oben sitzt eine reibungsfreie Rolle. Eine Kiste der Masse {m1} kg auf der linken Rampe ({dL}° Neigung) ist über ein Seil über die Rolle mit einer zweiten Kiste auf der rechten Rampe ({dR}° Neigung) verbunden. Die Rampen sind reibungsfrei, das System ist im Gleichgewicht. Welche Masse hat die zweite Kiste, in kg? " + SN4)),
      },
      { // k2 karlı sırtta iki kızak
        vars: VO4([12, 24, 36]), where: WO4, answer: "m2", distractors: DO4, steps: SO4, figure: fO4("sled", "sled", 0.9),
        text: X((w) => w("Buzla kaplı keskin bir tepenin iki yamacında birer kızak duruyor; kızaklar, tepedeki sürtünmesiz bir makaradan geçen iple birbirine bağlı. Sol yamacın eğimi {dL}°, sağ yamacınki {dR}°. Sol kızağın kütlesi {m1} kg ve kızaklar kaymadan dengede kaldığına göre sağ kızağın kütlesi kaç kg'dır? (Buzdaki sürtünme önemsizdir; sin 37° = 0,6; sin 53° = 0,8)",
          "Two sleds rest on the two faces of a sharp ice-covered ridge, tied together by a rope over a frictionless pulley at the top. The left face is inclined at {dL}°, the right face at {dR}°. The left sled has mass {m1} kg and the sleds stay in equilibrium without sliding. What is the mass of the right sled, in kg? (Friction on the ice is negligible; sin 37° = 0.6; sin 53° = 0.8)",
          "Auf den beiden Seiten eines scharfen, vereisten Grats steht je ein Schlitten; sie sind durch ein Seil über eine reibungsfreie Rolle oben verbunden. Die linke Seite ist um {dL}°, die rechte um {dR}° geneigt. Der linke Schlitten hat die Masse {m1} kg, die Schlitten bleiben im Gleichgewicht. Welche Masse hat der rechte Schlitten, in kg? (Reibung auf dem Eis vernachlässigbar; sin 37° = 0,6; sin 53° = 0,8)")),
      },
      { // k3 oyuncak demir yolunda iki vagon
        vars: VO4([12, 24, 36]), where: WO4, answer: "m2", distractors: DO4, steps: SO4, figure: fO4("wagon", "wagon", 0.75),
        text: X((w) => w("Bir bilim merkezindeki gösteri düzeneğinde, üçgen bir kaidenin iki yüzündeki raylarda birer vagon duruyor. Vagonlar kaidenin tepesindeki sürtünmesiz makaradan geçen bir iple bağlı. Eğimi {dL}° olan yüzdeki vagonun kütlesi {m1} kg. Tekerleklerdeki sürtünme önemsizdir ve vagonlar dengededir. Eğimi {dR}° olan yüzdeki vagonun kütlesi kaç kg'dır? " + SN4,
          "In a demonstration set-up at a science centre, a wagon rests on rails on each face of a triangular base. The wagons are tied by a rope over a frictionless pulley at the top. The wagon on the face inclined at {dL}° has mass {m1} kg. Friction at the wheels is negligible and the wagons are in equilibrium. What is the mass of the wagon on the face inclined at {dR}°, in kg? " + SN4en,
          "In einem Vorführaufbau eines Wissenschaftszentrums steht auf jeder Seite eines dreieckigen Sockels ein Wagen auf Schienen. Die Wagen sind über ein Seil über eine reibungsfreie Rolle an der Spitze verbunden. Der Wagen auf der Seite mit {dL}° Neigung hat die Masse {m1} kg. Die Reibung an den Rädern ist vernachlässigbar, die Wagen sind im Gleichgewicht. Welche Masse hat der Wagen auf der Seite mit {dR}° Neigung, in kg? " + SN4)),
      },
      { // k4 çatıda iki kiremit paleti
        vars: VO4([24, 36, 48, 60]), where: WO4, answer: "m2", distractors: DO4, steps: SO4, figure: fO4("block", "block", 0.8),
        text: X((w) => w("Bir çatı tamirinde, çatının mahyasına sürtünmesiz bir makara takılıyor. Eğimi {dL}° olan çatı yüzündeki {m1} kg kütleli kiremit paleti, makaradan geçen iple diğer yüzdeki (eğimi {dR}°) bir paletle dengede tutuluyor. Paletlerin altına yerleştirilen tekerlekli kızaklar sayesinde sürtünme önemsizdir. İkinci paletin kütlesi kaç kg'dır? " + SN4,
          "During a roof repair a frictionless pulley is fixed at the ridge. A {m1} kg pallet of tiles on the roof face inclined at {dL}° is held in equilibrium, via a rope over the pulley, by a pallet on the other face (inclined at {dR}°). Wheeled skids under the pallets make friction negligible. What is the mass of the second pallet, in kg? " + SN4en,
          "Bei einer Dachreparatur wird am First eine reibungsfreie Rolle befestigt. Eine Ziegelpalette der Masse {m1} kg auf der Dachfläche mit {dL}° Neigung wird über ein Seil über die Rolle von einer Palette auf der anderen Fläche ({dR}° Neigung) im Gleichgewicht gehalten. Rollkufen unter den Paletten machen die Reibung vernachlässigbar. Welche Masse hat die zweite Palette, in kg? " + SN4)),
      },
      { // k5 iki robot, laboratuvar rampası
        vars: VO4([12, 24, 36]), where: WO4, answer: "m2", distractors: DO4, steps: SO4, figure: fO4("robot", "robot", 0.75),
        text: X((w) => w("Bir robotik yarışmasında frenleri kapalı iki robot, üçgen bir platformun iki yüzünde tekerlekleri serbestçe dönerken iple birbirine bağlı duruyor; ip, tepedeki sürtünmesiz makaradan geçiyor. Eğimi {dL}° olan yüzdeki robotun kütlesi {m1} kg'dır. Sürtünme önemsizdir ve robotlar dengededir. Eğimi {dR}° olan yüzdeki robotun kütlesi kaç kg'dır? " + SN4,
          "At a robotics contest two robots with their brakes released stand on the two faces of a triangular platform, their wheels turning freely, tied together by a rope over a frictionless pulley at the top. The robot on the face inclined at {dL}° has mass {m1} kg. Friction is negligible and the robots are in equilibrium. What is the mass of the robot on the face inclined at {dR}°, in kg? " + SN4en,
          "Bei einem Robotikwettbewerb stehen zwei Roboter mit gelösten Bremsen auf den beiden Seiten einer dreieckigen Plattform, ihre Räder drehen frei; sie sind durch ein Seil über eine reibungsfreie Rolle an der Spitze verbunden. Der Roboter auf der Seite mit {dL}° Neigung hat die Masse {m1} kg. Reibung ist vernachlässigbar, die Roboter sind im Gleichgewicht. Welche Masse hat der Roboter auf der Seite mit {dR}° Neigung, in kg? " + SN4)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-egik-makara" (12 | vektör | orta): sürtünmesiz eğik düzlemdeki cisim, tepedeki makaradan asılı yüke bağlı
  // =====================================================================================
  // o: {deg, ad, k, tur (asılı yük türü), e1 (eğikteki cisim yazısı), e2 (asılı yük yazısı), mu}
  const egikMakara = (f, o) => {
    const s = f.svg(340, 196), L = o.deg === 37 ? 176 : 98, xt = 236, x0 = xt - L, yb = 178;
    const E = { x: x0, yb, L, aci: o.deg, yon: 1, aciEt: o.deg + "°", zemin: true };
    s.add(f.egikDuzlem(E));
    const a = o.deg * RAD, ux = Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = -Math.cos(a), k = o.k || 0.85;
    const yt = yb - L * Math.tan(a), pr = 9, pcx = xt + 6, pcy = yt - 10;
    s.add(f.line(xt, yt, pcx, pcy), f.makara(pcx, pcy, pr));
    const [px, py] = f.egikNokta(E, 0.45), cx = px + nx * 13 * k, cy = py + ny * 13 * k;
    s.add(f.simgeBuyuk(o.ad, cx, cy, k, -o.deg));
    s.add(f.line(cx + ux * 20 * k, cy + uy * 20 * k, pcx + pr * nx, pcy + pr * ny));
    const hx = pcx + pr, hy = Math.min(pcy + 64, yb - 50);
    s.add(f.line(hx, pcy, hx, hy), yuk(f, o.tur, hx, hy));
    s.add(H(f, cx - 22, cy - 26, o.e1, { a: "end" }), H(f, hx + 24, hy + 18, o.e2, { a: "start" }));
    if (o.mu) s.add(H(f, px + ux * 34 - nx * 14, py + uy * 34 - ny * 14 + 6, o.mu, { cls: "mut", a: "start" }));
    return s;
  };
  const SO5 = X((w) => [
    w("Asılı yük dengede olduğundan ipteki gerilme T = M·g'dir; makara sürtünmesiz olduğundan bu gerilme eğik düzlemdeki cisme de aynen iletilir.",
      "The hanging load is in equilibrium, so the rope tension is T = M·g; the pulley is frictionless, so the same tension acts on the body on the incline.",
      "Die hängende Last ist im Gleichgewicht, daher ist die Seilkraft T = M·g; die Rolle ist reibungsfrei, also wirkt dieselbe Seilkraft auf den Körper auf der Schräge."),
    w("Eğime paralel denge: T = m·g·sin {deg}° → M = m·sin {deg}° = {m}·{s} = {M} kg.", "Equilibrium along the slope: T = m·g·sin {deg}° → M = m·sin {deg}° = {m}·{s} = {M} kg.", "Gleichgewicht entlang der Schräge: T = m·g·sin {deg}° → M = m·sin {deg}° = {m}·{s} = {M} kg.")]);
  const SO5b = X((w) => [
    w("Asılı yük dengede olduğundan ipteki gerilme T = M·g = {=10*M} N'dur; bu gerilme makaradan eğik düzlemdeki cisme aynen iletilir.",
      "The hanging load is in equilibrium, so the rope tension is T = M·g = {=10*M} N; the pulley passes it on unchanged to the body on the incline.",
      "Die hängende Last ist im Gleichgewicht, daher ist die Seilkraft T = M·g = {=10*M} N; die Rolle überträgt sie unverändert auf den Körper auf der Schräge."),
    w("Eğime paralel denge: m·g·sin {deg}° = T → m = M / sin {deg}° = {M} / {s} = {m} kg.", "Equilibrium along the slope: m·g·sin {deg}° = T → m = M / sin {deg}° = {M} / {s} = {m} kg.", "Gleichgewicht entlang der Schräge: m·g·sin {deg}° = T → m = M / sin {deg}° = {M} / {s} = {m} kg.")]);
  const DO5 = ["m * c", "m", "m / s", "m * s / c"], DO5b = ["M * s", "M", "M / c", "M * c / s"];
  const VO5 = (ms) => ({ m: { values: ms }, ...AC, M: "m * s" }), VO5b = (Ms) => ({ M: { values: Ms }, ...AC, m: "M / s" });
  const WO5 = [isInt("M"), ...dist(["M", ...DO5])], WO5b = [isInt("m"), ...dist(["m", ...DO5b])];
  const fO5 = (ad, k, tur, sor) => (v, f) => egikMakara(f, { deg: v.deg, ad, k, tur, e1: sor ? "m = ?" : "m = " + f.n(v.m) + " kg", e2: sor ? "M = " + f.n(v.M) + " kg" : "M = ?" });
  QB.add({
    id: "fiz12-vektor-egik-makara-asili-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p2-egik-makara", unit: "kg", decimals: 0,
    scenarios: [
      { // k1 sandık + kum kovası
        vars: VO5([10, 20, 30, 40, 50]), where: WO5, answer: "M", distractors: DO5, steps: SO5, figure: fO5("crate", 0.85, "kova", false),
        text: X((w) => w("Eğimi {deg}° olan sürtünmesiz bir rampadaki {m} kg kütleli sandık, rampanın tepesindeki sürtünmesiz makaradan geçen bir iple, düşey olarak asılı duran içi kum dolu bir kovaya bağlı. Sistem dengede olduğuna göre kum dolu kovanın kütlesi M kaç kg'dır? (sin {deg}° = {s}; cos {deg}° = {c})",
          "A crate of mass {m} kg on a frictionless ramp inclined at {deg}° is tied, by a rope over a frictionless pulley at the top of the ramp, to a hanging bucket full of sand. The system is in equilibrium. What is the mass M of the bucket of sand, in kg? (sin {deg}° = {s}; cos {deg}° = {c})",
          "Eine Kiste der Masse {m} kg auf einer reibungsfreien Rampe mit {deg}° Neigung ist über ein Seil über eine reibungsfreie Rolle oben an der Rampe mit einem hängenden, mit Sand gefüllten Eimer verbunden. Das System ist im Gleichgewicht. Welche Masse M hat der Eimer mit Sand, in kg? (sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k2 maden vagonu + karşı ağırlık
        vars: VO5([200, 300, 400, 500]), where: WO5, answer: "M", distractors: DO5, steps: SO5, figure: fO5("wagon", 0.85, "kutu", false),
        text: X((w) => w("Eski bir maden ocağında {m} kg kütleli bir vagon, {deg}° eğimli bir rayda duruyor. Vagon, rayın tepesindeki sürtünmesiz bir makaradan geçen çelik halatla düşey bir kuyuda asılı karşı ağırlığa bağlı. Tekerleklerdeki sürtünme önemsizdir. Vagon dengede kaldığına göre karşı ağırlığın kütlesi kaç kg'dır? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In an old mine a wagon of mass {m} kg stands on a track inclined at {deg}°. A steel cable over a frictionless pulley at the top of the track links it to a counterweight hanging in a vertical shaft. Friction at the wheels is negligible. The wagon stays in equilibrium. What is the mass of the counterweight, in kg? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In einem alten Bergwerk steht ein Förderwagen der Masse {m} kg auf einem Gleis mit {deg}° Neigung. Ein Stahlseil über eine reibungsfreie Rolle oben am Gleis verbindet ihn mit einem Gegengewicht, das in einem senkrechten Schacht hängt. Die Reibung an den Rädern ist vernachlässigbar. Der Wagen bleibt im Gleichgewicht. Welche Masse hat das Gegengewicht, in kg? (sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k3 kızak + su bidonu
        vars: VO5([15, 20, 25, 30, 35]), where: WO5, answer: "M", distractors: DO5, steps: SO5, figure: fO5("sled", 0.95, "kova", false),
        text: X((w) => w("Kayak merkezinde {m} kg kütleli yüklü bir kızak, {deg}° eğimli buzlu bir yamaçta duruyor. Kızak, yamacın kenarındaki sürtünmesiz makaradan geçen iple boşlukta asılı bir su bidonuna bağlı. Buzdaki sürtünme önemsizdir. Kızak hareketsiz kaldığına göre su bidonunun kütlesi kaç kg'dır? (sin {deg}° = {s}; cos {deg}° = {c})",
          "At a ski resort a loaded sled of mass {m} kg rests on an icy slope inclined at {deg}°. It is tied, by a rope over a frictionless pulley at the edge of the slope, to a water can hanging freely. Friction on the ice is negligible. The sled stays at rest. What is the mass of the water can, in kg? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In einem Skigebiet steht ein beladener Schlitten der Masse {m} kg auf einem vereisten Hang mit {deg}° Neigung. Ein Seil über eine reibungsfreie Rolle am Hangrand verbindet ihn mit einem frei hängenden Wasserkanister. Reibung auf dem Eis ist vernachlässigbar. Der Schlitten bleibt in Ruhe. Welche Masse hat der Wasserkanister, in kg? (sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k4 test arabası, kütle sorulur
        vars: VO5b([12, 24, 36, 48]), where: WO5b, answer: "m", distractors: DO5b, steps: SO5b, figure: fO5("cart", 0.85, "gulle", true),
        text: X((w) => w("Bir fizik laboratuvarında tekerlekli bir test arabası, {deg}° eğimli sürtünmesiz bir rayda duruyor. Arabaya bağlı ip, rayın ucundaki sürtünmesiz makaradan geçiyor ve ucunda {M} kg kütleli bir demir gülle asılı. Araba dengede olduğuna göre arabanın kütlesi kaç kg'dır? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In a physics lab a wheeled test cart stands on a frictionless track inclined at {deg}°. The string tied to the cart passes over a frictionless pulley at the end of the track, and an iron ball of mass {M} kg hangs from it. The cart is in equilibrium. What is the mass of the cart, in kg? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In einem Physiklabor steht ein Testwagen auf einer reibungsfreien Schiene mit {deg}° Neigung. Die am Wagen befestigte Schnur läuft über eine reibungsfreie Rolle am Schienenende; daran hängt eine Eisenkugel der Masse {M} kg. Der Wagen ist im Gleichgewicht. Welche Masse hat der Wagen, in kg? (sin {deg}° = {s}; cos {deg}° = {c})")),
      },
      { // k5 kızakta tekne, karşı ağırlık bilinir
        vars: VO5b([120, 240, 360, 480]), where: WO5b, answer: "m", distractors: DO5b, steps: SO5b, figure: fO5("boat", 0.85, "kutu", true),
        text: X((w) => w("Bir tersanede bir tekne, {deg}° eğimli kızak yolunda tekerlekli bir arabanın üzerinde duruyor. Arabaya bağlı halat, yolun tepesindeki sürtünmesiz makaradan geçip {M} kg kütleli asılı bir beton bloğa bağlı. Sürtünme önemsizdir. Sistem dengede olduğuna göre tekne ile arabanın toplam kütlesi kaç kg'dır? (sin {deg}° = {s}; cos {deg}° = {c})",
          "At a shipyard a boat sits on a wheeled cradle on a slipway inclined at {deg}°. The cable tied to the cradle passes over a frictionless pulley at the top of the slipway and holds a hanging concrete block of mass {M} kg. Friction is negligible. The system is in equilibrium. What is the total mass of the boat and cradle, in kg? (sin {deg}° = {s}; cos {deg}° = {c})",
          "In einer Werft steht ein Boot auf einem Rollwagen auf einer Slipanlage mit {deg}° Neigung. Das am Rollwagen befestigte Seil läuft über eine reibungsfreie Rolle oben an der Anlage und hält einen hängenden Betonblock der Masse {M} kg. Reibung ist vernachlässigbar. Das System ist im Gleichgewicht. Wie groß ist die Gesamtmasse von Boot und Rollwagen, in kg? (sin {deg}° = {s}; cos {deg}° = {c})")),
      },
    ],
  });

  // İki iple asılı yük. o: {aL, aR (düşeyle açılar), etL, etR, ipL, ipR, tur, G, alt, tabela, ky, dik (true: 90° işareti), dim (açıklık yazısı)}
  const asili = (f, o) => {
    const s = f.svg(340, 206), cx = 170, ty = o.dim ? 40 : 24, ky = o.ky || ty + 76, h = ky - ty;
    const xL = cx - h * Math.tan(o.aL * RAD), xR = cx + h * Math.tan(o.aR * RAD);
    s.add(f.tavan(Math.min(xL, cx - 40) - 16, Math.max(xR, cx + 40) + 16, ty));
    if (o.dim) s.add(f.dimH(xL, xR, 12, o.dim));
    s.add(f.line(xL, ty, cx, ky), f.line(cx, ky, xR, ty), f.dot(cx, ky, 2.5));
    if (o.etL) s.add(f.dashed(cx, ky, cx, ty + 6), H(f, cx - 13, ky - 36, o.etL, { size: 11, a: "end" }), H(f, cx + 13, ky - 36, o.etR, { size: 11, a: "start" }));
    if (o.dik) { const u = [(xL - cx) / Math.hypot(xL - cx, ty - ky), (ty - ky) / Math.hypot(xL - cx, ty - ky)], v = [(xR - cx) / Math.hypot(xR - cx, ty - ky), (ty - ky) / Math.hypot(xR - cx, ty - ky)], q = 11;
      s.add(f.path(`M${cx + u[0] * q},${ky + u[1] * q} L${cx + (u[0] + v[0]) * q},${ky + (u[1] + v[1]) * q} L${cx + v[0] * q},${ky + v[1] * q}`, "thin")); }
    if (o.ipL) s.add(H(f, (xL + cx) / 2 - 14, (ty + ky) / 2 + 8, o.ipL, { cls: "acc", a: "end" }));
    if (o.ipR) s.add(H(f, (xR + cx) / 2 + 14, (ty + ky) / 2 + 8, o.ipR, { cls: "acc", a: "start" }));
    s.add(f.line(cx, ky, cx, ky + 12), yuk(f, o.tur, cx, ky + 12, o.tabela));
    if (o.G) s.add(H(f, cx + 44, ky + 32, o.G, { a: "start" }));
    if (o.alt) s.add(H(f, 170, 200, o.alt, { cls: "mut" }));
    return s;
  };

  // =====================================================================================
  // Aile "v12p1-simetrik-ip" (12 | vektör | orta): eşit uzunlukta iki ip; açı, ip uzunluğu ve açıklıktan bulunur
  // =====================================================================================
  const VO6 = (Ws, us) => ({ q: { values: [1, 2] }, dU: "pick(q, 3, 4)", hU: "pick(q, 4, 3)", u: { values: us }, L: "5 * u", D: "2 * dU * u", W: { values: Ws }, T: "W * 5 / (2 * hU)" });
  const DO6 = ["W / 2", "W * 5 / (2 * dU)", "W * 5 / hU", "W * hU / 10"];
  const WO6 = [isInt("T"), ...dist(["T", ...DO6])];
  const SO6 = X((w) => [
    w("Düğüm iki tutturma noktasının tam ortasının altındadır. Düşey uzaklık h = √(L² − (D/2)²) = √({L}² − {=D/2}²) = {=hU*u} cm; ipin düşeyle yaptığı açı için cos α = h / L = {=hU*u} / {L} = {=hU/5}.",
      "The knot lies directly below the midpoint of the two fixing points. Vertical distance h = √(L² − (D/2)²) = √({L}² − {=D/2}²) = {=hU*u} cm; for the angle of each rope with the vertical, cos α = h / L = {=hU*u} / {L} = {=hU/5}.",
      "Der Knoten liegt genau unter der Mitte der beiden Befestigungspunkte. Senkrechter Abstand h = √(L² − (D/2)²) = √({L}² − {=D/2}²) = {=hU*u} cm; für den Winkel jedes Seils mit der Senkrechten gilt cos α = h / L = {=hU*u} / {L} = {=hU/5}."),
    w("Düşey denge: 2·T·cos α = G → T = {W} / (2·{=hU/5}) = {T} N.", "Vertical equilibrium: 2·T·cos α = G → T = {W} / (2·{=hU/5}) = {T} N.", "Senkrechtes Gleichgewicht: 2·T·cos α = G → T = {W} / (2·{=hU/5}) = {T} N.")]);
  const fO6 = (tur, tabela) => (v, f) => asili(f, { aL: Math.atan(v.dU / v.hU) / RAD, aR: Math.atan(v.dU / v.hU) / RAD, ky: 40 + v.hU * 22, tur, tabela, ipL: f.n(v.L) + " cm", ipR: f.n(v.L) + " cm", dim: f.n(v.D) + " cm", G: "G = " + f.n(v.W) + " N" });
  QB.add({
    id: "fiz12-vektor-ip-uzunluk-gerilme-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p1-simetrik-ip", unit: "N", decimals: 0,
    scenarios: [
      { // k1 balkon altında tabela
        vars: VO6([48, 72, 96, 120], [10, 20, 30]), where: WO6, answer: "T", distractors: DO6, steps: SO6, figure: fO6("tabela", ["KAFE", "CAFE", "CAFÉ"]),
        text: X((w) => w("{W} N ağırlığındaki bir kafe tabelası, bir balkonun altındaki aralarında {D} cm olan iki kancaya, her biri {L} cm uzunluğundaki iki zincirle asılmıştır. Zincirler tabelanın ortasındaki tek bir halkada birleşiyor ve sistem dengede. Her bir zincirdeki gerilme kuvveti kaç N'dur?",
          "A café sign of weight {W} N hangs from two hooks {D} cm apart under a balcony, by two chains each {L} cm long. The chains meet at a single ring above the middle of the sign and the system is in equilibrium. What is the tension in each chain, in N?",
          "Ein Café-Schild mit der Gewichtskraft {W} N hängt an zwei Haken unter einem Balkon, die {D} cm voneinander entfernt sind, an zwei je {L} cm langen Ketten. Die Ketten treffen sich in einem einzigen Ring über der Mitte des Schilds; das System ist im Gleichgewicht. Wie groß ist die Kraft in jeder Kette, in N?")),
      },
      { // k2 iki dal arasında kuş yemliği
        vars: VO6([24, 48, 72], [10, 20]), where: WO6, answer: "T", distractors: DO6, steps: SO6, figure: fO6("yemlik"),
        text: X((w) => w("Bahçedeki {W} N ağırlığında bir kuş yemliği, yatay bir pergolanın kirişine aralarında {D} cm bulunan iki noktadan bağlanmış, her biri {L} cm uzunluğundaki iki iple asılı duruyor. İpler yemliğin askı halkasında birleşiyor. Her bir ipteki gerilme kuvveti kaç N'dur?",
          "A bird feeder of weight {W} N in the garden hangs by two ropes, each {L} cm long, tied to a horizontal pergola beam at two points {D} cm apart. The ropes meet at the feeder's hanging ring. What is the tension in each rope, in N?",
          "Ein Vogelfutterhaus mit der Gewichtskraft {W} N hängt im Garten an zwei je {L} cm langen Seilen, die an einem waagerechten Pergolabalken an zwei {D} cm voneinander entfernten Punkten befestigt sind. Die Seile treffen sich im Aufhängering. Wie groß ist die Kraft in jedem Seil, in N?")),
      },
      { // k3 boks torbası
        vars: VO6([240, 360, 480], [20, 30, 40]), where: WO6, answer: "T", distractors: DO6, steps: SO6, figure: fO6("torba"),
        text: X((w) => w("Bir spor salonunda {W} N ağırlığındaki bir boks torbası, tavandaki aralarında {D} cm bulunan iki çelik kancaya, her biri {L} cm uzunluğunda iki zincirle asılmıştır. Zincirler torbanın tepesindeki halkada birleşiyor ve torba durgun. Her bir zincirdeki gerilme kuvveti kaç N'dur?",
          "In a gym a punching bag of weight {W} N hangs from two steel hooks in the ceiling {D} cm apart, by two chains each {L} cm long. The chains meet at the ring on top of the bag, which is at rest. What is the tension in each chain, in N?",
          "In einem Fitnessstudio hängt ein Boxsack mit der Gewichtskraft {W} N an zwei Stahlhaken in der Decke, die {D} cm voneinander entfernt sind, an zwei je {L} cm langen Ketten. Die Ketten treffen sich im Ring oben am Sack, der in Ruhe ist. Wie groß ist die Kraft in jeder Kette, in N?")),
      },
      { // k4 konser salonunda hoparlör
        vars: VO6([120, 240, 360], [40, 60, 80]), where: WO6, answer: "T", distractors: DO6, steps: SO6, figure: fO6("hoparlor"),
        text: X((w) => w("Bir konser salonunda {W} N ağırlığındaki bir hoparlör, tavan iskeletinde aralarında {D} cm olan iki noktaya bağlı, her biri {L} cm uzunluğundaki iki çelik halatla asılıdır. Halatlar hoparlörün üstündeki tek bir askı noktasında birleşiyor. Her bir halattaki gerilme kuvveti kaç N'dur?",
          "In a concert hall a loudspeaker of weight {W} N hangs by two steel cables, each {L} cm long, fixed to the ceiling truss at two points {D} cm apart. The cables meet at a single hanging point above the loudspeaker. What is the tension in each cable, in N?",
          "In einem Konzertsaal hängt ein Lautsprecher mit der Gewichtskraft {W} N an zwei je {L} cm langen Stahlseilen, die am Deckentragwerk an zwei {D} cm voneinander entfernten Punkten befestigt sind. Die Seile treffen sich in einem Aufhängepunkt über dem Lautsprecher. Wie groß ist die Kraft in jedem Seil, in N?")),
      },
      { // k5 çardakta saksı
        vars: VO6([48, 72, 96], [10, 15, 20]), where: WO6, answer: "T", distractors: DO6, steps: SO6, figure: fO6("saksi"),
        text: X((w) => w("Bir çardakta {W} N ağırlığındaki asma saksı, çatı kirişinde aralarında {D} cm bulunan iki kancaya bağlı, her biri {L} cm uzunluğundaki iki iple asılmıştır. İpler saksının askısında birleşiyor ve saksı dengede. Her bir ipteki gerilme kuvveti kaç N'dur?",
          "In a gazebo a hanging flower pot of weight {W} N hangs by two ropes, each {L} cm long, tied to two hooks on the roof beam {D} cm apart. The ropes meet at the pot's hanger and the pot is in equilibrium. What is the tension in each rope, in N?",
          "In einer Laube hängt eine Blumenampel mit der Gewichtskraft {W} N an zwei je {L} cm langen Seilen, die an zwei {D} cm voneinander entfernten Haken am Dachbalken befestigt sind. Die Seile treffen sich am Aufhänger der Ampel, die im Gleichgewicht ist. Wie groß ist die Kraft in jedem Seil, in N?")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-yatay-itme" (12 | vektör | orta): yatay kuvvetle kenara çekilen asılı yükte ip gerilmesi
  // =====================================================================================
  // Tek ip + düğümde yatay kuvvet. o: {deg (çizim açısı), aEt (açı yazısı), tur, G, Fet, Tet, L, dimD (yatay sapma yazısı), dimL}
  const tekIp = (f, o) => {
    const s = f.svg(340, 206), ax = 104, ay = 22, L = o.L || 112, px = ax + L * Math.sin(o.deg * RAD), py = ay + L * Math.cos(o.deg * RAD);
    s.add(f.tavan(64, 154, ay), f.line(ax, ay, px, py), f.dashed(ax, ay, ax, py + 4), f.dot(px, py, 2.5));
    if (o.aEt) s.add(H(f, ax + 8, ay + 40, o.aEt, { size: 11, a: "start" }));
    if (o.Tet) s.add(H(f, (ax + px) / 2 + 12, (ay + py) / 2 - 6, o.Tet, { cls: "acc", a: "start" }));
    s.add(f.line(px, py, px, py + 12), yuk(f, o.tur, px, py + 12));
    s.add(f.arrow(px + 2, py, px + 62, py, "acc", 8), H(f, px + 46, py - 13, o.Fet, { cls: "acc" }));
    if (o.dimD) s.add(f.dimH(ax, px, py + 66, o.dimD, true));
    if (o.G) s.add(H(f, px - 30, py + 34, o.G, { a: "end" }));
    return s;
  };
  const VO7 = (ks, lim) => ({ p: { values: [1, 2, 3, 4, 5, 6] }, k: { values: ks }, W: "k * pick(p, 4, 3, 12, 15, 24, 8)", F: "k * pick(p, 3, 4, 5, 8, 7, 15)", T: "sqrt(W * W + F * F)" });
  const DO7 = ["W + F", "abs(W - F)", "max(W, F)", "(W + F) / 2"];
  const WO7 = (lo, hi) => [isInt("T"), `W >= ${lo}`, `W <= ${hi}`, ...dist(["T", ...DO7])];
  const SO7 = (u) => X((w) => [
    w("Düğüm noktasında üç kuvvet dengededir: ağırlık G (düşey), yatay F ve ip gerilmesi T. Bu durumda T, birbirine dik G ve F kuvvetlerinin bileşkesine eşit ve zıt yönlüdür.",
      "Three forces balance at the knot: weight G (vertical), the horizontal F and the rope tension T. So T equals, and is opposite to, the resultant of the perpendicular forces G and F.",
      "Am Knoten sind drei Kräfte im Gleichgewicht: Gewichtskraft G (senkrecht), waagerechte Kraft F und Seilkraft T. T ist also so groß wie die Resultierende der zueinander senkrechten Kräfte G und F und ihr entgegengesetzt."),
    w("T = √(G² + F²) = √({W}² + {F}²) = {T} " + u + ".", "T = √(G² + F²) = √({W}² + {F}²) = {T} " + u + ".", "T = √(G² + F²) = √({W}² + {F}²) = {T} " + u + ".")]);
  const fO7 = (tur, u) => (v, f) => tekIp(f, { deg: Math.atan(v.F / v.W) / RAD, aEt: "θ", tur, G: "G = " + f.n(v.W) + " " + u, Fet: "F = " + f.n(v.F) + " " + u, Tet: "T = ?" });
  QB.add({
    id: "fiz12-vektor-yatay-cekme-ip-gerilme-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p1-yatay-itme", unit: "N", decimals: 0,
    scenarios: [
      { // k1 rüzgârda tabela
        vars: VO7([5, 10, 20]), where: WO7(20, 240), answer: "T", distractors: DO7, steps: SO7("N"), figure: fO7("tabela", "N"),
        text: X((w) => w("Bir dükkânın önünde tek bir zincirle asılı {W} N ağırlığındaki tabelaya, rüzgâr {F} N büyüklüğünde yatay bir kuvvet uyguluyor; tabela zincir düşeyden bir miktar ayrılmış hâlde dengede duruyor. Zincirdeki gerilme kuvveti kaç N'dur?",
          "In front of a shop a sign of weight {W} N hangs from a single chain. The wind pushes it with a horizontal force of {F} N, and the sign rests in equilibrium with the chain tilted away from the vertical. What is the tension in the chain, in N?",
          "Vor einem Laden hängt ein Schild mit der Gewichtskraft {W} N an einer einzigen Kette. Der Wind drückt mit einer waagerechten Kraft von {F} N dagegen; das Schild ist im Gleichgewicht, die Kette ist aus der Senkrechten ausgelenkt. Wie groß ist die Kraft in der Kette, in N?")),
      },
      { // k2 vinçte asılı yük, yatay kılavuz halat
        vars: VO7([1, 2, 3]), where: WO7(3, 72), answer: "T", distractors: DO7, steps: SO7("kN"), figure: fO7("kutu", "kN"), unit: "kN",
        text: X((w) => w("Bir inşaatta vinç halatına asılı {W} kN ağırlığındaki bir yük, yerdeki bir işçinin kılavuz halatla uyguladığı {F} kN büyüklüğünde yatay kuvvetle kenara çekilmiş ve dengede tutuluyor. Vinç halatındaki gerilme kuvveti kaç kN'dur?",
          "On a building site a load of weight {W} kN hangs from a crane cable. A worker uses a guide rope to pull it sideways with a horizontal force of {F} kN and holds it in equilibrium. What is the tension in the crane cable, in kN?",
          "Auf einer Baustelle hängt eine Last mit der Gewichtskraft {W} kN am Kranseil. Ein Arbeiter zieht sie mit einem Führungsseil mit einer waagerechten Kraft von {F} kN zur Seite und hält sie im Gleichgewicht. Wie groß ist die Kraft im Kranseil, in kN?")),
      },
      { // k3 salıncakta çocuk
        vars: VO7([20, 25, 30, 100]), where: WO7(300, 500), answer: "T", distractors: DO7, steps: SO7("N"), figure: fO7("insan", "N"),
        text: X((w) => w("Salıncakta oturan ve salıncakla birlikte ağırlığı {W} N olan bir çocuğu, annesi {F} N büyüklüğünde yatay bir kuvvetle geride tutuyor. Salıncağın iki zinciri aynı düzlemde ve birlikte tek bir ip gibi davranıyor. Zincirlerin çocuğa uyguladığı toplam kuvvet kaç N'dur?",
          "A child sitting on a swing, with a combined weight of {W} N together with the seat, is held back by a parent with a horizontal force of {F} N. The two chains of the swing lie in the same plane and act together like a single rope. What total force do the chains exert, in N?",
          "Ein Kind sitzt auf einer Schaukel; zusammen mit dem Sitz beträgt die Gewichtskraft {W} N. Ein Elternteil hält es mit einer waagerechten Kraft von {F} N zurück. Die zwei Ketten der Schaukel liegen in einer Ebene und wirken gemeinsam wie ein einziges Seil. Welche Gesamtkraft üben die Ketten aus, in N?")),
      },
      { // k4 kuyu kovası
        vars: VO7([5, 10]), where: WO7(40, 240), answer: "T", distractors: DO7, steps: SO7("N"), figure: fO7("kova", "N"),
        text: X((w) => w("Bir kuyunun çıkrığından sarkan iple {W} N ağırlığında su dolu bir kova çekilmiş. Bir kişi, kovayı kuyu ağzının kenarına almak için kovaya {F} N büyüklüğünde yatay bir kuvvet uygulayarak onu dengede tutuyor. İpteki gerilme kuvveti kaç N'dur?",
          "A bucket full of water, of weight {W} N, has been hoisted on the rope of a well's windlass. To bring it over the rim, a person holds it in equilibrium by pulling it with a horizontal force of {F} N. What is the tension in the rope, in N?",
          "Ein mit Wasser gefüllter Eimer mit der Gewichtskraft {W} N ist am Seil einer Brunnenwinde hochgezogen. Um ihn an den Brunnenrand zu holen, hält eine Person ihn mit einer waagerechten Kraft von {F} N im Gleichgewicht. Wie groß ist die Kraft im Seil, in N?")),
      },
      { // k5 laboratuvar: dinamometreyle yatay çekilen sarkaç
        vars: VO7([1, 2]), where: WO7(3, 48), answer: "T", distractors: DO7, steps: SO7("N"), figure: fO7("gulle", "N"),
        text: X((w) => w("Bir laboratuvar deneyinde ipe asılı {W} N ağırlığındaki metal bir kürecik, yatay tutulan bir dinamometreyle yana çekiliyor; dinamometre {F} N gösterirken kürecik dengede. İpteki gerilme kuvveti kaç N'dur?",
          "In a lab experiment a small metal sphere of weight {W} N hanging on a string is pulled sideways by a spring balance held horizontally. The balance reads {F} N while the sphere is in equilibrium. What is the tension in the string, in N?",
          "In einem Laborversuch wird eine an einem Faden hängende kleine Metallkugel mit der Gewichtskraft {W} N mit einem waagerecht gehaltenen Federkraftmesser zur Seite gezogen. Der Kraftmesser zeigt {F} N, die Kugel ist im Gleichgewicht. Wie groß ist die Kraft im Faden, in N?")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-dik-ipler" (12 | vektör | orta): birbirine dik iki ipteki gerilmelerden yükün kütlesi
  // =====================================================================================
  const VO8 = (js) => ({ b: { values: [1, 2] }, aL: "pick(b, 37, 53)", aR: "pick(b, 53, 37)", j: { values: js }, W: "10 * j", T1: "W * pick(b, 0.8, 0.6)", T2: "W * pick(b, 0.6, 0.8)", m: "j" });
  const DO8 = ["(T1 + T2) / 10", "max(T1, T2) / 10", "sqrt(T1 * T1 + T2 * T2)", "abs(T1 - T2) / 10"];
  const WO8 = [isInt("T1"), isInt("T2"), ...dist(["m", ...DO8])];
  const SO8 = X((w) => [
    w("İpler arasındaki açı 90° olduğundan iki gerilme birbirine diktir. Düğüm dengede olduğundan bunların bileşkesi yükün ağırlığına eşittir: G = √(T₁² + T₂²) = √({T1}² + {T2}²) = {W} N.",
      "The ropes are 90° apart, so the two tensions are perpendicular. The knot is in equilibrium, so their resultant equals the weight of the load: G = √(T₁² + T₂²) = √({T1}² + {T2}²) = {W} N.",
      "Die Seile stehen unter 90° zueinander, also sind die beiden Seilkräfte senkrecht. Der Knoten ist im Gleichgewicht, also ist ihre Resultierende gleich der Gewichtskraft: G = √(T₁² + T₂²) = √({T1}² + {T2}²) = {W} N."),
    w("m = G / g = {W} / 10 = {m} kg.", "m = G / g = {W} / 10 = {m} kg.", "m = G / g = {W} / 10 = {m} kg.")]);
  const fO8 = (tur) => (v, f) => asili(f, { aL: v.aL, aR: v.aR, dik: true, tur, ipL: "T₁ = " + f.n(v.T1) + " N", ipR: "T₂ = " + f.n(v.T2) + " N", G: "m = ?" });
  const DK = ["İpler arasındaki açı 90°'dir; g = 10 m/s².", "The angle between the ropes is 90°; g = 10 m/s².", "Der Winkel zwischen den Seilen beträgt 90°; g = 10 m/s²."];
  QB.add({
    id: "fiz12-vektor-dik-ip-kutle-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p2-dik-ipler", unit: "kg", decimals: 0,
    scenarios: [
      { // k1 avize
        vars: VO8([5, 10, 15, 20, 25]), where: WO8, answer: "m", distractors: DO8, steps: SO8, figure: fO8("avize"),
        text: X((w) => w("Bir salonun tavanına bağlı iki iple asılı bir avize dengede duruyor. İplerdeki gerilmeler {T1} N ve {T2} N olarak ölçülüyor. Avizenin kütlesi kaç kg'dır? (" + DK[0] + ")",
          "A chandelier hangs in equilibrium from two ropes tied to the ceiling of a hall. The tensions in the ropes are measured as {T1} N and {T2} N. What is the mass of the chandelier, in kg? (" + DK[1] + ")",
          "Ein Kronleuchter hängt im Gleichgewicht an zwei Seilen, die an der Decke eines Saals befestigt sind. Die Seilkräfte werden zu {T1} N und {T2} N gemessen. Welche Masse hat der Kronleuchter, in kg? (" + DK[2] + ")")),
      },
      { // k2 hoparlör, kuvvet ölçerli halatlar
        vars: VO8([10, 20, 30, 40, 50]), where: WO8, answer: "m", distractors: DO8, steps: SO8, figure: fO8("hoparlor"),
        text: X((w) => w("Bir açık hava sahnesinde bir hoparlör, iskeleye bağlı iki halatla asılıyor. Halatlara takılan kuvvet ölçerler {T1} N ve {T2} N gösteriyor. Hoparlörün kütlesi kaç kg'dır? (" + DK[0] + ")",
          "On an open-air stage a loudspeaker hangs from two cables tied to the scaffold. Force gauges fitted to the cables read {T1} N and {T2} N. What is the mass of the loudspeaker, in kg? (" + DK[1] + ")",
          "Auf einer Freilichtbühne hängt ein Lautsprecher an zwei am Gerüst befestigten Seilen. In die Seile eingebaute Kraftmesser zeigen {T1} N und {T2} N. Welche Masse hat der Lautsprecher, in kg? (" + DK[2] + ")")),
      },
      { // k3 saksı
        vars: VO8([3, 4, 5, 6, 8]), where: WO8, answer: "m", distractors: DO8, steps: SO8, figure: fO8("saksi"),
        text: X((w) => w("Bir sundurmada asma bir saksı, iki ayrı kancaya bağlı iki iple duruyor. İpteki gerilmeler {T1} N ve {T2} N'dur. Saksının (toprağı ve bitkisiyle birlikte) kütlesi kaç kg'dır? (" + DK[0] + ")",
          "Under a porch roof a hanging flower pot is held by two ropes tied to two separate hooks. The tensions in the ropes are {T1} N and {T2} N. What is the mass of the pot (with soil and plant), in kg? (" + DK[1] + ")",
          "Unter einem Vordach hängt eine Blumenampel an zwei Seilen, die an zwei getrennten Haken befestigt sind. Die Seilkräfte betragen {T1} N und {T2} N. Welche Masse hat die Ampel (mit Erde und Pflanze), in kg? (" + DK[2] + ")")),
      },
      { // k4 kuş kafesi
        vars: VO8([3, 4, 5, 6, 8]), where: WO8, answer: "m", distractors: DO8, steps: SO8, figure: fO8("kafes"),
        text: X((w) => w("Bir kuş kafesi, verandanın tavanındaki iki çiviye bağlı iki ince zincirle asılı. Zincirlerdeki gerilmeler {T1} N ve {T2} N olduğuna göre kafesin kütlesi kaç kg'dır? (Zincirler arasındaki açı 90°'dir; g = 10 m/s².)",
          "A bird cage hangs from two thin chains attached to two nails in the ceiling of a veranda. The tensions in the chains are {T1} N and {T2} N. What is the mass of the cage, in kg? (The angle between the chains is 90°; g = 10 m/s².)",
          "Ein Vogelkäfig hängt an zwei dünnen Ketten, die an zwei Nägeln in der Decke einer Veranda befestigt sind. Die Kettenkräfte betragen {T1} N und {T2} N. Welche Masse hat der Käfig, in kg? (Der Winkel zwischen den Ketten beträgt 90°; g = 10 m/s².)")),
      },
      { // k5 sahne spotu
        vars: VO8([5, 6, 8, 10, 12]), where: WO8, answer: "m", distractors: DO8, steps: SO8, figure: fO8("spot"),
        text: X((w) => w("Bir tiyatroda sahne spotu, ışık köprüsüne bağlı iki güvenlik teliyle asılmıştır. Tellerdeki gerilmeler {T1} N ve {T2} N, teller arasındaki açı 90°'dir. Spotun kütlesi kaç kg'dır? (g = 10 m/s²)",
          "In a theatre a stage spotlight hangs from two safety wires tied to the lighting bridge. The tensions in the wires are {T1} N and {T2} N, and the angle between the wires is 90°. What is the mass of the spotlight, in kg? (g = 10 m/s²)",
          "In einem Theater hängt ein Bühnenscheinwerfer an zwei an der Beleuchterbrücke befestigten Sicherungsseilen. Die Seilkräfte betragen {T1} N und {T2} N, der Winkel zwischen den Seilen ist 90°. Welche Masse hat der Scheinwerfer, in kg? (g = 10 m/s²)")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-izgara-eksik" (12 | vektör | orta): kareli düzlemde üç kuvvet verilir, dördüncü kuvvet bulunur
  // =====================================================================================
  // Bileşke (Sx, Sy) = F1 + F2 + F3; çizim 10×7 kare, başlangıç (5, 4): x ∈ [−5, 5], y ∈ [−3, 4].
  const VO9 = (ks) => ({ p: { values: [1, 2, 3, 4, 5, 6] }, Sx: "pick(p, 3, 4, -3, 4, 8, -6)", Sy: "pick(p, 4, 3, 4, -3, 6, 8)",
    a1: { values: [-4, -2, -1, 1, 2, 3, 5] }, b1: { values: [-3, -2, -1, 2, 3, 4] }, a2: { values: [-3, -1, 1, 2, 4] }, b2: { values: [-2, 1, 2, 3, 4] }, k: { values: ks },
    a3: "Sx - a1 - a2", b3: "Sy - b1 - b2", R: "k * sqrt(Sx * Sx + Sy * Sy)" });
  const DO9 = ["k * (abs(Sx) + abs(Sy))", "k * abs(Sx)", "k * abs(Sy)", "k * sqrt((Sx - a3) * (Sx - a3) + (Sy - b3) * (Sy - b3))"];
  const WO9 = ["abs(a3) <= 5", "b3 >= -3", "b3 <= 4", "a3 * a3 + b3 * b3 > 0", "a1 * b2 != a2 * b1", "a1 * b3 != a3 * b1", "a2 * b3 != a3 * b2", ...dist(["R", ...DO9])];
  const SO9 = X((w) => [
    w("Denge için F₁ + F₂ + F₃ + F₄ = 0 olmalıdır; F₄, ilk üç kuvvetin bileşkesine eşit büyüklükte ve zıt yöndedir. Kareleri sayın: F₁ = ({a1}, {b1}), F₂ = ({a2}, {b2}), F₃ = ({a3}, {b3}) → toplam ({Sx}, {Sy}) kare.",
      "For equilibrium F₁ + F₂ + F₃ + F₄ = 0, so F₄ has the magnitude of the resultant of the first three forces and points the opposite way. Count squares: F₁ = ({a1}, {b1}), F₂ = ({a2}, {b2}), F₃ = ({a3}, {b3}) → sum ({Sx}, {Sy}) squares.",
      "Im Gleichgewicht gilt F₁ + F₂ + F₃ + F₄ = 0; F₄ ist so groß wie die Resultierende der ersten drei Kräfte und ihr entgegengerichtet. Kästchen zählen: F₁ = ({a1}, {b1}), F₂ = ({a2}, {b2}), F₃ = ({a3}, {b3}) → Summe ({Sx}, {Sy}) Kästchen."),
    w("|F₄| = √({=Sx*Sx} + {=Sy*Sy}) = {=sqrt(Sx*Sx+Sy*Sy)} kare = {=sqrt(Sx*Sx+Sy*Sy)}·{k} N = {R} N.",
      "|F₄| = √({=Sx*Sx} + {=Sy*Sy}) = {=sqrt(Sx*Sx+Sy*Sy)} squares = {=sqrt(Sx*Sx+Sy*Sy)}·{k} N = {R} N.",
      "|F₄| = √({=Sx*Sx} + {=Sy*Sy}) = {=sqrt(Sx*Sx+Sy*Sy)} Kästchen = {=sqrt(Sx*Sx+Sy*Sy)}·{k} N = {R} N.")]);
  const fO9 = (ciz) => (v, f) => {
    const s = f.svg(340, 196), x0 = 64, y0 = 14, c = 22;
    s.add(f.vektorIzgara({ x: x0, y: y0, cols: 10, rows: 7, c, vektorler: [["F₁", 5, 4, v.a1, v.b1], ["F₂", 5, 4, v.a2, v.b2], ["F₃", 5, 4, v.a3, v.b3]], olcek: FC(f, "1 kare = " + v.k + " N", "1 square = " + v.k + " N", "1 Kästchen = " + v.k + " N") }));
    s.add(ciz(f, x0 + 5 * c, y0 + 4 * c));
    return s;
  };
  QB.add({
    id: "fiz12-vektor-izgara-dort-kuvvet-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p1-izgara-eksik", unit: "N", decimals: 0,
    scenarios: [
      { // k1 buz üstünde hokey diski, dört ip
        vars: VO9([1, 2, 3, 4, 5]), where: WO9, answer: "R", distractors: DO9, steps: SO9, figure: fO9((f, x, y) => f.circle(x, y, 6, "obj")),
        text: X((w) => w("Sürtünmesiz buz üzerinde duran bir hokey diskine dört ip bağlıdır. Üç ipin diske uyguladığı F₁, F₂ ve F₃ kuvvetleri, üstten görünüşü verilen kareli düzlemde gösterilmiştir (1 kare kenarı {k} N). Disk durgun kaldığına göre dördüncü ipin uyguladığı F₄ kuvvetinin büyüklüğü kaç N'dur?",
          "Four strings are tied to a hockey puck resting on frictionless ice. The forces F₁, F₂ and F₃ of three strings are drawn on the squared grid, seen from above (1 square side = {k} N). The puck stays at rest. What is the magnitude of the force F₄ of the fourth string, in N?",
          "An einem Puck auf reibungsfreiem Eis sind vier Schnüre befestigt. Die Kräfte F₁, F₂ und F₃ dreier Schnüre sind im Kästchenraster in Draufsicht gezeichnet (1 Kästchenseite = {k} N). Der Puck bleibt in Ruhe. Wie groß ist die Kraft F₄ der vierten Schnur in N?")),
      },
      { // k2 uzay istasyonunda kutu, dört itici
        vars: VO9([10, 20, 30, 40, 50]), where: WO9, answer: "R", distractors: DO9, steps: SO9, figure: fO9((f, x, y) => f.rect(x - 7, y - 7, 14, 14, "obj", 2)),
        text: X((w) => w("Uzay istasyonunda süzülen bir malzeme kutusunun dört küçük iticisi aynı düzlemde çalışıyor. Üç iticinin kutuya uyguladığı F₁, F₂ ve F₃ kuvvetleri kareli düzlemde verilmiştir (1 kare kenarı {k} N). Kutu sabit hızını değiştirmediğine göre dördüncü iticinin kuvveti kaç N'dur?",
          "A supply box floating in a space station has four small thrusters working in one plane. The forces F₁, F₂ and F₃ of three thrusters are given on the squared grid (1 square side = {k} N). The box keeps a constant velocity. What is the force of the fourth thruster, in N?",
          "Eine in einer Raumstation schwebende Versorgungskiste hat vier kleine Triebwerke, die in einer Ebene arbeiten. Die Kräfte F₁, F₂ und F₃ dreier Triebwerke sind im Kästchenraster gegeben (1 Kästchenseite = {k} N). Die Kiste behält ihre Geschwindigkeit bei. Wie groß ist die Kraft des vierten Triebwerks in N?")),
      },
      { // k3 dört yönlü halat çekme
        vars: VO9([20, 40, 60, 80, 100]), where: WO9, answer: "R", distractors: DO9, steps: SO9, figure: fO9((f, x, y) => f.circle(x, y, 8, "obj") + f.circle(x, y, 4)),
        text: X((w) => w("Dört yönlü bir halat çekme oyununda dört halat ortadaki bir halkaya bağlı. Üç oyuncunun halkaya uyguladığı yatay F₁, F₂ ve F₃ kuvvetleri üstten görünüşte kareli düzlemde gösterilmiştir (1 kare kenarı {k} N). Halka kımıldamadığına göre dördüncü oyuncunun uyguladığı kuvvet kaç N'dur?",
          "In a four-way tug of war four ropes are tied to a ring in the middle. The horizontal forces F₁, F₂ and F₃ of three players on the ring are drawn on the squared grid, seen from above (1 square side = {k} N). The ring does not move. What force does the fourth player exert, in N?",
          "Bei einem Vier-Wege-Tauziehen sind vier Seile an einem Ring in der Mitte befestigt. Die waagerechten Kräfte F₁, F₂ und F₃ dreier Spieler auf den Ring sind im Kästchenraster in Draufsicht gezeichnet (1 Kästchenseite = {k} N). Der Ring bewegt sich nicht. Welche Kraft übt der vierte Spieler aus, in N?")),
      },
      { // k4 limanda şamandıra
        vars: VO9([50, 100, 150, 200, 250]), where: WO9, answer: "R", distractors: DO9, steps: SO9, figure: fO9((f, x, y) => f.circle(x, y, 8, "obj") + f.line(x - 8, y, x + 8, y, "acc")),
        text: X((w) => w("Bir limanda durgun suda yüzen bir bağlama şamandırasına dört halat bağlıdır. Üç halatın şamandıraya uyguladığı yatay F₁, F₂ ve F₃ kuvvetleri üstten görünüşte kareli düzlemde gösterilmiştir (1 kare kenarı {k} N). Şamandıra yerinde kaldığına göre dördüncü halatın uyguladığı yatay kuvvet kaç N'dur?",
          "In a harbour four ropes are tied to a mooring buoy floating in still water. The horizontal forces F₁, F₂ and F₃ of three ropes on the buoy are drawn on the squared grid, seen from above (1 square side = {k} N). The buoy stays in place. What horizontal force does the fourth rope exert, in N?",
          "In einem Hafen sind an einer im ruhigen Wasser schwimmenden Festmachertonne vier Seile befestigt. Die waagerechten Kräfte F₁, F₂ und F₃ dreier Seile auf die Tonne sind im Kästchenraster in Draufsicht gezeichnet (1 Kästchenseite = {k} N). Die Tonne bleibt an ihrem Platz. Welche waagerechte Kraft übt das vierte Seil aus, in N?")),
      },
      { // k5 panoda raptiye, dört lastik
        vars: VO9([2, 4, 6, 8, 10]), where: WO9, answer: "R", distractors: DO9, steps: SO9, figure: fO9((f, x, y) => f.circle(x, y, 5, "obj") + f.dot(x, y, 1.5)),
        text: X((w) => w("Yatay bir mantar panoya çakılı bir raptiyeye dört lastik bant takılı. Üç bandın raptiyeye uyguladığı F₁, F₂ ve F₃ kuvvetleri kareli düzlemde gösterilmiştir (1 kare kenarı {k} N). Pano, raptiyeye yalnız yatay bir kuvvet uyguluyorsa ve bu kuvvet sıfırsa, dördüncü bandın uyguladığı kuvvet kaç N'dur?",
          "Four rubber bands are hooked on a pin pressed into a horizontal corkboard. The forces F₁, F₂ and F₃ of three bands on the pin are drawn on the squared grid (1 square side = {k} N). If the board exerts no horizontal force on the pin, what force does the fourth band exert, in N?",
          "An einer in eine waagerechte Korkplatte gedrückten Pinnnadel hängen vier Gummibänder. Die Kräfte F₁, F₂ und F₃ dreier Bänder auf die Nadel sind im Kästchenraster gezeichnet (1 Kästchenseite = {k} N). Übt die Platte keine waagerechte Kraft auf die Nadel aus, welche Kraft übt dann das vierte Band aus, in N?")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-egik-surtunme" (12 | vektör | orta): eğik düzlemde duran cisme etki eden statik sürtünme
  // =====================================================================================
  const VO10 = (ms) => ({ a: { values: [1, 2] }, deg: "pick(a, 30, 37)", s: "pick(a, 0.5, 0.6)", c: "pick(a, 0.866, 0.8)", mu: { values: [0.8, 0.9, 1] }, m: { values: ms }, f: "10 * m * s" });
  const DO10 = ["mu * 10 * m * c", "10 * m * c", "10 * m", "mu * 10 * m"];
  const WO10 = [isInt("f"), "mu * c >= s", ...dist(["f", ...DO10])];
  const SO10 = X((w) => [
    w("Cisim kaymadığı için sürtünme statiktir. Statik sürtünme kuvveti μs·N değildir; μs·N, ulaşabileceği en büyük değerdir. Büyüklüğü, eğime paralel kuvvetlerin dengesinden bulunur.",
      "The body does not slide, so the friction is static. Static friction is not μs·N; μs·N is the largest value it can reach. Its size comes from the balance of forces along the slope.",
      "Der Körper rutscht nicht, also ist die Reibung Haftreibung. Die Haftreibungskraft ist nicht μs·N; μs·N ist ihr größtmöglicher Wert. Ihre Größe folgt aus dem Kräftegleichgewicht entlang der Schräge."),
    w("Eğime paralel denge: f = m·g·sin {deg}° = {m}·10·{s} = {f} N.", "Along the slope: f = m·g·sin {deg}° = {m}·10·{s} = {f} N.", "Entlang der Schräge: f = m·g·sin {deg}° = {m}·10·{s} = {f} N.")]);
  const fO10 = (ad, k) => (v, f) => egikF(f, { deg: v.deg, ad, k, et: "m = " + f.n(v.m) + " kg", mu: "μs = " + f.n(v.mu), ask: "f = ?" });
  const SN10 = ["(g = 10 m/s²; sin {deg}° = {s})", "(g = 10 m/s²; sin {deg}° = {s})", "(g = 10 m/s²; sin {deg}° = {s})"];
  QB.add({
    id: "fiz12-vektor-egik-statik-surtunme-orta", subject: "fizik", topic: "vektor", grade: 12, level: 2,
    aile: "v12p2-egik-surtunme", unit: "N", decimals: 0,
    scenarios: [
      { // k1 eğik çizim masasında kitap
        vars: VO10([1, 2, 3, 4, 5]), where: WO10, answer: "f", distractors: DO10, steps: SO10, figure: fO10("block", 0.7),
        text: X((w) => w("Kütlesi {m} kg olan bir kitap, {deg}° eğik bir çizim masasının üzerinde kaymadan duruyor. Kitap ile masa arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Masanın kitaba uyguladığı sürtünme kuvveti kaç N'dur? " + SN10[0],
          "A book of mass {m} kg rests without sliding on a drawing table tilted at {deg}°. The coefficient of static friction between book and table is {mu}. What friction force does the table exert on the book, in N? " + SN10[1],
          "Ein Buch der Masse {m} kg liegt, ohne zu rutschen, auf einem um {deg}° geneigten Zeichentisch. Der Haftreibungskoeffizient zwischen Buch und Tisch ist {mu}. Welche Reibungskraft übt der Tisch auf das Buch aus, in N? " + SN10[2])),
      },
      { // k2 çatıda tuğla
        vars: VO10([2, 3, 4, 5, 6]), where: WO10, answer: "f", distractors: DO10, steps: SO10, figure: fO10("block", 0.75),
        text: X((w) => w("Bir ustanın çatıya bıraktığı {m} kg kütleli tuğla, eğimi {deg}° olan pürüzlü çatı kaplamasının üzerinde hareketsiz duruyor. Tuğla ile kaplama arasındaki statik sürtünme katsayısı {mu} olduğuna göre tuğlaya etki eden sürtünme kuvveti kaç N'dur? " + SN10[0],
          "A brick of mass {m} kg left by a builder lies at rest on a rough roof covering inclined at {deg}°. The coefficient of static friction between brick and covering is {mu}. What friction force acts on the brick, in N? " + SN10[1],
          "Ein Ziegelstein der Masse {m} kg, den ein Handwerker auf dem Dach abgelegt hat, liegt ruhig auf der rauen Dachdeckung mit {deg}° Neigung. Der Haftreibungskoeffizient zwischen Stein und Deckung ist {mu}. Welche Reibungskraft wirkt auf den Stein, in N? " + SN10[2])),
      },
      { // k3 dağ yamacında kaya
        vars: VO10([50, 100, 150, 200, 250]), where: WO10, answer: "f", distractors: DO10, steps: SO10, figure: fO10("block", 1),
        text: X((w) => w("Bir dağ yolunun kenarında {m} kg kütleli bir kaya, {deg}° eğimli yamaçta kaymadan duruyor. Kaya ile yamaç arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Yamacın kayaya uyguladığı sürtünme kuvveti kaç N'dur? " + SN10[0],
          "Beside a mountain road a rock of mass {m} kg rests without sliding on a slope inclined at {deg}°. The coefficient of static friction between rock and slope is {mu}. What friction force does the slope exert on the rock, in N? " + SN10[1],
          "Am Rand einer Bergstraße liegt ein Felsblock der Masse {m} kg, ohne zu rutschen, auf einem Hang mit {deg}° Neigung. Der Haftreibungskoeffizient zwischen Fels und Hang ist {mu}. Welche Reibungskraft übt der Hang auf den Felsblock aus, in N? " + SN10[2])),
      },
      { // k4 durmuş eğik bantta koli
        vars: VO10([5, 10, 15, 20, 25]), where: WO10, answer: "f", distractors: DO10, steps: SO10, figure: fO10("crate", 0.85),
        text: X((w) => w("Bir kargo merkezinde {deg}° eğimli taşıyıcı bant durdurulmuş; bant üzerindeki {m} kg kütleli koli kaymadan yerinde duruyor. Koli ile bant arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Bandın koliye uyguladığı sürtünme kuvveti kaç N'dur? " + SN10[0],
          "At a parcel centre a conveyor belt inclined at {deg}° has been stopped; a parcel of mass {m} kg on it stays in place without sliding. The coefficient of static friction between parcel and belt is {mu}. What friction force does the belt exert on the parcel, in N? " + SN10[1],
          "In einem Paketzentrum wurde ein Förderband mit {deg}° Neigung angehalten; ein Paket der Masse {m} kg darauf bleibt liegen, ohne zu rutschen. Der Haftreibungskoeffizient zwischen Paket und Band ist {mu}. Welche Reibungskraft übt das Band auf das Paket aus, in N? " + SN10[2])),
      },
      { // k5 kapalı motorlu robot
        vars: VO10([4, 6, 8, 10, 12]), where: WO10, answer: "f", distractors: DO10, steps: SO10, figure: fO10("robot", 0.85),
        text: X((w) => w("Lastik tabanlı, {m} kg kütleli bir temizlik robotu, motorları kapalıyken {deg}° eğimli bir rampada kaymadan duruyor. Robotun tabanı ile rampa arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Rampanın robota uyguladığı sürtünme kuvveti kaç N'dur? " + SN10[0],
          "A cleaning robot of mass {m} kg with a rubber base stands, motors off, on a ramp inclined at {deg}° without sliding. The coefficient of static friction between its base and the ramp is {mu}. What friction force does the ramp exert on the robot, in N? " + SN10[1],
          "Ein Reinigungsroboter der Masse {m} kg mit Gummisohle steht bei ausgeschalteten Motoren auf einer Rampe mit {deg}° Neigung, ohne zu rutschen. Der Haftreibungskoeffizient zwischen Sohle und Rampe ist {mu}. Welche Reibungskraft übt die Rampe auf den Roboter aus, in N? " + SN10[2])),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-egik-surtunme" (12 | vektör | zor): sürtünmeli eğik düzlemde aşağı kaymayı önleyen en küçük kuvvet
  // =====================================================================================
  const VZ1 = (ms) => ({ m: { values: ms }, ...AC, u: { values: [1, 2] }, mu: "pick(u, 0.25, 0.5)", F: "10 * m * (s - mu * c)" });
  const DZ1 = ["10 * m * s", "10 * m * (s + mu * c)", "mu * 10 * m * c", "10 * m * c"];
  const WZ1 = [isInt("F"), ...dist(["F", ...DZ1])];
  const SZ1 = X((w) => [
    w("Yüzeyin tepkisi N = m·g·cos {deg}° = {m}·10·{c} = {=10*m*c} N; en büyük statik sürtünme f = μ·N = {mu}·{=10*m*c} = {=mu*10*m*c} N.",
      "Normal force N = m·g·cos {deg}° = {m}·10·{c} = {=10*m*c} N; largest static friction f = μ·N = {mu}·{=10*m*c} = {=mu*10*m*c} N.",
      "Normalkraft N = m·g·cos {deg}° = {m}·10·{c} = {=10*m*c} N; größte Haftreibung f = μ·N = {mu}·{=10*m*c} = {=mu*10*m*c} N."),
    w("F en küçükken cisim aşağı kaymanın eşiğindedir ve sürtünme yukarı yönlüdür: F + f = m·g·sin {deg}° → F = {=10*m*s} − {=mu*10*m*c} = {F} N.",
      "With the smallest F the body is about to slide down, so friction points up the slope: F + f = m·g·sin {deg}° → F = {=10*m*s} − {=mu*10*m*c} = {F} N.",
      "Bei kleinstem F ist der Körper kurz vor dem Abrutschen, die Reibung zeigt hangaufwärts: F + f = m·g·sin {deg}° → F = {=10*m*s} − {=mu*10*m*c} = {F} N.")]);
  const fZ1 = (ad, k) => (v, f) => egikF(f, { deg: v.deg, ad, k, P: "F = ?", mu: "μs = " + f.n(v.mu), et: "m = " + f.n(v.m) + " kg" });
  const TZ = ["(g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})", "(g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})", "(g = 10 m/s²; sin {deg}° = {s}; cos {deg}° = {c})"];
  QB.add({
    id: "fiz12-vektor-egik-kayma-onleme-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p2-egik-surtunme", unit: "N", decimals: 0,
    scenarios: [
      { // k1 kasalı piyano, rampada halatla tutuluyor
        vars: VZ1([200, 240, 280, 300]), where: WZ1, answer: "F", distractors: DZ1, steps: SZ1, figure: fZ1("crate", 1),
        text: X((w) => w("Ahşap kasasına yerleştirilmiş {m} kg kütleli bir piyano, kamyona yüklenirken {deg}° eğimli bir rampada duruyor. Kasa ile rampa arasındaki statik sürtünme katsayısı {mu}. Taşıyıcılar rampaya paralel bir halatla kasayı tutuyor. Kasanın aşağı kaymaması için halata uygulanması gereken en küçük kuvvet kaç N'dur? " + TZ[0],
          "A piano of mass {m} kg, packed in a wooden crate, stands on a ramp inclined at {deg}° while being loaded onto a lorry. The coefficient of static friction between crate and ramp is {mu}. The movers hold the crate with a rope parallel to the ramp. What is the smallest rope force that keeps the crate from sliding down, in N? " + TZ[1],
          "Ein in eine Holzkiste verpacktes Klavier der Masse {m} kg steht beim Verladen auf einen Lkw auf einer Rampe mit {deg}° Neigung. Der Haftreibungskoeffizient zwischen Kiste und Rampe ist {mu}. Die Träger halten die Kiste mit einem zur Rampe parallelen Seil. Wie groß ist die kleinste Seilkraft, die das Abrutschen verhindert, in N? " + TZ[2])),
      },
      { // k2 sandık, işçi rampaya paralel itiyor
        vars: VZ1([20, 30, 40, 50, 60]), where: WZ1, answer: "F", distractors: DZ1, steps: SZ1, figure: fZ1("block", 0.9),
        text: X((w) => w("Bir marketin deposunda {m} kg kütleli bir içecek kolisi yığını, {deg}° eğimli kaygan olmayan bir rampada duruyor; koli ile rampa arasındaki statik sürtünme katsayısı {mu}. Bir çalışan koliyi rampaya paralel ve yukarı yönde iterek tutuyor. Koli yığınının aşağı kaymaması için gereken en küçük itme kuvveti kaç N'dur? " + TZ[0],
          "In a supermarket store-room a stack of drink cartons of mass {m} kg rests on a ramp inclined at {deg}°; the coefficient of static friction between cartons and ramp is {mu}. An employee holds it by pushing up the ramp, parallel to it. What is the smallest push that keeps the stack from sliding down, in N? " + TZ[1],
          "Im Lager eines Supermarkts steht ein Getränkekartonstapel der Masse {m} kg auf einer Rampe mit {deg}° Neigung; der Haftreibungskoeffizient zwischen Kartons und Rampe ist {mu}. Ein Mitarbeiter hält ihn, indem er parallel zur Rampe nach oben drückt. Wie groß ist die kleinste Schubkraft, die das Abrutschen verhindert, in N? " + TZ[2])),
      },
      { // k3 tekerlekleri kilitli yük arabası
        vars: VZ1([60, 80, 100, 120]), where: WZ1, answer: "F", distractors: DZ1, steps: SZ1, figure: fZ1("cart", 1),
        text: X((w) => w("Tekerlekleri kilitlenmiş, {m} kg kütleli bir yük arabası {deg}° eğimli bir garaj rampasında duruyor. Kilitli tekerlekler ile zemin arasındaki statik sürtünme katsayısı {mu}. Bir görevli, arabaya bağlı ve rampaya paralel bir kayışla arabayı tutuyor. Arabanın aşağı kaymaması için kayıştaki en küçük gerilme kaç N olmalıdır? " + TZ[0],
          "A goods trolley of mass {m} kg with locked wheels stands on a garage ramp inclined at {deg}°. The coefficient of static friction between the locked wheels and the floor is {mu}. An attendant holds it with a strap tied to it, parallel to the ramp. What must the smallest tension in the strap be for the trolley not to slide down, in N? " + TZ[1],
          "Ein Transportwagen der Masse {m} kg mit blockierten Rädern steht auf einer Garagenrampe mit {deg}° Neigung. Der Haftreibungskoeffizient zwischen den blockierten Rädern und dem Boden ist {mu}. Ein Mitarbeiter hält ihn mit einem zur Rampe parallelen Gurt. Wie groß muss die kleinste Gurtkraft sein, damit der Wagen nicht abrutscht, in N? " + TZ[2])),
      },
      { // k4 taş ocağında blok
        vars: VZ1([400, 500, 600, 800]), where: WZ1, answer: "F", distractors: DZ1, steps: SZ1, figure: fZ1("block", 1.1),
        text: X((w) => w("Bir taş ocağında kesilmiş {m} kg kütleli bir mermer blok, {deg}° eğimli kaya yüzeyinde duruyor. Blok ile yüzey arasındaki statik sürtünme katsayısı {mu}. Blok, yüzeye paralel bir çelik halatla bir vince bağlı. Bloğun aşağı kaymaması için halatta olması gereken en küçük gerilme kaç N'dur? " + TZ[0],
          "In a quarry a cut marble block of mass {m} kg rests on a rock face inclined at {deg}°. The coefficient of static friction between block and face is {mu}. The block is tied to a winch by a steel cable parallel to the face. What is the smallest cable tension that keeps the block from sliding down, in N? " + TZ[1],
          "In einem Steinbruch liegt ein geschnittener Marmorblock der Masse {m} kg auf einer Felsfläche mit {deg}° Neigung. Der Haftreibungskoeffizient zwischen Block und Fläche ist {mu}. Der Block ist mit einem zur Fläche parallelen Stahlseil an einer Winde befestigt. Wie groß ist die kleinste Seilkraft, die das Abrutschen verhindert, in N? " + TZ[2])),
      },
      { // k5 kum dolu büyük kova
        vars: VZ1([20, 40, 60, 80]), where: WZ1, answer: "F", distractors: DZ1, steps: SZ1, figure: fZ1("bucket", 1),
        text: X((w) => w("Bir bahçe düzenlemesinde {m} kg kütleli, kum dolu büyük bir kova {deg}° eğimli beton bir yolda duruyor. Kova ile yol arasındaki statik sürtünme katsayısı {mu}. Bir bahçıvan kovayı yola paralel bir iple yukarı doğru tutuyor. Kovanın aşağı kaymaması için ipe uygulanması gereken en küçük kuvvet kaç N'dur? " + TZ[0],
          "During garden work a large bucket full of sand, of mass {m} kg, stands on a concrete path inclined at {deg}°. The coefficient of static friction between bucket and path is {mu}. A gardener holds it with a rope pulled up the path, parallel to it. What is the smallest rope force that keeps the bucket from sliding down, in N? " + TZ[1],
          "Bei Gartenarbeiten steht ein großer, mit Sand gefüllter Eimer der Masse {m} kg auf einem Betonweg mit {deg}° Neigung. Der Haftreibungskoeffizient zwischen Eimer und Weg ist {mu}. Ein Gärtner hält ihn mit einem zum Weg parallelen Seil nach oben. Wie groß ist die kleinste Seilkraft, die das Abrutschen verhindert, in N? " + TZ[2])),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-esik-cekme" (12 | vektör | zor): yatay zeminde eğik iple çekilen cismin kaymaya başlama eşiği
  // =====================================================================================
  // o: {deg, ad, k, et, mu, Fet}
  const zeminCek = (f, o) => {
    const s = f.svg(340, 180), yz = 150, cx = 130, k = o.k || 1.2, a = o.deg * RAD;
    s.add(f.ground(30, 310, yz), f.simgeBuyuk(o.ad, cx, yz - 13 * k, k));
    const x0 = cx + 18 * k, y0 = yz - 18 * k, x1 = x0 + 110 * Math.cos(a), y1 = y0 - 110 * Math.sin(a);
    s.add(f.line(x0, y0, x1, y1), f.arrow(x0 + 80 * Math.cos(a), y0 - 80 * Math.sin(a), x1, y1, "acc", 9), f.dashed(x0, y0, x0 + 80, y0));
    s.add(f.path(`M${x0 + 34},${y0} A 34 34 0 0 0 ${x0 + 34 * Math.cos(a)},${y0 - 34 * Math.sin(a)}`, "thin"), H(f, x0 + 44 * Math.cos(a / 2), y0 - 44 * Math.sin(a / 2) + 4, o.deg + "°", { size: 11, a: "start" }));
    s.add(H(f, x1 + 8, y1 + 4, o.Fet, { cls: "acc", a: "start" }), H(f, cx, yz + 16, o.mu, { cls: "mut" }), H(f, 30, 24, o.et, { a: "start" }));
    return s;
  };
  const VZ2 = (ms) => ({ b: { values: [1, 2, 3] }, deg: "pick(b, 37, 53, 53)", s: "pick(b, 0.6, 0.8, 0.8)", c: "pick(b, 0.8, 0.6, 0.6)", mu: "pick(b, 0.75, 0.75, 0.25)", m: { values: ms }, F: "mu * 10 * m / (c + mu * s)" });
  const DZ2 = ["mu * 10 * m", "mu * 10 * m / c", "mu * 10 * m / (c + s)", "10 * m * c"];
  const WZ2 = [isInt("F"), ...dist(["F", ...DZ2])];
  const SZ2 = X((w) => [
    w("Düşey denge: N + F·sin {deg}° = m·g → N = {=10*m} − {s}·F. İpin düşey bileşeni cismi biraz kaldırdığından N, ağırlıktan küçüktür.",
      "Vertical balance: N + F·sin {deg}° = m·g → N = {=10*m} − {s}·F. The vertical part of the pull lifts the body a little, so N is less than the weight.",
      "Senkrechtes Gleichgewicht: N + F·sin {deg}° = m·g → N = {=10*m} − {s}·F. Die senkrechte Komponente des Zugs hebt den Körper etwas an, daher ist N kleiner als die Gewichtskraft."),
    w("Kaymanın eşiğinde yatay: F·cos {deg}° = μ·N → F·{c} = {mu}·({=10*m} − {s}·F) → F = {=mu*10*m} / ({c} + {mu}·{s}) = {F} N.",
      "On the verge of sliding, horizontally: F·cos {deg}° = μ·N → F·{c} = {mu}·({=10*m} − {s}·F) → F = {=mu*10*m} / ({c} + {mu}·{s}) = {F} N.",
      "An der Gleitgrenze, waagerecht: F·cos {deg}° = μ·N → F·{c} = {mu}·({=10*m} − {s}·F) → F = {=mu*10*m} / ({c} + {mu}·{s}) = {F} N.")]);
  const fZ2 = (ad, k) => (v, f) => zeminCek(f, { deg: v.deg, ad, k, et: "m = " + f.n(v.m) + " kg", mu: "μs = " + f.n(v.mu), Fet: "F = ?" });
  QB.add({
    id: "fiz12-vektor-egik-ip-kayma-esigi-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p2-esik-cekme", unit: "N", decimals: 0,
    scenarios: [
      { // k1 depo zemininde sandık
        vars: VZ2([16, 24, 32, 40, 48]), where: WZ2, answer: "F", distractors: DZ2, steps: SZ2, figure: fZ2("crate", 1.2),
        text: X((w) => w("Bir depoda {m} kg kütleli bir sandık, yatayla {deg}° açı yapan bir halatla çekiliyor. Sandık ile beton zemin arasındaki statik sürtünme katsayısı {mu}. Sandığın tam kaymaya başladığı anda halattaki gerilme kuvveti kaç N'dur? " + TZ[0],
          "In a warehouse a crate of mass {m} kg is pulled by a rope at {deg}° to the horizontal. The coefficient of static friction between the crate and the concrete floor is {mu}. What is the tension in the rope at the moment the crate just starts to slide, in N? " + TZ[1],
          "In einem Lager wird eine Kiste der Masse {m} kg mit einem Seil gezogen, das {deg}° mit der Waagerechten bildet. Der Haftreibungskoeffizient zwischen Kiste und Betonboden ist {mu}. Wie groß ist die Seilkraft in dem Moment, in dem die Kiste gerade zu rutschen beginnt, in N? " + TZ[2])),
      },
      { // k2 gardırop, kayışla
        vars: VZ2([32, 40, 48, 56, 64]), where: WZ2, answer: "F", distractors: DZ2, steps: SZ2, figure: fZ2("block", 1.3),
        text: X((w) => w("Taşınma sırasında {m} kg kütleli bir gardırop, alt kenarına sarılı ve yatayla {deg}° açı yapan bir kayışla halı kaplı zeminde çekiliyor. Gardırop ile zemin arasındaki statik sürtünme katsayısı {mu}. Gardırobun kaymaya başlaması için kayışa uygulanması gereken en küçük kuvvet kaç N'dur? " + TZ[0],
          "During a house move a wardrobe of mass {m} kg is pulled across a carpeted floor by a strap round its base, at {deg}° to the horizontal. The coefficient of static friction between wardrobe and floor is {mu}. What is the smallest strap force that makes the wardrobe start to slide, in N? " + TZ[1],
          "Bei einem Umzug wird ein Kleiderschrank der Masse {m} kg mit einem um seinen Sockel gelegten Gurt, der {deg}° mit der Waagerechten bildet, über einen Teppichboden gezogen. Der Haftreibungskoeffizient zwischen Schrank und Boden ist {mu}. Wie groß ist die kleinste Gurtkraft, bei der der Schrank zu rutschen beginnt, in N? " + TZ[2])),
      },
      { // k3 kumlu zeminde kızak
        vars: VZ2([16, 24, 32, 40]), where: WZ2, answer: "F", distractors: DZ2, steps: SZ2, figure: fZ2("sled", 1.3),
        text: X((w) => w("Kar erimiş olduğundan {m} kg kütleli yüklü bir kızak kumlu bir yolda duruyor. Bir çocuk kızağı, yatayla {deg}° açı yapan ipinden çekiyor. Kızak ile kum arasındaki statik sürtünme katsayısı {mu}. Kızağın kaymaya başladığı anda ipteki gerilme kaç N'dur? " + TZ[0],
          "The snow has melted, so a loaded sled of mass {m} kg sits on a sandy path. A child pulls it by its rope at {deg}° to the horizontal. The coefficient of static friction between sled and sand is {mu}. What is the tension in the rope at the moment the sled starts to slide, in N? " + TZ[1],
          "Weil der Schnee geschmolzen ist, steht ein beladener Schlitten der Masse {m} kg auf einem sandigen Weg. Ein Kind zieht ihn an seinem Seil, das {deg}° mit der Waagerechten bildet. Der Haftreibungskoeffizient zwischen Schlitten und Sand ist {mu}. Wie groß ist die Seilkraft in dem Moment, in dem der Schlitten zu rutschen beginnt, in N? " + TZ[2])),
      },
      { // k4 inşaatta taş blok
        vars: VZ2([80, 96, 104, 120, 160]), where: WZ2, answer: "F", distractors: DZ2, steps: SZ2, figure: fZ2("block", 1.1),
        text: X((w) => w("Bir inşaat alanında {m} kg kütleli bir taş blok, yatayla {deg}° açı yapan bir çelik halatla bir kepçeye bağlanmış. Blok ile toprak zemin arasındaki statik sürtünme katsayısı {mu}. Bloğun kaymaya başlayabilmesi için halatın uygulaması gereken en küçük kuvvet kaç N'dur? " + TZ[0],
          "On a building site a stone block of mass {m} kg is tied to an excavator by a steel cable at {deg}° to the horizontal. The coefficient of static friction between block and soil is {mu}. What is the smallest cable force that can start the block sliding, in N? " + TZ[1],
          "Auf einer Baustelle ist ein Steinblock der Masse {m} kg mit einem Stahlseil, das {deg}° mit der Waagerechten bildet, an einem Bagger befestigt. Der Haftreibungskoeffizient zwischen Block und Erdboden ist {mu}. Wie groß ist die kleinste Seilkraft, mit der der Block zu rutschen beginnt, in N? " + TZ[2])),
      },
      { // k5 bahçede kütük
        vars: VZ2([24, 32, 40, 48, 56]), where: WZ2, answer: "F", distractors: DZ2, steps: SZ2, figure: fZ2("crate", 1.1),
        text: X((w) => w("Bir bahçıvan {m} kg kütleli, ahşap bir kompost kasasını çimenlikte sürüklemek istiyor. Kasaya bağlı ip yatayla {deg}° açı yapıyor; kasa ile çimen arasındaki statik sürtünme katsayısı {mu}. Kasanın kaymaya başladığı anda ipteki gerilme kaç N'dur? " + TZ[0],
          "A gardener wants to drag a wooden compost box of mass {m} kg across the lawn. The rope tied to the box is at {deg}° to the horizontal; the coefficient of static friction between box and grass is {mu}. What is the tension in the rope at the moment the box starts to slide, in N? " + TZ[1],
          "Ein Gärtner will eine hölzerne Komposttruhe der Masse {m} kg über den Rasen ziehen. Das an der Truhe befestigte Seil bildet {deg}° mit der Waagerechten; der Haftreibungskoeffizient zwischen Truhe und Rasen ist {mu}. Wie groß ist die Seilkraft in dem Moment, in dem die Truhe zu rutschen beginnt, in N? " + TZ[2])),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-iki-dugum" (12 | vektör | zor): yatay iple bağlı iki düğüm, her düğümde bir yük
  // =====================================================================================
  // o: {d1, d2, tur, G1, G2}
  const ikiDugum = (f, o) => {
    const s = f.svg(340, 196), ty = 22, ky = 96, h = ky - ty, xP = 132, xQ = 214;
    const xa = xP - h * Math.tan(o.d1 * RAD), xb = xQ + h * Math.tan(o.d2 * RAD);
    s.add(f.tavan(xa - 18, xb + 18, ty), f.line(xa, ty, xP, ky), f.line(xP, ky, xQ, ky), f.line(xQ, ky, xb, ty));
    s.add(f.dashed(xP, ky, xP, ty + 6), f.dashed(xQ, ky, xQ, ty + 6), f.dot(xP, ky, 2.5), f.dot(xQ, ky, 2.5));
    s.add(H(f, xP - 8, ky - 40, o.d1 + "°", { size: 11, a: "end" }), H(f, xQ + 8, ky - 40, o.d2 + "°", { size: 11, a: "start" }));
    s.add(H(f, xP - 6, ky - 8, "P", { a: "end", size: 11 }), H(f, xQ + 6, ky - 8, "Q", { a: "start", size: 11 }));
    s.add(f.line(xP, ky, xP, ky + 12), yuk(f, o.tur, xP, ky + 12), f.line(xQ, ky, xQ, ky + 12), yuk(f, o.tur, xQ, ky + 12));
    s.add(H(f, xP - 26, ky + 72, o.G1, { a: "end" }), H(f, xQ + 26, ky + 72, o.G2, { a: "start", cls: "acc" }));
    return s;
  };
  const VZ3 = (ws) => ({ b: { values: [1, 2] }, d1: "pick(b, 37, 45)", d2: "pick(b, 45, 37)", t1: "pick(b, 0.75, 1)", t2: "pick(b, 1, 0.75)", W1: { values: ws }, W2: "W1 * t1 / t2" });
  const DZ3 = ["W1", "W1 * t2 / t1", "W1 / 2", "2 * W1 * t1 / t2"];
  const WZ3 = [isInt("W2"), ...dist(["W2", ...DZ3])];
  const SZ3 = X((w) => [
    w("P düğümü: eğik ipin düşey bileşeni G₁'i, yatay bileşeni yatay ipteki gerilmeyi (H) dengeler → H = G₁·tan {d1}° = {W1}·{t1} = {=W1*t1} N.",
      "Knot P: the vertical part of the slanted rope balances G₁ and its horizontal part balances the tension H in the horizontal rope → H = G₁·tan {d1}° = {W1}·{t1} = {=W1*t1} N.",
      "Knoten P: Die senkrechte Komponente des schrägen Seils gleicht G₁ aus, die waagerechte die Kraft H im waagerechten Seil → H = G₁·tan {d1}° = {W1}·{t1} = {=W1*t1} N."),
    w("Q düğümü: aynı H bu kez Q'daki eğik ipin yatay bileşenini dengeler → H = G₂·tan {d2}° → G₂ = {=W1*t1} / {t2} = {W2} N.",
      "Knot Q: the same H now balances the horizontal part of the slanted rope at Q → H = G₂·tan {d2}° → G₂ = {=W1*t1} / {t2} = {W2} N.",
      "Knoten Q: Dasselbe H gleicht nun die waagerechte Komponente des schrägen Seils bei Q aus → H = G₂·tan {d2}° → G₂ = {=W1*t1} / {t2} = {W2} N.")]);
  const fZ3 = (tur) => (v, f) => ikiDugum(f, { d1: v.d1, d2: v.d2, tur, G1: "G₁ = " + f.n(v.W1) + " N", G2: "G₂ = ?" });
  const TN3 = ["(Açılar düşeyle ölçülmüştür; tan 37° = 0,75; tan 45° = 1)", "(Angles are measured from the vertical; tan 37° = 0.75; tan 45° = 1)", "(Die Winkel sind zur Senkrechten gemessen; tan 37° = 0,75; tan 45° = 1)"];
  QB.add({
    id: "fiz12-vektor-iki-dugum-denge-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p2-iki-dugum", unit: "N", decimals: 0,
    scenarios: [
      { // k1 sokak lambaları
        vars: VZ3([60, 72, 84, 96, 120]), where: WZ3, answer: "W2", distractors: DZ3, steps: SZ3, figure: fZ3("lamba"),
        text: X((w) => w("Dar bir sokağın iki yanındaki binalar arasına gerilmiş bir kablo düzeneğinde iki lamba asılı. P düğümüne asılı lambanın ağırlığı {W1} N; P'den çıkan kablo düşeyle {d1}°, Q'dan çıkan kablo düşeyle {d2}° açı yapıyor ve P ile Q arasındaki kablo yatay. Düzenek dengede olduğuna göre Q düğümüne asılı lambanın ağırlığı kaç N'dur? " + TN3[0],
          "In a cable set-up stretched between the buildings of a narrow street, two lamps hang. The lamp at knot P weighs {W1} N; the cable from P makes {d1}° with the vertical, the cable from Q makes {d2}° with the vertical, and the cable between P and Q is horizontal. The set-up is in equilibrium. What is the weight of the lamp at knot Q, in N? " + TN3[1],
          "In einer zwischen den Häusern einer engen Gasse gespannten Seilkonstruktion hängen zwei Lampen. Die Lampe am Knoten P wiegt {W1} N; das Seil von P bildet {d1}° mit der Senkrechten, das Seil von Q {d2}°, und das Seil zwischen P und Q ist waagerecht. Die Konstruktion ist im Gleichgewicht. Welche Gewichtskraft hat die Lampe am Knoten Q, in N? " + TN3[2])),
      },
      { // k2 balkonda iki saksı
        vars: VZ3([24, 36, 48, 60, 72]), where: WZ3, answer: "W2", distractors: DZ3, steps: SZ3, figure: fZ3("saksi"),
        text: X((w) => w("Bir balkonun tavanına iki eğik ip ve aralarında yatay bir iple kurulan bir askıya iki saksı asılmış. P düğümündeki saksının ağırlığı {W1} N; P'deki eğik ip düşeyle {d1}°, Q'daki eğik ip düşeyle {d2}° açı yapıyor. Sistem dengede olduğuna göre Q düğümündeki saksının ağırlığı kaç N'dur? " + TN3[0],
          "Two flower pots hang from a rig under a balcony made of two slanted ropes and a horizontal rope between them. The pot at knot P weighs {W1} N; the slanted rope at P makes {d1}° with the vertical, the one at Q makes {d2}°. The system is in equilibrium. What is the weight of the pot at knot Q, in N? " + TN3[1],
          "Unter einem Balkon hängen zwei Blumentöpfe an einer Aufhängung aus zwei schrägen Seilen und einem waagerechten Seil dazwischen. Der Topf am Knoten P wiegt {W1} N; das schräge Seil bei P bildet {d1}° mit der Senkrechten, das bei Q {d2}°. Das System ist im Gleichgewicht. Welche Gewichtskraft hat der Topf am Knoten Q, in N? " + TN3[2])),
      },
      { // k3 kavşakta trafik lambaları
        vars: VZ3([120, 144, 180, 240]), where: WZ3, answer: "W2", distractors: DZ3, steps: SZ3, figure: fZ3("trafik"),
        text: X((w) => w("Bir kavşakta iki direk arasına çelik tellerle iki trafik lambası asılmış. P noktasındaki lambanın ağırlığı {W1} N. P'den direğe giden tel düşeyle {d1}°, Q'dan diğer direğe giden tel düşeyle {d2}° açı yapıyor; P ile Q arasındaki tel yatay. Sistem dengede olduğuna göre Q noktasındaki lambanın ağırlığı kaç N'dur? " + TN3[0],
          "At a junction two traffic lights hang from steel wires between two poles. The light at P weighs {W1} N. The wire from P to its pole makes {d1}° with the vertical, the wire from Q to the other pole makes {d2}°, and the wire between P and Q is horizontal. The system is in equilibrium. What is the weight of the light at Q, in N? " + TN3[1],
          "An einer Kreuzung hängen zwei Ampeln an Stahldrähten zwischen zwei Masten. Die Ampel bei P wiegt {W1} N. Der Draht von P zum Mast bildet {d1}° mit der Senkrechten, der Draht von Q zum anderen Mast {d2}°, und der Draht zwischen P und Q ist waagerecht. Das System ist im Gleichgewicht. Welche Gewichtskraft hat die Ampel bei Q, in N? " + TN3[2])),
      },
      { // k4 iki kuş yemliği
        vars: VZ3([12, 24, 36, 48]), where: WZ3, answer: "W2", distractors: DZ3, steps: SZ3, figure: fZ3("yemlik"),
        text: X((w) => w("Bir parkta iki ağaç dalı arasına kurulan ip düzeneğine iki kuş yemliği asılmış. P'deki yemliğin ağırlığı {W1} N. P'den dala giden ip düşeyle {d1}°, Q'dan diğer dala giden ip düşeyle {d2}° açı yapıyor; P ile Q'yu bağlayan ip yatay. Düzenek dengede olduğuna göre Q'daki yemliğin ağırlığı kaç N'dur? " + TN3[0],
          "In a park two bird feeders hang from a rope rig between two branches. The feeder at P weighs {W1} N. The rope from P to its branch makes {d1}° with the vertical, the rope from Q to the other branch makes {d2}°, and the rope joining P and Q is horizontal. The rig is in equilibrium. What is the weight of the feeder at Q, in N? " + TN3[1],
          "In einem Park hängen zwei Futterhäuschen an einer Seilkonstruktion zwischen zwei Ästen. Das Häuschen bei P wiegt {W1} N. Das Seil von P zum Ast bildet {d1}° mit der Senkrechten, das Seil von Q zum anderen Ast {d2}°, und das Seil zwischen P und Q ist waagerecht. Die Konstruktion ist im Gleichgewicht. Welche Gewichtskraft hat das Häuschen bei Q, in N? " + TN3[2])),
      },
      { // k5 konser alanında hoparlörler
        vars: VZ3([240, 360, 480, 600]), where: WZ3, answer: "W2", distractors: DZ3, steps: SZ3, figure: fZ3("hoparlor"),
        text: X((w) => w("Bir açık hava konserinde iki kule arasına gerilen halatlara iki hoparlör asılmış. P'deki hoparlörün ağırlığı {W1} N. P'den kuleye giden halat düşeyle {d1}°, Q'dan diğer kuleye giden halat düşeyle {d2}° açı yapıyor; P–Q halatı yatay. Sistem dengede olduğuna göre Q'daki hoparlörün ağırlığı kaç N'dur? " + TN3[0],
          "At an open-air concert two loudspeakers hang from cables stretched between two towers. The loudspeaker at P weighs {W1} N. The cable from P to its tower makes {d1}° with the vertical, the cable from Q to the other tower makes {d2}°, and the P–Q cable is horizontal. The system is in equilibrium. What is the weight of the loudspeaker at Q, in N? " + TN3[1],
          "Bei einem Freiluftkonzert hängen zwei Lautsprecher an Seilen, die zwischen zwei Türmen gespannt sind. Der Lautsprecher bei P wiegt {W1} N. Das Seil von P zum Turm bildet {d1}° mit der Senkrechten, das Seil von Q zum anderen Turm {d2}°, und das Seil P–Q ist waagerecht. Das System ist im Gleichgewicht. Welche Gewichtskraft hat der Lautsprecher bei Q, in N? " + TN3[2])),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-v-oluk" (12 | vektör | zor): iki sürtünmesiz eğik yüzey arasında (V oluk) duran silindir ya da küre
  // =====================================================================================
  // o: {dL, dR, r, cizim, ask, G}
  const vOluk = (f, o) => {
    const s = f.svg(340, 200), vx = 176, vy = 168, Lw = 150, aL = o.dL * RAD, aR = o.dR * RAD, r = o.r || 34;
    const lx = vx - Lw * Math.cos(aL), ly = vy - Lw * Math.sin(aL), rx = vx + Lw * Math.cos(aR), ry = vy - Lw * Math.sin(aR);
    s.add(f.poly([[vx, vy], [lx, ly], [lx, 192], [vx, 192]], "obj"), f.poly([[vx, vy], [rx, ry], [rx, 192], [vx, 192]], "obj"));
    s.add(f.dashed(vx - 60, vy, vx + 60, vy));
    s.add(f.path(`M${vx - 30},${vy} A 30 30 0 0 1 ${vx - 30 * Math.cos(aL)},${vy - 30 * Math.sin(aL)}`, "thin"), H(f, vx - 40, vy + 12, o.dL + "°", { size: 11, a: "end" }));
    s.add(f.path(`M${vx + 30},${vy} A 30 30 0 0 0 ${vx + 30 * Math.cos(aR)},${vy - 30 * Math.sin(aR)}`, "thin"), H(f, vx + 40, vy + 12, o.dR + "°", { size: 11, a: "start" }));
    const bx = -Math.cos(aL) + Math.cos(aR), by = -Math.sin(aL) - Math.sin(aR), bn = Math.hypot(bx, by), d = r / Math.sin((180 - o.dL - o.dR) / 2 * RAD);
    const cx = vx + bx / bn * d, cy = vy + by / bn * d;
    s.add(f.circle(cx, cy, r, "obj"));
    if (o.cizim === "boru") s.add(f.circle(cx, cy, r * 0.6), f.dot(cx, cy, 1.5));
    else if (o.cizim === "kutuk") s.add(f.circle(cx, cy, r * 0.65, "thin"), f.circle(cx, cy, r * 0.32, "thin"));
    else if (o.cizim === "rulo") s.add(f.circle(cx, cy, r * 0.25), f.circle(cx, cy, r * 0.55, "thin"));
    else if (o.cizim === "tup") s.add(f.line(cx - r * 0.7, cy, cx + r * 0.7, cy, "thin"));
    const nx = Math.sin(aL), ny = -Math.cos(aL), tx = cx - nx * r, ty = cy - ny * r;
    s.add(f.arrow(tx, ty, tx + nx * 40, ty + ny * 40, "acc", 8), H(f, tx - 16, ty - 20, o.ask, { cls: "acc", a: "end" }));
    if (o.G) s.add(H(f, cx + r + 8, cy - r - 4, o.G, { a: "start" }));
    return s;
  };
  const VZ5 = (ws) => ({ r: { values: [1, 2] }, dL: "pick(r, 37, 53)", dR: "pick(r, 53, 37)", sL: "pick(r, 0.6, 0.8)", cL: "pick(r, 0.8, 0.6)", W: { values: ws }, N: "W * cL" });
  const DZ5 = ["W * sL", "W", "W / 2", "W / cL"];
  const WZ5 = [isInt("N"), ...dist(["N", ...DZ5])];
  const SZ5 = X((w) => [
    w("Yüzeylerin tepki kuvvetleri yüzeylere diktir. Yüzeylerin yatayla yaptığı açıların toplamı {dL}° + {dR}° = 90° olduğundan yüzeyler, dolayısıyla iki tepki kuvveti birbirine diktir.",
      "Each surface pushes perpendicular to itself. The surfaces make {dL}° + {dR}° = 90° with the horizontal in total, so the surfaces, and hence the two normal forces, are perpendicular.",
      "Jede Fläche drückt senkrecht zu sich selbst. Die Flächen bilden mit der Waagerechten zusammen {dL}° + {dR}° = 90°, also stehen die Flächen und damit die beiden Normalkräfte senkrecht zueinander."),
    w("Ağırlık bu iki dik doğrultuya ayrılır. Sol yüzeyin normali düşeyle {dL}° açı yapar: N_sol = G·cos {dL}° = {W}·{cL} = {N} N (sağ yüzeyinki G·cos {dR}° = {=W*sL} N).",
      "Split the weight along these two perpendicular directions. The left surface's normal makes {dL}° with the vertical: N_left = G·cos {dL}° = {W}·{cL} = {N} N (the right one is G·cos {dR}° = {=W*sL} N).",
      "Die Gewichtskraft wird in diese beiden senkrechten Richtungen zerlegt. Die Normale der linken Fläche bildet {dL}° mit der Senkrechten: N_links = G·cos {dL}° = {W}·{cL} = {N} N (die rechte: G·cos {dR}° = {=W*sL} N).")]);
  const fZ5 = (cizim, r) => (v, f) => vOluk(f, { dL: v.dL, dR: v.dR, r, cizim, ask: "N = ?", G: "G = " + f.n(v.W) + " N" });
  const TN5 = ["(Yüzeyler sürtünmesizdir; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)", "(The surfaces are frictionless; sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)", "(Die Flächen sind reibungsfrei; sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)"];
  QB.add({
    id: "fiz12-vektor-v-oluk-tepki-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p2-v-oluk", unit: "N", decimals: 0,
    scenarios: [
      { // k1 V kanalda çelik bilye
        vars: VZ5([5, 10, 15, 20, 25]), where: WZ5, answer: "N", distractors: DZ5, steps: SZ5, figure: fZ5("", 30),
        text: X((w) => w("Bir makine atölyesinde {W} N ağırlığındaki çelik bir bilye, V biçimli bir kanalda duruyor. Kanalın sol yüzü yatayla {dL}°, sağ yüzü {dR}° açı yapıyor. Sol yüzün bilyeye uyguladığı tepki kuvveti kaç N'dur? " + TN5[0],
          "In a machine shop a steel ball of weight {W} N rests in a V-shaped channel. The left face of the channel makes {dL}° with the horizontal and the right face {dR}°. What normal force does the left face exert on the ball, in N? " + TN5[1],
          "In einer Maschinenwerkstatt liegt eine Stahlkugel mit der Gewichtskraft {W} N in einer V-förmigen Rinne. Die linke Seite der Rinne bildet {dL}° mit der Waagerechten, die rechte {dR}°. Welche Normalkraft übt die linke Seite auf die Kugel aus, in N? " + TN5[2])),
      },
      { // k2 V sehpada boru
        vars: VZ5([100, 150, 200, 250, 300]), where: WZ5, answer: "N", distractors: DZ5, steps: SZ5, figure: fZ5("boru", 34),
        text: X((w) => w("Bir tesisat deposunda {W} N ağırlığındaki çelik bir boru, V biçimli bir sehpaya yatırılmıştır. Sehpanın sol yüzü yatayla {dL}°, sağ yüzü {dR}° açı yapıyor. Borunun ağırlık merkezi iki yüzün arasında ve boru dengede. Sol yüzün boruya uyguladığı tepki kuvveti kaç N'dur? " + TN5[0],
          "In a plumbing store a steel pipe of weight {W} N lies on a V-shaped stand. The left face of the stand makes {dL}° with the horizontal and the right face {dR}°. The pipe's centre of mass is between the faces and the pipe is in equilibrium. What normal force does the left face exert on the pipe, in N? " + TN5[1],
          "In einem Installationslager liegt ein Stahlrohr mit der Gewichtskraft {W} N auf einem V-förmigen Bock. Die linke Seite des Bocks bildet {dL}° mit der Waagerechten, die rechte {dR}°. Der Schwerpunkt des Rohrs liegt zwischen den Seiten, das Rohr ist im Gleichgewicht. Welche Normalkraft übt die linke Seite auf das Rohr aus, in N? " + TN5[2])),
      },
      { // k3 hendekte kütük
        vars: VZ5([400, 500, 600, 800, 1000]), where: WZ5, answer: "N", distractors: DZ5, steps: SZ5, figure: fZ5("kutuk", 36),
        text: X((w) => w("Bir orman yolunda {W} N ağırlığındaki bir kütük, kenarları düzgün ve kaygan iki beton yüzeyden oluşan V biçimli bir su hendeğine yuvarlanıp durmuştur. Hendeğin sol yüzü yatayla {dL}°, sağ yüzü {dR}° açı yapıyor. Sol yüzün kütüğe uyguladığı tepki kuvveti kaç N'dur? " + TN5[0],
          "On a forest road a log of weight {W} N has rolled into a V-shaped drainage ditch whose sides are two smooth, slippery concrete faces, and has stopped. The left face makes {dL}° with the horizontal and the right face {dR}°. What normal force does the left face exert on the log, in N? " + TN5[1],
          "An einem Waldweg ist ein Baumstamm mit der Gewichtskraft {W} N in einen V-förmigen Entwässerungsgraben aus zwei glatten, rutschigen Betonflächen gerollt und liegen geblieben. Die linke Fläche bildet {dL}° mit der Waagerechten, die rechte {dR}°. Welche Normalkraft übt die linke Fläche auf den Stamm aus, in N? " + TN5[2])),
      },
      { // k4 kamyonda gaz tüpü
        vars: VZ5([200, 250, 300, 350, 400]), where: WZ5, answer: "N", distractors: DZ5, steps: SZ5, figure: fZ5("tup", 32),
        text: X((w) => w("Duran bir kamyonun kasasında {W} N ağırlığındaki silindir biçimli bir gaz tüpü, V biçimli bir yatağa yatırılmıştır. Yatağın sol yüzü yatayla {dL}°, sağ yüzü {dR}° açı yapıyor. Sol yüzün tüpe uyguladığı tepki kuvveti kaç N'dur? " + TN5[0],
          "In the back of a parked lorry a cylindrical gas tank of weight {W} N lies in a V-shaped cradle. The left face of the cradle makes {dL}° with the horizontal and the right face {dR}°. What normal force does the left face exert on the tank, in N? " + TN5[1],
          "Auf der Ladefläche eines stehenden Lkw liegt eine zylindrische Gasflasche mit der Gewichtskraft {W} N in einer V-förmigen Mulde. Die linke Seite der Mulde bildet {dL}° mit der Waagerechten, die rechte {dR}°. Welche Normalkraft übt die linke Seite auf die Flasche aus, in N? " + TN5[2])),
      },
      { // k5 matbaada kâğıt rulosu
        vars: VZ5([500, 600, 700, 800, 900]), where: WZ5, answer: "N", distractors: DZ5, steps: SZ5, figure: fZ5("rulo", 36),
        text: X((w) => w("Bir matbaada {W} N ağırlığındaki dev bir kâğıt rulosu, V biçimli bir taşıma kızağında duruyor. Kızağın sol yüzü yatayla {dL}°, sağ yüzü {dR}° açı yapıyor. Sol yüzün ruloya uyguladığı tepki kuvveti kaç N'dur? " + TN5[0],
          "In a printing house a huge paper roll of weight {W} N rests in a V-shaped transport cradle. The left face of the cradle makes {dL}° with the horizontal and the right face {dR}°. What normal force does the left face exert on the roll, in N? " + TN5[1],
          "In einer Druckerei liegt eine riesige Papierrolle mit der Gewichtskraft {W} N in einer V-förmigen Transportmulde. Die linke Seite der Mulde bildet {dL}° mit der Waagerechten, die rechte {dR}°. Welche Normalkraft übt die linke Seite auf die Rolle aus, in N? " + TN5[2])),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-egik-makara" (12 | vektör | zor): sürtünmeli eğik düzlem + makara — asılı yükün sınır değeri
  // =====================================================================================
  const VZ7 = (ms) => ({ m: { values: ms }, ...AC, u: { values: [1, 2] }, mu: "pick(u, 0.25, 0.5)", Mx: "m * (s + mu * c)", Mn: "m * (s - mu * c)" });
  const DZ7x = ["m * s", "m * (s - mu * c)", "mu * m * c", "m * (s + mu)"], DZ7n = ["m * s", "m * (s + mu * c)", "mu * m * c", "m * (c - mu * s)"];
  const WZ7x = [isInt("Mx"), ...dist(["Mx", ...DZ7x])], WZ7n = [isInt("Mn"), ...dist(["Mn", ...DZ7n])];
  const SZ7x = X((w) => [
    w("Asılı yük dengede olduğundan ipteki gerilme T = M·g'dir. M büyüdükçe cisim eğik düzlemde yukarı kaymaya zorlanır; bu yüzden en büyük M değerinde statik sürtünme en büyük değerini alır ve eğim boyunca aşağı yönelir: f = μs·m·g·cos {deg}°.",
      "The hanging load is in equilibrium, so the rope tension is T = M·g. As M grows, the body tends to slide up the incline, so at the largest M the static friction reaches its maximum and points down the slope: f = μs·m·g·cos {deg}°.",
      "Die hängende Last ist im Gleichgewicht, daher ist die Seilkraft T = M·g. Mit wachsendem M neigt der Körper dazu, die Schräge hinaufzurutschen; beim größten M erreicht die Haftreibung ihren Höchstwert und zeigt hangabwärts: f = μs·m·g·cos {deg}°."),
    w("Eğime paralel denge: M·g = m·g·sin {deg}° + μs·m·g·cos {deg}° → M = {m}·({s} + {mu}·{c}) = {Mx} kg.",
      "Equilibrium along the slope: M·g = m·g·sin {deg}° + μs·m·g·cos {deg}° → M = {m}·({s} + {mu}·{c}) = {Mx} kg.",
      "Gleichgewicht entlang der Schräge: M·g = m·g·sin {deg}° + μs·m·g·cos {deg}° → M = {m}·({s} + {mu}·{c}) = {Mx} kg.")]);
  const SZ7n = X((w) => [
    w("Asılı yük dengede olduğundan ipteki gerilme T = M·g'dir. M küçüldükçe cisim eğik düzlemde aşağı kaymaya zorlanır; bu yüzden en küçük M değerinde statik sürtünme en büyük değerini alır ve eğim boyunca yukarı yönelir: f = μs·m·g·cos {deg}°.",
      "The hanging load is in equilibrium, so the rope tension is T = M·g. As M gets smaller, the body tends to slide down the incline, so at the smallest M the static friction reaches its maximum and points up the slope: f = μs·m·g·cos {deg}°.",
      "Die hängende Last ist im Gleichgewicht, daher ist die Seilkraft T = M·g. Wird M kleiner, neigt der Körper dazu, die Schräge hinabzurutschen; beim kleinsten M erreicht die Haftreibung ihren Höchstwert und zeigt hangaufwärts: f = μs·m·g·cos {deg}°."),
    w("Eğime paralel denge: M·g + μs·m·g·cos {deg}° = m·g·sin {deg}° → M = {m}·({s} − {mu}·{c}) = {Mn} kg.",
      "Equilibrium along the slope: M·g + μs·m·g·cos {deg}° = m·g·sin {deg}° → M = {m}·({s} − {mu}·{c}) = {Mn} kg.",
      "Gleichgewicht entlang der Schräge: M·g + μs·m·g·cos {deg}° = m·g·sin {deg}° → M = {m}·({s} − {mu}·{c}) = {Mn} kg.")]);
  const fZ7 = (ad, k, tur) => (v, f) => egikMakara(f, { deg: v.deg, ad, k, tur, e1: "m = " + f.n(v.m) + " kg", e2: "M = ?", mu: "μs = " + f.n(v.mu) });
  QB.add({
    id: "fiz12-vektor-egik-makara-surtunme-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p2-egik-makara", unit: "kg", decimals: 0,
    scenarios: [
      { // k1 rampada sandık, kum kovası (en büyük)
        vars: VZ7([20, 40, 60, 80]), where: WZ7x, answer: "Mx", distractors: DZ7x, steps: SZ7x, figure: fZ7("crate", 0.85, "kova"),
        text: X((w) => w("Bir depoda {deg}° eğimli bir rampadaki {m} kg kütleli sandık, rampanın tepesindeki sürtünmesiz makaradan geçen iple düşey asılı bir kum kovasına bağlıdır. Sandıkla rampa arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Sandığın kaymadan durabilmesi için kovanın kütlesi en fazla kaç kg olabilir? " + TZ[0],
          "In a warehouse a crate of mass {m} kg on a ramp inclined at {deg}° is tied by a rope over a frictionless pulley at the top of the ramp to a bucket of sand hanging vertically. The coefficient of static friction between crate and ramp is μs = {mu}. What is the largest mass of the bucket, in kg, for which the crate stays at rest? " + TZ[1],
          "In einem Lager ist eine Kiste der Masse {m} kg auf einer Rampe mit {deg}° Neigung über ein Seil und eine reibungsfreie Rolle am oberen Ende mit einem senkrecht hängenden Sandeimer verbunden. Die Haftreibungszahl zwischen Kiste und Rampe ist μs = {mu}. Wie groß darf die Masse des Eimers höchstens sein, damit die Kiste in Ruhe bleibt, in kg? " + TZ[2])),
      },
      { // k2 kızakta tekne, beton blok (en büyük)
        vars: VZ7([100, 200, 300, 400]), where: WZ7x, answer: "Mx", distractors: DZ7x, steps: SZ7x, figure: fZ7("boat", 0.8, "kutu"),
        text: X((w) => w("Bir tersanede {m} kg kütleli bir tekne, {deg}° eğimli bir kızakta duruyor. Tekne, kızağın üst ucundaki sürtünmesiz makaradan geçen bir halatla düşey asılı bir beton bloğa bağlıdır. Tekne ile kızak arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Teknenin yukarı kaymaması için beton bloğun kütlesi en fazla kaç kg olabilir? " + TZ[0],
          "In a boatyard a boat of mass {m} kg rests on a slipway inclined at {deg}°. A cable over a frictionless pulley at the top of the slipway ties it to a concrete block hanging vertically. The coefficient of static friction between boat and slipway is μs = {mu}. What is the largest mass of the block, in kg, for which the boat does not slide up? " + TZ[1],
          "In einer Werft liegt ein Boot der Masse {m} kg auf einer Slipanlage mit {deg}° Neigung. Ein Seil über eine reibungsfreie Rolle am oberen Ende verbindet es mit einem senkrecht hängenden Betonblock. Die Haftreibungszahl zwischen Boot und Slipanlage ist μs = {mu}. Wie groß darf die Masse des Blocks höchstens sein, damit das Boot nicht hinaufrutscht, in kg? " + TZ[2])),
      },
      { // k3 maden rampasında vagon, karşı ağırlık (en büyük)
        vars: VZ7([60, 120, 180, 240]), where: WZ7x, answer: "Mx", distractors: DZ7x, steps: SZ7x, figure: fZ7("wagon", 0.8, "kutu"),
        text: X((w) => w("Bir maden ocağında frenleri kilitli, {m} kg kütleli küçük bir vagon {deg}° eğimli bir rampada duruyor; vagon, rampanın tepesindeki sürtünmesiz makaradan geçen bir halatla düşey asılı bir karşı ağırlığa bağlıdır. Kilitli tekerlekler ile ray arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Vagonun yukarı kaymaması için karşı ağırlığın kütlesi en fazla kaç kg olabilir? " + TZ[0],
          "In a mine a small wagon of mass {m} kg with locked brakes rests on a ramp inclined at {deg}°; a cable over a frictionless pulley at the top of the ramp ties it to a counterweight hanging vertically. The coefficient of static friction between the locked wheels and the rail is μs = {mu}. What is the largest mass of the counterweight, in kg, for which the wagon does not slide up? " + TZ[1],
          "In einem Bergwerk steht ein kleiner Wagen der Masse {m} kg mit blockierten Bremsen auf einer Rampe mit {deg}° Neigung; ein Seil über eine reibungsfreie Rolle oben an der Rampe verbindet ihn mit einem senkrecht hängenden Gegengewicht. Die Haftreibungszahl zwischen blockierten Rädern und Schiene ist μs = {mu}. Wie groß darf die Masse des Gegengewichts höchstens sein, damit der Wagen nicht hinaufrutscht, in kg? " + TZ[2])),
      },
      { // k4 taş ocağında mermer blok (en küçük)
        vars: VZ7([100, 200, 300, 400]), where: WZ7n, answer: "Mn", distractors: DZ7n, steps: SZ7n, figure: fZ7("crate", 0.9, "kutu"),
        text: X((w) => w("Bir taş ocağında {m} kg kütleli bir mermer blok, {deg}° eğimli kaygan bir rampada duruyor. Blok, rampanın tepesindeki sürtünmesiz makaradan geçen bir halatla düşey asılı bir karşı ağırlığa bağlıdır. Blok ile rampa arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Bloğun aşağı kaymaması için karşı ağırlığın kütlesi en az kaç kg olmalıdır? " + TZ[0],
          "In a quarry a marble block of mass {m} kg rests on a smooth ramp inclined at {deg}°. A cable over a frictionless pulley at the top of the ramp ties it to a counterweight hanging vertically. The coefficient of static friction between block and ramp is μs = {mu}. What is the smallest mass of the counterweight, in kg, that keeps the block from sliding down? " + TZ[1],
          "In einem Steinbruch liegt ein Marmorblock der Masse {m} kg auf einer glatten Rampe mit {deg}° Neigung. Ein Seil über eine reibungsfreie Rolle oben an der Rampe verbindet ihn mit einem senkrecht hängenden Gegengewicht. Die Haftreibungszahl zwischen Block und Rampe ist μs = {mu}. Wie groß muss die Masse des Gegengewichts mindestens sein, damit der Block nicht hinabrutscht, in kg? " + TZ[2])),
      },
      { // k5 karlı yamaçta kızak (en küçük)
        vars: VZ7([20, 40, 60, 80]), where: WZ7n, answer: "Mn", distractors: DZ7n, steps: SZ7n, figure: fZ7("sled", 0.8, "torba"),
        text: X((w) => w("Bir dağ evinin önündeki {deg}° eğimli karlı yamaçta, erzak yüklü {m} kg kütleli bir kızak duruyor. Kızak, yamacın tepesindeki ağaca bağlı sürtünmesiz bir makaradan geçen iple, düşey asılı bir kum torbasına bağlıdır. Kızak ile kar arasındaki statik sürtünme katsayısı μs = {mu} değerindedir. Kızağın aşağı kaymaması için kum torbasının kütlesi en az kaç kg olmalıdır? " + TZ[0],
          "On a snowy slope inclined at {deg}° in front of a mountain hut, a sledge of mass {m} kg loaded with supplies is at rest. A rope over a frictionless pulley tied to a tree at the top of the slope connects the sledge to a sandbag hanging vertically. The coefficient of static friction between sledge and snow is μs = {mu}. What is the smallest mass of the sandbag, in kg, that keeps the sledge from sliding down? " + TZ[1],
          "Am verschneiten Hang mit {deg}° Neigung vor einer Berghütte steht ein mit Vorräten beladener Schlitten der Masse {m} kg. Ein Seil über eine reibungsfreie Rolle, die oben an einem Baum befestigt ist, verbindet den Schlitten mit einem senkrecht hängenden Sandsack. Die Haftreibungszahl zwischen Schlitten und Schnee ist μs = {mu}. Wie groß muss die Masse des Sandsacks mindestens sein, damit der Schlitten nicht hinabrutscht, in kg? " + TZ[2])),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-kure-duvar" (12 | vektör | zor): ip uzunluğu ve yarıçaptan açı, ip gerilmesi
  // =====================================================================================
  const VZ8 = (Rs, Ws) => ({ q: { values: [1, 2] }, R: { values: Rs }, L: "pick(q, 2 * R / 3, R / 4)", sn: "pick(q, 0.6, 0.8)", cs: "pick(q, 0.8, 0.6)", W: { values: Ws }, T: "W / cs" });
  const DZ8 = ["W * cs", "W / sn", "W * sn / cs", "W"];
  const WZ8 = [isInt("L"), isInt("T"), ...dist(["T", ...DZ8])];
  const SZ8 = X((w) => [
    w("İp küreye, uzantısı kürenin merkezinden geçecek biçimde bağlıdır. Duvara değen kürenin merkezi duvardan r kadar uzaktadır; bağlantı noktasından merkeze uzaklık L + r = {=L+R} cm olduğundan ipin duvarla yaptığı açı için sin θ = r / (L + r) = {R} / {=L+R} = {sn} olur.",
      "The rope is tied so that its extension passes through the centre of the sphere. The sphere touches the wall, so its centre is r from the wall; the distance from the fixing point to the centre is L + r = {=L+R} cm, so for the angle of the rope with the wall sin θ = r / (L + r) = {R} / {=L+R} = {sn}.",
      "Das Seil ist so befestigt, dass seine Verlängerung durch den Kugelmittelpunkt geht. Die Kugel berührt die Wand, ihr Mittelpunkt ist also r von der Wand entfernt; der Abstand vom Befestigungspunkt zum Mittelpunkt ist L + r = {=L+R} cm, daher gilt für den Winkel des Seils mit der Wand sin θ = r / (L + r) = {R} / {=L+R} = {sn}."),
    w("Duvarın tepkisi yataydır, düşey dengeyi yalnız ipin düşey bileşeni sağlar: T·cos θ = G → T = {W} / {cs} = {T} N.",
      "The wall's normal force is horizontal, so only the vertical component of the rope balances the weight: T·cos θ = G → T = {W} / {cs} = {T} N.",
      "Die Normalkraft der Wand ist waagerecht, also gleicht nur die senkrechte Komponente des Seils die Gewichtskraft aus: T·cos θ = G → T = {W} / {cs} = {T} N.")]);
  const fZ8 = (cizim) => (v, f) => kureDuvar(f, { deg: v.q === 1 ? 37 : 53, r: 34, cizim, Lpx: v.q === 1 ? 34 * 2 / 3 : 34 / 4, aEt: "θ", Tet: "T = ?", G: "G = " + f.n(v.W) + " N", Lr: "r = " + f.n(v.R) + " cm, L = " + f.n(v.L) + " cm" });
  const TN8 = ["(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)", "(sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)", "(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)"];
  QB.add({
    id: "fiz12-vektor-kure-duvar-ip-boyu-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p2-kure-duvar", unit: "N", decimals: 0,
    scenarios: [
      { // k1 file içinde top
        vars: VZ8([12, 24], [12, 24, 36, 48]), where: WZ8, answer: "T", distractors: DZ8, steps: SZ8, figure: fZ8("file"),
        text: X((w) => w("Bir spor salonunda yarıçapı {R} cm olan bir sağlık topu, file içinde ve {L} cm uzunluğundaki bir iple düşey duvara asılmıştır. İpin uzantısı topun merkezinden geçiyor ve top duvara yaslanmış hâlde dengede duruyor. Topun ağırlığı {W} N olduğuna göre ipteki gerilme kuvveti kaç N'dur? (Duvar sürtünmesizdir.) " + TN8[0],
          "In a gym a medicine ball of radius {R} cm hangs in a net from a vertical wall by a rope {L} cm long. The extension of the rope passes through the centre of the ball, and the ball rests against the wall in equilibrium. The ball weighs {W} N; what is the tension in the rope, in N? (The wall is frictionless.) " + TN8[1],
          "In einer Turnhalle hängt ein Medizinball mit dem Radius {R} cm in einem Netz an einem {L} cm langen Seil an einer senkrechten Wand. Die Verlängerung des Seils geht durch den Mittelpunkt des Balls, der Ball liegt im Gleichgewicht an der Wand. Der Ball hat die Gewichtskraft {W} N; wie groß ist die Kraft im Seil, in N? (Die Wand ist reibungsfrei.) " + TN8[2])),
      },
      { // k2 dekoratif cam küre
        vars: VZ8([12, 24, 36], [24, 36, 48, 60]), where: WZ8, answer: "T", distractors: DZ8, steps: SZ8, figure: fZ8("cam"),
        text: X((w) => w("Bir otel lobisinde yarıçapı {R} cm olan dekoratif bir cam küre, {L} cm uzunluğundaki bir zincirle düşey duvara asılmış ve duvara yaslanmış hâlde dengede duruyor. Zincirin uzantısı kürenin merkezinden geçiyor. Kürenin ağırlığı {W} N olduğuna göre zincirdeki gerilme kuvveti kaç N'dur? (Duvar sürtünmesizdir.) " + TN8[0],
          "In a hotel lobby a decorative glass sphere of radius {R} cm hangs from a vertical wall by a chain {L} cm long and rests against the wall in equilibrium. The extension of the chain passes through the centre of the sphere. The sphere weighs {W} N; what is the tension in the chain, in N? (The wall is frictionless.) " + TN8[1],
          "In einer Hotelhalle hängt eine dekorative Glaskugel mit dem Radius {R} cm an einer {L} cm langen Kette an einer senkrechten Wand und liegt im Gleichgewicht an ihr an. Die Verlängerung der Kette geht durch den Kugelmittelpunkt. Die Kugel hat die Gewichtskraft {W} N; wie groß ist die Kraft in der Kette, in N? (Die Wand ist reibungsfrei.) " + TN8[2])),
      },
      { // k3 küre biçimli duvar saati
        vars: VZ8([12, 24], [36, 48, 60, 72]), where: WZ8, answer: "T", distractors: DZ8, steps: SZ8, figure: fZ8("saat"),
        text: X((w) => w("Bir tren garında yarıçapı {R} cm olan küre biçimli bir saat, {L} cm uzunluğundaki bir çelik halatla düşey bir sütuna asılmış ve sütuna yaslanmış hâlde dengede duruyor. Halatın uzantısı saatin merkezinden geçiyor. Saatin ağırlığı {W} N olduğuna göre halattaki gerilme kuvveti kaç N'dur? (Sütun yüzeyi sürtünmesizdir.) " + TN8[0],
          "At a railway station a spherical clock of radius {R} cm hangs from a vertical column by a steel cable {L} cm long and rests against the column in equilibrium. The extension of the cable passes through the centre of the clock. The clock weighs {W} N; what is the tension in the cable, in N? (The column surface is frictionless.) " + TN8[1],
          "In einem Bahnhof hängt eine kugelförmige Uhr mit dem Radius {R} cm an einem {L} cm langen Stahlseil an einer senkrechten Säule und liegt im Gleichgewicht an ihr an. Die Verlängerung des Seils geht durch den Mittelpunkt der Uhr. Die Uhr hat die Gewichtskraft {W} N; wie groß ist die Kraft im Seil, in N? (Die Säulenoberfläche ist reibungsfrei.) " + TN8[2])),
      },
      { // k4 iskelede şamandıra
        vars: VZ8([24, 36, 48], [60, 72, 96, 120]), where: WZ8, answer: "T", distractors: DZ8, steps: SZ8, figure: fZ8("samandira"),
        text: X((w) => w("Bir iskelede bakım için sudan çıkarılan, yarıçapı {R} cm olan küre biçimli bir şamandıra, {L} cm uzunluğundaki bir halatla iskelenin düşey beton duvarına asılmış ve duvara yaslanmış hâlde dengede duruyor. Halatın uzantısı şamandıranın merkezinden geçiyor. Şamandıranın ağırlığı {W} N olduğuna göre halattaki gerilme kuvveti kaç N'dur? (Duvar sürtünmesizdir.) " + TN8[0],
          "On a pier a spherical buoy of radius {R} cm, taken out of the water for maintenance, hangs from the pier's vertical concrete wall by a rope {L} cm long and rests against the wall in equilibrium. The extension of the rope passes through the centre of the buoy. The buoy weighs {W} N; what is the tension in the rope, in N? (The wall is frictionless.) " + TN8[1],
          "An einem Steg hängt eine zur Wartung aus dem Wasser geholte kugelförmige Boje mit dem Radius {R} cm an einem {L} cm langen Seil an der senkrechten Betonwand des Stegs und liegt im Gleichgewicht an ihr an. Die Verlängerung des Seils geht durch den Mittelpunkt der Boje. Die Boje hat die Gewichtskraft {W} N; wie groß ist die Kraft im Seil, in N? (Die Wand ist reibungsfrei.) " + TN8[2])),
      },
      { // k5 kafe duvarında top lamba
        vars: VZ8([12, 24], [12, 24, 36]), where: WZ8, answer: "T", distractors: DZ8, steps: SZ8, figure: fZ8("top"),
        text: X((w) => w("Bir kafede yarıçapı {R} cm olan, top biçiminde süslenmiş bir lamba, {L} cm uzunluğundaki bir kordonla düşey duvara asılmış ve duvara yaslanmış hâlde dengede duruyor. Kordonun uzantısı lambanın merkezinden geçiyor. Lambanın ağırlığı {W} N olduğuna göre kordondaki gerilme kuvveti kaç N'dur? (Duvar sürtünmesizdir.) " + TN8[0],
          "In a café a lamp shaped and decorated like a ball, of radius {R} cm, hangs from a vertical wall by a cord {L} cm long and rests against the wall in equilibrium. The extension of the cord passes through the centre of the lamp. The lamp weighs {W} N; what is the tension in the cord, in N? (The wall is frictionless.) " + TN8[1],
          "In einem Café hängt eine wie ein Ball geformte Lampe mit dem Radius {R} cm an einer {L} cm langen Schnur an einer senkrechten Wand und liegt im Gleichgewicht an ihr an. Die Verlängerung der Schnur geht durch den Mittelpunkt der Lampe. Die Lampe hat die Gewichtskraft {W} N; wie groß ist die Kraft in der Schnur, in N? (Die Wand ist reibungsfrei.) " + TN8[2])),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p2-dik-ipler" (12 | vektör | zor): uzunluklardan dik ipler ve ip gerilmesi
  // =====================================================================================
  const VZ9 = (us, Ws) => ({ q: { values: [1, 2] }, aU: "pick(q, 3, 4)", bU: "pick(q, 4, 3)", u: { values: us }, a: "aU * u", b: "bU * u", D: "5 * u", W: { values: Ws }, T: "W * bU / 5" });
  const DZ9 = ["W * aU / 5", "W / 2", "W * aU / bU", "W"];
  const WZ9 = [isInt("T"), ...dist(["T", ...DZ9])];
  const SZ9 = X((w) => [
    w("İpler ve tavan bir üçgen oluşturur: {a}² + {b}² = {=a*a+b*b} = {D}² olduğundan bu üçgen dik üçgendir, yani iki ip düğümde birbirine diktir.",
      "The ropes and the ceiling form a triangle: {a}² + {b}² = {=a*a+b*b} = {D}², so it is a right triangle, i.e. the two ropes are perpendicular at the knot.",
      "Die Seile und die Decke bilden ein Dreieck: {a}² + {b}² = {=a*a+b*b} = {D}², also ist es rechtwinklig, d. h. die beiden Seile stehen am Knoten senkrecht zueinander."),
    w("Ağırlık bu iki dik ip doğrultusuna ayrılır. Uzunluğu {a} cm olan ipin tavanla yaptığı açı φ için sin φ = {b} / {D}; bu ipin düşeyle yaptığı açı α = 90° − φ olduğundan cos α = sin φ = {=bU/5} olur.",
      "Split the weight along the two perpendicular ropes. For the angle φ of the {a} cm rope with the ceiling, sin φ = {b} / {D}; the rope makes α = 90° − φ with the vertical, so cos α = sin φ = {=bU/5}.",
      "Die Gewichtskraft wird in die beiden senkrechten Seilrichtungen zerlegt. Für den Winkel φ des {a} cm langen Seils mit der Decke gilt sin φ = {b} / {D}; dieses Seil bildet α = 90° − φ mit der Senkrechten, also cos α = sin φ = {=bU/5}."),
    w("Dik iplerde her ipin gerilmesi, ağırlığın o ip doğrultusundaki bileşenidir: T = G·cos α = {W}·{=bU/5} = {T} N.",
      "With perpendicular ropes, each tension is the component of the weight along that rope: T = G·cos α = {W}·{=bU/5} = {T} N.",
      "Bei senkrechten Seilen ist jede Seilkraft die Komponente der Gewichtskraft in Seilrichtung: T = G·cos α = {W}·{=bU/5} = {T} N.")]);
  const fZ9 = (tur, tabela) => (v, f) => asili(f, { aL: Math.asin(v.aU / 5) / RAD, aR: Math.asin(v.bU / 5) / RAD, dik: true, dim: f.n(v.D) + " cm", ipL: f.n(v.a) + " cm", ipR: f.n(v.b) + " cm", tur, tabela, G: "G = " + f.n(v.W) + " N", ky: 136 });
  QB.add({
    id: "fiz12-vektor-ip-uzunluk-dik-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p2-dik-ipler", unit: "N", decimals: 0,
    scenarios: [
      { // k1 tabela
        vars: VZ9([10, 12, 15], [50, 100, 150]), where: WZ9, answer: "T", distractors: DZ9, steps: SZ9, figure: fZ9("tabela", ""),
        text: X((w) => w("Bir kitapçının girişindeki {W} N ağırlığındaki tabela, uzunlukları {a} cm ve {b} cm olan iki zincirle tavana asılmıştır. Zincirler tabelanın tepesindeki aynı halkada birleşiyor ve tavandaki bağlantı noktaları arasındaki uzaklık {D} cm. Uzunluğu {a} cm olan zincirdeki gerilme kuvveti kaç N'dur?",
          "At the entrance of a bookshop a sign of weight {W} N hangs from the ceiling by two chains {a} cm and {b} cm long. The chains meet at the same ring above the sign, and the fixing points on the ceiling are {D} cm apart. What is the tension in the {a} cm chain, in N?",
          "Am Eingang einer Buchhandlung hängt ein Schild mit der Gewichtskraft {W} N an zwei Ketten der Längen {a} cm und {b} cm an der Decke. Die Ketten treffen sich im selben Ring über dem Schild, und die Befestigungspunkte an der Decke sind {D} cm voneinander entfernt. Wie groß ist die Kraft in der {a} cm langen Kette, in N?")),
      },
      { // k2 avize
        vars: VZ9([10, 20], [100, 150, 200, 250]), where: WZ9, answer: "T", distractors: DZ9, steps: SZ9, figure: fZ9("avize"),
        text: X((w) => w("Bir düğün salonunda {W} N ağırlığındaki bir avize, uzunlukları {a} cm ve {b} cm olan iki çelik halatla tavana asılmıştır. Halatlar avizenin tepesinde bir düğümde birleşiyor; tavandaki bağlantı noktaları arasındaki uzaklık {D} cm. Uzunluğu {a} cm olan halattaki gerilme kuvveti kaç N'dur?",
          "In a wedding hall a chandelier of weight {W} N hangs from the ceiling by two steel cables {a} cm and {b} cm long. The cables meet at a knot above the chandelier; the fixing points on the ceiling are {D} cm apart. What is the tension in the {a} cm cable, in N?",
          "In einem Festsaal hängt ein Kronleuchter mit der Gewichtskraft {W} N an zwei Stahlseilen der Längen {a} cm und {b} cm an der Decke. Die Seile treffen sich in einem Knoten über dem Leuchter; die Befestigungspunkte an der Decke sind {D} cm voneinander entfernt. Wie groß ist die Kraft im {a} cm langen Seil, in N?")),
      },
      { // k3 sahne spotu
        vars: VZ9([10, 12, 15], [25, 50, 75]), where: WZ9, answer: "T", distractors: DZ9, steps: SZ9, figure: fZ9("spot"),
        text: X((w) => w("Bir okul tiyatrosunda {W} N ağırlığındaki bir spot ışığı, uzunlukları {a} cm ve {b} cm olan iki kabloyla tavandaki kirişe asılmıştır. Kablolar spotun tepesindeki aynı halkada birleşiyor; kiriş üzerindeki bağlantı noktaları arasındaki uzaklık {D} cm. Uzunluğu {a} cm olan kablodaki gerilme kuvveti kaç N'dur?",
          "In a school theatre a spotlight of weight {W} N hangs from a ceiling beam by two cables {a} cm and {b} cm long. The cables meet at the same ring above the spotlight; the fixing points on the beam are {D} cm apart. What is the tension in the {a} cm cable, in N?",
          "In einem Schultheater hängt ein Scheinwerfer mit der Gewichtskraft {W} N an zwei Kabeln der Längen {a} cm und {b} cm an einem Deckenträger. Die Kabel treffen sich im selben Ring über dem Scheinwerfer; die Befestigungspunkte am Träger sind {D} cm voneinander entfernt. Wie groß ist die Kraft im {a} cm langen Kabel, in N?")),
      },
      { // k4 saksı
        vars: VZ9([8, 10, 12], [25, 50, 75, 100]), where: WZ9, answer: "T", distractors: DZ9, steps: SZ9, figure: fZ9("saksi"),
        text: X((w) => w("Bir kış bahçesinde {W} N ağırlığındaki asma saksı, uzunlukları {a} cm ve {b} cm olan iki iple tavandaki iki kancaya asılmıştır. İpler saksının askı halkasında birleşiyor; kancalar arasındaki uzaklık {D} cm. Uzunluğu {a} cm olan ipteki gerilme kuvveti kaç N'dur?",
          "In a conservatory a hanging pot of weight {W} N hangs from two hooks in the ceiling by two ropes {a} cm and {b} cm long. The ropes meet at the pot's hanging ring; the hooks are {D} cm apart. What is the tension in the {a} cm rope, in N?",
          "In einem Wintergarten hängt eine Hängeampel mit der Gewichtskraft {W} N an zwei Seilen der Längen {a} cm und {b} cm an zwei Deckenhaken. Die Seile treffen sich im Aufhängering der Ampel; die Haken sind {D} cm voneinander entfernt. Wie groß ist die Kraft im {a} cm langen Seil, in N?")),
      },
      { // k5 kuş kafesi
        vars: VZ9([6, 8, 10], [10, 15, 20, 25]), where: WZ9, answer: "T", distractors: DZ9, steps: SZ9, figure: fZ9("kafes"),
        text: X((w) => w("Bir verandada {W} N ağırlığındaki kuş kafesi, uzunlukları {a} cm ve {b} cm olan iki zincirle saçaktaki iki kancaya asılmıştır. Zincirler kafesin tepesindeki halkada birleşiyor; kancalar arasındaki uzaklık {D} cm. Uzunluğu {a} cm olan zincirdeki gerilme kuvveti kaç N'dur?",
          "On a porch a birdcage of weight {W} N hangs from two hooks under the eaves by two chains {a} cm and {b} cm long. The chains meet at the ring on top of the cage; the hooks are {D} cm apart. What is the tension in the {a} cm chain, in N?",
          "Auf einer Veranda hängt ein Vogelkäfig mit der Gewichtskraft {W} N an zwei Ketten der Längen {a} cm und {b} cm an zwei Haken unter dem Vordach. Die Ketten treffen sich im Ring oben am Käfig; die Haken sind {D} cm voneinander entfernt. Wie groß ist die Kraft in der {a} cm langen Kette, in N?")),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-yatay-egik-ip" (12 | vektör | zor): iki ipin dayanımına göre asılabilecek en büyük yük
  // =====================================================================================
  // Soldaki duvara yatay ip, sağ üstte tavana eğik ip; iplerin dayanım sınırları yazılı. o: {deg, tur, eH, eE, G}
  const yatayEgik2 = (f, o) => {
    const s = f.svg(340, 200), wx = 44, kx = 168, ky = 98, ty = 24, h = ky - ty, tx = kx + h * Math.tan(o.deg * RAD);
    s.add(f.duvar(wx, 40, 190, -1), f.tavan(kx - 20, tx + 30, ty));
    s.add(f.line(wx, ky, kx, ky), f.line(kx, ky, tx, ty), f.dashed(kx, ky, kx, ty + 6), f.dot(kx, ky, 2.5));
    s.add(H(f, kx + 10, ky - 40, o.deg + "°", { size: 11, a: "start" }));
    s.add(H(f, (wx + kx) / 2, ky - 10, o.eH, { cls: "acc" }), H(f, (kx + tx) / 2 + 16, (ky + ty) / 2 + 10, o.eE, { cls: "acc", a: "start" }));
    s.add(f.line(kx, ky, kx, ky + 14), yuk(f, o.tur, kx, ky + 14));
    s.add(H(f, kx + 44, ky + 40, o.G, { a: "start" }));
    return s;
  };
  const VZ13 = (Ts, Th) => ({ ...AC, Ts: { values: Ts }, Th: { values: Th }, Ws: "Ts * c", Wh: "Th * c / s", Wm: "min(Ws, Wh)" });
  const DZ13 = ["max(Ws, Wh)", "Ts", "Th", "Ts + Th"];
  const WZ13 = [isInt("Wm"), ...dist(["Wm", ...DZ13])];
  const SZ13 = X((w) => [
    w("Düğümde denge: eğik ipin düşey bileşeni ağırlığı, yatay bileşeni yatay ipi dengeler. T_eğik·cos {deg}° = G ve T_yatay = T_eğik·sin {deg}° = G·tan {deg}°.",
      "Equilibrium at the knot: the vertical component of the slanted rope balances the weight and its horizontal component balances the horizontal rope. T_slanted·cos {deg}° = G and T_horizontal = T_slanted·sin {deg}° = G·tan {deg}°.",
      "Gleichgewicht am Knoten: Die senkrechte Komponente des schrägen Seils gleicht die Gewichtskraft aus, die waagerechte das waagerechte Seil. T_schräg·cos {deg}° = G und T_waagerecht = T_schräg·sin {deg}° = G·tan {deg}°."),
    w("Her ip için yükün sınırı: eğik ip G ≤ {Ts}·{c} = {=Ts*c} N, yatay ip G ≤ {Th}·{c} / {s} = {=Th*c/s} N.",
      "The load limit set by each rope: slanted rope G ≤ {Ts}·{c} = {=Ts*c} N, horizontal rope G ≤ {Th}·{c} / {s} = {=Th*c/s} N.",
      "Die Lastgrenze jedes Seils: schräges Seil G ≤ {Ts}·{c} = {=Ts*c} N, waagerechtes Seil G ≤ {Th}·{c} / {s} = {=Th*c/s} N."),
    w("İki ipin de kopmaması gerektiğinden küçük olan sınır geçerlidir: G en fazla {Wm} N olabilir.",
      "Neither rope may break, so the smaller limit applies: G can be at most {Wm} N.",
      "Keines der Seile darf reißen, also gilt die kleinere Grenze: G darf höchstens {Wm} N betragen.")]);
  const fZ13 = (tur) => (v, f) => yatayEgik2(f, { deg: v.deg, tur, eH: "≤ " + f.n(v.Th) + " N", eE: "≤ " + f.n(v.Ts) + " N", G: "G = ?" });
  QB.add({
    id: "fiz12-vektor-yatay-egik-dayanim-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p1-yatay-egik-ip", unit: "N", decimals: 0,
    scenarios: [
      { // k1 dükkân tabelası
        vars: VZ13([100, 150, 200, 250], [60, 120, 180, 240]), where: WZ13, answer: "Wm", distractors: DZ13, steps: SZ13, figure: fZ13("tabela"),
        text: X((w) => w("Bir dükkânın önüne asılacak tabela için iki ip kullanılacak: biri duvardaki halkaya yatay bağlanacak, diğeri saçağa bağlanıp düşeyle {deg}° açı yapacak. Yatay ip en çok {Th} N, eğik ip en çok {Ts} N gerilmeye dayanabiliyor. İpler kopmadan asılabilecek tabelanın ağırlığı en fazla kaç N olabilir? " + TG,
          "A shop sign is to be hung from two ropes: one tied horizontally to a ring in the wall, the other tied to the eaves at {deg}° to the vertical. The horizontal rope can take at most {Th} N and the slanted rope at most {Ts} N. What is the greatest weight of the sign, in N, that can hang without a rope breaking? " + TG,
          "Ein Ladenschild soll an zwei Seilen hängen: eines waagerecht an einem Ring in der Wand, das andere am Vordach, {deg}° zur Senkrechten. Das waagerechte Seil hält höchstens {Th} N, das schräge höchstens {Ts} N aus. Welche Gewichtskraft darf das Schild höchstens haben, ohne dass ein Seil reißt, in N? " + TG)),
      },
      { // k2 fener
        vars: VZ13([50, 75, 100, 125], [36, 60, 84, 96]), where: WZ13, answer: "Wm", distractors: DZ13, steps: SZ13, figure: fZ13("lamba"),
        text: X((w) => w("Bir bahçe kapısının üstüne bir fener asılacak: fener, kapı direğine yatay bağlanan bir iple ve kemere bağlanıp düşeyle {deg}° açı yapan ikinci bir iple tutulacak. Yatay ip en çok {Th} N, eğik ip en çok {Ts} N gerilmeye dayanabiliyor. Bu düzenekle asılabilecek fenerin ağırlığı en fazla kaç N'dur? " + TG,
          "A lantern is to hang above a garden gate, held by a rope tied horizontally to the gatepost and a second rope tied to the arch at {deg}° to the vertical. The horizontal rope can take at most {Th} N and the slanted rope at most {Ts} N. What is the greatest weight of lantern, in N, that this set-up can hold? " + TG,
          "Über einem Gartentor soll eine Laterne hängen, gehalten von einem waagerecht am Torpfosten befestigten Seil und einem zweiten Seil zum Bogen, {deg}° zur Senkrechten. Das waagerechte Seil hält höchstens {Th} N, das schräge höchstens {Ts} N aus. Welche Gewichtskraft darf die Laterne höchstens haben, in N? " + TG)),
      },
      { // k3 spot
        vars: VZ13([200, 250, 300, 350], [120, 180, 240, 300]), where: WZ13, answer: "Wm", distractors: DZ13, steps: SZ13, figure: fZ13("spot"),
        text: X((w) => w("Bir konser sahnesinde bir spot, yan duvara yatay bağlanan bir kablo ile tavan kirişine bağlanıp düşeyle {deg}° açı yapan ikinci bir kabloyla asılacak. Yatay kablo en çok {Th} N, eğik kablo en çok {Ts} N gerilmeye dayanabiliyor. Kablolar kopmadan asılabilecek spotun ağırlığı en fazla kaç N olabilir? " + TG,
          "On a concert stage a spotlight is to hang from a cable tied horizontally to the side wall and a second cable tied to a ceiling beam at {deg}° to the vertical. The horizontal cable can take at most {Th} N and the slanted cable at most {Ts} N. What is the greatest weight of spotlight, in N, that can hang without a cable breaking? " + TG,
          "Auf einer Konzertbühne soll ein Scheinwerfer an einem waagerecht an der Seitenwand befestigten Kabel und einem zweiten Kabel zum Deckenträger, {deg}° zur Senkrechten, hängen. Das waagerechte Kabel hält höchstens {Th} N, das schräge höchstens {Ts} N aus. Welche Gewichtskraft darf der Scheinwerfer höchstens haben, ohne dass ein Kabel reißt, in N? " + TG)),
      },
      { // k4 kuş kafesi
        vars: VZ13([25, 50, 75, 100], [12, 24, 36, 48, 60]), where: WZ13, answer: "Wm", distractors: DZ13, steps: SZ13, figure: fZ13("kafes"),
        text: X((w) => w("Bir balkonda bir kuş kafesi, duvara yatay bağlanan bir zincir ile balkon tavanına bağlanıp düşeyle {deg}° açı yapan ikinci bir zincirle asılacak. Yatay zincir en çok {Th} N, eğik zincir en çok {Ts} N gerilmeye dayanabiliyor. Zincirler kopmadan asılabilecek kafesin ağırlığı en fazla kaç N olabilir? " + TG,
          "On a balcony a birdcage is to hang from a chain tied horizontally to the wall and a second chain tied to the balcony ceiling at {deg}° to the vertical. The horizontal chain can take at most {Th} N and the slanted chain at most {Ts} N. What is the greatest weight of the cage, in N, that can hang without a chain breaking? " + TG,
          "Auf einem Balkon soll ein Vogelkäfig an einer waagerecht an der Wand befestigten Kette und einer zweiten Kette zur Balkondecke, {deg}° zur Senkrechten, hängen. Die waagerechte Kette hält höchstens {Th} N, die schräge höchstens {Ts} N aus. Welche Gewichtskraft darf der Käfig höchstens haben, ohne dass eine Kette reißt, in N? " + TG)),
      },
      { // k5 kuş yemliği
        vars: VZ13([20, 30, 40, 50], [12, 24, 36]), where: WZ13, answer: "Wm", distractors: DZ13, steps: SZ13, figure: fZ13("yemlik"),
        text: X((w) => w("Bir okul bahçesinde bir kuş yemliği, ağaç gövdesine yatay bağlanan bir iple ve üstteki dala bağlanıp düşeyle {deg}° açı yapan ikinci bir iple asılacak. Yatay ip en çok {Th} N, eğik ip en çok {Ts} N gerilmeye dayanabiliyor. İpler kopmadan asılabilecek dolu yemliğin ağırlığı en fazla kaç N olabilir? " + TG,
          "In a school garden a bird feeder is to hang from a rope tied horizontally to a tree trunk and a second rope tied to the branch above at {deg}° to the vertical. The horizontal rope can take at most {Th} N and the slanted rope at most {Ts} N. What is the greatest weight of the full feeder, in N, that can hang without a rope breaking? " + TG,
          "In einem Schulgarten soll ein Futterhäuschen an einem waagerecht am Stamm befestigten Seil und einem zweiten Seil zum Ast darüber, {deg}° zur Senkrechten, hängen. Das waagerechte Seil hält höchstens {Th} N, das schräge höchstens {Ts} N aus. Welche Gewichtskraft darf das volle Häuschen höchstens haben, ohne dass ein Seil reißt, in N? " + TG)),
      },
    ],
  });

  // =====================================================================================
  // Aile "v12p1-yatay-itme" (12 | vektör | zor): ip boyu ve yatay sapmadan, yükü kenarda tutan yatay kuvvet
  // =====================================================================================
  const VZ15 = (us, Ws) => ({ q: { values: [1, 2] }, dU: "pick(q, 3, 4)", hU: "pick(q, 4, 3)", u: { values: us }, L: "5 * u", d: "dU * u", W: { values: Ws }, F: "W * dU / hU" });
  const DZ15 = ["W * dU / 5", "W * hU / dU", "W * 5 / hU", "W"];
  const WZ15 = [isInt("F"), ...dist(["F", ...DZ15])];
  const SZ15 = (lu, fu) => X((w) => [
    w("Asılma noktası ile yükün arasındaki düşey uzaklık h = √(L² − d²) = √({L}² − {d}²) = {=hU*u} " + lu + ". İpin düşeyle yaptığı açı için tan θ = d / h = {d} / {=hU*u}.",
      "The vertical distance between the fixing point and the load is h = √(L² − d²) = √({L}² − {d}²) = {=hU*u} " + lu + ". For the angle of the rope with the vertical, tan θ = d / h = {d} / {=hU*u}.",
      "Der senkrechte Abstand zwischen Aufhängepunkt und Last ist h = √(L² − d²) = √({L}² − {d}²) = {=hU*u} " + lu + ". Für den Winkel des Seils mit der Senkrechten gilt tan θ = d / h = {d} / {=hU*u}."),
    w("Düğümde denge: T·cos θ = G ve T·sin θ = F. Taraf tarafa bölersek F = G·tan θ = {W}·{d} / {=hU*u} = {F} " + fu + ".",
      "Equilibrium at the knot: T·cos θ = G and T·sin θ = F. Dividing, F = G·tan θ = {W}·{d} / {=hU*u} = {F} " + fu + ".",
      "Gleichgewicht am Knoten: T·cos θ = G und T·sin θ = F. Division ergibt F = G·tan θ = {W}·{d} / {=hU*u} = {F} " + fu + ".")]);
  const fZ15 = (tur, lu, fu) => (v, f) => tekIp(f, { deg: Math.asin(v.dU / 5) / RAD, tur, Tet: "L = " + f.n(v.L) + " " + lu, Fet: "F = ?", dimD: "d = " + f.n(v.d) + " " + lu, G: "G = " + f.n(v.W) + " " + fu });
  QB.add({
    id: "fiz12-vektor-sapma-yatay-kuvvet-zor", subject: "fizik", topic: "vektor", grade: 12, level: 3,
    aile: "v12p1-yatay-itme", unit: "N", decimals: 0,
    scenarios: [
      { // k1 yıkım güllesi
        vars: VZ15([2, 3, 4], [12, 24, 36]), where: WZ15, answer: "F", distractors: DZ15, steps: SZ15("m", "kN"), figure: fZ15("gulle", "m", "kN"), unit: "kN",
        text: X((w) => w("Bir yıkım alanında {W} kN ağırlığındaki yıkım güllesi, {L} m uzunluğundaki vinç halatına asılıdır. Gülle, yatay bir çekme halatıyla kenara çekilip asılma noktasının düşeyinden yatayda {d} m uzakta dengede tutuluyor. Çekme halatının uyguladığı yatay kuvvet kaç kN'dur?",
          "At a demolition site a wrecking ball of weight {W} kN hangs from a crane cable {L} m long. A horizontal pull cable holds the ball aside in equilibrium, {d} m horizontally from the vertical through the fixing point. What horizontal force does the pull cable exert, in kN?",
          "Auf einer Abrissbaustelle hängt eine Abrissbirne mit der Gewichtskraft {W} kN an einem {L} m langen Kranseil. Ein waagerechtes Zugseil hält die Birne im Gleichgewicht seitlich, {d} m waagerecht von der Senkrechten durch den Aufhängepunkt entfernt. Welche waagerechte Kraft übt das Zugseil aus, in kN?")),
      },
      { // k2 tavan lambası
        vars: VZ15([10, 12, 20], [12, 24, 36]), where: WZ15, answer: "F", distractors: DZ15, steps: SZ15("cm", "N"), figure: fZ15("lamba", "cm", "N"),
        text: X((w) => w("Bir mutfakta {W} N ağırlığındaki tavan lambası {L} cm uzunluğundaki kordonuna asılıdır. Lamba, tezgâhı daha iyi aydınlatmak için yatay bir iple kenara çekilmiş ve asılma noktasının düşeyinden yatayda {d} cm uzakta dengede duruyor. Yatay ipin uyguladığı kuvvet kaç N'dur?",
          "In a kitchen a ceiling lamp of weight {W} N hangs from its cord, {L} cm long. To light the counter better it is pulled aside by a horizontal string and rests in equilibrium {d} cm horizontally from the vertical through the fixing point. What force does the horizontal string exert, in N?",
          "In einer Küche hängt eine Deckenlampe mit der Gewichtskraft {W} N an ihrem {L} cm langen Kabel. Um die Arbeitsplatte besser zu beleuchten, ist sie mit einer waagerechten Schnur zur Seite gezogen und hängt im Gleichgewicht {d} cm waagerecht von der Senkrechten durch den Aufhängepunkt entfernt. Welche Kraft übt die waagerechte Schnur aus, in N?")),
      },
      { // k3 boks torbası
        vars: VZ15([20, 30], [240, 300, 360, 480]), where: WZ15, answer: "F", distractors: DZ15, steps: SZ15("cm", "N"), figure: fZ15("torba", "cm", "N"),
        text: X((w) => w("Bir spor salonunda {W} N ağırlığındaki boks torbası, {L} cm uzunluğundaki bir zincirle tavana asılıdır. Antrenör torbayı yatay bir kuvvetle iterek asılma noktasının düşeyinden yatayda {d} cm uzakta hareketsiz tutuyor. Antrenörün uyguladığı yatay kuvvet kaç N'dur?",
          "In a gym a punching bag of weight {W} N hangs from the ceiling by a chain {L} cm long. The coach pushes it with a horizontal force and holds it still {d} cm horizontally from the vertical through the fixing point. What horizontal force does the coach exert, in N?",
          "In einer Sporthalle hängt ein Boxsack mit der Gewichtskraft {W} N an einer {L} cm langen Kette an der Decke. Der Trainer drückt ihn mit einer waagerechten Kraft und hält ihn {d} cm waagerecht von der Senkrechten durch den Aufhängepunkt entfernt still. Welche waagerechte Kraft übt der Trainer aus, in N?")),
      },
      { // k4 kuyu kovası
        vars: VZ15([2, 3, 4], [60, 120, 180]), where: WZ15, answer: "F", distractors: DZ15, steps: SZ15("m", "N"), figure: fZ15("kova", "m", "N"),
        text: X((w) => w("Bir köy kuyusunda {W} N ağırlığındaki su dolu kova, makaradan sarkan {L} m uzunluğundaki ipin ucunda asılıdır. Bir çocuk kovayı yatay çekerek kuyu ağzının kenarına yaklaştırıyor ve kova, asılma noktasının düşeyinden yatayda {d} m uzakta dengede duruyor. Çocuğun uyguladığı yatay kuvvet kaç N'dur?",
          "At a village well a bucket full of water, weight {W} N, hangs at the end of a rope {L} m long from the pulley. A child pulls the bucket horizontally towards the rim, and it rests in equilibrium {d} m horizontally from the vertical through the fixing point. What horizontal force does the child exert, in N?",
          "An einem Dorfbrunnen hängt ein voller Wassereimer mit der Gewichtskraft {W} N am Ende eines {L} m langen Seils von der Rolle. Ein Kind zieht den Eimer waagerecht zum Brunnenrand, und er hängt im Gleichgewicht {d} m waagerecht von der Senkrechten durch den Aufhängepunkt entfernt. Welche waagerechte Kraft übt das Kind aus, in N?")),
      },
      { // k5 konser hoparlörü
        vars: VZ15([1, 2], [480, 600, 720]), where: WZ15, answer: "F", distractors: DZ15, steps: SZ15("m", "N"), figure: fZ15("hoparlor", "m", "N"),
        text: X((w) => w("Bir konser kurulumunda {W} N ağırlığındaki bir hoparlör, {L} m uzunluğundaki bir halatla iskeleye asılıdır. Ses yönünü ayarlamak için hoparlör yatay bir halatla kenara çekilmiş ve asılma noktasının düşeyinden yatayda {d} m uzakta dengede duruyor. Yatay halattaki kuvvet kaç N'dur?",
          "At a concert set-up a loudspeaker of weight {W} N hangs from the scaffolding by a cable {L} m long. To aim the sound, it is pulled aside by a horizontal cable and rests in equilibrium {d} m horizontally from the vertical through the fixing point. What is the force in the horizontal cable, in N?",
          "Bei einem Konzertaufbau hängt ein Lautsprecher mit der Gewichtskraft {W} N an einem {L} m langen Seil am Gerüst. Um den Klang auszurichten, ist er mit einem waagerechten Seil zur Seite gezogen und hängt im Gleichgewicht {d} m waagerecht von der Senkrechten durch den Aufhängepunkt entfernt. Welche Kraft herrscht im waagerechten Seil, in N?")),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
