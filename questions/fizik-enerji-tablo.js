// FİZİK · İş, enerji ve enerji kaynakları — 3. tur kalıplar (Maarif 2026, 10. sınıf Enerji:
//   FİZ.10.2.1 kuvvet–yer değiştirme grafiği ile iş, FİZ.10.2.2 işin işareti, FİZ.10.2.4 mekanik enerjinin
//   çözümlenmesi, FİZ.10.2.5 yenilenebilen/yenilenemeyen kaynaklar; eski programda 9. sınıf → TYT).
//   Kargo dronunun bıraktığı pakette enerji tablosu (yazılı, şekilli), beş farklı süreçte potansiyel–kinetik–
//   mekanik enerji değişimi (artar/azalır/değişmez), buz üstünde kızağın F–x grafiği ve negatif iş (yazılı,
//   grafikli), rampada iple çekilen kutuda kuvvetlerin işinin işareti (yargı), enerji kaynaklarının
//   özellikleri (yargı).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında). g = 10 m/s².
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  // k = 1, 2, … için düz (iç içe olmayan) seçim: {if:k == 1|a|}{if:k == 2|b|}…
  const flat = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const flatT = (k, tr, en, de) => T(flat(k, tr), flat(k, en), flat(k, de));

  // ---------- 1) Yazılı: kargo dronunun bıraktığı paket — enerji tablosu (FİZ.10.2.4) ----------
  QB.add({
    id: "yazili-enerji-dron-paket-tablo",
    subject: "fizik", topic: "enerji", grade: 9, level: 2,
    outcome: "FİZ.10.2.4", beceri: ["KB2.4"],
    skills: ["veri", "hesap", "gerekce"],
    vars: {
      m: { values: [0.5, 1, 1.5, 2, 2.5, 3, 4] },
      H: { values: [30, 40, 45, 50, 60, 75, 80] },
      hL: { min: 15, max: "H - 10", step: 5 },
      hM: { min: 5, max: "hL - 5", step: 5 },
      q: { min: 1, max: 3 },
      EM: "m * 10 * H",
      EPL: "m * 10 * hL", EKL: "EM - EPL",
      EPM: "m * 10 * hM", EKM: "EM - EPM",
      vM: "sqrt(20 * (H - hM))",
    },
    where: ["EPL != EKL"],
    text: T(
      "Bir kargo dronu, yerden {H} m yükseklikte havada durgun hâlde beklerken taşıdığı {m} kg kütleli paketi K noktasında serbest bırakıyor. Paket düşey doğrultuda düşerken yerden {hL} m yükseklikteki L ve {hM} m yükseklikteki M noktalarından geçiyor. Tabloda bazı değerler verilmiş, bazıları boş bırakılmıştır (?). Hava direnci önemsenmiyor; potansiyel enerji yere göre alınıyor (g = 10 m/s²). Buna göre aşağıdaki soruları cevaplayınız.",
      "A delivery drone hovers at rest {H} m above the ground and releases its {m} kg package at point K. Falling vertically, the package passes point L at {hL} m and point M at {hM} m above the ground. Some values are given in the table and some are left blank (?). Air resistance is ignored; potential energy is measured from the ground (g = 10 m/s²). Answer the following questions.",
      "Eine Lieferdrohne schwebt in {H} m Höhe still in der Luft und lässt im Punkt K ihr Paket der Masse {m} kg los. Das Paket fällt senkrecht und passiert den Punkt L in {hL} m und den Punkt M in {hM} m Höhe über dem Boden. In der Tabelle sind einige Werte angegeben, andere sind leer (?). Der Luftwiderstand wird vernachlässigt; die potentielle Energie wird vom Boden aus gemessen (g = 10 m/s²). Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(370, 200);
      const g0 = 178, top = 34, Y = (h) => g0 - ((g0 - top) * h) / v.H, x = 58;
      s.add(
        f.ground(8, 120, g0),
        f.rect(x - 22, top - 20, 44, 9, "obj", 3), f.line(x - 30, top - 25, x - 14, top - 25), f.line(x + 14, top - 25, x + 30, top - 25),
        f.line(x - 22, top - 20, x - 22, top - 25, "thin"), f.line(x + 22, top - 20, x + 22, top - 25, "thin"),
        f.dashed(x, top, x, g0),
      );
      { const pt = [["K", v.H], ["L", v.hL], ["M", v.hM]], ly = pt.map(([, h]) => Y(h));   // L ve M etiketleri birbirine yakınsa ayrılır
        const gap = Math.abs(ly[1] - ly[2]); if (f.dimHalo && gap < 14) { const lo = ly[1] < ly[2] ? 1 : 2, hi = 3 - lo; ly[lo] -= (14 - gap) / 2; ly[hi] += (14 - gap) / 2; }
        pt.forEach(([n, h], i) => s.add(f.dot(x, Y(h), 3.5), f.text(x - 10, ly[i], n, { a: "end" }), f.text(x + 10, ly[i], f.n(h) + " m", { cls: "mut", a: "start" }))); }
      s.add(f.table(140, 30, [56, 50, 62, 62], 30, [
        [f.t({ tr: "Nokta", en: "Point", de: "Punkt" }), "h (m)", "E_P (J)", "E_K (J)"],
        ["K", f.n(v.H), "?", "0"],
        ["L", f.n(v.hL), "?", "?"],
        ["M", f.n(v.hM), f.n(v.EPM), f.n(v.EKM)],
      ]));
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, answer: "EM", unit: "J",
        text: T("Paketin K noktasındaki mekanik enerjisi kaç J'dür?", "What is the mechanical energy of the package at point K, in J?", "Wie groß ist die mechanische Energie des Pakets im Punkt K in J?"),
        solution: T("K noktasında paket durgundur: E<sub>K</sub> = 0. E<sub>mek</sub> = E<sub>P</sub> = m · g · h = {m} · 10 · {H} = {EM} J.",
          "At K the package is at rest: E<sub>K</sub> = 0. E<sub>mech</sub> = E<sub>P</sub> = m · g · h = {m} · 10 · {H} = {EM} J.",
          "In K ruht das Paket: E<sub>K</sub> = 0. E<sub>mech</sub> = E<sub>P</sub> = m · g · h = {m} · 10 · {H} = {EM} J."),
      },
      {
        kind: "number", points: 2, answer: "EPL", unit: "J",
        text: T("Paketin L noktasındaki potansiyel enerjisi kaç J'dür?", "What is the potential energy of the package at point L, in J?", "Wie groß ist die potentielle Energie des Pakets im Punkt L in J?"),
        solution: T("E<sub>P,L</sub> = m · g · h<sub>L</sub> = {m} · 10 · {hL} = {EPL} J.", "E<sub>P,L</sub> = m · g · h<sub>L</sub> = {m} · 10 · {hL} = {EPL} J.", "E<sub>P,L</sub> = m · g · h<sub>L</sub> = {m} · 10 · {hL} = {EPL} J."),
      },
      {
        kind: "number", points: 2, answer: "EKL", unit: "J",
        text: T("Paketin L noktasındaki kinetik enerjisi kaç J'dür?", "What is the kinetic energy of the package at point L, in J?", "Wie groß ist die kinetische Energie des Pakets im Punkt L in J?"),
        partial: [{ points: 1, text: T("Mekanik enerjinin korunduğunu (E<sub>P</sub> + E<sub>K</sub> sabit) kullanır.", "Uses conservation of mechanical energy (E<sub>P</sub> + E<sub>K</sub> constant).", "Nutzt die Erhaltung der mechanischen Energie (E<sub>P</sub> + E<sub>K</sub> konstant).") }],
        solution: T("Hava direnci yok, mekanik enerji korunur: E<sub>K,L</sub> = E<sub>mek</sub> − E<sub>P,L</sub> = {EM} − {EPL} = {EKL} J.",
          "No air resistance, so mechanical energy is conserved: E<sub>K,L</sub> = E<sub>mech</sub> − E<sub>P,L</sub> = {EM} − {EPL} = {EKL} J.",
          "Kein Luftwiderstand, die mechanische Energie bleibt erhalten: E<sub>K,L</sub> = E<sub>mech</sub> − E<sub>P,L</sub> = {EM} − {EPL} = {EKL} J."),
      },
      {
        kind: "number", points: 2, answer: "vM", decimals: 1, unit: "m/s",
        text: T("Paketin M noktasındaki sürati kaç m/s'dir?", "What is the speed of the package at point M, in m/s?", "Wie schnell ist das Paket im Punkt M in m/s?"),
        partial: [{ points: 1, text: T("M noktasındaki kinetik enerjiyi doğru bulur.", "Finds the kinetic energy at M correctly.", "Bestimmt die kinetische Energie in M richtig.") }],
        solution: T("E<sub>K,M</sub> = {EM} − {EPM} = {EKM} J. ½ · m · v² = {EKM} → v² = 2 · {EKM} / {m} = {=vM*vM} → v ≈ {vM:1} m/s.",
          "E<sub>K,M</sub> = {EM} − {EPM} = {EKM} J. ½ · m · v² = {EKM} → v² = 2 · {EKM} / {m} = {=vM*vM} → v ≈ {vM:1} m/s.",
          "E<sub>K,M</sub> = {EM} − {EPM} = {EKM} J. ½ · m · v² = {EKM} → v² = 2 · {EKM} / {m} = {=vM*vM} → v ≈ {vM:1} m/s."),
      },
      {
        kind: "select", points: 1,
        text: T("Paket L noktasından M noktasına düşerken {if:q == 1|potansiyel enerjisi|{if:q == 2|kinetik enerjisi|mekanik enerjisi}} nasıl değişir?",
          "How does the {if:q == 1|potential energy|{if:q == 2|kinetic energy|mechanical energy}} of the package change as it falls from L to M?",
          "Wie ändert sich die {if:q == 1|potentielle Energie|{if:q == 2|kinetische Energie|mechanische Energie}} des Pakets, während es von L nach M fällt?"),
        change: { before: "pick(q, EPL, EKL, EM)", after: "pick(q, EPM, EKM, EM)" },
        solution: T("{if:q == 1|E<sub>P</sub>: {EPL} J → {EPM} J; yükseklik azaldığı için azalır.|{if:q == 2|E<sub>K</sub>: {EKL} J → {EKM} J; potansiyel enerjiden dönüşen enerjiyle artar.|E<sub>mek</sub>: {EM} J → {EM} J; hava direnci olmadığından değişmez.}}",
          "{if:q == 1|E<sub>P</sub>: {EPL} J → {EPM} J; it decreases because the height decreases.|{if:q == 2|E<sub>K</sub>: {EKL} J → {EKM} J; it increases with the energy converted from potential energy.|E<sub>mech</sub>: {EM} J → {EM} J; it stays the same because there is no air resistance.}}",
          "{if:q == 1|E<sub>P</sub>: {EPL} J → {EPM} J; sie nimmt ab, weil die Höhe abnimmt.|{if:q == 2|E<sub>K</sub>: {EKL} J → {EKM} J; sie nimmt durch die aus potentieller Energie umgewandelte Energie zu.|E<sub>mech</sub>: {EM} J → {EM} J; sie bleibt gleich, weil es keinen Luftwiderstand gibt.}}"),
      },
      {
        kind: "text", points: 3,
        text: T("Gerçekte hava direnci önemsenmeyecek kadar küçük olmasaydı paketin M noktasındaki sürati ve mekanik enerjisi bulduğunuz değerlere göre nasıl olurdu? Enerjinin nereye gittiğini belirterek açıklayınız.",
          "If air resistance were not negligible, how would the speed and the mechanical energy of the package at M compare with the values you found? Explain, stating where the energy goes.",
          "Wäre der Luftwiderstand nicht vernachlässigbar, wie wären Geschwindigkeit und mechanische Energie des Pakets in M im Vergleich zu deinen Werten? Erkläre und gib an, wohin die Energie geht."),
        model: T("Hava direnci paketin hareketine zıt yönde bir kuvvettir ve paket üzerinde negatif iş yapar. Bu yüzden mekanik enerjinin bir kısmı paketin ve havanın iç enerjisine (ısıya) ve havanın hareketine aktarılır. M noktasında mekanik enerji {EM} J'den küçük, kinetik enerji {EKM} J'den küçük, sürat de {vM:1} m/s'den küçük olur. Toplam enerji yine korunur; yalnız mekanik enerji korunmaz.",
          "Air resistance is a force opposite to the motion of the package and does negative work on it. So part of the mechanical energy is transferred to the internal energy (heat) of the package and the air and to the motion of the air. At M the mechanical energy is less than {EM} J, the kinetic energy is less than {EKM} J and the speed is less than {vM:1} m/s. Total energy is still conserved; only the mechanical energy is not.",
          "Der Luftwiderstand ist eine der Bewegung entgegengesetzte Kraft und verrichtet am Paket negative Arbeit. Ein Teil der mechanischen Energie geht daher in innere Energie (Wärme) von Paket und Luft und in die Bewegung der Luft über. In M ist die mechanische Energie kleiner als {EM} J, die kinetische Energie kleiner als {EKM} J und die Geschwindigkeit kleiner als {vM:1} m/s. Die Gesamtenergie bleibt erhalten, nur die mechanische Energie nicht."),
        rubric: [
          { points: 1, text: T("Sürat ve mekanik enerjinin daha küçük olacağını belirtir.", "States that the speed and the mechanical energy would be smaller.", "Gibt an, dass Geschwindigkeit und mechanische Energie kleiner wären.") },
          { points: 1, text: T("Hava direncinin negatif iş yaptığını belirtir.", "States that air resistance does negative work.", "Gibt an, dass der Luftwiderstand negative Arbeit verrichtet.") },
          { points: 1, text: T("Kaybolan mekanik enerjinin iç enerjiye (ısıya) dönüştüğünü, toplam enerjinin korunduğunu yazar.", "Writes that the lost mechanical energy becomes internal energy (heat) and that total energy is conserved.", "Schreibt, dass die verlorene mechanische Energie zu innerer Energie (Wärme) wird und die Gesamtenergie erhalten bleibt.") },
        ],
      },
    ],
  });

  // ---------- 2) Beş süreçte potansiyel, kinetik ve mekanik enerjinin değişimi (artar/azalır/değişmez) ----------
  // c = 1 sürtünmesiz rayda vagon, 2 vinç sabit süratle yukarı/aşağı, 3 fren yapan bisikletli,
  // 4 motoruyla hızlanan araç, 5 sabit süratle inen paraşütçü. Enerjiler 1 kg başına (kütle yönü değiştirmez).
  QB.add({
    id: "fiz10-enerji-mekanik-surec-degisim",
    subject: "fizik", topic: "enerji", grade: 9, level: 2,
    outcome: "FİZ.10.2.4", beceri: ["KB2.4"],
    vars: {
      c: { min: 1, max: 5 },
      up: { values: [0, 1] },
      hK: { min: 2, max: 20, step: 2 }, hL: { min: 2, max: 20, step: 2 },
      vK: { values: [4, 6, 8, 10, 12] },
      hA: { values: [10, 15, 20, 25, 30, 40] }, dh: { values: [5, 8, 10, 12] },
      u: { values: [2, 3, 4, 5, 6] },
      va: { values: [6, 8, 10, 12, 15] }, vb: { values: [2, 3, 4, 5] },
      h1: "pick(c, hK, hA, 0, 0, hA)",
      h2: "pick(c, hL, if(up, hA + dh, hA - dh), 0, 0, hA - dh)",
      w1: "pick(c, vK * vK, u * u, va * va, vb * vb, u * u)",
      w2: "pick(c, vK * vK + 20 * (hK - hL), u * u, vb * vb, va * va, u * u)",
      EP1: "10 * h1", EP2: "10 * h2", EK1: "w1 / 2", EK2: "w2 / 2",
    },
    where: ["hK != hL", "vK * vK + 20 * (hK - hL) >= 16", "hA - dh > 0", "va > vb"],
    changes: [
      { label: T("Potansiyel enerji", "Potential energy", "Potentielle Energie"), before: "EP1", after: "EP2" },
      { label: T("Kinetik enerji", "Kinetic energy", "Kinetische Energie"), before: "EK1", after: "EK2" },
      { label: T("Mekanik enerji", "Mechanical energy", "Mechanische Energie"), before: "EP1 + EK1", after: "EP2 + EK2" },
    ],
    text: T(
      flat("c", [
        "Sürtünmesi önemsenmeyen bir lunapark rayında hareket eden bir vagon, yerden {hK} m yükseklikteki K noktasından {vK} m/s süratle geçiyor ve rayı izleyerek yerden {hL} m yükseklikteki L noktasına ulaşıyor.",
        "Bir inşaat vinci, beton dolu bir kovayı {u} m/s sabit süratle düşey doğrultuda {if:up|yukarı çekerek yerden {hA} m yükseklikten {=hA+dh} m yüksekliğe çıkarıyor|aşağı indirerek yerden {hA} m yükseklikten {=hA-dh} m yüksekliğe indiriyor}.",
        "Yatay ve düz bir yolda {va} m/s süratle giden bir bisikletli, fren yaparak süratini {vb} m/s değerine düşürüyor.",
        "Yatay ve düz bir yolda {vb} m/s süratle giden elektrikli bir araç, motorunun sağladığı itme ile süratini {va} m/s değerine çıkarıyor.",
        "Paraşütü açık bir paraşütçü, paraşüte etki eden hava direnci sayesinde {u} m/s sabit süratle düşey olarak inerek yerden {hA} m yükseklikten {=hA-dh} m yüksekliğe iniyor.",
      ]) + " Bu süreçte hareket eden cismin yere göre potansiyel enerjisi, kinetik enerjisi ve mekanik enerjisi nasıl değişir?{if:c == 5|| (Hava direnci önemsizdir.)}",
      flat("c", [
        "A car on an amusement-park track with negligible friction passes point K, {hK} m above the ground, at {vK} m/s and follows the track to point L, {hL} m above the ground.",
        "A construction crane moves a bucket of concrete vertically at a constant speed of {u} m/s, {if:up|lifting it from {hA} m to {=hA+dh} m above the ground|lowering it from {hA} m to {=hA-dh} m above the ground}.",
        "A cyclist riding at {va} m/s on a straight, level road brakes and slows down to {vb} m/s.",
        "An electric car driving at {vb} m/s on a straight, level road speeds up to {va} m/s with the push provided by its motor.",
        "Because of the air resistance on the open parachute, a parachutist descends vertically at a constant speed of {u} m/s from {hA} m to {=hA-dh} m above the ground.",
      ]) + " During this process, how do the potential energy (relative to the ground), the kinetic energy and the mechanical energy of the moving body change?{if:c == 5|| (Air resistance is negligible.)}",
      flat("c", [
        "Ein Wagen auf einer Achterbahnschiene mit vernachlässigbarer Reibung fährt mit {vK} m/s am Punkt K in {hK} m Höhe vorbei und erreicht entlang der Schiene den Punkt L in {hL} m Höhe.",
        "Ein Baukran bewegt einen Eimer mit Beton mit der konstanten Geschwindigkeit {u} m/s senkrecht {if:up|nach oben, von {hA} m auf {=hA+dh} m Höhe|nach unten, von {hA} m auf {=hA-dh} m Höhe}.",
        "Eine Radfahrerin, die mit {va} m/s auf einer geraden, waagerechten Straße fährt, bremst auf {vb} m/s ab.",
        "Ein Elektroauto, das mit {vb} m/s auf einer geraden, waagerechten Straße fährt, beschleunigt durch den Antrieb seines Motors auf {va} m/s.",
        "Ein Fallschirmspringer sinkt wegen des Luftwiderstands am geöffneten Schirm mit der konstanten Geschwindigkeit {u} m/s senkrecht von {hA} m auf {=hA-dh} m Höhe.",
      ]) + " Wie ändern sich bei diesem Vorgang die potentielle Energie (bezogen auf den Boden), die kinetische Energie und die mechanische Energie des bewegten Körpers?{if:c == 5|| (Der Luftwiderstand ist vernachlässigbar.)}",
    ),
  });

  // ---------- 3) Yazılı: buz üstünde kızak — F–x grafiğinde pozitif ve negatif iş (FİZ.10.2.1) ----------
  QB.add({
    id: "yazili-enerji-fx-grafik-kizak",
    subject: "fizik", topic: "enerji", grade: 9, level: 3,
    outcome: "FİZ.10.2.1", beceri: ["FBAB10"],
    skills: ["veri", "hesap", "gerekce"],
    vars: {
      m: { values: [2, 4, 5, 8, 10, 20] },
      F0: { values: [10, 20, 30, 40, 50, 60] },
      x1: { values: [2, 3, 4, 5, 6] },
      e2: { values: [2, 4, 6] }, e3: { values: [2, 3, 4, 5] },
      x2: "x1 + e2", x3: "x2 + e3",
      F1: { values: [10, 20, 30, 40] },
      s: { values: [1, -1] },
      Wa: "F0 * x1 / 2",
      W1: "F0 * x1 / 2 + F0 * e2",
      W2: "s * F1 * e3",
      K3: "W1 + W2",
      v3: "sqrt(2 * K3 / m)",
      at: "if(s == 1, 3, 2)",
    },
    where: ["K3 > 0", "F1 != F0", "v3 <= 40", "v3 >= 2", "abs(W2) != W1"],
    text: T(
      "Donmuş bir gölün sürtünmesi önemsenmeyen buzu üzerinde durgun hâldeki {m} kg kütleli bir kızağa, x = 0 konumundan başlayarak yatay doğrultuda bir kuvvet uygulanıyor. Kızağa etki eden yatay net kuvvetin konuma bağlı grafiği şekildeki gibidir (pozitif yön, kızağın hareket yönüdür; kızak hep aynı yönde ilerliyor). Buna göre aşağıdaki soruları cevaplayınız.",
      "A sled of mass {m} kg is at rest on the ice of a frozen lake, where friction is negligible. Starting at x = 0, a horizontal force is applied to it. The graph shows the horizontal net force on the sled as a function of position (the positive direction is the direction of motion; the sled always keeps moving in the same direction). Answer the following questions.",
      "Ein Schlitten der Masse {m} kg ruht auf dem Eis eines zugefrorenen Sees, die Reibung ist vernachlässigbar. Ab x = 0 wirkt auf ihn eine waagerechte Kraft. Das Diagramm zeigt die waagerechte resultierende Kraft auf den Schlitten in Abhängigkeit vom Ort (positive Richtung = Bewegungsrichtung; der Schlitten bewegt sich stets in dieselbe Richtung). Beantworte die folgenden Fragen.",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 220);
      const top = Math.max(v.F0, v.F1) * 1.3, bot = v.s < 0 ? -v.F1 * 1.45 : 0;
      s.add(f.graph({
        x: 58, y: 28, w: 230, h: v.s < 0 ? 160 : 140, xmax: v.x3 * 1.1, ymin: bot, ymax: top,
        xticks: [v.x1, v.x2, v.x3], yticks: [v.F0, v.s * v.F1], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: "x (m)", yLabel: "F (N)",
        pts: [[0, 0], [v.x1, v.F0], [v.x2, v.F0], [v.x2, v.s * v.F1], [v.x3, v.s * v.F1], [v.x3, 0]],
      }));
      return s;
    },
    parts: [
      {
        kind: "number", points: 2, answer: "Wa", unit: "J",
        text: T("Kızağın x = {x1} m konumundaki kinetik enerjisi kaç J'dür?", "What is the kinetic energy of the sled at x = {x1} m, in J?", "Wie groß ist die kinetische Energie des Schlittens bei x = {x1} m in J?"),
        partial: [{ points: 1, text: T("0–{x1} m aralığındaki işi grafiğin altındaki üçgenin alanı olarak bulur.", "Finds the work between 0 and {x1} m as the area of the triangle under the graph.", "Bestimmt die Arbeit zwischen 0 und {x1} m als Fläche des Dreiecks unter dem Graphen.") }],
        solution: T("0–{x1} m aralığında kuvvet 0'dan {F0} N'a doğrusal artar; iş üçgenin alanıdır: W = ½ · {x1} · {F0} = {Wa} J. Kızak durgun başladığı için E<sub>K</sub> = W = {Wa} J.",
          "Between 0 and {x1} m the force rises linearly from 0 to {F0} N; the work is the area of the triangle: W = ½ · {x1} · {F0} = {Wa} J. The sled starts from rest, so E<sub>K</sub> = W = {Wa} J.",
          "Zwischen 0 und {x1} m steigt die Kraft linear von 0 auf {F0} N; die Arbeit ist die Dreiecksfläche: W = ½ · {x1} · {F0} = {Wa} J. Der Schlitten startet aus der Ruhe, also E<sub>K</sub> = W = {Wa} J."),
      },
      {
        kind: "number", points: 2, answer: "W2", unit: "J",
        text: T("Kuvvetin {x2}–{x3} m aralığında kızak üzerinde yaptığı iş kaç J'dür? (İşaretiyle yazınız.)", "How much work, in J, does the force do on the sled between {x2} and {x3} m? (Give the sign.)", "Wie viel Arbeit in J verrichtet die Kraft am Schlitten zwischen {x2} und {x3} m? (Mit Vorzeichen angeben.)"),
        solution: T("Bu aralıkta kuvvet {if:s == 1|hareket yönündedir, iş pozitiftir|harekete zıt yöndedir, iş negatiftir}: W = ({=s*F1}) · {e3} = {W2} J.",
          "In this interval the force {if:s == 1|is along the motion, so the work is positive|is opposite to the motion, so the work is negative}: W = ({=s*F1}) · {e3} = {W2} J.",
          "In diesem Bereich {if:s == 1|zeigt die Kraft in Bewegungsrichtung, die Arbeit ist positiv|ist die Kraft der Bewegung entgegengerichtet, die Arbeit ist negativ}: W = ({=s*F1}) · {e3} = {W2} J."),
      },
      {
        kind: "number", points: 2, answer: "K3", unit: "J",
        text: T("Kızağın x = {x3} m konumundaki kinetik enerjisi kaç J'dür?", "What is the kinetic energy of the sled at x = {x3} m, in J?", "Wie groß ist die kinetische Energie des Schlittens bei x = {x3} m in J?"),
        partial: [{ points: 1, text: T("İş–enerji teoremini (net iş = kinetik enerji değişimi) yazar.", "Writes the work–energy theorem (net work = change in kinetic energy).", "Schreibt den Arbeit-Energie-Satz (Gesamtarbeit = Änderung der kinetischen Energie).") }],
        solution: T("0–{x2} m aralığındaki iş = üçgen + dikdörtgen = {Wa} + {F0} · {e2} = {W1} J. Net iş = kinetik enerji değişimi; başlangıçta E<sub>K</sub> = 0: E<sub>K</sub> = {W1} + ({W2}) = {K3} J.",
          "Work between 0 and {x2} m = triangle + rectangle = {Wa} + {F0} · {e2} = {W1} J. Net work = change in kinetic energy; initially E<sub>K</sub> = 0: E<sub>K</sub> = {W1} + ({W2}) = {K3} J.",
          "Arbeit zwischen 0 und {x2} m = Dreieck + Rechteck = {Wa} + {F0} · {e2} = {W1} J. Gesamtarbeit = Änderung der kinetischen Energie; anfangs E<sub>K</sub> = 0: E<sub>K</sub> = {W1} + ({W2}) = {K3} J."),
      },
      {
        kind: "number", points: 2, answer: "v3", decimals: 1, unit: "m/s",
        text: T("Kızağın x = {x3} m konumundaki sürati kaç m/s'dir?", "What is the speed of the sled at x = {x3} m, in m/s?", "Wie schnell ist der Schlitten bei x = {x3} m in m/s?"),
        solution: T("½ · {m} · v² = {K3} → v² = {=2*K3/m:2} → v ≈ {v3:1} m/s.", "½ · {m} · v² = {K3} → v² = {=2*K3/m:2} → v ≈ {v3:1} m/s.", "½ · {m} · v² = {K3} → v² = {=2*K3/m:2} → v ≈ {v3:1} m/s."),
      },
      {
        kind: "select", points: 1,
        text: T("Kızağın sürati 0–{x3} m aralığında hangi konumda en büyüktür?", "At which position between 0 and {x3} m is the speed of the sled greatest?", "An welcher Stelle zwischen 0 und {x3} m ist der Schlitten am schnellsten?"),
        options: [T("x = {x1} m", "x = {x1} m", "x = {x1} m"), T("x = {x2} m", "x = {x2} m", "x = {x2} m"), T("x = {x3} m", "x = {x3} m", "x = {x3} m")],
        answer: "at",
        solution: T("Kuvvet hareket yönünde olduğu sürece sürat artar. {if:s == 1|Kuvvet {x3} m'ye kadar hep pozitiftir; sürat en büyük x = {x3} m konumundadır.|{x2} m'den sonra kuvvet negatiftir, kızak yavaşlar; sürat en büyük x = {x2} m konumundadır.}",
          "As long as the force points along the motion, the speed increases. {if:s == 1|The force is positive all the way to {x3} m; the speed is greatest at x = {x3} m.|After {x2} m the force is negative and the sled slows down; the speed is greatest at x = {x2} m.}",
          "Solange die Kraft in Bewegungsrichtung zeigt, nimmt die Geschwindigkeit zu. {if:s == 1|Die Kraft ist bis {x3} m immer positiv; am schnellsten ist der Schlitten bei x = {x3} m.|Ab {x2} m ist die Kraft negativ, der Schlitten wird langsamer; am schnellsten ist er bei x = {x2} m.}"),
      },
      {
        kind: "text", points: 2,
        text: T("Grafiğin yatay eksenin altında kalan bir bölgesi olsaydı bu bölgenin alanı neyi gösterirdi? Kinetik enerjiye etkisiyle birlikte açıklayınız.",
          "If part of the graph lay below the horizontal axis, what would the area of that part represent? Explain together with its effect on the kinetic energy.",
          "Läge ein Teil des Graphen unterhalb der waagerechten Achse: Was würde die Fläche dieses Teils bedeuten? Erkläre zusammen mit der Wirkung auf die kinetische Energie."),
        model: T("Eksenin altındaki alan, kuvvetin harekete zıt yönde olduğu bölgede yapılan negatif işi gösterir. Negatif iş cisimden enerji alır; kinetik enerji bu alan kadar azalır ve cisim yavaşlar. Toplam iş, eksenin üstündeki alanlardan altındaki alanlar çıkarılarak bulunur.",
          "The area below the axis represents negative work, done where the force is opposite to the motion. Negative work takes energy away from the body; the kinetic energy decreases by that area and the body slows down. The total work is the area above the axis minus the area below it.",
          "Die Fläche unterhalb der Achse ist negative Arbeit, verrichtet dort, wo die Kraft der Bewegung entgegengerichtet ist. Negative Arbeit entzieht dem Körper Energie; die kinetische Energie nimmt um diese Fläche ab und der Körper wird langsamer. Die Gesamtarbeit ist die Fläche über der Achse minus die Fläche darunter."),
        rubric: [
          { points: 1, text: T("Alanın negatif iş olduğunu ve kuvvetin harekete zıt olduğunu belirtir.", "States that the area is negative work and the force is opposite to the motion.", "Gibt an, dass die Fläche negative Arbeit ist und die Kraft der Bewegung entgegenwirkt.") },
          { points: 1, text: T("Kinetik enerjinin azaldığını (cismin yavaşladığını) belirtir.", "States that the kinetic energy decreases (the body slows down).", "Gibt an, dass die kinetische Energie abnimmt (der Körper langsamer wird).") },
        ],
      },
    ],
  });

  // ---------- 4) Rampada iple çekilen kutu: kuvvetlerin yaptığı işin işareti (yargı, FİZ.10.2.2) ----------
  // k: 1 ip, 2 ağırlık, 3 tepki (normal), 4 sürtünme, 5 net kuvvet; c: iddia 1 pozitif, 2 negatif, 3 sıfır.
  const SGN = (k) => `pick(${k}, if(dir == 1, 1, -1), if(dir == 1, -1, 1), 0, -1, 0)`;
  const CLM = (c) => `pick(${c}, 1, -1, 0)`;
  // gerçek işaretin iddia numarası (1 pozitif, 2 negatif, 3 sıfır); t = 0 ise ondan r adım sonraki iddia
  const ACT = (k, t, r) => `if(${t}, IDX, (IDX - 1 + ${r}) % 3 + 1)`.replace(/IDX/g, `if(${SGN(k)} == 1, 1, if(${SGN(k)} == -1, 2, 3))`);
  const FORCE = {
    tr: ["İpin kutuya uyguladığı kuvvetin", "Kutunun ağırlığının", "Rampanın kutuya uyguladığı tepki kuvvetinin", "Rampanın kutuya uyguladığı sürtünme kuvvetinin", "Kutuya etki eden net kuvvetin"],
    en: ["The work done on the box by the force of the rope", "The work done on the box by its weight", "The work done on the box by the normal force from the ramp", "The work done on the box by the friction force from the ramp", "The work done on the box by the net force"],
    de: ["Die Arbeit, die die Seilkraft an der Kiste verrichtet,", "Die Arbeit, die die Gewichtskraft an der Kiste verrichtet,", "Die Arbeit, die die Normalkraft der Rampe an der Kiste verrichtet,", "Die Arbeit, die die Reibungskraft der Rampe an der Kiste verrichtet,", "Die Arbeit, die die resultierende Kraft an der Kiste verrichtet,"],
  };
  const CLAIM = { tr: ["pozitiftir", "negatiftir", "sıfırdır"], en: ["is positive", "is negative", "is zero"], de: ["ist positiv", "ist negativ", "ist null"] };
  const isStmt = (j) => T(
    flat(`k${j}`, FORCE.tr) + " kutu üzerinde yaptığı iş " + flat(`c${j}`, CLAIM.tr) + ".",
    flat(`k${j}`, FORCE.en) + " " + flat(`c${j}`, CLAIM.en) + ".",
    flat(`k${j}`, FORCE.de) + " " + flat(`c${j}`, CLAIM.de) + ".",
  );
  QB.add({
    id: "fiz10-is-isaret-rampa-yargi",
    subject: "fizik", topic: "enerji", grade: 9, level: 2,
    outcome: "FİZ.10.2.2", beceri: ["KB2.10"],
    vars: {
      dir: { values: [1, 2] },
      k1: { min: 1, max: 3 }, k2: { min: "k1 + 1", max: 4 }, k3: { min: "k2 + 1", max: 5 },
      // her yargı yarı yarıya doğru: t = 1 → gerçek işaret iddia edilir; t = 0 → diğer iki işaretten biri (r)
      t1: { values: [0, 1] }, t2: { values: [0, 1] }, t3: { values: [0, 1] },
      r1: { values: [1, 2] }, r2: { values: [1, 2] }, r3: { values: [1, 2] },
      c1: ACT("k1", "t1", "r1"), c2: ACT("k2", "t2", "r2"), c3: ACT("k3", "t3", "r3"),
      L: { values: [2, 3, 4, 5, 6] },
    },
    statements: [
      { text: isStmt(1), truth: `${SGN("k1")} == ${CLM("c1")}` },
      { text: isStmt(2), truth: `${SGN("k2")} == ${CLM("c2")}` },
      { text: isStmt(3), truth: `${SGN("k3")} == ${CLM("c3")}` },
    ],
    // yanılgı: "kuvvet varsa iş pozitiftir" (her kuvvet için yalnız 'pozitif' iddiası doğru sanılır)
    lures: [["c1 == 1", "c2 == 1", "c3 == 1"]],
    text: T(
      "Bir depo görevlisi, sürtünmeli eğik bir rampa üzerindeki kutuyu rampaya paralel tuttuğu bir iple {if:dir == 1|rampa boyunca yukarı doğru sabit süratle {L} m çekiyor|rampa boyunca aşağı doğru sabit süratle {L} m indiriyor; ip kutuyu rampa boyunca yukarı yönde çekerek kutunun hızlanmasını önlüyor}. Kutunun bu {L} m'lik yer değiştirmesi için,",
      "A warehouse worker uses a rope held parallel to a rough inclined ramp to {if:dir == 1|pull a box {L} m up the ramp at constant speed|lower a box {L} m down the ramp at constant speed; the rope pulls the box up along the ramp and keeps it from speeding up}. For this {L} m displacement of the box,",
      "Ein Lagerarbeiter {if:dir == 1|zieht eine Kiste mit einem zur rauen, geneigten Rampe parallelen Seil mit konstanter Geschwindigkeit {L} m die Rampe hinauf|lässt eine Kiste mit einem zur rauen, geneigten Rampe parallelen Seil mit konstanter Geschwindigkeit {L} m die Rampe hinunter; das Seil zieht die Kiste rampenaufwärts und verhindert, dass sie schneller wird}. Für diese Verschiebung der Kiste um {L} m gilt:",
    ),
    figure: (v, f) => {
      const s = f.svg(320, 170);
      const ax = 30, ay = 150, bx = 290, by = 40, ang = Math.atan2(ay - by, bx - ax);
      const cx = ax + 0.5 * (bx - ax), cy = ay - 0.5 * (ay - by), ux = Math.cos(ang), uy = -Math.sin(ang), nx = Math.sin(ang), ny = Math.cos(ang);
      const box = [[cx, cy], [cx + 36 * ux, cy + 36 * uy], [cx + 36 * ux - 24 * nx, cy + 36 * uy - 24 * ny], [cx - 24 * nx, cy - 24 * ny]];
      const rx = cx + 36 * ux - 12 * nx, ry = cy + 36 * uy - 12 * ny;
      const d = v.dir === 1 ? 1 : -1, mx = cx + 18 * ux - 40 * nx, my = cy + 18 * uy - 40 * ny;
      s.add(
        f.poly([[ax, ay], [bx, ay], [bx, by]], "ghost"), f.line(ax, ay, bx, by, "track"), f.line(ax, ay, bx, ay),
        f.poly(box), f.line(rx, ry, rx + 62 * ux, ry + 62 * uy), f.dot(rx + 62 * ux, ry + 62 * uy, 3),
        f.arrow(mx - d * 24 * ux, my - d * 24 * uy, mx + d * 24 * ux, my + d * 24 * uy, "acc"),
        f.text(mx - 34 * nx, my - 34 * ny, f.t({ tr: "hareket", en: "motion", de: "Bewegung" }), { cls: "mut" }),
      );
      return s;
    },
  });

  // ---------- 5) Enerji kaynaklarının özellikleri (yargı, FİZ.10.2.5) ----------
  // Kaynaklar: 1 güneş, 2 rüzgâr, 3 jeotermal, 4 biyokütle, 5 kömür, 6 doğal gaz, 7 petrol, 8 nükleer (uranyum).
  // Özellik p: 1 yenilenebilir, 2 fosil yakıt, 3 üretim hava koşullarına bağlı (kesintili); q = 1 → olumlu iddia.
  const REN = "pick(S, 1, 1, 1, 1, 0, 0, 0, 0)", FOS = "pick(S, 0, 0, 0, 0, 1, 1, 1, 0)", WTH = "pick(S, 1, 1, 0, 0, 0, 0, 0, 0)";
  const prop = (j) => `pick(p${j}, ${REN}, ${FOS}, ${WTH})`.replace(/S/g, `s${j}`);
  const SRC = {
    tr: ["Güneş enerjisi", "Rüzgâr enerjisi", "Jeotermal enerji", "Biyokütle enerjisi", "Kömür", "Doğal gaz", "Petrol", "Nükleer enerjide kullanılan uranyum"],
    en: ["Solar energy", "Wind energy", "Geothermal energy", "Biomass energy", "Coal", "Natural gas", "Oil", "The uranium used for nuclear energy"],
    de: ["Sonnenenergie", "Windenergie", "Geothermische Energie", "Biomasseenergie", "Kohle", "Erdgas", "Erdöl", "Das für Kernenergie genutzte Uran"],
  };
  const PRED = {
    tr: [["yenilenebilir bir enerji kaynağıdır", "yenilenemez bir enerji kaynağıdır"], ["bir fosil yakıttır", "bir fosil yakıt değildir"],
      ["ile elektrik üretimi hava koşullarına bağlı olarak kesintiye uğrayabilir", "ile elektrik üretimi hava koşullarına bağlı değildir"]],
    en: [["is a renewable energy source", "is a non-renewable energy source"], ["is a fossil fuel", "is not a fossil fuel"],
      ["produces electricity only intermittently, depending on the weather", "produces electricity regardless of the weather"]],
    de: [["ist eine erneuerbare Energiequelle", "ist eine nicht erneuerbare Energiequelle"], ["ist ein fossiler Brennstoff", "ist kein fossiler Brennstoff"],
      ["liefert Strom, dessen Erzeugung je nach Wetter unterbrochen werden kann", "liefert Strom, dessen Erzeugung nicht vom Wetter abhängt"]],
  };
  const kStmt = (j) => {
    const one = (l) => flat(`s${j}`, SRC[l]) + " " + flat(`p${j}`, PRED[l].map(([a, b]) => `{if:q${j}|${a}|${b}}`)) + ".";
    return T(one("tr"), one("en"), one("de"));
  };
  QB.add({
    id: "fiz10-enerji-kaynak-ozellik-yargi",
    subject: "fizik", topic: "enerji", grade: 9, level: 1,
    outcome: "FİZ.10.2.5", beceri: ["KB2.7"],
    vars: {
      s1: { min: 1, max: 8 }, s2: { min: 1, max: 8 }, s3: { min: 1, max: 8 },
      p1: { min: 1, max: 3 }, p2: { min: 1, max: 3 }, p3: { min: 1, max: 3 },
      q1: { values: [0, 1] }, q2: { values: [0, 1] }, q3: { values: [0, 1] },
    },
    where: ["s1 != s2", "s2 != s3", "s1 != s3", "p1 != p2 or p2 != p3"],
    statements: [
      { text: kStmt(1), truth: `if(q1, ${prop(1)}, 1 - ${prop(1)})` },
      { text: kStmt(2), truth: `if(q2, ${prop(2)}, 1 - ${prop(2)})` },
      { text: kStmt(3), truth: `if(q3, ${prop(3)}, 1 - ${prop(3)})` },
    ],
    text: T(
      "Bir belediye, ilçeye kurulacak yeni elektrik santrali için farklı enerji kaynaklarını karşılaştıran bir rapor hazırlatıyor. Rapordaki ifadelerden üçü aşağıda verilmiştir.",
      "A town council commissions a report comparing different energy sources for a new power plant in the district. Three statements from the report are given below.",
      "Eine Gemeinde lässt für ein neues Kraftwerk im Bezirk einen Bericht erstellen, der verschiedene Energiequellen vergleicht. Drei Aussagen aus dem Bericht sind unten angegeben.",
    ),
  });

  // ---------- adım adım çözümler ----------
  const RN = ["I", "II", "III"];
  QB.solve({
    "fiz10-enerji-mekanik-surec-degisim": {
      tr: [
        "Potansiyel enerji yüksekliğe (E<sub>P</sub> = m · g · h), kinetik enerji sürate (E<sub>K</sub> = ½ · m · v²) bağlıdır; mekanik enerji ikisinin toplamıdır.",
        flat("c", [
          "Yükseklik {hK} m → {hL} m: E<sub>P</sub> {if:hL > hK|artar|azalır}. Sürtünme yok, mekanik enerji korunur; bu yüzden kinetik enerji ters yönde değişir: v² = {vK}² + 20 · ({hK} − {hL}) = {w2} → E<sub>K</sub> {if:hL > hK|azalır|artar}. Mekanik enerji değişmez.",
          "Yükseklik {hA} m → {h2} m: E<sub>P</sub> {if:up|artar|azalır}. Sürat sabit ({u} m/s): E<sub>K</sub> değişmez. Vincin halatı iş yaptığından mekanik enerji {if:up|artar (halat pozitif iş yapar)|azalır (halat negatif iş yapar)}.",
          "Yükseklik değişmez: E<sub>P</sub> değişmez. Sürat {va} → {vb} m/s: E<sub>K</sub> azalır. Fren ve sürtünme kuvvetleri negatif iş yapar, mekanik enerji azalır (ısıya dönüşür).",
          "Yükseklik değişmez: E<sub>P</sub> değişmez. Sürat {vb} → {va} m/s: E<sub>K</sub> artar. Motor pozitif iş yapar (kimyasal/elektrik enerjisi dönüşür), mekanik enerji artar.",
          "Yükseklik {hA} m → {h2} m: E<sub>P</sub> azalır. Sürat sabit ({u} m/s): E<sub>K</sub> değişmez. Hava direnci negatif iş yapar; mekanik enerji azalır.",
        ]),
        "(Sık hata: her durumda mekanik enerjinin korunduğunu sanmak. Mekanik enerji yalnız sürtünme, hava direnci, motor ya da halat gibi kuvvetler iş yapmıyorsa korunur.)",
      ],
      en: [
        "Potential energy depends on height (E<sub>P</sub> = m · g · h), kinetic energy on speed (E<sub>K</sub> = ½ · m · v²); mechanical energy is their sum.",
        flat("c", [
          "Height {hK} m → {hL} m: E<sub>P</sub> {if:hL > hK|increases|decreases}. No friction, so mechanical energy is conserved; the kinetic energy changes the opposite way: v² = {vK}² + 20 · ({hK} − {hL}) = {w2} → E<sub>K</sub> {if:hL > hK|decreases|increases}. Mechanical energy stays the same.",
          "Height {hA} m → {h2} m: E<sub>P</sub> {if:up|increases|decreases}. Constant speed ({u} m/s): E<sub>K</sub> stays the same. The crane cable does work, so mechanical energy {if:up|increases (the cable does positive work)|decreases (the cable does negative work)}.",
          "The height does not change: E<sub>P</sub> stays the same. Speed {va} → {vb} m/s: E<sub>K</sub> decreases. Braking and friction forces do negative work, so mechanical energy decreases (it becomes heat).",
          "The height does not change: E<sub>P</sub> stays the same. Speed {vb} → {va} m/s: E<sub>K</sub> increases. The motor does positive work (chemical/electrical energy is converted), so mechanical energy increases.",
          "Height {hA} m → {h2} m: E<sub>P</sub> decreases. Constant speed ({u} m/s): E<sub>K</sub> stays the same. Air resistance does negative work; mechanical energy decreases.",
        ]),
        "(Common mistake: assuming mechanical energy is always conserved. It is conserved only if forces such as friction, air resistance, a motor or a cable do no work.)",
      ],
      de: [
        "Die potentielle Energie hängt von der Höhe ab (E<sub>P</sub> = m · g · h), die kinetische von der Geschwindigkeit (E<sub>K</sub> = ½ · m · v²); die mechanische Energie ist ihre Summe.",
        flat("c", [
          "Höhe {hK} m → {hL} m: E<sub>P</sub> {if:hL > hK|nimmt zu|nimmt ab}. Keine Reibung, die mechanische Energie bleibt erhalten; die kinetische Energie ändert sich entgegengesetzt: v² = {vK}² + 20 · ({hK} − {hL}) = {w2} → E<sub>K</sub> {if:hL > hK|nimmt ab|nimmt zu}. Die mechanische Energie bleibt gleich.",
          "Höhe {hA} m → {h2} m: E<sub>P</sub> {if:up|nimmt zu|nimmt ab}. Konstante Geschwindigkeit ({u} m/s): E<sub>K</sub> bleibt gleich. Das Kranseil verrichtet Arbeit, die mechanische Energie {if:up|nimmt zu (positive Arbeit des Seils)|nimmt ab (negative Arbeit des Seils)}.",
          "Die Höhe ändert sich nicht: E<sub>P</sub> bleibt gleich. Geschwindigkeit {va} → {vb} m/s: E<sub>K</sub> nimmt ab. Brems- und Reibungskräfte verrichten negative Arbeit, die mechanische Energie nimmt ab (wird zu Wärme).",
          "Die Höhe ändert sich nicht: E<sub>P</sub> bleibt gleich. Geschwindigkeit {vb} → {va} m/s: E<sub>K</sub> nimmt zu. Der Motor verrichtet positive Arbeit (chemische/elektrische Energie wird umgewandelt), die mechanische Energie nimmt zu.",
          "Höhe {hA} m → {h2} m: E<sub>P</sub> nimmt ab. Konstante Geschwindigkeit ({u} m/s): E<sub>K</sub> bleibt gleich. Der Luftwiderstand verrichtet negative Arbeit; die mechanische Energie nimmt ab.",
        ]),
        "(Häufiger Fehler: anzunehmen, die mechanische Energie bleibe immer erhalten. Sie bleibt nur erhalten, wenn Kräfte wie Reibung, Luftwiderstand, ein Motor oder ein Seil keine Arbeit verrichten.)",
      ],
    },
    "fiz10-is-isaret-rampa-yargi": {
      tr: [
        "Bir kuvvetin işi W = F · d · cos θ'dır (θ: kuvvet ile yer değiştirme arasındaki açı). θ < 90° ise iş pozitif, θ > 90° ise negatif, θ = 90° ise sıfırdır.",
        "Kutu rampa boyunca {if:dir == 1|yukarı|aşağı} gidiyor. İp kuvveti rampa boyunca yukarıdır → iş {if:dir == 1|pozitif|negatif}. Ağırlık düşey aşağıdır; kutu {if:dir == 1|yükseliyor → iş negatif|alçalıyor → iş pozitif}. Tepki kuvveti rampaya diktir → iş sıfır. Sürtünme her zaman harekete zıttır → iş negatif.",
        "Sürat sabit olduğundan kinetik enerji değişmez; iş–enerji teoremine göre net kuvvetin işi sıfırdır.",
        RN.map((r, i) => `${r}. ` + flat(`k${i + 1}`, ["İp", "Ağırlık", "Tepki kuvveti", "Sürtünme", "Net kuvvet"]) + " → " + flat(`c${i + 1}`, ["pozitif", "negatif", "sıfır"]) + ` iddiası {if:${SGN(`k${i + 1}`)} == ${CLM(`c${i + 1}`)}|doğru|yanlış}.`).join(" "),
      ],
      en: [
        "The work of a force is W = F · d · cos θ (θ: angle between force and displacement). If θ < 90° the work is positive, if θ > 90° negative, if θ = 90° zero.",
        "The box moves {if:dir == 1|up|down} the ramp. The rope force points up the ramp → work {if:dir == 1|positive|negative}. The weight points straight down; the box {if:dir == 1|rises → work negative|descends → work positive}. The normal force is perpendicular to the ramp → work zero. Friction always opposes the motion → work negative.",
        "The speed is constant, so the kinetic energy does not change; by the work–energy theorem the work of the net force is zero.",
        RN.map((r, i) => `${r}. ` + flat(`k${i + 1}`, ["Rope", "Weight", "Normal force", "Friction", "Net force"]) + " → claim " + flat(`c${i + 1}`, ["positive", "negative", "zero"]) + ` is {if:${SGN(`k${i + 1}`)} == ${CLM(`c${i + 1}`)}|true|false}.`).join(" "),
      ],
      de: [
        "Die Arbeit einer Kraft ist W = F · d · cos θ (θ: Winkel zwischen Kraft und Verschiebung). Für θ < 90° ist sie positiv, für θ > 90° negativ, für θ = 90° null.",
        "Die Kiste bewegt sich die Rampe {if:dir == 1|hinauf|hinunter}. Die Seilkraft zeigt rampenaufwärts → Arbeit {if:dir == 1|positiv|negativ}. Die Gewichtskraft zeigt senkrecht nach unten; die Kiste {if:dir == 1|steigt → Arbeit negativ|sinkt → Arbeit positiv}. Die Normalkraft steht senkrecht zur Rampe → Arbeit null. Reibung wirkt stets gegen die Bewegung → Arbeit negativ.",
        "Die Geschwindigkeit ist konstant, die kinetische Energie ändert sich nicht; nach dem Arbeit-Energie-Satz ist die Arbeit der resultierenden Kraft null.",
        RN.map((r, i) => `${r}. ` + flat(`k${i + 1}`, ["Seil", "Gewichtskraft", "Normalkraft", "Reibung", "Resultierende Kraft"]) + " → Behauptung " + flat(`c${i + 1}`, ["positiv", "negativ", "null"]) + ` ist {if:${SGN(`k${i + 1}`)} == ${CLM(`c${i + 1}`)}|richtig|falsch}.`).join(" "),
      ],
    },
    "fiz10-enerji-kaynak-ozellik-yargi": {
      tr: [
        "Yenilenebilir kaynaklar doğada kısa sürede yeniden oluşur: güneş, rüzgâr, jeotermal, biyokütle. Kömür, doğal gaz ve petrol milyonlarca yılda oluşmuş fosil yakıtlardır; uranyum da yenilenemez ama fosil yakıt değildir.",
        "Güneş ve rüzgârdan elektrik üretimi bulutlu ya da rüzgârsız havada düşer, kesintili olabilir. Jeotermal, biyokütle, fosil yakıt ve nükleer santraller hava koşullarına bağlı olmadan sürekli üretim yapabilir.",
        RN.map((r, i) => `${r}. yargı {if:if(q${i + 1}, ${prop(i + 1)}, 1 - ${prop(i + 1)})|doğru|yanlış}.`).join(" "),
      ],
      en: [
        "Renewable sources are replenished naturally in a short time: solar, wind, geothermal, biomass. Coal, natural gas and oil are fossil fuels formed over millions of years; uranium is also non-renewable but is not a fossil fuel.",
        "Electricity from sun and wind drops on cloudy or calm days and can be interrupted. Geothermal, biomass, fossil-fuel and nuclear plants can produce continuously regardless of the weather.",
        RN.map((r, i) => `Statement ${r} is {if:if(q${i + 1}, ${prop(i + 1)}, 1 - ${prop(i + 1)})|true|false}.`).join(" "),
      ],
      de: [
        "Erneuerbare Quellen erneuern sich in kurzer Zeit auf natürliche Weise: Sonne, Wind, Geothermie, Biomasse. Kohle, Erdgas und Erdöl sind fossile Brennstoffe, die über Jahrmillionen entstanden sind; Uran ist ebenfalls nicht erneuerbar, aber kein fossiler Brennstoff.",
        "Strom aus Sonne und Wind sinkt bei Bewölkung oder Windstille und kann unterbrochen werden. Geothermie-, Biomasse-, fossile und Kernkraftwerke können unabhängig vom Wetter dauerhaft erzeugen.",
        RN.map((r, i) => `Aussage ${r} ist {if:if(q${i + 1}, ${prop(i + 1)}, 1 - ${prop(i + 1)})|richtig|falsch}.`).join(" "),
      ],
    },
  });
})();
