// FİZİK · elektrostatik (11. sınıf, açık uçlu ×2) — K14 parti 43 (#92), aile46.
//   yazili-elektrostatik-dogrusal-uc-yuk : doğru üzerinde üç noktasal yük; q₃'e etki eden kuvvetler ve bileşke (yatay/dikey, içte/dışta, farklı işaretler)
//   yazili-elektrostatik-asili-kure      : ipte asılı yüklü küre; sapma açısından elektriksel kuvvet, ip gerilmesi ve yük (Coulomb/düzgün alan)
// k = 9·10⁹ N·m²/C²; μC ve cm ile çalışıldığında F[N] = 90·q₁·q₂ / r² (q μC, r cm). Cevaplar solvers-aile46.js ile bağımsız doğrulanır.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const sg = (q) => (q > 0 ? "+" : "−");
  const qe = (f, n, q) => "q_" + n + " = " + sg(q) + f.n(Math.abs(q), 0) + " μC";

  // ================= 1) doğrusal üç yük =================
  const F1 = "90 * q1 * q3 * xp / abs(xp) ^ 3", F2 = "90 * q2 * q3 * (xp - d) / abs(xp - d) ^ 3";
  function dogFig(f, v, dikey) {
    const pos = [[0, v.q1, "1"], [v.d, v.q2, "2"], [v.xp, v.q3, "3"]], mn = Math.min(0, v.xp), mx = Math.max(v.d, v.xp);
    if (!dikey) {
      const s = f.svg(340, 138), k = 240 / (mx - mn), px = (c) => 50 + k * (c - mn), y = 46;
      pos.forEach(([c, q, n]) => s.add(f.yuk(px(c), y, q, { yaziCls: "b" }), f.text(px(c), n === "3" ? y - 28 : y + 28, qe(f, n, q), { halo: true })));
      const srt = pos.map((p) => p[0]).sort((a, b) => a - b);
      for (let i = 0; i < 2; i++) s.add(f.dimH(px(srt[i]), px(srt[i + 1]), 98, f.n(srt[i + 1] - srt[i], 0) + " cm", true, true));
      return s;
    }
    const s = f.svg(340, 190), k = 140 / (mx - mn), py = (c) => 168 - k * (c - mn), x = 130;
    pos.forEach(([c, q, n]) => s.add(f.yuk(x, py(c), q, { yaziCls: "b" }), f.text(x + 26, py(c), qe(f, n, q), { a: "start", halo: true })));
    const srt = pos.map((p) => p[0]).sort((a, b) => a - b);
    for (let i = 0; i < 2; i++) s.add(f.dimV(x - 40, py(srt[i + 1]), py(srt[i]), f.n(srt[i + 1] - srt[i], 0) + " cm", true, true));
    return s;
  }
  const vv = (o) => Object.assign({ a: { values: [2, 3, 4] }, b: { values: [2, 3, 4] }, c: { values: [2, 3] }, d: { values: [24, 30, 36] } }, o);
  QB.add({
    id: "yazili-elektrostatik-dogrusal-uc-yuk", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "aile46-elektrostatik-uc-yuk", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 3, unit: "N", answer: "90 * abs(q1 * q3) / xp ^ 2", decimals: 2,
        text: L3("q₁ yükünün q₃ yüküne uyguladığı elektriksel kuvvetin büyüklüğünü bulunuz. (k = 9·10⁹ N·m²/C²)", "Find the magnitude of the electric force that charge q₁ exerts on charge q₃. (k = 9·10⁹ N·m²/C²)", "Bestimme den Betrag der elektrischen Kraft, die die Ladung q₁ auf die Ladung q₃ ausübt. (k = 9·10⁹ N·m²/C²)"),
        partial: [{ points: 1, text: L3("Coulomb yasasını yazar: F = k·|q₁·q₃| / r².", "Writes Coulomb's law: F = k·|q₁·q₃| / r².", "Schreibt das Coulomb-Gesetz: F = k·|q₁·q₃| / r².") }, { points: 1, text: L3("μC → C ve cm → m dönüşümlerini doğru yapar.", "Converts μC → C and cm → m correctly.", "Rechnet μC → C und cm → m richtig um.") }],
        solution: L3("F₁ = k·|q₁·q₃| / r₁² = 9·10⁹ · ({=abs(q1):0}·10⁻⁶) · ({=abs(q3):0}·10⁻⁶) / ({=abs(xp)/100:2})² = {=90*abs(q1*q3)/xp^2:2} N", "F₁ = k·|q₁·q₃| / r₁² = 9·10⁹ · ({=abs(q1):0}·10⁻⁶) · ({=abs(q3):0}·10⁻⁶) / ({=abs(xp)/100:2})² = {=90*abs(q1*q3)/xp^2:2} N", "F₁ = k·|q₁·q₃| / r₁² = 9·10⁹ · ({=abs(q1):0}·10⁻⁶) · ({=abs(q3):0}·10⁻⁶) / ({=abs(xp)/100:2})² = {=90*abs(q1*q3)/xp^2:2} N") },
      { kind: "number", points: 2, unit: "N", answer: "90 * abs(q2 * q3) / (xp - d) ^ 2", decimals: 2,
        text: L3("q₂ yükünün q₃ yüküne uyguladığı elektriksel kuvvetin büyüklüğünü bulunuz.", "Find the magnitude of the electric force that charge q₂ exerts on charge q₃.", "Bestimme den Betrag der elektrischen Kraft, die die Ladung q₂ auf die Ladung q₃ ausübt."),
        partial: [{ points: 1, text: L3("q₂ ile q₃ arasındaki uzaklığı doğru belirler.", "Determines the distance between q₂ and q₃ correctly.", "Bestimmt den Abstand zwischen q₂ und q₃ richtig.") }],
        solution: L3("r₂ = {=abs(xp-d):0} cm; F₂ = 9·10⁹ · ({=abs(q2):0}·10⁻⁶) · ({=abs(q3):0}·10⁻⁶) / ({=abs(xp-d)/100:2})² = {=90*abs(q2*q3)/(xp-d)^2:2} N", "r₂ = {=abs(xp-d):0} cm; F₂ = 9·10⁹ · ({=abs(q2):0}·10⁻⁶) · ({=abs(q3):0}·10⁻⁶) / ({=abs(xp-d)/100:2})² = {=90*abs(q2*q3)/(xp-d)^2:2} N", "r₂ = {=abs(xp-d):0} cm; F₂ = 9·10⁹ · ({=abs(q2):0}·10⁻⁶) · ({=abs(q3):0}·10⁻⁶) / ({=abs(xp-d)/100:2})² = {=90*abs(q2*q3)/(xp-d)^2:2} N") },
      { kind: "number", points: 3, unit: "N", answer: "abs(" + F1 + " + " + F2 + ")", decimals: 2,
        text: L3("q₃ yüküne etki eden net (bileşke) elektriksel kuvvetin büyüklüğünü bulunuz.", "Find the magnitude of the net electric force acting on charge q₃.", "Bestimme den Betrag der auf die Ladung q₃ wirkenden resultierenden elektrischen Kraft."),
        partial: [{ points: 1, text: L3("Her kuvvetin yönünü (itme/çekme) işaretiyle belirler.", "Determines the direction (repulsion or attraction) of each force as a sign.", "Bestimmt die Richtung (Abstoßung oder Anziehung) jeder Kraft als Vorzeichen.") }, { points: 1, text: L3("Aynı doğrultudaki kuvvetleri işaretli toplar.", "Adds the collinear forces with signs.", "Addiert die kollinearen Kräfte vorzeichenrichtig.") }],
        solution: L3("Pozitif yön: sağ (ya da yukarı). Yönlü kuvvetler: F₁ = {=" + F1 + ":2} N, F₂ = {=" + F2 + ":2} N (eksi: sol/aşağı). Net: F = F₁ + F₂ = {=" + F1 + "+" + F2 + ":2} N → |F| = {=abs(" + F1 + "+" + F2 + "):2} N.", "Positive direction: right/up. Signed forces: F₁ = {=" + F1 + ":2} N, F₂ = {=" + F2 + ":2} N (negative: left/down). Net: F = F₁ + F₂ = {=" + F1 + "+" + F2 + ":2} N → |F| = {=abs(" + F1 + "+" + F2 + "):2} N.", "Positive Richtung: rechts/oben. Vorzeichenbehaftete Kräfte: F₁ = {=" + F1 + ":2} N, F₂ = {=" + F2 + ":2} N (negativ: links/unten). Netto: F = F₁ + F₂ = {=" + F1 + "+" + F2 + ":2} N → |F| = {=abs(" + F1 + "+" + F2 + "):2} N.") },
      { kind: "text",
        text: L3("Net kuvvetin yönünü (sağ/sol ya da yukarı/aşağı), q₁ ve q₂'nin q₃ üzerindeki kuvvetlerinin yönlerini ayrı ayrı belirleyerek gerekçelendiriniz.", "Justify the direction of the net force (right/left or up/down) by determining separately the directions of the forces of q₁ and q₂ on q₃.", "Begründe die Richtung der Nettokraft (rechts/links bzw. oben/unten), indem du die Richtungen der Kräfte von q₁ und q₂ auf q₃ getrennt bestimmst."),
        model: L3("Aynı işaretli yükler iter, zıt işaretliler çeker. Bu düzenekte q₁'in kuvveti {=" + F1 + ":2} N, q₂'nin kuvveti {=" + F2 + ":2} N'dur (pozitif yön: sağ/yukarı). İki kuvvet aynı doğrultuda olduğundan işaretli toplanır; büyük olan kuvvetin yönü net kuvvetin yönünü belirler: net = {=" + F1 + "+" + F2 + ":2} N, yani {if:Fn > 0|pozitif yönde (sağ/yukarı)|negatif yönde (sol/aşağı)}.", "Like charges repel, unlike charges attract. Here the force of q₁ is {=" + F1 + ":2} N and that of q₂ is {=" + F2 + ":2} N (positive direction: right/up). The two forces are collinear, so they add with signs; the larger one fixes the direction: net = {=" + F1 + "+" + F2 + ":2} N, i.e. {if:Fn > 0|in the positive direction (right/up)|in the negative direction (left/down)}.", "Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an. Hier beträgt die Kraft von q₁ {=" + F1 + ":2} N und die von q₂ {=" + F2 + ":2} N (positive Richtung: rechts/oben). Die beiden Kräfte liegen auf einer Geraden und werden vorzeichenrichtig addiert; die größere bestimmt die Richtung: netto = {=" + F1 + "+" + F2 + ":2} N, also {if:Fn > 0|in positive Richtung (rechts/oben)|in negative Richtung (links/unten)}."),
        rubric: [
          { points: 1, text: L3("q₁'in kuvvetinin yönünü işaretlere bakarak doğru belirler.", "Determines the direction of q₁'s force correctly from the signs.", "Bestimmt die Richtung der Kraft von q₁ anhand der Vorzeichen richtig.") },
          { points: 1, text: L3("q₂'nin kuvvetinin yönünü doğru belirler.", "Determines the direction of q₂'s force correctly.", "Bestimmt die Richtung der Kraft von q₂ richtig.") },
          { points: 1, text: L3("Kuvvetleri karşılaştırarak net yönü söyler (büyük olan belirler / aynı yönde toplanır).", "States the net direction by comparing the forces (the larger decides / they add in the same direction).", "Gibt die Nettorichtung durch Vergleich der Kräfte an (die größere entscheidet / gleiche Richtung addiert sich).") },
        ] },
    ],
    scenarios: [
      { // k1 yatay, iki zıt yük arasında
        vars: vv({ q1: "a", q2: "0 - b", q3: "c", xp: { values: [8, 10, 12] }, Fn: "90 * q1 * q3 * xp / abs(xp) ^ 3 + 90 * q2 * q3 * (xp - d) / abs(xp - d) ^ 3" }),
        figure: (v, f) => dogFig(f, v, false),
        text: X((w) => w("Bir doğru üzerinde yalıtılmış üç noktasal yük şekildeki gibi yerleştirilmiştir: q₁ = +{a} μC ve q₂ = −{b} μC sabit tutulmakta, q₃ = +{c} μC yükü bunların arasında, q₁'den {xp} cm uzaktaki noktada bulunmaktadır; q₁ ile q₂ arası {d} cm'dir. Sağ yönü pozitif alarak aşağıdaki soruları cevaplayınız.", "Three point charges lie on a line as in the figure: q₁ = +{a} μC and q₂ = −{b} μC are held fixed, and q₃ = +{c} μC lies between them, {xp} cm from q₁; the distance between q₁ and q₂ is {d} cm. Taking right as positive, answer the following questions.", "Drei Punktladungen liegen wie in der Abbildung auf einer Geraden: q₁ = +{a} μC und q₂ = −{b} μC sind festgehalten, q₃ = +{c} μC liegt zwischen ihnen, {xp} cm von q₁ entfernt; der Abstand zwischen q₁ und q₂ beträgt {d} cm. Beantworte die folgenden Fragen mit rechts als positiver Richtung."))
      },
      { // k2 iki aynı yük arasında negatif yük
        vars: vv({ q1: "a", q2: "b", q3: "0 - c", xp: { values: [8, 10, 12] }, Fn: "90 * q1 * q3 * xp / abs(xp) ^ 3 + 90 * q2 * q3 * (xp - d) / abs(xp - d) ^ 3" }),
        figure: (v, f) => dogFig(f, v, false),
        text: X((w) => w("Bir doğru üzerinde q₁ = +{a} μC ve q₂ = +{b} μC yükleri sabit tutulmaktadır; aralarındaki uzaklık {d} cm'dir. q₁'den {xp} cm uzaktaki, iki yük arasındaki noktaya q₃ = −{c} μC yükü yerleştiriliyor. Sağ yönü pozitif alarak aşağıdaki soruları cevaplayınız.", "Charges q₁ = +{a} μC and q₂ = +{b} μC are held fixed on a line, {d} cm apart. A charge q₃ = −{c} μC is placed between them, {xp} cm from q₁. Taking right as positive, answer the following questions.", "Auf einer Geraden sind die Ladungen q₁ = +{a} μC und q₂ = +{b} μC im Abstand {d} cm festgehalten. Zwischen ihnen wird, {xp} cm von q₁ entfernt, eine Ladung q₃ = −{c} μC angebracht. Beantworte die folgenden Fragen mit rechts als positiver Richtung."))
      },
      { // k3 q2'nin sağında dışarıda
        vars: vv({ e: { values: [8, 10, 12] }, q1: "0 - a", q2: "b", q3: "c", xp: "d + e", Fn: "90 * q1 * q3 * xp / abs(xp) ^ 3 + 90 * q2 * q3 * (xp - d) / abs(xp - d) ^ 3" }),
        figure: (v, f) => dogFig(f, v, false),
        text: X((w) => w("Bir doğru üzerinde q₁ = −{a} μC ve q₂ = +{b} μC yükleri {d} cm arayla sabit tutulmaktadır. q₃ = +{c} μC yükü, q₂'nin sağında (iki yükün dışında), q₂'den {e} cm uzaktaki noktaya yerleştiriliyor. Sağ yönü pozitif alarak aşağıdaki soruları cevaplayınız. (q₁'den uzaklık: {xp} cm)", "Charges q₁ = −{a} μC and q₂ = +{b} μC are held fixed {d} cm apart on a line. A charge q₃ = +{c} μC is placed to the right of q₂ (outside the two charges), {e} cm from q₂. Taking right as positive, answer the following questions. (Distance from q₁: {xp} cm)", "Auf einer Geraden sind die Ladungen q₁ = −{a} μC und q₂ = +{b} μC im Abstand {d} cm festgehalten. Die Ladung q₃ = +{c} μC wird rechts von q₂ (außerhalb der beiden Ladungen), {e} cm von q₂ entfernt, angebracht. Beantworte die folgenden Fragen mit rechts als positiver Richtung. (Abstand von q₁: {xp} cm)"))
      },
      { // k4 q1'in solunda dışarıda, iki negatif yük
        vars: vv({ e: { values: [8, 10, 12] }, q1: "0 - a", q2: "0 - b", q3: "c", xp: "0 - e", Fn: "90 * q1 * q3 * xp / abs(xp) ^ 3 + 90 * q2 * q3 * (xp - d) / abs(xp - d) ^ 3" }),
        figure: (v, f) => dogFig(f, v, false),
        text: X((w) => w("Yalıtkan bir rayın üzerinde, {d} cm aralıklı iki sabit negatif yük bulunuyor: soldakinin yükü q₁ = −{a} μC, sağdakinin yükü q₂ = −{b} μC. Raya, soldaki yükün {e} cm gerisine, yani iki yükün dışına küçük bir q₃ = +{c} μC yüklü boncuk takılıyor. Sağa doğru yönü pozitif alınız.", "Two fixed negative charges sit {d} cm apart on an insulating rail: q₁ = −{a} μC on the left and q₂ = −{b} μC on the right. A small bead carrying q₃ = +{c} μC is threaded on the rail {e} cm behind the left charge, i.e. outside the two charges. Take the rightward direction as positive.", "Auf einer isolierenden Schiene sitzen im Abstand {d} cm zwei feste negative Ladungen: links q₁ = −{a} μC, rechts q₂ = −{b} μC. Eine kleine Perle mit q₃ = +{c} μC steckt {e} cm hinter der linken Ladung, also außerhalb der beiden Ladungen, auf der Schiene. Nimm die Richtung nach rechts als positiv."))
      },
      { // k5 dikey düzenek, üstte dışarıda
        vars: vv({ e: { values: [8, 10, 12] }, q1: "a", q2: "0 - b", q3: "0 - c", xp: "d + e", Fn: "90 * q1 * q3 * xp / abs(xp) ^ 3 + 90 * q2 * q3 * (xp - d) / abs(xp - d) ^ 3" }),
        figure: (v, f) => dogFig(f, v, true),
        text: X((w) => w("Yalıtkan dikey bir çubuğun alt ucunda q₁ = +{a} μC, {d} cm yukarısında q₂ = −{b} μC yükü sabittir. q₃ = −{c} μC yükü, q₂'nin {e} cm üstündeki noktaya konuluyor (q₁'e uzaklığı {xp} cm). Yukarı yönü pozitif alıp ağırlığı ihmal ederek aşağıdaki soruları cevaplayınız.", "On an insulating vertical rod, q₁ = +{a} μC is fixed at the lower end and q₂ = −{b} μC is fixed {d} cm above it. A charge q₃ = −{c} μC is placed {e} cm above q₂ ({xp} cm from q₁). Taking up as positive and neglecting weight, answer the following questions.", "Auf einem isolierenden senkrechten Stab ist unten q₁ = +{a} μC und {d} cm darüber q₂ = −{b} μC festgehalten. Die Ladung q₃ = −{c} μC wird {e} cm über q₂ angebracht ({xp} cm von q₁ entfernt). Beantworte die folgenden Fragen mit oben als positiver Richtung und ohne Gewichtskraft."))
      },
    ],
  });

  // ================= 2) ipte asılı yüklü küre =================
  const FE = "0.01 * m * t";            // N (m gram, g = 10)
  const QQ = "if(mode == 0, " + FE + " * r ^ 2 / (90 * q2), if(mode == 1, r * sqrt(" + FE + " / 90), 1000 * " + FE + " / Ek))";
  function sarkFig(f, v, tur) {
    const s = f.svg(340, tur === "levha2" ? 210 : tur === "ikiz" ? 206 : 190), cx = tur === "levha" ? 170 : 130, y0 = 22, Lp = 100, th = Math.atan(v.t), bx = cx + Lp * Math.sin(th), by = y0 + Lp * Math.cos(th);
    s.add(f.line(cx - 36, y0, cx + 36, y0, "ln thick"), f.dashed(cx, y0, cx, by + 6), f.line(cx, y0, bx - 12 * Math.sin(th), by - 12 * Math.cos(th)));
    s.add(tur === "ikiz" ? f.text(cx, by + 70, "tan θ = " + f.n(v.t, 2), { cls: "mut", halo: true }) : f.text(tur === "sabit" ? cx - 8 : cx, tur === "sabit" ? y0 + 34 : by + 34, "tan θ = " + f.n(v.t, 2), { a: tur === "sabit" ? "end" : "middle", cls: "mut", halo: true }));
    if (tur === "sabit") {
      const px = bx + (v.att ? 80 : -80), sgn = v.att ? -1 : 1;
      s.add(f.circle(bx, by, 12, "obj"), f.text(bx, by, "q", { cls: "b" }), f.yuk(px, by, sgn, { r: 14, yaziCls: "b" }), f.text(px, by + 26, "q_2 = " + sg(sgn) + f.n(v.q2, 0) + " μC", { halo: true }), f.dimH(Math.min(bx, px), Math.max(bx, px), by + 56, f.n(v.r, 0) + " cm", true, true));
    } else if (tur === "ikiz") {
      const bx2 = cx - Lp * Math.sin(th);
      s.add(f.line(cx, y0, bx2 + 11 * Math.sin(th), by - 11 * Math.cos(th)), f.circle(bx, by, 11, "obj"), f.circle(bx2, by, 11, "obj"), f.text(bx, by, "q", { cls: "b" }), f.text(bx2, by, "q", { cls: "b" }), f.dimH(bx2, bx, by + 34, "r", true, true), f.text(cx, 13, "L = " + f.n(v.L, 0) + " cm", { cls: "mut", halo: true }));
    } else {
      // levha: iki dikey yüklü levha
      const lx1 = 60, lx2 = 280;
      s.add(f.rect(lx1 - 4, 30, 8, 140, "obj"), f.rect(lx2 - 4, 30, 8, 140, "obj"), f.text(lx1, 22, "+", { cls: "b" }), f.text(lx2, 22, "−", { cls: "b" }), f.yuk(bx, by, "", { r: 11 }), f.text(bx, by, "q", { cls: "b" }), f.arrow(lx1 + 10, 96, lx1 + 52, 96, "acc", 8), f.text(lx1 + 32, 84, "E", { cls: "b", halo: true }));
      if (tur === "levha2") s.add(f.dimH(lx1 + 4, lx2 - 4, 184, "d = " + f.n(v.d, 0) + " cm", true, true), f.text(170, 15, "V = " + f.n(v.V, 0) + " kV", { cls: "mut", halo: true }));
      else s.add(f.text(170, 15, "E = " + f.n(v.Ek, 0) + " kN/C", { cls: "mut", halo: true }));
    }
    return s;
  }
  const base = { m: { values: [20, 40, 60] }, t: { values: [0.5, 0.75, 1] } };
  QB.add({
    id: "yazili-elektrostatik-asili-kure", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "aile46-elektrostatik-asili", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "N", answer: FE, decimals: 3,
        text: L3("Kürenin dengede olduğu konumda, ipin düşeyle yaptığı açının tanjantı verilmiştir. Küreye etki eden yatay (elektriksel) kuvvetin büyüklüğünü bulunuz. (g = 10 m/s²)", "At the equilibrium position the tangent of the angle between the string and the vertical is given. Find the magnitude of the horizontal (electric) force on the sphere. (g = 10 m/s²)", "In der Gleichgewichtslage ist der Tangens des Winkels zwischen Faden und Senkrechter gegeben. Bestimme den Betrag der waagerechten (elektrischen) Kraft auf die Kugel. (g = 10 m/s²)"),
        partial: [{ points: 1, text: L3("Denge koşullarını yazar: T·cosθ = m·g ve T·sinθ = F.", "Writes the equilibrium conditions: T·cosθ = m·g and T·sinθ = F.", "Schreibt die Gleichgewichtsbedingungen: T·cosθ = m·g und T·sinθ = F.") }],
        solution: L3("T·cosθ = m·g, T·sinθ = F → F = m·g·tanθ = {=m/1000:3} · 10 · {t} = {=0.01*m*t:3} N", "T·cosθ = m·g, T·sinθ = F → F = m·g·tanθ = {=m/1000:3} · 10 · {t} = {=0.01*m*t:3} N", "T·cosθ = m·g, T·sinθ = F → F = m·g·tanθ = {=m/1000:3} · 10 · {t} = {=0.01*m*t:3} N") },
      { kind: "number", points: 2, unit: "N", answer: "0.01 * m * sqrt(1 + t ^ 2)", decimals: 3,
        text: L3("İpteki gerilme kuvvetinin büyüklüğünü bulunuz.", "Find the magnitude of the tension in the string.", "Bestimme den Betrag der Zugkraft im Faden."),
        partial: [{ points: 1, text: L3("T = √((m·g)² + F²) ya da T = m·g / cosθ bağıntısını kullanır.", "Uses T = √((m·g)² + F²) or T = m·g / cosθ.", "Verwendet T = √((m·g)² + F²) oder T = m·g / cosθ.") }],
        solution: L3("T = √((m·g)² + F²) = √({=0.01*m:3}² + {=0.01*m*t:3}²) = {=0.01*m*sqrt(1+t^2):3} N", "T = √((m·g)² + F²) = √({=0.01*m:3}² + {=0.01*m*t:3}²) = {=0.01*m*sqrt(1+t^2):3} N", "T = √((m·g)² + F²) = √({=0.01*m:3}² + {=0.01*m*t:3}²) = {=0.01*m*sqrt(1+t^2):3} N") },
      { kind: "number", points: 3, unit: "μC", answer: QQ, decimals: 3,
        text: L3("Metinde belirtilen yük (şekildeki asılı küre ya da, iki özdeş küre varsa her bir küre) için yükün büyüklüğünü μC cinsinden bulunuz.", "Find the magnitude of the charge of the hanging sphere (or of each sphere when two identical spheres are involved) in μC.", "Bestimme den Betrag der Ladung der hängenden Kugel (bzw. jeder der beiden gleichen Kugeln) in μC."),
        partial: [{ points: 1, text: L3("Elektriksel kuvvetin kaynağını doğru seçer (Coulomb ya da F = qE).", "Chooses the source of the electric force correctly (Coulomb or F = qE).", "Wählt die Quelle der elektrischen Kraft richtig (Coulomb oder F = qE).") }, { points: 1, text: L3("Birimleri (cm → m, μC → C) doğru dönüştürerek yükü çözer.", "Solves for the charge with correct unit conversions (cm → m, μC → C).", "Löst nach der Ladung mit richtigen Einheitenumrechnungen.") }],
        solution: L3("{if:mode == 0|F = k·q·q₂ / r² → q = F·r² / (k·q₂) = {=" + QQ + ":3} μC.|}{if:mode == 1|Küreler birbirini aynı büyüklükte iter: F = k·q² / r², r = {=r:1} cm → q = r·√(F/k) = {=" + QQ + ":3} μC.|}{if:mode == 2|F = q·E → q = F / E = {=" + QQ + ":3} μC (E = {=Ek:1} kN/C).|}", "{if:mode == 0|F = k·q·q₂ / r² → q = F·r² / (k·q₂) = {=" + QQ + ":3} μC.|}{if:mode == 1|The spheres repel each other with equal forces: F = k·q² / r², r = {=r:1} cm → q = r·√(F/k) = {=" + QQ + ":3} μC.|}{if:mode == 2|F = q·E → q = F / E = {=" + QQ + ":3} μC (E = {=Ek:1} kN/C).|}", "{if:mode == 0|F = k·q·q₂ / r² → q = F·r² / (k·q₂) = {=" + QQ + ":3} μC.|}{if:mode == 1|Die Kugeln stoßen sich mit gleich großen Kräften ab: F = k·q² / r², r = {=r:1} cm → q = r·√(F/k) = {=" + QQ + ":3} μC.|}{if:mode == 2|F = q·E → q = F / E = {=" + QQ + ":3} μC (E = {=Ek:1} kN/C).|}") },
      { kind: "text",
        text: L3("Aynı düzenekte küre yükü iki katına çıkarılırsa ipin düşeyle yaptığı açının tanjantı nasıl değişirdi? (Diğer koşullar aynı kalsın; kürenin yeni konumdaki uzaklık değişimini yaklaşık düşünebilirsiniz.) Nedenini yazınız.", "In the same set-up, how would the tangent of the angle between the string and the vertical change if the charge of the sphere were doubled? (Keep other conditions the same; you may treat any change of distance in the new position approximately.) Give the reason.", "Wie änderte sich im selben Aufbau der Tangens des Winkels zwischen Faden und Senkrechter, wenn die Ladung der Kugel verdoppelt würde? (Übrige Bedingungen gleich; die Abstandsänderung in der neuen Lage darf näherungsweise betrachtet werden.) Nenne den Grund."),
        model: L3("tan θ = F / (m·g) olduğundan açının tanjantı elektriksel kuvvetle doğru orantılıdır. {if:mode == 2|Düzgün alanda F = q·E: yük iki katına çıkınca F iki katına çıkar, tan θ da iki katına çıkar ({=t:2} → {=2*t:2}).|}{if:mode == 2||Coulomb kuvvetinde F, q ile orantılıdır (iki özdeş küre için q²): yük arttıkça F artar, tan θ ilk anda büyür; küreler uzaklaştıkça uzaklık da büyür ve denge daha büyük bir açıda kurulur.} Kütle ve g değişmediği için ağırlık sabittir; artan elektriksel kuvvet açıyı büyütür.", "Since tan θ = F / (m·g), the tangent of the angle is proportional to the electric force. {if:mode == 2|In a uniform field F = q·E: doubling the charge doubles F and tan θ ({=t:2} → {=2*t:2}).|}{if:mode == 2||For the Coulomb force F is proportional to q (to q² for two identical spheres): F grows with the charge, tan θ first increases; as the spheres move apart the distance grows too and equilibrium is reached at a larger angle.} Since m and g do not change, the weight is constant; the larger electric force increases the angle.", "Da tan θ = F / (m·g) ist, ist der Tangens des Winkels proportional zur elektrischen Kraft. {if:mode == 2|Im homogenen Feld gilt F = q·E: bei doppelter Ladung verdoppeln sich F und tan θ ({=t:2} → {=2*t:2}).|}{if:mode == 2||Bei der Coulomb-Kraft ist F proportional zu q (bei zwei gleichen Kugeln zu q²): F wächst mit der Ladung, tan θ nimmt zunächst zu; mit dem Auseinanderrücken wächst auch der Abstand und das Gleichgewicht stellt sich bei größerem Winkel ein.} Da m und g gleich bleiben, ist die Gewichtskraft konstant; die größere elektrische Kraft vergrößert den Winkel."),
        rubric: [
          { points: 1, text: L3("tan θ = F / (m·g) ilişkisini kurar.", "Establishes tan θ = F / (m·g).", "Stellt tan θ = F / (m·g) auf.") },
          { points: 1, text: L3("F'nin yükle nasıl değiştiğini (F ~ q ya da Coulomb) doğru belirtir.", "States correctly how F depends on the charge (F ∝ q or Coulomb).", "Nennt richtig, wie F von der Ladung abhängt (F ∝ q bzw. Coulomb).") },
          { points: 1, text: L3("Açının büyüyeceği sonucuna ulaşır ve ağırlığın sabit olduğunu söyler.", "Concludes that the angle increases and notes that the weight is constant.", "Kommt zum Ergebnis, dass der Winkel zunimmt, und nennt das konstante Gewicht.") },
        ] },
    ],
    scenarios: [
      { // k1 sabit pozitif yük iter
        vars: Object.assign({}, base, { mode: 0, q2: { values: [4, 6, 8] }, r: { values: [10, 15] }, Ek: 1, att: 0 }),
        figure: (v, f) => sarkFig(f, { t: v.t, r: v.r, q2: v.q2, q2s: "+", att: 0 }, "sabit"),
        text: X((w) => w("Kütlesi {m} g olan yüklü küçük bir küre ince bir yalıtkan iple tavandan asılmıştır. Aynı yükseklikte, {r} cm uzağa +{q2} μC yüklü sabit bir küre konulduğunda asılı küre itilir ve ip düşeyle tan θ = {t} olacak biçimde dengede kalır. Aşağıdaki soruları cevaplayınız. (k = 9·10⁹ N·m²/C²)", "A small charged sphere of mass {m} g hangs from the ceiling on a thin insulating string. When a fixed sphere carrying +{q2} μC is placed {r} cm away at the same height, the hanging sphere is repelled and stays in equilibrium with the string making tan θ = {t} with the vertical. Answer the following questions. (k = 9·10⁹ N·m²/C²)", "Eine kleine geladene Kugel der Masse {m} g hängt an einem dünnen isolierenden Faden an der Decke. Wird in gleicher Höhe im Abstand {r} cm eine feste Kugel mit +{q2} μC angebracht, wird die hängende Kugel abgestoßen und bleibt im Gleichgewicht, wobei der Faden mit der Senkrechten tan θ = {t} bildet. Beantworte die folgenden Fragen. (k = 9·10⁹ N·m²/C²)"))
      },
      { // k2 sabit negatif yük çeker
        vars: Object.assign({}, base, { mode: 0, q2: { values: [3, 5, 6] }, r: { values: [8, 12] }, Ek: 1, att: 1 }),
        figure: (v, f) => sarkFig(f, { t: v.t, r: v.r, q2: v.q2, q2s: "−", att: 1 }, "sabit"),
        text: X((w) => w("Sınıf deneyinde {m} g kütleli, yükü bilinmeyen bir pinpon topu ince yalıtkan iple asılıdır. Topun hemen yanına, aynı seviyede ve {r} cm uzağa −{q2} μC yüklü bir metal küre yaklaştırılınca top küreye doğru çekilir, ip düşeyle tan θ = {t} yapacak şekilde durur. Aşağıdaki soruları cevaplayınız. (k = 9·10⁹ N·m²/C²)", "In a class experiment a table-tennis ball of mass {m} g with unknown charge hangs on a thin insulating thread. A metal sphere carrying −{q2} μC is brought {r} cm away at the same level; the ball is pulled towards it and rests with the thread making tan θ = {t} with the vertical. Answer the following questions. (k = 9·10⁹ N·m²/C²)", "Im Schulversuch hängt ein Tischtennisball der Masse {m} g mit unbekannter Ladung an einem dünnen isolierenden Faden. Nähert man in gleicher Höhe im Abstand {r} cm eine Metallkugel mit −{q2} μC, wird der Ball angezogen und ruht so, dass der Faden mit der Senkrechten tan θ = {t} bildet. Beantworte die folgenden Fragen. (k = 9·10⁹ N·m²/C²)"))
      },
      { // k3 iki özdeş küre aynı noktadan
        vars: Object.assign({}, base, { mode: 1, L: { values: [20, 30, 40] }, r: "2 * L * t / sqrt(1 + t ^ 2)", q2: 1, Ek: 1 }),
        figure: (v, f) => sarkFig(f, v, "ikiz"),
        text: X((w) => w("Kütleleri {m} g olan iki özdeş, yüklü küçük küre, aynı noktadan {L} cm uzunluğundaki ince yalıtkan ipler ile asılmıştır. Küreler birbirini iterek dengeye gelir ve her ip düşeyle tan θ = {t} olacak biçimde açılır. Aşağıdaki soruları cevaplayınız. (k = 9·10⁹ N·m²/C²; küreler arası uzaklık: r = 2·L·sinθ)", "Two identical charged small spheres of mass {m} g hang from the same point on thin insulating strings of length {L} cm. They repel each other and reach equilibrium with each string making tan θ = {t} with the vertical. Answer the following questions. (k = 9·10⁹ N·m²/C²; distance between the spheres: r = 2·L·sinθ)", "Zwei gleiche geladene kleine Kugeln der Masse {m} g hängen am selben Punkt an dünnen isolierenden Fäden der Länge {L} cm. Sie stoßen sich ab und stellen sich so ein, dass jeder Faden mit der Senkrechten tan θ = {t} bildet. Beantworte die folgenden Fragen. (k = 9·10⁹ N·m²/C²; Abstand der Kugeln: r = 2·L·sinθ)"))
      },
      { // k4 düzgün elektrik alan (E verilir)
        vars: Object.assign({}, base, { mode: 2, Ek: { values: [10, 20, 40] }, r: 1, q2: 1 }),
        figure: (v, f) => sarkFig(f, v, "levha"),
        text: X((w) => w("Kütlesi {m} g olan yüklü küçük bir küre ince bir yalıtkan iple asılarak, düşey ve paralel iki yüklü levha arasındaki yatay ve düzgün elektrik alana ({Ek} kN/C) konuyor. Küre dengede iken ip düşeyle tan θ = {t} yapıyor. Aşağıdaki soruları cevaplayınız.", "A small charged sphere of mass {m} g hangs on a thin insulating string in the horizontal uniform electric field ({Ek} kN/C) between two vertical, parallel charged plates. In equilibrium the string makes tan θ = {t} with the vertical. Answer the following questions.", "Eine kleine geladene Kugel der Masse {m} g hängt an einem dünnen isolierenden Faden im waagerechten homogenen elektrischen Feld ({Ek} kN/C) zwischen zwei senkrechten, parallelen geladenen Platten. Im Gleichgewicht bildet der Faden mit der Senkrechten tan θ = {t}. Beantworte die folgenden Fragen."))
      },
      { // k5 levha gerilimi ve uzaklığı verilir
        vars: Object.assign({}, base, { mode: 2, V: { values: [2, 3, 4] }, d: { values: [10, 20] }, Ek: "100 * V / d", r: 1, q2: 1 }),
        figure: (v, f) => sarkFig(f, v, "levha2"),
        text: X((w) => w("Kütlesi {m} g olan yüklü küçük bir küre ince bir yalıtkan iple, aralarındaki uzaklık {d} cm ve potansiyel farkı {V} kV olan düşey paralel iki levhanın arasına (düzgün alanda) asılıyor. Küre dengede iken ip düşeyle tan θ = {t} yapıyor. Aşağıdaki soruları cevaplayınız. (E = V / d)", "A small charged sphere of mass {m} g hangs on a thin insulating string between two vertical parallel plates {d} cm apart with a potential difference of {V} kV (uniform field). In equilibrium the string makes tan θ = {t} with the vertical. Answer the following questions. (E = V / d)", "Eine kleine geladene Kugel der Masse {m} g hängt an einem dünnen isolierenden Faden zwischen zwei senkrechten parallelen Platten im Abstand {d} cm mit einer Potentialdifferenz von {V} kV (homogenes Feld). Im Gleichgewicht bildet der Faden mit der Senkrechten tan θ = {t}. Beantworte die folgenden Fragen. (E = V / d)"))
      },
    ],
  });
})();
