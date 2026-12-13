// FİZİK · kaldırma kuvveti (Maarif 9, kolay) — aile-31 (#48): cisim batar mı yüzer mi (kaldırma kuvveti), kısmen batan cisme
// etki eden kaldırma kuvveti ve yüzen cismin tam batmadan taşıyabileceği ek yük.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile31.js) yeniden hesaplar. g = 10 N/kg; su 1 g/cm³.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isI = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // kapta sıvı + cisim: durum "yuzer" (yüzeyde, fr: batık oran) | "batan" (dipte); et: sağdaki yazılar; ek: üstte "?" yük kutusu
  const kapFig = (f, o) => {
    const s = f.svg(360, 180), x = 40, y = 24, w = 130, h = 120, lh = 84, surf = y + h - lh, bh = o.bh || 40, bw = o.bw || 56, cx = x + w / 2, fr = o.fr ?? 0.6;
    s.add(f.kapSivi(x, y, w, h, lh, { kind: "akvaryum", cls: o.cls || "liq" }));
    if (o.durum === "batan") s.add(f.cisimSekli(cx, y + h - bh / 2 - 1, bw, bh, o.kind || "tas"));
    else s.add(f.cisimSekli(cx, surf - bh * (1 - fr) + bh / 2, bw, bh, o.kind || "tahta"));
    if (o.ek) s.add(f.rect(cx - 16, surf - bh * (1 - fr) - 24, 32, 20, "ghost"), f.text(cx, surf - bh * (1 - fr) - 14, "?", { cls: "b" }));
    (o.et || []).forEach((t, i) => s.add(f.text(196, 50 + i * 24, t, { a: "start", halo: true })));
    s.add(f.text(x + w / 2, 168, o.ad || "", { cls: "mut", halo: true }));
    return s;
  };

  // ---------- 1) fiz9-kaldirma-batar-yuzer-karar-kolay: önce batar mı yüzer mi, sonra kaldırma kuvveti ----------
  QB.add({
    id: "fiz9-kaldirma-batar-yuzer-karar-kolay", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
    aile: "kaldirma-karar", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], decimals: 2, unit: "N",
    scenarios: [
      { // k1 mantar tıpa suda yüzer: F = ağırlık
        vars: { m: { values: [10, 12, 15, 20] }, V: { values: [50, 60, 80] } },
        where: ["m < 0.4 * V"],
        answer: "m / 100", distractors: ["V / 100", "m", "m / 1000", "m / 10", "(V - m) / 100"],
        figure: (v, f) => kapFig(f, { durum: "yuzer", fr: 0.3, kind: "mantar", bw: 40, et: ["m = " + f.n(v.m) + " g", "V = " + f.n(v.V) + " cm³"], ad: FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)") }),
        text: X((w) => w("Kütlesi {m} g ve hacmi {V} cm³ olan bir mantar tıpa, özkütlesi 1 g/cm³ olan suya bırakılıyor. Tıpa dengeye geldiğinde ona etki eden kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "A cork of mass {m} g and volume {V} cm³ is released in water of density 1 g/cm³. What is the buoyant force on the cork once it is in equilibrium, in N? (g = 10 N/kg)",
          "Ein Korken der Masse {m} g und des Volumens {V} cm³ wird in Wasser der Dichte 1 g/cm³ losgelassen. Wie groß ist die Auftriebskraft auf den Korken im Gleichgewicht in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Tıpanın özkütlesi {m}/{V} = {=m/V:2} g/cm³ < 1 g/cm³ olduğundan tıpa yüzer; yüzen cisimde kaldırma kuvveti ağırlığa eşittir.", "The cork's density is {m}/{V} = {=m/V:2} g/cm³ < 1 g/cm³, so it floats; for a floating body the buoyant force equals its weight.", "Die Dichte des Korkens ist {m}/{V} = {=m/V:2} g/cm³ < 1 g/cm³, er schwimmt; bei einem schwimmenden Körper ist die Auftriebskraft gleich seiner Gewichtskraft."),
          w("F<sub>k</sub> = G = m·g = {=m/1000:3} · 10 = {=m/100:2} N.", "F<sub>b</sub> = G = m·g = {=m/1000:3} · 10 = {=m/100:2} N.", "F<sub>A</sub> = G = m·g = {=m/1000:3} · 10 = {=m/100:2} N.")]),
      },
      { // k2 demir bilye suda batar: F = ρ_sıvı·V·g
        vars: { V: { values: [10, 20, 50, 100] } },
        answer: "V / 100", distractors: ["7.8 * V / 100", "V", "V / 1000", "V / 10", "(7.8 - 1) * V / 100"],
        figure: (v, f) => kapFig(f, { durum: "batan", kind: "kure", bw: 30, bh: 30, et: ["V = " + f.n(v.V) + " cm³", FC(f, "demir: 7,8 g/cm³", "iron: 7.8 g/cm³", "Eisen: 7,8 g/cm³")], ad: FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)") }),
        text: X((w) => w("Hacmi {V} cm³ olan, özkütlesi 7,8 g/cm³ olan bir demir bilye özkütlesi 1 g/cm³ olan suya bırakılıyor. Bilye dibe ulaştığında ona etki eden kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "An iron ball of volume {V} cm³ and density 7.8 g/cm³ is released in water of density 1 g/cm³. What is the buoyant force on the ball when it has reached the bottom, in N? (g = 10 N/kg)",
          "Eine Eisenkugel mit {V} cm³ Volumen und der Dichte 7,8 g/cm³ wird in Wasser der Dichte 1 g/cm³ losgelassen. Wie groß ist die Auftriebskraft auf die Kugel am Boden in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Demirin özkütlesi 7,8 g/cm³ > 1 g/cm³ olduğundan bilye batar; tamamen suyun içindedir ve yer değiştiren su hacmi {V} cm³'tür.", "The density of iron (7.8 g/cm³) is greater than 1 g/cm³, so the ball sinks; it is completely submerged and displaces {V} cm³ of water.", "Die Dichte von Eisen (7,8 g/cm³) ist größer als 1 g/cm³, die Kugel sinkt; sie ist ganz eingetaucht und verdrängt {V} cm³ Wasser."),
          w("F<sub>k</sub> = ρ<sub>su</sub>·V·g = 1000 · {=V/1000000:6} · 10 = {=V/100:2} N.", "F<sub>b</sub> = ρ<sub>water</sub>·V·g = 1000 · {=V/1000000:6} · 10 = {=V/100:2} N.", "F<sub>A</sub> = ρ<sub>Wasser</sub>·V·g = 1000 · {=V/1000000:6} · 10 = {=V/100:2} N.")]),
      },
      { // k3 buz parçası alkolde batar
        vars: { V: { values: [100, 200, 250, 500] } },
        answer: "0.008 * V", distractors: ["0.009 * V", "0.01 * V", "0.8 * V", "0.0009 * V"],
        figure: (v, f) => kapFig(f, { durum: "batan", kind: "buz", cls: "liq2", bw: 46, bh: 38, et: ["V = " + f.n(v.V) + " cm³", FC(f, "buz: 0,9 g/cm³", "ice: 0.9 g/cm³", "Eis: 0,9 g/cm³")], ad: FC(f, "alkol (0,8 g/cm³)", "alcohol (0.8 g/cm³)", "Alkohol (0,8 g/cm³)") }),
        text: X((w) => w("Hacmi {V} cm³ olan bir buz parçası (özkütlesi 0,9 g/cm³), özkütlesi 0,8 g/cm³ olan alkole bırakılıyor ve dengeye geliyor. Buz parçasına etki eden kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "An ice cube of volume {V} cm³ (density 0.9 g/cm³) is placed in alcohol of density 0.8 g/cm³ and comes to rest. What is the buoyant force on the ice, in N? (g = 10 N/kg)",
          "Ein Eiswürfel mit {V} cm³ Volumen (Dichte 0,9 g/cm³) wird in Alkohol der Dichte 0,8 g/cm³ gelegt und kommt zur Ruhe. Wie groß ist die Auftriebskraft auf das Eis in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Buzun özkütlesi (0,9) alkolünkinden (0,8) büyük olduğundan buz batar ve tamamen alkolün içinde kalır.", "The density of ice (0.9) is greater than that of alcohol (0.8), so the ice sinks and is fully submerged.", "Die Dichte von Eis (0,9) ist größer als die von Alkohol (0,8), das Eis sinkt und ist ganz eingetaucht."),
          w("F<sub>k</sub> = ρ<sub>alkol</sub>·V·g = 800 · {=V/1000000:6} · 10 = {=0.008*V:2} N.", "F<sub>b</sub> = ρ<sub>alcohol</sub>·V·g = 800 · {=V/1000000:6} · 10 = {=0.008*V:2} N.", "F<sub>A</sub> = ρ<sub>Alkohol</sub>·V·g = 800 · {=V/1000000:6} · 10 = {=0.008*V:2} N.")]),
      },
      { // k4 plastik top tuzlu suda yüzer
        vars: { m: { values: [30, 40, 50, 60] }, V: { values: [200, 250, 300, 400] } },
        answer: "m / 100", distractors: ["1.2 * V / 100", "m", "V / 100", "1.2 * m / 100", "m / 1000"],
        figure: (v, f) => kapFig(f, { durum: "yuzer", fr: 0.3, kind: "top", bw: 50, bh: 50, cls: "liq3", et: ["m = " + f.n(v.m) + " g", "V = " + f.n(v.V) + " cm³"], ad: FC(f, "tuzlu su (1,2 g/cm³)", "salt water (1.2 g/cm³)", "Salzwasser (1,2 g/cm³)") }),
        text: X((w) => w("Kütlesi {m} g ve hacmi {V} cm³ olan içi boş bir plastik top, özkütlesi 1,2 g/cm³ olan tuzlu suya bırakılıyor. Top dengede iken ona etki eden kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "A hollow plastic ball of mass {m} g and volume {V} cm³ is released in salt water of density 1.2 g/cm³. What is the buoyant force on the ball in equilibrium, in N? (g = 10 N/kg)",
          "Ein hohler Plastikball der Masse {m} g und des Volumens {V} cm³ wird in Salzwasser der Dichte 1,2 g/cm³ losgelassen. Wie groß ist die Auftriebskraft auf den Ball im Gleichgewicht in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Topun özkütlesi {m}/{V} = {=m/V:2} g/cm³ < 1,2 g/cm³ olduğundan top yüzer; dengede kaldırma kuvveti ağırlığa eşittir.", "The ball's density is {m}/{V} = {=m/V:2} g/cm³ < 1.2 g/cm³, so it floats; in equilibrium the buoyant force equals its weight.", "Die Dichte des Balls ist {m}/{V} = {=m/V:2} g/cm³ < 1,2 g/cm³, er schwimmt; im Gleichgewicht ist die Auftriebskraft gleich der Gewichtskraft."),
          w("F<sub>k</sub> = G = {=m/1000:3} · 10 = {=m/100:2} N (tuzlu suyun özkütlesi sonucu etkilemez).", "F<sub>b</sub> = G = {=m/1000:3} · 10 = {=m/100:2} N (the density of the salt water does not affect the result).", "F<sub>A</sub> = G = {=m/1000:3} · 10 = {=m/100:2} N (die Dichte des Salzwassers beeinflusst das Ergebnis nicht).")]),
      },
      { // k5 bilinmeyen sıvı: önce karar, sonra kuvvet
        vars: { m: { values: [60, 120, 200, 300] }, V: { values: [100, 150, 250, 300] }, ds: { values: [0.8, 1.2, 1.5] } },
        where: ["abs(m / V - ds) > 0.15", "m / V < 1.8"],
        answer: "if(m / V < ds, m / 100, ds * V / 100)", distractors: ["if(m / V < ds, ds * V / 100, m / 100)", "m", "ds * V", "(m + ds * V) / 200", "V / 100 + 0.5"],
        figure: (v, f) => kapFig(f, { durum: v.m / v.V < v.ds ? "yuzer" : "batan", fr: Math.min(0.9, Math.max(0.2, v.m / v.V / v.ds)), kind: "blok", bw: 50, bh: 40, cls: v.ds < 1 ? "liq2" : "liq3", et: ["m = " + f.n(v.m) + " g", "V = " + f.n(v.V) + " cm³", "ρ = " + f.n(v.ds) + " g/cm³"], ad: FC(f, "sıvı", "liquid", "Flüssigkeit") }),
        text: X((w) => w("Kütlesi {m} g ve hacmi {V} cm³ olan türdeş bir blok, özkütlesi {ds} g/cm³ olan bir sıvıya bırakılıyor ve dengeye geliyor. Bloğa etki eden kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "A uniform block of mass {m} g and volume {V} cm³ is placed in a liquid of density {ds} g/cm³ and comes to rest. What is the buoyant force on the block, in N? (g = 10 N/kg)",
          "Ein homogener Block der Masse {m} g und des Volumens {V} cm³ wird in eine Flüssigkeit der Dichte {ds} g/cm³ gelegt und kommt zur Ruhe. Wie groß ist die Auftriebskraft auf den Block in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Bloğun özkütlesi {m}/{V} = {=m/V:2} g/cm³, sıvının özkütlesi {ds} g/cm³: {if:m/V<ds|blok sıvıdan hafiftir, yüzer ve kaldırma kuvveti ağırlığına eşittir (F = m·g).|blok sıvıdan yoğundur, batar ve tamamen sıvının içinde kalır (F = ρ·V·g).}", "The block's density is {m}/{V} = {=m/V:2} g/cm³ and the liquid's is {ds} g/cm³: {if:m/V<ds|the block is less dense, floats, and the buoyant force equals its weight (F = m·g).|the block is denser, sinks, and stays fully submerged (F = ρ·V·g).}", "Die Dichte des Blocks ist {m}/{V} = {=m/V:2} g/cm³, die der Flüssigkeit {ds} g/cm³: {if:m/V<ds|der Block ist weniger dicht, schwimmt, und die Auftriebskraft ist gleich seiner Gewichtskraft (F = m·g).|der Block ist dichter, sinkt und bleibt ganz eingetaucht (F = ρ·V·g).}"),
          w("Kaldırma kuvveti F<sub>k</sub> = {=if(m/V<ds, m/100, ds*V/100):2} N.", "Buoyant force F<sub>b</sub> = {=if(m/V<ds, m/100, ds*V/100):2} N.", "Auftriebskraft F<sub>A</sub> = {=if(m/V<ds, m/100, ds*V/100):2} N.")]),
      },
    ],
  });

  // ---------- 2) fiz9-kaldirma-kismi-batma-kuvvet-kolay: F = ρ·g·(taban alanı)·(batık yükseklik) ----------
  // kapta sıvı + kısmen batık cisim (H: cisim yüksekliği px, hb: batık yükseklik px). o.ip: dinamometreye asılı
  const kismiFig = (f, o) => {
    const yo = o.ip ? 46 : 0, s = f.svg(400, 190 + yo), x = 30, y = 24 + yo, w = 250, h = 130, lh = 80, surf = y + h - lh, cx = x + 70, hb = o.hb, H = o.H, ow = o.ow || 60, top = surf - (H - hb);
    s.add(f.kapSivi(x, y, w, h, lh, { kind: o.kind || "akvaryum", cls: o.cls || "liq" }));
    if (o.ip) s.add(f.dinamometre(cx, 0, "", { uz: 4 }), f.line(cx, 64, cx, top, "ln"));
    s.add(f.rect(cx - ow / 2, top, ow, H, "obj", 2), f.line(cx - ow / 2 - 6, surf, cx - ow / 2, surf, "liq-edge"), f.line(cx + ow / 2, surf, cx + ow / 2 + 6, surf, "liq-edge"),
      f.dimV(cx + ow / 2 + 16, surf, surf + hb, o.hbEt, false, true));
    (o.et || []).forEach((t, i) => s.add(f.text(x + w + 20, 32 + yo + i * 16, t, { a: "start", halo: true })));
    return s;
  };
  QB.add({
    id: "fiz9-kaldirma-kismi-batma-kuvvet-kolay", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
    aile: "kaldirma-kismi-batma", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], decimals: 1, unit: "N",
    scenarios: [
      { // k1 dik tahta kütük suda yüzüyor
        vars: { A: { values: [50, 100, 200] }, h: { values: [4, 5, 6, 8, 10] } },
        answer: "0.01 * A * h", distractors: ["0.1 * A * h", "A * h", "0.001 * A * h", "0.02 * A * h"],
        figure: (v, f) => kismiFig(f, { H: 64, hb: 4 + 3 * v.h, hbEt: "h = " + f.n(v.h) + " cm", ow: 24 + v.A / 8, et: ["A = " + f.n(v.A) + " cm²", FC(f, "su: 1000 kg/m³", "water: 1000 kg/m³", "Wasser: 1000 kg/m³")] }),
        text: X((w) => w("Taban alanı {A} cm² olan düzgün silindir biçimli bir tahta kütük suda dik olarak yüzüyor ve {h} cm'lik kısmı suyun içinde kalıyor. Kütüğe etki eden kaldırma kuvveti kaç N'dur? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg)",
          "An upright uniform cylindrical wooden log with a base area of {A} cm² floats in water with {h} cm of its length submerged. What is the buoyant force on the log, in N? (Density of water 1000 kg/m³, g = 10 N/kg)",
          "Ein aufrechter homogener zylindrischer Holzstamm mit {A} cm² Grundfläche schwimmt im Wasser, {h} cm seiner Länge sind eingetaucht. Wie groß ist die Auftriebskraft auf den Stamm in N? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg)")),
        steps: X((w) => [
          w("Yer değiştiren su hacmi, batık kısmın hacmidir: V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³.", "The volume of displaced water is the volume of the submerged part: V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³.", "Das verdrängte Wasservolumen ist das Volumen des eingetauchten Teils: V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³."),
          w("F<sub>k</sub> = ρ·g·V = 1000 · 10 · {=A*h/1000000:6} = {=0.01*A*h:1} N.", "F<sub>b</sub> = ρ·g·V = 1000 · 10 · {=A*h/1000000:6} = {=0.01*A*h:1} N.", "F<sub>A</sub> = ρ·g·V = 1000 · 10 · {=A*h/1000000:6} = {=0.01*A*h:1} N.")]),
      },
      { // k2 dikdörtgen mavna / duba, kN
        unit: "kN", decimals: 0,
        vars: { A: { values: [20, 40, 60] }, d: { values: [0.5, 0.8, 1.2, 1.5] } },
        answer: "10 * A * d", distractors: ["A * d", "100 * A * d", "10 * A", "5 * A * d"],
        figure: (v, f) => {
          const s = f.svg(380, 180), sy = 100, bw = 140, dpx = 22 * v.d;
          s.add(f.rect(40, sy, 300, 60, "liq"), f.line(40, sy, 340, sy, "liq-edge"), f.rect(90, sy - 26, bw, 26 + dpx, "obj", 2),
            f.dimV(250, sy, sy + dpx, "d = " + f.n(v.d) + " m", false, true), f.text(160, sy - 40, "A = " + f.n(v.A) + " m²", { halo: true }), f.text(290, 34, FC(f, "göl: 1000 kg/m³", "lake: 1000 kg/m³", "See: 1000 kg/m³"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir gölde, su hattındaki kesit alanı {A} m² olan dikdörtgen biçimli düz tabanlı bir mavna yüzüyor ve {d} m derinliğe kadar suya batıyor. Mavnaya etki eden kaldırma kuvveti kaç kN'dur? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg)",
          "A flat-bottomed barge with a rectangular waterline section of area {A} m² floats on a lake, sunk to a depth of {d} m. What is the buoyant force on the barge, in kN? (Density of water 1000 kg/m³, g = 10 N/kg)",
          "Auf einem See schwimmt ein flachbödiger Lastkahn mit rechteckiger Wasserlinienfläche von {A} m², er taucht {d} m tief ein. Wie groß ist die Auftriebskraft auf den Kahn in kN? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg)")),
        steps: X((w) => [
          w("Batık hacim V = A·d = {A} · {d} = {=A*d:1} m³.", "Submerged volume V = A·d = {A} · {d} = {=A*d:1} m³.", "Eingetauchtes Volumen V = A·d = {A} · {d} = {=A*d:1} m³."),
          w("F<sub>k</sub> = ρ·g·V = 1000 · 10 · {=A*d:1} = {=10000*A*d:0} N = {=10*A*d:0} kN.", "F<sub>b</sub> = ρ·g·V = 1000 · 10 · {=A*d:1} = {=10000*A*d:0} N = {=10*A*d:0} kN.", "F<sub>A</sub> = ρ·g·V = 1000 · 10 · {=A*d:1} = {=10000*A*d:0} N = {=10*A*d:0} kN.")]),
      },
      { // k3 yağda yüzen plastik silindir (800 kg/m³)
        decimals: 2,
        vars: { A: { values: [40, 80, 100] }, h: { values: [5, 10, 12, 15] } },
        answer: "0.008 * A * h", distractors: ["0.01 * A * h", "0.08 * A * h", "0.0008 * A * h", "0.8 * A * h"],
        figure: (v, f) => kismiFig(f, { H: 70, hb: 3 * v.h, hbEt: "h = " + f.n(v.h) + " cm", ow: 24 + v.A / 4, cls: "liq2", et: ["A = " + f.n(v.A) + " cm²", FC(f, "yağ: 800 kg/m³", "oil: 800 kg/m³", "Öl: 800 kg/m³")] }),
        text: X((w) => w("Taban alanı {A} cm² olan dik bir plastik silindir, özkütlesi 800 kg/m³ olan bir yağın içinde dik olarak yüzüyor ve {h} cm'lik kısmı yağın içinde kalıyor. Silindire etki eden kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "An upright plastic cylinder with a base area of {A} cm² floats upright in oil of density 800 kg/m³ with {h} cm of its length submerged. What is the buoyant force on the cylinder, in N? (g = 10 N/kg)",
          "Ein aufrechter Kunststoffzylinder mit {A} cm² Grundfläche schwimmt aufrecht in Öl der Dichte 800 kg/m³, {h} cm seiner Länge sind eingetaucht. Wie groß ist die Auftriebskraft auf den Zylinder in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Batık hacim V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³.", "Submerged volume V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³.", "Eingetauchtes Volumen V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³."),
          w("F<sub>k</sub> = ρ<sub>yağ</sub>·g·V = 800 · 10 · {=A*h/1000000:6} = {=0.008*A*h:2} N.", "F<sub>b</sub> = ρ<sub>oil</sub>·g·V = 800 · 10 · {=A*h/1000000:6} = {=0.008*A*h:2} N.", "F<sub>A</sub> = ρ<sub>Öl</sub>·g·V = 800 · 10 · {=A*h/1000000:6} = {=0.008*A*h:2} N.")]),
      },
      { // k4 dinamometreye asılı silindir kısmen daldırılıyor
        vars: { A: { values: [20, 30, 40, 50] }, h: { values: [3, 6, 9] } },
        answer: "0.01 * A * h", distractors: ["0.1 * A * h", "A * h", "0.001 * A * h", "0.02 * A * h"],
        figure: (v, f) => kismiFig(f, { H: 76, hb: 3 * v.h, hbEt: "h = " + f.n(v.h) + " cm", ow: 20 + v.A / 2, ip: true, et: ["A = " + f.n(v.A) + " cm²", FC(f, "su: 1000 kg/m³", "water: 1000 kg/m³", "Wasser: 1000 kg/m³")] }),
        text: X((w) => w("Taban alanı {A} cm² olan metal bir silindir, bir dinamometreye dik asılı hâlde suya yavaşça indiriliyor ve {h} cm'lik kısmı suya batınca duruyor (silindirin tamamı batmamıştır). Suyun silindire uyguladığı kaldırma kuvveti kaç N'dur? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg)",
          "A metal cylinder with a base area of {A} cm², hanging upright from a spring scale, is lowered slowly into water and stopped when {h} cm of it is submerged (the cylinder is not fully submerged). What is the buoyant force of the water on the cylinder, in N? (Density of water 1000 kg/m³, g = 10 N/kg)",
          "Ein Metallzylinder mit {A} cm² Grundfläche wird, aufrecht an einem Federkraftmesser hängend, langsam ins Wasser gesenkt und angehalten, wenn {h} cm von ihm eingetaucht sind (er ist nicht ganz eingetaucht). Wie groß ist die Auftriebskraft des Wassers auf den Zylinder in N? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg)")),
        steps: X((w) => [
          w("Silindirin yalnız batan kısmı su yer değiştirir: V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³.", "Only the submerged part displaces water: V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³.", "Nur der eingetauchte Teil verdrängt Wasser: V = A·h = {=A/10000:4} · {=h/100:2} = {=A*h/1000000:6} m³."),
          w("F<sub>k</sub> = ρ·g·V = 1000 · 10 · {=A*h/1000000:6} = {=0.01*A*h:1} N.", "F<sub>b</sub> = ρ·g·V = 1000 · 10 · {=A*h/1000000:6} = {=0.01*A*h:1} N.", "F<sub>A</sub> = ρ·g·V = 1000 · 10 · {=A*h/1000000:6} = {=0.01*A*h:1} N.")]),
      },
      { // k5 dikdörtgen plastik kutu: a × b tabanı
        vars: { a: { values: [20, 25, 30] }, b: { values: [30, 40] }, h: { values: [4, 5, 6] } },
        answer: "0.01 * a * b * h", distractors: ["0.1 * a * b * h", "a * b * h", "0.001 * a * b * h", "0.01 * (a + b) * h"],
        figure: (v, f) => kismiFig(f, { H: 52, hb: 4 * v.h, hbEt: "h = " + f.n(v.h) + " cm", ow: 70, et: ["a = " + f.n(v.a) + " cm", "b = " + f.n(v.b) + " cm", FC(f, "su: 1000 kg/m³", "water: 1000 kg/m³", "Wasser: 1000 kg/m³")] }),
        text: X((w) => w("Tabanı {a} cm × {b} cm olan dikdörtgen biçimli içi boş bir plastik kutu suda yüzüyor ve {h} cm batıyor. Kutuya etki eden kaldırma kuvveti kaç N'dur? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg)",
          "A hollow rectangular plastic box with a {a} cm × {b} cm base floats in water, sunk to a depth of {h} cm. What is the buoyant force on the box, in N? (Density of water 1000 kg/m³, g = 10 N/kg)",
          "Eine rechteckige hohle Kunststoffbox mit {a} cm × {b} cm Grundfläche schwimmt im Wasser und taucht {h} cm tief ein. Wie groß ist die Auftriebskraft auf die Box in N? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg)")),
        steps: X((w) => [
          w("Batık hacim V = a·b·h = {=a/100:2} · {=b/100:2} · {=h/100:2} = {=a*b*h/1000000:6} m³.", "Submerged volume V = a·b·h = {=a/100:2} · {=b/100:2} · {=h/100:2} = {=a*b*h/1000000:6} m³.", "Eingetauchtes Volumen V = a·b·h = {=a/100:2} · {=b/100:2} · {=h/100:2} = {=a*b*h/1000000:6} m³."),
          w("F<sub>k</sub> = ρ·g·V = 1000 · 10 · {=a*b*h/1000000:6} = {=0.01*a*b*h:1} N.", "F<sub>b</sub> = ρ·g·V = 1000 · 10 · {=a*b*h/1000000:6} = {=0.01*a*b*h:1} N.", "F<sub>A</sub> = ρ·g·V = 1000 · 10 · {=a*b*h/1000000:6} = {=0.01*a*b*h:1} N.")]),
      },
    ],
  });

  // ---------- 3) fiz9-kaldirma-ek-yuk-tam-batma-kolay: yüzen cismin tam batmadan taşıyabileceği en büyük ek yük ----------
  QB.add({
    id: "fiz9-kaldirma-ek-yuk-tam-batma-kolay", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
    aile: "kaldirma-ek-yuk", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], decimals: 0, unit: "g",
    scenarios: [
      { // k1 tahta blok suda
        vars: { dc: { values: [0.5, 0.6, 0.7, 0.8] }, V: { values: [250, 500, 1000] } },
        where: [isI("(1 - dc) * V")],
        answer: "(1 - dc) * V", distractors: ["dc * V", "V", "(1 + dc) * V", "(1 - dc) * V / 2"],
        figure: (v, f) => kapFig(f, { durum: "yuzer", fr: v.dc, kind: "tahta", bw: 56, bh: 44, ek: true, et: ["V = " + f.n(v.V) + " cm³", "d = " + f.n(v.dc) + " g/cm³"], ad: FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)") }),
        text: X((w) => w("Hacmi {V} cm³ ve özkütlesi {dc} g/cm³ olan düzgün bir tahta blok suda yüzüyor. Bloğun üstüne, blok tam batma sınırına gelinceye kadar en fazla kaç g'lık bir yük konabilir? (Suyun özkütlesi 1 g/cm³; yük suya değmiyor)",
          "A uniform wooden block of volume {V} cm³ and density {dc} g/cm³ floats in water. What is the largest load, in g, that can be put on the block until it is just fully submerged? (Density of water 1 g/cm³; the load stays dry)",
          "Ein homogener Holzblock mit {V} cm³ Volumen und der Dichte {dc} g/cm³ schwimmt im Wasser. Welche größte Last in g kann auf den Block gelegt werden, bis er gerade ganz eingetaucht ist? (Dichte von Wasser 1 g/cm³; die Last bleibt trocken)")),
        steps: X((w) => [
          w("Sınırda blok tamamen batıktır: F<sub>k</sub> = ρ<sub>su</sub>·V·g, yani taşıyabileceği toplam kütle ρ<sub>su</sub>·V = 1 · {V} = {V} g.", "At the limit the block is fully submerged: F<sub>b</sub> = ρ<sub>water</sub>·V·g, so the total mass it can carry is ρ<sub>water</sub>·V = 1 · {V} = {V} g.", "An der Grenze ist der Block ganz eingetaucht: F<sub>A</sub> = ρ<sub>Wasser</sub>·V·g, die tragbare Gesamtmasse ist also ρ<sub>Wasser</sub>·V = 1 · {V} = {V} g."),
          w("Bloğun kütlesi {dc}·{V} = {=dc*V:0} g; yük = {V} − {=dc*V:0} = {=(1-dc)*V:0} g.", "The block's mass is {dc}·{V} = {=dc*V:0} g; load = {V} − {=dc*V:0} = {=(1-dc)*V:0} g.", "Die Masse des Blocks ist {dc}·{V} = {=dc*V:0} g; Last = {V} − {=dc*V:0} = {=(1-dc)*V:0} g.")]),
      },
      { // k2 deniz şamandırası: m ve V verilir
        unit: "kg", decimals: 1,
        vars: { V: { values: [20, 40, 60, 100] }, m: { values: [2, 3, 5, 8] } },
        answer: "1.03 * V - m", distractors: ["V - m", "1.03 * V + m", "1.03 * V", "m", "1.03 * (V - m)"],
        figure: (v, f) => kapFig(f, { durum: "yuzer", fr: 0.55, kind: "silindir", bw: 40, bh: 48, ek: true, cls: "liq3", et: ["V = " + f.n(v.V) + " L", "m = " + f.n(v.m) + " kg", FC(f, "deniz suyu: 1,03 kg/L", "sea water: 1.03 kg/L", "Meerwasser: 1,03 kg/L")], ad: FC(f, "deniz", "sea", "Meer") }),
        text: X((w) => w("Hacmi {V} L ve kütlesi {m} kg olan bir şamandıra, özkütlesi 1,03 kg/L olan deniz suyunda yüzüyor. Şamandıranın tamamen batmadan taşıyabileceği en büyük ek yük kaç kg'dır?",
          "A buoy of volume {V} L and mass {m} kg floats in sea water of density 1.03 kg/L. What is the largest extra load, in kg, that the buoy can carry without being fully submerged?",
          "Eine Boje mit {V} L Volumen und {m} kg Masse schwimmt in Meerwasser der Dichte 1,03 kg/L. Welche größte zusätzliche Last in kg kann die Boje tragen, ohne ganz unterzutauchen?")),
        steps: X((w) => [
          w("Tamamen batık sınırda taşınabilecek toplam kütle, yer değiştirebilecek deniz suyunun kütlesidir: 1,03 · {V} = {=1.03*V:1} kg.", "At the limit the total mass that can be carried equals the mass of sea water the buoy can displace: 1.03 · {V} = {=1.03*V:1} kg.", "An der Grenze entspricht die tragbare Gesamtmasse der Masse des verdrängbaren Meerwassers: 1,03 · {V} = {=1.03*V:1} kg."),
          w("Ek yük = {=1.03*V:1} − {m} = {=1.03*V-m:1} kg.", "Extra load = {=1.03*V:1} − {m} = {=1.03*V-m:1} kg.", "Zusatzlast = {=1.03*V:1} − {m} = {=1.03*V-m:1} kg.")]),
      },
      { // k3 buz levhası deniz suyunda: yük
        unit: "kg", decimals: 0,
        vars: { V: { values: [2, 4, 5, 10] } },
        answer: "130 * V", distractors: ["900 * V", "1030 * V", "100 * V", "13 * V"],
        figure: (v, f) => kapFig(f, { durum: "yuzer", fr: 0.87, kind: "buz", bw: 70, bh: 36, ek: true, cls: "liq3", et: ["V = " + f.n(v.V) + " m³", FC(f, "buz: 900 kg/m³", "ice: 900 kg/m³", "Eis: 900 kg/m³"), FC(f, "deniz: 1030 kg/m³", "sea: 1030 kg/m³", "Meer: 1030 kg/m³")], ad: FC(f, "deniz suyu", "sea water", "Meerwasser") }),
        text: X((w) => w("Hacmi {V} m³ olan bir buz levhası (özkütlesi 900 kg/m³), özkütlesi 1030 kg/m³ olan deniz suyunda yüzüyor. Levhanın üstüne, levha tamamen suya batmadan çıkabilecek en büyük toplam kütle kaç kg'dır?",
          "An ice floe of volume {V} m³ (density 900 kg/m³) floats in sea water of density 1030 kg/m³. What is the largest total mass, in kg, that can stand on the floe before it is completely submerged?",
          "Eine Eisscholle mit {V} m³ Volumen (Dichte 900 kg/m³) schwimmt in Meerwasser der Dichte 1030 kg/m³. Welche größte Gesamtmasse in kg kann auf der Scholle stehen, bevor sie ganz untergetaucht ist?")),
        steps: X((w) => [
          w("Sınırda levha tamamen batıktır: taşınabilecek toplam kütle ρ<sub>deniz</sub>·V = 1030 · {V} = {=1030*V:0} kg; levhanın kendi kütlesi 900 · {V} = {=900*V:0} kg.", "At the limit the floe is fully submerged: the total mass that can be carried is ρ<sub>sea</sub>·V = 1030 · {V} = {=1030*V:0} kg; the floe itself has a mass of 900 · {V} = {=900*V:0} kg.", "An der Grenze ist die Scholle ganz eingetaucht: Die tragbare Gesamtmasse ist ρ<sub>Meer</sub>·V = 1030 · {V} = {=1030*V:0} kg; die Scholle selbst hat 900 · {V} = {=900*V:0} kg."),
          w("Çıkabilecek kütle = {=1030*V:0} − {=900*V:0} = {=130*V:0} kg.", "Mass that can stand on it = {=1030*V:0} − {=900*V:0} = {=130*V:0} kg.", "Mögliche Last = {=1030*V:0} − {=900*V:0} = {=130*V:0} kg.")]),
      },
      { // k4 yüzer iskele: A, yükseklik, kütle
        unit: "kg", decimals: 0,
        vars: { A: { values: [6, 8, 10] }, H: { values: [0.3, 0.4] }, m: { values: [600, 800, 1000] } },
        where: [isI("1000 * A * H - m")],
        answer: "1000 * A * H - m", distractors: ["1000 * A * H", "1000 * A * H + m", "A * H - m", "m", "1000 * A - m"],
        figure: (v, f) => {
          const s = f.svg(380, 180), sy = 110, pw = 150, ph = 20 + 60 * v.H, top = sy - ph * 0.5;
          s.add(f.rect(30, sy, 320, 60, "liq"), f.line(30, sy, 350, sy, "liq-edge"), f.rect(100, top, pw, ph, "obj"), f.text(100 + pw / 2, top + ph / 2, "m = " + f.n(v.m) + " kg", {}),
            f.dimV(100 + pw + 14, top, top + ph, "", false, true), f.text(100 + pw + 24, top - 8, "H = " + f.n(v.H) + " m", { a: "start", halo: true }), f.text(100 + pw / 2, sy + 34, "A = " + f.n(v.A) + " m²", { halo: true }),
            f.rect(100 + pw / 2 - 16, top - 26, 32, 20, "ghost"), f.text(100 + pw / 2, top - 16, "?", { cls: "b" }), f.text(300, 24, FC(f, "göl: 1000 kg/m³", "lake: 1000 kg/m³", "See: 1000 kg/m³"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Taban alanı {A} m², yüksekliği {H} m ve kütlesi {m} kg olan dikdörtgen prizma biçimli yüzer bir iskele gölde yüzüyor. İskelenin üstüne, iskele tam batma sınırına gelinceye kadar en fazla kaç kg'lık yük konabilir? (Göl suyunun özkütlesi 1000 kg/m³)",
          "A floating pier shaped like a rectangular prism with a base area of {A} m², a height of {H} m and a mass of {m} kg floats on a lake. What is the largest load, in kg, that can be placed on the pier until it is just fully submerged? (Density of lake water 1000 kg/m³)",
          "Ein schwimmender Steg in Form eines Quaders mit {A} m² Grundfläche, {H} m Höhe und {m} kg Masse schwimmt auf einem See. Welche größte Last in kg kann auf den Steg gelegt werden, bis er gerade ganz eingetaucht ist? (Dichte des Seewassers 1000 kg/m³)")),
        steps: X((w) => [
          w("Tam batma sınırında yer değiştirilen su hacmi iskelenin hacmidir: V = A·H = {A} · {H} = {=A*H:1} m³; bu suyun kütlesi {=1000*A*H:0} kg.", "At the limit the volume of displaced water is the pier's volume: V = A·H = {A} · {H} = {=A*H:1} m³; this water has a mass of {=1000*A*H:0} kg.", "An der Grenze ist das verdrängte Wasservolumen das Volumen des Stegs: V = A·H = {A} · {H} = {=A*H:1} m³; dieses Wasser hat eine Masse von {=1000*A*H:0} kg."),
          w("Yük = {=1000*A*H:0} − {m} = {=1000*A*H-m:0} kg.", "Load = {=1000*A*H:0} − {m} = {=1000*A*H-m:0} kg.", "Last = {=1000*A*H:0} − {m} = {=1000*A*H-m:0} kg.")]),
      },
      { // k5 yağda yüzen blok: m ve V verilir
        unit: "g", decimals: 0,
        vars: { m: { values: [300, 400, 450, 500] }, V: { values: [600, 800, 1000] } },
        where: ["0.9 * V > m + 50", isI("0.9 * V - m")],
        answer: "0.9 * V - m", distractors: ["0.9 * V", "V - m", "0.9 * V + m", "m", "0.9 * (V - m)"],
        figure: (v, f) => kapFig(f, { durum: "yuzer", fr: Math.min(0.9, v.m / v.V / 0.9), kind: "blok", bw: 56, bh: 44, ek: true, cls: "liq2", et: ["V = " + f.n(v.V) + " cm³", "m = " + f.n(v.m) + " g", FC(f, "zeytinyağı: 0,9 g/cm³", "olive oil: 0.9 g/cm³", "Olivenöl: 0,9 g/cm³")], ad: FC(f, "zeytinyağı", "olive oil", "Olivenöl") }),
        text: X((w) => w("Kütlesi {m} g ve hacmi {V} cm³ olan bir blok, özkütlesi 0,9 g/cm³ olan zeytinyağında yüzüyor. Bloğun üstüne, blok tamamen yağın içine girmeden en fazla kaç g'lık yük konabilir? (Yük yağa değmiyor)",
          "A block of mass {m} g and volume {V} cm³ floats in olive oil of density 0.9 g/cm³. What is the largest load, in g, that can be put on the block before it is completely submerged in the oil? (The load stays dry)",
          "Ein Block der Masse {m} g und des Volumens {V} cm³ schwimmt in Olivenöl der Dichte 0,9 g/cm³. Welche größte Last in g kann auf den Block gelegt werden, bevor er ganz im Öl eintaucht? (Die Last bleibt trocken)")),
        steps: X((w) => [
          w("Sınırda blok tamamen yağın içindedir; taşınabilecek toplam kütle 0,9 · {V} = {=0.9*V:0} g'dır.", "At the limit the block is fully in the oil; the total mass that can be carried is 0.9 · {V} = {=0.9*V:0} g.", "An der Grenze ist der Block ganz im Öl; die tragbare Gesamtmasse beträgt 0,9 · {V} = {=0.9*V:0} g."),
          w("Ek yük = {=0.9*V:0} − {m} = {=0.9*V-m:0} g.", "Extra load = {=0.9*V:0} − {m} = {=0.9*V-m:0} g.", "Zusatzlast = {=0.9*V:0} − {m} = {=0.9*V-m:0} g.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
