// FİZİK · enerji (11) — düşey yay ailesi: orta (ters: yukarı fırlatan yayın yay sabiti) ve zor (düşen kütle, yayın en büyük sıkışması).
// K14 parti 15, aile-18, 2026-12-07. Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile18.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const YB = 172, L0 = 46, X0 = 130;        // zemin y, yayın doğal boyu (px), düzenek ekseni

  // ====== ORTA: yay x kadar sıkıştırılmış, serbest kalınca cisim doğal boydan itibaren h kadar daha yükselir ======
  const PPM_UP = { 1: 150, 2: 100, 3: 150, 4: 120, 5: 150 };
  // cisim (gövde) çizimleri: (f, cx, yAlt, kip) → svg; yükseklikler: bh. kip "ghost" → kesikli
  const GOVD = {
    1: { bh: 22, ciz: (f, cx, yb, gh) => f.circle(cx, yb - 11, 11, gh ? "ghost" : "obj") },
    2: { bh: 16, ciz: (f, cx, yb, gh) => f.circle(cx, yb - 8, 8, gh ? "ghost" : "obj") },
    3: { bh: 54, ciz: (f, cx, yb, gh) => gh ? f.rect(cx - 14, yb - 54, 28, 54, "ghost", 3) : f.rect(cx - 14, yb - 4, 28, 4, "obj") + f.kisi(cx, yb - 4, 50, 1) },
    4: { bh: 42, ciz: (f, cx, yb, gh) => gh ? f.rect(cx - 12, yb - 42, 24, 42, "ghost", 3) : f.poly([[cx - 8, yb], [cx + 8, yb], [cx + 8, yb - 30], [cx, yb - 42], [cx - 8, yb - 30]]) + f.poly([[cx - 8, yb - 4], [cx - 15, yb + 0], [cx - 8, yb - 14]]) + f.poly([[cx + 8, yb - 4], [cx + 15, yb + 0], [cx + 8, yb - 14]]) },
    5: { bh: 34, ciz: (f, cx, yb, gh) => gh ? f.rect(cx - 13, yb - 34, 26, 34, "ghost", 6) : f.circle(cx, yb - 15, 13) + f.poly([[cx - 11, yb - 24], [cx + 11, yb - 24], [cx, yb - 36]]) + f.circle(cx, yb - 36, 2, "dot") },
  };
  const HOUSE = {
    1: (f, yN) => f.rect(X0 - 70, YB, 140, 8, "obj") + f.line(X0 - 22, YB, X0 - 22, yN - 14) + f.line(X0 + 22, YB, X0 + 22, yN - 14) + f.line(X0 + 22, YB - 60, X0 + 22, YB - 60),
    2: (f, yN) => f.polyline([[X0 - 18, yN - 14], [X0 - 18, YB], [X0 + 18, YB], [X0 + 18, yN - 14]], "ln thick") + f.poly([[X0 + 18, YB - 40], [X0 + 44, YB - 40], [X0 + 48, YB + 8], [X0 + 30, YB + 8], [X0 + 24, YB - 22], [X0 + 18, YB - 22]]) + f.line(X0 - 18, YB, X0 - 18, YB + 8, "ln thick") + f.line(X0 - 18, YB + 8, X0 + 48, YB + 8, "thin") + f.rect(X0 - 24, yN - 24, 6, 8, "obj"),
    3: (f, yN) => f.line(X0 - 28, YB, X0 + 28, YB, "ln thick") + f.line(X0, YB, X0, YB - 6) + f.line(X0 - 5, YB - L0 - 4, X0 + 5, YB - L0 - 4, "thin"),
    4: (f, yN) => f.rect(X0 - 40, YB - 8, 80, 8, "obj") + f.line(X0 - 40, YB, X0 - 52, YB + 8) + f.line(X0 + 40, YB, X0 + 52, YB + 8),
    5: (f, yN) => f.rect(X0 - 32, yN, 64, YB - yN, "obj", 2) + f.line(X0 - 32, yN + 6, X0 + 32, yN + 6, "thin") + f.line(X0 - 32, YB + 4, X0 - 32, YB + 4, "thin"),
  };
  const yukari = (k) => (v, f) => {
    const P = PPM_UP[k], xp = v.x / 100 * P, hp = v.h * P, yN = YB - L0, yC = yN + xp, G = GOVD[k];
    const s = f.svg(340, 196);
    const yUst = yN - hp;                       // ghost cismin alt kenarı
    const yS = { 3: YB - 6, 4: YB - 8 }[k] || YB;
    s.add(f.ground(10, 330, YB + (k === 1 || k === 2 || k === 5 ? 8 : (k === 4 ? 8 : 0))), HOUSE[k](f, yN));
    s.add(f.yayCiz(X0, yS, X0, yC, 9, 7), G.ciz(f, X0, yC, false), G.ciz(f, X0, yUst, true));
    // doğal boy seviyesi, sıkışma ve yükselme ölçüleri
    s.add(f.line(X0 - 56, yN, X0 + 120, yN, "dash"), f.line(X0 + 20, yUst, X0 + 120, yUst, "dash"));
    s.add(f.dimV(X0 - 60, yN, yC, "x = " + f.n(v.x) + " cm", true, true), f.dimV(X0 + 120, yUst, yN, "h = " + f.n(v.h) + " m", false, true));
    s.add(f.text(8, 10, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }), f.text(X0 + ({ 1: 30, 2: 56, 3: 24, 4: 48, 5: 40 }[k]), (yC + YB) / 2 + 4, "k = ?", { a: "start", halo: true }));
    return s;
  };

  QB.add({
    id: "fiz11-enerji-dusey-yay-orta", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "enerji-dusey-yay", outcome: "FİZ.12.2.3",
    answer: "2 * m * 10 * (x / 100 + h) / ((x / 100) * (x / 100))", unit: "N/m", decimals: 0,
    distractors: ["2 * m * 10 * h / ((x / 100) * (x / 100))", "m * 10 * (x / 100 + h) / ((x / 100) * (x / 100))", "2 * m * 10 * (x / 100 + h) / (x / 100)", "m * 10 / (x / 100)"],
    steps: X((w) => [
      w("Sıkışma x = {x} cm = {=x/100:2} m. Yay serbest kalınca yayın enerjisi, cismin yükselmesine harcanır; cisim başlangıçtan en yüksek noktaya x + h kadar çıkar (x yayın açılırken, h yaydan ayrıldıktan sonra).", "Compression x = {x} cm = {=x/100:2} m. The spring's energy goes into lifting the body; from the start it rises a total of x + h to its highest point (x while the spring extends, h after it leaves the spring).", "Stauchung x = {x} cm = {=x/100:2} m. Die Federenergie hebt den Körper; vom Start bis zum höchsten Punkt steigt er insgesamt um x + h (x während sich die Feder entspannt, h nach dem Ablösen)."),
      w("Enerji korunumu (hız en alt ve en üst noktada sıfır): ½·k·x² = m·g·(x + h) → k = 2·m·g·(x + h)/x².", "Conservation of energy (speed is zero at the lowest and highest points): ½·k·x² = m·g·(x + h) → k = 2·m·g·(x + h)/x².", "Energieerhaltung (Geschwindigkeit am tiefsten und höchsten Punkt null): ½·k·x² = m·g·(x + h) → k = 2·m·g·(x + h)/x²."),
      w("k = 2·{m}·10·({=x/100:2} + {h}) / {=x/100:2}² = {=2*m*10*(x/100+h)/((x/100)*(x/100)):0} N/m.", "k = 2·{m}·10·({=x/100:2} + {h}) / {=x/100:2}² = {=2*m*10*(x/100+h)/((x/100)*(x/100)):0} N/m.", "k = 2·{m}·10·({=x/100:2} + {h}) / {=x/100:2}² = {=2*m*10*(x/100+h)/((x/100)*(x/100)):0} N/m.")]),
    scenarios: [
      { // k1 laboratuvar tüpü, çelik bilye
        vars: { m: { values: [0.05, 0.1, 0.2] }, x: { values: [10, 15, 20] }, h: { values: [0.2, 0.3, 0.4, 0.6] } },
        where: [ex("2 * m * 10 * (x / 100 + h) / ((x / 100) * (x / 100))", 0)], unit: "N/m", figure: yukari(1),
        text: X((w) => w("Bir fizik laboratuvarında dik duran cam bir tüpün dibindeki düşey yayın üstünde, kütlesi {m} kg olan bir çelik bilye {x} cm sıkıştırılmış hâlde tutuluyor. Bilye serbest bırakıldığında yayın doğal boyuna geldiği noktadan ayrılıyor ve bu noktadan {h} m daha yükseliyor. Sürtünme, yayın kütlesi ve hava direnci önemsizdir, g = 10 m/s². Yayın yay sabiti kaç N/m'dir?",
          "In a physics lab a steel ball of mass {m} kg is held on a vertical spring at the bottom of an upright glass tube, with the spring compressed by {x} cm. When released, the ball leaves the spring at its natural length and rises {h} m further. Friction, the mass of the spring and air resistance are negligible, g = 10 m/s². What is the spring constant, in N/m?",
          "Im Physiklabor liegt eine Stahlkugel der Masse {m} kg auf einer senkrechten Feder am Boden eines aufrechten Glasrohrs und wird {x} cm zusammengedrückt gehalten. Nach dem Loslassen löst sich die Kugel an der Stelle der entspannten Feder und steigt noch {h} m weiter. Reibung, Federmasse und Luftwiderstand sind vernachlässigbar, g = 10 m/s². Wie groß ist die Federkonstante in N/m?")),
      },
      { // k2 oyuncak tabanca, plastik top
        vars: { m: { values: [0.01, 0.02, 0.04] }, x: { values: [10, 15] }, h: { values: [0.4, 0.6, 0.9] } },
        where: [ex("2 * m * 10 * (x / 100 + h) / ((x / 100) * (x / 100))", 0)], unit: "N/m", figure: yukari(2),
        text: X((w) => w("Düşey tutulan bir oyuncak tabancanın namlusundaki yay, kütlesi {m} kg olan plastik topu {x} cm sıkıştırılmış hâlde tutuyor. Tetik çekilince top, yayın doğal boyuna geldiği noktada namludan ayrılıyor ve oradan {h} m daha yükseliyor. Sürtünme ve hava direnci önemsizdir, g = 10 m/s². Yayın yay sabiti kaç N/m'dir?",
          "A spring in the barrel of a toy gun held vertically keeps a plastic ball of mass {m} kg compressed by {x} cm. When the trigger is pulled, the ball leaves the barrel at the spring's natural length and rises {h} m further. Friction and air resistance are negligible, g = 10 m/s². What is the spring constant, in N/m?",
          "Die Feder im Lauf einer senkrecht gehaltenen Spielzeugpistole hält eine Plastikkugel der Masse {m} kg {x} cm zusammengedrückt. Nach dem Abdrücken verlässt die Kugel den Lauf an der Stelle der entspannten Feder und steigt noch {h} m weiter. Reibung und Luftwiderstand sind vernachlässigbar, g = 10 m/s². Wie groß ist die Federkonstante in N/m?")),
      },
      { // k3 pogo sopası
        vars: { m: { values: [30, 40, 50] }, x: { values: [10, 15, 20] }, h: { values: [0.2, 0.3, 0.4] } },
        where: [ex("2 * m * 10 * (x / 100 + h) / ((x / 100) * (x / 100))", 0)], unit: "N/m", figure: yukari(3),
        text: X((w) => w("Kütlesi {m} kg olan bir çocuk, yayı {x} cm sıkışmış bir pogo sopasının üzerinde duruyor (sopanın kütlesi önemsiz). Yay açılırken çocuk yukarı fırlıyor ve yayın doğal boyuna geldiği andan sonra {h} m daha yükseliyor. Sürtünme ve hava direnci önemsizdir, g = 10 m/s². Pogo sopasının yay sabiti kaç N/m'dir?",
          "A child of mass {m} kg stands on a pogo stick whose spring is compressed by {x} cm (the mass of the stick is negligible). As the spring extends, the child is launched upward and, after the spring reaches its natural length, rises {h} m further. Friction and air resistance are negligible, g = 10 m/s². What is the spring constant of the pogo stick, in N/m?",
          "Ein Kind der Masse {m} kg steht auf einem Pogostab, dessen Feder um {x} cm zusammengedrückt ist (die Masse des Stabs ist vernachlässigbar). Beim Entspannen der Feder wird das Kind nach oben geschleudert und steigt, nachdem die Feder ihre Ruhelänge erreicht hat, noch {h} m weiter. Reibung und Luftwiderstand sind vernachlässigbar, g = 10 m/s². Wie groß ist die Federkonstante des Pogostabs in N/m?")),
      },
      { // k4 oyuncak roket
        vars: { m: { values: [0.2, 0.3, 0.5] }, x: { values: [10, 20] }, h: { values: [0.2, 0.4, 0.6, 0.7] } },
        where: [ex("2 * m * 10 * (x / 100 + h) / ((x / 100) * (x / 100))", 0)], unit: "N/m", figure: yukari(4),
        text: X((w) => w("Bir fırlatma tabanında, düşey bir yayın üstüne yerleştirilen {m} kg kütleli motorsuz oyuncak roket, yay {x} cm sıkıştırılarak tutuluyor. Serbest bırakılan roket, yayın doğal boyuna geldiği noktada yaydan ayrılıyor ve oradan {h} m daha yükseliyor. Sürtünme ve hava direnci önemsizdir, g = 10 m/s². Yayın yay sabiti kaç N/m'dir?",
          "A motorless toy rocket of mass {m} kg sits on a vertical spring on a launch pad, held with the spring compressed by {x} cm. Once released, the rocket leaves the spring at its natural length and rises {h} m further. Friction and air resistance are negligible, g = 10 m/s². What is the spring constant, in N/m?",
          "Eine motorlose Spielzeugrakete der Masse {m} kg steht auf einer senkrechten Feder an einer Startrampe und wird mit {x} cm zusammengedrückter Feder gehalten. Nach dem Loslassen löst sie sich an der Stelle der entspannten Feder und steigt noch {h} m weiter. Reibung und Luftwiderstand sind vernachlässigbar, g = 10 m/s². Wie groß ist die Federkonstante in N/m?")),
      },
      { // k5 yaylı kutu, palyaço başı
        vars: { m: { values: [0.05, 0.1] }, x: { values: [10, 15] }, h: { values: [0.2, 0.4, 0.6] } },
        where: [ex("2 * m * 10 * (x / 100 + h) / ((x / 100) * (x / 100))", 0)], unit: "N/m", figure: yukari(5),
        text: X((w) => w("Kapağı kapalı bir oyuncak kutunun içinde, yay {x} cm sıkıştırılmış hâlde kütlesi {m} kg olan bir palyaço başını bastırıyor. Kapak açılınca baş, yayın doğal boyuna geldiği noktada yaydan kopuyor ve oradan {h} m daha yükseliyor. Sürtünme ve hava direnci önemsizdir, g = 10 m/s². Yayın yay sabiti kaç N/m'dir?",
          "Inside a closed toy box a spring, compressed by {x} cm, presses down a clown head of mass {m} kg. When the lid opens, the head leaves the spring at its natural length and rises {h} m further. Friction and air resistance are negligible, g = 10 m/s². What is the spring constant, in N/m?",
          "In einer geschlossenen Spielzeugschachtel drückt eine um {x} cm zusammengedrückte Feder einen Clownskopf der Masse {m} kg nieder. Beim Öffnen des Deckels löst sich der Kopf an der Stelle der entspannten Feder und steigt noch {h} m weiter. Reibung und Luftwiderstand sind vernachlässigbar, g = 10 m/s². Wie groß ist die Federkonstante in N/m?")),
      },
    ],
  });

  // ====== ZOR: kütle yayın üstündeki levhaya h yükseklikten düşer; yayın en büyük sıkışması (serbest düşme + yay sıkışması) ======
  const PPM_DN = { 1: 90, 2: 90, 3: 90, 4: 90, 5: 90 };
  const asagi = (k) => (v, f) => {
    const P = PPM_DN[k], hp = v.h * P, yT = YB - L0, yM = yT - hp, s = f.svg(340, 196), bh = k === 3 ? 46 : 28;
    const ground = f.ground(10, 330, YB + 8);
    let dev = "", gov = "", yayYB = YB;
    if (k === 1) { // laboratuvar: sehpa, ipten asılı ağırlık
      dev = f.rect(X0 - 70, YB, 140, 8, "obj") + f.rect(X0 - 14, yT - 4, 28, 4, "obj") + f.line(X0 + 96, 4, X0 + 96, YB, "ln thick") + f.line(X0, 4, X0 + 96, 4, "ln thick") + f.line(X0, 4, X0, yM - bh, "thin");
      gov = f.nesne("weight", X0 - 16, yM - bh, 32, bh, "");
    } else if (k === 2) { // asansör kuyusu: kuyu duvarları + kabin + tampon yayı
      dev = f.line(X0 - 46, 4, X0 - 46, YB, "ln thick") + f.line(X0 + 46, 4, X0 + 46, YB, "ln thick") + f.rect(X0 - 12, yT - 4, 24, 4, "obj") + f.line(X0, 0, X0, yM - bh, "thin");
      gov = f.rect(X0 - 32, yM - bh, 64, bh, "obj", 2) + f.line(X0, yM - bh, X0, yM, "thin") + f.line(X0 - 32, yM - bh + 5, X0 + 32, yM - bh + 5, "thin");
    } else if (k === 3) { // trambolin: yatak + yay + düşen sporcu
      dev = f.line(X0 - 46, yT, X0 + 46, yT, "ln thick") + f.line(X0 - 46, yT, X0 - 46, YB, "thin") + f.line(X0 + 46, yT, X0 + 46, YB, "thin");
      gov = f.kisi(X0, yM, bh, 1);
    } else if (k === 4) { // dron: gövde + pervane, altında iniş takımı yayı
      dev = f.rect(X0 - 8, yT - 4, 16, 4, "obj");
      gov = f.rect(X0 - 24, yM - 14, 48, 14, "obj", 3) + f.line(X0 - 34, yM - 20, X0 - 14, yM - 20, "ln thick") + f.line(X0 + 14, yM - 20, X0 + 34, yM - 20, "ln thick") + f.line(X0 - 24, yM - 14, X0 - 24, yM - 20, "thin") + f.line(X0 + 24, yM - 14, X0 + 24, yM - 20, "thin");
    } else { // darbe test düzeneği: kılavuz çubuklar, elektromıknatıs, ağırlık
      dev = f.rect(X0 - 30, YB, 60, 8, "obj") + f.rect(X0 - 24, yT - 4, 48, 4, "obj") + f.line(X0 - 24, 12, X0 - 24, yT - 4, "ln thick") + f.line(X0 + 24, 12, X0 + 24, yT - 4, "ln thick") + f.rect(X0 - 28, 2, 56, 10, "obj", 2);
      gov = f.rect(X0 - 19, yM - bh, 38, bh, "obj", 2);
    }
    s.add(ground, dev, f.yayCiz(X0, YB, X0, yT, 9, 7), gov);
    // ölçüler: h sol tarafta (levha seviyesi kesikli), k ve m etiketleri sağda
    const xd = X0 - (k === 2 ? 58 : 50) - (k === 5 ? 6 : 0);
    s.add(f.line(xd, yT, X0 + 60, yT, "dash"), f.line(xd, yM, X0 - 38, yM, "dash"), f.dimV(xd, yM, yT, "h = " + f.n(v.h) + " m", true, true));
    s.add(f.text(X0 + 56 + (k === 1 ? 0 : 0), (yT + YB) / 2 + 4, "k = " + f.n(v.k) + " N/m", { a: "start", halo: true }), f.text(X0 + 56, Math.max(14, yM - bh / 2), "m = " + f.n(v.m) + " kg", { a: "start", halo: true }));
    return s;
  };
  const H = "(0.5 * k * (x / 100) * (x / 100) - m * 10 * (x / 100)) / (m * 10)";
  QB.add({
    id: "fiz11-enerji-dusey-yay-zor", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "enerji-dusey-yay", outcome: "FİZ.12.2.5",
    answer: "100 * (m * 10 + sqrt((m * 10) * (m * 10) + 2 * k * m * 10 * h)) / k", unit: "cm", decimals: 0,
    distractors: ["100 * sqrt(2 * m * 10 * h / k)", "100 * m * 10 / k", "100 * sqrt(2 * m * 10 * h / k) + 100 * m * 10 / k", "50 * (m * 10 + sqrt((m * 10) * (m * 10) + 2 * k * m * 10 * h)) / k"],
    steps: X((w) => [
      w("Cisim yayın üstündeki levhaya değince hızlanarak yayı sıkıştırmaya devam eder ve yayın en çok sıkıştığı anda anlık durur. Başlangıç ve bu an arasında mekanik enerji korunur; cisim toplam h + x kadar alçalır (h serbest düşme, x yayın sıkışması).", "After the body hits the plate on the spring it keeps moving down, compressing the spring, and stops momentarily at maximum compression. Mechanical energy is conserved between the start and that instant; the body drops a total of h + x (h in free fall, x compressing the spring).", "Nach dem Aufprall auf die Federplatte bewegt sich der Körper weiter nach unten, staucht die Feder und kommt bei maximaler Stauchung kurz zur Ruhe. Zwischen Start und diesem Moment bleibt die mechanische Energie erhalten; der Körper sinkt insgesamt um h + x (h im freien Fall, x beim Stauchen)."),
      w("m·g·(h + x) = ½·k·x² → ½·k·x² − m·g·x − m·g·h = 0 → k·x² − 2·m·g·x − 2·m·g·h = 0. Burada m·g = {=m*10:0} N.", "m·g·(h + x) = ½·k·x² → ½·k·x² − m·g·x − m·g·h = 0 → k·x² − 2·m·g·x − 2·m·g·h = 0. Here m·g = {=m*10:0} N.", "m·g·(h + x) = ½·k·x² → ½·k·x² − m·g·x − m·g·h = 0 → k·x² − 2·m·g·x − 2·m·g·h = 0. Dabei ist m·g = {=m*10:0} N."),
      w("Pozitif kök: x = [m·g + √((m·g)² + 2·k·m·g·h)] / k = [{=m*10:0} + √({=m*10:0}² + 2·{k}·{=m*10:0}·{h})] / {k} = {=(m*10+sqrt((m*10)*(m*10)+2*k*m*10*h))/k:3} m = {=100*(m*10+sqrt((m*10)*(m*10)+2*k*m*10*h))/k:0} cm.", "Positive root: x = [m·g + √((m·g)² + 2·k·m·g·h)] / k = [{=m*10:0} + √({=m*10:0}² + 2·{k}·{=m*10:0}·{h})] / {k} = {=(m*10+sqrt((m*10)*(m*10)+2*k*m*10*h))/k:3} m = {=100*(m*10+sqrt((m*10)*(m*10)+2*k*m*10*h))/k:0} cm.", "Positive Wurzel: x = [m·g + √((m·g)² + 2·k·m·g·h)] / k = [{=m*10:0} + √({=m*10:0}² + 2·{k}·{=m*10:0}·{h})] / {k} = {=(m*10+sqrt((m*10)*(m*10)+2*k*m*10*h))/k:3} m = {=100*(m*10+sqrt((m*10)*(m*10)+2*k*m*10*h))/k:0} cm.")]),
    scenarios: [
      { // k1 laboratuvar
        vars: { m: { values: [1, 2, 3] }, k: { values: [200, 400, 500, 800] }, x: { values: [10, 12, 15, 18, 20, 25, 30] }, h: H },
        where: [ex(H, 2), "h >= 0.1", "h <= 1"], unit: "cm", figure: asagi(1),
        text: X((w) => w("Laboratuvarda masaya sabitlenmiş düşey bir yayın (yay sabiti {k} N/m) üst ucunda hafif bir levha vardır. Kütlesi {m} kg olan bir ağırlık, levhanın {h} m üstünde ipten asılıdır; ip kesilince ağırlık serbestçe düşüp levhaya yapışıyor. Yay ile levhanın kütlesi ve hava direnci önemsizdir, g = 10 m/s². Yay en çok kaç cm sıkışır?",
          "On a lab bench a vertical spring (spring constant {k} N/m) has a light plate on top. A weight of mass {m} kg hangs on a thread {h} m above the plate; when the thread is cut, the weight falls freely and sticks to the plate. The masses of the spring and the plate and air resistance are negligible, g = 10 m/s². By how many cm is the spring compressed at most?",
          "Auf einem Labortisch trägt eine senkrechte Feder (Federkonstante {k} N/m) oben eine leichte Platte. Ein Gewicht der Masse {m} kg hängt {h} m über der Platte an einem Faden; wird der Faden durchtrennt, fällt es frei und bleibt auf der Platte haften. Massen von Feder und Platte sowie Luftwiderstand sind vernachlässigbar, g = 10 m/s². Um wie viele cm wird die Feder höchstens zusammengedrückt?")),
      },
      { // k2 asansör tamponu
        vars: { m: { values: [800, 1000, 1200] }, k: { values: [100000, 200000, 400000] }, x: { values: [8, 10, 12, 15, 18, 20, 25] }, h: H },
        where: [ex(H, 2), "h >= 0.1", "h <= 1"], unit: "cm", figure: asagi(2),
        text: X((w) => w("Bir asansör kuyusunun dibinde yay sabiti {k} N/m olan tampon yayı bulunur. Kütlesi {m} kg olan boş bir kabinin kablosu, kabin yayın üst ucunun {h} m üstündeyken kopuyor ve kabin kılavuz raylarda sürtünmesiz düşüyor. Yayın kütlesi ve hava direnci önemsizdir, g = 10 m/s². Tampon yayı en çok kaç cm sıkışır?",
          "At the bottom of an elevator shaft there is a buffer spring with spring constant {k} N/m. The cable of an empty cabin of mass {m} kg breaks while the cabin is {h} m above the top of the spring, and the cabin falls without friction along its guide rails. The mass of the spring and air resistance are negligible, g = 10 m/s². By how many cm is the buffer spring compressed at most?",
          "Am Boden eines Aufzugschachts befindet sich eine Pufferfeder mit der Federkonstante {k} N/m. Das Seil einer leeren Kabine der Masse {m} kg reißt, während die Kabine {h} m über dem oberen Federende ist, und die Kabine fällt reibungsfrei entlang der Führungsschienen. Federmasse und Luftwiderstand sind vernachlässigbar, g = 10 m/s². Um wie viele cm wird die Pufferfeder höchstens zusammengedrückt?")),
      },
      { // k3 trambolin
        vars: { m: { values: [40, 50, 60] }, k: { values: [3000, 4000, 5000, 6000, 8000] }, x: { values: [15, 20, 22, 24, 25, 28, 30, 32, 35, 40] }, h: H },
        where: [ex(H, 2), "h >= 0.1", "h <= 1"], unit: "cm", figure: asagi(3),
        text: X((w) => w("Yatağı hafif sayılan bir trambolinin yayları, yatağı tek bir düşey yay gibi (yay sabiti {k} N/m) taşıyor. Kütlesi {m} kg olan bir sporcu, yatağın {h} m üstündeki bir noktadan dik biçimde düşüp yatağa ayakları üstüne iniyor ve yatakla birlikte hareket ediyor. Hava direnci önemsizdir, g = 10 m/s². Yatak en çok kaç cm çöker?",
          "The springs of a trampoline with a light bed act like a single vertical spring (spring constant {k} N/m). An athlete of mass {m} kg drops vertically from a point {h} m above the bed, lands on the bed feet first and moves down with it. Air resistance is negligible, g = 10 m/s². By how many cm does the bed sink at most?",
          "Die Federn eines Trampolins mit leichtem Sprungtuch wirken wie eine einzige senkrechte Feder (Federkonstante {k} N/m). Ein Sportler der Masse {m} kg fällt senkrecht aus {h} m Höhe über dem Tuch, landet auf den Füßen und bewegt sich mit dem Tuch nach unten. Luftwiderstand ist vernachlässigbar, g = 10 m/s². Um wie viele cm sinkt das Tuch höchstens ein?")),
      },
      { // k4 dron iniş takımı
        vars: { m: { values: [1, 2, 3] }, k: { values: [1000, 2000, 3000] }, x: { values: [4, 5, 6, 8, 10, 12] }, h: H },
        where: [ex(H, 2), "h >= 0.1", "h <= 1"], unit: "cm", figure: asagi(4),
        text: X((w) => w("Kütlesi {m} kg olan bir dron, iniş takımındaki yayın (yay sabiti {k} N/m) üst ucunun {h} m üstünde, motorları arızalanınca düşmeye başlıyor ve yay üzerine inip onu sıkıştırıyor. Yayın ve ayağın kütlesi ile hava direnci önemsizdir, g = 10 m/s². Yay en çok kaç cm sıkışır?",
          "A drone of mass {m} kg loses power while {h} m above the top of the spring in its landing gear (spring constant {k} N/m); it falls onto the spring and compresses it. The masses of the spring and foot and air resistance are negligible, g = 10 m/s². By how many cm is the spring compressed at most?",
          "Eine Drohne der Masse {m} kg verliert den Antrieb, als sie {h} m über dem oberen Ende der Feder in ihrem Landegestell (Federkonstante {k} N/m) ist; sie fällt auf die Feder und staucht sie. Massen von Feder und Fuß sowie Luftwiderstand sind vernachlässigbar, g = 10 m/s². Um wie viele cm wird die Feder höchstens zusammengedrückt?")),
      },
      { // k5 darbe test düzeneği
        vars: { m: { values: [5, 10] }, k: { values: [2000, 4000, 5000] }, x: { values: [8, 10, 12, 15, 18, 20] }, h: H },
        where: [ex(H, 2), "h >= 0.1", "h <= 1"], unit: "cm", figure: asagi(5),
        text: X((w) => w("Bir darbe test düzeneğinde, kılavuz çubuklarda sürtünmesiz kayabilen {m} kg kütleli ağırlık elektromıknatısla tutuluyor ve bırakılıyor. Aşağıdaki yaylı tablanın (yay sabiti {k} N/m) üst yüzeyi, ağırlığın alt yüzünün {h} m aşağısındadır; ağırlık tablaya yapışır. Tablanın ve yayın kütlesi ile hava direnci önemsizdir, g = 10 m/s². Yay en çok kaç cm sıkışır?",
          "In an impact-test rig a weight of mass {m} kg that slides without friction on guide rods is held by an electromagnet and then released. The upper surface of the spring-loaded table below (spring constant {k} N/m) is {h} m below the underside of the weight; the weight sticks to the table. The masses of the table and spring and air resistance are negligible, g = 10 m/s². By how many cm is the spring compressed at most?",
          "In einem Schlagprüfstand wird ein reibungsfrei an Führungsstangen gleitendes Gewicht der Masse {m} kg von einem Elektromagneten gehalten und losgelassen. Die Oberseite des gefederten Tellers darunter (Federkonstante {k} N/m) liegt {h} m unterhalb der Unterseite des Gewichts; das Gewicht bleibt am Teller haften. Massen von Teller und Feder sowie Luftwiderstand sind vernachlässigbar, g = 10 m/s². Um wie viele cm wird die Feder höchstens zusammengedrückt?")),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
