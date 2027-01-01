// FİZİK · hareket (11. sınıf) — aile-35 kalıpları (K14 parti 32, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile35.js) yeniden hesaplar. g = 10 m/s², hava direnci önemsiz.
//   aile35-dusey-gecis: düşey atışta aynı seviyeden iki geçiş (orta)
//   aile35-ardisik-aralik: art arda eşit sürelerde alınan yollar (orta, Maarif 10.1.3)
//   aile35-dusey-karsilasma: düşey doğrultuda iki cismin karşılaşması (orta)
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);

  // ---------- şekil 1: düşey atışta h seviyesinden iki geçiş ----------
  // o: {h (m), deco: lazer | bina | balkon | bayrak | kule, hEt, dtEt, v0Et, apex (true: tepe noktası "H = ?")}
  function gecisFig(f, o) {
    const yG = 172, sc = 2.2, yL = yG - o.h * sc, xU = o.deco === "balkon" ? 156 : 120, xD = xU + 52;
    const s = f.svg(300, 200);
    s.add(f.ground(14, 286, yG));
    let yR = yG;                                   // fırlatma noktasının çizimdeki y'si
    if (o.deco === "balkon") {
      yR = yG - 60; const yA = yR;
      s.add(f.line(14, yA, 176, yA, "ln thick"), f.duvar(14, yA, yG, 1), f.kisi(38, yA, 40, 1), f.top(xU, yA - 6, 5));
    }
    if (o.deco === "lazer") s.add(f.rect(100, yL - 6, 8, 12), f.rect(188, yL - 6, 8, 12), f.line(108, yL, 188, yL, "acc"));
    if (o.deco === "bina") s.add(f.rect(206, yL - 54, 70, yG - yL + 54, "obj"), f.rect(224, yL - 12, 34, 24, "ghost"));
    if (o.deco === "bayrak") s.add(f.line(238, yG, 238, yL - 26, "ln thick"), f.poly([[238, yL - 26], [262, yL - 18], [238, yL - 10]], "obj"));
    if (o.deco === "kule") s.add(f.kule(236, yL - 5, yG), f.dashed(196, yL, 252, yL));
    if (o.deco === "bayrak") s.add(f.dashed(xD + 10, yL, 238, yL));
    if (o.deco === "bina") s.add(f.dashed(xD + 10, yL, 206, yL));
    // geçiş noktaları ve oklar
    s.add(f.dashed(xU - 20, yL, xD + 30, yL));
    if (o.deco !== "balkon") s.add(f.top(xU, yG - 6, 5));
    s.add(f.vektorOk(xU, yR - 12, xU, yL + 4, "", { nokta: 0 }), f.vektorOk(xD, yL - 4, xD, yG - 8, "", { nokta: 0 }));
    s.add(f.dot(xU, yL, 3), f.dot(xD, yL, 3));
    if (o.dtEt) s.add(f.dimH(xU, xD, yL - 14, o.dtEt, false, true));
    if (o.uEt) s.add(f.text(xD + 10, yL - 12, o.uEt, { a: "start", halo: true }));
    s.add(f.dimV(o.deco === "balkon" ? 112 : 22, yL, yR, o.hEt, o.deco === "balkon", true));
    if (o.v0Et) s.add(f.text(150, yG + 18, o.v0Et, { halo: true }));
    if (o.apex) s.add(f.text(xU + 26, yL - 38, o.apex, { halo: true, a: "start" }));
    return s;
  }
  const hh = "h = ", dtp = "Δt = ";

  // ---------- şekil 2: art arda iki eşit süre aralığı (yatay ya da düşey) ----------
  // o: {x1, x2 (m), t (s), obj: car | sled | train | lift, ad: nesne adı}
  function aralikFig(f, o) {
    const s = f.svg(300, 150), tot = o.x1 + o.x2;
    if (o.obj === "lift") {
      const sc = 100 / tot, yB = 130, y1 = yB - o.x1 * sc, y2 = y1 - o.x2 * sc;
      s.add(f.line(100, yB + 6, 100, y2 - 6, "ln thick"), f.line(190, yB + 6, 190, y2 - 6, "ln thick"), f.ground(90, 200, yB + 6));
      s.add(f.rect(108, yB - 24, 74, 24, "obj"), f.text(145, yB - 12, o.ad));
      for (const y of [yB, y1, y2]) s.add(f.dashed(90, y, 200, y));
      s.add(f.dimV(80, y1, yB, o.x1Et, true, true), f.dimV(80, y2, y1, o.x2Et, true, true));
      s.add(f.text(206, (yB + y1) / 2, o.t1, { a: "start", cls: "mut", halo: true }), f.text(206, (y1 + y2) / 2, o.t2, { a: "start", cls: "mut", halo: true }));
      return s;
    }
    const sc = 230 / tot, x0 = 28, xa = x0 + o.x1 * sc, xb = xa + o.x2 * sc, yG = 84;
    s.add(f.ground(10, 292, yG));
    if (o.obj === "car") s.add(f.car(x0 - 20, yG - 6, 40, o.ad));
    else if (o.obj === "train") s.add(f.rect(x0 - 26, yG - 36, 52, 30, "obj", 3), f.rect(x0 - 20, yG - 30, 14, 12, "ghost"), f.rect(x0 + 2, yG - 30, 14, 12, "ghost"), f.circle(x0 - 14, yG - 3, 4), f.circle(x0 + 14, yG - 3, 4), f.text(x0, yG - 46, o.ad));
    else if (o.obj === "bike") s.add(f.circle(x0 - 13, yG - 9, 8), f.circle(x0 + 13, yG - 9, 8), f.polyline([[x0 - 13, yG - 9], [x0 - 3, yG - 24], [x0 + 8, yG - 24], [x0 + 13, yG - 9]]), f.line(x0 - 3, yG - 24, x0 - 6, yG - 30), f.line(x0 + 8, yG - 24, x0 + 6, yG - 31), f.text(x0, yG - 42, o.ad));
    else s.add(f.rect(x0 - 20, yG - 18, 40, 14, "obj", 3), f.text(x0, yG - 28, o.ad));
    for (const x of [x0, xa, xb]) s.add(f.dashed(x, yG - 2, x, yG + 30));
    s.add(f.dimH(x0, xa, yG + 24, o.x1Et, true, true), f.dimH(xa, xb, yG + 24, o.x2Et, true, true));
    s.add(f.text((x0 + xa) / 2, yG + 60, o.t1, { cls: "mut", halo: true }), f.text((xa + xb) / 2, yG + 60, o.t2, { cls: "mut", halo: true }));
    return s;
  }

  // ---------- şekil 3: düşey karşılaşma ----------
  // o: {d (m), aEt (üstteki cisim etiketi), bEt, aOk (true: aşağı atılıyor), dEt, bina (true: bina), hEt (buluşma yüksekliği ? ), tEt}
  function karsiFig(f, o) {
    const s = f.svg(300, 200), yG = 170, sc = f.dimHalo ? Math.max(1.55, 100 / o.d) : 1.55, yA = yG - o.d * sc, x = 160;
    s.add(f.ground(14, 286, yG));
    if (o.lift) s.add(f.rect(x - 22, yA - 16, 44, 32, "ghost"), f.line(x, yA - 16, x, yA - 34, "ln thick"), f.vektorOk(x + 34, yA + 10, x + 34, yA - 20, "", { nokta: 0 }), f.text(x + 44, yA - 4, o.uEt, { a: "start", halo: true }));
    else s.add(f.line(100, yA + 6, 100, yG, "ln thick"), f.line(100, yA + 6, 168, yA + 6, "ln thick"), f.duvar(100, yA + 6, yG, -1));
    s.add(f.top(x, yA, 6), f.top(x, yG - 7, 6));
    if (o.aOk) s.add(f.vektorOk(x, yA + 10, x, yA + 40, "", { nokta: 0 }));
    if (o.aUp) s.add(f.vektorOk(x, yA - 10, x, yA - 34, "", { nokta: 0 }));
    s.add(f.vektorOk(x, yG - 16, x, yG - 50, "", { nokta: 0 }));
    s.add(f.text(x, yA - (o.lift ? 42 : o.aUp ? 46 : 14), o.aEt, { halo: true }), f.text(x, yG + 18, o.bEt, { halo: true }));
    s.add(f.dimV(60, yA, yG, o.dEt, true, true), f.dashed(60, yA, x - 8, yA));
    if (o.tEt) s.add(f.text(x + 12, (yA + yG) / 2, o.tEt, { a: "start", halo: true, cls: "mut" }));
    if (o.mEt) s.add(f.text(x + 12, (yA + yG) / 2, o.mEt, { a: "start", halo: true, cls: "mut" }));
    return s;
  }

  // ======================= 1) düşey atışta iki geçiş =======================
  {
    const V = (i) => ({ i: { values: [1, 2, 3, 4, 5] }, v0: `pick(i, 25, 30, 25, 30, 20)`, h: `pick(i, 20, 25, 30, 40, 15)`, dt: `pick(i, 3, 4, 1, 2, 2)` });
    QB.add({
      id: "fiz11-hareket-dusey-gecis-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "aile35-dusey-gecis", unit: U("m/s"),
      scenarios: [
        { // k1 lazer ışını, v0 isteniyor
          vars: V(), answer: "v0",
          distractors: ["5 * dt", "sqrt(20 * h)", "5 * dt + sqrt(20 * h)", "sqrt(20 * h) - 5 * dt", "sqrt(10 * h)"],
          figure: (v, f) => gecisFig(f, { h: v.h, deco: "lazer", hEt: hh + f.$("h") + " m", dtEt: dtp + f.$("dt") + " s", v0Et: "v₀ = ?" }),
          text: X((w) => w("Yerden düşey yukarı fırlatılan bir top, yerden {h} m yükseklikteki yatay bir lazer ışınını önce çıkarken sonra inerken olmak üzere iki kez kesiyor. İki kesilme arasında {dt} s geçiyor. Hava direnci önemsizdir (g = 10 m/s²). Topun fırlatılma hızı kaç m/s'dir?",
            "A ball is thrown vertically upward from the ground and cuts a horizontal laser beam {h} m above the ground twice, first going up and then coming down. {dt} s pass between the two crossings. Neglect air resistance (g = 10 m/s²). What is the launch speed of the ball, in m/s?",
            "Ein Ball wird vom Boden senkrecht nach oben geworfen und durchquert einen waagerechten Laserstrahl in {h} m Höhe zweimal, zuerst aufwärts, dann abwärts. Zwischen den beiden Durchgängen vergehen {dt} s. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). Wie groß ist die Abwurfgeschwindigkeit des Balls, in m/s?")),
          steps: X((w) => [
            w("Hareket tepe noktasına göre simetriktir; ışın seviyesindeki hız, iki geçiş arasındaki sürenin yarısıyla bulunur: u = g · (Δt/2) = 10 · {=dt/2:1} = {=5*dt:0} m/s.",
              "At the beam level the speed follows from the half of the time between crossings (the motion is symmetric about the apex): u = g · (Δt/2) = 10 · {=dt/2:1} = {=5*dt:0} m/s.",
              "In Strahlhöhe folgt die Geschwindigkeit aus der halben Zeit zwischen den Durchgängen (symmetrisch um den Scheitel): u = g · (Δt/2) = 10 · {=dt/2:1} = {=5*dt:0} m/s."),
            w("Fırlatma hızı: v₀² = u² + 2 g h = {=(5*dt)^2:0} + 20 · {h} = {=(5*dt)^2+20*h:0}  ⇒ v₀ = {v0} m/s.",
              "Launch speed: v₀² = u² + 2 g h = {=(5*dt)^2:0} + 20 · {h} = {=(5*dt)^2+20*h:0}  ⇒ v₀ = {v0} m/s.",
              "Abwurfgeschwindigkeit: v₀² = u² + 2 g h = {=(5*dt)^2:0} + 20 · {h} = {=(5*dt)^2+20*h:0}  ⇒ v₀ = {v0} m/s."),
          ]),
        },
        { // k2 bina penceresi, maksimum yükseklik
          vars: V(), unit: U("m"), answer: "h + 1.25 * dt^2", decimals: 2,
          distractors: ["h + 2.5 * dt^2", "h + 5 * dt", "h + 1.25 * dt", "2 * h", "h + 0.625 * dt^2"],
          figure: (v, f) => gecisFig(f, { h: v.h, deco: "bina", hEt: hh + f.$("h") + " m", dtEt: dtp + f.$("dt") + " s", apex: "H = ?" }),
          text: X((w) => w("Yerden düşey yukarı atılan bir top, yerden {h} m yükseklikteki bir pencerenin önünden önce yukarı çıkarken, sonra inerken geçiyor; pencere hizasında iki geçiş arasında {dt} s var. Hava direnci önemsizdir (g = 10 m/s²). Topun yerden çıktığı en büyük yükseklik kaç m'dir?",
            "A ball thrown vertically upward from the ground passes a window {h} m above the ground, first going up and then coming down; {dt} s pass between the two passes at the window. Neglect air resistance (g = 10 m/s²). What is the greatest height the ball reaches above the ground, in m?",
            "Ein vom Boden senkrecht nach oben geworfener Ball passiert ein Fenster in {h} m Höhe, zuerst aufwärts, dann abwärts; zwischen den beiden Durchgängen am Fenster vergehen {dt} s. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). Welche größte Höhe über dem Boden erreicht der Ball, in m?")),
          steps: X((w) => [
            w("Pencere hizasındaki hız, tepeye kalan süreyle bulunur: u = g · (Δt/2) = {=5*dt:0} m/s.",
              "The speed at the window follows from the time left to the top: u = g · (Δt/2) = {=5*dt:0} m/s.",
              "Die Geschwindigkeit am Fenster folgt aus der Restzeit bis zum Scheitel: u = g · (Δt/2) = {=5*dt:0} m/s."),
            w("Pencereden tepeye çıkış: u²/(2g) = {=(5*dt)^2:0}/20 = {=1.25*dt^2:2} m. En büyük yükseklik H = {h} + {=1.25*dt^2:2} = {=h+1.25*dt^2:2} m.",
              "Rise from the window to the top: u²/(2g) = {=(5*dt)^2:0}/20 = {=1.25*dt^2:2} m. Greatest height H = {h} + {=1.25*dt^2:2} = {=h+1.25*dt^2:2} m.",
              "Anstieg vom Fenster zum Scheitel: u²/(2g) = {=(5*dt)^2:0}/20 = {=1.25*dt^2:2} m. Größte Höhe H = {h} + {=1.25*dt^2:2} = {=h+1.25*dt^2:2} m."),
          ]),
        },
        { // k3 balkondan atış, süre isteniyor
          vars: V(), unit: U("s"), answer: "sqrt(v0^2 - 20 * h) / 5", decimals: 1,
          distractors: ["v0 / 5", "(v0 + sqrt(20 * h)) / 10", "sqrt(20 * h) / 5", "2 * h / v0", "(v0 + sqrt(20 * h)) / 5"],
          figure: (v, f) => gecisFig(f, { h: v.h, deco: "balkon", hEt: hh + f.$("h") + " m", dtEt: "Δt = ?", v0Et: "v₀ = " + f.$("v0") + " m/s" }),
          text: X((w) => w("Balkondaki bir çocuk topu düşey yukarı {v0} m/s hızla atıyor. Top, atıldığı noktanın {h} m üstündeki seviyeden önce çıkarken sonra inerken olmak üzere iki kez geçiyor. Hava direnci önemsizdir (g = 10 m/s²). İki geçiş arasındaki süre kaç s'dir?",
            "A child on a balcony throws a ball vertically upward at {v0} m/s. The ball passes the level {h} m above the release point twice, first going up and then coming down. Neglect air resistance (g = 10 m/s²). How long is it between the two passes, in s?",
            "Ein Kind auf einem Balkon wirft einen Ball mit {v0} m/s senkrecht nach oben. Der Ball passiert die Höhe {h} m über dem Abwurfpunkt zweimal, zuerst aufwärts, dann abwärts. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). Wie lange dauert es zwischen den beiden Durchgängen, in s?")),
          steps: X((w) => [
            w("Seviyedeki hız: u² = v₀² − 2 g h = {=v0^2:0} − 20 · {h} = {=v0^2-20*h:0}, u = {=sqrt(v0^2-20*h):1} m/s.",
              "Speed at that level: u² = v₀² − 2 g h = {=v0^2:0} − 20 · {h} = {=v0^2-20*h:0}, u = {=sqrt(v0^2-20*h):1} m/s.",
              "Geschwindigkeit in dieser Höhe: u² = v₀² − 2 g h = {=v0^2:0} − 20 · {h} = {=v0^2-20*h:0}, u = {=sqrt(v0^2-20*h):1} m/s."),
            w("İki geçiş arasında hız u'dan −u'ya değişir: Δt = 2u/g = 2 · {=sqrt(v0^2-20*h):1}/10 = {=sqrt(v0^2-20*h)/5:1} s.",
              "Between the two passes the velocity changes from u to −u: Δt = 2u/g = 2 · {=sqrt(v0^2-20*h):1}/10 = {=sqrt(v0^2-20*h)/5:1} s.",
              "Zwischen den Durchgängen ändert sich die Geschwindigkeit von u auf −u: Δt = 2u/g = 2 · {=sqrt(v0^2-20*h):1}/10 = {=sqrt(v0^2-20*h)/5:1} s."),
          ]),
        },
        { // k4 bayrak, h isteniyor
          vars: V(), unit: U("m"), answer: "(v0^2 - 25 * dt^2) / 20",
          distractors: ["v0^2 / 20", "(v0^2 - 5 * dt^2) / 20", "v0 * dt - 2.5 * dt^2", "v0 * dt / 4", "(v0^2 + 25 * dt^2) / 20"],
          figure: (v, f) => gecisFig(f, { h: v.h, deco: "bayrak", hEt: "h = ?", dtEt: dtp + f.$("dt") + " s", v0Et: "v₀ = " + f.$("v0") + " m/s" }),
          text: X((w) => w("Yerden düşey yukarı {v0} m/s hızla atılan bir top, bir direğin ucundaki bayrağın hizasından önce yukarı çıkarken, sonra inerken geçiyor; bu iki geçiş arasında {dt} s var. Hava direnci önemsizdir (g = 10 m/s²). Bayrak yerden kaç m yüksekliktedir?",
            "A ball thrown vertically upward from the ground at {v0} m/s passes the level of a flag at the top of a pole, first going up and then coming down; {dt} s pass between the two passes. Neglect air resistance (g = 10 m/s²). How high above the ground is the flag, in m?",
            "Ein vom Boden mit {v0} m/s senkrecht nach oben geworfener Ball passiert die Höhe einer Fahne an der Mastspitze, zuerst aufwärts, dann abwärts; zwischen den beiden Durchgängen vergehen {dt} s. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). In welcher Höhe über dem Boden hängt die Fahne, in m?")),
          steps: X((w) => [
            w("Bayrak hizasındaki hız büyüklüğü: u = g · (Δt/2) = {=5*dt:0} m/s.",
              "Speed at the flag level: u = g · (Δt/2) = {=5*dt:0} m/s.",
              "Geschwindigkeit in Fahnenhöhe: u = g · (Δt/2) = {=5*dt:0} m/s."),
            w("u² = v₀² − 2 g h ⇒ h = (v₀² − u²)/(2g) = ({=v0^2:0} − {=(5*dt)^2:0})/20 = {h} m.",
              "u² = v₀² − 2 g h ⇒ h = (v₀² − u²)/(2g) = ({=v0^2:0} − {=(5*dt)^2:0})/20 = {h} m.",
              "u² = v₀² − 2 g h ⇒ h = (v₀² − u²)/(2g) = ({=v0^2:0} − {=(5*dt)^2:0})/20 = {h} m."),
          ]),
        },
        { // k5 gözlem kulesi, geçiş hızı isteniyor
          vars: V(), answer: "sqrt(v0^2 - 20 * h)",
          distractors: ["v0 - sqrt(20 * h)", "sqrt(v0^2 - 10 * h)", "v0 - h / 4", "sqrt(v0^2 + 20 * h)", "(v0 + sqrt(20 * h)) / 2"],
          figure: (v, f) => gecisFig(f, { h: v.h, deco: "kule", hEt: hh + f.$("h") + " m", uEt: "u = ?", v0Et: "v₀ = " + f.$("v0") + " m/s" }),
          text: X((w) => w("Yerden düşey yukarı {v0} m/s hızla fırlatılan bir yüzme topu, yerden {h} m yükseklikteki gözlem kulesinin terasının hizasından önce çıkarken, sonra inerken geçiyor. Hava direnci önemsizdir (g = 10 m/s²). Topun teras hizasından geçerken hızının büyüklüğü kaç m/s'dir?",
            "A ball launched vertically upward from the ground at {v0} m/s passes the level of an observation tower deck {h} m above the ground, first going up and then coming down. Neglect air resistance (g = 10 m/s²). What is the speed of the ball as it passes the deck level, in m/s?",
            "Ein vom Boden mit {v0} m/s senkrecht nach oben geschossener Ball passiert die Höhe der Aussichtsplattform eines Turms in {h} m Höhe, zuerst aufwärts, dann abwärts. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). Wie groß ist der Betrag der Geschwindigkeit in Plattformhöhe, in m/s?")),
          steps: X((w) => [
            w("Teras seviyesinde enerji korunumu: ½ m u² = ½ m v₀² − m g h  ⇒  u² = v₀² − 2 g h.",
              "Energy conservation up to the deck level: ½ m u² = ½ m v₀² − m g h  ⇒  u² = v₀² − 2 g h.",
              "Energieerhaltung bis zur Plattformhöhe: ½ m u² = ½ m v₀² − m g h  ⇒  u² = v₀² − 2 g h."),
            w("u² = {=v0^2:0} − 20 · {h} = {=v0^2-20*h:0}  ⇒ u = {=sqrt(v0^2-20*h):0} m/s (çıkışta ve inişte aynı büyüklük).",
              "u² = {=v0^2:0} − 20 · {h} = {=v0^2-20*h:0}  ⇒ u = {=sqrt(v0^2-20*h):0} m/s (the same magnitude going up and down).",
              "u² = {=v0^2:0} − 20 · {h} = {=v0^2-20*h:0}  ⇒ u = {=sqrt(v0^2-20*h):0} m/s (gleicher Betrag aufwärts und abwärts)."),
          ]),
        },
      ],
    });
  }

  // ======================= 2) art arda eşit sürelerde alınan yollar =======================
  {
    const t1 = (f) => FC(f, "1. aralık", "1st interval", "1. Intervall"), t2 = (f) => FC(f, "2. aralık", "2nd interval", "2. Intervall");
    const dnm = (f, x, t) => f.$(x) + " m";
    const fig = (obj, ad) => (v, f) => aralikFig(f, { x1: v.x1, x2: v.x2, obj, ad: ad(f), x1Et: dnm(f, "x1"), x2Et: dnm(f, "x2"), t1: t1(f), t2: t2(f) });
    QB.add({
      id: "fiz11-hareket-ardisik-aralik-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "aile35-ardisik-aralik", unit: U("m/s²"),
      scenarios: [
        { // k1 otomobil hızlanıyor, a isteniyor
          vars: { v0: { values: [4, 6, 8, 10] }, a: { values: [1, 2, 3, 4] }, t: { values: [2, 3, 4] }, x1: "v0 * t + a * t^2 / 2", x2: "v0 * t + 1.5 * a * t^2" }, where: "x1 == round(x1)",
          answer: "a", distractors: ["(x2 - x1) / t", "x1 / t^2", "(x2 - x1) / (2 * t^2)", "2 * (x2 - x1) / t^2", "(x2 + x1) / (2 * t)"],
          figure: fig("car", (f) => FC(f, "otomobil", "car", "Auto")),
          text: X((w) => w("Düz bir yolda ilerleyen otomobil sabit ivmeyle hızlanıyor. Ölçüm başladıktan sonra art arda gelen iki {t} s'lik aralığın ilkinde {x1} m, ikincisinde {x2} m yol alıyor. Otomobilin ivmesi kaç m/s²'dir?",
            "A car on a straight road accelerates uniformly. In two successive {t} s intervals after the measurement starts it covers {x1} m in the first and {x2} m in the second. What is the acceleration of the car, in m/s²?",
            "Ein Auto beschleunigt auf gerader Straße gleichmäßig. In zwei aufeinanderfolgenden Intervallen von je {t} s nach Messbeginn legt es im ersten {x1} m und im zweiten {x2} m zurück. Wie groß ist die Beschleunigung des Autos, in m/s²?")),
          steps: X((w) => [
            w("Sabit ivmede ardışık eşit sürelerdeki yol farkı Δx = a t² olur.", "With constant acceleration the difference of the distances in successive equal intervals is Δx = a t².", "Bei konstanter Beschleunigung ist der Wegunterschied aufeinanderfolgender gleich langer Intervalle Δx = a t²."),
            w("a = ({x2} − {x1}) / {t}² = {=x2-x1:0} / {=t^2:0} = {a} m/s².", "a = ({x2} − {x1}) / {t}² = {=x2-x1:0} / {=t^2:0} = {a} m/s².", "a = ({x2} − {x1}) / {t}² = {=x2-x1:0} / {=t^2:0} = {a} m/s²."),
          ]),
        },
        { // k2 buzda kızak, aralık sınırındaki hız
          vars: { v0: { values: [2, 3, 4] }, a: { values: [2, 4] }, t: { values: [2, 3, 4] }, x1: "v0 * t + a * t^2 / 2", x2: "v0 * t + 1.5 * a * t^2" },
          unit: U("m/s"), answer: "v0 + a * t",
          distractors: ["x1 / t", "x2 / t", "(x2 - x1) / t", "(x1 + x2) / t", "(x2 - x1) / (2 * t)"],
          figure: fig("sled", (f) => FC(f, "kızak", "sled", "Schlitten")),
          text: X((w) => w("Buz üzerinde sabit ivmeyle hızlanan bir kızak, art arda gelen iki {t} s'lik aralığın ilkinde {x1} m, ikincisinde {x2} m yol alıyor. Kızağın iki aralığın birleştiği andaki (ilk aralığın bittiği andaki) hızı kaç m/s'dir?",
            "A sled accelerating uniformly on ice covers {x1} m in the first and {x2} m in the second of two successive {t} s intervals. What is the speed of the sled at the instant the two intervals meet (the end of the first interval), in m/s?",
            "Ein auf Eis gleichmäßig beschleunigender Schlitten legt in zwei aufeinanderfolgenden Intervallen von je {t} s im ersten {x1} m und im zweiten {x2} m zurück. Wie groß ist seine Geschwindigkeit im Moment, in dem die Intervalle aneinandergrenzen (Ende des ersten Intervalls), in m/s?")),
          steps: X((w) => [
            w("Sabit ivmede, iki aralığın tamamındaki ortalama hız ortadaki ana (aralıkların birleştiği an) eşittir.", "With constant acceleration the average velocity over both intervals equals the instantaneous velocity at their midpoint in time (where they meet).", "Bei konstanter Beschleunigung ist die Durchschnittsgeschwindigkeit über beide Intervalle gleich der Momentangeschwindigkeit in der zeitlichen Mitte (dort, wo sie aneinandergrenzen)."),
            w("v = (x₁ + x₂)/(2t) = ({x1} + {x2}) / {=2*t:0} = {=v0+a*t:1} m/s.", "v = (x₁ + x₂)/(2t) = ({x1} + {x2}) / {=2*t:0} = {=v0+a*t:1} m/s.", "v = (x₁ + x₂)/(2t) = ({x1} + {x2}) / {=2*t:0} = {=v0+a*t:1} m/s."),
          ]),
        },
        { // k3 tren yavaşlıyor
          vars: { v0: { values: [25, 30] }, a: { values: [1, 2, 3] }, t: { values: [2, 4] }, x1: "v0 * t - a * t^2 / 2", x2: "v0 * t - 1.5 * a * t^2" },
          answer: "a", distractors: ["(x1 - x2) / t", "x1 / t^2", "(x1 - x2) / (2 * t^2)", "2 * (x1 - x2) / t^2", "(x1 + x2) / (2 * t)"],
          figure: fig("train", (f) => FC(f, "tren", "train", "Zug")),
          text: X((w) => w("Düz rayda ilerleyen bir tren frenleyerek sabit ivmeyle yavaşlıyor ve durmadan önce art arda gelen iki {t} s'lik aralıkta sırasıyla {x1} m ve {x2} m yol alıyor. Trenin ivmesinin büyüklüğü kaç m/s²'dir?",
            "A train on a straight track brakes with constant deceleration and, before stopping, covers {x1} m and then {x2} m in two successive {t} s intervals. What is the magnitude of the train's acceleration, in m/s²?",
            "Ein Zug auf gerader Strecke bremst mit konstanter Verzögerung und legt, bevor er hält, in zwei aufeinanderfolgenden Intervallen von je {t} s zuerst {x1} m und dann {x2} m zurück. Wie groß ist der Betrag der Beschleunigung des Zuges, in m/s²?")),
          steps: X((w) => [
            w("Yavaşlayan harekette de ardışık eşit sürelerdeki yol farkı büyüklüğü a t²'dir (ikinci aralıkta yol daha kısa).", "In decelerating motion the difference of successive distances in equal intervals also has magnitude a t² (the second distance is shorter).", "Auch bei Verzögerung beträgt der Wegunterschied aufeinanderfolgender gleich langer Intervalle a t² (der zweite Weg ist kürzer)."),
            w("a = ({x1} − {x2}) / {t}² = {=x1-x2:0} / {=t^2:0} = {a} m/s².", "a = ({x1} − {x2}) / {t}² = {=x1-x2:0} / {=t^2:0} = {a} m/s².", "a = ({x1} − {x2}) / {t}² = {=x1-x2:0} / {=t^2:0} = {a} m/s²."),
          ]),
        },
        { // k4 asansör, ilk hız isteniyor
          vars: { v0: { values: [1, 2, 3] }, a: { values: [1, 2] }, t: { values: [2, 4] }, x1: "v0 * t + a * t^2 / 2", x2: "v0 * t + 1.5 * a * t^2" },
          unit: U("m/s"), answer: "v0",
          distractors: ["x1 / t", "(x2 - x1) / t", "(x1 + x2) / (2 * t)", "(x2 - x1) / t - x1 / t", "x1 / (2 * t)"],
          figure: fig("lift", (f) => FC(f, "asansör", "lift", "Aufzug")),
          text: X((w) => w("Bir yapıdaki asansör kabini yukarı doğru sabit ivmeyle hızlanıyor. Kabin, zamanın başlamasından sonra art arda gelen iki {t} s'lik aralığın ilkinde {x1} m, ikincisinde {x2} m yükseliyor. Kabinin ölçümün başladığı andaki hızı kaç m/s'dir?",
            "A lift cabin in a building accelerates upward uniformly. Counting from the start of the measurement, it rises {x1} m in the first and {x2} m in the second of two successive {t} s intervals. What was the speed of the cabin at the start of the measurement, in m/s?",
            "Eine Aufzugkabine in einem Gebäude beschleunigt gleichmäßig nach oben. Ab Messbeginn steigt sie in zwei aufeinanderfolgenden Intervallen von je {t} s im ersten {x1} m und im zweiten {x2} m. Wie groß war die Geschwindigkeit der Kabine zu Beginn der Messung, in m/s?")),
          steps: X((w) => [
            w("İvme: a = (x₂ − x₁)/t² = {=(x2-x1)/t^2:1} m/s². Aralıkların birleştiği andaki hız: u = (x₁ + x₂)/(2t) = {=(x1+x2)/(2*t):1} m/s.",
              "Acceleration: a = (x₂ − x₁)/t² = {=(x2-x1)/t^2:1} m/s². Speed where the intervals meet: u = (x₁ + x₂)/(2t) = {=(x1+x2)/(2*t):1} m/s.",
              "Beschleunigung: a = (x₂ − x₁)/t² = {=(x2-x1)/t^2:1} m/s². Geschwindigkeit, wo die Intervalle aneinandergrenzen: u = (x₁ + x₂)/(2t) = {=(x1+x2)/(2*t):1} m/s."),
            w("Başlangıç hızı: v₀ = u − a t = {=(x1+x2)/(2*t):1} − {=(x2-x1)/t^2:1} · {t} = {v0} m/s.",
              "Initial speed: v₀ = u − a t = {=(x1+x2)/(2*t):1} − {=(x2-x1)/t^2:1} · {t} = {v0} m/s.",
              "Anfangsgeschwindigkeit: v₀ = u − a t = {=(x1+x2)/(2*t):1} − {=(x2-x1)/t^2:1} · {t} = {v0} m/s."),
          ]),
        },
        { // k5 bisikletçi inişte üçüncü aralık
          vars: { v0: { values: [4, 6, 8] }, a: { values: [1, 2] }, t: { values: [2, 4] }, x1: "v0 * t + a * t^2 / 2", x2: "v0 * t + 1.5 * a * t^2" },
          unit: U("m"), answer: "2 * x2 - x1",
          distractors: ["x2 + x1", "x2 + (x2 - x1) / 2", "x2 + x1 / 2", "3 * x2 - 2 * x1", "x2 * x2 / x1"],
          figure: fig("bike", (f) => FC(f, "bisiklet", "bicycle", "Fahrrad")),
          text: X((w) => w("Eğimli bir yolda aşağı inen bir bisikletçi sabit ivmeyle hızlanıyor; art arda gelen iki {t} s'lik aralığın ilkinde {x1} m, ikincisinde {x2} m yol alıyor. Aynı ivmeyle devam ederse hemen ardından gelen üçüncü {t} s'lik aralıkta kaç m yol alır?",
            "A cyclist rolling down a slope accelerates uniformly; in two successive {t} s intervals the cyclist covers {x1} m and then {x2} m. If the acceleration stays the same, how far does the cyclist go in the very next {t} s interval, in m?",
            "Ein Radfahrer rollt einen Hang hinab und beschleunigt gleichmäßig; in zwei aufeinanderfolgenden Intervallen von je {t} s legt er {x1} m und dann {x2} m zurück. Wie weit kommt er bei gleicher Beschleunigung im unmittelbar folgenden {t}-s-Intervall, in m?")),
          steps: X((w) => [
            w("Ardışık yol farkı sabittir: x₃ − x₂ = x₂ − x₁ = a t² = {=x2-x1:0} m.", "The difference of successive distances is constant: x₃ − x₂ = x₂ − x₁ = a t² = {=x2-x1:0} m.", "Der Unterschied aufeinanderfolgender Wege ist konstant: x₃ − x₂ = x₂ − x₁ = a t² = {=x2-x1:0} m."),
            w("x₃ = x₂ + (x₂ − x₁) = {x2} + {=x2-x1:0} = {=2*x2-x1:0} m.", "x₃ = x₂ + (x₂ − x₁) = {x2} + {=x2-x1:0} = {=2*x2-x1:0} m.", "x₃ = x₂ + (x₂ − x₁) = {x2} + {=x2-x1:0} = {=2*x2-x1:0} m."),
          ]),
        },
      ],
    });
  }

  // ======================= 3) düşey doğrultuda karşılaşma =======================
  {
    const KV = { v0: { values: [20, 25, 30] }, t: { values: [1, 2, 3] }, d: "v0 * t" };
    const W1 = "v0 > 5 * t + 1 and d <= 80";
    const KV2 = { vA: { values: [5, 10] }, vB: { values: [15, 20, 25] }, t: { values: [1, 2, 3] }, d: "(vA + vB) * t" };
    const W2 = "vB > 5 * t + 1 and d <= 80";
    QB.add({
      id: "fiz11-hareket-dusey-karsilasma-orta", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "aile35-dusey-karsilasma", unit: U("s"),
      scenarios: [
        { // k1 bırakılan + yukarı atılan: buluşma süresi
          vars: KV, where: W1, answer: "d / v0", decimals: 1,
          distractors: ["d / (2 * v0)", "sqrt(d / 5)", "d / v0 + 1", "d / (v0 + 10)", "2 * d / v0"],
          figure: (v, f) => karsiFig(f, { d: v.d, aEt: "v = 0", bEt: "v₀ = " + f.$("v0") + " m/s", dEt: "d = " + f.$("d") + " m" }),
          text: X((w) => w("Yerden {d} m yükseklikteki bir iskele korkuluğundan bir cisim serbest bırakılırken, aynı anda doğrudan altındaki yerden başka bir cisim düşey yukarı {v0} m/s hızla fırlatılıyor. Cisimler aynı doğru üzerinde hareket ediyor, hava direnci önemsizdir (g = 10 m/s²). Cisimler fırlatılmalarından kaç saniye sonra yan yana gelir?",
            "A body is released from rest from a scaffold rail {d} m above the ground; at the same moment another body is launched vertically upward at {v0} m/s from the ground directly below it. They move along the same vertical line; neglect air resistance (g = 10 m/s²). How many seconds after the start are the bodies side by side?",
            "Von einem Gerüstgeländer in {d} m Höhe wird ein Körper aus der Ruhe losgelassen; im selben Moment wird direkt darunter vom Boden ein zweiter Körper mit {v0} m/s senkrecht nach oben geschossen. Beide bewegen sich auf derselben senkrechten Linie, Luftwiderstand ist vernachlässigbar (g = 10 m/s²). Nach wie vielen Sekunden befinden sich die Körper auf gleicher Höhe?")),
          steps: X((w) => [
            w("Birincisi ½ g t² kadar iner, ikincisi v₀ t − ½ g t² kadar çıkar; yol toplamı d olur: ½ g t² + v₀ t − ½ g t² = v₀ t = d.",
              "The first falls ½ g t², the second rises v₀ t − ½ g t²; their distances add up to d: ½ g t² + v₀ t − ½ g t² = v₀ t = d.",
              "Der erste fällt ½ g t², der zweite steigt v₀ t − ½ g t²; die Wege ergeben zusammen d: ½ g t² + v₀ t − ½ g t² = v₀ t = d."),
            w("t = d / v₀ = {d} / {v0} = {=d/v0:1} s.", "t = d / v₀ = {d} / {v0} = {=d/v0:1} s.", "t = d / v₀ = {d} / {v0} = {=d/v0:1} s."),
          ]),
        },
        { // k2 B, A bırakıldıktan T0 s sonra atılıyor: B'nin uçuş süresi
          vars: { T0: { values: [1, 2] }, v0: { values: [20, 30] }, tau: { values: [0.5, 1, 1.5, 2] }, d: "tau * (v0 + 10 * T0) + 5 * T0^2" }, where: "d <= 90", unit: U("s"), decimals: 1, answer: "tau",
          distractors: ["d / v0", "d / (v0 + 10 * T0)", "d / v0 - T0", "(d - 5 * T0^2) / v0", "tau + T0"],
          figure: (v, f) => karsiFig(f, { d: v.d, aEt: FC(f, "t = 0'da bırakılıyor", "released at t = 0", "bei t = 0 losgelassen"), bEt: "v₀ = " + f.n(v.v0) + " m/s", dEt: "d = " + f.n(v.d) + " m", mEt: FC(f, "B, ", "B, ", "B, ") + "T₀ = " + f.n(v.T0) + FC(f, " s sonra atılıyor", " s later", " s später") }),
          text: X((w) => w("Yerden {d} m yükseklikteki bir çatıdan A cismi serbest bırakılıyor. A'nın bırakılmasından {T0} s sonra, doğrudan altındaki yerden B cismi düşey yukarı {v0} m/s hızla fırlatılıyor. Hava direnci önemsizdir (g = 10 m/s²). Cisimler, B fırlatıldıktan kaç saniye sonra yan yana gelir?",
            "Body A is released from rest from a roof {d} m above the ground. {T0} s after A is released, body B is launched vertically upward at {v0} m/s from the ground directly below. Neglect air resistance (g = 10 m/s²). How many seconds after B is launched are the bodies side by side?",
            "Von einem Dach in {d} m Höhe wird Körper A aus der Ruhe losgelassen. {T0} s nach dem Loslassen von A wird direkt darunter vom Boden Körper B mit {v0} m/s senkrecht nach oben geschossen. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). Wie viele Sekunden nach dem Abschuss von B befinden sich die Körper auf gleicher Höhe?")),
          steps: X((w) => [
            w("B fırlatıldığında A, {=5*T0^2:0} m düşmüş ve {=10*T0:0} m/s hıza ulaşmıştır; kalan açıklık {=d-5*T0^2:0} m'dir. Bundan sonra ikisi de g ile hızlandığından yaklaşma hızı sabittir: {=v0:0} + {=10*T0:0} = {=v0+10*T0:0} m/s.", "When B is launched A has fallen {=5*T0^2:0} m and has a speed of {=10*T0:0} m/s; the remaining gap is {=d-5*T0^2:0} m. After that both accelerate with g, so the closing speed is constant: {=v0:0} + {=10*T0:0} = {=v0+10*T0:0} m/s.", "Beim Abschuss von B ist A {=5*T0^2:0} m gefallen und hat {=10*T0:0} m/s; der Rest-Abstand beträgt {=d-5*T0^2:0} m. Danach beschleunigen beide mit g, die Annäherungsgeschwindigkeit ist also konstant: {=v0:0} + {=10*T0:0} = {=v0+10*T0:0} m/s."),
            w("τ = {=d-5*T0^2:0} / {=v0+10*T0:0} = {tau} s.", "τ = {=d-5*T0^2:0} / {=v0+10*T0:0} = {tau} s.", "τ = {=d-5*T0^2:0} / {=v0+10*T0:0} = {tau} s.")]),
        },
        { // k3 iki cisim birbirine doğru atılıyor
          vars: KV2, where: W2, answer: "d / (vA + vB)", decimals: 1,
          distractors: ["d / vB", "d / (vB - vA)", "d / (2 * vA + vB)", "2 * d / (vA + vB)", "d / (vA + 2 * vB)"],
          figure: (v, f) => karsiFig(f, { d: v.d, aOk: true, aEt: "v_A = " + f.$("vA") + " m/s", bEt: "v_B = " + f.$("vB") + " m/s", dEt: "d = " + f.$("d") + " m" }),
          text: X((w) => w("Bir binanın terasından, yerden {d} m yükseklikten A cismi düşey aşağı {vA} m/s hızla atılıyor; aynı anda doğrudan altındaki yerden B cismi düşey yukarı {vB} m/s hızla fırlatılıyor. Hava direnci önemsizdir (g = 10 m/s²). Cisimler atıldıktan kaç saniye sonra yan yana gelir?",
            "From a roof terrace {d} m above the ground, body A is thrown vertically downward at {vA} m/s; at the same moment body B is launched vertically upward at {vB} m/s from the ground directly below. Neglect air resistance (g = 10 m/s²). How many seconds after the throw are the bodies side by side?",
            "Von einer Dachterrasse in {d} m Höhe wird Körper A mit {vA} m/s senkrecht nach unten geworfen; im selben Moment wird direkt darunter vom Boden Körper B mit {vB} m/s senkrecht nach oben geschossen. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). Nach wie vielen Sekunden befinden sich die Körper auf gleicher Höhe?")),
          steps: X((w) => [
            w("Her iki cisim de aynı g ivmesiyle hareket eder; aralarındaki bağıl ivme sıfırdır. Birbirine yaklaşma hızı sabit: v<sub>A</sub> + v<sub>B</sub> = {=vA+vB:0} m/s.",
              "Both bodies have the same acceleration g, so their relative acceleration is zero. They approach each other at a constant speed: v<sub>A</sub> + v<sub>B</sub> = {=vA+vB:0} m/s.",
              "Beide Körper haben dieselbe Beschleunigung g, die Relativbeschleunigung ist also null. Sie nähern sich mit konstanter Geschwindigkeit: v<sub>A</sub> + v<sub>B</sub> = {=vA+vB:0} m/s."),
            w("t = d / (v<sub>A</sub> + v<sub>B</sub>) = {d} / {=vA+vB:0} = {=d/(vA+vB):1} s.", "t = d / (v<sub>A</sub> + v<sub>B</sub>) = {d} / {=vA+vB:0} = {=d/(vA+vB):1} s.", "t = d / (v<sub>A</sub> + v<sub>B</sub>) = {d} / {=vA+vB:0} = {=d/(vA+vB):1} s."),
          ]),
        },
        { // k4 A yukarı atılıyor, B yerden daha hızlı yukarı atılıyor: v_B isteniyor
          vars: { vA: { values: [5, 10] }, vB: { values: [20, 25, 30] }, t: { values: [1, 2, 3] }, d: "(vB - vA) * t" }, where: "vB > vA + 5 * t and d <= 80", unit: U("m/s"), answer: "vB",
          distractors: ["d / t", "d / t - vA", "d / t + 2 * vA", "(d + vA * t) / (2 * t)", "d / (2 * t) + vA"],
          figure: (v, f) => karsiFig(f, { d: v.d, aUp: true, aEt: "v_A = " + f.n(v.vA) + " m/s", bEt: "v_B = ?", dEt: "d = " + f.n(v.d) + " m", tEt: "t = " + f.n(v.t) + " s" }),
          text: X((w) => w("Yerden {d} m yükseklikteki bir platformdan A cismi düşey yukarı {vA} m/s hızla atılıyor; aynı anda doğrudan altındaki yerden B cismi de düşey yukarı atılıyor. B, A'ya {t} s sonra yetişip yan yana geliyor. Hava direnci önemsizdir (g = 10 m/s²). B cismi kaç m/s hızla atılmıştır?",
            "From a platform {d} m above the ground body A is thrown vertically upward at {vA} m/s; at the same moment body B is also thrown vertically upward from the ground directly below. B catches up with A and they are side by side after {t} s. Neglect air resistance (g = 10 m/s²). At what speed was B thrown, in m/s?",
            "Von einer Plattform in {d} m Höhe wird Körper A mit {vA} m/s senkrecht nach oben geworfen; im selben Moment wird direkt darunter vom Boden Körper B ebenfalls senkrecht nach oben geworfen. B holt A ein, nach {t} s sind sie auf gleicher Höhe. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). Mit welcher Geschwindigkeit wurde B geworfen, in m/s?")),
          steps: X((w) => [
            w("Her ikisi de g ile yavaşladığından aralarındaki fark sabit hızla kapanır: v<sub>B</sub> − v<sub>A</sub> = d / t = {d} / {t} = {=d/t:0} m/s.", "Both decelerate with g, so the gap closes at a constant rate: v<sub>B</sub> − v<sub>A</sub> = d / t = {d} / {t} = {=d/t:0} m/s.", "Beide werden mit g gebremst, der Abstand schließt sich also mit konstanter Rate: v<sub>B</sub> − v<sub>A</sub> = d / t = {d} / {t} = {=d/t:0} m/s."),
            w("v<sub>B</sub> = {=d/t:0} + {vA} = {vB} m/s.", "v<sub>B</sub> = {=d/t:0} + {vA} = {vB} m/s.", "v<sub>B</sub> = {=d/t:0} + {vA} = {vB} m/s.")]),
        },
        { // k5 yükselen asansörden bırakılan cisim: buluşma yüksekliği
          vars: { u: { values: [2, 4, 5] }, v0: { values: [20, 25, 30] }, t: { values: [1, 2, 3] }, d: "(v0 - u) * t" }, where: "d <= 80", unit: U("m"), decimals: 0, answer: "v0 * t - 5 * t^2",
          distractors: ["v0 * t", "d - 5 * t^2", "d / 2", "v0 * t - 5 * t", "d + u * t - 10 * t^2"],
          figure: (v, f) => karsiFig(f, { d: v.d, lift: true, aEt: FC(f, "asansör", "lift", "Aufzug"), uEt: "u = " + f.n(v.u) + " m/s", bEt: "v₀ = " + f.n(v.v0) + " m/s", dEt: "d = " + f.n(v.d) + " m", mEt: FC(f, "buluşma: h = ?", "meeting: h = ?", "Treffpunkt: h = ?") }),
          text: X((w) => w("Yerden {d} m yükseklikte, {u} m/s sabit hızla yukarı çıkan bir asansörün içinde duran bir kişi elindeki bir bilyeyi bırakıyor. Aynı anda doğrudan altındaki yerden bir top düşey yukarı {v0} m/s hızla fırlatılıyor. Hava direnci önemsizdir (g = 10 m/s²). Bilye ile top yan yana geldiğinde yerden kaç m yüksekliktedir?",
            "A person standing in a lift that rises at a constant {u} m/s lets go of a marble when the lift is {d} m above the ground. At the same moment a ball is launched vertically upward at {v0} m/s from the ground directly below. Neglect air resistance (g = 10 m/s²). At what height above the ground are the marble and the ball side by side, in m?",
            "Eine Person in einem mit konstant {u} m/s aufwärts fahrenden Aufzug lässt in {d} m Höhe über dem Boden eine Murmel los. Im selben Moment wird direkt darunter vom Boden ein Ball mit {v0} m/s senkrecht nach oben geschossen. Luftwiderstand ist vernachlässigbar (g = 10 m/s²). In welcher Höhe über dem Boden befinden sich Murmel und Ball auf gleicher Höhe, in m?")),
          steps: X((w) => [
            w("Bırakılan bilye, asansörün {u} m/s'lik yukarı hızıyla başlar. İkisi de g ile hızlandığından bağıl hız sabittir: {=v0:0} − {u} = {=v0-u:0} m/s ve buluşma süresi t = {d} / {=v0-u:0} = {t} s.", "The released marble starts with the lift's upward speed of {u} m/s. Both accelerate with g, so the relative speed is constant: {=v0:0} − {u} = {=v0-u:0} m/s and the meeting time is t = {d} / {=v0-u:0} = {t} s.", "Die losgelassene Murmel startet mit der Aufwärtsgeschwindigkeit {u} m/s des Aufzugs. Beide beschleunigen mit g, die Relativgeschwindigkeit ist konstant: {=v0:0} − {u} = {=v0-u:0} m/s, die Zeit bis zum Treffen t = {d} / {=v0-u:0} = {t} s."),
            w("Topun yüksekliği: h = v₀ t − ½ g t² = {=v0*t:0} − {=5*t^2:0} = {=v0*t-5*t^2:0} m.", "Height of the ball: h = v₀ t − ½ g t² = {=v0*t:0} − {=5*t^2:0} = {=v0*t-5*t^2:0} m.", "Höhe des Balls: h = v₀ t − ½ g t² = {=v0*t:0} − {=5*t^2:0} = {=v0*t-5*t^2:0} m.")]),
        },
      ],
    });
  }

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
