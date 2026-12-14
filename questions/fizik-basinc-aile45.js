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
            const s = f.svg(300, 196), yb = 160, bw = 84 * Math.sqrt(v.A), bh = 52, xl = 150 - bw / 2, yt = yb - bh;
            s.add(f.zemin("beton", 24, 276, yb), f.rect(xl, yt, bw, bh, "obj", 1), f.askiIpi(150, 16, yt, 34), f.line(144, yt, 156, yt, "ln thick"),
              f.arrow(172, yt - 8, 172, yt - 58, "acc"), f.text(180, yt - 40, "T", { size: 13, a: "start", halo: true }),
              f.text(xl - 8, yt + 32, "m = " + f.n(v.m) + FC(f, " ton", " t", " t"), { size: 12, a: "end", halo: true }),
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

  // ======================================================================================================
  // 2) fiz9-basinc-tipa-kuvvet-orta — sıvının tıpaya/vanaya uyguladığı kuvvetten (F = ρ·g·h·A) ters yönde derinlik, özkütle, alan
  //    küvet tıpası (en büyük derinlik), bilinmeyen sıvı (özkütle), sandal tabanı (en büyük alan), su kulesi vanası (seviye düşüşü),
  //    iki tıpalı kap (taban → yan tıpa oranı)
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const E12 = { size: 12, halo: true }, E12s = { size: 12, a: "start", halo: true }, E11 = { size: 11, halo: true, cls: "mut" };
    const IKI2 = (e) => `abs((${e}) * 100 - round((${e}) * 100)) < 0.000001`;
    QB.add({
      id: "fiz9-basinc-tipa-kuvvet-orta", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "aile45-basinc-tipa",
      celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 küvet tıpası en çok F'ye dayanıyor → küvete doldurulabilecek en büyük su derinliği (cm)
          vars: { A: { values: [10, 12, 16, 20] }, F: { values: [3, 4, 5, 6, 8] }, h: "100 * F / A" },
          where: [TAM("h"), "h >= 20", "h <= 60"],
          answer: "h", unit: "cm",
          distractors: ["1000 * F / A", "F / A", "10 * F / A", "50 * F / A"],
          figure: (v, f) => {
            const s = f.svg(330, 186), x = 24, y = 40, w = 200, H = 92, yb = y + H, lh = 1.3 * v.h, xt = x + 46;
            s.add(f.tipaSahne({ tur: "kap", kuvet: true, x, y, w, h: H, lh, tipalar: [{ yer: "taban", u: 46, b: 14 }] }),
              f.dimV(x + w - 34, yb - lh, yb, "h = ?", true, true),
              f.arrow(xt, yb + 10, xt, yb + 34, "acc"), f.text(xt + 8, yb + 26, "F", { size: 13, a: "start", halo: true }),
              f.text(x + w + 14, yb - 34, FC(f, "tıpa:", "plug:", "Stöpsel:"), { size: 11, a: "start", halo: true, cls: "mut" }),
              f.text(x + w + 14, yb - 16, "A = " + f.n(v.A) + " cm²", { size: 11, a: "start", halo: true }),
              f.text(x + w + 14, yb + 2, "F ≤ " + f.n(v.F) + " N", { size: 11, a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir küvetin tabanındaki gider deliği, kesit alanı {A} cm² olan lastik bir tıpayla kapatılmıştır. Tıpa, suyun kendisine uyguladığı kuvvet en çok {F} N olana kadar yerinde kalabiliyor. Tıpa yerinden çıkmadan küvete doldurulabilecek suyun derinliği en çok kaç cm'dir? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
            "The drain hole in the bottom of a bathtub is closed by a rubber plug of cross-section {A} cm². The plug stays in place as long as the force the water exerts on it is at most {F} N. What is the greatest depth of water, in cm, that can be filled into the tub without the plug coming out? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; ignore atmospheric pressure.)",
            "Das Abflussloch im Boden einer Badewanne ist mit einem Gummistöpsel des Querschnitts {A} cm² verschlossen. Der Stöpsel hält, solange die Kraft des Wassers auf ihn höchstens {F} N beträgt. Wie tief darf das Wasser in der Wanne höchstens sein, in cm, ohne dass der Stöpsel herausgedrückt wird? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
          steps: X((w) => [
            w("Tıpanın dayanabileceği en büyük basınç: P = F / A = {F} / {=A/10000:4} m² = {=10000*F/A} Pa.", "Greatest pressure the plug can withstand: P = F / A = {F} / {=A/10000:4} m² = {=10000*F/A} Pa.", "Größter Druck, den der Stöpsel aushält: P = F / A = {F} / {=A/10000:4} m² = {=10000*F/A} Pa."),
            w("P = ρ · g · h → h = {=10000*F/A} / (1000 · 10) = {=F/A:2} m = {h} cm.", "P = ρ · g · h → h = {=10000*F/A} / (1000 · 10) = {=F/A:2} m = {h} cm.", "P = ρ · g · h → h = {=10000*F/A} / (1000 · 10) = {=F/A:2} m = {h} cm."),
          ]),
        },
        { // k2 bilinmeyen sıvı: tabandaki tıpaya etkiyen kuvvet ölçülüyor → sıvının özkütlesi (g/cm³)
          vars: { d: { values: [0.8, 0.9, 1.1, 1.25] }, h: { values: [20, 40, 50] }, A: { values: [10, 20, 25] }, F: "d * h * A / 100" },
          where: [IKI2("F")],
          answer: "d", unit: "g/cm³", decimals: 2,
          distractors: ["10 * d", "d / 10", "2 * d", "d / 2"],
          figure: (v, f) => {
            const s = f.svg(310, 200), x = 92, y = 24, w = 90, H = 140, yb = y + H, lh = 2.2 * v.h, xt = x + w / 2;
            s.add(f.tipaSahne({ tur: "kap", cls: "liq2", x, y, w, h: H, lh, tipalar: [{ yer: "taban", u: w / 2, b: 14 }] }),
              f.dimV(x - 14, yb - lh, yb, "h = " + f.n(v.h) + " cm", true, true),
              f.arrow(xt, yb + 10, xt, yb + 32, "acc"), f.text(xt + 8, yb + 24, "F = " + f.n(v.F) + " N", { size: 12, a: "start", halo: true }),
              f.text(x + w + 12, yb - 12, FC(f, "tıpa: ", "plug: ", "Stöpsel: ") + f.n(v.A) + " cm²", { size: 11, a: "start", halo: true }),
              f.text(xt, yb - lh / 2, "?", E12));
            return s;
          },
          text: X((w) => w("Bir laboratuvarda, tabanında kesit alanı {A} cm² olan bir tıpa bulunan silindir biçimli bir kaba cinsi bilinmeyen bir sıvı, {h} cm yüksekliğe kadar dolduruluyor. Tıpaya bağlı bir kuvvet algılayıcısı, sıvının tıpaya uyguladığı kuvveti {F} N ölçüyor. Sıvının özkütlesi kaç g/cm³'tür? (g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
            "In a laboratory, an unknown liquid is poured to a height of {h} cm into a cylindrical vessel that has a plug of cross-section {A} cm² in its bottom. A force sensor attached to the plug measures the force of the liquid on the plug as {F} N. What is the density of the liquid, in g/cm³? (g = 10 N/kg; ignore atmospheric pressure.)",
            "Im Labor wird eine unbekannte Flüssigkeit bis zur Höhe {h} cm in ein zylindrisches Gefäß gefüllt, in dessen Boden ein Stöpsel des Querschnitts {A} cm² sitzt. Ein am Stöpsel befestigter Kraftsensor misst die Kraft der Flüssigkeit auf den Stöpsel zu {F} N. Wie groß ist die Dichte der Flüssigkeit in g/cm³? (g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
          steps: X((w) => [
            w("Tabandaki sıvı basıncı: P = F / A = {F} / {=A/10000:4} m² = {=10000*F/A} Pa.", "Liquid pressure at the bottom: P = F / A = {F} / {=A/10000:4} m² = {=10000*F/A} Pa.", "Flüssigkeitsdruck am Boden: P = F / A = {F} / {=A/10000:4} m² = {=10000*F/A} Pa."),
            w("ρ = P / (g · h) = {=10000*F/A} / (10 · {=h/100:2}) = {=1000*d} kg/m³ = {d} g/cm³.", "ρ = P / (g · h) = {=10000*F/A} / (10 · {=h/100:2}) = {=1000*d} kg/m³ = {d} g/cm³.", "ρ = P / (g · h) = {=10000*F/A} / (10 · {=h/100:2}) = {=1000*d} kg/m³ = {d} g/cm³."),
          ]),
        },
        { // k3 sandal tabanındaki tahliye deliği: su tıpayı alttan iter; tıpanın dayanımı → deliğin en büyük alanı (cm²)
          vars: { h: { values: [40, 50, 60, 80] }, F: { values: [6, 8, 10, 12, 15, 16] }, A: "100 * F / h" },
          where: [TAM("A"), "A >= 10", "A <= 30"],
          answer: "A", unit: "cm²",
          distractors: ["F / h", "10 * F / h", "1000 * F / h", "200 * F / h"],
          figure: (v, f) => {
            const s = f.svg(340, 190), yw = 74, dal = 1.1 * v.h, cx = 196, xt = cx - 60 + 84;
            s.add(f.tipaSahne({ tur: "tekne", x: 14, y: yw, w: 312, h: 112, cx, gw: 120, dalma: dal, tipalar: [{ u: 84, b: 14 }] }),
              f.dimV(cx - 108, yw, yw + dal, "h = " + f.n(v.h) + " cm", true, true),
              f.arrow(xt, yw + dal + 34, xt, yw + dal + 10, "acc"), f.text(xt + 8, yw + dal + 26, "F", { size: 13, a: "start", halo: true }),
              f.text(cx, 22, FC(f, "tıpa en çok ", "plug holds at most ", "Stöpsel hält höchstens ") + f.n(v.F) + " N", E12));
            return s;
          },
          text: X((w) => w("Bir sandalın tabanındaki su tahliye deliği, içeriden lastik bir tıpayla kapatılmıştır. Sandal göl suyunda yüzerken tabanı su yüzeyinin {h} cm altındadır. Tıpa, suyun kendisine alttan uyguladığı kuvvet en çok {F} N olana kadar yerinde kalabildiğine göre, deliğin kesit alanı en çok kaç cm² olabilir? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
            "The drain hole in the bottom of a rowing boat is closed from inside by a rubber plug. While the boat floats on a lake, its bottom is {h} cm below the water surface. The plug stays in place as long as the force the water exerts on it from below is at most {F} N. What is the largest possible cross-sectional area of the hole, in cm²? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; ignore atmospheric pressure.)",
            "Das Ablaufloch im Boden eines Ruderboots ist von innen mit einem Gummistöpsel verschlossen. Schwimmt das Boot auf einem See, liegt sein Boden {h} cm unter der Wasseroberfläche. Der Stöpsel hält, solange die Kraft des Wassers von unten höchstens {F} N beträgt. Wie groß darf die Querschnittsfläche des Lochs höchstens sein, in cm²? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
          steps: X((w) => [
            w("Sandal tabanı hizasında su basıncı: P = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h} Pa.", "Water pressure at the level of the boat's bottom: P = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h} Pa.", "Wasserdruck in Höhe des Bootsbodens: P = ρ · g · h = 1000 · 10 · {=h/100:2} = {=100*h} Pa."),
            w("A = F / P = {F} / {=100*h} = {=A/10000:4} m² = {A} cm².", "A = F / P = {F} / {=100*h} = {=A/10000:4} m² = {A} cm².", "A = F / P = {F} / {=100*h} = {=A/10000:4} m² = {A} cm²."),
          ]),
        },
        { // k4 su kulesi: zemindeki vanaya etkiyen kuvvet F1'den F2'ye düşüyor → depodaki seviyenin alçalması (m)
          vars: { A: { values: [20, 25, 40, 50] }, dh: { values: [2, 3, 4, 5] }, h2: { values: [12, 15, 18, 20] }, F1: "(h2 + dh) * A", F2: "h2 * A" },
          where: [...FARK("dh", "10 * dh", "h2 + dh", "h2", "dh / 10")],
          answer: "dh", unit: "m",
          distractors: ["10 * (F1 - F2) / A", "F1 / A", "F2 / A", "(F1 - F2) / A / 10"],
          figure: (v, f) => {
            const s = f.svg(330, 200), yb = 184, sc = 5, yv = yb - 9, ys2 = yv - v.h2 * sc, ys1 = ys2 - v.dh * sc, x = 40, w = 76, xv = 200;
            s.add(f.tipaSahne({ tur: "kule", x, y: ys1 - 8, w, h: v.dh * sc + 22, lh: 14, yb, xv }),
              f.dashed(x, ys1, x + w, ys1), f.text(x + w + 8, ys1, FC(f, "sabah", "morning", "morgens"), { size: 10, a: "start", cls: "mut", halo: true }),
              f.text(x + w + 8, ys2 + 2, FC(f, "akşam", "evening", "abends"), { size: 10, a: "start", cls: "mut", halo: true }),
              f.text(xv - 4, yv - 64, FC(f, "vana: ", "valve: ", "Ventil: ") + f.n(v.A) + " cm²", { size: 11, a: "start", halo: true }),
              f.text(xv - 4, yv - 46, "F₁ = " + f.n(v.F1) + " N", { size: 11, a: "start", halo: true }),
              f.text(xv + 28, yv - 9, "F₂ = " + f.n(v.F2) + " N", { size: 11, a: "start", halo: true }));
            return s;
          },
          text: X((w) => w("Bir su kulesinin deposundan inen boru, zemindeki kapalı bir vanaya bağlıdır ve boru tamamen suyla doludur. Sabah, suyun vananın {A} cm²'lik kapağına uyguladığı kuvvet {F1} N'dur. Gün içinde depodaki su kullanıldıkça akşam bu kuvvet {F2} N'a düşüyor. Depodaki su seviyesi kaç m alçalmıştır? (ρ<sub>su</sub> = 1000 kg/m³, g = 10 N/kg; açık hava basıncı hesaba katılmaz.)",
            "The pipe coming down from the tank of a water tower is connected to a closed valve at ground level, and the pipe is completely full of water. In the morning, the force of the water on the {A} cm² valve disc is {F1} N. As water is used during the day, this force has dropped to {F2} N by the evening. By how many m has the water level in the tank fallen? (ρ<sub>water</sub> = 1000 kg/m³, g = 10 N/kg; ignore atmospheric pressure.)",
            "Das vom Behälter eines Wasserturms herabführende Rohr ist am Boden mit einem geschlossenen Ventil verbunden; das Rohr ist vollständig mit Wasser gefüllt. Morgens übt das Wasser auf die {A} cm² große Ventilscheibe eine Kraft von {F1} N aus. Weil tagsüber Wasser entnommen wird, sinkt diese Kraft bis zum Abend auf {F2} N. Um wie viele m ist der Wasserspiegel im Behälter gesunken? (ρ<sub>Wasser</sub> = 1000 kg/m³, g = 10 N/kg; Luftdruck wird nicht berücksichtigt.)")),
          steps: X((w) => [
            w("Vanadaki basıncın azalması: ΔP = (F<sub>1</sub> − F<sub>2</sub>) / A = {=F1-F2} / {=A/10000:4} m² = {=10000*dh} Pa.", "Decrease of pressure at the valve: ΔP = (F<sub>1</sub> − F<sub>2</sub>) / A = {=F1-F2} / {=A/10000:4} m² = {=10000*dh} Pa.", "Druckabnahme am Ventil: ΔP = (F<sub>1</sub> − F<sub>2</sub>) / A = {=F1-F2} / {=A/10000:4} m² = {=10000*dh} Pa."),
            w("Basınç yalnız seviye farkına bağlıdır: Δh = ΔP / (ρ · g) = {=10000*dh} / 10000 = {dh} m.", "The pressure depends only on the height of the level: Δh = ΔP / (ρ · g) = {=10000*dh} / 10000 = {dh} m.", "Der Druck hängt nur von der Höhe des Wasserspiegels ab: Δh = ΔP / (ρ · g) = {=10000*dh} / 10000 = {dh} m."),
          ]),
        },
        { // k5 iki tıpalı kap: tabandaki tıpaya F1 → yan duvardaki tıpanın derinliği (h1 − u) ve alanıyla F2 (sıvı bilinmiyor; oran)
          vars: {
            d: { values: [0.8, 0.9, 1.2] }, h1: { values: [60, 80, 100] }, u: { values: [20, 30, 40] }, A1: { values: [10, 20] }, A2: { values: [20, 30, 40] },
            F1: "d * h1 * A1 / 100", F2: "d * (h1 - u) * A2 / 100",
          },
          where: [IKI("F1"), IKI("F2"), "A2 != A1", ...FARK("F2", "F1 * A2 / A1", "F1 * (h1 - u) / h1", "F1 * u * A2 / (h1 * A1)", "F1 * h1 * A2 / ((h1 - u) * A1)")],
          answer: "F2", unit: "N", decimals: 1,
          distractors: ["F1 * A2 / A1", "F1 * (h1 - u) / h1", "F1 * u * A2 / (h1 * A1)", "F1 * h1 * A2 / ((h1 - u) * A1)"],
          figure: (v, f) => {
            const s = f.svg(340, 200), x = 96, y = 26, w = 140, k = 1.2, lh = k * v.h1, H = lh + 14, yb = y + H, xt = x + 50;
            s.add(f.tipaSahne({ tur: "kap", x, y, w, h: H, lh, tipalar: [{ yer: "taban", u: 50, b: 14 }, { yer: "sag", u: k * v.u, b: 14 }] }),
              f.dimV(x - 14, yb - lh, yb, "h = " + f.n(v.h1) + " cm", true, true),
              f.dimV(x + w + 28, yb - k * v.u, yb, f.n(v.u) + " cm", false, true),
              f.arrow(xt, yb + 10, xt, yb + 30, "acc"), f.text(xt + 8, yb + 22, "F₁ = " + f.n(v.F1) + " N", { size: 11, a: "start", halo: true }),
              f.text(x + w + 14, yb - k * v.u - 24, "A₂ = " + f.n(v.A2) + " cm²", { size: 11, a: "start", halo: true }),
              f.text(xt - 8, yb + 22, "A₁ = " + f.n(v.A1) + " cm²", { size: 11, a: "end", halo: true }));
            return s;
          },
          text: X((w) => w("Cinsi bilinmeyen bir sıvıyla {h1} cm yüksekliğe kadar doldurulmuş bir kapta iki tıpa vardır: tabandaki tıpanın kesit alanı {A1} cm², yan duvardaki tıpanın kesit alanı {A2} cm²'dir ve yan tıpanın merkezi tabandan {u} cm yukarıdadır. Sıvının tabandaki tıpaya uyguladığı kuvvet {F1} N olduğuna göre, yan duvardaki tıpaya uyguladığı kuvvet kaç N'dur? (Yan tıpa küçük olduğundan basıncı merkezindeki basınç alınır; açık hava basıncı hesaba katılmaz.)",
            "A vessel filled to a height of {h1} cm with an unknown liquid has two plugs: the plug in the bottom has a cross-section of {A1} cm², the plug in the side wall has a cross-section of {A2} cm², and the centre of the side plug is {u} cm above the bottom. The liquid exerts a force of {F1} N on the bottom plug. What force, in N, does it exert on the side plug? (The side plug is small, so take the pressure at its centre; ignore atmospheric pressure.)",
            "Ein Gefäß ist bis zur Höhe {h1} cm mit einer unbekannten Flüssigkeit gefüllt und hat zwei Stöpsel: Der Stöpsel im Boden hat den Querschnitt {A1} cm², der Stöpsel in der Seitenwand den Querschnitt {A2} cm²; die Mitte des Seitenstöpsels liegt {u} cm über dem Boden. Die Flüssigkeit übt auf den Bodenstöpsel eine Kraft von {F1} N aus. Welche Kraft in N übt sie auf den Seitenstöpsel aus? (Der Seitenstöpsel ist klein; es gilt der Druck in seiner Mitte; Luftdruck wird nicht berücksichtigt.)")),
          steps: X((w) => [
            w("Yan tıpanın derinliği yüzeyden ölçülür: h<sub>2</sub> = {h1} − {u} = {=h1-u} cm. Aynı sıvıda basınç derinlikle orantılıdır: P<sub>2</sub> / P<sub>1</sub> = {=h1-u} / {h1}.", "The depth of the side plug is measured from the surface: h<sub>2</sub> = {h1} − {u} = {=h1-u} cm. In the same liquid, pressure is proportional to depth: P<sub>2</sub> / P<sub>1</sub> = {=h1-u} / {h1}.", "Die Tiefe des Seitenstöpsels wird von der Oberfläche gemessen: h<sub>2</sub> = {h1} − {u} = {=h1-u} cm. In derselben Flüssigkeit ist der Druck proportional zur Tiefe: P<sub>2</sub> / P<sub>1</sub> = {=h1-u} / {h1}."),
            w("F = P · A → F<sub>2</sub> = F<sub>1</sub> · (h<sub>2</sub> / h<sub>1</sub>) · (A<sub>2</sub> / A<sub>1</sub>) = {F1} · ({=h1-u} / {h1}) · ({A2} / {A1}) = {F2} N.", "F = P · A → F<sub>2</sub> = F<sub>1</sub> · (h<sub>2</sub> / h<sub>1</sub>) · (A<sub>2</sub> / A<sub>1</sub>) = {F1} · ({=h1-u} / {h1}) · ({A2} / {A1}) = {F2} N.", "F = P · A → F<sub>2</sub> = F<sub>1</sub> · (h<sub>2</sub> / h<sub>1</sub>) · (A<sub>2</sub> / A<sub>1</sub>) = {F1} · ({=h1-u} / {h1}) · ({A2} / {A1}) = {F2} N."),
          ]),
        },
      ],
    });
  }

  // ======================================================================================================
  // 3) fiz9-basinc-alan-grafik-orta — katı basıncı grafiklerinden okuma ve ters hesap
  //    tuğla P–A eğrisi (dışarı uzatma), kar ayakkabısı P–G doğrusu (alan), aynı maddeden silindirler P–h (özkütle),
  //    dolan kum kutusu P–t (kesişim + eğim → akış hızı), iki ayakkabı tabanı P–F (iki doğru → alan oranı)
  // ======================================================================================================
  { // blok kapsamı
    const { X, FC } = QB.ORTAK;
    const G = (f, o) => f.cokluGrafik(Object.assign({ x: 62, y: 30, w: 200, h: 130, fx: f.n, fy: f.n }, o));
    QB.add({
      id: "fiz9-basinc-alan-grafik-orta", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "aile45-basinc-grafik",
      celdiriciIsaret: true,
      unit: "kPa",
      scenarios: [
        { // k1 tuğla: iki yüzeyi için P–A eğrisi verilmiş; en küçük yüzeyine (grafikte yok) konunca basınç
          vars: {
            m: { values: [2, 2.4, 3, 3.6] }, L: { values: [20, 24] }, W: { values: [10, 12] }, H: { values: [5, 6] },
            A0: "L * W", A1: "L * H", A2: "W * H", P0: "100 * m / (L * W)", P1: "100 * m / (L * H)", P2: "100 * m / (W * H)",
          },
          where: ["W > H", IKI("P0"), IKI("P1"), IKI("P2"), ...FARK("P2", "P0 * A2 / A0", "P0", "P0 * (A0 / A2) * (A0 / A2)", "P0 * (A0 / A2 - 1)", "P1")],
          answer: "P2", unit: "kPa", decimals: 1,
          distractors: ["P0 * A2 / A0", "P0", "P0 * (A0 / A2) * (A0 / A2)", "P0 * (A0 / A2 - 1)"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xmax = 1.15 * v.A0, ymax = 1.35 * v.P1, pts = [];
            for (let a = v.A1; a <= v.A0 + 1e-9; a += (v.A0 - v.A1) / 24) pts.push([a, (100 * v.m) / a]);
            s.add(G(f, { xmax, ymax, xticks: [v.A1, v.A0], yticks: [v.P0, v.P1], pts, noktalar: [[v.A1, v.P1], [v.A0, v.P0]], xLabel: "A (cm²)", yLabel: "P (kPa)" }));
            return s;
          },
          text: X((w) => w("Boyutları {L} cm × {W} cm × {H} cm olan türdeş bir tuğla, yatay zemine önce {L} cm × {W} cm'lik, sonra {L} cm × {H} cm'lik yüzeyi üzerine konuyor ve zemine uyguladığı basınç ölçülüyor. Şekildeki grafik, basıncın tuğlanın zemine değen yüzey alanına bağlı değişimini bu iki yüzey arasında göstermektedir. Tuğla {W} cm × {H} cm'lik yüzeyi üzerine dik konursa zemine kaç kPa basınç uygular?",
            "A uniform brick measuring {L} cm × {W} cm × {H} cm is placed on level ground, first on its {L} cm × {W} cm face, then on its {L} cm × {H} cm face, and the pressure on the ground is measured. The graph shows how the pressure varies with the contact area between these two faces. If the brick is stood on its {W} cm × {H} cm face, what pressure, in kPa, does it exert on the ground?",
            "Ein homogener Ziegel mit den Maßen {L} cm × {W} cm × {H} cm wird auf ebenen Boden gelegt, zuerst auf seine {L} cm × {W} cm große Fläche, dann auf seine {L} cm × {H} cm große Fläche, und der Druck auf den Boden wird gemessen. Das Diagramm zeigt die Abhängigkeit des Drucks von der Auflagefläche zwischen diesen beiden Flächen. Welchen Druck in kPa übt der Ziegel aus, wenn er auf seine {W} cm × {H} cm große Fläche gestellt wird?")),
          steps: X((w) => [
            w("Grafikteki her nokta aynı ağırlığı verir: G = P · A = {P0} kPa · {A0} cm² = {=1000*P0} Pa · {=A0/10000:4} m² = {=10*m} N (P ile A ters orantılı).", "Every point on the graph gives the same weight: G = P · A = {P0} kPa · {A0} cm² = {=1000*P0} Pa · {=A0/10000:4} m² = {=10*m} N (P and A are inversely proportional).", "Jeder Punkt des Diagramms liefert dasselbe Gewicht: G = P · A = {P0} kPa · {A0} cm² = {=1000*P0} Pa · {=A0/10000:4} m² = {=10*m} N (P und A sind umgekehrt proportional)."),
            w("En küçük yüzey A = {W} · {H} = {A2} cm²: P = {=10*m} / {=A2/10000:4} = {=1000*P2} Pa = {P2} kPa.", "Smallest face A = {W} · {H} = {A2} cm²: P = {=10*m} / {=A2/10000:4} = {=1000*P2} Pa = {P2} kPa.", "Kleinste Fläche A = {W} · {H} = {A2} cm²: P = {=10*m} / {=A2/10000:4} = {=1000*P2} Pa = {P2} kPa."),
          ]),
        },
        { // k2 kar ayakkabılı kişi yük taşıdıkça P–G doğrusu → bir kar ayakkabısının kara değen alanı (cm²)
          vars: { A: { values: [1200, 1500, 2000, 2400] }, G0: { values: [600, 750, 900] }, P0: "10 * G0 / A", Ae: "A / 2" },
          where: [IKI("P0"), "P0 >= 2.5", ...FARK("Ae", "A", "A / 10", "A / 20", "2 * A")],
          answer: "Ae", unit: "cm²",
          distractors: ["10 * G0 / P0", "G0 / P0", "G0 / (2 * P0)", "20 * G0 / P0"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xmax = 1.25 * v.G0, ymax = 1.3 * v.P0;
            s.add(G(f, { xmax, ymax, xticks: [v.G0], yticks: [v.P0], pts: [[0, 0], [xmax, (v.P0 * xmax) / v.G0]], noktalar: [[v.G0, v.P0]], xLabel: "G (N)", yLabel: "P (kPa)" }));
            return s;
          },
          text: X((w) => w("Ayağına iki kar ayakkabısı takmış bir dağcı, sırt çantasına farklı yükler koyarak karla kaplı yatay zeminde duruyor. Dağcının yüküyle birlikte toplam ağırlığına (G) karşı kara uyguladığı basıncın (P) grafiği şekildeki gibidir. Ağırlık iki ayakkabıya eşit dağıldığına göre, bir kar ayakkabısının kara değen yüzey alanı kaç cm²'dir?",
            "A climber wearing two snowshoes stands on level snow-covered ground with different loads in a backpack. The graph shows the pressure (P) on the snow against the climber's total weight with the load (G). If the weight is shared equally by the two snowshoes, what is the contact area of one snowshoe with the snow, in cm²?",
            "Ein Bergsteiger mit zwei Schneeschuhen steht mit unterschiedlich beladenem Rucksack auf ebenem, verschneitem Boden. Das Diagramm zeigt den Druck (P) auf den Schnee in Abhängigkeit vom Gesamtgewicht samt Last (G). Wie groß ist die Auflagefläche eines Schneeschuhs in cm², wenn sich das Gewicht gleichmäßig auf beide Schuhe verteilt?")),
          steps: X((w) => [
            w("Doğrunun her noktasında P / G aynıdır; okunan noktadan toplam alan A = G / P = {G0} / {=1000*P0} = {=A/10000:2} m² = {A} cm².", "P / G is the same at every point of the line; from the marked point the total area is A = G / P = {G0} / {=1000*P0} = {=A/10000:2} m² = {A} cm².", "P / G ist an jedem Punkt der Geraden gleich; aus dem markierten Punkt folgt die Gesamtfläche A = G / P = {G0} / {=1000*P0} = {=A/10000:2} m² = {A} cm²."),
            w("Bu alan iki ayakkabının toplamıdır: bir ayakkabı {A} / 2 = {Ae} cm².", "This is the area of both snowshoes: one snowshoe {A} / 2 = {Ae} cm².", "Das ist die Fläche beider Schneeschuhe: ein Schuh {A} / 2 = {Ae} cm²."),
          ]),
        },
        { // k3 aynı maddeden farklı yükseklikte dik silindirler: P–h doğrusu → maddenin özkütlesi (g/cm³)
          vars: { d: { values: [2.4, 2.7, 7.8, 8.9] }, h0: { values: [10, 20, 30, 40] }, P0: "d * h0 / 10" },
          where: [IKI("P0")],
          answer: "d", unit: "g/cm³", decimals: 1,
          distractors: ["10 * d", "d / 10", "100 * d", "d / 2"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xmax = 1.25 * v.h0, ymax = 1.3 * v.P0;
            s.add(G(f, { xmax, ymax, xticks: [v.h0], yticks: [v.P0], pts: [[0, 0], [xmax, (v.P0 * xmax) / v.h0]], noktalar: [[v.h0, v.P0]], xLabel: "h (cm)", yLabel: "P (kPa)" }));
            return s;
          },
          text: X((w) => w("Aynı türdeş maddeden yapılmış, yükseklikleri farklı dik silindirler yatay zemine tabanları üzerinde konuyor. Silindirlerin zemine uyguladığı basıncın (P) silindir yüksekliğine (h) bağlı grafiği şekildeki gibidir. Silindirlerin yapıldığı maddenin özkütlesi kaç g/cm³'tür? (g = 10 N/kg)",
            "Upright cylinders of different heights, all made of the same uniform material, stand on their bases on level ground. The graph shows the pressure (P) they exert on the ground against their height (h). What is the density of the material, in g/cm³? (g = 10 N/kg)",
            "Senkrechte Zylinder unterschiedlicher Höhe aus demselben homogenen Stoff stehen mit ihrer Grundfläche auf ebenem Boden. Das Diagramm zeigt den Druck (P) auf den Boden in Abhängigkeit von der Zylinderhöhe (h). Wie groß ist die Dichte des Stoffes in g/cm³? (g = 10 N/kg)")),
          steps: X((w) => [
            w("Dik silindirde G = ρ · A · h · g olduğundan P = G / A = ρ · g · h: taban alanı sadeleşir, P yüksekliğe doğru orantılıdır.", "For an upright cylinder G = ρ · A · h · g, so P = G / A = ρ · g · h: the base area cancels and P is proportional to the height.", "Für einen senkrechten Zylinder gilt G = ρ · A · h · g, also P = G / A = ρ · g · h: die Grundfläche kürzt sich, P ist proportional zur Höhe."),
            w("ρ = P / (g · h) = {=1000*P0} / (10 · {=h0/100:2}) = {=1000*d} kg/m³ = {d} g/cm³.", "ρ = P / (g · h) = {=1000*P0} / (10 · {=h0/100:2}) = {=1000*d} kg/m³ = {d} g/cm³.", "ρ = P / (g · h) = {=1000*P0} / (10 · {=h0/100:2}) = {=1000*d} kg/m³ = {d} g/cm³."),
          ]),
        },
        { // k4 zemindeki kutuya sabit hızla kum dolar: P–t doğrusu (başlangıç değeri = boş kutu) → saniyede dolan kum (g/s)
          vars: {
            A: { values: [400, 500, 800] }, q: { values: [50, 100, 200] }, t1: { values: [20, 30, 40] }, m0: { values: [1, 2] },
            P0: "100000 * m0 / A", P1: "100000 * m0 / A + 100 * q * t1 / A",
          },
          where: [TAM("P0"), TAM("P1"), ...FARK("q", "q + 1000 * m0 / t1", "10 * q", "q / 10", "q * t1")],
          answer: "q", unit: "g/s",
          distractors: ["P1 * A / (100 * t1)", "(P1 - P0) * A / (10 * t1)", "(P1 - P0) * A / (1000 * t1)", "(P1 - P0) * A / 100"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xmax = 1.2 * v.t1, ymax = 1.25 * v.P1;
            s.add(G(f, { xmax, ymax, xticks: [v.t1], yticks: [v.P0, v.P1], pts: [[0, v.P0], [v.t1, v.P1]], noktalar: [[0, v.P0], [v.t1, v.P1]], xLabel: "t (s)", yLabel: "P (Pa)" }));
            return s;
          },
          text: X((w) => w("Yatay zemindeki boş bir kutunun içine, üstündeki bir huniden sabit hızla kum akmaktadır. Kutunun zemine değen yüzeyinin alanı {A} cm²'dir. Kutunun zemine uyguladığı basıncın (P) zamana (t) bağlı grafiği şekildeki gibi olduğuna göre, kutuya her saniye kaç g kum dolmaktadır? (g = 10 N/kg)",
            "Sand flows at a constant rate from a funnel into an empty box standing on level ground. The box touches the ground over an area of {A} cm². Given the graph of the pressure (P) the box exerts on the ground against time (t), how many grams of sand enter the box each second? (g = 10 N/kg)",
            "Aus einem Trichter rieselt Sand mit konstanter Rate in eine leere Kiste, die auf ebenem Boden steht. Die Auflagefläche der Kiste beträgt {A} cm². Das Diagramm zeigt den Druck (P) der Kiste auf den Boden in Abhängigkeit von der Zeit (t). Wie viele Gramm Sand gelangen pro Sekunde in die Kiste? (g = 10 N/kg)")),
          steps: X((w) => [
            w("t = 0'daki {P0} Pa boş kutudan gelir; {t1} s'de kumun eklediği basınç {P1} − {P0} = {=P1-P0} Pa, kumun ağırlığı ΔP · A = {=P1-P0} · {=A/10000:2} = {=q*t1/100} N.", "The {P0} Pa at t = 0 comes from the empty box; in {t1} s the sand adds {P1} − {P0} = {=P1-P0} Pa, so the sand's weight is ΔP · A = {=P1-P0} · {=A/10000:2} = {=q*t1/100} N.", "Die {P0} Pa bei t = 0 stammen von der leeren Kiste; in {t1} s erhöht der Sand den Druck um {P1} − {P0} = {=P1-P0} Pa, sein Gewicht ist ΔP · A = {=P1-P0} · {=A/10000:2} = {=q*t1/100} N."),
            w("Kum kütlesi {=q*t1/100} / 10 = {=q*t1/1000:2} kg = {=q*t1} g; her saniye {=q*t1} / {t1} = {q} g.", "Mass of sand {=q*t1/100} / 10 = {=q*t1/1000:2} kg = {=q*t1} g; per second {=q*t1} / {t1} = {q} g.", "Masse des Sandes {=q*t1/100} / 10 = {=q*t1/1000:2} kg = {=q*t1} g; pro Sekunde {=q*t1} / {t1} = {q} g."),
          ]),
        },
        { // k5 topuklu ayakkabı (K) ve spor ayakkabı (L) tabanı: iki P–F doğrusu → A_L / A_K
          vars: {
            AK: { values: [10, 20, 25] }, AL: { values: [100, 150, 200] }, FK: { values: [100, 200, 300] }, FL: { values: [400, 500, 600] },
            PK: "10 * FK / AK", PL: "10 * FL / AL", R: "AL / AK",
          },
          where: [TAM("PK"), TAM("PL"), TAM("R"), ...FARK("R", "PK / PL", "AK / AL", "PK * FK / (PL * FL)", "FL / FK")],
          answer: "R", unit: "", decimals: 1,
          distractors: ["PK / PL", "AK / AL", "PK * FK / (PL * FL)", "FL / FK"],
          figure: (v, f) => {
            const s = f.svg(340, 196), xmax = 1.15 * v.FL, ymax = 1.2 * v.PK, xK = Math.min(xmax, (ymax * 0.95 * v.FK) / v.PK);
            s.add(G(f, { xmax, ymax, xticks: [v.FK, v.FL], yticks: [v.PL, v.PK], pts: [[0, 0], [xK, (v.PK * xK) / v.FK]], seriler: [{ pts: [[0, 0], [xmax, (v.PL * xmax) / v.FL]] }],
              noktalar: [[v.FK, v.PK], [v.FL, v.PL]], etler: [{ et: "K", x: xK, y: (v.PK * xK) / v.FK, dx: 8 }, { et: "L", x: xmax, y: (v.PL * xmax) / v.FL, dx: 4, dy: -12 }], xLabel: "F (N)", yLabel: "P (kPa)" }));
            return s;
          },
          text: X((w) => w("Bir topuklu ayakkabının (K) ve bir spor ayakkabının (L) tabanları, bir basınç ölçüm aletinin yüzeyine düşey kuvvetlerle bastırılıyor. Şekildeki grafik, her ayakkabı için tabanın yüzeye uyguladığı basıncın (P) bastırma kuvvetine (F) bağlı değişimini göstermektedir. L ayakkabısının yüzeye değen alanı, K ayakkabısınınkinin kaç katıdır?",
            "The soles of a high-heeled shoe (K) and a trainer (L) are pressed with vertical forces onto the surface of a pressure-measuring device. The graph shows, for each shoe, how the pressure (P) on the surface varies with the pressing force (F). How many times the contact area of shoe K is the contact area of shoe L?",
            "Die Sohlen eines Stöckelschuhs (K) und eines Sportschuhs (L) werden mit senkrechten Kräften auf die Fläche eines Druckmessgeräts gedrückt. Das Diagramm zeigt für jeden Schuh den Druck (P) auf die Fläche in Abhängigkeit von der Andruckkraft (F). Das Wievielfache der Auflagefläche von K ist die Auflagefläche von L?")),
          steps: X((w) => [
            w("Her doğruda A = F / P sabittir: A<sub>K</sub> = {FK} / {=1000*PK} m² = {AK} cm², A<sub>L</sub> = {FL} / {=1000*PL} m² = {AL} cm².", "On each line A = F / P is constant: A<sub>K</sub> = {FK} / {=1000*PK} m² = {AK} cm², A<sub>L</sub> = {FL} / {=1000*PL} m² = {AL} cm².", "Auf jeder Geraden ist A = F / P konstant: A<sub>K</sub> = {FK} / {=1000*PK} m² = {AK} cm², A<sub>L</sub> = {FL} / {=1000*PL} m² = {AL} cm²."),
            w("A<sub>L</sub> / A<sub>K</sub> = {AL} / {AK} = {R}; eğimi küçük olan (L) daha geniş tabanlıdır.", "A<sub>L</sub> / A<sub>K</sub> = {AL} / {AK} = {R}; the line with the smaller slope (L) belongs to the larger sole.", "A<sub>L</sub> / A<sub>K</sub> = {AL} / {AK} = {R}; die Gerade mit der kleineren Steigung (L) gehört zur größeren Sohle."),
          ]),
        },
      ],
    });
  }
})();
