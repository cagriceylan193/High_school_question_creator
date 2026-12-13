// FİZİK · atış (11. sınıf, Maarif 11 · FİZ.11.1.3) — K14 aile-37 (#63): 1 açık uçlu kalıp.
//   Eğik atış; iniş seviyesi atış seviyesiyle aynı, ondan alçak ya da yüksek: tepeye çıkış süresi, en büyük yükselme,
//   uçuş süresi, yatay uzaklık; bileşenlerin uçuş süresine etkisi ve “tepe noktasında hız sıfırdır” yanılgısı.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile37.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC, L3 } = QB.ORTAK;

  // ---- şekil: yörünge yatay ve düşeyde AYNI ölçekle (m → px); atış noktası (0, h0), iniş seviyesi y = 0 ----
  // İlk hızın bileşenleri sağ üstte ayrı bir küçük çizimde (v₀) gösterilir; yörünge o bölgeye girerse şekil aşağı kaydırılır.
  // o: x0 (atış noktasının px konumu), sahne(f, s, P, v) kurguya özel zemin/nesne, hiz: "dikey" → yalnız düşey bileşen, ust: sol üst not
  function atisFig(f, v, o) {
    const W = 340, x0 = o.x0 || 70, alt = o.alt || 40;
    const T = (v.vy + Math.sqrt(v.vy * v.vy + 2 * v.g * v.h0)) / v.g, Xm = v.vx * T, Hm = v.vy * v.vy / (2 * v.g);
    const ymin = Math.min(0, v.h0), ymax = v.h0 + Hm;
    const k = Math.min((W - x0 - 24) / Xm, 130 / (ymax - ymin));
    const yol = [];
    for (let i = 0; i <= 60; i++) { const t = T * i / 60; yol.push([x0 + k * v.vx * t, k * (ymax - (v.h0 + v.vy * t - v.g * t * t / 2))]); } // y: tepeden aşağı px
    const ix = W - 128;
    let ust = 26;
    for (const [x, y] of yol) if (x > ix - 12 && ust + y < 84) ust = 84 - y;
    if (ust + k * ymax < 96) ust = 96 - k * ymax;                    // iniş seviyesi (teras üstü) v₀ çiziminin altında kalsın
    const yb = ust + k * (ymax - ymin), H = Math.round(yb + alt);
    const px = (x) => x0 + k * x, py = (y) => yb - k * (y - ymin);
    const P = { px, py, k, T, Xm, W, H, yb, x0 };
    const s = f.svg(W, H);
    o.sahne(f, s, P, v);
    s.add(f.polyline(yol.map(([x, y]) => [x, ust + y]), "dash"), f.dot(px(0), py(v.h0), 3.5));
    // ilk hız bileşenleri (ayrı ölçek)
    const ox = ix + 16, oy = 70, m = Math.max(v.vx, v.vy), L = (u) => Math.max(18, 42 * u / m);
    s.add(f.dot(ox, oy, 3), f.text(ox - 8, oy + 4, "v₀", { a: "end", halo: true }));
    if (o.hiz !== "dikey") s.add(f.arrow(ox, oy, ox + L(v.vx), oy, "acc", 8), f.text(ox + L(v.vx) + 5, oy + 4, f.n(v.vx) + " m/s", { a: "start", halo: true, size: 11 }));
    s.add(f.arrow(ox, oy, ox, oy - L(v.vy), "acc", 8), f.text(ox + 6, oy - L(v.vy) + 8, f.n(v.vy) + " m/s", { a: "start", halo: true, size: 11 }));
    s.add(f.dimH(px(0), px(Xm), Math.max(py(0), py(v.h0)) + (o.dy || 16), "x = ?", true, true));
    if (o.ust) s.add(f.text(14, 16, o.ust, { a: "start", halo: true }));
    return s;
  }

  const sahneDuz = (f, s, P) => { s.add(f.zemin("cimen", 14, P.W - 14, P.py(0)), f.kisi(P.px(0) - 22, P.py(0), 40, 1)); };
  const sahneUcurum = (f, s, P, v) => {
    const yu = P.py(v.h0), yd = P.py(0);
    s.add(f.rect(14, yu, P.px(0) - 14 + 4, yd - yu + 8, "liq2"), f.line(14, yu, P.px(0) + 4, yu), f.line(P.px(0) + 4, yu, P.px(0) + 4, yd + 8));
    s.add(f.rect(P.px(0) + 4, yd, P.W - 18 - P.px(0), 8 + 26, "liq"), f.line(P.px(0) + 4, yd, P.W - 14, yd, "liq-edge"));
    s.add(f.kisi(P.px(0) - 22, yu, 38, 1), f.dimV(P.px(0) - 40, yu, yd, f.n(v.h0) + " m", true, true));
  };
  const sahneTeras = (f, s, P, v) => {
    const t1 = (v.vy - Math.sqrt(v.vy * v.vy + 2 * v.g * v.h0)) / v.g, xe = P.px(v.vx * (t1 + P.T) / 2);
    const ya = P.py(v.h0), yt = P.py(0);
    s.add(f.ground(14, P.W - 14, ya), f.rect(xe, yt, P.W - 14 - xe, ya - yt, "liq2"), f.polyline([[xe, ya], [xe, yt], [P.W - 14, yt]], "ln"));
    s.add(f.kisi(P.px(0) - 22, ya, 38, 1), f.dimV(P.W - 24, yt, ya, f.n(-v.h0) + " m", true, true));
  };
  const sahneKamyonet = (f, s, P, v) => {
    // tekerlek yarıçapı 0,35 m, kasa tabanı 0,9 m, kasa kenarı 1,3 m, kabin tavanı 1,8 m; atış noktası kasanın üstünde
    const k = P.k, yr = P.py(0), xb = P.px(0), Y = (y) => yr - y * k, r = 0.35 * k;
    s.add(f.zemin("beton", 14, P.W - 14, yr));
    s.add(f.rect(xb - 2.4 * k, Y(1.3), 2.8 * k, 0.6 * k, "obj"), f.rect(xb + 0.4 * k, Y(1.8), 1.5 * k, 1.1 * k, "obj", 3));
    s.add(f.circle(xb - 1.6 * k, yr - r, r, "obj"), f.circle(xb + 1.2 * k, yr - r, r, "obj"));
    const h = (v.h0 - 0.9) / 0.68;                                   // elin atış noktasında olduğu boy (m)
    s.add(f.kisi(xb - 0.35 * h * k, Y(0.9), h * k, 1));
    const ox = xb + 1.9 * k + 6, oy = Y(1.25);
    s.add(f.arrow(ox, oy, ox + 40, oy, "acc", 8), f.text(ox + 46, oy + 4, f.n(v.vx) + " m/s", { a: "start", halo: true, size: 11 }));
    s.add(f.dimV(xb - 2.4 * k - 12, yr, P.py(v.h0), f.n(v.h0) + " m", true, true));
  };
  const sahneAy = (f, s, P) => {
    const y = P.py(0);
    s.add(f.ground(14, P.W - 14, y), f.path(`M ${P.W - 120} ${y} q 14 -7 28 0`, "ln"), f.path(`M ${P.W - 70} ${y} q 9 -5 18 0`, "ln"));
    s.add(f.kisi(P.px(0) - 22, y, 40, 1), f.circle(P.px(0) - 22, y - 36, 7, "ln"));
  };

  QB.add({
    id: "yazili-atis-egik-yukseklik-farki", subject: "fizik", topic: "atis", grade: 11, level: 2,
    aile: "atis-egik-yukseklik-farki", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.1.3",
    parts: [
      { kind: "number", points: 2, unit: "s", answer: "tt", decimals: 2,
        text: L3("Cisim atıldıktan kaç s sonra yörüngesinin tepe noktasına ulaşır?", "How many seconds after the launch does the body reach the top of its path?", "Wie viele Sekunden nach dem Abwurf erreicht der Körper den höchsten Punkt seiner Bahn?"),
        partial: [{ points: 1, text: L3("Tepe noktasında düşey hızın sıfır olduğunu kullanır.", "Uses the fact that the vertical velocity is zero at the top.", "Nutzt, dass die vertikale Geschwindigkeit am höchsten Punkt null ist.") }],
        solution: L3("Tepede v<sub>y</sub> = 0: v<sub>0y</sub> − g·t = 0 → t = {vy} / {g} = {tt:2} s", "At the top v<sub>y</sub> = 0: v<sub>0y</sub> − g·t = 0 → t = {vy} / {g} = {tt:2} s", "Am höchsten Punkt v<sub>y</sub> = 0: v<sub>0y</sub> − g·t = 0 → t = {vy} / {g} = {tt:2} s") },
      { kind: "number", points: 2, unit: "m", answer: "Hm", decimals: 2,
        text: L3("Cisim atıldığı noktadan en çok kaç m yukarı çıkar?", "What is the greatest height the body rises above the launch point, in m?", "Wie viele Meter steigt der Körper höchstens über den Abwurfpunkt?"),
        partial: [{ points: 1, text: L3("h = v<sub>0y</sub>² / (2g) ya da h = v<sub>0y</sub>·t − ½·g·t² yazar.", "Writes h = v<sub>0y</sub>² / (2g) or h = v<sub>0y</sub>·t − ½·g·t².", "Schreibt h = v<sub>0y</sub>² / (2g) oder h = v<sub>0y</sub>·t − ½·g·t².") }],
        solution: L3("h = v<sub>0y</sub>² / (2g) = {vy}² / (2 · {g}) = {Hm:2} m", "h = v<sub>0y</sub>² / (2g) = {vy}² / (2 · {g}) = {Hm:2} m", "h = v<sub>0y</sub>² / (2g) = {vy}² / (2 · {g}) = {Hm:2} m") },
      { kind: "number", points: 3, unit: "s", answer: "T", decimals: 2,
        text: L3("Cismin uçuş süresi kaç s'dir?", "What is the time of flight of the body, in s?", "Wie lange dauert der Flug des Körpers, in s?"),
        partial: [{ points: 1, text: L3("Düşey konumu y = h<sub>0</sub> + v<sub>0y</sub>·t − ½·g·t² ile yazar.", "Writes the vertical position as y = h<sub>0</sub> + v<sub>0y</sub>·t − ½·g·t².", "Schreibt die Höhe als y = h<sub>0</sub> + v<sub>0y</sub>·t − ½·g·t².") }, { points: 1, text: L3("İniş seviyesinde y = 0 koşulunu kurar ve büyük kökü seçer.", "Sets y = 0 at the landing level and chooses the larger root.", "Setzt y = 0 auf der Landehöhe und wählt die größere Lösung.") }],
        solution: L3("Atış noktası iniş seviyesinden {h0} m yukarıda (eksi: aşağıda): 0 = {h0} + {vy}·t − ½·{g}·t² → t = (v<sub>0y</sub> + √(v<sub>0y</sub>² + 2g·h<sub>0</sub>)) / g = {T:2} s",
          "The launch point is {h0} m above the landing level (negative: below): 0 = {h0} + {vy}·t − ½·{g}·t² → t = (v<sub>0y</sub> + √(v<sub>0y</sub>² + 2g·h<sub>0</sub>)) / g = {T:2} s",
          "Der Abwurfpunkt liegt {h0} m über der Landehöhe (negativ: darunter): 0 = {h0} + {vy}·t − ½·{g}·t² → t = (v<sub>0y</sub> + √(v<sub>0y</sub>² + 2g·h<sub>0</sub>)) / g = {T:2} s") },
      { kind: "number", points: 2, unit: "m", answer: "xm", decimals: 2,
        text: L3("Cisim, atıldığı noktadan yatayda kaç m uzağa düşer?", "How far horizontally from the launch point does the body land, in m?", "Wie weit vom Abwurfpunkt entfernt (waagerecht) landet der Körper, in m?"),
        partial: [{ points: 1, text: L3("Yatayda hızın sabit kaldığını kullanır (x = v<sub>x</sub>·t).", "Uses the constant horizontal velocity (x = v<sub>x</sub>·t).", "Nutzt die konstante waagerechte Geschwindigkeit (x = v<sub>x</sub>·t).") }],
        solution: L3("x = v<sub>x</sub>·t = {vx} · {T:2} = {xm:2} m", "x = v<sub>x</sub>·t = {vx} · {T:2} = {xm:2} m", "x = v<sub>x</sub>·t = {vx} · {T:2} = {xm:2} m") },
      { kind: "select", points: 2,
        text: L3("Cisim {if:q == 0|aynı düşey hız bileşeniyle ama daha büyük bir yatay hız bileşeniyle|aynı yatay hız bileşeniyle ama daha büyük bir düşey hız bileşeniyle} atılsaydı uçuş süresi nasıl değişirdi?",
          "How would the time of flight change if the body were launched {if:q == 0|with the same vertical but a larger horizontal velocity component|with the same horizontal but a larger vertical velocity component}?",
          "Wie würde sich die Flugdauer ändern, wenn der Körper {if:q == 0|mit derselben vertikalen, aber einer größeren waagerechten Geschwindigkeitskomponente|mit derselben waagerechten, aber einer größeren vertikalen Geschwindigkeitskomponente} abgeworfen würde?"),
        change: { before: "T", after: "if(q == 0, T, (1.2 * vy + sqrt(1.44 * vy * vy + 2 * g * h0)) / g)" },
        solution: L3("Uçuş süresini yalnız düşey hareket belirler: {if:q == 0|yatay bileşen düşey hareketi etkilemez → değişmez (cisim yalnız daha uzağa düşer).|v<sub>0y</sub> büyürse cisim daha yükseğe çıkar ve daha geç iner → artar.}",
          "Only the vertical motion sets the time of flight: {if:q == 0|the horizontal component does not affect it → no change (the body only lands farther away).|a larger v<sub>0y</sub> takes the body higher and it lands later → increases.}",
          "Nur die vertikale Bewegung bestimmt die Flugdauer: {if:q == 0|die waagerechte Komponente beeinflusst sie nicht → keine Änderung (der Körper landet nur weiter entfernt).|ein größeres v<sub>0y</sub> bringt ihn höher, er landet später → nimmt zu.}") },
      { kind: "text", points: 3,
        text: L3("Bir arkadaşınız “Cisim tepe noktasında bir an durur; orada sürati sıfırdır.” diyor. Bu görüşü değerlendiriniz ve tepe noktasındaki sürati bularak açıklayınız.",
          "A classmate says: “At the top of its path the body stops for an instant; its speed there is zero.” Evaluate this claim and explain it by finding the speed at the top.",
          "Ein Mitschüler sagt: „Am höchsten Punkt bleibt der Körper einen Augenblick stehen; seine Geschwindigkeit ist dort null.“ Beurteile diese Aussage und erkläre sie, indem du die Geschwindigkeit am höchsten Punkt bestimmst."),
        model: L3("Katılmam. Tepe noktasında yalnız hızın düşey bileşeni sıfırdır ({tt:2} s'de). Hava direnci ihmal edildiğinden yatay bileşen hiç değişmez; bu yüzden tepe noktasında sürat v = v<sub>x</sub> = {vx} m/s'dir (yere göre) ve hız yataydır. Cisim bu hızla ilerlemeye devam ettiği için atıldığı noktadan {xm:2} m uzağa düşer; gerçekten dursaydı oradan dik aşağı düşerdi.",
          "I disagree. At the top only the vertical component of the velocity is zero (at {tt:2} s). With air resistance neglected the horizontal component never changes, so at the top the speed is v = v<sub>x</sub> = {vx} m/s (relative to the ground) and the velocity is horizontal. Because the body keeps moving with this velocity it lands {xm:2} m from the launch point; if it really stopped, it would fall straight down from there.",
          "Ich stimme nicht zu. Am höchsten Punkt ist nur die vertikale Komponente der Geschwindigkeit null (bei {tt:2} s). Ohne Luftwiderstand ändert sich die waagerechte Komponente nie, daher ist die Geschwindigkeit dort v = v<sub>x</sub> = {vx} m/s (gegenüber dem Boden) und waagerecht gerichtet. Weil sich der Körper mit dieser Geschwindigkeit weiterbewegt, landet er {xm:2} m vom Abwurfpunkt entfernt; stünde er wirklich still, fiele er von dort senkrecht nach unten."),
        rubric: [
          { points: 1, text: L3("Görüşe katılmaz; tepe noktasında yalnız düşey bileşenin sıfır olduğunu belirtir.", "Disagrees; states that only the vertical component is zero at the top.", "Stimmt nicht zu; gibt an, dass am höchsten Punkt nur die vertikale Komponente null ist.") },
          { points: 1, text: L3("Tepe noktasındaki sürati v<sub>x</sub> olarak sayısal verir.", "Gives the speed at the top as v<sub>x</sub>, with its value.", "Gibt die Geschwindigkeit am höchsten Punkt als v<sub>x</sub> mit Zahlenwert an.") },
          { points: 1, text: L3("Yatay bileşenin neden değişmediğini (yatayda kuvvet yok) açıklar.", "Explains why the horizontal component does not change (no horizontal force).", "Erklärt, warum sich die waagerechte Komponente nicht ändert (keine waagerechte Kraft).") },
        ] },
    ],
    scenarios: [
      { // k1 futbol: düz çimde vuruş, iniş seviyesi = atış seviyesi
        vars: { i: { values: [1, 2, 3, 4] }, j: { values: [1, 2, 3, 4] }, vx: "pick(i, 10, 12, 15, 16)", vy: "pick(j, 8, 10, 12, 15)", h0: "0", g: "10", q: { values: [0, 1] },
          tt: "vy / g", Hm: "vy * vy / (2 * g)", T: "(vy + sqrt(vy * vy + 2 * g * h0)) / g", xm: "vx * T" },
        figure: (v, f) => atisFig(f, v, { sahne: sahneDuz }),
        text: X((w) => w("Düz bir çim sahada yerde duran bir futbol topuna vuruluyor. Top yerden, hızının yatay bileşeni {vx} m/s ve düşey bileşeni {vy} m/s olacak biçimde ayrılıyor ve yine aynı düz zemine düşüyor. Hava direncini ihmal ediniz; g = 10 m/s² alınız.",
          "A football lying on flat grass is kicked. It leaves the ground with a horizontal velocity component of {vx} m/s and a vertical component of {vy} m/s and lands on the same flat ground. Neglect air resistance; take g = 10 m/s².",
          "Ein auf ebenem Rasen liegender Fußball wird geschossen. Er verlässt den Boden mit einer waagerechten Geschwindigkeitskomponente von {vx} m/s und einer vertikalen von {vy} m/s und landet auf demselben ebenen Boden. Vernachlässige den Luftwiderstand; nimm g = 10 m/s² an.")),
      },
      { // k2 uçurumdan denize taş: iniş seviyesi atış noktasının altında
        vars: { i: { values: [1, 2, 3, 4, 5, 6] }, vx: { values: [6, 8, 10] }, vy: "pick(i, 5, 5, 10, 10, 15, 15)", h0: "pick(i, 10, 30, 15, 40, 20, 50)", g: "10", q: { values: [0, 1] },
          tt: "vy / g", Hm: "vy * vy / (2 * g)", T: "(vy + sqrt(vy * vy + 2 * g * h0)) / g", xm: "vx * T" },
        figure: (v, f) => atisFig(f, v, { sahne: (f2_, s, P) => sahneUcurum(f2_, s, P, v) }),
        text: X((w) => w("Deniz kıyısındaki bir kayalığın üzerinde duran bir çocuk, deniz yüzeyinden {h0} m yükseklikteki elinden bir taşı eğik olarak fırlatıyor. Taşın ilk hızının yatay bileşeni {vx} m/s, yukarı doğru düşey bileşeni {vy} m/s'dir; taş denize düşüyor. Hava direncini ihmal ediniz; g = 10 m/s² alınız.",
          "A child standing on a rock at the seaside throws a stone at an angle from a hand {h0} m above the sea surface. The initial velocity of the stone has a horizontal component of {vx} m/s and an upward vertical component of {vy} m/s; the stone lands in the sea. Neglect air resistance; take g = 10 m/s².",
          "Ein Kind steht auf einem Felsen am Meer und wirft aus einer Hand {h0} m über der Meeresoberfläche einen Stein schräg ab. Die Anfangsgeschwindigkeit des Steins hat eine waagerechte Komponente von {vx} m/s und eine nach oben gerichtete vertikale Komponente von {vy} m/s; der Stein fällt ins Meer. Vernachlässige den Luftwiderstand; nimm g = 10 m/s² an.")),
      },
      { // k3 golf: alttaki düzlükten yüksekteki teras yeşiline vuruş, iniş seviyesi atış noktasının üstünde (h0 < 0)
        vars: { i: { values: [1, 2, 3, 4] }, vx: { values: [5, 6, 8] }, vy: "pick(i, 15, 20, 25, 25)", h0: "pick(i, -10, -15, -30, -20)", g: "10", q: { values: [0, 1] },
          tt: "vy / g", Hm: "vy * vy / (2 * g)", T: "(vy + sqrt(vy * vy + 2 * g * h0)) / g", xm: "vx * T" },
        figure: (v, f) => atisFig(f, v, { sahne: (f2_, s, P) => sahneTeras(f2_, s, P, v) }),
        text: X((w) => w("Bir golf sahasında oyuncu, alttaki düzlükten topu, {=-h0} m yükseklikteki bir terasın üzerindeki yeşil alana doğru vuruyor. Top yerden, hızının yatay bileşeni {vx} m/s ve düşey bileşeni {vy} m/s olacak biçimde ayrılıyor; tepe noktasını geçtikten sonra inerken terasın düz yüzeyine düşüyor. Hava direncini ihmal ediniz; g = 10 m/s² alınız. (Atış noktası iniş seviyesinin {=-h0} m altında olduğundan h<sub>0</sub> = {h0} m'dir.)",
          "On a golf course a player hits the ball from the lower flat ground towards a green on top of a terrace {=-h0} m high. The ball leaves the ground with a horizontal velocity component of {vx} m/s and a vertical component of {vy} m/s; after passing the top of its path it comes down onto the flat surface of the terrace. Neglect air resistance; take g = 10 m/s². (The launch point is {=-h0} m below the landing level, so h<sub>0</sub> = {h0} m.)",
          "Auf einem Golfplatz schlägt ein Spieler den Ball von der unteren Ebene auf ein Grün auf einer {=-h0} m hohen Terrasse. Der Ball verlässt den Boden mit einer waagerechten Geschwindigkeitskomponente von {vx} m/s und einer vertikalen von {vy} m/s; nach dem höchsten Punkt landet er im Sinkflug auf der ebenen Fläche der Terrasse. Vernachlässige den Luftwiderstand; nimm g = 10 m/s² an. (Der Abwurfpunkt liegt {=-h0} m unter der Landehöhe, also h<sub>0</sub> = {h0} m.)")),
      },
      { // k4 hareketli kamyonet: top kamyonete göre dik yukarı atılıyor; yere göre yatay bileşen kamyonetin sürati
        vars: { i: { values: [1, 2, 3, 4, 5] }, vx: { values: [10, 12, 15] }, vy: "pick(i, 3, 4, 5, 6, 7)", h0: "pick(i, 2, 2.4, 1.95, 2.25, 2.55)", g: "10", q: { values: [0, 1] },
          tt: "vy / g", Hm: "vy * vy / (2 * g)", T: "(vy + sqrt(vy * vy + 2 * g * h0)) / g", xm: "vx * T" },
        figure: (v, f) => atisFig(f, v, { x0: 120, hiz: "dikey", dy: 28, alt: 56, sahne: (f2_, s, P) => sahneKamyonet(f2_, s, P, v) }),
        text: X((w) => w("Düz bir yolda {vx} m/s sabit süratle giden açık kasalı bir kamyonetin kasasındaki bir çocuk, yoldan {h0} m yükseklikteki elinden bir topu kamyonete göre dik yukarı doğru {vy} m/s süratle atıyor. Top yakalanmıyor ve yola düşüyor. Hava direncini ihmal ediniz; g = 10 m/s² alınız. Soruları yola (yere) göre cevaplayınız.",
          "A child in the open back of a pickup truck moving at a constant {vx} m/s on a straight road throws a ball straight up relative to the truck at {vy} m/s, from a hand {h0} m above the road. Nobody catches the ball and it lands on the road. Neglect air resistance; take g = 10 m/s². Answer relative to the road (the ground).",
          "Ein Kind auf der offenen Ladefläche eines Pick-ups, der mit konstant {vx} m/s auf einer geraden Straße fährt, wirft einen Ball relativ zum Fahrzeug mit {vy} m/s senkrecht nach oben, aus einer Hand {h0} m über der Straße. Niemand fängt den Ball, er landet auf der Straße. Vernachlässige den Luftwiderstand; nimm g = 10 m/s² an. Antworte bezogen auf die Straße (den Boden).")),
        parts: [{}, {}, {}, { text: L3("Top, yola göre atıldığı noktadan yatayda kaç m uzağa düşer?", "Relative to the road, how far horizontally from the launch point does the ball land, in m?", "Wie weit vom Abwurfpunkt entfernt (waagerecht, bezogen auf die Straße) landet der Ball, in m?") }, {}, {}],
      },
      { // k5 Ay yüzeyinde golf: g = 1,6 m/s², düz zemin
        vars: { i: { values: [1, 2, 3] }, j: { values: [1, 2, 3] }, vx: "pick(i, 6, 8, 10)", vy: "pick(j, 4, 6, 8)", h0: "0", g: "1.6", q: { values: [0, 1] },
          tt: "vy / g", Hm: "vy * vy / (2 * g)", T: "(vy + sqrt(vy * vy + 2 * g * h0)) / g", xm: "vx * T" },
        figure: (v, f) => atisFig(f, v, { ust: "g = " + f.n(1.6) + " m/s²", sahne: sahneAy }),
        text: X((w) => w("Ay'daki bir astronot, düz bir düzlükte yerde duran bir golf topuna vuruyor. Top yerden, hızının yatay bileşeni {vx} m/s ve düşey bileşeni {vy} m/s olacak biçimde ayrılıyor ve yine aynı düzlüğe düşüyor. Ay'da hava yoktur; Ay'ın yüzeyindeki çekim ivmesini g = {=1.6} m/s² alınız.",
          "An astronaut on the Moon hits a golf ball lying on a flat plain. The ball leaves the ground with a horizontal velocity component of {vx} m/s and a vertical component of {vy} m/s and lands on the same plain. There is no air on the Moon; take the gravitational acceleration at the Moon's surface as g = {=1.6} m/s².",
          "Ein Astronaut auf dem Mond schlägt einen Golfball, der auf einer ebenen Fläche liegt. Der Ball verlässt den Boden mit einer waagerechten Geschwindigkeitskomponente von {vx} m/s und einer vertikalen von {vy} m/s und landet auf derselben Ebene. Auf dem Mond gibt es keine Luft; nimm die Fallbeschleunigung an der Mondoberfläche als g = {=1.6} m/s² an.")),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
