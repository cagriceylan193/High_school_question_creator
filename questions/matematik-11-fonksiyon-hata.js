// MATEMATİK · 11. sınıf fonksiyon: hata çözümleme — bileşke sırası, yatay öteleme yönü, ters ile 1/f, bölümün tanım kümesi, ötele-esnet sırası, sıra tesadüfü, ters alma adımları,
// çarpım ile bileşke, f(x) ile f⁻¹(x) okuması, yatay sıkıştırma ile tanım kümesi, farkta parantez, çakışan bölge, açık uçlu.
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-fonksiyon-hata.js deneme, sayma ya da sayısal hesapla bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  // adımlar: her öğe üç dilde ortak yazı ya da [tr, en, de]
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const TAM = (e, k = 0) => `abs((${e}) * ${10 ** k} - round((${e}) * ${10 ** k})) < 0.000001`;
  // K(değişkenler, cevap, [4 çeldirici], koşullar, [tr, en, de], adımlar, ek): çeldiriciler cevaptan ve birbirinden ayrı, işaretler olumlu
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { eksi, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, ...(eksi ? [] : ["y > 0", ...ds.map((d) => `(${d}) > 0`)]), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  // test kalıbı: 5 kurgu ayrı düzenek
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  // açık uçlu: madde(birim, cevap, ondalık, soru, çözüm)
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  // koordinat düzlemi: x ve y aralığı, piksel boyutu; fn eğri çizer, iz bir noktayı eksenlere kesik çizgiyle bağlar
  const eksen = (f, { x: [a, b], y: [c, d], w = 300, h = 200, ax = "x", ay = "y", sol = 34 }) => {
    const s = f.svg(w, h), X = (t) => sol + ((t - a) / (b - a)) * (w - sol - 30), Y = (t) => h - 24 - ((t - c) / (d - c)) * (h - 50);
    const y0 = Y(Math.max(c, 0)), x0 = X(Math.max(a, 0));
    const E = {
      s, X, Y,
      cerceve: () => { s.add(f.arrow(X(a), y0, X(b) + 12, y0, "thin", 7), f.arrow(x0, Y(c), x0, Y(d) - 12, "thin", 7), f.text(X(b) + 16, y0 - 10, ax, { size: 12, cls: "mut" }), f.text(x0 + 8, Y(d) - 14, ay, { size: 12, cls: "mut", a: "start" })); return E; },
      fn: (g, p = a, q = b, cls = "plot", n = 90) => { let l = []; const bas = () => { if (l.length > 1) s.add(f.polyline(l, cls)); l = []; }; for (let i = 0; i <= n; i++) { const t = p + ((q - p) * i) / n, u = g(t); if (Number.isFinite(u) && u >= c - 1e-9 && u <= d + 1e-9) l.push([X(t), Y(u)]); else bas(); } bas(); return E; },
      alan: (g, p, q, alt = () => 0, n = 60, cls = "liq") => { const l = []; for (let i = 0; i <= n; i++) l.push([X(p + ((q - p) * i) / n), Y(g(p + ((q - p) * i) / n))]); for (let i = n; i >= 0; i--) l.push([X(p + ((q - p) * i) / n), Y(alt(p + ((q - p) * i) / n))]); s.add(f.poly(l, cls)); return E; },
      nk: (p, q) => { s.add(f.dot(X(p), Y(q), 3)); return E; },
      xt: (t, et, dy = 13, dx = 0) => { s.add(f.line(X(t), y0 - 3, X(t), y0 + 3, "thin"), f.text(X(t) + dx, y0 + dy, et === undefined ? f.n(t) : et, { size: 12, halo: true })); return E; },
      yt: (t, et, dx = -7, dy = 0) => { s.add(f.line(x0 - 3, Y(t), x0 + 3, Y(t), "thin"), f.text(x0 + dx, Y(t) + dy, et === undefined ? f.n(t) : et, { size: 12, halo: true, a: dx < 0 ? "end" : "start" })); return E; },
      iz: (p, q) => { s.add(f.line(X(p), Y(q), X(p), y0, "dash"), f.line(X(p), Y(q), x0, Y(q), "dash")); return E; },
      yaz: (p, q, et, dx = 0, dy = 0, o = {}) => { s.add(f.text(X(p) + dx, Y(q) + dy, et, { size: 12, halo: true, ...o })); return E; },
    };
    return E;
  };
  const eT = (t) => [t, t, t];
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 13 }, o));
  const ok = (f, a, b, r1, r2, cls) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return f.arrow(a[0] + u[0] * r1, a[1] + u[1] * r1, b[0] - u[0] * r2, b[1] - u[1] * r2, cls || "acc", 7); };
  // makine zinciri: giriş → kutular → çıkış
  const zincir = (f, satirlar) => {
    const s = f.svg(310, satirlar.length * 44 + 12);
    satirlar.forEach(([ad, giris, kutu, cikis], i) => {
      const y = 28 + i * 44;
      if (ad) s.add(et(f, 4, y, ad, { a: "start", size: 12, cls: "b" }));
      const x0 = ad ? 82 : 20;
      s.add(et(f, x0, y, giris), f.arrow(x0 + 20, y, x0 + 42, y, "ln", 7));
      kutu.forEach((k, j) => { const x = x0 + 42 + j * 74; s.add(f.rect(x, y - 16, 44, 32, "obj"), et(f, x + 22, y, k, { cls: "b" }), f.arrow(x + 44, y, x + 70, y, "ln", 7)); });
      s.add(et(f, x0 + 42 + kutu.length * 74 + 12, y, cikis));
    });
    return s;
  };
  const satirT = (f, ad, u, ilk = 56, hucre = 30) => { const n = ad[0].length - 1, s = f.svg(ilk + n * hucre + 8, ad.length * 30 + 8); s.add(f.table(4, 4, [ilk, ...Array(n).fill(hucre)], 30, ad)); return s; };

  // ---------- 1) kolay ----------
  kalip("mat-11-fonksiyon-hata-kolay", "mat-fonksiyon", 11, 1, [
    K({ m: ar(2, 5), c: ar(2, 9), a: ar(2, 12) }, "m * (a + c)", ["m * a + c", "a + c", "m * a", "m * (m * a) + c"], [],
      ["f(x) = {m}x ve g(x) = x + {c} veriliyor. (f ∘ g)(a) istenirken bir öğrenci şekildeki sırayla (g ∘ f)(a) hesaplamış ve {=m*a+c} bulmuştur. Doğru sonuç kaçtır?", "Let f(x) = {m}x and g(x) = x + {c}. Asked for (f ∘ g)(a), a student worked out (g ∘ f)(a), in the order shown in the figure, and got {=m*a+c}. What is the correct result?", "Es seien f(x) = {m}x und g(x) = x + {c}. Gesucht ist (f ∘ g)(a); jemand hat in der Reihenfolge der Abbildung (g ∘ f)(a) berechnet und {=m*a+c} erhalten. Wie lautet das richtige Ergebnis?"],
      [["Öğrencinin yolu: {m}a + {c} = {=m*a+c} ⇒ a = {a}", "The student's path: {m}a + {c} = {=m*a+c} ⇒ a = {a}", "Der Rechenweg: {m}a + {c} = {=m*a+c} ⇒ a = {a}"], ["Doğrusu önce g, sonra f: g({a}) = {=a+c}", "Correct order is g first, then f: g({a}) = {=a+c}", "Richtig: zuerst g, dann f: g({a}) = {=a+c}"], "f({=a+c}) = {m} · {=a+c} = {y}"], {
        figure: (u, f) => zincir(f, [[null, "a", ["f", "g"], f.n(u.m * u.a + u.c)]]) }),
    K({ r: ar(2, 8), h: ar(2, 5), q: ar(2, 5) }, "r + 2 * h", ["r + h", "r", "2 * h", "r + 3 * h"], ["r != h", "r != 2 * h"],
      ["g(x) = f(x − {h}) grafiği istenirken bir öğrenci f'nin grafiğini {h} birim sağa değil sola ötelemiştir. Çizdiği yanlış grafik şekildedir; tepe noktası P'nin apsisi {r} olur. Doğru g grafiğinde tepe noktasının apsisi kaçtır?", "Asked for the graph of g(x) = f(x − {h}), a student shifted the graph of f {h} units to the left instead of to the right. The wrong graph is shown; its vertex P has x-coordinate {r}. What is the x-coordinate of the vertex on the correct graph of g?", "Gesucht ist der Graph von g(x) = f(x − {h}); jemand hat den Graphen von f um {h} Einheiten nach links statt nach rechts verschoben. Die Abbildung zeigt den falschen Graphen; sein Scheitel P hat die Abszisse {r}. Welche Abszisse hat der Scheitel des richtigen Graphen von g?"],
      [["f'nin tepesi, yanlış grafiğinkinden {h} birim sağdadır: {r} + {h} = {=r+h}", "The vertex of f is {h} units right of the wrong one: {r} + {h} = {=r+h}", "Der Scheitel von f liegt {h} Einheiten rechts vom falschen: {r} + {h} = {=r+h}"], ["g için bir kez daha {h} sağa: {=r+h} + {h} = {y}", "For g move another {h} to the right: {=r+h} + {h} = {y}", "Für g noch einmal {h} nach rechts: {=r+h} + {h} = {y}"]], {
        figure: (u, f) => { const E = eksen(f, { x: [0, u.r + 3.6], y: [0, u.q + 1.4], w: 280, h: 160, sol: 26 }).cerceve(); E.s.add(f.line(E.X(u.r), E.Y(u.q), E.X(u.r), E.Y(0), "dash"), f.polyline([[E.X(Math.max(u.r - 2, 0)), E.Y(u.r < 2 ? u.q * (1 - u.r / 2) : 0)], [E.X(u.r), E.Y(u.q)], [E.X(u.r + 2), E.Y(0)]], "plot")); E.nk(u.r, u.q); E.xt(u.r); E.s.add(et(f, E.X(u.r) + 10, E.Y(u.q) - 6, "P", { cls: "b" })); return E.s; } }),
    K({ a: ar(2, 6), j: ar(1, 4), t: ar(1, 9) }, "t", ["a * t + a * j", "t + 2 * j", "a * (a * t + a * j) + a * j", "a * t"], [],
      ["f(x) = {a}x + {=a*j} fonksiyonu için f<sup>−1</sup>(k) istenmiştir. Bir öğrenci ters fonksiyonu 1/f ile karıştırıp 1/f(k) hesaplamış ve 1/{=a*(a*t+a*j)+a*j} bulmuştur. Doğru f<sup>−1</sup>(k) değeri kaçtır?", "For f(x) = {a}x + {=a*j}, f<sup>−1</sup>(k) is asked for. A student confused the inverse with 1/f, computed 1/f(k) and got 1/{=a*(a*t+a*j)+a*j}. What is the correct value of f<sup>−1</sup>(k)?", "Für f(x) = {a}x + {=a*j} ist f<sup>−1</sup>(k) gesucht. Jemand hat die Umkehrfunktion mit 1/f verwechselt, 1/f(k) berechnet und 1/{=a*(a*t+a*j)+a*j} erhalten. Wie groß ist f<sup>−1</sup>(k) richtig?"],
      [["1/f(k) = 1/{=a*(a*t+a*j)+a*j} ⇒ {a}k + {=a*j} = {=a*(a*t+a*j)+a*j}", "1/f(k) = 1/{=a*(a*t+a*j)+a*j} ⇒ {a}k + {=a*j} = {=a*(a*t+a*j)+a*j}", "1/f(k) = 1/{=a*(a*t+a*j)+a*j} ⇒ {a}k + {=a*j} = {=a*(a*t+a*j)+a*j}"], "k = {=a*t+a*j}", ["Ters fonksiyon: {a}x + {=a*j} = {=a*t+a*j} ⇒ x = {y}", "Inverse: {a}x + {=a*j} = {=a*t+a*j} ⇒ x = {y}", "Umkehrfunktion: {a}x + {=a*j} = {=a*t+a*j} ⇒ x = {y}"]]),
    K({ N: ar(8, 11), p: ar(2, 7), q: ar(2, 7) }, "N * (N + 1) / 2 - q", ["N * (N + 1) / 2 - p", "N * (N + 1) / 2 - p - q", "N * (N + 1) / 2", "N * (N + 1) / 2 + p - q"], ["abs(p - q) >= 3", "p >= 3 || q >= 3"],
      ["f ve g doğrusal fonksiyonlarının grafikleri şekildedir. A = &#123;1, 2, …, {N}&#125; kümesinde f/g fonksiyonunun tanımlı olduğu x sayılarının toplamı aranmıştır. Bir öğrenci paydayı değil payı sıfır yapan sayıyı atıp {=N*(N+1)/2-p} bulmuştur. Doğru toplam kaçtır?", "The figure shows the graphs of the linear functions f and g. The sum of the numbers x in A = &#123;1, 2, …, {N}&#125; for which f/g is defined is wanted. A student removed the zero of the numerator instead of that of the denominator and got {=N*(N+1)/2-p}. What is the correct sum?", "Die Abbildung zeigt die Graphen der linearen Funktionen f und g. Gesucht ist die Summe der Zahlen x aus A = &#123;1, 2, …, {N}&#125;, für die f/g definiert ist. Jemand hat die Nullstelle des Zählers statt die des Nenners gestrichen und {=N*(N+1)/2-p} erhalten. Wie groß ist die richtige Summe?"],
      [["Grafikten f({p}) = 0 ve g({q}) = 0 okunur.", "From the graphs: f({p}) = 0 and g({q}) = 0.", "Aus den Graphen: f({p}) = 0 und g({q}) = 0."], ["Öğrenci {p} sayısını atmış, atılması gereken {q} sayısıdır.", "The student removed {p}, but {q} had to be removed.", "Gestrichen wurde {p}, richtig ist {q}."], "{=N*(N+1)/2-p} + {p} − {q} = {y}"], {
        figure: (u, f) => { const E = eksen(f, { x: [0, 9], y: [-3, 4], w: 260, h: 180, sol: 24 }).cerceve(); const F = (t) => 0.55 * (t - u.p), G = (t) => -0.7 * (t - u.q); E.fn(F, 0.3, 8.6).fn(G, 0.3, 8.6); E.s.add(et(f, E.X(8.6) + 12, E.Y(Math.min(4, F(8.6))), "f", { cls: "b" }), et(f, E.X(Math.min(8.6, u.q + 3 / 0.7)) + 12, E.Y(Math.max(-3, G(8.6))), "g", { cls: "b" })); [u.p, u.q].forEach((t) => E.nk(t, 0)); E.xt(u.p, f.n(u.p), u.p < u.q ? -11 : 14).xt(u.q, f.n(u.q), u.p < u.q ? 14 : -11); return E.s; } }),
    K({ m: ar(2, 4), k: ar(2, 7), q: ar(1, 8), p: ar(2, 7) }, "m * q + k", ["m * (q + k)", "q + k", "m * q", "m * (q + k) + k"], ["q != k", "m * (q + k) <= 40"],
      ["f fonksiyonundan g(x) = {m}f(x) + {k} elde edilecektir. Bir öğrenci önce {k} birim yukarı öteleyip sonra {m} katına esnetmiş; yani {m}(f(x) + {k}) grafiğini çizmiştir. Yanlış grafiğin apsisi {p} olan P noktası şekildedir. Doğru g({p}) değeri kaçtır?", "g(x) = {m}f(x) + {k} is wanted. A student first shifted the graph of f up by {k} and then stretched it by the factor {m}, so the student drew {m}(f(x) + {k}). The figure shows the point P with x-coordinate {p} on the wrong graph. What is the correct value of g({p})?", "Gesucht ist g(x) = {m}f(x) + {k}. Jemand hat den Graphen von f zuerst um {k} nach oben verschoben und dann mit dem Faktor {m} gestreckt, also {m}(f(x) + {k}) gezeichnet. Die Abbildung zeigt den Punkt P des falschen Graphen mit der Abszisse {p}. Wie groß ist g({p}) richtig?"],
      [["Yanlış grafikte P({p}, {=m*(q+k)}): {m}(f({p}) + {k}) = {=m*(q+k)}", "On the wrong graph P({p}, {=m*(q+k)}): {m}(f({p}) + {k}) = {=m*(q+k)}", "Auf dem falschen Graphen P({p}, {=m*(q+k)}): {m}(f({p}) + {k}) = {=m*(q+k)}"], "f({p}) = {=m*(q+k)} / {m} − {k} = {q}", "g({p}) = {m} · {q} + {k} = {y}"], {
        figure: (u, f) => { const W = u.m * (u.q + u.k), E = eksen(f, { x: [0, 10], y: [0, W * 1.35], w: 260, h: 180, sol: 38 }).cerceve(); const g = (t) => W - (W * 0.035) * (t - u.p) * (t - u.p) * 2; E.fn(g, 0.4, 9.4); E.iz(u.p, W); E.nk(u.p, W); E.xt(u.p).yt(W); E.s.add(et(f, E.X(u.p) + 9, E.Y(W) - 11, "P", { cls: "b" })); return E.s; } }),
  ]);
})();
