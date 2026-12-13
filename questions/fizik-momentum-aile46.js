// FİZİK · momentum (12. sınıf Maarif, açık uçlu ×2) — K14 parti 43 (#92), aile46.
//   yazili-momentum-ayrilma  : iki parçalı sistemin ayrılması (itişme, geri tepme, yay, hareketli tekne, uzay modülü); momentumun korunumu, enerji artışı, ortalama kuvvet
//   yazili-momentum-itme-grafik : F–t grafiğinde (üçgen, dikdörtgen, yamuk, eğik) itme = alan; hız değişimi ve ortalama kuvvet
// Cevaplar kodla hesaplanır; tools/solvers-aile46.js momentumu ve itmeyi adım adım (sayısal integral) bağımsız doğrular.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : Math.abs(x * 100 - Math.round(x * 100)) < 1e-9 ? 2 : 3);

  // ================= 1) ayrılma =================
  const V2 = "(((m1 + m2) * vc - m1 * u1) / m2)";
  const DKE = "0.5 * m1 * u1 ^ 2 + 0.5 * m2 * " + V2 + " ^ 2 - 0.5 * (m1 + m2) * vc ^ 2";
  function ayrFig(f, v, a, b) {
    const s = f.svg(340, 224), ic = (n, x, y) => f.simgeBuyuk(n, x, y, 1.3);
    const yzs = [92, 196];
    s.add(f.text(10, 56, f.t({ tr: "Önce", en: "Before", de: "Vorher" }), { a: "start", cls: "b" }), f.text(10, 150, f.t({ tr: "Sonra", en: "After", de: "Nachher" }), { a: "start", cls: "b" }));
    s.add(f.line(14, 92, 326, 92, "thin"), f.line(14, 196, 326, 196, "thin"));
    // önce
    s.add(ic(a.n, 152, 74), ic(b.n, 198, 74));
    if (v.vc > 0) s.add(f.arrow(130, 38, 190, 38, "acc", 8), f.text(196, 38, "v_c = " + nf(f, v.vc) + " m/s", { a: "start", cls: "b", halo: true }));
    else s.add(f.text(175, 38, "v = 0", { cls: "mut", halo: true }));
    s.add(f.text(175, 16, a.m + " = " + nf(f, v.m1) + " " + a.u + ",  " + b.m + " = " + nf(f, v.m2) + " " + b.u, { cls: "mut", halo: true }));
    // sonra
    const x1 = 112, x2 = 238, sg = v.u1 < 0 ? -1 : 1;
    s.add(ic(a.n, x1, 178), ic(b.n, x2, 178));
    s.add(f.arrow(x1 - sg * 22, 138, x1 + sg * 22, 138, "acc", 8), f.text(x1, 124, "u₁ = " + (v.u1 < 0 ? "−" : "") + nf(f, Math.abs(v.u1)) + " m/s", { cls: "b", halo: true }));
    s.add(f.text(x2, 138, "v₂ = ?", { cls: "b", halo: true }), f.text(x1, 212, a.m + " = " + nf(f, v.m1) + " " + a.u, { cls: "mut", halo: true }), f.text(x2, 212, b.m + " = " + nf(f, v.m2) + " " + b.u, { cls: "mut", halo: true }));
    return s;
  }
  QB.add({
    id: "yazili-momentum-ayrilma", subject: "fizik", topic: "momentum", grade: 11, level: 2,
    aile: "aile46-momentum-ayrilma", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 3, unit: "m/s", answer: "abs(" + V2 + ")", decimals: 2,
        text: L3("Ayrılmadan sonra m₂ kütlesinin hızının büyüklüğünü bulunuz. (Sürtünme ve dış kuvvetler önemsizdir; sağ yön pozitiftir.)", "Find the magnitude of the velocity of mass m₂ after the separation. (Friction and external forces are negligible; right is positive.)", "Bestimme den Betrag der Geschwindigkeit der Masse m₂ nach der Trennung. (Reibung und äußere Kräfte sind vernachlässigbar; rechts ist positiv.)"),
        partial: [{ points: 1, text: L3("Momentumun korunumunu yazar: (m₁ + m₂)·v_c = m₁·u₁ + m₂·v₂.", "Writes momentum conservation: (m₁ + m₂)·v_c = m₁·u₁ + m₂·v₂.", "Schreibt die Impulserhaltung: (m₁ + m₂)·v_c = m₁·u₁ + m₂·v₂.") }, { points: 1, text: L3("Yönleri işaretle (sağ +) yazar.", "Writes the directions with signs (right +).", "Schreibt die Richtungen mit Vorzeichen (rechts +).") }],
        solution: L3("(m₁ + m₂)·v_c = m₁·u₁ + m₂·v₂ → v₂ = [({=m1+m2:3} · {vc}) − ({m1} · ({u1}))] / {m2} = {=" + V2 + ":3} m/s (sağ +). Büyüklük: {=abs(" + V2 + "):2} m/s.", "(m₁ + m₂)·v_c = m₁·u₁ + m₂·v₂ → v₂ = [({=m1+m2:3} · {vc}) − ({m1} · ({u1}))] / {m2} = {=" + V2 + ":3} m/s (right +). Magnitude: {=abs(" + V2 + "):2} m/s.", "(m₁ + m₂)·v_c = m₁·u₁ + m₂·v₂ → v₂ = [({=m1+m2:3} · {vc}) − ({m1} · ({u1}))] / {m2} = {=" + V2 + ":3} m/s (rechts +). Betrag: {=abs(" + V2 + "):2} m/s.") },
      { kind: "number", points: 3, unit: "J", answer: DKE, decimals: 2,
        text: L3("Ayrılma sırasında sistemin kinetik enerjisindeki artışı (sonraki − önceki) bulunuz.", "Find the increase in the kinetic energy of the system during the separation (after − before).", "Bestimme die Zunahme der kinetischen Energie des Systems bei der Trennung (nachher − vorher)."),
        partial: [{ points: 1, text: L3("Önceki toplam kinetik enerjiyi hesaplar: ½(m₁ + m₂)v_c².", "Computes the initial total kinetic energy: ½(m₁ + m₂)v_c².", "Berechnet die anfängliche gesamte kinetische Energie: ½(m₁ + m₂)v_c².") }, { points: 1, text: L3("Sonraki kinetik enerjiyi iki parçanın toplamı olarak hesaplar (v₂ değerini kullanır).", "Computes the final kinetic energy as the sum of the two parts (using v₂).", "Berechnet die kinetische Energie nachher als Summe beider Teile (mit v₂).") }],
        solution: L3("E_sonra = ½·{m1}·{u1}² + ½·{m2}·{=abs(" + V2 + "):3}² = {=0.5*m1*u1^2+0.5*m2*" + V2 + "^2:2} J; E_önce = ½·{=m1+m2:3}·{vc}² = {=0.5*(m1+m2)*vc^2:2} J; ΔE = {=" + DKE + ":2} J.", "E_after = ½·{m1}·{u1}² + ½·{m2}·{=abs(" + V2 + "):3}² = {=0.5*m1*u1^2+0.5*m2*" + V2 + "^2:2} J; E_before = ½·{=m1+m2:3}·{vc}² = {=0.5*(m1+m2)*vc^2:2} J; ΔE = {=" + DKE + ":2} J.", "E_nachher = ½·{m1}·{u1}² + ½·{m2}·{=abs(" + V2 + "):3}² = {=0.5*m1*u1^2+0.5*m2*" + V2 + "^2:2} J; E_vorher = ½·{=m1+m2:3}·{vc}² = {=0.5*(m1+m2)*vc^2:2} J; ΔE = {=" + DKE + ":2} J.") },
      { kind: "number", points: 3, unit: "N", answer: "abs(m1 * (u1 - vc)) / dt", decimals: 2,
        text: L3("Ayrılma {dt} s sürdüğüne göre, m₁ kütlesine etki eden ortalama kuvvetin büyüklüğünü bulunuz.", "If the separation takes {dt} s, find the magnitude of the average force acting on mass m₁.", "Dauert die Trennung {dt} s, bestimme den Betrag der mittleren Kraft auf die Masse m₁."),
        partial: [{ points: 1, text: L3("İtmeyi momentum değişimi olarak yazar: J = m₁·(u₁ − v_c).", "Writes the impulse as the momentum change: J = m₁·(u₁ − v_c).", "Schreibt den Impuls als Impulsänderung: J = m₁·(u₁ − v_c).") }, { points: 1, text: L3("F = J / Δt bağıntısını kullanır.", "Uses F = J / Δt.", "Verwendet F = J / Δt.") }],
        solution: L3("J = m₁·(u₁ − v_c) = {m1}·({u1} − {vc}) = {=m1*(u1-vc):3} N·s; F_ort = |J| / Δt = {=abs(m1*(u1-vc)):3} / {dt} = {=abs(m1*(u1-vc))/dt:2} N", "J = m₁·(u₁ − v_c) = {m1}·({u1} − {vc}) = {=m1*(u1-vc):3} N·s; F_avg = |J| / Δt = {=abs(m1*(u1-vc)):3} / {dt} = {=abs(m1*(u1-vc))/dt:2} N", "J = m₁·(u₁ − v_c) = {m1}·({u1} − {vc}) = {=m1*(u1-vc):3} N·s; F_mittel = |J| / Δt = {=abs(m1*(u1-vc)):3} / {dt} = {=abs(m1*(u1-vc))/dt:2} N") },
      { kind: "text",
        text: L3("Ayrılma sırasında iç kuvvetler etkisine rağmen sistemin momentumu neden korunur, ama kinetik enerji neden artar? Kendi sonuçlarınızı kullanarak açıklayınız.", "Why is the momentum of the system conserved during the separation despite the internal forces, while the kinetic energy increases? Explain using your own results.", "Warum bleibt der Impuls des Systems bei der Trennung trotz der inneren Kräfte erhalten, während die kinetische Energie zunimmt? Erkläre mit deinen eigenen Ergebnissen."),
        model: L3("İç kuvvetler etki–tepki çifti olduğundan büyüklükleri eşit, yönleri zıttır ve aynı süre etkir; iki parçanın momentum değişimleri toplamı sıfırdır, dış kuvvet yoksa toplam momentum sabit kalır. Kinetik enerji ise iç kuvvetin yaptığı işle (yayın/itme kasının/yakıtın depolanmış enerjisi) artar: bu soruda ΔE = {=" + DKE + ":2} J. Enerji bir yerden dönüşerek gelir (yay, kas, kimyasal ya da barut enerjisi); momentum ise vektörel ve iki parça zıt yönlerde olduğundan toplamda artmaz.", "The internal forces are an action–reaction pair, equal in magnitude, opposite in direction and acting for the same time; the momentum changes of the two parts add up to zero, so with no external force the total momentum stays constant. The kinetic energy, however, increases through the work done by the internal force (stored energy of the spring, muscles or fuel): here ΔE = {=" + DKE + ":2} J. The energy is converted from another form (spring, muscle, chemical or gunpowder energy); momentum is a vector and the two parts move in opposite directions, so the total does not increase.", "Die inneren Kräfte sind ein Kräftepaar (actio–reactio) mit gleichem Betrag, entgegengesetzter Richtung und gleicher Wirkdauer; die Impulsänderungen der beiden Teile summieren sich zu null, bei fehlender äußerer Kraft bleibt der Gesamtimpuls konstant. Die kinetische Energie wächst dagegen durch die Arbeit der inneren Kraft (gespeicherte Energie von Feder, Muskeln oder Treibstoff): hier ΔE = {=" + DKE + ":2} J. Die Energie wird aus einer anderen Form umgewandelt (Feder-, Muskel-, chemische oder Pulverenergie); der Impuls ist ein Vektor und die beiden Teile bewegen sich entgegengesetzt, daher nimmt die Summe nicht zu."),
        rubric: [
          { points: 1, text: L3("İç kuvvetlerin etki–tepki çifti olduğunu, momentum değişimlerinin toplamının sıfır olduğunu söyler.", "States that the internal forces are an action–reaction pair and the momentum changes sum to zero.", "Nennt, dass die inneren Kräfte ein Kräftepaar sind und die Impulsänderungen sich zu null summieren.") },
          { points: 1, text: L3("Kinetik enerji artışının kaynağını (yay/kas/kimyasal enerji; iç kuvvetin işi) belirtir.", "Names the source of the kinetic energy increase (spring, muscle or chemical energy; work of the internal force).", "Nennt die Quelle der Zunahme der kinetischen Energie (Feder-, Muskel- bzw. chemische Energie; Arbeit der inneren Kraft).") },
          { points: 1, text: L3("Kendi hesabıyla (ΔE değeriyle) ilişkilendirir.", "Relates it to his/her own calculation (the value of ΔE).", "Bezieht es auf die eigene Rechnung (Wert von ΔE).") },
        ] },
    ],
    scenarios: [
      { // k1 buzda iki patenci
        vars: { m1: { values: [40, 45, 50] }, m2: { values: [60, 65, 70] }, vc: 0, v1: { values: [2, 3] }, u1: "0 - v1", dt: { values: [0.4, 0.5] } },
        figure: (v, f) => ayrFig(f, v, { n: "person", m: "m₁", u: "kg" }, { n: "person", m: "m₂", u: "kg" }),
        text: X((w) => w("Sürtünmesiz buz pistinde birbirine yaslanarak duran iki patenciden kütlesi {m1} kg olan (soldaki), diğerini iterek ayrılıyor ve sola doğru {v1} m/s hızla gidiyor. Diğer patencinin kütlesi {m2} kg'dır. Sağ yönü pozitif alarak aşağıdaki soruları cevaplayınız.", "Two skaters stand leaning on each other on a frictionless ice rink. The one of mass {m1} kg (on the left) pushes off and moves to the left at {v1} m/s. The other skater has mass {m2} kg. Taking right as positive, answer the following questions.", "Zwei Schlittschuhläufer stehen aneinander gelehnt auf reibungsfreiem Eis. Der mit der Masse {m1} kg (links) stößt sich ab und gleitet mit {v1} m/s nach links. Der andere hat die Masse {m2} kg. Beantworte die folgenden Fragen mit rechts als positiver Richtung."))
      },
      { // k2 tüfek geri tepmesi
        vars: { m1: { values: [0.008, 0.01, 0.012] }, m2: { values: [3.5, 4, 4.5] }, vc: 0, u1: { values: [350, 400] }, dt: { values: [0.004, 0.005] } },
        figure: (v, f) => ayrFig(f, v, { n: "ball", m: "m₁", u: "kg" }, { n: "rifle", m: "m₂", u: "kg" }),
        text: X((w) => w("Serbest asılı, durmakta olan {m2} kg kütleli bir tüfekten {m1} kg kütleli bir mermi yatay doğrultuda ve sağa doğru {u1} m/s hızla çıkıyor (tüfek ve merminin ayrılması {dt} s sürüyor). Sağ yönü pozitif alarak aşağıdaki soruları cevaplayınız. (m₁: mermi, m₂: tüfek)", "A bullet of mass {m1} kg leaves a freely suspended rifle of mass {m2} kg, initially at rest, horizontally to the right at {u1} m/s (the separation of rifle and bullet lasts {dt} s). Taking right as positive, answer the following questions. (m₁: bullet, m₂: rifle)", "Aus einem frei aufgehängten, anfangs ruhenden Gewehr der Masse {m2} kg verlässt eine Kugel der Masse {m1} kg waagerecht nach rechts mit {u1} m/s (die Trennung von Gewehr und Kugel dauert {dt} s). Beantworte die folgenden Fragen mit rechts als positiver Richtung. (m₁: Kugel, m₂: Gewehr)"))
      },
      { // k3 yayla ayrılan iki laboratuvar arabası
        vars: { m1: { values: [0.4, 0.5, 0.6] }, m2: { values: [0.8, 1, 1.2] }, vc: 0, v1: { values: [0.6, 0.9] }, u1: "0 - v1", dt: { values: [0.1, 0.2] } },
        figure: (v, f) => ayrFig(f, v, { n: "cart", m: "m₁", u: "kg" }, { n: "cart", m: "m₂", u: "kg" }),
        text: X((w) => w("Sürtünmesi önemsiz yatay bir rayda, aralarında sıkıştırılmış hafif bir yay bulunan iki deney arabası (soldaki {m1} kg, sağdaki {m2} kg) bir ip ile bağlı, durmaktadır. İp kesilince yay açılır ({dt} s sürer) ve soldaki araba sola doğru {v1} m/s hızla ayrılır. Sağ yönü pozitif alarak aşağıdaki soruları cevaplayınız.", "On a nearly frictionless horizontal track two dynamics carts (left {m1} kg, right {m2} kg) with a compressed light spring between them are held at rest by a string. When the string is cut the spring expands (taking {dt} s) and the left cart moves away to the left at {v1} m/s. Taking right as positive, answer the following questions.", "Auf einer fast reibungsfreien waagerechten Schiene werden zwei Experimentierwagen (links {m1} kg, rechts {m2} kg) mit einer gespannten leichten Feder dazwischen durch einen Faden in Ruhe gehalten. Wird der Faden durchtrennt, entspannt sich die Feder ({dt} s) und der linke Wagen bewegt sich mit {v1} m/s nach links weg. Beantworte die folgenden Fragen mit rechts als positiver Richtung."))
      },
      { // k4 hareketli sandaldan öne atlama
        vars: { m1: { values: [50, 60, 70] }, m2: { values: [90, 100, 120] }, vc: { values: [1, 2] }, rel: { values: [3, 4] }, u1: "vc + rel", dt: { values: [0.4, 0.5] } },
        figure: (v, f) => ayrFig(f, v, { n: "person", m: "m₁", u: "kg" }, { n: "boat", m: "m₂", u: "kg" }),
        text: X((w) => w("Göldeki durgun suda, {m1} kg kütleli bir çocuk ve bindiği {m2} kg'lık sandal birlikte {vc} m/s hızla sağa doğru ilerliyor. Çocuk sandalın ucundan ileri doğru atlıyor; atlayış {dt} s sürüyor ve çocuk atlayıştan sonra suya göre {u1} m/s hızla sağa doğru gidiyor. Sudaki sürtünmeyi önemsemeden sağ yönü pozitif alarak aşağıdaki soruları cevaplayınız.", "On calm lake water a child of mass {m1} kg and the {m2} kg boat he or she rides in move together to the right at {vc} m/s. The child jumps forward off the end of the boat; the jump lasts {dt} s and after it the child moves to the right at {u1} m/s relative to the water. Ignoring friction with the water and taking right as positive, answer the following questions.", "Auf ruhigem Seewasser fahren ein Kind der Masse {m1} kg und das {m2} kg schwere Boot, in dem es sitzt, gemeinsam mit {vc} m/s nach rechts. Das Kind springt vorn vom Boot nach vorn; der Sprung dauert {dt} s, und danach bewegt sich das Kind relativ zum Wasser mit {u1} m/s nach rechts. Beantworte die folgenden Fragen ohne Reibung im Wasser und mit rechts als positiver Richtung."))
      },
      { // k5 uzayda hareketli iki modülün ayrılması
        vars: { m1: { values: [150, 200, 250] }, m2: { values: [600, 800, 1000] }, vc: { values: [0.4, 0.5] }, rel: { values: [0.1, 0.2] }, u1: "vc - rel", dt: { values: [1.5, 2] } },
        figure: (v, f) => ayrFig(f, v, { n: "crate", m: "m₁", u: "kg" }, { n: "robot", m: "m₂", u: "kg" }),
        text: X((w) => w("Uzayda yörüngeye göre sağa doğru {vc} m/s ile birlikte giden iki modülden küçük olan (soldaki, {m1} kg) ve büyük olan (sağdaki, {m2} kg), bağlantı yayı serbest bırakılınca {dt} s içinde ayrılıyor; küçük modül ayrılmadan sonra yörüngeye göre {u1} m/s hızla sağa doğru hareket ediyor. Sağ yönü pozitif alarak aşağıdaki soruları cevaplayınız.", "Two modules, the smaller (left, {m1} kg) and the larger (right, {m2} kg), travel together at {vc} m/s to the right relative to the orbit. When their connecting spring is released they separate within {dt} s; afterwards the small module moves to the right at {u1} m/s relative to the orbit. Taking right as positive, answer the following questions.", "Zwei Module, das kleinere (links, {m1} kg) und das größere (rechts, {m2} kg), fliegen gemeinsam mit {vc} m/s nach rechts relativ zur Bahn. Wird ihre Verbindungsfeder gelöst, trennen sie sich innerhalb von {dt} s; danach bewegt sich das kleine Modul relativ zur Bahn mit {u1} m/s nach rechts. Beantworte die folgenden Fragen mit rechts als positiver Richtung."))
      },
    ],
  });

  // ================= 2) F–t grafiği =================
  const J = "F * (t1 / 2 + t2 + t3 / 2) / 1000";            // N·s (t ms)
  const VS = "abs(v0 + sg * " + J + " / m)";
  function ftFig(f, v, ic) {
    const s = f.svg(340, 206), x0 = 52, y0 = 158, W = 250, H = 90, T = v.t1 + v.t2 + v.t3, k = W / T;
    const xs = [x0, x0 + k * v.t1, x0 + k * (v.t1 + v.t2), x0 + W];
    s.add(f.arrow(x0, y0, x0 + W + 28, y0, "ln", 8), f.arrow(x0, y0, x0, y0 - H - 24, "ln", 8), f.text(x0 + W + 28, y0 + 32, "t (ms)", { a: "end", cls: "mut", halo: true }), f.text(x0 + 4, y0 - H - 28, "F (N)", { a: "start", cls: "mut" }));
    const top = y0 - H, Y = (g) => (g ? top : y0), P = [[x0, y0]];
    if (v.t1 === 0) P.push([x0, top]); else P.push([xs[1], top]);
    if (v.t2 > 0) P.push([xs[2], top]);
    if (v.t3 === 0) P.push([xs[3], top]);
    P.push([xs[3], y0]);
    s.add(f.polyline(P, "plot"));
    if (ic) s.add(f.simgeBuyuk(ic.n, 296, 30, 1.2), ic.wall ? f.line(322, 14, 322, 50, "ln thick") : "", ic.yer ? f.line(274, 46, 318, 46, "thin") : "");
    s.add(f.dashed(x0, top, x0 + k * v.t1 + 0.1, top), f.text(x0 - 6, top, nf(f, v.F), { a: "end", halo: true }));
    const mk = (x, t) => s.add(f.line(x, y0 - 3, x, y0 + 3), f.text(x, y0 + 14, nf(f, t), { cls: "mut", halo: true }));
    let acc = 0; [v.t1, v.t2, v.t3].forEach((t) => { acc += t; if (t > 0) mk(x0 + k * acc, acc); });
    return s;
  }
  QB.add({
    id: "yazili-momentum-itme-grafik", subject: "fizik", topic: "momentum", grade: 11, level: 2,
    aile: "aile46-momentum-itme", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 3, unit: "N·s", answer: J, decimals: 2,
        text: L3("Kuvvet–zaman grafiğinden cisme verilen itmenin büyüklüğünü bulunuz. (Grafikteki zamanlar ms'dir.)", "Find the magnitude of the impulse given to the object from the force–time graph. (Times in the graph are in ms.)", "Bestimme den Betrag des Impulses, den der Körper aus dem Kraft-Zeit-Diagramm erhält. (Die Zeiten im Diagramm sind in ms.)"),
        partial: [{ points: 1, text: L3("İtmenin F–t grafiğinin altındaki alan olduğunu belirtir.", "States that the impulse is the area under the F–t graph.", "Nennt, dass der Impuls die Fläche unter dem F-t-Diagramm ist.") }, { points: 1, text: L3("Şeklin alanını doğru hesaplar (üçgen, dikdörtgen ya da yamuk) ve ms → s dönüşümünü yapar.", "Computes the area of the shape correctly (triangle, rectangle or trapezoid) and converts ms → s.", "Berechnet die Fläche der Figur richtig (Dreieck, Rechteck oder Trapez) und rechnet ms → s um.") }],
        solution: L3("J = alan = F_maks · (t₁/2 + t₂ + t₃/2) = {F} · ({=t1/2:2} + {t2} + {=t3/2:2}) ms = {F} · {=t1/2+t2+t3/2:2} ms = {=" + J + ":2} N·s", "J = area = F_max · (t₁/2 + t₂ + t₃/2) = {F} · ({=t1/2:2} + {t2} + {=t3/2:2}) ms = {F} · {=t1/2+t2+t3/2:2} ms = {=" + J + ":2} N·s", "J = Fläche = F_max · (t₁/2 + t₂ + t₃/2) = {F} · ({=t1/2:2} + {t2} + {=t3/2:2}) ms = {F} · {=t1/2+t2+t3/2:2} ms = {=" + J + ":2} N·s") },
      { kind: "number", points: 3, unit: "m/s", answer: VS, decimals: 2,
        text: L3("Kuvvet uygulandıktan sonra cismin hızının büyüklüğünü bulunuz. (Kuvvet, başlangıç hızına göre belirtilen yöndedir; diğer kuvvetler önemsizdir.)", "Find the magnitude of the object's velocity after the force has acted. (The force acts in the stated direction relative to the initial velocity; other forces are negligible.)", "Bestimme den Betrag der Geschwindigkeit des Körpers nach der Krafteinwirkung. (Die Kraft wirkt in der angegebenen Richtung relativ zur Anfangsgeschwindigkeit; andere Kräfte sind vernachlässigbar.)"),
        partial: [{ points: 1, text: L3("İtme–momentum bağıntısını yazar: J = m·(v − v₀).", "Writes the impulse–momentum relation: J = m·(v − v₀).", "Schreibt die Impuls-Impulsänderungs-Beziehung: J = m·(v − v₀).") }, { points: 1, text: L3("Kuvvetin yönüne göre işareti doğru koyar.", "Uses the correct sign according to the direction of the force.", "Setzt das Vorzeichen entsprechend der Kraftrichtung richtig.") }],
        solution: L3("J = m·(v − v₀) → v = v₀ + (±J) / m = {=v0:2} + ({=sg:0} · {=" + J + ":2}) / {m} = {=v0+sg*" + J + "/m:2} m/s (v₀ yönü +). Büyüklük: {=" + VS + ":2} m/s.", "J = m·(v − v₀) → v = v₀ + (±J) / m = {=v0:2} + ({=sg:0} · {=" + J + ":2}) / {m} = {=v0+sg*" + J + "/m:2} m/s (direction of v₀ is +). Magnitude: {=" + VS + ":2} m/s.", "J = m·(v − v₀) → v = v₀ + (±J) / m = {=v0:2} + ({=sg:0} · {=" + J + ":2}) / {m} = {=v0+sg*" + J + "/m:2} m/s (Richtung von v₀ ist +). Betrag: {=" + VS + ":2} m/s.") },
      { kind: "number", points: 2, unit: "N", answer: J + " / ((t1 + t2 + t3) / 1000)", decimals: 2,
        text: L3("Kuvvetin etki süresi boyunca ortalama kuvvetin büyüklüğünü bulunuz.", "Find the magnitude of the average force over the duration of the interaction.", "Bestimme den Betrag der mittleren Kraft über die Dauer der Wechselwirkung."),
        partial: [{ points: 1, text: L3("F_ort = J / Δt bağıntısını kullanır (Δt = toplam süre).", "Uses F_avg = J / Δt (Δt = total duration).", "Verwendet F_mittel = J / Δt (Δt = Gesamtdauer).") }],
        solution: L3("Δt = {=t1+t2+t3:2} ms; F_ort = J / Δt = {=" + J + ":2} / {=(t1+t2+t3)/1000:4} = {=" + J + "/((t1+t2+t3)/1000):2} N", "Δt = {=t1+t2+t3:2} ms; F_avg = J / Δt = {=" + J + ":2} / {=(t1+t2+t3)/1000:4} = {=" + J + "/((t1+t2+t3)/1000):2} N", "Δt = {=t1+t2+t3:2} ms; F_mittel = J / Δt = {=" + J + ":2} / {=(t1+t2+t3)/1000:4} = {=" + J + "/((t1+t2+t3)/1000):2} N") },
      { kind: "text",
        text: L3("Ortalama kuvvet neden tepe değer {F} N'dan küçüktür? Aynı itmeyi daha uzun sürede vermek (ör. yumuşak bir yüzeyle) ortalama kuvveti nasıl değiştirir? Kendi sonucunuzla açıklayınız.", "Why is the average force smaller than the peak value of {F} N? How does giving the same impulse over a longer time (e.g. with a soft surface) change the average force? Explain with your own result.", "Warum ist die mittlere Kraft kleiner als der Spitzenwert {F} N? Wie ändert sich die mittlere Kraft, wenn derselbe Impuls über eine längere Zeit übertragen wird (z. B. durch eine weiche Unterlage)? Erkläre mit deinem eigenen Ergebnis."),
        model: L3("Kuvvet etki süresinin yalnızca bir bölümünde tepe değerdedir (başta ve sonda daha küçüktür), bu yüzden alan, F_maks·Δt dikdörtgeninden küçüktür: F_ort = J/Δt = {=" + J + "/((t1+t2+t3)/1000):2} N < {F} N. Aynı itme (J = F_ort·Δt sabit) için süre uzarsa ortalama kuvvet küçülür: örneğin süre iki katına çıkarsa F_ort yarıya iner ({=" + J + "/(2*(t1+t2+t3)/1000):2} N). Hava yastığı, eldiven ve köpük bu nedenle zararı azaltır.", "The force is at its peak only during part of the interaction (smaller at the beginning and the end), so the area is smaller than the rectangle F_max·Δt: F_avg = J/Δt = {=" + J + "/((t1+t2+t3)/1000):2} N < {F} N. For the same impulse (J = F_avg·Δt fixed), a longer time reduces the average force: if the time doubles, F_avg halves ({=" + J + "/(2*(t1+t2+t3)/1000):2} N). Air bags, gloves and foam reduce harm for this reason.", "Die Kraft hat den Spitzenwert nur während eines Teils der Wechselwirkung (am Anfang und Ende kleiner), daher ist die Fläche kleiner als das Rechteck F_max·Δt: F_mittel = J/Δt = {=" + J + "/((t1+t2+t3)/1000):2} N < {F} N. Bei gleichem Impuls (J = F_mittel·Δt fest) verkleinert eine längere Zeit die mittlere Kraft: verdoppelt sich die Zeit, halbiert sich F_mittel ({=" + J + "/(2*(t1+t2+t3)/1000):2} N). Airbags, Handschuhe und Schaumstoff mindern deshalb den Schaden."),
        rubric: [
          { points: 1, text: L3("Kuvvetin tepe değerde yalnız kısa süre kaldığını / alanın dikdörtgenden küçük olduğunu belirtir.", "States that the force stays at the peak only briefly / the area is smaller than the rectangle.", "Nennt, dass die Kraft nur kurz am Spitzenwert bleibt / die Fläche kleiner als das Rechteck ist.") },
          { points: 1, text: L3("Aynı itmede F_ort·Δt sabit olduğundan süre uzayınca F_ort'un azaldığını söyler.", "Says that for the same impulse F_avg·Δt is constant, so a longer time lowers F_avg.", "Sagt, dass bei gleichem Impuls F_mittel·Δt konstant ist und eine längere Zeit F_mittel verringert.") },
          { points: 1, text: L3("Kendi sayısıyla örnekler (ör. süre iki katına çıkınca F_ort yarıya iner).", "Gives an example with his/her own number (e.g. F_avg halves when the time doubles).", "Gibt ein Beispiel mit der eigenen Zahl (z. B. F_mittel halbiert sich bei doppelter Zeit).") },
        ] },
    ],
    scenarios: [
      { // k1 futbol topuna vuruş: üçgen, durgun top
        vars: { F: { values: [1000, 1200, 1500] }, t1: { values: [4, 5] }, t2: 0, t3: { values: [4, 5] }, m: { values: [0.4, 0.43] }, v0: 0, sg: 1 },
        figure: (v, f) => ftFig(f, v, { n: "ball", yer: 1 }),
        text: X((w) => w("Durgun bir futbol topuna ({m} kg) vurulduğunda ayak topa temas süresince F–t grafiği şekildeki gibi (üçgen) olmaktadır; tepe değer {F} N'dır. Aşağıdaki soruları cevaplayınız.", "When a stationary football ({m} kg) is kicked, the F–t graph during contact between foot and ball is as shown (triangular); the peak value is {F} N. Answer the following questions.", "Wird ein ruhender Fußball ({m} kg) getreten, hat das F-t-Diagramm während des Kontakts von Fuß und Ball die abgebildete (dreieckige) Form; der Spitzenwert beträgt {F} N. Beantworte die folgenden Fragen."))
      },
      { // k2 model roket motoru: dikdörtgen
        vars: { F: { values: [15, 20, 30] }, t1: 0, t2: { values: [1500, 2000, 2500] }, t3: 0, m: { values: [1.5, 2] }, v0: 0, sg: 1 },
        figure: (v, f) => ftFig(f, v, { n: "cart" }),
        text: X((w) => w("Sürtünmesi önemsiz yatay bir rayda durmakta olan {m} kg kütleli bir model roketin motoru, şekildeki gibi sabit {F} N itme kuvveti uyguluyor (ms cinsinden süre). Aşağıdaki soruları cevaplayınız.", "A {m} kg model rocket at rest on a nearly frictionless horizontal rail has its motor apply a constant thrust of {F} N as in the figure (duration in ms). Answer the following questions.", "Ein {m} kg schweres Modellrakete ruht auf einer fast reibungsfreien waagerechten Schiene; ihr Motor übt wie abgebildet eine konstante Schubkraft von {F} N aus (Dauer in ms). Beantworte die folgenden Fragen."))
      },
      { // k3 çarpışma testi: yamuk
        vars: { F: { values: [30000, 40000, 50000] }, t1: { values: [20, 30] }, t2: { values: [40, 60] }, t3: { values: [20, 30] }, m: { values: [1000, 1200] }, v0: 0, sg: 1 },
        figure: (v, f) => ftFig(f, v, { n: "car", yer: 1 }),
        text: X((w) => w("Hareketsiz bir {m} kg kütleli deney arabasına hareketli bir engel çarpıyor; temas boyunca arabaya etki eden kuvvetin zamana göre grafiği (yamuk) şekildeki gibidir ve en büyük değeri {F} N'dır. Aşağıdaki soruları cevaplayınız.", "A moving barrier hits a stationary {m} kg test car; during contact the force on the car versus time (trapezoid) is as in the figure with a maximum of {F} N. Answer the following questions.", "Eine bewegte Barriere trifft ein ruhendes Testauto von {m} kg; während des Kontakts verläuft die Kraft auf das Auto über der Zeit (Trapez) wie abgebildet mit einem Maximum von {F} N. Beantworte die folgenden Fragen."))
      },
      { // k4 topu yakalama: kuvvet harekete zıt, eğik kenarlı
        vars: { F: { values: [250, 300] }, t1: { values: [6, 8] }, t2: 4, t3: { values: [8, 10] }, m: { values: [0.4, 0.45] }, v0: { values: [10, 12] }, sg: "0 - 1" },
        figure: (v, f) => ftFig(f, v, { n: "person" }),
        text: X((w) => w("Bir kaleci, {v0} m/s hızla gelen {m} kg kütleli bir topu yakalıyor. Eldivenin topa uyguladığı kuvvetin top hareketinin tersi yöndeki büyüklüğü zamana göre şekildeki gibi (yamuk) değişiyor. Aşağıdaki soruları cevaplayınız.", "A goalkeeper catches a {m} kg ball arriving at {v0} m/s. The magnitude of the force of the glove on the ball, directed opposite to the ball's motion, varies with time as in the figure (trapezoid). Answer the following questions.", "Ein Torwart fängt einen mit {v0} m/s ankommenden Ball der Masse {m} kg. Der Betrag der Kraft des Handschuhs auf den Ball, entgegen der Bewegung des Balls gerichtet, ändert sich mit der Zeit wie abgebildet (Trapez). Beantworte die folgenden Fragen."))
      },
      { // k5 duvardan sekme: hızlı yükselen, yavaş azalan
        vars: { F: { values: [800, 1000] }, t1: 1, t2: 0, t3: { values: [3, 4] }, m: { values: [0.05, 0.06] }, v0: { values: [20, 25] }, sg: "0 - 1" },
        figure: (v, f) => ftFig(f, v, { n: "ball", wall: 1 }),
        text: X((w) => w("Bir tenis topu ({m} kg), duvara dik doğrultuda {v0} m/s hızla çarpıyor. Duvarın topa uyguladığı kuvvet çok kısa sürede tepe değerine çıkıp daha yavaş azalıyor (şekildeki üçgen grafik; tepe {F} N). Kuvvet top hareketinin tersi yönündedir. Aşağıdaki soruları cevaplayınız.", "A tennis ball ({m} kg) hits a wall perpendicularly at {v0} m/s. The force of the wall on the ball rises to its peak very quickly and falls off more slowly (triangular graph in the figure; peak {F} N). The force is opposite to the ball's motion. Answer the following questions.", "Ein Tennisball ({m} kg) trifft mit {v0} m/s senkrecht auf eine Wand. Die Kraft der Wand auf den Ball steigt sehr schnell auf den Spitzenwert an und fällt langsamer ab (dreieckiges Diagramm in der Abbildung; Spitze {F} N). Die Kraft ist der Bewegung des Balls entgegengesetzt. Beantworte die folgenden Fragen."))
      },
    ],
  });
})();
