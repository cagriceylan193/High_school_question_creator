// FİZİK · tork (12. sınıf Maarif, eski program 11; açık uçlu ×4) — K14 parti 52 (#117), aile52.
//   yazili-tork-cikrik-kol-tamburu : kollu çıkrık (kuyu, iskele, olta makarası, sahne dekoru, laboratuvar); yük torku, kol kuvveti, tur sayısı, iş
// Cevaplar kodla hesaplanır; tools/solvers-aile52.js tork dengesini ve dönmeyi sayısal olarak benzeterek bağımsız doğrular.
(function () {
  "use strict";
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);

  // ================= 1) kollu çıkrık: tambur yarıçapı r, kol yarıçapı R =================
  {
    const { X, L3 } = QB.ORTAK;
    const TQ = "m * 10 * r", FF = "m * 10 * r / R", NN = "h / (2 * pi * r)";
    // Önden görünüş: tambur (r) + yatay kol (R) ölçekli; yük tamburun sol kenarından sarkar; F kolun ucunda aşağı
    function cikFig(f, v, tur) {
      const k = 100 / v.R, Rp = v.R * k, rp = Math.max(7, v.r * k), D = Math.max(0, rp - 14), cx = 150, cy = 70 + D, yb = 205 + D, xr = cx - rp;
      const s = f.svg(340, 225 + D);
      s.add(f.line(cx, cy, cx + 30, yb, "ln thick"), f.line(cx, cy, cx + 62, yb, "ln thick"), f.zemin("plain", cx + 14, cx + 80, yb));
      let yo, oh;
      if (tur === "kuyu") { s.add(f.rect(xr - 28, 172 + D, 56, 33, "obj"), f.line(xr - 28, 182 + D, xr + 28, 182 + D, "thin"), f.line(xr - 28, 193 + D, xr + 28, 193 + D, "thin"), f.zemin("plain", 10, cx + 14, yb)); yo = 124 + D; oh = 30; s.add(f.nesne("bucket", xr - 15, yo, 30, oh, "")); }
      if (tur === "iskele") { s.add(f.zemin("beton", 10, cx + 14, yb)); yo = 138 + D; oh = 34; s.add(f.nesne("bag", xr - 17, yo, 34, oh, "")); }
      if (tur === "olta") { s.add(f.rect(10, 186 + D, cx - 10, 19, "liq"), f.zemin("plain", cx, cx + 14, yb)); yo = 132 + D; oh = 36;
        s.add(f.path(`M${xr},${yo} Q${xr - 10},${yo + 16} ${xr},${yo + 30} Q${xr + 10},${yo + 16} ${xr},${yo}`, "obj"), f.poly([[xr, yo + 28], [xr - 8, yo + 38], [xr + 8, yo + 38]], "obj"), f.circle(xr, yo + 7, 1.5, "dot")); }
      if (tur === "dekor") { s.add(f.zemin("parke", 10, cx + 14, yb)); yo = 130 + D; oh = 40; s.add(f.line(xr, yo, xr - 24, yo + 8, "thin"), f.line(xr, yo, xr + 24, yo + 8, "thin"), f.rect(xr - 28, yo + 8, 56, oh - 8, "obj"), f.path(`M${xr - 24},${yo + 30} Q${xr - 12},${yo + 14} ${xr},${yo + 26} Q${xr + 12},${yo + 36} ${xr + 24},${yo + 18}`, "thin")); }
      if (tur === "lab") { s.add(f.zemin("plain", 10, cx + 14, yb)); yo = 150 + D; oh = 28; s.add(f.nesne("weight", xr - 13, yo, 26, oh, "")); }
      s.add(f.line(xr, cy, xr, yo), f.makara(cx, cy, rp), f.line(cx, cy, cx + Rp, cy, "ln thick"), f.circle(cx + Rp, cy, 4, "obj"), f.dot(cx, cy, 2.5),
        f.arrow(cx + Rp, cy + 8, cx + Rp, cy + 50, "ln", 7), f.text(cx + Rp + 8, cy + 36, "F = ?", { a: "start", cls: "b", halo: true }),
        f.dimH(xr, cx, cy - rp - 10, "r = " + nf(f, v.r) + " m", false, true), f.dimH(cx, cx + Rp, cy - rp - 36, "R = " + nf(f, v.R) + " m", false, true),
        f.text(xr - 32, yo + oh / 2 + 4, "m = " + nf(f, v.m) + " kg", { a: "end", cls: "mut", halo: true, size: 12 }));
      return s;
    }
    const PI = { tr: "(g = 10 m/s², π = 3,14)", en: "(g = 10 m/s², π = 3.14)", de: "(g = 10 m/s², π = 3,14)" };
    QB.add({
      id: "yazili-tork-cikrik-kol-tamburu", subject: "fizik", topic: "tork", grade: 11, level: 2,
      aile: "aile52-tork-cikrik", type: "yazili", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 3, unit: "N·m", answer: TQ, decimals: 2,
          text: L3("Asılı yükün ipteki gerilme kuvvetinin çıkrık eksenine göre torkunun büyüklüğünü bulunuz. " + PI.tr, "Find the magnitude of the torque about the axle of the winch due to the rope tension of the hanging load. " + PI.en, "Bestimme den Betrag des Drehmoments der Seilkraft der hängenden Last bezüglich der Achse der Winde. " + PI.de),
          partial: [{ points: 1, text: L3("Yük sabit hızla yükselirken ipteki gerilmenin m·g olduğunu yazar.", "Writes that the rope tension is m·g while the load rises at constant speed.", "Schreibt, dass die Seilkraft beim gleichförmigen Heben m·g ist.") }, { points: 1, text: L3("Kuvvet kolunu tambur yarıçapı r olarak alır: τ = m·g·r.", "Takes the lever arm as the drum radius r: τ = m·g·r.", "Nimmt als Hebelarm den Trommelradius r: τ = m·g·r.") }],
          solution: L3("τ = m·g·r = {m}·10·{r} = {=" + TQ + ":2} N·m", "τ = m·g·r = {m}·10·{r} = {=" + TQ + ":2} N·m", "τ = m·g·r = {m}·10·{r} = {=" + TQ + ":2} N·m") },
        { kind: "number", points: 3, unit: "N", answer: FF, decimals: 2,
          text: L3("Yükü sabit hızla yükseltmek için kolun ucuna, kola dik uygulanması gereken kuvvetin büyüklüğünü bulunuz. (Sürtünme önemsizdir.)", "Find the magnitude of the force that must be applied at the end of the handle, perpendicular to it, to raise the load at constant speed. (Friction is negligible.)", "Bestimme den Betrag der Kraft, die am Ende der Kurbel senkrecht zu ihr wirken muss, um die Last gleichförmig zu heben. (Reibung ist vernachlässigbar.)"),
          partial: [{ points: 1, text: L3("Eksene göre tork dengesini yazar: F·R = m·g·r.", "Writes torque balance about the axle: F·R = m·g·r.", "Schreibt das Drehmomentgleichgewicht um die Achse: F·R = m·g·r.") }],
          solution: L3("F·R = m·g·r → F = {=" + TQ + ":2} / {R} = {=" + FF + ":2} N", "F·R = m·g·r → F = {=" + TQ + ":2} / {R} = {=" + FF + ":2} N", "F·R = m·g·r → F = {=" + TQ + ":2} / {R} = {=" + FF + ":2} N") },
        { kind: "number", points: 3, unit: "", answer: NN, decimals: 1,
          text: L3("Yükü {h} m yükseltmek için kol kaç tur döndürülmelidir? (İp tamburun üzerine tek kat sarılır.)", "How many turns of the handle are needed to raise the load by {h} m? (The rope winds onto the drum in a single layer.)", "Wie viele Umdrehungen der Kurbel sind nötig, um die Last um {h} m zu heben? (Das Seil wickelt sich einlagig auf die Trommel.)"),
          partial: [{ points: 1, text: L3("Bir turda sarılan ip uzunluğunu 2·π·r olarak yazar.", "Writes the rope length wound per turn as 2·π·r.", "Schreibt die pro Umdrehung aufgewickelte Seillänge als 2·π·r.") }, { points: 1, text: L3("n = h / (2·π·r) ile hesaplar.", "Calculates n = h / (2·π·r).", "Berechnet n = h / (2·π·r).") }],
          solution: L3("Bir turda 2·π·r = {=2*pi*r:3} m ip sarılır; n = {h} / {=2*pi*r:3} = {=" + NN + ":1} tur", "Each turn winds 2·π·r = {=2*pi*r:3} m of rope; n = {h} / {=2*pi*r:3} = {=" + NN + ":1} turns", "Pro Umdrehung werden 2·π·r = {=2*pi*r:3} m Seil aufgewickelt; n = {h} / {=2*pi*r:3} = {=" + NN + ":1} Umdrehungen") },
        { kind: "text",
          text: L3("Kolu çeviren kişinin yaptığı işi, kendi bulduğunuz F ve tur sayısıyla hesaplayıp yükün kazandığı potansiyel enerjiyle karşılaştırınız. Çıkrık neyi kazandırır, neyi kazandırmaz? Açıklayınız.", "Calculate the work done by the person turning the handle, using your own F and number of turns, and compare it with the potential energy gained by the load. What does the winch gain for us, and what does it not? Explain.", "Berechne die Arbeit der Person an der Kurbel mit deinem eigenen F und deiner Umdrehungszahl und vergleiche sie mit der potenziellen Energie, die die Last gewinnt. Was bringt die Winde, und was bringt sie nicht? Erkläre."),
          model: L3("El, kolun ucunda bir turda 2·π·R yol alır: W = F·2·π·R·n = {=" + FF + ":2}·2·3,14·{R}·{=" + NN + ":1} ≈ {=m*10*h:0} J. Yükün potansiyel enerji artışı m·g·h = {m}·10·{h} = {=m*10*h:0} J; ikisi eşittir. Çıkrık kuvvetten kazandırır (F, m·g'nin r/R = {=r/R:2} katı), ama el aynı oranda daha uzun yol aldığı için işten kazandırmaz.", "In one turn the hand at the end of the handle moves 2·π·R: W = F·2·π·R·n = {=" + FF + ":2}·2·3.14·{R}·{=" + NN + ":1} ≈ {=m*10*h:0} J. The potential energy of the load increases by m·g·h = {m}·10·{h} = {=m*10*h:0} J; the two are equal. The winch gives a gain in force (F is r/R = {=r/R:2} times m·g), but because the hand moves a correspondingly longer distance, there is no gain in work.", "Bei einer Umdrehung legt die Hand am Kurbelende 2·π·R zurück: W = F·2·π·R·n = {=" + FF + ":2}·2·3,14·{R}·{=" + NN + ":1} ≈ {=m*10*h:0} J. Die potenzielle Energie der Last steigt um m·g·h = {m}·10·{h} = {=m*10*h:0} J; beide sind gleich. Die Winde bringt einen Kraftgewinn (F ist das r/R = {=r/R:2}-Fache von m·g), aber weil die Hand entsprechend mehr Weg zurücklegt, gibt es keinen Arbeitsgewinn."),
          rubric: [
            { points: 1, text: L3("Elin yolunu n·2·π·R alıp işi kendi sayılarıyla hesaplar.", "Takes the hand's path as n·2·π·R and calculates the work with own numbers.", "Nimmt den Weg der Hand als n·2·π·R und berechnet die Arbeit mit eigenen Zahlen.") },
            { points: 1, text: L3("İşin m·g·h'ye eşit olduğunu gösterir.", "Shows that the work equals m·g·h.", "Zeigt, dass die Arbeit gleich m·g·h ist.") },
            { points: 1, text: L3("Kuvvetten kazanç, yoldan kayıp; işten kazanç olmadığını açıklar.", "Explains the gain in force, the loss in distance and that there is no gain in work.", "Erklärt Kraftgewinn, Wegverlust und dass es keinen Arbeitsgewinn gibt.") },
          ] },
      ],
      scenarios: [
        { // k1 köy kuyusundan su kovası çeken çıkrık
          vars: { m: { values: [8, 10, 12] }, r: { values: [0.08, 0.1] }, R: { values: [0.3, 0.4] }, h: { values: [6, 8, 9] } },
          figure: (v, f) => cikFig(f, v, "kuyu"),
          text: X((w) => w("Bir köy kuyusunun başındaki çıkrıkta ip, yarıçapı r = {r} m olan tahta tambura sarılıyor; tambur, yarıçapı R = {R} m olan bir kolla çevriliyor. Kuyudan suyla birlikte {m} kg kütleli bir kova çekiliyor. Aşağıdaki soruları cevaplayınız.", "At the head of a village well, the rope of a windlass winds onto a wooden drum of radius r = {r} m; the drum is turned by a handle of radius R = {R} m. A bucket of total mass {m} kg with its water is pulled up from the well. Answer the following questions.", "Am Brunnen eines Dorfes wickelt sich das Seil einer Haspel auf eine Holztrommel mit dem Radius r = {r} m; die Trommel wird mit einer Kurbel mit dem Radius R = {R} m gedreht. Ein Eimer mit Wasser, zusammen {m} kg, wird aus dem Brunnen gezogen. Beantworte die folgenden Fragen."))
        },
        { // k2 şantiyede iskelenin üstüne kum torbası çeken el vinci
          vars: { m: { values: [25, 30, 40] }, r: { values: [0.1, 0.12] }, R: { values: [0.4, 0.5] }, h: { values: [4, 5, 6] } },
          figure: (v, f) => cikFig(f, v, "iskele"),
          text: X((w) => w("Bir şantiyede iskelenin üst katına {m} kg kütleli kum torbaları, elle çevrilen küçük bir vinçle çekiliyor. Vincin ip sarılan tamburunun yarıçapı r = {r} m, kolunun yarıçapı R = {R} m'dir. Aşağıdaki soruları cevaplayınız.", "On a building site, sandbags of mass {m} kg are pulled up to the top level of the scaffolding with a small hand-cranked winch. The drum on which the rope winds has radius r = {r} m and the handle has radius R = {R} m. Answer the following questions.", "Auf einer Baustelle werden Sandsäcke von {m} kg mit einer kleinen Handwinde auf die oberste Gerüstebene gezogen. Die Trommel, auf die sich das Seil wickelt, hat den Radius r = {r} m, die Kurbel den Radius R = {R} m. Beantworte die folgenden Fragen."))
        },
        { // k3 iskeleden balık çeken olta makarası
          vars: { m: { values: [1.5, 2, 3] }, r: { values: [0.02, 0.025] }, R: { values: [0.05, 0.06] }, h: { values: [1.5, 2, 3] } },
          figure: (v, f) => cikFig(f, v, "olta"),
          text: X((w) => w("Bir balıkçı iskelenin kenarında, ipini yarıçapı r = {r} m olan makaraya saran bir olta makarasıyla {m} kg kütleli bir balığı sudan düşey olarak çekiyor. Makaranın kolunun yarıçapı R = {R} m'dir. Oltanın kamışını ve misinanın kütlesini önemsemeyerek aşağıdaki soruları cevaplayınız.", "From the edge of a pier, an angler lifts a fish of mass {m} kg vertically out of the water with a fishing reel whose spool, on which the line winds, has radius r = {r} m. The reel handle has radius R = {R} m. Ignoring the rod and the mass of the line, answer the following questions.", "Am Rand eines Stegs zieht ein Angler einen Fisch von {m} kg mit einer Angelrolle senkrecht aus dem Wasser; die Spule, auf die sich die Schnur wickelt, hat den Radius r = {r} m. Die Kurbel der Rolle hat den Radius R = {R} m. Vernachlässige die Rute und die Masse der Schnur und beantworte die folgenden Fragen."))
        },
        { // k4 tiyatro sahnesinde dekor panosunu kaldıran kollu vinç
          vars: { m: { values: [40, 50, 60] }, r: { values: [0.05, 0.06] }, R: { values: [0.3, 0.35] }, h: { values: [3, 4, 5] } },
          figure: (v, f) => cikFig(f, v, "dekor"),
          text: X((w) => w("Bir tiyatro sahnesinde {m} kg kütleli bir dekor panosu, sahne kenarındaki kollu bir vinçle tavana doğru kaldırılıyor. Vincin tamburunun yarıçapı r = {r} m, kolunun yarıçapı R = {R} m'dir; ipin tavandaki makaradan geçişi yalnız yön değiştirir. Aşağıdaki soruları cevaplayınız.", "On a theatre stage, a scenery panel of mass {m} kg is lifted towards the ceiling with a hand-cranked winch at the side of the stage. The winch drum has radius r = {r} m and the handle has radius R = {R} m; the pulley in the ceiling only changes the direction of the rope. Answer the following questions.", "Auf einer Theaterbühne wird eine Kulissenwand von {m} kg mit einer Kurbelwinde am Bühnenrand zur Decke gehoben. Die Trommel der Winde hat den Radius r = {r} m, die Kurbel den Radius R = {R} m; die Umlenkrolle an der Decke ändert nur die Richtung des Seils. Beantworte die folgenden Fragen."))
        },
        { // k5 laboratuvarda masaya kıskaçla tutturulmuş çıkrık modeli
          vars: { m: { values: [0.5, 0.8, 1] }, r: { values: [0.02, 0.03] }, R: { values: [0.12, 0.15] }, h: { values: [0.5, 0.6, 0.8] } },
          figure: (v, f) => cikFig(f, v, "lab"),
          text: X((w) => w("Fizik laboratuvarında masanın kenarına tutturulmuş bir çıkrık modelinde ip, yarıçapı r = {r} m olan mile sarılıyor; mil, yarıçapı R = {R} m olan bir kolla çevriliyor. İpin ucuna {m} kg kütleli bir ağırlık asılmıştır. Aşağıdaki soruları cevaplayınız.", "In the physics lab, a model windlass is clamped to the edge of a bench: the string winds onto an axle of radius r = {r} m, which is turned by a handle of radius R = {R} m. A weight of mass {m} kg hangs from the end of the string. Answer the following questions.", "Im Physiklabor ist ein Haspelmodell am Tischrand befestigt: Die Schnur wickelt sich auf eine Welle mit dem Radius r = {r} m, die mit einer Kurbel mit dem Radius R = {R} m gedreht wird. Am Ende der Schnur hängt ein Wägestück von {m} kg. Beantworte die folgenden Fragen."))
        },
      ],
    });
  }
})();
