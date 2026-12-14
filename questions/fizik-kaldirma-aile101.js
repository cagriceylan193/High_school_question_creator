// FİZİK · kaldırma kuvveti (Maarif 9) — aile101 (#156): gazların (havanın) uyguladığı kaldırma kuvveti ve
// askıda kalma koşulu (kolay/orta/zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile101.js) yeniden hesaplar. g = 10 N/kg.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  // sağ kenarda alt alta yazılar (halo)
  const etiketler = (s, f, x, y0, et, dy = 20) => et.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true })));
  // havanın kaldırma kuvveti oku (yukarı) + "F_k = ?" yazısı
  const fkOk = (s, f, x, y1, y2) => s.add(f.arrow(x, y1, x, y2, "acc"), f.text(x + 8, y2 + 6, "F_k = ?", { a: "start", cls: "b", halo: true }));
  const hava = (f, d) => { const t = d.toFixed(1), c = t.replace(".", ","); return FC(f, "hava: " + c + " kg/m³", "air: " + t + " kg/m³", "Luft: " + c + " kg/m³"); };

  // ---------- 1) fiz9-kaldirma-hava-kuvvet-kolay: havanın bir cisme uyguladığı kaldırma kuvveti F = ρ_hava·V·g ----------
  QB.add({
    id: "fiz9-kaldirma-hava-kuvvet-kolay", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
    aile: "a101-kaldirma-hava", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], decimals: 2, unit: "N",
    scenarios: [
      { // k1 ayakta duran bir insan, deniz seviyesinde
        vars: { V: { values: [60, 65, 70, 75, 80] } },
        answer: "0.012 * V", distractors: ["0.12 * V", "1.2 * V", "0.0012 * V", "10 * V"],
        figure: (v, f) => {
          const s = f.svg(360, 200), h = 100 + (v.V - 60) * 1.2;
          s.add(f.ground(30, 330, 180), f.kisi(110, 180, h, 1));
          fkOk(s, f, 160, 150, 150 - h * 0.6);
          etiketler(s, f, 220, 60, ["V = " + f.n(v.V) + " L", hava(f, 1.2)]);
          return s;
        },
        text: X((w) => w("Deniz seviyesindeki bir odada ayakta duran bir kişinin vücut hacmi {V} L'dir. Havanın özkütlesi 1,2 kg/m³ olduğuna göre havanın bu kişiye uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "A person standing in a room at sea level has a body volume of {V} L. The density of air is 1.2 kg/m³. What is the buoyant force exerted by the air on this person, in N? (g = 10 N/kg)",
          "Eine Person, die in einem Raum auf Meereshöhe steht, hat ein Körpervolumen von {V} L. Die Dichte der Luft beträgt 1,2 kg/m³. Wie groß ist die Auftriebskraft der Luft auf diese Person in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Kişi kendi hacmi kadar havayı yerinden eder: V = {V} L = {=V/1000:3} m³.", "The person displaces their own volume of air: V = {V} L = {=V/1000:3} m³.", "Die Person verdrängt ihr eigenes Volumen an Luft: V = {V} L = {=V/1000:3} m³."),
          w("F<sub>k</sub> = ρ<sub>hava</sub>·V·g = 1,2 · {=V/1000:3} · 10 = {=0.012*V:2} N (ağırlığının yanında çok küçüktür).", "F<sub>b</sub> = ρ<sub>air</sub>·V·g = 1.2 · {=V/1000:3} · 10 = {=0.012*V:2} N (very small compared with the person's weight).", "F<sub>A</sub> = ρ<sub>Luft</sub>·V·g = 1,2 · {=V/1000:3} · 10 = {=0.012*V:2} N (sehr klein im Vergleich zur Gewichtskraft).")]),
      },
      { // k2 zeplin: büyük hacim, kN
        unit: "kN", decimals: 0,
        vars: { V: { values: [4000, 5000, 6000, 8000] } },
        answer: "0.012 * V", distractors: ["0.0018 * V", "0.12 * V", "0.0012 * V", "1.2 * V"],
        figure: (v, f) => {
          const s = f.svg(380, 200), rx = 70 + v.V / 160, ry = 26 + v.V / 800, cy = 70;
          s.add(f.balonSekli(160, cy, rx, ry, { et: "He" }), f.rect(132, cy + ry + 1, 56, 16, "obj", 3), f.ground(20, 360, 186));
          etiketler(s, f, 262, 140, ["V = " + f.n(v.V) + " m³", hava(f, 1.2)]);
          return s;
        },
        text: X((w) => w("Helyumla doldurulmuş bir zeplinin dış hacmi {V} m³'tür. Zeplinin uçtuğu yükseklikte havanın özkütlesi 1,2 kg/m³, helyumun özkütlesi 0,18 kg/m³ olduğuna göre havanın zeplini yukarı iten kaldırma kuvveti kaç kN'dur? (g = 10 N/kg)",
          "A helium-filled airship has an outer volume of {V} m³. At its flying altitude the density of air is 1.2 kg/m³ and that of helium is 0.18 kg/m³. What is the buoyant force with which the air pushes the airship upwards, in kN? (g = 10 N/kg)",
          "Ein mit Helium gefülltes Luftschiff hat ein Außenvolumen von {V} m³. In seiner Flughöhe beträgt die Dichte der Luft 1,2 kg/m³ und die von Helium 0,18 kg/m³. Wie groß ist die Auftriebskraft, mit der die Luft das Luftschiff nach oben drückt, in kN? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Kaldırma kuvvetini dışarıdaki hava uygular; helyumun özkütlesi bu kuvveti değiştirmez (yalnız zeplinin ağırlığını etkiler).", "The buoyant force is exerted by the outside air; the density of helium does not change it (it only affects the airship's weight).", "Die Auftriebskraft übt die Außenluft aus; die Dichte des Heliums ändert sie nicht (sie beeinflusst nur die Gewichtskraft des Luftschiffs)."),
          w("F<sub>k</sub> = 1,2 · {V} · 10 = {=12*V:0} N = {=0.012*V:0} kN.", "F<sub>b</sub> = 1.2 · {V} · 10 = {=12*V:0} N = {=0.012*V:0} kN.", "F<sub>A</sub> = 1,2 · {V} · 10 = {=12*V:0} N = {=0.012*V:0} kN.")]),
      },
      { // k3 terazi üstündeki büyük köpük blok (boyutlardan hacim)
        vars: { a: { values: [50, 60, 80, 100] }, b: { values: [40, 50] }, c: { values: [25, 50] } },
        answer: "0.000012 * a * b * c", distractors: ["0.00012 * a * b * c", "0.0000012 * a * b * c", "0.00001 * a * b * c", "0.01 * a * b * c"],
        figure: (v, f) => {
          const s = f.svg(400, 200), W = v.a * 1.4, H = v.c * 1.6, x = 100, yb = 150;
          s.add(f.rect(x, yb - H, W, H, "obj", 2), f.terazi(x + 10, yb, W - 20, ""), f.dimH(x, x + W, yb - H - 10, "a = " + f.n(v.a) + " cm"),
            f.dimV(x - 10, yb - H, yb, "c = " + f.n(v.c) + " cm", true));
          etiketler(s, f, x + W + 20, 70, [FC(f, "derinlik", "depth", "Tiefe") + " b = " + f.n(v.b) + " cm", hava(f, 1.2)]);
          return s;
        },
        text: X((w) => w("Kenarları a = {a} cm, b = {b} cm ve c = {c} cm olan dikdörtgenler prizması biçimli büyük bir köpük blok, dijital bir terazinin üzerinde duruyor. Havanın özkütlesi 1,2 kg/m³ olduğuna göre havanın bloğa uyguladığı (terazinin okumasını azaltan) kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "A large foam block shaped like a rectangular prism with edges a = {a} cm, b = {b} cm and c = {c} cm rests on a digital scale. The density of air is 1.2 kg/m³. What is the buoyant force of the air on the block (which reduces the reading of the scale), in N? (g = 10 N/kg)",
          "Ein großer quaderförmiger Schaumstoffblock mit den Kanten a = {a} cm, b = {b} cm und c = {c} cm liegt auf einer Digitalwaage. Die Dichte der Luft beträgt 1,2 kg/m³. Wie groß ist die Auftriebskraft der Luft auf den Block (die die Anzeige der Waage verringert) in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Bloğun hacmi V = a·b·c = {=a/100:2} · {=b/100:2} · {=c/100:2} = {=a*b*c/1000000:3} m³.", "Volume of the block V = a·b·c = {=a/100:2} · {=b/100:2} · {=c/100:2} = {=a*b*c/1000000:3} m³.", "Volumen des Blocks V = a·b·c = {=a/100:2} · {=b/100:2} · {=c/100:2} = {=a*b*c/1000000:3} m³."),
          w("F<sub>k</sub> = ρ<sub>hava</sub>·V·g = 1,2 · {=a*b*c/1000000:3} · 10 = {=0.000012*a*b*c:2} N.", "F<sub>b</sub> = ρ<sub>air</sub>·V·g = 1.2 · {=a*b*c/1000000:3} · 10 = {=0.000012*a*b*c:2} N.", "F<sub>A</sub> = ρ<sub>Luft</sub>·V·g = 1,2 · {=a*b*c/1000000:3} · 10 = {=0.000012*a*b*c:2} N.")]),
      },
      { // k4 park hâlindeki otomobil
        decimals: 0,
        vars: { V: { values: [10, 12, 14, 15] } },
        answer: "12 * V", distractors: ["1.2 * V", "120 * V", "10000 * V", "0.12 * V"],
        figure: (v, f) => {
          const s = f.svg(380, 190), W = 120 + (v.V - 10) * 10;
          s.add(f.ground(20, 360, 160), f.car(40, 160, W, ""));
          fkOk(s, f, 40 + W / 2, 112, 64);
          etiketler(s, f, 60 + W, 80, ["V = " + f.n(v.V) + " m³", hava(f, 1.2)]);
          return s;
        },
        text: X((w) => w("Bir otoparkta duran bir otomobilin dış gövdesinin kapladığı hacim yaklaşık {V} m³'tür. Havanın özkütlesi 1,2 kg/m³ olduğuna göre havanın otomobile uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "The space occupied by the outer body of a car parked in a car park is about {V} m³. The density of air is 1.2 kg/m³. What is the buoyant force exerted by the air on the car, in N? (g = 10 N/kg)",
          "Das von der Karosserie eines auf einem Parkplatz stehenden Autos eingenommene Volumen beträgt etwa {V} m³. Die Dichte der Luft beträgt 1,2 kg/m³. Wie groß ist die Auftriebskraft der Luft auf das Auto in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Otomobilin yerinden ettiği havanın kütlesi m = ρ·V = 1,2 · {V} = {=1.2*V:1} kg.", "Mass of air displaced by the car m = ρ·V = 1.2 · {V} = {=1.2*V:1} kg.", "Masse der vom Auto verdrängten Luft m = ρ·V = 1,2 · {V} = {=1.2*V:1} kg."),
          w("F<sub>k</sub> = m·g = {=1.2*V:1} · 10 = {=12*V:0} N.", "F<sub>b</sub> = m·g = {=1.2*V:1} · 10 = {=12*V:0} N.", "F<sub>A</sub> = m·g = {=1.2*V:1} · 10 = {=12*V:0} N.")]),
      },
      { // k5 yüksek bir dağda (seyrek hava) şişirilmiş plaj topu
        vars: { V: { values: [20, 30, 40, 50] } },
        answer: "0.01 * V", distractors: ["0.012 * V", "0.1 * V", "0.001 * V", "10 * V"],
        figure: (v, f) => {
          const s = f.svg(400, 200), R = 14 * Math.cbrt(v.V), cx = 230;
          s.add(f.poly([[20, 180], [70, 120], [110, 150], [150, 110], [180, 180]], "ghost"), f.ground(20, 380, 180), f.top(cx, 178 - R, R));
          fkOk(s, f, cx + R + 16, 172 - R, 124 - R);
          etiketler(s, f, 20, 36, ["V = " + f.n(v.V) + " L", hava(f, 1)]);
          return s;
        },
        text: X((w) => w("Deniz seviyesinden yaklaşık 2000 m yükseklikteki bir dağ evinde havanın özkütlesi 1,0 kg/m³'tür. Burada, hacmi {V} L olan şişirilmiş bir plaj topuna havanın uyguladığı kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "In a mountain hut about 2000 m above sea level the density of air is 1.0 kg/m³. What is the buoyant force exerted by the air there on an inflated beach ball of volume {V} L, in N? (g = 10 N/kg)",
          "In einer Berghütte etwa 2000 m über dem Meeresspiegel beträgt die Dichte der Luft 1,0 kg/m³. Wie groß ist dort die Auftriebskraft der Luft auf einen aufgeblasenen Wasserball mit dem Volumen {V} L in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Yükseklerde hava seyrektir; burada ρ<sub>hava</sub> = 1,0 kg/m³ alınır. V = {V} L = {=V/1000:2} m³.", "At altitude the air is thinner; here ρ<sub>air</sub> = 1.0 kg/m³. V = {V} L = {=V/1000:2} m³.", "In der Höhe ist die Luft dünner; hier gilt ρ<sub>Luft</sub> = 1,0 kg/m³. V = {V} L = {=V/1000:2} m³."),
          w("F<sub>k</sub> = 1,0 · {=V/1000:2} · 10 = {=0.01*V:2} N.", "F<sub>b</sub> = 1.0 · {=V/1000:2} · 10 = {=0.01*V:2} N.", "F<sub>A</sub> = 1,0 · {=V/1000:2} · 10 = {=0.01*V:2} N.")]),
      },
    ],
  });

  // ---------- 2) fiz9-kaldirma-askida-kosul-kolay: askıda kalan cisim — ρ_cisim = ρ_sıvı, F_k = G ----------
  // kap + sıvı; cisim ortada askıda (o.ciz(s, cx, cy) çizer); sağda yazılar
  const askidaFig = (f, o) => {
    const s = f.svg(400, 200), x = 30, y = 20, w = 200, h = 160, cx = x + w / 2, cy = y + h - 70;
    s.add(f.kapSivi(x, y, w, h, o.kapak ? h - 2 : 136, { kind: o.kind || "akvaryum", cls: o.cls || "liq" }));
    if (o.kapak) s.add(f.rect(x - 5, y - 8, w + 10, 10, "obj", 2));
    o.ciz(s, cx, cy);
    etiketler(s, f, x + w + 18, 56, o.et);
    return s;
  };
  QB.add({
    id: "fiz9-kaldirma-askida-kosul-kolay", subject: "fizik", topic: "kaldirma", grade: 9, level: 1,
    aile: "a101-kaldirma-askida", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], decimals: 2, unit: "g/cm³",
    scenarios: [
      { // k1 tuzlu suda askıda kalan yumurta → sıvının özkütlesi
        vars: { V: { values: [50, 55, 60] }, d: { values: [1.04, 1.06, 1.08, 1.1] }, m: "d * V" },
        answer: "m / V", distractors: ["V / m", "1", "(m / V + 1) / 2", "m / V + 0.1"],
        figure: (v, f) => askidaFig(f, { ciz: (s, cx, cy) => s.add(f.yumurta(cx, cy, 20 + v.V / 5)), et: ["m = " + f.n(v.m) + " g", "V = " + f.n(v.V) + " cm³", FC(f, "tuzlu su: ?", "salt water: ?", "Salzwasser: ?")] }),
        text: X((w) => w("Kütlesi {m} g ve hacmi {V} cm³ olan bir yumurta, bir kaptaki tuzlu suyun içinde ne yüzeye çıkıyor ne de dibe iniyor; tamamen batık hâlde askıda duruyor. Tuzlu suyun özkütlesi kaç g/cm³'tür?",
          "An egg of mass {m} g and volume {V} cm³ neither rises to the surface nor sinks to the bottom of the salt water in a container; it stays suspended, fully submerged. What is the density of the salt water, in g/cm³?",
          "Ein Ei der Masse {m} g und des Volumens {V} cm³ steigt im Salzwasser eines Gefäßes weder an die Oberfläche noch sinkt es auf den Boden; es schwebt vollständig eingetaucht. Wie groß ist die Dichte des Salzwassers in g/cm³?")),
        steps: X((w) => [
          w("Askıda kalan cisimde kaldırma kuvveti ağırlığa eşittir ve cisim tamamen batıktır; bu yüzden cismin özkütlesi sıvının özkütlesine eşittir.", "For a suspended body the buoyant force equals its weight and it is fully submerged, so its density equals the density of the liquid.", "Bei einem schwebenden Körper ist die Auftriebskraft gleich der Gewichtskraft und er ist ganz eingetaucht; daher ist seine Dichte gleich der Dichte der Flüssigkeit."),
          w("ρ<sub>sıvı</sub> = ρ<sub>yumurta</sub> = m/V = {m}/{V} = {=m/V:2} g/cm³.", "ρ<sub>liquid</sub> = ρ<sub>egg</sub> = m/V = {m}/{V} = {=m/V:2} g/cm³.", "ρ<sub>Flüssigkeit</sub> = ρ<sub>Ei</sub> = m/V = {m}/{V} = {=m/V:2} g/cm³.")]),
      },
      { // k2 denizde askıda duran sualtı robotu → kütle (kg)
        unit: "kg", decimals: 1,
        vars: { V: { values: [40, 50, 80, 100] } },
        answer: "1.03 * V", distractors: ["V", "V / 1.03", "10.3 * V", "1.3 * V"],
        figure: (v, f) => askidaFig(f, { kind: "havuz", ciz: (s, cx, cy) => s.add(f.cisimSekli(cx, cy, 40 + v.V / 3, 24 + v.V / 8, "blok", { et: "ROV" })), et: ["V = " + f.n(v.V) + " L", FC(f, "deniz suyu:", "sea water:", "Meerwasser:"), "1,03 kg/L"] }),
        text: X((w) => w("Bir sualtı robotu (ROV), balast tanklarını ayarlayarak deniz suyunun içinde tamamen batık hâlde askıda kalıyor. Robotun dış hacmi {V} L, deniz suyunun özkütlesi 1,03 kg/L olduğuna göre robotun (tanklarındaki su dâhil) toplam kütlesi kaç kg'dır?",
          "An underwater robot (ROV) adjusts its ballast tanks and stays suspended, fully submerged, in sea water. The robot's outer volume is {V} L and the density of sea water is 1.03 kg/L. What is the robot's total mass (including the water in its tanks), in kg?",
          "Ein Unterwasserroboter (ROV) stellt seine Ballasttanks so ein, dass er vollständig eingetaucht im Meerwasser schwebt. Sein Außenvolumen beträgt {V} L, die Dichte des Meerwassers 1,03 kg/L. Wie groß ist die Gesamtmasse des Roboters (einschließlich des Wassers in den Tanks) in kg?")),
        steps: X((w) => [
          w("Askıda: F<sub>k</sub> = G, yani robotun kütlesi, yerinden ettiği deniz suyunun kütlesine eşittir.", "Suspended: F<sub>b</sub> = G, so the robot's mass equals the mass of the sea water it displaces.", "Schwebend: F<sub>A</sub> = G, also ist die Masse des Roboters gleich der Masse des verdrängten Meerwassers."),
          w("m = ρ·V = 1,03 · {V} = {=1.03*V:1} kg.", "m = ρ·V = 1.03 · {V} = {=1.03*V:1} kg.", "m = ρ·V = 1,03 · {V} = {=1.03*V:1} kg.")]),
      },
      { // k3 şişedeki Kartezyen dalgıç askıda → kaldırma kuvveti (N)
        unit: "N",
        vars: { m: { values: [4, 5, 6, 8] } },
        answer: "m / 100", distractors: ["m / 10", "m / 1000", "m", "m / 50"],
        figure: (v, f) => askidaFig(f, { kind: "beher", kapak: true, ciz: (s, cx, cy) => s.add(f.cisimSekli(cx, cy, 14 + v.m, 26 + 2 * v.m, "silindir")), et: ["m = " + f.n(v.m) + " g", FC(f, "su", "water", "Wasser"), FC(f, "kapalı şişe", "closed bottle", "geschlossene Flasche")] }),
        text: X((w) => w("Su dolu kapalı bir plastik şişenin içindeki küçük bir cam damlalık (Kartezyen dalgıç), şişe hafifçe sıkılınca suyun ortasında askıda kalıyor. İçindeki hava ve su ile birlikte damlalığın kütlesi {m} g olduğuna göre bu anda damlalığa etki eden kaldırma kuvveti kaç N'dur? (g = 10 N/kg)",
          "A small glass dropper (Cartesian diver) inside a closed plastic bottle full of water stays suspended in the middle of the water when the bottle is squeezed gently. Together with the air and water inside it, the dropper has a mass of {m} g. What is the buoyant force on the dropper at this moment, in N? (g = 10 N/kg)",
          "Eine kleine Glaspipette (kartesischer Taucher) in einer geschlossenen, mit Wasser gefüllten Kunststoffflasche schwebt mitten im Wasser, wenn die Flasche leicht gedrückt wird. Mit der Luft und dem Wasser in ihr hat die Pipette eine Masse von {m} g. Wie groß ist in diesem Moment die Auftriebskraft auf die Pipette in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Askıda kalan cisim dengededir: F<sub>k</sub> = G = m·g.", "A suspended body is in equilibrium: F<sub>b</sub> = G = m·g.", "Ein schwebender Körper ist im Gleichgewicht: F<sub>A</sub> = G = m·g."),
          w("F<sub>k</sub> = {=m/1000:3} kg · 10 N/kg = {=m/100:2} N.", "F<sub>b</sub> = {=m/1000:3} kg · 10 N/kg = {=m/100:2} N.", "F<sub>A</sub> = {=m/1000:3} kg · 10 N/kg = {=m/100:2} N.")]),
      },
      { // k4 askıdaki denizaltı → dış hacim (m³)
        unit: "m³", decimals: 0,
        vars: { M: { values: [515, 1030, 1545, 2060] } },
        answer: "M / 1.03", distractors: ["M", "1.03 * M", "M / 10.3", "M / 1.3"],
        figure: (v, f) => askidaFig(f, { kind: "havuz", ciz: (s, cx, cy) => s.add(f.cisimSekli(cx, cy, 70 + v.M / 30, 26 + v.M / 200, "kutuk")), et: ["M = " + f.n(v.M) + " t", FC(f, "deniz suyu:", "sea water:", "Meerwasser:"), "1,03 t/m³"] }),
        text: X((w) => w("Toplam kütlesi {M} ton olan bir denizaltı, özkütlesi 1,03 t/m³ olan deniz suyunda tamamen batık hâlde, ne yükselip ne alçalarak askıda duruyor. Denizaltının dış hacmi kaç m³'tür?",
          "A submarine with a total mass of {M} tonnes stays suspended, fully submerged, in sea water of density 1.03 t/m³, neither rising nor sinking. What is the outer volume of the submarine, in m³?",
          "Ein U-Boot mit einer Gesamtmasse von {M} Tonnen schwebt vollständig eingetaucht im Meerwasser der Dichte 1,03 t/m³, ohne zu steigen oder zu sinken. Wie groß ist das Außenvolumen des U-Boots in m³?")),
        steps: X((w) => [
          w("Askıda: ρ<sub>denizaltı</sub> = ρ<sub>deniz suyu</sub>, yani yerinden edilen suyun kütlesi {M} t'dur.", "Suspended: ρ<sub>submarine</sub> = ρ<sub>sea water</sub>, so the displaced water has a mass of {M} t.", "Schwebend: ρ<sub>U-Boot</sub> = ρ<sub>Meerwasser</sub>, also hat das verdrängte Wasser eine Masse von {M} t."),
          w("V = M/ρ = {M}/1,03 = {=M/1.03:0} m³.", "V = M/ρ = {M}/1.03 = {=M/1.03:0} m³.", "V = M/ρ = {M}/1,03 = {=M/1.03:0} m³.")]),
      },
      { // k5 akvaryumda askıda duran balık → ağırlığı (N)
        unit: "N",
        vars: { V: { values: [20, 40, 50, 80] } },
        answer: "V / 100", distractors: ["V / 10", "V / 1000", "V", "V / 50"],
        figure: (v, f) => askidaFig(f, { ciz: (s, cx, cy) => s.add(f.balik(cx, cy, 40 + v.V / 2)), et: ["V = " + f.n(v.V) + " cm³", FC(f, "su: 1 g/cm³", "water: 1 g/cm³", "Wasser: 1 g/cm³")] }),
        text: X((w) => w("Tatlı su dolu bir akvaryumda hacmi {V} cm³ olan bir balık, yüzgeçlerini oynatmadan suyun ortasında askıda duruyor. Suyun özkütlesi 1 g/cm³ olduğuna göre balığın ağırlığı kaç N'dur? (g = 10 N/kg)",
          "In an aquarium filled with fresh water, a fish of volume {V} cm³ stays suspended in the middle of the water without moving its fins. The density of water is 1 g/cm³. What is the weight of the fish, in N? (g = 10 N/kg)",
          "In einem mit Süßwasser gefüllten Aquarium schwebt ein Fisch mit dem Volumen {V} cm³ mitten im Wasser, ohne seine Flossen zu bewegen. Die Dichte des Wassers beträgt 1 g/cm³. Wie groß ist die Gewichtskraft des Fisches in N? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Askıda kalan balıkta G = F<sub>k</sub> = ρ<sub>su</sub>·V·g; balık {V} cm³ su yerinden eder, bu suyun kütlesi {V} g'dır.", "For the suspended fish G = F<sub>b</sub> = ρ<sub>water</sub>·V·g; the fish displaces {V} cm³ of water, which has a mass of {V} g.", "Für den schwebenden Fisch gilt G = F<sub>A</sub> = ρ<sub>Wasser</sub>·V·g; er verdrängt {V} cm³ Wasser mit der Masse {V} g."),
          w("G = {=V/1000:3} kg · 10 N/kg = {=V/100:2} N.", "G = {=V/1000:3} kg · 10 N/kg = {=V/100:2} N.", "G = {=V/1000:3} kg · 10 N/kg = {=V/100:2} N.")]),
      },
    ],
  });

  // ---------- 3) fiz9-kaldirma-hava-hacim-ters-orta: havanın kaldırma kuvvetinden hacim ya da hava özkütlesi (ters soru) ----------
  const fkVerili = (s, f, x, y1, y2, et) => s.add(f.arrow(x, y1, x, y2, "acc"), f.text(x + 8, y2 + 6, et, { a: "start", halo: true }));
  QB.add({
    id: "fiz9-kaldirma-hava-hacim-ters-orta", subject: "fizik", topic: "kaldirma", grade: 9, level: 2,
    aile: "a101-kaldirma-hava", outcome: "FİZ.9.3.6", beceri: ["KB2.10"], decimals: 0, unit: "L",
    scenarios: [
      { // k1 havada ve vakumda tartılan kutu: okuma farkı → hacim
        vars: { dm: { values: [12, 18, 24, 30] } },
        answer: "dm / 1.2", distractors: ["1.2 * dm", "dm", "dm / 12", "dm / 0.12"],
        figure: (v, f) => {
          const s = f.svg(400, 200), W = 60 + v.dm, H = 40 + v.dm;
          [[40, FC(f, "havada", "in air", "in Luft"), "m₁"], [220, FC(f, "vakumda", "in vacuum", "im Vakuum"), "m₂"]].forEach(([x, ad, m]) => {
            s.add(f.rect(x + 70 - W / 2, 140 - H, W, H, "obj", 2), f.terazi(x + 40, 140, 60, m), f.text(x + 70, 186, ad, { cls: "mut", halo: true }));
          });
          s.add(f.rect(206, 28, 168, 148, "ghost", 6), f.text(200, 18, "m₂ − m₁ = " + f.n(v.dm) + " g", { halo: true }));
          return s;
        },
        text: X((w) => w("Kapalı, büyük bir köpük kutu önce havada, sonra havası tamamen boşaltılmış bir odada (vakumda) aynı hassas teraziyle tartılıyor. Vakumdaki okuma, havadaki okumadan {dm} g fazla çıkıyor. Havanın özkütlesi 1,2 kg/m³ olduğuna göre kutunun hacmi kaç L'dir?",
          "A large closed foam box is weighed with the same precision scale first in air and then in a room from which all the air has been removed (in vacuum). The reading in vacuum is {dm} g greater than the reading in air. The density of air is 1.2 kg/m³. What is the volume of the box, in L?",
          "Eine große geschlossene Schaumstoffkiste wird mit derselben Präzisionswaage zuerst in Luft und dann in einem vollständig luftleer gepumpten Raum (im Vakuum) gewogen. Die Anzeige im Vakuum ist um {dm} g größer als in Luft. Die Dichte der Luft beträgt 1,2 kg/m³. Wie groß ist das Volumen der Kiste in L?")),
        steps: X((w) => [
          w("Okuma farkı havanın kaldırma kuvvetinden gelir: bu fark, kutunun yerinden ettiği havanın kütlesidir, m<sub>hava</sub> = {dm} g.", "The difference in the readings is caused by the buoyant force of the air: it equals the mass of the air displaced by the box, m<sub>air</sub> = {dm} g.", "Der Unterschied der Anzeigen entsteht durch den Auftrieb der Luft: er ist die Masse der von der Kiste verdrängten Luft, m<sub>Luft</sub> = {dm} g."),
          w("1,2 kg/m³ = 1,2 g/L olduğundan V = {dm}/1,2 = {=dm/1.2:0} L.", "Since 1.2 kg/m³ = 1.2 g/L, V = {dm}/1.2 = {=dm/1.2:0} L.", "Da 1,2 kg/m³ = 1,2 g/L ist, gilt V = {dm}/1,2 = {=dm/1.2:0} L.")]),
      },
      { // k2 zeplin tasarımı: gerekli kaldırma kuvveti → hacim (m³)
        unit: "m³",
        vars: { F: { values: [48, 60, 72, 90] } },
        answer: "F * 1000 / 12", distractors: ["F * 1000 / 1.2", "F * 1000 / 10", "F * 1000 / 6", "F * 1000 / 24"],
        figure: (v, f) => {
          const s = f.svg(400, 200), rx = 50 + v.F * 0.8, ry = 24 + v.F / 6, cy = 100;
          s.add(f.balonSekli(150, cy, rx, ry, { et: "V = ?" }), f.rect(122, cy + ry + 1, 56, 16, "obj", 3));
          fkVerili(s, f, 150 + rx + 14, cy + 30, cy - 40, "F_k = " + f.n(v.F) + " kN");
          s.add(f.text(20, 24, FC(f, "hava: 1,2 kg/m³", "air: 1.2 kg/m³", "Luft: 1,2 kg/m³"), { a: "start", halo: true }));
          return s;
        },
        text: X((w) => w("Bir mühendis, havanın özkütlesinin 1,2 kg/m³ olduğu yükseklikte uçacak bir zeplin tasarlıyor. Havanın zeplinin gövdesine uygulayacağı kaldırma kuvvetinin {F} kN olması isteniyor. Zeplinin dış hacmi kaç m³ olmalıdır? (g = 10 N/kg)",
          "An engineer is designing an airship that will fly at an altitude where the density of air is 1.2 kg/m³. The buoyant force of the air on the airship's hull is required to be {F} kN. What must the outer volume of the airship be, in m³? (g = 10 N/kg)",
          "Eine Ingenieurin entwirft ein Luftschiff, das in einer Höhe fliegen soll, in der die Dichte der Luft 1,2 kg/m³ beträgt. Die Auftriebskraft der Luft auf die Hülle soll {F} kN betragen. Wie groß muss das Außenvolumen des Luftschiffs in m³ sein? (g = 10 N/kg)")),
        steps: X((w) => [
          w("F<sub>k</sub> = {F} kN = {=F*1000:0} N ve F<sub>k</sub> = ρ<sub>hava</sub>·V·g.", "F<sub>b</sub> = {F} kN = {=F*1000:0} N and F<sub>b</sub> = ρ<sub>air</sub>·V·g.", "F<sub>A</sub> = {F} kN = {=F*1000:0} N und F<sub>A</sub> = ρ<sub>Luft</sub>·V·g."),
          w("V = F<sub>k</sub>/(ρ·g) = {=F*1000:0}/(1,2 · 10) = {=F*1000/12:0} m³.", "V = F<sub>b</sub>/(ρ·g) = {=F*1000:0}/(1.2 · 10) = {=F*1000/12:0} m³.", "V = F<sub>A</sub>/(ρ·g) = {=F*1000:0}/(1,2 · 10) = {=F*1000/12:0} m³.")]),
      },
      { // k3 dağ evinde ölçülen kaldırma kuvvetinden havanın özkütlesi
        unit: "kg/m³", decimals: 1,
        vars: { r: { values: [0.9, 1, 1.1] }, V: { values: [20, 40, 50] }, F: "r * V / 100" },
        answer: "100 * F / V", distractors: ["1000 * F / V", "10 * F / V", "1.2", "100 * F / V + 1"],
        figure: (v, f) => {
          const s = f.svg(400, 200), a = 40 + v.V, cx = 250;
          s.add(f.poly([[20, 180], [60, 125], [95, 150], [135, 110], [170, 180]], "ghost"), f.ground(20, 380, 180), f.rect(cx - a / 2, 180 - a, a, a, "obj", 2));
          fkVerili(s, f, cx + a / 2 + 14, 170 - a / 2, 120 - a / 2, "F_k = " + f.n(v.F) + " N");
          etiketler(s, f, 20, 36, ["V = " + f.n(v.V) + " L", FC(f, "hava: ρ = ?", "air: ρ = ?", "Luft: ρ = ?")]);
          return s;
        },
        text: X((w) => w("Yüksek bir dağ evinde yapılan bir ölçümde, hacmi {V} L olan kapalı bir kutuya havanın uyguladığı kaldırma kuvveti {F} N bulunuyor. Buna göre bu yükseklikte havanın özkütlesi kaç kg/m³'tür? (g = 10 N/kg)",
          "In a measurement made in a high mountain hut, the buoyant force of the air on a closed box of volume {V} L is found to be {F} N. What is the density of the air at this altitude, in kg/m³? (g = 10 N/kg)",
          "Bei einer Messung in einer hoch gelegenen Berghütte ergibt sich die Auftriebskraft der Luft auf eine geschlossene Kiste mit dem Volumen {V} L zu {F} N. Wie groß ist die Dichte der Luft in dieser Höhe in kg/m³? (g = 10 N/kg)")),
        steps: X((w) => [
          w("V = {V} L = {=V/1000:2} m³ ve F<sub>k</sub> = ρ<sub>hava</sub>·V·g.", "V = {V} L = {=V/1000:2} m³ and F<sub>b</sub> = ρ<sub>air</sub>·V·g.", "V = {V} L = {=V/1000:2} m³ und F<sub>A</sub> = ρ<sub>Luft</sub>·V·g."),
          w("ρ<sub>hava</sub> = F<sub>k</sub>/(V·g) = {F}/({=V/1000:2} · 10) = {=100*F/V:1} kg/m³ (deniz seviyesindeki 1,2 kg/m³'ten küçüktür).", "ρ<sub>air</sub> = F<sub>b</sub>/(V·g) = {F}/({=V/1000:2} · 10) = {=100*F/V:1} kg/m³ (less than 1.2 kg/m³ at sea level).", "ρ<sub>Luft</sub> = F<sub>A</sub>/(V·g) = {F}/({=V/1000:2} · 10) = {=100*F/V:1} kg/m³ (kleiner als 1,2 kg/m³ auf Meereshöhe).")]),
      },
      { // k4 bir kişiye havanın kaldırma kuvveti → vücut hacmi
        vars: { V: { values: [60, 70, 75, 80] }, F: "0.012 * V" },
        answer: "F / 0.012", distractors: ["F / 0.12", "F / 0.0012", "F / 0.01", "F / 0.018"],
        figure: (v, f) => {
          const s = f.svg(400, 200), h = 100 + (v.V - 60) * 1.2;
          s.add(f.ground(30, 370, 180), f.kisi(110, 180, h, -1));
          fkVerili(s, f, 170, 150, 150 - h * 0.6, "F_k = " + f.n(v.F) + " N");
          etiketler(s, f, 250, 60, ["V = ?", FC(f, "hava: 1,2 kg/m³", "air: 1.2 kg/m³", "Luft: 1,2 kg/m³")]);
          return s;
        },
        text: X((w) => w("Deniz seviyesinde, havanın özkütlesinin 1,2 kg/m³ olduğu bir spor salonunda duran bir sporcuya havanın uyguladığı kaldırma kuvveti {F} N olarak hesaplanıyor. Sporcunun vücut hacmi kaç L'dir? (g = 10 N/kg)",
          "At sea level, in a sports hall where the density of air is 1.2 kg/m³, the buoyant force of the air on an athlete standing there is calculated to be {F} N. What is the athlete's body volume, in L? (g = 10 N/kg)",
          "Auf Meereshöhe, in einer Sporthalle mit einer Luftdichte von 1,2 kg/m³, wird die Auftriebskraft der Luft auf einen dort stehenden Sportler zu {F} N berechnet. Wie groß ist das Körpervolumen des Sportlers in L? (g = 10 N/kg)")),
        steps: X((w) => [
          w("Yerinden edilen havanın kütlesi m = F<sub>k</sub>/g = {F} N / 10 N/kg = {=F*100:0} g.", "Mass of the displaced air m = F<sub>b</sub>/g = {F} N / 10 N/kg = {=F*100:0} g.", "Masse der verdrängten Luft m = F<sub>A</sub>/g = {F} N / 10 N/kg = {=F*100:0} g."),
          w("1,2 kg/m³ = 1,2 g/L: V = {=F*100:0}/1,2 = {=F/0.012:0} L.", "1.2 kg/m³ = 1.2 g/L: V = {=F*100:0}/1.2 = {=F/0.012:0} L.", "1,2 kg/m³ = 1,2 g/L: V = {=F*100:0}/1,2 = {=F/0.012:0} L.")]),
      },
      { // k5 yüksek irtifada meteoroloji balonu → hacim (m³)
        unit: "m³", decimals: 1,
        vars: { F: { values: [15, 30, 45, 60] } },
        answer: "F / 7.5", distractors: ["F / 12", "F * 10 / 7.5", "F / 10", "F / 6"],
        figure: (v, f) => {
          const s = f.svg(400, 200), R = 26 + v.F / 2, cy = 30 + R;
          s.add(f.balonSekli(150, cy, R, R * 1.1, { ip: 26, sepet: true, et: "V = ?" }));
          fkVerili(s, f, 150 + R + 18, cy + 20, cy - 30, "F_k = " + f.n(v.F) + " N");
          etiketler(s, f, 260, 130, ["≈ 5000 m", FC(f, "hava: 0,75 kg/m³", "air: 0.75 kg/m³", "Luft: 0,75 kg/m³")]);
          return s;
        },
        text: X((w) => w("Bir meteoroloji balonu, havanın özkütlesinin 0,75 kg/m³ olduğu yaklaşık 5000 m yükseklikte iken havanın balona uyguladığı kaldırma kuvveti {F} N'dur. Bu yükseklikte balonun hacmi kaç m³'tür? (g = 10 N/kg)",
          "A weather balloon is at an altitude of about 5000 m, where the density of air is 0.75 kg/m³, and the buoyant force of the air on the balloon there is {F} N. What is the volume of the balloon at this altitude, in m³? (g = 10 N/kg)",
          "Ein Wetterballon befindet sich in etwa 5000 m Höhe, wo die Dichte der Luft 0,75 kg/m³ beträgt; die Auftriebskraft der Luft auf den Ballon beträgt dort {F} N. Wie groß ist das Volumen des Ballons in dieser Höhe in m³? (g = 10 N/kg)")),
        steps: X((w) => [
          w("F<sub>k</sub> = ρ<sub>hava</sub>·V·g; bu yükseklikte ρ<sub>hava</sub> = 0,75 kg/m³ alınmalıdır (1,2 kg/m³ değil).", "F<sub>b</sub> = ρ<sub>air</sub>·V·g; at this altitude ρ<sub>air</sub> = 0.75 kg/m³ must be used (not 1.2 kg/m³).", "F<sub>A</sub> = ρ<sub>Luft</sub>·V·g; in dieser Höhe ist ρ<sub>Luft</sub> = 0,75 kg/m³ zu verwenden (nicht 1,2 kg/m³)."),
          w("V = {F}/(0,75 · 10) = {=F/7.5:1} m³.", "V = {F}/(0.75 · 10) = {=F/7.5:1} m³.", "V = {F}/(0,75 · 10) = {=F/7.5:1} m³.")]),
      },
    ],
  });

  // ---------- 4) fiz9-kaldirma-hava-terazi-zor: havanın kaldırma kuvveti ve hassas tartım (iki adımlı) ----------
  const okuma = (s, f, cx, yb, w, et, alt) => s.add(f.terazi(cx - w / 2, yb, w, et), f.text(cx, yb + 50, alt, { cls: "mut", halo: true }));
  QB.add({
    id: "fiz9-kaldirma-hava-terazi-zor", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "a101-kaldirma-hava", outcome: "FİZ.9.3.6", beceri: ["KB2.10", "KB2.14"], decimals: 2, unit: "g",
    scenarios: [
      { // k1 eşit kollu terazi: köpük blok – pirinç ağırlık, vakuma alınınca
        vars: { V: { values: [10, 14, 20, 25] } },
        answer: "1.2 * V - 0.06", distractors: ["1.2 * V", "1.2 * V + 0.06", "0.12 * V", "2.4 * V - 0.06"],
        figure: (v, f) => {
          const s = f.svg(400, 200), a = 44 + v.V;
          s.add(f.esitKolluTerazi(200, 104, 220), f.rect(90 - a / 2, 90 - a, a, a, "obj", 2), f.rect(296, 74, 28, 16, "obj", 1));
          s.add(f.text(90, 90 - a - 8, "V = " + f.n(v.V) + " L", { halo: true }), f.text(310, 64, FC(f, "pirinç 420 g", "brass 420 g", "Messing 420 g"), { halo: true }));
          s.add(f.text(200, 194, FC(f, "havada dengede (hava 1,2 kg/m³)", "balanced in air (air 1.2 kg/m³)", "im Gleichgewicht in Luft (Luft 1,2 kg/m³)"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Eşit kollu bir terazinin sol kefesinde hacmi {V} L olan köpük bir blok, sağ kefesinde toplam kütlesi 420 g olan pirinç ağırlıklar (özkütle 8,4 g/cm³) vardır. Terazi, havanın özkütlesinin 1,2 kg/m³ olduğu ortamda dengededir. Terazi vakuma alınırsa dengeyi yeniden kurmak için sağ kefeye kaç g kütle eklenmelidir?",
          "An equal-arm balance has a foam block of volume {V} L on its left pan and brass weights with a total mass of 420 g (density 8.4 g/cm³) on its right pan. The balance is in equilibrium in air of density 1.2 kg/m³. If the balance is placed in a vacuum, what mass, in g, must be added to the right pan to restore equilibrium?",
          "Auf der linken Schale einer gleicharmigen Balkenwaage liegt ein Schaumstoffblock mit dem Volumen {V} L, auf der rechten Schale liegen Messinggewichte mit einer Gesamtmasse von 420 g (Dichte 8,4 g/cm³). Die Waage ist in Luft der Dichte 1,2 kg/m³ im Gleichgewicht. Wie viel g Masse muss man auf die rechte Schale legen, um das Gleichgewicht wiederherzustellen, wenn die Waage ins Vakuum gebracht wird?")),
        steps: X((w) => [
          w("Havada her cisim, yerinden ettiği havanın ağırlığı kadar hafif görünür. Köpük: {V} L · 1,2 g/L = {=1.2*V:1} g; pirinç: V = 420/8,4 = 50 cm³ = 0,05 L → 0,05 · 1,2 = 0,06 g.", "In air each object appears lighter by the weight of the air it displaces. Foam: {V} L · 1.2 g/L = {=1.2*V:1} g; brass: V = 420/8.4 = 50 cm³ = 0.05 L → 0.05 · 1.2 = 0.06 g.", "In Luft erscheint jeder Körper um das Gewicht der verdrängten Luft leichter. Schaumstoff: {V} L · 1,2 g/L = {=1.2*V:1} g; Messing: V = 420/8,4 = 50 cm³ = 0,05 L → 0,05 · 1,2 = 0,06 g."),
          w("Vakumda bu kayıplar ortadan kalkar; köpük tarafı {=1.2*V:1} − 0,06 = {=1.2*V-0.06:2} g ağır basar. Sağ kefeye {=1.2*V-0.06:2} g eklenmelidir.", "In a vacuum these losses disappear; the foam side is heavier by {=1.2*V:1} − 0.06 = {=1.2*V-0.06:2} g. So {=1.2*V-0.06:2} g must be added to the right pan.", "Im Vakuum fallen diese Verluste weg; die Schaumstoffseite ist um {=1.2*V:1} − 0,06 = {=1.2*V-0.06:2} g schwerer. Auf die rechte Schale müssen {=1.2*V-0.06:2} g gelegt werden.")]),
      },
      { // k2 deniz seviyesi → dağ evi: dijital terazinin yeni okuması
        decimals: 0,
        vars: { V: { values: [20, 30, 40, 50] }, M: { values: [600, 800, 1000] } },
        answer: "M + 0.2 * V", distractors: ["M - 0.2 * V", "M + 1.2 * V", "M + 2 * V", "M - 1.2 * V"],
        figure: (v, f) => {
          const s = f.svg(400, 200), a = 40 + v.V * 0.6;
          [[100, f.n(v.M) + " g", FC(f, "deniz seviyesi: 1,2 kg/m³", "sea level: 1.2 kg/m³", "Meereshöhe: 1,2 kg/m³")], [300, "? g", FC(f, "dağ evi: 1,0 kg/m³", "mountain hut: 1.0 kg/m³", "Berghütte: 1,0 kg/m³")]].forEach(([cx, et, alt]) => {
            s.add(f.rect(cx - a / 2, 136 - a, a, a, "obj", 2), f.text(cx, 136 - a / 2, "V = " + f.n(v.V) + " L", { size: 12, halo: true }));
            okuma(s, f, cx, 136, 70, et, alt);
          });
          return s;
        },
        text: X((w) => w("Deniz seviyesinde (hava 1,2 kg/m³) doğru ayarlı bir dijital terazi, dış hacmi {V} L olan kapalı bir karton kutu için {M} g gösteriyor. Terazi ve kutu, havanın özkütlesinin 1,0 kg/m³ olduğu bir dağ evine götürülüyor. Terazi burada kaç g gösterir? (g her iki yerde aynı alınacak.)",
          "At sea level (air 1.2 kg/m³), a correctly calibrated digital scale shows {M} g for a closed cardboard box with an outer volume of {V} L. The scale and the box are taken to a mountain hut where the density of air is 1.0 kg/m³. What does the scale show there, in g? (Take g to be the same at both places.)",
          "Auf Meereshöhe (Luft 1,2 kg/m³) zeigt eine richtig kalibrierte Digitalwaage für einen geschlossenen Karton mit dem Außenvolumen {V} L {M} g an. Waage und Karton werden in eine Berghütte gebracht, in der die Dichte der Luft 1,0 kg/m³ beträgt. Was zeigt die Waage dort in g an? (g ist an beiden Orten gleich.)")),
        steps: X((w) => [
          w("Terazi, gerçek kütleden yerinden edilen havanın kütlesini eksik gösterir. Gerçek kütle = {M} + {V} · 1,2 = {=M+1.2*V:0} g.", "The scale shows the true mass minus the mass of the displaced air. True mass = {M} + {V} · 1.2 = {=M+1.2*V:0} g.", "Die Waage zeigt die wahre Masse abzüglich der Masse der verdrängten Luft. Wahre Masse = {M} + {V} · 1,2 = {=M+1.2*V:0} g."),
          w("Dağ evinde okuma = {=M+1.2*V:0} − {V} · 1,0 = {=M+0.2*V:0} g (hava seyreldiği için okuma artar).", "Reading at the hut = {=M+1.2*V:0} − {V} · 1.0 = {=M+0.2*V:0} g (the reading increases because the air is thinner).", "Anzeige in der Hütte = {=M+1.2*V:0} − {V} · 1,0 = {=M+0.2*V:0} g (die Anzeige steigt, weil die Luft dünner ist).")]),
      },
      { // k3 helyum balonu bir ağırlığa bağlı, ağırlık terazide
        decimals: 1,
        vars: { V: { values: [10, 15, 20, 25] }, M: { values: [50, 100] } },
        answer: "M + 5 - 1.02 * V", distractors: ["M + 5 - 1.2 * V", "M + 5", "M + 5 - 0.18 * V", "M + 5 + 0.18 * V"],
        figure: (v, f) => {
          const s = f.svg(400, 200), R = 18 + v.V, cy = 14 + R, yb = 140;
          s.add(f.balonSekli(160, cy, R, R * 1.08, { et: "He" }), f.line(160, cy + R * 1.08 + 6, 160, yb - 20));
          s.add(f.rect(146, yb - 20, 28, 20, "obj", 2), f.terazi(125, yb, 70, "? g"));
          etiketler(s, f, 250, 40, ["V = " + f.n(v.V) + " L", FC(f, "zar: 5 g", "skin: 5 g", "Hülle: 5 g"), FC(f, "ağırlık: ", "weight: ", "Gewicht: ") + f.n(v.M) + " g", FC(f, "He: 0,18 kg/m³", "He: 0.18 kg/m³", "He: 0,18 kg/m³"), FC(f, "hava: 1,2 kg/m³", "air: 1.2 kg/m³", "Luft: 1,2 kg/m³")]);
          return s;
        },
        text: X((w) => w("Zarının kütlesi 5 g olan bir balon {V} L helyumla (0,18 kg/m³) doldurulup ipiyle {M} g'lık bir ağırlığa bağlanıyor. Ağırlık dijital bir terazinin üzerinde duruyor ve ip gergindir. Havanın özkütlesi 1,2 kg/m³ olduğuna göre terazi kaç g gösterir? (İpin kütlesi ve ağırlığın hacmi ihmal edilecek.)",
          "A balloon whose skin has a mass of 5 g is filled with {V} L of helium (0.18 kg/m³) and tied by its string to a {M} g weight. The weight rests on a digital scale and the string is taut. The density of air is 1.2 kg/m³. What does the scale show, in g? (Neglect the mass of the string and the volume of the weight.)",
          "Ein Ballon, dessen Hülle 5 g wiegt, wird mit {V} L Helium (0,18 kg/m³) gefüllt und mit seiner Schnur an ein {M}-g-Gewicht gebunden. Das Gewicht steht auf einer Digitalwaage, die Schnur ist gespannt. Die Dichte der Luft beträgt 1,2 kg/m³. Was zeigt die Waage in g an? (Masse der Schnur und Volumen des Gewichts vernachlässigen.)")),
        steps: X((w) => [
          w("Balonun toplam kütlesi: 5 + {V} · 0,18 = {=5+0.18*V:1} g; yerinden ettiği hava: {V} · 1,2 = {=1.2*V:0} g. Balon ipi {=1.2*V:0} − {=5+0.18*V:1} = {=1.02*V-5:1} g'lık bir ağırlığa eşit kuvvetle yukarı çeker.", "Total mass of the balloon: 5 + {V} · 0.18 = {=5+0.18*V:1} g; displaced air: {V} · 1.2 = {=1.2*V:0} g. The balloon pulls the string up with a force equal to the weight of {=1.2*V:0} − {=5+0.18*V:1} = {=1.02*V-5:1} g.", "Gesamtmasse des Ballons: 5 + {V} · 0,18 = {=5+0.18*V:1} g; verdrängte Luft: {V} · 1,2 = {=1.2*V:0} g. Der Ballon zieht die Schnur mit einer Kraft nach oben, die dem Gewicht von {=1.2*V:0} − {=5+0.18*V:1} = {=1.02*V-5:1} g entspricht."),
          w("Terazi okuması = {M} − {=1.02*V-5:1} = {=M+5-1.02*V:1} g.", "Scale reading = {M} − {=1.02*V-5:1} = {=M+5-1.02*V:1} g.", "Anzeige der Waage = {M} − {=1.02*V-5:1} = {=M+5-1.02*V:1} g.")]),
      },
      { // k4 eşit kollu terazi basınçlı odaya alınıyor
        decimals: 1,
        vars: { V: { values: [2, 3, 4, 5] } },
        answer: "1.2 * V", distractors: ["2.4 * V", "3.6 * V", "0.6 * V", "1.8 * V"],
        figure: (v, f) => {
          const s = f.svg(400, 200), a = 30 + v.V * 6;
          s.add(f.rect(40, 26, 320, 168, "ghost", 10), f.esitKolluTerazi(200, 116, 200));
          s.add(f.rect(100 - a / 2, 102 - a, a, a, "obj", 1), f.rect(286, 90, 28, 12, "obj", 1));
          s.add(f.text(100, 102 - a - 8, FC(f, "tahta: ", "wood: ", "Holz: ") + f.n(v.V) + " L", { halo: true }), f.text(300, 82, FC(f, "çelik", "steel", "Stahl"), { halo: true }));
          s.add(f.text(200, 18, FC(f, "basınçlı oda: hava 2,4 kg/m³", "pressure chamber: air 2.4 kg/m³", "Druckkammer: Luft 2,4 kg/m³"), { halo: true }));
          return s;
        },
        text: X((w) => w("Eşit kollu bir terazinin sol kefesinde hacmi {V} L olan tahta bir blok, sağ kefesinde çelik ağırlıklar vardır ve terazi normal havada (1,2 kg/m³) dengededir. Terazi, havasının özkütlesi 2,4 kg/m³ olan basınçlı bir odaya konuyor. Dengeyi yeniden kurmak için tahta bloğun bulunduğu kefeye kaç g kütle eklenmelidir? (Çelik ağırlıkların hacmi ihmal edilecek.)",
          "An equal-arm balance has a wooden block of volume {V} L on its left pan and steel weights on its right pan, and it is in equilibrium in normal air (1.2 kg/m³). The balance is placed in a pressure chamber where the density of the air is 2.4 kg/m³. What mass, in g, must be added to the pan with the wooden block to restore equilibrium? (Neglect the volume of the steel weights.)",
          "Auf der linken Schale einer gleicharmigen Balkenwaage liegt ein Holzblock mit dem Volumen {V} L, auf der rechten Schale liegen Stahlgewichte; in normaler Luft (1,2 kg/m³) ist die Waage im Gleichgewicht. Die Waage wird in eine Druckkammer gebracht, in der die Luft die Dichte 2,4 kg/m³ hat. Wie viel g Masse muss man auf die Schale mit dem Holzblock legen, um das Gleichgewicht wiederherzustellen? (Volumen der Stahlgewichte vernachlässigen.)")),
        steps: X((w) => [
          w("Normal havada bloğa etkiyen kaldırma kuvveti {V} · 1,2 = {=1.2*V:1} g'lık, basınçlı odada {V} · 2,4 = {=2.4*V:1} g'lık bir ağırlığa eşittir.", "In normal air the buoyant force on the block equals the weight of {V} · 1.2 = {=1.2*V:1} g, in the chamber the weight of {V} · 2.4 = {=2.4*V:1} g.", "In normaler Luft entspricht der Auftrieb auf den Block dem Gewicht von {V} · 1,2 = {=1.2*V:1} g, in der Druckkammer dem Gewicht von {V} · 2,4 = {=2.4*V:1} g."),
          w("Tahta taraf {=2.4*V:1} − {=1.2*V:1} = {=1.2*V:1} g hafifler; bu kadar kütle tahtanın kefesine eklenmelidir.", "The wooden side becomes lighter by {=2.4*V:1} − {=1.2*V:1} = {=1.2*V:1} g; this mass must be added to the wooden block's pan.", "Die Holzseite wird um {=2.4*V:1} − {=1.2*V:1} = {=1.2*V:1} g leichter; diese Masse muss auf die Schale des Holzblocks gelegt werden.")]),
      },
      { // k5 baskülde tartılan kişinin gerçek kütlesi
        decimals: 0,
        vars: { R: { values: [50, 60, 70, 80] } },
        answer: "R * 1200 / 998.8", distractors: ["0.6 * R", "2.4 * R", "0.12 * R", "12 * R"],
        figure: (v, f) => {
          const s = f.svg(400, 200);
          s.add(f.ground(30, 370, 190), f.rect(80, 172, 80, 18, "obj", 3), f.kisi(120, 172, 120, 1), f.text(120, 185, f.n(v.R) + ",0 kg", { size: 11 }));
          etiketler(s, f, 220, 60, [FC(f, "hava: 1,2 kg/m³", "air: 1.2 kg/m³", "Luft: 1,2 kg/m³"), FC(f, "vücut: 1,0 g/cm³", "body: 1.0 g/cm³", "Körper: 1,0 g/cm³"), FC(f, "Δm = ? g", "Δm = ? g", "Δm = ? g")]);
          return s;
        },
        text: X((w) => w("Bir kişi, deniz seviyesinde (hava 1,2 kg/m³) doğru ayarlı bir baskülde tartılıyor ve baskül {R},0 kg gösteriyor. Vücudun ortalama özkütlesi 1,0 g/cm³ olduğuna göre kişinin gerçek kütlesi, baskülün gösterdiğinden yaklaşık kaç g fazladır?",
          "A person is weighed at sea level (air 1.2 kg/m³) on a correctly calibrated bathroom scale, which shows {R}.0 kg. The average density of the body is 1.0 g/cm³. By about how many grams is the person's true mass greater than the value shown on the scale?",
          "Eine Person wird auf Meereshöhe (Luft 1,2 kg/m³) auf einer richtig kalibrierten Personenwaage gewogen; die Waage zeigt {R},0 kg an. Die mittlere Dichte des Körpers beträgt 1,0 g/cm³. Um etwa wie viel Gramm ist die wahre Masse der Person größer als der angezeigte Wert?")),
        steps: X((w) => [
          w("Vücut hacmi V ≈ {R} kg ÷ 1,0 kg/L ≈ {R} L.", "Body volume V ≈ {R} kg ÷ 1.0 kg/L ≈ {R} L.", "Körpervolumen V ≈ {R} kg ÷ 1,0 kg/L ≈ {R} L."),
          w("Baskül, yerinden edilen havanın kütlesi kadar eksik gösterir: Δm ≈ {R} L · 1,2 g/L ≈ {=R*1200/998.8:0} g.", "The scale shows less by the mass of the displaced air: Δm ≈ {R} L · 1.2 g/L ≈ {=R*1200/998.8:0} g.", "Die Waage zeigt um die Masse der verdrängten Luft weniger an: Δm ≈ {R} L · 1,2 g/L ≈ {=R*1200/998.8:0} g.")]),
      },
    ],
  });

  // ---------- 5) fiz9-kaldirma-askida-karisim-zor: karışımda askıda kalma (ρ_karışım = ρ_cisim, hacimler toplanır) ----------
  const karisimNot = (w) => w(" (Karışımda hacimlerin toplandığı varsayılacak.)", " (Assume that the volumes add up when the liquids are mixed.)", " (Es wird angenommen, dass sich die Volumina beim Mischen addieren.)");
  QB.add({
    id: "fiz9-kaldirma-askida-karisim-zor", subject: "fizik", topic: "kaldirma", grade: 9, level: 3,
    aile: "a101-kaldirma-askida", outcome: "FİZ.9.3.6", beceri: ["KB2.10", "KB2.14"], decimals: 0, unit: "mL",
    scenarios: [
      { // k1 suda batan yumurta: tuzlu su ekleyerek askıda tutma
        vars: { d: { values: [1.04, 1.05, 1.08] }, V: { values: [300, 600, 900] } },
        answer: "V * (d - 1) / (1.2 - d)", distractors: ["V * (d - 1) / 0.2", "V * (1.2 - d) / (d - 1)", "2 * V * (d - 1) / (1.2 - d)", "V * (d - 1) / (1.2 - d) / 2"],
        figure: (v, f) => askidaFig(f, { kind: "beher", ciz: (s, cx, cy) => s.add(f.yumurta(cx, cy, 32)), et: [FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.V) + " mL", FC(f, "yumurta: ", "egg: ", "Ei: ") + f.n(v.d) + " g/cm³", FC(f, "tuzlu su: 1,2 g/cm³", "brine: 1.2 g/cm³", "Salzlake: 1,2 g/cm³"), FC(f, "eklenen: ? mL", "added: ? mL", "zugegeben: ? mL")] }),
        text: X((w) => w("Özkütlesi {d} g/cm³ olan bir yumurta, {V} mL saf su (1,0 g/cm³) bulunan bir kabın dibine batıyor. Kaba özkütlesi 1,2 g/cm³ olan tuzlu su yavaş yavaş ekleniyor ve karıştırılıyor. Yumurtanın askıda kalması için kaç mL tuzlu su eklenmelidir?" + karisimNot(w),
          "An egg of density {d} g/cm³ sinks to the bottom of a container holding {V} mL of pure water (1.0 g/cm³). Brine of density 1.2 g/cm³ is slowly added to the container and stirred. How many mL of brine must be added for the egg to stay suspended?" + karisimNot(w),
          "Ein Ei der Dichte {d} g/cm³ sinkt in einem Gefäß mit {V} mL reinem Wasser (1,0 g/cm³) auf den Boden. Langsam wird Salzlake der Dichte 1,2 g/cm³ zugegeben und umgerührt. Wie viele mL Salzlake muss man zugeben, damit das Ei schwebt?" + karisimNot(w))),
        steps: X((w) => [
          w("Askıda kalma koşulu: karışımın özkütlesi yumurtanınkine eşit olmalı, ρ<sub>karışım</sub> = {d} g/cm³.", "Condition for suspension: the density of the mixture must equal that of the egg, ρ<sub>mix</sub> = {d} g/cm³.", "Schwebebedingung: Die Dichte der Mischung muss gleich der des Eis sein, ρ<sub>Mischung</sub> = {d} g/cm³."),
          w("Eklenen hacim x olsun: (1,0 · {V} + 1,2 · x)/({V} + x) = {d} → x = {V} · ({d} − 1)/(1,2 − {d}) = {=V*(d-1)/(1.2-d):0} mL.", "Let the added volume be x: (1.0 · {V} + 1.2 · x)/({V} + x) = {d} → x = {V} · ({d} − 1)/(1.2 − {d}) = {=V*(d-1)/(1.2-d):0} mL.", "Sei x das zugegebene Volumen: (1,0 · {V} + 1,2 · x)/({V} + x) = {d} → x = {V} · ({d} − 1)/(1,2 − {d}) = {=V*(d-1)/(1.2-d):0} mL.")]),
      },
      { // k2 Plateau deneyi: alkolde batan yağ damlası, su ekleyerek askıda
        vars: { d: { values: [0.88, 0.92] }, V: { values: [150, 300, 450] } },
        answer: "V * (d - 0.8) / (1 - d)", distractors: ["V * (d - 0.8) / 0.2", "V * (d - 0.8) / (1 - d) + V", "2 * V * (d - 0.8) / (1 - d)", "V * (1 - d) / (d - 0.8)"],
        figure: (v, f) => askidaFig(f, { kind: "beher", cls: "liq2", ciz: (s, cx, cy) => s.add(f.cisimSekli(cx, cy, 30, 30, "kure")), et: [FC(f, "alkol: ", "alcohol: ", "Alkohol: ") + f.n(v.V) + " mL", "0,8 g/cm³", FC(f, "yağ: ", "oil: ", "Öl: ") + f.n(v.d) + " g/cm³", FC(f, "su: ? mL", "water: ? mL", "Wasser: ? mL")] }),
        text: X((w) => w("Plateau deneyinde, özkütlesi {d} g/cm³ olan bir zeytinyağı damlası, {V} mL alkol (0,8 g/cm³) bulunan bir beherin dibine batıyor. Behere azar azar su (1,0 g/cm³) ekleniyor. Yağ damlasının karışımın içinde küre biçiminde askıda kalması için kaç mL su eklenmelidir?" + karisimNot(w),
          "In Plateau's experiment, a drop of olive oil of density {d} g/cm³ sinks to the bottom of a beaker containing {V} mL of alcohol (0.8 g/cm³). Water (1.0 g/cm³) is added little by little. How many mL of water must be added for the oil drop to stay suspended as a sphere inside the mixture?" + karisimNot(w),
          "Beim Plateau-Versuch sinkt ein Olivenöltropfen der Dichte {d} g/cm³ in einem Becherglas mit {V} mL Alkohol (0,8 g/cm³) auf den Boden. Nach und nach wird Wasser (1,0 g/cm³) zugegeben. Wie viele mL Wasser muss man zugeben, damit der Öltropfen als Kugel in der Mischung schwebt?" + karisimNot(w))),
        steps: X((w) => [
          w("Askıda kalma koşulu: ρ<sub>karışım</sub> = ρ<sub>yağ</sub> = {d} g/cm³.", "Condition for suspension: ρ<sub>mix</sub> = ρ<sub>oil</sub> = {d} g/cm³.", "Schwebebedingung: ρ<sub>Mischung</sub> = ρ<sub>Öl</sub> = {d} g/cm³."),
          w("(0,8 · {V} + 1,0 · x)/({V} + x) = {d} → x = {V} · ({d} − 0,8)/(1 − {d}) = {=V*(d-0.8)/(1-d):0} mL.", "(0.8 · {V} + 1.0 · x)/({V} + x) = {d} → x = {V} · ({d} − 0.8)/(1 − {d}) = {=V*(d-0.8)/(1-d):0} mL.", "(0,8 · {V} + 1,0 · x)/({V} + x) = {d} → x = {V} · ({d} − 0,8)/(1 − {d}) = {=V*(d-0.8)/(1-d):0} mL.")]),
      },
      { // k3 geri dönüşüm laboratuvarı: askıda kalan plastik parçanın özkütlesi
        unit: "g/cm³", decimals: 2,
        vars: { V2: { values: [10, 20, 30, 40] }, V1: "100 - V2" },
        answer: "(V1 + 2.8 * V2) / 100", distractors: ["(2.8 * V1 + V2) / 100", "1.9", "1 + 0.028 * V2 + 0.1", "0.028 * V2 + 0.5"],
        figure: (v, f) => askidaFig(f, { kind: "beher", cls: "liq3", ciz: (s, cx, cy) => s.add(f.cisimSekli(cx, cy, 34, 10, "tahta", { et: "" })), et: [FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.V1) + " mL", FC(f, "ağır çözelti: ", "heavy solution: ", "Schwerlösung: ") + f.n(v.V2) + " mL", "(2,8 g/cm³)", FC(f, "plastik: ρ = ?", "plastic: ρ = ?", "Kunststoff: ρ = ?")] }),
        text: X((w) => w("Bir geri dönüşüm laboratuvarında plastik türlerini ayırmak için {V1} mL su (1,0 g/cm³) ile özkütlesi 2,8 g/cm³ olan {V2} mL ağır bir tuz çözeltisi karıştırılıyor. Karışıma atılan küçük bir plastik parçası ne yüzüyor ne batıyor; tamamen batık hâlde askıda kalıyor. Plastiğin özkütlesi kaç g/cm³'tür?" + karisimNot(w),
          "In a recycling laboratory, {V1} mL of water (1.0 g/cm³) is mixed with {V2} mL of a heavy salt solution of density 2.8 g/cm³ to sort types of plastic. A small piece of plastic dropped into the mixture neither floats nor sinks; it stays suspended, fully submerged. What is the density of the plastic, in g/cm³?" + karisimNot(w),
          "In einem Recyclinglabor werden zum Trennen von Kunststoffsorten {V1} mL Wasser (1,0 g/cm³) und {V2} mL einer schweren Salzlösung der Dichte 2,8 g/cm³ gemischt. Ein kleines Kunststoffstück, das in die Mischung gegeben wird, schwimmt nicht und sinkt nicht; es schwebt vollständig eingetaucht. Wie groß ist die Dichte des Kunststoffs in g/cm³?" + karisimNot(w))),
        steps: X((w) => [
          w("Karışımın kütlesi: 1,0 · {V1} + 2,8 · {V2} = {=V1+2.8*V2:0} g; hacmi: {V1} + {V2} = 100 mL → ρ<sub>karışım</sub> = {=(V1+2.8*V2)/100:2} g/cm³.", "Mass of the mixture: 1.0 · {V1} + 2.8 · {V2} = {=V1+2.8*V2:0} g; volume: {V1} + {V2} = 100 mL → ρ<sub>mix</sub> = {=(V1+2.8*V2)/100:2} g/cm³.", "Masse der Mischung: 1,0 · {V1} + 2,8 · {V2} = {=V1+2.8*V2:0} g; Volumen: {V1} + {V2} = 100 mL → ρ<sub>Mischung</sub> = {=(V1+2.8*V2)/100:2} g/cm³."),
          w("Parça askıda olduğundan ρ<sub>plastik</sub> = ρ<sub>karışım</sub> = {=(V1+2.8*V2)/100:2} g/cm³.", "Since the piece is suspended, ρ<sub>plastic</sub> = ρ<sub>mix</sub> = {=(V1+2.8*V2)/100:2} g/cm³.", "Da das Stück schwebt, gilt ρ<sub>Kunststoff</sub> = ρ<sub>Mischung</sub> = {=(V1+2.8*V2)/100:2} g/cm³.")]),
      },
      { // k4 buz küpü su–alkol karışımında askıda: toplam hacim sabit
        vars: { T: { values: [250, 500, 750, 1000] } },
        answer: "0.4 * T", distractors: ["0.6 * T", "0.5 * T", "0.25 * T", "0.8 * T"],
        figure: (v, f) => askidaFig(f, { kind: "beher", cls: "liq2", ciz: (s, cx, cy) => s.add(f.cisimSekli(cx, cy, 34, 34, "buz")), et: [FC(f, "toplam: ", "total: ", "gesamt: ") + f.n(v.T) + " mL", FC(f, "su: 1,0 g/cm³", "water: 1.0 g/cm³", "Wasser: 1,0 g/cm³"), FC(f, "alkol: 0,8 g/cm³", "alcohol: 0.8 g/cm³", "Alkohol: 0,8 g/cm³"), FC(f, "buz: 0,92 g/cm³", "ice: 0.92 g/cm³", "Eis: 0,92 g/cm³")] }),
        text: X((w) => w("Su (1,0 g/cm³) ile alkol (0,8 g/cm³) karıştırılarak toplam {T} mL'lik bir karışım hazırlanacak. Bu karışıma atılan bir buz küpünün (0,92 g/cm³) erimeden önce askıda kalması isteniyor. Karışıma kaç mL alkol konmalıdır?" + karisimNot(w),
          "A mixture with a total volume of {T} mL is to be prepared from water (1.0 g/cm³) and alcohol (0.8 g/cm³). An ice cube (0.92 g/cm³) put into this mixture should stay suspended before it melts. How many mL of alcohol must be used?" + karisimNot(w),
          "Aus Wasser (1,0 g/cm³) und Alkohol (0,8 g/cm³) soll eine Mischung mit einem Gesamtvolumen von {T} mL hergestellt werden. Ein Eiswürfel (0,92 g/cm³) soll darin schweben, bevor er schmilzt. Wie viele mL Alkohol muss man verwenden?" + karisimNot(w))),
        steps: X((w) => [
          w("Askıda kalma koşulu: ρ<sub>karışım</sub> = 0,92 g/cm³, yani karışımın kütlesi 0,92 · {T} = {=0.92*T:0} g olmalı.", "Condition for suspension: ρ<sub>mix</sub> = 0.92 g/cm³, so the mixture must have a mass of 0.92 · {T} = {=0.92*T:0} g.", "Schwebebedingung: ρ<sub>Mischung</sub> = 0,92 g/cm³, die Mischung muss also 0,92 · {T} = {=0.92*T:0} g Masse haben."),
          w("Alkol x mL ise: 0,8 · x + 1,0 · ({T} − x) = {=0.92*T:0} → 0,2 · x = {=0.08*T:0} → x = {=0.4*T:0} mL.", "If the alcohol is x mL: 0.8 · x + 1.0 · ({T} − x) = {=0.92*T:0} → 0.2 · x = {=0.08*T:0} → x = {=0.4*T:0} mL.", "Bei x mL Alkohol: 0,8 · x + 1,0 · ({T} − x) = {=0.92*T:0} → 0,2 · x = {=0.08*T:0} → x = {=0.4*T:0} mL.")]),
      },
      { // k5 su + şeker şurubu: şurubun özkütlesi
        unit: "g/cm³", decimals: 2,
        vars: { d: { values: [1.05, 1.1] }, Vw: { values: [200, 300, 400] } },
        answer: "(d * (Vw + 100) - Vw) / 100", distractors: ["2 * d - 1", "1 + 2 * (d - 1) * Vw / 100", "d * (Vw + 100) / Vw", "d + 0.5 * (d * (Vw + 100) - Vw) / 100 - 0.5"],
        figure: (v, f) => askidaFig(f, { kind: "beher", cls: "liq3", ciz: (s, cx, cy) => s.add(f.cisimSekli(cx, cy, 26, 26, "top")), et: [FC(f, "su: ", "water: ", "Wasser: ") + f.n(v.Vw) + " mL", FC(f, "şurup: 100 mL", "syrup: 100 mL", "Sirup: 100 mL"), FC(f, "boncuk: ", "bead: ", "Perle: ") + f.n(v.d) + " g/cm³", FC(f, "şurup: ρ = ?", "syrup: ρ = ?", "Sirup: ρ = ?")] }),
        text: X((w) => w("{Vw} mL su (1,0 g/cm³) ile 100 mL şeker şurubu karıştırılıyor. Özkütlesi {d} g/cm³ olan bir boncuk bu karışımın içinde askıda kalıyor. Şeker şurubunun özkütlesi kaç g/cm³'tür?" + karisimNot(w),
          "{Vw} mL of water (1.0 g/cm³) is mixed with 100 mL of sugar syrup. A bead of density {d} g/cm³ stays suspended in this mixture. What is the density of the sugar syrup, in g/cm³?" + karisimNot(w),
          "{Vw} mL Wasser (1,0 g/cm³) werden mit 100 mL Zuckersirup gemischt. Eine Perle der Dichte {d} g/cm³ schwebt in dieser Mischung. Wie groß ist die Dichte des Zuckersirups in g/cm³?" + karisimNot(w))),
        steps: X((w) => [
          w("Boncuk askıda: ρ<sub>karışım</sub> = {d} g/cm³; karışımın kütlesi {d} · ({Vw} + 100) = {=d*(Vw+100):0} g.", "The bead is suspended: ρ<sub>mix</sub> = {d} g/cm³; mass of the mixture {d} · ({Vw} + 100) = {=d*(Vw+100):0} g.", "Die Perle schwebt: ρ<sub>Mischung</sub> = {d} g/cm³; Masse der Mischung {d} · ({Vw} + 100) = {=d*(Vw+100):0} g."),
          w("Şurubun kütlesi = {=d*(Vw+100):0} − {Vw} = {=d*(Vw+100)-Vw:0} g → ρ<sub>şurup</sub> = {=d*(Vw+100)-Vw:0}/100 = {=(d*(Vw+100)-Vw)/100:2} g/cm³.", "Mass of the syrup = {=d*(Vw+100):0} − {Vw} = {=d*(Vw+100)-Vw:0} g → ρ<sub>syrup</sub> = {=d*(Vw+100)-Vw:0}/100 = {=(d*(Vw+100)-Vw)/100:2} g/cm³.", "Masse des Sirups = {=d*(Vw+100):0} − {Vw} = {=d*(Vw+100)-Vw:0} g → ρ<sub>Sirup</sub> = {=d*(Vw+100)-Vw:0}/100 = {=(d*(Vw+100)-Vw)/100:2} g/cm³.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
