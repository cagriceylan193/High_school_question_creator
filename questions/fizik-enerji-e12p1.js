// FİZİK · 12. sınıf enerji test hücreleri — e12p1 (#192):
// iş–kinetik enerji teoremi, sürtünme kuvvetinin işi ve ısıya dönüşen enerji, yayın esneklik potansiyel enerjisi,
// yay ve sürtünme içeren enerji dönüşümleri, makinelerde verim ve güç, kuvvet–yol grafiğinden iş.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s² alınır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-e12p1.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));
  const SOLUK = (g) => `<g opacity="0.45">${g}</g>`;

  // Yatay yolda A (dolu) → B (soluk) konumları. o: {a, b (simge; null: B yok), k, zem, vA, vB, okB (false: B'de hız oku yok),
  //   F (A'ya sağa kuvvet etiketi), Fs (sola sürtünme etiketi), d (A–B arası ölçü), alt (alt yazı), xa, xb}
  const yatay = (f, o) => {
    const s = f.svg(340, 172), yz = 116, k = o.k || 1.3, cy = yz - 13 * k, xa = o.xa || 84, xb = o.xb || 254;
    s.add(f.zemin(o.zem || "plain", 16, 324, yz));
    s.add(f.simgeBuyuk(o.a, xa, cy, k));
    if (o.b !== null) s.add(SOLUK(f.simgeBuyuk(o.b || o.a, xb, cy, k)));
    const yv = cy - 13 * k - 14;
    if (o.vA) s.add(f.arrow(xa - 16, yv, xa + 16, yv, "ln", 7), H(f, xa, yv - 13, o.vA, { cls: "b" }));
    if (o.vB) s.add(o.okB === false ? "" : f.arrow(xb - 16, yv, xb + 16, yv, "ln", 7), H(f, xb, yv - 13, o.vB, { cls: "b" }));
    if (o.F) s.add(f.arrow(xa + 20 * k + 2, cy, xa + 20 * k + 44, cy, "acc", 8), H(f, xa + 20 * k + 30, cy - 13, o.F, { cls: "acc" }));
    if (o.Fs) s.add(f.arrow(xa - 20 * k - 2, yz - 6, xa - 20 * k - 40, yz - 6, "acc", 8), H(f, xa - 20 * k - 26, yz - 19, o.Fs, { cls: "acc" }));
    if (o.d) s.add(f.dimH(xa, xb, yz + 28, o.d, false, true));
    if (o.alt) s.add(H(f, 170, 164, o.alt, { cls: "mut" }));
    return s;
  };

  // Düşey kaldırma: vinç/halat ile yük. o: {m (yük etiketi), F (halat kuvveti etiketi), h (ölçü), alt, tur}
  const kaldir = (f, o) => {
    const s = f.svg(300, 200), yz = 172, x = 150;
    s.add(f.ground(40, 260, yz), f.tavan(110, 190, 20), f.makara(x, 34, 9));
    s.add(f.line(x, 43, x, 122), f.nesne(o.tur || "crate", x - 22, 122, 44, 34, o.m));
    s.add(SOLUK(f.rect(x - 22, yz - 34, 44, 34)), f.dimV(x + 52, yz, 139, o.h, false, true), f.line(x + 24, 139, x + 58, 139, "dash"));
    if (o.F) s.add(f.arrow(x - 34, 110, x - 34, 70, "acc", 8), H(f, x - 40, 88, o.F, { cls: "acc", a: "end" }));
    if (o.alt) s.add(H(f, 150, 192, o.alt, { cls: "mut" }));
    return s;
  };

  // =====================================================================================
  // Aile "e12p1-is-kinetik" (12 | enerji | kolay, orta, zor): iş–kinetik enerji teoremi (FİZ.12.2.2)
  // =====================================================================================
  QB.add({
    id: "fiz12-enerji-is-kinetik-net-is-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12p1-is-kinetik",
    unit: "J", decimals: 0,
    scenarios: [
      { // k1 bisikletli hızlanır
        vars: { m: { values: [60, 70, 80, 90] }, v0: { values: [2, 3, 4] }, v: { values: [6, 7, 8] }, y: "m * (v * v - v0 * v0) / 2" },
        where: [isInt("y"), ...dist(["y", "m * pow(v - v0, 2) / 2", "m * v * v / 2", "m * (v * v + v0 * v0) / 2", "m * (v - v0)"])],
        answer: "y", distractors: ["m * pow(v - v0, 2) / 2", "m * v * v / 2", "m * (v * v + v0 * v0) / 2", "m * (v - v0)"],
        figure: (v, f) => yatay(f, { a: "bike", vA: "v₀ = " + f.n(v.v0) + " m/s", vB: "v = " + f.n(v.v) + " m/s", alt: FC(f, "bisiklet + sürücü: " + v.m + " kg", "bike + rider: " + v.m + " kg", "Rad + Fahrer: " + v.m + " kg") }),
        text: X((w) => w("Bisikletiyle birlikte kütlesi {m} kg olan bir sürücü, düz bir yolda hızını {v0} m/s'den {v} m/s'ye çıkarıyor. Bu sürede bisiklet–sürücü sistemine etki eden net kuvvetin yaptığı iş kaç J'dir?",
          "A rider whose mass together with the bike is {m} kg speeds up from {v0} m/s to {v} m/s on a level road. How much work, in J, does the net force on the bike–rider system do in this time?",
          "Eine Radfahrerin, die mit dem Rad zusammen {m} kg wiegt, beschleunigt auf ebener Straße von {v0} m/s auf {v} m/s. Wie viel Arbeit in J verrichtet die resultierende Kraft auf das System Rad–Fahrerin dabei?")),
        steps: X((w) => [
          w("İş–kinetik enerji teoremi: W_net = ΔE_k = ½·m·v² − ½·m·v₀².", "Work–energy theorem: W_net = ΔE_k = ½·m·v² − ½·m·v₀².", "Arbeitssatz: W_net = ΔE_kin = ½·m·v² − ½·m·v₀²."),
          w("W_net = ½·{m}·({v}² − {v0}²) = {y} J. (Hız farkının karesi alınmaz; kinetik enerjiler çıkarılır.)", "W_net = ½·{m}·({v}² − {v0}²) = {y} J. (Do not square the change in speed; subtract the kinetic energies.)", "W_net = ½·{m}·({v}² − {v0}²) = {y} J. (Nicht die Geschwindigkeitsänderung quadrieren, sondern die kinetischen Energien abziehen.)")]),
      },
      { // k2 otomobil otoyola girerken hızlanır (kJ)
        vars: { m: { values: [1000, 1200, 1400, 1600] }, v0: { values: [10, 15] }, v: { values: [20, 25] }, y: "m * (v * v - v0 * v0) / 2000" },
        where: [isInt("y"), ...dist(["y", "m * pow(v - v0, 2) / 2000", "m * v * v / 2000", "m * (v * v + v0 * v0) / 2000", "m * (v * v - v0 * v0) / 1000"])],
        answer: "y", unit: "kJ", distractors: ["m * pow(v - v0, 2) / 2000", "m * v * v / 2000", "m * (v * v + v0 * v0) / 2000", "m * (v * v - v0 * v0) / 1000"],
        figure: (v, f) => yatay(f, { a: "car", zem: "beton", vA: "v₀ = " + f.n(v.v0) + " m/s", vB: "v = " + f.n(v.v) + " m/s", alt: FC(f, "otomobil: " + v.m + " kg", "car: " + v.m + " kg", "Auto: " + v.m + " kg") }),
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil, otoyolun bağlantı yolunda hızını {v0} m/s'den {v} m/s'ye çıkarıyor. Otomobile etki eden net kuvvetin bu sırada yaptığı iş kaç kJ'dir?",
          "A car of mass {m} kg speeds up from {v0} m/s to {v} m/s on a motorway slip road. How much work, in kJ, does the net force on the car do meanwhile?",
          "Ein Auto der Masse {m} kg beschleunigt auf der Autobahnauffahrt von {v0} m/s auf {v} m/s. Wie viel Arbeit in kJ verrichtet die resultierende Kraft auf das Auto dabei?")),
        steps: X((w) => [
          w("W_net = ½·m·(v² − v₀²) = ½·{m}·({=v*v} − {=v0*v0}) J.", "W_net = ½·m·(v² − v₀²) = ½·{m}·({=v*v} − {=v0*v0}) J.", "W_net = ½·m·(v² − v₀²) = ½·{m}·({=v*v} − {=v0*v0}) J."),
          w("= {=m*(v*v-v0*v0)/2} J = {y} kJ.", "= {=m*(v*v-v0*v0)/2} J = {y} kJ.", "= {=m*(v*v-v0*v0)/2} J = {y} kJ.")]),
      },
      { // k3 kaleci topu durdurur (işin büyüklüğü)
        vars: { i: { values: [1, 2, 3] }, m: "pick(i, 0.4, 0.42, 0.45)", v0: { values: [10, 20, 30] }, y: "m * v0 * v0 / 2" },
        where: [isInt("y"), ...dist(["y", "m * v0", "m * v0 * v0", "m * v0 * v0 / 4", "m * v0 / 2"])],
        answer: "y", distractors: ["m * v0", "m * v0 * v0", "m * v0 * v0 / 4", "m * v0 / 2"],
        figure: (v, f) => yatay(f, { a: "ball", b: "person", k: 1.2, zem: "cimen", vA: "v₀ = " + f.n(v.v0) + " m/s", alt: FC(f, "top: " + f.n(v.m) + " kg; kaleci topu durduruyor", "ball: " + f.n(v.m) + " kg; the keeper stops it", "Ball: " + f.n(v.m) + " kg; die Torhüterin hält ihn") }),
        text: X((w) => w("Kütlesi {m} kg olan bir futbol topu kaleye doğru yatay {v0} m/s hızla geliyor ve kaleci topu kucaklayarak tamamen durduruyor. Kalecinin topa yaptığı işin büyüklüğü kaç J'dir?",
          "A football of mass {m} kg flies horizontally towards the goal at {v0} m/s, and the goalkeeper catches it and stops it completely. What is the magnitude of the work, in J, the keeper does on the ball?",
          "Ein Fußball der Masse {m} kg fliegt waagerecht mit {v0} m/s aufs Tor, und die Torhüterin fängt ihn und bringt ihn ganz zum Stillstand. Wie groß ist der Betrag der Arbeit in J, die sie am Ball verrichtet?")),
        steps: X((w) => [
          w("Top duruyor: E_k,son = 0. W = 0 − ½·m·v₀² (iş negatif, kuvvet harekete zıt).", "The ball stops: E_k,final = 0. W = 0 − ½·m·v₀² (negative work, the force opposes the motion).", "Der Ball stoppt: E_kin,End = 0. W = 0 − ½·m·v₀² (negative Arbeit, die Kraft wirkt gegen die Bewegung)."),
          w("|W| = ½·{m}·{v0}² = {y} J.", "|W| = ½·{m}·{v0}² = {y} J.", "|W| = ½·{m}·{v0}² = {y} J.")]),
      },
      { // k4 yük treni yavaşlar (kJ, negatif işin büyüklüğü)
        vars: { M: { values: [20, 30, 40, 50] }, v0: { values: [15, 20] }, v: { values: [5, 10] }, y: "M * 1000 * (v0 * v0 - v * v) / 2000" },
        where: [isInt("y"), ...dist(["y", "M * 1000 * pow(v0 - v, 2) / 2000", "M * 1000 * v0 * v0 / 2000", "M * 1000 * v * v / 2000", "M * 1000 * (v0 * v0 + v * v) / 2000"])],
        answer: "y", unit: "kJ", distractors: ["M * 1000 * pow(v0 - v, 2) / 2000", "M * 1000 * v0 * v0 / 2000", "M * 1000 * v * v / 2000", "M * 1000 * (v0 * v0 + v * v) / 2000"],
        figure: (v, f) => yatay(f, { a: "train", zem: "ray", vA: "v₀ = " + f.n(v.v0) + " m/s", vB: "v = " + f.n(v.v) + " m/s", alt: FC(f, "vagon: " + v.M + " ton, fren yapıyor", "wagon: " + v.M + " t, braking", "Waggon: " + v.M + " t, bremst") }),
        text: X((w) => w("Kütlesi {M} ton olan bir yük vagonu, düz bir rayda fren yaparak hızını {v0} m/s'den {v} m/s'ye düşürüyor. Vagona etki eden net kuvvetin bu sırada yaptığı işin büyüklüğü kaç kJ'dir?",
          "A freight wagon of mass {M} t brakes on a level track, slowing from {v0} m/s to {v} m/s. What is the magnitude of the work, in kJ, done by the net force on the wagon meanwhile?",
          "Ein Güterwaggon der Masse {M} t bremst auf ebenem Gleis von {v0} m/s auf {v} m/s ab. Wie groß ist der Betrag der Arbeit in kJ, die die resultierende Kraft dabei am Waggon verrichtet?")),
        steps: X((w) => [
          w("m = {M} ton = {=M*1000} kg. W_net = ½·m·(v² − v₀²) negatiftir; büyüklüğü ½·m·(v₀² − v²).", "m = {M} t = {=M*1000} kg. W_net = ½·m·(v² − v₀²) is negative; its magnitude is ½·m·(v₀² − v²).", "m = {M} t = {=M*1000} kg. W_net = ½·m·(v² − v₀²) ist negativ; der Betrag ist ½·m·(v₀² − v²)."),
          w("|W| = ½·{=M*1000}·({=v0*v0} − {=v*v}) = {=M*1000*(v0*v0-v*v)/2} J = {y} kJ.", "|W| = ½·{=M*1000}·({=v0*v0} − {=v*v}) = {=M*1000*(v0*v0-v*v)/2} J = {y} kJ.", "|W| = ½·{=M*1000}·({=v0*v0} − {=v*v}) = {=M*1000*(v0*v0-v*v)/2} J = {y} kJ.")]),
      },
      { // k5 hokey pakı durgun hâlden vurulur
        vars: { i: { values: [1, 2] }, m: "pick(i, 0.16, 0.2)", v: { values: [10, 20, 25, 30] }, y: "m * v * v / 2" },
        where: [isInt("y"), ...dist(["y", "m * v", "m * v * v", "m * v * v / 4", "2 * m * v"])],
        answer: "y", distractors: ["m * v", "m * v * v", "m * v * v / 4", "2 * m * v"],
        figure: (v, f) => yatay(f, { a: "puck", zem: "buz", vA: "v₀ = 0", vB: "v = " + f.n(v.v) + " m/s", k: 1.1, alt: FC(f, "pak: " + f.n(v.m) + " kg, buz pisti", "puck: " + f.n(v.m) + " kg, ice rink", "Puck: " + f.n(v.m) + " kg, Eisfläche") }),
        text: X((w) => w("Buz pistinde duran {m} kg kütleli bir hokey pakına sopayla vuruluyor ve pak sopadan {v} m/s hızla ayrılıyor. Sopanın paka yaptığı iş kaç J'dir? (Buzun sürtünmesi ihmal ediliyor.)",
          "A hockey puck of mass {m} kg at rest on the ice is struck with a stick and leaves it at {v} m/s. How much work, in J, does the stick do on the puck? (Ignore friction on the ice.)",
          "Ein ruhender Puck der Masse {m} kg wird auf dem Eis mit dem Schläger getroffen und verlässt ihn mit {v} m/s. Wie viel Arbeit in J verrichtet der Schläger am Puck? (Reibung auf dem Eis vernachlässigt.)")),
        steps: X((w) => [
          w("Pak durgundan başlıyor: E_k,ilk = 0. Sopanın işi = ΔE_k = ½·m·v².", "The puck starts from rest: E_k,initial = 0. Work by the stick = ΔE_k = ½·m·v².", "Der Puck startet aus der Ruhe: E_kin,Anfang = 0. Arbeit des Schlägers = ΔE_kin = ½·m·v²."),
          w("W = ½·{m}·{v}² = {y} J.", "W = ½·{m}·{v}² = {y} J.", "W = ½·{m}·{v}² = {y} J.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-is-kinetik-son-hiz-orta", subject: "fizik", topic: "enerji", grade: 12, level: 2,
    aile: "e12p1-is-kinetik",
    unit: "m/s", decimals: 0,
    scenarios: [
      { // k1 sandık iple çekilir, sürtünme var, durgundan
        vars: { m: { values: [10, 20, 25, 40] }, F: { values: [60, 80, 100, 120] }, fs: { values: [20, 30, 40] }, d: { values: [5, 8, 10, 20] }, y: "sqrt(2 * (F - fs) * d / m)" },
        where: ["F > fs", isInt("y"), ...dist(["y", "sqrt(2 * F * d / m)", "sqrt((F - fs) * d / m)", "sqrt(2 * (F + fs) * d / m)", "2 * (F - fs) * d / m"])],
        answer: "y", distractors: ["sqrt(2 * F * d / m)", "sqrt((F - fs) * d / m)", "sqrt(2 * (F + fs) * d / m)", "2 * (F - fs) * d / m"],
        figure: (v, f) => yatay(f, { a: "crate", zem: "parke", vA: "v₀ = 0", okB: false, vB: "v = ?", F: "F = " + v.F + " N", Fs: v.fs + " N", d: v.d + " m", alt: FC(f, "sandık: " + v.m + " kg", "crate: " + v.m + " kg", "Kiste: " + v.m + " kg") }),
        text: X((w) => w("Parke zeminde duran {m} kg kütleli bir sandık, zemine paralel {F} N'luk kuvvetle çekiliyor. Sandığa {fs} N büyüklüğünde sabit sürtünme kuvveti etki ediyor. Sandık {d} m yol aldığında hızı kaç m/s olur?",
          "A {m} kg crate at rest on a wooden floor is pulled with a {F} N force parallel to the floor. A constant friction force of {fs} N acts on it. What is the crate's speed, in m/s, after it has moved {d} m?",
          "Eine ruhende Kiste der Masse {m} kg auf Parkett wird mit einer zum Boden parallelen Kraft von {F} N gezogen. Auf sie wirkt eine konstante Reibungskraft von {fs} N. Wie groß ist ihre Geschwindigkeit in m/s nach {d} m?")),
        steps: X((w) => [
          w("Net kuvvetin işi: W_net = (F − f_s)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J.", "Work of the net force: W_net = (F − f)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J.", "Arbeit der resultierenden Kraft: W_net = (F − F_R)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J."),
          w("W_net = ½·m·v² ⇒ v = √(2·{=(F-fs)*d}/{m}) = {y} m/s.", "W_net = ½·m·v² ⇒ v = √(2·{=(F-fs)*d}/{m}) = {y} m/s.", "W_net = ½·m·v² ⇒ v = √(2·{=(F-fs)*d}/{m}) = {y} m/s.")]),
      },
      { // k2 otomobil: çekiş kuvveti ve direnç, ilk hız var
        vars: { m: { values: [1000, 1200, 1500] }, F: { values: [3000, 4000, 4500] }, fs: { values: [1000, 1500] }, d: { values: [50, 60, 75, 100, 125] }, v0: { values: [5, 10, 15] }, y: "sqrt(v0 * v0 + 2 * (F - fs) * d / m)" },
        where: [isInt("y"), "y <= 35", ...dist(["y", "v0 + sqrt(2 * (F - fs) * d / m)", "sqrt(2 * (F - fs) * d / m)", "sqrt(v0 * v0 + 2 * F * d / m)", "sqrt(v0 * v0 + (F - fs) * d / m)"])],
        answer: "y", distractors: ["v0 + sqrt(2 * (F - fs) * d / m)", "sqrt(2 * (F - fs) * d / m)", "sqrt(v0 * v0 + 2 * F * d / m)", "sqrt(v0 * v0 + (F - fs) * d / m)"],
        figure: (v, f) => yatay(f, { a: "car", zem: "beton", vA: "v₀ = " + v.v0 + " m/s", okB: false, vB: "v = ?", F: f.n(v.F) + " N", Fs: f.n(v.fs) + " N", d: v.d + " m", alt: FC(f, "otomobil: " + f.n(v.m) + " kg", "car: " + f.n(v.m) + " kg", "Auto: " + f.n(v.m) + " kg") }),
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil düz yolda {v0} m/s hızla giderken sürücü gaza basıyor. Tekerleklere yoldan gelen ileri yönlü itme kuvveti {F} N, hava ve yuvarlanma direncinin toplamı {fs} N ve ikisi de sabittir. Otomobil {d} m yol aldığında hızı kaç m/s olur?",
          "A car of mass {m} kg is travelling at {v0} m/s on a level road when the driver accelerates. The forward push of the road on the wheels is {F} N and the total of air and rolling resistance is {fs} N, both constant. What is the car's speed, in m/s, after {d} m?",
          "Ein Auto der Masse {m} kg fährt mit {v0} m/s auf ebener Straße, als die Fahrerin Gas gibt. Die vorwärts gerichtete Antriebskraft der Straße auf die Räder beträgt {F} N, Luft- und Rollwiderstand zusammen {fs} N, beide konstant. Wie schnell in m/s ist das Auto nach {d} m?")),
        steps: X((w) => [
          w("W_net = (F − F_direnç)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J.", "W_net = (F − F_res)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J.", "W_net = (F − F_W)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J."),
          w("½·m·v² = ½·m·v₀² + W_net ⇒ v² = {=v0*v0} + 2·{=(F-fs)*d}/{m} = {=y*y}, v = {y} m/s.", "½·m·v² = ½·m·v₀² + W_net ⇒ v² = {=v0*v0} + 2·{=(F-fs)*d}/{m} = {=y*y}, v = {y} m/s.", "½·m·v² = ½·m·v₀² + W_net ⇒ v² = {=v0*v0} + 2·{=(F-fs)*d}/{m} = {=y*y}, v = {y} m/s.")]),
      },
      { // k3 vinç yükü düşey kaldırır, durgundan
        vars: { m: { values: [200, 250, 400, 500] }, F: { values: [2500, 3000, 5000, 6000] }, h: { values: [4, 5, 8, 10, 16] }, y: "sqrt(2 * (F - 10 * m) * h / m)" },
        where: ["F > 10 * m", isInt("y"), "y <= 15", ...dist(["y", "sqrt(2 * F * h / m)", "sqrt((F - 10 * m) * h / m)", "sqrt(2 * 10 * h)", "2 * (F - 10 * m) * h / m"])],
        answer: "y", distractors: ["sqrt(2 * F * h / m)", "sqrt((F - 10 * m) * h / m)", "sqrt(2 * 10 * h)", "2 * (F - 10 * m) * h / m"],
        figure: (v, f) => kaldir(f, { m: v.m + " kg", F: "F = " + f.n(v.F) + " N", h: v.h + " m", alt: FC(f, "yük yerden durgun kalkıyor", "the load starts from rest", "die Last startet aus der Ruhe") }),
        text: X((w) => w("Bir şantiyede yerde duran {m} kg kütleli bir yük, vinç halatıyla düşey yukarı {F} N'luk sabit kuvvetle çekiliyor. Yük {h} m yükseldiğinde hızı kaç m/s olur?",
          "On a building site a {m} kg load at rest on the ground is pulled straight up by a crane cable with a constant {F} N force. What is the load's speed, in m/s, when it has risen {h} m?",
          "Auf einer Baustelle wird eine ruhende Last der Masse {m} kg mit einem Kranseil senkrecht nach oben mit konstant {F} N gezogen. Wie groß ist ihre Geschwindigkeit in m/s, nachdem sie {h} m gestiegen ist?")),
        steps: X((w) => [
          w("İki kuvvet iş yapar: halat +F·h, ağırlık −m·g·h. W_net = ({F} − {=10*m})·{h} = {=(F-10*m)*h} J.", "Two forces do work: the cable +F·h, the weight −m·g·h. W_net = ({F} − {=10*m})·{h} = {=(F-10*m)*h} J.", "Zwei Kräfte verrichten Arbeit: Seil +F·h, Gewicht −m·g·h. W_net = ({F} − {=10*m})·{h} = {=(F-10*m)*h} J."),
          w("½·m·v² = W_net ⇒ v = √(2·{=(F-10*m)*h}/{m}) = {y} m/s.", "½·m·v² = W_net ⇒ v = √(2·{=(F-10*m)*h}/{m}) = {y} m/s.", "½·m·v² = W_net ⇒ v = √(2·{=(F-10*m)*h}/{m}) = {y} m/s.")]),
      },
      { // k4 kayakçı yatay karda yavaşlar
        vars: { m: { values: [50, 60, 75, 80] }, v0: { values: [10, 12, 15] }, fs: { values: [30, 45, 50, 60] }, d: { values: [50, 60, 80, 90, 100] }, y: "sqrt(v0 * v0 - 2 * fs * d / m)" },
        where: ["v0 * v0 > 2 * fs * d / m + 1", isInt("y"), ...dist(["y", "v0 - sqrt(2 * fs * d / m)", "sqrt(v0 * v0 - fs * d / m)", "sqrt(2 * fs * d / m)", "sqrt(v0 * v0 + 2 * fs * d / m)"])],
        answer: "y", distractors: ["v0 - sqrt(2 * fs * d / m)", "sqrt(v0 * v0 - fs * d / m)", "sqrt(2 * fs * d / m)", "sqrt(v0 * v0 + 2 * fs * d / m)"],
        figure: (v, f) => yatay(f, { a: "person", zem: "kar", vA: "v₀ = " + v.v0 + " m/s", okB: false, vB: "v = ?", Fs: v.fs + " N", d: v.d + " m", alt: FC(f, "kayakçı + ekipman: " + v.m + " kg", "skier + gear: " + v.m + " kg", "Skifahrerin + Ausrüstung: " + v.m + " kg") }),
        text: X((w) => w("Ekipmanıyla birlikte {m} kg olan bir kayakçı, yokuşun bitiminde yatay kar alanına {v0} m/s hızla giriyor ve kendini itmeden kayıyor. Kar ile kayaklar arasındaki sürtünme kuvveti {fs} N ve sabittir. Kayakçı yatay alanda {d} m ilerlediğinde hızı kaç m/s olur? (Hava direnci ihmal ediliyor.)",
          "A skier with gear of mass {m} kg glides onto a level snowfield at {v0} m/s at the foot of a slope without pushing. The friction force between skis and snow is a constant {fs} N. What is the skier's speed, in m/s, after {d} m on the level? (Ignore air resistance.)",
          "Eine Skifahrerin mit Ausrüstung ({m} kg) gleitet am Hangende mit {v0} m/s auf ein ebenes Schneefeld, ohne sich anzuschieben. Die Reibungskraft zwischen Ski und Schnee ist konstant {fs} N. Wie schnell in m/s ist sie nach {d} m auf der Ebene? (Luftwiderstand vernachlässigt.)")),
        steps: X((w) => [
          w("Yatayda yalnız sürtünme iş yapar: W = −f_s·d = −{fs}·{d} = −{=fs*d} J.", "Only friction does work on the level: W = −f·d = −{fs}·{d} = −{=fs*d} J.", "Auf der Ebene verrichtet nur die Reibung Arbeit: W = −F_R·d = −{fs}·{d} = −{=fs*d} J."),
          w("½·m·v² = ½·m·v₀² − {=fs*d} ⇒ v² = {=v0*v0} − 2·{=fs*d}/{m} = {=y*y}, v = {y} m/s.", "½·m·v² = ½·m·v₀² − {=fs*d} ⇒ v² = {=v0*v0} − 2·{=fs*d}/{m} = {=y*y}, v = {y} m/s.", "½·m·v² = ½·m·v₀² − {=fs*d} ⇒ v² = {=v0*v0} − 2·{=fs*d}/{m} = {=y*y}, v = {y} m/s.")]),
      },
      { // k5 yelkenli: rüzgâr itişi ve su direnci
        vars: { m: { values: [200, 250, 400] }, F: { values: [500, 600, 800] }, fs: { values: [200, 300] }, d: { values: [20, 40, 50, 60] }, v0: { values: [2, 3, 4] }, y: "sqrt(v0 * v0 + 2 * (F - fs) * d / m)" },
        where: [isInt("y"), ...dist(["y", "v0 + sqrt(2 * (F - fs) * d / m)", "sqrt(2 * (F - fs) * d / m)", "sqrt(v0 * v0 + 2 * F * d / m)", "sqrt(v0 * v0 + (F - fs) * d / m)"])],
        answer: "y", distractors: ["v0 + sqrt(2 * (F - fs) * d / m)", "sqrt(2 * (F - fs) * d / m)", "sqrt(v0 * v0 + 2 * F * d / m)", "sqrt(v0 * v0 + (F - fs) * d / m)"],
        figure: (v, f) => {
          const s = f.svg(340, 172), yz = 112;
          s.add(f.rect(16, yz, 308, 28, "liq"), f.su(16, 324, yz), f.simgeBuyuk("boat", 84, yz - 14, 1.4), SOLUK(f.simgeBuyuk("boat", 254, yz - 14, 1.4)));
          s.add(f.arrow(68, 52, 100, 52, "ln", 7), H(f, 84, 38, "v₀ = " + v.v0 + " m/s", { cls: "b" }), H(f, 254, 38, "v = ?", { cls: "b" }));
          s.add(f.arrow(20, 70, 52, 70, "acc", 8), H(f, 36, 58, FC(f, "rüzgâr " + v.F + " N", "wind " + v.F + " N", "Wind " + v.F + " N"), { cls: "acc" }));
          s.add(f.arrow(140, 104, 112, 104, "acc", 8), H(f, 146, 92, FC(f, "su " + v.fs + " N", "water " + v.fs + " N", "Wasser " + v.fs + " N"), { cls: "acc", a: "start" }));
          s.add(f.dimH(84, 254, 152, v.d + " m", false, true));
          return s;
        },
        text: X((w) => w("Yolcularıyla birlikte {m} kg olan küçük bir yelkenli, sakin bir gölde {v0} m/s hızla giderken arkadan esen rüzgâr yelkene hareket yönünde {F} N'luk kuvvet uyguluyor. Suyun tekneye uyguladığı direnç kuvveti {fs} N'dur; iki kuvvet de sabit kabul ediliyor. Yelkenli {d} m ilerlediğinde hızı kaç m/s olur?",
          "A small sailing boat with its crew ({m} kg) moves at {v0} m/s on a calm lake when a tail wind pushes the sail with {F} N in the direction of motion. The water's drag on the hull is {fs} N; both forces are taken as constant. What is the boat's speed, in m/s, after {d} m?",
          "Ein kleines Segelboot mit Besatzung ({m} kg) fährt mit {v0} m/s auf einem ruhigen See, als Rückenwind das Segel in Fahrtrichtung mit {F} N schiebt. Der Wasserwiderstand beträgt {fs} N; beide Kräfte gelten als konstant. Wie schnell in m/s ist das Boot nach {d} m?")),
        steps: X((w) => [
          w("W_net = (F − F_su)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J.", "W_net = (F − F_water)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J.", "W_net = (F − F_Wasser)·d = ({F} − {fs})·{d} = {=(F-fs)*d} J."),
          w("v² = v₀² + 2·W_net/m = {=v0*v0} + 2·{=(F-fs)*d}/{m} = {=y*y} ⇒ v = {y} m/s.", "v² = v₀² + 2·W_net/m = {=v0*v0} + 2·{=(F-fs)*d}/{m} = {=y*y} ⇒ v = {y} m/s.", "v² = v₀² + 2·W_net/m = {=v0*v0} + 2·{=(F-fs)*d}/{m} = {=y*y} ⇒ v = {y} m/s.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-is-kinetik-iki-evre-zor", subject: "fizik", topic: "enerji", grade: 12, level: 3,
    aile: "e12p1-is-kinetik",
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 sandık itilip bırakılır: toplam yol
        vars: { F: { values: [60, 80, 90, 120] }, fs: { values: [20, 30, 40] }, d1: { values: [2, 3, 4, 5, 6] }, y: "F * d1 / fs" },
        where: ["F > fs", isInt("y"), ...dist(["y", "(F - fs) * d1 / fs", "F * d1 / (F - fs)", "2 * d1", "(F + fs) * d1 / fs"])],
        answer: "y", distractors: ["(F - fs) * d1 / fs", "F * d1 / (F - fs)", "2 * d1", "(F + fs) * d1 / fs"],
        figure: (v, f) => yatay(f, { a: "crate", zem: "beton", vA: "v₀ = 0", b: null, F: "F = " + v.F + " N", Fs: v.fs + " N", d: FC(f, "F etki eder: " + v.d1 + " m", "F acts: " + v.d1 + " m", "F wirkt: " + v.d1 + " m"), xb: 160, alt: FC(f, "sonra F kalkar, sandık kayıp durur", "then F stops, the crate slides to rest", "dann endet F, die Kiste gleitet aus") }),
        text: X((w) => w("Bir depoda yerde duran sandık, zemine paralel {F} N'luk kuvvetle {d1} m itiliyor; sonra itme bırakılıyor ve sandık kayarak duruyor. Sandığa hareket boyunca {fs} N'luk sabit sürtünme kuvveti etki ettiğine göre sandık harekete başladığı yerden toplam kaç m uzakta durur?",
          "In a warehouse a crate at rest is pushed {d1} m with a {F} N force parallel to the floor; then the push stops and the crate slides to rest. A constant friction force of {fs} N acts throughout. How far, in m, from its starting point does the crate stop?",
          "In einem Lager wird eine ruhende Kiste mit einer zum Boden parallelen Kraft von {F} N {d1} m weit geschoben; dann endet das Schieben, und die Kiste gleitet aus. Während der ganzen Bewegung wirkt eine konstante Reibungskraft von {fs} N. In welcher Entfernung in m vom Startpunkt kommt sie zum Stehen?")),
        steps: X((w) => [
          w("İtilen kısımda kazanılan kinetik enerji: E_k = (F − f_s)·d₁ = ({F} − {fs})·{d1} = {=(F-fs)*d1} J.", "Kinetic energy gained while pushed: E_k = (F − f)·d₁ = ({F} − {fs})·{d1} = {=(F-fs)*d1} J.", "Beim Schieben gewonnene kinetische Energie: E_kin = (F − F_R)·d₁ = ({F} − {fs})·{d1} = {=(F-fs)*d1} J."),
          w("Kayarken bu enerjiyi sürtünme tüketir: d₂ = {=(F-fs)*d1}/{fs} = {=(F-fs)*d1/fs} m.", "While sliding friction uses it up: d₂ = {=(F-fs)*d1}/{fs} = {=(F-fs)*d1/fs} m.", "Beim Gleiten verbraucht die Reibung diese Energie: d₂ = {=(F-fs)*d1}/{fs} = {=(F-fs)*d1/fs} m."),
          w("Toplam yol d₁ + d₂ = {d1} + {=(F-fs)*d1/fs} = {y} m (kısaca F·d₁ = f_s·d_toplam).", "Total distance d₁ + d₂ = {d1} + {=(F-fs)*d1/fs} = {y} m (in short F·d₁ = f·d_total).", "Gesamtstrecke d₁ + d₂ = {d1} + {=(F-fs)*d1/fs} = {y} m (kurz F·d₁ = F_R·d_ges).")]),
      },
      { // k2 curling taşı: iki farklı sürtünmeli bölge
        vars: { m: { values: [18, 20] }, v0: { values: [3, 4] }, f1: { values: [3, 4, 5] }, d1: { values: [6, 8, 10] }, f2: { values: [1, 2] }, y: "d1 + (m * v0 * v0 / 2 - f1 * d1) / f2" },
        where: ["m * v0 * v0 / 2 > f1 * d1 + 1", isInt("y"), ...dist(["y", "(m * v0 * v0 / 2 - f1 * d1) / f2", "m * v0 * v0 / (2 * f2)", "m * v0 * v0 / (2 * f1)", "d1 + m * v0 * v0 / (2 * f2)"])],
        answer: "y", distractors: ["(m * v0 * v0 / 2 - f1 * d1) / f2", "m * v0 * v0 / (2 * f2)", "m * v0 * v0 / (2 * f1)", "d1 + m * v0 * v0 / (2 * f2)"],
        figure: (v, f) => {
          const s = f.svg(340, 172), yz = 112;
          s.add(f.zemin("buz", 16, 324, yz), f.rect(140, yz, 184, 8, "liq2"), f.line(140, yz - 30, 140, yz + 8, "dash"));
          s.add(f.simgeBuyuk("stone", 44, yz - 13, 1.1), f.arrow(30, 70, 60, 70, "ln", 7), H(f, 46, 56, "v₀ = " + v.v0 + " m/s", { cls: "b" }));
          s.add(H(f, 92, 132, FC(f, "normal buz: " + v.f1 + " N", "normal ice: " + v.f1 + " N", "normales Eis: " + v.f1 + " N"), { cls: "mut" }), H(f, 232, 132, FC(f, "süpürülmüş buz: " + v.f2 + " N", "swept ice: " + v.f2 + " N", "gewischtes Eis: " + v.f2 + " N"), { cls: "mut" }));
          s.add(f.dimH(44, 140, 152, v.d1 + " m", false, true));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir curling taşı, buz üzerinde {v0} m/s hızla bırakılıyor. Taş ilk {d1} m boyunca {f1} N'luk sürtünme kuvvetinin etkisinde kalıyor; bundan sonra takım arkadaşları önündeki buzu süpürdüğü için sürtünme kuvveti {f2} N'a düşüyor. Taş bırakıldığı yerden toplam kaç m ilerledikten sonra durur?",
          "A curling stone of mass {m} kg is released on the ice at {v0} m/s. For the first {d1} m a friction force of {f1} N acts on it; after that its team-mates sweep the ice ahead, so friction drops to {f2} N. How far, in m, from the release point does the stone stop?",
          "Ein Curlingstein der Masse {m} kg wird mit {v0} m/s auf dem Eis losgelassen. Auf den ersten {d1} m wirkt eine Reibungskraft von {f1} N; danach wischen die Mitspielerinnen das Eis vor ihm, sodass die Reibung auf {f2} N sinkt. Wie weit in m vom Abgabepunkt kommt der Stein zum Stehen?")),
        steps: X((w) => [
          w("Başlangıç kinetik enerjisi: ½·{m}·{v0}² = {=m*v0*v0/2} J. İlk bölgede sürtünmenin işi: {f1}·{d1} = {=f1*d1} J.", "Initial kinetic energy: ½·{m}·{v0}² = {=m*v0*v0/2} J. Friction work in the first zone: {f1}·{d1} = {=f1*d1} J.", "Anfangsenergie: ½·{m}·{v0}² = {=m*v0*v0/2} J. Reibungsarbeit im ersten Bereich: {f1}·{d1} = {=f1*d1} J."),
          w("Süpürülmüş bölgeye kalan enerji {=m*v0*v0/2-f1*d1} J ⇒ x = {=m*v0*v0/2-f1*d1}/{f2} = {=(m*v0*v0/2-f1*d1)/f2} m.", "Energy left for the swept zone: {=m*v0*v0/2-f1*d1} J ⇒ x = {=m*v0*v0/2-f1*d1}/{f2} = {=(m*v0*v0/2-f1*d1)/f2} m.", "Restenergie für den gewischten Bereich: {=m*v0*v0/2-f1*d1} J ⇒ x = {=m*v0*v0/2-f1*d1}/{f2} = {=(m*v0*v0/2-f1*d1)/f2} m."),
          w("Toplam: {d1} + {=(m*v0*v0/2-f1*d1)/f2} = {y} m.", "Total: {d1} + {=(m*v0*v0/2-f1*d1)/f2} = {y} m.", "Gesamt: {d1} + {=(m*v0*v0/2-f1*d1)/f2} = {y} m.")]),
      },
      { // k3 halat kopar: yükün çıkabildiği en büyük yükseklik
        vars: { m: { values: [100, 200, 250, 400] }, F: { values: [1200, 1500, 2500, 3000, 5000] }, h1: { values: [6, 8, 10, 12] }, y: "F * h1 / (10 * m)" },
        where: ["F > 10 * m", "F < 20 * m", isInt("y"), ...dist(["y", "(F - 10 * m) * h1 / (10 * m)", "h1", "F * h1 / (F - 10 * m)", "2 * h1"])],
        answer: "y", distractors: ["(F - 10 * m) * h1 / (10 * m)", "h1", "F * h1 / (F - 10 * m)", "2 * h1"],
        figure: (v, f) => kaldir(f, { m: v.m + " kg", F: "F = " + f.n(v.F) + " N", h: v.h1 + " m", alt: FC(f, "bu noktada halat kopuyor", "here the cable snaps", "hier reißt das Seil") }),
        text: X((w) => w("Yerde durgun duran {m} kg kütleli bir yük, vinç halatıyla düşey yukarı {F} N'luk sabit kuvvetle çekiliyor. Yük {h1} m yükseldiği anda halat kopuyor. Hava direnci ihmal edildiğine göre yük yerden en fazla kaç m yükseğe çıkar?",
          "A {m} kg load at rest on the ground is pulled straight up by a crane cable with a constant {F} N force. When it has risen {h1} m the cable snaps. Ignoring air resistance, what is the greatest height, in m, above the ground that the load reaches?",
          "Eine ruhende Last der Masse {m} kg wird mit einem Kranseil mit konstant {F} N senkrecht nach oben gezogen. Nach {h1} m Steighöhe reißt das Seil. Welche größte Höhe in m über dem Boden erreicht die Last, wenn der Luftwiderstand vernachlässigt wird?")),
        steps: X((w) => [
          w("Kopma anında: ½·m·v² = (F − m·g)·h₁ = ({F} − {=10*m})·{h1} = {=(F-10*m)*h1} J.", "At the snap: ½·m·v² = (F − m·g)·h₁ = ({F} − {=10*m})·{h1} = {=(F-10*m)*h1} J.", "Beim Reißen: ½·m·v² = (F − m·g)·h₁ = ({F} − {=10*m})·{h1} = {=(F-10*m)*h1} J."),
          w("Sonra yalnız ağırlık iş yapar: ek yükselme Δh = {=(F-10*m)*h1}/({=10*m}) = {=(F-10*m)*h1/(10*m)} m.", "Then only the weight does work: extra rise Δh = {=(F-10*m)*h1}/({=10*m}) = {=(F-10*m)*h1/(10*m)} m.", "Danach verrichtet nur das Gewicht Arbeit: zusätzlicher Anstieg Δh = {=(F-10*m)*h1}/({=10*m}) = {=(F-10*m)*h1/(10*m)} m."),
          w("H = {h1} + {=(F-10*m)*h1/(10*m)} = {y} m (kısaca F·h₁ = m·g·H).", "H = {h1} + {=(F-10*m)*h1/(10*m)} = {y} m (in short F·h₁ = m·g·H).", "H = {h1} + {=(F-10*m)*h1/(10*m)} = {y} m (kurz F·h₁ = m·g·H).")]),
      },
      { // k4 duraklama: tepki yolu + fren yolu
        vars: { m: { values: [1000, 1200, 1500] }, v0: { values: [10, 15, 20, 25] }, tr: { values: [0.6, 0.8, 1] }, fb: { values: [6000, 7500, 9000] }, y: "v0 * tr + m * v0 * v0 / (2 * fb)" },
        where: [isInt("y"), ...dist(["y", "m * v0 * v0 / (2 * fb)", "v0 * tr", "v0 * tr + m * v0 * v0 / fb", "v0 * tr + m * v0 / fb"])],
        answer: "y", distractors: ["m * v0 * v0 / (2 * fb)", "v0 * tr", "v0 * tr + m * v0 * v0 / fb", "v0 * tr + m * v0 / fb"],
        figure: (v, f) => {
          const s = f.svg(340, 172), yz = 110;
          s.add(f.zemin("beton", 16, 324, yz), f.simgeBuyuk("car", 50, yz - 13, 1.2), SOLUK(f.simgeBuyuk("car", 290, yz - 13, 1.2)));
          s.add(f.arrow(34, 72, 66, 72, "ln", 7), H(f, 50, 58, "v₀ = " + v.v0 + " m/s", { cls: "b" }), H(f, 290, 64, "v = 0", { cls: "b" }));
          s.add(f.line(140, yz - 34, 140, yz + 8, "dash"), f.dimH(50, 140, 138, FC(f, "tepki: " + f.n(v.tr) + " s", "reaction: " + f.n(v.tr) + " s", "Reaktion: " + f.n(v.tr) + " s"), false, true));
          s.add(f.dimH(140, 290, 138, FC(f, "fren: " + f.n(v.fb) + " N", "braking: " + f.n(v.fb) + " N", "Bremse: " + f.n(v.fb) + " N"), false, true));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil düz yolda {v0} m/s hızla giderken sürücü yolda bir engel görüyor. Sürücünün tepki süresi {tr} s'dir; bu sürede otomobil hızını değiştirmeden ilerliyor. Ardından frenler otomobile hareket boyunca sabit {fb} N'luk kuvvet uyguluyor. Otomobil, sürücünün engeli gördüğü andan durana kadar kaç m yol alır?",
          "A car of mass {m} kg travels at {v0} m/s on a level road when the driver sees an obstacle. The driver's reaction time is {tr} s, during which the speed does not change. Then the brakes exert a constant {fb} N force on the car until it stops. How far, in m, does the car travel from the moment the driver sees the obstacle until it stops?",
          "Ein Auto der Masse {m} kg fährt mit {v0} m/s auf ebener Straße, als der Fahrer ein Hindernis sieht. Seine Reaktionszeit beträgt {tr} s, in der sich die Geschwindigkeit nicht ändert. Dann üben die Bremsen bis zum Stillstand eine konstante Kraft von {fb} N aus. Welche Strecke in m legt das Auto vom Erkennen des Hindernisses bis zum Stillstand zurück?")),
        steps: X((w) => [
          w("Tepki yolu (sabit hız): {v0}·{tr} = {=v0*tr} m.", "Reaction distance (constant speed): {v0}·{tr} = {=v0*tr} m.", "Reaktionsweg (konstante Geschwindigkeit): {v0}·{tr} = {=v0*tr} m."),
          w("Fren yolu: F_fren·d = ½·m·v₀² ⇒ d = {=m*v0*v0/2}/{fb} = {=m*v0*v0/(2*fb)} m.", "Braking distance: F_brake·d = ½·m·v₀² ⇒ d = {=m*v0*v0/2}/{fb} = {=m*v0*v0/(2*fb)} m.", "Bremsweg: F_Bremse·d = ½·m·v₀² ⇒ d = {=m*v0*v0/2}/{fb} = {=m*v0*v0/(2*fb)} m."),
          w("Durma mesafesi: {=v0*tr} + {=m*v0*v0/(2*fb)} = {y} m.", "Stopping distance: {=v0*tr} + {=m*v0*v0/(2*fb)} = {y} m.", "Anhalteweg: {=v0*tr} + {=m*v0*v0/(2*fb)} = {y} m.")]),
      },
      { // k5 kızak eğik iple çekilir, sonra ip bırakılır
        vars: { i: { values: [1, 2] }, c: "pick(i, 0.8, 0.6)", F: { values: [50, 75, 100] }, fs: { values: [10, 15, 20] }, d1: { values: [4, 6, 8, 10] }, y: "c * F * d1 / fs" },
        where: ["c * F > fs", isInt("y"), ...dist(["y", "F * d1 / fs", "(c * F - fs) * d1 / fs", "c * F * d1 / (c * F - fs)", "2 * d1"])],
        answer: "y", distractors: ["F * d1 / fs", "(c * F - fs) * d1 / fs", "c * F * d1 / (c * F - fs)", "2 * d1"],
        figure: (v, f) => {
          const s = f.svg(340, 172), yz = 114, x = 84;
          s.add(f.zemin("kar", 16, 324, yz), f.simgeBuyuk("sled", x, yz - 13, 1.3));
          const a = v.i === 1 ? 37 : 53, L = 70, ex = x + 26 + L * Math.cos((a * Math.PI) / 180), ey = yz - 18 - L * Math.sin((a * Math.PI) / 180);
          s.add(f.arrow(x + 26, yz - 18, ex, ey, "acc", 8), H(f, ex + 8, ey, "F = " + v.F + " N", { cls: "acc", a: "start" }), f.line(x + 26, yz - 18, x + 70, yz - 18, "dash"), H(f, x + 74, yz - 26, a + "°", { cls: "mut", a: "start" }));
          s.add(f.arrow(x - 30, yz - 6, x - 66, yz - 6, "acc", 8), H(f, x - 50, yz - 19, v.fs + " N", { cls: "acc" }), f.dimH(x, x + 110, yz + 30, v.d1 + " m", false, true));
          s.add(H(f, 170, 164, FC(f, "cos " + a + "° = " + f.n(v.c), "cos " + a + "° = " + f.n(v.c), "cos " + a + "° = " + f.n(v.c)), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Karda durgun duran bir kızak, yatayla yaptığı açının kosinüsü {c} olan bir iple {F} N'luk kuvvetle {d1} m çekiliyor; sonra ip bırakılıyor ve kızak kayarak duruyor. Kızağa hareket boyunca {fs} N'luk sabit sürtünme kuvveti etki ettiğine göre kızak başladığı yerden toplam kaç m uzakta durur?",
          "A sled at rest on snow is pulled {d1} m by a rope with a {F} N force; the cosine of the rope's angle with the horizontal is {c}. Then the rope is let go and the sled slides to rest. A constant friction force of {fs} N acts throughout. How far, in m, from its start does the sled stop?",
          "Ein ruhender Schlitten im Schnee wird mit einem Seil mit {F} N {d1} m weit gezogen; der Kosinus des Winkels zwischen Seil und Waagerechter beträgt {c}. Dann wird das Seil losgelassen, und der Schlitten gleitet aus. Durchgehend wirkt eine konstante Reibungskraft von {fs} N. In welcher Entfernung in m vom Start bleibt er stehen?")),
        steps: X((w) => [
          w("İpin işi yalnız yatay bileşenle yapılır: W_ip = F·cos α·d₁ = {F}·{c}·{d1} = {=c*F*d1} J.", "The rope does work only through its horizontal component: W_rope = F·cos α·d₁ = {F}·{c}·{d1} = {=c*F*d1} J.", "Das Seil verrichtet Arbeit nur mit der waagerechten Komponente: W_Seil = F·cos α·d₁ = {F}·{c}·{d1} = {=c*F*d1} J."),
          w("Kızak sonunda duruyor: W_ip − f_s·d_toplam = 0.", "The sled ends at rest: W_rope − f·d_total = 0.", "Der Schlitten steht am Ende: W_Seil − F_R·d_ges = 0."),
          w("d_toplam = {=c*F*d1}/{fs} = {y} m.", "d_total = {=c*F*d1}/{fs} = {y} m.", "d_ges = {=c*F*d1}/{fs} = {y} m.")]),
      },
    ],
  });

  // Pist (yandan görünüş). o: {yol: [[x, y], ...] üst yüzey (px), yz (zemin y, varsayılan 170), puruz: [[x1, x2, etiket], ...] (yüzeyin
  //   yatay pürüzlü kısmı, yüzey y'si yoldan bulunur), cisim: [x, y, simge, k], soluk: [[x, y, simge, k], ...], dimV: [[x, y1, y2, et, sol], ...],
  //   dimH: [[x1, x2, y, et], ...], et: [[x, y, yazı, cls, a], ...], ok: [[x1, y1, x2, y2, cls], ...]}
  const pist = (f, o) => {
    const s = f.svg(340, o.hh || 190), yz = o.yz || 170, Y = o.yol;
    s.add(f.poly([...Y, [Y[Y.length - 1][0], yz], [Y[0][0], yz]], "obj"), f.ground(Y[0][0] - 8, Y[Y.length - 1][0] + 8, yz));
    const yAt = (x) => { for (let i = 1; i < Y.length; i++) if (x <= Y[i][0] + 0.01) { const [x0, y0] = Y[i - 1], [x1, y1] = Y[i]; return x1 === x0 ? y1 : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0); } return Y[Y.length - 1][1]; };
    for (const [x1, x2, et] of o.puruz || []) {
      const y = yAt((x1 + x2) / 2);
      s.add(f.rect(x1, y, x2 - x1, 6, "liq3"));
      for (let x = x1 + 3; x < x2 - 2; x += 6) s.add(f.line(x, y, x + 3, y - 3, "thin"));
      if (et) s.add(H(f, (x1 + x2) / 2, y + 16, et, { cls: "mut" }));
    }
    for (const [x, y, ad, k] of o.soluk || []) s.add(SOLUK(f.simgeBuyuk(ad, x, y, k || 1)));
    if (o.cisim) { const [x, y, ad, k] = o.cisim; s.add(f.simgeBuyuk(ad, x, y, k || 1)); }
    for (const [x, y1, y2, et, sol] of o.dimV || []) s.add(f.dimV(x, y1, y2, et, sol, true));
    for (const [x1, x2, y, et] of o.dimH || []) s.add(f.dimH(x1, x2, y, et, false, true));
    for (const [x1, y1, x2, y2, c] of o.ok || []) s.add(f.arrow(x1, y1, x2, y2, c || "ln", 7));
    for (const [x, y, t, c, a] of o.et || []) s.add(H(f, x, y, t, { cls: c || "b", a: a || "middle" }));
    return s;
  };

  // =====================================================================================
  // Aile "e12p1-surtunme-isi" (12 | enerji | kolay, orta, zor): sürtünme kuvvetinin işi (FİZ.12.2.4)
  // =====================================================================================
  QB.add({
    id: "fiz12-enerji-surtunme-isi-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12p1-surtunme-isi",
    unit: "J", decimals: 0,
    scenarios: [
      { // k1 dolap sabit hızla itilir
        vars: { F: { values: [40, 60, 80, 120] }, d: { values: [3, 5, 8, 10] }, y: "F * d" },
        where: dist(["y", "F * d / 2", "2 * F * d", "0", "F * d / 4"]),
        answer: "y", distractors: ["F * d / 2", "2 * F * d", "0", "F * d / 4"],
        figure: (v, f) => yatay(f, { a: "crate", zem: "hali", vA: FC(f, "sabit hız", "constant speed", "konstante Geschw."), vB: FC(f, "sabit hız", "constant speed", "konstante Geschw."), F: "F = " + v.F + " N", d: v.d + " m" }),
        text: X((w) => w("Halı kaplı bir koridorda ağır bir sandık, zemine paralel {F} N'luk kuvvetle itilerek {d} m boyunca sabit hızla taşınıyor. Bu sırada sandık ile halı arasındaki sürtünme nedeniyle ısıya dönüşen enerji kaç J'dir?",
          "A heavy crate is pushed along a carpeted corridor at constant speed for {d} m with a {F} N force parallel to the floor. How much energy, in J, is turned into heat by friction between the crate and the carpet meanwhile?",
          "Eine schwere Kiste wird auf einem Teppichflur mit einer zum Boden parallelen Kraft von {F} N {d} m weit mit konstanter Geschwindigkeit geschoben. Wie viel Energie in J wird dabei durch die Reibung zwischen Kiste und Teppich in Wärme umgewandelt?")),
        steps: X((w) => [
          w("Hız sabit ⇒ net kuvvet sıfır ⇒ sürtünme kuvveti f_s = F = {F} N.", "Constant speed ⇒ zero net force ⇒ friction f = F = {F} N.", "Konstante Geschwindigkeit ⇒ resultierende Kraft null ⇒ Reibung F_R = F = {F} N."),
          w("Isıya dönüşen enerji = f_s·d = {F}·{d} = {y} J. (Net işin sıfır olması ısının sıfır olduğu anlamına gelmez.)", "Heat produced = f·d = {F}·{d} = {y} J. (Zero net work does not mean zero heat.)", "Erzeugte Wärme = F_R·d = {F}·{d} = {y} J. (Null Nettoarbeit heißt nicht null Wärme.)")]),
      },
      { // k2 kitap masada kayar durur
        vars: { m: { values: [0.4, 0.5, 0.8, 1, 1.2, 1.5, 2] }, v0: { values: [3, 5, 6] }, y: "m * v0 * v0 / 2" },
        where: [isInt("y", 1), ...dist(["y", "m * v0", "m * v0 * v0", "m * v0 * v0 / 4", "m * v0 / 2"], 1)],
        answer: "y", decimals: 1, distractors: ["m * v0", "m * v0 * v0", "m * v0 * v0 / 4", "m * v0 / 2"],
        figure: (v, f) => yatay(f, { a: "plank", zem: "parke", k: 1.1, vA: "v₀ = " + v.v0 + " m/s", vB: "v = 0", okB: false, alt: FC(f, "kitap: " + f.n(v.m) + " kg", "book: " + f.n(v.m) + " kg", "Buch: " + f.n(v.m) + " kg") }),
        text: X((w) => w("Bir öğrenci {m} kg kütleli kitabını uzun bir masanın üzerinde arkadaşına doğru {v0} m/s hızla kaydırıyor; kitap bir süre sonra masanın üzerinde duruyor. Kitap ile masa arasındaki sürtünme nedeniyle ısıya dönüşen enerji kaç J'dir?",
          "A student slides a {m} kg book along a long table towards a friend at {v0} m/s; after a while the book stops on the table. How much energy, in J, is turned into heat by friction between the book and the table?",
          "Ein Schüler schiebt sein Buch ({m} kg) mit {v0} m/s über einen langen Tisch zu einer Freundin; nach einer Weile bleibt es auf dem Tisch liegen. Wie viel Energie in J wird durch die Reibung zwischen Buch und Tisch in Wärme umgewandelt?")),
        steps: X((w) => [
          w("Masa yatay: potansiyel enerji değişmez. Kitabın kinetik enerjisinin tamamı sürtünmeyle ısıya dönüşür.", "The table is level: potential energy does not change. All the book's kinetic energy becomes heat through friction.", "Der Tisch ist waagerecht: Die Lageenergie ändert sich nicht. Die gesamte kinetische Energie wird durch Reibung zu Wärme."),
          w("Q = ½·m·v₀² = ½·{m}·{v0}² = {y} J.", "Q = ½·m·v₀² = ½·{m}·{v0}² = {y} J.", "Q = ½·m·v₀² = ½·{m}·{v0}² = {y} J.")]),
      },
      { // k3 kaydıraktan kayan çocuk
        vars: { m: { values: [20, 25, 30, 40] }, h: { values: [2, 2.5, 3, 4] }, v: { values: [4, 5, 6] }, y: "m * 10 * h - m * v * v / 2" },
        where: ["y > 0", isInt("y"), ...dist(["y", "m * 10 * h", "m * v * v / 2", "m * 10 * h + m * v * v / 2", "m * h - m * v * v / 2"])],
        answer: "y", distractors: ["m * 10 * h", "m * v * v / 2", "m * 10 * h + m * v * v / 2", "m * h - m * v * v / 2"],
        figure: (v, f) => pist(f, { yol: [[40, 40], [70, 40], [230, 150], [310, 150]], cisim: [62, 27, "person", 1], dimV: [[24, 40, 150, f.n(v.h) + " m", true]], et: [[270, 128, "v = " + v.v + " m/s"], [120, 20, FC(f, "v₀ = 0, " + v.m + " kg", "v₀ = 0, " + v.m + " kg", "v₀ = 0, " + v.m + " kg"), "b", "start"]], ok: [[250, 140, 290, 140]] }),
        text: X((w) => w("Kütlesi {m} kg olan bir çocuk, oyun parkındaki {h} m yüksekliğindeki kaydırağın tepesinden durgun hâlde kaymaya başlıyor ve kaydırağın alt ucunu {v} m/s hızla terk ediyor. Kayma sırasında sürtünme nedeniyle ısıya dönüşen enerji kaç J'dir?",
          "A {m} kg child starts from rest at the top of a {h} m high playground slide and leaves the bottom of it at {v} m/s. How much energy, in J, is turned into heat by friction during the slide?",
          "Ein Kind der Masse {m} kg rutscht aus der Ruhe von einer {h} m hohen Spielplatzrutsche und verlässt sie unten mit {v} m/s. Wie viel Energie in J wird beim Rutschen durch Reibung in Wärme umgewandelt?")),
        steps: X((w) => [
          w("Tepedeki enerji: m·g·h = {m}·10·{h} = {=10*m*h} J. Alttaki kinetik enerji: ½·{m}·{v}² = {=m*v*v/2} J.", "Energy at the top: m·g·h = {m}·10·{h} = {=10*m*h} J. Kinetic energy at the bottom: ½·{m}·{v}² = {=m*v*v/2} J.", "Energie oben: m·g·h = {m}·10·{h} = {=10*m*h} J. Kinetische Energie unten: ½·{m}·{v}² = {=m*v*v/2} J."),
          w("Aradaki fark ısıya dönüşmüştür: Q = {=10*m*h} − {=m*v*v/2} = {y} J.", "The difference became heat: Q = {=10*m*h} − {=m*v*v/2} = {y} J.", "Die Differenz wurde zu Wärme: Q = {=10*m*h} − {=m*v*v/2} = {y} J.")]),
      },
      { // k4 otobüs frenlerinde ısınan balatalar (kJ)
        vars: { M: { values: [10, 12, 15] }, v0: { values: [15, 20] }, v: { values: [0, 5, 10] }, y: "M * 1000 * (v0 * v0 - v * v) / 2000" },
        where: [isInt("y"), ...dist(["y", "M * 1000 * pow(v0 - v, 2) / 2000", "M * 1000 * v0 * v0 / 2000", "M * 1000 * (v0 * v0 - v * v) / 1000", "M * 1000 * (v0 - v) / 1000"])],
        answer: "y", unit: "kJ", distractors: ["M * 1000 * pow(v0 - v, 2) / 2000", "M * 1000 * v0 * v0 / 2000", "M * 1000 * (v0 * v0 - v * v) / 1000", "M * 1000 * (v0 - v) / 1000"],
        figure: (v, f) => yatay(f, { a: "car", zem: "beton", k: 1.4, vA: "v₀ = " + v.v0 + " m/s", vB: "v = " + v.v + " m/s", okB: v.v > 0, alt: FC(f, "otobüs: " + v.M + " ton", "bus: " + v.M + " t", "Bus: " + v.M + " t") }),
        text: X((w) => w("Kütlesi {M} ton olan bir otobüs, düz bir yolda {v0} m/s hızla giderken durağa yaklaşıyor ve frenleyerek hızını {v} m/s'ye düşürüyor. Bu sırada fren balatalarında ısıya dönüşen enerji kaç kJ'dir? (Hava direnci ihmal ediliyor.)",
          "A bus of mass {M} t travelling at {v0} m/s on a level road approaches a stop and brakes down to {v} m/s. How much energy, in kJ, is turned into heat in the brake pads? (Ignore air resistance.)",
          "Ein Bus der Masse {M} t fährt mit {v0} m/s auf ebener Straße auf eine Haltestelle zu und bremst auf {v} m/s ab. Wie viel Energie in kJ wird dabei in den Bremsbelägen in Wärme umgewandelt? (Luftwiderstand vernachlässigt.)")),
        steps: X((w) => [
          w("Kaybolan kinetik enerji balatalarda ısıya dönüşür: Q = ½·m·(v₀² − v²).", "The lost kinetic energy becomes heat in the pads: Q = ½·m·(v₀² − v²).", "Die verlorene kinetische Energie wird in den Belägen zu Wärme: Q = ½·m·(v₀² − v²)."),
          w("Q = ½·{=M*1000}·({=v0*v0} − {=v*v}) = {=M*1000*(v0*v0-v*v)/2} J = {y} kJ.", "Q = ½·{=M*1000}·({=v0*v0} − {=v*v}) = {=M*1000*(v0*v0-v*v)/2} J = {y} kJ.", "Q = ½·{=M*1000}·({=v0*v0} − {=v*v}) = {=M*1000*(v0*v0-v*v)/2} J = {y} kJ.")]),
      },
      { // k5 paraşütçü sabit hızla iner (kJ)
        vars: { m: { values: [70, 80, 90, 100] }, h: { values: [100, 200, 300, 500] }, v: { values: [5, 6] }, y: "m * 10 * h / 1000" },
        where: [isInt("y"), ...dist(["y", "m * h / 1000", "0", "m * v * v / 2000", "m * 10 * h / 2000"])],
        answer: "y", unit: "kJ", distractors: ["m * h / 1000", "0", "m * v * v / 2000", "m * 10 * h / 2000"],
        figure: (v, f) => {
          const s = f.svg(300, 200);
          s.add(f.ground(40, 260, 182), f.path("M 112 40 Q 150 6 188 40 Z", "obj"), f.line(114, 40, 150, 86), f.line(186, 40, 150, 86), f.line(150, 40, 150, 86, "thin"), f.simgeBuyuk("person", 150, 98, 0.9));
          s.add(f.arrow(206, 70, 206, 104, "ln", 7), H(f, 214, 88, FC(f, "sabit " + v.v + " m/s", "constant " + v.v + " m/s", "konstant " + v.v + " m/s"), { cls: "b", a: "start" }));
          s.add(f.dimV(70, 110, 182, v.h + " m", true, true), f.line(64, 110, 140, 110, "dash"), H(f, 150, 194, FC(f, "paraşütçü + donanım: " + v.m + " kg", "skydiver + gear: " + v.m + " kg", "Springerin + Ausrüstung: " + v.m + " kg"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Paraşütü açılmış bir paraşütçü, donanımıyla birlikte {m} kg kütlesiyle {v} m/s'lik sabit hızla düşey iniyor. Paraşütçü {h} m alçaldığında hava direnci nedeniyle ısıya dönüşen enerji kaç kJ'dir?",
          "A skydiver with an open parachute, {m} kg including gear, descends vertically at a constant {v} m/s. How much energy, in kJ, is turned into heat by air resistance while the skydiver descends {h} m?",
          "Eine Fallschirmspringerin mit offenem Schirm ({m} kg mit Ausrüstung) sinkt senkrecht mit konstant {v} m/s. Wie viel Energie in kJ wird durch den Luftwiderstand in Wärme umgewandelt, während sie {h} m tiefer sinkt?")),
        steps: X((w) => [
          w("Hız sabit ⇒ kinetik enerji değişmez. Kaybedilen potansiyel enerjinin tamamı hava direnciyle ısıya dönüşür.", "Constant speed ⇒ kinetic energy is unchanged. All the potential energy lost becomes heat through air resistance.", "Konstante Geschwindigkeit ⇒ die kinetische Energie bleibt gleich. Die gesamte verlorene Lageenergie wird durch den Luftwiderstand zu Wärme."),
          w("Q = m·g·h = {m}·10·{h} = {=10*m*h} J = {y} kJ.", "Q = m·g·h = {m}·10·{h} = {=10*m*h} J = {y} kJ.", "Q = m·g·h = {m}·10·{h} = {=10*m*h} J = {y} kJ.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-surtunme-kuvvet-orta", subject: "fizik", topic: "enerji", grade: 12, level: 2,
    aile: "e12p1-surtunme-isi",
    unit: "N", decimals: 0,
    scenarios: [
      { // k1 kızak yokuştan iner, alttaki hız ölçülür
        vars: { m: { values: [20, 30, 40] }, h: { values: [5, 6, 8, 10] }, L: { values: [20, 25, 40, 50] }, v: { values: [6, 8, 10] }, y: "(m * 10 * h - m * v * v / 2) / L" },
        where: ["y > 0", "h < L / 2", isInt("y"), ...dist(["y", "m * 10 * h / L", "m * v * v / (2 * L)", "(m * 10 * h - m * v * v / 2) / h", "(m * 10 * h + m * v * v / 2) / L"])],
        answer: "y", distractors: ["m * 10 * h / L", "m * v * v / (2 * L)", "(m * 10 * h - m * v * v / 2) / h", "(m * 10 * h + m * v * v / 2) / L"],
        figure: (v, f) => pist(f, { yol: [[30, 50], [60, 50], [250, 150], [314, 150]], cisim: [58, 37, "sled", 1], dimV: [[18, 50, 150, v.h + " m", true]], et: [[160, 88, FC(f, "yokuş boyu " + v.L + " m", "slope length " + v.L + " m", "Hanglänge " + v.L + " m"), "mut", "start"], [282, 128, "v = " + v.v + " m/s"], [70, 28, "v₀ = 0", "b", "start"]] }),
        text: X((w) => w("Kızağıyla birlikte {m} kg olan bir çocuk, {h} m yüksekliğindeki karlı bir yokuşun tepesinden durgun hâlde kaymaya başlıyor. Yokuşun eğik yüzey boyunca uzunluğu {L} m'dir ve çocuk yokuşun dibine {v} m/s hızla ulaşıyor. Yokuş boyunca kızağa etki eden sürtünme kuvveti sabit olduğuna göre büyüklüğü kaç N'dur?",
          "A child with sled ({m} kg) starts from rest at the top of a {h} m high snowy slope. The slope is {L} m long along its surface, and the child reaches the bottom at {v} m/s. If the friction force on the sled along the slope is constant, what is its magnitude in N?",
          "Ein Kind mit Schlitten ({m} kg) startet aus der Ruhe oben an einem {h} m hohen verschneiten Hang. Der Hang ist entlang der Oberfläche {L} m lang, und das Kind erreicht unten {v} m/s. Wie groß ist die als konstant angenommene Reibungskraft auf den Schlitten in N?")),
        steps: X((w) => [
          w("Enerji dengesi: m·g·h = ½·m·v² + f_s·L.", "Energy balance: m·g·h = ½·m·v² + f·L.", "Energiebilanz: m·g·h = ½·m·v² + F_R·L."),
          w("{=10*m*h} = {=m*v*v/2} + f_s·{L} ⇒ sürtünmenin işi {=10*m*h-m*v*v/2} J.", "{=10*m*h} = {=m*v*v/2} + f·{L} ⇒ work of friction {=10*m*h-m*v*v/2} J.", "{=10*m*h} = {=m*v*v/2} + F_R·{L} ⇒ Reibungsarbeit {=10*m*h-m*v*v/2} J."),
          w("f_s = {=10*m*h-m*v*v/2}/{L} = {y} N. (İş, yükseklikle değil eğik yol boyunca yapılır.)", "f = {=10*m*h-m*v*v/2}/{L} = {y} N. (The work is done along the slope, not along the height.)", "F_R = {=10*m*h-m*v*v/2}/{L} = {y} N. (Die Arbeit wird entlang des Hangs verrichtet, nicht entlang der Höhe.)")]),
      },
      { // k2 masada kaydırılan şişe
        vars: { m: { values: [0.5, 1, 1.5, 2] }, v0: { values: [2, 3, 4] }, d: { values: [1, 1.5, 2, 2.5] }, y: "m * v0 * v0 / (2 * d)" },
        where: [isInt("y", 1), ...dist(["y", "m * v0 * v0 / d", "m * v0 / d", "m * v0 * v0 * d / 2", "m * v0 * v0 / (4 * d)"], 1)],
        answer: "y", decimals: 1, distractors: ["m * v0 * v0 / d", "m * v0 / d", "m * v0 * v0 * d / 2", "m * v0 * v0 / (4 * d)"],
        figure: (v, f) => yatay(f, { a: "cup", zem: "parke", k: 1.1, vA: "v₀ = " + v.v0 + " m/s", vB: "v = 0", okB: false, d: f.n(v.d) + " m", alt: FC(f, "şişe: " + f.n(v.m) + " kg", "bottle: " + f.n(v.m) + " kg", "Flasche: " + f.n(v.m) + " kg") }),
        text: X((w) => w("Bir kafede çalışan garson, {m} kg kütleli bir su şişesini uzun tezgâhın üzerinde {v0} m/s hızla kaydırıyor. Şişe {d} m kaydıktan sonra duruyor. Şişeye etki eden sürtünme kuvveti sabit olduğuna göre büyüklüğü kaç N'dur?",
          "In a café a waiter slides a {m} kg water bottle along the long counter at {v0} m/s. The bottle stops after sliding {d} m. If the friction force on the bottle is constant, what is its magnitude in N?",
          "In einem Café schiebt ein Kellner eine Wasserflasche ({m} kg) mit {v0} m/s über die lange Theke. Die Flasche bleibt nach {d} m stehen. Wie groß ist die als konstant angenommene Reibungskraft in N?")),
        steps: X((w) => [
          w("Sürtünmenin işi kinetik enerjiyi sıfırlar: f_s·d = ½·m·v₀² = ½·{m}·{v0}² = {=m*v0*v0/2} J.", "Friction's work removes the kinetic energy: f·d = ½·m·v₀² = ½·{m}·{v0}² = {=m*v0*v0/2} J.", "Die Reibungsarbeit nimmt die kinetische Energie weg: F_R·d = ½·m·v₀² = ½·{m}·{v0}² = {=m*v0*v0/2} J."),
          w("f_s = {=m*v0*v0/2}/{d} = {y} N.", "f = {=m*v0*v0/2}/{d} = {y} N.", "F_R = {=m*v0*v0/2}/{d} = {y} N.")]),
      },
      { // k3 kilitlenen tekerlekler: fren izinden sürtünme kuvveti (kN)
        vars: { m: { values: [1000, 1200, 1500, 1600] }, v0: { values: [15, 20, 25] }, d: { values: [20, 25, 30, 40, 50] }, y: "m * v0 * v0 / (2 * d) / 1000" },
        where: [isInt("y", 1), "y < 12", ...dist(["y", "m * v0 * v0 / d / 1000", "m * v0 / d / 1000", "m * 10 / 1000", "m * v0 * v0 / (4 * d) / 1000"], 1)],
        answer: "y", unit: "kN", decimals: 1, distractors: ["m * v0 * v0 / d / 1000", "m * v0 / d / 1000", "m * 10 / 1000", "m * v0 * v0 / (4 * d) / 1000"],
        figure: (v, f) => {
          const s = yatay(f, { a: "car", zem: "beton", vA: "v₀ = " + v.v0 + " m/s", vB: "v = 0", okB: false, d: FC(f, "fren izi " + v.d + " m", "skid mark " + v.d + " m", "Bremsspur " + v.d + " m"), alt: FC(f, "otomobil: " + f.n(v.m) + " kg", "car: " + f.n(v.m) + " kg", "Auto: " + f.n(v.m) + " kg") });
          s.add(f.rect(96, 113, 146, 3, "liq3"));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir otomobil düz yolda {v0} m/s hızla giderken sürücü ani fren yapıyor; tekerlekler kilitleniyor ve otomobil asfaltta {d} m uzunluğunda fren izi bırakarak duruyor. Asfaltın lastiklere uyguladığı sürtünme kuvveti sabit kabul edildiğine göre büyüklüğü kaç kN'dur?",
          "A car of mass {m} kg travelling at {v0} m/s on a level road brakes hard; the wheels lock and the car stops, leaving a {d} m skid mark on the asphalt. Taking the friction force of the asphalt on the tyres as constant, what is its magnitude in kN?",
          "Ein Auto der Masse {m} kg fährt mit {v0} m/s auf ebener Straße, als die Fahrerin eine Vollbremsung macht; die Räder blockieren, und das Auto hält mit einer {d} m langen Bremsspur an. Wie groß ist die als konstant angenommene Reibungskraft des Asphalts auf die Reifen in kN?")),
        steps: X((w) => [
          w("½·m·v₀² = ½·{m}·{v0}² = {=m*v0*v0/2} J; bu enerjinin tamamını sürtünme {d} m boyunca harcar.", "½·m·v₀² = ½·{m}·{v0}² = {=m*v0*v0/2} J; friction removes all of it over {d} m.", "½·m·v₀² = ½·{m}·{v0}² = {=m*v0*v0/2} J; die Reibung zehrt sie auf {d} m ganz auf."),
          w("f_s = {=m*v0*v0/2}/{d} = {=m*v0*v0/(2*d)} N = {y} kN.", "f = {=m*v0*v0/2}/{d} = {=m*v0*v0/(2*d)} N = {y} kN.", "F_R = {=m*v0*v0/2}/{d} = {=m*v0*v0/(2*d)} N = {y} kN.")]),
      },
      { // k4 sandık rampadan yukarı itilir, uçlarda durgun
        vars: { m: { values: [20, 25, 40] }, h: { values: [1, 1.5, 2] }, L: { values: [4, 5, 6] }, F: { values: [100, 150, 200] }, y: "F - m * 10 * h / L" },
        where: ["y > 5", isInt("y"), ...dist(["y", "m * 10 * h / L", "F", "F - m * 10", "F - m * 10 * h"])],
        answer: "y", distractors: ["m * 10 * h / L", "F", "F - m * 10", "F - m * 10 * h"],
        figure: (v, f) => {
          const s = f.svg(340, 190), o = { x: 50, yb: 160, L: 230, aci: 25, aciEt: "", zemin: true, blok: { s: 0.45, w: 40, h: 28, et: v.m + " kg" } };
          s.add(f.egikDuzlem(o));
          const [px, py] = f.egikNokta(o, 0.45), a = (25 * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a), b0 = [px + 22 * ux - 14 * Math.sin(a), py + 22 * uy - 14 * Math.cos(a)];
          s.add(f.arrow(b0[0], b0[1], b0[0] + 46 * ux, b0[1] + 46 * uy, "acc", 8), H(f, b0[0] + 40 * ux + 4, b0[1] + 46 * uy - 14, "F = " + v.F + " N", { cls: "acc", a: "start" }));
          const [tx, ty] = f.egikNokta(o, 1);
          s.add(f.dimV(tx + 16, ty, 160, f.n(v.h) + " m", false, true), H(f, 150, 182, FC(f, "rampa boyu " + v.L + " m; uçlarda sandık durgun", "ramp length " + v.L + " m; crate at rest at both ends", "Rampenlänge " + v.L + " m; Kiste an beiden Enden in Ruhe"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir kamyonun kasasına yükleme yapılırken {m} kg kütleli bir sandık, {L} m uzunluğundaki rampa boyunca rampaya paralel {F} N'luk sabit kuvvetle yukarı itiliyor. Rampanın üst ucu yerden {h} m yüksektedir; sandık rampanın altında durgun hâlden başlayıp üst ucunda durgun hâle geliyor. Rampa boyunca sandığa etki eden sürtünme kuvvetinin büyüklüğü kaç N'dur?",
          "While a lorry is being loaded, a {m} kg crate is pushed up a {L} m long ramp with a constant {F} N force parallel to the ramp. The top of the ramp is {h} m above the ground; the crate starts at rest at the bottom and comes to rest at the top. What is the magnitude, in N, of the friction force on the crate along the ramp?",
          "Beim Beladen eines Lkw wird eine Kiste der Masse {m} kg mit einer zur Rampe parallelen konstanten Kraft von {F} N eine {L} m lange Rampe hinaufgeschoben. Das obere Ende liegt {h} m über dem Boden; die Kiste startet unten aus der Ruhe und ist oben wieder in Ruhe. Wie groß ist die Reibungskraft entlang der Rampe in N?")),
        steps: X((w) => [
          w("Kinetik enerji değişmez: F·L = m·g·h + f_s·L.", "Kinetic energy does not change: F·L = m·g·h + f·L.", "Die kinetische Energie ändert sich nicht: F·L = m·g·h + F_R·L."),
          w("{F}·{L} = {=F*L} J; potansiyel enerji artışı {m}·10·{h} = {=10*m*h} J.", "{F}·{L} = {=F*L} J; gain in potential energy {m}·10·{h} = {=10*m*h} J.", "{F}·{L} = {=F*L} J; Zunahme der Lageenergie {m}·10·{h} = {=10*m*h} J."),
          w("f_s = ({=F*L} − {=10*m*h})/{L} = {y} N.", "f = ({=F*L} − {=10*m*h})/{L} = {y} N.", "F_R = ({=F*L} − {=10*m*h})/{L} = {y} N.")]),
      },
      { // k5 mermi tahta bloğa saplanır: ortalama direnç (kN)
        vars: { mg: { values: [5, 8, 10] }, v0: { values: [200, 300, 400] }, dc: { values: [4, 5, 8, 10] }, y: "mg / 1000 * v0 * v0 / (2 * dc / 100) / 1000" },
        where: [isInt("y", 1), ...dist(["y", "mg / 1000 * v0 * v0 / (dc / 100) / 1000", "mg / 1000 * v0 / (dc / 100) / 1000", "mg * v0 * v0 / (2 * dc) / 1000", "mg / 1000 * v0 * v0 / 2 / 1000"], 1)],
        answer: "y", unit: "kN", decimals: 1, distractors: ["mg / 1000 * v0 * v0 / (dc / 100) / 1000", "mg / 1000 * v0 / (dc / 100) / 1000", "mg * v0 * v0 / (2 * dc) / 1000", "mg / 1000 * v0 * v0 / 2 / 1000"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.rect(180, 40, 70, 80, "obj"), f.line(200, 40, 200, 120, "thin"), f.line(220, 40, 220, 120, "thin"), f.ground(150, 290, 120));
          s.add(f.rect(60, 76, 22, 8, "obj", 3), f.arrow(90, 80, 130, 80, "ln", 7), H(f, 100, 64, "v₀ = " + v.v0 + " m/s", { cls: "b" }));
          s.add(f.rect(180, 77, 30, 6, "liq3"), f.dimH(180, 210, 30, v.dc + " cm", false, true), H(f, 170, 146, FC(f, "mermi: " + v.mg + " g, tahta blok sabit", "bullet: " + v.mg + " g, wooden block fixed", "Geschoss: " + v.mg + " g, Holzblock fest"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir balistik deneyinde {mg} g kütleli bir mermi, yere sabitlenmiş kalın bir tahta bloğa {v0} m/s hızla yatay çarpıyor ve bloğun içinde {dc} cm ilerleyerek duruyor. Tahtanın mermiye uyguladığı ortalama direnç kuvvetinin büyüklüğü kaç kN'dur?",
          "In a ballistics test a {mg} g bullet hits a thick wooden block fixed to the ground horizontally at {v0} m/s and stops after penetrating {dc} cm into it. What is the magnitude, in kN, of the average resistive force of the wood on the bullet?",
          "Bei einem Ballistikversuch trifft ein Geschoss der Masse {mg} g waagerecht mit {v0} m/s auf einen am Boden befestigten dicken Holzblock und bleibt nach {dc} cm darin stecken. Wie groß ist die mittlere Widerstandskraft des Holzes auf das Geschoss in kN?")),
        steps: X((w) => [
          w("Birimler: m = {mg} g = {=mg/1000} kg, d = {dc} cm = {=dc/100} m. E_k = ½·{=mg/1000}·{v0}² = {=mg/1000*v0*v0/2} J.", "Units: m = {mg} g = {=mg/1000} kg, d = {dc} cm = {=dc/100} m. E_k = ½·{=mg/1000}·{v0}² = {=mg/1000*v0*v0/2} J.", "Einheiten: m = {mg} g = {=mg/1000} kg, d = {dc} cm = {=dc/100} m. E_kin = ½·{=mg/1000}·{v0}² = {=mg/1000*v0*v0/2} J."),
          w("F_ort·d = E_k ⇒ F_ort = {=mg/1000*v0*v0/2}/{=dc/100} = {=mg/1000*v0*v0/(2*dc/100)} N = {y} kN.", "F_avg·d = E_k ⇒ F_avg = {=mg/1000*v0*v0/2}/{=dc/100} = {=mg/1000*v0*v0/(2*dc/100)} N = {y} kN.", "F_m·d = E_kin ⇒ F_m = {=mg/1000*v0*v0/2}/{=dc/100} = {=mg/1000*v0*v0/(2*dc/100)} N = {y} kN.")]),
      },
    ],
  });

  // İki rampa arasında yatay pürüzlü bölge (k1, k2 ortak şekil)
  const cukur = (f, o) => pist(f, { hh: 205, yol: [[24, 40], [46, 40], [112, 150], [232, 150], [298, 40], [318, 40]], puruz: [[132, 212, o.pet]], cisim: [42, 27, o.ad || "block", 0.9],
    dimV: [[16, 40, 150, o.h, true], ...(o.h2 ? [[328, 92, 150, o.h2, true]] : [])], dimH: [[132, 212, 190, o.d]], et: [[132, 166, "A", "b"], [212, 166, "B", "b"], ...(o.et || [])] });

  QB.add({
    id: "fiz12-enerji-surtunme-rampa-zor", subject: "fizik", topic: "enerji", grade: 12, level: 3,
    aile: "e12p1-surtunme-isi",
    unit: "m", decimals: 1,
    scenarios: [
      { // k1 iki sürtünmesiz rampa arasında pürüzlü bölge: karşı rampada çıkılan yükseklik
        vars: { m: { values: [2, 4, 5] }, h: { values: [2, 3, 4, 5] }, fs: { values: [4, 5, 8, 10] }, d: { values: [1, 2, 3] }, y: "h - fs * d / (10 * m)" },
        where: ["y > 0.3", isInt("y", 1), ...dist(["y", "fs * d / (10 * m)", "h - fs * d / m", "h", "h - 2 * fs * d / (10 * m)"], 1)],
        answer: "y", distractors: ["fs * d / (10 * m)", "h - fs * d / m", "h", "h - 2 * fs * d / (10 * m)"],
        figure: (v, f) => { const s = cukur(f, { pet: "f = " + v.fs + " N", h: v.h + " m", h2: "h′ = ?", d: v.d + " m" }); s.add(f.line(268, 92, 334, 92, "dash"), H(f, 170, 20, v.m + " kg, v₀ = 0", { cls: "b" })); return s; },
        text: X((w) => w("Kütlesi {m} kg olan küçük bir blok, sürtünmesiz bir rampada {h} m yükseklikten durgun hâlde bırakılıyor. Blok, iki rampa arasındaki {d} m uzunluğundaki yatay AB bölgesinden geçiyor; bu bölgede bloğa {fs} N'luk sabit sürtünme kuvveti etki ediyor, rampalar ise sürtünmesizdir. Blok karşıdaki rampada ilk seferde en fazla kaç m yükseğe çıkar?",
          "A small {m} kg block is released from rest at a height of {h} m on a frictionless ramp. It crosses the {d} m long level section AB between two ramps, where a constant friction force of {fs} N acts; the ramps themselves are frictionless. What is the greatest height, in m, the block reaches on the opposite ramp the first time?",
          "Ein kleiner Block der Masse {m} kg wird auf einer reibungsfreien Rampe in {h} m Höhe aus der Ruhe losgelassen. Er durchquert den {d} m langen waagerechten Abschnitt AB zwischen zwei Rampen, auf dem eine konstante Reibungskraft von {fs} N wirkt; die Rampen sind reibungsfrei. Welche größte Höhe in m erreicht er beim ersten Mal auf der gegenüberliegenden Rampe?")),
        steps: X((w) => [
          w("Başlangıç enerjisi: m·g·h = {m}·10·{h} = {=10*m*h} J.", "Initial energy: m·g·h = {m}·10·{h} = {=10*m*h} J.", "Anfangsenergie: m·g·h = {m}·10·{h} = {=10*m*h} J."),
          w("AB'de bir geçişte sürtünmenin harcadığı enerji: {fs}·{d} = {=fs*d} J. Kalan: {=10*m*h-fs*d} J.", "Energy lost to friction in one crossing of AB: {fs}·{d} = {=fs*d} J. Remaining: {=10*m*h-fs*d} J.", "Reibungsverlust bei einer Durchquerung von AB: {fs}·{d} = {=fs*d} J. Rest: {=10*m*h-fs*d} J."),
          w("h′ = {=10*m*h-fs*d}/({m}·10) = {y} m.", "h′ = {=10*m*h-fs*d}/({m}·10) = {y} m.", "h′ = {=10*m*h-fs*d}/({m}·10) = {y} m.")]),
      },
      { // k2 aynı düzenek: blok gidip gelerek nerede durur?
        vars: { m: { values: [1, 2] }, fs: { values: [2, 4, 5] }, d: { values: [2, 4] }, n: { values: [2, 3, 4, 5] }, r: { values: [0.5, 1, 1.5] }, h: "fs * (n * d + r) / (10 * m)", y: "r + (1 - pow(-1, n)) / 2 * (d - 2 * r)" },
        where: ["r < d", "h <= 6", isInt("h", 2), ...dist(["y", "n * d + r", "d / 2", "d - y", "n * d + r - d"], 1)],
        answer: "y", distractors: ["n * d + r", "d / 2", "d - y", "n * d + r - d"],
        figure: (v, f) => { const s = cukur(f, { pet: "f = " + v.fs + " N", h: f.n(v.h) + " m", d: v.d + " m" }); s.add(H(f, 170, 20, v.m + " kg, v₀ = 0", { cls: "b" })); return s; },
        text: X((w) => w("Kütlesi {m} kg olan bir blok, sürtünmesiz bir rampada {h} m yükseklikten durgun hâlde bırakılıyor. Blok iki sürtünmesiz rampa arasında gidip geliyor ve her seferinde {d} m uzunluğundaki yatay AB bölgesinden geçiyor; bu bölgede bloğa {fs} N'luk sabit sürtünme kuvveti etki ediyor. Blok sonunda durduğunda bulunduğu nokta A'dan kaç m uzaktadır?",
          "A {m} kg block is released from rest at a height of {h} m on a frictionless ramp. It moves back and forth between two frictionless ramps, crossing the {d} m long level section AB each time, where a constant friction force of {fs} N acts. When the block finally stops, how far, in m, is it from A?",
          "Ein Block der Masse {m} kg wird auf einer reibungsfreien Rampe in {h} m Höhe aus der Ruhe losgelassen. Er pendelt zwischen zwei reibungsfreien Rampen hin und her und durchquert jedes Mal den {d} m langen waagerechten Abschnitt AB, auf dem eine konstante Reibungskraft von {fs} N wirkt. Wie weit in m von A entfernt kommt er schließlich zum Stehen?")),
        steps: X((w) => [
          w("Enerjinin tamamı AB'de harcanır: f_s·s = m·g·h ⇒ s = {=10*m*h}/{fs} = {=n*d+r} m (AB'de alınan toplam yol).", "All the energy is used up on AB: f·s = m·g·h ⇒ s = {=10*m*h}/{fs} = {=n*d+r} m (total path on AB).", "Die gesamte Energie wird auf AB verbraucht: F_R·s = m·g·h ⇒ s = {=10*m*h}/{fs} = {=n*d+r} m (Gesamtweg auf AB)."),
          w("s = {n}·{d} + {r}: blok AB'yi {n} kez tamamen geçer, sonra {r} m daha gider.", "s = {n}·{d} + {r}: the block crosses AB fully {n} times, then moves another {r} m.", "s = {n}·{d} + {r}: Der Block durchquert AB {n}-mal vollständig und gleitet dann noch {r} m."),
          w("Tek sayıda tam geçişten sonra B'den A'ya, çift sayıdakinden sonra A'dan B'ye gider. Durduğu nokta A'dan {y} m uzaktadır.", "After an odd number of full crossings it moves from B towards A, after an even number from A towards B. It stops {y} m from A.", "Nach einer ungeraden Zahl voller Durchquerungen läuft er von B nach A, nach einer geraden von A nach B. Er bleibt {y} m von A entfernt stehen.")]),
      },
      { // k3 kayakçı: sürtünmeli yokuş, ardından sürtünmeli düzlük
        vars: { m: { values: [60, 70, 80] }, h: { values: [10, 15, 20] }, L: { values: [40, 50, 60] }, f1: { values: [30, 40, 50] }, f2: { values: [60, 70, 80, 100] }, y: "(10 * m * h - f1 * L) / f2" },
        where: ["h < L / 2", "y > 5", isInt("y"), ...dist(["y", "10 * m * h / f2", "(10 * m * h - f1 * L) / f1", "(10 * m * h - f1 * h) / f2", "(10 * m * h + f1 * L) / f2"])],
        answer: "y", decimals: 0, distractors: ["10 * m * h / f2", "(10 * m * h - f1 * L) / f1", "(10 * m * h - f1 * h) / f2", "(10 * m * h + f1 * L) / f2"],
        figure: (v, f) => pist(f, { yol: [[24, 40], [44, 40], [150, 150], [320, 150]], puruz: [[150, 316, FC(f, "düzlük: " + v.f2 + " N", "level: " + v.f2 + " N", "Ebene: " + v.f2 + " N")]], cisim: [40, 27, "person", 1],
          dimV: [[14, 40, 150, v.h + " m", true]], et: [[106, 82, FC(f, "yokuş: " + v.L + " m, " + v.f1 + " N", "slope: " + v.L + " m, " + v.f1 + " N", "Hang: " + v.L + " m, " + v.f1 + " N"), "mut", "start"], [60, 22, v.m + " kg, v₀ = 0", "b", "start"]] }),
        text: X((w) => w("Ekipmanıyla birlikte {m} kg olan bir kayakçı, {h} m yüksekliğindeki bir yokuşun tepesinden durgun hâlde kaymaya başlıyor. Yokuşun eğik yüzey boyunca uzunluğu {L} m'dir ve yokuşta kayakçıya {f1} N'luk sürtünme kuvveti etki ediyor. Yokuşun dibinden sonraki yatay alanda sürtünme kuvveti {f2} N'dur. Kayakçı kendini itmediğine göre yatay alanda kaç m ilerledikten sonra durur?",
          "A skier with gear ({m} kg) starts from rest at the top of a {h} m high slope. The slope is {L} m long along its surface, and a friction force of {f1} N acts on the skier there. On the level area after the foot of the slope the friction force is {f2} N. If the skier does not push, how far, in m, does the skier travel on the level before stopping?",
          "Eine Skifahrerin mit Ausrüstung ({m} kg) startet aus der Ruhe oben an einem {h} m hohen Hang. Der Hang ist entlang der Oberfläche {L} m lang; dort wirkt eine Reibungskraft von {f1} N. Auf der Ebene nach dem Hangende beträgt die Reibungskraft {f2} N. Wie weit in m gleitet sie auf der Ebene, bis sie steht, wenn sie sich nicht anschiebt?")),
        steps: X((w) => [
          w("Yokuşun dibindeki kinetik enerji: m·g·h − f₁·L = {=10*m*h} − {=f1*L} = {=10*m*h-f1*L} J.", "Kinetic energy at the foot: m·g·h − f₁·L = {=10*m*h} − {=f1*L} = {=10*m*h-f1*L} J.", "Kinetische Energie am Hangende: m·g·h − F₁·L = {=10*m*h} − {=f1*L} = {=10*m*h-f1*L} J."),
          w("Yatayda bu enerjiyi f₂ harcar: f₂·x = {=10*m*h-f1*L} J.", "On the level f₂ uses it up: f₂·x = {=10*m*h-f1*L} J.", "Auf der Ebene zehrt F₂ sie auf: F₂·x = {=10*m*h-f1*L} J."),
          w("x = {=10*m*h-f1*L}/{f2} = {y} m.", "x = {=10*m*h-f1*L}/{f2} = {y} m.", "x = {=10*m*h-f1*L}/{f2} = {y} m.")]),
      },
      { // k4 kamyon motor kapalı yokuş aşağı iner
        vars: { m: { values: [10000, 15000, 20000] }, v0: { values: [10, 15, 20] }, h: { values: [10, 15, 20, 25] }, s: { values: [200, 250, 400, 500] }, fs: { values: [2000, 3000, 4000, 5000] }, y: "sqrt(v0 * v0 + 20 * h - 2 * fs * s / m)" },
        where: ["20 * h > 2 * fs * s / m + 1", isInt("y"), "y <= 30", ...dist(["y", "sqrt(v0 * v0 + 20 * h)", "sqrt(20 * h - 2 * fs * s / m)", "v0 + sqrt(20 * h - 2 * fs * s / m)", "sqrt(v0 * v0 + 20 * h - fs * s / m)"])],
        answer: "y", unit: "m/s", decimals: 0, distractors: ["sqrt(v0 * v0 + 20 * h)", "sqrt(20 * h - 2 * fs * s / m)", "v0 + sqrt(20 * h - 2 * fs * s / m)", "sqrt(v0 * v0 + 20 * h - fs * s / m)"],
        figure: (v, f) => pist(f, { yol: [[20, 60], [50, 60], [270, 150], [320, 150]], cisim: [46, 47, "car", 1], soluk: [[296, 137, "car", 1]], dimV: [[12, 60, 150, v.h + " m", true]],
          et: [[46, 26, "v₀ = " + v.v0 + " m/s", "b"], [296, 112, "v = ?", "b"], [150, 92, FC(f, "yol " + v.s + " m, direnç " + f.n(v.fs) + " N", "path " + v.s + " m, resistance " + f.n(v.fs) + " N", "Weg " + v.s + " m, Widerstand " + f.n(v.fs) + " N"), "mut", "start"]], ok: [[30, 38, 62, 38]] }),
        text: X((w) => w("Kütlesi {m} kg olan bir kamyon, bir dağ yolunun {v0} m/s hızla girdiği iniş bölümünde motoru boşta kayıyor. İniş boyunca kamyon {s} m yol alıyor ve {h} m alçalıyor; kamyona hareket yönüne zıt toplam {fs} N'luk sabit direnç kuvveti etki ediyor. Kamyonun inişin sonundaki hızı kaç m/s'dir?",
          "A lorry of mass {m} kg coasts in neutral on the downhill part of a mountain road, which it enters at {v0} m/s. Along the descent it travels {s} m and drops {h} m; a constant total resistive force of {fs} N acts against its motion. What is the lorry's speed, in m/s, at the end of the descent?",
          "Ein Lkw der Masse {m} kg rollt im Leerlauf den Gefällabschnitt einer Bergstraße hinab, in den er mit {v0} m/s einfährt. Auf dem Gefälle legt er {s} m zurück und verliert {h} m Höhe; gegen die Bewegung wirkt ein konstanter Gesamtwiderstand von {fs} N. Wie schnell in m/s ist er am Ende des Gefälles?")),
        steps: X((w) => [
          w("Kazanılan: m·g·h = {=10*m*h} J; dirençlerin harcadığı: {fs}·{s} = {=fs*s} J.", "Gained: m·g·h = {=10*m*h} J; used by resistance: {fs}·{s} = {=fs*s} J.", "Gewonnen: m·g·h = {=10*m*h} J; vom Widerstand verbraucht: {fs}·{s} = {=fs*s} J."),
          w("½·m·v² = ½·m·v₀² + {=10*m*h} − {=fs*s} ⇒ v² = {=v0*v0} + 2·{=10*m*h-fs*s}/{m} = {=y*y}.", "½·m·v² = ½·m·v₀² + {=10*m*h} − {=fs*s} ⇒ v² = {=v0*v0} + 2·{=10*m*h-fs*s}/{m} = {=y*y}.", "½·m·v² = ½·m·v₀² + {=10*m*h} − {=fs*s} ⇒ v² = {=v0*v0} + 2·{=10*m*h-fs*s}/{m} = {=y*y}."),
          w("v = {y} m/s.", "v = {y} m/s.", "v = {y} m/s.")]),
      },
      { // k5 kutu sürtünmeli eğik banttan yukarı atılır
        vars: { i: { values: [1, 2] }, sn: "pick(i, 0.6, 0.5)", m: { values: [2, 4, 5] }, v0: { values: [4, 6, 8] }, fs: { values: [2, 4, 6, 10] }, y: "m * v0 * v0 / (2 * (10 * m * sn + fs))" },
        where: [isInt("y", 1), ...dist(["y", "v0 * v0 / (2 * 10 * sn)", "m * v0 * v0 / (2 * fs)", "m * v0 * v0 / (2 * (10 * m + fs))", "m * v0 * v0 / (10 * m * sn + fs)"], 1)],
        answer: "y", distractors: ["v0 * v0 / (2 * 10 * sn)", "m * v0 * v0 / (2 * fs)", "m * v0 * v0 / (2 * (10 * m + fs))", "m * v0 * v0 / (10 * m * sn + fs)"],
        figure: (v, f) => {
          const a = v.i === 1 ? 37 : 30, s = f.svg(340, 190), o = { x: 40, yb: 160, L: 165, aci: a, aciEt: a + "°", zemin: true, blok: { s: 0.15, w: 34, h: 24, et: v.m + " kg" } };
          s.add(f.egikDuzlem(o));
          const [px, py] = f.egikNokta(o, 0.3), r = (a * Math.PI) / 180;
          s.add(f.arrow(px - 30 * Math.sin(r), py - 30 * Math.cos(r), px - 30 * Math.sin(r) + 40 * Math.cos(r), py - 30 * Math.cos(r) - 40 * Math.sin(r), "ln", 7), H(f, px - 36 * Math.sin(r) - 6, py - 36 * Math.cos(r) - 6, "v₀ = " + v.v0 + " m/s", { cls: "b", a: "end" }));
          s.add(H(f, 200, 182, FC(f, "sin " + a + "° = " + f.n(v.sn) + "; sürtünme " + v.fs + " N", "sin " + a + "° = " + f.n(v.sn) + "; friction " + v.fs + " N", "sin " + a + "° = " + f.n(v.sn) + "; Reibung " + v.fs + " N"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Hareket etmeyen eğik bir bant konveyörün alt ucundaki {m} kg kütleli bir koliye, bant boyunca yukarı yönde {v0} m/s hız veriliyor. Bandın eğim açısının sinüsü {sn} ve koliye bant boyunca {fs} N'luk sabit sürtünme kuvveti etki ediyor. Koli bant üzerinde en fazla kaç m yol alır?",
          "A {m} kg parcel at the lower end of a stationary inclined conveyor belt is given a speed of {v0} m/s up along the belt. The sine of the belt's angle is {sn}, and a constant friction force of {fs} N acts on the parcel along the belt. What is the greatest distance, in m, the parcel travels along the belt?",
          "Ein Paket der Masse {m} kg am unteren Ende eines stillstehenden schrägen Förderbands erhält eine Geschwindigkeit von {v0} m/s bandaufwärts. Der Sinus des Neigungswinkels ist {sn}, und längs des Bands wirkt eine konstante Reibungskraft von {fs} N. Welche größte Strecke in m legt das Paket auf dem Band zurück?")),
        steps: X((w) => [
          w("Koli x yolu alınca m·g·x·sin α yükselir ve sürtünme f_s·x iş harcar: ½·m·v₀² = (m·g·sin α + f_s)·x.", "Over a distance x the parcel rises x·sin α and friction does f·x: ½·m·v₀² = (m·g·sin α + f)·x.", "Auf der Strecke x steigt das Paket um x·sin α, und die Reibung verrichtet F_R·x: ½·m·v₀² = (m·g·sin α + F_R)·x."),
          w("½·{m}·{v0}² = {=m*v0*v0/2} J; m·g·sin α + f_s = {=10*m*sn} + {fs} = {=10*m*sn+fs} N.", "½·{m}·{v0}² = {=m*v0*v0/2} J; m·g·sin α + f = {=10*m*sn} + {fs} = {=10*m*sn+fs} N.", "½·{m}·{v0}² = {=m*v0*v0/2} J; m·g·sin α + F_R = {=10*m*sn} + {fs} = {=10*m*sn+fs} N."),
          w("x = {=m*v0*v0/2}/{=10*m*sn+fs} = {y} m.", "x = {=m*v0*v0/2}/{=10*m*sn+fs} = {y} m.", "x = {=m*v0*v0/2}/{=10*m*sn+fs} = {y} m.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "e12p1-yay-enerji" (12 | enerji | kolay, orta, zor): yayın esneklik potansiyel enerjisi (FİZ.12.2.3) ve dönüşümler (FİZ.12.2.5)
  // =====================================================================================
  // Yatay yay + cisim (duvar solda). o: {ad, tur, xO (doğal boy ucu), xc (cisim merkezi), et: [[x, y, yazı, cls, a]], dimH: [[x1, x2, y, et]], zem}
  const yayY = (f, o) => {
    const s = f.svg(340, o.hh || 150);
    s.add(f.yatayYay({ xW: 30, yZ: o.yZ || 100, xc: o.xc || 140, bw: o.bw || 44, bh: o.bh || 30, tur: o.tur || "crate", ad: o.ad, xEnd: o.xEnd || 320, xO: o.xO, adO: o.adO, zemin: o.zem }));
    for (const [x1, x2, y, et] of o.dimH || []) s.add(f.dimH(x1, x2, y, et, false, true));
    for (const [x, y, t, c, a] of o.et || []) s.add(H(f, x, y, t, { cls: c || "b", a: a || "middle" }));
    for (const [x1, y1, x2, y2, c] of o.ok || []) s.add(f.arrow(x1, y1, x2, y2, c || "ln", 7));
    return s;
  };
  // Yerde düşey yay + üstünde tabla. o: {yT (tabla y, doğal boy), yS (sıkışık tabla y; yoksa yT), ust: (s, xc, ytab) => şekil, et, dimV}
  const yayD = (f, o) => {
    const s = f.svg(300, o.hh || 210), yz = o.yz || 190, xc = 150, yt = o.yS || o.yT;
    s.add(f.ground(70, 230, yz), f.yayCiz(xc, yz, xc, yt + 4, 9, 9), f.rect(xc - 26, yt, 52, 5, "obj"));
    if (o.yS) s.add(f.line(xc - 40, o.yT, xc + 40, o.yT, "dash"));
    if (o.ust) o.ust(s, xc, yt);
    for (const [x, y1, y2, et, sol] of o.dimV || []) s.add(f.dimV(x, y1, y2, et, sol, true));
    for (const [x, y, t, c, a] of o.et || []) s.add(H(f, x, y, t, { cls: c || "b", a: a || "middle" }));
    return s;
  };

  QB.add({
    id: "fiz12-enerji-yay-potansiyel-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12p1-yay-enerji",
    unit: "J", decimals: 1,
    scenarios: [
      { // k1 otomobil süspansiyon yayı
        vars: { k: { values: [20000, 25000, 40000, 50000] }, x: { values: [2, 4, 5, 6] }, y: "k * pow(x / 100, 2) / 2" },
        where: [isInt("y", 1), ...dist(["y", "k * x / 100 / 2", "k * pow(x / 100, 2)", "k * pow(x / 100, 2) / 4", "k * x / 100"], 1)],
        answer: "y", distractors: ["k * x / 100 / 2", "k * pow(x / 100, 2)", "k * pow(x / 100, 2) / 4", "k * x / 100"],
        figure: (v, f) => yayD(f, { yT: 90, yS: 110, dimV: [[200, 90, 110, v.x + " cm", false]], ust: (s, xc, yt) => s.add(f.rect(xc - 60, yt - 30, 120, 30, "obj", 4), H(f, xc, yt - 15, FC(f, "araç gövdesi", "car body", "Karosserie"))), et: [[150, 204, "k = " + f.n(v.k) + " N/m", "mut"]] }),
        text: X((w) => w("Bir otomobilin tekerleklerinden birinin süspansiyon yayının yay sabiti {k} N/m'dir. Yolcular bindiğinde bu yay doğal boyundan {x} cm daha sıkışıyor. Yay doğal boyundan {x} cm sıkışmış hâlde iken yayda depolanan esneklik potansiyel enerjisi kaç J'dir?",
          "The suspension spring at one wheel of a car has a spring constant of {k} N/m. When passengers get in, this spring is compressed {x} cm from its natural length. How much elastic potential energy, in J, is stored in the spring when it is compressed {x} cm?",
          "Die Federung an einem Rad eines Autos hat eine Federkonstante von {k} N/m. Steigen Fahrgäste ein, wird diese Feder um {x} cm gegenüber ihrer entspannten Länge zusammengedrückt. Wie viel Spannenergie in J ist dann in der Feder gespeichert?")),
        steps: X((w) => [
          w("x = {x} cm = {=x/100} m. Yay enerjisi E = ½·k·x².", "x = {x} cm = {=x/100} m. Spring energy E = ½·k·x².", "x = {x} cm = {=x/100} m. Spannenergie E = ½·k·x²."),
          w("E = ½·{k}·{=x/100}² = {y} J.", "E = ½·{k}·{=x/100}² = {y} J.", "E = ½·{k}·{=x/100}² = {y} J.")]),
      },
      { // k2 dinamometre: asılı kütle ve uzama verilir
        vars: { m: { values: [0.5, 1, 2, 4] }, x: { values: [2, 4, 5, 10] }, y: "10 * m * (x / 100) / 2" },
        where: [isInt("y", 2), ...dist(["y", "10 * m * x / 100", "m * x / 100 / 2", "10 * m * x / 2", "10 * m * pow(x / 100, 2) / 2"], 2)],
        answer: "y", decimals: 2, distractors: ["10 * m * x / 100", "m * x / 100 / 2", "10 * m * x / 2", "10 * m * pow(x / 100, 2) / 2"],
        figure: (v, f) => { const s = f.svg(300, 200); s.add(f.duseyYay({ cx: 150, yT: 20, yc: 140, bw: 34, bh: 30, tur: "weight", ad: f.n(v.m) + " kg", yO: 100, adO: FC(f, "doğal boy", "natural length", "entspannt") })); s.add(f.dimV(200, 100, 125, v.x + " cm", false, true)); return s; },
        text: X((w) => w("Bir laboratuvar dinamometresinin yayına {m} kg kütleli bir cisim asıldığında yay, cisim dengede dururken doğal boyundan {x} cm uzuyor. Bu durumda yayda depolanan esneklik potansiyel enerjisi kaç J'dir?",
          "When a {m} kg mass is hung from the spring of a laboratory spring balance, the spring is stretched {x} cm beyond its natural length with the mass at rest in equilibrium. How much elastic potential energy, in J, is stored in the spring then?",
          "Hängt man an die Feder eines Labor-Federkraftmessers einen Körper der Masse {m} kg, so ist die Feder im Gleichgewicht um {x} cm gegenüber der entspannten Länge gedehnt. Wie viel Spannenergie in J ist dann in der Feder gespeichert?")),
        steps: X((w) => [
          w("Dengede yay kuvveti ağırlığa eşit: k·x = m·g ⇒ k = {=10*m}/{=x/100} = {=10*m/(x/100)} N/m.", "In equilibrium the spring force equals the weight: k·x = m·g ⇒ k = {=10*m}/{=x/100} = {=10*m/(x/100)} N/m.", "Im Gleichgewicht ist die Federkraft gleich dem Gewicht: k·x = m·g ⇒ k = {=10*m}/{=x/100} = {=10*m/(x/100)} N/m."),
          w("E = ½·k·x² = ½·{=10*m/(x/100)}·{=x/100}² = {y} J (kısaca ½·m·g·x).", "E = ½·k·x² = ½·{=10*m/(x/100)}·{=x/100}² = {y} J (in short ½·m·g·x).", "E = ½·k·x² = ½·{=10*m/(x/100)}·{=x/100}² = {y} J (kurz ½·m·g·x).")]),
      },
      { // k3 oyuncak tabanca: en büyük kuvvet ve sıkışma
        vars: { F: { values: [20, 30, 40, 50] }, x: { values: [4, 5, 6, 8] }, y: "F * (x / 100) / 2" },
        where: [isInt("y", 2), ...dist(["y", "F * x / 100", "F * x / 2", "F / (x / 100) / 2", "F * pow(x / 100, 2) / 2"], 2)],
        answer: "y", decimals: 2, distractors: ["F * x / 100", "F * x / 2", "F / (x / 100) / 2", "F * pow(x / 100, 2) / 2"],
        figure: (v, f) => { const s = yayY(f, { tur: "puck", bw: 30, bh: 22, xc: 110, xO: 160, adO: FC(f, "doğal boy", "natural length", "entspannt"), dimH: [[95, 160, 52, v.x + " cm"]], et: [[200, 132, FC(f, "tam sıkışık: F = " + v.F + " N", "fully compressed: F = " + v.F + " N", "voll gespannt: F = " + v.F + " N"), "mut"]] }); s.add(f.rect(20, 66, 300, 4, "thin")); return s; },
        text: X((w) => w("Köpük mermili bir oyuncak tabancanın yayı, kurulduğunda doğal boyundan {x} cm sıkışıyor. Yayı bu kadar sıkıştırmak için gereken kuvvet sıkışmayla doğru orantılı olarak artıyor ve sonunda {F} N oluyor. Kurulu yayda depolanan esneklik potansiyel enerjisi kaç J'dir?",
          "The spring of a foam-dart toy gun is compressed {x} cm from its natural length when the gun is cocked. The force needed grows in proportion to the compression and reaches {F} N at the end. How much elastic potential energy, in J, is stored in the cocked spring?",
          "Die Feder einer Spielzeugpistole mit Schaumstoffpfeilen wird beim Spannen um {x} cm zusammengedrückt. Die nötige Kraft wächst proportional zur Stauchung und erreicht am Ende {F} N. Wie viel Spannenergie in J ist in der gespannten Feder gespeichert?")),
        steps: X((w) => [
          w("Kuvvet 0'dan {F} N'a doğrusal artar; iş, F–x grafiğindeki üçgenin alanıdır: E = ½·F·x.", "The force rises linearly from 0 to {F} N; the work is the triangle under the F–x graph: E = ½·F·x.", "Die Kraft steigt linear von 0 auf {F} N; die Arbeit ist das Dreieck unter dem F-x-Diagramm: E = ½·F·x."),
          w("E = ½·{F}·{=x/100} = {y} J.", "E = ½·{F}·{=x/100} = {y} J.", "E = ½·{F}·{=x/100} = {y} J.")]),
      },
      { // k4 göğüs çekeri (egzersiz yayı) germe
        vars: { k: { values: [200, 250, 400, 500] }, x: { values: [10, 15, 20] }, t: "2 * x", y: "k * pow(t / 100, 2) / 2" },
        where: [isInt("y", 1), ...dist(["y", "k * pow(x / 100, 2) / 2", "k * pow(x / 100, 2)", "k * t / 100 / 2", "k * pow(t / 100, 2)"], 1)],
        answer: "y", distractors: ["k * pow(x / 100, 2) / 2", "k * pow(x / 100, 2)", "k * t / 100 / 2", "k * pow(t / 100, 2)"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.line(40, 50, 40, 110, "ln thick"), f.line(300, 50, 300, 110, "ln thick"), f.yayCiz(40, 80, 300, 80, 16, 8), f.line(110, 50, 110, 112, "dash"), f.line(230, 50, 230, 112, "dash"));
          s.add(f.dimH(110, 230, 38, FC(f, "doğal boy", "natural length", "entspannt"), false, true), f.dimH(230, 300, 128, v.x + " cm", false, true), f.dimH(40, 110, 128, v.x + " cm", false, true));
          s.add(H(f, 170, 100, "k = " + v.k + " N/m", { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Spor salonunda kullanılan yaylı bir göğüs açıcının yay sabiti {k} N/m'dir. Sporcu tutamaçları iki yana çekerek yayı doğal boyundan toplam {t} cm uzatıyor. Yayda depolanan esneklik potansiyel enerjisi kaç J'dir?",
          "A spring chest expander in a gym has a spring constant of {k} N/m. An athlete pulls the handles apart, stretching the spring a total of {t} cm beyond its natural length. How much elastic potential energy, in J, is stored in the spring?",
          "Ein Federexpander im Fitnessstudio hat eine Federkonstante von {k} N/m. Eine Sportlerin zieht die Griffe auseinander und dehnt die Feder insgesamt um {t} cm über die entspannte Länge. Wie viel Spannenergie in J ist in der Feder gespeichert?")),
        steps: X((w) => [
          w("Toplam uzama yayın boyundaki değişimdir: x = {t} cm = {=t/100} m (iki yana çekmek iki ayrı x vermez).", "The total stretch is the change in the spring's length: x = {t} cm = {=t/100} m (pulling both ends gives one stretch, not two).", "Die Gesamtdehnung ist die Längenänderung der Feder: x = {t} cm = {=t/100} m (Ziehen an beiden Enden ergibt eine Dehnung, nicht zwei)."),
          w("E = ½·{k}·{=t/100}² = {y} J.", "E = ½·{k}·{=t/100}² = {y} J.", "E = ½·{k}·{=t/100}² = {y} J.")]),
      },
      { // k5 tampon yayı: depolanan enerjiden sıkışma (cm)
        vars: { k: { values: [20000, 50000, 80000] }, E: { values: [100, 250, 400, 625, 900] }, y: "sqrt(2 * E / k) * 100" },
        where: [isInt("y"), ...dist(["y", "2 * E / k * 100", "sqrt(E / k) * 100", "sqrt(2 * E / k)", "E / k * 100"])],
        answer: "y", unit: "cm", decimals: 0, distractors: ["2 * E / k * 100", "sqrt(E / k) * 100", "sqrt(2 * E / k)", "E / k * 100"],
        figure: (v, f) => { const s = f.svg(340, 150); s.add(f.zemin("ray", 16, 324, 110), f.duvar(300, 50, 110, 1), f.yayCiz(240, 86, 300, 86, 8, 9), f.rect(234, 74, 6, 26, "obj"), f.simgeBuyuk("train", 190, 97, 1.1)); s.add(H(f, 270, 60, "k = " + f.n(v.k) + " N/m", { cls: "mut" }), H(f, 120, 132, FC(f, "tampon yayı " + v.E + " J depoluyor", "buffer spring stores " + v.E + " J", "Prellfeder speichert " + v.E + " J"), { cls: "mut" })); return s; },
        text: X((w) => w("Bir demir yolu deposunun sonundaki tampon yayının yay sabiti {k} N/m'dir. Yavaşça gelen bir vagon tampona çarpıp duruncaya kadar yayda {E} J esneklik potansiyel enerjisi depolanıyor. Yay en fazla kaç cm sıkışmıştır?",
          "A buffer spring at the end of a railway siding has a spring constant of {k} N/m. A slowly moving wagon hits it, and by the time the wagon stops {E} J of elastic potential energy is stored in the spring. By how many cm is the spring compressed at most?",
          "Eine Prellfeder am Ende eines Abstellgleises hat eine Federkonstante von {k} N/m. Ein langsam rollender Waggon stößt dagegen; bis er steht, werden {E} J Spannenergie in der Feder gespeichert. Um wie viele cm ist die Feder höchstens zusammengedrückt?")),
        steps: X((w) => [
          w("E = ½·k·x² ⇒ x² = 2·E/k = 2·{E}/{k} = {=2*E/k} m².", "E = ½·k·x² ⇒ x² = 2·E/k = 2·{E}/{k} = {=2*E/k} m².", "E = ½·k·x² ⇒ x² = 2·E/k = 2·{E}/{k} = {=2*E/k} m²."),
          w("x = {=sqrt(2*E/k)} m = {y} cm.", "x = {=sqrt(2*E/k)} m = {y} cm.", "x = {=sqrt(2*E/k)} m = {y} cm.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-yay-donusum-orta", subject: "fizik", topic: "enerji", grade: 12, level: 2,
    aile: "e12p1-yay-enerji",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 langırt fırlatıcısı: yatay yay bilyeyi fırlatır
        vars: { k: { values: [200, 250, 500, 800, 1000, 2000] }, m: { values: [0.05, 0.08, 0.1, 0.2] }, x: { values: [4, 5, 8, 10] }, y: "(x / 100) * sqrt(k / m)" },
        where: [isInt("y", 1), "y <= 12", ...dist(["y", "(x / 100) * k / m", "(x / 100) * sqrt(k / (2 * m))", "x * sqrt(k / m)", "pow(x / 100, 2) * k / m"], 1)],
        answer: "y", distractors: ["(x / 100) * k / m", "(x / 100) * sqrt(k / (2 * m))", "x * sqrt(k / m)", "pow(x / 100, 2) * k / m"],
        figure: (v, f) => yayY(f, { tur: "marble", bw: 22, bh: 22, xc: 100, xO: 140, adO: FC(f, "doğal boy", "natural length", "entspannt"), dimH: [[89, 140, 60, v.x + " cm"]], et: [[230, 70, "v = ?", "b"], [230, 128, FC(f, "bilye: " + f.n(v.m) + " kg, k = " + v.k + " N/m", "ball: " + f.n(v.m) + " kg, k = " + v.k + " N/m", "Kugel: " + f.n(v.m) + " kg, k = " + v.k + " N/m"), "mut"]], ok: [[210, 84, 250, 84]] }),
        text: X((w) => w("Bir langırt makinesinin fırlatıcısında yay sabiti {k} N/m olan yatay bir yay, önündeki {m} kg kütleli bilyeyle birlikte {x} cm sıkıştırılıp bırakılıyor. Sürtünmeler ihmal edildiğine göre bilye yaydan kaç m/s hızla ayrılır?",
          "In the launcher of a pinball machine a horizontal spring with spring constant {k} N/m is compressed {x} cm together with a {m} kg ball in front of it and released. Ignoring friction, at what speed, in m/s, does the ball leave the spring?",
          "Im Abschussmechanismus eines Flipperautomaten wird eine waagerechte Feder mit der Federkonstante {k} N/m zusammen mit einer Kugel der Masse {m} kg um {x} cm gestaucht und losgelassen. Mit welcher Geschwindigkeit in m/s verlässt die Kugel die Feder, wenn Reibung vernachlässigt wird?")),
        steps: X((w) => [
          w("Yay enerjisi bilyenin kinetik enerjisine dönüşür: ½·k·x² = ½·m·v².", "The spring energy becomes the ball's kinetic energy: ½·k·x² = ½·m·v².", "Die Spannenergie wird zur kinetischen Energie der Kugel: ½·k·x² = ½·m·v²."),
          w("v = x·√(k/m) = {=x/100}·√({k}/{m}) = {y} m/s.", "v = x·√(k/m) = {=x/100}·√({k}/{m}) = {y} m/s.", "v = x·√(k/m) = {=x/100}·√({k}/{m}) = {y} m/s.")]),
      },
      { // k2 zıplayan oyuncak: yay düşey fırlatır, yükseklik
        vars: { k: { values: [400, 500, 800, 1000] }, m: { values: [0.05, 0.1, 0.2] }, x: { values: [2, 3, 4, 5] }, y: "k * pow(x / 100, 2) / (2 * 10 * m)" },
        where: [isInt("y", 1), "y >= 0.2", "y <= 5", ...dist(["y", "k * pow(x / 100, 2) / (10 * m)", "k * (x / 100) / (2 * 10 * m)", "k * pow(x / 100, 2) / (2 * m)", "sqrt(k * pow(x / 100, 2) / m)"], 1)],
        answer: "y", unit: "m", distractors: ["k * pow(x / 100, 2) / (10 * m)", "k * (x / 100) / (2 * 10 * m)", "k * pow(x / 100, 2) / (2 * m)", "sqrt(k * pow(x / 100, 2) / m)"],
        figure: (v, f) => yayD(f, { yT: 140, yS: 156, dimV: [[200, 140, 156, v.x + " cm", false]], ust: (s, xc, yt) => s.add(f.nesne("counter", xc - 16, yt - 30, 32, 30), f.arrow(xc + 40, yt - 20, xc + 40, yt - 70, "ln", 7), H(f, xc + 48, yt - 50, "h = ?", { cls: "b", a: "start" })), et: [[150, 204, "k = " + v.k + " N/m, " + f.n(v.m) + " kg", "mut"]] }),
        text: X((w) => w("Yaylı bir zıp zıp oyuncağının tabanındaki yayın yay sabiti {k} N/m'dir. Oyuncağın {m} kg kütleli gövdesi yayı {x} cm sıkıştıracak biçimde bastırılıp durgun hâlde bırakılıyor. Hava direnci ve yayın kütlesi ihmal edildiğine göre gövde, bırakıldığı noktadan en fazla kaç m yükselir?",
          "The spring in the base of a pop-up toy has a spring constant of {k} N/m. The toy's {m} kg body is pressed down so that the spring is compressed {x} cm, then released from rest. Ignoring air resistance and the spring's mass, what is the greatest height, in m, the body rises above the point of release?",
          "Die Feder im Sockel eines Hüpfspielzeugs hat eine Federkonstante von {k} N/m. Der Körper ({m} kg) wird so heruntergedrückt, dass die Feder um {x} cm gestaucht ist, und dann aus der Ruhe losgelassen. Wie hoch in m steigt er über den Loslasspunkt, wenn Luftwiderstand und Federmasse vernachlässigt werden?")),
        steps: X((w) => [
          w("Yay enerjisi: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J.", "Spring energy: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J.", "Spannenergie: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J."),
          w("En tepede hız sıfır: m·g·h = {=k*pow(x/100,2)/2} ⇒ h = {=k*pow(x/100,2)/2}/({m}·10) = {y} m.", "At the top the speed is zero: m·g·h = {=k*pow(x/100,2)/2} ⇒ h = {=k*pow(x/100,2)/2}/({m}·10) = {y} m.", "Oben ist die Geschwindigkeit null: m·g·h = {=k*pow(x/100,2)/2} ⇒ h = {=k*pow(x/100,2)/2}/({m}·10) = {y} m.")]),
      },
      { // k3 oyuncak araba yaya çarpar: en büyük sıkışma (cm)
        vars: { m: { values: [0.2, 0.5, 0.8, 1, 2] }, v: { values: [1, 2, 3] }, k: { values: [50, 80, 100, 200, 500] }, y: "v * sqrt(m / k) * 100" },
        where: [isInt("y"), ...dist(["y", "v * sqrt(k / m)", "v * m / k * 100", "v * sqrt(m / (2 * k)) * 100", "v * v * m / k * 100"])],
        answer: "y", unit: "cm", decimals: 0, distractors: ["v * sqrt(k / m)", "v * m / k * 100", "v * sqrt(m / (2 * k)) * 100", "v * v * m / k * 100"],
        figure: (v, f) => { const s = f.svg(340, 150); s.add(f.zemin("parke", 16, 324, 104), f.duvar(300, 50, 104, 1), f.yayCiz(240, 88, 300, 88, 8, 8), f.rect(234, 76, 6, 26, "obj"), f.simgeBuyuk("car", 110, 91, 1.1), f.arrow(90, 56, 130, 56, "ln", 7)); s.add(H(f, 110, 42, "v = " + v.v + " m/s", { cls: "b" }), H(f, 270, 62, "k = " + v.k + " N/m", { cls: "mut" }), H(f, 170, 136, FC(f, "oyuncak araba: " + f.n(v.m) + " kg", "toy car: " + f.n(v.m) + " kg", "Spielzeugauto: " + f.n(v.m) + " kg"), { cls: "mut" })); return s; },
        text: X((w) => w("Kütlesi {m} kg olan bir oyuncak araba, sürtünmesiz kabul edilen düz bir zeminde {v} m/s hızla giderek duvara tutturulmuş, yay sabiti {k} N/m olan yatay bir yaya çarpıyor. Yay en fazla kaç cm sıkışır?",
          "A {m} kg toy car moving at {v} m/s on a level floor, taken as frictionless, runs into a horizontal spring of spring constant {k} N/m fixed to a wall. What is the greatest compression of the spring, in cm?",
          "Ein Spielzeugauto der Masse {m} kg fährt mit {v} m/s über einen als reibungsfrei angenommenen ebenen Boden gegen eine waagerechte Feder mit der Federkonstante {k} N/m, die an einer Wand befestigt ist. Um wie viele cm wird die Feder höchstens gestaucht?")),
        steps: X((w) => [
          w("En büyük sıkışmada araba anlık durur: ½·m·v² = ½·k·x².", "At greatest compression the car is momentarily at rest: ½·m·v² = ½·k·x².", "Bei größter Stauchung ruht das Auto kurz: ½·m·v² = ½·k·x²."),
          w("x = v·√(m/k) = {v}·√({m}/{k}) = {=v*sqrt(m/k)} m = {y} cm.", "x = v·√(m/k) = {v}·√({m}/{k}) = {=v*sqrt(m/k)} m = {y} cm.", "x = v·√(m/k) = {v}·√({m}/{k}) = {=v*sqrt(m/k)} m = {y} cm.")]),
      },
      { // k4 yay bloğu pürüzlü zemine fırlatır: durma yolu
        vars: { k: { values: [400, 500, 800, 1000] }, x: { values: [10, 15, 20] }, fs: { values: [2, 4, 5, 8] }, y: "k * pow(x / 100, 2) / (2 * fs)" },
        where: [isInt("y", 1), "y <= 10", ...dist(["y", "k * pow(x / 100, 2) / fs", "k * (x / 100) / (2 * fs)", "k * x * x / (2 * fs)", "sqrt(k * pow(x / 100, 2) / (2 * fs))"], 1)],
        answer: "y", unit: "m", distractors: ["k * pow(x / 100, 2) / fs", "k * (x / 100) / (2 * fs)", "k * x * x / (2 * fs)", "sqrt(k * pow(x / 100, 2) / (2 * fs))"],
        figure: (v, f) => yayY(f, { tur: "block", bw: 36, bh: 26, xc: 100, xO: 150, adO: FC(f, "doğal boy", "natural length", "entspannt"), zem: "beton", dimH: [[82, 150, 52, v.x + " cm"]], et: [[240, 70, "d = ?", "b"], [240, 136, FC(f, "sürtünme " + v.fs + " N, k = " + v.k + " N/m", "friction " + v.fs + " N, k = " + v.k + " N/m", "Reibung " + v.fs + " N, k = " + v.k + " N/m"), "mut"]] }),
        text: X((w) => w("Yay sabiti {k} N/m olan yatay bir yay, önündeki küçük bir blokla birlikte {x} cm sıkıştırılıp bırakılıyor. Yayın bulunduğu kısım sürtünmesizdir; blok yaydan ayrıldıktan sonra betona geçiyor ve orada {fs} N'luk sabit sürtünme kuvvetinin etkisiyle kayıp duruyor. Blok yaydan ayrıldıktan sonra kaç m yol alır?",
          "A horizontal spring with spring constant {k} N/m is compressed {x} cm together with a small block and released. The part where the spring is is frictionless; after leaving the spring the block moves onto concrete, where a constant friction force of {fs} N brings it to rest. How far, in m, does the block travel after leaving the spring?",
          "Eine waagerechte Feder mit der Federkonstante {k} N/m wird zusammen mit einem kleinen Block um {x} cm gestaucht und losgelassen. Der Bereich der Feder ist reibungsfrei; nach dem Ablösen gleitet der Block auf Beton, wo ihn eine konstante Reibungskraft von {fs} N zum Stehen bringt. Welche Strecke in m legt er nach dem Ablösen zurück?")),
        steps: X((w) => [
          w("Yay enerjisi: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J; bu enerjiyi sürtünme harcar.", "Spring energy: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J; friction uses it up.", "Spannenergie: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J; die Reibung zehrt sie auf."),
          w("f_s·d = {=k*pow(x/100,2)/2} ⇒ d = {=k*pow(x/100,2)/2}/{fs} = {y} m.", "f·d = {=k*pow(x/100,2)/2} ⇒ d = {=k*pow(x/100,2)/2}/{fs} = {y} m.", "F_R·d = {=k*pow(x/100,2)/2} ⇒ d = {=k*pow(x/100,2)/2}/{fs} = {y} m.")]),
      },
      { // k5 yayla fırlatılan araba sürtünmesiz rampanın tepesinde
        vars: { k: { values: [800, 1000, 1600, 2000] }, m: { values: [0.5, 1, 2] }, x: { values: [10, 20, 25] }, h: { values: [0.2, 0.5, 0.8, 1] }, y: "sqrt(k * pow(x / 100, 2) / m - 2 * 10 * h)" },
        where: ["k * pow(x / 100, 2) / m > 20 * h + 0.5", isInt("y", 1), ...dist(["y", "sqrt(k * pow(x / 100, 2) / m)", "(x / 100) * sqrt(k / m) - sqrt(20 * h)", "sqrt(k * pow(x / 100, 2) / m + 20 * h)", "sqrt(k * pow(x / 100, 2) / (2 * m) - 10 * h)"], 1)],
        answer: "y", distractors: ["sqrt(k * pow(x / 100, 2) / m)", "(x / 100) * sqrt(k / m) - sqrt(20 * h)", "sqrt(k * pow(x / 100, 2) / m + 20 * h)", "sqrt(k * pow(x / 100, 2) / (2 * m) - 10 * h)"],
        figure: (v, f) => {
          const s = pist(f, { hh: 180, yz: 160, yol: [[20, 140], [170, 140], [250, 80], [320, 80]], dimV: [[330, 80, 140, f.n(v.h) + " m", true]], et: [[290, 50, "v = ?", "b"], [150, 172, FC(f, "araba: " + f.n(v.m) + " kg, k = " + v.k + " N/m, sıkışma " + v.x + " cm", "car: " + f.n(v.m) + " kg, k = " + v.k + " N/m, compression " + v.x + " cm", "Wagen: " + f.n(v.m) + " kg, k = " + v.k + " N/m, Stauchung " + v.x + " cm"), "mut"]] });
          s.add(f.duvar(24, 100, 140, -1), f.yayCiz(24, 124, 70, 124, 7, 7), f.simgeBuyuk("cart", 92, 127, 1));
          return s;
        },
        text: X((w) => w("Bir oyuncak hız pistinde, yay sabiti {k} N/m olan yay {m} kg kütleli arabayla birlikte {x} cm sıkıştırılıp bırakılıyor. Araba yaydan ayrıldıktan sonra yüksekliği {h} m olan sürtünmesiz bir rampaya çıkıyor. Araba rampanın üstündeki yatay kısma kaç m/s hızla ulaşır?",
          "On a toy racing track a spring with spring constant {k} N/m is compressed {x} cm together with a {m} kg car and released. After leaving the spring, the car climbs a frictionless ramp {h} m high. At what speed, in m/s, does it reach the level part at the top?",
          "Auf einer Spielzeugrennbahn wird eine Feder mit der Federkonstante {k} N/m zusammen mit einem Wagen der Masse {m} kg um {x} cm gestaucht und losgelassen. Danach fährt der Wagen eine reibungsfreie, {h} m hohe Rampe hinauf. Mit welcher Geschwindigkeit in m/s erreicht er das obere waagerechte Stück?")),
        steps: X((w) => [
          w("Enerji korunumu: ½·k·x² = m·g·h + ½·m·v². Yay enerjisi {=k*pow(x/100,2)/2} J, yükselmek için gereken {=10*m*h} J.", "Energy conservation: ½·k·x² = m·g·h + ½·m·v². Spring energy {=k*pow(x/100,2)/2} J, energy needed to rise {=10*m*h} J.", "Energieerhaltung: ½·k·x² = m·g·h + ½·m·v². Spannenergie {=k*pow(x/100,2)/2} J, für den Anstieg nötig {=10*m*h} J."),
          w("½·m·v² = {=k*pow(x/100,2)/2-10*m*h} J ⇒ v = √(2·{=k*pow(x/100,2)/2-10*m*h}/{m}) = {y} m/s.", "½·m·v² = {=k*pow(x/100,2)/2-10*m*h} J ⇒ v = √(2·{=k*pow(x/100,2)/2-10*m*h}/{m}) = {y} m/s.", "½·m·v² = {=k*pow(x/100,2)/2-10*m*h} J ⇒ v = √(2·{=k*pow(x/100,2)/2-10*m*h}/{m}) = {y} m/s.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-yay-surtunme-zor", subject: "fizik", topic: "enerji", grade: 12, level: 3,
    aile: "e12p1-yay-enerji",
    unit: "cm", decimals: 0,
    scenarios: [
      { // k1 blok yükseklikten yay üstüne düşer: en büyük sıkışma
        vars: { m: { values: [1, 2, 4, 5] }, k: { values: [400, 500, 800, 1000, 2000] }, x: { values: [10, 20, 25, 40] }, hc: "(k * pow(x / 100, 2) / (2 * 10 * m) - x / 100) * 100", y: "x" },
        where: ["hc >= 10", "hc <= 200", isInt("hc"), ...dist(["y", "sqrt(2 * 10 * m * hc / 100 / k) * 100", "10 * m / k * 100", "2 * 10 * m / k * 100", "x + 10 * m / k * 100"])],
        answer: "y", distractors: ["sqrt(2 * 10 * m * hc / 100 / k) * 100", "10 * m / k * 100", "2 * 10 * m / k * 100", "x + 10 * m / k * 100"],
        figure: (v, f) => yayD(f, { yT: 130, dimV: [[200, 66, 130, f.n(Math.round(v.hc)) + " cm", false]], ust: (s, xc) => s.add(f.nesne("block", xc - 18, 40, 36, 26, v.m + " kg"), f.line(xc - 40, 66, xc + 60, 66, "dash")), et: [[150, 204, "k = " + v.k + " N/m", "mut"], [100, 52, "v₀ = 0", "b", "end"]] }),
        text: X((w) => w("Yere dik olarak sabitlenmiş, yay sabiti {k} N/m olan bir yayın üst ucunda hafif bir tabla vardır. Kütlesi {m} kg olan bir blok, tablanın {hc} cm yukarısından durgun hâlde bırakılıyor. Hava direnci, tablanın ve yayın kütlesi ihmal edildiğine göre yay en fazla kaç cm sıkışır?",
          "A spring with spring constant {k} N/m stands vertically on the ground with a light plate on top. A {m} kg block is released from rest {hc} cm above the plate. Ignoring air resistance and the masses of the plate and spring, what is the greatest compression of the spring, in cm?",
          "Eine senkrecht am Boden befestigte Feder mit der Federkonstante {k} N/m trägt oben eine leichte Platte. Ein Block der Masse {m} kg wird {hc} cm über der Platte aus der Ruhe losgelassen. Um wie viele cm wird die Feder höchstens gestaucht, wenn Luftwiderstand sowie die Massen von Platte und Feder vernachlässigt werden?")),
        steps: X((w) => [
          w("Blok toplam (h + x) kadar alçalır: m·g·(h + x) = ½·k·x² (en altta hız sıfır).", "The block drops a total of (h + x): m·g·(h + x) = ½·k·x² (zero speed at the bottom).", "Der Block sinkt insgesamt um (h + x): m·g·(h + x) = ½·k·x² (unten Geschwindigkeit null)."),
          w("{=10*m}·({=hc/100} + x) = ½·{k}·x² ⇒ {=k/2}·x² − {=10*m}·x − {=10*m*hc/100} = 0.", "{=10*m}·({=hc/100} + x) = ½·{k}·x² ⇒ {=k/2}·x² − {=10*m}·x − {=10*m*hc/100} = 0.", "{=10*m}·({=hc/100} + x) = ½·{k}·x² ⇒ {=k/2}·x² − {=10*m}·x − {=10*m*hc/100} = 0."),
          w("Pozitif kök x = {=x/100} m = {y} cm. (h + x yerine yalnız h alınırsa sıkışma eksik çıkar.)", "Positive root x = {=x/100} m = {y} cm. (Using only h instead of h + x underestimates it.)", "Positive Lösung x = {=x/100} m = {y} cm. (Nur h statt h + x unterschätzt die Stauchung.)")]),
      },
      { // k2 yay + pürüzlü bölge + sürtünmesiz rampa: çıkılan yükseklik (cm)
        vars: { k: { values: [400, 800, 1000] }, x: { values: [10, 20, 30] }, m: { values: [0.5, 1, 2] }, fs: { values: [1, 2, 4] }, d: { values: [0.5, 1, 2] }, y: "(k * pow(x / 100, 2) / 2 - fs * d) / (10 * m) * 100" },
        where: ["y >= 5", "y <= 150", isInt("y"), ...dist(["y", "k * pow(x / 100, 2) / 2 / (10 * m) * 100", "(k * pow(x / 100, 2) - fs * d) / (10 * m) * 100", "(k * (x / 100) / 2 - fs * d) / (10 * m) * 100", "(k * pow(x / 100, 2) / 2 - 2 * fs * d) / (10 * m) * 100"])],
        answer: "y", distractors: ["k * pow(x / 100, 2) / 2 / (10 * m) * 100", "(k * pow(x / 100, 2) - fs * d) / (10 * m) * 100", "(k * (x / 100) / 2 - fs * d) / (10 * m) * 100", "(k * pow(x / 100, 2) / 2 - 2 * fs * d) / (10 * m) * 100"],
        figure: (v, f) => {
          const s = pist(f, { hh: 200, yz: 172, yol: [[20, 150], [240, 150], [300, 50], [320, 50]], puruz: [[120, 220, FC(f, "f = " + v.fs + " N, " + f.n(v.d) + " m", "f = " + v.fs + " N, " + f.n(v.d) + " m", "F_R = " + v.fs + " N, " + f.n(v.d) + " m")]], dimV: [[330, 90, 150, "h = ?", true]], et: [[160, 186, FC(f, "blok " + f.n(v.m) + " kg; k = " + v.k + " N/m; sıkışma " + v.x + " cm", "block " + f.n(v.m) + " kg; k = " + v.k + " N/m; compression " + v.x + " cm", "Block " + f.n(v.m) + " kg; k = " + v.k + " N/m; Stauchung " + v.x + " cm"), "mut"]] });
          s.add(f.duvar(24, 110, 150, -1), f.yayCiz(24, 136, 64, 136, 7, 7), f.nesne("block", 64, 126, 30, 24), f.line(270, 90, 334, 90, "dash"));
          return s;
        },
        text: X((w) => w("Yay sabiti {k} N/m olan yatay bir yay, önündeki {m} kg kütleli blokla birlikte {x} cm sıkıştırılıp bırakılıyor. Blok yaydan ayrıldıktan sonra uzunluğu {d} m olan yatay pürüzlü bir bölgeden geçiyor ve bu bölgede bloğa {fs} N'luk sabit sürtünme kuvveti etki ediyor. Yolun geri kalanı ve ardından gelen rampa sürtünmesizdir. Blok rampada en fazla kaç cm yükseğe çıkar?",
          "A horizontal spring with spring constant {k} N/m is compressed {x} cm together with a {m} kg block and released. After leaving the spring the block crosses a rough level section {d} m long, where a constant friction force of {fs} N acts on it. The rest of the track and the ramp after it are frictionless. What is the greatest height, in cm, the block reaches on the ramp?",
          "Eine waagerechte Feder mit der Federkonstante {k} N/m wird zusammen mit einem Block der Masse {m} kg um {x} cm gestaucht und losgelassen. Danach durchquert der Block einen {d} m langen rauen waagerechten Abschnitt, auf dem eine konstante Reibungskraft von {fs} N wirkt. Der Rest der Bahn und die anschließende Rampe sind reibungsfrei. Welche größte Höhe in cm erreicht der Block auf der Rampe?")),
        steps: X((w) => [
          w("Yay enerjisi: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J.", "Spring energy: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J.", "Spannenergie: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J."),
          w("Pürüzlü bölgede kaybedilen: {fs}·{d} = {=fs*d} J; rampaya kalan: {=k*pow(x/100,2)/2-fs*d} J.", "Lost on the rough section: {fs}·{d} = {=fs*d} J; left for the ramp: {=k*pow(x/100,2)/2-fs*d} J.", "Verlust auf dem rauen Abschnitt: {fs}·{d} = {=fs*d} J; für die Rampe bleibt: {=k*pow(x/100,2)/2-fs*d} J."),
          w("h = {=k*pow(x/100,2)/2-fs*d}/({m}·10) = {=y/100} m = {y} cm.", "h = {=k*pow(x/100,2)/2-fs*d}/({m}·10) = {=y/100} m = {y} cm.", "h = {=k*pow(x/100,2)/2-fs*d}/({m}·10) = {=y/100} m = {y} cm.")]),
      },
      { // k3 düşey fırlatıcı: yay doğal boyuna geldiğinde hız (m/s)
        vars: { k: { values: [500, 800, 1000, 1600, 2000] }, m: { values: [0.2, 0.5, 1] }, x: { values: [5, 10, 20] }, y: "sqrt(k * pow(x / 100, 2) / m - 2 * 10 * (x / 100))" },
        where: ["k * pow(x / 100, 2) / m > 20 * x / 100 + 0.5", isInt("y", 1), ...dist(["y", "(x / 100) * sqrt(k / m)", "sqrt(k * pow(x / 100, 2) / m + 20 * x / 100)", "sqrt(k * pow(x / 100, 2) / (2 * m) - 10 * x / 100)", "(x / 100) * sqrt(k / m) - sqrt(20 * x / 100)"], 1)],
        answer: "y", unit: "m/s", decimals: 1, distractors: ["(x / 100) * sqrt(k / m)", "sqrt(k * pow(x / 100, 2) / m + 20 * x / 100)", "sqrt(k * pow(x / 100, 2) / (2 * m) - 10 * x / 100)", "(x / 100) * sqrt(k / m) - sqrt(20 * x / 100)"],
        figure: (v, f) => yayD(f, { yT: 110, yS: 150, dimV: [[200, 110, 150, v.x + " cm", false]], ust: (s, xc, yt) => s.add(f.nesne("ball", xc - 14, yt - 28, 28, 28), H(f, xc + 60, 110, FC(f, "doğal boy", "natural length", "entspannt"), { cls: "mut", a: "start" })), et: [[150, 204, "k = " + v.k + " N/m, " + f.n(v.m) + " kg", "mut"]] }),
        text: X((w) => w("Bir oyuncak top fırlatıcısında, düşey konumdaki yay sabiti {k} N/m olan yayın üstüne {m} kg kütleli bir top konuyor ve yay {x} cm sıkıştırılıp bırakılıyor. Hava direnci ile yayın ve tablanın kütlesi ihmal edildiğine göre yay doğal boyuna geldiği anda topun hızı kaç m/s'dir?",
          "In a toy ball launcher a {m} kg ball is placed on top of a vertical spring with spring constant {k} N/m, and the spring is compressed {x} cm and released. Ignoring air resistance and the masses of the spring and plate, what is the ball's speed, in m/s, at the moment the spring reaches its natural length?",
          "In einem Spielzeug-Ballwerfer liegt eine Kugel der Masse {m} kg auf einer senkrechten Feder mit der Federkonstante {k} N/m; die Feder wird um {x} cm gestaucht und losgelassen. Wie schnell in m/s ist die Kugel in dem Moment, in dem die Feder ihre entspannte Länge erreicht (Luftwiderstand, Feder- und Plattenmasse vernachlässigt)?")),
        steps: X((w) => [
          w("Yay açılırken top da {x} cm yükselir: ½·k·x² = m·g·x + ½·m·v².", "As the spring expands the ball also rises {x} cm: ½·k·x² = m·g·x + ½·m·v².", "Beim Entspannen steigt die Kugel ebenfalls um {x} cm: ½·k·x² = m·g·x + ½·m·v²."),
          w("{=k*pow(x/100,2)/2} J = {=10*m*x/100} J + ½·{m}·v².", "{=k*pow(x/100,2)/2} J = {=10*m*x/100} J + ½·{m}·v².", "{=k*pow(x/100,2)/2} J = {=10*m*x/100} J + ½·{m}·v²."),
          w("v = √(2·{=k*pow(x/100,2)/2-10*m*x/100}/{m}) = {y} m/s.", "v = √(2·{=k*pow(x/100,2)/2-10*m*x/100}/{m}) = {y} m/s.", "v = √(2·{=k*pow(x/100,2)/2-10*m*x/100}/{m}) = {y} m/s.")]),
      },
      { // k4 blok pürüzlü bölgeyi geçip yaya çarpar: en büyük sıkışma (cm)
        vars: { m: { values: [1, 2, 4] }, v0: { values: [3, 4, 5, 6] }, fs: { values: [2, 4, 5] }, d: { values: [1, 2, 3] }, k: { values: [100, 200, 400, 800] }, y: "sqrt((m * v0 * v0 - 2 * fs * d) / k) * 100" },
        where: ["m * v0 * v0 > 2 * fs * d + 0.5", isInt("y"), "y <= 60", ...dist(["y", "v0 * sqrt(m / k) * 100", "sqrt((m * v0 * v0 - fs * d) / k) * 100", "(m * v0 * v0 - 2 * fs * d) / k * 100", "sqrt((m * v0 * v0 / 2 - 2 * fs * d) / k) * 100"])],
        answer: "y", distractors: ["v0 * sqrt(m / k) * 100", "sqrt((m * v0 * v0 - fs * d) / k) * 100", "(m * v0 * v0 - 2 * fs * d) / k * 100", "sqrt((m * v0 * v0 / 2 - 2 * fs * d) / k) * 100"],
        figure: (v, f) => {
          const s = f.svg(340, 160), yz = 110;
          s.add(f.zemin("plain", 16, 324, yz), f.rect(100, yz, 120, 6, "liq3"), f.duvar(304, 60, yz, 1), f.yayCiz(250, 94, 304, 94, 8, 8), f.rect(244, 82, 6, 26, "obj"));
          s.add(f.nesne("block", 34, yz - 26, 36, 26, v.m + " kg"), f.arrow(36, 66, 70, 66, "ln", 7), H(f, 52, 52, "v₀ = " + v.v0 + " m/s", { cls: "b" }));
          s.add(f.dimH(100, 220, 136, f.n(v.d) + " m, f = " + v.fs + " N", false, true), H(f, 276, 66, "k = " + v.k + " N/m", { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir blok, yatay bir yolda {v0} m/s hızla giderken {d} m uzunluğundaki pürüzlü bir bölgeden geçiyor; bu bölgede bloğa {fs} N'luk sabit sürtünme kuvveti etki ediyor. Blok sonra sürtünmesiz kısımda, ucu duvara tutturulmuş ve yay sabiti {k} N/m olan bir yaya çarpıyor. Yay en fazla kaç cm sıkışır?",
          "A {m} kg block moving at {v0} m/s along a level track crosses a rough section {d} m long, where a constant friction force of {fs} N acts on it. It then runs, on the frictionless part, into a spring of spring constant {k} N/m fixed to a wall. What is the greatest compression of the spring, in cm?",
          "Ein Block der Masse {m} kg gleitet mit {v0} m/s auf einer waagerechten Bahn über einen {d} m langen rauen Abschnitt, auf dem eine konstante Reibungskraft von {fs} N wirkt. Danach stößt er auf dem reibungsfreien Teil gegen eine an einer Wand befestigte Feder mit der Federkonstante {k} N/m. Um wie viele cm wird die Feder höchstens gestaucht?")),
        steps: X((w) => [
          w("İlk kinetik enerji ½·{m}·{v0}² = {=m*v0*v0/2} J; pürüzlü bölgede {fs}·{d} = {=fs*d} J kaybedilir.", "Initial kinetic energy ½·{m}·{v0}² = {=m*v0*v0/2} J; {fs}·{d} = {=fs*d} J is lost on the rough section.", "Anfangsenergie ½·{m}·{v0}² = {=m*v0*v0/2} J; auf dem rauen Abschnitt gehen {fs}·{d} = {=fs*d} J verloren."),
          w("Yaya kalan: {=m*v0*v0/2-fs*d} J = ½·{k}·x².", "Left for the spring: {=m*v0*v0/2-fs*d} J = ½·{k}·x².", "Für die Feder bleibt: {=m*v0*v0/2-fs*d} J = ½·{k}·x²."),
          w("x = √(2·{=m*v0*v0/2-fs*d}/{k}) = {=y/100} m = {y} cm.", "x = √(2·{=m*v0*v0/2-fs*d}/{k}) = {=y/100} m = {y} cm.", "x = √(2·{=m*v0*v0/2-fs*d}/{k}) = {=y/100} m = {y} cm.")]),
      },
      { // k5 sürtünmesiz eğik düzlemde kayan blok yayı sıkıştırır
        vars: { m: { values: [1, 2, 4] }, k: { values: [200, 400, 500, 800] }, x: { values: [10, 20, 25, 40] }, L: "k * pow(x / 100, 2) / (2 * 10 * m * 0.5) - x / 100", y: "x" },
        where: ["L >= 0.2", "L <= 3", isInt("L", 2), ...dist(["y", "sqrt(2 * 10 * m * 0.5 * L / k) * 100", "sqrt(2 * 10 * m * L / k) * 100", "10 * m * 0.5 / k * 100", "2 * 10 * m * 0.5 / k * 100"])],
        answer: "y", distractors: ["sqrt(2 * 10 * m * 0.5 * L / k) * 100", "sqrt(2 * 10 * m * L / k) * 100", "10 * m * 0.5 / k * 100", "2 * 10 * m * 0.5 / k * 100"],
        figure: (v, f) => {
          const s = f.svg(340, 200), o = { x: 30, yb: 170, L: 270, aci: 30, yon: -1, aciEt: "30°", zemin: true, blok: { s: 0.62, w: 32, h: 22, et: v.m + " kg" } };
          s.add(f.egikDuzlem(o));
          const [ax, ay] = f.egikNokta(o, 0.06), [bx, by] = f.egikNokta(o, 0.26), r = Math.PI / 6;
          s.add(f.line(ax - 12 * Math.sin(r) * 0, ay - 2, ax - 14 * Math.sin(r), ay - 14 * Math.cos(r) - 2, "ln thick"), f.yayCiz(ax - 7 * Math.sin(r), ay - 7 * Math.cos(r) - 2, bx - 7 * Math.sin(r), by - 7 * Math.cos(r) - 2, 7, 6));
          const [cx, cy] = f.egikNokta(o, 0.5);
          s.add(H(f, cx + 30, cy - 34, "L = " + f.n(v.L) + " m", { cls: "mut", a: "start" }), H(f, 100, 192, "k = " + v.k + " N/m, sin 30° = 0,5", { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Eğim açısı 30° olan sürtünmesiz bir eğik düzlemin alt ucunda, düzleme paralel ve yay sabiti {k} N/m olan bir yay bulunuyor. Kütlesi {m} kg olan bir blok, yayın serbest ucundan düzlem boyunca {L} m yukarıda durgun hâlde bırakılıyor. Yay en fazla kaç cm sıkışır? (sin 30° = 0,5)",
          "At the lower end of a frictionless incline of angle 30° there is a spring of spring constant {k} N/m parallel to the incline. A {m} kg block is released from rest {L} m up the incline from the spring's free end. What is the greatest compression of the spring, in cm? (sin 30° = 0.5)",
          "Am unteren Ende einer reibungsfreien schiefen Ebene mit 30° Neigung liegt eine zur Ebene parallele Feder mit der Federkonstante {k} N/m. Ein Block der Masse {m} kg wird {L} m oberhalb des freien Federendes entlang der Ebene aus der Ruhe losgelassen. Um wie viele cm wird die Feder höchstens gestaucht? (sin 30° = 0,5)")),
        steps: X((w) => [
          w("Blok düzlem boyunca (L + x) yol alır; düşey alçalma (L + x)·sin 30°. Enerji: m·g·(L + x)·0,5 = ½·k·x².", "The block moves (L + x) along the incline, dropping (L + x)·sin 30°. Energy: m·g·(L + x)·0.5 = ½·k·x².", "Der Block gleitet (L + x) entlang der Ebene und sinkt um (L + x)·sin 30°. Energie: m·g·(L + x)·0,5 = ½·k·x²."),
          w("{=5*m}·({L} + x) = {=k/2}·x² ⇒ {=k/2}·x² − {=5*m}·x − {=5*m*L} = 0.", "{=5*m}·({L} + x) = {=k/2}·x² ⇒ {=k/2}·x² − {=5*m}·x − {=5*m*L} = 0.", "{=5*m}·({L} + x) = {=k/2}·x² ⇒ {=k/2}·x² − {=5*m}·x − {=5*m*L} = 0."),
          w("Pozitif kök: x = {=x/100} m = {y} cm.", "Positive root: x = {=x/100} m = {y} cm.", "Positive Lösung: x = {=x/100} m = {y} cm.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "e12p1-verim-guc" (12 | enerji | kolay, zor): mekanik sistemlerde verim (FİZ.12.2.6)
  // =====================================================================================
  // Motor/pompa kutusu + kaldırılan yük. o: {kutu (yazı), giris (soldaki ok etiketi), yuk (cisim etiketi), h, alt, tur, pompa (true: su borusu ve depo)}
  const makine = (f, o) => {
    const s = f.svg(340, 200), yz = 176;
    s.add(f.ground(16, 324, yz), f.rect(70, yz - 44, 70, 44, "obj", 4), H(f, 105, yz - 22, o.kutu, { cls: "b" }), f.arrow(16, yz - 22, 66, yz - 22, "acc", 8), H(f, 40, yz - 58, o.giris, { cls: "acc" }));
    if (o.pompa) {
      s.add(f.rect(150, yz - 26, 50, 26, "liq"), f.polyline([[140, yz - 30], [250, yz - 30], [250, 44], [262, 44]], "ln thick"), f.rect(262, 30, 50, 36, "liq"), f.rect(262, 30, 50, 36));
      s.add(f.dimV(322, 48, yz, o.h, true, true), H(f, 175, yz - 13, FC(f, "su", "water", "Wasser"), { cls: "mut" }));
    } else {
      s.add(f.line(140, yz - 34, 236, yz - 34), f.tavan(206, 266, 24), f.makara(236, 40, 10), f.line(140, yz - 34, 226, 40), f.line(246, 40, 246, 92));
      s.add(f.nesne(o.tur || "crate", 226, 92, 40, 32, o.yuk), SOLUK(f.rect(226, yz - 32, 40, 32)), f.line(266, 124, 316, 124, "dash"), f.dimV(304, yz, 124, o.h, false, true));
    }
    if (o.alt) s.add(H(f, 170, 193, o.alt, { cls: "mut" }));
    return s;
  };
  const VD = ["100 - eta", "eta / 10", "10000 / eta", "100 * eta / (100 + eta)"];

  QB.add({
    id: "fiz12-enerji-verim-hesap-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12p1-verim-guc",
    unit: "%", decimals: 0,
    scenarios: [
      { // k1 vinç: yükü kaldırırken harcanan elektrik enerjisi
        vars: { m: { values: [400, 500, 800, 1000] }, h: { values: [10, 15, 20] }, eta: { values: [40, 45, 60, 64, 70, 75, 80, 85, 90] }, E: "10 * m * h / (eta / 100) / 1000", y: "eta" },
        where: [isInt("E"), ...dist(["y", ...VD])],
        answer: "y", distractors: VD,
        figure: (v, f) => makine(f, { kutu: "M", giris: v.E + " kJ", yuk: v.m + " kg", h: v.h + " m", alt: FC(f, "vinç motoru", "crane motor", "Kranmotor") }),
        text: X((w) => w("Bir şantiye vinci, {m} kg kütleli bir yükü yerden {h} m yüksekliğe sabit hızla kaldırıyor. Bu iş sırasında vincin motoru şebekeden {E} kJ elektrik enerjisi çekiyor. Vincin verimi yüzde kaçtır?",
          "A site crane lifts a {m} kg load at constant speed from the ground to a height of {h} m. During this its motor draws {E} kJ of electrical energy from the mains. What is the efficiency of the crane, in percent?",
          "Ein Baukran hebt eine Last der Masse {m} kg mit konstanter Geschwindigkeit vom Boden auf {h} m Höhe. Dabei nimmt sein Motor {E} kJ elektrische Energie aus dem Netz auf. Wie groß ist der Wirkungsgrad des Krans in Prozent?")),
        steps: X((w) => [
          w("Yararlı enerji: m·g·h = {m}·10·{h} = {=10*m*h} J = {=10*m*h/1000} kJ.", "Useful energy: m·g·h = {m}·10·{h} = {=10*m*h} J = {=10*m*h/1000} kJ.", "Nutzenergie: m·g·h = {m}·10·{h} = {=10*m*h} J = {=10*m*h/1000} kJ."),
          w("Verim = yararlı / harcanan = {=10*m*h/1000}/{E} = %{y}.", "Efficiency = useful / supplied = {=10*m*h/1000}/{E} = {y}%.", "Wirkungsgrad = Nutzen / Aufwand = {=10*m*h/1000}/{E} = {y} %.")]),
      },
      { // k2 elektrik motoru: güç ve süre verilir
        vars: { m: { values: [20, 50, 100] }, h: { values: [3, 6, 9, 12] }, eta: { values: [40, 45, 60, 64, 70, 75, 80, 85, 90] }, t: { values: [10, 20, 30] }, P: "10 * m * h / (eta / 100) / t", y: "eta" },
        where: [isInt("P"), ...dist(["y", ...VD])],
        answer: "y", distractors: VD,
        figure: (v, f) => makine(f, { kutu: "M", giris: v.P + " W", yuk: v.m + " kg", h: v.h + " m", tur: "bucket", alt: FC(f, "süre: " + v.t + " s", "time: " + v.t + " s", "Zeit: " + v.t + " s") }),
        text: X((w) => w("Bir yapı iskelesindeki elektrikli makara motoru {P} W güç çekerek {m} kg kütleli harç kovasını {t} s'de sabit hızla {h} m yukarı çıkarıyor. Bu düzeneğin verimi yüzde kaçtır?",
          "An electric hoist on a scaffold draws {P} W and raises a {m} kg bucket of mortar {h} m at constant speed in {t} s. What is the efficiency of the hoist, in percent?",
          "Ein Elektrozug an einem Gerüst nimmt {P} W auf und hebt einen Mörteleimer der Masse {m} kg in {t} s mit konstanter Geschwindigkeit um {h} m. Wie groß ist der Wirkungsgrad in Prozent?")),
        steps: X((w) => [
          w("Harcanan enerji: P·t = {P}·{t} = {=P*t} J. Yararlı enerji: m·g·h = {=10*m*h} J.", "Energy supplied: P·t = {P}·{t} = {=P*t} J. Useful energy: m·g·h = {=10*m*h} J.", "Aufgenommene Energie: P·t = {P}·{t} = {=P*t} J. Nutzenergie: m·g·h = {=10*m*h} J."),
          w("Verim = {=10*m*h}/{=P*t} = %{y}.", "Efficiency = {=10*m*h}/{=P*t} = {y}%.", "Wirkungsgrad = {=10*m*h}/{=P*t} = {y} %.")]),
      },
      { // k3 kaldıraç: el kuvveti ve yolu, yükün yükselmesi
        vars: { m: { values: [20, 40, 50] }, h: { values: [5, 10] }, eta: { values: [40, 45, 60, 64, 70, 75, 80, 85, 90] }, d1: { values: [40, 50, 60, 100] }, F: "10 * m * h / (eta / 100) / d1", y: "eta" },
        where: [isInt("F"), ...dist(["y", ...VD])],
        answer: "y", distractors: VD,
        figure: (v, f) => {
          const s = f.svg(340, 180), yz = 160;
          s.add(f.ground(16, 324, yz), f.poly([[110, yz], [130, yz - 34], [150, yz]], "obj"), f.line(40, yz - 50, 300, yz - 18, "ln thick"));
          s.add(f.nesne("stone", 40, yz - 80, 40, 30, v.m + " kg"), f.arrow(290, yz - 60, 290, yz - 24, "acc", 8), H(f, 296, yz - 48, "F = " + v.F + " N", { cls: "acc", a: "start" }));
          s.add(H(f, 170, 26, FC(f, "el " + v.d1 + " cm iner, yük " + v.h + " cm yükselir", "hand moves down " + v.d1 + " cm, load rises " + v.h + " cm", "Hand sinkt " + v.d1 + " cm, Last steigt " + v.h + " cm"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bahçede bir kaya parçası uzun bir demir çubukla kaldırılıyor. Çubuğun ucuna düşey {F} N'luk kuvvet uygulanarak el {d1} cm aşağı indirildiğinde {m} kg kütleli kaya {h} cm yükseliyor. Bu kaldıracın verimi yüzde kaçtır?",
          "In a garden a rock is lifted with a long iron bar. When a vertical force of {F} N on the end of the bar moves the hand down {d1} cm, the {m} kg rock rises {h} cm. What is the efficiency of this lever, in percent?",
          "Im Garten wird ein Felsbrocken mit einer langen Eisenstange angehoben. Drückt eine senkrechte Kraft von {F} N das Stangenende um {d1} cm nach unten, so steigt der Stein ({m} kg) um {h} cm. Wie groß ist der Wirkungsgrad dieses Hebels in Prozent?")),
        steps: X((w) => [
          w("Uygulanan iş: F·d₁ = {F}·{=d1/100} = {=F*d1/100} J. Yararlı iş: m·g·h = {m}·10·{=h/100} = {=10*m*h/100} J.", "Work put in: F·d₁ = {F}·{=d1/100} = {=F*d1/100} J. Useful work: m·g·h = {m}·10·{=h/100} = {=10*m*h/100} J.", "Aufgewendete Arbeit: F·d₁ = {F}·{=d1/100} = {=F*d1/100} J. Nutzarbeit: m·g·h = {m}·10·{=h/100} = {=10*m*h/100} J."),
          w("Verim = {=10*m*h/100}/{=F*d1/100} = %{y}.", "Efficiency = {=10*m*h/100}/{=F*d1/100} = {y}%.", "Wirkungsgrad = {=10*m*h/100}/{=F*d1/100} = {y} %.")]),
      },
      { // k4 su pompası: litre su, yükseklik, harcanan enerji
        vars: { V: { values: [100, 200, 500, 1000] }, h: { values: [5, 10, 20] }, eta: { values: [40, 45, 60, 64, 70, 75, 80, 85, 90] }, E: "10 * V * h / (eta / 100) / 1000", y: "eta" },
        where: [isInt("E"), ...dist(["y", ...VD])],
        answer: "y", distractors: VD,
        figure: (v, f) => makine(f, { kutu: "P", giris: v.E + " kJ", h: v.h + " m", pompa: true, alt: FC(f, v.V + " L su depoya basılıyor", v.V + " L of water pumped to the tank", v.V + " L Wasser in den Tank") }),
        text: X((w) => w("Bir apartmanın su pompası, bodrumdaki depodan {V} L suyu {h} m yukarıdaki çatı deposuna basıyor. Pompa bu iş için {E} kJ elektrik enerjisi harcıyor. Suyun kinetik enerjisi ihmal edildiğine göre pompanın verimi yüzde kaçtır? (1 L su = 1 kg)",
          "A building's water pump lifts {V} L of water from the basement tank to the roof tank {h} m higher, using {E} kJ of electrical energy. Ignoring the water's kinetic energy, what is the pump's efficiency, in percent? (1 L of water = 1 kg)",
          "Die Wasserpumpe eines Wohnhauses fördert {V} L Wasser aus dem Kellertank in den {h} m höheren Dachtank und verbraucht dafür {E} kJ elektrische Energie. Wie groß ist ihr Wirkungsgrad in Prozent, wenn die kinetische Energie des Wassers vernachlässigt wird? (1 L Wasser = 1 kg)")),
        steps: X((w) => [
          w("Suyun kütlesi {V} kg. Yararlı enerji: {V}·10·{h} = {=10*V*h} J = {=10*V*h/1000} kJ.", "Mass of water {V} kg. Useful energy: {V}·10·{h} = {=10*V*h} J = {=10*V*h/1000} kJ.", "Wassermasse {V} kg. Nutzenergie: {V}·10·{h} = {=10*V*h} J = {=10*V*h/1000} kJ."),
          w("Verim = {=10*V*h/1000}/{E} = %{y}.", "Efficiency = {=10*V*h/1000}/{E} = {y}%.", "Wirkungsgrad = {=10*V*h/1000}/{E} = {y} %.")]),
      },
      { // k5 eğik düzlem rampası
        vars: { m: { values: [20, 40, 50, 60] }, h: { values: [1, 1.5, 2] }, L: { values: [3, 4, 5, 6] }, eta: { values: [40, 45, 60, 64, 70, 75, 80, 85, 90] }, F: "10 * m * h / (eta / 100) / L", y: "eta" },
        where: [isInt("F"), "F < 10 * m", ...dist(["y", ...VD])],
        answer: "y", distractors: VD,
        figure: (v, f) => {
          const s = f.svg(340, 190), o = { x: 50, yb: 160, L: 230, aci: 22, aciEt: "", zemin: true, blok: { s: 0.45, w: 40, h: 26, et: v.m + " kg" } };
          s.add(f.egikDuzlem(o));
          const [px, py] = f.egikNokta(o, 0.45), a = (22 * Math.PI) / 180, ux = Math.cos(a), uy = -Math.sin(a), b0 = [px + 22 * ux - 13 * Math.sin(a), py + 22 * uy - 13 * Math.cos(a)];
          s.add(f.arrow(b0[0], b0[1], b0[0] + 46 * ux, b0[1] + 46 * uy, "acc", 8), H(f, b0[0] + 44 * ux + 4, b0[1] + 46 * uy - 14, "F = " + v.F + " N", { cls: "acc", a: "start" }));
          const [tx, ty] = f.egikNokta(o, 1);
          s.add(f.dimV(tx + 16, ty, 160, f.n(v.h) + " m", false, true), H(f, 150, 182, FC(f, "rampa boyu " + v.L + " m, sabit hız", "ramp length " + v.L + " m, constant speed", "Rampenlänge " + v.L + " m, konstante Geschw."), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir mağaza çalışanı {m} kg kütleli bir koliyi, {L} m uzunluğundaki rampa boyunca rampaya paralel {F} N'luk kuvvetle sabit hızla itip {h} m yükseklikteki yükleme platformuna çıkarıyor. Rampanın verimi yüzde kaçtır?",
          "A shop worker pushes a {m} kg parcel at constant speed up a {L} m long ramp with a {F} N force parallel to the ramp, onto a loading platform {h} m high. What is the efficiency of the ramp, in percent?",
          "Ein Ladenmitarbeiter schiebt ein Paket der Masse {m} kg mit einer zur Rampe parallelen Kraft von {F} N mit konstanter Geschwindigkeit eine {L} m lange Rampe hinauf auf eine {h} m hohe Ladeplattform. Wie groß ist der Wirkungsgrad der Rampe in Prozent?")),
        steps: X((w) => [
          w("Harcanan iş: F·L = {F}·{L} = {=F*L} J. Yararlı iş: m·g·h = {m}·10·{h} = {=10*m*h} J.", "Work put in: F·L = {F}·{L} = {=F*L} J. Useful work: m·g·h = {m}·10·{h} = {=10*m*h} J.", "Aufgewendete Arbeit: F·L = {F}·{L} = {=F*L} J. Nutzarbeit: m·g·h = {m}·10·{h} = {=10*m*h} J."),
          w("Verim = {=10*m*h}/{=F*L} = %{y}; kalan kısım sürtünmeyle ısıya dönüşür.", "Efficiency = {=10*m*h}/{=F*L} = {y}%; the rest becomes heat through friction.", "Wirkungsgrad = {=10*m*h}/{=F*L} = {y} %; der Rest wird durch Reibung zu Wärme.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-verim-guc-zor", subject: "fizik", topic: "enerji", grade: 12, level: 3,
    aile: "e12p1-verim-guc",
    unit: "s", decimals: 0,
    scenarios: [
      { // k1 vinç: güç ve verimden kaldırma süresi
        vars: { m: { values: [500, 800, 1000, 1200] }, h: { values: [12, 15, 20, 24, 30] }, P: { values: [5, 8, 10, 12] }, eta: { values: [60, 75, 80] }, y: "10 * m * h / (eta / 100 * P * 1000)" },
        where: [isInt("y"), ...dist(["y", "10 * m * h / (P * 1000)", "10 * m * h * (eta / 100) / (P * 1000)", "m * h / (eta / 100 * P * 1000)", "10 * m * h / (eta * P * 1000)"])],
        answer: "y", distractors: ["10 * m * h / (P * 1000)", "10 * m * h * (eta / 100) / (P * 1000)", "m * h / (eta / 100 * P * 1000)", "10 * m * h / (eta * P * 1000)"],
        figure: (v, f) => makine(f, { kutu: "M", giris: v.P + " kW", yuk: v.m + " kg", h: v.h + " m", alt: FC(f, "verim %" + v.eta, "efficiency " + v.eta + "%", "Wirkungsgrad " + v.eta + " %") }),
        text: X((w) => w("Bir limandaki vincin motoru şebekeden {P} kW güç çekiyor ve vincin verimi %{eta} değerindedir. Vinç {m} kg kütleli bir yükü sabit hızla {h} m yükseltiyor. Bu kaldırma kaç s sürer?",
          "The motor of a harbour crane draws {P} kW from the mains, and the crane's efficiency is {eta}%. The crane raises a {m} kg load {h} m at constant speed. How many seconds does the lift take?",
          "Der Motor eines Hafenkrans nimmt {P} kW aus dem Netz auf; der Wirkungsgrad des Krans beträgt {eta} %. Der Kran hebt eine Last der Masse {m} kg mit konstanter Geschwindigkeit um {h} m. Wie viele Sekunden dauert das Heben?")),
        steps: X((w) => [
          w("Yararlı güç: η·P = {=eta/100}·{=P*1000} = {=eta/100*P*1000} W.", "Useful power: η·P = {=eta/100}·{=P*1000} = {=eta/100*P*1000} W.", "Nutzleistung: η·P = {=eta/100}·{=P*1000} = {=eta/100*P*1000} W."),
          w("Gereken yararlı enerji: m·g·h = {=10*m*h} J.", "Useful energy needed: m·g·h = {=10*m*h} J.", "Benötigte Nutzenergie: m·g·h = {=10*m*h} J."),
          w("t = {=10*m*h}/{=eta/100*P*1000} = {y} s.", "t = {=10*m*h}/{=eta/100*P*1000} = {y} s.", "t = {=10*m*h}/{=eta/100*P*1000} = {y} s.")]),
      },
      { // k2 asansör: sabit hızda çekilen elektrik gücü (kW)
        vars: { m: { values: [800, 1000, 1200, 1500] }, v: { values: [1, 1.5, 2] }, eta: { values: [60, 75, 80] }, y: "10 * m * v / (eta / 100) / 1000" },
        where: [isInt("y", 1), ...dist(["y", "10 * m * v / 1000", "10 * m * v * (eta / 100) / 1000", "m * v / (eta / 100) / 1000", "10 * m * v * v / 2 / (eta / 100) / 1000"], 1)],
        answer: "y", unit: "kW", decimals: 1, distractors: ["10 * m * v / 1000", "10 * m * v * (eta / 100) / 1000", "m * v / (eta / 100) / 1000", "10 * m * v * v / 2 / (eta / 100) / 1000"],
        figure: (v, f) => {
          const s = f.svg(300, 200);
          s.add(f.line(90, 20, 90, 186), f.line(210, 20, 210, 186), f.tavan(80, 220, 20), f.rect(118, 28, 64, 22, "obj"), H(f, 150, 39, "M", { cls: "b" }), f.line(150, 50, 150, 90), f.simgeBuyuk("lift", 150, 112, 1.6));
          s.add(f.arrow(240, 140, 240, 100, "ln", 7), H(f, 248, 120, "v = " + f.n(v.v) + " m/s", { cls: "b", a: "start" }), H(f, 150, 194, FC(f, "kabin + yolcular: " + v.m + " kg, verim %" + v.eta, "car + passengers: " + v.m + " kg, efficiency " + v.eta + "%", "Kabine + Fahrgäste: " + v.m + " kg, Wirkungsgrad " + v.eta + " %"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir binadaki asansörün kabini yolcularıyla birlikte {m} kg'dır ve sabit {v} m/s hızla yukarı çıkıyor. Karşı ağırlık kullanılmayan bu asansörün motor–halat sisteminin verimi %{eta} değerindedir. Motorun şebekeden çektiği güç kaç kW'tır?",
          "A lift car with its passengers has a mass of {m} kg and rises at a constant {v} m/s. The lift has no counterweight, and its motor-and-cable system has an efficiency of {eta}%. What power, in kW, does the motor draw from the mains?",
          "Eine Aufzugskabine hat mit Fahrgästen eine Masse von {m} kg und fährt mit konstant {v} m/s nach oben. Der Aufzug hat kein Gegengewicht; der Wirkungsgrad von Motor und Seiltrieb beträgt {eta} %. Welche Leistung in kW nimmt der Motor aus dem Netz auf?")),
        steps: X((w) => [
          w("Sabit hızda halat kuvveti ağırlığa eşit: F = m·g = {=10*m} N. Yararlı güç: F·v = {=10*m}·{v} = {=10*m*v} W.", "At constant speed the cable force equals the weight: F = m·g = {=10*m} N. Useful power: F·v = {=10*m}·{v} = {=10*m*v} W.", "Bei konstanter Geschwindigkeit ist die Seilkraft gleich dem Gewicht: F = m·g = {=10*m} N. Nutzleistung: F·v = {=10*m}·{v} = {=10*m*v} W."),
          w("Çekilen güç: P = {=10*m*v}/{=eta/100} = {=10*m*v/(eta/100)} W = {y} kW.", "Power drawn: P = {=10*m*v}/{=eta/100} = {=10*m*v/(eta/100)} W = {y} kW.", "Aufgenommene Leistung: P = {=10*m*v}/{=eta/100} = {=10*m*v/(eta/100)} W = {y} kW.")]),
      },
      { // k3 hidroelektrik santrali (MW)
        vars: { Q: { values: [20, 40, 50, 100] }, h: { values: [50, 80, 100, 120] }, eta: { values: [80, 85, 90] }, y: "1000 * Q * 10 * h * (eta / 100) / 1000000" },
        where: [isInt("y", 1), ...dist(["y", "1000 * Q * 10 * h / 1000000", "Q * 10 * h * (eta / 100) / 1000000", "1000 * Q * 10 * h / (eta / 100) / 1000000", "1000 * Q * h * (eta / 100) / 1000000"], 1)],
        answer: "y", unit: "MW", decimals: 1, distractors: ["1000 * Q * 10 * h / 1000000", "Q * 10 * h * (eta / 100) / 1000000", "1000 * Q * 10 * h / (eta / 100) / 1000000", "1000 * Q * h * (eta / 100) / 1000000"],
        figure: (v, f) => {
          const s = f.svg(340, 200), yz = 180;
          s.add(f.ground(16, 324, yz), f.poly([[40, 40], [110, 40], [110, yz], [40, yz]], "liq"), f.line(110, 30, 110, yz, "ln thick"), f.polyline([[110, 70], [210, 150], [300, 150]], "ln thick"));
          s.add(f.rect(200, 132, 46, 36, "obj", 4), H(f, 223, 150, "T", { cls: "b" }), f.dimV(28, 40, 150, v.h + " m", true, true), f.line(28, 150, 210, 150, "dash"));
          s.add(H(f, 230, 52, FC(f, "debi " + v.Q + " m³/s", "flow " + v.Q + " m³/s", "Durchfluss " + v.Q + " m³/s"), { cls: "b" }), H(f, 230, 72, FC(f, "verim %" + v.eta, "efficiency " + v.eta + "%", "Wirkungsgrad " + v.eta + " %"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir barajda türbinlere saniyede {Q} m³ su, {h} m düşü yüksekliğinden geliyor. Santralin toplam verimi (suyun potansiyel enerjisinden elektrik enerjisine) %{eta} değerindedir. Santralin elektrik gücü kaç MW'tır? (Suyun yoğunluğu 1000 kg/m³)",
          "At a dam, {Q} m³ of water per second reaches the turbines from a head of {h} m. The plant's overall efficiency (from the water's potential energy to electrical energy) is {eta}%. What is the electrical power of the plant, in MW? (Density of water 1000 kg/m³)",
          "An einem Staudamm strömen pro Sekunde {Q} m³ Wasser aus {h} m Fallhöhe zu den Turbinen. Der Gesamtwirkungsgrad (von der Lageenergie des Wassers zur elektrischen Energie) beträgt {eta} %. Welche elektrische Leistung in MW hat das Kraftwerk? (Dichte von Wasser 1000 kg/m³)")),
        steps: X((w) => [
          w("Saniyede düşen kütle: 1000·{Q} = {=1000*Q} kg. Saniyedeki potansiyel enerji: {=1000*Q}·10·{h} = {=1000*Q*10*h} W.", "Mass falling per second: 1000·{Q} = {=1000*Q} kg. Potential energy per second: {=1000*Q}·10·{h} = {=1000*Q*10*h} W.", "Pro Sekunde fallende Masse: 1000·{Q} = {=1000*Q} kg. Lageenergie pro Sekunde: {=1000*Q}·10·{h} = {=1000*Q*10*h} W."),
          w("Elektrik gücü: {=eta/100}·{=1000*Q*10*h} = {=1000*Q*10*h*eta/100} W = {y} MW.", "Electrical power: {=eta/100}·{=1000*Q*10*h} = {=1000*Q*10*h*eta/100} W = {y} MW.", "Elektrische Leistung: {=eta/100}·{=1000*Q*10*h} = {=1000*Q*10*h*eta/100} W = {y} MW.")]),
      },
      { // k4 pompa: dakikada basılan su (L)
        vars: { P: { values: [1, 1.5, 2, 3] }, eta: { values: [50, 60, 75, 80] }, h: { values: [10, 15, 20, 30] }, y: "(eta / 100) * P * 1000 * 60 / (10 * h)" },
        where: [isInt("y"), ...dist(["y", "P * 1000 * 60 / (10 * h)", "(eta / 100) * P * 1000 / (10 * h)", "(eta / 100) * P * 1000 * 60 / h", "P * 1000 * 60 / ((eta / 100) * 10 * h)"])],
        answer: "y", unit: "L", decimals: 0, distractors: ["P * 1000 * 60 / (10 * h)", "(eta / 100) * P * 1000 / (10 * h)", "(eta / 100) * P * 1000 * 60 / h", "P * 1000 * 60 / ((eta / 100) * 10 * h)"],
        figure: (v, f) => makine(f, { kutu: "P", giris: f.n(v.P) + " kW", h: v.h + " m", pompa: true, alt: FC(f, "verim %" + v.eta + "; 1 dakikada kaç L?", "efficiency " + v.eta + "%; how many L per minute?", "Wirkungsgrad " + v.eta + " %; wie viele L pro Minute?") }),
        text: X((w) => w("Bir tarla sulama pompası şebekeden {P} kW güç çekiyor ve verimi %{eta} değerindedir. Pompa suyu {h} m yükseklikteki depoya basıyor. Suyun kinetik enerjisi ihmal edildiğine göre pompa 1 dakikada kaç L su basar? (1 L su = 1 kg)",
          "A field irrigation pump draws {P} kW from the mains and has an efficiency of {eta}%. It pumps water up to a tank {h} m higher. Ignoring the water's kinetic energy, how many litres of water does it pump in 1 minute? (1 L of water = 1 kg)",
          "Eine Bewässerungspumpe nimmt {P} kW aus dem Netz auf und hat einen Wirkungsgrad von {eta} %. Sie fördert Wasser in einen {h} m höher gelegenen Tank. Wie viele Liter Wasser fördert sie in 1 Minute, wenn die kinetische Energie des Wassers vernachlässigt wird? (1 L Wasser = 1 kg)")),
        steps: X((w) => [
          w("1 dakikada yararlı enerji: η·P·t = {=eta/100}·{=P*1000}·60 = {=eta/100*P*1000*60} J.", "Useful energy in 1 minute: η·P·t = {=eta/100}·{=P*1000}·60 = {=eta/100*P*1000*60} J.", "Nutzenergie in 1 Minute: η·P·t = {=eta/100}·{=P*1000}·60 = {=eta/100*P*1000*60} J."),
          w("m·g·h = {=eta/100*P*1000*60} ⇒ m = {=eta/100*P*1000*60}/(10·{h}) = {y} kg, yani {y} L.", "m·g·h = {=eta/100*P*1000*60} ⇒ m = {=eta/100*P*1000*60}/(10·{h}) = {y} kg, i.e. {y} L.", "m·g·h = {=eta/100*P*1000*60} ⇒ m = {=eta/100*P*1000*60}/(10·{h}) = {y} kg, also {y} L.")]),
      },
      { // k5 motor + dişli kutusu: iki verim art arda (kW)
        vars: { m: { values: [300, 500, 600, 900] }, v: { values: [0.5, 1, 1.2, 2] }, e1: { values: [80, 90] }, e2: { values: [75, 80, 90] }, y: "10 * m * v / (e1 / 100 * e2 / 100) / 1000" },
        where: [isInt("y", 1), ...dist(["y", "10 * m * v / ((e1 + e2) / 200) / 1000", "10 * m * v / (e1 / 100) / 1000", "10 * m * v * (e1 / 100 * e2 / 100) / 1000", "10 * m * v / 1000"], 1)],
        answer: "y", unit: "kW", decimals: 1, distractors: ["10 * m * v / ((e1 + e2) / 200) / 1000", "10 * m * v / (e1 / 100) / 1000", "10 * m * v * (e1 / 100 * e2 / 100) / 1000", "10 * m * v / 1000"],
        figure: (v, f) => {
          const s = makine(f, { kutu: "M", giris: "P = ?", yuk: v.m + " kg", h: "", alt: FC(f, "motor %" + v.e1 + " → dişli kutusu %" + v.e2 + " → yük " + f.n(v.v) + " m/s", "motor " + v.e1 + "% → gearbox " + v.e2 + "% → load " + f.n(v.v) + " m/s", "Motor " + v.e1 + " % → Getriebe " + v.e2 + " % → Last " + f.n(v.v) + " m/s") });
          s.add(f.rect(150, 132, 30, 20, "obj", 3), H(f, 165, 120, FC(f, "dişli", "gears", "Getriebe"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir fabrikadaki kaldırma düzeneğinde elektrik motorunun verimi %{e1}, motorun bağlı olduğu dişli kutusunun verimi %{e2} değerindedir. Düzenek {m} kg kütleli bir yükü sabit {v} m/s hızla yukarı çekiyor. Motorun şebekeden çektiği güç kaç kW'tır?",
          "In a factory hoist the electric motor has an efficiency of {e1}% and the gearbox it drives has an efficiency of {e2}%. The hoist pulls a {m} kg load upward at a constant {v} m/s. What power, in kW, does the motor draw from the mains?",
          "In einem Fabrik-Hebewerk hat der Elektromotor einen Wirkungsgrad von {e1} %, das angeschlossene Getriebe {e2} %. Das Hebewerk zieht eine Last der Masse {m} kg mit konstant {v} m/s nach oben. Welche Leistung in kW nimmt der Motor aus dem Netz auf?")),
        steps: X((w) => [
          w("Yükün aldığı güç: m·g·v = {=10*m}·{v} = {=10*m*v} W.", "Power delivered to the load: m·g·v = {=10*m}·{v} = {=10*m*v} W.", "An die Last abgegebene Leistung: m·g·v = {=10*m}·{v} = {=10*m*v} W."),
          w("Art arda bağlı makinelerde verimler çarpılır: η = {=e1/100}·{=e2/100} = {=e1/100*e2/100}.", "For machines in series the efficiencies multiply: η = {=e1/100}·{=e2/100} = {=e1/100*e2/100}.", "Bei hintereinandergeschalteten Maschinen multiplizieren sich die Wirkungsgrade: η = {=e1/100}·{=e2/100} = {=e1/100*e2/100}."),
          w("P = {=10*m*v}/{=e1/100*e2/100} = {=10*m*v/(e1/100*e2/100)} W = {y} kW.", "P = {=10*m*v}/{=e1/100*e2/100} = {=10*m*v/(e1/100*e2/100)} W = {y} kW.", "P = {=10*m*v}/{=e1/100*e2/100} = {=10*m*v/(e1/100*e2/100)} W = {y} kW.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "e12p1-enerji-donusum" (12 | enerji | kolay, orta): yay, sürtünme ve kütle çekimi arasında enerji dönüşümü (FİZ.12.2.5)
  // =====================================================================================
  // Sol üstten inen rampa, altta yatay yol; isteğe bağlı sağda duvara bağlı yay. o: {h, ad, et, puruz, yay (true)}
  const rampaYay = (f, o) => {
    const s = pist(f, { hh: 200, yol: [[24, 50], [46, 50], [120, 150], [318, 150]], puruz: o.puruz, cisim: [40, 37, o.ad || "block", 0.9],
      dimV: [[16, 50, 150, o.h, true]], et: o.et });
    if (o.yay) s.add(f.duvar(312, 100, 150, 1), f.yayCiz(252, 138, 312, 138, 8, 8), f.rect(246, 126, 6, 24, "obj"));
    return s;
  };

  QB.add({
    id: "fiz12-enerji-donusum-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12p1-enerji-donusum",
    unit: "J", decimals: 0,
    scenarios: [
      { // k1 sürtünmesiz rampadan inen blok yayı sıkıştırır
        vars: { m: { values: [0.2, 0.5, 1, 2, 4] }, h: { values: [0.5, 0.8, 1.2, 1.5, 2] }, y: "10 * m * h" },
        where: [isInt("y"), ...dist(["y", "m * h", "5 * m * h", "20 * m * h", "10 * m + h"])],
        answer: "y", distractors: ["m * h", "5 * m * h", "20 * m * h", "10 * m + h"],
        figure: (v, f) => rampaYay(f, { h: f.n(v.h) + " m", yay: true, et: [[170, 26, f.n(v.m) + " kg, v₀ = 0", "b"], [200, 176, FC(f, "tüm yol sürtünmesiz", "whole track frictionless", "gesamte Bahn reibungsfrei"), "mut"]] }),
        text: X((w) => w("Kütlesi {m} kg olan bir blok, sürtünmesiz bir rampada {h} m yükseklikten durgun hâlde bırakılıyor. Blok rampanın altındaki sürtünmesiz yatay yolda ilerleyip duvara bağlı bir yaya çarpıyor. Yayda depolanan en büyük esneklik potansiyel enerjisi kaç J'dür?",
          "A {m} kg block is released from rest at a height of {h} m on a frictionless ramp. It moves along the frictionless level track at the bottom and hits a spring fixed to a wall. What is the greatest elastic potential energy stored in the spring, in J?",
          "Ein Block der Masse {m} kg wird auf einer reibungsfreien Rampe in {h} m Höhe aus der Ruhe losgelassen. Er gleitet über die reibungsfreie waagerechte Bahn am Fuß der Rampe und trifft auf eine an einer Wand befestigte Feder. Wie groß ist die größte in der Feder gespeicherte Spannenergie in J?")),
        steps: X((w) => [
          w("Sürtünme yok; bloğun potansiyel enerjisi önce kinetik enerjiye, sonra yayın esneklik potansiyel enerjisine dönüşür.", "There is no friction; the block's potential energy turns into kinetic energy and then into the spring's elastic energy.", "Es gibt keine Reibung; die Lageenergie wird zu Bewegungsenergie und dann zu Spannenergie der Feder."),
          w("Yay en çok sıkıştığında blok durur: E = m·g·h = {m}·10·{h} = {y} J.", "At maximum compression the block is at rest: E = m·g·h = {m}·10·{h} = {y} J.", "Bei größter Stauchung ruht der Block: E = m·g·h = {m}·10·{h} = {y} J.")]),
      },
      { // k2 pürüzlü bölgeyi geçen blok yaya çarpar
        vars: { m: { values: [1, 2, 4] }, v: { values: [4, 5, 6] }, fs: { values: [2, 4, 5, 8] }, d: { values: [1, 2, 3] }, y: "m * v * v / 2 - fs * d" },
        where: ["y >= 1", isInt("y"), ...dist(["y", "m * v * v / 2", "m * v * v / 2 + fs * d", "fs * d", "m * v * v - fs * d"])],
        answer: "y", distractors: ["m * v * v / 2", "m * v * v / 2 + fs * d", "fs * d", "m * v * v - fs * d"],
        figure: (v, f) => {
          const s = f.svg(340, 160), yz = 110;
          s.add(f.zemin("plain", 16, 324, yz), f.rect(110, yz, 110, 6, "liq3"), f.duvar(304, 60, yz, 1), f.yayCiz(250, 94, 304, 94, 8, 8), f.rect(244, 82, 6, 26, "obj"));
          s.add(f.nesne("block", 40, yz - 26, 36, 26, v.m + " kg"), f.arrow(48, 70, 80, 70, "ln", 7), H(f, 64, 56, "v = " + v.v + " m/s", { cls: "b" }));
          s.add(f.dimH(110, 220, yz + 24, v.d + " m", false, true), H(f, 165, 150, FC(f, "pürüzlü bölge: f = " + v.fs + " N, gerisi sürtünmesiz", "rough part: f = " + v.fs + " N, rest frictionless", "rauer Teil: f = " + v.fs + " N, sonst reibungsfrei"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir blok, yatay yolda {v} m/s hızla ilerlerken {d} m uzunluğundaki pürüzlü bir bölgeden geçiyor; bu bölgede bloğa {fs} N'luk sabit sürtünme kuvveti etki ediyor. Yolun geri kalanı sürtünmesizdir ve blok sonunda duvara bağlı bir yaya çarpıyor. Yayda depolanan en büyük enerji kaç J'dür?",
          "A {m} kg block moving at {v} m/s on a level track crosses a rough section {d} m long, where a constant friction force of {fs} N acts on it. The rest of the track is frictionless, and the block finally hits a spring fixed to a wall. What is the greatest energy stored in the spring, in J?",
          "Ein Block der Masse {m} kg gleitet mit {v} m/s über eine waagerechte Bahn und durchquert einen {d} m langen rauen Abschnitt, auf dem eine konstante Reibungskraft von {fs} N wirkt. Der Rest der Bahn ist reibungsfrei; schließlich trifft der Block auf eine an einer Wand befestigte Feder. Wie groß ist die größte in der Feder gespeicherte Energie in J?")),
        steps: X((w) => [
          w("Başlangıçtaki kinetik enerji: ½·{m}·{v}² = {=m*v*v/2} J. Sürtünmeyle ısıya dönüşen enerji: f·d = {fs}·{d} = {=fs*d} J.", "Initial kinetic energy: ½·{m}·{v}² = {=m*v*v/2} J. Energy turned into heat by friction: f·d = {fs}·{d} = {=fs*d} J.", "Anfängliche Bewegungsenergie: ½·{m}·{v}² = {=m*v*v/2} J. Durch Reibung in Wärme umgewandelt: f·d = {fs}·{d} = {=fs*d} J."),
          w("Yayda depolanan en büyük enerji: {=m*v*v/2} − {=fs*d} = {y} J.", "Greatest energy stored in the spring: {=m*v*v/2} − {=fs*d} = {y} J.", "Größte Federenergie: {=m*v*v/2} − {=fs*d} = {y} J.")]),
      },
      { // k3 yaylı oyuncak tabanca bilyeyi düşey atar: hava direncinin ısıya dönüştürdüğü enerji
        vars: { E: { values: [2, 3, 4, 5] }, mg: { values: [10, 20, 50] }, h: { values: [4, 5, 8, 10, 15] }, y: "E - mg * h / 100" },
        where: ["y >= 0.2", isInt("y", 1), ...dist(["y", "mg * h / 100", "E + mg * h / 100", "E - mg * h / 10", "E / 2"], 1)],
        answer: "y", decimals: 1, distractors: ["mg * h / 100", "E + mg * h / 100", "E - mg * h / 10", "E / 2"],
        figure: (v, f) => yayD(f, { yT: 140, ust: (s, xc, yt) => s.add(f.nesne("marble", xc - 10, yt - 20, 20, 20), SOLUK(f.nesne("marble", xc - 10, 28, 20, 20)), f.arrow(xc + 40, yt - 20, xc + 40, 50, "ln", 7)), dimV: [[218, 38, 130, v.h + " m", false]], et: [[150, 204, FC(f, "yay enerjisi " + v.E + " J, bilye " + v.mg + " g", "spring energy " + v.E + " J, ball " + v.mg + " g", "Federenergie " + v.E + " J, Kugel " + v.mg + " g"), "mut"]] }),
        text: X((w) => w("Düşey tutulan yaylı bir oyuncak tabancanın sıkıştırılmış yayında {E} J enerji depolanmıştır. Tabanca, {mg} g kütleli bir bilyeyi düşey yukarı fırlatıyor ve bilye fırlatıldığı noktadan en fazla {h} m yükseğe çıkıyor. Bu süreçte hava direnci nedeniyle ısıya dönüşen enerji kaç J'dür?",
          "The compressed spring of a toy gun held vertically stores {E} J of energy. The gun fires a {mg} g ball straight up, and the ball rises at most {h} m above the launch point. How much energy, in J, is turned into heat by air resistance during this?",
          "In der gespannten Feder einer senkrecht gehaltenen Spielzeugpistole sind {E} J Energie gespeichert. Die Pistole schießt eine Kugel der Masse {mg} g senkrecht nach oben, die höchstens {h} m über den Abschusspunkt steigt. Wie viel Energie in J wird dabei durch den Luftwiderstand in Wärme umgewandelt?")),
        steps: X((w) => [
          w("En yüksek noktada bilyenin potansiyel enerjisi: m·g·h = {=mg/1000}·10·{h} = {=mg*h/100} J.", "Potential energy of the ball at the top: m·g·h = {=mg/1000}·10·{h} = {=mg*h/100} J.", "Lageenergie der Kugel am höchsten Punkt: m·g·h = {=mg/1000}·10·{h} = {=mg*h/100} J."),
          w("Isıya dönüşen enerji: {E} − {=mg*h/100} = {y} J.", "Energy turned into heat: {E} − {=mg*h/100} = {y} J.", "In Wärme umgewandelt: {E} − {=mg*h/100} = {y} J.")]),
      },
      { // k4 lunapark arabası inişin sonunda frenle durur: frenlerde ısıya dönüşen enerji (kJ)
        vars: { m: { values: [200, 300, 400, 500] }, v: { values: [5, 8, 10, 12] }, h: { values: [5, 8, 10] }, y: "(m * v * v / 2 + 10 * m * h) / 1000" },
        where: [isInt("y", 1), ...dist(["y", "m * v * v / 2000", "(m * v * v / 2 - 10 * m * h) / 1000", "10 * m * h / 1000", "(m * v * v + 10 * m * h) / 1000"], 1)],
        answer: "y", unit: "kJ", decimals: 1, distractors: ["m * v * v / 2000", "(m * v * v / 2 - 10 * m * h) / 1000", "10 * m * h / 1000", "(m * v * v + 10 * m * h) / 1000"],
        figure: (v, f) => pist(f, { hh: 200, yol: [[24, 60], [70, 60], [230, 150], [318, 150]], puruz: [[240, 312, FC(f, "fren bölgesi", "braking zone", "Bremszone")]], cisim: [50, 47, "cart", 0.9],
          dimV: [[16, 60, 150, v.h + " m", true]], et: [[50, 22, "v = " + v.v + " m/s", "b"], [150, 190, FC(f, "araba + yolcular: " + v.m + " kg", "car + riders: " + v.m + " kg", "Wagen + Fahrgäste: " + v.m + " kg"), "mut"]] }),
        text: X((w) => w("Bir lunapark trenindeki araba yolcularıyla birlikte {m} kg'dır. Araba {h} m yükseklikteki bir noktadan {v} m/s hızla geçip sürtünmesiz kabul edilen raydan aşağı iniyor, sonra yatay fren bölgesinde durduruluyor. Frenlerde ısıya dönüşen enerji kaç kJ'dür?",
          "A car of an amusement park ride has a mass of {m} kg with its riders. It passes a point {h} m high at {v} m/s, runs down a track taken as frictionless and is then stopped in a level braking zone. How much energy, in kJ, is turned into heat in the brakes?",
          "Ein Wagen einer Achterbahn hat mit Fahrgästen die Masse {m} kg. Er passiert einen Punkt in {h} m Höhe mit {v} m/s, fährt eine als reibungsfrei angenommene Schiene hinab und wird dann in einer waagerechten Bremszone angehalten. Wie viel Energie in kJ wird in den Bremsen in Wärme umgewandelt?")),
        steps: X((w) => [
          w("Başlangıçtaki mekanik enerji: ½·{m}·{v}² + {m}·10·{h} = {=m*v*v/2} + {=10*m*h} = {=m*v*v/2+10*m*h} J.", "Initial mechanical energy: ½·{m}·{v}² + {m}·10·{h} = {=m*v*v/2} + {=10*m*h} = {=m*v*v/2+10*m*h} J.", "Anfängliche mechanische Energie: ½·{m}·{v}² + {m}·10·{h} = {=m*v*v/2} + {=10*m*h} = {=m*v*v/2+10*m*h} J."),
          w("Araba yerde durunca mekanik enerjinin tamamı frenlerde ısıya dönüşür: {y} kJ.", "When the car stops at ground level all of it becomes heat in the brakes: {y} kJ.", "Steht der Wagen am Boden, ist alles in den Bremsen zu Wärme geworden: {y} kJ.")]),
      },
      { // k5 sıkışık yay bloğu pürüzlü zemine fırlatır: blok durana kadar ısıya dönüşen enerji
        vars: { k: { values: [100, 200, 400, 500, 800] }, x: { values: [5, 10, 15, 20] }, y: "k * pow(x / 100, 2) / 2" },
        where: ["y >= 0.2", isInt("y", 1), ...dist(["y", "k * pow(x / 100, 2)", "k * x / 200", "k * pow(x / 100, 2) / 4", "k * pow(x / 100, 2) * 2"], 1)],
        answer: "y", decimals: 1, distractors: ["k * pow(x / 100, 2)", "k * x / 200", "k * pow(x / 100, 2) / 4", "k * pow(x / 100, 2) * 2"],
        figure: (v, f) => yayY(f, { tur: "block", bw: 36, bh: 26, xc: 100, xO: 150, adO: FC(f, "doğal boy", "natural length", "entspannt"), zem: "beton", dimH: [[82, 150, 52, v.x + " cm"]], et: [[240, 136, "k = " + v.k + " N/m", "mut"]] }),
        text: X((w) => w("Yay sabiti {k} N/m olan yatay bir yay, ucundaki blokla birlikte {x} cm sıkıştırılıp serbest bırakılıyor. Blok yaydan ayrılıp beton zeminde kayarak bir süre sonra duruyor. Blok durana kadar sürtünmeyle toplam kaç J enerji ısıya dönüşür? (Blok durduğunda yay doğal boyundadır ve yayla teması yoktur.)",
          "A horizontal spring of spring constant {k} N/m is compressed {x} cm together with the block at its end and released. The block leaves the spring, slides over a concrete floor and comes to rest. How much energy in total, in J, is turned into heat by friction until the block stops? (When the block stops, the spring is at its natural length and no longer touches it.)",
          "Eine waagerechte Feder mit der Federkonstante {k} N/m wird zusammen mit dem Block an ihrem Ende um {x} cm zusammengedrückt und losgelassen. Der Block löst sich, rutscht über einen Betonboden und kommt zur Ruhe. Wie viel Energie in J wird insgesamt durch Reibung in Wärme umgewandelt, bis der Block ruht? (Dann ist die Feder entspannt und berührt den Block nicht mehr.)")),
        steps: X((w) => [
          w("Yayın başlangıçtaki enerjisi: ½·k·x² = ½·{k}·{=x/100}² = {y} J.", "Initial energy of the spring: ½·k·x² = ½·{k}·{=x/100}² = {y} J.", "Anfangsenergie der Feder: ½·k·x² = ½·{k}·{=x/100}² = {y} J."),
          w("Sonda blok durgun ve yay gevşek; bu enerjinin tamamı ısıya dönüşmüştür: {y} J.", "At the end the block is at rest and the spring relaxed, so all of it has become heat: {y} J.", "Am Ende ruht der Block und die Feder ist entspannt; alles ist zu Wärme geworden: {y} J.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-donusum-orta", subject: "fizik", topic: "enerji", grade: 12, level: 2,
    aile: "e12p1-enerji-donusum",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 düşey yay tabancası: belli yükseklikteki hız
        vars: { k: { values: [200, 400, 500, 800, 1000] }, x: { values: [5, 10] }, mg: { values: [10, 20, 25, 50] }, h: { values: [1, 2, 3, 5, 10] }, y: "sqrt(k * pow(x / 100, 2) / (mg / 1000) - 20 * h)" },
        where: ["k * pow(x / 100, 2) / (mg / 1000) > 20 * h + 1", isInt("y", 1), ...dist(["y", "sqrt(k * pow(x / 100, 2) / (mg / 1000))", "sqrt(k * pow(x / 100, 2) / (mg / 1000) + 20 * h)", "k * pow(x / 100, 2) / (mg / 1000) - 20 * h", "sqrt(k * pow(x / 100, 2) / (mg / 1000) - 10 * h)"], 1)],
        answer: "y", distractors: ["sqrt(k * pow(x / 100, 2) / (mg / 1000))", "sqrt(k * pow(x / 100, 2) / (mg / 1000) + 20 * h)", "k * pow(x / 100, 2) / (mg / 1000) - 20 * h", "sqrt(k * pow(x / 100, 2) / (mg / 1000) - 10 * h)"],
        figure: (v, f) => yayD(f, { yT: 140, ust: (s, xc, yt) => s.add(f.nesne("marble", xc - 10, yt - 20, 20, 20), SOLUK(f.nesne("marble", xc - 10, 40, 20, 20)), H(f, xc + 18, 44, "v = ?", { cls: "b", a: "start" })), dimV: [[218, 60, 130, v.h + " m", false]], et: [[150, 204, "k = " + v.k + " N/m, " + v.x + " cm; " + v.mg + " g", "mut"]] }),
        text: X((w) => w("Düşey duran bir oyuncak fırlatıcının yay sabiti {k} N/m olan yayı {x} cm sıkıştırılmış ve üstüne {mg} g kütleli bir bilye konmuştur. Yay serbest bırakılınca bilye düşey yukarı fırlıyor. Bilyenin, yay sıkışıkken bulunduğu konumdan {h} m yukarıdaki hızı kaç m/s'dir? (Sürtünmeler ihmal edilir.)",
          "In an upright toy launcher a spring of spring constant {k} N/m is compressed {x} cm with a {mg} g ball on top. When the spring is released, the ball shoots straight up. What is the ball's speed, in m/s, {h} m above its position while the spring was compressed? (Ignore friction and air resistance.)",
          "In einem senkrecht stehenden Spielzeugwerfer ist eine Feder mit der Federkonstante {k} N/m um {x} cm zusammengedrückt; auf ihr liegt eine Kugel der Masse {mg} g. Nach dem Loslassen fliegt die Kugel senkrecht nach oben. Wie groß ist ihre Geschwindigkeit in m/s {h} m über ihrer Lage bei gespannter Feder? (Reibung und Luftwiderstand vernachlässigt.)")),
        steps: X((w) => [
          w("Yay enerjisi: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J. {h} m yükseklikteki potansiyel enerji: {=mg/1000}·10·{h} = {=mg*h/100} J.", "Spring energy: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J. Potential energy at {h} m: {=mg/1000}·10·{h} = {=mg*h/100} J.", "Federenergie: ½·{k}·{=x/100}² = {=k*pow(x/100,2)/2} J. Lageenergie in {h} m: {=mg/1000}·10·{h} = {=mg*h/100} J."),
          w("Kinetik enerji: {=k*pow(x/100,2)/2} − {=mg*h/100} = {=k*pow(x/100,2)/2-mg*h/100} J ⇒ v = √(2·{=k*pow(x/100,2)/2-mg*h/100}/{=mg/1000}) = {y} m/s.", "Kinetic energy: {=k*pow(x/100,2)/2} − {=mg*h/100} = {=k*pow(x/100,2)/2-mg*h/100} J ⇒ v = √(2·{=k*pow(x/100,2)/2-mg*h/100}/{=mg/1000}) = {y} m/s.", "Bewegungsenergie: {=k*pow(x/100,2)/2} − {=mg*h/100} = {=k*pow(x/100,2)/2-mg*h/100} J ⇒ v = √(2·{=k*pow(x/100,2)/2-mg*h/100}/{=mg/1000}) = {y} m/s.")]),
      },
      { // k2 rampadan inen kızak pürüzlü bölgeden çıkarken hızı
        vars: { m: { values: [1, 2, 4, 5] }, h: { values: [1.25, 1.8, 2, 3.2, 5] }, fs: { values: [2, 4, 5, 10] }, d: { values: [1, 2, 3] }, y: "sqrt(20 * h - 2 * fs * d / m)" },
        where: ["20 * h > 2 * fs * d / m + 1", isInt("y", 1), ...dist(["y", "sqrt(20 * h)", "sqrt(20 * h - fs * d / m)", "sqrt(10 * h - fs * d / m)", "20 * h - 2 * fs * d / m"], 1)],
        answer: "y", distractors: ["sqrt(20 * h)", "sqrt(20 * h - fs * d / m)", "sqrt(10 * h - fs * d / m)", "20 * h - 2 * fs * d / m"],
        figure: (v, f) => rampaYay(f, { h: f.n(v.h) + " m", ad: "sled", puruz: [[170, 290, "f = " + v.fs + " N"]], et: [[170, 26, v.m + " kg, v₀ = 0", "b"], [170, 140, "A", "b"], [290, 140, "B", "b"], [230, 190, "AB = " + v.d + " m", "mut"], [300, 116, "v = ?", "b"]] }),
        text: X((w) => w("Kütlesi {m} kg olan oyuncak bir kızak, sürtünmesiz bir kaydırakta {h} m yükseklikten durgun hâlde bırakılıyor. Kaydırağın sonundaki {d} m uzunluğundaki yatay AB bölgesinde kızağa {fs} N'luk sabit sürtünme kuvveti etki ediyor. Kızağın B noktasındaki hızı kaç m/s'dir?",
          "A {m} kg toy sled is released from rest at a height of {h} m on a frictionless slide. On the level section AB, {d} m long, at the end of the slide a constant friction force of {fs} N acts on it. What is the sled's speed at point B, in m/s?",
          "Ein Spielzeugschlitten der Masse {m} kg wird auf einer reibungsfreien Rutsche in {h} m Höhe aus der Ruhe losgelassen. Auf dem {d} m langen waagerechten Abschnitt AB am Ende wirkt eine konstante Reibungskraft von {fs} N. Wie groß ist die Geschwindigkeit des Schlittens im Punkt B in m/s?")),
        steps: X((w) => [
          w("A'daki kinetik enerji: m·g·h = {m}·10·{h} = {=10*m*h} J. AB'de ısıya dönüşen: f·d = {=fs*d} J.", "Kinetic energy at A: m·g·h = {m}·10·{h} = {=10*m*h} J. Turned into heat on AB: f·d = {=fs*d} J.", "Bewegungsenergie in A: m·g·h = {m}·10·{h} = {=10*m*h} J. Auf AB in Wärme: f·d = {=fs*d} J."),
          w("B'de ½·m·v² = {=10*m*h-fs*d} J ⇒ v = √(2·{=10*m*h-fs*d}/{m}) = {y} m/s.", "At B ½·m·v² = {=10*m*h-fs*d} J ⇒ v = √(2·{=10*m*h-fs*d}/{m}) = {y} m/s.", "In B ½·m·v² = {=10*m*h-fs*d} J ⇒ v = √(2·{=10*m*h-fs*d}/{m}) = {y} m/s.")]),
      },
      { // k3 bungee: ip L0 boyunda gerilmeye başlar; en büyük düşme mesafesi (m)
        vars: { m: { values: [50, 60, 80] }, k: { values: [100, 150, 200, 250] }, x: { values: [10, 12, 15, 20, 25, 30] }, L0: "k * x * x / (2 * 10 * m) - x", y: "L0 + x" },
        where: ["L0 >= 10", "L0 <= 40", isInt("L0"), ...dist(["y", "L0", "L0 + 10 * m / k", "L0 + 20 * m / k", "2 * L0"])],
        answer: "y", unit: "m", decimals: 0, distractors: ["L0", "L0 + 10 * m / k", "L0 + 20 * m / k", "2 * L0"],
        figure: (v, f) => {
          const s = f.svg(300, 210);
          s.add(f.rect(40, 20, 90, 14, "obj"), H(f, 85, 12, FC(f, "köprü", "bridge", "Brücke"), { cls: "mut" }), f.line(110, 34, 110, 92, "ln thick"), f.simgeBuyuk("person", 110, 108, 0.8));
          s.add(f.dimV(150, 34, 92, "L₀ = " + v.L0 + " m", false, true), f.line(60, 190, 200, 190, "dash"), f.dimV(230, 34, 190, "?", false, true));
          s.add(H(f, 150, 206, FC(f, v.m + " kg, ip k = " + v.k + " N/m", v.m + " kg, cord k = " + v.k + " N/m", v.m + " kg, Seil k = " + v.k + " N/m"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir bungee atlayıcısı köprüden kendini durgun hâlde bırakıyor. Bağlı olduğu elastik ip {L0} m düştükten sonra gerilmeye başlıyor ve yay sabiti {k} N/m olan bir yay gibi davranıyor. Hava direnci ihmal edildiğine göre atlayıcı köprüden en fazla kaç m aşağı iner?",
          "A {m} kg bungee jumper drops from a bridge starting from rest. The elastic cord starts to stretch after a fall of {L0} m and then behaves like a spring of spring constant {k} N/m. Ignoring air resistance, how far below the bridge, in m, does the jumper get at most?",
          "Eine Bungeespringerin der Masse {m} kg lässt sich aus der Ruhe von einer Brücke fallen. Das elastische Seil spannt sich nach {L0} m Fall und verhält sich dann wie eine Feder mit der Federkonstante {k} N/m. Wie weit unter der Brücke in m kommt sie höchstens, wenn der Luftwiderstand vernachlässigt wird?")),
        steps: X((w) => [
          w("En alt noktada hız sıfırdır; kaybedilen potansiyel enerji ipte depolanır: m·g·(L₀ + x) = ½·k·x².", "At the lowest point the speed is zero; the lost potential energy is stored in the cord: m·g·(L₀ + x) = ½·k·x².", "Am tiefsten Punkt ist die Geschwindigkeit null; die verlorene Lageenergie steckt im Seil: m·g·(L₀ + x) = ½·k·x²."),
          w("{=10*m}·({L0} + x) = {=k/2}·x² ⇒ x = {x} m (pozitif kök).", "{=10*m}·({L0} + x) = {=k/2}·x² ⇒ x = {x} m (positive root).", "{=10*m}·({L0} + x) = {=k/2}·x² ⇒ x = {x} m (positive Lösung)."),
          w("En büyük düşme: {L0} + {x} = {y} m.", "Greatest fall: {L0} + {x} = {y} m.", "Größte Fallstrecke: {L0} + {x} = {y} m.")]),
      },
      { // k4 lunapark arabası tepeden inerken sürtünmeyle enerji kaybeder
        vars: { m: { values: [200, 250, 400, 500] }, v0: { values: [2, 3, 4, 5] }, dh: { values: [5, 10, 15, 20] }, W: { values: [2, 5, 10, 20] }, y: "sqrt(v0 * v0 + 20 * dh - 2000 * W / m)" },
        where: ["v0 * v0 + 20 * dh > 2000 * W / m + 1", isInt("y", 1), ...dist(["y", "sqrt(v0 * v0 + 20 * dh)", "sqrt(v0 * v0 + 20 * dh + 2000 * W / m)", "sqrt(v0 * v0 + 20 * dh - 1000 * W / m)", "v0 + sqrt(20 * dh)"], 1)],
        answer: "y", distractors: ["sqrt(v0 * v0 + 20 * dh)", "sqrt(v0 * v0 + 20 * dh + 2000 * W / m)", "sqrt(v0 * v0 + 20 * dh - 1000 * W / m)", "v0 + sqrt(20 * dh)"],
        figure: (v, f) => pist(f, { hh: 200, yol: [[24, 50], [70, 50], [150, 140], [210, 140], [250, 110], [318, 110]], cisim: [48, 37, "cart", 0.8], soluk: [[290, 97, "cart", 0.8]],
          dimV: [[16, 50, 110, v.dh + " m", true]], et: [[48, 14, "K: v₀ = " + v.v0 + " m/s", "b"], [290, 74, "L: v = ?", "b"], [170, 190, FC(f, v.m + " kg; K→L sürtünme kaybı " + v.W + " kJ", v.m + " kg; friction loss K→L " + v.W + " kJ", v.m + " kg; Reibungsverlust K→L " + v.W + " kJ"), "mut"]] }),
        text: X((w) => w("Kütlesi {m} kg olan bir lunapark arabası K noktasından {v0} m/s hızla geçiyor ve rayda ilerleyip K'den {dh} m aşağıdaki L noktasına ulaşıyor. K ile L arasında sürtünme ve hava direnci arabanın {W} kJ'lük mekanik enerjisini ısıya dönüştürüyor. Arabanın L noktasındaki hızı kaç m/s'dir?",
          "A {m} kg amusement park car passes point K at {v0} m/s and runs along the track to point L, {dh} m below K. Between K and L, friction and air resistance turn {W} kJ of the car's mechanical energy into heat. What is the car's speed at L, in m/s?",
          "Ein Achterbahnwagen der Masse {m} kg passiert den Punkt K mit {v0} m/s und fährt auf der Schiene zum Punkt L, der {dh} m tiefer liegt. Zwischen K und L wandeln Reibung und Luftwiderstand {W} kJ seiner mechanischen Energie in Wärme um. Wie groß ist seine Geschwindigkeit in L in m/s?")),
        steps: X((w) => [
          w("½·m·v² = ½·m·v₀² + m·g·Δh − W = {=m*v0*v0/2} + {=10*m*dh} − {=W*1000} = {=m*v0*v0/2+10*m*dh-1000*W} J.", "½·m·v² = ½·m·v₀² + m·g·Δh − W = {=m*v0*v0/2} + {=10*m*dh} − {=W*1000} = {=m*v0*v0/2+10*m*dh-1000*W} J.", "½·m·v² = ½·m·v₀² + m·g·Δh − W = {=m*v0*v0/2} + {=10*m*dh} − {=W*1000} = {=m*v0*v0/2+10*m*dh-1000*W} J."),
          w("v = √(2·{=m*v0*v0/2+10*m*dh-1000*W}/{m}) = {y} m/s.", "v = √(2·{=m*v0*v0/2+10*m*dh-1000*W}/{m}) = {y} m/s.", "v = √(2·{=m*v0*v0/2+10*m*dh-1000*W}/{m}) = {y} m/s.")]),
      },
      { // k5 sekerek enerji kaybeden top: ikinci sekişten sonraki yükseklik (m)
        vars: { h: { values: [1, 2, 2.5, 4, 5] }, p: { values: [10, 20, 50] }, y: "h * pow(1 - p / 100, 2)" },
        where: [isInt("y", 2), ...dist(["y", "h * (1 - p / 100)", "h * (1 - 2 * p / 100)", "h * pow(1 - p / 100, 3)", "h * p / 100"], 2)],
        answer: "y", unit: "m", decimals: 2, distractors: ["h * (1 - p / 100)", "h * (1 - 2 * p / 100)", "h * pow(1 - p / 100, 3)", "h * p / 100"],
        figure: (v, f) => {
          const s = f.svg(340, 190), yz = 170, H0 = 140, r = 1 - v.p / 100, a = H0, b = H0 * r, c = H0 * r * r;
          s.add(f.zemin("parke", 16, 324, yz), f.simgeBuyuk("ball", 40, yz - a - 8, 0.7));
          s.add(f.path(`M40 ${yz - a} Q70 ${yz - a} 100 ${yz} Q140 ${yz - 2 * b} 180 ${yz} Q215 ${yz - 2 * c} 250 ${yz}`, "dash"));
          s.add(f.dimV(24, yz - a, yz, f.n(v.h) + " m", true, true), f.line(200, yz - c, 300, yz - c, "dash"), H(f, 300, yz - c - 12, "h₂ = ?", { cls: "b", a: "end" }));
          return s;
        },
        text: X((w) => w("Bir basketbol topu {h} m yükseklikten durgun hâlde bırakılıyor. Top, yere her çarpışında o andaki mekanik enerjisinin yüzde {p} kadarını ısı ve sese dönüştürerek kaybediyor. Hava direnci ihmal edildiğine göre top ikinci çarpışmadan sonra en fazla kaç m yükselir?",
          "A basketball is dropped from rest from a height of {h} m. Each time it hits the floor it loses {p}% of its mechanical energy at that moment as heat and sound. Ignoring air resistance, how high, in m, does it rise at most after the second bounce?",
          "Ein Basketball wird aus {h} m Höhe aus der Ruhe fallen gelassen. Bei jedem Aufprall verliert er {p} % seiner momentanen mechanischen Energie als Wärme und Schall. Wie hoch in m steigt er nach dem zweiten Aufprall höchstens, wenn der Luftwiderstand vernachlässigt wird?")),
        steps: X((w) => [
          w("Her çarpışmada enerji (1 − {=p/100}) katına iner; yükseklik enerjiyle orantılı olduğundan h₁ = {h}·{=1-p/100} = {=h*(1-p/100)} m.", "Each bounce multiplies the energy by (1 − {=p/100}); height is proportional to energy, so h₁ = {h}·{=1-p/100} = {=h*(1-p/100)} m.", "Jeder Aufprall multipliziert die Energie mit (1 − {=p/100}); die Höhe ist proportional zur Energie: h₁ = {h}·{=1-p/100} = {=h*(1-p/100)} m."),
          w("h₂ = {=h*(1-p/100)}·{=1-p/100} = {y} m.", "h₂ = {=h*(1-p/100)}·{=1-p/100} = {y} m.", "h₂ = {=h*(1-p/100)}·{=1-p/100} = {y} m.")]),
      },
    ],
  });

  // =====================================================================================
  // Aile "e12p1-kuvvet-yol" (12 | enerji | kolay, zor): kuvvet–yol grafiğinin altındaki alan ve iş–kinetik enerji (FİZ.12.2.2)
  // =====================================================================================
  const gr = (f, o) => {
    const gx = 58, gy = 30, gw = 200, gh = 126, ymin = o.ymin || 0;
    const s = f.svg(330, 206);
    s.add(f.graph({ x: gx, y: gy, w: gw, h: gh, xmax: o.xmax, ymax: o.ymax, ymin, xticks: o.xt, yticks: o.yt, xLabel: "x (m)", xLabelDx: 30, yLabel: "F (N)", pts: o.pts, fx: f.n, fy: f.n }));
    if (o.alt) s.add(H(f, 165, 198, o.alt, { cls: "mut" }));
    return s;
  };

  QB.add({
    id: "fiz12-enerji-kuvvet-yol-kolay", subject: "fizik", topic: "enerji", grade: 12, level: 1,
    aile: "e12p1-kuvvet-yol",
    unit: "J", decimals: 0,
    scenarios: [
      { // k1 hava rayı arabası: sabit sonra doğrusal azalan kuvvet
        vars: { F0: { values: [10, 20, 40] }, x1: { values: [2, 3, 4] }, dx: { values: [2, 4] }, x2: "x1 + dx", y: "F0 * x1 + F0 * dx / 2" },
        where: dist(["y", "F0 * x2", "F0 * x1", "F0 * x2 / 2", "F0 * x1 / 2 + F0 * dx"]),
        answer: "y", distractors: ["F0 * x2", "F0 * x1", "F0 * x2 / 2", "F0 * x1 / 2 + F0 * dx"],
        figure: (v, f) => gr(f, { pts: [[0, v.F0], [v.x1, v.F0], [v.x2, 0]], xmax: v.x2 * 1.2, ymax: v.F0 * 1.3, xt: [v.x1, v.x2], yt: [v.F0], alt: FC(f, "hava rayı arabası, başta durgun", "air-track glider, initially at rest", "Luftkissengleiter, anfangs in Ruhe") }),
        text: X((w) => w("Sürtünmesiz bir hava rayında durgun duran bir arabaya, ray boyunca uygulanan net kuvvet konuma göre grafikteki gibi değişiyor. Araba x = 0'dan x = {x2} m'ye geldiğinde kinetik enerjisi kaç J olur?",
          "A glider at rest on a frictionless air track is acted on by a net force along the track that varies with position as shown in the graph. What is the glider's kinetic energy, in J, when it has moved from x = 0 to x = {x2} m?",
          "Auf einen ruhenden Gleiter auf einer reibungsfreien Luftkissenbahn wirkt längs der Bahn eine Nettokraft, die sich wie im Diagramm mit dem Ort ändert. Welche Bewegungsenergie in J hat er, wenn er sich von x = 0 bis x = {x2} m bewegt hat?")),
        steps: X((w) => [
          w("Net kuvvetin işi grafiğin altındaki alandır: dikdörtgen {F0}·{x1} = {=F0*x1} J, üçgen ½·{F0}·{dx} = {=F0*dx/2} J.", "The net work is the area under the graph: rectangle {F0}·{x1} = {=F0*x1} J, triangle ½·{F0}·{dx} = {=F0*dx/2} J.", "Die Nettoarbeit ist die Fläche unter dem Graphen: Rechteck {F0}·{x1} = {=F0*x1} J, Dreieck ½·{F0}·{dx} = {=F0*dx/2} J."),
          w("İş–kinetik enerji teoremi: Ek = 0 + {=F0*x1} + {=F0*dx/2} = {y} J.", "Work–energy theorem: Ek = 0 + {=F0*x1} + {=F0*dx/2} = {y} J.", "Arbeitssatz: Ek = 0 + {=F0*x1} + {=F0*dx/2} = {y} J.")]),
      },
      { // k2 buz pistinde pak: doğrusal artan sonra sabit kuvvet
        vars: { F0: { values: [6, 10, 20, 30] }, x1: { values: [2, 4] }, dx: { values: [2, 3, 5] }, x2: "x1 + dx", y: "F0 * x1 / 2 + F0 * dx" },
        where: dist(["y", "F0 * x2", "F0 * x2 / 2", "F0 * dx", "F0 * x1 + F0 * dx / 2"]),
        answer: "y", distractors: ["F0 * x2", "F0 * x2 / 2", "F0 * dx", "F0 * x1 + F0 * dx / 2"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.x1, v.F0], [v.x2, v.F0]], xmax: v.x2 * 1.2, ymax: v.F0 * 1.3, xt: [v.x1, v.x2], yt: [v.F0], alt: FC(f, "buz pistinde hokey pakı, başta durgun", "hockey puck on ice, initially at rest", "Eishockeypuck auf Eis, anfangs in Ruhe") }),
        text: X((w) => w("Buz pistinde durgun duran bir hokey pakına, bir robot kol yatay ve hareket doğrultusunda bir kuvvet uyguluyor; kuvvetin konuma göre değişimi grafikte verilmiştir. Sürtünme ihmal edildiğine göre pak x = {x2} m'ye geldiğinde kinetik enerjisi kaç J'dür?",
          "A robot arm pushes a hockey puck, initially at rest on ice, with a horizontal force along its motion; the graph shows how the force varies with position. Ignoring friction, what is the puck's kinetic energy, in J, when it reaches x = {x2} m?",
          "Ein Roboterarm schiebt einen anfangs ruhenden Puck auf dem Eis mit einer waagerechten Kraft in Bewegungsrichtung; das Diagramm zeigt die Kraft in Abhängigkeit vom Ort. Welche Bewegungsenergie in J hat der Puck bei x = {x2} m, wenn Reibung vernachlässigt wird?")),
        steps: X((w) => [
          w("Alan: üçgen ½·{F0}·{x1} = {=F0*x1/2} J ve dikdörtgen {F0}·{dx} = {=F0*dx} J.", "Area: triangle ½·{F0}·{x1} = {=F0*x1/2} J and rectangle {F0}·{dx} = {=F0*dx} J.", "Fläche: Dreieck ½·{F0}·{x1} = {=F0*x1/2} J und Rechteck {F0}·{dx} = {=F0*dx} J."),
          w("Ek = {=F0*x1/2} + {=F0*dx} = {y} J.", "Ek = {=F0*x1/2} + {=F0*dx} = {y} J.", "Ek = {=F0*x1/2} + {=F0*dx} = {y} J.")]),
      },
      { // k3 oyuncak tren: iki farklı sabit kuvvet
        vars: { F1: { values: [20, 30, 40] }, F2: { values: [10, 15] }, x1: { values: [2, 3, 5] }, dx: { values: [2, 4] }, x2: "x1 + dx", y: "F1 * x1 + F2 * dx" },
        where: dist(["y", "(F1 + F2) * x2", "F1 * x2", "(F1 + F2) * x2 / 2", "F1 * x1 - F2 * dx"]),
        answer: "y", distractors: ["(F1 + F2) * x2", "F1 * x2", "(F1 + F2) * x2 / 2", "F1 * x1 - F2 * dx"],
        figure: (v, f) => gr(f, { pts: [[0, v.F1], [v.x1, v.F1], [v.x1, v.F2], [v.x2, v.F2]], xmax: v.x2 * 1.2, ymax: v.F1 * 1.3, xt: [v.x1, v.x2], yt: [v.F2, v.F1], alt: FC(f, "oyuncak tren, başta durgun", "toy train, initially at rest", "Spielzeugzug, anfangs in Ruhe") }),
        text: X((w) => w("Düz bir rayda durgun duran oyuncak bir trene etki eden net kuvvet, motorun vites değiştirmesi nedeniyle grafikteki gibi iki farklı sabit değer alıyor. Tren x = {x2} m'ye geldiğinde kinetik enerjisi kaç J olur?",
          "The net force on a toy train starting from rest on a straight track takes two different constant values, as in the graph, because its motor changes gear. What is the train's kinetic energy, in J, when it reaches x = {x2} m?",
          "Die Nettokraft auf einen anfangs ruhenden Spielzeugzug auf gerader Schiene nimmt wegen eines Gangwechsels des Motors wie im Diagramm zwei verschiedene konstante Werte an. Welche Bewegungsenergie in J hat der Zug bei x = {x2} m?")),
        steps: X((w) => [
          w("İlk bölümün işi: {F1}·{x1} = {=F1*x1} J; ikinci bölümün işi: {F2}·{dx} = {=F2*dx} J.", "Work in the first part: {F1}·{x1} = {=F1*x1} J; in the second part: {F2}·{dx} = {=F2*dx} J.", "Arbeit im ersten Teil: {F1}·{x1} = {=F1*x1} J; im zweiten Teil: {F2}·{dx} = {=F2*dx} J."),
          w("Ek = {=F1*x1} + {=F2*dx} = {y} J.", "Ek = {=F1*x1} + {=F2*dx} = {y} J.", "Ek = {=F1*x1} + {=F2*dx} = {y} J.")]),
      },
      { // k4 depo robotu: üçgen kuvvet darbesi
        vars: { F0: { values: [10, 20, 50] }, x1: { values: [2, 3, 4] }, x2: { values: [6, 8, 10] }, y: "F0 * x2 / 2" },
        where: ["x2 > x1 + 1", ...dist(["y", "F0 * x2", "F0 * x1 / 2", "F0 * x1", "F0 * (x2 - x1) / 2"])],
        answer: "y", distractors: ["F0 * x2", "F0 * x1 / 2", "F0 * x1", "F0 * (x2 - x1) / 2"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.x1, v.F0], [v.x2, 0]], xmax: v.x2 * 1.2, ymax: v.F0 * 1.3, xt: [v.x1, v.x2], yt: [v.F0], alt: FC(f, "depo robotu, başta durgun", "warehouse robot, initially at rest", "Lagerroboter, anfangs in Ruhe") }),
        text: X((w) => w("Bir depoda durgun duran tekerlekli bir robot, motor kuvvetini önce artırıp sonra azaltarak hareket ediyor; robota etki eden net kuvvetin konuma göre değişimi grafikteki gibidir. Robot x = {x2} m'ye geldiğinde kinetik enerjisi kaç J'dür?",
          "A wheeled robot at rest in a warehouse starts moving as its motor force first rises and then falls; the net force on it varies with position as in the graph. What is the robot's kinetic energy, in J, when it reaches x = {x2} m?",
          "Ein ruhender Radroboter in einem Lager fährt los, wobei seine Motorkraft erst steigt und dann sinkt; die Nettokraft auf ihn hängt wie im Diagramm vom Ort ab. Welche Bewegungsenergie in J hat er bei x = {x2} m?")),
        steps: X((w) => [
          w("Grafiğin altındaki alan, tabanı {x2} m ve yüksekliği {F0} N olan bir üçgendir.", "The area under the graph is a triangle with base {x2} m and height {F0} N.", "Die Fläche unter dem Graphen ist ein Dreieck mit Grundseite {x2} m und Höhe {F0} N."),
          w("Ek = ½·{x2}·{F0} = {y} J.", "Ek = ½·{x2}·{F0} = {y} J.", "Ek = ½·{x2}·{F0} = {y} J.")]),
      },
      { // k5 kızak: önce itilir, sonra ters yönde kuvvet
        vars: { F1: { values: [20, 30, 40] }, F2: { values: [10, 20] }, x1: { values: [3, 4, 5] }, dx: { values: [1, 2, 3] }, x2: "x1 + dx", y: "F1 * x1 - F2 * dx" },
        where: ["y > 0", ...dist(["y", "F1 * x1 + F2 * dx", "F1 * x1", "(F1 - F2) * x2", "F2 * dx"])],
        answer: "y", distractors: ["F1 * x1 + F2 * dx", "F1 * x1", "(F1 - F2) * x2", "F2 * dx"],
        figure: (v, f) => gr(f, { pts: [[0, v.F1], [v.x1, v.F1], [v.x1, -v.F2], [v.x2, -v.F2]], xmax: v.x2 * 1.2, ymax: v.F1 * 1.3, ymin: -v.F2 * 1.6, xt: [v.x1, v.x2], yt: [-v.F2, v.F1], alt: FC(f, "kar kızağı, başta durgun", "snow sled, initially at rest", "Schneeschlitten, anfangs in Ruhe") }),
        text: X((w) => w("Düz ve sürtünmesiz kabul edilen buzlu bir yüzeyde durgun duran bir kızağa etki eden net kuvvet grafikteki gibidir: önce hareket yönünde, sonra ters yönde. Kızak x = {x2} m'ye geldiğinde kinetik enerjisi kaç J'dür?",
          "The net force on a sled at rest on flat ice, taken as frictionless, is shown in the graph: first along the motion, then opposite to it. What is the sled's kinetic energy, in J, when it reaches x = {x2} m?",
          "Die Nettokraft auf einen ruhenden Schlitten auf ebenem, als reibungsfrei angenommenem Eis zeigt das Diagramm: erst in Bewegungsrichtung, dann entgegengesetzt. Welche Bewegungsenergie in J hat der Schlitten bei x = {x2} m?")),
        steps: X((w) => [
          w("Eksenin üstündeki alan pozitif iştir: {F1}·{x1} = {=F1*x1} J; altındaki alan negatif iştir: −{F2}·{dx} = −{=F2*dx} J.", "Area above the axis is positive work: {F1}·{x1} = {=F1*x1} J; area below is negative work: −{F2}·{dx} = −{=F2*dx} J.", "Fläche über der Achse ist positive Arbeit: {F1}·{x1} = {=F1*x1} J; darunter negative Arbeit: −{F2}·{dx} = −{=F2*dx} J."),
          w("Ek = {=F1*x1} − {=F2*dx} = {y} J.", "Ek = {=F1*x1} − {=F2*dx} = {y} J.", "Ek = {=F1*x1} − {=F2*dx} = {y} J.")]),
      },
    ],
  });

  QB.add({
    id: "fiz12-enerji-kuvvet-yol-hiz-zor", subject: "fizik", topic: "enerji", grade: 12, level: 3,
    aile: "e12p1-kuvvet-yol",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 deney arabası: üçgen kuvvet, son hız
        vars: { m: { values: [2, 4, 5, 8] }, F0: { values: [10, 20, 40, 50] }, x1: { values: [2, 3] }, x2: { values: [4, 5, 6, 8] }, y: "sqrt(F0 * x2 / m)" },
        where: ["x2 > x1 + 1", isInt("y", 1), ...dist(["y", "F0 * x2 / (2 * m)", "sqrt(2 * F0 * x2 / m)", "sqrt(F0 * x1 / m)", "sqrt(F0 * x2 / (2 * m))"], 1)],
        answer: "y", distractors: ["F0 * x2 / (2 * m)", "sqrt(2 * F0 * x2 / m)", "sqrt(F0 * x1 / m)", "sqrt(F0 * x2 / (2 * m))"],
        figure: (v, f) => gr(f, { pts: [[0, 0], [v.x1, v.F0], [v.x2, 0]], xmax: v.x2 * 1.2, ymax: v.F0 * 1.3, xt: [v.x1, v.x2], yt: [v.F0], alt: FC(f, "deney arabası " + v.m + " kg, başta durgun", "lab cart " + v.m + " kg, initially at rest", "Versuchswagen " + v.m + " kg, anfangs in Ruhe") }),
        text: X((w) => w("Kütlesi {m} kg olan bir deney arabası sürtünmesiz yatay bir rayda durgun hâldeyken, bir kuvvet sensörüyle ölçülen net kuvvet grafikteki gibi değişiyor. Arabanın x = {x2} m'deki hızı kaç m/s'dir?",
          "A {m} kg lab cart is at rest on a frictionless level track when a net force, measured with a force sensor, acts on it as shown in the graph. What is the cart's speed at x = {x2} m, in m/s?",
          "Ein Versuchswagen der Masse {m} kg ruht auf einer reibungsfreien waagerechten Schiene, als eine mit einem Kraftsensor gemessene Nettokraft wie im Diagramm auf ihn wirkt. Wie groß ist seine Geschwindigkeit bei x = {x2} m in m/s?")),
        steps: X((w) => [
          w("Net iş = üçgenin alanı: ½·{x2}·{F0} = {=F0*x2/2} J.", "Net work = area of the triangle: ½·{x2}·{F0} = {=F0*x2/2} J.", "Nettoarbeit = Dreiecksfläche: ½·{x2}·{F0} = {=F0*x2/2} J."),
          w("½·m·v² = {=F0*x2/2} ⇒ v = √(2·{=F0*x2/2}/{m}) = {y} m/s.", "½·m·v² = {=F0*x2/2} ⇒ v = √(2·{=F0*x2/2}/{m}) = {y} m/s.", "½·m·v² = {=F0*x2/2} ⇒ v = √(2·{=F0*x2/2}/{m}) = {y} m/s.")]),
      },
      { // k2 kargo robotu ilk hızla: iki basamaklı kuvvet
        vars: { m: { values: [2, 4, 5] }, v0: { values: [2, 3, 4] }, F1: { values: [10, 20, 30] }, F2: { values: [10, 20, 40] }, x1: { values: [2, 3] }, dx: { values: [2, 4] }, x2: "x1 + dx", y: "sqrt(v0 * v0 + 2 * (F1 * x1 + F2 * dx) / m)" },
        where: ["F1 != F2", isInt("y", 1), ...dist(["y", "sqrt(2 * (F1 * x1 + F2 * dx) / m)", "v0 + sqrt(2 * (F1 * x1 + F2 * dx) / m)", "sqrt(v0 * v0 + (F1 * x1 + F2 * dx) / m)", "sqrt(v0 * v0 + 2 * (F1 + F2) * x2 / m)"], 1)],
        answer: "y", distractors: ["sqrt(2 * (F1 * x1 + F2 * dx) / m)", "v0 + sqrt(2 * (F1 * x1 + F2 * dx) / m)", "sqrt(v0 * v0 + (F1 * x1 + F2 * dx) / m)", "sqrt(v0 * v0 + 2 * (F1 + F2) * x2 / m)"],
        figure: (v, f) => gr(f, { pts: [[0, v.F1], [v.x1, v.F1], [v.x1, v.F2], [v.x2, v.F2]], xmax: v.x2 * 1.2, ymax: Math.max(v.F1, v.F2) * 1.3, xt: [v.x1, v.x2], yt: [Math.min(v.F1, v.F2), Math.max(v.F1, v.F2)], alt: FC(f, "kargo robotu " + v.m + " kg, x = 0'da " + v.v0 + " m/s", "cargo robot " + v.m + " kg, " + v.v0 + " m/s at x = 0", "Transportroboter " + v.m + " kg, bei x = 0 " + v.v0 + " m/s") }),
        text: X((w) => w("Kütlesi {m} kg olan bir kargo robotu x = 0 noktasından {v0} m/s hızla geçerken, hareket yönünde etki eden net kuvvet grafikteki gibi değişiyor. Robotun x = {x2} m'deki hızı kaç m/s'dir?",
          "A {m} kg cargo robot passes x = 0 at {v0} m/s, and from there the net force along its motion varies as shown in the graph. What is the robot's speed at x = {x2} m, in m/s?",
          "Ein Transportroboter der Masse {m} kg passiert x = 0 mit {v0} m/s; ab dort ändert sich die Nettokraft in Bewegungsrichtung wie im Diagramm. Wie groß ist seine Geschwindigkeit bei x = {x2} m in m/s?")),
        steps: X((w) => [
          w("Net iş: {F1}·{x1} + {F2}·{dx} = {=F1*x1+F2*dx} J.", "Net work: {F1}·{x1} + {F2}·{dx} = {=F1*x1+F2*dx} J.", "Nettoarbeit: {F1}·{x1} + {F2}·{dx} = {=F1*x1+F2*dx} J."),
          w("Son kinetik enerji: ½·{m}·{v0}² + {=F1*x1+F2*dx} = {=m*v0*v0/2+F1*x1+F2*dx} J.", "Final kinetic energy: ½·{m}·{v0}² + {=F1*x1+F2*dx} = {=m*v0*v0/2+F1*x1+F2*dx} J.", "Bewegungsenergie am Ende: ½·{m}·{v0}² + {=F1*x1+F2*dx} = {=m*v0*v0/2+F1*x1+F2*dx} J."),
          w("v = √(2·{=m*v0*v0/2+F1*x1+F2*dx}/{m}) = {y} m/s.", "v = √(2·{=m*v0*v0/2+F1*x1+F2*dx}/{m}) = {y} m/s.", "v = √(2·{=m*v0*v0/2+F1*x1+F2*dx}/{m}) = {y} m/s.")]),
      },
      { // k3 sandık pürüzlü zeminde: uygulanan kuvvet grafikte, sürtünme ayrıca verilir
        vars: { m: { values: [2, 4, 5] }, F0: { values: [20, 30, 40] }, fs: { values: [4, 5, 10] }, x1: { values: [2, 4] }, dx: { values: [2, 4, 6] }, x2: "x1 + dx", W: "F0 * x1 + F0 * dx / 2 - fs * x2", y: "sqrt(2 * W / m)" },
        where: ["fs < F0", "W > 1", isInt("y", 1), ...dist(["y", "sqrt(2 * (F0 * x1 + F0 * dx / 2) / m)", "sqrt(2 * (F0 * x1 + F0 * dx / 2 - fs * x1) / m)", "sqrt((F0 * x1 + F0 * dx / 2 - fs * x2) / m)", "sqrt(2 * (F0 * x2 - fs * x2) / m)"], 1)],
        answer: "y", distractors: ["sqrt(2 * (F0 * x1 + F0 * dx / 2) / m)", "sqrt(2 * (F0 * x1 + F0 * dx / 2 - fs * x1) / m)", "sqrt((F0 * x1 + F0 * dx / 2 - fs * x2) / m)", "sqrt(2 * (F0 * x2 - fs * x2) / m)"],
        figure: (v, f) => gr(f, { pts: [[0, v.F0], [v.x1, v.F0], [v.x2, 0]], xmax: v.x2 * 1.2, ymax: v.F0 * 1.3, xt: [v.x1, v.x2], yt: [v.F0], alt: FC(f, "uygulanan kuvvet; sandık " + v.m + " kg, sürtünme " + v.fs + " N", "applied force; crate " + v.m + " kg, friction " + v.fs + " N", "angreifende Kraft; Kiste " + v.m + " kg, Reibung " + v.fs + " N") }),
        text: X((w) => w("Pürüzlü yatay zeminde durgun duran {m} kg kütleli bir sandığa yatay ve hareket yönünde bir kuvvet uygulanıyor; uygulanan kuvvetin konuma göre değişimi grafikteki gibidir. Sandığa hareket boyunca {fs} N'luk sabit sürtünme kuvveti etki ediyor. Sandığın x = {x2} m'deki hızı kaç m/s'dir?",
          "A horizontal force along the motion is applied to a {m} kg crate at rest on a rough level floor; the graph shows how the applied force varies with position. A constant friction force of {fs} N acts on the crate throughout the motion. What is the crate's speed at x = {x2} m, in m/s?",
          "Auf eine ruhende Kiste der Masse {m} kg auf rauem, waagerechtem Boden wirkt eine waagerechte Kraft in Bewegungsrichtung; das Diagramm zeigt diese Kraft in Abhängigkeit vom Ort. Während der ganzen Bewegung wirkt eine konstante Reibungskraft von {fs} N. Wie groß ist die Geschwindigkeit der Kiste bei x = {x2} m in m/s?")),
        steps: X((w) => [
          w("Uygulanan kuvvetin işi (alan): {F0}·{x1} + ½·{F0}·{dx} = {=F0*x1+F0*dx/2} J.", "Work of the applied force (area): {F0}·{x1} + ½·{F0}·{dx} = {=F0*x1+F0*dx/2} J.", "Arbeit der angreifenden Kraft (Fläche): {F0}·{x1} + ½·{F0}·{dx} = {=F0*x1+F0*dx/2} J."),
          w("Sürtünmenin işi: −{fs}·{x2} = −{=fs*x2} J. Net iş: {W} J.", "Work of friction: −{fs}·{x2} = −{=fs*x2} J. Net work: {W} J.", "Reibungsarbeit: −{fs}·{x2} = −{=fs*x2} J. Nettoarbeit: {W} J."),
          w("½·m·v² = {W} ⇒ v = √(2·{W}/{m}) = {y} m/s.", "½·m·v² = {W} ⇒ v = √(2·{W}/{m}) = {y} m/s.", "½·m·v² = {W} ⇒ v = √(2·{W}/{m}) = {y} m/s.")]),
      },
      { // k4 lastik bantla çekilen buz arabası: azalan ve yön değiştiren kuvvet, en büyük hız
        vars: { m: { values: [1, 2, 4, 5] }, F0: { values: [10, 20, 40, 50] }, x1: { values: [2, 4, 5] }, y: "sqrt(F0 * x1 / m)" },
        where: [isInt("y", 1), ...dist(["y", "sqrt(2 * F0 * x1 / m)", "sqrt(F0 * x1 / (2 * m))", "F0 * x1 / m", "sqrt(4 * F0 * x1 / m)"], 1)],
        answer: "y", distractors: ["sqrt(2 * F0 * x1 / m)", "sqrt(F0 * x1 / (2 * m))", "F0 * x1 / m", "sqrt(4 * F0 * x1 / m)"],
        figure: (v, f) => gr(f, { pts: [[0, v.F0], [v.x1, 0], [1.5 * v.x1, -v.F0 / 2]], xmax: v.x1 * 1.7, ymax: v.F0 * 1.3, ymin: -v.F0 * 0.8, xt: [v.x1, 1.5 * v.x1], yt: [-v.F0 / 2, v.F0], alt: FC(f, "buz üstünde araba " + v.m + " kg, başta durgun", "cart on ice " + v.m + " kg, initially at rest", "Wagen auf Eis " + v.m + " kg, anfangs in Ruhe") }),
        text: X((w) => w("Kütlesi {m} kg olan küçük bir araba buz üstünde durgun hâldeyken gerilmiş lastik bantlarla çekiliyor. Arabaya etki eden net kuvvet konuma göre grafikteki gibi doğrusal azalıyor ve x = {x1} m'den sonra yön değiştiriyor. Sürtünme ihmal edildiğine göre arabanın ulaştığı en büyük hız kaç m/s'dir?",
          "A {m} kg small cart at rest on ice is pulled by stretched rubber bands. The net force on it decreases linearly with position as in the graph and reverses direction after x = {x1} m. Ignoring friction, what is the greatest speed the cart reaches, in m/s?",
          "Ein kleiner Wagen der Masse {m} kg ruht auf Eis und wird von gespannten Gummibändern gezogen. Die Nettokraft auf ihn nimmt wie im Diagramm linear mit dem Ort ab und kehrt sich nach x = {x1} m um. Welche größte Geschwindigkeit in m/s erreicht der Wagen, wenn Reibung vernachlässigt wird?")),
        steps: X((w) => [
          w("Net kuvvet hareket yönündeyken araba hızlanır, ters yöndeyken yavaşlar; en büyük hız F = 0 olan x = {x1} m'dedir.", "The cart speeds up while the net force points along the motion and slows down when it reverses; the greatest speed is at x = {x1} m, where F = 0.", "Der Wagen wird schneller, solange die Nettokraft in Bewegungsrichtung zeigt, danach langsamer; die größte Geschwindigkeit liegt bei x = {x1} m, wo F = 0 ist."),
          w("O noktaya kadar net iş: ½·{x1}·{F0} = {=F0*x1/2} J.", "Net work up to that point: ½·{x1}·{F0} = {=F0*x1/2} J.", "Nettoarbeit bis dorthin: ½·{x1}·{F0} = {=F0*x1/2} J."),
          w("½·m·v² = {=F0*x1/2} ⇒ v = √(2·{=F0*x1/2}/{m}) = {y} m/s.", "½·m·v² = {=F0*x1/2} ⇒ v = √(2·{=F0*x1/2}/{m}) = {y} m/s.", "½·m·v² = {=F0*x1/2} ⇒ v = √(2·{=F0*x1/2}/{m}) = {y} m/s.")]),
      },
      { // k5 raylı roket kızağı: itme sonra sabit fren; durduğu konum (m)
        vars: { m: { values: [100, 200, 500] }, F0: { values: [200, 300, 400] }, x1: { values: [2, 3, 4] }, F1: { values: [100, 150, 250, 400] }, y: "x1 + F0 * x1 / F1" },
        where: [isInt("y", 1), ...dist(["y", "F0 * x1 / F1", "x1 + F1 * x1 / F0", "2 * x1", "x1 + F0 / F1"], 1)],
        answer: "y", unit: "m", distractors: ["F0 * x1 / F1", "x1 + F1 * x1 / F0", "2 * x1", "x1 + F0 / F1"],
        figure: (v, f) => { const X2 = (v.x1 + (v.F0 * v.x1) / v.F1) * 1.15; return gr(f, { pts: [[0, v.F0], [v.x1, v.F0], [v.x1, -v.F1], [X2, -v.F1]], xmax: X2 * 1.1, ymax: v.F0 * 1.3, ymin: -v.F1 * 1.5, xt: [v.x1], yt: [-v.F1, v.F0], alt: FC(f, "roket kızağı " + v.m + " kg, başta durgun", "rocket sled " + v.m + " kg, initially at rest", "Raketenschlitten " + v.m + " kg, anfangs in Ruhe") }); },
        text: X((w) => w("Kütlesi {m} kg olan raylı bir test kızağı durgun hâldeyken roket motoru çalıştırılıyor. Kızağa etki eden net kuvvet grafikteki gibidir: x = {x1} m'de motor susar ve fren sistemi devreye girerek kızak durana kadar {F1} N'luk sabit bir kuvvetle yavaşlatır. Kızak x = 0'dan kaç m ötede durur?",
          "The rocket motor of a {m} kg test sled on rails is started with the sled at rest. The net force on the sled is shown in the graph: at x = {x1} m the motor cuts out and the brakes slow the sled with a constant {F1} N force until it stops. How far from x = 0, in m, does the sled stop?",
          "Der Raketenmotor eines ruhenden Testschlittens der Masse {m} kg auf Schienen wird gezündet. Die Nettokraft auf den Schlitten zeigt das Diagramm: Bei x = {x1} m schaltet der Motor ab, und die Bremsen verzögern den Schlitten mit konstant {F1} N, bis er steht. Wie weit von x = 0 in m kommt er zum Stehen?")),
        steps: X((w) => [
          w("Motorun yaptığı iş: {F0}·{x1} = {=F0*x1} J; bu kadar kinetik enerji kazanılır.", "Work done by the motor: {F0}·{x1} = {=F0*x1} J; that much kinetic energy is gained.", "Arbeit des Motors: {F0}·{x1} = {=F0*x1} J; so viel Bewegungsenergie wird gewonnen."),
          w("Fren bu enerjiyi sıfırlar: {F1}·s = {=F0*x1} ⇒ s = {=F0*x1/F1} m.", "The brakes remove this energy: {F1}·s = {=F0*x1} ⇒ s = {=F0*x1/F1} m.", "Die Bremsen nehmen diese Energie weg: {F1}·s = {=F0*x1} ⇒ s = {=F0*x1/F1} m."),
          w("Durma konumu: {x1} + {=F0*x1/F1} = {y} m (grafikte toplam alan sıfır olur).", "Stopping position: {x1} + {=F0*x1/F1} = {y} m (total area under the graph is zero).", "Halteposition: {x1} + {=F0*x1/F1} = {y} m (Gesamtfläche unter dem Graphen ist null).")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
