// FİZİK · momentum (11. sınıf) — aile-22 (#28): 3 kolay + 3 zor kalıp.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile22.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;
  const DUR = (f) => FC(f, "durgun", "at rest", "in Ruhe");
  const ONCE = (f) => FC(f, "Önce", "Before", "Vorher");
  const SONRA = (f) => FC(f, "Sonra", "After", "Nachher");

  // ayrilma şeması: üst panel iki cisim yan yana durgun, alt panelde zıt yönlere ayrılır.
  //   A, B: arabaDizisi araç tanımı (x yok); aEt, bEt: sonraki hız etiketleri; dx: ayrılınca dışa kayma (px)
  function ayrilFig(f, o) {
    const xa = o.xa || 150, xb = o.xb || 200, dx = o.dx || 60;
    return f.onceSonra({ etY: 14,
      zemin: o.zemin, etOnce: ONCE(f), etSonra: SONRA(f),
      once: [{ ...o.A, x: xa, yon: 0, v: o.onceEt || DUR(f) }, { ...o.B, x: xb, yon: 0 }],
      sonra: [{ ...o.A, x: xa - dx, yon: -1, v: o.aEt }, { ...o.B, x: xb + dx, yon: 1, v: o.bEt }],
    });
  }

  // ---------- Aile "momentum-geri-tepme" (11 | momentum | kolay): durgun sistem ikiye ayrılır, m₁·v₁ = m₂·v₂ ----------
  QB.add({
    id: "fiz11-momentum-geri-tepme-kolay", subject: "fizik", topic: "momentum", grade: 11, level: 1,
    aile: "momentum-geri-tepme",
    unit: "m/s",
    scenarios: [
      { // k1 tüfeğin geri tepmesi
        vars: { m: { values: [10, 15, 20, 25] }, v: { values: [300, 400, 500, 600, 800] }, M: { values: [2, 2.5, 3, 4, 5] } },
        where: [E1("m * v / (1000 * M)"), "m * v / (1000 * M) >= 0.6"],
        answer: "m * v / (1000 * M)", decimals: 1,
        distractors: ["m * v / (100 * M)", "2 * m * v / (1000 * M)", "m * v / (2000 * M)", "M * v / 1000"],
        figure: (v, f) => ayrilFig(f, { xa: 150, xb: 204, dx: 56, A: { tur: "block", w: 76, h: 16, et: f.n(v.M) + " kg" }, B: { tur: "ball", r: 5 },
          aEt: "V = ?", bEt: f.n(v.m) + " g · " + f.n(v.v) + " m/s" }),
        text: X((w) => w("Kütlesi {M} kg olan bir av tüfeği başlangıçta durgun tutuluyor. Tüfekten {m} g kütleli bir mermi yatay doğrultuda {v} m/s hızla çıkıyor. Tüfeğin geri tepme süratı kaç m/s'dir? (Tüfeği tutan kuvvet ihmal edilir.)",
          "A hunting rifle of mass {M} kg is initially held at rest. A bullet of mass {m} g leaves it horizontally at {v} m/s. What is the recoil speed of the rifle, in m/s? (Ignore the force of the hands holding it.)",
          "Ein Jagdgewehr der Masse {M} kg wird anfangs in Ruhe gehalten. Ein Geschoss der Masse {m} g verlässt es waagerecht mit {v} m/s. Mit welchem Geschwindigkeitsbetrag stößt das Gewehr zurück, in m/s? (Die Haltekraft wird vernachlässigt.)")),
        steps: X((w) => [
          w("Atıştan önce tüfek ve mermi durgundur; sistemin toplam momentumu sıfırdır.", "Before firing, rifle and bullet are at rest; the total momentum of the system is zero.", "Vor dem Schuss ruhen Gewehr und Geschoss; der Gesamtimpuls des Systems ist null."),
          w("Atıştan sonra da toplam momentum sıfır kalır: m·v = M·V → {=m/1000:3}·{v} = {M}·V.", "After firing the total momentum stays zero: m·v = M·V → {=m/1000:3}·{v} = {M}·V.", "Auch nach dem Schuss bleibt der Gesamtimpuls null: m·v = M·V → {=m/1000:3}·{v} = {M}·V."),
          w("V = {=m*v/1000:1} / {M} = {=m*v/(1000*M):1} m/s (mermiye zıt yönde).", "V = {=m*v/1000:1} / {M} = {=m*v/(1000*M):1} m/s (opposite to the bullet).", "V = {=m*v/1000:1} / {M} = {=m*v/(1000*M):1} m/s (entgegen dem Geschoss).")]),
      },
      { // k2 buz pistinde birbirini iten iki patenci
        vars: { mA: { values: [45, 50, 60, 70] }, vA: { values: [1.2, 1.5, 2, 2.4, 3] }, mB: { values: [40, 50, 60, 75, 80] } },
        where: ["mA != mB", E1("mA * vA / mB")],
        answer: "mA * vA / mB", decimals: 1,
        distractors: ["mB * vA / mA", "mA * vA / (mA + mB)", "2 * mA * vA / mB", "vA / 2"],
        figure: (v, f) => ayrilFig(f, { zemin: "buz", xa: 150, xb: 196, dx: 66, A: { tur: "block", w: 40, h: 30, et: f.n(v.mA) }, B: { tur: "block", w: 40, h: 30, et: f.n(v.mB) },
          aEt: "A: " + f.n(v.vA) + " m/s", bEt: "B: ?" }),
        text: X((w) => w("Buz pistinde yan yana durgun duran A ve B patencilerinin kütleleri sırasıyla {mA} kg ve {mB} kg'dır. Birbirlerini iterek ayrılıyorlar; A patencisi {vA} m/s süratle geriye kayıyor. B patencisinin süratı kaç m/s olur? (Sürtünme ihmal edilir; şekildeki sayılar kütleleri kg cinsinden gösterir.)",
          "Skaters A and B, of masses {mA} kg and {mB} kg, stand side by side at rest on an ice rink. They push each other apart; skater A slides backwards at {vA} m/s. What is the speed of skater B, in m/s? (Ignore friction; the numbers in the figure are masses in kg.)",
          "Die Eisläufer A und B mit den Massen {mA} kg und {mB} kg stehen nebeneinander in Ruhe auf einer Eisbahn. Sie stoßen sich voneinander ab; A gleitet mit {vA} m/s rückwärts. Wie groß ist der Geschwindigkeitsbetrag von B, in m/s? (Reibung vernachlässigt; die Zahlen in der Abbildung sind Massen in kg.)")),
        steps: X((w) => [
          w("İtişmeden önce toplam momentum sıfırdır; itişmede yalnız iç kuvvetler etki eder, toplam momentum sıfır kalır.", "Before the push the total momentum is zero; only internal forces act, so it stays zero.", "Vor dem Abstoßen ist der Gesamtimpuls null; es wirken nur innere Kräfte, also bleibt er null."),
          w("m_A·v_A = m_B·v_B → {mA}·{vA} = {mB}·v_B → v_B = {=mA*vA:1} / {mB} = {=mA*vA/mB:1} m/s.", "m_A·v_A = m_B·v_B → {mA}·{vA} = {mB}·v_B → v_B = {=mA*vA:1} / {mB} = {=mA*vA/mB:1} m/s.", "m_A·v_A = m_B·v_B → {mA}·{vA} = {mB}·v_B → v_B = {=mA*vA:1} / {mB} = {=mA*vA/mB:1} m/s.")]),
      },
      { // k3 durgun kayıktan iskeleye atlayan çocuk
        vars: { m: { values: [30, 35, 40, 45, 50] }, u: { values: [2, 2.5, 3, 4] }, M: { values: [60, 80, 90, 100, 120] } },
        where: [E1("m * u / M")],
        answer: "m * u / M", decimals: 1,
        distractors: ["m * u / (m + M)", "M * u / m", "u", "2 * m * u / M"],
        figure: (v, f) => ayrilFig(f, { xa: 140, xb: 196, dx: 60, zemin: "buz", A: { tur: "tray", w: 76, h: 22, et: f.n(v.M) + " kg" }, B: { tur: "block", w: 26, h: 34, et: f.n(v.m) },
          aEt: FC(f, "kayık: ?", "boat: ?", "Boot: ?"), bEt: f.n(v.u) + " m/s" }),
        text: X((w) => w("Durgun sudaki {M} kg kütleli bir kayığın içinde duran {m} kg kütleli bir çocuk, yere göre {u} m/s yatay hızla iskeleye atlıyor. Çocuk atladıktan hemen sonra kayığın süratı kaç m/s olur? (Suyun direnci ihmal edilir.)",
          "A child of mass {m} kg stands in a boat of mass {M} kg on still water and jumps onto the pier with a horizontal velocity of {u} m/s relative to the ground. What is the speed of the boat just after the jump, in m/s? (Ignore water resistance.)",
          "Ein Kind der Masse {m} kg steht in einem Boot der Masse {M} kg auf ruhigem Wasser und springt mit einer waagerechten Geschwindigkeit von {u} m/s relativ zum Ufer auf den Steg. Wie groß ist der Geschwindigkeitsbetrag des Bootes direkt nach dem Sprung, in m/s? (Wasserwiderstand vernachlässigt.)")),
        steps: X((w) => [
          w("Kayık + çocuk sistemi başta durgundur, toplam momentum sıfırdır.", "Boat + child are initially at rest; the total momentum is zero.", "Boot + Kind ruhen anfangs; der Gesamtimpuls ist null."),
          w("Atlayıştan sonra: m·u = M·V → {m}·{u} = {M}·V → V = {=m*u:1} / {M} = {=m*u/M:1} m/s; kayık çocuğa zıt yönde gider.", "After the jump: m·u = M·V → {m}·{u} = {M}·V → V = {=m*u:1} / {M} = {=m*u/M:1} m/s; the boat moves opposite to the child.", "Nach dem Sprung: m·u = M·V → {m}·{u} = {M}·V → V = {=m*u:1} / {M} = {=m*u/M:1} m/s; das Boot bewegt sich entgegen dem Kind.")]),
      },
      { // k4 kaykay üzerindeki öğrenci çantayı ileri atar
        vars: { m: { values: [2, 3, 4, 5, 6] }, v: { values: [4, 5, 6, 8, 10] }, M: { values: [40, 48, 50, 60, 64] } },
        where: [E2("m * v / M")],
        answer: "m * v / M", decimals: 2,
        distractors: ["m * v / (m + M)", "M * v / (m * 100)", "2 * m * v / M", "m * v / M / 2"],
        figure: (v, f) => ayrilFig(f, { xa: 170, xb: 214, dx: 60, A: { tur: "skate", w: 36, h: 40, et: "" }, B: { tur: "block", w: 22, h: 18, et: "" },
          aEt: "V = ?", bEt: f.n(v.m) + " kg · " + f.n(v.v) + " m/s" }),
        text: X((w) => w("Durgun bir kaykayın üzerinde duran öğrenci ile kaykayın toplam kütlesi {M} kg'dır. Öğrenci elindeki {m} kg kütleli çantayı yere göre {v} m/s yatay hızla ileri fırlatıyor. Çanta elden çıktıktan hemen sonra öğrenci ile kaykayın süratı kaç m/s olur? (Sürtünme ihmal edilir.)",
          "A student stands on a skateboard at rest; student and board together have a mass of {M} kg. The student throws a bag of mass {m} kg forwards with a horizontal velocity of {v} m/s relative to the ground. What is the speed of the student and board just after the bag leaves the hands, in m/s? (Ignore friction.)",
          "Ein Schüler steht auf einem ruhenden Skateboard; Schüler und Board haben zusammen die Masse {M} kg. Der Schüler wirft eine Tasche der Masse {m} kg mit einer waagerechten Geschwindigkeit von {v} m/s relativ zum Boden nach vorn. Wie groß ist der Geschwindigkeitsbetrag von Schüler und Board direkt danach, in m/s? (Reibung vernachlässigt.)")),
        steps: X((w) => [
          w("Atıştan önce toplam momentum sıfırdır; atışta yatay dış kuvvet yoktur.", "Before the throw the total momentum is zero; no horizontal external force acts.", "Vor dem Wurf ist der Gesamtimpuls null; es wirkt keine waagerechte äußere Kraft."),
          w("m·v = M·V → {m}·{v} = {M}·V → V = {=m*v:0} / {M} = {=m*v/M:2} m/s (çantaya zıt yönde).", "m·v = M·V → {m}·{v} = {M}·V → V = {=m*v:0} / {M} = {=m*v/M:2} m/s (opposite to the bag).", "m·v = M·V → {m}·{v} = {M}·V → V = {=m*v:0} / {M} = {=m*v/M:2} m/s (entgegen der Tasche).")]),
      },
      { // k5 uzayda durgun astronot alet fırlatır
        vars: { m: { values: [1, 1.5, 2, 3, 4] }, v: { values: [3, 4, 5, 6, 8] }, M: { values: [75, 80, 100, 120, 150] } },
        where: [E2("m * v / M"), "m * v / M >= 0.04"],
        answer: "m * v / M", decimals: 2,
        distractors: ["m * v / (m + M)", "v / M", "2 * m * v / M", "M / (m * v)"],
        figure: (v, f) => {
          const s = f.svg(340, 150), y = 76;
          s.add(f.circle(150, y - 30, 11, "obj"), f.rect(136, y - 18, 28, 40, "obj", 6), f.line(150, y + 22, 142, y + 46), f.line(150, y + 22, 158, y + 46),
            f.line(164, y - 8, 186, y - 4), f.rect(196, y - 12, 26, 14, "obj", 2), f.arrow(228, y - 5, 286, y - 5, "acc", 8),
            f.text(258, y - 22, f.n(v.m) + " kg · " + f.n(v.v) + " m/s", { halo: true }), f.arrow(126, y, 72, y, "acc", 8), f.text(98, y - 16, "V = ?", { cls: "b", halo: true }),
            f.text(150, y + 64, FC(f, "astronot + giysi: ", "astronaut + suit: ", "Astronaut + Anzug: ") + f.n(v.M) + " kg", { halo: true }),
            f.text(312, 18, FC(f, "başta durgun", "initially at rest", "anfangs in Ruhe"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Uzay istasyonunun dışında, istasyona göre durgun olan bir astronot ile giysisinin toplam kütlesi {M} kg'dır. Astronot elindeki {m} kg kütleli bir aleti istasyona göre {v} m/s hızla fırlatıyor. Astronotun istasyona göre kazandığı sürat kaç m/s'dir?",
          "Outside a space station, an astronaut at rest relative to the station has a total mass (with suit) of {M} kg. The astronaut throws a tool of mass {m} kg at {v} m/s relative to the station. What speed relative to the station does the astronaut gain, in m/s?",
          "Außerhalb einer Raumstation ruht ein Astronaut relativ zur Station; mit Anzug beträgt die Masse {M} kg. Er wirft ein Werkzeug der Masse {m} kg mit {v} m/s relativ zur Station weg. Welchen Geschwindigkeitsbetrag relativ zur Station erhält der Astronaut, in m/s?")),
        steps: X((w) => [
          w("Uzayda dış kuvvet yoktur; başta durgun olan sistemin toplam momentumu sıfırdır ve sıfır kalır.", "In space there is no external force; the system starts at rest, so its total momentum is zero and stays zero.", "Im All wirkt keine äußere Kraft; das System ruht anfangs, sein Gesamtimpuls ist null und bleibt null."),
          w("m·v = M·V → {m}·{v} = {M}·V → V = {=m*v:1} / {M} = {=m*v/M:2} m/s (alete zıt yönde).", "m·v = M·V → {m}·{v} = {M}·V → V = {=m*v:1} / {M} = {=m*v/M:2} m/s (opposite to the tool).", "m·v = M·V → {m}·{v} = {M}·V → V = {=m*v:1} / {M} = {=m*v/M:2} m/s (entgegen dem Werkzeug).")]),
      },
    ],
  });

  // ---------- Aile "momentum-pt-egim" (11 | momentum | kolay): momentum–zaman grafiğinin eğimi net kuvvettir ----------
  // ptFig: p–t grafiği; pts [[t, p], …]; xt / yt işaretli değerler
  function ptFig(f, pts, xt, yt, ad) {
    const tm = Math.max(...pts.map((p) => p[0])), pm = Math.max(...pts.map((p) => p[1]));
    const s = f.svg(340, 170);
    s.add(f.graph({ x: 70, y: 30, w: 200, h: 110, xmax: tm * 1.2, ymax: pm * 1.25, xticks: xt, yticks: yt, pts, fx: (t) => f.n(t), fy: (p) => f.n(p), xLabel: "t (s)", yLabel: "p (kg·m/s)" }));
    if (ad) s.add(f.text(330, 16, ad, { a: "end", cls: "mut", halo: true }));
    return s;
  }
  QB.add({
    id: "fiz11-momentum-pt-egim-kolay", subject: "fizik", topic: "momentum", grade: 11, level: 1,
    aile: "momentum-pt-egim",
    unit: "N",
    scenarios: [
      { // k1 durgun kızak itilir
        vars: { p1: { values: [20, 30, 40, 60, 80] }, t: { values: [2, 4, 5, 8, 10] } },
        where: [E1("p1 / t")],
        answer: "p1 / t", decimals: 1, unit: "N",
        distractors: ["p1 * t", "p1 / (2 * t)", "2 * p1 / t", "t / p1 * 10"],
        figure: (v, f) => ptFig(f, [[0, 0], [v.t, v.p1]], [v.t], [v.p1], FC(f, "kızak", "sled", "Schlitten")),
        text: X((w) => w("Karla kaplı düz bir alanda durgun duran bir kızak, bir kişi tarafından itiliyor. Kızağın momentumunun zamana göre değişimi grafikteki gibidir. Kızağa etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "A sled at rest on a flat snowy field is pushed by a person. The graph shows how the sled's momentum changes with time. What is the magnitude of the net force on the sled, in N?",
          "Ein ruhender Schlitten auf einer ebenen Schneefläche wird von einer Person geschoben. Das Diagramm zeigt, wie sich sein Impuls mit der Zeit ändert. Wie groß ist die Nettokraft auf den Schlitten, in N?")),
        steps: X((w) => [
          w("Net kuvvet momentumun değişim hızıdır: F_net = Δp / Δt (p–t grafiğinin eğimi).", "The net force is the rate of change of momentum: F_net = Δp / Δt (slope of the p–t graph).", "Die Nettokraft ist die zeitliche Impulsänderung: F_net = Δp / Δt (Steigung des p–t-Diagramms)."),
          w("F_net = ({p1} − 0) / {t} = {=p1/t:1} N.", "F_net = ({p1} − 0) / {t} = {=p1/t:1} N.", "F_net = ({p1} − 0) / {t} = {=p1/t:1} N.")]),
      },
      { // k2 fren yapan bisikletli
        vars: { p0: { values: [300, 400, 480, 600] }, t: { values: [2, 3, 4, 5, 6] } },
        where: [E1("p0 / t")],
        answer: "p0 / t", decimals: 1, unit: "N",
        distractors: ["p0 * t", "p0 / (2 * t)", "2 * p0 / t", "p0 / t / 10"],
        figure: (v, f) => ptFig(f, [[0, v.p0], [v.t, 0]], [v.t], [v.p0], FC(f, "bisiklet", "bicycle", "Fahrrad")),
        text: X((w) => w("Düz bir yolda giden bir bisikletli fren yaparak duruyor. Bisiklet ile bisikletlinin toplam momentumunun zamana göre değişimi grafikteki gibidir. Durmayı sağlayan net kuvvetin büyüklüğü kaç N'dur?",
          "A cyclist on a level road brakes to a stop. The graph shows the total momentum of cyclist and bicycle against time. What is the magnitude of the net force that stops them, in N?",
          "Ein Radfahrer auf ebener Straße bremst bis zum Stillstand. Das Diagramm zeigt den Gesamtimpuls von Fahrer und Fahrrad über der Zeit. Wie groß ist die Nettokraft, die sie abbremst, in N?")),
        steps: X((w) => [
          w("F_net = Δp / Δt; momentum {p0} kg·m/s'den 0'a {t} s'de iner.", "F_net = Δp / Δt; the momentum drops from {p0} kg·m/s to 0 in {t} s.", "F_net = Δp / Δt; der Impuls sinkt in {t} s von {p0} kg·m/s auf 0."),
          w("Δp = 0 − {p0} = −{p0} kg·m/s → |F_net| = {p0} / {t} = {=p0/t:1} N (harekete zıt yönde).", "Δp = 0 − {p0} = −{p0} kg·m/s → |F_net| = {p0} / {t} = {=p0/t:1} N (opposite to the motion).", "Δp = 0 − {p0} = −{p0} kg·m/s → |F_net| = {p0} / {t} = {=p0/t:1} N (entgegen der Bewegung).")]),
      },
      { // k3 hava rayında hızlanan araba (başlangıç momentumu sıfırdan farklı)
        vars: { p0: { values: [2, 3, 4] }, p1: { values: [6, 8, 10, 12] }, t: { values: [0.5, 1, 2, 4] } },
        where: ["p1 >= p0 + 3", E1("(p1 - p0) / t")],
        answer: "(p1 - p0) / t", decimals: 1, unit: "N",
        distractors: ["p1 / t", "(p1 + p0) / t", "(p1 - p0) * t", "p0 / t"],
        figure: (v, f) => ptFig(f, [[0, v.p0], [v.t, v.p1]], [v.t], [v.p0, v.p1], FC(f, "hava rayı arabası", "air-track glider", "Luftkissengleiter")),
        text: X((w) => w("Hava rayı üzerinde hareket eden bir arabaya, hareket yönünde ip ile çekilerek kuvvet uygulanıyor. Arabanın momentumunun zamana göre değişimi grafikteki gibidir. Arabaya etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "A cart moving on an air track is pulled by a string in its direction of motion. The graph shows the cart's momentum against time. What is the magnitude of the net force on the cart, in N?",
          "Ein Wagen auf einer Luftkissenbahn wird mit einer Schnur in Bewegungsrichtung gezogen. Das Diagramm zeigt seinen Impuls über der Zeit. Wie groß ist die Nettokraft auf den Wagen, in N?")),
        steps: X((w) => [
          w("Eğim = Δp / Δt; grafik 0 anında 0'dan değil, {p0} kg·m/s'den başlıyor.", "Slope = Δp / Δt; the graph does not start at 0 but at {p0} kg·m/s.", "Steigung = Δp / Δt; das Diagramm beginnt nicht bei 0, sondern bei {p0} kg·m/s."),
          w("F_net = ({p1} − {p0}) / {t} = {=p1-p0:0} / {t} = {=(p1-p0)/t:1} N.", "F_net = ({p1} − {p0}) / {t} = {=p1-p0:0} / {t} = {=(p1-p0)/t:1} N.", "F_net = ({p1} − {p0}) / {t} = {=p1-p0:0} / {t} = {=(p1-p0)/t:1} N.")]),
      },
      { // k4 iki evreli grafik: önce artar, sonra sabit kalır
        vars: { p1: { values: [12, 18, 24, 30, 36] }, t1: { values: [2, 3, 4, 6] }, t2: { values: [2, 3, 4] } },
        where: [E1("p1 / t1"), "p1 / t1 != p1 / (t1 + t2)"],
        answer: "p1 / t1", decimals: 1, unit: "N",
        distractors: ["p1 / (t1 + t2)", "p1 / t2", "p1 * t1", "p1 / (2 * t1)"],
        figure: (v, f) => ptFig(f, [[0, 0], [v.t1, v.p1], [v.t1 + v.t2, v.p1]], [v.t1, v.t1 + v.t2], [v.p1], FC(f, "alışveriş arabası", "shopping cart", "Einkaufswagen")),
        text: X((w) => w("Durgun bir alışveriş arabası bir süre itiliyor, sonra serbest bırakılıyor ve sabit hızla ilerliyor. Arabanın momentumunun zamana göre değişimi grafikteki gibidir. 0 – {t1} s aralığında arabaya etki eden net kuvvetin büyüklüğü kaç N'dur?",
          "A shopping trolley at rest is pushed for a while, then released, and it rolls on at constant velocity. The graph shows its momentum against time. What is the magnitude of the net force on the trolley in the interval 0 – {t1} s, in N?",
          "Ein ruhender Einkaufswagen wird eine Zeit lang geschoben, dann losgelassen und rollt mit konstanter Geschwindigkeit weiter. Das Diagramm zeigt seinen Impuls über der Zeit. Wie groß ist die Nettokraft auf den Wagen im Intervall 0 – {t1} s, in N?")),
        steps: X((w) => [
          w("0 – {t1} s aralığında momentum 0'dan {p1} kg·m/s'ye çıkıyor: F = {p1} / {t1} = {=p1/t1:1} N.", "In 0 – {t1} s the momentum rises from 0 to {p1} kg·m/s: F = {p1} / {t1} = {=p1/t1:1} N.", "Im Intervall 0 – {t1} s steigt der Impuls von 0 auf {p1} kg·m/s: F = {p1} / {t1} = {=p1/t1:1} N."),
          w("Sonraki aralıkta grafik yataydır (eğim sıfır); orada net kuvvet sıfırdır. Toplam süreye bölmek yanlış olur.", "In the next interval the graph is flat (zero slope), so the net force there is zero. Dividing by the total time would be wrong.", "Im folgenden Intervall ist das Diagramm waagerecht (Steigung null); dort ist die Nettokraft null. Durch die Gesamtzeit zu teilen wäre falsch.")]),
      },
      { // k5 serbest düşen top: eğimden ağırlık, ağırlıktan kütle
        vars: { p1: { values: [2, 3, 4, 6, 8] }, t: { values: [0.2, 0.4, 0.5, 0.8, 1] } },
        where: [E2("p1 / (10 * t)")],
        answer: "p1 / (10 * t)", decimals: 2, unit: "kg",
        distractors: ["p1 / t", "10 * p1 / t", "p1 * t / 10", "p1 / (5 * t)"],
        figure: (v, f) => ptFig(f, [[0, 0], [v.t, v.p1]], [v.t], [v.p1], FC(f, "düşen top", "falling ball", "fallender Ball")),
        text: X((w) => w("Bir balkondan serbest bırakılan bir topun düşerken momentumunun zamana göre değişimi grafikteki gibidir. Hava direnci ihmal edildiğine göre topun kütlesi kaç kg'dır? (g = 10 m/s²)",
          "A ball is released from a balcony. The graph shows its momentum against time while it falls. Ignoring air resistance, what is the mass of the ball, in kg? (g = 10 m/s²)",
          "Ein Ball wird von einem Balkon losgelassen. Das Diagramm zeigt seinen Impuls über der Zeit während des Falls. Wie groß ist die Masse des Balls in kg, wenn der Luftwiderstand vernachlässigt wird? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Eğim net kuvveti verir: F_net = {p1} / {t} = {=p1/t:1} N.", "The slope gives the net force: F_net = {p1} / {t} = {=p1/t:1} N.", "Die Steigung liefert die Nettokraft: F_net = {p1} / {t} = {=p1/t:1} N."),
          w("Düşerken tek kuvvet ağırlıktır: m·g = {=p1/t:1} N → m = {=p1/t:1} / 10 = {=p1/(10*t):2} kg.", "While falling the only force is the weight: m·g = {=p1/t:1} N → m = {=p1/t:1} / 10 = {=p1/(10*t):2} kg.", "Beim Fallen wirkt nur die Gewichtskraft: m·g = {=p1/t:1} N → m = {=p1/t:1} / 10 = {=p1/(10*t):2} kg.")]),
      },
    ],
  });

  // ---------- Aile "momentum-oran" (11 | momentum | kolay): iki cismin momentumlarının oranı p_K / p_L ----------
  // ikiCisim: K ve L yan yana, kütle ve hız etiketli
  function ikiCisimFig(f, K, L) {
    const s = f.svg(340, 118);
    s.add(f.arabaDizisi({ x1: 14, x2: 326, yz: 92, zemin: K.zemin, araclar: [{ ...K, x: 96, yon: 1 }, { ...L, x: 246, yon: 1 }] }),
      f.text(96, 110, K.alt, { halo: true }), f.text(246, 110, L.alt, { halo: true }));
    return s;
  }
  const ORAN_D = ["mL * vL / (mK * vK)", "mK / mL", "vK / vL", "mK * vK * vK / (mL * vL * vL)"];
  QB.add({
    id: "fiz11-momentum-oran-kolay", subject: "fizik", topic: "momentum", grade: 11, level: 1,
    aile: "momentum-oran",
    unit: "",
    scenarios: [
      { // k1 kamyon ve otomobil
        vars: { mK: { values: [8000, 10000, 12000, 16000] }, vK: { values: [10, 12, 15, 20] }, mL: { values: [1000, 1200, 1500, 2000] }, vL: { values: [20, 24, 25, 30] } },
        where: [E2("mK * vK / (mL * vL)")],
        answer: "mK * vK / (mL * vL)", decimals: 2,
        distractors: ORAN_D,
        figure: (v, f) => ikiCisimFig(f, { tur: "cart", w: 74, h: 36, et: "K", v: f.n(v.vK) + " m/s", alt: f.n(v.mK / 1000) + FC(f, " ton", " t", " t") }, { tur: "cart", w: 50, h: 26, et: "L", v: f.n(v.vL) + " m/s", alt: f.n(v.mL) + " kg" }),
        text: X((w) => w("Kütlesi {=mK/1000} ton olan K kamyonu {vK} m/s süratle gidiyor. Kütlesi {mL} kg olan L otomobili ise {vL} m/s süratle gidiyor. Kamyonun momentumunun büyüklüğünün otomobilinkine oranı p_K / p_L kaçtır?",
          "Truck K of mass {=mK/1000} t travels at {vK} m/s, and car L of mass {mL} kg travels at {vL} m/s. What is the ratio p_K / p_L of the magnitudes of their momenta?",
          "Der Lkw K der Masse {=mK/1000} t fährt mit {vK} m/s, das Auto L der Masse {mL} kg mit {vL} m/s. Wie groß ist das Verhältnis p_K / p_L der Impulsbeträge?")),
        steps: X((w) => [
          w("{=mK/1000} ton = {mK} kg. p = m·v: p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s, p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s.", "{=mK/1000} t = {mK} kg. p = m·v: p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s, p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s.", "{=mK/1000} t = {mK} kg. p = m·v: p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s, p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s."),
          w("p_K / p_L = {=mK*vK:0} / {=mL*vL:0} = {=mK*vK/(mL*vL):2}.", "p_K / p_L = {=mK*vK:0} / {=mL*vL:0} = {=mK*vK/(mL*vL):2}.", "p_K / p_L = {=mK*vK:0} / {=mL*vL:0} = {=mK*vK/(mL*vL):2}.")]),
      },
      { // k2 futbol topu ve tenis topu
        vars: { mK: { values: [0.4, 0.45] }, vK: { values: [10, 15, 20, 25] }, mL: { values: [0.05, 0.06] }, vL: { values: [30, 40, 50, 60] } },
        where: [E2("mK * vK / (mL * vL)"), "mK * vK != mL * vL"],
        answer: "mK * vK / (mL * vL)", decimals: 2,
        distractors: ORAN_D,
        figure: (v, f) => ikiCisimFig(f, { tur: "ball", r: 16, et: "K", v: f.n(v.vK) + " m/s", alt: f.n(v.mK) + " kg" }, { tur: "ball", r: 8, et: "", v: "L: " + f.n(v.vL) + " m/s", alt: f.n(v.mL) + " kg" }),
        text: X((w) => w("Kütlesi {mK} kg olan K futbol topu {vK} m/s, kütlesi {mL} kg olan L tenis topu {vL} m/s süratle gidiyor. p_K / p_L oranı kaçtır?",
          "Football K of mass {mK} kg moves at {vK} m/s, and tennis ball L of mass {mL} kg moves at {vL} m/s. What is the ratio p_K / p_L?",
          "Der Fußball K der Masse {mK} kg fliegt mit {vK} m/s, der Tennisball L der Masse {mL} kg mit {vL} m/s. Wie groß ist das Verhältnis p_K / p_L?")),
        steps: X((w) => [
          w("p_K = {mK}·{vK} = {=mK*vK:2} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:2} kg·m/s.", "p_K = {mK}·{vK} = {=mK*vK:2} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:2} kg·m/s.", "p_K = {mK}·{vK} = {=mK*vK:2} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:2} kg·m/s."),
          w("p_K / p_L = {=mK*vK/(mL*vL):2}. Hızlı olan cisim her zaman daha büyük momentuma sahip değildir; kütle de etkilidir.", "p_K / p_L = {=mK*vK/(mL*vL):2}. The faster object does not always have the larger momentum; mass matters too.", "p_K / p_L = {=mK*vK/(mL*vL):2}. Der schnellere Körper hat nicht immer den größeren Impuls; auch die Masse zählt.")]),
      },
      { // k3 koşucu ve bisikletli
        vars: { mK: { values: [50, 60, 70, 80] }, vK: { values: [4, 5, 6, 8] }, mL: { values: [75, 80, 90, 100] }, vL: { values: [8, 10, 12] } },
        where: [E2("mK * vK / (mL * vL)")],
        answer: "mK * vK / (mL * vL)", decimals: 2,
        distractors: ORAN_D,
        figure: (v, f) => ikiCisimFig(f, { tur: "block", w: 30, h: 44, et: "K", v: f.n(v.vK) + " m/s", alt: f.n(v.mK) + " kg" }, { tur: "cart", w: 56, h: 40, et: "L", v: f.n(v.vL) + " m/s", alt: f.n(v.mL) + " kg" }),
        text: X((w) => w("Kütlesi {mK} kg olan K koşucusu {vK} m/s süratle koşuyor. Bisikleti ile birlikte kütlesi {mL} kg olan L bisikletlisi {vL} m/s süratle gidiyor. p_K / p_L oranı kaçtır?",
          "Runner K of mass {mK} kg runs at {vK} m/s. Cyclist L, whose mass together with the bicycle is {mL} kg, rides at {vL} m/s. What is the ratio p_K / p_L?",
          "Die Läuferin K der Masse {mK} kg läuft mit {vK} m/s. Radfahrer L hat zusammen mit dem Fahrrad die Masse {mL} kg und fährt mit {vL} m/s. Wie groß ist das Verhältnis p_K / p_L?")),
        steps: X((w) => [
          w("p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s.", "p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s.", "p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s."),
          w("p_K / p_L = {=mK*vK:0} / {=mL*vL:0} = {=mK*vK/(mL*vL):2}.", "p_K / p_L = {=mK*vK:0} / {=mL*vL:0} = {=mK*vK/(mL*vL):2}.", "p_K / p_L = {=mK*vK:0} / {=mL*vL:0} = {=mK*vK/(mL*vL):2}.")]),
      },
      { // k4 mermi (gram) ve beyzbol topu: birim dönüşümü
        vars: { mK: { values: [8, 10, 12, 15] }, vK: { values: [400, 500, 600, 800] }, mL: { values: [0.15] }, vL: { values: [20, 30, 40, 50] } },
        where: [E2("mK * vK / (1000 * mL * vL)")],
        answer: "mK * vK / (1000 * mL * vL)", decimals: 2,
        distractors: ["1000 * mL * vL / (mK * vK)", "mK * vK / (100 * mL * vL)", "vK / vL", "mK / (1000 * mL)"],
        figure: (v, f) => ikiCisimFig(f, { tur: "ball", r: 4, et: "", v: "K: " + f.n(v.vK) + " m/s", alt: f.n(v.mK) + " g" }, { tur: "ball", r: 11, et: "L", v: f.n(v.vL) + " m/s", alt: f.n(v.mL) + " kg" }),
        text: X((w) => w("Kütlesi {mK} g olan K mermisi {vK} m/s süratle gidiyor. Kütlesi {mL} kg olan L beyzbol topu ise {vL} m/s süratle gidiyor. p_K / p_L oranı kaçtır?",
          "Bullet K of mass {mK} g moves at {vK} m/s, and baseball L of mass {mL} kg moves at {vL} m/s. What is the ratio p_K / p_L?",
          "Das Geschoss K der Masse {mK} g fliegt mit {vK} m/s, der Baseball L der Masse {mL} kg mit {vL} m/s. Wie groß ist das Verhältnis p_K / p_L?")),
        steps: X((w) => [
          w("Kütleleri aynı birime çevir: m_K = {mK} g = {=mK/1000:3} kg. p_K = {=mK/1000:3}·{vK} = {=mK*vK/1000:1} kg·m/s.", "Use the same unit: m_K = {mK} g = {=mK/1000:3} kg. p_K = {=mK/1000:3}·{vK} = {=mK*vK/1000:1} kg·m/s.", "Gleiche Einheit verwenden: m_K = {mK} g = {=mK/1000:3} kg. p_K = {=mK/1000:3}·{vK} = {=mK*vK/1000:1} kg·m/s."),
          w("p_L = {mL}·{vL} = {=mL*vL:1} kg·m/s → p_K / p_L = {=mK*vK/(1000*mL*vL):2}.", "p_L = {mL}·{vL} = {=mL*vL:1} kg·m/s → p_K / p_L = {=mK*vK/(1000*mL*vL):2}.", "p_L = {mL}·{vL} = {=mL*vL:1} kg·m/s → p_K / p_L = {=mK*vK/(1000*mL*vL):2}.")]),
      },
      { // k5 fil ve çita
        vars: { mK: { values: [3000, 4000, 5000] }, vK: { values: [2, 3, 4] }, mL: { values: [40, 50, 60] }, vL: { values: [20, 25, 30] } },
        where: [E2("mK * vK / (mL * vL)")],
        answer: "mK * vK / (mL * vL)", decimals: 2,
        distractors: ORAN_D,
        figure: (v, f) => ikiCisimFig(f, { tur: "block", w: 76, h: 44, et: "K", v: f.n(v.vK) + " m/s", alt: f.n(v.mK) + " kg" }, { tur: "block", w: 48, h: 20, et: "L", v: f.n(v.vL) + " m/s", alt: f.n(v.mL) + " kg" }),
        text: X((w) => w("Bir belgeselde kütlesi {mK} kg olan K fili {vK} m/s, kütlesi {mL} kg olan L çitası {vL} m/s süratle koşuyor. p_K / p_L oranı kaçtır?",
          "In a documentary, elephant K of mass {mK} kg runs at {vK} m/s and cheetah L of mass {mL} kg runs at {vL} m/s. What is the ratio p_K / p_L?",
          "In einer Dokumentation läuft der Elefant K der Masse {mK} kg mit {vK} m/s und der Gepard L der Masse {mL} kg mit {vL} m/s. Wie groß ist das Verhältnis p_K / p_L?")),
        steps: X((w) => [
          w("p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s.", "p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s.", "p_K = {mK}·{vK} = {=mK*vK:0} kg·m/s; p_L = {mL}·{vL} = {=mL*vL:0} kg·m/s."),
          w("p_K / p_L = {=mK*vK/(mL*vL):2}; yavaş giden fil, kütlesi çok büyük olduğu için daha büyük momentuma sahiptir.", "p_K / p_L = {=mK*vK/(mL*vL):2}; the slow elephant has the larger momentum because its mass is much greater.", "p_K / p_L = {=mK*vK/(mL*vL):2}; der langsame Elefant hat wegen seiner viel größeren Masse den größeren Impuls.")]),
      },
    ],
  });

  // ---------- Aile "momentum-uc-parca" (11 | momentum | zor): parçalanmada momentum vektörel korunur ----------
  // ucFig: kuşbakışı; merkezde patlama noktası, +x yönünde p₁ parçası, +y yönünde p₂ parçası, üçüncü parça (−p₁ −p₂) yönünde "?"
  //   o: {e1, e2, e3 (etiketler), V (önceki hız etiketi; varsa patlamadan önce +x yönünde gelir), r1, r2 (ok boyu oranı)}
  function ucFig(f, o) {
    const s = f.svg(340, 200), cx = 150, cy = 104, L1 = 70 * o.r1, L2 = 70 * o.r2;
    // o.V varsa (hareketli cisim ikiye ayrılır): +x yönünde parça yoktur; ikinci parça (+x, −y) yönünde gider
    const n = Math.hypot(L1, L2), ux = (o.V ? 1 : -1) * L1 / n, uy = L2 / n, L3 = 62;
    s.add(f.dot(cx, cy, 4), f.arrow(cx, cy - 4, cx, cy - 4 - L2, "acc", 8), f.arrow(cx + 3 * ux, cy + 3 * uy, cx + (L3 + 3) * ux, cy + (L3 + 3) * uy, "acc", 8),
      f.text(cx + 10, cy - 10 - L2, o.e2, { a: "start", halo: true }),
      f.text(cx + (L3 + 14) * ux + (o.V ? 6 : -6), cy + (L3 + 14) * uy + 10, o.e3, { a: o.V ? "start" : "end", halo: true }));
    if (!o.V) s.add(f.arrow(cx + 4, cy, cx + 4 + L1, cy, "acc", 8), f.text(cx + 8 + L1, cy + 16, o.e1, { a: "middle", halo: true }));
    if (o.V) s.add(f.dashed(cx - 120, cy, cx - 8, cy), f.arrow(cx - 110, cy - 12, cx - 54, cy - 12, "acc", 8), f.text(cx - 82, cy - 26, o.V, { halo: true }));
    s.add(f.arrow(300, 186, 330, 186, "ln", 6), f.arrow(300, 186, 300, 156, "ln", 6), f.text(332, 176, "x", { a: "end", cls: "mut" }), f.text(308, 154, "y", { a: "start", cls: "mut" }));
    return s;
  }
  const UC_D = ["(p1 + p2) / m3", "sqrt(p1 * p1 + p2 * p2) / (m1 + m2 + m3)", "abs(p1 - p2) / m3", "2 * sqrt(p1 * p1 + p2 * p2) / m3"];
  const ucSteps = (b) => X((w) => [
    w("Parçalanma çok kısa sürer; iç kuvvetler momentumu değiştirmez. Başta toplam momentum sıfırdır, sonra da sıfır olmalıdır.", "The break-up is very short; internal forces do not change the total momentum. It is zero before, so it must be zero after.", "Das Zerlegen dauert sehr kurz; innere Kräfte ändern den Gesamtimpuls nicht. Er ist vorher null, also auch nachher."),
    w("p₁ = m₁·v₁ = {=p1:0} " + b + ", p₂ = m₂·v₂ = {=p2:0} " + b + " (birbirine dik). Üçüncü parçanın momentumu bu ikisinin bileşkesine eşit ve zıt yönlüdür.", "p₁ = m₁·v₁ = {=p1:0} " + b + ", p₂ = m₂·v₂ = {=p2:0} " + b + " (perpendicular). The third piece's momentum is equal and opposite to their resultant.", "p₁ = m₁·v₁ = {=p1:0} " + b + ", p₂ = m₂·v₂ = {=p2:0} " + b + " (senkrecht). Der Impuls des dritten Teils ist gleich groß wie deren Resultierende und entgegengesetzt."),
    w("p₃ = √({=p1:0}² + {=p2:0}²) = {=R:0} " + b + " → v₃ = p₃ / m₃ = {=R:0} / {m3} = {=R/m3:1} m/s.", "p₃ = √({=p1:0}² + {=p2:0}²) = {=R:0} " + b + " → v₃ = p₃ / m₃ = {=R:0} / {m3} = {=R/m3:1} m/s.", "p₃ = √({=p1:0}² + {=p2:0}²) = {=R:0} " + b + " → v₃ = p₃ / m₃ = {=R:0} / {m3} = {=R/m3:1} m/s.")]);
  QB.add({
    id: "fiz11-momentum-uc-parca-zor", subject: "fizik", topic: "momentum", grade: 11, level: 3,
    aile: "momentum-uc-parca",
    unit: "m/s",
    scenarios: [
      { // k1 havai fişek tepe noktasında (anlık durgun) üç parçaya ayrılır (kütleler g)
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, p1: "pick(i + 1, 1200, 1600, 900, 2400, 1800, 600)", p2: "pick(i + 1, 1600, 1200, 1200, 1800, 2400, 800)", R: "sqrt(p1 * p1 + p2 * p2)",
          m1: { values: [20, 30, 40, 60] }, m2: { values: [20, 30, 40, 60] }, m3: { values: [30, 40, 50, 60, 80, 100] }, v1: "p1 / m1", v2: "p2 / m2" },
        where: [E1("v1"), E1("v2"), E1("R / m3"), "v1 <= 80", "v2 <= 80", "R / m3 <= 80"],
        answer: "R / m3", decimals: 1,
        distractors: UC_D,
        figure: (v, f) => ucFig(f, { r1: v.p1 / Math.max(v.p1, v.p2), r2: v.p2 / Math.max(v.p1, v.p2), e1: f.n(v.m1) + " g · " + f.n(v.v1) + " m/s", e2: f.n(v.m2) + " g · " + f.n(v.v2) + " m/s", e3: f.n(v.m3) + " g · ?" }),
        text: X((w) => w("Düşey atılan bir havai fişek, yörüngesinin tepe noktasında anlık olarak durgunken üç parçaya ayrılıyor. {m1} g kütleli parça +x yönünde {v1} m/s, {m2} g kütleli parça +y yönünde {v2} m/s hızla yatay düzlemde fırlıyor. {m3} g kütleli üçüncü parçanın süratı kaç m/s'dir? (Parçalanma anında yerçekiminin etkisi ihmal edilir.)",
          "A firework launched vertically breaks into three pieces at the top of its path, where it is momentarily at rest. A {m1} g piece flies off horizontally in the +x direction at {v1} m/s and a {m2} g piece in the +y direction at {v2} m/s. What is the speed of the third piece, of mass {m3} g, in m/s? (Ignore the effect of gravity during the break-up.)",
          "Eine senkrecht abgeschossene Feuerwerksrakete zerfällt im höchsten Punkt, wo sie kurz ruht, in drei Teile. Ein Teil der Masse {m1} g fliegt waagerecht in +x-Richtung mit {v1} m/s, ein Teil der Masse {m2} g in +y-Richtung mit {v2} m/s. Wie groß ist der Geschwindigkeitsbetrag des dritten Teils der Masse {m3} g, in m/s? (Die Schwerkraft während des Zerfalls wird vernachlässigt.)")),
        steps: ucSteps("g·m/s"),
      },
      { // k2 hava hokeyi masasında yay ile sıkıştırılmış üç disk serbest bırakılır (kütleler g)
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, p1: "pick(i + 1, 300, 400, 600, 360, 480, 900)", p2: "pick(i + 1, 400, 300, 800, 480, 360, 1200)", R: "sqrt(p1 * p1 + p2 * p2)",
          m1: { values: [100, 120, 150, 200, 300] }, m2: { values: [100, 120, 150, 200, 300] }, m3: { values: [100, 150, 200, 250, 300] }, v1: "p1 / m1", v2: "p2 / m2" },
        where: [E1("v1"), E1("v2"), E1("R / m3"), "v1 <= 8", "v2 <= 8"],
        answer: "R / m3", decimals: 1,
        distractors: UC_D,
        figure: (v, f) => ucFig(f, { r1: v.p1 / Math.max(v.p1, v.p2), r2: v.p2 / Math.max(v.p1, v.p2), e1: f.n(v.m1) + " g · " + f.n(v.v1) + " m/s", e2: f.n(v.m2) + " g · " + f.n(v.v2) + " m/s", e3: f.n(v.m3) + " g · ?" }),
        text: X((w) => w("Hava hokeyi masasında, aralarına sıkıştırılmış yaylar konup iple birbirine bağlanmış üç disk durgun duruyor. İp yakılınca diskler ayrılıyor: {m1} g kütleli disk +x yönünde {v1} m/s, {m2} g kütleli disk +y yönünde {v2} m/s hızla kayıyor. {m3} g kütleli üçüncü diskin süratı kaç m/s'dir? (Sürtünme ve yayların kütlesi ihmal edilir.)",
          "On an air-hockey table, three pucks are tied together at rest with compressed springs between them. When the thread is burned they fly apart: the {m1} g puck slides in the +x direction at {v1} m/s and the {m2} g puck in the +y direction at {v2} m/s. What is the speed of the third puck, of mass {m3} g, in m/s? (Ignore friction and the mass of the springs.)",
          "Auf einem Airhockeytisch liegen drei mit einem Faden zusammengebundene Pucks in Ruhe, zwischen ihnen zusammengedrückte Federn. Wird der Faden durchgebrannt, fliegen sie auseinander: der Puck mit {m1} g gleitet in +x-Richtung mit {v1} m/s, der mit {m2} g in +y-Richtung mit {v2} m/s. Wie groß ist der Geschwindigkeitsbetrag des dritten Pucks der Masse {m3} g, in m/s? (Reibung und Federmasse vernachlässigt.)")),
        steps: ucSteps("g·m/s"),
      },
      { // k3 uzayda durgun bir uydu üç modüle ayrılır (kg)
        vars: { i: { values: [0, 1, 2, 3, 4] }, p1: "pick(i + 1, 300, 600, 900, 400, 1200)", p2: "pick(i + 1, 400, 800, 1200, 300, 900)", R: "sqrt(p1 * p1 + p2 * p2)",
          m1: { values: [200, 300, 400, 500, 600] }, m2: { values: [200, 300, 400, 600] }, m3: { values: [200, 250, 400, 500, 600] }, v1: "p1 / m1", v2: "p2 / m2" },
        where: [E1("v1"), E1("v2"), E1("R / m3"), "v1 <= 6", "v2 <= 6"],
        answer: "R / m3", decimals: 1,
        distractors: UC_D,
        figure: (v, f) => ucFig(f, { r1: v.p1 / Math.max(v.p1, v.p2), r2: v.p2 / Math.max(v.p1, v.p2), e1: f.n(v.m1) + " kg · " + f.n(v.v1) + " m/s", e2: f.n(v.m2) + " kg · " + f.n(v.v2) + " m/s", e3: f.n(v.m3) + " kg · ?" }),
        text: X((w) => w("Uzayda, bir referans noktasına göre durgun olan bir uydu, bağlantı kilitleri açılınca üç modüle ayrılıyor. {m1} kg kütleli modül +x yönünde {v1} m/s, {m2} kg kütleli modül +y yönünde {v2} m/s hızla uzaklaşıyor. {m3} kg kütleli üçüncü modülün süratı kaç m/s'dir?",
          "In space, a satellite at rest relative to a reference point splits into three modules when its locking bolts are released. The {m1} kg module moves off in the +x direction at {v1} m/s and the {m2} kg module in the +y direction at {v2} m/s. What is the speed of the third module, of mass {m3} kg, in m/s?",
          "Im All zerfällt ein relativ zu einem Bezugspunkt ruhender Satellit beim Öffnen der Verriegelungen in drei Module. Das Modul mit {m1} kg entfernt sich in +x-Richtung mit {v1} m/s, das mit {m2} kg in +y-Richtung mit {v2} m/s. Wie groß ist der Geschwindigkeitsbetrag des dritten Moduls der Masse {m3} kg, in m/s?")),
        steps: ucSteps("kg·m/s"),
      },
      { // k4 hareketli disk ikiye ayrılır: bir parça dik yönde gider (kütleler g)
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, p1: "pick(i + 1, 400, 600, 800, 1200, 900, 1200)", p2: "pick(i + 1, 300, 800, 600, 900, 1200, 500)", R: "sqrt(p1 * p1 + p2 * p2)",
          m1: { values: [100, 150, 200, 300] }, m2: { values: [100, 150, 200, 250, 300] }, M: "m1 + m2", V: "p1 / M", v1: "p2 / m1" },
        where: [E1("V"), E1("v1"), E1("R / m2"), "V <= 8", "v1 <= 10"],
        answer: "R / m2", decimals: 1,
        distractors: ["(p1 + p2) / m2", "abs(p1 - p2) / m2", "R / M", "sqrt(V * V + v1 * v1)"],
        figure: (v, f) => ucFig(f, { r1: v.p1 / Math.max(v.p1, v.p2), r2: v.p2 / Math.max(v.p1, v.p2), V: f.n(v.M) + " g · " + f.n(v.V) + " m/s", e1: "", e2: f.n(v.m1) + " g · " + f.n(v.v1) + " m/s", e3: f.n(v.m2) + " g · ?" }),
        text: X((w) => w("Hava hokeyi masasında +x yönünde {V} m/s hızla kayan {M} g kütleli bir disk, içindeki yay mekanizması boşalınca iki parçaya ayrılıyor. {m1} g kütleli parça +y yönünde {v1} m/s hızla gidiyor. {m2} g kütleli diğer parçanın süratı kaç m/s'dir? (Sürtünme ihmal edilir.)",
          "On an air-hockey table, a puck of mass {M} g slides in the +x direction at {V} m/s and splits into two pieces when a spring inside it is released. The {m1} g piece moves in the +y direction at {v1} m/s. What is the speed of the other piece, of mass {m2} g, in m/s? (Ignore friction.)",
          "Auf einem Airhockeytisch gleitet ein Puck der Masse {M} g mit {V} m/s in +x-Richtung und zerfällt beim Entspannen einer inneren Feder in zwei Teile. Das Teil mit {m1} g bewegt sich mit {v1} m/s in +y-Richtung. Wie groß ist der Geschwindigkeitsbetrag des anderen Teils der Masse {m2} g, in m/s? (Reibung vernachlässigt.)")),
        steps: X((w) => [
          w("Toplam momentum korunur ve vektördür: önce p = {M}·{V} = {=p1:0} g·m/s (+x).", "Total momentum is conserved and is a vector: before, p = {M}·{V} = {=p1:0} g·m/s (+x).", "Der Gesamtimpuls bleibt erhalten und ist ein Vektor: vorher p = {M}·{V} = {=p1:0} g·m/s (+x)."),
          w("Sonra: x bileşeni tamamen ikinci parçada → p₂ₓ = {=p1:0}; y bileşeni birinci parçayı dengeler → p₂ᵧ = −{m1}·{v1} = −{=p2:0} g·m/s.", "After: the x component is all in the second piece → p₂ₓ = {=p1:0}; its y component balances the first piece → p₂ᵧ = −{m1}·{v1} = −{=p2:0} g·m/s.", "Nachher: die x-Komponente liegt ganz im zweiten Teil → p₂ₓ = {=p1:0}; seine y-Komponente gleicht das erste Teil aus → p₂ᵧ = −{m1}·{v1} = −{=p2:0} g·m/s."),
          w("p₂ = √({=p1:0}² + {=p2:0}²) = {=R:0} g·m/s → v₂ = {=R:0} / {m2} = {=R/m2:1} m/s.", "p₂ = √({=p1:0}² + {=p2:0}²) = {=R:0} g·m/s → v₂ = {=R:0} / {m2} = {=R/m2:1} m/s.", "p₂ = √({=p1:0}² + {=p2:0}²) = {=R:0} g·m/s → v₂ = {=R:0} / {m2} = {=R/m2:1} m/s.")]),
      },
      { // k5 durgun kayıktan iki kişi dik yönlerde suya atlar
        vars: { i: { values: [0, 1, 2, 3, 4, 5] }, p1: "pick(i + 1, 120, 160, 150, 200, 240, 180)", p2: "pick(i + 1, 160, 120, 200, 150, 180, 240)", R: "sqrt(p1 * p1 + p2 * p2)",
          m1: { values: [40, 50, 60, 80] }, m2: { values: [40, 50, 60, 75, 80] }, m3: { values: [80, 100, 120, 150, 200] }, v1: "p1 / m1", v2: "p2 / m2" },
        where: [E1("v1"), E1("v2"), E1("R / m3"), "v1 <= 6", "v2 <= 6"],
        answer: "R / m3", decimals: 1,
        distractors: UC_D,
        figure: (v, f) => ucFig(f, { r1: v.p1 / Math.max(v.p1, v.p2), r2: v.p2 / Math.max(v.p1, v.p2), e1: f.n(v.m1) + " kg · " + f.n(v.v1) + " m/s", e2: f.n(v.m2) + " kg · " + f.n(v.v2) + " m/s", e3: FC(f, "kayık ", "boat ", "Boot ") + f.n(v.m3) + " kg · ?" }),
        text: X((w) => w("Durgun bir göldeki {m3} kg kütleli bir kayıkta iki kişi aynı anda suya atlıyor. {m1} kg kütleli kişi +x yönünde {v1} m/s, {m2} kg kütleli kişi +y yönünde {v2} m/s yatay hızla atlıyor (hızlar yere göre). Kayığın kazandığı sürat kaç m/s'dir? (Suyun direnci ihmal edilir.)",
          "Two people jump at the same moment from a boat of mass {m3} kg at rest on a calm lake. The {m1} kg person jumps with a horizontal velocity of {v1} m/s in the +x direction and the {m2} kg person with {v2} m/s in the +y direction (both relative to the ground). What speed does the boat gain, in m/s? (Ignore water resistance.)",
          "Zwei Personen springen gleichzeitig aus einem ruhenden Boot der Masse {m3} kg auf einem stillen See. Die Person mit {m1} kg springt mit {v1} m/s waagerecht in +x-Richtung, die mit {m2} kg mit {v2} m/s in +y-Richtung (relativ zum Ufer). Welchen Geschwindigkeitsbetrag erhält das Boot, in m/s? (Wasserwiderstand vernachlässigt.)")),
        steps: ucSteps("kg·m/s"),
      },
    ],
  });

  // ---------- Aile "momentum-carpisma-kayma" (11 | momentum | zor): çarpışmada momentum, sonra sürtünmeli kayma ----------
  // ckFig: üst panel çarpışma öncesi, alt panel çarpışma sonrası kayma; alt panelde kayma yolu dimH
  function ckFig(f, once, sonra, dEt, x0, x1) {
    const s = f.onceSonra({ etY: 14, etOnce: ONCE(f), etSonra: SONRA(f), once, sonra });
    s.add(f.dashed(x0, 96 + 30, x0, 96 + 78), f.dimH(x0, x1, 96 + 30, dEt, false, true));
    return s;
  }
  QB.add({
    id: "fiz11-momentum-carpisma-kayma-zor", subject: "fizik", topic: "momentum", grade: 11, level: 3,
    aile: "momentum-carpisma-kayma",
    unit: "",
    scenarios: [
      { // k1 mermi bloğa gömülür, blok sürtünmeli masada kayar → kayma yolu
        vars: { m: { values: [10, 20, 25, 50] }, u: { values: [200, 300, 400, 500] }, mt: { values: [1, 2, 2.5, 4, 5] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, V: "m * u / (1000 * mt)" },
        where: [E1("V"), "V >= 1", "V <= 8", E2("V * V / (20 * mu)"), "V * V / (20 * mu) <= 12"],
        answer: "V * V / (20 * mu)", decimals: 2, unit: "m",
        distractors: ["V * V / (10 * mu)", "V / (20 * mu)", "u * u / (20 * mu)", "V * V / (40 * mu)"],
        figure: (v, f) => ckFig(f, [{ x: 60, tur: "ball", r: 4, v: f.n(v.u) + " m/s", yon: 1 }, { x: 150, tur: "block", w: 40, h: 28, et: "" }], [{ x: 250, tur: "block", w: 40, h: 28, et: "", v: "", yon: 0 }], "d = ?", 150, 250),
        text: X((w) => w("Kütlesi {m} g olan bir mermi {u} m/s yatay hızla, yatay bir masada durgun duran tahta bloğa saplanıp içinde kalıyor. Mermi ile bloğun toplam kütlesi {mt} kg'dır. Blok ile masa arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre blok durana kadar kaç m kayar? (g = 10 m/s²)",
          "A bullet of mass {m} g moving horizontally at {u} m/s embeds itself in a wooden block at rest on a horizontal table. Bullet and block together have a mass of {mt} kg. The coefficient of kinetic friction between block and table is {mu}. How many metres does the block slide before stopping? (g = 10 m/s²)",
          "Ein Geschoss der Masse {m} g trifft mit {u} m/s waagerecht auf einen auf einem waagerechten Tisch ruhenden Holzklotz und bleibt darin stecken. Geschoss und Klotz haben zusammen die Masse {mt} kg. Die Gleitreibungszahl zwischen Klotz und Tisch beträgt {mu}. Wie viele Meter gleitet der Klotz bis zum Stillstand? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Çarpışma çok kısadır; momentum korunur: {=m/1000:3}·{u} = {mt}·V → V = {=V:1} m/s.", "The collision is very short; momentum is conserved: {=m/1000:3}·{u} = {mt}·V → V = {=V:1} m/s.", "Der Stoß ist sehr kurz; der Impuls bleibt erhalten: {=m/1000:3}·{u} = {mt}·V → V = {=V:1} m/s."),
          w("Kayarken sürtünme yavaşlatır: a = μ·g = {mu}·10 = {=10*mu:1} m/s².", "While sliding, friction decelerates it: a = μ·g = {mu}·10 = {=10*mu:1} m/s².", "Beim Gleiten bremst die Reibung: a = μ·g = {mu}·10 = {=10*mu:1} m/s²."),
          w("d = V² / (2a) = {=V*V:2} / {=20*mu:1} = {=V*V/(20*mu):2} m.", "d = V² / (2a) = {=V*V:2} / {=20*mu:1} = {=V*V/(20*mu):2} m.", "d = V² / (2a) = {=V*V:2} / {=20*mu:1} = {=V*V/(20*mu):2} m.")]),
      },
      { // k2 mermi bloğu delip geçer → bloğun kayma yolu
        vars: { m: { values: [20, 25, 50] }, u: { values: [400, 500, 600] }, u2: { values: [100, 200, 300] }, M: { values: [1, 2, 2.5, 5] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, V: "m * (u - u2) / (1000 * M)" },
        where: [E1("V"), "V >= 1", "V <= 8", E2("V * V / (20 * mu)"), "V * V / (20 * mu) <= 12"],
        answer: "V * V / (20 * mu)", decimals: 2, unit: "m",
        distractors: ["(m * u / (1000 * M)) ^ 2 / (20 * mu)", "V * V / (10 * mu)", "V / (20 * mu)", "V * V / (40 * mu)"],
        figure: (v, f) => ckFig(f, [{ x: 60, tur: "ball", r: 4, v: f.n(v.u) + " m/s", yon: 1 }, { x: 150, tur: "block", w: 40, h: 28, et: f.n(v.M) + " kg" }],
          [{ x: 250, tur: "block", w: 40, h: 28, et: f.n(v.M) + " kg" }, { x: 290, tur: "ball", r: 4, v: f.n(v.u2) + " m/s", yon: 1, ok: 26 }], "d = ?", 150, 250),
        text: X((w) => w("Kütlesi {m} g olan bir mermi {u} m/s yatay hızla, yatay bir masada durgun duran {M} kg kütleli bloğu delip geçiyor ve bloktan {u2} m/s hızla çıkıyor. Blok ile masa arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre blok durana kadar kaç m kayar? (Bloğun kaybettiği kütle ihmal edilir; g = 10 m/s²)",
          "A bullet of mass {m} g moving horizontally at {u} m/s passes through a block of mass {M} kg at rest on a horizontal table and leaves it at {u2} m/s. The coefficient of kinetic friction between block and table is {mu}. How many metres does the block slide before stopping? (Ignore the mass the block loses; g = 10 m/s²)",
          "Ein Geschoss der Masse {m} g durchschlägt mit {u} m/s waagerecht einen auf einem waagerechten Tisch ruhenden Klotz der Masse {M} kg und tritt mit {u2} m/s wieder aus. Die Gleitreibungszahl zwischen Klotz und Tisch beträgt {mu}. Wie viele Meter gleitet der Klotz bis zum Stillstand? (Massenverlust des Klotzes vernachlässigt; g = 10 m/s²)")),
        steps: X((w) => [
          w("Momentum korunur: {=m/1000:3}·{u} = {=m/1000:3}·{u2} + {M}·V → V = {=m/1000:3}·{=u-u2:0} / {M} = {=V:1} m/s.", "Momentum is conserved: {=m/1000:3}·{u} = {=m/1000:3}·{u2} + {M}·V → V = {=m/1000:3}·{=u-u2:0} / {M} = {=V:1} m/s.", "Impulserhaltung: {=m/1000:3}·{u} = {=m/1000:3}·{u2} + {M}·V → V = {=m/1000:3}·{=u-u2:0} / {M} = {=V:1} m/s."),
          w("Sürtünme yavaşlatması a = μ·g = {=10*mu:1} m/s²; d = V² / (2a) = {=V*V:2} / {=20*mu:1} = {=V*V/(20*mu):2} m.", "Friction deceleration a = μ·g = {=10*mu:1} m/s²; d = V² / (2a) = {=V*V:2} / {=20*mu:1} = {=V*V/(20*mu):2} m.", "Bremsverzögerung a = μ·g = {=10*mu:1} m/s²; d = V² / (2a) = {=V*V:2} / {=20*mu:1} = {=V*V/(20*mu):2} m.")]),
      },
      { // k3 kayan kutu durgun kutuya yapışır, birlikte kayıp durur → ilk hız
        vars: { m1: { values: [2, 3, 4, 5] }, m2: { values: [1, 2, 3, 6] }, V: { values: [1, 2, 3, 4] }, mu: { values: [0.2, 0.25, 0.4, 0.5] }, d: "V * V / (20 * mu)" },
        where: [E2("d"), E1("(m1 + m2) * V / m1")],
        answer: "(m1 + m2) * V / m1", decimals: 1, unit: "m/s",
        distractors: ["V", "m1 * V / (m1 + m2)", "(m1 + m2) * V / m2", "2 * V"],
        figure: (v, f) => ckFig(f, [{ x: 70, tur: "block", w: 36, h: 26, et: f.n(v.m1) + " kg", v: "v = ?", yon: 1 }, { x: 150, tur: "block", w: 36, h: 26, et: f.n(v.m2) + " kg" }],
          [{ x: 262, tur: "block", w: 72, h: 26, et: f.n(v.m1 + v.m2) + " kg" }], "d = " + f.n(v.d) + " m", 168, 262),
        text: X((w) => w("Yatay bir zeminde kayan {m1} kg kütleli bir kutu, durgun duran {m2} kg kütleli kutuya çarpıp ona yapışıyor. Yapışık kutular {d} m kayıp duruyor. Kutularla zemin arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre birinci kutunun çarpışmadan hemen önceki süratı kaç m/s'dir? (g = 10 m/s²)",
          "A {m1} kg box sliding on a horizontal floor hits a {m2} kg box at rest and sticks to it. The joined boxes slide {d} m and stop. The coefficient of kinetic friction between the boxes and the floor is {mu}. What was the speed of the first box just before the collision, in m/s? (g = 10 m/s²)",
          "Eine auf waagerechtem Boden gleitende Kiste der Masse {m1} kg stößt auf eine ruhende Kiste der Masse {m2} kg und bleibt an ihr haften. Die verbundenen Kisten gleiten {d} m und bleiben stehen. Die Gleitreibungszahl zwischen Kisten und Boden beträgt {mu}. Wie groß war der Geschwindigkeitsbetrag der ersten Kiste unmittelbar vor dem Stoß, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sondan başla: kayma için V² = 2·μ·g·d = 2·{mu}·10·{d} = {=V*V:2} → V = {=V:1} m/s (çarpışmadan hemen sonra).", "Start from the end: for the slide V² = 2·μ·g·d = 2·{mu}·10·{d} = {=V*V:2} → V = {=V:1} m/s (just after the collision).", "Vom Ende her: für das Gleiten gilt V² = 2·μ·g·d = 2·{mu}·10·{d} = {=V*V:2} → V = {=V:1} m/s (direkt nach dem Stoß)."),
          w("Çarpışmada momentum korunur: {m1}·v = ({m1} + {m2})·{=V:1} → v = {=(m1+m2)*V:1} / {m1} = {=(m1+m2)*V/m1:1} m/s.", "Momentum is conserved in the collision: {m1}·v = ({m1} + {m2})·{=V:1} → v = {=(m1+m2)*V:1} / {m1} = {=(m1+m2)*V/m1:1} m/s.", "Beim Stoß bleibt der Impuls erhalten: {m1}·v = ({m1} + {m2})·{=V:1} → v = {=(m1+m2)*V:1} / {m1} = {=(m1+m2)*V/m1:1} m/s.")]),
      },
      { // k4 kaza incelemesi: arkadan çarpan araç duran araca kenetlenir, enkaz kayar → çarpan aracın hızı
        vars: { m1: { values: [1000, 1200, 1500, 2000] }, m2: { values: [800, 1000, 1200, 1500] }, V: { values: [5, 6, 7, 8, 10] }, mu: { values: [0.5, 0.6, 0.7, 0.8] }, d: "V * V / (20 * mu)" },
        where: [E2("d"), E1("(m1 + m2) * V / m1")],
        answer: "(m1 + m2) * V / m1", decimals: 1, unit: "m/s",
        distractors: ["V", "m1 * V / (m1 + m2)", "(m1 + m2) * V / m2", "2 * V"],
        figure: (v, f) => ckFig(f, [{ x: 70, tur: "cart", w: 56, h: 26, et: "", v: "v = ?", yon: 1 }, { x: 160, tur: "cart", w: 50, h: 26, et: "" }],
          [{ x: 232, tur: "cart", w: 56, h: 26, et: "" }, { x: 286, tur: "cart", w: 50, h: 26, et: "" }], "d = " + f.n(v.d) + " m", 186, 286),
        text: X((w) => w("Bir kaza incelemesinde, {m1} kg kütleli bir otomobilin kırmızı ışıkta duran {m2} kg kütleli araca arkadan çarptığı ve iki aracın kenetlenip birlikte {d} m kayarak durduğu belirleniyor. Lastiklerle yol arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre çarpan otomobilin çarpışmadan hemen önceki süratı kaç m/s'dir? (g = 10 m/s²)",
          "An accident investigation finds that a car of mass {m1} kg hit a {m2} kg car waiting at a red light from behind; the two cars locked together and slid {d} m before stopping. The coefficient of kinetic friction between tyres and road is {mu}. What was the speed of the moving car just before the collision, in m/s? (g = 10 m/s²)",
          "Eine Unfalluntersuchung ergibt: Ein Auto der Masse {m1} kg fuhr auf ein an einer roten Ampel stehendes Auto der Masse {m2} kg auf; beide verhakten sich und rutschten gemeinsam {d} m bis zum Stillstand. Die Gleitreibungszahl zwischen Reifen und Straße beträgt {mu}. Wie groß war der Geschwindigkeitsbetrag des auffahrenden Autos unmittelbar vor dem Stoß, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Kayma: V² = 2·μ·g·d = 2·{mu}·10·{d} = {=V*V:0} → kenetlenmeden hemen sonra V = {V} m/s.", "Slide: V² = 2·μ·g·d = 2·{mu}·10·{d} = {=V*V:0} → just after locking together V = {V} m/s.", "Rutschen: V² = 2·μ·g·d = 2·{mu}·10·{d} = {=V*V:0} → direkt nach dem Verhaken V = {V} m/s."),
          w("Çarpışmada momentum korunur: {m1}·v = {=m1+m2:0}·{V} → v = {=(m1+m2)*V/m1:1} m/s.", "Momentum is conserved in the crash: {m1}·v = {=m1+m2:0}·{V} → v = {=(m1+m2)*V/m1:1} m/s.", "Beim Stoß bleibt der Impuls erhalten: {m1}·v = {=m1+m2:0}·{V} → v = {=(m1+m2)*V/m1:1} m/s.")]),
      },
      { // k5 curling taşları: çarpan taş yavaşlayıp devam eder, çarpılan taş d kayar → çarpan taşın ilk hızı
        vars: { VB: { values: [1, 1.5, 2, 2.5, 3] }, mu: { values: [0.01, 0.02, 0.025] }, w2: { values: [0.2, 0.4, 0.5] }, d: "VB * VB / (20 * mu)" },
        where: [E2("d"), "d <= 30", "w2 < VB"],
        answer: "w2 + VB", decimals: 1, unit: "m/s",
        distractors: ["VB", "VB - w2", "2 * VB", "w2 + VB / 2"],
        figure: (v, f) => ckFig(f, [{ x: 60, tur: "puck", w: 36, h: 22, et: "A", v: "v = ?", yon: 1 }, { x: 140, tur: "puck", w: 36, h: 22, et: "B" }],
          [{ x: 96, tur: "puck", w: 36, h: 22, et: "A", v: f.n(v.w2) + " m/s", yon: 1, ok: 26 }, { x: 290, tur: "puck", w: 36, h: 22, et: "B" }], "d = " + f.n(v.d) + " m", 140, 290),
        text: X((w) => w("Buz üzerinde eşit kütleli iki curling taşından A taşı, durgun B taşına merkezden çarpıyor. Çarpışmadan sonra A taşı aynı doğrultuda {w2} m/s süratle yoluna devam ediyor; B taşı ise {d} m kayıp duruyor. B taşı ile buz arasındaki kinetik sürtünme katsayısı {mu} olduğuna göre A taşının çarpışmadan hemen önceki süratı kaç m/s'dir? (g = 10 m/s²)",
          "On ice, curling stone A hits an identical stone B at rest head-on. After the collision A continues along the same line at {w2} m/s, while B slides {d} m and stops. The coefficient of kinetic friction between stone B and the ice is {mu}. What was the speed of stone A just before the collision, in m/s? (g = 10 m/s²)",
          "Auf dem Eis stößt der Curlingstein A zentral auf den gleich schweren, ruhenden Stein B. Nach dem Stoß gleitet A auf derselben Linie mit {w2} m/s weiter, während B {d} m gleitet und liegen bleibt. Die Gleitreibungszahl zwischen Stein B und Eis beträgt {mu}. Wie groß war der Geschwindigkeitsbetrag von A unmittelbar vor dem Stoß, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("B'nin kayması: v_B² = 2·μ·g·d = 2·{mu}·10·{d} = {=VB*VB:2} → v_B = {VB} m/s (çarpışmadan hemen sonra).", "Slide of B: v_B² = 2·μ·g·d = 2·{mu}·10·{d} = {=VB*VB:2} → v_B = {VB} m/s (just after the collision).", "Gleiten von B: v_B² = 2·μ·g·d = 2·{mu}·10·{d} = {=VB*VB:2} → v_B = {VB} m/s (direkt nach dem Stoß)."),
          w("Kütleler eşit: m·v = m·{w2} + m·{VB} → v = {w2} + {VB} = {=w2+VB:1} m/s.", "Equal masses: m·v = m·{w2} + m·{VB} → v = {w2} + {VB} = {=w2+VB:1} m/s.", "Gleiche Massen: m·v = m·{w2} + m·{VB} → v = {w2} + {VB} = {=w2+VB:1} m/s.")]),
      },
    ],
  });

  // ---------- Aile "momentum-ardisik" (11 | momentum | zor): ardışık etkileşimler; her adımda momentum korunur ----------
  QB.add({
    id: "fiz11-momentum-ardisik-zor", subject: "fizik", topic: "momentum", grade: 11, level: 3,
    aile: "momentum-ardisik",
    unit: "m/s",
    scenarios: [
      { // k1 hava rayında üç araba: A, durgun B'ye kenetlenir; ikisi karşıdan gelen C'ye kenetlenir
        vars: { mA: { values: [1, 2, 3] }, vA: { values: [3, 4, 6, 8] }, mB: { values: [1, 2] }, mC: { values: [1, 2, 3] }, vC: { values: [1, 2] }, V: "(mA * vA - mC * vC) / (mA + mB + mC)" },
        where: ["V > 0", E1("V"), "mA * vA / (mA + mB) > 0"],
        answer: "V", decimals: 1,
        distractors: ["(mA * vA + mC * vC) / (mA + mB + mC)", "mA * vA / (mA + mB)", "mA * vA / (mA + mB + mC)", "(mA * vA - mC * vC) / (mA + mB)"],
        figure: (v, f) => f.onceSonra({ etY: 14, etOnce: ONCE(f), etSonra: SONRA(f),
          once: [{ x: 60, tur: "cart", w: 50, h: 26, et: "A", v: f.n(v.vA) + " m/s", yon: 1 }, { x: 160, tur: "cart", w: 50, h: 26, et: "B" }, { x: 280, tur: "cart", w: 50, h: 26, et: "C", v: f.n(v.vC) + " m/s", yon: -1 }],
          sonra: [{ x: 200, tur: "block", w: 150, h: 22, et: "A + B + C", v: "V = ?", yon: 1 }] }),
        text: X((w) => w("Hava rayında {mA} kg kütleli A arabası {vA} m/s hızla, durgun duran {mB} kg kütleli B arabasına çarpıp kenetleniyor. Kenetlenen arabalar daha sonra karşıdan {vC} m/s hızla gelen {mC} kg kütleli C arabasına çarpıyor ve üçü kenetleniyor. Üç arabanın son süratı kaç m/s'dir? (Sürtünme ihmal edilir.)",
          "On an air track, cart A of mass {mA} kg moving at {vA} m/s hits cart B of mass {mB} kg at rest and couples to it. The coupled carts then hit cart C of mass {mC} kg, which is coming towards them at {vC} m/s, and all three couple. What is the final speed of the three carts, in m/s? (Ignore friction.)",
          "Auf einer Luftkissenbahn stößt Wagen A der Masse {mA} kg mit {vA} m/s auf den ruhenden Wagen B der Masse {mB} kg und koppelt an. Die gekoppelten Wagen stoßen dann auf Wagen C der Masse {mC} kg, der ihnen mit {vC} m/s entgegenkommt, und alle drei koppeln. Wie groß ist der Geschwindigkeitsbetrag der drei Wagen am Ende, in m/s? (Reibung vernachlässigt.)")),
        steps: X((w) => [
          w("İlk kenetlenme: {mA}·{vA} = ({mA} + {mB})·v' → v' = {=mA*vA/(mA+mB):2} m/s.", "First coupling: {mA}·{vA} = ({mA} + {mB})·v' → v' = {=mA*vA/(mA+mB):2} m/s.", "Erstes Koppeln: {mA}·{vA} = ({mA} + {mB})·v' → v' = {=mA*vA/(mA+mB):2} m/s."),
          w("İkinci kenetlenme (C ters yönde, negatif): {=mA*vA:0} − {mC}·{vC} = {=mA+mB+mC:0}·V.", "Second coupling (C moves the other way, negative): {=mA*vA:0} − {mC}·{vC} = {=mA+mB+mC:0}·V.", "Zweites Koppeln (C in Gegenrichtung, negativ): {=mA*vA:0} − {mC}·{vC} = {=mA+mB+mC:0}·V."),
          w("V = {=mA*vA-mC*vC:0} / {=mA+mB+mC:0} = {=V:1} m/s (A'nın ilk hareket yönünde). Ara hızı hesaplamadan da toplam momentumdan doğrudan bulunur.", "V = {=mA*vA-mC*vC:0} / {=mA+mB+mC:0} = {=V:1} m/s (in A's original direction). It also follows directly from the total momentum, without the intermediate speed.", "V = {=mA*vA-mC*vC:0} / {=mA+mB+mC:0} = {=V:1} m/s (in der ursprünglichen Richtung von A). Es folgt auch direkt aus dem Gesamtimpuls, ohne Zwischengeschwindigkeit.")]),
      },
      { // k2 tren: lokomotif durgun vagona, sonra yavaş giden ikinci vagona kenetlenir (kütleler ton)
        vars: { M: { values: [20, 30, 40] }, v: { values: [2, 3, 4] }, m1: { values: [10, 15, 20] }, m2: { values: [10, 20] }, v2: { values: [0.5, 1] }, V: "(M * v + m2 * v2) / (M + m1 + m2)" },
        where: ["M * v / (M + m1) > v2", E1("V")],
        answer: "V", decimals: 1,
        distractors: ["M * v / (M + m1 + m2)", "M * v / (M + m1)", "(M * v - m2 * v2) / (M + m1 + m2)", "(M * v + m2 * v2) / (M + m1)"],
        figure: (v, f) => f.onceSonra({ etY: 14, zemin: "ray", etOnce: ONCE(f), etSonra: SONRA(f),
          once: [{ x: 60, tur: "wagon", w: 60, h: 30, et: "", v: f.n(v.v) + " m/s", yon: 1 }, { x: 150, tur: "wagon", w: 50, h: 30, et: "" }, { x: 270, tur: "wagon", w: 50, h: 30, et: "", v: f.n(v.v2) + " m/s", yon: 1, ok: 24 }],
          sonra: [{ x: 210, tur: "block", w: 170, h: 24, et: f.n(v.M + v.m1 + v.m2) + " t", v: "V = ?", yon: 1 }] }),
        text: X((w) => w("Düz rayda {v} m/s hızla giden {M} ton kütleli bir lokomotif, durgun duran {m1} ton kütleli vagona kenetleniyor. Bir süre sonra lokomotif ve vagon, aynı yönde {v2} m/s hızla giden {m2} ton kütleli ikinci vagona yetişip ona da kenetleniyor. Trenin son süratı kaç m/s'dir? (Sürtünme ve motor kuvveti ihmal edilir.)",
          "On a straight track, a {M}-tonne locomotive moving at {v} m/s couples to a {m1}-tonne wagon at rest. Some time later the locomotive and wagon catch up with a second wagon of {m2} tonnes moving the same way at {v2} m/s and couple to it as well. What is the final speed of the train, in m/s? (Ignore friction and the engine force.)",
          "Auf gerader Strecke koppelt eine Lok der Masse {M} t, die mit {v} m/s fährt, an einen ruhenden Waggon der Masse {m1} t an. Etwas später holen Lok und Waggon einen zweiten Waggon der Masse {m2} t ein, der mit {v2} m/s in dieselbe Richtung rollt, und koppeln auch an ihn an. Wie groß ist die Endgeschwindigkeit des Zuges, in m/s? (Reibung und Antriebskraft vernachlässigt.)")),
        steps: X((w) => [
          w("İlk kenetlenme: {M}·{v} = {=M+m1:0}·v' → v' = {=M*v/(M+m1):2} m/s ({v2} m/s'den büyük, ikinci vagona yetişir).", "First coupling: {M}·{v} = {=M+m1:0}·v' → v' = {=M*v/(M+m1):2} m/s (greater than {v2} m/s, so it catches the second wagon).", "Erstes Koppeln: {M}·{v} = {=M+m1:0}·v' → v' = {=M*v/(M+m1):2} m/s (größer als {v2} m/s, holt also den zweiten Waggon ein)."),
          w("İkinci kenetlenme, aynı yönde: {=M*v:0} + {m2}·{v2} = {=M+m1+m2:0}·V.", "Second coupling, same direction: {=M*v:0} + {m2}·{v2} = {=M+m1+m2:0}·V.", "Zweites Koppeln, gleiche Richtung: {=M*v:0} + {m2}·{v2} = {=M+m1+m2:0}·V."),
          w("V = {=M*v+m2*v2:1} / {=M+m1+m2:0} = {=V:1} m/s.", "V = {=M*v+m2*v2:1} / {=M+m1+m2:0} = {=V:1} m/s.", "V = {=M*v+m2*v2:1} / {=M+m1+m2:0} = {=V:1} m/s.")]),
      },
      { // k3 durgun kayıktan iki kişi art arda aynı yöne atlar
        vars: { M: { values: [100, 120, 150, 200] }, m1: { values: [40, 50, 60] }, m2: { values: [50, 60, 70, 80] }, u1: { values: [2, 3, 4] }, u2: { values: [2, 3, 4] }, V: "(m1 * u1 + m2 * u2) / M" },
        where: [E1("V")],
        answer: "V", decimals: 1,
        distractors: ["(m1 * u1 + m2 * u2) / (M + m1 + m2)", "m1 * u1 / M", "(m1 * u1 + m2 * u2) / (M + m2)", "abs(m1 * u1 - m2 * u2) / M"],
        figure: (v, f) => f.onceSonra({ etY: 14, zemin: "buz", etOnce: ONCE(f), etSonra: SONRA(f),
          once: [{ x: 160, tur: "tray", w: 110, h: 22, et: FC(f, "kayık + 2 kişi", "boat + 2 people", "Boot + 2 Personen"), v: DUR(f), yon: 0 }],
          sonra: [{ x: 120, tur: "tray", w: 90, h: 22, et: f.n(v.M) + " kg", v: "V = ?", yon: -1 }, { x: 230, tur: "block", w: 22, h: 30, et: "", v: f.n(v.u1) + " m/s", yon: 1, ok: 26 }, { x: 296, tur: "block", w: 22, h: 30, et: "", v: f.n(v.u2) + " m/s", yon: 1, ok: 26 }] }),
        text: X((w) => w("Durgun bir göldeki {M} kg kütleli kayıkta {m1} kg ve {m2} kg kütleli iki kişi bulunuyor. Önce {m1} kg'lık kişi kayığın arkasından yere göre {u1} m/s yatay hızla suya atlıyor; ardından {m2} kg'lık kişi aynı yöne yere göre {u2} m/s yatay hızla atlıyor. İkinci atlayıştan sonra kayığın süratı kaç m/s olur? (Suyun direnci ihmal edilir.)",
          "A boat of mass {M} kg at rest on a calm lake carries two people of masses {m1} kg and {m2} kg. First the {m1} kg person jumps off the stern into the water with a horizontal velocity of {u1} m/s relative to the ground; then the {m2} kg person jumps the same way at {u2} m/s relative to the ground. What is the speed of the boat after the second jump, in m/s? (Ignore water resistance.)",
          "In einem auf einem stillen See ruhenden Boot der Masse {M} kg sitzen zwei Personen mit {m1} kg und {m2} kg. Zuerst springt die Person mit {m1} kg am Heck mit {u1} m/s waagerecht relativ zum Ufer ins Wasser, danach die Person mit {m2} kg in dieselbe Richtung mit {u2} m/s relativ zum Ufer. Wie groß ist der Geschwindigkeitsbetrag des Bootes nach dem zweiten Sprung, in m/s? (Wasserwiderstand vernachlässigt.)")),
        steps: X((w) => [
          w("Sistemin (kayık + iki kişi) toplam momentumu başta sıfırdır ve her atlayışta korunur.", "The total momentum of the system (boat + two people) is zero at the start and is conserved in each jump.", "Der Gesamtimpuls des Systems (Boot + zwei Personen) ist anfangs null und bleibt bei jedem Sprung erhalten."),
          w("Hızlar yere göre verildiği için iki atlayış birlikte yazılabilir: {m1}·{u1} + {m2}·{u2} = {M}·V.", "Since the speeds are relative to the ground, both jumps can be written together: {m1}·{u1} + {m2}·{u2} = {M}·V.", "Da die Geschwindigkeiten relativ zum Ufer gegeben sind, lassen sich beide Sprünge zusammen schreiben: {m1}·{u1} + {m2}·{u2} = {M}·V."),
          w("V = {=m1*u1+m2*u2:0} / {M} = {=V:1} m/s (atlayanlara zıt yönde).", "V = {=m1*u1+m2*u2:0} / {M} = {=V:1} m/s (opposite to the jumpers).", "V = {=m1*u1+m2*u2:0} / {M} = {=V:1} m/s (entgegen den Springern).")]),
      },
      { // k4 mermi birinci bloğu delip ikinci bloğa gömülür; ikinci bloğun hızından birinci bloğun hızı
        vars: { m: { values: [10, 20, 25] }, u: { values: [400, 500, 600] }, u2: { values: [100, 150, 200, 300] }, M1: { values: [1, 2, 2.5] }, M2t: { values: [1, 2, 2.5, 5] }, V2: "m * u2 / (1000 * M2t)", V1: "m * (u - u2) / (1000 * M1)" },
        where: ["u2 < u", E2("V2"), E2("V1")],
        answer: "V1", decimals: 2,
        distractors: ["m * u / (1000 * M1)", "V2", "m * (u - u2) / (1000 * (M1 + M2t))", "m * (u + u2) / (1000 * M1)"],
        figure: (v, f) => f.onceSonra({ etY: 14, etOnce: ONCE(f), etSonra: SONRA(f),
          once: [{ x: 40, tur: "ball", r: 4, v: f.n(v.u) + " m/s", yon: 1 }, { x: 140, tur: "block", w: 40, h: 28, et: "1" }, { x: 260, tur: "block", w: 40, h: 28, et: "2" }],
          sonra: [{ x: 160, tur: "block", w: 40, h: 28, et: "1", v: "V₁ = ?", yon: 1, ok: 26 }, { x: 290, tur: "block", w: 40, h: 28, et: "2", v: f.n(v.V2) + " m/s", yon: 1, ok: 26 }] }),
        text: X((w) => w("Sürtünmesiz yatay bir düzlemde durgun duran iki blok aynı doğru üzerindedir. Kütlesi {m} g olan bir mermi {u} m/s hızla {M1} kg kütleli 1. bloğu delip geçiyor, sonra 2. bloğa saplanıp içinde kalıyor. Mermi ile 2. bloğun toplam kütlesi {M2t} kg'dır ve 2. blok {=V2:2} m/s hızla hareket etmeye başlıyor. 1. bloğun kazandığı sürat kaç m/s'dir?",
          "Two blocks rest on the same straight line on a frictionless horizontal surface. A bullet of mass {m} g moving at {u} m/s passes through block 1 (mass {M1} kg) and then embeds itself in block 2. Bullet and block 2 together have a mass of {M2t} kg, and block 2 starts moving at {=V2:2} m/s. What speed does block 1 gain, in m/s?",
          "Zwei Klötze ruhen auf einer reibungsfreien waagerechten Fläche auf derselben Geraden. Ein Geschoss der Masse {m} g durchschlägt mit {u} m/s Klotz 1 (Masse {M1} kg) und bleibt dann in Klotz 2 stecken. Geschoss und Klotz 2 haben zusammen die Masse {M2t} kg; Klotz 2 setzt sich mit {=V2:2} m/s in Bewegung. Welchen Geschwindigkeitsbetrag erhält Klotz 1, in m/s?")),
        steps: X((w) => [
          w("Sondan başla (2. blok): {=m/1000:3}·u' = {M2t}·{=V2:2} → mermi 1. bloktan u' = {u2} m/s ile çıkmıştır.", "Work backwards (block 2): {=m/1000:3}·u' = {M2t}·{=V2:2} → the bullet left block 1 at u' = {u2} m/s.", "Von hinten (Klotz 2): {=m/1000:3}·u' = {M2t}·{=V2:2} → das Geschoss verließ Klotz 1 mit u' = {u2} m/s."),
          w("1. blokta momentum korunur: {=m/1000:3}·{u} = {=m/1000:3}·{u2} + {M1}·V₁.", "Momentum is conserved at block 1: {=m/1000:3}·{u} = {=m/1000:3}·{u2} + {M1}·V₁.", "Impulserhaltung an Klotz 1: {=m/1000:3}·{u} = {=m/1000:3}·{u2} + {M1}·V₁."),
          w("V₁ = {=m/1000:3}·{=u-u2:0} / {M1} = {=V1:2} m/s.", "V₁ = {=m/1000:3}·{=u-u2:0} / {M1} = {=V1:2} m/s.", "V₁ = {=m/1000:3}·{=u-u2:0} / {M1} = {=V1:2} m/s.")]),
      },
      { // k5 patenci gelen topu yakalar, sonra geri fırlatır
        vars: { M: { values: [50, 60, 70, 80] }, m: { values: [0.5, 1, 2] }, u: { values: [8, 10, 12, 15] }, w2: { values: [10, 12, 15, 20] }, V: "m * (u + w2) / M" },
        where: [E2("V")],
        answer: "V", decimals: 2,
        distractors: ["m * u / (M + m)", "m * w2 / M", "m * u / M", "(u + w2) / M", "2 * m * (u + w2) / M"],
        figure: (v, f) => f.onceSonra({ etY: 14, ph: 108, yz: 90, zemin: "buz", etOnce: ONCE(f), etSonra: SONRA(f),
          once: [{ x: 110, tur: "block", w: 30, h: 44, et: "", v: DUR(f), yon: 0 }, { x: 250, tur: "ball", r: 8, v: f.n(v.u) + " m/s", yon: -1 }],
          sonra: [{ x: 170, tur: "block", w: 30, h: 44, et: "", v: "V = ?", yon: -1 }, { x: 260, tur: "ball", r: 8, v: f.n(v.w2) + " m/s", yon: 1 }] }),
        text: X((w) => w("Buz pistinde durgun duran {M} kg kütleli bir patenci, kendisine doğru {u} m/s hızla gelen {m} kg kütleli bir topu yakalıyor. Ardından topu geldiği yöne doğru, yere göre {w2} m/s hızla geri fırlatıyor. Top elinden çıktıktan sonra patencinin süratı kaç m/s'dir? (Sürtünme ihmal edilir.)",
          "A skater of mass {M} kg stands at rest on an ice rink and catches a ball of mass {m} kg coming towards them at {u} m/s. The skater then throws the ball back the way it came at {w2} m/s relative to the ground. What is the skater's speed after the ball leaves the hands, in m/s? (Ignore friction.)",
          "Ein Eisläufer der Masse {M} kg steht in Ruhe auf der Eisbahn und fängt einen Ball der Masse {m} kg, der mit {u} m/s auf ihn zufliegt. Danach wirft er den Ball mit {w2} m/s relativ zum Boden dorthin zurück, woher er kam. Wie groß ist der Geschwindigkeitsbetrag des Eisläufers, nachdem der Ball die Hände verlassen hat, in m/s? (Reibung vernachlässigt.)")),
        steps: X((w) => [
          w("Topun ilk yönünü pozitif al. Yakalama: {m}·{u} = ({M} + {m})·v' (patenci ve top birlikte).", "Take the ball's first direction as positive. Catch: {m}·{u} = ({M} + {m})·v' (skater and ball together).", "Die erste Flugrichtung des Balls sei positiv. Fangen: {m}·{u} = ({M} + {m})·v' (Eisläufer und Ball zusammen)."),
          w("Fırlatma: ({M} + {m})·v' = {M}·V + {m}·(−{w2}) → toplamda {m}·{u} = {M}·V − {m}·{w2}.", "Throw: ({M} + {m})·v' = {M}·V + {m}·(−{w2}) → overall {m}·{u} = {M}·V − {m}·{w2}.", "Wurf: ({M} + {m})·v' = {M}·V + {m}·(−{w2}) → insgesamt {m}·{u} = {M}·V − {m}·{w2}."),
          w("V = {m}·({u} + {w2}) / {M} = {=V:2} m/s; topu geri atmak patenciyi daha da hızlandırır.", "V = {m}·({u} + {w2}) / {M} = {=V:2} m/s; throwing the ball back speeds the skater up even more.", "V = {m}·({u} + {w2}) / {M} = {=V:2} m/s; das Zurückwerfen beschleunigt den Eisläufer noch mehr.")]),
      },
    ],
  });

  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
