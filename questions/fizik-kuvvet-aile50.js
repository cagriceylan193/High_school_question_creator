// FİZİK · kuvvet (11. sınıf) — K14 aile-50 (#108), açık uçlu (yazılı) kalıplar.
//   temas-itme : birbirine değen iki cismin ortak ivmesi ve temas kuvveti (yatay sürtünmeli/sürtünmesiz, düşey, eğik, farklı μ).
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
})();
