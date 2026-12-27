// MATEMATİK · 11. sınıf (Maarif MAT.11.3.1–11.3.2 trigonometrik fonksiyonlar ve birinci kuvvetten denklemler; MAT.11.3.7–11.3.8
// ters fonksiyon): kaydırılmış trigonometrik denklemler, trigonometrik fonksiyonların artan ve azalan olduğu aralıklar,
// grafik ve tablodan ters fonksiyon (şekilli). Kalıplar 11. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-11-trig-artan-ters.js kökleri ince açı taramasıyla, artan aralıkları
// ardışık değerleri karşılaştırarak, ters fonksiyonu f(x) = v denklemini tarayarak bulur.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };

  const sinG = (f, g, xa, xb, o) => grafik(f, [[g, xa, xb]], Object.assign({ x: [xa - (xb - xa) * 0.04, xb + (xb - xa) * 0.05] }, o));
  const ters = (f, m, n, x0) => grafik(f, [[(x) => m * x + n, -2, 8], [(x) => (x - n) / m, -2, 8], [(x) => x, -1, 8]], { x: [-1.5, 8.5], y: [-2, 9], nokta: [[x0, x0, "(" + x0 + ", " + x0 + ")"]], not: "y = x" });
  const donme = (f, v) => {
    const s = f.svg(310, 230), cx = 150, cy = 110, r = 80;
    s.add(f.circle(cx, cy, r, "thin"), f.dot(cx, cy, 3), f.line(cx, cy, cx + r * Math.cos(-0.6), cy + r * Math.sin(-0.6), "plot"), f.line(cx, cy, cx, 222, "thin"), f.line(40, 222, 270, 222, "thin"));
    s.add(f.line(cx - r - 20, cy - r / 2, cx + r + 20, cy - r / 2, "dash"), f.text(cx + r + 22, cy - r / 2 + 4, "H + r/2", { size: 11, a: "start" }), f.text(cx + 6, cy + 16, "H", { size: 11, a: "start" }), f.text(cx + 30, cy - 14, "r", { size: 12 }));
    return s;
  };

  const SEKIL = {
    "mat-11-trig-denklem-kaydirma": [
      (v, f) => sinG(f, (x) => Math.sin(((x - v.A) * Math.PI) / 180), 0, 360, { y: [-1.4, 1.5], yatay: [[0.5, "y = 1/2"]], not: "y = sin(x − " + v.A + "°)" }),
      (v, f) => donme(f, v),
      (v, f) => kutu(f, ["tan(x + " + v.A + "°) = 1", "0° ≤ x < 360°"], {}),
      (v, f) => sinG(f, (t) => v.Am * Math.sin((90 * t * Math.PI) / 180), 0, v.T, { y: [-v.Am * 1.3, v.Am * 1.4], not: L(f, "θ (derece) – t (s)", "θ (degrees) – t (s)", "θ (Grad) – t (s)") }),
      (v, f) => sinG(f, (x) => Math.sin((x * Math.PI) / 180), 0, 720, { y: [-1.4, 1.5], yatay: [[Math.sin((v.A * Math.PI) / 180), "y = sin " + v.A + "°"]], not: "y = sin x" }),
    ],
    "mat-11-trig-monotonluk": [
      (v, f) => sinG(f, (x) => v.a * Math.sin((v.b * x * Math.PI) / 180), 0, 360 / v.b, { y: [-v.a * 1.3, v.a * 1.4], not: "y = " + v.a + " · sin(" + v.b + "x)" }),
      (v, f) => sinG(f, (x) => Math.cos(((x - v.A) * Math.PI) / 180), 0, 360, { y: [-1.4, 1.5], not: "y = cos(x − " + v.A + "°)" }),
      (v, f) => sinG(f, (t) => 12 + v.Am * Math.sin((30 * (t - v.s) * Math.PI) / 180), 0, 12, { y: [0, 12 + v.Am + 2], not: L(f, "gün ışığı (saat) – t (ay)", "daylight (h) – t (month)", "Tageslicht (h) – t (Monat)") }),
      (v, f) => kutu(f, ["f(x) = tan x", "0° ≤ x ≤ " + 180 * v.N + "°"], {}),
      (v, f) => sinG(f, (x) => Math.sin((x * Math.PI) / 180), 0, 90 * v.n, { y: [-1.4, 1.5], not: "y = sin x,  0° ≤ x ≤ " + 90 * v.n + "°" }),
    ],
    "mat-11-ters-grafik": [
      (v, f) => grafik(f, [[(x) => v.m * x + v.b, -1, 4]], { x: [-1.5, 4.5], y: [Math.min(-1, v.b - v.m - 1), v.b + 4 * v.m + 2], nokta: [[0, v.b, "(0, " + v.b + ")"], [1, v.b + v.m, "(1, " + (v.b + v.m) + ")"]] }),
      (v, f) => tablo(f, [["x", 1, 2, 3, 4], ["f(x)", v.f1, v.f2, v.f3, v.f4]]),
      (v, f) => grafik(f, [[(x) => x * x + v.k, 0, v.u + 1]], { x: [-0.5, v.u + 1.5], y: [-1, (v.u + 1) ** 2 + v.k + 2], nokta: [[0, v.k, ""]], not: "f(x) = x² + " + v.k + ",  x ≥ 0" }),
      (v, f) => grafik(f, [[(x) => v.a / (x - v.p), v.p + 0.25, v.p + 2 * v.u + 2], [(x) => v.a / (x - v.p), v.p - 4, v.p - 0.25]], { x: [Math.min(-1, v.p - 4.5), v.p + 2 * v.u + 2.5], y: [-v.a * 1.2, v.a * 1.3], isaret: [[v.p, "x = " + v.p]] }),
      (v, f) => ters(f, v.m, v.n, v.x0),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Kaydırılmış trigonometrik denklemler ----------
  add({
    id: "mat-11-trig-denklem-kaydirma", topic: "mat-trigonometri", level: 2,
    ...K({ j: { min: 1, max: 6 }, A: "10 * j", x: "2 * A + 180", d1: "A + 30", d2: "A + 150", d3: "2 * A + 360", d4: "180" }, [],
      T("sin(x − {A}°) = 1/2 denkleminin [0°, 360°) aralığındaki köklerinin toplamı kaç derecedir? (Şekilde y = sin(x − {A}°) grafiği ve y = 1/2 doğrusu verilmiştir.)",
        "What is the sum, in degrees, of the roots of sin(x − {A}°) = 1/2 in [0°, 360°)? (The figure shows y = sin(x − {A}°) and the line y = 1/2.)",
        "Wie groß ist die Summe (in Grad) der Lösungen von sin(x − {A}°) = 1/2 in [0°, 360°)? (Die Abbildung zeigt y = sin(x − {A}°) und die Gerade y = 1/2.)"),
      S(["u = x − {A}° alınırsa sin u = 1/2 olur; u = 30° veya u = 150° (bir tur içinde).", "x = 30° + {A}° = {=A+30}° ve x = 150° + {A}° = {=A+150}°; ikisi de aralıktadır.", "Toplam {=A+30} + {=A+150} = {x}°."],
        ["Let u = x − {A}°; then sin u = 1/2, so u = 30° or u = 150° within one turn.", "x = 30° + {A}° = {=A+30}° and x = 150° + {A}° = {=A+150}°; both lie in the interval.", "Sum {=A+30} + {=A+150} = {x}°."],
        ["Mit u = x − {A}° gilt sin u = 1/2, also u = 30° oder u = 150° innerhalb einer Umdrehung.", "x = 30° + {A}° = {=A+30}° und x = 150° + {A}° = {=A+150}°; beide liegen im Intervall.", "Summe {=A+30} + {=A+150} = {x}°."]), { unit: "°" }),
    // Kurgular: kaydırılmış sinüs denkleminde kökler toplamı, türbin kanadında yükseklik denklemi, kaydırılmış tanjantta en büyük kök, sarkaçta denge geçişleri, sin x = sin A'nın iki turdaki en büyük kökü
    scenarios: [
      {},
      K({ n: { min: 2, max: 12 }, x: "2 * n", d1: "n", d2: "4 * n", d3: "2 * n + 1", d4: "2 * n - 1" }, [],
        T("Bir rüzgâr türbininin kanat ucunun yerden yüksekliği h(θ) = H + r · sin θ ile veriliyor (H: göbek yüksekliği, r: kanat boyu, θ: dönme açısı). Kanat {n} tam tur döndüğünde uç kaç kez tam olarak H + r/2 yüksekliğinden geçer (şekil)?",
          "The height of a wind turbine blade tip is h(θ) = H + r · sin θ (H: hub height, r: blade length, θ: turning angle). While the blade makes {n} full turns, how many times is the tip exactly at height H + r/2 (figure)?",
          "Die Höhe der Flügelspitze eines Windrads ist h(θ) = H + r · sin θ (H: Nabenhöhe, r: Flügellänge, θ: Drehwinkel). Wie oft ist die Spitze während {n} voller Umdrehungen genau in der Höhe H + r/2 (Abbildung)?"),
        S(["H + r · sin θ = H + r/2 ⇒ sin θ = 1/2.", "Her turda sin θ = 1/2 iki açıda sağlanır: 30° ve 150°.", "{n} turda 2 · {n} = {x} kez."],
          ["H + r · sin θ = H + r/2 ⇒ sin θ = 1/2.", "In each turn sin θ = 1/2 holds at two angles: 30° and 150°.", "In {n} turns: 2 · {n} = {x} times."],
          ["H + r · sin θ = H + r/2 ⇒ sin θ = 1/2.", "In jeder Umdrehung gilt sin θ = 1/2 bei zwei Winkeln: 30° und 150°.", "In {n} Umdrehungen: 2 · {n} = {x}-mal."])),
      K({ j: { min: 1, max: 4 }, A: "10 * j", x: "225 - A", d1: "45 - A", d2: "225 + A", d3: "270 - A", d4: "180 - A" }, [],
        T("x açısı 0° ≤ x &lt; 360° koşulunu ve tan(x + {A}°) = 1 eşitliğini sağlıyor (şekil). x en çok kaç derece olabilir?",
          "The angle x satisfies 0° ≤ x &lt; 360° and tan(x + {A}°) = 1 (figure). At most how many degrees can x be?",
          "Der Winkel x erfüllt 0° ≤ x &lt; 360° und tan(x + {A}°) = 1 (Abbildung). Wie viel Grad kann x höchstens betragen?"),
        S(["tan u = 1 ⇒ u = 45° + k · 180°.", "x = 45° − {A}° + k · 180°: k = 0 için {=45-A}°, k = 1 için {=225-A}°; k = 2 aralığı aşar.", "En büyük kök {x}°."],
          ["tan u = 1 ⇒ u = 45° + k · 180°.", "x = 45° − {A}° + k · 180°: k = 0 gives {=45-A}°, k = 1 gives {=225-A}°; k = 2 leaves the interval.", "Largest root {x}°."],
          ["tan u = 1 ⇒ u = 45° + k · 180°.", "x = 45° − {A}° + k · 180°: k = 0 ergibt {=45-A}°, k = 1 ergibt {=225-A}°; k = 2 liegt außerhalb.", "Größte Lösung {x}°."]), { unit: "°" }),
      K({ Am: { min: 5, max: 20 }, T: { min: 5, max: 21 }, x: "floor(T / 2)", d1: "T", d2: "floor(T / 4)", d3: "x + 1", d4: "2 * T" }, ["T != 2 * floor(T / 2) || T > 6"],
        T("Bir sarkacın denge konumundan sapma açısı t saniye sonra θ(t) = {Am} · sin(90t)° ile veriliyor (şekil). t = 0 anından sonraki ilk {T} saniye içinde (0 &lt; t ≤ {T}) sarkaç kaç kez denge konumundan (θ = 0) geçer?",
          "A pendulum's angle from rest after t seconds is θ(t) = {Am} · sin(90t)° (figure). In the first {T} seconds after t = 0 (0 &lt; t ≤ {T}), how many times does it pass the rest position (θ = 0)?",
          "Der Auslenkwinkel eines Pendels nach t Sekunden ist θ(t) = {Am} · sin(90t)° (Abbildung). Wie oft geht es in den ersten {T} Sekunden nach t = 0 (0 &lt; t ≤ {T}) durch die Ruhelage (θ = 0)?"),
        S(["θ = 0 ⇒ sin(90t)° = 0 ⇒ 90t = k · 180 ⇒ t = 2k.", "0 &lt; 2k ≤ {T} koşulunu sağlayan k değerleri 1, 2, …, {x}.", "Sarkaç {x} kez denge konumundan geçer."],
          ["θ = 0 ⇒ sin(90t)° = 0 ⇒ 90t = k · 180 ⇒ t = 2k.", "The values of k with 0 &lt; 2k ≤ {T} are 1, 2, …, {x}.", "It passes the rest position {x} times."],
          ["θ = 0 ⇒ sin(90t)° = 0 ⇒ 90t = k · 180 ⇒ t = 2k.", "Die k mit 0 &lt; 2k ≤ {T} sind 1, 2, …, {x}.", "Es geht {x}-mal durch die Ruhelage."])),
      K({ j: { min: 1, max: 8 }, A: "10 * j", x: "540 - A", d1: "360 + A", d2: "180 - A", d3: "720 - A", d4: "540 + A" }, [],
        T("Şekilde y = sin x grafiği iki tur boyunca ve y = sin {A}° doğrusu çizilmiştir. Bu doğrunun grafiği kestiği noktalardan en sağdakinin apsisi kaç derecedir (0° ≤ x &lt; 720°)?",
          "The figure shows y = sin x over two turns and the line y = sin {A}°. What is the x-coordinate, in degrees, of the rightmost point where the line meets the graph (0° ≤ x &lt; 720°)?",
          "Die Abbildung zeigt y = sin x über zwei Umdrehungen und die Gerade y = sin {A}°. Welche x-Koordinate (in Grad) hat der am weitesten rechts liegende Schnittpunkt der Geraden mit dem Graphen (0° ≤ x &lt; 720°)?"),
        S(["Bir turda çözümler x = {A}° ve x = 180° − {A}° = {=180-A}°.", "İkinci turda 360° eklenir: {=360+A}° ve {=540-A}°.", "En büyük kök {x}°."],
          ["Within one turn the solutions are x = {A}° and x = 180° − {A}° = {=180-A}°.", "In the second turn add 360°: {=360+A}° and {=540-A}°.", "Largest root {x}°."],
          ["Innerhalb einer Umdrehung: x = {A}° und x = 180° − {A}° = {=180-A}°.", "In der zweiten Umdrehung kommt 360° dazu: {=360+A}° und {=540-A}°.", "Größte Lösung {x}°."]), { unit: "°" }),
    ],
  });

  // ---------- 2) Trigonometrik fonksiyonlarda artan ve azalan aralıklar ----------
  add({
    id: "mat-11-trig-monotonluk", topic: "mat-trigonometri", level: 2,
    ...K({ a: { min: 1, max: 6 }, i: { min: 1, max: 5 }, b: "pick(i, 1, 2, 3, 5, 6)", x: "180 / b", d1: "360 / b", d2: "90 / b", d3: "270 / b", d4: "180 / b + 10" }, [],
      T("f(x) = {if:a == 1||{a} · }sin({if:b == 1||{b}}x) fonksiyonunun [0°, {=360/b}°] aralığındaki grafiği şekilde verilmiştir. f bu aralıkta toplam kaç derecelik bir bölümde azalandır?",
        "The graph of f(x) = {if:a == 1||{a} · }sin({if:b == 1||{b}}x) on [0°, {=360/b}°] is shown. Over how many degrees in total is f decreasing on this interval?",
        "Der Graph von f(x) = {if:a == 1||{a} · }sin({if:b == 1||{b}}x) auf [0°, {=360/b}°] ist abgebildet. Auf wie vielen Grad insgesamt ist f in diesem Intervall fallend?"),
      S(["sin u, u ∈ [90°, 270°] iken azalır; burada u = {b}x.", "{b}x ∈ [90°, 270°] ⇒ x ∈ [{=90/b}°, {=270/b}°]; pozitif katsayı bu durumu değiştirmez.", "Uzunluk {=270/b} − {=90/b} = {x}°."],
        ["sin u decreases for u ∈ [90°, 270°]; here u = {b}x.", "{b}x ∈ [90°, 270°] ⇒ x ∈ [{=90/b}°, {=270/b}°]; a positive factor does not change this.", "Length {=270/b} − {=90/b} = {x}°."],
        ["sin u fällt für u ∈ [90°, 270°]; hier ist u = {b}x.", "{b}x ∈ [90°, 270°] ⇒ x ∈ [{=90/b}°, {=270/b}°]; ein positiver Faktor ändert das nicht.", "Länge {=270/b} − {=90/b} = {x}°."]), { unit: "°" }),
    // Kurgular: azalan bölümün uzunluğu, azalandan artana geçtiği nokta, gün ışığı süresinin en uzun olduğu ay, tanjantın artan olduğu parça sayısı, sinüste artan bölümlerin toplam uzunluğu
    scenarios: [
      {},
      K({ j: { min: 1, max: 9 }, A: "10 * j", x: "A + 180", d1: "A", d2: "180 - A", d3: "A + 90", d4: "360 - A" }, ["j != 9"],
        T("f(x) = cos(x − {A}°) fonksiyonunun [0°, 360°) aralığındaki grafiği şekilde verilmiştir. f'nin bu aralıkta azalandan artana geçtiği x değeri kaç derecedir?",
          "The graph of f(x) = cos(x − {A}°) on [0°, 360°) is shown. At which x, in degrees, does f change from decreasing to increasing on this interval?",
          "Der Graph von f(x) = cos(x − {A}°) auf [0°, 360°) ist abgebildet. Bei welchem x (in Grad) wechselt f in diesem Intervall von fallend zu steigend?"),
        S(["cos u, u ∈ [0°, 180°] iken azalır, u ∈ [180°, 360°] iken artar.", "Geçiş u = 180°'de olur: x − {A}° = 180°.", "x = {x}° (bu noktada f en küçük değeri −1'i alır)."],
          ["cos u decreases for u ∈ [0°, 180°] and increases for u ∈ [180°, 360°].", "The change happens at u = 180°: x − {A}° = 180°.", "x = {x}° (f takes its minimum −1 there)."],
          ["cos u fällt für u ∈ [0°, 180°] und steigt für u ∈ [180°, 360°].", "Der Wechsel liegt bei u = 180°: x − {A}° = 180°.", "x = {x}° (dort nimmt f das Minimum −1 an)."]), { unit: "°" }),
      K({ Am: { min: 2, max: 5 }, s: { min: 1, max: 6 }, x: "s + 3", d1: "s", d2: "s + 6", d3: "12", d4: "s + 1" }, ["s != 9"],
        T("Bir kentte yılın t. ayının ortasındaki gün ışığı süresi G(t) = 12 + {Am} · sin(30(t − {s}))° saat ile modelleniyor (0 ≤ t &lt; 12, şekil). G fonksiyonunun artan olmaktan çıkıp azalmaya başladığı, yani gün ışığının en uzun olduğu t değeri kaçtır?",
          "In a city the daylight in the middle of month t is modelled by G(t) = 12 + {Am} · sin(30(t − {s}))° hours (0 ≤ t &lt; 12, figure). At which t does G stop increasing and start decreasing, that is, when is daylight longest?",
          "In einer Stadt wird das Tageslicht in der Mitte des Monats t durch G(t) = 12 + {Am} · sin(30(t − {s}))° Stunden modelliert (0 ≤ t &lt; 12, Abbildung). Bei welchem t hört G auf zu steigen und beginnt zu fallen, d. h. wann ist das Tageslicht am längsten?"),
        S(["sin u, u = 90°'de artandan azalana geçer.", "30(t − {s}) = 90 ⇒ t − {s} = 3.", "t = {x}; bu ayda gün ışığı 12 + {Am} = {=12+Am} saattir."],
          ["sin u changes from increasing to decreasing at u = 90°.", "30(t − {s}) = 90 ⇒ t − {s} = 3.", "t = {x}; daylight then is 12 + {Am} = {=12+Am} hours."],
          ["sin u wechselt bei u = 90° von steigend zu fallend.", "30(t − {s}) = 90 ⇒ t − {s} = 3.", "t = {x}; dann dauert das Tageslicht 12 + {Am} = {=12+Am} Stunden."])),
      K({ N: { min: 2, max: 7 }, x: "N + 1", d1: "N", d2: "2 * N", d3: "N + 2", d4: "2 * N + 1" }, [],
        T("f(x) = tan x fonksiyonu [0°, {=180*N}°] aralığında tanımlı olduğu her parçada artandır. Bu aralıkta f'nin tanımlı olduğu, birbirinden ayrık kaç parça (aralık) vardır?",
          "f(x) = tan x is increasing on each piece of [0°, {=180*N}°] where it is defined. Into how many separate pieces (intervals) does its domain in this interval split?",
          "f(x) = tan x ist auf jedem Teil von [0°, {=180*N}°], auf dem sie definiert ist, steigend. In wie viele getrennte Teile (Intervalle) zerfällt dort ihr Definitionsbereich?"),
        S(["tan x, x = 90° + k · 180° noktalarında tanımsızdır.", "[0°, {=180*N}°] içinde bu noktalar 90°, 270°, …, {=180*N-90}° olup {N} tanedir.", "{N} nokta aralığı {N} + 1 = {x} parçaya böler."],
          ["tan x has no value at x = 90° + k · 180°.", "In [0°, {=180*N}°] these are 90°, 270°, …, {=180*N-90}°, that is {N} points.", "{N} points split the interval into {N} + 1 = {x} pieces."],
          ["tan x ist bei x = 90° + k · 180° nicht definiert.", "In [0°, {=180*N}°] sind das 90°, 270°, …, {=180*N-90}°, also {N} Stellen.", "{N} Stellen teilen das Intervall in {N} + 1 = {x} Teile."])),
      K({ n: { min: 3, max: 8 }, c: "floor((n + 3) / 4) + floor(n / 4)", x: "90 * c", d1: "90 * n", d2: "45 * n", d3: "x + 90", d4: "90 * n + 90" }, [],
        T("f(x) = sin x fonksiyonunun [0°, {=90*n}°] aralığındaki grafiği şekilde verilmiştir. f'nin bu aralıkta artan olduğu bölümlerin uzunlukları toplamı kaç derecedir?",
          "The graph of f(x) = sin x on [0°, {=90*n}°] is shown. What is the total length, in degrees, of the parts where f is increasing on this interval?",
          "Der Graph von f(x) = sin x auf [0°, {=90*n}°] ist abgebildet. Wie lang sind (in Grad) die Teile zusammen, auf denen f in diesem Intervall steigt?"),
        S(["Aralığı 90°'lik çeyreklere ayıralım: {n} çeyrek vardır.", "sin x, her turun 1. ve 4. çeyreğinde artar, 2. ve 3. çeyreğinde azalır; artan çeyrek sayısı {c}.", "Toplam {c} · 90 = {x}°."],
          ["Split the interval into quarters of 90°: there are {n} quarters.", "sin x increases in the 1st and 4th quarter of each turn and decreases in the 2nd and 3rd; increasing quarters: {c}.", "Total {c} · 90 = {x}°."],
          ["Teile das Intervall in Viertel von 90°: es sind {n} Viertel.", "sin x steigt im 1. und 4. Viertel jeder Umdrehung und fällt im 2. und 3.; steigende Viertel: {c}.", "Zusammen {c} · 90 = {x}°."]), { unit: "°" }),
    ],
  });

  // ---------- 3) Grafik ve tablodan ters fonksiyon ----------
  add({
    id: "mat-11-ters-grafik", topic: "mat-fonksiyon", level: 2,
    ...K({ m: { min: 2, max: 4 }, b: { min: -3, max: 5 }, u: { min: 2, max: 8 }, V: "m * u + b", x: "u", d1: "V", d2: "u + m", d3: "V - b", d4: "u + 1" }, [],
      T("Şekilde doğrusal f fonksiyonunun grafiği verilmiştir; grafik (0, {b}) ve (1, {=b+m}) noktalarından geçiyor. f⁻¹({V}) kaçtır?",
        "The figure shows the graph of a linear function f through (0, {b}) and (1, {=b+m}). What is f⁻¹({V})?",
        "Die Abbildung zeigt den Graphen einer linearen Funktion f durch (0, {b}) und (1, {=b+m}). Wie groß ist f⁻¹({V})?"),
      S(["Eğim ({=b+m} − ({b})) / 1 = {m}; f(x) = {m}x {if:b < 0|− {=0-b}|+ {b}}.", "f⁻¹({V}) = a ise f(a) = {V}: {m}a {if:b < 0|− {=0-b}|+ {b}} = {V}.", "a = ({V} − ({b})) / {m} = {x}."],
        ["Slope ({=b+m} − ({b})) / 1 = {m}; f(x) = {m}x {if:b < 0|− {=0-b}|+ {b}}.", "If f⁻¹({V}) = a then f(a) = {V}: {m}a {if:b < 0|− {=0-b}|+ {b}} = {V}.", "a = ({V} − ({b})) / {m} = {x}."],
        ["Steigung ({=b+m} − ({b})) / 1 = {m}; f(x) = {m}x {if:b < 0|− {=0-b}|+ {b}}.", "Ist f⁻¹({V}) = a, so gilt f(a) = {V}: {m}a {if:b < 0|− {=0-b}|+ {b}} = {V}.", "a = ({V} − ({b})) / {m} = {x}."])),
    // Kurgular: doğru grafiğinden ters değer, tablodan ters ve değer toplamı, x ≥ 0'da parabolün tersi, rasyonel fonksiyonun tersi, doğru ile tersinin kesişimi
    scenarios: [
      {},
      K({ p: { min: 1, max: 6 }, q: { min: 1, max: 4 }, f1: "pick(p, 3, 4, 2, 1, 4, 3)", f2: "pick(p, 1, 3, 4, 3, 2, 4)", f3: "pick(p, 4, 1, 3, 4, 1, 2)", f4: "pick(p, 2, 2, 1, 2, 3, 1)", c: "q", fc: "pick(c, f1, f2, f3, f4)", ic: "if(f1 == c, 1, if(f2 == c, 2, if(f3 == c, 3, 4)))", x: "ic + fc", d1: "2 * fc", d2: "2 * c", d3: "ic + c", d4: "fc + c" }, [],
        T("Bire bir f fonksiyonunun bazı değerleri tabloda verilmiştir. f⁻¹({c}) + f({c}) kaçtır?",
          "The table gives some values of the one-to-one function f. What is f⁻¹({c}) + f({c})?",
          "Die Tabelle gibt einige Werte der injektiven Funktion f an. Wie groß ist f⁻¹({c}) + f({c})?"),
        S(["f⁻¹({c}), f altında {c} değerini veren girdidir; tabloda f({ic}) = {c}, yani f⁻¹({c}) = {ic}.", "Tablodan f({c}) = {fc}.", "Toplam {ic} + {fc} = {x}."],
          ["f⁻¹({c}) is the input that f sends to {c}; the table shows f({ic}) = {c}, so f⁻¹({c}) = {ic}.", "From the table f({c}) = {fc}.", "Sum {ic} + {fc} = {x}."],
          ["f⁻¹({c}) ist die Eingabe, die f auf {c} abbildet; laut Tabelle f({ic}) = {c}, also f⁻¹({c}) = {ic}.", "Aus der Tabelle f({c}) = {fc}.", "Summe {ic} + {fc} = {x}."])),
      K({ k: { min: 1, max: 9 }, u: { min: 2, max: 7 }, v: "u * u + k", x: "u", d1: "u * u", d2: "v", d3: "u + k", d4: "u + 1" }, [],
        T("x ≥ 0 için f(x) = x² + {k} fonksiyonunun grafiği şekilde verilmiştir. f bu tanım kümesinde bire birdir. f⁻¹({v}) kaçtır?",
          "The graph of f(x) = x² + {k} for x ≥ 0 is shown. f is one-to-one on this domain. What is f⁻¹({v})?",
          "Der Graph von f(x) = x² + {k} für x ≥ 0 ist abgebildet. f ist auf diesem Definitionsbereich injektiv. Wie groß ist f⁻¹({v})?"),
        S(["f(a) = {v} olan a ≥ 0 aranır: a² + {k} = {v}.", "a² = {=v-k}; a ≥ 0 olduğundan a = {u}.", "f⁻¹({v}) = {x}."],
          ["Find a ≥ 0 with f(a) = {v}: a² + {k} = {v}.", "a² = {=v-k}; since a ≥ 0, a = {u}.", "f⁻¹({v}) = {x}."],
          ["Gesucht ist a ≥ 0 mit f(a) = {v}: a² + {k} = {v}.", "a² = {=v-k}; wegen a ≥ 0 ist a = {u}.", "f⁻¹({v}) = {x}."])),
      K({ u: { min: 1, max: 5 }, v: { min: 1, max: 6 }, p: { min: -3, max: 4 }, a: "u * v", x: "p + u", d1: "u", d2: "p + v", d3: "a + p", d4: "x + 1" }, ["p != 0"],
        T("x ≠ {p} için f(x) = {a} / (x {if:p < 0|+ {=0-p}|− {p}}) fonksiyonunun grafiği şekilde verilmiştir. f⁻¹({v}) kaçtır?",
          "The graph of f(x) = {a} / (x {if:p < 0|+ {=0-p}|− {p}}) for x ≠ {p} is shown. What is f⁻¹({v})?",
          "Der Graph von f(x) = {a} / (x {if:p < 0|+ {=0-p}|− {p}}) für x ≠ {p} ist abgebildet. Wie groß ist f⁻¹({v})?"),
        S(["f(c) = {v} olan c aranır: {a} / (c {if:p < 0|+ {=0-p}|− {p}}) = {v}.", "c {if:p < 0|+ {=0-p}|− {p}} = {a} / {v} = {u}.", "c = {x}, yani f⁻¹({v}) = {x}."],
          ["Find c with f(c) = {v}: {a} / (c {if:p < 0|+ {=0-p}|− {p}}) = {v}.", "c {if:p < 0|+ {=0-p}|− {p}} = {a} / {v} = {u}.", "c = {x}, so f⁻¹({v}) = {x}."],
          ["Gesucht ist c mit f(c) = {v}: {a} / (c {if:p < 0|+ {=0-p}|− {p}}) = {v}.", "c {if:p < 0|+ {=0-p}|− {p}} = {a} / {v} = {u}.", "c = {x}, also f⁻¹({v}) = {x}."])),
      K({ i: { min: 1, max: 4 }, m: "pick(i, 2, 3, -2, -3)", x0: { min: 1, max: 6 }, n: "x0 * (1 - m)", x: "x0", d1: "abs(n) + x0", d2: "x0 + 1", d3: "x0 + 2", d4: "3 * x0" }, [],
        T("f(x) = {m}x {if:n < 0|− {=0-n}|+ {n}} fonksiyonu, tersi f⁻¹ ve y = x doğrusunun grafikleri şekilde verilmiştir. f ile f⁻¹ grafiklerinin kesişim noktasının apsisi kaçtır?",
          "The graphs of f(x) = {m}x {if:n < 0|− {=0-n}|+ {n}}, its inverse f⁻¹ and the line y = x are shown. What is the x-coordinate of the intersection of f and f⁻¹?",
          "Die Graphen von f(x) = {m}x {if:n < 0|− {=0-n}|+ {n}}, ihrer Umkehrfunktion f⁻¹ und der Geraden y = x sind abgebildet. Welche x-Koordinate hat der Schnittpunkt von f und f⁻¹?"),
        S(["f ve f⁻¹ grafikleri y = x doğrusuna göre simetriktir; burada kesişim bu doğru üzerindedir.", "f(x) = x: {m}x {if:n < 0|− {=0-n}|+ {n}} = x ⇒ {=m-1}x = {=0-n}.", "x = {x}."],
          ["The graphs of f and f⁻¹ are symmetric about y = x; here they meet on that line.", "f(x) = x: {m}x {if:n < 0|− {=0-n}|+ {n}} = x ⇒ {=m-1}x = {=0-n}.", "x = {x}."],
          ["Die Graphen von f und f⁻¹ sind symmetrisch zu y = x; hier schneiden sie sich auf dieser Geraden.", "f(x) = x: {m}x {if:n < 0|− {=0-n}|+ {n}} = x ⇒ {=m-1}x = {=0-n}.", "x = {x}."])),
    ],
  });
})();
