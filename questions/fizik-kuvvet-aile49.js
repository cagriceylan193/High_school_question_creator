// FİZİK · kuvvet (11. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile49.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "ust-uste-blok" (11 | kuvvet | orta): üst üste duran cisimlerde birlikte hareket ve statik sürtünme sınırı ----------
  // Ortak model: üstteki cismi hızlandıran tek yatay kuvvet aradaki statik sürtünmedir; kaymama koşulu m·a ≤ μs·m·g (g = 10 m/s²).
  {
    const { X, FC } = QB.ORTAK;
    const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
    const et = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, halo: true });
    // iki blok üst üste: o = {alt, ust (iç yazılar), F (ok yazısı), kuvvetUstte (true: ok üst bloğa), zemin (true: taralı zemin, false: düz cilalı çizgi), not (alt yazı)}
    const yigin = (f, o) => {
      const s = f.svg(340, 160), yg = 112, xa = 110, wa = 130, ha = 34, xu = 140, wu = 70, hu = 28;
      s.add(o.zemin ? f.ground(20, 320, yg) : f.line(20, yg, 320, yg, "ln thick"), f.rect(xa, yg - ha, wa, ha, "obj", 2), f.rect(xu, yg - ha - hu, wu, hu, "obj", 2),
        et(f, xa + wa / 2, yg - ha / 2 + 5, o.alt), et(f, xu + wu / 2, yg - ha - hu / 2 + 5, o.ust));
      const yF = o.kuvvetUstte ? yg - ha - hu / 2 : yg - ha / 2, x0 = o.kuvvetUstte ? xu + wu : xa + wa;
      s.add(f.arrow(x0, yF, x0 + 56, yF), et(f, x0 + 62, yF + 5, o.F, "start"));
      if (o.not) s.add(et(f, 170, yg + 36, o.not));
      return s;
    };
    QB.add({
      id: "fiz11-kuvvet-ust-uste-blok-orta", subject: "fizik", topic: "kuvvet", grade: 11, level: 2,
      aile: "ust-uste-blok", celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 cilalı masada sözlük üstünde defter, kuvvet alttakine → en büyük F
          vars: { M: { values: [1, 1.5, 2] }, m: { values: [0.2, 0.3, 0.5] }, mu: { values: [0.2, 0.3, 0.4] } },
          where: [E1("mu * (M + m) * 10")],
          answer: "mu * (M + m) * 10", decimals: 1, unit: "N",
          distractors: ["mu * m * 10", "mu * M * 10", "mu * (M - m) * 10", "2 * mu * (M + m) * 10"],
          figure: (v, f) => yigin(f, { alt: FC(f, "sözlük", "dictionary", "Wörterbuch") + " " + f.n(v.M) + " kg", ust: f.n(v.m) + " kg", F: "F", kuvvetUstte: false, zemin: false,
            not: FC(f, "sürtünmesiz masa", "frictionless table", "reibungsfreier Tisch") + ", μₛ = " + f.n(v.mu) }),
          text: X((w) => w("Sürtünmesi önemsiz, cilalı bir masada {M} kg kütleli kalın bir sözlüğün üzerinde {m} kg kütleli bir defter duruyor. Sözlüğe yatay doğrultuda sabit bir F kuvveti uygulanıyor. Defter ile sözlük arasındaki statik sürtünme katsayısı {mu} olduğuna göre defterin sözlük üzerinde kaymadan birlikte hareket edebilmesi için F en fazla kaç N olabilir? (g = 10 m/s²)",
            "On a polished table with negligible friction, a notebook of mass {m} kg lies on a thick dictionary of mass {M} kg. A constant horizontal force F is applied to the dictionary. The coefficient of static friction between the notebook and the dictionary is {mu}. What is the largest F, in N, for which the notebook moves together with the dictionary without slipping? (g = 10 m/s²)",
            "Auf einem polierten Tisch mit vernachlässigbarer Reibung liegt ein Heft der Masse {m} kg auf einem dicken Wörterbuch der Masse {M} kg. Am Wörterbuch greift eine konstante waagerechte Kraft F an. Die Haftreibungszahl zwischen Heft und Wörterbuch beträgt {mu}. Wie groß darf F höchstens sein, in N, damit sich das Heft ohne zu rutschen mit dem Wörterbuch bewegt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Defteri hızlandıran tek kuvvet statik sürtünmedir; en büyük ivme a = μs·g = {mu}·10 = {=mu*10:1} m/s².", "The only force accelerating the notebook is static friction; the largest acceleration is a = μs·g = {mu}·10 = {=mu*10:1} m/s².", "Die einzige Kraft, die das Heft beschleunigt, ist die Haftreibung; größte Beschleunigung a = μs·g = {mu}·10 = {=mu*10:1} m/s²."),
            w("Birlikte hareket eden ikili için F = (M + m)·a = {=M+m:1}·{=mu*10:1} = {=mu*(M+m)*10:1} N.", "For the pair moving together F = (M + m)·a = {=M+m:1}·{=mu*10:1} = {=mu*(M+m)*10:1} N.", "Für beide zusammen F = (M + m)·a = {=M+m:1}·{=mu*10:1} = {=mu*(M+m)*10:1} N.")]),
        },
        { // k2 garson tepsisi: bardak kaymadan durgun hâlden v hızına en kısa sürede
          vars: { v: { values: [0.6, 0.8, 1, 1.2, 1.5] }, mu: { values: [0.2, 0.25, 0.3, 0.4] } },
          where: ["abs(100 * v / (mu * 10) - round(100 * v / (mu * 10))) < 0.000001"],
          answer: "v / (mu * 10)", decimals: 2, unit: "s",
          distractors: ["v / 10", "2 * v / (mu * 10)", "v / (2 * mu * 10)", "v * v / (2 * mu * 10)"],
          figure: (v, f) => {
            const s = f.svg(340, 140), yt = 84;
            s.add(f.rect(90, yt, 160, 6, "obj", 2), f.poly([[160, yt - 30], [180, yt - 30], [177, yt], [163, yt]], "obj"),
              et(f, 170, yt + 24, FC(f, "tepsi", "tray", "Tablett")), et(f, 188, yt - 16, FC(f, "bardak", "glass", "Glas"), "start"), f.arrow(260, yt - 30, 310, yt - 30), et(f, 285, yt - 40, "v = " + f.n(v.v) + " m/s"),
              et(f, 90, yt - 30, "μₛ = " + f.n(v.mu), "start"));
            return s;
          },
          text: X((w) => w("Bir garson, üzerinde dolu bir bardak bulunan yatay tepsiyi tutarak duruyor. Garson yürümeye başlayıp tepsiyi sabit ivmeyle durgun hâlden {v} m/s hıza çıkarıyor. Bardak ile tepsi arasındaki statik sürtünme katsayısı {mu} olduğuna göre bardağın tepside kaymaması için bu hızlanma en az kaç saniye sürmelidir? (g = 10 m/s²)",
            "A waiter stands holding a horizontal tray with a full glass on it. The waiter starts walking and brings the tray from rest to {v} m/s with constant acceleration. The coefficient of static friction between the glass and the tray is {mu}. What is the shortest time, in seconds, this speeding up may take if the glass is not to slip on the tray? (g = 10 m/s²)",
            "Ein Kellner steht und hält ein waagerechtes Tablett, auf dem ein volles Glas steht. Er geht los und bringt das Tablett mit konstanter Beschleunigung aus der Ruhe auf {v} m/s. Die Haftreibungszahl zwischen Glas und Tablett beträgt {mu}. Wie viele Sekunden muss das Beschleunigen mindestens dauern, damit das Glas nicht auf dem Tablett rutscht? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Bardağı hızlandıran kuvvet statik sürtünmedir: m·a ≤ μs·m·g → a ≤ {mu}·10 = {=mu*10:1} m/s² (kütle sadeleşir).", "The force accelerating the glass is static friction: m·a ≤ μs·m·g → a ≤ {mu}·10 = {=mu*10:1} m/s² (the mass cancels).", "Das Glas wird durch Haftreibung beschleunigt: m·a ≤ μs·m·g → a ≤ {mu}·10 = {=mu*10:1} m/s² (die Masse kürzt sich)."),
            w("En kısa süre t = v/a = {v}/{=mu*10:1} = {=v/(mu*10):2} s.", "Shortest time t = v/a = {v}/{=mu*10:1} = {=v/(mu*10):2} s.", "Kürzeste Zeit t = v/a = {v}/{=mu*10:1} = {=v/(mu*10):2} s.")]),
        },
        { // k3 buz üstünde kızak, kızağın üstünde sandık; kuvvet üstteki sandığa → en büyük F
          vars: { M: { values: [4, 5, 6, 8] }, m: { values: [1, 2, 3] }, mu: { values: [0.2, 0.25, 0.3, 0.4] } },
          where: ["M > m", E1("mu * m * 10 * (M + m) / M")],
          answer: "mu * m * 10 * (M + m) / M", decimals: 1, unit: "N",
          distractors: ["mu * m * 10", "mu * (M + m) * 10", "mu * m * 10 * M / (M + m)", "mu * M * 10"],
          figure: (v, f) => yigin(f, { alt: FC(f, "kızak", "sledge", "Schlitten") + " " + f.n(v.M) + " kg", ust: f.n(v.m) + " kg", F: "F", kuvvetUstte: true, zemin: false,
            not: FC(f, "sürtünmesiz buz", "frictionless ice", "reibungsfreies Eis") + ", μₛ = " + f.n(v.mu) }),
          text: X((w) => w("Sürtünmesi önemsiz düz bir buz yüzeyinde {M} kg kütleli bir kızak, kızağın üzerinde de {m} kg kütleli bir sandık duruyor. Sandığa bağlı bir iple sandık yatay doğrultuda sabit F kuvvetiyle çekiliyor. Sandık ile kızak arasındaki statik sürtünme katsayısı {mu} olduğuna göre sandığın kızak üzerinde kaymadan ikisinin birlikte hareket edebilmesi için F en fazla kaç N olabilir? (g = 10 m/s²)",
            "On a flat ice surface with negligible friction there is a sledge of mass {M} kg with a crate of mass {m} kg on it. A rope tied to the crate pulls it horizontally with a constant force F. The coefficient of static friction between the crate and the sledge is {mu}. What is the largest F, in N, for which the two move together without the crate slipping on the sledge? (g = 10 m/s²)",
            "Auf einer ebenen Eisfläche mit vernachlässigbarer Reibung steht ein Schlitten der Masse {M} kg, darauf eine Kiste der Masse {m} kg. Ein an der Kiste befestigtes Seil zieht sie waagerecht mit der konstanten Kraft F. Die Haftreibungszahl zwischen Kiste und Schlitten beträgt {mu}. Wie groß darf F höchstens sein, in N, damit sich beide bewegen, ohne dass die Kiste auf dem Schlitten rutscht? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kızağı hızlandıran tek kuvvet sandığın uyguladığı statik sürtünmedir: en fazla μs·m·g = {mu}·{m}·10 = {=mu*m*10:1} N → a_max = {=mu*m*10:1}/{M} = {=mu*m*10/M:2} m/s².", "The only force accelerating the sledge is the static friction from the crate: at most μs·m·g = {mu}·{m}·10 = {=mu*m*10:1} N → a_max = {=mu*m*10:1}/{M} = {=mu*m*10/M:2} m/s².", "Den Schlitten beschleunigt nur die Haftreibung der Kiste: höchstens μs·m·g = {mu}·{m}·10 = {=mu*m*10:1} N → a_max = {=mu*m*10:1}/{M} = {=mu*m*10/M:2} m/s²."),
            w("İkili birlikte: F = (M + m)·a_max = {=M+m}·{=mu*m*10/M:2} = {=mu*m*10*(M+m)/M:1} N.", "Both together: F = (M + m)·a_max = {=M+m}·{=mu*m*10/M:2} = {=mu*m*10*(M+m)/M:1} N.", "Beide zusammen: F = (M + m)·a_max = {=M+m}·{=mu*m*10/M:2} = {=mu*m*10*(M+m)/M:1} N.")]),
        },
        { // k4 otobüs koridorunda duran valiz: kaymadan durabilmesi için en kısa fren yolu
          vars: { v: { values: [8, 10, 12, 15] }, mu: { values: [0.3, 0.4, 0.5] } },
          where: [E1("v * v / (20 * mu)")],
          answer: "v * v / (20 * mu)", decimals: 1, unit: "m",
          distractors: ["v * v / (10 * mu)", "v / (10 * mu)", "v * v * mu / 20", "v * v / 20"],
          figure: (v, f) => {
            const s = f.svg(340, 150), yz = 110;
            s.add(f.rect(40, 30, 250, yz - 30, "obj", 6), f.line(40, yz - 20, 290, yz - 20), f.rect(150, yz - 50, 40, 30, "obj", 3), f.line(160, yz - 50, 160, yz - 58), f.line(180, yz - 50, 180, yz - 58), f.line(160, yz - 58, 180, yz - 58),
              f.circle(85, yz, 12, "obj"), f.circle(245, yz, 12, "obj"), f.line(14, yz + 12, 326, yz + 12),
              et(f, 170, yz - 64, FC(f, "valiz", "suitcase", "Koffer")), f.arrow(250, 18, 310, 18), et(f, 240, 22, "v = " + f.n(v.v) + " m/s", "end"),
              et(f, 60, yz - 34, "μₛ = " + f.n(v.mu), "start"));
            return s;
          },
          text: X((w) => w("Düz bir yolda {v} m/s hızla giden bir şehir otobüsünün yatay koridor zemininde bir valiz duruyor. Valiz ile zemin arasındaki statik sürtünme katsayısı μ<sub>s</sub> = {mu} olarak veriliyor. Sürücü durağa yaklaşınca otobüsü sabit ivmeyle yavaşlatarak durduracaktır. Valizin zeminde kaymaması için otobüsün fren yolu en az kaç m olmalıdır? (g = 10 m/s²)",
            "A suitcase stands on the horizontal floor of the aisle of a city bus moving at {v} m/s on a straight road. The coefficient of static friction between the suitcase and the floor is {mu}. Approaching a stop, the driver will bring the bus to rest with constant deceleration. What is the minimum braking distance, in m, if the suitcase is not to slide on the floor? (g = 10 m/s²)",
            "Auf dem waagerechten Boden im Gang eines Stadtbusses, der auf gerader Straße mit {v} m/s fährt, steht ein Koffer. Die Haftreibungszahl zwischen Koffer und Boden beträgt {mu}. Vor einer Haltestelle bremst der Fahrer den Bus gleichmäßig bis zum Stillstand ab. Wie lang muss der Bremsweg mindestens sein, in m, damit der Koffer nicht über den Boden rutscht? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Valizi yavaşlatan kuvvet statik sürtünmedir: a ≤ μs·g = {mu}·10 = {=mu*10:1} m/s².", "The force slowing the suitcase is static friction: a ≤ μs·g = {mu}·10 = {=mu*10:1} m/s².", "Den Koffer bremst die Haftreibung: a ≤ μs·g = {mu}·10 = {=mu*10:1} m/s²."),
            w("En kısa fren yolu d = v²/(2a) = {=v*v}/(2·{=mu*10:1}) = {=v*v/(20*mu):1} m.", "Shortest braking distance d = v²/(2a) = {=v*v}/(2·{=mu*10:1}) = {=v*v/(20*mu):1} m.", "Kürzester Bremsweg d = v²/(2a) = {=v*v}/(2·{=mu*10:1}) = {=v*v/(20*mu):1} m.")]),
        },
        { // k5 sürtünmeli zeminde sandık üstünde alet çantası; kuvvet alttakine → aradaki sürtünme kuvveti
          vars: { M: { values: [6, 8, 10] }, m: { values: [2, 3, 4] }, mk: { values: [0.1, 0.2] }, F: { values: [60, 80, 100] } },
          where: ["(F - mk * (M + m) * 10) / (M + m) >= 0.5", "(F - mk * (M + m) * 10) / (M + m) <= 3", E1("m * (F - mk * (M + m) * 10) / (M + m)")],
          answer: "m * (F - mk * (M + m) * 10) / (M + m)", decimals: 1, unit: "N",
          distractors: ["m * F / (M + m)", "mk * m * 10", "F - mk * (M + m) * 10", "M * (F - mk * (M + m) * 10) / (M + m)"],
          figure: (v, f) => yigin(f, { alt: FC(f, "sandık", "chest", "Truhe") + " " + f.n(v.M) + " kg", ust: f.n(v.m) + " kg", F: f.n(v.F) + " N", kuvvetUstte: false, zemin: true,
            not: FC(f, "zemin: ", "floor: ", "Boden: ") + "μₖ = " + f.n(v.mk) }),
          text: X((w) => w("Yatay beton zeminde {M} kg kütleli tahta bir sandığın üzerinde {m} kg kütleli bir alet çantası duruyor. Sandığa yatay doğrultuda {F} N'luk sabit bir kuvvet uygulanınca sandık ile çanta, çanta kaymadan birlikte hızlanıyor. Sandık ile zemin arasındaki kinetik sürtünme katsayısı {mk} olduğuna göre çanta ile sandık arasındaki sürtünme kuvveti kaç N'dur? (g = 10 m/s²)",
            "On a horizontal concrete floor a toolbag of mass {m} kg rests on a wooden chest of mass {M} kg. When a constant horizontal force of {F} N is applied to the chest, the chest and the bag speed up together without the bag slipping. The coefficient of kinetic friction between the chest and the floor is {mk}. What is the friction force, in N, between the bag and the chest? (g = 10 m/s²)",
            "Auf einem waagerechten Betonboden liegt eine Werkzeugtasche der Masse {m} kg auf einer Holztruhe der Masse {M} kg. Wirkt auf die Truhe eine konstante waagerechte Kraft von {F} N, beschleunigen Truhe und Tasche gemeinsam, ohne dass die Tasche rutscht. Die Gleitreibungszahl zwischen Truhe und Boden beträgt {mk}. Wie groß ist die Reibungskraft zwischen Tasche und Truhe, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Bütün sistem: zemin sürtünmesi {mk}·{=M+m}·10 = {=mk*(M+m)*10} N → a = ({F} − {=mk*(M+m)*10})/{=M+m} = {=(F-mk*(M+m)*10)/(M+m):2} m/s².", "Whole system: floor friction {mk}·{=M+m}·10 = {=mk*(M+m)*10} N → a = ({F} − {=mk*(M+m)*10})/{=M+m} = {=(F-mk*(M+m)*10)/(M+m):2} m/s².", "Gesamtsystem: Bodenreibung {mk}·{=M+m}·10 = {=mk*(M+m)*10} N → a = ({F} − {=mk*(M+m)*10})/{=M+m} = {=(F-mk*(M+m)*10)/(M+m):2} m/s²."),
            w("Çantayı hızlandıran tek yatay kuvvet aradaki sürtünmedir: f = m·a = {m}·{=(F-mk*(M+m)*10)/(M+m):2} = {=m*(F-mk*(M+m)*10)/(M+m):1} N.", "The only horizontal force on the bag is the friction between them: f = m·a = {m}·{=(F-mk*(M+m)*10)/(M+m):2} = {=m*(F-mk*(M+m)*10)/(M+m):1} N.", "Die einzige waagerechte Kraft auf die Tasche ist die Reibung zwischen beiden: f = m·a = {m}·{=(F-mk*(M+m)*10)/(M+m):2} = {=m*(F-mk*(M+m)*10)/(M+m):1} N.")]),
        },
      ],
    });
  }
})();
