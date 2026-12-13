// FİZİK · optik (10. sınıf alanı, Maarif 11, zor ×3) — K14 aile-41 (#71), YAZAR A.
//   kirilma-kayma      : Snell yasası (kırılma açısı) + geometri (ışının yatayda aldığı yol, gölge, indis)
//   gorunur-derinlik   : görünür derinlik/yükseklik (h/n, n·H) iki adımda: katmanlar, ayna, ters soru
//   mercek-sistemi     : iki ince mercek / mercek + ayna / bitişik mercekler (birinci görüntü ikinci elemanın cismidir)
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile41.js, YAZAR A bölümü) yeniden hesaplar.
// Şekiller ölçeklidir: açılar metindeki değerlerle (sin 53° = 0,8 → 53,13°) ve uzunluklar ortak bir px/m (px/cm) oranıyla çizilir.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const nh = (e, k) => `abs(abs(${10 ** k} * (${e}) - round(${10 ** k} * (${e}))) - 0.5) > 0.001`;
  const D53 = Math.asin(0.8) * 180 / Math.PI, D37 = 90 - D53; // metindeki sin değerlerine karşılık gelen açılar
  const rad = (d) => d * Math.PI / 180;
  // aciYay: (cx, cy) köşesinde ekran açısı a1'den a2'ye (derece, +x'ten saat yönü) yay + isteğe bağlı etiket
  const aciYay = (f, cx, cy, a1, a2, R, et) => {
    const p = (a, r) => [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))], [x1, y1] = p(a1, R), [x2, y2] = p(a2, R), [tx, ty] = p((a1 + a2) / 2, R + 13);
    return f.path(`M${x1.toFixed(1)} ${y1.toFixed(1)} A${R} ${R} 0 0 ${a2 > a1 ? 1 : 0} ${x2.toFixed(1)} ${y2.toFixed(1)}`, "thin") + (et ? f.text(tx, ty, et, { cls: "mut", halo: true, size: 11 }) : "");
  };
  const SU = X((w) => w("n<sub>su</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8", "n<sub>water</sub> = 4/3; sin 37° = 0.6; sin 53° = 0.8", "n<sub>Wasser</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8"));
  const tx3 = (t, e, d) => X((w) => w(t, e, d));
  const ek = (a, b) => ({ tr: a.tr + " (" + b.tr + ")", en: a.en + " (" + b.en + ")", de: a.de + " (" + b.de + ")" });

  // ================= 4) optik-kirilma-kayma (10 zor) =================
  const kkFig = (kind) => (v, f) => {
    const s = f.svg(kind === "havuz" ? 425 : kind === "ayna" ? 370 : 340, 200);
    if (kind === "direk") { // güneş ışını direğin tepesini sıyırıp suya giriyor; tabandaki gölge
      const L = v.a * 4 / 3 + v.h * 0.75, k = Math.min(120 / (v.a + v.h), 190 / L, 60), yb = 172, ys = yb - v.h * k, yt = ys - v.a * k, xp = 92;
      const xs = xp + v.a * k * 4 / 3, xl = xs + v.h * k * 0.75;
      s.add(f.rect(20, ys, 310, yb - ys, "liq"), f.line(20, ys, 330, ys, "liq-edge"), f.ground(20, 330, yb), f.line(xp, yb, xp, yt, "ln thick"));
      s.add(f.line(xp - 0.8 * 44, yt - 0.6 * 44, xs, ys, "acc"), f.arrow(xp - 0.8 * 70, yt - 0.6 * 70, xp - 0.8 * 40, yt - 0.6 * 40, "acc", 8), f.line(xs, ys, xl, yb, "acc"));
      s.add(f.dashed(xs, ys - 36, xs, ys + 30), aciYay(f, xs, ys, -90, -90 - D53, 26, "53°"));
      s.add(f.dimV(xp - 18, yt, ys, "a = " + f.$("a") + " m", true), f.dimV(xp - 18, ys, yb, "h = " + f.$("h") + " m", true));
      s.add(f.line(xp, yb + 14, xl, yb + 14, "thin"), f.line(xp, yb + 9, xp, yb + 19, "thin"), f.line(xl, yb + 9, xl, yb + 19, "thin"), f.text((xp + xl) / 2, yb + 22, "?", { cls: "b", halo: true }));
    } else if (kind === "indis") { // bilinmeyen sıvıda lazer; tabandaki leke
      const k = Math.min(108 / v.h, 130 / v.x), yb = 164, ys = yb - v.h * k, xe = 170, xl = xe + v.x * k;
      s.add(f.vessel(100, ys - 26, 230, yb - ys + 26, yb - ys), f.line(100, ys, 330, ys, "liq-edge"));
      s.add(f.arrow(xe - 0.8 * 70, ys - 0.6 * 70, xe, ys, "acc", 8), f.line(xe, ys, xl, yb, "acc"), f.rect(xe - 0.8 * 70 - 14, ys - 0.6 * 70 - 7, 16, 8, "obj", 2));
      s.add(f.dashed(xe, ys - 40, xe, yb), aciYay(f, xe, ys, -90, -90 - D53, 26, "53°"));
      s.add(f.dimV(90, ys, yb, "h = " + f.$("h") + " cm", true), f.dimH(xe, xl, yb + 12, "x = " + f.$("x") + " cm", true));
    } else if (kind === "lamba") { // kapalı havuz: su altı lambası → tavan
      const k = Math.min(150 / (v.d + v.H), 215 / v.L), yt = 22, ys = yt + v.H * k, yb = ys + v.d * k, xl = 105;
      const xs = xl + v.d * k * 0.75, xc = xs + v.H * k * 4 / 3;
      s.add(f.tavan(20, 330, yt), f.rect(20, ys, 310, yb - ys + 8, "liq"), f.line(20, ys, 330, ys, "liq-edge"));
      s.add(f.circle(xl, yb, 5, "lamp"), f.arrow(xl, yb, xs, ys, "acc", 8), f.arrow(xs, ys, xc, yt, "acc", 8));
      s.add(f.dashed(xs, ys - 30, xs, ys + 34), aciYay(f, xs, ys, 90, 90 + D37, 24, ""), f.text(xs + 6, ys + 26, "37°", { a: "start", cls: "mut", halo: true, size: 11 }), f.dashed(xl, yt, xl, yb));
      s.add(f.dimV(xl - 14, ys, yb, "d = ?", true), f.dimV(xl - 14, yt, ys, "H = " + f.$("H") + " m", true), f.dimH(xl, xc, yt + 14, "L = " + f.$("L") + " m", true));
    } else if (kind === "havuz") { // havuz duvarının gölgesi: boşken (kesikli) ve doluyken
      const k = Math.min(140 / v.D, 220 / v.L0), yb = 170, yw = yb - v.D * k, ys = yb - v.h * k, x0 = 100;
      const xs = x0 + (v.D - v.h) * k * 4 / 3, xl = xs + v.h * k * 0.75, xe = x0 + v.L0 * k;
      s.add(f.rect(x0, ys, 230, yb - ys, "liq"), f.line(x0, ys, 330, ys, "liq-edge"), f.ground(x0, 330, yb), f.rect(x0 - 14, yw, 14, yb - yw + 8, "obj"), f.rect(330, ys - 8, 14, yb - ys + 16, "obj"));
      s.add(f.arrow(x0 - 0.8 * 40, yw - 0.6 * 40, x0, yw, "acc", 8), f.line(x0, yw, xs, ys, "acc"), f.line(xs, ys, xl, yb, "acc"), f.line(x0, yw, xe, yb, "dash"));
      s.add(f.dimV(x0 - 24, yw, yb, "D = " + f.$("D") + " m", true), f.dimV(354, ys, yb, "h = " + f.$("h") + " m", false));
      s.add(f.dimH(x0, xe, yb + 12, "L₀ = " + f.$("L0") + " m", true), f.dimH(x0, xl, yb - 14, "?", false));
    } else { // dipte ayna: giriş P, çıkış Q
      const k = Math.min(100 / v.h, 160 / (1.5 * v.h)), ys = 70, yb = ys + v.h * k, xp = 150, xm = xp + v.h * k * 0.75, xq = xm + v.h * k * 0.75;
      s.add(f.vessel(90, ys - 30, 260, yb - ys + 30, yb - ys), f.line(90, ys, 350, ys, "liq-edge"), f.line(92, yb - 1, 348, yb - 1, "mirror"));
      for (let x = 100; x < 346; x += 12) s.add(f.line(x, yb + 1, x - 6, yb + 7, "thin"));
      s.add(f.arrow(xp - 0.8 * 70, ys - 0.6 * 70, xp, ys, "acc", 8), f.line(xp, ys, xm, yb, "acc"), f.line(xm, yb, xq, ys, "acc"), f.arrow(xq, ys, xq + 0.8 * 50, ys - 0.6 * 50, "acc", 8));
      s.add(f.dashed(xp, ys - 32, xp, ys + 20), aciYay(f, xp, ys, -90, -90 - D53, 26, "53°"), f.text(xp - 6, ys + 14, "P", { cls: "b", halo: true, a: "end" }), f.text(xq + 4, ys + 10, "Q", { cls: "b", halo: true, a: "start" }));
      s.add(f.dimV(80, ys, yb, "h = " + f.$("h") + " cm", true), f.dimH(xp, xq, ys - 40, "PQ = ?", false));
      s.add(f.text(346, yb + 20, f.t({ tr: "ayna", en: "mirror", de: "Spiegel" }), { a: "end", cls: "mut", halo: true }));
    }
    return s;
  };
  QB.add({
    id: "fiz10-optik-kirilma-yatay-kayma-zor", subject: "fizik", topic: "optik", grade: 10, level: 3,
    aile: "optik-kirilma-kayma", outcome: "FİZ.11.3.5",
    unit: "m",
    scenarios: [
      { // k1 suya dikilmiş direğin tabandaki gölgesi
        vars: { a: { values: [0.6, 0.9, 1.2, 1.5] }, h: { values: [1.2, 1.6, 2, 2.4] } },
        where: [],
        answer: "a * 4 / 3 + h * 3 / 4", decimals: 2, unit: "m",
        distractors: ["(a + h) * 4 / 3", "(a + h) * 3 / 4", "a * 3 / 4 + h * 4 / 3", "a * 4 / 3"],
        figure: kkFig("direk"),
        text: X((w) => w("Derinliği {h} m olan bir süs havuzunun dibine düşey bir direk dikilmiştir; direğin {a} m'lik kısmı su yüzeyinin üstündedir. Güneş ışınları su yüzeyine 53° gelme açısıyla düşüyor. Direğin havuz tabanındaki gölgesinin boyu kaç m'dir? (n<sub>su</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8)",
          "A vertical pole stands on the bottom of an ornamental pool {h} m deep; {a} m of the pole is above the water surface. Sunlight strikes the water surface at an angle of incidence of 53°. How long, in m, is the pole's shadow on the bottom of the pool? (n<sub>water</sub> = 4/3; sin 37° = 0.6; sin 53° = 0.8)",
          "Auf dem Boden eines {h} m tiefen Zierbeckens steht ein senkrechter Pfahl; {a} m davon ragen über die Wasseroberfläche. Das Sonnenlicht trifft unter einem Einfallswinkel von 53° auf die Wasseroberfläche. Wie lang ist der Schatten des Pfahls auf dem Beckenboden, in m? (n<sub>Wasser</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8)")),
        steps: X((w) => [
          w("1. adım (havadaki kısım): direğin tepesini sıyıran ışın, suya direkten a·tan 53° = {a}·4/3 = {=a*4/3:2} m uzakta girer.", "Step 1 (part in air): the ray grazing the top of the pole enters the water a·tan 53° = {a}·4/3 = {=a*4/3:2} m from the pole.", "Schritt 1 (Teil in Luft): Der Strahl, der die Pfahlspitze streift, tritt a·tan 53° = {a}·4/3 = {=a*4/3:2} m vom Pfahl entfernt ins Wasser."),
          w("2. adım (kırılma): 1·sin 53° = (4/3)·sin r → sin r = 0,6 → r = 37°. Su içinde ışın yatayda h·tan 37° = {h}·3/4 = {=h*3/4:2} m daha ilerler.", "Step 2 (refraction): 1·sin 53° = (4/3)·sin r → sin r = 0.6 → r = 37°. In the water the ray advances another h·tan 37° = {h}·3/4 = {=h*3/4:2} m horizontally.", "Schritt 2 (Brechung): 1·sin 53° = (4/3)·sin r → sin r = 0,6 → r = 37°. Im Wasser kommt der Strahl waagerecht weitere h·tan 37° = {h}·3/4 = {=h*3/4:2} m voran."),
          w("Gölge = {=a*4/3:2} + {=h*3/4:2} = {=a*4/3+h*3/4:2} m.", "Shadow = {=a*4/3:2} + {=h*3/4:2} = {=a*4/3+h*3/4:2} m.", "Schatten = {=a*4/3:2} + {=h*3/4:2} = {=a*4/3+h*3/4:2} m.")]),
      },
      { // k2 ters: bilinmeyen sıvıda lekenin yerinden kırılma indisi
        vars: { s: { values: [1, 2, 3, 4, 5] }, x: "pick(s, 30, 33, 28, 16, 45)", h: "pick(s, 40, 56, 45, 30, 60)", c: "sqrt(x * x + h * h)" },
        where: [],
        answer: "0.8 * c / x", decimals: 2, unit: "",
        distractors: ["0.8 * h / x", "x / (0.8 * c)", "c / x", "0.8 * c / h"],
        figure: kkFig("indis"),
        text: X((w) => w("Saydam bir sıvının kırılma indisini ölçmek isteyen öğrenciler, kaptaki sıvının yüzeyine bir lazer ışınını 53° gelme açısıyla gönderiyor. Sıvının derinliği {h} cm'dir ve ışın kabın tabanında, yüzeye girdiği noktanın tam altındaki noktadan {x} cm uzakta bir leke oluşturuyor. Sıvının kırılma indisi kaçtır? (n<sub>hava</sub> = 1; sin 53° = 0,8)",
          "To measure the refractive index of a transparent liquid, students send a laser beam onto the liquid surface in a container at an angle of incidence of 53°. The liquid is {h} cm deep, and the beam makes a spot on the bottom {x} cm from the point directly below where it entered the surface. What is the refractive index of the liquid? (n<sub>air</sub> = 1; sin 53° = 0.8)",
          "Um die Brechzahl einer durchsichtigen Flüssigkeit zu messen, richten Schülerinnen und Schüler einen Laserstrahl unter einem Einfallswinkel von 53° auf die Flüssigkeitsoberfläche in einem Gefäß. Die Flüssigkeit ist {h} cm tief, und der Strahl erzeugt am Boden einen Fleck {x} cm von dem Punkt direkt unter der Eintrittsstelle. Welche Brechzahl hat die Flüssigkeit? (n<sub>Luft</sub> = 1; sin 53° = 0,8)")),
        steps: X((w) => [
          w("1. adım (geometri): sıvıdaki ışın yolu √(x² + h²) = √({=x*x} + {=h*h}) = {=c:0} cm; kırılma açısı için sin r = x / √(x² + h²) = {x}/{=c:0} = {=x/c:3}.", "Step 1 (geometry): path of the ray in the liquid √(x² + h²) = √({=x*x} + {=h*h}) = {=c:0} cm; for the angle of refraction sin r = x / √(x² + h²) = {x}/{=c:0} = {=x/c:3}.", "Schritt 1 (Geometrie): Weg des Strahls in der Flüssigkeit √(x² + h²) = √({=x*x} + {=h*h}) = {=c:0} cm; für den Brechungswinkel sin r = x / √(x² + h²) = {x}/{=c:0} = {=x/c:3}."),
          w("2. adım (Snell): 1·sin 53° = n·sin r → n = 0,8 / {=x/c:3} = {=0.8*c/x:2}.", "Step 2 (Snell): 1·sin 53° = n·sin r → n = 0.8 / {=x/c:3} = {=0.8*c/x:2}.", "Schritt 2 (Snellius): 1·sin 53° = n·sin r → n = 0,8 / {=x/c:3} = {=0.8*c/x:2}.")]),
      },
      { // k3 ters: kapalı havuzda su altı lambası, tavandaki ışık noktasından lambanın derinliği
        vars: { d: { values: [1.2, 1.6, 2, 2.4] }, H: { values: [1.5, 2.4, 3] }, L: "0.75 * d + 4 * H / 3" },
        where: [],
        answer: "(L - 4 * H / 3) * 4 / 3", decimals: 2, unit: "m",
        distractors: ["(L - 3 * H / 4) * 4 / 3", "(L - 4 * H / 3) * 3 / 4", "L * 3 / 4", "(L - H) * 4 / 3"],
        figure: kkFig("lamba"),
        text: X((w) => w("Kapalı bir yüzme havuzunda su yüzeyinin {H} m yukarısında yatay bir tavan vardır. Havuzdaki noktasal bir lambadan çıkan bir ışın su yüzeyine 37° gelme açısıyla ulaşıp havaya geçiyor ve tavanda, lambanın tam üstündeki noktadan {L} m uzakta aydınlık bir nokta oluşturuyor. Lamba su yüzeyinden kaç m derindedir? (n<sub>su</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8)",
          "In an indoor swimming pool there is a horizontal ceiling {H} m above the water surface. A ray from a point lamp in the pool reaches the water surface at an angle of incidence of 37°, passes into the air and makes a bright spot on the ceiling {L} m from the point directly above the lamp. How deep below the water surface is the lamp, in m? (n<sub>water</sub> = 4/3; sin 37° = 0.6; sin 53° = 0.8)",
          "In einem Hallenbad befindet sich {H} m über der Wasseroberfläche eine waagerechte Decke. Ein Strahl einer punktförmigen Lampe im Becken trifft unter einem Einfallswinkel von 37° auf die Wasseroberfläche, tritt in die Luft aus und erzeugt an der Decke einen hellen Punkt {L} m von dem Punkt direkt über der Lampe. Wie tief unter der Wasseroberfläche liegt die Lampe, in m? (n<sub>Wasser</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8)")),
        steps: X((w) => [
          w("1. adım (kırılma, sudan havaya): (4/3)·sin 37° = 1·sin θ → sin θ = 0,8 → θ = 53°. Havada ışın yatayda H·tan 53° = {H}·4/3 = {=4*H/3:2} m ilerler.", "Step 1 (refraction, water to air): (4/3)·sin 37° = 1·sin θ → sin θ = 0.8 → θ = 53°. In the air the ray advances H·tan 53° = {H}·4/3 = {=4*H/3:2} m horizontally.", "Schritt 1 (Brechung, Wasser → Luft): (4/3)·sin 37° = 1·sin θ → sin θ = 0,8 → θ = 53°. In der Luft kommt der Strahl waagerecht H·tan 53° = {H}·4/3 = {=4*H/3:2} m voran."),
          w("2. adım (su içindeki kısım): suda yatay yol {L} − {=4*H/3:2} = {=L-4*H/3:2} m = d·tan 37° → d = {=L-4*H/3:2}·4/3 = {=(L-4*H/3)*4/3:2} m.", "Step 2 (part in the water): horizontal path in the water {L} − {=4*H/3:2} = {=L-4*H/3:2} m = d·tan 37° → d = {=L-4*H/3:2}·4/3 = {=(L-4*H/3)*4/3:2} m.", "Schritt 2 (Teil im Wasser): waagerechter Weg im Wasser {L} − {=4*H/3:2} = {=L-4*H/3:2} m = d·tan 37° → d = {=L-4*H/3:2}·4/3 = {=(L-4*H/3)*4/3:2} m.")]),
      },
      { // k4 boş havuzdaki duvar gölgesinden ışığın açısı, havuz dolunca yeni gölge
        vars: { D: { values: [2.4, 3, 3.6] }, h: { values: [0.6, 1.2, 1.8, 2.4] }, L0: "4 * D / 3" },
        where: ["h < D", "D != 2 * h"],
        answer: "(D - h) * 4 / 3 + h * 3 / 4", decimals: 2, unit: "m",
        distractors: ["L0", "(D - h) * 4 / 3", "L0 * 3 / 4", "(D - h) * 3 / 4 + h * 4 / 3"],
        figure: kkFig("havuz"),
        text: X((w) => w("Derinliği {D} m olan boş bir havuzun düşey kenar duvarı, Güneş ışınlarıyla havuz tabanında duvar dibinden başlayan {L0} m uzunluğunda bir gölge oluşturuyor. Havuza {h} m yüksekliğinde su dolduruluyor. Güneş ışınlarının doğrultusu değişmediğine göre duvarın havuz tabanındaki gölgesinin yeni boyu kaç m olur? (n<sub>su</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8)",
          "In sunlight, the vertical side wall of an empty pool {D} m deep casts a shadow {L0} m long on the bottom, starting at the foot of the wall. The pool is then filled with water to a height of {h} m. The direction of the sunlight does not change. What is the new length of the wall's shadow on the bottom of the pool, in m? (n<sub>water</sub> = 4/3; sin 37° = 0.6; sin 53° = 0.8)",
          "Im Sonnenlicht wirft die senkrechte Seitenwand eines leeren, {D} m tiefen Beckens am Boden einen am Wandfuß beginnenden Schatten von {L0} m Länge. Dann wird das Becken {h} m hoch mit Wasser gefüllt. Die Richtung des Sonnenlichts ändert sich nicht. Wie lang ist der Schatten der Wand am Beckenboden nun, in m? (n<sub>Wasser</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8)")),
        steps: X((w) => [
          w("1. adım (ışının açısı): boş havuzda tan i = {L0}/{D} = 4/3 → sin i = 0,8 → i = 53°. Suda: 1·sin 53° = (4/3)·sin r → sin r = 0,6 → r = 37°.", "Step 1 (angle of the light): in the empty pool tan i = {L0}/{D} = 4/3 → sin i = 0.8 → i = 53°. In water: 1·sin 53° = (4/3)·sin r → sin r = 0.6 → r = 37°.", "Schritt 1 (Winkel des Lichts): im leeren Becken tan i = {L0}/{D} = 4/3 → sin i = 0,8 → i = 53°. Im Wasser: 1·sin 53° = (4/3)·sin r → sin r = 0,6 → r = 37°."),
          w("2. adım (yeni gölge): havada ({D} − {h})·4/3 = {=(D-h)*4/3:2} m, suda {h}·3/4 = {=h*3/4:2} m → gölge = {=(D-h)*4/3+h*3/4:2} m (kısalır).", "Step 2 (new shadow): in air ({D} − {h})·4/3 = {=(D-h)*4/3:2} m, in water {h}·3/4 = {=h*3/4:2} m → shadow = {=(D-h)*4/3+h*3/4:2} m (shorter).", "Schritt 2 (neuer Schatten): in Luft ({D} − {h})·4/3 = {=(D-h)*4/3:2} m, im Wasser {h}·3/4 = {=h*3/4:2} m → Schatten = {=(D-h)*4/3+h*3/4:2} m (kürzer).")]),
      },
      { // k5 dipte düzlem ayna: girdiği ve çıktığı noktalar arası uzaklık
        vars: { h: { values: [8, 10, 12, 16, 20] } },
        where: [],
        answer: "1.5 * h", decimals: 1, unit: "cm",
        distractors: ["2 * h * 4 / 3", "0.75 * h", "2 * h", "h * 4 / 3"],
        figure: kkFig("ayna"),
        text: X((w) => w("Su derinliği {h} cm olan bir kabın tabanına yatay bir düzlem ayna konmuştur. Havadan gelen bir lazer ışını su yüzeyine P noktasında 53° gelme açısıyla giriyor, aynadan yansıyor ve su yüzeyinden Q noktasında çıkıyor. P ile Q arasındaki uzaklık kaç cm'dir? (n<sub>su</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8)",
          "A horizontal plane mirror lies on the bottom of a container with water {h} cm deep. A laser beam from the air enters the water surface at point P at an angle of incidence of 53°, reflects from the mirror and leaves the water surface at point Q. What is the distance between P and Q, in cm? (n<sub>water</sub> = 4/3; sin 37° = 0.6; sin 53° = 0.8)",
          "Auf dem Boden eines Gefäßes mit {h} cm tiefem Wasser liegt ein waagerechter ebener Spiegel. Ein Laserstrahl aus der Luft tritt im Punkt P unter einem Einfallswinkel von 53° ins Wasser, wird am Spiegel reflektiert und verlässt die Wasseroberfläche im Punkt Q. Wie groß ist der Abstand zwischen P und Q, in cm? (n<sub>Wasser</sub> = 4/3; sin 37° = 0,6; sin 53° = 0,8)")),
        steps: X((w) => [
          w("1. adım (kırılma): 1·sin 53° = (4/3)·sin r → sin r = 0,6 → r = 37°; tan 37° = 0,75.", "Step 1 (refraction): 1·sin 53° = (4/3)·sin r → sin r = 0.6 → r = 37°; tan 37° = 0.75.", "Schritt 1 (Brechung): 1·sin 53° = (4/3)·sin r → sin r = 0,6 → r = 37°; tan 37° = 0,75."),
          w("2. adım (yansıma, geometri): ışın aynaya inerken {h}·0,75 = {=0.75*h:1} cm, yansıyıp çıkarken yine {=0.75*h:1} cm yatay yol alır → PQ = 2·{=0.75*h:1} = {=1.5*h:1} cm.", "Step 2 (reflection, geometry): going down to the mirror the ray advances {h}·0.75 = {=0.75*h:1} cm horizontally, and the same {=0.75*h:1} cm coming back up → PQ = 2·{=0.75*h:1} = {=1.5*h:1} cm.", "Schritt 2 (Reflexion, Geometrie): auf dem Weg zum Spiegel legt der Strahl waagerecht {h}·0,75 = {=0.75*h:1} cm zurück, auf dem Rückweg ebenso {=0.75*h:1} cm → PQ = 2·{=0.75*h:1} = {=1.5*h:1} cm.")]),
      },
    ],
  });

  // ================= 5) optik-gorunur-derinlik (10 zor) =================
  // Görünür derinlik/yükseklik (dike yakın bakış): ortamdaki gerçek uzaklık t, görünür uzaklık t·n_gözlemci/n_ortam.
  // İki adım: katmanlar tek tek, ya da önce n bulunur sonra kullanılır (ters), ya da düzlem aynayla birleşir.
  const balik = (f, x, y) => f.path(`M${x - 15} ${y} A15 7 0 1 0 ${x + 15} ${y} A15 7 0 1 0 ${x - 15} ${y}`, "obj") + f.poly([[x + 14, y], [x + 24, y - 7], [x + 24, y + 7]], "obj") + f.circle(x - 8, y - 1, 1.6, "dot");
  const kus = (f, x, y) => f.path(`M${x - 13} ${y - 6} Q${x - 6} ${y - 12} ${x} ${y} Q${x + 6} ${y - 12} ${x + 13} ${y - 6}`, "ln");
  const goz = (f, x, y) => f.path(`M${x - 13} ${y} Q${x} ${y - 9} ${x + 13} ${y} Q${x} ${y + 9} ${x - 13} ${y}`, "obj") + f.circle(x, y, 3.2, "dot");
  const para = (f, x, y, cls) => f.rect(x - 11, y - 4, 22, 4, cls || "obj", 1.5);
  const gdFig = (kind) => (v, f) => {
    const s = f.svg(kind === "iki" ? 420 : 340, 200);
    if (kind === "kus") { // balık tam altta, kuş dalda
      const k = Math.min(85 / v.H, 70 / v.h), yw = 104, yk = yw - v.H * k, yf = yw + v.h * k, x = 170;
      s.add(f.rect(10, yw, 320, 92, "liq"), f.line(10, yw, 330, yw, "liq-edge"));
      s.add(f.line(x - 70, yk + 1, x + 40, yk + 1, "ln thick"), kus(f, x, yk), balik(f, x, yf), f.dashed(x, yk + 4, x, yf - 9));
      s.add(f.dimV(x + 70, yk, yw, "H = " + f.$("H") + " m", false), f.dimV(x - 44, yw, yf, "", true), f.text(x - 52, yf + 3, "h = " + f.$("h") + " m", { a: "end", cls: "mut", halo: true }));
      s.add(f.text(x - 54, yk + 13, f.t({ tr: "dal", en: "branch", de: "Ast" }), { cls: "mut", halo: true, size: 11 }));
    } else if (kind === "yag") { // yağ + su katmanları, dipte para, yukarıda göz
      const k = 140 / (v.hy + v.hs), yb = 184, ym = yb - v.hs * k, yt = ym - v.hy * k, x0 = 120, x1 = 290;
      s.add(f.rect(x0, ym, x1 - x0, yb - ym, "liq"), f.rect(x0, yt, x1 - x0, ym - yt, "liq2"), f.line(x0, ym, x1, ym, "thin"));
      s.add(f.polyline([[x0, yt - 12], [x0, yb], [x1, yb], [x1, yt - 12]], "ln"), para(f, 205, yb), goz(f, 205, 14), f.dashed(205, 22, 205, yb - 6));
      s.add(f.dimV(110, yt, ym, v.hy + " cm", true), f.dimV(110, ym, yb, v.hs + " cm", true));
      s.add(f.text(x1 + 6, (yt + ym) / 2, f.t({ tr: "yağ", en: "oil", de: "Öl" }), { a: "start", cls: "mut", halo: true, size: 11 }), f.text(x1 + 6, (ym + yb) / 2, f.t({ tr: "su", en: "water", de: "Wasser" }), { a: "start", cls: "mut", halo: true, size: 11 }));
    } else if (kind === "ayna") { // havuz dibinde ayna, yukarıdan bakan göz
      const k = 150 / (v.H + v.h), yt = 22, yw = yt + v.H * k, yb = yw + v.h * k, x0 = 110, x1 = 300, x = 205;
      s.add(f.rect(x0, yw, x1 - x0, yb - yw, "liq"), f.line(x0, yw, x1, yw, "liq-edge"), f.polyline([[x0, yw - 14], [x0, yb], [x1, yb], [x1, yw - 14]], "ln"), f.line(x0 + 2, yb - 1, x1 - 2, yb - 1, "mirror"));
      for (let xx = x0 + 10; xx < x1; xx += 12) s.add(f.line(xx, yb + 1, xx - 6, yb + 7, "thin"));
      s.add(goz(f, x, yt), f.dashed(x, yt + 8, x, yb - 4), f.dimV(100, yt, yw, "H = " + f.$("H") + " m", true), f.dimV(100, yw, yb, "h = " + f.$("h") + " m", true));
      s.add(f.text(x1 + 6, yb - 8, f.t({ tr: "ayna", en: "mirror", de: "Spiegel" }), { a: "start", cls: "mut", halo: true, size: 11 }));
    } else if (kind === "iki") { // 1. kap: para ve görünür yeri; 2. kap: yalnız para
      const k = 130 / Math.max(v.h1, v.h2), yb = 176, kap = (x0, w, h, et) => {
        const yt = yb - h * k;
        s.add(f.rect(x0, yt, w, yb - yt, "liq"), f.line(x0, yt, x0 + w, yt, "liq-edge"), f.polyline([[x0, yt - 14], [x0, yb], [x0 + w, yb], [x0 + w, yt - 14]], "ln"), para(f, x0 + w / 2, yb), f.text(x0 + w / 2, yb + 13, et, { cls: "b", halo: true }));
        return yt;
      };
      const y1 = kap(100, 90, v.h1, "1"), y2 = kap(340, 70, v.h2, "2"), yg = y1 + v.g1 * k;
      s.add(para(f, 145, yg + 2, "ghost"), f.dimV(90, y1, yb, "h₁ = " + v.h1 + " cm", true), f.dimV(198, y1, yg, v.g1 + " cm", false), f.dimV(330, y2, yb, "h₂ = " + v.h2 + " cm", true));
    } else { // cam küp: iki yandan bakış, görünür yerler
      const k = 180 / v.L, x0 = 80, x1 = x0 + v.L * k, yc = 96, hh = 66, xa = x0 + v.ap * k, xb = x1 - v.bp * k;
      s.add(f.rect(x0, yc - hh, x1 - x0, 2 * hh, "liq3"), f.rect(x0, yc - hh, x1 - x0, 2 * hh, "ghost"), f.line(x0, yc - hh, x0, yc + hh, "ln"), f.line(x1, yc - hh, x1, yc + hh, "ln"));
      s.add(f.line(x0, yc - hh, x1, yc - hh, "ln"), f.line(x0, yc + hh, x1, yc + hh, "ln"), goz(f, x0 - 34, yc), goz(f, x1 + 34, yc), f.dashed(x0 - 20, yc, x1 + 20, yc));
      s.add(f.circle(xa, yc - 22, 4, "ghost"), f.circle(xb, yc + 22, 4, "ghost"), f.dashed(xa, yc - 18, xa, yc), f.dashed(xb, yc, xb, yc + 18));
      s.add(f.dimH(x0, xa, yc - 40, "", false), f.text(xa + 8, yc - 40, "a′ = " + f.$("ap") + " cm", { a: "start", cls: "mut", halo: true }), f.dimH(xb, x1, yc + 40, "", true), f.text(xb - 8, yc + 40, "b′ = " + f.$("bp") + " cm", { a: "end", cls: "mut", halo: true }), f.dimH(x0, x1, yc + hh + 12, "L = " + v.L + " cm", true));
    }
    return s;
  };
  QB.add({
    id: "fiz10-optik-gorunur-derinlik-iki-adim-zor", subject: "fizik", topic: "optik", grade: 10, level: 3,
    aile: "optik-gorunur-derinlik", outcome: "FİZ.11.3.6",
    unit: "cm",
    scenarios: [
      { // k1 balık kuşa bakıyor: görünür yükseklik + derinlik
        vars: { H: { values: [0.6, 0.9, 1.2, 1.5, 1.8] }, h: { values: [0.3, 0.45, 0.6] } },
        where: [],
        answer: "h + 4 * H / 3", decimals: 2, unit: "m",
        distractors: ["h + H", "h + 3 * H / 4", "4 * (h + H) / 3", "3 * h / 4 + H"],
        figure: gdFig("kus"),
        text: X((w) => w("Durgun bir göletin yüzeyinin {h} m altındaki bir balık, tam üstünde, su yüzeyinin {H} m yukarısındaki bir dalda duran kuşa düşey doğrultuda bakıyor. Balık kuşu kendisinden kaç m uzakta görür? (n<sub>su</sub> = 4/3, n<sub>hava</sub> = 1; bakış yüzeye dik)",
          "A fish {h} m below the surface of a calm pond looks vertically up at a bird sitting on a branch directly above it, {H} m above the water surface. How far from itself, in m, does the fish see the bird? (n<sub>water</sub> = 4/3, n<sub>air</sub> = 1; viewing perpendicular to the surface)",
          "Ein Fisch {h} m unter der Oberfläche eines ruhigen Teichs blickt senkrecht nach oben zu einem Vogel, der genau über ihm auf einem Ast {H} m über der Wasseroberfläche sitzt. In welcher Entfernung von sich, in m, sieht der Fisch den Vogel? (n<sub>Wasser</sub> = 4/3, n<sub>Luft</sub> = 1; Blick senkrecht zur Oberfläche)")),
        steps: X((w) => [
          w("1. adım (görünür yükseklik): sudan bakan göz için havadaki uzaklık n<sub>su</sub>/n<sub>hava</sub> katı görünür: H′ = (4/3)·{H} = {=4*H/3:2} m (kuş olduğundan yüksekte görünür).", "Step 1 (apparent height): for an eye in water, distances in air appear n<sub>water</sub>/n<sub>air</sub> times larger: H′ = (4/3)·{H} = {=4*H/3:2} m (the bird looks higher than it is).", "Schritt 1 (scheinbare Höhe): Für ein Auge im Wasser erscheinen Abstände in Luft n<sub>Wasser</sub>/n<sub>Luft</sub>-mal so groß: H′ = (4/3)·{H} = {=4*H/3:2} m (der Vogel erscheint höher)."),
          w("2. adım: balığın kendi uzaklığı suyun içindedir ve değişmez: d = h + H′ = {h} + {=4*H/3:2} = {=h+4*H/3:2} m.", "Step 2: the fish's own distance is inside the water and does not change: d = h + H′ = {h} + {=4*H/3:2} = {=h+4*H/3:2} m.", "Schritt 2: Der eigene Abstand des Fisches liegt im Wasser und ändert sich nicht: d = h + H′ = {h} + {=4*H/3:2} = {=h+4*H/3:2} m.")]),
      },
      { // k2 yağ + su katmanları altında para
        vars: { hy: { values: [3, 6, 9, 12] }, hs: { values: [8, 12, 16, 20] } },
        where: ["hy != hs"],
        answer: "hy / 1.5 + hs * 3 / 4", decimals: 1, unit: "cm",
        distractors: ["(hy + hs) * 3 / 4", "(hy + hs) / 1.5", "hy + hs * 3 / 4", "hy * 3 / 4 + hs / 1.5"],
        figure: gdFig("yag"),
        text: X((w) => w("Cam bir kabın dibinde bir para vardır. Kapta {hs} cm yüksekliğinde suyun üzerinde {hy} cm kalınlığında bir yağ tabakası bulunuyor. Kabın tam üstünden aşağıya dik bakan bir göz parayı sıvı yüzeyinden kaç cm derinde görür? (n<sub>su</sub> = 4/3, n<sub>yağ</sub> = 1,5, n<sub>hava</sub> = 1)",
          "A coin lies on the bottom of a glass container. The container holds water {hs} cm high with a layer of oil {hy} cm thick on top. How deep below the liquid surface, in cm, does an eye looking straight down from directly above see the coin? (n<sub>water</sub> = 4/3, n<sub>oil</sub> = 1.5, n<sub>air</sub> = 1)",
          "Auf dem Boden eines Glasgefäßes liegt eine Münze. Im Gefäß steht {hs} cm hoch Wasser, darauf eine {hy} cm dicke Ölschicht. In welcher Tiefe unter der Flüssigkeitsoberfläche, in cm, sieht ein Auge, das genau von oben senkrecht hineinblickt, die Münze? (n<sub>Wasser</sub> = 4/3, n<sub>Öl</sub> = 1,5, n<sub>Luft</sub> = 1)")),
        steps: X((w) => [
          w("1. adım (su katmanı): havadan bakışta su katmanı n<sub>hava</sub>/n<sub>su</sub> katı kalın görünür: {hs}·3/4 = {=hs*3/4:1} cm.", "Step 1 (water layer): seen from the air, the water layer looks n<sub>air</sub>/n<sub>water</sub> times as thick: {hs}·3/4 = {=hs*3/4:1} cm.", "Schritt 1 (Wasserschicht): Von der Luft aus erscheint die Wasserschicht n<sub>Luft</sub>/n<sub>Wasser</sub>-mal so dick: {hs}·3/4 = {=hs*3/4:1} cm."),
          w("2. adım (yağ katmanı): {hy}/1,5 = {=hy/1.5:1} cm. Görünür derinlikler toplanır: {=hy/1.5:1} + {=hs*3/4:1} = {=hy/1.5+hs*3/4:1} cm.", "Step 2 (oil layer): {hy}/1.5 = {=hy/1.5:1} cm. The apparent depths add up: {=hy/1.5:1} + {=hs*3/4:1} = {=hy/1.5+hs*3/4:1} cm.", "Schritt 2 (Ölschicht): {hy}/1,5 = {=hy/1.5:1} cm. Die scheinbaren Tiefen addieren sich: {=hy/1.5:1} + {=hs*3/4:1} = {=hy/1.5+hs*3/4:1} cm.")]),
      },
      { // k3 havuz dibinde ayna: kişi kendi gözünün görüntüsü
        vars: { H: { values: [0.3, 0.4, 0.5, 0.6] }, h: { values: [0.4, 0.6, 0.8, 1.2] } },
        where: [],
        answer: "2 * (H + 0.75 * h)", decimals: 2, unit: "m",
        distractors: ["2 * (H + h)", "H + 0.75 * h", "2 * H + 0.75 * h", "2 * (H + 4 * h / 3)"],
        figure: gdFig("ayna"),
        text: X((w) => w("Su derinliği {h} m olan bir süs havuzunun tabanına yatay bir düzlem ayna yerleştirilmiştir. Su yüzeyinin {H} m yukarısından aşağıya dik bakan bir kişi, aynada kendi gözünün görüntüsünü gözünden kaç m uzakta görür? (n<sub>su</sub> = 4/3, n<sub>hava</sub> = 1)",
          "A horizontal plane mirror lies on the bottom of an ornamental pool with water {h} m deep. A person looking straight down from {H} m above the water surface sees the image of their own eye in the mirror. How far from their eye, in m, does the image appear? (n<sub>water</sub> = 4/3, n<sub>air</sub> = 1)",
          "Auf dem Boden eines Zierbeckens mit {h} m tiefem Wasser liegt ein waagerechter ebener Spiegel. Eine Person blickt aus {H} m Höhe über der Wasseroberfläche senkrecht nach unten und sieht im Spiegel das Bild ihres eigenen Auges. In welcher Entfernung vom Auge, in m, erscheint das Bild? (n<sub>Wasser</sub> = 4/3, n<sub>Luft</sub> = 1)")),
        steps: X((w) => [
          w("1. adım (görünür derinlik): ayna yüzeyden h·3/4 = {h}·3/4 = {=0.75*h:2} m derinde görünür; gözün aynaya görünür uzaklığı {H} + {=0.75*h:2} = {=H+0.75*h:2} m.", "Step 1 (apparent depth): the mirror appears h·3/4 = {h}·3/4 = {=0.75*h:2} m below the surface; the apparent distance from the eye to the mirror is {H} + {=0.75*h:2} = {=H+0.75*h:2} m.", "Schritt 1 (scheinbare Tiefe): Der Spiegel erscheint h·3/4 = {h}·3/4 = {=0.75*h:2} m unter der Oberfläche; der scheinbare Abstand Auge–Spiegel beträgt {H} + {=0.75*h:2} = {=H+0.75*h:2} m."),
          w("2. adım (düzlem ayna): görüntü aynanın arkasında aynı uzaklıktadır → göz–görüntü uzaklığı 2·{=H+0.75*h:2} = {=2*(H+0.75*h):2} m.", "Step 2 (plane mirror): the image lies the same distance behind the mirror → eye-to-image distance 2·{=H+0.75*h:2} = {=2*(H+0.75*h):2} m.", "Schritt 2 (ebener Spiegel): Das Bild liegt gleich weit hinter dem Spiegel → Abstand Auge–Bild 2·{=H+0.75*h:2} = {=2*(H+0.75*h):2} m.")]),
      },
      { // k4 ters: 1. kaptan sıvının indisi, 2. kapta görünür derinlik
        vars: { s: { values: [1, 2, 3, 4] }, h1: "pick(s, 21, 24, 30, 32)", g1: "pick(s, 15, 18, 20, 20)", h2: { values: [12, 15, 18] } },
        where: ["h2 > h1 - g1", nh("h2 * g1 / h1", 1)],
        answer: "h2 * g1 / h1", decimals: 1, unit: "cm",
        distractors: ["h2 * h1 / g1", "h2 - (h1 - g1)", "g1", "h2 * (h1 - g1) / h1"],
        figure: gdFig("iki"),
        text: X((w) => w("1 numaralı kaba {h1} cm yüksekliğinde saydam bir sıvı konmuştur; kabın dibindeki para yukarıdan dik bakıldığında sıvı yüzeyinden {g1} cm derinde görünüyor. Aynı sıvıdan, dibinde başka bir para bulunan 2 numaralı kaba {h2} cm yüksekliğinde konuyor. 2 numaralı kaptaki para yukarıdan dik bakıldığında sıvı yüzeyinden kaç cm derinde görünür? (n<sub>hava</sub> = 1)",
          "Container 1 holds a transparent liquid {h1} cm high; seen straight from above, the coin on its bottom appears {g1} cm below the liquid surface. The same liquid is poured {h2} cm high into container 2, which has another coin on its bottom. Seen straight from above, how deep below the liquid surface, in cm, does the coin in container 2 appear? (n<sub>air</sub> = 1)",
          "Gefäß 1 enthält eine durchsichtige Flüssigkeit, {h1} cm hoch; senkrecht von oben gesehen erscheint die Münze auf seinem Boden {g1} cm unter der Flüssigkeitsoberfläche. Dieselbe Flüssigkeit wird {h2} cm hoch in Gefäß 2 gefüllt, auf dessen Boden eine andere Münze liegt. Wie tief unter der Flüssigkeitsoberfläche, in cm, erscheint die Münze in Gefäß 2 senkrecht von oben gesehen? (n<sub>Luft</sub> = 1)")),
        steps: X((w) => [
          w("1. adım (indis): görünür derinlik = gerçek derinlik / n → n = {h1}/{g1} = {=h1/g1:3}.", "Step 1 (index): apparent depth = real depth / n → n = {h1}/{g1} = {=h1/g1:3}.", "Schritt 1 (Brechzahl): scheinbare Tiefe = wahre Tiefe / n → n = {h1}/{g1} = {=h1/g1:3}."),
          w("2. adım: 2 numaralı kapta görünür derinlik = {h2}/n = {h2}·{g1}/{h1} = {=h2*g1/h1:1} cm.", "Step 2: apparent depth in container 2 = {h2}/n = {h2}·{g1}/{h1} = {=h2*g1/h1:1} cm.", "Schritt 2: scheinbare Tiefe in Gefäß 2 = {h2}/n = {h2}·{g1}/{h1} = {=h2*g1/h1:1} cm.")]),
      },
      { // k5 cam küpte hava kabarcığı: iki yandan bakış → n, sonra gerçek konum
        vars: { n: { values: [1.5, 1.6] }, L: { values: [6, 8, 9, 12, 15] }, a: { values: [2, 3, 4, 5, 6] }, ap: "a / n", bp: "(L - a) / n" },
        where: ["a < L", "L != 2 * a", ex("a / n", 2), ex("(L - a) / n", 2)],
        answer: "L * ap / (ap + bp)", decimals: 1, unit: "cm",
        distractors: ["ap", "L - bp", "ap * (ap + bp) / L", "L * bp / (ap + bp)"],
        figure: gdFig("kup"),
        text: X((w) => w("Kenar uzunluğu {L} cm olan saydam bir cam küpün içinde küçük bir hava kabarcığı vardır. Küpün sol yüzüne dik bakan bir gözlemci kabarcığı bu yüzden {ap} cm içeride, karşı (sağ) yüzüne dik bakan bir gözlemci ise o yüzden {bp} cm içeride görüyor. Kabarcığın sol yüze gerçek uzaklığı kaç cm'dir? (n<sub>hava</sub> = 1)",
          "A transparent glass cube with edge length {L} cm contains a small air bubble. An observer looking perpendicularly into the left face sees the bubble {ap} cm inside that face, and an observer looking perpendicularly into the opposite (right) face sees it {bp} cm inside that face. What is the real distance of the bubble from the left face, in cm? (n<sub>air</sub> = 1)",
          "Ein durchsichtiger Glaswürfel mit {L} cm Kantenlänge enthält eine kleine Luftblase. Ein Beobachter, der senkrecht in die linke Fläche blickt, sieht die Blase {ap} cm hinter dieser Fläche, ein Beobachter, der senkrecht in die gegenüberliegende (rechte) Fläche blickt, {bp} cm hinter jener Fläche. Wie groß ist der wahre Abstand der Blase von der linken Fläche, in cm? (n<sub>Luft</sub> = 1)")),
        steps: X((w) => [
          w("1. adım (indis): a′ = a/n ve b′ = (L − a)/n → a′ + b′ = L/n → n = {L}/({ap} + {bp}) = {=L/(ap+bp):2}.", "Step 1 (index): a′ = a/n and b′ = (L − a)/n → a′ + b′ = L/n → n = {L}/({ap} + {bp}) = {=L/(ap+bp):2}.", "Schritt 1 (Brechzahl): a′ = a/n und b′ = (L − a)/n → a′ + b′ = L/n → n = {L}/({ap} + {bp}) = {=L/(ap+bp):2}."),
          w("2. adım (gerçek uzaklık): a = n·a′ = {=L/(ap+bp):2}·{ap} = {=L*ap/(ap+bp):1} cm.", "Step 2 (real distance): a = n·a′ = {=L/(ap+bp):2}·{ap} = {=L*ap/(ap+bp):1} cm.", "Schritt 2 (wahrer Abstand): a = n·a′ = {=L/(ap+bp):2}·{ap} = {=L*ap/(ap+bp):1} cm.")]),
      },
    ],
  });

  // ================= 6) optik-mercek-sistemi (10 zor) =================
  // İki adım: birinci elemanın görüntüsü ikinci elemanın cismidir (1/f = 1/d_c + 1/d_g; gerçek görüntü +, kalın kenarlı mercek f < 0).
  // Şekil ölçekli (ortak px/cm): cisim, mercekler (ince kenarlı: uçlar dışa, kalın kenarlı: uçlar içe), ayna, perde ve verilen uzaklıklar.
  // Bilinmeyen görüntünün yeri ve odaklar çizilmez (cevabı göstermemek için).
  const msFig = (el, dims) => (v, f) => {
    const s = f.svg(340, 212), Ay = 80, H = 46, E = el(v, f), span = Math.max(...E.map((e) => e.x)), k = 268 / span, X0 = 25, P = (c) => X0 + c * k;
    s.add(f.line(8, Ay, 332, Ay, "thin"), f.arrow(X0, Ay, X0, Ay - 26, "ln", 6));
    for (const e of E) {
      const x = P(e.x);
      if (e.t === "ince" || e.t === "kalin") s.add(mSembol(f, x, Ay, H, e.t === "ince"));
      else if (e.t === "ayna") {
        s.add(f.line(x, Ay - H, x, Ay + H, "mirror"));
        for (let y = Ay - H + 4; y <= Ay + H; y += 10) s.add(f.line(x + 1, y, x + 8, y - 7, "thin"));
      } else s.add(f.line(x, Ay - H - 4, x, Ay + H + 4, "screen"));
      s.add(f.text(x, Ay - H - 14, e.et, { cls: "b", halo: true }));
      if (e.fe) s.add(f.text(x, Ay + H + 22, e.fe, { cls: "mut", halo: true, size: 11 }));
    }
    dims(v).forEach(([a, b, et], i) => s.add(f.dimH(P(a), P(b), 164 + (i % 2) * 26, et, true)));
    return s;
  };
  const mSembol = (f, x, Ay, H, ince) => {
    const d = ince ? 1 : -1;
    let g = f.line(x, Ay - H, x, Ay + H, "ln thick");
    for (const sy of [-1, 1]) g += f.polyline([[x - 6, Ay + sy * (H - d * 8)], [x, Ay + sy * H], [x + 6, Ay + sy * (H - d * 8)]]);
    return g;
  };
  QB.add({
    id: "fiz10-optik-iki-mercek-sistemi-zor", subject: "fizik", topic: "optik", grade: 10, level: 3,
    aile: "optik-mercek-sistemi", outcome: "FİZ.11.3.10",
    unit: "cm",
    scenarios: [
      { // k1 iki ince kenarlı mercek
        vars: { f1: { values: [10, 12, 15, 20] }, u1: { values: [15, 18, 20, 24, 30, 36, 40, 60] }, f2: { values: [10, 12, 15, 20] }, d: { values: [40, 50, 60, 70, 80, 90, 100] },
          v1: "u1 * f1 / (u1 - f1)", u2: "d - v1", v2: "u2 * f2 / (u2 - f2)" },
        where: ["u1 > f1", ex("v1", 0), "u2 > f2 + 2", ex("v2", 0), "v2 <= 150", "u1 > f2 + 1", "abs(v2 - v1) > 0.5", "abs(v2 - u2) > 0.5", "abs(v2 - u1 * f2 / (u1 - f2)) > 0.5"],
        answer: "v2", decimals: 0, unit: "cm",
        distractors: ["v1", "u2", "u1 * f2 / (u1 - f2)", "u2 * f2 / (u2 + f2)"],
        figure: msFig((v) => [{ x: v.u1, t: "ince", et: "L₁", fe: "f₁ = " + v.f1 + " cm" }, { x: v.u1 + v.d, t: "ince", et: "L₂", fe: "f₂ = " + v.f2 + " cm" }], (v) => [[0, v.u1, v.u1 + " cm"], [v.u1, v.u1 + v.d, "d = " + v.d + " cm"]]),
        text: X((w) => w("Bir optik ray üzerinde odak uzaklığı {f1} cm olan ince kenarlı L<sub>1</sub> merceği ile odak uzaklığı {f2} cm olan ince kenarlı L<sub>2</sub> merceği, aralarında d = {d} cm olacak biçimde yerleştirilmiştir. Asal eksen üzerinde, L<sub>1</sub>'in solunda ve ondan {u1} cm uzakta bir cisim vardır. Sistemin oluşturduğu son görüntü L<sub>2</sub>'den kaç cm uzaktadır?",
          "On an optical bench, a converging lens L<sub>1</sub> with focal length {f1} cm and a converging lens L<sub>2</sub> with focal length {f2} cm are placed d = {d} cm apart. An object lies on the principal axis to the left of L<sub>1</sub>, {u1} cm from it. How far from L<sub>2</sub>, in cm, is the final image formed by the system?",
          "Auf einer optischen Bank stehen eine Sammellinse L<sub>1</sub> mit {f1} cm Brennweite und eine Sammellinse L<sub>2</sub> mit {f2} cm Brennweite im Abstand d = {d} cm. Ein Gegenstand steht auf der optischen Achse links von L<sub>1</sub>, {u1} cm von ihr entfernt. Wie weit von L<sub>2</sub>, in cm, entsteht das endgültige Bild des Systems?")),
        steps: X((w) => [
          w("1. adım (L<sub>1</sub>): 1/{f1} = 1/{u1} + 1/d<sub>g1</sub> → d<sub>g1</sub> = {v1} cm; gerçek görüntü L<sub>1</sub>'in sağında, L<sub>2</sub>'nin önündedir.", "Step 1 (L<sub>1</sub>): 1/{f1} = 1/{u1} + 1/d<sub>i1</sub> → d<sub>i1</sub> = {v1} cm; a real image to the right of L<sub>1</sub>, in front of L<sub>2</sub>.", "Schritt 1 (L<sub>1</sub>): 1/{f1} = 1/{u1} + 1/b<sub>1</sub> → b<sub>1</sub> = {v1} cm; reelles Bild rechts von L<sub>1</sub>, vor L<sub>2</sub>."),
          w("2. adım (L<sub>2</sub>): bu görüntü L<sub>2</sub> için cisimdir: d<sub>c2</sub> = {d} − {v1} = {u2} cm → 1/{f2} = 1/{u2} + 1/d<sub>g2</sub> → d<sub>g2</sub> = {v2} cm.", "Step 2 (L<sub>2</sub>): this image is the object for L<sub>2</sub>: d<sub>o2</sub> = {d} − {v1} = {u2} cm → 1/{f2} = 1/{u2} + 1/d<sub>i2</sub> → d<sub>i2</sub> = {v2} cm.", "Schritt 2 (L<sub>2</sub>): Dieses Bild ist der Gegenstand für L<sub>2</sub>: g<sub>2</sub> = {d} − {v1} = {u2} cm → 1/{f2} = 1/{u2} + 1/b<sub>2</sub> → b<sub>2</sub> = {v2} cm.")]),
      },
      { // k2 kalın kenarlı + ince kenarlı mercek
        vars: { fa: { values: [10, 12, 15, 20, 30] }, u1: { values: [10, 12, 15, 20, 30, 60] }, f2: { values: [10, 12, 15, 20] }, d: { values: [5, 10, 15, 20, 25, 30] },
          vp: "u1 * fa / (u1 + fa)", u2: "d + vp", v2: "u2 * f2 / (u2 - f2)" },
        where: [ex("vp", 1), "u2 > f2 + 2", ex("v2", 1), "v2 <= 150", "d + u1 > f2 + 1", "abs(v2 - (d + u1) * f2 / (d + u1 - f2)) > 0.5", "abs(v2 - u2) > 0.5", "abs(v2 - vp) > 0.5"],
        answer: "v2", decimals: 1, unit: "cm",
        distractors: ["(d + u1) * f2 / (d + u1 - f2)", "u2", "vp", "u2 * f2 / (u2 + f2)"],
        figure: msFig((v) => [{ x: v.u1, t: "kalin", et: "L₁", fe: "|f₁| = " + v.fa + " cm" }, { x: v.u1 + v.d, t: "ince", et: "L₂", fe: "f₂ = " + v.f2 + " cm" }], (v) => [[0, v.u1, v.u1 + " cm"], [v.u1, v.u1 + v.d, "d = " + v.d + " cm"]]),
        text: X((w) => w("Odak uzaklığının büyüklüğü {fa} cm olan kalın kenarlı L<sub>1</sub> merceğinin d = {d} cm sağına, odak uzaklığı {f2} cm olan ince kenarlı L<sub>2</sub> merceği konmuştur. Asal eksen üzerinde, L<sub>1</sub>'in solunda ve ondan {u1} cm uzakta bir cisim vardır. Sistemin oluşturduğu son görüntü L<sub>2</sub>'den kaç cm uzaktadır?",
          "A converging lens L<sub>2</sub> with focal length {f2} cm is placed d = {d} cm to the right of a diverging lens L<sub>1</sub> whose focal length has magnitude {fa} cm. An object lies on the principal axis to the left of L<sub>1</sub>, {u1} cm from it. How far from L<sub>2</sub>, in cm, is the final image formed by the system?",
          "Eine Sammellinse L<sub>2</sub> mit {f2} cm Brennweite steht d = {d} cm rechts von einer Zerstreuungslinse L<sub>1</sub>, deren Brennweite den Betrag {fa} cm hat. Ein Gegenstand steht auf der optischen Achse links von L<sub>1</sub>, {u1} cm von ihr entfernt. Wie weit von L<sub>2</sub>, in cm, entsteht das endgültige Bild des Systems?")),
        steps: X((w) => [
          w("1. adım (L<sub>1</sub>, f = −{fa} cm): 1/(−{fa}) = 1/{u1} + 1/d<sub>g1</sub> → d<sub>g1</sub> = −{vp} cm; sanal görüntü L<sub>1</sub>'in solunda, ondan {vp} cm uzaktadır.", "Step 1 (L<sub>1</sub>, f = −{fa} cm): 1/(−{fa}) = 1/{u1} + 1/d<sub>i1</sub> → d<sub>i1</sub> = −{vp} cm; a virtual image to the left of L<sub>1</sub>, {vp} cm from it.", "Schritt 1 (L<sub>1</sub>, f = −{fa} cm): 1/(−{fa}) = 1/{u1} + 1/b<sub>1</sub> → b<sub>1</sub> = −{vp} cm; virtuelles Bild links von L<sub>1</sub>, {vp} cm von ihr entfernt."),
          w("2. adım (L<sub>2</sub>): cisim uzaklığı d<sub>c2</sub> = {d} + {vp} = {u2} cm → 1/{f2} = 1/{u2} + 1/d<sub>g2</sub> → d<sub>g2</sub> = {v2} cm.", "Step 2 (L<sub>2</sub>): object distance d<sub>o2</sub> = {d} + {vp} = {u2} cm → 1/{f2} = 1/{u2} + 1/d<sub>i2</sub> → d<sub>i2</sub> = {v2} cm.", "Schritt 2 (L<sub>2</sub>): Gegenstandsweite g<sub>2</sub> = {d} + {vp} = {u2} cm → 1/{f2} = 1/{u2} + 1/b<sub>2</sub> → b<sub>2</sub> = {v2} cm.")]),
      },
      { // k3 ince kenarlı mercek + arkasında düzlem ayna
        vars: { f: { values: [10, 12, 15, 20] }, u: { values: [15, 18, 20, 24, 30, 36, 40, 60] }, d: { values: [30, 40, 50, 60] },
          v1: "u * f / (u - f)", u3: "2 * d - v1", v3: "u3 * f / (u3 - f)" },
        where: ["u > f", ex("v1", 0), "v1 < d - 2", ex("v3", 1), "abs(v3 - v1) > 0.5", "abs(v3 - u) > 0.5"],
        answer: "v3", decimals: 1, unit: "cm",
        distractors: ["v1", "u3", "u", "(2 * d + v1) * f / (2 * d + v1 - f)"],
        figure: msFig((v) => [{ x: v.u, t: "ince", et: "L", fe: "f = " + v.f + " cm" }, { x: v.u + v.d, t: "ayna", et: "M" }], (v) => [[0, v.u, v.u + " cm"], [v.u, v.u + v.d, "d = " + v.d + " cm"]]),
        text: X((w) => w("Odak uzaklığı {f} cm olan ince kenarlı L merceğinin d = {d} cm sağına, asal eksene dik bir M düzlem aynası konmuştur. L'nin solunda, asal eksen üzerinde ve ondan {u} cm uzakta bir cisim vardır. Işık önce mercekten geçip aynadan yansıyor, sonra yeniden mercekten geçiyor. Bu son görüntü L'den kaç cm uzaktadır?",
          "A plane mirror M, perpendicular to the principal axis, is placed d = {d} cm to the right of a converging lens L with focal length {f} cm. An object lies on the principal axis to the left of L, {u} cm from it. The light passes through the lens, reflects from the mirror and passes through the lens again. How far from L, in cm, is this final image?",
          "Ein ebener Spiegel M steht senkrecht zur optischen Achse d = {d} cm rechts von einer Sammellinse L mit {f} cm Brennweite. Ein Gegenstand steht auf der optischen Achse links von L, {u} cm von ihr entfernt. Das Licht geht durch die Linse, wird am Spiegel reflektiert und geht erneut durch die Linse. Wie weit von L, in cm, entsteht dieses endgültige Bild?")),
        steps: X((w) => [
          w("1. adım (mercek): 1/{f} = 1/{u} + 1/d<sub>g1</sub> → d<sub>g1</sub> = {v1} cm; görüntü aynanın {=d-v1:0} cm önündedir.", "Step 1 (lens): 1/{f} = 1/{u} + 1/d<sub>i1</sub> → d<sub>i1</sub> = {v1} cm; the image is {=d-v1:0} cm in front of the mirror.", "Schritt 1 (Linse): 1/{f} = 1/{u} + 1/b<sub>1</sub> → b<sub>1</sub> = {v1} cm; das Bild liegt {=d-v1:0} cm vor dem Spiegel."),
          w("2. adım (ayna, sonra yine mercek): düzlem ayna bu görüntüyü {=d-v1:0} cm arkasında gösterir; geri dönen ışık için cisim uzaklığı {d} + {=d-v1:0} = {u3} cm → 1/{f} = 1/{u3} + 1/d<sub>g</sub> → d<sub>g</sub> = {v3} cm (cismin bulunduğu tarafta).", "Step 2 (mirror, then the lens again): the plane mirror forms an image {=d-v1:0} cm behind it; for the returning light the object distance is {d} + {=d-v1:0} = {u3} cm → 1/{f} = 1/{u3} + 1/d<sub>i</sub> → d<sub>i</sub> = {v3} cm (on the object's side).", "Schritt 2 (Spiegel, dann wieder die Linse): Der ebene Spiegel erzeugt ein Bild {=d-v1:0} cm hinter sich; für das zurücklaufende Licht ist die Gegenstandsweite {d} + {=d-v1:0} = {u3} cm → 1/{f} = 1/{u3} + 1/b → b = {v3} cm (auf der Seite des Gegenstands).")]),
      },
      { // k4 ters: perdedeki net görüntüden ikinci merceğin odak uzaklığı
        vars: { f1: { values: [10, 12, 15, 20] }, u1: { values: [15, 18, 20, 24, 30, 36, 40, 60] }, d: { values: [30, 40, 50, 60, 70, 80] }, sc: { values: [20, 24, 30, 36, 40, 45, 60] },
          v1: "u1 * f1 / (u1 - f1)", u2: "d - v1" },
        where: ["u1 > f1", ex("v1", 0), "u2 > 4", "sc > u2 + 1", ex("u2 * sc / (u2 + sc)", 1), "u2 * sc / (u2 + sc) >= 5",
          "abs(sc * d / (sc + d) - u2 * sc / (u2 + sc)) > 0.5", "abs(v1 * sc / (v1 + sc) - u2 * sc / (u2 + sc)) > 0.5", "abs(sc * u1 / (sc + u1) - u2 * sc / (u2 + sc)) > 0.5",
          "abs(sc * d / (sc + d) - v1 * sc / (v1 + sc)) > 0.5", "abs(sc * d / (sc + d) - sc * u1 / (sc + u1)) > 0.5", "abs(v1 * sc / (v1 + sc) - sc * u1 / (sc + u1)) > 0.5"],
        answer: "u2 * sc / (u2 + sc)", decimals: 1, unit: "cm",
        distractors: ["sc * d / (sc + d)", "v1 * sc / (v1 + sc)", "u2 * sc / (sc - u2)", "sc * u1 / (sc + u1)"],
        figure: msFig((v, f) => [{ x: v.u1, t: "ince", et: "L₁", fe: "f₁ = " + v.f1 + " cm" }, { x: v.u1 + v.d, t: "ince", et: "L₂", fe: "f₂ = ?" }, { x: v.u1 + v.d + v.sc, t: "perde", et: f.t({ tr: "perde", en: "screen", de: "Schirm" }) }], (v) => [[0, v.u1, v.u1 + " cm"], [v.u1, v.u1 + v.d, "d = " + v.d + " cm"], [v.u1 + v.d, v.u1 + v.d + v.sc, v.sc + " cm"]]),
        text: X((w) => w("Odak uzaklığı {f1} cm olan ince kenarlı L<sub>1</sub> merceğinin d = {d} cm sağında ince kenarlı L<sub>2</sub> merceği, L<sub>2</sub>'nin de {sc} cm sağında bir perde vardır. L<sub>1</sub>'in solunda, asal eksen üzerinde ve ondan {u1} cm uzaktaki cismin son görüntüsü perdede net oluşuyor. L<sub>2</sub>'nin odak uzaklığı kaç cm'dir?",
          "A converging lens L<sub>2</sub> stands d = {d} cm to the right of a converging lens L<sub>1</sub> with focal length {f1} cm, and a screen stands {sc} cm to the right of L<sub>2</sub>. An object on the principal axis, {u1} cm to the left of L<sub>1</sub>, forms its final image sharply on the screen. What is the focal length of L<sub>2</sub>, in cm?",
          "Eine Sammellinse L<sub>2</sub> steht d = {d} cm rechts von einer Sammellinse L<sub>1</sub> mit {f1} cm Brennweite, und {sc} cm rechts von L<sub>2</sub> steht ein Schirm. Ein Gegenstand auf der optischen Achse, {u1} cm links von L<sub>1</sub>, bildet sich scharf auf dem Schirm ab. Wie groß ist die Brennweite von L<sub>2</sub>, in cm?")),
        steps: X((w) => [
          w("1. adım (L<sub>1</sub>): 1/{f1} = 1/{u1} + 1/d<sub>g1</sub> → d<sub>g1</sub> = {v1} cm; bu görüntü L<sub>2</sub>'den {d} − {v1} = {u2} cm önde, L<sub>2</sub>'nin cismidir.", "Step 1 (L<sub>1</sub>): 1/{f1} = 1/{u1} + 1/d<sub>i1</sub> → d<sub>i1</sub> = {v1} cm; this image is {d} − {v1} = {u2} cm in front of L<sub>2</sub> and is its object.", "Schritt 1 (L<sub>1</sub>): 1/{f1} = 1/{u1} + 1/b<sub>1</sub> → b<sub>1</sub> = {v1} cm; dieses Bild liegt {d} − {v1} = {u2} cm vor L<sub>2</sub> und ist ihr Gegenstand."),
          w("2. adım (L<sub>2</sub>): görüntü perdede, d<sub>g2</sub> = {sc} cm → 1/f<sub>2</sub> = 1/{u2} + 1/{sc} → f<sub>2</sub> = {=u2*sc/(u2+sc):1} cm.", "Step 2 (L<sub>2</sub>): the image is on the screen, d<sub>i2</sub> = {sc} cm → 1/f<sub>2</sub> = 1/{u2} + 1/{sc} → f<sub>2</sub> = {=u2*sc/(u2+sc):1} cm.", "Schritt 2 (L<sub>2</sub>): Das Bild liegt auf dem Schirm, b<sub>2</sub> = {sc} cm → 1/f<sub>2</sub> = 1/{u2} + 1/{sc} → f<sub>2</sub> = {=u2*sc/(u2+sc):1} cm.")]),
      },
      { // k5 bitişik iki mercek (diyoptri toplanır)
        vars: { D1: { values: [5, 8, 10, 12.5] }, p: { values: [2, 2.5, 4, 5] }, u: { values: [20, 25, 30, 40, 50, 60, 75, 100] }, F: "100 / (D1 - p)", v: "u * F / (u - F)" },
        where: ["D1 - p > 1", "u > F + 2", ex("v", 1), "v <= 200", "u * D1 > 100", "abs(100 * u / (D1 * u - 100) - v) > 0.5", "abs(F - v) > 0.5"],
        answer: "v", decimals: 1, unit: "cm",
        distractors: ["100 * u / ((D1 + p) * u - 100)", "F", "100 * u / (D1 * u - 100)", "100 * u / ((D1 - p) * u + 100)"],
        figure: (v, f) => {
          const s = f.svg(340, 200), Ay = 80, H = 46, k = 270 / (v.u + 10), X0 = 25, x = X0 + v.u * k;
          s.add(f.line(8, Ay, 332, Ay, "thin"), f.arrow(X0, Ay, X0, Ay - 26, "ln", 6));
          const Dt = f.t({ tr: " D", en: " D", de: " dpt" });
          s.add(mSembol(f, x - 7, Ay, H, true), mSembol(f, x + 7, Ay, H, false));
          s.add(f.text(x - 14, Ay - H - 14, "+" + f.n(v.D1) + Dt, { a: "end", cls: "b", halo: true }), f.text(x + 14, Ay - H - 14, "−" + f.n(v.p) + Dt, { a: "start", cls: "b", halo: true }));
          s.add(f.dimH(X0, x, 162, v.u + " cm", true));
          return s;
        },
        text: X((w) => w("Gücü +{D1} D olan ince kenarlı bir mercek ile gücü −{p} D olan kalın kenarlı bir mercek birbirine bitiştirilerek tek bir ince mercek gibi kullanılıyor. Asal eksen üzerinde, merceklerden {u} cm uzaktaki bir cismin görüntüsü merceklerden kaç cm uzakta oluşur?",
          "A converging lens of power +{D1} D and a diverging lens of power −{p} D are placed in contact and used as a single thin lens. An object lies on the principal axis {u} cm from the lenses. How far from the lenses, in cm, is its image formed?",
          "Eine Sammellinse der Brechkraft +{D1} dpt und eine Zerstreuungslinse der Brechkraft −{p} dpt liegen aneinander und wirken wie eine einzige dünne Linse. Ein Gegenstand steht auf der optischen Achse {u} cm von den Linsen entfernt. Wie weit von den Linsen, in cm, entsteht sein Bild?")),
        steps: X((w) => [
          w("1. adım (eşdeğer mercek): bitişik merceklerin güçleri toplanır: D = {D1} + (−{p}) = {=D1-p:1} D → f = 1/D = {=1/(D1-p):4} m = {=F:2} cm.", "Step 1 (equivalent lens): the powers of lenses in contact add: D = {D1} + (−{p}) = {=D1-p:1} D → f = 1/D = {=1/(D1-p):4} m = {=F:2} cm.", "Schritt 1 (Ersatzlinse): Die Brechkräfte aneinanderliegender Linsen addieren sich: D = {D1} + (−{p}) = {=D1-p:1} dpt → f = 1/D = {=1/(D1-p):4} m = {=F:2} cm."),
          w("2. adım (mercek denklemi): 1/f = 1/{u} + 1/d<sub>g</sub> → d<sub>g</sub> = {u}·f/({u} − f) = {=v:1} cm.", "Step 2 (lens equation): 1/f = 1/{u} + 1/d<sub>i</sub> → d<sub>i</sub> = {u}·f/({u} − f) = {=v:1} cm.", "Schritt 2 (Linsengleichung): 1/f = 1/{u} + 1/b → b = {u}·f/({u} − f) = {=v:1} cm.")]),
      },
    ],
  });
  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
