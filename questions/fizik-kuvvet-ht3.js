// FİZİK · kuvvet — ht3 açık uçlu kalıpları (issue #167, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. g = 10 m/s²; cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht3.js) yeniden hesaplar.
//   9. sınıf: surtunme-esik (statik/kinetik sürtünme, net kuvvet, ivme), dusey-yatay-net (normal kuvvet + yatay hareket),
//             etki-tepki (etki–tepki ve dengelenmiş kuvvetler), dusey-ip (ardışık ipli iki cisim, ip gerilmeleri)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const chain = (a) => a.reduceRight((acc, s, i) => (i === a.length - 1 ? s : `{if:kurgu == ${i + 1}|${s}|${acc}}`));
  const K5 = (tr, en, de) => L3(chain(tr), chain(en), chain(de));
  const OLC = (V, max, a, b) => a + (b - a) * Math.min(1, V / max);
  const GY = 112;

  // ---- şekil: zeminde cisim + yatay itme/çekme oku F (+ isteğe bağlı düşey ok P) + sağda not listesi ----
  // o: {kind, zemin, w, h, F (yazı), P (yazı), up (P yukarı mı), not: [yazı...]}
  function yatayFig(f, o) {
    const s = f.svg(340, 150), ox = 84, top = GY - o.h, cx = ox + o.w / 2, ym = GY - o.h / 2;
    s.add(f.zemin(o.zemin || "plain", 8, 332, GY), f.nesne(o.kind, ox, top, o.w, o.h, ""));
    s.add(f.arrow(ox - 62, ym, ox - 2, ym, "acc"), f.text(ox - 32, ym - 12, o.F, { halo: true }));
    if (o.P) {
      if (o.up) s.add(f.arrow(cx, top - 2, cx, top - 40, "acc"), f.text(cx + 6, top - 24, o.P, { a: "start", halo: true }));
      else s.add(f.arrow(cx, top - 40, cx, top - 2, "acc"), f.text(cx + 6, top - 24, o.P, { a: "start", halo: true }));
    }
    o.not.forEach((t, i) => s.add(f.text(214, 36 + 20 * i, t, { a: "start", halo: true })));
    return s;
  }

  // ======================= 9 · kuvvet · surtunme-esik =======================
  {
    QB.add({
      id: "yazili-kuvvet-surtunme-esik-ivme", subject: "fizik", topic: "kuvvet", grade: 9, level: 2,
      aile: "ht3-surtunme", type: "yazili", outcome: "FİZ.11.1.6",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "fs", decimals: 1,
          partial: [{ points: 1, text: L3("Cismin ağırlığının (N = m · g) yüzeye dik kuvvete eşit olduğunu yazar.", "Writes that the normal force equals the weight (N = m · g).", "Schreibt, dass die Normalkraft dem Gewicht entspricht (N = m · g).") }],
          text: L3("Cismi yerinden kıpırdatmak için uygulanması gereken en küçük yatay kuvvet kaç N'dur? (g = 10 m/s²)", "What is the smallest horizontal force needed to get the body moving, in N? (g = 10 m/s²)", "Wie groß ist die kleinste waagerechte Kraft, die den Körper in Bewegung setzt, in N? (g = 10 m/s²)"),
          solution: L3("Cismi harekete geçirmek için azami statik sürtünme aşılmalıdır: f_s = μ_s · N = μ_s · m · g = {mus} · {m} · 10 = {fs} N.", "The maximum static friction must be exceeded: f_s = μ_s · N = μ_s · m · g = {mus} · {m} · 10 = {fs} N.", "Die maximale Haftreibung muss überwunden werden: f_H = μ_H · N = μ_H · m · g = {mus} · {m} · 10 = {fs} N.") },
        { kind: "number", points: 3, unit: U("N"), answer: "Fn", decimals: 1,
          partial: [{ points: 1, text: L3("Hareket başladığı için kinetik sürtünmeyi kullanır (f_k = μ_k · m · g).", "Uses kinetic friction because the body is moving (f_k = μ_k · m · g).", "Verwendet die Gleitreibung, da der Körper sich bewegt (f_G = μ_G · m · g).") }, { points: 1, text: L3("Net kuvveti F − f_k olarak yazar.", "Writes the net force as F − f_k.", "Schreibt die Nettokraft als F − f_G.") }],
          text: L3("Cisim {F} N'luk yatay kuvvetle itildiğinde hareket başlar. Hareket sürerken cisme etki eden yatay net kuvvet kaç N'dur?", "The body starts to move when pushed by a horizontal force of {F} N. What is the net horizontal force on it while it moves, in N?", "Der Körper beginnt sich zu bewegen, wenn er mit einer waagerechten Kraft von {F} N geschoben wird. Wie groß ist die waagerechte Nettokraft während der Bewegung, in N?"),
          solution: L3("{F} N > {fs} N olduğundan cisim kayar ve sürtünme kinetiktir: f_k = μ_k · m · g = {muk} · {m} · 10 = {fk} N. Net kuvvet = F − f_k = {F} − {fk} = {Fn} N.", "Since {F} N > {fs} N the body slides and friction is kinetic: f_k = μ_k · m · g = {muk} · {m} · 10 = {fk} N. Net force = F − f_k = {F} − {fk} = {Fn} N.", "Wegen {F} N > {fs} N gleitet der Körper, die Reibung ist Gleitreibung: f_G = μ_G · m · g = {muk} · {m} · 10 = {fk} N. Nettokraft = F − f_G = {F} − {fk} = {Fn} N.") },
        { kind: "number", points: 2, unit: U("m/s²"), answer: "a", decimals: 2,
          partial: [{ points: 1, text: L3("Newton'ın ikinci yasını (F_net = m · a) yazar.", "Writes Newton's second law (F_net = m · a).", "Schreibt das zweite Newtonsche Gesetz (F_net = m · a).") }],
          text: L3("Cismin ivmesi kaç m/s²'dir?", "What is the acceleration of the body, in m/s²?", "Wie groß ist die Beschleunigung des Körpers, in m/s²?"),
          solution: L3("a = F_net / m = {Fn} / {m} = {a} m/s².", "a = F_net / m = {Fn} / {m} = {a} m/s².", "a = F_net / m = {Fn} / {m} = {a} m/s².") },
        { kind: "text", points: 2,
          text: L3("Aynı cisim yalnızca {F1} N'luk yatay kuvvetle itilseydi hareket eder miydi? Sürtünme kuvvetinin büyüklüğünü ve nedenini yazınız.", "Would the same body move if it were pushed with only {F1} N horizontally? State the size of the friction force and explain.", "Würde sich derselbe Körper bewegen, wenn er nur mit {F1} N waagerecht geschoben würde? Geben Sie die Reibungskraft an und begründen Sie."),
          model: L3("Hareket etmez, çünkü {F1} N, azami statik sürtünme olan {fs} N'dan küçüktür. Cisim durgun olduğundan net kuvvet sıfırdır; statik sürtünme uygulanan kuvvete eşit ve zıt yönlüdür, yani {F1} N olur. Statik sürtünme 0 ile azami değeri arasında uygulanan kuvvete uyarak değişir.", "It does not move, because {F1} N is smaller than the maximum static friction of {fs} N. The body is at rest, so the net force is zero; static friction is equal and opposite to the applied force, i.e. {F1} N. Static friction adapts between 0 and its maximum to match the applied force.", "Er bewegt sich nicht, denn {F1} N ist kleiner als die maximale Haftreibung von {fs} N. Der Körper ruht, die Nettokraft ist null; die Haftreibung ist der angreifenden Kraft gleich und entgegengerichtet, also {F1} N. Sie passt sich zwischen 0 und ihrem Maximum an die angreifende Kraft an."),
          rubric: [
            { points: 1, text: L3("Uygulanan kuvvetin azami statik sürtünmeden küçük olduğunu söyleyerek cismin hareket etmediğini belirtir.", "Says the body does not move because the force is below the maximum static friction.", "Sagt, der Körper bewegt sich nicht, weil die Kraft unter der maximalen Haftreibung liegt.") },
            { points: 1, text: L3("Sürtünmenin uygulanan kuvvete eşit (net kuvvet sıfır) olduğunu yazar.", "Writes that friction equals the applied force (net force zero).", "Schreibt, dass die Reibung der angreifenden Kraft entspricht (Nettokraft null).") },
          ] },
      ],
      scenarios: [
        { // k1 sandık, halı
          vars: { m: { values: [20, 30, 40, 50] }, mus: 0.5, muk: 0.4, fs: "mus * m * 10", fk: "muk * m * 10", F: "7 * m", Fn: "F - fk", a: "Fn / m", F1: "fs / 2" },
          figure: (v, f) => yatayFig(f, { kind: "crate", zemin: "hali", w: OLC(v.m, 50, 44, 62), h: OLC(v.m, 50, 36, 50), F: "F = " + f.$("F") + " N", not: ["m = " + f.$("m") + " kg", "μ_s = " + f.n(0.5, 1), "μ_k = " + f.n(0.4, 1)] }),
          text: X((w) => w("Bir depoda, kütlesi {m} kg olan ahşap bir sandık halı kaplı zeminde duruyor. Statik sürtünme katsayısı {mus}, kinetik sürtünme katsayısı {muk}. Bir işçi sandığı yatay olarak itiyor ve itme kuvvetini yavaş yavaş artırıyor.",
            "In a warehouse a wooden crate of mass {m} kg rests on a carpeted floor. The coefficient of static friction is {mus} and of kinetic friction {muk}. A worker pushes the crate horizontally and slowly increases the force.",
            "In einem Lager steht eine Holzkiste der Masse {m} kg auf Teppichboden. Der Haftreibungskoeffizient beträgt {mus}, der Gleitreibungskoeffizient {muk}. Ein Arbeiter schiebt die Kiste waagerecht und steigert die Kraft langsam.")),
        },
        { // k2 kızak, kar
          vars: { m: { values: [30, 40, 50, 60] }, mus: 0.15, muk: 0.1, fs: "mus * m * 10", fk: "muk * m * 10", F: "3 * m", Fn: "F - fk", a: "Fn / m", F1: "fs / 2" },
          figure: (v, f) => yatayFig(f, { kind: "sled", zemin: "kar", w: OLC(v.m, 60, 50, 68), h: OLC(v.m, 60, 30, 40), F: "F = " + f.$("F") + " N", not: ["m = " + f.$("m") + " kg", "μ_s = " + f.n(0.15, 2), "μ_k = " + f.n(0.1, 1)] }),
          text: X((w) => w("Karla kaplı bir düzlükte yüklü bir kızak (toplam kütle {m} kg) yatay bir kar zemininde duruyor; statik sürtünme katsayısı {mus}, kinetik sürtünme katsayısı {muk}. Bir kayakçı ipten çekerek kızağı kıpırdatmaya çalışıyor ve kuvvetini giderek artırıyor.",
            "A loaded sled (total mass {m} kg) rests on level snow; the coefficient of static friction is {mus} and of kinetic friction {muk}. A skier pulls on the rope to get it moving, gradually increasing the force.",
            "Ein beladener Schlitten (Gesamtmasse {m} kg) steht auf ebenem Schnee; der Haftreibungskoeffizient beträgt {mus}, der Gleitreibungskoeffizient {muk}. Ein Skifahrer zieht am Seil und steigert die Kraft allmählich.")),
        },
        { // k3 dolap, parke
          vars: { m: { values: [40, 60, 80, 100] }, mus: 0.6, muk: 0.4, fs: "mus * m * 10", fk: "muk * m * 10", F: "7 * m", Fn: "F - fk", a: "Fn / m", F1: "fs / 2" },
          figure: (v, f) => yatayFig(f, { kind: "wardrobe", zemin: "parke", w: OLC(v.m, 100, 40, 54), h: OLC(v.m, 100, 52, 64), F: "F = " + f.$("F") + " N", not: ["m = " + f.$("m") + " kg", "μ_s = " + f.n(0.6, 1), "μ_k = " + f.n(0.4, 1)] }),
          text: X((w) => w("Taşınma sırasında kütlesi {m} kg olan bir dolap parke zeminde itiliyor. Dolap ile parke arasındaki statik sürtünme katsayısı {mus}, kinetik sürtünme katsayısı {muk}; itme kuvveti yatay ve giderek artırılıyor.",
            "During a move a wardrobe of mass {m} kg is pushed across a parquet floor. The coefficient of static friction between wardrobe and floor is {mus}, of kinetic friction {muk}; the push is horizontal and slowly increased.",
            "Bei einem Umzug wird ein Schrank der Masse {m} kg über Parkett geschoben. Der Haftreibungskoeffizient beträgt {mus}, der Gleitreibungskoeffizient {muk}; die Schubkraft ist waagerecht und wird langsam gesteigert.")),
        },
        { // k4 bavul, düz zemin
          vars: { m: { values: [10, 15, 20, 25] }, mus: 0.4, muk: 0.3, fs: "mus * m * 10", fk: "muk * m * 10", F: "5 * m", Fn: "F - fk", a: "Fn / m", F1: "fs / 2" },
          figure: (v, f) => yatayFig(f, { kind: "suitcase", zemin: "plain", w: OLC(v.m, 25, 46, 60), h: OLC(v.m, 25, 36, 46), F: "F = " + f.$("F") + " N", not: ["m = " + f.$("m") + " kg", "μ_s = " + f.n(0.4, 1), "μ_k = " + f.n(0.3, 1)] }),
          text: X((w) => w("Bir havalimanında kütlesi {m} kg olan dolu bir bavul düz karo zeminde duruyor. Statik sürtünme katsayısı {mus}, kinetik sürtünme katsayısı {muk}. Bir görevli bavulu yatay doğrultuda iterek kuvveti kademeli artırıyor.",
            "At an airport a full suitcase of mass {m} kg stands on a level tiled floor. The coefficient of static friction is {mus}, of kinetic friction {muk}. An attendant pushes it horizontally, raising the force step by step.",
            "An einem Flughafen steht ein voller Koffer der Masse {m} kg auf ebenem Fliesenboden. Der Haftreibungskoeffizient beträgt {mus}, der Gleitreibungskoeffizient {muk}. Ein Mitarbeiter schiebt ihn waagerecht und erhöht die Kraft schrittweise.")),
        },
        { // k5 tahta blok, dinamometre ile çekme, masa
          vars: { m: { values: [2, 3, 4, 5] }, mus: 0.6, muk: 0.5, fs: "mus * m * 10", fk: "muk * m * 10", F: "8 * m", Fn: "F - fk", a: "Fn / m", F1: "fs / 2" },
          figure: (v, f) => yatayFig(f, { kind: "block", zemin: "plain", w: OLC(v.m, 5, 36, 50), h: OLC(v.m, 5, 26, 36), F: "F = " + f.$("F") + " N", not: ["m = " + f.$("m") + " kg", "μ_s = " + f.n(0.6, 1), "μ_k = " + f.n(0.5, 1)] }),
          text: X((w) => w("Laboratuvarda kütlesi {m} kg olan tahta bir blok yatay masada duruyor. Blok–masa için statik sürtünme katsayısı {mus}, kinetik sürtünme katsayısı {muk}. Öğrenci bloğu yatay bir dinamometreyle çekiyor ve okumayı yavaşça artırıyor.",
            "In the lab a wooden block of mass {m} kg lies on a horizontal table. For block and table the coefficient of static friction is {mus}, of kinetic friction {muk}. A student pulls the block with a horizontal spring balance and slowly raises the reading.",
            "Im Labor liegt ein Holzklotz der Masse {m} kg auf einem waagerechten Tisch. Zwischen Klotz und Tisch beträgt der Haftreibungskoeffizient {mus}, der Gleitreibungskoeffizient {muk}. Ein Schüler zieht den Klotz mit einem waagerechten Federkraftmesser und erhöht die Anzeige langsam.")),
        },
      ],
    });
  }

  // ======================= 9 · kuvvet · dusey-yatay-net =======================
  {
    QB.add({
      id: "yazili-kuvvet-dusey-yatay-net-ivme", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "ht3-serbest-cisim", type: "yazili", outcome: "FİZ.11.1.4",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "N", decimals: 1,
          partial: [{ points: 1, text: L3("Düşey doğrultuda net kuvvetin sıfır olduğunu yazar.", "Writes that the net force in the vertical direction is zero.", "Schreibt, dass die Nettokraft in senkrechter Richtung null ist.") }],
          text: L3("Zeminin cisme uyguladığı dik tepki kuvveti (normal kuvvet) kaç N'dur? (g = 10 m/s²)", "How large is the normal force the floor exerts on the body, in N? (g = 10 m/s²)", "Wie groß ist die Normalkraft, die der Boden auf den Körper ausübt, in N? (g = 10 m/s²)"),
          solution: L3("Düşeyde cisim ivmelenmez: yukarı kuvvetler = aşağı kuvvetler. {if:dir == 1|N + P = G olduğundan N = G − P = {=m*10:1} − {P} = {N} N.|N = G + P olduğundan N = {=m*10:1} + {P} = {N} N.} (G = m · g = {m} · 10 = {=m*10:1} N)", "The body does not accelerate vertically: upward forces = downward forces. {if:dir == 1|N + P = G, so N = G − P = {=m*10:1} − {P} = {N} N.|N = G + P, so N = {=m*10:1} + {P} = {N} N.} (G = m · g = {m} · 10 = {=m*10:1} N)", "Senkrecht gibt es keine Beschleunigung: Kräfte nach oben = Kräfte nach unten. {if:dir == 1|N + P = G, also N = G − P = {=m*10:1} − {P} = {N} N.|N = G + P, also N = {=m*10:1} + {P} = {N} N.} (G = m · g = {m} · 10 = {=m*10:1} N)") },
        { kind: "number", points: 3, unit: U("N"), answer: "Fn", decimals: 2,
          partial: [{ points: 1, text: L3("Sürtünme kuvvetini f = μ · N ile (ağırlıkla değil) hesaplar.", "Finds friction from f = μ · N (not from the weight).", "Berechnet die Reibung mit f = μ · N (nicht mit dem Gewicht).") }, { points: 1, text: L3("Yatay net kuvveti F − f olarak yazar.", "Writes the horizontal net force as F − f.", "Schreibt die waagerechte Nettokraft als F − f.") }],
          text: L3("Cisme etki eden yatay net kuvvet kaç N'dur?", "What is the net horizontal force on the body, in N?", "Wie groß ist die waagerechte Nettokraft auf den Körper, in N?"),
          solution: L3("Sürtünme kuvveti f = μ · N = {mu} · {N} = {f} N. Yatay net kuvvet F_net = F − f = {F} − {f} = {Fn} N.", "Friction f = μ · N = {mu} · {N} = {f} N. Horizontal net force F_net = F − f = {F} − {f} = {Fn} N.", "Reibung f = μ · N = {mu} · {N} = {f} N. Waagerechte Nettokraft F_net = F − f = {F} − {f} = {Fn} N.") },
        { kind: "number", points: 2, unit: U("m/s²"), answer: "a", decimals: 2,
          text: L3("Cismin ivmesi kaç m/s²'dir?", "What is the acceleration of the body, in m/s²?", "Wie groß ist die Beschleunigung des Körpers, in m/s²?"),
          solution: L3("a = F_net / m = {Fn} / {m} = {a} m/s².", "a = F_net / m = {Fn} / {m} = {a} m/s².", "a = F_net / m = {Fn} / {m} = {a} m/s².") },
        { kind: "text", points: 2,
          text: L3("Cismin düşey doğrultuda ivmelenmemesini serbest cisim diyagramındaki kuvvetlerle açıklayınız; P kuvveti sürtünmeyi nasıl etkiler?", "Explain with the forces of the free-body diagram why the body does not accelerate vertically, and how the force P affects friction.", "Erklären Sie mit den Kräften des Freikörperbildes, warum der Körper senkrecht nicht beschleunigt, und wie die Kraft P die Reibung beeinflusst."),
          model: L3("Düşeyde ağırlık, normal kuvvet ve P etki eder; cisim zeminden ayrılmadığı için düşey ivme sıfırdır ve düşey net kuvvet sıfırdır. P, normal kuvveti değiştirir ({if:dir == 1|yukarı P normal kuvveti azaltır|aşağı P normal kuvveti artırır}); sürtünme μ · N olduğundan sürtünme de {if:dir == 1|azalır|artar}.", "Weight, the normal force and P act vertically; since the body stays on the floor its vertical acceleration and net force are zero. P changes the normal force ({if:dir == 1|an upward P reduces it|a downward P increases it}); since friction is μ · N, friction {if:dir == 1|decreases|increases} too.", "Senkrecht wirken Gewicht, Normalkraft und P; da der Körper am Boden bleibt, sind senkrechte Beschleunigung und Nettokraft null. P ändert die Normalkraft ({if:dir == 1|ein nach oben gerichtetes P verkleinert sie|ein nach unten gerichtetes P vergrößert sie}); da die Reibung μ · N ist, {if:dir == 1|sinkt|steigt} sie ebenfalls."),
          rubric: [
            { points: 1, text: L3("Düşey kuvvetleri (ağırlık, normal kuvvet, P) yönleriyle sayar ve düşey net kuvvetin sıfır olduğunu yazar.", "Lists the vertical forces (weight, normal force, P) with directions and states the vertical net force is zero.", "Nennt die senkrechten Kräfte (Gewicht, Normalkraft, P) mit Richtungen und schreibt, dass die senkrechte Nettokraft null ist.") },
            { points: 1, text: L3("P'nin normal kuvveti, dolayısıyla μ · N sürtünmesini değiştirdiğini belirtir.", "States that P changes the normal force and hence the friction μ · N.", "Gibt an, dass P die Normalkraft und damit die Reibung μ · N ändert.") },
          ] },
      ],
      scenarios: [
        { // k1 bavul, yukarı P (kişi hafifçe kaldırır)
          vars: { m: { values: [10, 15, 20, 25] }, dir: 1, mu: 0.4, P: "2 * m", F: "5 * m", N: "m * 10 - P", f: "mu * N", Fn: "F - f", a: "Fn / m" },
          figure: (v, f) => yatayFig(f, { kind: "suitcase", zemin: "plain", w: OLC(v.m, 25, 46, 60), h: OLC(v.m, 25, 36, 46), up: true, F: "F = " + f.$("F") + " N", P: "P = " + f.$("P") + " N", not: ["m = " + f.$("m") + " kg", "μ = " + f.n(0.4, 1)] }),
          text: X((w) => w("Bir yolcu, kütlesi {m} kg olan bavulu yatay zeminde çekiyor; bavulun sapını aynı anda yukarı doğru {P} N'luk düşey bir kuvvetle kaldırıyor (bavul zeminden ayrılmıyor). Yatay çekme kuvveti {F} N, bavul–zemin kinetik sürtünme katsayısı {mu}.",
            "A traveller drags a suitcase of mass {m} kg along a level floor and at the same time lifts its handle with a vertical force of {P} N (the suitcase stays on the floor). The horizontal pull is {F} N and the coefficient of kinetic friction is {mu}.",
            "Ein Reisender zieht einen Koffer der Masse {m} kg über einen ebenen Boden und hebt dabei den Griff mit einer senkrechten Kraft von {P} N an (der Koffer bleibt am Boden). Die waagerechte Zugkraft beträgt {F} N, der Gleitreibungskoeffizient {mu}.")),
        },
        { // k2 blok, aşağı P (el bastırır)
          vars: { m: { values: [2, 3, 4, 5] }, dir: -1, mu: 0.3, P: "4 * m", F: "7 * m", N: "m * 10 + P", f: "mu * N", Fn: "F - f", a: "Fn / m" },
          figure: (v, f) => yatayFig(f, { kind: "block", zemin: "parke", w: OLC(v.m, 5, 36, 50), h: OLC(v.m, 5, 26, 36), up: false, F: "F = " + f.$("F") + " N", P: "P = " + f.$("P") + " N", not: ["m = " + f.$("m") + " kg", "μ = " + f.n(0.3, 1)] }),
          text: X((w) => w("Bir öğrenci, kütlesi {m} kg olan tahta bloğu masada iterken parmağıyla bloğa yukarıdan aşağı doğru {P} N'luk düşey bir kuvvet uyguluyor. Yatay itme kuvveti {F} N, blok–masa kinetik sürtünme katsayısı {mu}.",
            "A student pushes a wooden block of mass {m} kg along a table while pressing down on it with a vertical force of {P} N. The horizontal push is {F} N and the coefficient of kinetic friction between block and table is {mu}.",
            "Ein Schüler schiebt einen Holzklotz der Masse {m} kg über einen Tisch und drückt ihn dabei mit einer senkrechten Kraft von {P} N nach unten. Die waagerechte Schubkraft beträgt {F} N, der Gleitreibungskoeffizient zwischen Klotz und Tisch {mu}.")),
        },
        { // k3 hava hokeyi diski, hava akışı yukarı
          vars: { m: { values: [0.15, 0.2, 0.25, 0.3] }, dir: 1, mu: 0.1, P: "8 * m", F: "5 * m", N: "m * 10 - P", f: "mu * N", Fn: "F - f", a: "Fn / m" },
          figure: (v, f) => yatayFig(f, { kind: "puck", zemin: "buz", w: 54, h: 24, up: true, F: "F = " + f.$("F") + " N", P: "P = " + f.$("P") + " N", not: ["m = " + f.$("m") + " kg", "μ = " + f.n(0.1, 1)] }),
          text: X((w) => w("Hava hokeyi masasında kütlesi {m} kg olan bir disk, delikli yüzeyden çıkan havanın yukarı doğru uyguladığı {P} N'luk düşey kuvvetle kısmen taşınıyor. Oyuncu diske yatay olarak {F} N'luk kuvvet uyguluyor; kalan temas için kinetik sürtünme katsayısı {mu}.",
            "On an air-hockey table a puck of mass {m} kg is partly carried by the air from the perforated surface, which pushes up with a vertical force of {P} N. The player hits the puck with a horizontal force of {F} N; for the remaining contact the coefficient of kinetic friction is {mu}.",
            "Auf einem Airhockey-Tisch wird eine Scheibe der Masse {m} kg teilweise von der aus der Lochfläche strömenden Luft getragen, die mit {P} N senkrecht nach oben drückt. Der Spieler wirkt waagerecht mit {F} N auf die Scheibe; für den verbleibenden Kontakt beträgt der Gleitreibungskoeffizient {mu}.")),
        },
        { // k4 market arabası, aşağı P
          vars: { m: { values: [20, 25, 30, 40] }, dir: -1, mu: 0.04, P: "1.5 * m", F: "2 * m", N: "m * 10 + P", f: "mu * N", Fn: "F - f", a: "Fn / m" },
          figure: (v, f) => yatayFig(f, { kind: "cart", zemin: "beton", w: OLC(v.m, 40, 56, 68), h: OLC(v.m, 40, 34, 42), up: false, F: "F = " + f.$("F") + " N", P: "P = " + f.$("P") + " N", not: ["m = " + f.$("m") + " kg", "μ = " + f.n(0.04, 2)] }),
          text: X((w) => w("Bir markette yüklü alışveriş arabasının toplam kütlesi {m} kg'dır. Müşteri arabayı yatay olarak {F} N'luk kuvvetle iterken koluna aşağı doğru {P} N'luk düşey bir kuvvetle yaslanıyor. Tekerlek–zemin kinetik sürtünme katsayısı {mu}.",
            "A loaded shopping trolley has a total mass of {m} kg. A customer pushes it horizontally with {F} N while leaning on its handle with a downward vertical force of {P} N. The coefficient of kinetic friction between wheels and floor is {mu}.",
            "Ein beladener Einkaufswagen hat eine Gesamtmasse von {m} kg. Ein Kunde schiebt ihn waagerecht mit {F} N und stützt sich dabei mit einer senkrechten Kraft von {P} N nach unten auf den Griff. Der Gleitreibungskoeffizient zwischen Rädern und Boden beträgt {mu}.")),
        },
        { // k5 sandık, vinç ipi yukarı kaldırır, kızakla sürüklenir
          vars: { m: { values: [40, 50, 60, 80] }, dir: 1, mu: 0.5, P: "3 * m", F: "5 * m", N: "m * 10 - P", f: "mu * N", Fn: "F - f", a: "Fn / m" },
          figure: (v, f) => yatayFig(f, { kind: "crate", zemin: "beton", w: OLC(v.m, 80, 44, 62), h: OLC(v.m, 80, 36, 50), up: true, F: "F = " + f.$("F") + " N", P: "P = " + f.$("P") + " N", not: ["m = " + f.$("m") + " kg", "μ = " + f.n(0.5, 1)] }),
          text: X((w) => w("Bir inşaat alanında kütlesi {m} kg olan bir sandık, betonda yatay bir halatla {F} N'luk kuvvetle çekilirken üstteki düşey bir vinç halatı sandığı {P} N'luk kuvvetle yukarı çekiyor (sandık yerden kalkmıyor). Sandık–beton kinetik sürtünme katsayısı {mu}.",
            "At a building site a crate of mass {m} kg is pulled over concrete by a horizontal rope with {F} N while a vertical crane rope above it lifts with {P} N (the crate stays on the ground). The coefficient of kinetic friction between crate and concrete is {mu}.",
            "Auf einer Baustelle wird eine Kiste der Masse {m} kg von einem waagerechten Seil mit {F} N über Beton gezogen, während ein senkrechtes Kranseil darüber mit {P} N nach oben zieht (die Kiste bleibt am Boden). Der Gleitreibungskoeffizient zwischen Kiste und Beton beträgt {mu}.")),
        },
      ],
    });
  }

  // ======================= 9 · kuvvet · etki-tepki =======================
  {
    const SEC = [L3("Etki–tepki çifti", "An action–reaction pair", "Ein Wechselwirkungspaar"),
      L3("Birbirini dengeleyen kuvvetler", "Forces that balance each other", "Kräfte, die sich gegenseitig aufheben"),
      L3("Ne etki–tepki çifti ne de birbirini dengeleyen kuvvetler", "Neither an action–reaction pair nor balancing forces", "Weder ein Wechselwirkungspaar noch sich aufhebende Kräfte")];
    QB.add({
      id: "yazili-kuvvet-etki-tepki-dengelenmis-hesap", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "ht3-etki-tepki", type: "yazili", outcome: "FİZ.11.1.4",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "X", decimals: 1,
          partial: [{ points: 1, text: L3("Durgun cisimde net kuvvetin sıfır olduğunu kullanır.", "Uses that the net force on a body at rest is zero.", "Nutzt, dass die Nettokraft auf einen ruhenden Körper null ist.") }],
          text: K5(["Masanın alttaki kutuya uyguladığı dik tepki kuvveti kaç N'dur? (g = 10 m/s²)",
            "Masanın kitaba uyguladığı dik tepki kuvveti kaç N'dur? (g = 10 m/s²)",
            "İpteki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
            "Zeminin kişiye uyguladığı yatay sürtünme kuvveti kaç N'dur?",
            "Sol takımın halata uyguladığı toplam kuvvet kaç N'dur?"],
            ["How large is the normal force the table exerts on the lower box, in N? (g = 10 m/s²)",
              "How large is the normal force the table exerts on the book, in N? (g = 10 m/s²)",
              "How large is the tension in the cord, in N? (g = 10 m/s²)",
              "How large is the horizontal friction force the floor exerts on the person, in N?",
              "How large is the total force the left team exerts on the rope, in N?"],
            ["Wie groß ist die Normalkraft, die der Tisch auf die untere Kiste ausübt, in N? (g = 10 m/s²)",
              "Wie groß ist die Normalkraft, die der Tisch auf das Buch ausübt, in N? (g = 10 m/s²)",
              "Wie groß ist die Zugkraft im Seil, in N? (g = 10 m/s²)",
              "Wie groß ist die waagerechte Reibungskraft, die der Boden auf die Person ausübt, in N?",
              "Wie groß ist die Gesamtkraft, die das linke Team auf das Seil ausübt, in N?"]),
          solution: K5(["Her iki kutu da durgun; alttaki kutu üstteki kutuyu ve kendisini taşır: N = (m₁ + m₂) · g = ({A} + {B}) · 10 = {X} N.",
            "Kitap durgun: yukarı kuvvet N, aşağı kuvvetler ağırlık ve el kuvvetidir: N = m · g + P = {A} · 10 + {B} = {X} N.",
            "Lamba durgun olduğundan yukarı yönlü ip gerilmesi ağırlığa eşittir: T = m · g = {A} · 10 = {X} N.",
            "Kişi durgun: duvar kişiyi {A} N ile geri iter, bu kuvveti zeminin sürtünmesi dengeler: f = {X} N.",
            "Halat durgun: sağ takımın kuvveti {A} · {B} = {X} N olduğundan sol takımın kuvveti de {X} N olmalıdır."],
            ["Both boxes are at rest; the lower box supports the upper box and itself: N = (m₁ + m₂) · g = ({A} + {B}) · 10 = {X} N.",
              "The book is at rest: upward force N, downward forces weight and the hand force: N = m · g + P = {A} · 10 + {B} = {X} N.",
              "The lamp is at rest, so the upward tension equals its weight: T = m · g = {A} · 10 = {X} N.",
              "The person is at rest: the wall pushes back with {A} N and floor friction balances this: f = {X} N.",
              "The rope is at rest: the right team pulls with {A} · {B} = {X} N, so the left team must pull with {X} N as well."],
            ["Beide Kisten ruhen; die untere trägt die obere und sich selbst: N = (m₁ + m₂) · g = ({A} + {B}) · 10 = {X} N.",
              "Das Buch ruht: Aufwärtskraft N, Abwärtskräfte Gewicht und Handkraft: N = m · g + P = {A} · 10 + {B} = {X} N.",
              "Die Lampe ruht, also ist die Zugkraft nach oben gleich ihrem Gewicht: T = m · g = {A} · 10 = {X} N.",
              "Die Person ruht: Die Wand drückt mit {A} N zurück, und die Bodenreibung hebt dies auf: f = {X} N.",
              "Das Seil ruht: Das rechte Team zieht mit {A} · {B} = {X} N, also muss das linke Team ebenfalls mit {X} N ziehen."]) },
        { kind: "select", points: 2,
          text: K5(["Masanın alttaki kutuya uyguladığı tepki kuvveti ile alttaki kutunun masaya uyguladığı kuvvet için hangisi doğrudur?",
            "Kitabın ağırlığı ile masanın kitaba uyguladığı dik tepki kuvveti için hangisi doğrudur?",
            "İpin lambaya uyguladığı kuvvet ile lambanın ağırlığı için hangisi doğrudur?",
            "Kişinin duvara uyguladığı kuvvet ile zeminin kişiye uyguladığı sürtünme kuvveti için hangisi doğrudur?",
            "Sol takımın halata uyguladığı kuvvet ile sağ takımın halata uyguladığı kuvvet için hangisi doğrudur?"],
            ["Which statement is correct for the force of the table on the lower box and the force of the lower box on the table?",
              "Which statement is correct for the weight of the book and the normal force of the table on the book?",
              "Which statement is correct for the force of the cord on the lamp and the weight of the lamp?",
              "Which statement is correct for the force of the person on the wall and the friction force of the floor on the person?",
              "Which statement is correct for the force of the left team on the rope and the force of the right team on the rope?"],
            ["Was gilt für die Kraft des Tisches auf die untere Kiste und die Kraft der unteren Kiste auf den Tisch?",
              "Was gilt für das Gewicht des Buches und die Normalkraft des Tisches auf das Buch?",
              "Was gilt für die Kraft des Seils auf die Lampe und das Gewicht der Lampe?",
              "Was gilt für die Kraft der Person auf die Wand und die Reibungskraft des Bodens auf die Person?",
              "Was gilt für die Kraft des linken Teams auf das Seil und die Kraft des rechten Teams auf das Seil?"]),
          options: SEC, answer: "ds",
          solution: K5(["Kuvvetler karşılıklı etkileşimden doğar ve farklı cisimlere etki eder (masa ↔ kutu): etki–tepki çiftidir.",
            "Kuvvetlerden biri el kuvveti nedeniyle fazladır (N = G + P); büyüklükleri eşit değildir, bu yüzden dengeleyen kuvvetler değildir. Ağırlığın tepkisi kitabın Dünya'yı çekmesidir, masanın tepkisi değil.",
            "İkisi de aynı cisme (lambaya) etki eder, eşit büyüklükte ve zıt yönlüdür: birbirini dengeler. Ağırlığın etki–tepki eşi lambanın Dünya'yı çekmesidir.",
            "Biri duvara, diğeri kişiye etki eder; ikisi aynı cisme etki etmediği için dengeleyen kuvvet değildir, aynı etkileşimden de doğmadıkları için etki–tepki çifti de değildir (duvar–kişi ve kişi–zemin ayrı etkileşimlerdir).",
            "İkisi de aynı cisme (halata) etki eder, eşit ve zıt yönlüdür; halat durgun olduğundan birbirini dengeler."],
            ["The forces arise from one interaction and act on different bodies (table ↔ box): an action–reaction pair.",
              "One force is larger because of the hand force (N = G + P); the sizes differ, so they do not balance. The reaction to the weight is the book pulling on the Earth, not the table's force.",
              "Both act on the same body (the lamp), equal in size and opposite: they balance. The reaction partner of the weight is the lamp pulling on the Earth.",
              "One acts on the wall, the other on the person; since they do not act on the same body they do not balance, and since they come from different interactions they are not an action–reaction pair either.",
              "Both act on the same body (the rope), equal and opposite; since the rope is at rest they balance."],
            ["Die Kräfte entstehen aus einer Wechselwirkung und greifen an verschiedenen Körpern an (Tisch ↔ Kiste): ein Wechselwirkungspaar.",
              "Eine Kraft ist wegen der Handkraft größer (N = G + P); die Beträge sind verschieden, sie heben sich also nicht auf. Die Gegenkraft zum Gewicht ist das Ziehen des Buches an der Erde, nicht die Kraft des Tisches.",
              "Beide greifen am selben Körper (der Lampe) an, gleich groß und entgegengesetzt: Sie heben sich auf. Die Gegenkraft zum Gewicht ist das Ziehen der Lampe an der Erde.",
              "Eine greift an der Wand, die andere an der Person an; da sie nicht am selben Körper angreifen, heben sie sich nicht auf, und da sie aus verschiedenen Wechselwirkungen stammen, sind sie auch kein Wechselwirkungspaar.",
              "Beide greifen am selben Körper (dem Seil) an, gleich groß und entgegengesetzt; da das Seil ruht, heben sie sich auf."]) },
        { kind: "text", points: 2,
          text: L3("Seçiminizi, etki–tepki çiftlerinin ve dengelenmiş kuvvetlerin ayırt edici özelliklerini kullanarak gerekçelendiriniz.", "Justify your choice using the distinguishing features of action–reaction pairs and of balanced forces.", "Begründen Sie Ihre Wahl mit den Unterscheidungsmerkmalen von Wechselwirkungspaaren und aufgehobenen Kräften."),
          model: L3("Etki–tepki çifti aynı etkileşimden doğar, eşit büyüklükte ve zıt yönlüdür ve farklı cisimlere etki eder; birbirini yok etmez. Dengelenmiş kuvvetler ise aynı cisme etki eder, eşit büyüklükte ve zıt yönlüdür ve cismin net kuvvetini sıfır yapar. Soruda verilen iki kuvvetin hangi cisimlere etki ettiği ve büyüklüklerinin eşit olup olmadığı bu ölçütlerle kontrol edilir.", "An action–reaction pair comes from the same interaction, has equal size and opposite direction and acts on different bodies; it does not cancel. Balanced forces act on the same body, are equal and opposite and make its net force zero. The two forces in the question are checked against these criteria: on which bodies they act and whether their sizes are equal.", "Ein Wechselwirkungspaar entsteht aus derselben Wechselwirkung, ist gleich groß und entgegengesetzt gerichtet und greift an verschiedenen Körpern an; es hebt sich nicht auf. Aufgehobene Kräfte greifen am selben Körper an, sind gleich groß und entgegengesetzt und machen dessen Nettokraft null. Die beiden Kräfte der Aufgabe werden mit diesen Kriterien geprüft: an welchen Körpern sie angreifen und ob sie gleich groß sind."),
          rubric: [
            { points: 1, text: L3("Etki–tepki çiftinin farklı cisimlere etki ettiğini, dengelenmiş kuvvetlerin ise aynı cisme etki ettiğini belirtir.", "States that action–reaction forces act on different bodies and balanced forces on the same body.", "Gibt an, dass Wechselwirkungskräfte an verschiedenen Körpern und aufgehobene Kräfte am selben Körper angreifen.") },
            { points: 1, text: L3("Verilen iki kuvvete bu ölçütü uygulayarak seçimini gerekçelendirir.", "Applies this criterion to the two given forces to justify the choice.", "Wendet dieses Kriterium auf die beiden Kräfte an und begründet die Wahl.") },
          ] },
      ],
      scenarios: [
        { // k1 üst üste kutular, masa
          vars: { A: { values: [3, 4, 5, 6] }, B: { values: [2, 3, 4, 5] }, X: "(A + B) * 10", ds: 1 },
          figure: (v, f) => {
            const s = f.svg(340, 150), hA = OLC(v.A, 6, 30, 40), hB = OLC(v.B, 5, 28, 38), wA = 56, wB = 80, bx = 60;
            s.add(f.line(20, 118, 200, 118, "ln thick"), f.line(30, 118, 30, 142), f.line(190, 118, 190, 142),
              f.box(bx, 118 - hB, wB, hB, "m_2"), f.box(bx + (wB - wA) / 2, 118 - hB - hA, wA, hA, "m_1"),
              f.text(214, 50, "m_1 = " + f.$("A") + " kg", { a: "start", halo: true }), f.text(214, 72, "m_2 = " + f.$("B") + " kg", { a: "start", halo: true }), f.text(214, 94, FC(f, "masa", "table", "Tisch"), { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir masanın üstünde, kütlesi {B} kg olan bir kutunun üzerinde kütlesi {A} kg olan ikinci bir kutu duruyor; ikisi de durgundur. Üstteki kutunun kütlesi m₁, alttakinin kütlesi m₂'dir.",
            "A box of mass {A} kg rests on top of another box of mass {B} kg, and both stand at rest on a table. The upper box has mass m₁, the lower box m₂.",
            "Auf einem Tisch ruht eine Kiste der Masse {A} kg auf einer zweiten Kiste der Masse {B} kg; beide sind in Ruhe. Die obere Kiste hat die Masse m₁, die untere m₂.")),
        },
        { // k2 kitap, el bastırır
          vars: { A: { values: [0.5, 1, 1.5, 2] }, B: { values: [10, 15, 20, 30] }, X: "A * 10 + B", ds: 3 },
          figure: (v, f) => {
            const s = f.svg(340, 150), bx = 70, by = 98, h = OLC(v.A, 2, 12, 20);
            s.add(f.line(20, 118, 200, 118, "ln thick"), f.line(30, 118, 30, 142), f.line(190, 118, 190, 142),
              f.box(bx, 118 - h, 100, h, ""),
              f.arrow(bx + 50, 118 - h - 44, bx + 50, 118 - h - 2, "acc"), f.text(bx + 58, 118 - h - 26, "P = " + f.$("B") + " N", { a: "start", halo: true }),
              f.text(214, 50, "m = " + f.$("A") + " kg", { a: "start", halo: true }), f.text(214, 72, FC(f, "el kuvveti P", "hand force P", "Handkraft P"), { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Kütlesi {A} kg olan bir kitap masanın üstünde durgundur. Bir öğrenci elini kitabın üstüne koyup onu {B} N'luk düşey bir kuvvetle aşağı doğru bastırıyor; kitap yine durgun kalıyor.",
            "A book of mass {A} kg rests on a table. A student places a hand on it and presses it down with a vertical force of {B} N; the book stays at rest.",
            "Ein Buch der Masse {A} kg liegt auf einem Tisch. Ein Schüler legt die Hand darauf und drückt es mit einer senkrechten Kraft von {B} N nach unten; das Buch bleibt in Ruhe.")),
        },
        { // k3 asılı lamba
          vars: { A: { values: [2, 3, 4, 5] }, B: 0, X: "A * 10", ds: 2 },
          figure: (v, f) => {
            const s = f.svg(340, 150), cx = 100, h = OLC(v.A, 5, 30, 40);
            s.add(f.tavan(cx - 40, cx + 40, 12), f.line(cx, 12, cx, 70, "ln"), f.nesne("counter", cx - 22, 70, 44, h, ""),
              f.text(214, 50, "m = " + f.$("A") + " kg", { a: "start", halo: true }), f.text(214, 72, FC(f, "tavan", "ceiling", "Decke"), { a: "start", halo: true }), f.text(cx + 8, 40, FC(f, "ip", "cord", "Seil"), { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Tavandan ağırlığı ihmal edilebilir bir iple asılan, kütlesi {A} kg olan bir lamba durgun hâldedir.",
            "A lamp of mass {A} kg hangs at rest from the ceiling on a cord of negligible weight.",
            "Eine Lampe der Masse {A} kg hängt in Ruhe an einem Seil vernachlässigbarer Masse von der Decke.")),
        },
        { // k4 duvarı iten kişi
          vars: { A: { values: [120, 150, 200, 250] }, B: 0, X: "A", ds: 3 },
          figure: (v, f) => {
            const s = f.svg(340, 150);
            s.add(f.zemin("plain", 14, 190, 120), f.line(160, 20, 160, 120, "ln thick"), f.kisi(110, 120, 60, 1),
              f.arrow(134, 79, 158, 79, "acc"), f.text(146, 66, "F", { halo: true }),
              f.text(214, 50, "F = " + f.$("A") + " N", { a: "start", halo: true }), f.text(214, 72, FC(f, "kişi durgun", "person at rest", "Person ruht"), { a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir kişi, ayakkabıları kaymadan, dikey bir duvarı yatay olarak {A} N'luk kuvvetle itiyor ve durgun kalıyor.",
            "A person, whose shoes do not slip, pushes a vertical wall horizontally with a force of {A} N and stays at rest.",
            "Eine Person, deren Schuhe nicht rutschen, drückt waagerecht mit {A} N gegen eine senkrechte Wand und bleibt in Ruhe.")),
        },
        { // k5 halat çekme
          vars: { A: { values: [4, 5, 6, 8] }, B: { values: [300, 350, 400, 450] }, X: "A * B", ds: 2 },
          figure: (v, f) => {
            const s = f.svg(340, 150);
            s.add(f.zemin("cimen", 8, 332, 110), f.line(40, 80, 300, 80, "ln thick"),
              f.kisi(60, 110, 50, 1), f.kisi(94, 110, 50, 1), f.kisi(250, 110, 50, -1), f.kisi(284, 110, 50, -1),
              f.text(77, 28, FC(f, "sol takım", "left team", "linkes Team"), { halo: true }), f.text(267, 28, FC(f, "sağ takım", "right team", "rechtes Team"), { halo: true }),
              f.text(170, 62, FC(f, "halat", "rope", "Seil"), { halo: true }), f.text(267, 46, f.$("A") + " × " + f.$("B") + " N", { halo: true }));
            return s;
          },
          text: X((w) => w("İki takım halat çekme yarışında zıt yönlerden halatı çekiyor; halat durgun. Sağ takımdaki {A} kişinin her biri halata {B} N'luk yatay kuvvet uyguluyor.",
            "Two teams pull a rope from opposite sides in a tug of war and the rope stays at rest. Each of the {A} people in the right team pulls on the rope with a horizontal force of {B} N.",
            "Zwei Teams ziehen beim Tauziehen von entgegengesetzten Seiten am Seil, und das Seil ruht. Jede der {A} Personen im rechten Team zieht mit einer waagerechten Kraft von {B} N am Seil.")),
        },
      ],
    });
  }

  // ======================= 9 · kuvvet · dusey-ip =======================
  {
    // şekil: destek (o.dest) + ip + üst yük + ip + alt yük; o: {dest, a (yazı), up (ok yönü: 1 yukarı, -1 aşağı, 0 yok), k1, k2, m1, m2}
    function ipFig(f, o) {
      const s = f.svg(340, 190), cx = 100, h1 = o.h1, h2 = o.h2, w1 = o.w1, w2 = o.w2, y1 = 62, y2 = y1 + h1 + 28;
      if (o.dest === "tavan") s.add(f.tavan(cx - 44, cx + 44, 14), f.line(cx, 14, cx, y1, "ln"));
      else if (o.dest === "vinc") s.add(f.line(20, 14, 180, 14, "ln thick"), f.line(20, 8, 20, 20), f.line(cx, 14, cx, y1, "ln"), f.text(cx + 8, 26, FC(f, "vinç kolu", "crane jib", "Kranausleger"), { a: "start", halo: true }));
      else if (o.dest === "dron") s.add(f.box(cx - 36, 20, 72, 16, FC(f, "dron", "drone", "Drohne")), f.line(cx, 36, cx, y1, "ln"));
      else if (o.dest === "asansor") s.add(f.rect(cx - 62, 6, 124, 174, "thin"), f.tavan(cx - 62, cx + 62, 14), f.line(cx, 14, cx, y1, "ln"), f.text(cx + 66, 176, FC(f, "asansör", "lift", "Aufzug"), { a: "start", halo: true }));
      else s.add(f.line(20, 14, 180, 14, "ln thick"), f.line(cx, 14, cx, y1, "ln"), f.text(cx + 8, 26, FC(f, "makarasız halat", "rope, no pulley", "Seil ohne Rolle"), { a: "start", halo: true }));
      s.add(f.nesne(o.k1, cx - w1 / 2, y1, w1, h1, ""), f.line(cx, y1 + h1, cx, y2, "ln"), f.nesne(o.k2, cx - w2 / 2, y2, w2, h2, ""));
      const xr = o.dest === "asansor" ? 190 : 214;
      s.add(f.text(xr, 44, "m_1 = " + o.m1 + " kg", { a: "start", halo: true }), f.text(xr, 66, "m_2 = " + o.m2 + " kg", { a: "start", halo: true }), f.text(xr, 92, o.a, { a: "start", halo: true }));
      if (o.ok) s.add(f.arrow(xr + 10, o.ok > 0 ? 154 : 112, xr + 10, o.ok > 0 ? 112 : 154, "acc"));
      return s;
    }
    QB.add({
      id: "yazili-kuvvet-iki-cisim-dusey-ip-gerilme", subject: "fizik", topic: "kuvvet", grade: 9, level: 3,
      aile: "ht3-dusey-ip", type: "yazili", outcome: "FİZ.11.1.4",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "T2", decimals: 1,
          partial: [{ points: 1, text: L3("Alt cisme etki eden kuvvetleri (ağırlık ve alt ip gerilmesi) yazar.", "Writes the forces on the lower body (weight and lower cord tension).", "Schreibt die Kräfte auf den unteren Körper (Gewicht und untere Seilkraft).") }],
          text: L3("Alttaki cismi tutan ipteki gerilme kuvveti T₂ kaç N'dur? (g = 10 m/s²)", "How large is the tension T₂ in the cord holding the lower body, in N? (g = 10 m/s²)", "Wie groß ist die Seilkraft T₂ im Seil, das den unteren Körper hält, in N? (g = 10 m/s²)"),
          solution: L3("Alt cisim için (yukarı yönü pozitif alalım): T₂ − m₂ · g = m₂ · a. T₂ = m₂ · (g + a) = {m2} · (10 + ({a})) = {T2} N.", "For the lower body (upward positive): T₂ − m₂ · g = m₂ · a. T₂ = m₂ · (g + a) = {m2} · (10 + ({a})) = {T2} N.", "Für den unteren Körper (nach oben positiv): T₂ − m₂ · g = m₂ · a. T₂ = m₂ · (g + a) = {m2} · (10 + ({a})) = {T2} N.") },
        { kind: "number", points: 3, unit: U("N"), answer: "T1", decimals: 1,
          partial: [{ points: 1, text: L3("İki cismi tek sistem alır ya da üst cisme T₁, T₂ ve ağırlığı doğru yönlerle yazar.", "Treats both bodies as one system or writes T₁, T₂ and the weight on the upper body with correct directions.", "Betrachtet beide Körper als ein System oder schreibt T₁, T₂ und das Gewicht am oberen Körper mit richtigen Richtungen.") }, { points: 1, text: L3("Üst ip için toplam kütleyi (m₁ + m₂) kullanır.", "Uses the total mass (m₁ + m₂) for the upper cord.", "Verwendet für das obere Seil die Gesamtmasse (m₁ + m₂).") }],
          text: L3("Üstteki ipteki gerilme kuvveti T₁ kaç N'dur?", "How large is the tension T₁ in the upper cord, in N?", "Wie groß ist die Seilkraft T₁ im oberen Seil, in N?"),
          solution: L3("Üst ip iki cismi birlikte taşır: T₁ − (m₁ + m₂) · g = (m₁ + m₂) · a. T₁ = (m₁ + m₂) · (g + a) = ({m1} + {m2}) · (10 + ({a})) = {T1} N. (Kontrol: üst cisim için T₁ − T₂ − m₁ · g = m₁ · a.)", "The upper cord carries both bodies: T₁ − (m₁ + m₂) · g = (m₁ + m₂) · a. T₁ = (m₁ + m₂) · (g + a) = ({m1} + {m2}) · (10 + ({a})) = {T1} N. (Check: for the upper body T₁ − T₂ − m₁ · g = m₁ · a.)", "Das obere Seil trägt beide Körper: T₁ − (m₁ + m₂) · g = (m₁ + m₂) · a. T₁ = (m₁ + m₂) · (g + a) = ({m1} + {m2}) · (10 + ({a})) = {T1} N. (Kontrolle: am oberen Körper T₁ − T₂ − m₁ · g = m₁ · a.)") },
        { kind: "text", points: 2,
          text: L3("T₁'in neden T₂'den büyük olduğunu, üstteki ipin taşıdığı yükü açıklayarak yazınız.", "Explain why T₁ is larger than T₂ by describing the load the upper cord carries.", "Erklären Sie, warum T₁ größer als T₂ ist, indem Sie die Last beschreiben, die das obere Seil trägt."),
          model: L3("Alttaki ip yalnızca alttaki cismi (m₂) taşır ve ona ivme kazandırır. Üstteki ip ise hem üstteki cismi hem de altındaki cismi taşır; yani yükü m₁ + m₂ kütlesinindir. Aynı ivmede daha büyük kütleye daha büyük kuvvet gerektiğinden T₁ > T₂ olur; fark üst cismin (g + a) ile çarpılan m₁ kadar kuvvetidir.", "The lower cord carries only the lower body (m₂) and accelerates it. The upper cord carries the upper body and the body below it, so its load is the mass m₁ + m₂. At the same acceleration a larger mass needs a larger force, so T₁ > T₂; the difference is m₁ · (g + a), the force for the upper body.", "Das untere Seil trägt nur den unteren Körper (m₂) und beschleunigt ihn. Das obere Seil trägt den oberen Körper und den darunter hängenden, seine Last ist also die Masse m₁ + m₂. Bei gleicher Beschleunigung braucht die größere Masse die größere Kraft, also T₁ > T₂; der Unterschied ist m₁ · (g + a), die Kraft für den oberen Körper."),
          rubric: [
            { points: 1, text: L3("Alt ipin yalnız m₂'yi, üst ipin m₁ + m₂'yi taşıdığını belirtir.", "States that the lower cord carries only m₂ and the upper cord m₁ + m₂.", "Gibt an, dass das untere Seil nur m₂ und das obere m₁ + m₂ trägt.") },
            { points: 1, text: L3("Farkın üst cismin (ağırlık + ivme) kuvvetinden, yani m₁ · (g + a)'dan geldiğini yazar.", "Writes that the difference is the force on the upper body, m₁ · (g + a).", "Schreibt, dass der Unterschied die Kraft auf den oberen Körper, m₁ · (g + a), ist.") },
          ] },
      ],
      scenarios: [
        { // k1 tavan, durgun, iki ağırlık
          vars: { m1: { values: [2, 3, 4, 5] }, m2: { values: [1, 2, 3] }, a: 0, T2: "m2 * (10 + a)", T1: "(m1 + m2) * (10 + a)" },
          figure: (v, f) => ipFig(f, { dest: "tavan", k1: "weight", k2: "weight", h1: OLC(v.m1, 5, 30, 40), h2: OLC(v.m2, 3, 26, 34), w1: OLC(v.m1, 5, 34, 44), w2: OLC(v.m2, 3, 28, 38), m1: f.$("m1"), m2: f.$("m2"), a: FC(f, "durgun", "at rest", "in Ruhe") }),
          text: X((w) => w("Bir laboratuvarın tavanına asılan bir ipin ucunda kütlesi {m1} kg olan bir ağırlık, bu ağırlığın altında da başka bir iple bağlı kütlesi {m2} kg olan ikinci bir ağırlık durgun hâlde asılıdır. İpler hafiftir ve uzamaz.",
            "A weight of mass {m1} kg hangs from a laboratory ceiling on a cord, and a second weight of mass {m2} kg hangs below it on another cord; everything is at rest. The cords are light and do not stretch.",
            "Von der Decke eines Labors hängt an einem Seil ein Gewicht der Masse {m1} kg, darunter an einem weiteren Seil ein zweites Gewicht der Masse {m2} kg; alles ruht. Die Seile sind leicht und dehnen sich nicht.")),
        },
        { // k2 vinç, yukarı ivmeli, iki kova
          vars: { m1: { values: [20, 30, 40, 50] }, m2: { values: [10, 20, 30] }, a: 2, T2: "m2 * (10 + a)", T1: "(m1 + m2) * (10 + a)" },
          figure: (v, f) => ipFig(f, { dest: "vinc", k1: "bucket", k2: "bucket", h1: OLC(v.m1, 50, 32, 42), h2: OLC(v.m2, 30, 26, 36), w1: OLC(v.m1, 50, 36, 46), w2: OLC(v.m2, 30, 30, 40), m1: f.$("m1"), m2: f.$("m2"), ok: 1, a: "a = " + f.n(2) + " m/s²" }),
          text: X((w) => w("Bir vinç, kütlesi {m1} kg olan bir beton kovasını, onun altına bir iple asılı kütlesi {m2} kg olan ikinci bir kovayla birlikte yukarı doğru 2 m/s²'lik sabit ivmeyle çekiyor. İpler hafiftir ve uzamaz.",
            "A crane lifts a concrete bucket of mass {m1} kg together with a second bucket of mass {m2} kg hanging below it on a cord, upward with a constant acceleration of 2 m/s². The cords are light and do not stretch.",
            "Ein Kran hebt einen Betoneimer der Masse {m1} kg zusammen mit einem zweiten, an einem Seil darunter hängenden Eimer der Masse {m2} kg mit einer konstanten Beschleunigung von 2 m/s² nach oben. Die Seile sind leicht und dehnen sich nicht.")),
        },
        { // k3 dron, aşağı ivmeli, iki sepet
          vars: { m1: { values: [2, 3, 4, 5] }, m2: { values: [1, 2, 3] }, a: -2, T2: "m2 * (10 + a)", T1: "(m1 + m2) * (10 + a)" },
          figure: (v, f) => ipFig(f, { dest: "dron", k1: "basket", k2: "basket", h1: OLC(v.m1, 5, 28, 38), h2: OLC(v.m2, 3, 24, 32), w1: OLC(v.m1, 5, 36, 46), w2: OLC(v.m2, 3, 30, 38), m1: f.$("m1"), m2: f.$("m2"), ok: -1, a: "a = " + f.n(2) + " m/s²" }),
          text: X((w) => w("Bir kargo dronu, kütlesi {m1} kg olan bir sepeti ve onun altına iple bağlı kütlesi {m2} kg olan ikinci bir sepeti taşırken hızlanarak alçalıyor; ivmesi aşağı yönde 2 m/s²'dir. İpler hafiftir ve uzamaz.",
            "A cargo drone carries a basket of mass {m1} kg and, tied below it, a second basket of mass {m2} kg while descending with increasing speed; its acceleration is 2 m/s² downward. The cords are light and do not stretch.",
            "Eine Frachtdrohne trägt einen Korb der Masse {m1} kg und darunter angebunden einen zweiten Korb der Masse {m2} kg und sinkt dabei mit zunehmender Geschwindigkeit; ihre Beschleunigung beträgt 2 m/s² nach unten. Die Seile sind leicht und dehnen sich nicht.")),
        },
        { // k4 sabit hızla inen halat (vinç), a = 0
          vars: { m1: { values: [20, 30, 40] }, m2: { values: [10, 15, 25] }, a: 0, T2: "m2 * (10 + a)", T1: "(m1 + m2) * (10 + a)" },
          figure: (v, f) => ipFig(f, { dest: "halat", k1: "counter", k2: "counter", h1: OLC(v.m1, 40, 30, 40), h2: OLC(v.m2, 25, 26, 34), w1: OLC(v.m1, 40, 36, 46), w2: OLC(v.m2, 25, 30, 38), m1: f.$("m1"), m2: f.$("m2"), a: FC(f, "sabit hız", "constant speed", "konst. Tempo") }),
          text: X((w) => w("Bir çiftçi, kütlesi {m1} kg olan bir ağırlık takımını ve onun altına bir iple asılı kütlesi {m2} kg olan ikinci bir takımı bir halatla kuyuya sabit hızla indiriyor. İpler hafiftir ve uzamaz.",
            "A farmer lowers a set of weights of mass {m1} kg together with a second set of mass {m2} kg hanging below it on a cord into a well at constant speed. The cords are light and do not stretch.",
            "Ein Landwirt lässt einen Gewichtssatz der Masse {m1} kg zusammen mit einem zweiten, an einem Seil darunter hängenden Satz der Masse {m2} kg mit konstanter Geschwindigkeit in einen Brunnen hinab. Die Seile sind leicht und dehnen sich nicht.")),
        },
        { // k5 asansör, yukarı ivmeli (tavana bağlı)
          vars: { m1: { values: [2, 3, 4, 5] }, m2: { values: [1, 2, 3] }, a: 1.5, T2: "m2 * (10 + a)", T1: "(m1 + m2) * (10 + a)" },
          figure: (v, f) => ipFig(f, { dest: "asansor", k1: "weight", k2: "weight", h1: OLC(v.m1, 5, 28, 38), h2: OLC(v.m2, 3, 24, 32), w1: OLC(v.m1, 5, 32, 40), w2: OLC(v.m2, 3, 26, 34), m1: f.$("m1"), m2: f.$("m2"), ok: 1, a: "a = " + f.n(1.5, 1) + " m/s²" }),
          text: X((w) => w("Hızlanarak yukarı çıkan bir asansörün tavanına bir ip bağlanmış; ipin ucunda kütlesi {m1} kg olan bir cisim, onun altında da başka bir iple kütlesi {m2} kg olan ikinci bir cisim asılıdır. Asansörün ivmesi yukarı yönde 1,5 m/s²'dir ve cisimler asansöre göre durgundur. İpler hafiftir ve uzamaz.",
            "A cord is tied to the ceiling of a lift speeding up while going upward; a body of mass {m1} kg hangs from it and a second body of mass {m2} kg hangs below that on another cord. The lift accelerates upward at 1.5 m/s² and the bodies are at rest relative to the lift. The cords are light and do not stretch.",
            "An der Decke eines nach oben beschleunigenden Aufzugs ist ein Seil befestigt; daran hängt ein Körper der Masse {m1} kg und darunter an einem weiteren Seil ein zweiter Körper der Masse {m2} kg. Der Aufzug beschleunigt mit 1,5 m/s² nach oben, die Körper ruhen relativ zum Aufzug. Die Seile sind leicht und dehnen sich nicht.")),
        },
      ],
    });
  }
})();
