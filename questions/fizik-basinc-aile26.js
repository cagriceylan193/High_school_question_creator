// FİZİK · basınç (9. sınıf, zor) — aile-26 (#35): basamaklı kaplarda sıvı kuvveti, U borusuna sıvı eklenince
// seviye değişimi ve musluklu birleşik kaplarda ortak seviye.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile26.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;

  // kademe: iki bölmeli kap. o.ters: geniş bölme üstte. Yazılar: A1 (alt), A2 (üst), h1, h2.
  function kademe(f, o) {
    const s = f.svg(340, 220), c = o.cls || "liq";
    if (!o.ters) {
      s.add(f.rect(50, 120, 170, 60, c), f.rect(105, 50, 60, 70, c),
        f.polyline([[105, 40], [105, 120], [50, 120], [50, 180], [220, 180], [220, 120], [165, 120], [165, 40]], "ln"),
        f.text(98, 80, o.A2, { a: "end", halo: true }));
    } else {
      s.add(f.rect(105, 120, 60, 60, c), f.rect(50, 50, 170, 70, c),
        f.polyline([[50, 40], [50, 120], [105, 120], [105, 180], [165, 180], [165, 120], [220, 120], [220, 40]], "ln"),
        f.text(135, 80, o.A2, { halo: true }));
    }
    s.add(f.line(o.ters ? 50 : 105, 50, o.ters ? 220 : 165, 50, "thin"), f.text(135, 204, o.A1, { halo: true }),
      f.dimV(244, 120, 180, o.h1, false, true), f.dimV(244, 50, 120, o.h2, false, true));
    if (o.masa) s.add(f.ground(20, 320, 180), f.text(20, 24, o.masa, { a: "start", halo: true }));
    if (o.omuz) s.add(f.arrow(78, 150, 78, 124, "acc", 7), f.arrow(192, 150, 192, 124, "acc", 7), f.text(78, 164, o.omuz, { halo: true }));
    if (o.not) s.add(f.text(330, 24, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  }

  // uBoru: iki kollu U borusu; sol kolda üstte hafif sıvı (Y), altta X. o.genis: sağ kol iki kat geniş.
  function uBoru(f, o) {
    const s = f.svg(360, 220), xR2 = o.genis ? 310 : 280, cx = o.clsX || "liq3", cy = o.clsY || "liq2";
    s.add(f.rect(120, 130, 30, 65, cx), f.rect(250, 110, xR2 - 250, 85, cx), f.rect(120, 170, xR2 - 120, 25, cx),
      f.rect(120, 60, 30, 70, cy),
      f.polyline([[120, 30], [120, 195], [xR2, 195], [xR2, 30]], "ln"), f.polyline([[150, 30], [150, 170], [250, 170], [250, 30]], "ln"),
      f.dashed(112, 120, xR2 + 8, 120), f.text(200, 112, FC(f, "ilk seviye", "start level", "Anfangsstand"), { cls: "mut", halo: true }),
      f.text(112, 48, o.Y, { a: "end", halo: true }), f.text(200, 186, o.X, { halo: true }),
      f.dimV(100, 60, 130, o.h, true, true));
    if (o.sag) s.add(f.dimV(xR2 + 14, 110, 120, "", false, true), f.text(xR2 + 22, 104, o.sag, { a: "start", halo: true }));
    if (o.fark) s.add(f.dashed(150, 60, xR2 + 10, 60), f.dimV(xR2 + 14, 60, 110, o.fark, false, true));
    if (o.taban) s.add(f.dot(135, 195, 4), f.text(135, 212, o.taban, { halo: true }));
    if (o.alan) s.add(f.text(135, 22, o.alan[0], { halo: true }), f.text((250 + xR2) / 2, 22, o.alan[1], { halo: true }));
    return s;
  }

  // birlesik: musluklu boruyla bağlı K ve L kapları (musluk kapalı, ilk durum). o.yuksek: L'nin tabanı yüksekte.
  function birlesik(f, o) {
    const s = f.svg(410, 220), wK = o.wK || 60, wL = o.wL || 60, xK = 110, xL = 240, bL = o.yuksek ? 150 : 180;
    s.add(f.rect(xK, 60, wK, 120, "liq"), f.rect(xL, o.yL, wL, bL - o.yL, "liq"),
      f.polyline([[xK, 40], [xK, 180], [xK + wK, 180], [xK + wK, 40]], "ln"), f.polyline([[xL, 40], [xL, bL], [xL + wL, bL], [xL + wL, 40]], "ln"),
      f.text(xK + wK / 2, 32, "K", { cls: "b", halo: true }), f.text(xL + wL / 2, 32, "L", { cls: "b", halo: true }),
      f.text(xK + wK / 2, 200, o.AK, { halo: true }), f.text(xL + wL / 2, 200, o.AL, { halo: true }),
      f.dimV(xK - 10, 60, 180, o.hK, true, true), f.dimV(xL + wL + 10, o.yL, bL, o.hL, false, true));
    const ym = o.yuksek ? 172 : 174, xv = (xK + wK + xL) / 2;
    if (o.yuksek) s.add(f.line(xK + wK, ym, xL - 14, ym, "thick"), f.line(xL - 14, ym, xL - 14, bL - 6, "thick"), f.line(xL - 14, bL - 6, xL, bL - 6, "thick"), f.rect(xL, bL, wL, 180 - bL, "obj"),
      f.ground(xK - 10, xL + wL + 20, 180), f.dimV(xL + wL + 10, bL, 180, o.d, false, true));
    else s.add(f.line(xK + wK, ym, xL, ym, "thick"));
    s.add(f.circle(xv - 6, ym, 6, "obj"), f.line(xv - 6, ym - 9, xv - 6, ym + 9, "thin"), f.text(xv - 6, ym - 14, FC(f, "musluk", "valve", "Hahn"), { cls: "mut", halo: true }));
    if (o.not) s.add(f.text(400, 24, o.not, { a: "end", cls: "mut", halo: true }));
    return s;
  }

  // ---------- Aile "basinc-kademeli-kap" (9 | basinc | zor): basamaklı kapta taban kuvveti, ağırlık ve basamak kuvveti ----------
  QB.add({
    id: "fiz9-basinc-kademeli-kap-zor", subject: "fizik", topic: "basinc", grade: 9, level: 3,
    aile: "basinc-kademeli-kap",
    unit: "N",
    scenarios: [
      { // k1 alt bölmesi geniş kap: taban kuvveti
        vars: { A1: { values: [200, 300, 400] }, A2: { values: [50, 100] }, h1: { values: [10, 20] }, h2: { values: [10, 20, 30] } },
        answer: "(h1 + h2) * A1 / 100",
        distractors: ["(A1 * h1 + A2 * h2) / 100", "h1 * A1 / 100", "(h1 + h2) * A2 / 100", "(h1 + h2) * A1 / 10"],
        figure: (v, f) => kademe(f, { A1: "A₁ = " + f.n(v.A1) + " cm²", A2: "A₂ = " + f.n(v.A2) + " cm²", h1: f.n(v.h1) + " cm", h2: f.n(v.h2) + " cm", not: FC(f, "su (ağzına kadar)", "water (full)", "Wasser (voll)") }),
        text: X((w) => w("Şekildeki kap, taban alanı {A1} cm² ve yüksekliği {h1} cm olan geniş bir alt bölme ile kesit alanı {A2} cm² ve yüksekliği {h2} cm olan dar bir üst bölmeden oluşuyor. Kap ağzına kadar suyla doludur. Suyun kabın tabanına uyguladığı kuvvet kaç N'dur? (dsu = 1 g/cm³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "The container shown has a wide lower part (base area {A1} cm², height {h1} cm) and a narrow upper part (cross-section {A2} cm², height {h2} cm). It is filled to the brim with water. What force does the water exert on the base, in N? (dwater = 1 g/cm³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Das Gefäß besteht aus einem breiten unteren Teil (Bodenfläche {A1} cm², Höhe {h1} cm) und einem schmalen oberen Teil (Querschnitt {A2} cm², Höhe {h2} cm). Es ist randvoll mit Wasser gefüllt. Welche Kraft übt das Wasser auf den Boden aus, in N? (dWasser = 1 g/cm³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Taban, serbest yüzeyden h₁ + h₂ = {=h1+h2} cm derindedir: P = d·g·h = 1000·10·{=(h1+h2)/100} = {=100*(h1+h2)} Pa.", "The base lies h₁ + h₂ = {=h1+h2} cm below the surface: P = d·g·h = 1000·10·{=(h1+h2)/100} = {=100*(h1+h2)} Pa.", "Der Boden liegt h₁ + h₂ = {=h1+h2} cm unter der Oberfläche: P = d·g·h = 1000·10·{=(h1+h2)/100} = {=100*(h1+h2)} Pa."),
          w("F = P·A₁ = {=100*(h1+h2)}·{=A1/10000} = {=(h1+h2)*A1/100} N; bu değer suyun ağırlığından büyüktür.", "F = P·A₁ = {=100*(h1+h2)}·{=A1/10000} = {=(h1+h2)*A1/100} N, which is more than the water's weight.", "F = P·A₁ = {=100*(h1+h2)}·{=A1/10000} = {=(h1+h2)*A1/100} N, mehr als das Gewicht des Wassers.")]),
      },
      { // k2 üst bölmesi geniş kap: ağırlık ile taban kuvveti farkı
        vars: { A1: { values: [50, 100] }, A2: { values: [200, 300, 400] }, h1: { values: [10, 20] }, h2: { values: [10, 15, 20] } },
        where: ["h1 != h2"],
        answer: "(A2 - A1) * h2 / 100",
        distractors: ["(A2 - A1) * (h1 + h2) / 100", "A2 * h2 / 100", "(A2 + A1) * h2 / 100", "(A2 - A1) * h1 / 100"],
        figure: (v, f) => kademe(f, { ters: true, A1: "A₁ = " + f.n(v.A1) + " cm²", A2: "A₂ = " + f.n(v.A2) + " cm²", h1: f.n(v.h1) + " cm", h2: f.n(v.h2) + " cm", not: FC(f, "G − F = ?", "G − F = ?", "G − F = ?") }),
        text: X((w) => w("Şekildeki kabın dar alt bölmesinin taban alanı {A1} cm², yüksekliği {h1} cm; geniş üst bölmesinin kesit alanı {A2} cm², yüksekliği {h2} cm'dir. Kap ağzına kadar suyla doludur. Suyun ağırlığı G, suyun kabın tabanına uyguladığı kuvvet F olduğuna göre G − F kaç N'dur? (dsu = 1 g/cm³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "The narrow lower part of the container has a base area of {A1} cm² and a height of {h1} cm; the wide upper part has a cross-section of {A2} cm² and a height of {h2} cm. It is full of water. If G is the water's weight and F the force the water exerts on the base, what is G − F, in N? (dwater = 1 g/cm³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Der schmale untere Teil des Gefäßes hat {A1} cm² Bodenfläche und {h1} cm Höhe, der breite obere Teil {A2} cm² Querschnitt und {h2} cm Höhe. Es ist randvoll mit Wasser. G ist das Gewicht des Wassers, F die Kraft des Wassers auf den Boden. Wie groß ist G − F, in N? (dWasser = 1 g/cm³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Su hacmi {A1}·{h1} + {A2}·{h2} = {=A1*h1+A2*h2} cm³, ağırlığı G = {=(A1*h1+A2*h2)/100} N.", "Water volume {A1}·{h1} + {A2}·{h2} = {=A1*h1+A2*h2} cm³, weight G = {=(A1*h1+A2*h2)/100} N.", "Wasservolumen {A1}·{h1} + {A2}·{h2} = {=A1*h1+A2*h2} cm³, Gewicht G = {=(A1*h1+A2*h2)/100} N."),
          w("Tabandaki basınç 100·{=h1+h2} Pa; F = {=100*(h1+h2)}·{=A1/10000} = {=(h1+h2)*A1/100} N.", "Pressure at the base 100·{=h1+h2} Pa; F = {=100*(h1+h2)}·{=A1/10000} = {=(h1+h2)*A1/100} N.", "Bodendruck 100·{=h1+h2} Pa; F = {=100*(h1+h2)}·{=A1/10000} = {=(h1+h2)*A1/100} N."),
          w("G − F = {=(A2-A1)*h2/100} N; bu kısmı kabın basamak yüzeyleri taşır.", "G − F = {=(A2-A1)*h2/100} N; the step surfaces carry this part.", "G − F = {=(A2-A1)*h2/100} N; diesen Teil tragen die Stufenflächen.")]),
      },
      { // k3 masanın kaba tepkisi (kap + su ağırlığı)
        vars: { mk: { values: [1, 2, 3] }, A1: { values: [100, 200] }, A2: { values: [300, 400] }, h1: { values: [10, 20] }, h2: { values: [10, 20] } },
        answer: "10 * mk + (A1 * h1 + A2 * h2) / 100",
        distractors: ["10 * mk + (h1 + h2) * A1 / 100", "(A1 * h1 + A2 * h2) / 100", "10 * mk + A2 * (h1 + h2) / 100", "mk + (A1 * h1 + A2 * h2) / 100"],
        figure: (v, f) => kademe(f, { ters: true, A1: "A₁ = " + f.n(v.A1) + " cm²", A2: "A₂ = " + f.n(v.A2) + " cm²", h1: f.n(v.h1) + " cm", h2: f.n(v.h2) + " cm", masa: FC(f, "kap: ", "vessel: ", "Gefäß: ") + f.n(v.mk) + " kg" }),
        text: X((w) => w("Kütlesi {mk} kg olan şekildeki kap yatay bir masanın üzerinde duruyor. Kabın dar alt bölmesinin taban alanı {A1} cm², yüksekliği {h1} cm; geniş üst bölmesinin kesit alanı {A2} cm², yüksekliği {h2} cm'dir. Kap ağzına kadar suyla doludur. Masanın kaba uyguladığı tepki kuvveti kaç N'dur? (dsu = 1 g/cm³, g = 10 m/s²)",
          "The {mk} kg container shown stands on a horizontal table. Its narrow lower part has a base area of {A1} cm² and a height of {h1} cm; its wide upper part has a cross-section of {A2} cm² and a height of {h2} cm. It is full of water. What support force does the table exert on the container, in N? (dwater = 1 g/cm³, g = 10 m/s²)",
          "Das Gefäß ({mk} kg) steht auf einem waagerechten Tisch. Sein schmaler unterer Teil hat {A1} cm² Bodenfläche und {h1} cm Höhe, sein breiter oberer Teil {A2} cm² Querschnitt und {h2} cm Höhe. Es ist randvoll mit Wasser. Welche Stützkraft übt der Tisch auf das Gefäß aus, in N? (dWasser = 1 g/cm³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Masa, kap ile içindeki suyun toplam ağırlığını taşır; sıvının tabana uyguladığı kuvvet burada kullanılmaz.", "The table carries the total weight of the container and the water; the liquid's force on the base is not used here.", "Der Tisch trägt das Gesamtgewicht von Gefäß und Wasser; die Bodenkraft der Flüssigkeit zählt hier nicht."),
          w("Su: {=A1*h1+A2*h2} cm³ → {=(A1*h1+A2*h2)/100} N; kap: {=10*mk} N.", "Water: {=A1*h1+A2*h2} cm³ → {=(A1*h1+A2*h2)/100} N; container: {=10*mk} N.", "Wasser: {=A1*h1+A2*h2} cm³ → {=(A1*h1+A2*h2)/100} N; Gefäß: {=10*mk} N."),
          w("N = {=10*mk} + {=(A1*h1+A2*h2)/100} = {=10*mk+(A1*h1+A2*h2)/100} N.", "N = {=10*mk} + {=(A1*h1+A2*h2)/100} = {=10*mk+(A1*h1+A2*h2)/100} N.", "N = {=10*mk} + {=(A1*h1+A2*h2)/100} = {=10*mk+(A1*h1+A2*h2)/100} N.")]),
      },
      { // k4 zeytinyağı: taban kuvvetinden dar bölmedeki yüksekliği bulma
        vars: { H: { values: [30, 40, 50] }, h1: { values: [10, 20] }, A1: { values: [200, 400] }, A2: { values: [50, 100] }, F: "0.8 * H * A1 / 100" },
        answer: "H - h1", unit: "cm",
        distractors: ["H", "0.8 * H - h1", "H + h1", "0.8 * (H - h1)"],
        figure: (v, f) => kademe(f, { cls: "liq2", A1: "A₁ = " + f.n(v.A1) + " cm²", A2: "A₂ = " + f.n(v.A2) + " cm²", h1: f.n(v.h1) + " cm", h2: "?", not: "F = " + f.n(v.F) + " N" }),
        text: X((w) => w("Şekildeki kabın geniş alt bölmesinin taban alanı {A1} cm², yüksekliği {h1} cm'dir; üstünde kesit alanı {A2} cm² olan dar bir bölme vardır. Kaba özkütlesi 0,8 g/cm³ olan zeytinyağı dolduruluyor ve yağın kap tabanına uyguladığı kuvvet {F} N ölçülüyor. Yağ dar bölmede kaç cm yüksekliğe çıkmıştır? (g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "The wide lower part of the container has a base area of {A1} cm² and a height of {h1} cm; above it is a narrow part with a cross-section of {A2} cm². Olive oil (0.8 g/cm³) is poured in and its force on the base is measured as {F} N. How high does the oil stand in the narrow part, in cm? (g = 10 m/s²; ignore atmospheric pressure.)",
          "Der breite untere Teil des Gefäßes hat {A1} cm² Bodenfläche und {h1} cm Höhe; darüber liegt ein schmaler Teil mit {A2} cm² Querschnitt. Olivenöl (0,8 g/cm³) wird eingefüllt; seine Kraft auf den Boden beträgt {F} N. Wie hoch steht das Öl im schmalen Teil, in cm? (g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Tabandaki basınç P = F/A₁ = {F}/{=A1/10000} = {=F*10000/A1} Pa.", "Pressure at the base P = F/A₁ = {F}/{=A1/10000} = {=F*10000/A1} Pa.", "Bodendruck P = F/A₁ = {F}/{=A1/10000} = {=F*10000/A1} Pa."),
          w("Toplam yağ yüksekliği h = P/(d·g) = {=F*10000/A1}/(800·10) = {=H/100} m = {H} cm.", "Total oil height h = P/(d·g) = {=F*10000/A1}/(800·10) = {=H/100} m = {H} cm.", "Gesamthöhe h = P/(d·g) = {=F*10000/A1}/(800·10) = {=H/100} m = {H} cm."),
          w("Dar bölmedeki yükseklik: {H} − {h1} = {=H-h1} cm.", "Height in the narrow part: {H} − {h1} = {=H-h1} cm.", "Höhe im schmalen Teil: {H} − {h1} = {=H-h1} cm.")]),
      },
      { // k5 basamak yüzeyine sıvının yukarı kuvveti
        vars: { A1: { values: [300, 400, 500] }, A2: { values: [100, 200] }, h1: { values: [10, 20] }, h2: { values: [20, 30, 40] } },
        where: ["h1 != h2"],
        answer: "h2 * (A1 - A2) / 100",
        distractors: ["(h1 + h2) * (A1 - A2) / 100", "h2 * A1 / 100", "h2 * (A1 + A2) / 100", "h1 * (A1 - A2) / 100"],
        figure: (v, f) => kademe(f, { A1: "A₁ = " + f.n(v.A1) + " cm²", A2: "A₂ = " + f.n(v.A2) + " cm²", h1: f.n(v.h1) + " cm", h2: f.n(v.h2) + " cm", omuz: "F = ?" }),
        text: X((w) => w("Bir mutfaktaki silindir biçimli yağ şişesinin gövdesi {h1} cm boyunda ve {A1} cm² kesitlidir; gövdenin tepesinden {h2} cm uzunluğunda ve {A2} cm² kesitli düz bir boyun yükselir. Şişe boynunun ağzına kadar suyla doldurulmuştur. Su, gövdenin boyun çevresindeki halka biçimli tavanını yukarı doğru iter. Bu tavana uygulanan toplam su kuvveti kaç N'dur? (dsu = 1 g/cm³, g = 10 m/s²; açık hava basıncını hesaba katmayınız.)",
          "A cylindrical kitchen bottle has a body {h1} cm tall with a cross-section of {A1} cm²; a straight neck {h2} cm long with a cross-section of {A2} cm² rises from the top of the body. The bottle is filled with water up to the mouth of the neck. The water pushes up on the ring-shaped ceiling of the body around the neck. What total force does the water exert on this ceiling, in N? (dwater = 1 g/cm³, g = 10 m/s²; ignore atmospheric pressure.)",
          "Eine zylindrische Küchenflasche hat einen {h1} cm hohen Körper mit {A1} cm² Querschnitt; darauf sitzt ein gerader Hals, {h2} cm lang, mit {A2} cm² Querschnitt. Die Flasche ist bis zur Halsöffnung mit Wasser gefüllt. Das Wasser drückt von unten gegen die ringförmige Decke des Körpers um den Hals. Welche Gesamtkraft übt es auf diese Decke aus, in N? (dWasser = 1 g/cm³, g = 10 m/s²; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Basamak yüzeyi serbest yüzeyden h₂ = {h2} cm derindedir: P = 1000·10·{=h2/100} = {=100*h2} Pa.", "The step surface is h₂ = {h2} cm below the free surface: P = 1000·10·{=h2/100} = {=100*h2} Pa.", "Die Stufenfläche liegt h₂ = {h2} cm unter der Oberfläche: P = 1000·10·{=h2/100} = {=100*h2} Pa."),
          w("Basamak alanı A₁ − A₂ = {=A1-A2} cm²; F = {=100*h2}·{=(A1-A2)/10000} = {=h2*(A1-A2)/100} N.", "Step area A₁ − A₂ = {=A1-A2} cm²; F = {=100*h2}·{=(A1-A2)/10000} = {=h2*(A1-A2)/100} N.", "Stufenfläche A₁ − A₂ = {=A1-A2} cm²; F = {=100*h2}·{=(A1-A2)/10000} = {=h2*(A1-A2)/100} N.")]),
      },
    ],
  });

  // ---------- Aile "basinc-u-boru-seviye" (9 | basinc | zor): U borusuna karışmayan sıvı eklenince seviye değişimi ----------
  QB.add({
    id: "fiz9-basinc-u-boru-seviye-zor", subject: "fizik", topic: "basinc", grade: 9, level: 3,
    aile: "basinc-u-boru-seviye",
    unit: "cm",
    scenarios: [
      { // k1 cıvalı boruya su: cıva sağda ne kadar yükselir
        vars: { n: { values: [1, 2, 3] }, h: "27.2 * n" },
        answer: "h / (2 * 13.6)", decimals: 1,
        distractors: ["h / 13.6", "h / (4 * 13.6)", "h * 13.6 / 100", "2 * h / 13.6"],
        figure: (v, f) => uBoru(f, { Y: FC(f, "su", "water", "Wasser"), X: FC(f, "cıva", "mercury", "Quecksilber"), h: f.n(v.h) + " cm", sag: "x = ?" }),
        text: X((w) => w("Kolları eşit kesitli, düşey, iki ucu açık bir U borusunda cıva (13,6 g/cm³) vardır ve iki koldaki seviyeler eşittir. Sol kola {h} cm yüksekliğinde su ekleniyor; su cıvayla karışmıyor. Denge kurulunca sağ koldaki cıva seviyesi ilk seviyesine göre kaç cm yükselir?",
          "A vertical U-tube with equal arms, open at both ends, contains mercury (13.6 g/cm³) at the same level in both arms. A column of water {h} cm high is added to the left arm; it does not mix with mercury. At equilibrium, by how many cm has the mercury in the right arm risen above its starting level?",
          "Ein senkrechtes, beidseitig offenes U-Rohr mit gleich weiten Schenkeln enthält Quecksilber (13,6 g/cm³) mit gleichem Stand in beiden Schenkeln. In den linken Schenkel kommt eine {h} cm hohe Wassersäule, die sich nicht mit Quecksilber mischt. Um wie viel cm steigt das Quecksilber im rechten Schenkel gegenüber dem Anfangsstand?")),
        steps: X((w) => [
          w("Sol koldaki cıva x kadar iner, sağdaki x kadar çıkar; iki cıva yüzeyi arasındaki fark 2x olur.", "The mercury falls x in the left arm and rises x in the right, so the mercury levels differ by 2x.", "Links sinkt das Quecksilber um x, rechts steigt es um x; der Höhenunterschied ist 2x."),
          w("Sol cıva yüzeyi hizasında basınçlar eşit: 1·{h} = 13,6·2x.", "Equal pressures at the left mercury surface level: 1·{h} = 13.6·2x.", "Gleicher Druck in Höhe der linken Quecksilberoberfläche: 1·{h} = 13,6·2x."),
          w("x = {h}/27,2 = {=h/27.2:1} cm.", "x = {h}/27.2 = {=h/27.2:1} cm.", "x = {h}/27,2 = {=h/27.2:1} cm.")]),
      },
      { // k2 sulu boruya yağ: serbest yüzeyler arası fark
        vars: { h: { values: [10, 15, 20, 25] } },
        answer: "h * (1 - 0.8)", decimals: 1,
        distractors: ["0.8 * h", "0.4 * h", "h / 2", "0.1 * h"],
        figure: (v, f) => uBoru(f, { clsX: "liq", Y: FC(f, "yağ", "oil", "Öl"), X: FC(f, "su", "water", "Wasser"), h: f.n(v.h) + " cm", fark: "?" }),
        text: X((w) => w("Kolları eşit kesitli, düşey, iki ucu açık bir U borusunda su vardır. Sol kola, suyla karışmayan ve özkütlesi 0,8 g/cm³ olan {h} cm yüksekliğinde zeytinyağı ekleniyor. Denge kurulunca sol koldaki yağın üst yüzeyi, sağ koldaki su yüzeyinden kaç cm yukarıda olur?",
          "A vertical U-tube with equal arms, open at both ends, contains water. A {h} cm column of olive oil (0.8 g/cm³), which does not mix with water, is added to the left arm. At equilibrium, how many cm above the water surface in the right arm is the top of the oil in the left arm?",
          "Ein senkrechtes, beidseitig offenes U-Rohr mit gleich weiten Schenkeln enthält Wasser. In den linken Schenkel kommt eine {h} cm hohe Olivenölsäule (0,8 g/cm³), die sich nicht mit Wasser mischt. Wie viele cm liegt im Gleichgewicht die Öloberfläche links über der Wasseroberfläche rechts?")),
        steps: X((w) => [
          w("Yağ–su sınırı hizasında basınçlar eşit: 0,8·{h} = 1·Δh ⇒ sağdaki su bu hizadan Δh = {=0.8*h:1} cm yukarıdadır.", "Equal pressures at the oil–water boundary: 0.8·{h} = 1·Δh ⇒ the right water surface is Δh = {=0.8*h:1} cm above it.", "Gleicher Druck an der Öl-Wasser-Grenze: 0,8·{h} = 1·Δh ⇒ das Wasser rechts steht Δh = {=0.8*h:1} cm darüber."),
          w("Yağın üst yüzeyi bu hizadan {h} cm yukarıdadır; fark {h} − {=0.8*h:1} = {=0.2*h:1} cm.", "The oil top is {h} cm above that level; the difference is {h} − {=0.8*h:1} = {=0.2*h:1} cm.", "Die Öloberfläche liegt {h} cm darüber; Unterschied {h} − {=0.8*h:1} = {=0.2*h:1} cm.")]),
      },
      { // k3 kesitleri farklı kollar: sağdaki su ne kadar yükselir
        vars: { h: { values: [15, 30, 45] }, k: { values: [2, 3] }, A: { values: [2, 4] } },
        answer: "0.8 * h / (k + 1)", decimals: 1,
        distractors: ["0.8 * h / 2", "0.8 * h * k / (k + 1)", "0.8 * h / k", "h / (k + 1)"],
        figure: (v, f) => uBoru(f, { genis: true, clsX: "liq", Y: FC(f, "yağ", "oil", "Öl"), X: FC(f, "su", "water", "Wasser"), h: f.n(v.h) + " cm", sag: "?", alan: [f.n(v.A) + " cm²", f.n(v.k * v.A) + " cm²"] }),
        text: X((w) => w("Düşey, iki ucu açık bir U borusunun sol kolunun kesit alanı {A} cm², sağ kolununki {=k*A} cm²'dir. Boruda su vardır ve iki koldaki seviyeler eşittir. Sol kola, suyla karışmayan ve özkütlesi 0,8 g/cm³ olan {h} cm yüksekliğinde yağ ekleniyor. Denge kurulunca sağ koldaki su seviyesi ilk seviyesine göre kaç cm yükselir?",
          "In a vertical U-tube open at both ends, the left arm's cross-section is {A} cm² and the right arm's {=k*A} cm². The tube contains water at equal levels. A {h} cm column of oil (0.8 g/cm³), which does not mix with water, is added to the left arm. At equilibrium, by how many cm has the water in the right arm risen above its starting level?",
          "Bei einem senkrechten, beidseitig offenen U-Rohr hat der linke Schenkel {A} cm² Querschnitt, der rechte {=k*A} cm². Es enthält Wasser mit gleichem Stand. In den linken Schenkel kommt eine {h} cm hohe Ölsäule (0,8 g/cm³), die sich nicht mit Wasser mischt. Um wie viel cm steigt das Wasser im rechten Schenkel gegenüber dem Anfangsstand?")),
        steps: X((w) => [
          w("Soldaki su y kadar inerse, yer değiştiren hacim sağa geçer: {A}·y = {=k*A}·z ⇒ y = {k}z.", "If the left water falls by y, the displaced volume moves right: {A}·y = {=k*A}·z ⇒ y = {k}z.", "Sinkt das Wasser links um y, wandert das Volumen nach rechts: {A}·y = {=k*A}·z ⇒ y = {k}z."),
          w("Sınır hizasında basınçlar eşit: 0,8·{h} = 1·(y + z) = {=k+1}z.", "Equal pressures at the boundary level: 0.8·{h} = 1·(y + z) = {=k+1}z.", "Gleicher Druck an der Grenzfläche: 0,8·{h} = 1·(y + z) = {=k+1}z."),
          w("z = {=0.8*h:1}/{=k+1} = {=0.8*h/(k+1):1} cm.", "z = {=0.8*h:1}/{=k+1} = {=0.8*h/(k+1):1} cm.", "z = {=0.8*h:1}/{=k+1} = {=0.8*h/(k+1):1} cm.")]),
      },
      { // k4 eklenen sıvının özkütlesi (yükselme ölçülüyor)
        vars: { d: { values: [0.6, 0.7, 0.8, 0.9] }, h: { values: [20, 30, 40] }, x: "d * h / 2" },
        answer: "2 * x / h", unit: "g/cm³", decimals: 1,
        distractors: ["x / h", "4 * x / h", "h / (2 * x)", "1 - x / h"],
        figure: (v, f) => uBoru(f, { clsX: "liq", Y: "d = ?", X: FC(f, "su", "water", "Wasser"), h: f.n(v.h) + " cm", sag: "x = " + f.n(v.x) + " cm" }),
        text: X((w) => w("Kolları eşit kesitli, düşey, iki ucu açık bir U borusunda su vardır. Sol kola suyla karışmayan bir sıvıdan {h} cm yüksekliğinde sütun ekleniyor. Denge kurulunca sağ koldaki su seviyesinin ilk seviyesine göre {x} cm yükseldiği görülüyor. Eklenen sıvının özkütlesi kaç g/cm³'tür?",
          "A vertical U-tube with equal arms, open at both ends, contains water. A {h} cm column of a liquid that does not mix with water is added to the left arm. At equilibrium the water in the right arm has risen {x} cm above its starting level. What is the density of the added liquid, in g/cm³?",
          "Ein senkrechtes, beidseitig offenes U-Rohr mit gleich weiten Schenkeln enthält Wasser. In den linken Schenkel kommt eine {h} cm hohe Säule einer nicht mischbaren Flüssigkeit. Im Gleichgewicht ist das Wasser rechts um {x} cm gestiegen. Welche Dichte hat die zugegebene Flüssigkeit, in g/cm³?")),
        steps: X((w) => [
          w("Kollar eşit olduğundan soldaki su da {x} cm iner; su yüzeyleri arası fark 2·{x} = {=2*x} cm.", "With equal arms the left water falls {x} cm too; the water levels differ by 2·{x} = {=2*x} cm.", "Bei gleichen Schenkeln sinkt das Wasser links ebenfalls um {x} cm; Unterschied 2·{x} = {=2*x} cm."),
          w("d·{h} = 1·{=2*x} ⇒ d = {=2*x/h:1} g/cm³.", "d·{h} = 1·{=2*x} ⇒ d = {=2*x/h:1} g/cm³.", "d·{h} = 1·{=2*x} ⇒ d = {=2*x/h:1} g/cm³.")]),
      },
      { // k5 boru tabanındaki basınç artışı (Pa)
        vars: { h: { values: [10, 20, 30, 40] } },
        answer: "800 * 10 * (h / 100) / 2", unit: "Pa",
        distractors: ["800 * 10 * (h / 100)", "1200 * 10 * (h / 100) / 2", "800 * 10 * (h / 100) / 4", "800 * 10 * h / 2"],
        figure: (v, f) => uBoru(f, { clsX: "liq", Y: FC(f, "yağ", "oil", "Öl"), X: FC(f, "tuzlu su", "salt water", "Salzwasser"), h: f.n(v.h) + " cm", taban: "ΔP = ?" }),
        text: X((w) => w("Kolları eşit kesitli, düşey, iki ucu açık bir U borusunda özkütlesi 1,2 g/cm³ olan tuzlu su vardır. Sol kola, tuzlu suyla karışmayan ve özkütlesi 0,8 g/cm³ olan {h} cm yüksekliğinde yağ ekleniyor. Denge kurulunca borunun en alt noktasındaki sıvı basıncı kaç Pa artar? (g = 10 m/s²)",
          "A vertical U-tube with equal arms, open at both ends, contains salt water (1.2 g/cm³). A {h} cm column of oil (0.8 g/cm³), which does not mix with salt water, is added to the left arm. At equilibrium, by how many Pa has the liquid pressure at the lowest point of the tube increased? (g = 10 m/s²)",
          "Ein senkrechtes, beidseitig offenes U-Rohr mit gleich weiten Schenkeln enthält Salzwasser (1,2 g/cm³). In den linken Schenkel kommt eine {h} cm hohe Ölsäule (0,8 g/cm³), die sich nicht mit Salzwasser mischt. Um wie viel Pa steigt im Gleichgewicht der Flüssigkeitsdruck am tiefsten Punkt des Rohres? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Tuzlu su sağda x kadar yükselir: 0,8·{h} = 1,2·2x ⇒ x = {=0.8*h/2.4:2} cm.", "The salt water rises x on the right: 0.8·{h} = 1.2·2x ⇒ x = {=0.8*h/2.4:2} cm.", "Das Salzwasser steigt rechts um x: 0,8·{h} = 1,2·2x ⇒ x = {=0.8*h/2.4:2} cm."),
          w("En alt noktadaki basıncı sağ koldaki sütun belirler: ΔP = 1200·10·x = 800·10·{=h/100}/2 = {=40*h} Pa.", "The right column sets the pressure at the lowest point: ΔP = 1200·10·x = 800·10·{=h/100}/2 = {=40*h} Pa.", "Die rechte Säule bestimmt den Druck am tiefsten Punkt: ΔP = 1200·10·x = 800·10·{=h/100}/2 = {=40*h} Pa.")]),
      },
    ],
  });

  // ---------- Aile "basinc-birlesik-musluk" (9 | basinc | zor): musluk açılınca birleşik kaplarda ortak seviye ----------
  QB.add({
    id: "fiz9-basinc-birlesik-musluk-zor", subject: "fizik", topic: "basinc", grade: 9, level: 3,
    aile: "basinc-birlesik-musluk",
    unit: "cm",
    scenarios: [
      { // k1 ortak seviye
        vars: { A1: { values: [100, 200] }, A2: { values: [100, 300] }, h1: { values: [40, 60] }, h2: { values: [10, 20] } },
        where: ["A1 != A2", E1("(A1 * h1 + A2 * h2) / (A1 + A2)")],
        answer: "(A1 * h1 + A2 * h2) / (A1 + A2)", decimals: 1,
        distractors: ["(h1 + h2) / 2", "(A1 * h2 + A2 * h1) / (A1 + A2)", "(h1 - h2) / 2", "(A1 * h1 + A2 * h2) / (2 * A1)"],
        figure: (v, f) => birlesik(f, { wK: v.A1 >= v.A2 ? 80 : 60, wL: v.A2 > v.A1 ? 80 : 60, yL: 180 - 120 * v.h2 / v.h1, AK: f.n(v.A1) + " cm²", AL: f.n(v.A2) + " cm²", hK: f.n(v.h1) + " cm", hL: f.n(v.h2) + " cm", not: "h = ?" }),
        text: X((w) => w("Tabanları aynı yatay düzlemde bulunan, dik kenarlı K ve L kapları, tabanlarından kapalı bir musluklu ince boruyla birbirine bağlıdır. K'nin taban alanı {A1} cm² ve içindeki su yüksekliği {h1} cm; L'nin taban alanı {A2} cm² ve içindeki su yüksekliği {h2} cm'dir. Musluk açılıp denge kurulduğunda kaplardaki su yüksekliği kaç cm olur? (Borudaki su hacmi önemsiz)",
          "Straight-sided vessels K and L, whose bases lie in the same horizontal plane, are joined at their bases by a thin pipe with a closed valve. K has a base area of {A1} cm² with water {h1} cm deep; L has a base area of {A2} cm² with water {h2} cm deep. When the valve is opened and equilibrium is reached, what is the water depth in the vessels, in cm? (Ignore the water in the pipe.)",
          "Die Gefäße K und L mit senkrechten Wänden stehen auf derselben waagerechten Ebene und sind am Boden durch ein dünnes Rohr mit geschlossenem Hahn verbunden. K: {A1} cm² Bodenfläche, Wasser {h1} cm hoch; L: {A2} cm² Bodenfläche, Wasser {h2} cm hoch. Welche Wasserhöhe stellt sich nach dem Öffnen des Hahns ein, in cm? (Wasser im Rohr vernachlässigbar)")),
        steps: X((w) => [
          w("Musluk açılınca su, seviyeler eşitlenene kadar akar; toplam hacim korunur: {A1}·{h1} + {A2}·{h2} = {=A1*h1+A2*h2} cm³.", "Water flows until the levels are equal; total volume is conserved: {A1}·{h1} + {A2}·{h2} = {=A1*h1+A2*h2} cm³.", "Wasser fließt, bis die Spiegel gleich sind; das Gesamtvolumen bleibt: {A1}·{h1} + {A2}·{h2} = {=A1*h1+A2*h2} cm³."),
          w("h = {=A1*h1+A2*h2}/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):1} cm.", "h = {=A1*h1+A2*h2}/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):1} cm.", "h = {=A1*h1+A2*h2}/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):1} cm.")]),
      },
      { // k2 K'nin tabanındaki basınç azalması (Pa)
        vars: { A1: { values: [200, 300] }, A2: { values: [100, 200] }, h1: { values: [50, 80] }, h2: { values: [20, 30] } },
        where: ["A1 != A2", E1("100 * (h1 - (A1 * h1 + A2 * h2) / (A1 + A2))")],
        answer: "100 * (h1 - (A1 * h1 + A2 * h2) / (A1 + A2))", unit: "Pa", decimals: 1,
        distractors: ["100 * (h1 - h2)", "100 * (h1 - h2) / 2", "100 * (A1 * h1 + A2 * h2) / (A1 + A2)", "1000 * (h1 - (A1 * h1 + A2 * h2) / (A1 + A2))"],
        figure: (v, f) => birlesik(f, { wK: v.A1 > v.A2 ? 80 : 60, wL: 60, yL: 180 - 120 * v.h2 / v.h1, AK: f.n(v.A1) + " cm²", AL: f.n(v.A2) + " cm²", hK: f.n(v.h1) + " cm", hL: f.n(v.h2) + " cm", not: FC(f, "K tabanı: ΔP = ?", "base of K: ΔP = ?", "Boden K: ΔP = ?") }),
        text: X((w) => w("Bir bahçedeki iki su deposu K ve L aynı zemin üzerinde durmakta ve tabanlarından kapalı bir musluklu boruyla birbirine bağlıdır. K'nin taban alanı {A1} cm², su yüksekliği {h1} cm; L'nin taban alanı {A2} cm², su yüksekliği {h2} cm'dir. Musluk açılıp denge kurulunca suyun K'nin tabanına uyguladığı basınç kaç Pa azalır? (dsu = 1 g/cm³, g = 10 m/s²; borudaki su hacmi önemsiz)",
          "Two water tanks K and L in a garden stand on the same ground and are joined at their bases by a pipe with a closed valve. K: base area {A1} cm², water depth {h1} cm; L: base area {A2} cm², water depth {h2} cm. When the valve is opened and equilibrium is reached, by how many Pa does the water pressure on K's base decrease? (dwater = 1 g/cm³, g = 10 m/s²; ignore the water in the pipe.)",
          "Zwei Wassertanks K und L stehen im Garten auf demselben Boden und sind unten durch ein Rohr mit geschlossenem Hahn verbunden. K: {A1} cm² Bodenfläche, {h1} cm Wasser; L: {A2} cm² Bodenfläche, {h2} cm Wasser. Um wie viel Pa sinkt nach dem Öffnen des Hahns der Wasserdruck auf den Boden von K? (dWasser = 1 g/cm³, g = 10 m/s²; Wasser im Rohr vernachlässigbar)")),
        steps: X((w) => [
          w("Ortak yükseklik h = ({A1}·{h1} + {A2}·{h2})/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):2} cm.", "Common depth h = ({A1}·{h1} + {A2}·{h2})/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):2} cm.", "Gemeinsame Höhe h = ({A1}·{h1} + {A2}·{h2})/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):2} cm."),
          w("K'deki su {=h1-(A1*h1+A2*h2)/(A1+A2):2} cm iner; ΔP = 1000·10·Δh = {=100*(h1-(A1*h1+A2*h2)/(A1+A2)):1} Pa.", "The water in K falls {=h1-(A1*h1+A2*h2)/(A1+A2):2} cm; ΔP = 1000·10·Δh = {=100*(h1-(A1*h1+A2*h2)/(A1+A2)):1} Pa.", "Das Wasser in K sinkt um {=h1-(A1*h1+A2*h2)/(A1+A2):2} cm; ΔP = 1000·10·Δh = {=100*(h1-(A1*h1+A2*h2)/(A1+A2)):1} Pa.")]),
      },
      { // k3 K'den L'ye geçen su hacmi (L)
        vars: { A1: { values: [2000, 3000] }, A2: { values: [1000, 2000, 3000] }, h1: { values: [60, 90] }, h2: { values: [20, 30] } },
        where: ["A1 != A2", E1("A1 * (h1 - (A1 * h1 + A2 * h2) / (A1 + A2)) / 1000")],
        answer: "A1 * (h1 - (A1 * h1 + A2 * h2) / (A1 + A2)) / 1000", unit: "L", decimals: 1,
        distractors: ["A1 * (h1 - h2) / 2000", "A2 * (h1 - h2) / 1000", "A1 * h1 / 1000", "(A1 + A2) * (h1 - h2) / 2000"],
        figure: (v, f) => birlesik(f, { wK: v.A1 >= v.A2 ? 80 : 60, wL: v.A2 > v.A1 ? 80 : 60, yL: 180 - 120 * v.h2 / v.h1, AK: f.n(v.A1) + " cm²", AL: f.n(v.A2) + " cm²", hK: f.n(v.h1) + " cm", hL: f.n(v.h2) + " cm", not: FC(f, "K → L: V = ?", "K → L: V = ?", "K → L: V = ?") }),
        text: X((w) => w("Bir çiftlikteki iki sulama tankı K ve L aynı zemindedir ve tabanlarından kapalı bir musluklu boruyla bağlıdır. K'nin taban alanı {A1} cm², su yüksekliği {h1} cm; L'nin taban alanı {A2} cm², su yüksekliği {h2} cm'dir. Musluk açılıp denge kurulana kadar K'den L'ye kaç litre su geçer? (Borudaki su hacmi önemsiz; 1 L = 1000 cm³)",
          "Two irrigation tanks K and L on a farm stand on the same ground and are joined at their bases by a pipe with a closed valve. K: base area {A1} cm², water depth {h1} cm; L: base area {A2} cm², water depth {h2} cm. How many litres of water flow from K to L after the valve is opened, until equilibrium? (Ignore the water in the pipe; 1 L = 1000 cm³.)",
          "Zwei Bewässerungstanks K und L stehen auf demselben Boden und sind unten durch ein Rohr mit geschlossenem Hahn verbunden. K: {A1} cm² Bodenfläche, {h1} cm Wasser; L: {A2} cm² Bodenfläche, {h2} cm Wasser. Wie viele Liter fließen nach dem Öffnen bis zum Gleichgewicht von K nach L? (Wasser im Rohr vernachlässigbar; 1 L = 1000 cm³)")),
        steps: X((w) => [
          w("Ortak yükseklik h = ({A1}·{h1} + {A2}·{h2})/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):2} cm.", "Common depth h = ({A1}·{h1} + {A2}·{h2})/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):2} cm.", "Gemeinsame Höhe h = ({A1}·{h1} + {A2}·{h2})/({A1} + {A2}) = {=(A1*h1+A2*h2)/(A1+A2):2} cm."),
          w("K'den çıkan hacim: {A1}·({h1} − h) = {=A1*(h1-(A1*h1+A2*h2)/(A1+A2)):0} cm³ = {=A1*(h1-(A1*h1+A2*h2)/(A1+A2))/1000:1} L.", "Volume leaving K: {A1}·({h1} − h) = {=A1*(h1-(A1*h1+A2*h2)/(A1+A2)):0} cm³ = {=A1*(h1-(A1*h1+A2*h2)/(A1+A2))/1000:1} L.", "Aus K fließt: {A1}·({h1} − h) = {=A1*(h1-(A1*h1+A2*h2)/(A1+A2)):0} cm³ = {=A1*(h1-(A1*h1+A2*h2)/(A1+A2))/1000:1} L.")]),
      },
      { // k4 boş L'ye akış: L tabanındaki son basınç (Pa)
        vars: { h1: { values: [30, 60, 90] }, n: { values: [1, 2] }, A1: { values: [100, 150] } },
        answer: "100 * h1 / (1 + n)", unit: "Pa",
        distractors: ["100 * h1", "100 * h1 / n", "100 * h1 * n / (1 + n)", "1000 * h1 / (1 + n)"],
        figure: (v, f) => birlesik(f, { wK: 60, wL: v.n === 2 ? 90 : 60, yL: 180, AK: f.n(v.A1) + " cm²", AL: f.n(v.n * v.A1) + " cm²", hK: f.n(v.h1) + " cm", hL: FC(f, "boş", "empty", "leer"), not: FC(f, "L tabanı: P = ?", "base of L: P = ?", "Boden L: P = ?") }),
        text: X((w) => w("Taban alanı {A1} cm² olan K kabında {h1} cm yüksekliğinde su vardır. K, aynı zemindeki boş L kabına tabanından kapalı bir musluklu boruyla bağlıdır; L'nin taban alanı {=n*A1} cm²'dir. Musluk açılıp denge kurulunca suyun L'nin tabanına uyguladığı basınç kaç Pa olur? (dsu = 1 g/cm³, g = 10 m/s²; açık hava basıncını ve borudaki suyu hesaba katmayınız.)",
          "Vessel K (base area {A1} cm²) holds water {h1} cm deep. It is joined at its base, through a pipe with a closed valve, to the empty vessel L on the same ground; L's base area is {=n*A1} cm². When the valve is opened and equilibrium is reached, what pressure does the water exert on L's base, in Pa? (dwater = 1 g/cm³, g = 10 m/s²; ignore atmospheric pressure and the water in the pipe.)",
          "Gefäß K ({A1} cm² Bodenfläche) enthält {h1} cm hoch Wasser. Es ist unten über ein Rohr mit geschlossenem Hahn mit dem leeren Gefäß L auf demselben Boden verbunden; L hat {=n*A1} cm² Bodenfläche. Welchen Druck übt das Wasser nach dem Öffnen im Gleichgewicht auf den Boden von L aus, in Pa? (dWasser = 1 g/cm³, g = 10 m/s²; Luftdruck und Wasser im Rohr nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Su iki kaba yayılır: h = {A1}·{h1}/({A1} + {=n*A1}) = {=h1/(1+n)} cm.", "The water spreads into both vessels: h = {A1}·{h1}/({A1} + {=n*A1}) = {=h1/(1+n)} cm.", "Das Wasser verteilt sich: h = {A1}·{h1}/({A1} + {=n*A1}) = {=h1/(1+n)} cm."),
          w("P = 1000·10·{=h1/(1+n)/100} = {=100*h1/(1+n)} Pa.", "P = 1000·10·{=h1/(1+n)/100} = {=100*h1/(1+n)} Pa.", "P = 1000·10·{=h1/(1+n)/100} = {=100*h1/(1+n)} Pa.")]),
      },
      { // k5 L'nin tabanı yüksekte: K'deki son su yüksekliği
        vars: { A1: { values: [100, 200] }, A2: { values: [100, 200] }, h1: { values: [60, 80] }, h2: { values: [10, 20] }, d: { values: [10, 20] } },
        where: ["A1 != A2", "h1 > h2 + d + 10", E1("(A1 * h1 + A2 * (h2 + d)) / (A1 + A2)")],
        answer: "(A1 * h1 + A2 * (h2 + d)) / (A1 + A2)", decimals: 1,
        distractors: ["(A1 * h1 + A2 * h2) / (A1 + A2)", "(A1 * h1 + A2 * (h2 + d)) / (A1 + A2) - d", "(h1 + h2 + d) / 2", "(A1 * h1 + A2 * (h2 - d)) / (A1 + A2)"],
        figure: (v, f) => birlesik(f, { yuksek: true, wK: v.A1 >= v.A2 ? 80 : 60, wL: v.A2 > v.A1 ? 80 : 60, yL: 150 - 120 * v.h2 / v.h1, AK: f.n(v.A1) + " cm²", AL: f.n(v.A2) + " cm²", hK: f.n(v.h1) + " cm", hL: f.n(v.h2) + " cm", d: f.n(v.d) + " cm", not: FC(f, "K'de: h = ?", "in K: h = ?", "in K: h = ?") }),
        text: X((w) => w("Dik kenarlı L kabının tabanı, dik kenarlı K kabının tabanından {d} cm yüksektedir; iki kabın tabanları kapalı bir musluklu boruyla bağlıdır. K'nin taban alanı {A1} cm² ve su yüksekliği {h1} cm; L'nin taban alanı {A2} cm² ve su yüksekliği {h2} cm'dir. Musluk açılıp denge kurulunca K'deki su yüksekliği kaç cm olur? (Borudaki su hacmi önemsiz)",
          "The base of straight-sided vessel L is {d} cm higher than the base of straight-sided vessel K; their bases are joined by a pipe with a closed valve. K: base area {A1} cm², water depth {h1} cm; L: base area {A2} cm², water depth {h2} cm. When the valve is opened and equilibrium is reached, what is the water depth in K, in cm? (Ignore the water in the pipe.)",
          "Der Boden des Gefäßes L liegt {d} cm höher als der Boden von Gefäß K (beide mit senkrechten Wänden); die Böden sind über ein Rohr mit geschlossenem Hahn verbunden. K: {A1} cm² Bodenfläche, {h1} cm Wasser; L: {A2} cm² Bodenfläche, {h2} cm Wasser. Wie hoch steht das Wasser in K nach dem Öffnen im Gleichgewicht, in cm? (Wasser im Rohr vernachlässigbar)")),
        steps: X((w) => [
          w("Dengede serbest yüzeyler aynı yatay düzlemdedir: K'de h ise L'de h − {d} olur.", "At equilibrium the free surfaces are level: depth h in K means h − {d} in L.", "Im Gleichgewicht liegen die Oberflächen gleich hoch: Höhe h in K bedeutet h − {d} in L."),
          w("Hacim korunur: {A1}·{h1} + {A2}·{h2} = {A1}·h + {A2}·(h − {d}).", "Volume is conserved: {A1}·{h1} + {A2}·{h2} = {A1}·h + {A2}·(h − {d}).", "Volumenerhaltung: {A1}·{h1} + {A2}·{h2} = {A1}·h + {A2}·(h − {d})."),
          w("h = ({=A1*h1} + {=A2*(h2+d)})/{=A1+A2} = {=(A1*h1+A2*(h2+d))/(A1+A2):1} cm.", "h = ({=A1*h1} + {=A2*(h2+d)})/{=A1+A2} = {=(A1*h1+A2*(h2+d))/(A1+A2):1} cm.", "h = ({=A1*h1} + {=A2*(h2+d)})/{=A1+A2} = {=(A1*h1+A2*(h2+d))/(A1+A2):1} cm.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
