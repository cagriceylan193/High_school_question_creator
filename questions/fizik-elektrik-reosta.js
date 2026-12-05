// FİZİK · Elektrik akımı — 3. tur kalıplar (Maarif 2026, 10. sınıf Elektrik: FİZ.10.3.2 yükün hareketi ve akım,
//   FİZ.10.3.3–10.3.4 Ohm yasası ve dirençlerin bağlanması; eski programda 10. sınıf → TYT).
//   Üç farklı devrede reosta sürgüsü kaydırılınca iki ampermetre ve bir voltmetrenin değişimi (artar/azalır/
//   değişmez, devre şekilli), powerbank ile telefon şarjında yük, dolma süresi ve elektron sayısı (yazılı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak (düğüm gerilimi
// yöntemiyle) yeniden hesaplar. Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });

  // ---------- 1) Reosta sürgüsü kaydırılınca ölçerler (artar/azalır/değişmez, şekilli) ----------
  // top = 1: R1 seri, R2 ∥ Rx · 2: Rx seri, R1 ∥ R2 · 3: R2 üretece doğrudan, (R1 + Rx) ayrı kolda.
  // A1 ana kol, A2 R2'nin kolu, V R1'in uçları. Üreteç ve ölçerler ideal.
  const A1 = (R) => `pick(top, E / (R1 + R2 * ${R} / (R2 + ${R})), E / (${R} + R1 * R2 / (R1 + R2)), E / (R1 + ${R}) + E / R2)`;
  const A2 = (R) => `pick(top, (E - R1 * E / (R1 + R2 * ${R} / (R2 + ${R}))) / R2, E * (R1 * R2 / (R1 + R2)) / (${R} + R1 * R2 / (R1 + R2)) / R2, E / R2)`;
  const VV = (R) => `pick(top, R1 * E / (R1 + R2 * ${R} / (R2 + ${R})), E * (R1 * R2 / (R1 + R2)) / (${R} + R1 * R2 / (R1 + R2)), R1 * E / (R1 + ${R}))`;
  QB.add({
    id: "fiz10-elektrik-reosta-uc-devre-olcer-degisim",
    subject: "fizik", topic: "elektrik", grade: 10, level: 2,
    outcome: "FİZ.10.3.4", beceri: ["FBAB8"],
    vars: {
      top: { min: 1, max: 3 },
      up: { values: [0, 1] },
      E: { values: [12, 18, 24, 30, 36] },
      R1: { values: [2, 3, 4, 6, 8] }, R2: { values: [3, 4, 6, 8, 12] },
      Ra: { values: [2, 4, 6, 8] },
      Rb: "if(up, 2 * Ra, Ra / 2)",
    },
    changes: [
      { label: T("A₁'in gösterdiği değer", "Reading of A₁", "Anzeige von A₁"), before: A1("Ra"), after: A1("Rb") },
      { label: T("A₂'nin gösterdiği değer", "Reading of A₂", "Anzeige von A₂"), before: A2("Ra"), after: A2("Rb") },
      { label: T("V'nin gösterdiği değer", "Reading of V", "Anzeige von V"), before: VV("Ra"), after: VV("Rb") },
    ],
    text: T(
      "İç direnci önemsenmeyen bir üreteç, R<sub>1</sub> ve R<sub>2</sub> dirençleri ve bir reosta (ayarlı direnç) ile şekildeki devre kuruluyor. A<sub>1</sub> ve A<sub>2</sub> ideal ampermetreler, V ideal bir voltmetredir. Reostanın sürgüsü kaydırılarak reostanın devreye giren direnci {if:up|artırılıyor|azaltılıyor}. Buna göre A<sub>1</sub>, A<sub>2</sub> ve V'nin gösterdiği değerler nasıl değişir?",
      "A circuit is built with a battery of negligible internal resistance, resistors R<sub>1</sub> and R<sub>2</sub> and a rheostat (variable resistor) as shown. A<sub>1</sub> and A<sub>2</sub> are ideal ammeters and V is an ideal voltmeter. The slider of the rheostat is moved so that its resistance in the circuit {if:up|increases|decreases}. How do the readings of A<sub>1</sub>, A<sub>2</sub> and V change?",
      "Mit einer Spannungsquelle ohne Innenwiderstand, den Widerständen R<sub>1</sub> und R<sub>2</sub> und einem Schiebewiderstand wird die abgebildete Schaltung aufgebaut. A<sub>1</sub> und A<sub>2</sub> sind ideale Strommesser, V ist ein idealer Spannungsmesser. Der Schieber wird so verschoben, dass der wirksame Widerstand des Schiebewiderstands {if:up|größer|kleiner} wird. Wie ändern sich die Anzeigen von A<sub>1</sub>, A<sub>2</sub> und V?",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 215);
      const L = 40, Rt = 300, yt = 52, yb = 192;
      const meter = (x, y, n) => f.olcuAleti(x, y, n, { r: 11, size: 12 });
      const rheo = (x1, x2, y, below0) => { const below = below0 || !!f.dimHalo; return f.resistor(x1, y, x2, y, "") + f.arrow((x1 + x2) / 2 - 22, y + 16, (x1 + x2) / 2 + 22, y - 16, "ln", 7) +
        f.text(below ? (x1 + x2) / 2 : (x1 + x2) / 2 + 30, below ? y + 26 : y + 14, f.t({ tr: "reosta", en: "rheostat", de: "Schiebewid." }), { cls: "mut", size: 11, a: below ? "middle" : "start" }); };
      const volt = (x1, x2, y) => f.polyline([[x1, y], [x1, 14], [(x1 + x2) / 2 - 11, 14]], "thin") + f.polyline([[(x1 + x2) / 2 + 11, 14], [x2, 14], [x2, y]], "thin") + meter((x1 + x2) / 2, 14, "V");
      s.add(
        f.line(L, yt, L, yb), f.line(Rt, yt, Rt, yb),
        f.line(L, yb, 80, yb), meter(91, yb, "A_1"), f.line(102, yb, 160, yb), f.battery(160, yb, 240, yb, ""), f.line(240, yb, Rt, yb),
      );
      if (v.top === 1) {
        s.add(
          f.resistor(L, yt, 150, yt, "R_1"), volt(62, 128, yt),
          f.resistor(150, yt, 250, yt, "R_2"), f.line(250, yt, 263, yt), meter(274, yt, "A_2"), f.line(285, yt, Rt, yt),
          f.line(150, yt, 150, 112), rheo(150, Rt, 112),
        );
      } else if (v.top === 2) {
        s.add(
          rheo(L, 150, yt, true),
          f.resistor(150, yt, Rt, yt, "R_1"), volt(176, 274, yt),
          f.line(150, yt, 150, 120), f.resistor(150, 120, 250, 120, "R_2"), f.line(250, 120, 263, 120), meter(274, 120, "A_2"), f.line(285, 120, Rt, 120),
        );
      } else {
        s.add(
          f.resistor(L, yt, 150, yt, "R_1"), volt(62, 128, yt), f.line(150, yt, 170, yt), rheo(170, Rt, yt),
          f.resistor(L, 125, 200, 125, "R_2"), f.line(200, 125, 237, 125), meter(248, 125, "A_2"), f.line(259, 125, Rt, 125),
        );
      }
      return s;
    },
  });

  // ---------- 2) Yazılı: powerbank ile telefon şarjı — yük, dolma süresi, elektron sayısı (FİZ.10.3.2) ----------
  QB.add({
    id: "yazili-elektrik-powerbank-yuk-elektron",
    subject: "fizik", topic: "elektrik", grade: 10, level: 2,
    outcome: "FİZ.10.3.2", beceri: ["KB2.4"],
    skills: ["hesap", "gerekce"],
    vars: {
      I: { values: [0.8, 1.2, 1.6, 2, 2.4, 3.2] },
      tm: { values: [10, 15, 20, 30, 40, 45] },
      Q: { values: [3200, 4000, 4800] },
      w: { values: [1, 2] },
      q: "I * tm * 60",
      tf: "3.6 * Q / I / 60",
      tf2: "3.6 * Q / (I * if(w == 1, 1.5, 0.5)) / 60",
      N: "I / 0.16",
    },
    text: T(
      "Bir taşınabilir şarj cihazı (powerbank), şarjı tamamen bitmiş bir telefonu {I} A sabit akımla şarj ediyor. Telefon bataryasının kapasitesi {Q} mAh olarak yazılıdır (1 mAh: 1 mA akımın 1 saatte taşıdığı yük). Isı kayıpları önemsenmiyor; elektronun yükünü 1,6 × 10⁻¹⁹ C alınız. Buna göre aşağıdaki soruları cevaplayınız.",
      "A power bank charges a completely empty phone with a constant current of {I} A. The capacity of the phone battery is labelled {Q} mAh (1 mAh: the charge carried by a current of 1 mA in 1 hour). Heat losses are ignored; the charge of an electron is 1.6 × 10⁻¹⁹ C. Answer the following questions.",
      "Eine Powerbank lädt ein vollständig leeres Handy mit dem konstanten Strom {I} A. Die Kapazität des Handyakkus ist mit {Q} mAh angegeben (1 mAh: die Ladung, die ein Strom von 1 mA in 1 Stunde transportiert). Wärmeverluste werden vernachlässigt; die Ladung eines Elektrons beträgt 1,6 · 10⁻¹⁹ C. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, answer: "q", unit: "C",
        text: T("İlk {tm} dakikada telefona aktarılan elektrik yükü kaç kulondur?", "How much electric charge, in coulombs, is delivered to the phone in the first {tm} minutes?", "Wie viel elektrische Ladung in Coulomb wird in den ersten {tm} Minuten zum Handy transportiert?"),
        partial: [{ points: 1, text: T("q = I · t bağıntısını kurar ve süreyi saniyeye çevirir.", "Sets up q = I · t and converts the time to seconds.", "Stellt q = I · t auf und rechnet die Zeit in Sekunden um.") }],
        solution: T("t = {tm} dk = {=tm*60} s. q = I · t = {I} · {=tm*60} = {q} C.", "t = {tm} min = {=tm*60} s. q = I · t = {I} · {=tm*60} = {q} C.", "t = {tm} min = {=tm*60} s. q = I · t = {I} · {=tm*60} = {q} C."),
      },
      {
        kind: "number", points: 2, answer: "tf", decimals: 1, unit: T("dk", "min", "min"),
        text: T("Boş bataryanın aynı akımla tamamen dolması kaç dakika sürer?", "How many minutes does it take to charge the empty battery fully with the same current?", "Wie viele Minuten dauert es, den leeren Akku mit demselben Strom vollständig zu laden?"),
        partial: [{ points: 1, text: T("Kapasiteyi kulona çevirir (1 mAh = 3,6 C).", "Converts the capacity to coulombs (1 mAh = 3.6 C).", "Rechnet die Kapazität in Coulomb um (1 mAh = 3,6 C).") }],
        solution: T("{Q} mAh = {Q} · 10⁻³ A · 3600 s = {=3.6*Q} C. t = q / I = {=3.6*Q} / {I} = {=3.6*Q/I} s = {tf:1} dk.",
          "{Q} mAh = {Q} · 10⁻³ A · 3600 s = {=3.6*Q} C. t = q / I = {=3.6*Q} / {I} = {=3.6*Q/I} s = {tf:1} min.",
          "{Q} mAh = {Q} · 10⁻³ A · 3600 s = {=3.6*Q} C. t = q / I = {=3.6*Q} / {I} = {=3.6*Q/I} s = {tf:1} min."),
      },
      {
        kind: "number", points: 2, answer: "N", decimals: 1, unit: "",
        text: T("Şarj kablosunun herhangi bir kesitinden 1 saniyede geçen elektron sayısı k × 10¹⁸ biçiminde yazılırsa k kaçtır?", "If the number of electrons passing any cross-section of the charging cable in 1 second is written as k × 10¹⁸, what is k?", "Wird die Anzahl der Elektronen, die in 1 Sekunde durch einen Querschnitt des Ladekabels fließen, als k · 10¹⁸ geschrieben: Wie groß ist k?"),
        partial: [{ points: 1, text: T("1 saniyede geçen yükü (I · 1 s) elektronun yüküne böler.", "Divides the charge passing in 1 s (I · 1 s) by the electron charge.", "Teilt die in 1 s fließende Ladung (I · 1 s) durch die Elektronenladung.") }],
        solution: T("1 s'de geçen yük {I} C. n = {I} / (1,6 × 10⁻¹⁹) = {N:1} × 10¹⁸ → k = {N:1}.", "Charge passing in 1 s: {I} C. n = {I} / (1.6 × 10⁻¹⁹) = {N:1} × 10¹⁸ → k = {N:1}.", "In 1 s fließen {I} C. n = {I} / (1,6 · 10⁻¹⁹) = {N:1} · 10¹⁸ → k = {N:1}."),
      },
      {
        kind: "select", points: 1,
        text: T("Şarj akımı {if:w == 1|1,5 katına çıkarılırsa|yarıya indirilirse} boş bataryanın dolma süresi nasıl değişir?", "If the charging current is {if:w == 1|increased to 1.5 times its value|halved}, how does the time to fill the empty battery change?", "Wie ändert sich die Ladezeit des leeren Akkus, wenn der Ladestrom {if:w == 1|auf das 1,5-Fache erhöht|halbiert} wird?"),
        change: { before: "tf", after: "tf2" },
        solution: T("Taşınacak yük aynıdır; t = q / I olduğundan akım {if:w == 1|artınca süre azalır ({tf2:1} dk)|azalınca süre artar ({tf2:1} dk)}.", "The charge to be moved is the same; since t = q / I, {if:w == 1|a larger current means a shorter time ({tf2:1} min)|a smaller current means a longer time ({tf2:1} min)}.", "Die zu transportierende Ladung ist gleich; wegen t = q / I {if:w == 1|wird die Zeit bei größerem Strom kürzer ({tf2:1} min)|wird die Zeit bei kleinerem Strom länger ({tf2:1} min)}."),
      },
      {
        kind: "text", points: 2,
        text: T("Elektrik akımını tanımlayınız. Kablodaki elektronların hareket yönü ile akımın yönü arasındaki ilişkiyi açıklayınız.", "Define electric current. Explain how the direction of motion of the electrons in the cable is related to the direction of the current.", "Definiere die elektrische Stromstärke. Erkläre, wie die Bewegungsrichtung der Elektronen im Kabel mit der Stromrichtung zusammenhängt."),
        model: T("Elektrik akımı, bir iletkenin kesitinden birim zamanda geçen yük miktarıdır: I = q / t (birimi amper, 1 A = 1 C/s). Akımın yönü pozitif yüklerin hareket yönü kabul edilir. Metal kablolarda yükü taşıyan elektronlar negatif yüklü olduğundan akım yönüne zıt yönde hareket eder.",
          "Electric current is the amount of charge passing a cross-section of a conductor per unit time: I = q / t (unit ampere, 1 A = 1 C/s). The direction of the current is defined as the direction in which positive charges move. In metal cables the charge carriers are electrons, which are negative, so they move opposite to the current direction.",
          "Die Stromstärke ist die Ladung, die pro Zeiteinheit durch einen Leiterquerschnitt fließt: I = q / t (Einheit Ampere, 1 A = 1 C/s). Als Stromrichtung gilt die Bewegungsrichtung positiver Ladungen. In Metallkabeln sind die Ladungsträger negativ geladene Elektronen; sie bewegen sich entgegen der Stromrichtung."),
        rubric: [
          { points: 1, text: T("Akımı birim zamanda geçen yük olarak tanımlar (I = q / t).", "Defines current as charge per unit time (I = q / t).", "Definiert den Strom als Ladung pro Zeit (I = q / t).") },
          { points: 1, text: T("Elektronların akım yönüne zıt hareket ettiğini gerekçesiyle belirtir.", "States, with a reason, that electrons move opposite to the current.", "Gibt mit Begründung an, dass sich Elektronen entgegen der Stromrichtung bewegen.") },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz10-elektrik-reosta-uc-devre-olcer-degisim": {
      tr: [
        "Üreteç ideal olduğundan uçları arasındaki gerilim (E) sabittir. Reostanın direnci {if:up|artınca|azalınca} bulunduğu kolun ve devrenin eşdeğer direnci {if:up|artar|azalır}.",
        "{if:top == 1|R<sub>2</sub> ile reosta paraleldir, R<sub>1</sub> onlara seridir. Paralel kısmın direnci {if:up|arttığı|azaldığı} için ana akım (A<sub>1</sub>) {if:up|azalır|artar}; V = I · R<sub>1</sub> de {if:up|azalır|artar}. Paralel kısmın gerilimi E − I · R<sub>1</sub> {if:up|artar|azalır}, bu yüzden R<sub>2</sub>'nin akımı (A<sub>2</sub>) {if:up|artar|azalır}.|}{if:top == 2|Reosta ana koldadır; R<sub>1</sub> ile R<sub>2</sub> paraleldir. Toplam direnç {if:up|arttığı|azaldığı} için ana akım (A<sub>1</sub>) {if:up|azalır|artar}; paralel kısmın gerilimi (V) ve R<sub>2</sub>'nin akımı (A<sub>2</sub>) da {if:up|azalır|artar}.|}{if:top == 3|R<sub>2</sub> doğrudan üretecin uçlarına bağlıdır: gerilimi E, akımı (A<sub>2</sub>) değişmez. Reostalı koldaki akım {if:up|azalır|artar}; V = I<sub>kol</sub> · R<sub>1</sub> {if:up|azalır|artar}; ana akım (A<sub>1</sub>) iki kolun toplamı olduğundan {if:up|azalır|artar}.|}",
        "(Sık hata: reostanın direnci artınca devredeki her ölçerin değerinin azalacağını ya da üretecin gerilimi sabitken paralel kolların hep aynı kalacağını sanmak.)",
      ],
      en: [
        "The battery is ideal, so the voltage across it (E) is constant. When the rheostat resistance {if:up|increases|decreases}, the equivalent resistance of its branch and of the circuit {if:up|increases|decreases}.",
        "{if:top == 1|R<sub>2</sub> and the rheostat are in parallel, R<sub>1</sub> is in series with them. The parallel part's resistance {if:up|increases|decreases}, so the main current (A<sub>1</sub>) {if:up|decreases|increases}; V = I · R<sub>1</sub> also {if:up|decreases|increases}. The voltage across the parallel part, E − I · R<sub>1</sub>, {if:up|increases|decreases}, so the current in R<sub>2</sub> (A<sub>2</sub>) {if:up|increases|decreases}.|}{if:top == 2|The rheostat is in the main line; R<sub>1</sub> and R<sub>2</sub> are in parallel. The total resistance {if:up|increases|decreases}, so the main current (A<sub>1</sub>) {if:up|decreases|increases}; the voltage across the parallel part (V) and the current in R<sub>2</sub> (A<sub>2</sub>) also {if:up|decrease|increase}.|}{if:top == 3|R<sub>2</sub> is connected directly across the battery: its voltage is E and its current (A<sub>2</sub>) does not change. The current in the rheostat branch {if:up|decreases|increases}; V = I<sub>branch</sub> · R<sub>1</sub> {if:up|decreases|increases}; the main current (A<sub>1</sub>), the sum of both branches, {if:up|decreases|increases}.|}",
        "(Common mistake: thinking that every meter reading decreases when the rheostat resistance increases, or that parallel branches never change.)",
      ],
      de: [
        "Die Quelle ist ideal, die Spannung an ihr (E) ist konstant. Wird der Widerstand des Schiebewiderstands {if:up|größer|kleiner}, wird der Ersatzwiderstand seines Zweiges und der Schaltung {if:up|größer|kleiner}.",
        "{if:top == 1|R<sub>2</sub> und der Schiebewiderstand sind parallel, R<sub>1</sub> liegt in Reihe dazu. Der Widerstand des Parallelteils wird {if:up|größer|kleiner}, daher wird der Gesamtstrom (A<sub>1</sub>) {if:up|kleiner|größer}; auch V = I · R<sub>1</sub> wird {if:up|kleiner|größer}. Die Spannung am Parallelteil, E − I · R<sub>1</sub>, wird {if:up|größer|kleiner}, also auch der Strom durch R<sub>2</sub> (A<sub>2</sub>).|}{if:top == 2|Der Schiebewiderstand liegt in der Hauptleitung; R<sub>1</sub> und R<sub>2</sub> sind parallel. Der Gesamtwiderstand wird {if:up|größer|kleiner}, daher wird der Gesamtstrom (A<sub>1</sub>) {if:up|kleiner|größer}; die Spannung am Parallelteil (V) und der Strom durch R<sub>2</sub> (A<sub>2</sub>) werden ebenfalls {if:up|kleiner|größer}.|}{if:top == 3|R<sub>2</sub> liegt direkt an der Quelle: seine Spannung ist E, sein Strom (A<sub>2</sub>) ändert sich nicht. Der Strom im Zweig mit dem Schiebewiderstand wird {if:up|kleiner|größer}; V = I<sub>Zweig</sub> · R<sub>1</sub> wird {if:up|kleiner|größer}; der Gesamtstrom (A<sub>1</sub>) als Summe beider Zweige wird {if:up|kleiner|größer}.|}",
        "(Häufiger Fehler: zu glauben, bei größerem Schiebewiderstand würden alle Anzeigen kleiner oder parallele Zweige blieben immer gleich.)",
      ],
    },
  });
})();
