// MATEMATİK · 10-11. sınıf (Maarif MAT.10 Sayma, MAT.11 Trigonometri ve Diziler): birim çemberde trigonometrik oranlar,
// ızgarada en kısa yol sayma ve fraktal örüntülerde geometrik dizi (şekilli) (#254). Kalıplar AYT/TYT'de çıkar; Maarif
// eşlemesi _mufredat-matematik.js'te (birim çember 11, yol sayma 10, fraktal 11). Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-sekil.js açıyı noktadan atan2 ile bulup oranları hesaplayarak, ızgara yollarını tek tek sayarak
// (dinamik programlama) ve fraktalı adım adım kurup parça sayarak yeniden hesaplar.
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
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });
  const ADIM = (f, n) => t3(f, n + ". adım", "Step " + n, "Schritt " + n);

  // ---------- şekil yardımcıları ----------
  // birim çember; P = (sx·a/c, sy·b/c)
  const birim = (f, v, o = {}) => {
    const px = (v.sx * v.A) / v.c, py = (v.sy * v.B) / v.c, aci = ((Math.atan2(py, px) * 180) / Math.PI + 360) % 360;
    const pn = o.koord ? "_P" : "P", N = { _O: [0, 0], [pn]: [px, py], _x: [px, 0], _y: [0, py], _X: [1, 0] };
    const yazi = [{ p: [0.32 * Math.cos(((aci / 2) * Math.PI) / 180), 0.32 * Math.sin(((aci / 2) * Math.PI) / 180)], et: "α" }];
    const kx = (s) => (s < 0 ? "−" : "") + "{n}/{d}";
    if (o.koord) yazi.push({ p: [px * 1.6, py * 1.45], et: "P(" + kx(v.sx).replace("{n}", v.A).replace("{d}", v.c) + ", " + kx(v.sy).replace("{n}", v.B).replace("{d}", v.c) + ")" });
    return f.geoSahne({ noktalar: N, cemberler: [{ m: "_O", r: 1 }], yaylar: [{ m: "_O", r: 0.2, a1: 0, a2: aci, cls: "acc" }], kenarlar: [["_O", pn], { s: [pn, "_x"], kesik: true }, ...(o.dikey ? [{ s: [pn, "_y"], kesik: true }] : [])], isaret: [pn], yazi, eksen: { xmin: -1.7, xmax: 1.7, ymin: -1.5, ymax: 1.5 }, konum: { P: [px < 0 ? -12 : 12, py < 0 ? 12 : -12] }, w: 300, h: 260 });
  };
  // ızgara m × n; o.C: [p, q] ara nokta; o.kapali: [p, q] → [p+1, q] kapalı yol
  const izgara = (f, v, o = {}) => {
    const s = f.svg(320, 240), m = v.m, n = v.n, g = Math.min(250 / m, 170 / n), x0 = 40, y0 = 205, X = (i) => x0 + i * g, Y = (j) => y0 - j * g;
    for (let i = 0; i <= m; i++) s.add(f.line(X(i), Y(0), X(i), Y(n), "ln"));
    for (let j = 0; j <= n; j++) s.add(f.line(X(0), Y(j), X(m), Y(j), "ln"));
    s.add(f.dot(X(0), Y(0), 4), f.dot(X(m), Y(n), 4), f.text(X(0) - 12, Y(0) + 14, "A", { cls: "b" }), f.text(X(m) + 12, Y(n) - 6, "B", { cls: "b" }));
    if (o.C) { const [p, q] = o.C; s.add(f.circle(X(p), Y(q), 6, "acc"), f.dot(X(p), Y(q), 3.5), f.text(X(p) + 12, Y(q) - 8, "C", { cls: "b", halo: true })); }
    if (o.kapali) { const [p, q] = o.kapali, xm = (X(p) + X(p + 1)) / 2; s.add(f.text(xm, Y(q) + 5, "×", { size: 18, cls: "b", halo: true })); }
    if (o.not) s.add(f.text(X(0), 18, o.not, { a: "start", size: 12, cls: "b" }));
    if (o.ok) s.add(f.arrow(X(m) + 24, Y(0), X(m) + 24, Y(0) - 26), f.arrow(X(m) + 24, Y(0), X(m) + 50, Y(0)));
    return s;
  };
  // fraktal adımları
  const adimlar = (f, ciz, kac = 3) => {
    const s = f.svg(340, 150);
    let x = 14;
    for (let n = 1; n <= kac; n++) { ciz(s, x, 112, n); s.add(f.text(x + 42, 136, ADIM(f, n), { size: 11, cls: "mut" })); x += 106; }
    if (kac < 3) s.add(f.text(x + 30, 80, "?", { size: 22, cls: "b" })); else s.add(f.text(x - 12, 80, "…", { size: 16 }));
    return s;
  };
  const sier = (s, f, x, y, L, d) => { if (d === 0) { const p = [[x, y], [x + L, y], [x + L / 2, y - L * 0.866]]; s.add(f.poly(p, "liq2"), f.poly(p, "thin")); return; } sier(s, f, x, y, L / 2, d - 1); sier(s, f, x + L / 2, y, L / 2, d - 1); sier(s, f, x + L / 4, y - (L / 2) * 0.866, L / 2, d - 1); };
  const kareBol = (s, f, x, y, L, n) => { const k = 2 ** (n - 1), g = L / k; s.add(f.rect(x, y - L, L, L, "liq")); for (let i = 0; i <= k; i++) s.add(f.line(x + i * g, y - L, x + i * g, y, "thin"), f.line(x, y - L + i * g, x + L, y - L + i * g, "thin")); };
  const koch = (s, f, x, y, L, n) => {
    let P = [[x + 0.1 * L, y - 0.25 * L], [x + L / 2, y - 0.25 * L - 0.69 * L], [x + 0.9 * L, y - 0.25 * L]];
    for (let k = 1; k < n; k++) {
      const Q = [];
      for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], d = [(b[0] - a[0]) / 3, (b[1] - a[1]) / 3], p1 = [a[0] + d[0], a[1] + d[1]], p2 = [a[0] + 2 * d[0], a[1] + 2 * d[1]], tip = [p1[0] + d[0] * 0.5 + d[1] * 0.866, p1[1] + d[1] * 0.5 - d[0] * 0.866]; Q.push(a, p1, tip, p2); }
      P = Q;
    }
    s.add(f.poly(P, "liq3"), f.poly(P, "thin"));
  };
  const katla = (s, f, x, y, L, n) => { const k = 2 ** n, w = L * 1.1, h = L * 0.75; s.add(f.rect(x, y - h, w, h, "liq")); for (let i = 1; i < k; i++) { const xx = x + (i * w) / k; s.add(f.dashed(xx, y - h, xx, y)); } s.add(f.rect(x, y - h, w, h, "thin")); };

  const SEKIL = {
    "mat-11-birim-cember": [
      (v, f) => birim(f, v, { koord: true }),
      (v, f) => birim(f, v, { koord: true, dikey: true }),
      (v, f) => birim(f, v, { koord: false, dikey: true }),
      (v, f) => birim(f, v, { koord: false }),
      (v, f) => birim(f, { ...v }, { koord: true, dikey: true, ek: true }),
    ],
    "mat-10-grid-yol": [
      (v, f) => izgara(f, v, {}),
      (v, f) => izgara(f, v, { C: [v.p, v.q] }),
      (v, f) => izgara(f, v, { C: [v.p, v.q], ok: true }),
      (v, f) => izgara(f, v, { kapali: [v.p, v.q] }),
      (v, f) => izgara(f, v, { C: [v.p, v.q], not: "P(C) = ?" }),
    ],
    "mat-11-fraktal-dizi": [
      (v, f) => adimlar(f, (s, x, y, n) => sier(s, f, x, y, 84, n - 1)),
      (v, f) => adimlar(f, (s, x, y, n) => kareBol(s, f, x + 6, y, 72, n)),
      (v, f) => adimlar(f, (s, x, y, n) => koch(s, f, x + 6, y, 72, n)),
      (v, f) => adimlar(f, (s, x, y, n) => katla(s, f, x, y, 72, n)),
      (v, f) => adimlar(f, (s, x, y, n) => sier(s, f, x, y, 84, n - 1), 2),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 11, ...t }));

  // ---------- 1) Birim çember ----------
  const BC = { i: { min: 1, max: 4 }, a0: "pick(i, 3, 5, 8, 7)", b0: "pick(i, 4, 12, 15, 24)", c: "pick(i, 5, 13, 17, 25)", s: { min: 0, max: 1 }, A: "if(s == 1, b0, a0)", B: "if(s == 1, a0, b0)" };
  const KO = (sx, sy) => `({if:${sx} < 0|−|}{A}/{c}, {if:${sy} < 0|−|}{B}/{c})`;
  add({
    id: "mat-11-birim-cember", topic: "mat-trigonometri", level: 2, kesir: true,
    ...K({ ...BC, sx: -1, sy: 1, x: "B / c", d1: "A / c", d2: "B / A", d3: "A / B", d4: "c / B" }, [],
      T("Şekildeki birim çemberde P" + KO(-1, 1) + " noktası, pozitif x ekseniyle α açısı yapan ışın üzerindedir. sin α kaçtır?",
        "On the unit circle, P" + KO(-1, 1) + " lies on the ray that makes the angle α with the positive x-axis. What is sin α?",
        "Auf dem Einheitskreis liegt P" + KO(-1, 1) + " auf dem Strahl, der mit der positiven x-Achse den Winkel α bildet. Wie groß ist sin α?"),
      S(["Birim çemberde P = (cos α, sin α).", "sin α, P'nin ordinatıdır: {=x:k}."],
        ["On the unit circle P = (cos α, sin α).", "sin α is the y-coordinate of P: {=x:k}."],
        ["Auf dem Einheitskreis ist P = (cos α, sin α).", "sin α ist die y-Koordinate von P: {=x:k}."])),
    // Kurgular: II. bölgede sinüs, I. bölgede tanjant, III. bölgede tanjant, IV. bölgede kosinüs, II. bölgede sin α − cos α
    scenarios: [
      {},
      K({ ...BC, sx: 1, sy: 1, x: "B / A", d1: "A / B", d2: "B / c", d3: "A / c", d4: "c / A" }, [],
        T("Şekildeki birim çemberde P" + KO(1, 1) + " noktası α açısının bitim kenarı üzerindedir. tan α kaçtır?",
          "On the unit circle, P" + KO(1, 1) + " lies on the terminal side of α. What is tan α?",
          "Auf dem Einheitskreis liegt P" + KO(1, 1) + " auf dem freien Schenkel von α. Wie groß ist tan α?"),
        S(["tan α = sin α / cos α = ordinat / apsis.", "tan α = ({B}/{c}) / ({A}/{c}) = {=x:k}."],
          ["tan α = sin α / cos α = y / x.", "tan α = ({B}/{c}) / ({A}/{c}) = {=x:k}."],
          ["tan α = sin α / cos α = y / x.", "tan α = ({B}/{c}) / ({A}/{c}) = {=x:k}."])),
      K({ ...BC, sx: -1, sy: -1, x: "B / A", d1: "A / B", d2: "B / c", d3: "A / c", d4: "(A + B) / c" }, [],
        T("Şekildeki birim çemberde α açısının bitim kenarı III. bölgededir ve çemberi apsisi −{A}/{c} olan P noktasında kesiyor. tan α kaçtır?",
          "On the unit circle, the terminal side of α lies in quadrant III and meets the circle at P with x-coordinate −{A}/{c}. What is tan α?",
          "Auf dem Einheitskreis liegt der freie Schenkel von α im III. Quadranten und schneidet den Kreis in P mit der x-Koordinate −{A}/{c}. Wie groß ist tan α?"),
        S(["cos²α + sin²α = 1 ⇒ sin²α = 1 − {=A*A}/{=c*c} = {=B*B}/{=c*c}.", "III. bölgede sin α &lt; 0: sin α = −{B}/{c}.", "tan α = (−{B}/{c}) / (−{A}/{c}) = {=x:k} (III. bölgede tanjant pozitiftir)."],
          ["cos²α + sin²α = 1 ⇒ sin²α = 1 − {=A*A}/{=c*c} = {=B*B}/{=c*c}.", "In quadrant III sin α &lt; 0: sin α = −{B}/{c}.", "tan α = (−{B}/{c}) / (−{A}/{c}) = {=x:k} (tangent is positive in quadrant III)."],
          ["cos²α + sin²α = 1 ⇒ sin²α = 1 − {=A*A}/{=c*c} = {=B*B}/{=c*c}.", "Im III. Quadranten ist sin α &lt; 0: sin α = −{B}/{c}.", "tan α = (−{B}/{c}) / (−{A}/{c}) = {=x:k} (im III. Quadranten ist der Tangens positiv)."])),
      K({ ...BC, sx: 1, sy: -1, x: "A / c", d1: "B / c", d2: "A / B", d3: "B / A", d4: "c / A" }, [],
        T("Şekildeki birim çemberde α açısının bitim kenarı IV. bölgededir ve sin α = −{B}/{c} olarak veriliyor. cos α kaçtır?",
          "On the unit circle, the terminal side of α lies in quadrant IV and sin α = −{B}/{c}. What is cos α?",
          "Auf dem Einheitskreis liegt der freie Schenkel von α im IV. Quadranten und sin α = −{B}/{c}. Wie groß ist cos α?"),
        S(["cos²α = 1 − sin²α = 1 − {=B*B}/{=c*c} = {=A*A}/{=c*c}.", "IV. bölgede kosinüs pozitiftir: cos α = {=x:k}."],
          ["cos²α = 1 − sin²α = 1 − {=B*B}/{=c*c} = {=A*A}/{=c*c}.", "Cosine is positive in quadrant IV: cos α = {=x:k}."],
          ["cos²α = 1 − sin²α = 1 − {=B*B}/{=c*c} = {=A*A}/{=c*c}.", "Im IV. Quadranten ist der Kosinus positiv: cos α = {=x:k}."])),
      K({ ...BC, sx: -1, sy: 1, x: "(A + B) / c", d1: "abs(B - A) / c", d2: "B / c", d3: "(A + B) / A", d4: "A / c" }, [],
        T("Şekildeki birim çemberde P" + KO(-1, 1) + " noktası α açısının bitim kenarı üzerindedir. sin α − cos α kaçtır?",
          "On the unit circle, P" + KO(-1, 1) + " lies on the terminal side of α. What is sin α − cos α?",
          "Auf dem Einheitskreis liegt P" + KO(-1, 1) + " auf dem freien Schenkel von α. Wie groß ist sin α − cos α?"),
        S(["sin α = {B}/{c}, cos α = −{A}/{c}.", "sin α − cos α = {B}/{c} + {A}/{c} = {=x:k}."],
          ["sin α = {B}/{c}, cos α = −{A}/{c}.", "sin α − cos α = {B}/{c} + {A}/{c} = {=x:k}."],
          ["sin α = {B}/{c}, cos α = −{A}/{c}.", "sin α − cos α = {B}/{c} + {A}/{c} = {=x:k}."])),
    ],
  });

  // ---------- 2) Izgarada en kısa yol ----------
  const IZ = { m: { min: 3, max: 6 }, n: { min: 2, max: 4 }, p: { min: 1, max: 3 }, q: { min: 1, max: 2 }, top: "comb(m + n, m)", ic: "comb(p + q, p) * comb(m - p + n - q, m - p)" };
  const IZW = ["p < m", "q < n"];
  add({
    id: "mat-10-grid-yol", topic: "mat-olasilik", grade: 10, level: 2,
    ...K({ ...IZ, x: "top", d1: "m * n", d2: "pow(2, m + n)", d3: "top + m", d4: "comb(m + n, 2)" }, IZW,
      T("Şekildeki ızgara biçimli sokaklarda yalnız sağa ve yukarı gidilerek A'dan B'ye kaç farklı en kısa yoldan gidilebilir?",
        "Moving only right and up along the grid streets, how many different shortest routes lead from A to B?",
        "Wie viele verschiedene kürzeste Wege führen auf den Gitterstraßen von A nach B, wenn man nur nach rechts und nach oben geht?"),
      S(["Her en kısa yol {m} sağ ve {n} yukarı adımdan oluşur, toplam {=m+n} adım.", "Sağ adımların yerini seçmek yeter: C({=m+n}, {m}) = {x}."],
        ["Every shortest route has {m} steps right and {n} up, {=m+n} steps in all.", "Choose where the right steps go: C({=m+n}, {m}) = {x}."],
        ["Jeder kürzeste Weg hat {m} Schritte nach rechts und {n} nach oben, {=m+n} Schritte insgesamt.", "Man wählt die Plätze der Rechts-Schritte: C({=m+n}, {m}) = {x}."])),
    // Kurgular: tüm yollar, C'den geçen yollar, C'ye uğramayan yollar, kapalı sokak, C'den geçme olasılığı
    scenarios: [
      {},
      K({ ...IZ, x: "ic", d1: "top", d2: "comb(p + q, p) + comb(m - p + n - q, m - p)", d3: "top - ic", d4: "ic + 1" }, IZW,
        T("Şekildeki ızgarada yalnız sağa ve yukarı gidilerek A'dan B'ye C noktasından geçen kaç farklı en kısa yol vardır?",
          "Moving only right and up, how many shortest routes from A to B pass through the point C?",
          "Wie viele kürzeste Wege von A nach B (nur nach rechts und oben) führen durch den Punkt C?"),
        S(["A'dan C'ye: {p} sağ, {q} yukarı: C({=p+q}, {p}) = {=comb(p+q,p)}.", "C'den B'ye: {=m-p} sağ, {=n-q} yukarı: C({=m-p+n-q}, {=m-p}) = {=comb(m-p+n-q,m-p)}.", "Çarpma ilkesi: {=comb(p+q,p)} · {=comb(m-p+n-q,m-p)} = {x}."],
          ["A to C: {p} right, {q} up: C({=p+q}, {p}) = {=comb(p+q,p)}.", "C to B: {=m-p} right, {=n-q} up: C({=m-p+n-q}, {=m-p}) = {=comb(m-p+n-q,m-p)}.", "Multiplication rule: {=comb(p+q,p)} · {=comb(m-p+n-q,m-p)} = {x}."],
          ["A nach C: {p} rechts, {q} hoch: C({=p+q}, {p}) = {=comb(p+q,p)}.", "C nach B: {=m-p} rechts, {=n-q} hoch: C({=m-p+n-q}, {=m-p}) = {=comb(m-p+n-q,m-p)}.", "Multiplikationsprinzip: {=comb(p+q,p)} · {=comb(m-p+n-q,m-p)} = {x}."])),
      K({ ...IZ, x: "top - ic", d1: "ic", d2: "top", d3: "top - ic + 1", d4: "top - comb(p + q, p)" }, IZW,
        T("Şekildeki ızgarada C noktasında yol çalışması vardır. Yalnız sağa ve yukarı gidilerek A'dan B'ye C'den geçmeyen kaç farklı en kısa yol vardır?",
          "There are roadworks at point C. Moving only right and up, how many shortest routes from A to B avoid C?",
          "Am Punkt C wird gebaut. Wie viele kürzeste Wege von A nach B (nur nach rechts und oben) meiden C?"),
        S(["Tüm yollar: C({=m+n}, {m}) = {top}.", "C'den geçenler: {=comb(p+q,p)} · {=comb(m-p+n-q,m-p)} = {ic}.", "C'den geçmeyenler: {top} − {ic} = {x}."],
          ["All routes: C({=m+n}, {m}) = {top}.", "Through C: {=comb(p+q,p)} · {=comb(m-p+n-q,m-p)} = {ic}.", "Avoiding C: {top} − {ic} = {x}."],
          ["Alle Wege: C({=m+n}, {m}) = {top}.", "Durch C: {=comb(p+q,p)} · {=comb(m-p+n-q,m-p)} = {ic}.", "Ohne C: {top} − {ic} = {x}."])),
      K({ ...IZ, kp: "comb(p + q, p) * comb(m - p - 1 + n - q, n - q)", x: "top - kp", d1: "kp", d2: "top", d3: "top - ic", d4: "top - kp + 1" }, [...IZW, "kp != ic"],
        T("Şekildeki ızgarada × ile işaretli sokak parçası kapalıdır. Yalnız sağa ve yukarı gidilerek A'dan B'ye kaç farklı en kısa yol kalır?",
          "The street segment marked × is closed. Moving only right and up, how many shortest routes from A to B remain?",
          "Das mit × markierte Straßenstück ist gesperrt. Wie viele kürzeste Wege von A nach B (nur nach rechts und oben) bleiben?"),
        S(["Tüm yollar: {top}.", "Kapalı parçayı kullananlar: başına kadar C({=p+q}, {p}) = {=comb(p+q,p)}, sonundan B'ye C({=m-p-1+n-q}, {=n-q}) = {=comb(m-p-1+n-q,n-q)}; çarpım {kp}.", "Kalan: {top} − {kp} = {x}."],
          ["All routes: {top}.", "Routes using the closed segment: up to its start C({=p+q}, {p}) = {=comb(p+q,p)}, from its end to B C({=m-p-1+n-q}, {=n-q}) = {=comb(m-p-1+n-q,n-q)}; product {kp}.", "Remaining: {top} − {kp} = {x}."],
          ["Alle Wege: {top}.", "Wege über das gesperrte Stück: bis zu seinem Anfang C({=p+q}, {p}) = {=comb(p+q,p)}, von seinem Ende bis B C({=m-p-1+n-q}, {=n-q}) = {=comb(m-p-1+n-q,n-q)}; Produkt {kp}.", "Übrig: {top} − {kp} = {x}."])),
      K({ ...IZ, x: "ic / top", d1: "1 / top", d2: "(top - ic) / top", d3: "ic / (top + ic)", d4: "comb(p + q, p) / top" }, IZW,
        T("Şekildeki ızgarada A'dan B'ye yalnız sağa ve yukarı giden en kısa yollardan biri rastgele seçiliyor. Seçilen yolun C noktasından geçme olasılığı kaçtır?",
          "One of the shortest routes from A to B (only right and up) is chosen at random. What is the probability that it passes through C?",
          "Einer der kürzesten Wege von A nach B (nur nach rechts und oben) wird zufällig gewählt. Mit welcher Wahrscheinlichkeit führt er durch C?"),
        S(["Tüm yollar {top}, C'den geçenler {ic}.", "P = {ic}/{top} = {=x:k}."],
          ["All routes {top}, through C {ic}.", "P = {ic}/{top} = {=x:k}."],
          ["Alle Wege {top}, durch C {ic}.", "P = {ic}/{top} = {=x:k}."]), { kesir: true }),
    ],
  });

  // ---------- 3) Fraktallarda geometrik dizi ----------
  add({
    id: "mat-11-fraktal-dizi", topic: "mat-diziler", level: 2,
    ...K({ k: { min: 4, max: 7 }, x: "pow(3, k - 1)", d1: "3 * k", d2: "pow(3, k)", d3: "pow(3, k - 2)", d4: "pow(2, k - 1)" }, [],
      T("Şekildeki örüntüde her adımda her taralı üçgen, orta kısmı çıkarılarak üç küçük taralı üçgene ayrılıyor. {k}. adımda kaç taralı üçgen vardır?",
        "In the pattern, at each step every shaded triangle is split into three smaller shaded triangles by removing its middle. How many shaded triangles are there at step {k}?",
        "In dem Muster wird in jedem Schritt jedes schraffierte Dreieck durch Entfernen der Mitte in drei kleinere schraffierte Dreiecke geteilt. Wie viele schraffierte Dreiecke gibt es in Schritt {k}?"),
      S(["Sayılar 1, 3, 9, ...: ilk terimi 1, ortak çarpanı 3 olan geometrik dizi.", "{k}. terim: 3^({k} − 1) = {x}."],
        ["The counts 1, 3, 9, ... form a geometric sequence with first term 1 and ratio 3.", "Term {k}: 3^({k} − 1) = {x}."],
        ["Die Anzahlen 1, 3, 9, ... bilden eine geometrische Folge mit Anfangsglied 1 und Quotient 3.", "Glied {k}: 3^({k} − 1) = {x}."])),
    // Kurgular: Sierpinski üçgen sayısı, bölünen karenin kenarı, kar tanesi çevresi, katlanan kâğıt, kalan alan
    scenarios: [
      {},
      K({ j: { min: 5, max: 7 }, n: { min: 3, max: 5 }, L: "pow(2, j)", x: "L / pow(2, n - 1)", d1: "L / pow(2, n)", d2: "L / pow(4, n - 1)", d3: "L / (n - 1)", d4: "L / pow(2, n - 2)" }, ["d3 == round(d3)"],
        T("Kenarı {L} cm olan kare her adımda her küçük kare dört eş kareye bölünecek biçimde bölünüyor (1. adımda kare bölünmemiştir). {n}. adımda en küçük karelerin bir kenarı kaç cm'dir?",
          "A square of side {L} cm is divided so that at each step every small square becomes four equal squares (no division at step 1). At step {n}, how long is a side of the smallest squares, in cm?",
          "Ein Quadrat der Seitenlänge {L} cm wird so geteilt, dass in jedem Schritt jedes kleine Quadrat in vier gleiche Quadrate zerfällt (in Schritt 1 keine Teilung). Wie lang ist in Schritt {n} eine Seite der kleinsten Quadrate in cm?"),
        S(["Her adımda kenar yarıya iner: {L}, {=L/2}, {=L/4}, ...", "Ortak çarpanı 1/2 olan dizi: {L} · (1/2)^({n} − 1) = {x} cm."],
          ["Each step halves the side: {L}, {=L/2}, {=L/4}, ...", "Ratio 1/2: {L} · (1/2)^({n} − 1) = {x} cm."],
          ["Jeder Schritt halbiert die Seite: {L}, {=L/2}, {=L/4}, ...", "Quotient 1/2: {L} · (1/2)^({n} − 1) = {x} cm."]), { unit: "cm" }),
      K({ u: { min: 1, max: 3 }, n: { min: 2, max: 4 }, P0: "27 * u", x: "P0 * pow(4 / 3, n - 1)", d1: "P0 * pow(4 / 3, n)", d2: "P0 + 9 * u * (n - 1)", d3: "P0 * pow(3 / 2, n - 1)", d4: "P0 * n" }, [],
        T("Çevresi {P0} cm olan eşkenar üçgenle başlayan kar tanesi örüntüsünde her adımda her kenar üç eş parçaya bölünüp orta parçanın yerine iki kenar ekleniyor; böylece çevre her adımda 4/3 katına çıkıyor. {n}. adımda çevre kaç cm'dir?",
          "A snowflake pattern starts with an equilateral triangle of perimeter {P0} cm. At each step every side is split into three equal parts and the middle part is replaced by two sides, so the perimeter is multiplied by 4/3. What is the perimeter at step {n}, in cm?",
          "Ein Schneeflockenmuster beginnt mit einem gleichseitigen Dreieck vom Umfang {P0} cm. In jedem Schritt wird jede Seite in drei gleiche Teile geteilt und der mittlere durch zwei Seiten ersetzt; der Umfang wird so mit 4/3 multipliziert. Wie groß ist der Umfang in Schritt {n} in cm?"),
        S(["Çevre dizisi: ilk terim {P0}, ortak çarpan 4/3.", "{n}. terim: {P0} · (4/3)^({n} − 1) = {x} cm."],
          ["Perimeters: first term {P0}, ratio 4/3.", "Term {n}: {P0} · (4/3)^({n} − 1) = {x} cm."],
          ["Umfänge: Anfangsglied {P0}, Quotient 4/3.", "Glied {n}: {P0} · (4/3)^({n} − 1) = {x} cm."]), { unit: "cm" }),
      K({ n: { min: 5, max: 9 }, x: "pow(2, n)", d1: "2 * n", d2: "pow(2, n - 1)", d3: "n * n", d4: "pow(2, n) + 1" }, [],
        T("Bir kâğıt şerit her seferinde ortadan ikiye katlanıyor. Şekilde 1, 2 ve 3 katlamadan sonra açılan kâğıttaki parçalar görülüyor. {n} katlamadan sonra kâğıt açılırsa kaç eş parça görülür?",
          "A paper strip is folded in half again and again. The figure shows the parts seen after unfolding following 1, 2 and 3 folds. After {n} folds, how many equal parts are seen when it is unfolded?",
          "Ein Papierstreifen wird immer wieder in der Mitte gefaltet. Die Abbildung zeigt die Teile nach dem Auffalten nach 1, 2 und 3 Faltungen. Wie viele gleiche Teile sieht man nach {n} Faltungen?"),
        S(["Her katlama parça sayısını iki katına çıkarır: 2, 4, 8, ...", "{n} katlama: 2^{n} = {x}."],
          ["Each fold doubles the number of parts: 2, 4, 8, ...", "{n} folds: 2^{n} = {x}."],
          ["Jede Faltung verdoppelt die Anzahl der Teile: 2, 4, 8, ...", "{n} Faltungen: 2^{n} = {x}."])),
      K({ u: { min: 1, max: 4 }, n: { min: 3, max: 4 }, A0: "64 * u", x: "A0 * pow(3 / 4, n - 1)", d1: "A0 * pow(1 / 4, n - 1)", d2: "A0 * pow(3 / 4, n)", d3: "A0 - x", d4: "A0 * pow(1 / 3, n - 1)" }, [],
        T("Alanı {A0} cm² olan taralı bir üçgende her adımda her taralı üçgenin orta kısmı (alanının dörtte biri) çıkarılıyor. Şekilde ilk iki adım verilmiştir. {n}. adımda taralı alan kaç cm²'dir?",
          "A shaded triangle has area {A0} cm². At each step the middle part (a quarter of the area) of every shaded triangle is removed. The figure shows the first two steps. What is the shaded area at step {n}, in cm²?",
          "Ein schraffiertes Dreieck hat den Flächeninhalt {A0} cm². In jedem Schritt wird aus jedem schraffierten Dreieck der mittlere Teil (ein Viertel der Fläche) entfernt. Die Abbildung zeigt die ersten zwei Schritte. Wie groß ist die schraffierte Fläche in Schritt {n} in cm²?"),
        S(["Her adımda taralı alanın 3/4'ü kalır.", "{n}. adım: {A0} · (3/4)^({n} − 1) = {x} cm²."],
          ["Each step keeps 3/4 of the shaded area.", "Step {n}: {A0} · (3/4)^({n} − 1) = {x} cm²."],
          ["Jeder Schritt behält 3/4 der schraffierten Fläche.", "Schritt {n}: {A0} · (3/4)^({n} − 1) = {x} cm²."]), { unit: "cm²" }),
    ],
  });
})();
