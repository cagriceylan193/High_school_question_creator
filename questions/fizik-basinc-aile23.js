// FİZİK · sıvı basıncı (9. sınıf) — aile-23 (#30): 3 orta kalıp.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile23.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const E1 = (e) => `abs(10 * (${e}) - round(10 * (${e}))) < 0.000001`;
  const E2 = (e) => `abs(100 * (${e}) - round(100 * (${e}))) < 0.000001`;

  // derin: geniş su kütlesi (deniz, göl, havuz, depo); yüzeyden aşağı işaretli noktalar ve ölçü çizgileri.
  //   o: {cls, nokta: [[x, derinlikPx, etiket]], olcu: [[x, y1Px, y2Px, etiket]], ust, ust2, kenar (depo duvarı)}
  function derin(f, o) {
    const s = f.svg(340, 190), ys = 40, yb = 176;
    if (o.kenar) s.add(f.kapSivi(70, 24, 200, yb - 24, yb - ys, { kind: "akvaryum", cls: o.cls || "liq" }));
    else s.add(f.rect(20, ys, 300, yb - ys, o.cls || "liq"), f.line(20, ys, 320, ys, "liq-edge"));
    for (const [x, d, et] of o.nokta || []) s.add(f.circle(x, ys + d, 4, "obj"), f.text(x + 8, ys + d, et, { a: "start", halo: true }));
    for (const [x, d1, d2, et] of o.olcu || []) s.add(f.dimV(x, ys + d1, ys + d2, et, true, true));
    if (o.ust) s.add(f.text(20, 14, o.ust, { a: "start", cls: "mut", halo: true }));
    if (o.ust2) s.add(f.text(320, 14, o.ust2, { a: "end", cls: "mut", halo: true }));
    return s;
  }

  // ---------- Aile "basinc-sivi-fark" (9 | basinc | orta): aynı sıvıda iki nokta arasındaki basınç farkı ΔP = d·g·Δh ----------
  QB.add({
    id: "fiz9-basinc-sivi-fark-orta", subject: "fizik", topic: "basinc", grade: 9, level: 2,
    aile: "basinc-sivi-fark",
    unit: "kPa",
    scenarios: [
      { // k1 apartman su tesisatı: zemin kattaki basınç bilinir, üst kattaki musluk
        vars: { P1: { values: [300, 350, 400, 450] }, n: { values: [3, 4, 5, 6, 8] } },
        answer: "P1 - 10 * 3 * n", decimals: 0,
        distractors: ["P1 - 10 * n", "P1 + 10 * 3 * n", "P1 - 3 * n", "10 * 3 * n"],
        figure: (v, f) => {
          const s = f.svg(340, 200), yb = 186, kh = 160 / (v.n + 1);
          s.add(f.rect(110, yb - 160, 120, 160, "obj"), f.ground(60, 300, yb));
          for (let i = 1; i <= v.n; i++) s.add(f.line(110, yb - i * kh, 230, yb - i * kh, "thin"));
          s.add(f.line(250, yb, 250, yb - v.n * kh - 10, "ln thick"), f.line(230, yb - 10, 250, yb - 10, "ln"), f.line(230, yb - v.n * kh - 10, 250, yb - v.n * kh - 10, "ln"),
            f.circle(230, yb - 10, 4, "obj"), f.circle(230, yb - v.n * kh - 10, 4, "obj"),
            f.text(262, yb - 10, "P₁ = " + f.n(v.P1) + " kPa", { a: "start", halo: true }), f.text(262, yb - v.n * kh - 10, "P = ?", { a: "start", cls: "b", halo: true }),
            f.dimV(90, yb - v.n * kh - 10, yb - 10, f.n(v.n) + FC(f, " kat × 3 m", " floors × 3 m", " Etagen × 3 m"), true, true));
          return s;
        },
        text: X((w) => w("Bir apartmanın su borusunda, zemin kattaki musluğun hizasında suyun basıncı {P1} kPa ölçülüyor. Bu musluğun tam {n} kat yukarısındaki aynı borudaki musluğun hizasında, musluklar kapalıyken suyun basıncı kaç kPa'dır? (Her kat 3 m yüksekliktedir; suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "In the water pipe of an apartment block the water pressure at the level of the ground-floor tap is {P1} kPa. What is the water pressure, with the taps closed, at the level of the tap on the same pipe exactly {n} floors higher, in kPa? (Each floor is 3 m high; density of water 1000 kg/m³, g = 10 m/s²)",
          "In der Wasserleitung eines Wohnhauses beträgt der Wasserdruck auf Höhe des Hahns im Erdgeschoss {P1} kPa. Wie groß ist bei geschlossenen Hähnen der Wasserdruck auf Höhe des Hahns derselben Leitung genau {n} Etagen höher, in kPa? (Jede Etage ist 3 m hoch; Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Yükseklik farkı: Δh = {n}·3 = {=3*n} m.", "Height difference: Δh = {n}·3 = {=3*n} m.", "Höhenunterschied: Δh = {n}·3 = {=3*n} m."),
          w("ΔP = d·g·Δh = 1000·10·{=3*n} = {=10000*3*n} Pa = {=30*n} kPa.", "ΔP = ρ·g·Δh = 1000·10·{=3*n} = {=10000*3*n} Pa = {=30*n} kPa.", "ΔP = ρ·g·Δh = 1000·10·{=3*n} = {=10000*3*n} Pa = {=30*n} kPa."),
          w("Yukarıda basınç azalır: P = {P1} − {=30*n} = {=P1-30*n} kPa.", "Higher up the pressure is lower: P = {P1} − {=30*n} = {=P1-30*n} kPa.", "Weiter oben ist der Druck kleiner: P = {P1} − {=30*n} = {=P1-30*n} kPa.")]),
      },
      { // k2 denizde dalgıç iner: basınç artışı (deniz suyu 1030)
        vars: { h1: { values: [2, 4, 5, 6] }, h2: { values: [10, 12, 15, 20, 25] } },
        where: ["h2 > h1"],
        answer: "1030 * 10 * (h2 - h1) / 1000", decimals: 1,
        distractors: ["1030 * 10 * h2 / 1000", "10 * (h2 - h1)", "1030 * 10 * (h2 + h1) / 1000", "1030 * (h2 - h1) / 1000"],
        figure: (v, f) => derin(f, { nokta: [[150, 10 + v.h1 * 5.5, "1"], [150, 10 + v.h2 * 5.5, "2"]], olcu: [[110, 0, 10 + v.h1 * 5.5, f.n(v.h1) + " m"], [70, 0, 10 + v.h2 * 5.5, f.n(v.h2) + " m"]],
          ust: FC(f, "deniz suyu: d = 1030 kg/m³", "sea water: ρ = 1030 kg/m³", "Meerwasser: ρ = 1030 kg/m³"), ust2: "ΔP = ?" }),
        text: X((w) => w("Bir dalgıç denizde {h1} m derinlikten {h2} m derinliğe iniyor. Dalgıcın üzerine etki eden su basıncı kaç kPa artar? (Deniz suyunun özkütlesi 1030 kg/m³, g = 10 m/s²)",
          "A diver descends in the sea from a depth of {h1} m to {h2} m. By how much does the water pressure on the diver increase, in kPa? (Density of sea water 1030 kg/m³, g = 10 m/s²)",
          "Ein Taucher sinkt im Meer von {h1} m auf {h2} m Tiefe. Um wie viel nimmt der Wasserdruck auf ihn zu, in kPa? (Dichte von Meerwasser 1030 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Δh = {h2} − {h1} = {=h2-h1} m.", "Δh = {h2} − {h1} = {=h2-h1} m.", "Δh = {h2} − {h1} = {=h2-h1} m."),
          w("ΔP = d·g·Δh = 1030·10·{=h2-h1} = {=10300*(h2-h1)} Pa ≈ {=10.3*(h2-h1):1} kPa.", "ΔP = ρ·g·Δh = 1030·10·{=h2-h1} = {=10300*(h2-h1)} Pa ≈ {=10.3*(h2-h1):1} kPa.", "ΔP = ρ·g·Δh = 1030·10·{=h2-h1} = {=10300*(h2-h1)} Pa ≈ {=10.3*(h2-h1):1} kPa.")]),
      },
      { // k3 ayakta duran kişi: kalp ile ayak arasında kan basıncı farkı
        vars: { h: { values: [1.1, 1.2, 1.3, 1.4] } },
        answer: "1050 * 10 * h / 1000", decimals: 1,
        distractors: ["1000 * 10 * h / 1000", "1050 * h / 1000", "1050 * 10 * h / 100", "10 * h"],
        figure: (v, f) => {
          const s = f.svg(340, 190), yb = 176, H = 150, yk = yb - H * 0.72;
          s.add(f.ground(80, 260, yb), f.kisi(170, yb, H, 1), f.circle(172, yk, 5, "acc-head"), f.text(150, yk - 10, FC(f, "kalp", "heart", "Herz"), { a: "end", halo: true }),
            f.circle(172, yb - 4, 4, "obj"), f.text(150, yb - 10, FC(f, "ayak", "foot", "Fuß"), { a: "end", halo: true }),
            f.dashed(178, yk, 250, yk), f.dimV(250, yk, yb - 4, f.n(v.h) + " m", false, true), f.text(320, 14, FC(f, "kan: d = 1050 kg/m³", "blood: ρ = 1050 kg/m³", "Blut: ρ = 1050 kg/m³"), { a: "end", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Ayakta duran bir kişide ayak bileğindeki damarlar kalbin {h} m aşağısındadır. Kanın akışından kaynaklanan etkiler ihmal edilirse ayaktaki kan basıncı kalp hizasındakinden kaç kPa fazladır? (Kanın özkütlesi 1050 kg/m³, g = 10 m/s²)",
          "In a person standing upright the blood vessels at the ankle are {h} m below the heart. Ignoring effects of the blood flow, by how much is the blood pressure in the foot greater than at heart level, in kPa? (Density of blood 1050 kg/m³, g = 10 m/s²)",
          "Bei einem stehenden Menschen liegen die Blutgefäße am Knöchel {h} m unterhalb des Herzens. Um wie viel ist der Blutdruck im Fuß größer als auf Herzhöhe, wenn Strömungseffekte vernachlässigt werden, in kPa? (Dichte von Blut 1050 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Kan bir sıvıdır; derinlik farkı kadar basınç farkı oluşur: ΔP = d·g·Δh.", "Blood is a liquid; the pressure difference follows the height difference: ΔP = ρ·g·Δh.", "Blut ist eine Flüssigkeit; der Druckunterschied folgt aus dem Höhenunterschied: ΔP = ρ·g·Δh."),
          w("ΔP = 1050·10·{h} = {=10500*h} Pa = {=10.5*h:1} kPa.", "ΔP = 1050·10·{h} = {=10500*h} Pa = {=10.5*h:1} kPa.", "ΔP = 1050·10·{h} = {=10500*h} Pa = {=10.5*h:1} kPa.")]),
      },
      { // k4 serum torbası: damardaki basıncı yenecek en küçük yükseklik
        vars: { P: { values: [1500, 2000, 2400, 2500, 3000] } },
        answer: "P / (1000 * 10) * 100", decimals: 0, unit: "cm",
        distractors: ["P / 1000", "P / (1000 * 10)", "P / (1050 * 10) * 1000", "P / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 190), yt = 40, yk = 160;
          s.add(f.line(80, 20, 80, 186, "ln thick"), f.line(70, 26, 110, 26, "ln"), f.rect(94, yt - 8, 30, 40, "liq"), f.polyline([[94, yt - 8], [94, yt + 32], [124, yt + 32], [124, yt - 8], [94, yt - 8]]),
            f.polyline([[109, yt + 32], [112, 110], [150, 140], [230, yk]]), f.rect(200, yk, 110, 14, "obj", 7), f.circle(230, yk, 4, "obj"),
            f.text(312, yk - 32, FC(f, "damar: P = ", "vein: P = ", "Vene: P = ") + f.n(v.P) + " Pa", { a: "end", halo: true }),
            f.dashed(124, yt - 8, 160, yt - 8), f.dashed(160, yk, 226, yk), f.dimV(160, yt - 8, yk, "h = ?", false, true), f.text(130, yt + 14, FC(f, "serum", "IV bag", "Infusion"), { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Hastaya serum verilirken, iğnenin girdiği toplardamardaki kan basıncı (açık hava basıncının üstünde) {P} Pa'dır. Serumun damara akabilmesi için serum torbasındaki sıvının üst yüzeyi iğneden en az kaç cm yükseğe asılmalıdır? (Serumun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "While a patient receives an IV drip, the blood pressure in the vein where the needle enters is {P} Pa above atmospheric pressure. At least how many cm above the needle must the liquid surface in the IV bag be hung for the fluid to flow into the vein? (Density of the IV fluid 1000 kg/m³, g = 10 m/s²)",
          "Bei einer Infusion beträgt der Blutdruck in der Vene an der Einstichstelle {P} Pa über dem Luftdruck. Wie viele cm muss die Flüssigkeitsoberfläche im Infusionsbeutel mindestens über der Nadel hängen, damit die Flüssigkeit in die Vene fließt? (Dichte der Infusionslösung 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Sıvının iğnedeki basıncı damar basıncını geçmeli: d·g·h ≥ {P} Pa.", "The fluid pressure at the needle must exceed the vein pressure: ρ·g·h ≥ {P} Pa.", "Der Flüssigkeitsdruck an der Nadel muss den Venendruck übersteigen: ρ·g·h ≥ {P} Pa."),
          w("h = {P} / (1000·10) = {=P/10000:2} m = {=P/100} cm.", "h = {P} / (1000·10) = {=P/10000:2} m = {=P/100} cm.", "h = {P} / (1000·10) = {=P/10000:2} m = {=P/100} cm.")]),
      },
      { // k5 ters: iki sensör arasındaki fark ölçülür, sıvının özkütlesi
        vars: { rho: { values: [800, 900, 1200, 1300] }, dh: { values: [0.5, 1, 1.5, 2] } },
        answer: "rho", decimals: 0, unit: "kg/m³",
        distractors: ["rho * 10", "rho / 10 * dh", "1000", "rho * dh"],
        figure: (v, f) => derin(f, { kenar: true, cls: v.rho > 1000 ? "liq3" : "liq2", nokta: [[150, 30, "S₁"], [150, 30 + v.dh * 50, "S₂"]], olcu: [[120, 30, 30 + v.dh * 50, f.n(v.dh) + " m"]],
          ust: "P₂ − P₁ = " + f.n(v.rho * 10 * v.dh) + " Pa", ust2: "d = ?" }),
        text: X((w) => w("Bir depodaki sıvının içine, aynı düşey doğrultuda aralarında {dh} m bulunan iki basınç sensörü yerleştiriliyor. Alttaki sensörün gösterdiği basınç üsttekinden {=rho*10*dh} Pa fazladır. Sıvının özkütlesi kaç kg/m³'tür? (g = 10 m/s²)",
          "Two pressure sensors are placed in the liquid of a tank on the same vertical line, {dh} m apart. The lower sensor reads {=rho*10*dh} Pa more than the upper one. What is the density of the liquid, in kg/m³? (g = 10 m/s²)",
          "In die Flüssigkeit eines Tanks werden auf derselben Senkrechten zwei Drucksensoren im Abstand {dh} m gesetzt. Der untere zeigt {=rho*10*dh} Pa mehr als der obere. Wie groß ist die Dichte der Flüssigkeit, in kg/m³? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Aynı sıvıda ΔP = d·g·Δh; açık hava basıncı iki sensörde de aynıdır, farkta yok olur.", "In the same liquid ΔP = ρ·g·Δh; the air pressure is the same at both sensors and cancels in the difference.", "In derselben Flüssigkeit gilt ΔP = ρ·g·Δh; der Luftdruck wirkt auf beide Sensoren gleich und fällt in der Differenz heraus."),
          w("d = ΔP / (g·Δh) = {=rho*10*dh} / (10·{dh}) = {rho} kg/m³.", "ρ = ΔP / (g·Δh) = {=rho*10*dh} / (10·{dh}) = {rho} kg/m³.", "ρ = ΔP / (g·Δh) = {=rho*10*dh} / (10·{dh}) = {rho} kg/m³.")]),
      },
    ],
  });

  // ---------- Aile "basinc-seviye-artis" (9 | basinc | orta): kaba V hacmi eklenince taban basıncındaki artış ΔP = d·g·V/A ----------
  // kapEkle: üstten görünüşlü olmayan, yandan kap; eski ve yeni seviye kesik çizgiyle, eklenen hacim oku
  function kapEkle(f, o) {
    const s = f.svg(340, 190), x = 70, y = 30, w = 200, h = 140, l0 = o.l0 || 70, l1 = o.l1 || 100;
    s.add(f.kapSivi(x, y, w, h, l1, { kind: o.kind || "akvaryum", cls: o.cls || "liq", cls2: o.cls2, lh2: o.lh2 }));
    if (!o.lh2) s.add(f.dashed(x - 10, y + h - l0, x + w + 10, y + h - l0), f.text(x - 14, y + h - l0, FC(f, "önce", "before", "vorher"), { a: "end", cls: "mut", halo: true }),
      f.text(x - 14, y + h - l1, FC(f, "sonra", "after", "nachher"), { a: "end", cls: "mut", halo: true }));
    if (o.ek) s.add(o.ek);
    if (o.ust) s.add(f.text(20, 14, o.ust, { a: "start", cls: "mut", halo: true }));
    if (o.ust2) s.add(f.text(320, 14, o.ust2, { a: "end", cls: "mut", halo: true }));
    if (o.alt) s.add(f.text(170, 184, o.alt, { halo: true }));
    return s;
  }
  QB.add({
    id: "fiz9-basinc-seviye-artis-orta", subject: "fizik", topic: "basinc", grade: 9, level: 2,
    aile: "basinc-seviye-artis",
    unit: "Pa",
    scenarios: [
      { // k1 akvaryuma kova ile su eklenir
        vars: { V: { values: [20, 25, 30, 40, 50] }, A: { values: [0.2, 0.25, 0.4, 0.5] } },
        where: [E1("10 * V / A")],
        answer: "1000 * 10 * (V / 1000) / A", decimals: 1,
        distractors: ["1000 * 10 * V / A", "10 * V * A", "1000 * (V / 1000) / A", "100 * V / A"],
        figure: (v, f) => kapEkle(f, { ust: "+" + f.n(v.V) + " L " + FC(f, "su", "water", "Wasser"), ust2: FC(f, "taban alanı ", "base area ", "Grundfläche ") + f.n(v.A) + " m²", alt: "ΔP (" + FC(f, "taban", "base", "Boden") + ") = ?" }),
        text: X((w) => w("Taban alanı {A} m² olan dikdörtgen prizma biçimli bir akvaryuma {V} L su ekleniyor ve su taşmıyor. Akvaryumun tabanındaki su basıncı kaç Pa artar? (1 L = 0,001 m³; suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "{V} L of water is added to a rectangular aquarium with a base area of {A} m², and no water spills. By how much does the water pressure on the aquarium's base increase, in Pa? (1 L = 0.001 m³; density of water 1000 kg/m³, g = 10 m/s²)",
          "In ein quaderförmiges Aquarium mit {A} m² Grundfläche werden {V} L Wasser gegeben; nichts läuft über. Um wie viel steigt der Wasserdruck auf den Boden, in Pa? (1 L = 0,001 m³; Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Seviye artışı: Δh = V / A = {=V/1000:3} / {A} = {=V/1000/A:4} m.", "Rise in level: Δh = V / A = {=V/1000:3} / {A} = {=V/1000/A:4} m.", "Anstieg des Pegels: Δh = V / A = {=V/1000:3} / {A} = {=V/1000/A:4} m."),
          w("ΔP = d·g·Δh = 1000·10·{=V/1000/A:4} = {=10*V/A:1} Pa.", "ΔP = ρ·g·Δh = 1000·10·{=V/1000/A:4} = {=10*V/A:1} Pa.", "ΔP = ρ·g·Δh = 1000·10·{=V/1000/A:4} = {=10*V/A:1} Pa.")]),
      },
      { // k2 silindir biçimli depo musluktan dolar
        vars: { Q: { values: [10, 20, 30, 40] }, t: { values: [5, 10, 15] }, A: { values: [0.5, 1, 1.5, 2] } },
        where: [E1("10 * Q * t / A"), "Q * t / 1000 / A <= 1.2"],
        answer: "1000 * 10 * (Q * t / 1000) / A", decimals: 1,
        distractors: ["1000 * 10 * Q * t / A", "10 * Q / A", "10 * Q * t * A", "100 * Q * t / A"],
        figure: (v, f) => kapEkle(f, { kind: "beher", l0: 40, l1: 100, ust: f.n(v.Q) + " L/min · " + f.n(v.t) + " min", ust2: "A = " + f.n(v.A) + " m²", alt: "ΔP (" + FC(f, "taban", "base", "Boden") + ") = ?",
          ek: f.polyline([[150, 8], [150, 20], [170, 20]]) + f.line(170, 20, 170, 30, "liq-edge") }),
        text: X((w) => w("Taban alanı {A} m² olan silindir biçimli bir su deposuna, bir musluktan dakikada {Q} L su akıyor. Musluk {t} dakika açık kalırsa deponun tabanındaki su basıncı kaç Pa artar? (Su taşmıyor; 1 L = 0,001 m³; suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "A tap pours {Q} L of water per minute into a cylindrical water tank with a base area of {A} m². If the tap stays open for {t} minutes, by how much does the water pressure on the base increase, in Pa? (No water spills; 1 L = 0.001 m³; density of water 1000 kg/m³, g = 10 m/s²)",
          "Aus einem Hahn fließen {Q} L Wasser pro Minute in einen zylindrischen Wassertank mit {A} m² Grundfläche. Um wie viel steigt der Wasserdruck auf den Boden, wenn der Hahn {t} Minuten offen ist, in Pa? (Nichts läuft über; 1 L = 0,001 m³; Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Eklenen hacim: V = {Q}·{t} = {=Q*t} L = {=Q*t/1000:3} m³.", "Added volume: V = {Q}·{t} = {=Q*t} L = {=Q*t/1000:3} m³.", "Zugeflossenes Volumen: V = {Q}·{t} = {=Q*t} L = {=Q*t/1000:3} m³."),
          w("Δh = V / A = {=Q*t/1000/A:4} m; ΔP = 1000·10·{=Q*t/1000/A:4} = {=10*Q*t/A:1} Pa.", "Δh = V / A = {=Q*t/1000/A:4} m; ΔP = 1000·10·{=Q*t/1000/A:4} = {=10*Q*t/A:1} Pa.", "Δh = V / A = {=Q*t/1000/A:4} m; ΔP = 1000·10·{=Q*t/1000/A:4} = {=10*Q*t/A:1} Pa.")]),
      },
      { // k3 dereceli kaba taş bırakılır: seviye yükselir
        vars: { V: { values: [40, 50, 60, 80, 100, 120] }, A: { values: [20, 25, 40, 50] } },
        where: [E1("100 * V / A")],
        answer: "1000 * 10 * (V / A) / 100", decimals: 1,
        distractors: ["1000 * 10 * V / A", "10 * V / A", "1000 * 10 * (V / A) / 1000", "1000 * V / A"],
        figure: (v, f) => kapEkle(f, { kind: "beher", l0: 70, l1: 96, ust: FC(f, "taş: ", "stone: ", "Stein: ") + f.n(v.V) + " cm³", ust2: FC(f, "taban alanı ", "base area ", "Grundfläche ") + f.n(v.A) + " cm²", alt: "ΔP (" + FC(f, "taban", "base", "Boden") + ") = ?",
          ek: f.poly([[150, 158], [158, 146], [176, 142], [190, 150], [186, 166], [160, 168]], "obj") }),
        text: X((w) => w("Taban alanı {A} cm² olan silindir biçimli bir ölçü kabındaki suya, hacmi {V} cm³ olan bir taş bırakılıyor; taş tamamen batıyor ve su taşmıyor. Kabın tabanındaki su basıncı kaç Pa artar? (Suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "A stone of volume {V} cm³ is dropped into the water in a cylindrical measuring jar with a base area of {A} cm²; the stone sinks completely and no water spills. By how much does the water pressure on the base of the jar increase, in Pa? (Density of water 1000 kg/m³, g = 10 m/s²)",
          "Ein Stein mit {V} cm³ Volumen wird in das Wasser eines zylindrischen Messgefäßes mit {A} cm² Grundfläche gelegt; er geht ganz unter, nichts läuft über. Um wie viel steigt der Wasserdruck auf den Gefäßboden, in Pa? (Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Taş, kendi hacmi kadar su yerinden eder: Δh = {V} / {A} = {=V/A:2} cm = {=V/A/100:4} m.", "The stone displaces its own volume of water: Δh = {V} / {A} = {=V/A:2} cm = {=V/A/100:4} m.", "Der Stein verdrängt sein eigenes Volumen: Δh = {V} / {A} = {=V/A:2} cm = {=V/A/100:4} m."),
          w("Suyun tabana yaptığı basınç artışı: ΔP = 1000·10·{=V/A/100:4} = {=100*V/A:1} Pa.", "Increase in the water pressure on the base: ΔP = 1000·10·{=V/A/100:4} = {=100*V/A:1} Pa.", "Zunahme des Wasserdrucks auf den Boden: ΔP = 1000·10·{=V/A/100:4} = {=100*V/A:1} Pa.")]),
      },
      { // k4 ters: basınç artışından eklenen hacim (L)
        vars: { A: { values: [0.2, 0.3, 0.4, 0.5] }, dh: { values: [0.02, 0.04, 0.05, 0.1] } },
        where: [E1("dh * A * 1000")],
        answer: "dh * A * 1000", decimals: 1, unit: "L",
        distractors: ["dh * A", "dh * 1000 / A", "dh * A * 100", "dh * A * 10000"],
        figure: (v, f) => kapEkle(f, { ust: FC(f, "taban alanı ", "base area ", "Grundfläche ") + f.n(v.A) + " m²", ust2: "ΔP (" + FC(f, "taban", "base", "Boden") + ") = " + f.n(10000 * v.dh) + " Pa", alt: "V = ?" }),
        text: X((w) => w("Taban alanı {A} m² olan dikdörtgen prizma biçimli bir akvaryuma bir miktar su eklendiğinde, akvaryumun tabanındaki su basıncı {=10000*dh} Pa artıyor. Eklenen su kaç litredir? (Su taşmıyor; suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "When some water is added to a rectangular aquarium with a base area of {A} m², the water pressure on its base rises by {=10000*dh} Pa. How many litres of water were added? (No water spills; density of water 1000 kg/m³, g = 10 m/s²)",
          "Nach Zugabe von Wasser in ein quaderförmiges Aquarium mit {A} m² Grundfläche steigt der Wasserdruck auf den Boden um {=10000*dh} Pa. Wie viele Liter Wasser wurden zugegeben? (Nichts läuft über; Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Δh = ΔP / (d·g) = {=10000*dh} / 10000 = {dh} m.", "Δh = ΔP / (ρ·g) = {=10000*dh} / 10000 = {dh} m.", "Δh = ΔP / (ρ·g) = {=10000*dh} / 10000 = {dh} m."),
          w("V = A·Δh = {A}·{dh} = {=A*dh:4} m³ = {=A*dh*1000:1} L.", "V = A·Δh = {A}·{dh} = {=A*dh:4} m³ = {=A*dh*1000:1} L.", "V = A·Δh = {A}·{dh} = {=A*dh:4} m³ = {=A*dh*1000:1} L.")]),
      },
      { // k5 su üstüne yağ dökülür: taban basıncı artışı (yağ 800)
        vars: { V: { values: [10, 16, 20, 40] }, A: { values: [0.2, 0.4, 0.5, 0.8] } },
        where: [E1("8 * V / A")],
        answer: "800 * 10 * (V / 1000) / A", decimals: 1,
        distractors: ["1000 * 10 * (V / 1000) / A", "800 * (V / 1000) / A", "800 * 10 * V / A", "80 * V / A"],
        figure: (v, f) => kapEkle(f, { cls: "liq", cls2: "liq2", l1: 80, lh2: 18, ust: "+" + f.n(v.V) + FC(f, " L zeytinyağı (d = 800 kg/m³)", " L olive oil (ρ = 800 kg/m³)", " L Olivenöl (ρ = 800 kg/m³)"), ust2: "A = " + f.n(v.A) + " m²",
          alt: "ΔP (" + FC(f, "taban", "base", "Boden") + ") = ?", ek: f.text(276, 84, FC(f, "yağ", "oil", "Öl"), { a: "start", halo: true }) + f.text(276, 130, FC(f, "su", "water", "Wasser"), { a: "start", halo: true }) }),
        text: X((w) => w("Taban alanı {A} m² olan dikdörtgen prizma biçimli bir kaptaki suyun üstüne {V} L zeytinyağı dökülüyor; yağ suyla karışmadan üstte bir katman oluşturuyor ve kaptan taşma olmuyor. Kabın tabanındaki sıvı basıncı kaç Pa artar? (Yağın özkütlesi 800 kg/m³, g = 10 m/s²)",
          "{V} L of olive oil is poured onto the water in a rectangular container with a base area of {A} m²; the oil forms a separate layer on top and nothing spills. By how much does the liquid pressure on the base increase, in Pa? (Density of the oil 800 kg/m³, g = 10 m/s²)",
          "Auf das Wasser in einem quaderförmigen Gefäß mit {A} m² Grundfläche werden {V} L Olivenöl gegossen; das Öl bildet oben eine eigene Schicht, nichts läuft über. Um wie viel steigt der Flüssigkeitsdruck auf den Boden, in Pa? (Dichte des Öls 800 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Yağ katmanının kalınlığı: h = V / A = {=V/1000:3} / {A} = {=V/1000/A:4} m.", "Thickness of the oil layer: h = V / A = {=V/1000:3} / {A} = {=V/1000/A:4} m.", "Dicke der Ölschicht: h = V / A = {=V/1000:3} / {A} = {=V/1000/A:4} m."),
          w("Taban basıncı bu katmanın basıncı kadar artar: ΔP = 800·10·{=V/1000/A:4} = {=8*V/A:1} Pa.", "The base pressure rises by this layer's pressure: ΔP = 800·10·{=V/1000/A:4} = {=8*V/A:1} Pa.", "Der Bodendruck steigt um den Druck dieser Schicht: ΔP = 800·10·{=V/1000/A:4} = {=8*V/A:1} Pa.")]),
      },
    ],
  });

  // ---------- Aile "basinc-mutlak" (9 | basinc | orta): açık hava basıncı + sıvı basıncı, P = P₀ + d·g·h ----------
  QB.add({
    id: "fiz9-basinc-mutlak-orta", subject: "fizik", topic: "basinc", grade: 9, level: 2,
    aile: "basinc-mutlak",
    unit: "kPa",
    scenarios: [
      { // k1 gölde dalgıç: toplam basınç
        vars: { h: { values: [5, 8, 12, 15, 18, 24] } },
        answer: "100 + 1000 * 10 * h / 1000", decimals: 0,
        distractors: ["1000 * 10 * h / 1000", "100 + h", "100 * h", "100 + 1000 * h / 1000"],
        figure: (v, f) => derin(f, { nokta: [[170, v.h * 5, "P = ?"]], olcu: [[130, 0, v.h * 5, f.n(v.h) + " m"]], ust: "P₀ = 100 kPa", ust2: FC(f, "tatlı su göl", "freshwater lake", "Süßwassersee") }),
        text: X((w) => w("Açık hava basıncının 100 kPa olduğu bir gölde bir dalgıç {h} m derinlikte yüzüyor. Dalgıcın bulunduğu noktadaki toplam basınç (açık hava basıncı ile su basıncının toplamı) kaç kPa'dır? (Suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "A diver swims at a depth of {h} m in a lake where the atmospheric pressure is 100 kPa. What is the total pressure (atmospheric plus water pressure) at the diver's position, in kPa? (Density of water 1000 kg/m³, g = 10 m/s²)",
          "Ein Taucher schwimmt in {h} m Tiefe in einem See, über dem der Luftdruck 100 kPa beträgt. Wie groß ist der Gesamtdruck (Luftdruck plus Wasserdruck) an seiner Stelle, in kPa? (Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Su basıncı: d·g·h = 1000·10·{h} = {=10000*h} Pa = {=10*h} kPa.", "Water pressure: ρ·g·h = 1000·10·{h} = {=10000*h} Pa = {=10*h} kPa.", "Wasserdruck: ρ·g·h = 1000·10·{h} = {=10000*h} Pa = {=10*h} kPa."),
          w("Toplam: P = P₀ + d·g·h = 100 + {=10*h} = {=100+10*h} kPa.", "Total: P = P₀ + ρ·g·h = 100 + {=10*h} = {=100+10*h} kPa.", "Gesamt: P = P₀ + ρ·g·h = 100 + {=10*h} = {=100+10*h} kPa.")]),
      },
      { // k2 toplam basıncın P₀'ın n katı olduğu derinlik
        vars: { n: { values: [1.5, 2, 2.5, 3, 4] } },
        answer: "(n - 1) * 100000 / (1000 * 10)", decimals: 1, unit: "m",
        distractors: ["n * 100000 / (1000 * 10)", "(n - 1) * 100", "n * 10 - 1", "(n + 1) * 10"],
        figure: (v, f) => derin(f, { nokta: [[170, (v.n - 1) * 46, "P = " + f.n(v.n) + "·P₀"]], olcu: [[130, 0, (v.n - 1) * 46, "h = ?"]], ust: "P₀ = 100 kPa", ust2: FC(f, "baraj gölü", "reservoir", "Stausee") }),
        text: X((w) => w("Açık hava basıncının 100 kPa olduğu bir baraj gölünde, toplam basıncın (açık hava + su) açık hava basıncının {n} katı olduğu derinlik kaç metredir? (Suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "In a reservoir where the atmospheric pressure is 100 kPa, at what depth is the total pressure (air + water) {n} times the atmospheric pressure, in m? (Density of water 1000 kg/m³, g = 10 m/s²)",
          "In welcher Tiefe beträgt in einem Stausee bei 100 kPa Luftdruck der Gesamtdruck (Luft + Wasser) das {n}-Fache des Luftdrucks, in m? (Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("P₀ + d·g·h = {n}·P₀ → d·g·h = ({n} − 1)·P₀ = {=(n-1)*100:1} kPa.", "P₀ + ρ·g·h = {n}·P₀ → ρ·g·h = ({n} − 1)·P₀ = {=(n-1)*100:1} kPa.", "P₀ + ρ·g·h = {n}·P₀ → ρ·g·h = ({n} − 1)·P₀ = {=(n-1)*100:1} kPa."),
          w("h = {=(n-1)*100000} / (1000·10) = {=(n-1)*10:1} m.", "h = {=(n-1)*100000} / (1000·10) = {=(n-1)*10:1} m.", "h = {=(n-1)*100000} / (1000·10) = {=(n-1)*10:1} m.")]),
      },
      { // k3 dağ gölü: yüzeydeki basınç düşük; derinlikteki basıncın yüzeydekine oranı
        vars: { h: { values: [2, 4, 6, 8, 12, 16] } },
        answer: "(80 + 10 * h) / 80", decimals: 2, unit: "",
        distractors: ["(100 + 10 * h) / 100", "10 * h / 80", "(80 + h) / 80", "80 / (80 + 10 * h)"],
        figure: (v, f) => {
          const s = derin(f, { nokta: [[170, 20 + v.h * 7, FC(f, "dip", "bottom", "Grund")]], olcu: [[130, 0, 20 + v.h * 7, f.n(v.h) + " m"]], ust: "P₀ = 80 kPa", ust2: FC(f, "P(dip) / P(yüzey) = ?", "P(bottom) / P(surface) = ?", "P(Grund) / P(Oberfläche) = ?") });
          return s.add(f.poly([[150, 40], [172, 22], [186, 30], [200, 40]], "obj"));
        },
        text: X((w) => w("Deniz seviyesinden yüksekteki bir dağ gölünün yüzeyinde açık hava basıncı 80 kPa'dır. Gölün {h} m derinliğindeki bir noktadaki toplam basıncın, göl yüzeyindeki basınca oranı kaçtır? (Suyun özkütlesi 1000 kg/m³, g = 10 m/s²)",
          "At the surface of a mountain lake high above sea level the atmospheric pressure is 80 kPa. What is the ratio of the total pressure at a point {h} m deep in the lake to the pressure at its surface? (Density of water 1000 kg/m³, g = 10 m/s²)",
          "An der Oberfläche eines hoch gelegenen Bergsees beträgt der Luftdruck 80 kPa. Wie groß ist das Verhältnis des Gesamtdrucks in {h} m Tiefe zum Druck an der Oberfläche? (Dichte von Wasser 1000 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Dipteki toplam basınç: 80 + 10·{h} = {=80+10*h} kPa (her 1 m su 10 kPa ekler).", "Total pressure at depth: 80 + 10·{h} = {=80+10*h} kPa (each metre of water adds 10 kPa).", "Gesamtdruck in der Tiefe: 80 + 10·{h} = {=80+10*h} kPa (jeder Meter Wasser bringt 10 kPa)."),
          w("Oran: {=80+10*h} / 80 = {=(80+10*h)/80:2}.", "Ratio: {=80+10*h} / 80 = {=(80+10*h)/80:2}.", "Verhältnis: {=80+10*h} / 80 = {=(80+10*h)/80:2}.")]),
      },
      { // k4 ters: tank tabanındaki mutlak basınçtan yağ yüksekliği
        vars: { h: { values: [1.5, 2, 2.5, 3, 4, 5] } },
        answer: "h", decimals: 1, unit: "m",
        distractors: ["(100 + 8 * h) / 8", "8 * h / 10", "(100 + 8 * h) / 10 - 10", "h * 1.25"],
        figure: (v, f) => derin(f, { kenar: true, cls: "liq2", nokta: [[176, 130, "P = " + f.n(100 + 8 * v.h) + " kPa"]], olcu: [[140, 0, 136, "h = ?"]], ust: "P₀ = 100 kPa", ust2: FC(f, "yağ: d = 800 kg/m³", "oil: ρ = 800 kg/m³", "Öl: ρ = 800 kg/m³") }),
        text: X((w) => w("Üstü açık bir yağ tankının tabanına yerleştirilen bir sensör, açık hava basıncı dahil toplam basıncı {=100+8*h} kPa olarak ölçüyor. Açık hava basıncı 100 kPa olduğuna göre tanktaki yağın yüksekliği kaç m'dir? (Yağın özkütlesi 800 kg/m³, g = 10 m/s²)",
          "A sensor on the bottom of an open oil tank measures the total pressure, including atmospheric pressure, as {=100+8*h} kPa. The atmospheric pressure is 100 kPa. What is the height of the oil in the tank, in m? (Density of the oil 800 kg/m³, g = 10 m/s²)",
          "Ein Sensor am Boden eines offenen Öltanks misst den Gesamtdruck einschließlich Luftdruck zu {=100+8*h} kPa. Der Luftdruck beträgt 100 kPa. Wie hoch steht das Öl im Tank, in m? (Dichte des Öls 800 kg/m³, g = 10 m/s²)")),
        steps: X((w) => [
          w("Yağın basıncı: {=100+8*h} − 100 = {=8*h:1} kPa = {=8000*h} Pa.", "Pressure of the oil: {=100+8*h} − 100 = {=8*h:1} kPa = {=8000*h} Pa.", "Druck des Öls: {=100+8*h} − 100 = {=8*h:1} kPa = {=8000*h} Pa."),
          w("h = {=8000*h} / (800·10) = {h} m.", "h = {=8000*h} / (800·10) = {h} m.", "h = {=8000*h} / (800·10) = {h} m.")]),
      },
      { // k5 denizaltı penceresi: içerisi P₀'da; pencereye etki eden net kuvvet (kN)
        vars: { h: { values: [40, 50, 80, 100, 150] }, A: { values: [0.04, 0.05, 0.08, 0.1] } },
        where: [E1("10.3 * h * A")],
        answer: "1030 * 10 * h * A / 1000", decimals: 1, unit: "kN",
        distractors: ["(100000 + 1030 * 10 * h) * A / 1000", "1030 * 10 * h / A / 1000", "1000 * 10 * h * A / 100", "1030 * h * A / 1000"],
        figure: (v, f) => {
          const s = derin(f, { cls: "liq", ust: FC(f, "deniz suyu: d = 1030 kg/m³", "sea water: ρ = 1030 kg/m³", "Meerwasser: ρ = 1030 kg/m³"), ust2: "F (net) = ?", olcu: [[60, 0, 100, f.n(v.h) + " m"]] });
          return s.add(f.rect(110, 120, 170, 40, "obj", 20), f.rect(170, 104, 40, 18, "obj", 4), f.circle(150, 140, 9, "ghost"), f.text(166, 140, "A = " + f.n(v.A) + " m²", { a: "start", size: 12, halo: true }), f.dashed(60, 140, 140, 140));
        },
        text: X((w) => w("Bir denizaltı {h} m derinlikte ilerliyor; içindeki hava basıncı açık hava basıncına eşit tutuluyor. Denizaltının alanı {A} m² olan yan penceresine deniz suyu ve içerideki hava tarafından etki eden net kuvvetin büyüklüğü kaç kN'dur? (Deniz suyunun özkütlesi 1030 kg/m³, g = 10 m/s²; pencere boyunca derinlik farkını ihmal ediniz.)",
          "A submarine travels at a depth of {h} m; the air pressure inside is kept equal to atmospheric pressure. What is the magnitude of the net force exerted on its side window of area {A} m² by the sea water and the air inside, in kN? (Density of sea water 1030 kg/m³, g = 10 m/s²; ignore the change in depth across the window.)",
          "Ein U-Boot fährt in {h} m Tiefe; innen wird der Luftdruck gleich dem äußeren Luftdruck gehalten. Wie groß ist die resultierende Kraft von Meerwasser und Innenluft auf sein Seitenfenster mit {A} m² Fläche, in kN? (Dichte von Meerwasser 1030 kg/m³, g = 10 m/s²; Tiefenunterschied über das Fenster vernachlässigen.)")),
        steps: X((w) => [
          w("Dışarıda P₀ + d·g·h, içeride P₀; net basınç farkı yalnız su basıncıdır: 1030·10·{h} = {=10300*h} Pa.", "Outside P₀ + ρ·g·h, inside P₀; the net pressure difference is just the water pressure: 1030·10·{h} = {=10300*h} Pa.", "Außen P₀ + ρ·g·h, innen P₀; der resultierende Druckunterschied ist nur der Wasserdruck: 1030·10·{h} = {=10300*h} Pa."),
          w("F = ΔP·A = {=10300*h}·{A} = {=10300*h*A} N ≈ {=10.3*h*A:1} kN.", "F = ΔP·A = {=10300*h}·{A} = {=10300*h*A} N ≈ {=10.3*h*A:1} kN.", "F = ΔP·A = {=10300*h}·{A} = {=10300*h*A} N ≈ {=10.3*h*A:1} kN.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
