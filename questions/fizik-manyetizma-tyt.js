// FİZİK · Akımın manyetik etkisi — TYT (grade 10; Maarif 2026'da 11. sınıf, _mufredat.js → 11):
//   1) kâğıda dik akım taşıyan telin çevresindeki pusulaların N kutuplarının yönü (şekilli, statements).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js vektörel çarpımla bağımsız olarak hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır.
// Yön kodları (kâğıt düzleminde): 1 = ↑, 2 = →, 3 = ↓, 4 = ←.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const ARROW = ["↑", "→", "↓", "←"];
  const sel = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const opp = (x) => `(((${x}) + 1) % 4) + 1`;          // ters yön
  const perp = (x) => `((${x}) % 4) + 1`;               // 90° dönmüş yön

  // ---------- 1) Düz telin çevresindeki pusulalar (şekilli, statements) ----------
  // Sağ el kuralı: başparmak akım yönünde, kıvrılan parmaklar alan yönünde. Akım kâğıttan dışarı (⊙) ise alan
  // çizgileri saat yönünün tersine döner. Yanılgılı öğrenci kuralı ters uygular (sol el): her pusulayı ters yönde sanır.
  const P = ["K", "L", "M"];
  const vars = { cur: { values: [1, 2] } };
  // K telin üstünde, L sağında, M altında. Akım dışarı (cur = 1): K ←, L ↑, M →; içeri (cur = 2): K →, L ↓, M ←.
  vars.tK = "if(cur == 1, 4, 2)"; vars.tL = "if(cur == 1, 1, 3)"; vars.tM = "if(cur == 1, 2, 4)";
  P.forEach((X) => {
    vars["s" + X] = { values: [0, 1] };
    vars["w" + X] = { values: [1, 2] };
    vars["c" + X] = `if(s${X}, t${X}, if(w${X} == 1, ${opp("t" + X)}, ${perp("t" + X)}))`;
  });
