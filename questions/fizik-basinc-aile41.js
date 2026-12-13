// FİZİK · basınç (10. sınıf, zor) — aile-41 (#71), YAZAR B: hidrolikte seviye farkı ve piston ağırlığı,
// ince sıvı sütunu ile büyük yüzeye kuvvet (Pascal fıçısı), gazda basınç iletimi (supap, emniyet valfi).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile41.js) yeniden hesaplar.
(function () {
  "use strict";
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  const FARK = (...a) => a.flatMap((x, i) => a.slice(i + 1).map((y) => `round(${x}) != round(${y})`));

  // hid: hidrolik düzenek (solda dar silindir, sağda bir ya da iki geniş silindir, altta bağlantı borusu).
  //   o: {y1, y2 (piston üst yüzeyleri, px), sol, sag (silindir altındaki yazılar), yukSol, yukSag (piston üstündeki kutu yazısı),
  //       F1 (dar pistona yukarıdan ok + yazı), olcu (iki piston yüzeyi arasındaki düşey fark yazısı), ust (üst not), iki (iki geniş silindir), sivi}
  function hid(f, o) {
    const W = 340, H = 236, base = 192, yT = 34, xs = 30, ws = 28;
    const xb = o.iki ? 140 : 196, wb = o.iki ? 64 : 112, xb2 = xb + wb + 26, xEnd = o.iki ? xb2 + wb : xb + wb;
    const s = f.svg(W, H);
    s.add(f.rect(xs, o.y1 + 6, ws, base - o.y1 - 6, "liq"), f.rect(xb, o.y2 + 6, wb, base - o.y2 - 6, "liq"), f.rect(xs, base, xEnd - xs, 14, "liq"));
    if (o.iki) s.add(f.rect(xb2, o.y2 + 6, wb, base - o.y2 - 6, "liq"));
    s.add(f.polyline([[xs, yT], [xs, base + 14], [xEnd, base + 14], [xEnd, yT]]), f.polyline([[xs + ws, yT], [xs + ws, base], [xb, base], [xb, yT]]));
    if (o.iki) s.add(f.polyline([[xb + wb, yT], [xb + wb, base], [xb2, base], [xb2, yT]]));
    s.add(f.rect(xs - 2, o.y1, ws + 4, 6, "obj"), f.rect(xb - 2, o.y2, wb + 4, 6, "obj"));
    if (o.iki) s.add(f.rect(xb2 - 2, o.y2, wb + 4, 6, "obj"));
    s.add(f.text(xs + ws / 2 + 6, base + 30, o.sol, { size: 11, halo: true }));
    s.add(f.text(o.iki ? (xb + xEnd) / 2 : xb + wb / 2, base + 30, o.sag, { size: 11, halo: true }));
    if (o.yukSol) s.add(f.rect(xs + 2, o.y1 - 22, ws - 4, 22, "obj", 3), f.text(xs + ws + 6, o.y1 - 12, o.yukSol, { a: "start", size: 11, halo: true }));
    if (o.etSol) s.add(f.text(xs + ws + 6, o.y1 + 3, o.etSol, { a: "start", size: 11, halo: true }));
    if (o.yukSag) { // [ad, kütle] iki satır ya da tek satır
      const [a1, a2] = [].concat(o.yukSag), cx = o.iki ? (xb + xEnd) / 2 : xb + wb / 2, bw = o.iki ? 130 : wb - 8, yk = o.iki ? o.y2 - 8 : o.y2, bh = a2 ? 40 : 26;
      if (o.iki) s.add(f.rect(xb - 6, o.y2 - 8, xEnd - xb + 12, 8, "obj"));
      s.add(f.rect(cx - bw / 2, yk - bh, bw, bh, "obj", 4));
      if (a2) s.add(f.text(cx, yk - 27, a1, { size: 11, halo: true }), f.text(cx, yk - 12, a2, { size: 11, halo: true }));
      else s.add(f.text(cx, yk - 13, a1, { size: 11, halo: true }));
    }
    if (o.F1) s.add(f.arrow(xs + ws / 2, o.y1 - 34, xs + ws / 2, o.y1 - 1), f.text(xs + ws + 6, o.y1 - 14, o.F1, { a: "start", size: 11, halo: true }));
    if (o.olcu) {
      const ya = Math.min(o.y1, o.y2), yb = Math.max(o.y1, o.y2), xm = xb - 14;
      s.add(f.dashed(xs + ws + 2, o.y1, xb - 2, o.y1), f.dashed(xs + ws + 2, o.y2, xb - 2, o.y2), f.dimV(xm, ya, yb, o.olcu, true, true));
    }
    if (o.sivi) s.add(f.text(o.iki ? xb + wb / 2 : xb + wb / 2, (o.y2 + base) / 2 + 6, o.sivi, { size: 11, cls: "mut", halo: true }));
    if (o.ust) s.add(f.text(W - 6, 14, o.ust, { a: "end", size: 11, cls: "mut", halo: true }));
    return s;
  }

  // ---------- fiz10-basinc-hidrolik-seviye-farki-zor ----------
  { // blok kapsamı: ortak yardımcılar (questions/_ortak.js) bu bloğa özel adlarla alınır
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz10-basinc-hidrolik-seviye-farki-zor", subject: "fizik", topic: "basinc", grade: 10, level: 3,
      aile: "basinc-hidrolik",
      celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 oto kaldırıcı: küçük piston büyük pistondan h yukarıda (yağ) → F₁ = (Mg/A₂ − ρgh)·A₁
          vars: {
            M: { values: [800, 1000, 1200, 1500] }, A2: { values: [400, 500, 800, 1000] }, A1: { values: [10, 20, 25] }, h: { values: [0.5, 1, 1.5] },
            F: "10 * M * A1 / A2 - 0.8 * h * A1",
            d1: "10 * M * A1 / A2", d2: "10 * M * A1 / A2 + 0.8 * h * A1", d3: "10 * M * A1 / A2 - 8 * h * A1", d4: "10 * M * A2 / A1",
          },
          where: [TAM("F"), "F >= 60", "F <= 500", "d3 >= 10", ...FARK("F", "d1", "d2", "d3", "d4")],
          answer: "F", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { y1: 96, y2: 96 + 36 * v.h, sol: "A₁ = " + f.n(v.A1) + " cm²", sag: "A₂ = " + f.n(v.A2) + " cm²", F1: "F₁ = ?",
            yukSag: [FC(f, "otomobil", "car", "Auto"), f.n(v.M) + " kg"], olcu: "h = " + f.n(v.h) + " m", sivi: FC(f, "yağ", "oil", "Öl"), ust: FC(f, "yağ: 0,8 g/cm³", "oil: 0.8 g/cm³", "Öl: 0,8 g/cm³") }),
          text: X((w) => w("Bir oto servisindeki hidrolik kaldırıcının büyük pistonu (alanı {A2} cm²) üzerinde {M} kg kütleli bir otomobil duruyor. Küçük pistonun (alanı {A1} cm²) alt yüzeyi, şekildeki gibi büyük pistonun alt yüzeyinden h = {h} m yukarıdadır. Pistonların ağırlığı ve sürtünme önemsiz, yağın özkütlesi 0,8 g/cm³ olduğuna göre sistemi dengede tutmak için küçük pistona uygulanması gereken F₁ kuvveti kaç N'dur? (g = 10 m/s²)",
            "In a garage a car of mass {M} kg stands on the large piston (area {A2} cm²) of a hydraulic lift. As shown, the lower face of the small piston (area {A1} cm²) is h = {h} m higher than the lower face of the large piston. The pistons' weights and friction are negligible and the oil's density is 0.8 g/cm³. What force F₁, in N, must act on the small piston to keep the system in equilibrium? (g = 10 m/s²)",
            "In einer Autowerkstatt steht ein Auto der Masse {M} kg auf dem großen Kolben (Fläche {A2} cm²) einer Hebebühne. Wie gezeigt liegt die Unterseite des kleinen Kolbens (Fläche {A1} cm²) h = {h} m höher als die Unterseite des großen Kolbens. Kolbengewichte und Reibung sind vernachlässigbar, die Dichte des Öls ist 0,8 g/cm³. Welche Kraft F₁ in N muss am kleinen Kolben wirken, damit das System im Gleichgewicht bleibt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Büyük pistonun altında basınç: P₂ = M·g / A₂ = {=10*M} N / {=A2/10000:2} m² = {=100000*M/A2} Pa.", "Pressure under the large piston: P₂ = M·g / A₂ = {=10*M} N / {=A2/10000:2} m² = {=100000*M/A2} Pa.", "Druck unter dem großen Kolben: P₂ = M·g / A₂ = {=10*M} N / {=A2/10000:2} m² = {=100000*M/A2} Pa."),
            w("Küçük piston h kadar yukarıda olduğundan altındaki basınç ρ·g·h kadar küçüktür: P₁ = P₂ − 800·10·{h} = {=100000*M/A2 - 8000*h} Pa. F₁ = P₁·A₁ = {=100000*M/A2 - 8000*h}·{=A1/10000:4} = {F} N.", "The small piston is h higher, so the pressure under it is smaller by ρ·g·h: P₁ = P₂ − 800·10·{h} = {=100000*M/A2 - 8000*h} Pa. F₁ = P₁·A₁ = {=100000*M/A2 - 8000*h}·{=A1/10000:4} = {F} N.", "Der kleine Kolben liegt h höher, also ist der Druck darunter um ρ·g·h kleiner: P₁ = P₂ − 800·10·{h} = {=100000*M/A2 - 8000*h} Pa. F₁ = P₁·A₁ = {=100000*M/A2 - 8000*h}·{=A1/10000:4} = {F} N."),
          ]),
        },
        { // k2 berber koltuğu: pistonlar aynı düzeyde, küçük pistonun kütlesi var → F₁ = Mg·A₁/A₂ − m₁g
          vars: {
            M: { values: [120, 150, 180, 240] }, A2: { values: [150, 200, 300] }, A1: { values: [10, 15, 20] }, m1: { values: [1, 2] },
            F: "10 * M * A1 / A2 - 10 * m1",
            d1: "10 * M * A1 / A2", d2: "10 * M * A1 / A2 + 10 * m1", d3: "10 * M * A1 / A2 - m1", d4: "10 * M * A2 / A1 - 10 * m1",
          },
          where: [TAM("F"), "F >= 20", ...FARK("F", "d1", "d2", "d3", "d4")],
          answer: "F", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { y1: 120, y2: 120, sol: "A₁ = " + f.n(v.A1) + " cm²", sag: "A₂ = " + f.n(v.A2) + " cm²", F1: "F₁ = ?",
            etSol: "m₁ = " + f.n(v.m1) + " kg", yukSag: [FC(f, "koltuk + kişi", "chair + person", "Stuhl + Person"), f.n(v.M) + " kg"], sivi: FC(f, "yağ", "oil", "Öl") }),
          text: X((w) => w("Bir berber koltuğunun hidrolik düzeneğinde koltuk, müşteri ve büyük piston birlikte {M} kg'dır; büyük pistonun alanı {A2} cm²'dir. Pedalın bastığı küçük pistonun alanı {A1} cm², kütlesi m₁ = {m1} kg'dır. İki pistonun alt yüzeyi aynı yatay düzlemdedir. Sürtünme önemsiz olduğuna göre koltuğu dengede tutmak için küçük pistona pedalın uygulaması gereken F₁ kuvveti kaç N'dur? (g = 10 m/s²)",
            "In the hydraulic mechanism of a barber's chair, the chair, the customer and the large piston together have a mass of {M} kg; the large piston's area is {A2} cm². The small piston pushed by the pedal has area {A1} cm² and mass m₁ = {m1} kg. The lower faces of both pistons are at the same level. Friction is negligible. What force F₁, in N, must the pedal exert on the small piston to keep the chair in equilibrium? (g = 10 m/s²)",
            "Im Hydrauliksystem eines Friseurstuhls haben Stuhl, Kunde und großer Kolben zusammen die Masse {M} kg; die Fläche des großen Kolbens ist {A2} cm². Der vom Pedal gedrückte kleine Kolben hat die Fläche {A1} cm² und die Masse m₁ = {m1} kg. Die Unterseiten beider Kolben liegen auf gleicher Höhe. Die Reibung ist vernachlässigbar. Welche Kraft F₁ in N muss das Pedal auf den kleinen Kolben ausüben, damit der Stuhl im Gleichgewicht bleibt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Aynı düzeydeki iki piston altında basınç eşittir: P = M·g / A₂ = {=10*M} / {=A2/10000:2} = {=100000*M/A2} Pa. Bu basınç küçük pistonu yukarı P·A₁ = {=10*M*A1/A2} N ile iter.", "At the same level the pressure under both pistons is equal: P = M·g / A₂ = {=10*M} / {=A2/10000:2} = {=100000*M/A2} Pa. It pushes the small piston up with P·A₁ = {=10*M*A1/A2} N.", "Auf gleicher Höhe ist der Druck unter beiden Kolben gleich: P = M·g / A₂ = {=10*M} / {=A2/10000:2} = {=100000*M/A2} Pa. Er drückt den kleinen Kolben mit P·A₁ = {=10*M*A1/A2} N nach oben."),
            w("Küçük pistonun dengesi: F₁ + m₁·g = P·A₁ → F₁ = {=10*M*A1/A2} − {=10*m1} = {F} N.", "Equilibrium of the small piston: F₁ + m₁·g = P·A₁ → F₁ = {=10*M*A1/A2} − {=10*m1} = {F} N.", "Gleichgewicht des kleinen Kolbens: F₁ + m₁·g = P·A₁ → F₁ = {=10*M*A1/A2} − {=10*m1} = {F} N."),
          ]),
        },
        { // k3 su dolu laboratuvar düzeneği: iki pistonda da yük; seviye farkı (ters soru) h = (P₁ − P₂)/(ρg)
          vars: {
            m1: { values: [1, 1.5, 2, 2.5] }, m2: { values: [2, 3, 4, 5] },
            h: "10 * (5 * m1 - m2)",
            d1: "10 * (5 * m1 + m2)", d2: "50 * m1", d3: "100 * (5 * m1 - m2)", d4: "5 * (5 * m1 - m2)",
          },
          where: ["h >= 15", "h <= 80", ...FARK("h", "d1", "d2", "d3", "d4")],
          answer: "h", decimals: 0, unit: "cm",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { y1: 70 + 1.1 * v.h, y2: 70, sol: "A₁ = 20 cm²", sag: "A₂ = 100 cm²", yukSol: "m₁ = " + f.n(v.m1) + " kg", yukSag: "m₂ = " + f.n(v.m2) + " kg",
            olcu: "h = ?", sivi: FC(f, "su", "water", "Wasser") }),
          text: X((w) => w("Bir laboratuvarda su dolu bir hidrolik düzeneğin alanı 20 cm² olan dar pistonu üzerine m₁ = {m1} kg, alanı 100 cm² olan geniş pistonu üzerine m₂ = {m2} kg kütleli bir cisim konuyor. Pistonların ağırlığı ve sürtünme önemsizdir. Denge kurulduğunda dar pistonun alt yüzeyi, geniş pistonun alt yüzeyinden kaç cm aşağıda kalır? (Suyun özkütlesi 1 g/cm³, g = 10 m/s²)",
            "In a laboratory, a body of mass m₁ = {m1} kg is placed on the narrow piston (area 20 cm²) of a water-filled hydraulic set-up and a body of mass m₂ = {m2} kg on the wide piston (area 100 cm²). The pistons' weights and friction are negligible. At equilibrium, how many cm below the lower face of the wide piston is the lower face of the narrow piston? (Density of water 1 g/cm³, g = 10 m/s²)",
            "In einem Labor wird auf den schmalen Kolben (Fläche 20 cm²) einer mit Wasser gefüllten Hydraulikanordnung ein Körper der Masse m₁ = {m1} kg und auf den breiten Kolben (Fläche 100 cm²) einer der Masse m₂ = {m2} kg gelegt. Kolbengewichte und Reibung sind vernachlässigbar. Wie viele cm liegt im Gleichgewicht die Unterseite des schmalen Kolbens unter der Unterseite des breiten Kolbens? (Dichte von Wasser 1 g/cm³, g = 10 m/s²)")),
          steps: X((w) => [
            w("Pistonların altındaki basınçlar: P₁ = m₁·g / A₁ = {=10*m1} / 0,002 = {=5000*m1} Pa; P₂ = m₂·g / A₂ = {=10*m2} / 0,01 = {=1000*m2} Pa.", "Pressures under the pistons: P₁ = m₁·g / A₁ = {=10*m1} / 0.002 = {=5000*m1} Pa; P₂ = m₂·g / A₂ = {=10*m2} / 0.01 = {=1000*m2} Pa.", "Drücke unter den Kolben: P₁ = m₁·g / A₁ = {=10*m1} / 0,002 = {=5000*m1} Pa; P₂ = m₂·g / A₂ = {=10*m2} / 0,01 = {=1000*m2} Pa."),
            w("Basıncı büyük olan dar piston daha derindedir; fark su sütunuyla karşılanır: ρ·g·h = P₁ − P₂ = {=5000*m1 - 1000*m2} Pa → h = {=5000*m1 - 1000*m2} / 10000 = {=h/100:2} m = {h} cm.", "The narrow piston has the larger pressure, so it is deeper; the difference is made up by a water column: ρ·g·h = P₁ − P₂ = {=5000*m1 - 1000*m2} Pa → h = {=5000*m1 - 1000*m2} / 10000 = {=h/100:2} m = {h} cm.", "Der schmale Kolben hat den größeren Druck, liegt also tiefer; die Differenz trägt eine Wassersäule: ρ·g·h = P₁ − P₂ = {=5000*m1 - 1000*m2} Pa → h = {=5000*m1 - 1000*m2} / 10000 = {=h/100:2} m = {h} cm."),
          ]),
        },
        { // k4 tersane yat platformu: pompa pistonu platform pistonundan h aşağıda → en büyük yük M = (F₁/A₁ − ρgh)·A₂/g
          vars: {
            F1: { values: [400, 500, 600] }, A1: { values: [8, 10] }, h: { values: [2, 3, 4] }, A2: { values: [0.4, 0.5] },
            M: "(10000 * F1 / A1 - 9000 * h) * A2 / 10",
            d1: "10000 * F1 / A1 * A2 / 10", d2: "(10000 * F1 / A1 + 9000 * h) * A2 / 10", d3: "(10000 * F1 / A1 - 9000 * h) * A2", d4: "(10000 * F1 / A1 - 90000 * h) * A2 / 10",
          },
          where: [TAM("M"), "d4 >= 1000", ...FARK("M", "d1", "d2", "d3", "d4")],
          answer: "M", decimals: 0, unit: "kg",
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { y1: 70 + 22 * v.h, y2: 70, sol: "A₁ = " + f.n(v.A1) + " cm²", sag: "A₂ = " + f.n(v.A2) + " m²", F1: "F₁ = " + f.n(v.F1) + " N",
            yukSag: FC(f, "platform + tekne", "platform + boat", "Plattform + Boot"), olcu: "h = " + f.n(v.h) + " m", sivi: FC(f, "yağ", "oil", "Öl"), ust: FC(f, "yağ: 0,9 g/cm³", "oil: 0.9 g/cm³", "Öl: 0,9 g/cm³") }),
          text: X((w) => w("Bir tersanede tekneleri sudan çıkaran hidrolik platformda, pompanın küçük pistonunun alanı {A1} cm², platformu taşıyan büyük pistonun alanı {A2} m²'dir. Küçük pistonun alt yüzeyi, büyük pistonun alt yüzeyinden h = {h} m aşağıdadır. Küçük pistona en çok F₁ = {F1} N'luk kuvvet uygulanabildiğine göre platform ve tekne birlikte en çok kaç kg olabilir? (Pistonların ağırlığı ve sürtünme önemsiz; yağın özkütlesi 0,9 g/cm³, g = 10 m/s²)",
            "At a shipyard a hydraulic platform lifts boats out of the water. The pump's small piston has area {A1} cm² and the large piston carrying the platform has area {A2} m². The lower face of the small piston is h = {h} m below the lower face of the large piston. The small piston can be pushed with at most F₁ = {F1} N. What is the largest total mass of platform and boat, in kg? (Pistons' weights and friction negligible; oil density 0.9 g/cm³, g = 10 m/s²)",
            "In einer Werft hebt eine hydraulische Plattform Boote aus dem Wasser. Der kleine Pumpenkolben hat die Fläche {A1} cm², der große Kolben unter der Plattform die Fläche {A2} m². Die Unterseite des kleinen Kolbens liegt h = {h} m unter der Unterseite des großen Kolbens. Auf den kleinen Kolben kann höchstens F₁ = {F1} N wirken. Wie groß darf die Gesamtmasse von Plattform und Boot höchstens sein, in kg? (Kolbengewichte und Reibung vernachlässigbar; Dichte des Öls 0,9 g/cm³, g = 10 m/s²)")),
          steps: X((w) => [
            w("Küçük pistonun altındaki basınç: P₁ = F₁ / A₁ = {F1} / {=A1/10000:4} = {=10000*F1/A1} Pa.", "Pressure under the small piston: P₁ = F₁ / A₁ = {F1} / {=A1/10000:4} = {=10000*F1/A1} Pa.", "Druck unter dem kleinen Kolben: P₁ = F₁ / A₁ = {F1} / {=A1/10000:4} = {=10000*F1/A1} Pa."),
            w("Büyük piston h kadar yukarıda: P₂ = P₁ − ρ·g·h = {=10000*F1/A1} − 900·10·{h} = {=10000*F1/A1 - 9000*h} Pa. M·g = P₂·A₂ → M = {=10000*F1/A1 - 9000*h}·{A2} / 10 = {M} kg.", "The large piston is h higher: P₂ = P₁ − ρ·g·h = {=10000*F1/A1} − 900·10·{h} = {=10000*F1/A1 - 9000*h} Pa. M·g = P₂·A₂ → M = {=10000*F1/A1 - 9000*h}·{A2} / 10 = {M} kg.", "Der große Kolben liegt h höher: P₂ = P₁ − ρ·g·h = {=10000*F1/A1} − 900·10·{h} = {=10000*F1/A1 - 9000*h} Pa. M·g = P₂·A₂ → M = {=10000*F1/A1 - 9000*h}·{A2} / 10 = {M} kg."),
          ]),
        },
        { // k5 fabrika: tek pompa, platformu taşıyan iki özdeş büyük piston → F₁ = Mg·A₁/(2A₂)
          vars: {
            M: { values: [600, 800, 1000, 1200] }, A2: { values: [200, 250, 400] }, A1: { values: [5, 8, 10] },
            F: "10 * M * A1 / (2 * A2)",
            d1: "10 * M * A1 / A2", d2: "10 * M * A1 / (4 * A2)", d3: "M * A1 / (2 * A2)", d4: "10 * M * A2 / (2 * A1)",
          },
          where: [TAM("F"), "d3 >= 2", ...FARK("F", "d1", "d2", "d3", "d4")],
          answer: "F", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => hid(f, { iki: true, y1: 116, y2: 116, sol: "A₁ = " + f.n(v.A1) + " cm²", sag: FC(f, "her biri ", "each ", "je ") + "A₂ = " + f.n(v.A2) + " cm²", F1: "F₁ = ?",
            yukSag: [FC(f, "platform", "platform", "Plattform"), f.n(v.M) + " kg"], sivi: FC(f, "yağ", "oil", "Öl") }),
          text: X((w) => w("Bir fabrikadaki yük platformu, aynı pompaya bağlı ve alanı {A2} cm² olan iki özdeş büyük pistonun üzerine oturuyor; platform ve üzerindeki yük birlikte {M} kg'dır ve ağırlık iki pistona eşit dağılıyor. Pompanın küçük pistonunun alanı {A1} cm²'dir ve üç pistonun alt yüzeyi aynı yatay düzlemdedir. Pistonların ağırlığı ve sürtünme önemsiz olduğuna göre platformu dengede tutmak için küçük pistona uygulanması gereken F₁ kuvveti kaç N'dur? (g = 10 m/s²)",
            "In a factory a load platform rests on two identical large pistons, each of area {A2} cm², connected to the same pump; platform and load together have a mass of {M} kg, shared equally by the two pistons. The pump's small piston has area {A1} cm², and the lower faces of all three pistons are at the same level. The pistons' weights and friction are negligible. What force F₁, in N, must act on the small piston to keep the platform in equilibrium? (g = 10 m/s²)",
            "In einer Fabrik ruht eine Lastplattform auf zwei gleichen großen Kolben mit je {A2} cm² Fläche, die an dieselbe Pumpe angeschlossen sind; Plattform und Last haben zusammen die Masse {M} kg, die sich gleichmäßig auf beide Kolben verteilt. Der kleine Pumpenkolben hat die Fläche {A1} cm², die Unterseiten aller drei Kolben liegen auf gleicher Höhe. Kolbengewichte und Reibung sind vernachlässigbar. Welche Kraft F₁ in N muss am kleinen Kolben wirken, damit die Plattform im Gleichgewicht bleibt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Ağırlık iki pistona eşit dağılır: her büyük piston {=5*M} N taşır; altındaki basınç P = {=5*M} / {=A2/10000:4} = {=50000*M/A2} Pa.", "The weight is shared equally: each large piston carries {=5*M} N; the pressure under it is P = {=5*M} / {=A2/10000:4} = {=50000*M/A2} Pa.", "Das Gewicht verteilt sich gleichmäßig: jeder große Kolben trägt {=5*M} N; der Druck darunter ist P = {=5*M} / {=A2/10000:4} = {=50000*M/A2} Pa."),
            w("Aynı düzeyde basınç her yerde aynıdır (Pascal): F₁ = P·A₁ = {=50000*M/A2}·{=A1/10000:4} = {F} N.", "At the same level the pressure is the same everywhere (Pascal): F₁ = P·A₁ = {=50000*M/A2}·{=A1/10000:4} = {F} N.", "Auf gleicher Höhe ist der Druck überall gleich (Pascal): F₁ = P·A₁ = {=50000*M/A2}·{=A1/10000:4} = {F} N."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz10-basinc-ince-sutun-kuvvet-zor ----------
  { // önce sıvı sütununun derinliği/basıncı (ya da iletilen basınç), sonra büyük yüzeye etki eden kuvvet
    const { X, FC } = QB.ORTAK;
    QB.add({
      id: "fiz10-basinc-ince-sutun-kuvvet-zor", subject: "fizik", topic: "basinc", grade: 10, level: 3,
      aile: "basinc-sivi-kuvvet",
      celdiriciIsaret: true,
      unit: "N",
      scenarios: [
        { // k1 Pascal fıçısı: borudaki su sütunu h = V/a, kapağa ek kuvvet ΔF = ρ·g·h·A
          vars: {
            V: { values: [500, 1000, 1500, 2000, 3000] }, a: { values: [2, 2.5, 4, 5] }, A: { values: [0.2, 0.25, 0.4, 0.5] },
            hc: "V / a", F: "100 * hc * A",
            d1: "V / 100", d2: "50 * hc * A", d3: "100 * hc * A + V / 100", d4: "1000 * hc * A",
          },
          where: ["hc >= 200", "hc <= 700", TAM("F"), ...FARK("F", "d1", "d2", "d3", "d4")],
          answer: "F", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 240), yl = 154, top = yl - 20 * v.hc / 100;
            s.add(f.ground(30, 310, 224), f.rect(90, 160, 140, 64, "liq", 6), f.rect(90, 160, 140, 64, "ln", 6), f.rect(86, 154, 148, 6, "obj"),
              f.rect(156, top, 8, yl - top, "liq"), f.line(156, 10, 156, yl), f.line(164, 10, 164, yl),
              f.text(172, 22, "a = " + f.n(v.a) + " cm²", { a: "start", size: 11, halo: true }),
              f.text(148, (top + yl) / 2, "V = " + f.n(v.V) + " cm³", { a: "end", size: 11, halo: true }),
              f.text(160, 182, FC(f, "kapak: A = ", "lid: A = ", "Deckel: A = ") + f.n(v.A) + " m²", { size: 11, halo: true }),
              f.text(160, 204, "ΔF = ?", { size: 11, cls: "b", halo: true }));
            return s;
          },
          text: X((w) => w("Tamamen su dolu kapalı bir fıçının kapağının alanı A = {A} m²'dir. Kapağın ortasına takılan, iç kesit alanı a = {a} cm² olan ince ve uzun düşey bir boruya yukarıdan V = {V} cm³ su dökülüyor ve su boruda birikiyor. Borudaki su, fıçının kapağına içeriden etki eden kuvveti kaç N artırır? (Suyun özkütlesi 1 g/cm³, g = 10 m/s²)",
            "A closed barrel is completely full of water; its lid has area A = {A} m². A long thin vertical pipe with inner cross-section a = {a} cm² is fitted at the middle of the lid, and V = {V} cm³ of water is poured into it and stays in the pipe. By how many N does the water in the pipe increase the force exerted on the lid from inside? (Density of water 1 g/cm³, g = 10 m/s²)",
            "Ein geschlossenes Fass ist vollständig mit Wasser gefüllt; sein Deckel hat die Fläche A = {A} m². In die Deckelmitte ist ein langes, dünnes senkrechtes Rohr mit dem Innenquerschnitt a = {a} cm² eingesetzt, in das V = {V} cm³ Wasser gegossen werden, die im Rohr stehen bleiben. Um wie viel N erhöht das Wasser im Rohr die Kraft, die von innen auf den Deckel wirkt? (Dichte von Wasser 1 g/cm³, g = 10 m/s²)")),
          steps: X((w) => [
            w("Borudaki su sütununun yüksekliği: h = V / a = {V} / {a} = {hc} cm = {=hc/100:2} m.", "Height of the water column in the pipe: h = V / a = {V} / {a} = {hc} cm = {=hc/100:2} m.", "Höhe der Wassersäule im Rohr: h = V / a = {V} / {a} = {hc} cm = {=hc/100:2} m."),
            w("Kapak hizasında basınç ρ·g·h = 1000·10·{=hc/100:2} = {=100*hc} Pa artar; bu artış kapağın her yerine iletilir: ΔF = ΔP·A = {=100*hc}·{A} = {F} N (borudaki suyun ağırlığı yalnız {=V/100} N'dur).", "At the lid the pressure rises by ρ·g·h = 1000·10·{=hc/100:2} = {=100*hc} Pa, and this rise acts on the whole lid: ΔF = ΔP·A = {=100*hc}·{A} = {F} N (the water in the pipe weighs only {=V/100} N).", "Am Deckel steigt der Druck um ρ·g·h = 1000·10·{=hc/100:2} = {=100*hc} Pa, und zwar auf der ganzen Deckelfläche: ΔF = ΔP·A = {=100*hc}·{A} = {F} N (das Wasser im Rohr wiegt nur {=V/100} N)."),
          ]),
        },
        { // k2 su torbası + tahta + öğrenci (ters soru): borudaki su yüksekliğinden basınç, basınçtan kütle
          vars: {
            A: { values: [0.1, 0.15, 0.2, 0.25] }, h: { values: [15, 20, 25, 30, 40] },
            M: "10 * h * A",
            d1: "100 * h * A", d2: "5 * h * A", d3: "10 * h / A", d4: "h * A",
          },
          where: [TAM("M"), "M >= 30", "M <= 70", "d4 >= 2", ...FARK("M", "d1", "d2", "d3", "d4")],
          answer: "M", decimals: 0, unit: "kg",
          figure: (v, f) => {
            const s = f.svg(340, 236), yb = 186, yw = yb - 2.2 * v.h;
            s.add(f.ground(20, 320, 210), f.rect(60, yb, 150, 24, "liq", 10), f.rect(60, yb, 150, 24, "ln", 10), f.rect(54, yb - 8, 162, 8, "obj"),
              f.rect(110, yb - 66, 50, 58, "obj", 6), f.text(135, yb - 37, "M = ?", { cls: "b", halo: true }),
              f.rect(210, 194, 24, 8, "liq"), f.rect(226, yw, 8, 202 - yw, "liq"),
              f.polyline([[208, 194], [226, 194], [226, 40]]), f.polyline([[208, 202], [234, 202], [234, 40]]),
              f.dashed(216, yb, 256, yb), f.dashed(238, yw, 256, yw), f.dimV(250, yw, yb, "h = " + f.n(v.h) + " cm", false, true),
              f.text(135, yb - 80, FC(f, "tahta: A = ", "board: A = ", "Brett: A = ") + f.n(v.A) + " m²", { size: 11, halo: true }),
              f.text(135, yb + 12, FC(f, "su torbası", "water bag", "Wasserbeutel"), { size: 11, cls: "mut", halo: true }));
            return s;
          },
          distractors: ["d1", "d2", "d3", "d4"],
          text: X((w) => w("Yerdeki su dolu esnek bir torbanın üstüne alanı A = {A} m² olan hafif bir tahta konuyor; torbaya bağlı ince, saydam bir boru düşey tutuluyor. Bir öğrenci tahtanın üstüne çıkıp dengede durduğunda borudaki su yüzeyi, tahtanın torbaya değdiği yüzeyden h = {h} cm yukarıda kalıyor. Öğrencinin kütlesi kaç kg'dır? (Suyun özkütlesi 1 g/cm³, g = 10 m/s²; torbanın üst yüzeyi tahtanın altı kadardır.)",
            "A light board of area A = {A} m² is laid on a flexible water-filled bag on the ground; a thin transparent tube connected to the bag is held vertical. When a student stands still on the board, the water surface in the tube is h = {h} cm above the surface where the board touches the bag. What is the student's mass, in kg? (Density of water 1 g/cm³, g = 10 m/s²; the bag's top face is as large as the underside of the board.)",
            "Auf einen am Boden liegenden, mit Wasser gefüllten flexiblen Beutel wird ein leichtes Brett der Fläche A = {A} m² gelegt; ein dünnes, durchsichtiges Rohr am Beutel wird senkrecht gehalten. Steht ein Schüler ruhig auf dem Brett, liegt die Wasseroberfläche im Rohr h = {h} cm über der Fläche, an der das Brett den Beutel berührt. Wie groß ist die Masse des Schülers in kg? (Dichte von Wasser 1 g/cm³, g = 10 m/s²; die Oberseite des Beutels ist so groß wie die Brettunterseite.)")),
          steps: X((w) => [
            w("Tahtanın altındaki su basıncı, borudaki h yüksekliğindeki su sütununun basıncına eşittir: P = ρ·g·h = 1000·10·{=h/100:2} = {=100*h} Pa.", "The water pressure under the board equals that of the water column of height h in the tube: P = ρ·g·h = 1000·10·{=h/100:2} = {=100*h} Pa.", "Der Wasserdruck unter dem Brett ist gleich dem der Wassersäule der Höhe h im Rohr: P = ρ·g·h = 1000·10·{=h/100:2} = {=100*h} Pa."),
            w("Bu basınç tahtayı yukarı P·A ile iter ve öğrencinin ağırlığını dengeler: M·g = {=100*h}·{A} = {=10*M} N → M = {M} kg.", "This pressure pushes the board up with P·A, balancing the student's weight: M·g = {=100*h}·{A} = {=10*M} N → M = {M} kg.", "Dieser Druck drückt das Brett mit P·A nach oben und hält dem Gewicht des Schülers das Gleichgewicht: M·g = {=100*h}·{A} = {=10*M} N → M = {M} kg."),
          ]),
        },
        { // k3 ağzına kadar dolu şişe: tıpaya F → basınç artışı F/a → tabana ek kuvvet F·A/a
          vars: {
            F: { values: [10, 15, 20, 30] }, a: { values: [2, 2.5, 4] }, A: { values: [40, 50, 60, 80] },
            dF: "F * A / a",
            d1: "F", d2: "F * (A - a) / a", d3: "F * A / a + F", d4: "F * a / A * 10",
          },
          where: [TAM("dF"), "d4 >= 2", ...FARK("dF", "d1", "d2", "d3", "d4")],
          answer: "dF", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 236), P = [[158, 46], [158, 78], [120, 96], [120, 206], [220, 206], [220, 96], [182, 78], [182, 46]];
            s.add(f.poly(P, "liq"), f.polyline([[158, 34], ...P, [182, 34]]), f.rect(155, 30, 30, 16, "obj", 2),
              f.arrow(170, 2, 170, 28), f.text(180, 12, "F = " + f.n(v.F) + " N", { a: "start", size: 11, halo: true }),
              f.text(150, 60, FC(f, "tıpa: a = ", "cork: a = ", "Korken: a = ") + f.n(v.a) + " cm²", { a: "end", size: 11, halo: true }),
              f.text(170, 140, FC(f, "su", "water", "Wasser"), { size: 11, cls: "mut", halo: true }), f.text(170, 180, "ΔF = ?", { size: 11, cls: "b", halo: true }),
              f.text(170, 222, FC(f, "taban: A = ", "bottom: A = ", "Boden: A = ") + f.n(v.A) + " cm²", { size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Ağzına kadar su dolu bir cam şişenin ağzına, alanı a = {a} cm² olan sızdırmaz bir tıpa yerleştiriliyor. Tıpaya düşey olarak F = {F} N'luk kuvvet uygulandığında, suyun şişenin alanı A = {A} cm² olan düz tabanına uyguladığı kuvvet kaç N artar? (Su sıkıştırılamaz kabul edilir.)",
            "A watertight cork of area a = {a} cm² is fitted into the mouth of a glass bottle filled to the brim with water. When a vertical force F = {F} N is applied to the cork, by how many N does the force exerted by the water on the bottle's flat bottom of area A = {A} cm² increase? (Water is taken as incompressible.)",
            "In die Öffnung einer randvoll mit Wasser gefüllten Glasflasche wird ein dichter Korken der Fläche a = {a} cm² gesetzt. Wirkt auf den Korken senkrecht eine Kraft F = {F} N, um wie viel N steigt die Kraft des Wassers auf den ebenen Flaschenboden mit der Fläche A = {A} cm²? (Wasser gilt als inkompressibel.)")),
          steps: X((w) => [
            w("Tıpanın suya yaptığı ek basınç: ΔP = F / a = {F} / {=a/10000:5} = {=10000*F/a} Pa.", "Extra pressure from the cork on the water: ΔP = F / a = {F} / {=a/10000:5} = {=10000*F/a} Pa.", "Zusätzlicher Druck des Korkens auf das Wasser: ΔP = F / a = {F} / {=a/10000:5} = {=10000*F/a} Pa."),
            w("Sıvı bu basınç artışını her yöne aynen iletir (Pascal); tabana ek kuvvet: ΔF = ΔP·A = {=10000*F/a}·{=A/10000:4} = {dF} N.", "The liquid transmits this rise unchanged in all directions (Pascal); extra force on the bottom: ΔF = ΔP·A = {=10000*F/a}·{=A/10000:4} = {dF} N.", "Die Flüssigkeit überträgt den Druckanstieg unverändert nach allen Seiten (Pascal); Zusatzkraft auf den Boden: ΔF = ΔP·A = {=10000*F/a}·{=A/10000:4} = {dF} N."),
          ]),
        },
        { // k4 yağ–su katmanlı tank: taban basıncı iki katmanın toplamı, sonra vana kapağına kuvvet
          vars: {
            h1: { values: [0.5, 1, 1.5] }, h2: { values: [1, 1.5, 2, 2.5] }, a: { values: [50, 100, 150] },
            F: "(8000 * h1 + 10000 * h2) * a / 10000",
            d1: "10000 * (h1 + h2) * a / 10000", d2: "8000 * (h1 + h2) * a / 10000", d3: "10000 * h2 * a / 10000", d4: "8000 * h1 * a / 10000",
          },
          where: ["h1 + h2 <= 3.5", TAM("F"), ...FARK("F", "d1", "d2", "d3", "d4")],
          answer: "F", decimals: 0,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 236), yb = 196, k = 40, yw = yb - k * v.h2, yo = yw - k * v.h1;
            s.add(f.rect(70, yo, 160, yw - yo, "liq2"), f.rect(70, yw, 160, yb - yw, "liq"), f.polyline([[70, 34], [70, yb], [230, yb], [230, 34]]),
              f.text(150, (yo + yw) / 2, FC(f, "yağ (0,8 g/cm³)", "oil (0.8 g/cm³)", "Öl (0,8 g/cm³)"), { size: 11, halo: true }),
              f.text(150, (yw + yb) / 2, FC(f, "su", "water", "Wasser"), { size: 11, halo: true }),
              f.dimV(250, yo, yw, "h₁ = " + f.n(v.h1) + " m", false, true), f.dimV(250, yw, yb, "h₂ = " + f.n(v.h2) + " m", false, true),
              f.rect(96, yb, 36, 8, "obj"), f.text(114, 220, FC(f, "vana kapağı: a = ", "valve cover: a = ", "Ventildeckel: a = ") + f.n(v.a) + " cm²", { a: "start", size: 11, halo: true }));
            return s;
          },
          text: X((w) => w("Üstü açık bir depolama tankında, suyun (1 g/cm³) üstünde onunla karışmayan h₁ = {h1} m kalınlığında bir yağ (0,8 g/cm³) katmanı vardır; su katmanının yüksekliği h₂ = {h2} m'dir. Tankın düz tabanındaki tahliye vanasının kapağının alanı a = {a} cm²'dir. Sıvıların bu kapağa uyguladığı kuvvet kaç N'dur? (Açık hava basıncı kapağın iki yüzüne de etki ettiğinden hesaba katılmaz; g = 10 m/s².)",
            "An open storage tank holds water (1 g/cm³) with a layer of oil (0.8 g/cm³), h₁ = {h1} m thick and immiscible with water, floating on top; the water layer is h₂ = {h2} m high. The cover of the drain valve in the tank's flat bottom has area a = {a} cm². What force, in N, do the liquids exert on this cover? (Atmospheric pressure acts on both sides of the cover and is ignored; g = 10 m/s².)",
            "Ein oben offener Lagertank enthält Wasser (1 g/cm³), auf dem eine damit nicht mischbare Ölschicht (0,8 g/cm³) der Dicke h₁ = {h1} m liegt; die Wasserschicht ist h₂ = {h2} m hoch. Der Deckel des Ablassventils im ebenen Tankboden hat die Fläche a = {a} cm². Welche Kraft in N üben die Flüssigkeiten auf diesen Deckel aus? (Der Luftdruck wirkt auf beide Seiten des Deckels und bleibt unberücksichtigt; g = 10 m/s².)")),
          steps: X((w) => [
            w("Tabandaki sıvı basıncı iki katmanın katkılarının toplamıdır: P = ρ<sub>yağ</sub>·g·h₁ + ρ<sub>su</sub>·g·h₂ = 800·10·{h1} + 1000·10·{h2} = {=8000*h1} + {=10000*h2} = {=8000*h1+10000*h2} Pa.", "The liquid pressure at the bottom is the sum of both layers: P = ρ<sub>oil</sub>·g·h₁ + ρ<sub>water</sub>·g·h₂ = 800·10·{h1} + 1000·10·{h2} = {=8000*h1} + {=10000*h2} = {=8000*h1+10000*h2} Pa.", "Der Flüssigkeitsdruck am Boden ist die Summe beider Schichten: P = ρ<sub>Öl</sub>·g·h₁ + ρ<sub>Wasser</sub>·g·h₂ = 800·10·{h1} + 1000·10·{h2} = {=8000*h1} + {=10000*h2} = {=8000*h1+10000*h2} Pa."),
            w("Kapağa kuvvet: F = P·a = {=8000*h1+10000*h2}·{=a/10000:3} = {F} N.", "Force on the cover: F = P·a = {=8000*h1+10000*h2}·{=a/10000:3} = {F} N.", "Kraft auf den Deckel: F = P·a = {=8000*h1+10000*h2}·{=a/10000:3} = {F} N."),
          ]),
        },
        { // k5 sehpadaki varil + hortum + kapalı musluk: derinlik geometriden (H + d − y), sonra musluk contasına kuvvet
          vars: {
            H: { values: [1, 1.5, 2] }, d: { values: [0.6, 0.8] }, y: { values: [0.2, 0.4, 0.5] }, a: { values: [2, 3, 4] },
            hh: "H + d - y", F: "hh * a",
            d1: "d * a", d2: "(H + d) * a", d3: "(H + d + y) * a", d4: "hh * a / 2",
          },
          where: ["y < H", ...FARK("10 * F", "10 * d1", "10 * d2", "10 * d3", "10 * d4")],
          answer: "F", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: (v, f) => {
            const s = f.svg(340, 236), yg = 220, k = 50, yt = yg - k * v.H, yw = yt - k * v.d, ym = yg - k * v.y;
            s.add(f.ground(10, 330, yg), f.line(112, yt, 112, yg), f.line(178, yt, 178, yg), f.rect(98, yt, 96, 5, "obj"),
              f.rect(100, yw, 90, yt - yw, "liq"), f.polyline([[100, yt - k], [100, yt], [190, yt], [190, yt - k]]),
              f.polyline([[190, yt - 6], [290, yt - 6], [290, ym - 7]]), f.rect(282, ym - 7, 16, 12, "obj", 2),
              f.text(276, ym - 18, "a = " + f.n(v.a) + " cm²", { a: "end", size: 11, halo: true }),
              f.dimV(30, yt, yg, "H = " + f.n(v.H) + " m", false, true), f.dimV(86, yw, yt, "d = " + f.n(v.d) + " m", true, true),
              f.dashed(256, ym, 280, ym), f.dimV(250, ym, yg, "y = " + f.n(v.y) + " m", true, true), f.text(145, yt - k - 10, FC(f, "varil", "barrel", "Fass"), { size: 11, cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Tabanı yerden H = {H} m yükseklikteki bir sehpanın üstünde duran üstü açık bir varilde d = {d} m yüksekliğinde su vardır. Varilin alt kenarına bağlı bir hortumun ucundaki kapalı musluk, yerden y = {y} m yüksektedir. Suyun, musluğun içindeki alanı a = {a} cm² olan contaya uyguladığı kuvvet kaç N'dur? (Suyun özkütlesi 1 g/cm³, g = 10 m/s²; açık hava basıncı hesaba katılmaz.)",
            "An open barrel standing on a stand whose top is H = {H} m above the ground contains water to a height of d = {d} m. The closed tap at the end of a hose attached near the bottom of the barrel is y = {y} m above the ground. What force, in N, does the water exert on the seal of area a = {a} cm² inside the tap? (Density of water 1 g/cm³, g = 10 m/s²; atmospheric pressure is ignored.)",
            "Ein oben offenes Fass steht auf einem Gestell, dessen Oberseite H = {H} m über dem Boden liegt, und enthält Wasser bis zur Höhe d = {d} m. Der geschlossene Hahn am Ende eines unten am Fass angeschlossenen Schlauchs liegt y = {y} m über dem Boden. Welche Kraft in N übt das Wasser auf die Dichtung der Fläche a = {a} cm² im Hahn aus? (Dichte von Wasser 1 g/cm³, g = 10 m/s²; der Luftdruck wird nicht berücksichtigt.)")),
          steps: X((w) => [
            w("Basınç yalnız düşey derinliğe bağlıdır (hortumun biçimine değil): musluğun su yüzeyine göre derinliği h = H + d − y = {H} + {d} − {y} = {hh} m.", "Pressure depends only on vertical depth (not on the hose's shape): the tap's depth below the water surface is h = H + d − y = {H} + {d} − {y} = {hh} m.", "Der Druck hängt nur von der senkrechten Tiefe ab (nicht von der Schlauchform): Tiefe des Hahns unter der Wasseroberfläche h = H + d − y = {H} + {d} − {y} = {hh} m."),
            w("P = ρ·g·h = 1000·10·{hh} = {=10000*hh} Pa; F = P·a = {=10000*hh}·{=a/10000:4} = {F} N.", "P = ρ·g·h = 1000·10·{hh} = {=10000*hh} Pa; F = P·a = {=10000*hh}·{=a/10000:4} = {F} N.", "P = ρ·g·h = 1000·10·{hh} = {=10000*hh} Pa; F = P·a = {=10000*hh}·{=a/10000:4} = {F} N."),
          ]),
        },
      ],
    });
  }
})();
