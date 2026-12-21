// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar, Algoritma ve bilişim, Geometrik şekiller): şekil örüntüleri, saat
// kadranında açı, orta taban teoremi ve konum-zaman grafiği (şekilli) (#251). Kalıplar TYT'de ve Maarif 9. sınıfta
// (_mufredat-matematik.js: 9) çıkar. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-sekil-problem.js
// örüntüyü adım adım kurup çöp/nokta/karo sayarak, ibre açılarını dakikadan bularak, üçgeni koordinatla kurup orta
// noktalar arası uzaklıkları ölçerek ve hareketi saat saat izleyerek yeniden hesaplar.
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
  // örüntü: 1, 2, 3. adımlar yan yana; ciz(s, x0, yTaban, n) her adımı çizer ve genişliğini döndürür
  const oruntu = (f, ciz) => {
    const s = f.svg(340, 130);
    let x = 14;
    for (let n = 1; n <= 3; n++) { const w0 = ciz({ add() {} }, 0, 0, n), w = Math.max(w0, 62); ciz(s, x + (w - w0) / 2, 92, n); s.add(f.text(x + w / 2, 114, ADIM(f, n), { size: 11, cls: "mut" })); x += w + 26; }
    s.add(f.text(x - 4, 80, "…", { size: 16 }));
    return s;
  };
  const U = 22;
  const kibritKare = (s, f, x0, y0, n) => { for (let i = 0; i <= n; i++) s.add(f.line(x0 + i * U, y0, x0 + i * U, y0 - U, "ln thick")); for (let i = 0; i < n; i++) s.add(f.line(x0 + i * U, y0, x0 + (i + 1) * U, y0, "ln thick"), f.line(x0 + i * U, y0 - U, x0 + (i + 1) * U, y0 - U, "ln thick")); return n * U; };
  const kibritUcgen = (s, f, x0, y0, n) => {
    const h = U * 0.87, m = n;
    for (let i = 0; i < m; i++) {
      const k = Math.floor(i / 2);
      const p = i % 2 === 0 ? [[x0 + k * U, y0], [x0 + (k + 1) * U, y0], [x0 + (k + 0.5) * U, y0 - h]] : [[x0 + (k + 0.5) * U, y0 - h], [x0 + (k + 1.5) * U, y0 - h], [x0 + (k + 1) * U, y0]];
      s.add(f.poly(p, "ln thick"));
    }
    return ((n + 1) / 2) * U;
  };
  const noktaKare = (s, f, x0, y0, n) => { const g = 14; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s.add(f.dot(x0 + 4 + i * g, y0 - 4 - j * g, 3.2)); return (n - 1) * g + 8; };
  const karoCerceve = (s, f, x0, y0, n) => { const g = 11, m = n + 2; for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const ic = i > 0 && j > 0 && i < m - 1 && j < m - 1; s.add(f.rect(x0 + i * g, y0 - (j + 1) * g, g, g, ic ? "obj" : "liq2"), f.rect(x0 + i * g, y0 - (j + 1) * g, g, g, "thin")); } return m * g; };
  const merdiven = (s, f, x0, y0, n) => { const g = 15; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) s.add(f.rect(x0 + i * g, y0 - (j + 1) * g, g, g, "liq"), f.rect(x0 + i * g, y0 - (j + 1) * g, g, g, "thin")); return n * g; };

  // saat kadranı: akrep ve yelkovan; o.soru: "kucuk" | "buyuk" açının ortasına "?", o.eski: akrebin h:00 konumu kesikli,
  // o.dakika: 60 dakika çentiği, o.alti: 6 rakamını halkayla vurgula
  const saat = (f, h, m, o = {}) => {
    const s = f.svg(240, 220), cx = 120, cy = 110, R = 88, P = (a, L) => [cx + L * Math.sin((a * Math.PI) / 180), cy - L * Math.cos((a * Math.PI) / 180)];
    s.add(f.circle(cx, cy, R, "obj"));
    const n = o.dakika ? 60 : 12;
    for (let i = 0; i < n; i++) { const big = i % (n / 12) === 0, a = P((360 * i) / n, R), b = P((360 * i) / n, big ? R - 9 : R - 4); s.add(f.line(a[0], a[1], b[0], b[1], big ? "ln" : "thin")); }
    for (let i = 1; i <= 12; i++) { const q = P(30 * i, R - 20); s.add(f.text(q[0], q[1] + 4, String(i), { size: 12 })); }
    if (o.alti) { const q = P(180, R - 20); s.add(f.circle(q[0], q[1], 10, "acc")); }
    const H = (30 * h + m / 2) % 360, M = (6 * m) % 360;
    if (o.eski) { const q = P(30 * h, R * 0.45); s.add(f.dashed(cx, cy, q[0], q[1])); }
    const qh = P(H, R * 0.45), qm = P(M, R * 0.64);
    s.add(f.line(cx, cy, qh[0], qh[1], "ln thick"), f.line(cx, cy, qm[0], qm[1], "acc"), f.dot(cx, cy, 4));
    if (o.soru) {
      const d = (M - H + 360) % 360; let mid = d <= 180 ? H + d / 2 : H - (360 - d) / 2;
      if (o.soru === "buyuk") mid += 180;
      const q = P(mid, R * 0.38); s.add(f.text(q[0], q[1] + 4, "?", { size: 14, cls: "b", halo: true }));
    }
    return s;
  };

  // üçgen ABC, D ve E orta noktalar
  const UC = { A: [1.8, 3.4], B: [0, 0], C: [5, 0], D: [0.9, 1.7], E: [3.4, 1.7] };
  const ortaTaban = (f, o) => f.geoSahne({ noktalar: UC, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], ["D", "E"]], dolgu: o.dolgu, esit: [{ s: ["A", "D"], n: 1 }, { s: ["D", "B"], n: 1 }, { s: ["A", "E"], n: 2 }, { s: ["E", "C"], n: 2 }], etiket: o.etiket, yazi: o.yazi, w: 300, h: 220 });

  // konum-zaman grafiği: noktalar [t, s]; eksende şematik konumlar (ölçekli değil), değerler yazılı
  const konum = (f, pts, o = {}) => {
    const s = f.svg(330, 220), x0 = 50, y0 = 178, W = 250, H = 140;
    const smax = Math.max(...pts.map((p) => p[1]));
    const X = (i) => x0 + W * [0, 0.34, 0.6, 0.94][i], Y = (v) => y0 - (v / smax) * H * 0.88;
    s.add(f.arrow(x0, y0, x0, y0 - H - 12), f.arrow(x0, y0, x0 + W + 14, y0));
    s.add(f.text(x0 + 4, y0 - H - 16, t3(f, "Uzaklık (km)", "Distance (km)", "Entfernung (km)"), { a: "start", size: 11 }), f.text(x0 + W + 10, y0 + 28, t3(f, "Zaman (sa)", "Time (h)", "Zeit (h)"), { a: "end", size: 11 }));
    const yaz = new Set();
    pts.forEach((p, i) => {
      if (i === 0) return;
      s.add(f.dashed(X(i), Y(p[1]), X(i), y0), f.text(X(i), y0 + 14, f.n(p[0]), { size: 11 }));
      if (p[1] > 0 && !yaz.has(p[1])) { yaz.add(p[1]); s.add(f.dashed(x0, Y(p[1]), X(i), Y(p[1])), f.text(x0 - 6, Y(p[1]) + 4, f.n(p[1]), { a: "end", size: 11 })); }
    });
    s.add(f.polyline(pts.map((p, i) => [X(i), Y(p[1])]), "plot"));
    if (o.vurgu != null) { const i = o.vurgu; s.add(f.line(X(i), Y(pts[i][1]), X(i + 1), Y(pts[i + 1][1]), "ln thick")); }
    if (o.soru != null) { const i = o.soru; s.add(f.text((X(i) + X(i + 1)) / 2 + 12, (Y(pts[i][1]) + Y(pts[i + 1][1])) / 2 + 14, "?", { size: 14, cls: "b", halo: true })); }
    if (o.yatay != null) { const yy = Y(o.yatay), xx = x0 + ((X(1) - x0) * o.yatay) / pts[1][1]; s.add(f.line(x0, yy, xx, yy, "acc"), f.dot(xx, yy, 4), f.text(x0 - 6, yy + 4, f.n(o.yatay), { a: "end", size: 11 })); }
    return s;
  };

  const SEKIL = {
    "mat-9-sekil-oruntu": [
      (v, f) => oruntu(f, (s, x, y, n) => kibritKare(s, f, x, y, n)),
      (v, f) => oruntu(f, (s, x, y, n) => kibritUcgen(s, f, x, y, n)),
      (v, f) => oruntu(f, (s, x, y, n) => noktaKare(s, f, x, y, n)),
      (v, f) => oruntu(f, (s, x, y, n) => karoCerceve(s, f, x, y, n)),
      (v, f) => oruntu(f, (s, x, y, n) => merdiven(s, f, x, y, n)),
    ],
    "mat-9-saat-acisi": [
      (v, f) => saat(f, v.h, v.m, { soru: "kucuk", dakika: true }),
      (v, f) => saat(f, v.h, v.m, { eski: true, dakika: true }),
      (v, f) => saat(f, v.h, v.m, { soru: "buyuk" }),
      (v, f) => saat(f, v.h, 0, {}),
      (v, f) => saat(f, v.h, v.m, { alti: true, dakika: true }),
    ],
    "mat-9-orta-taban": [
      (v, f) => ortaTaban(f, { etiket: [{ s: ["B", "C"], et: f.n(2 * v.u) }, { s: ["D", "E"], et: "?" }] }),
      (v, f) => ortaTaban(f, { dolgu: [{ p: ["A", "D", "E"], cls: "liq" }], etiket: [{ s: ["B", "C"], et: f.n(2 * v.r) }] }),
      (v, f) => ortaTaban(f, { dolgu: [{ p: ["D", "B", "C", "E"], cls: "liq2" }], etiket: [{ s: ["A", "D"], et: f.n(v.p) }, { s: ["A", "E"], et: f.n(v.q) }, { s: ["D", "E"], et: f.n(v.r) }] }),
      (v, f) => ortaTaban(f, { dolgu: [{ p: ["A", "D", "E"], cls: "liq" }, { p: ["D", "B", "C", "E"], cls: "liq2" }], yazi: [{ p: [2.4, 0.8], et: "?" }] }),
      (v, f) => f.geoSahne({
        noktalar: { A: [0.6, 3.4], B: [0, 0], C: [5.2, 0.4], D: [4.4, 3.8], K: [0.3, 1.7], L: [2.6, 0.2], M: [4.8, 2.1], N: [2.5, 3.6] },
        kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["K", "L"], ["L", "M"], ["M", "N"], ["N", "K"], { s: ["A", "C"], kesik: true }, { s: ["B", "D"], kesik: true }],
        dolgu: [{ p: ["K", "L", "M", "N"], cls: "liq" }],
        konum: { K: [-12, 0], L: [0, 12], M: [12, 0], N: [0, -12] },
        w: 300, h: 230,
      }),
    ],
    "mat-9-konum-zaman": [
      (v, f) => konum(f, [[0, 0], [v.t1, v.s1], [v.t2, v.s1], [v.t3, v.s3]], { soru: 0 }),
      (v, f) => konum(f, [[0, 0], [v.t1, v.s1], [v.t2, v.s1], [v.t3, v.s3]], { vurgu: 1 }),
      (v, f) => konum(f, [[0, 0], [v.t1, v.s1], [v.t2, v.s1], [v.t3, v.s3]], { soru: 2, vurgu: 2 }),
      (v, f) => konum(f, [[0, 0], [v.t1, v.s1], [v.t2, v.s1], [v.t3, 0]], {}),
      (v, f) => konum(f, [[0, 0], [v.t1, v.s1], [v.t2, v.s1], [v.t3, v.s3]], { yatay: v.sx }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Şekil örüntüleri ----------
  add({
    id: "mat-9-sekil-oruntu", topic: "mat-problemler", level: 1,
    ...K({ k: { min: 6, max: 40 }, x: "3 * k + 1", d1: "4 * k", d2: "3 * k", d3: "3 * k + 2", d4: "4 * k + 1" }, [],
      T("Şekilde kibrit çöpleriyle yan yana kareler dizilerek bir örüntü oluşturulmuştur; her adımda sağa bir kare eklenir. {k}. adımda kaç kibrit çöpü kullanılır?",
        "In the figure, squares are made side by side from matchsticks; at each step one square is added on the right. How many matchsticks are used in step {k}?",
        "In der Abbildung werden aus Streichhölzern Quadrate nebeneinander gelegt; in jedem Schritt kommt rechts ein Quadrat hinzu. Wie viele Streichhölzer braucht man in Schritt {k}?"),
      S(["1. adımda 4 çöp vardır; sonraki her kare 3 çöp ekler.", "{k}. adım: 4 + 3 · ({k} − 1) = 3 · {k} + 1 = {x}."],
        ["Step 1 uses 4 sticks; each further square adds 3 sticks.", "Step {k}: 4 + 3 · ({k} − 1) = 3 · {k} + 1 = {x}."],
        ["Schritt 1 braucht 4 Hölzer; jedes weitere Quadrat fügt 3 hinzu.", "Schritt {k}: 4 + 3 · ({k} − 1) = 3 · {k} + 1 = {x}."])),
    // Kurgular: kare sırası, üçgen sırası (tersten), kare nokta dizisi farkı, karo çerçevesi, merdiven
    scenarios: [
      {},
      K({ n: { min: 6, max: 40 }, cs: "2 * n + 1", x: "n", d1: "n + 1", d2: "n - 1", d3: "2 * n", d4: "n + 2" }, [],
        T("Şekilde kibrit çöpleriyle bir sıra üçgen yapılmıştır; her adımda sıraya bir üçgen eklenir. Bu yolla {cs} kibrit çöpü kullanıldığında sırada kaç üçgen olur?",
          "In the figure, a row of triangles is made from matchsticks; at each step one triangle is added to the row. If {cs} matchsticks are used this way, how many triangles are in the row?",
          "In der Abbildung wird eine Reihe von Dreiecken aus Streichhölzern gelegt; in jedem Schritt kommt ein Dreieck hinzu. Wie viele Dreiecke hat die Reihe, wenn so {cs} Streichhölzer verwendet werden?"),
        S(["İlk üçgen 3 çöp, sonraki her üçgen 2 çöp ister: n üçgen için 2n + 1 çöp.", "2n + 1 = {cs} ⇒ n = {x}."],
          ["The first triangle needs 3 sticks, each further one 2: n triangles need 2n + 1 sticks.", "2n + 1 = {cs} ⇒ n = {x}."],
          ["Das erste Dreieck braucht 3 Hölzer, jedes weitere 2: n Dreiecke brauchen 2n + 1 Hölzer.", "2n + 1 = {cs} ⇒ n = {x}."])),
      K({ k: { min: 5, max: 30 }, x: "2 * k + 1", d1: "k + 1", d2: "2 * k", d3: "(k + 1) * (k + 1)", d4: "2 * k + 2" }, [],
        T("Şekildeki noktalar her adımda kare biçiminde dizilmiştir; n. adımda n × n nokta vardır. {=k+1}. adımda {k}. adımdakinden kaç nokta fazladır?",
          "The dots in the figure form a square at every step; step n has n × n dots. How many more dots does step {=k+1} have than step {k}?",
          "Die Punkte bilden in jedem Schritt ein Quadrat; Schritt n hat n × n Punkte. Wie viele Punkte hat Schritt {=k+1} mehr als Schritt {k}?"),
        S(["{=k+1}² − {k}² = {=(k+1)*(k+1)} − {=k*k}.", "Fark = 2 · {k} + 1 = {x}."],
          ["{=k+1}² − {k}² = {=(k+1)*(k+1)} − {=k*k}.", "Difference = 2 · {k} + 1 = {x}."],
          ["{=k+1}² − {k}² = {=(k+1)*(k+1)} − {=k*k}.", "Differenz = 2 · {k} + 1 = {x}."])),
      K({ k: { min: 4, max: 30 }, x: "4 * k + 4", d1: "4 * k", d2: "(k + 2) * (k + 2)", d3: "k * k", d4: "4 * k + 8" }, [],
        T("Şekildeki örüntüde n. adımda n × n beyaz karonun çevresi bir sıra renkli karoyla çevrilir. {k}. adımda kaç renkli karo kullanılır?",
          "In the pattern, at step n a block of n × n white tiles is surrounded by one row of coloured tiles. How many coloured tiles are used at step {k}?",
          "Im Muster wird in Schritt n ein Block aus n × n weißen Fliesen von einer Reihe farbiger Fliesen umrandet. Wie viele farbige Fliesen braucht man in Schritt {k}?"),
        S(["Bütün kare (n + 2) × (n + 2), beyaz kısım n × n.", "(n + 2)² − n² = 4n + 4.", "n = {k}: 4 · {k} + 4 = {x}."],
          ["The whole square is (n + 2) × (n + 2), the white part n × n.", "(n + 2)² − n² = 4n + 4.", "n = {k}: 4 · {k} + 4 = {x}."],
          ["Das ganze Quadrat ist (n + 2) × (n + 2), der weiße Teil n × n.", "(n + 2)² − n² = 4n + 4.", "n = {k}: 4 · {k} + 4 = {x}."])),
      K({ k: { min: 5, max: 25 }, x: "k * (k + 1) / 2", d1: "k * k", d2: "k * (k - 1) / 2", d3: "k * (k + 1)", d4: "(k + 1) * (k + 2) / 2" }, [],
        T("Şekildeki merdiven örüntüsünde n. adımda yükseklikleri 1, 2, ..., n kare olan sütunlar yan yana durur. {k}. adımda toplam kaç kare vardır?",
          "In the staircase pattern, step n has columns of heights 1, 2, ..., n squares side by side. How many squares are there in total at step {k}?",
          "Im Treppenmuster stehen in Schritt n Säulen der Höhen 1, 2, ..., n Quadrate nebeneinander. Wie viele Quadrate gibt es insgesamt in Schritt {k}?"),
        S(["Kare sayısı 1 + 2 + ... + {k}.", "{k} · {=k+1} / 2 = {x}."],
          ["Number of squares: 1 + 2 + ... + {k}.", "{k} · {=k+1} / 2 = {x}."],
          ["Anzahl der Quadrate: 1 + 2 + ... + {k}.", "{k} · {=k+1} / 2 = {x}."])),
    ],
  });

  // ---------- 2) Saat kadranında açı ----------
  const KUC = "min(abs(30 * h - 5.5 * m), 360 - abs(30 * h - 5.5 * m))";
  add({
    id: "mat-9-saat-acisi", topic: "mat-geometri", level: 2,
    ...K({ h: { min: 1, max: 11 }, j: { min: 5, max: 29 }, m: "2 * j", x: KUC, d1: "360 - x", d2: "min(abs(30 * h - 6 * m), 360 - abs(30 * h - 6 * m))", d3: "30 * h + m / 2", d4: "6 * m" },
      ["x >= 30"],
      T("Şekilde saat {h}.{m} gösterilmektedir. Bu anda akrep ile yelkovan arasındaki küçük açı kaç derecedir?",
        "The clock shows {h}:{m}. What is the smaller angle between the hour hand and the minute hand, in degrees?",
        "Die Uhr zeigt {h}:{m}. Wie groß ist der kleinere Winkel zwischen Stunden- und Minutenzeiger in Grad?"),
      S(["Akrep 12'den itibaren saatte 30°, dakikada 0,5° döner: 30 · {h} + {m} · 0,5 = {=30*h+m/2}°.", "Yelkovan dakikada 6° döner: {m} · 6 = {=6*m}°.", "Fark {=abs(30*h-5.5*m)}°; küçük açı {x}°."],
        ["From 12 the hour hand turns 30° per hour and 0.5° per minute: 30 · {h} + {m} · 0.5 = {=30*h+m/2}°.", "The minute hand turns 6° per minute: {m} · 6 = {=6*m}°.", "Difference {=abs(30*h-5.5*m)}°; smaller angle {x}°."],
        ["Ab 12 dreht sich der Stundenzeiger 30° pro Stunde und 0,5° pro Minute: 30 · {h} + {m} · 0,5 = {=30*h+m/2}°.", "Der Minutenzeiger dreht sich 6° pro Minute: {m} · 6 = {=6*m}°.", "Differenz {=abs(30*h-5.5*m)}°; kleinerer Winkel {x}°."]), { unit: "°" }),
    // Kurgular: küçük açı, akrebin dönüşü, büyük açı, tam saatte açı, akrep ile 6 rakamı arası
    scenarios: [
      {},
      K({ h: { min: 1, max: 11 }, j: { min: 5, max: 29 }, m: "2 * j", x: "m / 2", d1: "6 * m", d2: "m", d3: "m / 2 + 30", d4: "30 * h + m / 2" }, [],
        T("Saat {h}.00 iken saat {h}.{m} oluncaya kadar akrep kaç derece döner? (Şekilde akrebin ilk konumu kesikli çizgiyle gösterilmiştir.)",
          "From {h}:00 until {h}:{m}, through how many degrees does the hour hand turn? (The figure shows its first position dashed.)",
          "Um wie viel Grad dreht sich der Stundenzeiger von {h}:00 bis {h}:{m}? (Die Abbildung zeigt seine erste Lage gestrichelt.)"),
        S(["Akrep 12 saatte 360° döner: saatte 30°, dakikada 0,5°.", "{m} dakika: {m} · 0,5 = {x}°."],
          ["The hour hand turns 360° in 12 hours: 30° per hour, 0.5° per minute.", "{m} minutes: {m} · 0.5 = {x}°."],
          ["Der Stundenzeiger dreht sich in 12 Stunden um 360°: 30° pro Stunde, 0,5° pro Minute.", "{m} Minuten: {m} · 0,5 = {x}°."]), { unit: "°" }),
      K({ h: { min: 1, max: 11 }, j: { min: 5, max: 29 }, m: "2 * j", x: "360 - " + KUC, d1: KUC, d2: "6 * m", d3: "30 * h + m / 2", d4: "180 + " + KUC }, [KUC + " >= 30"],
        T("Şekilde saat {h}.{m} gösterilmektedir. Akrep ile yelkovan arasındaki büyük açı (şekilde soru işaretli olan) kaç derecedir?",
          "The clock shows {h}:{m}. What is the larger angle between the hands (marked with a question mark), in degrees?",
          "Die Uhr zeigt {h}:{m}. Wie groß ist der größere Winkel zwischen den Zeigern (mit Fragezeichen markiert) in Grad?"),
        S(["Akrep: {=30*h+m/2}°, yelkovan: {=6*m}° (12'den saat yönünde).", "Küçük açı {=360-x}°.", "Büyük açı 360° − {=360-x}° = {x}°."],
          ["Hour hand: {=30*h+m/2}°, minute hand: {=6*m}° (clockwise from 12).", "Smaller angle {=360-x}°.", "Larger angle 360° − {=360-x}° = {x}°."],
          ["Stundenzeiger: {=30*h+m/2}°, Minutenzeiger: {=6*m}° (im Uhrzeigersinn ab 12).", "Kleinerer Winkel {=360-x}°.", "Größerer Winkel 360° − {=360-x}° = {x}°."]), { unit: "°" }),
      K({ h: { min: 7, max: 11 }, x: "360 - 30 * h", d1: "30 * h", d2: "x + 15", d3: "6 * h", d4: "x / 2" }, [],
        T("Şekildeki saat tam {h}.00'ı gösteriyor. Akrep ile yelkovan arasındaki küçük açı kaç derecedir?",
          "The clock shows exactly {h}:00. What is the smaller angle between the hands, in degrees?",
          "Die Uhr zeigt genau {h}:00. Wie groß ist der kleinere Winkel zwischen den Zeigern in Grad?"),
        S(["Yelkovan 12'de, akrep {h} rakamında: aradaki açı 30 · {h} = {=30*h}°.", "Bu 180°'den büyük, küçük açı 360° − {=30*h}° = {x}°."],
          ["The minute hand is on 12, the hour hand on {h}: the angle is 30 · {h} = {=30*h}°.", "That is more than 180°, so the smaller angle is 360° − {=30*h}° = {x}°."],
          ["Der Minutenzeiger steht auf 12, der Stundenzeiger auf {h}: Winkel 30 · {h} = {=30*h}°.", "Das ist mehr als 180°, der kleinere Winkel ist 360° − {=30*h}° = {x}°."]), { unit: "°" }),
      K({ h: { min: 1, max: 11 }, j: { min: 5, max: 29 }, m: "2 * j", x: "abs(30 * h + m / 2 - 180)", d1: "abs(6 * m - 180)", d2: "360 - x", d3: "abs(30 * h - 180)", d4: "30 * h + m / 2" }, ["x >= 20"],
        T("Şekilde saat {h}.{m} gösterilmektedir. Akrep ile kadrandaki 6 rakamının yönü arasındaki küçük açı kaç derecedir?",
          "The clock shows {h}:{m}. What is the smaller angle between the hour hand and the direction of the number 6 on the dial, in degrees?",
          "Die Uhr zeigt {h}:{m}. Wie groß ist der kleinere Winkel zwischen dem Stundenzeiger und der Richtung der Zahl 6 in Grad?"),
        S(["6 rakamı 12'den 180° uzaktadır.", "Akrep: 30 · {h} + {m} · 0,5 = {=30*h+m/2}°.", "|{=30*h+m/2} − 180| = {x}°."],
          ["The number 6 is 180° from 12.", "Hour hand: 30 · {h} + {m} · 0.5 = {=30*h+m/2}°.", "|{=30*h+m/2} − 180| = {x}°."],
          ["Die Zahl 6 liegt 180° von der 12 entfernt.", "Stundenzeiger: 30 · {h} + {m} · 0,5 = {=30*h+m/2}°.", "|{=30*h+m/2} − 180| = {x}°."]), { unit: "°" }),
    ],
  });

  // ---------- 3) Orta taban ----------
  add({
    id: "mat-9-orta-taban", topic: "mat-geometri", level: 1,
    ...K({ u: { min: 3, max: 15 }, x: "u", d1: "2 * u", d2: "4 * u", d3: "u + 2", d4: "u - 1" }, [],
      T("Şekildeki ABC üçgeninde D noktası [AB]'nin, E noktası [AC]'nin orta noktasıdır. |BC| = {=2*u} cm ise |DE| kaç cm'dir?",
        "In triangle ABC, D is the midpoint of [AB] and E is the midpoint of [AC]. If |BC| = {=2*u} cm, what is |DE| in cm?",
        "Im Dreieck ABC ist D der Mittelpunkt von [AB] und E der Mittelpunkt von [AC]. Wie lang ist |DE| in cm, wenn |BC| = {=2*u} cm ist?"),
      S(["Orta taban teoremi: [DE] ∥ [BC] ve |DE| = |BC| / 2.", "|DE| = {=2*u} / 2 = {x} cm."],
        ["Midsegment theorem: [DE] ∥ [BC] and |DE| = |BC| / 2.", "|DE| = {=2*u} / 2 = {x} cm."],
        ["Mittelparallelensatz: [DE] ∥ [BC] und |DE| = |BC| / 2.", "|DE| = {=2*u} / 2 = {x} cm."])),
    // Kurgular: orta taban uzunluğu, küçük üçgenin çevresi, yamuğun çevresi, yamuğun alanı, kenar ortaları dörtgeni
    scenarios: [
      {},
      K({ p: { min: 3, max: 12 }, q: { min: 3, max: 12 }, r: { min: 3, max: 12 }, x: "p + q + r", d1: "2 * (p + q + r)", d2: "p + q + 2 * r", d3: "p + q", d4: "2 * r + p" },
        ["p + q > r", "p + r > q", "q + r > p"],
        T("Şekildeki ABC üçgeninde D ve E sırasıyla [AB] ve [AC]'nin orta noktalarıdır. |AB| = {=2*p} cm, |AC| = {=2*q} cm ve |BC| = {=2*r} cm ise taralı ADE üçgeninin çevresi kaç cm'dir?",
          "In triangle ABC, D and E are the midpoints of [AB] and [AC]. If |AB| = {=2*p} cm, |AC| = {=2*q} cm and |BC| = {=2*r} cm, what is the perimeter of the shaded triangle ADE in cm?",
          "Im Dreieck ABC sind D und E die Mittelpunkte von [AB] und [AC]. Mit |AB| = {=2*p} cm, |AC| = {=2*q} cm und |BC| = {=2*r} cm: Wie groß ist der Umfang des schraffierten Dreiecks ADE in cm?"),
        S(["|AD| = {p}, |AE| = {q}, |DE| = |BC| / 2 = {r}.", "Çevre = {p} + {q} + {r} = {x} cm."],
          ["|AD| = {p}, |AE| = {q}, |DE| = |BC| / 2 = {r}.", "Perimeter = {p} + {q} + {r} = {x} cm."],
          ["|AD| = {p}, |AE| = {q}, |DE| = |BC| / 2 = {r}.", "Umfang = {p} + {q} + {r} = {x} cm."])),
      K({ p: { min: 3, max: 12 }, q: { min: 3, max: 12 }, r: { min: 3, max: 12 }, x: "p + q + 3 * r", d1: "p + q + 2 * r", d2: "2 * (p + q + r)", d3: "p + q + r", d4: "2 * p + 2 * q + 3 * r" },
        ["p + q > r", "p + r > q", "q + r > p"],
        T("Bir üçgenin iki kenarının orta noktaları birleştirilip üstteki küçük üçgen kesilince şekildeki taralı DBCE parçası kalıyor. Küçük üçgende |AD| = {p} cm, |AE| = {q} cm ve |DE| = {r} cm ise kalan parçanın çevresi kaç cm'dir?",
          "The midpoints of two sides of a triangle are joined and the small top triangle is cut off, leaving the shaded piece DBCE. In the small triangle |AD| = {p} cm, |AE| = {q} cm and |DE| = {r} cm. What is the perimeter of the remaining piece in cm?",
          "Die Mittelpunkte zweier Dreiecksseiten werden verbunden und das kleine obere Dreieck abgeschnitten; übrig bleibt das schraffierte Stück DBCE. Im kleinen Dreieck ist |AD| = {p} cm, |AE| = {q} cm und |DE| = {r} cm. Wie groß ist der Umfang des Reststücks in cm?"),
        S(["D ve E orta noktalar: |DB| = |AD| = {p}, |EC| = |AE| = {q}; orta taban teoremiyle |BC| = 2 · |DE| = {=2*r}.", "Çevre = {p} + {q} + {=2*r} + {r} = {x} cm."],
          ["D and E are midpoints: |DB| = |AD| = {p}, |EC| = |AE| = {q}; by the midsegment theorem |BC| = 2 · |DE| = {=2*r}.", "Perimeter = {p} + {q} + {=2*r} + {r} = {x} cm."],
          ["D und E sind Mittelpunkte: |DB| = |AD| = {p}, |EC| = |AE| = {q}; nach dem Mittelparallelensatz |BC| = 2 · |DE| = {=2*r}.", "Umfang = {p} + {q} + {=2*r} + {r} = {x} cm."])),
      K({ k: { min: 3, max: 30 }, x: "3 * k", d1: "2 * k", d2: "k", d3: "4 * k", d4: "6 * k" }, [],
        T("Şekildeki ABC üçgeninde D ve E, [AB] ve [AC]'nin orta noktalarıdır. ABC üçgeninin alanı {=4*k} cm² ise DBCE yamuğunun alanı kaç cm²'dir?",
          "In triangle ABC, D and E are the midpoints of [AB] and [AC]. If the area of triangle ABC is {=4*k} cm², what is the area of the trapezoid DBCE in cm²?",
          "Im Dreieck ABC sind D und E die Mittelpunkte von [AB] und [AC]. Der Flächeninhalt von ABC ist {=4*k} cm². Wie groß ist der Flächeninhalt des Trapezes DBCE in cm²?"),
        S(["ADE ile ABC benzerdir, benzerlik oranı 1/2; alanlar oranı 1/4.", "A(ADE) = {=4*k} / 4 = {k} cm².", "A(DBCE) = {=4*k} − {k} = {x} cm²."],
          ["ADE and ABC are similar with ratio 1/2; the areas have ratio 1/4.", "A(ADE) = {=4*k} / 4 = {k} cm².", "A(DBCE) = {=4*k} − {k} = {x} cm²."],
          ["ADE und ABC sind ähnlich mit dem Verhältnis 1/2; die Flächen stehen im Verhältnis 1/4.", "A(ADE) = {=4*k} / 4 = {k} cm².", "A(DBCE) = {=4*k} − {k} = {x} cm²."])),
      K({ p1: { min: 6, max: 30 }, q1: { min: 6, max: 30 }, x: "p1 + q1", d1: "2 * (p1 + q1)", d2: "(p1 + q1) / 2", d3: "2 * p1 + q1", d4: "2 * p1" },
        ["(p1 + q1) % 2 == 0", "p1 != q1"],
        T("Şekildeki ABCD dörtgeninde K, L, M ve N kenarların orta noktalarıdır. Köşegenler |AC| = {p1} cm ve |BD| = {q1} cm ise KLMN dörtgeninin çevresi kaç cm'dir?",
          "In quadrilateral ABCD, K, L, M and N are the midpoints of the sides. If the diagonals are |AC| = {p1} cm and |BD| = {q1} cm, what is the perimeter of KLMN in cm?",
          "Im Viereck ABCD sind K, L, M und N die Seitenmittelpunkte. Die Diagonalen sind |AC| = {p1} cm und |BD| = {q1} cm. Wie groß ist der Umfang von KLMN in cm?"),
        S(["ABC'de [KL] orta tabandır: |KL| = |AC| / 2; ACD'de |MN| = |AC| / 2.", "Aynı biçimde |LM| = |NK| = |BD| / 2.", "Çevre = |AC| + |BD| = {p1} + {q1} = {x} cm."],
          ["In ABC, [KL] is a midsegment: |KL| = |AC| / 2; in ACD, |MN| = |AC| / 2.", "Likewise |LM| = |NK| = |BD| / 2.", "Perimeter = |AC| + |BD| = {p1} + {q1} = {x} cm."],
          ["In ABC ist [KL] eine Mittelparallele: |KL| = |AC| / 2; in ACD ist |MN| = |AC| / 2.", "Ebenso |LM| = |NK| = |BD| / 2.", "Umfang = |AC| + |BD| = {p1} + {q1} = {x} cm."])),
    ],
  });

  // ---------- 4) Konum-zaman grafiği ----------
  const KZ = { t1: { min: 1, max: 3 }, v1: { min: 10, max: 25 }, i: { min: 1, max: 3 }, r: "pick(i, 0.5, 1, 1.5)", dd: { min: 1, max: 3 }, v2: { min: 8, max: 30 }, s1: "v1 * t1", t2: "t1 + r", s3: "s1 + v2 * dd", t3: "t2 + dd" };
  const OKU = T("Şekildeki grafik bir bisikletlinin başlangıç noktasına uzaklığının zamana göre değişimini göstermektedir (eksenler ölçekli değildir). ",
    "The graph shows a cyclist's distance from the starting point over time (the axes are not to scale). ",
    "Der Graph zeigt die Entfernung eines Radfahrers vom Startpunkt im Lauf der Zeit (die Achsen sind nicht maßstäblich). ");
  const OK = (tr, en, de) => T(OKU.tr + tr, OKU.en + en, OKU.de + de);
  add({
    id: "mat-9-konum-zaman", topic: "mat-problemler", level: 1,
    ...K({ ...KZ, x: "v1", d1: "s1", d2: "v2", d3: "v1 + v2", d4: "s1 + t1" }, [],
      OK("Bisikletli ilk {t1} saatte saatte kaç km hızla gitmiştir?", "What was the cyclist's speed during the first {t1} hours, in km/h?", "Wie schnell fuhr der Radfahrer in den ersten {t1} Stunden, in km/h?"),
      S(["İlk bölümde {t1} saatte {s1} km gidilmiştir.", "Hız = {s1} / {t1} = {x} km/sa."],
        ["In the first part {s1} km were covered in {t1} hours.", "Speed = {s1} / {t1} = {x} km/h."],
        ["Im ersten Teil wurden in {t1} Stunden {s1} km zurückgelegt.", "Geschwindigkeit = {s1} / {t1} = {x} km/h."])),
    // Kurgular: ilk bölümde hız, mola süresi (dakika), son bölümde hız, gidiş-dönüş toplam yol, belli uzaklığa varış
    scenarios: [
      {},
      K({ ...KZ, x: "60 * r", d1: "60 * t1", d2: "60 * t2", d3: "60 * r + 30", d4: "100 * r" }, [],
        OK("Bisikletli yolda kaç dakika durmuştur?", "For how many minutes did the cyclist stop?", "Wie viele Minuten hielt der Radfahrer an?"),
        S(["Grafiğin yatay bölümünde uzaklık değişmez; bisikletli durmuştur.", "Süre: {t2} − {t1} = {r} saat = {x} dakika."],
          ["On the flat part of the graph the distance stays the same; the cyclist has stopped.", "Time: {t2} − {t1} = {r} h = {x} minutes."],
          ["Im waagerechten Teil ändert sich die Entfernung nicht; der Radfahrer steht.", "Dauer: {t2} − {t1} = {r} h = {x} Minuten."])),
      K({ ...KZ, dd: { min: 2, max: 3 }, x: "v2", d1: "v1", d2: "v1 + v2", d3: "v2 * dd", d4: "v2 + 5" }, [],
        OK("Moladan sonra bisikletli saatte kaç km hızla gitmiştir?", "After the stop, what was the cyclist's speed in km/h?", "Wie schnell fuhr der Radfahrer nach der Pause, in km/h?"),
        S(["Moladan sonra {dd} saatte {s1} km'den {s3} km'ye çıkılmıştır.", "Hız = ({s3} − {s1}) / {dd} = {x} km/sa."],
          ["After the stop the distance grew from {s1} km to {s3} km in {dd} hours.", "Speed = ({s3} − {s1}) / {dd} = {x} km/h."],
          ["Nach der Pause stieg die Entfernung in {dd} Stunden von {s1} km auf {s3} km.", "Geschwindigkeit = ({s3} − {s1}) / {dd} = {x} km/h."])),
      K({ ...KZ, x: "2 * s1", d1: "s1", d2: "3 * s1", d3: "s1 + v1", d4: "v1 * t3" }, [],
        OK("Bisikletli bir süre durduktan sonra başlangıç noktasına geri dönmüştür. Bisikletlinin toplam aldığı yol kaç km'dir?",
          "After a stop the cyclist rode back to the starting point. What total distance did the cyclist ride, in km?",
          "Nach einer Pause fuhr der Radfahrer zum Startpunkt zurück. Welche Strecke fuhr er insgesamt, in km?"),
        S(["Gidiş: 0'dan {s1} km'ye, dönüş: {s1} km'den 0'a.", "Toplam yol = {s1} + {s1} = {x} km (son uzaklık 0 olsa da yol 0 değildir)."],
          ["Out: from 0 to {s1} km; back: from {s1} km to 0.", "Total distance = {s1} + {s1} = {x} km (the final distance from the start is 0, but the distance ridden is not)."],
          ["Hin: von 0 bis {s1} km; zurück: von {s1} km bis 0.", "Gesamtstrecke = {s1} + {s1} = {x} km (die Endentfernung ist 0, die gefahrene Strecke nicht)."])),
      K({ ...KZ, t1: { min: 2, max: 3 }, v1: { min: 6, max: 12 }, sx: "v1 * t1 / 2", x: "30 * t1", d1: "60 * t1", d2: "15 * t1", d3: "30 * t1 + 30", d4: "sx" }, ["d4 == round(d4)"],
        OK("Bisikletli başlangıçtan {sx} km uzakta olduğunda yola çıkışının kaçıncı dakikasıdır?",
          "How many minutes after starting is the cyclist {sx} km from the start?",
          "Wie viele Minuten nach dem Start ist der Radfahrer {sx} km vom Start entfernt?"),
        S(["{sx} km ilk bölümde kalır; ilk bölümde hız {s1} / {t1} = {v1} km/sa.", "Süre = {sx} / {v1} = {=t1/2} saat = {x} dakika."],
          ["{sx} km is reached in the first part; the speed there is {s1} / {t1} = {v1} km/h.", "Time = {sx} / {v1} = {=t1/2} h = {x} minutes."],
          ["{sx} km wird im ersten Teil erreicht; dort ist die Geschwindigkeit {s1} / {t1} = {v1} km/h.", "Zeit = {sx} / {v1} = {=t1/2} h = {x} Minuten."])),
    ],
  });
})();
