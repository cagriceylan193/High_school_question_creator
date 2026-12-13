// FİZİK · kuvvet (11. sınıf) — K14 aile-50 (#108), açık uçlu (yazılı) kalıplar.
//   temas-itme : birbirine değen iki cismin ortak ivmesi ve temas kuvveti (yatay sürtünmeli/sürtünmesiz, düşey, eğik, farklı μ).
//   rampa-yukari-kayma : rampada yukarı kayan cismin yavaşlaması, durma yolu, geri kayma ivmesi ve geri kayma koşulu.
//   statik-kinetik-esik : aynı cismin kaymadığı ve kaydığı iki durum; en büyük statik sürtünme, gerçek sürtünme, kayarken ivme.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile50.js) yeniden hesaplar.
(function () {
  "use strict";

  // ================= yazili-kuvvet-temas-itme =================
  // Birbirine değen iki cisim tek kuvvetle itilir. 1) ortak ivme, 2) cisimler arasındaki temas kuvveti, 3) temas kuvvetinin F'den
  // neden küçük olduğu (serbest cisim diyagramı). Her kurguda F, a ve Fc tanımlıdır.
  {
    const { X, L3, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    QB.add({
      id: "yazili-kuvvet-temas-itme", subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
      aile: "kuvvet-temas-itme", outcome: "FİZ.11.1.5",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s²", answer: "a", decimals: 2,
          text: L3("İki cismin birlikte kazandığı ivme kaç m/s²'dir?", "What acceleration do the two objects have together, in m/s²?", "Welche gemeinsame Beschleunigung haben die beiden Körper, in m/s²?"),
          solution: L3("İki cisim birlikte tek sistem: F<sub>net</sub> = (m<sub>1</sub> + m<sub>2</sub>)·a → a = {=a:2} m/s².", "Treat the two objects as one system: F<sub>net</sub> = (m<sub>1</sub> + m<sub>2</sub>)·a → a = {=a:2} m/s².", "Beide Körper als ein System: F<sub>res</sub> = (m<sub>1</sub> + m<sub>2</sub>)·a → a = {=a:2} m/s².") },
        { kind: "number", points: 3, unit: "N", answer: "Fc", decimals: 1,
          text: L3("İki cismin birbirine uyguladığı temas kuvveti kaç N'dir?", "What is the contact force between the two objects, in N?", "Wie groß ist die Kontaktkraft zwischen den beiden Körpern, in N?"),
          solution: L3("Yalnız itilen (F'nin doğrudan etkimediği) cisim için Newton'ın 2. yasası: temas kuvveti bu cismi aynı ivmeyle hızlandırır → F<sub>t</sub> = {=Fc:1} N.", "Newton's second law for the pushed object alone (F does not act on it directly): the contact force gives it the same acceleration → F<sub>c</sub> = {=Fc:1} N.", "Zweites newtonsches Gesetz nur für den geschobenen Körper (F greift nicht direkt an ihm an): Die Kontaktkraft gibt ihm dieselbe Beschleunigung → F<sub>K</sub> = {=Fc:1} N.") },
        { kind: "text", points: 3,
          text: L3("Temas kuvveti neden uygulanan F kuvvetinden küçüktür? Serbest cisim diyagramı düşüncesiyle açıklayınız.", "Why is the contact force smaller than the applied force F? Explain using free-body diagrams.", "Warum ist die Kontaktkraft kleiner als die angreifende Kraft F? Begründe mit Freikörperbildern."),
          model: L3("F iki cismin toplam kütlesini (ve her ikisine etkiyen diğer kuvvetleri) birlikte hızlandırır. Temas kuvveti ise yalnız F'nin doğrudan etkimediği cismi aynı ivmeyle hızlandırmak ve ona etkiyen diğer kuvvetleri karşılamak zorundadır. Bu cismin kütlesi toplam kütleden küçük olduğu için F<sub>t</sub> = {=Fc:1} N, F = {F} N'den küçüktür.",
            "F accelerates the total mass of both objects (and balances the other forces on both). The contact force only has to give the object that F does not touch the same acceleration and balance the other forces on that object. Its mass is less than the total, so F<sub>c</sub> = {=Fc:1} N is smaller than F = {F} N.",
            "F beschleunigt die Gesamtmasse beider Körper (und gleicht die übrigen Kräfte auf beide aus). Die Kontaktkraft muss nur den Körper, an dem F nicht angreift, gleich stark beschleunigen und die übrigen Kräfte auf ihn ausgleichen. Seine Masse ist kleiner als die Gesamtmasse, daher ist F<sub>K</sub> = {=Fc:1} N kleiner als F = {F} N."),
          rubric: [
            { points: 1, text: L3("İki cisim için ayrı serbest cisim diyagramı düşünür (F yalnız birine etkir).", "Considers separate free-body diagrams (F acts on only one object).", "Betrachtet getrennte Freikörperbilder (F greift nur an einem Körper an).") },
            { points: 1, text: L3("Temas kuvvetinin yalnız diğer cismi hızlandırdığını söyler.", "States that the contact force accelerates only the other object.", "Sagt, dass die Kontaktkraft nur den anderen Körper beschleunigt.") },
            { points: 1, text: L3("Kütle farkını (m<sub>2</sub> < m<sub>1</sub> + m<sub>2</sub>) gerekçe olarak kullanır.", "Uses the mass comparison (m<sub>2</sub> < m<sub>1</sub> + m<sub>2</sub>) as the reason.", "Nutzt den Massenvergleich (m<sub>2</sub> < m<sub>1</sub> + m<sub>2</sub>) als Begründung.") },
          ] },
      ],
      scenarios: [
        { // k1 depo: sürtünmeli zeminde yan yana iki koli, arkadaki itiliyor
          vars: { F: { values: [120, 150, 180, 240] }, m1: { values: [20, 30, 40] }, m2: { values: [10, 15, 20] }, mu: { values: [0.1, 0.2, 0.25] },
            a: "F / (m1 + m2) - 10 * mu", Fc: "m2 * (a + 10 * mu)" },
          where: ["a >= 0.5", "a <= 4", ex("a", 2), ex("Fc", 1)],
          figure: (v, f) => {
            const s = f.svg(340, 150), yg = 116, h1 = 30 + v.m1 * 0.6, h2 = 26 + v.m2 * 0.6;
            s.add(f.zemin("plain", 14, 326, yg), f.rect(110, yg - h1, 76, h1, "obj", 2), f.rect(186, yg - h2, 64, h2, "obj", 2));
            s.add(f.arrow(48, yg - h1 / 2, 106, yg - h1 / 2, "acc", 8), lg(f, 76, yg - h1 / 2 - 14, "F = " + f.$("F") + " N", "middle", "b"));
            s.add(lg(f, 148, yg - h1 - 12, "m₁ = " + f.$("m1") + " kg", "middle"), lg(f, 218, yg - h2 - 12, "m₂ = " + f.$("m2") + " kg", "middle"), lg(f, 14, 16, "μₖ = " + f.$("mu")));
            return s;
          },
          text: X((w) => w("Bir depoda yatay zeminde yan yana duran {m1} kg ve {m2} kg kütleli iki koli, arkadaki koliye uygulanan {F} N'luk yatay kuvvetle birlikte itiliyor. Her iki koli ile zemin arasındaki kinetik sürtünme katsayısı μₖ = {mu} olarak veriliyor (g = 10 m/s²).",
            "In a warehouse, two boxes of {m1} kg and {m2} kg standing side by side on a horizontal floor are pushed together by a horizontal force of {F} N applied to the rear box. The coefficient of kinetic friction between each box and the floor is {mu} (g = 10 m/s²).",
            "In einem Lager werden zwei nebeneinander auf waagerechtem Boden stehende Kartons von {m1} kg und {m2} kg mit einer waagerechten Kraft von {F} N am hinteren Karton gemeinsam geschoben. Die Gleitreibungszahl zwischen jedem Karton und dem Boden beträgt {mu} (g = 10 m/s²).")),
        },
        { // k2 buz pisti: sürtünmesiz buzda arka arkaya iki kızak
          vars: { F: { values: [40, 60, 80, 90] }, m1: { values: [15, 20, 25] }, m2: { values: [10, 20, 30] },
            a: "F / (m1 + m2)", Fc: "m2 * a" },
          where: ["a >= 0.5", ex("a", 2), ex("Fc", 1)],
          figure: (v, f) => {
            const s = f.svg(340, 140), yg = 110, kizak = (x, w) => f.rect(x, yg - 34, w, 22, "obj", 4) + f.line(x + 2, yg - 4, x + w - 2, yg - 4, "ln thick") + f.line(x + 10, yg - 12, x + 10, yg - 4) + f.line(x + w - 10, yg - 12, x + w - 10, yg - 4);
            s.add(f.line(14, yg, 326, yg), lg(f, 320, yg + 14, FC(f, "buz (sürtünmesiz)", "ice (frictionless)", "Eis (reibungsfrei)"), "end"), kizak(110, 80), kizak(190, 70));
            s.add(f.arrow(50, yg - 23, 106, yg - 23, "acc", 8), lg(f, 78, yg - 38, "F = " + f.$("F") + " N", "middle", "b"));
            s.add(lg(f, 150, yg - 50, "m₁ = " + f.$("m1") + " kg", "middle"), lg(f, 225, yg - 50, "m₂ = " + f.$("m2") + " kg", "middle"));
            return s;
          },
          text: X((w) => w("Sürtünmesi önemsiz bir buz pistinde arka arkaya duran ve birbirine değen iki kızağın kütleleri {m1} kg (arkadaki) ve {m2} kg'dır (öndeki). Bir antrenör arkadaki kızağa {F} N'luk yatay kuvvet uygulayarak ikisini birlikte itiyor.",
            "On an ice rink with negligible friction, two sleds touching one behind the other have masses {m1} kg (rear) and {m2} kg (front). A coach pushes the rear sled with a horizontal force of {F} N, so both move together.",
            "Auf einer Eisbahn mit vernachlässigbarer Reibung stehen zwei sich berührende Schlitten hintereinander; ihre Massen sind {m1} kg (hinten) und {m2} kg (vorn). Ein Trainer schiebt den hinteren Schlitten mit einer waagerechten Kraft von {F} N, sodass sich beide gemeinsam bewegen.")),
        },
        { // k3 forklift: üst üste iki sandık yukarı doğru ivmeyle kaldırılıyor (temas = üstteki sandığa tepki)
          vars: { F: { values: [450, 480, 500, 550, 600, 660, 720, 750, 800, 900] }, m1: { values: [30, 40, 50] }, m2: { values: [10, 20] },
            a: "F / (m1 + m2) - 10", Fc: "m2 * (a + 10)" },
          where: ["a >= 0.5", "a <= 4", ex("a", 2), ex("Fc", 1)],
          figure: (v, f) => {
            const s = f.svg(340, 200), xm = 96, yf = 150, h1 = 30 + v.m1 * 0.3, h2 = 22 + v.m2 * 0.4;
            s.add(f.zemin("plain", 14, 326, 186), f.rect(xm - 10, 20, 10, 166, "obj"), f.rect(xm, yf, 130, 6, "obj"), f.rect(118, yf - h1, 92, h1, "obj", 2), f.rect(130, yf - h1 - h2, 68, h2, "obj", 2));
            s.add(f.arrow(176, yf + 34, 176, yf + 8, "acc", 8), lg(f, 186, yf + 22, "F = " + f.$("F") + " N", "start", "b"));
            s.add(lg(f, 164, yf - h1 / 2, "m₁ = " + f.$("m1") + " kg", "middle"), lg(f, 206, yf - h1 - h2 / 2, "m₂ = " + f.$("m2") + " kg", "start"), lg(f, 14, 16, FC(f, "çatal yukarı doğru hızlanıyor", "fork speeding up upwards", "Gabel beschleunigt nach oben")));
            return s;
          },
          text: X((w) => w("Bir forkliftin çatalı üzerinde {m1} kg kütleli bir sandık, onun üstünde de {m2} kg kütleli ikinci bir sandık duruyor. Çatal, alttaki sandığa düşey yukarı yönde toplam F = {F} N'luk kuvvet uygulayarak iki sandığı birlikte yukarı doğru hızlandırıyor. Bu soruda 'temas kuvveti', alttaki sandığın üstteki sandığa uyguladığı kuvvettir (g = 10 m/s²).",
            "On the fork of a forklift there is a crate of {m1} kg with a second crate of {m2} kg on top of it. The fork exerts a total vertical upward force F = {F} N on the lower crate and speeds both crates up upwards together. Here the 'contact force' is the force the lower crate exerts on the upper crate (g = 10 m/s²).",
            "Auf der Gabel eines Gabelstaplers steht eine Kiste von {m1} kg und darauf eine zweite Kiste von {m2} kg. Die Gabel übt auf die untere Kiste insgesamt die senkrecht nach oben gerichtete Kraft F = {F} N aus und beschleunigt beide Kisten gemeinsam nach oben. Mit 'Kontaktkraft' ist hier die Kraft der unteren auf die obere Kiste gemeint (g = 10 m/s²).")),
        },
        { // k4 sürtünmesiz rampada yukarı itilen iki blok (37°)
          vars: { F: { values: [80, 90, 100, 120, 140, 150, 160, 180, 200] }, m1: { values: [4, 5, 6, 8] }, m2: { values: [2, 4, 5] },
            a: "F / (m1 + m2) - 6", Fc: "m2 * (a + 6)" },
          where: ["a >= 0.5", "a <= 6", ex("a", 2), ex("Fc", 1)],
          figure: (v, f) => {
            const s = f.svg(340, 196), x0 = 50, y0 = 180, L = 270, u = [0.8, -0.6], n = [-0.6, -0.8];
            const P = (d, h) => [x0 + u[0] * d + n[0] * h, y0 + u[1] * d + n[1] * h], blok = (d1, d2, h) => f.poly([P(d1, 0), P(d2, 0), P(d2, h), P(d1, h)], "obj");
            s.add(f.poly([[x0, y0], [x0 + 0.8 * L, y0], [x0 + 0.8 * L, y0 - 0.6 * L]], "ln"), blok(110, 160, 30), blok(160, 200, 24));
            s.add(f.arrow(...P(52, 15), ...P(106, 15), "acc", 8), lg(f, ...P(70, 34), "F = " + f.$("F") + " N", "end", "b"));
            s.add(f.path(`M ${x0 + 40} ${y0} A 40 40 0 0 0 ${(x0 + 32).toFixed(1)} ${(y0 - 24).toFixed(1)}`, "thin"), lg(f, x0 + 50, y0 - 10, "37°"));
            s.add(lg(f, ...P(135, 46), "m₁ = " + f.$("m1") + " kg", "end"), lg(f, ...P(186, 40), "m₂ = " + f.$("m2") + " kg", "end"), lg(f, 14, 16, FC(f, "sürtünmesiz rampa", "frictionless ramp", "reibungsfreie Rampe")));
            return s;
          },
          text: X((w) => w("Eğim açısı 37° olan sürtünmesiz bir rampada, birbirine değen {m1} kg ve {m2} kg kütleli iki blok, alttaki bloğa rampaya paralel olarak uygulanan {F} N'luk kuvvetle rampa boyunca yukarı doğru birlikte itiliyor (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8).",
            "On a frictionless ramp inclined at 37°, two touching blocks of {m1} kg and {m2} kg are pushed together up the ramp by a force of {F} N applied to the lower block parallel to the ramp (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8).",
            "Auf einer reibungsfreien Rampe mit 37° Neigung werden zwei sich berührende Blöcke von {m1} kg und {m2} kg mit einer rampenparallelen Kraft von {F} N am unteren Block gemeinsam die Rampe hinaufgeschoben (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8).")),
        },
        { // k5 masada farklı yüzeyli iki blok: arkadaki tahta, öndeki kauçuk tabanlı (farklı sürtünme katsayıları)
          vars: { F: { values: [20, 24, 30, 36] }, m1: { values: [1, 2] }, m2: { values: [1, 1.5, 2] }, mu1: { values: [0.2] }, mu2: { values: [0.4, 0.5] },
            a: "(F - 10 * mu1 * m1 - 10 * mu2 * m2) / (m1 + m2)", Fc: "m2 * a + 10 * mu2 * m2" },
          where: ["a >= 0.5", ex("a", 2), ex("Fc", 1)],
          figure: (v, f) => {
            const s = f.svg(340, 160), yt = 96;
            s.add(f.rect(30, yt, 280, 8, "obj"), f.line(50, yt + 8, 50, 150), f.line(290, yt + 8, 290, 150), f.rect(120, yt - 36, 70, 36, "obj", 2), f.rect(190, yt - 30, 60, 30, "obj", 2), f.line(191, yt - 2, 249, yt - 2, "ln thick"));
            s.add(f.arrow(66, yt - 18, 116, yt - 18, "acc", 8), lg(f, 90, yt - 34, "F = " + f.$("F") + " N", "middle", "b"));
            s.add(lg(f, 155, yt - 52, FC(f, "tahta ", "wood ", "Holz ") + f.$("m1") + " kg", "middle"), lg(f, 222, yt - 46, FC(f, "kauçuk ", "rubber ", "Gummi ") + f.$("m2") + " kg", "middle"));
            s.add(lg(f, 155, yt + 22, "μ₁ = " + f.$("mu1"), "middle"), lg(f, 222, yt + 22, "μ₂ = " + f.$("mu2"), "middle"));
            return s;
          },
          text: X((w) => w("Yatay bir masada {m1} kg kütleli tahta bir blok ile onun önünde duran, tabanı kauçuk kaplı {m2} kg kütleli ikinci bir blok birbirine değiyor. Tahta bloğa uygulanan {F} N'luk yatay kuvvetle iki blok birlikte kayıyor. Kinetik sürtünme katsayıları tahta blok için {mu1}, kauçuk tabanlı blok için {mu2} olarak veriliyor (g = 10 m/s²).",
            "On a horizontal table, a wooden block of {m1} kg touches a second block of {m2} kg in front of it whose base is covered with rubber. A horizontal force of {F} N applied to the wooden block makes both blocks slide together. The coefficients of kinetic friction are {mu1} for the wooden block and {mu2} for the rubber-based block (g = 10 m/s²).",
            "Auf einem waagerechten Tisch berührt ein Holzblock von {m1} kg einen davor stehenden zweiten Block von {m2} kg mit gummierter Unterseite. Eine waagerechte Kraft von {F} N am Holzblock lässt beide Blöcke gemeinsam gleiten. Die Gleitreibungszahlen sind {mu1} für den Holzblock und {mu2} für den gummierten Block (g = 10 m/s²).")),
        },
      ],
    });
  }

  // ================= yazili-kuvvet-rampa-yukari-kayma =================
  // Rampa boyunca yukarı doğru v₀ ile kaydırılan cisim: 1) çıkışta yavaşlama ivmesi g(sinθ + μₖcosθ), 2) durana kadar yol,
  // 3) geri kayarken ivme g(sinθ − μₖcosθ), 4) neden geri kaydığı (m·g·sinθ > μₛ·m·g·cosθ). Tüm kurgularda μₛ < tanθ.
  {
    const { X, L3, FC } = QB.ORTAK;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    const yarimDegil = (e, d) => `abs(${10 ** d} * (${e}) - floor(${10 ** d} * (${e})) - 0.5) > 0.02`;
    // rampa: sol alt köşe (x0, y0), eğik kenar boyu L, açı (37 | 53); P(d, h) eğik kenar boyunca d, dik yukarı h
    const rampa = (f, x0, y0, L, al) => {
      const c = al === 37 ? 0.8 : 0.6, sn = al === 37 ? 0.6 : 0.8, u = [c, -sn], n = [-sn, -c];
      const P = (d, h) => [x0 + u[0] * d + n[0] * h, y0 + u[1] * d + n[1] * h];
      const g = f.poly([[x0, y0], [x0 + c * L, y0], [x0 + c * L, y0 - sn * L]], "ln") +
        f.path(`M ${x0 + 34} ${y0} A 34 34 0 0 0 ${(x0 + 34 * c).toFixed(1)} ${(y0 - 34 * sn).toFixed(1)}`, "thin") + lg(f, x0 + 42, y0 - 10, al + "°");
      return { g, P, blok: (d1, d2, h, cls = "obj") => f.poly([P(d1, 0), P(d2, 0), P(d2, h), P(d1, h)], cls) };
    };
    const ortak = (al) => ({ sn: al === 37 ? 0.6 : 0.8, cs: al === 37 ? 0.8 : 0.6 });
    QB.add({
      id: "yazili-kuvvet-rampa-yukari-kayma", subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
      aile: "kuvvet-rampa-yukari-kayma", outcome: "FİZ.11.1.7",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m/s²", answer: "au", decimals: 2,
          text: L3("Cisim rampa boyunca yukarı çıkarken yavaşlama ivmesinin büyüklüğü kaç m/s²'dir?", "While the object moves up the ramp, what is the magnitude of its deceleration, in m/s²?", "Wie groß ist der Betrag der Verzögerung, während der Körper die Rampe hinaufgleitet, in m/s²?"),
          solution: L3("Yukarı çıkarken ağırlığın rampa bileşeni ve kinetik sürtünme ikisi de aşağı yönlüdür: a = g·(sinθ + μₖ·cosθ) = 10·({=sn} + {mu}·{=cs}) = {=au:2} m/s².", "Going up, both the component of the weight along the ramp and kinetic friction point down the ramp: a = g·(sinθ + μₖ·cosθ) = 10·({=sn} + {mu}·{=cs}) = {=au:2} m/s².", "Beim Hinaufgleiten zeigen Hangabtriebskraft und Gleitreibung beide hangabwärts: a = g·(sinθ + μ<sub>G</sub>·cosθ) = 10·({=sn} + {mu}·{=cs}) = {=au:2} m/s².") },
        { kind: "number", points: 2, unit: "m", answer: "d", decimals: 2,
          text: L3("Cisim durana kadar rampa boyunca kaç m yol alır?", "How far along the ramp does the object travel before it stops, in m?", "Welche Strecke legt der Körper entlang der Rampe bis zum Stillstand zurück, in m?"),
          solution: L3("v² = v₀² − 2·a·d ve son hız 0: d = v₀² / (2·a) = {v}² / (2·{=au:2}) = {=d:2} m.", "v² = v₀² − 2·a·d with final speed 0: d = v₀² / (2·a) = {v}² / (2·{=au:2}) = {=d:2} m.", "v² = v₀² − 2·a·d mit Endgeschwindigkeit 0: d = v₀² / (2·a) = {v}² / (2·{=au:2}) = {=d:2} m.") },
        { kind: "number", points: 2, unit: "m/s²", answer: "ad", decimals: 2,
          text: L3("Cisim durduktan sonra rampa boyunca geri kayıyor. Aşağı kayarken ivmesinin büyüklüğü kaç m/s²'dir?", "After stopping, the object slides back down the ramp. What is the magnitude of its acceleration while sliding down, in m/s²?", "Nach dem Stillstand rutscht der Körper die Rampe wieder hinab. Wie groß ist der Betrag seiner Beschleunigung beim Hinabrutschen, in m/s²?"),
          solution: L3("Aşağı kayarken kinetik sürtünme yukarı yönlüdür: a = g·(sinθ − μₖ·cosθ) = 10·({=sn} − {mu}·{=cs}) = {=ad:2} m/s².", "Sliding down, kinetic friction points up the ramp: a = g·(sinθ − μₖ·cosθ) = 10·({=sn} − {mu}·{=cs}) = {=ad:2} m/s².", "Beim Hinabrutschen zeigt die Gleitreibung hangaufwärts: a = g·(sinθ − μ<sub>G</sub>·cosθ) = 10·({=sn} − {mu}·{=cs}) = {=ad:2} m/s².") },
        { kind: "text",
          text: L3("Cisim en üst noktada bir an durduktan sonra neden orada kalmayıp geri kayar? Kuvvetleri sayısal olarak karşılaştırarak açıklayınız.", "Why does the object not stay at the highest point after stopping there for an instant, but slide back? Explain by comparing the forces numerically.", "Warum bleibt der Körper am höchsten Punkt nach dem kurzen Stillstand nicht liegen, sondern rutscht zurück? Begründe durch einen Zahlenvergleich der Kräfte."),
          model: L3("Durduğu anda cismi aşağı çeken ağırlık bileşeni m·g·sinθ = {=Wx:1} N'dir. Statik sürtünme en fazla μₛ·m·g·cosθ = {=fs:1} N olabilir. {=Wx:1} N > {=fs:1} N olduğundan statik sürtünme cismi tutamaz ve cisim geri kayar (μₛ = {ms} < tanθ).",
            "At the instant it stops, the component of the weight pulling it down the ramp is m·g·sinθ = {=Wx:1} N. Static friction can be at most μₛ·m·g·cosθ = {=fs:1} N. Since {=Wx:1} N > {=fs:1} N, static friction cannot hold the object and it slides back (μₛ = {ms} < tanθ).",
            "Im Moment des Stillstands zieht die Hangabtriebskraft m·g·sinθ = {=Wx:1} N den Körper hinab. Die Haftreibung kann höchstens μ<sub>H</sub>·m·g·cosθ = {=fs:1} N betragen. Da {=Wx:1} N > {=fs:1} N, kann die Haftreibung den Körper nicht halten, und er rutscht zurück (μ<sub>H</sub> = {ms} < tanθ)."),
          rubric: [
            { points: 1, text: L3("Ağırlığın rampa bileşenini doğru hesaplar.", "Calculates the component of the weight along the ramp correctly.", "Berechnet die Hangabtriebskraft richtig.") },
            { points: 1, text: L3("En büyük statik sürtünmeyi μₛ·N ile hesaplar.", "Calculates the maximum static friction as μₛ·N.", "Berechnet die maximale Haftreibung mit μ<sub>H</sub>·F<sub>N</sub>.") },
            { points: 1, text: L3("İkisini karşılaştırıp geri kayma sonucuna varır.", "Compares the two and concludes that it slides back.", "Vergleicht beide und folgert, dass er zurückrutscht.") },
          ] },
      ],
      scenarios: [
        { // k1 depo: koli eğimli yükleme rampasında yukarı doğru itilip bırakılıyor
          vars: { m: { values: [4, 5, 8, 10] }, v: { values: [4, 5, 6, 8] }, mu: { values: [0.25, 0.5] }, ms: { values: [0.6] }, al: { values: [37] }, sn: "0.6", cs: "0.8",
            au: "10 * (sn + mu * cs)", d: "v^2 / (2 * au)", ad: "10 * (sn - mu * cs)", Wx: "m * 10 * sn", fs: "ms * m * 10 * cs" },
          where: [yarimDegil("d", 2)],
          figure: (v, f) => {
            const s = f.svg(340, 196), R = rampa(f, 30, 180, 250, 37);
            s.add(R.g, f.rect(230, 30, 100, 10, "obj"), R.blok(60, 100, 30), f.arrow(...R.P(80, 42), ...R.P(140, 42), "acc", 8), lg(f, ...R.P(112, 60), "v₀ = " + f.$("v") + " m/s", "end", "b"));
            s.add(lg(f, 14, 16, "m = " + f.$("m") + " kg,  μₖ = " + f.$("mu") + ",  μₛ = " + f.$("ms")), lg(f, 280, 54, FC(f, "yükleme yeri", "loading bay", "Ladefläche"), "middle"));
            return s;
          },
          text: X((w) => w("Bir depo çalışanı, kütlesi {m} kg olan bir koliyi eğim açısı 37° olan yükleme rampasının alt ucunda rampa boyunca yukarı doğru v₀ = {v} m/s hızla iterek bırakıyor. Koli ile rampa arasında kinetik sürtünme katsayısı {mu}, statik sürtünme katsayısı {ms} olarak veriliyor; koli rampanın üst ucuna ulaşmadan duruyor (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8).",
            "A warehouse worker pushes a {m} kg box up a loading ramp inclined at 37° and releases it at the bottom with speed v₀ = {v} m/s along the ramp. The coefficient of kinetic friction between box and ramp is {mu} and the coefficient of static friction is {ms}; the box stops before reaching the top of the ramp (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8).",
            "Ein Lagerarbeiter stößt einen Karton von {m} kg am unteren Ende einer um 37° geneigten Laderampe an und lässt ihn mit v₀ = {v} m/s rampenaufwärts los. Die Gleitreibungszahl zwischen Karton und Rampe beträgt {mu}, die Haftreibungszahl {ms}; der Karton bleibt vor dem oberen Ende stehen (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8).")),
        },
        { // k2 kayakçı: düzlükten gelip karlı yokuşa hızla giriyor, kayaklarla yukarı kayıyor
          vars: { m: { values: [60, 70, 80] }, v: { values: [8, 10, 12] }, mu: { values: [0.05, 0.1] }, ms: { values: [0.15] }, al: { values: [37] }, sn: "0.6", cs: "0.8",
            au: "10 * (sn + mu * cs)", d: "v^2 / (2 * au)", ad: "10 * (sn - mu * cs)", Wx: "m * 10 * sn", fs: "ms * m * 10 * cs" },
          where: [yarimDegil("d", 2)],
          figure: (v, f) => {
            const s = f.svg(340, 196), R = rampa(f, 110, 180, 230, 37), [xs, ys] = R.P(40, 0);
            s.add(f.line(14, 180, 110, 180), R.g, f.line(...R.P(22, 3), ...R.P(62, 3), "ln thick"), f.kisi(xs, ys - 4, 44, 1), f.arrow(...R.P(70, 26), ...R.P(124, 26), "acc", 8));
            s.add(lg(f, ...R.P(100, 46), "v₀ = " + f.$("v") + " m/s", "end", "b"), lg(f, 14, 16, "m = " + f.$("m") + " kg,  μₖ = " + f.$("mu") + ",  μₛ = " + f.$("ms")), lg(f, 20, 166, FC(f, "kar", "snow", "Schnee")));
            return s;
          },
          text: X((w) => w("Düz bir pistten gelen ve kütlesi donanımıyla birlikte {m} kg olan bir kayakçı, eğim açısı 37° olan karlı bir yokuşun eteğine v₀ = {v} m/s hızla giriyor ve batonlarını kullanmadan yokuş yukarı kayıyor. Kayaklar ile kar arasında kinetik sürtünme katsayısı {mu}, statik sürtünme katsayısı {ms} olarak veriliyor (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8).",
            "A skier of total mass {m} kg (with equipment), coming from a level run, enters the foot of a snowy slope inclined at 37° with speed v₀ = {v} m/s and glides up the slope without using the poles. The coefficient of kinetic friction between skis and snow is {mu} and the coefficient of static friction is {ms} (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8).",
            "Ein Skifahrer mit Ausrüstung (zusammen {m} kg) kommt von einer ebenen Piste, fährt mit v₀ = {v} m/s in den Fuß eines um 37° geneigten Schneehangs und gleitet ohne Stockeinsatz hangaufwärts. Die Gleitreibungszahl zwischen Skiern und Schnee beträgt {mu}, die Haftreibungszahl {ms} (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8).")),
        },
        { // k3 laboratuvar: 53° eğimli tahta düzlemde fırlatılan küçük tahta blok
          vars: { m: { values: [0.2, 0.5, 1] }, v: { values: [2, 3, 4, 5] }, mu: { values: [0.25, 0.5] }, ms: { values: [0.7] }, al: { values: [53] }, sn: "0.8", cs: "0.6",
            au: "10 * (sn + mu * cs)", d: "v^2 / (2 * au)", ad: "10 * (sn - mu * cs)", Wx: "m * 10 * sn", fs: "ms * m * 10 * cs" },
          where: [yarimDegil("d", 2), "d >= 0.1"],
          figure: (v, f) => {
            const s = f.svg(340, 196), R = rampa(f, 60, 176, 180, 53);
            s.add(R.g, f.line(60, 176, 60 + 0.6 * 180, 176 - 0.8 * 180, "ln thick"), R.blok(30, 58, 18), f.arrow(...R.P(48, 30), ...R.P(96, 30), "acc", 8));
            s.add(lg(f, ...R.P(70, 50), "v₀ = " + f.$("v") + " m/s", "end", "b"), lg(f, 14, 16, "m = " + f.$("m") + " kg,  μₖ = " + f.$("mu") + ",  μₛ = " + f.$("ms")), lg(f, 184, 150, FC(f, "tahta eğik düzlem", "wooden incline", "Holzebene"), "start"));
            return s;
          },
          text: X((w) => w("Bir fizik laboratuvarında eğim açısı 53° olarak ayarlanmış tahta bir eğik düzlemin alt ucundaki {m} kg kütleli küçük tahta blok, düzlem boyunca yukarı doğru v₀ = {v} m/s hızla fırlatılıyor. Blok ile düzlem arasında kinetik sürtünme katsayısı {mu}, statik sürtünme katsayısı {ms} olarak veriliyor (g = 10 m/s²; sin53° = 0,8; cos53° = 0,6).",
            "In a physics lab, a small wooden block of mass {m} kg at the bottom of a wooden incline set to 53° is launched up the incline with speed v₀ = {v} m/s. The coefficient of kinetic friction between block and incline is {mu} and the coefficient of static friction is {ms} (g = 10 m/s²; sin 53° = 0.8; cos 53° = 0.6).",
            "In einem Physiklabor wird ein kleiner Holzblock der Masse {m} kg am unteren Ende einer auf 53° eingestellten Holzebene mit v₀ = {v} m/s die Ebene hinaufgestoßen. Die Gleitreibungszahl zwischen Block und Ebene beträgt {mu}, die Haftreibungszahl {ms} (g = 10 m/s²; sin 53° = 0,8; cos 53° = 0,6).")),
        },
        { // k4 oyun parkı: kaydırağın alt ucundan yukarı doğru kayarak tırmanmaya çalışan çocuk
          vars: { m: { values: [20, 25, 30] }, v: { values: [3, 4, 5] }, mu: { values: [0.25, 0.3] }, ms: { values: [0.4] }, al: { values: [37] }, sn: "0.6", cs: "0.8",
            au: "10 * (sn + mu * cs)", d: "v^2 / (2 * au)", ad: "10 * (sn - mu * cs)", Wx: "m * 10 * sn", fs: "ms * m * 10 * cs" },
          where: [yarimDegil("d", 2)],
          figure: (v, f) => {
            const s = f.svg(340, 196), R = rampa(f, 40, 176, 210, 37), [xc, yc] = R.P(40, 0), xt = 40 + 0.8 * 210, yt = 176 - 0.6 * 210;
            s.add(f.zemin("plain", 14, 326, 176), R.g, f.line(xt, yt, xt + 60, yt), f.line(xt + 60, yt, xt + 60, 176));
            for (let i = 1; i <= 4; i++) s.add(f.line(xt + 46, yt + i * 23, xt + 74, yt + i * 23));
            s.add(f.kisi(xc, yc - 4, 36, 1), f.arrow(...R.P(66, 26), ...R.P(118, 26), "acc", 8), lg(f, ...R.P(96, 46), "v₀ = " + f.$("v") + " m/s", "end", "b"));
            s.add(lg(f, 14, 16, "m = " + f.$("m") + " kg,  μₖ = " + f.$("mu") + ",  μₛ = " + f.$("ms")));
            return s;
          },
          text: X((w) => w("Bir oyun parkında kütlesi {m} kg olan bir çocuk, eğim açısı 37° olan plastik kaydırağın alt ucundan koşarak gelip kaydırak boyunca yukarı doğru v₀ = {v} m/s hızla kaymaya başlıyor (tutunmuyor ve itmiyor). Çocuğun giysisi ile kaydırak arasında kinetik sürtünme katsayısı {mu}, statik sürtünme katsayısı {ms} olarak veriliyor (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8).",
            "In a playground, a child of mass {m} kg runs to the bottom of a plastic slide inclined at 37° and starts sliding up along it with speed v₀ = {v} m/s (without holding on or pushing). The coefficient of kinetic friction between the child's clothes and the slide is {mu} and the coefficient of static friction is {ms} (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8).",
            "Auf einem Spielplatz läuft ein Kind der Masse {m} kg zum unteren Ende einer um 37° geneigten Kunststoffrutsche und beginnt, mit v₀ = {v} m/s auf ihr hinaufzurutschen (ohne sich festzuhalten oder abzustoßen). Die Gleitreibungszahl zwischen Kleidung und Rutsche beträgt {mu}, die Haftreibungszahl {ms} (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8).")),
        },
        { // k5 buzhane: buz kalıbı ıslak metal rampada yukarı itilip bırakılıyor
          vars: { m: { values: [10, 20, 25] }, v: { values: [3, 4, 5, 6] }, mu: { values: [0.1] }, ms: { values: [0.15] }, al: { values: [37] }, sn: "0.6", cs: "0.8",
            au: "10 * (sn + mu * cs)", d: "v^2 / (2 * au)", ad: "10 * (sn - mu * cs)", Wx: "m * 10 * sn", fs: "ms * m * 10 * cs" },
          where: [yarimDegil("d", 2)],
          figure: (v, f) => {
            const s = f.svg(340, 196), R = rampa(f, 30, 180, 270, 37);
            s.add(R.g, f.line(30, 180, 30 + 0.8 * 270, 180 - 0.6 * 270, "ln thick"), R.blok(50, 96, 26, "liq"), R.blok(50, 96, 26, "ln"), f.arrow(...R.P(76, 40), ...R.P(132, 40), "acc", 8));
            s.add(lg(f, ...R.P(104, 58), "v₀ = " + f.$("v") + " m/s", "end", "b"), lg(f, 14, 16, "m = " + f.$("m") + " kg,  μₖ = " + f.$("mu") + ",  μₛ = " + f.$("ms")), lg(f, 130, 166, FC(f, "metal rampa", "metal ramp", "Metallrampe"), "start"));
            return s;
          },
          text: X((w) => w("Bir buzhanede {m} kg kütleli bir buz kalıbı, eğim açısı 37° olan ıslak metal rampanın alt ucunda rampa boyunca yukarı doğru v₀ = {v} m/s hızla itilip bırakılıyor. Buz kalıbı ile rampa arasında kinetik sürtünme katsayısı {mu}, statik sürtünme katsayısı {ms} olarak veriliyor; kalıp rampanın üst ucuna ulaşmadan duruyor (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8).",
            "In an ice house, a {m} kg block of ice is pushed up a wet metal ramp inclined at 37° and released at the bottom with speed v₀ = {v} m/s along the ramp. The coefficient of kinetic friction between ice and ramp is {mu} and the coefficient of static friction is {ms}; the block stops before reaching the top (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8).",
            "In einem Eislager wird ein Eisblock von {m} kg am unteren Ende einer nassen, um 37° geneigten Metallrampe angestoßen und mit v₀ = {v} m/s rampenaufwärts losgelassen. Die Gleitreibungszahl zwischen Eis und Rampe beträgt {mu}, die Haftreibungszahl {ms}; der Block bleibt vor dem oberen Ende stehen (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8).")),
        },
      ],
    });
  }

  // ================= yazili-kuvvet-statik-kinetik-esik =================
  // İki durum: 1. durumda cisim yüzeye göre kaymaz (statik sürtünme, büyüklüğü gerektiği kadar), 2. durumda kayar (kinetik sürtünme).
  // Her kurguda fsm (1. durumdaki en büyük statik sürtünme), f1 (1. durumdaki sürtünme), a2 (2. durumdaki ivme) tanımlıdır.
  {
    const { X, L3, FC } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const lg = (f, x, y, s, a = "start", cls = "mut") => f.text(x, y, s, { a, cls, halo: true });
    QB.add({
      id: "yazili-kuvvet-statik-kinetik-esik", subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
      aile: "kuvvet-statik-kinetik-esik", outcome: "FİZ.11.1.6",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "fsm", decimals: 1,
          text: L3("1. durumda cisim ile yüzey arasındaki en büyük statik sürtünme kuvveti kaç N'dir?", "In case 1, what is the maximum static friction force between the object and the surface, in N?", "Wie groß ist im Fall 1 die maximale Haftreibungskraft zwischen Körper und Fläche, in N?"),
          solution: L3("f<sub>s,maks</sub> = μₛ·N = {ms}·{=N1:1} = {=fsm:1} N.", "f<sub>s,max</sub> = μₛ·N = {ms}·{=N1:1} = {=fsm:1} N.", "F<sub>H,max</sub> = μ<sub>H</sub>·F<sub>N</sub> = {ms}·{=N1:1} = {=fsm:1} N.") },
        { kind: "number", points: 2, unit: "N", answer: "f1", decimals: 1,
          text: L3("1. durumda cisme etkiyen sürtünme kuvveti kaç N'dir?", "In case 1, what is the friction force on the object, in N?", "Wie groß ist im Fall 1 die Reibungskraft auf den Körper, in N?"),
          solution: L3("Cisim yüzeye göre kaymadığından sürtünme statiktir ve Newton yasalarının gerektirdiği kadardır: f = {=f1:1} N (< {=fsm:1} N).", "The object does not slip on the surface, so the friction is static and only as large as Newton's laws require: f = {=f1:1} N (< {=fsm:1} N).", "Der Körper rutscht nicht, also wirkt Haftreibung, nur so groß wie nach Newton nötig: F<sub>R</sub> = {=f1:1} N (< {=fsm:1} N).") },
        { kind: "number", points: 3, unit: "m/s²", answer: "a2", decimals: 2,
          text: L3("2. durumda cismin yere göre ivmesinin büyüklüğü kaç m/s²'dir?", "In case 2, what is the magnitude of the object's acceleration relative to the ground, in m/s²?", "Wie groß ist im Fall 2 der Betrag der Beschleunigung des Körpers relativ zum Boden, in m/s²?"),
          solution: L3("Cisim kayıyor: kinetik sürtünme μₖ·N; net kuvvetten a = F<sub>net</sub> / m = {=a2:2} m/s².", "The object slides: kinetic friction μₖ·N; from the net force, a = F<sub>net</sub> / m = {=a2:2} m/s².", "Der Körper gleitet: Gleitreibung μ<sub>G</sub>·F<sub>N</sub>; aus der resultierenden Kraft a = F<sub>res</sub> / m = {=a2:2} m/s².") },
        { kind: "text",
          text: L3("1. durumda sürtünme kuvveti neden μₛ·N değerine eşit değildir? Açıklayınız.", "Why is the friction force in case 1 not equal to μₛ·N? Explain.", "Warum ist die Reibungskraft im Fall 1 nicht gleich μ<sub>H</sub>·F<sub>N</sub>? Begründe."),
          model: L3("1. durumda cisim yüzeye göre durgundur; statik sürtünme, cismin bu durumunu sürdürmek için gereken kadar oluşur ({=f1:1} N). μₛ·N = {=fsm:1} N yalnız statik sürtünmenin alabileceği en büyük değerdir; sürtünme bu değere ancak kayma eşiğinde ulaşır. Gereken kuvvet bu sınırı aşınca (2. durum) cisim kayar ve sürtünme kinetik olur.",
            "In case 1 the object is at rest relative to the surface; static friction is only as large as needed to keep it so ({=f1:1} N). μₛ·N = {=fsm:1} N is just the largest value static friction can take; friction reaches it only at the point of slipping. When the force needed exceeds this limit (case 2), the object slides and the friction becomes kinetic.",
            "Im Fall 1 ruht der Körper relativ zur Fläche; die Haftreibung ist nur so groß, wie nötig ist, um diesen Zustand zu erhalten ({=f1:1} N). μ<sub>H</sub>·F<sub>N</sub> = {=fsm:1} N ist nur der größtmögliche Wert der Haftreibung; er wird erst an der Rutschgrenze erreicht. Übersteigt die nötige Kraft diese Grenze (Fall 2), gleitet der Körper, und es wirkt Gleitreibung."),
          rubric: [
            { points: 1, text: L3("Statik sürtünmenin gerektiği kadar oluştuğunu belirtir.", "States that static friction is only as large as needed.", "Gibt an, dass die Haftreibung nur so groß wie nötig ist.") },
            { points: 1, text: L3("μₛ·N'nin en büyük (sınır) değer olduğunu söyler.", "Says that μₛ·N is the maximum (limiting) value.", "Sagt, dass μ<sub>H</sub>·F<sub>N</sub> der Höchst-(Grenz-)wert ist.") },
            { points: 1, text: L3("Sınır aşılınca kaymanın başlayıp sürtünmenin kinetik olduğunu ekler.", "Adds that beyond the limit the object slides and the friction becomes kinetic.", "Ergänzt, dass jenseits der Grenze der Körper gleitet und Gleitreibung wirkt.") },
          ] },
      ],
      scenarios: [
        { // k1 nakliyeciler parke zeminde piyanoyu itiyor: F₁ ile kımıldamaz, F₂ ile kayar
          vars: { m: { values: [150, 200, 250] }, ms: { values: [0.4] }, mk: { values: [0.3] }, F1: { values: [300, 400, 500] }, F2: { values: [700, 800, 900, 1000, 1100] },
            N1: "m * 10", fsm: "ms * N1", f1: "F1", a2: "(F2 - mk * N1) / m" },
          where: ["F1 < fsm", "F2 > fsm", "a2 >= 0.2", ex("a2", 2)],
          figure: (v, f) => {
            const s = f.svg(340, 150), yg = 118;
            s.add(f.zemin("parke", 14, 326, yg), f.rect(130, yg - 70, 120, 58, "obj", 3), f.rect(136, yg - 58, 108, 8, "obj"), f.line(140, yg - 12, 140, yg), f.line(240, yg - 12, 240, yg));
            s.add(f.arrow(64, yg - 40, 124, yg - 40, "acc", 8), lg(f, 94, yg - 54, "F", "middle", "b"), lg(f, 256, yg - 56, "m = " + f.$("m") + " kg", "start"));
            s.add(lg(f, 14, 16, FC(f, "1. durum: F₁ = ", "case 1: F₁ = ", "Fall 1: F₁ = ") + f.$("F1") + " N"), lg(f, 326, 16, FC(f, "2. durum: F₂ = ", "case 2: F₂ = ", "Fall 2: F₂ = ") + f.$("F2") + " N", "end"), lg(f, 14, 34, "μₛ = " + f.$("ms") + ",  μₖ = " + f.$("mk")));
            return s;
          },
          text: X((w) => w("Parke zeminde duran {m} kg kütleli bir piyanoyu nakliyeciler yatay doğrultuda itiyor. 1. durumda uyguladıkları toplam yatay kuvvet F₁ = {F1} N iken piyano kımıldamıyor. 2. durumda kuvveti F₂ = {F2} N'a çıkarınca piyano kaymaya başlıyor. Piyano ile zemin arasında statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olarak veriliyor (g = 10 m/s²).",
            "Removal workers push a {m} kg piano standing on a parquet floor horizontally. In case 1 their total horizontal force is F₁ = {F1} N and the piano does not move. In case 2 they increase the force to F₂ = {F2} N and the piano starts to slide. The coefficient of static friction between piano and floor is {ms} and the coefficient of kinetic friction is {mk} (g = 10 m/s²).",
            "Möbelpacker schieben ein Klavier der Masse {m} kg auf Parkettboden waagerecht. Im Fall 1 beträgt ihre gesamte waagerechte Kraft F₁ = {F1} N, und das Klavier bewegt sich nicht. Im Fall 2 erhöhen sie die Kraft auf F₂ = {F2} N, und das Klavier beginnt zu gleiten. Die Haftreibungszahl zwischen Klavier und Boden beträgt {ms}, die Gleitreibungszahl {mk} (g = 10 m/s²).")),
        },
        { // k2 kamyonet kasasındaki sandık: yavaş hızlanmada kaymaz, sert hızlanmada kasada kayar
          vars: { m: { values: [20, 30, 40] }, ms: { values: [0.5] }, mk: { values: [0.3, 0.35, 0.4] }, A1: { values: [2, 3, 4] }, A2: { values: [6, 7] },
            N1: "m * 10", fsm: "ms * N1", f1: "m * A1", a2: "mk * 10" },
          where: ["f1 < fsm", "m * A2 > fsm", ex("a2", 2)],
          figure: (v, f) => {
            const s = f.svg(340, 170), yg = 142, x0 = 70;
            s.add(f.line(14, yg + 8, 326, yg + 8), f.rect(x0, yg - 34, 150, 26, "obj", 2), f.rect(x0 + 150, yg - 62, 54, 54, "obj", 4), f.rect(x0 + 160, yg - 54, 30, 20, "obj", 3));
            s.add(f.circle(x0 + 34, yg, 8, "obj"), f.circle(x0 + 176, yg, 8, "obj"), f.rect(x0 + 50, yg - 64, 46, 30, "obj", 2), lg(f, x0 + 73, yg - 76, "m = " + f.$("m") + " kg", "middle"));
            s.add(f.arrow(x0 + 214, yg - 82, x0 + 254, yg - 82, "acc", 8), lg(f, x0 + 210, yg - 82, "a", "end", "b"));
            s.add(lg(f, 14, 16, FC(f, "1. durum: a₁ = ", "case 1: a₁ = ", "Fall 1: a₁ = ") + f.$("A1") + " m/s²"), lg(f, 14, 34, FC(f, "2. durum: a₂ = ", "case 2: a₂ = ", "Fall 2: a₂ = ") + f.$("A2") + " m/s²"), lg(f, 326, 16, "μₛ = " + f.$("ms") + ",  μₖ = " + f.$("mk"), "end"));
            return s;
          },
          text: X((w) => w("Bir kamyonetin yatay kasasında {m} kg kütleli bir sandık bağlanmadan duruyor. 1. durumda kamyonet düz yolda a₁ = {A1} m/s² ivmeyle hızlanıyor ve sandık kasaya göre kaymıyor. 2. durumda kamyonet a₂ = {A2} m/s² ivmeyle hızlanıyor ve sandık kasa üzerinde kaymaya başlıyor. Sandık ile kasa arasında statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olarak veriliyor (g = 10 m/s²).",
            "A {m} kg crate stands unsecured on the horizontal bed of a pickup truck. In case 1 the truck speeds up on a level road with a₁ = {A1} m/s² and the crate does not slip on the bed. In case 2 the truck speeds up with a₂ = {A2} m/s² and the crate starts to slide on the bed. The coefficient of static friction between crate and bed is {ms} and the coefficient of kinetic friction is {mk} (g = 10 m/s²).",
            "Auf der waagerechten Ladefläche eines Pick-ups steht ungesichert eine Kiste der Masse {m} kg. Im Fall 1 beschleunigt der Pick-up auf ebener Straße mit a₁ = {A1} m/s², und die Kiste rutscht nicht. Im Fall 2 beschleunigt er mit a₂ = {A2} m/s², und die Kiste beginnt auf der Ladefläche zu gleiten. Die Haftreibungszahl zwischen Kiste und Ladefläche beträgt {ms}, die Gleitreibungszahl {mk} (g = 10 m/s²).")),
        },
        { // k3 duvara bastırılan kitap: büyük bastırma kuvvetinde durur, küçük kuvvette aşağı kayar
          vars: { m: { values: [0.5, 0.8, 1] }, ms: { values: [0.5] }, mk: { values: [0.4] }, P1: { values: [20, 25, 30] }, P2: { values: [6, 8, 10, 12] },
            N1: "P1", fsm: "ms * P1", f1: "m * 10", a2: "(m * 10 - mk * P2) / m" },
          where: ["f1 < fsm", "ms * P2 < m * 10", ex("a2", 2), "a2 >= 0.5"],
          figure: (v, f) => {
            const s = f.svg(340, 160), xw = 230;
            s.add(f.duvar(xw, 20, 150, 1), f.rect(xw - 18, 56, 18, 60, "obj", 2), f.arrow(150, 86, xw - 22, 86, "acc", 8), lg(f, 186, 72, "P", "middle", "b"));
            s.add(lg(f, xw - 26, 132, "m = " + f.$("m") + " kg", "end"), lg(f, 14, 16, FC(f, "1. durum: P₁ = ", "case 1: P₁ = ", "Fall 1: P₁ = ") + f.$("P1") + " N"), lg(f, 14, 34, FC(f, "2. durum: P₂ = ", "case 2: P₂ = ", "Fall 2: P₂ = ") + f.$("P2") + " N"));
            s.add(lg(f, 14, 52, "μₛ = " + f.$("ms") + ",  μₖ = " + f.$("mk")));
            return s;
          },
          text: X((w) => w("Bir öğrenci {m} kg kütleli bir kitabı eliyle düşey bir duvara yatay doğrultuda bastırıyor. 1. durumda bastırma kuvveti P₁ = {P1} N iken kitap duvarda hareketsiz kalıyor. 2. durumda bastırma kuvvetini P₂ = {P2} N'a azaltınca kitap duvar boyunca aşağı kaymaya başlıyor. Kitap ile duvar arasında statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olarak veriliyor (g = 10 m/s²).",
            "A student presses a {m} kg book horizontally against a vertical wall by hand. In case 1 the pressing force is P₁ = {P1} N and the book stays at rest on the wall. In case 2 the pressing force is reduced to P₂ = {P2} N and the book starts to slide down the wall. The coefficient of static friction between book and wall is {ms} and the coefficient of kinetic friction is {mk} (g = 10 m/s²).",
            "Jemand drückt ein Buch der Masse {m} kg mit der Hand waagerecht gegen eine senkrechte Wand. Im Fall 1 beträgt die Andruckkraft P₁ = {P1} N, und das Buch bleibt an der Wand in Ruhe. Im Fall 2 wird die Andruckkraft auf P₂ = {P2} N verringert, und das Buch beginnt an der Wand hinabzurutschen. Die Haftreibungszahl zwischen Buch und Wand beträgt {ms}, die Gleitreibungszahl {mk} (g = 10 m/s²).")),
        },
        { // k4 eğik çatıdaki kiremit yığını: kendiliğinden durur; aşağı doğru itilince kayar
          vars: { m: { values: [2, 4, 5] }, ms: { values: [0.8] }, mk: { values: [0.6] }, F2: { values: [2, 3, 4, 6] },
            N1: "m * 10 * 0.8", fsm: "ms * N1", f1: "m * 10 * 0.6", a2: "(F2 + m * 10 * 0.6 - mk * N1) / m" },
          where: ["F2 + f1 > fsm", ex("a2", 2)],
          figure: (v, f) => {
            const s = f.svg(340, 186), x0 = 40, y0 = 170, L = 260, P = (d, h) => [x0 + 0.8 * d - 0.6 * h, y0 - 0.6 * d - 0.8 * h];
            s.add(f.poly([[x0, y0], [x0 + 0.8 * L, y0], [x0 + 0.8 * L, y0 - 0.6 * L]], "ln"), f.poly([P(100, 0), P(140, 0), P(140, 22), P(100, 22)], "obj"));
            s.add(f.arrow(...P(200, 11), ...P(146, 11), "acc", 8), lg(f, ...P(190, 34), "F₂ = " + f.$("F2") + " N", "start", "b"), lg(f, ...P(118, 40), "m = " + f.$("m") + " kg", "end"));
            s.add(f.path(`M ${x0 + 36} ${y0} A 36 36 0 0 0 ${(x0 + 28.8).toFixed(1)} ${(y0 - 21.6).toFixed(1)}`, "thin"), lg(f, x0 + 44, y0 - 10, "37°"), lg(f, 14, 16, "μₛ = " + f.$("ms") + ",  μₖ = " + f.$("mk")));
            return s;
          },
          text: X((w) => w("Bir çatı ustası, eğimi 37° olan bir çatı panelinin üzerine {m} kg kütleli bir kiremit paketi koyuyor. 1. durumda paket, kendi hâlinde panel üzerinde hareketsiz kalıyor. 2. durumda usta pakete panele paralel ve aşağı yönlü F₂ = {F2} N'luk kuvvet uygulayınca paket aşağı kaymaya başlıyor. Paket ile panel arasında statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olarak veriliyor (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8).",
            "A roofer places a {m} kg pack of tiles on a roof panel inclined at 37°. In case 1 the pack stays at rest on the panel by itself. In case 2 the roofer applies a force F₂ = {F2} N parallel to the panel and down the slope, and the pack starts to slide down. The coefficient of static friction between pack and panel is {ms} and the coefficient of kinetic friction is {mk} (g = 10 m/s²; sin 37° = 0.6; cos 37° = 0.8).",
            "Auf ein um 37° geneigtes Dachpaneel wird ein Ziegelpaket der Masse {m} kg gelegt. Im Fall 1 bleibt das Paket von selbst auf dem Paneel liegen. Im Fall 2 wirkt auf das Paket eine paneelparallele, hangabwärts gerichtete Kraft F₂ = {F2} N, und es beginnt hinabzugleiten. Die Haftreibungszahl zwischen Paket und Paneel beträgt {ms}, die Gleitreibungszahl {mk} (g = 10 m/s²; sin 37° = 0,6; cos 37° = 0,8).")),
        },
        { // k5 karda yatay iple çekilen yük kızağı: hafif çekişte kımıldamaz, güçlü çekişte hızlanır
          vars: { m: { values: [20, 30, 40] }, ms: { values: [0.2] }, mk: { values: [0.1] }, F1: { values: [20, 30] }, F2: { values: [90, 100, 120] },
            N1: "m * 10", fsm: "ms * N1", f1: "F1", a2: "(F2 - mk * N1) / m" },
          where: ["F1 < fsm", "F2 > fsm", ex("a2", 2)],
          figure: (v, f) => {
            const s = f.svg(340, 140), yg = 112;
            s.add(f.line(14, yg, 326, yg), lg(f, 20, yg + 14, FC(f, "kar", "snow", "Schnee")), f.rect(90, yg - 34, 100, 22, "obj", 4), f.line(92, yg - 4, 192, yg - 4, "ln thick"), f.line(104, yg - 12, 104, yg - 4), f.line(176, yg - 12, 176, yg - 4));
            s.add(f.line(190, yg - 23, 250, yg - 23), f.arrow(250, yg - 23, 300, yg - 23, "acc", 8), lg(f, 275, yg - 38, "F", "middle", "b"), lg(f, 140, yg - 48, "m = " + f.$("m") + " kg", "middle"));
            s.add(lg(f, 14, 16, FC(f, "1. durum: F₁ = ", "case 1: F₁ = ", "Fall 1: F₁ = ") + f.$("F1") + " N"), lg(f, 326, 16, FC(f, "2. durum: F₂ = ", "case 2: F₂ = ", "Fall 2: F₂ = ") + f.$("F2") + " N", "end"), lg(f, 14, 34, "μₛ = " + f.$("ms") + ",  μₖ = " + f.$("mk")));
            return s;
          },
          text: X((w) => w("Karla kaplı düz bir yolda duran ve yüküyle birlikte kütlesi {m} kg olan bir yük kızağı, yatay bir iple çekiliyor. 1. durumda ipteki kuvvet F₁ = {F1} N iken kızak kımıldamıyor. 2. durumda ipteki kuvvet F₂ = {F2} N olunca kızak kayarak hızlanıyor. Kızak ile kar arasında statik sürtünme katsayısı {ms}, kinetik sürtünme katsayısı {mk} olarak veriliyor (g = 10 m/s²).",
            "A cargo sledge with a total mass of {m} kg (including its load) stands on a level snowy road and is pulled by a horizontal rope. In case 1 the rope force is F₁ = {F1} N and the sledge does not move. In case 2 the rope force is F₂ = {F2} N and the sledge slides and speeds up. The coefficient of static friction between sledge and snow is {ms} and the coefficient of kinetic friction is {mk} (g = 10 m/s²).",
            "Ein Lastschlitten mit der Gesamtmasse {m} kg (samt Ladung) steht auf einer ebenen verschneiten Straße und wird an einem waagerechten Seil gezogen. Im Fall 1 beträgt die Seilkraft F₁ = {F1} N, und der Schlitten bewegt sich nicht. Im Fall 2 beträgt sie F₂ = {F2} N, und der Schlitten gleitet beschleunigt. Die Haftreibungszahl zwischen Schlitten und Schnee beträgt {ms}, die Gleitreibungszahl {mk} (g = 10 m/s²).")),
        },
      ],
    });
  }
})();
