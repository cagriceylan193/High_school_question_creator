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
    s.add(f.text(O[0] + 10, P([0, y1])[1] - 8, "y", { size: 11 }));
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
    const xx = P([x1, 0])[0] + 14;
    s.add(f.text(xx, bos(xx, O[1] - 7) ? O[1] - 7 : O[1] + 10, "x", { size: 11 }));
    if (bos(O[0] - 7, O[1] + 9)) s.add(f.text(O[0] - 7, O[1] + 9, "O", { size: 9, cls: "mut" }));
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
          x: "c", d1: "sqrt((ax - bx) * (ax - bx) + (ay - by) * (ay - by))", d2: "c * c", d3: "u + s", d4: "2 * c / 3" }, ["ax >= 0", "by >= 0", "cy >= 0", "sgn * u * n - s * m != 0"],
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
        T(["Alanı eşit bölmek için doğru, O'nun karşısındaki [AB] kenarının orta noktasından geçmelidir.", "Orta nokta ({=(x1+x2)/2}, {=(y1+y2)/2}).", "Eğim = {=(y1+y2)/(x1+x2):k}."],
          ["To halve the area the line must pass through the midpoint of [AB], the side opposite O.", "Midpoint ({=(x1+x2)/2}, {=(y1+y2)/2}).", "Slope = {=(y1+y2)/(x1+x2):k}."],
          ["Um die Fläche zu halbieren, muss die Gerade durch den Mittelpunkt von [AB] gehen, der O gegenüberliegt.", "Mittelpunkt ({=(x1+x2)/2}, {=(y1+y2)/2}).", "Steigung = {=(y1+y2)/(x1+x2):k}."]), { kesir: true }),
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
})();
