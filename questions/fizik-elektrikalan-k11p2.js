// FİZİK · Elektrik alan (11. sınıf, açık uçlu) — k11p2 (#174): yüklü iletken kürenin alanı ve havanın
// delinme sınırı, düşey elektrik alanda yukarı atılan yüklü top, levhalı sığaçta yük–alan–enerji ve
// durum değişimi, paralel levhalar arasında saptırılan yüklü parçacığın ekrandaki toplam sapması.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k11p2.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });

  // ---------- şekil: yüklü iletken küre ve dışarıdaki P noktası (yatay ölçek gerçek oranda) ----------
  const kureFig = (f, v, o) => {
    const s = f.svg(340, 220), oran = v.r / v.R, Rp = Math.min(56, 228 / oran), cx = 88, cy = 98, Px = cx + oran * Rp, alttan = o.tip === "vdg" || o.tip === "ayak";
    if (o.tip === "vdg") s.add(f.rect(cx - 9, cy + Rp - 2, 18, 198 - cy - Rp, "obj", 2), f.rect(cx - 30, 196, 60, 12, "obj", 2), f.line(cx - 4, cy + Rp, cx - 4, 196, "thin"), f.line(cx + 4, cy + Rp, cx + 4, 196, "thin"));
    if (o.tip === "ip") s.add(f.tavan(cx - 34, cx + 34, 10), f.line(cx, 10, cx, cy - Rp));
    if (o.tip === "kanca") s.add(f.tavan(cx - 30, cx + 30, 10), f.line(cx, 10, cx, cy - Rp - 8), f.circle(cx, cy - Rp - 4, 4, "thin"));
    s.add(f.yukluKure(cx, cy, Rp, o.isaret, { n: Rp > 40 ? 10 : 8, ayak: o.tip === "ayak" ? 200 - cy - Rp : 0 }));
    const ex = cx + Rp * 0.707, ey = cy - Rp * 0.707;
    s.add(f.dot(cx, cy, 2.5), f.line(cx, cy, ex, ey, "thin"), f.text(ex + 6, ey - 8, "R", { a: "start", cls: "b", halo: true }),
      f.line(cx + Rp, cy, Px, cy, "thin"), f.dot(Px, cy, 3.5), f.text(Px, cy - 16, "P", { cls: "b", halo: true }),
      alttan ? f.dimH(cx, Px, cy - Rp - 16, "r", false, true) : f.dimH(cx, Px, cy + Rp + 18, "r", true, true));
    if (o.ust) s.add(f.text(334, alttan ? 210 : 18, o.ust, { a: "end", cls: "mut", halo: true }));
    return s;
  };

  QB.add({
    id: "fiz11-elektrikalan-iletken-kure-acik", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
    aile: "k11p2-iletken-kure", outcome: "FİZ.11.2.2",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "kN/C", answer: "90000 * Q / (R * R)", decimals: 0,
        text: L3("Kürenin yüzeyinin hemen dışındaki elektrik alanın büyüklüğü nedir? (k = 9·10⁹ N·m²/C²)", "What is the magnitude of the electric field just outside the surface of the sphere? (k = 9·10⁹ N·m²/C²)", "Wie groß ist das elektrische Feld direkt außerhalb der Kugeloberfläche? (k = 9·10⁹ N·m²/C²)"),
        solution: L3("Yük iletkenin dış yüzeyine düzgün dağılır; dışarıda alan, yük merkezde toplanmış gibidir: E = k·Q/R² = 9·10⁹ · {Q}·10⁻⁶ / ({=R/100:2})² = {=90000*Q/(R*R):1} kN/C.", "The charge spreads evenly over the outer surface; outside, the field is as if all the charge sat at the centre: E = k·Q/R² = 9·10⁹ · {Q}·10⁻⁶ / ({=R/100:2})² = {=90000*Q/(R*R):1} kN/C.", "Die Ladung verteilt sich gleichmäßig auf der Außenfläche; außen wirkt sie wie im Mittelpunkt vereinigt: E = k·Q/R² = 9·10⁹ · {Q}·10⁻⁶ / ({=R/100:2})² = {=90000*Q/(R*R):1} kN/C.") },
      { kind: "number", points: 2, unit: "kN/C", answer: "90000 * Q / (r * r)", decimals: 1,
        text: L3("Kürenin merkezinden r = {r} cm uzaklıktaki P noktasında elektrik alanın büyüklüğü nedir?", "What is the magnitude of the electric field at point P, r = {r} cm from the centre of the sphere?", "Wie groß ist das elektrische Feld im Punkt P im Abstand r = {r} cm vom Kugelmittelpunkt?"),
        solution: L3("E = k·Q/r² = 9·10⁹ · {Q}·10⁻⁶ / ({=r/100:2})² = {=90000*Q/(r*r):1} kN/C. Uzaklık {=r/R:2} katına çıktığı için alan, yüzeydeki alanın 1/{=(r/R)*(r/R):2} katıdır.", "E = k·Q/r² = 9·10⁹ · {Q}·10⁻⁶ / ({=r/100:2})² = {=90000*Q/(r*r):1} kN/C. The distance is {=r/R:2} times larger, so the field is 1/{=(r/R)*(r/R):2} of the surface value.", "E = k·Q/r² = 9·10⁹ · {Q}·10⁻⁶ / ({=r/100:2})² = {=90000*Q/(r*r):1} kN/C. Der Abstand ist {=r/R:2}-mal so groß, also ist das Feld 1/{=(r/R)*(r/R):2} des Werts an der Oberfläche.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Sıfırdır; yükler iletkenin dış yüzeyinde toplanır", "It is zero; the charges sit on the outer surface of the conductor", "Es ist null; die Ladungen sitzen auf der Außenfläche des Leiters"),
          L3("Yüzeyin hemen dışındaki alana eşittir", "It equals the field just outside the surface", "Es ist gleich dem Feld direkt außerhalb der Oberfläche"),
          L3("Merkeze yaklaştıkça büyür", "It grows towards the centre", "Es wird zum Mittelpunkt hin größer")),
        text: L3("Kürenin içindeki bir noktada (merkezde ya da yüzeye yakın) elektrik alan için hangisi doğrudur?", "Which statement is true for the electric field at a point inside the sphere (at the centre or near the surface)?", "Welche Aussage gilt für das elektrische Feld an einem Punkt im Inneren der Kugel (im Mittelpunkt oder nahe der Oberfläche)?"),
        solution: L3("Durgun yüklü bir iletkenin içinde alan sıfırdır; alan olsaydı iletkendeki serbest yükler hareket ederdi.", "Inside a charged conductor at rest the field is zero; otherwise the free charges in the conductor would move.", "Im Inneren eines geladenen Leiters im Gleichgewicht ist das Feld null; sonst würden sich die freien Ladungen bewegen.") },
      { kind: "number", points: 3, unit: "μC", answer: "R * R / 30", decimals: 1,
        text: L3("Kuru hava, alan şiddeti 3·10⁶ N/C olunca iletken hâle gelir ve yük havaya boşalır. Bu küre, yüzeyinde boşalma olmadan en fazla ne kadar yük taşıyabilir?", "Dry air becomes conducting when the field strength reaches 3·10⁶ N/C, and the charge leaks into the air. What is the largest charge this sphere can hold without a discharge at its surface?", "Trockene Luft wird bei einer Feldstärke von 3·10⁶ N/C leitend, und die Ladung entweicht in die Luft. Wie viel Ladung kann diese Kugel höchstens tragen, ohne dass sich an ihrer Oberfläche eine Entladung bildet?"),
        partial: [{ points: 1, text: L3("En büyük alanın yüzeyde olduğunu belirtip k·Q/R² = 3·10⁶ N/C eşitliğini kurar.", "States that the field is largest at the surface and sets k·Q/R² = 3·10⁶ N/C.", "Erkennt, dass das Feld an der Oberfläche am größten ist, und setzt k·Q/R² = 3·10⁶ N/C an.") }],
        solution: L3("Q<sub>en büyük</sub> = E·R²/k = 3·10⁶ · ({=R/100:2})² / (9·10⁹) = {=R*R/30:2} μC.", "Q<sub>max</sub> = E·R²/k = 3·10⁶ · ({=R/100:2})² / (9·10⁹) = {=R*R/30:2} μC.", "Q<sub>max</sub> = E·R²/k = 3·10⁶ · ({=R/100:2})² / (9·10⁹) = {=R*R/30:2} μC.") },
    ],
    scenarios: [
      { // k1 Van de Graaff üretecinin kubbesi
        vars: { rot: "0", ans: "1", R: { values: [15, 20] }, Q: { values: [1, 1.5, 2] }, r: { values: [40, 50, 60] } },
        figure: (v, f) => kureFig(f, v, { tip: "vdg", isaret: "+", ust: FC(f, "Van de Graaff üreteci", "Van de Graaff generator", "Van-de-Graaff-Generator") }),
        text: X((w) => w("Bir okul laboratuvarındaki Van de Graaff üretecinin metal kubbesi, yarıçapı R = {R} cm olan bir küre gibi düşünülebilir. Üreteç çalıştırıldığında kubbe +{Q} μC yükle yükleniyor. P noktası kubbenin merkezinden r = {r} cm uzaktadır. Aşağıdaki soruları cevaplayınız.",
          "The metal dome of a Van de Graaff generator in a school laboratory can be treated as a sphere of radius R = {R} cm. When the generator runs, the dome gains a charge of +{Q} μC. Point P is r = {r} cm from the centre of the dome. Answer the questions below.",
          "Die Metallkuppel eines Van-de-Graaff-Generators in einem Schullabor kann als Kugel mit dem Radius R = {R} cm betrachtet werden. Im Betrieb lädt sich die Kuppel mit +{Q} μC auf. Der Punkt P ist r = {r} cm vom Mittelpunkt der Kuppel entfernt. Beantworte die folgenden Fragen.")),
      },
      { // k2 yalıtkan ayak üstünde alüminyum küre, eksi yüklü
        vars: { rot: "1", ans: "3", R: { values: [5, 6] }, Q: { values: [0.05, 0.1, 0.15] }, r: { values: [10, 12, 15] } },
        parts: [{}, { decimals: 1 }, {}, { decimals: 2 }],
        figure: (v, f) => kureFig(f, v, { tip: "ayak", isaret: "−", ust: FC(f, "yalıtkan ayak", "insulating stand", "isolierender Fuß") }),
        text: X((w) => w("Yalıtkan bir ayak üstünde duran, yarıçapı R = {R} cm olan içi boş alüminyum bir küreye, kürk ile sürtülmüş bir çubuk dokundurularak −{Q} μC yük veriliyor. P noktası kürenin merkezinden r = {r} cm uzaktadır. Aşağıdaki soruları cevaplayınız (büyüklükleri sorunuz).",
          "A hollow aluminium sphere of radius R = {R} cm stands on an insulating stand. A rod rubbed with fur is touched to it, giving it a charge of −{Q} μC. Point P is r = {r} cm from the centre of the sphere. Answer the questions below (give magnitudes).",
          "Eine hohle Aluminiumkugel mit dem Radius R = {R} cm steht auf einem isolierenden Fuß. Ein mit Fell geriebener Stab wird an sie gehalten, wodurch sie die Ladung −{Q} μC erhält. Der Punkt P ist r = {r} cm vom Kugelmittelpunkt entfernt. Beantworte die folgenden Fragen (gib Beträge an).")),
      },
      { // k3 ipek ipliğe asılı, folyo kaplı pinpon topu (nC)
        vars: { rot: "2", ans: "2", R: "2", Q: { values: [0.002, 0.004, 0.006] }, r: { values: [5, 6, 8] } },
        parts: [{ decimals: 0 }, { decimals: 1 }, {}, { unit: "nC", answer: "R * R / 30 * 1000", decimals: 0 }],
        figure: (v, f) => kureFig(f, v, { tip: "ip", isaret: "+", ust: FC(f, "ipek iplik", "silk thread", "Seidenfaden") }),
        text: X((w) => w("Alüminyum folyoyla kaplanmış, yarıçapı R = {R} cm olan bir pinpon topu ipek bir iplikle tavana asılmıştır. Topa +{=Q*1000:0} nC yük veriliyor (1 nC = 10⁻³ μC). P noktası topun merkezinden r = {r} cm uzaktadır. Aşağıdaki soruları cevaplayınız; son soruda yükü nC cinsinden veriniz.",
          "A table-tennis ball of radius R = {R} cm, covered in aluminium foil, hangs from the ceiling on a silk thread. The ball is given a charge of +{=Q*1000:0} nC (1 nC = 10⁻³ μC). Point P is r = {r} cm from the centre of the ball. Answer the questions below; give the charge in the last question in nC.",
          "Ein mit Alufolie überzogener Tischtennisball mit dem Radius R = {R} cm hängt an einem Seidenfaden von der Decke. Der Ball erhält die Ladung +{=Q*1000:0} nC (1 nC = 10⁻³ μC). Der Punkt P ist r = {r} cm vom Mittelpunkt des Balls entfernt. Beantworte die folgenden Fragen; gib die Ladung in der letzten Frage in nC an.")),
      },
      { // k4 yüksek gerilim laboratuvarında tavandan asılı büyük küre
        vars: { rot: "0", ans: "1", R: { values: [40, 50] }, Q: { values: [10, 20, 30] }, r: { values: [100, 150, 200] } },
        parts: [{}, { decimals: 1 }, {}, { decimals: 0 }],
        figure: (v, f) => kureFig(f, v, { tip: "kanca", isaret: "+", ust: FC(f, "yüksek gerilim laboratuvarı", "high-voltage laboratory", "Hochspannungslabor") }),
        text: X((w) => w("Bir yüksek gerilim laboratuvarında yarıçapı R = {R} cm olan büyük bir metal küre, yalıtkan bir askıyla tavana asılmıştır. Deney sırasında küre +{Q} μC yükle yüklü. Kürenin merkezinden r = {r} cm uzaktaki P noktasında bir ölçüm yapılacaktır. Aşağıdaki soruları cevaplayınız.",
          "In a high-voltage laboratory a large metal sphere of radius R = {R} cm hangs from the ceiling on an insulating hanger. During the experiment the sphere carries a charge of +{Q} μC. A measurement is to be made at point P, r = {r} cm from the centre of the sphere. Answer the questions below.",
          "In einem Hochspannungslabor hängt eine große Metallkugel mit dem Radius R = {R} cm an einer isolierenden Aufhängung von der Decke. Während des Versuchs trägt die Kugel die Ladung +{Q} μC. Im Punkt P, r = {r} cm vom Kugelmittelpunkt entfernt, soll gemessen werden. Beantworte die folgenden Fragen.")),
      },
      { // k5 halıda yürüyen çocuğun dokunduğu metal yılbaşı süsü (nC)
        vars: { rot: "1", ans: "3", R: { values: [3, 4] }, Q: { values: [0.01, 0.02, 0.03] }, r: { values: [6, 8, 10] } },
        parts: [{ decimals: 0 }, { decimals: 1 }, {}, { unit: "nC", answer: "R * R / 30 * 1000", decimals: 0 }],
        figure: (v, f) => kureFig(f, v, { tip: "kanca", isaret: "−", ust: FC(f, "metal süs", "metal ornament", "Metallkugel (Schmuck)") }),
        text: X((w) => w("Yün halıda yürüyerek yüklenen bir çocuk, ağaca yalıtkan bir kurdeleyle asılı, yarıçapı R = {R} cm olan metal bir yılbaşı süsüne dokunuyor ve süs −{=Q*1000:0} nC yük alıyor (1 nC = 10⁻³ μC). P noktası süsün merkezinden r = {r} cm uzaktadır. Aşağıdaki soruları cevaplayınız (büyüklükleri sorunuz); son soruda yükü nC cinsinden veriniz.",
          "A child who has become charged by walking on a wool carpet touches a metal Christmas ornament of radius R = {R} cm hanging from the tree on an insulating ribbon, and the ornament gets a charge of −{=Q*1000:0} nC (1 nC = 10⁻³ μC). Point P is r = {r} cm from the centre of the ornament. Answer the questions below (give magnitudes); give the charge in the last question in nC.",
          "Ein Kind, das sich beim Gehen über einen Wollteppich aufgeladen hat, berührt eine Metallkugel des Weihnachtsschmucks mit dem Radius R = {R} cm, die an einem isolierenden Band am Baum hängt; die Kugel erhält die Ladung −{=Q*1000:0} nC (1 nC = 10⁻³ μC). Der Punkt P ist r = {r} cm vom Mittelpunkt der Kugel entfernt. Beantworte die folgenden Fragen (gib Beträge an); gib die Ladung in der letzten Frage in nC an.")),
      },
    ],
  });

  // ---------- şekil: yatay iki levha arasında düşey alan; alttan yukarı atılan yüklü top ----------
  const levhaFig = (f, v, o) => {
    const s = f.svg(340, 220), aside = v.Ey > 0;            // Ey > 0: alan aşağı (üst levha +)
    s.add(f.rect(60, 22, 240, 8, "obj", 2), f.rect(60, 172, 240, 8, "obj", 2));
    for (let i = 0; i < 7; i++) { const x = 78 + i * 34; s.add(f.text(x, 14, aside ? "+" : "−", { cls: "b" }), f.text(x, 192, aside ? "−" : "+", { cls: "b" })); }
    for (const x of [96, 132, 222, 258]) s.add(aside ? f.arrow(x, 44, x, 158, "acc", 8) : f.arrow(x, 158, x, 44, "acc", 8));
    s.add(f.text(266, 101, "E", { a: "start", cls: "b", halo: true }),
      f.yuk(178, 152, v.qs, { r: 9, size: 11 }), f.arrow(178, 140, 178, 86, "ln", 8), f.text(186, 100, "v₀", { a: "start", cls: "b", halo: true }));
    if (o.alt) s.add(f.text(334, 210, o.alt, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  const aExpr = "g + s * q * E / m";

  QB.add({
    id: "fiz11-elektrikalan-yuklu-top-atis-acik", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k11p2-yuklu-top-atis", outcome: "FİZ.11.2.2",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "mN", answer: "q * E", decimals: 1,
        text: L3("Topa etki eden elektriksel kuvvetin büyüklüğü nedir?", "What is the magnitude of the electric force on the ball?", "Wie groß ist die elektrische Kraft auf den Ball?"),
        solution: L3("F = q·E = {q}·10⁻⁶ C · {E}·10³ N/C = {=q*E:2} mN.", "F = q·E = {q}·10⁻⁶ C · {E}·10³ N/C = {=q*E:2} mN.", "F = q·E = {q}·10⁻⁶ C · {E}·10³ N/C = {=q*E:2} mN.") },
      { kind: "number", points: 3, unit: "m/s²", answer: aExpr, decimals: 1,
        text: L3("Top havadayken ivmesinin büyüklüğü nedir? (Hava direnci yok.)", "While the ball is in the air, what is the magnitude of its acceleration? (No air resistance.)", "Wie groß ist die Beschleunigung des Balls, solange er fliegt? (Kein Luftwiderstand.)"),
        partial: [{ points: 1, text: L3("Elektriksel kuvvetin yönünü (yük işareti ve alan yönünden) doğru belirler.", "Finds the direction of the electric force correctly (from the sign of the charge and the direction of the field).", "Bestimmt die Richtung der elektrischen Kraft richtig (aus dem Vorzeichen der Ladung und der Feldrichtung).") }],
        solution: L3("Elektriksel kuvvet {if:s > 0|aşağı, ağırlıkla aynı yönde|yukarı, ağırlığa zıt yönde}dir: a = g {if:s > 0|+|−} F/m = {g} {if:s > 0|+|−} {=q*E:2} mN / {m} g = {=" + aExpr + ":2} m/s² (aşağı).", "The electric force points {if:s > 0|down, in the same direction as the weight|up, opposite to the weight}: a = g {if:s > 0|+|−} F/m = {g} {if:s > 0|+|−} {=q*E:2} mN / {m} g = {=" + aExpr + ":2} m/s² (downwards).", "Die elektrische Kraft zeigt {if:s > 0|nach unten, wie die Gewichtskraft|nach oben, gegen die Gewichtskraft}: a = g {if:s > 0|+|−} F/m = {g} {if:s > 0|+|−} {=q*E:2} mN / {m} g = {=" + aExpr + ":2} m/s² (nach unten).") },
      { kind: "number", points: 2, unit: "cm", answer: "100 * v0 * v0 / (2 * (" + aExpr + "))", decimals: 1,
        text: L3("Top atıldığı noktadan en fazla ne kadar yükselir?", "What is the greatest height the ball reaches above the launch point?", "Wie hoch steigt der Ball höchstens über den Abwurfpunkt?"),
        solution: L3("h = v₀² / (2a) = {v0}² / (2 · {=" + aExpr + ":2}) = {=v0*v0/(2*(" + aExpr + ")):4} m = {=100*v0*v0/(2*(" + aExpr + ")):1} cm.", "h = v₀² / (2a) = {v0}² / (2 · {=" + aExpr + ":2}) = {=v0*v0/(2*(" + aExpr + ")):4} m = {=100*v0*v0/(2*(" + aExpr + ")):1} cm.", "h = v₀² / (2a) = {v0}² / (2 · {=" + aExpr + ":2}) = {=v0*v0/(2*(" + aExpr + ")):4} m = {=100*v0*v0/(2*(" + aExpr + ")):1} cm.") },
      { kind: "number", points: 2, unit: "s", answer: "2 * v0 / (" + aExpr + ")", decimals: 2,
        text: L3("Top atıldıktan kaç saniye sonra atıldığı noktaya geri döner?", "How many seconds after the launch does the ball return to the launch point?", "Nach wie vielen Sekunden kehrt der Ball zum Abwurfpunkt zurück?"),
        solution: L3("Çıkış ve iniş süreleri eşittir: t = 2v₀ / a = 2 · {v0} / {=" + aExpr + ":2} = {=2*v0/(" + aExpr + "):2} s.", "Rising and falling take equal times: t = 2v₀ / a = 2 · {v0} / {=" + aExpr + ":2} = {=2*v0/(" + aExpr + "):2} s.", "Steigen und Fallen dauern gleich lang: t = 2v₀ / a = 2 · {v0} / {=" + aExpr + ":2} = {=2*v0/(" + aExpr + "):2} s.") },
    ],
    scenarios: [
      { // k1 + yüklü top, alan aşağı → kuvvet aşağı
        vars: { g: "10", s: "1", qs: "1", Ey: "1", m: { values: [2, 4] }, q: { values: [0.5, 1] }, E: { values: [10, 20, 30] }, v0: { values: [2, 3] } },
        figure: (v, f) => levhaFig(f, v, {}),
        text: X((w) => w("Yatay ve geniş iki metal levha arasında aşağı yönlü, büyüklüğü E = {E} kN/C olan düzgün bir elektrik alan vardır. Kütlesi {m} g ve yükü +{q} μC olan küçük bir plastik top, alttaki levhanın yakınından v₀ = {v0} m/s hızla düşey yukarı atılıyor. Levhalar arası top üstteki levhaya ulaşmayacak kadar geniştir. Aşağıdaki soruları cevaplayınız (g = 10 m/s²).",
          "Between two wide horizontal metal plates there is a uniform downward electric field of magnitude E = {E} kN/C. A small plastic ball of mass {m} g and charge +{q} μC is thrown straight up from near the lower plate at v₀ = {v0} m/s. The gap is large enough that the ball does not reach the upper plate. Answer the questions below (g = 10 m/s²).",
          "Zwischen zwei breiten waagerechten Metallplatten herrscht ein homogenes, nach unten gerichtetes elektrisches Feld der Stärke E = {E} kN/C. Ein kleiner Kunststoffball mit der Masse {m} g und der Ladung +{q} μC wird nahe der unteren Platte mit v₀ = {v0} m/s senkrecht nach oben geworfen. Der Plattenabstand ist so groß, dass der Ball die obere Platte nicht erreicht. Beantworte die folgenden Fragen (g = 10 m/s²).")),
      },
      { // k2 − yüklü boncuk, alan aşağı → kuvvet yukarı
        vars: { g: "10", s: "-1", qs: "-1", Ey: "1", m: { values: [5, 8] }, q: { values: [1, 2] }, E: { values: [10, 15, 20] }, v0: { values: [1, 1.5, 2] } },
        where: "g - q * E / m >= 2",
        figure: (v, f) => levhaFig(f, v, {}),
        text: X((w) => w("Bir elektrostatik deney düzeneğinde yatay iki levha arasında aşağı yönlü, E = {E} kN/C büyüklüğünde düzgün bir alan oluşturulmuştur. Kütlesi {m} g olan metal kaplı bir boncuk −{q} μC yükle yüklenip alttaki levhanın yakınından v₀ = {v0} m/s hızla düşey yukarı fırlatılıyor; boncuk üstteki levhaya ulaşmıyor. Aşağıdaki soruları cevaplayınız (g = 10 m/s²).",
          "In an electrostatics set-up, a uniform downward field of magnitude E = {E} kN/C is produced between two horizontal plates. A metal-coated bead of mass {m} g is given a charge of −{q} μC and launched straight up from near the lower plate at v₀ = {v0} m/s; the bead does not reach the upper plate. Answer the questions below (g = 10 m/s²).",
          "In einem Elektrostatikversuch wird zwischen zwei waagerechten Platten ein homogenes, nach unten gerichtetes Feld der Stärke E = {E} kN/C erzeugt. Eine metallbeschichtete Perle der Masse {m} g wird mit −{q} μC geladen und nahe der unteren Platte mit v₀ = {v0} m/s senkrecht nach oben geschossen; sie erreicht die obere Platte nicht. Beantworte die folgenden Fragen (g = 10 m/s²).")),
      },
      { // k3 + yüklü top, alan yukarı, vakum odası → kuvvet yukarı
        vars: { g: "10", s: "-1", qs: "1", Ey: "-1", m: { values: [1, 2] }, q: { values: [0.2, 0.4] }, E: { values: [20, 30, 40] }, v0: { values: [1, 2] } },
        where: "g - q * E / m >= 2",
        figure: (v, f) => levhaFig(f, v, { alt: FC(f, "vakum odası", "vacuum chamber", "Vakuumkammer") }),
        text: X((w) => w("Havası boşaltılmış bir vakum odasında yatay iki levha arasında yukarı yönlü, E = {E} kN/C büyüklüğünde düzgün bir elektrik alan vardır. Kütlesi {m} g ve yükü +{q} μC olan küçük bir küre, uzaktan kumandalı bir yayla alttaki levhanın yakınından v₀ = {v0} m/s hızla düşey yukarı atılıyor. Küre üstteki levhaya ulaşmıyor. Aşağıdaki soruları cevaplayınız (g = 10 m/s²).",
          "In an evacuated vacuum chamber there is a uniform upward electric field of magnitude E = {E} kN/C between two horizontal plates. A small sphere of mass {m} g and charge +{q} μC is launched straight up from near the lower plate at v₀ = {v0} m/s by a remotely triggered spring. The sphere does not reach the upper plate. Answer the questions below (g = 10 m/s²).",
          "In einer luftleer gepumpten Vakuumkammer herrscht zwischen zwei waagerechten Platten ein homogenes, nach oben gerichtetes elektrisches Feld der Stärke E = {E} kN/C. Eine kleine Kugel mit der Masse {m} g und der Ladung +{q} μC wird von einer ferngesteuerten Feder nahe der unteren Platte mit v₀ = {v0} m/s senkrecht nach oben geschossen. Sie erreicht die obere Platte nicht. Beantworte die folgenden Fragen (g = 10 m/s²).")),
      },
      { // k4 Ay yüzeyinde, + yüklü, alan aşağı (g = 1,6)
        vars: { g: "1.6", s: "1", qs: "1", Ey: "1", m: { values: [2, 3] }, q: { values: [0.1, 0.2] }, E: { values: [10, 20] }, v0: { values: [1, 2] } },
        figure: (v, f) => levhaFig(f, v, { alt: FC(f, "Ay yüzeyi: g = 1,6 m/s²", "Moon's surface: g = 1.6 m/s²", "Mondoberfläche: g = 1,6 m/s²") }),
        text: X((w) => w("Ay yüzeyine kurulan bir deney kutusunda yatay iki levha arasında aşağı yönlü, E = {E} kN/C büyüklüğünde düzgün bir elektrik alan vardır. Kütlesi {m} g ve yükü +{q} μC olan bir bilye, alttaki levhanın yakınından v₀ = {v0} m/s hızla düşey yukarı atılıyor; bilye üstteki levhaya ulaşmıyor. Ay'da hava yoktur ve g = 1,6 m/s²'dir. Aşağıdaki soruları cevaplayınız.",
          "In an experiment box set up on the Moon's surface there is a uniform downward electric field of magnitude E = {E} kN/C between two horizontal plates. A marble of mass {m} g and charge +{q} μC is thrown straight up from near the lower plate at v₀ = {v0} m/s; it does not reach the upper plate. There is no air on the Moon and g = 1.6 m/s². Answer the questions below.",
          "In einem auf der Mondoberfläche aufgebauten Versuchskasten herrscht zwischen zwei waagerechten Platten ein homogenes, nach unten gerichtetes elektrisches Feld der Stärke E = {E} kN/C. Eine Murmel mit der Masse {m} g und der Ladung +{q} μC wird nahe der unteren Platte mit v₀ = {v0} m/s senkrecht nach oben geworfen; sie erreicht die obere Platte nicht. Auf dem Mond gibt es keine Luft, und g = 1,6 m/s². Beantworte die folgenden Fragen.")),
      },
      { // k5 − yüklü top, alan yukarı → kuvvet aşağı
        vars: { g: "10", s: "1", qs: "-1", Ey: "-1", m: { values: [4, 6] }, q: { values: [0.5, 1] }, E: { values: [20, 40] }, v0: { values: [3, 4] } },
        figure: (v, f) => levhaFig(f, v, {}),
        text: X((w) => w("Bir fizik kulübünün kurduğu düzenekte yatay iki levha arasında yukarı yönlü, E = {E} kN/C büyüklüğünde düzgün bir alan vardır. Kütlesi {m} g olan, yünlü kumaşa sürtülerek −{q} μC yüklenmiş bir köpük top, alttaki levhanın yakınından v₀ = {v0} m/s hızla düşey yukarı atılıyor; top üstteki levhaya ulaşmıyor. Hava direncini önemsemeyiniz. Aşağıdaki soruları cevaplayınız (g = 10 m/s²).",
          "In a set-up built by a physics club there is a uniform upward field of magnitude E = {E} kN/C between two horizontal plates. A foam ball of mass {m} g, charged to −{q} μC by rubbing it on wool, is thrown straight up from near the lower plate at v₀ = {v0} m/s; it does not reach the upper plate. Ignore air resistance. Answer the questions below (g = 10 m/s²).",
          "In einem Aufbau einer Physik-AG herrscht zwischen zwei waagerechten Platten ein homogenes, nach oben gerichtetes Feld der Stärke E = {E} kN/C. Ein Schaumstoffball mit der Masse {m} g, durch Reiben an Wolle auf −{q} μC geladen, wird nahe der unteren Platte mit v₀ = {v0} m/s senkrecht nach oben geworfen; er erreicht die obere Platte nicht. Vernachlässige den Luftwiderstand. Beantworte die folgenden Fragen (g = 10 m/s²).")),
      },
    ],
  });

  // ---------- şekil: paralel levhalı sığaç; üretece bağlı ya da açık anahtarla ayrılmış ----------
  const sigacFig = (f, v, o) => {
    const s = f.svg(340, 222);
    if (o.yatay) {                                   // yatay levhalar (üst/alt), solda üreteç
      s.add(f.rect(150, 70, 150, 6, "obj", 1), f.rect(150, 124, 150, 6, "obj", 1));
      for (const x of [180, 225, 270]) s.add(f.arrow(x, 80, x, 120, "acc", 7));
      s.add(f.polyline([[150, 73], [60, 73], [60, 172], [80, 172]]), f.battery(80, 172, 120, 172, ""), f.polyline([[120, 172], [225, 172], [225, 130]]),
        f.text(100, 198, "V", { cls: "b", halo: true }),
        f.dimV(312, 76, 124, "d", false, true), f.text(225, 56, "C", { cls: "b", halo: true }));
    } else {
      s.add(f.rect(150, 46, 6, 100, "obj", 1), f.rect(196, 46, 6, 100, "obj", 1));
      for (const y of [70, 96, 122]) s.add(f.arrow(160, y, 192, y, "acc", 7));
      s.add(f.polyline([[150, 96], [90, 96], [90, 192], [100, 192]]), f.battery(100, 192, 140, 192, ""), f.line(140, 192, 220, 192),
        f.polyline([[202, 96], [262, 96], [262, 192], [244, 192]]), f.text(120, 216, "V", { cls: "b", halo: true }),
        f.dimH(156, 196, 160, "d", true, true), f.text(142, 54, "C", { a: "end", cls: "b", halo: true }));
      s.add(o.acik ? f.switchOpen(220, 192, 244, "") : f.line(220, 192, 244, 192));
      if (o.acik) s.add(f.text(232, 214, FC(f, "anahtar", "switch", "Schalter"), { cls: "mut", halo: true }));
    }
    if (o.ust) s.add(f.text(8, 18, o.ust, { a: "start", cls: "mut", halo: true }));
    return s;
  };
  const Uexpr = "cU * 0.5 * C * V * V / 1000";

  QB.add({
    id: "fiz11-elektrikalan-sigac-durum-acik", subject: "fizik", topic: "elektrikalan", grade: 11, level: 2,
    aile: "k11p2-sigac-durum", outcome: "FİZ.11.2.2",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "nC", answer: "C * V", decimals: 0,
        text: L3("Sığaç dolduğunda levhalarından birindeki yükün büyüklüğü nedir?", "When the capacitor is fully charged, what is the magnitude of the charge on one of its plates?", "Wie groß ist der Betrag der Ladung auf einer Platte, wenn der Kondensator vollständig geladen ist?"),
        solution: L3("Q = C·V = {C} nF · {V} V = {=C*V:2} nC.", "Q = C·V = {C} nF · {V} V = {=C*V:2} nC.", "Q = C·V = {C} nF · {V} V = {=C*V:2} nC.") },
      { kind: "number", points: 2, unit: "kN/C", answer: "V / d", decimals: 0,
        text: L3("Levhalar arasındaki düzgün elektrik alanın büyüklüğü nedir?", "What is the magnitude of the uniform electric field between the plates?", "Wie groß ist das homogene elektrische Feld zwischen den Platten?"),
        solution: L3("E = V / d = {V} V / {d}·10⁻³ m = {=V/d:2} kN/C.", "E = V / d = {V} V / {d}·10⁻³ m = {=V/d:2} kN/C.", "E = V / d = {V} V / {d}·10⁻³ m = {=V/d:2} kN/C.") },
      { kind: "number", points: 2, unit: "μJ", answer: Uexpr, decimals: 1,
        text: L3("Sığaçta depolanan elektriksel enerji nedir?", "How much electrical energy is stored in the capacitor?", "Wie viel elektrische Energie ist im Kondensator gespeichert?"),
        solution: L3("U = ½·C·V² = ½ · {C}·10⁻⁹ · {V}² = {=0.5*C*V*V/1000:4} μJ.", "U = ½·C·V² = ½ · {C}·10⁻⁹ · {V}² = {=0.5*C*V*V/1000:4} μJ.", "U = ½·C·V² = ½ · {C}·10⁻⁹ · {V}² = {=0.5*C*V*V/1000:4} μJ.") },
      { kind: "number", points: 3, unit: "μJ", answer: Uexpr + " * (bagli / kk + (1 - bagli) * kk)", decimals: 1,
        text: L3("Metinde anlatılan değişiklikten sonra sığaçta depolanan enerji ne olur?", "After the change described in the text, how much energy is stored in the capacitor?", "Wie viel Energie ist nach der im Text beschriebenen Änderung im Kondensator gespeichert?"),
        partial: [{ points: 1, text: L3("Üreteçten ayrılan sığaçta yükün, üretece bağlı sığaçta gerilimin sabit kaldığını belirtir ve yeni sığayı bulur.", "States that the charge stays constant on a disconnected capacitor and the voltage stays constant on a connected one, and finds the new capacitance.", "Gibt an, dass bei abgetrenntem Kondensator die Ladung und bei angeschlossenem die Spannung konstant bleibt, und bestimmt die neue Kapazität.") }],
        solution: L3("Yeni sığa C' = C / {kk} = {=C/kk:3} nF. {if:bagli == 1|Üreteç bağlı, V sabit: U' = ½·C'·V² = U / {kk}|Üreteç ayrık, Q sabit: U' = Q² / (2C') = U · {kk}} = {=" + Uexpr + " * (bagli / kk + (1 - bagli) * kk):3}.", "New capacitance C' = C / {kk} = {=C/kk:3} nF. {if:bagli == 1|Battery connected, V constant: U' = ½·C'·V² = U / {kk}|Battery disconnected, Q constant: U' = Q² / (2C') = U · {kk}} = {=" + Uexpr + " * (bagli / kk + (1 - bagli) * kk):3}.", "Neue Kapazität C' = C / {kk} = {=C/kk:3} nF. {if:bagli == 1|Batterie angeschlossen, V konstant: U' = ½·C'·V² = U / {kk}|Batterie abgetrennt, Q konstant: U' = Q² / (2C') = U · {kk}} = {=" + Uexpr + " * (bagli / kk + (1 - bagli) * kk):3}.") },
    ],
    scenarios: [
      { // k1 laboratuvar sığacı: doldurulup ayrılıyor, aralık 2 katı
        vars: { cU: "1", bagli: "0", kk: "2", C: { values: [0.2, 0.3, 0.4] }, V: { values: [100, 200, 300] }, d: { values: [1, 2] } },
        parts: [{ decimals: 0 }, { decimals: 0 }, { decimals: 1 }, { decimals: 1 }],
        figure: (v, f) => sigacFig(f, v, { acik: true, ust: FC(f, "anahtar açıldı, sonra d → 2d", "switch opened, then d → 2d", "Schalter geöffnet, dann d → 2d") }),
        text: X((w) => w("Hava aralıklı bir laboratuvar sığacının sığası C = {C} nF, levhaları arasındaki uzaklık d = {d} mm'dir. Sığaç V = {V} V'luk üretece bağlanıp tamamen dolduruluyor. Ardından anahtar açılarak üreteçten ayrılıyor ve yalıtkan saplarından tutulan levhalar arasındaki uzaklık iki katına çıkarılıyor (bu durumda sığa yarıya iner). Aşağıdaki soruları cevaplayınız.",
          "An air-gap laboratory capacitor has capacitance C = {C} nF and a plate separation of d = {d} mm. It is connected to a V = {V} V battery and fully charged. The switch is then opened to disconnect it from the battery, and the plates, held by their insulating handles, are pulled apart to twice the separation (which halves the capacitance). Answer the questions below.",
          "Ein Laborkondensator mit Luftspalt hat die Kapazität C = {C} nF und den Plattenabstand d = {d} mm. Er wird an eine Batterie mit V = {V} V angeschlossen und vollständig geladen. Dann wird der Schalter geöffnet, sodass er von der Batterie getrennt ist, und die Platten werden an ihren isolierenden Griffen auf den doppelten Abstand gebracht (dabei halbiert sich die Kapazität). Beantworte die folgenden Fragen.")),
      },
      { // k2 kondansatör mikrofonu: bağlı, diyafram yaklaşınca d yarıya (kk = 0,5)
        vars: { cU: "1000", bagli: "1", kk: "0.5", C: { values: [0.05, 0.1] }, V: { values: [24, 48] }, d: { values: [0.02, 0.04] } },
        where: "V / d <= 2500",
        parts: [{ decimals: 1 }, { decimals: 0 }, { unit: "nJ", decimals: 1 }, { unit: "nJ", decimals: 1 }],
        figure: (v, f) => sigacFig(f, v, { ust: FC(f, "kondansatör mikrofonu (diyafram + arka levha)", "condenser microphone (diaphragm + back plate)", "Kondensatormikrofon (Membran + Gegenplatte)") }),
        text: X((w) => w("Bir kondansatör mikrofonunda ince metal diyafram ile arka levha bir sığaç oluşturur. Sığa C = {C} nF, levhalar arası uzaklık d = {d} mm'dir ve sığaç sürekli V = {V} V'luk bir kaynağa bağlıdır. Güçlü bir ses dalgası diyaframı itip levhalar arasındaki uzaklığı bir an için yarıya indiriyor (bu durumda sığa iki katına çıkar). Aşağıdaki soruları cevaplayınız; enerjileri nJ cinsinden veriniz.",
          "In a condenser microphone a thin metal diaphragm and a back plate form a capacitor. Its capacitance is C = {C} nF, the plate separation is d = {d} mm, and it stays connected to a V = {V} V supply. A loud sound wave pushes the diaphragm and for a moment halves the separation (which doubles the capacitance). Answer the questions below; give energies in nJ.",
          "In einem Kondensatormikrofon bilden eine dünne Metallmembran und eine Gegenplatte einen Kondensator. Die Kapazität beträgt C = {C} nF, der Plattenabstand d = {d} mm, und er bleibt an eine Spannungsquelle mit V = {V} V angeschlossen. Eine laute Schallwelle drückt die Membran und halbiert kurzzeitig den Abstand (die Kapazität verdoppelt sich dabei). Beantworte die folgenden Fragen; gib Energien in nJ an.")),
      },
      { // k3 yüksek gerilim: büyük levhalar, ayrılıp aralık 3 katı (mJ, μC)
        vars: { cU: "0.001", bagli: "0", kk: "3", C: { values: [1, 2] }, V: { values: [5000, 10000] }, d: { values: [5, 10] } },
        where: "V / d <= 2000",
        parts: [{ unit: "μC", answer: "C * V / 1000", decimals: 0 }, { decimals: 0 }, { unit: "mJ", decimals: 0 }, { unit: "mJ", decimals: 0 }],
        figure: (v, f) => sigacFig(f, v, { yatay: true, ust: FC(f, "üreteç ayrıldı, sonra d → 3d", "supply removed, then d → 3d", "Quelle getrennt, dann d → 3d") }),
        text: X((w) => w("Bir yüksek gerilim laboratuvarında yatay iki büyük metal levhadan oluşan sığacın sığası C = {C} nF, levhalar arası uzaklık d = {d} mm'dir. Sığaç V = {V} V'luk kaynakla dolduruluyor, sonra kaynaktan ayrılıyor ve üst levha yalıtkan bir vinçle kaldırılarak levhalar arasındaki uzaklık üç katına çıkarılıyor (sığa üçte birine iner). Aşağıdaki soruları cevaplayınız; yükü μC, enerjileri mJ cinsinden veriniz.",
          "In a high-voltage laboratory, a capacitor made of two large horizontal metal plates has capacitance C = {C} nF and a separation of d = {d} mm. It is charged from a V = {V} V supply, then disconnected, and the upper plate is lifted with an insulated hoist until the separation is three times as large (the capacitance drops to one third). Answer the questions below; give the charge in μC and the energies in mJ.",
          "In einem Hochspannungslabor hat ein Kondensator aus zwei großen waagerechten Metallplatten die Kapazität C = {C} nF und den Abstand d = {d} mm. Er wird an einer Quelle mit V = {V} V geladen, dann abgetrennt, und die obere Platte wird mit einem isolierten Hebezeug angehoben, bis der Abstand dreimal so groß ist (die Kapazität sinkt auf ein Drittel). Beantworte die folgenden Fragen; gib die Ladung in μC und die Energien in mJ an.")),
      },
      { // k4 radyo ayar sığacı: bağlı, karşılıklı alan 1/kk'ya iner (d aynı)
        vars: { cU: "1000", bagli: "1", kk: { values: [2, 4] }, C: { values: [0.2, 0.3] }, V: "9", d: { values: [0.5, 1] } },
        parts: [{ decimals: 1 }, { decimals: 0 }, { unit: "nJ", decimals: 1 }, { unit: "nJ", decimals: 2 }],
        figure: (v, f) => sigacFig(f, v, { yatay: true, ust: FC(f, "döner levhalar: karşılıklı alan küçülür", "rotating plates: overlap area shrinks", "Drehplatten: Überlappungsfläche wird kleiner") }),
        text: X((w) => w("Eski bir radyonun ayar sığacında döner ve sabit levhalar iç içe girer. Levhalar tam iç içeyken sığa C = {C} nF, levhalar arası uzaklık d = {d} mm'dir ve sığaç V = {V} V'luk pile bağlıdır. Ayar düğmesi çevrilerek levhaların karşılıklı alanı 1/{kk} katına indiriliyor; levhalar arası uzaklık değişmiyor ve pil bağlı kalıyor (sığa 1/{kk} katına iner). Aşağıdaki soruları cevaplayınız; enerjileri nJ cinsinden veriniz.",
          "In the tuning capacitor of an old radio, rotating and fixed plates slide into one another. With the plates fully meshed the capacitance is C = {C} nF, the gap is d = {d} mm, and the capacitor is connected to a V = {V} V battery. The tuning knob is turned so that the overlapping area drops to 1/{kk}; the gap stays the same and the battery stays connected (the capacitance drops to 1/{kk}). Answer the questions below; give energies in nJ.",
          "Im Drehkondensator eines alten Radios greifen bewegliche und feste Platten ineinander. Bei ganz eingedrehten Platten beträgt die Kapazität C = {C} nF, der Abstand d = {d} mm, und der Kondensator hängt an einer Batterie mit V = {V} V. Durch Drehen am Knopf sinkt die überlappende Fläche auf 1/{kk}; der Abstand bleibt gleich und die Batterie bleibt angeschlossen (die Kapazität sinkt auf 1/{kk}). Beantworte die folgenden Fragen; gib Energien in nJ an.")),
      },
      { // k5 yüklü sığaç ayrılıp levhalar yaklaştırılıyor (kk = 0,5)
        vars: { cU: "1", bagli: "0", kk: "0.5", C: { values: [0.5, 0.8] }, V: { values: [50, 100, 150] }, d: { values: [2, 4] } },
        parts: [{ decimals: 0 }, { decimals: 1 }, { decimals: 2 }, { decimals: 2 }],
        figure: (v, f) => sigacFig(f, v, { acik: true, ust: FC(f, "anahtar açıldı, sonra d → d/2", "switch opened, then d → d/2", "Schalter geöffnet, dann d → d/2") }),
        text: X((w) => w("Bir öğrenci, sığası C = {C} nF ve levhaları arasındaki uzaklık d = {d} mm olan bir sığacı V = {V} V'luk üreteçle dolduruyor. Sonra anahtarı açıp sığacı üreteçten ayırıyor ve levhaları yalıtkan vidalarla birbirine yaklaştırarak aralarındaki uzaklığı yarıya indiriyor (sığa iki katına çıkar). Aşağıdaki soruları cevaplayınız.",
          "A student charges a capacitor of capacitance C = {C} nF and plate separation d = {d} mm with a V = {V} V battery. She then opens the switch to disconnect it and, using insulated screws, moves the plates closer until the separation is halved (the capacitance doubles). Answer the questions below.",
          "Ein Schüler lädt einen Kondensator mit der Kapazität C = {C} nF und dem Plattenabstand d = {d} mm an einer Batterie mit V = {V} V. Dann öffnet er den Schalter, trennt ihn so von der Batterie und schiebt die Platten mit isolierten Schrauben zusammen, bis der Abstand halbiert ist (die Kapazität verdoppelt sich). Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ---------- şekil: kaynak → levhalar (L) → boşluk (D) → ekran; sapma abartılı çizilir, yatay uzunluklar ölçekli ----------
  const sapmaFig = (f, v, o) => {
    const s = f.svg(340, 210), sx = 230 / (v.L + v.D), x0 = 70, x1 = x0 + v.L * sx, x2 = x1 + v.D * sx, y0 = 92, yuk = o.yuk;
    const yon = o.ustArti ? (yuk < 0 ? -1 : 1) : (yuk < 0 ? 1 : -1);          // SVG'de −1: yukarı
    const y1 = y0 + yon * 10, Y = y0 + yon * 46;
    s.add(f.rect(6, y0 - 10, 26, 20, "obj", 3), f.line(32, y0, x0, y0, "ln"), f.arrow(38, y0 + 14, 58, y0 + 14, "acc", 7), f.text(48, y0 + 30, "v₀", { cls: "b", halo: true }),
      f.rect(x0, y0 - 30, x1 - x0, 6, "obj", 1), f.rect(x0, y0 + 24, x1 - x0, 6, "obj", 1),
      f.text((x0 + x1) / 2, y0 - 40, o.ustArti ? "+ + +" : "− − −", { cls: "b" }), f.text((x0 + x1) / 2, y0 + 46, o.ustArti ? "− − −" : "+ + +", { cls: "b" }),
      f.path(`M${x0},${y0} Q${(x0 + x1) / 2},${y0} ${x1},${y1}`, "ln"), f.line(x1, y1, x2, Y, "ln"),
      f.line(x2, 26, x2, 166, "ln thick"), f.dashed(x1, y0, x2, y0), f.dot(x2, Y, 3),
      f.dimH(x0, x1, 186, "L", false, true), f.dimH(x1, x2, 186, "D", false, true), f.dimV(x0 - 8, y0 - 24, y0 + 24, "", true, true), f.text(x0 - 14, y0 - 16, "d", { a: "end", cls: "b", halo: true }));
    s.add(f.text(Math.min(x2 + 6, 334), 20, o.ekran, { a: x2 + 6 > 290 ? "end" : "start", cls: "mut", halo: true }));
    return s;
  };
  const aE = "qc * V * 100 / (d * m)";                          // ivme (m/s²); E = 100·V/d N/C
  const yIc = "0.5 * " + aE + " * (L / (100 * v0))^2 * 1000"; // levhalardan çıkışta sapma (mm)
  const yTop = yIc + " + (D / 100) * " + aE + " * (L / 100) / (v0 * v0) * 1000";

  QB.add({
    id: "fiz11-elektrikalan-isin-saptirma-ekran-acik", subject: "fizik", topic: "elektrikalan", grade: 11, level: 3,
    aile: "k11p2-isin-saptirma", outcome: "FİZ.11.2.2",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "kN/C", answer: "V / (10 * d)", decimals: 1,
        text: L3("Levhalar arasındaki elektrik alanın büyüklüğü nedir?", "What is the magnitude of the electric field between the plates?", "Wie groß ist das elektrische Feld zwischen den Platten?"),
        solution: L3("E = V / d = {V} V / {=d/100:3} m = {=100*V/d:1} N/C = {=V/(10*d):2} kN/C.", "E = V / d = {V} V / {=d/100:3} m = {=100*V/d:1} N/C = {=V/(10*d):2} kN/C.", "E = V / d = {V} V / {=d/100:3} m = {=100*V/d:1} N/C = {=V/(10*d):2} kN/C.") },
      { kind: "number", points: 2, unit: "m/s²", answer: aE + " / ca", decimals: 2,
        text: L3("Parçacığın levhalar arasındaki ivmesinin büyüklüğü nedir?", "What is the magnitude of the particle's acceleration between the plates?", "Wie groß ist die Beschleunigung des Teilchens zwischen den Platten?"),
        solution: L3("a = q·E / m = {qc} · {=100*V/d:1} / {m} = {=" + aE + ":4} m/s². (Ağırlık bu kuvvetin yanında çok küçüktür.)", "a = q·E / m = {qc} · {=100*V/d:1} / {m} = {=" + aE + ":4} m/s². (The weight is tiny compared with this force.)", "a = q·E / m = {qc} · {=100*V/d:1} / {m} = {=" + aE + ":4} m/s². (Die Gewichtskraft ist dagegen winzig.)") },
      { kind: "number", points: 3, unit: "mm", answer: yIc, decimals: 2,
        text: L3("Parçacık levhaların arasından çıkarken ilk doğrultusundan ne kadar sapmış olur?", "By how much has the particle been deflected from its original line when it leaves the plates?", "Um wie viel ist das Teilchen beim Verlassen der Platten von seiner ursprünglichen Richtung abgelenkt?"),
        partial: [{ points: 1, text: L3("Levhalar arasında geçen süreyi t = L / v₀ olarak bulur.", "Finds the time spent between the plates as t = L / v₀.", "Bestimmt die Zeit zwischen den Platten als t = L / v₀.") }],
        solution: L3("t = L / v₀ = {=L/100:3} / {v0} = {=L/(100*v0):10} s; y₁ = ½·a·t² = {=" + yIc + ":3} mm.", "t = L / v₀ = {=L/100:3} / {v0} = {=L/(100*v0):10} s; y₁ = ½·a·t² = {=" + yIc + ":3} mm.", "t = L / v₀ = {=L/100:3} / {v0} = {=L/(100*v0):10} s; y₁ = ½·a·t² = {=" + yIc + ":3} mm.") },
      { kind: "number", points: 3, unit: "mm", answer: yTop, decimals: 1,
        text: L3("Parçacık levhalardan çıktıktan sonra alansız bölgede düz bir çizgide ilerliyor. Çarptığı noktanın, sapma olmasaydı çarpacağı noktaya uzaklığı nedir?", "After leaving the plates the particle moves in a straight line through the field-free region. How far is the point where it hits from the point it would hit without deflection?", "Nach den Platten fliegt das Teilchen im feldfreien Bereich geradlinig weiter. Wie weit ist der Auftreffpunkt von dem Punkt entfernt, den es ohne Ablenkung träfe?"),
        partial: [{ points: 1, text: L3("Çıkıştaki düşey hız bileşenini v<sub>y</sub> = a·t olarak bulur.", "Finds the vertical velocity component at the exit as v<sub>y</sub> = a·t.", "Bestimmt die senkrechte Geschwindigkeitskomponente am Ausgang als v<sub>y</sub> = a·t.") }],
        solution: L3("v<sub>y</sub> = a·t = {=" + aE + " * L / (100 * v0):4} m/s. Alansız bölgede geçen süre D / v₀; ek sapma y₂ = v<sub>y</sub>·D / v₀ = {=(D / 100) * " + aE + " * (L / 100) / (v0 * v0) * 1000:3} mm. Toplam: Y = y₁ + y₂ = {=" + yTop + ":2} mm.", "v<sub>y</sub> = a·t = {=" + aE + " * L / (100 * v0):4} m/s. The time in the field-free region is D / v₀; extra deflection y₂ = v<sub>y</sub>·D / v₀ = {=(D / 100) * " + aE + " * (L / 100) / (v0 * v0) * 1000:3} mm. Total: Y = y₁ + y₂ = {=" + yTop + ":2} mm.", "v<sub>y</sub> = a·t = {=" + aE + " * L / (100 * v0):4} m/s. Die Zeit im feldfreien Bereich ist D / v₀; zusätzliche Ablenkung y₂ = v<sub>y</sub>·D / v₀ = {=(D / 100) * " + aE + " * (L / 100) / (v0 * v0) * 1000:3} mm. Gesamt: Y = y₁ + y₂ = {=" + yTop + ":2} mm.") },
    ],
    scenarios: [
      { // k1 osiloskop: elektron
        vars: { qc: "1.6e-19", m: "9e-31", ca: "1e14", V: { values: [20, 30, 40] }, d: "1", L: { values: [2, 3] }, v0: { values: [20000000, 30000000] }, D: { values: [10, 15] } },
        parts: [{}, { unit: "·10¹⁴ m/s²" }, {}, {}],
        figure: (v, f) => sapmaFig(f, v, { yuk: -1, ustArti: true, ekran: FC(f, "ekran", "screen", "Schirm") }),
        text: X((w) => w("Bir osiloskopta elektronlar v₀ = {=v0/10000000:0}·10⁷ m/s hızla, aralarındaki uzaklık d = {d} cm olan yatay iki saptırma levhasının tam ortasından girer. Levhaların boyu L = {L} cm, aralarındaki gerilim V = {V} V'tur; üstteki levha artı yüklüdür. Ekran, levhaların çıkış ucundan D = {D} cm uzaktadır. Elektronun yükü 1,6·10⁻¹⁹ C, kütlesi 9·10⁻³¹ kg alınacaktır. Aşağıdaki soruları cevaplayınız; ivmeyi 10¹⁴ m/s² biriminde veriniz.",
          "In an oscilloscope, electrons enter exactly midway between two horizontal deflecting plates d = {d} cm apart at v₀ = {=v0/10000000:0}·10⁷ m/s. The plates are L = {L} cm long and the voltage between them is V = {V} V; the upper plate is positive. The screen is D = {D} cm beyond the exit end of the plates. Take the electron's charge as 1.6·10⁻¹⁹ C and its mass as 9·10⁻³¹ kg. Answer the questions below; give the acceleration in units of 10¹⁴ m/s².",
          "In einem Oszilloskop treten Elektronen mit v₀ = {=v0/10000000:0}·10⁷ m/s genau in der Mitte zwischen zwei waagerechten Ablenkplatten im Abstand d = {d} cm ein. Die Platten sind L = {L} cm lang, die Spannung zwischen ihnen beträgt V = {V} V; die obere Platte ist positiv. Der Schirm steht D = {D} cm hinter dem Plattenende. Rechne mit der Elektronenladung 1,6·10⁻¹⁹ C und der Masse 9·10⁻³¹ kg. Beantworte die folgenden Fragen; gib die Beschleunigung in Einheiten von 10¹⁴ m/s² an.")),
      },
      { // k2 tüplü televizyon: elektron, alt levha artı
        vars: { qc: "1.6e-19", m: "9e-31", ca: "1e14", V: { values: [100, 150] }, d: "2", L: "4", v0: { values: [40000000, 50000000] }, D: { values: [25, 30] } },
        parts: [{}, { unit: "·10¹⁴ m/s²" }, {}, {}],
        figure: (v, f) => sapmaFig(f, v, { yuk: -1, ustArti: false, ekran: FC(f, "ekran", "screen", "Bildschirm") }),
        text: X((w) => w("Tüplü bir televizyonu onaran bir teknisyen, görüntünün neden kaydığını araştırıyor. Elektron tabancası her elektronu {=v0/10000000:0}·10⁷ m/s hızla fırlatıyor. Elektronlar önce {L} cm uzunluğundaki bir levha çiftinin arasından geçiyor; levhalar {d} cm aralıklı, aralarındaki gerilim {V} V ve artı uç alttaki levhada. Levhaların bittiği yerden ekrana kadar {D} cm boşluk var. Elektron için yük 1,6·10⁻¹⁹ C, kütle 9·10⁻³¹ kg alınacaktır. Aşağıdaki soruları cevaplayınız; ivmeyi 10¹⁴ m/s² biriminde veriniz.",
          "A technician repairing a cathode-ray television is looking into why the picture has shifted. The electron gun fires each electron at {=v0/10000000:0}·10⁷ m/s. The electrons first pass between a pair of plates {L} cm long; the plates are {d} cm apart, the voltage between them is {V} V and the positive terminal is on the lower plate. From the end of the plates to the screen there is a gap of {D} cm. Take the electron's charge as 1.6·10⁻¹⁹ C and its mass as 9·10⁻³¹ kg. Answer the questions below; give the acceleration in units of 10¹⁴ m/s².",
          "Ein Techniker repariert einen Röhrenfernseher und sucht den Grund, warum das Bild verschoben ist. Die Elektronenkanone schießt jedes Elektron mit {=v0/10000000:0}·10⁷ m/s ab. Die Elektronen laufen zuerst zwischen einem {L} cm langen Plattenpaar hindurch; die Platten sind {d} cm voneinander entfernt, die Spannung beträgt {V} V, und der Pluspol liegt an der unteren Platte. Vom Plattenende bis zum Bildschirm sind es {D} cm. Rechne mit der Elektronenladung 1,6·10⁻¹⁹ C und der Masse 9·10⁻³¹ kg. Beantworte die folgenden Fragen; gib die Beschleunigung in Einheiten von 10¹⁴ m/s² an.")),
      },
      { // k3 proton demeti, dedektör
        vars: { qc: "1.6e-19", m: "1.6e-27", ca: "1e12", V: { values: [500, 1000] }, d: "2", L: "5", v0: { values: [1000000, 2000000] }, D: { values: [10, 20] } },
        where: yTop + " <= 60",
        parts: [{}, { unit: "·10¹² m/s²" }, {}, {}],
        figure: (v, f) => sapmaFig(f, v, { yuk: 1, ustArti: true, ekran: FC(f, "dedektör", "detector", "Detektor") }),
        text: X((w) => w("Bir hızlandırıcının deney hattında protonlar v₀ = {=v0/1000000:0}·10⁶ m/s hızla, aralarındaki uzaklık d = {d} cm olan yatay iki levhanın ortasından geçer. Levhaların boyu L = {L} cm, aralarındaki gerilim V = {V} V'tur; üstteki levha artı yüklüdür. Dedektör levhaların çıkış ucundan D = {D} cm uzaktadır. Protonun yükü 1,6·10⁻¹⁹ C, kütlesi 1,6·10⁻²⁷ kg alınacaktır. Aşağıdaki soruları cevaplayınız; ivmeyi 10¹² m/s² biriminde veriniz.",
          "On an experiment line of an accelerator, protons pass midway between two horizontal plates d = {d} cm apart at v₀ = {=v0/1000000:0}·10⁶ m/s. The plates are L = {L} cm long with a voltage of V = {V} V between them; the upper plate is positive. The detector is D = {D} cm beyond the exit end of the plates. Take the proton's charge as 1.6·10⁻¹⁹ C and its mass as 1.6·10⁻²⁷ kg. Answer the questions below; give the acceleration in units of 10¹² m/s².",
          "An einer Versuchsstrecke eines Beschleunigers fliegen Protonen mit v₀ = {=v0/1000000:0}·10⁶ m/s mitten zwischen zwei waagerechten Platten im Abstand d = {d} cm hindurch. Die Platten sind L = {L} cm lang, die Spannung beträgt V = {V} V; die obere Platte ist positiv. Der Detektor steht D = {D} cm hinter dem Plattenende. Rechne mit der Protonenladung 1,6·10⁻¹⁹ C und der Masse 1,6·10⁻²⁷ kg. Beantworte die folgenden Fragen; gib die Beschleunigung in Einheiten von 10¹² m/s² an.")),
      },
      { // k4 alfa parçacığı (yük 2e), alt levha artı
        vars: { qc: "3.2e-19", m: "6.4e-27", ca: "1e12", V: { values: [2000, 4000] }, d: "2", L: "5", v0: { values: [2000000, 3000000] }, D: { values: [10, 20] } },
        where: yTop + " <= 60",
        parts: [{}, { unit: "·10¹² m/s²" }, {}, {}],
        figure: (v, f) => sapmaFig(f, v, { yuk: 1, ustArti: false, ekran: FC(f, "sayaç", "counter", "Zähler") }),
        text: X((w) => w("Bir radyoaktif kaynaktan çıkan alfa parçacıkları bir yarıkla inceltilip v₀ = {=v0/1000000:0}·10⁶ m/s hızla, aralarındaki uzaklık d = {d} cm olan yatay iki levhanın ortasına gönderiliyor. Levhaların boyu L = {L} cm, aralarındaki gerilim V = {V} V'tur; alttaki levha artı yüklüdür. Sayaç levhaların çıkış ucundan D = {D} cm uzaktadır. Alfa parçacığının yükü 3,2·10⁻¹⁹ C, kütlesi 6,4·10⁻²⁷ kg alınacaktır. Aşağıdaki soruları cevaplayınız; ivmeyi 10¹² m/s² biriminde veriniz.",
          "Alpha particles from a radioactive source are narrowed by a slit and sent midway between two horizontal plates d = {d} cm apart at v₀ = {=v0/1000000:0}·10⁶ m/s. The plates are L = {L} cm long with a voltage of V = {V} V between them; the lower plate is positive. The counter is D = {D} cm beyond the exit end of the plates. Take the alpha particle's charge as 3.2·10⁻¹⁹ C and its mass as 6.4·10⁻²⁷ kg. Answer the questions below; give the acceleration in units of 10¹² m/s².",
          "Alphateilchen aus einer radioaktiven Quelle werden durch einen Spalt gebündelt und mit v₀ = {=v0/1000000:0}·10⁶ m/s mitten zwischen zwei waagerechte Platten im Abstand d = {d} cm geschickt. Die Platten sind L = {L} cm lang, die Spannung beträgt V = {V} V; die untere Platte ist positiv. Das Zählrohr steht D = {D} cm hinter dem Plattenende. Rechne mit der Ladung 3,2·10⁻¹⁹ C und der Masse 6,4·10⁻²⁷ kg. Beantworte die folgenden Fragen; gib die Beschleunigung in Einheiten von 10¹² m/s² an.")),
      },
      { // k5 sürekli akışlı mürekkep püskürtmeli yazıcı: yüklü damla, kâğıt
        vars: { qc: { values: [1e-13, 2e-13] }, m: "1e-10", ca: "1", V: { values: [1000, 2000] }, d: "0.3", L: "1", v0: { values: [15, 20] }, D: { values: [1, 2] } },
        parts: [{ decimals: 0 }, { decimals: 0 }, { decimals: 3 }, { decimals: 2 }],
        figure: (v, f) => sapmaFig(f, v, { yuk: -1, ustArti: true, ekran: FC(f, "kâğıt", "paper", "Papier") }),
        text: X((w) => w("Sürekli akışlı bir mürekkep püskürtmeli yazıcıda kütlesi 1·10⁻¹⁰ kg olan mürekkep damlası −{=qc*10000000000000:0}·10⁻¹³ C yükle yüklenip v₀ = {v0} m/s hızla, aralarındaki uzaklık d = {d} cm olan yatay iki levhanın ortasına giriyor. Levhaların boyu L = {L} cm, aralarındaki gerilim V = {V} V'tur; üstteki levha artı yüklüdür. Kâğıt levhaların çıkış ucundan D = {D} cm uzaktadır. Aşağıdaki soruları cevaplayınız (damlanın ağırlığını önemsemeyiniz).",
          "In a continuous-jet inkjet printer, an ink droplet of mass 1·10⁻¹⁰ kg is given a charge of −{=qc*10000000000000:0}·10⁻¹³ C and enters midway between two horizontal plates d = {d} cm apart at v₀ = {v0} m/s. The plates are L = {L} cm long with a voltage of V = {V} V between them; the upper plate is positive. The paper is D = {D} cm beyond the exit end of the plates. Answer the questions below (ignore the droplet's weight).",
          "In einem Tintenstrahldrucker mit kontinuierlichem Strahl wird ein Tintentröpfchen der Masse 1·10⁻¹⁰ kg mit −{=qc*10000000000000:0}·10⁻¹³ C geladen und tritt mit v₀ = {v0} m/s mitten zwischen zwei waagerechte Platten im Abstand d = {d} cm ein. Die Platten sind L = {L} cm lang, die Spannung beträgt V = {V} V; die obere Platte ist positiv. Das Papier liegt D = {D} cm hinter dem Plattenende. Beantworte die folgenden Fragen (vernachlässige das Gewicht des Tröpfchens).")),
      },
    ],
  });
})();
