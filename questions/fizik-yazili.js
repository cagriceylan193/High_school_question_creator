// FİZİK · Yazılı sınav soruları (MEB "Yazılıya Hazırlanıyorum" biçiminde)
// Her soru: bağlam metni + 1.1, 1.2 … maddeler; öğrenme çıktısı ve beceri; çözüm ve
// TAM / KISMİ / SIFIR PUAN ölçütleri. Sorular bu proje için özgün olarak yazılmıştır. g = 10 m/s².
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });

  // --- 10.1.1 Sabit hızlı hareket: yetişme -----------------------------------------
  QB.add({
    id: "yazili-hareket-yetisme",
    subject: "fizik", topic: "hareket", grade: 10, level: 2,
    outcome: "FİZ.10.1.1",
    vars: {
      d: { values: [60, 80, 90, 120, 150] },
      vA: { values: [15, 16, 18, 20, 24] },
      vB: { values: [6, 8, 9, 10, 12] },
      t: "d / (vA - vB)",
    },
    where: ["vA > vB", "d % (vA - vB) == 0", "t <= 20"],
    text: T(
      "Düz ve yatay bir yolda aynı yönde sabit hızlarla giden bir otobüs ile bir kamyon arasında t = 0 anında {d} m mesafe vardır. Arkadaki otobüsün hızı {vA} m/s, öndeki kamyonun hızı {vB} m/s'dir. Buna göre aşağıdaki soruları cevaplayınız.",
      "A bus and a lorry travel in the same direction at constant speeds on a straight, level road. At t = 0 they are {d} m apart. The bus behind moves at {vA} m/s and the lorry in front at {vB} m/s. Answer the following questions.",
      "Ein Bus und ein Lkw fahren auf einer geraden, ebenen Straße mit konstanten Geschwindigkeiten in dieselbe Richtung. Bei t = 0 sind sie {d} m voneinander entfernt. Der hintere Bus fährt mit {vA} m/s, der vordere Lkw mit {vB} m/s. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 4, unit: "s", answer: "t",
        text: T("Otobüs kamyona kaç saniye sonra yetişir?", "After how many seconds does the bus catch up with the lorry?", "Nach wie vielen Sekunden holt der Bus den Lkw ein?"),
        partial: [{ points: 2, text: T("Otobüsün kamyona göre bağıl hızını ({=vA-vB} m/s) doğru bulur.", "Finds the speed of the bus relative to the lorry ({=vA-vB} m/s).", "Bestimmt die Relativgeschwindigkeit des Busses zum Lkw ({=vA-vB} m/s).") }],
        solution: T("Bağıl hız {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s.", "Relative speed {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s.", "Relativgeschwindigkeit {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s."),
      },
      {
        kind: "number", points: 3, unit: "m", answer: "vA * t",
        text: T("Otobüs, kamyona yetişene kadar kaç metre yol alır?", "How far does the bus travel until it catches up?", "Welche Strecke legt der Bus bis zum Einholen zurück?"),
        solution: T("x = {vA} · {t} = {=vA*t} m", "x = {vA} · {t} = {=vA*t} m", "x = {vA} · {t} = {=vA*t} m"),
      },
      {
        kind: "number", points: 3, unit: "m", answer: "vB * t",
        text: T("Aynı sürede kamyon kaç metre yol alır?", "How far does the lorry travel in the same time?", "Welche Strecke legt der Lkw in derselben Zeit zurück?"),
        solution: T("x = {vB} · {t} = {=vB*t} m (ya da {=vA*t} − {d})", "x = {vB} · {t} = {=vB*t} m (or {=vA*t} − {d})", "x = {vB} · {t} = {=vB*t} m (oder {=vA*t} − {d})"),
      },
      {
        kind: "text",
        text: T("Otobüs kamyona yetişene kadar geçen süre için iki aracın konum–zaman grafiklerini (otobüsün t = 0 anındaki konumu başlangıç noktası olmak üzere) nasıl çizersiniz? Grafiklerin biçimini, eğimlerini ve kesişme noktasını açıklayınız.",
          "How would you draw the position–time graphs of both vehicles until the bus catches up (taking the bus's position at t = 0 as the origin)? Describe the shape and slopes of the graphs and their point of intersection.",
          "Wie würdest du die Ort-Zeit-Diagramme beider Fahrzeuge bis zum Einholen zeichnen (Ort des Busses bei t = 0 als Nullpunkt)? Beschreibe Form, Steigungen und Schnittpunkt der Graphen."),
        model: T("İki grafik de eğik doğrudur, çünkü hızlar sabittir. Otobüsün doğrusu 0 m'den, kamyonunki {d} m'den başlar. Doğruların eğimleri hızlara eşittir: otobüsünki {vA} m/s, kamyonunki {vB} m/s; otobüsün doğrusu daha diktir. Doğrular t = {t} s anında {=vA*t} m konumunda kesişir; bu nokta yetişme anını ve yerini gösterir.",
          "Both graphs are straight sloping lines because the speeds are constant. The bus's line starts at 0 m, the lorry's at {d} m. The slopes equal the speeds: {vA} m/s for the bus and {vB} m/s for the lorry, so the bus's line is steeper. The lines meet at t = {t} s at {=vA*t} m; this point shows when and where the bus catches up.",
          "Beide Graphen sind Geraden, weil die Geschwindigkeiten konstant sind. Die Gerade des Busses beginnt bei 0 m, die des Lkw bei {d} m. Die Steigungen sind die Geschwindigkeiten: {vA} m/s für den Bus, {vB} m/s für den Lkw; die Gerade des Busses ist steiler. Die Geraden schneiden sich bei t = {t} s im Ort {=vA*t} m; dort holt der Bus den Lkw ein."),
        rubric: [
          { points: 2, text: T("Grafiklerin doğrusal olduğunu (sabit hız) belirtir.", "States that the graphs are straight lines (constant speed).", "Gibt an, dass die Graphen Geraden sind (konstante Geschwindigkeit).") },
          { points: 2, text: T("Başlangıç konumlarını 0 m ve {d} m olarak doğru verir.", "Gives the starting positions 0 m and {d} m correctly.", "Gibt die Anfangsorte 0 m und {d} m richtig an.") },
          { points: 2, text: T("Eğimlerin hızlara eşit olduğunu ve otobüsün grafiğinin daha dik olduğunu belirtir.", "States that the slopes equal the speeds and that the bus's graph is steeper.", "Gibt an, dass die Steigungen den Geschwindigkeiten entsprechen und der Graph des Busses steiler ist.") },
          { points: 2, text: T("Kesişme noktasının yetişme anını ({t} s) ve konumunu ({=vA*t} m) gösterdiğini açıklar.", "Explains that the intersection gives the time ({t} s) and place ({=vA*t} m) of catching up.", "Erklärt, dass der Schnittpunkt Zeit ({t} s) und Ort ({=vA*t} m) des Einholens angibt.") },
        ],
      },
    ],
    // Kurgular: aynı yönde sabit hızlarla yetişme (bağıl hız); bağlam, kapatılacak aralık ve açıklama maddesi değişir.
    scenarios: [
      {}, // 1: otobüs ve kamyon (ana şablon)
      { // 2: polis aracı, hız sınırını aşan otomobili geç harekete geçerek yakalıyor
        vars: {
          vB: { values: [20, 22, 24, 25] },
          vA: { values: [28, 30, 32, 35] },
          t0: { values: [4, 5, 6, 8, 10] },
          d: "vB * t0",
          t: "d / (vA - vB)",
        },
        where: ["d % (vA - vB) == 0", "t <= 40"],
        text: T(
          "Yol kenarında duran bir polis aracının önünden {vB} m/s sabit süratle bir otomobil geçiyor. Polis aracı, otomobil önünden geçtikten {t0} s sonra aynı yönde harekete geçiyor ve hemen {vA} m/s sabit süratle ilerliyor (hızlanma süresini önemsemeyiniz). Buna göre aşağıdaki soruları cevaplayınız.",
          "A car passes a parked police car at a constant {vB} m/s. {t0} s after the car passes, the police car sets off in the same direction and immediately moves at a constant {vA} m/s (ignore the time needed to speed up). Answer the following questions.",
          "Ein Auto fährt mit konstant {vB} m/s an einem parkenden Polizeiwagen vorbei. {t0} s danach fährt der Polizeiwagen in dieselbe Richtung los und bewegt sich sofort mit konstant {vA} m/s (die Anfahrzeit wird vernachlässigt). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 100);
          s.add(f.line(10, 80, 330, 80), f.car(40, 78, 46, ""), f.text(40, 94, f.t({ tr: "polis", en: "police", de: "Polizei" }), { cls: "mut", size: 10 }));
          s.add(f.car(240, 78, 46, ""), f.arrow(270, 50, 306, 50, "acc"), f.text(288, 36, f.$("vB") + " m/s", { cls: "mut" }), f.arrow(70, 50, 106, 50, "acc"), f.text(88, 36, f.$("vA") + " m/s", { cls: "mut" }));
          s.add(f.text(170, 20, f.t({ tr: "polis ", en: "police starts ", de: "Polizei fährt " }) + f.$("t0") + f.t({ tr: " s sonra çıkıyor", en: " s later", de: " s später los" }), { cls: "mut", size: 11 }));
          return s;
        },
        parts: [
          {
            unit: "m", answer: "d",
            text: T("Polis aracı harekete geçtiği anda otomobil polis aracının kaç metre ilerisindedir?", "When the police car sets off, how many metres ahead of it is the car?", "Wie viele Meter ist das Auto beim Losfahren des Polizeiwagens voraus?"),
            partial: [{ points: 2, text: T("Otomobilin {t0} s boyunca sabit süratle gittiğini kullanır.", "Uses that the car moves at constant speed for {t0} s.", "Nutzt, dass das Auto {t0} s lang mit konstanter Geschwindigkeit fährt.") }],
            solution: T("x = {vB} · {t0} = {d} m", "x = {vB} · {t0} = {d} m", "x = {vB} · {t0} = {d} m"),
          },
          {
            unit: "s", answer: "t",
            text: T("Polis aracı, harekete geçtikten kaç saniye sonra otomobile yetişir?", "How many seconds after setting off does the police car catch the car?", "Wie viele Sekunden nach dem Losfahren holt der Polizeiwagen das Auto ein?"),
            solution: T("Bağıl hız {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s.", "Relative speed {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s.", "Relativgeschwindigkeit {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s."),
          },
          {
            unit: "m", answer: "vA * t",
            text: T("Polis aracı, otomobile beklediği noktadan kaç metre uzakta yetişir?", "How far from its waiting point does the police car catch the car?", "In welcher Entfernung vom Wartepunkt holt der Polizeiwagen das Auto ein?"),
            solution: T("x = {vA} · {t} = {=vA*t} m (kontrol: otomobil {vB} · {=t0+t} = {=vB*(t0+t)} m)", "x = {vA} · {t} = {=vA*t} m (check: car {vB} · {=t0+t} = {=vB*(t0+t)} m)", "x = {vA} · {t} = {=vA*t} m (Probe: Auto {vB} · {=t0+t} = {=vB*(t0+t)} m)"),
          },
          {
            text: T("İki aracın konum–zaman grafiklerini (polisin beklediği nokta başlangıç, otomobilin geçtiği an t = 0 olmak üzere) nasıl çizersiniz? Grafiklerin başladığı noktaları, eğimlerini ve kesişme noktasını açıklayınız.",
              "How would you draw the position–time graphs of both cars (origin at the police car's waiting point, t = 0 when the car passes)? Describe where the graphs start, their slopes and their intersection.",
              "Wie würdest du die Ort-Zeit-Diagramme beider Autos zeichnen (Nullpunkt am Wartepunkt der Polizei, t = 0 beim Vorbeifahren)? Beschreibe Anfangspunkte, Steigungen und Schnittpunkt."),
            model: T("Otomobilin grafiği (0 s, 0 m) noktasından başlayan, eğimi {vB} m/s olan bir doğrudur. Polisin grafiği t = {t0} s'ye kadar x = 0'da yatay kalır, sonra eğimi {vA} m/s olan daha dik bir doğru olarak yükselir. Doğrular t = {=t0+t} s anında {=vA*t} m konumunda kesişir; bu nokta yakalama anını ve yerini gösterir.",
              "The car's graph is a straight line from (0 s, 0 m) with slope {vB} m/s. The police car's graph stays horizontal at x = 0 until t = {t0} s and then rises as a steeper line with slope {vA} m/s. The lines meet at t = {=t0+t} s at {=vA*t} m; this point gives when and where the car is caught.",
              "Der Graph des Autos ist eine Gerade ab (0 s, 0 m) mit Steigung {vB} m/s. Der Graph der Polizei bleibt bis t = {t0} s waagerecht bei x = 0 und steigt dann als steilere Gerade mit Steigung {vA} m/s. Die Geraden schneiden sich bei t = {=t0+t} s im Ort {=vA*t} m; dort wird das Auto eingeholt."),
            rubric: [
              { points: 2, text: T("Grafiklerin sabit hız nedeniyle doğrusal olduğunu belirtir.", "States that the graphs are straight lines because the speeds are constant.", "Gibt an, dass die Graphen wegen konstanter Geschwindigkeit Geraden sind.") },
              { points: 2, text: T("Polisin grafiğinin t = {t0} s'ye kadar yatay kaldığını belirtir.", "States that the police graph stays horizontal until t = {t0} s.", "Gibt an, dass der Polizeigraph bis t = {t0} s waagerecht bleibt.") },
              { points: 2, text: T("Eğimleri hızlarla ilişkilendirir; polisin doğrusunun daha dik olduğunu söyler.", "Relates slopes to speeds; says the police line is steeper.", "Verknüpft Steigungen mit Geschwindigkeiten; die Polizeigerade ist steiler.") },
              { points: 2, text: T("Kesişme noktasını ({=t0+t} s, {=vA*t} m) yakalama anı ve yeri olarak yorumlar.", "Interprets the intersection ({=t0+t} s, {=vA*t} m) as time and place of catching.", "Deutet den Schnittpunkt ({=t0+t} s, {=vA*t} m) als Zeit und Ort des Einholens.") },
            ],
          },
        ],
      },
      { // 3: paralel raylarda hızlı trenin yük trenini tamamen geçmesi (boylar toplamı)
        vars: {
          LA: { values: [100, 150, 200] },
          LB: { values: [150, 200, 250, 300] },
          vA: { values: [30, 35, 40] },
          vB: { values: [15, 20, 25] },
          d: "LA + LB",
          t: "d / (vA - vB)",
        },
        where: ["d % (vA - vB) == 0", "t <= 60"],
        text: T(
          "Paralel iki rayda aynı yönde sabit süratlerle giden iki trenden {LA} m uzunluğundaki yolcu treninin sürati {vA} m/s, {LB} m uzunluğundaki yük treninin sürati {vB} m/s'dir. Şekildeki anda yolcu treninin ön ucu yük treninin arka ucuyla aynı hizadadır. Buna göre aşağıdaki soruları cevaplayınız.",
          "Two trains move in the same direction at constant speeds on parallel tracks: a {LA} m long passenger train at {vA} m/s and a {LB} m long freight train at {vB} m/s. At the moment shown, the front of the passenger train is level with the rear of the freight train. Answer the following questions.",
          "Auf zwei parallelen Gleisen fahren zwei Züge mit konstanten Geschwindigkeiten in dieselbe Richtung: ein {LA} m langer Personenzug mit {vA} m/s und ein {LB} m langer Güterzug mit {vB} m/s. Im gezeigten Moment ist die Spitze des Personenzugs auf Höhe des Güterzugendes. Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(360, 116);
          const k = 110 / Math.max(v.LA, v.LB);
          s.add(f.line(10, 46, 350, 46, "thin"), f.line(10, 92, 350, 92, "thin"));
          s.add(f.rect(150, 26, v.LB * k, 18, "obj", 3), f.text(150 + v.LB * k / 2, 16, f.t({ tr: "yük", en: "freight", de: "Güter" }) + " · " + f.$("LB") + " m", { size: 10 }));
          s.add(f.rect(150 - v.LA * k, 72, v.LA * k, 18, "liq", 3), f.text(150 - v.LA * k / 2, 106, f.t({ tr: "yolcu", en: "passenger", de: "Personen" }) + " · " + f.$("LA") + " m", { size: 10 }));
          s.add(f.dashed(150, 14, 150, 100), f.arrow(266, 35, 292, 35, "acc"), f.text(298, 39, f.$("vB") + " m/s", { cls: "mut", size: 10, a: "start" }));
          s.add(f.arrow(156, 81, 182, 81, "acc"), f.text(188, 85, f.$("vA") + " m/s", { cls: "mut", size: 10, a: "start" }));
          return s;
        },
        parts: [
          {
            unit: "s", answer: "t",
            text: T("Yolcu treni yük trenini kaç saniyede tamamen geçer (arka ucu, yük treninin ön ucunu geçene kadar)?", "How many seconds does it take the passenger train to pass the freight train completely (until its rear passes the freight train's front)?", "In wie vielen Sekunden überholt der Personenzug den Güterzug vollständig (bis sein Ende an der Spitze des Güterzugs vorbei ist)?"),
            partial: [{ points: 2, text: T("Kapatılması gereken bağıl yolun {LA} + {LB} = {d} m olduğunu bulur.", "Finds that the relative distance to close is {LA} + {LB} = {d} m.", "Erkennt, dass der relative Weg {LA} + {LB} = {d} m beträgt.") }],
            solution: T("Bağıl yol {LA} + {LB} = {d} m, bağıl hız {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s.", "Relative distance {LA} + {LB} = {d} m, relative speed {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s.", "Relativer Weg {LA} + {LB} = {d} m, Relativgeschwindigkeit {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s."),
          },
          {
            unit: "m", answer: "vA * t",
            text: T("Geçme süresince yolcu treni yere göre kaç metre yol alır?", "How far does the passenger train travel relative to the ground during the overtaking?", "Welche Strecke legt der Personenzug relativ zum Boden während des Überholens zurück?"),
            solution: T("x = {vA} · {t} = {=vA*t} m", "x = {vA} · {t} = {=vA*t} m", "x = {vA} · {t} = {=vA*t} m"),
          },
          {
            unit: "m", answer: "vB * t",
            text: T("Aynı sürede yük treni yere göre kaç metre yol alır?", "How far does the freight train travel relative to the ground in the same time?", "Welche Strecke legt der Güterzug in derselben Zeit relativ zum Boden zurück?"),
            solution: T("x = {vB} · {t} = {=vB*t} m (kontrol: {=vA*t} − {=vB*t} = {d} m)", "x = {vB} · {t} = {=vB*t} m (check: {=vA*t} − {=vB*t} = {d} m)", "x = {vB} · {t} = {=vB*t} m (Probe: {=vA*t} − {=vB*t} = {d} m)"),
          },
          {
            text: T("Geçme süresi hesaplanırken iki trenin uzunluklarının neden toplandığını, yük treninde oturan bir yolcunun gözünden açıklayınız.", "Explain, from the viewpoint of a passenger sitting in the freight train, why the two train lengths are added when calculating the overtaking time.", "Erkläre aus Sicht eines Fahrgasts im Güterzug, warum für die Überholzeit beide Zuglängen addiert werden."),
            model: T("Yük trenindeki yolcuya göre kendi treni durgundur, yolcu treni ise {=vA-vB} m/s bağıl hızla ilerler. Geçme, yolcu treninin ön ucu yük treninin arka ucundayken başlar ve yolcu treninin arka ucu yük treninin ön ucunu geçince biter. Bu sürede yolcu treninin her noktası, yük treninin boyu ({LB} m) artı kendi boyu ({LA} m) kadar bağıl yol alır: {d} m.",
              "For a passenger in the freight train, the freight train is at rest and the passenger train moves at the relative speed {=vA-vB} m/s. Overtaking starts when the front of the passenger train is at the freight train's rear and ends when its rear passes the freight train's front. Every point of the passenger train therefore moves the freight train's length ({LB} m) plus its own length ({LA} m) relative to it: {d} m.",
              "Für einen Fahrgast im Güterzug ruht der Güterzug, der Personenzug fährt mit der Relativgeschwindigkeit {=vA-vB} m/s. Das Überholen beginnt, wenn die Spitze des Personenzugs am Güterzugende ist, und endet, wenn sein Ende die Güterzugspitze passiert. Jeder Punkt des Personenzugs legt also relativ die Güterzuglänge ({LB} m) plus die eigene Länge ({LA} m) zurück: {d} m."),
            rubric: [
              { points: 2, text: T("Yük trenine göre bağıl hızı ({=vA-vB} m/s) kullanır.", "Uses the speed relative to the freight train ({=vA-vB} m/s).", "Verwendet die Relativgeschwindigkeit zum Güterzug ({=vA-vB} m/s).") },
              { points: 2, text: T("Geçmenin başlangıç ve bitiş anlarını doğru tanımlar.", "Defines the start and end of the overtaking correctly.", "Beschreibt Beginn und Ende des Überholens richtig.") },
              { points: 2, text: T("Bağıl yolun iki boyun toplamı olduğunu gerekçelendirir.", "Justifies that the relative distance is the sum of both lengths.", "Begründet, dass der relative Weg die Summe beider Längen ist.") },
              { points: 2, text: T("Sonucu {d} m olarak sayıyla ilişkilendirir.", "Links the result numerically to {d} m.", "Verknüpft das Ergebnis zahlenmäßig mit {d} m.") },
            ],
          },
        ],
      },
      { // 4: 400 m pistte tur bindirme
        vars: {
          vA: { values: [5, 6, 7, 8] },
          vB: { values: [3, 4, 5] },
          d: 400,
          t: "d / (vA - vB)",
        },
        where: ["vA > vB", "d % (vA - vB) == 0", "vB * t >= 400"],
        text: T(
          "Çevresi 400 m olan bir atletizm pistinde iki koşucu aynı çizgiden, aynı anda ve aynı yönde başlıyor. Birinci koşucu {vA} m/s, ikinci koşucu {vB} m/s sabit süratle koşuyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "Two runners start from the same line at the same moment in the same direction on a 400 m athletics track. The first runs at a constant {vA} m/s, the second at a constant {vB} m/s. Answer the following questions.",
          "Auf einer 400-m-Laufbahn starten zwei Läufer gleichzeitig an derselben Linie in dieselbe Richtung. Der erste läuft mit konstant {vA} m/s, der zweite mit konstant {vB} m/s. Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(300, 150);
          s.add(f.path("M 90 20 L 210 20 A 55 55 0 0 1 210 130 L 90 130 A 55 55 0 0 1 90 20 Z", "ln"), f.path("M 92 38 L 208 38 A 37 37 0 0 1 208 112 L 92 112 A 37 37 0 0 1 92 38 Z", "thin"));
          s.add(f.line(150, 112, 150, 130, "ln thick"), f.dot(144, 121, 4), f.dot(156, 121, 4), f.text(150, 98, "400 m", { cls: "mut", size: 11 }));
          s.add(f.arrow(170, 140, 200, 140, "acc"));
          return s;
        },
        parts: [
          {
            unit: "s", answer: "t",
            text: T("Birinci koşucu ikinciye kaç saniye sonra bir tur bindirir (onu arkadan yakalar)?", "After how many seconds does the first runner lap the second (catch up from behind)?", "Nach wie vielen Sekunden überrundet der erste Läufer den zweiten?"),
            partial: [{ points: 2, text: T("Tur bindirmede aradaki yol farkının 400 m olduğunu kullanır.", "Uses that lapping means a distance difference of 400 m.", "Nutzt, dass Überrunden einen Wegunterschied von 400 m bedeutet.") }],
            solution: T("Yol farkı 400 m, bağıl sürat {vA} − {vB} = {=vA-vB} m/s; t = 400 / {=vA-vB} = {t} s.", "Distance difference 400 m, relative speed {vA} − {vB} = {=vA-vB} m/s; t = 400 / {=vA-vB} = {t} s.", "Wegunterschied 400 m, Relativgeschwindigkeit {vA} − {vB} = {=vA-vB} m/s; t = 400 / {=vA-vB} = {t} s."),
          },
          {
            unit: "m", answer: "vA * t",
            text: T("Bu sürede birinci koşucu kaç metre koşmuştur?", "How far has the first runner run in this time?", "Welche Strecke hat der erste Läufer in dieser Zeit zurückgelegt?"),
            solution: T("x = {vA} · {t} = {=vA*t} m", "x = {vA} · {t} = {=vA*t} m", "x = {vA} · {t} = {=vA*t} m"),
          },
          {
            unit: "", answer: "vB * t / 400",
            text: T("Bu anda ikinci koşucu kaç tur tamamlamıştır?", "How many laps has the second runner completed at this moment?", "Wie viele Runden hat der zweite Läufer zu diesem Zeitpunkt zurückgelegt?"),
            solution: T("İkinci koşucunun yolu {vB} · {t} = {=vB*t} m; tur sayısı {=vB*t} / 400 = {=vB*t/400:2}.", "Second runner's distance {vB} · {t} = {=vB*t} m; laps {=vB*t} / 400 = {=vB*t/400:2}.", "Weg des zweiten Läufers {vB} · {t} = {=vB*t} m; Runden {=vB*t} / 400 = {=vB*t/400:2}."),
          },
          {
            text: T("Koşucular aynı noktadan başladığı hâlde, birinci koşucu ikinciyi yakaladığında aldıkları yollar neden eşit değildir? Yol farkının neden tam 400 m olduğunu açıklayınız.", "Although the runners start at the same point, why are their distances not equal when the first catches the second? Explain why the difference is exactly 400 m.", "Warum sind die Wege beim Überrunden nicht gleich, obwohl beide am selben Punkt starten? Erkläre, warum der Unterschied genau 400 m beträgt."),
            model: T("Pist kapalı bir yol olduğundan iki koşucunun aynı yerde olması için yollarının eşit olması gerekmez; yollar arasındaki fark tam tur sayısı kadar olmalıdır. Birinci koşucu daha hızlı olduğundan ikinciyi ilk kez yakaladığında ondan tam bir tur, yani 400 m fazla koşmuştur: {=vA*t} − {=vB*t} = 400 m.",
              "The track is a closed loop, so the runners can be at the same place without equal distances; their distances must differ by a whole number of laps. The first runner is faster, so at the first catch-up it has run exactly one lap (400 m) more: {=vA*t} − {=vB*t} = 400 m.",
              "Die Bahn ist geschlossen, daher können beide am selben Ort sein, ohne gleiche Wege zu haben; die Wege müssen sich um ganze Runden unterscheiden. Der schnellere Läufer ist beim ersten Einholen genau eine Runde (400 m) mehr gelaufen: {=vA*t} − {=vB*t} = 400 m."),
            rubric: [
              { points: 2, text: T("Pistin kapalı yol olduğunu belirtir.", "States that the track is a closed loop.", "Gibt an, dass die Bahn geschlossen ist.") },
              { points: 2, text: T("Aynı yerde olmak için yol farkının tam tur olması gerektiğini açıklar.", "Explains that being at the same place requires a whole-lap difference.", "Erklärt, dass am selben Ort ein Unterschied ganzer Runden nötig ist.") },
              { points: 2, text: T("İlk yakalamada farkın bir tur olduğunu belirtir.", "States that at the first catch-up the difference is one lap.", "Gibt an, dass beim ersten Einholen der Unterschied eine Runde ist.") },
              { points: 2, text: T("Sayısal kontrol yapar ({=vA*t} − {=vB*t} = 400).", "Checks numerically ({=vA*t} − {=vB*t} = 400).", "Prüft zahlenmäßig ({=vA*t} − {=vB*t} = 400).") },
            ],
          },
        ],
      },
      { // 5: yükselen balona dikey olarak yetişen dron; hız–zaman yanılgısı
        vars: {
          d: { values: [20, 30, 40, 60] },
          vB: { values: [1, 2] },
          vA: { values: [3, 4, 5, 6] },
          t: "d / (vA - vB)",
        },
        where: ["d % (vA - vB) == 0"],
        text: T(
          "Bir hava gözlem balonu yerden {d} m yükseklikteyken {vB} m/s sabit süratle düşey olarak yükselmektedir. Bu anda balonun tam altındaki bir dron yerden {vA} m/s sabit süratle düşey olarak yükselmeye başlıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A weather balloon at a height of {d} m rises vertically at a constant {vB} m/s. At that moment a drone directly below it starts rising vertically from the ground at a constant {vA} m/s. Answer the following questions.",
          "Ein Wetterballon in {d} m Höhe steigt senkrecht mit konstant {vB} m/s. In diesem Moment startet eine Drohne direkt darunter vom Boden und steigt senkrecht mit konstant {vA} m/s. Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(240, 190);
          s.add(f.ground(20, 220, 170), f.circle(120, 34, 16, "obj"), f.line(120, 50, 120, 62, "thin"), f.arrow(150, 40, 150, 14, "acc"), f.text(158, 28, f.$("vB") + " m/s", { cls: "mut", size: 10, a: "start" }));
          s.add(f.dron(120, 160, ""), f.arrow(150, 162, 150, 136, "acc"), f.text(158, 150, f.$("vA") + " m/s", { cls: "mut", size: 10, a: "start" }), f.dimV(60, 34, 170, f.$("d") + " m", false));
          return s;
        },
        parts: [
          {
            unit: "s", answer: "t",
            text: T("Dron balona kaç saniye sonra yetişir?", "After how many seconds does the drone reach the balloon?", "Nach wie vielen Sekunden erreicht die Drohne den Ballon?"),
            partial: [{ points: 2, text: T("Dronun balona göre bağıl süratini ({=vA-vB} m/s) bulur.", "Finds the drone's speed relative to the balloon ({=vA-vB} m/s).", "Bestimmt die Relativgeschwindigkeit der Drohne zum Ballon ({=vA-vB} m/s).") }],
            solution: T("Bağıl sürat {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s.", "Relative speed {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s.", "Relativgeschwindigkeit {vA} − {vB} = {=vA-vB} m/s; t = {d} / {=vA-vB} = {t} s."),
          },
          {
            unit: "m", answer: "vA * t",
            text: T("Dron balona yerden kaç metre yükseklikte yetişir?", "At what height above the ground does the drone reach the balloon?", "In welcher Höhe über dem Boden erreicht die Drohne den Ballon?"),
            solution: T("h = {vA} · {t} = {=vA*t} m", "h = {vA} · {t} = {=vA*t} m", "h = {vA} · {t} = {=vA*t} m"),
          },
          {
            unit: "m", answer: "vB * t",
            text: T("Bu sürede balon kaç metre yükselmiştir?", "How far has the balloon risen in this time?", "Um wie viele Meter ist der Ballon in dieser Zeit gestiegen?"),
            solution: T("Δh = {vB} · {t} = {=vB*t} m (kontrol: {d} + {=vB*t} = {=vA*t} m)", "Δh = {vB} · {t} = {=vB*t} m (check: {d} + {=vB*t} = {=vA*t} m)", "Δh = {vB} · {t} = {=vB*t} m (Probe: {d} + {=vB*t} = {=vA*t} m)"),
          },
          {
            text: T("Bir öğrenci, dron ile balonun hız–zaman grafiklerini çiziyor ve dronun balona \"grafiklerin kesiştiği anda\" yetiştiğini söylüyor. Bu düşünceyi değerlendiriniz; yetişme anının hız–zaman grafiğinden nasıl bulunacağını açıklayınız.",
              "A student draws the velocity–time graphs of the drone and the balloon and says the drone reaches the balloon \"when the graphs intersect\". Evaluate this idea and explain how the meeting time is found from the velocity–time graphs.",
              "Ein Schüler zeichnet die Geschwindigkeit-Zeit-Diagramme von Drohne und Ballon und sagt, die Drohne erreiche den Ballon, \"wenn sich die Graphen schneiden\". Beurteile das und erkläre, wie man den Zeitpunkt aus den Diagrammen bestimmt."),
            model: T("Düşünce yanlıştır. Hızlar sabit olduğundan iki grafik de yatay doğrudur ({vA} m/s ve {vB} m/s) ve hiç kesişmez. Hız–zaman grafiğinin altındaki alan alınan yolu verir. Dronun balona yetişmesi için dronun grafiğinin altındaki alan, balonunkinden başlangıç aralığı kadar ({d} m) fazla olmalıdır: ({vA} − {vB}) · t = {d}, t = {t} s.",
              "The idea is wrong. The speeds are constant, so both graphs are horizontal lines ({vA} m/s and {vB} m/s) and never intersect. The area under a velocity–time graph gives the distance. The drone reaches the balloon when the area under its graph exceeds the balloon's by the initial gap ({d} m): ({vA} − {vB}) · t = {d}, t = {t} s.",
              "Die Aussage ist falsch. Die Geschwindigkeiten sind konstant, beide Graphen sind waagerechte Geraden ({vA} m/s und {vB} m/s) und schneiden sich nie. Die Fläche unter dem Graphen ist der Weg. Die Drohne erreicht den Ballon, wenn ihre Fläche die des Ballons um den Anfangsabstand ({d} m) übertrifft: ({vA} − {vB}) · t = {d}, t = {t} s."),
            rubric: [
              { points: 2, text: T("Düşüncenin yanlış olduğunu belirtir.", "States that the idea is wrong.", "Gibt an, dass die Aussage falsch ist.") },
              { points: 2, text: T("Grafiklerin yatay doğrular olduğunu ve kesişmediğini söyler.", "Says the graphs are horizontal lines that do not intersect.", "Sagt, dass die Graphen waagerechte, sich nicht schneidende Geraden sind.") },
              { points: 2, text: T("Grafik altındaki alanın yol olduğunu kullanır.", "Uses that the area under the graph is the distance.", "Nutzt, dass die Fläche unter dem Graphen der Weg ist.") },
              { points: 2, text: T("Alan farkını başlangıç aralığına eşitleyerek t = {t} s bulur.", "Sets the area difference equal to the initial gap and finds t = {t} s.", "Setzt die Flächendifferenz gleich dem Anfangsabstand und erhält t = {t} s.") },
            ],
          },
        ],
      },
    ],

  });

  // --- 10.1.2 İvme ve hız değişimi: hız göstergesi tablosu ----------------------------
  QB.add({
    id: "yazili-hareket-ivme-tablo",
    subject: "fizik", topic: "hareket", grade: 10, level: 2,
    outcome: "FİZ.10.1.2",
    vars: {
      v0: { values: [2, 4, 5, 6, 8] },
      a: { values: [1.5, 2, 2.5, 3] },
      dt: { values: [2] },
    },
    text: T(
      "Bir sürücü, düz bir yolda hızlanırken aracın hız göstergesini her 2 saniyede bir okuyup tabloya yazıyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "A driver speeding up on a straight road reads the speedometer every 2 seconds and records the readings in the table. Answer the following questions.",
      "Eine Fahrerin beschleunigt auf einer geraden Straße und liest alle 2 Sekunden den Tacho ab. Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(400, 82);
      s.add(f.table(10, 8, [120, 65, 65, 65, 65], 32, [
        [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", "2", "4", "6"],
        [f.t({ tr: "Hız (m/s)", en: "Speed (m/s)", de: "Geschw. (m/s)" }), f.n(v.v0), f.n(v.v0 + 2 * v.a), f.n(v.v0 + 4 * v.a), f.n(v.v0 + 6 * v.a)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "number", points: 4, unit: "m/s²", answer: "a", decimals: 1,
        text: T("Aracın ivmesi kaç m/s²'dir?", "What is the car's acceleration in m/s²?", "Wie groß ist die Beschleunigung in m/s²?"),
        partial: [{ points: 2, text: T("Her 2 s'deki hız değişimini ({=2*a} m/s) doğru bulur.", "Finds the change of speed in each 2 s ({=2*a} m/s).", "Bestimmt die Geschwindigkeits­änderung je 2 s ({=2*a} m/s).") }],
        solution: T("a = Δv / Δt = {=2*a} / 2 = {a} m/s²", "a = Δv / Δt = {=2*a} / 2 = {a} m/s²", "a = Δv / Δt = {=2*a} / 2 = {a} m/s²"),
      },
      {
        kind: "select", points: 3,
        text: T("Aracın ivmesi bu 6 saniye boyunca nasıldır?", "How does the acceleration behave during these 6 seconds?", "Wie verhält sich die Beschleunigung in diesen 6 Sekunden?"),
        options: [T("Sabittir", "Constant", "Konstant"), T("Artmaktadır", "Increasing", "Zunehmend"), T("Azalmaktadır", "Decreasing", "Abnehmend")],
        answer: "1",
        solution: T("Eşit zaman aralıklarında hız eşit miktarda ({=2*a} m/s) arttığı için ivme sabittir.", "The speed increases by the same amount ({=2*a} m/s) in equal time intervals, so the acceleration is constant.", "Die Geschwindigkeit nimmt in gleichen Zeitabschnitten um denselben Betrag ({=2*a} m/s) zu; die Beschleunigung ist konstant."),
      },
      {
        kind: "number", points: 4, unit: "m/s", answer: "v0 + 10 * a",
        text: T("Araç aynı ivmeyle hızlanmaya devam ederse t = 10 s anında hızı kaç m/s olur?", "If the car keeps the same acceleration, what is its speed at t = 10 s?", "Welche Geschwindigkeit hat das Auto bei t = 10 s, wenn es gleichmäßig weiter beschleunigt?"),
        partial: [{ points: 2, text: T("v = v₀ + a·t bağıntısını doğru yazar.", "Writes v = v₀ + a·t correctly.", "Schreibt v = v₀ + a·t richtig auf.") }],
        solution: T("v = {v0} + {a} · 10 = {=v0+10*a} m/s", "v = {v0} + {a} · 10 = {=v0+10*a} m/s", "v = {v0} + {a} · 10 = {=v0+10*a} m/s"),
      },
      {
        kind: "text",
        text: T("İvme kavramını bu tablodaki verileri kullanarak kendi cümlelerinizle açıklayınız.", "Explain the concept of acceleration in your own words using the data in this table.", "Erkläre den Begriff Beschleunigung mit eigenen Worten anhand der Tabellenwerte."),
        model: T("İvme, hızın birim zamandaki değişimidir. Bu araçta hız her 2 saniyede {=2*a} m/s, yani her saniyede {a} m/s artmaktadır; bu yüzden ivme {a} m/s²'dir. Hız eşit zamanlarda eşit miktar arttığı için ivme sabittir.",
          "Acceleration is the change of velocity per unit time. Here the speed increases by {=2*a} m/s every 2 seconds, i.e. by {a} m/s every second, so the acceleration is {a} m/s². Because the speed grows by equal amounts in equal times, the acceleration is constant.",
          "Beschleunigung ist die Änderung der Geschwindigkeit pro Zeiteinheit. Hier steigt die Geschwindigkeit alle 2 Sekunden um {=2*a} m/s, also pro Sekunde um {a} m/s; die Beschleunigung beträgt {a} m/s². Da sie in gleichen Zeiten gleich stark zunimmt, ist die Beschleunigung konstant."),
        rubric: [
          { points: 2, text: T("İvmeyi hızın birim zamandaki değişimi olarak tanımlar.", "Defines acceleration as the change of velocity per unit time.", "Definiert Beschleunigung als Geschwindigkeits­änderung pro Zeit.") },
          { points: 2, text: T("Tablodan saniyedeki hız artışını ({a} m/s) gösterir.", "Shows from the table the increase of speed per second ({a} m/s).", "Zeigt mit der Tabelle die Zunahme pro Sekunde ({a} m/s).") },
          { points: 1, text: T("Eşit zamanda eşit hız değişimini sabit ivmeyle ilişkilendirir.", "Links equal changes in equal times to constant acceleration.", "Verknüpft gleiche Änderungen in gleichen Zeiten mit konstanter Beschleunigung.") },
        ],
      },
    ],
    // Kurgular: ivme = Δv / Δt; veri biçimi (tablo/grafik), hızlanma–yavaşlama, değişen ivme ve tepe noktası yanılgısı.
    scenarios: [
      {}, // 1: hızlanan otomobil, hız göstergesi tablosu (ana şablon)
      { // 2: frenleyen bisikletli; ivme hıza zıt
        vars: {
          v0: { values: [8, 9, 10, 12] },
          a: { values: [0.5, 1, 1.5, 2] },
        },
        where: "v0 - 3 * a > 0",
        text: T(
          "Düz bir yolda giden bir bisikletli frenlemeye başlıyor. Bisikletin hız ölçeri frenlemenin başladığı andan itibaren her saniye okunarak tabloya yazılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A cyclist on a straight road starts to brake. From the moment braking begins, the bike computer is read every second and the values are written in the table. Answer the following questions.",
          "Ein Radfahrer auf gerader Straße beginnt zu bremsen. Ab Bremsbeginn wird der Fahrradtacho jede Sekunde abgelesen und in die Tabelle eingetragen. Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(400, 106);
          s.add(f.table(10, 8, [120, 65, 65, 65, 65], 32, [
            [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", "1", "2", "3"],
            [f.t({ tr: "Hız (m/s)", en: "Speed (m/s)", de: "Geschw. (m/s)" }), f.n(v.v0), f.n(v.v0 - v.a), f.n(v.v0 - 2 * v.a), f.n(v.v0 - 3 * v.a)],
          ]));
          s.add(f.text(10, 96, f.t({ tr: "Bisiklet hız ölçeri: frenleme anından itibaren", en: "Bike computer, read from the start of braking", de: "Fahrradtacho, ab Bremsbeginn" }), { cls: "mut", size: 11, a: "start" }));
          return s;
        },
        parts: [
          {
            text: T("Bisikletlinin ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the cyclist's acceleration in m/s²?", "Wie groß ist der Betrag der Beschleunigung in m/s²?"),
            partial: [{ points: 2, text: T("Her saniyedeki hız azalmasını ({a} m/s) doğru bulur.", "Finds the decrease of speed each second ({a} m/s).", "Bestimmt die Abnahme der Geschwindigkeit pro Sekunde ({a} m/s).") }],
            solution: T("a = Δv / Δt = ({=v0-3*a} − {v0}) / 3 = −{a} m/s²; büyüklüğü {a} m/s².", "a = Δv / Δt = ({=v0-3*a} − {v0}) / 3 = −{a} m/s²; magnitude {a} m/s².", "a = Δv / Δt = ({=v0-3*a} − {v0}) / 3 = −{a} m/s²; Betrag {a} m/s²."),
          },
          {
            text: T("Frenleme sırasında ivmenin yönü, hareket yönüne göre nasıldır?", "During braking, how is the direction of the acceleration related to the direction of motion?", "Wie ist die Richtung der Beschleunigung beim Bremsen relativ zur Bewegungsrichtung?"),
            options: [T("Aynı yöndedir", "Same direction", "Gleiche Richtung"), T("Zıt yöndedir", "Opposite direction", "Entgegengesetzt"), T("İvme yoktur", "There is no acceleration", "Keine Beschleunigung")],
            answer: "2",
            solution: T("Hız azaldığı için Δv hareket yönüne zıttır; ivme de Δv ile aynı yönde, yani harekete zıttır.", "The speed decreases, so Δv points opposite to the motion; the acceleration has the direction of Δv, i.e. opposite to the motion.", "Die Geschwindigkeit nimmt ab, Δv zeigt gegen die Bewegung; die Beschleunigung hat die Richtung von Δv, also entgegengesetzt."),
          },
          {
            unit: "s", answer: "v0 / a", decimals: 1,
            text: T("Bisikletli aynı ivmeyle yavaşlamaya devam ederse frenlemeye başladıktan kaç saniye sonra durur?", "If the cyclist keeps slowing down at the same rate, how many seconds after braking begins does the bike stop?", "Nach wie vielen Sekunden ab Bremsbeginn steht das Rad, wenn es gleichmäßig weiter abbremst?"),
            partial: [{ points: 2, text: T("v = v₀ − a·t = 0 koşulunu yazar.", "Writes the condition v = v₀ − a·t = 0.", "Schreibt die Bedingung v = v₀ − a·t = 0.") }],
            solution: T("0 = {v0} − {a} · t → t = {v0} / {a} = {=v0/a:1} s", "0 = {v0} − {a} · t → t = {v0} / {a} = {=v0/a:1} s", "0 = {v0} − {a} · t → t = {v0} / {a} = {=v0/a:1} s"),
          },
          {
            text: T("Bir arkadaşınız \"İvmesi olan bir cisim hızlanıyordur.\" diyor. Bu düşünceyi tablodaki verilerle değerlendiriniz.", "A friend says: \"An object that has an acceleration is speeding up.\" Evaluate this with the data in the table.", "Jemand sagt: \"Ein Körper mit Beschleunigung wird schneller.\" Beurteile das mit den Tabellenwerten."),
            model: T("Düşünce yanlıştır. İvme, hızın birim zamandaki değişimidir; hız artabilir de azalabilir de. Tabloda hız her saniye {a} m/s azalıyor, yani bisikletin ivmesi vardır (büyüklüğü {a} m/s²) ama bisiklet yavaşlıyor. İvme hareket yönüyle aynı yöndeyse cisim hızlanır, zıt yöndeyse yavaşlar.",
              "The idea is wrong. Acceleration is the change of velocity per unit time; the speed can increase or decrease. In the table the speed drops by {a} m/s each second, so the bike has an acceleration ({a} m/s²) but slows down. If the acceleration points along the motion the object speeds up; if opposite, it slows down.",
              "Die Aussage ist falsch. Beschleunigung ist die Geschwindigkeits­änderung pro Zeit; die Geschwindigkeit kann zu- oder abnehmen. In der Tabelle sinkt sie jede Sekunde um {a} m/s: Das Rad hat eine Beschleunigung ({a} m/s²), wird aber langsamer. Zeigt die Beschleunigung in Bewegungsrichtung, wird der Körper schneller, sonst langsamer."),
            rubric: [
              { points: 2, text: T("Düşüncenin yanlış olduğunu belirtir.", "States that the idea is wrong.", "Gibt an, dass die Aussage falsch ist.") },
              { points: 2, text: T("Tablodan hızın azaldığını ve ivmenin sıfır olmadığını gösterir.", "Shows from the table that the speed decreases while the acceleration is not zero.", "Zeigt mit der Tabelle, dass die Geschwindigkeit sinkt und die Beschleunigung nicht null ist.") },
              { points: 1, text: T("Hızlanma/yavaşlamayı ivme ile hareket yönünün ilişkisine bağlar.", "Links speeding up/slowing down to the relative direction of acceleration and motion.", "Verknüpft Schneller- oder Langsamerwerden mit der Richtung von Beschleunigung und Bewegung.") },
            ],
          },
        ],
      },
      { // 3: elektrikli test aracı, hız–zaman grafiği; yol = alan
        vars: {
          v0: { values: [0, 2, 4, 6] },
          a: { values: [1.5, 2, 3, 4] },
        },
        text: T(
          "Bir test pistinde düz bir yolda hareket eden elektrikli bir aracın 0–6 s aralığındaki hız–zaman grafiği şekildeki gibidir. Buna göre aşağıdaki soruları cevaplayınız.",
          "The velocity–time graph of an electric test car on a straight track between 0 and 6 s is shown. Answer the following questions.",
          "Das Geschwindigkeit-Zeit-Diagramm eines Elektro-Testwagens auf gerader Strecke zwischen 0 und 6 s ist abgebildet. Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 210);
          const v6 = v.v0 + 6 * v.a;
          s.add(f.graph({
            x: 60, y: 30, w: 220, h: 140, xmax: 7, ymax: v6 * 1.15,
            xticks: [2, 4, 6], yticks: [v.v0, v.v0 + 2 * v.a, v6].filter((y) => y), fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", yLabel: f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschw. (m/s)" }), pts: [[0, v.v0], [6, v6]],
          }));
          return s;
        },
        parts: [
          {
            text: T("Aracın ivmesi kaç m/s²'dir?", "What is the car's acceleration in m/s²?", "Wie groß ist die Beschleunigung in m/s²?"),
            partial: [{ points: 2, text: T("İvmenin grafiğin eğimi olduğunu kullanır.", "Uses that the acceleration is the slope of the graph.", "Nutzt, dass die Beschleunigung die Steigung des Graphen ist.") }],
            solution: T("Eğim: a = ({=v0+6*a} − {v0}) / 6 = {a} m/s²", "Slope: a = ({=v0+6*a} − {v0}) / 6 = {a} m/s²", "Steigung: a = ({=v0+6*a} − {v0}) / 6 = {a} m/s²"),
          },
          {
            text: T("Grafiğe göre aracın ivmesi 0–6 s aralığında nasıldır?", "According to the graph, how does the car's acceleration behave between 0 and 6 s?", "Wie verhält sich die Beschleunigung laut Diagramm zwischen 0 und 6 s?"),
            solution: T("Grafik eğimi sabit bir doğru olduğu için ivme sabittir.", "The graph is a straight line with constant slope, so the acceleration is constant.", "Der Graph ist eine Gerade mit konstanter Steigung, die Beschleunigung ist konstant."),
          },
          {
            unit: "m", answer: "6 * v0 + 18 * a",
            text: T("Araç 0–6 s aralığında kaç metre yol alır?", "How far does the car travel between 0 and 6 s?", "Welche Strecke legt das Auto zwischen 0 und 6 s zurück?"),
            partial: [{ points: 2, text: T("Yolun grafiğin altındaki alan olduğunu belirtir.", "States that the distance is the area under the graph.", "Gibt an, dass der Weg die Fläche unter dem Graphen ist.") }],
            solution: T("Alan (yamuk): ({v0} + {=v0+6*a}) / 2 · 6 = {=6*v0+18*a} m", "Area (trapezium): ({v0} + {=v0+6*a}) / 2 · 6 = {=6*v0+18*a} m", "Fläche (Trapez): ({v0} + {=v0+6*a}) / 2 · 6 = {=6*v0+18*a} m"),
          },
          {
            text: T("Hız–zaman grafiğinin eğiminin ve altındaki alanın bu hareket için neyi gösterdiğini açıklayınız.", "Explain what the slope of the velocity–time graph and the area under it represent for this motion.", "Erkläre, was Steigung und Fläche des Geschwindigkeit-Zeit-Diagramms für diese Bewegung bedeuten."),
            model: T("Eğim, hız değişiminin süreye oranıdır; yani ivmeyi verir: her saniye hız {a} m/s artar, a = {a} m/s². Grafiğin altındaki alan hız ile sürenin çarpımına karşılık gelir; yani alınan yolu verir: 0–6 s'de {=6*v0+18*a} m. Doğru eğimli olduğu için ivme sabit, alan bir yamuktur.",
              "The slope is the change of velocity divided by time, i.e. the acceleration: the speed rises by {a} m/s every second, a = {a} m/s². The area under the graph corresponds to velocity × time, i.e. the distance: {=6*v0+18*a} m in 0–6 s. The line is straight, so the acceleration is constant and the area is a trapezium.",
              "Die Steigung ist Geschwindigkeits­änderung durch Zeit, also die Beschleunigung: pro Sekunde {a} m/s mehr, a = {a} m/s². Die Fläche entspricht Geschwindigkeit × Zeit, also dem Weg: {=6*v0+18*a} m in 0–6 s. Da der Graph gerade ist, ist die Beschleunigung konstant und die Fläche ein Trapez."),
            rubric: [
              { points: 2, text: T("Eğimin ivmeyi verdiğini açıklar.", "Explains that the slope gives the acceleration.", "Erklärt, dass die Steigung die Beschleunigung ist.") },
              { points: 2, text: T("Alanın alınan yolu verdiğini açıklar.", "Explains that the area gives the distance.", "Erklärt, dass die Fläche der Weg ist.") },
              { points: 1, text: T("Değerleri ({a} m/s², {=6*v0+18*a} m) grafikle ilişkilendirir.", "Links the values ({a} m/s², {=6*v0+18*a} m) to the graph.", "Verknüpft die Werte ({a} m/s², {=6*v0+18*a} m) mit dem Diagramm.") },
            ],
          },
        ],
      },
      { // 4: kısa mesafe koşucusu; ivme azalıyor ama hız artıyor
        vars: {
          u: { values: [1, 1.5, 2, 2.5] },
        },
        text: T(
          "Bir kısa mesafe koşucusu çıkış bloklarından durgun hâlden fırlıyor. Antrenörün hız ölçerle her saniye kaydettiği hız değerleri tabloda verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
          "A sprinter starts from rest out of the starting blocks. The coach's speed gun records the speed every second, as given in the table. Answer the following questions.",
          "Ein Sprinter startet aus dem Startblock aus der Ruhe. Die Geschwindigkeit wird vom Trainer jede Sekunde gemessen (Tabelle). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(400, 106);
          s.add(f.table(10, 8, [120, 65, 65, 65, 65], 32, [
            [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", "1", "2", "3"],
            [f.t({ tr: "Hız (m/s)", en: "Speed (m/s)", de: "Geschw. (m/s)" }), "0", f.n(3 * v.u), f.n(5 * v.u), f.n(6 * v.u)],
          ]));
          s.add(f.text(10, 96, f.t({ tr: "Hız tabancası ölçümü: çıkış bloklarından", en: "Speed-gun readings from the starting blocks", de: "Radarpistole: Start aus dem Block" }), { cls: "mut", size: 11, a: "start" }));
          return s;
        },
        parts: [
          {
            answer: "2 * u",
            text: T("Koşucunun 0–3 s aralığındaki ortalama ivmesi kaç m/s²'dir?", "What is the sprinter's average acceleration between 0 and 3 s in m/s²?", "Wie groß ist die mittlere Beschleunigung zwischen 0 und 3 s in m/s²?"),
            partial: [{ points: 2, text: T("Toplam hız değişimini ({=6*u} m/s) doğru bulur.", "Finds the total change of speed ({=6*u} m/s).", "Bestimmt die gesamte Geschwindigkeits­änderung ({=6*u} m/s).") }],
            solution: T("a_ort = ({=6*u} − 0) / 3 = {=2*u} m/s²", "a_avg = ({=6*u} − 0) / 3 = {=2*u} m/s²", "a_m = ({=6*u} − 0) / 3 = {=2*u} m/s²"),
          },
          {
            text: T("Koşucunun ivmesi bu 3 saniye boyunca nasıl değişmektedir?", "How does the sprinter's acceleration change during these 3 seconds?", "Wie ändert sich die Beschleunigung in diesen 3 Sekunden?"),
            answer: "3",
            solution: T("Her saniyedeki hız artışı {=3*u}, {=2*u}, {u} m/s olarak küçüldüğü için ivme azalmaktadır.", "The increases per second are {=3*u}, {=2*u}, {u} m/s and get smaller, so the acceleration decreases.", "Die Zunahmen pro Sekunde sind {=3*u}, {=2*u}, {u} m/s und werden kleiner; die Beschleunigung nimmt ab."),
          },
          {
            unit: "m/s²", answer: "u",
            text: T("Koşucunun 2–3 s aralığındaki ortalama ivmesi kaç m/s²'dir?", "What is the sprinter's average acceleration between 2 and 3 s in m/s²?", "Wie groß ist die mittlere Beschleunigung zwischen 2 und 3 s in m/s²?"),
            partial: [{ points: 2, text: T("Yalnız 2–3 s aralığındaki hız değişimini kullanır.", "Uses only the change of speed between 2 and 3 s.", "Verwendet nur die Änderung zwischen 2 und 3 s.") }],
            solution: T("a = ({=6*u} − {=5*u}) / 1 = {u} m/s²", "a = ({=6*u} − {=5*u}) / 1 = {u} m/s²", "a = ({=6*u} − {=5*u}) / 1 = {u} m/s²"),
          },
          {
            text: T("Koşucunun ivmesi azaldığı hâlde hızı neden artmaya devam etmektedir? Açıklayınız.", "Why does the sprinter's speed keep increasing although the acceleration decreases? Explain.", "Warum nimmt die Geschwindigkeit weiter zu, obwohl die Beschleunigung abnimmt? Erkläre."),
            model: T("İvme hızın ne kadar hızlı değiştiğini gösterir, hızın kendisini değil. İvme hâlâ pozitif ve hareket yönünde olduğu sürece hız artar; yalnızca her saniyedeki artış küçülür ({=3*u}, {=2*u}, {u} m/s). İvme sıfır olunca hız sabitlenir, ancak harekete zıt olursa hız azalır.",
              "Acceleration tells how fast the velocity changes, not the velocity itself. As long as it is positive (along the motion) the speed increases; only the increase per second gets smaller ({=3*u}, {=2*u}, {u} m/s). When the acceleration becomes zero the speed stays constant; only an acceleration opposite to the motion would reduce it.",
              "Die Beschleunigung gibt an, wie schnell sich die Geschwindigkeit ändert, nicht die Geschwindigkeit selbst. Solange sie positiv ist (in Bewegungsrichtung), steigt die Geschwindigkeit; nur der Zuwachs pro Sekunde wird kleiner ({=3*u}, {=2*u}, {u} m/s). Bei null bleibt sie konstant; erst eine Gegenbeschleunigung verringert sie."),
            rubric: [
              { points: 2, text: T("İvmenin hızın değişim hızı olduğunu belirtir.", "States that acceleration is the rate of change of velocity.", "Gibt an, dass Beschleunigung die Änderungsrate der Geschwindigkeit ist.") },
              { points: 2, text: T("İvme pozitif kaldıkça hızın arttığını tablodaki artışlarla gösterir.", "Shows with the table increases that the speed rises while the acceleration stays positive.", "Zeigt mit den Zunahmen, dass die Geschwindigkeit bei positiver Beschleunigung steigt.") },
              { points: 1, text: T("Hızın azalması için ivmenin harekete zıt olması gerektiğini belirtir.", "States that the speed decreases only if the acceleration opposes the motion.", "Gibt an, dass die Geschwindigkeit nur bei Gegenbeschleunigung sinkt.") },
            ],
          },
        ],
      },
      { // 5: başka bir gezegende yukarı atılan top; tepe noktasında ivme
        vars: {
          g: { values: [2, 4, 5, 6, 8] },
          v0: { values: [30, 36, 40, 48] },
        },
        where: "v0 > 3 * g",
        text: T(
          "Atmosferi önemsenmeyen bir gezegende bir astronot, bir topu düşey olarak yukarı fırlatıyor. Topun hızı (yukarı yön +) her saniye ölçülerek tabloya yazılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "On a planet whose atmosphere can be neglected, an astronaut throws a ball vertically upwards. The ball's velocity (upwards +) is measured every second and written in the table. Answer the following questions.",
          "Auf einem Planeten ohne nennenswerte Atmosphäre wirft eine Astronautin einen Ball senkrecht nach oben. Die Geschwindigkeit (nach oben +) wird jede Sekunde gemessen (Tabelle). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(400, 106);
          s.add(f.table(10, 8, [120, 65, 65, 65, 65], 32, [
            [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", "1", "2", "3"],
            [f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschw. (m/s)" }), f.n(v.v0), f.n(v.v0 - v.g), f.n(v.v0 - 2 * v.g), f.n(v.v0 - 3 * v.g)],
          ]));
          s.add(f.text(10, 96, f.t({ tr: "Yukarı yön (+); atmosfersiz gezegen", en: "Upwards is positive; planet without atmosphere", de: "Aufwärts positiv; Planet ohne Atmosphäre" }), { cls: "mut", size: 11, a: "start" }));
          return s;
        },
        parts: [
          {
            answer: "g",
            text: T("Bu gezegende yer çekimi ivmesinin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the gravitational acceleration on this planet in m/s²?", "Wie groß ist der Betrag der Fallbeschleunigung auf diesem Planeten in m/s²?"),
            partial: [{ points: 2, text: T("Her saniyedeki hız değişimini ({g} m/s) doğru bulur.", "Finds the change of velocity each second ({g} m/s).", "Bestimmt die Änderung pro Sekunde ({g} m/s).") }],
            solution: T("a = ({=v0-3*g} − {v0}) / 3 = −{g} m/s²; büyüklüğü {g} m/s².", "a = ({=v0-3*g} − {v0}) / 3 = −{g} m/s²; magnitude {g} m/s².", "a = ({=v0-3*g} − {v0}) / 3 = −{g} m/s²; Betrag {g} m/s²."),
          },
          {
            text: T("Top en yüksek noktadayken ivmesi için ne söylenebilir?", "What can be said about the ball's acceleration at the highest point?", "Was gilt für die Beschleunigung des Balls im höchsten Punkt?"),
            options: [T("Sıfırdır", "It is zero", "Sie ist null"), T("{g} m/s² büyüklüğünde ve aşağı yönlüdür", "It has magnitude {g} m/s² and points down", "Betrag {g} m/s², nach unten"), T("{g} m/s² büyüklüğünde ve yukarı yönlüdür", "It has magnitude {g} m/s² and points up", "Betrag {g} m/s², nach oben")],
            answer: "2",
            solution: T("Topa yalnız yer çekimi etki eder; ivme her an {g} m/s² ve aşağı yönlüdür, tepe noktasında da değişmez.", "Only gravity acts on the ball; the acceleration is {g} m/s² downwards at every instant, also at the top.", "Nur die Schwerkraft wirkt; die Beschleunigung ist jederzeit {g} m/s² nach unten, auch im höchsten Punkt."),
          },
          {
            unit: "s", answer: "v0 / g", decimals: 1,
            text: T("Top atıldıktan kaç saniye sonra en yüksek noktaya ulaşır?", "How many seconds after the throw does the ball reach its highest point?", "Nach wie vielen Sekunden erreicht der Ball den höchsten Punkt?"),
            partial: [{ points: 2, text: T("Tepe noktasında hızın sıfır olduğunu kullanır.", "Uses that the velocity is zero at the top.", "Nutzt, dass die Geschwindigkeit oben null ist.") }],
            solution: T("0 = {v0} − {g} · t → t = {v0} / {g} = {=v0/g:1} s", "0 = {v0} − {g} · t → t = {v0} / {g} = {=v0/g:1} s", "0 = {v0} − {g} · t → t = {v0} / {g} = {=v0/g:1} s"),
          },
          {
            text: T("Tepe noktasında topun hızı sıfır olduğu hâlde ivmesinin neden sıfır olmadığını açıklayınız.", "Explain why the ball's acceleration is not zero at the highest point although its velocity is zero there.", "Erkläre, warum die Beschleunigung im höchsten Punkt nicht null ist, obwohl die Geschwindigkeit dort null ist."),
            model: T("İvme hızın değeri değil, hızın değişimidir. Tepe noktasında hız bir an sıfırdır ama değişmeye devam eder: hemen önce +, hemen sonra − olur. Hız her saniye {g} m/s azaldığından ivme tepe noktasında da {g} m/s² ve aşağı yönlüdür. İvme sıfır olsaydı top tepede asılı kalırdı.",
              "Acceleration is the change of velocity, not its value. At the top the velocity is zero for an instant but keeps changing: just before it is +, just after it is −. The velocity drops by {g} m/s every second, so at the top the acceleration is still {g} m/s² downwards. With zero acceleration the ball would stay hanging at the top.",
              "Beschleunigung ist die Änderung der Geschwindigkeit, nicht ihr Wert. Oben ist die Geschwindigkeit kurz null, ändert sich aber weiter: kurz davor +, kurz danach −. Sie sinkt jede Sekunde um {g} m/s, daher ist die Beschleunigung auch oben {g} m/s² nach unten. Wäre sie null, bliebe der Ball oben stehen."),
            rubric: [
              { points: 2, text: T("İvmenin hızın değişimi olduğunu belirtir.", "States that acceleration is the change of velocity.", "Gibt an, dass Beschleunigung die Geschwindigkeits­änderung ist.") },
              { points: 2, text: T("Tepe noktasında hızın işaret değiştirdiğini/değişmeye devam ettiğini açıklar.", "Explains that the velocity keeps changing (changes sign) at the top.", "Erklärt, dass sich die Geschwindigkeit oben weiter ändert (Vorzeichenwechsel).") },
              { points: 1, text: T("İvmenin {g} m/s² ve aşağı yönlü kaldığını belirtir.", "States that the acceleration stays {g} m/s² downwards.", "Gibt an, dass die Beschleunigung {g} m/s² nach unten bleibt.") },
            ],
          },
        ],
      },
    ],

  });

  // --- 10.1.3 Hareket grafiğinden matematiksel model ---------------------------------
  QB.add({
    id: "yazili-hareket-grafik-model",
    subject: "fizik", topic: "hareket", grade: 10, level: 3,
    outcome: "FİZ.10.1.3",
    vars: {
      v1: { values: [10, 12, 15, 20] },
      t1: { values: [4, 5] },
      t2: { values: [10, 12] },
      ad: { type: "name" },
    },
    text: T(
      "{ad}, bir bisiklet yarışında durgun hâlden başlayarak düz bir yolda ilk {t1} s boyunca düzgün hızlanıyor ve {v1} m/s hıza ulaşıyor; ardından t = {t2} s anına kadar bu hızla gidiyor. Aşağıdaki tabloda bisikletin hızı verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
      "In a cycle race, {ad} starts from rest on a straight road, speeds up uniformly for the first {t1} s to {v1} m/s and then rides at this speed until t = {t2} s. The table gives the bicycle's speed. Answer the following questions.",
      "Bei einem Radrennen startet {ad} aus der Ruhe auf gerader Strecke, beschleunigt in den ersten {t1} s gleichmäßig auf {v1} m/s und fährt dann bis t = {t2} s mit dieser Geschwindigkeit. Die Tabelle zeigt die Geschwindigkeit. Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 82);
      s.add(f.table(10, 8, [120, 65, 65, 65], 32, [
        [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), "0", f.n(v.t1), f.n(v.t2)],
        [f.t({ tr: "Hız (m/s)", en: "Speed (m/s)", de: "Geschw. (m/s)" }), "0", f.n(v.v1), f.n(v.v1)],
      ]));
      return s;
    },
    // Kurgular: durgun hâlden düzgün hızlanma + sabit hız; bağlam ve veri gösterimi (tablo, grafik, gösterge) değişir.
    scenarios: [
      {}, // 1: bisiklet yarışı, yatay hız tablosu (ana şablon)
      { // 2: metro treni, hız–zaman grafiği
        vars: {
          v1: { values: [12, 15, 18, 20] },
          t1: { values: [10, 12, 15, 20] },
          t2: { values: [40, 45, 60] },
        },
        text: T(
          "Bir metro treni istasyondan durgun hâlden kalkıyor; ilk {t1} s boyunca düzgün hızlanarak {v1} m/s hıza ulaşıyor ve t = {t2} s anına kadar bu hızla düz bir hatta ilerliyor. Trenin hız–zaman grafiği şekilde verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
          "A metro train leaves a station from rest; it speeds up uniformly for the first {t1} s to {v1} m/s and then runs along a straight line at this speed until t = {t2} s. The train's velocity–time graph is shown. Answer the following questions.",
          "Eine U-Bahn fährt aus dem Stand aus einer Station ab, beschleunigt in den ersten {t1} s gleichmäßig auf {v1} m/s und fährt dann bis t = {t2} s mit dieser Geschwindigkeit auf gerader Strecke. Das Geschwindigkeit-Zeit-Diagramm ist abgebildet. Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(360, 200);
          s.add(f.graph({
            x: 50, y: 30, w: 240, h: 130, xmax: v.t2 * 1.1, ymax: v.v1 * 1.3,
            xticks: [v.t1, v.t2], yticks: [v.v1], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", xLabelDx: 28, yLabel: f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschwindigkeit (m/s)" }),
            pts: [[0, 0], [v.t1, v.v1], [v.t2, v.v1]],
          }));
          return s;
        },
        parts: [{}, { text: T("İlk {t1} saniyede tren kaç metre yol alır?", "How far does the train travel in the first {t1} s?", "Welche Strecke legt der Zug in den ersten {t1} s zurück?") }, {}, {}],
      },
      { // 3: sprint antrenmanı, dikey ölçüm tablosu (ara ölçümlü)
        vars: {
          v1: { values: [8, 9, 10] },
          t1: { values: [2, 4] },
          t2: { values: [8, 9, 10] },
          ad: { type: "name" },
        },
        where: "v1 * t1 / 2 + v1 * (t2 - t1) <= 100",
        text: T(
          "{ad}, sprint antrenmanında start alarak durgun hâlden başlıyor; ilk {t1} s boyunca düzgün hızlanıp {v1} m/s sürate ulaşıyor ve t = {t2} s anına kadar bu süratle düz bir pistte koşuyor. Antrenörün ölçtüğü değerler tabloda verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
          "In a sprint training session {ad} starts from rest, speeds up uniformly for the first {t1} s to {v1} m/s and runs on a straight track at this speed until t = {t2} s. The coach's measurements are given in the table. Answer the following questions.",
          "Beim Sprinttraining startet {ad} aus der Ruhe, beschleunigt in den ersten {t1} s gleichmäßig auf {v1} m/s und läuft bis t = {t2} s mit dieser Geschwindigkeit auf gerader Bahn. Die Messwerte der Trainerin stehen in der Tabelle. Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(240, 150);
          s.add(f.table(10, 6, [110, 110], 27, [
            [f.t({ tr: "Zaman (s)", en: "Time (s)", de: "Zeit (s)" }), f.t({ tr: "Sürat (m/s)", en: "Speed (m/s)", de: "Geschw. (m/s)" })],
            ["0", "0"], [f.n(v.t1 / 2), f.n(v.v1 / 2)], [f.n(v.t1), f.n(v.v1)], [f.n(v.t2), f.n(v.v1)],
          ]));
          return s;
        },
        parts: [{}, { text: T("İlk {t1} saniyede koşucu kaç metre yol alır?", "How far does the runner travel in the first {t1} s?", "Welche Strecke wird in den ersten {t1} s gelaufen?") }, {}, {}],
      },
      { // 4: inşaat yük asansörü (düşey), iskele + grafik
        vars: {
          v1: { values: [1, 2, 3] },
          t1: { values: [2, 4, 5] },
          t2: { values: [10, 12, 15, 20] },
        },
        text: T(
          "Bir inşaatta yük asansörü zeminden durgun hâlden yukarı doğru harekete başlıyor; ilk {t1} s boyunca düzgün hızlanarak {v1} m/s hıza ulaşıyor ve t = {t2} s anına kadar bu hızla yükseliyor. Asansörün hız–zaman grafiği şekilde verilmiştir (yukarı yön +). Buna göre aşağıdaki soruları cevaplayınız.",
          "On a building site a goods lift starts moving upwards from rest at ground level; it speeds up uniformly for the first {t1} s to {v1} m/s and then rises at this speed until t = {t2} s. Its velocity–time graph is shown (upwards +). Answer the following questions.",
          "Auf einer Baustelle startet ein Lastenaufzug aus der Ruhe am Boden nach oben, beschleunigt in den ersten {t1} s gleichmäßig auf {v1} m/s und steigt dann bis t = {t2} s mit dieser Geschwindigkeit. Das Geschwindigkeit-Zeit-Diagramm ist abgebildet (nach oben +). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(370, 200);
          s.add(f.line(20, 20, 20, 180), f.line(60, 20, 60, 180), f.ground(6, 80, 180));
          for (let y = 20; y < 180; y += 32) s.add(f.line(20, y, 60, y + 32, "thin"), f.line(60, y, 20, y + 32, "thin"));
          s.add(f.rect(24, 158, 32, 10, "obj"), f.arrow(76, 160, 76, 120, "acc"), f.text(84, 112, "+", { a: "start" }));
          s.add(f.graph({
            x: 140, y: 30, w: 160, h: 130, xmax: v.t2 * 1.1, ymax: v.v1 * 1.3,
            xticks: [v.t1, v.t2], yticks: [v.v1], fx: (x) => f.n(x), fy: (y) => f.n(y),
            xLabel: "t (s)", yLabel: f.t({ tr: "Hız (m/s)", en: "Velocity (m/s)", de: "Geschw. (m/s)" }),
            pts: [[0, 0], [v.t1, v.v1], [v.t2, v.v1]],
          }));
          return s;
        },
        parts: [{}, { text: T("İlk {t1} saniyede asansör kaç metre yükselir?", "How high does the lift rise in the first {t1} s?", "Wie hoch steigt der Aufzug in den ersten {t1} s?") },
          { text: T("0–{t2} s aralığında asansörün toplam yer değiştirmesi (yükselmesi) kaç metredir?", "What is the lift's total displacement (rise) between 0 and {t2} s?", "Wie groß ist die gesamte Verschiebung (Steighöhe) des Aufzugs zwischen 0 und {t2} s?") }, {}],
      },
      { // 5: elektrikli scooter, üç anda hız göstergesi
        vars: {
          v1: { values: [4, 5, 6, 8] },
          t1: { values: [2, 4, 5] },
          t2: { values: [10, 12, 15] },
          ad: { type: "name" },
        },
        text: T(
          "{ad}, elektrikli scooterıyla kırmızı ışıkta duruyor. Işık yeşile dönünce (t = 0) düz bir yolda düzgün hızlanıyor; t = {t1} s anında {v1} m/s hıza ulaşıyor ve t = {t2} s anına kadar bu hızla gidiyor. Şekilde scooterın hız göstergesinin üç andaki görüntüsü verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
          "{ad} is waiting on an electric scooter at a red light. When the light turns green (t = 0), {ad} speeds up uniformly on a straight road, reaches {v1} m/s at t = {t1} s and rides at this speed until t = {t2} s. The figure shows the scooter's speedometer at three instants. Answer the following questions.",
          "{ad} wartet mit einem E-Scooter an einer roten Ampel. Bei Grün (t = 0) beschleunigt {ad} auf gerader Straße gleichmäßig, erreicht bei t = {t1} s die Geschwindigkeit {v1} m/s und fährt bis t = {t2} s mit dieser Geschwindigkeit. Die Abbildung zeigt den Tacho zu drei Zeitpunkten. Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(350, 120);
          const vmax = 10;
          const gauge = (cx, val, lab) => {
            const R = 40, cy = 64, a = Math.PI * (1 - val / vmax);
            let g = f.path(`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`, "ln") + f.line(cx - R, cy, cx + R, cy, "thin");
            for (const k of [0, 5, 10]) { const b = Math.PI * (1 - k / vmax); g += f.line(cx + (R - 6) * Math.cos(b), cy - (R - 6) * Math.sin(b), cx + R * Math.cos(b), cy - R * Math.sin(b)) + f.text(cx + (R + 9) * Math.cos(b), cy - (R + 9) * Math.sin(b), f.n(k), { cls: "mut", size: 10 }); }
            g += f.arrow(cx, cy, cx + (R - 10) * Math.cos(a), cy - (R - 10) * Math.sin(a), "acc", 7) + f.dot(cx, cy, 3);
            return g + f.text(cx, cy + 14, "m/s", { cls: "mut", size: 10 }) + f.text(cx, cy + 34, lab);
          };
          s.add(gauge(60, 0, "t = 0"), gauge(175, v.v1, "t = " + f.$("t1") + " s"), gauge(290, v.v1, "t = " + f.$("t2") + " s"));
          return s;
        },
        parts: [{}, { text: T("İlk {t1} saniyede scooter kaç metre yol alır?", "How far does the scooter travel in the first {t1} s?", "Welche Strecke legt der Scooter in den ersten {t1} s zurück?") }, {}, {}],
      },
    ],
    parts: [
      {
        kind: "number", points: 3, unit: "m/s²", answer: "v1 / t1", decimals: 2,
        text: T("İlk {t1} saniyedeki ivme kaç m/s²'dir?", "What is the acceleration during the first {t1} s?", "Wie groß ist die Beschleunigung in den ersten {t1} s?"),
        solution: T("a = {v1} / {t1} = {=v1/t1:2} m/s²", "a = {v1} / {t1} = {=v1/t1:2} m/s²", "a = {v1} / {t1} = {=v1/t1:2} m/s²"),
      },
      {
        kind: "number", points: 4, unit: "m", answer: "v1 * t1 / 2",
        text: T("İlk {t1} saniyede alınan yol kaç metredir?", "How far does the bicycle travel in the first {t1} s?", "Welche Strecke wird in den ersten {t1} s zurückgelegt?"),
        partial: [{ points: 2, text: T("Yolun hız–zaman grafiğinin altındaki alan (üçgen) olduğunu kullanır.", "Uses the area under the speed–time graph (a triangle).", "Nutzt die Fläche unter dem Geschwindigkeit-Zeit-Graphen (Dreieck).") }],
        solution: T("x = ½ · {v1} · {t1} = {=v1*t1/2} m", "x = ½ · {v1} · {t1} = {=v1*t1/2} m", "x = ½ · {v1} · {t1} = {=v1*t1/2} m"),
      },
      {
        kind: "number", points: 4, unit: "m", answer: "v1 * t1 / 2 + v1 * (t2 - t1)",
        text: T("0–{t2} s aralığında toplam yer değiştirme kaç metredir?", "What is the total displacement between 0 and {t2} s?", "Wie groß ist die gesamte Verschiebung zwischen 0 und {t2} s?"),
        solution: T("x = {=v1*t1/2} + {v1} · ({t2} − {t1}) = {=v1*t1/2+v1*(t2-t1)} m", "x = {=v1*t1/2} + {v1} · ({t2} − {t1}) = {=v1*t1/2+v1*(t2-t1)} m", "x = {=v1*t1/2} + {v1} · ({t2} − {t1}) = {=v1*t1/2+v1*(t2-t1)} m"),
      },
      {
        kind: "text",
        text: T("Hızlanma bölümü için konum–zaman grafiği nasıl bir eğridir? Bu grafikten elde edilen matematiksel modeli yazarak yorumlayınız.", "What kind of curve is the position–time graph during the speeding-up phase? Write the mathematical model obtained from it and interpret it.", "Welche Form hat das Ort-Zeit-Diagramm in der Beschleunigungsphase? Gib das mathematische Modell an und deute es."),
        model: T("Hızlanma bölümünde konum–zaman grafiği yukarı doğru eğilen bir parabol koludur; eğimi (hız) giderek artar. Model x = ½·a·t² = ½·{=v1/t1:2}·t² biçimindedir: yer değiştirme zamanın karesiyle orantılıdır. Sabit hız bölümünde grafik, eğimi {v1} m/s olan bir doğruya dönüşür.",
          "During speeding up the position–time graph is an upward-curving branch of a parabola; its slope (the speed) keeps increasing. The model is x = ½·a·t² = ½·{=v1/t1:2}·t²: displacement is proportional to the square of time. In the constant-speed phase the graph becomes a straight line of slope {v1} m/s.",
          "In der Beschleunigungsphase ist das Ort-Zeit-Diagramm ein nach oben gekrümmter Parabelast; seine Steigung (die Geschwindigkeit) wächst. Das Modell lautet x = ½·a·t² = ½·{=v1/t1:2}·t²: Die Verschiebung ist proportional zum Quadrat der Zeit. In der Phase konstanter Geschwindigkeit wird der Graph zu einer Geraden mit Steigung {v1} m/s."),
        rubric: [
          { points: 2, text: T("Grafiğin parabol (eğimi artan eğri) olduğunu belirtir.", "States that the graph is a parabola (a curve with increasing slope).", "Gibt an, dass der Graph eine Parabel ist (Kurve mit zunehmender Steigung).") },
          { points: 2, text: T("x = ½·a·t² modelini yazar.", "Writes the model x = ½·a·t².", "Gibt das Modell x = ½·a·t² an.") },
          { points: 1, text: T("Sabit hız bölümünde grafiğin doğruya dönüştüğünü belirtir.", "States that the graph becomes a straight line in the constant-speed phase.", "Gibt an, dass der Graph in der Phase konstanter Geschwindigkeit eine Gerade wird.") },
        ],
      },
    ],
  });

  // --- 10.4.1 / 10.4.3 Dalgalar: ipteki dalga üreteci ---------------------------------
  QB.add({
    id: "yazili-dalga-ip",
    subject: "fizik", topic: "dalga", grade: 10, level: 2,
    outcome: "FİZ.10.4.4",
    vars: {
      f: { values: [2, 4, 5, 8] },
      L: { values: [3, 4, 6, 8] },
      tt: { values: [0.5, 1, 2] },
      v: "L / tt",
    },
    where: ["v >= 3", "v <= 12"],
    text: T(
      "Bir fizik kulübünde gergin bir ipin ucu, saniyede {f} titreşim yapan bir dalga üretecine bağlanmıştır. Öğrenciler, ip üzerindeki bir dalga tepesinin {L} m'yi {tt} s'de aldığını ölçüyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "In a physics club one end of a taut rope is attached to a wave generator vibrating {f} times per second. The students measure that a crest on the rope travels {L} m in {tt} s. Answer the following questions.",
      "In einer Physik-AG ist ein Ende eines gespannten Seils an einen Wellenerzeuger angeschlossen, der {f}-mal pro Sekunde schwingt. Die Schüler messen, dass ein Wellenberg {L} m in {tt} s zurücklegt. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "m/s", answer: "v", decimals: 1,
        text: T("Dalganın yayılma sürati kaç m/s'dir?", "What is the speed of the wave in m/s?", "Wie groß ist die Ausbreitungsgeschwindigkeit in m/s?"),
        solution: T("υ = {L} / {tt} = {=v:1} m/s", "υ = {L} / {tt} = {=v:1} m/s", "υ = {L} / {tt} = {=v:1} m/s"),
      },
      {
        kind: "number", points: 4, unit: "m", answer: "v / f", decimals: 2,
        text: T("Dalganın dalga boyu kaç metredir?", "What is the wavelength in metres?", "Wie groß ist die Wellenlänge in Metern?"),
        partial: [{ points: 2, text: T("υ = λ·f bağıntısını doğru yazar.", "Writes υ = λ·f correctly.", "Schreibt υ = λ·f richtig auf.") }],
        solution: T("λ = υ / f = {=v:1} / {f} = {=v/f:2} m", "λ = υ / f = {=v:1} / {f} = {=v/f:2} m", "λ = υ / f = {=v:1} / {f} = {=v/f:2} m"),
      },
      {
        kind: "select", points: 3,
        text: T("İpin gerginliği değiştirilmeden üretecin frekansı iki katına çıkarılırsa dalganın yayılma sürati nasıl değişir?", "If the frequency of the generator is doubled without changing the tension of the rope, how does the wave speed change?", "Wie ändert sich die Ausbreitungsgeschwindigkeit, wenn die Frequenz verdoppelt wird und die Seilspannung gleich bleibt?"),
        change: { before: "v", after: "v" },
        solution: T("Yayılma sürati yalnızca ortama (ipin gerginliği ve birim uzunluğunun kütlesi) bağlıdır; değişmez.", "The wave speed depends only on the medium (tension and mass per unit length of the rope); it stays the same.", "Die Ausbreitungsgeschwindigkeit hängt nur vom Medium ab (Spannung und Masse pro Länge); sie bleibt gleich."),
      },
      {
        kind: "text",
        text: T("Frekans iki katına çıkarıldığında dalga boyuna ne olur? Gözlemlerinize dayanarak tahmin edip gerekçelendiriniz.", "What happens to the wavelength when the frequency is doubled? Predict and justify based on your observations.", "Was passiert mit der Wellenlänge, wenn die Frequenz verdoppelt wird? Sage es voraus und begründe."),
        model: T("Yayılma sürati değişmediğinden ve υ = λ·f olduğundan, frekans iki katına çıkınca dalga boyu yarıya iner: {=v/f:2} m'den {=v/(2*f):2} m'ye düşer. İp üzerinde aynı uzunlukta iki kat fazla dalga görülür.",
          "As the speed does not change and υ = λ·f, doubling the frequency halves the wavelength: from {=v/f:2} m to {=v/(2*f):2} m. Twice as many waves fit on the same length of rope.",
          "Da die Geschwindigkeit gleich bleibt und υ = λ·f gilt, halbiert sich die Wellenlänge: von {=v/f:2} m auf {=v/(2*f):2} m. Auf derselben Seillänge sind doppelt so viele Wellen zu sehen."),
        rubric: [
          { points: 2, text: T("Dalga boyunun yarıya ineceğini belirtir.", "States that the wavelength is halved.", "Gibt an, dass sich die Wellenlänge halbiert.") },
          { points: 2, text: T("Yayılma süratinin sabit kaldığını ve υ = λ·f bağıntısını gerekçe olarak kullanır.", "Uses the constant wave speed and υ = λ·f as the reason.", "Begründet mit der gleichbleibenden Geschwindigkeit und υ = λ·f.") },
          { points: 1, text: T("Yeni dalga boyunu ({=v/(2*f):2} m) hesaplar.", "Calculates the new wavelength ({=v/(2*f):2} m).", "Berechnet die neue Wellenlänge ({=v/(2*f):2} m).") },
        ],
      },
    ],
    scenarios: [
      {}, // 1: fizik kulübü
      { // 2: spor salonu
        text: T(
          "Bir spor salonunda duvara sabitlenmiş gergin bir ipin serbest ucu, saniyede {f} titreşim yapan bir motora bağlanmıştır. Öğrenciler, ip üzerindeki bir dalga tepesinin {L} m'yi {tt} s'de aldığını ölçüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In a gym, the free end of a taut rope fixed to a wall is attached to a motor vibrating {f} times per second. The students measure that a crest on the rope travels {L} m in {tt} s. Answer the following questions.",
          "In einer Turnhalle ist das freie Ende eines an der Wand befestigten gespannten Seils an einen Motor angeschlossen, der {f}-mal pro Sekunde schwingt. Die Schüler messen, dass ein Wellenberg {L} m in {tt} s zurücklegt. Beantworte die folgenden Fragen."),
      },
      { // 3: tiyatro
        text: T(
          "Bir tiyatro dekorunda kullanılan gergin bir ipin ucu, saniyede {f} titreşim yapan bir mekanizmaya bağlanmıştır. Teknisyenler, ip üzerindeki bir dalga tepesinin {L} m'yi {tt} s'de aldığını ölçüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A taut rope used in a theatre set is attached at one end to a mechanism vibrating {f} times per second. The technicians measure that a crest on the rope travels {L} m in {tt} s. Answer the following questions.",
          "Ein in einer Theaterkulisse verwendetes gespanntes Seil ist an einem Ende an einen Mechanismus angeschlossen, der {f}-mal pro Sekunde schwingt. Die Techniker messen, dass ein Wellenberg {L} m in {tt} s zurücklegt. Beantworte die folgenden Fragen."),
      },
      { // 4: bilim şenliği
        text: T(
          "Bir bilim şenliğinde sergilenen gergin ipin bir ucu, saniyede {f} titreşim yapan bir dalga üretecine bağlıdır. Ziyaretçiler, ip üzerindeki bir dalga tepesinin {L} m'yi {tt} s'de aldığını ölçüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "One end of a taut rope on display at a science fair is attached to a wave generator vibrating {f} times per second. Visitors measure that a crest on the rope travels {L} m in {tt} s. Answer the following questions.",
          "Ein Ende eines auf einem Wissenschaftsfest ausgestellten gespannten Seils ist an einen Wellenerzeuger angeschlossen, der {f}-mal pro Sekunde schwingt. Die Besucher messen, dass ein Wellenberg {L} m in {tt} s zurücklegt. Beantworte die folgenden Fragen."),
      },
      { // 5: üniversite öğrenci deneyi
        text: T(
          "Bir lise laboratuvarında tavandan yatay gerilmiş bir ipin ucu, saniyede {f} titreşim yapan bir titreştiriciye bağlanmıştır. Öğretmen adayı bir stajyer, ip üzerindeki bir dalga tepesinin {L} m'yi {tt} s'de aldığını ölçüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In a school lab, one end of a horizontally stretched rope is attached to a vibrator that vibrates {f} times per second. A trainee teacher measures that a crest on the rope travels {L} m in {tt} s. Answer the following questions.",
          "In einem Schullabor ist ein Ende eines waagerecht gespannten Seils an einen Vibrator angeschlossen, der {f}-mal pro Sekunde schwingt. Ein Referendar misst, dass ein Wellenberg {L} m in {tt} s zurücklegt. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // --- 10.4.4 Periyodik hareket: sarkaç deneyi ---------------------------------------
  QB.add({
    id: "yazili-periyodik-sarkac",
    subject: "fizik", topic: "dalga", grade: 10, level: 2,
    outcome: "FİZ.10.4.1",
    vars: {
      ad: { type: "name" },
      n: { values: [10, 20] },
      T0: { values: [0.8, 1, 1.2, 1.4] },
    },
    text: T(
      "{ad}, laboratuvarda ipe bağlı bir küreyi küçük bir açıyla saptırıp serbest bırakıyor ve kronometreyle {n} tam salınımın süresini {=n*T0:1} s olarak ölçüyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "In the lab, {ad} pulls a ball hanging on a string aside through a small angle, releases it and times {n} full swings with a stopwatch: {=n*T0:1} s. Answer the following questions.",
      "Im Labor lenkt {ad} eine an einem Faden hängende Kugel um einen kleinen Winkel aus, lässt sie los und misst mit der Stoppuhr die Dauer von {n} vollen Schwingungen: {=n*T0:1} s. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "s", answer: "T0", decimals: 2,
        text: T("Sarkacın periyodu kaç saniyedir?", "What is the period of the pendulum?", "Wie groß ist die Schwingungsdauer des Pendels?"),
        solution: T("T = {=n*T0:1} / {n} = {T0} s", "T = {=n*T0:1} / {n} = {T0} s", "T = {=n*T0:1} / {n} = {T0} s"),
      },
      {
        kind: "number", points: 3, unit: "Hz", answer: "1 / T0", decimals: 2,
        text: T("Sarkacın frekansı kaç Hz'dir?", "What is the frequency of the pendulum?", "Wie groß ist die Frequenz des Pendels?"),
        solution: T("f = 1 / T = 1 / {T0} = {=1/T0:2} Hz", "f = 1 / T = 1 / {T0} = {=1/T0:2} Hz", "f = 1 / T = 1 / {T0} = {=1/T0:2} Hz"),
      },
      {
        kind: "select", points: 3,
        text: T("İpin boyu dört katına çıkarılırsa periyot nasıl değişir?", "How does the period change if the string is made four times as long?", "Wie ändert sich die Periode, wenn der Faden viermal so lang wird?"),
        change: { before: "T0", after: "2 * T0" },
        solution: T("T = 2π√(L/g) olduğundan periyot iki katına ({=2*T0:1} s) çıkar.", "Since T = 2π√(L/g), the period doubles (to {=2*T0:1} s).", "Wegen T = 2π√(L/g) verdoppelt sich die Periode (auf {=2*T0:1} s)."),
      },
      {
        kind: "text",
        text: T("{ad} neden tek bir salınım yerine {n} salınımın süresini ölçmüştür? Ölçümün güvenilirliğini artırmak için başka neler yapılabileceğini deneyiminize dayanarak açıklayınız.", "Why did {ad} time {n} swings instead of one? From your own experience, explain what else could be done to make the measurement more reliable.", "Warum hat {ad} die Dauer von {n} Schwingungen statt einer gemessen? Erkläre aus deiner Erfahrung, wie die Messung noch zuverlässiger werden kann."),
        model: T("Kronometreyi başlatıp durdururken yapılan tepki hatası (yaklaşık 0,1–0,2 s) her ölçümde aynıdır; {n} salınımın süresi ölçülüp salınım sayısına bölündüğünde bu hatanın bir periyoda düşen payı {n} kat azalır. Ayrıca ölçüm birkaç kez tekrarlanıp ortalaması alınabilir, sarkaç denge konumundan geçerken sayılabilir ve açı küçük tutulabilir.",
          "The reaction error in starting and stopping the stopwatch (about 0.1–0.2 s) is the same in each measurement; timing {n} swings and dividing by {n} makes its share per period {n} times smaller. The measurement can also be repeated and averaged, counted as the bob passes the lowest point, and the angle kept small.",
          "Der Reaktionsfehler beim Starten und Stoppen (etwa 0,1–0,2 s) ist bei jeder Messung gleich; misst man {n} Schwingungen und teilt durch {n}, wird sein Anteil an einer Periode {n}-mal kleiner. Außerdem kann man mehrmals messen und mitteln, beim Durchgang durch die Ruhelage zählen und den Winkel klein halten."),
        rubric: [
          { points: 2, text: T("Tepki süresi hatasının çok salınım ölçülünce bir periyoda düşen payının azaldığını açıklar.", "Explains that timing many swings reduces the reaction-time error per period.", "Erklärt, dass sich der Reaktionszeitfehler pro Periode bei vielen Schwingungen verringert.") },
          { points: 2, text: T("Ölçümü tekrarlayıp ortalama almayı önerir.", "Suggests repeating the measurement and averaging.", "Schlägt vor, mehrmals zu messen und zu mitteln.") },
          { points: 1, text: T("Denge konumundan geçişte saymak ya da küçük açı kullanmak gibi bir öneri daha verir.", "Gives a further suggestion such as counting at the lowest point or using a small angle.", "Nennt einen weiteren Vorschlag, z. B. beim Durchgang durch die Ruhelage zählen oder kleine Winkel.") },
        ],
      },
    ],
    scenarios: [
      {}, // 1: laboratuvar
      { // 2: bilim müzesi
        text: T(
          "Bir bilim müzesinde tavandan ince bir iple sarkan küre, {ad} tarafından hafifçe bir yana çekilip bırakılıyor. Kronometre, kürenin {n} tam gidiş-dönüşü için {=n*T0:1} s gösteriyor. Aşağıdaki soruları yanıtlayınız.",
          "In a science museum a ball hanging from the ceiling on a thin string is pulled slightly to one side by {ad} and let go. The stopwatch shows {=n*T0:1} s for {n} complete to-and-fro swings of the ball. Answer the questions below.",
          "In einem Wissenschaftsmuseum wird eine an einem dünnen Faden von der Decke hängende Kugel von {ad} leicht zur Seite gezogen und losgelassen. Die Stoppuhr zeigt {=n*T0:1} s für {n} vollständige Hin-und-her-Schwingungen der Kugel. Beantworte die folgenden Fragen."),
      },
      { // 3: bahçe
        text: T(
          "{ad}, bahçedeki bir ağaç dalına ipiyle asılı bir taşı küçük bir açıyla saptırıp serbest bırakıyor ve telefonunun kronometresiyle {n} tam salınımın süresini {=n*T0:1} s olarak ölçüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "{ad} pulls aside a stone hanging by a string from a tree branch in the garden through a small angle, releases it and times {n} full swings with the phone stopwatch: {=n*T0:1} s. Answer the following questions.",
          "{ad} lenkt einen im Garten an einem Faden von einem Ast hängenden Stein um einen kleinen Winkel aus, lässt ihn los und misst mit der Handy-Stoppuhr die Dauer von {n} vollen Schwingungen: {=n*T0:1} s. Beantworte die folgenden Fragen."),
      },
      { // 4: anahtarlık
        text: T(
          "{ad}, sınıfta bir ipin ucuna anahtarlık bağlayarak basit bir sarkaç kuruyor; anahtarlığı küçük bir açıyla saptırıp bırakıyor ve {n} tam salınımın süresini {=n*T0:1} s olarak ölçüyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "In class, {ad} builds a simple pendulum by tying a keyring to a string; {ad} displaces it through a small angle, lets go and measures the time for {n} full swings: {=n*T0:1} s. Answer the following questions.",
          "Im Unterricht baut {ad} ein einfaches Pendel, indem ein Schlüsselanhänger an einen Faden gebunden wird; er wird um einen kleinen Winkel ausgelenkt, losgelassen und die Dauer von {n} vollen Schwingungen gemessen: {=n*T0:1} s. Beantworte die folgenden Fragen."),
      },
      { // 5: fizik kulübü deneyi (metal bilya)
        text: T(
          "{ad}, fizik kulübünün deney günü için ince bir iple tutturulmuş metal bir bilyayı küçük bir açıyla saptırıp serbest bırakıyor ve {n} tam salınımın süresini kronometreyle {=n*T0:1} s buluyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "For the physics club's experiment day, {ad} pulls aside a metal ball tied to a thin string through a small angle, releases it and finds with a stopwatch that {n} full swings take {=n*T0:1} s. Answer the following questions.",
          "Für den Experimentiertag des Physikclubs lenkt {ad} eine an einem dünnen Faden befestigte Metallkugel um einen kleinen Winkel aus, lässt sie los und misst mit der Stoppuhr für {n} volle Schwingungen {=n*T0:1} s. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // --- 11.1.2 Serbest düşme: kanıt kullanma -------------------------------------------
  QB.add({
    id: "yazili-serbest-dusme-kanit",
    subject: "fizik", topic: "hareket", grade: 11, level: 2,
    outcome: "FİZ.11.1.2",
    vars: {
      k: { values: [1, 2] },
      t1: "0.2 * k", t2: "0.3 * k", t3: "0.4 * k", t4: "0.5 * k",
    },
    text: T(
      "Bir deney düzeneğinde elektromıknatısla tutulan demir bilye, akım kesilince serbest düşmeye başlıyor ve aynı anda dijital sayaç çalışıyor. Bilye, cetvelle ayarlanan h yüksekliğindeki ışık kapısından geçince sayaç duruyor. Farklı yükseklikler için ölçülen süreler tabloda verilmiştir (hava direnci önemsizdir). Buna göre aşağıdaki soruları cevaplayınız.",
      "In an experiment an iron ball held by an electromagnet starts to fall when the current is cut, and a digital counter starts at the same moment. The counter stops when the ball passes a light gate at height h set with a ruler. The table gives the times measured for different heights (air resistance is negligible). Answer the following questions.",
      "In einem Versuch fällt eine Eisenkugel los, sobald der Strom des Haltemagneten abgeschaltet wird; gleichzeitig startet ein Digitalzähler. Er stoppt, wenn die Kugel die Lichtschranke in der Höhe h passiert. Die Tabelle zeigt die gemessenen Zeiten (Luftwiderstand vernachlässigbar). Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(400, 82);
      const h = (t) => f.n(Math.round(5 * t * t * 1000) / 1000, 3);
      s.add(f.table(10, 8, [120, 65, 65, 65, 65], 32, [
        ["h (m)", h(v.t1), h(v.t2), h(v.t3), h(v.t4)],
        ["t (s)", f.n(v.t1, 1), f.n(v.t2, 1), f.n(v.t3, 1), f.n(v.t4, 1)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "number", points: 4, unit: "m/s²", answer: "2 * 5 * t1 * t1 / (t1 * t1)",
        text: T("Tablodaki ilk ölçümü kullanarak yer çekimi ivmesini hesaplayınız (m/s²).", "Calculate the gravitational acceleration from the first measurement in the table (m/s²).", "Berechne die Fallbeschleunigung aus der ersten Messung der Tabelle (m/s²)."),
        partial: [{ points: 2, text: T("h = ½·g·t² bağıntısını doğru yazar.", "Writes h = ½·g·t² correctly.", "Schreibt h = ½·g·t² richtig auf.") }],
        solution: T("g = 2h / t² = 2 · {=5*t1*t1:3} / {=t1*t1:2} = 10 m/s²", "g = 2h / t² = 2 · {=5*t1*t1:3} / {=t1*t1:2} = 10 m/s²", "g = 2h / t² = 2 · {=5*t1*t1:3} / {=t1*t1:2} = 10 m/s²"),
      },
      {
        kind: "number", points: 3, unit: "m/s", answer: "10 * t4",
        text: T("Bilyenin son ölçümde ışık kapısından geçerken hızı kaç m/s'dir?", "What is the ball's speed when it passes the light gate in the last measurement?", "Wie schnell ist die Kugel bei der letzten Messung an der Lichtschranke?"),
        solution: T("υ = g·t = 10 · {=t4:1} = {=10*t4} m/s", "υ = g·t = 10 · {=t4:1} = {=10*t4} m/s", "υ = g·t = 10 · {=t4:1} = {=10*t4} m/s"),
      },
      {
        kind: "text",
        text: T("Tablodaki verileri kanıt olarak kullanarak serbest düşmenin sabit ivmeli bir hareket olduğunu gösteriniz.", "Using the data in the table as evidence, show that free fall is motion with constant acceleration.", "Zeige mit den Tabellenwerten als Beleg, dass der freie Fall eine gleichmäßig beschleunigte Bewegung ist."),
        model: T("Sabit ivmeli harekette h = ½·g·t² olduğundan h / t² oranı sabit olmalıdır. Tablodaki her ölçüm için h / t² = 5 m/s² bulunur (ör. {=5*t1*t1:3} / {=t1*t1:2} = 5, {=5*t4*t4:3} / {=t4*t4:2} = 5). Oran değişmediği için ivme sabittir ve g = 2 · 5 = 10 m/s²'dir.",
          "For constant acceleration h = ½·g·t², so the ratio h / t² must be constant. Every measurement in the table gives h / t² = 5 m/s² (e.g. {=5*t1*t1:3} / {=t1*t1:2} = 5, {=5*t4*t4:3} / {=t4*t4:2} = 5). As the ratio does not change, the acceleration is constant and g = 2 · 5 = 10 m/s².",
          "Bei konstanter Beschleunigung gilt h = ½·g·t², also muss h / t² konstant sein. Jede Messung ergibt h / t² = 5 m/s² (z. B. {=5*t1*t1:3} / {=t1*t1:2} = 5, {=5*t4*t4:3} / {=t4*t4:2} = 5). Da das Verhältnis gleich bleibt, ist die Beschleunigung konstant und g = 2 · 5 = 10 m/s²."),
        rubric: [
          { points: 2, text: T("h = ½·g·t² bağıntısından h / t² oranının sabit olması gerektiğini belirtir.", "States from h = ½·g·t² that h / t² must be constant.", "Folgert aus h = ½·g·t², dass h / t² konstant sein muss.") },
          { points: 3, text: T("En az iki ölçüm için h / t² oranını hesaplayıp eşit olduğunu gösterir.", "Calculates h / t² for at least two measurements and shows they are equal.", "Berechnet h / t² für mindestens zwei Messungen und zeigt die Gleichheit.") },
          { points: 1, text: T("Sonucu sabit ivme (g = 10 m/s²) olarak yorumlar.", "Interprets the result as constant acceleration (g = 10 m/s²).", "Deutet das Ergebnis als konstante Beschleunigung (g = 10 m/s²).") },
        ],
      },
    ],
    // Kurgular: serbest düşmenin sabit ivmeli olduğuna veriyle kanıt; ölçüm yöntemi (ışık kapısı, stroboskop, hız ölçümü, vakum tüpü) ve gök cismi değişir.
    scenarios: [
      {}, // 1: elektromıknatıs + ışık kapısı, h–t tablosu (ana şablon)
      { // 2: stroboskop fotoğrafı; ardışık aralık farkları sabit
        vars: { dt: { values: [0.05, 0.08, 0.1] }, x1: "500 * dt * dt", x2: "2000 * dt * dt", x3: "4500 * dt * dt", x4: "8000 * dt * dt" },
        text: T(
          "Karanlık bir odada serbest bırakılan bir bilye, her {dt} s'de bir çakan stroboskop ışığıyla tek bir fotoğrafa kaydediliyor. Fotoğraftaki cetvelden okunan konumlar (bırakma noktasından aşağı doğru) şekilde verilmiştir; ilk görüntü bırakma anına aittir (hava direnci önemsizdir). Buna göre aşağıdaki soruları cevaplayınız.",
          "In a dark room a released ball is recorded on a single photo by a strobe light flashing every {dt} s. The positions read from the ruler in the photo (measured downwards from the release point) are shown; the first image belongs to the moment of release (air resistance is negligible). Answer the following questions.",
          "In einem dunklen Raum wird eine fallen gelassene Kugel mit einem Stroboskop, das alle {dt} s blitzt, auf einem einzigen Foto festgehalten. Die am Lineal abgelesenen Orte (vom Startpunkt nach unten) sind abgebildet; das erste Bild gehört zum Loslassen (Luftwiderstand vernachlässigbar). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(300, 200);
          const Y = (x) => 20 + 160 * x / v.x4;
          s.add(f.rect(60, 14, 22, 176, "obj", 2));
          [0, v.x1, v.x2, v.x3, v.x4].forEach((x, i) => s.add(f.circle(120, Y(x), 5, x ? "ghost" : "obj"), f.dashed(82, Y(x), 114, Y(x)), f.text(i % 2 ? 196 : 136, Y(x) + 4, f.n(x, 2) + " cm", { cls: "mut", size: 10, a: "start" })));
          s.add(f.text(71, 6, "cm", { cls: "mut", size: 9 }));
          return s;
        },
        parts: [
          {
            answer: "10",
            text: T("Ardışık aralıklarda alınan yolları kullanarak yer çekimi ivmesini hesaplayınız (m/s²).", "Using the distances covered in successive intervals, calculate the gravitational acceleration (m/s²).", "Berechne die Fallbeschleunigung aus den Wegen in aufeinanderfolgenden Intervallen (m/s²)."),
            partial: [{ points: 2, text: T("Ardışık aralık yollarının farkını (Δx = g·Δt²) kullanır.", "Uses the difference of successive interval distances (Δx = g·Δt²).", "Verwendet die Differenz aufeinanderfolgender Intervallwege (Δs = g·Δt²).") }],
            solution: T("Aralık yolları: {=x1:2}, {=x2-x1:2}, {=x3-x2:2}, {=x4-x3:2} cm; ardışık farklar hep {=2*x1:2} cm = {=2*x1/100:4} m. g = Δx / Δt² = {=2*x1/100:4} / {=dt*dt:4} = 10 m/s²", "Interval distances: {=x1:2}, {=x2-x1:2}, {=x3-x2:2}, {=x4-x3:2} cm; successive differences are all {=2*x1:2} cm = {=2*x1/100:4} m. g = Δx / Δt² = {=2*x1/100:4} / {=dt*dt:4} = 10 m/s²", "Intervallwege: {=x1:2}, {=x2-x1:2}, {=x3-x2:2}, {=x4-x3:2} cm; die Differenzen sind stets {=2*x1:2} cm = {=2*x1/100:4} m. g = Δs / Δt² = {=2*x1/100:4} / {=dt*dt:4} = 10 m/s²"),
          },
          {
            answer: "10 * 4 * dt",
            text: T("Bilyenin son görüntüdeki hızı kaç m/s'dir?", "What is the ball's speed at the last image in m/s?", "Wie schnell ist die Kugel beim letzten Bild in m/s?"),
            solution: T("Son görüntü bırakmadan 4 · {dt} = {=4*dt:2} s sonradır; υ = g·t = 10 · {=4*dt:2} = {=40*dt:1} m/s", "The last image is 4 · {dt} = {=4*dt:2} s after release; υ = g·t = 10 · {=4*dt:2} = {=40*dt:1} m/s", "Das letzte Bild ist 4 · {dt} = {=4*dt:2} s nach dem Loslassen; υ = g·t = 10 · {=4*dt:2} = {=40*dt:1} m/s"),
          },
          {
            text: T("Fotoğraftaki verileri kanıt olarak kullanarak bilyenin sabit ivmeyle düştüğünü gösteriniz.", "Using the data in the photo as evidence, show that the ball falls with constant acceleration.", "Zeige mit den Daten aus dem Foto, dass die Kugel gleichmäßig beschleunigt fällt."),
            model: T("Eşit zaman aralıklarında alınan yollar {=x1:2}, {=x2-x1:2}, {=x3-x2:2}, {=x4-x3:2} cm'dir ve 1 : 3 : 5 : 7 oranında artar. Ardışık aralık yollarının farkı her seferinde aynıdır ({=2*x1:2} cm). Eşit zamanlarda yoldaki artış sabitse hızdaki artış da sabittir; yani ivme sabittir (g = 10 m/s²).",
              "The distances in equal time intervals are {=x1:2}, {=x2-x1:2}, {=x3-x2:2}, {=x4-x3:2} cm, in the ratio 1 : 3 : 5 : 7. The difference between successive interval distances is always the same ({=2*x1:2} cm). A constant increase of distance per interval means a constant increase of speed, i.e. constant acceleration (g = 10 m/s²).",
              "Die Wege in gleichen Zeitintervallen sind {=x1:2}, {=x2-x1:2}, {=x3-x2:2}, {=x4-x3:2} cm, im Verhältnis 1 : 3 : 5 : 7. Die Differenz aufeinanderfolgender Intervallwege ist immer gleich ({=2*x1:2} cm). Konstanter Zuwachs pro Intervall bedeutet konstanten Geschwindigkeitszuwachs, also konstante Beschleunigung (g = 10 m/s²)."),
            rubric: [
              { points: 2, text: T("Eşit zaman aralıklarındaki yolları fotoğraftan hesaplar.", "Calculates the distances in equal time intervals from the photo.", "Berechnet die Wege in gleichen Intervallen aus dem Foto.") },
              { points: 3, text: T("Ardışık farkların sabit (ya da 1 : 3 : 5 : 7 oranı) olduğunu gösterir.", "Shows that successive differences are constant (or the 1 : 3 : 5 : 7 ratio).", "Zeigt, dass die Differenzen konstant sind (bzw. das Verhältnis 1 : 3 : 5 : 7).") },
              { points: 1, text: T("Sonucu sabit ivme olarak yorumlar.", "Interprets the result as constant acceleration.", "Deutet das Ergebnis als konstante Beschleunigung.") },
            ],
          },
        ],
      },
      { // 3: başka bir gök cisminde iniş aracının bıraktığı sonda; kütleden bağımsızlık deney tasarımı
        vars: { g: { values: [2, 4, 6, 8] } },
        text: T(
          "Atmosferi olmayan bir gök cismine inen bir keşif aracı, kolundaki bir sondayı serbest bırakıp düşme yüksekliğini zamana göre ölçüyor. Ölçümler tabloda verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
          "A lander on an airless celestial body releases a probe from its arm and measures the distance fallen versus time. The measurements are given in the table. Answer the following questions.",
          "Ein Landegerät auf einem Himmelskörper ohne Atmosphäre lässt eine Sonde von seinem Arm fallen und misst die Fallstrecke in Abhängigkeit von der Zeit (Tabelle). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(400, 82);
          s.add(f.table(10, 8, [120, 65, 65, 65, 65], 32, [
            ["t (s)", "1", "2", "3", "4"],
            ["h (m)", f.n(v.g / 2, 1), f.n(2 * v.g), f.n(4.5 * v.g, 1), f.n(8 * v.g)],
          ]));
          return s;
        },
        parts: [
          {
            answer: "g",
            text: T("Bu gök cisminin yüzeyindeki yer çekimi ivmesini hesaplayınız (m/s²).", "Calculate the gravitational acceleration at the surface of this body (m/s²).", "Berechne die Fallbeschleunigung an der Oberfläche dieses Himmelskörpers (m/s²)."),
            solution: T("g = 2h / t² = 2 · {=8*g} / 16 = {g} m/s² (her sütun aynı sonucu verir)", "g = 2h / t² = 2 · {=8*g} / 16 = {g} m/s² (every column gives the same)", "g = 2h / t² = 2 · {=8*g} / 16 = {g} m/s² (jede Spalte liefert dasselbe)"),
          },
          {
            answer: "4 * g",
            text: T("Sondanın t = 4 s anındaki hızı kaç m/s'dir?", "What is the probe's speed at t = 4 s in m/s?", "Wie schnell ist die Sonde bei t = 4 s in m/s?"),
            solution: T("υ = g·t = {g} · 4 = {=4*g} m/s", "υ = g·t = {g} · 4 = {=4*g} m/s", "υ = g·t = {g} · 4 = {=4*g} m/s"),
          },
          {
            text: T("Düşme süresinin cismin kütlesine bağlı olmadığını bu araçla nasıl sınayabilirsiniz? Değiştirilecek, sabit tutulacak ve ölçülecek değişkenleri belirterek bir deney tasarlayınız.", "How could you test with this lander that the fall time does not depend on the object's mass? Design an experiment and state the variables you change, keep constant and measure.", "Wie könnte man mit dem Landegerät prüfen, dass die Fallzeit nicht von der Masse abhängt? Plane einen Versuch und nenne veränderte, konstante und gemessene Größen."),
            model: T("Kütleleri farklı (ör. 1 kg ve 3 kg) ama aynı biçimde iki sonda aynı yükseklikten ayrı ayrı bırakılır. Bağımsız değişken kütle, sabit tutulan bırakma yüksekliği (ör. {=8*g} m) ve ortam; bağımlı değişken düşme süresidir. Atmosfer olmadığı için iki süre de t = √(2h/g) = 4 s çıkmalıdır; süreler eşitse düşme süresi kütleye bağlı değildir. Ölçüm birkaç kez tekrarlanıp ortalama alınır.",
              "Release two probes of different mass (e.g. 1 kg and 3 kg) but the same shape separately from the same height. Independent variable: mass; controlled: release height (e.g. {=8*g} m) and surroundings; dependent: fall time. With no atmosphere both times should be t = √(2h/g) = 4 s; equal times show that the fall time does not depend on mass. Repeat and average.",
              "Zwei Sonden gleicher Form, aber verschiedener Masse (z. B. 1 kg und 3 kg) werden einzeln aus derselben Höhe fallen gelassen. Unabhängige Größe: Masse; konstant: Höhe (z. B. {=8*g} m) und Umgebung; gemessen: Fallzeit. Ohne Atmosphäre sollten beide Zeiten t = √(2h/g) = 4 s sein; gleiche Zeiten zeigen die Massenunabhängigkeit. Mehrfach wiederholen und mitteln."),
            rubric: [
              { points: 2, text: T("Kütleyi değiştirilen değişken, süreyi ölçülen değişken olarak belirler.", "Names mass as the changed and time as the measured variable.", "Nennt Masse als veränderte, Zeit als gemessene Größe.") },
              { points: 2, text: T("Yüksekliği (ve biçimi) sabit tutar.", "Keeps height (and shape) constant.", "Hält Höhe (und Form) konstant.") },
              { points: 2, text: T("Beklenen sonucu (eşit süreler) ve tekrar/ortalama almayı belirtir.", "States the expected result (equal times) and repetition/averaging.", "Nennt das erwartete Ergebnis (gleiche Zeiten) und Wiederholen/Mitteln.") },
            ],
          },
        ],
      },
      { // 4: iki ışık kapısıyla hız ölçümü; v–t tablosu
        vars: { k: { values: [1, 1.5, 2] }, t1: "0.2 * k", t2: "0.4 * k", t3: "0.6 * k", t4: "0.8 * k" },
        text: T(
          "Bir öğrenci, serbest bırakılan bir topun hızını, birbirine çok yakın iki ışık kapısından oluşan bir hız algılayıcısıyla farklı anlarda ölçüyor. Bırakmadan itibaren geçen süre ve ölçülen hızlar tabloda verilmiştir (hava direnci önemsizdir). Buna göre aşağıdaki soruları cevaplayınız.",
          "A student measures the speed of a released ball at different instants with a speed sensor made of two light gates very close together. The time since release and the measured speeds are given in the table (air resistance is negligible). Answer the following questions.",
          "Eine Schülerin misst die Geschwindigkeit eines fallen gelassenen Balls zu verschiedenen Zeitpunkten mit einem Sensor aus zwei dicht beieinanderliegenden Lichtschranken. Zeit seit dem Loslassen und Geschwindigkeiten stehen in der Tabelle (Luftwiderstand vernachlässigbar). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(400, 82);
          s.add(f.table(10, 8, [120, 65, 65, 65, 65], 32, [
            ["t (s)", f.n(v.t1, 1), f.n(v.t2, 1), f.n(v.t3, 1), f.n(v.t4, 1)],
            ["υ (m/s)", f.n(10 * v.t1), f.n(10 * v.t2), f.n(10 * v.t3), f.n(10 * v.t4)],
          ]));
          return s;
        },
        parts: [
          {
            answer: "10",
            text: T("Tablodaki verilerden yer çekimi ivmesini hesaplayınız (m/s²).", "Calculate the gravitational acceleration from the data in the table (m/s²).", "Berechne die Fallbeschleunigung aus den Tabellenwerten (m/s²)."),
            partial: [{ points: 2, text: T("a = Δυ / Δt bağıntısını kullanır.", "Uses a = Δυ / Δt.", "Verwendet a = Δυ / Δt.") }],
            solution: T("g = Δυ / Δt = ({=10*t4} − {=10*t1}) / ({=t4:1} − {=t1:1}) = 10 m/s²", "g = Δυ / Δt = ({=10*t4} − {=10*t1}) / ({=t4:1} − {=t1:1}) = 10 m/s²", "g = Δυ / Δt = ({=10*t4} − {=10*t1}) / ({=t4:1} − {=t1:1}) = 10 m/s²"),
          },
          {
            unit: "m", answer: "5 * t4 * t4", decimals: 2,
            text: T("Top son ölçüm anına kadar kaç m düşmüştür?", "How far, in m, has the ball fallen by the last measurement?", "Wie viele Meter ist der Ball bis zur letzten Messung gefallen?"),
            solution: T("h = ½·g·t² = 5 · {=t4:1}² = {=5*t4*t4:2} m", "h = ½·g·t² = 5 · {=t4:1}² = {=5*t4*t4:2} m", "h = ½·g·t² = 5 · {=t4:1}² = {=5*t4*t4:2} m"),
          },
          {
            text: T("Tablodaki verileri kanıt olarak kullanarak topun sabit ivmeyle düştüğünü gösteriniz.", "Using the data in the table as evidence, show that the ball falls with constant acceleration.", "Zeige mit den Tabellenwerten, dass der Ball gleichmäßig beschleunigt fällt."),
            model: T("Ölçümler arasındaki süre hep {=t2-t1:1} s'dir ve hız her seferinde aynı miktarda, {=10*(t2-t1)} m/s artmaktadır. Eşit zamanlarda eşit hız değişimi sabit ivme demektir; υ / t oranı her sütunda 10 m/s²'dir. Hız–zaman grafiği çizilirse orijinden geçen bir doğru elde edilir.",
              "The time between measurements is always {=t2-t1:1} s and the speed increases by the same amount, {=10*(t2-t1)} m/s, each time. Equal changes of velocity in equal times mean constant acceleration; υ / t is 10 m/s² in every column. A velocity–time graph gives a straight line through the origin.",
              "Zwischen den Messungen liegen stets {=t2-t1:1} s, und die Geschwindigkeit nimmt jedes Mal um {=10*(t2-t1)} m/s zu. Gleiche Änderungen in gleichen Zeiten bedeuten konstante Beschleunigung; υ / t ist in jeder Spalte 10 m/s². Das υ-t-Diagramm ist eine Ursprungsgerade."),
            rubric: [
              { points: 2, text: T("Eşit zaman aralıklarını ve eşit hız artışlarını tablodan gösterir.", "Shows equal time intervals and equal speed increases from the table.", "Zeigt gleiche Zeitintervalle und gleiche Geschwindigkeitszunahmen.") },
              { points: 3, text: T("Δυ / Δt'nin (ya da υ / t'nin) sabit olduğunu hesaplayarak gösterir.", "Shows by calculation that Δυ / Δt (or υ / t) is constant.", "Zeigt rechnerisch, dass Δυ / Δt (bzw. υ / t) konstant ist.") },
              { points: 1, text: T("Sonucu sabit ivme olarak yorumlar.", "Interprets the result as constant acceleration.", "Deutet das Ergebnis als konstante Beschleunigung.") },
            ],
          },
        ],
      },
      { // 5: vakum tüpünde tüy ve madeni para
        vars: { t: { values: [0.4, 0.5, 0.6] }, h: "5 * t * t", ta: { values: [1.2, 1.5, 1.8] } },
        text: T(
          "Uzunluğu {h} m olan saydam bir tüpün içine bir tüy ve bir madeni para konuyor. Tüp önce havayla doluyken, sonra havası boşaltılmışken ters çevriliyor ve cisimlerin tüpün dibine ulaşma süreleri ölçülüyor. Ölçümler tabloda verilmiştir. Buna göre aşağıdaki soruları cevaplayınız.",
          "A feather and a coin are placed in a transparent tube {h} m long. The tube is turned upside down first when it is full of air and then after the air has been pumped out, and the times for the objects to reach the bottom are measured. The measurements are given in the table. Answer the following questions.",
          "In ein durchsichtiges, {h} m langes Rohr werden eine Feder und eine Münze gelegt. Das Rohr wird zuerst mit Luft gefüllt, dann luftleer umgedreht, und die Zeiten bis zum Boden werden gemessen (Tabelle). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(400, 114);
          s.add(f.table(10, 8, [140, 110, 110], 32, [
            [f.t({ tr: "Tüpün içi", en: "Inside the tube", de: "Im Rohr" }), f.t({ tr: "hava", en: "air", de: "Luft" }), f.t({ tr: "vakum", en: "vacuum", de: "Vakuum" })],
            [f.t({ tr: "Madeni para t (s)", en: "Coin t (s)", de: "Münze t (s)" }), f.n(v.t, 1), f.n(v.t, 1)],
            [f.t({ tr: "Tüy t (s)", en: "Feather t (s)", de: "Feder t (s)" }), f.n(v.ta, 1), f.n(v.t, 1)],
          ]));
          return s;
        },
        parts: [
          {
            answer: "2 * h / (t * t)",
            text: T("Vakumdaki ölçümü kullanarak yer çekimi ivmesini hesaplayınız (m/s²).", "Calculate the gravitational acceleration from the vacuum measurement (m/s²).", "Berechne die Fallbeschleunigung aus der Messung im Vakuum (m/s²)."),
            solution: T("g = 2h / t² = 2 · {=h:2} / {=t*t:2} = 10 m/s²", "g = 2h / t² = 2 · {=h:2} / {=t*t:2} = 10 m/s²", "g = 2h / t² = 2 · {=h:2} / {=t*t:2} = 10 m/s²"),
          },
          {
            answer: "2 * h / t",
            text: T("Vakumda tüy tüpün dibine ulaştığında hızı kaç m/s'dir?", "In vacuum, what is the feather's speed when it reaches the bottom, in m/s?", "Wie schnell ist die Feder im Vakuum am Rohrboden in m/s?"),
            solution: T("υ = g·t = 10 · {=t:1} = {=10*t} m/s (ya da ortalama hızın iki katı: 2 · {=h:2} / {=t:1})", "υ = g·t = 10 · {=t:1} = {=10*t} m/s (or twice the average speed: 2 · {=h:2} / {=t:1})", "υ = g·t = 10 · {=t:1} = {=10*t} m/s (oder doppelte mittlere Geschwindigkeit: 2 · {=h:2} / {=t:1})"),
          },
          {
            text: T("Tüy ve madeni para havada farklı, vakumda aynı sürede düşüyor. Bu sonucu açıklayınız; serbest düşmenin hangi koşulda tanımlandığını belirtiniz.", "The feather and the coin take different times in air but the same time in vacuum. Explain this and state under which condition free fall is defined.", "Feder und Münze brauchen in Luft unterschiedlich lange, im Vakuum gleich lange. Erkläre das und nenne die Bedingung, unter der der freie Fall definiert ist."),
            model: T("Havada cisimlere ağırlığın yanında hava direnci de etki eder; tüyün ağırlığı küçük, yüzeyi geniş olduğundan hava direnci onu çok yavaşlatır ({=ta:1} s). Vakumda hava direnci yoktur; iki cisme de yalnız ağırlık etki eder ve ikisi de aynı ivmeyle (g) düşer, bu yüzden ikisi de {=t:1} s'de dibe ulaşır. Serbest düşme, yalnız yer çekimi kuvvetinin etkidiği (hava direncinin önemsiz olduğu) hareket olarak tanımlanır.",
              "In air, air resistance acts besides the weight; the feather has a small weight and a large surface, so air resistance slows it a lot ({=ta:1} s). In vacuum there is no air resistance; only the weight acts and both fall with the same acceleration g, reaching the bottom in {=t:1} s. Free fall is defined as motion under gravity alone (air resistance negligible).",
              "In Luft wirkt neben der Gewichtskraft der Luftwiderstand; die Feder hat geringes Gewicht und große Fläche und wird stark gebremst ({=ta:1} s). Im Vakuum gibt es keinen Luftwiderstand; nur die Gewichtskraft wirkt, beide fallen mit g und kommen nach {=t:1} s an. Freier Fall ist die Bewegung allein unter der Schwerkraft (Luftwiderstand vernachlässigbar)."),
            rubric: [
              { points: 2, text: T("Havadaki farkı hava direncine bağlar.", "Attributes the difference in air to air resistance.", "Führt den Unterschied in Luft auf den Luftwiderstand zurück.") },
              { points: 2, text: T("Vakumda iki cismin aynı ivmeyle düştüğünü açıklar.", "Explains that both fall with the same acceleration in vacuum.", "Erklärt, dass beide im Vakuum gleich beschleunigt fallen.") },
              { points: 2, text: T("Serbest düşmeyi yalnız yer çekiminin etkisinde hareket olarak tanımlar.", "Defines free fall as motion under gravity alone.", "Definiert den freien Fall als Bewegung allein unter Schwerkraft.") },
            ],
          },
        ],
      },
    ],

  });

  // --- 11.1.3 İki boyutta hareket: masadan yuvarlanan bilye ----------------------------
  QB.add({
    id: "yazili-yatay-atis-masa",
    subject: "fizik", topic: "hareket", grade: 11, level: 3,
    outcome: "FİZ.11.1.3",
    vars: {
      h: { values: [0.45, 0.8, 1.25] },
      v0: { values: [1, 1.5, 2, 3] },
      tf: "sqrt(2 * h / 10)",
    },
    text: T(
      "Yatay bir masanın üzerinde yuvarlanan bir bilye, {v0} m/s hızla masanın kenarından çıkıyor ve masa yüksekliği {h} m olan zemine düşüyor (hava direnci önemsizdir, g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
      "A ball rolling on a horizontal table leaves the edge at {v0} m/s and falls to the floor, {h} m below the table top (air resistance is negligible, g = 10 m/s²). Answer the following questions.",
      "Eine Kugel rollt auf einem waagerechten Tisch, verlässt die Kante mit {v0} m/s und fällt auf den {h} m tiefer liegenden Boden (Luftwiderstand vernachlässigbar, g = 10 m/s²). Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 4, unit: "s", answer: "tf", decimals: 1,
        text: T("Bilye masanın kenarından çıktıktan kaç saniye sonra yere çarpar?", "How many seconds after leaving the edge does the ball hit the floor?", "Nach wie vielen Sekunden trifft die Kugel auf den Boden?"),
        partial: [{ points: 2, text: T("Düşey hareket için h = ½·g·t² bağıntısını kullanır.", "Uses h = ½·g·t² for the vertical motion.", "Nutzt h = ½·g·t² für die senkrechte Bewegung.") }],
        solution: T("{h} = ½ · 10 · t² → t = {=tf:1} s", "{h} = ½ · 10 · t² → t = {=tf:1} s", "{h} = ½ · 10 · t² → t = {=tf:1} s"),
      },
      {
        kind: "number", points: 4, unit: "m", answer: "v0 * tf", decimals: 2,
        text: T("Bilye masanın kenarından yatayda kaç metre uzağa düşer?", "How far from the edge of the table (horizontally) does the ball land?", "Wie weit von der Tischkante (waagerecht) landet die Kugel?"),
        solution: T("x = {v0} · {=tf:1} = {=v0*tf:2} m", "x = {v0} · {=tf:1} = {=v0*tf:2} m", "x = {v0} · {=tf:1} = {=v0*tf:2} m"),
      },
      {
        kind: "number", points: 3, unit: "m/s", answer: "10 * tf", decimals: 1,
        text: T("Bilye yere çarptığı anda hızının düşey bileşeni kaç m/s'dir?", "What is the vertical component of the ball's velocity when it hits the floor?", "Wie groß ist die senkrechte Geschwindigkeitskomponente beim Aufprall?"),
        solution: T("υy = g·t = 10 · {=tf:1} = {=10*tf:1} m/s", "υy = g·t = 10 · {=tf:1} = {=10*tf:1} m/s", "υy = g·t = 10 · {=tf:1} = {=10*tf:1} m/s"),
      },
      {
        kind: "text",
        text: T("Aynı masadan iki kat hızla çıkan bir bilyenin uçuş süresi ve yatay menzili nasıl değişir? Yatay ve düşey hareketlerin birbirinden bağımsız olduğunu kullanarak açıklayınız.", "How do the flight time and the horizontal range change for a ball leaving the same table at twice the speed? Explain using the independence of horizontal and vertical motion.", "Wie ändern sich Flugzeit und Wurfweite einer Kugel, die denselben Tisch mit doppelter Geschwindigkeit verlässt? Erkläre mit der Unabhängigkeit von waagerechter und senkrechter Bewegung."),
        model: T("Düşey hareket yatay hızdan bağımsızdır: iki bilye de durgun hâldeki gibi {h} m düşer, bu yüzden uçuş süresi değişmez ({=tf:1} s). Yatayda bilye sabit hızla gider; hız iki katına çıkınca aynı sürede iki kat yol alır, menzil {=2*v0*tf:2} m olur.",
          "The vertical motion does not depend on the horizontal speed: both balls fall {h} m as if starting from rest, so the flight time is the same ({=tf:1} s). Horizontally the ball moves at constant speed; at twice the speed it covers twice the distance in the same time, so the range becomes {=2*v0*tf:2} m.",
          "Die senkrechte Bewegung hängt nicht von der waagerechten Geschwindigkeit ab: Beide Kugeln fallen {h} m wie aus der Ruhe, die Flugzeit bleibt gleich ({=tf:1} s). Waagerecht bewegt sich die Kugel gleichförmig; bei doppelter Geschwindigkeit legt sie in derselben Zeit die doppelte Strecke zurück, die Wurfweite wird {=2*v0*tf:2} m."),
        rubric: [
          { points: 2, text: T("Uçuş süresinin değişmediğini düşey hareketin bağımsızlığıyla açıklar.", "Explains that the flight time is unchanged because the vertical motion is independent.", "Erklärt die gleiche Flugzeit mit der Unabhängigkeit der senkrechten Bewegung.") },
          { points: 2, text: T("Menzilin iki katına çıktığını yatayda sabit hızla gerekçelendirir.", "Justifies that the range doubles because the horizontal speed is constant.", "Begründet die doppelte Wurfweite mit der konstanten waagerechten Geschwindigkeit.") },
          { points: 1, text: T("Yeni menzili ({=2*v0*tf:2} m) hesaplar.", "Calculates the new range ({=2*v0*tf:2} m).", "Berechnet die neue Wurfweite ({=2*v0*tf:2} m).") },
        ],
      },
    ],
    // Kurgular: yatay atış (yatayda sabit hız, düşeyde serbest düşme); bağlam, istenen büyüklükler ve açıklama maddesi değişir.
    scenarios: [
      {}, // 1: masadan yuvarlanan bilye (ana şablon)
      { // 2: alçak uçan uçaktan bırakılan yardım paketi
        vars: { tf: { values: [5, 6, 7, 8] }, h: "5 * tf * tf", v0: { values: [40, 50, 60, 80] } },
        text: T(
          "Yerden {h} m yükseklikte {v0} m/s sabit hızla yatay uçan bir uçak, yerdeki bir hedefe yardım paketi bırakacaktır (hava direnci önemsizdir, g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
          "A plane flying horizontally at a constant {v0} m/s, {h} m above the ground, is to drop a relief parcel onto a target on the ground (air resistance is negligible, g = 10 m/s²). Answer the following questions.",
          "Ein Flugzeug fliegt in {h} m Höhe waagerecht mit konstant {v0} m/s und soll ein Hilfspaket auf ein Ziel am Boden abwerfen (Luftwiderstand vernachlässigbar, g = 10 m/s²). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.ground(10, 330, 150), f.rect(30, 20, 60, 14, "obj", 7), f.arrow(96, 27, 126, 27, "acc"), f.text(111, 16, f.$("v0") + " m/s", { cls: "mut", size: 10 }));
          s.add(f.path("M 60 36 Q 200 50 280 148", "dash"), f.bayrak(280, 150), f.dimV(20, 34, 150, f.$("h") + " m", false), f.dimH(60, 280, 164, "?", true));
          return s;
        },
        parts: [
          {
            decimals: 0,
            text: T("Paket bırakıldıktan kaç saniye sonra yere düşer?", "How many seconds after release does the parcel hit the ground?", "Nach wie vielen Sekunden trifft das Paket auf den Boden?"),
            solution: T("{h} = ½ · 10 · t² → t = {tf} s", "{h} = ½ · 10 · t² → t = {tf} s", "{h} = ½ · 10 · t² → t = {tf} s"),
          },
          {
            decimals: 0,
            text: T("Paketin hedefe düşmesi için uçak hedefe yatayda kaç metre kala paketi bırakmalıdır?", "How far before the target (horizontally) must the plane release the parcel so that it lands on the target?", "Wie weit (waagerecht) vor dem Ziel muss das Paket abgeworfen werden?"),
            solution: T("Paket yatayda uçakla aynı hızla gider: x = {v0} · {tf} = {=v0*tf} m", "The parcel keeps the plane's horizontal speed: x = {v0} · {tf} = {=v0*tf} m", "Das Paket behält die waagerechte Geschwindigkeit: x = {v0} · {tf} = {=v0*tf} m"),
          },
          {
            decimals: 0,
            text: T("Paket yere çarptığı anda hızının düşey bileşeni kaç m/s'dir?", "What is the vertical component of the parcel's velocity when it hits the ground?", "Wie groß ist die senkrechte Geschwindigkeitskomponente beim Aufprall?"),
            solution: T("υy = g·t = 10 · {tf} = {=10*tf} m/s", "υy = g·t = 10 · {tf} = {=10*tf} m/s", "υy = g·t = 10 · {tf} = {=10*tf} m/s"),
          },
          {
            text: T("Uçaktaki pilot, düşmekte olan paketi uçağa göre nerede görür? Yere duran bir gözlemcinin gördüğü yörüngeyle karşılaştırarak açıklayınız.", "Where does the pilot see the falling parcel relative to the plane? Explain and compare with the path seen by an observer standing on the ground.", "Wo sieht die Pilotin das fallende Paket relativ zum Flugzeug? Erkläre und vergleiche mit der Bahn, die ein Beobachter am Boden sieht."),
            model: T("Paketin yatay hızı uçağınkiyle aynıdır ({v0} m/s) ve yatayda ivmesi yoktur; bu yüzden paket her an uçağın tam altındadır. Pilot paketi düz bir çizgi boyunca, hızlanarak aşağı düşüyor görür. Yerdeki gözlemci ise yatayda sabit hızla, düşeyde serbest düşen paketin parabol biçiminde bir yörünge çizdiğini görür.",
              "The parcel has the same horizontal speed as the plane ({v0} m/s) and no horizontal acceleration, so it is always directly below the plane. The pilot sees it falling straight down and speeding up. An observer on the ground sees constant horizontal speed combined with free fall, i.e. a parabolic path.",
              "Das Paket hat dieselbe waagerechte Geschwindigkeit wie das Flugzeug ({v0} m/s) und keine waagerechte Beschleunigung; es ist stets direkt unter dem Flugzeug. Die Pilotin sieht es senkrecht nach unten fallen und schneller werden. Ein Beobachter am Boden sieht konstante waagerechte Geschwindigkeit plus freien Fall, also eine Parabelbahn."),
            rubric: [
              { points: 2, text: T("Paketin yatay hızının uçakla aynı kaldığını belirtir.", "States that the parcel keeps the plane's horizontal speed.", "Gibt an, dass das Paket die waagerechte Geschwindigkeit des Flugzeugs behält.") },
              { points: 2, text: T("Pilota göre paketin düşey bir doğru boyunca düştüğünü açıklar.", "Explains that relative to the pilot the parcel falls along a vertical line.", "Erklärt, dass das Paket für die Pilotin senkrecht fällt.") },
              { points: 1, text: T("Yerdeki gözlemcinin parabol gördüğünü belirtir.", "States that the ground observer sees a parabola.", "Gibt an, dass der Beobachter am Boden eine Parabel sieht.") },
            ],
          },
        ],
      },
      { // 3: yatay tutulan bahçe hortumu; menzilden çıkış hızı
        vars: { h: { values: [0.8, 1.25, 1.8] }, tf: "sqrt(2 * h / 10)", v0: { values: [4, 5, 6, 8] }, x: "v0 * tf" },
        text: T(
          "Bir bahçıvan, ağzı yerden {h} m yükseklikte olan bir hortumu yatay tutuyor; su, hortumun ağzının tam altındaki noktadan yatayda {=x:1} m uzağa düşüyor (hava direnci önemsizdir, g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
          "A gardener holds a hose horizontally with its nozzle {h} m above the ground; the water lands {=x:1} m (horizontally) from the point directly below the nozzle (air resistance is negligible, g = 10 m/s²). Answer the following questions.",
          "Ein Gärtner hält einen Schlauch waagerecht, die Düse ist {h} m über dem Boden; das Wasser trifft {=x:1} m (waagerecht) vom Punkt unter der Düse auf (Luftwiderstand vernachlässigbar, g = 10 m/s²). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(320, 150);
          s.add(f.ground(10, 310, 130), f.insan(40, 130, ""), f.line(44, 106, 70, 74, "ln thick"), f.line(70, 74, 92, 74, "ln thick"));
          s.add(f.path("M 92 74 Q 200 80 262 128", "dash"), f.dimV(110, 74, 130, f.$("h") + " m", false), f.dimH(92, 262, 144, f.n(v.x, 1) + " m", false));
          return s;
        },
        parts: [
          {
            text: T("Su damlacıkları hortumdan çıktıktan kaç saniye sonra yere ulaşır?", "How many seconds after leaving the hose do the water drops reach the ground?", "Nach wie vielen Sekunden erreichen die Wassertropfen den Boden?"),
          },
          {
            answer: "v0", unit: "m/s", decimals: 1,
            text: T("Suyun hortumdan çıkış hızı kaç m/s'dir?", "At what speed does the water leave the hose, in m/s?", "Mit welcher Geschwindigkeit verlässt das Wasser den Schlauch in m/s?"),
            solution: T("Yatayda sabit hız: υ₀ = x / t = {=x:1} / {=tf:1} = {v0} m/s", "Constant horizontal speed: υ₀ = x / t = {=x:1} / {=tf:1} = {v0} m/s", "Konstante waagerechte Geschwindigkeit: υ₀ = x / t = {=x:1} / {=tf:1} = {v0} m/s"),
          },
          {
            text: T("Su yere ulaştığı anda hızının düşey bileşeni kaç m/s'dir?", "What is the vertical component of the water's velocity when it reaches the ground?", "Wie groß ist die senkrechte Geschwindigkeitskomponente beim Auftreffen?"),
          },
          {
            text: T("Bahçıvan hortumu aynı çıkış hızıyla, ağzı yerden dört kat yüksekte olacak biçimde tutarsa suyun uçuş süresi ve menzili nasıl değişir? Açıklayınız.", "If the gardener holds the hose with the same outlet speed but with the nozzle four times as high, how do the flight time and the range change? Explain.", "Wie ändern sich Flugzeit und Wurfweite, wenn der Gärtner die Düse bei gleicher Austrittsgeschwindigkeit viermal so hoch hält? Erkläre."),
            model: T("Uçuş süresi yalnız düşey harekete bağlıdır: t = √(2h/g). Yükseklik 4 katına çıkınca süre √4 = 2 katına çıkar ({=tf:1} s → {=2*tf:1} s). Yatay hız değişmediği için menzil de süreyle orantılı olarak 2 katına çıkar ({=x:1} m → {=2*x:1} m). Menzil yükseklikle doğru orantılı değil, yüksekliğin kareköküyle orantılıdır.",
              "The flight time depends only on the vertical motion: t = √(2h/g). Four times the height gives √4 = 2 times the time ({=tf:1} s → {=2*tf:1} s). The horizontal speed is unchanged, so the range also doubles ({=x:1} m → {=2*x:1} m). The range is proportional to the square root of the height, not to the height.",
              "Die Flugzeit hängt nur von der senkrechten Bewegung ab: t = √(2h/g). Vierfache Höhe ergibt √4 = 2-fache Zeit ({=tf:1} s → {=2*tf:1} s). Die waagerechte Geschwindigkeit bleibt gleich, also verdoppelt sich auch die Wurfweite ({=x:1} m → {=2*x:1} m). Sie ist proportional zur Wurzel der Höhe, nicht zur Höhe."),
            rubric: [
              { points: 2, text: T("Sürenin √h ile orantılı olduğunu ve 2 katına çıktığını gösterir.", "Shows that the time is proportional to √h and doubles.", "Zeigt, dass die Zeit proportional zu √h ist und sich verdoppelt.") },
              { points: 2, text: T("Menzilin de 2 katına çıktığını yatay sabit hızla gerekçelendirir.", "Justifies with constant horizontal speed that the range doubles too.", "Begründet mit konstanter waagerechter Geschwindigkeit die doppelte Wurfweite.") },
              { points: 1, text: T("Menzilin 4 katına çıkmadığını belirtir.", "States that the range does not become four times larger.", "Gibt an, dass die Wurfweite nicht vervierfacht wird.") },
            ],
          },
        ],
      },
      { // 4: kayakçı atlama rampasından yatay çıkış; iniş hızı
        vars: { tf: { values: [1, 2, 3] }, h: "5 * tf * tf", v0: { values: [10, 15, 20, 25] } },
        text: T(
          "Bir kayakçı, atlama rampasının ucundan {v0} m/s hızla yatay olarak ayrılıyor ve rampanın ucundan {h} m aşağıdaki düz bir karlı alana iniyor (hava direnci önemsizdir, g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
          "A skier leaves the end of a jump ramp horizontally at {v0} m/s and lands on a flat snowfield {h} m below the end of the ramp (air resistance is negligible, g = 10 m/s²). Answer the following questions.",
          "Ein Skispringer verlässt das Schanzenende waagerecht mit {v0} m/s und landet auf einer ebenen Schneefläche {h} m unterhalb des Schanzenendes (Luftwiderstand vernachlässigbar, g = 10 m/s²). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.path("M 10 30 Q 60 60 100 60 L 100 140", "ln"), f.line(100, 140, 330, 140), f.kosucu(96, 58, ""));
          s.add(f.path("M 104 56 Q 200 62 270 138", "dash"), f.arrow(110, 44, 140, 44, "acc"), f.text(125, 32, f.$("v0") + " m/s", { cls: "mut", size: 10 }), f.dimV(86, 60, 140, f.$("h") + " m", false));
          return s;
        },
        parts: [
          {
            decimals: 0,
            text: T("Kayakçı rampadan ayrıldıktan kaç saniye sonra yere iner?", "How many seconds after leaving the ramp does the skier land?", "Nach wie vielen Sekunden landet der Skispringer?"),
            solution: T("{h} = ½ · 10 · t² → t = {tf} s", "{h} = ½ · 10 · t² → t = {tf} s", "{h} = ½ · 10 · t² → t = {tf} s"),
          },
          {
            decimals: 0,
            text: T("Kayakçı rampanın ucundan yatayda kaç metre uzağa iner?", "How far from the end of the ramp (horizontally) does the skier land?", "Wie weit (waagerecht) vom Schanzenende landet der Skispringer?"),
            solution: T("x = {v0} · {tf} = {=v0*tf} m", "x = {v0} · {tf} = {=v0*tf} m", "x = {v0} · {tf} = {=v0*tf} m"),
          },
          {
            answer: "sqrt(v0 * v0 + 100 * tf * tf)",
            text: T("Kayakçının yere indiği andaki hızının büyüklüğü kaç m/s'dir?", "What is the magnitude of the skier's velocity at landing, in m/s?", "Wie groß ist der Betrag der Geschwindigkeit bei der Landung in m/s?"),
            partial: [{ points: 1, text: T("Düşey bileşeni υy = {=10*tf} m/s olarak bulur.", "Finds the vertical component υy = {=10*tf} m/s.", "Bestimmt die senkrechte Komponente υy = {=10*tf} m/s.") }],
            solution: T("υx = {v0} m/s, υy = 10 · {tf} = {=10*tf} m/s; υ = √({v0}² + {=10*tf}²) = {=sqrt(v0*v0+100*tf*tf):1} m/s", "υx = {v0} m/s, υy = 10 · {tf} = {=10*tf} m/s; υ = √({v0}² + {=10*tf}²) = {=sqrt(v0*v0+100*tf*tf):1} m/s", "υx = {v0} m/s, υy = 10 · {tf} = {=10*tf} m/s; υ = √({v0}² + {=10*tf}²) = {=sqrt(v0*v0+100*tf*tf):1} m/s"),
          },
          {
            text: T("Kayakçı havadayken hızının yönü nasıl değişir? Hızın yatay ve düşey bileşenlerinin zamanla nasıl değiştiğini kullanarak açıklayınız.", "How does the direction of the skier's velocity change during the flight? Explain using how the horizontal and vertical components change with time.", "Wie ändert sich die Richtung der Geschwindigkeit während des Flugs? Erkläre mit der zeitlichen Änderung der waagerechten und senkrechten Komponente."),
            model: T("Yatay bileşen sabittir ({v0} m/s), çünkü yatayda kuvvet yoktur. Düşey bileşen her saniye 10 m/s artar (0'dan {=10*tf} m/s'ye). Bu yüzden hız vektörü giderek aşağıya döner; yatayla yaptığı açı büyür. İnişte tan α = {=10*tf} / {v0} olur.",
              "The horizontal component is constant ({v0} m/s) because there is no horizontal force. The vertical component grows by 10 m/s every second (from 0 to {=10*tf} m/s). Therefore the velocity vector turns more and more downwards; its angle with the horizontal increases. At landing tan α = {=10*tf} / {v0}.",
              "Die waagerechte Komponente ist konstant ({v0} m/s), da waagerecht keine Kraft wirkt. Die senkrechte wächst pro Sekunde um 10 m/s (von 0 auf {=10*tf} m/s). Der Geschwindigkeitsvektor dreht sich daher immer weiter nach unten; der Winkel zur Waagerechten wächst. Bei der Landung gilt tan α = {=10*tf} / {v0}."),
            rubric: [
              { points: 2, text: T("Yatay bileşenin sabit kaldığını gerekçesiyle belirtir.", "States with a reason that the horizontal component stays constant.", "Begründet, dass die waagerechte Komponente konstant bleibt.") },
              { points: 2, text: T("Düşey bileşenin düzgün arttığını belirtir.", "States that the vertical component increases uniformly.", "Gibt an, dass die senkrechte Komponente gleichmäßig zunimmt.") },
              { points: 1, text: T("Hızın giderek aşağı döndüğü (açının arttığı) sonucuna varır.", "Concludes that the velocity turns more and more downwards (angle increases).", "Folgert, dass sich die Geschwindigkeit immer weiter nach unten dreht.") },
            ],
          },
        ],
      },
      { // 5: cetvelle vurulan iki bozuk para; biri düşer, biri yatay fırlar
        vars: { h: { values: [0.8, 1.25] }, tf: "sqrt(2 * h / 10)", v0: { values: [1, 1.5, 2, 2.5] } },
        text: T(
          "Bir masanın kenarında iki özdeş bozuk para duruyor. Bir öğrenci cetvelle hızlıca vurduğunda K parası {v0} m/s hızla yatay fırlıyor, L parası aynı anda kenardan serbestçe aşağı düşüyor. Masa yüksekliği {h} m'dir (hava direnci önemsizdir, g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
          "Two identical coins lie at the edge of a table. When a student strikes quickly with a ruler, coin K flies off horizontally at {v0} m/s and at the same moment coin L simply drops from the edge. The table is {h} m high (air resistance is negligible, g = 10 m/s²). Answer the following questions.",
          "Zwei gleiche Münzen liegen an der Tischkante. Ein schneller Schlag mit einem Lineal schleudert Münze K waagerecht mit {v0} m/s weg, gleichzeitig fällt Münze L einfach von der Kante. Der Tisch ist {h} m hoch (Luftwiderstand vernachlässigbar, g = 10 m/s²). Beantworte die folgenden Fragen.",
        ),
        figure: (v, f) => {
          const s = f.svg(320, 160);
          s.add(f.rect(20, 40, 110, 8, "obj"), f.line(30, 48, 30, 140), f.line(120, 48, 120, 140), f.ground(10, 310, 140));
          s.add(f.rect(112, 34, 10, 6, "obj", 1), f.text(108, 28, "L", { a: "end" }), f.rect(124, 34, 10, 6, "liq", 1), f.text(140, 28, "K", { a: "start" }), f.line(60, 30, 104, 36, "ln thick"));
          s.add(f.dashed(117, 44, 117, 138), f.path("M 134 38 Q 200 44 236 138", "dash"), f.dimV(290, 40, 140, f.$("h") + " m", false));
          return s;
        },
        parts: [
          {
            text: T("K parası kaç saniye sonra yere çarpar?", "After how many seconds does coin K hit the floor?", "Nach wie vielen Sekunden trifft Münze K auf den Boden?"),
          },
          {
            text: T("K parası masanın kenarından yatayda kaç metre uzağa düşer?", "How far from the edge of the table (horizontally) does coin K land?", "Wie weit (waagerecht) von der Tischkante landet Münze K?"),
          },
          {
            text: T("L parası yere çarptığı anda hızı kaç m/s'dir?", "What is coin L's speed when it hits the floor?", "Wie schnell ist Münze L beim Aufprall?"),
            solution: T("L serbest düşer: υ = g·t = 10 · {=tf:1} = {=10*tf:1} m/s (K'nin düşey bileşeniyle aynı)", "L falls freely: υ = g·t = 10 · {=tf:1} = {=10*tf:1} m/s (same as K's vertical component)", "L fällt frei: υ = g·t = 10 · {=tf:1} = {=10*tf:1} m/s (gleich K's senkrechter Komponente)"),
          },
          {
            text: T("Hangi para yere önce çarpar? Yatay ve düşey hareketlerin bağımsızlığını kullanarak açıklayınız.", "Which coin hits the floor first? Explain using the independence of horizontal and vertical motion.", "Welche Münze trifft zuerst auf? Erkläre mit der Unabhängigkeit von waagerechter und senkrechter Bewegung."),
            model: T("İki para aynı anda yere çarpar. İkisi de düşeyde ilk hızsız başlar ve düşeyde yalnız yer çekimi etkisinde aynı ivmeyle (g) {h} m düşer; düşme süresi ikisi için de {=tf:1} s'dir. K'nin yatay hızı yalnız ne kadar uzağa düşeceğini ({=v0*tf:2} m) belirler, düşme süresini değiştirmez.",
              "Both coins hit the floor at the same time. Both start with zero vertical velocity and fall {h} m vertically under gravity alone with the same acceleration g; the fall time is {=tf:1} s for both. K's horizontal speed only determines how far away it lands ({=v0*tf:2} m), not the fall time.",
              "Beide Münzen treffen gleichzeitig auf. Beide starten senkrecht ohne Geschwindigkeit und fallen allein unter der Schwerkraft mit g um {h} m; die Fallzeit ist für beide {=tf:1} s. K's waagerechte Geschwindigkeit bestimmt nur, wie weit sie landet ({=v0*tf:2} m), nicht die Fallzeit."),
            rubric: [
              { points: 2, text: T("Paraların aynı anda çarptığını belirtir.", "States that the coins land at the same time.", "Gibt an, dass beide gleichzeitig aufkommen.") },
              { points: 2, text: T("Düşey ilk hızların sıfır ve ivmelerin aynı olduğunu gerekçe gösterir.", "Gives as reason that both vertical initial velocities are zero and the accelerations are equal.", "Begründet mit senkrechter Anfangsgeschwindigkeit null und gleicher Beschleunigung.") },
              { points: 1, text: T("Yatay hızın yalnız menzili etkilediğini belirtir.", "States that the horizontal speed only affects the range.", "Gibt an, dass die waagerechte Geschwindigkeit nur die Wurfweite beeinflusst.") },
            ],
          },
        ],
      },
    ],

  });

  // --- 11.1.4 / 11.1.5 Newton yasaları: buz pistinde kızak ------------------------------
  QB.add({
    id: "yazili-newton-kizak",
    subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
    outcome: "FİZ.11.1.5",
    vars: {
      m: { values: [20, 25, 40, 50] },
      F: { values: [40, 50, 60, 80, 100] },
      t: { values: [2, 3, 4] },
      a: "F / m",
    },
    where: ["a >= 1", "a <= 4"],
    text: T(
      "Sürtünmenin önemsiz olduğu bir buz pistinde durmakta olan {m} kg kütleli kızak, bir sporcu tarafından yatay ve sabit {F} N'luk kuvvetle {t} s boyunca itiliyor; ardından sporcu kızağı bırakıyor (g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
      "On an ice rink where friction is negligible, a sled of mass {m} kg at rest is pushed by an athlete with a constant horizontal force of {F} N for {t} s; then the athlete lets go (g = 10 m/s²). Answer the following questions.",
      "Auf einer Eisbahn mit vernachlässigbarer Reibung wird ein ruhender Schlitten der Masse {m} kg von einer Sportlerin {t} s lang mit einer konstanten waagerechten Kraft von {F} N geschoben; dann lässt sie los (g = 10 m/s²). Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "m/s²", answer: "a", decimals: 2,
        text: T("İtme sırasında kızağın ivmesi kaç m/s²'dir?", "What is the sled's acceleration while it is being pushed?", "Wie groß ist die Beschleunigung des Schlittens beim Schieben?"),
        solution: T("a = F / m = {F} / {m} = {=a:2} m/s²", "a = F / m = {F} / {m} = {=a:2} m/s²", "a = F / m = {F} / {m} = {=a:2} m/s²"),
      },
      {
        kind: "number", points: 3, unit: "m/s", answer: "a * t", decimals: 1,
        text: T("Sporcu kızağı bıraktığı anda kızağın hızı kaç m/s'dir?", "What is the sled's speed when the athlete lets go?", "Wie schnell ist der Schlitten, wenn die Sportlerin loslässt?"),
        solution: T("υ = a·t = {=a:2} · {t} = {=a*t:1} m/s", "υ = a·t = {=a:2} · {t} = {=a*t:1} m/s", "υ = a·t = {=a:2} · {t} = {=a*t:1} m/s"),
      },
      {
        kind: "select", points: 3,
        text: T("Sporcu kızağı bıraktıktan sonra kızak nasıl hareket eder?", "How does the sled move after the athlete lets go?", "Wie bewegt sich der Schlitten, nachdem die Sportlerin losgelassen hat?"),
        options: [T("Sabit hızla gitmeye devam eder", "It keeps moving at constant speed", "Er gleitet mit konstanter Geschwindigkeit weiter"), T("Yavaşlayarak durur", "It slows down and stops", "Er wird langsamer und hält an"), T("Hızlanmaya devam eder", "It keeps speeding up", "Er wird weiter schneller")],
        answer: "1",
        solution: T("Bırakıldıktan sonra kızağa etki eden net kuvvet sıfırdır (ağırlık ile normal kuvvet dengededir); eylemsizlik ilkesine göre sabit hızla gider.", "After release the net force on the sled is zero (weight and normal force balance); by the law of inertia it moves at constant speed.", "Nach dem Loslassen ist die resultierende Kraft null (Gewicht und Normalkraft heben sich auf); nach dem Trägheitsgesetz gleitet er gleichförmig weiter."),
      },
      {
        kind: "text",
        text: T("İtme sırasında kızağın serbest cisim diyagramını kelimelerle betimleyiniz: hangi kuvvetler, hangi cisim tarafından, hangi yönde ve kaç N büyüklüğünde etki eder? Bileşke kuvveti yazınız.", "Describe in words the free-body diagram of the sled while it is being pushed: which forces act, exerted by which body, in which direction and how large? State the net force.", "Beschreibe den Kräfteplan des Schlittens beim Schieben in Worten: Welche Kräfte wirken, von welchem Körper ausgeübt, in welche Richtung und wie groß? Gib die resultierende Kraft an."),
        model: T("Kızağa üç kuvvet etki eder: Dünya'nın uyguladığı aşağı yönlü ağırlık ({=10*m} N), buzun uyguladığı yukarı yönlü normal kuvvet ({=10*m} N) ve sporcunun uyguladığı yatay itme kuvveti ({F} N). Düşeydeki kuvvetler birbirini dengeler; bileşke kuvvet itme yönünde {F} N'dur.",
          "Three forces act on the sled: its weight downwards exerted by the Earth ({=10*m} N), the normal force upwards exerted by the ice ({=10*m} N) and the horizontal push of the athlete ({F} N). The vertical forces balance; the net force is {F} N in the direction of the push.",
          "Auf den Schlitten wirken drei Kräfte: die Gewichtskraft nach unten, ausgeübt von der Erde ({=10*m} N), die Normalkraft nach oben, ausgeübt vom Eis ({=10*m} N), und die waagerechte Schubkraft der Sportlerin ({F} N). Die senkrechten Kräfte heben sich auf; die resultierende Kraft beträgt {F} N in Schubrichtung."),
        rubric: [
          { points: 2, text: T("Ağırlığı (Dünya, aşağı, {=10*m} N) doğru betimler.", "Describes the weight correctly (Earth, downwards, {=10*m} N).", "Beschreibt die Gewichtskraft richtig (Erde, nach unten, {=10*m} N).") },
          { points: 2, text: T("Normal kuvveti (buz, yukarı, {=10*m} N) doğru betimler.", "Describes the normal force correctly (ice, upwards, {=10*m} N).", "Beschreibt die Normalkraft richtig (Eis, nach oben, {=10*m} N).") },
          { points: 1, text: T("İtme kuvvetini (sporcu, yatay, {F} N) doğru betimler.", "Describes the pushing force correctly (athlete, horizontal, {F} N).", "Beschreibt die Schubkraft richtig (Sportlerin, waagerecht, {F} N).") },
          { points: 1, text: T("Bileşke kuvvetin itme yönünde {F} N olduğunu belirtir.", "States that the net force is {F} N in the direction of the push.", "Gibt an, dass die resultierende Kraft {F} N in Schubrichtung beträgt.") },
        ],
      },
    ],
    // Kurgular: aynı model (F = m·a, v = a·t, bırakınca ΣF = 0); farklı sporcu ve ortam. Sorular ortak ("kızak").
    scenarios: [
      {}, // 1: buz pistinde kızak (ana şablon)
      { // 2: kızak yarışı antrenmanı
        text: T(
          "Sürtünmenin önemsiz olduğu bir kış sporları tesisinde, durmakta olan {m} kg kütleli kızak, antrenörün yatay ve sabit {F} N'luk kuvvetiyle {t} s boyunca itiliyor; ardından antrenör kızağı bırakıyor (g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
          "At a winter-sports centre where friction is negligible, a sled of mass {m} kg at rest is pushed by the coach with a constant horizontal force of {F} N for {t} s; then the coach lets go (g = 10 m/s²). Answer the following questions.",
          "In einem Wintersportzentrum mit vernachlässigbarer Reibung wird ein ruhender Schlitten der Masse {m} kg vom Trainer {t} s lang mit einer konstanten waagerechten Kraft von {F} N geschoben; dann lässt er los (g = 10 m/s²). Beantworte die folgenden Fragen.",
        ),
      },
      { // 3: donmuş göl
        text: T(
          "Donmuş bir gölün düz buz yüzeyinde sürtünme önemsizdir. Durmakta olan {m} kg kütleli kızak, bir çocuk tarafından yatay ve sabit {F} N'luk kuvvetle {t} s boyunca itiliyor; sonra çocuk kızağı bırakıyor (g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
          "On the flat ice of a frozen lake friction is negligible. A sled of mass {m} kg at rest is pushed by a child with a constant horizontal force of {F} N for {t} s; then the child lets go (g = 10 m/s²). Answer the following questions.",
          "Auf dem ebenen Eis eines zugefrorenen Sees ist die Reibung vernachlässigbar. Ein ruhender Schlitten der Masse {m} kg wird von einem Kind {t} s lang mit einer konstanten waagerechten Kraft von {F} N geschoben; dann lässt das Kind los (g = 10 m/s²). Beantworte die folgenden Fragen.",
        ),
      },
      { // 4: kayakçı
        text: T(
          "Sürtünmesiz kabul edilen yatay bir kar pistinde durmakta olan {m} kg kütleli kızağı, kayakçı bir arkadaşı yatay ve sabit {F} N'luk kuvvetle {t} s boyunca itiyor; ardından kızağı bırakıyor (g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
          "On a horizontal snow track where friction is neglected, a skier pushes a friend's sled of mass {m} kg, initially at rest, with a constant horizontal force of {F} N for {t} s and then lets go (g = 10 m/s²). Answer the following questions.",
          "Auf einer waagerechten Schneepiste ohne Reibung schiebt ein Skifahrer den ruhenden Schlitten eines Freundes der Masse {m} kg {t} s lang mit einer konstanten waagerechten Kraft von {F} N und lässt dann los (g = 10 m/s²). Beantworte die folgenden Fragen.",
        ),
      },
      { // 5: kutup araştırma
        text: T(
          "Bir kutup araştırma istasyonunda, sürtünmenin önemsiz olduğu düz buzda durmakta olan {m} kg kütleli ekipman kızağı, bir araştırmacı tarafından yatay ve sabit {F} N'luk kuvvetle {t} s boyunca itiliyor; ardından araştırmacı kızağı bırakıyor (g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
          "At a polar research station, an equipment sled of mass {m} kg at rest on flat ice with negligible friction is pushed by a researcher with a constant horizontal force of {F} N for {t} s; then the researcher lets go (g = 10 m/s²). Answer the following questions.",
          "Auf einer Polarforschungsstation wird ein ruhender Ausrüstungsschlitten der Masse {m} kg auf ebenem Eis mit vernachlässigbarer Reibung von einem Forscher {t} s lang mit einer konstanten waagerechten Kraft von {F} N geschoben; dann lässt er los (g = 10 m/s²). Beantworte die folgenden Fragen.",
        ),
      },
    ],
  });
})();
