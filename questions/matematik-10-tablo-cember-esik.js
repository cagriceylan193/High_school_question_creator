// MATEMATİK · 10. ve 11. sınıf (Maarif MAT.10 Veri, MAT.11 Analitik ve Trigonometri): eksik hücreli çapraz tablo,
// iki adımlı çember problemleri ve trigonometrik modelde eşik süresi (şekilli) (#301). Kalıplar zor düzeydedir;
// her kurgunun kendi düzeneği ve şekli vardır. Metinler bu proje için özgün olarak yazılmıştır;
// tools/solvers-matematik-10-tablo-cember-esik.js cevapları tarama, koordinatta ölçme ve zaman örneklemesiyle
// bağımsız olarak hesaplar.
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
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", decimals: 1, distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- şekil yardımcıları ----------
  // çapraz tablo: rows[0] başlık; boş hücre "…", aranan "?"
  const tablo = (f, ust, widths, rows) => {
    const W = widths.reduce((a, b) => a + b, 0), s = f.svg(320, 36 + rows.length * 30 + 8);
    s.add(f.text(160, 16, ust, { size: 12, cls: "b" }), f.table((320 - W) / 2, 34, widths, 30, rows));
    return s;
  };
  // eşit ölçekli koordinat düzlemi (noktalar kutuya sığacak biçimde)
  const duzlem = (f, xs, ys) => {
    const x0 = Math.min(0, ...xs), x1 = Math.max(0, ...xs), y0 = Math.min(0, ...ys), y1 = Math.max(0, ...ys);
    const k = Math.min(230 / (x1 - x0), 210 / (y1 - y0)), ox = 160 - ((x0 + x1) / 2) * k, oy = 140 + ((y0 + y1) / 2) * k, s = f.svg(320, 292);
    const P = (x, y) => [ox + x * k, oy - y * k];
    s.add(f.arrow(14, oy, 308, oy, "thin"), f.arrow(ox, 268, ox, 12, "thin"), f.text(308, oy + 13, "x", { size: 11 }), f.text(ox - 9, 14, "y", { size: 11 }));
    return { s, P, k };
  };
  const nokta = (f, d, p, ad, yon, o = {}) => {
    const q = d.P(p[0], p[1]), n = Math.hypot(yon[0], yon[1]) || 1, ux = yon[0] / n, uy = yon[1] / n, off = o.off || 12;
    d.s.add(f.dot(q[0], q[1]));
    d.s.add(f.text(q[0] + ux * off, q[1] - uy * off, ad, { size: o.size || 11, cls: "b", halo: true, a: ux > 0.4 ? "start" : ux < -0.4 ? "end" : "middle" }));
  };
  const cember = (f, d, m, r, cls = "ln") => { const q = d.P(m[0], m[1]); d.s.add(f.circle(q[0], q[1], r * d.k, cls)); };
  const ciz = (f, d, p, q, cls = "ln") => { const a = d.P(p[0], p[1]), b = d.P(q[0], q[1]); d.s.add(f.line(a[0], a[1], b[0], b[1], cls)); };
  // trigonometrik model grafiği: 0..tmax, eşik çizgisi
  const dalga = (f, fn, tmax, peryot, lo, hi, esik, o) => {
    const s = f.svg(320, 214), x0 = 44, w = 258, y0 = 172, h = 130;
    const X = (t) => x0 + (t / tmax) * w, Y = (y) => y0 - ((y - lo) / (hi - lo)) * h, pts = [];
    for (let i = 0; i <= 240; i++) { const t = (tmax * i) / 240; pts.push([X(t), Y(fn(t))]); }
    s.add(f.text(172, 14, o.ust, { size: 12, cls: "b" }), f.arrow(x0, Y(0), 312, Y(0), "thin"), f.arrow(x0, y0 + 4, x0, 30, "thin"), f.polyline(pts, "plot"));
    s.add(f.line(x0, Y(esik), x0 + w, Y(esik), "dash"), f.text(x0 - 5, Y(esik), f.n(esik), { size: 11, cls: "b", a: "end" }));
    const isaret = tmax / peryot <= 1.5 ? [peryot / 2, tmax] : [peryot, tmax];
    for (const t of isaret) s.add(f.line(X(t), Y(0) - 4, X(t), Y(0) + 4, "thin"), f.text(X(t), y0 + 16, f.n(t), { size: 11, halo: true }));
    s.add(f.text(x0 - 5, lo === 0 ? y0 : Y(0), "0", { size: 11, a: "end" }), f.text(x0 + 6, 34, o.y, { size: 11, a: "start", halo: true }), f.text(312, y0 + 30, o.t, { size: 11, a: "end", cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-capraz-tablo-eksik": [
      (v, f) => tablo(f, L(f, "gezi seçimi", "trip choice", "Ausflugswahl"), [76, 72, 96, 66], [
        ["", L(f, "müze", "museum", "Museum"), L(f, "bilim merkezi", "science centre", "Science Center"), L(f, "toplam", "total", "Summe")],
        [L(f, "9. sınıf", "grade 9", "Klasse 9"), "…", f.n(v.b9), "…"],
        [L(f, "10. sınıf", "grade 10", "Klasse 10"), "…", "…", "?"],
        [L(f, "toplam", "total", "Summe"), "…", f.n(v.B), f.n(v.N)]]),
      (v, f) => tablo(f, L(f, "üye sayıları", "numbers of members", "Mitgliederzahlen"), [76, 80, 80, 70], [
        ["", L(f, "yüzme", "swimming", "Schwimmen"), L(f, "fitness", "fitness", "Fitness"), L(f, "toplam", "total", "Summe")],
        [L(f, "sabah", "morning", "morgens"), f.n(v.sy), "…", f.n(v.Sb)],
        [L(f, "akşam", "evening", "abends"), "…", "?", "…"],
        [L(f, "toplam", "total", "Summe"), "…", "…", f.n(v.N)]]),
      (v, f) => tablo(f, L(f, "satılan ürünler", "items sold", "verkaufte Stücke"), [82, 56, 66, 56, 56], [
        ["", L(f, "simit", "simit", "Simit"), L(f, "poğaça", "pogacha", "Pogača"), L(f, "açma", "açma", "Açma"), L(f, "toplam", "total", "Summe")],
        [L(f, "cumartesi", "Saturday", "Samstag"), f.n(v.s1), "…", f.n(v.a1), f.n(v.T1)],
        [L(f, "pazar", "Sunday", "Sonntag"), "?", "…", f.n(v.a2), f.n(v.T2)]]),
      (v, f) => tablo(f, L(f, "sınav sonuçları", "exam results", "Prüfungsergebnisse"), [84, 66, 100, 62], [
        ["", L(f, "geçti", "passed", "bestanden"), L(f, "kaldı", "failed", "durchgefallen"), L(f, "toplam", "total", "Summe")],
        [L(f, "hafta içi", "weekdays", "werktags"), f.n(v.a), "…", f.n(v.T1)],
        [L(f, "hafta sonu", "weekend", "Wochenende"), "…", "?", f.n(v.T2)]]),
      (v, f) => tablo(f, L(f, "aile sayıları", "numbers of families", "Anzahl der Familien"), [86, 80, 80, 66], [
        ["", L(f, "köpek var", "has dog", "mit Hund"), L(f, "köpek yok", "no dog", "ohne Hund"), L(f, "toplam", "total", "Summe")],
        [L(f, "kedi var", "has cat", "mit Katze"), "?", "…", f.n(v.Kd)],
        [L(f, "kedi yok", "no cat", "ohne Katze"), "…", f.n(v.h), "…"],
        [L(f, "toplam", "total", "Summe"), f.n(v.Kp), "…", f.n(v.N)]]),
    ],
    "mat-11-cember-iki-adim": [
      (v, f) => {
        const M = [v.a, v.b], Pn = [v.a + v.dx, v.b + v.dy], fi = Math.atan2(v.dy, v.dx), th = Math.acos(v.r / v.d);
        const Tn = [v.a + v.r * Math.cos(fi + th), v.b + v.r * Math.sin(fi + th)];
        const d = duzlem(f, [v.a - v.r, v.a + v.r, Pn[0]], [v.b - v.r, v.b + v.r, Pn[1], Tn[1]]);
        cember(f, d, M, v.r); ciz(f, d, Pn, Tn, "plot"); ciz(f, d, M, Tn, "dash");
        const o = d.P(M[0], M[1]); d.s.add(f.dot(o[0], o[1]), f.text(o[0] - 9, o[1] + 11, "M", { size: 11, cls: "b", halo: true }));
        nokta(f, d, Pn, "P(" + f.n(Pn[0]) + ", " + f.n(Pn[1]) + ")", [0, -1], { off: 14 });
        nokta(f, d, Tn, "T", [Math.cos(fi + th), Math.sin(fi + th)]);
        const m = d.P((Pn[0] + Tn[0]) / 2, (Pn[1] + Tn[1]) / 2); d.s.add(f.text(m[0] + 9 * Math.cos(fi + th), m[1] - 9 * Math.sin(fi + th), "?", { size: 14, cls: "b", halo: true }));
        return d.s;
      },
      (v, f) => {
        const M = [v.a, v.b], F = [v.a + 0.6 * v.dm, v.b + 0.8 * v.dm], A = [F[0] - 0.8 * v.hk, F[1] + 0.6 * v.hk], B = [F[0] + 0.8 * v.hk, F[1] - 0.6 * v.hk];
        const d = duzlem(f, [v.a - v.r, v.a + v.r, A[0] - 1, B[0] + 1], [v.b - v.r, v.b + v.r, A[1] + 1, B[1] - 1]);
        d.s.add(f.poly([d.P(...M), d.P(...A), d.P(...B)], "liq"));
        cember(f, d, M, v.r); ciz(f, d, M, A); ciz(f, d, M, B);
        ciz(f, d, [A[0] - 0.16 * v.r * 0.8, A[1] + 0.16 * v.r * 0.6], [B[0] + 0.16 * v.r * 0.8, B[1] - 0.16 * v.r * 0.6], "plot");
        nokta(f, d, M, "M", [-0.6, -0.8]); nokta(f, d, A, "A", [-1, 0.3]); nokta(f, d, B, "B", [1, 0.2]);
        d.s.add(f.text(160, 283, "3x + 4y = " + f.n(v.Kd), { size: 11, cls: "b" }));
        return d.s;
      },
      (v, f) => {
        const M = [v.a, v.b], N = [v.a + v.dx, v.b + v.dy];
        const d = duzlem(f, [M[0] - v.r1, M[0] + v.r1, N[0] - v.r2, N[0] + v.r2], [M[1] - v.r1, M[1] + v.r1, N[1] - v.r2, N[1] + v.r2]);
        cember(f, d, M, v.r1); cember(f, d, N, v.r2);
        nokta(f, d, M, "M_1", [0.7, -0.7], { off: v.r1 * d.k + 14 }); nokta(f, d, N, "M_2", [0.7, -0.7], { off: v.r2 * d.k + 14 });
        d.s.add(f.text(160, 283, L(f, "en büyük uzaklık = ?", "greatest distance = ?", "größter Abstand = ?"), { size: 11, cls: "b" }));
        return d.s;
      },
      (v, f) => {
        const M = [v.ma, v.mb], d = duzlem(f, [v.ma - v.r, v.ma + v.r], [v.mb - v.r, v.mb + v.r]);
        const A = [v.ma + v.p, 0], B = [0, v.mb + v.q], C = [v.ma - v.p, 0], D = [0, v.mb - v.q];
        d.s.add(f.poly([d.P(...A), d.P(...B), d.P(...C), d.P(...D)], "liq"), f.poly([d.P(...A), d.P(...B), d.P(...C), d.P(...D)], "ghost"));
        cember(f, d, M, v.r); ciz(f, d, A, B); ciz(f, d, B, C); ciz(f, d, C, D); ciz(f, d, D, A);
        ciz(f, d, C, A, "thin"); ciz(f, d, D, B, "thin");
        nokta(f, d, A, "A", [0.8, -0.6]); nokta(f, d, B, "B", [0.6, 0.8]); nokta(f, d, C, "C", [-0.8, -0.6]); nokta(f, d, D, "D", [0.6, -0.8]);
        nokta(f, d, M, "M", [v.ma ? v.ma : -1, v.mb ? v.mb : 1]);
        return d.s;
      },
      (v, f) => {
        const M = [v.hh, v.kk], A = [v.hh - v.u, v.kk - v.w], B = [v.hh + v.u, v.kk + v.w], C = [v.hh - v.p, 0], D = [v.hh + v.p, 0];
        const d = duzlem(f, [v.hh - v.r, v.hh + v.r], [v.kk - v.r, v.kk + v.r]);
        cember(f, d, M, v.r); ciz(f, d, A, B); ciz(f, d, C, D, "plot");
        const q = d.P(...M); d.s.add(f.circle(q[0], q[1], 2.5, "dot"));
        nokta(f, d, A, "A(" + f.n(A[0]) + ", " + f.n(A[1]) + ")", [-v.u, -v.w]); nokta(f, d, B, "B(" + f.n(B[0]) + ", " + f.n(B[1]) + ")", [v.u, v.w]);
        nokta(f, d, C, "C", [-0.7, -0.7]); nokta(f, d, D, "D", [0.7, -0.7]);
        d.s.add(f.text(160, 283, "|CD| = ?", { size: 12, cls: "b" }));
        return d.s;
      },
    ],
    "mat-11-trig-esik-sure": [
      (v, f) => dalga(f, (t) => v.c + v.A * Math.sin((Math.PI * t) / 6), 12 * v.n, 12, 0, v.c + v.A + 1, v.es, { ust: L(f, "giriş süresi = ?", "time the ship can enter = ?", "Einfahrzeit = ?"), y: "h (m)", t: L(f, "t (saat)", "t (hours)", "t (Stunden)") }),
      (v, f) => dalga(f, (t) => v.c + v.A * Math.cos((Math.PI * t) / 12), 24 * v.n, 24, 0, v.c + v.A + 2, v.es, { ust: L(f, "serin süre = ?", "cool time = ?", "kühle Zeit = ?"), y: "S (°C)", t: L(f, "t (saat)", "t (hours)", "t (Stunden)") }),
      (v, f) => dalga(f, (t) => v.c + v.A * Math.sin((Math.PI * t) / v.k), v.W, 2 * v.k, 0, v.c + v.A + 2, v.es, { ust: L(f, "vananın açık kaldığı süre = ?", "time the valve is open = ?", "Ventil geöffnet = ?"), y: "y (cm)", t: L(f, "t (saniye)", "t (seconds)", "t (Sekunden)") }),
      (v, f) => dalga(f, (t) => 12 + v.A * Math.sin((Math.PI * t) / 180), 360 * v.n, 360, 0, 17.5, v.es, { ust: L(f, "gün sayısı = ?", "number of days = ?", "Anzahl der Tage = ?"), y: L(f, "G (saat)", "G (hours)", "G (Stunden)"), t: L(f, "d (gün)", "d (days)", "d (Tage)") }),
      (v, f) => {
        const s = f.svg(320, 210), x0 = 44, w = 258, cy = 110, h = 68, tmax = v.W, X = (t) => x0 + (t / tmax) * w, pts = [];
        for (let i = 0; i <= 240; i++) { const t = (tmax * i) / 240; pts.push([X(t), cy - h * Math.cos((Math.PI * t) / v.k)]); }
        s.add(f.text(172, 14, L(f, "toplam süre = ?", "total time = ?", "Gesamtzeit = ?"), { size: 12, cls: "b" }), f.arrow(x0, cy, 312, cy, "thin"), f.arrow(x0, 192, x0, 28, "thin"), f.polyline(pts, "plot"));
        for (const [y, et] of [[cy - h / 2, f.n(v.A / 2)], [cy + h / 2, f.n(-v.A / 2)]]) s.add(f.line(x0, y, x0 + w, y, "dash"), f.text(x0 - 5, y, et, { size: 11, cls: "b", a: "end" }));
        s.add(f.text(x0 - 5, cy - h, f.n(v.A), { size: 11, a: "end" }), f.text(x0 - 5, cy, "0", { size: 11, a: "end" }), f.text(x0 + 6, 32, "y (cm)", { size: 11, a: "start", halo: true }));
        s.add(f.line(X(tmax), cy - 4, X(tmax), cy + 4, "thin"), f.text(X(tmax), 196, f.n(tmax), { size: 11 }), f.text(160, 196, L(f, "t (saniye)", "t (seconds)", "t (Sekunden)"), { size: 11, cls: "mut" }));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", ...t }));

  // ---------- 1) Eksik hücreli çapraz tablo ----------
  add({
    id: "mat-10-capraz-tablo-eksik", topic: "mat-veri", grade: 10, level: 3,
    ...K({ m10: { min: 4, max: 18 }, k: { min: 2, max: 3 }, b9: { min: 4, max: 18 }, b10: { min: 4, max: 18 }, m9: "k * m10", M: "m9 + m10", B: "b9 + b10", N: "M + B", x: "m10 + b10", d1: "m9 + b10", d2: "m10", d3: "M / k + b10", d4: "m9 + b9" }, ["M % k == 0"],
      T("Bir okuldan geziye katılan {N} öğrencinin her biri müzeyi ya da bilim merkezini seçiyor. Tablonun bazı hücreleri boştur. Müzeyi seçen 9. sınıf öğrencilerinin sayısı, müzeyi seçen 10. sınıf öğrencilerinin sayısının {k} katıdır. Geziye katılan 10. sınıf öğrencisi kaç kişidir?",
        "Each of the {N} students on a school trip chooses either the museum or the science centre. Some cells of the table are blank. The number of grade 9 students choosing the museum is {k} times the number of grade 10 students choosing it. How many grade 10 students are on the trip?",
        "Jede der {N} Personen auf einem Schulausflug wählt das Museum oder das Science Center. Einige Zellen der Tabelle sind leer. Aus Klasse 9 wählen {k}-mal so viele das Museum wie aus Klasse 10. Wie viele aus Klasse 10 nehmen am Ausflug teil?"),
      S(["Müzeyi seçenler: {N} − {B} = {M}. Bu sayı {k} : 1 oranında paylaşılır; 10. sınıfın payı {M} ÷ {=k+1} = {m10}.", "Bilim merkezini seçen 10. sınıf: {B} − {b9} = {b10}. 10. sınıf toplamı {m10} + {b10} = {x}."],
        ["Museum: {N} − {B} = {M}. It splits in the ratio {k} : 1, so grade 10 gets {M} ÷ {=k+1} = {m10}.", "Grade 10 at the science centre: {B} − {b9} = {b10}. Grade 10 total {m10} + {b10} = {x}."],
        ["Museum: {N} − {B} = {M}. Aufteilung im Verhältnis {k} : 1, Klasse 10 erhält {M} ÷ {=k+1} = {m10}.", "Klasse 10 im Science Center: {B} − {b9} = {b10}. Klasse 10 gesamt {m10} + {b10} = {x}."])),
    // Kurgular: oran ipucu, yüzde ipucu, fark ipucu (2×3), gruptan bağımsızlık, yalnız toplamlar ve "ikisi de yok"
    scenarios: [
      {},
      K({ t: { min: 1, max: 4 }, j: { min: 1, max: 4 }, p: "pick(j, 25, 40, 60, 75)", Y: "20 * t", ay: "p * Y / 100", sy: "Y - ay", sf: { min: 8, max: 30 }, x: { min: 8, max: 30 }, Sb: "sy + sf", Ak: "ay + x", N: "Sb + Ak", d1: "Ak", d2: "x + ay - sy", d3: "sf + x", d4: "sf" }, [],
        T("Bir spor salonundaki {N} üyenin her biri yüzme ya da fitness programlarından birine, sabah ya da akşam katılıyor. Yüzme programındaki üyeler arasında akşam gelenlerin oranı %{p} olarak biliniyor. Öteki bilinenler tabloda verilmiştir. Akşam fitness yapan kaç üye vardır?",
          "Each of the {N} members of a sports club attends either swimming or fitness, either in the morning or in the evening. Among the swimmers, {p}% come in the evening. The other known numbers are in the table. How many members do fitness in the evening?",
          "Jedes der {N} Mitglieder eines Sportstudios besucht Schwimmen oder Fitness, morgens oder abends. Von den Schwimmenden kommen {p} % abends. Die übrigen bekannten Zahlen stehen in der Tabelle. Wie viele Mitglieder machen abends Fitness?"),
        S(["Sabah yüzenler yüzenlerin %{=100-p} kadarıdır: yüzme toplamı {sy} ÷ {=(100-p)/100} = {Y}; akşam yüzen {Y} − {sy} = {ay}.", "Akşam gelenler {N} − {Sb} = {Ak}; akşam fitness {Ak} − {ay} = {x}."],
          ["Morning swimmers are {=100-p}% of all swimmers: {sy} ÷ {=(100-p)/100} = {Y}; evening swimmers {Y} − {sy} = {ay}.", "Evening members {N} − {Sb} = {Ak}; evening fitness {Ak} − {ay} = {x}."],
          ["Morgens kommen {=100-p} % der Schwimmenden: {sy} ÷ {=(100-p)/100} = {Y}; abends schwimmen {Y} − {sy} = {ay}.", "Abends kommen {N} − {Sb} = {Ak}; abends Fitness {Ak} − {ay} = {x}."])),
      K({ s1: { min: 20, max: 60 }, g: { min: 15, max: 40 }, a1: { min: 10, max: 30 }, fz: { min: 3, max: 12 }, a2: { min: 10, max: 30 }, x: { min: 20, max: 60 }, T1: "s1 + g + a1", T2: "x + g + fz + a2", d1: "x + fz", d2: "T2 - a2", d3: "x + 2 * fz", d4: "g + fz" }, [],
        T("Bir fırında hafta sonu satılan simit, poğaça ve açma sayıları tabloya yazılmış; bazı hücreler boş kalmıştır. Pazar günü satılan poğaça sayısı, cumartesi günü satılandan {fz} fazladır. Pazar günü kaç simit satılmıştır?",
          "A bakery records how many simits, pogachas and açmas it sold at the weekend; some cells are blank. On Sunday it sold {fz} more pogachas than on Saturday. How many simits did it sell on Sunday?",
          "Eine Bäckerei notiert, wie viele Simit, Pogača und Açma sie am Wochenende verkauft hat; einige Zellen sind leer. Am Sonntag wurden {fz} Pogača mehr verkauft als am Samstag. Wie viele Simit wurden am Sonntag verkauft?"),
        S(["Cumartesi poğaça: {T1} − {s1} − {a1} = {g}. Pazar poğaça: {g} + {fz} = {=g+fz}.", "Pazar simit: {T2} − {=g+fz} − {a2} = {x}."],
          ["Saturday pogachas: {T1} − {s1} − {a1} = {g}. Sunday pogachas: {g} + {fz} = {=g+fz}.", "Sunday simits: {T2} − {=g+fz} − {a2} = {x}."],
          ["Pogača am Samstag: {T1} − {s1} − {a1} = {g}. Am Sonntag: {g} + {fz} = {=g+fz}.", "Simit am Sonntag: {T2} − {=g+fz} − {a2} = {x}."])),
      K({ j: { min: 1, max: 6 }, pp: "pick(j, 3, 2, 3, 4, 5, 7)", qq: "pick(j, 4, 3, 5, 5, 8, 10)", m: { min: 3, max: 12 }, n: { min: 3, max: 12 }, a: "pp * m", T1: "qq * m", T2: "qq * n", x: "(qq - pp) * n", d1: "pp * n", d2: "T2 - a", d3: "(qq - pp) * m", d4: "T2 - (T1 - a)" }, ["m != n"],
        T("Bir sürücü kursunun hafta içi ve hafta sonu gruplarında sınav sonucu gruptan bağımsız çıkmıştır (iki grupta geçenlerin oranı aynıdır). Tabloda bazı hücreler boştur. Hafta sonu grubunda sınavda kaç kişi kalmıştır?",
          "At a driving school the exam result turned out to be independent of the group (the pass rate is the same on weekdays and at the weekend). Some cells of the table are blank. How many people in the weekend group failed?",
          "In einer Fahrschule ist das Prüfungsergebnis unabhängig von der Gruppe (die Bestehensquote ist werktags und am Wochenende gleich). Einige Zellen der Tabelle sind leer. Wie viele aus der Wochenendgruppe sind durchgefallen?"),
        S(["Hafta içi geçme oranı {a}/{T1}. Bağımsızlık gereği hafta sonu geçen: {T2} · {a}/{T1} = {=pp*n}.", "Kalan: {T2} − {=pp*n} = {x}."],
          ["The weekday pass rate is {a}/{T1}. By independence, weekend passes: {T2} · {a}/{T1} = {=pp*n}.", "Failed: {T2} − {=pp*n} = {x}."],
          ["Bestehensquote werktags {a}/{T1}. Wegen der Unabhängigkeit bestehen am Wochenende {T2} · {a}/{T1} = {=pp*n}.", "Durchgefallen: {T2} − {=pp*n} = {x}."])),
      K({ x: { min: 3, max: 15 }, ok: { min: 5, max: 20 }, op: { min: 5, max: 20 }, h: { min: 5, max: 20 }, Kd: "x + ok", Kp: "x + op", N: "x + ok + op + h", d1: "op", d2: "ok", d3: "Kp - h", d4: "N - h" }, [],
        T("Bir sitede {N} aileye evlerinde kedi ve köpek olup olmadığı soruluyor. {Kd} ailede kedi, {Kp} ailede köpek vardır; {h} ailede ikisi de yoktur. Hem kedi hem köpek olan kaç aile vardır?",
          "{N} families in a housing estate are asked whether they have a cat and a dog. {Kd} families have a cat, {Kp} have a dog and {h} have neither. How many families have both?",
          "{N} Familien einer Wohnanlage werden gefragt, ob sie eine Katze und einen Hund haben. {Kd} haben eine Katze, {Kp} einen Hund und {h} keines von beiden. Wie viele Familien haben beides?"),
        S(["Kedisi olmayan {N} − {Kd} = {=N-Kd} aile; bunların yalnız köpeği olanları {=N-Kd} − {h} = {op}.", "İkisi de olan: {Kp} − {op} = {x}."],
          ["Families without a cat: {N} − {Kd} = {=N-Kd}; of these, {=N-Kd} − {h} = {op} have only a dog.", "Both: {Kp} − {op} = {x}."],
          ["Ohne Katze: {N} − {Kd} = {=N-Kd} Familien; davon haben {=N-Kd} − {h} = {op} nur einen Hund.", "Beides: {Kp} − {op} = {x}."])),
    ],
  });

  // ---------- 2) Çemberde iki adımlı problemler ----------
  add({
    id: "mat-11-cember-iki-adim", topic: "mat-analitik", grade: 11, level: 3,
    ...K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, j: { min: 1, max: 6 }, r: "pick(j, 3, 6, 5, 8, 4, 12)", d: "pick(j, 5, 10, 13, 10, 5, 13)", dx: "pick(j, 4, 8, 12, 8, 4, 12)", dy: "pick(j, 3, 6, 5, 6, 3, 5)", px: "a + dx", py: "b + dy", R: "r * r - a * a - b * b", x: "pick(j, 4, 8, 12, 6, 3, 5)", d1: "d", d2: "d - r", d3: "r", d4: "d + r" }, ["R != 0"],
      T("x² + y² − {=2*a}x − {=2*b}y = {R} çemberine, dışındaki P({px}, {py}) noktasından bir teğet çiziliyor ve değme noktası T oluyor (şekil). |PT| kaç birimdir?",
        "A tangent is drawn from the outside point P({px}, {py}) to the circle x² + y² − {=2*a}x − {=2*b}y = {R}, touching it at T (figure). What is |PT|?",
        "Vom äußeren Punkt P({px}, {py}) wird eine Tangente an den Kreis x² + y² − {=2*a}x − {=2*b}y = {R} gelegt, die ihn in T berührt (Abbildung). Wie lang ist |PT|?"),
      S(["Kareye tamamlama: (x − {a})² + (y − {b})² = {=r*r}; merkez M({a}, {b}), yarıçap {r}.", "|PM| = {d} ve PT ⊥ MT olduğundan |PT|² = {d}² − {r}²; |PT| = {x}."],
        ["Completing the square: (x − {a})² + (y − {b})² = {=r*r}; centre M({a}, {b}), radius {r}.", "|PM| = {d} and PT ⊥ MT, so |PT|² = {d}² − {r}²; |PT| = {x}."],
        ["Quadratische Ergänzung: (x − {a})² + (y − {b})² = {=r*r}; Mittelpunkt M({a}, {b}), Radius {r}.", "|PM| = {d} und PT ⊥ MT, also |PT|² = {d}² − {r}²; |PT| = {x}."])),
    // Kurgular: dış noktadan teğet, kiriş ve merkez üçgeni, iki çemberin en uzak noktaları, eksen noktaları dörtgeni, çap uçlarından x ekseni kirişi
    scenarios: [
      {},
      K({ a: { min: 1, max: 5 }, b: { min: 1, max: 5 }, j: { min: 1, max: 6 }, r: "pick(j, 5, 5, 10, 10, 13, 13)", dm: "pick(j, 3, 4, 6, 8, 5, 12)", hk: "pick(j, 4, 3, 8, 6, 12, 5)", Kd: "3 * a + 4 * b + 5 * dm", x: "dm * hk", d1: "2 * dm * hk", d2: "r * r / 2", d3: "dm * hk / 2", d4: "r * hk" }, [],
        T("3x + 4y = {Kd} doğrusu (x − {a})² + (y − {b})² = {=r*r} çemberini A ve B noktalarında kesiyor. M çemberin merkezi olmak üzere MAB üçgeninin alanı kaç birim karedir (şekil)?",
          "The line 3x + 4y = {Kd} cuts the circle (x − {a})² + (y − {b})² = {=r*r} at A and B. If M is the centre, what is the area of triangle MAB, in square units (figure)?",
          "Die Gerade 3x + 4y = {Kd} schneidet den Kreis (x − {a})² + (y − {b})² = {=r*r} in A und B. M ist der Mittelpunkt. Wie groß ist die Fläche des Dreiecks MAB in Flächeneinheiten (Abbildung)?"),
        S(["M({a}, {b}) noktasının doğruya uzaklığı |3·{a} + 4·{b} − {Kd}| / 5 = {dm}.", "Yarım kiriş √({=r*r} − {=dm*dm}) = {hk}; alan = {=2*hk} · {dm} / 2 = {x}."],
          ["The distance from M({a}, {b}) to the line is |3·{a} + 4·{b} − {Kd}| / 5 = {dm}.", "Half chord √({=r*r} − {=dm*dm}) = {hk}; area = {=2*hk} · {dm} / 2 = {x}."],
          ["Abstand von M({a}, {b}) zur Geraden: |3·{a} + 4·{b} − {Kd}| / 5 = {dm}.", "Halbe Sehne √({=r*r} − {=dm*dm}) = {hk}; Fläche = {=2*hk} · {dm} / 2 = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, j: { min: 1, max: 5 }, dx: "pick(j, 4, 8, 6, 12, 5)", dy: "pick(j, 3, 6, 8, 5, 12)", d: "pick(j, 5, 10, 10, 13, 13)", r1: { min: 1, max: 5 }, r2: { min: 1, max: 5 }, x: "d + r1 + r2", d1: "d", d2: "d - r1 - r2", d3: "d + r1", d4: "dx + dy + r1 + r2" }, ["d > r1 + r2"],
        T("Bir noktası (x − {a})² + (y − {b})² = {=r1*r1}, öteki noktası (x − {=a+dx})² + (y − {=b+dy})² = {=r2*r2} çemberi üzerinde olan iki nokta arasındaki uzaklık en çok kaç birim olabilir (şekil)?",
          "One point lies on the circle (x − {a})² + (y − {b})² = {=r1*r1} and another on (x − {=a+dx})² + (y − {=b+dy})² = {=r2*r2}. What is the greatest possible distance between them (figure)?",
          "Ein Punkt liegt auf dem Kreis (x − {a})² + (y − {b})² = {=r1*r1}, ein zweiter auf (x − {=a+dx})² + (y − {=b+dy})² = {=r2*r2}. Wie groß kann ihr Abstand höchstens sein (Abbildung)?"),
        S(["Merkezler arası uzaklık √({dx}² + {dy}²) = {d}.", "En uzak noktalar merkezleri birleştiren doğru üzerinde dışta kalır: {d} + {r1} + {r2} = {x}."],
          ["The distance between the centres is √({dx}² + {dy}²) = {d}.", "The farthest points are on the outer ends of the line of centres: {d} + {r1} + {r2} = {x}."],
          ["Abstand der Mittelpunkte √({dx}² + {dy}²) = {d}.", "Die fernsten Punkte liegen außen auf der Geraden durch die Mittelpunkte: {d} + {r1} + {r2} = {x}."])),
      K({ j: { min: 1, max: 9 }, sx: { min: 0, max: 1 }, sy: { min: 0, max: 1 }, a: "pick(j, 3, 6, 5, 8, 7, 15, 7, 15, 0)", b: "pick(j, 3, 6, 5, 8, 15, 7, 7, 15, 3)", r: "pick(j, 5, 10, 13, 17, 25, 25, 25, 25, 5)", p: "pick(j, 4, 8, 12, 15, 20, 24, 24, 20, 4)", q: "pick(j, 4, 8, 12, 15, 24, 20, 24, 20, 5)", ma: "(2 * sx - 1) * a", mb: "(2 * sy - 1) * b", x: "2 * p * q", d1: "4 * p * q", d2: "p * q / 2", d3: "2 * r * r", d4: "p * q" }, [],
        T("Merkezi M({ma}, {mb}) ve yarıçapı {r} birim olan çember, koordinat eksenlerini A, B, C, D noktalarında kesiyor (şekil). ABCD dörtgeninin alanı kaç birim karedir?",
          "The circle with centre M({ma}, {mb}) and radius {r} cuts the coordinate axes at A, B, C and D (figure). What is the area of quadrilateral ABCD, in square units?",
          "Der Kreis mit Mittelpunkt M({ma}, {mb}) und Radius {r} schneidet die Koordinatenachsen in A, B, C und D (Abbildung). Wie groß ist die Fläche des Vierecks ABCD in Flächeneinheiten?"),
        S(["x ekseninde |x − ({ma})| = √({=r*r} − {=b*b}) = {p}, y ekseninde |y − ({mb})| = √({=r*r} − {=a*a}) = {q}.", "Köşegenler diktir, uzunlukları {=2*p} ve {=2*q}: alan = {=2*p} · {=2*q} / 2 = {x}."],
          ["On the x-axis |x − ({ma})| = √({=r*r} − {=b*b}) = {p}; on the y-axis |y − ({mb})| = √({=r*r} − {=a*a}) = {q}.", "The diagonals are perpendicular, of lengths {=2*p} and {=2*q}: area = {=2*p} · {=2*q} / 2 = {x}."],
          ["Auf der x-Achse |x − ({ma})| = √({=r*r} − {=b*b}) = {p}, auf der y-Achse |y − ({mb})| = √({=r*r} − {=a*a}) = {q}.", "Die Diagonalen stehen senkrecht und sind {=2*p} und {=2*q} lang: Fläche = {=2*p} · {=2*q} / 2 = {x}."])),
      K({ hh: { min: -3, max: 5 }, j: { min: 1, max: 6 }, r: "pick(j, 5, 5, 10, 10, 13, 13)", kk: "pick(j, 3, 4, 6, 8, 5, 12)", p: "pick(j, 4, 3, 8, 6, 12, 5)", t: { min: 0, max: 1 }, u: "t * pick(j, 3, 3, 6, 6, 5, 5) + (1 - t) * pick(j, 4, 4, 8, 8, 12, 12)", w: "t * pick(j, 4, 4, 8, 8, 12, 12) + (1 - t) * pick(j, 3, 3, 6, 6, 5, 5)", x: "2 * p", d1: "p", d2: "2 * r", d3: "r", d4: "2 * kk" }, ["w != kk", "w - kk != 1", "kk - w != 1"],
        T("A({=hh-u}, {=kk-w}) ve B({=hh+u}, {=kk+w}) noktaları bir çemberin çapının uçlarıdır. Çember x eksenini C ve D noktalarında kesiyor (şekil). |CD| kaç birimdir?",
          "The points A({=hh-u}, {=kk-w}) and B({=hh+u}, {=kk+w}) are the ends of a diameter of a circle. The circle cuts the x-axis at C and D (figure). What is |CD|?",
          "Die Punkte A({=hh-u}, {=kk-w}) und B({=hh+u}, {=kk+w}) sind die Endpunkte eines Kreisdurchmessers. Der Kreis schneidet die x-Achse in C und D (Abbildung). Wie lang ist |CD|?"),
        S(["Merkez AB'nin orta noktası ({hh}, {kk}); yarıçap √({u}² + {w}²) = {r}.", "Merkezin x eksenine uzaklığı {kk}: |CD| = 2 · √({=r*r} − {=kk*kk}) = {x}."],
          ["The centre is the midpoint of AB, ({hh}, {kk}); the radius is √({u}² + {w}²) = {r}.", "The centre is {kk} from the x-axis: |CD| = 2 · √({=r*r} − {=kk*kk}) = {x}."],
          ["Der Mittelpunkt ist die Mitte von AB, ({hh}, {kk}); Radius √({u}² + {w}²) = {r}.", "Abstand zur x-Achse {kk}: |CD| = 2 · √({=r*r} − {=kk*kk}) = {x}."])),
    ],
  });

  // ---------- 3) Trigonometrik modelde eşik süresi ----------
  const SAAT = { tr: "saat", en: "h", de: "h" }, SN = { tr: "s", en: "s", de: "s" }, GUN = { tr: "gün", en: "days", de: "Tage" };
  add({
    id: "mat-11-trig-esik-sure", topic: "mat-trigonometri", grade: 11, level: 3,
    ...K({ c: { min: 6, max: 10 }, i: { min: 1, max: 2 }, A: "2 * i", n: { min: 1, max: 3 }, j: { min: 1, max: 2 }, es: "c + pick(j, 1, -1) * A / 2", u: "pick(j, 4, 8)", x: "u * n", d1: "12 * n - x", d2: "pick(j, 2 * n, 7 * n)", d3: "6 * n", d4: "pick(j, 5, 11)" }, [],
      T("Bir limanda su derinliği, gece yarısından t saat sonra h(t) = {c} + {A} · sin(πt/6) metredir (açı radyan). Bir gemi limana yalnız derinlik en az {es} m iken girebiliyor. İlk {=12*n} saatte gemi toplam kaç saat boyunca girebilir (şekil)?",
        "The water depth in a harbour t hours after midnight is h(t) = {c} + {A} · sin(πt/6) metres (angle in radians). A ship can enter only while the depth is at least {es} m. For how many hours in total can it enter during the first {=12*n} hours (figure)?",
        "Die Wassertiefe in einem Hafen beträgt t Stunden nach Mitternacht h(t) = {c} + {A} · sin(πt/6) Meter (Bogenmaß). Ein Schiff kann nur einfahren, solange die Tiefe mindestens {es} m beträgt. Wie viele Stunden kann es in den ersten {=12*n} Stunden insgesamt einfahren (Abbildung)?"),
      S(["h(t) ≥ {es} koşulu sin(πt/6) ≥ {=(es-c)/A} demektir; 12 saatlik bir periyotta bu, πt/6 açısı için {=u/6}π genişliğinde bir bölümde, yani {u} saat sağlanır.", "İlk {=12*n} saatte {n} periyot vardır: {n} · {u} = {x} saat."],
        ["h(t) ≥ {es} means sin(πt/6) ≥ {=(es-c)/A}; in one 12-hour period this holds while πt/6 covers {=u/6}π, that is for {u} h.", "The first {=12*n} hours contain {n} period(s): {n} · {u} = {x} h."],
        ["h(t) ≥ {es} heißt sin(πt/6) ≥ {=(es-c)/A}; in einer Periode von 12 h gilt das auf einem Winkelbereich von {=u/6}π, also {u} h lang.", "Die ersten {=12*n} h enthalten {n} Periode(n): {n} · {u} = {x} h."]), { unit: SAAT, decimals: 2 }),
    // Kurgular: liman derinliği (sin, en az), sıcaklık (cos, en çok), pompa pistonu (değişken periyot), gündüz süresi (gün sayısı), yaylı kütle (iki yönlü uzaklık)
    scenarios: [
      {},
      K({ c: { min: 14, max: 22 }, i: { min: 2, max: 4 }, A: "2 * i", n: { min: 1, max: 3 }, j: { min: 1, max: 2 }, es: "c + pick(j, -1, 1) * A / 2", u: "pick(j, 8, 16)", x: "u * n", d1: "24 * n - x", d2: "4 * n", d3: "12 * n", d4: "pick(j, 16, 20)" }, [],
        T("Bir seradaki sıcaklık, saat 15.00'ten t saat sonra S(t) = {c} + {A} · cos(πt/12) °C'dir (açı radyan). İlk {=24*n} saatte sıcaklık toplam kaç saat boyunca en çok {es} °C olur (şekil)?",
          "The temperature in a greenhouse t hours after 3 p.m. is S(t) = {c} + {A} · cos(πt/12) °C (angle in radians). For how many hours in total during the first {=24*n} hours is the temperature at most {es} °C (figure)?",
          "Die Temperatur in einem Gewächshaus beträgt t Stunden nach 15 Uhr S(t) = {c} + {A} · cos(πt/12) °C (Bogenmaß). Wie viele Stunden liegt sie in den ersten {=24*n} Stunden insgesamt bei höchstens {es} °C (Abbildung)?"),
        S(["S(t) ≤ {es} koşulu cos(πt/12) ≤ {=(es-c)/A} demektir; 24 saatlik bir periyotta {u} saat sağlanır.", "İlk {=24*n} saatte {n} periyot vardır: {n} · {u} = {x} saat."],
          ["S(t) ≤ {es} means cos(πt/12) ≤ {=(es-c)/A}; in one 24-hour period this holds for {u} h.", "The first {=24*n} hours contain {n} period(s): {n} · {u} = {x} h."],
          ["S(t) ≤ {es} heißt cos(πt/12) ≤ {=(es-c)/A}; in einer Periode von 24 h gilt das {u} h lang.", "Die ersten {=24*n} h enthalten {n} Periode(n): {n} · {u} = {x} h."]), { unit: SAAT }),
      K({ c: { min: 10, max: 18 }, i: { min: 1, max: 3 }, A: "2 * i", g: { min: 1, max: 4 }, k: "3 * g", m: { min: 3, max: 5 }, W: "2 * k * m", es: "c + A / 2", x: "2 * k * m / 3", d1: "W - x", d2: "W / 2", d3: "2 * k / 3", d4: "5 * k / 6" }, [],
        T("Bir pompada pistonun silindir tabanından yüksekliği, t saniye anında y(t) = {c} + {A} · sin(πt/{k}) cm'dir (açı radyan). Piston {es} cm ve daha yüksekteyken üst vana açık kalıyor. İlk {W} saniyede vana toplam kaç saniye açık kalır (şekil)?",
          "The height of a pump piston above the bottom of its cylinder at time t (seconds) is y(t) = {c} + {A} · sin(πt/{k}) cm (angle in radians). The upper valve is open while the piston is {es} cm high or higher. For how many seconds in total is it open during the first {W} seconds (figure)?",
          "Die Höhe eines Pumpenkolbens über dem Zylinderboden beträgt zur Zeit t (Sekunden) y(t) = {c} + {A} · sin(πt/{k}) cm (Bogenmaß). Das obere Ventil ist offen, solange der Kolben {es} cm hoch oder höher steht. Wie viele Sekunden ist es in den ersten {W} Sekunden insgesamt offen (Abbildung)?"),
        S(["sin(πt/{k}) ≥ 1/2 koşulu açı π/6 ile 5π/6 arasındayken sağlanır: bir periyotta ({=2*k} s) {=2*k/3} s.", "{W} saniyede {m} periyot vardır: {m} · {=2*k/3} = {x} s."],
          ["sin(πt/{k}) ≥ 1/2 holds while the angle is between π/6 and 5π/6: {=2*k/3} s in one period of {=2*k} s.", "{W} s contain {m} periods: {m} · {=2*k/3} = {x} s."],
          ["sin(πt/{k}) ≥ 1/2 gilt für Winkel zwischen π/6 und 5π/6: {=2*k/3} s je Periode von {=2*k} s.", "{W} s enthalten {m} Perioden: {m} · {=2*k/3} = {x} s."]), { unit: SN }),
      K({ A: { min: 2, max: 4 }, n: { min: 1, max: 4 }, j: { min: 1, max: 2 }, es: "12 + pick(j, 1, -1) * A / 2", u: "pick(j, 120, 240)", x: "u * n", d1: "360 * n - x", d2: "180 * n", d3: "pick(j, 60 * n, 210 * n)", d4: "pick(j, 150, 330)" }, [],
        T("Bir kentte 21 Mart'tan d gün sonraki gündüz süresi G(d) = 12 + {A} · sin(πd/180) saat ile modelleniyor (1 yıl 360 gün alınacak, açı radyan). {n} yıl boyunca (0 ≤ d ≤ {=360*n}) kaç günlük bir sürede gündüz en az {es} saattir (şekil)?",
          "In a town, the length of daylight d days after 21 March is modelled by G(d) = 12 + {A} · sin(πd/180) hours (take 1 year = 360 days; angle in radians). Over {n} year(s) (0 ≤ d ≤ {=360*n}), for how many days is there at least {es} hours of daylight (figure)?",
          "In einer Stadt wird die Tageslänge d Tage nach dem 21. März durch G(d) = 12 + {A} · sin(πd/180) Stunden beschrieben (1 Jahr = 360 Tage, Bogenmaß). An wie vielen Tagen innerhalb von {n} Jahr(en) (0 ≤ d ≤ {=360*n}) ist es mindestens {es} Stunden hell (Abbildung)?"),
        S(["G(d) ≥ {es} koşulu sin(πd/180) ≥ {=(es-12)/A} demektir; 360 günlük bir periyotta {u} gün sağlanır.", "{n} yılda: {n} · {u} = {x} gün."],
          ["G(d) ≥ {es} means sin(πd/180) ≥ {=(es-12)/A}; in one 360-day period this holds on {u} days.", "In {n} year(s): {n} · {u} = {x} days."],
          ["G(d) ≥ {es} heißt sin(πd/180) ≥ {=(es-12)/A}; in einer Periode von 360 Tagen gilt das an {u} Tagen.", "In {n} Jahr(en): {n} · {u} = {x} Tage."]), { unit: GUN }),
      K({ i: { min: 2, max: 5 }, A: "2 * i", g: { min: 1, max: 3 }, k: "3 * g", m: { min: 3, max: 5 }, W: "2 * k * m", x: "4 * k * m / 3", d1: "x / 2", d2: "W / 2", d3: "4 * k / 3", d4: "k" }, [],
        T("Bir yaya asılı cismin denge konumuna göre yeri, t saniye anında y(t) = {A} · cos(πt/{k}) cm'dir (açı radyan). İlk {W} saniyede cisim toplam kaç saniye boyunca denge konumundan en az {=A/2} cm uzakta olur (şekil)?",
          "The position of a mass on a spring relative to equilibrium at time t (seconds) is y(t) = {A} · cos(πt/{k}) cm (angle in radians). For how many seconds in total during the first {W} seconds is the mass at least {=A/2} cm from equilibrium (figure)?",
          "Die Lage eines Federpendels gegenüber der Ruhelage beträgt zur Zeit t (Sekunden) y(t) = {A} · cos(πt/{k}) cm (Bogenmaß). Wie viele Sekunden ist der Körper in den ersten {W} Sekunden insgesamt mindestens {=A/2} cm von der Ruhelage entfernt (Abbildung)?"),
        S(["Uzaklık koşulu |cos(πt/{k})| ≥ 1/2'dir: cos ≥ 1/2 ya da cos ≤ −1/2. Bir periyotta ({=2*k} s) toplam {=4*k/3} s sağlanır.", "{W} saniyede {m} periyot vardır: {m} · {=4*k/3} = {x} s."],
          ["The condition is |cos(πt/{k})| ≥ 1/2, so cos ≥ 1/2 or cos ≤ −1/2: {=4*k/3} s in one period of {=2*k} s.", "{W} s contain {m} periods: {m} · {=4*k/3} = {x} s."],
          ["Bedingung |cos(πt/{k})| ≥ 1/2, also cos ≥ 1/2 oder cos ≤ −1/2: {=4*k/3} s je Periode von {=2*k} s.", "{W} s enthalten {m} Perioden: {m} · {=4*k/3} = {x} s."]), { unit: SN }),
    ],
  });
})();
