// FİZİK · atis (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-atis-yeni.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;

  // ---------- Aile "atis-iki-gecis" (11 | atis): aynı yatay seviyeden iki kez geçen cisim — çıkış/iniş simetrisi ----------
  // Model (hava direnci yok): düşey hareket y(t) = v₀y·t − ½·g·t²; P seviyesinden t₁ (yükselirken) ve t₂ (inerken) geçer.
  //   tepe zamanı t_p = (t₁ + t₂)/2, v₀y = g·t_p, h_P = ½·g·t₁·t₂, H = ½·g·t_p².
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;
  const NE = (a, b) => `round(100 * (${a})) != round(100 * (${b}))`;
  const DW = (ans, ds, extra) => {
    const w = [E2(ans), ...ds.map((d) => NE(ans, d))];
    for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) w.push(NE(ds[i], ds[j]));
    return w.concat(extra || []);
  };
  // düşey atış şeması: iki yol (çıkış sol, iniş sağ), P seviyesi t₁/t₂ noktalarıyla, tepe; yükseklik oranları ölçekli.
  //   o: {t1, t2 (sayı; boşsa t₂ "?" ), obj: "bina" | "kapi" | "direk" | "tren", g (etiket), t2et}
  function dikey(f, o) {
    const s = f.svg(340, 172), gy = 152, Hpx = 112, lx = o.obj === "tren" ? 120 : 130, rx = lx + 50, t1 = o.t1, t2 = o.t2, tp = (t1 + t2) / 2;
    const yT = gy - Hpx, yP = gy - Hpx * (t1 * t2) / (tp * tp);
    s.add(f.zemin("plain", 20, 320, gy));
    if (o.obj === "bina") {
      s.add(f.rect(236, yT - 12, 70, gy - yT + 12, "ln", 2), f.rect(262, yP - 8, 18, 16, "obj", 1), f.line(lx - 40, yP, 262, yP, "dash"), f.text(293, yP, "P", { cls: "b", halo: true }));
      [yT + 6, yT + 40, gy - 30].forEach((y) => { if (Math.abs(y - yP) > 22) s.add(f.rect(262, y, 18, 16, "ln", 1)); });
    } else if (o.obj === "kapi") {
      s.add(f.rect(lx - 84, yP - 7, 10, 14, "obj", 1), f.rect(rx + 74, yP - 7, 10, 14, "obj", 1), f.line(lx - 74, yP, rx + 74, yP, "dash"),
        f.text(rx + 79, yP + 19, FC(f, "ışık kapısı", "light gate", "Lichtschranke"), { cls: "mut", halo: true }), f.rect(lx - 12, gy - 9, 24, 9, "ln", 2));
    } else if (o.obj === "direk") {
      s.add(f.line(264, gy, 264, yT - 6, "ln thick"), f.line(256, yP, 272, yP, "ln"), f.line(lx - 40, yP, 256, yP, "dash"), f.text(280, yP, FC(f, "işaret", "mark", "Marke"), { a: "start", cls: "mut", halo: true }),
        f.insan(70, gy, ""));
    } else if (o.obj === "tren") {
      s.add(f.rect(36, yT - 16, 244, gy - 12 - yT + 16, "ln", 3), f.circle(74, gy - 6, 6), f.circle(242, gy - 6, 6), f.line(228, yP, 276, yP, "ln thick"), f.line(lx - 36, yP, 228, yP, "dash"),
        f.text(252, yP + 12, FC(f, "raf", "shelf", "Ablage"), { cls: "mut", halo: true }), f.arrow(288, yT - 6, 328, yT - 6, "acc", 8), f.text(308, yT + 6, "u", { cls: "b", halo: true }));
    } else s.add(f.line(lx - 40, yP, rx + 40, yP, "dash"));
    s.add(f.arrow(lx, gy - 4, lx, yT + 2, "acc", 8), f.arrow(rx, yT + 2, rx, gy - 4, "acc", 8), f.line(lx, yT, rx, yT, "dash"),
      f.text((lx + rx) / 2, yT - 10, FC(f, "tepe", "top", "Scheitel"), { cls: "mut", halo: true }),
      f.dot(lx, yP, 3.5), f.dot(rx, yP, 3.5), f.text(lx - 6, yP - 10, "t₁ = " + (o.t1et || f.$("t1")) + " s", { a: "end", cls: "b", halo: true }), f.text(rx + 6, yP - 10, "t₂ = " + (o.t2et || f.$("t2")) + " s", { a: "start", cls: "b", halo: true }));
    if (o.g) s.add(f.text(326, 14, o.g, { a: "end", cls: "mut", halo: true }));
    if (o.ek) s.add(o.ek(yP, yT, gy, lx, rx));
    return s;
  }
  // eğik atış + yatay lazer: yörünge atisYorungesi'nden, lazer seviyesi u = t₁/(t₁+t₂) noktalarından geçer (ölçekli)
  function egikLazer(f, o) {
    const s = f.svg(340, 172), x0 = 44, R = 250, yb = 140, ang = o.ang || 53, H = R * Math.tan(ang * Math.PI / 180) / 4, u = o.t1 / (o.t1 + o.t2), yP = yb - 4 * H * u * (1 - u);
    const xa = x0 + R * u, xb = x0 + R * (1 - u);
    s.add(f.atisYorungesi({ x0, yb, R, aci: ang, nokta: [{ t: u }, { t: 1 - u }], olcuR: o.olcuR || "", adAci: ang + "°" }),
      f.line(x0 - 30, yP, x0 + R + 30, yP, "dash"), f.text(xa - 8, yP - 12, "t₁ = " + (o.t1et || f.$("t1")) + " s", { a: "end", cls: "b", halo: true }), f.text(xb + 8, yP - 12, "t₂ = " + (o.t2et || f.$("t2")) + " s", { a: "start", cls: "b", halo: true }),
      f.text(x0 + R + 30, yP + 12, FC(f, "lazer", "laser", "Laser"), { a: "end", cls: "mut", halo: true }));
    return s;
  }

  // ---------- kolay: iki geçişten tepe noktasına çıkış süresi ----------
  QB.add({
    id: "fiz11-atis-iki-gecis-tepe-zamani", subject: "fizik", topic: "atis", grade: 11, level: 1,
    aile: "atis-iki-gecis",
    unit: "s", decimals: 2,
    scenarios: [
      { // k1 apartman penceresi, düşey atış
        vars: { t1: { values: [1, 1.5, 2] }, d: { values: [1, 2, 3] }, t2: "t1 + d" },
        where: [...DW("t1 + d / 2", ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"]), "2 * t1 + d <= 6"],
        answer: "t1 + d / 2",
        distractors: ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "bina" }),
        text: X((w) => w("Yerden düşey yukarı doğru atılan bir top, bir apartmanın penceresinin hizasından atıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Top, atıldıktan kaç saniye sonra en yüksek noktasına ulaşmıştır? (Hava direnci önemsizdir.)",
          "A ball thrown vertically upwards from the ground passes the level of an apartment window {t1} s after the throw on the way up and {t2} s after the throw on the way down. How many seconds after the throw does the ball reach its highest point? (Ignore air resistance.)",
          "Ein vom Boden senkrecht nach oben geworfener Ball passiert die Höhe eines Wohnungsfensters {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg. Wie viele Sekunden nach dem Wurf erreicht der Ball seinen höchsten Punkt? (Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Sabit ivme (g) altında çıkış ve iniş simetriktir: P seviyesinden geçişler tepe noktasından eşit süre uzaktadır.", "Under constant acceleration g the rise and the fall are symmetric: the two passages of level P are equally far in time from the top.", "Bei konstanter Beschleunigung g sind Aufstieg und Abstieg symmetrisch: die beiden Durchgänge durch die Höhe P liegen zeitlich gleich weit vom Scheitel entfernt."),
          w("t_tepe = (t₁ + t₂) / 2 = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_top = (t₁ + t₂) / 2 = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_Scheitel = (t₁ + t₂) / 2 = ({t1} + {t2}) / 2 = {=t1+d/2:2} s."),
        ]),
      },
      { // k2 fıskiye + ışık kapısı
        vars: { t1: { values: [0.5, 1] }, d: { values: [0.5, 1] }, t2: "t1 + d" },
        where: DW("t1 + d / 2", ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"]),
        answer: "t1 + d / 2",
        distractors: ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "kapi" }),
        text: X((w) => w("Bir süs havuzundaki fıskiyeden düşey yukarı fırlayan bir su damlasının hareketi, ağızdan belli bir yükseklikteki ışık kapısıyla izleniyor. Damla ağızdan çıktıktan {t1} s sonra kapıdan yükselirken, {t2} s sonra inerken geçiyor. Damla ağızdan çıktıktan kaç saniye sonra en yüksek noktasındadır?",
          "The motion of a water drop shot vertically upwards by a fountain nozzle is monitored by a light gate at a certain height above the nozzle. The drop passes the gate {t1} s after leaving the nozzle on the way up and {t2} s after leaving it on the way down. How many seconds after leaving the nozzle is the drop at its highest point?",
          "Die Bewegung eines Wassertropfens, der aus einer Brunnendüse senkrecht nach oben schießt, wird mit einer Lichtschranke in einer bestimmten Höhe über der Düse überwacht. Der Tropfen passiert die Schranke {t1} s nach dem Verlassen der Düse beim Aufstieg und {t2} s nach dem Verlassen beim Abstieg. Wie viele Sekunden nach dem Verlassen der Düse befindet sich der Tropfen im höchsten Punkt?")),
        steps: X((w) => [
          w("Çıkış ve iniş simetrik; kapıdan iki geçişin ortası tepe anıdır.", "Rise and fall are symmetric; the midpoint of the two passages through the gate is the moment of the top.", "Aufstieg und Abstieg sind symmetrisch; die Mitte der beiden Durchgänge durch die Schranke ist der Zeitpunkt des Scheitels."),
          w("t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s."),
        ]),
      },
      { // k3 eğik atış, yatay lazer
        vars: { t1: { values: [0.5, 1, 1.5] }, d: { values: [1, 2, 3] }, t2: "t1 + d" },
        where: DW("t1 + d / 2", ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"]),
        answer: "t1 + d / 2",
        distractors: ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"],
        figure: (v, f) => egikLazer(f, { t1: v.t1, t2: v.t2, ang: 53 }),
        text: X((w) => w("Bir spor salonunda yerden yatayla 53° açı yapacak biçimde atılan bir top, yere paralel gerilmiş bir lazer ışınını atıldıktan {t1} s ve {t2} s sonra kesiyor. Top, atıldıktan kaç saniye sonra yörüngesinin en yüksek noktasından geçer?",
          "In a sports hall a ball is thrown from the floor at 53° above the horizontal. It cuts a laser beam stretched parallel to the floor {t1} s and {t2} s after the throw. How many seconds after the throw does the ball pass the highest point of its path?",
          "In einer Sporthalle wird ein Ball vom Boden unter 53° zur Waagerechten geworfen. Er unterbricht einen parallel zum Boden gespannten Laserstrahl {t1} s und {t2} s nach dem Wurf. Wie viele Sekunden nach dem Wurf passiert der Ball den höchsten Punkt seiner Bahn?")),
        steps: X((w) => [
          w("Düşey hareket sabit ivmelidir; lazer seviyesinden iki geçiş tepe noktasına göre simetriktir (yatay hız tepe zamanını etkilemez).", "The vertical motion has constant acceleration; the two passages of the laser level are symmetric about the top (the horizontal velocity does not affect the time of the top).", "Die vertikale Bewegung ist gleichmäßig beschleunigt; die beiden Durchgänge durch die Laserhöhe sind symmetrisch zum Scheitel (die Horizontalgeschwindigkeit beeinflusst den Zeitpunkt des Scheitels nicht)."),
          w("t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s."),
        ]),
      },
      { // k4 Ay yüzeyi: g farklı olsa da sonuç g'den bağımsız
        vars: { t1: { values: [2, 3, 4] }, d: { values: [2, 4, 6] }, t2: "t1 + d" },
        where: DW("t1 + d / 2", ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"]),
        answer: "t1 + d / 2",
        distractors: ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "direk", g: "g = " + f.n(1.6, 1) + " m/s²" }),
        text: X((w) => w("Ay yüzeyinde (g ≈ 1,6 m/s²) bir astronot golf topunu düşey yukarı vuruyor. Top, bayrak direğine konmuş bir işaretin hizasından vuruştan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Top, vuruştan kaç saniye sonra en yüksek noktasına ulaşır?",
          "On the Moon's surface (g ≈ 1.6 m/s²) an astronaut hits a golf ball vertically upwards. The ball passes a mark on a flagpole {t1} s after the stroke on the way up and {t2} s after the stroke on the way down. How many seconds after the stroke does the ball reach its highest point?",
          "Auf der Mondoberfläche (g ≈ 1,6 m/s²) schlägt ein Astronaut einen Golfball senkrecht nach oben. Der Ball passiert eine Markierung an einer Fahnenstange {t1} s nach dem Schlag beim Aufstieg und {t2} s nach dem Schlag beim Abstieg. Wie viele Sekunden nach dem Schlag erreicht der Ball seinen höchsten Punkt?")),
        steps: X((w) => [
          w("Çekim ivmesi Ay'da farklı olsa da ivme sabit olduğundan çıkış–iniş simetrisi geçerlidir; tepe zamanı g'ye bağlı değildir.", "Although g is different on the Moon, the acceleration is constant, so the rise–fall symmetry holds; the time of the top does not depend on g.", "Auch wenn g auf dem Mond anders ist, bleibt die Beschleunigung konstant, die Symmetrie von Aufstieg und Abstieg gilt; der Zeitpunkt des Scheitels hängt nicht von g ab."),
          w("t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s."),
        ]),
      },
      { // k5 hareketli tren vagonu: vagon içinde düşey atış
        vars: { t1: { values: [0.2, 0.3, 0.4] }, d: { values: [0.2, 0.4, 0.6] }, t2: "t1 + d" },
        where: DW("t1 + d / 2", ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"]),
        answer: "t1 + d / 2",
        distractors: ["d / 2", "t1 + d", "2 * t1 + d", "(t1 + d) / 2"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "tren" }),
        text: X((w) => w("Düz raylarda sabit hızla giden bir tren vagonunda bir yolcu, topu düşey yukarı doğru fırlatıyor. Top, vagondaki bagaj rafının hizasından atıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Yolcunun gözlemine göre top, atıldıktan kaç saniye sonra en yüksek noktasına çıkar?",
          "A passenger in a train carriage moving at constant speed on straight rails throws a ball vertically upwards. The ball passes the level of the luggage shelf {t1} s after the throw on the way up and {t2} s after the throw on the way down. According to the passenger, how many seconds after the throw does the ball reach its highest point?",
          "Ein Fahrgast in einem mit konstanter Geschwindigkeit auf geraden Schienen fahrenden Zugwagen wirft einen Ball senkrecht nach oben. Der Ball passiert die Höhe der Gepäckablage {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg. Wie viele Sekunden nach dem Wurf erreicht der Ball nach Beobachtung des Fahrgasts seinen höchsten Punkt?")),
        steps: X((w) => [
          w("Vagon sabit hızlı olduğundan vagon içindeki düşey hareket yalnızca g ile belirlenir; çıkış–iniş simetriktir.", "The carriage moves at constant speed, so the vertical motion inside it is governed by g alone; rise and fall are symmetric.", "Der Wagen fährt mit konstanter Geschwindigkeit, die vertikale Bewegung im Wagen wird nur von g bestimmt; Aufstieg und Abstieg sind symmetrisch."),
          w("t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s."),
        ]),
      },
    ],
  });

  // ---------- orta: iki geçişten ters soru (ilk hız, bilinmeyen geçiş zamanı, bilinmeyen g) ----------
  QB.add({
    id: "fiz11-atis-iki-gecis-ilk-hiz", subject: "fizik", topic: "atis", grade: 11, level: 2,
    aile: "atis-iki-gecis",
    unit: "m/s", decimals: 2,
    scenarios: [
      { // k1 bayrak direğindeki işaret, düşey atış: ilk hız
        vars: { t1: { values: [1, 1.5, 2] }, d: { values: [1, 2, 3] }, t2: "t1 + d" },
        where: [...DW("5 * (2 * t1 + d)", ["10 * t1", "10 * t2", "5 * d", "10 * (2 * t1 + d)"]), "2 * t1 + d <= 6"],
        answer: "5 * (2 * t1 + d)",
        distractors: ["10 * t1", "10 * t2", "5 * d", "10 * (2 * t1 + d)"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "direk" }),
        text: X((w) => w("Bir çocuk topu yerden düşey yukarı doğru atıyor. Top, bir evin yanındaki bayrak direğine konmuş bir işaretin hizasından atıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Topun ilk hızı kaç m/s'dir? (g = 10 m/s², hava direnci önemsizdir.)",
          "A child throws a ball vertically upwards from the ground. The ball passes a mark on a flagpole beside a house {t1} s after the throw on the way up and {t2} s after the throw on the way down. What is the initial speed of the ball, in m/s? (g = 10 m/s², ignore air resistance.)",
          "Ein Kind wirft einen Ball vom Boden senkrecht nach oben. Der Ball passiert eine Markierung an einer Fahnenstange neben einem Haus {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg. Wie groß ist die Anfangsgeschwindigkeit des Balls in m/s? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Tepe zamanı iki geçişin ortasıdır: t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "The time of the top is the midpoint of the two passages: t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "Der Zeitpunkt des Scheitels liegt in der Mitte der beiden Durchgänge: t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s."),
          w("Tepede hız sıfırdır: v₀ = g·t_tepe = 10 · {=t1+d/2:2} = {=5*(2*t1+d):2} m/s.", "At the top the velocity is zero: v₀ = g·t_top = 10 · {=t1+d/2:2} = {=5*(2*t1+d):2} m/s.", "Im Scheitel ist die Geschwindigkeit null: v₀ = g·t_Scheitel = 10 · {=t1+d/2:2} = {=5*(2*t1+d):2} m/s."),
        ]),
      },
      { // k2 eğik atış: ilk hızın büyüklüğü (açı verili)
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", sn: "pick(s, 0.6, 0.8)", cs: "pick(s, 0.8, 0.6)", t1: { values: [0.3, 0.6, 0.9, 1.2, 1.5] }, d: { values: [0.6, 1.2, 1.8, 2.4] }, t2: "t1 + d" },
        where: [...DW("5 * (2 * t1 + d) / sn", ["5 * (2 * t1 + d)", "10 * (t1 + t2) / sn", "5 * (2 * t1 + d) * sn", "5 * (2 * t1 + d) / cs"]), "5 * (2 * t1 + d) / sn <= 45"],
        answer: "5 * (2 * t1 + d) / sn",
        distractors: ["5 * (2 * t1 + d)", "10 * (t1 + t2) / sn", "5 * (2 * t1 + d) * sn", "5 * (2 * t1 + d) / cs"],
        figure: (v, f) => egikLazer(f, { t1: v.t1, t2: v.t2, ang: v.ang }),
        text: X((w) => w("Bir hentbolcu, yerden yatayla {ang}° açı yapacak biçimde attığı topun hareketini, salonda yere paralel gerilmiş bir lazer ışınıyla izliyor. Top, ışını atıldıktan {t1} s ve {t2} s sonra kesiyor. Topun ilk hızı kaç m/s'dir? (g = 10 m/s², sin 37° = 0,6, sin 53° = 0,8; hava direnci önemsizdir.)",
          "A handball player follows a ball thrown from the floor at {ang}° above the horizontal with a laser beam stretched parallel to the floor in the hall. The ball cuts the beam {t1} s and {t2} s after the throw. What is the initial speed of the ball, in m/s? (g = 10 m/s², sin 37° = 0.6, sin 53° = 0.8; ignore air resistance.)",
          "Eine Handballspielerin verfolgt einen vom Boden unter {ang}° zur Waagerechten geworfenen Ball mit einem parallel zum Boden gespannten Laserstrahl in der Halle. Der Ball unterbricht den Strahl {t1} s und {t2} s nach dem Wurf. Wie groß ist die Anfangsgeschwindigkeit des Balls in m/s? (g = 10 m/s², sin 37° = 0,6, sin 53° = 0,8; Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Düşey hareket: tepe zamanı t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s ve v₀ᵧ = g·t_tepe = {=5*(2*t1+d):2} m/s.", "Vertical motion: t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s and v₀ᵧ = g·t_top = {=5*(2*t1+d):2} m/s.", "Vertikale Bewegung: t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s und v₀ᵧ = g·t_Scheitel = {=5*(2*t1+d):2} m/s."),
          w("v₀ᵧ = v₀·sin{ang}° → v₀ = {=5*(2*t1+d):2} / {sn} = {=5*(2*t1+d)/sn:2} m/s.", "v₀ᵧ = v₀·sin{ang}° → v₀ = {=5*(2*t1+d):2} / {sn} = {=5*(2*t1+d)/sn:2} m/s.", "v₀ᵧ = v₀·sin{ang}° → v₀ = {=5*(2*t1+d):2} / {sn} = {=5*(2*t1+d)/sn:2} m/s."),
        ]),
      },
      { // k3 işaret fişeği: bilinmeyen ikinci geçiş zamanı
        vars: { v0: { values: [20, 25, 30] }, t1: { values: [1, 1.5, 2, 2.5] } },
        where: [...DW("v0 / 5 - t1", ["v0 / 10 + t1", "v0 / 5 + t1", "v0 / 10 - t1", "2 * t1"]), "v0 / 5 - t1 > t1 + 0.4"],
        answer: "v0 / 5 - t1", unit: "s", decimals: 1,
        distractors: ["v0 / 10 + t1", "v0 / 5 + t1", "v0 / 10 - t1", "2 * t1"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.v0 / 5 - v.t1, obj: "direk", t2et: "?" }),
        text: X((w) => w("Yerden {v0} m/s hızla düşey yukarı fırlatılan bir işaret fişeği, bir gözlem direğindeki işaretin hizasından fırlatıldıktan {t1} s sonra yükselirken geçiyor. Fişek aynı işaretin hizasından inerken fırlatıldıktan kaç saniye sonra geçer? (g = 10 m/s², hava direnci önemsizdir.)",
          "A signal flare launched vertically upwards from the ground at {v0} m/s passes a mark on an observation pole {t1} s after launch on the way up. How many seconds after launch does it pass the same mark on the way down? (g = 10 m/s², ignore air resistance.)",
          "Eine vom Boden mit {v0} m/s senkrecht nach oben abgeschossene Leuchtkugel passiert eine Markierung an einem Beobachtungsmast {t1} s nach dem Abschuss beim Aufstieg. Wie viele Sekunden nach dem Abschuss passiert sie dieselbe Markierung beim Abstieg? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Tepeye çıkış süresi: t_tepe = v₀ / g = {v0} / 10 = {=v0/10:2} s.", "Time to the top: t_top = v₀ / g = {v0} / 10 = {=v0/10:2} s.", "Zeit bis zum Scheitel: t_Scheitel = v₀ / g = {v0} / 10 = {=v0/10:2} s."),
          w("Geçişler tepeye göre simetrik: t₂ = 2·t_tepe − t₁ = {=v0/5:1} − {t1} = {=v0/5-t1:1} s.", "The passages are symmetric about the top: t₂ = 2·t_top − t₁ = {=v0/5:1} − {t1} = {=v0/5-t1:1} s.", "Die Durchgänge sind symmetrisch zum Scheitel: t₂ = 2·t_Scheitel − t₁ = {=v0/5:1} − {t1} = {=v0/5-t1:1} s."),
        ]),
      },
      { // k4 Ay: g = 1,6 ile ilk hız
        vars: { t1: { values: [2, 3, 4] }, d: { values: [2, 4, 6] }, t2: "t1 + d" },
        where: DW("0.8 * (2 * t1 + d)", ["10 * (t1 + d / 2)", "1.6 * t1", "1.6 * t2", "0.8 * d"]),
        answer: "0.8 * (2 * t1 + d)", decimals: 1,
        distractors: ["10 * (t1 + d / 2)", "1.6 * t1", "1.6 * t2", "0.8 * d"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "direk", g: "g = " + f.n(1.6, 1) + " m/s²" }),
        text: X((w) => w("Ay yüzeyinde bir astronot golf topunu düşey yukarı vuruyor. Top, bayrak direğindeki bir işaretin hizasından vuruştan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Ay'daki çekim ivmesi 1,6 m/s² olduğuna göre topun ilk hızı kaç m/s'dir?",
          "On the Moon an astronaut hits a golf ball vertically upwards. The ball passes a mark on a flagpole {t1} s after the stroke on the way up and {t2} s after the stroke on the way down. With a lunar gravitational acceleration of 1.6 m/s², what is the initial speed of the ball, in m/s?",
          "Auf dem Mond schlägt ein Astronaut einen Golfball senkrecht nach oben. Der Ball passiert eine Markierung an einer Fahnenstange {t1} s nach dem Schlag beim Aufstieg und {t2} s nach dem Schlag beim Abstieg. Wie groß ist die Anfangsgeschwindigkeit des Balls in m/s bei einer Fallbeschleunigung von 1,6 m/s² auf dem Mond?")),
        steps: X((w) => [
          w("t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s."),
          w("v₀ = g_Ay · t_tepe = 1,6 · {=t1+d/2:2} = {=0.8*(2*t1+d):1} m/s.", "v₀ = g_Moon · t_top = 1.6 · {=t1+d/2:2} = {=0.8*(2*t1+d):1} m/s.", "v₀ = g_Mond · t_Scheitel = 1,6 · {=t1+d/2:2} = {=0.8*(2*t1+d):1} m/s."),
        ]),
      },
      { // k5 bilinmeyen gezegen: çekim ivmesi
        vars: { v0: { values: [4, 6, 8, 10, 12] }, t1: { values: [1, 2, 3] }, d: { values: [1, 2, 3] }, t2: "t1 + d" },
        where: [...DW("2 * v0 / (2 * t1 + d)", ["v0 / (t1 + t2)", "2 * v0 / t2", "2 * v0 / d", "v0 / t1"]), "2 * v0 / (2 * t1 + d) >= 1", "2 * v0 / (2 * t1 + d) <= 20"],
        answer: "2 * v0 / (2 * t1 + d)", unit: "m/s²",
        distractors: ["v0 / (t1 + t2)", "2 * v0 / t2", "2 * v0 / d", "v0 / t1"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "kapi", g: "g = ?" }),
        text: X((w) => w("Bilinmeyen bir gezegenin yüzeyine inen bir araç, bir taşı düşey yukarı {v0} m/s hızla fırlatıyor. Taş, aracın ışık kapısından fırlatıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Gezegenin yüzeyindeki çekim ivmesi kaç m/s²'dir? (Atmosfer yok.)",
          "A lander on the surface of an unknown planet throws a stone vertically upwards at {v0} m/s. The stone passes the lander's light gate {t1} s after the throw on the way up and {t2} s after the throw on the way down. What is the gravitational acceleration at the planet's surface, in m/s²? (No atmosphere.)",
          "Eine Landeeinheit auf der Oberfläche eines unbekannten Planeten wirft einen Stein mit {v0} m/s senkrecht nach oben. Der Stein passiert die Lichtschranke der Landeeinheit {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg. Wie groß ist die Fallbeschleunigung an der Oberfläche des Planeten in m/s²? (Keine Atmosphäre.)")),
        steps: X((w) => [
          w("Tepe zamanı: t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "Time of the top: t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s.", "Zeitpunkt des Scheitels: t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s."),
          w("Tepede hız sıfır: v₀ = g·t_tepe → g = {v0} / {=t1+d/2:2} = {=2*v0/(2*t1+d):2} m/s².", "At the top the velocity is zero: v₀ = g·t_top → g = {v0} / {=t1+d/2:2} = {=2*v0/(2*t1+d):2} m/s².", "Im Scheitel ist die Geschwindigkeit null: v₀ = g·t_Scheitel → g = {v0} / {=t1+d/2:2} = {=2*v0/(2*t1+d):2} m/s²."),
        ]),
      },
    ],
  });

  // ---------- zor: iki geçişten çok adımlı sonuçlar (yükseklik, maksimum yükseklik, menzil, sürat, yer gözlemcisine göre ilerleme) ----------
  // balkondan atış şeması: balkon zemini yL, P seviyesi ve tepe ölçekli; yer ile balkon arası ölçü
  function balkon(f, o) {
    const s = f.svg(340, 180), gy = 166, tp = (o.t1 + o.t2) / 2, Hr = 5 * tp * tp, hP = 5 * o.t1 * o.t2, sc = 118 / (o.H0 + Hr);
    const yL = gy - sc * o.H0, yP = yL - sc * hP, yT = yL - sc * Hr, lx = 160, rx = 210;
    s.add(f.zemin("plain", 20, 320, gy), f.rect(124, yL, 136, gy - yL, "ln", 1), f.line(124, yL, 260, yL, "ln thick"),
      f.arrow(lx, yL - 2, lx, yT + 2, "acc", 8), f.arrow(rx, yT + 2, rx, yL - 2, "acc", 8), f.line(lx, yT, rx, yT, "dash"), f.line(lx - 30, yP, rx + 30, yP, "dash"),
      f.dot(lx, yP, 3.5), f.dot(rx, yP, 3.5), f.text(lx - 6, yP - 10, "t₁ = " + f.$("t1") + " s", { a: "end", cls: "b", halo: true }), f.text(rx + 6, yP - 10, "t₂ = " + f.$("t2") + " s", { a: "start", cls: "b", halo: true }),
      f.dimV(100, yL, gy, f.$("H0") + " m", true, true), f.line(rx, yT, 286, yT, "dash"), f.dimV(286, yT, gy, "H = ?", false, true),
      f.text(192, yL + 16, FC(f, "balkon", "balcony", "Balkon"), { cls: "mut", halo: true }));
    return s;
  }
  // tren vagonu: yer gözlemcisine göre ilerleme; ölçek 5 px/m (vagon 20 m)
  function trenIleri(f, o) {
    const s = f.svg(340, 110), gy = 84, k = 5, x0 = 24, W = 20 * k, hv = 3.2 * k, xm = o.x * k;
    const vagon = (x, ghost) => [f.rect(x, gy - 8 - hv, W, hv, ghost ? "thin" : "ln", 2), f.circle(x + 18, gy - 4, 4), f.circle(x + W - 18, gy - 4, 4)].join("");
    s.add(f.line(10, gy, 330, gy, "ln"), vagon(x0, false), vagon(x0 + xm, true),
      f.path(`M ${x0 + W / 2} ${gy - 8 - 1.2 * k} Q ${x0 + W / 2 + xm / 2} ${gy - 8 - 1.2 * k - 2 * o.H * k} ${x0 + W / 2 + xm} ${gy - 8 - 1.2 * k}`, "plot"),
      f.dimH(x0 + W / 2, x0 + W / 2 + xm, gy + 14, "x = ?", true, true), f.arrow(x0 + 8, gy - 8 - hv - 10, x0 + 8 + 36, gy - 8 - hv - 10, "acc", 8), f.text(x0 + 8 + 18, gy - 8 - hv - 22, "u = " + f.$("u") + " " + f.t({ tr: "km/sa", en: "km/h", de: "km/h" }), { cls: "b", halo: true }));
    return s;
  }
  QB.add({
    id: "fiz11-atis-iki-gecis-yukseklik", subject: "fizik", topic: "atis", grade: 11, level: 3,
    aile: "atis-iki-gecis",
    unit: "m", decimals: 2,
    scenarios: [
      { // k1 apartman penceresinin yerden yüksekliği (yerden atış)
        vars: { t1: { values: [1, 1.5, 2] }, d: { values: [1, 2, 3] }, t2: "t1 + d" },
        where: [...DW("5 * t1 * (t1 + d)", ["5 * (t1 + d / 2) ^ 2", "5 * (2 * t1 + d) * t1", "5 * t1 * d", "10 * t1 * (t1 + d)"]), "2 * t1 + d <= 6"],
        answer: "5 * t1 * (t1 + d)",
        distractors: ["5 * (t1 + d / 2) ^ 2", "5 * (2 * t1 + d) * t1", "5 * t1 * d", "10 * t1 * (t1 + d)"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "bina", ek: (yP, yT, gy, lx) => f.line(64, yP, lx - 40, yP, "dash") + f.dimV(64, yP, gy, "h = ?", true, true) }),
        text: X((w) => w("Yerden düşey yukarı atılan bir top, bir apartmanın bir penceresinin hizasından atıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Pencere yerden kaç m yüksektedir? (g = 10 m/s², hava direnci önemsizdir.)",
          "A ball thrown vertically upwards from the ground passes the level of a window of an apartment block {t1} s after the throw on the way up and {t2} s after the throw on the way down. How high above the ground is the window, in m? (g = 10 m/s², ignore air resistance.)",
          "Ein vom Boden senkrecht nach oben geworfener Ball passiert die Höhe eines Fensters eines Wohnhauses {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg. Wie hoch über dem Boden liegt das Fenster, in m? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Tepe zamanı ({t1} + {t2}) / 2 = {=t1+d/2:2} s olduğundan v₀ = g·t_tepe = {=5*(2*t1+d):2} m/s.", "The time of the top is ({t1} + {t2}) / 2 = {=t1+d/2:2} s, so v₀ = g·t_top = {=5*(2*t1+d):2} m/s.", "Der Zeitpunkt des Scheitels ist ({t1} + {t2}) / 2 = {=t1+d/2:2} s, also v₀ = g·t_Scheitel = {=5*(2*t1+d):2} m/s."),
          w("t₁ anında yükseklik: h = v₀·t₁ − ½·g·t₁² = {=5*(2*t1+d):2}·{t1} − 5·{t1}² = {=5*t1*(t1+d):2} m.", "Height at t₁: h = v₀·t₁ − ½·g·t₁² = {=5*(2*t1+d):2}·{t1} − 5·{t1}² = {=5*t1*(t1+d):2} m.", "Höhe zur Zeit t₁: h = v₀·t₁ − ½·g·t₁² = {=5*(2*t1+d):2}·{t1} − 5·{t1}² = {=5*t1*(t1+d):2} m."),
        ]),
      },
      { // k2 balkondan atış: yerden maksimum yükseklik
        vars: { t1: { values: [1, 1.5, 2] }, d: { values: [1, 2, 3] }, t2: "t1 + d", H0: { values: [10, 15, 20, 25, 30] } },
        where: [...DW("H0 + 5 * (t1 + d / 2) ^ 2", ["5 * (t1 + d / 2) ^ 2", "H0 + 5 * t1 * (t1 + d)", "H0 + 10 * (t1 + d / 2) ^ 2", "H0 + 5 * (2 * t1 + d) ^ 2"]), "2 * t1 + d <= 6"],
        answer: "H0 + 5 * (t1 + d / 2) ^ 2",
        distractors: ["5 * (t1 + d / 2) ^ 2", "H0 + 5 * t1 * (t1 + d)", "H0 + 10 * (t1 + d / 2) ^ 2", "H0 + 5 * (2 * t1 + d) ^ 2"],
        figure: (v, f) => balkon(f, { t1: v.t1, t2: v.t2, H0: v.H0 }),
        text: X((w) => w("Yerden {H0} m yüksekteki bir balkondan düşey yukarı atılan bir top, balkonun üstündeki çatı çıkıntısının hizasından atıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Top yerden en fazla kaç m yüksekliğe çıkar? (g = 10 m/s², hava direnci önemsizdir.)",
          "A ball thrown vertically upwards from a balcony {H0} m above the ground passes the level of a roof overhang above the balcony {t1} s after the throw on the way up and {t2} s after the throw on the way down. What is the maximum height above the ground that the ball reaches, in m? (g = 10 m/s², ignore air resistance.)",
          "Ein von einem Balkon in {H0} m Höhe senkrecht nach oben geworfener Ball passiert die Höhe eines Dachvorsprungs über dem Balkon {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg. Welche maximale Höhe über dem Boden erreicht der Ball, in m? (g = 10 m/s², Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Tepe zamanı t_tepe = ({t1} + {t2}) / 2 = {=t1+d/2:2} s; balkondan itibaren yükselme: H = ½·g·t_tepe² = 5 · {=t1+d/2:2}² = {=5*(t1+d/2)^2:2} m.", "Time of the top t_top = ({t1} + {t2}) / 2 = {=t1+d/2:2} s; rise above the balcony: H = ½·g·t_top² = 5 · {=t1+d/2:2}² = {=5*(t1+d/2)^2:2} m.", "Zeitpunkt des Scheitels t_Scheitel = ({t1} + {t2}) / 2 = {=t1+d/2:2} s; Steighöhe über dem Balkon: H = ½·g·t_Scheitel² = 5 · {=t1+d/2:2}² = {=5*(t1+d/2)^2:2} m."),
          w("Yerden yükseklik: {H0} + {=5*(t1+d/2)^2:2} = {=H0+5*(t1+d/2)^2:2} m.", "Height above the ground: {H0} + {=5*(t1+d/2)^2:2} = {=H0+5*(t1+d/2)^2:2} m.", "Höhe über dem Boden: {H0} + {=5*(t1+d/2)^2:2} = {=H0+5*(t1+d/2)^2:2} m."),
        ]),
      },
      { // k3 eğik atış: menzil
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", ct: "pick(s, 4 / 3, 3 / 4)", tn: "pick(s, 3 / 4, 4 / 3)", t1: { values: [0.5, 1, 1.5, 2] }, d: { values: [1, 2, 3, 4] }, t2: "t1 + d", T: "2 * t1 + d" },
        where: [...DW("5 * T * T * ct", ["5 * T * T * tn", "10 * T * T * ct", "5 * T * ct", "2.5 * T * T * ct"]), "5 * T * T * ct <= 120"],
        answer: "5 * T * T * ct",
        distractors: ["5 * T * T * tn", "10 * T * T * ct", "5 * T * ct", "2.5 * T * T * ct"], decimals: 1,
        figure: (v, f) => egikLazer(f, { t1: v.t1, t2: v.t2, ang: v.ang, olcuR: "R = ?" }),
        text: X((w) => w("Yerden yatayla {ang}° açı yapacak biçimde atılan bir top, yere paralel gerilmiş bir lazer ışınını atıldıktan {t1} s ve {t2} s sonra kesiyor. Top, atıldığı noktadan kaç m uzağa düşer? (Yer yatay; g = 10 m/s²; tan 37° = 0,75, tan 53° = 4/3; hava direnci önemsizdir.)",
          "A ball thrown from the ground at {ang}° above the horizontal cuts a laser beam stretched parallel to the ground {t1} s and {t2} s after the throw. How far from the launch point does it land, in m? (Level ground; g = 10 m/s²; tan 37° = 0.75, tan 53° = 4/3; ignore air resistance.)",
          "Ein vom Boden unter {ang}° zur Waagerechten geworfener Ball unterbricht einen parallel zum Boden gespannten Laserstrahl {t1} s und {t2} s nach dem Wurf. Wie weit vom Abwurfpunkt entfernt landet er, in m? (Ebener Boden; g = 10 m/s²; tan 37° = 0,75, tan 53° = 4/3; Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Uçuş süresi = tepe zamanının iki katı: T = t₁ + t₂ = {=t1+t2:1} s; v₀ᵧ = g·T/2 = {=5*T:1} m/s.", "Flight time = twice the time of the top: T = t₁ + t₂ = {=t1+t2:1} s; v₀ᵧ = g·T/2 = {=5*T:1} m/s.", "Flugzeit = doppelter Zeitpunkt des Scheitels: T = t₁ + t₂ = {=t1+t2:1} s; v₀ᵧ = g·T/2 = {=5*T:1} m/s."),
          w("v₀ₓ = v₀ᵧ / tan{ang}° = {=5*T*ct:2} m/s.", "v₀ₓ = v₀ᵧ / tan{ang}° = {=5*T*ct:2} m/s.", "v₀ₓ = v₀ᵧ / tan{ang}° = {=5*T*ct:2} m/s."),
          w("Menzil: R = v₀ₓ·T = {=5*T*ct:2} · {=t1+t2:1} = {=5*T*T*ct:1} m.", "Range: R = v₀ₓ·T = {=5*T*ct:2} · {=t1+t2:1} = {=5*T*T*ct:1} m.", "Reichweite: R = v₀ₓ·T = {=5*T*ct:2} · {=t1+t2:1} = {=5*T*T*ct:1} m."),
        ]),
      },
      { // k4 Mars: P seviyesindeki sürat
        vars: { t1: { values: [2, 3, 4, 5] }, d: { values: [2, 4, 6, 8] }, t2: "t1 + d" },
        where: DW("1.85 * d", ["3.7 * (t1 + d / 2)", "3.7 * d", "3.7 * t1", "5 * d"]),
        answer: "1.85 * d", unit: "m/s",
        distractors: ["3.7 * (t1 + d / 2)", "3.7 * d", "3.7 * t1", "5 * d"],
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "kapi", g: "g = " + f.n(3.7, 1) + " m/s²", ek: () => "" }),
        text: X((w) => w("Mars yüzeyinde (g ≈ 3,7 m/s²) düşey yukarı fırlatılan küçük bir sonda, aracın ışık kapısından fırlatıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Sondanın ışık kapısından geçerken sürati kaç m/s'dir? (Atmosfer etkisi yoktur.)",
          "A small probe launched vertically upwards on the surface of Mars (g ≈ 3.7 m/s²) passes the vehicle's light gate {t1} s after launch on the way up and {t2} s after launch on the way down. What is the probe's speed as it passes the light gate, in m/s? (No atmospheric effects.)",
          "Eine kleine Sonde, die auf der Marsoberfläche (g ≈ 3,7 m/s²) senkrecht nach oben abgeschossen wird, passiert die Lichtschranke des Fahrzeugs {t1} s nach dem Abschuss beim Aufstieg und {t2} s nach dem Abschuss beim Abstieg. Wie groß ist die Geschwindigkeit der Sonde beim Passieren der Lichtschranke, in m/s? (Keine Atmosphäre.)")),
        steps: X((w) => [
          w("Tepe zamanı t_tepe = {=t1+d/2:2} s; ilk hız v₀ = g·t_tepe = 3,7 · {=t1+d/2:2} = {=3.7*(t1+d/2):2} m/s.", "Time of the top t_top = {=t1+d/2:2} s; initial speed v₀ = g·t_top = 3.7 · {=t1+d/2:2} = {=3.7*(t1+d/2):2} m/s.", "Zeitpunkt des Scheitels t_Scheitel = {=t1+d/2:2} s; Anfangsgeschwindigkeit v₀ = g·t_Scheitel = 3,7 · {=t1+d/2:2} = {=3.7*(t1+d/2):2} m/s."),
          w("t₁ anında: v = v₀ − g·t₁ = {=3.7*(t1+d/2):2} − 3,7 · {t1} = {=1.85*d:2} m/s (iniş geçişinde de aynı büyüklük).", "At t₁: v = v₀ − g·t₁ = {=3.7*(t1+d/2):2} − 3.7 · {t1} = {=1.85*d:2} m/s (the same magnitude on the way down).", "Bei t₁: v = v₀ − g·t₁ = {=3.7*(t1+d/2):2} − 3,7 · {t1} = {=1.85*d:2} m/s (beim Abstieg derselbe Betrag)."),
        ]),
      },
      { // k5 hareketli vagon: yere göre ilerleme
        vars: { u: { values: [54, 72, 90] }, t1: { values: [0.2, 0.3, 0.4] }, d: { values: [0.2, 0.4, 0.6] }, t2: "t1 + d" },
        where: [...DW("u / 3.6 * (2 * t1 + d)", ["u * (2 * t1 + d)", "u / 3.6 * (t1 + d / 2)", "u / 3.6 * d", "u / 3.6 * 2 * t1"]), "u / 3.6 * (2 * t1 + d) <= 30"],
        answer: "u / 3.6 * (2 * t1 + d)",
        distractors: ["u * (2 * t1 + d)", "u / 3.6 * (t1 + d / 2)", "u / 3.6 * d", "u / 3.6 * 2 * t1"],
        figure: (v, f) => trenIleri(f, { x: v.u / 3.6 * (2 * v.t1 + v.d), H: 5 * Math.pow(v.t1 + v.d / 2, 2), u: v.u, f }),
        text: X((w) => w("{u} km/sa sabit hızla düz raylarda giden bir tren vagonunda bir yolcu, topu düşey yukarı fırlatıyor. Top, bagaj rafının hizasından atıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor ve yolcunun eline geri düşüyor. Top havada kaldığı sürede tren, yere göre kaç m ilerlemiştir? (g = 10 m/s²; hava direnci önemsizdir.)",
          "A passenger in a train carriage moving at a constant {u} km/h on straight rails throws a ball vertically upwards. The ball passes the level of the luggage shelf {t1} s after the throw on the way up and {t2} s after the throw on the way down, and falls back into the passenger's hand. By how many metres has the train advanced relative to the ground while the ball was in the air? (g = 10 m/s²; ignore air resistance.)",
          "Ein Fahrgast in einem mit konstant {u} km/h auf geraden Schienen fahrenden Zugwagen wirft einen Ball senkrecht nach oben. Der Ball passiert die Höhe der Gepäckablage {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg und fällt wieder in die Hand des Fahrgasts. Wie viele Meter ist der Zug gegenüber dem Boden vorangekommen, während der Ball in der Luft war? (g = 10 m/s²; Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Havada kalma süresi: tepe zamanının iki katı, yani T = t₁ + t₂ = {=t1+t2:1} s (başlangıç seviyesine dönüşte).", "Time in the air: twice the time of the top, T = t₁ + t₂ = {=t1+t2:1} s (return to the starting level).", "Flugzeit: doppelter Zeitpunkt des Scheitels, T = t₁ + t₂ = {=t1+t2:1} s (Rückkehr auf die Ausgangshöhe)."),
          w("Hız birimi: {u} km/sa = {=u/3.6:2} m/s.", "Speed unit: {u} km/h = {=u/3.6:2} m/s.", "Geschwindigkeitseinheit: {u} km/h = {=u/3.6:2} m/s."),
          w("Tren, top havadayken sabit hızla gider: x = u·T = {=u/3.6:2} · {=t1+t2:1} = {=u/3.6*(2*t1+d):2} m.", "The train moves at constant speed while the ball is in the air: x = u·T = {=u/3.6:2} · {=t1+t2:1} = {=u/3.6*(2*t1+d):2} m.", "Der Zug fährt, solange der Ball in der Luft ist, mit konstanter Geschwindigkeit: x = u·T = {=u/3.6:2} · {=t1+t2:1} = {=u/3.6*(2*t1+d):2} m."),
        ]),
      },
    ],
  });

  // ---------- açık uçlu: iki geçiş verisinden tepe zamanı, ilk hız, yükseklikler ve gerekçe ----------
  const yzVars = (t1v, dv, g, ek) => Object.assign({ t1: { values: t1v }, d: { values: dv }, t2: "t1 + d", g: { values: [g] }, q: { values: [0, 1] } }, ek || {});
  QB.add({
    id: "yazili-atis-iki-gecis", subject: "fizik", topic: "atis", grade: 11, level: 2,
    aile: "atis-iki-gecis", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "s", answer: "t1 + d / 2", decimals: 2,
        text: L3("Cismin atıldığı andan itibaren en yüksek noktaya ulaşması için geçen süreyi bulunuz.", "Find the time from the launch until the object reaches its highest point.", "Bestimme die Zeit vom Abwurf bis zum höchsten Punkt."),
        partial: [{ points: 1, text: L3("Çıkış–iniş simetrisini kullanır (tepe, iki geçişin ortasındadır).", "Uses the rise–fall symmetry (the top lies midway between the two passages).", "Nutzt die Symmetrie von Aufstieg und Abstieg (der Scheitel liegt in der Mitte der beiden Durchgänge).") }],
        solution: L3("t_tepe = (t₁ + t₂) / 2 = ({t1} + {t2}) / 2 = {=t1+d/2:2} s", "t_top = (t₁ + t₂) / 2 = ({t1} + {t2}) / 2 = {=t1+d/2:2} s", "t_Scheitel = (t₁ + t₂) / 2 = ({t1} + {t2}) / 2 = {=t1+d/2:2} s") },
      { kind: "number", points: 2, unit: "m/s", answer: "g * (t1 + d / 2)", decimals: 2,
        text: L3("İlk hızın (eğik atışta ilk hızın düşey bileşeninin) büyüklüğünü bulunuz.", "Find the magnitude of the initial velocity (for an oblique throw: of its vertical component).", "Bestimme den Betrag der Anfangsgeschwindigkeit (beim schrägen Wurf: ihrer vertikalen Komponente)."),
        partial: [{ points: 1, text: L3("Tepede düşey hızın sıfır olduğunu yazar: v₀ = g·t_tepe.", "States that the vertical velocity is zero at the top: v₀ = g·t_top.", "Gibt an, dass die vertikale Geschwindigkeit im Scheitel null ist: v₀ = g·t_Scheitel.") }],
        solution: L3("v₀ = g·t_tepe = {g} · {=t1+d/2:2} = {=g*(t1+d/2):2} m/s", "v₀ = g·t_top = {g} · {=t1+d/2:2} = {=g*(t1+d/2):2} m/s", "v₀ = g·t_Scheitel = {g} · {=t1+d/2:2} = {=g*(t1+d/2):2} m/s") },
      { kind: "number", points: 3, unit: "m", answer: "g / 2 * t1 * (t1 + d)", decimals: 2,
        text: L3("Geçişlerin ölçüldüğü P seviyesi, atış noktasının kaç m üstündedir?", "How many metres above the launch point is the level P at which the passages were recorded?", "Wie viele Meter über dem Abwurfpunkt liegt die Höhe P, bei der die Durchgänge gemessen wurden?"),
        partial: [{ points: 1, text: L3("h = v₀·t₁ − ½·g·t₁² bağıntısını kurar.", "Sets up h = v₀·t₁ − ½·g·t₁².", "Stellt h = v₀·t₁ − ½·g·t₁² auf.") }, { points: 1, text: L3("Önceki maddedeki v₀ değerini yerine koyar.", "Substitutes v₀ from the previous part.", "Setzt v₀ aus dem vorherigen Teil ein.") }],
        solution: L3("h = v₀·t₁ − ½·g·t₁² = {=g*(t1+d/2):2}·{t1} − ½·{g}·{t1}² = {=g/2*t1*(t1+d):2} m", "h = v₀·t₁ − ½·g·t₁² = {=g*(t1+d/2):2}·{t1} − ½·{g}·{t1}² = {=g/2*t1*(t1+d):2} m", "h = v₀·t₁ − ½·g·t₁² = {=g*(t1+d/2):2}·{t1} − ½·{g}·{t1}² = {=g/2*t1*(t1+d):2} m") },
      { kind: "number", points: 3, unit: "m", answer: "g / 2 * (t1 + d / 2) ^ 2", decimals: 2,
        text: L3("Cismin atış noktasına göre ulaştığı en büyük yükseklik kaç m'dir?", "What is the greatest height the object reaches above the launch point, in m?", "Welche größte Höhe über dem Abwurfpunkt erreicht der Körper, in m?"),
        partial: [{ points: 1, text: L3("H = v₀² / (2g) ya da H = ½·g·t_tepe² bağıntısını yazar.", "Writes H = v₀² / (2g) or H = ½·g·t_top².", "Schreibt H = v₀² / (2g) oder H = ½·g·t_Scheitel².") }],
        solution: L3("H = ½·g·t_tepe² = ½ · {g} · {=t1+d/2:2}² = {=g/2*(t1+d/2)^2:2} m", "H = ½·g·t_top² = ½ · {g} · {=t1+d/2:2}² = {=g/2*(t1+d/2)^2:2} m", "H = ½·g·t_Scheitel² = ½ · {g} · {=t1+d/2:2}² = {=g/2*(t1+d/2)^2:2} m") },
      { kind: "select", points: 2,
        text: L3("P seviyesi {if:q == 0|tepe noktasına doğru yukarı kaydırılsaydı|aşağı, atış noktasına doğru kaydırılsaydı} iki geçiş arasındaki süre (t₂ − t₁) nasıl değişirdi?", "How would the time between the two passages (t₂ − t₁) change if the level P were moved {if:q == 0|up towards the top|down towards the launch point}?", "Wie würde sich die Zeit zwischen den beiden Durchgängen (t₂ − t₁) ändern, wenn die Höhe P {if:q == 0|nach oben zum Scheitel hin|nach unten zum Abwurfpunkt hin} verschoben würde?"),
        change: { before: "d", after: "if(q == 0, 2 * sqrt((g / 2 * (t1 + d / 2) ^ 2 - g / 2 * t1 * (t1 + d)) / g), 2 * sqrt(2 * (g / 2 * (t1 + d / 2) ^ 2 - g / 4 * t1 * (t1 + d)) / g))" },
        solution: L3("{if:q == 0|P tepeye yaklaştıkça cisim bu seviyenin üstünde daha az zaman geçirir; iki geçiş arasındaki süre azalır.|P aşağı indikçe cisim bu seviyenin üstünde daha çok zaman geçirir; iki geçiş arasındaki süre artar (en çok atış seviyesinde t₂ − t₁ = 2·t_tepe).}", "{if:q == 0|The closer P is to the top, the less time the object spends above it; the time between the passages decreases.|The lower P is, the more time the object spends above it; the time between the passages increases (largest at the launch level, t₂ − t₁ = 2·t_top).}", "{if:q == 0|Je näher P am Scheitel liegt, desto weniger Zeit verbringt der Körper darüber; die Zeit zwischen den Durchgängen nimmt ab.|Je tiefer P liegt, desto mehr Zeit verbringt der Körper darüber; die Zeit zwischen den Durchgängen nimmt zu (am größten in Abwurfhöhe, t₂ − t₁ = 2·t_Scheitel).}") },
      { kind: "text",
        text: L3("Bir arkadaşınız “Cismin P seviyesinden yükselirken geçişi ile inerken geçişi arasındaki süre, tepeye çıkış süresinin yarısı kadardır.” diyor. Bu görüşe katılıp katılmadığınızı, çıkış ve iniş hareketinin simetrisini kullanarak 1. ve 3. maddelerdeki sonuçlarınızla gerekçelendirerek açıklayınız.", "A classmate claims: “The time between passing level P on the way up and on the way down is half the time needed to reach the top.” Explain whether you agree, using the symmetry of the rise and the fall and your results from parts 1 and 3.", "Ein Mitschüler behauptet: „Die Zeit zwischen dem Durchgang durch die Höhe P beim Aufstieg und beim Abstieg ist halb so groß wie die Zeit bis zum Scheitel.“ Erkläre mit der Symmetrie von Aufstieg und Abstieg und mit deinen Ergebnissen aus den Teilen 1 und 3, ob du zustimmst."),
        model: L3("Katılmam. Hava direnci yokken ivme sabit (g) olduğundan çıkış ve iniş simetriktir: cisim tepeden P seviyesine eşit sürede gelir. Bu nedenle iki geçiş arasındaki süre t₂ − t₁ = {d} s'dir ve tepeye çıkış süresi {=t1+d/2:2} s'dir; ikisi arasında sabit bir yarı-oran yoktur. P seviyesi tepeye yaklaştıkça t₂ − t₁ küçülür, atış seviyesine indikçe t₂ − t₁ → 2·t_tepe olur. Yani oran P'nin yüksekliğine bağlıdır.", "I disagree. With no air resistance the acceleration is constant (g), so the rise and the fall are symmetric: the object takes equal times to go from the top to level P. Hence the time between the passages is t₂ − t₁ = {d} s while the time to the top is {=t1+d/2:2} s; there is no fixed ratio of one half. As P approaches the top, t₂ − t₁ shrinks; as it approaches the launch level, t₂ − t₁ → 2·t_top. So the ratio depends on the height of P.", "Ich stimme nicht zu. Ohne Luftwiderstand ist die Beschleunigung konstant (g), Aufstieg und Abstieg sind symmetrisch: der Körper braucht vom Scheitel bis zur Höhe P gleich lange. Die Zeit zwischen den Durchgängen beträgt t₂ − t₁ = {d} s, die Zeit bis zum Scheitel {=t1+d/2:2} s; ein festes Verhältnis von einem Halb gibt es nicht. Nähert sich P dem Scheitel, wird t₂ − t₁ kleiner; nähert sich P der Abwurfhöhe, geht t₂ − t₁ → 2·t_Scheitel. Das Verhältnis hängt also von der Höhe von P ab."),
        rubric: [
          { points: 1, text: L3("Görüşe katılmadığını belirtir.", "States that he/she disagrees.", "Gibt an, dass er/sie nicht zustimmt.") },
          { points: 1, text: L3("Çıkış–iniş simetrisini (sabit ivme) gerekçe olarak kullanır.", "Uses the rise–fall symmetry (constant acceleration) as the reason.", "Nutzt die Symmetrie von Aufstieg und Abstieg (konstante Beschleunigung) als Begründung.") },
          { points: 1, text: L3("Kendi sayılarıyla (t₂ − t₁ = {d} s, t_tepe = {=t1+d/2:2} s) oranın sabit olmadığını/P'ye bağlı olduğunu gösterir.", "Shows with his/her own numbers (t₂ − t₁ = {d} s, t_top = {=t1+d/2:2} s) that the ratio is not fixed and depends on P.", "Zeigt mit den eigenen Zahlen (t₂ − t₁ = {d} s, t_Scheitel = {=t1+d/2:2} s), dass das Verhältnis nicht fest ist und von P abhängt.") },
        ] },
    ],
    scenarios: [
      { // k1 voleybol topu, çatı penceresi
        vars: yzVars([1, 1.5, 2], [1, 2, 3], 10),
        where: "2 * t1 + d <= 6",
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "bina" }),
        text: X((w) => w("Bir voleybol topu yerden düşey yukarı atılıyor. Top, bir binanın penceresinin hizasından atıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Hava direncini ve g = {g} m/s² değerini kullanarak aşağıdaki soruları cevaplayınız.", "A volleyball is thrown vertically upwards from the ground. It passes the level of a building's window {t1} s after the throw on the way up and {t2} s after the throw on the way down. Ignoring air resistance and using g = {g} m/s², answer the following questions.", "Ein Volleyball wird vom Boden senkrecht nach oben geworfen. Er passiert die Höhe eines Fensters eines Gebäudes {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg. Beantworte die folgenden Fragen, ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k2 fıskiye ışık kapısı
        vars: yzVars([0.5, 1], [0.5, 1], 10),
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "kapi" }),
        text: X((w) => w("Bir fıskiyenin ağzından düşey yukarı fırlayan bir su damlası, ağızdan belli bir yükseklikteki ışık kapısından çıktıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Hava direncini önemsemeden ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "A water drop shot vertically upwards by a fountain nozzle passes a light gate at a certain height {t1} s after leaving the nozzle on the way up and {t2} s after leaving it on the way down. Ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Ein Wassertropfen, der aus einer Brunnendüse senkrecht nach oben schießt, passiert eine Lichtschranke in einer bestimmten Höhe {t1} s nach dem Verlassen der Düse beim Aufstieg und {t2} s nach dem Verlassen beim Abstieg. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s²."))
      },
      { // k3 eğik atış, yatay lazer
        vars: yzVars([0.5, 1, 1.5], [1, 2, 3], 10),
        figure: (v, f) => egikLazer(f, { t1: v.t1, t2: v.t2, ang: 53 }),
        text: X((w) => w("Bir spor salonunda yerden yatayla 53° açı yapacak biçimde atılan bir top, yere paralel gerilmiş bir lazer ışınını atıldıktan {t1} s ve {t2} s sonra kesiyor. Hava direncini önemsemeden ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız. (Düşey hareketi inceleyiniz.)", "In a sports hall a ball thrown from the floor at 53° above the horizontal cuts a laser beam stretched parallel to the floor {t1} s and {t2} s after the throw. Ignoring air resistance and taking g = {g} m/s², answer the following questions. (Analyse the vertical motion.)", "In einer Sporthalle unterbricht ein vom Boden unter 53° zur Waagerechten geworfener Ball einen parallel zum Boden gespannten Laserstrahl {t1} s und {t2} s nach dem Wurf. Beantworte die folgenden Fragen ohne Luftwiderstand und mit g = {g} m/s². (Untersuche die vertikale Bewegung.)"))
      },
      { // k4 Ay golf
        vars: yzVars([2, 3, 4], [2, 4, 6], 1.6),
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "direk", g: "g = " + f.n(1.6, 1) + " m/s²" }),
        text: X((w) => w("Ay yüzeyinde bir astronot golf topunu düşey yukarı vuruyor. Top, bayrak direğindeki bir işaretin hizasından vuruştan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Ay'daki çekim ivmesini g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "On the Moon an astronaut hits a golf ball vertically upwards. The ball passes a mark on a flagpole {t1} s after the stroke on the way up and {t2} s after the stroke on the way down. Taking the lunar gravitational acceleration as g = {g} m/s², answer the following questions.", "Auf dem Mond schlägt ein Astronaut einen Golfball senkrecht nach oben. Der Ball passiert eine Markierung an einer Fahnenstange {t1} s nach dem Schlag beim Aufstieg und {t2} s nach dem Schlag beim Abstieg. Beantworte die folgenden Fragen mit der Mondfallbeschleunigung g = {g} m/s²."))
      },
      { // k5 tren vagonu
        vars: yzVars([0.2, 0.3, 0.4], [0.2, 0.4, 0.6], 10),
        figure: (v, f) => dikey(f, { t1: v.t1, t2: v.t2, obj: "tren" }),
        text: X((w) => w("Düz raylarda sabit hızla giden bir tren vagonunda bir yolcu, topu düşey yukarı fırlatıyor. Top, vagondaki bagaj rafının hizasından atıldıktan {t1} s sonra yükselirken, {t2} s sonra inerken geçiyor. Yolcunun gözlemine göre, hava direncini önemsemeden ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "A passenger in a train carriage moving at constant speed on straight rails throws a ball vertically upwards. The ball passes the level of the luggage shelf {t1} s after the throw on the way up and {t2} s after the throw on the way down. From the passenger's point of view, ignoring air resistance and taking g = {g} m/s², answer the following questions.", "Ein Fahrgast in einem mit konstanter Geschwindigkeit auf geraden Schienen fahrenden Zugwagen wirft einen Ball senkrecht nach oben. Der Ball passiert die Höhe der Gepäckablage {t1} s nach dem Wurf beim Aufstieg und {t2} s nach dem Wurf beim Abstieg. Beantworte die folgenden Fragen aus Sicht des Fahrgasts, ohne Luftwiderstand und mit g = {g} m/s²."))
      },
    ],
  });

  // ---------- Aile "atis-hiz-yonu" (11 | atis): t anındaki hız vektörünün yönü (tan θ = |vᵧ|/vₓ), farklı atış türlerinde ----------
  // Model: vₓ sabit, vᵧ(t) = v₀ᵧ − g·t (yukarı +); yatay atışta v₀ᵧ = 0, aşağı atışta v₀ᵧ < 0.
  // hızı vektörlü yörünge şeması (ölçekli): o: {vx, vy0 (yukarı +), g, T (yere varış süresi), t (an), h0 (kule yüksekliği m; atış noktasının yerden yüksekliği), et (an etiketi)}
  function hizFig(f, o) {
    const vy0 = o.vy0, T = o.T, g = o.g, h0 = o.h0 || 0, Rm = o.vx * T, peak = vy0 > 0 ? vy0 * vy0 / (2 * g) : 0;
    const s = Math.min(210 / Rm, 92 / Math.max(h0 + peak, 1e-9)), ang = Math.atan2(vy0, o.vx) * 180 / Math.PI;
    const fig = f.svg(340, 184), yb = 138, Rs = s * Rm, h0s = s * h0, ta = Math.tan(ang * Math.PI / 180), c = h0s + Rs * ta, u = o.t / T;
    const sl = Math.abs((-Rs * ta + 2 * c * u) / Rs), yp = yb - h0s - Rs * ta * u + c * u * u;
    const K = Math.max(16, Math.min(34, (yb + 28 - yp) / Math.max(sl, 0.05)));
    const sg = (-Rs * ta + 2 * c * u) / Rs, tipX = 56 + Rs * u + K, tipY = yp + K * sg;
    fig.add(f.atisYorungesi({ x0: 56, yb, R: Rs, aci: ang, h0: h0s, K, masa: o.masa, vek: [{ t: u, tur: "bilesen", etx: "vₓ", ety: "vᵧ" }] }),
      ((tipY > yb + 10 || (sg >= 0 && sg < 0.9)) ? f.text(tipX + 9, tipY > yb + 10 ? tipY + 3 : Math.min(tipY + 3, yb - 9), "v", { a: "start", cls: "b", halo: true }) : f.text(tipX - K / 2 + 15 * (K * sg) / Math.hypot(K, K * sg), yp + K * sg / 2 - 15 * K / Math.hypot(K, K * sg) + 5, "v", { a: "middle", cls: "b", halo: true })),
      o.etNokta ? f.text(56 + Rs * u + 12, yp - 16, o.et, { a: "start", cls: "b", halo: true }) : f.text(330, 14, o.et, { a: "end", cls: "b", halo: true }));
    if (o.g10 === false) fig.add(f.text(330, 32, "g = " + o.gEt, { a: "end", cls: "mut", halo: true }));
    return fig;
  }
  const tn = (a, b) => `abs(${a}) / ${b}`;
  QB.add({
    id: "fiz11-atis-hiz-yonu-tan", subject: "fizik", topic: "atis", grade: 11, level: 1,
    aile: "atis-hiz-yonu",
    unit: "", decimals: 2,
    scenarios: [
      { // k1 yatay atış: kayalıktan taş, t anında
        vars: { hh: { values: [45, 80, 125] }, v0: { values: [10, 20, 40] }, t: { values: [1, 2, 3, 4] } },
        where: [...DW("10 * t / v0", ["v0 / (10 * t)", "t / v0", "10 * t * v0", "10 * t / (v0 + 10 * t)"]), "5 * t * t < hh"],
        answer: "10 * t / v0",
        distractors: ["v0 / (10 * t)", "t / v0", "10 * t * v0", "10 * t / (v0 + 10 * t)"],
        figure: (v, f) => hizFig(f, { vx: v.v0, vy0: 0, g: 10, T: Math.sqrt(v.hh / 5), t: v.t, h0: v.hh, et: "t = " + f.$("t") + " s" }),
        text: X((w) => w("{hh} m yüksekliğindeki bir kayalığın ucundan yatay doğrultuda {v0} m/s süratle atılan bir taşın, atıldıktan {t} s sonraki hız vektörünün yatayla yaptığı açının tanjantı kaçtır? (g = 10 m/s²; hava direnci önemsizdir; taş bu sürede henüz yere çarpmamıştır.)",
          "A stone is thrown horizontally at {v0} m/s from the edge of a {hh} m high cliff. What is the tangent of the angle that its velocity vector makes with the horizontal {t} s after the throw? (g = 10 m/s²; ignore air resistance; the stone has not yet hit the ground.)",
          "Ein Stein wird von der Kante einer {hh} m hohen Klippe mit {v0} m/s waagerecht geworfen. Wie groß ist der Tangens des Winkels, den sein Geschwindigkeitsvektor {t} s nach dem Wurf mit der Waagerechten bildet? (g = 10 m/s²; Luftwiderstand vernachlässigen; der Stein ist noch nicht am Boden.)")),
        steps: X((w) => [
          w("Yatay hız sabit: vₓ = {v0} m/s. Düşey hız serbest düşme gibi: vᵧ = g·t = 10 · {t} = {=10*t} m/s.", "The horizontal velocity is constant: vₓ = {v0} m/s. The vertical velocity is that of free fall: vᵧ = g·t = 10 · {t} = {=10*t} m/s.", "Die horizontale Geschwindigkeit ist konstant: vₓ = {v0} m/s. Die vertikale ist die des freien Falls: vᵧ = g·t = 10 · {t} = {=10*t} m/s."),
          w("tan θ = vᵧ / vₓ = {=10*t} / {v0} = {=10*t/v0:2}.", "tan θ = vᵧ / vₓ = {=10*t} / {v0} = {=10*t/v0:2}.", "tan θ = vᵧ / vₓ = {=10*t} / {v0} = {=10*t/v0:2}."),
        ]),
      },
      { // k2 eğik atış: yerden, yükselirken ya da alçalırken
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", vx: "pick(s, 40, 30)", vy0: "pick(s, 30, 40)", t: { values: [1, 2, 5, 6, 7] } },
        where: [...DW("abs(vy0 - 10 * t) / vx", ["abs(vy0 - 10 * t) / vy0", "vy0 / vx", "(vy0 + 10 * t) / vx", "abs(vy0 - 10 * t) / 50"]), "abs(vy0 - 10 * t) > 0", "t < 2 * vy0 / 10"],
        answer: "abs(vy0 - 10 * t) / vx",
        distractors: ["abs(vy0 - 10 * t) / vy0", "vy0 / vx", "(vy0 + 10 * t) / vx", "abs(vy0 - 10 * t) / 50"],
        figure: (v, f) => hizFig(f, { vx: v.vx, vy0: v.vy0, g: 10, T: 2 * v.vy0 / 10, t: v.t, et: "t = " + f.$("t") + " s" }),
        text: X((w) => w("Yerden yatayla {ang}° açı yapacak biçimde 50 m/s süratle atılan bir topun, atıldıktan {t} s sonraki hız vektörünün yatayla yaptığı (dar) açının tanjantı kaçtır? (g = 10 m/s²; sin 37° = 0,6, sin 53° = 0,8; hava direnci önemsizdir; top bu sürede henüz yere düşmemiştir.)",
          "A ball is thrown from the ground at 50 m/s at {ang}° above the horizontal. What is the tangent of the (acute) angle that its velocity vector makes with the horizontal {t} s after the throw? (g = 10 m/s²; sin 37° = 0.6, sin 53° = 0.8; ignore air resistance; the ball has not yet landed.)",
          "Ein Ball wird vom Boden mit 50 m/s unter {ang}° zur Waagerechten geworfen. Wie groß ist der Tangens des (spitzen) Winkels, den sein Geschwindigkeitsvektor {t} s nach dem Wurf mit der Waagerechten bildet? (g = 10 m/s²; sin 37° = 0,6, sin 53° = 0,8; Luftwiderstand vernachlässigen; der Ball ist noch nicht gelandet.)")),
        steps: X((w) => [
          w("Bileşenler: vₓ = {vx} m/s (sabit), v₀ᵧ = {vy0} m/s. t anında vᵧ = v₀ᵧ − g·t = {vy0} − 10 · {t} = {=vy0-10*t} m/s.", "Components: vₓ = {vx} m/s (constant), v₀ᵧ = {vy0} m/s. At time t: vᵧ = v₀ᵧ − g·t = {vy0} − 10 · {t} = {=vy0-10*t} m/s.", "Komponenten: vₓ = {vx} m/s (konstant), v₀ᵧ = {vy0} m/s. Zur Zeit t: vᵧ = v₀ᵧ − g·t = {vy0} − 10 · {t} = {=vy0-10*t} m/s."),
          w("Açının tanjantı büyüklüklerin oranıdır: tan θ = |vᵧ| / vₓ = {=abs(vy0-10*t)} / {vx} = {=abs(vy0-10*t)/vx:2}.", "The tangent is the ratio of the magnitudes: tan θ = |vᵧ| / vₓ = {=abs(vy0-10*t)} / {vx} = {=abs(vy0-10*t)/vx:2}.", "Der Tangens ist das Verhältnis der Beträge: tan θ = |vᵧ| / vₓ = {=abs(vy0-10*t)} / {vx} = {=abs(vy0-10*t)/vx:2}."),
        ]),
      },
      { // k3 kuleden aşağı doğru atış
        vars: { s: { values: [1, 2] }, ang: "pick(s, 37, 53)", vx: "pick(s, 40, 30)", vyd: "pick(s, 30, 40)", T: { values: [2, 3, 4] }, t: { values: [1, 2, 3] }, hh: "vyd * T + 5 * T * T" },
        where: [...DW("(vyd + 10 * t) / vx", ["vyd / vx", "10 * t / vx", "(vyd + 10 * t) / 50", "abs(vyd - 10 * t) / vx"]), "t < T"],
        answer: "(vyd + 10 * t) / vx",
        distractors: ["vyd / vx", "10 * t / vx", "(vyd + 10 * t) / 50", "abs(vyd - 10 * t) / vx"],
        figure: (v, f) => hizFig(f, { vx: v.vx, vy0: -v.vyd, g: 10, T: v.T, t: v.t, h0: v.hh, et: "t = " + f.$("t") + " s" }),
        text: X((w) => w("{hh} m yüksekliğindeki bir kulenin tepesinden bir taş, yatayın {ang}° altında aşağı doğru 50 m/s süratle atılıyor. Taşın atıldıktan {t} s sonraki hız vektörünün yatayla yaptığı açının tanjantı kaçtır? (g = 10 m/s²; sin 37° = 0,6, sin 53° = 0,8; hava direnci önemsizdir; taş bu sürede henüz yere çarpmamıştır.)",
          "A stone is thrown from the top of a {hh} m high tower downwards at {ang}° below the horizontal at 50 m/s. What is the tangent of the angle that its velocity vector makes with the horizontal {t} s after the throw? (g = 10 m/s²; sin 37° = 0.6, sin 53° = 0.8; ignore air resistance; the stone has not yet hit the ground.)",
          "Von der Spitze eines {hh} m hohen Turms wird ein Stein mit 50 m/s unter {ang}° unter der Waagerechten nach unten geworfen. Wie groß ist der Tangens des Winkels, den sein Geschwindigkeitsvektor {t} s nach dem Wurf mit der Waagerechten bildet? (g = 10 m/s²; sin 37° = 0,6, sin 53° = 0,8; Luftwiderstand vernachlässigen; der Stein ist noch nicht am Boden.)")),
        steps: X((w) => [
          w("Bileşenler: vₓ = {vx} m/s (sabit), ilk düşey hız aşağı yönde {vyd} m/s. Düşey hız aşağı doğru artar: vᵧ = {vyd} + 10 · {t} = {=vyd+10*t} m/s.", "Components: vₓ = {vx} m/s (constant), initial vertical velocity {vyd} m/s downwards. The downward vertical velocity grows: vᵧ = {vyd} + 10 · {t} = {=vyd+10*t} m/s.", "Komponenten: vₓ = {vx} m/s (konstant), vertikale Anfangsgeschwindigkeit {vyd} m/s nach unten. Die nach unten gerichtete vertikale Geschwindigkeit wächst: vᵧ = {vyd} + 10 · {t} = {=vyd+10*t} m/s."),
          w("tan θ = vᵧ / vₓ = {=vyd+10*t} / {vx} = {=(vyd+10*t)/vx:2}.", "tan θ = vᵧ / vₓ = {=vyd+10*t} / {vx} = {=(vyd+10*t)/vx:2}.", "tan θ = vᵧ / vₓ = {=vyd+10*t} / {vx} = {=(vyd+10*t)/vx:2}."),
        ]),
      },
      { // k4 baraj savağı: yere çarpma anı (yükseklikten)
        vars: { h: { values: [20, 45, 80] }, v0: { values: [10, 20, 30, 40] } },
        where: DW("sqrt(20 * h) / v0", ["v0 / sqrt(20 * h)", "sqrt(10 * h) / v0", "h / v0", "2 * sqrt(20 * h) / v0"]),
        answer: "sqrt(20 * h) / v0",
        distractors: ["v0 / sqrt(20 * h)", "sqrt(10 * h) / v0", "h / v0", "2 * sqrt(20 * h) / v0"],
        figure: (v, f) => hizFig(f, { vx: v.v0, vy0: 0, g: 10, T: Math.sqrt(v.h / 5), t: Math.sqrt(v.h / 5) * 0.93, h0: v.h, et: FC(f, "yere çarpma anı", "moment of impact", "Aufprallmoment"), etNokta: true }),
        text: X((w) => w("Bir barajın savağından {v0} m/s süratle yatay olarak fışkıran su, savağın {h} m altındaki yatay zemine çarpıyor. Suyun zemine çarptığı andaki hız vektörünün yatayla yaptığı açının tanjantı kaçtır? (g = 10 m/s²; hava direnci önemsizdir.)",
          "Water shoots horizontally at {v0} m/s from a dam's spillway and hits level ground {h} m below the spillway. What is the tangent of the angle that the water's velocity vector makes with the horizontal at the moment it hits the ground? (g = 10 m/s²; ignore air resistance.)",
          "Wasser schießt mit {v0} m/s waagerecht aus dem Überlauf einer Staumauer und trifft auf ebenen Boden {h} m unterhalb des Überlaufs. Wie groß ist der Tangens des Winkels, den der Geschwindigkeitsvektor des Wassers im Moment des Aufpralls mit der Waagerechten bildet? (g = 10 m/s²; Luftwiderstand vernachlässigen.)")),
        steps: X((w) => [
          w("Düşme süresi: h = ½·g·t² → t = √(2h / g) = √({=2*h/10:2}) = {=sqrt(h/5):2} s; çarpmada vᵧ = g·t = {=10*sqrt(h/5):2} m/s.", "Fall time: h = ½·g·t² → t = √(2h / g) = √({=2*h/10:2}) = {=sqrt(h/5):2} s; at impact vᵧ = g·t = {=10*sqrt(h/5):2} m/s.", "Fallzeit: h = ½·g·t² → t = √(2h / g) = √({=2*h/10:2}) = {=sqrt(h/5):2} s; beim Aufprall vᵧ = g·t = {=10*sqrt(h/5):2} m/s."),
          w("tan θ = vᵧ / vₓ = {=sqrt(20*h):2} / {v0} = {=sqrt(20*h)/v0:2}.", "tan θ = vᵧ / vₓ = {=sqrt(20*h):2} / {v0} = {=sqrt(20*h)/v0:2}.", "tan θ = vᵧ / vₓ = {=sqrt(20*h):2} / {v0} = {=sqrt(20*h)/v0:2}."),
        ]),
      },
      { // k5 Ay yüzeyi: yatay atış, g = 1,6
        vars: { v0: { values: [8, 16] }, t: { values: [2.5, 5, 7.5] }, hh: { values: [80] } },
        where: DW("1.6 * t / v0", ["10 * t / v0", "v0 / (1.6 * t)", "1.6 * t * v0", "t / v0"]),
        answer: "1.6 * t / v0",
        distractors: ["10 * t / v0", "v0 / (1.6 * t)", "1.6 * t * v0", "t / v0"],
        figure: (v, f) => hizFig(f, { vx: v.v0, vy0: 0, g: 1.6, T: 10, t: v.t, h0: v.hh, et: "t = " + f.$("t") + " s", g10: false, gEt: f.n(1.6, 1) + " m/s²" }),
        text: X((w) => w("Ay yüzeyinde (g ≈ 1,6 m/s²), {hh} m yüksekliğindeki bir tepenin kenarından bir astronot, küçük bir taşı yatay doğrultuda {v0} m/s süratle fırlatıyor. Taşın atıldıktan {t} s sonraki hız vektörünün yatayla yaptığı açının tanjantı kaçtır? (Atmosfer yoktur; taş bu sürede henüz yere çarpmamıştır.)",
          "On the Moon's surface (g ≈ 1.6 m/s²) an astronaut throws a small stone horizontally at {v0} m/s from the edge of a {hh} m high hill. What is the tangent of the angle that the stone's velocity vector makes with the horizontal {t} s after the throw? (No atmosphere; the stone has not yet hit the ground.)",
          "Auf der Mondoberfläche (g ≈ 1,6 m/s²) wirft ein Astronaut von der Kante eines {hh} m hohen Hügels einen kleinen Stein mit {v0} m/s waagerecht. Wie groß ist der Tangens des Winkels, den der Geschwindigkeitsvektor des Steins {t} s nach dem Wurf mit der Waagerechten bildet? (Keine Atmosphäre; der Stein ist noch nicht am Boden.)")),
        steps: X((w) => [
          w("Ay'daki çekim ivmesiyle: vᵧ = g·t = 1,6 · {t} = {=1.6*t:2} m/s; yatay hız sabit: vₓ = {v0} m/s.", "With the lunar gravitational acceleration: vᵧ = g·t = 1.6 · {t} = {=1.6*t:2} m/s; the horizontal velocity is constant: vₓ = {v0} m/s.", "Mit der Mondfallbeschleunigung: vᵧ = g·t = 1,6 · {t} = {=1.6*t:2} m/s; die horizontale Geschwindigkeit ist konstant: vₓ = {v0} m/s."),
          w("tan θ = {=1.6*t:2} / {v0} = {=1.6*t/v0:2}.", "tan θ = {=1.6*t:2} / {v0} = {=1.6*t/v0:2}.", "tan θ = {=1.6*t:2} / {v0} = {=1.6*t/v0:2}."),
        ]),
      },
    ],
  });

  // ---------- açık uçlu: t anındaki hız bileşenleri, sürat, yön ve gerekçe ----------
  QB.add({
    id: "yazili-atis-hiz-yonu", subject: "fizik", topic: "atis", grade: 11, level: 2,
    aile: "atis-hiz-yonu", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "m/s", answer: "vx", decimals: 2,
        text: L3("t anında hız vektörünün yatay bileşeninin büyüklüğü kaç m/s'dir?", "What is the magnitude of the horizontal component of the velocity vector at time t, in m/s?", "Wie groß ist der Betrag der horizontalen Komponente des Geschwindigkeitsvektors zur Zeit t, in m/s?"),
        partial: [{ points: 1, text: L3("Yatay doğrultuda ivme olmadığını (hava direnci yok) belirtir.", "States that there is no horizontal acceleration (no air resistance).", "Stellt fest, dass es keine horizontale Beschleunigung gibt (kein Luftwiderstand).") }],
        solution: L3("Yatayda net kuvvet yoktur; vₓ sabittir: vₓ = {vx} m/s", "There is no net horizontal force; vₓ is constant: vₓ = {vx} m/s", "Horizontal wirkt keine Nettokraft; vₓ ist konstant: vₓ = {vx} m/s") },
      { kind: "number", points: 2, unit: "m/s", answer: "abs(vy0 - g * t)", decimals: 2,
        text: L3("t anında hız vektörünün düşey bileşeninin büyüklüğü kaç m/s'dir?", "What is the magnitude of the vertical component of the velocity vector at time t, in m/s?", "Wie groß ist der Betrag der vertikalen Komponente des Geschwindigkeitsvektors zur Zeit t, in m/s?"),
        partial: [{ points: 1, text: L3("vᵧ = v₀ᵧ − g·t bağıntısını (yönlere dikkat ederek) yazar.", "Writes vᵧ = v₀ᵧ − g·t (taking care of the directions).", "Schreibt vᵧ = v₀ᵧ − g·t (unter Beachtung der Richtungen).") }],
        solution: L3("vᵧ = v₀ᵧ − g·t = {vy0} − {g}·{t} = {=vy0-g*t:2} m/s (işaret yönü gösterir) → büyüklük {=abs(vy0-g*t):2} m/s", "vᵧ = v₀ᵧ − g·t = {vy0} − {g}·{t} = {=vy0-g*t:2} m/s (the sign gives the direction) → magnitude {=abs(vy0-g*t):2} m/s", "vᵧ = v₀ᵧ − g·t = {vy0} − {g}·{t} = {=vy0-g*t:2} m/s (das Vorzeichen gibt die Richtung an) → Betrag {=abs(vy0-g*t):2} m/s") },
      { kind: "number", points: 2, unit: "m/s", answer: "sqrt(vx * vx + (vy0 - g * t) ^ 2)", decimals: 2,
        text: L3("t anında cismin sürati kaç m/s'dir?", "What is the speed of the object at time t, in m/s?", "Wie groß ist die Geschwindigkeit des Körpers zur Zeit t, in m/s?"),
        partial: [{ points: 1, text: L3("v = √(vₓ² + vᵧ²) bağıntısını yazar.", "Writes v = √(vₓ² + vᵧ²).", "Schreibt v = √(vₓ² + vᵧ²).") }],
        solution: L3("v = √(vₓ² + vᵧ²) = √({vx}² + {=abs(vy0-g*t):2}²) = {=sqrt(vx*vx+(vy0-g*t)^2):2} m/s", "v = √(vₓ² + vᵧ²) = √({vx}² + {=abs(vy0-g*t):2}²) = {=sqrt(vx*vx+(vy0-g*t)^2):2} m/s", "v = √(vₓ² + vᵧ²) = √({vx}² + {=abs(vy0-g*t):2}²) = {=sqrt(vx*vx+(vy0-g*t)^2):2} m/s") },
      { kind: "number", points: 2, unit: "", answer: "abs(vy0 - g * t) / vx", decimals: 2,
        text: L3("t anında hız vektörünün yatayla yaptığı (dar) açının tanjantı kaçtır?", "What is the tangent of the (acute) angle that the velocity vector makes with the horizontal at time t?", "Wie groß ist der Tangens des (spitzen) Winkels, den der Geschwindigkeitsvektor zur Zeit t mit der Waagerechten bildet?"),
        partial: [{ points: 1, text: L3("tan θ = |vᵧ| / vₓ bağıntısını yazar.", "Writes tan θ = |vᵧ| / vₓ.", "Schreibt tan θ = |vᵧ| / vₓ.") }],
        solution: L3("tan θ = |vᵧ| / vₓ = {=abs(vy0-g*t):2} / {vx} = {=abs(vy0-g*t)/vx:2}", "tan θ = |vᵧ| / vₓ = {=abs(vy0-g*t):2} / {vx} = {=abs(vy0-g*t)/vx:2}", "tan θ = |vᵧ| / vₓ = {=abs(vy0-g*t):2} / {vx} = {=abs(vy0-g*t)/vx:2}") },
      { kind: "select", points: 1,
        text: L3("Cisim 1 s daha uçsaydı (yere çarpmadan), hız vektörünün yatayla yaptığı açının tanjantı nasıl değişirdi?", "If the object flew one second longer (without hitting the ground), how would the tangent of the angle between the velocity vector and the horizontal change?", "Wie würde sich der Tangens des Winkels zwischen Geschwindigkeitsvektor und Waagerechter ändern, wenn der Körper (ohne Aufprall) eine Sekunde länger flöge?"),
        change: { before: "abs(vy0 - g * t) / vx", after: "abs(vy0 - g * (t + 1)) / vx" },
        solution: L3("Yatay hız sabit kalırken düşey hızın büyüklüğü artmaya devam eder (alçalan cisimde); bu yüzden tan θ artar.", "While the horizontal velocity stays constant, the magnitude of the vertical velocity keeps growing (for a descending object), so tan θ increases.", "Während die horizontale Geschwindigkeit konstant bleibt, wächst der Betrag der vertikalen Geschwindigkeit weiter (beim fallenden Körper); deshalb nimmt tan θ zu.") },
      { kind: "text",
        text: L3("Bir arkadaşınız “Cisim aşağı doğru hızlandıkça yatay hızı da artar; bu yüzden hız vektörü giderek daha dik olur.” diyor. Bu görüşün doğru ve yanlış yanlarını, 1. ve 2. maddelerdeki sonuçlarınızı kullanarak açıklayınız.", "A classmate says: “As the object speeds up downwards, its horizontal velocity increases too, which is why the velocity vector gets steeper.” Explain which parts of this are right and which are wrong, using your results from parts 1 and 2.", "Ein Mitschüler sagt: „Während der Körper nach unten schneller wird, nimmt auch seine horizontale Geschwindigkeit zu, deshalb wird der Geschwindigkeitsvektor immer steiler.“ Erkläre mit deinen Ergebnissen aus den Teilen 1 und 2, was daran richtig und was falsch ist."),
        model: L3("Vektörün giderek dikleşmesi doğrudur, ama gerekçe yanlıştır. Yatay hız artmaz: hava direnci yokken yatayda kuvvet olmadığından vₓ = {vx} m/s sabit kalır. Dikleşme düşey bileşenin büyüklüğünün aşağı yönde artmasından gelir (t anında {=abs(vy0-g*t):2} m/s). Oran |vᵧ| / vₓ büyüdüğü için tan θ = {=abs(vy0-g*t)/vx:2} değeri artar; sürat ise √(vₓ² + vᵧ²) = {=sqrt(vx*vx+(vy0-g*t)^2):2} m/s olarak artar.", "The vector does get steeper, but the reason is wrong. The horizontal velocity does not increase: with no air resistance there is no horizontal force, so vₓ = {vx} m/s stays constant. The steepening comes from the magnitude of the vertical component growing downwards ({=abs(vy0-g*t):2} m/s at time t). Because the ratio |vᵧ| / vₓ grows, tan θ = {=abs(vy0-g*t)/vx:2} increases; the speed √(vₓ² + vᵧ²) = {=sqrt(vx*vx+(vy0-g*t)^2):2} m/s increases as well.", "Der Vektor wird zwar steiler, aber die Begründung ist falsch. Die horizontale Geschwindigkeit nimmt nicht zu: ohne Luftwiderstand gibt es keine horizontale Kraft, vₓ = {vx} m/s bleibt konstant. Das Steilerwerden kommt vom Wachsen des Betrags der vertikalen Komponente nach unten ({=abs(vy0-g*t):2} m/s zur Zeit t). Da das Verhältnis |vᵧ| / vₓ wächst, nimmt tan θ = {=abs(vy0-g*t)/vx:2} zu; auch der Betrag √(vₓ² + vᵧ²) = {=sqrt(vx*vx+(vy0-g*t)^2):2} m/s wächst."),
        rubric: [
          { points: 1, text: L3("Dikleşmenin doğru, yatay hızın artması gerekçesinin yanlış olduğunu belirtir.", "States that the steepening is right but the claim of increasing horizontal velocity is wrong.", "Stellt fest, dass das Steilerwerden stimmt, die Behauptung einer zunehmenden Horizontalgeschwindigkeit aber falsch ist.") },
          { points: 1, text: L3("Yatay hızın sabit kaldığını (yatayda kuvvet yok) gerekçelendirir.", "Justifies that the horizontal velocity stays constant (no horizontal force).", "Begründet, dass die horizontale Geschwindigkeit konstant bleibt (keine horizontale Kraft).") },
          { points: 1, text: L3("Dikleşmeyi düşey bileşenin artmasıyla (tan θ = |vᵧ| / vₓ) açıklar.", "Explains the steepening by the growing vertical component (tan θ = |vᵧ| / vₓ).", "Erklärt das Steilerwerden durch die wachsende vertikale Komponente (tan θ = |vᵧ| / vₓ).") },
        ] },
    ],
    scenarios: [
      { // k1 kayalıktan taş
        vars: { vx: { values: [10, 20, 30] }, vy0: { values: [0] }, g: { values: [10] }, t: { values: [2, 3] }, hh: { values: [80, 125] } },
        figure: (v, f) => hizFig(f, { vx: v.vx, vy0: 0, g: 10, T: Math.sqrt(v.hh / 5), t: v.t, h0: v.hh, et: "t = " + f.$("t") + " s" }),
        text: X((w) => w("{hh} m yüksekliğindeki bir kayalığın ucundan yatay doğrultuda {vx} m/s süratle bir taş atılıyor. Atıldıktan t = {t} s sonraki hareketi (g = {g} m/s², hava direnci yok) inceleyerek aşağıdaki soruları cevaplayınız.", "A stone is thrown horizontally at {vx} m/s from the edge of a {hh} m high cliff. Examine its motion at t = {t} s after the throw (g = {g} m/s², no air resistance) and answer the following questions.", "Von der Kante einer {hh} m hohen Klippe wird ein Stein mit {vx} m/s waagerecht geworfen. Untersuche seine Bewegung zur Zeit t = {t} s nach dem Wurf (g = {g} m/s², kein Luftwiderstand) und beantworte die folgenden Fragen.")),
      },
      { // k2 eğik atış, tepeden sonra
        vars: { vx: { values: [40] }, vy0: { values: [30] }, g: { values: [10] }, t: { values: [5, 6] } },
        figure: (v, f) => hizFig(f, { vx: 40, vy0: 30, g: 10, T: 6, t: v.t, et: "t = " + f.$("t") + " s" }),
        text: X((w) => w("Yerden yatayla 37° açıyla 50 m/s süratle bir top atılıyor (vₓ = {vx} m/s, v₀ᵧ = {vy0} m/s). Topun tepe noktasını geçtikten sonra, atıldıktan t = {t} s sonraki hareketini (g = {g} m/s², hava direnci yok) inceleyerek aşağıdaki soruları cevaplayınız.", "A ball is thrown from the ground at 50 m/s at 37° above the horizontal (vₓ = {vx} m/s, v₀ᵧ = {vy0} m/s). Examine its motion at t = {t} s after the throw, after it has passed the top (g = {g} m/s², no air resistance), and answer the following questions.", "Ein Ball wird vom Boden mit 50 m/s unter 37° zur Waagerechten geworfen (vₓ = {vx} m/s, v₀ᵧ = {vy0} m/s). Untersuche seine Bewegung zur Zeit t = {t} s nach dem Wurf, nachdem er den Scheitel passiert hat (g = {g} m/s², kein Luftwiderstand), und beantworte die folgenden Fragen.")),
      },
      { // k3 kuleden aşağı atış
        vars: { vx: { values: [30, 40] }, vy0: { values: [-30, -40] }, g: { values: [10] }, t: { values: [1, 2] } },
        where: "(vx == 40 and vy0 == -30) or (vx == 30 and vy0 == -40)",
        figure: (v, f) => hizFig(f, { vx: v.vx, vy0: v.vy0, g: 10, T: 3, t: v.t, h0: -v.vy0 * 3 + 45, et: "t = " + f.$("t") + " s" }),
        text: X((w) => w("Bir kulenin tepesinden bir taş, yatayın altında aşağı doğru 50 m/s süratle atılıyor (vₓ = {vx} m/s, düşey bileşen aşağı yönde {=abs(vy0)} m/s). Atıldıktan t = {t} s sonraki hareketini (g = {g} m/s², hava direnci yok; taş henüz yere çarpmamıştır) inceleyerek aşağıdaki soruları cevaplayınız.", "A stone is thrown from the top of a tower downwards at 50 m/s below the horizontal (vₓ = {vx} m/s, vertical component {=abs(vy0)} m/s downwards). Examine its motion at t = {t} s after the throw (g = {g} m/s², no air resistance; the stone has not yet hit the ground) and answer the following questions.", "Von der Spitze eines Turms wird ein Stein mit 50 m/s unter der Waagerechten nach unten geworfen (vₓ = {vx} m/s, vertikale Komponente {=abs(vy0)} m/s nach unten). Untersuche seine Bewegung zur Zeit t = {t} s nach dem Wurf (g = {g} m/s², kein Luftwiderstand; der Stein ist noch nicht am Boden) und beantworte die folgenden Fragen.")),
      },
      { // k4 Ay yatay atışı
        vars: { vx: { values: [8, 16] }, vy0: { values: [0] }, g: { values: [1.6] }, t: { values: [5, 7.5] } },
        figure: (v, f) => hizFig(f, { vx: v.vx, vy0: 0, g: 1.6, T: 10, t: v.t, h0: 80, et: "t = " + f.$("t") + " s", g10: false, gEt: f.n(1.6, 1) + " m/s²" }),
        text: X((w) => w("Ay yüzeyinde 80 m yüksekliğindeki bir tepenin kenarından bir astronot taşı yatay doğrultuda {vx} m/s süratle fırlatıyor. Atıldıktan t = {t} s sonraki hareketini (g = {g} m/s², atmosfer yok) inceleyerek aşağıdaki soruları cevaplayınız.", "On the Moon an astronaut throws a stone horizontally at {vx} m/s from the edge of an 80 m high hill. Examine its motion at t = {t} s after the throw (g = {g} m/s², no atmosphere) and answer the following questions.", "Auf dem Mond wirft ein Astronaut von der Kante eines 80 m hohen Hügels einen Stein mit {vx} m/s waagerecht. Untersuche seine Bewegung zur Zeit t = {t} s nach dem Wurf (g = {g} m/s², keine Atmosphäre) und beantworte die folgenden Fragen.")),
      },
      { // k5 masa kenarından yuvarlanan bilye
        vars: { vx: { values: [2, 3, 4] }, vy0: { values: [0] }, g: { values: [10] }, t: { values: [0.2, 0.3, 0.4] } },
        figure: (v, f) => hizFig(f, { vx: v.vx, vy0: 0, g: 10, T: 0.5, t: v.t, h0: 1.25, masa: true, et: "t = " + f.$("t") + " s" }),
        text: X((w) => w("1,25 m yüksekliğindeki bir masanın kenarından bir bilye, masa yüzeyinde {vx} m/s süratle yuvarlanarak yatay biçimde havaya çıkıyor. Bilyenin masadan ayrıldıktan t = {t} s sonraki hareketini (g = {g} m/s², hava direnci yok; bilye henüz yere çarpmamıştır) inceleyerek aşağıdaki soruları cevaplayınız.", "A marble rolls off the edge of a 1.25 m high table at {vx} m/s and leaves it horizontally. Examine its motion at t = {t} s after it leaves the table (g = {g} m/s², no air resistance; the marble has not yet hit the floor) and answer the following questions.", "Eine Murmel rollt mit {vx} m/s über die Kante eines 1,25 m hohen Tisches und verlässt ihn waagerecht. Untersuche ihre Bewegung zur Zeit t = {t} s nach dem Verlassen des Tisches (g = {g} m/s², kein Luftwiderstand; die Murmel ist noch nicht am Boden) und beantworte die folgenden Fragen.")),
      },
    ],
  });

  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
