// FİZİK · manyetizma (11. sınıf, açık uçlu) — aile-28 (#40): düzgün manyetik alanda akım geçen
// düz tele etki eden kuvvet (F = B·I·L·sin θ) ve verimi bilinen transformatörde gerilim ve akımlar.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile28.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });

  // ---------- ortak şekil parçaları ----------
  // sayfa düzleminden içeri alan işaretleri (⊗) bir dikdörtgen bölgede
  const alanIceri = (f, x1, y1, x2, y2, adim, atla) => {
    const g = [];
    for (let x = x1 + adim / 2; x < x2; x += adim) for (let y = y1 + adim / 2; y < y2; y += adim) if (!(atla && atla(x, y))) g.push(f.circle(x, y, 4.5, "thin"), f.line(x - 3, y - 3, x + 3, y + 3, "thin"), f.line(x - 3, y + 3, x + 3, y - 3, "thin"));
    return g;
  };
  // akım taşıyan düz tel (soldan sağa akım) ve üstünde I oku
  const akimTel = (f, x1, x2, y, o = {}) => [f.line(x1, y, x2, y, o.cls || "ln thick"), f.arrow((x1 + x2) / 2 - 18, y - (o.okY || 12), (x1 + x2) / 2 + 18, y - (o.okY || 12), "acc", 8), f.text((x1 + x2) / 2 + 24, y - (o.okY || 12), "I", { a: "start", cls: "b", halo: true })];
  const yay = (f, x, y1, y2) => { const p = [[x, y1]], n = 8, h = (y2 - y1) / (n + 1); for (let i = 1; i <= n; i++) p.push([x + (i % 2 ? 6 : -6), y1 + i * h]); p.push([x, y2]); return f.polyline(p); };

  QB.add({
    id: "fiz11-manyetizma-tel-kuvvet-acik", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
    aile: "manyetizma-tel-kuvvet-acik", outcome: "FİZ.11.2.8",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "N", answer: "c * B * I * L", decimals: 2,
        text: L3("Tel alana dik iken tele etki eden manyetik kuvvetin büyüklüğü nedir?", "With the wire perpendicular to the field, what is the magnitude of the magnetic force on it?", "Wie groß ist die magnetische Kraft auf den Draht, wenn er senkrecht zum Feld liegt?"),
        solution: L3("F = B·I·L = {B} · {I} · {L} = {=B*I*L:5} N = {=c*B*I*L:2} {if:c == 1|N|mN}.", "F = B·I·L = {B} · {I} · {L} = {=B*I*L:5} N = {=c*B*I*L:2} {if:c == 1|N|mN}.", "F = B·I·L = {B} · {I} · {L} = {=B*I*L:5} N = {=c*B*I*L:2} {if:c == 1|N|mN}.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Şekilde yukarı doğru (↑)", "Upwards in the figure (↑)", "In der Abbildung nach oben (↑)"), L3("Şekilde aşağı doğru (↓)", "Downwards in the figure (↓)", "In der Abbildung nach unten (↓)"), L3("Sayfa düzleminden dışarı doğru", "Out of the page", "Aus der Zeichenebene heraus")),
        text: L3("Alan sayfa düzleminden içeri, akım şekildeki gibi sağa doğru ise tele etki eden kuvvetin yönü nedir?", "If the field points into the page and the current flows to the right as in the figure, which way does the force on the wire point?", "Das Feld zeigt in die Zeichenebene hinein, der Strom fließt wie in der Abbildung nach rechts. In welche Richtung zeigt die Kraft auf den Draht?"),
        solution: L3("Sağ el kuralı: F⃗ = I·L⃗ × B⃗; L⃗ sağa, B⃗ sayfadan içeri ⇒ F⃗ şekilde yukarı doğrudur.", "Right-hand rule: F⃗ = I·L⃗ × B⃗; with L⃗ to the right and B⃗ into the page, F⃗ points upwards in the figure.", "Rechte-Hand-Regel: F⃗ = I·L⃗ × B⃗; L⃗ nach rechts, B⃗ in die Ebene ⇒ F⃗ zeigt in der Abbildung nach oben.") },
      { kind: "number", points: 2, unit: "N", answer: "c * B * I * L * sn", decimals: 2,
        text: L3("Tel, aynı düzlemde kalacak biçimde döndürülüp alan çizgileriyle {aci}°'lik açı yapacak duruma getirilirse kuvvet ne olur? (sin {aci}° = {sn})", "If the wire is turned so that it makes an angle of {aci}° with the field lines, what is the force then? (sin {aci}° = {sn})", "Der Draht wird so gedreht, dass er mit den Feldlinien einen Winkel von {aci}° bildet. Wie groß ist die Kraft dann? (sin {aci}° = {sn})"),
        partial: [{ points: 1, text: L3("Kuvvette yalnız telin alana dik bileşeninin etkili olduğunu (F = B·I·L·sin θ) yazar.", "States that only the component of the wire perpendicular to the field counts (F = B·I·L·sin θ).", "Gibt an, dass nur die Komponente des Drahts senkrecht zum Feld zählt (F = B·I·L·sin θ).") }],
        solution: L3("F = B·I·L·sin θ = {=B*I*L:5} · {sn} = {=B*I*L*sn:5} N = {=c*B*I*L*sn:2} {if:c == 1|N|mN}.", "F = B·I·L·sin θ = {=B*I*L:5} · {sn} = {=B*I*L*sn:5} N = {=c*B*I*L*sn:2} {if:c == 1|N|mN}.", "F = B·I·L·sin θ = {=B*I*L:5} · {sn} = {=B*I*L*sn:5} N = {=c*B*I*L*sn:2} {if:c == 1|N|mN}.") },
      { kind: "number", points: 2, unit: "A", answer: "Fh / (c * B * L)", decimals: 1,
        text: L3("Tel yeniden alana dik konuma getiriliyor. Tele {Fh} {if:c == 1|N|mN} büyüklüğünde kuvvet etki etmesi için telden kaç A akım geçmelidir?", "The wire is set perpendicular to the field again. What current, in A, must flow for a force of {Fh} {if:c == 1|N|mN} to act on it?", "Der Draht wird wieder senkrecht zum Feld gestellt. Welcher Strom in A muss fließen, damit eine Kraft von {Fh} {if:c == 1|N|mN} auf ihn wirkt?"),
        solution: L3("I = F / (B·L) = {=Fh/c:5} / ({B} · {L}) = {=Fh/(c*B*L):2} A.", "I = F / (B·L) = {=Fh/c:5} / ({B} · {L}) = {=Fh/(c*B*L):2} A.", "I = F / (B·L) = {=Fh/c:5} / ({B} · {L}) = {=Fh/(c*B*L):2} A.") },
    ],
    scenarios: [
      { // k1 yaylarla asılı bakır çubuk, mıknatıs kutupları arasında (mN)
        vars: { rot: "0", ans: "1", c: "1000", B: { values: [0.1, 0.2, 0.25] }, L: { values: [0.05, 0.08] }, I: { values: [2, 3, 4] }, aci: "30", sn: "0.5", Fh: { values: [30, 40, 60] } },
        where: "Fh / (c * B * L) <= 15",
        parts: [{ unit: "mN", decimals: 1 }, {}, { unit: "mN", decimals: 1 }, {}],
        figure: (v, f) => f.svg(340, 200).add(f.tavan(70, 270, 20), yay(f, 108, 20, 96), yay(f, 238, 20, 96), ...alanIceri(f, 30, 48, 304, 178, 26, (x, y) => (y > 70 && y < 116 && x > 80 && x < 262) || (x > 96 && x < 250 && y < 80) || (x > 290 && y < 80)),
          ...akimTel(f, 90, 250, 100, { okY: 16 }), f.text(306, 66, "B", { a: "start", cls: "b", halo: true }),
          f.dimH(90, 250, 180, "L = " + f.n(v.L * 100) + " cm", true, true)),
        text: X((w) => w("Bir laboratuvarda, uzunluğu {=L*100:0} cm olan yatay bir bakır çubuk iki yayla asılıdır ve çubuk, büyüklüğü {B} T olan düzgün bir manyetik alanın içindedir (alan sayfa düzleminden içeri). Çubuktan {I} A akım geçiyor. Aşağıdaki soruları cevaplayınız; kuvvetleri mN cinsinden veriniz.",
          "In a laboratory a horizontal copper rod {=L*100:0} cm long hangs from two springs inside a uniform magnetic field of {B} T (field into the page). A current of {I} A flows through the rod. Answer the questions below; give forces in mN.",
          "In einem Labor hängt ein waagerechter Kupferstab von {=L*100:0} cm Länge an zwei Federn in einem homogenen Magnetfeld von {B} T (Feld in die Zeichenebene hinein). Durch den Stab fließt ein Strom von {I} A. Beantworte die folgenden Fragen; gib Kräfte in mN an.")),
      },
      { // k2 iki yatay ray üzerinde kayan çubuk (N), üstten görünüş
        vars: { rot: "1", ans: "3", c: "1", B: { values: [0.4, 0.5] }, L: { values: [0.1, 0.12] }, I: { values: [5, 8, 10] }, aci: "37", sn: "0.6", Fh: { values: [0.3, 0.45, 0.6] } },
        where: "Fh / (c * B * L) <= 15",
        figure: (v, f) => f.svg(340, 200).add(...alanIceri(f, 20, 34, 330, 186, 26, (x, y) => Math.abs(x - 110) < 12 || Math.abs(x - 250) < 12 || (y > 80 && y < 126 && x > 90 && x < 270) || (y > 146 && y < 176 && x > 110 && x < 250)), f.line(110, 22, 110, 188, "ln thick"), f.line(250, 22, 250, 188, "ln thick"),
          f.polyline([[110, 22], [110, 14], [168, 14]]), f.line(168, 6, 168, 22, "ln thick"), f.line(176, 9, 176, 19), f.polyline([[176, 14], [250, 14], [250, 22]]),
          f.rect(100, 104, 160, 12, "obj", 2), f.arrow(162, 92, 198, 92, "acc", 8), f.text(204, 92, "I", { a: "start", cls: "b", halo: true }),
          f.text(326, 28, "B", { a: "end", cls: "b", halo: true }), f.dimH(110, 250, 160, "L", false, true)),
        text: X((w) => w("Üstten görünüşü verilen düzenekte, aralarındaki uzaklık L = {=L*100:0} cm olan iki yatay metal rayın üzerine metal bir çubuk dik olarak konmuştur. Düzenek, düşey ve büyüklüğü {B} T olan düzgün bir manyetik alanın içindedir; üretecin oluşturduğu {I} A'lik akım çubuktan geçiyor. Akım çubukta şekildeki gibi sağa doğrudur. Aşağıdaki soruları cevaplayınız.",
          "In the set-up shown from above, a metal rod lies across two horizontal metal rails that are L = {=L*100:0} cm apart. The set-up sits in a uniform vertical magnetic field of {B} T, and a current of {I} A from the battery flows through the rod. In the rod the current flows to the right, as in the figure. Answer the questions below.",
          "In der von oben gezeigten Anordnung liegt ein Metallstab quer auf zwei waagerechten Metallschienen im Abstand L = {=L*100:0} cm. Die Anordnung befindet sich in einem homogenen senkrechten Magnetfeld von {B} T, und ein Strom von {I} A aus der Batterie fließt durch den Stab. Im Stab fließt der Strom wie in der Abbildung nach rechts. Beantworte die folgenden Fragen.")),
      },
      { // k3 akım terazisi: bobin içindeki yatay tel parçası (mN)
        vars: { rot: "2", ans: "2", c: "1000", B: { values: [0.02, 0.03, 0.04] }, L: { values: [0.04, 0.05] }, I: { values: [2, 3, 5] }, aci: "53", sn: "0.8", Fh: { values: [3, 4.5, 6] } },
        where: "Fh / (c * B * L) <= 15",
        parts: [{ decimals: 2, unit: "mN" }, {}, { decimals: 2, unit: "mN" }, {}],
        figure: (v, f) => f.svg(340, 200).add(f.poly([[60, 150], [76, 120], [92, 150]], "obj"), f.line(20, 120, 230, 120, "ln thick"), f.dot(76, 120, 3), f.rect(14, 120, 14, 20, "obj", 2),
          f.rect(196, 60, 130, 110, "ghost", 6), ...alanIceri(f, 200, 64, 322, 168, 22, (x, y) => Math.abs(y - 120) < 5 || Math.abs(x - 230) < 6 || Math.abs(x - 310) < 6 || (y > 155 && x > 236 && x < 306)), f.polyline([[210, 120], [230, 120]]), f.line(230, 120, 230, 150, "ln"), f.line(310, 120, 310, 150, "ln"), f.line(230, 120, 310, 120, "ln"),
          ...akimTel(f, 230, 310, 150, { okY: -14 }), f.text(320, 52, "B", { a: "end", cls: "b", halo: true }), f.dimH(230, 310, 186, "L = " + f.n(v.L * 100) + " cm", false, true)),
        text: X((w) => w("Bir akım terazisinde, terazi kolunun ucundaki U biçimli telin {=L*100:0} cm uzunluğundaki yatay alt kenarı, bir bobinin içinde oluşturulan {B} T'lık düzgün manyetik alanda bulunuyor (alan sayfa düzleminden içeri). Telden {I} A akım geçiyor. Aşağıdaki soruları cevaplayınız; kuvvetleri mN cinsinden veriniz.",
          "In a current balance, the {=L*100:0} cm horizontal bottom side of a U-shaped wire at the end of the balance arm sits in a uniform magnetic field of {B} T produced inside a coil (field into the page). A current of {I} A flows in the wire. Answer the questions below; give forces in mN.",
          "Bei einer Stromwaage befindet sich die {=L*100:0} cm lange waagerechte Unterseite eines U-förmigen Drahts am Ende des Waagebalkens in einem homogenen Magnetfeld von {B} T im Inneren einer Spule (Feld in die Zeichenebene hinein). Im Draht fließt ein Strom von {I} A. Beantworte die folgenden Fragen; gib Kräfte in mN an.")),
      },
      { // k4 Dünya'nın manyetik alanında enerji hattı (N)
        vars: { rot: "1", ans: "3", c: "1", B: "0.00005", L: { values: [50, 80, 100] }, I: { values: [200, 300, 400] }, aci: "37", sn: "0.6", Fh: { values: [1, 1.5, 2] } },
        where: "Fh / (c * B * L) <= 800",
        parts: [{ decimals: 2 }, {}, { decimals: 2 }, { decimals: 0 }],
        figure: (v, f) => f.svg(340, 200).add(...alanIceri(f, 10, 10, 330, 70, 40), f.ground(10, 330, 180),
          ...[40, 300].flatMap((x) => [f.line(x, 180, x, 90, "ln thick"), f.line(x - 18, 96, x + 18, 96), f.line(x - 12, 180, x, 120, "thin"), f.line(x + 12, 180, x, 120, "thin")]),
          ...akimTel(f, 40, 300, 96, { cls: "ln", okY: 14 }), f.text(326, 24, "B", { a: "end", cls: "b", halo: true }), f.dimH(40, 300, 150, "L = " + f.n(v.L) + " m", false, true)),
        text: X((w) => w("İki direk arasında L = {L} m uzunluğundaki yatay bir enerji hattından {I} A doğru akım geçiyor. Bu bölgede Dünya'nın manyetik alanının hatta dik bileşeni {B} T'dır ve şekilde sayfa düzleminden içeri doğru gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A horizontal power line of length L = {L} m between two pylons carries a direct current of {I} A. In this region the component of Earth's magnetic field perpendicular to the line is {B} T, shown in the figure as pointing into the page. Answer the questions below.",
          "Eine waagerechte Stromleitung der Länge L = {L} m zwischen zwei Masten führt einen Gleichstrom von {I} A. In diesem Gebiet beträgt die zur Leitung senkrechte Komponente des Erdmagnetfelds {B} T; in der Abbildung zeigt sie in die Zeichenebene hinein. Beantworte die folgenden Fragen.")),
      },
      { // k5 elektrik motorunun bobin kenarı, kutuplar arasında (mN)
        vars: { rot: "2", ans: "2", c: "1000", B: { values: [0.3, 0.4] }, L: { values: [0.05, 0.06] }, I: { values: [1.5, 2, 2.5] }, aci: "53", sn: "0.8", Fh: { values: [24, 36, 48] } },
        where: "Fh / (c * B * L) <= 6",
        parts: [{ unit: "mN", decimals: 1 }, {}, { unit: "mN", decimals: 1 }, { decimals: 2 }],
        figure: (v, f) => f.svg(340, 200).add(...alanIceri(f, 100, 40, 300, 160, 30, (x, y) => (y < 84 && x > 140 && x < 290) || Math.abs(x - 150) < 10 || Math.abs(x - 270) < 10 || (x < 146 && Math.abs(y - 105) < 14)), f.rect(150, 70, 120, 70, "thin", 3), f.line(120, 105, 150, 105, "ln thick"), f.line(270, 105, 300, 105, "ln thick"), f.circle(120, 105, 5, "obj"), f.rect(126, 96, 8, 18, "obj", 1),
          ...akimTel(f, 150, 270, 70, { okY: 14 }), f.text(306, 44, "B", { a: "start", cls: "b", halo: true }), f.dimH(150, 270, 180, "L = " + f.n(v.L * 100) + " cm", false, true)),
        text: X((w) => w("Küçük bir elektrik motorunda dikdörtgen bobinin {=L*100:0} cm uzunluğundaki bir kenarı, mıknatısın kutupları arasında büyüklüğü {B} T olan düzgün bir manyetik alanda duruyor (alan sayfa düzleminden içeri). Bobin telinden {I} A akım geçiyor. Aşağıdaki soruları yalnız bu kenar için cevaplayınız; kuvvetleri mN cinsinden veriniz.",
          "In a small electric motor, one {=L*100:0} cm side of the rectangular coil lies in a uniform magnetic field of {B} T between the magnet poles (field into the page). A current of {I} A flows in the coil wire. Answer the questions below for this side only; give forces in mN.",
          "In einem kleinen Elektromotor liegt eine {=L*100:0} cm lange Seite der rechteckigen Spule zwischen den Magnetpolen in einem homogenen Magnetfeld von {B} T (Feld in die Zeichenebene hinein). Im Spulendraht fließt ein Strom von {I} A. Beantworte die folgenden Fragen nur für diese Seite; gib Kräfte in mN an.")),
      },
    ],
  });

  // ---------- ortak şekil: demir çekirdekli transformatör, solda kaynak, sağda yük ----------
  const trafoFig = (f, v, o) => {
    const s = f.svg(340, 190), x1 = 110, x2 = 230, y1 = 40, y2 = 150;
    s.add(f.rect(x1, y1, x2 - x1, y2 - y1, "obj", 2), f.rect(x1 + 22, y1 + 22, x2 - x1 - 44, y2 - y1 - 44, "obj", 1));
    const sar = (x, n) => { const g = []; for (let i = 0; i < n; i++) { const y = y1 + 30 + i * (50 / (n - 1)); g.push(f.path(`M${x - 13},${y} A13,4 0 0 0 ${x + 13},${y}`, "ln")); } return g; };
    s.add(...sar(x1 + 11, o.n1 || 6), ...sar(x2 - 11, o.n2 || 6),
      f.text(x1 + 11, y2 + 16, "N_1", { cls: "b", halo: true }), f.text(x2 - 11, y2 + 16, "N_2", { cls: "b", halo: true }),
      f.polyline([[x1 - 2, y1 + 30], [60, y1 + 30], [60, 80]]), f.polyline([[x1 - 2, y1 + 80], [60, y1 + 80], [60, 110]]), f.circle(60, 95, 15, "obj"), f.path("M51,95 Q55.5,87 60,95 Q64.5,103 69,95", "ln"), f.text(36, 95, "V_1", { a: "end", cls: "b", halo: true }),
      f.line(x2 + 2, y1 + 30, 290, y1 + 30), f.line(x2 + 2, y1 + 80, 290, y1 + 80), ...o.yuk(290, y1 + 30, y1 + 80));
    return s;
  };

  QB.add({
    id: "fiz11-manyetizma-trafo-verim-acik", subject: "fizik", topic: "manyetizma", grade: 11, level: 2,
    aile: "manyetizma-trafo-verim-acik", outcome: "FİZ.11.2.13",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "V", answer: "V1 * N2 / N1", decimals: 1,
        text: L3("İkincil (sekonder) bobindeki gerilim nedir?", "What is the voltage across the secondary coil?", "Wie groß ist die Spannung an der Sekundärspule?"),
        solution: L3("V₂ / V₁ = N₂ / N₁ ⇒ V₂ = {V1} · {N2} / {N1} = {=V1*N2/N1:1}.", "V₂ / V₁ = N₂ / N₁ ⇒ V₂ = {V1} · {N2} / {N1} = {=V1*N2/N1:1}.", "V₂ / V₁ = N₂ / N₁ ⇒ V₂ = {V1} · {N2} / {N1} = {=V1*N2/N1:1}.") },
      { kind: "number", points: 2, unit: "A", answer: "q * P2 * N1 / (V1 * N2)", decimals: 2,
        text: L3("Yük, ikincil bobinden {P2} {if:V1 < 100|MW|W} güç çektiğine göre ikincil bobinden geçen akım nedir?", "The load draws {P2} {if:V1 < 100|MW|W} from the secondary coil. What is the current in the secondary coil?", "Der Verbraucher nimmt {P2} {if:V1 < 100|MW|W} aus der Sekundärspule auf. Wie groß ist der Strom in der Sekundärspule?"),
        solution: L3("I₂ = P₂ / V₂ = {P2} / {=V1*N2/N1:1} = {=q*P2*N1/(V1*N2):2}.", "I₂ = P₂ / V₂ = {P2} / {=V1*N2/N1:1} = {=q*P2*N1/(V1*N2):2}.", "I₂ = P₂ / V₂ = {P2} / {=V1*N2/N1:1} = {=q*P2*N1/(V1*N2):2}.") },
      { kind: "number", points: 3, unit: "A", answer: "q * P2 / (eta * V1)", decimals: 2,
        text: L3("Transformatörün verimi η = {eta} olduğuna göre birincil (primer) bobinden geçen akım nedir?", "Given that the transformer's efficiency is η = {eta}, what is the current in the primary coil?", "Der Wirkungsgrad des Transformators ist η = {eta}. Wie groß ist der Strom in der Primärspule?"),
        partial: [{ points: 1, text: L3("Birincil bobinin çektiği gücü P₁ = P₂ / η olarak bulur.", "Finds the power drawn by the primary coil as P₁ = P₂ / η.", "Bestimmt die von der Primärspule aufgenommene Leistung als P₁ = P₂ / η.") }],
        solution: L3("P₁ = P₂ / η = {P2} / {eta} = {=P2/eta:3}; I₁ = P₁ / V₁ = {=q*P2/(eta*V1):4}.", "P₁ = P₂ / η = {P2} / {eta} = {=P2/eta:3}; I₁ = P₁ / V₁ = {=q*P2/(eta*V1):4}.", "P₁ = P₂ / η = {P2} / {eta} = {=P2/eta:3}; I₁ = P₁ / V₁ = {=q*P2/(eta*V1):4}.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Gerilim düşürücüdür; ikincil akım birincil akımdan büyüktür", "It steps the voltage down; the secondary current is larger than the primary current", "Er setzt die Spannung herab; der Sekundärstrom ist größer als der Primärstrom"),
          L3("Gerilim yükselticidir; ikincil akım birincil akımdan küçüktür", "It steps the voltage up; the secondary current is smaller than the primary current", "Er setzt die Spannung herauf; der Sekundärstrom ist kleiner als der Primärstrom"),
          L3("Gerilim düşürücüdür; ikincil akım birincil akımdan küçüktür", "It steps the voltage down; the secondary current is smaller than the primary current", "Er setzt die Spannung herab; der Sekundärstrom ist kleiner als der Primärstrom")),
        text: L3("Bu transformatör için hangisi doğrudur?", "Which statement is true for this transformer?", "Welche Aussage trifft auf diesen Transformator zu?"),
        solution: L3("Sarım oranı gerilimin yükselip düşeceğini belirler; güç neredeyse korunduğundan gerilimin büyük olduğu tarafta akım küçüktür.", "The turns ratio decides whether the voltage goes up or down; since power is almost conserved, the side with the higher voltage carries the smaller current.", "Das Windungsverhältnis bestimmt, ob die Spannung herauf- oder herabgesetzt wird; da die Leistung fast erhalten bleibt, fließt auf der Seite mit höherer Spannung der kleinere Strom.") },
    ],
    scenarios: [
      { // k1 telefon şarj adaptörü (düşürücü)
        vars: { rot: "0", ans: "1", q: "1", V1: "230", N1: { values: [920, 1380, 1840] }, N2: "N1 / 46", P2: { values: [10, 15, 18] }, eta: { values: [0.8, 0.85] } },
        parts: [{ decimals: 1 }, { decimals: 2 }, { decimals: 3 }, {}],
        figure: (v, f) => trafoFig(f, v, { n1: 8, n2: 3, yuk: (x, ya, yb) => [f.rect(x - 14, ya, 28, yb - ya, "obj", 5), f.rect(x - 9, ya + 6, 18, yb - ya - 18, "thin", 2), f.circle(x, yb - 6, 2.5, "thin")] }),
        text: X((w) => w("Bir telefon şarj adaptörünün içindeki transformatörün birincil bobininde {N1}, ikincil bobininde {N2} sarım vardır. Birincil bobin {V1} V'luk şebeke gerilimine bağlıdır ve telefon şarj olurken ikincil bobinden {P2} W güç çeker. Aşağıdaki soruları cevaplayınız.",
          "The transformer inside a phone charger has {N1} turns on its primary coil and {N2} turns on its secondary coil. The primary is connected to the {V1} V mains, and while charging, the phone draws {P2} W from the secondary. Answer the questions below.",
          "Der Transformator in einem Handy-Ladegerät hat {N1} Windungen auf der Primär- und {N2} Windungen auf der Sekundärspule. Die Primärspule hängt an der Netzspannung von {V1} V, und beim Laden nimmt das Handy {P2} W aus der Sekundärspule auf. Beantworte die folgenden Fragen.")),
      },
      { // k2 kapı zili transformatörü (düşürücü)
        vars: { rot: "1", ans: "3", q: "1", V1: "230", N1: { values: [1000, 1200, 1600] }, N2: "N1 / 20", P2: { values: [5, 6, 8] }, eta: { values: [0.9, 0.92] } },
        parts: [{ decimals: 1 }, { decimals: 2 }, { decimals: 3 }, {}],
        figure: (v, f) => trafoFig(f, v, { n1: 8, n2: 4, yuk: (x, ya, yb) => [f.path(`M${x - 18},${(ya + yb) / 2 + 12} A18,18 0 0 1 ${x + 18},${(ya + yb) / 2 + 12} Z`, "obj"), f.circle(x, (ya + yb) / 2 + 16, 3, "dot"), f.line(x, ya, x, (ya + yb) / 2 - 6), f.line(x, yb, x, (ya + yb) / 2 + 12)] }),
        text: X((w) => w("Bir evin kapı zilini besleyen küçük transformatörün birincil bobininde {N1}, ikincil bobininde {N2} sarım vardır. Birincil bobin {V1} V'luk şebekeye bağlıdır; zil çalarken ikincil bobinden {P2} W güç çekiliyor. Aşağıdaki soruları cevaplayınız.",
          "The small transformer that powers a house doorbell has {N1} turns on its primary coil and {N2} on its secondary. The primary is connected to the {V1} V mains; while the bell rings, {P2} W is drawn from the secondary. Answer the questions below.",
          "Der kleine Transformator, der die Türklingel eines Hauses versorgt, hat {N1} Windungen auf der Primär- und {N2} auf der Sekundärspule. Die Primärspule hängt am Netz mit {V1} V; während die Klingel läutet, werden {P2} W aus der Sekundärspule entnommen. Beantworte die folgenden Fragen.")),
      },
      { // k3 kaynak makinesi (büyük ikincil akım, düşürücü)
        vars: { rot: "2", ans: "2", q: "1", V1: "230", N1: { values: [250, 300, 400] }, N2: "N1 / 5", P2: { values: [4600, 5520, 6900] }, eta: { values: [0.85, 0.9] } },
        parts: [{ decimals: 1 }, { decimals: 1 }, { decimals: 1 }, {}],
        figure: (v, f) => trafoFig(f, v, { n1: 7, n2: 3, yuk: (x, ya, yb) => [f.line(x, ya, x + 20, ya + 26, "ln thick"), f.rect(x - 30, yb - 4, 60, 8, "obj"), f.line(x, yb, x, yb - 4), f.polyline([[x + 16, ya + 30], [x + 22, ya + 38], [x + 14, ya + 40], [x + 20, ya + 48]], "thin")] }),
        text: X((w) => w("Bir atölyedeki kaynak makinesinin transformatöründe birincil bobinde {N1}, ikincil bobinde {N2} sarım vardır. Birincil bobin {V1} V'luk şebekeye bağlıdır; kaynak yapılırken ikincil devre {P2} W güç çeker. Aşağıdaki soruları cevaplayınız.",
          "The transformer of a welding machine in a workshop has {N1} turns on its primary coil and {N2} on its secondary. The primary is connected to the {V1} V mains; during welding, the secondary circuit draws {P2} W. Answer the questions below.",
          "Der Transformator eines Schweißgeräts in einer Werkstatt hat {N1} Windungen auf der Primär- und {N2} auf der Sekundärspule. Die Primärspule hängt am Netz mit {V1} V; beim Schweißen nimmt der Sekundärkreis {P2} W auf. Beantworte die folgenden Fragen.")),
      },
      { // k4 neon tabela transformatörü (yükseltici; akımlar mA)
        vars: { rot: "1", ans: "1", q: "1000", V1: "230", N1: { values: [150, 200] }, N2: "N1 * 20", P2: { values: [46, 69, 92] }, eta: { values: [0.8, 0.85] } },
        parts: [{ decimals: 0 }, { unit: "mA", decimals: 1 }, { unit: "mA", decimals: 0 }, {}],
        figure: (v, f) => trafoFig(f, v, { n1: 3, n2: 9, yuk: (x, ya, yb) => [f.path(`M${x},${ya} L${x + 24},${ya} L${x + 24},${yb - 30} L${x + 6},${yb - 30} L${x + 6},${yb} L${x},${yb}`, "ln thick")] }),
        text: X((w) => w("Bir dükkân tabelasındaki neon tüpü besleyen transformatörün birincil bobininde {N1}, ikincil bobininde {N2} sarım vardır. Birincil bobin {V1} V'luk şebekeye bağlıdır; tüp yanarken ikincil bobinden {P2} W güç çekilir. Aşağıdaki soruları cevaplayınız; akımları mA cinsinden veriniz.",
          "The transformer that feeds the neon tube of a shop sign has {N1} turns on its primary coil and {N2} on its secondary. The primary is connected to the {V1} V mains; while the tube is lit, {P2} W is drawn from the secondary. Answer the questions below; give currents in mA.",
          "Der Transformator, der die Neonröhre einer Ladenreklame speist, hat {N1} Windungen auf der Primär- und {N2} auf der Sekundärspule. Die Primärspule hängt am Netz mit {V1} V; während die Röhre leuchtet, werden {P2} W aus der Sekundärspule entnommen. Beantworte die folgenden Fragen; gib Ströme in mA an.")),
      },
      { // k5 santral çıkışında yükseltici transformatör (kV, MW → A)
        vars: { rot: "2", ans: "3", q: "1000", V1: { values: [10.5, 15] }, N1: { values: [200, 300] }, N2: "N1 * 15", P2: { values: [30, 45, 60] }, eta: { values: [0.98, 0.99] } },
        parts: [{ unit: "kV", decimals: 1 }, { decimals: 0 }, { decimals: 0 }, {}],
        figure: (v, f) => trafoFig(f, v, { n1: 3, n2: 9, yuk: (x, ya, yb) => [f.line(x, ya, x + 30, ya), f.line(x, yb, x + 30, yb), f.line(x + 30, ya - 30, x + 30, yb + 14, "ln thick"), f.line(x + 20, ya, x + 40, ya), f.line(x + 20, yb, x + 40, yb), f.line(x + 30, yb + 14, x + 18, yb + 14), f.line(x + 30, yb + 14, x + 42, yb + 14)] }),
        text: X((w) => w("Bir santralde jeneratörün ürettiği {V1} kV'luk gerilim, iletim hattına verilmeden önce bir transformatörle yükseltiliyor. Transformatörün birincil bobininde {N1}, ikincil bobininde {N2} sarım vardır ve hat ikincil bobinden {P2} MW güç çekiyor. Aşağıdaki soruları cevaplayınız; gerilimi kV, akımları A cinsinden veriniz.",
          "At a power station, the {V1} kV produced by the generator is stepped up by a transformer before it goes onto the transmission line. The transformer has {N1} turns on its primary coil and {N2} on its secondary, and the line draws {P2} MW from the secondary. Answer the questions below; give the voltage in kV and the currents in A.",
          "In einem Kraftwerk wird die vom Generator erzeugte Spannung von {V1} kV vor der Einspeisung in die Fernleitung mit einem Transformator heraufgesetzt. Der Transformator hat {N1} Windungen auf der Primär- und {N2} auf der Sekundärspule, und die Leitung nimmt {P2} MW aus der Sekundärspule auf. Beantworte die folgenden Fragen; gib die Spannung in kV und die Ströme in A an.")),
      },
    ],
  });
})();
