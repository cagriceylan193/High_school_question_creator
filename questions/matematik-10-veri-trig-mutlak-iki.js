// MATEMATİK · 10. sınıf: iki değişkenli veride iki adım, sinüs-kosinüs teoremi yargıları ve mutlak değer fonksiyonu (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-veri-trig-mutlak-iki.js sayma, koordinat ölçümü ve taramayla bulur.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = o.x0 || 40, y0 = o.y0 || 24, w = o.w || 240, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return [X(x), Y(fn(x))]; }), cls || "plot");
    const iz = (x, y) => s.add(f.line(X(x), Y(0), X(x), Y(y), "dash"), f.line(X(0), Y(y), X(x), Y(y), "dash"));
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri, iz };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  // ---------- 1) Veri: iki adım ----------
  const VZ = [
    // --- eksik hücre ve koşullu yüzde ---
    K({ N: { values: [120, 150, 160, 200, 240] }, a: { min: 20, max: 70 }, b: { min: 10, max: 60 }, c: { min: 20, max: 80 }, d: "N - a - b - c", x: "100 * d / (b + d)", d1: "100 * d / (c + d)", d2: "100 * d / N", d3: "100 * c / (a + c)", d4: "100 * b / (b + d)" }, ["d >= 10", "(100 * d) % (b + d) == 0"],
      T("Tabloda {N} öğrencinin düzenli kahvaltı yapma ve sabah dersinde yorgun hissetme durumu verilmiştir; bir hücre boş bırakılmıştır. Yorgun hissetmeyenlerin yüzde kaçı kahvaltı yapmamaktadır?",
        "The table shows, for {N} students, whether they eat breakfast regularly and feel tired in the morning lesson; one cell is missing. What percentage of those who do not feel tired skip breakfast?",
        "Die Tabelle zeigt für {N} Lernende, ob sie regelmäßig frühstücken und sich in der ersten Stunde müde fühlen; eine Zelle fehlt. Wie viel Prozent der nicht Müden frühstücken nicht?"),
      L3(["Boş hücre {N} − ({a} + {b} + {c}) = {d}.", "Yorgun hissetmeyenler {b} + {d} = {=b+d}; kahvaltı yapmayanlar {d}: %{x}."], ["Missing cell {N} − ({a} + {b} + {c}) = {d}.", "Not tired {b} + {d} = {=b+d}; of them {d} skip breakfast: {x} %."], ["Fehlende Zelle {N} − ({a} + {b} + {c}) = {d}.", "Nicht müde {b} + {d} = {=b+d}; davon {d} ohne Frühstück: {x} %."]),
      { figure: (v, f) => {
        const s = f.svg(320, 112);
        tablo(f, s, 10, 8, [120, 90, 90], [["", L(f, "yorgun", "tired", "müde"), L(f, "yorgun değil", "not tired", "nicht müde")], [L(f, "kahvaltı yapar", "eats", "frühstückt"), v.a, v.b], [L(f, "yapmaz", "skips", "frühstückt nicht"), v.c, "?"]], 28);
        s.add(f.text(160, 104, L(f, "toplam", "total", "gesamt") + " = " + v.N, { size: 12 }));
        return s;
      } }),
    // --- serpme grafiği, doğru ve artık ---
    K({ m: { values: [2, 3, 4, 5] }, n: { values: [10, 15, 20, 25, 30] }, x0: { min: 3, max: 7 }, e: { min: 3, max: 12 }, y0: "m * x0 + n + e", x: "e", d1: "m * x0 + n", d2: "y0 - m * x0", d3: "y0 - n", d4: "y0" }, ["e != x0", "y0 <= 80"],
      T("Serpme grafiğinde bir kurstaki öğrencilerin çalışma süresi (saat) ile puanı gösterilmiştir. Veriye uydurulan doğru A(1, {=m+n}) ve B(8, {=8*m+n}) noktalarından geçiyor. Apsisi {x0} olan P noktasındaki öğrencinin puanı {y0} olduğuna göre bu puan, doğrunun tahmininden kaç puan fazladır?",
        "The scatter plot shows study time (hours) and score of students. The fitted line passes through A(1, {=m+n}) and B(8, {=8*m+n}). The student at P (x = {x0}) scored {y0}. By how many points does this exceed the line's prediction?",
        "Das Streudiagramm zeigt Lernzeit (Stunden) und Punktzahl. Die Ausgleichsgerade verläuft durch A(1, {=m+n}) und B(8, {=8*m+n}). Der Lernende bei P (x = {x0}) hat {y0} Punkte. Um wie viele Punkte liegt das über der Vorhersage der Geraden?"),
      L3(["Eğim ({=8*m+n} − {=m+n}) / 7 = {m}; doğru y = {m}x + {n}.", "Tahmin {=m*x0+n}; gözlem {y0}; fark {x}."], ["Slope ({=8*m+n} − {=m+n}) / 7 = {m}; line y = {m}x + {n}.", "Predicted {=m*x0+n}; observed {y0}; difference {x}."], ["Steigung ({=8*m+n} − {=m+n}) / 7 = {m}; Gerade y = {m}x + {n}.", "Vorhersage {=m*x0+n}; beobachtet {y0}; Differenz {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 222), top = Math.max(8 * v.m + v.n, v.y0) * 1.1, d = duzlem(f, s, 0, 9, 0, top, { h: 165, x0: 56, w: 220, xad: L(f, "saat", "hours", "Std."), yad: L(f, "puan", "score", "Punkte") });
        const fn = (x) => v.m * x + v.n, fark = [-2, 2, -1, 1, -2, 2], xs = [2, 3, 4, 5, 6, 7].filter((t) => t !== v.x0);
        s.add(f.line(d.X(0.5), d.Y(fn(0.5)), d.X(8.5), d.Y(fn(8.5)), "plot"));
        xs.forEach((t, i) => nokta(f, s, d.P(t, fn(t) + fark[i] * top * 0.025)));
        [[1, "A"], [8, "B"]].forEach(([t, ad]) => { nokta(f, s, d.P(t, fn(t)), true); s.add(et(f, d.X(t) - 4, d.Y(fn(t)) - 11, ad)); });
        d.iz(v.x0, v.y0); nokta(f, s, d.P(v.x0, v.y0));
        s.add(et(f, d.X(v.x0) - 5, d.Y(v.y0) - 11, "P", { a: "end" }), et(f, d.X(v.x0), d.Y(0) + 12, String(v.x0)), et(f, d.X(0) - 7, d.Y(v.y0), String(v.y0), { a: "end" }));
        return s;
      } }),
    // --- ağırlıklı ortalama: eksik grubun ortalaması ---
    K({ n1: { values: [10, 15, 20, 25] }, n2: { values: [15, 20, 30, 40] }, n3: { values: [10, 20, 25, 30] }, m1: { min: 55, max: 75 }, m2: { min: 60, max: 80 }, m3: { min: 65, max: 95 }, Nt: "n1 + n2 + n3", M: "(n1 * m1 + n2 * m2 + n3 * m3) / Nt", x: "m3", d1: "3 * M - m1 - m2", d2: "M", d3: "2 * M - (m1 + m2) / 2", d4: "(M * Nt - n1 * m1 - n2 * m2) / (n1 + n2)" }, ["(n1 * m1 + n2 * m2 + n3 * m3) % Nt == 0", "n1 != n2", "m3 != M"],
      T("Bir okulda üç şubenin öğrenci sayıları ve sınav ortalamaları tabloda verilmiştir. Üç şubedeki tüm öğrencilerin ortalaması {M} olduğuna göre C şubesinin ortalaması kaçtır?",
        "The table gives the class sizes and test averages of three classes. The average of all students together is {M}. What is the average of class C?",
        "Die Tabelle gibt Klassengrößen und Testdurchschnitte dreier Klassen an. Der Durchschnitt aller Lernenden ist {M}. Wie hoch ist der Durchschnitt der Klasse C?"),
      L3(["Toplam puan {M} · {Nt} = {=M*Nt}.", "A ve B'nin toplamı {=n1*m1} + {=n2*m2} = {=n1*m1+n2*m2}.", "C ortalaması ({=M*Nt} − {=n1*m1+n2*m2}) / {n3} = {x}."], ["Total points {M} · {Nt} = {=M*Nt}.", "A and B together {=n1*m1} + {=n2*m2} = {=n1*m1+n2*m2}.", "Average of C ({=M*Nt} − {=n1*m1+n2*m2}) / {n3} = {x}."], ["Gesamtpunkte {M} · {Nt} = {=M*Nt}.", "A und B zusammen {=n1*m1} + {=n2*m2} = {=n1*m1+n2*m2}.", "Durchschnitt C ({=M*Nt} − {=n1*m1+n2*m2}) / {n3} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 118);
        tablo(f, s, 20, 8, [80, 100, 100], [[L(f, "şube", "class", "Klasse"), L(f, "öğrenci", "students", "Anzahl"), L(f, "ortalama", "average", "Schnitt")], ["A", v.n1, v.m1], ["B", v.n2, v.m2], ["C", v.n3, "?"]], 26);
        return s;
      } }),
    // --- Simpson benzeri tablo ---
    K({ pe: { values: [70, 75, 80, 85, 90] }, ph: { values: [30, 35, 40, 45, 50] }, u: { values: [5, 10] }, w: { values: [5, 10, 15] }, oa: "(80 * pe + 20 * ph) / 100", ob: "(20 * (pe + u) + 80 * (ph + w)) / 100", x: "oa - ob", d1: "(u + w) / 2", d2: "oa", d3: "ob", d4: "pe - ph" }, ["pe + u <= 100", "oa - ob > 0"],
      T("İki sürücü kursunda sınav sonuçları deneyimli ve deneyimsiz adaylar için tabloda verilmiştir (başarılı / toplam). Her iki grupta da B kursunun başarı yüzdesi daha yüksektir. Bütün adaylar birlikte düşünüldüğünde A kursunun başarı yüzdesi, B kursununkinden kaç puan yüksektir?",
        "The table shows exam results (passed / total) of two driving schools for experienced and inexperienced candidates. In both groups school B has the higher pass rate. Taking all candidates together, by how many percentage points is school A's pass rate higher than B's?",
        "Die Tabelle zeigt die Prüfungsergebnisse (bestanden / insgesamt) zweier Fahrschulen für erfahrene und unerfahrene Bewerber. In beiden Gruppen ist B besser. Um wie viele Prozentpunkte liegt A bei allen Bewerbern zusammen vor B?"),
      L3(["A: ({=80*pe/100} + {=20*ph/100}) / 100 = %{oa}.", "B: ({=20*(pe+u)/100} + {=80*(ph+w)/100}) / 100 = %{ob}.", "Fark {=oa-ob} puan."], ["A: ({=80*pe/100} + {=20*ph/100}) / 100 = {oa} %.", "B: ({=20*(pe+u)/100} + {=80*(ph+w)/100}) / 100 = {ob} %.", "Difference {=oa-ob} points."], ["A: ({=80*pe/100} + {=20*ph/100}) / 100 = {oa} %.", "B: ({=20*(pe+u)/100} + {=80*(ph+w)/100}) / 100 = {ob} %.", "Differenz {=oa-ob} Punkte."]),
      { figure: (v, f) => {
        const s = f.svg(320, 92);
        tablo(f, s, 20, 8, [80, 100, 100], [["", L(f, "deneyimli", "experienced", "erfahren"), L(f, "deneyimsiz", "inexperienced", "unerfahren")], ["A", (80 * v.pe) / 100 + " / 80", (20 * v.ph) / 100 + " / 20"], ["B", (20 * (v.pe + v.u)) / 100 + " / 20", (80 * (v.ph + v.w)) / 100 + " / 80"]], 26);
        return s;
      } }),
    // --- daire grafiği + sütun ---
    K({ N: { values: [100, 120, 160, 200, 240] }, t1: { values: [90, 108, 144, 162] }, t2: { values: [72, 90, 108] }, p1: { values: [20, 25, 30, 40, 50, 60] }, p2: { values: [30, 40, 50, 60, 70, 75] }, p3: { values: [20, 40, 50, 60] }, t3: "360 - t1 - t2", n1: "N * t1 / 360", n2: "N * t2 / 360", n3: "N * t3 / 360", x: "n1 * p1 / 100 + n2 * p2 / 100 + n3 * p3 / 100", d1: "N * (p1 + p2 + p3) / 300", d2: "N - x", d3: "n1 * p1 / 100", d4: "n1 * p1 / 100 + n2 * p2 / 100" }, ["t3 > 0", "(N * t1) % 360 == 0", "(N * t2) % 360 == 0", "(N * t3) % 360 == 0", "(n1 * p1) % 100 == 0", "(n2 * p2) % 100 == 0", "(n3 * p3) % 100 == 0", "p1 != p2"],
      T("Daire grafiği {N} öğrencinin kulüplere dağılımını, sütun grafiği ise her kulüpteki öğrencilerin yüzde kaçının kız olduğunu göstermektedir. Bu kulüplerde toplam kaç kız öğrenci vardır?",
        "The pie chart shows how {N} students are spread over three clubs; the bar chart shows the percentage of girls in each club. How many girls are there in total?",
        "Das Kreisdiagramm zeigt die Verteilung von {N} Lernenden auf drei AGs, das Säulendiagramm den Mädchenanteil je AG. Wie viele Mädchen sind es insgesamt?"),
      L3(["Kulüp mevcutları: {n1}, {n2}, {n3}.", "Kızlar: {=n1*p1/100} + {=n2*p2/100} + {=n3*p3/100} = {x}."], ["Club sizes: {n1}, {n2}, {n3}.", "Girls: {=n1*p1/100} + {=n2*p2/100} + {=n3*p3/100} = {x}."], ["AG-Größen: {n1}, {n2}, {n3}.", "Mädchen: {=n1*p1/100} + {=n2*p2/100} + {=n3*p3/100} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 176), cx = 72, cy = 82, R = 56, cls = ["liq", "liq2", "liq3"], ad = ["A", "B", "C"], t = [v.t1, v.t2, v.t3];
        let a = -90;
        t.forEach((d, i) => { const p = (g) => [cx + R * Math.cos((g * Math.PI) / 180), cy + R * Math.sin((g * Math.PI) / 180)]; const P = Array.from({ length: 25 }, (_, j) => p(a + (d * j) / 24)); s.add(f.poly([[cx, cy], ...P], cls[i]), f.polyline([[cx, cy], ...P, [cx, cy]], "ln")); const o = a + d / 2, q = [cx + 34 * Math.cos((o * Math.PI) / 180), cy + 34 * Math.sin((o * Math.PI) / 180)]; s.add(f.text(q[0], q[1] - 7, ad[i], { size: 12, cls: "b" }), f.text(q[0], q[1] + 7, d + "°", { size: 10 })); a += d; });
        s.add(f.line(160, 140, 312, 140, "ln"));
        [v.p1, v.p2, v.p3].forEach((p, i) => { const x = 172 + i * 48, h = p * 1.2; kutu(f, s, x, 140 - h, 30, h, cls[i]); s.add(f.text(x + 15, 140 - h - 9, "%" + p, { size: 11 }), f.text(x + 15, 154, ad[i], { size: 12, cls: "b" })); });
        s.add(f.text(236, 170, L(f, "kız oranı", "share of girls", "Mädchenanteil"), { size: 11 }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-veri-zor", topic: "mat-veri", level: 3, ...VZ[0], scenarios: [{}, ...VZ.slice(1)] });

  // ---------- 2) Sinüs-kosinüs teoremi yargıları ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (t1, truth1, t2, truth2, t3, truth3) => [{ text: t1, truth: truth1 }, { text: t2, truth: truth2 }, { text: t3, truth: truth3 }];
  const sec = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const INC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const Ti = (tr, en, de) => T(tr + " " + INC[0], en + " " + INC[1], de + " " + INC[2]);
  const pick = (arr) => arr.reduceRight((acc, v, i) => (acc === null ? String(v) : `if(t == ${i}, ${v}, ${acc})`), null);
  // açı yayı ve etiketi (derece; V köşe, P ve Q kollar)
  const yay = (f, V, P, Q, yazi, r) => {
    const a1 = Math.atan2(P[1] - V[1], P[0] - V[0]);
    let d = Math.atan2(Q[1] - V[1], Q[0] - V[0]) - a1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const pt = (t, rr) => [V[0] + rr * Math.cos(t), V[1] + rr * Math.sin(t)], q = pt(a1 + d / 2, (r || 18) + 13);
    return f.polyline(Array.from({ length: 13 }, (_, i) => pt(a1 + (d * i) / 12, r || 18)), "thin") + et(f, q[0], q[1], yazi);
  };
  // noktaları kutuya ölçekli oturtur (y yukarı)
  const sigdir = (pts, x0, y0, w, h) => {
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mx = Math.min(...xs), Mx = Math.max(...xs), my = Math.min(...ys), My = Math.max(...ys);
    const k = Math.min(w / (Mx - mx), h / (My - my)), ox = x0 + (w - k * (Mx - mx)) / 2, oy = y0 + (h - k * (My - my)) / 2;
    return pts.map(([x, y]) => [ox + (x - mx) * k, oy + (My - y) * k]);
  };
  const orta = (p, q, c, u) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], dx = m[0] - c[0], dy = m[1] - c[1], l = Math.hypot(dx, dy) || 1; return [m[0] + (dx / l) * (u || 13), m[1] + (dy / l) * (u || 13)]; };
  const merkez = (P) => [P.reduce((t, p) => t + p[0], 0) / P.length, P.reduce((t, p) => t + p[1], 0) / P.length];
  const ucgen = (f, s, P, cls) => { s.add(f.poly(P, cls || "liq"), f.polyline([...P, P[0]], "ln")); };
  const koseAd = (f, s, P, adlar) => { const c = merkez(P); P.forEach((p, i) => { const dx = p[0] - c[0], dy = p[1] - c[1], l = Math.hypot(dx, dy) || 1; s.add(f.text(p[0] + (dx / l) * 12, p[1] + (dy / l) * 12, adlar[i], { size: 13, cls: "b" })); }); };
  // 60°: (b, c, a); 120°: (b, c, a)
  const U = [[3, 8, 7, 60], [5, 8, 7, 60], [7, 15, 13, 60], [8, 15, 13, 60], [5, 21, 19, 60], [16, 21, 19, 60], [3, 5, 7, 120], [7, 8, 13, 120], [5, 16, 19, 120]];
  const TY = [
    // --- iki kenar ve aradaki 60° ya da 120° ---
    {
      vars: { t: { min: 0, max: 8 }, k: { min: 1, max: 4 }, ...FL, b: "k * " + pick(U.map((u) => u[0])), c: "k * " + pick(U.map((u) => u[1])), a: "k * " + pick(U.map((u) => u[2])), A: pick(U.map((u) => u[3])) },
      where: ["(b * c) % 4 == 0"],
      text: Ti("Şekildeki ABC üçgeninde |AC| = {b} cm, |AB| = {c} cm ve m(A) = {A}°'dir.", "In triangle ABC in the figure, |AC| = {b} cm, |AB| = {c} cm and angle A = {A}°.", "Im Dreieck ABC ist |AC| = {b} cm, |AB| = {c} cm und Winkel A = {A}°."),
      statements: Y3(
        T(`|BC| = ${sec("s1", "{a}", "{=a+k}")} cm olur.`, `|BC| = ${sec("s1", "{a}", "{=a+k}")} cm.`, `|BC| = ${sec("s1", "{a}", "{=a+k}")} cm.`), "s1 == 1",
        T(`Üçgenin alanı ${sec("s2", "{=b*c/4:k}", "{=b*c/2:k}")}√3 cm² olur.`, `The area of the triangle is ${sec("s2", "{=b*c/4:k}", "{=b*c/2:k}")}√3 cm².`, `Der Flächeninhalt ist ${sec("s2", "{=b*c/4:k}", "{=b*c/2:k}")}√3 cm².`), "s2 == 1",
        T(`ABC ${sec("s3", "geniş", "dar")} açılı bir üçgendir.`, `ABC is ${sec("s3", "an obtuse", "an acute")} triangle.`, `ABC ist ${sec("s3", "stumpfwinklig", "spitzwinklig")}.`), "(s3 == 1 && (A == 120 || c * c > a * a + b * b)) || (s3 == 0 && A == 60 && c * c < a * a + b * b)"),
      steps: L3(["|BC|² = {=b*b} + {=c*c} {if:A == 60|−|+} {=b*c} = {=a*a}; |BC| = {a}.", "Alan = |AC| · |AB| · sin {A}° / 2 = {=b*c/4:k}√3.", "En büyük açı için en uzun kenarın karesi diğer ikisinin kareleri toplamıyla karşılaştırılır: {if:A == 120|A = 120° olduğundan geniş açılıdır|{if:c * c > a * a + b * b|{=c*c} > {=a*a+b*b}, geniş açılıdır|{=c*c} < {=a*a+b*b}, dar açılıdır}}."],
        ["|BC|² = {=b*b} + {=c*c} {if:A == 60|−|+} {=b*c} = {=a*a}; |BC| = {a}.", "Area = |AC| · |AB| · sin {A}° / 2 = {=b*c/4:k}√3.", "Compare the longest side squared with the sum of the other two: {if:A == 120|A = 120°, so it is obtuse|{if:c * c > a * a + b * b|{=c*c} > {=a*a+b*b}, obtuse|{=c*c} < {=a*a+b*b}, acute}}."],
        ["|BC|² = {=b*b} + {=c*c} {if:A == 60|−|+} {=b*c} = {=a*a}; |BC| = {a}.", "Fläche = |AC| · |AB| · sin {A}° / 2 = {=b*c/4:k}√3.", "Längste Seite zum Quadrat mit der Summe der anderen vergleichen: {if:A == 120|A = 120°, also stumpfwinklig|{if:c * c > a * a + b * b|{=c*c} > {=a*a+b*b}, stumpfwinklig|{=c*c} < {=a*a+b*b}, spitzwinklig}}."]),
      figure: (v, f) => {
        const s = f.svg(320, 190), r = (v.A * Math.PI) / 180, P = sigdir([[0, 0], [v.c, 0], [v.b * Math.cos(r), v.b * Math.sin(r)]], 50, 24, 220, 130);
        ucgen(f, s, P); koseAd(f, s, P, ["A", "B", "C"]);
        const c = merkez(P);
        s.add(yay(f, P[0], P[1], P[2], v.A + "°", 14), et(f, ...orta(P[0], P[1], c, 20), v.c + " cm"), et(f, ...orta(P[0], P[2], c, 32), v.b + " cm"));
        return s;
      },
    },
    // --- sinüs teoremi: 30° ve 45° ---
    {
      vars: { a: { min: 3, max: 30 }, ...FL },
      where: [],
      text: Ti("Şekildeki ABC üçgeninde m(A) = 30°, m(B) = 45° ve |BC| = {a} cm'dir.", "In triangle ABC in the figure, angle A = 30°, angle B = 45° and |BC| = {a} cm.", "Im Dreieck ABC ist Winkel A = 30°, Winkel B = 45° und |BC| = {a} cm."),
      statements: Y3(
        T(`|AC| = {a}√${sec("s1", "2", "3")} cm olur.`, `|AC| = {a}√${sec("s1", "2", "3")} cm.`, `|AC| = {a}√${sec("s1", "2", "3")} cm.`), "s1 == 1",
        T(`m(C) = ${sec("s2", "105", "95")}° olur.`, `Angle C = ${sec("s2", "105", "95")}°.`, `Winkel C = ${sec("s2", "105", "95")}°.`), "s2 == 1",
        T(`ABC üçgeninin çevrel çemberinin yarıçapı ${sec("s3", "{a}", "{=a/2:k}")} cm'dir.`, `The circumradius of triangle ABC is ${sec("s3", "{a}", "{=a/2:k}")} cm.`, `Der Umkreisradius des Dreiecks ABC ist ${sec("s3", "{a}", "{=a/2:k}")} cm.`), "s3 == 1"),
      steps: L3(["Sinüs teoremi: {a} / sin 30° = |AC| / sin 45°, |AC| = {a}√2.", "m(C) = 180° − 30° − 45° = 105°.", "2R = {a} / sin 30° = {=2*a}, R = {a}."],
        ["Law of sines: {a} / sin 30° = |AC| / sin 45°, |AC| = {a}√2.", "Angle C = 180° − 30° − 45° = 105°.", "2R = {a} / sin 30° = {=2*a}, so R = {a}."],
        ["Sinussatz: {a} / sin 30° = |AC| / sin 45°, |AC| = {a}√2.", "Winkel C = 180° − 30° − 45° = 105°.", "2R = {a} / sin 30° = {=2*a}, also R = {a}."]),
      figure: (v, f) => {
        const s = f.svg(320, 190), c = Math.sin((105 * Math.PI) / 180) / 0.5, P = sigdir([[0, 0], [c, 0], [Math.SQRT2 * Math.cos(Math.PI / 6), Math.SQRT2 * Math.sin(Math.PI / 6)]], 40, 24, 240, 130);
        ucgen(f, s, P, "liq2"); koseAd(f, s, P, ["A", "B", "C"]);
        s.add(yay(f, P[0], P[1], P[2], "30°", 30), yay(f, P[1], P[2], P[0], "45°", 22), et(f, ...orta(P[1], P[2], merkez(P), 30), v.a + " cm"));
        return s;
      },
    },
    // --- sinüsü verilen dar açı ---
    {
      vars: { t: { min: 0, max: 4 }, p: { min: 1, max: 4 }, q: { min: 1, max: 4 }, ...FL, sn: pick([3, 4, 5, 12, 8]), cs: pick([4, 3, 12, 5, 15]), hp: pick([5, 5, 13, 13, 17]), b: "hp * p", c: "hp * q * 2", N: "b * b + c * c - 2 * b * c * cs / hp" },
      where: ["b != c"],
      text: Ti("Şekildeki ABC üçgeninde |AC| = {b} cm, |AB| = {c} cm'dir; A açısı dar açıdır ve sin A = {sn}/{hp} olarak veriliyor.", "In triangle ABC in the figure, |AC| = {b} cm, |AB| = {c} cm; angle A is acute with sin A = {sn}/{hp}.", "Im Dreieck ABC ist |AC| = {b} cm, |AB| = {c} cm; Winkel A ist spitz mit sin A = {sn}/{hp}."),
      statements: Y3(
        T(`cos A = ${sec("s1", "{cs}/{hp}", "{sn}/{cs}")} olur.`, `cos A = ${sec("s1", "{cs}/{hp}", "{sn}/{cs}")}.`, `cos A = ${sec("s1", "{cs}/{hp}", "{sn}/{cs}")}.`), "s1 == 1",
        T(`Üçgenin alanı ${sec("s2", "{=b*c*sn/hp/2}", "{=b*c*sn/hp}")} cm² olur.`, `The area is ${sec("s2", "{=b*c*sn/hp/2}", "{=b*c*sn/hp}")} cm².`, `Der Flächeninhalt ist ${sec("s2", "{=b*c*sn/hp/2}", "{=b*c*sn/hp}")} cm².`), "s2 == 1",
        T(`|BC|² = ${sec("s3", "{N}", "{=b*b+c*c+2*b*c*cs/hp}")} olur.`, `|BC|² = ${sec("s3", "{N}", "{=b*b+c*c+2*b*c*cs/hp}")}.`, `|BC|² = ${sec("s3", "{N}", "{=b*b+c*c+2*b*c*cs/hp}")}.`), "s3 == 1"),
      steps: L3(["A dar olduğundan cos A = √(1 − sin² A) = {cs}/{hp}.", "Alan = {b} · {c} · {sn}/{hp} / 2 = {=b*c*sn/hp/2}.", "|BC|² = {=b*b} + {=c*c} − 2 · {b} · {c} · {cs}/{hp} = {N}."],
        ["A is acute, so cos A = √(1 − sin² A) = {cs}/{hp}.", "Area = {b} · {c} · {sn}/{hp} / 2 = {=b*c*sn/hp/2}.", "|BC|² = {=b*b} + {=c*c} − 2 · {b} · {c} · {cs}/{hp} = {N}."],
        ["A ist spitz, also cos A = √(1 − sin² A) = {cs}/{hp}.", "Fläche = {b} · {c} · {sn}/{hp} / 2 = {=b*c*sn/hp/2}.", "|BC|² = {=b*b} + {=c*c} − 2 · {b} · {c} · {cs}/{hp} = {N}."]),
      figure: (v, f) => {
        const s = f.svg(320, 190), P = sigdir([[0, 0], [v.c, 0], [(v.b * v.cs) / v.hp, (v.b * v.sn) / v.hp]], 46, 24, 228, 130);
        ucgen(f, s, P, "liq3"); koseAd(f, s, P, ["A", "B", "C"]);
        const c = merkez(P);
        s.add(yay(f, P[0], P[1], P[2], "α", 14), et(f, ...orta(P[0], P[1], c, 20), v.c + " cm"), et(f, ...orta(P[0], P[2], c, 30), v.b + " cm"), f.text(310, 182, "α = m(A)", { size: 11, a: "end" }));
        return s;
      },
    },
    // --- paralelkenarda köşegenler ---
    {
      vars: { a: { min: 4, max: 14 }, b: { min: 3, max: 10 }, ...FL, K2: "a * a + b * b - a * b", U2: "a * a + b * b + a * b" },
      where: ["a > b", "(a * b) % 4 == 0"],
      text: Ti("Şekildeki ABCD paralelkenarında |AB| = {a} cm, |AD| = {b} cm ve m(A) = 60°'dir.", "In parallelogram ABCD in the figure, |AB| = {a} cm, |AD| = {b} cm and angle A = 60°.", "Im Parallelogramm ABCD ist |AB| = {a} cm, |AD| = {b} cm und Winkel A = 60°."),
      statements: Y3(
        T(`Paralelkenarın alanı ${sec("s1", "{=a*b/2:k}", "{=a*b/4:k}")}√3 cm² olur.`, `The area of the parallelogram is ${sec("s1", "{=a*b/2:k}", "{=a*b/4:k}")}√3 cm².`, `Der Flächeninhalt ist ${sec("s1", "{=a*b/2:k}", "{=a*b/4:k}")}√3 cm².`), "s1 == 1",
        T(`|BD|² = ${sec("s2", "{K2}", "{U2}")} olur.`, `|BD|² = ${sec("s2", "{K2}", "{U2}")}.`, `|BD|² = ${sec("s2", "{K2}", "{U2}")}.`), "s2 == 1",
        T(`|AC|² − |BD|² = ${sec("s3", "{=2*a*b}", "{=a*b}")} olur.`, `|AC|² − |BD|² = ${sec("s3", "{=2*a*b}", "{=a*b}")}.`, `|AC|² − |BD|² = ${sec("s3", "{=2*a*b}", "{=a*b}")}.`), "s3 == 1"),
      steps: L3(["Alan = {a} · {b} · sin 60° = {=a*b/2:k}√3.", "|BD|² = {=a*a} + {=b*b} − {a} · {b} = {K2}.", "m(B) = 120° olduğundan |AC|² = {U2}; fark {=2*a*b}."],
        ["Area = {a} · {b} · sin 60° = {=a*b/2:k}√3.", "|BD|² = {=a*a} + {=b*b} − {a} · {b} = {K2}.", "Angle B = 120°, so |AC|² = {U2}; difference {=2*a*b}."],
        ["Fläche = {a} · {b} · sin 60° = {=a*b/2:k}√3.", "|BD|² = {=a*a} + {=b*b} − {a} · {b} = {K2}.", "Winkel B = 120°, also |AC|² = {U2}; Differenz {=2*a*b}."]),
      figure: (v, f) => {
        const s = f.svg(320, 190), h = (v.b * Math.sqrt(3)) / 2, P = sigdir([[0, 0], [v.a, 0], [v.a + v.b / 2, h], [v.b / 2, h]], 40, 24, 240, 130);
        ucgen(f, s, P, "liq"); koseAd(f, s, P, ["A", "B", "C", "D"]);
        const c = merkez(P);
        s.add(f.line(P[1][0], P[1][1], P[3][0], P[3][1], "dash"), f.line(P[0][0], P[0][1], P[2][0], P[2][1], "dash"), yay(f, P[0], P[1], P[3], "60°", 16), et(f, ...orta(P[0], P[1], c, 20), v.a + " cm"), et(f, ...orta(P[0], P[3], c, 28), v.b + " cm"));
        return s;
      },
    },
    // --- iki özel üçgenden dörtgen ---
    {
      vars: { a: { min: 2, max: 25 }, ...FL },
      where: [],
      text: Ti("Şekildeki ABCD dörtgeninde m(B) = 90°, m(BAC) = 30°, |BC| = {a} cm'dir. ACD üçgeninde m(ACD) = 90° ve |AC| = |CD|'dir.", "In quadrilateral ABCD in the figure, angle B = 90°, angle BAC = 30° and |BC| = {a} cm. In triangle ACD, angle ACD = 90° and |AC| = |CD|.", "Im Viereck ABCD ist Winkel B = 90°, Winkel BAC = 30° und |BC| = {a} cm. Im Dreieck ACD ist Winkel ACD = 90° und |AC| = |CD|."),
      statements: Y3(
        T(`|AB| = {a}√${sec("s1", "3", "2")} cm olur.`, `|AB| = {a}√${sec("s1", "3", "2")} cm.`, `|AB| = {a}√${sec("s1", "3", "2")} cm.`), "s1 == 1",
        T(`|AD| = ${sec("s2", "{=2*a}√2", "{=4*a}")} cm olur.`, `|AD| = ${sec("s2", "{=2*a}√2", "{=4*a}")} cm.`, `|AD| = ${sec("s2", "{=2*a}√2", "{=4*a}")} cm.`), "s2 == 1",
        T(`ABCD dörtgeninin alanı ${sec("s3", "{=a*a}(4 + √3)/2", "{=a*a}(2 + √3)")} cm² olur.`, `The area of ABCD is ${sec("s3", "{=a*a}(4 + √3)/2", "{=a*a}(2 + √3)")} cm².`, `Die Fläche von ABCD ist ${sec("s3", "{=a*a}(4 + √3)/2", "{=a*a}(2 + √3)")} cm².`), "s3 == 1"),
      steps: L3(["30°-60°-90° üçgeninde |AC| = {=2*a}, |AB| = {a}√3.", "İkizkenar dik üçgende |AD| = |AC| · √2 = {=2*a}√2.", "Alan = {=a*a}√3/2 + {=2*a*a} = {=a*a}(4 + √3)/2."],
        ["In the 30-60-90 triangle |AC| = {=2*a} and |AB| = {a}√3.", "In the right isosceles triangle |AD| = |AC| · √2 = {=2*a}√2.", "Area = {=a*a}√3/2 + {=2*a*a} = {=a*a}(4 + √3)/2."],
        ["Im 30-60-90-Dreieck ist |AC| = {=2*a} und |AB| = {a}√3.", "Im gleichschenklig-rechtwinkligen Dreieck |AD| = |AC| · √2 = {=2*a}√2.", "Fläche = {=a*a}√3/2 + {=2*a*a} = {=a*a}(4 + √3)/2."]),
      figure: (v, f) => {
        const r3 = Math.sqrt(3), A = [0, 0], B = [r3, 0], C = [r3, 1], D = [r3 - 1, 1 + r3], s = f.svg(320, 210), P = sigdir([A, B, C, D], 70, 24, 180, 156);
        ucgen(f, s, P, "liq2"); koseAd(f, s, P, ["A", "B", "C", "D"]);
        s.add(f.line(P[0][0], P[0][1], P[2][0], P[2][1], "ln"), yay(f, P[0], P[1], P[2], "30°", 28), et(f, ...orta(P[1], P[2], merkez([P[0], P[1], P[2]]), 30), v.a + " cm"));
        const dik = (V, p, q) => { const n = (t) => { const l = Math.hypot(t[0] - V[0], t[1] - V[1]); return [(t[0] - V[0]) / l * 9, (t[1] - V[1]) / l * 9]; }; const u = n(p), w = n(q); s.add(f.polyline([[V[0] + u[0], V[1] + u[1]], [V[0] + u[0] + w[0], V[1] + u[1] + w[1]], [V[0] + w[0], V[1] + w[1]]], "thin")); };
        dik(P[1], P[0], P[2]); dik(P[2], P[0], P[3]);
        return s;
      },
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-trig-yargi-iki", topic: "mat-trigonometri", level: 2, type: "statements", ...TY[0], scenarios: [{}, ...TY.slice(1)] });

  // ---------- 3) Mutlak değer fonksiyonu ----------
  const katsayi = "{if:a == 2|2|}";
  const mf = (a, h, c) => (x) => a * Math.abs(x - h) + c;
  const MF = [
    // --- V ile yatay doğru arasındaki alan ---
    K({ a: { values: [1, 2] }, h: { min: 2, max: 6 }, c: { min: 1, max: 3 }, dd: { min: 3, max: 12 }, m: "c + dd", x: "dd * dd / a", d1: "2 * dd * dd / a", d2: "dd * dd / (2 * a)", d3: "4 * dd * dd / a", d4: "2 * dd / a" }, ["a == 1 or dd % 2 == 0"],
      T("Şekilde y = " + katsayi + "|x − {h}| + {c} fonksiyonunun grafiği ile y = {m} doğrusu verilmiştir. İkisinin sınırladığı bölgenin alanı kaç birimkaredir?",
        "The figure shows the graph of y = " + katsayi + "|x − {h}| + {c} and the line y = {m}. What is the area of the region they enclose?",
        "Die Abbildung zeigt den Graphen von y = " + katsayi + "|x − {h}| + {c} und die Gerade y = {m}. Wie groß ist die eingeschlossene Fläche?"),
      L3(["Kesişim: " + katsayi + "|x − {h}| = {dd}, |x − {h}| = {=dd/a}; taban {=2*dd/a}.", "Yükseklik {m} − {c} = {dd}; alan {=2*dd/a} · {dd} / 2 = {x}."], ["Intersection: " + katsayi + "|x − {h}| = {dd}, |x − {h}| = {=dd/a}; base {=2*dd/a}.", "Height {m} − {c} = {dd}; area {=2*dd/a} · {dd} / 2 = {x}."], ["Schnitt: " + katsayi + "|x − {h}| = {dd}, |x − {h}| = {=dd/a}; Grundseite {=2*dd/a}.", "Höhe {m} − {c} = {dd}; Fläche {=2*dd/a} · {dd} / 2 = {x}."]),
      { figure: (v, f) => {
        const u = v.dd / v.a, s = f.svg(320, 214), lo = Math.min(0, v.h - u) - 0.8, hi = v.h + u + 0.8, d = duzlem(f, s, lo, hi, 0, v.m + 2.5, { h: 160, x0: 48, w: 220 });
        const fn = mf(v.a, v.h, v.c);
        s.add(f.poly([d.P(v.h - u, v.m), d.P(v.h, v.c), d.P(v.h + u, v.m)], "liq3"), d.egri(fn, v.h - u - 1.2 / v.a, v.h + u + 1.2 / v.a), f.line(d.X(lo), d.Y(v.m), d.X(hi), d.Y(v.m), "ln"));
        nokta(f, s, d.P(v.h, v.c)); d.iz(v.h, v.c);
        s.add(et(f, d.X(v.h), d.Y(0) + 12, String(v.h)), et(f, d.X(0) - 7, d.Y(v.c), String(v.c), { a: "end" }), et(f, d.X(v.h), d.Y(v.m) - 10, "y = " + v.m));
        return s;
      } }),
    // --- iki V'nin çevrelediği dikdörtgen ---
    K({ a: { min: 1, max: 4 }, g: { min: 1, max: 5 }, j: { min: 1, max: 4 }, b: "a + g", p: "g + 2 * j", x: "(p * p - g * g) / 2", d1: "p * p / 2", d2: "p * p - g * g", d3: "(p - g) * (p - g) / 2", d4: "p * g" }, [],
      T("Şekilde y = |x − {a}| ve y = {p} − |x − {b}| fonksiyonlarının grafikleri verilmiştir. İki grafiğin sınırladığı kapalı bölgenin alanı kaç birimkaredir?",
        "The figure shows the graphs of y = |x − {a}| and y = {p} − |x − {b}|. What is the area of the closed region they enclose?",
        "Die Abbildung zeigt die Graphen von y = |x − {a}| und y = {p} − |x − {b}|. Wie groß ist die eingeschlossene Fläche?"),
      L3(["Kenarları 45° eğimli olan bölge bir dikdörtgendir; köşeleri ({a}, 0), ({b}, {p}) ve kesişimlerdir.", "Kenar uzunlukları ({p} + {g})/√2 ve ({p} − {g})/√2; alan ({=p*p} − {=g*g}) / 2 = {x}."],
        ["The sides have slope ±1, so the region is a rectangle with vertices ({a}, 0), ({b}, {p}) and the two intersections.", "Side lengths ({p} + {g})/√2 and ({p} − {g})/√2; area ({=p*p} − {=g*g}) / 2 = {x}."],
        ["Die Seiten haben die Steigung ±1, also ein Rechteck mit den Ecken ({a}, 0), ({b}, {p}) und den Schnittpunkten.", "Seitenlängen ({p} + {g})/√2 und ({p} − {g})/√2; Fläche ({=p*p} − {=g*g}) / 2 = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 214), sol = (v.a + v.b - v.p) / 2, sag = (v.a + v.b + v.p) / 2, lo = Math.min(0, sol) - 1, hi = sag + 1, d = duzlem(f, s, lo, hi, 0, v.p + 1.5, { h: 160, x0: 48, w: 220 });
        const f1 = (x) => Math.abs(x - v.a), f2 = (x) => v.p - Math.abs(x - v.b);
        s.add(f.poly([d.P(v.a, 0), d.P(sag, f1(sag)), d.P(v.b, v.p), d.P(sol, f1(sol))], "liq2"));
        s.add(d.egri(f1, Math.max(lo, v.a - v.p), Math.min(hi, v.a + v.p)), d.egri(f2, Math.max(lo, v.b - v.p), Math.min(hi, v.b + v.p), "ln thick"));
        nokta(f, s, d.P(v.a, 0)); nokta(f, s, d.P(v.b, v.p)); d.iz(v.b, v.p);
        s.add(et(f, d.X(v.a), d.Y(0) + 12, String(v.a)), et(f, d.X(v.b), d.Y(0) + 12, String(v.b)), et(f, d.X(0) - 7, d.Y(v.p), String(v.p), { a: "end" }));
        return s;
      } }),
    // --- yansıyan ışın ---
    K({ a: { values: [2, 3] }, p: { min: 2, max: 8 }, w: { min: 2, max: 9 }, q: "p + w", h1: "a * p", h2: "a * w", x: "p", d1: "q / 2", d2: "w", d3: "a * p", d4: "p * q / w" }, ["p != w"],
      T("Bir ışın A(0, {h1}) noktasından çıkıp x ekseninde P noktasından yansıyor ve B({q}, {h2}) noktasından geçiyor. Gelme ve yansıma açıları eşit olduğundan ışının yolu bir mutlak değer fonksiyonunun grafiğidir (şekil). P noktasının apsisi kaçtır?",
        "A ray leaves A(0, {h1}), reflects at point P on the x-axis and passes through B({q}, {h2}). Because the angles of incidence and reflection are equal, its path is the graph of an absolute value function (figure). What is the x-coordinate of P?",
        "Ein Strahl geht von A(0, {h1}) aus, wird in P auf der x-Achse gespiegelt und läuft durch B({q}, {h2}). Weil Einfalls- und Ausfallswinkel gleich sind, ist der Weg der Graph einer Betragsfunktion (Abbildung). Welche x-Koordinate hat P?"),
      L3(["Yol y = k|x − p| biçimindedir: k · p = {h1} ve k · ({q} − p) = {h2}.", "p / ({q} − p) = {h1} / {h2}, buradan p = {x}."], ["The path is y = k|x − p| with k · p = {h1} and k · ({q} − p) = {h2}.", "p / ({q} − p) = {h1} / {h2}, so p = {x}."], ["Der Weg ist y = k|x − p| mit k · p = {h1} und k · ({q} − p) = {h2}.", "p / ({q} − p) = {h1} / {h2}, also p = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 214), top = Math.max(v.h1, v.h2) * 1.18, d = duzlem(f, s, 0, v.q + 1, 0, top, { h: 160, x0: 48, w: 220 });
        const A = d.P(0, v.h1), P = d.P(v.p, 0), B = d.P(v.q, v.h2);
        d.iz(v.q, v.h2);
        s.add(f.line(A[0], A[1], P[0], P[1], "plot"), f.line(P[0], P[1], B[0], B[1], "plot"), f.line(P[0], P[1], P[0], P[1] - 46, "dash"));
        nokta(f, s, A); nokta(f, s, P); nokta(f, s, B);
        s.add(et(f, A[0] + 12, A[1] - 6, "A", { a: "start" }), et(f, B[0] + 8, B[1] - 8, "B"), et(f, P[0], P[1] + 13, "P"), et(f, d.X(v.q), d.Y(0) + 12, String(v.q)), et(f, d.X(0) - 7, d.Y(v.h1), String(v.h1), { a: "end" }));
        if (v.h2 !== v.h1) s.add(et(f, d.X(0) - 7, d.Y(v.h2), String(v.h2), { a: "end" }));
        return s;
      } }),
    // --- uzaklıklar toplamının en küçük değeri ---
    K({ a: { min: 1, max: 4 }, g1: { min: 1, max: 5 }, g2: { min: 1, max: 6 }, g3: { min: 1, max: 5 }, b: "a + g1", c: "b + g2", e: "c + g3", x: "e + c - a - b", d1: "e - a", d2: "c - b", d3: "2 * (e - a)", d4: "e - a + 2 * (c - b)" }, [],
      T("Düz bir yolun {a}., {b}., {c}. ve {e}. kilometrelerinde dört çiftlik vardır (şekil). x. kilometreye kurulacak depodan her çiftliğe ayrı bir boru döşenecektir; toplam boru uzunluğu |x − {a}| + |x − {b}| + |x − {c}| + |x − {e}| km olur. Bu toplam en az kaç km'dir?",
        "Four farms lie at km {a}, {b}, {c} and {e} of a straight road (figure). A separate pipe runs from a depot at km x to each farm, so the total length is |x − {a}| + |x − {b}| + |x − {c}| + |x − {e}| km. What is the smallest possible total in km?",
        "An einer geraden Straße liegen vier Höfe bei km {a}, {b}, {c} und {e} (Abbildung). Von einem Depot bei km x führt je eine Leitung zu jedem Hof, zusammen |x − {a}| + |x − {b}| + |x − {c}| + |x − {e}| km. Wie groß ist diese Summe mindestens?"),
      L3(["x, {b} ile {c} arasındayken toplam en küçüktür.", "Toplam ({e} − {a}) + ({c} − {b}) = {=e-a} + {=c-b} = {x} km."], ["The total is smallest when x lies between {b} and {c}.", "Total ({e} − {a}) + ({c} − {b}) = {=e-a} + {=c-b} = {x} km."], ["Die Summe ist minimal, wenn x zwischen {b} und {c} liegt.", "Summe ({e} − {a}) + ({c} − {b}) = {=e-a} + {=c-b} = {x} km."]),
      { unit: "km", figure: (v, f) => {
        const s = f.svg(320, 100), X = (t) => 24 + (t / (v.e + 1)) * 270;
        s.add(f.arrow(12, 60, 312, 60, "ln", 7));
        for (let t = 0; t <= v.e; t++) s.add(f.line(X(t), 57, X(t), 63, "thin"));
        s.add(f.text(X(0), 76, "0", { size: 11 }));
        [v.a, v.b, v.c, v.e].forEach((t, i) => { const x = X(t); s.add(f.poly([[x - 7, 46], [x + 7, 46], [x + 7, 55], [x - 7, 55]], "liq2"), f.poly([[x - 9, 46], [x, 36], [x + 9, 46]], "liq3"), f.polyline([[x - 7, 55], [x - 7, 46], [x - 9, 46], [x, 36], [x + 9, 46], [x + 7, 46], [x + 7, 55]], "thin"), f.text(x, 76, String(t), { size: 11, cls: "b" })); });
        s.add(f.text(310, 90, "km", { size: 11, a: "end" }));
        return s;
      } }),
    // --- V ile eğik doğrunun kesişimleri ---
    K({ h: { min: 4, max: 16 }, n: { min: 1, max: 12 }, x1: "2 * (h + n)", x2: "2 * (h - n) / 3", x: "x1 + x2", d1: "x1", d2: "x2", d3: "x1 - x2", d4: "2 * h" }, ["n <= h - 3", "(h - n) % 3 == 0"],
      T("Şekilde f(x) = |x − {h}| ve g(x) = x/2 + {n} fonksiyonlarının grafikleri verilmiştir. Grafiklerin kesiştiği iki noktanın apsisleri toplamı kaçtır?",
        "The figure shows the graphs of f(x) = |x − {h}| and g(x) = x/2 + {n}. What is the sum of the x-coordinates of their two intersection points?",
        "Die Abbildung zeigt die Graphen von f(x) = |x − {h}| und g(x) = x/2 + {n}. Wie groß ist die Summe der x-Koordinaten der beiden Schnittpunkte?"),
      L3(["x ≥ {h} için x − {h} = x/2 + {n}: x = {x1}.", "x &lt; {h} için {h} − x = x/2 + {n}: x = {x2}.", "Toplam {x1} + {x2} = {x}."], ["For x ≥ {h}: x − {h} = x/2 + {n}, so x = {x1}.", "For x &lt; {h}: {h} − x = x/2 + {n}, so x = {x2}.", "Sum {x1} + {x2} = {x}."], ["Für x ≥ {h}: x − {h} = x/2 + {n}, also x = {x1}.", "Für x &lt; {h}: {h} − x = x/2 + {n}, also x = {x2}.", "Summe {x1} + {x2} = {x}."]),
      { figure: (v, f) => {
        const hi = 2 * (v.h + v.n) * 1.1, ym = Math.max(v.h, v.h + 2 * v.n) * 1.15, s = f.svg(320, 214), d = duzlem(f, s, 0, hi, 0, ym, { h: 160, x0: 48, w: 220 });
        s.add(d.egri((x) => Math.abs(x - v.h), 0, Math.min(hi, v.h + ym)), d.egri((x) => x / 2 + v.n, 0, hi * 0.98, "ln thick"));
        nokta(f, s, d.P(v.h, 0)); nokta(f, s, d.P(0, v.h)); nokta(f, s, d.P(0, v.n));
        s.add(et(f, d.X(v.h), d.Y(0) + 12, String(v.h)), et(f, d.X(0) - 7, d.Y(v.n), String(v.n), { a: "end" }), et(f, d.X(0) - 7, d.Y(v.h), String(v.h), { a: "end" }), et(f, d.X(hi * 0.98) + 8, d.Y(hi * 0.49 + v.n), "g"), et(f, d.X(Math.min(hi, v.h + ym)) - 10, d.Y(Math.abs(Math.min(hi, v.h + ym) - v.h)) - 4, "f"));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-mutlak-fonksiyon-iki", topic: "mat-mutlak", level: 2, ...MF[0], scenarios: [{}, ...MF.slice(1)] });
})();
