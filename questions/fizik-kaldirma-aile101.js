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

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
