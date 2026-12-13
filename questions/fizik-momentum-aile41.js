// FİZİK · momentum (11. sınıf, zor ×3) — K14 aile-41 (#71), YAZAR A.
//   carpisma-rampa   : çarpışmada momentum korunumu + sürtünmesiz yolda mekanik enerji (yükseklik / hız)
//   etkilesim-kuvveti: çarpışmada momentum korunumu + itme (ortalama etkileşim kuvveti, Δp = F·Δt)
//   yay-sikisma      : yaylı tamponla çarpışmada momentum korunumu + yayın esneklik potansiyel enerjisi
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile41.js, YAZAR A bölümü) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const KG = (f, x) => f.n(x) + " kg";
  const nh = (e, k) => `abs(abs(${10 ** k} * (${e}) - round(${10 ** k} * (${e}))) - 0.5) > 0.001`; // yuvarlamada yarım (…5) sınırından uzak

  // ================= 1) momentum-carpisma-rampa (11 zor) =================
  // Önce çarpışma (momentum korunur, kinetik enerji korunmaz), sonra sürtünmesiz yolda enerji korunur (½·V² = g·h);
  // k4'te sıra ters (önce enerji, sonra çarpışma), k5'te enerji → çarpışma → enerji.
  // Şekil: solda düz yol, sağda sürtünmesiz rampa (eğim sabit); bilinmeyen yükseklik hayalet cisim + "h = ?" ile gösterilir.
  const rampa = (f, s, yz, zem, ghost) => {
    const x0 = 226, x1 = 330, ry = 92;
    s.add(f.zemin(zem, 10, x0, yz), f.poly([[x0, yz], [x1, yz - ry], [x1, yz]], "obj"));
    if (ghost) {
      const hp = ghost.hp, xg = x0 + (x1 - x0) * hp / ry;
      s.add(f.circle(xg, yz - hp - 9, 9, "ghost"), f.dashed(xg - 50, yz - hp, xg, yz - hp), f.dimV(xg - 46, yz - hp, yz, ghost.et, true));
    }
  };
  const crFig = (kind) => (v, f) => {
    const s = f.svg(340, 172), yz = 132;
    if (kind === "kil") {
      rampa(f, s, yz, "plain", { hp: 46, et: "h = ?" });
      s.add(f.arabaDizisi({ x1: 10, x2: 10, yz, araclar: [{ x: 50, tur: "ball", r: 6, v: f.$("u") + " m/s", yon: 1 }, { x: 130, tur: "cart", w: 54, h: 26 }] }));
      s.add(f.text(50, yz + 24, KG(f, v.m), { cls: "mut", halo: true }), f.text(130, yz + 24, KG(f, v.M), { cls: "mut", halo: true }));
    } else if (kind === "ray") {
      rampa(f, s, yz, "ray", { hp: 46, et: "h = ?" });
      s.add(f.arabaDizisi({ x1: 10, x2: 10, yz, araclar: [{ x: 56, tur: "cart", w: 50, h: 34, et: "A", v: f.$("v1") + " m/s", yon: 1 }, { x: 160, tur: "cart", w: 50, h: 34, et: "B", v: f.$("v2") + " m/s", yon: -1 }] }));
      s.add(f.text(56, yz + 22, KG(f, v.m1), { cls: "mut", halo: true }), f.text(160, yz + 22, KG(f, v.m2), { cls: "mut", halo: true }));
    } else if (kind === "ok") {
      const hp = v.hc * 0.9;
      rampa(f, s, yz, "ray", { hp, et: "h = " + f.$("hc") + " cm" });
      const ya = yz - 13;
      s.add(f.line(16, ya, 50, ya, "ln thick"), f.poly([[58, ya], [49, ya - 4], [49, ya + 4]], "head"), f.line(16, ya, 10, ya - 4), f.line(16, ya, 10, ya + 4));
      s.add(f.text(36, ya - 14, "u = ?", { cls: "b", halo: true }), f.text(36, yz + 22, f.$("mg") + " g", { cls: "mut", halo: true }));
      s.add(f.arabaDizisi({ x1: 10, x2: 10, yz, araclar: [{ x: 96, tur: "cart", w: 54, h: 30 }] }));
      s.add(f.text(96, yz + 22, KG(f, v.M), { cls: "mut", halo: true }));
    } else if (kind === "kayak") {
      const hp = v.h * 25, xt = 34, yt = yz - hp;
      s.add(f.zemin("buz", 120, 330, yz), f.path(`M10 ${yt} L${xt} ${yt} Q${xt + 54} ${yt} 120 ${yz}`, "ln thick"), f.path(`M10 ${yt} L${xt} ${yt} Q${xt + 54} ${yt} 120 ${yz} L10 ${yz} Z`, "liq"));
      s.add(f.kisi(24, yt, 34, 1), f.dashed(xt, yt, 134, yt), f.dimV(130, yt, yz, "h = " + f.$("h") + " m", false));
      s.add(f.nesne("sled", 214, yz - 22, 50, 22, ""), f.text(239, yz + 30, KG(f, v.M), { cls: "mut", halo: true }), f.text(24, yt - 44, KG(f, v.m1), { cls: "mut", halo: true }));
    } else { // sarkac: A yana çekilmiş, B düşey; ikisi en altta değiyor
      const L = 108, py = 18, r0 = 10, pa = 226, pb = pa + 2 * r0, hp = v.hc * 0.9, a = Math.acos(1 - hp / L);
      const ax = pa - L * Math.sin(a), ay = py + L * Math.cos(a);
      s.add(f.tavan(pa - 50, pb + 40, py), f.dashed(pa, py, pa, py + L + r0 + 6));
      s.add(f.line(pa, py, ax, ay), f.circle(ax, ay, r0, "obj"), f.text(ax, ay, "A", { cls: "b", halo: true }));
      s.add(f.line(pb, py, pb, py + L), f.circle(pb, py + L, r0, "obj"), f.text(pb, py + L, "B", { cls: "b", halo: true }));
      s.add(f.dashed(ax - 40, ay, ax, ay), f.dashed(ax - 40, py + L, pa - r0, py + L), f.dimV(ax - 36, ay, py + L, "h = " + f.$("hc") + " cm", true));
      s.add(f.text(8, 30, "A: " + KG(f, v.mA), { a: "start", cls: "mut", halo: true }), f.text(8, 50, "B: " + KG(f, v.mB), { a: "start", cls: "mut", halo: true }));
    }
    return s;
  };
  QB.add({
    id: "fiz11-momentum-carpisma-rampa-zor", subject: "fizik", topic: "momentum", grade: 11, level: 3,
    aile: "momentum-carpisma-rampa", outcome: "FİZ.12.1.4",
    unit: "cm",
    scenarios: [
      { // k1 kil topu durgun oyuncak arabaya yapışır → birlikte rampaya çıkar (yükseklik)
        vars: { m: { values: [0.1, 0.15, 0.2, 0.25, 0.3] }, u: { values: [4, 5, 6, 8, 10] }, M: { values: [0.3, 0.4, 0.5, 0.6, 0.8, 0.9, 1] }, V: "m * u / (m + M)" },
        where: [ex("5 * V * V", 1), "5 * V * V >= 3", "5 * V * V <= 60"],
        answer: "5 * V * V", decimals: 1, unit: "cm",
        distractors: ["500 * m * u * u / (20 * (m + M))", "5 * V", "10 * V * V", "5 * (m * u / M) * (m * u / M)"],
        figure: crFig("kil"),
        text: X((w) => w("Kütlesi {m} kg olan bir kil topu {u} m/s yatay hızla, yatay yolda durgun duran {M} kg kütleli oyuncak arabaya çarpıp yapışıyor. Araba, kil ile birlikte yolun sonundaki sürtünmesiz rampaya tırmanıyor. Araba rampada en fazla kaç cm yükselir? (g = 10 m/s²; sürtünmeler önemsizdir)",
          "A lump of clay of mass {m} kg moving horizontally at {u} m/s hits a toy car of mass {M} kg at rest on a horizontal track and sticks to it. Car and clay then climb the frictionless ramp at the end of the track. What is the greatest height, in cm, that the car reaches on the ramp? (g = 10 m/s²; friction is negligible)",
          "Ein Knetklumpen der Masse {m} kg trifft mit der waagerechten Geschwindigkeit {u} m/s auf ein auf einer waagerechten Bahn ruhendes Spielzeugauto der Masse {M} kg und bleibt daran kleben. Auto und Knete fahren dann die reibungsfreie Rampe am Bahnende hinauf. Wie viele cm hoch kommt das Auto höchstens? (g = 10 m/s²; Reibung ist vernachlässigbar)")),
        steps: X((w) => [
          w("1. adım (çarpışma, momentum korunur): m·u = (m + M)·V → V = {m}·{u} / {=m+M:2} = {=V:2} m/s. Kinetik enerji korunmaz (yapışma).", "Step 1 (collision, momentum conserved): m·u = (m + M)·V → V = {m}·{u} / {=m+M:2} = {=V:2} m/s. Kinetic energy is not conserved (they stick).", "Schritt 1 (Stoß, Impulserhaltung): m·u = (m + M)·V → V = {m}·{u} / {=m+M:2} = {=V:2} m/s. Die kinetische Energie bleibt nicht erhalten (sie kleben zusammen)."),
          w("2. adım (rampa, mekanik enerji korunur): ½·V² = g·h → h = V² / (2g) = {=V*V:4} / 20 = {=V*V/20:4} m = {=5*V*V:1} cm.", "Step 2 (ramp, mechanical energy conserved): ½·V² = g·h → h = V² / (2g) = {=V*V:4} / 20 = {=V*V/20:4} m = {=5*V*V:1} cm.", "Schritt 2 (Rampe, Energieerhaltung): ½·V² = g·h → h = V² / (2g) = {=V*V:4} / 20 = {=V*V/20:4} m = {=5*V*V:1} cm.")]),
      },
      { // k2 zıt yönde giden iki araba kenetlenir → büyük momentumlu yönde rampaya çıkar
        vars: { m1: { values: [0.4, 0.6, 0.8] }, v1: { values: [2, 3, 4] }, m2: { values: [0.2, 0.3, 0.4] }, v2: { values: [1, 2] }, V: "(m1 * v1 - m2 * v2) / (m1 + m2)" },
        where: ["V > 0", ex("5 * V * V", 1), "5 * V * V >= 3", "5 * V * V <= 60"],
        answer: "5 * V * V", decimals: 1, unit: "cm",
        distractors: ["5 * ((m1 * v1 + m2 * v2) / (m1 + m2)) * ((m1 * v1 + m2 * v2) / (m1 + m2))", "5 * (m1 * v1 / (m1 + m2)) * (m1 * v1 / (m1 + m2))", "5 * V", "10 * V * V"],
        figure: crFig("ray"),
        text: X((w) => w("Sürtünmesiz düz bir hava rayında {m1} kg kütleli A arabası {v1} m/s hızla sağa, {m2} kg kütleli B arabası {v2} m/s hızla sola gidiyor. Arabalar çarpışıp kenetleniyor ve rayın sağ ucundaki sürtünmesiz eğik bölüme tırmanıyor. Kenetlenen arabalar eğik bölümde en fazla kaç cm yükselir? (g = 10 m/s²)",
          "On a straight frictionless air track, car A of mass {m1} kg moves to the right at {v1} m/s and car B of mass {m2} kg moves to the left at {v2} m/s. The cars collide, couple together and climb the frictionless inclined section at the right end of the track. What is the greatest height, in cm, reached by the coupled cars on the incline? (g = 10 m/s²)",
          "Auf einer geraden reibungsfreien Luftkissenbahn fährt Wagen A (Masse {m1} kg) mit {v1} m/s nach rechts und Wagen B (Masse {m2} kg) mit {v2} m/s nach links. Die Wagen stoßen zusammen, kuppeln und fahren den reibungsfreien geneigten Abschnitt am rechten Bahnende hinauf. Wie viele cm hoch kommen die gekoppelten Wagen höchstens? (g = 10 m/s²)")),
        steps: X((w) => [
          w("1. adım (momentum, sağ +): m₁·v₁ − m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1:2} − {=m2*v2:2}) / {=m1+m2:2} = {=V:2} m/s (sağa; B'nin momentumu ters işaretlidir).", "Step 1 (momentum, right +): m₁·v₁ − m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1:2} − {=m2*v2:2}) / {=m1+m2:2} = {=V:2} m/s (to the right; B's momentum has the opposite sign).", "Schritt 1 (Impuls, rechts +): m₁·v₁ − m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1:2} − {=m2*v2:2}) / {=m1+m2:2} = {=V:2} m/s (nach rechts; B hat entgegengesetzten Impuls)."),
          w("2. adım (eğik bölüm, enerji korunur): h = V² / (2g) = {=V*V:4} / 20 = {=V*V/20:4} m = {=5*V*V:1} cm.", "Step 2 (incline, energy conserved): h = V² / (2g) = {=V*V:4} / 20 = {=V*V/20:4} m = {=5*V*V:1} cm.", "Schritt 2 (Steigung, Energieerhaltung): h = V² / (2g) = {=V*V:4} / 20 = {=V*V/20:4} m = {=5*V*V:1} cm.")]),
      },
      { // k3 ters: ok hedef arabasına saplanır, araba rampada ölçülen yüksekliğe çıkar → okun hızı
        vars: { m: { values: [0.05, 0.06, 0.08] }, M: { values: [1.5, 2, 2.5, 3] }, hc: { values: [20, 45, 80] }, mg: "1000 * m", V: "sqrt(hc / 5)", uu: "(m + M) * V / m" },
        where: ["uu >= 40", "uu <= 100", nh("uu", 1)],
        answer: "(m + M) * V / m", decimals: 1, unit: "m/s",
        distractors: ["V", "M * V / m", "(m + M) * sqrt(hc / 10) / m", "sqrt((m + M) * hc / (5 * m))"],
        figure: crFig("ok"),
        text: X((w) => w("Okçuluk dersinde {mg} g kütleli bir ok, sürtünmesiz yatay rayda durgun duran {M} kg kütleli hedef arabasına yatay olarak saplanıyor. Araba, ok ile birlikte rayın sonundaki sürtünmesiz rampada {hc} cm yükselip duruyor. Okun arabaya çarpmadan hemen önceki hızı kaç m/s'dir? (g = 10 m/s²)",
          "In an archery lesson, an arrow of mass {mg} g sticks horizontally into a target cart of mass {M} kg at rest on a frictionless horizontal track. Carrying the arrow, the cart rises {hc} cm up the frictionless ramp at the end of the track and stops. What was the speed of the arrow just before it hit the cart, in m/s? (g = 10 m/s²)",
          "Im Bogenschießunterricht bleibt ein Pfeil der Masse {mg} g waagerecht in einem Zielwagen der Masse {M} kg stecken, der auf einer reibungsfreien waagerechten Schiene ruht. Mit dem Pfeil steigt der Wagen {hc} cm die reibungsfreie Rampe am Schienenende hinauf und bleibt stehen. Wie groß war die Geschwindigkeit des Pfeils kurz vor dem Aufprall, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("1. adım (rampadan geriye, enerji): ½·V² = g·h → V = √(2·10·{=hc/100:2}) = {=V:2} m/s (çarpışmadan hemen sonraki ortak hız).", "Step 1 (back from the ramp, energy): ½·V² = g·h → V = √(2·10·{=hc/100:2}) = {=V:2} m/s (common speed just after the collision).", "Schritt 1 (rückwärts von der Rampe, Energie): ½·V² = g·h → V = √(2·10·{=hc/100:2}) = {=V:2} m/s (gemeinsame Geschwindigkeit direkt nach dem Stoß)."),
          w("2. adım (çarpışma, momentum): m·u = (m + M)·V → u = {=m+M:2}·{=V:2} / {m} = {=uu:1} m/s. (Çarpışmada enerji korunmadığından ½·m·u² = (m + M)·g·h yazılamaz.)", "Step 2 (collision, momentum): m·u = (m + M)·V → u = {=m+M:2}·{=V:2} / {m} = {=uu:1} m/s. (Energy is not conserved in the collision, so ½·m·u² = (m + M)·g·h cannot be used.)", "Schritt 2 (Stoß, Impuls): m·u = (m + M)·V → u = {=m+M:2}·{=V:2} / {m} = {=uu:1} m/s. (Beim Stoß bleibt die Energie nicht erhalten; ½·m·u² = (m + M)·g·h gilt nicht.)")]),
      },
      { // k4 sıra ters: önce enerji (tepeden kayış), sonra yapışma (kızağa oturma) → ortak hız
        vars: { m1: { values: [25, 30, 40, 50] }, h: { values: [1.25, 1.8, 2.45, 3.2] }, M: { values: [10, 15, 20] }, v: "sqrt(20 * h)" },
        where: [ex("m1 * v / (m1 + M)", 2)],
        answer: "m1 * v / (m1 + M)", decimals: 2, unit: "m/s",
        distractors: ["v", "m1 * v / M", "v * sqrt(m1 / (m1 + M))", "m1 * sqrt(10 * h) / (m1 + M)"],
        figure: crFig("kayak"),
        text: X((w) => w("{m1} kg kütleli bir çocuk, buzla kaplı ve sürtünmesiz kabul edilen bir tepeden {h} m yükseklikten ilk hızsız kayıyor. Tepenin dibindeki düz buzda durgun duran {M} kg kütleli boş kızağa atlayıp oturuyor. Çocuk ile kızak birlikte kaç m/s hızla kayar? (g = 10 m/s²; sürtünmeler önemsizdir)",
          "A child of mass {m1} kg slides from rest down an icy hill, assumed frictionless, from a height of {h} m. On the flat ice at the bottom, the child jumps onto an empty sled of mass {M} kg that is at rest and sits on it. At what speed, in m/s, do the child and the sled slide together? (g = 10 m/s²; friction is negligible)",
          "Ein Kind der Masse {m1} kg rutscht aus der Ruhe aus {h} m Höhe einen vereisten, als reibungsfrei angenommenen Hügel hinunter. Auf dem ebenen Eis am Fuß springt es auf einen ruhenden leeren Schlitten der Masse {M} kg und setzt sich darauf. Mit welcher Geschwindigkeit in m/s gleiten Kind und Schlitten gemeinsam? (g = 10 m/s²; Reibung ist vernachlässigbar)")),
        steps: X((w) => [
          w("1. adım (tepeden iniş, enerji korunur): m·g·h = ½·m·v² → v = √(2·10·{h}) = {=v:2} m/s.", "Step 1 (down the hill, energy conserved): m·g·h = ½·m·v² → v = √(2·10·{h}) = {=v:2} m/s.", "Schritt 1 (den Hügel hinab, Energieerhaltung): m·g·h = ½·m·v² → v = √(2·10·{h}) = {=v:2} m/s."),
          w("2. adım (kızağa oturma, momentum korunur): m₁·v = (m₁ + M)·V → V = {m1}·{=v:2} / {=m1+M} = {=m1*v/(m1+M):2} m/s.", "Step 2 (sitting on the sled, momentum conserved): m₁·v = (m₁ + M)·V → V = {m1}·{=v:2} / {=m1+M} = {=m1*v/(m1+M):2} m/s.", "Schritt 2 (Aufsitzen, Impulserhaltung): m₁·v = (m₁ + M)·V → V = {m1}·{=v:2} / {=m1+M} = {=m1*v/(m1+M):2} m/s.")]),
      },
      { // k5 iki sarkaç: enerji → yapışma → enerji (ortak yükseklik)
        vars: { mA: { values: [0.1, 0.15, 0.2, 0.3] }, mB: { values: [0.05, 0.1, 0.15, 0.2, 0.3] }, hc: { values: [20, 45, 80] }, q: "mA / (mA + mB)" },
        where: [ex("hc * q * q", 1), "hc * q * q >= 3", "mA != mB"],
        answer: "hc * q * q", decimals: 1, unit: "cm",
        distractors: ["hc * q", "hc * (mA / mB) * (mA / mB)", "hc / 2", "hc * q * q / 2"],
        figure: crFig("sarkac"),
        text: X((w) => w("Aynı uzunlukta iplerle yan yana asılmış, kütleleri {mA} kg ve {mB} kg olan A ve B kil topları en alt noktada birbirine değiyor. A topu yana çekilip {hc} cm yüksekliğe kaldırılıyor ve serbest bırakılıyor; en alt noktada durgun B topuna çarpıp ona yapışıyor. Birleşen toplar en alt noktadan en fazla kaç cm yükselir? (g = 10 m/s²; hava direnci önemsizdir)",
          "Clay balls A and B, of masses {mA} kg and {mB} kg, hang side by side on threads of equal length and touch at the lowest point. Ball A is pulled aside, raised to a height of {hc} cm and released; at the lowest point it hits ball B, which is at rest, and sticks to it. What is the greatest height, in cm, above the lowest point reached by the combined balls? (g = 10 m/s²; air resistance is negligible)",
          "Die Knetkugeln A und B mit den Massen {mA} kg und {mB} kg hängen an gleich langen Fäden nebeneinander und berühren sich im tiefsten Punkt. A wird seitlich auf {hc} cm Höhe angehoben und losgelassen; im tiefsten Punkt trifft sie die ruhende Kugel B und bleibt daran kleben. Wie viele cm über den tiefsten Punkt steigen die vereinten Kugeln höchstens? (g = 10 m/s²; Luftwiderstand ist vernachlässigbar)")),
        steps: X((w) => [
          w("1. adım (A'nın inişi, enerji): v = √(2·g·h) = √(2·10·{=hc/100:2}) = {=sqrt(hc/5):2} m/s.", "Step 1 (A swings down, energy): v = √(2·g·h) = √(2·10·{=hc/100:2}) = {=sqrt(hc/5):2} m/s.", "Schritt 1 (A schwingt herab, Energie): v = √(2·g·h) = √(2·10·{=hc/100:2}) = {=sqrt(hc/5):2} m/s."),
          w("2. adım (yapışma, momentum): m<sub>A</sub>·v = (m<sub>A</sub> + m<sub>B</sub>)·V → V = {=q:3}·{=sqrt(hc/5):2} = {=q*sqrt(hc/5):3} m/s.", "Step 2 (sticking, momentum): m<sub>A</sub>·v = (m<sub>A</sub> + m<sub>B</sub>)·V → V = {=q:3}·{=sqrt(hc/5):2} = {=q*sqrt(hc/5):3} m/s.", "Schritt 2 (Kleben, Impuls): m<sub>A</sub>·v = (m<sub>A</sub> + m<sub>B</sub>)·V → V = {=q:3}·{=sqrt(hc/5):2} = {=q*sqrt(hc/5):3} m/s."),
          w("3. adım (yükseliş, enerji): h' = V² / (2g) = {=hc*q*q/100:4} m = {=hc*q*q:1} cm.", "Step 3 (rise, energy): h' = V² / (2g) = {=hc*q*q/100:4} m = {=hc*q*q:1} cm.", "Schritt 3 (Aufstieg, Energie): h' = V² / (2g) = {=hc*q*q/100:4} m = {=hc*q*q:1} cm.")]),
      },
    ],
  });

  // ================= 2) momentum-etkilesim-kuvveti (11 zor) =================
  // 1. adım momentumun korunumu (çarpışma sonrası hız), 2. adım itme: cisme etki eden ortalama kuvvet F = Δp / Δt
  // (k3 ve k5 ters: kuvvetten hız, sonra korunumdan öbür cismin hızı). Şekil: çarpışmadan önceki durum + Δt (ve verilen kuvvet).
  const ekFig = (kind) => (v, f) => {
    const s = f.svg(340, 150), yz = 104, lab = (x, t) => f.text(x, yz + 24, t, { cls: "mut", halo: true });
    s.add(f.text(332, 12, "Δt = " + f.$("dt") + " s", { a: "end", halo: true }));
    if (kind === "ray") {
      s.add(f.arabaDizisi({ x1: 10, x2: 330, yz, zemin: "ray", araclar: [{ x: 90, tur: "cart", w: 54, h: 34, et: "A", v: f.$("vA") + " m/s", yon: 1 }, { x: 230, tur: "cart", w: 54, h: 34, et: "B", v: "v = 0", yon: 0 }] }));
      s.add(lab(90, KG(f, v.mA)), lab(230, KG(f, v.mB)));
    } else if (kind === "oto") {
      s.add(f.arabaDizisi({ x1: 10, x2: 330, yz, araclar: [{ x: 80, tur: "cart", w: 70, h: 34, et: "1", v: f.$("v1") + " m/s", yon: 1 }, { x: 240, tur: "cart", w: 70, h: 34, et: "2", v: f.$("v2") + " m/s", yon: 1 }] }));
      s.add(lab(80, KG(f, v.m1)), lab(240, KG(f, v.m2)));
    } else if (kind === "bilardo") {
      s.add(f.arabaDizisi({ x1: 10, x2: 330, yz, zemin: "hali", araclar: [{ x: 90, tur: "ball", r: 13, et: "1", v: f.$("u") + " m/s", yon: 1 }, { x: 220, tur: "ball", r: 13, et: "2", v: "v = 0", yon: 0 }] }));
      s.add(f.text(8, 12, "F = " + f.$("F") + " N", { a: "start", halo: true }), f.text(90, yz + 32, KG(f, v.m1), { cls: "mut", halo: true }), f.text(220, yz + 32, KG(f, v.m2), { cls: "mut", halo: true }));
    } else if (kind === "patenci") {
      s.add(f.zemin("buz", 10, 330, yz), f.kisi(236, yz, 62, -1), f.circle(100, yz - 42, 9, "obj"), f.arrow(62, yz - 66, 120, yz - 66, "acc", 8), f.text(91, yz - 80, f.$("u") + " m/s", { cls: "b", halo: true }));
      s.add(f.text(100, yz + 32, KG(f, v.m), { cls: "mut", halo: true }), f.text(236, yz + 32, KG(f, v.M), { cls: "mut", halo: true }), f.text(236, yz - 80, "v = 0", { cls: "mut", halo: true }));
    } else { // vagon
      s.add(f.arabaDizisi({ x1: 10, x2: 330, yz, zemin: "ray", araclar: [{ x: 90, tur: "wagon", w: 84, h: 40, v: "u = ?", yon: 1 }, { x: 240, tur: "wagon", w: 84, h: 40, v: "v = 0", yon: 0 }] }));
      s.add(f.text(8, 12, "F = " + f.$("F") + " kN", { a: "start", halo: true }), f.text(90, yz + 24, "1: " + f.$("m1") + " t", { cls: "mut", halo: true }), f.text(240, yz + 24, "2: " + f.$("m2") + " t", { cls: "mut", halo: true }));
    }
    return s;
  };
  QB.add({
    id: "fiz11-momentum-etkilesim-kuvveti-zor", subject: "fizik", topic: "momentum", grade: 11, level: 3,
    aile: "momentum-etkilesim-kuvveti", outcome: "FİZ.12.1.3",
    unit: "N",
    scenarios: [
      { // k1 hava rayında kenetlenme → duran arabaya etki eden ortalama kuvvet
        vars: { mA: { values: [0.4, 0.5, 0.6, 0.8] }, vA: { values: [1, 1.5, 2, 3] }, mB: { values: [0.2, 0.4, 0.5] }, dt: { values: [0.05, 0.1, 0.2] }, V: "mA * vA / (mA + mB)" },
        where: [ex("mB * V / dt", 2), "mB * V / dt >= 1"],
        answer: "mB * V / dt", decimals: 2, unit: "N",
        distractors: ["mA * vA / dt", "mB * vA / dt", "mB * V / (2 * dt)", "(mA + mB) * V / (2 * dt)"],
        figure: ekFig("ray"),
        text: X((w) => w("Sürtünmesiz yatay bir hava rayında {mA} kg kütleli A arabası {vA} m/s hızla giderek durgun duran {mB} kg kütleli B arabasına çarpıyor ve kenetleniyor. Kenetlenme {dt} s sürüyor. Bu sürede B arabasına etki eden ortalama kuvvetin büyüklüğü kaç N'dur?",
          "On a frictionless horizontal air track, car A of mass {mA} kg moving at {vA} m/s hits car B of mass {mB} kg, which is at rest, and couples to it. The coupling lasts {dt} s. What is the magnitude of the average force on car B during this time, in N?",
          "Auf einer reibungsfreien waagerechten Luftkissenbahn stößt Wagen A (Masse {mA} kg) mit {vA} m/s auf den ruhenden Wagen B (Masse {mB} kg) und kuppelt an ihn. Das Kuppeln dauert {dt} s. Wie groß ist die mittlere Kraft auf Wagen B in dieser Zeit, in N?")),
        steps: X((w) => [
          w("1. adım (momentum korunumu): m<sub>A</sub>·v<sub>A</sub> = (m<sub>A</sub> + m<sub>B</sub>)·V → V = {=mA*vA:2} / {=mA+mB:2} = {=V:3} m/s.", "Step 1 (conservation of momentum): m<sub>A</sub>·v<sub>A</sub> = (m<sub>A</sub> + m<sub>B</sub>)·V → V = {=mA*vA:2} / {=mA+mB:2} = {=V:3} m/s.", "Schritt 1 (Impulserhaltung): m<sub>A</sub>·v<sub>A</sub> = (m<sub>A</sub> + m<sub>B</sub>)·V → V = {=mA*vA:2} / {=mA+mB:2} = {=V:3} m/s."),
          w("2. adım (itme, B için): F·Δt = Δp<sub>B</sub> = m<sub>B</sub>·V → F = {mB}·{=V:3} / {dt} = {=mB*V/dt:2} N.", "Step 2 (impulse on B): F·Δt = Δp<sub>B</sub> = m<sub>B</sub>·V → F = {mB}·{=V:3} / {dt} = {=mB*V/dt:2} N.", "Schritt 2 (Kraftstoß auf B): F·Δt = Δp<sub>B</sub> = m<sub>B</sub>·V → F = {mB}·{=V:3} / {dt} = {=mB*V/dt:2} N.")]),
      },
      { // k2 aynı yönde giden otomobiller arkadan çarpışıp kenetlenir → öndeki araca etki eden ortalama kuvvet (kN)
        vars: { m1: { values: [1200, 1500, 1600, 1800] }, v1: { values: [12, 15, 20] }, m2: { values: [800, 1000, 1200] }, v2: { values: [5, 8, 10] }, dt: { values: [0.1, 0.2, 0.25] }, V: "(m1 * v1 + m2 * v2) / (m1 + m2)" },
        where: ["v1 > v2", ex("m2 * (V - v2) / (1000 * dt)", 1), "m2 * (V - v2) / (1000 * dt) <= 80"],
        answer: "m2 * (V - v2) / (1000 * dt)", decimals: 1, unit: "kN",
        distractors: ["m2 * V / (1000 * dt)", "m2 * (v1 - v2) / (1000 * dt)", "m1 * v1 / (1000 * dt)", "m2 * (V - v2) / (2000 * dt)"],
        figure: ekFig("oto"),
        text: X((w) => w("Düz bir yolda {m1} kg kütleli 1 numaralı otomobil {v1} m/s hızla giderken, önünde aynı yönde {v2} m/s hızla giden {m2} kg kütleli 2 numaralı otomobile arkadan çarpıyor; araçlar kenetlenip birlikte hareket ediyor. Çarpışma {dt} s sürdüğüne göre bu sürede 2 numaralı otomobile etki eden ortalama kuvvetin büyüklüğü kaç kN'dur? (Çarpışma süresince yol sürtünmesi önemsizdir.)",
          "On a straight road, car 1 of mass {m1} kg moving at {v1} m/s runs into the back of car 2 of mass {m2} kg moving ahead of it in the same direction at {v2} m/s; the cars lock together and move on as one. The collision lasts {dt} s. What is the magnitude of the average force on car 2 during this time, in kN? (Road friction is negligible during the collision.)",
          "Auf einer geraden Straße fährt Auto 1 (Masse {m1} kg) mit {v1} m/s auf das vorausfahrende Auto 2 (Masse {m2} kg, {v2} m/s in dieselbe Richtung) auf; die Autos verhaken sich und bewegen sich gemeinsam weiter. Der Stoß dauert {dt} s. Wie groß ist die mittlere Kraft auf Auto 2 in dieser Zeit, in kN? (Die Straßenreibung ist während des Stoßes vernachlässigbar.)")),
        steps: X((w) => [
          w("1. adım (momentum korunumu): m₁·v₁ + m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} + {=m2*v2}) / {=m1+m2} = {=V:3} m/s.", "Step 1 (conservation of momentum): m₁·v₁ + m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} + {=m2*v2}) / {=m1+m2} = {=V:3} m/s.", "Schritt 1 (Impulserhaltung): m₁·v₁ + m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} + {=m2*v2}) / {=m1+m2} = {=V:3} m/s."),
          w("2. adım (itme, 2 numaralı araç için): F·Δt = m₂·(V − v₂) → F = {m2}·({=V:3} − {v2}) / {dt} = {=m2*(V-v2)/dt:0} N ≈ {=m2*(V-v2)/(1000*dt):1} kN. (2 numaralı araç zaten {v2} m/s hızla gidiyordu; momentum değişimi m₂·V değildir.)", "Step 2 (impulse on car 2): F·Δt = m₂·(V − v₂) → F = {m2}·({=V:3} − {v2}) / {dt} = {=m2*(V-v2)/dt:0} N ≈ {=m2*(V-v2)/(1000*dt):1} kN. (Car 2 was already moving at {v2} m/s; its momentum change is not m₂·V.)", "Schritt 2 (Kraftstoß auf Auto 2): F·Δt = m₂·(V − v₂) → F = {m2}·({=V:3} − {v2}) / {dt} = {=m2*(V-v2)/dt:0} N ≈ {=m2*(V-v2)/(1000*dt):1} kN. (Auto 2 fuhr bereits mit {v2} m/s; seine Impulsänderung ist nicht m₂·V.)")]),
      },
      { // k3 ters: bilardo — renkli topa etki eden ortalama kuvvetten onun hızı, korunumdan beyaz topun hızı
        vars: { m1: { values: [0.17] }, m2: { values: [0.16] }, u: { values: [2, 2.5, 3, 4] }, w2: { values: [1.5, 2, 2.5, 3] }, dt: { values: [0.001, 0.002] }, F: "m2 * w2 / dt" },
        where: ["u - m2 * w2 / m1 >= 0.2", "w2 < u", nh("u - m2 * w2 / m1", 2)],
        answer: "u - m2 * w2 / m1", decimals: 2, unit: "m/s",
        distractors: ["u - w2", "w2", "u * m1 / (m1 + m2)", "m2 * w2 / m1"],
        figure: ekFig("bilardo"),
        text: X((w) => w("Bilardo masasında {m1} kg kütleli 1 numaralı top {u} m/s hızla, durgun duran {m2} kg kütleli 2 numaralı topa merkezden çarpıyor. Toplar {dt} s temas ediyor ve bu sürede 2 numaralı topa {F} N büyüklüğünde ortalama kuvvet etki ediyor. Çarpışmadan sonra 1 numaralı top aynı yönde kaç m/s hızla ilerler? (Temas süresince masanın sürtünmesi önemsizdir.)",
          "On a billiard table, ball 1 of mass {m1} kg moving at {u} m/s hits ball 2 of mass {m2} kg, which is at rest, head-on. The balls are in contact for {dt} s, during which an average force of {F} N acts on ball 2. At what speed, in m/s, does ball 1 move on in the same direction after the collision? (Table friction is negligible during the contact.)",
          "Auf einem Billardtisch trifft Kugel 1 (Masse {m1} kg) mit {u} m/s zentral auf die ruhende Kugel 2 (Masse {m2} kg). Die Kugeln berühren sich {dt} s lang; in dieser Zeit wirkt auf Kugel 2 eine mittlere Kraft von {F} N. Mit welcher Geschwindigkeit in m/s rollt Kugel 1 nach dem Stoß in derselben Richtung weiter? (Die Tischreibung ist während der Berührung vernachlässigbar.)")),
        steps: X((w) => [
          w("1. adım (itme, 2 numaralı top): F·Δt = m₂·v₂ → v₂ = {F}·{dt} / {m2} = {=w2:2} m/s.", "Step 1 (impulse on ball 2): F·Δt = m₂·v₂ → v₂ = {F}·{dt} / {m2} = {=w2:2} m/s.", "Schritt 1 (Kraftstoß auf Kugel 2): F·Δt = m₂·v₂ → v₂ = {F}·{dt} / {m2} = {=w2:2} m/s."),
          w("2. adım (momentum korunumu): m₁·u = m₁·v₁ + m₂·v₂ → v₁ = {u} − {m2}·{=w2:2} / {m1} = {=u-m2*w2/m1:2} m/s. (Kütleler eşit olmadığından 1 numaralı top durmaz ve hızı u − v₂ değildir.)", "Step 2 (conservation of momentum): m₁·u = m₁·v₁ + m₂·v₂ → v₁ = {u} − {m2}·{=w2:2} / {m1} = {=u-m2*w2/m1:2} m/s. (The masses differ, so ball 1 does not stop and its speed is not u − v₂.)", "Schritt 2 (Impulserhaltung): m₁·u = m₁·v₁ + m₂·v₂ → v₁ = {u} − {m2}·{=w2:2} / {m1} = {=u-m2*w2/m1:2} m/s. (Die Massen sind verschieden; Kugel 1 bleibt nicht stehen und ihre Geschwindigkeit ist nicht u − v₂.)")]),
      },
      { // k4 buzda durgun patenci sağlık topunu yakalar → topa etki eden ortalama kuvvet
        vars: { m: { values: [2, 3, 4, 5] }, u: { values: [4, 5, 6] }, M: { values: [40, 45, 50, 60] }, dt: { values: [0.2, 0.25, 0.4, 0.5] }, V: "m * u / (m + M)" },
        where: [nh("m * (u - V) / dt", 1)],
        answer: "m * (u - V) / dt", decimals: 1, unit: "N",
        distractors: ["m * u / dt", "m * V / dt", "m * (u + V) / dt", "m * (u - V) / (2 * dt)"],
        figure: ekFig("patenci"),
        text: X((w) => w("Sürtünmesiz buz pistinde durgun duran {M} kg kütleli bir patenci, kendisine doğru {u} m/s yatay hızla atılan {m} kg kütleli sağlık topunu yakalıyor ve topla birlikte kaymaya başlıyor. Yakalama {dt} s sürdüğüne göre bu sürede topa etki eden ortalama kuvvetin büyüklüğü kaç N'dur?",
          "A skater of mass {M} kg standing at rest on a frictionless ice rink catches a {m} kg medicine ball thrown horizontally towards them at {u} m/s and starts sliding with the ball. The catch takes {dt} s. What is the magnitude of the average force on the ball during this time, in N?",
          "Ein ruhender Eisläufer (Masse {M} kg) auf einer reibungsfreien Eisbahn fängt einen waagerecht mit {u} m/s auf ihn zugeworfenen Medizinball der Masse {m} kg und gleitet mit dem Ball los. Das Fangen dauert {dt} s. Wie groß ist die mittlere Kraft auf den Ball in dieser Zeit, in N?")),
        steps: X((w) => [
          w("1. adım (momentum korunumu): m·u = (m + M)·V → V = {=m*u} / {=m+M} = {=V:3} m/s. Top durmaz; patenciyle birlikte V hızıyla kayar.", "Step 1 (conservation of momentum): m·u = (m + M)·V → V = {=m*u} / {=m+M} = {=V:3} m/s. The ball does not stop; it slides on with the skater at V.", "Schritt 1 (Impulserhaltung): m·u = (m + M)·V → V = {=m*u} / {=m+M} = {=V:3} m/s. Der Ball kommt nicht zur Ruhe; er gleitet mit dem Läufer mit V weiter."),
          w("2. adım (itme, top için): F·Δt = m·(u − V) → F = {m}·({u} − {=V:3}) / {dt} = {=m*(u-V)/dt:1} N.", "Step 2 (impulse on the ball): F·Δt = m·(u − V) → F = {m}·({u} − {=V:3}) / {dt} = {=m*(u-V)/dt:1} N.", "Schritt 2 (Kraftstoß auf den Ball): F·Δt = m·(u − V) → F = {m}·({u} − {=V:3}) / {dt} = {=m*(u-V)/dt:1} N.")]),
      },
      { // k5 ters: vagonlar — duran vagona etki eden ortalama kuvvetten ortak hız, korunumdan çarpan vagonun ilk hızı
        vars: { m1: { values: [20, 30, 40] }, m2: { values: [20, 25, 30, 40] }, V: { values: [0.4, 0.5, 0.6, 0.8] }, dt: { values: [0.4, 0.5, 0.8] }, F: "m2 * V / dt" },
        where: ["m1 != m2", ex("F", 1), ex("(m1 + m2) * V / m1", 2)],
        answer: "(m1 + m2) * V / m1", decimals: 2, unit: "m/s",
        distractors: ["F * dt / m2", "m2 * F * dt / (m1 * m2)", "(m1 + m2) * F * dt / (m2 * m2)", "F * dt * m1 / (m2 * (m1 + m2))"],
        figure: ekFig("vagon"),
        text: X((w) => w("Bir manevra hattında {m1} ton kütleli 1 numaralı vagon, rayda durgun duran {m2} ton kütleli 2 numaralı vagona çarpıp kenetleniyor. Kenetlenme {dt} s sürüyor ve bu sürede 2 numaralı vagona {F} kN büyüklüğünde ortalama kuvvet etki ediyor. 1 numaralı vagonun çarpmadan hemen önceki hızı kaç m/s'dir? (Sürtünmeler önemsizdir.)",
          "In a shunting yard, wagon 1 of mass {m1} t runs into wagon 2 of mass {m2} t, which is at rest on the track, and couples to it. The coupling lasts {dt} s, during which an average force of {F} kN acts on wagon 2. What was the speed of wagon 1 just before the impact, in m/s? (Friction is negligible.)",
          "Auf einem Rangierbahnhof fährt Wagen 1 (Masse {m1} t) auf den ruhenden Wagen 2 (Masse {m2} t) auf und kuppelt an. Das Kuppeln dauert {dt} s; in dieser Zeit wirkt auf Wagen 2 eine mittlere Kraft von {F} kN. Wie groß war die Geschwindigkeit von Wagen 1 kurz vor dem Aufprall, in m/s? (Reibung ist vernachlässigbar.)")),
        steps: X((w) => [
          w("1. adım (itme, 2 numaralı vagon): F·Δt = m₂·V → V = {=1000*F}·{dt} / {=1000*m2} = {V} m/s (ortak hız).", "Step 1 (impulse on wagon 2): F·Δt = m₂·V → V = {=1000*F}·{dt} / {=1000*m2} = {V} m/s (common speed).", "Schritt 1 (Kraftstoß auf Wagen 2): F·Δt = m₂·V → V = {=1000*F}·{dt} / {=1000*m2} = {V} m/s (gemeinsame Geschwindigkeit)."),
          w("2. adım (momentum korunumu): m₁·u = (m₁ + m₂)·V → u = {=m1+m2}·{V} / {m1} = {=(m1+m2)*V/m1:2} m/s.", "Step 2 (conservation of momentum): m₁·u = (m₁ + m₂)·V → u = {=m1+m2}·{V} / {m1} = {=(m1+m2)*V/m1:2} m/s.", "Schritt 2 (Impulserhaltung): m₁·u = (m₁ + m₂)·V → u = {=m1+m2}·{V} / {m1} = {=(m1+m2)*V/m1:2} m/s.")]),
      },
    ],
  });

  // ================= 3) momentum-yay-sikisma (11 zor) =================
  // Yaylı tamponla çarpışma: en büyük sıkışma anında iki cismin hızı eşittir (momentum korunumu → ortak hız);
  // bu anda kaybolan kinetik enerji yayda esneklik potansiyel enerjisidir (½·k·x²). k4'te yay tamamen açılır (esnek çarpışma).
  const ysFig = (kind) => (v, f) => {
    const s = f.svg(340, 150), yz = 104, lab = (x, t, dy) => f.text(x, yz + (dy || 24), t, { cls: "mut", halo: true });
    const yayli = (xL, yM, L, et) => f.yayCiz(xL - L, yM, xL, yM, 8, 5) + f.line(xL - L, yM - 9, xL - L, yM + 9, "ln thick") + (et ? f.text(8, 12, et, { a: "start", halo: true }) : "");
    if (kind === "ray") {
      s.add(f.arabaDizisi({ x1: 10, x2: 330, yz, zemin: "ray", araclar: [{ x: 70, tur: "cart", w: 54, h: 34, et: "A", v: f.$("u") + " m/s", yon: 1 }, { x: 250, tur: "cart", w: 54, h: 34, et: "B", v: "v = 0", yon: 0 }] }));
      s.add(yayli(223, yz - 21, 44, "k = " + f.$("k") + " N/m"), lab(70, KG(f, v.m1)), lab(250, KG(f, v.m2)));
    } else if (kind === "kizak") {
      s.add(f.arabaDizisi({ x1: 10, x2: 330, yz, zemin: "buz", araclar: [{ x: 70, tur: "sled", w: 60, h: 30, v: f.$("v1") + " m/s", yon: 1 }, { x: 250, tur: "sled", w: 60, h: 30, v: f.$("v2") + " m/s", yon: 1 }] }));
      s.add(yayli(220, yz - 20, 44, ""), lab(70, "1: " + KG(f, v.m1), 32), lab(250, "2: " + KG(f, v.m2), 32));
    } else if (kind === "vagon") {
      s.add(f.arabaDizisi({ x1: 10, x2: 330, yz, zemin: "ray", araclar: [{ x: 70, tur: "wagon", w: 80, h: 40, v: "u = ?", yon: 1 }, { x: 256, tur: "wagon", w: 80, h: 40, v: "v = 0", yon: 0 }] }));
      s.add(yayli(216, yz - 22, 40, "k = " + f.$("k") + " kN/m"), lab(70, "1: " + f.$("m1") + " t"), lab(256, "2: " + f.$("m2") + " t"));
      s.add(f.text(332, 12, "x = " + f.$("x") + " cm", { a: "end", halo: true }));
    } else if (kind === "disk") {
      s.add(f.rect(10, yz, 320, 8, "liq2"), f.line(10, yz, 330, yz));
      s.add(f.arabaDizisi({ x1: 10, x2: 10, yz, araclar: [{ x: 70, tur: "puck", w: 50, h: 20, v: f.$("u") + " m/s", yon: 1 }, { x: 250, tur: "puck", w: 50, h: 20, v: "v = 0", yon: 0 }] }));
      s.add(yayli(225, yz - 8, 40, ""), lab(70, "A: " + KG(f, v.m1), 28), lab(250, "B: " + KG(f, v.m2), 28));
    } else { // çarpışan otolar, birbirine doğru
      s.add(f.arabaDizisi({ x1: 10, x2: 330, yz, zemin: "parke", araclar: [{ x: 70, tur: "cart", w: 60, h: 34, et: "1", v: f.$("v1") + " m/s", yon: 1 }, { x: 260, tur: "cart", w: 60, h: 34, et: "2", v: f.$("v2") + " m/s", yon: -1 }] }));
      s.add(yayli(230, yz - 21, 40, "k = " + f.$("kk") + " kN/m"), lab(70, KG(f, v.m1), 32), lab(260, KG(f, v.m2), 32));
    }
    return s;
  };
  QB.add({
    id: "fiz11-momentum-yay-sikisma-zor", subject: "fizik", topic: "momentum", grade: 11, level: 3,
    aile: "momentum-yay-sikisma", outcome: "FİZ.12.1.4",
    unit: "cm",
    scenarios: [
      { // k1 hava rayında durgun arabanın yaylı tamponu → en büyük sıkışma (cm)
        vars: { m1: { values: [0.2, 0.3, 0.4, 0.5] }, u: { values: [1, 1.5, 2, 3] }, m2: { values: [0.2, 0.3, 0.5, 0.6] }, k: { values: [50, 80, 100, 200] }, V: "m1 * u / (m1 + m2)", E: "0.5 * m1 * u * u - 0.5 * (m1 + m2) * V * V", X1: "100 * sqrt(2 * E / k)" },
        where: ["X1 >= 2", "X1 <= 15", nh("X1", 1)],
        answer: "X1", decimals: 1, unit: "cm",
        distractors: ["100 * sqrt(m1 * u * u / k)", "100 * sqrt(E / k)", "100 * sqrt((m1 + m2) * V * V / k)", "100 * sqrt(m2 * V * V / k)"],
        figure: ysFig("ray"),
        text: X((w) => w("Sürtünmesiz yatay bir hava rayında durgun duran {m2} kg kütleli B arabasının önüne, yay sabiti {k} N/m olan hafif bir yay takılmıştır. {m1} kg kütleli A arabası {u} m/s hızla gelip yaya çarpıyor. Yay en fazla kaç cm sıkışır?",
          "A light spring of spring constant {k} N/m is attached to the front of car B (mass {m2} kg), which is at rest on a frictionless horizontal air track. Car A (mass {m1} kg) arrives at {u} m/s and hits the spring. What is the maximum compression of the spring, in cm?",
          "An der Vorderseite des auf einer reibungsfreien waagerechten Luftkissenbahn ruhenden Wagens B (Masse {m2} kg) ist eine leichte Feder mit der Federkonstante {k} N/m befestigt. Wagen A (Masse {m1} kg) kommt mit {u} m/s an und trifft auf die Feder. Wie viele cm wird die Feder höchstens zusammengedrückt?")),
        steps: X((w) => [
          w("1. adım (en büyük sıkışmada ortak hız, momentum): m₁·u = (m₁ + m₂)·V → V = {=m1*u:2} / {=m1+m2:2} = {=V:3} m/s.", "Step 1 (common speed at maximum compression, momentum): m₁·u = (m₁ + m₂)·V → V = {=m1*u:2} / {=m1+m2:2} = {=V:3} m/s.", "Schritt 1 (gemeinsame Geschwindigkeit bei größter Stauchung, Impuls): m₁·u = (m₁ + m₂)·V → V = {=m1*u:2} / {=m1+m2:2} = {=V:3} m/s."),
          w("2. adım (enerji): yayda depolanan enerji = kinetik enerji kaybı: ½·k·x² = ½·m₁·u² − ½·(m₁ + m₂)·V² = {=E:4} J → x = √(2·{=E:4} / {k}) = {=X1/100:4} m = {=X1:1} cm.", "Step 2 (energy): energy stored in the spring = loss of kinetic energy: ½·k·x² = ½·m₁·u² − ½·(m₁ + m₂)·V² = {=E:4} J → x = √(2·{=E:4} / {k}) = {=X1/100:4} m = {=X1:1} cm.", "Schritt 2 (Energie): in der Feder gespeicherte Energie = Verlust an kinetischer Energie: ½·k·x² = ½·m₁·u² − ½·(m₁ + m₂)·V² = {=E:4} J → x = √(2·{=E:4} / {k}) = {=X1/100:4} m = {=X1:1} cm.")]),
      },
      { // k2 aynı yönde giden kızaklar; öndekinin arkasında yaylı tampon → yaydaki en büyük enerji (J)
        vars: { m1: { values: [40, 50, 60] }, v1: { values: [3, 4, 5] }, m2: { values: [30, 40, 50] }, v2: { values: [1, 2] }, V: "(m1 * v1 + m2 * v2) / (m1 + m2)", E: "0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2 - 0.5 * (m1 + m2) * V * V" },
        where: ["m1 != m2", nh("E", 1)],
        answer: "E", decimals: 1, unit: "J",
        distractors: ["0.5 * m1 * v1 * v1", "0.5 * (m1 + m2) * V * V", "0.5 * m1 * (v1 - v2) * (v1 - v2)", "0.5 * m1 * v1 * v1 - 0.5 * m2 * v2 * v2"],
        figure: ysFig("kizak"),
        text: X((w) => w("Donmuş bir gölde, içindeki çocukla birlikte {m1} kg olan 1 numaralı kızak {v1} m/s hızla, önünde aynı yönde {v2} m/s hızla kayan ve çocukla birlikte {m2} kg olan 2 numaralı kızağa yetişiyor. 2 numaralı kızağın arkasında hafif yaylı bir tampon vardır. Çarpışma sırasında tampondaki yayda depolanan en büyük esneklik potansiyel enerjisi kaç J'dur? (Buzun sürtünmesi önemsizdir.)",
          "On a frozen lake, sled 1 (with its child, {m1} kg) moving at {v1} m/s catches up with sled 2 (with its child, {m2} kg) sliding ahead in the same direction at {v2} m/s. Sled 2 has a light spring bumper at its back. What is the greatest elastic potential energy stored in the bumper spring during the collision, in J? (Friction on the ice is negligible.)",
          "Auf einem zugefrorenen See holt Schlitten 1 (mit Kind {m1} kg) mit {v1} m/s den vorausgleitenden Schlitten 2 (mit Kind {m2} kg, {v2} m/s in dieselbe Richtung) ein. Schlitten 2 hat hinten einen leichten Federpuffer. Wie groß ist die größte in der Pufferfeder gespeicherte Spannenergie während des Stoßes, in J? (Die Reibung auf dem Eis ist vernachlässigbar.)")),
        steps: X((w) => [
          w("1. adım (en büyük sıkışmada ortak hız): m₁·v₁ + m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} + {=m2*v2}) / {=m1+m2} = {=V:3} m/s.", "Step 1 (common speed at maximum compression): m₁·v₁ + m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} + {=m2*v2}) / {=m1+m2} = {=V:3} m/s.", "Schritt 1 (gemeinsame Geschwindigkeit bei größter Stauchung): m₁·v₁ + m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} + {=m2*v2}) / {=m1+m2} = {=V:3} m/s."),
          w("2. adım (enerji): E<sub>yay</sub> = (½·m₁·v₁² + ½·m₂·v₂²) − ½·(m₁ + m₂)·V² = {=0.5*m1*v1*v1+0.5*m2*v2*v2:1} − {=0.5*(m1+m2)*V*V:1} = {=E:1} J.", "Step 2 (energy): E<sub>spring</sub> = (½·m₁·v₁² + ½·m₂·v₂²) − ½·(m₁ + m₂)·V² = {=0.5*m1*v1*v1+0.5*m2*v2*v2:1} − {=0.5*(m1+m2)*V*V:1} = {=E:1} J.", "Schritt 2 (Energie): E<sub>Feder</sub> = (½·m₁·v₁² + ½·m₂·v₂²) − ½·(m₁ + m₂)·V² = {=0.5*m1*v1*v1+0.5*m2*v2*v2:1} − {=0.5*(m1+m2)*V*V:1} = {=E:1} J.")]),
      },
      { // k3 ters: vagon tamponunun ölçülen en büyük sıkışmasından çarpan vagonun hızı
        vars: { m1: { values: [10, 15, 20, 30] }, m2: { values: [10, 15, 20, 30] }, k: { values: [500, 800, 1000, 2000] }, x: { values: [5, 8, 10, 12, 15] }, U: "x / 100 * sqrt(k * (m1 + m2) / (m1 * m2))" },
        where: ["U >= 0.3", "U <= 3", nh("U", 2)],
        answer: "U", decimals: 2, unit: "m/s",
        distractors: ["x / 100 * sqrt(k / m1)", "x / 100 * sqrt(k / (m1 + m2))", "x / 100 * sqrt(k / m2)", "x / 100 * sqrt(k * (m1 + m2) / (2 * m1 * m2))"],
        figure: ysFig("vagon"),
        text: X((w) => w("Bir manevra hattında {m1} ton kütleli 1 numaralı vagon, rayda durgun duran {m2} ton kütleli 2 numaralı vagonun yaylı tamponuna çarpıyor. Tamponun yay sabiti {k} kN/m'dir ve çarpışma sırasında tampon en fazla {x} cm sıkışıyor. 1 numaralı vagonun çarpmadan önceki hızı kaç m/s'dir? (Sürtünmeler önemsizdir.)",
          "In a shunting yard, wagon 1 of mass {m1} t runs into the spring buffer of wagon 2 of mass {m2} t, which is at rest on the track. The buffer spring constant is {k} kN/m, and during the collision the buffer is compressed by at most {x} cm. What was the speed of wagon 1 before the impact, in m/s? (Friction is negligible.)",
          "Auf einem Rangierbahnhof fährt Wagen 1 (Masse {m1} t) auf den Federpuffer des ruhenden Wagens 2 (Masse {m2} t). Die Federkonstante des Puffers beträgt {k} kN/m; beim Stoß wird der Puffer höchstens um {x} cm zusammengedrückt. Wie groß war die Geschwindigkeit von Wagen 1 vor dem Aufprall, in m/s? (Reibung ist vernachlässigbar.)")),
        steps: X((w) => [
          w("1. adım (yay enerjisi): E = ½·k·x² = ½·{=1000*k}·{=x/100:2}² = {=500*k*x*x/10000:1} J. Bu enerji, çarpışmada kaybolan kinetik enerjiye eşittir.", "Step 1 (spring energy): E = ½·k·x² = ½·{=1000*k}·{=x/100:2}² = {=500*k*x*x/10000:1} J. This equals the kinetic energy lost in the collision.", "Schritt 1 (Federenergie): E = ½·k·x² = ½·{=1000*k}·{=x/100:2}² = {=500*k*x*x/10000:1} J. Sie ist gleich der beim Stoß verlorenen kinetischen Energie."),
          w("2. adım (momentum + enerji): en büyük sıkışmada V = m₁·u / (m₁ + m₂); kayıp ½·m₁·u² − ½·(m₁ + m₂)·V² = ½·u²·m₁·m₂ / (m₁ + m₂) = E → u = √(2E·(m₁ + m₂) / (m₁·m₂)) = {=U:2} m/s.", "Step 2 (momentum + energy): at maximum compression V = m₁·u / (m₁ + m₂); the loss ½·m₁·u² − ½·(m₁ + m₂)·V² = ½·u²·m₁·m₂ / (m₁ + m₂) = E → u = √(2E·(m₁ + m₂) / (m₁·m₂)) = {=U:2} m/s.", "Schritt 2 (Impuls + Energie): bei größter Stauchung V = m₁·u / (m₁ + m₂); der Verlust ½·m₁·u² − ½·(m₁ + m₂)·V² = ½·u²·m₁·m₂ / (m₁ + m₂) = E → u = √(2E·(m₁ + m₂) / (m₁·m₂)) = {=U:2} m/s.")]),
      },
      { // k4 hava masasında yaylı disk: yay tamamen açıldıktan sonra (esnek) B diskinin hızı
        vars: { m1: { values: [0.1, 0.15, 0.2, 0.3] }, m2: { values: [0.1, 0.2, 0.25, 0.3, 0.4] }, u: { values: [1, 1.5, 2, 2.5, 3] } },
        where: ["m1 != m2", ex("2 * m1 * u / (m1 + m2)", 2)],
        answer: "2 * m1 * u / (m1 + m2)", decimals: 2, unit: "m/s",
        distractors: ["m1 * u / (m1 + m2)", "u", "m1 * u / m2", "2 * m1 * u / m2"],
        figure: ysFig("disk"),
        text: X((w) => w("Sürtünmesiz bir hava masasında durgun duran {m2} kg kütleli B diskinin kenarına hafif bir yay tutturulmuştur. {m1} kg kütleli A diski {u} m/s hızla merkezden gelip yaya çarpıyor; yay önce sıkışıyor, sonra tamamen açılıyor ve diskler ayrılıyor. Yayın enerjisi tamamen geri verildiğine göre ayrıldıktan sonra B diskinin hızı kaç m/s'dir?",
          "A light spring is attached to the edge of puck B (mass {m2} kg), which is at rest on a frictionless air table. Puck A (mass {m1} kg) approaches head-on at {u} m/s and hits the spring; the spring is compressed, then extends fully, and the pucks separate. All the spring energy is given back. What is the speed of puck B after separation, in m/s?",
          "Am Rand des auf einem reibungsfreien Lufttisch ruhenden Pucks B (Masse {m2} kg) ist eine leichte Feder befestigt. Puck A (Masse {m1} kg) kommt zentral mit {u} m/s und trifft auf die Feder; die Feder wird zusammengedrückt, entspannt sich dann vollständig, und die Pucks trennen sich. Die Federenergie wird vollständig zurückgegeben. Wie groß ist die Geschwindigkeit von Puck B nach der Trennung, in m/s?")),
        steps: X((w) => [
          w("1. adım (momentum): m₁·u = m₁·v₁ + m₂·v₂. Yay sıkışırken B hızlanır; en büyük sıkışmada ortak hız {=m1*u/(m1+m2):3} m/s'dir, ama yay açıldıkça B hızlanmaya devam eder.", "Step 1 (momentum): m₁·u = m₁·v₁ + m₂·v₂. While the spring is compressed B speeds up; at maximum compression the common speed is {=m1*u/(m1+m2):3} m/s, but B keeps speeding up as the spring extends.", "Schritt 1 (Impuls): m₁·u = m₁·v₁ + m₂·v₂. Während die Feder gestaucht wird, wird B schneller; bei größter Stauchung ist die gemeinsame Geschwindigkeit {=m1*u/(m1+m2):3} m/s, doch B wird beim Entspannen weiter beschleunigt."),
          w("2. adım (kinetik enerji korunur, esnek): ½·m₁·u² = ½·m₁·v₁² + ½·m₂·v₂². İki denklemden v₂ = 2·m₁·u / (m₁ + m₂) = 2·{m1}·{u} / {=m1+m2:2} = {=2*m1*u/(m1+m2):2} m/s.", "Step 2 (kinetic energy conserved, elastic): ½·m₁·u² = ½·m₁·v₁² + ½·m₂·v₂². From the two equations v₂ = 2·m₁·u / (m₁ + m₂) = 2·{m1}·{u} / {=m1+m2:2} = {=2*m1*u/(m1+m2):2} m/s.", "Schritt 2 (kinetische Energie bleibt erhalten, elastisch): ½·m₁·u² = ½·m₁·v₁² + ½·m₂·v₂². Aus beiden Gleichungen v₂ = 2·m₁·u / (m₁ + m₂) = 2·{m1}·{u} / {=m1+m2:2} = {=2*m1*u/(m1+m2):2} m/s.")]),
      },
      { // k5 birbirine doğru gelen çarpışan otolar, lastik tampon → en büyük sıkışma (cm)
        vars: { m1: { values: [150, 180, 200] }, v1: { values: [1.5, 2, 2.5] }, m2: { values: [160, 220, 250] }, v2: { values: [1, 1.5] }, kk: { values: [40, 50, 60, 80] }, V: "(m1 * v1 - m2 * v2) / (m1 + m2)", E: "0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2 - 0.5 * (m1 + m2) * V * V", X5: "100 * sqrt(2 * E / (1000 * kk))" },
        where: [nh("X5", 1), "abs(V) >= 0.01"],
        answer: "X5", decimals: 1, unit: "cm",
        distractors: ["100 * sqrt((m1 * v1 * v1 + m2 * v2 * v2) / (1000 * kk))", "100 * sqrt(m1 * m2 * (v1 - v2) * (v1 - v2) / ((m1 + m2) * 1000 * kk))", "100 * sqrt(E / (1000 * kk))", "100 * sqrt(m1 * v1 * v1 / (1000 * kk))"],
        figure: ysFig("oto"),
        text: X((w) => w("Lunaparkta, sürücüsüyle birlikte {m1} kg olan 1 numaralı çarpışan oto {v1} m/s hızla sağa, sürücüsüyle birlikte {m2} kg olan 2 numaralı oto {v2} m/s hızla sola giderek kafa kafaya çarpışıyor. 2 numaralı otonun ön tamponu, yay sabiti {kk} kN/m olan bir yay gibi davranıyor. Çarpışmada tampon en fazla kaç cm sıkışır? (Sürtünmeler önemsizdir.)",
          "At a fairground, bumper car 1 (with driver, {m1} kg) moving to the right at {v1} m/s and bumper car 2 (with driver, {m2} kg) moving to the left at {v2} m/s collide head-on. The front bumper of car 2 behaves like a spring of spring constant {kk} kN/m. What is the maximum compression of the bumper in the collision, in cm? (Friction is negligible.)",
          "Auf dem Rummelplatz stoßen Autoscooter 1 (mit Fahrer {m1} kg, {v1} m/s nach rechts) und Autoscooter 2 (mit Fahrer {m2} kg, {v2} m/s nach links) frontal zusammen. Der vordere Puffer von Scooter 2 verhält sich wie eine Feder mit der Federkonstante {kk} kN/m. Wie viele cm wird der Puffer beim Stoß höchstens zusammengedrückt? (Reibung ist vernachlässigbar.)")),
        steps: X((w) => [
          w("1. adım (ortak hız, sağ +): m₁·v₁ − m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} − {=m2*v2}) / {=m1+m2} = {=V:3} m/s.", "Step 1 (common speed, right +): m₁·v₁ − m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} − {=m2*v2}) / {=m1+m2} = {=V:3} m/s.", "Schritt 1 (gemeinsame Geschwindigkeit, rechts +): m₁·v₁ − m₂·v₂ = (m₁ + m₂)·V → V = ({=m1*v1} − {=m2*v2}) / {=m1+m2} = {=V:3} m/s."),
          w("2. adım (enerji): ½·k·x² = (½·m₁·v₁² + ½·m₂·v₂²) − ½·(m₁ + m₂)·V² = {=E:1} J → x = √(2·{=E:1} / {=1000*kk}) = {=X5/100:3} m = {=X5:1} cm.", "Step 2 (energy): ½·k·x² = (½·m₁·v₁² + ½·m₂·v₂²) − ½·(m₁ + m₂)·V² = {=E:1} J → x = √(2·{=E:1} / {=1000*kk}) = {=X5/100:3} m = {=X5:1} cm.", "Schritt 2 (Energie): ½·k·x² = (½·m₁·v₁² + ½·m₂·v₂²) − ½·(m₁ + m₂)·V² = {=E:1} J → x = √(2·{=E:1} / {=1000*kk}) = {=X5/100:3} m = {=X5:1} cm.")]),
      },
    ],
  });
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
