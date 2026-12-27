// MATEMATİK · 12. sınıf (Maarif MAT.12.2.4 süreklilik; MAT.12.4.5–12.4.6 anlık değişim oranı, türev ve türevin olmadığı
// noktalar): parçalı fonksiyonda süreklilik koşulu, türevlenebilirlik ve köşe noktaları, ortalama ve anlık değişim
// oranı (şekilli). Kalıplar 12. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-12-sureklilik-turevlenebilir.js parçaları sayısal olarak birleştirip
// sağdan ve soldan limitleri, sağdan ve soldan türevleri çok küçük adımlarla hesaplar.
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

  const SEKIL = {
    "mat-12-sureklilik-param": [
      (v, f) => grafik(f, [[(x) => v.a * x + v.b, v.p - 3, v.p], [(x) => x * x + v.c, v.p, v.p + 2]], { x: [Math.min(-1, v.p - 3), v.p + 2.5], y: [Math.min(-2, v.a * (v.p - 3) + v.b - 1), (v.p + 2) ** 2 + v.c + 1], isaret: [[v.p, String(v.p)]], not: L(f, "f, x = " + v.p + " noktasında sürekli", "f is continuous at x = " + v.p, "f ist stetig bei x = " + v.p) }),
      (v, f) => grafik(f, [[() => v.F, 0, v.d0], [(x) => v.F + v.m * (x - v.d0), v.d0, v.d + 2]], { x: [-0.5, v.d + 2.5], y: [-2, v.F + v.m * (v.d + 2 - v.d0) + 4], isaret: [[v.d0, String(v.d0)]], not: L(f, "ücret (TL) – yol (km)", "fare (TL) – distance (km)", "Preis (TL) – Strecke (km)") }),
      (v, f) => kutu(f, ["f(x) = (x² + " + v.b + "x − " + v.c + ") / (x − " + v.r + "),  x ≠ " + v.r, "f(" + v.r + ") = k"], { not: L(f, "f, x = " + v.r + " noktasında sürekli", "f is continuous at x = " + v.r, "f ist stetig bei x = " + v.r) }),
      (v, f) => grafik(f, [[(x) => x + v.n, v.p - 2, v.p], [(x) => x * x, v.p, v.q], [(x) => v.m * x + v.k, v.q, v.q + 1.5]], { x: [Math.min(-1, v.p - 2), v.q + 2], y: [Math.min(-1, v.p - 2 + v.n - 1, v.m * (v.q + 1.5) + v.k - 1), Math.max(v.q * v.q, v.m * (v.q + 1.5) + v.k) + 2], isaret: [[v.p, String(v.p)], [v.q, String(v.q)]] }),
      (v, f) => grafik(f, Array.from({ length: Math.min(v.T, 8) }, (_, i) => [() => v.a + v.b * i, i, i + 1]), { x: [-0.3, Math.min(v.T, 8) + 0.6], y: [-1, v.a + v.b * Math.min(v.T, 8) + 2], not: L(f, "otopark ücreti (temsilî çizim)", "parking fee (sketch)", "Parkgebühr (Skizze)") }),
    ],
    "mat-12-turevlenebilirlik": [
      (v, f) => grafik(f, [[(x) => x * x + v.c, v.p - 2.5, v.p], [(x) => v.a * x + v.b, v.p, v.p + 2]], { x: [Math.min(-1, v.p - 2.5), v.p + 2.5], y: [-1, Math.max((v.p - 2.5) ** 2 + v.c, v.a * (v.p + 2) + v.b) + 2], isaret: [[v.p, String(v.p)]], not: L(f, "f, x = " + v.p + " noktasında türevli", "f is differentiable at x = " + v.p, "f ist differenzierbar bei x = " + v.p) }),
      (v, f) => kutu(f, ["f(x) = |(x − " + v.a + ")(x − " + v.b + ")| + |x − " + v.c + "|"], {}),
      (v, f) => grafik(f, [[(x) => v.m1 * (x - v.p) + v.y0, v.p - 3, v.p], [(x) => v.m2 * (x - v.p) + v.y0, v.p, v.p + 3]], { x: [Math.min(-1, v.p - 3), v.p + 3.5], y: [Math.min(-1, v.y0 - 3 * Math.abs(v.m1) - 1, v.y0 + 3 * v.m2 - 1), v.y0 + 3 * Math.max(Math.abs(v.m2), 1) + 2], nokta: [[v.p, v.y0, "(" + v.p + ", " + v.y0 + ")"], [v.p - 2, v.y0 - 2 * v.m1, "(" + (v.p - 2) + ", " + (v.y0 - 2 * v.m1) + ")"], [v.p + 2, v.y0 + 2 * v.m2, "(" + (v.p + 2) + ", " + (v.y0 + 2 * v.m2) + ")"]] }),
      (v, f) => grafik(f, [[(x) => Math.abs((x - v.r1) * (x - v.r2)), v.r1 - 1.5, v.r2 + 1.5]], { x: [Math.min(-1, v.r1 - 1.5), v.r2 + 2], y: [-1, ((v.r2 - v.r1) / 2) ** 2 + 4], not: "f(x) = |x² − " + (v.r1 + v.r2) + "x + " + v.r1 * v.r2 + "|" }),
      (v, f) => grafik(f, [[(x) => x * Math.abs(x - v.a), -0.5, v.a + 2]], { x: [-1, v.a + 2.5], y: [-0.5 * (v.a + 0.5) - 1, (v.a + 2) * 2 + 2], isaret: [[v.a, String(v.a)]], not: "f(x) = x · |x − " + v.a + "|" }),
    ],
    "mat-12-ortalama-anlik": [
      (v, f) => grafik(f, [[(x) => x * x + v.b * x, Math.min(-1, v.a - 1), v.a + v.h + 1]], { x: [Math.min(-1.5, v.a - 1.5), v.a + v.h + 1.5], y: [-2, (v.a + v.h + 1) ** 2 + v.b * (v.a + v.h + 1) + 2], kesen: [[v.a, v.a * v.a + v.b * v.a, v.a + v.h, (v.a + v.h) ** 2 + v.b * (v.a + v.h)]], not: "f(x) = x² + " + v.b + "x" }),
      (v, f) => grafik(f, [[(x) => x * x, Math.min(-1, v.a - 1), v.a + 2 * v.e + 1]], { x: [Math.min(-1.5, v.a - 1.5), v.a + 2 * v.e + 1.5], y: [-2, (v.a + 2 * v.e + 1) ** 2 + 2], kesen: [[v.a, v.a * v.a, v.a + 2 * v.e, (v.a + 2 * v.e) ** 2]], isaret: [[v.a, String(v.a)], [v.a + 2 * v.e, String(v.a + 2 * v.e)]], not: "f(x) = x²" }),
      (v, f) => grafik(f, [[(t) => t * t + v.v0 * t, 0, v.t1 + v.dt + 1]], { x: [-0.5, v.t1 + v.dt + 1.5], y: [-2, (v.t1 + v.dt + 1) ** 2 + v.v0 * (v.t1 + v.dt + 1) + 2], kesen: [[v.t1, v.t1 * v.t1 + v.v0 * v.t1, v.t1 + v.dt, (v.t1 + v.dt) ** 2 + v.v0 * (v.t1 + v.dt)]], not: "s(t) = t² + " + v.v0 + "t" }),
      (v, f) => grafik(f, [[(x) => x * x * x, Math.min(-1, v.a - 1), v.b + 0.5]], { x: [Math.min(-1.5, v.a - 1.5), v.b + 1], y: [Math.min(-2, (v.a - 1) ** 3), (v.b + 0.5) ** 3 + 2], kesen: [[v.a, v.a ** 3, v.b, v.b ** 3]], not: "f(x) = x³" }),
      (v, f) => tablo(f, [["x", 1, 2, 3, 4], ["f(x)", v.f1, v.f2, v.f3, v.f4]]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Süreklilik koşulu ----------
  add({
    id: "mat-12-sureklilik-param", topic: "mat-analiz", level: 2,
    ...K({ p: { min: 1, max: 4 }, a: { min: 1, max: 5 }, c: { min: 1, max: 9 }, b: "p * p + c - a * p", x: "b", d1: "p * p + c", d2: "b + a", d3: "a * p", d4: "b + 1" }, ["b > 0"],
      T("x &lt; {p} için f(x) = {if:a == 1||{a}}x + b, x ≥ {p} için f(x) = x² + {c} olarak tanımlanan f fonksiyonu x = {p} noktasında süreklidir (şekil). b kaçtır?",
        "The function f with f(x) = {if:a == 1||{a}}x + b for x &lt; {p} and f(x) = x² + {c} for x ≥ {p} is continuous at x = {p} (figure). What is b?",
        "Die Funktion f mit f(x) = {if:a == 1||{a}}x + b für x &lt; {p} und f(x) = x² + {c} für x ≥ {p} ist bei x = {p} stetig (Abbildung). Wie groß ist b?"),
      S(["Süreklilik için soldan limit, sağdan limit ve f({p}) eşit olmalıdır.", "Soldan: {a} · {p} + b; sağdan ve f({p}): {p}² + {c} = {=p*p+c}.", "{=a*p} + b = {=p*p+c} ⇒ b = {x}."],
        ["For continuity the left limit, the right limit and f({p}) must be equal.", "Left: {a} · {p} + b; right and f({p}): {p}² + {c} = {=p*p+c}.", "{=a*p} + b = {=p*p+c} ⇒ b = {x}."],
        ["Für Stetigkeit müssen linker Grenzwert, rechter Grenzwert und f({p}) gleich sein.", "Links: {a} · {p} + b; rechts und f({p}): {p}² + {c} = {=p*p+c}.", "{=a*p} + b = {=p*p+c} ⇒ b = {x}."])),
    // Kurgular: parçalı fonksiyonda parametre, sürekli taksi tarifesi, sadeleşen kesirde değer, iki noktada süreklilik, otopark ücretinde süreksizlik sayısı
    scenarios: [
      {},
      K({ F: { min: 20, max: 60 }, m: { min: 3, max: 9 }, d0: { min: 2, max: 6 }, e: { min: 1, max: 10 }, d: "d0 + e", n: "F - m * d0", x: "F + m * e", d1: "m * d", d2: "F + m * d", d3: "x + m", d4: "F" }, [],
        T("Bir taksinin ücreti, gidilen x km için ilk {d0} km'de sabit {F} TL'dir; x &gt; {d0} için ücret f(x) = {m}x + n TL kuralıyla hesaplanıyor (şekil). Ücret fonksiyonu x = {d0} noktasında sürekli olduğuna göre {d} km'lik bir yolculuk kaç TL tutar?",
          "A taxi fare for x km is a fixed {F} TL for the first {d0} km; for x &gt; {d0} it is f(x) = {m}x + n TL (figure). The fare function is continuous at x = {d0}. How many TL does a {d} km trip cost?",
          "Ein Taxipreis für x km beträgt auf den ersten {d0} km fest {F} TL; für x &gt; {d0} gilt f(x) = {m}x + n TL (Abbildung). Die Preisfunktion ist bei x = {d0} stetig. Wie viel TL kostet eine Fahrt von {d} km?"),
        S(["Süreklilik: {m} · {d0} + n = {F} ⇒ n = {n}.", "x = {d} için f({d}) = {m} · {d} + ({n}).", "Ücret = {=m*d} + ({n}) = {x} TL."],
          ["Continuity: {m} · {d0} + n = {F} ⇒ n = {n}.", "For x = {d}: f({d}) = {m} · {d} + ({n}).", "Fare = {=m*d} + ({n}) = {x} TL."],
          ["Stetigkeit: {m} · {d0} + n = {F} ⇒ n = {n}.", "Für x = {d}: f({d}) = {m} · {d} + ({n}).", "Preis = {=m*d} + ({n}) = {x} TL."]), { unit: "TL" }),
      K({ r: { min: 1, max: 6 }, b: { min: 1, max: 8 }, c: "r * r + b * r", x: "2 * r + b", d1: "r + b", d2: "c", d3: "2 * r", d4: "x + 1" }, [],
        T("x ≠ {r} için f(x) = (x² + {b}x − {c}) / (x − {r}), x = {r} için f({r}) = k olarak tanımlanan f fonksiyonu her yerde süreklidir. k kaçtır?",
          "The function f with f(x) = (x² + {b}x − {c}) / (x − {r}) for x ≠ {r} and f({r}) = k is continuous everywhere. What is k?",
          "Die Funktion f mit f(x) = (x² + {b}x − {c}) / (x − {r}) für x ≠ {r} und f({r}) = k ist überall stetig. Wie groß ist k?"),
        S(["Pay x = {r} için sıfırdır: x² + {b}x − {c} = (x − {r})(x + {=r+b}).", "x ≠ {r} için f(x) = x + {=r+b}; x → {r} iken limit {=2*r+b}.", "Süreklilik için k = limit = {x}."],
          ["The numerator vanishes at x = {r}: x² + {b}x − {c} = (x − {r})(x + {=r+b}).", "For x ≠ {r}, f(x) = x + {=r+b}; as x → {r} the limit is {=2*r+b}.", "Continuity needs k = limit = {x}."],
          ["Der Zähler ist bei x = {r} null: x² + {b}x − {c} = (x − {r})(x + {=r+b}).", "Für x ≠ {r} ist f(x) = x + {=r+b}; für x → {r} ist der Grenzwert {=2*r+b}.", "Stetigkeit verlangt k = Grenzwert = {x}."])),
      K({ p: { min: 1, max: 3 }, dq: { min: 1, max: 3 }, q: "p + dq", m: { min: 1, max: 6 }, n: "p * p - p", k: "q * q - m * q", x: "n + k", d1: "p * p + q * q", d2: "x + p", d3: "k + p", d4: "n + q" }, ["x > 0", "m <= q + 2"],
        T("f fonksiyonu x &lt; {p} için f(x) = x + n, {p} ≤ x ≤ {q} için f(x) = x², x &gt; {q} için f(x) = {if:m == 1||{m}}x + k olarak tanımlanıyor ve her yerde sürekli (şekil). n + k kaçtır?",
          "The function f is f(x) = x + n for x &lt; {p}, f(x) = x² for {p} ≤ x ≤ {q}, and f(x) = {if:m == 1||{m}}x + k for x &gt; {q}, and it is continuous everywhere (figure). What is n + k?",
          "Die Funktion f ist f(x) = x + n für x &lt; {p}, f(x) = x² für {p} ≤ x ≤ {q} und f(x) = {if:m == 1||{m}}x + k für x &gt; {q} und überall stetig (Abbildung). Wie groß ist n + k?"),
        S(["x = {p}: {p} + n = {p}² ⇒ n = {n}.", "x = {q}: {q}² = {m} · {q} + k ⇒ k = {k}.", "n + k = {x}."],
          ["At x = {p}: {p} + n = {p}² ⇒ n = {n}.", "At x = {q}: {q}² = {m} · {q} + k ⇒ k = {k}.", "n + k = {x}."],
          ["Bei x = {p}: {p} + n = {p}² ⇒ n = {n}.", "Bei x = {q}: {q}² = {m} · {q} + k ⇒ k = {k}.", "n + k = {x}."])),
      K({ T: { min: 3, max: 12 }, a: { min: 10, max: 40 }, b: { min: 5, max: 20 }, x: "T - 1", d1: "T", d2: "T - 2", d3: "T + 1", d4: "2 * T - 2" }, [],
        T("Bir otoparkta ilk saat {a} TL alınıyor, sonraki her başlayan saat için {b} TL ekleniyor. Aracın t saat (0 &lt; t ≤ {T}) kalması için ödenen ücret f(t) ile gösteriliyor (şekil). f fonksiyonu bu aralıkta kaç noktada süreksizdir?",
          "A car park charges {a} TL for the first hour and {b} TL for each started hour after that. The fee for staying t hours (0 &lt; t ≤ {T}) is f(t) (figure). At how many points in this interval is f discontinuous?",
          "Ein Parkhaus kostet {a} TL für die erste Stunde und {b} TL für jede weitere angefangene Stunde. Die Gebühr für t Stunden (0 &lt; t ≤ {T}) ist f(t) (Abbildung). An wie vielen Stellen dieses Intervalls ist f unstetig?"),
        S(["Ücret, her tam saat geçildiğinde aniden {b} TL artar: t = 1, 2, …, {=T-1} noktalarında sıçrama vardır.", "Bu noktalarda soldan ve sağdan limitler farklıdır; f sürekli değildir.", "t = {T} aralığın sonudur, sonrası tanımlı değildir. Süreksizlik sayısı {x}."],
          ["The fee jumps by {b} TL each time a full hour is passed: at t = 1, 2, …, {=T-1}.", "There the left and right limits differ, so f is not continuous.", "t = {T} is the end of the interval. Number of discontinuities: {x}."],
          ["Die Gebühr springt bei jeder vollen Stunde um {b} TL: bei t = 1, 2, …, {=T-1}.", "Dort sind linker und rechter Grenzwert verschieden; f ist nicht stetig.", "t = {T} ist das Intervallende. Anzahl der Unstetigkeitsstellen: {x}."])),
    ],
  });

  // ---------- 2) Türevlenebilirlik ----------
  add({
    id: "mat-12-turevlenebilirlik", topic: "mat-analiz", level: 3,
    ...K({ p: { min: 1, max: 4 }, cplus: { min: 1, max: 15 }, c: "p * p + cplus", a: "2 * p", b: "c - p * p", x: "a + b", d1: "a", d2: "b", d3: "x + p", d4: "a + c" }, [],
      T("x ≤ {p} için f(x) = x² + {c}, x &gt; {p} için f(x) = ax + b olarak tanımlanan f fonksiyonu x = {p} noktasında türevlidir (şekil). a + b kaçtır?",
        "The function f with f(x) = x² + {c} for x ≤ {p} and f(x) = ax + b for x &gt; {p} is differentiable at x = {p} (figure). What is a + b?",
        "Die Funktion f mit f(x) = x² + {c} für x ≤ {p} und f(x) = ax + b für x &gt; {p} ist bei x = {p} differenzierbar (Abbildung). Wie groß ist a + b?"),
      S(["Türevli olan fonksiyon süreklidir: {p}² + {c} = a · {p} + b.", "Soldan türev 2 · {p} = {a}, sağdan türev a; eşit olmalı: a = {a}.", "b = {=p*p+c} − {=a*p} = {b}; a + b = {x}."],
        ["A differentiable function is continuous: {p}² + {c} = a · {p} + b.", "Left derivative 2 · {p} = {a}, right derivative a; they must match: a = {a}.", "b = {=p*p+c} − {=a*p} = {b}; a + b = {x}."],
        ["Eine differenzierbare Funktion ist stetig: {p}² + {c} = a · {p} + b.", "Linke Ableitung 2 · {p} = {a}, rechte Ableitung a; sie müssen gleich sein: a = {a}.", "b = {=p*p+c} − {=a*p} = {b}; a + b = {x}."])),
    // Kurgular: türevli birleşimde parametreler, mutlak değerli fonksiyonda köşe sayısı, köşede sağdan ve soldan türev, köşelerin apsisleri toplamı, x|x − a| için türev farkı
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, b: { min: 6, max: 9 }, i: { min: 1, max: 3 }, c: "pick(i, a, b, a + b)", x: "if(i == 3, 3, 2)", d1: "5 - x", d2: "1", d3: "4", d4: "6" }, [],
        T("Şekildeki kuralla verilen f(x) = |(x − {a})(x − {b})| + |x − {c}| fonksiyonu kaç noktada türevli değildir?",
          "At how many points is f(x) = |(x − {a})(x − {b})| + |x − {c}| (shown in the figure) not differentiable?",
          "An wie vielen Stellen ist f(x) = |(x − {a})(x − {b})| + |x − {c}| (Abbildung) nicht differenzierbar?"),
        S(["Mutlak değerin içindeki ifade işaret değiştirdiğinde grafikte köşe oluşur.", "|(x − {a})(x − {b})| için köşeler {a} ve {b}; |x − {c}| için köşe {c}.", "{if:i == 3|Üç nokta farklıdır: {x} nokta.|{c}, ilk ifadenin bir köküyle aynıdır; o noktada iki köşe birleşir ve yine köşe vardır: {x} nokta.}"],
          ["Where the expression inside an absolute value changes sign, the graph has a corner.", "|(x − {a})(x − {b})| has corners at {a} and {b}; |x − {c}| has a corner at {c}.", "{if:i == 3|All three points differ: {x} points.|{c} equals a root of the first part; the corners merge there and it is still a corner: {x} points.}"],
          ["Wo der Ausdruck im Betrag das Vorzeichen wechselt, hat der Graph eine Ecke.", "|(x − {a})(x − {b})| hat Ecken bei {a} und {b}; |x − {c}| eine Ecke bei {c}.", "{if:i == 3|Alle drei Stellen sind verschieden: {x} Stellen.|{c} ist eine Nullstelle des ersten Teils; die Ecken fallen zusammen, dort bleibt eine Ecke: {x} Stellen.}"])),
      K({ p: { min: 1, max: 4 }, y0: { min: 3, max: 8 }, m1: { min: 2, max: 5 }, m2: { min: -3, max: 1 }, x: "m1 - m2", d1: "m1 + m2", d2: "m1", d3: "abs(m2) + 1", d4: "x + 1" }, ["m2 != 0", "y0 - 2 * m1 >= -4", "y0 + 2 * m2 >= -2"],
        T("Şekilde grafiği iki doğru parçasından oluşan f fonksiyonu ve üzerindeki üç nokta verilmiştir. x = {p} noktasındaki soldan türev ile sağdan türev arasındaki fark (soldan − sağdan) kaçtır?",
          "The figure shows the graph of f, made of two line segments, with three marked points. What is the left derivative minus the right derivative at x = {p}?",
          "Die Abbildung zeigt den Graphen von f aus zwei Strecken mit drei markierten Punkten. Wie groß ist linke minus rechte Ableitung bei x = {p}?"),
        S(["Soldaki parçanın eğimi: ({y0} − ({=y0-2*m1})) / 2 = {m1}; bu soldan türevdir.", "Sağdaki parçanın eğimi: (({=y0+2*m2}) − {y0}) / 2 = {m2}; bu sağdan türevdir.", "Fark = {m1} − ({m2}) = {x}; türevler farklı olduğundan f, x = {p} noktasında türevli değildir."],
          ["Slope of the left part: ({y0} − ({=y0-2*m1})) / 2 = {m1}; this is the left derivative.", "Slope of the right part: (({=y0+2*m2}) − {y0}) / 2 = {m2}; this is the right derivative.", "Difference = {m1} − ({m2}) = {x}; they differ, so f is not differentiable at x = {p}."],
          ["Steigung des linken Teils: ({y0} − ({=y0-2*m1})) / 2 = {m1}; das ist die linke Ableitung.", "Steigung des rechten Teils: (({=y0+2*m2}) − {y0}) / 2 = {m2}; das ist die rechte Ableitung.", "Differenz = {m1} − ({m2}) = {x}; sie sind verschieden, f ist bei x = {p} nicht differenzierbar."])),
      K({ r1: { min: 1, max: 5 }, g: { min: 1, max: 6 }, r2: "r1 + g", x: "r1 + r2", d1: "r1 * r2", d2: "r2 - r1", d3: "x + 1", d4: "2 * x" }, [],
        T("f(x) = |x² − {=r1+r2}x + {=r1*r2}| fonksiyonunun grafiği şekilde verilmiştir. f'nin türevli olmadığı noktaların apsisleri toplamı kaçtır?",
          "The graph of f(x) = |x² − {=r1+r2}x + {=r1*r2}| is shown. What is the sum of the x-coordinates of the points where f is not differentiable?",
          "Der Graph von f(x) = |x² − {=r1+r2}x + {=r1*r2}| ist abgebildet. Wie groß ist die Summe der x-Koordinaten der Stellen, an denen f nicht differenzierbar ist?"),
        S(["x² − {=r1+r2}x + {=r1*r2} = (x − {r1})(x − {r2}).", "İfade {r1} ve {r2} noktalarında işaret değiştirir; mutlak değer bu noktalarda köşe oluşturur.", "Apsisler toplamı {r1} + {r2} = {x}."],
          ["x² − {=r1+r2}x + {=r1*r2} = (x − {r1})(x − {r2}).", "The expression changes sign at {r1} and {r2}; the absolute value makes corners there.", "Sum of x-coordinates: {r1} + {r2} = {x}."],
          ["x² − {=r1+r2}x + {=r1*r2} = (x − {r1})(x − {r2}).", "Der Ausdruck wechselt bei {r1} und {r2} das Vorzeichen; der Betrag erzeugt dort Ecken.", "Summe der x-Koordinaten: {r1} + {r2} = {x}."])),
      K({ a: { min: 1, max: 9 }, x: "2 * a", d1: "a", d2: "3 * a", d3: "4 * a", d4: "2 * a + 1" }, [],
        T("f(x) = x · |x − {a}| fonksiyonunun grafiği şekilde verilmiştir. x = {a} noktasındaki sağdan türev ile soldan türevin farkı (sağdan − soldan) kaçtır?",
          "The graph of f(x) = x · |x − {a}| is shown. What is the right derivative minus the left derivative at x = {a}?",
          "Der Graph von f(x) = x · |x − {a}| ist abgebildet. Wie groß ist rechte minus linke Ableitung bei x = {a}?"),
        S(["x &gt; {a} için f(x) = x² − {a}x, f′(x) = 2x − {a}; sağdan türev {a}.", "x &lt; {a} için f(x) = {a}x − x², f′(x) = {a} − 2x; soldan türev −{a}.", "Fark = {a} − (−{a}) = {x}."],
          ["For x &gt; {a}, f(x) = x² − {a}x, f′(x) = 2x − {a}; right derivative {a}.", "For x &lt; {a}, f(x) = {a}x − x², f′(x) = {a} − 2x; left derivative −{a}.", "Difference = {a} − (−{a}) = {x}."],
          ["Für x &gt; {a} ist f(x) = x² − {a}x, f′(x) = 2x − {a}; rechte Ableitung {a}.", "Für x &lt; {a} ist f(x) = {a}x − x², f′(x) = {a} − 2x; linke Ableitung −{a}.", "Differenz = {a} − (−{a}) = {x}."])),
    ],
  });

  // ---------- 3) Ortalama ve anlık değişim oranı ----------
  add({
    id: "mat-12-ortalama-anlik", topic: "mat-analiz", level: 2,
    ...K({ a: { min: 0, max: 5 }, h: { min: 1, max: 6 }, b: { min: 1, max: 9 }, x: "2 * a + h + b", d1: "2 * a + b", d2: "2 * (a + h) + b", d3: "x + 2 * h", d4: "a + h + b" }, [],
      T("f(x) = x² + {b}x fonksiyonunun [{a}, {=a+h}] aralığındaki ortalama değişim oranı kaçtır? (Şekilde aralığın uçlarını birleştiren kesen gösterilmiştir.)",
        "What is the average rate of change of f(x) = x² + {b}x on [{a}, {=a+h}]? (The secant joining the ends of the interval is shown.)",
        "Wie groß ist die mittlere Änderungsrate von f(x) = x² + {b}x auf [{a}, {=a+h}]? (Die Sekante durch die Intervallenden ist abgebildet.)"),
      S(["Ortalama değişim oranı = (f({=a+h}) − f({a})) / {h}, yani kesenin eğimi.", "f({=a+h}) = {=(a+h)*(a+h)+b*(a+h)}, f({a}) = {=a*a+b*a}.", "Oran = {=(a+h)*(a+h)+b*(a+h)-a*a-b*a} / {h} = {x}."],
        ["Average rate of change = (f({=a+h}) − f({a})) / {h}, the slope of the secant.", "f({=a+h}) = {=(a+h)*(a+h)+b*(a+h)}, f({a}) = {=a*a+b*a}.", "Rate = {=(a+h)*(a+h)+b*(a+h)-a*a-b*a} / {h} = {x}."],
        ["Mittlere Änderungsrate = (f({=a+h}) − f({a})) / {h}, die Steigung der Sekante.", "f({=a+h}) = {=(a+h)*(a+h)+b*(a+h)}, f({a}) = {=a*a+b*a}.", "Rate = {=(a+h)*(a+h)+b*(a+h)-a*a-b*a} / {h} = {x}."])),
    // Kurgular: kesenin eğimi, anlık oranın ortalamaya eşit olduğu nokta, hız farkı, x³ için ortalama oran, tablodan ortalama oran
    scenarios: [
      {},
      K({ a: { min: 0, max: 8 }, e: { min: 1, max: 6 }, x: "a + e", d1: "a + 2 * e", d2: "a", d3: "e", d4: "2 * a + 2 * e" }, ["a != e"],
        T("f(x) = x² fonksiyonunun [{a}, {=a+2*e}] aralığındaki ortalama değişim oranı, hangi c noktasındaki anlık değişim oranına (f′(c)) eşittir?",
          "The average rate of change of f(x) = x² on [{a}, {=a+2*e}] equals the instantaneous rate f′(c) at which point c?",
          "Die mittlere Änderungsrate von f(x) = x² auf [{a}, {=a+2*e}] ist gleich der momentanen Rate f′(c) an welcher Stelle c?"),
        S(["Ortalama oran = (({=a+2*e})² − {a}²) / {=2*e} = {=2*a+2*e}.", "f′(c) = 2c.", "2c = {=2*a+2*e} ⇒ c = {x}; c aralığın orta noktasıdır."],
          ["Average rate = (({=a+2*e})² − {a}²) / {=2*e} = {=2*a+2*e}.", "f′(c) = 2c.", "2c = {=2*a+2*e} ⇒ c = {x}; c is the midpoint of the interval."],
          ["Mittlere Rate = (({=a+2*e})² − {a}²) / {=2*e} = {=2*a+2*e}.", "f′(c) = 2c.", "2c = {=2*a+2*e} ⇒ c = {x}; c ist die Intervallmitte."])),
      K({ t1: { min: 0, max: 4 }, dt: { min: 1, max: 6 }, v0: { min: 1, max: 9 }, t2: "t1 + dt", x: "dt", d1: "2 * dt", d2: "2 * t2 + v0", d3: "t1 + t2 + v0", d4: "dt + 1" }, [],
        T("Bir cismin t saniyedeki konumu s(t) = t² + {v0}t metredir (şekil). Cismin t = {t2} anındaki anlık hızı, [{t1}, {t2}] aralığındaki ortalama hızından kaç m/s fazladır?",
          "An object's position at time t seconds is s(t) = t² + {v0}t metres (figure). By how many m/s is its instantaneous speed at t = {t2} larger than its average speed on [{t1}, {t2}]?",
          "Die Lage eines Körpers zur Zeit t Sekunden ist s(t) = t² + {v0}t Meter (Abbildung). Um wie viele m/s ist die Momentangeschwindigkeit bei t = {t2} größer als die Durchschnittsgeschwindigkeit auf [{t1}, {t2}]?"),
        S(["Anlık hız s′(t) = 2t + {v0}; s′({t2}) = {=2*t2+v0} m/s.", "Ortalama hız = (s({t2}) − s({t1})) / {dt} = {t1} + {t2} + {v0} = {=t1+t2+v0} m/s.", "Fark = {=2*t2+v0} − {=t1+t2+v0} = {x} m/s."],
          ["Instantaneous speed s′(t) = 2t + {v0}; s′({t2}) = {=2*t2+v0} m/s.", "Average speed = (s({t2}) − s({t1})) / {dt} = {t1} + {t2} + {v0} = {=t1+t2+v0} m/s.", "Difference = {=2*t2+v0} − {=t1+t2+v0} = {x} m/s."],
          ["Momentangeschwindigkeit s′(t) = 2t + {v0}; s′({t2}) = {=2*t2+v0} m/s.", "Durchschnitt = (s({t2}) − s({t1})) / {dt} = {t1} + {t2} + {v0} = {=t1+t2+v0} m/s.", "Differenz = {=2*t2+v0} − {=t1+t2+v0} = {x} m/s."]), { unit: "m/s" }),
      K({ a: { min: 1, max: 4 }, g: { min: 1, max: 3 }, b: "a + g", x: "a * a + a * b + b * b", d1: "3 * b * b", d2: "3 * a * a + 1", d3: "a * a + b * b", d4: "(a + b) * (a + b)" }, [],
        T("f(x) = x³ fonksiyonunun [{a}, {b}] aralığındaki ortalama değişim oranı kaçtır (şekil)?",
          "What is the average rate of change of f(x) = x³ on [{a}, {b}] (figure)?",
          "Wie groß ist die mittlere Änderungsrate von f(x) = x³ auf [{a}, {b}] (Abbildung)?"),
        S(["Ortalama oran = ({b}³ − {a}³) / ({b} − {a}).", "= ({=b*b*b} − {=a*a*a}) / {g}.", "= {x}."],
          ["Average rate = ({b}³ − {a}³) / ({b} − {a}).", "= ({=b*b*b} − {=a*a*a}) / {g}.", "= {x}."],
          ["Mittlere Rate = ({b}³ − {a}³) / ({b} − {a}).", "= ({=b*b*b} − {=a*a*a}) / {g}.", "= {x}."])),
      K({ f1: { min: 2, max: 20 }, r: { min: 2, max: 9 }, f4: "f1 + 3 * r", f2: "f1 + r + 2", f3: "f1 + 2 * r - 1", x: "r", d1: "f4 - f1", d2: "f2 - f1", d3: "r + 1", d4: "r - 1" }, [],
        T("Tabloda bir f fonksiyonunun bazı değerleri verilmiştir. f'nin [1, 4] aralığındaki ortalama değişim oranı kaçtır?",
          "The table gives some values of a function f. What is the average rate of change of f on [1, 4]?",
          "Die Tabelle gibt einige Werte einer Funktion f an. Wie groß ist die mittlere Änderungsrate von f auf [1, 4]?"),
        S(["Ortalama değişim oranı yalnız uçlardaki değerlere bağlıdır: (f(4) − f(1)) / (4 − 1).", "= ({f4} − {f1}) / 3.", "= {x}."],
          ["The average rate depends only on the endpoint values: (f(4) − f(1)) / (4 − 1).", "= ({f4} − {f1}) / 3.", "= {x}."],
          ["Die mittlere Rate hängt nur von den Randwerten ab: (f(4) − f(1)) / (4 − 1).", "= ({f4} − {f1}) / 3.", "= {x}."])),
    ],
  });
})();
