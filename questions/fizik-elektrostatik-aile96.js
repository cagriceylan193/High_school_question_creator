// FİZİK · Coulomb yasası (11. sınıf, zor) — aile-96 (#96): yalıtkan sıvı ortamda (bağıl dielektrik
// sabiti εr) noktasal yükler arasındaki kuvvet ve düzgün çokgen/çember üzerine dizilmiş yüklerin merkezdeki
// yüke uyguladığı bileşke kuvvet (simetri: eksik ya da farklı yük).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile96.js) yeniden hesaplar.
// Birimler: yük μC, uzaklık cm → F = 9·10⁹·q₁q₂·10⁻¹²/(εr·r²·10⁻⁴) = 90·q₁q₂/(εr·r²) N.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // İki (ya da üç) yük; altta ortam bandı
  const ortamFig = (f, o) => {
    const s = f.svg(340, 170);
    if (o.sivi) s.add(f.rect(10, 30, 320, 124, "liq2"), f.line(10, 30, 330, 30, "liq-edge"), f.text(320, 52, o.sivi, { a: "end", halo: true }));
    else s.add(f.text(320, 52, FC(f, "hava", "air", "Luft"), { a: "end", cls: "mut" }));
    const ys = 92;
    o.yukler.forEach((y) => s.add(f.yuk(y.x, ys, y.q, { et: y.et, etDy: 22 })));
    (o.olcu || []).forEach((d) => s.add(f.dimH(d.x1, d.x2, ys + 42, d.s, true)));
    if (o.ust) s.add(f.text(170, 18, o.ust, { halo: true }));
    return s;
  };
  // Düzgün çokgen: n köşe, eksik/farklı köşeler; merkezde Q
  const cokgenFig = (f, o) => {
    const s = f.svg(340, 250), cx = 150, cy = 125, R = 88, n = o.n;
    const p = []; for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (2 * Math.PI * i) / n; p.push([cx + R * Math.cos(a), cy - R * Math.sin(a)]); }
    if (o.cember) s.add(f.circle(cx, cy, R, "thin")); else s.add(f.poly(p, "thin"));
    p.forEach(([x, y], i) => {
      const k = (o.kose || {})[i];
      if (k === "yok") s.add(f.circle(x, y, 10, "thin"), f.text(x, y, "?", { cls: "mut", size: 11 }));
      else s.add(f.yuk(x, y, k && k.isr ? k.isr : "+", { r: 10, size: 12 }), k && k.et ? f.text(x + (x >= cx ? 16 : -16), y - 12, k.et, { a: x >= cx ? "start" : "end", halo: true, size: 12 }) : "");
    });
    s.add(f.yuk(cx, cy, "+", { r: 11, cls: "acc" }), f.text(cx + 16, cy + 22, "Q", { a: "start", cls: "b" }));
    if (o.olcu) s.add(f.dashed(cx, cy, p[o.olcuI || 1][0], p[o.olcuI || 1][1]), f.text((cx + p[o.olcuI || 1][0]) / 2 + 2, (cy + p[o.olcuI || 1][1]) / 2 - 10, "R", { a: "start", halo: true, size: 12 }));
    (o.olcu ? [o.olcu] : []).concat(o.sag || []).forEach((t, i) => s.add(f.text(332, 26 + 20 * i, t, { a: "end" })));
    return s;
  };

  // ---------- Aile "coulomb-dielektrik-ortam" (11 | elektrostatik | zor) ----------
  QB.add({
    id: "fiz11-coulomb-dielektrik-ortam-zor", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "coulomb-dielektrik-ortam",
    unit: "N", decimals: 1,
    scenarios: [
      { // k1 sıvıya alınıp yaklaştırılan yükler
        vars: { F: { values: [36, 48, 72] }, r1: { values: [6, 9] }, r2: { values: [3, 4] }, eps: { values: [2, 3, 4] } },
        where: [tieYok("F * r1 * r1 / (eps * r2 * r2)", 10)],
        answer: "F * r1 * r1 / (eps * r2 * r2)",
        distractors: ["F * r1 * r1 / (r2 * r2)", "F * r1 / (eps * r2)", "F * eps * r1 * r1 / (r2 * r2)", "F / eps"],
        figure: (v, f) => ortamFig(f, { sivi: "εr = " + f.n(v.eps), yukler: [{ x: 110, q: "+", et: "q₁" }, { x: 230, q: "+", et: "q₂" }], olcu: [{ x1: 110, x2: 230, s: "r₂ = " + f.n(v.r2) + " cm" }], ust: FC(f, "havada: r₁ = ", "in air: r₁ = ", "in Luft: r₁ = ") + v.r1 + " cm, F = " + v.F + " N" }),
        text: X((w) => w("Havada aralarındaki uzaklık {r1} cm iken birbirine {F} N büyüklüğünde elektriksel kuvvet uygulayan iki noktasal yük, bağıl dielektrik sabiti εr = {eps} olan yalıtkan bir sıvının içine alınıyor ve aralarındaki uzaklık {r2} cm yapılıyor. Yükler arasındaki elektriksel kuvvet kaç N olur? (Havanın εr'si 1 alınacak; yük miktarları değişmiyor.)",
          "Two point charges that exert an electric force of {F} N on each other in air at a separation of {r1} cm are moved into an insulating liquid with relative permittivity εr = {eps}, and their separation is made {r2} cm. What is the electric force between them now, in N? (Take εr of air as 1; the charges do not change.)",
          "Zwei Punktladungen, die in Luft im Abstand {r1} cm eine elektrische Kraft von {F} N aufeinander ausüben, werden in eine isolierende Flüssigkeit mit der relativen Permittivität εr = {eps} gebracht, und ihr Abstand wird {r2} cm. Wie groß ist die elektrische Kraft jetzt, in N? (εr von Luft = 1; die Ladungen ändern sich nicht.)")),
        steps: X((w) => [
          w("Ortamda F = k·q₁q₂/(εr·r²): kuvvet εr'ye ve r²'ye ters orantılıdır.", "In a medium F = k·q₁q₂/(εr·r²): the force is inversely proportional to εr and r².", "Im Medium gilt F = k·q₁q₂/(εr·r²): umgekehrt proportional zu εr und r²."),
          w("F' = {F}·({r1}/{r2})²/{eps} = {=F*r1*r1/(eps*r2*r2):1} N.", "F' = {F}·({r1}/{r2})²/{eps} = {=F*r1*r1/(eps*r2*r2):1} N.", "F' = {F}·({r1}/{r2})²/{eps} = {=F*r1*r1/(eps*r2*r2):1} N.")]),
      },
      { // k2 aynı kuvvet için sıvıdaki uzaklık
        vars: { r: { values: [6, 9, 12, 15] }, eps: { values: [2.25, 4, 6.25, 9] } },
        answer: "r / sqrt(eps)", unit: "cm",
        distractors: ["r / eps", "r * sqrt(eps)", "r * eps", "r / 2"],
        figure: (v, f) => ortamFig(f, { sivi: "εr = " + f.n(v.eps), yukler: [{ x: 120, q: "+", et: "q₁" }, { x: 220, q: "−", et: "q₂" }], olcu: [{ x1: 120, x2: 220, s: "r' = ?" }], ust: FC(f, "havada: r = ", "in air: r = ", "in Luft: r = ") + v.r + " cm" }),
        text: X((w) => w("Bir deneyde, havada aralarında {r} cm uzaklık bulunan iki noktasal yük arasındaki çekme kuvveti ölçülüyor. Ardından aynı yükler bağıl dielektrik sabiti εr = {eps} olan yalıtkan bir sıvının içine yerleştiriliyor. Sıvıdaki çekme kuvvetinin havadakiyle aynı olması için yükler arasındaki uzaklık kaç cm olmalıdır? (Havanın εr'si 1 alınacak.)",
          "In an experiment, the attractive force between two point charges {r} cm apart in air is measured. Then the same charges are placed in an insulating liquid with relative permittivity εr = {eps}. What must their separation be, in cm, for the attraction in the liquid to equal that in air? (Take εr of air as 1.)",
          "In einem Versuch wird die Anziehungskraft zwischen zwei Punktladungen im Abstand {r} cm in Luft gemessen. Dann werden dieselben Ladungen in eine isolierende Flüssigkeit mit εr = {eps} gebracht. Wie groß muss ihr Abstand in cm sein, damit die Anziehung gleich der in Luft ist? (εr von Luft = 1.)")),
        steps: X((w) => [
          w("Eşitlik: k·q₁q₂/{r}² = k·q₁q₂/({eps}·r'²) → r'² = {r}²/{eps}.", "Equality: k·q₁q₂/{r}² = k·q₁q₂/({eps}·r'²) → r'² = {r}²/{eps}.", "Gleichheit: k·q₁q₂/{r}² = k·q₁q₂/({eps}·r'²) → r'² = {r}²/{eps}."),
          w("r' = {r}/√{eps} = {=r/sqrt(eps):1} cm.", "r' = {r}/√{eps} = {=r/sqrt(eps):1} cm.", "r' = {r}/√{eps} = {=r/sqrt(eps):1} cm.")]),
      },
      { // k3 iki ölçümden εr
        vars: { r2: { values: [3, 5] }, r1: "2 * r2", F2: { values: [8, 12, 16, 20] }, eps: { values: [2, 2.5, 4, 5] }, F1: "F2 * eps / 4" },
        answer: "F1 * r1 * r1 / (F2 * r2 * r2)", unit: "",
        distractors: ["F1 / F2", "F2 * r2 * r2 / (F1 * r1 * r1)", "F1 * r1 / (F2 * r2)", "4 * F2 / F1"],
        figure: (v, f) => ortamFig(f, { sivi: "εr = ?", yukler: [{ x: 130, q: "+", et: "q₁" }, { x: 210, q: "+", et: "q₂" }], olcu: [{ x1: 130, x2: 210, s: f.n(v.r2) + " cm" }], ust: FC(f, "havada: ", "in air: ", "in Luft: ") + v.r1 + " cm → " + f.n(v.F1) + " N · " + FC(f, "yağda: ", "in oil: ", "im Öl: ") + f.n(v.F2) + " N" }),
        text: X((w) => w("İki noktasal yük havada aralarında {r1} cm uzaklık varken birbirine {F1} N kuvvet uyguluyor. Aynı yükler bir yağın içine alınıp aralarındaki uzaklık {r2} cm yapıldığında kuvvet {F2} N oluyor. Yağın bağıl dielektrik sabiti (εr) kaçtır? (Havanın εr'si 1 alınacak.)",
          "Two point charges exert a force of {F1} N on each other in air at a separation of {r1} cm. When the same charges are placed in an oil and their separation is made {r2} cm, the force becomes {F2} N. What is the relative permittivity (εr) of the oil? (Take εr of air as 1.)",
          "Zwei Punktladungen üben in Luft im Abstand {r1} cm eine Kraft von {F1} N aufeinander aus. In einem Öl mit dem Abstand {r2} cm beträgt die Kraft {F2} N. Wie groß ist die relative Permittivität (εr) des Öls? (εr von Luft = 1.)")),
        steps: X((w) => [
          w("F₁ = k·q₁q₂/{r1}², F₂ = k·q₁q₂/(εr·{r2}²) → F₁/F₂ = εr·{r2}²/{r1}².", "F₁ = k·q₁q₂/{r1}², F₂ = k·q₁q₂/(εr·{r2}²) → F₁/F₂ = εr·{r2}²/{r1}².", "F₁ = k·q₁q₂/{r1}², F₂ = k·q₁q₂/(εr·{r2}²) → F₁/F₂ = εr·{r2}²/{r1}²."),
          w("εr = ({F1}/{F2})·({r1}/{r2})² = {=F1*r1*r1/(F2*r2*r2):1}.", "εr = ({F1}/{F2})·({r1}/{r2})² = {=F1*r1*r1/(F2*r2*r2):1}.", "εr = ({F1}/{F2})·({r1}/{r2})² = {=F1*r1*r1/(F2*r2*r2):1}.")]),
      },
      { // k4 dokunma sonrası sıvıda kuvvet
        vars: { q1: { values: [8, 10, 12] }, q2: { values: [2, 4, 6] }, eps: { values: [2, 4, 5] }, r: { values: [3, 6] } },
        where: [tieYok("90 * (q1 - q2) * (q1 - q2) / (4 * eps * r * r)", 10)],
        answer: "90 * (q1 - q2) * (q1 - q2) / (4 * eps * r * r)",
        distractors: ["90 * q1 * q2 / (eps * r * r)", "90 * (q1 - q2) * (q1 - q2) / (4 * r * r)", "90 * (q1 + q2) * (q1 + q2) / (4 * eps * r * r)", "90 * (q1 - q2) * (q1 - q2) / (eps * r * r)"],
        figure: (v, f) => ortamFig(f, { sivi: "εr = " + f.n(v.eps), yukler: [{ x: 110, q: "+", et: "K" }, { x: 230, q: "+", et: "L" }], olcu: [{ x1: 110, x2: 230, s: "r = " + f.n(v.r) + " cm" }], ust: FC(f, "önce: K +", "before: K +", "vorher: K +") + v.q1 + " μC, L −" + v.q2 + " μC" }),
        text: X((w) => w("Özdeş iki iletken küreden K'nin yükü +{q1} μC, L'nin yükü −{q2} μC'dir. Küreler birbirine dokundurulup ayrılıyor; sonra bağıl dielektrik sabiti εr = {eps} olan bir yağın içinde aralarında {r} cm uzaklık olacak biçimde tutuluyor. Küreler arasındaki elektriksel kuvvet kaç N olur? (k = 9·10⁹ N·m²/C²; küreler noktasal yük gibi davranır.)",
          "Of two identical conducting spheres, K carries +{q1} μC and L carries −{q2} μC. They are touched together and separated, then held {r} cm apart inside an oil of relative permittivity εr = {eps}. What is the electric force between them, in N? (k = 9·10⁹ N·m²/C²; the spheres act as point charges.)",
          "Von zwei gleichen leitenden Kugeln trägt K +{q1} μC und L −{q2} μC. Sie werden berührt und getrennt und dann in einem Öl mit εr = {eps} im Abstand {r} cm gehalten. Wie groß ist die elektrische Kraft zwischen ihnen in N? (k = 9·10⁹ N·m²/C²; Kugeln wie Punktladungen.)")),
        steps: X((w) => [
          w("Dokunmadan sonra her kürede ({q1} − {q2})/2 = {=(q1-q2)/2} μC olur.", "After touching each sphere has ({q1} − {q2})/2 = {=(q1-q2)/2} μC.", "Nach der Berührung trägt jede Kugel ({q1} − {q2})/2 = {=(q1-q2)/2} μC."),
          w("F = 9·10⁹·({=(q1-q2)/2}·10⁻⁶)²/({eps}·{=r/100}²) = {=90*(q1-q2)*(q1-q2)/(4*eps*r*r):1} N (itme).", "F = 9·10⁹·({=(q1-q2)/2}·10⁻⁶)²/({eps}·{=r/100}²) = {=90*(q1-q2)*(q1-q2)/(4*eps*r*r):1} N (repulsion).", "F = 9·10⁹·({=(q1-q2)/2}·10⁻⁶)²/({eps}·{=r/100}²) = {=90*(q1-q2)*(q1-q2)/(4*eps*r*r):1} N (Abstoßung).")]),
      },
      { // k5 sıvıda doğrusal üç yük: ortadakine bileşke
        vars: { qA: { values: [4, 6, 8] }, qB: { values: [1, 2] }, qC: { values: [2, 3, 4] }, d1: { values: [2, 3] }, d2: { values: [2, 3, 4] }, eps: { values: [2, 3] } },
        where: ["abs(qA / (d1 * d1) - qC / (d2 * d2)) > 0.2", tieYok("90 * qB * abs(qA / (d1 * d1) - qC / (d2 * d2)) / eps", 10)],
        answer: "90 * qB * abs(qA / (d1 * d1) - qC / (d2 * d2)) / eps",
        distractors: ["90 * qB * (qA / (d1 * d1) + qC / (d2 * d2)) / eps", "90 * qB * abs(qA / (d1 * d1) - qC / (d2 * d2))", "90 * qB * abs(qA / d1 - qC / d2) / eps", "90 * qB * abs(qA - qC) / (eps * (d1 + d2) * (d1 + d2))"],
        figure: (v, f) => ortamFig(f, { sivi: "εr = " + f.n(v.eps), yukler: [{ x: 60, q: "+", et: "+" + v.qA + " μC" }, { x: 60 + 220 * v.d1 / (v.d1 + v.d2), q: "+", et: "+" + v.qB + " μC" }, { x: 280, q: "+", et: "+" + v.qC + " μC" }], olcu: [{ x1: 60, x2: 60 + 220 * v.d1 / (v.d1 + v.d2), s: f.n(v.d1) + " cm" }, { x1: 60 + 220 * v.d1 / (v.d1 + v.d2), x2: 280, s: f.n(v.d2) + " cm" }], ust: FC(f, "ortadaki yüke bileşke kuvvet = ?", "net force on the middle charge = ?", "Gesamtkraft auf die mittlere Ladung = ?") }),
        text: X((w) => w("Bağıl dielektrik sabiti εr = {eps} olan bir yağın içinde, bir doğru üzerinde +{qA} μC, +{qB} μC ve +{qC} μC'lik noktasal yükler sabitlenmiştir. Ortadaki yük soldakinden {d1} cm, sağdakinden {d2} cm uzaktadır. Ortadaki yüke etki eden bileşke elektriksel kuvvet kaç N'dur? (k = 9·10⁹ N·m²/C²)",
          "Point charges of +{qA} μC, +{qB} μC and +{qC} μC are fixed on a straight line inside an oil of relative permittivity εr = {eps}. The middle charge is {d1} cm from the left one and {d2} cm from the right one. What is the net electric force on the middle charge, in N? (k = 9·10⁹ N·m²/C²)",
          "In einem Öl mit εr = {eps} sind auf einer Geraden die Punktladungen +{qA} μC, +{qB} μC und +{qC} μC befestigt. Die mittlere ist {d1} cm von der linken und {d2} cm von der rechten entfernt. Wie groß ist die Gesamtkraft auf die mittlere Ladung in N? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Soldaki iter: 90·{qA}·{qB}/({eps}·{d1}²) = {=90*qA*qB/(eps*d1*d1):1} N; sağdaki ters yönde iter: 90·{qC}·{qB}/({eps}·{d2}²) = {=90*qC*qB/(eps*d2*d2):1} N.", "The left one pushes: 90·{qA}·{qB}/({eps}·{d1}²) = {=90*qA*qB/(eps*d1*d1):1} N; the right one pushes the other way: 90·{qC}·{qB}/({eps}·{d2}²) = {=90*qC*qB/(eps*d2*d2):1} N.", "Die linke stößt ab: 90·{qA}·{qB}/({eps}·{d1}²) = {=90*qA*qB/(eps*d1*d1):1} N; die rechte in Gegenrichtung: 90·{qC}·{qB}/({eps}·{d2}²) = {=90*qC*qB/(eps*d2*d2):1} N."),
          w("Bileşke: |fark| = {=90*qB*abs(qA/(d1*d1)-qC/(d2*d2))/eps:1} N.", "Net: |difference| = {=90*qB*abs(qA/(d1*d1)-qC/(d2*d2))/eps:1} N.", "Gesamt: |Differenz| = {=90*qB*abs(qA/(d1*d1)-qC/(d2*d2))/eps:1} N.")]),
      },
    ],
  });

  // ---------- Aile "coulomb-simetrik-dizilim" (11 | elektrostatik | zor) ----------
  QB.add({
    id: "fiz11-coulomb-simetrik-dizilim-zor", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "coulomb-simetrik-dizilim",
    unit: "N", decimals: 1,
    scenarios: [
      { // k1 altıgenin bir köşesi boş
        vars: { q: { values: [2, 3, 4] }, Q: { values: [1, 2, 5] }, R: { values: [3, 5, 6] } },
        where: [tieYok("90 * q * Q / (R * R)", 10)],
        answer: "90 * q * Q / (R * R)",
        distractors: ["0", "5 * 90 * q * Q / (R * R)", "6 * 90 * q * Q / (R * R)", "90 * q * Q / R"],
        figure: (v, f) => cokgenFig(f, { n: 6, kose: { 0: "yok" }, olcu: "R = " + f.n(v.R) + " cm", olcuI: 2, sag: ["q = +" + v.q + " μC", "Q = +" + v.Q + " μC"] }),
        text: X((w) => w("Merkezinden köşelerine uzaklığı R = {R} cm olan düzgün bir altıgenin beş köşesinde +{q} μC'lik özdeş noktasal yükler, merkezinde ise +{Q} μC'lik bir yük vardır; altıncı köşe boştur. Merkezdeki yüke etki eden bileşke elektriksel kuvvet kaç N'dur? (k = 9·10⁹ N·m²/C²)",
          "Five vertices of a regular hexagon whose vertices are R = {R} cm from its centre hold identical point charges of +{q} μC, the sixth vertex is empty, and a +{Q} μC charge sits at the centre. What is the net electric force on the central charge, in N? (k = 9·10⁹ N·m²/C²)",
          "Fünf Ecken eines regelmäßigen Sechsecks (Ecken R = {R} cm vom Mittelpunkt) tragen gleiche Punktladungen +{q} μC, die sechste ist leer, im Mittelpunkt sitzt +{Q} μC. Wie groß ist die Gesamtkraft auf die mittlere Ladung in N? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Altı köşe dolu olsaydı kuvvetler birbirini götürürdü; boş köşe, o köşedeki yükün kuvvetinin tersi kadar bileşke bırakır.", "With all six vertices filled the forces would cancel; the empty vertex leaves a net force equal and opposite to what its charge would have exerted.", "Mit allen sechs Ladungen höben sich die Kräfte auf; die leere Ecke hinterlässt eine Gesamtkraft gleich der fehlenden Kraft mit umgekehrter Richtung."),
          w("F = 9·10⁹·{q}·10⁻⁶·{Q}·10⁻⁶/{=R/100}² = {=90*q*Q/(R*R):1} N, boş köşeye doğru.", "F = 9·10⁹·{q}·10⁻⁶·{Q}·10⁻⁶/{=R/100}² = {=90*q*Q/(R*R):1} N, towards the empty vertex.", "F = 9·10⁹·{q}·10⁻⁶·{Q}·10⁻⁶/{=R/100}² = {=90*q*Q/(R*R):1} N, zur leeren Ecke hin.")]),
      },
      { // k2 karenin bir köşesinde farklı yük
        vars: { q: { values: [4, 6] }, q2: { values: [1, 2, 8] }, Q: { values: [1, 2] }, a: { values: [3, 6] } },
        where: [tieYok("180 * Q * abs(q - q2) / (a * a)", 10)],
        answer: "180 * Q * abs(q - q2) / (a * a)",
        distractors: ["90 * Q * abs(q - q2) / (a * a)", "180 * Q * (q + q2) / (a * a)", "90 * Q * q2 / (a * a)", "0"],
        figure: (v, f) => cokgenFig(f, { n: 4, kose: { 0: { et: "+" + v.q2 + " μC" } }, sag: ["a = " + f.n(v.a) + " cm", FC(f, "diğerleri: +", "others: +", "übrige: +") + v.q + " μC", "Q = +" + v.Q + " μC"] }),
        text: X((w) => w("Kenar uzunluğu a = {a} cm olan bir karenin üç köşesinde +{q} μC'lik, dördüncü köşesinde +{q2} μC'lik noktasal yük vardır. Karenin merkezine +{Q} μC'lik bir yük konuyor. Merkezdeki yüke etki eden bileşke elektriksel kuvvet kaç N'dur? (k = 9·10⁹ N·m²/C²)",
          "Three corners of a square of side a = {a} cm hold +{q} μC point charges and the fourth corner holds +{q2} μC. A +{Q} μC charge is placed at the centre of the square. What is the net electric force on it, in N? (k = 9·10⁹ N·m²/C²)",
          "Drei Ecken eines Quadrats mit der Seitenlänge a = {a} cm tragen +{q} μC, die vierte +{q2} μC. In den Mittelpunkt kommt +{Q} μC. Wie groß ist die Gesamtkraft auf diese Ladung in N? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Merkezin köşelere uzaklığı r = a/√2 → r² = {=a*a/2} cm². Karşılıklı eşit yükler birbirini dengeler; geriye köşegen boyunca ({q} − {q2}) μC'lik fark kalır.", "The centre is r = a/√2 from each corner → r² = {=a*a/2} cm². Equal opposite charges cancel; along one diagonal a difference of ({q} − {q2}) μC remains.", "Abstand Mitte–Ecke r = a/√2 → r² = {=a*a/2} cm². Gleiche gegenüberliegende Ladungen heben sich auf; auf einer Diagonale bleibt ({q} − {q2}) μC."),
          w("F = 90·{Q}·{=abs(q-q2)}/{=a*a/2} = {=180*Q*abs(q-q2)/(a*a):1} N.", "F = 90·{Q}·{=abs(q-q2)}/{=a*a/2} = {=180*Q*abs(q-q2)/(a*a):1} N.", "F = 90·{Q}·{=abs(q-q2)}/{=a*a/2} = {=180*Q*abs(q-q2)/(a*a):1} N.")]),
      },
      { // k3 sekizgende bir yük ters işaretli
        vars: { q: { values: [1, 2, 3] }, Q: { values: [2, 4] }, R: { values: [3, 6] } },
        where: [tieYok("180 * q * Q / (R * R)", 10)],
        answer: "180 * q * Q / (R * R)",
        distractors: ["90 * q * Q / (R * R)", "0", "8 * 90 * q * Q / (R * R)", "360 * q * Q / (R * R)"],
        figure: (v, f) => cokgenFig(f, { n: 8, cember: true, kose: { 0: { isr: "−" } }, olcu: "R = " + f.n(v.R) + " cm", olcuI: 3, sag: ["|q| = " + v.q + " μC", "Q = +" + v.Q + " μC"] }),
        text: X((w) => w("Yarıçapı R = {R} cm olan bir çemberin üzerine eşit aralıklarla sekiz noktasal yük yerleştirilmiştir: bunlardan yedisi +{q} μC, biri −{q} μC'dir. Çemberin merkezindeki +{Q} μC'lik yüke etki eden bileşke elektriksel kuvvet kaç N'dur? (k = 9·10⁹ N·m²/C²)",
          "Eight point charges are placed at equal intervals on a circle of radius R = {R} cm: seven of them are +{q} μC and one is −{q} μC. What is the net electric force on a +{Q} μC charge at the centre of the circle, in N? (k = 9·10⁹ N·m²/C²)",
          "Auf einem Kreis mit dem Radius R = {R} cm sitzen in gleichen Abständen acht Punktladungen: sieben mit +{q} μC, eine mit −{q} μC. Wie groß ist die Gesamtkraft auf eine Ladung +{Q} μC im Kreismittelpunkt in N? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Sekiz yük de +{q} μC olsaydı bileşke sıfır olurdu. Bir yükü −{q} yapmak o noktaya −2·{q} μC eklemekle aynıdır.", "With all eight at +{q} μC the net force would be zero. Making one −{q} is like adding −2·{q} μC at that point.", "Wären alle acht +{q} μC, wäre die Gesamtkraft null. Eine Ladung −{q} entspricht dem Hinzufügen von −2·{q} μC an dieser Stelle."),
          w("F = 90·(2·{q})·{Q}/{R}² = {=180*q*Q/(R*R):1} N, ters işaretli yüke doğru.", "F = 90·(2·{q})·{Q}/{R}² = {=180*q*Q/(R*R):1} N, towards the opposite charge.", "F = 90·(2·{q})·{Q}/{R}² = {=180*q*Q/(R*R):1} N, zur entgegengesetzten Ladung hin.")]),
      },
      { // k4 altıgenin komşu iki köşesi boş
        vars: { q: { values: [2, 3, 4] }, Q: { values: [1, 2] }, R: { values: [3, 5, 6] } },
        where: [tieYok("sqrt(3) * 90 * q * Q / (R * R)", 10)],
        answer: "sqrt(3) * 90 * q * Q / (R * R)",
        distractors: ["2 * 90 * q * Q / (R * R)", "90 * q * Q / (R * R)", "4 * 90 * q * Q / (R * R)", "sqrt(2) * 90 * q * Q / (R * R)"],
        figure: (v, f) => cokgenFig(f, { n: 6, kose: { 0: "yok", 1: "yok" }, olcu: "R = " + f.n(v.R) + " cm", olcuI: 3, sag: ["q = +" + v.q + " μC", "Q = +" + v.Q + " μC"] }),
        text: X((w) => w("Merkezinden köşelerine uzaklığı R = {R} cm olan düzgün bir altıgenin komşu iki köşesi boş, diğer dört köşesinde +{q} μC'lik özdeş yükler vardır. Altıgenin merkezindeki +{Q} μC'lik yüke etki eden bileşke elektriksel kuvvet kaç N'dur? (k = 9·10⁹ N·m²/C²; √3 ≈ 1,73)",
          "Two adjacent vertices of a regular hexagon (vertices R = {R} cm from the centre) are empty and the other four hold identical +{q} μC charges. What is the net electric force on a +{Q} μC charge at the centre, in N? (k = 9·10⁹ N·m²/C²; √3 ≈ 1.73)",
          "Zwei benachbarte Ecken eines regelmäßigen Sechsecks (Ecken R = {R} cm vom Mittelpunkt) sind leer, die übrigen vier tragen +{q} μC. Wie groß ist die Gesamtkraft auf +{Q} μC im Mittelpunkt in N? (k = 9·10⁹ N·m²/C²; √3 ≈ 1,73)")),
        steps: X((w) => [
          w("Her boş köşe, kendi yönünde F = 90·{q}·{Q}/{R}² = {=90*q*Q/(R*R):1} N'luk eksik bırakır; bu iki kuvvet arasında 60° vardır.", "Each empty vertex leaves a missing force F = 90·{q}·{Q}/{R}² = {=90*q*Q/(R*R):1} N; the two are 60° apart.", "Jede leere Ecke hinterlässt F = 90·{q}·{Q}/{R}² = {=90*q*Q/(R*R):1} N; die beiden schließen 60° ein."),
          w("Bileşke: 2·F·cos 30° = √3·F = {=sqrt(3)*90*q*Q/(R*R):1} N.", "Net: 2·F·cos 30° = √3·F = {=sqrt(3)*90*q*Q/(R*R):1} N.", "Gesamt: 2·F·cos 30° = √3·F = {=sqrt(3)*90*q*Q/(R*R):1} N.")]),
      },
      { // k5 eşkenar üçgende bir köşede iki kat yük
        vars: { q: { values: [1, 2, 3] }, Q: { values: [2, 3] }, a: { values: [3, 6, 9] } },
        where: [tieYok("270 * q * Q / (a * a)", 10)],
        answer: "270 * q * Q / (a * a)",
        distractors: ["90 * q * Q / (a * a)", "540 * q * Q / (a * a)", "0", "180 * q * Q / (a * a)"],
        figure: (v, f) => cokgenFig(f, { n: 3, kose: { 0: { et: "+" + 2 * v.q + " μC" } }, sag: ["a = " + f.n(v.a) + " cm", FC(f, "diğerleri: +", "others: +", "übrige: +") + v.q + " μC", "Q = +" + v.Q + " μC"] }),
        text: X((w) => w("Kenar uzunluğu a = {a} cm olan bir eşkenar üçgenin iki köşesinde +{q} μC'lik, üçüncü köşesinde +{=2*q} μC'lik noktasal yük vardır. Üçgenin ağırlık merkezine konan +{Q} μC'lik yüke etki eden bileşke elektriksel kuvvet kaç N'dur? (k = 9·10⁹ N·m²/C²)",
          "Two corners of an equilateral triangle of side a = {a} cm hold +{q} μC point charges and the third corner holds +{=2*q} μC. What is the net electric force on a +{Q} μC charge placed at the triangle's centroid, in N? (k = 9·10⁹ N·m²/C²)",
          "Zwei Ecken eines gleichseitigen Dreiecks mit a = {a} cm tragen +{q} μC, die dritte +{=2*q} μC. Wie groß ist die Gesamtkraft auf +{Q} μC im Schwerpunkt des Dreiecks in N? (k = 9·10⁹ N·m²/C²)")),
        steps: X((w) => [
          w("Ağırlık merkezinin köşelere uzaklığı r = a/√3 → r² = {=a*a/3} cm². Üç eşit +{q} μC birbirini dengeler; üçüncü köşedeki fazladan +{q} μC kalır.", "The centroid is r = a/√3 from each corner → r² = {=a*a/3} cm². Three equal +{q} μC charges cancel; the extra +{q} μC at the third corner remains.", "Schwerpunkt–Ecke r = a/√3 → r² = {=a*a/3} cm². Drei gleiche +{q} μC heben sich auf; übrig bleibt die zusätzliche +{q} μC."),
          w("F = 90·{q}·{Q}/{=a*a/3} = {=270*q*Q/(a*a):1} N.", "F = 90·{q}·{Q}/{=a*a/3} = {=270*q*Q/(a*a):1} N.", "F = 90·{q}·{Q}/{=a*a/3} = {=270*q*Q/(a*a):1} N.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
