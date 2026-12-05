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
    id: "fiz10-enerji-rampa-itme-hiz", level: 3,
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
    // Kurgular: aynı model (½mv² = ½mv₀² + F·d − m·g·h); farklı taşıt ve ortam.
    scenarios: [
      {}, // 1: ana şablon
      { // 2: kızaklı lunapark
        text: T(
          "Bir kayak merkezindeki yolcularıyla birlikte {m} kg kütleli kızağın, eğimli bir kar rampasının alt ucundan {v0} m/s süratle geçerken, rampanın altındaki elektrikli itici sistem kızağı raya paralel, {F} N büyüklüğünde sabit bir kuvvetle yukarı doğru itmeye başlıyor. Kızak rampa boyunca {d} m ilerlediğinde alt uca göre {h} m yükselmiş oluyor. Sürtünme ve hava direnci önemsenmediğine göre kızak bu noktada kaç m/s süratle hareket eder? (g = 10 m/s²)",
          "A sled with its riders, {m} kg in total, passes the bottom of an inclined snow ramp at a ski resort at {v0} m/s, and an electric thruster under the ramp starts pushing it up the slope with a constant force of {F} N parallel to the ramp. When the sled has moved {d} m along the ramp it is {h} m above the bottom. Ignoring friction and air resistance, what is the sled's speed at this point, in m/s? (g = 10 m/s²)",
          "Ein Schlitten samt Fahrgästen mit insgesamt {m} kg passiert in einem Skigebiet das untere Ende einer geneigten Schneerampe mit {v0} m/s, und ein elektrischer Antrieb unter der Rampe beginnt, ihn mit einer konstanten Kraft von {F} N parallel zur Rampe nach oben zu schieben. Nach {d} m Weg entlang der Rampe befindet er sich {h} m über dem unteren Ende. Wie groß ist seine Geschwindigkeit an dieser Stelle in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden? (g = 10 m/s²)",
        ),
      },
      { // 3: madencilik vagonu
        text: T(
          "Bir madendeki cevher yüklü {m} kg kütleli vagon, eğimli bir rayın alt ucundan {v0} m/s süratle geçerken zincirli çekme sistemi vagonu raya paralel, {F} N büyüklüğünde sabit bir kuvvetle yukarı doğru çekmeye başlıyor. Vagon ray boyunca {d} m ilerlediğinde alt uca göre {h} m yükselmiş oluyor. Sürtünme ve hava direnci önemsenmediğine göre vagon bu noktada kaç m/s süratle hareket eder? (g = 10 m/s²)",
          "An ore-laden wagon of mass {m} kg in a mine passes the bottom of an inclined track at {v0} m/s, and a chain haulage system starts pulling it up the track with a constant force of {F} N parallel to the track. When the wagon has moved {d} m along the track it is {h} m above the bottom. Ignoring friction and air resistance, what is the wagon's speed at this point, in m/s? (g = 10 m/s²)",
          "Ein erzbeladener Wagen von {m} kg in einem Bergwerk passiert das untere Ende einer geneigten Strecke mit {v0} m/s, und ein Kettenzug beginnt, ihn mit einer konstanten Kraft von {F} N parallel zur Strecke nach oben zu ziehen. Nach {d} m Weg entlang der Strecke befindet er sich {h} m über dem unteren Ende. Wie groß ist seine Geschwindigkeit an dieser Stelle in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden? (g = 10 m/s²)",
        ),
      },
      { // 4: kargo rampası
        text: T(
          "Bir kargo depo bandındaki {m} kg kütleli yüklü araba, eğimli bir rampanın alt ucundan {v0} m/s süratle geçerken rampadaki motorlu itici ünite arabayı rampaya paralel, {F} N büyüklüğünde sabit bir kuvvetle yukarı doğru itmeye başlıyor. Araba rampa boyunca {d} m ilerlediğinde alt uca göre {h} m yükselmiş oluyor. Sürtünme ve hava direnci önemsenmediğine göre araba bu noktada kaç m/s süratle hareket eder? (g = 10 m/s²)",
          "A loaded cart of mass {m} kg on a cargo-depot line passes the bottom of an inclined ramp at {v0} m/s, and a motorised pusher unit on the ramp starts pushing it up the ramp with a constant force of {F} N parallel to the ramp. When the cart has moved {d} m along the ramp it is {h} m above the bottom. Ignoring friction and air resistance, what is the cart's speed at this point, in m/s? (g = 10 m/s²)",
          "Ein beladener Wagen von {m} kg auf einer Frachtlagerstrecke passiert das untere Ende einer geneigten Rampe mit {v0} m/s, und ein motorisierter Schieber an der Rampe beginnt, ihn mit einer konstanten Kraft von {F} N parallel zur Rampe nach oben zu schieben. Nach {d} m Weg entlang der Rampe befindet er sich {h} m über dem unteren Ende. Wie groß ist seine Geschwindigkeit an dieser Stelle in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden? (g = 10 m/s²)",
        ),
      },
      { // 5: test arabası
        text: T(
          "Bir laboratuvardaki {m} kg kütleli deney arabası, eğimli bir rayın alt ucundan {v0} m/s süratle geçerken raydaki motor sistemi arabayı raya paralel, {F} N büyüklüğünde sabit bir kuvvetle yukarı doğru itmeye başlıyor. Araba ray boyunca {d} m ilerlediğinde alt uca göre {h} m yükselmiş oluyor. Sürtünme ve hava direnci önemsenmediğine göre araba bu noktada kaç m/s süratle hareket eder? (g = 10 m/s²)",
          "A {m} kg test cart in a laboratory passes the bottom of an inclined track at {v0} m/s, and a motor system on the track starts pushing it up the track with a constant force of {F} N parallel to the track. When the cart has moved {d} m along the track it is {h} m above the bottom. Ignoring friction and air resistance, what is the cart's speed at this point, in m/s? (g = 10 m/s²)",
          "Ein Versuchswagen von {m} kg in einem Labor passiert das untere Ende einer geneigten Schiene mit {v0} m/s, und ein Motorsystem an der Schiene beginnt, ihn mit einer konstanten Kraft von {F} N parallel zur Schiene nach oben zu schieben. Nach {d} m Weg entlang der Schiene befindet er sich {h} m über dem unteren Ende. Wie groß ist seine Geschwindigkeit an dieser Stelle in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden? (g = 10 m/s²)",
        ),
      },
    ],
  });

  // ---------- 2) Güç–zaman grafiğinden go-kartın sürati (şekilli) ----------
  // Güç–zaman grafiği şekli: üstte kurgunun nesnesi (simge büyütülmüş, ad), altta P–t grafiği. o = {ad, su}
  const gucSekil = (o) => (v, f) => {
    const s = f.svg(330, 250);
    s.add(o.su ? f.rect(10, 56, 310, 8, "liq") + f.line(10, 56, 320, 56, "liq-edge") : f.line(10, 56, 320, 56), f.simgeBuyuk(o.ad, 60, 35), f.arrow(96, 36, 150, 36, "acc"),
      f.graph({
        x: 60, y: 84, w: 215, h: 140, xmax: v.t3 * 1.12, ymax: v.P0 * 1.3,
        xticks: [v.t1, v.t2, v.t3], yticks: [v.P0], fx: (x) => f.n(x), fy: (y) => f.n(y),
        xLabel: f.t({ tr: "t (s)", en: "t (s)", de: "t (s)" }), yLabel: "P (kW)",
        pts: [[0, 0], [v.t1, v.P0], [v.t2, v.P0], [v.t3, 0]],
      }));
    return s;
  };
  add({
    id: "fiz10-guc-zaman-grafik-hiz", level: 3,
    vars: {
      m: { values: [120, 125, 140, 150, 160, 175, 180, 200, 210, 225, 240, 250] },
      P0: { values: [1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 7.5, 8, 9, 10] },
      t1: { values: [1, 2, 3, 4] },
      t2: { min: 2, max: 12 },
      c: { min: 1, max: 4 },
      t3: "t2 + c",                           // t2'den sonra güç doğrusal azalarak t3'te sıfır olur
      W: "1000 * P0 * (t1 / 2 + t2 - t1 + c / 2)",   // grafiğin altındaki alan: üçgen + dikdörtgen + üçgen (J)
      v: "sqrt(2 * W / m)",
      d1: "sqrt(W / m)",                      // ½ · m · v² yerine m · v² yazıldı
      d2: "sqrt(2000 * P0 * t3 / m)",         // alan P0 · t3 dikdörtgeni sanıldı
      d3: "sqrt(2000 * P0 * (t2 - t1) / m)",  // yalnız sabit güç bölgesi alındı
      d4: "sqrt(2000 * P0 * (t2 - t1 / 2) / m)",   // azalan güç evresi yok sayıldı
    },
    where: ["t2 > t1", "v == round(v)", "v >= 4", "v <= 20", ...distinct(["v", "d1", "d2", "d3", "d4"], 0)],
    answer: "v", decimals: 0, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Sürücüsüyle birlikte kütlesi {m} kg olan elektrikli bir go-kart, düz ve yatay bir pistte durgun hâlden harekete başlıyor. Motorun go-karta aktardığı gücün zamana bağlı grafiği şekildeki gibidir. Sürtünme ve hava direnci önemsenmediğine göre go-kartın t = {t3} s anındaki sürati kaç m/s'dir?",
      "An electric go-kart, whose mass together with the driver is {m} kg, starts from rest on a straight, level track. The graph shows the power delivered by the motor to the kart as a function of time. Ignoring friction and air resistance, what is the speed of the kart at t = {t3} s, in m/s?",
      "Ein elektrisches Gokart, das zusammen mit dem Fahrer die Masse {m} kg hat, fährt auf einer geraden, waagerechten Bahn aus dem Stand los. Das Diagramm zeigt die vom Motor auf das Gokart übertragene Leistung in Abhängigkeit von der Zeit. Wie schnell ist das Gokart zum Zeitpunkt t = {t3} s in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden?",
    ),
    figure: gucSekil({ ad: "car" }),
    // Kurgular: aynı model (grafik altı alan W = ∫P dt = ΔE_k); farklı araç. Grafik ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(330, 210);
        s.add(f.graph({
          x: 60, y: 30, w: 215, h: 140, xmax: v.t3 * 1.12, ymax: v.P0 * 1.3,
          xticks: [v.t1, v.t2, v.t3], yticks: [v.P0], fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: f.t({ tr: "t (s)", en: "t (s)", de: "t (s)" }), yLabel: "P (kW)",
          pts: [[0, 0], [v.t1, v.P0], [v.t2, v.P0], [v.t3, 0]],
        }));
        return s;
      },
    },
    scenarios: [
      {}, // 1: ana şablon
      { // 2: elektrikli scooter
        figure: gucSekil({ ad: "scooter" }),
        text: T(
          "Sürücüsüyle birlikte kütlesi {m} kg olan elektrikli bir scooter, düz ve yatay bir yolda durgun hâlden harekete başlıyor. Motorun scooter'a aktardığı gücün zamana bağlı grafiği şekildeki gibidir. Sürtünme ve hava direnci önemsenmediğine göre scooter'ın t = {t3} s anındaki sürati kaç m/s'dir?",
          "An electric scooter with its rider, of total mass {m} kg, starts from rest on a straight horizontal road. The graph of the power delivered by the motor against time is shown. Ignoring friction and air resistance, what is the scooter's speed at t = {t3} s, in m/s?",
          "Ein Elektroroller samt Fahrer mit der Gesamtmasse {m} kg startet aus der Ruhe auf einer geraden waagerechten Straße. Das Diagramm der vom Motor abgegebenen Leistung in Abhängigkeit von der Zeit ist abgebildet. Wie groß ist die Geschwindigkeit des Rollers zum Zeitpunkt t = {t3} s in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden?",
        ),
      },
      { // 3: elektrikli kayık/tekne
        figure: gucSekil({ ad: "boat", su: true }),
        text: T(
          "Yolcularıyla birlikte kütlesi {m} kg olan elektrikli bir tekne, durgun suda durgun hâlden harekete başlıyor. Motorun tekneye aktardığı gücün zamana bağlı grafiği şekildeki gibidir. Sürtünme ve su direnci önemsenmediğine göre teknenin t = {t3} s anındaki sürati kaç m/s'dir?",
          "An electric boat with its passengers, of total mass {m} kg, starts from rest on calm water. The graph of the power delivered by the motor against time is shown. Ignoring friction and water resistance, what is the boat's speed at t = {t3} s, in m/s?",
          "Ein Elektroboot samt Passagieren mit der Gesamtmasse {m} kg startet aus der Ruhe auf ruhigem Wasser. Das Diagramm der vom Motor abgegebenen Leistung in Abhängigkeit von der Zeit ist abgebildet. Wie groß ist die Geschwindigkeit des Bootes zum Zeitpunkt t = {t3} s in m/s, wenn Reibung und Wasserwiderstand vernachlässigt werden?",
        ),
      },
      { // 4: robot araç
        figure: gucSekil({ ad: "robot" }),
        text: T(
          "Yüküyle birlikte kütlesi {m} kg olan bir depo robotu, düz ve yatay bir zeminde durgun hâlden harekete başlıyor. Motorun robota aktardığı gücün zamana bağlı grafiği şekildeki gibidir. Sürtünme ve hava direnci önemsenmediğine göre robotun t = {t3} s anındaki sürati kaç m/s'dir?",
          "A warehouse robot with its load, of total mass {m} kg, starts from rest on a flat horizontal floor. The graph of the power delivered by the motor against time is shown. Ignoring friction and air resistance, what is the robot's speed at t = {t3} s, in m/s?",
          "Ein Lagerroboter samt Ladung mit der Gesamtmasse {m} kg startet aus der Ruhe auf einem ebenen waagerechten Boden. Das Diagramm der vom Motor abgegebenen Leistung in Abhängigkeit von der Zeit ist abgebildet. Wie groß ist die Geschwindigkeit des Roboters zum Zeitpunkt t = {t3} s in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden?",
        ),
      },
      { // 5: elektrikli tren modeli
        figure: gucSekil({ ad: "train" }),
        text: T(
          "Kütlesi {m} kg olan bir elektrikli demiryolu modeli, düz ve yatay bir rayda durgun hâlden harekete başlıyor. Motorun trene aktardığı gücün zamana bağlı grafiği şekildeki gibidir. Sürtünme ve hava direnci önemsenmediğine göre trenin t = {t3} s anındaki sürati kaç m/s'dir?",
          "An electric model railway train of mass {m} kg starts from rest on a straight horizontal track. The graph of the power delivered by the motor against time is shown. Ignoring friction and air resistance, what is the train's speed at t = {t3} s, in m/s?",
          "Eine elektrische Modellbahn der Masse {m} kg startet aus der Ruhe auf einem geraden waagerechten Gleis. Das Diagramm der vom Motor abgegebenen Leistung in Abhängigkeit von der Zeit ist abgebildet. Wie groß ist die Geschwindigkeit der Bahn zum Zeitpunkt t = {t3} s in m/s, wenn Reibung und Luftwiderstand vernachlässigt werden?",
        ),
      },
    ],
  });

  // ---------- 3) Farklı biçimli kaydıraklar: yol ve kütle bağımsızlığı (yargı, şekilli) ----------
  // Her soruda üç yargı yuvası; her yuva 4 yargıdan birini (a1, a2, a3) seçer, çoğunda doğru/yanlış
  // sürümü (s1, s2, s3) vardır → 21 farklı yargı kalıbı.
  // Hedeflenen yanılgılar: "ağır cisim daha hızlı iner" (sürati m·h ile karşılaştırmak) ve
  // "yol uzun/kıvrımlıysa sürat değişir". y1–y3 bu yanılgıyla verilecek cevaplardır; where: doğru cevapla aynı olmasın.
  const chain = (k, xs) => `{if:${k} == 1|${xs[0]}|{if:${k} == 2|${xs[1]}|{if:${k} == 3|${xs[2]}|${xs[3]}}}}`;
  const chainT = (k, tr, en, de) => T(chain(k, tr), chain(k, en), chain(k, de));
  const H = [0.8, 1.8, 3.2, 5, 7.2];        // √(2gh) = 4, 6, 8, 10, 12 m/s
  const Lv = [4, 6, 8, 10, 12];
  const Mv = [1, 2, 3, 4, 5, 6];
  // Kaydırak/rampa şekli: üç farklı yol, her birinde K, L, M. o = {mark: dot|ring|sled|cart|box, zem, su, kalin}
  const kaydirakSekil = (o) => (v, f) => {
    const s = f.svg(340, 222), base = 185, u = 120 / 7.2;
    const mk = (cx, cy) => {
      if (o.mark === "ring") return f.circle(cx, cy, 7) + f.circle(cx, cy, 3);
      if (o.mark === "sled") return f.rect(cx - 8, cy - 5, 16, 7, "obj", 1) + f.path(`M${cx + 11},${cy + 1} Q${cx + 11},${cy + 5} ${cx + 6},${cy + 5} L${cx - 9},${cy + 5}`);
      if (o.mark === "cart") return f.rect(cx - 8, cy - 6, 16, 8, "obj", 1) + f.circle(cx - 4, cy + 4, 2.5) + f.circle(cx + 4, cy + 4, 2.5);
      if (o.mark === "box") return f.rect(cx - 7, cy - 7, 14, 14);
      return f.circle(cx, cy, 6.5);
    };
    s.add(f.zemin(o.zem || "plain", 8, 332, base));
    const tracks = [["K", 18, v.hK, v.mK, v.lK, 0], ["L", 123, v.hL, v.mL, v.lL, 1], ["M", 228, v.hM, v.mM, v.lM, 2]];
    for (const [n, x0, h, m, l, kind] of tracks) {
      const xs = x0 + 36, ys = base - h * u, Hh = base - ys, xe = x0 + 98;
      const pts = kind === 0 ? [[xs, ys], [xe, base]] : kind === 1 ? [[xs, ys], [xs + 7, ys + 0.55 * Hh], [xs + 24, ys + 0.88 * Hh], [xe, base]]
        : [[xs, ys], [xs + 22, ys + 0.12 * Hh], [xs + 36, ys + 0.6 * Hh], [xs + 52, ys + 0.8 * Hh], [xe, base]];
      const draw = (p, cls) => (kind === 0 ? f.line(p[0][0], p[0][1], p[1][0], p[1][1], cls) : f.curve(p, cls));
      s.add(
        o.su ? draw(pts.map(([a, b]) => [a, b + 4]), "liq-edge") : "",
        draw(pts, o.kalin ? "ln thick" : "track"), f.line(xs, ys, xs, base, "thin"),
        f.dimV(x0 + 28, ys, base, ""),
        f.text(x0 + 20, Math.min((ys + base) / 2, base - 16), f.n(h) + " m", { cls: "mut", a: "end", halo: true }),
        mk(xs + 6, ys - 7), f.text(xs + 6, ys - 22, n + " (" + f.n(m) + " kg)", { halo: true }),
        f.text(x0 + 67, base + 22, "ℓ = " + f.n(l) + " m", { cls: "mut" }),
      );
    }
    return s;
  };
  add({
    id: "fiz10-enerji-kaydirak-yargi", level: 2,
    vars: {
      hK: { values: H }, hL: { values: H }, hX: { values: H },
      e: { values: [0, 1] },
      hM: "if(e, hL, hX)",                  // yarı yarıya L ile aynı yükseklik
      mK: { values: Mv }, mL: { values: Mv }, mM: { values: Mv },
      lK: { values: Lv }, lL: { values: Lv }, lM: { values: Lv },
      vK: "sqrt(20 * hK)", vL: "sqrt(20 * hL)", vM: "sqrt(20 * hM)", vW: "vM + 2",
      EK: "mK * hK", EL: "mL * hL", EM: "mM * hM",
      hmax: "max(hK, max(hL, hM))", nh: "(hK == hmax) + (hL == hmax) + (hM == hmax)",
      lmax: "max(lK, max(lL, lM))", nl: "(lK == lmax) + (lL == lmax) + (lM == lmax)",
      mmax: "max(mK, max(mL, mM))", nm: "(mK == mmax) + (mL == mmax) + (mM == mmax)",
      Emax: "max(EK, max(EL, EM))", nE: "(EK == Emax) + (EL == Emax) + (EM == Emax)",
      hl: "if(lK == lmax, hK, if(lL == lmax, hL, hM))",     // en uzun kaydıraktaki cismin yüksekliği
      hm: "if(mK == mmax, hK, if(mL == mmax, hL, hM))",     // en ağır cismin yüksekliği
      Eh: "if(hK == hmax, EK, if(hL == hmax, EL, EM))",     // en yüksekten bırakılanın enerjisi
      a1: { min: 1, max: 4 }, a2: { min: 1, max: 4 }, a3: { min: 1, max: 4 },
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      t1: "if(a1 == 1, if(s1, hK > hM, hK < hM), if(a1 == 2, if(s1, hK > hL, hK < hL), if(a1 == 3, hl == hmax, hm == hmax)))",
      t2: "if(a2 == 1, if(s2, EL > EK, EL < EK), if(a2 == 2, if(s2, EM > EK, EM < EK), if(a2 == 3, if(s2, EM > EL, EM < EL), Eh == Emax and nE == 1)))",
      t3: "if(a3 == 1, if(s3, hL == hM, hL != hM), s3)",
      // yanılgılı öğrenci: sürati m·h ile karşılaştırır, "en uzun/en ağır en hızlı" der, biçim ve kütle sürati değiştirir sanır
      y1: "if(a1 == 1, if(s1, EK > EM, EK < EM), if(a1 == 2, if(s1, EK > EL, EK < EL), 1))",
      y3: "if(a3 == 1, if(s3, EL == EM, EL != EM), if(a3 == 4, s3, 1 - s3))",
    },
    where: [
      "lK >= 1.25 * hK", "lL >= 1.25 * hL", "lM >= 1.25 * hM",
      "if(a1 == 1, hK != hM, 1)", "if(a1 == 2, hK != hL, 1)", "if(a1 == 3, nl == 1 and nh == 1, 1)", "if(a1 == 4, nm == 1 and nh == 1, 1)",
      "if(a2 == 1, EL != EK, 1)", "if(a2 == 2, EM != EK, 1)", "if(a2 == 3, EM != EL, 1)", "if(a2 == 4, nh == 1, 1)",
      "if(a3 == 1, mL != mM, 1)",
      "t1 != y1 or t3 != y3",
    ],
    statements: [
      {
        text: chainT("a1",
          ["K'nin yere ulaşma sürati M'ninkinden {if:s1|büyüktür|küçüktür}.", "K'nin yere ulaşma sürati L'ninkinden {if:s1|büyüktür|küçüktür}.",
            "Kaydırağı en uzun olan cisim yere en büyük süratle ulaşır.", "Kütlesi en büyük olan cisim yere en büyük süratle ulaşır."],
          ["K reaches the ground with a {if:s1|greater|smaller} speed than M.", "K reaches the ground with a {if:s1|greater|smaller} speed than L.",
            "The object on the longest slide reaches the ground with the greatest speed.", "The object with the greatest mass reaches the ground with the greatest speed."],
          ["K kommt mit einer {if:s1|größeren|kleineren} Geschwindigkeit am Boden an als M.", "K kommt mit einer {if:s1|größeren|kleineren} Geschwindigkeit am Boden an als L.",
            "Der Körper auf der längsten Rutsche kommt mit der größten Geschwindigkeit am Boden an.", "Der Körper mit der größten Masse kommt mit der größten Geschwindigkeit am Boden an."]),
        truth: "t1",
      },
      {
        text: chainT("a2",
          ["Yere ulaştıklarında L'nin kinetik enerjisi K'ninkinden {if:s2|büyüktür|küçüktür}.", "Yer çekimi kuvvetinin M üzerinde yaptığı iş, K üzerinde yaptığından {if:s2|büyüktür|küçüktür}.",
            "Yere ulaştıklarında M'nin kinetik enerjisi L'ninkinden {if:s2|büyüktür|küçüktür}.", "Yere ulaştığında kinetik enerjisi en büyük olan cisim, en yüksekten bırakılan cisimdir."],
          ["On reaching the ground, the kinetic energy of L is {if:s2|greater|smaller} than that of K.", "The work done by gravity on M is {if:s2|greater|smaller} than the work done on K.",
            "On reaching the ground, the kinetic energy of M is {if:s2|greater|smaller} than that of L.", "The object with the greatest kinetic energy at the ground is the one released from the greatest height."],
          ["Am Boden ist die kinetische Energie von L {if:s2|größer|kleiner} als die von K.", "Die Arbeit der Schwerkraft an M ist {if:s2|größer|kleiner} als die an K.",
            "Am Boden ist die kinetische Energie von M {if:s2|größer|kleiner} als die von L.", "Der Körper mit der größten kinetischen Energie am Boden ist der, der aus der größten Höhe losgelassen wurde."]),
        truth: "t2",
      },
      {
        text: chainT("a3",
          ["L ile M yere {if:s3|eşit|farklı} süratlerle ulaşır.",
            "K'nin kaydırağı, bırakılma yüksekliği aynı kalacak biçimde daha uzun ve kıvrımlı bir kaydırakla değiştirilseydi K'nin yere ulaşma sürati {if:s3|değişmezdi|azalırdı}.",
            "L'nin kütlesi iki katına çıkarılsaydı L'nin yere ulaşma sürati {if:s3|değişmezdi|iki katına çıkardı}.",
            "M yere {if:s3|{vM}|{vW}} m/s süratle ulaşır."],
          ["L and M reach the ground with {if:s3|equal|different} speeds.",
            "If K's slide were replaced by a longer, curvier slide with the same release height, K's speed at the ground would {if:s3|not change|decrease}.",
            "If L's mass were doubled, L's speed at the ground would {if:s3|not change|double}.",
            "M reaches the ground at {if:s3|{vM}|{vW}} m/s."],
          ["L und M kommen mit {if:s3|gleichen|verschiedenen} Geschwindigkeiten am Boden an.",
            "Würde die Rutsche von K durch eine längere, kurvigere Rutsche mit gleicher Starthöhe ersetzt, wäre die Geschwindigkeit von K am Boden {if:s3|unverändert|kleiner}.",
            "Würde die Masse von L verdoppelt, wäre die Geschwindigkeit von L am Boden {if:s3|unverändert|doppelt so groß}.",
            "M kommt mit {if:s3|{vM}|{vW}} m/s am Boden an."]),
        truth: "t3",
      },
    ],
    // yanılgılı öğrencinin cevabı (y1, y3 yukarıda) her zaman şıklarda olsun
    lures: [["y1", "t2", "y3"]],
    text: T(
      "Bir oyun parkındaki sürtünmesi önemsenmeyen ve biçimleri farklı üç kaydırağın tepesinden K, L ve M cisimleri ilk hızsız bırakılıyor. Cisimlerin kütleleri, bırakıldıkları noktaların yerden yükseklikleri ve kaydırakların uzunlukları (ℓ) şekilde verilmiştir; üç kaydırak da yer seviyesinde bitmektedir (g = 10 m/s²). Hava direnci önemsenmediğine göre,",
      "Objects K, L and M are released from rest at the tops of three differently shaped slides in a playground; friction on the slides is negligible. The masses of the objects, the heights of the release points above the ground and the lengths of the slides (ℓ) are shown in the figure; all three slides end at ground level (g = 10 m/s²). Ignoring air resistance,",
      "Auf einem Spielplatz werden die Körper K, L und M ohne Anfangsgeschwindigkeit oben auf drei unterschiedlich geformten Rutschen losgelassen; die Reibung auf den Rutschen ist vernachlässigbar. Die Massen der Körper, die Höhen der Startpunkte über dem Boden und die Längen der Rutschen (ℓ) sind in der Abbildung angegeben; alle drei Rutschen enden auf Bodenhöhe. Der Luftwiderstand wird vernachlässigt (g = 10 m/s²).",
    ),
    figure: kaydirakSekil({ mark: "dot" }),
    // Kurgular: aynı model (sürtünmesiz kaydırakta enerji korunumu, v = √(2gh)); farklı ortam. Şekil ve yargılar ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(340, 222);
        const base = 185, u = 120 / 7.2;
        s.add(f.ground(8, 332, base));
        const tracks = [["K", 18, v.hK, v.mK, v.lK, 0], ["L", 123, v.hL, v.mL, v.lL, 1], ["M", 228, v.hM, v.mM, v.lM, 2]];
        for (const [n, x0, h, m, l, kind] of tracks) {
          const xs = x0 + 36, ys = base - h * u, Hh = base - ys, xe = x0 + 98;
          let tr;
          if (kind === 0) tr = f.line(xs, ys, xe, base, "track");
          else if (kind === 1) tr = f.curve([[xs, ys], [xs + 7, ys + 0.55 * Hh], [xs + 24, ys + 0.88 * Hh], [xe, base]], "track");
          else tr = f.curve([[xs, ys], [xs + 22, ys + 0.12 * Hh], [xs + 36, ys + 0.6 * Hh], [xs + 52, ys + 0.8 * Hh], [xe, base]], "track");
          s.add(
            tr, f.line(xs, ys, xs, base, "thin"),
            f.dimV(x0 + 28, ys, base, ""),
            f.text(x0 + 20, Math.min((ys + base) / 2, base - 16), f.n(h) + " m", { cls: "mut", a: "end" }),
            f.circle(xs + 6, ys - 7, 6.5), f.text(xs + 6, ys - 22, n + " (" + f.n(m) + " kg)"),
            f.text(x0 + 67, base + 22, "ℓ = " + f.n(l) + " m", { cls: "mut" }),
          );
        }
        return s;
      },
    },
    scenarios: [
      {}, // 1: ana şablon
      { // 2: su parkı
        figure: kaydirakSekil({ mark: "ring", su: true }),
        text: T(
          "Su parkında K, L ve M cisimleri, sürtünmesi yok sayılan, farklı biçimli üç kaydırağın en üst noktalarından ilk hızsız kayıp gidiyor. Şekilde cisimlerin kütleleri, yerden yükseklikleri ve kaydırak uzunlukları (ℓ) görülüyor; kaydıraklar yerde son buluyor (g = 10 m/s²). Hava direnci yoktur. Bu duruma göre,",
          "At a water park K, L and M slide away from rest from the highest points of three differently shaped slides whose friction is ignored. The figure shows the masses, heights above the ground and slide lengths (ℓ); the slides end at ground level (g = 10 m/s²). There is no air resistance. For this situation,",
          "Im Wasserpark gleiten K, L und M aus der Ruhe von den höchsten Punkten dreier verschieden geformter Rutschen, deren Reibung vernachlässigt wird. Die Abbildung zeigt Massen, Höhen über dem Boden und Rutschenlängen (ℓ); die Rutschen enden auf Bodenhöhe (g = 10 m/s²). Es gibt keinen Luftwiderstand. Für diese Situation gilt:",
        ),
      },
      { // 3: kar kayağı
        figure: kaydirakSekil({ mark: "sled", zem: "kar" }),
        text: T(
          "Bir kayak merkezinde, üç farklı kar yamacı sürtünmesiz kabul ediliyor. Yamaçların zirvelerinden K, L ve M kızakları durgun hâlden harekete geçiyor. Kızakların kütleleri, zirve yükseklikleri ve yamaç boyları (ℓ) şekilde verilmiştir; yamaçlar vadi tabanında bitiyor (g = 10 m/s²; hava direnci yok). Bu durumda,",
          "At a ski resort three different snow slopes are taken as frictionless. Sleds K, L and M start from rest at the summits of the slopes. The masses, summit heights and slope lengths (ℓ) are given in the figure; the slopes end at the valley floor (g = 10 m/s²; no air resistance). In this case,",
          "In einem Skigebiet gelten drei verschiedene Schneehänge als reibungsfrei. Die Schlitten K, L und M starten aus der Ruhe an den Gipfeln der Hänge. Massen, Gipfelhöhen und Hanglängen (ℓ) stehen in der Abbildung; die Hänge enden am Talboden (g = 10 m/s²; kein Luftwiderstand). In diesem Fall gilt:",
        ),
      },
      { // 4: fen merkezi
        figure: kaydirakSekil({ mark: "cart" }),
        text: T(
          "Bilim merkezindeki deney düzeneğinde üç rampa var; sürtünme ihmal ediliyor ve rampaların biçimleri birbirinden farklı. K, L ve M cisimleri rampaların üst uçlarında dururken serbest bırakılıyor. Şekil, kütleleri, bırakma yüksekliklerini ve rampa uzunluklarını (ℓ) veriyor; rampalar masa düzeyinde bitiyor (g = 10 m/s²; hava direnci önemsiz). Buna göre,",
          "The science-centre set-up has three ramps of different shapes with friction neglected. Objects K, L and M are released from rest at the upper ends of the ramps. The figure gives the masses, release heights and ramp lengths (ℓ); the ramps end at table level (g = 10 m/s²; air resistance negligible). Therefore,",
          "Im Versuchsaufbau des Science Centers gibt es drei verschieden geformte Rampen, deren Reibung vernachlässigt wird. Die Körper K, L und M werden an den oberen Enden der Rampen aus der Ruhe losgelassen. Die Abbildung gibt Massen, Starthöhen und Rampenlängen (ℓ) an; die Rampen enden auf Tischhöhe (g = 10 m/s²; Luftwiderstand vernachlässigbar). Damit gilt:",
        ),
      },
      { // 5: fabrika oluğu
        figure: kaydirakSekil({ mark: "box", kalin: true }),
        text: T(
          "Bir fabrikada paketler, sürtünmesiz üç yükleme oluğundan sevk ediliyor: K, L ve M paketleri oluklar boyunca yukarıdan ilk hızsız bırakılıyor ve oluklar yükleme platformunda bitiyor. Oluk biçimleri farklıdır; paketlerin kütleleri, bırakma yükseklikleri ve oluk uzunlukları (ℓ) şekildedir (g = 10 m/s²; hava direnci yok). Buna göre,",
          "In a factory parcels are dispatched down three frictionless loading chutes: parcels K, L and M are released from rest at the top of the chutes, which end at the loading platform. The chutes have different shapes; the parcel masses, release heights and chute lengths (ℓ) are in the figure (g = 10 m/s²; no air resistance). Therefore,",
          "In einer Fabrik werden Pakete über drei reibungsfreie Ladeschurren befördert: Die Pakete K, L und M werden oben aus der Ruhe losgelassen, die Schurren enden an der Laderampe. Die Schurren sind verschieden geformt; Massen, Starthöhen und Schurrenlängen (ℓ) stehen in der Abbildung (g = 10 m/s²; kein Luftwiderstand). Damit gilt:",
        ),
      },
    ],
  });

  // ---------- 4) Farklı yönlerde atılan toplar: yere çarpma süratlerinin sıralanması ----------
  // v² = v0² + 2gh: sürat atış yönüne ve kütleye bağlı değildir.
  // Hedeflenen yanılgılar: yalnız yüksekliğe, yalnız atış süratine, toplam enerjiye (kütleye) ya da
  // atış yönüne (aşağı > yatay > yukarı) göre sıralamak. where: bunların hiçbiri doğru sırayı vermesin.
  // Atış tablosu şekli: üstte K, L, M nesneleri, altta tablo. o = {kind, zem, bina, dag, ad}
  const atisSekil = (o) => (v, f) => {
    const s = f.svg(340, 240), y = 56, D = (q) => (q === 1 ? "↑" : q === 2 ? "→" : "↓");
    s.add(f.zemin(o.zem || "plain", 5, 335, y));
    if (o.bina) s.add(f.rect(14, 8, 50, y - 8, "obj"), [1, 2, 3].map((i) => f.line(14, 8 + i * 12, 64, 8 + i * 12, "thin")).join(""));
    if (o.dag) s.add(f.polyline([[5, y], [60, 20], [95, 36], [150, 10], [210, y]], "thin"));
    ["K", "L", "M"].forEach((n, i) => s.add(f.nesne(o.kind, 120 + i * 70, y - 26, 26, 26, n)));
    s.add(o.ad ? f.text(335, 12, f.t(o.ad), { cls: "mut", a: "end" }) : "");
    s.add(f.table(5, 70, [156, 58, 58, 58], 32, [
      [f.t(o.col || { tr: "Top", en: "Ball", de: "Ball" }), "K", "L", "M"],
      [f.t({ tr: "Kütle (kg)", en: "Mass (kg)", de: "Masse (kg)" }), f.n(v.mK), f.n(v.mL), f.n(v.mM)],
      [f.t({ tr: "Yükseklik (m)", en: "Height (m)", de: "Höhe (m)" }), f.n(v.hK), f.n(v.hL), f.n(v.hM)],
      [f.t({ tr: "Atış sürati (m/s)", en: "Launch speed (m/s)", de: "Abwurfgeschw. (m/s)" }), f.n(v.uK), f.n(v.uL), f.n(v.uM)],
      [f.t({ tr: "Atış yönü", en: "Direction", de: "Richtung" }), D(v.yK), D(v.yL), D(v.yM)],
    ]));
    return s;
  };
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
    // yanılgı şıkları: yalnız yükseklik, yalnız atış sürati, toplam enerji (kütle), atış yönü (aşağı > yatay > yukarı)
    lures: [{ K: "hK", L: "hL", M: "hM" }, { K: "uK", L: "uL", M: "uM" }, { K: "EK", L: "EL", M: "EM" }, { K: "yK", L: "yL", M: "yM" }],
    symbol: "v",
    text: T(
      "K, L ve M topları yerden farklı yüksekliklerden, farklı süratlerle ve tablodaki yönlerde atılıyor. Topların kütleleri, atıldıkları yükseklikler, atış süratleri ve atış yönleri (↑ düşey yukarı, → yatay, ↓ düşey aşağı) tabloda verilmiştir. Hava direnci önemsenmediğine göre topların yere çarptıkları andaki süratleri v<sub>K</sub>, v<sub>L</sub> ve v<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²)",
      "Balls K, L and M are thrown from different heights above the ground, with different speeds and in the directions given in the table. The table lists the masses of the balls, the launch heights, the launch speeds and the launch directions (↑ vertically up, → horizontal, ↓ vertically down). Ignoring air resistance, how are the speeds v<sub>K</sub>, v<sub>L</sub> and v<sub>M</sub> of the balls at the moment they hit the ground related? (g = 10 m/s²)",
      "Die Bälle K, L und M werden aus verschiedenen Höhen über dem Boden mit verschiedenen Geschwindigkeiten in die in der Tabelle angegebenen Richtungen geworfen. Die Tabelle enthält die Massen der Bälle, die Abwurfhöhen, die Abwurfgeschwindigkeiten und die Wurfrichtungen (↑ senkrecht nach oben, → waagerecht, ↓ senkrecht nach unten). Wie verhalten sich die Geschwindigkeiten v<sub>K</sub>, v<sub>L</sub> und v<sub>M</sub> beim Aufprall auf den Boden, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)",
    ),
    figure: atisSekil({ kind: "ball" }),
    // Kurgular: aynı model (E korunumu, v² = u² + 2gh; yön önemsiz); farklı nesne ve ortam. Tablo ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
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
    },
    scenarios: [
      {}, // 1: ana şablon
      { // 2: balkondan atılan nesneler
        figure: atisSekil({ kind: "block", bina: true, ad: { tr: "bina", en: "building", de: "Gebäude" }, col: { tr: "Cisim", en: "Object", de: "Körper" } }),
        items: { K: "mK * qK", L: "mL * qL", M: "mM * qM" },
        lures: [{ K: "qK", L: "qL", M: "qM" }, { K: "mK", L: "mL", M: "mM" }, { K: "hK", L: "hL", M: "hM" }],
        symbol: "E",
        where: [
          differs((x) => `m${x} * q${x}`, (x) => `q${x}`),
          differs((x) => `m${x} * q${x}`, (x) => `m${x}`),
          differs((x) => `m${x} * q${x}`, (x) => `h${x}`),
        ],
        text: T(
          "K, L ve M cisimleri bir binanın farklı katlarından, tablodaki kütle, yükseklik, atış sürati ve yönle atılıyor (↑ düşey yukarı, → yatay, ↓ düşey aşağı). Hava direnci önemsenmediğine göre cisimlerin yere çarptıkları andaki kinetik enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²)",
          "Objects K, L and M are thrown from different floors of a building with the mass, height, launch speed and direction given in the table (↑ vertically up, → horizontal, ↓ vertically down). Ignoring air resistance, how are the kinetic energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> of the objects as they hit the ground related? (g = 10 m/s²)",
          "Die Körper K, L und M werden aus verschiedenen Stockwerken eines Gebäudes mit den in der Tabelle angegebenen Werten für Masse, Höhe, Abwurfgeschwindigkeit und Richtung geworfen (↑ senkrecht nach oben, → waagerecht, ↓ senkrecht nach unten). Wie verhalten sich die kinetischen Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub> der Körper beim Aufprall auf den Boden, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Yön önemsizdir: v² = u² + 2·g·h. Kinetik enerji E = ½·m·v² olduğundan kütle de sıralamayı etkiler.", "E<sub>K</sub> = ½ · {mK} · {qK} = {=0.5*EK} J, E<sub>L</sub> = ½ · {mL} · {qL} = {=0.5*EL} J, E<sub>M</sub> = ½ · {mM} · {qM} = {=0.5*EM} J."],
          en: ["Direction does not matter: v² = u² + 2·g·h. Since E = ½·m·v², the mass also affects the order.", "E<sub>K</sub> = ½ · {mK} · {qK} = {=0.5*EK} J, E<sub>L</sub> = ½ · {mL} · {qL} = {=0.5*EL} J, E<sub>M</sub> = ½ · {mM} · {qM} = {=0.5*EM} J."],
          de: ["Die Richtung spielt keine Rolle: v² = u² + 2·g·h. Wegen E = ½·m·v² beeinflusst auch die Masse die Reihenfolge.", "E<sub>K</sub> = ½ · {mK} · {qK} = {=0.5*EK} J, E<sub>L</sub> = ½ · {mL} · {qL} = {=0.5*EL} J, E<sub>M</sub> = ½ · {mM} · {qM} = {=0.5*EM} J."],
        },
      },
      { // 3: spor atışları
        figure: atisSekil({ kind: "shot", zem: "cimen", ad: { tr: "atletizm sahası", en: "athletics field", de: "Leichtathletikplatz" }, col: { tr: "Gülle", en: "Shot", de: "Kugel" } }),
        items: { K: "mK * hK", L: "mL * hL", M: "mM * hM" },
        lures: [{ K: "hK", L: "hL", M: "hM" }, { K: "mK", L: "mL", M: "mM" }, { K: "qK", L: "qL", M: "qM" }],
        symbol: "W",
        where: [
          differs((x) => `m${x} * h${x}`, (x) => `h${x}`),
          differs((x) => `m${x} * h${x}`, (x) => `m${x}`),
          differs((x) => `m${x} * h${x}`, (x) => `q${x}`),
        ],
        text: T(
          "K, L ve M gülleleri bir atletizm sahasında, tabloda verilen kütle, yükseklik, atış sürati ve yönle atılıyor (↑ düşey yukarı, → yatay, ↓ düşey aşağı). Güllelerin atıldıkları yerden yere inene kadar ağırlık kuvvetinin yaptığı işler W<sub>K</sub>, W<sub>L</sub> ve W<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²; hava direnci önemsizdir)",
          "Shot puts K, L and M are thrown on an athletics field with the mass, height, launch speed and direction given in the table (↑ vertically up, → horizontal, ↓ vertically down). How are the works W<sub>K</sub>, W<sub>L</sub> and W<sub>M</sub> done by the weight force from the launch point to the ground related? (g = 10 m/s²; ignore air resistance)",
          "Die Kugeln K, L und M werden auf einem Leichtathletikplatz mit den in der Tabelle angegebenen Werten für Masse, Höhe, Abstoßgeschwindigkeit und Richtung gestoßen (↑ senkrecht nach oben, → waagerecht, ↓ senkrecht nach unten). Wie verhalten sich die Arbeiten W<sub>K</sub>, W<sub>L</sub> und W<sub>M</sub> der Gewichtskraft vom Abstoßpunkt bis zum Boden? (g = 10 m/s²; Luftwiderstand vernachlässigbar)",
        ),
        steps: {
          tr: ["Ağırlık kuvveti korunumlu bir kuvvettir: iş yalnız yükseklik farkına bağlıdır, atış süratine ve yönüne bağlı değildir: W = m·g·h.", "W<sub>K</sub> = {mK} · 10 · {hK} = {=mK*10*hK} J, W<sub>L</sub> = {mL} · 10 · {hL} = {=mL*10*hL} J, W<sub>M</sub> = {mM} · 10 · {hM} = {=mM*10*hM} J."],
          en: ["The weight is a conservative force: the work depends only on the height difference, not on launch speed or direction: W = m·g·h.", "W<sub>K</sub> = {mK} · 10 · {hK} = {=mK*10*hK} J, W<sub>L</sub> = {mL} · 10 · {hL} = {=mL*10*hL} J, W<sub>M</sub> = {mM} · 10 · {hM} = {=mM*10*hM} J."],
          de: ["Die Gewichtskraft ist konservativ: die Arbeit hängt nur vom Höhenunterschied ab, nicht von Abwurfgeschwindigkeit oder -richtung: W = m·g·h.", "W<sub>K</sub> = {mK} · 10 · {hK} = {=mK*10*hK} J, W<sub>L</sub> = {mL} · 10 · {hL} = {=mL*10*hL} J, W<sub>M</sub> = {mM} · 10 · {hM} = {=mM*10*hM} J."],
        },
      },
      { // 4: çocuklar parkı topları
        figure: atisSekil({ kind: "ball", zem: "cimen", ad: { tr: "oyun parkı", en: "playground", de: "Spielplatz" } }),
        items: { K: "sqrt(qK) - uK", L: "sqrt(qL) - uL", M: "sqrt(qM) - uM" },
        lures: [{ K: "qK", L: "qL", M: "qM" }, { K: "hK", L: "hL", M: "hM" }],
        symbol: "Δv",
        where: [
          differs((x) => `sqrt(q${x}) - u${x}`, (x) => `q${x}`),
          differs((x) => `sqrt(q${x}) - u${x}`, (x) => `h${x}`),
        ],
        text: T(
          "K, L ve M topları bir oyun parkında, tablodaki kütle, yükseklik, atış sürati ve yönle atılıyor (↑ düşey yukarı, → yatay, ↓ düşey aşağı). Hava direnci önemsenmediğine göre her topun yere çarpma sürati ile atış sürati arasındaki fark Δv<sub>K</sub>, Δv<sub>L</sub> ve Δv<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²)",
          "Balls K, L and M are thrown in a playground with the mass, height, launch speed and direction given in the table (↑ vertically up, → horizontal, ↓ vertically down). Ignoring air resistance, how are the differences Δv<sub>K</sub>, Δv<sub>L</sub> and Δv<sub>M</sub> between each ball's ground-impact speed and its launch speed related? (g = 10 m/s²)",
          "Die Bälle K, L und M werden auf einem Spielplatz mit den in der Tabelle angegebenen Werten für Masse, Höhe, Abwurfgeschwindigkeit und Richtung geworfen (↑ senkrecht nach oben, → waagerecht, ↓ senkrecht nach unten). Wie verhalten sich die Unterschiede Δv<sub>K</sub>, Δv<sub>L</sub> und Δv<sub>M</sub> zwischen Aufprallgeschwindigkeit und Abwurfgeschwindigkeit, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Çarpma sürati v = √(u² + 2·g·h); Δv = v − u. Kütle ve yön önemsizdir.", "Δv<sub>K</sub> = √{qK} − {uK} = {=sqrt(qK)-uK:2} m/s, Δv<sub>L</sub> = √{qL} − {uL} = {=sqrt(qL)-uL:2} m/s, Δv<sub>M</sub> = √{qM} − {uM} = {=sqrt(qM)-uM:2} m/s."],
          en: ["Impact speed v = √(u² + 2·g·h); Δv = v − u. Mass and direction do not matter.", "Δv<sub>K</sub> = √{qK} − {uK} = {=sqrt(qK)-uK:2} m/s, Δv<sub>L</sub> = √{qL} − {uL} = {=sqrt(qL)-uL:2} m/s, Δv<sub>M</sub> = √{qM} − {uM} = {=sqrt(qM)-uM:2} m/s."],
          de: ["Aufprall: v = √(u² + 2·g·h); Δv = v − u. Masse und Richtung spielen keine Rolle.", "Δv<sub>K</sub> = √{qK} − {uK} = {=sqrt(qK)-uK:2} m/s, Δv<sub>L</sub> = √{qL} − {uL} = {=sqrt(qL)-uL:2} m/s, Δv<sub>M</sub> = √{qM} − {uM} = {=sqrt(qM)-uM:2} m/s."],
        },
      },
      { // 5: dağ yamacı taşları
        figure: atisSekil({ kind: "rock", dag: true, ad: { tr: "dağ yamacı", en: "mountain slope", de: "Berghang" }, col: { tr: "Taş", en: "Stone", de: "Stein" } }),
        items: { K: "mK * sqrt(qK)", L: "mL * sqrt(qL)", M: "mM * sqrt(qM)" },
        lures: [{ K: "sqrt(qK)", L: "sqrt(qL)", M: "sqrt(qM)" }, { K: "mK", L: "mL", M: "mM" }, { K: "EK", L: "EL", M: "EM" }],
        symbol: "p",
        where: [
          differs((x) => `m${x} * sqrt(q${x})`, (x) => `sqrt(q${x})`),
          differs((x) => `m${x} * sqrt(q${x})`, (x) => `m${x}`),
          differs((x) => `m${x} * sqrt(q${x})`, (x) => `E${x}`),
        ],
        text: T(
          "K, L ve M taşları bir dağ yamacından, tabloda verilen kütle, yükseklik (vadi tabanına göre), atış sürati ve yönle atılıyor (↑ düşey yukarı, → yatay, ↓ düşey aşağı). Hava direnci önemsenmediğine göre taşların vadi tabanına çarptıkları andaki momentumlarının büyüklükleri p<sub>K</sub>, p<sub>L</sub> ve p<sub>M</sub> arasındaki ilişki nedir? (g = 10 m/s²)",
          "Stones K, L and M are thrown from a mountainside with the mass, height (above the valley floor), launch speed and direction given in the table (↑ vertically up, → horizontal, ↓ vertically down). Ignoring air resistance, how are the magnitudes p<sub>K</sub>, p<sub>L</sub> and p<sub>M</sub> of the stones' momenta as they hit the valley floor related? (g = 10 m/s²)",
          "Die Steine K, L und M werden von einem Berghang mit den in der Tabelle angegebenen Werten für Masse, Höhe (über dem Talboden), Abwurfgeschwindigkeit und Richtung geworfen (↑ senkrecht nach oben, → waagerecht, ↓ senkrecht nach unten). Wie verhalten sich die Beträge p<sub>K</sub>, p<sub>L</sub> und p<sub>M</sub> der Impulse der Steine beim Aufprall auf den Talboden, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)",
        ),
        steps: {
          tr: ["Çarpma sürati v = √(u² + 2·g·h) yönden bağımsızdır; momentum büyüklüğü p = m·v.", "p<sub>K</sub> = {mK} · √{qK} = {=mK*sqrt(qK):2}, p<sub>L</sub> = {mL} · √{qL} = {=mL*sqrt(qL):2}, p<sub>M</sub> = {mM} · √{qM} = {=mM*sqrt(qM):2} kg·m/s."],
          en: ["The impact speed v = √(u² + 2·g·h) is independent of direction; the momentum magnitude is p = m·v.", "p<sub>K</sub> = {mK} · √{qK} = {=mK*sqrt(qK):2}, p<sub>L</sub> = {mL} · √{qL} = {=mL*sqrt(qL):2}, p<sub>M</sub> = {mM} · √{qM} = {=mM*sqrt(qM):2} kg·m/s."],
          de: ["Die Aufprallgeschwindigkeit v = √(u² + 2·g·h) hängt nicht von der Richtung ab; der Impulsbetrag ist p = m·v.", "p<sub>K</sub> = {mK} · √{qK} = {=mK*sqrt(qK):2}, p<sub>L</sub> = {mL} · √{qL} = {=mL*sqrt(qL):2}, p<sub>M</sub> = {mM} · √{qM} = {=mM*sqrt(qM):2} kg·m/s."],
        },
      },
    ],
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
    // Kurgular: aynı model (P = F·v, E_batarya/P süre, menzil); farklı kullanıcı ve ortam. Sorular ortak ('scooter').
    scenarios: [
      {}, // 1: ana şablon
      { // 2: e-bisiklet
        text: T(
          "Bataryasında {E} Wh kullanılabilir enerji bulunan bir e-bisiklet, düz ve yatay bir bisiklet yolunda sabit {v} m/s ({vk} km/sa) süratle gidiyor. Bu sırada motor e-bisiklete sürekli {P} W güç aktarıyor. (Motor ve bataryadaki kayıplar ihmal edilecektir.)",
          "An e-bike whose battery holds {E} Wh of usable energy travels along a straight, level cycle path at a constant {v} m/s ({vk} km/h). All the while the motor delivers a steady {P} W to the e-bike. (Neglect losses in the motor and battery.)",
          "Ein E-Bike, dessen Akku {E} Wh nutzbare Energie enthält, fährt auf einem geraden, ebenen Radweg mit konstant {v} m/s ({vk} km/h). Dabei führt der Motor dem E-Bike ständig {P} W zu. (Verluste in Motor und Akku sind zu vernachlässigen.)"
        ),
        parts: [{ text: T(
            "E-bisikletin hareketine karşı koyan toplam direnç kuvveti (sürtünme ve hava direnci) kaç N'dir?",
            "What is the total resistive force (friction and air resistance) opposing the motion of the e-bike, in N?",
            "Wie groß ist die gesamte bremsende Kraft (Reibung und Luftwiderstand) auf das E-Bike in N?") }, { text: T(
            "Batarya tam doluyken e-bisiklet bu süratle en çok kaç km yol alabilir?",
            "With a fully charged battery, how many kilometres at most can the e-bike travel at this speed?",
            "Wie viele Kilometer kann das E-Bike mit vollem Akku bei dieser Geschwindigkeit höchstens fahren?") }, { text: T(
            "E-bisiklet, motor yine {P} W güç aktarırken bir yokuşu sabit süratle çıkıyor. Yokuştaki sürati, düz yoldaki {v} m/s sürate göre nasıldır? (Direnç kuvveti değişmiyor.)",
            "The e-bike climbs a slope at constant speed while the motor still delivers {P} W. How does its speed on the slope compare with the {v} m/s on the level road? (The resistive force does not change.)",
            "Das E-Bike fährt mit konstanter Geschwindigkeit einen Hang hinauf, während der Motor weiterhin {P} W abgibt. Wie ist die Geschwindigkeit am Hang im Vergleich zu den {v} m/s auf ebener Strecke? (Die bremsende Kraft ändert sich nicht.)") }, { text: T(
            "Yokuş çıkarken motorun aktardığı enerjinin nerelere gittiğini açıklayınız. Aynı bataryayla yokuşlu bir yolda e-bisiklet için alınan yolun neden düz yoldakinden kısa olacağını iş ve enerji kavramlarıyla gerekçelendiriniz.",
            "Explain where the motor's energy goes while climbing the slope. Using work and energy, justify why the e-bike covers a shorter distance on a hilly road than on a level road with the same battery.",
            "Erkläre, wohin die Motorenergie beim Hinauffahren geht. Begründe mit Arbeit und Energie, warum das E-Bike mit demselben Akku auf hügeliger Strecke weniger weit kommt als auf ebener Strecke.") }],
      },
      { // 3: golf aracı
        text: T(
          "Bir golf sahasında, motoru sürekli {P} W güç veren elektrikli bir golf aracı düz ve yatay patikada sabit {v} m/s ({vk} km/sa) hızla ilerliyor. Aracın bataryasındaki kullanılabilir enerji {E} Wh'dir. Motor ve bataryadaki kayıpları önemsemeyiniz.",
          "On a golf course, an electric golf cart whose motor delivers a steady {P} W moves along a straight, level path at a constant {v} m/s ({vk} km/h). The usable energy in the cart's battery is {E} Wh. Ignore losses in the motor and battery.",
          "Auf einem Golfplatz fährt ein Elektro-Golfwagen, dessen Motor ständig {P} W abgibt, auf einem geraden, ebenen Weg mit konstant {v} m/s ({vk} km/h). Die nutzbare Energie im Akku des Wagens beträgt {E} Wh. Verluste in Motor und Akku sind zu vernachlässigen."
        ),
        parts: [{ text: T(
            "Golf aracının hareketine karşı koyan toplam direnç kuvveti (sürtünme ve hava direnci) kaç N'dir?",
            "What is the total resistive force (friction and air resistance) opposing the motion of the golf cart, in N?",
            "Wie groß ist die gesamte bremsende Kraft (Reibung und Luftwiderstand) auf den Golfwagen in N?") }, { text: T(
            "Batarya tam doluyken golf aracı bu süratle en çok kaç km yol alabilir?",
            "With a fully charged battery, how many kilometres at most can the golf cart travel at this speed?",
            "Wie viele Kilometer kann der Golfwagen mit vollem Akku bei dieser Geschwindigkeit höchstens fahren?") }, { text: T(
            "Golf aracı, motor yine {P} W güç aktarırken bir yokuşu sabit süratle çıkıyor. Yokuştaki sürati, düz yoldaki {v} m/s sürate göre nasıldır? (Direnç kuvveti değişmiyor.)",
            "The golf cart climbs a slope at constant speed while the motor still delivers {P} W. How does its speed on the slope compare with the {v} m/s on the level road? (The resistive force does not change.)",
            "Der Golfwagen fährt mit konstanter Geschwindigkeit einen Hang hinauf, während der Motor weiterhin {P} W abgibt. Wie ist die Geschwindigkeit am Hang im Vergleich zu den {v} m/s auf ebener Strecke? (Die bremsende Kraft ändert sich nicht.)") }, { text: T(
            "Yokuş çıkarken motorun aktardığı enerjinin nerelere gittiğini açıklayınız. Aynı bataryayla yokuşlu bir yolda golf aracı için alınan yolun neden düz yoldakinden kısa olacağını iş ve enerji kavramlarıyla gerekçelendiriniz.",
            "Explain where the motor's energy goes while climbing the slope. Using work and energy, justify why the golf cart covers a shorter distance on a hilly road than on a level road with the same battery.",
            "Erkläre, wohin die Motorenergie beim Hinauffahren geht. Begründe mit Arbeit und Energie, warum der Golfwagen mit demselben Akku auf hügeliger Strecke weniger weit kommt als auf ebener Strecke.") }],
      },
      { // 4: tuk-tuk
        text: T(
          "Bir tatil beldesinde elektrikli bir tuk-tuk, motorundan aldığı {P} W sabit güçle düz ve yatay sahil yolunda {v} m/s ({vk} km/sa) sabit süratle gidiyor. Şoför bataryanın {E} Wh'lik kullanılabilir enerjisi bitene kadar aynı süratle gitmeyi planlıyor. Kayıplar ihmal edilecektir.",
          "In a holiday resort an electric tuk-tuk drives along a straight, level coastal road at a steady {v} m/s ({vk} km/h) with a constant {P} W from its motor. The driver plans to keep this speed until the battery's {E} Wh of usable energy is used up. Neglect losses.",
          "In einem Ferienort fährt ein elektrisches Tuk-Tuk mit konstanten {P} W vom Motor auf einer geraden, ebenen Küstenstraße gleichmäßig mit {v} m/s ({vk} km/h). Der Fahrer will diese Geschwindigkeit halten, bis die {E} Wh nutzbare Energie des Akkus verbraucht sind. Verluste sind zu vernachlässigen."
        ),
        parts: [{ text: T(
            "Tuk-tuk'un hareketine karşı koyan toplam direnç kuvveti (sürtünme ve hava direnci) kaç N'dir?",
            "What is the total resistive force (friction and air resistance) opposing the motion of the tuk-tuk, in N?",
            "Wie groß ist die gesamte bremsende Kraft (Reibung und Luftwiderstand) auf das Tuk-Tuk in N?") }, { text: T(
            "Batarya tam doluyken tuk-tuk bu süratle en çok kaç km yol alabilir?",
            "With a fully charged battery, how many kilometres at most can the tuk-tuk travel at this speed?",
            "Wie viele Kilometer kann das Tuk-Tuk mit vollem Akku bei dieser Geschwindigkeit höchstens fahren?") }, { text: T(
            "Tuk-tuk, motor yine {P} W güç aktarırken bir yokuşu sabit süratle çıkıyor. Yokuştaki sürati, düz yoldaki {v} m/s sürate göre nasıldır? (Direnç kuvveti değişmiyor.)",
            "The tuk-tuk climbs a slope at constant speed while the motor still delivers {P} W. How does its speed on the slope compare with the {v} m/s on the level road? (The resistive force does not change.)",
            "Das Tuk-Tuk fährt mit konstanter Geschwindigkeit einen Hang hinauf, während der Motor weiterhin {P} W abgibt. Wie ist die Geschwindigkeit am Hang im Vergleich zu den {v} m/s auf ebener Strecke? (Die bremsende Kraft ändert sich nicht.)") }, { text: T(
            "Yokuş çıkarken motorun aktardığı enerjinin nerelere gittiğini açıklayınız. Aynı bataryayla yokuşlu bir yolda tuk-tuk için alınan yolun neden düz yoldakinden kısa olacağını iş ve enerji kavramlarıyla gerekçelendiriniz.",
            "Explain where the motor's energy goes while climbing the slope. Using work and energy, justify why the tuk-tuk covers a shorter distance on a hilly road than on a level road with the same battery.",
            "Erkläre, wohin die Motorenergie beim Hinauffahren geht. Begründe mit Arbeit und Energie, warum das Tuk-Tuk mit demselben Akku auf hügeliger Strecke weniger weit kommt als auf ebener Strecke.") }],
      },
      { // 5: kargo scooter'ı
        text: T(
          "Bir depoda yük taşıyan elektrikli kargo scooter'ı, düz ve yatay koridorda sabit {v} m/s ({vk} km/sa) süratle ilerliyor; motoru bu sırada sürekli {P} W güç harcıyor. Tam dolu bataryasının kullanılabilir enerjisi {E} Wh olarak verilmiştir. Motor ve bataryadaki kayıplar yoktur.",
          "An electric cargo scooter carrying loads in a warehouse moves along a straight, level aisle at a constant {v} m/s ({vk} km/h); its motor uses a steady {P} W meanwhile. The usable energy of its fully charged battery is given as {E} Wh. There are no losses in the motor or battery.",
          "Ein elektrischer Cargo-Scooter transportiert in einem Lager Lasten und fährt in einem geraden, ebenen Gang mit konstant {v} m/s ({vk} km/h); sein Motor nimmt dabei ständig {P} W auf. Die nutzbare Energie des vollen Akkus ist mit {E} Wh angegeben. Es gibt keine Verluste in Motor und Akku."
        ),
        parts: [{ text: T(
            "Kargo scooter'ının hareketine karşı koyan toplam direnç kuvveti (sürtünme ve hava direnci) kaç N'dir?",
            "What is the total resistive force (friction and air resistance) opposing the motion of the cargo scooter, in N?",
            "Wie groß ist die gesamte bremsende Kraft (Reibung und Luftwiderstand) auf den Cargo-Scooter in N?") }, { text: T(
            "Batarya tam doluyken kargo scooter'ı bu süratle en çok kaç km yol alabilir?",
            "With a fully charged battery, how many kilometres at most can the cargo scooter travel at this speed?",
            "Wie viele Kilometer kann der Cargo-Scooter mit vollem Akku bei dieser Geschwindigkeit höchstens fahren?") }, { text: T(
            "Kargo scooter'ı, motor yine {P} W güç aktarırken bir yokuşu sabit süratle çıkıyor. Yokuştaki sürati, düz yoldaki {v} m/s sürate göre nasıldır? (Direnç kuvveti değişmiyor.)",
            "The cargo scooter climbs a slope at constant speed while the motor still delivers {P} W. How does its speed on the slope compare with the {v} m/s on the level road? (The resistive force does not change.)",
            "Der Cargo-Scooter fährt mit konstanter Geschwindigkeit einen Hang hinauf, während der Motor weiterhin {P} W abgibt. Wie ist die Geschwindigkeit am Hang im Vergleich zu den {v} m/s auf ebener Strecke? (Die bremsende Kraft ändert sich nicht.)") }, { text: T(
            "Yokuş çıkarken motorun aktardığı enerjinin nerelere gittiğini açıklayınız. Aynı bataryayla yokuşlu bir yolda kargo scooter'ı için alınan yolun neden düz yoldakinden kısa olacağını iş ve enerji kavramlarıyla gerekçelendiriniz.",
            "Explain where the motor's energy goes while climbing the slope. Using work and energy, justify why the cargo scooter covers a shorter distance on a hilly road than on a level road with the same battery.",
            "Erkläre, wohin die Motorenergie beim Hinauffahren geht. Begründe mit Arbeit und Energie, warum der Cargo-Scooter mit demselben Akku auf hügeliger Strecke weniger weit kommt als auf ebener Strecke.") }],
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
        "0–{t1} s arası üçgen: ½ · {t1} · {P0} = {=P0*t1/2} kJ. {t1}–{t2} s arası dikdörtgen: {P0} · {=t2-t1} = {=P0*(t2-t1)} kJ. {t2}–{t3} s arası üçgen (güç azalıyor ama hâlâ pozitif, go-kart hızlanmaya devam eder): ½ · {c} · {P0} = {=P0*c/2} kJ.",
        "Toplam iş: W = {=P0*t1/2} + {=P0*(t2-t1)} + {=P0*c/2} = {=W/1000} kJ = {W} J.",
        "Sürtünme yok; işin tamamı kinetik enerjiye dönüşür: ½ · m · v² = W → v² = 2 · {W} / {m} = {=v*v}.",
        "v = {v} m/s. (Sık hatalar: alanı P<sub>0</sub> · t dikdörtgeni gibi okumak; yalnız sabit bölgeyi almak; azalan güç evresini yok saymak; ½'yi unutmak.)",
      ],
      en: [
        "Power is energy transferred per unit time; the area under the P–t graph gives the work done (energy delivered) by the motor. With P in kW the area comes out in kJ.",
        "Triangle from 0 to {t1} s: ½ · {t1} · {P0} = {=P0*t1/2} kJ. Rectangle from {t1} to {t2} s: {P0} · {=t2-t1} = {=P0*(t2-t1)} kJ. Triangle from {t2} to {t3} s (the power decreases but is still positive, so the kart keeps speeding up): ½ · {c} · {P0} = {=P0*c/2} kJ.",
        "Total work: W = {=P0*t1/2} + {=P0*(t2-t1)} + {=P0*c/2} = {=W/1000} kJ = {W} J.",
        "No friction, so all of the work becomes kinetic energy: ½ · m · v² = W → v² = 2 · {W} / {m} = {=v*v}.",
        "v = {v} m/s. (Common mistakes: reading the area as the rectangle P<sub>0</sub> · t; taking only the constant region; ignoring the phase of decreasing power; forgetting the ½.)",
      ],
      de: [
        "Leistung ist die pro Zeit übertragene Energie; die Fläche unter dem P-t-Graphen ist die vom Motor verrichtete Arbeit (übertragene Energie). Mit P in kW ergibt sich die Fläche in kJ.",
        "Dreieck von 0 bis {t1} s: ½ · {t1} · {P0} = {=P0*t1/2} kJ. Rechteck von {t1} bis {t2} s: {P0} · {=t2-t1} = {=P0*(t2-t1)} kJ. Dreieck von {t2} bis {t3} s (die Leistung nimmt ab, ist aber noch positiv, das Gokart wird weiter schneller): ½ · {c} · {P0} = {=P0*c/2} kJ.",
        "Gesamte Arbeit: W = {=P0*t1/2} + {=P0*(t2-t1)} + {=P0*c/2} = {=W/1000} kJ = {W} J.",
        "Keine Reibung, die gesamte Arbeit wird zu kinetischer Energie: ½ · m · v² = W → v² = 2 · {W} / {m} = {=v*v}.",
        "v = {v} m/s. (Häufige Fehler: die Fläche als Rechteck P<sub>0</sub> · t lesen; nur den konstanten Bereich nehmen; die Phase abnehmender Leistung weglassen; das ½ vergessen.)",
      ],
    },
    "fiz10-enerji-kaydirak-yargi": {
      tr: [
        "Sürtünme yoksa mekanik enerji korunur: m · g · h = ½ · m · v² → v = √(2 · g · h). Kütle sadeleşir; sürat kaydırağın biçimine ve uzunluğuna da bağlı değildir, yalnız düşülen yüksekliğe bağlıdır: v<sub>K</sub> = √(20 · {hK}) = {vK} m/s, v<sub>L</sub> = √(20 · {hL}) = {vL} m/s, v<sub>M</sub> = √(20 · {hM}) = {vM} m/s.",
        "I. " + chain("a1", ["v<sub>K</sub> = {vK} m/s, v<sub>M</sub> = {vM} m/s (kütleler önemsiz)", "v<sub>K</sub> = {vK} m/s, v<sub>L</sub> = {vL} m/s (kütleler önemsiz)",
          "Sürat kaydırağın uzunluğuna bağlı değildir; en uzun kaydıraktaki cisim {hl} m, en yüksekteki cisim {hmax} m yükseklikten bırakılmıştır", "Sürat kütleye bağlı değildir; en ağır cisim {hm} m, en yüksekteki cisim {hmax} m yükseklikten bırakılmıştır"]) + " → I. yargı {if:t1|doğru|yanlış}.",
        "II. Yere ulaşırken kinetik enerji m · g · h kadardır ve yer çekiminin yaptığı işe eşittir: E<sub>K</sub> = {mK} · 10 · {hK} = {=10*EK} J, E<sub>L</sub> = {mL} · 10 · {hL} = {=10*EL} J, E<sub>M</sub> = {mM} · 10 · {hM} = {=10*EM} J (kütle burada önemlidir) → II. yargı {if:t2|doğru|yanlış}.",
        "III. " + chain("a3", ["v<sub>L</sub> = {vL} m/s, v<sub>M</sub> = {vM} m/s; kütleler farklı olsa da sürat yalnız yüksekliğe bağlıdır", "Yükseklik aynı kaldıkça sürat √(2gh) değişmez; yolun biçimi ve uzunluğu önemsizdir",
          "v = √(2gh) bağıntısında kütle yoktur; kütle iki katına çıksa da sürat değişmez", "v<sub>M</sub> = √(2 · 10 · {hM}) = {vM} m/s"]) + " → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "Without friction, mechanical energy is conserved: m · g · h = ½ · m · v² → v = √(2 · g · h). The mass cancels; the speed does not depend on the shape or length of the slide either, only on the height dropped: v<sub>K</sub> = √(20 · {hK}) = {vK} m/s, v<sub>L</sub> = √(20 · {hL}) = {vL} m/s, v<sub>M</sub> = √(20 · {hM}) = {vM} m/s.",
        "I. " + chain("a1", ["v<sub>K</sub> = {vK} m/s, v<sub>M</sub> = {vM} m/s (masses do not matter)", "v<sub>K</sub> = {vK} m/s, v<sub>L</sub> = {vL} m/s (masses do not matter)",
          "The speed does not depend on the length of the slide; the object on the longest slide starts at {hl} m, the highest object at {hmax} m", "The speed does not depend on the mass; the heaviest object starts at {hm} m, the highest object at {hmax} m"]) + " → statement I is {if:t1|true|false}.",
        "II. At the ground the kinetic energy equals m · g · h, the work done by gravity: E<sub>K</sub> = {mK} · 10 · {hK} = {=10*EK} J, E<sub>L</sub> = {mL} · 10 · {hL} = {=10*EL} J, E<sub>M</sub> = {mM} · 10 · {hM} = {=10*EM} J (here the mass matters) → statement II is {if:t2|true|false}.",
        "III. " + chain("a3", ["v<sub>L</sub> = {vL} m/s, v<sub>M</sub> = {vM} m/s; even with different masses the speed depends only on the height", "As long as the height stays the same, the speed √(2gh) does not change; the shape and length of the path do not matter",
          "The mass does not appear in v = √(2gh); doubling the mass does not change the speed", "v<sub>M</sub> = √(2 · 10 · {hM}) = {vM} m/s"]) + " → statement III is {if:t3|true|false}.",
      ],
      de: [
        "Ohne Reibung bleibt die mechanische Energie erhalten: m · g · h = ½ · m · v² → v = √(2 · g · h). Die Masse kürzt sich; die Geschwindigkeit hängt auch nicht von Form oder Länge der Rutsche ab, nur von der Fallhöhe: v<sub>K</sub> = √(20 · {hK}) = {vK} m/s, v<sub>L</sub> = √(20 · {hL}) = {vL} m/s, v<sub>M</sub> = √(20 · {hM}) = {vM} m/s.",
        "I. " + chain("a1", ["v<sub>K</sub> = {vK} m/s, v<sub>M</sub> = {vM} m/s (die Massen spielen keine Rolle)", "v<sub>K</sub> = {vK} m/s, v<sub>L</sub> = {vL} m/s (die Massen spielen keine Rolle)",
          "Die Geschwindigkeit hängt nicht von der Länge der Rutsche ab; der Körper auf der längsten Rutsche startet in {hl} m, der höchste Körper in {hmax} m Höhe", "Die Geschwindigkeit hängt nicht von der Masse ab; der schwerste Körper startet in {hm} m, der höchste Körper in {hmax} m Höhe"]) + " → Aussage I ist {if:t1|richtig|falsch}.",
        "II. Am Boden ist die kinetische Energie gleich m · g · h, der Arbeit der Schwerkraft: E<sub>K</sub> = {mK} · 10 · {hK} = {=10*EK} J, E<sub>L</sub> = {mL} · 10 · {hL} = {=10*EL} J, E<sub>M</sub> = {mM} · 10 · {hM} = {=10*EM} J (hier zählt die Masse) → Aussage II ist {if:t2|richtig|falsch}.",
        "III. " + chain("a3", ["v<sub>L</sub> = {vL} m/s, v<sub>M</sub> = {vM} m/s; auch bei verschiedenen Massen hängt die Geschwindigkeit nur von der Höhe ab", "Solange die Höhe gleich bleibt, ändert sich die Geschwindigkeit √(2gh) nicht; Form und Länge des Weges spielen keine Rolle",
          "In v = √(2gh) kommt die Masse nicht vor; doppelte Masse ändert die Geschwindigkeit nicht", "v<sub>M</sub> = √(2 · 10 · {hM}) = {vM} m/s"]) + " → Aussage III ist {if:t3|richtig|falsch}.",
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
