// FİZİK · fizik bilimi (Maarif 9, zor) — aile-31 (#48): iki adımlı ölçme ve birim problemleri
//   1) tekrarlı ölçümlerin ortalaması → türetilmiş nicelik (özkütle, sürat, periyot, hacim)
//   2) birim zinciri (km/h → m/s, L/dk → m³/saat, g/cm³ → kg/m³, W·dk → kWh, mL/atım → L/saat)
//   3) ölçek ve büyütme (harita, mikroskop, kâğıt yığını, plan, gezegen modeli)
// Her kurgu ≥ 2 ayrı fizik/ölçme adımı içerir; `steps` adımları ayrı gösterir.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile31.js) yeniden hesaplar. g = 10 N/kg; π = 3.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isI = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  // üç ölçümlük tablo: ad (başlık hücresi), birim; a, b, c okumalar
  const tab3 = (f, x, y, ad, a, b, c) => f.table(x, y, [70, 46, 46, 46], 26, [[FC(f, "ölçüm", "reading", "Messung"), "1", "2", "3"], [ad, f.n(a), f.n(b), f.n(c)]]);

  // ---------- 1) fiz9-bilim-olcum-ortalama-ozkutle-zor: ortalama → türetilmiş nicelik ----------
  QB.add({
    id: "fiz9-bilim-olcum-ortalama-ozkutle-zor", subject: "fizik", topic: "bilim", grade: 9, level: 3,
    aile: "bilim-ortalama-ozkutle", outcome: "FİZ.9.2.1", beceri: ["FBAB2"], decimals: 2, unit: "g/cm³",
    scenarios: [
      { // k1 küp: üç tartım → kütle; kenar → hacim; özkütle
        vars: { r: { values: [0.5, 0.6, 0.75, 0.8, 1.2, 1.6] }, a: { values: [4, 5] }, m: "r * a * a * a", m1: "m - 2", m2: "m + 1", m3: "m + 1" },
        where: [isI("m")],
        answer: "((m1 + m2 + m3) / 3) / (a * a * a)", distractors: ["m1 / (a * a * a)", "((m1 + m2 + m3) / 3) / (a * a)", "(m1 + m2 + m3) / (a * a * a)", "((m1 + m2 + m3) / 3) / (a * a * a) / 2", "((m1 + m2 + m3) / 3) * a * a * a"],
        figure: (v, f) => {
          const s = f.svg(380, 170);
          s.add(f.ground(20, 150, 140), f.prizma(40, 140, 80, 80, { et: "a = " + f.n(v.a) + " cm" }), tab3(f, 160, 40, "m (g)", v.m1, v.m2, v.m3), f.text(264, 114, FC(f, "terazide üç tartım", "three weighings on a balance", "drei Wägungen"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Kenar uzunluğu {a} cm olan küp biçimli türdeş bir blok, bir terazide üç kez tartılıyor ve kütle olarak {m1} g, {m2} g, {m3} g okunuyor. Bloğun kütlesi olarak üç ölçümün aritmetik ortalaması alınırsa özkütlesi kaç g/cm³ olur?",
          "A uniform cube-shaped block of edge length {a} cm is weighed three times on a balance, reading {m1} g, {m2} g and {m3} g. Taking the arithmetic mean of the three readings as the block's mass, what is its density in g/cm³?",
          "Ein homogener würfelförmiger Block mit {a} cm Kantenlänge wird dreimal auf einer Waage gewogen; angezeigt werden {m1} g, {m2} g und {m3} g. Welche Dichte in g/cm³ hat der Block, wenn der Mittelwert der drei Messungen als Masse gilt?")),
        steps: X((w) => [
          w("1. adım (ortalama): m = ({m1} + {m2} + {m3}) / 3 = {=(m1+m2+m3)/3:2} g.", "Step 1 (mean): m = ({m1} + {m2} + {m3}) / 3 = {=(m1+m2+m3)/3:2} g.", "Schritt 1 (Mittelwert): m = ({m1} + {m2} + {m3}) / 3 = {=(m1+m2+m3)/3:2} g."),
          w("2. adım (hacim): V = a³ = {a}³ = {=a*a*a:0} cm³.", "Step 2 (volume): V = a³ = {a}³ = {=a*a*a:0} cm³.", "Schritt 2 (Volumen): V = a³ = {a}³ = {=a*a*a:0} cm³."),
          w("3. adım (özkütle): d = m / V = {=(m1+m2+m3)/3:2} / {=a*a*a:0} = {=((m1+m2+m3)/3)/(a*a*a):2} g/cm³.", "Step 3 (density): d = m / V = {=(m1+m2+m3)/3:2} / {=a*a*a:0} = {=((m1+m2+m3)/3)/(a*a*a):2} g/cm³.", "Schritt 3 (Dichte): d = m / V = {=(m1+m2+m3)/3:2} / {=a*a*a:0} = {=((m1+m2+m3)/3)/(a*a*a):2} g/cm³.")]),
      },
      { // k2 sıvı: kap+sıvı üç tartım, boş kap, dereceli silindir hacmi
        vars: { r: { values: [0.8, 1, 1.2, 1.4] }, V: { values: [50, 80, 100] }, mk: { values: [100, 120, 150] }, M: "mk + r * V", M1: "M - 2", M2: "M + 1", M3: "M + 1" },
        where: [isI("r * V")],
        answer: "(((M1 + M2 + M3) / 3) - mk) / V", distractors: ["((M1 + M2 + M3) / 3) / V", "(M2 - mk) / V", "(((M1 + M2 + M3) / 3) - mk) * V", "V / (((M1 + M2 + M3) / 3) - mk)", "(((M1 + M2 + M3) / 3) - mk) / (V + mk)"],
        figure: (v, f) => {
          const s = f.svg(380, 190);
          s.add(f.kapSivi(30, 30, 70, 110, 70, { kind: "beher" }), f.text(65, 160, "V = " + f.n(v.V) + " mL", { halo: true }), f.text(65, 176, FC(f, "boş kap: ", "empty beaker: ", "leeres Becherglas: ") + f.n(v.mk) + " g", { size: 11, halo: true }),
            tab3(f, 140, 50, "M (g)", v.M1, v.M2, v.M3), f.text(244, 120, FC(f, "M: kap + sıvı kütlesi", "M: beaker + liquid mass", "M: Masse Glas + Flüssigkeit"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Kütlesi {mk} g olan boş bir beher, içine {V} mL (= {V} cm³) bilinmeyen bir sıvı konularak üç kez tartılıyor; kap + sıvı için {M1} g, {M2} g ve {M3} g okunuyor. Üç okumanın ortalaması alınırsa sıvının özkütlesi kaç g/cm³ olur?",
          "An empty beaker of mass {mk} g is weighed three times with {V} mL (= {V} cm³) of an unknown liquid in it; the beaker plus liquid reads {M1} g, {M2} g and {M3} g. Taking the mean of the three readings, what is the density of the liquid in g/cm³?",
          "Ein leeres Becherglas der Masse {mk} g wird mit {V} mL (= {V} cm³) einer unbekannten Flüssigkeit dreimal gewogen; Glas plus Flüssigkeit zeigen {M1} g, {M2} g und {M3} g. Welche Dichte in g/cm³ hat die Flüssigkeit, wenn der Mittelwert der drei Messungen genommen wird?")),
        steps: X((w) => [
          w("1. adım (ortalama): kap + sıvı = ({M1} + {M2} + {M3}) / 3 = {=(M1+M2+M3)/3:2} g.", "Step 1 (mean): beaker + liquid = ({M1} + {M2} + {M3}) / 3 = {=(M1+M2+M3)/3:2} g.", "Schritt 1 (Mittelwert): Glas + Flüssigkeit = ({M1} + {M2} + {M3}) / 3 = {=(M1+M2+M3)/3:2} g."),
          w("2. adım (sıvının kütlesi): m = {=(M1+M2+M3)/3:2} − {mk} = {=(M1+M2+M3)/3-mk:2} g.", "Step 2 (mass of the liquid): m = {=(M1+M2+M3)/3:2} − {mk} = {=(M1+M2+M3)/3-mk:2} g.", "Schritt 2 (Masse der Flüssigkeit): m = {=(M1+M2+M3)/3:2} − {mk} = {=(M1+M2+M3)/3-mk:2} g."),
          w("3. adım (özkütle): d = m / V = {=(M1+M2+M3)/3-mk:2} / {V} = {=((M1+M2+M3)/3-mk)/V:2} g/cm³.", "Step 3 (density): d = m / V = {=(M1+M2+M3)/3-mk:2} / {V} = {=((M1+M2+M3)/3-mk)/V:2} g/cm³.", "Schritt 3 (Dichte): d = m / V = {=(M1+M2+M3)/3-mk:2} / {V} = {=((M1+M2+M3)/3-mk)/V:2} g/cm³.")]),
      },
      { // k3 kronometre: üç süre → ortalama → sürat
        unit: "m/s",
        vars: { tb: { values: [12.5, 16, 20, 25] }, t1: "tb - 0.3", t2: "tb + 0.2", t3: "tb + 0.1" },
        answer: "100 / ((t1 + t2 + t3) / 3)", distractors: ["100 / t1", "(t1 + t2 + t3) / 300", "100 * (t1 + t2 + t3) / 3", "100 / (t1 + t2 + t3)", "100 / ((t1 + t2 + t3) / 3) * 3.6"],
        figure: (v, f) => {
          const s = f.svg(380, 175);
          s.add(f.ground(20, 360, 70), f.kisi(60, 70, 46, 1), f.dimH(60, 340, 90, "x = 100 m", true, true), tab3(f, 86, 120, "t (s)", v.t1, v.t2, v.t3));
          return s;
        },
        text: X((w) => w("Bir koşucunun 100 m'lik düz bir parkuru koşma süresi üç kronometreyle ölçülüyor: {t1} s, {t2} s ve {t3} s. Süre olarak üç ölçümün ortalaması alınırsa koşucunun ortalama sürati kaç m/s olur?",
          "The time a runner takes to run a straight 100 m track is measured with three stopwatches: {t1} s, {t2} s and {t3} s. Taking the mean of the three measurements as the time, what is the runner's average speed in m/s?",
          "Die Zeit eines Läufers für eine gerade 100-m-Strecke wird mit drei Stoppuhren gemessen: {t1} s, {t2} s und {t3} s. Welche Durchschnittsgeschwindigkeit in m/s ergibt sich, wenn der Mittelwert der drei Messungen als Zeit gilt?")),
        steps: X((w) => [
          w("1. adım (ortalama süre): t = ({t1} + {t2} + {t3}) / 3 = {=(t1+t2+t3)/3:2} s.", "Step 1 (mean time): t = ({t1} + {t2} + {t3}) / 3 = {=(t1+t2+t3)/3:2} s.", "Schritt 1 (mittlere Zeit): t = ({t1} + {t2} + {t3}) / 3 = {=(t1+t2+t3)/3:2} s."),
          w("2. adım (sürat): v = x / t = 100 / {=(t1+t2+t3)/3:2} = {=100/((t1+t2+t3)/3):2} m/s.", "Step 2 (speed): v = x / t = 100 / {=(t1+t2+t3)/3:2} = {=100/((t1+t2+t3)/3):2} m/s.", "Schritt 2 (Geschwindigkeit): v = x / t = 100 / {=(t1+t2+t3)/3:2} = {=100/((t1+t2+t3)/3):2} m/s.")]),
      },
      { // k4 sarkaç: 20 salınımın üç ölçümü → periyot
        unit: "s",
        vars: { tb: { values: [28, 32, 36, 40] }, t1: "tb - 0.4", t2: "tb + 0.3", t3: "tb + 0.1" },
        answer: "((t1 + t2 + t3) / 3) / 20", distractors: ["(t1 + t2 + t3) / 3", "t1 / 20", "((t1 + t2 + t3) / 3) / 10", "20 / ((t1 + t2 + t3) / 3)", "((t1 + t2 + t3) / 3) * 20"],
        figure: (v, f) => {
          const s = f.svg(380, 170);
          s.add(f.line(40, 20, 120, 20, "ln thick"), f.line(80, 20, 55, 112, "ln"), f.circle(55, 118, 8, "obj"), f.dashed(80, 20, 80, 130), tab3(f, 150, 50, "t (s)", v.t1, v.t2, v.t3),
            f.text(254, 120, FC(f, "20 salınımın süresi", "time of 20 swings", "Dauer von 20 Schwingungen"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir öğrenci basit bir sarkacın 20 tam salınımının süresini üç kez ölçüyor: {t1} s, {t2} s ve {t3} s. Üç ölçümün ortalaması alınırsa sarkacın periyodu (bir tam salınım süresi) kaç s olur?",
          "A student measures the time of 20 complete swings of a simple pendulum three times: {t1} s, {t2} s and {t3} s. Taking the mean of the three measurements, what is the period of the pendulum (time of one complete swing) in s?",
          "Ein Schüler misst dreimal die Dauer von 20 vollständigen Schwingungen eines Fadenpendels: {t1} s, {t2} s und {t3} s. Wie groß ist die Periode des Pendels (Dauer einer vollständigen Schwingung) in s, wenn der Mittelwert der drei Messungen genommen wird?")),
        steps: X((w) => [
          w("1. adım (ortalama): 20 salınımın süresi = ({t1} + {t2} + {t3}) / 3 = {=(t1+t2+t3)/3:2} s.", "Step 1 (mean): time of 20 swings = ({t1} + {t2} + {t3}) / 3 = {=(t1+t2+t3)/3:2} s.", "Schritt 1 (Mittelwert): Dauer von 20 Schwingungen = ({t1} + {t2} + {t3}) / 3 = {=(t1+t2+t3)/3:2} s."),
          w("2. adım (periyot): T = {=(t1+t2+t3)/3:2} / 20 = {=((t1+t2+t3)/3)/20:2} s.", "Step 2 (period): T = {=(t1+t2+t3)/3:2} / 20 = {=((t1+t2+t3)/3)/20:2} s.", "Schritt 2 (Periode): T = {=(t1+t2+t3)/3:2} / 20 = {=((t1+t2+t3)/3)/20:2} s.")]),
      },
      { // k5 silindir: üç çap ölçümü → yarıçap → hacim
        unit: "cm³",
        vars: { d: { values: [10, 12, 16, 20] }, h: { values: [5, 10] }, d1: "d - 0.2", d2: "d + 0.1", d3: "d + 0.1" },
        answer: "3 * (((d1 + d2 + d3) / 3) / 20) * (((d1 + d2 + d3) / 3) / 20) * h", distractors: ["3 * (d / 10) * (d / 10) * h", "3 * (d / 20) * h", "(d / 20) * (d / 20) * h", "3 * (d / 20) * (d / 20) * h * 10", "3 * (d1 / 20) * (d1 / 20) * h"],
        figure: (v, f) => {
          const s = f.svg(380, 180);
          s.add(f.ground(20, 110, 130), f.cisimSekli(60, 90, 44, 80, "silindir"), f.text(60, 160, "h = " + f.n(v.h) + " cm", { halo: true }), tab3(f, 120, 50, FC(f, "çap (mm)", "d (mm)", "d (mm)"), v.d1, v.d2, v.d3),
            f.text(224, 120, FC(f, "kumpasla üç ölçüm", "three caliper readings", "drei Messschieber-Werte"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Düzgün silindir biçimli bir metal çubuğun çapı kumpasla üç kez ölçülüyor: {d1} mm, {d2} mm ve {d3} mm. Çubuğun boyu {h} cm'dir. Çap olarak üç ölçümün ortalaması alınır ve π = 3 kabul edilirse çubuğun hacmi kaç cm³ olur?",
          "The diameter of a uniform cylindrical metal rod is measured three times with a caliper: {d1} mm, {d2} mm and {d3} mm. The rod is {h} cm long. Taking the mean of the three measurements as the diameter and π = 3, what is the volume of the rod in cm³?",
          "Der Durchmesser eines homogenen zylindrischen Metallstabs wird dreimal mit einem Messschieber gemessen: {d1} mm, {d2} mm und {d3} mm. Der Stab ist {h} cm lang. Wie groß ist sein Volumen in cm³ bei einem Mittelwert der drei Messungen als Durchmesser und π = 3?")),
        steps: X((w) => [
          w("1. adım (ortalama çap): d = ({d1} + {d2} + {d3}) / 3 = {=(d1+d2+d3)/3:2} mm = {=(d1+d2+d3)/30:2} cm; yarıçap r = {=(d1+d2+d3)/60:2} cm.", "Step 1 (mean diameter): d = ({d1} + {d2} + {d3}) / 3 = {=(d1+d2+d3)/3:2} mm = {=(d1+d2+d3)/30:2} cm; radius r = {=(d1+d2+d3)/60:2} cm.", "Schritt 1 (mittlerer Durchmesser): d = ({d1} + {d2} + {d3}) / 3 = {=(d1+d2+d3)/3:2} mm = {=(d1+d2+d3)/30:2} cm; Radius r = {=(d1+d2+d3)/60:2} cm."),
          w("2. adım (hacim): V = π·r²·h = 3 · {=(d1+d2+d3)/60:2}² · {h} = {=3*((d1+d2+d3)/60)*((d1+d2+d3)/60)*h:2} cm³.", "Step 2 (volume): V = π·r²·h = 3 · {=(d1+d2+d3)/60:2}² · {h} = {=3*((d1+d2+d3)/60)*((d1+d2+d3)/60)*h:2} cm³.", "Schritt 2 (Volumen): V = π·r²·h = 3 · {=(d1+d2+d3)/60:2}² · {h} = {=3*((d1+d2+d3)/60)*((d1+d2+d3)/60)*h:2} cm³.")]),
      },
    ],
  });

  // ---------- 2) fiz9-bilim-birim-zinciri-hiz-sure-zor: birim dönüşümü + hesap ----------
  QB.add({
    id: "fiz9-bilim-birim-zinciri-hiz-sure-zor", subject: "fizik", topic: "bilim", grade: 9, level: 3,
    aile: "bilim-birim-zinciri", outcome: "FİZ.9.2.1", beceri: ["FBAB2"], decimals: 1, unit: "s",
    scenarios: [
      { // k1 otomobil: km/h → m/s, sonra süre
        vars: { v: { values: [36, 54, 72, 90, 108] }, x: { values: [300, 450, 600, 900, 1200] } },
        where: [isI("3.6 * x / v", 1)],
        answer: "3.6 * x / v", distractors: ["x / v", "x / (3.6 * v)", "x * v / 3.6", "3.6 * x / v * 60"],
        figure: (v, f) => {
          const s = f.svg(380, 130);
          s.add(f.ground(20, 360, 76), f.car(60, 72, 56), f.arrow(124, 54, 170, 54, "acc", 8), f.text(150, 38, "v = " + f.n(v.v) + " km/h", { cls: "b", halo: true }), f.dimH(70, 330, 100, "x = " + f.n(v.x) + " m", true, true));
          return s;
        },
        text: X((w) => w("Sabit {v} km/h süratle giden bir otomobil, düz bir yolda {x} m'lik bir kısmı kaç saniyede geçer?",
          "How many seconds does a car travelling at a constant {v} km/h need to cover a {x} m stretch of straight road?",
          "Wie viele Sekunden braucht ein Pkw mit konstanten {v} km/h für einen {x} m langen geraden Straßenabschnitt?")),
        steps: X((w) => [
          w("1. adım (birim): {v} km/h = {v} / 3,6 = {=v/3.6:1} m/s.", "Step 1 (unit): {v} km/h = {v} / 3.6 = {=v/3.6:1} m/s.", "Schritt 1 (Einheit): {v} km/h = {v} / 3,6 = {=v/3.6:1} m/s."),
          w("2. adım (süre): t = x / v = {x} / {=v/3.6:1} = {=3.6*x/v:1} s.", "Step 2 (time): t = x / v = {x} / {=v/3.6:1} = {=3.6*x/v:1} s.", "Schritt 2 (Zeit): t = x / v = {x} / {=v/3.6:1} = {=3.6*x/v:1} s.")]),
      },
      { // k2 havuz: L/dk → m³/saat, sonra doldurma süresi
        unit: "saat",
        vars: { Q: { values: [50, 100, 150, 200] }, V: { values: [18, 36, 54, 72] } },
        where: [isI("V / (0.06 * Q)", 1)],
        answer: "V / (0.06 * Q)", distractors: ["V / Q", "V / (Q * 60)", "V * 1000 / Q", "V * 60 / Q", "V / (0.6 * Q)"],
        figure: (v, f) => {
          const s = f.svg(380, 150);
          s.add(f.kapSivi(190, 40, 160, 90, 30, { kind: "havuz" }), f.line(60, 40, 150, 40, "ln thick"), f.line(150, 40, 150, 62, "ln thick"), f.arrow(150, 62, 150, 80, "acc", 7), f.text(100, 22, "Q = " + f.n(v.Q) + " L/dk", { cls: "b", halo: true }),
            f.text(270, 28, "V = " + f.n(v.V) + " m³", { halo: true }), f.text(270, 144, FC(f, "boş havuz", "empty pool", "leeres Becken"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Dakikada {Q} litre su veren bir musluk, boş bir havuzu dolduruyor. Havuzun hacmi {V} m³ olduğuna göre havuz kaç saatte dolar? (1 m³ = 1000 L)",
          "A tap delivering {Q} litres of water per minute fills an empty pool. The pool's volume is {V} m³. How many hours does it take to fill? (1 m³ = 1000 L)",
          "Ein Hahn, der pro Minute {Q} Liter Wasser liefert, füllt ein leeres Becken. Das Becken hat ein Volumen von {V} m³. Wie viele Stunden dauert das Füllen? (1 m³ = 1000 L)")),
        steps: X((w) => [
          w("1. adım (birim): Q = {Q} L/dk = {=Q/1000:3} m³/dk = {=0.06*Q:2} m³/saat.", "Step 1 (unit): Q = {Q} L/min = {=Q/1000:3} m³/min = {=0.06*Q:2} m³/h.", "Schritt 1 (Einheit): Q = {Q} L/min = {=Q/1000:3} m³/min = {=0.06*Q:2} m³/h."),
          w("2. adım (süre): t = V / Q = {V} / {=0.06*Q:2} = {=V/(0.06*Q):1} saat.", "Step 2 (time): t = V / Q = {V} / {=0.06*Q:2} = {=V/(0.06*Q):1} h.", "Schritt 2 (Zeit): t = V / Q = {V} / {=0.06*Q:2} = {=V/(0.06*Q):1} h.")]),
      },
      { // k3 metal blok: g/cm³ → kg/m³, sonra kütle (ton)
        unit: "ton",
        vars: { d: { values: [2.7, 7.8, 8.9] }, V: { values: [0.5, 1, 2] } },
        answer: "d * 1000 * V / 1000", distractors: ["d * 1000 * V", "d * V / 1000", "d * V * 10", "d / V", "d + V"],
        figure: (v, f) => {
          const s = f.svg(380, 150);
          s.add(f.ground(20, 360, 110), f.prizma(90, 108, 90, 70, { et: "V = " + f.n(v.V) + " m³" }), f.text(270, 70, "d = " + f.n(v.d) + " g/cm³", { cls: "b", halo: true }), f.text(270, 92, FC(f, "metal blok", "metal block", "Metallblock"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Özkütlesi {d} g/cm³ olan düzgün bir metal bloğun hacmi {V} m³'tür. Bloğun kütlesi kaç tondur? (1 g/cm³ = 1000 kg/m³, 1 ton = 1000 kg)",
          "A uniform metal block of density {d} g/cm³ has a volume of {V} m³. What is the block's mass in tonnes? (1 g/cm³ = 1000 kg/m³, 1 tonne = 1000 kg)",
          "Ein homogener Metallblock der Dichte {d} g/cm³ hat ein Volumen von {V} m³. Wie groß ist seine Masse in Tonnen? (1 g/cm³ = 1000 kg/m³, 1 t = 1000 kg)")),
        steps: X((w) => [
          w("1. adım (birim): d = {d} g/cm³ = {=d*1000:0} kg/m³.", "Step 1 (unit): d = {d} g/cm³ = {=d*1000:0} kg/m³.", "Schritt 1 (Einheit): d = {d} g/cm³ = {=d*1000:0} kg/m³."),
          w("2. adım (kütle): m = d·V = {=d*1000:0} · {V} = {=d*1000*V:0} kg = {=d*V:1} ton.", "Step 2 (mass): m = d·V = {=d*1000:0} · {V} = {=d*1000*V:0} kg = {=d*V:1} tonnes.", "Schritt 2 (Masse): m = d·V = {=d*1000:0} · {V} = {=d*1000*V:0} kg = {=d*V:1} t.")]),
      },
      { // k4 elektrikli cihaz: W ve dakika → kWh
        unit: "kWh", decimals: 2,
        vars: { P: { values: [500, 800, 1200, 2000] }, t: { values: [30, 45, 90, 120] } },
        where: [isI("P * t / 60000", 2)],
        answer: "P * t / 60000", distractors: ["P * t / 1000", "P * t / 60", "P / 1000 * t", "P * t / 6000", "P * t / 600000"],
        figure: (v, f) => {
          const s = f.svg(380, 120);
          s.add(f.ekran(40, 24, 120, 60, f.n(v.P), "W"), f.ekran(220, 24, 120, 60, f.n(v.t), FC(f, "dakika", "minutes", "Minuten")), f.text(100, 104, FC(f, "cihazın gücü", "power of the device", "Leistung des Geräts"), { cls: "mut", halo: true }), f.text(280, 104, FC(f, "çalışma süresi", "running time", "Betriebsdauer"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Gücü {P} W olan elektrikli bir ısıtıcı {t} dakika çalıştırılıyor. Harcanan elektrik enerjisi kaç kWh'tir? (1 kWh = 1 kW · 1 saat)",
          "An electric heater of power {P} W is run for {t} minutes. How much electrical energy is used, in kWh? (1 kWh = 1 kW · 1 hour)",
          "Ein elektrischer Heizer mit {P} W Leistung läuft {t} Minuten. Wie viel elektrische Energie wird verbraucht, in kWh? (1 kWh = 1 kW · 1 Stunde)")),
        steps: X((w) => [
          w("1. adım (birimler): P = {P} W = {=P/1000:2} kW; t = {t} dakika = {=t/60:2} saat.", "Step 1 (units): P = {P} W = {=P/1000:2} kW; t = {t} minutes = {=t/60:2} hours.", "Schritt 1 (Einheiten): P = {P} W = {=P/1000:2} kW; t = {t} Minuten = {=t/60:2} Stunden."),
          w("2. adım (enerji): E = P·t = {=P/1000:2} · {=t/60:2} = {=P*t/60000:2} kWh.", "Step 2 (energy): E = P·t = {=P/1000:2} · {=t/60:2} = {=P*t/60000:2} kWh.", "Schritt 2 (Energie): E = P·t = {=P/1000:2} · {=t/60:2} = {=P*t/60000:2} kWh.")]),
      },
      { // k5 kalp: atım/dk × mL → L/saat
        unit: "L",
        vars: { n: { values: [60, 72, 80, 90] }, s: { values: [60, 70, 80] } },
        answer: "0.06 * n * s", distractors: ["n * s / 1000", "n * s * 60", "0.6 * n * s", "0.006 * n * s"],
        figure: (v, f) => {
          const s = f.svg(380, 120);
          s.add(f.ekran(40, 24, 130, 60, f.n(v.n), FC(f, "atım/dk", "beats/min", "Schläge/min")), f.ekran(210, 24, 130, 60, f.n(v.s), FC(f, "mL/atım", "mL/beat", "mL/Schlag")), f.text(105, 104, FC(f, "kalp atış hızı", "heart rate", "Herzfrequenz"), { cls: "mut", halo: true }), f.text(275, 104, FC(f, "atım hacmi", "stroke volume", "Schlagvolumen"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Dinlenme hâlindeki bir insanın kalbi dakikada {n} kez atıyor ve her atımda {s} mL kan pompalıyor. Kalbin bir saatte pompaladığı kan kaç litredir? (1 L = 1000 mL)",
          "The heart of a person at rest beats {n} times per minute and pumps {s} mL of blood per beat. How many litres of blood does the heart pump in one hour? (1 L = 1000 mL)",
          "Das Herz eines ruhenden Menschen schlägt {n}-mal pro Minute und pumpt pro Schlag {s} mL Blut. Wie viele Liter Blut pumpt das Herz in einer Stunde? (1 L = 1000 mL)")),
        steps: X((w) => [
          w("1. adım (dakikada): {n} · {s} = {=n*s:0} mL/dk = {=n*s/1000:2} L/dk.", "Step 1 (per minute): {n} · {s} = {=n*s:0} mL/min = {=n*s/1000:2} L/min.", "Schritt 1 (pro Minute): {n} · {s} = {=n*s:0} mL/min = {=n*s/1000:2} L/min."),
          w("2. adım (saatte): 1 saat = 60 dk olduğundan {=n*s/1000:2} · 60 = {=0.06*n*s:1} L.", "Step 2 (per hour): since 1 hour = 60 min, {=n*s/1000:2} · 60 = {=0.06*n*s:1} L.", "Schritt 2 (pro Stunde): Wegen 1 Stunde = 60 min ist {=n*s/1000:2} · 60 = {=0.06*n*s:1} L.")]),
      },
    ],
  });

  // ---------- 3) fiz9-bilim-olcek-buyutme-zor: ölçek ve büyütme ----------
  QB.add({
    id: "fiz9-bilim-olcek-buyutme-zor", subject: "fizik", topic: "bilim", grade: 9, level: 3,
    aile: "bilim-olcek-buyutme", outcome: "FİZ.9.2.1", beceri: ["FBAB2"], decimals: 0, unit: "dk",
    scenarios: [
      { // k1 harita: ölçek → gerçek mesafe → yolculuk süresi
        vars: { N: { values: [25000, 50000, 100000] }, d: { values: [6, 8, 12, 15] }, v: { values: [30, 60, 90] } },
        where: [isI("d * N / 100000 / v * 60")],
        answer: "d * N / 100000 / v * 60", distractors: ["d * N / 100000", "d * N / 100000 / v", "d * N / 1000 / v * 60", "d * N / 100000 * v * 60"],
        figure: (v, f) => {
          const s = f.svg(380, 150);
          s.add(f.rect(30, 20, 320, 100, "ghost", 4), f.dot(80, 90, 4), f.dot(280, 50, 4), f.text(80, 106, "A", { cls: "b", halo: true }), f.text(280, 38, "B", { cls: "b", halo: true }), f.line(80, 90, 280, 50, "dash"),
            f.text(160, 54, "d = " + f.n(v.d) + " cm", { halo: true }), f.text(190, 134, FC(f, "ölçek 1:", "scale 1:", "Maßstab 1:") + f.n(v.N), { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Ölçeği 1:{N} olan bir haritada A ile B kentleri arasındaki doğrusal uzaklık {d} cm ölçülüyor. Bir araç bu yolu sabit {v} km/h süratle giderse kaç dakikada alır?",
          "On a map of scale 1:{N}, the straight-line distance between towns A and B measures {d} cm. How many minutes does a vehicle take to cover this distance at a constant {v} km/h?",
          "Auf einer Karte im Maßstab 1:{N} misst die Luftlinie zwischen den Orten A und B {d} cm. Wie viele Minuten braucht ein Fahrzeug für diese Strecke bei konstant {v} km/h?")),
        steps: X((w) => [
          w("1. adım (gerçek uzaklık): {d} cm · {N} = {=d*N:0} cm = {=d*N/100000:2} km.", "Step 1 (real distance): {d} cm · {N} = {=d*N:0} cm = {=d*N/100000:2} km.", "Schritt 1 (wirkliche Entfernung): {d} cm · {N} = {=d*N:0} cm = {=d*N/100000:2} km."),
          w("2. adım (süre): t = x / v = {=d*N/100000:2} / {v} = {=d*N/100000/v:3} saat = {=d*N/100000/v*60:0} dakika.", "Step 2 (time): t = x / v = {=d*N/100000:2} / {v} = {=d*N/100000/v:3} h = {=d*N/100000/v*60:0} minutes.", "Schritt 2 (Zeit): t = x / v = {=d*N/100000:2} / {v} = {=d*N/100000/v:3} h = {=d*N/100000/v*60:0} Minuten.")]),
      },
      { // k2 mikroskop: büyütme → gerçek boy → 1 mm'ye sığan hücre sayısı
        unit: "hücre",
        vars: { L: { values: [2, 4, 5, 8] }, M: { values: [100, 200, 400, 500] } },
        where: [isI("M / L")],
        answer: "M / L", distractors: ["L * M", "L / M", "1000 * L / M", "M / (2 * L)"],
        figure: (v, f) => {
          const s = f.svg(380, 160);
          s.add(f.circle(110, 80, 64), f.rect(70, 66, 80, 28, "ghost", 14), f.dimH(70, 150, 112, "L = " + f.n(v.L) + " mm", true, true), f.text(260, 60, FC(f, "büyütme: ", "magnification: ", "Vergrößerung: ") + f.n(v.M) + "×", { a: "start", cls: "b", halo: true }), f.text(260, 86, FC(f, "mikroskop görüntüsü", "microscope image", "Mikroskopbild"), { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir mikroskopta {M} kat büyütülmüş görüntüde bir hücrenin uzunluğu {L} mm ölçülüyor. Bu hücrelerden kaç tanesi uç uca eklenirse gerçekte 1 mm uzunluk elde edilir?",
          "In a microscope image magnified {M} times, a cell measures {L} mm in length. How many of these cells placed end to end give a real length of 1 mm?",
          "In einem {M}-fach vergrößerten Mikroskopbild ist eine Zelle {L} mm lang. Wie viele dieser Zellen ergeben, hintereinander gelegt, in Wirklichkeit eine Länge von 1 mm?")),
        steps: X((w) => [
          w("1. adım (gerçek uzunluk): gerçek boy = görüntü boyu / büyütme = {L} / {M} = {=L/M:4} mm.", "Step 1 (real length): real length = image length / magnification = {L} / {M} = {=L/M:4} mm.", "Schritt 1 (wirkliche Länge): wirkliche Länge = Bildlänge / Vergrößerung = {L} / {M} = {=L/M:4} mm."),
          w("2. adım (sayı): 1 mm / {=L/M:4} mm = {=M/L:0} hücre.", "Step 2 (count): 1 mm / {=L/M:4} mm = {=M/L:0} cells.", "Schritt 2 (Anzahl): 1 mm / {=L/M:4} mm = {=M/L:0} Zellen.")]),
      },
      { // k3 kitap: 200 yaprak kalınlığı → bir yaprak → 1 m'lik yığındaki yaprak sayısı
        unit: "yaprak",
        vars: { t: { values: [16, 20, 25, 40] } },
        answer: "200000 / t", distractors: ["200 * t", "200 / t", "1000 / t", "5 * t", "t / 200"],
        figure: (v, f) => {
          const s = f.svg(380, 150);
          s.add(f.ground(20, 360, 120), f.rect(100, 120 - 40, 160, 40, "obj", 2), f.line(100, 112, 260, 112, "thin"), f.line(100, 104, 260, 104, "thin"), f.line(100, 96, 260, 96, "thin"), f.dimV(276, 80, 120, "t = " + f.n(v.t) + " mm", false, true), f.text(180, 60, FC(f, "200 yaprak", "200 sheets", "200 Blätter"), { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir paketteki 200 yaprak kâğıdın toplam kalınlığı bir cetvelle {t} mm ölçülüyor. Aynı kâğıttan 1 m yüksekliğinde bir yığın oluşturmak için kaç yaprak gerekir?",
          "The total thickness of 200 sheets of paper in a pack is measured with a ruler as {t} mm. How many sheets of this paper are needed to build a stack 1 m high?",
          "Die Gesamtdicke von 200 Blatt Papier in einem Paket wird mit einem Lineal zu {t} mm gemessen. Wie viele Blätter dieses Papiers werden für einen 1 m hohen Stapel benötigt?")),
        steps: X((w) => [
          w("1. adım (bir yaprak): kalınlık = {t} / 200 = {=t/200:3} mm.", "Step 1 (one sheet): thickness = {t} / 200 = {=t/200:3} mm.", "Schritt 1 (ein Blatt): Dicke = {t} / 200 = {=t/200:3} mm."),
          w("2. adım (yığın): 1 m = 1000 mm olduğundan sayı = 1000 / {=t/200:3} = {=200000/t:0} yaprak.", "Step 2 (stack): since 1 m = 1000 mm, the number = 1000 / {=t/200:3} = {=200000/t:0} sheets.", "Schritt 2 (Stapel): Wegen 1 m = 1000 mm ist die Anzahl 1000 / {=t/200:3} = {=200000/t:0} Blätter.")]),
      },
      { // k4 kat planı: ölçek → gerçek boyutlar → alan
        unit: "m²", decimals: 2,
        vars: { a: { values: [4, 5, 6, 8] }, b: { values: [3, 4, 5] }, K: { values: [50, 100] } },
        answer: "a * b * K * K / 10000", distractors: ["a * b", "a * b * K / 100", "a * b * K * K", "(a + b) * K / 100 * 2", "a * b * K * K / 100"],
        figure: (v, f) => {
          const s = f.svg(380, 170);
          s.add(f.rect(60, 30, 40 + 12 * v.a, 40 + 12 * v.b, "ghost"), f.dimH(60, 100 + 12 * v.a, 22, "a = " + f.n(v.a) + " cm", false, true), f.dimV(116 + 12 * v.a, 30, 70 + 12 * v.b, "b = " + f.n(v.b) + " cm", false, true), f.text(190, 150, FC(f, "kat planı, ölçek 1:", "floor plan, scale 1:", "Grundriss, Maßstab 1:") + f.n(v.K), { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Ölçeği 1:{K} olan bir kat planında dikdörtgen biçimli bir odanın kenarları {a} cm ve {b} cm ölçülüyor. Odanın gerçek taban alanı kaç m²'dir?",
          "On a floor plan of scale 1:{K}, the sides of a rectangular room measure {a} cm and {b} cm. What is the real floor area of the room, in m²?",
          "Auf einem Grundriss im Maßstab 1:{K} messen die Seiten eines rechteckigen Raums {a} cm und {b} cm. Wie groß ist die wirkliche Grundfläche des Raums in m²?")),
        steps: X((w) => [
          w("1. adım (gerçek kenarlar): {a} cm · {K} = {=a*K:0} cm = {=a*K/100:2} m; {b} cm · {K} = {=b*K:0} cm = {=b*K/100:2} m.", "Step 1 (real sides): {a} cm · {K} = {=a*K:0} cm = {=a*K/100:2} m; {b} cm · {K} = {=b*K:0} cm = {=b*K/100:2} m.", "Schritt 1 (wirkliche Seiten): {a} cm · {K} = {=a*K:0} cm = {=a*K/100:2} m; {b} cm · {K} = {=b*K:0} cm = {=b*K/100:2} m."),
          w("2. adım (alan): A = {=a*K/100:2} · {=b*K/100:2} = {=a*b*K*K/10000:2} m².", "Step 2 (area): A = {=a*K/100:2} · {=b*K/100:2} = {=a*b*K*K/10000:2} m².", "Schritt 2 (Fläche): A = {=a*K/100:2} · {=b*K/100:2} = {=a*b*K*K/10000:2} m².")]),
      },
      { // k5 Güneş sistemi modeli: Dünya çapından ölçek, sonra Güneş–Dünya uzaklığı
        unit: "m",
        vars: { D: { values: [1.28, 2.56, 6.4, 12.8] } },
        answer: "117.1875 * D", distractors: ["150 * D", "11718.75 * D", "1.171875 * D", "117.1875 * D * 10"],
        figure: (v, f) => {
          const s = f.svg(380, 150);
          s.add(f.gezegen(60, 62, 12, ""), f.text(60, 90, FC(f, "model Dünya", "model Earth", "Erdmodell"), { cls: "mut", halo: true }), f.dimH(48, 72, 36, "D = " + f.n(v.D) + " cm", false, true), f.gezegen(330, 62, 22, "", { yildiz: true }), f.text(330, 104, FC(f, "model Güneş", "model Sun", "Sonnenmodell"), { cls: "mut", halo: true }),
            f.arrow(90, 62, 296, 62, "acc", 8), f.text(190, 46, "L = ?", { cls: "b", halo: true }), f.text(190, 132, FC(f, "gerçek: Dünya çapı 12 800 km, Güneş–Dünya 150 milyon km", "real: Earth diameter 12 800 km, Sun–Earth 150 million km", "wirklich: Erddurchmesser 12 800 km, Sonne–Erde 150 Mio. km"), { size: 10, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Dünya'nın gerçek çapı 12 800 km'dir. Bir öğrenci Dünya'yı {D} cm çaplı bir küreyle modelliyor ve Güneş'i, gerçekte 150 milyon km uzakta olan konumuna aynı ölçekle yerleştirecek. Model Güneş ile model Dünya arasındaki uzaklık kaç m olmalıdır?",
          "The real diameter of the Earth is 12 800 km. A student models the Earth with a sphere of diameter {D} cm and will place the Sun at its real distance of 150 million km using the same scale. How many metres apart must the model Sun and the model Earth be?",
          "Der wirkliche Durchmesser der Erde beträgt 12 800 km. Ein Schüler modelliert die Erde mit einer Kugel von {D} cm Durchmesser und platziert die Sonne im gleichen Maßstab in ihrer wirklichen Entfernung von 150 Millionen km. Wie viele Meter müssen Sonnenmodell und Erdmodell voneinander entfernt sein?")),
        steps: X((w) => [
          w("1. adım (ölçek): 12 800 km = 1 280 000 000 cm; ölçek = {D} / 1 280 000 000, yani yaklaşık 1 : {=1280000000/D:0}.", "Step 1 (scale): 12 800 km = 1 280 000 000 cm; scale = {D} / 1 280 000 000, i.e. about 1 : {=1280000000/D:0}.", "Schritt 1 (Maßstab): 12 800 km = 1 280 000 000 cm; Maßstab = {D} / 1 280 000 000, also etwa 1 : {=1280000000/D:0}."),
          w("2. adım (uzaklık): 150 milyon km = 15 000 000 000 000 cm; model uzaklık = 15 000 000 000 000 / {=1280000000/D:0} = {=11718.75*D:0} cm = {=117.1875*D:0} m.", "Step 2 (distance): 150 million km = 15 000 000 000 000 cm; model distance = 15 000 000 000 000 / {=1280000000/D:0} = {=11718.75*D:0} cm = {=117.1875*D:0} m.", "Schritt 2 (Entfernung): 150 Mio. km = 15 000 000 000 000 cm; Modellentfernung = 15 000 000 000 000 / {=1280000000/D:0} = {=11718.75*D:0} cm = {=117.1875*D:0} m.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
