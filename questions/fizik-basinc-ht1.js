// FİZİK · basınç (9. sınıf) — #164 (ht1): açık uçlu kalıplar (U borusunda karışmayan iki sıvı, ...).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-ht1.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);

  // Dikdörtgen kollu U borusu. o: {xl, wl, wr, gap = 30, yb = 176, bt = 24, top = 22, A (alt sıvı sınıfı), yLA, yRA (alt sıvının sol/sağ yüzeyi),
  //   B + yLB (solda üst sıvı), C + yRC (sağda üst sıvı)}
  const uSekil = (f, o) => {
    const gap = o.gap || 30, yb = o.yb || 176, bt = o.bt || 24, top = o.top || 22, yi = yb - bt, xr = o.xl + o.wl + gap, xe = xr + o.wr, A = o.A || "liq";
    let g = f.rect(o.xl, o.yLA, o.wl, yi - o.yLA, A) + f.rect(xr, o.yRA, o.wr, yi - o.yRA, A) + f.rect(o.xl, yi, xe - o.xl, bt, A);
    if (o.B) g += f.rect(o.xl, o.yLB, o.wl, o.yLA - o.yLB, o.B);
    if (o.C) g += f.rect(xr, o.yRC, o.wr, o.yRA - o.yRC, o.C);
    g += f.polyline([[o.xl, top], [o.xl, yb], [xe, yb], [xe, top]]) + f.polyline([[o.xl + o.wl, top], [o.xl + o.wl, yi], [xr, yi], [xr, top]]);
    return g + f.text(o.xl + o.wl / 2, top - 11, "P₀", { cls: "mut" }) + f.text(xr + o.wr / 2, top - 11, "P₀", { cls: "mut" });
  };
  const nots = (s, f, x, y0, arr) => arr.forEach((t, i) => s.add(f.text(x, y0 + 18 * i, t, { a: "start", halo: true, size: 11 })));

  // ---------- yazili-basinc-ht1-u-borusu-iki-sivi (9 | basinc | orta): karışmayan iki sıvı, arayüzde basınç dengesi ----------
  {
    const kg = (n) => n; // yalnız okunurluk
    QB.add({
      id: "yazili-basinc-ht1-u-borusu-iki-sivi", subject: "fizik", topic: "basinc", grade: 9, level: 2,
      aile: "ht1-u-borusu", type: "yazili", outcome: "FİZ.9.3.2",
      parts: [
        { kind: "number", points: 2, unit: U("kPa"), answer: "a1", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Sıvı sütununun basıncını P = d · g · h ile yazar (g = 10 m/s²).", "Writes the pressure of the liquid column as P = d · g · h (g = 10 m/s²).", "Schreibt den Druck der Flüssigkeitssäule als P = d · g · h (g = 10 m/s²).") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "number", points: 3, unit: "", answer: "a2", decimals: 2,
          text: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)"),
          partial: [{ points: 1, text: L3("Aynı yatay düzeyde (iki sıvının ara yüzü) iki koldaki basınçları eşitler.", "Equates the pressures in the two arms at the same horizontal level (the interface).", "Setzt die Drücke in beiden Schenkeln auf gleicher Höhe (Grenzfläche) gleich.") }, { points: 1, text: L3("Eşitliği doğru düzenler (açık hava basıncı sadeleşir).", "Rearranges the equation correctly (atmospheric pressure cancels).", "Stellt die Gleichung richtig um (Luftdruck kürzt sich).") }],
          solution: L3("(sahneye özel)", "(scenario specific)", "(szenarienspezifisch)") },
        { kind: "text", points: 3,
          text: L3("Ara yüz düzeyinde iki koldaki basınçları neden eşit aldığınızı ve açık hava basıncının sonucu neden etkilemediğini açıklayınız.", "Explain why you took the pressures in the two arms to be equal at the interface level, and why atmospheric pressure does not affect the result.", "Erkläre, warum du die Drücke in beiden Schenkeln auf Höhe der Grenzfläche gleichgesetzt hast und warum der Luftdruck das Ergebnis nicht beeinflusst."),
          model: L3("Durgun bir sıvıda aynı yatay düzeydeki noktaların basıncı eşittir; sıvılar tabanda birbirine bağlı olduğundan ara yüz düzeyinde iki koldan gelen basınçlar dengededir, aksi halde sıvı akardı. Her iki kol da açık olduğundan her iki taraftaki basınca aynı P₀ eklenir ve eşitlikte sadeleşir; yalnız sıvı sütunlarının d · g · h değerleri karşılaştırılır.",
            "In a liquid at rest, points at the same horizontal level have equal pressure; because the liquids are connected at the bottom, the pressures from the two arms balance at the interface level, otherwise the liquid would flow. Both arms are open, so the same P₀ is added on both sides and cancels; only the d · g · h values of the liquid columns are compared.",
            "In einer ruhenden Flüssigkeit herrscht auf gleicher Höhe gleicher Druck; da die Flüssigkeiten unten verbunden sind, halten sich die Drücke beider Schenkel auf Höhe der Grenzfläche die Waage, sonst würde die Flüssigkeit fließen. Beide Schenkel sind offen, daher kommt auf beiden Seiten dasselbe P₀ hinzu und kürzt sich; verglichen werden nur die Werte d · g · h der Säulen."),
          rubric: [
            { points: 1, text: L3("Aynı düzeydeki noktalarda (durgun sıvıda) basıncın eşit olduğunu söyler.", "States that pressure is equal at points at the same level (liquid at rest).", "Nennt, dass der Druck auf gleicher Höhe (ruhende Flüssigkeit) gleich ist.") },
            { points: 1, text: L3("Dengenin (akış olmamasının) basınç eşitliğiyle ilişkisini belirtir.", "Relates the equilibrium (no flow) to the equality of pressures.", "Verknüpft das Gleichgewicht (kein Fließen) mit der Druckgleichheit.") },
            { points: 1, text: L3("P₀'ın iki tarafta da bulunduğunu ve sadeleştiğini yazar.", "Writes that P₀ is present on both sides and cancels.", "Schreibt, dass P₀ auf beiden Seiten vorkommt und sich kürzt.") }] },
      ],
      scenarios: [
        { // k1 su sağda, yağ solda: yağın özkütlesi
          vars: { r: { values: [0.7, 0.8, 0.9] }, hx: { values: [20, 30, 40] }, hs: "r * hx", a1: "hs / 10", a2: "a1 * 10 / hx" },
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 2.2, yLA = 130, yLB = yLA - v.hx * sc, yRA = yLA - v.hs * sc;
            s.add(uSekil(f, { xl: 70, wl: 34, wr: 34, A: "liq", B: "liq2", C: null, yLA, yRA, yLB }), f.dashed(40, yLA, 190, yLA),
              f.dimV(60, yLB, yLA, f.n(v.hx) + " cm", true, true), f.dimV(180, yRA, yLA, f.n(v.hs) + " cm", false, true));
            nots(s, f, 244, 60, [FC(f, "su", "water", "Wasser") + " (1 g/cm³)", FC(f, "yağ (özkütle ?)", "oil (density ?)", "Öl (Dichte ?)")]);
            return s;
          },
          text: X((w) => w("U biçimli bir cam borunun sol koluna su, sonra üzerine suyla karışmayan bir yağ dökülüyor. Denge kurulduğunda yağ sütunu {hx} cm, ara yüzün üstünde kalan sağ koldaki su sütunu {hs} cm'dir (şekil). Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "Water and then an oil that does not mix with water are poured into the left arm of a U-shaped glass tube. At equilibrium the oil column is {hx} cm high and the water column in the right arm above the interface level is {hs} cm (figure). The density of water is 1 g/cm³, g = 10 m/s².",
            "In den linken Schenkel eines U-förmigen Glasrohrs werden Wasser und danach ein nicht mischbares Öl gegossen. Im Gleichgewicht ist die Ölsäule {hx} cm hoch, die Wassersäule im rechten Schenkel über der Grenzfläche {hs} cm (Abbildung). Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Sağ koldaki su sütununun ara yüz düzeyinde oluşturduğu basınç kaç kPa'dır? (P₀ hariç)", "What pressure does the water column in the right arm produce at the interface level, in kPa? (excluding P₀)", "Welchen Druck erzeugt die Wassersäule im rechten Schenkel auf Höhe der Grenzfläche in kPa? (ohne P₀)"),
              solution: L3("P = d · g · h = 1000 kg/m³ · 10 m/s² · {=hs/100:3} m = {=hs*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 kg/m³ · 10 m/s² · {=hs/100:3} m = {=hs*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 kg/m³ · 10 m/s² · {=hs/100:3} m = {=hs*100:0} Pa = {a1} kPa.") },
            { unit: U("g/cm³"), text: L3("Yağın özkütlesi kaç g/cm³'tür?", "What is the density of the oil, in g/cm³?", "Wie groß ist die Dichte des Öls in g/cm³?"),
              solution: L3("Sol koldaki yağ sütununun basıncı da {a1} kPa'dır: d · 10 · {=hx/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "The pressure of the oil column in the left arm is also {a1} kPa: d · 10 · {=hx/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "Der Druck der Ölsäule im linken Schenkel beträgt ebenfalls {a1} kPa: d · 10 · {=hx/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.") },
            {},
          ],
        },
        { // k2 tabanda kloroform-benzeri yoğun sıvı, solda su sütunu: bilinmeyen alt sıvı
          vars: { r: { values: [1.2, 1.5, 1.6] }, dh: { values: [10, 20] }, hw: "r * dh", a1: "hw / 10", a2: "a1 * 10 / dh" },
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 3, yLA = 130, yLB = yLA - v.hw * sc, yRA = yLA - v.dh * sc;
            s.add(uSekil(f, { xl: 70, wl: 34, wr: 34, A: "liq3", B: "liq", yLA, yRA, yLB }), f.dashed(40, yLA, 190, yLA),
              f.dimV(60, yLB, yLA, f.n(v.hw) + " cm", true, true), f.dimV(180, yRA, yLA, f.n(v.dh) + " cm", false, true));
            nots(s, f, 244, 60, [FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), FC(f, "sıvı X (özkütle ?)", "liquid X (density ?)", "Flüssigkeit X (Dichte ?)")]);
            return s;
          },
          text: X((w) => w("U borusunun tabanında suyla karışmayan, sudan yoğun bir X sıvısı bulunuyor. Sol koldaki X sıvısının üzerine {hw} cm yüksekliğinde su sütunu konuyor; denge kurulduğunda sağ koldaki X yüzeyi, sol koldaki su–X ara yüzünden {dh} cm yukarıdadır (şekil). Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "A liquid X that does not mix with water and is denser than water fills the bottom of a U-tube. A water column {hw} cm high is placed on the X liquid in the left arm; at equilibrium the X surface in the right arm is {dh} cm above the water–X interface in the left arm (figure). The density of water is 1 g/cm³, g = 10 m/s².",
            "Am Boden eines U-Rohrs befindet sich eine mit Wasser nicht mischbare, dichtere Flüssigkeit X. Auf die X-Flüssigkeit im linken Schenkel wird eine {hw} cm hohe Wassersäule gegeben; im Gleichgewicht liegt die X-Oberfläche im rechten Schenkel {dh} cm über der Grenzfläche Wasser–X im linken Schenkel (Abbildung). Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Sol koldaki su sütununun ara yüz düzeyinde oluşturduğu basınç kaç kPa'dır? (P₀ hariç)", "What pressure does the water column in the left arm produce at the interface level, in kPa? (excluding P₀)", "Welchen Druck erzeugt die Wassersäule im linken Schenkel auf Höhe der Grenzfläche in kPa? (ohne P₀)"),
              solution: L3("P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.") },
            { unit: U("g/cm³"), text: L3("X sıvısının özkütlesi kaç g/cm³'tür?", "What is the density of liquid X, in g/cm³?", "Wie groß ist die Dichte der Flüssigkeit X in g/cm³?"),
              solution: L3("Ara yüz düzeyinde sağ koldaki X sütunu ({dh} cm) da {a1} kPa yapar: d · 10 · {=dh/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "At the interface level the X column in the right arm ({dh} cm) also gives {a1} kPa: d · 10 · {=dh/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "Auf Höhe der Grenzfläche liefert auch die X-Säule im rechten Schenkel ({dh} cm) {a1} kPa: d · 10 · {=dh/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.") },
            {},
          ],
        },
        { // k3 tabanda cıva, solda su: cıva seviye farkı istenir
          vars: { dh: { values: [2, 3, 4] }, hw: "13.6 * dh", a1: "hw / 10", a2: "a1 * 10 / 13.6" },
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 1.7, yLA = 140, yLB = yLA - v.hw * sc, yRA = yLA - v.dh * sc;
            s.add(uSekil(f, { xl: 70, wl: 34, wr: 34, A: "liq3", B: "liq", yLA, yRA, yLB }), f.dashed(40, yLA, 190, yLA),
              f.dimV(60, yLB, yLA, f.n(v.hw) + " cm", true, true), f.dimV(180, yRA, yLA, "Δh", false, true));
            nots(s, f, 244, 50, [FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), FC(f, "cıva (13,6 g/cm³)", "mercury (13.6 g/cm³)", "Quecksilber (13,6 g/cm³)")]);
            return s;
          },
          text: X((w) => w("Cıva dolu bir U borusunun sol koluna {hw} cm yüksekliğinde su sütunu dökülüyor. Sol koldaki su–cıva ara yüzü ile sağ koldaki cıva yüzeyi arasındaki yükseklik farkı Δh'tır (şekil). Cıvanın özkütlesi 13,6 g/cm³, suyunki 1 g/cm³, g = 10 m/s²'dir.",
            "A water column {hw} cm high is poured into the left arm of a U-tube filled with mercury. The height difference between the water–mercury interface in the left arm and the mercury surface in the right arm is Δh (figure). The density of mercury is 13.6 g/cm³, that of water 1 g/cm³, g = 10 m/s².",
            "In den linken Schenkel eines mit Quecksilber gefüllten U-Rohrs wird eine {hw} cm hohe Wassersäule gegossen. Der Höhenunterschied zwischen der Grenzfläche Wasser–Quecksilber links und der Quecksilberoberfläche rechts ist Δh (Abbildung). Die Dichte von Quecksilber beträgt 13,6 g/cm³, die von Wasser 1 g/cm³, g = 10 m/s².")),
          parts: [
            { text: L3("Su sütununun ara yüz düzeyinde oluşturduğu basınç kaç kPa'dır? (P₀ hariç)", "What pressure does the water column produce at the interface level, in kPa? (excluding P₀)", "Welchen Druck erzeugt die Wassersäule auf Höhe der Grenzfläche in kPa? (ohne P₀)"),
              solution: L3("P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.", "P = d · g · h = 1000 · 10 · {=hw/100:3} = {=hw*100:0} Pa = {a1} kPa.") },
            { unit: "cm", text: L3("Cıva yüzeyleri arasındaki Δh kaç cm'dir?", "What is the height difference Δh between the mercury surfaces, in cm?", "Wie groß ist der Höhenunterschied Δh der Quecksilberoberflächen in cm?"),
              solution: L3("Sağ koldaki Δh yüksekliğindeki cıva da {a1} kPa yapar: 13600 · 10 · Δh = {=a1*1000:0} Pa → Δh = {a2} cm.", "The mercury of height Δh in the right arm also gives {a1} kPa: 13600 · 10 · Δh = {=a1*1000:0} Pa → Δh = {a2} cm.", "Das Quecksilber der Höhe Δh im rechten Schenkel liefert ebenfalls {a1} kPa: 13600 · 10 · Δh = {=a1*1000:0} Pa → Δh = {a2} cm.") },
            {},
          ],
        },
        { // k4 farklı kesitli kollar: dökülen yağ hacminden sütun yüksekliği
          vars: { A1: { values: [4, 5] }, V: { values: [80, 100, 120, 160] }, hx: "V / A1", hs: "0.8 * hx", a1: "hx", a2: "hs" },
          where: ["V / A1 <= 40", "V / A1 >= 16"],
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 2.4, yLA = 130, yLB = yLA - v.hx * sc, yRA = yLA - 0.8 * v.hx * sc, wl = v.A1 === 5 ? 50 : 40;
            s.add(uSekil(f, { xl: 60, wl, wr: 20, gap: 28, A: "liq", B: "liq2", yLA, yRA, yLB }), f.dashed(32, yLA, 200, yLA));
            nots(s, f, 224, 40, [FC(f, "yağ: 0,8 g/cm³", "oil: 0.8 g/cm³", "Öl: 0,8 g/cm³"), FC(f, "su: 1 g/cm³", "water: 1 g/cm³", "Wasser: 1 g/cm³"), FC(f, "sol kol: " + v.A1 + " cm²", "left arm: " + v.A1 + " cm²", "linker Schenkel: " + v.A1 + " cm²"), FC(f, "sağ kol: 2 cm²", "right arm: 2 cm²", "rechter Schenkel: 2 cm²")]);
            return s;
          },
          text: X((w) => w("Su dolu U borusunun iki kolunun kesit alanları {A1} cm² (sol) ve 2 cm² (sağ)'dir. Sol koldaki suyun üzerine {V} cm³ yağ (özkütlesi 0,8 g/cm³) dökülüyor ve denge kuruluyor. Yağ sol kolda tek bir sütun oluşturur. Suyun özkütlesi 1 g/cm³, g = 10 m/s²'dir.",
            "The two arms of a water-filled U-tube have cross-sectional areas of {A1} cm² (left) and 2 cm² (right). {V} cm³ of oil (density 0.8 g/cm³) is poured onto the water in the left arm and equilibrium is reached. The oil forms a single column in the left arm. The density of water is 1 g/cm³, g = 10 m/s².",
            "Die beiden Schenkel eines mit Wasser gefüllten U-Rohrs haben die Querschnitte {A1} cm² (links) und 2 cm² (rechts). Auf das Wasser im linken Schenkel werden {V} cm³ Öl (Dichte 0,8 g/cm³) gegossen, bis Gleichgewicht herrscht. Das Öl bildet im linken Schenkel eine einzige Säule. Die Dichte von Wasser beträgt 1 g/cm³, g = 10 m/s².")),
          parts: [
            { unit: "cm", answer: "a1", decimals: 1, text: L3("Yağ sütununun yüksekliği kaç cm'dir? (h = V / A)", "How high is the oil column, in cm? (h = V / A)", "Wie hoch ist die Ölsäule in cm? (h = V / A)"),
              partial: [{ points: 1, text: L3("Hacmi kesit alanına bölerek yüksekliği bulur.", "Finds the height by dividing the volume by the cross-sectional area.", "Findet die Höhe, indem sie das Volumen durch die Querschnittsfläche teilt.") }],
              solution: L3("h = V / A = {V} cm³ / {A1} cm² = {a1} cm.", "h = V / A = {V} cm³ / {A1} cm² = {a1} cm.", "h = V / A = {V} cm³ / {A1} cm² = {a1} cm.") },
            { unit: "cm", decimals: 1, text: L3("Sağ koldaki su yüzeyi, ara yüz düzeyinin kaç cm üstündedir?", "How many cm above the interface level is the water surface in the right arm?", "Wie viele cm liegt die Wasseroberfläche im rechten Schenkel über der Grenzfläche?"),
              solution: L3("Ara yüz düzeyinde basınçlar eşit: 800 · 10 · {=a1/100:3} = 1000 · 10 · h → h = {a2} cm. Kesit alanı sonucu etkilemez, yalnız yağ sütununun yüksekliği önemlidir.", "Pressures are equal at the interface level: 800 · 10 · {=a1/100:3} = 1000 · 10 · h → h = {a2} cm. The cross-sectional area does not matter; only the height of the oil column does.", "Auf Höhe der Grenzfläche sind die Drücke gleich: 800 · 10 · {=a1/100:3} = 1000 · 10 · h → h = {a2} cm. Der Querschnitt spielt keine Rolle, nur die Höhe der Ölsäule.") },
            {},
          ],
        },
        { // k5 iki kolda farklı üst sıvı, ara yüzler aynı düzeyde: bilinmeyen özkütle
          vars: { hB: { values: [14, 21, 28, 35] }, hC: "hB * 8 / 7", a1: "0.8 * hB / 10", a2: "a1 * 10 / hC" },
          figure: (v, f) => {
            const s = f.svg(392, 196), sc = 2.3, yLA = 134, yLB = yLA - v.hB * sc, yRC = yLA - v.hC * sc;
            s.add(uSekil(f, { xl: 70, wl: 34, wr: 34, A: "liq", B: "liq2", C: "liq3", yLA, yRA: yLA, yLB, yRC }), f.dashed(40, yLA, 190, yLA),
              f.dimV(60, yLB, yLA, f.n(v.hB) + " cm", true, true), f.dimV(180, yRC, yLA, f.n(v.hC) + " cm", false, true));
            nots(s, f, 244, 60, [FC(f, "su (1 g/cm³)", "water (1 g/cm³)", "Wasser (1 g/cm³)"), FC(f, "yağ (0,8 g/cm³)", "oil (0.8 g/cm³)", "Öl (0,8 g/cm³)"), FC(f, "sıvı Y (özkütle ?)", "liquid Y (density ?)", "Y (Dichte ?)")]);
            return s;
          },
          text: X((w) => w("U borusuna önce su konuyor. Sol koldaki suyun üstüne {hB} cm yağ (özkütlesi 0,8 g/cm³), sağ koldaki suyun üstüne ise {hC} cm yüksekliğinde özkütlesi bilinmeyen Y sıvısı dökülüyor. Her iki kolda da su–üst sıvı ara yüzü aynı yatay düzeyde kalıyor (şekil). g = 10 m/s²'dir.",
            "Water is first poured into a U-tube. {hB} cm of oil (density 0.8 g/cm³) is poured onto the water in the left arm and {hC} cm of a liquid Y of unknown density onto the water in the right arm. The water–top liquid interface stays at the same horizontal level in both arms (figure). g = 10 m/s².",
            "In ein U-Rohr wird zuerst Wasser gefüllt. Auf das Wasser im linken Schenkel kommen {hB} cm Öl (Dichte 0,8 g/cm³), auf das im rechten Schenkel {hC} cm einer Flüssigkeit Y unbekannter Dichte. Die Grenzfläche Wasser–obere Flüssigkeit liegt in beiden Schenkeln auf gleicher Höhe (Abbildung). g = 10 m/s².")),
          parts: [
            { text: L3("Yağ sütununun ara yüz düzeyinde oluşturduğu basınç kaç kPa'dır? (P₀ hariç)", "What pressure does the oil column produce at the interface level, in kPa? (excluding P₀)", "Welchen Druck erzeugt die Ölsäule auf Höhe der Grenzfläche in kPa? (ohne P₀)"),
              solution: L3("P = d · g · h = 800 · 10 · {=hB/100:3} = {=a1*1000:0} Pa = {a1} kPa.", "P = d · g · h = 800 · 10 · {=hB/100:3} = {=a1*1000:0} Pa = {a1} kPa.", "P = d · g · h = 800 · 10 · {=hB/100:3} = {=a1*1000:0} Pa = {a1} kPa.") },
            { unit: U("g/cm³"), text: L3("Y sıvısının özkütlesi kaç g/cm³'tür?", "What is the density of liquid Y, in g/cm³?", "Wie groß ist die Dichte der Flüssigkeit Y in g/cm³?"),
              solution: L3("Ara yüzler aynı düzeyde olduğundan Y sütunu da {a1} kPa yapar: d · 10 · {=hC/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "Since the interfaces are at the same level, the Y column also gives {a1} kPa: d · 10 · {=hC/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.", "Da die Grenzflächen auf gleicher Höhe liegen, liefert auch die Y-Säule {a1} kPa: d · 10 · {=hC/100:3} = {=a1*1000:0} Pa → d = {=a2*1000:0} kg/m³ = {a2} g/cm³.") },
            {},
          ],
        },
      ],
    });
  }
})();