// Kurgular için: pusula konumları (birim vektör + uzaklık px). Alan yönü: akım dışarı (+z) için z × konum; içeri için tersi.
  const KON_AD = { "0,1": ["üstte", "above", "oben"], "1,0": ["sağda", "right", "rechts"], "0,-1": ["altta", "below", "unten"], "-1,0": ["solda", "left", "links"] };
  const dirOut = ([ux, uy]) => { const x = -uy, y = ux; return y > 0 ? 1 : x > 0 ? 2 : y < 0 ? 3 : 4; };   // 1 ↑ 2 → 3 ↓ 4 ←
  const PUS_VARS = (pos) => { const o = Object.assign({}, vars); P.forEach((X) => { const c = dirOut(pos[X]); o["t" + X] = `if(cur == 1, ${c}, ${opp(c)})`; }); return o; };
  const PUS_STEPS = (pos) => {
    const w = (X, i) => KON_AD[pos[X][0] + "," + pos[X][1]][i];
    const yon = (X) => { const c = dirOut(pos[X]); return `{if:cur == 1|${ARROW[c - 1]}|${ARROW[((c + 1) % 4)]}}`; };
    const list = (i) => P.map((X) => `${X} (${w(X, i)}) ${yon(X)}`).join(", ");
    return {
      tr: ["Sağ el kuralı: sağ elin başparmağı akım yönünü gösterecek biçimde tel kavranır; dört parmağın kıvrıldığı yön manyetik alan çizgilerinin yönüdür. Pusulanın N kutbu alan yönünü gösterir.",
        `Akım {if:cur == 1|kâğıttan dışarı doğru olduğundan alan çizgileri saat yönünün tersine|kâğıdın içine doğru olduğundan alan çizgileri saat yönünde} döner. Çembere teğet yönler: ${list(0)}.`,
        "I. yargı {if:sK|doğru|yanlış}, II. yargı {if:sL|doğru|yanlış}, III. yargı {if:sM|doğru|yanlış}. (Sık hata: kuralı sol elle ya da akım yönünü ters alarak uygulamak; bu durumda bütün yönler ters bulunur.)"],
      en: ["Right-hand rule: grip the wire with the right thumb along the current; the curled fingers give the direction of the field lines. The N pole of a compass points along the field.",
        `The current is {if:cur == 1|out of the page, so the field lines circle anticlockwise|into the page, so the field lines circle clockwise}. Tangent directions: ${list(1)}.`,
        "Statement I is {if:sK|true|false}, statement II is {if:sL|true|false}, statement III is {if:sM|true|false}. (Common mistake: using the left hand or reversing the current; then every direction comes out reversed.)"],
      de: ["Rechte-Hand-Regel: Den Draht so umfassen, dass der Daumen in Stromrichtung zeigt; die gekrümmten Finger zeigen die Richtung der Feldlinien. Der Nordpol der Kompassnadel zeigt in Feldrichtung.",
        `Der Strom fließt {if:cur == 1|aus der Blattebene heraus, die Feldlinien laufen also gegen den Uhrzeigersinn|in die Blattebene hinein, die Feldlinien laufen also im Uhrzeigersinn}. Tangentenrichtungen: ${list(2)}.`,
        "Aussage I ist {if:sK|richtig|falsch}, Aussage II ist {if:sL|richtig|falsch}, Aussage III ist {if:sM|richtig|falsch}. (Häufiger Fehler: die linke Hand verwenden oder die Stromrichtung umdrehen; dann sind alle Richtungen vertauscht.)"],
    };
  };
  const PUS_FIG = (pos, o = {}) => (v, f) => {
    const s = f.svg(280, 200);
    const cx = 140, cy = 100;
    if (o.karton) s.add(f.rect(30, 14, 220, 172, "ghost"));
    for (const r of [...new Set(P.map((X) => pos[X][2]))]) s.add(f.circle(cx, cy, r, "ghost"));
    s.add(f.dikTel(cx, cy, v.cur === 1, { nokta: 3.5, carpi: 7 }), f.text(cx + 18, cy - 14, "I", { cls: "b" }));
    P.forEach((X) => {
      const [ux, uy, r] = pos[X], x = cx + ux * r, y = cy - uy * r;
      s.add(f.pusula(x, y), f.text(x + (ux ? ux * 20 : 16), y + (uy ? -uy * 12 : 0), X, { cls: "b", halo: true }));
    });
    return s;
  };
  const PUS_SC = (pos, o) => Object.assign({ vars: PUS_VARS(pos), figure: PUS_FIG(pos, o), steps: PUS_STEPS(pos) });

  QB.add({
    id: "fiz10-manyetizma-duz-tel-pusula-yargi", subject: "fizik", topic: "manyetizma", grade: 10, level: 2,
    outcome: "FİZ.11.2.5", beceri: ["FBAB10"],
    vars,
    statements: P.map((X) => ({
      text: T(`${X} noktasındaki pusulanın N kutbu ${sel("c" + X, ARROW)} yönünü gösterir.`,
        `The N pole of the compass at ${X} points ${sel("c" + X, ARROW)}.`,
        `Der Nordpol der Kompassnadel bei ${X} zeigt in Richtung ${sel("c" + X, ARROW)}.`),
      truth: "s" + X,
    })),
    lures: [P.map((X) => (X === "K" ? `if(sK + sL + sM == 3, 1, cK == ${opp("tK")})` : `c${X} == ${opp("t" + X)}`))],   // üçü doğruyken yanılgı boş kalmasın
    text: T(
      "Şekilde, kâğıt düzlemine dik duran uzun, düz bir telden {if:cur == 1|kâğıt düzleminden dışarı doğru (⊙)|kâğıt düzleminin içine doğru (⊗)} sabit bir akım geçmektedir. Telden eşit uzaklıktaki K, L ve M noktalarına küçük pusulalar konmuştur. Telin bu noktalarda oluşturduğu manyetik alan, Dünya'nın manyetik alanının yanında çok büyük olduğuna göre (Dünya'nın alanı önemsenmeyecek),",
      "In the figure, a steady current flows {if:cur == 1|out of the page (⊙)|into the page (⊗)} through a long straight wire perpendicular to the page. Small compasses are placed at points K, L and M, at equal distances from the wire. The wire's magnetic field at these points is much stronger than the Earth's (the Earth's field is neglected).",
      "In der Abbildung fließt durch einen langen, geraden Draht senkrecht zur Blattebene ein konstanter Strom {if:cur == 1|aus der Blattebene heraus (⊙)|in die Blattebene hinein (⊗)}. In den Punkten K, L und M, gleich weit vom Draht entfernt, stehen kleine Kompassnadeln. Das Magnetfeld des Drahtes ist dort viel stärker als das der Erde (das Erdfeld wird vernachlässigt).",
    ),
    figure: (v, f) => {
      const s = f.svg(280, 200);
      const cx = 140, cy = 100, r = 62;
      s.add(f.circle(cx, cy, r, "ghost"), f.dikTel(cx, cy, v.cur === 1, { nokta: 3.5, carpi: 7 }));
      s.add(f.text(cx + 18, cy - 14, "I", { cls: "b" }));
      [["K", cx, cy - r], ["L", cx + r, cy], ["M", cx, cy + r]].forEach(([n, x, y]) => {
        s.add(f.pusula(x, y));
        s.add(f.text(x + (n === "L" ? 20 : 16), y + (n === "L" ? 0 : n === "K" ? -10 : 10), n, { cls: "b" }));
      });
      return s;
    },
    scenarios: [
      {}, // 1: ana kalıp
      Object.assign(PUS_SC({ K: [-1, 0, 62], L: [0, 1, 62], M: [1, 0, 62] }, { karton: true }), { text: T(
        "Şekilde, bir karton levhanın ortasındaki delikten dik olarak geçirilmiş uzun, düz bir telden {if:cur == 1|levhadan dışarı doğru (⊙)|levhanın içine doğru (⊗)} sabit bir akım geçmektedir. Levhanın üzerinde telden eşit uzaklıktaki K, L ve M noktalarına küçük pusulalar konmuştur. Telin bu noktalarda oluşturduğu manyetik alan Dünya'nın alanından çok büyüktür (Dünya'nın alanı önemsenmeyecek).",
        "In the figure, a steady current flows {if:cur == 1|out of the card (⊙)|into the card (⊗)} through a long straight wire passed perpendicularly through a hole in the middle of a cardboard sheet. Small compasses are placed on the sheet at points K, L and M, equally far from the wire. The wire's field at these points is much stronger than the Earth's (the Earth's field is neglected).",
        "In der Abbildung fließt durch einen langen geraden Draht, der senkrecht durch ein Loch in der Mitte einer Pappe geführt ist, ein konstanter Strom {if:cur == 1|aus der Pappe heraus (⊙)|in die Pappe hinein (⊗)}. Auf der Pappe stehen in den Punkten K, L und M, gleich weit vom Draht entfernt, kleine Kompassnadeln. Das Feld des Drahtes ist dort viel stärker als das Erdfeld (das Erdfeld wird vernachlässigt).") }),
      Object.assign(PUS_SC({ K: [0, -1, 62], L: [-1, 0, 62], M: [0, 1, 62] }, {}), { text: T(
        "Bir deney masasında düşey tutulan uzun, düz bir telin kesiti şekilde gösterilmiştir; telden {if:cur == 1|kâğıt düzleminden dışarı doğru (⊙)|kâğıt düzleminin içine doğru (⊗)} bir akım geçmektedir. Telin çevresinde ve ondan eşit uzaklıkta K, L ve M noktalarında küçük pusulalar vardır. Telin alanı, Dünya'nın manyetik alanından çok daha büyük kabul edilmektedir.",
        "A long straight wire held vertically on a lab bench is shown in cross-section; a current flows through it {if:cur == 1|out of the plane of the page (⊙)|into the plane of the page (⊗)}. Small compasses stand around the wire at points K, L and M, all at the same distance from it. The wire's field is taken to be much stronger than the Earth's magnetic field.",
        "Ein auf dem Labortisch senkrecht gehaltener langer gerader Draht ist im Querschnitt gezeigt; durch ihn fließt ein Strom {if:cur == 1|aus der Zeichenebene heraus (⊙)|in die Zeichenebene hinein (⊗)}. Um den Draht stehen in den Punkten K, L und M, alle gleich weit von ihm entfernt, kleine Kompassnadeln. Das Feld des Drahtes wird als viel stärker als das Erdfeld angenommen.") }),
      Object.assign(PUS_SC({ K: [0, 1, 40], L: [0, 1, 75], M: [-1, 0, 58] }, {}), { text: T(
        "Kâğıt düzlemine dik olan uzun bir iletken telden {if:cur == 1|dışarı doğru (⊙)|içeri doğru (⊗)} sabit bir akım akmaktadır. Şekilde gösterildiği gibi K ve L pusulaları telin aynı yanında, ondan farklı uzaklıklarda; M pusulası ise telin solundadır. Telin alanı Dünya'nın alanından çok büyüktür (Dünya'nın alanı önemsenmeyecek).",
        "A steady current flows {if:cur == 1|out of the page (⊙)|into the page (⊗)} through a long conducting wire perpendicular to the page. As shown, compasses K and L lie on the same side of the wire at different distances from it, while compass M lies to its left. The wire's field is much stronger than the Earth's (the Earth's field is neglected).",
        "Durch einen langen, senkrecht zur Blattebene stehenden Leiter fließt ein konstanter Strom {if:cur == 1|aus der Blattebene heraus (⊙)|in die Blattebene hinein (⊗)}. Wie abgebildet liegen die Kompassnadeln K und L auf derselben Seite des Drahtes in unterschiedlichen Abständen, die Nadel M links davon. Das Feld des Drahtes ist viel stärker als das Erdfeld (das Erdfeld wird vernachlässigt).") }),
      Object.assign(PUS_SC({ K: [1, 0, 42], L: [0, -1, 62], M: [1, 0, 80] }, { karton: true }), { text: T(
        "Bir öğrenci, bir kartonun ortasından geçirdiği uzun düz bir telden {if:cur == 1|kartondan dışarı doğru (⊙)|kartonun içine doğru (⊗)} akım geçirirken kartonun üzerine üç küçük pusula yerleştiriyor: K ve M pusulaları telin sağında, telden farklı uzaklıklarda, L pusulası ise telin altındadır. Telin alanının Dünya'nın alanından çok büyük olduğu kabul edilmektedir.",
        "A student passes a current {if:cur == 1|out of the card (⊙)|into the card (⊗)} through a long straight wire threaded through the middle of a piece of card and places three small compasses on the card: K and M lie to the right of the wire at different distances, and L lies below it. The wire's field is assumed to be much stronger than the Earth's.",
        "Eine Schülerin lässt einen Strom {if:cur == 1|aus der Pappe heraus (⊙)|in die Pappe hinein (⊗)} durch einen langen geraden Draht fließen, der durch die Mitte einer Pappe gesteckt ist, und stellt drei kleine Kompassnadeln auf die Pappe: K und M rechts vom Draht in unterschiedlichen Abständen, L darunter. Das Feld des Drahtes soll viel stärker als das Erdfeld sein.") }),
    ],
  });

  QB.solve({
    "fiz10-manyetizma-duz-tel-pusula-yargi": {
      tr: [
        "Sağ el kuralı: sağ elin başparmağı akım yönünü gösterecek biçimde tel kavranır; dört parmağın kıvrıldığı yön manyetik alan çizgilerinin yönüdür. Pusulanın N kutbu alan yönünü gösterir.",
        "Akım {if:cur == 1|kâğıttan dışarı doğru olduğundan alan çizgileri saat yönünün tersine|kâğıdın içine doğru olduğundan alan çizgileri saat yönünde} döner. Çembere teğet yönler: K (üstte) {if:cur == 1|←|→}, L (sağda) {if:cur == 1|↑|↓}, M (altta) {if:cur == 1|→|←}.",
        "I. yargı {if:sK|doğru|yanlış}, II. yargı {if:sL|doğru|yanlış}, III. yargı {if:sM|doğru|yanlış}. (Sık hata: kuralı sol elle ya da akım yönünü ters alarak uygulamak; bu durumda bütün yönler ters bulunur.)",
      ],
      en: [
        "Right-hand rule: grip the wire with the right thumb along the current; the curled fingers give the direction of the field lines. The N pole of a compass points along the field.",
        "The current is {if:cur == 1|out of the page, so the field lines circle anticlockwise|into the page, so the field lines circle clockwise}. Tangent directions: K (above) {if:cur == 1|←|→}, L (right) {if:cur == 1|↑|↓}, M (below) {if:cur == 1|→|←}.",
        "Statement I is {if:sK|true|false}, statement II is {if:sL|true|false}, statement III is {if:sM|true|false}. (Common mistake: using the left hand or reversing the current; then every direction comes out reversed.)",
      ],
      de: [
        "Rechte-Hand-Regel: Den Draht so umfassen, dass der Daumen in Stromrichtung zeigt; die gekrümmten Finger zeigen die Richtung der Feldlinien. Der Nordpol der Kompassnadel zeigt in Feldrichtung.",
        "Der Strom fließt {if:cur == 1|aus der Blattebene heraus, die Feldlinien laufen also gegen den Uhrzeigersinn|in die Blattebene hinein, die Feldlinien laufen also im Uhrzeigersinn}. Tangentenrichtungen: K (oben) {if:cur == 1|←|→}, L (rechts) {if:cur == 1|↑|↓}, M (unten) {if:cur == 1|→|←}.",
        "Aussage I ist {if:sK|richtig|falsch}, Aussage II ist {if:sL|richtig|falsch}, Aussage III ist {if:sM|richtig|falsch}. (Häufiger Fehler: die linke Hand verwenden oder die Stromrichtung umdrehen; dann sind alle Richtungen vertauscht.)",
      ],
    },
  });
})();
