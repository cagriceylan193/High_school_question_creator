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
})();
