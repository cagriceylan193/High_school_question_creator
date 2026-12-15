// FİZİK · enerji (9 zor ×3, 11 orta ×3) — K14 aile-32 (#49).
//   9 zor : kazık çakma (iş-enerji, ortalama direnç), su pompası (güç + verim + süre), zıplayan top (oransal enerji kaybı, iki çarpışma)
//   11 orta: looping (başlangıç yüksekliği), yokuşta sabit hız (güç), akışkan türbini (kinetik enerji akışı, hız)
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile32.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;

  // ================= 1) enerji-kazik-cakma (9 zor) =================
  // Sol panel: cisim ground'dan h kadar yukarıda (ölçekli, 90 px); sağ panel: ayrıntı, cisim yüzeyin d kadar altına girmiş.
  const dusFig = (kind, ask) => (v, f) => {
    const s = f.svg(340, 196), yg = 150, hp = 74, dp = 34, cl = 84, cr = 256;
    const med = { kazik: "liq2", atlet: "liq2", bilye: "liq3", paket: "liq", dublor: "liq" }[kind];
    s.add(f.rect(18, yg, 150, 36, med), f.line(18, yg, 168, yg), f.rect(188, yg, 144, 36, med), f.line(188, yg, 332, yg));
    const nes = (cx, yb, sunk) => {
      if (kind === "kazik") return f.nesne("weight", cx - 22, yb - 38, 44, 38, "") + (sunk ? f.rect(cx - 5, yb, 10, 40, "obj", 1) : "");
      if (kind === "atlet") return f.kisi(cx, yb, 46, 1);
      if (kind === "bilye") return f.nesne("ball", cx - 11, yb - 22, 22, 22, "");
      if (kind === "paket") return f.nesne("parcel", cx - 18, yb - 26, 36, 26, "");
      return f.kisi(cx, yb, 46, -1);
    };
    s.add(nes(cl, yg - hp, false));
    if (kind === "kazik") s.add(f.rect(cl - 5, yg - 26, 10, 26 + 22, "obj", 1));
    s.add(f.dashed(cl + 24, yg - hp, cl + 52, yg - hp), f.dimV(cl + 52, yg - hp, yg, ask === "h" ? "h = ?" : "h = " + f.n(v.h) + " m", false, true));
    // sağ panel: cisim d kadar girmiş
    if (kind === "kazik") s.add(f.rect(cr - 5, yg - 26 + dp, 10, 26 + 8, "obj", 1), f.nesne("weight", cr - 22, yg - 26 + dp - 38, 44, 38, ""));
    else s.add(nes(cr, yg + dp, true));
    s.add(f.dashed(cr - 60, yg - 26 + (kind === "kazik" ? 0 : dp), cr + 60, yg - 26 + (kind === "kazik" ? 0 : dp)));
    s.add(f.dimV(cr + 34, yg + (kind === "kazik" ? -26 : 0), yg + (kind === "kazik" ? -26 + dp : dp), "", false, true), f.text(cr + 42, yg - 28, ask === "d" ? "d = ?" : "d = " + f.n(v.d) + " m", { a: "start", cls: "mut", halo: true }));
    s.add(f.text(cr, 14, FC(f, "ayrıntı", "detail", "Detail"), { cls: "mut" }), f.text(cl, 14, "m = " + f.n(v.m) + " kg", { halo: true }));
    if (ask) s.add(f.text(cr, 44, FC(f, "ort. direnç F = ", "mean resistance F = ", "mittl. Widerstand F = ") + f.n(v.F) + " N", { halo: true }));
    return s;
  };
  const KF = "m * 10 * (h + d) / d";
  const KH = "F * d / (m * 10) - d", KD = "m * 10 * h / (F - m * 10)";
  const stK = (w1, w2) => X((w) => [w1(w), w2(w)]);
  const kzH = (o) => ({ vars: Object.assign({}, o.vars, { F: KF }), where: [ex(KF, 0), ex(KH, 1), KF + " >= " + o.mn, KF + " <= " + o.mx], unit: "m", decimals: 1, answer: KH, distractors: ["F * d / (m * 10) + d", "m * 10 * d / F - d", "F * d / (m * 20) - d", "F * d / (m * 10)"], figure: dusFig(o.kind, "h"), text: o.text,
    steps: X((w) => [
      w("1. adım (iş): Ortalama direnç F yalnızca d yolu boyunca etkir; yaptığı iş W = F·d = {F}·{d} = {=F*d:1} J. Cisim başlangıçta ve sonunda durgun olduğundan bu iş, kaybolan potansiyel enerjiye eşittir.", "Step 1 (work): the average resistance F acts only along the distance d; the work it does is W = F·d = {F}·{d} = {=F*d:1} J. The body is at rest at the start and at the end, so this work equals the potential energy lost.", "Schritt 1 (Arbeit): Die mittlere Widerstandskraft F wirkt nur auf dem Weg d; ihre Arbeit ist W = F·d = {F}·{d} = {=F*d:1} J. Der Körper ruht am Anfang und am Ende, diese Arbeit ist also gleich der verlorenen potenziellen Energie."),
      w("2. adım (enerji): m·g·(h + d) = F·d → h = F·d/(m·g) − d = {=F*d:1}/({m}·10) − {d} = {=F*d/(m*10)-d:2} m.", "Step 2 (energy): m·g·(h + d) = F·d → h = F·d/(m·g) − d = {=F*d:1}/({m}·10) − {d} = {=F*d/(m*10)-d:2} m.", "Schritt 2 (Energie): m·g·(h + d) = F·d → h = F·d/(m·g) − d = {=F*d:1}/({m}·10) − {d} = {=F*d/(m*10)-d:2} m.")]) });
  const kzD = (o) => ({ vars: Object.assign({}, o.vars, { F: KF }), where: [ex(KF, 0), ex(KD, 1), KF + " >= " + o.mn, KF + " <= " + o.mx], unit: "m", decimals: 1, answer: KD, distractors: ["m * 10 * h / F", "m * 10 * h / (F + m * 10)", "h * F / (m * 10)", "m * 10 * h / (F - 10)"], figure: dusFig(o.kind, "d"), text: o.text,
    steps: X((w) => [
      w("1. adım (enerji denklemi): Düşme boyunca kaybolan potansiyel enerji m·g·(h + d), direncin işi F·d'ye eşittir: m·g·h + m·g·d = F·d → m·g·h = (F − m·g)·d. Burada m·g·h = {=m*10*h:1} J ve F − m·g = {=F-m*10:1} N.", "Step 1 (energy equation): the potential energy lost over the whole drop, m·g·(h + d), equals the work of the resistance, F·d: m·g·h + m·g·d = F·d → m·g·h = (F − m·g)·d. Here m·g·h = {=m*10*h:1} J and F − m·g = {=F-m*10:1} N.", "Schritt 1 (Energiegleichung): Die über den ganzen Fall verlorene potenzielle Energie m·g·(h + d) ist gleich der Arbeit des Widerstands F·d: m·g·h + m·g·d = F·d → m·g·h = (F − m·g)·d. Hier ist m·g·h = {=m*10*h:1} J und F − m·g = {=F-m*10:1} N."),
      w("2. adım (çözüm): d = m·g·h / (F − m·g) = {=m*10*h:1} / {=F-m*10:1} = {=m*10*h/(F-m*10):2} m.", "Step 2 (solve): d = m·g·h / (F − m·g) = {=m*10*h:1} / {=F-m*10:1} = {=m*10*h/(F-m*10):2} m.", "Schritt 2 (Lösung): d = m·g·h / (F − m·g) = {=m*10*h:1} / {=F-m*10:1} = {=m*10*h/(F-m*10):2} m.")]) });
  const kz = (o) => ({ vars: o.vars, where: [ex(KF, 0), KF + " >= " + o.mn, KF + " <= " + o.mx], unit: "N", decimals: 0, figure: dusFig(o.kind), text: o.text });
  QB.add({
    id: "fiz10-enerji-kazik-cakma-zor", subject: "fizik", topic: "enerji", grade: 9, level: 3,
    aile: "enerji-kazik-cakma", outcome: "FİZ.10.2.4",
    answer: KF, unit: "N", decimals: 0,
    distractors: ["m * 10 * h / d", "m * 10 * (h - d) / d", "m * 10 * (h + d) / h", "m * 10 * (h + d)"],
    steps: X((w) => [
      w("1. adım (harcanan enerji): Cisim h kadar düşer, ardından zemine d kadar girer; toplam düşme mesafesi h + d olduğundan kaybolan potansiyel enerji E = m·g·(h + d) = {m}·10·{=h+d:3} = {=m*10*(h+d):1} J. Cisim sonunda durur, bu enerjinin tamamı zeminin direncine karşı yapılan işe gider.", "Step 1 (energy used): the body falls through h and then sinks a further d into the ground, so the total drop is h + d and the potential energy lost is E = m·g·(h + d) = {m}·10·{=h+d:3} = {=m*10*(h+d):1} J. The body ends at rest, so all of this energy goes into work against the resistance of the ground.", "Schritt 1 (aufgewendete Energie): Der Körper fällt um h und sinkt danach noch d in den Boden ein; die gesamte Fallstrecke ist h + d, die verlorene potenzielle Energie also E = m·g·(h + d) = {m}·10·{=h+d:3} = {=m*10*(h+d):1} J. Der Körper kommt zur Ruhe, diese Energie geht also vollständig in die Arbeit gegen den Widerstand des Bodens."),
      w("2. adım (iş = kuvvet × yol): Ortalama direnç kuvveti F yalnızca d yolu boyunca etkir: F·d = E → F = E / d = {=m*10*(h+d):1} / {d} = {=m*10*(h+d)/d:1} N.", "Step 2 (work = force × distance): the average resistive force F acts only over the distance d: F·d = E → F = E / d = {=m*10*(h+d):1} / {d} = {=m*10*(h+d)/d:1} N.", "Schritt 2 (Arbeit = Kraft × Weg): Die mittlere Widerstandskraft F wirkt nur auf dem Weg d: F·d = E → F = E / d = {=m*10*(h+d):1} / {d} = {=m*10*(h+d)/d:1} N."),
    ]),
    scenarios: [
      kz({ kind: "kazik", mn: 50000, mx: 400000, vars: { m: { values: [400, 500, 600, 800] }, h: { values: [1, 1.5, 2] }, d: { values: [0.05, 0.08, 0.1, 0.12] } },
        text: X((w) => w("Bir kazık çakma makinesinin {m} kg kütleli ağırlığı, kazığın üstünden {h} m yükseklikten serbest bırakılıyor. Kazık, çarpmanın ardından zemine {d} m girerek duruyor. Zeminin kazığa uyguladığı ortalama direnç kuvveti kaç N'dur? (g = 10 m/s²; kazığın ve ağırlığın aynı yolu aldığı kabul edilir)",
          "The {m} kg weight of a pile driver is released from {h} m above the top of a pile. After the impact the pile sinks {d} m into the ground and stops. What is the average resistive force of the ground on the pile, in N? (g = 10 m/s²; the pile and the weight are taken to move the same distance)",
          "Das {m} kg schwere Rammgewicht einer Ramme wird aus {h} m Höhe über dem Pfahlkopf losgelassen. Nach dem Aufprall sinkt der Pfahl {d} m in den Boden ein und bleibt stehen. Wie groß ist die mittlere Widerstandskraft des Bodens auf den Pfahl, in N? (g = 10 m/s²; Pfahl und Gewicht legen denselben Weg zurück)")) }),
      kz({ kind: "atlet", mn: 2000, mx: 12000, vars: { m: { values: [55, 60, 70, 75] }, h: { values: [1.5, 2, 2.5] }, d: { values: [0.2, 0.25, 0.3, 0.4] } },
        text: X((w) => w("Bir uzun atlama sporcusunun ({m} kg) kütle merkezi, kum çukuruna inişten önce zeminden {h} m yüksekte bulunuyor. Sporcu kuma {d} m batarak duruyor. Kumun sporcuya uyguladığı ortalama direnç kuvveti kaç N'dur? (g = 10 m/s²; hava direnci önemsizdir)",
          "The centre of mass of a long jumper ({m} kg) is {h} m above the surface just before landing in the sand pit. The jumper sinks {d} m into the sand and stops. What is the average resistive force of the sand on the jumper, in N? (g = 10 m/s²; air resistance is negligible)",
          "Der Schwerpunkt eines Weitspringers ({m} kg) befindet sich vor der Landung {h} m über der Sandoberfläche. Der Springer sinkt {d} m in den Sand ein und kommt zum Stillstand. Wie groß ist die mittlere Widerstandskraft des Sandes auf den Springer, in N? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar)")) }),
      kz({ kind: "bilye", mn: 50, mx: 2000, vars: { m: { values: [0.1, 0.2, 0.25, 0.5] }, h: { values: [1, 1.5, 2] }, d: { values: [0.01, 0.02, 0.025] } },
        text: X((w) => w("Bir deneyde {m} kg kütleli çelik bir bilye, düz bir kil yüzeyinin {h} m üstünden bırakılıyor ve kile {d} m girerek duruyor. Kilin bilyeye uyguladığı ortalama direnç kuvveti kaç N'dur? (g = 10 m/s²; hava direnci önemsizdir)",
          "In an experiment, a steel ball of mass {m} kg is dropped from {h} m above a flat clay surface and sinks {d} m into the clay before stopping. What is the average resistive force of the clay on the ball, in N? (g = 10 m/s²; air resistance is negligible)",
          "In einem Versuch wird eine Stahlkugel der Masse {m} kg aus {h} m Höhe über einer ebenen Tonfläche losgelassen und sinkt {d} m in den Ton ein, bevor sie stehen bleibt. Wie groß ist die mittlere Widerstandskraft des Tons auf die Kugel, in N? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar)")) }),
      kzH({ kind: "paket", mn: 200, mx: 3000, vars: { m: { values: [1.5, 2, 3, 5] }, h: { values: [0.8, 1, 1.2, 1.5] }, d: { values: [0.02, 0.025, 0.03, 0.05] } },
        text: X((w) => w("Bir ambalaj düşürme testinde {m} kg'lık paket bir köpük altlığın üstünden bırakılıyor, köpüğü {d} m ezerek duruyor. Köpüğün pakete uyguladığı ortalama direnç kuvveti {F} N olduğuna göre paket, köpüğün kaç m üstünden bırakılmıştır? (g = 10 m/s²; hava direnci önemsizdir)",
          "In a packaging drop test a {m} kg parcel is released above a foam pad and compresses the foam by {d} m before stopping. The average resistive force of the foam on the parcel is {F} N. From what height above the foam was the parcel released? (g = 10 m/s²; air resistance is negligible)",
          "Bei einem Verpackungs-Falltest wird ein Paket von {m} kg über einer Schaumstoffunterlage losgelassen und drückt den Schaumstoff {d} m weit ein, bevor es stehen bleibt. Die mittlere Widerstandskraft des Schaumstoffs auf das Paket beträgt {F} N. Aus welcher Höhe über dem Schaumstoff wurde das Paket losgelassen? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar)")) }),
      kzD({ kind: "dublor", mn: 3000, mx: 20000, vars: { m: { values: [65, 70, 75, 80] }, h: { values: [2, 3, 4, 5] }, d: { values: [0.4, 0.5, 0.6] } },
        text: X((w) => w("Bir film çekiminde {m} kg kütleli dublörün kütle merkezi hava yastığının {h} m üstündeyken düşmeye başlıyor. Yastığın dublöre uyguladığı ortalama direnç kuvveti {F} N olduğuna göre dublör yastığı kaç m bastırarak durur? (g = 10 m/s²; hava direnci önemsizdir)",
          "On a film set, a stuntman of mass {m} kg starts to fall with his centre of mass {h} m above an air cushion. The average resistive force of the cushion on the stuntman is {F} N. How far does he press the cushion down before stopping? (g = 10 m/s²; air resistance is negligible)",
          "Bei einem Filmdreh beginnt ein Stuntman der Masse {m} kg zu fallen, sein Schwerpunkt liegt {h} m über einem Luftkissen. Die mittlere Widerstandskraft des Kissens auf den Stuntman beträgt {F} N. Wie weit drückt er das Kissen ein, bevor er zum Stillstand kommt? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar)")) }),
    ],
  });

  // ================= 2) enerji-su-pompasi (9 zor) =================
  // tank yüksekliği h (kaynağın su seviyesinden), V litre (1 L = 1 kg), P motor gücü (W), η verim.
  const pompaFig = (kind, ask) => (v, f) => {
    const s = f.svg(340, 200), yS = 170, yT = 56;
    const tank = (x, y) => f.rect(x, y, 56, 30, "liq") + f.line(x - 4, y, x + 60, y, "thin");
    const sivi = (x, y, w, h) => f.rect(x, y, w, h, "liq");
    if (kind === "bina") { s.add(f.rect(206, yT + 30, 70, 88, "obj", 1), tank(213, yT), sivi(30, 150, 80, 24), f.ground(14, 126, 174), f.ground(206, 300, 174)); s.add(f.polyline([[126, 168], [190, 168], [190, yT + 14], [213, yT + 14]])); }
    else if (kind === "kuyu") { s.add(f.ground(14, 120, 112), f.ground(200, 320, 112), f.rect(120, 112, 80, 70, "liq3"), sivi(126, 150, 68, 28), tank(206, 82)); s.add(f.polyline([[160, 142], [160, 98], [206, 98]])); }
    else if (kind === "tepe") { s.add(f.poly([[14, 174], [150, 174], [215, 74], [270, 74], [286, 174]], "obj"), sivi(30, 156, 80, 18), tank(235, 44)); s.add(f.polyline([[108, 159], [150, 150], [215, 50], [235, 50]])); }
    else if (kind === "kule") { s.add(f.ground(14, 320, 174), sivi(24, 150, 90, 24), tank(220, yT), f.line(228, yT + 30, 218, 174), f.line(268, yT + 30, 278, 174), f.line(223, 124, 273, 124, "thin")); s.add(f.polyline([[126, 168], [200, 168], [200, yT + 14], [220, yT + 14]])); }
    else { s.add(f.ground(14, 320, 120), f.rect(14, 120, 150, 56, "liq3"), sivi(20, 150, 100, 26), f.rect(210, 58, 56, 62, "obj", 1), tank(213, 28), f.ground(190, 320, 120)); s.add(f.polyline([[110, 152], [110, 130], [190, 130], [190, 42], [213, 42]])); }
    const [yw1, yw2] = kind === "bina" ? [yT, 150] : kind === "kuyu" ? [82, 150] : kind === "tepe" ? [44, 156] : kind === "kule" ? [yT, 150] : [28, 150];
    s.add(f.dashed(250, yw1, 336, yw1), f.dashed(250, yw2, 336, yw2), f.line(332, yw1, 332, yw2, "thin"), f.line(327, yw1, 337, yw1, "thin"), f.line(327, yw2, 337, yw2, "thin"), f.text(326, yw1 + 16, "h = " + f.n(v.h) + " m", { a: "end", cls: "mut", halo: true }));
    if (!ask) s.add(f.text(8, 10, "V = " + f.n(v.V) + " L  ·  P = " + f.n(v.P) + " W  ·  η = " + f.n(v.eta), { a: "start", halo: true }));
    else s.add(f.text(8, 10, "V = " + f.n(v.V) + " L  ·  " + (ask === "P" ? "η = " + f.n(v.eta) + "  ·  P = ?" : "P = " + f.n(v.P) + " W  ·  η = ?"), { a: "start", halo: true }), f.text(8, 28, "t = " + f.n(v.t) + " s", { a: "start", halo: true }));
    const px = kind === "bina" || kind === "kule" ? 118 : kind === "kuyu" ? 160 : kind === "tepe" ? 100 : 110, py = kind === "kuyu" ? 150 : kind === "tepe" ? 160 : kind === "bina" || kind === "kule" ? 168 : 160;
    s.add(f.circle(px, py, 8, "obj"), f.text(px, py, "P", { cls: "b" }));
    return s;
  };
  const PT = "V * 10 * h / (eta * P)";
  const PP = "V * 10 * h / (eta * t)", PE = "100 * V * 10 * h / (P * t)";
  const stPz = (kind) => X((w) => kind === "P" ? [
    w("1. adım (yararlı güç): {V} L su {V} kg'dır; h kadar yükseltmek için gereken enerji E = m·g·h = {V}·10·{h} = {=V*10*h:1} J. t = {t} s'de harcanan yararlı güç P<sub>yararlı</sub> = E / t = {=V*10*h/t:1} W.", "Step 1 (useful power): {V} L of water have a mass of {V} kg; the energy needed to raise it through h is E = m·g·h = {V}·10·{h} = {=V*10*h:1} J. In t = {t} s the useful power is P<sub>useful</sub> = E / t = {=V*10*h/t:1} W.", "Schritt 1 (Nutzleistung): {V} L Wasser haben eine Masse von {V} kg; die Energie zum Heben um h ist E = m·g·h = {V}·10·{h} = {=V*10*h:1} J. In t = {t} s beträgt die Nutzleistung P<sub>Nutz</sub> = E / t = {=V*10*h/t:1} W."),
    w("2. adım (motor gücü): η = P<sub>yararlı</sub> / P → P = P<sub>yararlı</sub> / η = {=V*10*h/t:1} / {eta} = {=V*10*h/(eta*t):1} W.", "Step 2 (motor power): η = P<sub>useful</sub> / P → P = P<sub>useful</sub> / η = {=V*10*h/t:1} / {eta} = {=V*10*h/(eta*t):1} W.", "Schritt 2 (Motorleistung): η = P<sub>Nutz</sub> / P → P = P<sub>Nutz</sub> / η = {=V*10*h/t:1} / {eta} = {=V*10*h/(eta*t):1} W.")] : [
    w("1. adım (yararlı enerji): {V} L su {V} kg'dır; E<sub>yararlı</sub> = m·g·h = {V}·10·{h} = {=V*10*h:1} J. Motorun t = {t} s'de verdiği enerji E<sub>motor</sub> = P·t = {P}·{t} = {=P*t:1} J.", "Step 1 (useful energy): {V} L of water have a mass of {V} kg; E<sub>useful</sub> = m·g·h = {V}·10·{h} = {=V*10*h:1} J. The energy the motor supplies in t = {t} s is E<sub>motor</sub> = P·t = {P}·{t} = {=P*t:1} J.", "Schritt 1 (Nutzenergie): {V} L Wasser haben eine Masse von {V} kg; E<sub>Nutz</sub> = m·g·h = {V}·10·{h} = {=V*10*h:1} J. Die vom Motor in t = {t} s gelieferte Energie ist E<sub>Motor</sub> = P·t = {P}·{t} = {=P*t:1} J."),
    w("2. adım (verim): η = E<sub>yararlı</sub> / E<sub>motor</sub> = {=V*10*h:1} / {=P*t:1} = {=V*10*h/(P*t):3}, yani yüzde {=100*V*10*h/(P*t):1}.", "Step 2 (efficiency): η = E<sub>useful</sub> / E<sub>motor</sub> = {=V*10*h:1} / {=P*t:1} = {=V*10*h/(P*t):3}, i.e. {=100*V*10*h/(P*t):1} per cent.", "Schritt 2 (Wirkungsgrad): η = E<sub>Nutz</sub> / E<sub>Motor</sub> = {=V*10*h:1} / {=P*t:1} = {=V*10*h/(P*t):3}, also {=100*V*10*h/(P*t):1} Prozent.")]);
  const pP = (o) => ({ vars: Object.assign({}, o.vars, { t: PT }), where: [ex(PT, 0), PT + " >= " + o.tmn, PT + " <= " + o.tmx], unit: "W", decimals: 0, answer: PP, distractors: ["V * 10 * h / t", "V * 10 * h * eta / t", "V * h / (eta * t)", "V * 10 * h / (eta * t) / 2"], figure: pompaFig(o.kind, "P"), text: o.text, steps: stPz("P") });
  const pE = (o) => ({ vars: Object.assign({}, o.vars, { t: PT }), where: [ex(PT, 0), ex(PE, 0), PT + " >= " + o.tmn, PT + " <= " + o.tmx], unit: "%", decimals: 0, answer: PE, distractors: ["V * 10 * h / (P * t)", "100 * P * t / (V * 10 * h)", "100 * V * h / (P * t)", "100 - 100 * V * 10 * h / (P * t)"], figure: pompaFig(o.kind, "eta"), text: o.text, steps: stPz("eta") });
  const pz = (o) => ({ vars: o.vars, where: [ex(PT, 0), PT + " >= " + o.mn, PT + " <= " + o.mx], unit: "s", decimals: 0, figure: pompaFig(o.kind), text: o.text });
  QB.add({
    id: "fiz10-enerji-su-pompasi-zor", subject: "fizik", topic: "enerji", grade: 9, level: 3,
    aile: "enerji-su-pompasi", outcome: "FİZ.10.2.2",
    answer: PT, unit: "s", decimals: 0,
    distractors: ["V * 10 * h / P", "V * 10 * h * eta / P", "V * h / (eta * P)", "V * 10 * h / (eta * P) / 60"],
    steps: X((w) => [
      w("1. adım (yararlı enerji): V litre su {V} kg'dır. Suyu h kadar yükseltmek için gerekli enerji E<sub>yararlı</sub> = m·g·h = {V}·10·{h} = {=V*10*h:1} J.", "Step 1 (useful energy): V litres of water have a mass of {V} kg. The energy needed to raise the water through h is E<sub>useful</sub> = m·g·h = {V}·10·{h} = {=V*10*h:1} J.", "Schritt 1 (Nutzenergie): V Liter Wasser haben eine Masse von {V} kg. Die Energie zum Heben des Wassers um h beträgt E<sub>Nutz</sub> = m·g·h = {V}·10·{h} = {=V*10*h:1} J."),
      w("2. adım (verim ve güç): Motorun harcaması gereken enerji E<sub>motor</sub> = E<sub>yararlı</sub> / η = {=V*10*h:1} / {eta} = {=V*10*h/eta:1} J. Güç P = E<sub>motor</sub> / t olduğundan t = {=V*10*h/eta:1} / {P} = {=V*10*h/(eta*P):1} s.", "Step 2 (efficiency and power): the motor has to supply E<sub>motor</sub> = E<sub>useful</sub> / η = {=V*10*h:1} / {eta} = {=V*10*h/eta:1} J. Since P = E<sub>motor</sub> / t, t = {=V*10*h/eta:1} / {P} = {=V*10*h/(eta*P):1} s.", "Schritt 2 (Wirkungsgrad und Leistung): Der Motor muss E<sub>Motor</sub> = E<sub>Nutz</sub> / η = {=V*10*h:1} / {eta} = {=V*10*h/eta:1} J liefern. Wegen P = E<sub>Motor</sub> / t ist t = {=V*10*h/eta:1} / {P} = {=V*10*h/(eta*P):1} s."),
    ]),
    scenarios: [
      pz({ kind: "bina", mn: 60, mx: 1500, vars: { V: { values: [1000, 2000, 3000, 5000] }, h: { values: [12, 15, 18, 24, 30] }, P: { values: [1000, 1500, 2000, 3000] }, eta: { values: [0.5, 0.6, 0.75, 0.8] } },
        text: X((w) => w("Bir apartmanın çatısındaki depoya, zemindeki sarnıçtan elektrik motorlu pompayla su basılıyor. Sarnıçtaki su seviyesi ile deponun seviyesi arasındaki fark {h} m'dir. Motorun gücü {P} W, verimi {eta} değerindedir. {V} litrelik depoyu doldurmak kaç s sürer? (1 L suyun kütlesi 1 kg; g = 10 m/s²)",
          "Water is pumped by an electric motor pump from a cistern at ground level into a tank on the roof of an apartment block; the water level in the tank is {h} m above that in the cistern. The motor has a power of {P} W and an efficiency of {eta}. How many seconds does it take to fill the {V} litre tank? (1 L of water has a mass of 1 kg; g = 10 m/s²)",
          "Eine Elektropumpe fördert Wasser aus einer Zisterne am Boden in einen Tank auf dem Dach eines Mehrfamilienhauses; der Wasserspiegel im Tank liegt {h} m über dem in der Zisterne. Der Motor hat eine Leistung von {P} W und einen Wirkungsgrad von {eta}. Wie viele Sekunden dauert es, den Tank mit {V} Litern zu füllen? (1 L Wasser hat die Masse 1 kg; g = 10 m/s²)")) }),
      pz({ kind: "kuyu", mn: 60, mx: 1800, vars: { V: { values: [1000, 1500, 2000, 3000] }, h: { values: [8, 10, 12, 15, 20] }, P: { values: [500, 750, 1000, 1500] }, eta: { values: [0.4, 0.5, 0.6, 0.8] } },
        text: X((w) => w("Bir çiftçi, kuyudaki su seviyesinin {h} m yukarısındaki sulama tankını bir pompayla dolduruyor. Pompanın motor gücü {P} W, verimi {eta} değerindedir. {V} litre su kaç s'de tanka çıkarılır? (1 L suyun kütlesi 1 kg; g = 10 m/s²)",
          "A farmer fills an irrigation tank, whose water level is {h} m above the water level in the well, using a pump. The pump motor has a power of {P} W and an efficiency of {eta}. How many seconds does it take to lift {V} litres of water into the tank? (1 L of water has a mass of 1 kg; g = 10 m/s²)",
          "Ein Landwirt füllt mit einer Pumpe einen Bewässerungstank, dessen Wasserspiegel {h} m über dem Wasserspiegel im Brunnen liegt. Der Pumpenmotor hat eine Leistung von {P} W und einen Wirkungsgrad von {eta}. Wie viele Sekunden dauert es, {V} Liter Wasser in den Tank zu fördern? (1 L Wasser hat die Masse 1 kg; g = 10 m/s²)")) }),
      pz({ kind: "tepe", mn: 100, mx: 3000, vars: { V: { values: [2000, 3000, 4000, 5000] }, h: { values: [40, 50, 60, 80] }, P: { values: [2000, 2500, 3000, 4000] }, eta: { values: [0.5, 0.6, 0.75, 0.8] } },
        text: X((w) => w("Bir yayla köyünde, derenin kenarındaki pompa istasyonu suyu tepedeki köy deposuna basıyor; depodaki su seviyesi dere seviyesinden {h} m yüksektir. Pompanın motor gücü {P} W, verimi {eta} değerindedir. Depoya {V} litre su çıkarmak kaç s sürer? (1 L suyun kütlesi 1 kg; g = 10 m/s²)",
          "In a mountain village, a pumping station by the stream pushes water up to the village tank on the hill; the water level in the tank is {h} m above the stream. The pump motor has a power of {P} W and an efficiency of {eta}. How many seconds does it take to lift {V} litres of water into the tank? (1 L of water has a mass of 1 kg; g = 10 m/s²)",
          "In einem Bergdorf pumpt eine Pumpstation am Bach Wasser zum Dorftank auf dem Hügel; der Wasserspiegel im Tank liegt {h} m über dem Bach. Der Pumpenmotor hat eine Leistung von {P} W und einen Wirkungsgrad von {eta}. Wie viele Sekunden dauert es, {V} Liter Wasser in den Tank zu fördern? (1 L Wasser hat die Masse 1 kg; g = 10 m/s²)")) }),
      pP({ kind: "kule", tmn: 100, tmx: 2400, vars: { V: { values: [3000, 4000, 5000, 8000] }, h: { values: [15, 20, 25, 30] }, P: { values: [2000, 2500, 3000, 4000, 5000] }, eta: { values: [0.5, 0.6, 0.8] } },
        text: X((w) => w("Bir su kulesinin deposu, yer seviyesindeki havuzdan {h} m yüksekte bulunuyor. Motorlu pompa havuzdan kuleye {V} litre suyu {t} s'de çıkarıyor; pompanın verimi {eta} değerindedir. Motorun gücü kaç W'dır? (1 L suyun kütlesi 1 kg; g = 10 m/s²)",
          "The tank of a water tower is {h} m above the pond at ground level. A motor pump lifts {V} litres of water from the pond into the tower in {t} s; its efficiency is {eta}. What is the power of the motor, in W? (1 L of water has a mass of 1 kg; g = 10 m/s²)",
          "Der Behälter eines Wasserturms liegt {h} m über dem Teich am Boden. Eine Motorpumpe fördert {V} Liter Wasser in {t} s aus dem Teich in den Turm; ihr Wirkungsgrad beträgt {eta}. Welche Leistung hat der Motor, in W? (1 L Wasser hat eine Masse von 1 kg; g = 10 m/s²)")) }),
      pE({ kind: "bodrum", tmn: 100, tmx: 2400, vars: { V: { values: [800, 1000, 1500, 2000] }, h: { values: [25, 30, 36, 40, 45] }, P: { values: [1000, 1200, 1500, 2000] }, eta: { values: [0.5, 0.6, 0.75, 0.8] } },
        text: X((w) => w("Bir hastanenin bodrumundaki sarnıçtan, {h} m yukarıdaki çatı deposuna {V} litre su {t} s'de çıkarılıyor. Pompa motorunun gücü {P} W olduğuna göre sistemin verimi yüzde kaçtır? (1 L suyun kütlesi 1 kg; g = 10 m/s²)",
          "{V} litres of water are lifted from a hospital's basement cistern to a roof tank {h} m higher in {t} s. The pump motor has a power of {P} W. What is the efficiency of the system, in per cent? (1 L of water has a mass of 1 kg; g = 10 m/s²)",
          "Aus der Zisterne im Keller eines Krankenhauses werden {V} Liter Wasser in {t} s zu einem {h} m höher gelegenen Dachtank gefördert. Der Pumpenmotor hat eine Leistung von {P} W. Wie groß ist der Wirkungsgrad der Anlage, in Prozent? (1 L Wasser hat eine Masse von 1 kg; g = 10 m/s²)")) }),
    ],
  });

  // ================= 3) enerji-ziplayan-top (9 zor) =================
  // Her çarpışmada enerjinin aynı oranı kalır: E ∝ h → h₂ = h₁²/h₀; 2. çarpışmada ısıya/sese dönüşen enerji = m·g·(h₁ − h₂).
  const topFig = (kind, zem, ask) => (v, f) => {
    const s = f.svg(340, 196), yg = 166, k = 120 / v.h0, p0 = v.h0 * k, p1 = v.h1 * k;
    s.add(f.zemin(zem, 14, 326, yg));
    const top = (cx, yb, r, g) => (g ? f.circle(cx, yb - r, r, "thin") : f.circle(cx, yb - r, r, "obj")) + (kind === "voleybol" || kind === "tenis" ? f.path(`M ${cx - r} ${yb - r} Q ${cx} ${yb - r - r * 0.7} ${cx + r} ${yb - r}`, "thin") : kind === "celik" ? f.circle(cx, yb - r, r - 3, "thin") : "");
    const r = { basket: 11, tenis: 6, futbol: 10, celik: 5, voleybol: 10, pinpon: 4 }[kind] || 8;
    s.add(top(104, yg - p0, r, false), f.dimV(78, yg - p0, yg, "h₀ = " + f.n(v.h0) + " m", true, true));
    s.add(top(222, yg - p1, r, true), f.dimV(198, yg - p1, yg, ask === "h1" ? "h₁ = ?" : "h₁ = " + f.n(v.h1) + " m", true, true));
    s.add(top(300, yg, r, true), f.text(300, yg - 2 * r - 12, ask === "h1" ? "h₂ = " + f.n(v.h2) + " m" : "h₂ = ?", { cls: "b", halo: true }));
    if (v.m != null) s.add(f.text(8, 10, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
    return s;
  };
  const ZE = "m * 10 * (h1 - h1 * h1 / h0)";
  const H2 = "h1 * h1 / h0", H1 = "sqrt(h0 * h2)";
  const zH2 = (o) => ({ vars: o.vars, where: [ex(H2, 2), "h1 < h0", H2 + " >= 0.05"], unit: "m", decimals: 2, answer: H2, distractors: ["h1 - (h0 - h1)", "h1 / h0", "h1 * h1", "h0 * h0 / h1"], figure: topFig(o.kind, o.zem), text: o.text,
    steps: X((w) => [
      w("1. adım (enerji oranı): Enerji yüksekliğle orantılıdır (E = m·g·h); 1. çarpışmada enerji h₀'dan h₁'e düştüğünden her çarpışmada enerjinin h₁/h₀ = {=h1/h0:3} katı kalır.", "Step 1 (energy fraction): energy is proportional to height (E = m·g·h); since it drops from h₀ to h₁ in the 1st impact, a fraction h₁/h₀ = {=h1/h0:3} of the energy remains after each impact.", "Schritt 1 (Energieanteil): Die Energie ist proportional zur Höhe (E = m·g·h); da sie beim 1. Aufprall von h₀ auf h₁ sinkt, bleibt nach jedem Aufprall der Bruchteil h₁/h₀ = {=h1/h0:3} der Energie."),
      w("2. adım (2. sıçrama): h₂ = h₁·(h₁/h₀) = {h1}·{=h1/h0:3} = {=h1*h1/h0:3} m.", "Step 2 (2nd bounce): h₂ = h₁·(h₁/h₀) = {h1}·{=h1/h0:3} = {=h1*h1/h0:3} m.", "Schritt 2 (2. Sprung): h₂ = h₁·(h₁/h₀) = {h1}·{=h1/h0:3} = {=h1*h1/h0:3} m.")]) });
  const zH1 = (o) => ({ vars: Object.assign({}, o.vars, { h2: H2 }), where: [ex(H2, 2), "h1 < h0", H2 + " >= 0.05"], unit: "m", decimals: 2, answer: H1, distractors: ["(h0 + h2) / 2", "h0 - h2", "h2 / h0", "sqrt(h2)"], figure: topFig(o.kind, o.zem, "h1"), text: o.text,
    steps: X((w) => [
      w("1. adım (enerji oranı): Her çarpışmada enerjinin aynı q kesri kalır; yükseklik enerjiyle orantılı olduğundan h₁ = q·h₀ ve h₂ = q·h₁ = q²·h₀. Buradan q² = h₂/h₀ = {h2}/{h0} = {=h2/h0:4}.", "Step 1 (energy fraction): the same fraction q of the energy remains after each impact; since height is proportional to energy, h₁ = q·h₀ and h₂ = q·h₁ = q²·h₀. Hence q² = h₂/h₀ = {h2}/{h0} = {=h2/h0:4}.", "Schritt 1 (Energieanteil): Nach jedem Aufprall bleibt derselbe Bruchteil q der Energie; da die Höhe proportional zur Energie ist, gilt h₁ = q·h₀ und h₂ = q·h₁ = q²·h₀. Daraus folgt q² = h₂/h₀ = {h2}/{h0} = {=h2/h0:4}."),
      w("2. adım (1. sıçrama yüksekliği): q = √({=h2/h0:4}) = {=sqrt(h2/h0):3} → h₁ = q·h₀ = {=sqrt(h2/h0):3}·{h0} = {=sqrt(h0*h2):2} m.", "Step 2 (height of the 1st bounce): q = √({=h2/h0:4}) = {=sqrt(h2/h0):3} → h₁ = q·h₀ = {=sqrt(h2/h0):3}·{h0} = {=sqrt(h0*h2):2} m.", "Schritt 2 (Höhe des 1. Sprungs): q = √({=h2/h0:4}) = {=sqrt(h2/h0):3} → h₁ = q·h₀ = {=sqrt(h2/h0):3}·{h0} = {=sqrt(h0*h2):2} m.")]) });
  const zt3 = (o) => ({ vars: o.vars, where: [ex(ZE, 2), ex("h1 * h1 / h0", 2), "h1 < h0", ZE + " >= 0.01"], unit: "J", decimals: 2, figure: topFig(o.kind, o.zem), text: o.text });
  QB.add({
    id: "fiz10-enerji-ziplayan-top-zor", subject: "fizik", topic: "enerji", grade: 9, level: 3,
    aile: "enerji-ziplayan-top", outcome: "FİZ.10.2.4",
    answer: ZE, unit: "J", decimals: 2,
    distractors: ["m * 10 * (h0 - h1)", "m * 10 * h1 * h1 / h0", "m * 10 * (h0 - h1 * h1 / h0)", "m * 20 * (h1 - h1 * h1 / h0)"],
    steps: X((w) => [
      w("1. adım (enerji oranı): Enerji yüksekliğle orantılıdır (E = m·g·h). 1. çarpışmada enerji h₀'dan h₁'e düştüğüne göre her çarpışmada enerjinin h₁/h₀ = {=h1/h0:3} katı kalır.", "Step 1 (energy fraction): energy is proportional to height (E = m·g·h). Since the energy drops from h₀ to h₁ in the 1st impact, a fraction h₁/h₀ = {=h1/h0:3} of the energy remains after each impact.", "Schritt 1 (Energieanteil): Die Energie ist proportional zur Höhe (E = m·g·h). Da sie beim 1. Aufprall von h₀ auf h₁ sinkt, bleibt nach jedem Aufprall der Bruchteil h₁/h₀ = {=h1/h0:3} der Energie."),
      w("2. adım (2. sıçrama yüksekliği): h₂ = h₁·(h₁/h₀) = {h1}·{=h1/h0:3} = {=h1*h1/h0:3} m.", "Step 2 (height of the 2nd bounce): h₂ = h₁·(h₁/h₀) = {h1}·{=h1/h0:3} = {=h1*h1/h0:3} m.", "Schritt 2 (Höhe des 2. Sprungs): h₂ = h₁·(h₁/h₀) = {h1}·{=h1/h0:3} = {=h1*h1/h0:3} m."),
      w("3. adım (kayıp): 2. çarpışmada ısıya ve sese dönüşen enerji ΔE = m·g·(h₁ − h₂) = {m}·10·({h1} − {=h1*h1/h0:3}) = {=m*10*(h1-h1*h1/h0):3} J.", "Step 3 (loss): the energy turned into heat and sound in the 2nd impact is ΔE = m·g·(h₁ − h₂) = {m}·10·({h1} − {=h1*h1/h0:3}) = {=m*10*(h1-h1*h1/h0):3} J.", "Schritt 3 (Verlust): Die beim 2. Aufprall in Wärme und Schall umgewandelte Energie ist ΔE = m·g·(h₁ − h₂) = {m}·10·({h1} − {=h1*h1/h0:3}) = {=m*10*(h1-h1*h1/h0):3} J."),
    ]),
    scenarios: [
      zt3({ kind: "basket", zem: "parke", vars: { m: { values: [0.5, 0.6, 0.62] }, h0: { values: [1.25, 1.8, 2, 2.5] }, h1: { values: [1, 1.2, 1.5, 1.6, 2] } },
        text: X((w) => w("Parke zemine {h0} m yükseklikten düşürülen {m} kg kütleli bir basketbol topu, ilk çarpışmadan sonra {h1} m yüksekliğe çıkıyor. Her çarpışmada topun mekanik enerjisinin aynı oranı kalıyor. Topun ikinci çarpışmasında ısıya ve sese dönüşen enerji kaç J'dur? (g = 10 m/s²; hava direnci önemsizdir)",
          "A basketball of mass {m} kg dropped from {h0} m onto a parquet floor rises to {h1} m after the first impact. The same fraction of the ball's mechanical energy remains after every impact. How much energy is turned into heat and sound in the second impact, in J? (g = 10 m/s²; air resistance is negligible)",
          "Ein Basketball der Masse {m} kg, der aus {h0} m Höhe auf einen Parkettboden fällt, springt nach dem ersten Aufprall bis {h1} m hoch. Nach jedem Aufprall bleibt derselbe Bruchteil der mechanischen Energie erhalten. Wie viel Energie wird beim zweiten Aufprall in Wärme und Schall umgewandelt, in J? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar)")) }),
      zt3({ kind: "tenis", zem: "plain", vars: { m: { values: [0.05, 0.06] }, h0: { values: [2, 2.5, 3.2, 4, 5] }, h1: { values: [1.5, 1.6, 2, 2.4, 2.5, 3.2, 4] } },
        text: X((w) => w("Sert bir kort zeminine {h0} m yükseklikten bırakılan {m} kg kütleli bir tenis topu ilk çarpışmadan sonra {h1} m yüksekliğe çıkıyor. Her çarpışmada topun mekanik enerjisinin aynı oranı kalıyor. İkinci çarpışmada ısıya ve sese dönüşen enerji kaç J'dur? (g = 10 m/s²; hava direnci önemsizdir)",
          "A tennis ball of mass {m} kg released from {h0} m above a hard court rises to {h1} m after the first impact. The same fraction of its mechanical energy remains after every impact. How much energy is turned into heat and sound in the second impact, in J? (g = 10 m/s²; air resistance is negligible)",
          "Ein Tennisball der Masse {m} kg, der aus {h0} m Höhe über einem Hartplatz losgelassen wird, springt nach dem ersten Aufprall bis {h1} m hoch. Nach jedem Aufprall bleibt derselbe Bruchteil seiner mechanischen Energie erhalten. Wie viel Energie wird beim zweiten Aufprall in Wärme und Schall umgewandelt, in J? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar)")) }),
      zt3({ kind: "celik", zem: "beton", vars: { m: { values: [0.05, 0.1, 0.2] }, h0: { values: [1, 1.25, 1.5, 2] }, h1: { values: [0.8, 1, 1.2, 1.5] } },
        text: X((w) => w("Beton zemine {h0} m yükseklikten bırakılan {m} kg kütleli çelik bir bilye ilk çarpışmadan sonra {h1} m yüksekliğe sıçrıyor. Her çarpışmada bilyenin mekanik enerjisinin aynı oranı kalıyor. İkinci çarpışmada ısıya ve sese dönüşen enerji kaç J'dur? (g = 10 m/s²; hava direnci önemsizdir)",
          "A steel ball of mass {m} kg dropped from {h0} m onto a concrete floor bounces to {h1} m after the first impact. The same fraction of its mechanical energy remains after every impact. How much energy is turned into heat and sound in the second impact, in J? (g = 10 m/s²; air resistance is negligible)",
          "Eine Stahlkugel der Masse {m} kg, die aus {h0} m Höhe auf einen Betonboden fällt, springt nach dem ersten Aufprall bis {h1} m hoch. Nach jedem Aufprall bleibt derselbe Bruchteil ihrer mechanischen Energie erhalten. Wie viel Energie wird beim zweiten Aufprall in Wärme und Schall umgewandelt, in J? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar)")) }),
      zH2({ kind: "pinpon", zem: "parke", vars: { h0: { values: [0.3, 0.4, 0.5, 0.6] }, h1: { values: [0.2, 0.25, 0.3, 0.4, 0.5] } },
        text: X((w) => w("Bir masa tenisi topu ahşap zemine {h0} m yükseklikten bırakılıyor ve ilk sekmede {h1} m yüksekliğe çıkıyor. Her çarpışmada mekanik enerjinin aynı oranı kaldığına göre top ikinci sekmede kaç m yüksekliğe çıkar? (hava direnci önemsizdir)",
          "A table-tennis ball is dropped from {h0} m onto a wooden floor and rises to {h1} m on its first bounce. The same fraction of its mechanical energy remains after each impact. To what height does it rise on its second bounce, in m? (air resistance is negligible)",
          "Ein Tischtennisball wird aus {h0} m Höhe auf einen Holzboden fallen gelassen und springt beim ersten Aufprall bis {h1} m hoch. Nach jedem Aufprall bleibt derselbe Bruchteil der mechanischen Energie erhalten. Wie hoch springt er beim zweiten Mal, in m? (Luftwiderstand ist vernachlässigbar)")) }),
      zH1({ kind: "voleybol", zem: "hali", vars: { h0: { values: [2, 2.5, 3.2, 4] }, h1: { values: [1.6, 2, 2.4, 2.5] } },
        text: X((w) => w("Bir voleybol topu halı kaplı bir zemine {h0} m yükseklikten bırakılıyor. Her çarpışmada mekanik enerjinin aynı kesri kaldığına göre ve top ikinci sekmede {h2} m yüksekliğe çıktığına göre birinci sekmede kaç m yüksekliğe çıkmıştır? (hava direnci önemsizdir)",
          "A volleyball is dropped from {h0} m onto a carpeted floor. The same fraction of its mechanical energy remains after each impact, and the ball rises to {h2} m on its second bounce. To what height did it rise on its first bounce, in m? (air resistance is negligible)",
          "Ein Volleyball wird aus {h0} m Höhe auf einen Teppichboden fallen gelassen. Nach jedem Aufprall bleibt derselbe Bruchteil der mechanischen Energie erhalten, und beim zweiten Sprung erreicht der Ball {h2} m. Wie hoch sprang er beim ersten Mal, in m? (Luftwiderstand ist vernachlässigbar)")) }),
    ],
  });


  // ================= 4) enerji-looping (11 orta) =================
  // Sürtünmesiz düşey çember (loop): enerji korunumu h = 2R + v²/2g. Kurgular bilinmeyeni/durumu değiştirir:
  //   k1, k2: tepe hızı verilmiş → bırakma yüksekliği · k3: yükseklik verilmiş → tepe hızı · k4: yükseklik verilmiş → tepede yolun kuvveti · k5: tepede kopmama sınırı → en küçük yükseklik
  const loopFig = (simge, sk, mod) => (v, f) => {
    const s = f.svg(340, 196), yg = 172, Rp = 42, cx = 224, cy = yg - Rp, yT = 44, xT = 22, ang = 45, rad = ang * Math.PI / 180;
    s.add(f.poly([[xT, yT], [150, yg], [xT, yg]], "obj"), f.ground(xT - 8, 330, yg), f.circle(cx, cy, Rp), f.line(150, yg, cx - 4, yg));
    const sx = xT + 38, sy = yT + (sx - xT) * (yg - yT) / (150 - xT), off = 12 * sk; // yüzey noktası; simge tabanı ≈ merkez + 12·k
    s.add(f.simgeBuyuk(simge, sx + Math.sin(rad) * off, sy - Math.cos(rad) * off, sk, ang));
    s.add(f.dashed(xT - 14, yT, xT + 60, yT), f.dimV(xT - 8, yT, yg, mod === "v" || mod === "N" ? "h = " + f.n(v.h) + " m" : "h = ?", false, true));
    s.add(f.line(cx, cy, cx + Rp * 0.7, cy - Rp * 0.7, "thin"), f.text(cx + Rp * 0.7 + 6, cy - Rp * 0.7 + 2, "R = " + f.n(v.R) + " m", { a: "start", cls: "mut", halo: true }));
    const et = mod === "h" ? "v = " + f.n(v.v) + " m/s" : mod === "v" ? "v = ?" : mod === "N" ? "N = ?" : "N = 0";
    s.add(f.arrow(cx + 22, cy - Rp - 8, cx - 22, cy - Rp - 8, "acc"), f.text(cx, cy - Rp - 22, et, { cls: "b", halo: true }));
    if (mod === "N") s.add(f.text(8, 14, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
    return s;
  };
  const LH = "2 * R + v * v / 20", LV = "sqrt(20 * (h - 2 * R))", LN = "m * 20 * (h - 2 * R) / R - m * 10", LM = "2.5 * R";
  const lp = (o) => ({ vars: o.vars, where: o.where, unit: o.unit, decimals: o.dec, answer: o.ans, distractors: o.dis, figure: loopFig(o.simge, o.sk, o.mod), text: o.text, steps: o.steps });
  const stLoop = {
    h: X((w) => [
      w("Sürtünme yok, mekanik enerji korunur. Tepe noktası alt seviyeden 2R = {=2*R:2} m yüksektir; orada hem hız (v = {v} m/s) hem de yükseklik enerjisi vardır: birim kütle için ½·v² + g·2R.", "There is no friction, so mechanical energy is conserved. The top of the loop is 2R = {=2*R:2} m above the bottom, and there the body has both speed (v = {v} m/s) and height energy: ½·v² + g·2R per unit mass.", "Es gibt keine Reibung, die mechanische Energie bleibt erhalten. Der höchste Punkt liegt 2R = {=2*R:2} m über dem tiefsten Punkt; dort hat der Körper sowohl Geschwindigkeit (v = {v} m/s) als auch Höhenenergie: ½·v² + g·2R pro Masseneinheit."),
      w("Başlangıçta yalnız yükseklik enerjisi vardır: g·h = ½·v² + g·2R → h = 2R + v²/(2g) = 2·{R} + {v}²/20 = {=2*R+v*v/20:2} m.", "At the start there is only height energy: g·h = ½·v² + g·2R → h = 2R + v²/(2g) = 2·{R} + {v}²/20 = {=2*R+v*v/20:2} m.", "Am Anfang gibt es nur Höhenenergie: g·h = ½·v² + g·2R → h = 2R + v²/(2g) = 2·{R} + {v}²/20 = {=2*R+v*v/20:2} m.")]),
    v: X((w) => [
      w("Sürtünme yok: başlangıç yüksekliği h ile tepe noktası (2R = {=2*R:2} m) arasındaki yükseklik farkı kinetik enerjiye dönüşür; tepeye göre düşme yüksekliği h − 2R = {=h-2*R:2} m.", "No friction: the height difference between the start (h) and the top (2R = {=2*R:2} m) turns into kinetic energy; the drop relative to the top is h − 2R = {=h-2*R:2} m.", "Keine Reibung: Der Höhenunterschied zwischen Start (h) und höchstem Punkt (2R = {=2*R:2} m) wird zu kinetischer Energie; die Fallhöhe bezogen auf den höchsten Punkt ist h − 2R = {=h-2*R:2} m."),
      w("½·v² = g·(h − 2R) → v = √(2g·(h − 2R)) = √(20·{=h-2*R:2}) = {=sqrt(20*(h-2*R)):2} m/s.", "½·v² = g·(h − 2R) → v = √(2g·(h − 2R)) = √(20·{=h-2*R:2}) = {=sqrt(20*(h-2*R)):2} m/s.", "½·v² = g·(h − 2R) → v = √(2g·(h − 2R)) = √(20·{=h-2*R:2}) = {=sqrt(20*(h-2*R)):2} m/s.")]),
    N: X((w) => [
      w("1. adım (tepe hızı): ½·m·v² = m·g·(h − 2R) → v² = 2g·(h − 2R) = 20·{=h-2*R:2} = {=20*(h-2*R):1} m²/s².", "Step 1 (speed at the top): ½·m·v² = m·g·(h − 2R) → v² = 2g·(h − 2R) = 20·{=h-2*R:2} = {=20*(h-2*R):1} m²/s².", "Schritt 1 (Geschwindigkeit oben): ½·m·v² = m·g·(h − 2R) → v² = 2g·(h − 2R) = 20·{=h-2*R:2} = {=20*(h-2*R):1} m²/s²."),
      w("2. adım (tepede dinamik): yol ve ağırlık merkeze doğru: N + m·g = m·v²/R → N = m·v²/R − m·g = {m}·{=20*(h-2*R):1}/{R} − {=m*10:1} = {=m*20*(h-2*R)/R-m*10:1} N.", "Step 2 (dynamics at the top): the track force and the weight both point towards the centre: N + m·g = m·v²/R → N = m·v²/R − m·g = {m}·{=20*(h-2*R):1}/{R} − {=m*10:1} = {=m*20*(h-2*R)/R-m*10:1} N.", "Schritt 2 (Dynamik oben): Bahnkraft und Gewichtskraft zeigen zum Mittelpunkt: N + m·g = m·v²/R → N = m·v²/R − m·g = {m}·{=20*(h-2*R):1}/{R} − {=m*10:1} = {=m*20*(h-2*R)/R-m*10:1} N.")]),
    min: X((w) => [
      w("1. adım (sınır koşulu): Tepe noktasında yolun kuvveti sıfır olursa tek merkezcil kuvvet ağırlıktır: m·g = m·v²/R → v² = g·R = {=R*10:2} m²/s².", "Step 1 (limiting condition): if the track force at the top is zero, the weight alone provides the centripetal force: m·g = m·v²/R → v² = g·R = {=R*10:2} m²/s².", "Schritt 1 (Grenzbedingung): Ist die Bahnkraft oben null, liefert allein die Gewichtskraft die Zentripetalkraft: m·g = m·v²/R → v² = g·R = {=R*10:2} m²/s²."),
      w("2. adım (enerji): g·h = ½·v² + g·2R → h = 2R + R/2 = 2,5·R = 2,5·{R} = {=2.5*R:3} m.", "Step 2 (energy): g·h = ½·v² + g·2R → h = 2R + R/2 = 2.5·R = 2.5·{R} = {=2.5*R:3} m.", "Schritt 2 (Energie): g·h = ½·v² + g·2R → h = 2R + R/2 = 2,5·R = 2,5·{R} = {=2.5*R:3} m.")]),
  };
  QB.add({
    id: "fiz11-enerji-looping-orta", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "enerji-looping", outcome: "FİZ.12.2.5",
    answer: LH, unit: "m", decimals: 2,
    distractors: ["v * v / 20", "R + v * v / 20", "2.5 * R", "2 * R + v * v / 10"],
    steps: stLoop.h,
    scenarios: [
      lp({ simge: "cart", sk: 1, mod: "h", unit: "m", dec: 2, ans: LH, dis: ["v * v / 20", "R + v * v / 20", "2.5 * R", "2 * R + v * v / 10"], steps: stLoop.h, where: [ex(LH, 2)], vars: { R: { values: [6, 8, 10, 12] }, v: { values: [8, 10, 12, 14] } },
        text: X((w) => w("Bir hız treni vagonu, yarıçapı {R} m olan düşey bir çemberin (loop) tepe noktasından {v} m/s hızla geçiyor. Sürtünme önemsiz olduğuna göre vagon, loopun en alt noktasından kaç m yükseklikten ilk hızsız bırakılmıştır? (g = 10 m/s²)",
          "A roller coaster car passes the top of a vertical loop of radius {R} m at {v} m/s. Friction is negligible. From what height above the lowest point of the loop was the car released from rest, in m? (g = 10 m/s²)",
          "Ein Achterbahnwagen fährt mit {v} m/s durch den höchsten Punkt eines senkrechten Loopings mit dem Radius {R} m. Die Reibung ist vernachlässigbar. Aus welcher Höhe über dem tiefsten Punkt des Loopings wurde der Wagen aus der Ruhe losgelassen, in m? (g = 10 m/s²)")) }),
      lp({ simge: "ball", sk: 0.6, mod: "h", unit: "m", dec: 2, ans: LH, dis: ["v * v / 20", "R + v * v / 20", "2.5 * R", "2 * R + v * v / 10"], steps: stLoop.h, where: [ex(LH, 2)], vars: { R: { values: [0.1, 0.15, 0.2, 0.25] }, v: { values: [2, 3, 4] } },
        text: X((w) => w("Bir fizik deneyinde bilye, yarıçapı {R} m olan düşey bir çember pistin tepe noktasından {v} m/s hızla geçiyor. Sürtünme önemsiz olduğuna göre bilye pistin en alt noktasının kaç m üstünden ilk hızsız bırakılmıştır? (g = 10 m/s²)",
          "In a physics experiment a marble passes the top of a vertical circular track of radius {R} m at {v} m/s. Friction is negligible. From what height above the lowest point of the track was the marble released from rest, in m? (g = 10 m/s²)",
          "In einem Physikversuch durchläuft eine Murmel den höchsten Punkt einer senkrechten Kreisbahn mit dem Radius {R} m mit {v} m/s. Die Reibung ist vernachlässigbar. Aus welcher Höhe über dem tiefsten Punkt der Bahn wurde die Murmel aus der Ruhe losgelassen, in m? (g = 10 m/s²)")) }),
      lp({ simge: "skate", sk: 0.9, mod: "v", unit: "m/s", dec: 0, ans: LV, dis: ["sqrt(20 * h)", "sqrt(20 * (h - R))", "sqrt(10 * (h - 2 * R))", "sqrt(20 * (h + 2 * R))"], steps: stLoop.v, where: [ex("h", 2), ex(LV, 0)], vars: { R: { values: [2, 2.5, 3, 4] }, v0: { values: [4, 6, 8, 10] }, h: "2 * R + v0 * v0 / 20" },
        text: X((w) => w("Bir kaykayçı, yarıçapı {R} m olan çember biçimli bir pistin en alt noktasının {h} m üstünden ilk hızsız kaymaya başlıyor. Sürtünme önemsiz olduğuna göre kaykayçının pistin tepe noktasından geçerkenki hızı kaç m/s'dir? (g = 10 m/s²)",
          "A skateboarder starts from rest {h} m above the lowest point of a circular track of radius {R} m. Friction is negligible. What is the skateboarder's speed at the top of the track, in m/s? (g = 10 m/s²)",
          "Ein Skateboarder startet aus der Ruhe {h} m über dem tiefsten Punkt einer Kreisbahn mit dem Radius {R} m. Die Reibung ist vernachlässigbar. Wie groß ist die Geschwindigkeit des Skateboarders am höchsten Punkt der Bahn, in m/s? (g = 10 m/s²)")) }),
      lp({ simge: "bike", sk: 0.9, mod: "N", unit: "N", dec: 0, ans: LN, dis: ["m * 20 * (h - 2 * R) / R", "m * 20 * (h - 2 * R) / R + m * 10", "m * 10 * (h - 2 * R) / R - m * 10", "m * 20 * h / R - m * 10"], steps: stLoop.N, where: [ex("h", 2), ex(LN, 0), LN + " > 0"], vars: { R: { values: [3, 4, 5] }, v0: { values: [8, 10, 12] }, m: { values: [60, 70, 80] }, h: "2 * R + v0 * v0 / 20" },
        text: X((w) => w("Bir sirk gösterisinde, kütlesi (bisikletle birlikte) {m} kg olan bisikletli, yarıçapı {R} m olan düşey bir çemberin en alt noktasının {h} m üstünden pedalsız inmeye başlıyor. Sürtünme önemsiz olduğuna göre bisikletli çemberin tepe noktasından geçerken çember yüzeyinin ona uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
          "In a circus act, a cyclist (with bicycle) of mass {m} kg starts coasting without pedalling {h} m above the lowest point of a vertical circle of radius {R} m. Friction is negligible. What force does the surface of the circle exert on the cyclist at the top, in N? (g = 10 m/s²)",
          "In einer Zirkusnummer beginnt ein Radfahrer (samt Rad) der Masse {m} kg, ohne zu treten {h} m über dem tiefsten Punkt eines senkrechten Kreises mit dem Radius {R} m hinabzurollen. Die Reibung ist vernachlässigbar. Welche Kraft übt die Kreisfläche am höchsten Punkt auf den Radfahrer aus, in N? (g = 10 m/s²)")) }),
      lp({ simge: "car", sk: 0.7, mod: "min", unit: "m", dec: 2, ans: LM, dis: ["2 * R", "1.5 * R", "3 * R", "5 * R"], steps: stLoop.min, where: [ex(LM, 2)], vars: { R: { values: [0.2, 0.3, 0.4, 0.5, 0.6, 0.8] } },
        text: X((w) => w("Bir oyuncak araba pistinde araba, yarıçapı {R} m olan düşey çemberin tepe noktasından pistten ayrılmadan geçebilmelidir; tepe noktasında pist arabaya kuvvet uygulamadığı sınır durumu alınır. Sürtünme önemsiz olduğuna göre araba çemberin en alt noktasının en az kaç m üstünden ilk hızsız bırakılmalıdır? (g = 10 m/s²)",
          "On a toy car track the car must pass the top of a vertical circle of radius {R} m without leaving the track; take the limiting case in which the track exerts no force on the car at the top. Friction is negligible. What is the minimum height above the lowest point of the circle from which the car must be released from rest, in m? (g = 10 m/s²)",
          "Auf einer Spielzeugautobahn muss das Auto den höchsten Punkt eines senkrechten Kreises mit dem Radius {R} m durchfahren, ohne die Bahn zu verlassen; betrachtet wird der Grenzfall, in dem die Bahn oben keine Kraft auf das Auto ausübt. Die Reibung ist vernachlässigbar. Aus welcher Mindesthöhe über dem tiefsten Punkt des Kreises muss das Auto aus der Ruhe losgelassen werden, in m? (g = 10 m/s²)")) }),
    ],
  });

  // ================= 5) enerji-yokus-guc (11 orta) =================
  // Sabit hız: net kuvvet 0. k1,k2: P → v · k3: v → P · k4: P, v → eğim (sinα) · k5: iniş yokuşunda sabit hız → motor gücü.
  const yokFig = (simge, sk, mod) => (v, f) => {
    const s = f.svg(340, 170), yon = mod === "ini" ? -1 : 1, a = Math.max(Math.asin(v.sn || 0.1) * 180 / Math.PI, 10), L = 230, yb = 140, x0 = 54, rad = a * Math.PI / 180;
    s.add(f.egikDuzlem({ x: x0, yb, L, aci: a, yon, aciEt: "", zemin: true }));
    const [px, py] = f.egikNokta({ x: x0, yb, L, aci: a, yon }, 0.55), off = 12 * sk;
    s.add(f.simgeBuyuk(simge, px - yon * Math.sin(rad) * off, py - Math.cos(rad) * off, sk, -yon * a));
    const xt = yon > 0 ? x0 + L : x0;
    s.add(f.text(xt + (yon > 0 ? -6 : 6), yb - L * Math.tan(rad) - 14, mod === "sn" ? "sin α = ?" : "sin α = " + f.n(v.sn), { a: yon > 0 ? "end" : "start", halo: true }));
    const t1 = "m = " + f.n(v.m) + " kg  ·  f = " + f.n(v.f) + " N";
    s.add(f.text(8, 12, t1, { a: "start", halo: true }));
    const t2 = mod === "P" || mod === "ini" ? "v = " + f.n(v.v) + " m/s" : mod === "sn" ? "v = " + f.n(v.v) + " m/s  ·  P = " + f.n(v.P) + " W" : "";
    if (t2) s.add(f.text(8, 28, t2, { a: "start", halo: true }));
    s.add(f.text(332, 158, FC(f, "eğim ölçekli değil", "slope not to scale", "Neigung nicht maßstäblich"), { a: "end", cls: "mut" }));
    return s;
  };
  const YV = "P / (m * 10 * sn + f)", YP = "(m * 10 * sn + f) * v", YS = "(P / v - f) / (m * 10)", YI = "(f - m * 10 * sn) * v";
  const yk = (o) => ({ vars: o.vars, where: o.where, unit: o.unit, decimals: o.dec, answer: o.ans, distractors: o.dis, figure: yokFig(o.simge, o.sk, o.mod), text: o.text, steps: o.steps });
  const stYok = {
    v: X((w) => [
      w("Hız sabit olduğundan net kuvvet sıfırdır: motorun çekme kuvveti F = m·g·sinα + f = {m}·10·{sn} + {f} = {=m*10*sn+f:1} N.", "The speed is constant, so the net force is zero: the driving force is F = m·g·sinα + f = {m}·10·{sn} + {f} = {=m*10*sn+f:1} N.", "Die Geschwindigkeit ist konstant, die Nettokraft also null: Die Antriebskraft ist F = m·g·sinα + f = {m}·10·{sn} + {f} = {=m*10*sn+f:1} N."),
      w("Güç P = F·v olduğundan v = P / F = {P} / {=m*10*sn+f:1} = {=P/(m*10*sn+f):1} m/s.", "Since P = F·v, v = P / F = {P} / {=m*10*sn+f:1} = {=P/(m*10*sn+f):1} m/s.", "Wegen P = F·v ist v = P / F = {P} / {=m*10*sn+f:1} = {=P/(m*10*sn+f):1} m/s.")]),
    P: X((w) => [
      w("Hız sabit olduğundan net kuvvet sıfırdır: gerekli çekme kuvveti F = m·g·sinα + f = {m}·10·{sn} + {f} = {=m*10*sn+f:1} N.", "The speed is constant, so the net force is zero: the required driving force is F = m·g·sinα + f = {m}·10·{sn} + {f} = {=m*10*sn+f:1} N.", "Die Geschwindigkeit ist konstant, die Nettokraft also null: Die nötige Antriebskraft ist F = m·g·sinα + f = {m}·10·{sn} + {f} = {=m*10*sn+f:1} N."),
      w("Güç P = F·v = {=m*10*sn+f:1}·{v} = {=(m*10*sn+f)*v:1} W.", "Power P = F·v = {=m*10*sn+f:1}·{v} = {=(m*10*sn+f)*v:1} W.", "Leistung P = F·v = {=m*10*sn+f:1}·{v} = {=(m*10*sn+f)*v:1} W.")]),
    sn: X((w) => [
      w("P = F·v olduğundan çekme kuvveti F = P / v = {P} / {v} = {=P/v:1} N.", "Since P = F·v, the driving force is F = P / v = {P} / {v} = {=P/v:1} N.", "Wegen P = F·v ist die Antriebskraft F = P / v = {P} / {v} = {=P/v:1} N."),
      w("Hız sabit: F = m·g·sinα + f → sinα = (F − f)/(m·g) = ({=P/v:1} − {f}) / ({m}·10) = {=(P/v-f)/(m*10):3}.", "The speed is constant: F = m·g·sinα + f → sinα = (F − f)/(m·g) = ({=P/v:1} − {f}) / ({m}·10) = {=(P/v-f)/(m*10):3}.", "Die Geschwindigkeit ist konstant: F = m·g·sinα + f → sinα = (F − f)/(m·g) = ({=P/v:1} − {f}) / ({m}·10) = {=(P/v-f)/(m*10):3}.")]),
    ini: X((w) => [
      w("İnişte ağırlığın yokuş aşağı bileşeni m·g·sinα = {m}·10·{sn} = {=m*10*sn:1} N, sürtünme f = {f} N'dur; sabit hız için motor yalnız farkı karşılar: F = f − m·g·sinα = {=f-m*10*sn:1} N (yokuş aşağı).", "Going downhill, the component of the weight along the slope is m·g·sinα = {m}·10·{sn} = {=m*10*sn:1} N and friction is f = {f} N; at constant speed the engine only supplies the difference: F = f − m·g·sinα = {=f-m*10*sn:1} N (down the slope).", "Bergab beträgt die Hangabtriebskraft m·g·sinα = {m}·10·{sn} = {=m*10*sn:1} N, die Reibung f = {f} N; bei konstanter Geschwindigkeit liefert der Motor nur die Differenz: F = f − m·g·sinα = {=f-m*10*sn:1} N (hangabwärts)."),
      w("Motor gücü P = F·v = {=f-m*10*sn:1}·{v} = {=(f-m*10*sn)*v:1} W.", "Engine power P = F·v = {=f-m*10*sn:1}·{v} = {=(f-m*10*sn)*v:1} W.", "Motorleistung P = F·v = {=f-m*10*sn:1}·{v} = {=(f-m*10*sn)*v:1} W.")]),
  };
  QB.add({
    id: "fiz11-enerji-yokus-guc-orta", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "enerji-yokus-guc", outcome: "FİZ.10.2.2",
    answer: YV, unit: "m/s", decimals: 0,
    distractors: ["P / (m * 10 * sn)", "P / (m * 10 * sn - f)", "P / f", "P / (m * sn + f)"],
    steps: stYok.v,
    scenarios: [
      yk({ simge: "bike", sk: 1, mod: "v", unit: "m/s", dec: 0, ans: YV, dis: ["P / (m * 10 * sn)", "P / (m * 10 * sn - f)", "P / f", "P / (m * sn + f)"], steps: stYok.v, where: [ex(YP, 0), ex("m * 10 * sn", 0)], vars: { m: { values: [70, 80, 90] }, sn: { values: [0.05, 0.08, 0.1] }, f: { values: [10, 15, 20] }, v: { values: [3, 4, 5, 6, 7, 8] }, P: YP },
        text: X((w) => w("Kütlesi (bisikletle birlikte) {m} kg olan bir bisikletli, yatayla yaptığı açının sinüsü {sn} olan bir yokuşu sabit hızla çıkıyor. Sürtünme ve hava direnci toplamı {f} N ve bisikletlinin harcadığı güç {P} W ise bisikletlinin hızı kaç m/s'dir? (g = 10 m/s²)",
          "A cyclist (with bicycle) of mass {m} kg climbs a hill at constant speed; the sine of the slope angle is {sn}. If friction and air resistance together amount to {f} N and the cyclist delivers {P} W, what is the speed in m/s? (g = 10 m/s²)",
          "Ein Radfahrer (samt Rad) der Masse {m} kg fährt mit konstanter Geschwindigkeit einen Hang hinauf; der Sinus des Steigungswinkels beträgt {sn}. Wenn Reibung und Luftwiderstand zusammen {f} N betragen und der Radfahrer {P} W leistet, wie groß ist die Geschwindigkeit in m/s? (g = 10 m/s²)")) }),
      yk({ simge: "sled", sk: 0.9, mod: "v", unit: "m/s", dec: 0, ans: YV, dis: ["P / (m * 10 * sn)", "P / (m * 10 * sn - f)", "P / f", "P / (m * sn + f)"], steps: stYok.v, where: [ex(YP, 0), ex("m * 10 * sn", 0)], vars: { m: { values: [350, 400, 450] }, sn: { values: [0.1, 0.15, 0.2] }, f: { values: [100, 150, 200] }, v: { values: [4, 5, 6, 7, 8, 10] }, P: YP },
        text: X((w) => w("Kütlesi {m} kg olan motorlu bir kızak (kar motosikleti), yatayla yaptığı açının sinüsü {sn} olan karlı yamacı sabit hızla çıkıyor. Kızağa etkiyen sürtünme {f} N ve motorun yararlı gücü {P} W ise hızı kaç m/s'dir? (g = 10 m/s²)",
          "A motorised sled (snowmobile) of mass {m} kg climbs a snowy slope at constant speed; the sine of the slope angle is {sn}. If the friction on the sled is {f} N and the useful power of the engine is {P} W, what is its speed in m/s? (g = 10 m/s²)",
          "Ein Motorschlitten (Schneemobil) der Masse {m} kg fährt mit konstanter Geschwindigkeit einen verschneiten Hang hinauf; der Sinus des Steigungswinkels beträgt {sn}. Wenn die Reibung am Schlitten {f} N beträgt und die Nutzleistung des Motors {P} W, wie groß ist seine Geschwindigkeit in m/s? (g = 10 m/s²)")) }),
      yk({ simge: "scooter", sk: 0.9, mod: "P", unit: "W", dec: 0, ans: YP, dis: ["m * 10 * sn * v", "(m * 10 * sn - f) * v", "(m * 10 * sn + f) / v", "(m * sn + f) * v"], steps: stYok.P, where: [ex(YP, 0), ex("m * 10 * sn", 0)], vars: { m: { values: [90, 100, 110] }, sn: { values: [0.05, 0.1] }, f: { values: [8, 10, 15] }, v: { values: [3, 4, 5, 6, 7, 8] } },
        text: X((w) => w("Sürücüsüyle birlikte {m} kg olan elektrikli bir scooter, yatayla yaptığı açının sinüsü {sn} olan rampayı {v} m/s sabit hızla çıkıyor. Toplam direnç kuvveti {f} N ise motorun verdiği güç kaç W'tır? (g = 10 m/s²)",
          "An electric scooter with rider, {m} kg in total, climbs a ramp at a constant {v} m/s; the sine of the ramp angle is {sn}. If the total resistive force is {f} N, what power does the motor deliver, in W? (g = 10 m/s²)",
          "Ein Elektroroller samt Fahrer mit insgesamt {m} kg fährt mit konstanten {v} m/s eine Rampe hinauf; der Sinus des Rampenwinkels beträgt {sn}. Wenn die gesamte Widerstandskraft {f} N beträgt, welche Leistung gibt der Motor ab, in W? (g = 10 m/s²)")) }),
      yk({ simge: "train", sk: 0.8, mod: "sn", unit: "", dec: 2, ans: YS, dis: ["(P / v) / (m * 10)", "(P / v + f) / (m * 10)", "(P - f) / (m * 10 * v)", "(P / v - f) / m"], steps: stYok.sn, where: [ex(YP, 0)], vars: { m: { values: [15000, 20000, 25000] }, sn: { values: [0.03, 0.04, 0.05] }, f: { values: [3000, 4000, 5000] }, v: { values: [6, 8, 10] }, P: YP },
        text: X((w) => w("Kütlesi {m} kg olan bir tramvay, {v} m/s sabit hızla bir yokuşu çıkıyor. Raylardaki sürtünme ve hava direnci toplamı {f} N, motorların harcadığı güç {P} W ise yokuşun yatayla yaptığı açının sinüsü kaçtır? (g = 10 m/s²)",
          "A tram of mass {m} kg climbs a gradient at a constant {v} m/s. If friction on the rails and air resistance together are {f} N and the motors deliver {P} W, what is the sine of the angle the gradient makes with the horizontal? (g = 10 m/s²)",
          "Eine Straßenbahn der Masse {m} kg fährt mit konstanten {v} m/s eine Steigung hinauf. Wenn Schienenreibung und Luftwiderstand zusammen {f} N betragen und die Motoren {P} W leisten, wie groß ist der Sinus des Winkels der Steigung zur Waagerechten? (g = 10 m/s²)")) }),
      yk({ simge: "car", sk: 0.9, mod: "ini", unit: "W", dec: 0, ans: YI, dis: ["(f + m * 10 * sn) * v", "m * 10 * sn * v", "f * v", "(m * 10 * sn - f) * v"], steps: stYok.ini, where: [ex(YI, 0), "f > m * 10 * sn"], vars: { m: { values: [1000, 1200, 1400] }, sn: { values: [0.02, 0.03, 0.04] }, f: { values: [600, 700, 800] }, v: { values: [10, 15, 20] } },
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil, yatayla yaptığı açının sinüsü {sn} olan bir inişi {v} m/s sabit hızla iniyor. Sürtünme ve hava direnci toplamı {f} N olduğuna göre motor tekerleklere kaç W güç iletmelidir? (g = 10 m/s²)",
          "A car of mass {m} kg descends a hill at a constant {v} m/s; the sine of the slope angle is {sn}. If friction and air resistance together are {f} N, what power must the engine deliver to the wheels, in W? (g = 10 m/s²)",
          "Ein Auto der Masse {m} kg fährt mit konstanten {v} m/s einen Hang hinab; der Sinus des Steigungswinkels beträgt {sn}. Wenn Reibung und Luftwiderstand zusammen {f} N betragen, welche Leistung muss der Motor an die Räder abgeben, in W? (g = 10 m/s²)")) }),
    ],
  });

  // ================= 6) enerji-akiskan-turbin (11 orta) =================
  // Akışkanın kinetik enerjisi: dm = ρ·A·v·dt, P = ½·ρ·A·v³·η. Güç ve özellikler verilmiş, akış hızı bulunur.
  const turbFig = (kind, ask) => (v, f) => {
    const s = f.svg(340, 190), hx = 200, hy = 86, hh = 40;
    if (kind === "ruzgar") s.add(f.ground(30, 320, 176), f.line(hx, hy, hx, 176));
    else if (kind === "nehir") s.add(f.rect(14, 40, 312, 130, "liq"), f.line(14, 40, 326, 40, "liq-edge"), f.ground(14, 326, 170));
    else if (kind === "ev") s.add(f.poly([[150, 176], [150, 146], [200, 122], [250, 146], [250, 176]], "obj"), f.ground(120, 290, 176), f.line(hx, 122, hx, hy));
    else if (kind === "deniz") s.add(f.rect(14, 36, 312, 134, "liq"), f.line(14, 36, 326, 36, "liq-edge"), f.ground(14, 326, 170), f.rect(hx - 4, hy, 8, 84, "obj"));
    else s.add(f.rect(14, 120, 312, 56, "liq"), f.line(14, 120, 326, 120, "liq-edge"), f.simgeBuyuk("boat", hx, 128, 1.5), f.line(hx, 118, hx, hy));
    for (const dy of [-28, 0, 28]) s.add(f.arrow(40, hy + dy, 150, hy + dy, "acc"));
    s.add(f.rect(hx - 4, hy - hh, 8, 2 * hh, "obj", 2), f.circle(hx, hy, 4, "obj"), f.text(94, hy + 48, ask ? "v = " + f.n(v.v) + " m/s" : "v = ?", { cls: "b", halo: true }));
    if (!ask) s.add(f.text(8, 14, "A = " + f.n(v.A) + " m²  ·  ρ = " + f.n(v.rho) + " kg/m³  ·  η = " + f.n(v.eta), { a: "start", halo: true }));
    else s.add(f.text(8, 14, (ask === "A" ? "A = ?  ·  η = " + f.n(v.eta) : "A = " + f.n(v.A) + " m²  ·  η = ?") + "  ·  ρ = " + f.n(v.rho) + " kg/m³", { a: "start", halo: true }), f.text(8, 32, "P = " + f.n(v.P / 1000) + " kW", { a: "start", halo: true }));
    return s;
  };
  const TV = "pow(2 * P / (rho * A * eta), 1 / 3)", TP = "0.5 * rho * A * eta * v * v * v";
  const TA = "2 * P / (rho * eta * v * v * v)", TE = "200 * P / (rho * A * v * v * v)";
  const tA = (o) => ({ vars: Object.assign({}, o.vars, { P: TP }), where: [ex(TP, 0), ex("P / 1000", 2)], unit: "m²", decimals: 0, answer: TA, distractors: ["2 * P / (rho * eta * v * v)", "P / (rho * eta * v * v * v)", "2 * P / (rho * v * v * v)", "2 * P * eta / (rho * v * v * v)"], figure: turbFig(o.kind, "A"), text: o.text,
    steps: X((w) => [
      w("1. adım (akışkanın gücü): Türbine giren güç, elektrik gücünden büyüktür: P<sub>giren</sub> = P / η = {=P:0} / {eta} = {=P/eta:1} W. Bu güç ½·ρ·A·v³'e eşittir.", "Step 1 (power of the flow): the power entering the turbine is larger than the electrical power: P<sub>in</sub> = P / η = {=P:0} / {eta} = {=P/eta:1} W. This equals ½·ρ·A·v³.", "Schritt 1 (Leistung der Strömung): Die in die Turbine eintretende Leistung ist größer als die elektrische: P<sub>ein</sub> = P / η = {=P:0} / {eta} = {=P/eta:1} W. Sie ist gleich ½·ρ·A·v³."),
      w("2. adım (alan): A = 2·P<sub>giren</sub> / (ρ·v³) = 2·{=P/eta:1} / ({rho}·{=v*v*v:0}) = {=2*P/(rho*eta*v*v*v):2} m².", "Step 2 (area): A = 2·P<sub>in</sub> / (ρ·v³) = 2·{=P/eta:1} / ({rho}·{=v*v*v:0}) = {=2*P/(rho*eta*v*v*v):2} m².", "Schritt 2 (Fläche): A = 2·P<sub>ein</sub> / (ρ·v³) = 2·{=P/eta:1} / ({rho}·{=v*v*v:0}) = {=2*P/(rho*eta*v*v*v):2} m².")]) });
  const tE = (o) => ({ vars: Object.assign({}, o.vars, { P: TP }), where: [ex(TP, 0), ex("P / 1000", 2)], unit: "%", decimals: 0, answer: TE, distractors: ["200 * P / (rho * A * v * v)", "100 * P / (rho * A * v * v * v)", "2 * P / (rho * A * v * v * v)", "400 * P / (rho * A * v * v * v)"], figure: turbFig(o.kind, "eta"), text: o.text,
    steps: X((w) => [
      w("1. adım (akışkanın gücü): Türbinden geçen akışkanın kinetik enerji akışı P<sub>giren</sub> = ½·ρ·A·v³ = 0,5·{rho}·{A}·{=v*v*v:0} = {=0.5*rho*A*v*v*v:1} W.", "Step 1 (power of the flow): the kinetic-energy flow of the fluid through the turbine is P<sub>in</sub> = ½·ρ·A·v³ = 0.5·{rho}·{A}·{=v*v*v:0} = {=0.5*rho*A*v*v*v:1} W.", "Schritt 1 (Leistung der Strömung): Der Strom kinetischer Energie des durch die Turbine fließenden Mediums ist P<sub>ein</sub> = ½·ρ·A·v³ = 0,5·{rho}·{A}·{=v*v*v:0} = {=0.5*rho*A*v*v*v:1} W."),
      w("2. adım (verim): η = P / P<sub>giren</sub> = {=P:0} / {=0.5*rho*A*v*v*v:1} = {=2*P/(rho*A*v*v*v):3}, yani yüzde {=200*P/(rho*A*v*v*v):1}.", "Step 2 (efficiency): η = P / P<sub>in</sub> = {=P:0} / {=0.5*rho*A*v*v*v:1} = {=2*P/(rho*A*v*v*v):3}, i.e. {=200*P/(rho*A*v*v*v):1} per cent.", "Schritt 2 (Wirkungsgrad): η = P / P<sub>ein</sub> = {=P:0} / {=0.5*rho*A*v*v*v:1} = {=2*P/(rho*A*v*v*v):3}, also {=200*P/(rho*A*v*v*v):1} Prozent.")]) });
  const tb = (o) => ({ ...(o.distractors ? { distractors: o.distractors } : {}), vars: Object.assign({}, o.vars, { P: TP }), where: [ex(TP, 0), ex("P / 1000", 2)], unit: "m/s", decimals: 0, figure: turbFig(o.kind), text: o.text });
  QB.add({
    id: "fiz11-enerji-akiskan-turbin-orta", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "enerji-akiskan-turbin", outcome: "FİZ.10.2.2",
    answer: TV, unit: "m/s", decimals: 0,
    distractors: ["sqrt(2 * P / (rho * A * eta))", "pow(P / (rho * A * eta), 1 / 3)", "pow(2 * P / (rho * A), 1 / 3)", "pow(2 * P * eta / (rho * A), 1 / 3)"],
    steps: X((w) => [
      w("Dt süresinde türbin alanından ρ·A·v·Dt kütleli akışkan geçer; kinetik enerjisi ½·(ρ·A·v·Dt)·v². Birim zamandaki enerji: ½·ρ·A·v³. Verim η kadarı elektriğe dönüşür: P = ½·ρ·A·η·v³.", "In a time Dt a mass ρ·A·v·Dt of fluid passes through the turbine area, with kinetic energy ½·(ρ·A·v·Dt)·v². The energy per unit time is ½·ρ·A·v³, and the fraction η becomes electric power: P = ½·ρ·A·η·v³.", "In der Zeit Dt strömt die Masse ρ·A·v·Dt durch die Turbinenfläche, ihre kinetische Energie ist ½·(ρ·A·v·Dt)·v². Die Energie pro Zeit beträgt ½·ρ·A·v³, der Anteil η wird zu elektrischer Leistung: P = ½·ρ·A·η·v³."),
      w("v³ = 2P / (ρ·A·η) = 2·{P} / ({rho}·{A}·{eta}) = {=2*P/(rho*A*eta):1} → v = {=pow(2*P/(rho*A*eta),1/3):2} m/s.", "v³ = 2P / (ρ·A·η) = 2·{P} / ({rho}·{A}·{eta}) = {=2*P/(rho*A*eta):1} → v = {=pow(2*P/(rho*A*eta),1/3):2} m/s.", "v³ = 2P / (ρ·A·η) = 2·{P} / ({rho}·{A}·{eta}) = {=2*P/(rho*A*eta):1} → v = {=pow(2*P/(rho*A*eta),1/3):2} m/s."),
    ]),
    scenarios: [
      tb({ kind: "ruzgar", vars: { rho: { values: [1.2] }, A: { values: [200, 300, 400, 500] }, eta: { values: [0.4, 0.5] }, v: { values: [6, 8, 9, 10, 12, 14] } },
        text: X((w) => w("Süpürme alanı {A} m² olan bir rüzgâr türbini, rüzgârın kinetik enerjisinin {eta} oranını elektriğe çeviriyor. Havanın yoğunluğu {rho} kg/m³ ve türbinin elektrik gücü {=P/1000:2} kW olduğuna göre rüzgârın hızı kaç m/s'dir?",
          "A wind turbine with a swept area of {A} m² converts a fraction {eta} of the wind's kinetic energy into electricity. The air density is {rho} kg/m³ and the electrical power of the turbine is {=P/1000:2} kW. What is the wind speed in m/s?",
          "Eine Windturbine mit einer überstrichenen Fläche von {A} m² wandelt den Anteil {eta} der kinetischen Energie des Windes in Strom um. Die Luftdichte beträgt {rho} kg/m³, die elektrische Leistung der Turbine {=P/1000:2} kW. Wie groß ist die Windgeschwindigkeit in m/s?")) }),
      tb({ kind: "nehir", distractors: ["2 * P / (rho * A * eta)", "sqrt(2 * P / (rho * A * eta))", "P / (rho * A * eta)", "2 * pow(2 * P / (rho * A * eta), 1 / 3)", "pow(2 * P / (rho * A), 1 / 3)"], vars: { rho: { values: [1000] }, A: { values: [0.5, 1, 2, 3] }, eta: { values: [0.3, 0.4, 0.5] }, v: { values: [2, 3, 4] } },
        text: X((w) => w("Bir nehrin akıntısına batırılmış türbinin kesit alanı {A} m²'dir ve türbin, akan suyun kinetik enerjisinin {eta} oranını elektriğe çeviriyor. Suyun yoğunluğu {rho} kg/m³ ve türbinin elektrik gücü {=P/1000:2} kW olduğuna göre akıntının hızı kaç m/s'dir?",
          "A turbine submerged in a river current has a cross-section of {A} m² and converts a fraction {eta} of the kinetic energy of the flowing water into electricity. The water density is {rho} kg/m³ and the turbine's electrical power is {=P/1000:2} kW. What is the speed of the current in m/s?",
          "Eine in die Strömung eines Flusses getauchte Turbine hat eine Querschnittsfläche von {A} m² und wandelt den Anteil {eta} der kinetischen Energie des fließenden Wassers in Strom um. Die Wasserdichte beträgt {rho} kg/m³, die elektrische Leistung der Turbine {=P/1000:2} kW. Wie groß ist die Strömungsgeschwindigkeit in m/s?")) }),
      tb({ kind: "ev", vars: { rho: { values: [1.2] }, A: { values: [2, 3, 4, 5] }, eta: { values: [0.3, 0.4, 0.5] }, v: { values: [4, 5, 6, 7, 8, 9, 10, 12, 15] } },
        text: X((w) => w("Bir evin çatısındaki küçük rüzgâr gülünün pervane alanı {A} m²'dir ve rüzgârın kinetik enerjisinin {eta} oranını elektriğe çeviriyor. Havanın yoğunluğu {rho} kg/m³ ve elde edilen elektrik gücü {P} W olduğuna göre rüzgârın hızı kaç m/s'dir?",
          "The rotor of a small wind turbine on a house roof has an area of {A} m² and converts a fraction {eta} of the wind's kinetic energy into electricity. The air density is {rho} kg/m³ and the electrical power obtained is {P} W. What is the wind speed in m/s?",
          "Der Rotor einer kleinen Windkraftanlage auf einem Hausdach hat eine Fläche von {A} m² und wandelt den Anteil {eta} der kinetischen Energie des Windes in Strom um. Die Luftdichte beträgt {rho} kg/m³, die gewonnene elektrische Leistung {P} W. Wie groß ist die Windgeschwindigkeit in m/s?")) }),
      tA({ kind: "deniz", vars: { rho: { values: [1000] }, A: { values: [10, 20, 30, 40] }, eta: { values: [0.3, 0.4, 0.5] }, v: { values: [1, 2, 3, 4] } },
        text: X((w) => w("Deniz tabanına sabitlenmiş bir gel-git türbini, {rho} kg/m³ yoğunluklu suyun {v} m/s hızlı akıntısının kinetik enerjisinin {eta} oranını elektriğe çeviriyor ve {=P/1000:2} kW elektrik gücü veriyor. Türbinin pervane alanı kaç m²'dir?",
          "A tidal turbine fixed to the seabed converts a fraction {eta} of the kinetic energy of a {v} m/s current of water (density {rho} kg/m³) into electricity and delivers {=P/1000:2} kW. What is the rotor area of the turbine, in m²?",
          "Eine am Meeresboden verankerte Gezeitenturbine wandelt den Anteil {eta} der kinetischen Energie einer Strömung von {v} m/s (Wasserdichte {rho} kg/m³) in Strom um und liefert {=P/1000:2} kW. Wie groß ist die Rotorfläche der Turbine, in m²?")) }),
      tE({ kind: "tekne", vars: { rho: { values: [1.2] }, A: { values: [0.5, 1, 1.5, 2] }, eta: { values: [0.3, 0.4, 0.5] }, v: { values: [5, 6, 7, 8, 9, 10, 12] } },
        text: X((w) => w("Bir yelkenli teknenin direğindeki rüzgâr jeneratörünün pervane alanı {A} m²'dir. {v} m/s hızlı rüzgârda (havanın yoğunluğu {rho} kg/m³) jeneratör {P} W elektrik gücü veriyor. Jeneratör, rüzgârın kinetik enerjisinin yüzde kaçını elektriğe çevirmektedir?",
          "The wind generator on the mast of a sailing boat has a rotor area of {A} m². In a {v} m/s wind (air density {rho} kg/m³) it delivers {P} W of electrical power. What percentage of the wind's kinetic energy does the generator convert into electricity?",
          "Der Windgenerator am Mast eines Segelboots hat eine Rotorfläche von {A} m². Bei {v} m/s Wind (Luftdichte {rho} kg/m³) liefert er {P} W elektrische Leistung. Wie viel Prozent der kinetischen Energie des Windes wandelt der Generator in Strom um?")) }),
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
