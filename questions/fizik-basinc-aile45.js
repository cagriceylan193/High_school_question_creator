// FİZİK · basınç (9. sınıf, Maarif FİZ.9.3.1–9.3.2) — aile-45 (#91): orta kalıplar.
//   1) tabandaki basınç değişiminden ek kuvvet, 2) sıvının tıpaya/vanaya uyguladığı kuvvetten derinlik/özkütle/alan, 3) basınç grafikleri.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45.js) yeniden hesaplar.
(function () {
  "use strict";

  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const IKI = (e) => `abs((${e}) * 10 - round((${e}) * 10)) < 0.000001`;
  const FARK = (...a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `abs((${x}) - (${y})) > 0.05`));

  // ======================================================================================================
  // 1) fiz9-basinc-ek-kuvvet-taban-orta — tabandaki basıncın değişiminden ek kuvveti/yükü bulma (ters soru)
  //    valiz + el (aşağı), vinç + blok (yukarı), akvaryum + su (ek kütle), sehpa + makine (3 ayak), kaşe + el (oran)
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const E12 = { size: 12, halo: true }, E11 = { size: 11, halo: true, cls: "mut" };
    QB.add({
      id: "fiz9-basinc-ek-kuvvet-taban-orta", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "aile45-basinc-ek-kuvvet",
      celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 yere yatırılmış valiz; kapağına düşey bastırılıyor → basınç artışından el kuvveti
          vars: {
            A: { values: [2400, 3000, 3200] }, m: { values: [12, 15, 18, 24] }, F: { values: [150, 240, 300, 360] },
            P1: "100000 * m / A", P2: "100000 * m / A + 10000 * F / A",
          },
          where: [TAM("P1"), TAM("P2"), ...FARK("F", "10 * m", "F + 10 * m", "10 * F", "F / 10")],
          answer: "F", unit: "N",
          distractors: ["P2 * A / 10000", "P1 * A / 10000", "(P2 - P1) * A / 1000", "(P2 - P1) * A / 100000"],
          figure: (v, f) => {
            const s = f.svg(340, 172), yb = 128;
            s.add(f.ground(12, 328, yb), f.nesne("suitcase", 30, yb - 44, 110, 44), f.nesne("suitcase", 196, yb - 44, 110, 44),
              f.text(85, 46, "A = " + f.n(v.A) + " cm²", E12), f.text(85, 66, "P₁ = " + f.n(v.P1) + " Pa", E12),
              f.arrow(222, 22, 222, yb - 46, "acc"), f.text(230, 32, "F", { size: 13, a: "start", halo: true }), f.text(272, 66, "P₂ = " + f.n(v.P2) + " Pa", E12),
              f.text(85, 160, FC(f, "önce", "before", "vorher"), E11), f.text(251, 160, FC(f, "bastırırken", "while pressing", "beim Drücken"), E11));
            return s;
          },
          text: X((w) => w("Yere yatırılmış dolu bir valizin yere değen yüzeyinin alanı {A} cm²'dir ve valiz yere {P1} Pa basınç uygulamaktadır. Valizin fermuarını kapatmak için kapağına elle düşey doğrultuda bastırıldığında valizin yere uyguladığı basınç {P2} Pa oluyor. Valize elle uygulanan kuvvet kaç N'dur?",
            "A full suitcase lies flat on the floor; its contact area with the floor is {A} cm² and it exerts a pressure of {P1} Pa on the floor. To close its zip, someone presses vertically down on its lid by hand, and the pressure the suitcase exerts on the floor becomes {P2} Pa. What force, in N, is applied to the suitcase by hand?",
            "Ein voller Koffer liegt flach auf dem Boden; seine Auflagefläche beträgt {A} cm², und er übt einen Druck von {P1} Pa auf den Boden aus. Um den Reißverschluss zu schließen, drückt jemand mit der Hand senkrecht auf den Deckel; der Druck des Koffers auf den Boden wird dabei {P2} Pa. Welche Kraft in N wird mit der Hand auf den Koffer ausgeübt?")),
          steps: X((w) => [
            w("Alan aynı kaldığı için basınçtaki artış yalnız el kuvvetinden gelir: ΔP = P<sub>2</sub> − P<sub>1</sub> = {P2} − {P1} = {=P2-P1} Pa.", "The area stays the same, so the pressure increase comes only from the hand: ΔP = P<sub>2</sub> − P<sub>1</sub> = {P2} − {P1} = {=P2-P1} Pa.", "Die Fläche bleibt gleich, also stammt die Druckzunahme nur von der Hand: ΔP = P<sub>2</sub> − P<sub>1</sub> = {P2} − {P1} = {=P2-P1} Pa."),
            w("F = ΔP · A = {=P2-P1} · {=A/10000:2} m² = {F} N.", "F = ΔP · A = {=P2-P1} · {=A/10000:2} m² = {F} N.", "F = ΔP · A = {=P2-P1} · {=A/10000:2} m² = {F} N."),
          ]),
        },
        { // k2 beton blok, vinç halatı yukarı çekiyor ama blok kalkmıyor → basınç azalır; halat kuvveti (kN)
          vars: {
            m: { values: [2, 3, 4] }, A: { values: [0.5, 0.8, 1.25, 2] }, T: { values: [5, 8, 10, 12, 15] },
            P: "(10 * m - T) / A",
          },
          where: ["T < 10 * m", "P >= 4", IKI("P"), ...FARK("T", "10 * m - T", "10 * m", "20 * m - T", "T / A")],
          answer: "T", unit: "kN",
          distractors: ["P * A", "10 * m", "10 * m + P * A", "10 * m / A - P"],
          figure: (v, f) => {
            const s = f.svg(300, 196), yb = 160, bw = 70 * Math.sqrt(v.A), bh = 52, xl = 150 - bw / 2, yt = yb - bh;
            s.add(f.zemin("beton", 24, 276, yb), f.rect(xl, yt, bw, bh, "obj", 1), f.askiIpi(150, 16, yt, 34), f.line(144, yt, 156, yt, "ln thick"),
              f.arrow(172, yt - 8, 172, yt - 58, "acc"), f.text(180, yt - 40, "T", { size: 13, a: "start", halo: true }),
              f.text(150, yt + bh / 2, "m = " + f.n(v.m) + FC(f, " ton", " t", " t"), { size: 11, halo: true }),
              f.text(xl - 8, yt + 12, "A = " + f.n(v.A) + " m²", { size: 12, a: "end", halo: true }),
              f.text(xl + bw + 8, yb - 12, "P = " + f.n(v.P) + " kPa", { size: 12, a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Kütlesi {m} ton olan beton bir blok, alanı {A} m² olan tabanıyla yatay zeminde durmaktadır. Bir vinç, bloğa bağlı halatı düşey doğrultuda yukarı çekiyor; blok yerden kalkmıyor, ancak bu sırada bloğun zemine uyguladığı basınç {P} kPa'ya düşüyor. Halatın bloğa uyguladığı kuvvet kaç kN'dur? (g = 10 N/kg)",
            "A concrete block of mass {m} tonnes rests on level ground on its base of area {A} m². A crane pulls the rope tied to the block vertically upward; the block does not leave the ground, but the pressure it exerts on the ground drops to {P} kPa. What force, in kN, does the rope exert on the block? (g = 10 N/kg)",
            "Ein Betonblock der Masse {m} Tonnen steht mit seiner {A} m² großen Grundfläche auf ebenem Boden. Ein Kran zieht das am Block befestigte Seil senkrecht nach oben; der Block hebt nicht ab, aber sein Druck auf den Boden sinkt auf {P} kPa. Welche Kraft in kN übt das Seil auf den Block aus? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Bloğun ağırlığı G = m · g = {=1000*m} · 10 = {=10*m} kN; zeminin bloğu taşıdığı kuvvet N = P · A = {P} · {A} = {=P*A} kN.", "Weight of the block G = m · g = {=1000*m} · 10 = {=10*m} kN; the force with which the ground supports it N = P · A = {P} · {A} = {=P*A} kN.", "Gewicht des Blocks G = m · g = {=1000*m} · 10 = {=10*m} kN; die Stützkraft des Bodens N = P · A = {P} · {A} = {=P*A} kN."),
            w("Blok dengede: T + N = G → T = {=10*m} − {=P*A} = {T} kN.", "The block is in equilibrium: T + N = G → T = {=10*m} − {=P*A} = {T} kN.", "Der Block ist im Gleichgewicht: T + N = G → T = {=10*m} − {=P*A} = {T} kN."),
          ]),
        },
        { // k3 zemindeki akvaryuma su ekleniyor → zemine basınç artışından eklenen suyun kütlesi (kg)
          vars: {
            A: { values: [1200, 1500, 2000, 2400] }, m0: { values: [20, 25, 30, 40] }, dm: { values: [12, 15, 18, 24, 30] },
            P1: "100000 * m0 / A", P2: "100000 * (m0 + dm) / A",
          },
          where: [TAM("P1"), TAM("P2"), ...FARK("dm", "10 * dm", "m0 + dm", "m0", "dm / 10")],
          answer: "dm", unit: "kg",
          distractors: ["(P2 - P1) * A / 10000", "P2 * A / 100000", "P1 * A / 100000", "(P2 - P1) * A / 1000000"],
          figure: (v, f) => {
            const s = f.svg(360, 176), x = 24, y = 40, w = 150, h = 104, l1 = 40, l2 = 40 + 2 * v.dm;
            s.add(f.kapSivi(x, y, w, h, l2, { kind: "akvaryum" }), f.dashed(x, y + h - l1, x + w, y + h - l1), f.ground(10, 190, y + h + 2),
              f.text(x + 6, y + h - l1 - 9, FC(f, "ilk seviye", "first level", "erste Höhe"), { size: 10, a: "start", cls: "mut", halo: true }),
              f.arrow(x + w / 2, 6, x + w / 2, y - 4, "ln"), f.text(x + w / 2 + 8, 14, FC(f, "su", "water", "Wasser"), { size: 11, a: "start", halo: true }),
              f.text(200, 64, "A = " + f.n(v.A) + " cm²", { size: 12, a: "start", halo: true }),
              f.text(200, 92, FC(f, "önce: ", "before: ", "vorher: ") + "P₁ = " + f.n(v.P1) + " Pa", { size: 11, a: "start", halo: true }),
              f.text(200, 114, FC(f, "sonra: ", "after: ", "nachher: ") + "P₂ = " + f.n(v.P2) + " Pa", { size: 11, a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("İçinde bir miktar su bulunan bir akvaryum, alanı {A} cm² olan tabanıyla yatay zeminde durmaktadır ve zemine {P1} Pa basınç uygulamaktadır. Akvaryuma bir kovayla su eklendikten sonra akvaryumun zemine uyguladığı basınç {P2} Pa oluyor. Akvaryuma kaç kg su eklenmiştir? (g = 10 N/kg)",
            "An aquarium containing some water stands on level ground on its base of area {A} cm² and exerts a pressure of {P1} Pa on the ground. After water is added with a bucket, the pressure the aquarium exerts on the ground becomes {P2} Pa. How many kg of water were added? (g = 10 N/kg)",
            "Ein Aquarium mit etwas Wasser steht mit seiner {A} cm² großen Grundfläche auf ebenem Boden und übt einen Druck von {P1} Pa auf den Boden aus. Nachdem mit einem Eimer Wasser nachgefüllt wurde, beträgt sein Druck auf den Boden {P2} Pa. Wie viele kg Wasser wurden nachgefüllt? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Eklenen suyun ağırlığı, zemine düşen ek kuvvettir: ΔF = (P<sub>2</sub> − P<sub>1</sub>) · A = {=P2-P1} · {=A/10000:2} = {=10*dm} N.", "The weight of the added water is the extra force on the ground: ΔF = (P<sub>2</sub> − P<sub>1</sub>) · A = {=P2-P1} · {=A/10000:2} = {=10*dm} N.", "Das Gewicht des nachgefüllten Wassers ist die zusätzliche Kraft auf den Boden: ΔF = (P<sub>2</sub> − P<sub>1</sub>) · A = {=P2-P1} · {=A/10000:2} = {=10*dm} N."),
            w("Kütle: m = ΔF / g = {=10*dm} / 10 = {dm} kg.", "Mass: m = ΔF / g = {=10*dm} / 10 = {dm} kg.", "Masse: m = ΔF / g = {=10*dm} / 10 = {dm} kg."),
          ]),
        },
        { // k4 üç ayaklı fotoğraf sehpası; makine takılınca her ayağın altındaki basınç artar → makinenin ağırlığı
          vars: {
            a: { values: [2, 2.5, 4] }, Wt: { values: [15, 18, 24, 30] }, W: { values: [9, 12, 15, 18] },
            P1: "10 * Wt / (3 * a)", P2: "10 * (Wt + W) / (3 * a)",
          },
          where: [IKI("P1"), IKI("P2"), ...FARK("W", "W / 3", "W + Wt", "10 * W", "Wt")],
          answer: "W", unit: "N", decimals: 0,
          distractors: ["(P2 - P1) * a / 10", "3 * P2 * a / 10", "3 * (P2 - P1) * a", "3 * P1 * a / 10"],
          figure: (v, f) => {
            const s = f.svg(340, 196), yb = 160;
            s.add(f.ground(14, 326, yb), f.ucAyak(90, yb, { H: 92, yayil: 42 }), f.ucAyak(250, yb, { H: 92, yayil: 42, kamera: true }),
              f.text(90, 48, "P₁ = " + f.n(v.P1) + " kPa", E12), f.text(250, 20, "P₂ = " + f.n(v.P2) + " kPa", E12),
              f.text(170, 184, FC(f, "her ayak: a = ", "each leg: a = ", "jedes Bein: a = ") + f.n(v.a) + " cm²", E11));
            return s;
          },
          text: X((w) => w("Üç ayaklı bir fotoğraf sehpasının her ayağının yere değen yüzeyi {a} cm²'dir. Sehpa boşken her ayağın yere uyguladığı basınç {P1} kPa'dır. Sehpanın tablasına bir fotoğraf makinesi takıldığında bu basınç {P2} kPa oluyor. Ağırlık üç ayağa eşit dağıldığına göre fotoğraf makinesinin ağırlığı kaç N'dur?",
            "Each leg of a three-legged camera tripod touches the floor over an area of {a} cm². With the tripod empty, the pressure under each leg is {P1} kPa. When a camera is mounted on the tripod head, this pressure becomes {P2} kPa. If the weight is shared equally by the three legs, what is the weight of the camera, in N?",
            "Jedes Bein eines dreibeinigen Fotostativs berührt den Boden mit einer Fläche von {a} cm². Bei leerem Stativ beträgt der Druck unter jedem Bein {P1} kPa. Wird eine Kamera auf den Stativkopf gesetzt, steigt dieser Druck auf {P2} kPa. Wie groß ist das Gewicht der Kamera in N, wenn sich das Gewicht gleichmäßig auf die drei Beine verteilt?")),
          steps: X((w) => [
            w("Bir ayaktaki kuvvet artışı: ΔF<sub>1</sub> = (P<sub>2</sub> − P<sub>1</sub>) · a = {=1000*(P2-P1)} Pa · {=a/10000:5} m² = {=W/3:1} N.", "Increase of force on one leg: ΔF<sub>1</sub> = (P<sub>2</sub> − P<sub>1</sub>) · a = {=1000*(P2-P1)} Pa · {=a/10000:5} m² = {=W/3:1} N.", "Kraftzunahme an einem Bein: ΔF<sub>1</sub> = (P<sub>2</sub> − P<sub>1</sub>) · a = {=1000*(P2-P1)} Pa · {=a/10000:5} m² = {=W/3:1} N."),
            w("Makinenin ağırlığı üç ayağa bölünür: G = 3 · {=W/3:1} = {W} N.", "The camera's weight is shared by three legs: G = 3 · {=W/3:1} = {W} N.", "Das Kameragewicht verteilt sich auf drei Beine: G = 3 · {=W/3:1} = {W} N."),
          ]),
        },
        { // k5 kaşe: kendi ağırlığıyla P0, bastırınca n·P0 → önce ağırlık (P0·A), sonra el kuvveti (n − 1)·G
          vars: {
            A: { values: [10, 16, 20, 25] }, W: { values: [2, 3, 4] }, n: { values: [11, 13, 16] },
            P0: "10000 * W / A",
          },
          where: [TAM("P0"), ...FARK("(n - 1) * W", "n * W", "(n + 1) * W", "10 * (n - 1) * W", "(n - 1) * W / 10")],
          answer: "(n - 1) * W", unit: "N",
          distractors: ["n * P0 * A / 10000", "(n + 1) * P0 * A / 10000", "(n - 1) * P0 * A / 1000", "(n - 1) * P0 * A / 100000"],
          figure: (v, f) => {
            const s = f.svg(340, 170), yb = 118, kw = 12 * Math.sqrt(v.A);
            s.add(f.rect(14, yb + 3, 312, 10, "obj", 1), f.kase(90, yb, { w: kw }), f.kase(250, yb, { w: kw }),
              f.text(90, 40, "P₀ = " + f.n(v.P0) + " Pa", E12),
              f.arrow(250, 14, 250, yb - 67, "acc"), f.text(258, 22, "F", { size: 13, a: "start", halo: true }), f.text(272, 52, "P = " + f.n(v.n) + "·P₀", { size: 12, a: "start", halo: true }),
              f.text(170, 150, FC(f, "kauçuk yüz: A = ", "rubber face: A = ", "Gummifläche: A = ") + f.n(v.A) + " cm²", E11));
            return s;
          },
          text: X((w) => w("Bir kaşenin alanı {A} cm² olan kauçuk yüzünün tamamı masadaki kâğıda değmektedir. Kaşe kendi hâlinde dururken kâğıda {P0} Pa basınç uygulamaktadır. Bir memur kaşenin sapına düşey doğrultuda bastırdığında kaşenin kâğıda uyguladığı basınç {n} katına çıkıyor. Memurun kaşeye uyguladığı kuvvet kaç N'dur?",
            "The whole rubber face of a stamp, of area {A} cm², touches a sheet of paper on a desk. Resting on its own, the stamp exerts a pressure of {P0} Pa on the paper. When a clerk presses vertically down on the handle, the pressure the stamp exerts on the paper becomes {n} times as large. What force, in N, does the clerk apply to the stamp?",
            "Die gesamte Gummifläche eines Stempels, {A} cm² groß, liegt auf einem Blatt Papier auf dem Schreibtisch. Ruht der Stempel nur auf seinem Eigengewicht, übt er einen Druck von {P0} Pa auf das Papier aus. Drückt ein Beamter senkrecht auf den Griff, wird der Druck des Stempels auf das Papier {n}-mal so groß. Welche Kraft in N übt der Beamte auf den Stempel aus?")),
          steps: X((w) => [
            w("Kaşenin ağırlığı: G = P<sub>0</sub> · A = {P0} · {=A/10000:4} = {W} N.", "Weight of the stamp: G = P<sub>0</sub> · A = {P0} · {=A/10000:4} = {W} N.", "Gewicht des Stempels: G = P<sub>0</sub> · A = {P0} · {=A/10000:4} = {W} N."),
            w("Basınç {n} katına çıktığına göre toplam kuvvet {n} · G = {=n*W} N; el kuvveti F = {=n*W} − {W} = {=(n-1)*W} N.", "The pressure becomes {n} times as large, so the total force is {n} · G = {=n*W} N; the hand force is F = {=n*W} − {W} = {=(n-1)*W} N.", "Der Druck wird {n}-mal so groß, also ist die Gesamtkraft {n} · G = {=n*W} N; die Handkraft ist F = {=n*W} − {W} = {=(n-1)*W} N."),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz9-basinc-tipa-kuvvet-orta (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz9-basinc-tipa-kuvvet-orta", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "aile45-basinc-tipa",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }

  // ---------- ISKELET fiz9-basinc-alan-grafik-orta (tools/iskelet.js, 2026-12-13): TODO'ları doldur; TODO kaldıkça check.js hata verir ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X } = QB.ORTAK;
    QB.add({
      id: "fiz9-basinc-alan-grafik-orta", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "aile45-basinc-grafik",
      unit: "TODO", // TODO: birim ("" birimsiz); gerekirse decimals: N
      scenarios: [
        { // k1 TODO: durum/düzenek 1 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 1 sorusu (tr)", "TODO scenario 1 question (en)", "TODO Szenario 1 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 1 adım 1 (tr)", "TODO scenario 1 step 1 (en)", "TODO Szenario 1 Schritt 1 (de)"),
            w("TODO kurgu 1 adım 2 (tr)", "TODO scenario 1 step 2 (en)", "TODO Szenario 1 Schritt 2 (de)"),
          ]),
        },
        { // k2 TODO: durum/düzenek 2 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 2 sorusu (tr)", "TODO scenario 2 question (en)", "TODO Szenario 2 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 2 adım 1 (tr)", "TODO scenario 2 step 1 (en)", "TODO Szenario 2 Schritt 1 (de)"),
            w("TODO kurgu 2 adım 2 (tr)", "TODO scenario 2 step 2 (en)", "TODO Szenario 2 Schritt 2 (de)"),
          ]),
        },
        { // k3 TODO: durum/düzenek 3 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 3 sorusu (tr)", "TODO scenario 3 question (en)", "TODO Szenario 3 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 3 adım 1 (tr)", "TODO scenario 3 step 1 (en)", "TODO Szenario 3 Schritt 1 (de)"),
            w("TODO kurgu 3 adım 2 (tr)", "TODO scenario 3 step 2 (en)", "TODO Szenario 3 Schritt 2 (de)"),
          ]),
        },
        { // k4 TODO: durum/düzenek 4 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 4 sorusu (tr)", "TODO scenario 4 question (en)", "TODO Szenario 4 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 4 adım 1 (tr)", "TODO scenario 4 step 1 (en)", "TODO Szenario 4 Schritt 1 (de)"),
            w("TODO kurgu 4 adım 2 (tr)", "TODO scenario 4 step 2 (en)", "TODO Szenario 4 Schritt 2 (de)"),
          ]),
        },
        { // k5 TODO: durum/düzenek 5 (yalnız ad/etiket değil; DURUM ve DÜZENEK değişsin, kurguya özel şekil)
          vars: { a: { values: [2, 3, 4, 5] }, b: { values: [7, 8, 9] } }, // TODO
          answer: "a * b + 1", // TODO
          distractors: ["a * b", "a + b", "a * b + 2", "a * b - 1"], // TODO: yanılgıya dayalı 4 çeldirici
          figure: (v, f) => { const s = f.svg(300, 150); /* TODO: sahne parçalarıyla kurguya özel şekil (ofis/sahne-katalogu.md) */ return s; },
          text: X((w) => w("TODO kurgu 5 sorusu (tr)", "TODO scenario 5 question (en)", "TODO Szenario 5 Frage (de)")),
          steps: X((w) => [
            w("TODO kurgu 5 adım 1 (tr)", "TODO scenario 5 step 1 (en)", "TODO Szenario 5 Schritt 1 (de)"),
            w("TODO kurgu 5 adım 2 (tr)", "TODO scenario 5 step 2 (en)", "TODO Szenario 5 Schritt 2 (de)"),
          ]),
        },
      ],
    });
  }
})();
