// FİZİK · enerji (açık uçlu ×2) — K14 parti 43 (#92), aile46. grade 11 (eski program hücresi); Maarif sınıfı _mufredat.js'te.
//   yazili-enerji-mekanik-korunum-pist : sürtünmesiz yolda/ipte/havada A → B; mekanik enerji, B'deki hız, çıkılabilecek en büyük yükseklik (Maarif 10, FİZ.10.2.4)
//   yazili-enerji-yay-surtunme-isi     : sıkışık yayın enerjisi, sürtünme kuvvetinin işi, B noktasındaki hız (Maarif 12, FİZ.12.2.4 / 12.2.5)
// Çizimler ölçeklidir (px/m). Cevaplar kodla hesaplanır; tools/solvers-aile46.js hareketi zaman adımlarıyla benzeterek bağımsız doğrular.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const D = Math.PI / 180;
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);

  // ================= 1) mekanik enerjinin korunumu (A → B) =================
  const EA = "0.5 * m * vA ^ 2 + 10 * m * hA", VB = "sqrt(vA ^ 2 + 20 * (hA - hB))", HM = "hA + vA ^ 2 / 20";
  // pist (kaykayYolu, profil ozel): pts metre [[x, h]], h = 0 yolun en alçak seviyesi (yb). A, B: x (m). o.n: "kaykay" | "kisi" | "cart"
  function pistFig(f, v, o) {
    const s = f.svg(340, 200), xs = o.pts.map((p) => p[0]), hs = o.pts.map((p) => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), hmx = Math.max(...hs), yb = 172;
    const k = Math.min(196 / (x1 - x0), 112 / hmx), X0 = 78, Xp = (x) => X0 + (x - x0) * k, Yp = (h) => yb - h * k;
    const q = { x0: Xp(x0), x1: Xp(x1), yb, profil: "ozel", pts: o.pts.map(([x, h]) => [Xp(x), Yp(h)]) };
    s.add(f.kaykayYolu(q));
    const ax = Xp(o.xA), ay = f.profilY(q, ax), bx = Xp(o.xB), by = f.profilY(q, bx);
    const sl = (f.profilY(q, ax + 3) - f.profilY(q, ax - 3)) / 6, n = Math.hypot(1, sl), t = [o.dir / n, (o.dir * sl) / n];
    // cisim
    if (o.n === "cart") s.add(f.nesne("cart", ax - 17, ay - 22, 34, 22, ""));
    else if (o.n === "kisi") s.add(f.kisi(ax, ay, 34, o.dir));
    else s.add(`<g transform="rotate(${(Math.atan(sl) / D).toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)})">${f.nesne("skate", ax - 20, ay - 24, 40, 24, "")}</g>`);
    // hız oku: yola paralel, cismin önünde ve yüzeyden uzakta (normal yönünde kaydırılmış)
    const nr = [sl / n, -1 / n], off = o.n === "kisi" ? 40 : 30;
    if (o.n === "cart") s.add(f.arrow(ax - 17, ay - 34, ax + 19, ay - 34, "ln", 8), f.text(ax + 1, ay - 47, nf(f, v.vA) + " m/s", { cls: "b", halo: true }), f.dot(ax, ay, 3), f.text(ax - 28, ay - 12, "A", { cls: "b", halo: true }));
    else {
      const sx = ax + t[0] * 14 + nr[0] * off, sy = ay + t[1] * 14 + nr[1] * off, ex = sx + t[0] * 34, ey = sy + t[1] * 34;
      s.add(f.arrow(sx, sy, ex, ey, "ln", 8), f.text(ex + 6, ey + 2, nf(f, v.vA) + " m/s", { a: "start", cls: "b", halo: true }), f.dot(ax, ay, 3), f.text(ax - 9, ay + 2, "A", { cls: "b", halo: true }));
    }
    s.add(f.dot(bx, by, 3), f.text(bx, by - 13, "B", { cls: "b", halo: true }));
    // yükseklik ölçüleri (h = 0: yolun en alçak seviyesi)
    s.add(f.text(X0 - 36, yb, "h = 0", { a: "end", cls: "mut", halo: true }));
    if (v.hA > 0) s.add(f.dimV(X0 - 22, ay, yb, nf(f, v.hA) + " m", true, true));
    else s.add(f.dashed(X0 - 32, yb, X0 - 4, yb));
    if (v.hB > 0) s.add(f.dashed(bx + 6, by, 318, by), f.dimV(312, by, yb, "", true, true), f.text(304, by - 10, nf(f, v.hB) + " m", { a: "end", cls: "mut", halo: true }));
    s.add(f.text(330, 14, "m = " + nf(f, v.m) + " kg", { a: "end", cls: "mut", halo: true }));
    return s;
  }
  // ip ucundaki sarkaç: A açısı hA'dan (cos α = 1 − hA/L), B en alt nokta (h = 0)
  function sarkacFig(f, v) {
    const s = f.svg(340, 200), k = 140 / v.L, px = 150, py = 18, a = Math.acos(1 - v.hA / v.L) / D;
    const bx = px + v.L * k * Math.sin(a * D), by = py + v.L * k * Math.cos(a * D), yl = py + v.L * k;
    s.add(f.sarkac({ px, py, L: v.L * k, aci: a, r: 9 }), f.uzaklik(px, py, bx, by, "", -16));
    s.add(f.text((px + bx) / 2 + Math.cos(a * D) * 30, (py + by) / 2 - Math.sin(a * D) * 30, "L = " + nf(f, v.L) + " m", { a: "start", cls: "mut", halo: true }));
    const t = [-Math.cos(a * D), Math.sin(a * D)];
    s.add(f.arrow(bx + t[0] * 12, by + t[1] * 12, bx + t[0] * 40, by + t[1] * 40, "ln", 8), f.text(bx + t[0] * 40 + 4, by + t[1] * 40 + 13, nf(f, v.vA) + " m/s", { a: "start", cls: "b", halo: true }));
    s.add(f.text(bx + 14, by - 12, "A", { cls: "b", halo: true }), f.dot(px, yl, 3), f.text(px - 12, yl - 9, "B", { cls: "b", halo: true }));
    s.add(f.dashed(bx + 12, by, bx + 40, by), f.dashed(px + 6, yl, bx + 40, yl), f.dimV(bx + 34, by, yl, nf(f, v.hA) + " m", false, true));
    s.add(f.text(px - 14, yl + 8, "h = 0", { a: "end", cls: "mut", halo: true }), f.text(330, 14, "m = " + nf(f, v.m) + " kg", { a: "end", cls: "mut", halo: true }));
    return s;
  }
  // balkondan düşey yukarı atılan top: A balkon hizası (hA), B yer (h = 0)
  function balkonFig(f, v) {
    const s = f.svg(340, 200), yb = 186, k = 112 / v.hA, yt = yb - v.hA * k, bx = 172;
    s.add(f.zemin("plain", 20, 320, yb), f.rect(70, yt, 70, v.hA * k, "obj"), f.rect(70, yt - 4, 96, 6, "obj"));
    for (let i = 1; i * 3 < v.hA; i++) s.add(f.rect(86, yt + i * 3 * k - 12, 14, 18, "thin"), f.rect(112, yt + i * 3 * k - 12, 14, 18, "thin"));
    s.add(f.kisi(128, yt - 4, 30, 1), f.circle(bx, yt - 12, 5, "obj"));
    s.add(f.arrow(bx, yt - 20, bx, yt - 52, "ln", 8), f.text(bx + 8, yt - 40, nf(f, v.vA) + " m/s", { a: "start", cls: "b", halo: true }));
    s.add(f.text(bx + 12, yt + 2, "A", { cls: "b", halo: true }), f.dot(bx, yb, 3), f.text(bx + 12, yb - 9, "B", { cls: "b", halo: true }));
    s.add(f.dashed(bx + 8, yt - 12, 262, yt - 12), f.dimV(256, yt - 12, yb, nf(f, v.hA) + " m", false, true), f.text(312, yb - 10, "h = 0", { a: "end", cls: "mut", halo: true }));
    s.add(f.text(330, 14, "m = " + nf(f, v.m) + " kg", { a: "end", cls: "mut", halo: true }));
    return s;
  }
  // U rampa (parabol) ve kayak atlama profilleri (metre)
  const uPts = (H, W) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [(i * W) / 8, H * ((i - 4) / 4) ** 2]);
  QB.add({
    id: "yazili-enerji-mekanik-korunum-pist", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "aile46-enerji-korunum", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "J", answer: EA, decimals: 2,
        text: L3("A noktasında cismin, şekildeki h = 0 seviyesine göre mekanik enerjisini bulunuz. (g = 10 m/s²; sürtünme ve hava direnci önemsizdir.)", "Find the mechanical energy of the object at point A relative to the level h = 0 shown in the figure. (g = 10 m/s²; friction and air resistance are negligible.)", "Bestimme die mechanische Energie des Körpers im Punkt A bezogen auf das in der Abbildung gezeigte Niveau h = 0. (g = 10 m/s²; Reibung und Luftwiderstand sind vernachlässigbar.)"),
        partial: [{ points: 1, text: L3("E = E_k + E_p = ½·m·v² + m·g·h olarak yazar.", "Writes E = E_k + E_p = ½·m·v² + m·g·h.", "Schreibt E = E_kin + E_pot = ½·m·v² + m·g·h.") }],
        solution: L3("E<sub>A</sub> = ½·m·v<sub>A</sub>² + m·g·h<sub>A</sub> = ½·{m}·{vA}² + {m}·10·{hA} = {=0.5*m*vA^2:2} J + {=10*m*hA:2} J = {=" + EA + ":2} J", "E<sub>A</sub> = ½·m·v<sub>A</sub>² + m·g·h<sub>A</sub> = ½·{m}·{vA}² + {m}·10·{hA} = {=0.5*m*vA^2:2} J + {=10*m*hA:2} J = {=" + EA + ":2} J", "E<sub>A</sub> = ½·m·v<sub>A</sub>² + m·g·h<sub>A</sub> = ½·{m}·{vA}² + {m}·10·{hA} = {=0.5*m*vA^2:2} J + {=10*m*hA:2} J = {=" + EA + ":2} J") },
      { kind: "number", points: 3, unit: "m/s", answer: VB, decimals: 2,
        text: L3("Cismin B noktasından geçerken hızının büyüklüğünü bulunuz.", "Find the speed of the object as it passes point B.", "Bestimme den Betrag der Geschwindigkeit des Körpers im Punkt B."),
        partial: [{ points: 1, text: L3("Mekanik enerjinin korunduğunu yazar: E_A = E_B.", "States conservation of mechanical energy: E_A = E_B.", "Schreibt die Erhaltung der mechanischen Energie: E_A = E_B.") }, { points: 1, text: L3("½·m·v_B² = E_A − m·g·h_B denkleminden v_B'yi çözer.", "Solves v_B from ½·m·v_B² = E_A − m·g·h_B.", "Löst v_B aus ½·m·v_B² = E_A − m·g·h_B.") }],
        solution: L3("E<sub>A</sub> = E<sub>B</sub> → ½·m·v<sub>B</sub>² = {=" + EA + ":2} − {m}·10·{hB} = {=" + EA + "-10*m*hB:2} J → v<sub>B</sub> = √(2·{=" + EA + "-10*m*hB:2} / {m}) = {=" + VB + ":2} m/s", "E<sub>A</sub> = E<sub>B</sub> → ½·m·v<sub>B</sub>² = {=" + EA + ":2} − {m}·10·{hB} = {=" + EA + "-10*m*hB:2} J → v<sub>B</sub> = √(2·{=" + EA + "-10*m*hB:2} / {m}) = {=" + VB + ":2} m/s", "E<sub>A</sub> = E<sub>B</sub> → ½·m·v<sub>B</sub>² = {=" + EA + ":2} − {m}·10·{hB} = {=" + EA + "-10*m*hB:2} J → v<sub>B</sub> = √(2·{=" + EA + "-10*m*hB:2} / {m}) = {=" + VB + ":2} m/s") },
      { kind: "number", points: 2, unit: "m", answer: HM, decimals: 2,
        text: L3("Cismin h = 0 seviyesine göre çıkabileceği en büyük yükseklik kaç metredir? (Yolun ya da ipin buna izin verdiğini varsayınız; bu yükseklikte cismin hızı sıfırdır.)", "What is the greatest height above the level h = 0 that the object can reach? (Assume the track or string allows it; at this height the speed of the object is zero.)", "Welche größte Höhe über dem Niveau h = 0 kann der Körper erreichen? (Nimm an, dass Bahn bzw. Faden dies zulassen; in dieser Höhe ist die Geschwindigkeit des Körpers null.)"),
        partial: [{ points: 1, text: L3("En yüksek noktada tüm enerjinin potansiyel olduğunu yazar: E_A = m·g·h_max.", "States that at the highest point all the energy is potential: E_A = m·g·h_max.", "Schreibt, dass im höchsten Punkt die gesamte Energie potentiell ist: E_A = m·g·h_max.") }],
        solution: L3("m·g·h<sub>max</sub> = E<sub>A</sub> → h<sub>max</sub> = {=" + EA + ":2} / ({m}·10) = {hA} + {vA}²/20 = {=" + HM + ":2} m", "m·g·h<sub>max</sub> = E<sub>A</sub> → h<sub>max</sub> = {=" + EA + ":2} / ({m}·10) = {hA} + {vA}²/20 = {=" + HM + ":2} m", "m·g·h<sub>max</sub> = E<sub>A</sub> → h<sub>max</sub> = {=" + EA + ":2} / ({m}·10) = {hA} + {vA}²/20 = {=" + HM + ":2} m") },
      { kind: "text",
        text: L3("Cismin kütlesi iki katına çıkarılsaydı (A'daki hız ve yükseklik aynı kalmak koşuluyla) A'daki mekanik enerji ve B'deki hız nasıl değişirdi? Kendi sayılarınızla açıklayınız.", "If the mass of the object were doubled (with the same speed and height at A), how would the mechanical energy at A and the speed at B change? Explain with your own numbers.", "Wie würden sich die mechanische Energie in A und die Geschwindigkeit in B ändern, wenn die Masse des Körpers verdoppelt würde (bei gleicher Geschwindigkeit und Höhe in A)? Erkläre mit deinen eigenen Zahlen."),
        model: L3("Kinetik ve potansiyel enerjinin ikisi de kütleyle doğru orantılıdır; bu nedenle A'daki mekanik enerji iki katına, {=2*(" + EA + "):2} J'e çıkar. B'deki hız ise değişmez ({=" + VB + ":2} m/s), çünkü ½·m·v<sub>B</sub>² = ½·m·v<sub>A</sub>² + m·g·(h<sub>A</sub> − h<sub>B</sub>) denkleminin her teriminde m bulunur ve sadeleşir: v<sub>B</sub>² = v<sub>A</sub>² + 2·g·(h<sub>A</sub> − h<sub>B</sub>).", "Both kinetic and potential energy are proportional to the mass, so the mechanical energy at A doubles to {=2*(" + EA + "):2} J. The speed at B does not change ({=" + VB + ":2} m/s), because every term of ½·m·v<sub>B</sub>² = ½·m·v<sub>A</sub>² + m·g·(h<sub>A</sub> − h<sub>B</sub>) contains m, which cancels: v<sub>B</sub>² = v<sub>A</sub>² + 2·g·(h<sub>A</sub> − h<sub>B</sub>).", "Kinetische und potentielle Energie sind beide proportional zur Masse, daher verdoppelt sich die mechanische Energie in A auf {=2*(" + EA + "):2} J. Die Geschwindigkeit in B ändert sich nicht ({=" + VB + ":2} m/s), denn jeder Term von ½·m·v<sub>B</sub>² = ½·m·v<sub>A</sub>² + m·g·(h<sub>A</sub> − h<sub>B</sub>) enthält m, das sich kürzt: v<sub>B</sub>² = v<sub>A</sub>² + 2·g·(h<sub>A</sub> − h<sub>B</sub>)."),
        rubric: [
          { points: 1, text: L3("Enerjinin iki katına çıktığını sayısıyla belirtir.", "States with the number that the energy doubles.", "Nennt mit Zahl, dass sich die Energie verdoppelt.") },
          { points: 1, text: L3("B'deki hızın değişmediğini söyler.", "States that the speed at B does not change.", "Sagt, dass sich die Geschwindigkeit in B nicht ändert.") },
          { points: 1, text: L3("Kütlenin enerji denkleminde sadeleştiğini gösterir.", "Shows that the mass cancels in the energy equation.", "Zeigt, dass sich die Masse in der Energiegleichung kürzt.") },
        ] },
    ],
    scenarios: [
      { // k1 U rampa: A kenarda, B en alt nokta (iniş)
        vars: { m: { values: [50, 55, 60] }, vA: { values: [2, 3, 4] }, hA: { values: [3, 3.5] }, hB: 0 },
        figure: (v, f) => { const H = 4, xA = 4 - 4 * Math.sqrt(v.hA / H); return pistFig(f, v, { pts: uPts(H, 8), xA, xB: 4, dir: 1, n: "kaykay" }); },
        text: X((w) => w("Kütlesi {m} kg olan bir kaykaycı, U biçimli sürtünmesiz bir rampanın iç yüzeyinde, h = 0 seviyesinden {hA} m yükseklikteki A noktasından {vA} m/s hızla aşağı doğru geçiyor. B, rampanın en alt noktasıdır. Aşağıdaki soruları cevaplayınız.", "A skateboarder of mass {m} kg passes point A, {hA} m above the level h = 0, moving downward at {vA} m/s on the inside of a frictionless U-shaped ramp. B is the lowest point of the ramp. Answer the following questions.", "Ein Skateboarder der Masse {m} kg passiert in einer reibungsfreien U-Rampe den Punkt A, {hA} m über dem Niveau h = 0, mit {vA} m/s abwärts. B ist der tiefste Punkt der Rampe. Beantworte die folgenden Fragen."))
      },
      { // k2 lunapark treni: A zeminde (yalnız kinetik), B tepenin üstü (çıkış)
        vars: { m: { values: [400, 500, 600] }, vA: { values: [15, 16, 18] }, hA: 0, hB: { values: [7, 8, 9] } },
        where: ["vA ^ 2 - 20 * hB >= 25"],
        figure: (v, f) => pistFig(f, v, { pts: [[0, 0], [3, 0], [6, 0.25 * v.hB], [9, 0.8 * v.hB], [11, v.hB], [13, 0.8 * v.hB], [16, 0.2 * v.hB], [18, 0.03 * v.hB], [19, 0], [21, 0]], xA: 2, xB: 11, dir: 1, n: "cart" }),
        text: X((w) => w("Bir lunapark treninin {m} kg kütleli vagonu, rayın en alçak düz kesiminde (h = 0) A noktasından {vA} m/s hızla geçiyor ve sürtünmesiz ray üzerinde {hB} m yükseklikteki tepenin en üst noktası B'ye doğru tırmanıyor. Aşağıdaki soruları cevaplayınız.", "A roller-coaster car of mass {m} kg passes point A on the lowest flat section of the track (h = 0) at {vA} m/s and climbs the frictionless track towards point B, the top of a hill {hB} m high. Answer the following questions.", "Ein Achterbahnwagen der Masse {m} kg passiert den Punkt A auf dem tiefsten, ebenen Abschnitt der Schiene (h = 0) mit {vA} m/s und fährt auf der reibungsfreien Schiene zum Punkt B hinauf, dem höchsten Punkt eines {hB} m hohen Hügels. Beantworte die folgenden Fragen."))
      },
      { // k3 ip ucundaki sarkaç: A yan konum, B en alt nokta
        vars: { m: { values: [0.2, 0.3, 0.5] }, L: { values: [1.2, 1.5] }, vA: { values: [0.8, 1, 1.2] }, hA: { values: [0.15, 0.2, 0.25] }, hB: 0 },
        figure: (v, f) => sarkacFig(f, v),
        text: X((w) => w("Laboratuvarda {L} m uzunluğundaki hafif bir ipin ucuna bağlı {m} kg kütleli küçük bir küre salınıyor. Küre, en alt noktadan (B, h = 0) {hA} m yükseklikteki A konumundan B'ye doğru {vA} m/s hızla geçiyor. Aşağıdaki soruları cevaplayınız.", "In the laboratory a small sphere of mass {m} kg tied to the end of a light string {L} m long is swinging. The sphere passes position A, {hA} m above the lowest point (B, h = 0), moving towards B at {vA} m/s. Answer the following questions.", "Im Labor schwingt eine kleine Kugel der Masse {m} kg am Ende eines leichten, {L} m langen Fadens. Die Kugel passiert die Lage A, {hA} m über dem tiefsten Punkt (B, h = 0), mit {vA} m/s in Richtung B. Beantworte die folgenden Fragen."))
      },
      { // k4 balkondan düşey yukarı atış: A balkon, B yer (yol yok)
        vars: { m: { values: [0.4, 0.5, 0.6] }, vA: { values: [6, 8, 10] }, hA: { values: [8, 10, 12] }, hB: 0 },
        figure: (v, f) => balkonFig(f, v),
        text: X((w) => w("Bir öğrenci, yerden (h = 0) {hA} m yükseklikteki balkonun hizasında bulunan A noktasından {m} kg kütleli bir topu düşey doğrultuda yukarı {vA} m/s hızla atıyor. Top yükselip geri döner, balkonun yanından geçerek yerdeki B noktasına düşer. Aşağıdaki soruları cevaplayınız.", "A student throws a ball of mass {m} kg vertically upward at {vA} m/s from point A, level with a balcony {hA} m above the ground (h = 0). The ball rises, comes back down past the balcony and lands at point B on the ground. Answer the following questions.", "Eine Schülerin wirft vom Punkt A in Höhe eines Balkons, {hA} m über dem Boden (h = 0), einen Ball der Masse {m} kg mit {vA} m/s senkrecht nach oben. Der Ball steigt, fällt am Balkon vorbei zurück und landet im Punkt B auf dem Boden. Beantworte die folgenden Fragen."))
      },
      { // k5 kayakla atlama rampası: A başlangıç, B sıçrama ucu (h_B > 0, A'dan alçak)
        vars: { m: { values: [60, 70, 80] }, vA: { values: [2, 3] }, hA: { values: [25, 30] }, hB: { values: [5, 6] } },
        figure: (v, f) => pistFig(f, v, { pts: [[0, v.hA], [3, v.hA - 4], [9, v.hA * 0.45], [15, v.hB + 1], [19, v.hB], [20, v.hB - 0.6], [24, v.hB * 0.3], [30, 0], [34, 0]], xA: 0.8, xB: 19, dir: 1, n: "kisi" }),
        text: X((w) => w("Kütlesi {m} kg olan bir kayakçı, h = 0 seviyesinden {hA} m yükseklikteki A noktasından {vA} m/s hızla sürtünmesiz kabul edilen atlama rampasından aşağı kayıyor. Rampanın sıçrama ucu B, h = 0 seviyesinden {hB} m yüksektedir. Aşağıdaki soruları cevaplayınız.", "A skier of mass {m} kg starts down a ski-jump ramp, taken as frictionless, from point A, {hA} m above the level h = 0, at {vA} m/s. The take-off edge B of the ramp is {hB} m above the level h = 0. Answer the following questions.", "Ein Skispringer der Masse {m} kg fährt vom Punkt A, {hA} m über dem Niveau h = 0, mit {vA} m/s eine als reibungsfrei angenommene Sprungschanze hinab. Die Absprungkante B liegt {hB} m über dem Niveau h = 0. Beantworte die folgenden Fragen."))
      },
    ],
  });
})();
