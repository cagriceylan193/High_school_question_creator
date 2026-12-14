// FİZİK · basınç (Maarif 9) — aile101 (#156): yükseklikle açık hava basıncının değişimi ve
// keskin uçlu araçlarda katı basıncı (kolay).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile101.js) yeniden hesaplar. g = 10 N/kg.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const etiketler = (s, f, x, y0, et, dy = 20) => et.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true })));
  const yakin = (w) => w(" (Bu yükseklik aralığında havanın özkütlesi sabit kabul edilecek.)", " (Assume that the density of air is constant over this height range.)", " (Die Dichte der Luft wird in diesem Höhenbereich als konstant angenommen.)");

  // ---------- 1) fiz9-basinc-yukseklik-acik-hava-kolay: ΔP = ρ_hava · g · Δh ----------
  QB.add({
    id: "fiz9-basinc-yukseklik-acik-hava-kolay", subject: "fizik", topic: "basinc", grade: 9, level: 1,
    aile: "a101-basinc-irtifa", outcome: "FİZ.9.3.4", beceri: ["KB2.10"], decimals: 1, unit: "kPa",
    scenarios: [
      { // k1 gökdelenin çatısı ile zemini arasındaki basınç farkı
        vars: { h: { values: [250, 300, 400, 500] } },
        answer: "0.012 * h", distractors: ["10 * h", "0.0012 * h", "0.12 * h", "0.024 * h"],
        figure: (v, f) => {
          const s = f.svg(400, 200);
          s.add(f.ground(20, 380, 190), f.yapi(150, 190, "bina", { w: 70, h: 110 + v.h / 5, kat: 8 }), f.dimV(240, 190, 190 - (110 + v.h / 5), "h = " + f.n(v.h) + " m"));
          etiketler(s, f, 270, 60, [FC(f, "hava: 1,2 kg/m³", "air: 1.2 kg/m³", "Luft: 1,2 kg/m³"), "ΔP = ?"]);
          return s;
        },
        text: X((w) => w("Yüksekliği {h} m olan bir gökdelenin zemininde ve çatısında açık hava basıncı ölçülüyor. Havanın özkütlesi 1,2 kg/m³ olduğuna göre çatıdaki açık hava basıncı zemindekinden kaç kPa azdır? (g = 10 N/kg)" + yakin(w),
          "The atmospheric pressure is measured at the ground floor and on the roof of a skyscraper {h} m tall. The density of air is 1.2 kg/m³. By how many kPa is the atmospheric pressure on the roof lower than at the ground? (g = 10 N/kg)" + yakin(w),
          "Am Fuß und auf dem Dach eines {h} m hohen Wolkenkratzers wird der Luftdruck gemessen. Die Dichte der Luft beträgt 1,2 kg/m³. Um wie viel kPa ist der Luftdruck auf dem Dach kleiner als am Boden? (g = 10 N/kg)" + yakin(w))),
        steps: X((w) => [
          w("Aradaki hava sütununun basıncı: ΔP = ρ·g·h = 1,2 · 10 · {h} = {=12*h:0} Pa.", "Pressure of the air column in between: ΔP = ρ·g·h = 1.2 · 10 · {h} = {=12*h:0} Pa.", "Druck der Luftsäule dazwischen: ΔP = ρ·g·h = 1,2 · 10 · {h} = {=12*h:0} Pa."),
          w("{=12*h:0} Pa = {=0.012*h:1} kPa.", "{=12*h:0} Pa = {=0.012*h:1} kPa.", "{=12*h:0} Pa = {=0.012*h:1} kPa.")]),
      },
      { // k2 teleferikle yükselirken basınç azalması
        vars: { h: { values: [200, 400, 600, 800] } },
        answer: "0.011 * h", distractors: ["0.0011 * h", "0.11 * h", "0.012 * h", "0.022 * h"],
        figure: (v, f) => {
          const s = f.svg(400, 200), y2 = 130 - v.h / 8;
          s.add(f.ground(20, 120, 180), f.poly([[120, 180], [330, y2 + 30], [380, y2 + 30], [380, 180]], "ghost"), f.yapi(60, 180, "teleferik", { x2: 340, y2, t: 0.45 }));
          s.add(f.dimV(372, 150, y2, "Δh", true, true), f.line(40, 150, 380, 150, "dash"));
          etiketler(s, f, 30, 30, ["Δh = " + f.n(v.h) + " m", FC(f, "hava: 1,1 kg/m³", "air: 1.1 kg/m³", "Luft: 1,1 kg/m³"), "ΔP = ?"]);
          return s;
        },
        text: X((w) => w("Bir teleferik kabini alt istasyondan, {h} m daha yüksekteki üst istasyona çıkıyor. Bu yüksekliklerde havanın ortalama özkütlesi 1,1 kg/m³ olduğuna göre kabinin dışındaki açık hava basıncı kaç kPa azalır? (g = 10 N/kg)" + yakin(w),
          "A cable-car cabin rises from the lower station to the upper station, which is {h} m higher. At these altitudes the average density of air is 1.1 kg/m³. By how many kPa does the atmospheric pressure outside the cabin decrease? (g = 10 N/kg)" + yakin(w),
          "Eine Seilbahnkabine fährt von der Tal- zur Bergstation, die {h} m höher liegt. In diesen Höhen beträgt die mittlere Dichte der Luft 1,1 kg/m³. Um wie viel kPa nimmt der Luftdruck außerhalb der Kabine ab? (g = 10 N/kg)" + yakin(w))),
        steps: X((w) => [
          w("ΔP = ρ·g·Δh = 1,1 · 10 · {h} = {=11*h:0} Pa.", "ΔP = ρ·g·Δh = 1.1 · 10 · {h} = {=11*h:0} Pa.", "ΔP = ρ·g·Δh = 1,1 · 10 · {h} = {=11*h:0} Pa."),
          w("{=11*h:0} Pa = {=0.011*h:1} kPa azalır.", "{=11*h:0} Pa = {=0.011*h:1} kPa decrease.", "{=11*h:0} Pa = {=0.011*h:1} kPa Abnahme.")]),
      },
      { // k3 maden kuyusunda aşağı inerken basınç artışı
        vars: { h: { values: [200, 400, 600, 800] } },
        answer: "0.0125 * h", distractors: ["0.00125 * h", "0.125 * h", "0.012 * h", "0.025 * h"],
        figure: (v, f) => {
          const s = f.svg(400, 200), H = 60 + v.h / 8;
          s.add(f.ground(20, 380, 40), f.yapi(170, 40, "kuyu", { h: H, kabin: H - 24 }), f.dimV(130, 40, 40 + H, "h = " + f.n(v.h) + " m", true, true));
          etiketler(s, f, 250, 80, [FC(f, "hava: 1,25 kg/m³", "air: 1.25 kg/m³", "Luft: 1,25 kg/m³"), FC(f, "artış: ? kPa", "increase: ? kPa", "Zunahme: ? kPa")]);
          return s;
        },
        text: X((w) => w("Bir maden asansörü, kuyunun ağzından {h} m derindeki galeriye iniyor. Kuyudaki havanın ortalama özkütlesi 1,25 kg/m³ olduğuna göre galerideki açık hava basıncı kuyunun ağzındakinden kaç kPa fazladır? (g = 10 N/kg)" + yakin(w),
          "A mine lift descends from the top of the shaft to a gallery {h} m below. The average density of the air in the shaft is 1.25 kg/m³. By how many kPa is the air pressure in the gallery higher than at the top of the shaft? (g = 10 N/kg)" + yakin(w),
          "Ein Förderkorb fährt von der Schachtöffnung zu einer {h} m tiefer gelegenen Strecke hinab. Die mittlere Dichte der Luft im Schacht beträgt 1,25 kg/m³. Um wie viel kPa ist der Luftdruck in der Strecke größer als an der Schachtöffnung? (g = 10 N/kg)" + yakin(w))),
        steps: X((w) => [
          w("Aşağı inildikçe üstteki hava sütunu uzar: ΔP = ρ·g·h = 1,25 · 10 · {h} = {=12.5*h:0} Pa.", "Going down, the air column above gets taller: ΔP = ρ·g·h = 1.25 · 10 · {h} = {=12.5*h:0} Pa.", "Beim Abstieg wird die Luftsäule darüber höher: ΔP = ρ·g·h = 1,25 · 10 · {h} = {=12.5*h:0} Pa."),
          w("{=12.5*h:0} Pa = {=0.0125*h:1} kPa fazladır.", "{=12.5*h:0} Pa = {=0.0125*h:1} kPa higher.", "{=12.5*h:0} Pa = {=0.0125*h:1} kPa größer.")]),
      },
      { // k4 cıvalı barometrenin okuması tepede kaç mm düşer
        unit: "mm", decimals: 0,
        vars: { h: { values: [170, 340, 510, 680] } },
        answer: "1.2 * h / 13.6", distractors: ["12 * h / 13.6", "0.12 * h / 13.6", "1.2 * h", "h / 13.6"],
        figure: (v, f) => {
          const s = f.svg(400, 200);
          s.add(f.ground(20, 380, 180), f.poly([[160, 180], [290, 110], [380, 110], [380, 180]], "ghost"));
          s.add(f.barometre(70, 180, 88, { L: 112 }), f.barometre(335, 110, 80, { L: 92 }));
          s.add(f.dimV(276, 180, 110, "h = " + f.n(v.h) + " m", true, true));
          etiketler(s, f, 120, 24, [FC(f, "hava: 1,2 kg/m³", "air: 1.2 kg/m³", "Luft: 1,2 kg/m³"), FC(f, "cıva: 13,6 g/cm³", "mercury: 13.6 g/cm³", "Quecksilber: 13,6 g/cm³"), FC(f, "zirvede düşüş: ? mm", "drop at summit: ? mm", "Abfall am Gipfel: ? mm")]);
          s.add(f.text(20, 14, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "start", size: 10, cls: "mut" }));
          return s;
        },
        text: X((w) => w("Cıvalı bir barometre bir tepenin eteğinden, {h} m yüksekteki zirvesine taşınıyor. Havanın özkütlesi 1,2 kg/m³, cıvanın özkütlesi 13,6 g/cm³ olduğuna göre barometredeki cıva sütunu kaç mm kısalır? (g = 10 N/kg)" + yakin(w),
          "A mercury barometer is carried from the foot of a hill to its summit, {h} m higher. The density of air is 1.2 kg/m³ and the density of mercury is 13.6 g/cm³. By how many mm does the mercury column in the barometer become shorter? (g = 10 N/kg)" + yakin(w),
          "Ein Quecksilberbarometer wird vom Fuß eines Hügels auf seinen {h} m höheren Gipfel getragen. Die Dichte der Luft beträgt 1,2 kg/m³, die von Quecksilber 13,6 g/cm³. Um wie viele mm wird die Quecksilbersäule kürzer? (g = 10 N/kg)" + yakin(w))),
        steps: X((w) => [
          w("Açık hava basıncındaki azalma: ΔP = 1,2 · 10 · {h} = {=12*h:0} Pa.", "Decrease in atmospheric pressure: ΔP = 1.2 · 10 · {h} = {=12*h:0} Pa.", "Abnahme des Luftdrucks: ΔP = 1,2 · 10 · {h} = {=12*h:0} Pa."),
          w("Cıva sütunu: Δh = ΔP/(ρ<sub>cıva</sub>·g) = {=12*h:0}/(13600 · 10) = {=12*h/136000:3} m = {=1.2*h/13.6:0} mm.", "Mercury column: Δh = ΔP/(ρ<sub>Hg</sub>·g) = {=12*h:0}/(13600 · 10) = {=12*h/136000:3} m = {=1.2*h/13.6:0} mm.", "Quecksilbersäule: Δh = ΔP/(ρ<sub>Hg</sub>·g) = {=12*h:0}/(13600 · 10) = {=12*h/136000:3} m = {=1.2*h/13.6:0} mm.")]),
      },
      { // k5 dronun basınç sensörü: yükselince ölçülen azalma (Pa)
        unit: "Pa", decimals: 0,
        vars: { h: { values: [50, 80, 120, 150] } },
        answer: "12 * h", distractors: ["1.2 * h", "120 * h", "10000 * h", "10 * h"],
        figure: (v, f) => {
          const s = f.svg(400, 200), y = 170 - v.h * 0.8;
          s.add(f.ground(20, 380, 180), f.dron(120, y, ""), f.dron(120, 172, ""), f.line(120, 166, 120, y + 8, "dash"), f.dimV(160, 172, y, "h = " + f.n(v.h) + " m"));
          s.add(f.ekran(250, 50, 120, 56, "ΔP = ?", FC(f, "basınç sensörü", "pressure sensor", "Drucksensor")), f.bulut(40, 40));
          s.add(f.text(250, 140, FC(f, "hava: 1,2 kg/m³", "air: 1.2 kg/m³", "Luft: 1,2 kg/m³"), { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir dron, üzerindeki basınç sensörüyle yüksekliğini ölçüyor. Dron yerden {h} m yukarı çıktığında sensörün ölçtüğü açık hava basıncı kaç Pa azalır? (Havanın özkütlesi 1,2 kg/m³, g = 10 N/kg)" + yakin(w),
          "A drone measures its altitude with an on-board pressure sensor. When the drone rises {h} m above the ground, by how many Pa does the atmospheric pressure measured by the sensor decrease? (Density of air 1.2 kg/m³, g = 10 N/kg)" + yakin(w),
          "Eine Drohne misst ihre Höhe mit einem eingebauten Drucksensor. Um wie viel Pa nimmt der vom Sensor gemessene Luftdruck ab, wenn die Drohne {h} m über den Boden steigt? (Dichte der Luft 1,2 kg/m³, g = 10 N/kg)" + yakin(w))),
        steps: X((w) => [
          w("Dronun altında kalan {h} m'lik hava sütunu artık sensörün üstünde değildir; azalma bu sütunun basıncı kadardır.", "The {h} m air column now below the drone no longer presses on the sensor; the decrease equals the pressure of this column.", "Die {h} m hohe Luftsäule unter der Drohne drückt nicht mehr auf den Sensor; die Abnahme ist gleich dem Druck dieser Säule."),
          w("ΔP = ρ·g·h = 1,2 · 10 · {h} = {=12*h:0} Pa.", "ΔP = ρ·g·h = 1.2 · 10 · {h} = {=12*h:0} Pa.", "ΔP = ρ·g·h = 1,2 · 10 · {h} = {=12*h:0} Pa.")]),
      },
    ],
  });

  // ---------- 2) fiz9-basinc-su-yukselme-kolay: basınçtan sıvının yükselebileceği yükseklik, h = P/(ρ·g) ----------
  const ACIK = (w) => w(" (Verilen basınç açık hava basıncının üstündeki kısımdır; sürtünme ve kayıplar önemsenmeyecek.)", " (The given pressure is the part above atmospheric pressure; friction and losses are neglected.)", " (Der angegebene Druck ist der Anteil über dem Luftdruck; Reibung und Verluste werden vernachlässigt.)");
  QB.add({
    id: "fiz9-basinc-su-yukselme-kolay", subject: "fizik", topic: "basinc", grade: 9, level: 1,
    aile: "a101-basinc-su-yukselme", outcome: "FİZ.9.3.3", beceri: ["KB2.10"], decimals: 0, unit: "m",
    scenarios: [
      { // k1 şehir şebekesi: zemindeki basınçla suyun çıkabileceği en yüksek nokta
        vars: { P: { values: [200, 250, 300, 350] } },
        answer: "P / 10", distractors: ["P", "P / 100", "P / 9", "P / 5"],
        figure: (v, f) => {
          const s = f.svg(400, 200), H = 40 + v.P / 3;
          s.add(f.ground(20, 380, 186), f.yapi(140, 186, "bina", { w: 70, h: H + 20, kat: 8 }), f.line(122, 186, 122, 186 - H, "ln thick"), f.dimV(110, 186, 186 - H, "h = ?", true, true));
          s.add(f.ekran(250, 100, 130, 56, "P = " + f.n(v.P) + " kPa", FC(f, "zemindeki boru", "pipe at ground", "Rohr am Boden")));
          return s;
        },
        text: X((w) => w("Bir binanın zemin katındaki ana su borusunda suyun basıncı {P} kPa ölçülüyor. Bu basınçla su, ana borudan en fazla kaç m yükseğe çıkabilir? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg)" + ACIK(w),
          "The water pressure in the main water pipe on the ground floor of a building is measured as {P} kPa. With this pressure, to what maximum height above the main pipe can the water rise, in m? (Density of water 1000 kg/m³, g = 10 N/kg)" + ACIK(w),
          "Im Hauptwasserrohr im Erdgeschoss eines Gebäudes wird ein Wasserdruck von {P} kPa gemessen. Bis zu welcher Höhe über dem Hauptrohr kann das Wasser mit diesem Druck höchstens steigen, in m? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg)" + ACIK(w))),
        steps: X((w) => [
          w("Su, sütununun basıncı borudaki basınca eşit olana dek yükselir: P = ρ·g·h.", "The water rises until the pressure of its column equals the pressure in the pipe: P = ρ·g·h.", "Das Wasser steigt, bis der Druck seiner Säule gleich dem Druck im Rohr ist: P = ρ·g·h."),
          w("h = P/(ρ·g) = {=P*1000:0}/(1000 · 10) = {=P/10:0} m.", "h = P/(ρ·g) = {=P*1000:0}/(1000 · 10) = {=P/10:0} m.", "h = P/(ρ·g) = {=P*1000:0}/(1000 · 10) = {=P/10:0} m.")]),
      },
      { // k2 bahçe fıskiyesi: ağızdaki basınçla düşey su hüzmesinin yüksekliği
        vars: { P: { values: [50, 80, 120, 150] } },
        answer: "P / 10", distractors: ["P", "P / 2", "P / 20", "P / 5"],
        figure: (v, f) => {
          const s = f.svg(400, 200), H = 30 + v.P * 0.8;
          s.add(f.ground(20, 380, 180), f.suYolu(160, 180, "fiskiye", { h: H }), f.dimV(196, 168, 180 - H, "h = ?", false, true));
          s.add(f.ekran(250, 120, 130, 56, "P = " + f.n(v.P) + " kPa", FC(f, "fıskiye ağzı", "nozzle", "Düse")));
          return s;
        },
        text: X((w) => w("Bir parktaki fıskiyenin ağzına gelen suyun basıncı {P} kPa'dır. Fıskiyeden düşey yukarı fışkıran su, ağızdan en fazla kaç m yükseğe çıkabilir? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg)" + ACIK(w),
          "The pressure of the water reaching the nozzle of a fountain in a park is {P} kPa. To what maximum height above the nozzle can the water shooting vertically upward rise, in m? (Density of water 1000 kg/m³, g = 10 N/kg)" + ACIK(w),
          "Der Druck des Wassers an der Düse eines Springbrunnens in einem Park beträgt {P} kPa. Bis zu welcher Höhe über der Düse kann das senkrecht nach oben spritzende Wasser höchstens steigen, in m? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg)" + ACIK(w))),
        steps: X((w) => [
          w("Ağızdaki basınç, suyu P = ρ·g·h bağıntısındaki h yüksekliğine kadar çıkarabilir.", "The pressure at the nozzle can lift the water up to the height h in P = ρ·g·h.", "Der Druck an der Düse kann das Wasser bis zur Höhe h in P = ρ·g·h heben."),
          w("h = {=P*1000:0} Pa/(1000 · 10) = {=P/10:0} m.", "h = {=P*1000:0} Pa/(1000 · 10) = {=P/10:0} m.", "h = {=P*1000:0} Pa/(1000 · 10) = {=P/10:0} m.")]),
      },
      { // k3 artezyen kuyusu: yeraltı suyunun borudaki yükselmesi
        vars: { P: { values: [30, 40, 60, 90] } },
        answer: "P / 10", distractors: ["P", "P / 2", "10 * P", "P / 5"],
        figure: (v, f) => {
          const s = f.svg(400, 200), H = 20 + v.P * 1.4;
          s.add(f.ground(20, 380, 170), f.rect(20, 180, 360, 18, "liq", 0), f.suYolu(160, 170, "boru", { h: H, L: H + 24 }), f.dimV(180, 170, 170 - H, "h = ?", false, true));
          s.add(f.ekran(250, 60, 130, 56, "P = " + f.n(v.P) + " kPa", FC(f, "kuyu ağzında", "at the wellhead", "am Brunnenkopf")), f.text(30, 194, FC(f, "basınçlı yeraltı suyu", "confined groundwater", "gespanntes Grundwasser"), { a: "start", size: 11, halo: true }));
          return s;
        },
        text: X((w) => w("Bir artezyen kuyusunda, kuyu ağzındaki suyun basıncı {P} kPa ölçülüyor. Kuyu ağzına dik olarak bağlanan uzun, üstü açık bir boruda su, kuyu ağzından kaç m yükseğe çıkar? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg)" + ACIK(w),
          "In an artesian well, the water pressure at the wellhead is measured as {P} kPa. In a long vertical pipe, open at the top and connected to the wellhead, how high above the wellhead does the water rise, in m? (Density of water 1000 kg/m³, g = 10 N/kg)" + ACIK(w),
          "In einem artesischen Brunnen wird am Brunnenkopf ein Wasserdruck von {P} kPa gemessen. Wie hoch über den Brunnenkopf steigt das Wasser in einem langen, oben offenen, senkrecht aufgesetzten Rohr, in m? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg)" + ACIK(w))),
        steps: X((w) => [
          w("Borudaki su sütunu durduğunda dibindeki basıncı kuyu ağzındaki basınca eşittir: ρ·g·h = {P} kPa.", "When the water column in the pipe comes to rest, the pressure at its bottom equals the wellhead pressure: ρ·g·h = {P} kPa.", "Wenn die Wassersäule im Rohr zur Ruhe kommt, ist der Druck an ihrem Fuß gleich dem Druck am Brunnenkopf: ρ·g·h = {P} kPa."),
          w("h = {=P*1000:0}/(1000 · 10) = {=P/10:0} m.", "h = {=P*1000:0}/(1000 · 10) = {=P/10:0} m.", "h = {=P*1000:0}/(1000 · 10) = {=P/10:0} m.")]),
      },
      { // k4 zeytinyağı fabrikası: pompa basıncıyla yağın çıkabileceği yükseklik
        vars: { P: { values: [54, 72, 90, 108] } },
        answer: "P / 9", distractors: ["P / 10", "P / 90", "P", "10 * P / 9"],
        figure: (v, f) => {
          const s = f.svg(400, 200), H = 20 + v.P * 1.2;
          s.add(f.ground(20, 380, 180), f.rect(96, 160, 56, 20, "obj", 3), f.suYolu(160, 166, "boru", { h: H - 10, L: H + 14, cls: "liq2" }), f.dimV(180, 166, 176 - H, "h = ?", false, true));
          s.add(f.ekran(250, 60, 130, 56, "P = " + f.n(v.P) + " kPa", FC(f, "pompa çıkışı", "pump outlet", "Pumpenausgang")), f.text(124, 174, FC(f, "pompa", "pump", "Pumpe"), { size: 10 }));
          s.add(f.text(250, 150, FC(f, "yağ: 900 kg/m³", "oil: 900 kg/m³", "Öl: 900 kg/m³"), { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir zeytinyağı fabrikasında pompanın çıkışındaki yağ basıncı {P} kPa'dır. Pompa, yağı düşey bir borudan en fazla kaç m yükseğe basabilir? (Zeytinyağının özkütlesi 900 kg/m³, g = 10 N/kg)" + ACIK(w),
          "In an olive-oil factory, the oil pressure at the pump outlet is {P} kPa. To what maximum height can the pump push the oil up a vertical pipe, in m? (Density of olive oil 900 kg/m³, g = 10 N/kg)" + ACIK(w),
          "In einer Olivenölfabrik beträgt der Öldruck am Pumpenausgang {P} kPa. Bis zu welcher Höhe kann die Pumpe das Öl in einem senkrechten Rohr höchstens drücken, in m? (Dichte von Olivenöl 900 kg/m³, g = 10 N/kg)" + ACIK(w))),
        steps: X((w) => [
          w("Yağ sütununun basıncı pompa basıncına eşit olana dek yükselir: P = ρ<sub>yağ</sub>·g·h.", "The oil column rises until its pressure equals the pump pressure: P = ρ<sub>oil</sub>·g·h.", "Die Ölsäule steigt, bis ihr Druck gleich dem Pumpendruck ist: P = ρ<sub>Öl</sub>·g·h."),
          w("h = {=P*1000:0}/(900 · 10) = {=P/9:0} m.", "h = {=P*1000:0}/(900 · 10) = {=P/9:0} m.", "h = {=P*1000:0}/(900 · 10) = {=P/9:0} m.")]),
      },
      { // k5 baraj cebri borusu: türbin girişindeki basınçtan göl yüzeyinin yüksekliği
        vars: { P: { values: [0.8, 1.2, 1.5, 2] } },
        answer: "100 * P", distractors: ["10 * P", "1000 * P", "120 * P", "50 * P"],
        figure: (v, f) => {
          const s = f.svg(400, 200), H = 60 + v.P * 50;
          s.add(f.ground(20, 380, 190), f.suYolu(200, 190, "baraj", { h: H, w: 150 }), f.dimV(186, 190, 190 - H, "h = ?", true, true));
          etiketler(s, f, 24, 40, [FC(f, "türbin girişinde:", "at the turbine inlet:", "am Turbineneinlass:"), "P = " + f.n(v.P) + " MPa"]); s.add(f.text(130, 166, FC(f, "türbin", "turbine", "Turbine"), { size: 11, cls: "mut" }));
          return s;
        },
        text: X((w) => w("Bir hidroelektrik santralinde, barajın dibinden türbine inen borudaki suyun türbin girişindeki basıncı {P} MPa'dır. Su akmıyorken baraj gölünün yüzeyi türbin girişinden kaç m yukarıdadır? (Suyun özkütlesi 1000 kg/m³, g = 10 N/kg; açık hava basıncı hesaba katılmayacak.)",
          "In a hydroelectric power plant, the pressure of the water at the turbine inlet, in the pipe running down from the base of the dam, is {P} MPa. When the water is not flowing, how many metres above the turbine inlet is the surface of the reservoir? (Density of water 1000 kg/m³, g = 10 N/kg; ignore atmospheric pressure.)",
          "In einem Wasserkraftwerk beträgt der Wasserdruck am Turbineneinlass in der vom Fuß der Staumauer herabführenden Leitung {P} MPa. Wie viele Meter über dem Turbineneinlass liegt die Oberfläche des Stausees, wenn das Wasser nicht fließt? (Dichte von Wasser 1000 kg/m³, g = 10 N/kg; Luftdruck nicht berücksichtigen.)")),
        steps: X((w) => [
          w("Durgun suda türbin girişindeki basınç göl yüzeyinden olan derinliğe bağlıdır: P = ρ·g·h; {P} MPa = {=P*1000000:0} Pa.", "In still water the pressure at the turbine inlet depends on the depth below the lake surface: P = ρ·g·h; {P} MPa = {=P*1000000:0} Pa.", "In ruhendem Wasser hängt der Druck am Turbineneinlass von der Tiefe unter der Seeoberfläche ab: P = ρ·g·h; {P} MPa = {=P*1000000:0} Pa."),
          w("h = {=P*1000000:0}/(1000 · 10) = {=100*P:0} m.", "h = {=P*1000000:0}/(1000 · 10) = {=100*P:0} m.", "h = {=P*1000000:0}/(1000 · 10) = {=100*P:0} m.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
