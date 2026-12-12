// FİZİK · kutlecekim (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-kutlecekim-yeni.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;

  const { X, FC, L3 } = QB.ORTAK;
  const AU = (f) => f.t({ tr: "AB", en: "AU", de: "AE" });
  // ---------- ortak yardımcılar (aile "kc-cekim-kuvveti": Newton'un kütle çekim yasası, F = G·m₁·m₂/r²) ----------
  // 2 ondalığa tam yuvarlanan / farklı değerler için where parçaları
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;
  const NE = (a, b) => `round(100 * (${a})) != round(100 * (${b}))`;
  const DW = (ans, ds, extra) => {
    const w = [E2(ans), ...ds.map((d) => NE(ans, d))];
    for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) w.push(NE(ds[i], ds[j]));
    return w.concat(extra || []);
  };
  // iki cisim, iki satır (ilk / son): yarıçap ∝ ∛kütle, uzaklık ölçekli. o: {a, b (son kütle katları), n (uzaklık katı),
  //   r1, r2 (ilk yarıçaplar px), ad1, ad2, ad1s, ad2s, dEt, dEs, yildiz1, tag1, tag2}
  function ikiSatir(f, o) {
    const a = o.a || 1, b = o.b || 1, n = o.n || 1, rb1 = o.r1 || 8, rb2 = o.r2 || 8;
    const d0 = o.olcekYok ? 64 : n >= 1 ? Math.min(64, 180 / n) : 120, d1 = o.olcekYok ? 100 : d0 * n;
    const R = [rb1, rb2, rb1 * Math.cbrt(a), rb2 * Math.cbrt(b)];
    const k = Math.min(1, (d0 - 8) / (R[0] + R[1]), (d1 - 8) / (R[2] + R[3]));
    const Rm = Math.max(...R) * k + (o.yildiz1 ? 6 : 0), x1 = 84;
    const y1 = 26 + Rm, y2 = y1 + 2 * Rm + 52, s = f.svg(340, Math.round(y2 + Rm + 22));
    s.add(f.text(8, y1, o.tag1 || "F", { a: "start", cls: "mut", halo: true }), f.text(8, y2, o.tag2 || "F′ = ?", { a: "start", cls: "mut", halo: true }));
    s.add(f.gezegen(x1, y1, R[0] * k, o.ad1, { ic: false, yildiz: o.yildiz1 }), f.gezegen(x1 + d0, y1, R[1] * k, o.ad2, { ic: false }), f.dimH(x1, x1 + d0, y1 - Rm - 10, o.dEt || "d"));
    s.add(f.gezegen(x1, y2, R[2] * k, o.ad1s || o.ad1, { ic: false, yildiz: o.yildiz1 }), f.gezegen(x1 + d1, y2, R[3] * k, o.ad2s || o.ad2, { ic: false }), f.dimH(x1, x1 + d1, y2 - Rm - 10, o.dEs || "d"));
    if (o.olcekYok) s.add(f.text(332, 11, FC(f, "x ölçekli değil", "x not to scale", "x nicht maßstäblich"), { a: "end", cls: "mut", halo: true }));
    return s;
  }
  // planet + dairesel yörüngede uydu: iki panel (ilk / son), son panelde uydu ∛a kat büyük (yörünge yarıçapı aynı)
  function uyduIkiPanel(f, o) {
    const s = f.svg(340, 160), cy = 86, r = 44, a = o.a;
    [[88, 1, o.et1, FC(f, "ilk durum", "initial", "Anfang")], [252, a, o.et2, FC(f, "son durum", "final", "Ende")]].forEach(([cx, m, et, cap]) => {
      s.add(f.text(cx, 14, cap, { cls: "mut" }), f.yorunge(cx, cy, r), f.gezegen(cx, cy, 11, o.M || "M"), f.gezegen(cx + r, cy, 4 * Math.cbrt(m), et, { ic: false }),
        f.line(cx, cy, cx + r - 2 - 4 * Math.cbrt(m), cy, "dash"), f.text(cx + r / 2 + 4, cy - 9, "r", { cls: "mut", halo: true }));
    });
    return s;
  }
  // gezegen merkezli iki yörünge: K (yarıçap r) solda, L (yarıçap n·r, kütle a·m) sağda; et2: L yörünge yarıçapı etiketi
  function ikiYorunge(f, o) {
    const n = o.olcekYok ? 2.5 : o.n, a = o.a || 1, r1 = Math.min(40, 62 / n), r2 = r1 * n, s = f.svg(340, 190), cx = 170, cy = 104, Rp = (o.M || "M").length > 2 ? 8 : 11;
    const sK = 4, sL = 4 * Math.cbrt(a), uz = (o.M || "M").length > 2;
    s.add(f.yorunge(cx, cy, r1), f.yorunge(cx, cy, r2), f.gezegen(cx, cy, Rp, uz ? "" : (o.M || "M")),
      f.line(cx - Rp, cy, cx - r1 + sK, cy, "dash"), f.line(cx + Rp, cy, cx + r2 - sL, cy, "dash"),
      f.gezegen(cx - r1, cy, sK, "", {}), f.gezegen(cx + r2, cy, sL, "", {}),
      // etiketler yörüngelerin dışında (üst köşeler), ince çizgiyle uydulara bağlı
      f.text(8, 18, o.adK || "K", { cls: "b", halo: true, a: "start" }), f.line(20, 25, cx - r1 - 1, cy - sK - 1, "thin"),
      f.text(332, 18, o.adL || "L", { cls: "b", halo: true, a: "end" }), f.line(320, 25, cx + r2 + sL * 0.7, cy - sL * 0.7, "thin"));
    if (uz) s.add(f.text(cx, cy + Rp + 12, o.M, { cls: "b", halo: true }));
    if (o.olcekYok) s.add(f.text(332, 182, FC(f, "x ölçekli değil", "x not to scale", "x nicht maßstäblich"), { a: "end", cls: "mut", halo: true }));
    return s;
  }

  // ---------- Aile "kc-cekim-kuvveti" (12 | kutlecekim, kolay): iki cisim arası çekim kuvvetinin değişimi ----------
  // Model: F = G·m₁·m₂/r². Kolay: kütle/uzaklık katsayıları verilir, yeni kuvvet F cinsinden sorulur.
  QB.add({
    id: "fiz12-kc-cift-kuvvet", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
    aile: "kc-cekim-kuvveti",
    unit: "F", decimals: 2,
    scenarios: [
      { // k1 iki gezegen, yörünge genişliyor (yalnız uzaklık büyür)
        vars: { n: { values: [2, 5, 10] } },
        answer: "1 / (n * n)",
        distractors: ["1 / n", "n * n", "n", "1 / (n + 1)"],
        figure: (v, f) => ikiSatir(f, { n: v.n, ad1: "M₁", ad2: "M₂", dEt: "d", dEs: f.$("n") + " d", tag1: "F", tag2: "F′ = ?" }),
        text: X((w) => w("Kütleleri değişmeyen iki gezegenin merkezleri arasındaki uzaklık, yörüngeleri genişleyerek başlangıçtaki değerinin {n} katına çıkıyor. Başlangıçta gezegenler arasındaki kütle çekim kuvvetinin büyüklüğü F idi. Buna göre son durumda çekim kuvvetinin büyüklüğü kaç F olur?",
          "The distance between the centres of two planets of constant mass grows to {n} times its initial value as their orbits widen. Initially the gravitational force between the planets had magnitude F. What is the magnitude of the gravitational force in the final state, in units of F?",
          "Der Abstand zwischen den Mittelpunkten zweier Planeten mit gleichbleibender Masse wächst durch die Aufweitung ihrer Bahnen auf das {n}-Fache des Anfangswerts. Anfangs hatte die Gravitationskraft zwischen den Planeten den Betrag F. Wie groß ist der Betrag der Gravitationskraft im Endzustand, in Einheiten von F?")),
        steps: X((w) => [
          w("F = G·m₁·m₂ / r²; kütleler sabit olduğundan F ∝ 1/r².", "F = G·m₁·m₂ / r²; the masses are constant, so F ∝ 1/r².", "F = G·m₁·m₂ / r²; die Massen sind konstant, also F ∝ 1/r²."),
          w("Uzaklık {n} katına çıktığında F′ = F / {n}² = {=1/(n*n):2} F.", "With the distance multiplied by {n}: F′ = F / {n}² = {=1/(n*n):2} F.", "Bei {n}-fachem Abstand: F′ = F / {n}² = {=1/(n*n):2} F."),
        ]),
      },
      { // k2 uzay istasyonu: kütle artar, yörünge aynı
        vars: { a: { values: [2, 3, 4] } },
        answer: "a",
        distractors: ["a * a", "1 / a", "a / 2", "a + 1"],
        figure: (v, f) => uyduIkiPanel(f, { a: v.a, et1: "m", et2: f.$("a") + " m", M: "M" }),
        text: X((w) => w("Bir gezegenin çevresinde sabit yarıçaplı dairesel bir yörüngede dolanan uzay istasyonuna yeni modüller eklenerek kütlesi {a} katına çıkarılıyor; yörünge yarıçapı değişmiyor. Gezegenin istasyona uyguladığı çekim kuvveti başlangıçta F ise modüller eklendikten sonra kaç F olur?",
          "A space station orbits a planet on a circular orbit of fixed radius. New modules raise its mass to {a} times its initial value; the orbital radius does not change. If the planet's pull on the station was F at first, what is it after the modules are added, in units of F?",
          "Eine Raumstation umkreist einen Planeten auf einer Kreisbahn mit festem Radius. Durch neue Module steigt ihre Masse auf das {a}-Fache; der Bahnradius bleibt gleich. War die Anziehungskraft des Planeten auf die Station zuerst F, wie groß ist sie nach dem Anbau der Module, in Einheiten von F?")),
        steps: X((w) => [
          w("Gezegenin kütlesi ve uzaklık sabit; F = G·M·m / r² olduğundan F, istasyonun kütlesi m ile doğru orantılıdır.", "The planet's mass and the distance are fixed; F = G·M·m / r² is proportional to the station's mass m.", "Planetenmasse und Abstand sind fest; F = G·M·m / r² ist proportional zur Masse m der Station."),
          w("m → {a}·m olduğundan F′ = {a} F.", "m → {a}·m, so F′ = {a} F.", "m → {a}·m, also F′ = {a} F."),
        ]),
      },
      { // k3 Cavendish düzeneği: iki küre değişiyor + uzaklık
        vars: { a: { values: [2, 3, 4, 5] }, b: { values: [2, 3, 4, 5] }, n: { values: [2, 5] } },
        where: DW("a * b / (n * n)", ["a * b * n * n", "a * b / n", "a * b", "(a + b) / (n * n)"]),
        answer: "a * b / (n * n)",
        distractors: ["a * b * n * n", "a * b / n", "a * b", "(a + b) / (n * n)"],
        figure: (v, f) => ikiSatir(f, { a: v.a, b: v.b, n: v.n, r1: 13, r2: 6, ad1: "M", ad2: "m", ad1s: f.$("a") + " M", ad2s: f.$("b") + " m", dEt: "d", dEs: f.$("n") + " d" }),
        text: X((w) => w("Bir Cavendish deneyinde büyük kurşun küre ile küçük kurşun küre arasındaki çekim kuvveti F olarak ölçülmüştür. Sonraki aşamada büyük kürenin yerine kütlesi {a} katı olan bir küre, küçük kürenin yerine kütlesi {b} katı olan bir küre konuyor ve kürelerin merkezleri arasındaki uzaklık {n} katına çıkarılıyor. Yeni çekim kuvveti kaç F olur?",
          "In a Cavendish experiment the force between a large and a small lead sphere was measured as F. Later the large sphere is replaced by one of {a} times the mass, the small sphere by one of {b} times the mass, and the distance between the centres is multiplied by {n}. What is the new force, in units of F?",
          "Bei einem Cavendish-Versuch wurde zwischen einer großen und einer kleinen Bleikugel die Kraft F gemessen. Danach ersetzt man die große Kugel durch eine mit {a}-facher Masse, die kleine durch eine mit {b}-facher Masse und vergrößert den Abstand der Mittelpunkte auf das {n}-Fache. Wie groß ist die neue Kraft, in Einheiten von F?")),
        steps: X((w) => [
          w("F ∝ m₁·m₂ / r²: büyük kürenin kütlesi {a} katına, küçük kürenin kütlesi {b} katına çıkarsa kütle çarpımı {=a*b} katına çıkar.", "F ∝ m₁·m₂ / r²: the product of the masses grows by {a}·{b} = {=a*b}.", "F ∝ m₁·m₂ / r²: das Massenprodukt wächst auf das {a}·{b} = {=a*b}-Fache."),
          w("Uzaklık {n} katına çıktığı için F′ = {=a*b} F / {n}² = {=a*b/(n*n):2} F.", "The distance grows by {n}, so F′ = {=a*b} F / {n}² = {=a*b/(n*n):2} F.", "Der Abstand wächst auf das {n}-Fache, also F′ = {=a*b} F / {n}² = {=a*b/(n*n):2} F."),
        ]),
      },
      { // k4 kuyruklu yıldız Güneş'e yaklaşıyor (uzaklık küçülür)
        vars: { n: { values: [0.5, 0.25, 0.2] } },
        answer: "1 / (n * n)",
        distractors: ["1 / n", "n * n", "n", "1 / (n * n * n)"],
        figure: (v, f) => ikiSatir(f, { n: v.n, r1: 8, r2: 3, ad1: "M", ad2: "m", yildiz1: true, dEt: "d", dEs: f.$("n") + " d" }),
        text: X((w) => w("Güneş çevresinde elips biçimli bir yörüngede dolanan bir kuyruklu yıldız, Güneş'e olan uzaklığı başlangıçtaki değerinin {n} katına inecek kadar yaklaşıyor. Güneş'in kuyruklu yıldıza uyguladığı çekim kuvveti başlangıçta F idi. Yaklaşma sonunda bu kuvvet kaç F olur?",
          "A comet moves on an elliptical orbit around the Sun and approaches until its distance from the Sun is {n} times its initial distance. The Sun's pull on the comet was F at first. What is this force after the approach, in units of F?",
          "Ein Komet bewegt sich auf einer Ellipsenbahn um die Sonne und nähert sich, bis sein Abstand zur Sonne das {n}-Fache des Anfangsabstands beträgt. Die Anziehungskraft der Sonne auf den Kometen war zuerst F. Wie groß ist sie nach der Annäherung, in Einheiten von F?")),
        steps: X((w) => [
          w("Güneş ve kuyruklu yıldızın kütleleri sabit; F ∝ 1/r².", "The masses of the Sun and the comet are constant; F ∝ 1/r².", "Die Massen von Sonne und Komet sind konstant; F ∝ 1/r²."),
          w("r′ = {n} r olduğundan F′ = F / {n}² = {=1/(n*n):2} F.", "r′ = {n} r, so F′ = F / {n}² = {=1/(n*n):2} F.", "r′ = {n} r, also F′ = F / {n}² = {=1/(n*n):2} F."),
        ]),
      },
      { // k5 iki ayrı uydu: kütle ve yörünge yarıçapı farklı
        vars: { a: { values: [2, 3, 4, 5] }, n: { values: [2, 4, 5] } },
        where: DW("a / (n * n)", ["a * n * n", "a / n", "a * n", "a * a / (n * n)"]),
        answer: "a / (n * n)",
        distractors: ["a * n * n", "a / n", "a * n", "a * a / (n * n)"],
        figure: (v, f) => ikiYorunge(f, { n: v.n, a: v.a, adK: "K (m), r", adL: "L (" + f.$("a") + " m), " + f.$("n") + " r" }),
        text: X((w) => w("Bir gezegenin çevresinde dairesel yörüngede dolanan K uydusuna gezegenin uyguladığı çekim kuvveti F'dir. Aynı gezegenin çevresinde, yörünge yarıçapı K'nin yörünge yarıçapının {n} katı olan bir yörüngede dolanan L uydusunun kütlesi, K'nin kütlesinin {a} katıdır. Gezegenin L uydusuna uyguladığı çekim kuvveti kaç F'dir?",
          "A planet pulls on satellite K, which moves on a circular orbit, with a force F. Satellite L moves around the same planet on an orbit whose radius is {n} times that of K, and its mass is {a} times the mass of K. How large is the planet's force on L, in units of F?",
          "Ein Planet zieht den Satelliten K, der auf einer Kreisbahn umläuft, mit der Kraft F an. Der Satellit L umkreist denselben Planeten auf einer Bahn mit dem {n}-fachen Radius der Bahn von K, seine Masse ist das {a}-Fache der Masse von K. Wie groß ist die Kraft des Planeten auf L, in Einheiten von F?")),
        steps: X((w) => [
          w("Planetin kütlesi ortak: F ∝ m / r². L için kütle {a} katı, yörünge yarıçapı {n} katıdır.", "The planet's mass is common: F ∝ m / r². For L the mass is {a} times and the orbital radius {n} times as large.", "Die Planetenmasse ist gemeinsam: F ∝ m / r². Bei L ist die Masse {a}-fach und der Bahnradius {n}-fach."),
          w("F_L = F · {a} / {n}² = {=a/(n*n):2} F.", "F_L = F · {a} / {n}² = {=a/(n*n):2} F.", "F_L = F · {a} / {n}² = {=a/(n*n):2} F."),
        ]),
      },
    ],
  });

  // ---------- Aile "kc-cekim-kuvveti" (12 | kutlecekim, orta): ters soru — istenen kuvvet için uzaklık ----------
  QB.add({
    id: "fiz12-kc-cift-uzaklik", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
    aile: "kc-cekim-kuvveti",
    unit: "", decimals: 2,
    scenarios: [
      { // k1 iki asteroit: karşı asteroit ağırlaşıyor, kuvvet aynı kalacak
        vars: { a: { values: [4, 9, 16, 25] } },
        answer: "sqrt(a)",
        distractors: ["a", "a - 1", "a * a", "1 / sqrt(a)"],
        figure: (v, f) => ikiSatir(f, { b: v.a, n: Math.sqrt(v.a), ad1: "K", ad2: "L", ad2s: "L′", dEt: "d", dEs: "x = ?", olcekYok: true, tag1: "F", tag2: "F" }),
        text: X((w) => w("Uzayda aralarında F büyüklüğünde kütle çekim kuvveti bulunan K ve L küresel asteroitlerinden L, kütlesi {a} katı olan başka bir asteroitle değiştiriliyor. K'nin yeri değiştirilmeden çekim kuvvetinin büyüklüğünün yine F olması için yeni uzaklık, ilk uzaklığın kaç katı olmalıdır?",
          "Two spherical asteroids K and L in space attract each other with a force of magnitude F. L is replaced by another asteroid with {a} times its mass. Without moving K, how many times the original distance must the new distance be for the force to stay F?",
          "Zwei kugelförmige Asteroiden K und L im Weltraum ziehen sich mit der Kraft F an. L wird durch einen anderen Asteroiden mit {a}-facher Masse ersetzt. K bleibt an seinem Platz. Das Wievielfache des ursprünglichen Abstands muss der neue Abstand sein, damit die Kraft F bleibt?")),
        steps: X((w) => [
          w("İlk durum: F = G·m_K·m_L / d². Son durum: F = G·m_K·({a} m_L) / x².", "Initial: F = G·m_K·m_L / d². Final: F = G·m_K·({a} m_L) / x².", "Anfang: F = G·m_K·m_L / d². Ende: F = G·m_K·({a} m_L) / x²."),
          w("İkisini eşitleyince x² = {a} d² → x = √{a} d = {=sqrt(a):0} d.", "Equating them gives x² = {a} d², so x = √{a} d = {=sqrt(a):0} d.", "Gleichsetzen ergibt x² = {a} d², also x = √{a} d = {=sqrt(a):0} d."),
        ]),
      },
      { // k2 sonda Güneş'ten uzaklaşıyor: kuvvet 1/k'ya düşüyor
        vars: { k: { values: [4, 9, 16, 25, 100] } },
        answer: "sqrt(k)", unit: { tr: "AB", en: "AU", de: "AE" }, decimals: 0,
        distractors: ["k", "k - 1", "1 / sqrt(k)", "k * k"],
        figure: (v, f) => ikiSatir(f, { n: Math.sqrt(v.k), r1: 9, r2: 3, ad1: "M", ad2: "m", dEt: f.n(1, 0) + " " + AU(f), dEs: "x = ?", olcekYok: true, tag1: "F", tag2: "F / " + f.$("k") }),
        text: X((w) => w("Güneş çevresinde Dünya'nın yörüngesinden (Güneş'e 1 AB uzaklıktan) uzaklaşan bir uzay sondasına Güneş'in uyguladığı çekim kuvveti, 1 AB uzaklıktaki değerinin 1/{k} oranına düşüyor. Sonda bu anda Güneş'ten kaç AB uzaktadır? (1 AB, Dünya–Güneş uzaklığıdır.)",
          "A space probe moves away from the Sun, starting at the Earth's distance (1 AU). The Sun's pull on it has dropped to 1/{k} of its value at 1 AU. How many AU from the Sun is the probe now? (1 AU is the Earth–Sun distance.)",
          "Eine Raumsonde entfernt sich von der Sonne, ausgehend vom Erdabstand (1 AE). Die Anziehungskraft der Sonne auf sie ist auf 1/{k} des Werts bei 1 AE gesunken. Wie viele AE ist die Sonde jetzt von der Sonne entfernt? (1 AE ist der Abstand Erde–Sonne.)")),
        steps: X((w) => [
          w("F ∝ 1/r²: F′/F = (1 AB / x)² = 1/{k}.", "F ∝ 1/r²: F′/F = (1 AU / x)² = 1/{k}.", "F ∝ 1/r²: F′/F = (1 AE / x)² = 1/{k}."),
          w("x² = {k} AB² → x = √{k} = {=sqrt(k):0} AB.", "x² = {k} AU² → x = √{k} = {=sqrt(k):0} AU.", "x² = {k} AE² → x = √{k} = {=sqrt(k):0} AE."),
        ]),
      },
      { // k3 Cavendish: iki küre de ağırlaşıyor, kuvvet aynı kalacak
        vars: { a: { values: [2, 3, 4, 8, 9, 18] }, b: { values: [2, 3, 4, 8, 9, 18] } },
        where: DW("sqrt(a * b)", ["a * b", "a + b", "(a + b) / 2", "1 / sqrt(a * b)"]),
        answer: "sqrt(a * b)",
        distractors: ["a * b", "a + b", "(a + b) / 2", "1 / sqrt(a * b)"],
        figure: (v, f) => ikiSatir(f, { a: v.a, b: v.b, n: Math.sqrt(v.a * v.b), r1: 13, r2: 6, ad1: "M", ad2: "m", ad1s: f.$("a") + " M", ad2s: f.$("b") + " m", dEt: "d", dEs: "x = ?", olcekYok: true, tag1: "F", tag2: "F" }),
        text: X((w) => w("Bir Cavendish düzeneğinde kütleleri M ve m olan iki kurşun küre arasındaki çekim kuvveti F'dir. Büyük küre kütlesi {a} katı olan bir küreyle, küçük küre kütlesi {b} katı olan bir küreyle değiştiriliyor. Çekim kuvveti yine F olacaksa merkezler arası uzaklık ilk uzaklığın kaç katı olmalıdır?",
          "In a Cavendish set-up two lead spheres of masses M and m attract each other with force F. The large sphere is replaced by one of {a} times the mass and the small sphere by one of {b} times the mass. For the force to be F again, how many times the original distance must the centre-to-centre distance be?",
          "In einer Cavendish-Anordnung ziehen sich zwei Bleikugeln mit den Massen M und m mit der Kraft F an. Die große Kugel wird durch eine mit {a}-facher Masse, die kleine durch eine mit {b}-facher Masse ersetzt. Das Wievielfache des ursprünglichen Abstands der Mittelpunkte muss der neue Abstand sein, damit die Kraft wieder F ist?")),
        steps: X((w) => [
          w("Kütle çarpımı {a}·{b} = {=a*b} katına çıktı; F ∝ m₁·m₂ / r² sabit kalacaksa r² de {=a*b} katına çıkmalı.", "The mass product grew by {a}·{b} = {=a*b}; for F ∝ m₁·m₂ / r² to stay constant, r² must also grow by {=a*b}.", "Das Massenprodukt wuchs um {a}·{b} = {=a*b}; soll F ∝ m₁·m₂ / r² gleich bleiben, muss auch r² um {=a*b} wachsen."),
          w("r′ / r = √{=a*b} = {=sqrt(a*b):0}.", "r′ / r = √{=a*b} = {=sqrt(a*b):0}.", "r′ / r = √{=a*b} = {=sqrt(a*b):0}."),
        ]),
      },
      { // k4 Mars çevresinde uydu alçaltılıyor: kuvvet k katına çıkıyor
        vars: { r1: { values: [20000, 30000, 40000, 60000] }, k: { values: [4, 9, 16, 25] } },
        where: ["abs(r1 / sqrt(k) - round(r1 / sqrt(k))) < 0.000001", ...DW("r1 / sqrt(k)", ["r1 / k", "r1 * sqrt(k)", "r1 / (k - 1)", "r1 * (1 - 1 / sqrt(k))"]).slice(1)],
        answer: "r1 / sqrt(k)", unit: "km", decimals: 0,
        distractors: ["r1 / k", "r1 * sqrt(k)", "r1 / (k - 1)", "r1 * (1 - 1 / sqrt(k))"],
        figure: (v, f) => ikiYorunge(f, { n: Math.sqrt(v.k), M: "Mars", olcekYok: true, adK: FC(f, "son: x = ?", "final: x = ?", "Ende: x = ?"), adL: FC(f, "ilk: r₁ = ", "initial: r₁ = ", "Anfang: r₁ = ") + f.$("r1") + " km" }),
        text: X((w) => w("Mars'ın çevresinde dairesel yörüngede dolanan bir uydunun gezegen merkezine uzaklığı {r1} km iken Mars'ın uyduya uyguladığı çekim kuvveti F'dir. Uydu daha alçak bir yörüngeye indirilince bu kuvvet {k} F oluyor (uydunun kütlesi değişmemiştir). Yeni yörünge yarıçapı kaç km'dir?",
          "A satellite orbits Mars on a circular orbit {r1} km from the planet's centre, where Mars pulls on it with a force F. After it is lowered to a smaller orbit the force is {k} F (the satellite's mass is unchanged). What is the new orbital radius, in km?",
          "Ein Satellit umkreist den Mars auf einer Kreisbahn im Abstand {r1} km vom Mittelpunkt des Planeten; der Mars zieht ihn mit der Kraft F an. Nachdem er auf eine kleinere Bahn abgesenkt wurde, beträgt die Kraft {k} F (die Masse des Satelliten ist unverändert). Wie groß ist der neue Bahnradius in km?")),
        steps: X((w) => [
          w("F ∝ 1/r²: F′ / F = (r₁ / x)² = {k}.", "F ∝ 1/r²: F′ / F = (r₁ / x)² = {k}.", "F ∝ 1/r²: F′ / F = (r₁ / x)² = {k}."),
          w("x = r₁ / √{k} = {r1} / {=sqrt(k):0} = {=r1/sqrt(k):0} km.", "x = r₁ / √{k} = {r1} / {=sqrt(k):0} = {=r1/sqrt(k):0} km.", "x = r₁ / √{k} = {r1} / {=sqrt(k):0} = {=r1/sqrt(k):0} km."),
        ]),
      },
      { // k5 iki uydu: L daha ağır ve daha büyük kuvvet → yörünge oranı
        vars: { a: { values: [8, 18, 32, 50, 12, 27, 48] }, c: { values: [2, 3] } },
        where: DW("sqrt(a / c)", ["a / c", "sqrt(a * c)", "a * c", "1 / sqrt(a / c)"]),
        answer: "sqrt(a / c)",
        distractors: ["a / c", "sqrt(a * c)", "a * c", "1 / sqrt(a / c)"],
        figure: (v, f) => ikiYorunge(f, { n: Math.sqrt(v.a / v.c), a: v.a, olcekYok: true, adK: "K (m), r", adL: "L (" + f.$("a") + " m), x = ?" }),
        text: X((w) => w("Aynı gezegenin çevresinde K ve L uyduları dairesel yörüngelerde dolanıyor. L'nin kütlesi K'nin kütlesinin {a} katıdır ve gezegenin L'ye uyguladığı çekim kuvveti, K'ye uyguladığı çekim kuvvetinin {c} katıdır. L'nin yörünge yarıçapı K'ninkinin kaç katıdır?",
          "Satellites K and L orbit the same planet on circular orbits. The mass of L is {a} times that of K, and the planet pulls on L with {c} times the force it exerts on K. How many times the orbital radius of K is the orbital radius of L?",
          "Die Satelliten K und L umkreisen denselben Planeten auf Kreisbahnen. Die Masse von L ist das {a}-Fache der Masse von K, und der Planet zieht L mit dem {c}-Fachen der Kraft an, mit der er K anzieht. Das Wievielfache des Bahnradius von K ist der Bahnradius von L?")),
        steps: X((w) => [
          w("F ∝ m / r²: F_L / F_K = ({a} / 1) · (r_K / r_L)² = {c}.", "F ∝ m / r²: F_L / F_K = ({a} / 1) · (r_K / r_L)² = {c}.", "F ∝ m / r²: F_L / F_K = ({a} / 1) · (r_K / r_L)² = {c}."),
          w("(r_L / r_K)² = {a} / {c} → r_L / r_K = {=sqrt(a/c):0}.", "(r_L / r_K)² = {a} / {c} → r_L / r_K = {=sqrt(a/c):0}.", "(r_L / r_K)² = {a} / {c} → r_L / r_K = {=sqrt(a/c):0}."),
        ]),
      },
    ],
  });

  // ---------- Aile "kc-cekim-kuvveti" (12 | kutlecekim, zor): üç cisim — iki çekim kuvvetinin birleştirilmesi ----------
  // Model: L'ye K ve M ayrı ayrı F = G·m_L·m_i / r_i² ile etki eder; net kuvvet vektörel toplamdır. F = K'nin L'ye kuvveti.
  // Şekil: cisimler ∛kütle yarıçaplı, uzaklıklar ölçekli. items: [{x, y (d birimi), m, ad, et}], satır sıra çizimi
  function siraSatir(f, s, y, items, sc, x0, o) {
    const rr = (m) => Math.min(15, Math.max(5, 7.5 * Math.cbrt(m)), sc * 0.34);
    items.forEach((it) => s.add(f.gezegen(x0 + it.x * sc, y - (it.y || 0) * sc, rr(it.m), it.ad, { ic: false })));
    return rr;
  }
  const dd = (n) => (n === 1 ? "d" : n + " d");
  function ucCisim(f, o) {
    const s = f.svg(340, o.iki ? 176 : 120), sc = o.sc, x0 = o.x0 || 40;
    const rows = o.iki ? [[44, o.items, o.dims], [124, o.items2, o.dims2 || o.dims]] : [[72, o.items, o.dims]];
    rows.forEach(([y, items, dims]) => {
      siraSatir(f, s, y, items, sc, x0);
      items.forEach((it) => s.add(f.text(x0 + it.x * sc, y + 27, it.et, { cls: "mut", halo: true })));
      (dims || []).forEach((d) => s.add(f.dimH(x0 + d[0] * sc, x0 + d[1] * sc, y - 26 - (d[3] || 0), d[2])));
    });
    if (o.iki) { s.add(f.text(6, 44, o.tag1 || "ilk", { a: "start", cls: "mut", halo: true }), f.text(6, 124, o.tag2 || "son", { a: "start", cls: "mut", halo: true })); }
    return s;
  }
  QB.add({
    id: "fiz12-kc-uc-cisim-net", subject: "fizik", topic: "kutlecekim", grade: 12, level: 3,
    aile: "kc-cekim-kuvveti",
    unit: "F", decimals: 2,
    scenarios: [
      { // k1 doğrusal, L ortada: kuvvetler zıt yönlü
        vars: { a: { values: [1, 2, 4] }, b: { values: [1, 2, 3, 4, 6, 8] }, c: { values: [1, 2, 3] } },
        where: [...DW("abs(1 - b / (a * c * c))", ["1 + b / (a * c * c)", "b / (a * c * c)", "abs(1 - b / (a * c))", "abs(1 - b / a)"]), "abs(1 - b / (a * c * c)) > 0.05"],
        answer: "abs(1 - b / (a * c * c))",
        distractors: ["1 + b / (a * c * c)", "b / (a * c * c)", "abs(1 - b / (a * c))", "abs(1 - b / a)"],
        figure: (v, f) => ucCisim(f, { sc: 230 / (1 + v.c), items: [{ x: 0, m: v.a, ad: "", et: "K  " + (v.a === 1 ? "" : f.$("a") + " ") + "m" }, { x: 1, m: 1, ad: "", et: "L  m" }, { x: 1 + v.c, m: v.b, ad: "", et: "M  " + (v.b === 1 ? "" : f.$("b") + " ") + "m" }], dims: [[0, 1, "d"], [1, 1 + v.c, dd(v.c)]] }),
        text: X((w) => w("Aynı doğru üzerinde duran K, L ve M küresel asteroitlerinin kütleleri sırasıyla {if:a==1|m|{a}m}, m ve {if:b==1|m|{b}m}'dir (m bir kütle birimidir). L asteroiti, K ile M'nin arasındadır; K–L uzaklığı d, L–M uzaklığı {if:c==1|d|{c}d}'dir. K'nin L'ye uyguladığı çekim kuvvetinin büyüklüğü F olduğuna göre L'ye etkiyen net çekim kuvveti kaç F'dir?",
          "The spherical asteroids K, L and M lie on a straight line and have masses {if:a==1|m|{a}m}, m and {if:b==1|m|{b}m} (m is a mass unit). L is between K and M; the K–L distance is d and the L–M distance is {if:c==1|d|{c}d}. K pulls on L with a force of magnitude F. What is the net gravitational force on L, in units of F?",
          "Die kugelförmigen Asteroiden K, L und M liegen auf einer Geraden und haben die Massen {if:a==1|m|{a}m}, m und {if:b==1|m|{b}m} (m ist eine Masseneinheit). L liegt zwischen K und M; der Abstand K–L ist d, der Abstand L–M ist {if:c==1|d|{c}d}. K zieht L mit der Kraft vom Betrag F an. Wie groß ist die resultierende Gravitationskraft auf L, in Einheiten von F?")),
        steps: X((w) => [
          w("M'nin L'ye kuvveti: F_M = G·m·{if:b==1|m|{b}m} / ({if:c==1|d|{c}d})². K'ninki F = G·m·{if:a==1|m|{a}m} / d² olduğundan F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F.", "M's force on L: F_M = G·m·{if:b==1|m|{b}m} / ({if:c==1|d|{c}d})². With F = G·m·{if:a==1|m|{a}m} / d², F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F.", "Kraft von M auf L: F_M = G·m·{if:b==1|m|{b}m} / ({if:c==1|d|{c}d})². Mit F = G·m·{if:a==1|m|{a}m} / d² gilt F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F."),
          w("K ve M, L'yi zıt yönlere çeker; net kuvvet farktır: |F − F_M| = |1 − {=b/(a*c*c):2}| F = {=abs(1-b/(a*c*c)):2} F.", "K and M pull L in opposite directions, so the net force is the difference: |F − F_M| = |1 − {=b/(a*c*c):2}| F = {=abs(1-b/(a*c*c)):2} F.", "K und M ziehen L in entgegengesetzte Richtungen, die resultierende Kraft ist die Differenz: |F − F_M| = |1 − {=b/(a*c*c):2}| F = {=abs(1-b/(a*c*c)):2} F."),
        ]),
      },
      { // k2 doğrusal, L ucta: kuvvetler aynı yönlü
        vars: { a: { values: [1, 2, 3, 4] }, b: { values: [1, 2, 3, 4, 6] }, c: { values: [2, 3] } },
        where: DW("1 + b / (a * c * c)", ["abs(1 - b / (a * c * c))", "b / (a * c * c)", "1 + b / (a * c)", "1 + b / a"]),
        answer: "1 + b / (a * c * c)",
        distractors: ["abs(1 - b / (a * c * c))", "b / (a * c * c)", "1 + b / (a * c)", "1 + b / a"],
        figure: (v, f) => ucCisim(f, { sc: 230 / v.c, items: [{ x: 0, m: 1, ad: "", et: "L  m" }, { x: 1, m: v.a, ad: "", et: "K  " + (v.a === 1 ? "" : f.$("a") + " ") + "m" }, { x: v.c, m: v.b, ad: "", et: "M  " + (v.b === 1 ? "" : f.$("b") + " ") + "m" }], dims: [[0, 1, "d"], [0, v.c, dd(v.c), 22]] }),
        text: X((w) => w("Bir gezegen sisteminin dışında, aynı doğru üzerinde sırayla L, K ve M cisimleri bulunuyor; kütleleri L için m, K için {if:a==1|m|{a}m}, M için {if:b==1|m|{b}m}'dir. L–K uzaklığı d, L–M uzaklığı {if:c==1|d|{c}d}'dir (K, L ile M arasındadır). K'nin L'ye uyguladığı çekim kuvveti F olduğuna göre L'ye etkiyen net çekim kuvveti kaç F'dir?",
          "Outside a planetary system the bodies L, K and M lie on a straight line in this order, with masses m for L, {if:a==1|m|{a}m} for K and {if:b==1|m|{b}m} for M. The L–K distance is d and the L–M distance is {if:c==1|d|{c}d} (K is between L and M). K pulls on L with a force F. What is the net gravitational force on L, in units of F?",
          "Außerhalb eines Planetensystems liegen die Körper L, K und M in dieser Reihenfolge auf einer Geraden; die Massen betragen m für L, {if:a==1|m|{a}m} für K und {if:b==1|m|{b}m} für M. Der Abstand L–K ist d, der Abstand L–M ist {if:c==1|d|{c}d} (K liegt zwischen L und M). K zieht L mit der Kraft F an. Wie groß ist die resultierende Gravitationskraft auf L, in Einheiten von F?")),
        steps: X((w) => [
          w("M'nin L'ye kuvveti: F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F.", "M's force on L: F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F.", "Kraft von M auf L: F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F."),
          w("K ve M, L'ye göre aynı tarafta olduğundan kuvvetler aynı yönlüdür: F + F_M = {=1+b/(a*c*c):2} F.", "K and M are on the same side of L, so the forces point the same way: F + F_M = {=1+b/(a*c*c):2} F.", "K und M liegen auf derselben Seite von L, die Kräfte zeigen in dieselbe Richtung: F + F_M = {=1+b/(a*c*c):2} F."),
        ]),
      },
      { // k3 L şekli: K ve M, L'de dik açı yapar
        vars: { p: { min: 1, max: 6 }, a: "pick(p, 4, 8, 1, 4, 2, 12)", b: "pick(p, 3, 6, 3, 12, 6, 9)", c: "pick(p, 1, 1, 2, 2, 2, 1)" },
        where: DW("sqrt(1 + (b / (a * c * c)) ^ 2)", ["1 + b / (a * c * c)", "abs(1 - b / (a * c * c))", "1 + b / (a * c)", "sqrt(1 + b / (a * c * c))"]),
        answer: "sqrt(1 + (b / (a * c * c)) ^ 2)",
        distractors: ["1 + b / (a * c * c)", "abs(1 - b / (a * c * c))", "1 + b / (a * c)", "sqrt(1 + b / (a * c * c))"],
        figure: (v, f) => {
          const s = f.svg(340, 200), sc = v.c > 1 ? 56 : 108, Lx = 70, Ly = 134, rr = (m) => Math.min(15, Math.max(5, 7.5 * Math.cbrt(m)), sc * 0.34);
          s.add(f.gezegen(Lx, Ly, rr(1), "", { ic: false }), f.gezegen(Lx + sc, Ly, rr(v.a), "", {}), f.gezegen(Lx, Ly - v.c * sc, rr(v.b), "", {}),
            f.text(Lx - rr(1) - 5, Ly + 14, "L  m", { cls: "mut", halo: true, a: "end" }), f.text(Lx + sc, Ly + 27, "K  " + (v.a === 1 ? "" : f.$("a") + " ") + "m", { cls: "mut", halo: true }), f.text(Lx + rr(v.b) + 6, Ly - v.c * sc, "M  " + (v.b === 1 ? "" : f.$("b") + " ") + "m", { cls: "mut", halo: true, a: "start" }),
            f.dimH(Lx, Lx + sc, Ly + 46, "d", true), f.dimV(Lx - 36, Ly - v.c * sc, Ly, dd(v.c), true),
            f.arrow(Lx + rr(1) + 3, Ly, Lx + rr(1) + 3 + Math.max(16, sc * 0.36), Ly, "acc", 8), f.text(Lx + rr(1) + 3 + Math.max(16, sc * 0.36) / 2, Ly - 11, "F", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("K, L ve M yıldızları, L köşesinde dik açı oluşturacak biçimde yerleşmiştir: L–K uzaklığı d, L–M uzaklığı {if:c==1|d|{c}d}'dir. Kütleleri L için m, K için {if:a==1|m|{a}m}, M için {if:b==1|m|{b}m}'dir. K'nin L'ye uyguladığı çekim kuvvetinin büyüklüğü F olduğuna göre L'ye etkiyen net çekim kuvvetinin büyüklüğü kaç F'dir?",
          "The stars K, L and M are placed so that they form a right angle at corner L: the L–K distance is d and the L–M distance is {if:c==1|d|{c}d}. The masses are m for L, {if:a==1|m|{a}m} for K and {if:b==1|m|{b}m} for M. K pulls on L with a force of magnitude F. What is the magnitude of the net gravitational force on L, in units of F?",
          "Die Sterne K, L und M sind so angeordnet, dass sie bei L einen rechten Winkel bilden: der Abstand L–K ist d, der Abstand L–M ist {if:c==1|d|{c}d}. Die Massen betragen m für L, {if:a==1|m|{a}m} für K und {if:b==1|m|{b}m} für M. K zieht L mit der Kraft vom Betrag F an. Wie groß ist der Betrag der resultierenden Gravitationskraft auf L, in Einheiten von F?")),
        steps: X((w) => [
          w("M'nin L'ye kuvveti: F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F; F ve F_M birbirine diktir.", "M's force on L: F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F; F and F_M are perpendicular.", "Kraft von M auf L: F_M = F · {b} / ({a}·{c}²) = {=b/(a*c*c):2} F; F und F_M stehen senkrecht aufeinander."),
          w("Net kuvvet: √(F² + F_M²) = F·√(1 + {=b/(a*c*c):2}²) = {=sqrt(1+(b/(a*c*c))^2):2} F.", "Net force: √(F² + F_M²) = F·√(1 + {=b/(a*c*c):2}²) = {=sqrt(1+(b/(a*c*c))^2):2} F.", "Resultierende Kraft: √(F² + F_M²) = F·√(1 + {=b/(a*c*c):2}²) = {=sqrt(1+(b/(a*c*c))^2):2} F."),
        ]),
      },
      { // k4 durum değişimi: M uzaklaştırılıyor
        vars: { a: { values: [1, 2, 4] }, b: { values: [1, 2, 4, 8] }, c: { values: [1, 2] }, n: { values: [2, 3] } },
        where: [...DW("abs(1 - b / (a * c * c * n * n))", ["abs(1 - b / (a * c * c))", "1 - b / (a * c * c * n * n) + 1", "abs(1 - b / (a * c * n))", "b / (a * c * c * n * n)"]), "abs(1 - b / (a * c * c * n * n)) > 0.05"],
        answer: "abs(1 - b / (a * c * c * n * n))",
        distractors: ["abs(1 - b / (a * c * c))", "2 - b / (a * c * c * n * n)", "abs(1 - b / (a * c * n))", "b / (a * c * c * n * n)"],
        figure: (v, f) => ucCisim(f, { iki: true, sc: 230 / (1 + v.c * v.n), tag1: FC(f, "ilk", "initial", "Anfang"), tag2: FC(f, "son", "final", "Ende"),
          items: [{ x: 0, m: v.a, ad: "", et: "K  " + (v.a === 1 ? "" : f.$("a") + " ") + "m" }, { x: 1, m: 1, ad: "", et: "L  m" }, { x: 1 + v.c, m: v.b, ad: "", et: "M  " + (v.b === 1 ? "" : f.$("b") + " ") + "m" }],
          items2: [{ x: 0, m: v.a, ad: "", et: "K  " + (v.a === 1 ? "" : f.$("a") + " ") + "m" }, { x: 1, m: 1, ad: "", et: "L  m" }, { x: 1 + v.c * v.n, m: v.b, ad: "", et: "M  " + (v.b === 1 ? "" : f.$("b") + " ") + "m" }],
          dims: [[0, 1, "d"], [1, 1 + v.c, dd(v.c)]], dims2: [[0, 1, "d"], [1, 1 + v.c * v.n, dd(v.c * v.n)]] }),
        text: X((w) => w("Aynı doğru üzerinde bulunan K, L ve M cisimlerinin kütleleri sırasıyla {if:a==1|m|{a}m}, m ve {if:b==1|m|{b}m}'dir; L, K ile M'nin arasındadır. Başlangıçta K–L uzaklığı d, L–M uzaklığı {if:c==1|d|{c}d} iken K'nin L'ye uyguladığı çekim kuvveti F'dir. K ve L yerlerinde kalırken M, L'den uzaklaştırılıyor ve L–M uzaklığı başlangıçtaki değerinin {n} katına çıkıyor. Bu durumda L'ye etkiyen net çekim kuvveti kaç F olur?",
          "The bodies K, L and M lie on a straight line with masses {if:a==1|m|{a}m}, m and {if:b==1|m|{b}m}; L is between K and M. Initially the K–L distance is d and the L–M distance is {if:c==1|d|{c}d}, and K pulls on L with a force F. With K and L fixed, M is moved away from L until the L–M distance is {n} times its initial value. What is the net gravitational force on L then, in units of F?",
          "Die Körper K, L und M liegen auf einer Geraden mit den Massen {if:a==1|m|{a}m}, m und {if:b==1|m|{b}m}; L liegt zwischen K und M. Anfangs ist der Abstand K–L gleich d, der Abstand L–M gleich {if:c==1|d|{c}d}, und K zieht L mit der Kraft F an. K und L bleiben fest, M wird von L entfernt, bis der Abstand L–M das {n}-Fache des Anfangswerts beträgt. Wie groß ist die resultierende Gravitationskraft auf L dann, in Einheiten von F?")),
        steps: X((w) => [
          w("Son durumda L–M uzaklığı {=c*n}d olur. F_M′ = F · {b} / ({a}·({=c*n})²) = {=b/(a*c*c*n*n):2} F.", "In the final state the L–M distance is {=c*n}d. F_M′ = F · {b} / ({a}·({=c*n})²) = {=b/(a*c*c*n*n):2} F.", "Im Endzustand ist der Abstand L–M gleich {=c*n}d. F_M′ = F · {b} / ({a}·({=c*n})²) = {=b/(a*c*c*n*n):2} F."),
          w("K'nin kuvveti değişmez (F); iki kuvvet zıt yönlü olduğundan net kuvvet |1 − {=b/(a*c*c*n*n):2}| F = {=abs(1-b/(a*c*c*n*n)):2} F.", "K's force is unchanged (F); the two forces are opposite, so the net force is |1 − {=b/(a*c*c*n*n):2}| F = {=abs(1-b/(a*c*c*n*n)):2} F.", "Die Kraft von K bleibt F; die beiden Kräfte sind entgegengesetzt gerichtet, die Nettokraft beträgt |1 − {=b/(a*c*c*n*n):2}| F = {=abs(1-b/(a*c*c*n*n)):2} F."),
        ]),
      },
      { // k5 kütle aktarımı: çift yıldız ve ortadaki gezegen
        vars: { a: { values: [4, 5, 8, 10] }, b: { values: [1, 2, 3, 4] }, e: { values: [1, 2, 3] } },
        where: [...DW("abs(a - b - 2 * e) / a", ["abs(a - b) / a", "abs(a - b - e) / a", "abs(a - b + 2 * e) / a", "abs(a - b - 2 * e) / (a - e)"]), "abs(a - b - 2 * e) > 0", "e < a"],
        answer: "abs(a - b - 2 * e) / a",
        distractors: ["abs(a - b) / a", "abs(a - b - e) / a", "abs(a - b + 2 * e) / a", "abs(a - b - 2 * e) / (a - e)"],
        figure: (v, f) => ucCisim(f, { iki: true, sc: 100, x0: 60, tag1: FC(f, "ilk", "initial", "Anfang"), tag2: FC(f, "son", "final", "Ende"),
          items: [{ x: 0, m: v.a, ad: "", et: "K  " + f.$("a") }, { x: 1, m: 0.5, ad: "", et: "L" }, { x: 2, m: v.b, ad: "", et: "M  " + f.$("b") }],
          items2: [{ x: 0, m: v.a - v.e, ad: "", et: "K  " + (v.a - v.e) }, { x: 1, m: 0.5, ad: "", et: "L" }, { x: 2, m: v.b + v.e, ad: "", et: "M  " + (v.b + v.e) }], dims: [[0, 1, "d"], [1, 2, "d"]] }),
        text: X((w) => w("K ve M çift yıldızının kütleleri başlangıçta {a} ve {b} birimdir (bir birim = 10³⁰ kg); aralarında, tam ortada küçük bir L gezegeni bulunur (K–L = L–M = d). K'nin L'ye uyguladığı çekim kuvveti F'dir. Sonra K'den M'ye {e} birim kütle aktarılıyor; yıldızların yerleri ve L'nin kütlesi değişmiyor. Aktarım bittiğinde L'ye etkiyen net çekim kuvveti kaç F olur?",
          "The binary stars K and M initially have masses of {a} and {b} units (one unit = 10³⁰ kg); a small planet L sits exactly halfway between them (K–L = L–M = d). K pulls on L with a force F. Then {e} units of mass are transferred from K to M; the positions of the stars and the mass of L stay the same. What is the net gravitational force on L once the transfer is finished, in units of F?",
          "Die Doppelsterne K und M haben anfangs die Massen {a} und {b} Einheiten (eine Einheit = 10³⁰ kg); ein kleiner Planet L befindet sich genau in der Mitte zwischen ihnen (K–L = L–M = d). K zieht L mit der Kraft F an. Dann werden {e} Einheiten Masse von K auf M übertragen; die Orte der Sterne und die Masse von L bleiben gleich. Wie groß ist die resultierende Gravitationskraft auf L nach der Übertragung, in Einheiten von F?")),
        steps: X((w) => [
          w("Aktarımdan sonra K'nin kütlesi {=a-e}, M'nin kütlesi {=b+e} birimdir. Uzaklıklar aynı: F ∝ kütle. K'nin kuvveti F_K = F · {=a-e} / {a}.", "After the transfer K has {=a-e} units and M has {=b+e} units. The distances are the same, so F ∝ mass: F_K = F · {=a-e} / {a}.", "Nach der Übertragung hat K {=a-e} und M {=b+e} Einheiten. Die Abstände sind gleich, also F ∝ Masse: F_K = F · {=a-e} / {a}."),
          w("F_M = F · {=b+e} / {a}. Kuvvetler zıt yönlü: net = |F_K − F_M| = F · |{=a-e} − {=b+e}| / {a} = {=abs(a-b-2*e)/a:2} F.", "F_M = F · {=b+e} / {a}. The forces are opposite: net = |F_K − F_M| = F · |{=a-e} − {=b+e}| / {a} = {=abs(a-b-2*e)/a:2} F.", "F_M = F · {=b+e} / {a}. Die Kräfte sind entgegengesetzt: netto = |F_K − F_M| = F · |{=a-e} − {=b+e}| / {a} = {=abs(a-b-2*e)/a:2} F."),
        ]),
      },
    ],
  });

  // ---------- Aile "kc-cekim-kuvveti" (12 | kutlecekim, açık uçlu): iki cisim arası çekim, hesap + gerekçe ----------
  // Sayılar bilimsel gösterimde: F = G·m₁·m₂/r², G = 6,67·10⁻¹¹ N·m²/kg². Her kurgunun kendi üs sabitleri (x1, x2, x3, ex) vardır.
  const kopuk = (f, s, x1, x2, y) => { const m = x1 + 0.72 * (x2 - x1); s.add(f.line(m - 8, y - 5, m - 2, y + 5, "ln"), f.line(m + 2, y - 5, m + 8, y + 5, "ln")); };
  QB.add({
    id: "yazili-kc-cekim-kuvveti", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
    aile: "kc-cekim-kuvveti", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 3, unit: "", answer: "6.67 * A * B / (R * R) * 10 ^ (x1 + x2 - 2 * x3 - 11 - ex)", decimals: 2,
        text: L3("Cisimler arasındaki kütle çekim kuvvetinin büyüklüğünü 10<sup>{ex}</sup> N biriminde bulunuz. (G = 6,67 × 10⁻¹¹ N·m²/kg²)", "Find the magnitude of the gravitational force between the bodies in units of 10<sup>{ex}</sup> N. (G = 6.67 × 10⁻¹¹ N·m²/kg²)", "Berechne den Betrag der Gravitationskraft zwischen den Körpern in Einheiten von 10<sup>{ex}</sup> N. (G = 6,67 × 10⁻¹¹ N·m²/kg²)"),
        partial: [{ points: 1, text: L3("F = G·m₁·m₂ / r² bağıntısını yazar.", "Writes F = G·m₁·m₂ / r².", "Schreibt F = G·m₁·m₂ / r².") }, { points: 1, text: L3("Birimleri SI'ya (kg, m) çevirerek yerine koyar.", "Substitutes with SI units (kg, m).", "Setzt mit SI-Einheiten (kg, m) ein.") }],
        solution: L3("F = G·m₁·m₂ / r² = 6,67·10⁻¹¹ · ({A}·10<sup>{x1}</sup>) · ({B}·10<sup>{x2}</sup>) / ({R}·10<sup>{x3}</sup>)² ≈ {F:2} · 10<sup>{ex}</sup> N", "F = G·m₁·m₂ / r² = 6.67·10⁻¹¹ · ({A}·10<sup>{x1}</sup>) · ({B}·10<sup>{x2}</sup>) / ({R}·10<sup>{x3}</sup>)² ≈ {F:2} · 10<sup>{ex}</sup> N", "F = G·m₁·m₂ / r² = 6,67·10⁻¹¹ · ({A}·10<sup>{x1}</sup>) · ({B}·10<sup>{x2}</sup>) / ({R}·10<sup>{x3}</sup>)² ≈ {F:2} · 10<sup>{ex}</sup> N") },
      { kind: "number", points: 2, unit: "", answer: "6.67 * A * B / (R * R) * 10 ^ (x1 + x2 - 2 * x3 - 11 - ex) / 4", decimals: 2,
        text: L3("Merkezler arasındaki uzaklık iki katına çıkarılırsa kuvvetin büyüklüğü 10<sup>{ex}</sup> N biriminde kaç olur?", "If the distance between the centres is doubled, what is the magnitude of the force in units of 10<sup>{ex}</sup> N?", "Wie groß ist der Betrag der Kraft in Einheiten von 10<sup>{ex}</sup> N, wenn der Abstand der Mittelpunkte verdoppelt wird?"),
        partial: [{ points: 1, text: L3("F ∝ 1/r² ilişkisini kullanır.", "Uses F ∝ 1/r².", "Verwendet F ∝ 1/r².") }],
        solution: L3("r → 2r olduğundan F′ = F / 2² = {F:2} / 4 = {=F/4:2} · 10<sup>{ex}</sup> N", "r → 2r, so F′ = F / 2² = {F:2} / 4 = {=F/4:2} · 10<sup>{ex}</sup> N", "r → 2r, also F′ = F / 2² = {F:2} / 4 = {=F/4:2} · 10<sup>{ex}</sup> N") },
      { kind: "number", points: 3, unit: "", answer: "sqrt(h)", decimals: 0,
        text: L3("Kütlelerden biri {h} katına çıkarılıyor. Kuvvetin büyüklüğünün ilk değerinde kalması için merkezler arası uzaklık ilk uzaklığın kaç katına çıkarılmalıdır?", "One of the masses is multiplied by {h}. By what factor must the distance between the centres be multiplied so that the force keeps its initial value?", "Eine der Massen wird mit {h} multipliziert. Mit welchem Faktor muss der Abstand der Mittelpunkte multipliziert werden, damit die Kraft ihren Anfangswert behält?"),
        partial: [{ points: 1, text: L3("Kütle çarpımının {h} katına çıktığını belirtir.", "Notes that the mass product grows by {h}.", "Stellt fest, dass das Massenprodukt um {h} wächst.") }, { points: 1, text: L3("r² ∝ m₁·m₂ koşulunu kurar.", "Sets up r² ∝ m₁·m₂.", "Stellt r² ∝ m₁·m₂ auf.") }],
        solution: L3("F = G·m₁·m₂ / r² sabit kalacaksa r² de {h} katına çıkmalıdır: r′ / r = √{h} = {=sqrt(h):0}.", "For F = G·m₁·m₂ / r² to stay constant, r² must also grow by {h}: r′ / r = √{h} = {=sqrt(h):0}.", "Soll F = G·m₁·m₂ / r² konstant bleiben, muss auch r² um {h} wachsen: r′ / r = √{h} = {=sqrt(h):0}.") },
      { kind: "select", points: 2,
        text: L3("{if:q == 0|Merkezler arası uzaklık yarıya indirilirse|Kütlelerden biri yarıya indirilirse} kütle çekim kuvvetinin büyüklüğü nasıl değişir?", "How does the gravitational force change {if:q == 0|if the distance between the centres is halved|if one of the masses is halved}?", "Wie ändert sich die Gravitationskraft, {if:q == 0|wenn der Abstand der Mittelpunkte halbiert wird|wenn eine der Massen halbiert wird}?"),
        change: { before: "6.67 * A * B / (R * R)", after: "if(q == 0, 4 * 6.67 * A * B / (R * R), 6.67 * A * B / (R * R) / 2)" },
        solution: L3("{if:q == 0|F ∝ 1/r²: uzaklık yarıya inince kuvvet 4 katına çıkar (artar).|F ∝ m: kütle yarıya inince kuvvet yarıya düşer (azalır).}", "{if:q == 0|F ∝ 1/r²: halving the distance quadruples the force (it increases).|F ∝ m: halving a mass halves the force (it decreases).}", "{if:q == 0|F ∝ 1/r²: Halbierung des Abstands vervierfacht die Kraft (sie nimmt zu).|F ∝ m: Halbierung einer Masse halbiert die Kraft (sie nimmt ab).}") },
      { kind: "text",
        text: L3("Bir arkadaşınız “Kütlesi büyük olan cisim, küçük olana daha büyük bir kuvvetle etki eder; bu yüzden küçük cisim hep ona doğru düşer.” diyor. Bu görüşe katılıp katılmadığınızı, kuvvet ve ivme kavramlarını kullanarak gerekçesiyle açıklayınız.", "A classmate says: “The heavier body pulls on the lighter one with a larger force, which is why the lighter body always falls towards it.” Explain, using the concepts of force and acceleration, whether you agree.", "Ein Mitschüler sagt: „Der schwerere Körper zieht den leichteren mit einer größeren Kraft an, deshalb fällt der leichtere immer auf ihn zu.“ Erkläre mit den Begriffen Kraft und Beschleunigung, ob du zustimmst."),
        model: L3("Katılmam. Newton'un üçüncü yasasına göre iki cisim birbirine eşit büyüklükte ve zıt yönlü çekim kuvveti uygular: F = G·m₁·m₂ / r² her iki cisim için aynıdır. Küçük cismin daha büyük ivme kazanması kuvvetin büyük olmasından değil, a = F / m ilişkisinde kütlesinin küçük olmasından kaynaklanır; büyük cismin ivmesi çok küçük olduğundan neredeyse yerinde kalır.", "I disagree. By Newton's third law the two bodies pull on each other with forces of equal magnitude and opposite direction: F = G·m₁·m₂ / r² is the same for both. The lighter body accelerates more not because the force on it is larger but because a = F / m and its mass is small; the heavy body's acceleration is so small that it hardly moves.", "Ich stimme nicht zu. Nach dem dritten Newtonschen Gesetz ziehen sich die beiden Körper mit gleich großen, entgegengesetzten Kräften an: F = G·m₁·m₂ / r² ist für beide gleich. Der leichtere Körper wird stärker beschleunigt, nicht weil die Kraft auf ihn größer ist, sondern weil nach a = F / m seine Masse klein ist; der schwere Körper wird so wenig beschleunigt, dass er kaum von der Stelle kommt."),
        rubric: [
          { points: 1, text: L3("Görüşe katılmadığını ve kuvvetlerin eşit büyüklükte olduğunu belirtir.", "Disagrees and states that the forces have equal magnitude.", "Widerspricht und gibt an, dass die Kräfte gleich groß sind.") },
          { points: 1, text: L3("Newton'un üçüncü yasasına (etki–tepki) başvurur.", "Appeals to Newton's third law (action–reaction).", "Beruft sich auf das dritte Newtonsche Gesetz (Actio–Reactio).") },
          { points: 1, text: L3("İvme farkını a = F / m ile (küçük kütle → büyük ivme) açıklar.", "Explains the difference in acceleration with a = F / m (small mass → large acceleration).", "Erklärt den Unterschied der Beschleunigung mit a = F / m (kleine Masse → große Beschleunigung).") },
        ] },
    ],
    scenarios: [
      { // k1 Cavendish düzeneği
        vars: { h: { values: [4, 9] }, q: { values: [0, 1] }, A: { values: [100, 150, 200] }, B: { values: [0.5, 0.75, 1] }, R: { values: [0.2, 0.25, 0.3] }, x1: { values: [0] }, x2: { values: [0] }, x3: { values: [0] }, ex: { values: [-7] }, F: "6.67 * A * B / (R * R) * 10 ^ (x1 + x2 - 2 * x3 - 11 - ex)" },
        figure: (v, f) => { const s = f.svg(340, 100); s.add(f.gezegen(90, 46, 13, "m₁ = " + f.$("A") + " kg", { ic: false }), f.gezegen(250, 46, 6, "m₂ = " + f.$("B") + " kg", { ic: false }), f.dimH(90, 250, 20, "r = " + f.$("R") + " m")); return s; },
        text: X((w) => w("Bir Cavendish düzeneğinde kütleleri {A} kg ve {B} kg olan iki kurşun kürenin merkezleri arasındaki uzaklık {R} m'dir. Aşağıdaki soruları cevaplayınız.", "In a Cavendish set-up the centres of two lead spheres of masses {A} kg and {B} kg are {R} m apart. Answer the following questions.", "In einer Cavendish-Anordnung haben zwei Bleikugeln mit den Massen {A} kg und {B} kg einen Mittelpunktsabstand von {R} m. Beantworte die folgenden Fragen.")),
      },
      { // k2 iki süper tanker
        vars: { h: { values: [4, 9] }, q: { values: [0, 1] }, A: { values: [1, 2, 3] }, B: { values: [1, 2, 3] }, R: { values: [500, 800, 1000] }, x1: { values: [8] }, x2: { values: [8] }, x3: { values: [0] }, ex: { values: [0] }, F: "6.67 * A * B / (R * R) * 10 ^ (x1 + x2 - 2 * x3 - 11 - ex)" },
        figure: (v, f) => { const s = f.svg(340, 100); s.add(f.simge("boat", 70, 52), f.simge("boat", 270, 52), f.dimH(70, 270, 20, "r = " + f.$("R") + " m"), f.text(70, 82, f.$("A") + " · 10⁸ kg", { cls: "mut", halo: true }), f.text(270, 82, f.$("B") + " · 10⁸ kg", { cls: "mut", halo: true })); return s; },
        text: X((w) => w("Bir limanda kütleleri {A}·10⁸ kg ve {B}·10⁸ kg olan iki süper tanker, merkezleri arasındaki uzaklık {R} m olacak biçimde yan yana demirlemiştir. Aşağıdaki soruları cevaplayınız. (Tankerleri nokta kütle gibi alınız.)", "Two supertankers of masses {A}·10⁸ kg and {B}·10⁸ kg are moored side by side in a harbour with their centres {R} m apart. Answer the following questions. (Treat the tankers as point masses.)", "In einem Hafen liegen zwei Supertanker mit den Massen {A}·10⁸ kg und {B}·10⁸ kg nebeneinander; ihre Mittelpunkte sind {R} m voneinander entfernt. Beantworte die folgenden Fragen. (Betrachte die Tanker als Punktmassen.)")),
      },
      { // k3 Dünya–Ay
        vars: { h: { values: [4, 9] }, q: { values: [0, 1] }, A: { values: [5.97] }, B: { values: [7.35] }, R: { values: [3.63, 3.84, 4.05] }, x1: { values: [24] }, x2: { values: [22] }, x3: { values: [8] }, ex: { values: [20] }, F: "6.67 * A * B / (R * R) * 10 ^ (x1 + x2 - 2 * x3 - 11 - ex)" },
        figure: (v, f) => { const s = f.svg(340, 100); s.add(f.gezegen(50, 46, 13, FC(f, "Dünya", "Earth", "Erde"), { ic: false }), f.gezegen(290, 46, 3.5, FC(f, "Ay", "Moon", "Mond"), { ic: false }), f.dimH(50, 290, 20, "r = " + f.$("R") + " · 10⁸ m")); kopuk(f, s, 50, 290, 20); return s; },
        text: X((w) => w("Dünya'nın kütlesi 5,97·10²⁴ kg, Ay'ın kütlesi 7,35·10²² kg'dır. Ay'ın bulunduğu konumda Dünya–Ay merkezleri arası uzaklık {R}·10⁸ m'dir (Ay'ın yörüngesi hafif eliptiktir). Aşağıdaki soruları cevaplayınız.", "The Earth's mass is 5.97·10²⁴ kg and the Moon's mass is 7.35·10²² kg. At the Moon's present position the Earth–Moon centre distance is {R}·10⁸ m (the Moon's orbit is slightly elliptical). Answer the following questions.", "Die Masse der Erde beträgt 5,97·10²⁴ kg, die des Mondes 7,35·10²² kg. An der aktuellen Position des Mondes beträgt der Abstand der Mittelpunkte Erde–Mond {R}·10⁸ m (die Mondbahn ist leicht elliptisch). Beantworte die folgenden Fragen.")),
      },
      { // k4 iki kişi
        vars: { h: { values: [4, 9] }, q: { values: [0, 1] }, A: { values: [60, 70, 80] }, B: { values: [50, 60, 75] }, R: { values: [0.5, 1, 2] }, x1: { values: [0] }, x2: { values: [0] }, x3: { values: [0] }, ex: { values: [-7] }, F: "6.67 * A * B / (R * R) * 10 ^ (x1 + x2 - 2 * x3 - 11 - ex)" },
        figure: (v, f) => { const s = f.svg(340, 110), px = 70 * v.R; s.add(f.insan(170 - px / 2, 84, f.$("A") + " kg"), f.insan(170 + px / 2, 84, f.$("B") + " kg"), f.dimH(170 - px / 2, 170 + px / 2, 14, "r = " + f.$("R") + " m")); return s; },
        text: X((w) => w("Bir asansörde kütleleri {A} kg ve {B} kg olan iki kişi, aralarındaki uzaklık {R} m olacak biçimde duruyor. Aralarındaki kütle çekimini incelemek için aşağıdaki soruları cevaplayınız. (Kişileri nokta kütle gibi alınız.)", "Two people of masses {A} kg and {B} kg stand in a lift {R} m apart. Answer the following questions to examine the gravitational attraction between them. (Treat the people as point masses.)", "In einem Aufzug stehen zwei Personen mit den Massen {A} kg und {B} kg im Abstand {R} m. Beantworte die folgenden Fragen, um die Gravitationsanziehung zwischen ihnen zu untersuchen. (Betrachte die Personen als Punktmassen.)")),
      },
      { // k5 kişi ve Dünya (ağırlık)
        vars: { h: { values: [4, 9] }, q: { values: [0, 1] }, A: { values: [50, 60, 70, 80] }, B: { values: [5.97] }, R: { values: [6.37] }, x1: { values: [0] }, x2: { values: [24] }, x3: { values: [6] }, ex: { values: [2] }, F: "6.67 * A * B / (R * R) * 10 ^ (x1 + x2 - 2 * x3 - 11 - ex)" },
        figure: (v, f) => { const s = f.svg(340, 190); s.add(f.circle(170, 215, 95, "obj"), f.insan(170, 120, f.$("A") + " kg"), f.arrow(170, 124, 170, 186, "ln", 7), f.text(184, 156, "r = " + f.$("R") + " · 10⁶ m", { cls: "mut", halo: true, a: "start" }), f.text(70, 150, FC(f, "Dünya", "Earth", "Erde"), { cls: "b", halo: true })); return s; },
        text: X((w) => w("Dünya yüzeyinde duran {A} kg kütleli bir kişi için Dünya'nın kütlesi 5,97·10²⁴ kg, merkezinden kişiye uzaklık (Dünya'nın yarıçapı) {R}·10⁶ m alınıyor. Aşağıdaki soruları cevaplayınız.", "A person of mass {A} kg stands on the Earth's surface; take the Earth's mass as 5.97·10²⁴ kg and the distance from its centre to the person (the Earth's radius) as {R}·10⁶ m. Answer the following questions.", "Eine Person der Masse {A} kg steht auf der Erdoberfläche; die Erdmasse sei 5,97·10²⁴ kg und der Abstand vom Erdmittelpunkt zur Person (Erdradius) {R}·10⁶ m. Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ---------- Aile "kc-kepler-hiz" (12 | kutlecekim): Kepler'in 2. yasası — günberi/günöte hızı ve uzaklığı (açısal momentum korunumu) ----------
  // Model: r_p·v_p = r_a·v_a (alan hızı sabit), r_a = n·r_p. Şekil: odağı Güneş/gezegen olan elips, günberi sağda, ölçekli (e = (n−1)/(n+1)).
  function elipsFig(f, o) {
    const n = o.n, e = (n - 1) / (n + 1), a = Math.min(100, 66 / Math.sqrt(1 - e * e)), b = a * Math.sqrt(1 - e * e), cx = 170, fx = cx + a * e, fy = 26 + b;
    const y = f.yorungeOdak(fx, fy, a, e), rp = a * (1 - e), ra = a * (1 + e), yd = fy + b + 16, Rg = o.Rf ? rp * o.Rf : (o.R || 6);
    const s = f.svg(340, Math.round(yd + 56));
    s.add(y.svg, f.gezegen(fx, fy, Rg, "", { yildiz: !!o.yildiz }), f.dot(fx + rp, fy, 4), f.dot(fx - ra, fy, 4),
      f.text(fx + rp + 9, fy - 9, "v_p", { a: "start", cls: "b", halo: true }), f.text(fx + rp + 9, fy + 9, o.vP, { a: "start", cls: "b", halo: true }),
      f.text(fx - ra - 9, fy - 9, "v_a", { a: "end", cls: "b", halo: true }), f.text(fx - ra - 9, fy + 9, "= ?", { a: "end", cls: "b", halo: true }),
      f.dimH(fx, fx + rp, yd, o.dP || "r_p", false, true), f.dimH(fx - ra, fx, yd + 22, o.dA || "r_a", true, true));
    return s;
  }
  const kVars = (pairs) => ({ p: { min: 1, max: pairs.length }, n: "pick(p, " + pairs.map((x) => x[0]).join(", ") + ")", vp: "pick(p, " + pairs.map((x) => x[1]).join(", ") + ")" });
  QB.add({
    id: "fiz12-kc-kepler-hiz-oran", subject: "fizik", topic: "kutlecekim", grade: 12, level: 1,
    aile: "kc-kepler-hiz",
    unit: "km/s", decimals: 2,
    scenarios: [
      { // k1 Güneş çevresinde kuyruklu yıldız
        vars: { n: { values: [5, 10, 20, 25, 50] }, vp: { values: [40, 50, 60] } },
        where: DW("vp / n", ["vp * n", "vp", "vp / (n * n)", "vp / (n + 1)"]),
        answer: "vp / n",
        distractors: ["vp * n", "vp", "vp / (n * n)", "vp / (n + 1)"],
        figure: (v, f) => elipsFig(f, { n: v.n, yildiz: true, R: 5, vP: "= " + f.$("vp") + " km/s", dP: "r_p", dA: f.$("n") + " r_p" }),
        text: X((w) => w("Güneş çevresinde elips biçimli bir yörüngede dolanan bir kuyruklu yıldız, Güneş'e en yakın noktadan (günberi) {vp} km/s süratle geçiyor. Güneş'e en uzak noktadaki (günöte) uzaklığı, günberideki uzaklığının {n} katı olduğuna göre kuyruklu yıldızın günötedeki sürati kaç km/s'dir?",
          "A comet moves on an elliptical orbit around the Sun and passes the point nearest the Sun (perihelion) at {vp} km/s. Its distance at the farthest point (aphelion) is {n} times its perihelion distance. What is the comet's speed at aphelion, in km/s?",
          "Ein Komet bewegt sich auf einer Ellipsenbahn um die Sonne und passiert den sonnennächsten Punkt (Perihel) mit {vp} km/s. Sein Abstand im sonnenfernsten Punkt (Aphel) ist das {n}-Fache des Periheldistanz. Wie groß ist die Geschwindigkeit des Kometen im Aphel, in km/s?")),
        steps: X((w) => [
          w("Kepler'in 2. yasası: yarıçap vektörü eşit sürelerde eşit alanlar tarar; bu, günberi ve günötede r·v çarpımının eşit olması demektir: r_p·v_p = r_a·v_a.", "Kepler's second law: the radius vector sweeps equal areas in equal times, which means r·v is the same at perihelion and aphelion: r_p·v_p = r_a·v_a.", "Zweites Keplersches Gesetz: Der Fahrstrahl überstreicht in gleichen Zeiten gleiche Flächen, d. h. r·v ist im Perihel und im Aphel gleich: r_p·v_p = r_a·v_a."),
          w("v_a = v_p · r_p / r_a = {vp} / {n} = {=vp/n:2} km/s.", "v_a = v_p · r_p / r_a = {vp} / {n} = {=vp/n:2} km/s.", "v_a = v_p · r_p / r_a = {vp} / {n} = {=vp/n:2} km/s."),
        ]),
      },
      { // k2 Dünya çevresinde Molniya tipi haberleşme uydusu (n ile yerberi hızı tutarlı)
        vars: kVars([[2, 8.7], [3, 9.3], [4, 9.5], [5, 9.7], [6, 9.9]]),
        where: DW("vp / n", ["vp * n", "vp", "vp / (n * n)", "vp / (n + 1)"]),
        answer: "vp / n",
        distractors: ["vp * n", "vp", "vp / (n * n)", "vp / (n + 1)"],
        figure: (v, f) => elipsFig(f, { n: v.n, Rf: 6371 / 7000, vP: "= " + f.$("vp") + " km/s", dP: "7000 km", dA: (7 * v.n * 1000) + " km" }),
        text: X((w) => w("Bir haberleşme uydusu, Dünya merkezine en yakın noktada (yerberi) merkezden 7000 km uzaklıkta {vp} km/s süratle geçerken, en uzak noktada (yeröte) Dünya'nın merkezine uzaklığı {=7*n*1000} km olan elips biçimli bir yörüngede dolanıyor. Uydunun yeröte noktasındaki sürati kaç km/s'dir?",
          "A communications satellite moves on an elliptical orbit: at its nearest point (perigee), 7000 km from the Earth's centre, it passes at {vp} km/s, and at its farthest point (apogee) it is {=7*n*1000} km from the Earth's centre. What is the satellite's speed at apogee, in km/s?",
          "Ein Nachrichtensatellit bewegt sich auf einer Ellipsenbahn: im erdnächsten Punkt (Perigäum), 7000 km vom Erdmittelpunkt, hat er {vp} km/s, im erdfernsten Punkt (Apogäum) ist er {=7*n*1000} km vom Erdmittelpunkt entfernt. Wie groß ist die Geschwindigkeit des Satelliten im Apogäum, in km/s?")),
        steps: X((w) => [
          w("Dünya'nın çekimi merkezcil olduğundan açısal momentum korunur: r_p·v_p = r_a·v_a.", "The Earth's pull is central, so angular momentum is conserved: r_p·v_p = r_a·v_a.", "Die Anziehung der Erde ist eine Zentralkraft, der Drehimpuls bleibt erhalten: r_p·v_p = r_a·v_a."),
          w("v_a = {vp} · 7000 / {=7*n*1000} = {vp} / {n} = {=vp/n:2} km/s.", "v_a = {vp} · 7000 / {=7*n*1000} = {vp} / {n} = {=vp/n:2} km/s.", "v_a = {vp} · 7000 / {=7*n*1000} = {vp} / {n} = {=vp/n:2} km/s."),
        ]),
      },
      { // k3 Merkür (iki uzaklık verilir)
        vars: { vp: { values: [57, 60, 63] } },
        where: DW("vp * 46 / 69", ["vp * 69 / 46", "vp", "vp * 46 * 46 / (69 * 69)", "vp * 23 / 69"]),
        answer: "vp * 46 / 69",
        distractors: ["vp * 69 / 46", "vp", "vp * 46 * 46 / (69 * 69)", "vp * 23 / 69"],
        figure: (v, f) => elipsFig(f, { n: 1.5, yildiz: true, R: 5, vP: "= " + f.$("vp") + " km/s", dP: "46 · 10⁶ km", dA: "69 · 10⁶ km" }),
        text: X((w) => w("Merkür, Güneş'e en yakın olduğu günberi noktasında Güneş'ten 46 milyon km uzaklıkta ve {vp} km/s süratle hareket eder; Güneş'ten en uzak olduğu günöte noktasında uzaklığı 69 milyon km'dir. Merkür'ün günötedeki sürati kaç km/s'dir?",
          "At perihelion, its nearest point to the Sun, Mercury is 46 million km from the Sun and moves at {vp} km/s; at aphelion, its farthest point, it is 69 million km away. What is Mercury's speed at aphelion, in km/s?",
          "Im Perihel, seinem sonnennächsten Punkt, ist Merkur 46 Millionen km von der Sonne entfernt und bewegt sich mit {vp} km/s; im Aphel, seinem sonnenfernsten Punkt, ist er 69 Millionen km entfernt. Wie groß ist die Geschwindigkeit von Merkur im Aphel, in km/s?")),
        steps: X((w) => [
          w("Kepler'in 2. yasası (alan hızı sabit): r_p·v_p = r_a·v_a.", "Kepler's second law (constant areal velocity): r_p·v_p = r_a·v_a.", "Zweites Keplersches Gesetz (konstante Flächengeschwindigkeit): r_p·v_p = r_a·v_a."),
          w("v_a = {vp} · 46 / 69 = {=vp*46/69:2} km/s.", "v_a = {vp} · 46 / 69 = {=vp*46/69:2} km/s.", "v_a = {vp} · 46 / 69 = {=vp*46/69:2} km/s."),
        ]),
      },
      { // k4 Plüton: Güneş'e uzaklık AB cinsinden
        vars: { vp: { values: [5, 6.5, 7.5] } },
        where: DW("vp * 30 / 50", ["vp * 50 / 30", "vp", "vp * 900 / 2500", "vp * 20 / 50"]),
        answer: "vp * 30 / 50",
        distractors: ["vp * 50 / 30", "vp", "vp * 900 / 2500", "vp * 20 / 50"],
        figure: (v, f) => elipsFig(f, { n: 5 / 3, yildiz: true, R: 5, vP: "= " + f.$("vp") + " km/s", dP: f.n(30, 0) + " " + AU(f), dA: f.n(50, 0) + " " + AU(f) }),
        text: X((w) => w("Cüce gezegen Plüton'un Güneş çevresindeki yörüngesinde günberideki uzaklığı yaklaşık 30 AB, günötedeki uzaklığı yaklaşık 50 AB'dir (1 AB = Dünya–Güneş uzaklığı). Plüton günberide yaklaşık {vp} km/s süratle hareket ettiğine göre günötedeki sürati kaç km/s'dir?",
          "In its orbit around the Sun the dwarf planet Pluto is about 30 AU from the Sun at perihelion and about 50 AU at aphelion (1 AU = Earth–Sun distance). If Pluto moves at about {vp} km/s at perihelion, what is its speed at aphelion, in km/s?",
          "Auf seiner Bahn um die Sonne ist der Zwergplanet Pluto im Perihel etwa 30 AE und im Aphel etwa 50 AE von der Sonne entfernt (1 AE = Abstand Erde–Sonne). Bewegt sich Pluto im Perihel mit etwa {vp} km/s, wie groß ist seine Geschwindigkeit im Aphel, in km/s?")),
        steps: X((w) => [
          w("Açısal momentum korunumu: r_p·v_p = r_a·v_a; uzaklıkları aynı birimde (AB) kullanmak yeterlidir.", "Conservation of angular momentum: r_p·v_p = r_a·v_a; it is enough to use the distances in the same unit (AU).", "Drehimpulserhaltung: r_p·v_p = r_a·v_a; es genügt, die Abstände in derselben Einheit (AE) zu verwenden."),
          w("v_a = {vp} · 30 / 50 = {=vp*30/50:2} km/s.", "v_a = {vp} · 30 / 50 = {=vp*30/50:2} km/s.", "v_a = {vp} · 30 / 50 = {=vp*30/50:2} km/s."),
        ]),
      },
      { // k5 Dünya'ya yakın geçen asteroit
        vars: { vp: { values: [48, 52, 56] } },
        where: DW("vp / 4", ["vp * 4", "vp", "vp / 16", "vp / 5"]),
        answer: "vp / 4",
        distractors: ["vp * 4", "vp", "vp / 16", "vp / 5"],
        figure: (v, f) => elipsFig(f, { n: 4, yildiz: true, R: 5, vP: "= " + f.$("vp") + " km/s", dP: f.n(0.5, 1) + " " + AU(f), dA: f.n(2, 0) + " " + AU(f) }),
        text: X((w) => w("Güneş çevresinde dolanan bir asteroitin yörüngesinde Güneş'e en yakın noktası 0,5 AB, en uzak noktası 2 AB uzaklıktadır. Asteroit en yakın noktadan {vp} km/s süratle geçtiğine göre en uzak noktadaki sürati kaç km/s'dir?",
          "An asteroid orbiting the Sun has a nearest point of 0.5 AU and a farthest point of 2 AU from the Sun. If it passes the nearest point at {vp} km/s, what is its speed at the farthest point, in km/s?",
          "Ein Asteroid, der die Sonne umkreist, hat seinen sonnennächsten Punkt bei 0,5 AE und seinen sonnenfernsten Punkt bei 2 AE. Passiert er den sonnennächsten Punkt mit {vp} km/s, wie groß ist seine Geschwindigkeit im sonnenfernsten Punkt, in km/s?")),
        steps: X((w) => [
          w("r_a / r_p = 2 / 0,5 = 4; alan hızı sabit olduğundan hız uzaklıkla ters orantılıdır.", "r_a / r_p = 2 / 0.5 = 4; the areal velocity is constant, so the speed is inversely proportional to the distance.", "r_a / r_p = 2 / 0,5 = 4; die Flächengeschwindigkeit ist konstant, die Geschwindigkeit ist also umgekehrt proportional zum Abstand."),
          w("v_a = {vp} / 4 = {=vp/4:2} km/s.", "v_a = {vp} / 4 = {=vp/4:2} km/s.", "v_a = {vp} / 4 = {=vp/4:2} km/s."),
        ]),
      },
    ],
  });

  // ---------- açık uçlu: Kepler'in 2. yasası — hız, kinetik enerji oranı, yarı büyük eksen, gerekçe ----------
  QB.add({
    id: "yazili-kc-kepler-hiz", subject: "fizik", topic: "kutlecekim", grade: 12, level: 2,
    aile: "kc-kepler-hiz", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 3, unit: "km/s", answer: "vp / n", decimals: 2,
        text: L3("Cismin günöte (en uzak nokta) noktasındaki sürati kaç km/s'dir?", "What is the object's speed at its farthest point (aphelion/apogee), in km/s?", "Wie groß ist die Geschwindigkeit des Körpers im fernsten Punkt (Aphel/Apogäum), in km/s?"),
        partial: [{ points: 1, text: L3("Alan hızının (açısal momentumun) sabit olduğunu belirtir.", "States that the areal velocity (angular momentum) is constant.", "Stellt fest, dass die Flächengeschwindigkeit (der Drehimpuls) konstant ist.") }, { points: 1, text: L3("r_p·v_p = r_a·v_a bağıntısını yazar.", "Writes r_p·v_p = r_a·v_a.", "Schreibt r_p·v_p = r_a·v_a.") }],
        solution: L3("r_p·v_p = r_a·v_a → v_a = v_p·r_p / r_a = {vp} / {n:2} = {=vp/n:2} km/s", "r_p·v_p = r_a·v_a → v_a = v_p·r_p / r_a = {vp} / {n:2} = {=vp/n:2} km/s", "r_p·v_p = r_a·v_a → v_a = v_p·r_p / r_a = {vp} / {n:2} = {=vp/n:2} km/s") },
      { kind: "number", points: 2, unit: "", answer: "n * n", decimals: 2,
        text: L3("Günberideki kinetik enerjinin günötedeki kinetik enerjiye oranı E_p / E_a kaçtır?", "What is the ratio E_p / E_a of the kinetic energy at the nearest point to that at the farthest point?", "Wie groß ist das Verhältnis E_p / E_a der kinetischen Energie im nächsten Punkt zu der im fernsten Punkt?"),
        partial: [{ points: 1, text: L3("E ∝ v² ilişkisini kullanır.", "Uses E ∝ v².", "Verwendet E ∝ v².") }],
        solution: L3("E_p / E_a = (v_p / v_a)² = {n:2}² = {=n*n:2}", "E_p / E_a = (v_p / v_a)² = {n:2}² = {=n*n:2}", "E_p / E_a = (v_p / v_a)² = {n:2}² = {=n*n:2}") },
      { kind: "number", points: 2, unit: "", answer: "(1 + n) / 2", decimals: 2,
        text: L3("Yörüngenin yarı büyük ekseni a, günberi uzaklığı r_p'nin kaç katıdır?", "How many times the perihelion/perigee distance r_p is the semi-major axis a of the orbit?", "Das Wievielfache des Periheldistanz r_p ist die große Halbachse a der Bahn?"),
        partial: [{ points: 1, text: L3("2a = r_p + r_a ilişkisini yazar.", "Writes 2a = r_p + r_a.", "Schreibt 2a = r_p + r_a.") }],
        solution: L3("2a = r_p + r_a = r_p·(1 + {n:2}) → a = {=(1+n)/2:2}·r_p", "2a = r_p + r_a = r_p·(1 + {n:2}) → a = {=(1+n)/2:2}·r_p", "2a = r_p + r_a = r_p·(1 + {n:2}) → a = {=(1+n)/2:2}·r_p") },
      { kind: "select", points: 1,
        text: L3("Cisim günöteden günberiye doğru ilerlerken sürati nasıl değişir?", "How does the object's speed change as it moves from aphelion/apogee towards perihelion/perigee?", "Wie ändert sich die Geschwindigkeit des Körpers auf dem Weg vom fernsten zum nächsten Punkt?"),
        change: { before: "vp / n", after: "vp" },
        solution: L3("Alan hızı sabit olduğundan merkeze yaklaşırken hız artar: v_p = {vp} km/s > v_a.", "The areal velocity is constant, so the speed increases as the object approaches the centre: v_p = {vp} km/s > v_a.", "Die Flächengeschwindigkeit ist konstant, die Geschwindigkeit nimmt bei der Annäherung an das Zentrum zu: v_p = {vp} km/s > v_a.") },
      { kind: "text",
        text: L3("Bir öğrenci “Bir cisim merkezi cisme yaklaştıkça yavaşlar; çünkü çekim kuvveti artar ve cismi geri tutar.” diyor. Bu görüşe katılıp katılmadığınızı, bu sorudaki sonuçlarınızı ve Kepler'in 2. yasasını kullanarak gerekçesiyle açıklayınız.", "A student says: “An object slows down as it approaches the central body, because the pull gets stronger and holds it back.” Explain whether you agree, using your results in this problem and Kepler's second law.", "Ein Schüler sagt: „Ein Körper wird langsamer, wenn er sich dem Zentralkörper nähert, weil die Anziehung stärker wird und ihn zurückhält.“ Erkläre mit deinen Ergebnissen aus dieser Aufgabe und dem zweiten Keplerschen Gesetz, ob du zustimmst."),
        model: L3("Katılmam. Yaklaşırken çekim kuvvetinin yörünge doğrultusundaki bileşeni cismi hızlandırır; Kepler'in 2. yasasına göre yarıçap vektörü eşit sürede eşit alan taradığından merkeze yakınken cisim daha hızlı gitmelidir. Bu soruda günberide sürat {vp} km/s, günötede ise yalnızca {=vp/n:2} km/s'dir; yani yakın noktada hız daha büyüktür. Açısal momentum korunduğu için r küçüldükçe v artar.", "I disagree. On the way in, the component of the pull along the orbit speeds the object up; by Kepler's second law the radius vector sweeps equal areas in equal times, so the object must move faster when it is closer. Here the speed is {vp} km/s at the nearest point but only {=vp/n:2} km/s at the farthest point. Because angular momentum is conserved, v grows as r shrinks.", "Ich stimme nicht zu. Beim Annähern beschleunigt die Komponente der Anziehung entlang der Bahn den Körper; nach dem zweiten Keplerschen Gesetz überstreicht der Fahrstrahl in gleichen Zeiten gleiche Flächen, also muss der Körper in der Nähe schneller sein. Hier beträgt die Geschwindigkeit {vp} km/s im nächsten Punkt, aber nur {=vp/n:2} km/s im fernsten Punkt. Da der Drehimpuls erhalten bleibt, wächst v, wenn r abnimmt."),
        rubric: [
          { points: 1, text: L3("Görüşe katılmadığını belirtir (yaklaşırken hız artar).", "Disagrees and states that the speed increases on approach.", "Widerspricht und gibt an, dass die Geschwindigkeit bei der Annäherung zunimmt.") },
          { points: 1, text: L3("Kepler'in 2. yasasını / açısal momentum korunumunu gerekçe gösterir.", "Gives Kepler's second law / conservation of angular momentum as the reason.", "Nennt das zweite Keplersche Gesetz / die Drehimpulserhaltung als Begründung.") },
          { points: 1, text: L3("Kendi sayılarını karşılaştırır ({vp} km/s ile {=vp/n:2} km/s).", "Compares his/her own numbers ({vp} km/s versus {=vp/n:2} km/s).", "Vergleicht die eigenen Zahlen ({vp} km/s gegenüber {=vp/n:2} km/s).") },
        ] },
    ],
    scenarios: [
      { // k1 kuyruklu yıldız
        vars: { n: { values: [5, 10, 20, 25, 50] }, vp: { values: [40, 50, 60] } },
        figure: (v, f) => elipsFig(f, { n: v.n, yildiz: true, R: 5, vP: "= " + f.$("vp") + " km/s", dP: "r_p", dA: f.$("n") + " r_p" }),
        text: X((w) => w("Güneş çevresinde elips biçimli bir yörüngede dolanan bir kuyruklu yıldız, Güneş'e en yakın noktadan (günberi) {vp} km/s süratle geçiyor. Güneş'e en uzak noktasındaki (günöte) uzaklığı, günberi uzaklığının {n} katıdır. Aşağıdaki soruları cevaplayınız.", "A comet moves on an elliptical orbit around the Sun and passes the point nearest the Sun (perihelion) at {vp} km/s. Its distance at the farthest point (aphelion) is {n} times the perihelion distance. Answer the following questions.", "Ein Komet bewegt sich auf einer Ellipsenbahn um die Sonne und passiert den sonnennächsten Punkt (Perihel) mit {vp} km/s. Sein Abstand im sonnenfernsten Punkt (Aphel) ist das {n}-Fache des Periheldistanz. Beantworte die folgenden Fragen.")),
      },
      { // k2 Molniya tipi uydu
        vars: kVars([[2, 8.7], [3, 9.3], [4, 9.5], [5, 9.7], [6, 9.9]]),
        figure: (v, f) => elipsFig(f, { n: v.n, Rf: 6371 / 7000, vP: "= " + f.$("vp") + " km/s", dP: "7000 km", dA: (7 * v.n * 1000) + " km" }),
        text: X((w) => w("Bir haberleşme uydusu, Dünya merkezine uzaklığı 7000 km olan yerberi noktasında {vp} km/s süratle geçiyor; yeröte noktasında Dünya merkezine uzaklığı {=7*n*1000} km'dir. Aşağıdaki soruları cevaplayınız.", "A communications satellite passes its perigee, 7000 km from the Earth's centre, at {vp} km/s; at apogee it is {=7*n*1000} km from the Earth's centre. Answer the following questions.", "Ein Nachrichtensatellit passiert sein Perigäum, 7000 km vom Erdmittelpunkt entfernt, mit {vp} km/s; im Apogäum ist er {=7*n*1000} km vom Erdmittelpunkt entfernt. Beantworte die folgenden Fragen.")),
      },
      { // k3 Merkür
        vars: { n: { values: [1.5] }, vp: { values: [57, 60, 63] } },
        figure: (v, f) => elipsFig(f, { n: 1.5, yildiz: true, R: 5, vP: "= " + f.$("vp") + " km/s", dP: "46 · 10⁶ km", dA: "69 · 10⁶ km" }),
        text: X((w) => w("Merkür, Güneş'e en yakın olduğu günberi noktasında Güneş'ten 46 milyon km uzaklıkta ve {vp} km/s süratle hareket eder; en uzak olduğu günöte noktasında uzaklığı 69 milyon km'dir. Aşağıdaki soruları cevaplayınız.", "At perihelion Mercury is 46 million km from the Sun and moves at {vp} km/s; at aphelion it is 69 million km away. Answer the following questions.", "Im Perihel ist Merkur 46 Millionen km von der Sonne entfernt und bewegt sich mit {vp} km/s; im Aphel ist er 69 Millionen km entfernt. Beantworte die folgenden Fragen.")),
      },
      { // k4 Plüton
        vars: { n: "5 / 3", vp: { values: [5, 6.5, 7.5] } },
        figure: (v, f) => elipsFig(f, { n: 5 / 3, yildiz: true, R: 5, vP: "= " + f.$("vp") + " km/s", dP: f.n(30, 0) + " " + AU(f), dA: f.n(50, 0) + " " + AU(f) }),
        text: X((w) => w("Cüce gezegen Plüton'un Güneş çevresindeki yörüngesinde günberideki uzaklığı yaklaşık 30 AB, günötedeki uzaklığı yaklaşık 50 AB'dir (1 AB = Dünya–Güneş uzaklığı). Plüton günberide yaklaşık {vp} km/s süratle hareket etmektedir. Aşağıdaki soruları cevaplayınız.", "In its orbit around the Sun the dwarf planet Pluto is about 30 AU from the Sun at perihelion and about 50 AU at aphelion (1 AU = Earth–Sun distance). At perihelion Pluto moves at about {vp} km/s. Answer the following questions.", "Auf seiner Bahn um die Sonne ist der Zwergplanet Pluto im Perihel etwa 30 AE und im Aphel etwa 50 AE von der Sonne entfernt (1 AE = Abstand Erde–Sonne). Im Perihel bewegt sich Pluto mit etwa {vp} km/s. Beantworte die folgenden Fragen.")),
      },
      { // k5 asteroit
        vars: { n: { values: [4] }, vp: { values: [48, 52, 56] } },
        figure: (v, f) => elipsFig(f, { n: 4, yildiz: true, R: 5, vP: "= " + f.$("vp") + " km/s", dP: f.n(0.5, 1) + " " + AU(f), dA: f.n(2, 0) + " " + AU(f) }),
        text: X((w) => w("Güneş çevresinde dolanan bir asteroitin yörüngesinde Güneş'e en yakın noktası 0,5 AB, en uzak noktası 2 AB uzaklıktadır. Asteroit en yakın noktadan {vp} km/s süratle geçmektedir. Aşağıdaki soruları cevaplayınız.", "An asteroid orbiting the Sun has a nearest point of 0.5 AU and a farthest point of 2 AU from the Sun. It passes the nearest point at {vp} km/s. Answer the following questions.", "Ein Asteroid, der die Sonne umkreist, hat seinen sonnennächsten Punkt bei 0,5 AE und seinen sonnenfernsten Punkt bei 2 AE. Er passiert den sonnennächsten Punkt mit {vp} km/s. Beantworte die folgenden Fragen.")),
      },
    ],
  });

  // çeldiricide cevapla aynı işaretli olmayan değer (0, ters işaret) çıkmasın (engine.js buildChoices)
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
