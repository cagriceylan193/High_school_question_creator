// MATEMATİK · 10. sınıf, analitik geometri (şekilli): koordinatlarla çokgen, doğru-eksen alanları ve açık uçlu
// konum problemleri (#306). Her kalıpta 5 kurgu, her kurgunun kendi ölçekli koordinat şekli vardır. Tüm metinler bu
// proje için özgün yazılmıştır; tools/solvers-matematik-10-koordinat-alan-dogru.js noktaları arayarak, alanları
// sayarak/kırparak ve doğruları kesiştirerek bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const BR = { unit: { tr: "birim", en: "units", de: "Einheiten" } }, BK = { unit: { tr: "birimkare", en: "square units", de: "Flächeneinheiten" } };
  // ---------- koordinat düzlemi: birim kareler, eksenler, adlandırılmış noktalar ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const yz = (f, n) => (n < 0 ? "−" + f.n(-n) : f.n(n));
  // o: { nokta: [{ ad, p, koor, d: [dx, dy] }], cizgi: [[p, q, cls]], dogru: [{ p, q, ad, uc }], dolgu: [[p, …]], sinir: [p], dik: [[P, U, V]] }
  const duzlem = (f, o) => {
    const nk = o.nokta || [], all = [[0, 0], ...nk.map((n) => n.p), ...(o.sinir || []), ...(o.dolgu || []).flat(), ...(o.cizgi || []).flatMap((c) => [c[0], c[1]])];
    const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    const x0 = Math.floor(Math.min(...xs)) - 1, x1 = Math.ceil(Math.max(...xs)) + 2, y0 = Math.floor(Math.min(...ys)) - 1, y1 = Math.ceil(Math.max(...ys)) + 1;
    const k = Math.min(264 / (x1 - x0), 204 / (y1 - y0)), ox = (320 - k * (x1 - x0)) / 2 - k * x0, H = Math.round(k * (y1 - y0)) + 40, oy = 20 + k * y1;
    const P = (p) => [ox + k * p[0], oy - k * p[1]];
    const adim = [1, 2, 5, 10, 20, 50].find((a) => a * k >= 17) || 100;
    const s = f.svg(320, H);
    for (const poly of o.dolgu || []) s.add(f.poly(poly.map(P), "liq"));
    const ince = [1, 2, 5, 10].find((a) => a * k >= 7) || adim;
    for (let x = Math.ceil(x0 / ince) * ince; x <= x1; x += ince) s.add(f.line(P([x, y0])[0], P([x, y0])[1], P([x, y1])[0], P([x, y1])[1], "grid"));
    for (let y = Math.ceil(y0 / ince) * ince; y <= y1; y += ince) s.add(f.line(P([x0, y])[0], P([x0, y])[1], P([x1, y])[0], P([x1, y])[1], "grid"));
    const O = P([0, 0]);
    s.add(f.arrow(P([x0, 0])[0], O[1], P([x1, 0])[0] + 8, O[1], "thin", 7), f.arrow(O[0], P([0, y0])[1], O[0], P([0, y1])[1] - 8, "thin", 7));
    const dAd = [];
    // doğru: iki noktasından geçer, pencerede kırpılır
    for (const d of o.dogru || []) {
      const [ax, ay] = d.p, dx = d.q[0] - ax, dy = d.q[1] - ay;
      let lo = -1e9, hi = 1e9;
      for (const [a, v, mn, mx] of [[ax, dx, x0, x1], [ay, dy, y0, y1]]) if (v) { const t1 = (mn - a) / v, t2 = (mx - a) / v; lo = Math.max(lo, Math.min(t1, t2)); hi = Math.min(hi, Math.max(t1, t2)); }
      const A = P([ax + lo * dx, ay + lo * dy]), B = P([ax + hi * dx, ay + hi * dy]);
      s.add(f.line(A[0], A[1], B[0], B[1], d.cls || "ln thick"));
      if (d.ad) { const u = d.uc === "alt" ? A : B, w = d.uc === "alt" ? B : A, l = Math.hypot(w[0] - u[0], w[1] - u[1]) || 1; const tx = u[0] + (16 * (w[0] - u[0])) / l + 9, ty = u[1] + (16 * (w[1] - u[1])) / l; dAd.push([tx, ty - 7, tx + 6.4 * d.ad.length, ty + 7]); s.add(et(f, tx, ty, d.ad, { a: "start" })); }
    }
    for (const [a, b, cls] of o.cizgi || []) { const A = P(a), B = P(b); s.add(f.line(A[0], A[1], B[0], B[1], cls || "ln thick")); }
    for (const [V, U, W] of o.dik || []) {
      const v = P(V), n = (Q) => { const q = P(Q), d = Math.hypot(q[0] - v[0], q[1] - v[1]); return [(8 * (q[0] - v[0])) / d, (8 * (q[1] - v[1])) / d]; }, a = n(U), b = n(W);
      s.add(f.polyline([[v[0] + a[0], v[1] + a[1]], [v[0] + a[0] + b[0], v[1] + a[1] + b[1]], [v[0] + b[0], v[1] + b[1]]], "thin"));
    }
    const g = [nk.reduce((t, n) => t + n.p[0], 0) / (nk.length || 1), nk.reduce((t, n) => t + n.p[1], 0) / (nk.length || 1)];
    const yer = nk.map((n) => {
      const [x, y] = P(n.p), sag = n.d ? n.d[0] > 0 : n.p[0] >= g[0], ust = n.d ? n.d[1] < 0 : n.p[1] === 0 || n.p[1] >= g[1];
      const yazi = n.koor === false ? n.ad : n.ad + "(" + yz(f, n.p[0]) + ", " + yz(f, n.p[1]) + ")";
      const tx = x + (sag ? 6 : -6), ty = y + (ust ? -10 : 12), w = 6.4 * yazi.length;
      return { x, y, tx, ty, yazi, sag, kutu: [sag ? tx : tx - w, ty - 7, sag ? tx + w : tx, ty + 7] };
    });
    const bos = (x, y) => !dAd.some((k) => x > k[0] - 7 && x < k[2] + 7 && y > k[1] - 6 && y < k[3] + 6) && !yer.some((n) => (x > n.kutu[0] - 7 && x < n.kutu[2] + 7 && y > n.kutu[1] - 6 && y < n.kutu[3] + 6) || Math.hypot(x - n.x, y - n.y) < 9);
    const xx = P([x1, 0])[0] + 14, ty = P([0, y1])[1] - 8;
    s.add(f.text(bos(O[0] + 10, ty) ? O[0] + 10 : O[0] - 10, ty, "y", { size: 11 }));
    s.add(f.text(xx, bos(xx, O[1] - 7) ? O[1] - 7 : O[1] + 10, "x", { size: 11 }));
    if (!nk.some((n) => !n.p[0] && !n.p[1]) && bos(O[0] - 7, O[1] + 9)) s.add(f.text(O[0] - 7, O[1] + 9, "O", { size: 9, cls: "mut" }));
    for (let x = Math.ceil(x0 / adim) * adim; x < x1; x += adim) if (x && x > x0 && bos(P([x, 0])[0], O[1] + 9)) s.add(f.text(P([x, 0])[0], O[1] + 9, eksi(x), { size: 9, cls: "mut", halo: true }));
    for (let y = Math.ceil(y0 / adim) * adim; y < y1; y += adim) if (y && y > y0 && bos(O[0] - 8, P([0, y])[1])) s.add(f.text(O[0] - 8, P([0, y])[1], eksi(y), { size: 9, cls: "mut", halo: true }));
    for (const n of yer) s.add(f.circle(n.x, n.y, 3.5, "dot"), et(f, n.tx, n.ty, n.yazi, { a: n.sag ? "start" : "end" }));
    return s;
  };

  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, level: 3, ...t }));

  // ---------- 4) Koordinatlarla çokgen ----------
  const sira = (f, pts, adlar) => pts.map((p, i) => ({ ad: adlar[i], p }));
  const halka = (pts) => pts.map((p, i) => [p, pts[(i + 1) % pts.length]]);
  SEKIL["mat-10-koordinat-cokgen"] = [
    (v, f) => {
      const A = [v.ax, v.ay], B = [v.bx, v.by], C = [v.cx, v.cy], D = [v.ax + v.cx - v.bx, v.ay + v.cy - v.by];
      return duzlem(f, { nokta: sira(f, [A, B, C], ["A", "B", "C"]), sinir: [D], cizgi: [[A, B], [B, C], [C, D, "dash"], [D, A, "dash"]] });
    },
    (v, f) => {
      const p = [[v.p, 0], [v.w, v.q], [v.r, v.h], [0, v.t]];
      return duzlem(f, { dolgu: [p], nokta: sira(f, p, ["A", "B", "C", "D"]), cizgi: halka(p), sinir: [[v.w, v.h]] });
    },
    (v, f) => {
      const A = [v.ax, v.ay], B = [v.bx, v.by], C = [v.cx, v.cy];
      return duzlem(f, { nokta: sira(f, [A, B, C], ["A", "B", "C"]), cizgi: [...halka([A, B, C]), [A, [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], "dash"]] });
    },
    (v, f) => {
      const A = [v.ax, v.ay], B = [v.ax + v.u, v.ay + v.s], C = [B[0] - v.s, B[1] + v.u], D = [A[0] - v.s, A[1] + v.u];
      return duzlem(f, { nokta: sira(f, [A, B], ["A", "B"]), sinir: [C, D], cizgi: [[A, B], [B, C, "dash"], [C, D, "dash"], [D, A, "dash"]] });
    },
    (v, f) => {
      const A = [v.p, v.q], B = [v.p + v.dx, v.q + v.dy], y = v.q + v.dy + 3;
      return duzlem(f, { nokta: sira(f, [A, B], ["A", "B"]), cizgi: [[A, B]], sinir: [[0, y]] });
    },
  ];
  add({
    id: "mat-10-koordinat-cokgen", topic: "mat-analitik",
    ...K({ i: { min: 1, max: 6 }, u: "pick(i, 3, 4, 6, 8, 5, 12)", s: "pick(i, 4, 3, 8, 6, 12, 5)", c: "pick(i, 5, 5, 10, 10, 13, 13)", p: { min: 0, max: 4 }, q: { min: 2, max: 9 },
        bx: { min: 1, max: 4 }, by: { min: 0, max: 2 }, ax: "bx + p", ay: "by + q", cx: "bx + u - p", cy: "by + s - q", x: "c",
        d1: "sqrt((ax - cx) * (ax - cx) + (ay - cy) * (ay - cy))", d2: "u + s", d3: "c / 2", d4: "c * c" }, ["q * u - p * s >= 8", "cx >= 0", "cy >= 0", "cx <= 14", "ay <= 12", "cx != ax || cy != ay"],
      T("ABCD paralelkenarında A({ax}, {ay}), B({bx}, {by}) ve C({cx}, {cy}) köşeleri verilmiştir (şekil). |BD| köşegeninin uzunluğu kaç birimdir?",
        "In the parallelogram ABCD the vertices A({ax}, {ay}), B({bx}, {by}) and C({cx}, {cy}) are given (figure). How long is the diagonal |BD|, in units?",
        "Im Parallelogramm ABCD sind die Ecken A({ax}, {ay}), B({bx}, {by}) und C({cx}, {cy}) gegeben (Abbildung). Wie lang ist die Diagonale |BD| in Einheiten?"),
      T(["Köşegenler birbirini ortalar: D = A + C − B = ({=ax+cx-bx}, {=ay+cy-by}).", "|BD| = √({u}² + {s}²) = {x} birim."],
        ["The diagonals bisect each other: D = A + C − B = ({=ax+cx-bx}, {=ay+cy-by}).", "|BD| = √({u}² + {s}²) = {x} units."],
        ["Die Diagonalen halbieren sich: D = A + C − B = ({=ax+cx-bx}, {=ay+cy-by}).", "|BD| = √({u}² + {s}²) = {x} Einheiten."]), BR),
    // Kurgular: paralelkenarın köşegeni, dikdörtgen içindeki dörtgen, kenarortay uzunluğu, karenin öteki köşesi, alandan bilinmeyen
    scenarios: [
      {},
      K({ w: { min: 5, max: 9 }, h: { min: 5, max: 9 }, p: { min: 2, max: 8 }, q: { min: 1, max: 8 }, r: { min: 1, max: 8 }, t: { min: 2, max: 8 },
          T0: "(w - p) * q + (w - r) * (h - q) + r * (h - t) + p * t", x: "w * h - T0 / 2", d1: "w * h", d2: "T0 / 2", d3: "w * h - ((w - p) * q + r * (h - t)) / 2", d4: "x / 2" }, ["p < w", "r < w", "q < h", "t < h"],
        T("Köşeleri sırasıyla A({p}, 0), B({w}, {q}), C({r}, {h}) ve D(0, {t}) olan ABCD dörtgeninin alanı kaç birimkaredir?",
          "What is the area, in square units, of the quadrilateral ABCD with vertices, in order, A({p}, 0), B({w}, {q}), C({r}, {h}) and D(0, {t})?",
          "Welchen Flächeninhalt (in Flächeneinheiten) hat das Viereck ABCD mit den Ecken A({p}, 0), B({w}, {q}), C({r}, {h}) und D(0, {t}) (in dieser Reihenfolge)?"),
        T(["Dörtgeni {w} × {h} boyutlu dikdörtgenin içine al: alanı {=w*h}.", "Köşelerde kalan dört dik üçgenin alanları toplamı {=T0/2}.", "Alan = {=w*h} − {=T0/2} = {x} birimkare."],
          ["Enclose it in a {w} × {h} rectangle of area {=w*h}.", "The four right triangles left in the corners have total area {=T0/2}.", "Area = {=w*h} − {=T0/2} = {x} square units."],
          ["Schließe es in ein {w} × {h}-Rechteck mit Fläche {=w*h} ein.", "Die vier rechtwinkligen Dreiecke in den Ecken haben zusammen die Fläche {=T0/2}.", "Fläche = {=w*h} − {=T0/2} = {x} Flächeneinheiten."]), BK),
      K({ i: { min: 1, max: 6 }, u: "pick(i, 3, 4, 6, 8, 5, 12)", s: "pick(i, 4, 3, 8, 6, 12, 5)", c: "pick(i, 5, 5, 10, 10, 13, 13)", sgn: { values: [-1, 1] }, m: { min: 2, max: 4 }, n: { min: -2, max: 2 },
          kx: { min: 0, max: 2 }, ky: { min: 2, max: 3 }, dx: "max(if(sgn == 1, 0, u), m) + kx", dy: "ky", ax: "dx + sgn * u", ay: "dy + s", bx: "dx - m", by: "dy - n", cx: "dx + m", cy: "dy + n",
          x: "c", d1: "sqrt((ax - bx) * (ax - bx) + (ay - by) * (ay - by))", d2: "c * c", d3: "u + s", d4: "2 * c / 3" }, ["ax >= 0", "by >= 0", "cy >= 0", "abs(sgn * u * n - s * m) >= 12"],
        T("Köşeleri A({ax}, {ay}), B({bx}, {by}) ve C({cx}, {cy}) olan ABC üçgeninde [BC] kenarına ait kenarortayın uzunluğu kaç birimdir?",
          "In triangle ABC with vertices A({ax}, {ay}), B({bx}, {by}) and C({cx}, {cy}), how long is the median to side [BC], in units?",
          "Wie lang ist im Dreieck ABC mit den Ecken A({ax}, {ay}), B({bx}, {by}) und C({cx}, {cy}) die Seitenhalbierende zur Seite [BC], in Einheiten?"),
        T(["[BC] kenarının orta noktası D = ({dx}, {dy}).", "|AD| = √({u}² + {s}²) = {x} birim."],
          ["The midpoint of [BC] is D = ({dx}, {dy}).", "|AD| = √({u}² + {s}²) = {x} units."],
          ["Der Mittelpunkt von [BC] ist D = ({dx}, {dy}).", "|AD| = √({u}² + {s}²) = {x} Einheiten."]), BR),
      K({ u: { min: 1, max: 6 }, s: { min: 1, max: 6 }, ax: { min: 4, max: 7 }, ay: { min: 0, max: 3 }, x: "2 * (ax + u - s) + (ay + s + u)", d1: "2 * (ax + u + s) + (ay + s - u)", d2: "2 * (ax - s) + (ay + u)", d3: "2 * (ax + 2 * u) + (ay + 2 * s)", d4: "(ax + u - s) + (ay + s + u)" }, ["u != s", "ax + u - s >= 0"],
        T("ABCD karesinin köşeleri saat yönünün tersine sıralanmıştır. A({ax}, {ay}) ve B({=ax+u}, {=ay+s}) olduğuna göre (şekil), C(m, n) ise 2m + n kaçtır?",
          "The vertices of the square ABCD are in anticlockwise order, with A({ax}, {ay}) and B({=ax+u}, {=ay+s}) (figure). If C(m, n), what is 2m + n?",
          "Die Ecken des Quadrats ABCD sind gegen den Uhrzeigersinn angeordnet, mit A({ax}, {ay}) und B({=ax+u}, {=ay+s}) (Abbildung). Wie groß ist 2m + n für C(m, n)?"),
        T(["A'dan B'ye giden adım ({u}, {s}); saat yönünün tersine 90° dönünce (−{s}, {u}).", "C = B + (−{s}, {u}) = ({=ax+u-s}, {=ay+s+u}).", "2m + n = {x}."],
          ["The step from A to B is ({u}, {s}); turned 90° anticlockwise it is (−{s}, {u}).", "C = B + (−{s}, {u}) = ({=ax+u-s}, {=ay+s+u}).", "2m + n = {x}."],
          ["Der Schritt von A nach B ist ({u}, {s}); um 90° gegen den Uhrzeigersinn gedreht (−{s}, {u}).", "C = B + (−{s}, {u}) = ({=ax+u-s}, {=ay+s+u}).", "2m + n = {x}."])),
      K({ p: { min: 1, max: 4 }, q: { min: 0, max: 3 }, dx: { min: 2, max: 6 }, dy: { min: 1, max: 4 }, k: { min: 4, max: 12 }, A2: "dx * (k - q) + dy * p", S: "A2 / 2",
          x: "k", d1: "q + (S - dy * p) / dx", d2: "q + (A2 + dy * p) / dx", d3: "A2 / dx", d4: "k - q" }, ["k > q + dy + 1", "q >= 1", "(10 * S) % 5 == 0", "(100 * d1) % 25 == 0", "(100 * d2) % 25 == 0", "(100 * d3) % 25 == 0"],
        T("A({p}, {q}), B({=p+dx}, {=q+dy}) ve C(0, k) noktaları veriliyor (şekilde A ve B gösterilmiştir). C noktası AB doğrusunun üst tarafındadır ve ABC üçgeninin alanı {S} birimkare olduğuna göre k kaçtır?",
          "The points A({p}, {q}), B({=p+dx}, {=q+dy}) and C(0, k) are given (A and B are shown in the figure). C lies above the line AB and triangle ABC has area {S} square units. What is k?",
          "Gegeben sind A({p}, {q}), B({=p+dx}, {=q+dy}) und C(0, k) (A und B sind abgebildet). C liegt oberhalb der Geraden AB, und das Dreieck ABC hat den Flächeninhalt {S}. Wie groß ist k?"),
        T(["Alan = |{dx} · (k − {q}) + {dy} · {p}| ÷ 2 = {S}.", "C doğrunun üstünde olduğundan ifade pozitiftir: {dx}k − {=dx*q} + {=dy*p} = {=2*S}.", "k = {x}."],
          ["Area = |{dx} · (k − {q}) + {dy} · {p}| ÷ 2 = {S}.", "C is above the line, so the expression is positive: {dx}k − {=dx*q} + {=dy*p} = {=2*S}.", "k = {x}."],
          ["Fläche = |{dx} · (k − {q}) + {dy} · {p}| ÷ 2 = {S}.", "C liegt über der Geraden, also ist der Term positiv: {dx}k − {=dx*q} + {=dy*p} = {=2*S}.", "k = {x}."])),
    ],
  });

  // ---------- 5) Doğrular ve eksenlerle alan ----------
  const EG = "{if:r == s||{if:s == 1|{r}|({=r/s:k})}}x {if:n < 0|− {=0-n}|+ {=n}}";
  SEKIL["mat-10-dogru-eksen-alan"] = [
    (v, f) => duzlem(f, { sinir: [[v.a0 * v.k, 0], [0, v.b0 * v.k]], dogru: [{ p: [v.a0 * v.k, 0], q: [0, v.b0 * v.k], ad: "d" }], nokta: [{ ad: "P", p: [v.a0 * v.j, v.b0 * (v.k - v.j)], d: [1, -1] }] }),
    (v, f) => {
      const cx = v.s * v.u, h = v.r * v.s * v.t, x1 = cx - v.s * v.s * v.t, x2 = cx + v.r * v.r * v.t, C = [cx, h];
      return duzlem(f, { dolgu: [[[x1, 0], [x2, 0], C]], sinir: [[x1, 0], [x2, 0], [cx, h + 1]], dogru: [{ p: [x1, 0], q: C, ad: "d₁" }, { p: C, q: [x2, 0], ad: "d₂" }], dik: [[C, [x1, 0], [x2, 0]]], nokta: [{ ad: "C", p: C, koor: false, d: [1, -1] }] });
    },
    (v, f) => {
      const x0 = v.x0, p = [x0 + v.e, v.m * v.e], vv = x0 + v.w;
      return duzlem(f, { sinir: [[x0, 0], [vv, v.m * v.w]], dogru: [{ p: [x0, 0], q: p, ad: "d′" }, { p: [vv, 0], q: [vv, 1], cls: "dash" }], nokta: [{ ad: "P", p, d: [-1, -1] }] });
    },
    (v, f) => {
      const A = [v.x1, v.y1], B = [v.x2, v.y2], M = [(v.x1 + v.x2) / 2, (v.y1 + v.y2) / 2];
      return duzlem(f, { dolgu: [[[0, 0], A, B]], nokta: [{ ad: "A", p: A, d: [1, 1] }, { ad: "B", p: B, d: [1, -1] }], cizgi: [[[0, 0], A], [A, B], [B, [0, 0]]] });
    },
    (v, f) => {
      const H = [v.hx, v.hy], p = [v.hx + v.t * v.r, v.hy + v.t * v.s];
      return duzlem(f, { sinir: [[0, H[1] + 2], [H[0] + 2, 0]], dogru: [{ p: H, q: [H[0] + v.s, H[1] - v.r], ad: "d" }], nokta: [{ ad: "P", p, d: [1, -1] }] });
    },
  ];
  const KK = (vars, where, text, steps, extra) => ({ ...K(vars, where, text, steps, extra), where: [...distinct(ANS), ...where] });
  add({
    id: "mat-10-dogru-eksen-alan", topic: "mat-analitik",
    ...K({ a0: { min: 1, max: 5 }, b0: { min: 1, max: 5 }, k: { min: 2, max: 4 }, j: { min: 1, max: 3 }, px: "a0 * j", py: "b0 * (k - j)", x: "a0 * b0 * k * k / 2", d1: "a0 * b0 * k * k", d2: "px * py / 2", d3: "(a0 + b0) * k", d4: "px * b0 * k / 2" }, ["j < k", "gcd(a0, b0) == 1", "a0 * k <= 14", "b0 * k <= 12", "a0 != b0"],
      T("P({px}, {py}) noktasından geçen ve eğimi {=0-b0/a0:k} olan d doğrusunun koordinat eksenleriyle oluşturduğu üçgenin alanı kaç birimkaredir?",
        "The line d passes through P({px}, {py}) and has slope {=0-b0/a0:k}. What is the area, in square units, of the triangle it forms with the coordinate axes?",
        "Die Gerade d geht durch P({px}, {py}) und hat die Steigung {=0-b0/a0:k}. Wie groß ist die Fläche des Dreiecks, das sie mit den Koordinatenachsen bildet, in Flächeneinheiten?"),
      T(["Doğrunun denklemi: y − {py} = ({=0-b0/a0:k}) · (x − {px}).", "x = 0 için y = {=b0*k}; y = 0 için x = {=a0*k}.", "Alan = {=a0*k} · {=b0*k} ÷ 2 = {x} birimkare."],
        ["The line: y − {py} = ({=0-b0/a0:k}) · (x − {px}).", "x = 0 gives y = {=b0*k}; y = 0 gives x = {=a0*k}.", "Area = {=a0*k} · {=b0*k} ÷ 2 = {x} square units."],
        ["Die Gerade: y − {py} = ({=0-b0/a0:k}) · (x − {px}).", "x = 0 ergibt y = {=b0*k}; y = 0 ergibt x = {=a0*k}.", "Fläche = {=a0*k} · {=b0*k} ÷ 2 = {x} Flächeneinheiten."]), BK),
    // Kurgular: eğimli doğrunun üçgeni, dik iki doğru, paralel doğru ile düşey doğru, alanı ikiye bölen doğru, en yakın nokta
    scenarios: [
      {},
      K({ i: { min: 1, max: 10 }, r: "pick(i, 1, 1, 2, 1, 3, 3, 4, 2, 3, 1)", s: "pick(i, 1, 2, 1, 3, 1, 4, 3, 3, 2, 4)", u: { min: 1, max: 4 }, t: { min: 1, max: 3 }, h: "r * s * t", cx: "s * u", n: "h - r * u",
          x: "h * (s * s * t + r * r * t) / 2", d1: "h * (s * s * t + r * r * t)", d2: "h * cx / 2", d3: "h * h / 2", d4: "h * (abs(cx - s * s * t) + 1) / 2" }, ["h >= 2", "h <= 12", "n != 0", "abs(n) <= 9", "(r * r + s * s) * t <= 27"],
        T("d₁: y = " + EG + " doğrusu ile ona dik olan d₂ doğrusu, apsisi {cx} olan C noktasında kesişiyor (şekil). d₁, d₂ ve x ekseninin oluşturduğu üçgenin alanı kaç birimkaredir?",
          "The line d₁: y = " + EG + " and a line d₂ perpendicular to it meet at the point C with x-coordinate {cx} (figure). What is the area, in square units, of the triangle formed by d₁, d₂ and the x-axis?",
          "Die Gerade d₁: y = " + EG + " und eine dazu senkrechte Gerade d₂ schneiden sich im Punkt C mit der x-Koordinate {cx} (Abbildung). Wie groß ist die Fläche des Dreiecks aus d₁, d₂ und der x-Achse in Flächeneinheiten?"),
        T(["C'nin ordinatı y = {h}; d₂ doğrusunun eğimi {=0-s/r:k}.", "d₁ x eksenini {=cx-s*s*t}, d₂ ise {=cx+r*r*t} apsisinde keser.", "Alan = {=(r*r+s*s)*t} · {h} ÷ 2 = {x} birimkare."],
          ["The y-coordinate of C is {h}; the slope of d₂ is {=0-s/r:k}.", "d₁ meets the x-axis at x = {=cx-s*s*t}, d₂ at x = {=cx+r*r*t}.", "Area = {=(r*r+s*s)*t} · {h} ÷ 2 = {x} square units."],
          ["Die y-Koordinate von C ist {h}; die Steigung von d₂ ist {=0-s/r:k}.", "d₁ schneidet die x-Achse bei x = {=cx-s*s*t}, d₂ bei x = {=cx+r*r*t}.", "Fläche = {=(r*r+s*s)*t} · {h} ÷ 2 = {x} Flächeneinheiten."]), BK),
      K({ m: { min: 1, max: 3 }, e: { min: 1, max: 3 }, x0: { min: -2, max: 3 }, w: { min: 2, max: 6 }, n: { min: -6, max: 6 }, px: "x0 + e", py: "m * e", vx: "x0 + w",
          x: "m * w * w / 2", d1: "(m * vx + n) * (m * vx + n) / (2 * m)", d2: "m * w * w", d3: "w * py / 2", d4: "m * vx * vx / 2" }, ["x0 != 0", "w != e", "n != 0", "n != 0 - m * x0", "vx > 0", "m * w <= 12"],
        T("y = {if:m == 1||{m}}x {if:n < 0|− {=0-n}|+ {=n}} doğrusuna paralel olan d′ doğrusu P({px}, {py}) noktasından geçiyor. d′ doğrusu, x ekseni ve x = {vx} doğrusu arasında kalan üçgenin alanı kaç birimkaredir?",
          "The line d′ is parallel to y = {if:m == 1||{m}}x {if:n < 0|− {=0-n}|+ {=n}} and passes through P({px}, {py}). What is the area, in square units, of the triangle bounded by d′, the x-axis and the line x = {vx}?",
          "Die Gerade d′ ist parallel zu y = {if:m == 1||{m}}x {if:n < 0|− {=0-n}|+ {=n}} und geht durch P({px}, {py}). Wie groß ist die Fläche des Dreiecks, das d′, die x-Achse und die Gerade x = {vx} begrenzen?"),
        T(["Paralel doğruların eğimi eşittir: d′ için y − {py} = {m}(x − {px}).", "d′ x eksenini x = {x0} noktasında, x = {vx} doğrusunu y = {=m*w} yüksekliğinde keser.", "Alan = {w} · {=m*w} ÷ 2 = {x} birimkare."],
          ["Parallel lines have equal slopes: d′ is y − {py} = {m}(x − {px}).", "d′ meets the x-axis at x = {x0} and the line x = {vx} at height {=m*w}.", "Area = {w} · {=m*w} ÷ 2 = {x} square units."],
          ["Parallele Geraden haben gleiche Steigung: d′ ist y − {py} = {m}(x − {px}).", "d′ schneidet die x-Achse bei x = {x0} und die Gerade x = {vx} in der Höhe {=m*w}.", "Fläche = {w} · {=m*w} ÷ 2 = {x} Flächeneinheiten."]), BK),
      KK({ x1: { min: 4, max: 9 }, y1: { min: 1, max: 3 }, x2: { min: 1, max: 5 }, y2: { min: 4, max: 9 }, x: "(y1 + y2) / (x1 + x2)", d1: "y1 / x1", d2: "y2 / x2", d3: "(y1 / x1 + y2 / x2) / 2", d4: "(y1 + y2) / (x1 - x2)" }, ["x1 > x2", "y2 > y1 + 1"],
        T("Köşeleri O(0, 0), A({x1}, {y1}) ve B({x2}, {y2}) olan üçgeni, başlangıç noktasından geçen bir doğru alanları eşit iki parçaya ayırıyor (üçgen şekildedir). Bu doğrunun eğimi kaçtır?",
          "A line through the origin splits the triangle with vertices O(0, 0), A({x1}, {y1}) and B({x2}, {y2}) into two parts of equal area (the triangle is shown). What is the slope of this line?",
          "Eine Ursprungsgerade teilt das Dreieck mit den Ecken O(0, 0), A({x1}, {y1}) und B({x2}, {y2}) in zwei flächengleiche Teile (Abbildung). Welche Steigung hat diese Gerade?"),
        T(["Alanı eşit bölmek için doğru, O'nun karşısındaki [AB] kenarının orta noktasından geçmelidir.", "[AB] orta noktası: x = {=(x1+x2)/2}; y = {=(y1+y2)/2}.", "Eğim = {=(y1+y2)/(x1+x2):k}."],
          ["To halve the area the line must pass through the midpoint of [AB], the side opposite O.", "Midpoint of [AB]: x = {=(x1+x2)/2}; y = {=(y1+y2)/2}.", "Slope = {=(y1+y2)/(x1+x2):k}."],
          ["Um die Fläche zu halbieren, muss die Gerade durch den Mittelpunkt von [AB] gehen, der O gegenüberliegt.", "Mittelpunkt von [AB]: x = {=(x1+x2)/2}; y = {=(y1+y2)/2}.", "Steigung = {=(y1+y2)/(x1+x2):k}."]), { kesir: true }),
      K({ i: { min: 1, max: 8 }, r: "pick(i, 1, 1, 2, 1, 3, 3, 4, 2)", s: "pick(i, 1, 2, 1, 3, 1, 4, 3, 3)", hx: { min: 1, max: 6 }, hy: { min: 1, max: 6 }, t: { min: 1, max: 2 }, px: "hx + t * r", py: "hy + t * s", c: "r * hx + s * hy",
          x: "hx + hy", d1: "px + py", d2: "px + (c - r * px) / s", d3: "(c - s * py) / r + py", d4: "c" }, ["px <= 12", "py <= 11"],
        T("d: {if:r == 1||{r}}x + {if:s == 1||{s}}y = {c} doğrusu üzerinde P({px}, {py}) noktasına en yakın nokta H(a, b) olduğuna göre a + b kaçtır?",
          "H(a, b) is the point of the line d: {if:r == 1||{r}}x + {if:s == 1||{s}}y = {c} closest to P({px}, {py}). What is a + b?",
          "H(a, b) ist der Punkt der Geraden d: {if:r == 1||{r}}x + {if:s == 1||{s}}y = {c}, der P({px}, {py}) am nächsten liegt. Wie groß ist a + b?"),
        T(["En yakın nokta, P'den d'ye inilen dikmenin ayağıdır; dikmenin eğimi {=s/r:k}.", "Dikme: y − {py} = ({=s/r:k}) · (x − {px}). d ile kesişimi H({hx}, {hy}).", "a + b = {x}."],
          ["The closest point is the foot of the perpendicular from P to d; its slope is {=s/r:k}.", "Perpendicular: y − {py} = ({=s/r:k}) · (x − {px}). It meets d at H({hx}, {hy}).", "a + b = {x}."],
          ["Der nächste Punkt ist der Fußpunkt des Lotes von P auf d; dessen Steigung ist {=s/r:k}.", "Lot: y − {py} = ({=s/r:k}) · (x − {px}). Es schneidet d in H({hx}, {hy}).", "a + b = {x}."])),
    ],
  });

  // ---------- 6) Açık uçlu: koordinat düzleminde konum problemleri ----------
  const L3 = (tr, en, de) => ({ tr, en, de });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, answer, text, solution, ...(extra || {}) });
  const kismi = (...t) => [{ points: 1, text: L3(...t) }];
  const metin = (text, model, rubrik) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubrik.map((r) => ({ points: 1, text: L3(...r) })) });
  // eğim yazımı: pay/payda kesri
  const KR = (ifade) => "{=" + ifade + ":k}";

  // k1: park. Yol AB, yönü (u, s); C'den yola en kısa patika. H = A + m(u,s), B = A + n(u,s), C = H + t(−s,u)
  const parkParts = [
    num(2, "s / u", L3("Yolun (AB doğrusunun) eğimi kaçtır?", "What is the slope of the path (line AB)?", "Welche Steigung hat der Weg (die Gerade AB)?"),
      L3("Eğim = ({by} − {ay}) ÷ ({bx} − {ax}) = " + KR("s/u") + ".", "Slope = ({by} − {ay}) ÷ ({bx} − {ax}) = " + KR("s/u") + ".", "Steigung = ({by} − {ay}) ÷ ({bx} − {ax}) = " + KR("s/u") + "."), { kesir: true }),
    num(2, "cy + u * cx / s", L3("Çeşmeden yola en kısa patikanın doğrusu y eksenini hangi ordinatlı noktada keser?", "At which y-coordinate does the line of the shortest footpath from the fountain to the path cross the y-axis?", "Bei welcher y-Koordinate schneidet die Gerade des kürzesten Pfades vom Brunnen zum Weg die y-Achse?"),
      L3("Patika yola diktir; eğimi " + KR("0-u/s") + ". y − {cy} = (" + KR("0-u/s") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}) doğrusunda x = 0 için y = " + KR("cy+u*cx/s") + ".", "The footpath is perpendicular to the path; its slope is " + KR("0-u/s") + ". Setting x = 0 in y − {cy} = (" + KR("0-u/s") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}) gives y = " + KR("cy+u*cx/s") + ".", "Der Pfad steht senkrecht auf dem Weg; seine Steigung ist " + KR("0-u/s") + ". Mit x = 0 in y − {cy} = (" + KR("0-u/s") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}) folgt y = " + KR("cy+u*cx/s") + "."),
      { kesir: true, partial: kismi("Dik doğrunun eğimini doğru bulur.", "Finds the slope of the perpendicular correctly.", "Bestimmt die Steigung der Senkrechten richtig.") }),
    num(2, "(ax + m * u) + (ay + m * s)", L3("Patikanın yola ulaştığı H(a, b) noktası için a + b kaçtır?", "The footpath reaches the path at H(a, b). What is a + b?", "Der Pfad trifft den Weg in H(a, b). Wie groß ist a + b?"),
      L3("AB doğrusu ile dikmenin kesişimi H({=ax+m*u}, {=ay+m*s}); a + b = {=ax+ay+m*(u+s)}.", "The perpendicular meets line AB at H({=ax+m*u}, {=ay+m*s}); a + b = {=ax+ay+m*(u+s)}.", "Die Senkrechte schneidet AB in H({=ax+m*u}, {=ay+m*s}); a + b = {=ax+ay+m*(u+s)}."),
      { partial: kismi("AB doğrusunun denklemini yazar.", "Writes the equation of line AB.", "Stellt die Gleichung der Geraden AB auf.") }),
    num(2, "5 * t", L3("Bu en kısa patikanın uzunluğu kaç birimdir?", "How long is this shortest footpath, in units?", "Wie lang ist dieser kürzeste Pfad in Einheiten?"),
      L3("|CH| = √(({cx} − {=ax+m*u})² + ({cy} − {=ay+m*s})²) = {=5*t}.", "|CH| = √(({cx} − {=ax+m*u})² + ({cy} − {=ay+m*s})²) = {=5*t}.", "|CH| = √(({cx} − {=ax+m*u})² + ({cy} − {=ay+m*s})²) = {=5*t}.")),
    metin(["Çeşmeden yola giden en kısa patikanın neden yola dik olduğunu Pisagor teoremiyle açıklayınız.", "Using the Pythagorean theorem, explain why the shortest footpath from the fountain is perpendicular to the path.", "Erkläre mit dem Satz des Pythagoras, warum der kürzeste Pfad vom Brunnen senkrecht auf dem Weg steht."],
      ["Yol üzerinde H dışında bir K noktası alınırsa CHK üçgeni H açısı dik olan bir dik üçgendir: |CK|² = |CH|² + |HK|². |HK| > 0 olduğundan |CK| > |CH| olur; yani dik uzaklıktan kısa bir yol yoktur.", "For any other point K on the path, triangle CHK has a right angle at H: |CK|² = |CH|² + |HK|². Since |HK| > 0, |CK| > |CH|, so no route is shorter than the perpendicular.", "Für jeden anderen Punkt K des Weges ist das Dreieck CHK bei H rechtwinklig: |CK|² = |CH|² + |HK|². Wegen |HK| > 0 ist |CK| > |CH|; kürzer als die Senkrechte geht es also nicht."],
      [["H'den farklı bir K noktası alıp CHK dik üçgenini kurar.", "Takes a point K other than H and forms the right triangle CHK.", "Wählt einen Punkt K ≠ H und bildet das rechtwinklige Dreieck CHK."], ["Hipotenüsün dik kenardan uzun olduğunu belirterek sonuca varır.", "Concludes that the hypotenuse is longer than the leg.", "Folgert, dass die Hypotenuse länger als die Kathete ist."]]),
  ];
  const parkVars = { i: { min: 1, max: 2 }, u: "pick(i, 4, 3)", s: "pick(i, 3, 4)", ax: { min: 0, max: 3 }, ay: { min: 2, max: 4 }, m: { min: 1, max: 2 }, j: { min: 1, max: 2 }, t: { min: 1, max: 2 },
    bx: "ax + (m + j) * u", by: "ay + (m + j) * s", cx: "ax + m * u - t * s", cy: "ay + m * s + t * u" };
  const parkFig = (v, f) => duzlem(f, { nokta: [{ ad: "A", p: [v.ax, v.ay], d: [1, 1] }, { ad: "B", p: [v.bx, v.by], d: [1, 1] }, { ad: "C", p: [v.cx, v.cy], d: [1, -1] }], cizgi: [[[v.ax, v.ay], [v.bx, v.by]]] });

  // k2: liman. A-B rotasına C'deki fenerden geçen paralel rota; iki rota arası uzaklık 5t
  const limanParts = [
    num(2, "s / u", L3("Birinci feribotun rotasının (AB doğrusu) eğimi kaçtır?", "What is the slope of the first ferry's route (line AB)?", "Welche Steigung hat die Route der ersten Fähre (Gerade AB)?"),
      L3("Eğim = ({by} − {ay}) ÷ ({bx} − {ax}) = " + KR("s/u") + ".", "Slope = ({by} − {ay}) ÷ ({bx} − {ax}) = " + KR("s/u") + ".", "Steigung = ({by} − {ay}) ÷ ({bx} − {ax}) = " + KR("s/u") + "."), { kesir: true }),
    num(2, "cy - s * cx / u", L3("İkinci rotanın doğrusu y eksenini hangi ordinatlı noktada keser?", "At which y-coordinate does the line of the second route cross the y-axis?", "Bei welcher y-Koordinate schneidet die Gerade der zweiten Route die y-Achse?"),
      L3("Paralel rotaların eğimi eşittir: y − {cy} = (" + KR("s/u") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}). x = 0 için y = " + KR("cy-s*cx/u") + ".", "Parallel routes have equal slopes: y − {cy} = (" + KR("s/u") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}). For x = 0, y = " + KR("cy-s*cx/u") + ".", "Parallele Routen haben gleiche Steigung: y − {cy} = (" + KR("s/u") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}). Für x = 0 ist y = " + KR("cy-s*cx/u") + "."),
      { kesir: true, partial: kismi("Paralel doğruların eğimlerinin eşit olduğunu kullanır.", "Uses that parallel lines have equal slopes.", "Nutzt, dass parallele Geraden gleiche Steigung haben.") }),
    num(2, "cx - u * cy / s", L3("İkinci rota x ekseni olarak alınan kıyı çizgisini hangi apsisli noktada keser?", "At which x-coordinate does the second route cross the coastline, taken as the x-axis?", "Bei welcher x-Koordinate schneidet die zweite Route die Küstenlinie (x-Achse)?"),
      L3("y = 0 yazılırsa 0 − {cy} = (" + KR("s/u") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}), buradan x = " + KR("cx-u*cy/s") + ".", "Put y = 0: 0 − {cy} = (" + KR("s/u") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}), so x = " + KR("cx-u*cy/s") + ".", "Mit y = 0: 0 − {cy} = (" + KR("s/u") + ") · (x {if:cx < 0|+ {=0-cx}|− {cx}}), also x = " + KR("cx-u*cy/s") + "."), { kesir: true }),
    num(2, "5 * t", L3("İki rota arasındaki uzaklık kaç deniz milidir?", "What is the distance between the two routes, in nautical miles?", "Wie groß ist der Abstand der beiden Routen in Seemeilen?"),
      L3("C'den AB'ye inilen dikmenin ayağı H({=ax+m*u}, {=ay+m*s}); |CH| = {=5*t}.", "The foot of the perpendicular from C to AB is H({=ax+m*u}, {=ay+m*s}); |CH| = {=5*t}.", "Der Lotfußpunkt von C auf AB ist H({=ax+m*u}, {=ay+m*s}); |CH| = {=5*t}."),
      { partial: kismi("C'den AB'ye dik doğruyu kurar.", "Sets up the perpendicular from C to AB.", "Stellt die Senkrechte von C auf AB auf.") }),
    metin(["İki feribotun rotaları uzatıldığında kesişir mi? Eğimleri kullanarak açıklayınız.", "If the two routes are extended, do they ever meet? Explain using their slopes.", "Schneiden sich die beiden verlängerten Routen? Erkläre mithilfe der Steigungen."],
      ["İki rotanın eğimi de aynıdır ve C noktası AB doğrusu üzerinde değildir; bu yüzden doğrular çakışık değil, paraleldir. Paralel doğrular kesişmez: aynı x için iki doğrunun y değerleri arasındaki fark sabit ve sıfırdan farklıdır.", "Both routes have the same slope and C does not lie on line AB, so the lines are parallel and not identical. Parallel lines never meet: for equal x, the difference of the y-values is constant and non-zero.", "Beide Routen haben dieselbe Steigung, und C liegt nicht auf AB; die Geraden sind also parallel und nicht identisch. Sie schneiden sich nie: Bei gleichem x ist die Differenz der y-Werte konstant und nicht null."],
      [["Eğimlerin eşit olduğunu belirtir.", "States that the slopes are equal.", "Nennt die Gleichheit der Steigungen."], ["Doğruların çakışmadığını gösterip kesişmedikleri sonucuna varır.", "Shows the lines do not coincide and concludes they never meet.", "Zeigt, dass die Geraden nicht zusammenfallen, und folgert, dass sie sich nie schneiden."]]),
  ];
  const limanVars = { i: { min: 1, max: 2 }, u: "pick(i, 4, 3)", s: "pick(i, 3, 4)", ax: { min: 1, max: 4 }, ay: { min: 2, max: 4 }, m: { min: 1, max: 2 }, j: { min: 1, max: 2 }, t: { min: 1, max: 2 },
    bx: "ax + (m + j) * u", by: "ay + (m + j) * s", cx: "ax + m * u - t * s", cy: "ay + m * s + t * u" };
  const limanFig = (v, f) => duzlem(f, { nokta: [{ ad: "A", p: [v.ax, v.ay], d: [1, 1] }, { ad: "B", p: [v.bx, v.by], d: [1, 1] }, { ad: "C", p: [v.cx, v.cy], d: [1, -1] }], dogru: [{ p: [v.ax, v.ay], q: [v.bx, v.by], cls: "ln" }] });

  // k3: sahne. A(0,0) ve B(w,0) köşelerinden ışınlar P(px,py)'de kesişir
  const sahneParts = [
    num(2, "w * q / (p + q)", L3("İki ışının kesiştiği noktanın apsisi kaçtır?", "What is the x-coordinate of the point where the two beams cross?", "Welche x-Koordinate hat der Schnittpunkt der beiden Strahlen?"),
      L3("y = {if:p == 1||{p}}x ile y = {if:q == 1||{q} · }({w} − x) eşitlenir: {if:p == 1||{p}}x = {=q*w} − {if:q == 1||{q}}x, x = {=w*q/(p+q)}.", "Set y = {if:p == 1||{p}}x equal to y = {if:q == 1||{q} · }({w} − x): {if:p == 1||{p}}x = {=q*w} − {if:q == 1||{q}}x, x = {=w*q/(p+q)}.", "Setze y = {if:p == 1||{p}}x gleich y = {if:q == 1||{q} · }({w} − x): {if:p == 1||{p}}x = {=q*w} − {if:q == 1||{q}}x, x = {=w*q/(p+q)}."),
      { partial: kismi("İki ışının doğru denklemlerini yazar.", "Writes the equations of the two beam lines.", "Stellt die Gleichungen beider Strahlen auf.") }),
    num(2, "p * w * q / (p + q)", L3("Kesişim noktasının ön kenara uzaklığı kaç metredir?", "How far is the crossing point from the front edge, in metres?", "Wie weit ist der Schnittpunkt von der Vorderkante entfernt, in Metern?"),
      L3("Uzaklık ordinattır: y = {p} · {=w*q/(p+q)} = {=p*w*q/(p+q)}.", "The distance is the y-coordinate: y = {p} · {=w*q/(p+q)} = {=p*w*q/(p+q)}.", "Der Abstand ist die y-Koordinate: y = {p} · {=w*q/(p+q)} = {=p*w*q/(p+q)}.")),
    num(2, "w * p * w * q / (p + q) / 2", L3("İki ışın ile ön kenarın oluşturduğu üçgen kaç metrekaredir?", "What is the area of the triangle formed by the two beams and the front edge, in square metres?", "Wie groß ist das Dreieck aus den beiden Strahlen und der Vorderkante in Quadratmetern?"),
      L3("Alan = {w} · {=p*w*q/(p+q)} ÷ 2 = {=w*p*w*q/(p+q)/2}.", "Area = {w} · {=p*w*q/(p+q)} ÷ 2 = {=w*p*w*q/(p+q)/2}.", "Fläche = {w} · {=p*w*q/(p+q)} ÷ 2 = {=w*p*w*q/(p+q)/2}.")),
    num(2, "0 - 1 / p", L3("A'dan çıkan ışına dik olan bir doğrunun eğimi kaçtır?", "What is the slope of a line perpendicular to the beam from A?", "Welche Steigung hat eine Gerade, die auf dem Strahl aus A senkrecht steht?"),
      L3("Dik doğruların eğimleri çarpımı −1'dir: eğim = " + KR("0-1/p") + ".", "Slopes of perpendicular lines multiply to −1: slope = " + KR("0-1/p") + ".", "Das Produkt senkrechter Steigungen ist −1: Steigung = " + KR("0-1/p") + "."), { kesir: true }),
    metin(["B köşesindeki ışık, ışını A'dan çıkan ışına paralel olacak biçimde çevrilirse iki ışın kesişir mi? Açıklayınız.", "If the lamp at B is turned so that its beam is parallel to the beam from A, will the beams cross? Explain.", "Wird die Lampe in B so gedreht, dass ihr Strahl parallel zum Strahl aus A verläuft: Kreuzen sich die Strahlen dann? Erkläre."],
      ["Paralel olması için B'den çıkan ışının eğimi A'dan çıkanın eğimine, yani {p} sayısına eşit olmalıdır. Doğruların denklemleri y = {if:p == 1||{p}}x ve y = {p} · (x − {w}) olur; {if:p == 1||{p}}x = {if:p == 1||{p}}x − {=p*w} eşitliği hiçbir x için sağlanmaz. Bu yüzden ışınlar kesişmez.", "Its slope must equal that of the beam from A, namely {p}. The lines are y = {if:p == 1||{p}}x and y = {p} · (x − {w}); {if:p == 1||{p}}x = {if:p == 1||{p}}x − {=p*w} holds for no x, so the beams never cross.", "Seine Steigung muss gleich der des Strahls aus A sein, also {p}. Die Geraden sind y = {if:p == 1||{p}}x und y = {p} · (x − {w}); {if:p == 1||{p}}x = {if:p == 1||{p}}x − {=p*w} gilt für kein x, also kreuzen sie sich nie."],
      [["Paralellik için eğimlerin eşit olması gerektiğini belirtir.", "States that parallel lines need equal slopes.", "Nennt gleiche Steigungen als Bedingung für Parallelität."], ["Ortak çözümün olmadığını denklemle gösterir.", "Shows with the equations that there is no common solution.", "Zeigt mit den Gleichungen, dass es keine gemeinsame Lösung gibt."]]),
  ];
  const sahneVars = { p: { min: 1, max: 3 }, q: { min: 1, max: 3 }, k: { min: 2, max: 4 }, w: "(p + q) * k" };
  const sahneFig = (v, f) => duzlem(f, { nokta: [{ ad: "A", p: [0, 0], koor: false, d: [-1, -1] }, { ad: "B", p: [v.w, 0], d: [1, -1] }], sinir: [[0, (v.p * v.w * v.q) / (v.p + v.q) + 2]],
    dogru: [{ p: [0, 0], q: [1, v.p], cls: "ln" }, { p: [v.w, 0], q: [v.w - 1, v.q], cls: "ln" }], cizgi: [[[0, 0], [v.w, 0]]] });

  // k4: depo robotu. A→B yolunun P noktası |AP| = 2|PB|; C şarj noktası P'den yola dik yönde
  const robotParts = [
    num(2, "(ax + 2 * u) + (ay + 2 * s)", L3("Robot yolun |AP| = 2|PB| olan P(a, b) noktasında duruyor. a + b kaçtır?", "The robot stops at P(a, b) on its path with |AP| = 2|PB|. What is a + b?", "Der Roboter hält auf seinem Weg in P(a, b) mit |AP| = 2|PB|. Wie groß ist a + b?"),
      L3("P = A + (2/3) · (B − A) = ({=ax+2*u}, {=ay+2*s}); a + b = {=ax+ay+2*(u+s)}.", "P = A + (2/3) · (B − A) = ({=ax+2*u}, {=ay+2*s}); a + b = {=ax+ay+2*(u+s)}.", "P = A + (2/3) · (B − A) = ({=ax+2*u}, {=ay+2*s}); a + b = {=ax+ay+2*(u+s)}."),
      { partial: kismi("P noktasının A'dan B'ye yolun üçte ikisinde olduğunu yazar.", "Writes that P is two thirds of the way from A to B.", "Schreibt, dass P zwei Drittel des Weges von A nach B liegt.") }),
    num(2, "0 - u / s", L3("CP doğrusunun eğimi kaçtır?", "What is the slope of the line CP?", "Welche Steigung hat die Gerade CP?"),
      L3("Eğim = ({=ay+2*s} − {cy}) ÷ ({=ax+2*u} − {cx}) = " + KR("0-u/s") + ".", "Slope = ({=ay+2*s} − {cy}) ÷ ({=ax+2*u} − {cx}) = " + KR("0-u/s") + ".", "Steigung = ({=ay+2*s} − {cy}) ÷ ({=ax+2*u} − {cx}) = " + KR("0-u/s") + "."), { kesir: true }),
    num(2, "5 * t", L3("P noktasından C şarj istasyonuna düz gidilirse kaç metre yol alınır?", "How many metres is the straight way from P to the charging station C?", "Wie viele Meter sind es geradeaus von P zur Ladestation C?"),
      L3("|PC| = √(({=ax+2*u} − {cx})² + ({=ay+2*s} − {cy})²) = {=5*t}.", "|PC| = √(({=ax+2*u} − {cx})² + ({=ay+2*s} − {cy})²) = {=5*t}.", "|PC| = √(({=ax+2*u} − {cx})² + ({=ay+2*s} − {cy})²) = {=5*t}.")),
    num(2, "15 * 5 * t / 2", L3("A, B ve C noktalarının oluşturduğu üçgen kaç metrekaredir?", "What is the area of triangle ABC, in square metres?", "Wie groß ist das Dreieck ABC in Quadratmetern?"),
      L3("|AB| = 15 ve CP ⟂ AB olduğundan alan = 15 · {=5*t} ÷ 2 = {=75*t/2}.", "|AB| = 15 and CP ⟂ AB, so the area is 15 · {=5*t} ÷ 2 = {=75*t/2}.", "|AB| = 15 und CP ⟂ AB, also Fläche = 15 · {=5*t} ÷ 2 = {=75*t/2}."),
      { partial: kismi("Taban olarak |AB| uzunluğunu hesaplar.", "Computes |AB| as the base.", "Berechnet |AB| als Grundseite.") }),
    metin(["Robotun C istasyonuna en az yolla gitmek için yolun neresinden ayrılması gerektiğini eğimleri kullanarak açıklayınız.", "Using slopes, explain at which point of its path the robot should turn off to reach C by the shortest way.", "Erkläre mithilfe der Steigungen, an welcher Stelle der Roboter abbiegen sollte, um C auf kürzestem Weg zu erreichen."],
      ["AB doğrusunun eğimi ile CP doğrusunun eğiminin çarpımı −1'dir; yani CP yola diktir. Bir noktanın bir doğruya en kısa uzaklığı dikme boyunca olduğundan robot P noktasında ayrılmalıdır.", "The slopes of AB and CP multiply to −1, so CP is perpendicular to the path. The shortest distance from a point to a line is along the perpendicular, so the robot should turn off at P.", "Das Produkt der Steigungen von AB und CP ist −1, also steht CP senkrecht auf dem Weg. Der kürzeste Abstand eines Punktes zu einer Geraden verläuft längs des Lotes, also sollte der Roboter in P abbiegen."],
      [["Eğimler çarpımının −1 olduğunu gösterir.", "Shows that the product of the slopes is −1.", "Zeigt, dass das Produkt der Steigungen −1 ist."], ["Dikmenin en kısa yol olduğunu belirtip P noktasını seçer.", "States that the perpendicular is the shortest way and chooses P.", "Nennt das Lot als kürzesten Weg und wählt P."]]),
  ];
  const robotVars = { i: { min: 1, max: 2 }, u: "pick(i, 4, 3)", s: "pick(i, 3, 4)", ax: { min: 0, max: 4 }, ay: { min: 0, max: 3 }, t: { min: 1, max: 2 },
    bx: "ax + 3 * u", by: "ay + 3 * s", cx: "ax + 2 * u - t * s", cy: "ay + 2 * s + t * u" };
  const robotFig = (v, f) => duzlem(f, { nokta: [{ ad: "A", p: [v.ax, v.ay], d: [1, 1] }, { ad: "B", p: [v.bx, v.by], d: [1, 1] }, { ad: "C", p: [v.cx, v.cy], d: [1, -1] }], cizgi: [[[v.ax, v.ay], [v.bx, v.by]]] });

  // k5: kamp alanı. A(x0,y0), B(x0+g,y0), C(x0+d, y0+h): taban yatay
  const kampParts = [
    num(2, "g * h / 2", L3("Üç çadırın oluşturduğu üçgenin alanı kaç metrekaredir?", "What is the area of the triangle formed by the three tents, in square metres?", "Wie groß ist das Dreieck aus den drei Zelten in Quadratmetern?"),
      L3("Taban |AB| = {g}, C'nin AB'ye uzaklığı {=cy-ay}: alan = {g} · {=cy-ay} ÷ 2 = {=g*h/2}.", "Base |AB| = {g}, distance of C from AB is {=cy-ay}: area = {g} · {=cy-ay} ÷ 2 = {=g*h/2}.", "Grundseite |AB| = {g}, Abstand von C zu AB ist {=cy-ay}: Fläche = {g} · {=cy-ay} ÷ 2 = {=g*h/2}.")),
    num(2, "(cy - ay) / (cx - ax)", L3("A ve C çadırlarından geçen patikanın eğimi kaçtır?", "What is the slope of the trail through tents A and C?", "Welche Steigung hat der Pfad durch die Zelte A und C?"),
      L3("Eğim = ({cy} − {ay}) ÷ ({cx} − {ax}) = " + KR("h/d") + ".", "Slope = ({cy} − {ay}) ÷ ({cx} − {ax}) = " + KR("h/d") + ".", "Steigung = ({cy} − {ay}) ÷ ({cx} − {ax}) = " + KR("h/d") + "."), { kesir: true }),
    num(2, "ay - d * (ax - bx) / h", L3("B çadırından AC patikasına dik bir ikinci patika açılırsa bu patikanın doğrusu x = {ax} doğrusunu hangi ordinatta keser?", "A second trail is made from B perpendicular to trail AC. At which y-coordinate does its line cross the line x = {ax}?", "Von B wird ein zweiter Pfad senkrecht zu AC angelegt. Bei welcher y-Koordinate schneidet seine Gerade die Gerade x = {ax}?"),
      L3("Eğim " + KR("0-d/h") + "; y − {by} = (" + KR("0-d/h") + ") · (x {if:bx < 0|+ {=0-bx}|− {bx}}). x = {ax} için y = " + KR("ay+d*g/h") + ".", "Slope " + KR("0-d/h") + "; y − {by} = (" + KR("0-d/h") + ") · (x {if:bx < 0|+ {=0-bx}|− {bx}}). For x = {ax}, y = " + KR("ay+d*g/h") + ".", "Steigung " + KR("0-d/h") + "; y − {by} = (" + KR("0-d/h") + ") · (x {if:bx < 0|+ {=0-bx}|− {bx}}). Für x = {ax} ist y = " + KR("ay+d*g/h") + "."),
      { kesir: true, partial: kismi("Dik doğrunun eğimini bulur.", "Finds the slope of the perpendicular.", "Bestimmt die Steigung der Senkrechten.") }),
    num(2, "(ax + bx + cx) / 3 + (ay + by + cy) / 3", L3("Ortak su bidonu üçgenin ağırlık merkezi G(a, b) noktasına konacaktır. a + b kaçtır?", "The shared water tank goes at the centroid G(a, b) of the triangle. What is a + b?", "Der gemeinsame Wasserbehälter kommt in den Schwerpunkt G(a, b) des Dreiecks. Wie groß ist a + b?"),
      L3("G = (({ax} + {bx} + {cx}) ÷ 3, ({ay} + {by} + {cy}) ÷ 3); a + b = " + KR("(ax+bx+cx+ay+by+cy)/3") + ".", "G = (({ax} + {bx} + {cx}) ÷ 3, ({ay} + {by} + {cy}) ÷ 3); a + b = " + KR("(ax+bx+cx+ay+by+cy)/3") + ".", "G = (({ax} + {bx} + {cx}) ÷ 3, ({ay} + {by} + {cy}) ÷ 3); a + b = " + KR("(ax+bx+cx+ay+by+cy)/3") + "."), { kesir: true }),
    metin(["C çadırı AB'ye paralel bir doğru boyunca kaydırılırsa üçgenin alanı değişir mi? Açıklayınız.", "If tent C is moved along a line parallel to AB, does the area of the triangle change? Explain.", "Wird das Zelt C längs einer Parallelen zu AB verschoben: Ändert sich die Dreiecksfläche? Erkläre."],
      ["AB'ye paralel bir doğru üzerindeki her noktanın AB'ye uzaklığı aynıdır. Üçgenin tabanı |AB| = {g} ve yüksekliği {=cy-ay} değişmediği için alan yine {=g*h/2} olur; yalnız üçgenin biçimi ve diğer kenar uzunlukları değişir.", "Every point of a line parallel to AB has the same distance from AB. The base |AB| = {g} and the height {=cy-ay} stay the same, so the area is still {=g*h/2}; only the shape and the other side lengths change.", "Jeder Punkt einer Parallelen zu AB hat denselben Abstand von AB. Grundseite |AB| = {g} und Höhe {=cy-ay} bleiben gleich, also ist die Fläche weiter {=g*h/2}; nur die Form und die anderen Seitenlängen ändern sich."],
      [["Paralel doğru üzerinde yüksekliğin sabit kaldığını belirtir.", "States that the height stays constant on the parallel line.", "Nennt die konstante Höhe auf der Parallelen."], ["Taban ve yükseklik aynı kaldığı için alanın değişmediği sonucuna varır.", "Concludes that the area is unchanged because base and height are the same.", "Folgert aus gleicher Grundseite und Höhe, dass die Fläche gleich bleibt."]]),
  ];
  const kampVars = { ax: { min: 0, max: 3 }, ay: { min: 0, max: 3 }, g: { min: 6, max: 10 }, d: { min: 1, max: 4 }, h: { min: 3, max: 7 }, bx: "ax + g", by: "ay", cx: "ax + d", cy: "ay + h" };
  const kampFig = (v, f) => duzlem(f, { nokta: [{ ad: "A", p: [v.ax, v.ay], d: [-1, -1] }, { ad: "B", p: [v.bx, v.by], d: [1, -1] }, { ad: "C", p: [v.cx, v.cy] }], cizgi: [[[v.ax, v.ay], [v.bx, v.by]], [[v.bx, v.by], [v.cx, v.cy]], [[v.ax, v.ay], [v.cx, v.cy]]] });

  const giris = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  QB.add({
    id: "yazili-mat-10-koordinat-park", subject: "matematik", type: "yazili", grade: 10, level: 3, topic: "mat-analitik",
    skills: ["model", "hesap", "gerekce"],
    parts: parkParts,
    scenarios: [
      { vars: parkVars, parts: parkParts, figure: parkFig,
        text: giris("Bir parkın koordinat düzlemine çizilmiş planında düz yürüyüş yolu A({ax}, {ay}) ve B({bx}, {by}) noktalarından geçiyor. C({cx}, {cy}) noktasındaki çeşmeden yola en kısa patika döşenecektir.",
          "On a park plan drawn in the coordinate plane, a straight walkway runs through A({ax}, {ay}) and B({bx}, {by}). The shortest footpath is to be laid from the fountain at C({cx}, {cy}) to the walkway.",
          "Auf einem im Koordinatensystem gezeichneten Parkplan verläuft ein gerader Weg durch A({ax}, {ay}) und B({bx}, {by}). Vom Brunnen in C({cx}, {cy}) soll der kürzeste Pfad zum Weg angelegt werden.") },
      { vars: limanVars, parts: limanParts, figure: limanFig,
        text: giris("Deniz mili birimli bir liman haritasında birinci feribot A({ax}, {ay}) ve B({bx}, {by}) iskelelerinden geçen düz rotada gidiyor. İkinci feribot ise C({cx}, {cy}) noktasındaki fenerin yanından geçen ve birinci rotaya paralel olan rotayı izliyor.",
          "On a harbour chart in nautical miles, the first ferry follows the straight route through the piers A({ax}, {ay}) and B({bx}, {by}). The second ferry follows the route that passes the lighthouse at C({cx}, {cy}) and is parallel to the first.",
          "Auf einer Hafenkarte in Seemeilen fährt die erste Fähre auf der geraden Route durch die Anleger A({ax}, {ay}) und B({bx}, {by}). Die zweite Fähre folgt der Route, die am Leuchtturm in C({cx}, {cy}) vorbeiführt und zur ersten parallel ist.") },
      { vars: sahneVars, parts: sahneParts, figure: sahneFig,
        text: giris("Metre birimli bir tiyatro sahnesi planında ön kenar x eksenidir. A(0, 0) köşesindeki ışık, y = {if:p == 1||{p}}x doğrusu boyunca; B({w}, 0) köşesindeki ışık ise eğimi −{q} olan bir doğru boyunca sahneye vuruyor.",
          "On a theatre stage plan in metres the front edge is the x-axis. The lamp at corner A(0, 0) shines along the line y = {if:p == 1||{p}}x, and the lamp at B({w}, 0) along a line with slope −{q}.",
          "Auf einem Bühnenplan in Metern ist die Vorderkante die x-Achse. Die Lampe in der Ecke A(0, 0) leuchtet entlang der Geraden y = {if:p == 1||{p}}x, die Lampe in B({w}, 0) entlang einer Geraden mit der Steigung −{q}.") },
      { vars: robotVars, parts: robotParts, figure: robotFig,
        text: giris("Metre birimli bir depo planında taşıma robotu A({ax}, {ay}) noktasından B({bx}, {by}) noktasına düz gidiyor. Robotun şarj istasyonu C({cx}, {cy}) noktasındadır.",
          "On a warehouse plan in metres, a transport robot drives straight from A({ax}, {ay}) to B({bx}, {by}). Its charging station is at C({cx}, {cy}).",
          "Auf einem Lagerplan in Metern fährt ein Transportroboter geradeaus von A({ax}, {ay}) nach B({bx}, {by}). Seine Ladestation liegt in C({cx}, {cy}).") },
      { vars: kampVars, parts: kampParts, figure: kampFig,
        text: giris("Metre birimli bir kamp alanı planında üç çadır A({ax}, {ay}), B({bx}, {by}) ve C({cx}, {cy}) noktalarına kurulmuştur.",
          "On a campsite plan in metres, three tents are pitched at A({ax}, {ay}), B({bx}, {by}) and C({cx}, {cy}).",
          "Auf einem Zeltplatzplan in Metern stehen drei Zelte in A({ax}, {ay}), B({bx}, {by}) und C({cx}, {cy}).") },
    ],
  });
})();
