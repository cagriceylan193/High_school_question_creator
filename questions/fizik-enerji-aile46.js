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

  // ================= 2) yayın enerjisi + sürtünme işi → B'deki hız =================
  const ES = "0.5 * k * (x / 100) ^ 2", KB = "(" + ES + " - wf - 10 * m * dh)", VB2 = "sqrt(2 * " + KB + " / m)";
  const lej = (f, s, satir, sol) => satir.forEach((t, i) => s.add(f.text(sol ? 10 : 330, 14 + i * 16, t, { a: sol ? "start" : "end", cls: "mut", halo: true })));
  // k1: yatay yay → pürüzlü şerit (L) → sürtünmesiz rampa (h); ölçek 200 px/m
  function labFig(f, v) {
    const s = f.svg(340, 190), P = 200, yz = 150, bw = 36, bh = 24, xD = 24 + 0.25 * P, xb = xD - (v.x / 100) * P;
    const p0 = xD + bw + 10, p1 = p0 + v.L * P, rx = p1 + 14, rL = (v.h * P) / Math.tan(30 * D);
    s.add(f.yayAtici({ xW: 24, yz, xb, bw, bh, tur: "wood", ad: "m", x2: rx, xDoga: xD, xEt: "x = " + nf(f, v.x) + " cm", purus: [p0, p1], purusEt: "μ = " + nf(f, v.mu), rampa: { x: rx, L: rL, aci: 30, et: nf(f, v.h) + " m" } }));
    s.add(f.dimH(p0, p1, yz - 34, "L = " + nf(f, v.L) + " m", false, true), f.dot(rx + rL, yz - v.h * P, 3), f.text(rx + rL - 10, yz - v.h * P - 12, "B", { cls: "b", halo: true }));
    lej(f, s, ["k = " + nf(f, v.k) + " N/m", "m = " + nf(f, v.m) + " kg"]);
    return s;
  }
  // k2: masa üstünde yay → pürüzlü şerit → masa kenarından düşüş (H); ölçek 120 px/m, yörünge gerçek hızdan
  function masaFig(f, v) {
    const s = f.svg(340, 200), P = 120, yz = 70, yf = yz + v.H * P, bw = 32, bh = 18, xD = 20 + 0.15 * P, xb = xD - (v.x / 100) * P;
    const p0 = xD + bw + 8, p1 = p0 + v.L * P, xe = p1 + 20;
    const ve = Math.sqrt(2 * (0.5 * v.k * (v.x / 100) ** 2 - v.mu * v.m * 10 * v.L) / v.m), T = Math.sqrt(v.H / 5), pts = [];
    for (let i = 0; i <= 24; i++) { const t = (T * i) / 24; pts.push([xe + ve * t * P, yz - 9 + 5 * t * t * P]); }
    s.add(f.yayAtici({ xW: 20, yz, xb, bw, bh, tur: "cart", ad: "", x2: xe, xDoga: xD, xEt: "x = " + nf(f, v.x) + " cm", purus: [p0, p1], purusEt: "μ = " + nf(f, v.mu) }));
    s.add(f.line(xe - 8, yz + 8, xe - 8, yf, "ln thick"), f.line(28, yz + 8, 28, yf, "ln thick"), f.ground(10, 330, yf));
    s.add(f.polyline(pts, "dash"), f.dot(pts[24][0], yf, 3), f.text(pts[24][0] + 10, yf - 10, "B", { cls: "b", halo: true }));
    s.add(f.dimH(p0, p1, yz - 40, "L = " + nf(f, v.L) + " m", false, true), f.dimV(44, yz + 8, yf, nf(f, v.H) + " m", false, true));
    lej(f, s, ["k = " + nf(f, v.k) + " N/m", "m = " + nf(f, v.m) + " kg"]);
    return s;
  }
  // k3 / k5: eğik düzlem; yay duvara dayalı, cisim eğim boyunca L yol alır. yon 1: yay altta, cisim yukarı; −1: yay üstte, cisim aşağı
  function egikFig(f, v, o) {
    const s = f.svg(340, 200), a = v.th * D, nat = o.nat, tot = 0.06 + nat + v.L + o.pay, P = o.Lpx / tot, yb = 182;
    const base = { x: 30, yb, L: o.Lpx * Math.cos(a), aci: v.th, yon: o.yon, aciEt: o.aciSol ? "" : nf(f, v.th) + "°" };
    s.add(f.egikDuzlem(base));
    if (o.aciSol) s.add(f.text(30 + o.Lpx * Math.cos(a) - 54, yb - 7, nf(f, v.th) + "°", { a: "end", cls: "mut" }));
    // yüzey noktası: d = duvardan eğim boyunca uzaklık (m); duvar yon 1'de alt uçta, −1'de üst uçta
    const S = (d) => { const fr = o.yon > 0 ? d * P / o.Lpx : 1 - d * P / o.Lpx; return f.egikNokta(base, fr); };
    const u = [Math.cos(a) * (o.yon > 0 ? 1 : -1), Math.sin(a) * (o.yon > 0 ? -1 : 1)], n = [-Math.sin(a) * (o.yon > 0 ? 1 : -1), -Math.cos(a)];
    const Q = (d, h) => { const p = S(d); return [p[0] + n[0] * h, p[1] + n[1] * h]; }, bw = o.bw, bh = o.bh;
    const d0 = 0.06, dr = d0 + nat - v.x / 100, dB = dr + v.L;
    const w0 = Q(d0, 0), w1 = Q(d0, bh + 10);
    s.add(f.line(w0[0], w0[1], w1[0], w1[1], "ln thick"));
    const y0 = Q(d0, bh / 2), y1 = Q(dr, bh / 2);
    s.add(f.yayCiz(y0[0], y0[1], y1[0], y1[1], 8, 6));
    const bl = [Q(dr, 0), Q(dr + bw / P, 0), Q(dr + bw / P, bh), Q(dr, bh)], bc = Q(dr + bw / (2 * P), bh / 2);
    s.add(f.poly(bl, "obj"), f.text(bc[0], bc[1], "m", { cls: "b" }));
    const nb = Q(d0 + nat, 0), nt = Q(d0 + nat, bh + 14);
    s.add(f.dashed(nb[0], nb[1], nt[0], nt[1]));
    const pB = S(dB), q0 = S(dr), lo = -1;
    s.add(f.uzaklik(q0[0], q0[1], pB[0], pB[1], "", lo * (bh + 28)), f.dot(pB[0], pB[1], 3));
    const m = Q((dr + dB) / 2, bh + 44), bt = [pB[0] + n[0] * 13 - u[0] * 12, pB[1] + n[1] * 13 - u[1] * 12];
    s.add(f.text(m[0], m[1], "L = " + nf(f, v.L) + " m", { cls: "mut", halo: true }), f.text(bt[0], bt[1], "B", { cls: "b", halo: true }));
    lej(f, s, ["k = " + nf(f, v.k) + " N/m", "x = " + nf(f, v.x) + " cm", "m = " + nf(f, v.m) + " kg", "μ = " + nf(f, v.mu)], o.yon > 0);
    return s;
  }
  // k4: düşey boru; yay altta, top boru ağzına (B) dek L yol alır; ölçek 250 px/m
  function boruFig(f, v) {
    const s = f.svg(340, 200), P = 250, yb = 186, nat = 0.15, r = 9, cx = 150, yt = yb - (nat - v.x / 100) * P, yc = yt - r, yB = yc - v.L * P;
    s.add(f.ground(90, 220, yb), f.line(cx - 13, yb, cx - 13, yB), f.line(cx + 13, yb, cx + 13, yB), f.yayCiz(cx, yb, cx, yt, 8, 7), f.circle(cx, yc, r, "obj"));
    s.add(f.dashed(cx - 26, yb - nat * P, cx + 13, yb - nat * P), f.dimV(cx - 30, yb - nat * P, yt, "x = " + nf(f, v.x) + " cm", true, true));
    s.add(f.dashed(cx + 13, yc, cx + 52, yc), f.dashed(cx + 13, yB, cx + 52, yB), f.dimV(cx + 46, yB, yc, "L = " + nf(f, v.L) + " m", false, true));
    s.add(f.dot(cx, yB, 3), f.text(cx - 22, yB + 2, "B", { cls: "b", halo: true }));
    lej(f, s, ["k = " + nf(f, v.k) + " N/m", "m = " + nf(f, v.m) + " kg", "f = " + nf(f, v.f) + " N"]);
    return s;
  }
  const WF = L3("{if:mode < 2|W<sub>s</sub> = μ·m·g·L = {mu}·{m}·10·{L} = {=wf:3} J|}{if:abs(mode - 3) == 1|W<sub>s</sub> = μ·m·g·cosθ·L = {mu}·{m}·10·cos {th}°·{L} = {=wf:3} J|}{if:mode == 3|W<sub>s</sub> = f·L = {f}·{L} = {=wf:3} J|}",
    "{if:mode < 2|W<sub>f</sub> = μ·m·g·L = {mu}·{m}·10·{L} = {=wf:3} J|}{if:abs(mode - 3) == 1|W<sub>f</sub> = μ·m·g·cosθ·L = {mu}·{m}·10·cos {th}°·{L} = {=wf:3} J|}{if:mode == 3|W<sub>f</sub> = f·L = {f}·{L} = {=wf:3} J|}",
    "{if:mode < 2|W<sub>R</sub> = μ·m·g·L = {mu}·{m}·10·{L} = {=wf:3} J|}{if:abs(mode - 3) == 1|W<sub>R</sub> = μ·m·g·cosθ·L = {mu}·{m}·10·cos {th}°·{L} = {=wf:3} J|}{if:mode == 3|W<sub>R</sub> = f·L = {f}·{L} = {=wf:3} J|}");
  const KBt = (W, yuk, alc) => "½·m·v<sub>B</sub>² = E<sub>y</sub> − " + W + " {if:dh < 0|+ m·g·{=-dh:2} ({=-dh:2} m " + alc + ")|− m·g·{=dh:2} ({=dh:2} m " + yuk + ")} = {=" + ES + ":2} − {=wf:3} {if:dh < 0|+ {=-10*m*dh:2}|− {=10*m*dh:2}} = {=" + KB + ":2} J → v<sub>B</sub> = √(2·{=" + KB + ":2} / {m}) = {=" + VB2 + ":2} m/s";
  QB.add({
    id: "yazili-enerji-yay-surtunme-isi", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "aile46-enerji-yay", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "J", answer: ES, decimals: 2,
        text: L3("Sıkışık yayda depolanan esneklik potansiyel enerjisini bulunuz. (g = 10 m/s²)", "Find the elastic potential energy stored in the compressed spring. (g = 10 m/s²)", "Bestimme die in der zusammengedrückten Feder gespeicherte Spannenergie. (g = 10 m/s²)"),
        partial: [{ points: 1, text: L3("E = ½·k·x² bağıntısını yazar ve x'i metreye çevirir.", "Writes E = ½·k·x² and converts x to metres.", "Schreibt E = ½·k·x² und rechnet x in Meter um.") }],
        solution: L3("E<sub>y</sub> = ½·k·x² = ½·{k}·({=x/100:2})² = {=" + ES + ":2} J", "E<sub>s</sub> = ½·k·x² = ½·{k}·({=x/100:2})² = {=" + ES + ":2} J", "E<sub>F</sub> = ½·k·x² = ½·{k}·({=x/100:2})² = {=" + ES + ":2} J") },
      { kind: "number", points: 2, unit: "J", answer: "wf", decimals: 3,
        text: L3("Cisim B noktasına gelinceye kadar sürtünme kuvvetinin yaptığı işin büyüklüğünü bulunuz.", "Find the magnitude of the work done by the friction force until the object reaches point B.", "Bestimme den Betrag der Arbeit der Reibungskraft, bis der Körper den Punkt B erreicht."),
        partial: [{ points: 1, text: L3("Sürtünme kuvvetini (yüzeye dik kuvvet × μ ya da verilen f) doğru yazar.", "Writes the friction force correctly (μ × normal force, or the given f).", "Schreibt die Reibungskraft richtig (μ × Normalkraft oder das gegebene f).") }],
        solution: WF },
      { kind: "number", points: 3, unit: "m/s", answer: VB2, decimals: 2,
        text: L3("Cismin B noktasındaki hızının büyüklüğünü bulunuz.", "Find the speed of the object at point B.", "Bestimme den Betrag der Geschwindigkeit des Körpers im Punkt B."),
        partial: [{ points: 1, text: L3("Enerji denklemini kurar: E_yay = ½·m·v_B² + m·g·Δh + W_sürtünme.", "Sets up the energy equation: E_spring = ½·m·v_B² + m·g·Δh + W_friction.", "Stellt die Energiegleichung auf: E_Feder = ½·m·v_B² + m·g·Δh + W_Reibung.") }, { points: 1, text: L3("Yükseklik değişiminin işaretini (çıkış/iniş) doğru alır.", "Uses the correct sign of the height change (up/down).", "Berücksichtigt das Vorzeichen der Höhenänderung (hinauf/hinab).") }],
        solution: L3(KBt("W<sub>s</sub>", "yükselme", "alçalma"), KBt("W<sub>f</sub>", "rise", "drop").replace("E<sub>y</sub>", "E<sub>s</sub>"), KBt("W<sub>R</sub>", "Anstieg", "Abstieg").replace("E<sub>y</sub>", "E<sub>F</sub>")) },
      { kind: "text",
        text: L3("Yay iki kat fazla sıkıştırılsaydı (2x) yayın enerjisi kaç katına çıkardı ve cismin B'deki kinetik enerjisi kaç joule olurdu? Sürtünme kuvvetinin işinin neden değişmediğini açıklayınız.", "If the spring were compressed twice as much (2x), by what factor would its energy increase and what would the kinetic energy of the object at B be in joules? Explain why the work of the friction force does not change.", "Um welchen Faktor nähme die Federenergie zu, wenn die Feder doppelt so stark (2x) zusammengedrückt würde, und wie groß wäre dann die kinetische Energie des Körpers in B in Joule? Erkläre, warum sich die Arbeit der Reibungskraft nicht ändert."),
        model: L3("Yayın enerjisi x² ile orantılıdır; x iki katına çıkınca enerji 4 katına, 4·{=" + ES + ":2} = {=4*" + ES + ":2} J'e çıkar. Sürtünme kuvveti (yüzeyin tepkisi ve μ ya da verilen f) ve alınan yol L değişmediğinden sürtünmenin işi yine {=wf:3} J'dür; yükseklik değişimi de aynıdır. Bu durumda B'deki kinetik enerji {=4*" + ES + ":2} − {=wf:3} {if:dh < 0|+ {=-10*m*dh:2}|− {=10*m*dh:2}} = {=4*" + ES + "-wf-10*m*dh:2} J olur (önceki {=" + KB + ":2} J'den büyük, ama 4 katı değil).",
          "The spring energy is proportional to x²; doubling x multiplies the energy by 4: 4·{=" + ES + ":2} = {=4*" + ES + ":2} J. The friction force (normal reaction and μ, or the given f) and the distance L are unchanged, so the work of friction is still {=wf:3} J; the height change is also the same. The kinetic energy at B is then {=4*" + ES + ":2} − {=wf:3} {if:dh < 0|+ {=-10*m*dh:2}|− {=10*m*dh:2}} = {=4*" + ES + "-wf-10*m*dh:2} J (larger than the previous {=" + KB + ":2} J, but not 4 times it).",
          "Die Federenergie ist proportional zu x²; bei doppeltem x vervierfacht sie sich: 4·{=" + ES + ":2} = {=4*" + ES + ":2} J. Reibungskraft (Normalkraft und μ bzw. das gegebene f) und Weg L bleiben gleich, also ist die Reibungsarbeit weiterhin {=wf:3} J; auch die Höhenänderung ist gleich. Die kinetische Energie in B beträgt dann {=4*" + ES + ":2} − {=wf:3} {if:dh < 0|+ {=-10*m*dh:2}|− {=10*m*dh:2}} = {=4*" + ES + "-wf-10*m*dh:2} J (größer als vorher {=" + KB + ":2} J, aber nicht das Vierfache)."),
        rubric: [
          { points: 1, text: L3("Yay enerjisinin 4 katına çıktığını sayısıyla yazar.", "States with the number that the spring energy becomes 4 times larger.", "Nennt mit Zahl, dass die Federenergie viermal so groß wird.") },
          { points: 1, text: L3("Sürtünme işinin kuvvet ve yol aynı kaldığı için değişmediğini açıklar.", "Explains that the work of friction is unchanged because force and distance are unchanged.", "Erklärt, dass die Reibungsarbeit gleich bleibt, weil Kraft und Weg gleich bleiben.") },
          { points: 1, text: L3("B'deki yeni kinetik enerjiyi doğru hesaplar.", "Computes the new kinetic energy at B correctly.", "Berechnet die neue kinetische Energie in B richtig.") },
        ] },
    ],
    scenarios: [
      { // k1 laboratuvar: yatay yay, pürüzlü şerit, sürtünmesiz rampa ile yükselme
        vars: { mode: 0, m: { values: [0.4, 0.5] }, k: { values: [400, 500, 600] }, x: { values: [12, 15] }, mu: { values: [0.2, 0.25] }, L: { values: [0.4, 0.5] }, h: { values: [0.1, 0.15] }, wf: "mu * m * 10 * L", dh: "h" },
        figure: (v, f) => labFig(f, v),
        text: X((w) => w("Laboratuvarda yay sabiti {k} N/m olan bir yay, {m} kg kütleli tahta blokla {x} cm sıkıştırılıp bırakılıyor. Blok yaydan ayrıldıktan sonra yatay zeminde L = {L} m uzunluğundaki zımparalı şeridi (sürtünme katsayısı {mu}) geçiyor, ardından sürtünmesiz bir rampadan çıkarak {h} m yükseklikteki B noktasına ulaşıyor. Zeminin geri kalanı sürtünmesizdir. Aşağıdaki soruları cevaplayınız.", "In the laboratory, a spring of spring constant {k} N/m is compressed by {x} cm with a wooden block of mass {m} kg and released. After leaving the spring, the block crosses a strip of sandpaper of length L = {L} m (coefficient of friction {mu}) on the horizontal floor, then climbs a frictionless ramp and reaches point B at a height of {h} m. The rest of the floor is frictionless. Answer the following questions.", "Im Labor wird eine Feder mit der Federkonstante {k} N/m von einem Holzklotz der Masse {m} kg um {x} cm zusammengedrückt und losgelassen. Nach dem Verlassen der Feder überquert der Klotz auf dem waagerechten Boden einen L = {L} m langen Schleifpapierstreifen (Reibungszahl {mu}), steigt dann eine reibungsfreie Rampe hinauf und erreicht den Punkt B in {h} m Höhe. Der übrige Boden ist reibungsfrei. Beantworte die folgenden Fragen."))
      },
      { // k2 oyuncak araba: masa üstü fırlatıcı, keçe şerit, masa kenarından yere düşüş
        vars: { mode: 1, m: { values: [0.1, 0.15] }, k: { values: [200, 250] }, x: { values: [5, 6] }, mu: { values: [0.1, 0.15] }, L: { values: [0.3, 0.4] }, H: { values: [0.75, 0.8] }, wf: "mu * m * 10 * L", dh: "-H" },
        figure: (v, f) => masaFig(f, v),
        text: X((w) => w("Bir oyuncak arabanın masa üstündeki fırlatıcısında yay sabiti {k} N/m olan yay, {m} kg kütleli arabayla {x} cm sıkıştırılıp bırakılıyor. Araba, masa üstündeki L = {L} m uzunluğundaki keçe şeridi (sürtünme katsayısı {mu}) geçip masanın kenarından çıkıyor ve {H} m aşağıdaki yerde B noktasına düşüyor. Masanın geri kalanı sürtünmesiz, hava direnci önemsizdir. Aşağıdaki soruları cevaplayınız.", "In a toy-car launcher on a table, a spring of spring constant {k} N/m is compressed by {x} cm with a car of mass {m} kg and released. The car crosses a felt strip of length L = {L} m on the table (coefficient of friction {mu}), leaves the edge of the table and lands at point B on the floor {H} m below. The rest of the table is frictionless and air resistance is negligible. Answer the following questions.", "In einem Spielzeugauto-Starter auf einem Tisch wird eine Feder mit der Federkonstante {k} N/m von einem Auto der Masse {m} kg um {x} cm zusammengedrückt und losgelassen. Das Auto überquert auf dem Tisch einen L = {L} m langen Filzstreifen (Reibungszahl {mu}), verlässt die Tischkante und landet {H} m tiefer im Punkt B auf dem Boden. Der übrige Tisch ist reibungsfrei, der Luftwiderstand vernachlässigbar. Beantworte die folgenden Fragen."))
      },
      { // k3 eğik düzlemde yukarı: koli, yay eğimin alt ucunda, sürtünme tüm yol boyunca
        vars: { mode: 2, m: { values: [2, 3] }, k: { values: [2000, 2500, 3000] }, x: { values: [10, 12] }, mu: { values: [0.1, 0.2] }, L: { values: [0.5, 0.6] }, th: 30, wf: "mu * m * 10 * cos(th) * L", dh: "L * sin(th)" },
        where: ["0.5 * k * (x / 100) ^ 2 - wf - 10 * m * dh >= 2"],
        figure: (v, f) => egikFig(f, v, { yon: 1, nat: 0.2, pay: 0.25, Lpx: 290, bw: 0.14 * 290 / 1.15, bh: 22 }),
        text: X((w) => w("Bir depoda eğim açısı {th}° olan eğik düzlemin alt ucuna yerleştirilmiş, yay sabiti {k} N/m olan bir yay, {m} kg kütleli bir koliyle {x} cm sıkıştırılıp bırakılıyor. Koli, bırakıldığı noktadan itibaren eğik düzlem boyunca yukarı doğru L = {L} m yol alarak B noktasına geliyor. Koli ile eğik düzlem arasındaki sürtünme katsayısı, yayın bulunduğu kesim dâhil her yerde μ = {mu} olarak alınacaktır. Aşağıdaki soruları cevaplayınız.", "In a warehouse, a spring of spring constant {k} N/m placed at the lower end of an inclined plane of angle {th}° is compressed by {x} cm with a parcel of mass {m} kg and released. From the release point the parcel travels L = {L} m up the incline to point B. The coefficient of friction between the parcel and the incline is {mu} (including the part where the spring is). Answer the following questions.", "In einem Lager wird eine Feder mit der Federkonstante {k} N/m am unteren Ende einer schiefen Ebene mit dem Neigungswinkel {th}° von einem Paket der Masse {m} kg um {x} cm zusammengedrückt und losgelassen. Vom Startpunkt aus legt das Paket auf der schiefen Ebene L = {L} m nach oben bis zum Punkt B zurück. Die Reibungszahl zwischen Paket und Ebene beträgt {mu} (auch im Bereich der Feder). Beantworte die folgenden Fragen."))
      },
      { // k4 düşey boru: top yukarı fırlatılır, sabit sürtünme kuvveti f
        vars: { mode: 3, m: { values: [0.05, 0.08] }, k: { values: [500, 600, 800] }, x: { values: [5, 6] }, f: { values: [0.1, 0.2] }, L: { values: [0.4, 0.5] }, wf: "f * L", dh: "L" },
        where: ["0.5 * k * (x / 100) ^ 2 - wf - 10 * m * dh >= 0.1"],
        figure: (v, f) => boruFig(f, v),
        text: X((w) => w("Düşey duran bir oyuncak top atıcısının borusunun dibindeki yay sabiti {k} N/m olan yay, {m} kg kütleli bir topla {x} cm sıkıştırılıp bırakılıyor. Top, bırakıldığı noktadan itibaren boru içinde L = {L} m yukarı çıkarak borunun ağzı B'ye ulaşıyor. Boru, top hareket ederken ona {f} N büyüklüğünde sabit bir sürtünme kuvveti uyguluyor. Aşağıdaki soruları cevaplayınız.", "At the bottom of the tube of a vertical toy ball launcher, a spring of spring constant {k} N/m is compressed by {x} cm with a ball of mass {m} kg and released. From the release point the ball rises L = {L} m inside the tube and reaches the mouth B of the tube. While the ball moves, the tube exerts a constant friction force of {f} N on it. Answer the following questions.", "Am Boden des Rohres eines senkrechten Spielzeug-Ballwerfers wird eine Feder mit der Federkonstante {k} N/m von einem Ball der Masse {m} kg um {x} cm zusammengedrückt und losgelassen. Vom Startpunkt aus steigt der Ball im Rohr L = {L} m hoch und erreicht die Rohröffnung B. Während der Bewegung übt das Rohr eine konstante Reibungskraft von {f} N auf den Ball aus. Beantworte die folgenden Fragen."))
      },
      { // k5 karlı yamaçta aşağı: kızak, yaylı başlangıç düzeneği eğimin üst ucunda
        vars: { mode: 4, m: { values: [30, 40] }, k: { values: [4000, 5000] }, x: { values: [20, 25] }, mu: { values: [0.05, 0.08] }, L: { values: [4, 5] }, th: { values: [15, 20] }, wf: "mu * m * 10 * cos(th) * L", dh: "-L * sin(th)" },
        figure: (v, f) => egikFig(f, v, { yon: -1, nat: 0.6, pay: 2, Lpx: 290, bw: 290 / 7.66, bh: 16, aciSol: true }),
        text: X((w) => w("Karlı bir yamacın üst ucundaki yaylı başlangıç düzeneğinde yay sabiti {k} N/m olan yay, çocuğuyla birlikte {m} kg kütleli bir kızakla {x} cm sıkıştırılıp bırakılıyor. Eğim açısı {th}° olan yamaçta kızak, bırakıldığı noktadan itibaren aşağı doğru L = {L} m yol alarak B noktasına geliyor. Kızak ile kar arasındaki sürtünme katsayısı, yayın bulunduğu kesim dâhil her yerde μ = {mu} olarak alınacaktır. Aşağıdaki soruları cevaplayınız.", "In a spring starting device at the top of a snowy slope, a spring of spring constant {k} N/m is compressed by {x} cm with a sled of mass {m} kg (including the child) and released. On the slope of angle {th}° the sled travels L = {L} m down from the release point to point B. The coefficient of friction between the sled and the snow is {mu} (including the part where the spring is). Answer the following questions.", "In einer Feder-Startvorrichtung am oberen Ende eines verschneiten Hangs wird eine Feder mit der Federkonstante {k} N/m von einem Schlitten der Masse {m} kg (samt Kind) um {x} cm zusammengedrückt und losgelassen. Auf dem Hang mit dem Neigungswinkel {th}° legt der Schlitten vom Startpunkt aus L = {L} m nach unten bis zum Punkt B zurück. Die Reibungszahl zwischen Schlitten und Schnee beträgt {mu} (auch im Bereich der Feder). Beantworte die folgenden Fragen."))
      },
    ],
  });
})();
