// MATEMATİK · 10. sınıf, analitik geometri: doğru yargıları, uzaklık-simetri (iki adım) ve bölen nokta uygulamaları (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-10-analitik-yargi.js noktaları arayarak ve uzaklıkları tarayarak bağımsız hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const BR = { unit: { tr: "birim", en: "units", de: "Einheiten" } };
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
    const dAd = [], segs = [];
    // noktanın doğru parçasına piksel uzaklığı
    const uzak = (x, y, [A, B]) => { const dx = B[0] - A[0], dy = B[1] - A[1], t = Math.max(0, Math.min(1, ((x - A[0]) * dx + (y - A[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - A[0] - t * dx, y - A[1] - t * dy); };
    // doğru: iki noktasından geçer, pencerede kırpılır
    for (const d of o.dogru || []) {
      const [ax, ay] = d.p, dx = d.q[0] - ax, dy = d.q[1] - ay;
      let lo = -1e9, hi = 1e9;
      for (const [a, v, mn, mx] of [[ax, dx, x0, x1], [ay, dy, y0, y1]]) if (v) { const t1 = (mn - a) / v, t2 = (mx - a) / v; lo = Math.max(lo, Math.min(t1, t2)); hi = Math.min(hi, Math.max(t1, t2)); }
      const A = P([ax + lo * dx, ay + lo * dy]), B = P([ax + hi * dx, ay + hi * dy]);
      s.add(f.line(A[0], A[1], B[0], B[1], d.cls || "ln thick"));
      segs.push([A, B, d]);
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
    // doğru adı: iki uca yakın aday yerlerden öteki doğrulara, noktalara ve etiketlerine değmeyen ilki
    for (const [A, B, d] of segs) {
      if (!d.ad) continue;
      const uclar = d.uc === "alt" ? [[A, B], [B, A]] : [[B, A], [A, B]], aday = [];
      for (const m of [16, 30, 44, 58, 72, 86, 100, 114, 128, 142]) for (const [u, w] of uclar) for (const yan of [1, -1]) for (const os of [12, 18, 26]) {
        const l = Math.hypot(w[0] - u[0], w[1] - u[1]) || 1;
        aday.push([u[0] + (m * (w[0] - u[0])) / l + os * yan, u[1] + (m * (w[1] - u[1])) / l, yan]);
      }
      const gen = 6.4 * d.ad.length;
      const kutu = ([tx, ty, yan]) => [yan > 0 ? tx : tx - gen, ty - 7, yan > 0 ? tx + gen : tx, ty + 7];
      const degmez = (a, b) => a[2] < b[0] - 2 || b[2] < a[0] - 2 || a[3] < b[1] - 2 || b[3] < a[1] - 2;
      const temiz = (c) => {
        const k = kutu(c), [tx, ty, yan] = c;
        return tx > 12 && tx < 308 && [...dAd, ...yer.map((n) => n.kutu), ...yer.map((n) => [n.x - 4, n.y - 4, n.x + 4, n.y + 4])].every((q) => degmez(k, q)) &&
          [0, gen / 2, gen].every((e) => segs.every((g) => [-5, 0, 5].every((dy) => uzak(tx + yan * e, ty + dy, g) > 6)));
      };
      const [tx, ty, yan] = aday.find(temiz) || aday[0];
      dAd.push(kutu([tx, ty, yan]));
      s.add(et(f, tx, ty, d.ad, { a: yan > 0 ? "start" : "end" }));
    }
    const bos = (x, y) => !segs.some((g) => uzak(x, y, g) < 7) && !dAd.some((k) => x > k[0] - 7 && x < k[2] + 7 && y > k[1] - 6 && y < k[3] + 6) && !yer.some((n) => (x > n.kutu[0] - 7 && x < n.kutu[2] + 7 && y > n.kutu[1] - 6 && y < n.kutu[3] + 6) || Math.hypot(x - n.x, y - n.y) < 9);
    const xx = P([x1, 0])[0] + 14, ty = P([0, y1])[1] - 8;
    s.add(f.text(bos(O[0] + 10, ty) ? O[0] + 10 : O[0] - 10, ty, "y", { size: 11 }));
    s.add(f.text(xx, bos(xx, O[1] - 7) ? O[1] - 7 : O[1] + 10, "x", { size: 11 }));
    if (!nk.some((n) => !n.p[0] && !n.p[1]) && bos(O[0] - 7, O[1] + 9)) s.add(f.text(O[0] - 7, O[1] + 9, "O", { size: 9, cls: "mut" }));
    for (let x = Math.ceil(x0 / adim) * adim; x < x1; x += adim) if (x && x > x0 && bos(P([x, 0])[0], O[1] + 9)) s.add(f.text(P([x, 0])[0], O[1] + 9, eksi(x), { size: 9, cls: "mut", halo: true }));
    for (let y = Math.ceil(y0 / adim) * adim; y < y1; y += adim) if (y && y > y0 && bos(O[0] - 8, P([0, y])[1])) s.add(f.text(O[0] - 8, P([0, y])[1], eksi(y), { size: 9, cls: "mut", halo: true }));
    for (const n of yer) s.add(f.circle(n.x, n.y, 3.5, "dot"), et(f, n.tx, n.ty, n.yazi, { a: n.sag ? "start" : "end" }));
    s.P = P; s.K = k;
    return s;
  };
  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, topic: "mat-analitik", ...t }));
  const halka = (pts) => pts.map((p, i) => [p, pts[(i + 1) % pts.length]]);
  const ad = (adlar, pts, o) => pts.map((p, i) => ({ ad: adlar[i], p, ...(o || {}) }));

  // ---------- 1) Doğru yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps) => ({ vars: { ...vars, ...FL }, where, text, statements, steps });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const sb = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  SEKIL["mat-10-dogru-yargi"] = [
    // yol haritası
    (v, f) => {
      const A = [v.ax, v.ay], B2 = [v.ax + v.t, v.ay + v.m * v.t], P = [v.px, v.py];
      return duzlem(f, { nokta: ad(["A", "B", "P"], [A, B2, P]), dogru: [{ p: A, q: B2, ad: "d", uc: "alt" }], sinir: [[v.ax - 2, v.ay - 2 * v.m], [v.ax - 2, v.ay]] });
    },
    // rampa (yandan görünüş, düşey ölçek büyütülmüş)
    (v, f) => {
      const s = f.svg(320, 168), x0 = 40, y0 = 126, w = 22 * v.L + 70, h = 1.4 * v.h, x1 = x0 + w;
      s.add(f.poly([[x0, y0], [x1, y0], [x1, y0 - h]], "liq"), f.line(14, y0, 306, y0, "ln thick"), f.line(x0, y0, x1, y0 - h, "ln thick"), f.line(x1, y0, x1, y0 - h, "ln"), f.rect(x1, y0 - h, 300 - x1, h, "obj"));
      s.add(f.dimH(x0, x1, y0 + 24, v.L + " m"), et(f, x1 - 8, y0 - h / 2 + 4, v.h + " cm", { a: "end" }), et(f, x0 + w * 0.3, y0 - h * 0.3 - 22, L(f, "rampa", "ramp", "Rampe")));
      return s;
    },
    // iki tarife
    (v, f) => {
      const s = f.svg(320, 214), x0 = 44, y0 = 180, w = 240, h = 146, tm = v.T + 8;
      const ya = (t) => v.a1 + v.b1 * t, yb = (t) => v.a2 + v.b2 * t, ym = Math.max(ya(tm), yb(tm));
      const X = (t) => x0 + (t / tm) * w, Y = (y) => y0 - (y / ym) * h;
      s.add(f.arrow(x0, y0, x0 + w + 20, y0, "thin", 7), f.arrow(x0, y0, x0, y0 - h - 16, "thin", 7));
      s.add(f.line(X(0), Y(ya(0)), X(tm), Y(ya(tm)), "ln thick"), f.line(X(0), Y(yb(0)), X(tm), Y(yb(tm)), "dash"));
      const A1 = ya(tm), B1 = yb(tm), ust = A1 > B1;
      s.add(et(f, X(tm) - 2, Y(A1) + (ust ? -9 : 13), "A"), et(f, X(tm) - 2, Y(B1) + (ust ? 13 : -9), "B"));
      s.add(f.text(x0 - 7, Y(v.a1), String(v.a1), { size: 10, a: "end" }), f.text(x0 - 7, Y(v.a2), String(v.a2), { size: 10, a: "end" }));
      s.add(f.text(x0 + w + 6, y0 + 16, L(f, "süre (dk)", "time (min)", "Zeit (min)"), { size: 11, a: "end" }), f.text(x0 + 6, y0 - h - 12, L(f, "ücret (TL)", "cost (TL)", "Preis (TL)"), { size: 11, a: "start" }));
      return s;
    },
    // üçgen
    (v, f) => {
      const A = [v.ax, v.ay], B2 = [v.ax + v.k, v.ay + v.m * v.k], C = [v.cx, v.cy];
      return duzlem(f, { nokta: ad(["A", "B", "C"], [A, B2, C]), cizgi: halka([A, B2, C]) });
    },
    // ızgara
    (v, f) => {
      const d0 = [0, v.c], d1 = [2, v.c + v.m2], e0 = [v.r, 0], e1 = [v.r + 2, 2 * v.me];
      return duzlem(f, { nokta: ad(["", "", "", ""], [d0, d1, e0, e1], { koor: false }), dogru: [{ p: d0, q: d1, ad: "d" }, { p: e0, q: e1, ad: "e" }], sinir: [[Math.max(4, v.r + 3), 0]] });
    },
  ];
  const DOGRU = [
    yargi({ m: { values: [-2, -1, 1, 2] }, t: { min: 2, max: 3 }, ax: { min: 1, max: 6 }, ay: { min: 1, max: 8 }, px: { min: 1, max: 7 }, py: { min: 1, max: 8 } },
      ["ay + m * t >= 1", "ay + m * t <= 9", "abs(ay - m * ax) >= 2", "abs(py - ay - m * (px - ax)) >= 3", "abs(px - ax) + abs(py - ay) >= 4", "abs(px - ax - t) + abs(py - ay - m * t) >= 4"],
      T("Bir haritada d yolu A({ax}, {ay}) ve B({=ax+t}, {=ay+m*t}) köylerinden geçen doğru boyunca uzanmaktadır; P({px}, {py}) ise bir çiftlik evidir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "On a map, road d runs along the line through the villages A({ax}, {ay}) and B({=ax+t}, {=ay+m*t}); P({px}, {py}) is a farmhouse (figure). Examine the statements below.",
        "Auf einer Karte verläuft die Straße d entlang der Geraden durch die Dörfer A({ax}, {ay}) und B({=ax+t}, {=ay+m*t}); P({px}, {py}) ist ein Bauernhaus (Abbildung). Prüfe die folgenden Aussagen."),
      [B("d yolunun eğimi {=(2*s1-1)*m} olur.", "The slope of road d is {=(2*s1-1)*m}.", "Die Straße d hat die Steigung {=(2*s1-1)*m}.", "s1 == 1"),
        B("P noktasından geçen ve d yoluna paralel olan doğru, y eksenini ordinatı {=py-(2*s2-1)*m*px} olan noktada keser.", "The line through P parallel to road d meets the y-axis at the point with y-coordinate {=py-(2*s2-1)*m*px}.", "Die Parallele zu d durch P schneidet die y-Achse im Punkt mit der y-Koordinate {=py-(2*s2-1)*m*px}.", "s2 == 1"),
        B(`P noktası d doğrusunun ${sb("s3", "üst", "alt")} tarafında kalır.`, `P lies ${sb("s3", "above", "below")} the line d.`, `P liegt ${sb("s3", "oberhalb", "unterhalb")} der Geraden d.`, "(s3 == 1 && py > ay + m * (px - ax)) || (s3 == 0 && py < ay + m * (px - ax))")],
      L3(["Eğim = ({=ay+m*t} − {ay}) ÷ ({=ax+t} − {ax}) = {m}.", "P'den geçen paralel doğru: y − {py} = {if:m == 1||{if:m == -1|−|{m}}}(x − {px}); x = 0 için y = {=py-m*px}.", "x = {px} için d üzerindeki ordinat {=ay+m*(px-ax)}; P noktasının ordinatı {py} olduğundan P {if:py > ay + m * (px - ax)|üsttedir|alttadır}."],
        ["Slope = ({=ay+m*t} − {ay}) ÷ ({=ax+t} − {ax}) = {m}.", "Parallel through P: y − {py} = {if:m == 1||{if:m == -1|−|{m}}}(x − {px}); at x = 0, y = {=py-m*px}.", "At x = {px} the line d has y = {=ay+m*(px-ax)}; P has y = {py}, so it lies {if:py > ay + m * (px - ax)|above|below}."],
        ["Steigung = ({=ay+m*t} − {ay}) ÷ ({=ax+t} − {ax}) = {m}.", "Parallele durch P: y − {py} = {if:m == 1||{if:m == -1|−|{m}}}(x − {px}); für x = 0 ist y = {=py-m*px}.", "Bei x = {px} hat d die Ordinate {=ay+m*(px-ax)}; P hat {py}, liegt also {if:py > ay + m * (px - ax)|oberhalb|unterhalb}."])),
    yargi({ i: { min: 1, max: 6 }, h: "pick(i, 30, 40, 45, 60, 48, 36)", L: "pick(i, 5, 8, 5, 6, 4, 3)", k: { min: 2, max: 3 }, j: { min: 1, max: 3 } },
      ["k < L"],
      T("Bir okulun yerden {h} cm yüksekteki giriş kapısına, yatay uzunluğu {L} m olan doğrusal bir rampa yapılacaktır (şekilde düşey ölçek büyütülmüştür). Aşağıdaki yargıları inceleyiniz.",
        "A straight ramp with horizontal length {L} m is to be built up to a school entrance {h} cm above the ground (the vertical scale in the figure is enlarged). Examine the statements below.",
        "Zum Eingang einer Schule, {h} cm über dem Boden, wird eine gerade Rampe mit der waagerechten Länge {L} m gebaut (in der Abbildung ist der senkrechte Maßstab vergrößert). Prüfe die folgenden Aussagen."),
      [B(`Rampanın eğimi %8 değerinden ${sb("s1", "küçüktür", "büyüktür")}.`, `The slope of the ramp is ${sb("s1", "less", "greater")} than 8%.`, `Die Steigung der Rampe ist ${sb("s1", "kleiner", "größer")} als 8 %.`, "(s1 == 1 && h / L < 8) || (s1 == 0 && h / L > 8)"),
        B("Rampada yatayda {k} m ilerleyen biri {=(k+1-s2)*h/L} cm yükselir.", "Someone who covers {k} m horizontally on the ramp rises {=(k+1-s2)*h/L} cm.", "Wer auf der Rampe waagerecht {k} m zurücklegt, gewinnt {=(k+1-s2)*h/L} cm Höhe.", "s2 == 1"),
        B("Aynı eğimle {=(L+j)*h/L} cm yüksekliğe çıkan bir rampanın yatay uzunluğu {=L+(2-s3)*j} m olur.", "A ramp with the same slope that reaches {=(L+j)*h/L} cm has a horizontal length of {=L+(2-s3)*j} m.", "Eine Rampe gleicher Steigung bis {=(L+j)*h/L} cm Höhe hat die waagerechte Länge {=L+(2-s3)*j} m.", "s3 == 1")],
      L3(["Eğim = {h} cm ÷ {=100*L} cm = {=h/L/100:k}; yüzde olarak %{=h/L:k}, yani %8 değerinden {if:h / L < 8|küçüktür|büyüktür}.", "Yatayda her 1 m için {=h/L:k} cm yükselinir: {k} m için {=k*h/L:k} cm.", "Yatay uzunluk = {=(L+j)*h/L:k} ÷ {=h/L:k} = {=L+j} m."],
        ["Slope = {h} cm ÷ {=100*L} cm = {=h/L/100:k}, that is {=h/L:k}%, {if:h / L < 8|less|greater} than 8%.", "Each horizontal metre gains {=h/L:k} cm: {k} m gain {=k*h/L:k} cm.", "Horizontal length = {=(L+j)*h/L:k} ÷ {=h/L:k} = {=L+j} m."],
        ["Steigung = {h} cm ÷ {=100*L} cm = {=h/L/100:k}, also {=h/L:k} %, {if:h / L < 8|kleiner|größer} als 8 %.", "Je Meter waagerecht steigt man {=h/L:k} cm: bei {k} m sind es {=k*h/L:k} cm.", "Waagerechte Länge = {=(L+j)*h/L:k} ÷ {=h/L:k} = {=L+j} m."])),
    yargi({ b1: { min: 2, max: 6 }, b2: { min: 1, max: 6 }, T: { values: [6, 8, 10, 12, 15] }, c: { values: [5, 10, 15, 20] }, u: { min: 2, max: 6 }, a1: "c + max(0, (b2 - b1) * T)", a2: "c + max(0, (b1 - b2) * T)" },
      ["b1 != b2", "a1 <= 60", "a2 <= 60", "abs(a1 - a2) >= 12"],
      T("Bir bisiklet kiralama uygulamasında A tarifesi {a1} TL açılış ücreti ve dakika başına {b1} TL, B tarifesi {a2} TL açılış ücreti ve dakika başına {b2} TL alır. Ücretin süreye bağlı grafikleri şekildedir. Aşağıdaki yargıları inceleyiniz.",
        "In a bike rental app, tariff A charges {a1} TL to unlock plus {b1} TL per minute, tariff B {a2} TL to unlock plus {b2} TL per minute. The figure shows cost against time. Examine the statements below.",
        "Bei einem Fahrradverleih kostet Tarif A {a1} TL Startgebühr und {b1} TL je Minute, Tarif B {a2} TL Startgebühr und {b2} TL je Minute. Die Abbildung zeigt den Preis über der Zeit. Prüfe die folgenden Aussagen."),
      [B(`A tarifesini gösteren doğrunun eğimi, B doğrusunun eğiminden ${sb("s1", "büyüktür", "küçüktür")}.`, `The line for tariff A has a ${sb("s1", "greater", "smaller")} slope than the line for B.`, `Die Gerade zu Tarif A hat eine ${sb("s1", "größere", "kleinere")} Steigung als die zu B.`, "(s1 == 1 && b1 > b2) || (s1 == 0 && b1 < b2)"),
        B("{=T+2-2*s2} dakikalık bir sürüşte iki tarifede de aynı ücret ödenir.", "A ride of {=T+2-2*s2} minutes costs the same under both tariffs.", "Eine Fahrt von {=T+2-2*s2} Minuten kostet in beiden Tarifen gleich viel.", "s2 == 1"),
        B(`{=T+u} dakikalık bir sürüşte A tarifesi B tarifesinden daha ${sb("s3", "ucuzdur", "pahalıdır")}.`, `For a ride of {=T+u} minutes, tariff A is ${sb("s3", "cheaper", "more expensive")} than tariff B.`, `Bei einer Fahrt von {=T+u} Minuten ist Tarif A ${sb("s3", "günstiger", "teurer")} als Tarif B.`, "(s3 == 1 && b1 < b2) || (s3 == 0 && b1 > b2)")],
      L3(["Eğim dakika ücretidir: A için {b1}, B için {b2}.", "{a1} + {b1}t = {a2} + {b2}t denkleminden t = {T} dakika.", "t = {=T+u} için A: {=a1+b1*(T+u)} TL, B: {=a2+b2*(T+u)} TL."],
        ["The slope is the price per minute: {b1} for A, {b2} for B.", "{a1} + {b1}t = {a2} + {b2}t gives t = {T} minutes.", "For t = {=T+u}: A costs {=a1+b1*(T+u)} TL, B costs {=a2+b2*(T+u)} TL."],
        ["Die Steigung ist der Minutenpreis: {b1} bei A, {b2} bei B.", "{a1} + {b1}t = {a2} + {b2}t ergibt t = {T} Minuten.", "Für t = {=T+u}: A kostet {=a1+b1*(T+u)} TL, B kostet {=a2+b2*(T+u)} TL."])),
    yargi({ m: { values: [-2, -1, 1, 2] }, k: { min: 2, max: 3 }, j: { min: 2, max: 3 }, p: { values: [0, 1] }, w: { values: [-2, 2, 3] }, ax: { min: 2, max: 7 }, ay: { min: 2, max: 7 }, cx: "ax - j * m + (1 - p) * w", cy: "ay + j" },
      ["ay + m * k >= 0", "ay + m * k <= 11", "cx >= 0", "cx <= 12", "abs(k * (cy - ay) - m * k * (cx - ax)) >= 8", "ay - m * ax != 0"],
      T("Köşeleri A({ax}, {ay}), B({=ax+k}, {=ay+m*k}) ve C({cx}, {cy}) olan ABC üçgeni şekildedir. Aşağıdaki yargıları inceleyiniz.",
        "The figure shows triangle ABC with vertices A({ax}, {ay}), B({=ax+k}, {=ay+m*k}) and C({cx}, {cy}). Examine the statements below.",
        "Die Abbildung zeigt das Dreieck ABC mit den Ecken A({ax}, {ay}), B({=ax+k}, {=ay+m*k}) und C({cx}, {cy}). Prüfe die folgenden Aussagen."),
      [B("[AB] kenarının eğimi {=(2*s1-1)*m} olur.", "The slope of side [AB] is {=(2*s1-1)*m}.", "Die Seite [AB] hat die Steigung {=(2*s1-1)*m}.", "s1 == 1"),
        B(`BAC açısı dik açı ${sb("s2", "olur", "değildir")}.`, `Angle BAC is ${sb("s2", "a right angle", "not a right angle")}.`, `Der Winkel BAC ist ${sb("s2", "ein rechter Winkel", "kein rechter Winkel")}.`, "(s2 == 1 && p == 1) || (s2 == 0 && p == 0)"),
        B("AB doğrusu y eksenini ordinatı {=ay-(2*s3-1)*m*ax} olan noktada keser.", "The line AB meets the y-axis at the point with y-coordinate {=ay-(2*s3-1)*m*ax}.", "Die Gerade AB schneidet die y-Achse im Punkt mit der y-Koordinate {=ay-(2*s3-1)*m*ax}.", "s3 == 1")],
      L3(["AB eğimi = ({=ay+m*k} − {ay}) ÷ ({=ax+k} − {ax}) = {m}.", "AC eğimi = {=(cy-ay)/(cx-ax):k}; eğimler çarpımı {=m*(cy-ay)/(cx-ax):k} olduğundan açı {if:p == 1|diktir|dik değildir}.", "AB doğrusunda x = 0 için y = {ay} − ({m}) · {ax} = {=ay-m*ax}."],
        ["Slope of AB = ({=ay+m*k} − {ay}) ÷ ({=ax+k} − {ax}) = {m}.", "Slope of AC = {=(cy-ay)/(cx-ax):k}; the product of the slopes is {=m*(cy-ay)/(cx-ax):k}, so the angle is {if:p == 1|a right angle|not a right angle}.", "On line AB at x = 0: y = {ay} − ({m}) · {ax} = {=ay-m*ax}."],
        ["Steigung von AB = ({=ay+m*k} − {ay}) ÷ ({=ax+k} − {ax}) = {m}.", "Steigung von AC = {=(cy-ay)/(cx-ax):k}; das Produkt ist {=m*(cy-ay)/(cx-ax):k}, der Winkel ist also {if:p == 1|ein rechter|kein rechter}.", "Auf AB gilt für x = 0: y = {ay} − ({m}) · {ax} = {=ay-m*ax}."])),
    yargi({ m2: { values: [-4, -1, 1, 4] }, g: { values: [0, 1, 2] }, c: { min: 1, max: 5 }, r: { min: 1, max: 6 }, me: "pick(g + 1, m2 / 2, -2 / m2, -m2 / 2)" },
      ["abs(c + m2 * r / 2) >= 2", "abs(c + m2) <= 7", "abs(2 * me) <= 4", "abs(me * r) <= 8"],
      T("Birim kareli koordinat düzleminde d ve e doğruları verilmiştir; işaretli noktalar kare köşeleridir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "The lines d and e are drawn on a unit-square coordinate grid; the marked points are grid points (figure). Examine the statements below.",
        "Im Koordinatengitter sind die Geraden d und e gezeichnet; die markierten Punkte sind Gitterpunkte (Abbildung). Prüfe die folgenden Aussagen."),
      [B("d doğrusunun eğimi {=(2*s1-1)*m2/2:k} olur.", "The slope of line d is {=(2*s1-1)*m2/2:k}.", "Die Gerade d hat die Steigung {=(2*s1-1)*m2/2:k}.", "s1 == 1"),
        B(`d ve e doğruları birbirine ${sb("s2", "paraleldir", "diktir")}.`, `The lines d and e are ${sb("s2", "parallel", "perpendicular")}.`, `Die Geraden d und e sind zueinander ${sb("s2", "parallel", "senkrecht")}.`, "(s2 == 1 && g == 0) || (s2 == 0 && g == 1)"),
        B("e doğrusu y eksenini ordinatı {=(1-2*s3)*me*r:k} olan noktada keser.", "Line e meets the y-axis at the point with y-coordinate {=(1-2*s3)*me*r:k}.", "Die Gerade e schneidet die y-Achse im Punkt mit der y-Koordinate {=(1-2*s3)*me*r:k}.", "s3 == 1")],
      L3(["d doğrusu (0, {c}) ve (2, {=c+m2}) noktalarından geçer: eğim {=m2/2:k}.", "e doğrusu ({r}, 0) ve ({=r+2}, {=2*me}) noktalarından geçer: eğim {=me:k}; eğimler {if:g == 0|eşittir, doğrular paraleldir|{if:g == 1|çarpımı −1 olduğundan doğrular diktir|ne eşittir ne de çarpımı −1 olur}}.", "e doğrusu: y = {=me:k} · (x − {r}); x = 0 için y = {=0-me*r:k}."],
        ["d passes through (0, {c}) and (2, {=c+m2}): slope {=m2/2:k}.", "e passes through ({r}, 0) and ({=r+2}, {=2*me}): slope {=me:k}; the slopes {if:g == 0|are equal, so the lines are parallel|{if:g == 1|multiply to −1, so the lines are perpendicular|are neither equal nor multiply to −1}}.", "e: y = {=me:k} · (x − {r}); for x = 0, y = {=0-me*r:k}."],
        ["d verläuft durch (0, {c}) und (2, {=c+m2}): Steigung {=m2/2:k}.", "e verläuft durch ({r}, 0) und ({=r+2}, {=2*me}): Steigung {=me:k}; die Steigungen {if:g == 0|sind gleich, die Geraden sind parallel|{if:g == 1|haben das Produkt −1, die Geraden sind senkrecht|sind weder gleich noch ist ihr Produkt −1}}.", "e: y = {=me:k} · (x − {r}); für x = 0 ist y = {=0-me*r:k}."])),
  ];
  add({ id: "mat-10-dogru-yargi", type: "statements", level: 2, ...DOGRU[0], scenarios: [{}, ...DOGRU.slice(1)] });

  // ---------- 2) Uzaklık ve simetri (iki adım) ----------
  const TRI = { i: { min: 1, max: 6 }, u: "pick(i, 3, 4, 6, 8, 5, 12)", s: "pick(i, 4, 3, 8, 6, 12, 5)", c: "pick(i, 5, 5, 10, 10, 13, 13)" };
  SEKIL["mat-10-uzaklik-zor"] = [
    (v, f) => {
      const cc = 3 * v.px + 4 * v.py - 5 * v.a;
      return duzlem(f, { nokta: ad(["P", "Q"], [[v.px, v.py], [v.qx, v.qy]]), dogru: [{ p: [cc / 3, 0], q: [0, cc / 4], ad: "d" }] });
    },
    (v, f) => {
      const s = duzlem(f, { nokta: ad(["A", "B"], [[v.ax, v.ay], [v.bx, v.by]]), dogru: [{ p: [v.k, 0], q: [0, v.k], ad: L(f, "ayna", "mirror", "Spiegel") }], sinir: [[v.k - 2, 2], [2, v.k - 2]] });
      return s;
    },
    (v, f) => {
      const a = v.c1, b = v.c1 + 5 * v.n;
      return duzlem(f, { dogru: [{ p: [a / 3, 0], q: [0, a / 4], ad: "d₁" }, { p: [b / 3, 0], q: [0, b / 4], ad: "d₂" }], sinir: [[b / 3, b / 4]] });
    },
    (v, f) => {
      const A = [v.ax, v.ay], B2 = [v.ax + 3 * v.t, v.ay + 4 * v.t], C = [v.cx, v.cy];
      return duzlem(f, { nokta: ad(["A", "B", "C"], [A, B2, C]), cizgi: halka([A, B2, C]), sinir: [[0, Math.max(v.cy, B2[1]) + 2]] });
    },
    (v, f) => {
      const A = [v.p - v.u, v.s], B2 = [v.p + v.s, v.u];
      return duzlem(f, { nokta: ad(["A", "B"], [A, B2]), sinir: [[0, 0], [v.p, 0], [0, Math.max(v.s, v.u) + 2]] });
    },
  ];
  const UZ = [
    K({ a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, px: { min: 2, max: 10 }, py: { min: 3, max: 9 }, qx: { min: 0, max: 8 }, qy: "(3 * px + 4 * py - 5 * a - 5 * b - 3 * qx) / 4", cc: "3 * px + 4 * py - 5 * a",
        x: "100 * (a + b)", d1: "500 * (a + b)", d2: "100 * a", d3: "100 * abs(a - b)", d4: "200 * (a + b)" },
      ["a != b", "qy == floor(qy)", "qy >= 0", "cc >= 12", "cc <= 45", "abs(px - qx) + abs(py - qy) >= 3"],
      T("Birimi 100 m olan bir koordinat sisteminde P({px}, {py}) ve Q({qx}, {qy}) noktalarındaki iki ev, d: 3x + 4y = {cc} doğrusu boyunca döşenmiş ana su borusuna bağlanacaktır (şekil). İki eve çekilecek en kısa boruların uzunlukları toplamı kaç metredir?",
        "In a coordinate system with unit 100 m, two houses at P({px}, {py}) and Q({qx}, {qy}) are to be connected to a water main laid along the line d: 3x + 4y = {cc} (figure). What is the total length, in metres, of the two shortest connecting pipes?",
        "In einem Koordinatensystem mit der Einheit 100 m sollen zwei Häuser in P({px}, {py}) und Q({qx}, {qy}) an die Wasserleitung entlang d: 3x + 4y = {cc} angeschlossen werden (Abbildung). Wie lang sind die beiden kürzesten Anschlussrohre zusammen, in Metern?"),
      L3(["P için uzaklık: |3·{px} + 4·{py} − {cc}| ÷ 5 = {a} birim.", "Q için uzaklık: |3·{qx} + 4·{qy} − {cc}| ÷ 5 = {b} birim.", "Toplam = ({a} + {b}) · 100 = {x} m."],
        ["Distance from P: |3·{px} + 4·{py} − {cc}| ÷ 5 = {a} units.", "Distance from Q: |3·{qx} + 4·{qy} − {cc}| ÷ 5 = {b} units.", "Total = ({a} + {b}) · 100 = {x} m."],
        ["Abstand von P: |3·{px} + 4·{py} − {cc}| ÷ 5 = {a} Einheiten.", "Abstand von Q: |3·{qx} + 4·{qy} − {cc}| ÷ 5 = {b} Einheiten.", "Summe = ({a} + {b}) · 100 = {x} m."]),
      { unit: "m" }),
    K({ ...TRI, k: { min: 8, max: 14 }, ax: { min: 0, max: 7 }, ay: { min: 0, max: 7 }, bx: "k - ay - u", by: "k - ax - s",
        x: "c", d1: "u + s", d2: "2 * c", d3: "c + k - ax - ay", d4: "max(u, s)" },
      ["ax + ay <= k - 2", "bx + by <= k - 2", "bx >= 0", "by >= 0", "abs(bx - ax) + abs(by - ay) >= 3"],
      T("x + y = {k} doğrusu bir düz aynadır. A({ax}, {ay}) noktasından çıkan bir ışın aynadan yansıyarak B({bx}, {by}) noktasına ulaşıyor (şekil). Işının A noktasından B noktasına kadar aldığı yol kaç birimdir?",
        "The line x + y = {k} is a plane mirror. A ray leaves A({ax}, {ay}), is reflected by the mirror and reaches B({bx}, {by}) (figure). How long is the path of the ray from A to B, in units?",
        "Die Gerade x + y = {k} ist ein ebener Spiegel. Ein Strahl geht von A({ax}, {ay}) aus, wird am Spiegel reflektiert und erreicht B({bx}, {by}) (Abbildung). Wie lang ist der Weg des Strahls von A nach B in Einheiten?"),
      L3(["A noktasının aynaya göre simetriği A′ = ({k} − {ay}, {k} − {ax}) = ({=k-ay}, {=k-ax}).", "Yol uzunluğu |A′B| = √({u}² + {s}²) = {x} birim."],
        ["The mirror image of A is A′ = ({k} − {ay}, {k} − {ax}) = ({=k-ay}, {=k-ax}).", "Path length |A′B| = √({u}² + {s}²) = {x} units."],
        ["Das Spiegelbild von A ist A′ = ({k} − {ay}, {k} − {ax}) = ({=k-ay}, {=k-ax}).", "Weglänge |A′B| = √({u}² + {s}²) = {x} Einheiten."]), BR),
    K({ q: { min: 2, max: 6 }, c1: "5 * q", n: { min: 2, max: 6 }, f: { values: [800, 1000, 1200, 1500] },
        x: "10 * n * f", d1: "2 * (c1 + 10 * n) * f", d2: "50 * n * f", d3: "20 * n * f", d4: "n * f" }, ["c1 + 5 * n <= 45"],
      T("Birimi 10 m olan bir şehir planında iki paralel cadde d₁: 3x + 4y = {c1} ve d₂: 6x + 8y = {=2*c1+10*n} doğruları üzerindedir (şekil). Caddeler arasına, ikisine de dik ve olabildiğince kısa bir yaya köprüsü kurulacaktır. Köprünün metresi {f} TL olduğuna göre maliyet kaç TL'dir?",
        "In a city plan with unit 10 m, two parallel avenues lie on d₁: 3x + 4y = {c1} and d₂: 6x + 8y = {=2*c1+10*n} (figure). A footbridge perpendicular to both, as short as possible, is built between them. At {f} TL per metre, what does it cost in TL?",
        "In einem Stadtplan mit der Einheit 10 m liegen zwei parallele Straßen auf d₁: 3x + 4y = {c1} und d₂: 6x + 8y = {=2*c1+10*n} (Abbildung). Zwischen ihnen wird eine möglichst kurze, zu beiden senkrechte Fußgängerbrücke gebaut. Was kostet sie in TL, bei {f} TL je Meter?"),
      L3(["d₂ denklemi 2 ile bölünür: 3x + 4y = {=c1+5*n}.", "Uzaklık = |{=c1+5*n} − {c1}| ÷ 5 = {n} birim = {=10*n} m.", "Maliyet = {=10*n} · {f} = {x} TL."],
        ["Divide the equation of d₂ by 2: 3x + 4y = {=c1+5*n}.", "Distance = |{=c1+5*n} − {c1}| ÷ 5 = {n} units = {=10*n} m.", "Cost = {=10*n} · {f} = {x} TL."],
        ["Die Gleichung von d₂ durch 2 teilen: 3x + 4y = {=c1+5*n}.", "Abstand = |{=c1+5*n} − {c1}| ÷ 5 = {n} Einheiten = {=10*n} m.", "Kosten = {=10*n} · {f} = {x} TL."]),
      { unit: "TL" }),
    K({ t: { min: 2, max: 4 }, j: { min: 1, max: 4 }, h: { min: 1, max: 3 }, ax: { min: 1, max: 10 }, ay: { min: 0, max: 4 }, cx: "ax + 3 * j - 4 * h", cy: "ay + 4 * j + 3 * h",
        x: "5 * h", d1: "25 * t * h / 2", d2: "5 * j", d3: "5 * t", d4: "10 * h" },
      ["j <= t", "cx >= 0", "cy <= 20"],
      T("Köşeleri A({ax}, {ay}), B({=ax+3*t}, {=ay+4*t}) ve C({cx}, {cy}) olan üçgen biçimli bir bahçede (birim metre) C köşesinden [AB] kenarına en kısa yürüyüş yolu yapılacaktır (şekil). Bu yolun uzunluğu kaç metredir?",
        "In a triangular garden with vertices A({ax}, {ay}), B({=ax+3*t}, {=ay+4*t}) and C({cx}, {cy}) (unit: metre), the shortest path from corner C to side [AB] is to be laid (figure). How long is it, in metres?",
        "In einem dreieckigen Garten mit den Ecken A({ax}, {ay}), B({=ax+3*t}, {=ay+4*t}) und C({cx}, {cy}) (Einheit Meter) wird der kürzeste Weg von der Ecke C zur Seite [AB] angelegt (Abbildung). Wie lang ist er in Metern?"),
      L3(["AB doğrusu: eğim 4/3, denklem 4x − 3y {if:4*ax-3*ay == 0||{if:4*ax-3*ay > 0|− {=4*ax-3*ay}|+ {=3*ay-4*ax}}} = 0.", "C noktasının uzaklığı |4·{cx} − 3·{cy} {if:4*ax-3*ay == 0||{if:4*ax-3*ay > 0|− {=4*ax-3*ay}|+ {=3*ay-4*ax}}}| ÷ 5 = {x} m."],
        ["Line AB: slope 4/3, equation 4x − 3y {if:4*ax-3*ay == 0||{if:4*ax-3*ay > 0|− {=4*ax-3*ay}|+ {=3*ay-4*ax}}} = 0.", "Distance from C: |4·{cx} − 3·{cy} {if:4*ax-3*ay == 0||{if:4*ax-3*ay > 0|− {=4*ax-3*ay}|+ {=3*ay-4*ax}}}| ÷ 5 = {x} m."],
        ["Gerade AB: Steigung 4/3, Gleichung 4x − 3y {if:4*ax-3*ay == 0||{if:4*ax-3*ay > 0|− {=4*ax-3*ay}|+ {=3*ay-4*ax}}} = 0.", "Abstand von C: |4·{cx} − 3·{cy} {if:4*ax-3*ay == 0||{if:4*ax-3*ay > 0|− {=4*ax-3*ay}|+ {=3*ay-4*ax}}}| ÷ 5 = {x} m."]),
      { unit: "m" }),
    K({ ...TRI, p: { min: 3, max: 14 }, x: "100 * c", d1: "100 * p", d2: "100 * (u + s)", d3: "200 * c", d4: "100 * max(u, s)" },
      ["p >= u + 2", "p + s <= 22"],
      T("Birimi 100 m olan bir haritada iki okul A({=p-u}, {s}) ve B({=p+s}, {u}) noktalarındadır. x ekseni boyunca uzanan yola, iki okula eşit uzaklıkta bir otobüs durağı yapılacaktır (şekil). Durağın okullardan her birine uzaklığı kaç metredir?",
        "On a map with unit 100 m, two schools are at A({=p-u}, {s}) and B({=p+s}, {u}). A bus stop equally far from both is to be built on the road along the x-axis (figure). How far is the stop from each school, in metres?",
        "Auf einer Karte mit der Einheit 100 m liegen zwei Schulen in A({=p-u}, {s}) und B({=p+s}, {u}). An der Straße entlang der x-Achse entsteht eine Haltestelle, die von beiden gleich weit entfernt ist (Abbildung). Wie weit ist sie von jeder Schule entfernt, in Metern?"),
      L3(["Durak D(t, 0): (t − {=p-u})² + {=s*s} = (t − {=p+s})² + {=u*u} eşitliğinden t = {p}.", "|DA| = √({u}² + {s}²) = {c} birim = {x} m."],
        ["Stop D(t, 0): (t − {=p-u})² + {=s*s} = (t − {=p+s})² + {=u*u} gives t = {p}.", "|DA| = √({u}² + {s}²) = {c} units = {x} m."],
        ["Haltestelle D(t, 0): (t − {=p-u})² + {=s*s} = (t − {=p+s})² + {=u*u} ergibt t = {p}.", "|DA| = √({u}² + {s}²) = {c} Einheiten = {x} m."]),
      { unit: "m" }),
  ];
  add({ id: "mat-10-uzaklik-zor", level: 3, ...UZ[0], scenarios: [{}, ...UZ.slice(1)] });

  // ---------- 3) Bölen nokta uygulamaları ----------
  SEKIL["mat-10-bolen-nokta-uygulama"] = [
    (v, f) => {
      const A = [v.ax, v.ay], B2 = [v.ax + (v.m + v.n) * v.dx, v.ay + (v.m + v.n) * v.dy];
      return duzlem(f, { nokta: ad(["A", "B"], [A, B2]), cizgi: [[A, B2]], sinir: [[0, Math.max(v.ay, B2[1]) + 2]] });
    },
    (v, f) => {
      const A = [v.ax, v.ay], B2 = [v.bx, v.by], M = [v.mx, v.my], C = [2 * v.mx - v.ax, 2 * v.my - v.ay], D = [2 * v.mx - v.bx, 2 * v.my - v.by];
      return duzlem(f, { nokta: ad(["A", "B", "M"], [A, B2, M]), sinir: [C, D], cizgi: [[A, B2], [B2, C, "dash"], [C, D, "dash"], [D, A, "dash"], [A, M, "dash"], [B2, M, "dash"]] });
    },
    (v, f) => {
      const Dm = [v.dx, v.dy], E = [v.ex, v.ey], F = [v.fx, v.fy];
      const A = [v.ex + v.fx - v.dx, v.ey + v.fy - v.dy], B2 = [v.fx + v.dx - v.ex, v.fy + v.dy - v.ey], C = [v.dx + v.ex - v.fx, v.dy + v.ey - v.fy];
      return duzlem(f, { nokta: ad(["D", "E", "F"], [Dm, E, F]), sinir: [A, B2, C], cizgi: halka([A, B2, C]) });
    },
    (v, f) => {
      const M = [v.mx, v.my], A = [v.ax, v.ay], r = Math.hypot(v.mx - v.ax, v.my - v.ay);
      const s = duzlem(f, { nokta: ad(["A", "M"], [A, M]), sinir: [[v.mx - r, v.my - r], [v.mx + r, v.my + r]], cizgi: [[A, M]] });
      s.add(f.circle(s.P(M)[0], s.P(M)[1], r * s.K, "ln"));
      return s;
    },
    (v, f) => {
      const A = [v.ax, v.ay], B2 = [v.ax + v.dx, v.ay + v.dy], C = [v.ax + v.t * v.dx, v.ay + v.t * v.dy];
      const s = duzlem(f, { nokta: [{ ad: "A", p: A }, { ad: "B", p: B2, d: [1, 1] }], sinir: [C], cizgi: [[A, B2]] });
      const b = s.P(B2), w = s.P([B2[0] + 0.55 * v.dx, B2[1] + 0.55 * v.dy]);
      s.add(f.arrow(b[0], b[1], w[0], w[1], "dash", 8));
      return s;
    },
  ];
  const BOLEN = [
    K({ m: { min: 1, max: 4 }, n: { min: 1, max: 4 }, dx: { min: 1, max: 3 }, dy: { values: [-2, -1, 1, 2] }, ax: { min: 2, max: 4 }, ay: { min: 2, max: 9 },
        x: "ax + ay + m * (dx + dy)", d1: "ax + ay + n * (dx + dy)", d2: "ax + ay + (m + n) * (dx + dy) / 2", d3: "m * (dx + dy)", d4: "ax + ay + (m + n) * (dx + dy)" },
      ["m != n", "(m + n) * dx <= 14", "ay + (m + n) * dy >= 2", "ay + (m + n) * dy <= 12", "(m + n) * dx >= 3", "gcd(m, n) == 1", "dx + dy != 0"],
      T("Koordinat düzleminde A({ax}, {ay}) ve B({=ax+(m+n)*dx}, {=ay+(m+n)*dy}) kasabalarını birleştiren düz yol üzerine bir dinlenme tesisi (T) kurulacaktır (şekil). |AT| : |TB| = {m} : {n} olacağına göre T noktasının koordinatları toplamı kaçtır?",
        "A rest stop (T) is to be built on the straight road joining the towns A({ax}, {ay}) and B({=ax+(m+n)*dx}, {=ay+(m+n)*dy}) (figure). If |AT| : |TB| = {m} : {n}, what is the sum of the coordinates of T?",
        "Auf der geraden Straße zwischen den Orten A({ax}, {ay}) und B({=ax+(m+n)*dx}, {=ay+(m+n)*dy}) wird ein Rasthof (T) gebaut (Abbildung). Es gilt |AT| : |TB| = {m} : {n}. Wie groß ist die Summe der Koordinaten von T?"),
      L3(["T = A + {m}/{=m+n} · (B − A) = ({=ax+m*dx}, {=ay+m*dy}).", "Koordinatlar toplamı {x} olur."],
        ["T = A + {m}/{=m+n} · (B − A) = ({=ax+m*dx}, {=ay+m*dy}).", "The sum of the coordinates is {x}."],
        ["T = A + {m}/{=m+n} · (B − A) = ({=ax+m*dx}, {=ay+m*dy}).", "Die Koordinatensumme ist {x}."])),
    K({ ax: { min: 1, max: 4 }, ay: { min: 1, max: 3 }, bx: { min: 5, max: 10 }, by: { min: 0, max: 3 }, mx: { min: 4, max: 8 }, my: { min: 4, max: 6 },
        x: "2 * mx - bx + 2 * my - by", d1: "2 * mx - ax + 2 * my - ay", d2: "mx + my", d3: "ax + bx - mx + ay + by - my", d4: "(mx + bx) / 2 + (my + by) / 2" },
      ["2 * mx - bx >= 0", "2 * mx - ax <= 14", "my - by >= 2", "my - ay >= 2", "bx - ax >= 3", "abs((bx - ax) * (my - ay) - (by - ay) * (mx - ax)) >= 8"],
      T("Bir pencere tasarımında ABCD paralelkenarının D köşesi çizimden silinmiştir. A({ax}, {ay}), B({bx}, {by}) köşeleri ile köşegenlerin kesiştiği M({mx}, {my}) noktası bellidir (şekil). D köşesinin koordinatları toplamı kaçtır?",
        "In a window design, corner D of the parallelogram ABCD has been erased. The corners A({ax}, {ay}), B({bx}, {by}) and the intersection M({mx}, {my}) of the diagonals are known (figure). What is the sum of the coordinates of D?",
        "In einem Fensterentwurf wurde die Ecke D des Parallelogramms ABCD gelöscht. Bekannt sind A({ax}, {ay}), B({bx}, {by}) und der Schnittpunkt M({mx}, {my}) der Diagonalen (Abbildung). Wie groß ist die Summe der Koordinaten von D?"),
      L3(["M, [BD] köşegeninin orta noktasıdır: D = 2M − B = ({=2*mx-bx}, {=2*my-by}).", "Toplam = {x}."],
        ["M is the midpoint of the diagonal [BD]: D = 2M − B = ({=2*mx-bx}, {=2*my-by}).", "Sum = {x}."],
        ["M ist Mittelpunkt der Diagonale [BD]: D = 2M − B = ({=2*mx-bx}, {=2*my-by}).", "Summe = {x}."])),
    K({ gx: { min: 4, max: 7 }, gy: { min: 3, max: 6 }, dx: { min: 5, max: 9 }, dy: { min: 3, max: 8 }, ex: { min: 1, max: 5 }, ey: { min: 2, max: 8 }, fx: "3 * gx - dx - ex", fy: "3 * gy - dy - ey",
        x: "gx + gy", d1: "(gx + gy) * 3 / 2", d2: "(dx + ex) / 2 + (dy + ey) / 2", d3: "3 * (gx + gy)", d4: "(gx + gy) * 2" },
      ["fx >= 1", "fy >= 0", "dx - fx >= 2", "abs((ex - dx) * (fy - dy) - (ey - dy) * (fx - dx)) >= 10", "fx + dx - ex >= 0", "dx + ex - fx >= 0", "ex + fx - dx >= 0", "fy + dy - ey >= 0", "dy + ey - fy >= 0", "ey + fy - dy >= 0", "abs(ex - fx) + abs(ey - fy) >= 3", "abs(dy - fy) >= 2 || abs(dx - fx) >= 5", "abs(ey - fy) >= 2 || abs(ex - fx) >= 5", "abs(dy - ey) >= 2 || abs(dx - ex) >= 5"],
      T("Üçgen biçimli bir levhanın kenar orta noktaları D({dx}, {dy}), E({ex}, {ey}) ve F({fx}, {fy}) olarak işaretlenmiştir (şekil). Levha, ağırlık merkezinden asılacaktır. Ağırlık merkezinin koordinatları toplamı kaçtır?",
        "The midpoints of the sides of a triangular plate are marked D({dx}, {dy}), E({ex}, {ey}) and F({fx}, {fy}) (figure). The plate is to be hung at its centroid. What is the sum of the coordinates of the centroid?",
        "Die Seitenmittelpunkte einer dreieckigen Platte sind D({dx}, {dy}), E({ex}, {ey}) und F({fx}, {fy}) (Abbildung). Die Platte wird im Schwerpunkt aufgehängt. Wie groß ist die Summe der Koordinaten des Schwerpunkts?"),
      L3(["Orta üçgenin ağırlık merkezi ana üçgeninkiyle aynıdır: G = ({=(dx+ex+fx)/3}, {=(dy+ey+fy)/3}).", "Toplam = {x}."],
        ["The midpoint triangle has the same centroid as the original: G = ({=(dx+ex+fx)/3}, {=(dy+ey+fy)/3}).", "Sum = {x}."],
        ["Das Mittendreieck hat denselben Schwerpunkt wie das Dreieck: G = ({=(dx+ex+fx)/3}, {=(dy+ey+fy)/3}).", "Summe = {x}."])),
    K({ mx: { min: 4, max: 8 }, my: { min: 4, max: 8 }, rx: { min: 1, max: 4 }, ry: { min: 1, max: 4 }, ax: "mx - rx", ay: "my - ry",
        x: "mx + rx + my + ry", d1: "mx + my + ax + ay", d2: "rx + ry", d3: "2 * (mx + my)", d4: "(mx + ax) / 2 + (my + ay) / 2" },
      ["rx + ry >= 4", "rx != ry"],
      T("Merkezi M({mx}, {my}) olan daire biçimli bir meydanda [AB] çap yoludur. Yolun bir ucu A({ax}, {ay}) noktasındadır (şekil). Öteki uç olan B noktasının koordinatları toplamı kaçtır?",
        "A circular square with centre M({mx}, {my}) has a path [AB] along a diameter. One end of the path is at A({ax}, {ay}) (figure). What is the sum of the coordinates of the other end B?",
        "Ein kreisförmiger Platz mit Mittelpunkt M({mx}, {my}) hat einen Weg [AB] entlang eines Durchmessers. Ein Ende liegt in A({ax}, {ay}) (Abbildung). Wie groß ist die Summe der Koordinaten des anderen Endes B?"),
      L3(["M, [AB] çapının orta noktasıdır: B = 2M − A = ({=mx+rx}, {=my+ry}).", "Toplam = {x}."],
        ["M is the midpoint of the diameter [AB]: B = 2M − A = ({=mx+rx}, {=my+ry}).", "Sum = {x}."],
        ["M ist Mittelpunkt des Durchmessers [AB]: B = 2M − A = ({=mx+rx}, {=my+ry}).", "Summe = {x}."])),
    K({ ax: { min: 1, max: 5 }, ay: { min: 1, max: 5 }, dx: { min: 1, max: 4 }, dy: { min: 1, max: 4 }, t: { min: 3, max: 4 },
        x: "ax + ay + t * (dx + dy)", d1: "ax + ay + (t + 1) * (dx + dy)", d2: "t * (ax + ay + dx + dy)", d3: "ax + ay + (dx + dy) / t", d4: "t * (dx + dy)" },
      ["ax + t * dx <= 18", "ay + t * dy <= 14", "dx + dy >= 3"],
      T("Bir depo robotu A({ax}, {ay}) noktasından yola çıkıp B({=ax+dx}, {=ay+dy}) noktasından geçen düz bir çizgi boyunca ilerliyor ve C noktasında duruyor. |AC| = {t} · |AB| olduğuna göre C noktasının koordinatları toplamı kaçtır?",
        "A warehouse robot starts at A({ax}, {ay}), drives along the straight line through B({=ax+dx}, {=ay+dy}) and stops at C. If |AC| = {t} · |AB|, what is the sum of the coordinates of C?",
        "Ein Lagerroboter startet in A({ax}, {ay}), fährt geradlinig durch B({=ax+dx}, {=ay+dy}) und hält in C. Es gilt |AC| = {t} · |AB|. Wie groß ist die Summe der Koordinaten von C?"),
      L3(["C = A + {t} · (B − A) = ({=ax+t*dx}, {=ay+t*dy}).", "Toplam = {x}."],
        ["C = A + {t} · (B − A) = ({=ax+t*dx}, {=ay+t*dy}).", "Sum = {x}."],
        ["C = A + {t} · (B − A) = ({=ax+t*dx}, {=ay+t*dy}).", "Summe = {x}."])),
  ];
  add({ id: "mat-10-bolen-nokta-uygulama", level: 1, ...BOLEN[0], scenarios: [{}, ...BOLEN.slice(1)] });
})();
