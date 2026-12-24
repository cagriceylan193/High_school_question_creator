// FİZİK · İtme ve çizgisel momentum — çeşitlendirme şablonları (Maarif 2026, 12. sınıf Kuvvet ve
//   Hareket: FİZ.12.1.3 itme–momentum değişimi, FİZ.12.1.4 momentumun korunumu; eski programda 11. sınıf).
//   F–t grafiğinden hız (pozitif ve negatif alan), kafa kafaya kenetlenmede kinetik enerji kaybı,
//   dik açılı (iki boyutlu) kenetlenme yargıları, eşit kuvvetle durma sürelerinin sıralanması (p² = 2mE),
//   balistik sarkaç yazılı sorusu.
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında). g = 10 m/s².
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda (yuvarlanmış hâlde) hepsinin
// birbirinden ve doğru cevaptan farklı ve pozitif olmasını sağlar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "momentum", grade: 11, ...t });
  // ifadeler k ondalıkla yuvarlanınca hepsi farklı olsun (ikili koşullar)
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };

  // ---------- 1) F–t grafiğinden son sürat (pozitif yamuk + negatif dikdörtgen alan) ----------
  // İtme–zaman grafiği şekli: üstte kurgunun nesnesi (v0 ile doğuya), altta F–t grafiği. o = {kind, surf}
  const itmeSekil = (o) => (v, f) => {
    const s = f.svg(340, 285), y = 54, h = 34, w = 52, x = 30;
    s.add(f.zemin(o.surf, 10, 330, y), f.nesne(o.kind, x, y - h, w, h, f.$("m") + " kg"), f.arrow(x + w + 6, y - h / 2, x + w + 50, y - h / 2, "acc"),
      f.text(x + w + 56, y - h / 2, "v_0 = " + f.$("v0") + " m/s", { a: "start", halo: true }));
    s.add(f.graph({
      x: 60, y: 100, w: 215, h: 150, xmax: v.t4 + 1, ymin: -v.F2 - 10, ymax: v.F1 + 10,
      xticks: [v.t1, v.t2, v.t3, v.t4], yticks: [v.F1, -v.F2],
      fx: (t) => f.n(t), fy: (q) => f.n(q),
      xLabel: f.t({ tr: "t (s)", en: "t (s)", de: "t (s)" }), yLabel: "F (N)",
      pts: [[0, 0], [v.t1, v.F1], [v.t2, v.F1], [v.t3, 0], [v.t3, -v.F2], [v.t4, -v.F2], [v.t4, 0]],
    }));
    return s;
  };
  add({
    id: "fiz11-itme-ft-grafik-son-hiz", level: 2,
    vars: {
      m: { values: [2, 4, 5, 8] },
      v0: { values: [2, 3, 4, 5, 6] },
      F1: { values: [10, 20, 30, 40] },
      t1: { values: [1, 2] },
      c: { values: [1, 2, 3] },
      dn: { values: [1, 2] },
      F2: { values: [10, 20] },
      e: { values: [1, 2] },
      t2: "t1 + c", t3: "t2 + dn", t4: "t3 + e",
      Ip: "F1 * (t3 + c) / 2",              // yamuğun alanı (hareket yönünde itme)
      In: "F2 * e",                         // dikdörtgenin alanı (zıt yönde itme)
      v: "v0 + (Ip - In) / m",
      d1: "v0 + (Ip + In) / m",             // negatif alan da pozitif eklendi
      d2: "v0 + Ip / m",                    // negatif bölge yok sayıldı
      d3: "(Ip - In) / m",                  // ilk hız unutuldu (yalnız Δv)
      d4: "v0 + (F1 * t3 - In) / m",        // yamuk, F1 yüksekliğinde dikdörtgen gibi okundu
    },
    where: ["Ip > In", "v * 10 == round(v * 10)", "v <= 20", ...distinct(["v", "d1", "d2", "d3", "d4"], 1)],
    answer: "v", decimals: 1, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Sürtünmesiz yatay düzlemde {v0} m/s süratle doğu yönünde giden {m} kg kütleli bir cisme, t = 0 anından başlayarak doğu–batı doğrultusunda yatay bir F kuvveti uygulanıyor. Kuvvetin zamana bağlı grafiği şekildeki gibidir; pozitif değerler doğu yönünü gösterir. Buna göre cismin t = {t4} s anındaki sürati kaç m/s'dir?",
      "An object of mass {m} kg moves east at {v0} m/s on a frictionless horizontal surface. From t = 0 on, a horizontal force F along the east–west line acts on it. The force–time graph is shown; positive values point east. What is the speed of the object at t = {t4} s, in m/s?",
      "Ein Körper der Masse {m} kg bewegt sich auf einer reibungsfreien waagerechten Ebene mit {v0} m/s nach Osten. Ab t = 0 wirkt auf ihn eine waagerechte Kraft F in Ost-West-Richtung. Das Kraft-Zeit-Diagramm ist abgebildet; positive Werte zeigen nach Osten. Wie schnell ist der Körper zum Zeitpunkt t = {t4} s in m/s?",
    ),
    figure: itmeSekil({ kind: "block", surf: "plain" }),
    // Kurgular: aynı model (F–t grafiğinden itme, Δp = I, v = v₀ + I/m); farklı nesneler.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(340, 230);
        s.add(f.graph({
          x: 60, y: 30, w: 215, h: 165, xmax: v.t4 + 1, ymin: -v.F2 - 10, ymax: v.F1 + 10,
          xticks: [v.t1, v.t2, v.t3, v.t4], yticks: [v.F1, -v.F2],
          fx: (x) => f.n(x), fy: (y) => f.n(y),
          xLabel: f.t({ tr: "t (s)", en: "t (s)", de: "t (s)" }), yLabel: "F (N)",
          pts: [[0, 0], [v.t1, v.F1], [v.t2, v.F1], [v.t3, 0], [v.t3, -v.F2], [v.t4, -v.F2], [v.t4, 0]],
        }));
        return s;
      },
    },
    scenarios: [
      {}, // 1: yatay düzlemde cisim (ana şablon)
      { // 2: hava rayı arabası
        figure: itmeSekil({ kind: "cart", surf: "plain" }),
        text: T(
          "Hava rayındaki {m} kg kütleli bir araba doğuya doğru {v0} m/s ile hareket ederken sürtünme yoktur. Araba üzerine t = 0 anından sonra doğu–batı doğrultusunda yatay F kuvveti etki eder ve bu kuvvetin zamanla değişimi çizilmiştir (pozitif yön: doğu). Arabanın t = {t4} s anında sürati kaç m/s olur?",
          "A {m} kg cart on an air track, with no friction, travels east at {v0} m/s. After t = 0 a horizontal force F along east–west acts on it, and its variation with time is plotted (positive means east). What is the cart's speed at t = {t4} s, in m/s?",
          "Ein Wagen von {m} kg fährt reibungsfrei auf einer Luftkissenbahn mit {v0} m/s nach Osten. Nach t = 0 wirkt eine waagerechte Kraft F in Ost-West-Richtung, deren zeitlicher Verlauf aufgetragen ist (positiv bedeutet Osten). Wie groß ist die Geschwindigkeit des Wagens bei t = {t4} s in m/s?",
        ),
      },
      { // 3: buzda kızak
        figure: itmeSekil({ kind: "sled", surf: "buz" }),
        text: T(
          "Sürtünmesiz yatay buzda {v0} m/s süratle doğu yönünde kayan {m} kg kütleli bir kızağa, t = 0 anından başlayarak doğu–batı doğrultusunda yatay bir F kuvveti uygulanıyor. Kuvvetin zamana bağlı grafiği şekildeki gibidir; pozitif değerler doğu yönünü gösterir. Buna göre kızağın t = {t4} s anındaki sürati kaç m/s'dir?",
          "A sled of mass {m} kg slides east at {v0} m/s on frictionless horizontal ice. From t = 0 on, a horizontal force F along the east–west line acts on it. The force–time graph is shown; positive values point east. What is the speed of the sled at t = {t4} s, in m/s?",
          "Ein Schlitten der Masse {m} kg gleitet auf reibungsfreiem waagerechtem Eis mit {v0} m/s nach Osten. Ab t = 0 wirkt auf ihn eine waagerechte Kraft F in Ost-West-Richtung. Das Kraft-Zeit-Diagramm ist abgebildet; positive Werte zeigen nach Osten. Wie schnell ist der Schlitten zum Zeitpunkt t = {t4} s in m/s?",
        ),
      },
      { // 4: uzay aracı (sürtünmesiz ortam), kuvvet sensörü
        figure: itmeSekil({ kind: "robot", surf: "plain" }),
        text: T(
          "Sürtünmesiz sayılan yatay bir düzlemde {v0} m/s süratle doğu yönünde ilerleyen {m} kg kütleli bir robot araca, t = 0 anından başlayarak doğu–batı doğrultusunda yatay bir F itki kuvveti uygulanıyor. Kuvvetin zamana bağlı grafiği şekildeki gibidir; pozitif değerler doğu yönünü gösterir. Buna göre robotun t = {t4} s anındaki sürati kaç m/s'dir?",
          "A robot vehicle of mass {m} kg moves east at {v0} m/s on a horizontal surface, taken as frictionless. From t = 0 on, a horizontal thrust F along the east–west line acts on it. The force–time graph is shown; positive values point east. What is the speed of the robot at t = {t4} s, in m/s?",
          "Ein Roboterfahrzeug der Masse {m} kg fährt auf einer als reibungsfrei angenommenen waagerechten Ebene mit {v0} m/s nach Osten. Ab t = 0 wirkt auf es ein waagerechter Schub F in Ost-West-Richtung. Das Kraft-Zeit-Diagramm ist abgebildet; positive Werte zeigen nach Osten. Wie schnell ist das Robotfahrzeug zum Zeitpunkt t = {t4} s in m/s?",
        ),
      },
      { // 5: hokey diski
        figure: itmeSekil({ kind: "puck", surf: "buz" }),
        text: T(
          "Buz pistinde kayan bir diskin kütlesi {m} kg, doğuya doğru ilk sürati {v0} m/s'dir; sürtünme ihmal edilir. Disk, t = 0 anından itibaren yatay ve doğu–batı doğrultulu bir F kuvvetinin etkisindedir; F–t grafiği verilmiştir, doğu yönü pozitiftir. t = {t4} s anında diskin sürati kaç m/s'dir?",
          "A disc of mass {m} kg slides on an ice rink, initially moving east at {v0} m/s; friction is neglected. From t = 0 it is acted on by a horizontal east–west force F whose F–t graph is given, east being positive. What is the disc's speed at t = {t4} s, in m/s?",
          "Eine Scheibe der Masse {m} kg gleitet auf einer Eisbahn, anfangs mit {v0} m/s nach Osten; Reibung wird vernachlässigt. Ab t = 0 wirkt eine waagerechte Ost-West-Kraft F, deren F-t-Diagramm gegeben ist, Osten gilt als positiv. Wie groß ist die Geschwindigkeit der Scheibe bei t = {t4} s in m/s?",
        ),
      },
    ],
  });

  // ---------- 2) Kafa kafaya kenetlenme: kaybolan kinetik enerji (çok adımlı) ----------
  add({
    id: "fiz11-momentum-kenetlenme-enerji-kaybi", level: 3,
    vars: {
      m1: { values: [40, 45, 50, 55, 60, 65, 70, 75, 80, 90] },
      m2: { values: [40, 45, 50, 55, 60, 65, 70, 75, 80, 90] },
      v1: { values: [2, 2.5, 3, 3.5, 4, 5] },
      v2: { values: [1, 1.5, 2, 2.5, 3, 4] },
      p: "m1 * v1 - m2 * v2",               // doğu yönü pozitif; L batıya gidiyor
      E0: "0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2",
      Ef: "p * p / (2 * (m1 + m2))",
      dE: "E0 - Ef",
      d1: "E0 - (m1 * v1 + m2 * v2) ^ 2 / (2 * (m1 + m2))",   // yönler ihmal edildi (momentumlar toplandı)
      d2: "Ef",                                               // kayıp yerine son kinetik enerji verildi
      d3: "E0",                                               // kenetlenince duracakları sanıldı
      d4: "E0 - 0.5 * (m1 + m2) * ((v1 - v2) / 2) ^ 2",       // ortak hız, hızların ortalaması alındı
    },
    where: ["p != 0", "v1 != v2", "m1 != m2", "dE == round(dE)", "Ef >= 1", ...distinct(["dE", "d1", "d2", "d3", "d4"], 0)],
    answer: "dE", decimals: 0, unit: "J",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Buz pistinde aynı doğru üzerinde birbirine doğru kayan iki patenci çarpışınca birbirine tutunuyor ve birlikte hareket ediyor. Çarpışmadan önce {m1} kg kütleli K patencisi {v1} m/s süratle doğuya, {m2} kg kütleli L patencisi {v2} m/s süratle batıya gitmektedir. Buna göre çarpışmada patencilerin toplam kinetik enerjisinin kaç J'lük kısmı başka enerji türlerine (ısı, ses, şekil değiştirme) dönüşür? (Buzla sürtünme önemsizdir.)",
      "Two skaters gliding towards each other along the same line on an ice rink collide, hold on to each other and move on together. Before the collision skater K ({m1} kg) moves east at {v1} m/s and skater L ({m2} kg) moves west at {v2} m/s. How many joules of the skaters' total kinetic energy are converted into other forms (heat, sound, deformation) in the collision? (Friction with the ice is negligible.)",
      "Zwei Eisläufer gleiten auf derselben Geraden aufeinander zu, stoßen zusammen, halten sich aneinander fest und bewegen sich gemeinsam weiter. Vor dem Stoß fährt Läufer K ({m1} kg) mit {v1} m/s nach Osten und Läufer L ({m2} kg) mit {v2} m/s nach Westen. Wie viele Joule der gesamten kinetischen Energie werden beim Stoß in andere Energieformen (Wärme, Schall, Verformung) umgewandelt? (Reibung mit dem Eis ist vernachlässigbar.)",
    ),
    // Kurgular: aynı model (kenetlenen cisimlerde ΔE = E₀ − E_son, zıt yönlü momentum); farklı nesneler.
    scenarios: [
      {}, // 1: patenciler (ana şablon)
      { // 2: bumper arabaları
        text: T(
          "Eğlence parkındaki düz bir pistte aynı doğru üzerinde birbirine doğru giden iki araç çarpışınca kenetleniyor ve birlikte hareket ediyor. Çarpışmadan önce {m1} kg kütleli K aracı {v1} m/s süratle doğuya, {m2} kg kütleli L aracı {v2} m/s süratle batıya gitmektedir. Buna göre çarpışmada araçların toplam kinetik enerjisinin kaç J'lük kısmı başka enerji türlerine (ısı, ses, şekil değiştirme) dönüşür? (Pistle sürtünme önemsizdir.)",
          "On a straight amusement-park track, two cars moving toward each other on the same line lock together on colliding and move as one. Before the collision, car K ({m1} kg) travels east at {v1} m/s and car L ({m2} kg) travels west at {v2} m/s. How many joules of the cars' total kinetic energy are converted into other forms (heat, sound, deformation)? (Ignore friction with the track.)",
          "Auf einer geraden Vergnügungspark-Bahn fahren zwei Wagen auf derselben Geraden aufeinander zu, verhaken sich beim Zusammenstoß und bewegen sich gemeinsam weiter. Vor dem Stoß fährt der Wagen K ({m1} kg) mit {v1} m/s nach Osten und der Wagen L ({m2} kg) mit {v2} m/s nach Westen. Wie viel Joule der gesamten kinetischen Energie der Wagen werden in andere Energieformen (Wärme, Schall, Verformung) umgewandelt? (Reibung mit der Bahn vernachlässigen.)",
        ),
      },
      { // 3: hava rayı
        text: T(
          "Sürtünmesiz bir hava rayında aynı doğru üzerinde birbirine doğru giden iki araba çarpışınca tutunuyor ve birlikte hareket ediyor. Çarpışmadan önce {m1} kg kütleli K arabası {v1} m/s süratle doğuya, {m2} kg kütleli L arabası {v2} m/s süratle batıya gitmektedir. Buna göre çarpışmada arabaların toplam kinetik enerjisinin kaç J'lük kısmı başka enerji türlerine (ısı, ses, şekil değiştirme) dönüşür?",
          "On a frictionless air track, two carts moving toward each other on the same line stick together on colliding and move as one. Before the collision, cart K ({m1} kg) travels east at {v1} m/s and cart L ({m2} kg) travels west at {v2} m/s. How many joules of the carts' total kinetic energy are converted into other forms (heat, sound, deformation)?",
          "Auf einer reibungsfreien Luftkissenbahn fahren zwei Wagen auf derselben Geraden aufeinander zu, bleiben beim Zusammenstoß aneinander haften und bewegen sich gemeinsam weiter. Vor dem Stoß fährt der Wagen K ({m1} kg) mit {v1} m/s nach Osten und der Wagen L ({m2} kg) mit {v2} m/s nach Westen. Wie viel Joule der gesamten kinetischen Energie der Wagen werden in andere Energieformen (Wärme, Schall, Verformung) umgewandelt?",
        ),
      },
      { // 4: kil toplar
        text: T(
          "Sürtünmesiz yatay bir tezgâhta aynı doğru üzerinde birbirine doğru yuvarlanan iki kil topu çarpışınca birbirine yapışıyor ve birlikte hareket ediyor. Çarpışmadan önce {m1} kg kütleli K topu {v1} m/s süratle doğuya, {m2} kg kütleli L topu {v2} m/s süratle batıya gitmektedir. Buna göre çarpışmada topların toplam kinetik enerjisinin kaç J'lük kısmı başka enerji türlerine (ısı, ses, şekil değiştirme) dönüşür?",
          "On a frictionless horizontal bench, two clay balls rolling toward each other on the same line stick together on colliding and move as one. Before the collision, ball K ({m1} kg) travels east at {v1} m/s and ball L ({m2} kg) travels west at {v2} m/s. How many joules of the balls' total kinetic energy are converted into other forms (heat, sound, deformation)?",
          "Auf einer reibungsfreien waagerechten Werkbank rollen zwei Tonkugeln auf derselben Geraden aufeinander zu, bleiben beim Zusammenstoß aneinander haften und bewegen sich gemeinsam weiter. Vor dem Stoß rollt die Kugel K ({m1} kg) mit {v1} m/s nach Osten und die Kugel L ({m2} kg) mit {v2} m/s nach Westen. Wie viel Joule der gesamten kinetischen Energie der Kugeln werden in andere Energieformen (Wärme, Schall, Verformung) umgewandelt?",
        ),
      },
      { // 5: kızaklar
        text: T(
          "Donmuş bir gölde aynı doğru üzerinde birbirine doğru kayan iki kızak çarpışınca kenetleniyor ve birlikte hareket ediyor. Çarpışmadan önce {m1} kg kütleli K kızağı {v1} m/s süratle doğuya, {m2} kg kütleli L kızağı {v2} m/s süratle batıya gitmektedir. Buna göre çarpışmada kızakların toplam kinetik enerjisinin kaç J'lük kısmı başka enerji türlerine (ısı, ses, şekil değiştirme) dönüşür? (Buzla sürtünme önemsizdir.)",
          "On a frozen lake, two sleds sliding toward each other on the same line lock together on colliding and move as one. Before the collision, sled K ({m1} kg) travels east at {v1} m/s and sled L ({m2} kg) travels west at {v2} m/s. How many joules of the sleds' total kinetic energy are converted into other forms (heat, sound, deformation)? (Ignore friction with the ice.)",
          "Auf einem zugefrorenen See gleiten zwei Schlitten auf derselben Geraden aufeinander zu, verhaken sich beim Zusammenstoß und bewegen sich gemeinsam weiter. Vor dem Stoß fährt der Schlitten K ({m1} kg) mit {v1} m/s nach Osten und der Schlitten L ({m2} kg) mit {v2} m/s nach Westen. Wie viel Joule der gesamten kinetischen Energie der Schlitten werden in andere Energieformen (Wärme, Schall, Verformung) umgewandelt? (Reibung mit dem Eis vernachlässigen.)",
        ),
      },
    ],
  });

  // ---------- 3) Dik açılı kenetlenme (iki boyut): yargılar ----------
  // Maarif: _maarif.js'te FİZ.12.1.4 "Momentumun korunumunu veriye dayalı tahmin edebilme" boyut sınırı koymuyor (resmî PDF bu oturumda açılamadı) → _mufredat 12 bırakıldı.
  // (m1, v1, m2, v2) birlikte seçilir: momentumlar dik; ortak sürat V = √(p1² + p2²) / (m1 + m2) yarım tam sayı.
  const CRASH_ALL = [
    [800, 9, 1200, 8], [800, 7, 1200, 16], [800, 16, 1200, 8], [800, 18, 1600, 12], [800, 20, 1200, 10],
    [800, 9, 1600, 6], [800, 18, 2400, 8], [1000, 9, 1500, 8], [1000, 12, 1500, 6], [1000, 18, 1500, 16],
    [1000, 8, 1600, 12], [1000, 10, 1600, 15], [1000, 15, 2000, 18], [1000, 18, 2000, 12], [1200, 8, 800, 16],
    [1500, 16, 1000, 7], [1200, 10, 800, 20], [1200, 16, 800, 18], [1000, 8, 1000, 15], [1200, 15, 1200, 8],
    [1500, 8, 1000, 9], [1500, 16, 1000, 18], [1600, 12, 800, 18], [2000, 12, 1000, 18], [1600, 15, 1000, 10],
    [1000, 24, 2000, 9], [1200, 5, 1200, 12], [1600, 12, 1600, 5], [2400, 6, 800, 24], [1000, 10, 1000, 24],
  ];
  // Kurgunun nesnesine uygun sayılar: otomobil 1000–2000 kg; diğer kurgular kendi tablosunu kullanır.
  const CRASH = CRASH_ALL.filter((r) => r[0] >= 1000 && r[2] >= 1000 && r[0] <= 2000 && r[2] <= 2000);
  const crashTable = (ms, vs, n = 30) => {
    const all = [];
    for (const m1 of ms) for (const v1 of vs) for (const m2 of ms) for (const v2 of vs) if (Math.abs(m1 * v1 - m2 * v2) > 1e-9) all.push([m1, v1, m2, v2]);
    return Array.from({ length: n }, (_, i) => all[Math.floor((i * all.length) / n)]);
  };
  const TRUCK = crashTable([8000, 10000, 12000, 15000, 20000], [3, 4, 5, 6, 8]);   // liman kamyonları
  const BUMPER = crashTable([150, 180, 200, 250, 300], [1, 2, 3]);                  // sürücülü tampon arabaları
  const LOT = crashTable([1000, 1200, 1500, 1600, 2000], [2, 3, 4, 5, 6]);          // otopark hızları
  const AIR = crashTable([0.2, 0.3, 0.4, 0.5], [0.2, 0.3, 0.4, 0.5, 0.6]);          // hava masası kızakları
  const col = (rows, k) => `pick(q, ${rows.map((r) => r[k]).join(", ")})`;
  const crashVars = (rows) => ({
    q: { min: 1, max: rows.length },
    m1: col(rows, 0), v1: col(rows, 1), m2: col(rows, 2), v2: col(rows, 3),
    p1: "m1 * v1", p2: "m2 * v2",
    V: "sqrt(p1 * p1 + p2 * p2) / (m1 + m2)",
    Vw: "(p1 + p2) / (m1 + m2)",          // momentumlar skaler toplandı (yanılgı)
    s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] }, s4: { values: [0, 1] },
    t1: "s1",
    t2: "if(s2, p2 > p1, p2 < p1)",
    vX: "if(s3, v1, v2)",
    t3: "if(s4, V < vX, V > vX)",
  });
  const crashWhere = ["abs(p1 - p2) > 0.0001", "abs(V - v1) > 0.01", "abs(V - v2) > 0.01", "abs(V - round(Vw * 10) / 10) > 0.01", "t1 + t2 + t3 >= 1"];
  // Dik çarpışma şekli (kuşbakışı): kurgunun araç türü ve zemini. o: {arac: car|truck|bumper|trolley, yuzey: kavsak|liman|buz|otopark|hava, ad}
  const aracTop = (f, k, cx, cy, dir, L = 44, W = 26) => {
    const x = cx - L / 2, y = cy - W / 2; let g;
    if (k === "truck") g = f.rect(x, y, L * 0.64, W, "obj", 2) + f.rect(x + L * 0.68, y + 3, L * 0.32, W - 6, "obj", 3) + f.line(x + L * 0.82, y + 3, x + L * 0.82, y + W - 3, "thin");
    else if (k === "bumper") g = f.rect(x, y, L, W, "obj", 12) + f.poly([[x + L, cy - 5], [x + L + 5, cy], [x + L, cy + 5]]);
    else if (k === "trolley") g = f.rect(x + 4, y + 2, L - 8, W - 4, "obj", 8) + f.circle(cx, cy, 4, "thin") + f.line(x + L - 4, cy, x + L + 4, cy);
    else g = f.rect(x, y, L, W, "obj", 6) + f.poly([[x + L * 0.62, y + 2], [x + L * 0.82, y + 4], [x + L * 0.82, y + W - 4], [x + L * 0.62, y + W - 2]], "thin");
    return `<g transform="rotate(${dir === "N" ? -90 : 0} ${cx} ${cy})">${g}</g>`;
  };
  const carpismaSekil = (o) => (v, f) => {
    const s = f.svg(330, 200);
    const ox = 200, oy = 95, ad = f.t(o.ad);
    const kOlcek = Math.min(58 / v.v1, 42 / v.v2), kOk = f.dimHalo ? [v.v1 * kOlcek, v.v2 * kOlcek] : [54, 32]; // v2: hız okları süratle orantılı
    const east = f.t({ tr: "doğu", en: "east", de: "Osten" }), north = f.t({ tr: "kuzey", en: "north", de: "Norden" });
    let z = "", cap = null;
    if (o.yuzey === "kavsak") z = [[55, oy - 18, ox - 22, oy - 18], [ox + 22, oy - 18, 310, oy - 18], [55, oy + 18, ox - 22, oy + 18], [ox + 22, oy + 18, 310, oy + 18],
      [ox - 22, 56, ox - 22, oy - 18], [ox - 22, oy + 18, ox - 22, 196], [ox + 22, 56, ox + 22, oy - 18], [ox + 22, oy + 18, ox + 22, 196]].map((l) => f.line(...l, "thin")).join("");
    else if (o.yuzey === "liman") {
      z = f.rect(112, 4, 200, 16, "liq") + f.line(112, 20, 312, 20, "liq-edge");
      for (const [x, y, w, h] of [[124, 28, 52, 28], [226, 28, 76, 28], [104, 122, 72, 68]]) {
        z += f.rect(x, y, w, h, "liq2");
        for (let i = 1; i < Math.floor(w / 18); i++) z += f.line(x + i * 18, y, x + i * 18, y + h, "thin");
      }
      cap = [306, 12, "end"];
    } else if (o.yuzey === "buz") { z = f.rect(52, 52, 262, 144, "liq", 30) + f.rect(52, 52, 262, 144, "liq-edge", 30); cap = [306, 66, "end"]; }
    else if (o.yuzey === "otopark") {
      for (const [x, y, w, h] of [[226, 24, 76, 28], [104, 124, 72, 64], [126, 24, 50, 28]]) {
        for (let i = 0; i <= Math.floor(w / 14); i++) z += f.line(x + i * 14, y, x + i * 14, y + h, "thin");
      }
      cap = [306, 80, "end"];
    } else if (o.yuzey === "hava") {
      z = f.rect(52, 52, 262, 144, "obj", 4);
      for (let x = 72; x < 310; x += 30) for (const y of [70, 122, 176]) if (!(y === 70 && x < 190) && !(y === 176 && x > 200 && x < 290) && !(y === 70 && x > 280)) z += f.circle(x, y, 1, "thin");
      cap = [306, 66, "end"];
    }
    s.add(
      z,
      f.arrow(10, 40, 50, 40, "thin", 7), f.text(56, 40, east, { cls: "mut", a: "start" }),
      f.arrow(10, 40, 10, 8, "thin", 7), f.text(16, 10, north, { cls: "mut", a: "start" }),
      f.dashed(60, oy, 300, oy), f.dashed(ox, 56, ox, 190),
      aracTop(f, o.arac, 90, oy, "E"), f.text(o.arac === "car" || o.arac === "truck" ? 82 : f.dimHalo ? 80 : 90, oy, "K", { halo: true }), f.arrow(116, oy, 116 + kOk[0], oy, "acc", Math.min(9, kOk[0] * 0.5)),
      f.text(66, oy - 28, f.$("m1") + " kg, " + f.$("v1") + " m/s", { a: "start", halo: true }),
      aracTop(f, o.arac, ox, 170, "N"), f.text(ox, o.arac === "car" || o.arac === "truck" ? 178 : f.dimHalo ? 180 : 170, "L", { halo: true }), f.arrow(ox, 144, ox, 144 - kOk[1], "acc", Math.min(9, kOk[1] * 0.5)),
      f.text(ox + 30, 165, f.$("m2") + " kg", { a: "start", halo: true }), f.text(ox + 30, 183, f.$("v2") + " m/s", { a: "start", halo: true }),
      f.dot(ox, oy, 3.5), ad && cap ? f.text(cap[0], cap[1], ad, { cls: "mut", a: cap[2], halo: true }) : "",
    );
    return s;
  };
  add({
    id: "fiz11-momentum-dik-carpisma-yargi", level: 3,
    vars: crashVars(CRASH),
    where: crashWhere,
    statements: [
      {
        text: T("Çarpışmadan hemen sonra araçların ortak sürati {if:s1|{=V:2}|{=Vw:1}} m/s olur.",
          "Right after the collision the common speed of the cars is {if:s1|{=V:2}|{=Vw:1}} m/s.",
          "Direkt nach dem Stoß beträgt die gemeinsame Geschwindigkeit der Autos {if:s1|{=V:2}|{=Vw:1}} m/s."),
        truth: "t1",
      },
      {
        text: T("Kenetlenen araçlar, doğu yönüyle 45°'den {if:s2|büyük|küçük} bir açı yapan doğrultuda hareket eder.",
          "The locked cars move along a direction making an angle {if:s2|larger|smaller} than 45° with east.",
          "Die verhakten Autos bewegen sich in einer Richtung, die mit Osten einen Winkel {if:s2|größer|kleiner} als 45° bildet."),
        truth: "t2",
      },
      {
        text: T("Çarpışmadan hemen sonraki ortak sürat, {if:s3|K|L} aracının çarpışmadan önceki süratinden {if:s4|küçüktür|büyüktür}.",
          "The common speed right after the collision is {if:s4|smaller|larger} than the speed of car {if:s3|K|L} before the collision.",
          "Die gemeinsame Geschwindigkeit direkt nach dem Stoß ist {if:s4|kleiner|größer} als die Geschwindigkeit von Auto {if:s3|K|L} vor dem Stoß."),
        truth: "t3",
      },
    ],
    text: T(
      "Buzlu bir kavşakta {m1} kg kütleli K aracı {v1} m/s süratle doğuya, {m2} kg kütleli L aracı {v2} m/s süratle kuzeye giderken kavşağın ortasında çarpışıyor ve araçlar kenetlenip birlikte kayıyor. (Çarpışma süresince yolun sürtünmesi önemsizdir.) Buna göre,",
      "At an icy crossroads, car K ({m1} kg) moving east at {v1} m/s and car L ({m2} kg) moving north at {v2} m/s collide in the middle of the junction; the cars lock together and slide on. (Road friction during the collision is negligible.)",
      "An einer vereisten Kreuzung stoßen Auto K ({m1} kg, {v1} m/s nach Osten) und Auto L ({m2} kg, {v2} m/s nach Norden) in der Mitte zusammen; die Autos verhaken sich und rutschen gemeinsam weiter. (Die Reibung der Straße während des Stoßes ist vernachlässigbar.)",
    ),
    figure: carpismaSekil({ arac: "car", yuzey: "kavsak", ad: { tr: "", en: "", de: "" } }),
    // Kurgular: aynı model (dik çarpışmada kenetlenme, vektörel momentum korunumu); farklı araç ve ortam. Yargılar ortak ("araç").
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      vars: crashVars(CRASH_ALL),
      where: ["p1 != p2", "abs(V - v1) > 0.01", "abs(V - v2) > 0.01", "t1 + t2 + t3 >= 1"],
      statements: [
        {
          text: T("Çarpışmadan hemen sonra araçların ortak sürati {if:s1|{V}|{=Vw:1}} m/s olur.",
            "Right after the collision the common speed of the cars is {if:s1|{V}|{=Vw:1}} m/s.",
            "Direkt nach dem Stoß beträgt die gemeinsame Geschwindigkeit der Autos {if:s1|{V}|{=Vw:1}} m/s."),
          truth: "t1",
        },
        {
          text: T("Kenetlenen araçlar, doğu yönüyle 45°'den {if:s2|büyük|küçük} bir açı yapan doğrultuda hareket eder.",
            "The locked cars move along a direction making an angle {if:s2|larger|smaller} than 45° with east.",
            "Die verhakten Autos bewegen sich in einer Richtung, die mit Osten einen Winkel {if:s2|größer|kleiner} als 45° bildet."),
          truth: "t2",
        },
        {
          text: T("Çarpışmadan hemen sonraki ortak sürat, {if:s3|K|L} aracının çarpışmadan önceki süratinden {if:s4|küçüktür|büyüktür}.",
            "The common speed right after the collision is {if:s4|smaller|larger} than the speed of car {if:s3|K|L} before the collision.",
            "Die gemeinsame Geschwindigkeit direkt nach dem Stoß ist {if:s4|kleiner|größer} als die Geschwindigkeit von Auto {if:s3|K|L} vor dem Stoß."),
          truth: "t3",
        },
      ],
      figure: (v, f) => {
        const s = f.svg(330, 200);
        const ox = 200, oy = 95;
        const east = f.t({ tr: "doğu", en: "east", de: "Osten" }), north = f.t({ tr: "kuzey", en: "north", de: "Norden" });
        s.add(
          f.arrow(30, 40, 70, 40, "thin", 7), f.text(76, 40, east, { cls: "mut", a: "start" }),
          f.arrow(30, 40, 30, 8, "thin", 7), f.text(36, 10, north, { cls: "mut", a: "start" }),
          f.dashed(60, oy, 300, oy), f.dashed(ox, 20, ox, 190),
          f.box(70, oy - 13, 40, 26, "K"), f.arrow(114, oy, 170, oy, "acc"),
          f.text(66, oy - 28, f.$("m1") + " kg, " + f.$("v1") + " m/s", { a: "start" }),
          f.box(ox - 13, 150, 26, 40, "L"), f.arrow(ox, 146, ox, 112, "acc"),
          f.text(ox + 20, 165, f.$("m2") + " kg", { a: "start" }), f.text(ox + 20, 183, f.$("v2") + " m/s", { a: "start" }),
          f.dot(ox, oy, 3.5),
        );
        return s;
      },
      steps: {
        tr: [
          "Momentum vektörel olarak korunur. Doğu bileşeni: p<sub>K</sub> = {m1} · {v1} = {p1} kg·m/s; kuzey bileşeni: p<sub>L</sub> = {m2} · {v2} = {p2} kg·m/s.",
          "Toplam momentumun büyüklüğü: p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2)} kg·m/s. Ortak sürat V = p / (m<sub>K</sub> + m<sub>L</sub>) = {=sqrt(p1*p1+p2*p2)} / {=m1+m2} = {V} m/s. Momentumları skaler toplamak ({=Vw:1} m/s) yanlıştır → I. yargı {if:t1|doğru|yanlış}.",
          "Hareket doğrultusunun doğuyla yaptığı açı için tan α = p<sub>L</sub> / p<sub>K</sub> = {p2} / {p1}. {if:p2 > p1|p<sub>L</sub> &gt; p<sub>K</sub> olduğundan α &gt; 45°|p<sub>L</sub> &lt; p<sub>K</sub> olduğundan α &lt; 45°} (süratler değil momentumlar karşılaştırılır) → II. yargı {if:t2|doğru|yanlış}.",
          "Ortak sürat {V} m/s; K'nin ilk sürati {v1} m/s, L'nin ilk sürati {v2} m/s → III. yargı {if:t3|doğru|yanlış}.",
        ],
        en: [
          "Momentum is conserved as a vector. East component: p<sub>K</sub> = {m1} · {v1} = {p1} kg·m/s; north component: p<sub>L</sub> = {m2} · {v2} = {p2} kg·m/s.",
          "Magnitude of the total momentum: p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2)} kg·m/s. Common speed V = p / (m<sub>K</sub> + m<sub>L</sub>) = {=sqrt(p1*p1+p2*p2)} / {=m1+m2} = {V} m/s. Adding the momenta as scalars ({=Vw:1} m/s) is wrong → statement I is {if:t1|true|false}.",
          "For the angle with east, tan α = p<sub>L</sub> / p<sub>K</sub> = {p2} / {p1}. {if:p2 > p1|Since p<sub>L</sub> &gt; p<sub>K</sub>, α &gt; 45°|Since p<sub>L</sub> &lt; p<sub>K</sub>, α &lt; 45°} (compare momenta, not speeds) → statement II is {if:t2|true|false}.",
          "Common speed {V} m/s; initial speed of K {v1} m/s, of L {v2} m/s → statement III is {if:t3|true|false}.",
        ],
        de: [
          "Der Impuls bleibt als Vektor erhalten. Ostkomponente: p<sub>K</sub> = {m1} · {v1} = {p1} kg·m/s; Nordkomponente: p<sub>L</sub> = {m2} · {v2} = {p2} kg·m/s.",
          "Betrag des Gesamtimpulses: p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2)} kg·m/s. Gemeinsame Geschwindigkeit V = p / (m<sub>K</sub> + m<sub>L</sub>) = {=sqrt(p1*p1+p2*p2)} / {=m1+m2} = {V} m/s. Die Impulse als Zahlen zu addieren ({=Vw:1} m/s) ist falsch → Aussage I ist {if:t1|richtig|falsch}.",
          "Für den Winkel mit Osten gilt tan α = p<sub>L</sub> / p<sub>K</sub> = {p2} / {p1}. {if:p2 > p1|Wegen p<sub>L</sub> &gt; p<sub>K</sub> ist α &gt; 45°|Wegen p<sub>L</sub> &lt; p<sub>K</sub> ist α &lt; 45°} (Impulse vergleichen, nicht Geschwindigkeiten) → Aussage II ist {if:t2|richtig|falsch}.",
          "Gemeinsame Geschwindigkeit {V} m/s; Anfangsgeschwindigkeit von K {v1} m/s, von L {v2} m/s → Aussage III ist {if:t3|richtig|falsch}.",
        ],
      },
    },
    scenarios: [
      {}, // 1: buzlu kavşak (ana şablon)
      { // 2: liman
        figure: carpismaSekil({ arac: "truck", yuzey: "liman", ad: { tr: "liman sahası", en: "harbour yard", de: "Hafengelände" } }),
        vars: crashVars(TRUCK), where: crashWhere,
        text: T(
          "Buzlu bir liman sahasında {m1} kg kütleli K aracı {v1} m/s süratle doğuya, {m2} kg kütleli L aracı {v2} m/s süratle kuzeye giderken yolların kesiştiği noktada çarpışıyor ve araçlar kenetlenip birlikte kayıyor. (Çarpışma süresince zeminin sürtünmesi önemsizdir.) Buna göre,",
          "In an icy harbour yard, vehicle K ({m1} kg) moving east at {v1} m/s and vehicle L ({m2} kg) moving north at {v2} m/s collide where their paths cross; the vehicles lock together and slide on. (Ground friction during the collision is negligible.) Therefore,",
          "Auf einem vereisten Hafengelände stoßen Fahrzeug K ({m1} kg, {v1} m/s nach Osten) und Fahrzeug L ({m2} kg, {v2} m/s nach Norden) an der Kreuzung ihrer Wege zusammen; die Fahrzeuge verhaken sich und rutschen gemeinsam weiter. (Die Bodenreibung während des Stoßes ist vernachlässigbar.) Damit gilt:",
        ),
      },
      { // 3: buz pisti oyun
        figure: carpismaSekil({ arac: "bumper", yuzey: "buz", ad: { tr: "buz pisti", en: "ice rink", de: "Eisfläche" } }),
        vars: crashVars(BUMPER), where: crashWhere,
        text: T(
          "Eğlence parkındaki buz pistinde iki çarpışan araba çarpışma deneyi yapıyor. K arabası ({m1} kg) pistin ortasına doğru doğu yönünde {v1} m/s ile, L arabası ({m2} kg) kuzey yönünde {v2} m/s ile ilerliyor. İkisi tam orta noktada çarpıp birbirine kenetleniyor; buz sürtünmesi çarpışma süresince hesaba katılmayacaktır. Bu durumda,",
          "Two bumper cars run a collision experiment on the ice rink of an amusement park. Car K ({m1} kg) heads east at {v1} m/s towards the centre of the rink and car L ({m2} kg) heads north at {v2} m/s. They hit at the exact centre and lock together; ice friction is ignored during the collision. In this case,",
          "Zwei Autoskooter führen auf der Eisbahn eines Freizeitparks ein Stoßexperiment durch. Wagen K ({m1} kg) fährt mit {v1} m/s nach Osten auf die Mitte der Bahn zu, Wagen L ({m2} kg) mit {v2} m/s nach Norden. Genau in der Mitte stoßen sie zusammen und verhaken sich; die Eisreibung bleibt während des Stoßes unberücksichtigt. In diesem Fall gilt:",
        ),
        statements: [
          { text: T("Kenetlenen araçların çarpışma sonrasındaki ortak sürati {if:s1|{=V:2}|{=Vw:1}} m/s'dir.",
            "The common speed of the locked vehicles after the collision is {if:s1|{=V:2}|{=Vw:1}} m/s.",
            "Die gemeinsame Geschwindigkeit der verhakten Fahrzeuge nach dem Stoß beträgt {if:s1|{=V:2}|{=Vw:1}} m/s.") },
          { text: T("Ortak hareketin doğrultusu doğudan kuzeye doğru ölçüldüğünde {if:s2|45°'yi aşar|45°'nin altında kalır}.",
            "Measured from east towards north, the direction of the common motion {if:s2|exceeds 45°|stays below 45°}.",
            "Von Osten nach Norden gemessen {if:s2|übersteigt die Richtung der gemeinsamen Bewegung 45°|bleibt die Richtung der gemeinsamen Bewegung unter 45°}.") },
          { text: T("{if:s3|K|L} aracı çarpışmadan önce, çarpışma sonrası ortak süratten {if:s4|daha hızlı|daha yavaş} gidiyordu.",
            "Before the collision vehicle {if:s3|K|L} was moving {if:s4|faster|slower} than the common speed after the collision.",
            "Vor dem Stoß fuhr Fahrzeug {if:s3|K|L} {if:s4|schneller|langsamer} als die gemeinsame Geschwindigkeit nach dem Stoß.") },
        ],
      },
      { // 4: kar yolu
        figure: carpismaSekil({ arac: "car", yuzey: "otopark", ad: { tr: "karlı otopark", en: "snowy car park", de: "verschneiter Parkplatz" } }),
        vars: crashVars(LOT), where: crashWhere,
        text: T(
          "{m1} kg kütleli K aracı doğuya {v1} m/s, {m2} kg kütleli L aracı kuzeye {v2} m/s süratle, karlı bir otoparkın ortasındaki kesişim noktasına aynı anda varıyor ve araçlar çarpışıp kenetleniyor. Çarpışma anında kar yüzeyinin sürtünmesi yok sayılıyor. Bu durumda,",
          "Car K ({m1} kg, east at {v1} m/s) and car L ({m2} kg, north at {v2} m/s) arrive at the same moment at an intersection point in the middle of a snowy car park; they collide and lock together. The friction of the snow is neglected at the instant of the collision. In this case,",
          "Auto K ({m1} kg, nach Osten mit {v1} m/s) und Auto L ({m2} kg, nach Norden mit {v2} m/s) erreichen gleichzeitig einen Kreuzungspunkt in der Mitte eines verschneiten Parkplatzes; sie stoßen zusammen und verhaken sich. Die Reibung des Schnees wird im Moment des Stoßes vernachlässigt. In diesem Fall gilt:",
        ),
        statements: [
          { text: T("Çarpışmanın hemen ardından kenetlenmiş araçlar {if:s1|{=V:2}|{=Vw:1}} m/s süratle kayar.",
            "Right after the collision the locked vehicles slide at {if:s1|{=V:2}|{=Vw:1}} m/s.",
            "Direkt nach dem Stoß rutschen die verhakten Fahrzeuge mit {if:s1|{=V:2}|{=Vw:1}} m/s.") },
          { text: T("Kayma doğrultusu doğuyla {if:s2|45°'den fazla|45°'den az} açı yapar.",
            "The sliding direction makes {if:s2|more|less} than 45° with east.",
            "Die Rutschrichtung schließt mit Osten {if:s2|mehr|weniger} als 45° ein.") },
          { text: T("Ortak sürat, çarpışmadan önceki {if:s3|K|L} aracının süratinden {if:s4|düşüktür|yüksektir}.",
            "The common speed is {if:s4|lower|higher} than the speed of vehicle {if:s3|K|L} before the collision.",
            "Die gemeinsame Geschwindigkeit ist {if:s4|niedriger|höher} als die Geschwindigkeit von Fahrzeug {if:s3|K|L} vor dem Stoß.") },
        ],
      },
      { // 5: hava masası
        figure: carpismaSekil({ arac: "trolley", yuzey: "hava", ad: { tr: "hava masası", en: "air table", de: "Lufttisch" } }),
        vars: crashVars(AIR), where: crashWhere,
        text: T(
          "Sürtünmesiz bir hava masasında {m1} kg kütleli K kızağı {v1} m/s süratle doğuya, {m2} kg kütleli L kızağı {v2} m/s süratle kuzeye giderken masanın ortasında çarpışıyor ve kızaklar kenetlenip birlikte kayıyor. (Çarpışma süresince sürtünme önemsizdir.) Buna göre,",
          "On a frictionless air table, puck K ({m1} kg) moving east at {v1} m/s and puck L ({m2} kg) moving north at {v2} m/s collide in the middle of the table; the pucks lock together and slide on. (Friction is negligible during the collision.) Therefore,",
          "Auf einem reibungsfreien Lufttisch stoßen Gleiter K ({m1} kg, {v1} m/s nach Osten) und Gleiter L ({m2} kg, {v2} m/s nach Norden) in der Mitte des Tisches zusammen; die Gleiter verhaken sich und rutschen gemeinsam weiter. (Die Reibung während des Stoßes ist vernachlässigbar.) Damit gilt:",
        ),
        statements: [
          { text: T("Çarpışmadan hemen sonra kızakların ortak sürati {if:s1|{=V:2}|{=Vw:1}} m/s olur.",
            "Right after the collision the common speed of the pucks is {if:s1|{=V:2}|{=Vw:1}} m/s.",
            "Direkt nach dem Stoß beträgt die gemeinsame Geschwindigkeit der Gleiter {if:s1|{=V:2}|{=Vw:1}} m/s.") },
          { text: T("Kenetlenen kızaklar, doğu yönüyle 45°'den {if:s2|büyük|küçük} bir açı yapan doğrultuda hareket eder.",
            "The locked pucks move along a direction making an angle {if:s2|larger|smaller} than 45° with east.",
            "Die verhakten Gleiter bewegen sich in einer Richtung, die mit Osten einen Winkel {if:s2|größer|kleiner} als 45° bildet.") },
          { text: T("Çarpışmadan hemen sonraki ortak sürat, {if:s3|K|L} kızağının çarpışmadan önceki süratinden {if:s4|küçüktür|büyüktür}.",
            "The common speed right after the collision is {if:s4|smaller|larger} than the speed of puck {if:s3|K|L} before the collision.",
            "Die gemeinsame Geschwindigkeit direkt nach dem Stoß ist {if:s4|kleiner|größer} als die Geschwindigkeit von Gleiter {if:s3|K|L} vor dem Stoß.") },
        ],
      },
    ],
  });

  // ---------- 4) Eşit kuvvetle durdurma: durma sürelerinin sıralanması (p = √(2mE)) ----------
  // Hedeflenen yanılgı: durma süresini kinetik enerjiye göre sıralamak (E'ye göre sıra durma YOLUNU verir).
  // Durma süresi sıralaması şekli: üstte K, L, M nesneleri, altta kütle–enerji tablosu. o = {kind, surf}
  const durmaSekil = (o) => (v, f) => {
    const s = f.svg(330, 190), y = 54, h = 34, w = 46;
    s.add(f.zemin(o.surf, 10, 320, y));
    ["K", "L", "M"].forEach((n, i) => s.add(f.nesne(o.kind, 70 + i * 90, y - h, w, h, n)));
    s.add(f.table(10, 78, [150, 50, 50, 50], 32, [
      [f.t({ tr: "Cisim", en: "Object", de: "Körper" }), "K", "L", "M"],
      [f.t({ tr: "Kütle (kg)", en: "Mass (kg)", de: "Masse (kg)" }), f.n(v.mK), f.n(v.mL), f.n(v.mM)],
      [f.t({ tr: "Kinetik enerji (J)", en: "Kinetic energy (J)", de: "Kin. Energie (J)" }), f.n(v.EK), f.n(v.EL), f.n(v.EM)],
    ]));
    return s;
  };
  add({
    id: "fiz11-momentum-durma-suresi-siralama", level: 2,
    vars: {
      mK: { values: [1, 2, 3, 4, 6, 8] }, mL: { values: [1, 2, 3, 4, 6, 8] }, mM: { values: [1, 2, 3, 4, 6, 8] },
      EK: { values: [6, 8, 12, 16, 18, 24, 32, 36, 48] }, EL: { values: [6, 8, 12, 16, 18, 24, 32, 36, 48] }, EM: { values: [6, 8, 12, 16, 18, 24, 32, 36, 48] },
      aK: "mK * EK", aL: "mL * EL", aM: "mM * EM",
    },
    where: [
      "aK != aL", "aL != aM", "aK != aM",
      "EK != EL", "EL != EM", "EK != EM",
      // kinetik enerjiye göre sıra doğru sırayla aynı olmasın (en az bir ters çift)
      "(aK - aL) * (EK - EL) < 0 or (aL - aM) * (EL - EM) < 0 or (aK - aM) * (EK - EM) < 0",
      // kütleye göre sıra da doğru sırayla aynı olmasın
      "(aK - aL) * (mK - mL) <= 0 or (aL - aM) * (mL - mM) <= 0 or (aK - aM) * (mK - mM) <= 0",
    ],
    items: { K: "aK", L: "aL", M: "aM" },
    symbol: "t",
    text: T(
      "Sürtünmesiz yatay düzlemde hareket eden K, L ve M cisimlerinin kütleleri ve kinetik enerjileri tablodaki gibidir. Her birine, hareket yönüne zıt yönde aynı büyüklükte sabit bir F kuvveti uygulanarak cisimler durduruluyor. Buna göre cisimlerin durma süreleri t<sub>K</sub>, t<sub>L</sub> ve t<sub>M</sub> arasındaki ilişki nedir?",
      "Objects K, L and M move on a frictionless horizontal surface; their masses and kinetic energies are given in the table. Each is brought to rest by a constant force F of the same magnitude acting opposite to its motion. How are the stopping times t<sub>K</sub>, t<sub>L</sub> and t<sub>M</sub> related?",
      "Die Körper K, L und M bewegen sich auf einer reibungsfreien waagerechten Ebene; ihre Massen und kinetischen Energien stehen in der Tabelle. Jeder wird durch eine konstante Kraft F gleichen Betrags entgegen seiner Bewegungsrichtung abgebremst. Wie verhalten sich die Bremszeiten t<sub>K</sub>, t<sub>L</sub> und t<sub>M</sub>?",
    ),
    figure: durmaSekil({ kind: "block", surf: "plain" }),
    // Kurgular: aynı model (aynı F ile durdurma: t = p/F = √(2mE)/F); farklı nesneler. Tablo ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(330, 112);
        s.add(f.table(10, 8, [150, 50, 50, 50], 32, [
          [f.t({ tr: "Cisim", en: "Object", de: "Körper" }), "K", "L", "M"],
          [f.t({ tr: "Kütle (kg)", en: "Mass (kg)", de: "Masse (kg)" }), f.n(v.mK), f.n(v.mL), f.n(v.mM)],
          [f.t({ tr: "Kinetik enerji (J)", en: "Kinetic energy (J)", de: "Kin. Energie (J)" }), f.n(v.EK), f.n(v.EL), f.n(v.EM)],
        ]));
        return s;
      },
    },
    scenarios: [
      {}, // 1: K, L, M cisimleri (ana şablon)
      { // 2: kızaklar
        figure: durmaSekil({ kind: "sled", surf: "buz" }),
        text: T(
          "Buz üzerinde kayan üç kızağın (K, L, M) kütleleri ve kinetik enerjileri tabloda yazılıdır; sürtünme yoktur. Kızakların her birini durdurmak için, hareketlerine ters yönde eşit büyüklükte sabit bir F kuvveti uygulanıyor. t<sub>K</sub>, t<sub>L</sub> ve t<sub>M</sub> durma süreleri nasıl sıralanır?",
          "Three sleds (K, L, M) slide on ice, with no friction; their masses and kinetic energies are in the table. To stop each one, a constant force F of equal magnitude is applied against its motion. How are the stopping times t<sub>K</sub>, t<sub>L</sub> and t<sub>M</sub> ordered?",
          "Drei Schlitten (K, L, M) gleiten reibungsfrei über Eis; Massen und kinetische Energien stehen in der Tabelle. Um jeden zu stoppen, wirkt eine gleich große konstante Kraft F gegen seine Bewegung. Wie sind die Stoppzeiten t<sub>K</sub>, t<sub>L</sub> und t<sub>M</sub> geordnet?",
        ),
      },
      { // 3: hava rayı arabaları
        figure: durmaSekil({ kind: "cart", surf: "plain" }),
        text: T(
          "Bir hava rayında sürtünmesiz ilerleyen K, L ve M arabalarına ait kütle ve kinetik enerji değerleri tabloda verilmiştir. Arabaları durdurmak için her birine hareket yönünün tersine, büyüklüğü aynı olan sabit bir F kuvveti etki ettiriliyor. Durma süreleri t<sub>K</sub>, t<sub>L</sub>, t<sub>M</sub> arasında nasıl bir ilişki vardır?",
          "The masses and kinetic energies of carts K, L and M moving without friction on an air track are in the table. To stop them, a constant force F of the same magnitude acts on each against its direction of motion. What relation holds between the stopping times t<sub>K</sub>, t<sub>L</sub>, t<sub>M</sub>?",
          "Massen und kinetische Energien der Wagen K, L und M, die reibungsfrei auf einer Luftkissenbahn fahren, stehen in der Tabelle. Zum Anhalten wirkt auf jeden eine konstante Kraft F gleichen Betrags entgegen der Bewegungsrichtung. Welche Beziehung gilt zwischen den Bremszeiten t<sub>K</sub>, t<sub>L</sub>, t<sub>M</sub>?",
        ),
      },
      { // 4: curling taşları
        figure: durmaSekil({ kind: "stone", surf: "buz" }),
        text: T(
          "Sürtünmesiz buz pistinde kayan K, L ve M curling taşlarının kütleleri ve kinetik enerjileri tablodaki gibidir. Her birine, hareket yönüne zıt yönde aynı büyüklükte sabit bir F kuvveti uygulanarak taşlar durduruluyor. Buna göre durma süreleri t<sub>K</sub>, t<sub>L</sub> ve t<sub>M</sub> arasındaki ilişki nedir?",
          "Curling stones K, L and M slide on a frictionless ice sheet; their masses and kinetic energies are given in the table. Each is brought to rest by a constant force F of the same magnitude acting opposite to its motion. How are the stopping times t<sub>K</sub>, t<sub>L</sub> and t<sub>M</sub> related?",
          "Die Curlingsteine K, L und M gleiten auf einer reibungsfreien Eisfläche; ihre Massen und kinetischen Energien stehen in der Tabelle. Jeder wird durch eine konstante Kraft F gleichen Betrags entgegen seiner Bewegungsrichtung abgebremst. Wie verhalten sich die Bremszeiten t<sub>K</sub>, t<sub>L</sub> und t<sub>M</sub>?",
        ),
      },
      { // 5: vagonlar
        figure: durmaSekil({ kind: "wagon", surf: "ray" }),
        text: T(
          "Tabloda, düz bir rayda sürtünmesiz hareket eden vagonlar için kütle ve kinetik enerji değerleri (K, L, M) yer alıyor. Her vagonu durdurmak için ona hareketinin tersi yönünde sabit ve eşit büyüklükte F kuvveti uygulanıyor. Vagonların durma süreleri t<sub>K</sub>, t<sub>L</sub> ve t<sub>M</sub> kıyaslandığında hangisi doğrudur?",
          "The table lists mass and kinetic energy for wagons K, L and M moving without friction on a straight track. To stop each wagon, a constant force F of equal magnitude is applied opposite to its motion. Which statement is correct when the stopping times t<sub>K</sub>, t<sub>L</sub> and t<sub>M</sub> are compared?",
          "Die Tabelle nennt Masse und kinetische Energie der Wagen K, L und M, die reibungsfrei auf einem geraden Gleis rollen. Zum Anhalten wirkt auf jeden Wagen eine konstante, gleich große Kraft F entgegen der Bewegung. Was gilt beim Vergleich der Bremszeiten t<sub>K</sub>, t<sub>L</sub> und t<sub>M</sub>?",
        ),
      },
    ],
  });

  // ---------- 5) Yazılı: balistik sarkaç (MEB yazılı biçimi, kısmi puanlı) ----------
  // Balistik sarkaç şekli: o = {kind (asılı takoz), rope: ip çizgi sınıfı, ad}
  const sarkacSekil = (o) => (v, f) => {
    const s = f.svg(380, 180);
    let hatch = f.line(140, 16, 290, 16);
    for (let x = 146; x <= 290; x += 10) hatch += f.line(x, 15, x - 7, 8, "thin");
    s.add(hatch, f.line(200, 16, 200, 120, o.rope), f.nesne(o.kind, 175, 120, 50, 34, "M"),
      f.rect(52, 133, 16, 8, "obj", 2), f.arrow(74, 137, 160, 137, "acc"), f.text(116, 124, "v", { cls: "acc b" }),
      f.text(60, 157, f.$("mg") + " g", { cls: "mut" }),
      f.line(200, 16, 271, 96, "dash"), f.rect(246, 96, 50, 34, "ghost"),
      f.dashed(225, 154, 330, 154), f.dashed(296, 130, 330, 130), f.dimV(325, 130, 154, "h"),
      o.ad ? f.text(10, 12, f.t(o.ad), { cls: "mut", a: "start" }) : "");
    return s;
  };
  QB.add({
    id: "yazili-momentum-balistik-sarkac",
    subject: "fizik", topic: "momentum", grade: 11, level: 3,
    outcome: "FİZ.12.1.4",
    vars: {
      mg: { values: [10, 15, 20, 25, 40, 50] },
      M: { values: [1, 2, 2.5, 3, 4, 5] },
      V: { values: [1, 1.5, 2, 2.5, 3] },
      h: "5 * V * V",                        // cm: V² = 2gh → h = V² / 20 m
      mk: "mg / 1000",
      v: "round(1000 * V * (mg + 1000 * M) / mg) / 1000",   // kayan nokta artığı (302,99999) yuvarlanır
      dE: "round(1000 * (0.5 * mk * v * v - 0.5 * (mk + M) * V * V)) / 1000",
    },
    where: ["v >= 150", "v <= 900", "v * 10 == round(v * 10)"],   // mermi sürati en çok 1 ondalık: yuvarlama belirsizliği yok
    text: T(
      "Bir laboratuvarda mermi hızını ölçmek için uzun iplerle tavana asılmış {M} kg kütleli bir tahta takoz kullanılıyor. Kütlesi {mg} g olan mermi yatay olarak takoza ateşleniyor ve takozun içinde kalıyor. Takoz ve mermi birlikte salınarak ilk konumlarından en çok h = {h} cm yükseğe çıkıyor. (g = 10 m/s²; hava direnci önemsizdir; çarpışma çok kısa sürer.) Buna göre aşağıdaki soruları cevaplayınız.",
      "In a laboratory, a wooden block of mass {M} kg hanging from the ceiling on long strings is used to measure the speed of a bullet. A bullet of mass {mg} g is fired horizontally into the block and stays inside it. Block and bullet swing together and rise at most h = {h} cm above their starting position. (g = 10 m/s²; air resistance is negligible; the collision is very short.) Answer the following questions.",
      "In einem Labor wird zur Messung der Geschossgeschwindigkeit ein an langen Fäden von der Decke hängender Holzklotz der Masse {M} kg verwendet. Ein Geschoss der Masse {mg} g wird waagerecht in den Klotz geschossen und bleibt darin stecken. Klotz und Geschoss schwingen gemeinsam aus und steigen höchstens h = {h} cm über ihre Anfangslage. (g = 10 m/s²; Luftwiderstand vernachlässigbar; der Stoß dauert sehr kurz.) Beantworte die folgenden Fragen.",
    ),
    figure: sarkacSekil({ kind: "wood", rope: "ln" }),
    parts: [
      {
        kind: "number", points: 3, unit: "m/s", answer: "V", decimals: 1,
        text: T("Mermi takoza saplandıktan hemen sonra takoz–mermi sisteminin sürati kaç m/s'dir?",
          "What is the speed of the block–bullet system right after the bullet is embedded, in m/s?",
          "Wie groß ist die Geschwindigkeit des Systems Klotz–Geschoss direkt nach dem Einschlag in m/s?"),
        partial: [{ points: 1, text: T("Salınım için mekanik enerjinin korunumunu yazar: ½ · (m + M) · V² = (m + M) · g · h.",
          "Writes conservation of mechanical energy for the swing: ½ · (m + M) · V² = (m + M) · g · h.",
          "Schreibt die Erhaltung der mechanischen Energie für das Ausschwingen: ½ · (m + M) · V² = (m + M) · g · h.") }],
        solution: T("h = {h} cm = {=h/100} m. ½ · (m + M) · V² = (m + M) · g · h → V = √(2 · 10 · {=h/100}) = √{=V*V} = {V} m/s. (Kütle sadeleşir.)",
          "h = {h} cm = {=h/100} m. ½ · (m + M) · V² = (m + M) · g · h → V = √(2 · 10 · {=h/100}) = √{=V*V} = {V} m/s. (The mass cancels.)",
          "h = {h} cm = {=h/100} m. ½ · (m + M) · V² = (m + M) · g · h → V = √(2 · 10 · {=h/100}) = √{=V*V} = {V} m/s. (Die Masse kürzt sich.)"),
      },
      {
        kind: "number", points: 3, unit: "m/s", answer: "v", decimals: 1,
        text: T("Merminin takoza çarpmadan hemen önceki sürati kaç m/s'dir?",
          "What was the speed of the bullet just before it hit the block, in m/s?",
          "Wie schnell war das Geschoss direkt vor dem Auftreffen auf den Klotz in m/s?"),
        partial: [{ points: 1, text: T("Çarpışma için momentumun korunumunu yazar: m · v = (m + M) · V (m kilogram cinsinden).",
          "Writes conservation of momentum for the collision: m · v = (m + M) · V (m in kilograms).",
          "Schreibt die Impulserhaltung für den Stoß: m · v = (m + M) · V (m in Kilogramm).") }],
        solution: T("m = {mg} g = {mk} kg. {mk} · v = ({mk} + {M}) · {V} → v = {=(mk+M)*V:4} / {mk} = {v:1} m/s.",
          "m = {mg} g = {mk} kg. {mk} · v = ({mk} + {M}) · {V} → v = {=(mk+M)*V:4} / {mk} = {v:1} m/s.",
          "m = {mg} g = {mk} kg. {mk} · v = ({mk} + {M}) · {V} → v = {=(mk+M)*V:4} / {mk} = {v:1} m/s."),
      },
      {
        kind: "number", points: 3, unit: "J", answer: "dE", decimals: 1,
        text: T("Çarpışmada kaç J kinetik enerji ısıya ve başka enerji türlerine dönüşmüştür?",
          "How many joules of kinetic energy were converted into heat and other forms in the collision?",
          "Wie viele Joule kinetische Energie wurden beim Stoß in Wärme und andere Energieformen umgewandelt?"),
        partial: [{ points: 1, text: T("Çarpışmadan önceki kinetik enerjiyi (½ · m · v²) doğru hesaplar.",
          "Correctly computes the kinetic energy before the collision (½ · m · v²).",
          "Berechnet die kinetische Energie vor dem Stoß (½ · m · v²) richtig.") }],
        solution: T("Önce: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J. Sonra: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J. Kayıp: {dE:1} J.",
          "Before: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J. After: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J. Lost: {dE:1} J.",
          "Vorher: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J. Nachher: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J. Verlust: {dE:1} J."),
      },
      {
        kind: "text",
        text: T("Merminin süratini bulurken çarpışma anında neden enerjinin korunumu değil momentumun korunumu, salınım sırasında ise neden momentumun korunumu değil mekanik enerjinin korunumu kullanılır? Açıklayınız.",
          "When finding the bullet's speed, why is conservation of momentum (not energy) used for the collision, while conservation of mechanical energy (not momentum) is used for the swing? Explain.",
          "Warum verwendet man zur Bestimmung der Geschossgeschwindigkeit beim Stoß die Impulserhaltung (nicht die Energieerhaltung), beim Ausschwingen dagegen die Erhaltung der mechanischen Energie (nicht die Impulserhaltung)? Begründe."),
        model: T("Çarpışma çok kısa sürer; bu sürede ip ve yer çekimi yatay doğrultuda kayda değer itme uygulamaz, bu yüzden yatay momentum korunur. Ancak mermi takoza saplanırken sürtünme ve şekil değiştirme olur; kinetik enerjinin büyük kısmı ({dE:1} J) ısıya dönüşür, mekanik enerji korunmaz. Salınım sırasında ise yer çekimi ve ip gerilmesi sisteme sürekli dış kuvvet uygular, hız yön ve büyüklük değiştirir; momentum korunmaz. Ama ip gerilmesi hareket yönüne dik olduğu için iş yapmaz, yalnız yer çekimi iş yapar; bu yüzden mekanik enerji korunur.",
          "The collision is very short; during it the strings and gravity give no significant horizontal impulse, so horizontal momentum is conserved. But as the bullet penetrates the block there is friction and deformation; most of the kinetic energy ({dE:1} J) becomes heat, so mechanical energy is not conserved. During the swing, gravity and the string tension act continuously as external forces and the velocity changes in size and direction, so momentum is not conserved. The tension is perpendicular to the motion and does no work; only gravity does work, so mechanical energy is conserved.",
          "Der Stoß dauert sehr kurz; währenddessen üben Fäden und Schwerkraft keinen nennenswerten waagerechten Kraftstoß aus, also bleibt der waagerechte Impuls erhalten. Beim Eindringen des Geschosses gibt es aber Reibung und Verformung; der größte Teil der kinetischen Energie ({dE:1} J) wird zu Wärme, die mechanische Energie bleibt nicht erhalten. Beim Ausschwingen wirken Schwerkraft und Fadenspannung ständig als äußere Kräfte, die Geschwindigkeit ändert Betrag und Richtung; der Impuls bleibt nicht erhalten. Die Fadenkraft steht senkrecht zur Bewegung und verrichtet keine Arbeit; nur die Schwerkraft verrichtet Arbeit, daher bleibt die mechanische Energie erhalten."),
        rubric: [
          { points: 1, text: T("Çarpışmada dış kuvvetlerin itmesinin önemsiz olduğunu, bu yüzden momentumun korunduğunu belirtir.",
            "States that external impulses are negligible in the collision, so momentum is conserved.",
            "Gibt an, dass äußere Kraftstöße beim Stoß vernachlässigbar sind und der Impuls daher erhalten bleibt.") },
          { points: 1, text: T("Çarpışmada kinetik enerjinin bir kısmının ısıya/şekil değiştirmeye gittiğini, mekanik enerjinin korunmadığını belirtir.",
            "States that part of the kinetic energy goes into heat/deformation in the collision, so mechanical energy is not conserved.",
            "Gibt an, dass beim Stoß ein Teil der kinetischen Energie in Wärme/Verformung übergeht und die mechanische Energie nicht erhalten bleibt.") },
          { points: 1, text: T("Salınımda yer çekimi ve ip gerilmesinin dış kuvvet olduğunu, momentumun korunmadığını belirtir.",
            "States that gravity and tension are external forces during the swing, so momentum is not conserved.",
            "Gibt an, dass Schwerkraft und Fadenspannung beim Ausschwingen äußere Kräfte sind und der Impuls nicht erhalten bleibt.") },
          { points: 1, text: T("İp gerilmesinin iş yapmadığını, yalnız yer çekiminin iş yaptığını ve mekanik enerjinin korunduğunu açıklar.",
            "Explains that the tension does no work, only gravity does, so mechanical energy is conserved.",
            "Erklärt, dass die Fadenspannung keine Arbeit verrichtet, nur die Schwerkraft, und die mechanische Energie daher erhalten bleibt.") },
        ],
      },
    ],
    // Kurgular: aynı model (momentum korunumu + kenetlenme + salınımda enerji korunumu); farklı düzenek ve ortam. Sorular ortak.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: (v, f) => {
        const s = f.svg(380, 180);
        let hatch = f.line(140, 16, 290, 16);
        for (let x = 146; x <= 290; x += 10) hatch += f.line(x, 15, x - 7, 8, "thin");
        s.add(
          hatch,
          f.line(200, 16, 200, 120),
          f.box(175, 120, 50, 34, "M"),
          f.rect(52, 133, 16, 8, "obj", 2), f.arrow(74, 137, 160, 137, "acc"), f.text(116, 124, "v", { cls: "acc b" }),
          f.text(60, 157, f.$("mg") + " g", { cls: "mut" }),
          f.line(200, 16, 271, 96, "dash"),
          f.rect(246, 96, 50, 34, "ghost"),
          f.dashed(225, 154, 330, 154), f.dashed(296, 130, 330, 130),
          f.dimV(325, 130, 154, "h"),
        );
        return s;
      },
    },
    scenarios: [
      {}, // 1: laboratuvar balistik sarkacı (ana şablon)
      { // 2: kriminal laboratuvar — mermi sürati bilinir, yükseklik sorulur
        figure: sarkacSekil({ kind: "wood", rope: "ln", ad: { tr: "Kriminal laboratuvar", en: "Forensic lab", de: "Kriminallabor" } }),
        text: T("Kriminal laboratuvarda iplerle tavana asılmış {M} kg kütleli ahşap bir takoza, hızı daha önce ölçülmüş {mg} g kütleli bir mermi yatay olarak {v:1} m/s süratle ateşleniyor ve takozun içinde kalıyor. Takoz ve mermi birlikte, salınarak yükseliyor. (g = 10 m/s²; hava direnci yok; çarpışma çok kısa sürer.) Buna göre aşağıdaki soruları cevaplayınız.", "In a forensic laboratory a {mg} g bullet whose speed has been measured as {v:1} m/s is fired horizontally into a {M} kg wooden block hanging on strings from the ceiling and stays inside. Block and bullet swing up together. (g = 10 m/s²; no air resistance; the collision is very short.) Answer the following questions.", "In einem Kriminallabor wird ein Geschoss von {mg} g mit der zuvor gemessenen Geschwindigkeit {v:1} m/s waagerecht in einen an Fäden von der Decke hängenden Holzklotz von {M} kg geschossen und bleibt stecken. Klotz und Geschoss schwingen gemeinsam hoch. (g = 10 m/s²; kein Luftwiderstand; der Stoß dauert sehr kurz.) Beantworte die folgenden Fragen."),
        parts: [
          { answer: "V", decimals: 1, unit: "m/s",
            text: T("Çarpışmadan hemen sonra takoz–mermi sisteminin sürati kaç m/s'dir?", "What is the speed of the block–bullet system just after the collision, in m/s?", "Wie groß ist die Geschwindigkeit von Klotz und Geschoss direkt nach dem Stoß in m/s?"),
            partial: [{ points: 1, text: T("Momentumun korunumunu m · v = (m + M) · V yazar.", "Writes conservation of momentum m · v = (m + M) · V.", "Schreibt die Impulserhaltung m · v = (m + M) · V.") }],
            solution: T("m = {mg} g = {mk} kg. Momentumun korunumu: {mk} · {v:1} = ({mk} + {M}) · V → V = {=mk*v:4} / {=mk+M:3} = {V} m/s.", "m = {mg} g = {mk} kg. Conservation of momentum: {mk} · {v:1} = ({mk} + {M}) · V → V = {=mk*v:4} / {=mk+M:3} = {V} m/s.", "m = {mg} g = {mk} kg. Impulserhaltung: {mk} · {v:1} = ({mk} + {M}) · V → V = {=mk*v:4} / {=mk+M:3} = {V} m/s.") },
          { answer: "h", decimals: 1, unit: "cm",
            text: T("Sistem ilk konumundan en çok kaç cm yükselir?", "How high above the starting position does the system rise at most, in cm?", "Wie hoch steigt das System höchstens über die Anfangslage, in cm?"),
            partial: [{ points: 1, text: T("Mekanik enerjinin korunumunu yazar; kütle sadeleşir.", "Writes conservation of mechanical energy; the mass cancels.", "Schreibt die Erhaltung der mechanischen Energie; die Masse kürzt sich.") }],
            solution: T("½ · (m + M) · V² = (m + M) · g · h → h = V² / 20 = {=V*V} / 20 m = {h} cm.", "½ · (m + M) · V² = (m + M) · g · h → h = V² / 20 = {=V*V} / 20 m = {h} cm.", "½ · (m + M) · V² = (m + M) · g · h → h = V² / 20 = {=V*V} / 20 m = {h} cm.") },
          { answer: "dE", decimals: 1, unit: "J",
            text: T("Çarpışmada kaç J kinetik enerji ısıya ve başka enerji türlerine dönüşmüştür?", "How many joules of kinetic energy were converted into heat and other forms in the collision?", "Wie viele Joule kinetische Energie wurden beim Stoß in Wärme und andere Energieformen umgewandelt?"),
            partial: [{ points: 1, text: T("Çarpışmadan önceki kinetik enerjiyi doğru hesaplar.", "Correctly computes the kinetic energy before the collision.", "Berechnet die kinetische Energie vor dem Stoß richtig.") }],
            solution: T("Önce: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J. Sonra: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J. Kayıp: {dE:1} J.", "Before: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J. After: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J. Lost: {dE:1} J.", "Vorher: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J. Nachher: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J. Verlust: {dE:1} J.") },
          {},
        ],
      },
      { // 3: fizik uygulama laboratuvarı — takozun kütlesi bilinmiyor
        figure: sarkacSekil({ kind: "block", rope: "ln" }),
        text: T("Üniversite laboratuvarında öğrenciler, kütlesi ölçülmemiş bir takozu iplerle tavana asıyor. {mg} g kütleli bir mermi {v:1} m/s süratle yatay olarak takoza saplanıyor ve takoz–mermi sistemi ilk konumundan en çok h = {h} cm yükseğe çıkıyor. (g = 10 m/s²; hava direnci önemsizdir; çarpışma çok kısa sürer.) Buna göre aşağıdaki soruları cevaplayınız.", "In a university lab students hang a block of unknown mass on strings from the ceiling. A {mg} g bullet hits it horizontally at {v:1} m/s and embeds itself, and the block–bullet system rises at most h = {h} cm above its start. (g = 10 m/s²; air resistance is negligible; the collision is very short.) Answer the following questions.", "In einem Hochschullabor hängen Studierende einen Klotz unbekannter Masse an Fäden an die Decke. Ein Geschoss von {mg} g trifft ihn waagerecht mit {v:1} m/s und bleibt stecken; das System aus Klotz und Geschoss steigt höchstens h = {h} cm über die Anfangslage. (g = 10 m/s²; Luftwiderstand vernachlässigbar; der Stoß dauert sehr kurz.) Beantworte die folgenden Fragen."),
        parts: [
          { answer: "V", decimals: 1, unit: "m/s",
            text: T("Çarpışmadan hemen sonra sistemin sürati kaç m/s'dir?", "What is the speed of the system just after the collision, in m/s?", "Wie groß ist die Geschwindigkeit des Systems direkt nach dem Stoß in m/s?"),
            partial: [{ points: 1, text: T("Salınımda mekanik enerjinin korunumunu yazar.", "Writes conservation of mechanical energy for the swing.", "Schreibt die Energieerhaltung für das Ausschwingen.") }],
            solution: T("h = {=h/100} m. ½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.", "h = {=h/100} m. ½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.", "h = {=h/100} m. ½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.") },
          { answer: "M", decimals: 1, unit: "kg",
            text: T("Takozun kütlesi kaç kg'dır?", "What is the mass of the block, in kg?", "Wie groß ist die Masse des Klotzes in kg?"),
            partial: [{ points: 1, text: T("Momentumun korunumunu m · v = (m + M) · V yazar.", "Writes conservation of momentum m · v = (m + M) · V.", "Schreibt die Impulserhaltung m · v = (m + M) · V.") }],
            solution: T("m = {mk} kg. {mk} · {v:1} = ({mk} + M) · {V} → M = {=mk*v:4} / {V} − {mk} = {M} kg.", "m = {mk} kg. {mk} · {v:1} = ({mk} + M) · {V} → M = {=mk*v:4} / {V} − {mk} = {M} kg.", "m = {mk} kg. {mk} · {v:1} = ({mk} + M) · {V} → M = {=mk*v:4} / {V} − {mk} = {M} kg.") },
          { answer: "dE", decimals: 1, unit: "J",
            text: T("Çarpışmada kaç J mekanik enerji kaybolmuştur?", "How many joules of mechanical energy were lost in the collision?", "Wie viele Joule mechanische Energie gingen beim Stoß verloren?"),
            partial: [{ points: 1, text: T("Çarpışma öncesi ve sonrası kinetik enerjileri hesaplar.", "Computes the kinetic energies before and after.", "Berechnet die kinetischen Energien vorher und nachher.") }],
            solution: T("Önce: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J, sonra: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J; fark {dE:1} J.", "Before: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J, after: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J; difference {dE:1} J.", "Vorher: ½ · {mk} · {v:1}² = {=0.5*mk*v*v:1} J, nachher: ½ · {=mk+M:3} · {V}² = {=0.5*(mk+M)*V*V:2} J; Differenz {dE:1} J.") },
          {},
        ],
      },
      { // 4: bilim merkezi — momentum ve enerjinin ısıya giden yüzdesi
        figure: sarkacSekil({ kind: "rubber", rope: "ln" }),
        vars: { mg: { values: [10, 15, 20, 25, 40, 50] }, M: { values: [1, 2, 2.5, 3, 4, 5] }, V: { values: [1, 1.5, 2, 2.5, 3] }, h: "5 * V * V", mk: "mg / 1000", v: "round(1000 * V * (mg + 1000 * M) / mg) / 1000", dE: "round(1000 * (0.5 * mk * v * v - 0.5 * (mk + M) * V * V)) / 1000", pm: "(mk + M) * V", pct: "100 * M / (mk + M)" },
        where: ["v >= 150", "v <= 900", "v * 10 == round(v * 10)"],
        text: T("Bilim merkezindeki sergide iplerle asılmış {M} kg kütleli kauçuk bir takoza {mg} g kütleli bir mermi yatay olarak vuruyor ve içinde kalıyor; takoz–mermi sistemi h = {h} cm yükseğe çıkıyor. Ziyaretçilere çarpışmada momentumun korunduğu, enerjinin ise büyük kısmının ısıya dönüştüğü gösterilmek isteniyor. (g = 10 m/s²; hava direnci önemsizdir.) Aşağıdaki soruları cevaplayınız.", "In a science-centre exhibit a {mg} g bullet hits a {M} kg rubber block hanging on strings and stays inside; the block–bullet system rises h = {h} cm. Visitors are to be shown that momentum is conserved in the collision while most of the energy becomes heat. (g = 10 m/s²; air resistance is negligible.) Answer the following questions.", "In einer Ausstellung im Science Center trifft ein Geschoss von {mg} g einen an Fäden hängenden Gummiklotz von {M} kg waagerecht und bleibt stecken; das System steigt h = {h} cm hoch. Besucher sollen sehen, dass der Impuls beim Stoß erhalten bleibt, der größte Teil der Energie aber zu Wärme wird. (g = 10 m/s²; Luftwiderstand vernachlässigbar.) Beantworte die folgenden Fragen."),
        parts: [
          { answer: "V", decimals: 1, unit: "m/s",
            text: T("Çarpışmadan hemen sonra sistemin sürati kaç m/s'dir?", "What is the speed of the system just after the collision, in m/s?", "Wie groß ist die Geschwindigkeit des Systems direkt nach dem Stoß in m/s?"),
            partial: [{ points: 1, text: T("Mekanik enerjinin korunumunu yazar.", "Writes conservation of mechanical energy.", "Schreibt die Energieerhaltung.") }],
            solution: T("½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.", "½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.", "½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.") },
          { answer: "pm", decimals: 2, unit: "kg·m/s",
            text: T("Merminin çarpmadan önceki momentumunun büyüklüğü kaç kg·m/s'dir?", "What was the magnitude of the bullet's momentum before impact, in kg·m/s?", "Wie groß war der Betrag des Impulses des Geschosses vor dem Aufprall in kg·m/s?"),
            partial: [{ points: 1, text: T("Çarpışma sonrası toplam momentumu (m + M) · V olarak yazar.", "Writes the total momentum after the collision as (m + M) · V.", "Schreibt den Gesamtimpuls nach dem Stoß als (m + M) · V.") }],
            solution: T("Momentum korunur: p = (m + M) · V = {=mk+M:3} · {V} = {pm:2} kg·m/s.", "Momentum is conserved: p = (m + M) · V = {=mk+M:3} · {V} = {pm:2} kg·m/s.", "Der Impuls bleibt erhalten: p = (m + M) · V = {=mk+M:3} · {V} = {pm:2} kg·m/s.") },
          { answer: "pct", decimals: 1, unit: "%",
            text: T("Merminin ilk kinetik enerjisinin yüzde kaçı çarpışmada ısıya ve başka enerji türlerine dönüşmüştür?", "What percentage of the bullet's initial kinetic energy was converted into heat and other forms in the collision?", "Wie viel Prozent der anfänglichen kinetischen Energie des Geschosses wurden beim Stoß in Wärme und andere Energieformen umgewandelt?"),
            partial: [{ points: 1, text: T("İlk ve son kinetik enerjileri bulup oranlar.", "Finds the initial and final kinetic energies and takes the ratio.", "Bestimmt Anfangs- und Endenergie und bildet das Verhältnis.") }],
            solution: T("Kayıp / ilk enerji = (½ · m · v² − ½ · (m + M) · V²) / (½ · m · v²) = M / (m + M) = {M} / {=mk+M:3} = %{pct:1}.", "Loss / initial energy = (½ · m · v² − ½ · (m + M) · V²) / (½ · m · v²) = M / (m + M) = {M} / {=mk+M:3} = {pct:1} %.", "Verlust / Anfangsenergie = (½ · m · v² − ½ · (m + M) · V²) / (½ · m · v²) = M / (m + M) = {M} / {=mk+M:3} = {pct:1} %.") },
          {},
        ],
      },
      { // 5: atış poligonu — kum torbası, ip gerilmesi
        figure: sarkacSekil({ kind: "bag", rope: "ln thick" }),
        vars: { mg: { values: [10, 15, 20, 25, 40, 50] }, M: { values: [1, 2, 2.5, 3, 4, 5] }, V: { values: [1, 1.5, 2, 2.5, 3] }, h: "5 * V * V", mk: "mg / 1000", v: "round(1000 * V * (mg + 1000 * M) / mg) / 1000", dE: "round(1000 * (0.5 * mk * v * v - 0.5 * (mk + M) * V * V)) / 1000", L: { values: [1.5, 2, 2.5, 4] }, Tn: "(mk + M) * (10 + V * V / L)" },
        where: ["v >= 150", "v <= 900", "v * 10 == round(v * 10)"],
        text: T("Bir atış poligonunda çelik halatlarla tavana asılmış {M} kg kütleli kum torbasına {mg} g kütleli bir mermi yatay olarak ateşleniyor ve torbada kalıyor. Torba–mermi sistemi h = {h} cm yükseğe çıkıyor; halat boyu {L} m'dir. (g = 10 m/s²; hava direnci önemsizdir; çarpışma çok kısa sürer.) Buna göre aşağıdaki soruları cevaplayınız.", "At a shooting range a {mg} g bullet is fired horizontally into a {M} kg sandbag hanging from the ceiling on steel ropes and stays in it. The bag–bullet system rises h = {h} cm; the rope length is {L} m. (g = 10 m/s²; air resistance is negligible; the collision is very short.) Answer the following questions.", "Auf einem Schießstand wird ein Geschoss von {mg} g waagerecht in einen an Stahlseilen von der Decke hängenden Sandsack von {M} kg geschossen und bleibt stecken. Das System steigt h = {h} cm hoch; die Seillänge beträgt {L} m. (g = 10 m/s²; Luftwiderstand vernachlässigbar; der Stoß dauert sehr kurz.) Beantworte die folgenden Fragen."),
        parts: [
          { answer: "V", decimals: 1, unit: "m/s",
            text: T("Çarpışmadan hemen sonra sistemin sürati kaç m/s'dir?", "What is the speed of the system just after the collision, in m/s?", "Wie groß ist die Geschwindigkeit des Systems direkt nach dem Stoß in m/s?"),
            partial: [{ points: 1, text: T("Mekanik enerjinin korunumunu yazar.", "Writes conservation of mechanical energy.", "Schreibt die Energieerhaltung.") }],
            solution: T("½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.", "½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.", "½ · V² = g · h → V = √(2 · 10 · {=h/100}) = {V} m/s.") },
          { answer: "v", decimals: 1, unit: "m/s",
            text: T("Merminin çarpmadan önceki sürati kaç m/s'dir?", "What was the speed of the bullet just before impact, in m/s?", "Wie schnell war das Geschoss direkt vor dem Aufprall in m/s?"),
            partial: [{ points: 1, text: T("Momentumun korunumunu yazar.", "Writes conservation of momentum.", "Schreibt die Impulserhaltung.") }],
            solution: T("{mk} · v = ({mk} + {M}) · {V} → v = {=(mk+M)*V:4} / {mk} = {v:1} m/s.", "{mk} · v = ({mk} + {M}) · {V} → v = {=(mk+M)*V:4} / {mk} = {v:1} m/s.", "{mk} · v = ({mk} + {M}) · {V} → v = {=(mk+M)*V:4} / {mk} = {v:1} m/s.") },
          { answer: "Tn", decimals: 1, unit: "N",
            text: T("Çarpışmadan hemen sonra, torba en alt noktadayken halatlardaki toplam gerilme kaç N'dir?", "Just after the collision, with the bag at its lowest point, what is the total tension in the ropes, in N?", "Wie groß ist direkt nach dem Stoß, wenn der Sack am tiefsten Punkt ist, die gesamte Seilkraft in N?"),
            partial: [{ points: 1, text: T("En alt noktada T − (m + M) · g = (m + M) · V² / L yazar.", "Writes T − (m + M) · g = (m + M) · V² / L at the lowest point.", "Schreibt T − (m + M) · g = (m + M) · V² / L am tiefsten Punkt.") }],
            solution: T("En alt noktada merkezcil kuvvet: T − (m + M) · g = (m + M) · V² / L → T = {=mk+M:3} · (10 + {=V*V} / {L}) = {Tn:1} N.", "At the lowest point the centripetal force gives T − (m + M) · g = (m + M) · V² / L → T = {=mk+M:3} · (10 + {=V*V} / {L}) = {Tn:1} N.", "Am tiefsten Punkt gilt für die Zentripetalkraft T − (m + M) · g = (m + M) · V² / L → T = {=mk+M:3} · (10 + {=V*V} / {L}) = {Tn:1} N.") },
          {},
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  QB.solve({
    "fiz11-itme-ft-grafik-son-hiz": {
      tr: [
        "İtme, F–t grafiği ile zaman ekseni arasındaki alana eşittir ve momentum değişimini verir: I = Δp = m · Δv. Eksenin üstündeki alan doğu (+), altındaki alan batı (−) yönündedir.",
        "0–{t3} s arası yamuk: I<sub>1</sub> = (taban + üst kenar) / 2 · yükseklik = ({t3} + {c}) / 2 · {F1} = {Ip} N·s.",
        "{t3}–{t4} s arası dikdörtgen (eksenin altında): I<sub>2</sub> = −{F2} · {e} = −{In} N·s.",
        "Net itme: I = {Ip} − {In} = {=Ip-In} N·s → Δv = I / m = {=Ip-In} / {m} = {=(Ip-In)/m:2} m/s.",
        "Son hız: v = v<sub>0</sub> + Δv = {v0} + {=(Ip-In)/m:2} = {v:1} m/s (doğuya). (Sık hatalar: negatif alanı eklemek ya da yok saymak; yamuğu dikdörtgen gibi okumak; ilk hızı unutmak.)",
      ],
      en: [
        "The impulse equals the area between the F–t graph and the time axis and gives the change of momentum: I = Δp = m · Δv. Area above the axis points east (+), area below points west (−).",
        "Trapezoid from 0 to {t3} s: I<sub>1</sub> = (base + top) / 2 · height = ({t3} + {c}) / 2 · {F1} = {Ip} N·s.",
        "Rectangle from {t3} to {t4} s (below the axis): I<sub>2</sub> = −{F2} · {e} = −{In} N·s.",
        "Net impulse: I = {Ip} − {In} = {=Ip-In} N·s → Δv = I / m = {=Ip-In} / {m} = {=(Ip-In)/m:2} m/s.",
        "Final velocity: v = v<sub>0</sub> + Δv = {v0} + {=(Ip-In)/m:2} = {v:1} m/s (east). (Common mistakes: adding or ignoring the negative area; reading the trapezoid as a rectangle; forgetting the initial velocity.)",
      ],
      de: [
        "Der Kraftstoß ist die Fläche zwischen dem F-t-Graphen und der Zeitachse und gibt die Impulsänderung an: I = Δp = m · Δv. Fläche oberhalb der Achse zeigt nach Osten (+), unterhalb nach Westen (−).",
        "Trapez von 0 bis {t3} s: I<sub>1</sub> = (Grundseite + Oberseite) / 2 · Höhe = ({t3} + {c}) / 2 · {F1} = {Ip} N·s.",
        "Rechteck von {t3} bis {t4} s (unterhalb der Achse): I<sub>2</sub> = −{F2} · {e} = −{In} N·s.",
        "Gesamter Kraftstoß: I = {Ip} − {In} = {=Ip-In} N·s → Δv = I / m = {=Ip-In} / {m} = {=(Ip-In)/m:2} m/s.",
        "Endgeschwindigkeit: v = v<sub>0</sub> + Δv = {v0} + {=(Ip-In)/m:2} = {v:1} m/s (nach Osten). (Häufige Fehler: die negative Fläche addieren oder weglassen; das Trapez als Rechteck lesen; die Anfangsgeschwindigkeit vergessen.)",
      ],
    },
    "fiz11-momentum-kenetlenme-enerji-kaybi": {
      tr: [
        "Doğu yönünü pozitif alalım. Çarpışmada dış kuvvetlerin itmesi önemsizdir; toplam momentum korunur: p = {m1} · {v1} + {m2} · (−{v2}) = {=m1*v1} − {=m2*v2} = {p} kg·m/s.",
        "Ortak hız: V = p / (m<sub>1</sub> + m<sub>2</sub>) = {p} / {=m1+m2} ≈ {=p/(m1+m2):2} m/s ({if:p > 0|doğuya|batıya}).",
        "İlk kinetik enerji: E<sub>0</sub> = ½ · {m1} · {v1}² + ½ · {m2} · {v2}² = {=0.5*m1*v1*v1} + {=0.5*m2*v2*v2} = {E0} J.",
        "Son kinetik enerji: E<sub>son</sub> = p² / (2 · (m<sub>1</sub> + m<sub>2</sub>)) = {=p*p} / {=2*(m1+m2)} ≈ {=Ef:1} J.",
        "Dönüşen enerji: ΔE = E<sub>0</sub> − E<sub>son</sub> ≈ {dE:0} J. Sağlama: ΔE = ½ · m<sub>1</sub>m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>) · (v<sub>1</sub> + v<sub>2</sub>)² = ½ · {=m1*m2} / {=m1+m2} · {=(v1+v2)^2} ≈ {dE:0} J. (Sık hatalar: zıt yönlü momentumları toplamak; ortak hızı hızların ortalaması sanmak; kayıp yerine son enerjiyi vermek.)",
      ],
      en: [
        "Take east as positive. External impulses are negligible during the collision, so the total momentum is conserved: p = {m1} · {v1} + {m2} · (−{v2}) = {=m1*v1} − {=m2*v2} = {p} kg·m/s.",
        "Common velocity: V = p / (m<sub>1</sub> + m<sub>2</sub>) = {p} / {=m1+m2} ≈ {=p/(m1+m2):2} m/s ({if:p > 0|east|west}).",
        "Initial kinetic energy: E<sub>0</sub> = ½ · {m1} · {v1}² + ½ · {m2} · {v2}² = {=0.5*m1*v1*v1} + {=0.5*m2*v2*v2} = {E0} J.",
        "Final kinetic energy: E<sub>final</sub> = p² / (2 · (m<sub>1</sub> + m<sub>2</sub>)) = {=p*p} / {=2*(m1+m2)} ≈ {=Ef:1} J.",
        "Energy converted: ΔE = E<sub>0</sub> − E<sub>final</sub> ≈ {dE:0} J. Check: ΔE = ½ · m<sub>1</sub>m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>) · (v<sub>1</sub> + v<sub>2</sub>)² = ½ · {=m1*m2} / {=m1+m2} · {=(v1+v2)^2} ≈ {dE:0} J. (Common mistakes: adding opposite momenta; taking the common speed as the average of the speeds; giving the final energy instead of the loss.)",
      ],
      de: [
        "Osten sei positiv. Äußere Kraftstöße sind beim Stoß vernachlässigbar, der Gesamtimpuls bleibt erhalten: p = {m1} · {v1} + {m2} · (−{v2}) = {=m1*v1} − {=m2*v2} = {p} kg·m/s.",
        "Gemeinsame Geschwindigkeit: V = p / (m<sub>1</sub> + m<sub>2</sub>) = {p} / {=m1+m2} ≈ {=p/(m1+m2):2} m/s ({if:p > 0|nach Osten|nach Westen}).",
        "Anfängliche kinetische Energie: E<sub>0</sub> = ½ · {m1} · {v1}² + ½ · {m2} · {v2}² = {=0.5*m1*v1*v1} + {=0.5*m2*v2*v2} = {E0} J.",
        "Kinetische Energie danach: E<sub>nach</sub> = p² / (2 · (m<sub>1</sub> + m<sub>2</sub>)) = {=p*p} / {=2*(m1+m2)} ≈ {=Ef:1} J.",
        "Umgewandelte Energie: ΔE = E<sub>0</sub> − E<sub>nach</sub> ≈ {dE:0} J. Probe: ΔE = ½ · m<sub>1</sub>m<sub>2</sub> / (m<sub>1</sub> + m<sub>2</sub>) · (v<sub>1</sub> + v<sub>2</sub>)² = ½ · {=m1*m2} / {=m1+m2} · {=(v1+v2)^2} ≈ {dE:0} J. (Häufige Fehler: entgegengesetzte Impulse addieren; die gemeinsame Geschwindigkeit als Mittelwert der Geschwindigkeiten nehmen; die Endenergie statt des Verlusts angeben.)",
      ],
    },
    "fiz11-momentum-dik-carpisma-yargi": {
      tr: [
        "Momentum vektörel olarak korunur. Doğu bileşeni: p<sub>K</sub> = {m1} · {v1} = {p1} kg·m/s; kuzey bileşeni: p<sub>L</sub> = {m2} · {v2} = {p2} kg·m/s.",
        "Toplam momentumun büyüklüğü: p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2)} kg·m/s. Ortak sürat V = p / (m<sub>K</sub> + m<sub>L</sub>) = {=sqrt(p1*p1+p2*p2)} / {=m1+m2} = {=V:2} m/s. Momentumları skaler toplamak ({=Vw:1} m/s) yanlıştır → I. yargı {if:t1|doğru|yanlış}.",
        "Hareket doğrultusunun doğuyla yaptığı açı için tan α = p<sub>L</sub> / p<sub>K</sub> = {p2} / {p1}. {if:p2 > p1|p<sub>L</sub> &gt; p<sub>K</sub> olduğundan α &gt; 45°|p<sub>L</sub> &lt; p<sub>K</sub> olduğundan α &lt; 45°} (süratler değil momentumlar karşılaştırılır) → II. yargı {if:t2|doğru|yanlış}.",
        "Ortak sürat {=V:2} m/s; K'nin ilk sürati {v1} m/s, L'nin ilk sürati {v2} m/s → III. yargı {if:t3|doğru|yanlış}.",
      ],
      en: [
        "Momentum is conserved as a vector. East component: p<sub>K</sub> = {m1} · {v1} = {p1} kg·m/s; north component: p<sub>L</sub> = {m2} · {v2} = {p2} kg·m/s.",
        "Magnitude of the total momentum: p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2)} kg·m/s. Common speed V = p / (m<sub>K</sub> + m<sub>L</sub>) = {=sqrt(p1*p1+p2*p2)} / {=m1+m2} = {=V:2} m/s. Adding the momenta as scalars ({=Vw:1} m/s) is wrong → statement I is {if:t1|true|false}.",
        "For the angle with east, tan α = p<sub>L</sub> / p<sub>K</sub> = {p2} / {p1}. {if:p2 > p1|Since p<sub>L</sub> &gt; p<sub>K</sub>, α &gt; 45°|Since p<sub>L</sub> &lt; p<sub>K</sub>, α &lt; 45°} (compare momenta, not speeds) → statement II is {if:t2|true|false}.",
        "Common speed {=V:2} m/s; initial speed of K {v1} m/s, of L {v2} m/s → statement III is {if:t3|true|false}.",
      ],
      de: [
        "Der Impuls bleibt als Vektor erhalten. Ostkomponente: p<sub>K</sub> = {m1} · {v1} = {p1} kg·m/s; Nordkomponente: p<sub>L</sub> = {m2} · {v2} = {p2} kg·m/s.",
        "Betrag des Gesamtimpulses: p = √({p1}² + {p2}²) = {=sqrt(p1*p1+p2*p2)} kg·m/s. Gemeinsame Geschwindigkeit V = p / (m<sub>K</sub> + m<sub>L</sub>) = {=sqrt(p1*p1+p2*p2)} / {=m1+m2} = {=V:2} m/s. Die Impulse als Zahlen zu addieren ({=Vw:1} m/s) ist falsch → Aussage I ist {if:t1|richtig|falsch}.",
        "Für den Winkel mit Osten gilt tan α = p<sub>L</sub> / p<sub>K</sub> = {p2} / {p1}. {if:p2 > p1|Wegen p<sub>L</sub> &gt; p<sub>K</sub> ist α &gt; 45°|Wegen p<sub>L</sub> &lt; p<sub>K</sub> ist α &lt; 45°} (Impulse vergleichen, nicht Geschwindigkeiten) → Aussage II ist {if:t2|richtig|falsch}.",
        "Gemeinsame Geschwindigkeit {=V:2} m/s; Anfangsgeschwindigkeit von K {v1} m/s, von L {v2} m/s → Aussage III ist {if:t3|richtig|falsch}.",
      ],
    },
    "fiz11-momentum-durma-suresi-siralama": {
      tr: [
        "İtme–momentum: F · t = Δp. Cisim durduğunda Δp = p olduğundan t = p / F; F hepsinde aynı → durma süresi momentumla orantılıdır.",
        "Momentum ile kinetik enerji ilişkisi: E = p² / (2m) → p = √(2 · m · E). Süreleri karşılaştırmak için m · E çarpımlarını karşılaştırmak yeter.",
        "m · E: K → {mK} · {EK} = {aK}, L → {mL} · {EL} = {aL}, M → {mM} · {EM} = {aM}.",
        "Çarpımı büyük olanın momentumu, dolayısıyla durma süresi büyüktür. (Dikkat: kinetik enerjiye göre sıralama durma süresini değil durma yolunu verir, çünkü F · x = E.)",
      ],
      en: [
        "Impulse–momentum: F · t = Δp. When the object stops, Δp = p, so t = p / F; F is the same for all → the stopping time is proportional to the momentum.",
        "Momentum and kinetic energy: E = p² / (2m) → p = √(2 · m · E). To compare the times it is enough to compare the products m · E.",
        "m · E: K → {mK} · {EK} = {aK}, L → {mL} · {EL} = {aL}, M → {mM} · {EM} = {aM}.",
        "The larger the product, the larger the momentum and hence the stopping time. (Careful: ordering by kinetic energy gives the stopping distance, not the time, because F · x = E.)",
      ],
      de: [
        "Kraftstoß und Impuls: F · t = Δp. Beim Anhalten ist Δp = p, also t = p / F; F ist für alle gleich → die Bremszeit ist proportional zum Impuls.",
        "Impuls und kinetische Energie: E = p² / (2m) → p = √(2 · m · E). Zum Vergleich der Zeiten genügt der Vergleich der Produkte m · E.",
        "m · E: K → {mK} · {EK} = {aK}, L → {mL} · {EL} = {aL}, M → {mM} · {EM} = {aM}.",
        "Je größer das Produkt, desto größer der Impuls und damit die Bremszeit. (Achtung: Die Reihenfolge nach der kinetischen Energie liefert den Bremsweg, nicht die Zeit, denn F · x = E.)",
      ],
    },
  });
})();
