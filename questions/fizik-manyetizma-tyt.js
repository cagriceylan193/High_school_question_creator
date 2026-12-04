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
    lures: [P.map((X) => `c${X} == ${opp("t" + X)}`)],
    text: T(
      "Şekilde, kâğıt düzlemine dik duran uzun, düz bir telden {if:cur == 1|kâğıt düzleminden dışarı doğru (⊙)|kâğıt düzleminin içine doğru (⊗)} sabit bir akım geçmektedir. Telden eşit uzaklıktaki K, L ve M noktalarına küçük pusulalar konmuştur. Telin bu noktalarda oluşturduğu manyetik alan, Dünya'nın manyetik alanının yanında çok büyük olduğuna göre (Dünya'nın alanı önemsenmeyecek), aşağıdaki yargılardan hangileri doğrudur?",
      "In the figure, a steady current flows {if:cur == 1|out of the page (⊙)|into the page (⊗)} through a long straight wire perpendicular to the page. Small compasses are placed at points K, L and M, at equal distances from the wire. The wire's magnetic field at these points is much stronger than the Earth's (the Earth's field is neglected). Which of the following statements are correct?",
      "In der Abbildung fließt durch einen langen, geraden Draht senkrecht zur Blattebene ein konstanter Strom {if:cur == 1|aus der Blattebene heraus (⊙)|in die Blattebene hinein (⊗)}. In den Punkten K, L und M, gleich weit vom Draht entfernt, stehen kleine Kompassnadeln. Das Magnetfeld des Drahtes ist dort viel stärker als das der Erde (das Erdfeld wird vernachlässigt). Welche der folgenden Aussagen sind richtig?",
    ),
    figure: (v, f) => {
      const s = f.svg(280, 200);
      const cx = 140, cy = 100, r = 62;
      s.add(f.circle(cx, cy, r, "ghost"), f.circle(cx, cy, 11, "obj"));
      if (v.cur === 1) s.add(f.dot(cx, cy, 3.5));
      else s.add(f.line(cx - 7, cy - 7, cx + 7, cy + 7), f.line(cx - 7, cy + 7, cx + 7, cy - 7));
      s.add(f.text(cx + 18, cy - 14, "I", { cls: "b" }));
      [["K", cx, cy - r], ["L", cx + r, cy], ["M", cx, cy + r]].forEach(([n, x, y]) => {
        s.add(f.circle(x, y, 9, "obj"), f.dot(x, y, 1.5));
        s.add(f.text(x + (n === "L" ? 20 : 16), y + (n === "L" ? 0 : n === "K" ? -10 : 10), n, { cls: "b" }));
      });
      return s;
    },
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
