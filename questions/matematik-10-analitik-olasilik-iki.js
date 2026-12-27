// MATEMATİK · 10. sınıf: koordinatlarda üçgen (iki adım), harita/rota problemleri (açık uçlu) ve olasılık yargıları (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-10-analitik-olasilik-iki.js doğruları noktalardan kurarak ve örnek uzayı sayarak hesaplar.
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
  const halka = (pts) => pts.map((p, i) => [p, pts[(i + 1) % pts.length]]);
  const ad = (adlar, pts, o) => pts.map((p, i) => ({ ad: adlar[i], p, ...(o || {}) }));

  // ---------- 1) Koordinatlarda üçgen: iki adım ----------
  SEKIL["mat-10-ucgen-analitik-zor"] = [
    (v, f) => {
      const M = [v.ax + v.dx, v.n + v.m * (v.ax + v.dx)], A = [v.ax, v.n + v.m * v.ax], B = [M[0] - v.u, M[1] - v.w], C = [M[0] + v.u, M[1] + v.w];
      return duzlem(f, { nokta: ad(["A", "B", "C"], [A, B, C]), cizgi: [...halka([A, B, C]), [A, M, "dash"]], sinir: [[0, Math.max(A[1], B[1], C[1]) + 2]] });
    },
    (v, f) => {
      const A = [v.s + v.p, v.h], B = [v.s, 0], C = [v.s + v.p + v.q, 0];
      return duzlem(f, { nokta: [{ ad: "A", p: A }, { ad: "B", p: B, d: [-1, -1] }, { ad: "C", p: C, d: [1, -1] }], cizgi: halka([A, B, C]), sinir: [[C[0] + 3, 0]] });
    },
    (v, f) => {
      const A = [v.j * v.dx, v.n + v.j * v.dy], B = [(v.j + 1) * v.dx, v.n + (v.j + 1) * v.dy];
      return duzlem(f, { nokta: [{ ad: "A", p: A, d: [1, 1] }, { ad: "B", p: B }], cizgi: [[A, B]], sinir: [[0, 0], [0, B[1] + 2]] });
    },
    (v, f) => {
      const A = [v.x1, v.m * v.x1 + v.n], B = [v.x1 + v.g, v.m * (v.x1 + v.g) + v.n];
      return duzlem(f, { nokta: [{ ad: "A", p: A, d: [1, 1] }, { ad: "B", p: B }], cizgi: [[A, B]], sinir: [[0, 0], [B[0] + 2, B[1] + 1]] });
    },
    (v, f) => {
      const A = [v.p * v.w, 0], B = [0, v.m * v.q * v.w], x = (v.p * v.w * v.q) / (v.p + v.q), P = [x, v.m * x];
      return duzlem(f, { nokta: [{ ad: "A", p: A }, { ad: "B", p: B, d: [1, -1] }, { ad: "P", p: P, koor: false, d: [1, -1] }], dolgu: [[[0, 0], A, P]],
        cizgi: [[A, B], [[0, 0], A], [[0, 0], B], [[0, 0], P, "ln"]] });
    },
  ];
  const BR = { unit: { tr: "br²", en: "square units", de: "FE" } };
  const UZ = [
    K({ ax: { min: 1, max: 3 }, n: { min: 1, max: 7 }, m: { min: 1, max: 2 }, dx: { min: 2, max: 4 }, u: { min: 1, max: 4 }, w: { values: [-4, -3, -2, -1, 1, 2, 3, 4] },
      x: "n", d1: "n + 2 * m * ax", d2: "n + m * (ax + dx)", d3: "n + m * ax - ax / m", d4: "n + m * ax" },
      ["w != m * u", "ax + dx - u >= 3", "n + m * (ax + dx) - abs(w) > 0", "n + m * (ax + dx) + abs(w) <= 18", "abs(w - m * u) >= 3"],
      T("Koordinat düzleminde köşeleri A({ax}, {=n+m*ax}), B({=ax+dx-u}, {=n+m*(ax+dx)-w}) ve C({=ax+dx+u}, {=n+m*(ax+dx)+w}) olan ABC üçgeni veriliyor. A köşesinden çizilen kenarortay doğrusu y eksenini hangi ordinatlı noktada keser?",
        "Triangle ABC has vertices A({ax}, {=n+m*ax}), B({=ax+dx-u}, {=n+m*(ax+dx)-w}) and C({=ax+dx+u}, {=n+m*(ax+dx)+w}). At which y-coordinate does the line of the median from A cross the y-axis?",
        "Das Dreieck ABC hat die Ecken A({ax}, {=n+m*ax}), B({=ax+dx-u}, {=n+m*(ax+dx)-w}) und C({=ax+dx+u}, {=n+m*(ax+dx)+w}). In welcher y-Koordinate schneidet die Gerade der Seitenhalbierenden von A die y-Achse?"),
      L3(["[BC] orta noktası M({=ax+dx}, {=n+m*(ax+dx)}).", "AM eğimi = ({=n+m*(ax+dx)} − {=n+m*ax}) ÷ ({=ax+dx} − {ax}) = {m}.", "y − {=n+m*ax} = {if:m == 1||{m} · }(x − {ax}); x = 0 için y = {x}."],
        ["Midpoint of [BC]: M({=ax+dx}, {=n+m*(ax+dx)}).", "Slope of AM = ({=n+m*(ax+dx)} − {=n+m*ax}) ÷ ({=ax+dx} − {ax}) = {m}.", "y − {=n+m*ax} = {if:m == 1||{m} · }(x − {ax}); for x = 0, y = {x}."],
        ["Mittelpunkt von [BC]: M({=ax+dx}, {=n+m*(ax+dx)}).", "Steigung von AM = ({=n+m*(ax+dx)} − {=n+m*ax}) ÷ ({=ax+dx} − {ax}) = {m}.", "y − {=n+m*ax} = {if:m == 1||{m} · }(x − {ax}); für x = 0 ist y = {x}."]), { kesir: true }),
    K({ i: { min: 1, max: 8 }, h: "pick(i, 8, 12, 6, 12, 10, 9, 12, 15)", p: "pick(i, 4, 6, 3, 9, 5, 3, 8, 10)", q: "pick(i, 6, 8, 4, 4, 4, 6, 9, 6)", s: { min: 1, max: 5 },
      x: "p * q / h", d1: "h / 3", d2: "h - p * q / h", d3: "h / 2", d4: "p * h / q" }, ["p * q < h * h"],
      T("Köşeleri A({=s+p}, {h}), B({s}, 0) ve C({=s+p+q}, 0) olan ABC üçgeninin yüksekliklerinin kesim noktasının ordinatı kaçtır?",
        "Triangle ABC has vertices A({=s+p}, {h}), B({s}, 0) and C({=s+p+q}, 0). What is the y-coordinate of the point where its altitudes meet?",
        "Das Dreieck ABC hat die Ecken A({=s+p}, {h}), B({s}, 0) und C({=s+p+q}, 0). Wie lautet die y-Koordinate des Schnittpunkts seiner Höhen?"),
      L3(["[BC] x ekseni üzerindedir; A'dan inen yükseklik x = {=s+p} doğrusudur.", "AC eğimi = −{h}/{q}; B'den inen yüksekliğin eğimi {=q/h:k} olur.", "y = {=q/h:k} · ({=s+p} − {s}) = {=p*q/h:k}."],
        ["[BC] lies on the x-axis, so the altitude from A is x = {=s+p}.", "Slope of AC = −{h}/{q}; the altitude from B has slope {=q/h:k}.", "y = {=q/h:k} · ({=s+p} − {s}) = {=p*q/h:k}."],
        ["[BC] liegt auf der x-Achse, die Höhe von A ist also x = {=s+p}.", "Steigung von AC = −{h}/{q}; die Höhe von B hat die Steigung {=q/h:k}.", "y = {=q/h:k} · ({=s+p} − {s}) = {=p*q/h:k}."]), { kesir: true }),
    K({ j: { values: [1, 2] }, dx: { values: [2, 3, 4] }, dy: { values: [1, 2, 3] }, n: { min: 4, max: 9 }, h: { min: 2, max: 8 },
      x: "n + h", d1: "n - h", d2: "n + h / 2", d3: "h", d4: "n + 2 * h" }, ["h < n", "n + j * dy + dy <= 18"],
      T("A({=j*dx}, {=n+j*dy}) ve B({=(j+1)*dx}, {=n+(j+1)*dy}) noktaları ile y ekseni üzerindeki C(0, t) noktası veriliyor. C noktası AB doğrusunun üst tarafındadır ve ABC üçgeninin alanı {=dx*h/2} birimkaredir. t kaçtır?",
        "Points A({=j*dx}, {=n+j*dy}), B({=(j+1)*dx}, {=n+(j+1)*dy}) and C(0, t) on the y-axis are given. C lies above line AB and the area of triangle ABC is {=dx*h/2} square units. What is t?",
        "Gegeben sind A({=j*dx}, {=n+j*dy}), B({=(j+1)*dx}, {=n+(j+1)*dy}) und C(0, t) auf der y-Achse. C liegt oberhalb der Geraden AB, und das Dreieck ABC hat die Fläche {=dx*h/2}. Wie groß ist t?"),
      L3(["AB eğimi {=dy/dx:k}; doğru y eksenini (0, {n}) noktasında keser.", "C'den A ve B'ye göre alan: ½ · (t − {n}) · {dx} = {=dx*h/2}.", "t − {n} = {h}, t = {x}."],
        ["Slope of AB is {=dy/dx:k}; the line meets the y-axis at (0, {n}).", "Area with C on the y-axis: ½ · (t − {n}) · {dx} = {=dx*h/2}.", "t − {n} = {h}, t = {x}."],
        ["Die Steigung von AB ist {=dy/dx:k}; die Gerade schneidet die y-Achse in (0, {n}).", "Fläche mit C auf der y-Achse: ½ · (t − {n}) · {dx} = {=dx*h/2}.", "t − {n} = {h}, t = {x}."]), { kesir: true }),
    K({ m: { values: [3, 4, 5] }, n: { min: 1, max: 4 }, k: { min: 2, max: 6 }, x1: { min: 1, max: 2 }, g: { min: 1, max: 3 }, r: "(m - 2) * k + n",
      x: "k", d1: "m * k + n", d2: "(r + n) / (m - 2)", d3: "(r - n) / m", d4: "r - n" }, ["k != x1", "k != x1 + g", "m * (x1 + g) + n <= 20", "m * k + n <= 30"],
      T("A({x1}, {=m*x1+n}) ve B({=x1+g}, {=m*(x1+g)+n}) noktaları veriliyor. C(k, 2k + {r}) noktası için A, B, C noktaları bir üçgen oluşturmuyorsa k kaçtır?",
        "Points A({x1}, {=m*x1+n}) and B({=x1+g}, {=m*(x1+g)+n}) are given. If A, B and C(k, 2k + {r}) do not form a triangle, what is k?",
        "Gegeben sind A({x1}, {=m*x1+n}) und B({=x1+g}, {=m*(x1+g)+n}). Wenn A, B und C(k, 2k + {r}) kein Dreieck bilden, wie groß ist k?"),
      L3(["Üçgen oluşmaması için C, AB doğrusu üzerinde olmalıdır.", "AB doğrusu: eğim {m}, denklem y = {m}x + {n}.", "{m}k + {n} = 2k + {r} denkleminden k = {x}."],
        ["No triangle means C lies on line AB.", "Line AB: slope {m}, equation y = {m}x + {n}.", "{m}k + {n} = 2k + {r} gives k = {x}."],
        ["Kein Dreieck heißt, C liegt auf der Geraden AB.", "Gerade AB: Steigung {m}, Gleichung y = {m}x + {n}.", "Aus {m}k + {n} = 2k + {r} folgt k = {x}."]), { kesir: true }),
    K({ i: { min: 1, max: 6 }, p: "pick(i, 1, 2, 1, 3, 2, 3)", q: "pick(i, 2, 1, 3, 1, 3, 2)", m: { min: 1, max: 3 }, w: { min: 2, max: 8 },
      x: "p * w * m * q * w * p / (2 * (p + q))", d1: "p * w * m * q * w / 2", d2: "p * w * m * q * w * q / (2 * (p + q))", d3: "p * w * m * q * w / 4", d4: "p * w * m * q * w * p / (p + q)" },
      ["p * w <= 16", "m * q * w <= 24", "m * q != p"],
      T("O başlangıç noktası, A({=p*w}, 0) ve B(0, {=m*q*w}) olmak üzere OAB üçgeninde y = {if:m == 1||{m}}x doğrusu [AB] kenarını P noktasında kesiyor (şekil). OAP üçgeninin alanı kaç birimkaredir?",
        "With O the origin, A({=p*w}, 0) and B(0, {=m*q*w}), the line y = {if:m == 1||{m}}x cuts side [AB] of triangle OAB at P (figure). What is the area of triangle OAP in square units?",
        "Mit O als Ursprung, A({=p*w}, 0) und B(0, {=m*q*w}) schneidet die Gerade y = {if:m == 1||{m}}x die Seite [AB] des Dreiecks OAB in P (Abbildung). Wie groß ist die Fläche des Dreiecks OAP?"),
      L3(["AB doğrusu: y = {=m*q*w} − {=m*q/p:k} · x.", "{if:m == 1||{m}}x = {=m*q*w} − {=m*q/p:k} · x, x = {=p*q*w/(p+q):k}; P'nin ordinatı {=m*p*q*w/(p+q):k}.", "Alan = ½ · {=p*w} · {=m*p*q*w/(p+q):k} = {=x:k}."],
        ["Line AB: y = {=m*q*w} − {=m*q/p:k} · x.", "{if:m == 1||{m}}x = {=m*q*w} − {=m*q/p:k} · x, x = {=p*q*w/(p+q):k}; P has y = {=m*p*q*w/(p+q):k}.", "Area = ½ · {=p*w} · {=m*p*q*w/(p+q):k} = {=x:k}."],
        ["Gerade AB: y = {=m*q*w} − {=m*q/p:k} · x.", "{if:m == 1||{m}}x = {=m*q*w} − {=m*q/p:k} · x, x = {=p*q*w/(p+q):k}; P hat y = {=m*p*q*w/(p+q):k}.", "Fläche = ½ · {=p*w} · {=m*p*q*w/(p+q):k} = {=x:k}."]), { kesir: true }),
  ];
  QB.add(sekilli({ subject: "matematik", grade: 10, id: "mat-10-ucgen-analitik-zor", topic: "mat-analitik", level: 3, ...UZ[0], scenarios: [{}, ...UZ.slice(1)] }));

  // ---------- 2) Harita ve rota (açık uçlu) ----------
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const KS = { kesir: true };
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  SEKIL["yazili-mat-10-analitik-harita"] = [
    // şehir planı
    (v, f) => {
      const A = [v.u * v.j, v.s * v.j + v.n], B = [A[0] + v.u * v.t, A[1] + v.s * v.t], P = [A[0] + v.u * v.g - v.s * v.w, A[1] + v.s * v.g + v.u * v.w];
      return duzlem(f, { nokta: [{ ad: "A", p: A, d: [1, 1] }, { ad: "B", p: B }, { ad: "P", p: P, d: [1, -1] }], cizgi: [[A, B]], sinir: [[0, 0], [0, P[1] + 3]] });
    },
    // drone rotası
    (v, f) => {
      const A = [v.c * v.a + v.e, v.c * v.b], B = [A[0] + 3 * v.a, A[1] + 3 * v.b], K = [A[0] + v.a, A[1] + v.b];
      return duzlem(f, { nokta: [{ ad: "A", p: A, d: [1, 1] }, { ad: "B", p: B, d: [-1, -1] }, { ad: "K", p: K, koor: false, d: [-1, -1] }], cizgi: [[A, B]] });
    },
    // tarla sınırı
    (v, f) => {
      const D = [v.ax + 3 * v.k, v.ay + 4 * v.k], A = [v.ax, v.ay], B = [D[0] - v.e, D[1] + v.g], C = [D[0] + v.e, D[1] - v.g];
      return duzlem(f, { nokta: [{ ad: "A", p: A, d: [1, 1] }, ...ad(["B", "C"], [B, C]), { ad: "D", p: D, koor: false, d: [1, -1] }], cizgi: [...halka([A, B, C]), [A, D, "dash"]], dolgu: [[A, B, C]] });
    },
    // metro hattı
    (v, f) => {
      const A = [v.ax, v.ay], B = [v.ax + 2 * v.a * v.k, v.ay + 2 * v.b * v.k], M = [v.ax + v.a * v.k, v.ay + v.b * v.k];
      return duzlem(f, { nokta: [{ ad: "A", p: A, d: [1, 1] }, { ad: "B", p: B, d: [-1, -1] }, { ad: "M", p: M, koor: false, d: [1, 1] }], cizgi: [[A, B], [[M[0] + 0.6 * v.b, M[1] - 0.6 * v.a], [M[0] - 0.6 * v.b, M[1] + 0.6 * v.a], "dash"]],
        dik: [[M, B, [M[0] - v.b, M[1] + v.a]]] });
    },
    // oyun sahnesi
    (v, f) => {
      const A = [v.u * v.j + v.s * v.w, v.s * v.j], B = [A[0] + v.u * v.t, A[1] + v.s * v.t], E = [A[0] + v.u * v.h - v.s * v.w, A[1] + v.s * v.h + v.u * v.w];
      return duzlem(f, { nokta: [{ ad: "A", p: A, d: [1, 1] }, ...ad(["B", "E"], [B, E])], cizgi: [[A, B]] });
    },
  ];
  const SEHIR = {
    vars: { i: { min: 1, max: 2 }, u: "pick(i, 4, 3)", s: "pick(i, 3, 4)", j: { min: 1, max: 2 }, n: { min: 1, max: 5 }, t: { min: 2, max: 3 }, g: { min: 0, max: 1 }, w: { min: 1, max: 2 } },
    where: ["u * j + u * g - s * w > 0", "g < t"],
    text: gir("Birimi 100 m olan bir şehir planında d caddesi A({=u*j}, {=s*j+n}) ve B({=u*(j+t)}, {=s*(j+t)+n}) noktalarından geçen doğru boyunca uzanıyor; P({=u*(j+g)-s*w}, {=s*(j+g)+n+u*w}) noktasında bir okul var (şekil).",
      "On a city plan with unit 100 m, avenue d runs along the line through A({=u*j}, {=s*j+n}) and B({=u*(j+t)}, {=s*(j+t)+n}); a school stands at P({=u*(j+g)-s*w}, {=s*(j+g)+n+u*w}) (figure).",
      "Auf einem Stadtplan mit der Einheit 100 m verläuft die Allee d entlang der Geraden durch A({=u*j}, {=s*j+n}) und B({=u*(j+t)}, {=s*(j+t)+n}); in P({=u*(j+g)-s*w}, {=s*(j+g)+n+u*w}) steht eine Schule (Abbildung)."),
    parts: [
      say(2, "s / u", ["d caddesinin eğimi kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the slope of avenue d? (A fraction is allowed.)", "Welche Steigung hat die Allee d? (Ein Bruch ist erlaubt.)"],
        ["Eğim = ({=s*(j+t)+n} − {=s*j+n}) ÷ ({=u*(j+t)} − {=u*j}) = {=s/u:k}.", "Slope = ({=s*(j+t)+n} − {=s*j+n}) ÷ ({=u*(j+t)} − {=u*j}) = {=s/u:k}.", "Steigung = ({=s*(j+t)+n} − {=s*j+n}) ÷ ({=u*(j+t)} − {=u*j}) = {=s/u:k}."], KS),
      say(2, "n", ["d doğrusu y eksenini hangi ordinatlı noktada keser?", "At which y-coordinate does line d cross the y-axis?", "In welcher y-Koordinate schneidet d die y-Achse?"],
        ["y = {=s/u:k} · x + b; A noktasından b = {=s*j+n} − {=s*j} = {n}.", "y = {=s/u:k} · x + b; from A, b = {=s*j+n} − {=s*j} = {n}.", "y = {=s/u:k} · x + b; aus A folgt b = {=s*j+n} − {=s*j} = {n}."]),
      say(2, "500 * w", ["Okuldan caddeye yapılacak en kısa yol kaç metredir?", "How long is the shortest path from the school to the avenue, in metres?", "Wie lang ist der kürzeste Weg von der Schule zur Allee in Metern?"],
        ["P'den d'ye inilen dikmenin ayağı ({=u*(j+g)}, {=s*(j+g)+n}); uzaklık √({=s*w}² + {=u*w}²) = {=5*w} birim = {=500*w} m.", "The foot of the perpendicular from P is ({=u*(j+g)}, {=s*(j+g)+n}); distance √({=s*w}² + {=u*w}²) = {=5*w} units = {=500*w} m.", "Der Lotfußpunkt von P ist ({=u*(j+g)}, {=s*(j+g)+n}); Abstand √({=s*w}² + {=u*w}²) = {=5*w} Einheiten = {=500*w} m."]),
      say(2, "n + 25 * w / u", ["Okuldan geçen ve d'ye paralel yapılacak yeni sokak y eksenini hangi ordinatlı noktada keser?", "A new street through the school parallel to d crosses the y-axis at which y-coordinate?", "In welcher y-Koordinate schneidet die neue, zu d parallele Straße durch die Schule die y-Achse?"],
        ["Aynı eğim: b = {=s*(j+g)+n+u*w} − {=s/u:k} · {=u*(j+g)-s*w} = {=n+25*w/u:k}.", "Same slope: b = {=s*(j+g)+n+u*w} − {=s/u:k} · {=u*(j+g)-s*w} = {=n+25*w/u:k}.", "Gleiche Steigung: b = {=s*(j+g)+n+u*w} − {=s/u:k} · {=u*(j+g)-s*w} = {=n+25*w/u:k}."], KS),
      yazi(["En kısa yolun neden caddeye dik olması gerektiğini açıklayınız ve bu yolun eğimini yazınız.", "Explain why the shortest path must be perpendicular to the avenue and state its slope.", "Erkläre, warum der kürzeste Weg senkrecht zur Allee sein muss, und gib seine Steigung an."],
        ["P'den d'ye çizilen dik parça ile başka bir noktaya giden parça bir dik üçgen oluşturur; eğik parça hipotenüs olduğundan dikmeden uzundur. Yolun eğimi d'nin eğimiyle çarpımı −1 olan sayıdır: −{=u/s:k}.", "The perpendicular and any other segment from P to d form a right triangle in which the other segment is the hypotenuse, so it is longer. The slope is the number whose product with that of d is −1: −{=u/s:k}.", "Das Lot und jede andere Strecke von P zu d bilden ein rechtwinkliges Dreieck, in dem diese Strecke die Hypotenuse und damit länger ist. Die Steigung ergibt mit der von d das Produkt −1: −{=u/s:k}."],
        [["Dikmenin en kısa olduğunu dik üçgenle gerekçelendirir.", "Justifies with a right triangle.", "Begründet mit einem rechtwinkligen Dreieck."], ["Eğimler çarpımının −1 olduğunu yazar.", "States that the slopes multiply to −1.", "Nennt das Produkt −1."], ["Dik yolun eğimini doğru yazar.", "Gives the correct slope.", "Gibt die richtige Steigung an."]]),
    ],
  };
  const DRONE = {
    vars: { i: { min: 1, max: 4 }, a: "pick(i, 3, 4, 6, 8)", b: "pick(i, 4, 3, 8, 6)", c: { min: 1, max: 1 }, e: { min: 1, max: 5 }, hz: { values: [45, 60, 75, 90] }, L: "round(sqrt(a * a + b * b))" },
    where: [],
    text: gir("Kilometre ölçekli bir koordinat sisteminde bir drone A({=c*a+e}, {=c*b}) noktasından B({=c*a+e+3*a}, {=c*b+3*b}) noktasına sabit {hz} km/sa hızla düz uçuyor. K noktası [AB] üzerindedir ve |AK| : |KB| = 1 : 2'dir (şekil).",
      "In a coordinate system in kilometres a drone flies straight from A({=c*a+e}, {=c*b}) to B({=c*a+e+3*a}, {=c*b+3*b}) at a constant {hz} km/h. K lies on [AB] with |AK| : |KB| = 1 : 2 (figure).",
      "In einem Koordinatensystem in Kilometern fliegt eine Drohne geradeaus von A({=c*a+e}, {=c*b}) nach B({=c*a+e+3*a}, {=c*b+3*b}) mit konstant {hz} km/h. K liegt auf [AB] mit |AK| : |KB| = 1 : 2 (Abbildung)."),
    parts: [
      say(2, "3 * L", ["Rotanın uzunluğu kaç km'dir?", "How long is the route, in km?", "Wie lang ist die Route in km?"],
        ["|AB| = √({=3*a}² + {=3*b}²) = {=3*L} km.", "|AB| = √({=3*a}² + {=3*b}²) = {=3*L} km.", "|AB| = √({=3*a}² + {=3*b}²) = {=3*L} km."]),
      say(2, "2 * c * (a + b) / 2 + e + a + b", ["K noktasının apsisi ile ordinatının toplamı kaçtır?", "What is the sum of the coordinates of K?", "Wie groß ist die Summe der Koordinaten von K?"],
        ["K = A + (B − A) ÷ 3 = ({=c*a+e+a}, {=c*b+b}); toplam {=c*a+e+a+c*b+b}.", "K = A + (B − A) ÷ 3 = ({=c*a+e+a}, {=c*b+b}); the sum is {=c*a+e+a+c*b+b}.", "K = A + (B − A) ÷ 3 = ({=c*a+e+a}, {=c*b+b}); die Summe ist {=c*a+e+a+c*b+b}."]),
      say(2, "180 * L / hz", ["Drone A'dan B'ye kaç dakikada uçar? (Kesir olarak yazabilirsiniz.)", "How many minutes does the flight from A to B take? (A fraction is allowed.)", "Wie viele Minuten dauert der Flug von A nach B? (Ein Bruch ist erlaubt.)"],
        ["Süre = {=3*L} ÷ {hz} saat = {=180*L/hz:k} dakika.", "Time = {=3*L} ÷ {hz} hours = {=180*L/hz:k} minutes.", "Zeit = {=3*L} ÷ {hz} Stunden = {=180*L/hz:k} Minuten."], KS),
      say(2, "e", ["AB doğrusu x eksenini hangi apsisli noktada keser?", "At which x-coordinate does line AB cross the x-axis?", "In welcher x-Koordinate schneidet die Gerade AB die x-Achse?"],
        ["Eğim {=b/a:k}; y − {=c*b} = {=b/a:k} · (x − {=c*a+e}), y = 0 için x = {e}.", "Slope {=b/a:k}; y − {=c*b} = {=b/a:k} · (x − {=c*a+e}), for y = 0, x = {e}.", "Steigung {=b/a:k}; y − {=c*b} = {=b/a:k} · (x − {=c*a+e}), für y = 0 ist x = {e}."]),
      yazi(["İkinci bir drone, denklemi y = {=b/a:k} · x olan doğru boyunca uçuyor. İki rotanın kesişip kesişmediğini gerekçesiyle açıklayınız.", "A second drone flies along the line y = {=b/a:k} · x. Explain whether the two routes cross.", "Eine zweite Drohne fliegt entlang der Geraden y = {=b/a:k} · x. Erkläre, ob sich die beiden Routen schneiden."],
        ["Kesişmez. İki doğrunun eğimi {=b/a:k} olduğundan paraleldir; birincisi x eksenini ({e}, 0) noktasında, ikincisi başlangıçta keser, yani çakışık değildir.", "They do not cross. Both slopes are {=b/a:k}, so the lines are parallel; the first meets the x-axis at ({e}, 0), the second at the origin, so they do not coincide.", "Sie schneiden sich nicht. Beide Steigungen sind {=b/a:k}, also parallel; die erste trifft die x-Achse in ({e}, 0), die zweite im Ursprung, sie fallen nicht zusammen."],
        [["Eğimlerin eşit olduğunu belirtir.", "States that the slopes are equal.", "Nennt die gleichen Steigungen."], ["Doğruların çakışmadığını gösterir.", "Shows the lines do not coincide.", "Zeigt, dass die Geraden nicht zusammenfallen."], ["Kesişmedikleri sonucuna varır.", "Concludes that they do not cross.", "Folgert, dass sie sich nicht schneiden."]]),
    ],
  };
  const TARLA = {
    vars: { ax: { min: 1, max: 3 }, ay: { min: 3, max: 5 }, k: { values: [3] }, e: { min: 2, max: 5 }, g: { min: 1, max: 4 } },
    where: ["ax + 9 - e > 0", "3 * g != 4 * e"],
    text: gir("Birimi 10 m olan bir planda üçgen biçimli bir tarlanın köşeleri A({ax}, {ay}), B({=ax+3*k-e}, {=ay+4*k+g}) ve C({=ax+3*k+e}, {=ay+4*k-g}) noktalarındadır. D noktası [BC]'nin orta noktasıdır (şekil).",
      "On a plan with unit 10 m a triangular field has its corners at A({ax}, {ay}), B({=ax+3*k-e}, {=ay+4*k+g}) and C({=ax+3*k+e}, {=ay+4*k-g}). D is the midpoint of [BC] (figure).",
      "Auf einem Plan mit der Einheit 10 m hat ein dreieckiges Feld die Ecken A({ax}, {ay}), B({=ax+3*k-e}, {=ay+4*k+g}) und C({=ax+3*k+e}, {=ay+4*k-g}). D ist der Mittelpunkt von [BC] (Abbildung)."),
    parts: [
      say(2, "50 * k", ["A köşesinden D noktasına çekilecek çit kaç metredir?", "How long is the fence from corner A to D, in metres?", "Wie lang ist der Zaun von der Ecke A nach D in Metern?"],
        ["D = ({=ax+3*k}, {=ay+4*k}); |AD| = √({=3*k}² + {=4*k}²) = {=5*k} birim = {=50*k} m.", "D = ({=ax+3*k}, {=ay+4*k}); |AD| = √({=3*k}² + {=4*k}²) = {=5*k} units = {=50*k} m.", "D = ({=ax+3*k}, {=ay+4*k}); |AD| = √({=3*k}² + {=4*k}²) = {=5*k} Einheiten = {=50*k} m."]),
      say(2, "100 * k * (4 * e + 3 * g)", ["Tarlanın alanı kaç m²'dir?", "What is the area of the field in m²?", "Wie groß ist das Feld in m²?"],
        ["Köşe koordinatlarıyla alan {=k*(4*e+3*g)} birimkaredir; 1 birimkare = 100 m² olduğundan {=100*k*(4*e+3*g)} m².", "From the coordinates the area is {=k*(4*e+3*g)} square units; one square unit is 100 m², so {=100*k*(4*e+3*g)} m².", "Aus den Koordinaten folgt die Fläche {=k*(4*e+3*g)} FE; 1 FE = 100 m², also {=100*k*(4*e+3*g)} m²."]),
      say(2, "ax + ay + 2 * 7 * k / 3", ["Tarlanın ağırlık merkezine bir kuyu açılacaktır. Kuyunun koordinatlarının toplamı kaçtır?", "A well is dug at the centroid. What is the sum of its coordinates?", "Im Schwerpunkt wird ein Brunnen gegraben. Wie groß ist die Summe seiner Koordinaten?"],
        ["G, [AD] üzerinde A'dan üçte iki uzaklıktadır: G = ({=ax+2*k}, {=ay+8*k/3:k}); toplam {=ax+ay+14*k/3:k}.", "G lies on [AD] two thirds from A: G = ({=ax+2*k}, {=ay+8*k/3:k}); sum {=ax+ay+14*k/3:k}.", "G liegt auf [AD], zwei Drittel von A entfernt: G = ({=ax+2*k}, {=ay+8*k/3:k}); Summe {=ax+ay+14*k/3:k}."], KS),
      say(2, "g / e", ["BC sınırının eğiminin mutlak değeri kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the absolute value of the slope of side BC? (A fraction is allowed.)", "Wie groß ist der Betrag der Steigung der Seite BC? (Ein Bruch ist erlaubt.)"],
        ["Eğim = ({=ay+4*k-g} − {=ay+4*k+g}) ÷ ({=ax+3*k+e} − {=ax+3*k-e}) = −{=g/e:k}; mutlak değeri {=g/e:k}.", "Slope = ({=ay+4*k-g} − {=ay+4*k+g}) ÷ ({=ax+3*k+e} − {=ax+3*k-e}) = −{=g/e:k}; absolute value {=g/e:k}.", "Steigung = ({=ay+4*k-g} − {=ay+4*k+g}) ÷ ({=ax+3*k+e} − {=ax+3*k-e}) = −{=g/e:k}; Betrag {=g/e:k}."], KS),
      yazi(["İki kardeş tarlayı [AD] çitiyle paylaşıyor. Biri, parçaların biçimleri farklı olduğu için alanlarının da farklı olacağını söylüyor. Bu sözü değerlendiriniz.", "Two siblings divide the field with fence [AD]. One says the parts have different shapes, so different areas. Assess this claim.", "Zwei Geschwister teilen das Feld durch den Zaun [AD]. Einer sagt, die Teile hätten verschiedene Formen, also verschiedene Flächen. Beurteile das."],
        ["Söz yanlıştır. ABD ve ADC üçgenlerinin tabanları eşittir (|BD| = |DC|) ve A'dan BC doğrusuna inen yükseklikleri ortaktır; alanları eşittir, her biri {=100*k*(4*e+3*g)/2} m²'dir.", "The claim is false. Triangles ABD and ADC have equal bases (|BD| = |DC|) and a common height from A, so their areas are equal: {=100*k*(4*e+3*g)/2} m² each.", "Die Aussage ist falsch. ABD und ADC haben gleiche Grundseiten (|BD| = |DC|) und dieselbe Höhe von A, also gleiche Flächen: je {=100*k*(4*e+3*g)/2} m²."],
        [["Sözün yanlış olduğunu belirtir.", "States the claim is wrong.", "Nennt die Aussage falsch."], ["Eşit taban ve ortak yüksekliği gösterir.", "Shows equal bases and common height.", "Zeigt gleiche Grundseiten und Höhe."], ["Her parçanın alanını hesaplar.", "Computes each area.", "Berechnet jede Fläche."]]),
    ],
  };
  const METRO = {
    vars: { i: { min: 1, max: 2 }, a: "pick(i, 3, 4)", b: "pick(i, 4, 3)", k: { min: 1, max: 2 }, ax: { min: 1, max: 4 }, ay: { min: 1, max: 4 }, hz: { values: [40, 48, 50, 60] } },
    where: [],
    text: gir("Kilometre ölçekli bir şehir haritasında düz bir metro hattının uç istasyonları A({ax}, {ay}) ve B({=ax+2*a*k}, {=ay+2*b*k}) noktalarındadır. Aktarma istasyonu M, [AB]'nin orta noktasındadır; M'den hatta dik ikinci bir hat geçecektir (şekil).",
      "On a city map in kilometres, a straight metro line has terminals A({ax}, {ay}) and B({=ax+2*a*k}, {=ay+2*b*k}). The interchange M is the midpoint of [AB]; a second line will run through M perpendicular to the first (figure).",
      "Auf einem Stadtplan in Kilometern hat eine gerade U-Bahn-Linie die Endstationen A({ax}, {ay}) und B({=ax+2*a*k}, {=ay+2*b*k}). Der Umsteigebahnhof M ist der Mittelpunkt von [AB]; durch M soll senkrecht eine zweite Linie verlaufen (Abbildung)."),
    parts: [
      say(2, "10 * k", ["A ile B arası kaç kilometredir?", "How far apart are A and B, in km?", "Wie weit sind A und B voneinander entfernt (km)?"],
        ["|AB| = √({=2*a*k}² + {=2*b*k}²) = {=10*k} km.", "|AB| = √({=2*a*k}² + {=2*b*k}²) = {=10*k} km.", "|AB| = √({=2*a*k}² + {=2*b*k}²) = {=10*k} km."]),
      say(2, "ax + a * k + ay + b * k", ["M noktasının koordinatlarının toplamı kaçtır?", "What is the sum of the coordinates of M?", "Wie groß ist die Summe der Koordinaten von M?"],
        ["M = ({=ax+a*k}, {=ay+b*k}); toplam {=ax+a*k+ay+b*k}.", "M = ({=ax+a*k}, {=ay+b*k}); sum {=ax+a*k+ay+b*k}.", "M = ({=ax+a*k}, {=ay+b*k}); Summe {=ax+a*k+ay+b*k}."]),
      say(2, "600 * k / hz", ["Tren {hz} km/sa ortalama hızla A'dan B'ye kaç dakikada gider? (Kesir olarak yazabilirsiniz.)", "At an average {hz} km/h, how many minutes does the train take from A to B? (A fraction is allowed.)", "Wie viele Minuten braucht der Zug bei durchschnittlich {hz} km/h von A nach B? (Ein Bruch ist erlaubt.)"],
        ["Süre = {=10*k} ÷ {hz} saat = {=600*k/hz:k} dakika.", "Time = {=10*k} ÷ {hz} h = {=600*k/hz:k} min.", "Zeit = {=10*k} ÷ {hz} h = {=600*k/hz:k} min."], KS),
      say(2, "ay + b * k + a * (ax + a * k) / b", ["İkinci hattın doğrusu y eksenini hangi ordinatlı noktada keser? (Kesir olarak yazabilirsiniz.)", "At which y-coordinate does the second line cross the y-axis? (A fraction is allowed.)", "In welcher y-Koordinate schneidet die zweite Linie die y-Achse? (Ein Bruch ist erlaubt.)"],
        ["İlk hattın eğimi {=b/a:k}, dik hattınki −{=a/b:k}; y = {=ay+b*k} + {=a/b:k} · {=ax+a*k} = {=ay+b*k+a*(ax+a*k)/b:k}.", "The first line has slope {=b/a:k}, the perpendicular −{=a/b:k}; y = {=ay+b*k} + {=a/b:k} · {=ax+a*k} = {=ay+b*k+a*(ax+a*k)/b:k}.", "Die erste Linie hat die Steigung {=b/a:k}, die senkrechte −{=a/b:k}; y = {=ay+b*k} + {=a/b:k} · {=ax+a*k} = {=ay+b*k+a*(ax+a*k)/b:k}."], KS),
      yazi(["İkinci hat üzerinde kurulacak bir P istasyonu için belediye \"A'ya ve B'ye kuş uçuşu uzaklığı eşit olacaktır\" diyor. Bu doğru mudur? Açıklayınız.", "For a station P on the second line the council says its straight-line distances to A and B will be equal. Is that right? Explain.", "Für eine Station P auf der zweiten Linie sagt die Stadt, ihre Luftlinien nach A und B seien gleich. Stimmt das? Erkläre."],
        ["Doğrudur. İkinci hat [AB]'nin orta dikmesidir: PMA ve PMB dik üçgenlerinde |MA| = |MB| = {=5*k} km ve [PM] ortaktır; Pisagor'dan |PA| = |PB|.", "It is right. The second line is the perpendicular bisector of [AB]: in the right triangles PMA and PMB, |MA| = |MB| = {=5*k} km and [PM] is shared, so |PA| = |PB| by Pythagoras.", "Das stimmt. Die zweite Linie ist die Mittelsenkrechte von [AB]: In PMA und PMB ist |MA| = |MB| = {=5*k} km und [PM] gemeinsam, also |PA| = |PB|."],
        [["Sözün doğru olduğunu belirtir.", "States the claim is right.", "Nennt die Aussage richtig."], ["İkinci hattın orta dikme olduğunu yazar.", "Identifies the perpendicular bisector.", "Erkennt die Mittelsenkrechte."], ["Eşliği ya da Pisagor'u kullanır.", "Uses congruence or Pythagoras.", "Nutzt Kongruenz oder Pythagoras."]]),
    ],
  };
  const OYUN = {
    vars: { i: { min: 1, max: 2 }, u: "pick(i, 4, 3)", s: "pick(i, 3, 4)", j: { min: 1, max: 2 }, t: { min: 3, max: 4 }, h: { min: 1, max: 2 }, w: { min: 1, max: 2 }, r: { values: [8, 12] }, hz: { values: [2, 4] } },
    where: ["h < t", "u * j + u * h > 0"],
    text: gir("Bir bilgisayar oyununda ekran birimleriyle karakter A({=u*j+s*w}, {=s*j}) noktasından B({=u*(j+t)+s*w}, {=s*(j+t)}) noktasına saniyede {hz} birim hızla düz yürüyor. E({=u*(j+h)}, {=s*(j+h)+u*w}) noktasındaki nöbetçi, kendisine {r} birim ya da daha yakına gelen karakteri görüyor (şekil).",
      "In a video game, in screen units, a character walks straight from A({=u*j+s*w}, {=s*j}) to B({=u*(j+t)+s*w}, {=s*(j+t)}) at {hz} units per second. A guard at E({=u*(j+h)}, {=s*(j+h)+u*w}) sees a character that comes within {r} units (figure).",
      "In einem Computerspiel läuft eine Figur (in Bildschirmeinheiten) geradlinig von A({=u*j+s*w}, {=s*j}) nach B({=u*(j+t)+s*w}, {=s*(j+t)}) mit {hz} Einheiten pro Sekunde. Ein Wächter in E({=u*(j+h)}, {=s*(j+h)+u*w}) sieht eine Figur, die höchstens {r} Einheiten entfernt ist (Abbildung)."),
    parts: [
      say(2, "s / u", ["Karakterin yolunun eğimi kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the slope of the path? (A fraction is allowed.)", "Welche Steigung hat der Weg? (Ein Bruch ist erlaubt.)"],
        ["Eğim = ({=s*(j+t)} − {=s*j}) ÷ ({=u*(j+t)+s*w} − {=u*j+s*w}) = {=s/u:k}.", "Slope = ({=s*(j+t)} − {=s*j}) ÷ ({=u*(j+t)+s*w} − {=u*j+s*w}) = {=s/u:k}.", "Steigung = ({=s*(j+t)} − {=s*j}) ÷ ({=u*(j+t)+s*w} − {=u*j+s*w}) = {=s/u:k}."], KS),
      say(2, "(u * j + s * w + u * h) + (s * j + s * h)", ["Yol üzerinde nöbetçiye en yakın H noktasının koordinatlarının toplamı kaçtır?", "What is the sum of the coordinates of the point H on the path closest to the guard?", "Wie groß ist die Summe der Koordinaten des Wegpunkts H, der dem Wächter am nächsten ist?"],
        ["EH yola diktir; H = ({=u*(j+h)+s*w}, {=s*(j+h)}), toplam {=u*(j+h)+s*w+s*(j+h)}.", "EH is perpendicular to the path; H = ({=u*(j+h)+s*w}, {=s*(j+h)}), sum {=u*(j+h)+s*w+s*(j+h)}.", "EH steht senkrecht auf dem Weg; H = ({=u*(j+h)+s*w}, {=s*(j+h)}), Summe {=u*(j+h)+s*w+s*(j+h)}."]),
      say(2, "5 * w", ["Nöbetçinin yola uzaklığı kaç birimdir?", "How far is the guard from the path, in units?", "Wie weit ist der Wächter vom Weg entfernt?"],
        ["|EH| = √({=s*w}² + {=u*w}²) = {=5*w}.", "|EH| = √({=s*w}² + {=u*w}²) = {=5*w}.", "|EH| = √({=s*w}² + {=u*w}²) = {=5*w}."]),
      say(2, "5 * h / hz", ["Karakter A'dan yola çıktıktan kaç saniye sonra H noktasına varır? (Kesir olarak yazabilirsiniz.)", "After how many seconds does the character reach H from A? (A fraction is allowed.)", "Nach wie vielen Sekunden erreicht die Figur von A aus den Punkt H? (Ein Bruch ist erlaubt.)"],
        ["|AH| = √({=u*h}² + {=s*h}²) = {=5*h}; süre {=5*h} ÷ {hz} = {=5*h/hz:k} s.", "|AH| = √({=u*h}² + {=s*h}²) = {=5*h}; time {=5*h} ÷ {hz} = {=5*h/hz:k} s.", "|AH| = √({=u*h}² + {=s*h}²) = {=5*h}; Zeit {=5*h} ÷ {hz} = {=5*h/hz:k} s."], KS),
      yazi(["Nöbetçi karakteri görür mü? En yakın konuma dayanarak gerekçenizi yazınız.", "Does the guard see the character? Justify using the closest position.", "Sieht der Wächter die Figur? Begründe mit der nächsten Position."],
        ["{if:5*w <= r|Görür|Görmez}. Yol üzerindeki noktalar içinde nöbetçiye en yakını dikme ayağı H'dir ve uzaklık {=5*w} birimdir; bu değer {r} sayısından {if:5*w <= r|küçüktür, karakter H yakınında görülür.|büyüktür, yol boyunca hiçbir noktada görülemez.}", "{if:5*w <= r|Yes|No}. The closest point of the path is the foot H of the perpendicular, at {=5*w} units; this is {if:5*w <= r|less than {r}, so the character is seen near H.|more than {r}, so it is never seen.}", "{if:5*w <= r|Ja|Nein}. Am nächsten ist der Lotfußpunkt H mit {=5*w} Einheiten; das ist {if:5*w <= r|weniger als {r}, die Figur wird bei H gesehen.|mehr als {r}, sie wird nie gesehen.}"],
        [["En yakın noktanın dikme ayağı olduğunu belirtir.", "Identifies the foot of the perpendicular.", "Erkennt den Lotfußpunkt."], ["En kısa uzaklığı görüş uzaklığıyla karşılaştırır.", "Compares with the sight distance.", "Vergleicht mit der Sichtweite."], ["Doğru sonuca varır.", "Draws the correct conclusion.", "Zieht den richtigen Schluss."]]),
    ],
  };
  const AH = [SEHIR, DRONE, TARLA, METRO, OYUN];
  QB.add(sekilli({ subject: "matematik", grade: 10, type: "yazili", id: "yazili-mat-10-analitik-harita", topic: "mat-analitik", level: 2, skills: ["model", "hesap", "gerekce"], ...AH[0], scenarios: [{}, ...AH.slice(1)] }));

  // ---------- 3) Olasılık yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps) => ({ vars: { ...vars, ...FL }, where, text, statements, steps });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const sb = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  SEKIL["mat-10-olasilik-yargi"] = [
    (v, f) => {
      const s = f.svg(320, 120);
      [[40, "A", v.p], [180, "B", v.q]].forEach(([x, n, p]) => { kutu(f, s, x, 20, 100, 56); s.add(et(f, x + 50, 40, L(f, "sensör " + n, "sensor " + n, "Sensor " + n)), et(f, x + 50, 62, L(f, "kaçırma %" + p, "miss " + p + "%", "Fehler " + p + " %"))); });
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 170);
      s.add(f.path("M80,30 L92,120 Q160,142 228,120 L240,30", "ln thick"));
      for (let i = 0; i < v.n; i++) { const x = 112 + (i % 5) * 24, y = 108 - Math.floor(i / 5) * 24; s.add(f.circle(x, y, 9, i < v.r ? "liq2" : "liq"), f.circle(x, y, 9, "ln")); if (i < v.r) s.add(et(f, x, y, L(f, "k", "r", "r"), { size: 11 })); }
      s.add(et(f, 160, 156, L(f, "k: kırmızı top", "r: red ball", "r: rote Kugel"), { size: 11 }));
      return s;
    },
    (v, f) => {
      const N = v.N, cols = 10, w = 28, s = f.svg(320, Math.ceil(N / cols) * 30 + 10);
      for (let i = 1; i <= N; i++) { const x = 20 + ((i - 1) % cols) * w, y = 5 + Math.floor((i - 1) / cols) * 30; kutu(f, s, x, y, 24, 26); s.add(et(f, x + 12, y + 13, String(i), { size: 10 })); }
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 170);
      s.add(f.rect(14, 8, 292, 154, "ln"), f.circle(125, 88, 62, "ln"), f.circle(195, 88, 62, "ln"), et(f, 70, 22, L(f, "futbol", "football", "Fußball")), et(f, 250, 22, L(f, "tenis", "tennis", "Tennis")),
        et(f, 96, 90, String(v.fo)), et(f, 160, 90, String(v.both)), et(f, 224, 90, String(v.mo)), et(f, 288, 148, String(v.z)));
      return s;
    },
    (v, f) => {
      const s = f.svg(320, 190);
      const dal = (x1, y1, x2, y2, t) => s.add(f.line(x1, y1, x2, y2, "ln"), et(f, (x1 + x2) / 2, (y1 + y2) / 2, t, { size: 11 }));
      dal(28, 95, 110, 45, "%" + v.r); dal(28, 95, 110, 145, "%" + (100 - v.r)); dal(170, 45, 250, 22, "%" + v.g); dal(170, 45, 250, 70, "%" + (100 - v.g)); dal(170, 145, 250, 122, "%" + v.h); dal(170, 145, 250, 170, "%" + (100 - v.h));
      s.add(f.circle(28, 95, 4, "dot"), et(f, 140, 45, L(f, "yağmurlu", "rain", "Regen"), { size: 11 }), et(f, 140, 145, L(f, "yağışsız", "dry", "trocken"), { size: 11 }));
      [22, 122].forEach((y) => s.add(et(f, 256, y, L(f, "gecikir", "late", "spät"), { a: "start", size: 11 })));
      [70, 170].forEach((y) => s.add(et(f, 256, y, L(f, "vaktinde", "on time", "pünktlich"), { a: "start", size: 11 })));
      return s;
    },
  ];
  const OY = [
    yargi({ p: { values: [10, 20, 30, 40] }, q: { values: [10, 20, 30, 40, 50] } }, ["p != q"],
      T("Bir depoda birbirinden bağımsız çalışan A ve B duman sensörü vardır. Bir yangında A sensörünün dumanı algılayamama olasılığı %{p}, B sensörününki %{q} kadardır (şekil). Aşağıdaki yargıları inceleyiniz.",
        "A warehouse has two smoke sensors A and B that work independently. In a fire, sensor A misses the smoke with probability {p}% and sensor B with {q}% (figure). Examine the statements below.",
        "Ein Lager hat zwei unabhängig arbeitende Rauchmelder A und B. Bei einem Brand erkennt A den Rauch mit {p} % Wahrscheinlichkeit nicht, B mit {q} % (Abbildung). Prüfe die folgenden Aussagen."),
      [B("İki sensörün de dumanı algılama olasılığı %{=s1*(100-p)*(100-q)/100 + (1-s1)*(100-p-q)} olur.", "The probability that both sensors detect the smoke is {=s1*(100-p)*(100-q)/100 + (1-s1)*(100-p-q)}%.", "Die Wahrscheinlichkeit, dass beide den Rauch erkennen, ist {=s1*(100-p)*(100-q)/100 + (1-s1)*(100-p-q)} %.", "s1 == 1"),
        B("En az bir sensörün dumanı algılama olasılığı %{=s2*(100 - p*q/100) + (1-s2)*(100-(100-p)*(100-q)/100)} olur.", "The probability that at least one sensor detects the smoke is {=s2*(100 - p*q/100) + (1-s2)*(100-(100-p)*(100-q)/100)}%.", "Die Wahrscheinlichkeit, dass mindestens einer den Rauch erkennt, ist {=s2*(100 - p*q/100) + (1-s2)*(100-(100-p)*(100-q)/100)} %.", "s2 == 1"),
        B("A sensörünün dumanı algılayamadığı bilinirse B sensörünün de algılayamama olasılığı %{=s3*q + (1-s3)*p*q/100} olur.", "Given that sensor A missed the smoke, the probability that B also misses it is {=s3*q + (1-s3)*p*q/100}%.", "Wenn A den Rauch nicht erkannt hat, erkennt auch B ihn mit {=s3*q + (1-s3)*p*q/100} % nicht.", "s3 == 1")],
      L3(["Bağımsız olaylarda olasılıklar çarpılır: ikisi de algılar %{=100-p} · %{=100-q} = %{=(100-p)*(100-q)/100}.", "En az biri algılar: 100 − ikisi de algılamaz = %{=100-p*q/100}.", "Bağımsızlıkta A'nın durumu B'yi etkilemez: B'nin algılayamama olasılığı yine %{q}."],
        ["Independent events multiply: both detect {=100-p}% · {=100-q}% = {=(100-p)*(100-q)/100}%.", "At least one detects: 100 − both miss = {=100-p*q/100}%.", "Independence: A's result does not change B: B misses with {q}%."],
        ["Unabhängige Ereignisse werden multipliziert: beide erkennen {=100-p} % · {=100-q} % = {=(100-p)*(100-q)/100} %.", "Mindestens einer erkennt: 100 − beide verfehlen = {=100-p*q/100} %.", "Unabhängigkeit: A ändert nichts an B: B verfehlt mit {q} %."])),
    yargi({ r: { min: 3, max: 8 }, m: { min: 2, max: 7 }, n: "r + m" }, ["n <= 15"],
      T("Bir torbada {r} kırmızı ve {m} mavi top vardır (şekil). Torbadan geri koymadan art arda iki top çekiliyor. Aşağıdaki yargıları inceleyiniz.",
        "A bag holds {r} red and {m} blue balls (figure). Two balls are drawn one after the other without replacement. Examine the statements below.",
        "Ein Beutel enthält {r} rote und {m} blaue Kugeln (Abbildung). Zwei Kugeln werden nacheinander ohne Zurücklegen gezogen. Prüfe die folgenden Aussagen."),
      [B("İlk topun kırmızı olduğu bilinirse ikinci topun da kırmızı olma olasılığı {=(r-s1)/(n-s1):k} olur.", "Given that the first ball is red, the probability that the second is also red is {=(r-s1)/(n-s1):k}.", "Ist die erste Kugel rot, so ist auch die zweite mit Wahrscheinlichkeit {=(r-s1)/(n-s1):k} rot.", "s1 == 1"),
        B("İki topun da kırmızı olma olasılığı {=r*(r-s2)/(n*(n-s2)):k} olur.", "The probability that both balls are red is {=r*(r-s2)/(n*(n-s2)):k}.", "Die Wahrscheinlichkeit, dass beide Kugeln rot sind, ist {=r*(r-s2)/(n*(n-s2)):k}.", "s2 == 1"),
        B(`İlk topun kırmızı olması ile ikinci topun kırmızı olması ${sb("s3", "bağımlı", "bağımsız")} olaylardır.`, `"First ball red" and "second ball red" are ${sb("s3", "dependent", "independent")} events.`, `„Erste Kugel rot“ und „zweite Kugel rot“ sind ${sb("s3", "abhängige", "unabhängige")} Ereignisse.`, "s3 == 1")],
      L3(["İlk kırmızı çekildiyse torbada {=r-1} kırmızı, {=n-1} top kalır: {=(r-1)/(n-1):k}.", "İkisi de kırmızı: {=r/n:k} · {=(r-1)/(n-1):k} = {=r*(r-1)/(n*(n-1)):k}.", "İlk sonuç ikinci olasılığı değiştirdiği için olaylar bağımlıdır."],
        ["After a red first draw {=r-1} red of {=n-1} balls remain: {=(r-1)/(n-1):k}.", "Both red: {=r/n:k} · {=(r-1)/(n-1):k} = {=r*(r-1)/(n*(n-1)):k}.", "The first result changes the second probability, so the events are dependent."],
        ["Nach einer roten Kugel bleiben {=r-1} rote von {=n-1}: {=(r-1)/(n-1):k}.", "Beide rot: {=r/n:k} · {=(r-1)/(n-1):k} = {=r*(r-1)/(n*(n-1)):k}.", "Das erste Ergebnis ändert die zweite Wahrscheinlichkeit: abhängig."])),
    yargi({ i: { min: 1, max: 4 }, a: "pick(i, 2, 3, 2, 4)", b: "pick(i, 3, 4, 5, 3)", j: { min: 1, max: 5 }, N: "a * b * j", na: "N / a", nb: "N / b", nab: "j" }, ["N >= 12", "N <= 40"],
      T("1'den {N} sayısına kadar numaralanmış kartlardan rastgele biri çekiliyor (şekil). A olayı \"sayının {a} ile bölünmesi\", B olayı \"sayının {b} ile bölünmesi\"dir. Aşağıdaki yargıları inceleyiniz.",
        "One card is drawn at random from cards numbered 1 to {N} (figure). Event A is \"the number is divisible by {a}\", event B is \"the number is divisible by {b}\". Examine the statements below.",
        "Aus Karten mit den Zahlen 1 bis {N} wird zufällig eine gezogen (Abbildung). Ereignis A: „durch {a} teilbar“, Ereignis B: „durch {b} teilbar“. Prüfe die folgenden Aussagen."),
      [B("P(A ∪ B) = {=(na+nb-s1*nab)/N:k} olur.", "P(A ∪ B) = {=(na+nb-s1*nab)/N:k}.", "P(A ∪ B) = {=(na+nb-s1*nab)/N:k}.", "s1 == 1"),
        B("A olayının tümleyeninin olasılığı {=(N-s2*na-(1-s2)*nb)/N:k} olur.", "The probability of the complement of A is {=(N-s2*na-(1-s2)*nb)/N:k}.", "Die Wahrscheinlichkeit des Gegenereignisses von A ist {=(N-s2*na-(1-s2)*nb)/N:k}.", "s2 == 1"),
        B(`A ile B ${sb("s3", "bağımsız", "ayrık")} olaylardır.`, `A and B are ${sb("s3", "independent", "mutually exclusive")} events.`, `A und B sind ${sb("s3", "unabhängige", "unvereinbare")} Ereignisse.`, "s3 == 1")],
      L3(["A'da {na}, B'de {nb}, A ∩ B'de ({=a*b} ile bölünenler) {nab} kart var.", "P(A ∪ B) = ({na} + {nb} − {nab}) / {N}; P(A′) = {=(N-na)/N:k}.", "P(A ∩ B) = {=nab/N:k} = P(A) · P(B) olduğundan bağımsızdır; ortak kart olduğundan ayrık değildir."],
        ["A has {na} cards, B {nb}, A ∩ B (divisible by {=a*b}) {nab}.", "P(A ∪ B) = ({na} + {nb} − {nab}) / {N}; P(A′) = {=(N-na)/N:k}.", "P(A ∩ B) = {=nab/N:k} = P(A) · P(B), so independent; they share cards, so not exclusive."],
        ["A hat {na} Karten, B {nb}, A ∩ B (durch {=a*b} teilbar) {nab}.", "P(A ∪ B) = ({na} + {nb} − {nab}) / {N}; P(A′) = {=(N-na)/N:k}.", "P(A ∩ B) = {=nab/N:k} = P(A) · P(B): unabhängig; gemeinsame Karten, also nicht unvereinbar."])),
    yargi({ fo: { min: 4, max: 12 }, mo: { min: 3, max: 10 }, both: { min: 2, max: 8 }, z: { min: 2, max: 9 }, N: "fo + mo + both + z" }, ["fo != mo", "both * N != (fo + both) * (mo + both)"],
      T("Bir sınıftaki öğrencilerin futbol ve tenis oynama durumları Venn şemasında verilmiştir (dışarıdaki sayı ikisini de oynamayanlardır). Sınıftan rastgele bir öğrenci seçiliyor. Aşağıdaki yargıları inceleyiniz.",
        "The Venn diagram shows which students of a class play football and tennis (the outer number plays neither). A student is chosen at random. Examine the statements below.",
        "Das Venn-Diagramm zeigt, wer in einer Klasse Fußball und Tennis spielt (die äußere Zahl: keines von beiden). Eine Person wird zufällig gewählt. Prüfe die folgenden Aussagen."),
      [B("Futbol oynadığı bilinen bir öğrencinin tenis de oynama olasılığı {=both/(s1*(fo+both) + (1-s1)*N):k} olur.", "Given that the student plays football, the probability of also playing tennis is {=both/(s1*(fo+both) + (1-s1)*N):k}.", "Wenn die Person Fußball spielt, spielt sie mit Wahrscheinlichkeit {=both/(s1*(fo+both) + (1-s1)*N):k} auch Tennis.", "s1 == 1"),
        B("Sporlardan yalnız birini oynayan bir öğrenci seçilme olasılığı {=(fo+mo+(1-s2)*2*both)/N:k} olur.", "The probability of choosing a student who plays exactly one of the sports is {=(fo+mo+(1-s2)*2*both)/N:k}.", "Die Wahrscheinlichkeit, jemanden zu wählen, der genau eine Sportart spielt, ist {=(fo+mo+(1-s2)*2*both)/N:k}.", "s2 == 1"),
        B(`Futbol oynama ve tenis oynama olayları ${sb("s3", "bağımlıdır", "bağımsızdır")}.`, `"Plays football" and "plays tennis" are ${sb("s3", "dependent", "independent")} events.`, `„Spielt Fußball“ und „spielt Tennis“ sind ${sb("s3", "abhängig", "unabhängig")}.`, "s3 == 1")],
      L3(["Koşullu olasılıkta örnek uzay futbol oynayan {=fo+both} kişidir: {=both/(fo+both):k}.", "Yalnız bir spor: ({fo} + {mo}) / {N}.", "P(F) · P(T) = {=(fo+both)*(mo+both)/(N*N):k}, P(F ∩ T) = {=both/N:k}; eşit değiller, olaylar bağımlıdır."],
        ["Given football, the sample space has {=fo+both} students: {=both/(fo+both):k}.", "Exactly one sport: ({fo} + {mo}) / {N}.", "P(F) · P(T) = {=(fo+both)*(mo+both)/(N*N):k}, P(F ∩ T) = {=both/N:k}; unequal, so dependent."],
        ["Unter der Bedingung Fußball gibt es {=fo+both} Personen: {=both/(fo+both):k}.", "Genau eine Sportart: ({fo} + {mo}) / {N}.", "P(F) · P(T) = {=(fo+both)*(mo+both)/(N*N):k}, P(F ∩ T) = {=both/N:k}; ungleich, also abhängig."])),
    yargi({ r: { values: [20, 30, 40, 60, 70, 80] }, g: { values: [30, 40, 50, 60, 70] }, h: { values: [10, 20, 30] } }, ["g > h"],
      T("Bir sabah yağmur yağma olasılığı %{r} olarak veriliyor. Okul servisi yağmurlu günde %{g}, yağışsız günde %{h} olasılıkla gecikmektedir (ağaç şeması). Aşağıdaki yargıları inceleyiniz.",
        "The probability of rain in the morning is {r}%. The school bus is late with probability {g}% on rainy and {h}% on dry days (tree diagram). Examine the statements below.",
        "Morgens regnet es mit {r} % Wahrscheinlichkeit. Der Schulbus verspätet sich bei Regen mit {g} %, ohne Regen mit {h} % (Baumdiagramm). Prüfe die folgenden Aussagen."),
      [B("Servisin gecikme olasılığı %{=s1*(r*g+(100-r)*h)/100 + (1-s1)*(g+h)/2} olur.", "The probability that the bus is late is {=s1*(r*g+(100-r)*h)/100 + (1-s1)*(g+h)/2}%.", "Die Wahrscheinlichkeit einer Verspätung ist {=s1*(r*g+(100-r)*h)/100 + (1-s1)*(g+h)/2} %.", "s1 == 1"),
        B("Servisin geciktiği bilinen bir sabah yağmur yağmış olma olasılığı {=(s2*r*g + (1-s2)*100*g) / (s2*(r*g+(100-r)*h) + (1-s2)*100*(g+h)):k} olur.", "Given that the bus is late, the probability that it rained is {=(s2*r*g + (1-s2)*100*g) / (s2*(r*g+(100-r)*h) + (1-s2)*100*(g+h)):k}.", "Ist der Bus verspätet, so hat es mit Wahrscheinlichkeit {=(s2*r*g + (1-s2)*100*g) / (s2*(r*g+(100-r)*h) + (1-s2)*100*(g+h)):k} geregnet.", "s2 == 1"),
        B(`Yağmur yağması ile servisin gecikmesi ${sb("s3", "bağımlı", "bağımsız")} olaylardır.`, `Rain and a late bus are ${sb("s3", "dependent", "independent")} events.`, `Regen und Verspätung sind ${sb("s3", "abhängige", "unabhängige")} Ereignisse.`, "s3 == 1")],
      L3(["Gecikme: %{r} · %{g} + %{=100-r} · %{h} = %{=(r*g+(100-r)*h)/100}.", "Yağmur koşulu: {=r*g} ÷ {=r*g+(100-r)*h} = {=r*g/(r*g+(100-r)*h):k}.", "Gecikme olasılığı yağmura göre değiştiği (%{g} ve %{h}) için olaylar bağımlıdır."],
        ["Late: {r}% · {g}% + {=100-r}% · {h}% = {=(r*g+(100-r)*h)/100}%.", "Rain given late: {=r*g} ÷ {=r*g+(100-r)*h} = {=r*g/(r*g+(100-r)*h):k}.", "The chance of being late depends on rain ({g}% vs {h}%), so dependent."],
        ["Verspätung: {r} % · {g} % + {=100-r} % · {h} % = {=(r*g+(100-r)*h)/100} %.", "Regen bei Verspätung: {=r*g} ÷ {=r*g+(100-r)*h} = {=r*g/(r*g+(100-r)*h):k}.", "Die Verspätungswahrscheinlichkeit hängt vom Regen ab ({g} % und {h} %): abhängig."])),
  ];
  QB.add(sekilli({ subject: "matematik", grade: 10, type: "statements", id: "mat-10-olasilik-yargi", topic: "mat-olasilik", level: 2, ...OY[0], scenarios: [{}, ...OY.slice(1)] }));
})();
