// FİZİK · İş, güç ve mekanik enerji — çeşitlendirme şablonları (Maarif 2026, 10. sınıf Enerji:
//   FİZ.10.2.1 kuvvet–yol / iş, FİZ.10.2.2 iş–enerji–güç, FİZ.10.2.4 mekanik enerjinin çözümlenmesi;
//   eski programda 9. sınıf). Sürtünmenin işi, yay ve verim Maarif'te 12. sınıfta olduğundan
//   bu dosyadaki tüm durumlar sürtünmesiz/kayıpsızdır.
//   Eğimli rayda itilen lunapark vagonunda iş–enerji teoremi, güç–zaman grafiğinden go-kartın sürati,
//   farklı biçimli kaydıraklarda yol ve kütle bağımsızlığı yargıları, farklı yönlerde atılan
//   topların yere çarpma süratlerinin sıralanması, elektrikli scooter (P = F · v) yazılı sorusu.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında). g = 10 m/s².
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde) hepsinin
// birbirinden ve doğru cevaptan farklı olmasını sağlar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "enerji", grade: 9, ...t });
  // ifadeler k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  // a ve b büyüklüklerine göre K, L, M sıralamaları farklı mı (en az bir çiftte işaret farklı; eşitlik de sayılır)
  const sgn = (x) => `((${x}) > 0) - ((${x}) < 0)`;
  const differs = (a, b) => [["K", "L"], ["L", "M"], ["K", "M"]]
    .map(([p, q]) => `${sgn(`${a(p)} - ${a(q)}`)} != ${sgn(`${b(p)} - ${b(q)}`)}`).join(" or ");

  // ---------- 1) Eğimli rayda itilen lunapark vagonu: iş–enerji teoremi (çok adımlı) ----------
  add({
    id: "fiz10-enerji-rampa-itme-hiz", level: 2,
    vars: {
      m: { values: [200, 250, 300, 350, 400, 450, 500, 600] },
      F: { min: 1000, max: 6000, step: 250 },
      d: { values: [10, 12, 15, 16, 20, 24, 25, 30, 40] },
      h: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15] },
      v0: { values: [2, 3, 4, 5, 6] },
      WF: "F * d",                          // itme kuvvetinin işi
      Wg: "m * 10 * h",                     // yer çekimine karşı iş (çekim potansiyel enerjisi artışı)
      v: "sqrt(v0 * v0 + 2 * (WF - Wg) / m)",
      d1: "sqrt(v0 * v0 + 2 * WF / m)",            // yer çekiminin işi unutuldu
      d2: "sqrt(v0 * v0 + 2 * (WF + Wg) / m)",     // yer çekiminin işi pozitif alındı
      d3: "sqrt(v0 * v0 + (WF - Wg) / m)",         // kinetik enerjide ½ unutuldu
      d4: "sqrt(2 * (WF - Wg) / m)",               // ilk kinetik enerji unutuldu
    },
    where: ["h / d <= 0.5", "h / d >= 0.1", "WF > Wg", "v == round(v)", "v <= 25", ...distinct(["v", "d1", "d2", "d3", "d4"], 0)],
    answer: "v", decimals: 0, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir lunapark treninin yolcularıyla birlikte {m} kg kütleli vagonu, eğimli bir rayın alt ucundan {v0} m/s süratle geçerken rayın altındaki elektrikli itici sistem vagonu raya paralel, {F} N büyüklüğünde sabit bir kuvvetle yukarı doğru itmeye başlıyor. Vagon ray boyunca {d} m ilerlediğinde alt uca göre {h} m yükselmiş oluyor. Sürtünme ve hava direnci önemsenmediğine göre vagon bu noktada kaç m/s süratle hareket eder? (g = 10 m/s²)",
      "A roller-coaster car with its passengers has a mass of {m} kg. As it passes the bottom of an inclined track at {v0} m/s, an electric launch system under the track starts pushing it up the slope with a constant force of {F} N parallel to the track. After the car has moved {d} m along the track it is {h} m higher than the bottom. Ignoring friction and air resistance, what is the speed of the car at this point, in m/s? (g = 10 m/s²)",
      "Ein Achterbahnwagen hat mit seinen Fahrgästen die Masse {m} kg. Als er mit {v0} m/s am unteren Ende einer geneigten Schiene vorbeifährt, beginnt ein elektrisches Antriebssystem unter der Schiene, ihn mit einer konstanten, zur Schiene parallelen Kraft von {F} N bergauf zu schieben. Nachdem der Wagen {d} m entlang der Schiene zurückgelegt hat, ist er {h} m höher als das untere Ende. Wie schnell ist der Wagen an dieser Stelle in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden? (g = 10 m/s²)",
    ),
  });

  // ---------- 2) Güç–zaman grafiğinden go-kartın sürati (şekilli) ----------
  add({
    id: "fiz10-guc-zaman-grafik-hiz", level: 3,
    vars: {
      m: { values: [120, 125, 140, 150, 160, 175, 180, 200, 210, 225, 240, 250] },
      P0: { values: [1.5, 2, 2.5, 3, 4, 4.5, 5, 6, 7.5, 8, 9, 10] },
      t1: { values: [1, 2, 3, 4] },
      t2: { min: 2, max: 12 },
      W: "1000 * P0 * (t1 / 2 + t2 - t1)",   // grafiğin altındaki alan: üçgen + dikdörtgen (J)
      v: "sqrt(2 * W / m)",
      d1: "sqrt(W / m)",                      // ½ · m · v² yerine m · v² yazıldı
      d2: "sqrt(2000 * P0 * t2 / m)",         // alan P0 · t2 dikdörtgeni sanıldı
      d3: "sqrt(2000 * P0 * (t2 - t1) / m)",  // yalnız sabit güç bölgesi alındı
      d4: "sqrt(1000 * P0 * t1 / m)",         // yalnız üçgen bölge alındı
    },
    where: ["t2 > t1", "v == round(v)", "v >= 4", "v <= 20", ...distinct(["v", "d1", "d2", "d3", "d4"], 0)],
    answer: "v", decimals: 0, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Sürücüsüyle birlikte kütlesi {m} kg olan elektrikli bir go-kart, düz ve yatay bir pistte durgun hâlden harekete başlıyor. Motorun go-karta aktardığı gücün zamana bağlı grafiği şekildeki gibidir. Sürtünme ve hava direnci önemsenmediğine göre go-kartın t = {t2} s anındaki sürati kaç m/s'dir?",
      "An electric go-kart, whose mass together with the driver is {m} kg, starts from rest on a straight, level track. The graph shows the power delivered by the motor to the kart as a function of time. Ignoring friction and air resistance, what is the speed of the kart at t = {t2} s, in m/s?",
      "Ein elektrisches Gokart, das zusammen mit dem Fahrer die Masse {m} kg hat, fährt auf einer geraden, waagerechten Bahn aus dem Stand los. Das Diagramm zeigt die vom Motor auf das Gokart übertragene Leistung in Abhängigkeit von der Zeit. Wie schnell ist das Gokart zum Zeitpunkt t = {t2} s in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden?",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 210);
      s.add(f.graph({
        x: 60, y: 30, w: 215, h: 140, xmax: v.t2 * 1.15, ymax: v.P0 * 1.3,
        xticks: [v.t1, v.t2], yticks: [v.P0], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: f.t({ tr: "t (s)", en: "t (s)", de: "t (s)" }), yLabel: "P (kW)",
        pts: [[0, 0], [v.t1, v.P0], [v.t2, v.P0]],
      }));
      return s;
    },
  });

  // ---------- 3) Farklı biçimli kaydıraklar: yol ve kütle bağımsızlığı (yargı, şekilli) ----------
  // Hedeflenen yanılgı: "ağır cisim daha hızlı iner" (sürati enerjiyle, yani m·h ile karşılaştırmak).
  // where: bu yanılgıyla verilecek cevap doğru cevapla aynı olmasın.
  add({
    id: "fiz10-enerji-kaydirak-yargi", level: 2,
    vars: {
      hK: { values: [2, 3, 4, 5, 6, 8] }, hL: { values: [2, 3, 4, 5, 6, 8] }, hX: { values: [2, 3, 4, 5, 6, 8] },
      mK: { values: [1, 2, 3, 4, 5, 6] }, mL: { values: [1, 2, 3, 4, 5, 6] }, mM: { values: [1, 2, 3, 4, 5, 6] },
      e: { values: [0, 1] },
      hM: "if(e, hL, hX)",                  // yarı yarıya L ile aynı yükseklik
      EK: "mK * hK", EL: "mL * hL", EM: "mM * hM",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      t1: "if(s1, hK > hM, hK < hM)",
      t2: "if(s2, EL > EK, EL < EK)",
      t3: "if(s3, hL == hM, hL != hM)",
      y1: "if(s1, EK > EM, EK < EM)",       // yanılgı: sürat enerjiye (kütleye) bağlı sanılır
      y3: "if(s3, EL == EM, EL != EM)",
    },
    where: ["hK != hM", "EL != EK", "EK != EM", "mL != mM", "t1 != y1 or t3 != y3"],
    statements: [
      {
        text: T("K'nin yere ulaşma sürati M'ninkinden {if:s1|büyüktür|küçüktür}.",
          "K reaches the ground with a {if:s1|greater|smaller} speed than M.",
          "K kommt mit einer {if:s1|größeren|kleineren} Geschwindigkeit am Boden an als M."),
        truth: "t1",
      },
      {
        text: T("Yere ulaştıklarında L'nin kinetik enerjisi K'ninkinden {if:s2|büyüktür|küçüktür}.",
          "On reaching the ground, the kinetic energy of L is {if:s2|greater|smaller} than that of K.",
          "Am Boden ist die kinetische Energie von L {if:s2|größer|kleiner} als die von K."),
        truth: "t2",
      },
      {
        text: T("L ile M yere {if:s3|eşit|farklı} süratlerle ulaşır.",
          "L and M reach the ground with {if:s3|equal|different} speeds.",
          "L und M kommen mit {if:s3|gleichen|verschiedenen} Geschwindigkeiten am Boden an."),
        truth: "t3",
      },
    ],
    text: T(
      "Bir oyun parkındaki sürtünmesi önemsenmeyen ve biçimleri farklı üç kaydırağın tepesinden K, L ve M cisimleri ilk hızsız bırakılıyor. Cisimlerin kütleleri ve bırakıldıkları noktaların yerden yükseklikleri şekilde verilmiştir; üç kaydırak da yer seviyesinde bitmektedir. Hava direnci önemsenmediğine göre,",
      "Objects K, L and M are released from rest at the tops of three differently shaped slides in a playground; friction on the slides is negligible. The masses of the objects and the heights of the release points above the ground are shown in the figure; all three slides end at ground level. Ignoring air resistance,",
      "Auf einem Spielplatz werden die Körper K, L und M ohne Anfangsgeschwindigkeit oben auf drei unterschiedlich geformten Rutschen losgelassen; die Reibung auf den Rutschen ist vernachlässigbar. Die Massen der Körper und die Höhen der Startpunkte über dem Boden sind in der Abbildung angegeben; alle drei Rutschen enden auf Bodenhöhe. Der Luftwiderstand wird vernachlässigt.",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 215);
      const base = 185, u = 120 / 8;
      s.add(f.ground(8, 332, base));
      const tracks = [["K", 8, v.hK, v.mK, 0], ["L", 115, v.hL, v.mL, 1], ["M", 222, v.hM, v.mM, 2]];
      for (const [n, x0, h, m, kind] of tracks) {
        const xs = x0 + 36, ys = base - h * u, H = base - ys, xe = x0 + 104;
        let tr;
        if (kind === 0) tr = f.line(xs, ys, xe, base, "track");
        else if (kind === 1) tr = f.curve([[xs, ys], [xs + 7, ys + 0.55 * H], [xs + 24, ys + 0.88 * H], [xe, base]], "track");
        else tr = f.curve([[xs, ys], [xs + 22, ys + 0.12 * H], [xs + 36, ys + 0.6 * H], [xs + 52, ys + 0.8 * H], [xe, base]], "track");
        s.add(
          tr, f.line(xs, ys, xs, base, "thin"),
          f.dimV(x0 + 28, ys, base, f.n(h) + " m", true),
          f.circle(xs + 6, ys - 7, 6.5), f.text(xs + 6, ys - 22, n + " (" + f.n(m) + " kg)"),
        );
      }
      return s;
    },
  });

  // ---------- 4) Farklı yönlerde atılan toplar: yere çarpma süratlerinin sıralanması ----------
  // v² = v0² + 2gh: sürat atış yönüne ve kütleye bağlı değildir.
  // Hedeflenen yanılgılar: yalnız yüksekliğe, yalnız atış süratine, toplam enerjiye (kütleye) ya da
  // atış yönüne (aşağı > yatay > yukarı) göre sıralamak. where: bunların hiçbiri doğru sırayı vermesin.
  add({
    id: "fiz10-enerji-atis-yere-hiz-siralama", level: 3,
    vars: {
      hK: { values: [5, 10, 15, 20, 25, 30, 35, 40, 45] }, hL: { values: [5, 10, 15, 20, 25, 30, 35, 40, 45] }, hM: { values: [5, 10, 15, 20, 25, 30, 35, 40, 45] },
      uK: { values: [5, 10, 15, 20, 25] }, uL: { values: [5, 10, 15, 20, 25] }, uM: { values: [5, 10, 15, 20, 25] },
      mK: { values: [0.2, 0.5, 1, 2] }, mL: { values: [0.2, 0.5, 1, 2] }, mM: { values: [0.2, 0.5, 1, 2] },
      dir: { min: 1, max: 6 },              // 1 = yukarı, 2 = yatay, 3 = aşağı
      yK: "pick(dir, 1, 1, 2, 2, 3, 3)", yL: "pick(dir, 2, 3, 1, 3, 1, 2)", yM: "pick(dir, 3, 2, 3, 1, 2, 1)",
      qK: "uK * uK + 20 * hK", qL: "uL * uL + 20 * hL", qM: "uM * uM + 20 * hM",   // v² (m²/s²)
      EK: "mK * qK", EL: "mL * qL", EM: "mM * qM",
    },
    where: [
      differs((x) => `q${x}`, (x) => `h${x}`),
      differs((x) => `q${x}`, (x) => `u${x}`),
      differs((x) => `q${x}`, (x) => `E${x}`),
      differs((x) => `q${x}`, (x) => `y${x}`),
    ],
    items: { K: "qK", L: "qL", M: "qM" },
    symbol: "v",
    text: T(
      "K, L ve M topları yerden farklı yüksekliklerden, farklı süratlerle ve tablodaki yönlerde atılıyor. Topların kütleleri, atıldıkları yükseklikler, atış süratleri ve atış yönleri (↑ düşey yukarı, → yatay, ↓ düşey aşağı) tabloda verilmiştir. Hava direnci önemsenmediğine göre topların yere çarptıkları andaki süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²)",
      "Balls K, L and M are thrown from different heights above the ground, with different speeds and in the directions given in the table. The table lists the masses of the balls, the launch heights, the launch speeds and the launch directions (↑ vertically up, → horizontal, ↓ vertically down). Ignoring air resistance, how are the speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> of the balls at the moment they hit the ground related? (g = 10 m/s²)",
      "Die Bälle K, L und M werden aus verschiedenen Höhen über dem Boden mit verschiedenen Geschwindigkeiten in die in der Tabelle angegebenen Richtungen geworfen. Die Tabelle enthält die Massen der Bälle, die Abwurfhöhen, die Abwurfgeschwindigkeiten und die Wurfrichtungen (↑ senkrecht nach oben, → waagerecht, ↓ senkrecht nach unten). Wie verhalten sich die Geschwindigkeiten v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub> beim Aufprall auf den Boden, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)",
    ),
    figure: (v, f) => {
      const s = f.svg(340, 178);
      const D = (y) => (y === 1 ? "↑" : y === 2 ? "→" : "↓");
      s.add(f.table(5, 8, [156, 58, 58, 58], 32, [
        [f.t({ tr: "Top", en: "Ball", de: "Ball" }), "K", "L", "M"],
        [f.t({ tr: "Kütle (kg)", en: "Mass (kg)", de: "Masse (kg)" }), f.n(v.mK), f.n(v.mL), f.n(v.mM)],
        [f.t({ tr: "Yükseklik (m)", en: "Height (m)", de: "Höhe (m)" }), f.n(v.hK), f.n(v.hL), f.n(v.hM)],
        [f.t({ tr: "Atış sürati (m/s)", en: "Launch speed (m/s)", de: "Abwurfgeschw. (m/s)" }), f.n(v.uK), f.n(v.uL), f.n(v.uM)],
        [f.t({ tr: "Atış yönü", en: "Direction", de: "Richtung" }), D(v.yK), D(v.yL), D(v.yM)],
      ]));
      return s;
    },
  });

  // ---------- 5) Yazılı: elektrikli scooter, P = F · v ve menzil (MEB yazılı biçimi, kısmi puanlı) ----------
  QB.add({
    id: "yazili-enerji-scooter-guc",
    subject: "fizik", topic: "enerji", grade: 9, level: 2,
    outcome: "FİZ.10.2.2",
    vars: {
      P: { values: [200, 240, 250, 300, 320, 350, 360, 400, 450, 480, 500, 600] },
      v: { values: [4, 5, 6, 7, 8] },
      E: { values: [180, 216, 250, 270, 288, 300, 360, 400, 432, 450, 500, 540, 600] },
      F: "P / v",
      vk: "v * 3.6",                         // km/sa
      R: "round(10 * 3.6 * E / F) / 10",     // menzil (km): E · 3600 / F, kayan nokta artığı yuvarlanır
    },
    where: ["F == round(F)", "F >= 25", "F <= 100", "abs(36 * E / F - round(36 * E / F)) < 0.000001", "R >= 8", "R <= 60"],
    text: T(
      "Bir elektrikli scooter, düz ve yatay bir yolda sabit {v} m/s ({vk} km/sa) süratle ilerlerken motoru scooter'a sürekli {P} W güç aktarıyor. Scooter'ın bataryasında depolanan kullanılabilir enerji {E} Wh'dir. (Motor ve bataryadaki kayıpları önemsemeyiniz; 1 Wh = 3600 J.) Buna göre aşağıdaki soruları cevaplayınız.",
      "An electric scooter moves along a straight, level road at a constant speed of {v} m/s ({vk} km/h); meanwhile its motor delivers a steady {P} W to the scooter. The usable energy stored in the scooter's battery is {E} Wh. (Ignore losses in the motor and the battery; 1 Wh = 3600 J.) Answer the following questions.",
      "Ein E-Scooter fährt auf einer geraden, ebenen Straße mit der konstanten Geschwindigkeit {v} m/s ({vk} km/h); dabei überträgt der Motor ständig {P} W auf den Scooter. Die nutzbare Energie im Akku des Scooters beträgt {E} Wh. (Verluste in Motor und Akku vernachlässigen; 1 Wh = 3600 J.) Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 3, unit: "N", answer: "F",
        text: T("Scooter'ın hareketine karşı koyan toplam direnç kuvveti (sürtünme ve hava direnci) kaç N'dir?",
          "What is the total resistive force (friction and air resistance) opposing the motion of the scooter, in N?",
          "Wie groß ist die gesamte bremsende Kraft (Reibung und Luftwiderstand) auf den Scooter in N?"),
        partial: [{ points: 1, text: T("Sabit süratte motorun itme kuvvetinin direnç kuvvetine eşit olduğunu belirtir.",
          "States that at constant speed the driving force equals the resistive force.",
          "Gibt an, dass bei konstanter Geschwindigkeit die Antriebskraft gleich der bremsenden Kraft ist.") }],
        solution: T("Sabit süratte net kuvvet sıfırdır; itme kuvveti direnç kuvvetine eşittir. P = F · v → F = P / v = {P} / {v} = {F} N.",
          "At constant speed the net force is zero; the driving force equals the resistive force. P = F · v → F = P / v = {P} / {v} = {F} N.",
          "Bei konstanter Geschwindigkeit ist die Gesamtkraft null; die Antriebskraft ist gleich der bremsenden Kraft. P = F · v → F = P / v = {P} / {v} = {F} N."),
      },
      {
        kind: "number", points: 3, unit: "km", answer: "R", decimals: 1,
        text: T("Batarya tam doluyken scooter bu süratle en çok kaç km yol alabilir?",
          "With a fully charged battery, how many kilometres at most can the scooter travel at this speed?",
          "Wie viele Kilometer kann der Scooter mit vollem Akku bei dieser Geschwindigkeit höchstens fahren?"),
        partial: [{ points: 1, text: T("Batarya enerjisini joule cinsine çevirir: {E} Wh = {=E*3600} J.",
          "Converts the battery energy to joules: {E} Wh = {=E*3600} J.",
          "Rechnet die Akkuenergie in Joule um: {E} Wh = {=E*3600} J.") }],
        solution: T("E = {E} · 3600 = {=E*3600} J. Motorun işi W = F · x olduğundan x = E / F = {=E*3600} / {F} = {=E*3600/F:1} m ≈ {R:1} km. (Sağlama: süre t = E / P = {=E*3600/P:1} s; x = v · t = {v} · {=E*3600/P:1} m.)",
          "E = {E} · 3600 = {=E*3600} J. The work of the motor is W = F · x, so x = E / F = {=E*3600} / {F} = {=E*3600/F:1} m ≈ {R:1} km. (Check: time t = E / P = {=E*3600/P:1} s; x = v · t = {v} · {=E*3600/P:1} m.)",
          "E = {E} · 3600 = {=E*3600} J. Die Arbeit des Motors ist W = F · x, also x = E / F = {=E*3600} / {F} = {=E*3600/F:1} m ≈ {R:1} km. (Probe: Zeit t = E / P = {=E*3600/P:1} s; x = v · t = {v} · {=E*3600/P:1} m.)"),
      },
      {
        kind: "select", points: 2,
        text: T("Scooter, motor yine {P} W güç aktarırken bir yokuşu sabit süratle çıkıyor. Yokuştaki sürati, düz yoldaki {v} m/s sürate göre nasıldır? (Direnç kuvveti değişmiyor.)",
          "The scooter climbs a slope at constant speed while the motor still delivers {P} W. How does its speed on the slope compare with the {v} m/s on the level road? (The resistive force does not change.)",
          "Der Scooter fährt mit konstanter Geschwindigkeit einen Hang hinauf, während der Motor weiterhin {P} W überträgt. Wie ist seine Geschwindigkeit am Hang im Vergleich zu den {v} m/s auf ebener Straße? (Die bremsende Kraft ändert sich nicht.)"),
        options: [T("Daha büyüktür", "Greater", "Größer"), T("Daha küçüktür", "Smaller", "Kleiner"), T("Aynıdır", "The same", "Gleich")],
        answer: "2",
        solution: T("Yokuşta direnç kuvvetine ek olarak yer çekiminin yokuş boyunca bileşeni de yenilmelidir; gereken itme kuvveti büyür. P = F · v sabit olduğundan sürat küçülür.",
          "On the slope the component of gravity along the slope must be overcome in addition to the resistive force, so the required driving force is larger. Since P = F · v is fixed, the speed is smaller.",
          "Am Hang muss zusätzlich zur bremsenden Kraft die Hangabtriebskraft überwunden werden; die nötige Antriebskraft ist größer. Da P = F · v fest ist, wird die Geschwindigkeit kleiner."),
      },
      {
        kind: "text",
        text: T("Yokuş çıkarken motorun aktardığı enerjinin nerelere gittiğini açıklayınız. Aynı bataryayla yokuşlu bir yolda neden düz yoldakinden daha az yol alınacağını iş ve enerji kavramlarıyla gerekçelendiriniz.",
          "Explain where the energy delivered by the motor goes while climbing the slope. Using the ideas of work and energy, justify why the same battery takes the scooter a shorter distance on a hilly road than on a level road.",
          "Erkläre, wohin die vom Motor übertragene Energie beim Hinauffahren geht. Begründe mit den Begriffen Arbeit und Energie, warum man mit demselben Akku auf einer hügeligen Strecke weniger weit kommt als auf ebener Straße."),
        model: T("Düz yolda motorun yaptığı işin tamamı direnç kuvvetine karşı harcanır ve ısıya dönüşür; her metrede {F} J gerekir. Yokuşta bu işe ek olarak scooter ve sürücünün çekim potansiyel enerjisi artar, yani motor yer çekimine karşı da iş yapar. Metre başına harcanan enerji arttığı için toplam {E} Wh'lik enerji daha kısa bir yolda tükenir (düz yolda en çok {R:1} km). Güç sabit olduğundan aynı enerji aynı sürede harcanır ama sürat düşük olduğu için alınan yol azalır.",
          "On a level road all of the motor's work is spent against the resistive force and turns into heat; each metre needs {F} J. On the slope the gravitational potential energy of scooter and rider also increases, i.e. the motor also does work against gravity. Because more energy is used per metre, the total {E} Wh is used up over a shorter distance (at most {R:1} km on a level road). With constant power the same energy lasts the same time, but the speed is lower, so the distance is shorter.",
          "Auf ebener Straße wird die gesamte Arbeit des Motors gegen die bremsende Kraft verrichtet und in Wärme umgewandelt; jeder Meter braucht {F} J. Am Hang nimmt zusätzlich die Lageenergie von Scooter und Fahrer zu, der Motor verrichtet also auch Arbeit gegen die Schwerkraft. Da pro Meter mehr Energie nötig ist, ist die gesamte Energie von {E} Wh nach einer kürzeren Strecke aufgebraucht (auf ebener Straße höchstens {R:1} km). Bei konstanter Leistung reicht dieselbe Energie gleich lange, aber wegen der kleineren Geschwindigkeit ist die Strecke kürzer."),
        rubric: [
          { points: 1, text: T("Düz yolda işin direnç kuvvetine karşı yapıldığını ve ısıya dönüştüğünü belirtir.",
            "States that on the level road the work is done against the resistive force and turns into heat.",
            "Gibt an, dass auf ebener Straße die Arbeit gegen die bremsende Kraft verrichtet und in Wärme umgewandelt wird.") },
          { points: 2, text: T("Yokuşta enerjinin bir kısmının çekim potansiyel enerjisine dönüştüğünü (yer çekimine karşı iş yapıldığını) açıklar.",
            "Explains that on the slope part of the energy becomes gravitational potential energy (work is done against gravity).",
            "Erklärt, dass am Hang ein Teil der Energie zu Lageenergie wird (Arbeit gegen die Schwerkraft).") },
          { points: 1, text: T("Metre başına gereken enerji arttığı için aynı enerjiyle alınan yolun azaldığını gerekçelendirir.",
            "Justifies that more energy per metre means a shorter distance with the same energy.",
            "Begründet, dass mehr Energie pro Meter bei gleicher Energie eine kürzere Strecke bedeutet.") },
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz10-enerji-rampa-itme-hiz": {
      tr: [
        "İş–enerji teoremi: cisme etki eden kuvvetlerin yaptığı işlerin toplamı kinetik enerji değişimine eşittir: W<sub>F</sub> + W<sub>g</sub> = ½ · m · v² − ½ · m · v<sub>0</sub>². (Sürtünme yok; rayın tepki kuvveti harekete dik olduğundan iş yapmaz.)",
        "İtme kuvvetinin işi: W<sub>F</sub> = F · d = {F} · {d} = {WF} J.",
        "Vagon {h} m yükseldiği için yer çekiminin işi negatiftir: W<sub>g</sub> = −m · g · h = −{m} · 10 · {h} = −{Wg} J.",
        "İlk kinetik enerji: ½ · {m} · {v0}² = {=m*v0*v0/2} J. Son kinetik enerji: {=m*v0*v0/2} + {WF} − {Wg} = {=m*v0*v0/2+WF-Wg} J.",
        "½ · {m} · v² = {=m*v0*v0/2+WF-Wg} → v² = {=v*v} → v = {v} m/s. (Sık hatalar: yer çekiminin işini unutmak ya da pozitif almak; ½'yi unutmak; ilk kinetik enerjiyi eklememek.)",
      ],
      en: [
        "Work–energy theorem: the total work done by the forces on the body equals the change in kinetic energy: W<sub>F</sub> + W<sub>g</sub> = ½ · m · v² − ½ · m · v<sub>0</sub>². (No friction; the normal force is perpendicular to the motion and does no work.)",
        "Work of the pushing force: W<sub>F</sub> = F · d = {F} · {d} = {WF} J.",
        "The car rises {h} m, so the work of gravity is negative: W<sub>g</sub> = −m · g · h = −{m} · 10 · {h} = −{Wg} J.",
        "Initial kinetic energy: ½ · {m} · {v0}² = {=m*v0*v0/2} J. Final kinetic energy: {=m*v0*v0/2} + {WF} − {Wg} = {=m*v0*v0/2+WF-Wg} J.",
        "½ · {m} · v² = {=m*v0*v0/2+WF-Wg} → v² = {=v*v} → v = {v} m/s. (Common mistakes: forgetting the work of gravity or taking it as positive; forgetting the ½; leaving out the initial kinetic energy.)",
      ],
      de: [
        "Arbeitssatz: Die gesamte Arbeit der Kräfte am Körper ist gleich der Änderung der kinetischen Energie: W<sub>F</sub> + W<sub>g</sub> = ½ · m · v² − ½ · m · v<sub>0</sub>². (Keine Reibung; die Normalkraft steht senkrecht zur Bewegung und verrichtet keine Arbeit.)",
        "Arbeit der Schubkraft: W<sub>F</sub> = F · d = {F} · {d} = {WF} J.",
        "Der Wagen steigt um {h} m, die Arbeit der Schwerkraft ist also negativ: W<sub>g</sub> = −m · g · h = −{m} · 10 · {h} = −{Wg} J.",
        "Anfängliche kinetische Energie: ½ · {m} · {v0}² = {=m*v0*v0/2} J. Kinetische Energie danach: {=m*v0*v0/2} + {WF} − {Wg} = {=m*v0*v0/2+WF-Wg} J.",
        "½ · {m} · v² = {=m*v0*v0/2+WF-Wg} → v² = {=v*v} → v = {v} m/s. (Häufige Fehler: die Arbeit der Schwerkraft vergessen oder positiv ansetzen; das ½ vergessen; die anfängliche kinetische Energie weglassen.)",
      ],
    },
    "fiz10-guc-zaman-grafik-hiz": {
      tr: [
        "Güç, birim zamanda aktarılan enerjidir; P–t grafiğinin altındaki alan motorun yaptığı işi (aktardığı enerjiyi) verir. P kW cinsinden olduğu için alan kJ çıkar.",
        "0–{t1} s arası üçgen: ½ · {t1} · {P0} = {=P0*t1/2} kJ. {t1}–{t2} s arası dikdörtgen: {P0} · {=t2-t1} = {=P0*(t2-t1)} kJ.",
        "Toplam iş: W = {=P0*t1/2} + {=P0*(t2-t1)} = {=W/1000} kJ = {W} J.",
        "Sürtünme yok; işin tamamı kinetik enerjiye dönüşür: ½ · m · v² = W → v² = 2 · {W} / {m} = {=v*v}.",
        "v = {v} m/s. (Sık hatalar: alanı P<sub>0</sub> · t dikdörtgeni gibi okumak; yalnız bir bölgeyi almak; ½'yi unutmak.)",
      ],
      en: [
        "Power is energy transferred per unit time; the area under the P–t graph gives the work done (energy delivered) by the motor. With P in kW the area comes out in kJ.",
        "Triangle from 0 to {t1} s: ½ · {t1} · {P0} = {=P0*t1/2} kJ. Rectangle from {t1} to {t2} s: {P0} · {=t2-t1} = {=P0*(t2-t1)} kJ.",
        "Total work: W = {=P0*t1/2} + {=P0*(t2-t1)} = {=W/1000} kJ = {W} J.",
        "No friction, so all of the work becomes kinetic energy: ½ · m · v² = W → v² = 2 · {W} / {m} = {=v*v}.",
        "v = {v} m/s. (Common mistakes: reading the area as the rectangle P<sub>0</sub> · t; taking only one region; forgetting the ½.)",
      ],
      de: [
        "Leistung ist die pro Zeit übertragene Energie; die Fläche unter dem P-t-Graphen ist die vom Motor verrichtete Arbeit (übertragene Energie). Mit P in kW ergibt sich die Fläche in kJ.",
        "Dreieck von 0 bis {t1} s: ½ · {t1} · {P0} = {=P0*t1/2} kJ. Rechteck von {t1} bis {t2} s: {P0} · {=t2-t1} = {=P0*(t2-t1)} kJ.",
        "Gesamte Arbeit: W = {=P0*t1/2} + {=P0*(t2-t1)} = {=W/1000} kJ = {W} J.",
        "Keine Reibung, die gesamte Arbeit wird zu kinetischer Energie: ½ · m · v² = W → v² = 2 · {W} / {m} = {=v*v}.",
        "v = {v} m/s. (Häufige Fehler: die Fläche als Rechteck P<sub>0</sub> · t lesen; nur einen Bereich nehmen; das ½ vergessen.)",
      ],
    },
    "fiz10-enerji-kaydirak-yargi": {
      tr: [
        "Sürtünme yoksa mekanik enerji korunur: m · g · h = ½ · m · v² → v = √(2 · g · h). Kütle sadeleşir; sürat kaydırağın biçimine ve uzunluğuna da bağlı değildir, yalnız düşülen yüksekliğe bağlıdır.",
        "I. h<sub>K</sub> = {hK} m, h<sub>M</sub> = {hM} m → v<sub>K</sub> {if:hK > hM|&gt;|&lt;} v<sub>M</sub> (kütleler önemsiz) → I. yargı {if:t1|doğru|yanlış}.",
        "II. Yere ulaşırken kinetik enerji m · g · h kadardır: E<sub>K</sub> = {mK} · 10 · {hK} = {=10*EK} J, E<sub>L</sub> = {mL} · 10 · {hL} = {=10*EL} J → II. yargı {if:t2|doğru|yanlış}.",
        "III. h<sub>L</sub> = {hL} m, h<sub>M</sub> = {hM} m; kütleleri farklı olsa da süratleri yalnız yüksekliğe bağlıdır; süratler {if:hL == hM|eşittir|farklıdır} → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "Without friction, mechanical energy is conserved: m · g · h = ½ · m · v² → v = √(2 · g · h). The mass cancels; the speed does not depend on the shape or length of the slide either, only on the height dropped.",
        "I. h<sub>K</sub> = {hK} m, h<sub>M</sub> = {hM} m → v<sub>K</sub> {if:hK > hM|&gt;|&lt;} v<sub>M</sub> (masses do not matter) → statement I is {if:t1|true|false}.",
        "II. On reaching the ground the kinetic energy equals m · g · h: E<sub>K</sub> = {mK} · 10 · {hK} = {=10*EK} J, E<sub>L</sub> = {mL} · 10 · {hL} = {=10*EL} J → statement II is {if:t2|true|false}.",
        "III. h<sub>L</sub> = {hL} m, h<sub>M</sub> = {hM} m; even with different masses the speeds depend only on the height; the speeds are {if:hL == hM|equal|different} → statement III is {if:t3|true|false}.",
      ],
      de: [
        "Ohne Reibung bleibt die mechanische Energie erhalten: m · g · h = ½ · m · v² → v = √(2 · g · h). Die Masse kürzt sich; die Geschwindigkeit hängt auch nicht von Form oder Länge der Rutsche ab, nur von der Fallhöhe.",
        "I. h<sub>K</sub> = {hK} m, h<sub>M</sub> = {hM} m → v<sub>K</sub> {if:hK > hM|&gt;|&lt;} v<sub>M</sub> (die Massen spielen keine Rolle) → Aussage I ist {if:t1|richtig|falsch}.",
        "II. Am Boden ist die kinetische Energie gleich m · g · h: E<sub>K</sub> = {mK} · 10 · {hK} = {=10*EK} J, E<sub>L</sub> = {mL} · 10 · {hL} = {=10*EL} J → Aussage II ist {if:t2|richtig|falsch}.",
        "III. h<sub>L</sub> = {hL} m, h<sub>M</sub> = {hM} m; auch bei verschiedenen Massen hängt die Geschwindigkeit nur von der Höhe ab; die Geschwindigkeiten sind {if:hL == hM|gleich|verschieden} → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
    "fiz10-enerji-atis-yere-hiz-siralama": {
      tr: [
        "Hava direnci yoksa mekanik enerji korunur: ½ · m · v<sub>0</sub>² + m · g · h = ½ · m · v² → v² = v<sub>0</sub>² + 2 · g · h. Kütle sadeleşir; kinetik enerji skaler olduğu için atış yönü de sonucu değiştirmez.",
        "K: v<sub>K</sub>² = {uK}² + 20 · {hK} = {qK} → v<sub>K</sub> ≈ {=sqrt(qK):1} m/s.",
        "L: v<sub>L</sub>² = {uL}² + 20 · {hL} = {qL} → v<sub>L</sub> ≈ {=sqrt(qL):1} m/s.",
        "M: v<sub>M</sub>² = {uM}² + 20 · {hM} = {qM} → v<sub>M</sub> ≈ {=sqrt(qM):1} m/s.",
        "Süratler v² değerleriyle aynı sırada sıralanır. (Sık hatalar: yalnız yüksekliğe ya da yalnız atış süratine bakmak; kütleye veya atış yönüne göre sıralamak.)",
      ],
      en: [
        "Without air resistance, mechanical energy is conserved: ½ · m · v<sub>0</sub>² + m · g · h = ½ · m · v² → v² = v<sub>0</sub>² + 2 · g · h. The mass cancels; since kinetic energy is a scalar, the launch direction does not change the result either.",
        "K: v<sub>K</sub>² = {uK}² + 20 · {hK} = {qK} → v<sub>K</sub> ≈ {=sqrt(qK):1} m/s.",
        "L: v<sub>L</sub>² = {uL}² + 20 · {hL} = {qL} → v<sub>L</sub> ≈ {=sqrt(qL):1} m/s.",
        "M: v<sub>M</sub>² = {uM}² + 20 · {hM} = {qM} → v<sub>M</sub> ≈ {=sqrt(qM):1} m/s.",
        "The speeds are in the same order as the v² values. (Common mistakes: looking only at the height or only at the launch speed; ordering by mass or by launch direction.)",
      ],
      de: [
        "Ohne Luftwiderstand bleibt die mechanische Energie erhalten: ½ · m · v<sub>0</sub>² + m · g · h = ½ · m · v² → v² = v<sub>0</sub>² + 2 · g · h. Die Masse kürzt sich; da die kinetische Energie ein Skalar ist, ändert auch die Wurfrichtung das Ergebnis nicht.",
        "K: v<sub>K</sub>² = {uK}² + 20 · {hK} = {qK} → v<sub>K</sub> ≈ {=sqrt(qK):1} m/s.",
        "L: v<sub>L</sub>² = {uL}² + 20 · {hL} = {qL} → v<sub>L</sub> ≈ {=sqrt(qL):1} m/s.",
        "M: v<sub>M</sub>² = {uM}² + 20 · {hM} = {qM} → v<sub>M</sub> ≈ {=sqrt(qM):1} m/s.",
        "Die Geschwindigkeiten haben dieselbe Reihenfolge wie die Werte von v². (Häufige Fehler: nur auf die Höhe oder nur auf die Abwurfgeschwindigkeit achten; nach Masse oder Wurfrichtung ordnen.)",
      ],
    },
  });
})();
