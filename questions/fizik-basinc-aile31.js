// FİZİK · basınç (Maarif 9, kolay) — aile-31 (#48): basınç birimleri dönüşümü, basınç oranları ("kaç katı"),
// lastik/kapak/piston basıncı ile kuvvet (F = P·A).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile31.js) yeniden hesaplar. g = 10 N/kg; su 1000 kg/m³.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // ibreli gösterge: (cx, cy) merkez, r yarıçap; ibre açısı a (derece, 0 = sol). et: kadran yazısı
  const dial = (f, cx, cy, r, et, a = 120) => {
    const t = (a * Math.PI) / 180;
    return f.circle(cx, cy, r) + f.line(cx, cy, cx - r * 0.72 * Math.cos(t), cy - r * 0.72 * Math.sin(t), "ln thick") + f.dot(cx, cy, 3) +
      f.text(cx, cy + r * 0.5, et, { cls: "b", size: 12, halo: true });
  };

  // ---------- 1) fiz9-basinc-birimler-donusum-kolay: bar, hPa, atm, N/cm², MPa ----------
  QB.add({
    id: "fiz9-basinc-birimler-donusum-kolay", subject: "fizik", topic: "basinc", grade: 9, level: 1,
    aile: "basinc-birimler", outcome: "FİZ.9.3.1", beceri: ["FBAB8"], decimals: 0, unit: "kPa",
    scenarios: [
      { // k1 bisiklet lastiği: bar → kPa
        vars: { b: { values: [2, 2.5, 3, 3.5, 4, 5, 6] } },
        answer: "100 * b", distractors: ["10 * b", "1000 * b", "100 * b + 100", "b / 10"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.ground(20, 320, 126), f.circle(80, 96, 30), f.circle(80, 96, 6), f.text(80, 140, FC(f, "lastik", "tyre", "Reifen"), { cls: "mut" }),
            f.line(110, 96, 200, 70, "ln thick"), f.rect(200, 60, 24, 66, "obj", 3), f.line(212, 60, 212, 36, "ln thick"), f.line(196, 36, 228, 36, "ln thick"),
            dial(f, 280, 82, 34, f.n(v.b) + " bar"), f.text(280, 34, FC(f, "pompa göstergesi", "pump gauge", "Pumpenmanometer"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir bisiklet pompasının göstergesi, lastikteki hava basıncını {b} bar olarak gösteriyor. 1 bar = 100 kPa olduğuna göre bu basınç kaç kPa'dır?",
          "The gauge of a bicycle pump shows the air pressure in the tyre as {b} bar. Since 1 bar = 100 kPa, what is this pressure in kPa?",
          "Das Manometer einer Fahrradpumpe zeigt den Luftdruck im Reifen mit {b} bar an. Wie groß ist dieser Druck in kPa, wenn 1 bar = 100 kPa ist?")),
        steps: X((w) => [
          w("1 bar = 100 kPa olduğundan bar değeri 100 ile çarpılır.", "Since 1 bar = 100 kPa, the value in bar is multiplied by 100.", "Wegen 1 bar = 100 kPa wird der bar-Wert mit 100 multipliziert."),
          w("P = {b} · 100 = {=100*b:0} kPa.", "P = {b} · 100 = {=100*b:0} kPa.", "P = {b} · 100 = {=100*b:0} kPa.")]),
      },
      { // k2 barometre: hPa → kPa
        unit: "kPa", decimals: 1,
        vars: { P: { values: [985, 1000, 1008, 1013, 1020, 1030] } },
        answer: "P / 10", distractors: ["P", "P * 10", "P / 100", "P / 10 + 10"],
        figure: (v, f) => {
          const s = f.svg(340, 150);
          s.add(f.line(120, 136, 240, 136, "ln thick"), f.line(180, 122, 180, 136, "ln thick"), dial(f, 180, 76, 46, f.n(v.P) + " hPa", 100),
            f.text(180, 14, FC(f, "barometre", "barometer", "Barometer"), { cls: "mut", halo: true }), f.text(180, 148, FC(f, "hava durumu istasyonu", "weather station", "Wetterstation"), { cls: "mut", size: 11, halo: true }));
          return s;
        },
        text: X((w) => w("Bir hava durumu istasyonundaki barometre, açık hava basıncını {P} hPa olarak ölçüyor. 1 hPa = 100 Pa olduğuna göre bu basınç kaç kPa'dır?",
          "A barometer at a weather station measures the atmospheric pressure as {P} hPa. Since 1 hPa = 100 Pa, what is this pressure in kPa?",
          "Ein Barometer einer Wetterstation misst den Luftdruck mit {P} hPa. Wie groß ist dieser Druck in kPa, wenn 1 hPa = 100 Pa ist?")),
        steps: X((w) => [
          w("{P} hPa = {P} · 100 Pa = {=100*P:0} Pa.", "{P} hPa = {P} · 100 Pa = {=100*P:0} Pa.", "{P} hPa = {P} · 100 Pa = {=100*P:0} Pa."),
          w("1 kPa = 1000 Pa olduğundan P = {=100*P:0} / 1000 = {=P/10:1} kPa.", "Since 1 kPa = 1000 Pa, P = {=100*P:0} / 1000 = {=P/10:1} kPa.", "Wegen 1 kPa = 1000 Pa ist P = {=100*P:0} / 1000 = {=P/10:1} kPa.")]),
      },
      { // k3 dalış tüpü: atm → MPa
        unit: "MPa", decimals: 1,
        vars: { A: { values: [150, 180, 200, 230, 300] } },
        answer: "A / 10", distractors: ["A", "A * 10", "A / 100", "A / 10 + 0.1"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.rect(60, 36, 54, 100, "obj", 14), f.rect(78, 20, 18, 16, "obj", 2), f.line(96, 28, 150, 28, "ln thick"), dial(f, 200, 70, 38, f.n(v.A) + " atm", 110),
            f.text(87, 90, FC(f, "tüp", "tank", "Flasche"), {}), f.text(200, 124, "1 atm ≈ 100 kPa", { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Dolu bir dalış tüpündeki hava basıncı {A} atm olarak okunuyor. 1 atm ≈ 100 kPa ve 1 MPa = 1000 kPa alınırsa tüpteki basınç yaklaşık kaç MPa'dır?",
          "The air pressure in a full diving cylinder reads {A} atm. Taking 1 atm ≈ 100 kPa and 1 MPa = 1000 kPa, what is the pressure in the cylinder in MPa, approximately?",
          "Der Luftdruck in einer vollen Tauchflasche beträgt {A} atm. Mit 1 atm ≈ 100 kPa und 1 MPa = 1000 kPa: Wie groß ist der Druck in der Flasche ungefähr in MPa?")),
        steps: X((w) => [
          w("{A} atm ≈ {A} · 100 kPa = {=100*A:0} kPa.", "{A} atm ≈ {A} · 100 kPa = {=100*A:0} kPa.", "{A} atm ≈ {A} · 100 kPa = {=100*A:0} kPa."),
          w("1 MPa = 1000 kPa olduğundan P = {=100*A:0} / 1000 = {=A/10:1} MPa.", "Since 1 MPa = 1000 kPa, P = {=100*A:0} / 1000 = {=A/10:1} MPa.", "Wegen 1 MPa = 1000 kPa ist P = {=100*A:0} / 1000 = {=A/10:1} MPa.")]),
      },
      { // k4 zemin dayanımı: N/cm² → kPa
        vars: { n: { values: [10, 15, 20, 25, 30, 40] } },
        answer: "10 * n", distractors: ["n", "100 * n", "n / 10", "1000 * n"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.zemin("kum", 20, 320, 118), f.rect(110, 70, 120, 48, "obj"), f.text(170, 94, FC(f, "temel", "footing", "Fundament"), {}),
            f.arrow(170, 22, 170, 66, "acc", 8), f.text(184, 40, FC(f, "yapı yükü", "building load", "Gebäudelast"), { a: "start", halo: true }),
            f.text(170, 140, FC(f, "zemin dayanımı: ", "bearing capacity: ", "Tragfähigkeit: ") + f.n(v.n) + " N/cm²", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir zemin etüdünde, bir arsadaki zeminin en fazla {n} N/cm²'lik basınca dayanabileceği belirleniyor. 1 N/cm² = 10 kPa olduğuna göre bu dayanım kaç kPa'dır?",
          "A soil survey finds that the ground on a building plot can withstand a pressure of at most {n} N/cm². Since 1 N/cm² = 10 kPa, what is this bearing capacity in kPa?",
          "Eine Baugrunduntersuchung ergibt, dass der Boden eines Grundstücks höchstens einen Druck von {n} N/cm² aushält. Wie groß ist diese Tragfähigkeit in kPa, wenn 1 N/cm² = 10 kPa ist?")),
        steps: X((w) => [
          w("1 N/cm² = 10 000 N/m² = 10 kPa'dır.", "1 N/cm² = 10 000 N/m² = 10 kPa.", "1 N/cm² = 10 000 N/m² = 10 kPa."),
          w("P = {n} · 10 = {=10*n:0} kPa.", "P = {n} · 10 = {=10*n:0} kPa.", "P = {n} · 10 = {=10*n:0} kPa.")]),
      },
      { // k5 hidrolik pres: MPa → bar
        unit: "bar", decimals: 0,
        vars: { M: { values: [10, 16, 20, 25, 32] } },
        answer: "10 * M", distractors: ["M", "100 * M", "M / 10", "1000 * M"],
        figure: (v, f) => {
          const s = f.svg(340, 160);
          s.add(f.rect(20, 80, 70, 54, "obj", 4), f.text(55, 107, FC(f, "pompa", "pump", "Pumpe"), {}), f.line(90, 100, 150, 100, "ln thick"),
            f.rect(150, 70, 56, 64, "obj"), f.rect(168, 40, 20, 30, "obj"), f.rect(140, 30, 80, 10, "obj"), f.ground(130, 240, 134),
            dial(f, 290, 74, 40, f.n(v.M) + " MPa", 105), f.text(178, 150, FC(f, "hidrolik pres", "hydraulic press", "Hydraulikpresse"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir hidrolik presin pompası, yağı {M} MPa basınçla silindire gönderiyor. 1 bar = 100 kPa ve 1 MPa = 1000 kPa olduğuna göre bu basınç kaç bar'dır?",
          "The pump of a hydraulic press sends oil into the cylinder at a pressure of {M} MPa. Since 1 bar = 100 kPa and 1 MPa = 1000 kPa, what is this pressure in bar?",
          "Die Pumpe einer Hydraulikpresse fördert Öl mit {M} MPa in den Zylinder. Wie groß ist dieser Druck in bar, wenn 1 bar = 100 kPa und 1 MPa = 1000 kPa ist?")),
        steps: X((w) => [
          w("{M} MPa = {M} · 1000 kPa = {=1000*M:0} kPa.", "{M} MPa = {M} · 1000 kPa = {=1000*M:0} kPa.", "{M} MPa = {M} · 1000 kPa = {=1000*M:0} kPa."),
          w("1 bar = 100 kPa olduğundan P = {=1000*M:0} / 100 = {=10*M:0} bar.", "Since 1 bar = 100 kPa, P = {=1000*M:0} / 100 = {=10*M:0} bar.", "Wegen 1 bar = 100 kPa ist P = {=1000*M:0} / 100 = {=10*M:0} bar.")]),
      },
    ],
  });

  // ---------- 2) fiz9-basinc-katlari-oran-kolay: basınç ya da kuvvet kaç katına çıkar ----------
  QB.add({
    id: "fiz9-basinc-katlari-oran-kolay", subject: "fizik", topic: "basinc", grade: 9, level: 1,
    aile: "basinc-katlari", outcome: "FİZ.9.3.2", beceri: ["FBAB8"], decimals: 1, unit: "kat",
    scenarios: [
      { // k1 devrilen sandık: alan küçülür, basınç artar
        vars: { A1: { values: [200, 300, 400, 600] }, A2: { values: [50, 100, 150] } },
        where: ["A1 > A2", isInt("2 * A1 / A2")],
        answer: "A1 / A2", distractors: ["A2 / A1", "(A1 / A2) * (A1 / A2)", "A1 - A2", "A1 / A2 + 1"],
        figure: (v, f) => {
          const s = f.svg(380, 180), w1 = 20 + v.A1 / 8, w2 = 20 + v.A2 / 8, h1 = Math.min(110, 3600 / w1), h2 = Math.min(110, 3600 / w2);
          s.add(f.ground(10, 370, 150), f.rect(30, 150 - h1, w1, h1, "obj"), f.text(30 + w1 / 2, 150 - h1 - 10, FC(f, "önce", "before", "vorher"), { size: 11 }),
            f.rect(250, 150 - h2, w2, h2, "obj"), f.text(250 + w2 / 2, 150 - h2 - 10, FC(f, "sonra", "after", "nachher"), { size: 11 }),
            f.text(30 + w1 / 2, 168, "A₁ = " + f.n(v.A1) + " cm²", { size: 11 }), f.text(250 + w2 / 2, 168, "A₂ = " + f.n(v.A2) + " cm²", { size: 11 }),
            f.arrow(150, 100, 225, 100, "acc", 8), f.text(188, 86, FC(f, "devrilir", "tipped over", "gekippt"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir sandık, altındaki {A1} cm²'lik yüzeyi üzerinde yatay zeminde duruyor. Sandık devrilerek alanı {A2} cm² olan yüzeyi üzerine oturtuluyor. Sandığın zemine uyguladığı basınç kaç katına çıkar?",
          "A crate stands on a horizontal floor on its {A1} cm² face. It is then tipped over and rests on a face of area {A2} cm². By what factor does the pressure the crate exerts on the floor increase?",
          "Eine Kiste steht mit ihrer Fläche von {A1} cm² auf einem waagerechten Boden. Sie wird gekippt und steht dann auf einer Fläche von {A2} cm². Um das Wievielfache nimmt der Druck auf den Boden zu?")),
        steps: X((w) => [
          w("Ağırlık değişmediğinden kuvvet aynıdır; P = F/A olduğundan basınç alanla ters orantılıdır.", "The weight does not change, so the force is the same; since P = F/A the pressure is inversely proportional to the area.", "Das Gewicht bleibt gleich, die Kraft also auch; wegen P = F/A ist der Druck umgekehrt proportional zur Fläche."),
          w("P<sub>2</sub>/P<sub>1</sub> = A<sub>1</sub>/A<sub>2</sub> = {A1}/{A2} = {=A1/A2:1} kat.", "P<sub>2</sub>/P<sub>1</sub> = A<sub>1</sub>/A<sub>2</sub> = {A1}/{A2} = {=A1/A2:1} times.", "P<sub>2</sub>/P<sub>1</sub> = A<sub>1</sub>/A<sub>2</sub> = {A1}/{A2} = {=A1/A2:1}-fach.")]),
      },
      { // k2 dalgıç derinleşir: sıvı basıncı derinlikle orantılı
        vars: { h1: { values: [2, 3, 4, 5] }, h2: { values: [6, 8, 10, 12, 15] } },
        where: ["h2 > h1", isInt("2 * h2 / h1")],
        answer: "h2 / h1", distractors: ["h1 / h2", "(h2 / h1) * (h2 / h1)", "h2 - h1", "(h2 + 10) / (h1 + 10)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 9, y0 = 30;
          s.add(f.rect(40, y0, 230, 150, "liq"), f.line(40, y0, 270, y0, "liq-edge"), f.polyline([[40, 14], [40, y0 + 150], [270, y0 + 150], [270, 14]], "ln thick"),
            f.dot(240, y0 + k * v.h1, 4), f.dot(240, y0 + k * v.h2, 4), f.dimV(60, y0, y0 + k * v.h1, "h₁ = " + f.n(v.h1) + " m", false, true),
            f.dimV(130, y0, y0 + k * v.h2, "h₂ = " + f.n(v.h2) + " m", false, true), f.text(228, y0 + k * v.h1, "K", { cls: "b", halo: true, a: "end" }), f.text(228, y0 + k * v.h2, "L", { cls: "b", halo: true, a: "end" }));
          return s;
        },
        text: X((w) => w("Durgun bir gölde bir dalgıç önce yüzeyden {h1} m (K konumu), sonra yüzeyden {h2} m (L konumu) aşağıda bekliyor. Suyun dalgıca uyguladığı basınç (açık hava basıncı hariç) L konumunda K konumundakinin kaç katıdır?",
          "In a still lake a diver first waits {h1} m below the surface (position K) and then {h2} m below the surface (position L). How many times larger is the pressure of the water on the diver (excluding atmospheric pressure) at L than at K?",
          "In einem ruhigen See wartet ein Taucher zuerst {h1} m unter der Oberfläche (Position K), dann {h2} m unter der Oberfläche (Position L). Um das Wievielfache ist der Wasserdruck auf den Taucher (ohne Luftdruck) bei L größer als bei K?")),
        steps: X((w) => [
          w("Sıvı basıncı P = ρ·g·h olduğundan aynı sıvıda basınç yalnızca derinliğe bağlıdır.", "Liquid pressure P = ρ·g·h, so in the same liquid the pressure depends only on the depth.", "Flüssigkeitsdruck P = ρ·g·h, also hängt der Druck in derselben Flüssigkeit nur von der Tiefe ab."),
          w("P<sub>L</sub>/P<sub>K</sub> = h<sub>2</sub>/h<sub>1</sub> = {h2}/{h1} = {=h2/h1:1} kat.", "P<sub>L</sub>/P<sub>K</sub> = h<sub>2</sub>/h<sub>1</sub> = {h2}/{h1} = {=h2/h1:1} times.", "P<sub>L</sub>/P<sub>K</sub> = h<sub>2</sub>/h<sub>1</sub> = {h2}/{h1} = {=h2/h1:1}-fach.")]),
      },
      { // k3 iki sıvı, aynı derinlik: özkütle oranı
        decimals: 2,
        vars: { s: { min: 1, max: 5 }, r1: "pick(s, 800, 1000, 800, 1000, 900)", r2: "pick(s, 1000, 1200, 1200, 800, 1200)", h: { values: [2, 3, 4, 5] } },
        answer: "r2 / r1", distractors: ["r1 / r2", "(r2 / r1) * (r2 / r1)", "r2 - r1", "r2 / r1 + 1"],
        figure: (v, f) => {
          const c = (r) => (r === 1000 ? "liq" : r === 800 ? "liq2" : "liq3");
          const s = f.svg(360, 190);
          s.add(f.kapSivi(40, 24, 110, 130, 100, { kind: "akvaryum", cls: c(v.r1) }), f.kapSivi(210, 24, 110, 130, 100, { kind: "akvaryum", cls: c(v.r2) }),
            f.text(95, 170, "X: " + f.n(v.r1) + " kg/m³", { size: 11 }), f.text(265, 170, "Y: " + f.n(v.r2) + " kg/m³", { size: 11 }), f.text(180, 12, "h = " + f.n(v.h) + " m", { cls: "b" }));
          return s;
        },
        text: X((w) => w("Özkütlesi {r1} kg/m³ olan X sıvısı ile özkütlesi {r2} kg/m³ olan Y sıvısı, birbirinin aynı iki açık kapta ayrı ayrı {h} m yüksekliğe kadar doldurulmuştur. Y sıvısının kap tabanındaki basıncı, X sıvısınınkinin kaç katıdır?",
          "Liquid X of density {r1} kg/m³ and liquid Y of density {r2} kg/m³ are poured separately into two identical open containers up to a height of {h} m. How many times the pressure of liquid X on the container bottom is the pressure of liquid Y?",
          "Flüssigkeit X mit der Dichte {r1} kg/m³ und Flüssigkeit Y mit der Dichte {r2} kg/m³ werden getrennt in zwei gleiche offene Gefäße bis zur Höhe {h} m gefüllt. Das Wievielfache des Bodendrucks von X beträgt der Bodendruck von Y?")),
        steps: X((w) => [
          w("Aynı yükseklikte P = ρ·g·h olduğundan basınç oranı özkütle oranına eşittir (g ve h ortak).", "At the same height P = ρ·g·h, so the pressure ratio equals the density ratio (g and h are common).", "Bei gleicher Höhe ist P = ρ·g·h, das Druckverhältnis gleicht also dem Dichteverhältnis (g und h sind gleich)."),
          w("P<sub>Y</sub>/P<sub>X</sub> = {r2}/{r1} = {=r2/r1:2} kat.", "P<sub>Y</sub>/P<sub>X</sub> = {r2}/{r1} = {=r2/r1:2} times.", "P<sub>Y</sub>/P<sub>X</sub> = {r2}/{r1} = {=r2/r1:2}-fach.")]),
      },
      { // k4 iki kutu: ağırlık ve alan verilir, basınç oranı
        vars: { GK: { values: [60, 80, 120, 150] }, AK: { values: [100, 200, 300] }, GL: { values: [30, 40, 60] }, AL: { values: [100, 200, 400] } },
        where: ["GK / AK != GL / AL", isInt("2 * (GK / AK) / (GL / AL)")],
        answer: "(GK / AK) / (GL / AL)", distractors: ["(GL / AL) / (GK / AK)", "GK / GL", "AL / AK", "(GK / AK) / (GL / AL) + 1"],
        figure: (v, f) => {
          const s = f.svg(360, 180);
          const wK = 20 + v.AK / 4, hK = 24 + v.GK / 3, wL = 20 + v.AL / 4, hL = 24 + v.GL / 3;
          s.add(f.ground(10, 350, 130), f.rect(40, 130 - hK, wK, hK, "obj"), f.text(40 + wK / 2, 130 - hK / 2, "K", { cls: "b" }), f.text(40 + wK / 2, 148, "G = " + f.n(v.GK) + " N", { size: 11 }), f.text(40 + wK / 2, 162, "A = " + f.n(v.AK) + " cm²", { size: 11 }),
            f.rect(210, 130 - hL, wL, hL, "obj"), f.text(210 + wL / 2, 130 - hL / 2, "L", { cls: "b" }), f.text(210 + wL / 2, 148, "G = " + f.n(v.GL) + " N", { size: 11 }), f.text(210 + wL / 2, 162, "A = " + f.n(v.AL) + " cm²", { size: 11 }));
          return s;
        },
        text: X((w) => w("Ağırlığı {GK} N olan K kutusu zemine {AK} cm²'lik yüzeyiyle, ağırlığı {GL} N olan L kutusu ise {AL} cm²'lik yüzeyiyle oturuyor. K'nin zemine uyguladığı basınç, L'ninkinin kaç katıdır?",
          "Box K of weight {GK} N rests on the floor with a face of {AK} cm², and box L of weight {GL} N with a face of {AL} cm². How many times the pressure of L on the floor is the pressure of K?",
          "Kasten K mit {GK} N Gewichtskraft steht mit einer Fläche von {AK} cm² auf dem Boden, Kasten L mit {GL} N mit einer Fläche von {AL} cm². Das Wievielfache des Drucks von L beträgt der Druck von K auf den Boden?")),
        steps: X((w) => [
          w("P<sub>K</sub> = {GK}/{AK} = {=GK/AK:2} N/cm² ve P<sub>L</sub> = {GL}/{AL} = {=GL/AL:2} N/cm².", "P<sub>K</sub> = {GK}/{AK} = {=GK/AK:2} N/cm² and P<sub>L</sub> = {GL}/{AL} = {=GL/AL:2} N/cm².", "P<sub>K</sub> = {GK}/{AK} = {=GK/AK:2} N/cm² und P<sub>L</sub> = {GL}/{AL} = {=GL/AL:2} N/cm²."),
          w("P<sub>K</sub>/P<sub>L</sub> = {=GK/AK:2}/{=GL/AL:2} = {=(GK/AK)/(GL/AL):1} kat.", "P<sub>K</sub>/P<sub>L</sub> = {=GK/AK:2}/{=GL/AL:2} = {=(GK/AK)/(GL/AL):1} times.", "P<sub>K</sub>/P<sub>L</sub> = {=GK/AK:2}/{=GL/AL:2} = {=(GK/AK)/(GL/AL):1}-fach.")]),
      },
      { // k5 aynı sıvı, aynı derinlik, farklı taban alanı: kuvvet oranı
        vars: { A1: { values: [2, 3, 4] }, A2: { values: [6, 8, 12, 16] } },
        where: ["A2 > A1", isInt("2 * A2 / A1")],
        answer: "A2 / A1", distractors: ["A1 / A2", "(A2 / A1) * (A2 / A1)", "A2 - A1", "(A2 + A1) / A1"],
        figure: (v, f) => {
          const w1 = 40 + 4 * v.A1, w2 = 40 + 4 * v.A2, s = f.svg(380, 190);
          s.add(f.kapSivi(30, 24, w1, 120, 90, { kind: "akvaryum" }), f.kapSivi(210, 24, w2, 120, 90, { kind: "akvaryum" }),
            f.text(30 + w1 / 2, 160, "A₁ = " + f.n(v.A1) + " m²", { size: 11 }), f.text(210 + w2 / 2, 160, "A₂ = " + f.n(v.A2) + " m²", { size: 11 }), f.text(190, 10, FC(f, "aynı sıvı, aynı yükseklik", "same liquid, same height", "gleiche Flüssigkeit, gleiche Höhe"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Taban alanları {A1} m² ve {A2} m² olan, dik kenarlı iki depo aynı sıvıyla aynı yüksekliğe kadar doldurulmuştur. İkinci deponun tabanına sıvının uyguladığı kuvvet, birincininkinin kaç katıdır?",
          "Two straight-sided tanks with base areas {A1} m² and {A2} m² are filled with the same liquid to the same height. How many times the force that the liquid exerts on the bottom of the first tank is the force on the bottom of the second tank?",
          "Zwei Tanks mit senkrechten Wänden und den Grundflächen {A1} m² und {A2} m² sind mit derselben Flüssigkeit gleich hoch gefüllt. Das Wievielfache der Kraft auf den Boden des ersten Tanks beträgt die Kraft auf den Boden des zweiten?")),
        steps: X((w) => [
          w("Aynı sıvı ve aynı yükseklik: taban basıncı P = ρ·g·h iki depoda da aynıdır.", "Same liquid and same height: the bottom pressure P = ρ·g·h is the same in both tanks.", "Gleiche Flüssigkeit und Höhe: Der Bodendruck P = ρ·g·h ist in beiden Tanks gleich."),
          w("F = P·A olduğundan F<sub>2</sub>/F<sub>1</sub> = A<sub>2</sub>/A<sub>1</sub> = {A2}/{A1} = {=A2/A1:1} kat.", "Since F = P·A, F<sub>2</sub>/F<sub>1</sub> = A<sub>2</sub>/A<sub>1</sub> = {A2}/{A1} = {=A2/A1:1} times.", "Wegen F = P·A ist F<sub>2</sub>/F<sub>1</sub> = A<sub>2</sub>/A<sub>1</sub> = {A2}/{A1} = {=A2/A1:1}-fach.")]),
      },
    ],
  });

  // ---------- 3) fiz9-basinc-lastik-yuk-kolay: F = P · A (lastik, kapak, piston) ----------
  QB.add({
    id: "fiz9-basinc-lastik-yuk-kolay", subject: "fizik", topic: "basinc", grade: 9, level: 1,
    aile: "basinc-lastik", outcome: "FİZ.9.3.1", beceri: ["FBAB8"], decimals: 0, unit: "kg",
    scenarios: [
      { // k1 otomobil: dört lastik, kütle
        vars: { P: { values: [200, 220, 240] }, A: { values: [100, 120, 125, 150] } },
        where: [isInt("0.04 * P * A")],
        answer: "0.04 * P * A", distractors: ["0.01 * P * A", "0.4 * P * A", "0.04 * P * A / 2", "0.04 * P * A + 4"],
        figure: (v, f) => {
          const s = f.svg(360, 170);
          s.add(f.ground(10, 350, 120), f.car(100, 116, 150), f.text(176, 76, FC(f, "otomobil, 4 lastik", "car, 4 tyres", "Pkw, 4 Reifen"), { cls: "mut", halo: true }),
            f.text(176, 144, FC(f, "her lastik: ", "each tyre: ", "je Reifen: ") + "A = " + f.n(v.A) + " cm²", { size: 11 }), f.text(176, 24, FC(f, "lastik basıncı: ", "tyre pressure: ", "Reifendruck: ") + f.n(v.P) + " kPa", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir otomobilin her lastiğindeki hava basıncı {P} kPa'dır ve her lastik yola {A} cm²'lik alanla temas ediyor. Lastiklerin yolu iten toplam kuvveti otomobilin ağırlığına eşit olduğuna göre otomobilin kütlesi kaç kg'dır? (Dört lastik, g = 10 N/kg)",
          "The air pressure in each tyre of a car is {P} kPa and each tyre touches the road over an area of {A} cm². If the total force of the tyres on the road equals the weight of the car, what is the mass of the car in kg? (Four tyres, g = 10 N/kg)",
          "Der Luftdruck in jedem Reifen eines Pkw beträgt {P} kPa, und jeder Reifen berührt die Straße auf {A} cm². Wenn die gesamte Kraft der Reifen auf die Straße gleich der Gewichtskraft des Pkw ist, wie groß ist seine Masse in kg? (Vier Reifen, g = 10 N/kg)")),
        steps: X((w) => [
          w("Bir lastiğin yola uyguladığı kuvvet F = P·A = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N; dört lastikte toplam {=4*P*A/10:0} N.", "The force one tyre exerts on the road is F = P·A = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N; for four tyres the total is {=4*P*A/10:0} N.", "Die Kraft eines Reifens auf die Straße ist F = P·A = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N; bei vier Reifen insgesamt {=4*P*A/10:0} N."),
          w("G = m·g → m = {=4*P*A/10:0} / 10 = {=0.04*P*A:0} kg.", "G = m·g → m = {=4*P*A/10:0} / 10 = {=0.04*P*A:0} kg.", "G = m·g → m = {=4*P*A/10:0} / 10 = {=0.04*P*A:0} kg.")]),
      },
      { // k2 bisiklet: iki lastik, ağırlık N
        unit: "N",
        vars: { P: { values: [400, 500, 600] }, A: { values: [8, 10, 12] } },
        answer: "0.2 * P * A", distractors: ["0.1 * P * A", "0.4 * P * A", "2 * P * A", "0.02 * P * A"],
        figure: (v, f) => {
          const s = f.svg(360, 170);
          s.add(f.ground(10, 350, 124), f.circle(110, 100, 24), f.circle(250, 100, 24), f.polyline([[110, 100], [160, 66], [210, 66], [250, 100], [160, 100], [110, 100]], "ln thick"), f.line(160, 100, 160, 66, "ln thick"),
            f.line(210, 66, 218, 52, "ln thick"), f.line(150, 66, 158, 56, "ln thick"),
            f.text(110, 142, "A = " + f.n(v.A) + " cm²", { size: 11 }), f.text(250, 142, "A = " + f.n(v.A) + " cm²", { size: 11 }), f.text(180, 24, FC(f, "lastik basıncı: ", "tyre pressure: ", "Reifendruck: ") + f.n(v.P) + " kPa", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir bisikletin iki lastiğinin her birinde basınç {P} kPa'dır ve her lastik yola {A} cm²'lik alanla temas ediyor. Bisiklet ve sürücü dengede durduğuna göre sürücü ile bisikletin toplam ağırlığı kaç N'dur?",
          "The pressure in each of the two tyres of a bicycle is {P} kPa and each tyre touches the road over {A} cm². If the bicycle and rider stand in balance, what is their total weight in N?",
          "Der Druck in jedem der beiden Fahrradreifen beträgt {P} kPa, und jeder Reifen berührt die Straße auf {A} cm². Wie groß ist die gesamte Gewichtskraft von Fahrrad und Fahrer in N, wenn sie im Gleichgewicht stehen?")),
        steps: X((w) => [
          w("Bir lastiğin kuvveti F = P·A = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N.", "The force of one tyre is F = P·A = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N.", "Die Kraft eines Reifens ist F = P·A = {=P*1000:0} · {=A/10000:4} = {=P*A/10:0} N."),
          w("İki lastik: G = 2 · {=P*A/10:0} = {=0.2*P*A:0} N.", "Two tyres: G = 2 · {=P*A/10:0} = {=0.2*P*A:0} N.", "Zwei Reifen: G = 2 · {=P*A/10:0} = {=0.2*P*A:0} N.")]),
      },
      { // k3 yük kamyonu: altı ya da on lastik, ton
        unit: "ton",
        vars: { n: { values: [6, 10] }, P: { values: [600, 800, 900] }, A: { values: [300, 400, 500] } },
        where: [isInt("n * P * A / 100000")],
        answer: "n * P * A / 100000", distractors: ["P * A / 100000", "n * P * A / 10000", "n * P * A / 1000000", "n * P * A / 100"],
        figure: (v, f) => {
          const s = f.svg(380, 170);
          s.add(f.ground(10, 370, 124), f.rect(40, 60, 190, 50, "obj"), f.rect(236, 76, 70, 34, "obj"), f.circle(80, 114, 10), f.circle(150, 114, 10), f.circle(200, 114, 10), f.circle(276, 114, 10),
            f.text(135, 85, FC(f, "yüklü kamyon", "loaded truck", "beladener Lkw"), {}), f.text(190, 22, FC(f, "lastik sayısı: ", "number of tyres: ", "Anzahl Reifen: ") + f.n(v.n), { cls: "b", halo: true }),
            f.text(190, 146, "P = " + f.n(v.P) + " kPa, A = " + f.n(v.A) + " cm² (" + FC(f, "her lastik", "per tyre", "je Reifen") + ")", { size: 11 }));
          return s;
        },
        text: X((w) => w("Yüklü bir kamyonun {n} lastiğinin her birinde basınç {P} kPa'dır ve her lastik yola {A} cm²'lik alanla temas ediyor. Kamyonun yükü ile birlikte kütlesi kaç tondur? (g = 10 N/kg, 1 ton = 1000 kg)",
          "In each of the {n} tyres of a loaded lorry the pressure is {P} kPa and each tyre touches the road over {A} cm². What is the mass of the lorry including its load, in tonnes? (g = 10 N/kg, 1 tonne = 1000 kg)",
          "In jedem der {n} Reifen eines beladenen Lkw beträgt der Druck {P} kPa, und jeder Reifen berührt die Straße auf {A} cm². Wie groß ist die Masse des Lkw samt Ladung in Tonnen? (g = 10 N/kg, 1 t = 1000 kg)")),
        steps: X((w) => [
          w("Bir lastikte F = P·A = {=P*1000:0} · {=A/10000:3} = {=P*A/10:0} N; {n} lastikte G = {=n*P*A/10:0} N.", "One tyre: F = P·A = {=P*1000:0} · {=A/10000:3} = {=P*A/10:0} N; for {n} tyres G = {=n*P*A/10:0} N.", "Ein Reifen: F = P·A = {=P*1000:0} · {=A/10000:3} = {=P*A/10:0} N; bei {n} Reifen G = {=n*P*A/10:0} N."),
          w("m = G/g = {=n*P*A/10:0}/10 = {=n*P*A/100:0} kg = {=n*P*A/100000:0} ton.", "m = G/g = {=n*P*A/10:0}/10 = {=n*P*A/100:0} kg = {=n*P*A/100000:0} t.", "m = G/g = {=n*P*A/10:0}/10 = {=n*P*A/100:0} kg = {=n*P*A/100000:0} t.")]),
      },
      { // k4 kazan kapağı: gösterge basıncı × alan
        unit: "N",
        vars: { P: { values: [200, 300, 500] }, A: { values: [100, 200, 400] } },
        answer: "0.1 * P * A", distractors: ["P * A", "0.01 * P * A", "P * A / 1000", "0.1 * P * A / 2"],
        figure: (v, f) => {
          const s = f.svg(340, 170);
          s.add(f.rect(60, 70, 160, 80, "obj", 6), f.rect(70, 56, 140, 14, "obj"), f.text(140, 124, FC(f, "buhar kazanı", "steam boiler", "Dampfkessel"), {}), f.text(140, 44, "A = " + f.n(v.A) + " cm²", { size: 11, halo: true }),
            f.arrow(100, 108, 100, 76, "acc", 7), f.arrow(140, 108, 140, 76, "acc", 7), f.arrow(180, 108, 180, 76, "acc", 7), f.text(236, 100, "P = " + f.n(v.P) + " kPa", { cls: "b", a: "start", halo: true }),
            f.text(236, 118, FC(f, "(açık hava üstü)", "(above atmospheric)", "(über Luftdruck)"), { cls: "mut", a: "start", size: 10, halo: true }));
          return s;
        },
        text: X((w) => w("Bir buhar kazanının içindeki basınç, dışarıdaki açık hava basıncından {P} kPa fazladır. Kazanın alanı {A} cm² olan kapağına buharın uyguladığı net kuvvet kaç N'dur?",
          "The pressure inside a steam boiler is {P} kPa above the outside atmospheric pressure. What is the net force the steam exerts on the boiler's lid of area {A} cm², in N?",
          "Der Druck im Inneren eines Dampfkessels liegt {P} kPa über dem äußeren Luftdruck. Wie groß ist die Nettokraft des Dampfes auf den Kesseldeckel mit {A} cm² Fläche in N?")),
        steps: X((w) => [
          w("Net basınç farkı {P} kPa = {=P*1000:0} Pa; alan {A} cm² = {=A/10000:3} m².", "The net pressure difference is {P} kPa = {=P*1000:0} Pa; the area is {A} cm² = {=A/10000:3} m².", "Der Nettodruckunterschied beträgt {P} kPa = {=P*1000:0} Pa; die Fläche {A} cm² = {=A/10000:3} m²."),
          w("F = P·A = {=P*1000:0} · {=A/10000:3} = {=0.1*P*A:0} N.", "F = P·A = {=P*1000:0} · {=A/10000:3} = {=0.1*P*A:0} N.", "F = P·A = {=P*1000:0} · {=A/10000:3} = {=0.1*P*A:0} N.")]),
      },
      { // k5 hidrolik silindir: MPa × cm² → kN
        unit: "kN",
        vars: { M: { values: [10, 16, 20, 25] }, A: { values: [20, 40, 50, 80] } },
        where: [isInt("0.1 * M * A")],
        answer: "0.1 * M * A", distractors: ["M * A", "0.01 * M * A", "M * A / 1000", "M * A / 2"],
        figure: (v, f) => {
          const s = f.svg(360, 170);
          s.add(f.rect(40, 80, 150, 40, "obj", 4), f.rect(190, 92, 110, 16, "obj"), f.rect(300, 70, 12, 60, "obj"), f.ground(30, 330, 134),
            f.text(115, 100, FC(f, "yağ: ", "oil: ", "Öl: ") + f.n(v.M) + " MPa", { cls: "b" }), f.text(245, 78, "A = " + f.n(v.A) + " cm²", { size: 11, halo: true }),
            f.arrow(200, 56, 260, 56, "acc", 8), f.text(230, 44, FC(f, "itme", "thrust", "Schub"), { cls: "mut", halo: true }), f.text(180, 152, FC(f, "ekskavatör hidrolik silindiri", "excavator hydraulic cylinder", "Hydraulikzylinder eines Baggers"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir ekskavatörün hidrolik silindirinde yağ basıncı {M} MPa'dır ve yağın bastığı piston yüzeyinin alanı {A} cm²'dir. Silindirin pistonu kaç kN'luk kuvvetle iter? (1 MPa = 1 N/mm²)",
          "In the hydraulic cylinder of an excavator the oil pressure is {M} MPa and the piston surface the oil pushes on has an area of {A} cm². With how many kN does the cylinder push? (1 MPa = 1 N/mm²)",
          "Im Hydraulikzylinder eines Baggers beträgt der Öldruck {M} MPa, und die vom Öl beaufschlagte Kolbenfläche hat {A} cm². Mit wie vielen kN drückt der Zylinder? (1 MPa = 1 N/mm²)")),
        steps: X((w) => [
          w("{M} MPa = {=M*1000000:0} Pa ve {A} cm² = {=A/10000:4} m².", "{M} MPa = {=M*1000000:0} Pa and {A} cm² = {=A/10000:4} m².", "{M} MPa = {=M*1000000:0} Pa und {A} cm² = {=A/10000:4} m²."),
          w("F = P·A = {=M*1000000:0} · {=A/10000:4} = {=M*A*100:0} N = {=0.1*M*A:0} kN.", "F = P·A = {=M*1000000:0} · {=A/10000:4} = {=M*A*100:0} N = {=0.1*M*A:0} kN.", "F = P·A = {=M*1000000:0} · {=A/10000:4} = {=M*A*100:0} N = {=0.1*M*A:0} kN.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
