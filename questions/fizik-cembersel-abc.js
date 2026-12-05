// FİZİK · Düzgün çembersel hareket — ek şablonlar (Maarif 2026, 11. sınıf, FİZ.11.1.9–11.1.10)
//   konik sarkaçta ip gerilmesi (şekilli), düşey çemberde enerji + Newton (üst/alt nokta),
//   dönen platformda sürtünme ve kayma sırası (yargı), kasnak–kayış–mil sisteminde frekans
//   sıralaması (şekilli), lunapark rotorunda en küçük açısal hız (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden
// hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.  g = 10 m/s², π = 3.
// Çeldiriciler bilinen yanılgılara karşılık gelir; 'where' koşulları ekranda (yuvarlanmış hâlde)
// hepsinin birbirinden ve doğru cevaptan farklı olmasını sağlar.
// grade: 12 → eski programdaki sınıf (AYT ayrımı için; repodaki diğer cembersel şablonlarıyla aynı); Maarif sınıfı _mufredat.js'te 11.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "cembersel", grade: 12, ...t });
  // a, b, c… ifadeleri k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };

  // Konik sarkaç şekilleri: asılı nesne (kind) ve askı düzeneği (fix: tavan | direk) kurguya göre değişir.
  const konikFig = (o) => (v, f) => {
    const s = f.svg(330, 215), ox = 165, oy = 28, Lp = 130;
    const sn = Math.sqrt(1 - v.c * v.c), cy = oy + Lp * v.c, rx = Lp * sn, ry = Math.max(10, rx * 0.22), bx = ox + rx, by = cy;
    let top = "";
    if (o.fix === "direk") top = f.line(ox - 40, oy, ox + 40, oy, "ln thick") + f.line(ox, oy, ox, 200) + f.zemin("plain", ox - 50, ox + 50, 200);
    else { top = f.line(ox - 70, oy, ox + 70, oy); for (let x = ox - 66; x <= ox + 70; x += 10) top += f.line(x, oy - 1, x - 7, oy - 8, "thin"); }
    const dims = { ball: [18, 18], weight: [22, 24], bucket: [26, 24], basket: [28, 24] }[o.kind] || [18, 18];
    const glyph = o.kind === "ball" ? f.circle(bx, by + 0, 9) + f.text(bx, by, "m", { halo: true })
      : f.nesne(o.kind, bx - dims[0] / 2, by, dims[0], dims[1], "m");
    const att = o.kind === "ball" ? [bx, by] : [bx, by];
    s.add(top,
      f.path(`M${ox - rx},${cy} A${rx},${ry} 0 1 0 ${ox + rx},${cy} A${rx},${ry} 0 1 0 ${ox - rx},${cy}`, "dash"),
      o.fix === "direk" ? "" : f.dashed(ox, oy, ox, cy + ry + 6), f.dashed(ox, cy, bx, by),
      f.line(ox, oy, att[0], att[1]), f.dot(ox, oy, 3.5), f.text(ox - 12, oy + 12, "O", { cls: "b", halo: true }), glyph,
      f.text(ox + rx / 2 + 12, oy + (cy - oy) / 2 - 4, "L = " + f.$("L") + " m", { a: "start", halo: true }),
      f.text(ox + rx / 2, cy + 12, "r", { cls: "mut", halo: true }),
      f.arrow(ox - rx * 0.35, cy + ry * 0.94 + 0.5, ox - rx * 0.05, cy + ry + 0.5, "acc", 8));
    return s;
  };

  // ---------- 1) Konik sarkaç: periyottan ip gerilmesi (şekilli, zor) ----------
  // T·sinθ = m·ω²·(L·sinθ) → T = m·ω²·L (açıdan bağımsız); T·cosθ = m·g → cosθ = g / (ω²·L).
  add({
    id: "fiz11-cembersel-konik-sarkac", level: 3,
    vars: {
      m: { values: [0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2] },
      L: { values: [0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.25, 1.5, 1.6, 2, 2.5] },
      Tp: { values: [0.8, 1, 1.2, 1.5, 2] },
      w: "2 * 3 / Tp",
      c: "10 / (w * w * L)",            // cos θ
      F: "m * w * w * L",
      d1: "m * 10",                      // ip gerilmesini ağırlık sanmak
      d2: "F * sqrt(1 - c * c)",         // merkezcil kuvveti (m·ω²·r) ip gerilmesi sanmak
      d3: "F + m * 10",                  // düşey çemberin alt noktası gibi mg eklemek
      d4: "F * sqrt(1 - c * c) / c",     // F·cosθ = m·ω²·r yazmak (bileşenleri karıştırma) → m·ω²·L·tanθ
      d5: "m * 10 / sqrt(1 - c * c)",    // T·sinθ = mg yazmak (sin/cos karıştırma)
      d6: "m * w * L",                   // ω'nın karesini almamak
    },
    where: ["c >= 0.3", "c <= 0.85", "F * 10 == round(F * 10)", ...distinct(["F", "d1", "d2", "d3", "d4", "d5"], 1)],
    answer: "F", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4", "d5", "d6"],
    text: T(
      "Kütlesi {m} kg olan küçük bir cisim, {L} m uzunluğundaki hafif ve esnemeyen bir ipin ucuna bağlanmıştır. İpin öbür ucu tavandaki O noktasına sabitlenmiştir. Cisim, şekildeki gibi yatay bir çember üzerinde düzgün çembersel hareket yapıyor ve bir turunu {Tp} saniyede tamamlıyor. Buna göre ipteki gerilme kuvveti kaç N'dir? (g = 10 m/s², π = 3; hava direnci önemsizdir.)",
      "A small object of mass {m} kg is tied to the end of a light, inextensible string {L} m long. The other end of the string is fixed at point O on the ceiling. The object moves uniformly on a horizontal circle, as shown, and completes one revolution in {Tp} seconds. What is the tension in the string, in N? (g = 10 m/s², π = 3; air resistance is negligible.)",
      "Ein kleiner Körper der Masse {m} kg hängt am Ende eines leichten, undehnbaren Fadens der Länge {L} m. Das andere Fadenende ist im Punkt O an der Decke befestigt. Der Körper bewegt sich wie abgebildet gleichförmig auf einem waagerechten Kreis und braucht für einen Umlauf {Tp} Sekunden. Wie groß ist die Fadenkraft in N? (g = 10 m/s², π = 3; Luftwiderstand vernachlässigbar.)",
    ),
    figure: konikFig({ kind: "ball", fix: "tavan" }),
    // Kurgular: konik sarkaç modeli (T·cosθ = m·g, T·sinθ = m·ω²·L·sinθ); nesne, askı ve sorulan büyüklük değişir.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(330, 215);
        const ox = 165, oy = 28, Lp = 130;
        const sn = Math.sqrt(1 - v.c * v.c);
        const cy = oy + Lp * v.c, rx = Lp * sn, ry = Math.max(10, rx * 0.22);
        const bx = ox + rx, by = cy;
        // tavan (taramalar yukarıda)
        let ceil = f.line(ox - 70, oy, ox + 70, oy);
        for (let x = ox - 66; x <= ox + 70; x += 10) ceil += f.line(x, oy - 1, x - 7, oy - 8, "thin");
        s.add(
          ceil,
          f.path(`M${ox - rx},${cy} A${rx},${ry} 0 1 0 ${ox + rx},${cy} A${rx},${ry} 0 1 0 ${ox - rx},${cy}`, "dash"),
          f.dashed(ox, oy, ox, cy + ry + 6),
          f.dashed(ox, cy, bx, by),
          f.line(ox, oy, bx, by),
          f.dot(ox, oy, 3.5),
          f.text(ox - 12, oy + 12, "O", { cls: "b" }),
          f.circle(bx, by, 9),
          f.text(bx + 16, by - 12, "m", { a: "start" }),
          f.text(ox + rx / 2 + 12, oy + (cy - oy) / 2 - 4, "L = " + f.$("L") + " m", { a: "start" }),
          f.text(ox + rx / 2, cy + 12, "r", { cls: "mut" }),
          f.arrow(ox - rx * 0.35, cy + ry * 0.94 + 0.5, ox - rx * 0.05, cy + ry + 0.5, "acc", 8),
        );
        return s;
      },
    },
    scenarios: [
      {}, // 1: taş, periyot → ip gerilmesi
      { // 2: kova, dakikadaki devir → ipin düşeyle yaptığı açının kosinüsü
        figure: konikFig({ kind: "bucket", fix: "direk" }),
        vars: { m: { values: [1, 2, 3] }, L: { values: [0.5, 0.8, 1, 1.25, 1.6, 2, 2.5] }, n: { values: [30, 40, 50, 60] }, w: "n / 10", c: "10 / (w * w * L)" },
        where: ["c >= 0.3", "c <= 0.85", "abs(c * 10 - round(c * 10)) < 0.000001"],
        answer: "c", unit: "", decimals: 1,
        distractors: ["sqrt(1 - c * c)", "1 - c", "w * w * L / 10", "c / 2", "(1 + c) / 2"],
        text: T("Bir bahçıvan, {L} m uzunluğundaki bir ipin ucuna bağladığı {m} kg kütleli dolu kovayı direğin tepesindeki sabit bir noktadan döndürüyor. Kova, dakikada {n} turla yatay bir çember üzerinde düzgün dönerken ip düşeyle θ açısı yapıyor. cosθ kaçtır? (π = 3, g = 10 m/s²; ipin kütlesi ve hava direnci önemsizdir.)",
          "A gardener whirls a full bucket of mass {m} kg on a {L} m rope from a fixed point at the top of a pole. While the bucket moves uniformly on a horizontal circle at {n} revolutions per minute, the rope makes an angle θ with the vertical. What is cosθ? (π = 3, g = 10 m/s²; ignore the rope's mass and air resistance.)",
          "Ein Gärtner schwingt einen vollen Eimer der Masse {m} kg an einem {L} m langen Seil von einem festen Punkt an der Spitze eines Pfahls. Der Eimer bewegt sich mit {n} Umdrehungen pro Minute gleichförmig auf einem waagerechten Kreis, das Seil bildet den Winkel θ mit der Senkrechten. Wie groß ist cosθ? (π = 3, g = 10 m/s²; Seilmasse und Luftwiderstand vernachlässigen.)"),
        steps: { tr: ["Açısal hız: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Yatay: T·sinθ = m·ω²·r = m·ω²·L·sinθ → T = m·ω²·L. Düşey: T·cosθ = m·g.", "cosθ = g / (ω²·L) = 10 / ({w}² · {L}) = {c:1}."],
          en: ["Angular speed: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Horizontal: T·sinθ = m·ω²·r = m·ω²·L·sinθ → T = m·ω²·L. Vertical: T·cosθ = m·g.", "cosθ = g / (ω²·L) = 10 / ({w}² · {L}) = {c:1}."],
          de: ["Winkelgeschwindigkeit: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s.", "Waagerecht: T·sinθ = m·ω²·r = m·ω²·L·sinθ → T = m·ω²·L. Senkrecht: T·cosθ = m·g.", "cosθ = g / (ω²·L) = 10 / ({w}² · {L}) = {c:1}."] } },
      { // 3: kurşun ağırlık, L ve cosθ → açısal hız
        figure: konikFig({ kind: "weight", fix: "tavan" }),
        vars: { m: { values: [0.5, 1, 2] }, L: { values: [0.5, 0.8, 1.25, 2, 3.2, 5] }, c: { values: [0.5, 0.6, 0.8] }, w: "sqrt(10 / (L * c))" },
        where: ["abs(w * 10 - round(w * 10)) < 0.000001"],
        answer: "w", unit: "rad/s", decimals: 1,
        distractors: ["10 / (L * c)", "sqrt(10 / L)", "sqrt(10 * c / L)", "sqrt(10 / (L * (1 - c)))"],
        text: T("Tavandaki O noktasına {L} m uzunluğunda hafif bir iple bağlı {m} kg kütleli kurşun bir ağırlık, yatay çember üzerinde düzgün dönüyor ve ip düşeyle cosθ = {c} olacak biçimde açı yapıyor. Ağırlığın açısal hızı kaç rad/s'dir? (g = 10 m/s²)",
          "A lead weight of mass {m} kg hangs from point O on the ceiling on a light string {L} m long and moves uniformly on a horizontal circle, with the string making an angle whose cosine is {c} with the vertical. What is the weight's angular speed, in rad/s? (g = 10 m/s²)",
          "Ein Bleigewicht der Masse {m} kg hängt an einem leichten, {L} m langen Faden am Deckenpunkt O und bewegt sich gleichförmig auf einem waagerechten Kreis; der Cosinus des Winkels zwischen Faden und Senkrechter beträgt {c}. Wie groß ist die Winkelgeschwindigkeit in rad/s? (g = 10 m/s²)"),
        steps: { tr: ["Düşey denge: T·cosθ = m·g → T = m·g / cosθ.", "Yatay: T·sinθ = m·ω²·L·sinθ → T = m·ω²·L. İkisini eşitle: ω² = g / (L·cosθ).", "ω² = 10 / ({L} · {c}) = {=10/(L*c)} → ω = {w:1} rad/s."],
          en: ["Vertical balance: T·cosθ = m·g → T = m·g / cosθ.", "Horizontal: T·sinθ = m·ω²·L·sinθ → T = m·ω²·L. Equate: ω² = g / (L·cosθ).", "ω² = 10 / ({L} · {c}) = {=10/(L*c)} → ω = {w:1} rad/s."],
          de: ["Senkrechtes Gleichgewicht: T·cosθ = m·g → T = m·g / cosθ.", "Waagerecht: T·sinθ = m·ω²·L·sinθ → T = m·ω²·L. Gleichsetzen: ω² = g / (L·cosθ).", "ω² = 10 / ({L} · {c}) = {=10/(L*c)} → ω = {w:1} rad/s."] } },
      { // 4: sepet, açıdan ip gerilmesi (s: 37/53)
        figure: konikFig({ kind: "basket", fix: "tavan" }),
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", c: "pick(s, 0.8, 0.6)", m: { values: [2, 3, 5, 10, 15] }, L: { values: [1, 1.5, 2, 3] }, T: "m * 10 / c" },
        where: ["abs(T - round(T * 10) / 10) < 0.000001"],
        answer: "T", unit: "N", decimals: 1,
        distractors: ["m * 10", "m * 10 * c", "m * 10 * if(s == 1, 0.6, 0.8)", "m * 10 / if(s == 1, 0.6, 0.8)"],
        text: T("Tavandan {L} m'lik hafif bir iple asılmış, içindeki eşyalarla birlikte kütlesi {m} kg olan bir sepet, yatay bir çember üzerinde düzgün dönüyor; ip düşeyle {ang}° açı yapıyor. İpteki gerilme kuvveti kaç N'dir? (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8; g = 10 m/s²)",
          "A basket with its contents has a mass of {m} kg and hangs from the ceiling on a light {L} m string. It moves uniformly on a horizontal circle with the string at {ang}° to the vertical. What is the tension in the string, in N? (sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8; g = 10 m/s²)",
          "Ein Korb samt Inhalt der Masse {m} kg hängt an einem leichten, {L} m langen Seil von der Decke und bewegt sich gleichförmig auf einem waagerechten Kreis; das Seil bildet {ang}° mit der Senkrechten. Wie groß ist die Seilkraft in N? (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8; g = 10 m/s²)"),
        steps: { tr: ["Düşeyde ivme yoktur: T·cosθ = m·g.", "T = m·g / cosθ = {=m*10} / {c}.", "T = {T:1} N. (Yatay bileşen merkezcil kuvveti verir: T·sinθ.)"],
          en: ["There is no vertical acceleration: T·cosθ = m·g.", "T = m·g / cosθ = {=m*10} / {c}.", "T = {T:1} N. (The horizontal component gives the centripetal force: T·sinθ.)"],
          de: ["Senkrecht gibt es keine Beschleunigung: T·cosθ = m·g.", "T = m·g / cosθ = {=m*10} / {c}.", "T = {T:1} N. (Die waagerechte Komponente liefert die Zentripetalkraft: T·sinθ.)"] } },
      { // 5: top: periyot sorulur
        figure: konikFig({ kind: "ball", fix: "direk" }),
        vars: { m: { values: [0.2, 0.5, 1] }, L: { values: [0.5, 2, 3.2, 5] }, c: { values: [0.5, 0.6, 0.8] }, w: "sqrt(10 / (L * c))", Tp: "6 / w" },
        where: ["abs(w * 10 - round(w * 10)) < 0.000001", "abs(Tp * 100 - round(Tp * 100)) < 0.000001"],
        answer: "Tp", unit: "s", decimals: 2,
        distractors: ["6 * w", "w", "3 / w", "6 / (w * w)"],
        text: T("Direğin tepesindeki O noktasına {L} m'lik hafif bir iple bağlı {m} kg kütleli bir top, yatay çember üzerinde düzgün dönüyor; ip düşeyle cosθ = {c} olacak biçimde açı yapıyor. Topun periyodu kaç s'dir? (π = 3, g = 10 m/s²)",
          "A ball of mass {m} kg tied to the top O of a pole by a light {L} m string moves uniformly on a horizontal circle, the string making an angle with cosine {c} with the vertical. What is the period of the ball, in s? (π = 3, g = 10 m/s²)",
          "Ein Ball der Masse {m} kg hängt an einem leichten, {L} m langen Faden an der Spitze O eines Pfahls und bewegt sich gleichförmig auf einem waagerechten Kreis; der Cosinus des Winkels zur Senkrechten beträgt {c}. Wie groß ist die Umlaufdauer in s? (π = 3, g = 10 m/s²)"),
        steps: { tr: ["Düşey: T·cosθ = m·g; yatay: T·sinθ = m·ω²·L·sinθ → ω² = g / (L·cosθ).", "ω² = 10 / ({L} · {c}) = {=10/(L*c)} → ω = {w:1} rad/s.", "T = 2π / ω = 6 / {w:1} = {Tp:2} s."],
          en: ["Vertical: T·cosθ = m·g; horizontal: T·sinθ = m·ω²·L·sinθ → ω² = g / (L·cosθ).", "ω² = 10 / ({L} · {c}) = {=10/(L*c)} → ω = {w:1} rad/s.", "T = 2π / ω = 6 / {w:1} = {Tp:2} s."],
          de: ["Senkrecht: T·cosθ = m·g; waagerecht: T·sinθ = m·ω²·L·sinθ → ω² = g / (L·cosθ).", "ω² = 10 / ({L} · {c}) = {=10/(L*c)} → ω = {w:1} rad/s.", "T = 2π / ω = 6 / {w:1} = {Tp:2} s."] } },
    ],
  });

  // ---------- 2) Düşey çember: enerji korunumu + Newton (zor) ----------
  // q = 0: alt noktadaki sürat verilir, üst noktadaki gerilme sorulur.
  // q = 1: üst noktadaki sürat verilir, alt noktadaki gerilme sorulur.
  //   v_üst² = v_alt² − 4·g·r ;  T_üst = m·v_üst²/r − m·g ;  T_alt = m·v_alt²/r + m·g
  add({
    id: "fiz11-cembersel-dusey-enerji", level: 3,
    vars: {
      q: { values: [0, 1] },
      m: { values: [0.2, 0.5, 1, 2] },
      r: { values: [0.4, 0.5, 0.8, 1, 1.2, 1.6] },
      v: { values: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
      K: "m * v * v / r",                // verilen noktadaki m·v²/r
      g1: "m * 10",
      F: "if(q, K + 5 * g1, K - 5 * g1)",
      d1: "if(q, K + 6 * g1, K - 6 * g1)",  // T_alt − T_üst = 6mg ezberini m·v²/r'ye uygulamak (mg unutulur)
      d2: "if(q, K + g1, K - g1)",          // enerji korunumunu unutmak (verilen sürati öbür noktada kullanmak)
      d3: "if(q, K + 3 * g1, K - 3 * g1)",  // ağırlığın yönünü ters almak
      d4: "if(q, K + 4 * g1, K - 4 * g1)",  // ağırlığı Newton denkleminde unutmak
      d5: "if(q, K - g1, K + g1)",          // verilen noktanın gerilme formülünü kullanmak
    },
    where: [
      "if(q, v * v >= 10 * r, v * v > 60 * r)",  // q=1: üstte ip gergin; q=0: d1 > 0 (üstten geçebilir)
      "F * 10 == round(F * 10)", "K * 10 == round(K * 10)",
      "F <= 200", "d5 > 0",
    ],
    answer: "F", decimals: 1, unit: "N",
    distractors: ["d1", "d2", "d3", "d4", "d5"],
    text: T(
      "Kütlesi {m} kg olan küçük bir cisim, {r} m uzunluğundaki hafif ve esnemeyen bir ipin ucunda düşey düzlemde çembersel hareket yapıyor. Cisim çemberin en {if:q|üst|alt} noktasından {v} m/s süratle geçiyor. Hava direnci önemsiz olduğuna göre cisim çemberin en {if:q|alt|üst} noktasından geçerken ipteki gerilme kuvveti kaç N'dir? (g = 10 m/s²)",
      "A small object of mass {m} kg moves in a vertical circle on the end of a light, inextensible string {r} m long. It passes the {if:q|highest|lowest} point of the circle at {v} m/s. Air resistance is negligible. What is the tension in the string, in N, when the object passes the {if:q|lowest|highest} point of the circle? (g = 10 m/s²)",
      "Ein kleiner Körper der Masse {m} kg bewegt sich an einem leichten, undehnbaren Faden der Länge {r} m auf einem senkrechten Kreis. Er durchläuft den {if:q|höchsten|tiefsten} Punkt des Kreises mit {v} m/s. Der Luftwiderstand ist vernachlässigbar. Wie groß ist die Fadenkraft in N, wenn der Körper den {if:q|tiefsten|höchsten} Punkt des Kreises durchläuft? (g = 10 m/s²)",
    ),
    scenarios: [
      {}, // 1: ipli cisim, enerji korunumu + Newton (öbür noktadaki gerilme)
      { // 2: ölüm çemberi: alt noktada en küçük sürat
        vars: { r: { values: [0.5, 2, 4.5, 8, 12.5] }, m: { values: [150, 200, 250] }, v: "sqrt(5 * 10 * r)" },
        where: ["abs(v - round(v)) < 0.000001"],
        answer: "v", unit: "m/s", decimals: 0,
        distractors: ["sqrt(10 * r)", "sqrt(2 * 10 * r)", "sqrt(4 * 10 * r)", "sqrt(6 * 10 * r)"],
        text: T("Bir gösteride, toplam kütlesi {m} kg olan motosikletli, yarıçapı {r} m olan düşey dairesel bir çelik çemberin iç yüzeyinde dönüyor. Motosikletlinin çemberin en üst noktasında yüzeyden kopmadan geçebilmesi için en alt noktadan en az kaç m/s süratle geçmesi gerekir? (g = 10 m/s²; sürtünme ve hava direnci önemsizdir.)",
          "In a stunt show, a motorcyclist (total mass {m} kg) rides on the inside of a vertical circular steel loop of radius {r} m. What is the smallest speed, in m/s, at the lowest point that lets the rider pass the top without leaving the surface? (g = 10 m/s²; ignore friction and air resistance.)",
          "Bei einer Stuntshow fährt ein Motorradfahrer (Gesamtmasse {m} kg) an der Innenseite eines senkrechten Kreisrings aus Stahl mit dem Radius {r} m. Welche kleinste Geschwindigkeit in m/s braucht er im tiefsten Punkt, um den höchsten Punkt zu passieren, ohne die Fläche zu verlassen? (g = 10 m/s²; Reibung und Luftwiderstand vernachlässigen.)"),
        steps: { tr: ["Üst noktada sınır durumda N = 0: m·g = m·v<sub>üst</sub>²/r → v<sub>üst</sub>² = g·r = {=10*r}.", "Enerji korunumu: v<sub>alt</sub>² = v<sub>üst</sub>² + 4·g·r = {=10*r} + {=40*r} = {=50*r}.", "v<sub>alt</sub> = √{=50*r} = {v} m/s. (Genel sonuç: v<sub>alt,min</sub> = √(5·g·r); kütle sonucu etkilemez.)"],
          en: ["At the top, in the limiting case N = 0: m·g = m·v<sub>top</sub>²/r → v<sub>top</sub>² = g·r = {=10*r}.", "Energy conservation: v<sub>bottom</sub>² = v<sub>top</sub>² + 4·g·r = {=10*r} + {=40*r} = {=50*r}.", "v<sub>bottom</sub> = √{=50*r} = {v} m/s. (General result: v<sub>bottom,min</sub> = √(5·g·r); the mass does not matter.)"],
          de: ["Im höchsten Punkt gilt im Grenzfall N = 0: m·g = m·v<sub>oben</sub>²/r → v<sub>oben</sub>² = g·r = {=10*r}.", "Energieerhaltung: v<sub>unten</sub>² = v<sub>oben</sub>² + 4·g·r = {=10*r} + {=40*r} = {=50*r}.", "v<sub>unten</sub> = √{=50*r} = {v} m/s. (Allgemein: v<sub>unten,min</sub> = √(5·g·r); die Masse spielt keine Rolle.)"] } },
      { // 3: kova: üstteki gerilmeden alttaki gerilme
        vars: { m: { values: [1, 2, 3, 4, 5] }, Tu: { values: [4, 8, 10, 12, 15, 20] }, Ta: "Tu + 6 * m * 10" },
        where: [],
        answer: "Ta", unit: "N", decimals: 0,
        distractors: ["Tu + 2 * m * 10", "Tu + 4 * m * 10", "Tu + 5 * m * 10", "Tu + 7 * m * 10"],
        text: T("Düşey düzlemde ipin ucunda döndürülen {m} kg kütleli su dolu bir kovada, ipteki gerilme en üst noktada {Tu} N ölçülüyor. Hava direnci önemsiz olduğuna göre ipteki gerilme en alt noktada kaç N'dir? (g = 10 m/s²)",
          "A bucket of water of mass {m} kg is swung on a rope in a vertical circle, and the tension at the highest point is measured as {Tu} N. Ignoring air resistance, what is the tension at the lowest point, in N? (g = 10 m/s²)",
          "Ein mit Wasser gefüllter Eimer der Masse {m} kg wird an einem Seil auf einem senkrechten Kreis geschwungen; im höchsten Punkt misst man die Seilkraft {Tu} N. Wie groß ist die Seilkraft im tiefsten Punkt in N, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)"),
        steps: { tr: ["Üstte: T<sub>ü</sub> + m·g = m·v<sub>ü</sub>²/r; altta: T<sub>a</sub> − m·g = m·v<sub>a</sub>²/r.", "Enerji korunumu: v<sub>a</sub>² = v<sub>ü</sub>² + 4·g·r → m·v<sub>a</sub>²/r = m·v<sub>ü</sub>²/r + 4·m·g.", "T<sub>a</sub> = T<sub>ü</sub> + 6·m·g = {Tu} + 6 · {m} · 10 = {Ta} N. (Fark her zaman 6·m·g'dir; r ve v gerekmez.)"],
          en: ["Top: T<sub>t</sub> + m·g = m·v<sub>t</sub>²/r; bottom: T<sub>b</sub> − m·g = m·v<sub>b</sub>²/r.", "Energy conservation: v<sub>b</sub>² = v<sub>t</sub>² + 4·g·r → m·v<sub>b</sub>²/r = m·v<sub>t</sub>²/r + 4·m·g.", "T<sub>b</sub> = T<sub>t</sub> + 6·m·g = {Tu} + 6 · {m} · 10 = {Ta} N. (The difference is always 6·m·g; r and v are not needed.)"],
          de: ["Oben: T<sub>o</sub> + m·g = m·v<sub>o</sub>²/r; unten: T<sub>u</sub> − m·g = m·v<sub>u</sub>²/r.", "Energieerhaltung: v<sub>u</sub>² = v<sub>o</sub>² + 4·g·r → m·v<sub>u</sub>²/r = m·v<sub>o</sub>²/r + 4·m·g.", "T<sub>u</sub> = T<sub>o</sub> + 6·m·g = {Tu} + 6 · {m} · 10 = {Ta} N. (Die Differenz ist immer 6·m·g; r und v werden nicht gebraucht.)"] } },
      { // 4: looping treni: alttaki süratten üstteki sürat
        vars: { r: { values: [4, 5, 6, 8, 10, 15] }, vu: { values: [10, 12, 14, 15, 16, 20] }, va: "sqrt(vu * vu + 40 * r)" },
        where: ["abs(va - round(va)) < 0.000001", "vu * vu >= 10 * r"],
        answer: "vu", unit: "m/s", decimals: 0,
        distractors: ["va", "sqrt(va * va - 20 * r)", "sqrt(va * va - 10 * r)", "va - 2 * sqrt(10 * r)"],
        text: T("Bir lunapark treni, yarıçapı {r} m olan düşey bir looping'in en alt noktasından {va} m/s süratle giriyor. Sürtünme ve hava direnci önemsiz olduğuna göre tren looping'in en üst noktasından kaç m/s süratle geçer? (g = 10 m/s²)",
          "A roller coaster train enters a vertical loop of radius {r} m at its lowest point at {va} m/s. Ignoring friction and air resistance, at what speed, in m/s, does the train pass the top of the loop? (g = 10 m/s²)",
          "Ein Achterbahnzug fährt im tiefsten Punkt eines senkrechten Loopings mit dem Radius {r} m mit {va} m/s ein. Mit welcher Geschwindigkeit in m/s durchfährt er den höchsten Punkt, wenn Reibung und Luftwiderstand vernachlässigt werden? (g = 10 m/s²)"),
        steps: { tr: ["Mekanik enerji korunur; üst nokta alt noktadan 2r = {=2*r} m yüksektedir.", "v<sub>ü</sub>² = v<sub>a</sub>² − 4·g·r = {va}² − 4 · 10 · {r} = {=va*va} − {=40*r} = {=vu*vu}.", "v<sub>ü</sub> = {vu} m/s."],
          en: ["Mechanical energy is conserved; the top is 2r = {=2*r} m above the bottom.", "v<sub>t</sub>² = v<sub>b</sub>² − 4·g·r = {va}² − 4 · 10 · {r} = {=va*va} − {=40*r} = {=vu*vu}.", "v<sub>t</sub> = {vu} m/s."],
          de: ["Die mechanische Energie bleibt erhalten; der höchste Punkt liegt 2r = {=2*r} m über dem tiefsten.", "v<sub>o</sub>² = v<sub>u</sub>² − 4·g·r = {va}² − 4 · 10 · {r} = {=va*va} − {=40*r} = {=vu*vu}.", "v<sub>o</sub> = {vu} m/s."] } },
      { // 5: bilye loop rayında: en küçük bırakma yüksekliği
        vars: { r: { values: [0.4, 0.8, 1.2, 1.6, 2, 3.2] }, m: { values: [0.01, 0.02, 0.05] }, h: "2.5 * r" },
        where: ["abs(h * 10 - round(h * 10)) < 0.000001"],
        answer: "h", unit: "m", decimals: 1,
        distractors: ["2 * r", "r", "3 * r", "2.25 * r", "1.5 * r"],
        text: T("Sürtünmesiz bir oyuncak rayın sonundaki düşey looping'in yarıçapı {r} m'dir. {m} kg kütleli bir bilye rayın başından, looping'in en alt noktasından ölçülen h yüksekliğinden bırakılıyor. Bilyenin looping'in tepesinden kopmadan geçebilmesi için h en az kaç m olmalıdır? (g = 10 m/s²; bilye öteleme hareketi yapan bir cisim sayılacaktır.)",
          "A frictionless toy track ends in a vertical loop of radius {r} m. A marble of mass {m} kg is released at the start of the track from a height h measured from the lowest point of the loop. What is the smallest h, in m, for which the marble passes the top of the loop without leaving the track? (g = 10 m/s²; treat the marble as a body in pure translation.)",
          "Eine reibungsfreie Spielzeugbahn endet in einem senkrechten Looping mit dem Radius {r} m. Eine Kugel der Masse {m} kg wird am Anfang der Bahn aus der Höhe h, gemessen vom tiefsten Punkt des Loopings, losgelassen. Wie groß muss h mindestens sein, damit die Kugel den höchsten Punkt passiert, ohne die Bahn zu verlassen? (g = 10 m/s²; die Kugel gilt als rein translatierender Körper.)"),
        steps: { tr: ["Tepede sınır durum: N = 0 → v<sub>ü</sub>² = g·r.", "Enerji korunumu (başlangıç → tepe, tepe yüksekliği 2r): m·g·h = m·g·2r + ½·m·v<sub>ü</sub>² = m·g·2r + ½·m·g·r.", "h = 2r + r/2 = 2,5·r = 2,5 · {r} = {h:1} m."],
          en: ["At the top in the limiting case: N = 0 → v<sub>t</sub>² = g·r.", "Energy conservation (start → top, top height 2r): m·g·h = m·g·2r + ½·m·v<sub>t</sub>² = m·g·2r + ½·m·g·r.", "h = 2r + r/2 = 2.5·r = 2.5 · {r} = {h:1} m."],
          de: ["Im höchsten Punkt im Grenzfall: N = 0 → v<sub>o</sub>² = g·r.", "Energieerhaltung (Start → oberster Punkt, Höhe 2r): m·g·h = m·g·2r + ½·m·v<sub>o</sub>² = m·g·2r + ½·m·g·r.", "h = 2r + r/2 = 2,5·r = 2,5 · {r} = {h:1} m."] } },
    ],
  });

  // ---------- 3) Dönen platform: hız, sürtünme ve kayma sırası (yargı) ----------
  // Aynı ω: v = ω·r ; kaymadan dönerken f = m·ω²·r ; kayma sınırı ω² = μ·g / r (kütleden bağımsız).
  add({
    id: "fiz11-cembersel-platform-yargi", level: 2,
    vars: {
      rK: { values: [10, 15, 20, 25, 30] }, rL: { values: [10, 15, 20, 25, 30] },
      mK: { values: [100, 200, 300, 400] }, mL: { values: [100, 200, 300, 400] },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      ters: { values: [0, 1] },
    },
    // kütlesi büyük olan içeride kalabilsin (III. yargıdaki "ağır olan önce kayar" yanılgısı sınansın)
    // ters = 0 iken yalnız "kütlesi büyük olan eksene yakın" durumlar kabul edilir; ters = 1 iken hepsi →
    // soruların yaklaşık üçte ikisinde ağır cisim içeridedir ve "ağır olan önce kayar" yanılgısı yanlış sonuç verir.
    where: ["rK != rL", "mK != mL", "mK * rK != mL * rL", "ters == 1 || (mK - mL) * (rK - rL) < 0"],
    statements: [
      { text: T("K'nin çizgisel sürati L'ninkinden {if:s1|büyüktür|küçüktür}.", "The linear speed of K is {if:s1|greater|smaller} than that of L.", "Die Bahngeschwindigkeit von K ist {if:s1|größer|kleiner} als die von L."),
        truth: "if(s1, rK > rL, rK < rL)" },
      { text: T("Platform kaymadan dönerken K'ye etki eden sürtünme kuvveti L'ye etki edenden {if:s2|büyüktür|küçüktür}.", "While the objects turn without slipping, the friction force on K is {if:s2|greater|smaller} than that on L.", "Solange nichts rutscht, ist die Reibungskraft auf K {if:s2|größer|kleiner} als die auf L."),
        truth: "if(s2, mK * rK > mL * rL, mK * rK < mL * rL)" },
      { text: T("Açısal hız artırıldıkça önce {if:s3|K|L} cismi kaymaya başlar.", "As the angular speed is increased, object {if:s3|K|L} starts to slip first.", "Bei wachsender Winkelgeschwindigkeit beginnt zuerst der Körper {if:s3|K|L} zu rutschen."),
        truth: "if(s3, rK > rL, rL > rK)" },
    ],
    text: T(
      "Düşey bir eksen çevresinde dönebilen yatay bir platformun üzerine K ve L cisimleri konmuştur. K'nin kütlesi {mK} g, dönme eksenine uzaklığı {rK} cm; L'nin kütlesi {mL} g, dönme eksenine uzaklığı {rL} cm'dir. Cisimlerle platform arasındaki statik sürtünme katsayısı aynıdır. Platform önce yavaşça döndürülüyor ve cisimler platforma göre kaymadan onunla birlikte dönüyor; sonra açısal hızı yavaş yavaş artırılıyor. Buna göre,",
      "Objects K and L are placed on a horizontal platform that can rotate about a vertical axis. K has mass {mK} g and is {rK} cm from the axis; L has mass {mL} g and is {rL} cm from the axis. The coefficient of static friction between each object and the platform is the same. At first the platform turns slowly and the objects turn with it without slipping; then its angular speed is increased gradually.",
      "Auf einer waagerechten Plattform, die sich um eine senkrechte Achse drehen kann, liegen die Körper K und L. K hat die Masse {mK} g und den Achsabstand {rK} cm; L hat die Masse {mL} g und den Achsabstand {rL} cm. Die Haftreibungszahl zwischen den Körpern und der Plattform ist gleich. Zunächst dreht sich die Plattform langsam und die Körper drehen sich ohne zu rutschen mit; dann wird ihre Winkelgeschwindigkeit langsam erhöht.",
    ),
    // Kurgular: dönen cisimlerde yargı; her kurguda düzenek, verilenler ve yargıların içeriği farklıdır (ortak model: ω aynı, f = m·ω²·r).
    scenarios: [
      {}, // 1: döner platform, aynı sürtünme katsayısı (ana şablon)
      { // 2: döner tabla üzerindeki bozuk paralar, katsayılar farklı: kayma sırası μ/r'ye bağlı
        vars: { rK: { values: [5, 10, 15, 20, 25] }, rL: { values: [5, 10, 15, 20, 25] }, mK: { values: [2, 4, 5, 8, 10] }, mL: { values: [2, 4, 5, 8, 10] }, muK: { values: [0.2, 0.3, 0.4, 0.5, 0.6] }, muL: { values: [0.2, 0.3, 0.4, 0.5, 0.6] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["rK != rL", "mK * rK != mL * rL", "muK * rL != muL * rK"],
        statements: [
          { text: T("K'nin çizgisel sürati L'ninkinden {if:s1|büyüktür|küçüktür}.", "The linear speed of K is {if:s1|greater|smaller} than that of L.", "Die Bahngeschwindigkeit von K ist {if:s1|größer|kleiner} als die von L."), truth: "if(s1, rK > rL, rK < rL)" },
          { text: T("Para kaymadan dönerken K'ye etki eden sürtünme kuvveti L'ye etki edenden {if:s2|büyüktür|küçüktür}.", "While the coins turn without slipping, the friction force on K is {if:s2|greater|smaller} than that on L.", "Solange nichts rutscht, ist die Reibungskraft auf K {if:s2|größer|kleiner} als die auf L."), truth: "if(s2, mK * rK > mL * rL, mK * rK < mL * rL)" },
          { text: T("Açısal hız artırıldıkça önce {if:s3|K|L} parası kaymaya başlar.", "As the angular speed is increased, coin {if:s3|K|L} starts to slip first.", "Bei wachsender Winkelgeschwindigkeit beginnt zuerst die Münze {if:s3|K|L} zu rutschen."), truth: "if(s3, muK * rL < muL * rK, muL * rK < muK * rL)" },
        ],
        text: T("Yatay bir döner tablanın üzerine K ve L bozuk paraları konmuştur. K'nin kütlesi {mK} g, dönme eksenine uzaklığı {rK} cm, tabla ile statik sürtünme katsayısı {muK} değerindedir; L'nin kütlesi {mL} g, dönme eksenine uzaklığı {rL} cm, tabla ile statik sürtünme katsayısı {muL} değerindedir. Tabla önce yavaşça döndürülüyor ve paralar kaymadan onunla birlikte dönüyor; sonra açısal hızı yavaş yavaş artırılıyor. Buna göre,",
          "Coins K and L lie on a horizontal turntable. K has mass {mK} g, is {rK} cm from the axis and has a coefficient of static friction {muK} with the turntable; L has mass {mL} g, is {rL} cm from the axis and has a coefficient of static friction {muL}. At first the turntable turns slowly and the coins turn with it without slipping; then its angular speed is increased gradually.",
          "Auf einem waagerechten Drehteller liegen die Münzen K und L. K hat die Masse {mK} g, den Achsabstand {rK} cm und die Haftreibungszahl {muK} mit dem Teller; L hat die Masse {mL} g, den Achsabstand {rL} cm und die Haftreibungszahl {muL}. Zunächst dreht sich der Teller langsam und die Münzen drehen sich ohne zu rutschen mit; dann wird seine Winkelgeschwindigkeit langsam erhöht."),
        steps: { tr: ["Birlikte dönen noktaların açısal hızı aynıdır; v = ω·r olduğundan eksene uzak olanın sürati büyüktür: {if:rK > rL|v<sub>K</sub> &gt; v<sub>L</sub>|v<sub>K</sub> &lt; v<sub>L</sub>} → I. yargı {if:if(s1, rK > rL, rK < rL)|doğru|yanlış}.", "Kaymadan dönerken f = m·ω²·r: m·r çarpımı K için {=mK*rK}, L için {=mL*rL} → {if:mK * rK > mL * rL|f<sub>K</sub> &gt; f<sub>L</sub>|f<sub>K</sub> &lt; f<sub>L</sub>} → II. yargı {if:if(s2, mK * rK > mL * rL, mK * rK < mL * rL)|doğru|yanlış}.", "Kayma sınırında μ·m·g = m·ω²·r → ω<sub>sınır</sub> = √(μ·g / r). Burada μ/r oranı K için {=muK/rK:3}, L için {=muL/rL:3}; oranı küçük olanın sınırı küçüktür, o önce kayar: önce {if:muK * rL < muL * rK|K|L} kayar → III. yargı {if:if(s3, muK * rL < muL * rK, muL * rK < muK * rL)|doğru|yanlış}. (Katsayılar farklı olduğundan yalnız uzaklığa bakmak yanıltır.)"],
          en: ["Points turning together have the same angular speed; since v = ω·r the coin farther from the axis is faster: {if:rK > rL|v<sub>K</sub> &gt; v<sub>L</sub>|v<sub>K</sub> &lt; v<sub>L</sub>} → statement I is {if:if(s1, rK > rL, rK < rL)|true|false}.", "Without slipping f = m·ω²·r: the product m·r is {=mK*rK} for K and {=mL*rL} for L → {if:mK * rK > mL * rL|f<sub>K</sub> &gt; f<sub>L</sub>|f<sub>K</sub> &lt; f<sub>L</sub>} → statement II is {if:if(s2, mK * rK > mL * rL, mK * rK < mL * rL)|true|false}.", "At the slipping limit μ·m·g = m·ω²·r → ω<sub>limit</sub> = √(μ·g / r). The ratio μ/r is {=muK/rK:3} for K and {=muL/rL:3} for L; the smaller ratio gives the smaller limit and that coin slips first: {if:muK * rL < muL * rK|K|L} slips first → statement III is {if:if(s3, muK * rL < muL * rK, muL * rK < muK * rL)|true|false}. (Since the coefficients differ, looking only at the distance is misleading.)"],
          de: ["Gemeinsam drehende Punkte haben dieselbe Winkelgeschwindigkeit; wegen v = ω·r ist die Münze mit dem größeren Achsabstand schneller: {if:rK > rL|v<sub>K</sub> &gt; v<sub>L</sub>|v<sub>K</sub> &lt; v<sub>L</sub>} → Aussage I ist {if:if(s1, rK > rL, rK < rL)|richtig|falsch}.", "Ohne Rutschen gilt F<sub>R</sub> = m·ω²·r: Das Produkt m·r ist für K {=mK*rK}, für L {=mL*rL} → {if:mK * rK > mL * rL|F<sub>K</sub> &gt; F<sub>L</sub>|F<sub>K</sub> &lt; F<sub>L</sub>} → Aussage II ist {if:if(s2, mK * rK > mL * rL, mK * rK < mL * rL)|richtig|falsch}.", "An der Rutschgrenze gilt μ·m·g = m·ω²·r → ω<sub>Grenze</sub> = √(μ·g / r). Das Verhältnis μ/r ist für K {=muK/rK:3}, für L {=muL/rL:3}; das kleinere Verhältnis ergibt die kleinere Grenze, diese Münze rutscht zuerst: zuerst rutscht {if:muK * rL < muL * rK|K|L} → Aussage III ist {if:if(s3, muK * rL < muL * rK, muL * rK < muK * rL)|richtig|falsch}. (Da die Zahlen verschieden sind, führt der Blick nur auf den Abstand in die Irre.)"] },
      },
      { // 3: lunapark rotoru: aynı yarıçap, farklı katsayı; duvara yaslanan çocuklar
        vars: { R: { values: [2, 2.5, 3, 4] }, mK: { values: [30, 40, 50, 60, 70] }, mL: { values: [30, 40, 50, 60, 70] }, muK: { values: [0.3, 0.4, 0.5, 0.6, 0.8] }, muL: { values: [0.3, 0.4, 0.5, 0.6, 0.8] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["mK != mL", "muK != muL"],
        statements: [
          { text: T("Duvarın K'ye uyguladığı tepki kuvveti L'ye uyguladığından {if:s1|büyüktür|küçüktür}.", "The normal force the wall exerts on K is {if:s1|greater|smaller} than that on L.", "Die Normalkraft der Wand auf K ist {if:s1|größer|kleiner} als die auf L."), truth: "if(s1, mK > mL, mK < mL)" },
          { text: T("Çocuk duvarda aşağı kaymadan dönerken K'ye etki eden statik sürtünme kuvveti K'nin ağırlığına {if:s2|eşittir|{if:muK > muL|eşit değildir; büyüktür|eşit değildir; küçüktür}}.", "While the riders turn without sliding down, the static friction force on K {if:s2|equals|is not equal to, but {if:muK > muL|greater than|less than}} the weight of K.", "Solange niemand nach unten rutscht, {if:s2|ist die Haftreibungskraft auf K gleich der Gewichtskraft von K|ist die Haftreibungskraft auf K nicht gleich, sondern {if:muK > muL|größer als|kleiner als} die Gewichtskraft von K}."), truth: "s2" },
          { text: T("Rotorun açısal hızı yavaş yavaş azaltılırsa önce {if:s3|K|L} aşağı kaymaya başlar.", "If the angular speed of the rotor is decreased slowly, rider {if:s3|K|L} starts to slide down first.", "Wird die Winkelgeschwindigkeit des Rotors langsam verringert, beginnt zuerst {if:s3|K|L} nach unten zu rutschen."), truth: "if(s3, muK < muL, muL < muK)" },
        ],
        text: T("Bir lunaparkın rotoru, yarıçapı {R} m olan düşey eksenli silindir biçimli bir odadır. Rotor yeterince hızlı dönerken zemin açılıyor ve çocuklar duvara yaslanmış olarak aşağı kaymadan dönüyor. K çocuğunun kütlesi {mK} kg, elbisesiyle duvar arasındaki statik sürtünme katsayısı {muK}; L çocuğunun kütlesi {mL} kg, katsayısı {muL} değerindedir. Buna göre,",
          "The rotor of an amusement park is a cylindrical room with a vertical axis and radius {R} m. When it spins fast enough the floor drops away and the riders turn pressed against the wall without sliding down. Rider K has mass {mK} kg and a coefficient of static friction {muK} with the wall; rider L has mass {mL} kg and coefficient {muL}.",
          "Der Rotor eines Vergnügungsparks ist ein zylindrischer Raum mit senkrechter Achse und dem Radius {R} m. Dreht er schnell genug, sinkt der Boden ab und die Personen drehen sich an die Wand gepresst, ohne nach unten zu rutschen. Person K hat die Masse {mK} kg und die Haftreibungszahl {muK} mit der Wand; Person L hat die Masse {mL} kg und die Haftreibungszahl {muL}."),
        steps: { tr: ["Duvarın tepkisi merkezcil kuvveti sağlar: N = m·ω²·R. Yarıçap ve ω ortak olduğundan N kütleyle orantılıdır: {if:mK > mL|N<sub>K</sub> &gt; N<sub>L</sub>|N<sub>K</sub> &lt; N<sub>L</sub>} → I. yargı {if:if(s1, mK > mL, mK < mL)|doğru|yanlış}.", "Düşeyde ivme yoktur: statik sürtünme ağırlığı dengeler, f = m·g. Yani f ağırlığa eşittir, büyük ya da küçük değildir → II. yargı {if:s2|doğru|yanlış}.", "Kayma sınırında μ·N = m·g → μ·m·ω²·R = m·g → ω<sub>min</sub> = √(g / (μ·R)). Katsayısı küçük olanın ω<sub>min</sub> değeri büyüktür; ω azalırken ilk o sınırı geçer: önce {if:muK < muL|K|L} kayar → III. yargı {if:if(s3, muK < muL, muL < muK)|doğru|yanlış}."],
          en: ["The wall's normal force provides the centripetal force: N = m·ω²·R. With the same R and ω, N is proportional to the mass: {if:mK > mL|N<sub>K</sub> &gt; N<sub>L</sub>|N<sub>K</sub> &lt; N<sub>L</sub>} → statement I is {if:if(s1, mK > mL, mK < mL)|true|false}.", "There is no vertical acceleration: static friction balances the weight, f = m·g. So f equals the weight, neither more nor less → statement II is {if:s2|true|false}.", "At the sliding limit μ·N = m·g → μ·m·ω²·R = m·g → ω<sub>min</sub> = √(g / (μ·R)). The rider with the smaller coefficient has the larger ω<sub>min</sub>; as ω decreases that limit is passed first: {if:muK < muL|K|L} slides first → statement III is {if:if(s3, muK < muL, muL < muK)|true|false}."],
          de: ["Die Normalkraft der Wand liefert die Zentripetalkraft: N = m·ω²·R. Bei gleichem R und ω ist N proportional zur Masse: {if:mK > mL|N<sub>K</sub> &gt; N<sub>L</sub>|N<sub>K</sub> &lt; N<sub>L</sub>} → Aussage I ist {if:if(s1, mK > mL, mK < mL)|richtig|falsch}.", "Senkrecht gibt es keine Beschleunigung: Die Haftreibung hält die Gewichtskraft im Gleichgewicht, F<sub>R</sub> = m·g. Sie ist also genau gleich der Gewichtskraft → Aussage II ist {if:s2|richtig|falsch}.", "An der Rutschgrenze gilt μ·N = m·g → μ·m·ω²·R = m·g → ω<sub>min</sub> = √(g / (μ·R)). Die Person mit der kleineren Haftreibungszahl hat das größere ω<sub>min</sub>; beim Verlangsamen wird diese Grenze zuerst unterschritten: zuerst rutscht {if:muK < muL|K|L} → Aussage III ist {if:if(s3, muK < muL, muL < muK)|richtig|falsch}."] },
      },
      { // 4: atlıkarınca platformu, sayısal yargılar (tur/dk verilir)
        vars: { n: { values: [20, 30, 40] }, w: "n / 10", rK: { values: [10, 20, 25, 30, 40, 50] }, rL: { values: [10, 20, 25, 30, 40, 50] }, mK: { values: [100, 200, 250, 400, 500] }, mL: { values: [100, 200, 250, 400, 500] },
          vK: "w * rK / 100", vKw: "w * rK / 10", aL: "w * w * rL / 100", aLw: "w * rL / 100", q: "mK * rK / (mL * rL)", qw: "mK / mL",
          s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["rK != rL", "mK != mL", "abs(vK * 100 - round(vK * 100)) < 0.000001", "abs(aL * 100 - round(aL * 100)) < 0.000001", "abs(q * 100 - round(q * 100)) < 0.000001", "round(q * 100) != round(qw * 100)", "q != 1"],
        statements: [
          { text: T("K'nin çizgisel sürati {if:s1|{vK:2}|{vKw:2}} m/s'dir.", "The linear speed of K is {if:s1|{vK:2}|{vKw:2}} m/s.", "Die Bahngeschwindigkeit von K beträgt {if:s1|{vK:2}|{vKw:2}} m/s."), truth: "s1" },
          { text: T("L'nin merkezcil ivmesinin büyüklüğü {if:s2|{aL:2}|{aLw:2}} m/s²'dir.", "The magnitude of the centripetal acceleration of L is {if:s2|{aL:2}|{aLw:2}} m/s².", "Der Betrag der Zentripetalbeschleunigung von L beträgt {if:s2|{aL:2}|{aLw:2}} m/s²."), truth: "s2" },
          { text: T("K'ye etki eden sürtünme kuvveti, L'ye etki eden sürtünme kuvvetinin {if:s3|{q:2}|{qw:2}} katıdır.", "The friction force on K is {if:s3|{q:2}|{qw:2}} times the friction force on L.", "Die Reibungskraft auf K ist das {if:s3|{q:2}|{qw:2}}-Fache der Reibungskraft auf L."), truth: "s3" },
        ],
        text: T("Yatay bir atlıkarınca platformu sabit açısal hızla dakikada {n} tur yapıyor. Platformun üzerinde, dönme eksenine {rK} cm uzaklıkta {mK} g kütleli K cismi ve {rL} cm uzaklıkta {mL} g kütleli L cismi bulunuyor; cisimler platforma göre kaymıyor. (π = 3) Buna göre,",
          "A horizontal carousel platform turns at a constant {n} revolutions per minute. On the platform, object K of mass {mK} g is {rK} cm from the axis and object L of mass {mL} g is {rL} cm from the axis; the objects do not slip relative to the platform. (π = 3)",
          "Eine waagerechte Karussellplattform dreht sich gleichmäßig mit {n} Umdrehungen pro Minute. Auf der Plattform liegt der Körper K der Masse {mK} g im Achsabstand {rK} cm und der Körper L der Masse {mL} g im Achsabstand {rL} cm; die Körper rutschen nicht. (π = 3)"),
        steps: { tr: ["Açısal hız: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s (iki cisim için ortak). Uzaklıkları metreye çevir: r<sub>K</sub> = {=rK/100} m, r<sub>L</sub> = {=rL/100} m.", "v<sub>K</sub> = ω·r<sub>K</sub> = {w} · {=rK/100} = {vK:2} m/s → I. yargı {if:s1|doğru|yanlış}. a<sub>L</sub> = ω²·r<sub>L</sub> = {w}² · {=rL/100} = {aL:2} m/s² → II. yargı {if:s2|doğru|yanlış}.", "f = m·ω²·r olduğundan f<sub>K</sub> / f<sub>L</sub> = (m<sub>K</sub>·r<sub>K</sub>) / (m<sub>L</sub>·r<sub>L</sub>) = {=mK*rK} / {=mL*rL} = {q:2}. (Yalnız kütle oranı {qw:2} olurdu; uzaklık da hesaba girmeli.) → III. yargı {if:s3|doğru|yanlış}."],
          en: ["Angular speed: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s (common to both). Convert the distances to metres: r<sub>K</sub> = {=rK/100} m, r<sub>L</sub> = {=rL/100} m.", "v<sub>K</sub> = ω·r<sub>K</sub> = {w} · {=rK/100} = {vK:2} m/s → statement I is {if:s1|true|false}. a<sub>L</sub> = ω²·r<sub>L</sub> = {w}² · {=rL/100} = {aL:2} m/s² → statement II is {if:s2|true|false}.", "Since f = m·ω²·r, f<sub>K</sub> / f<sub>L</sub> = (m<sub>K</sub>·r<sub>K</sub>) / (m<sub>L</sub>·r<sub>L</sub>) = {=mK*rK} / {=mL*rL} = {q:2}. (The mass ratio alone would give {qw:2}; the distances matter too.) → statement III is {if:s3|true|false}."],
          de: ["Winkelgeschwindigkeit: ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s (für beide gleich). Abstände in Meter: r<sub>K</sub> = {=rK/100} m, r<sub>L</sub> = {=rL/100} m.", "v<sub>K</sub> = ω·r<sub>K</sub> = {w} · {=rK/100} = {vK:2} m/s → Aussage I ist {if:s1|richtig|falsch}. a<sub>L</sub> = ω²·r<sub>L</sub> = {w}² · {=rL/100} = {aL:2} m/s² → Aussage II ist {if:s2|richtig|falsch}.", "Wegen F<sub>R</sub> = m·ω²·r gilt F<sub>K</sub> / F<sub>L</sub> = (m<sub>K</sub>·r<sub>K</sub>) / (m<sub>L</sub>·r<sub>L</sub>) = {=mK*rK} / {=mL*rL} = {q:2}. (Das Massenverhältnis allein ergäbe {qw:2}; auch die Abstände zählen.) → Aussage III ist {if:s3|richtig|falsch}."] },
      },
      { // 5: ω n katına çıkarılırsa nicelikler nasıl değişir
        vars: { n: { values: [2, 3, 4] }, n2: "n * n", rK: { values: [10, 20, 30, 40] }, rL: { values: [10, 20, 30, 40] }, mK: { values: [100, 200, 300, 400] }, mL: { values: [100, 200, 300, 400] }, s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
        where: ["rK != rL", "mK != mL"],
        statements: [
          { text: T("Açısal hız {n} katına çıkarılırsa K'nin çizgisel sürati {if:s1|{n}|{n2}} katına çıkar.", "If the angular speed is made {n} times as large, the linear speed of K becomes {if:s1|{n}|{n2}} times as large.", "Wird die Winkelgeschwindigkeit auf das {n}-Fache erhöht, wächst die Bahngeschwindigkeit von K auf das {if:s1|{n}|{n2}}-Fache."), truth: "s1" },
          { text: T("Açısal hız {n} katına çıkarılırsa K'ye etki eden sürtünme kuvveti {if:s2|{n2}|{n}} katına çıkar.", "If the angular speed is made {n} times as large, the friction force on K becomes {if:s2|{n2}|{n}} times as large.", "Wird die Winkelgeschwindigkeit auf das {n}-Fache erhöht, wächst die Reibungskraft auf K auf das {if:s2|{n2}|{n}}-Fache."), truth: "s2" },
          { text: T("Açısal hız {n} katına çıkarılırsa K ile L'ye etki eden sürtünme kuvvetlerinin oranı {if:s3|değişmez|{n} katına çıkar}.", "If the angular speed is made {n} times as large, the ratio of the friction forces on K and L {if:s3|does not change|becomes {n} times as large}.", "Wird die Winkelgeschwindigkeit auf das {n}-Fache erhöht, {if:s3|ändert sich das Verhältnis der Reibungskräfte auf K und L nicht|wächst das Verhältnis der Reibungskräfte auf K und L auf das {n}-Fache}."), truth: "s3" },
        ],
        text: T("Yatay bir plak çalar tablasının üzerinde K ve L cisimleri tablayla birlikte kaymadan dönüyor. K'nin kütlesi {mK} g, dönme eksenine uzaklığı {rK} cm; L'nin kütlesi {mL} g, dönme eksenine uzaklığı {rL} cm'dir. Tablanın açısal hızı yavaşça artırılarak ilk değerinin {n} katına çıkarılıyor; cisimler yine kaymıyor. Buna göre,",
          "Objects K and L turn without slipping with a horizontal record-player platter. K has mass {mK} g and is {rK} cm from the axis; L has mass {mL} g and is {rL} cm from the axis. The angular speed of the platter is slowly increased to {n} times its initial value; the objects still do not slip.",
          "Die Körper K und L drehen sich ohne zu rutschen mit einem waagerechten Plattenteller. K hat die Masse {mK} g und den Achsabstand {rK} cm; L hat die Masse {mL} g und den Achsabstand {rL} cm. Die Winkelgeschwindigkeit des Tellers wird langsam auf das {n}-Fache des Anfangswerts erhöht; die Körper rutschen weiterhin nicht."),
        steps: { tr: ["Çizgisel sürat v = ω·r ile doğru orantılıdır: ω {n} katına çıkarsa K'nin sürati {n} katına çıkar → I. yargı {if:s1|doğru|yanlış}.", "Merkezcil kuvveti sağlayan sürtünme f = m·ω²·r ile ω'nın karesiyle orantılıdır: {n} katına çıkarılan ω için f, {n}² = {n2} katına çıkar → II. yargı {if:s2|doğru|yanlış}.", "f<sub>K</sub> / f<sub>L</sub> = (m<sub>K</sub>·r<sub>K</sub>) / (m<sub>L</sub>·r<sub>L</sub>) = {=mK*rK} / {=mL*rL}: ω sadeleştiği için oran değişmez; ikisi de aynı {n2} katına çıkar → III. yargı {if:s3|doğru|yanlış}."],
          en: ["The linear speed v = ω·r is proportional to ω: if ω becomes {n} times as large, the speed of K becomes {n} times as large → statement I is {if:s1|true|false}.", "The friction that provides the centripetal force, f = m·ω²·r, is proportional to ω²: for ω made {n} times as large, f becomes {n}² = {n2} times as large → statement II is {if:s2|true|false}.", "f<sub>K</sub> / f<sub>L</sub> = (m<sub>K</sub>·r<sub>K</sub>) / (m<sub>L</sub>·r<sub>L</sub>) = {=mK*rK} / {=mL*rL}: ω cancels, so the ratio does not change; both forces grow by the same factor {n2} → statement III is {if:s3|true|false}."],
          de: ["Die Bahngeschwindigkeit v = ω·r ist proportional zu ω: Wächst ω auf das {n}-Fache, wächst die Geschwindigkeit von K auf das {n}-Fache → Aussage I ist {if:s1|richtig|falsch}.", "Die Reibung, die die Zentripetalkraft liefert, F<sub>R</sub> = m·ω²·r, ist proportional zu ω²: Bei {n}-fachem ω wächst F<sub>R</sub> auf das {n}² = {n2}-Fache → Aussage II ist {if:s2|richtig|falsch}.", "F<sub>K</sub> / F<sub>L</sub> = (m<sub>K</sub>·r<sub>K</sub>) / (m<sub>L</sub>·r<sub>L</sub>) = {=mK*rK} / {=mL*rL}: ω kürzt sich, das Verhältnis ändert sich nicht; beide Kräfte wachsen um denselben Faktor {n2} → Aussage III ist {if:s3|richtig|falsch}."] },
      },
    ],
  });

  // ---------- 4) Kasnak–kayış–mil: frekans sıralaması (şekilli) ----------
  // K–L temas (kaymadan): v_K = v_L ; L–P aynı mil: f_L = f_P ; P–M kayış: v_P = v_M.
  // v_K = 1 alınırsa  f_K ∝ 1/r_K, f_L ∝ 1/r_L, f_M ∝ r_P / (r_L · r_M).
  add({
    id: "fiz11-cembersel-kasnak-siralama", level: 2,
    vars: {
      aK: { min: 1, max: 8 }, aL: { min: 2, max: 6 }, aP: { min: 1, max: 5 }, aM: { min: 1, max: 3 },
      es: { values: [0, 0, 0, 1] },     // es = 1: eşit frekanslı durumlara da izin ver (yaklaşık dörtte bir)
      cK: "5 * aK", cL: "5 * aL", cP: "5 * aP", cM: "5 * aM",
    },
    where: ["aP < aL", "!(aK == aL && aP == aM)", "es == 1 || (aK != aL && aP != aM && aL * aM != aK * aP)"],
    items: { K: "1 / aK", L: "1 / aL", M: "aP / (aL * aM)" },
    symbol: "f",
    text: T(
      "Şekildeki düzenekte K ve L kasnakları birbirine değerek kaymadan dönüyor. L ile P kasnakları aynı mile sabitlenmiştir (eş merkezlidir) ve birlikte döner. P ve M kasnakları kaymayan bir kayışla birbirine bağlıdır. Kasnakların yarıçapları r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm, r<sub>P</sub> = {cP} cm ve r<sub>M</sub> = {cM} cm'dir. K kasnağı bir motorla sabit hızla döndürüldüğüne göre K, L ve M kasnaklarının frekansları f<sub>K</sub>, f<sub>L</sub> ve f<sub>M</sub> arasındaki ilişki nedir?",
      "In the arrangement shown, pulleys K and L touch each other and turn without slipping. Pulleys L and P are fixed to the same shaft (they are concentric) and turn together. P and M are connected by a belt that does not slip. The radii are r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm, r<sub>P</sub> = {cP} cm and r<sub>M</sub> = {cM} cm. A motor turns pulley K at a constant rate. How are the frequencies f<sub>K</sub>, f<sub>L</sub> and f<sub>M</sub> of pulleys K, L and M related?",
      "In der abgebildeten Anordnung berühren sich die Rollen K und L und drehen sich ohne Schlupf. Die Rollen L und P sitzen fest auf derselben Welle (konzentrisch) und drehen sich gemeinsam. P und M sind durch einen schlupffreien Riemen verbunden. Die Radien sind r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm, r<sub>P</sub> = {cP} cm und r<sub>M</sub> = {cM} cm. Ein Motor dreht die Rolle K gleichförmig. Wie verhalten sich die Frequenzen f<sub>K</sub>, f<sub>L</sub> und f<sub>M</sub> der Rollen K, L und M?",
    ),
    figure: (v, f) => {
      const u = 9, cy = 96;
      const rK = v.aK * u, rL = v.aL * u, rP = v.aP * u, rM = v.aM * u;
      const xL = 26 + 2 * rK + rL, xK = xL - rL - rK;
      const xM = xL + rL + 34 + rM;
      const s = f.svg(Math.round(xM + rM + 26), 200);
      // P ile M arasındaki dış ortak teğetler (kayış)
      const d = xM - xL, ca = (rP - rM) / d, sa = Math.sqrt(1 - ca * ca);
      const belt = (sg) => f.line(xL + rP * ca, cy + sg * rP * sa, xM + rM * ca, cy + sg * rM * sa, "track");
      s.add(
        f.circle(xK, cy, rK), f.circle(xL, cy, rL), f.circle(xL, cy, rP), f.circle(xM, cy, rM),
        belt(-1), belt(1),
        f.dot(xK, cy, 2.5), f.dot(xL, cy, 2.5), f.dot(xM, cy, 2.5),
        f.text(xK, cy - rK - 12, "K", { cls: "b" }),
        f.text(xL, cy - rL - 12, "L", { cls: "b" }),
        f.line(xL, cy + rP, xL, cy + rL + 6, "thin"),
        f.text(xL, cy + rL + 15, "P", { cls: "b" }),
        f.text(xM, cy - rM - 16, "M", { cls: "b" }),
      );
      return s;
    },
    // Kurgular: kasnak/dişli sistemlerinde sıralama; her kurguda düzenek, bağlantı türü ve sorulan büyüklük farklıdır.
    scenarios: (() => {
      const D = (ex) => ex.flatMap((a, i) => ex.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
      // Kayış dış ortak teğetleri (merkezler aynı yatayda)
      const beltL = (f, x1, r1, x2, r2, cy) => {
        const d = x2 - x1, ca = (r1 - r2) / d, sa = Math.sqrt(1 - ca * ca);
        return [-1, 1].map((sg) => f.line(x1 + r1 * ca, cy + sg * r1 * sa, x2 + r2 * ca, cy + sg * r2 * sa, "track")).join("");
      };
      // Dişli: çevreye z adet diş çizgisi
      const gear = (f, x, cy, r, z) => { let t = ""; for (let i = 0; i < z; i++) { const a = (2 * Math.PI * i) / z; t += f.line(x + r * Math.cos(a), cy + r * Math.sin(a), x + (r + 3) * Math.cos(a), cy + (r + 3) * Math.sin(a), "thin"); } return f.circle(x, cy, r) + t; };
      // Aynı milde iki kasnak: büyüğün adı üstte, küçüğün adı altta (ince çizgiyle)
      const coax = (f, x, cy, rA, nA, rB, nB) => {
        const big = rA >= rB, rb = Math.max(rA, rB), rs = Math.min(rA, rB), nb = big ? nA : nB, ns = big ? nB : nA;
        return f.circle(x, cy, rb) + f.circle(x, cy, rs) + f.dot(x, cy, 2.5) + f.text(x, cy - rb - 12, nb, { cls: "b", halo: true }) +
          f.line(x, cy + rs, x, cy + rb + 6, "thin") + f.text(x, cy + rb + 17, ns, { cls: "b", halo: true });
      };
      const u = 9;
      return [
        {}, // 1: K–L temas, L–P aynı mil, P–M kayış; frekans (ana şablon)
        { // 2: dişli çarklar; diş sayısı verilir, periyot sıralanır
          vars: { zK: { values: [12, 15, 18, 20, 24, 30] }, zL: { values: [20, 24, 30, 36, 40] }, zP: { values: [10, 12, 15, 18, 20, 24] }, zM: { values: [10, 12, 15, 18, 20, 24, 30] } },
          where: ["zP < zL", "zL != zK", "zM != zP", "zL * zM != zK * zP", ...D(["1", "zL / zK", "zL * zM / (zK * zP)"])],
          items: { K: "1", L: "zL / zK", M: "zL * zM / (zK * zP)" }, symbol: "T",
          figure: (v, f) => {
            const k = 0.8, rK = v.zK * k, rL = v.zL * k, rP = v.zP * k, rM = v.zM * k, cy = 84;
            const xK = 16 + rK, xL = xK + rK + rL, xM = xL + rP + rM, s = f.svg(Math.round(xM + rM + 32), 170);
            s.add(gear(f, xK, cy, rK, v.zK), gear(f, xL, cy, rL, v.zL), gear(f, xL, cy, rP, v.zP), gear(f, xM, cy, rM, v.zM),
              f.dot(xK, cy, 2.5), f.dot(xL, cy, 2.5), f.dot(xM, cy, 2.5),
              f.text(xK, cy - rK - 12, "K", { cls: "b", halo: true }), f.text(xL, cy - rL - 12, "L", { cls: "b", halo: true }),
              f.line(xL, cy + rP, xL, cy + rL + 6, "thin"), f.text(xL, cy + rL + 17, "P", { cls: "b", halo: true }), f.text(xM + rM + 10, cy + 5, "M", { cls: "b", a: "start", halo: true }));
            return s;
          },
          text: T("Şekildeki dişli çark düzeneğinde K ile L çarkları, P ile M çarkları birbirine kenetlenmiş olarak dönüyor (dişlerin boyutu aynıdır). L ve P çarkları aynı mile sabitlenmiştir ve birlikte döner. Çarkların diş sayıları sırasıyla K için {zK}, L için {zL}, P için {zP}, M için {zM} tanedir. K çarkı sabit hızla döndürülürken K, L ve M çarklarının dönme periyotları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir?",
            "In the gear train shown, gears K and L mesh, and gears P and M mesh (all teeth have the same size). Gears L and P are fixed to the same shaft and turn together. The numbers of teeth are {zK} for K, {zL} for L, {zP} for P and {zM} for M. While gear K is turned at a constant rate, how are the periods T<sub>K</sub>, T<sub>L</sub> and T<sub>M</sub> of gears K, L and M related?",
            "Im abgebildeten Zahnradgetriebe greifen die Zahnräder K und L sowie P und M ineinander (alle Zähne gleich groß). Die Zahnräder L und P sitzen fest auf derselben Welle und drehen sich gemeinsam. Die Zähnezahlen sind {zK} für K, {zL} für L, {zP} für P und {zM} für M. Während das Zahnrad K gleichförmig gedreht wird: Wie verhalten sich die Umlaufdauern T<sub>K</sub>, T<sub>L</sub> und T<sub>M</sub> der Zahnräder K, L und M?"),
          steps: { tr: ["Kenetlenen çarkların kenar süratleri eşittir; diş boyutu aynı olduğundan yarıçap diş sayısıyla orantılıdır: f·z sabit, yani T ∝ z. Aynı mildeki çarkların periyodu eşittir.", "K ile L: T<sub>L</sub> = T<sub>K</sub> · {zL} / {zK}. L ile P aynı milde: T<sub>P</sub> = T<sub>L</sub>.", "P ile M: T<sub>M</sub> = T<sub>P</sub> · {zM} / {zP} = T<sub>K</sub> · ({zL} · {zM}) / ({zK} · {zP}).", "T<sub>K</sub> = 1 birim alınırsa T<sub>L</sub> = {=zL/zK:2} ve T<sub>M</sub> = {=zL*zM/(zK*zP):2} olur; sıralama bu üç sayının büyüklüğüne bağlıdır."],
            en: ["Meshing gears have equal rim speeds; with equal tooth size the radius is proportional to the number of teeth: f·z is constant, i.e. T ∝ z. Gears on the same shaft have equal periods.", "K and L: T<sub>L</sub> = T<sub>K</sub> · {zL} / {zK}. L and P share a shaft: T<sub>P</sub> = T<sub>L</sub>.", "P and M: T<sub>M</sub> = T<sub>P</sub> · {zM} / {zP} = T<sub>K</sub> · ({zL} · {zM}) / ({zK} · {zP}).", "Taking T<sub>K</sub> = 1 unit gives T<sub>L</sub> = {=zL/zK:2} and T<sub>M</sub> = {=zL*zM/(zK*zP):2}; the order follows from the size of these three numbers."],
            de: ["Ineinandergreifende Zahnräder haben gleiche Randgeschwindigkeiten; bei gleicher Zahngröße ist der Radius proportional zur Zähnezahl: f·z ist konstant, also T ∝ z. Zahnräder auf derselben Welle haben gleiche Umlaufdauern.", "K und L: T<sub>L</sub> = T<sub>K</sub> · {zL} / {zK}. L und P sitzen auf einer Welle: T<sub>P</sub> = T<sub>L</sub>.", "P und M: T<sub>M</sub> = T<sub>P</sub> · {zM} / {zP} = T<sub>K</sub> · ({zL} · {zM}) / ({zK} · {zP}).", "Mit T<sub>K</sub> = 1 Einheit ergibt sich T<sub>L</sub> = {=zL/zK:2} und T<sub>M</sub> = {=zL*zM/(zK*zP):2}; die Reihenfolge folgt aus der Größe dieser drei Zahlen."] },
        },
        { // 3: kademeli kasnaklar: kenar süratleri
          vars: { aK: { values: [2, 3, 4, 5, 6] }, aL: { values: [2, 3, 4, 5, 6] }, aP: { values: [2, 3, 4, 5, 6] }, aM: { values: [2, 3, 4, 5, 6] }, cK: "5 * aK", cL: "5 * aL", cP: "5 * aP", cM: "5 * aM" },
          where: ["aK != aL", "aP != aM", "aK * aP != aL * aM", ...D(["aK", "aL", "aL * aM / aP"])],
          items: { K: "aK", L: "aL", M: "aL * aM / aP" }, symbol: "v",
          figure: (v, f) => {
            const rK = v.aK * u, rL = v.aL * u, rP = v.aP * u, rM = v.aM * u, cy = 100, x1 = 30 + Math.max(rK, rL), x2 = x1 + Math.max(rL, rP) + Math.max(rP, rM) + 70;
            const s = f.svg(Math.round(x2 + Math.max(rP, rM) + 30), 210);
            s.add(coax(f, x1, cy, rK, "K", rL, "L"), coax(f, x2, cy, rP, "P", rM, "M"), beltL(f, x1, rL, x2, rP, cy));
            return s;
          },
          text: T("Şekildeki düzenekte K ve L kasnakları aynı mile, P ve M kasnakları başka bir mile sabitlenmiştir (aynı milde olanlar birlikte döner). L ile P kasnakları kaymayan bir kayışla birbirine bağlıdır. Kasnakların yarıçapları r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm, r<sub>P</sub> = {cP} cm ve r<sub>M</sub> = {cM} cm'dir. Sistem sabit hızla dönerken K, L ve M kasnaklarının kenarındaki noktaların çizgisel süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir?",
            "In the arrangement shown, pulleys K and L are fixed to one shaft and pulleys P and M to another (pulleys on the same shaft turn together). Pulleys L and P are connected by a belt that does not slip. The radii are r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm, r<sub>P</sub> = {cP} cm and r<sub>M</sub> = {cM} cm. While the system turns at a constant rate, how are the linear speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> of points on the rims of pulleys K, L and M related?",
            "In der abgebildeten Anordnung sitzen die Rollen K und L auf einer Welle und die Rollen P und M auf einer anderen (Rollen auf derselben Welle drehen sich gemeinsam). Die Rollen L und P sind durch einen schlupffreien Riemen verbunden. Die Radien sind r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm, r<sub>P</sub> = {cP} cm und r<sub>M</sub> = {cM} cm. Während das System gleichförmig läuft: Wie verhalten sich die Bahngeschwindigkeiten v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub> von Punkten am Rand der Rollen K, L und M?"),
          steps: { tr: ["Aynı mildeki kasnakların açısal hızı aynıdır, v = ω·r. Birinci mil için ω<sub>1</sub> = 1 birim alınırsa v<sub>K</sub> = {cK}, v<sub>L</sub> = {cL} (birimler ortak).", "Kayış L ile P'nin kenar süratini eşitler: v<sub>P</sub> = v<sub>L</sub> = {cL}. Böylece ikinci milin açısal hızı ω<sub>2</sub> = v<sub>P</sub> / r<sub>P</sub> = {cL} / {cP} = {=cL/cP:2}.", "P ile M aynı milde: v<sub>M</sub> = ω<sub>2</sub>·r<sub>M</sub> = {=cL/cP:2} · {cM} = {=cL*cM/cP:2}.", "Karşılaştırma: v<sub>K</sub> = {cK}, v<sub>L</sub> = {cL}, v<sub>M</sub> = {=cL*cM/cP:2}. (Sık hata: kayışla bağlı olanların yerine aynı milde olanların süratlerini eşit saymak.)"],
            en: ["Pulleys on the same shaft have the same angular speed, v = ω·r. Taking ω<sub>1</sub> = 1 unit for the first shaft gives v<sub>K</sub> = {cK}, v<sub>L</sub> = {cL} (common units).", "The belt equalises the rim speeds of L and P: v<sub>P</sub> = v<sub>L</sub> = {cL}. So the angular speed of the second shaft is ω<sub>2</sub> = v<sub>P</sub> / r<sub>P</sub> = {cL} / {cP} = {=cL/cP:2}.", "P and M share a shaft: v<sub>M</sub> = ω<sub>2</sub>·r<sub>M</sub> = {=cL/cP:2} · {cM} = {=cL*cM/cP:2}.", "Comparison: v<sub>K</sub> = {cK}, v<sub>L</sub> = {cL}, v<sub>M</sub> = {=cL*cM/cP:2}. (Common mistake: treating the speeds of pulleys on the same shaft as equal instead of those joined by the belt.)"],
            de: ["Rollen auf derselben Welle haben dieselbe Winkelgeschwindigkeit, v = ω·r. Mit ω<sub>1</sub> = 1 Einheit für die erste Welle folgt v<sub>K</sub> = {cK}, v<sub>L</sub> = {cL} (gemeinsame Einheiten).", "Der Riemen macht die Randgeschwindigkeiten von L und P gleich: v<sub>P</sub> = v<sub>L</sub> = {cL}. Die Winkelgeschwindigkeit der zweiten Welle ist ω<sub>2</sub> = v<sub>P</sub> / r<sub>P</sub> = {cL} / {cP} = {=cL/cP:2}.", "P und M sitzen auf einer Welle: v<sub>M</sub> = ω<sub>2</sub>·r<sub>M</sub> = {=cL/cP:2} · {cM} = {=cL*cM/cP:2}.", "Vergleich: v<sub>K</sub> = {cK}, v<sub>L</sub> = {cL}, v<sub>M</sub> = {=cL*cM/cP:2}. (Häufiger Fehler: die Geschwindigkeiten von Rollen auf derselben Welle statt der durch den Riemen verbundenen gleichzusetzen.)"] },
        },
        { // 4: iki kasnak kayışlı, M ile L aynı mil; merkezcil ivmeler
          vars: { aK: { values: [2, 3, 4, 5, 6, 7] }, aL: { values: [2, 3, 4, 5, 6, 7] }, aM: { values: [1, 2, 3, 4, 5, 6] }, cK: "5 * aK", cL: "5 * aL", cM: "5 * aM" },
          where: ["aK != aL", "aM != aL", ...D(["1 / aK", "1 / aL", "aM / (aL * aL)"])],
          items: { K: "1 / aK", L: "1 / aL", M: "aM / (aL * aL)" }, symbol: "a",
          figure: (v, f) => {
            const rK = v.aK * u, rL = v.aL * u, rM = v.aM * u, cy = 100, xK = 30 + rK, xL = xK + rK + Math.max(rL, rM) + 80;
            const s = f.svg(Math.round(xL + Math.max(rL, rM) + 30), 210);
            s.add(f.circle(xK, cy, rK), f.dot(xK, cy, 2.5), f.text(xK, cy - rK - 12, "K", { cls: "b", halo: true }), coax(f, xL, cy, rL, "L", rM, "M"), beltL(f, xK, rK, xL, rL, cy));
            return s;
          },
          text: T("Şekildeki düzenekte K ve L kasnakları kaymayan bir kayışla birbirine bağlıdır; M kasnağı L ile aynı mile sabitlenmiştir ve onunla birlikte döner. Kasnakların yarıçapları r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm ve r<sub>M</sub> = {cM} cm'dir. Düzenek sabit hızla dönerken K, L ve M kasnaklarının kenarındaki noktaların merkezcil ivmelerinin büyüklükleri a<sub>K</sub>, a<sub>L</sub> ve a<sub>M</sub> arasındaki ilişki nedir?",
            "In the arrangement shown, pulleys K and L are connected by a belt that does not slip; pulley M is fixed to the same shaft as L and turns with it. The radii are r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm and r<sub>M</sub> = {cM} cm. While the arrangement turns at a constant rate, how are the magnitudes of the centripetal accelerations a<sub>K</sub>, a<sub>L</sub> and a<sub>M</sub> of points on the rims of pulleys K, L and M related?",
            "In der abgebildeten Anordnung sind die Rollen K und L durch einen schlupffreien Riemen verbunden; die Rolle M sitzt auf derselben Welle wie L und dreht sich mit ihr. Die Radien sind r<sub>K</sub> = {cK} cm, r<sub>L</sub> = {cL} cm und r<sub>M</sub> = {cM} cm. Während die Anordnung gleichförmig läuft: Wie verhalten sich die Beträge der Zentripetalbeschleunigungen a<sub>K</sub>, a<sub>L</sub> und a<sub>M</sub> von Punkten am Rand der Rollen K, L und M?"),
          steps: { tr: ["Kayış K ile L'nin kenar süratini eşitler: v<sub>K</sub> = v<sub>L</sub> = v. Merkezcil ivme a = v² / r: a<sub>K</sub> = v² / {cK}, a<sub>L</sub> = v² / {cL}.", "M, L ile aynı milde: ω<sub>M</sub> = ω<sub>L</sub> = v / r<sub>L</sub> = v / {cL}. Bu durumda a<sub>M</sub> = ω²·r<sub>M</sub> = v² · {cM} / {cL}² = v² · {=cM/(cL*cL):4}.", "v² çarpanı ortaktır: a<sub>K</sub> ∝ {=1/cK:4}, a<sub>L</sub> ∝ {=1/cL:4}, a<sub>M</sub> ∝ {=cM/(cL*cL):4}. Sıralama bu sayılara bakılarak yapılır. (Sık hata: M'nin ivmesini L ile eşit saymak.)"],
            en: ["The belt equalises the rim speeds of K and L: v<sub>K</sub> = v<sub>L</sub> = v. Centripetal acceleration a = v² / r: a<sub>K</sub> = v² / {cK}, a<sub>L</sub> = v² / {cL}.", "M is on the same shaft as L: ω<sub>M</sub> = ω<sub>L</sub> = v / r<sub>L</sub> = v / {cL}. So a<sub>M</sub> = ω²·r<sub>M</sub> = v² · {cM} / {cL}² = v² · {=cM/(cL*cL):4}.", "The factor v² is common: a<sub>K</sub> ∝ {=1/cK:4}, a<sub>L</sub> ∝ {=1/cL:4}, a<sub>M</sub> ∝ {=cM/(cL*cL):4}. The order follows from these numbers. (Common mistake: taking the acceleration of M equal to that of L.)"],
            de: ["Der Riemen macht die Randgeschwindigkeiten von K und L gleich: v<sub>K</sub> = v<sub>L</sub> = v. Zentripetalbeschleunigung a = v² / r: a<sub>K</sub> = v² / {cK}, a<sub>L</sub> = v² / {cL}.", "M sitzt auf derselben Welle wie L: ω<sub>M</sub> = ω<sub>L</sub> = v / r<sub>L</sub> = v / {cL}. Damit ist a<sub>M</sub> = ω²·r<sub>M</sub> = v² · {cM} / {cL}² = v² · {=cM/(cL*cL):4}.", "Der Faktor v² ist gemeinsam: a<sub>K</sub> ∝ {=1/cK:4}, a<sub>L</sub> ∝ {=1/cL:4}, a<sub>M</sub> ∝ {=cM/(cL*cL):4}. Die Reihenfolge ergibt sich aus diesen Zahlen. (Häufiger Fehler: die Beschleunigung von M gleich der von L zu setzen.)"] },
        },
        { // 5: bisiklet: pedal ucu, ön dişli kenarı ve tekerlek kenarının sürati
          vars: { cl: { values: [10, 12, 15, 17, 20, 25] }, cK: { values: [6, 8, 10, 12] }, cL: { values: [3, 4, 5, 6, 8, 10] }, cT: { values: [20, 25, 30, 35] } },
          where: ["cK != cl", "cK * cT != cL * cl", "cK * cT != cL * cK", ...D(["cl", "cK", "cK * cT / cL"])],
          items: { P: "cl", K: "cK", T: "cK * cT / cL" }, symbol: "v",
          figure: (v, f) => {
            const k = 2, lp = v.cl * k, rK = v.cK * k, rL = v.cL * k, rT = v.cT * k, cy = 100, xK = 30 + lp, xL = xK + rK + rT + 50;
            const s = f.svg(Math.round(xL + rT + 22), 200);
            // pedal ucu: sol-aşağı (150° aşağı yönde), kol K merkezinden çıkar
            const Px = xK - lp * Math.cos(Math.PI / 6), Py = cy + lp * Math.sin(Math.PI / 6);
            s.add(f.circle(xL, cy, rT), f.dot(xL, cy - rT, 3), f.text(xL + 12, cy - rT - 6, "T", { cls: "b", a: "start", halo: true }),
              beltL(f, xK, rK, xL, rL, cy), f.circle(xK, cy, rK), f.circle(xL, cy, rL), f.dot(xL, cy, 2.5),
              f.text(xL, cy + rL + 13, "L", { cls: "b", halo: true }),
              f.dot(xK, cy - rK, 3), f.text(xK, cy - rK - 15, "K", { cls: "b", halo: true }),
              f.line(xK, cy, Px, Py, "ln thick"), f.dot(xK, cy, 3), f.rect(Px - 7, Py - 2, 14, 5, "obj", 1), f.text(Px - 2, Py + 17, "P", { cls: "b", halo: true }),
              f.text(xL + rT * 0.0, 190, f.t({ tr: "(şekil ölçeklidir)", en: "(drawn to scale)", de: "(maßstäblich)" }), { cls: "mut" }));
            return s;
          },
          text: T("Bir bisikletin pedal kolu ile K ön dişlisi aynı mile bağlıdır; pedal kolunun uzunluğu (milden pedalın ucu P'ye) {cl} cm, K'nin yarıçapı {cK} cm'dir. K, kaymayan bir zincirle yarıçapı {cL} cm olan L arka dişlisine bağlıdır; L ile yarıçapı {cT} cm olan tekerlek aynı milde döner. Pedal sabit hızla çevrilirken pedalın ucunun (P), K dişlisinin kenarındaki noktanın ve tekerlek kenarındaki T noktasının çizgisel süratleri v<sub>P</sub>, v<sub>K</sub> ve v<sub>T</sub> arasındaki ilişki nedir?",
            "On a bicycle the pedal crank and the front sprocket K are on the same shaft; the crank is {cl} cm long (from the shaft to the pedal end P) and K has radius {cK} cm. K is joined by a non-slipping chain to the rear sprocket L of radius {cL} cm; L and the wheel of radius {cT} cm turn on the same axle. While the pedal is turned at a constant rate, how are the linear speeds v<sub>P</sub> of the pedal end, v<sub>K</sub> of a point on the rim of K and v<sub>T</sub> of the point T on the wheel rim related?",
            "An einem Fahrrad sitzen die Tretkurbel und das vordere Kettenblatt K auf derselben Welle; die Kurbel ist {cl} cm lang (von der Welle bis zum Pedalende P) und K hat den Radius {cK} cm. K ist über eine schlupffreie Kette mit dem hinteren Ritzel L vom Radius {cL} cm verbunden; L und das Rad vom Radius {cT} cm drehen sich auf derselben Achse. Während das Pedal gleichförmig getreten wird: Wie verhalten sich die Bahngeschwindigkeiten v<sub>P</sub> des Pedalendes, v<sub>K</sub> eines Punkts am Rand von K und v<sub>T</sub> des Punkts T am Radrand?"),
          steps: { tr: ["Pedal kolu ve K aynı milde: ω aynıdır. ω = 1 birim alınırsa v<sub>P</sub> = ω·{cl} = {cl} ve v<sub>K</sub> = ω·{cK} = {cK} (birimler ortak).", "Zincir K ile L'nin kenar süratini eşitler: v = {cK}. L'nin açısal hızı ω<sub>L</sub> = {cK} / {cL} = {=cK/cL:2}; tekerlek L ile aynı milde olduğundan aynı ω'ya sahiptir.", "v<sub>T</sub> = ω<sub>L</sub>·r<sub>T</sub> = {=cK/cL:2} · {cT} = {=cK*cT/cL:2}.", "Karşılaştırma: v<sub>P</sub> = {cl}, v<sub>K</sub> = {cK}, v<sub>T</sub> = {=cK*cT/cL:2}. (Pedal kolunun uzunluğu K'nin yarıçapından bağımsızdır.)"],
            en: ["Crank and K share a shaft: same ω. Taking ω = 1 unit gives v<sub>P</sub> = ω·{cl} = {cl} and v<sub>K</sub> = ω·{cK} = {cK} (common units).", "The chain equalises the rim speeds of K and L: v = {cK}. The angular speed of L is ω<sub>L</sub> = {cK} / {cL} = {=cK/cL:2}; the wheel is on the same axle as L and has the same ω.", "v<sub>T</sub> = ω<sub>L</sub>·r<sub>T</sub> = {=cK/cL:2} · {cT} = {=cK*cT/cL:2}.", "Comparison: v<sub>P</sub> = {cl}, v<sub>K</sub> = {cK}, v<sub>T</sub> = {=cK*cT/cL:2}. (The crank length is independent of the radius of K.)"],
            de: ["Kurbel und K sitzen auf einer Welle: gleiches ω. Mit ω = 1 Einheit folgt v<sub>P</sub> = ω·{cl} = {cl} und v<sub>K</sub> = ω·{cK} = {cK} (gemeinsame Einheiten).", "Die Kette macht die Randgeschwindigkeiten von K und L gleich: v = {cK}. Die Winkelgeschwindigkeit von L ist ω<sub>L</sub> = {cK} / {cL} = {=cK/cL:2}; das Rad sitzt auf derselben Achse wie L und hat dasselbe ω.", "v<sub>T</sub> = ω<sub>L</sub>·r<sub>T</sub> = {=cK/cL:2} · {cT} = {=cK*cT/cL:2}.", "Vergleich: v<sub>P</sub> = {cl}, v<sub>K</sub> = {cK}, v<sub>T</sub> = {=cK*cT/cL:2}. (Die Kurbellänge ist vom Radius von K unabhängig.)"] },
        },
      ];
    })(),
  });

  // ---------- 5) Yazılı: lunapark rotoru (MEB yazılı biçimi, zor) ----------
  // N = m·ω²·r (merkezcil kuvvet) ; düşmeme koşulu f_s,maks = μ·N ≥ m·g → ω_min = √(g / (μ·r)).
  QB.add({
    id: "yazili-cembersel-rotor",
    subject: "fizik", topic: "cembersel", grade: 12, level: 3,
    outcome: "FİZ.11.1.10",
    vars: {
      s: { min: 1, max: 7 },
      r: "pick(s, 4, 5, 4, 2, 2.5, 3.2, 5)",
      mu: "pick(s, 0.4, 0.5, 0.625, 0.8, 0.64, 0.5, 0.32)",
      wmin: "sqrt(10 / (mu * r))",
      w: { values: [2.5, 3, 3.5, 4] },
      m: { values: [40, 45, 50, 55, 60, 65, 70, 75, 80] },
      N: "m * w * w * r",
      fs: "m * 10",
    },
    where: ["w > wmin", "w * w * r <= 40", "N == round(N)"],
    text: T(
      "Bir lunaparktaki “rotor” oyuncağı, düşey ekseni çevresinde dönen, iç yarıçapı {r} m olan büyük bir silindirdir. Kişiler sırtlarını silindirin iç duvarına yaslayarak ayakta durur. Silindir yeterince hızlı dönmeye başlayınca zemin aşağı indirilir; kişiler duvara yapışmış gibi kayıp düşmeden silindirle birlikte döner. Kişilerle duvar arasındaki statik sürtünme katsayısı μ = {mu} olarak verilmiştir. (g = 10 m/s²) Buna göre aşağıdaki soruları cevaplayınız.",
      "The “rotor” ride at a fair is a large cylinder with an inner radius of {r} m that turns about its vertical axis. The riders stand with their backs against the inner wall. Once the cylinder turns fast enough, the floor is lowered and the riders turn with the cylinder as if stuck to the wall, without sliding down. The coefficient of static friction between the riders and the wall is μ = {mu}. (g = 10 m/s²) Answer the following questions.",
      "Das Fahrgeschäft „Rotor“ auf einem Jahrmarkt ist ein großer Zylinder mit dem Innenradius {r} m, der sich um seine senkrechte Achse dreht. Die Fahrgäste stehen mit dem Rücken an der Innenwand. Sobald sich der Zylinder schnell genug dreht, wird der Boden abgesenkt; die Fahrgäste drehen sich wie an die Wand geklebt mit, ohne abzurutschen. Die Haftreibungszahl zwischen Fahrgästen und Wand ist μ = {mu}. (g = 10 m/s²) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 4, unit: "rad/s", answer: "wmin", decimals: 1,
        text: T("Zemin indirildiğinde kişilerin kaymaması için silindirin açısal hızı en az kaç rad/s olmalıdır?", "What is the minimum angular speed of the cylinder, in rad/s, for the riders not to slide down once the floor is lowered?", "Wie groß muss die Winkelgeschwindigkeit des Zylinders mindestens sein (in rad/s), damit die Fahrgäste nach dem Absenken des Bodens nicht abrutschen?"),
        partial: [
          { points: 1, text: T("Duvarın tepki kuvvetinin merkezcil kuvveti sağladığını yazar: N = m·ω²·r.", "Writes that the normal force of the wall provides the centripetal force: N = m·ω²·r.", "Schreibt, dass die Normalkraft der Wand die Zentripetalkraft liefert: N = m·ω²·r.") },
          { points: 1, text: T("Kaymama koşulunu μ·N ≥ m·g biçiminde kurar.", "Sets up the no-slip condition as μ·N ≥ m·g.", "Stellt die Haftbedingung μ·N ≥ m·g auf.") },
        ],
        solution: T(
          "N = m·ω²·r ve μ·N ≥ m·g → μ·m·ω²·r ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √(10 / ({mu} · {r})) = √{=10/(mu*r):2} = {wmin:1} rad/s",
          "N = m·ω²·r and μ·N ≥ m·g → μ·m·ω²·r ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √(10 / ({mu} · {r})) = √{=10/(mu*r):2} = {wmin:1} rad/s",
          "N = m·ω²·r und μ·N ≥ m·g → μ·m·ω²·r ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √(10 / ({mu} · {r})) = √{=10/(mu*r):2} = {wmin:1} rad/s",
        ),
      },
      {
        kind: "number", points: 2, unit: "N", answer: "N",
        text: T("Silindir ω = {w} rad/s açısal hızla dönerken kütlesi {m} kg olan bir kişiye duvarın uyguladığı tepki kuvveti kaç N'dir?", "While the cylinder turns at ω = {w} rad/s, what normal force, in N, does the wall exert on a rider of mass {m} kg?", "Welche Normalkraft in N übt die Wand auf einen Fahrgast der Masse {m} kg aus, wenn sich der Zylinder mit ω = {w} rad/s dreht?"),
        solution: T("N = m·ω²·r = {m} · {w}² · {r} = {N} N", "N = m·ω²·r = {m} · {w}² · {r} = {N} N", "N = m·ω²·r = {m} · {w}² · {r} = {N} N"),
      },
      {
        kind: "number", points: 2, unit: "N", answer: "fs",
        text: T("Aynı anda bu kişiye etki eden sürtünme kuvveti kaç N'dir?", "At the same time, what is the friction force on this rider, in N?", "Wie groß ist in diesem Moment die Reibungskraft auf diesen Fahrgast in N?"),
        partial: [{ points: 1, text: T("Kişinin düşey doğrultuda dengede olduğunu (f<sub>s</sub> = m·g) belirtir.", "States that the rider is in vertical equilibrium (f<sub>s</sub> = m·g).", "Gibt an, dass der Fahrgast senkrecht im Gleichgewicht ist (F<sub>R</sub> = m·g).") }],
        solution: T(
          "Kişi düşeyde kaymıyor, yani dengededir: f<sub>s</sub> = m·g = {m} · 10 = {fs} N. Bu değer en büyük statik sürtünmeden (μ·N = {=mu*N:1} N) küçüktür; sürtünme μ·N'ye eşit alınmaz.",
          "The rider does not slide vertically, so is in equilibrium: f<sub>s</sub> = m·g = {m} · 10 = {fs} N. This is less than the maximum static friction (μ·N = {=mu*N:1} N); the friction is not equal to μ·N.",
          "Der Fahrgast rutscht nicht, ist also senkrecht im Gleichgewicht: F<sub>R</sub> = m·g = {m} · 10 = {fs} N. Das ist weniger als die maximale Haftreibung (μ·N = {=mu*N:1} N); die Reibung ist nicht gleich μ·N.",
        ),
      },
      {
        kind: "select", points: 2,
        text: T("Rotora kütlesi daha büyük bir kişi binerse, bu kişinin kaymaması için gereken en küçük açısal hız nasıl değişir?", "If a heavier person rides the rotor, how does the minimum angular speed needed for this person not to slide change?", "Wie ändert sich die kleinste nötige Winkelgeschwindigkeit, wenn eine schwerere Person mitfährt?"),
        change: { before: "wmin", after: "wmin" },
        solution: T("ω<sub>min</sub> = √(g / (μ·r)) bağıntısında kütle yoktur (m her iki tarafta sadeleşir): değişmez.", "The relation ω<sub>min</sub> = √(g / (μ·r)) contains no mass (m cancels on both sides): no change.", "Die Beziehung ω<sub>min</sub> = √(g / (μ·r)) enthält keine Masse (m kürzt sich heraus): keine Änderung."),
      },
      {
        kind: "text",
        text: T("Dönen silindirde kişiye etki eden kuvvetleri adlandırınız. Hangi kuvvetin merkezcil kuvvet görevi yaptığını, hangi kuvvetin kişinin düşmesini engellediğini ve açısal hız artırılınca bu iki kuvvetin nasıl değiştiğini açıklayınız.", "Name the forces acting on a rider in the turning cylinder. Explain which force acts as the centripetal force, which force stops the rider from falling, and how these two forces change when the angular speed is increased.", "Nenne die Kräfte, die im drehenden Zylinder auf einen Fahrgast wirken. Erkläre, welche Kraft als Zentripetalkraft wirkt, welche Kraft das Herunterfallen verhindert und wie sich diese beiden Kräfte ändern, wenn die Winkelgeschwindigkeit erhöht wird."),
        model: T(
          "Kişiye üç kuvvet etki eder: ağırlık (m·g, düşey aşağı), duvarın tepki kuvveti (N, yatay, silindirin eksenine doğru) ve statik sürtünme kuvveti (duvar boyunca düşey yukarı). Merkezcil kuvveti duvarın tepki kuvveti sağlar: N = m·ω²·r. Kişinin düşmesini statik sürtünme engeller; kişi düşeyde dengede olduğundan f<sub>s</sub> = m·g'dir. Açısal hız artırılınca N = m·ω²·r büyür, böylece en büyük statik sürtünme μ·N da büyür; ama kişi kaymadığı sürece sürtünme kuvveti yine m·g = {fs} N kalır, değişmez.",
          "Three forces act on the rider: weight (m·g, vertically down), the normal force of the wall (N, horizontal, towards the axis of the cylinder) and static friction (vertically up along the wall). The normal force of the wall provides the centripetal force: N = m·ω²·r. Static friction keeps the rider from falling; since the rider is in vertical equilibrium, f<sub>s</sub> = m·g. When the angular speed increases, N = m·ω²·r increases, so the maximum static friction μ·N also increases; but as long as the rider does not slide, the friction force stays m·g = {fs} N.",
          "Auf den Fahrgast wirken drei Kräfte: die Gewichtskraft (m·g, senkrecht nach unten), die Normalkraft der Wand (N, waagerecht zur Zylinderachse hin) und die Haftreibung (senkrecht nach oben entlang der Wand). Die Normalkraft der Wand liefert die Zentripetalkraft: N = m·ω²·r. Die Haftreibung verhindert das Herunterfallen; da der Fahrgast senkrecht im Gleichgewicht ist, gilt F<sub>R</sub> = m·g. Wird die Winkelgeschwindigkeit erhöht, wächst N = m·ω²·r und damit auch die maximale Haftreibung μ·N; solange der Fahrgast nicht rutscht, bleibt die Reibungskraft aber m·g = {fs} N.",
        ),
        rubric: [
          { points: 1, text: T("Üç kuvveti (ağırlık, tepki, statik sürtünme) doğru yönleriyle adlandırır.", "Names the three forces (weight, normal force, static friction) with correct directions.", "Nennt die drei Kräfte (Gewichtskraft, Normalkraft, Haftreibung) mit richtigen Richtungen.") },
          { points: 2, text: T("Merkezcil kuvvetin duvarın tepki kuvveti olduğunu (N = m·ω²·r) belirtir.", "States that the centripetal force is the normal force of the wall (N = m·ω²·r).", "Gibt an, dass die Zentripetalkraft die Normalkraft der Wand ist (N = m·ω²·r).") },
          { points: 2, text: T("Sürtünmenin ağırlığı dengelediğini ve ω artınca N artarken sürtünmenin m·g olarak kaldığını açıklar.", "Explains that friction balances the weight and that, as ω increases, N increases while the friction stays m·g.", "Erklärt, dass die Reibung die Gewichtskraft ausgleicht und bei wachsendem ω zwar N steigt, die Reibung aber m·g bleibt.") },
        ],
      },
    ],
    // Kurgular: aynı model (dönen duvarda sürtünme–tepki), her kurguda düzenek, verilen/sorulan büyüklükler farklıdır.
    scenarios: [
      {}, // 1: lunapark rotoru: en küçük açısal hız (ana şablon)
      { // 2: sıkma makinesi tamburu: devir sayısı verilir
        vars: { r: { values: [0.2, 0.25, 0.3, 0.4] }, mu: { values: [0.4, 0.5, 0.8] }, wmin: "sqrt(10 / (mu * r))", n: { values: [60, 90, 120, 150] }, w: "n / 10", m: { values: [1, 2, 2.5, 4] }, N: "m * w * w * r", fs: "m * 10" },
        where: ["w > wmin", "N * 10 == round(N * 10)"],
        text: T("Bir çamaşır sıkma makinesinin tamburu, düşey ekseni çevresinde dönen, iç yarıçapı {r} m olan silindirik bir kaptır. Islak çamaşırlar tambur çeperine yaslanarak onunla birlikte döner. Çamaşır ile çeper arasındaki statik sürtünme katsayısı μ = {mu} olarak verilmiştir. (g = 10 m/s², π = 3) Buna göre aşağıdaki soruları cevaplayınız.",
          "The drum of a spin-dryer is a cylindrical container of inner radius {r} m that turns about its vertical axis. Wet laundry is pressed against the drum wall and turns with it. The coefficient of static friction between the laundry and the wall is μ = {mu}. (g = 10 m/s², π = 3) Answer the following questions.",
          "Die Trommel einer Wäscheschleuder ist ein zylindrischer Behälter mit dem Innenradius {r} m, der sich um seine senkrechte Achse dreht. Nasse Wäsche liegt an der Trommelwand und dreht sich mit. Die Haftreibungszahl zwischen Wäsche und Wand beträgt μ = {mu}. (g = 10 m/s², π = 3) Beantworte die folgenden Fragen."),
        parts: [
          { text: T("Çamaşırın çeperden aşağı kaymaması için tamburun açısal hızı en az kaç rad/s olmalıdır?", "What is the minimum angular speed of the drum, in rad/s, for the laundry not to slide down the wall?", "Wie groß muss die Winkelgeschwindigkeit der Trommel mindestens sein (in rad/s), damit die Wäsche nicht an der Wand abrutscht?") },
          { decimals: 1, text: T("Tambur dakikada {n} devirle dönerken kütlesi {m} kg olan bir çamaşır topağına çeperin uyguladığı tepki kuvveti kaç N'dir?", "While the drum turns at {n} revolutions per minute, what normal force, in N, does the wall exert on a lump of laundry of mass {m} kg?", "Welche Normalkraft in N übt die Wand auf ein Wäschestück der Masse {m} kg aus, wenn sich die Trommel mit {n} Umdrehungen pro Minute dreht?"),
            solution: T("ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s; N = m·ω²·r = {m} · {w}² · {r} = {N:1} N", "ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s; N = m·ω²·r = {m} · {w}² · {r} = {N:1} N", "ω = 2π·n / 60 = 2 · 3 · {n} / 60 = {w} rad/s; N = m·ω²·r = {m} · {w}² · {r} = {N:1} N") },
          { text: T("Aynı anda bu çamaşır topağına etki eden sürtünme kuvveti kaç N'dir?", "At the same time, what is the friction force on this lump of laundry, in N?", "Wie groß ist in diesem Moment die Reibungskraft auf dieses Wäschestück in N?"),
            solution: T("Çamaşır düşeyde kaymıyor, yani dengede: f<sub>s</sub> = m·g = {m} · 10 = {fs} N. Bu değer en büyük statik sürtünmeden (μ·N = {=mu*N:1} N) küçüktür.", "The laundry does not slide vertically, so it is in equilibrium: f<sub>s</sub> = m·g = {m} · 10 = {fs} N. This is less than the maximum static friction (μ·N = {=mu*N:1} N).", "Die Wäsche rutscht nicht, ist also senkrecht im Gleichgewicht: F<sub>R</sub> = m·g = {m} · 10 = {fs} N. Das ist weniger als die maximale Haftreibung (μ·N = {=mu*N:1} N).") },
          { text: T("Tambura daha ağır bir çamaşır konursa çamaşırın kaymaması için gereken en küçük açısal hız nasıl değişir?", "If heavier laundry is put into the drum, how does the minimum angular speed needed for it not to slide change?", "Wie ändert sich die kleinste nötige Winkelgeschwindigkeit, wenn schwerere Wäsche in die Trommel kommt?") },
          {},
        ],
      },
      { // 3: ters soru: verilen ω için en küçük sürtünme katsayısı
        vars: { mn: { values: [0.25, 0.4, 0.5, 0.8] }, w: { values: [2.5, 4, 5] }, r: "10 / (mn * w * w)", m: { values: [40, 45, 50, 55, 60, 65, 70] }, N: "m * w * w * r", fs: "m * 10", mu: "mn" },
        where: ["r >= 1.5", "r <= 8", "r * 10 == round(r * 10)", "N == round(N)"],
        text: T("Bir lunaparktaki “rotor” oyuncağı, düşey ekseni çevresinde dönen, iç yarıçapı {r} m olan büyük bir silindirdir. Kişiler sırtlarını silindirin iç duvarına yaslayarak ayakta durur. Silindir {w} rad/s sabit açısal hıza ulaşınca zemin aşağı indirilir; kişiler kaymadan duvarda kalır. Kişilerle duvar arasındaki statik sürtünme katsayısı bilinmemektedir. (g = 10 m/s²) Buna göre aşağıdaki soruları cevaplayınız.",
          "The “rotor” ride at a fair is a large cylinder with an inner radius of {r} m that turns about its vertical axis. The riders stand with their backs against the inner wall. When the cylinder reaches a constant angular speed of {w} rad/s the floor is lowered, and the riders stay on the wall without sliding. The coefficient of static friction between the riders and the wall is not known. (g = 10 m/s²) Answer the following questions.",
          "Das Fahrgeschäft „Rotor“ auf einem Jahrmarkt ist ein großer Zylinder mit dem Innenradius {r} m, der sich um seine senkrechte Achse dreht. Die Fahrgäste stehen mit dem Rücken an der Innenwand. Erreicht der Zylinder die konstante Winkelgeschwindigkeit {w} rad/s, wird der Boden abgesenkt; die Fahrgäste bleiben ohne zu rutschen an der Wand. Die Haftreibungszahl zwischen Fahrgästen und Wand ist nicht bekannt. (g = 10 m/s²) Beantworte die folgenden Fragen."),
        parts: [
          { answer: "mn", unit: "", decimals: 2, text: T("Kişilerin bu açısal hızda kaymadan kalabilmesi için kişilerle duvar arasındaki statik sürtünme katsayısı en az kaç olmalıdır?", "What is the smallest coefficient of static friction between the riders and the wall that lets the riders stay on the wall at this angular speed without sliding?", "Wie groß muss die Haftreibungszahl zwischen Fahrgästen und Wand mindestens sein, damit die Fahrgäste bei dieser Winkelgeschwindigkeit nicht abrutschen?"),
            solution: T("N = m·ω²·r ve μ·N ≥ m·g → μ ≥ g / (ω²·r) = 10 / ({w}² · {r}) = 10 / {=w*w*r:2} = {mn:2}", "N = m·ω²·r and μ·N ≥ m·g → μ ≥ g / (ω²·r) = 10 / ({w}² · {r}) = 10 / {=w*w*r:2} = {mn:2}", "N = m·ω²·r und μ·N ≥ m·g → μ ≥ g / (ω²·r) = 10 / ({w}² · {r}) = 10 / {=w*w*r:2} = {mn:2}") },
          {}, { solution: T("Kişi düşeyde kaymıyor, yani dengededir: f<sub>s</sub> = m·g = {m} · 10 = {fs} N. Bu değer en büyük statik sürtünmeden küçük ya da ona eşittir; sürtünme her zaman μ·N'ye eşit alınmaz.", "The rider does not slide vertically, so is in equilibrium: f<sub>s</sub> = m·g = {m} · 10 = {fs} N. This is less than or equal to the maximum static friction; friction is not always taken equal to μ·N.", "Der Fahrgast rutscht nicht, ist also senkrecht im Gleichgewicht: F<sub>R</sub> = m·g = {m} · 10 = {fs} N. Das ist höchstens so groß wie die maximale Haftreibung; die Reibung ist nicht immer gleich μ·N.") },
          { text: T("Silindir daha büyük bir açısal hızla dönerse kişilerin kaymaması için gereken en küçük sürtünme katsayısı nasıl değişir?", "If the cylinder turns at a larger angular speed, how does the smallest coefficient of friction needed to keep the riders from sliding change?", "Wie ändert sich die kleinste nötige Haftreibungszahl, wenn sich der Zylinder mit größerer Winkelgeschwindigkeit dreht?"),
            change: { before: "mn", after: "mn / 4" },
            solution: T("μ<sub>min</sub> = g / (ω²·r) bağıntısında ω ile ters orantılıdır (ω²): açısal hız artınca gereken katsayı azalır.", "μ<sub>min</sub> = g / (ω²·r) is inversely proportional to ω²: when the angular speed increases the required coefficient decreases.", "μ<sub>min</sub> = g / (ω²·r) ist umgekehrt proportional zu ω²: Bei größerer Winkelgeschwindigkeit sinkt die nötige Haftreibungszahl.") },
          {},
        ],
      },
      { // 4: ölüm kuyusu: duvarda dönen motosiklet; sürat verilir/sorulur
        vars: { r: { values: [4, 5, 8, 10] }, mu: { values: [0.4, 0.5, 0.8] }, vmin: "sqrt(10 * r / mu)", v: { values: [9, 10, 12, 15, 16, 20] }, m: { values: [150, 200, 250, 300] }, N: "m * v * v / r", fs: "m * 10" },
        where: ["abs(vmin * 10 - round(vmin * 10)) < 0.000001", "v > vmin", "N == round(N)"],
        text: T("Bir lunaparktaki “ölüm kuyusu” gösterisinde, yarıçapı {r} m olan düşey eksenli silindirik bir kuyunun iç duvarında bir motosikletli yatay çember çizerek dönüyor. Lastikler ile duvar arasındaki statik sürtünme katsayısı μ = {mu} olarak verilmiştir; motosikletle sürücünün toplam kütlesi {m} kg'dır. (g = 10 m/s²) Buna göre aşağıdaki soruları cevaplayınız.",
          "In a “wall of death” show at a fair, a motorcyclist rides in a horizontal circle on the inner wall of a cylindrical well of radius {r} m with a vertical axis. The coefficient of static friction between the tyres and the wall is μ = {mu}; the total mass of motorcycle and rider is {m} kg. (g = 10 m/s²) Answer the following questions.",
          "Bei einer „Wand des Todes“-Show fährt ein Motorradfahrer auf der Innenwand eines zylindrischen Schachts mit senkrechter Achse und dem Radius {r} m waagerechte Kreise. Die Haftreibungszahl zwischen Reifen und Wand beträgt μ = {mu}; die Gesamtmasse von Motorrad und Fahrer ist {m} kg. (g = 10 m/s²) Beantworte die folgenden Fragen."),
        parts: [
          { answer: "vmin", unit: "m/s", decimals: 1, text: T("Motosikletin duvardan aşağı kaymaması için sürati en az kaç m/s olmalıdır?", "What is the minimum speed, in m/s, at which the motorcycle does not slide down the wall?", "Welche Mindestgeschwindigkeit in m/s braucht das Motorrad, damit es nicht an der Wand abrutscht?"),
            solution: T("N = m·v² / r ve μ·N ≥ m·g → v<sub>min</sub> = √(g·r / μ) = √(10 · {r} / {mu}) = √{=10*r/mu:2} = {vmin:1} m/s", "N = m·v² / r and μ·N ≥ m·g → v<sub>min</sub> = √(g·r / μ) = √(10 · {r} / {mu}) = √{=10*r/mu:2} = {vmin:1} m/s", "N = m·v² / r und μ·N ≥ m·g → v<sub>min</sub> = √(g·r / μ) = √(10 · {r} / {mu}) = √{=10*r/mu:2} = {vmin:1} m/s"),
            partial: [{ points: 1, text: T("Duvarın tepkisinin merkezcil kuvveti sağladığını yazar: N = m·v² / r.", "Writes that the normal force of the wall provides the centripetal force: N = m·v² / r.", "Schreibt, dass die Normalkraft der Wand die Zentripetalkraft liefert: N = m·v² / r.") }, { points: 1, text: T("Kaymama koşulunu μ·N ≥ m·g biçiminde kurar.", "Sets up the no-slip condition as μ·N ≥ m·g.", "Stellt die Haftbedingung μ·N ≥ m·g auf.") }] },
          { text: T("Motosiklet {v} m/s süratle döndüğünde duvarın motosiklete uyguladığı tepki kuvveti kaç N'dir?", "While the motorcycle rides at {v} m/s, what normal force, in N, does the wall exert on it?", "Welche Normalkraft in N übt die Wand auf das Motorrad aus, wenn es mit {v} m/s fährt?"),
            solution: T("N = m·v² / r = {m} · {v}² / {r} = {N} N", "N = m·v² / r = {m} · {v}² / {r} = {N} N", "N = m·v² / r = {m} · {v}² / {r} = {N} N") },
          { text: T("Aynı anda motosiklete (sürücüyle birlikte) etki eden sürtünme kuvveti kaç N'dir?", "At the same time, what is the friction force on the motorcycle (with rider), in N?", "Wie groß ist in diesem Moment die Reibungskraft auf das Motorrad (mit Fahrer) in N?"),
            solution: T("Motosiklet düşeyde kaymıyor, yani dengede: f<sub>s</sub> = m·g = {m} · 10 = {fs} N. Bu değer en büyük statik sürtünmeden (μ·N = {=mu*N:0} N) küçüktür.", "The motorcycle does not slide vertically, so it is in equilibrium: f<sub>s</sub> = m·g = {m} · 10 = {fs} N. This is less than the maximum static friction (μ·N = {=mu*N:0} N).", "Das Motorrad rutscht nicht, ist also senkrecht im Gleichgewicht: F<sub>R</sub> = m·g = {m} · 10 = {fs} N. Das ist weniger als die maximale Haftreibung (μ·N = {=mu*N:0} N).") },
          { text: T("Motosikletli bu kez daha ağır bir motosikletle gösteriyi yaparsa kaymamak için gereken en küçük sürat nasıl değişir?", "If the rider performs the show with a heavier motorcycle, how does the minimum speed needed to avoid sliding change?", "Wie ändert sich die nötige Mindestgeschwindigkeit, wenn der Fahrer die Show mit einem schwereren Motorrad fährt?"),
            change: { before: "vmin", after: "vmin" },
            solution: T("v<sub>min</sub> = √(g·r / μ) bağıntısında kütle yoktur (m sadeleşir): değişmez.", "The relation v<sub>min</sub> = √(g·r / μ) contains no mass (m cancels): no change.", "Die Beziehung v<sub>min</sub> = √(g·r / μ) enthält keine Masse (m kürzt sich): keine Änderung.") },
          { text: T("Motosikletli duvarda dönerken motosiklete etki eden kuvvetleri adlandırınız. Hangi kuvvetin merkezcil kuvvet görevi yaptığını, hangi kuvvetin düşmesini engellediğini ve sürat artırılınca bu iki kuvvetin nasıl değiştiğini açıklayınız.", "Name the forces acting on the motorcycle while it rides on the wall. Explain which force acts as the centripetal force, which force stops it from falling, and how these two forces change when the speed is increased.", "Nenne die Kräfte, die auf das Motorrad an der Wand wirken. Erkläre, welche Kraft als Zentripetalkraft wirkt, welche Kraft das Herunterfallen verhindert und wie sich diese beiden Kräfte ändern, wenn die Geschwindigkeit erhöht wird."),
            model: T("Motosiklete üç kuvvet etki eder: ağırlık (m·g, düşey aşağı), duvarın tepki kuvveti (N, yatay, kuyunun eksenine doğru) ve lastiklerdeki statik sürtünme (duvar boyunca düşey yukarı). Merkezcil kuvveti duvarın tepkisi sağlar: N = m·v² / r. Düşmeyi statik sürtünme engeller; düşeyde denge olduğundan f<sub>s</sub> = m·g = {fs} N'dir. Sürat artınca N büyür, en büyük statik sürtünme μ·N de büyür; ama motosiklet kaymadığı sürece sürtünme kuvveti m·g olarak kalır.",
              "Three forces act on the motorcycle: weight (m·g, vertically down), the normal force of the wall (N, horizontal, towards the axis of the well) and static friction at the tyres (vertically up along the wall). The wall's normal force provides the centripetal force: N = m·v² / r. Static friction stops it from falling; in vertical equilibrium f<sub>s</sub> = m·g = {fs} N. When the speed increases, N grows and so does the maximum static friction μ·N; but as long as the motorcycle does not slide, the friction force stays m·g.",
              "Auf das Motorrad wirken drei Kräfte: die Gewichtskraft (m·g, senkrecht nach unten), die Normalkraft der Wand (N, waagerecht zur Achse des Schachts hin) und die Haftreibung an den Reifen (senkrecht nach oben entlang der Wand). Die Normalkraft der Wand liefert die Zentripetalkraft: N = m·v² / r. Die Haftreibung verhindert das Herunterfallen; im senkrechten Gleichgewicht gilt F<sub>R</sub> = m·g = {fs} N. Bei höherem Tempo wächst N und damit die maximale Haftreibung μ·N; solange das Motorrad nicht rutscht, bleibt die Reibungskraft aber m·g."),
            rubric: [
              { points: 1, text: T("Üç kuvveti (ağırlık, tepki, statik sürtünme) doğru yönleriyle adlandırır.", "Names the three forces (weight, normal force, static friction) with correct directions.", "Nennt die drei Kräfte (Gewichtskraft, Normalkraft, Haftreibung) mit richtigen Richtungen.") },
              { points: 2, text: T("Merkezcil kuvvetin duvarın tepkisi olduğunu (N = m·v² / r) belirtir.", "States that the centripetal force is the normal force of the wall (N = m·v² / r).", "Gibt an, dass die Zentripetalkraft die Normalkraft der Wand ist (N = m·v² / r).") },
              { points: 2, text: T("Sürtünmenin ağırlığı dengelediğini ve sürat artınca N artarken sürtünmenin m·g kaldığını açıklar.", "Explains that friction balances the weight and that, as the speed increases, N grows while the friction stays m·g.", "Erklärt, dass die Reibung die Gewichtskraft ausgleicht und bei höherem Tempo zwar N steigt, die Reibung aber m·g bleibt.") },
            ] },
        ],
      },
      { // 5: yerçekimi ivmesi farklı bir gök cisminde rotor
        vars: { s: { min: 1, max: 7 }, r: "pick(s, 4, 5, 4, 2, 2.5, 3.2, 5)", mu: "pick(s, 0.4, 0.5, 0.625, 0.8, 0.64, 0.5, 0.32)", g: { values: [1.6, 4] }, wmin: "sqrt(g / (mu * r))", w: { values: [1.5, 2, 2.5, 3, 3.5] }, m: { values: [40, 45, 50, 55, 60, 65, 70, 75, 80] }, N: "m * w * w * r", fs: "m * g", wd: "sqrt(10 / (mu * r))" },
        where: ["w > wmin", "w * w * r <= 40", "N == round(N)", "abs(fs * 10 - round(fs * 10)) < 0.000001"],
        text: T("Bir gelecek gezegen kolonisindeki lunapark rotoru, düşey ekseni çevresinde dönen, iç yarıçapı {r} m olan büyük bir silindirdir; koloninin bulunduğu yüzeyde yerçekimi ivmesi g = {g} m/s²'dir. Kişiler sırtlarını silindirin iç duvarına yaslayarak ayakta durur. Silindir yeterince hızlı dönmeye başlayınca zemin aşağı indirilir; kişiler kaymadan silindirle birlikte döner. Kişilerle duvar arasındaki statik sürtünme katsayısı μ = {mu} olarak verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
          "The rotor ride in a future planetary colony is a large cylinder with an inner radius of {r} m that turns about its vertical axis; the gravitational acceleration at the colony's surface is g = {g} m/s². The riders stand with their backs against the inner wall. Once the cylinder turns fast enough, the floor is lowered and the riders turn with the cylinder without sliding down. The coefficient of static friction between the riders and the wall is μ = {mu}. Answer the following questions.",
          "Der Rotor eines Vergnügungsparks in einer künftigen Planetenkolonie ist ein großer Zylinder mit dem Innenradius {r} m, der sich um seine senkrechte Achse dreht; an der Oberfläche der Kolonie beträgt die Fallbeschleunigung g = {g} m/s². Die Fahrgäste stehen mit dem Rücken an der Innenwand. Sobald sich der Zylinder schnell genug dreht, wird der Boden abgesenkt; die Fahrgäste drehen sich ohne abzurutschen mit. Die Haftreibungszahl zwischen Fahrgästen und Wand beträgt μ = {mu}. Beantworte die folgenden Fragen."),
        parts: [
          { solution: T("N = m·ω²·r ve μ·N ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √({g} / ({mu} · {r})) = √{=g/(mu*r):3} = {wmin:1} rad/s", "N = m·ω²·r and μ·N ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √({g} / ({mu} · {r})) = √{=g/(mu*r):3} = {wmin:1} rad/s", "N = m·ω²·r und μ·N ≥ m·g → ω<sub>min</sub> = √(g / (μ·r)) = √({g} / ({mu} · {r})) = √{=g/(mu*r):3} = {wmin:1} rad/s") },
          {},
          { text: T("Aynı anda bu kişiye etki eden sürtünme kuvveti kaç N'dir?", "At the same time, what is the friction force on this rider, in N?", "Wie groß ist in diesem Moment die Reibungskraft auf diesen Fahrgast in N?"), decimals: 1,
            solution: T("Kişi düşeyde kaymıyor, yani dengede: f<sub>s</sub> = m·g = {m} · {g} = {fs:1} N (bu gezegende g = {g} m/s²). Bu değer en büyük statik sürtünmeden (μ·N = {=mu*N:1} N) küçüktür.", "The rider does not slide vertically, so is in equilibrium: f<sub>s</sub> = m·g = {m} · {g} = {fs:1} N (g = {g} m/s² on this planet). This is less than the maximum static friction (μ·N = {=mu*N:1} N).", "Der Fahrgast rutscht nicht, ist also senkrecht im Gleichgewicht: F<sub>R</sub> = m·g = {m} · {g} = {fs:1} N (auf diesem Planeten ist g = {g} m/s²). Das ist weniger als die maximale Haftreibung (μ·N = {=mu*N:1} N).") },
          { text: T("Aynı rotor Dünya'ya (g = 10 m/s²) taşınırsa kişilerin kaymaması için gereken en küçük açısal hız nasıl değişir?", "If the same rotor is moved to Earth (g = 10 m/s²), how does the minimum angular speed needed to keep the riders from sliding change?", "Wie ändert sich die kleinste nötige Winkelgeschwindigkeit, wenn derselbe Rotor auf die Erde (g = 10 m/s²) gebracht wird?"),
            change: { before: "wmin", after: "wd" },
            solution: T("ω<sub>min</sub> = √(g / (μ·r)) ile g arttığında ω<sub>min</sub> de artar: {wmin:1} rad/s → {wd:1} rad/s.", "With ω<sub>min</sub> = √(g / (μ·r)), a larger g gives a larger ω<sub>min</sub>: {wmin:1} rad/s → {wd:1} rad/s.", "Mit ω<sub>min</sub> = √(g / (μ·r)) wächst ω<sub>min</sub> mit g: {wmin:1} rad/s → {wd:1} rad/s.") },
          {},
        ],
      },
    ],
  });

  QB.solve({
    "fiz11-cembersel-konik-sarkac": {
      tr: [
        "Açısal hız: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s.",
        "Cisme iki kuvvet etki eder: ağırlık (m·g) ve ip gerilmesi (F). İp düşeyle θ açısı yapar; çemberin yarıçapı r = L·sinθ'dır.",
        "Yatay: gerilmenin yatay bileşeni merkezcil kuvveti sağlar: F·sinθ = m·ω²·r = m·ω²·L·sinθ → sinθ sadeleşir: F = m·ω²·L. Gerilme için açıya gerek yoktur. (İstenirse düşeyden: F·cosθ = m·g → cosθ = g / (ω²·L) = 10 / ({w}² · {L}) = {c:2}.)",
        "F = {m} · {w}² · {L} = {F:1} N. Sağlama: F·cosθ = {F:1} · {c:2} = {=F*c:1} N = m·g ✓. (Sık hatalar: gerilmeyi ağırlığa eşit almak; merkezcil kuvveti m·ω²·r'yi gerilme sanmak; ω'nın karesini almamak.)",
      ],
      en: [
        "Angular speed: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s.",
        "Two forces act on the object: weight (m·g) and string tension (F). The string makes angle θ with the vertical; the radius of the circle is r = L·sinθ.",
        "Horizontal: the horizontal component of the tension provides the centripetal force: F·sinθ = m·ω²·r = m·ω²·L·sinθ → sinθ cancels: F = m·ω²·L. The angle is not needed for the tension. (If wanted, vertically: F·cosθ = m·g → cosθ = g / (ω²·L) = 10 / ({w}² · {L}) = {c:2}.)",
        "F = {m} · {w}² · {L} = {F:1} N. Check: F·cosθ = {F:1} · {c:2} = {=F*c:1} N = m·g ✓. (Common mistakes: taking the tension equal to the weight; taking the centripetal force m·ω²·r as the tension; not squaring ω.)",
      ],
      de: [
        "Winkelgeschwindigkeit: ω = 2π / T = 2 · 3 / {Tp} = {w} rad/s.",
        "Auf den Körper wirken zwei Kräfte: Gewichtskraft (m·g) und Fadenkraft (F). Der Faden bildet mit der Senkrechten den Winkel θ; der Kreisradius ist r = L·sinθ.",
        "Waagerecht: Die waagerechte Komponente der Fadenkraft liefert die Zentripetalkraft: F·sinθ = m·ω²·r = m·ω²·L·sinθ → sinθ kürzt sich: F = m·ω²·L. Für die Fadenkraft braucht man den Winkel nicht. (Bei Bedarf senkrecht: F·cosθ = m·g → cosθ = g / (ω²·L) = 10 / ({w}² · {L}) = {c:2}.)",
        "F = {m} · {w}² · {L} = {F:1} N. Probe: F·cosθ = {F:1} · {c:2} = {=F*c:1} N = m·g ✓. (Häufige Fehler: Fadenkraft gleich Gewichtskraft setzen; die Zentripetalkraft m·ω²·r für die Fadenkraft halten; ω nicht quadrieren.)",
      ],
    },
    "fiz11-cembersel-dusey-enerji": {
      tr: [
        "Hareket düzgün değildir: cisim yükselirken yavaşlar. İki nokta arasındaki yükseklik farkı çemberin çapıdır: h = 2r = {=2*r} m.",
        "Mekanik enerjinin korunumu: ½·m·v<sub>alt</sub>² = ½·m·v<sub>üst</sub>² + m·g·2r → v<sub>üst</sub>² = v<sub>alt</sub>² − 4·g·r. {if:q|Burada v<sub>alt</sub>² = {v}² + 4 · 10 · {r} = {=v*v+40*r} m²/s².|Burada v<sub>üst</sub>² = {v}² − 4 · 10 · {r} = {=v*v-40*r} m²/s².}",
        "{if:q|En alt noktada gerilme yukarı, ağırlık aşağıdır; ikisinin farkı merkeze (yukarı) doğru net kuvvettir: F − m·g = m·v<sub>alt</sub>² / r → F = {m} · {=v*v+40*r} / {r} + {m} · 10.|En üst noktada gerilme ve ağırlık ikisi de aşağı, yani merkeze doğrudur: F + m·g = m·v<sub>üst</sub>² / r → F = {m} · {=v*v-40*r} / {r} − {m} · 10.}",
        "F = {F:1} N. (Kısa yol: F<sub>alt</sub> − F<sub>üst</sub> = 6·m·g = {=6*g1} N. Sık hatalar: verilen sürati öbür noktada da kullanmak; ağırlığın yönünü ters almak; 6·m·g farkını m·v²/r'ye uygulamak.)",
      ],
      en: [
        "The motion is not uniform: the object slows down as it rises. The height difference between the two points is the diameter: h = 2r = {=2*r} m.",
        "Conservation of mechanical energy: ½·m·v<sub>bottom</sub>² = ½·m·v<sub>top</sub>² + m·g·2r → v<sub>top</sub>² = v<sub>bottom</sub>² − 4·g·r. {if:q|Here v<sub>bottom</sub>² = {v}² + 4 · 10 · {r} = {=v*v+40*r} m²/s².|Here v<sub>top</sub>² = {v}² − 4 · 10 · {r} = {=v*v-40*r} m²/s².}",
        "{if:q|At the bottom the tension points up and the weight down; their difference is the net force towards the centre (up): F − m·g = m·v<sub>bottom</sub>² / r → F = {m} · {=v*v+40*r} / {r} + {m} · 10.|At the top both the tension and the weight point down, i.e. towards the centre: F + m·g = m·v<sub>top</sub>² / r → F = {m} · {=v*v-40*r} / {r} − {m} · 10.}",
        "F = {F:1} N. (Shortcut: F<sub>bottom</sub> − F<sub>top</sub> = 6·m·g = {=6*g1} N. Common mistakes: using the given speed at the other point too; reversing the direction of the weight; applying the 6·m·g difference to m·v²/r.)",
      ],
      de: [
        "Die Bewegung ist nicht gleichförmig: Beim Aufsteigen wird der Körper langsamer. Der Höhenunterschied zwischen beiden Punkten ist der Durchmesser: h = 2r = {=2*r} m.",
        "Energieerhaltung: ½·m·v<sub>unten</sub>² = ½·m·v<sub>oben</sub>² + m·g·2r → v<sub>oben</sub>² = v<sub>unten</sub>² − 4·g·r. {if:q|Hier v<sub>unten</sub>² = {v}² + 4 · 10 · {r} = {=v*v+40*r} m²/s².|Hier v<sub>oben</sub>² = {v}² − 4 · 10 · {r} = {=v*v-40*r} m²/s².}",
        "{if:q|Unten zeigt die Fadenkraft nach oben, die Gewichtskraft nach unten; ihre Differenz ist die Kraft zum Mittelpunkt (nach oben): F − m·g = m·v<sub>unten</sub>² / r → F = {m} · {=v*v+40*r} / {r} + {m} · 10.|Oben zeigen Fadenkraft und Gewichtskraft beide nach unten, also zum Mittelpunkt: F + m·g = m·v<sub>oben</sub>² / r → F = {m} · {=v*v-40*r} / {r} − {m} · 10.}",
        "F = {F:1} N. (Abkürzung: F<sub>unten</sub> − F<sub>oben</sub> = 6·m·g = {=6*g1} N. Häufige Fehler: die gegebene Geschwindigkeit auch im anderen Punkt verwenden; die Richtung der Gewichtskraft umdrehen; die Differenz 6·m·g auf m·v²/r anwenden.)",
      ],
    },
    "fiz11-cembersel-platform-yargi": {
      tr: [
        "Platformla birlikte dönen her nokta aynı açısal hıza (ω) sahiptir. Çizgisel sürat v = ω·r olduğundan eksene uzak olanın sürati büyüktür: {if:rK > rL|v<sub>K</sub> &gt; v<sub>L</sub>|v<sub>K</sub> &lt; v<sub>L</sub>} → I. yargı {if:if(s1, rK > rL, rK < rL)|doğru|yanlış}.",
        "Kaymadan dönerken merkezcil kuvveti statik sürtünme sağlar: f = m·ω²·r. m·r çarpımları: K için {mK} · {rK} = {=mK*rK}, L için {mL} · {rL} = {=mL*rL} → {if:mK * rK > mL * rL|f<sub>K</sub> &gt; f<sub>L</sub>|f<sub>K</sub> &lt; f<sub>L</sub>} → II. yargı {if:if(s2, mK * rK > mL * rL, mK * rK < mL * rL)|doğru|yanlış}.",
        "Kayma sınırında μ·m·g = m·ω²·r → ω<sub>sınır</sub> = √(μ·g / r): kütle sadeleşir. Eksene uzak olan cismin sınırı daha küçüktür, o önce kayar: önce {if:rK > rL|K|L} kayar → III. yargı {if:if(s3, rK > rL, rL > rK)|doğru|yanlış}. (Sık yanılgı: kütlesi büyük olanın önce kaydığını düşünmek.)",
      ],
      en: [
        "Every point turning with the platform has the same angular speed (ω). Since v = ω·r, the object farther from the axis is faster: {if:rK > rL|v<sub>K</sub> &gt; v<sub>L</sub>|v<sub>K</sub> &lt; v<sub>L</sub>} → statement I is {if:if(s1, rK > rL, rK < rL)|true|false}.",
        "Without slipping, static friction provides the centripetal force: f = m·ω²·r. Products m·r: K: {mK} · {rK} = {=mK*rK}, L: {mL} · {rL} = {=mL*rL} → {if:mK * rK > mL * rL|f<sub>K</sub> &gt; f<sub>L</sub>|f<sub>K</sub> &lt; f<sub>L</sub>} → statement II is {if:if(s2, mK * rK > mL * rL, mK * rK < mL * rL)|true|false}.",
        "At the slipping limit μ·m·g = m·ω²·r → ω<sub>limit</sub> = √(μ·g / r): the mass cancels. The object farther from the axis has the smaller limit and slips first: {if:rK > rL|K|L} slips first → statement III is {if:if(s3, rK > rL, rL > rK)|true|false}. (Common misconception: the heavier object slips first.)",
      ],
      de: [
        "Alle mit der Plattform drehenden Punkte haben dieselbe Winkelgeschwindigkeit (ω). Wegen v = ω·r ist der Körper mit dem größeren Achsabstand schneller: {if:rK > rL|v<sub>K</sub> &gt; v<sub>L</sub>|v<sub>K</sub> &lt; v<sub>L</sub>} → Aussage I ist {if:if(s1, rK > rL, rK < rL)|richtig|falsch}.",
        "Ohne Rutschen liefert die Haftreibung die Zentripetalkraft: F<sub>R</sub> = m·ω²·r. Produkte m·r: K: {mK} · {rK} = {=mK*rK}, L: {mL} · {rL} = {=mL*rL} → {if:mK * rK > mL * rL|F<sub>K</sub> &gt; F<sub>L</sub>|F<sub>K</sub> &lt; F<sub>L</sub>} → Aussage II ist {if:if(s2, mK * rK > mL * rL, mK * rK < mL * rL)|richtig|falsch}.",
        "An der Rutschgrenze gilt μ·m·g = m·ω²·r → ω<sub>Grenze</sub> = √(μ·g / r): Die Masse kürzt sich. Der Körper mit dem größeren Achsabstand hat die kleinere Grenze und rutscht zuerst: zuerst rutscht {if:rK > rL|K|L} → Aussage III ist {if:if(s3, rK > rL, rL > rK)|richtig|falsch}. (Häufiger Irrtum: Der schwerere Körper rutsche zuerst.)",
      ],
    },
    "fiz11-cembersel-kasnak-siralama": {
      tr: [
        "Birbirine değerek kaymadan dönen ya da kayışla bağlı kasnakların kenar (çizgisel) süratleri eşittir: v = 2π·r·f → f ∝ 1 / r. Aynı mile bağlı kasnakların frekansları eşittir.",
        "K ile L değiyor: f<sub>K</sub> · {cK} = f<sub>L</sub> · {cL}. K'nin frekansını f<sub>K</sub> = {cL}·n alırsak f<sub>L</sub> = {cK}·n olur. L ile P aynı milde: f<sub>P</sub> = f<sub>L</sub> = {cK}·n.",
        "P ile M kayışla bağlı: f<sub>P</sub> · {cP} = f<sub>M</sub> · {cM} → f<sub>M</sub> = {cK}·n · {cP} / {cM} = {=cK*cP/cM:2}·n.",
        "Karşılaştırma: f<sub>K</sub> = {cL}·n, f<sub>L</sub> = {cK}·n, f<sub>M</sub> = {=cK*cP/cM:2}·n. (Sık hata: aynı mildeki kasnakların çizgisel süratlerini eşit sanmak; frekansı yarıçapla doğru orantılı almak.)",
      ],
      en: [
        "Pulleys that touch without slipping or are joined by a belt have equal rim (linear) speeds: v = 2π·r·f → f ∝ 1 / r. Pulleys on the same shaft have equal frequencies.",
        "K and L touch: f<sub>K</sub> · {cK} = f<sub>L</sub> · {cL}. Taking f<sub>K</sub> = {cL}·n gives f<sub>L</sub> = {cK}·n. L and P share a shaft: f<sub>P</sub> = f<sub>L</sub> = {cK}·n.",
        "P and M are joined by the belt: f<sub>P</sub> · {cP} = f<sub>M</sub> · {cM} → f<sub>M</sub> = {cK}·n · {cP} / {cM} = {=cK*cP/cM:2}·n.",
        "Comparison: f<sub>K</sub> = {cL}·n, f<sub>L</sub> = {cK}·n, f<sub>M</sub> = {=cK*cP/cM:2}·n. (Common mistakes: thinking pulleys on the same shaft have equal rim speeds; taking frequency proportional to the radius.)",
      ],
      de: [
        "Rollen, die sich schlupffrei berühren oder durch einen Riemen verbunden sind, haben gleiche Randgeschwindigkeiten: v = 2π·r·f → f ∝ 1 / r. Rollen auf derselben Welle haben gleiche Frequenzen.",
        "K und L berühren sich: f<sub>K</sub> · {cK} = f<sub>L</sub> · {cL}. Mit f<sub>K</sub> = {cL}·n folgt f<sub>L</sub> = {cK}·n. L und P sitzen auf einer Welle: f<sub>P</sub> = f<sub>L</sub> = {cK}·n.",
        "P und M sind durch den Riemen verbunden: f<sub>P</sub> · {cP} = f<sub>M</sub> · {cM} → f<sub>M</sub> = {cK}·n · {cP} / {cM} = {=cK*cP/cM:2}·n.",
        "Vergleich: f<sub>K</sub> = {cL}·n, f<sub>L</sub> = {cK}·n, f<sub>M</sub> = {=cK*cP/cM:2}·n. (Häufige Fehler: Rollen auf derselben Welle gleiche Randgeschwindigkeiten zuschreiben; die Frequenz proportional zum Radius nehmen.)",
      ],
    },
  });
})();
