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

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
