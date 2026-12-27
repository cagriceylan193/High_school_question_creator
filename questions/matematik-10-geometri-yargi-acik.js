// MATEMATİK · 10. sınıf, geometri: üçgende yardımcı eleman yargıları, tasarım problemleri (açık uçlu) ve alan parçalama (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi ölçekli şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-10-geometri-yargi-acik.js noktaları koordinata yerleştirip ölçerek ve alanları sayarak hesaplar.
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
  const M2 = { unit: "m²" };

  // ---------- şekil yardımcısı: matematik koordinatlı noktaları ölçekleyip çizer ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const geo = (f, P, o) => {
    const ps = Object.values(P), xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
    const k = Math.min(214 / w, (o.boy || 156) / h), H = Math.round(k * h) + 56 + (o.ek || 0), ox = 160 - (k * w) / 2;
    const Q = (p) => { const q = typeof p === "string" ? P[p] : p; return [ox + k * (q[0] - x0), H - 28 - (o.ek || 0) - k * (q[1] - y0)]; };
    const s = f.svg(320, H);
    for (const d of o.dolgu || []) s.add(f.poly(d.map(Q), "liq"));
    for (const [a, b, cls] of o.cizgi || []) { const A = Q(a), B = Q(b); s.add(f.line(A[0], A[1], B[0], B[1], cls || "ln thick")); }
    for (const [v, u, w2] of o.dik || []) {
      const V = Q(v), n = (t) => { const q = Q(t), d = Math.hypot(q[0] - V[0], q[1] - V[1]); return [(9 * (q[0] - V[0])) / d, (9 * (q[1] - V[1])) / d]; }, a = n(u), b = n(w2);
      s.add(f.polyline([[V[0] + a[0], V[1] + a[1]], [V[0] + a[0] + b[0], V[1] + a[1] + b[1]], [V[0] + b[0], V[1] + b[1]]], "thin"));
    }
    const names = o.ad || Object.keys(P);
    const g = [ps.reduce((t, p) => t + Q(p)[0], 0) / ps.length, ps.reduce((t, p) => t + Q(p)[1], 0) / ps.length];
    for (const n of names) {
      const q = Q(n), d = (o.yon && o.yon[n]) || (() => { const vx = q[0] - g[0], vy = q[1] - g[1], l = Math.hypot(vx, vy) || 1; return [vx / l, vy / l]; })();
      s.add(f.circle(q[0], q[1], 3, "dot"), et(f, q[0] + 13 * d[0], q[1] + (d[1] < -0.7 ? 17 : 13) * d[1] + 4, n));
    }
    // ölçü yazısı: parçanın ortasında, yan = [nx, ny] birim yönünde
    for (const [a, b, yazi, yan, t] of o.olcu || []) {
      const A = Q(a), B = Q(b), m = [A[0] + (B[0] - A[0]) * (t || 0.5), A[1] + (B[1] - A[1]) * (t || 0.5)];
      let n = yan;
      if (!n) { const l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; n = [-(B[1] - A[1]) / l, (B[0] - A[0]) / l]; if (n[0] * (m[0] - g[0]) + n[1] * (m[1] - g[1]) < 0) n = [-n[0], -n[1]]; }
      s.add(et(f, m[0] + 11 * n[0], m[1] + 11 * n[1] + 4, yazi, { size: 11, a: n[0] > 0.45 ? "start" : n[0] < -0.45 ? "end" : "middle" }));
    }
    s.Q = Q; s.k = k;
    return s;
  };
  const kenar = (...ad) => ad.map((a, i) => [a, ad[(i + 1) % ad.length]]);
  const orta = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  const ara = (A, B, t) => [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])];
  // kenarları a = |BC|, b = |AC|, c = |AB| olan üçgen
  const ucgen = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };

  const SEKIL = {};
  const sekilli = (t) => { const fg = SEKIL[t.id]; t.figure = fg[0]; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i]; }); return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, topic: "mat-geometri", ...t }));

  // ---------- 4) Yardımcı elemanlar: yargı ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps) => ({ vars: { ...vars, ...FL }, where, text, statements, steps });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const sb = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  SEKIL["mat-10-yardimci-eleman-yargi"] = [
    (v, f) => {
      const A = [0, 4 * v.p], B2 = [0, 0], C = [3 * v.p, 0], M = orta(A, C), G = ara(B2, M, 2 / 3);
      return geo(f, { A, B: B2, C, M, G }, { cizgi: [...kenar("A", "B", "C"), ["B", "M", "ln"]], dik: [["B", "A", "C"]], yon: { M: [0.8, -0.6], G: [-0.9, -0.3] },
        olcu: [["A", "B", 4 * v.p + " cm", [-1, 0]], ["B", "C", 3 * v.p + " cm", [0, 1]]] });
    },
    (v, f) => {
      const P = ucgen(v.a, v.b, v.c), D = ara(P.B, P.C, v.c / (v.b + v.c));
      return geo(f, { ...P, D }, { cizgi: [...kenar("A", "B", "C"), ["A", "D", "ln"]], yon: { D: [0, 1] },
        olcu: [["A", "B", v.c + " cm"], ["A", "C", v.b + " cm"], ["B", "C", v.a + " cm", [0, 1.5], v.c < v.b ? 0.76 : 0.24]] });
    },
    (v, f) => {
      const A = [v.p, v.h], B2 = [0, 0], C = [v.p + v.q, 0], H = [v.p, 0];
      return geo(f, { A, B: B2, C, H }, { cizgi: [...kenar("A", "B", "C"), ["A", "H", "ln"]], dik: [["H", "A", "C"]], yon: { H: [0, 0.9] }, ek: 12,
        olcu: [["A", "H", v.h + " cm", [v.q > v.p ? 1 : -1, 0], 0.62], ["B", "H", v.p + " cm", [0, 2]], ["H", "C", v.q + " cm", [0, 2]]] });
    },
    (v, f) => {
      const u = v.u * v.k, h = v.h * v.k, A = [u, h], B2 = [0, 0], C = [2 * u, 0], O = [u, h - v.R * v.k], Hm = [u, 0];
      const s = geo(f, { A, B: B2, C, O, H: Hm }, { ad: ["A", "B", "C", "O"], cizgi: [...kenar("A", "B", "C"), ["A", "H", "dash"], ["B", "O", "ln"], ["O", "C", "ln"]], dik: [["H", "A", "C"]], yon: { O: [0.9, -0.4] },
        olcu: [["B", "C", 2 * u + " cm", [0, 1]]] });
      const qa = s.Q("A"), qb = s.Q("B"), x = qb[0] - 12;
      s.add(f.line(x, qa[1], x, qb[1], "thin"), f.line(x - 4, qa[1], x + 4, qa[1], "thin"), f.line(x - 4, qb[1], x + 4, qb[1], "thin"), et(f, x - 6, (qa[1] + qb[1]) / 2, h + " cm", { a: "end", size: 11 }));
      return s;
    },
    (v, f) => {
      const P = ucgen(v.a * v.k, v.b * v.k, v.c * v.k), D = orta(P.A, P.B), E = orta(P.A, P.C), F = orta(P.B, P.C);
      return geo(f, { ...P, D, E, F }, { cizgi: [...kenar("A", "B", "C"), ...kenar("D", "E", "F").map((s) => [...s, "ln"])], yon: { F: [0, 1], D: [-0.9, -0.4], E: [0.9, -0.4] },
        olcu: [["B", "C", v.a * v.k + " cm", [0, 1.5], 0.25]] });
    },
  ];
  const HPQ = "pick(i, 12, 12, 15, 8, 12, 24, 24, 8, 12, 12)", PP = "pick(i, 9, 16, 8, 6, 5, 10, 32, 15, 9, 35)", QQ = "pick(i, 5, 5, 20, 15, 35, 45, 7, 6, 35, 16)";
  const CC = "pick(i, 15, 20, 17, 10, 13, 26, 40, 17, 15, 37)", BB = "pick(i, 13, 13, 25, 17, 37, 51, 25, 10, 37, 20)";
  const YE = [
    yargi({ p: { min: 1, max: 30 } }, [],
      T("B açısı dik olan ABC üçgeninde |AB| = {=4*p} cm, |BC| = {=3*p} cm'dir. M noktası [AC] kenarının orta noktası, G ise üçgenin ağırlık merkezidir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "In triangle ABC with a right angle at B, |AB| = {=4*p} cm and |BC| = {=3*p} cm. M is the midpoint of [AC] and G is the centroid (figure). Examine the statements below.",
        "Im Dreieck ABC mit rechtem Winkel bei B ist |AB| = {=4*p} cm und |BC| = {=3*p} cm. M ist der Mittelpunkt von [AC], G der Schwerpunkt (Abbildung). Prüfe die folgenden Aussagen."),
      [B(`|BM| = {=(7-2*s1)*p/2:k} cm olur.`, "|BM| = {=(7-2*s1)*p/2:k} cm.", "Es gilt |BM| = {=(7-2*s1)*p/2:k} cm.", "s1 == 1"),
        B("|BG| = {=5*p*(1+s2)/6:k} cm olur.", "|BG| = {=5*p*(1+s2)/6:k} cm.", "Es gilt |BG| = {=5*p*(1+s2)/6:k} cm.", "s2 == 1"),
        B("ABM üçgeninin alanı {=(2+s3)*p*p} cm² olur.", "The area of triangle ABM is {=(2+s3)*p*p} cm².", "Die Fläche des Dreiecks ABM ist {=(2+s3)*p*p} cm².", "s3 == 1")],
      L3(["|AC| = {=5*p} cm; dik üçgende hipotenüse ait kenarortay hipotenüsün yarısıdır: |BM| = {=5*p/2:k} cm.", "G, kenarortayı köşeden 2 : 1 oranında böler: |BG| = {=5*p/3:k} cm.", "Kenarortay alanı ikiye böler: A(ABM) = {=6*p*p} ÷ 2 = {=3*p*p} cm²."],
        ["|AC| = {=5*p} cm; the median to the hypotenuse is half of it: |BM| = {=5*p/2:k} cm.", "G divides the median 2 : 1 from the vertex: |BG| = {=5*p/3:k} cm.", "A median halves the area: A(ABM) = {=6*p*p} ÷ 2 = {=3*p*p} cm²."],
        ["|AC| = {=5*p} cm; die Seitenhalbierende zur Hypotenuse ist halb so lang: |BM| = {=5*p/2:k} cm.", "G teilt die Seitenhalbierende vom Eckpunkt aus 2 : 1: |BG| = {=5*p/3:k} cm.", "Sie halbiert die Fläche: A(ABM) = {=6*p*p} ÷ 2 = {=3*p*p} cm²."])),
    yargi({ i: { min: 1, max: 8 }, k: { min: 1, max: 4 }, c: "k * pick(i, 6, 8, 9, 10, 12, 12, 15, 9)", b: "k * pick(i, 9, 12, 6, 15, 8, 18, 10, 15)", a: "k * pick(i, 10, 15, 10, 20, 15, 20, 20, 16)" }, ["b != c"],
      T("ABC üçgeninde |AB| = {c} cm, |AC| = {b} cm ve |BC| = {a} cm'dir. [AD], A açısının açıortayıdır (şekil). Aşağıdaki yargıları inceleyiniz.",
        "In triangle ABC, |AB| = {c} cm, |AC| = {b} cm and |BC| = {a} cm. [AD] bisects angle A (figure). Examine the statements below.",
        "Im Dreieck ABC ist |AB| = {c} cm, |AC| = {b} cm und |BC| = {a} cm. [AD] halbiert den Winkel bei A (Abbildung). Prüfe die folgenden Aussagen."),
      [B("|BD| = {=a*(s1*c + (1-s1)*b)/(b+c):k} cm olur.", "|BD| = {=a*(s1*c + (1-s1)*b)/(b+c):k} cm.", "Es gilt |BD| = {=a*(s1*c + (1-s1)*b)/(b+c):k} cm.", "s1 == 1"),
        B("ABD üçgeninin alanının ADC üçgeninin alanına oranı {=(s2*c + (1-s2)*b)/(s2*b + (1-s2)*c):k} olur.", "The ratio of the area of ABD to that of ADC is {=(s2*c + (1-s2)*b)/(s2*b + (1-s2)*c):k}.", "Das Verhältnis der Flächen ABD zu ADC ist {=(s2*c + (1-s2)*b)/(s2*b + (1-s2)*c):k}.", "s2 == 1"),
        B(`D noktasının [AB] ve [AC] kenarlarına uzaklıkları ${sb("s3", "birbirine eşittir", "birbirinden farklıdır")}.`, `The distances from D to [AB] and [AC] are ${sb("s3", "equal", "different")}.`, `Die Abstände von D zu [AB] und [AC] sind ${sb("s3", "gleich", "verschieden")}.`, "s3 == 1")],
      L3(["Açıortay teoremi: |BD| : |DC| = {c} : {b}, buradan |BD| = {=a*c/(b+c):k} cm.", "İki üçgenin A köşesinden inen yükseklikleri aynıdır: alanlar oranı |BD| : |DC| = {=c/b:k}.", "Açıortay üzerindeki her nokta açının kollarına eşit uzaklıktadır."],
        ["Angle bisector theorem: |BD| : |DC| = {c} : {b}, so |BD| = {=a*c/(b+c):k} cm.", "Both triangles share the altitude from A: the area ratio is |BD| : |DC| = {=c/b:k}.", "Every point of a bisector is equidistant from the arms of the angle."],
        ["Winkelhalbierendensatz: |BD| : |DC| = {c} : {b}, also |BD| = {=a*c/(b+c):k} cm.", "Beide Dreiecke haben dieselbe Höhe von A: Flächenverhältnis |BD| : |DC| = {=c/b:k}.", "Jeder Punkt der Winkelhalbierenden hat gleichen Abstand zu beiden Schenkeln."])),
    yargi({ i: { min: 1, max: 10 }, m: { min: 1, max: 4 }, h: "m * " + HPQ, p: "m * " + PP, q: "m * " + QQ, c: "m * " + CC, b: "m * " + BB }, ["h * h != p * q"],
      T("ABC üçgeninde [AH], [BC] kenarına ait yüksekliktir; |AH| = {h} cm, |BH| = {p} cm ve |HC| = {q} cm'dir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "In triangle ABC, [AH] is the altitude to [BC]; |AH| = {h} cm, |BH| = {p} cm and |HC| = {q} cm (figure). Examine the statements below.",
        "Im Dreieck ABC ist [AH] die Höhe zu [BC]; |AH| = {h} cm, |BH| = {p} cm und |HC| = {q} cm (Abbildung). Prüfe die folgenden Aussagen."),
      [B("|AB| = {=s1*c + (1-s1)*(h+p)} cm olur.", "|AB| = {=s1*c + (1-s1)*(h+p)} cm.", "Es gilt |AB| = {=s1*c + (1-s1)*(h+p)} cm.", "s1 == 1"),
        B(`BAC açısı ${sb("s2", "dar", "geniş")} açıdır.`, `Angle BAC is ${sb("s2", "acute", "obtuse")}.`, `Der Winkel BAC ist ${sb("s2", "spitz", "stumpf")}.`, "(s2 == 1 && h * h > p * q) || (s2 == 0 && h * h < p * q)"),
        B("ABH üçgeninin alanının AHC üçgeninin alanına oranı {=(s3*p*q + (1-s3)*p*p)/(q*q):k} olur.", "The ratio of the area of ABH to that of AHC is {=(s3*p*q + (1-s3)*p*p)/(q*q):k}.", "Das Verhältnis der Flächen ABH zu AHC ist {=(s3*p*q + (1-s3)*p*p)/(q*q):k}.", "s3 == 1")],
      L3(["Pisagor: |AB|² = {h}² + {p}² = {=h*h+p*p}, |AB| = {c} cm.", "|AB|² + |AC|² = {=c*c+b*b}, |BC|² = {=(p+q)*(p+q)}; A açısı {if:h * h > p * q|dar|geniş} açıdır.", "Ortak yükseklik: alanlar oranı |BH| : |HC| = {=p/q:k}."],
        ["Pythagoras: |AB|² = {h}² + {p}² = {=h*h+p*p}, |AB| = {c} cm.", "|AB|² + |AC|² = {=c*c+b*b}, |BC|² = {=(p+q)*(p+q)}; angle A is {if:h * h > p * q|acute|obtuse}.", "Common altitude: the area ratio is |BH| : |HC| = {=p/q:k}."],
        ["Pythagoras: |AB|² = {h}² + {p}² = {=h*h+p*p}, |AB| = {c} cm.", "|AB|² + |AC|² = {=c*c+b*b}, |BC|² = {=(p+q)*(p+q)}; der Winkel bei A ist {if:h * h > p * q|spitz|stumpf}.", "Gemeinsame Höhe: Flächenverhältnis |BH| : |HC| = {=p/q:k}."])),
    yargi({ i: { min: 1, max: 6 }, k: { min: 2, max: 6 }, u: "pick(i, 3, 4, 8, 12, 5, 6)", h: "pick(i, 9, 8, 16, 18, 25, 18)", R: "pick(i, 5, 5, 10, 13, 13, 10)" }, ["h * k <= 100"],
      T("|AB| = |AC| olan ABC üçgeninde |BC| = {=2*u*k} cm ve tabana ait yükseklik {=h*k} cm'dir. O noktası kenar orta dikmelerin kesim noktasıdır (şekil). Aşağıdaki yargıları inceleyiniz.",
        "In triangle ABC with |AB| = |AC|, |BC| = {=2*u*k} cm and the altitude to the base is {=h*k} cm. O is the point where the perpendicular bisectors meet (figure). Examine the statements below.",
        "Im Dreieck ABC mit |AB| = |AC| ist |BC| = {=2*u*k} cm und die Höhe zur Basis {=h*k} cm. O ist der Schnittpunkt der Mittelsenkrechten (Abbildung). Prüfe die folgenden Aussagen."),
      [B("O noktasının B köşesine uzaklığı {=(s1*R + (1-s1)*2*h/3)*k:k} cm olur.", "The distance from O to vertex B is {=(s1*R + (1-s1)*2*h/3)*k:k} cm.", "Der Abstand von O zur Ecke B ist {=(s1*R + (1-s1)*2*h/3)*k:k} cm.", "s1 == 1"),
        B("O noktasının [BC] kenarına uzaklığı {=(s2*(h-R) + (1-s2)*h/3)*k:k} cm olur.", "The distance from O to side [BC] is {=(s2*(h-R) + (1-s2)*h/3)*k:k} cm.", "Der Abstand von O zur Seite [BC] ist {=(s2*(h-R) + (1-s2)*h/3)*k:k} cm.", "s2 == 1"),
        B(`O noktasının A köşesine uzaklığı, [BC] kenarına uzaklığından ${sb("s3", "büyüktür", "küçüktür")}.`, `O is ${sb("s3", "farther from", "closer to")} vertex A than side [BC].`, `O ist von der Ecke A ${sb("s3", "weiter entfernt", "weniger weit entfernt")} als von der Seite [BC].`, "s3 == 1")],
      L3(["O köşelere eşit uzaklıktadır: |OA| = |OB| = R. Dik üçgenden R² = ({=h*k} − R)² + {=u*k}², R = {=R*k} cm.", "O'nun tabana uzaklığı = {=h*k} − {=R*k} = {=(h-R)*k} cm.", "|OA| = {=R*k} cm, tabana uzaklık {=(h-R)*k} cm."],
        ["O is equidistant from the vertices: |OA| = |OB| = R. From the right triangle R² = ({=h*k} − R)² + {=u*k}², R = {=R*k} cm.", "Distance from O to the base = {=h*k} − {=R*k} = {=(h-R)*k} cm.", "|OA| = {=R*k} cm, distance to the base {=(h-R)*k} cm."],
        ["O ist von den Ecken gleich weit entfernt: |OA| = |OB| = R. Im rechtwinkligen Dreieck gilt R² = ({=h*k} − R)² + {=u*k}², R = {=R*k} cm.", "Abstand von O zur Basis = {=h*k} − {=R*k} = {=(h-R)*k} cm.", "|OA| = {=R*k} cm, Abstand zur Basis {=(h-R)*k} cm."])),
    yargi({ i: { min: 1, max: 5 }, k: { values: [2, 4, 6, 8, 10, 12] }, a: "pick(i, 14, 21, 9, 25, 28, 15)", b: "pick(i, 13, 20, 10, 17, 17, 13)", c: "pick(i, 15, 13, 17, 26, 25, 4)", h: "pick(i, 12, 12, 8, 24, 15, 3.2)", S0: "a * h / 2" }, [],
      T("Kenar uzunlukları |BC| = {=a*k} cm, |AC| = {=b*k} cm ve |AB| = {=c*k} cm olan ABC üçgeninde D, E, F noktaları sırasıyla [AB], [AC], [BC] kenarlarının orta noktalarıdır; ABC üçgeninin alanı {=S0*k*k} cm²'dir (şekil). Aşağıdaki yargıları inceleyiniz.",
        "In triangle ABC with |BC| = {=a*k} cm, |AC| = {=b*k} cm and |AB| = {=c*k} cm, the points D, E, F are the midpoints of [AB], [AC] and [BC]; the area of ABC is {=S0*k*k} cm² (figure). Examine the statements below.",
        "Im Dreieck ABC mit |BC| = {=a*k} cm, |AC| = {=b*k} cm und |AB| = {=c*k} cm sind D, E, F die Mittelpunkte von [AB], [AC], [BC]; die Fläche von ABC beträgt {=S0*k*k} cm² (Abbildung). Prüfe die folgenden Aussagen."),
      [B("|DE| = {=a*k*(s1*3 + (1-s1)*4)/6:k} cm olur.", "|DE| = {=a*k*(s1*3 + (1-s1)*4)/6:k} cm.", "Es gilt |DE| = {=a*k*(s1*3 + (1-s1)*4)/6:k} cm.", "s1 == 1"),
        B("DEF üçgeninin çevresi {=(a+b+c)*k/(4-2*s2):k} cm olur.", "The perimeter of triangle DEF is {=(a+b+c)*k/(4-2*s2):k} cm.", "Der Umfang des Dreiecks DEF ist {=(a+b+c)*k/(4-2*s2):k} cm.", "s2 == 1"),
        B("ADE üçgeninin alanı {=S0*k*k/(2+2*s3):k} cm² olur.", "The area of triangle ADE is {=S0*k*k/(2+2*s3):k} cm².", "Die Fläche des Dreiecks ADE ist {=S0*k*k/(2+2*s3):k} cm².", "s3 == 1")],
      L3(["Orta taban, karşı kenarın yarısıdır: |DE| = {=a*k/2} cm.", "DEF kenarları ana kenarların yarısıdır: çevre = {=(a+b+c)*k/2} cm.", "ADE, ABC ile 1 : 2 oranında benzerdir: alanı {=S0*k*k} ÷ 4 = {=S0*k*k/4:k} cm²."],
        ["A midsegment is half the opposite side: |DE| = {=a*k/2} cm.", "The sides of DEF are half those of ABC: perimeter = {=(a+b+c)*k/2} cm.", "ADE is similar to ABC with ratio 1 : 2: area {=S0*k*k} ÷ 4 = {=S0*k*k/4:k} cm²."],
        ["Die Mittellinie ist halb so lang wie die Gegenseite: |DE| = {=a*k/2} cm.", "Die Seiten von DEF sind halb so lang: Umfang = {=(a+b+c)*k/2} cm.", "ADE ist zu ABC im Verhältnis 1 : 2 ähnlich: Fläche {=S0*k*k} ÷ 4 = {=S0*k*k/4:k} cm²."])),
  ];
  add({ id: "mat-10-yardimci-eleman-yargi", type: "statements", level: 2, ...YE[0], scenarios: [{}, ...YE.slice(1)] });

  // ---------- 5) Geometri tasarım (açık uçlu) ----------
  const N = (points, o) => ({ kind: "number", points, unit: "", kesir: false, decimals: undefined, partial: undefined, ...o });
  const TX = (text, model, r1, r2, r3) => ({ kind: "text", points: 3, text, model, rubric: [{ points: 1, text: r1 }, { points: 1, text: r2 }, { points: 1, text: r3 }] });
  const SOR = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const metin = (tr, en, de) => T(tr + " " + SOR[0], en + " " + SOR[1], de + " " + SOR[2]);
  SEKIL["yazili-mat-10-geometri-tasarim"] = [
    // park
    (v, f) => {
      const a = v.a * v.k, b = v.b * v.k, c = Math.hypot(a, b), bh = (a * a) / c, A = [(a * a) / c, (a * b) / c], B2 = [0, 0], C = [c, 0], H = [bh, 0];
      return geo(f, { A, B: B2, C, H }, { dolgu: [["A", "B", "C"]], cizgi: [...kenar("A", "B", "C"), ["A", "H", "dash"]], dik: [["H", "A", "C"]], yon: { H: [0, 1] },
        olcu: [["A", "B", a + " m"], ["A", "C", b + " m"]] });
    },
    // çatı makası
    (v, f) => {
      const u = v.u * v.k, h = v.h * v.k, A = [u, h], B2 = [0, 0], C = [2 * u, 0], M = [u, 0], t = (u * u) / (u * u + h * h), D = ara(B2, A, t), E = ara(C, A, t);
      return geo(f, { A, B: B2, C, M, D, E }, { boy: 130, ad: ["A", "B", "C", "M"], cizgi: [...kenar("A", "B", "C"), ["A", "M", "ln"], ["M", "D", "ln"], ["M", "E", "ln"]], yon: { M: [0, 1] },
        olcu: [["B", "M", u + " dm", [0, 1]], ["A", "M", h + " dm", [1, 0], 0.4]] });
    },
    // uçurtma
    (v, f) => {
      const p = v.p * v.k, q = v.q * v.k, s = v.s * v.k, P = { A: [s, p + q], B: [0, q], C: [s, 0], D: [2 * s, q], O: [s, q] };
      return geo(f, P, { boy: 190, dolgu: [["A", "B", "C", "D"]], cizgi: [...kenar("A", "B", "C", "D"), ["A", "C", "ln"], ["B", "D", "ln"]], dik: [["O", "A", "D"]], yon: { O: [-0.8, 0.7] },
        olcu: [["A", "O", p + " cm", [1, 0]], ["O", "C", q + " cm", [1, 0]], ["O", "D", s + " cm", [0, 1]]] });
    },
    // bayrak
    (v, f) => {
      const h = 2 * v.hh * v.k, t = v.t * v.k, w = v.w * v.k, P = { A: [0, h], B: [0, 0], C: [w, 0], D: [w, h], E: [t, h / 2] };
      const s = geo(f, P, { boy: 150, ad: ["E"], dolgu: [["A", "B", "E"]], cizgi: [...kenar("A", "B", "C", "D"), ["A", "E", "ln"], ["B", "E", "ln"]], yon: { E: [1, 0] },
        olcu: [["A", "B", h + " cm", [-1, 0], 0.75], ["B", "C", w + " cm", [0, 1]]] });
      const M = s.Q([0, h / 2]), E = s.Q("E");
      s.add(f.line(M[0], M[1], E[0], E[1], "dash"), et(f, (M[0] + E[0]) / 2, M[1] - 6, t + " cm", { size: 11 }));
      return s;
    },
    // köprü kirişi
    (v, f) => {
      const s0 = v.s, P = {}, cizgi = [];
      for (let i = 0; i <= v.n; i++) P["b" + i] = [i * s0, 0];
      for (let i = 0; i < v.n; i++) P["t" + i] = [(i + 0.5) * s0, (s0 * Math.sqrt(3)) / 2];
      for (let i = 0; i < v.n; i++) cizgi.push(["b" + i, "b" + (i + 1)], ["b" + i, "t" + i], ["t" + i, "b" + (i + 1)]);
      for (let i = 0; i + 1 < v.n; i++) cizgi.push(["t" + i, "t" + (i + 1)]);
      return geo(f, P, { ad: [], cizgi, olcu: [["b0", "b1", s0 + " m", [0, 1]]] });
    },
  ];
  const PARK = {
    vars: { j: { min: 1, max: 7 }, k: "1", a: "pick(j, 15, 30, 45, 60, 65, 75, 120)", b: "pick(j, 20, 40, 60, 80, 156, 100, 160)", c: "pick(j, 25, 50, 75, 100, 169, 125, 200)", h: "pick(j, 12, 24, 36, 48, 60, 60, 96)", f: { values: [200, 250, 300, 350, 400, 450] } },
    where: [],
    text: metin("A köşesi dik olan ABC üçgeni biçimindeki bir parkta |AB| = {a} m ve |AC| = {b} m'dir. A köşesinden [BC] kenarına en kısa olacak biçimde bir yürüyüş yolu yapılacaktır (şekil).",
      "A park has the shape of a triangle ABC with a right angle at A, |AB| = {a} m and |AC| = {b} m. A walking path as short as possible is built from corner A to side [BC] (figure).",
      "Ein Park hat die Form eines Dreiecks ABC mit rechtem Winkel bei A, |AB| = {a} m und |AC| = {b} m. Von der Ecke A wird ein möglichst kurzer Spazierweg zur Seite [BC] angelegt (Abbildung)."),
    parts: [
      N(2, { unit: "m", answer: "c", text: T("[BC] kenarı kaç metredir?", "How long is side [BC], in metres?", "Wie lang ist die Seite [BC] in Metern?"),
        solution: T("|BC|² = {a}² + {b}² = {=c*c}, |BC| = {c} m.", "|BC|² = {a}² + {b}² = {=c*c}, |BC| = {c} m.", "|BC|² = {a}² + {b}² = {=c*c}, |BC| = {c} m.") }),
      N(2, { unit: "m", answer: "h", text: T("Yürüyüş yolunun ([AH]) uzunluğu kaç metredir?", "How long is the walking path ([AH]), in metres?", "Wie lang ist der Spazierweg ([AH]) in Metern?"),
        solution: T("Alan iki türlü yazılır: {a} · {b} = {c} · |AH|, |AH| = {h} m.", "Write the area twice: {a} · {b} = {c} · |AH|, |AH| = {h} m.", "Fläche auf zwei Arten: {a} · {b} = {c} · |AH|, |AH| = {h} m.") }),
      N(2, { unit: "TL", answer: "h * f", text: T("Yolun metresi {f} TL'ye döşenirse maliyet kaç TL olur?", "If paving the path costs {f} TL per metre, what is the total cost in TL?", "Was kostet der Weg in TL, wenn ein Meter {f} TL kostet?"),
        solution: T("{h} · {f} = {=h*f} TL.", "{h} · {f} = {=h*f} TL.", "{h} · {f} = {=h*f} TL.") }),
      N(3, { unit: "m²", answer: "a * a / c * h / 2", text: T("Yolun böldüğü parklardan ABH bölümünün alanı kaç m²'dir?", "What is the area of the part ABH, in m²?", "Wie groß ist die Fläche des Teils ABH in m²?"),
        solution: T("|BH| = {a}² ÷ {c} = {=a*a/c} m; alan = {=a*a/c} · {h} ÷ 2 = {=a*a*h/(2*c)} m².", "|BH| = {a}² ÷ {c} = {=a*a/c} m; area = {=a*a/c} · {h} ÷ 2 = {=a*a*h/(2*c)} m².", "|BH| = {a}² ÷ {c} = {=a*a/c} m; Fläche = {=a*a/c} · {h} ÷ 2 = {=a*a*h/(2*c)} m².") }),
      TX(T("Yol, [AH] yerine A'dan [BC] kenarının orta noktasına yapılsaydı parkın iki bölümünün alanları ve yolun uzunluğu nasıl değişirdi? Gerekçenizi yazınız.", "If the path ran from A to the midpoint of [BC] instead of along [AH], how would the two areas and the path length change? Justify.", "Wie würden sich die beiden Flächen und die Weglänge ändern, wenn der Weg statt [AH] von A zum Mittelpunkt von [BC] führte? Begründe."),
        T("Orta noktaya giden yol kenarortaydır: iki bölümün tabanları eşit, yükseklikleri {h} m ile aynıdır, alanları da eşit olur ({=a*b/4} m²). Uzunluğu {c} ÷ 2 = {=c/2} m'dir; {=c/2} &gt; {h} olduğundan yol uzar, çünkü bir noktanın doğruya en kısa uzaklığı dikmedir.", "The path to the midpoint is a median: the two parts have equal bases and the same altitude {h} m, so equal areas ({=a*b/4} m²). Its length is {c} ÷ 2 = {=c/2} m; {=c/2} &gt; {h}, so the path gets longer, since the perpendicular is the shortest distance from a point to a line.", "Der Weg zum Mittelpunkt ist eine Seitenhalbierende: beide Teile haben gleiche Grundseiten und dieselbe Höhe {h} m, also gleiche Flächen ({=a*b/4} m²). Seine Länge ist {c} ÷ 2 = {=c/2} m; {=c/2} &gt; {h}, der Weg wird länger, denn die Senkrechte ist der kürzeste Abstand eines Punkts von einer Geraden."),
        T("Alanların eşit olacağını kenarortay özelliğiyle açıklar.", "Explains equal areas using the median property.", "Erklärt gleiche Flächen mit der Seitenhalbierenden."),
        T("Yolun uzunluğunu {=c/2} m olarak bulur.", "Finds the length {=c/2} m.", "Findet die Länge {=c/2} m."),
        T("Dik uzaklığın en kısa olduğunu belirterek uzamayı gerekçelendirir.", "Justifies the increase by the perpendicular being shortest.", "Begründet die Verlängerung damit, dass die Senkrechte am kürzesten ist.")),
    ],
  };
  const CATI = {
    vars: { j: { min: 1, max: 6 }, k: { min: 2, max: 8 }, u: "pick(j, 8, 12, 15, 12, 16, 24)", h: "pick(j, 6, 5, 8, 9, 12, 7)", r: "pick(j, 10, 13, 17, 15, 20, 25)" },
    where: ["u * k <= 80", "h * k >= 12"],
    text: metin("Bir çatı makasında tabanı |BC| = {=2*u*k} dm olan ABC ikizkenar üçgeninin (|AB| = |AC|) tepe yüksekliği |AM| = {=h*k} dm'dir. M noktası [BC] kenarının orta noktasıdır ve M'den [AB] ile [AC] merteklerine en kısa destek çubukları konulmuştur (şekil).",
      "A roof truss is an isosceles triangle ABC (|AB| = |AC|) with base |BC| = {=2*u*k} dm and height |AM| = {=h*k} dm. M is the midpoint of [BC]; the shortest possible braces run from M to the rafters [AB] and [AC] (figure).",
      "Ein Dachbinder ist ein gleichschenkliges Dreieck ABC (|AB| = |AC|) mit der Basis |BC| = {=2*u*k} dm und der Höhe |AM| = {=h*k} dm. M ist der Mittelpunkt von [BC]; von M gehen die kürzesten Streben zu den Sparren [AB] und [AC] (Abbildung)."),
    parts: [
      N(2, { unit: "dm", answer: "r * k", text: T("Bir merteğin ([AB]) uzunluğu kaç dm'dir?", "How long is one rafter ([AB]), in dm?", "Wie lang ist ein Sparren ([AB]) in dm?"),
        solution: T("|AB|² = {=u*k}² + {=h*k}² = {=r*r*k*k}, |AB| = {=r*k} dm.", "|AB|² = {=u*k}² + {=h*k}² = {=r*r*k*k}, |AB| = {=r*k} dm.", "|AB|² = {=u*k}² + {=h*k}² = {=r*r*k*k}, |AB| = {=r*k} dm.") }),
      N(3, { unit: "dm", kesir: true, answer: "u * h * k / r", text: T("M'den [AB] merteğine konulan desteğin boyu kaç dm'dir? (Kesir olarak yazabilirsiniz.)", "How long is the brace from M to [AB], in dm? (You may give a fraction.)", "Wie lang ist die Strebe von M zu [AB] in dm? (Ein Bruch ist erlaubt.)"),
        solution: T("Destek, ABM dik üçgeninin hipotenüse ait yüksekliğidir: {=u*k} · {=h*k} ÷ {=r*k} = {=u*h*k/r:k} dm.", "The brace is the altitude to the hypotenuse of ABM: {=u*k} · {=h*k} ÷ {=r*k} = {=u*h*k/r:k} dm.", "Die Strebe ist die Höhe zur Hypotenuse in ABM: {=u*k} · {=h*k} ÷ {=r*k} = {=u*h*k/r:k} dm.") }),
      N(2, { unit: "dm", answer: "2 * r * k + 2 * u * k + h * k", text: T("İki mertek, taban kirişi ve [AM] dikmesi için toplam kaç dm kereste gerekir?", "How many dm of timber are needed for both rafters, the tie beam and the post [AM]?", "Wie viele dm Holz braucht man für beide Sparren, den Zugbalken und den Pfosten [AM]?"),
        solution: T("2 · {=r*k} + {=2*u*k} + {=h*k} = {=(2*r+2*u+h)*k} dm.", "2 · {=r*k} + {=2*u*k} + {=h*k} = {=(2*r+2*u+h)*k} dm.", "2 · {=r*k} + {=2*u*k} + {=h*k} = {=(2*r+2*u+h)*k} dm.") }),
      N(2, { unit: "dm²", answer: "u * h * k * k", text: T("Makasın kapladığı ABC üçgeninin alanı kaç dm²'dir?", "What is the area of triangle ABC, in dm²?", "Wie groß ist die Fläche des Dreiecks ABC in dm²?"),
        solution: T("½ · {=2*u*k} · {=h*k} = {=u*h*k*k} dm².", "½ · {=2*u*k} · {=h*k} = {=u*h*k*k} dm².", "½ · {=2*u*k} · {=h*k} = {=u*h*k*k} dm².") }),
      TX(T("Marangoz desteği [AB] merteğinin orta noktasına bağlasaydı destek daha kısa mı daha uzun mu olurdu? Gerekçenizle açıklayınız.", "If the carpenter fixed the brace to the midpoint of rafter [AB] instead, would it be shorter or longer? Justify.", "Wäre die Strebe kürzer oder länger, wenn der Zimmerer sie am Mittelpunkt des Sparrens [AB] befestigte? Begründe."),
        T("Daha uzun olurdu. M noktasının AB doğrusuna en kısa uzaklığı dikmedir ({=u*h*k/r:k} dm). Orta noktaya giden çubuk, ABM dik üçgeninde hipotenüse ait kenarortaydır ve boyu {=r*k} ÷ 2 = {=r*k/2:k} dm'dir; bu değer dikmeden büyüktür.", "Longer. The perpendicular is the shortest distance from M to line AB ({=u*h*k/r:k} dm). The bar to the midpoint is the median to the hypotenuse of ABM, of length {=r*k} ÷ 2 = {=r*k/2:k} dm, which is larger.", "Länger. Die Senkrechte ist der kürzeste Abstand von M zur Geraden AB ({=u*h*k/r:k} dm). Die Strebe zum Mittelpunkt ist die Seitenhalbierende zur Hypotenuse in ABM mit der Länge {=r*k} ÷ 2 = {=r*k/2:k} dm und damit länger."),
        T("Desteğin uzayacağını söyler.", "States that it would be longer.", "Gibt an, dass sie länger wäre."),
        T("Dik uzaklığın en kısa olduğunu gerekçe gösterir.", "Justifies with the perpendicular being shortest.", "Begründet mit der Senkrechten als kürzestem Abstand."),
        T("Orta noktaya giden çubuğun uzunluğunu {=r*k/2:k} dm olarak bulur.", "Finds the length {=r*k/2:k} dm of the bar to the midpoint.", "Findet die Länge {=r*k/2:k} dm der Strebe zum Mittelpunkt.")),
    ],
  };
  const UCURTMA = {
    vars: { j: { min: 1, max: 6 }, k: { min: 1, max: 9 }, s: "pick(j, 12, 12, 12, 24, 24, 15)", p: "pick(j, 9, 5, 9, 10, 7, 8)", q: "pick(j, 16, 16, 35, 32, 32, 20)", m: "pick(j, 15, 13, 15, 26, 25, 17)", n: "pick(j, 20, 20, 37, 40, 40, 25)" },
    where: ["(p + q) * k <= 200", "s * k >= 20"],
    text: metin("ABCD uçurtmasında [AC] ve [BD] çubukları O noktasında dik kesişmektedir; |AO| = {=p*k} cm, |OC| = {=q*k} cm ve |OB| = |OD| = {=s*k} cm'dir (şekil).",
      "In the kite ABCD the sticks [AC] and [BD] cross at right angles at O; |AO| = {=p*k} cm, |OC| = {=q*k} cm and |OB| = |OD| = {=s*k} cm (figure).",
      "Beim Drachen ABCD kreuzen sich die Stäbe [AC] und [BD] rechtwinklig in O; |AO| = {=p*k} cm, |OC| = {=q*k} cm und |OB| = |OD| = {=s*k} cm (Abbildung)."),
    parts: [
      N(2, { unit: "cm", answer: "m * k", text: T("[AB] kenarı kaç cm'dir?", "How long is side [AB], in cm?", "Wie lang ist die Seite [AB] in cm?"),
        solution: T("|AB|² = {=p*k}² + {=s*k}² = {=m*m*k*k}, |AB| = {=m*k} cm.", "|AB|² = {=p*k}² + {=s*k}² = {=m*m*k*k}, |AB| = {=m*k} cm.", "|AB|² = {=p*k}² + {=s*k}² = {=m*m*k*k}, |AB| = {=m*k} cm.") }),
      N(3, { unit: "cm", answer: "2 * (m + n) * k", text: T("Uçurtmanın kenarlarına çepeçevre şerit yapıştırılacaktır. Kaç cm şerit gerekir?", "A tape is to run all around the edge of the kite. How many cm of tape are needed?", "Rund um den Drachen wird ein Band geklebt. Wie viele cm Band braucht man?"),
        solution: T("|BC| = √({=q*k}² + {=s*k}²) = {=n*k} cm; çevre = 2 · ({=m*k} + {=n*k}) = {=2*(m+n)*k} cm.", "|BC| = √({=q*k}² + {=s*k}²) = {=n*k} cm; perimeter = 2 · ({=m*k} + {=n*k}) = {=2*(m+n)*k} cm.", "|BC| = √({=q*k}² + {=s*k}²) = {=n*k} cm; Umfang = 2 · ({=m*k} + {=n*k}) = {=2*(m+n)*k} cm.") }),
      N(2, { unit: "cm²", answer: "(p + q) * s * k * k", text: T("Uçurtmayı kaplayan kâğıdın alanı kaç cm²'dir?", "What is the area of paper covering the kite, in cm²?", "Wie groß ist die mit Papier bespannte Fläche in cm²?"),
        solution: T("Alan = ½ · |AC| · |BD| = ½ · {=(p+q)*k} · {=2*s*k} = {=(p+q)*s*k*k} cm².", "Area = ½ · |AC| · |BD| = ½ · {=(p+q)*k} · {=2*s*k} = {=(p+q)*s*k*k} cm².", "Fläche = ½ · |AC| · |BD| = ½ · {=(p+q)*k} · {=2*s*k} = {=(p+q)*s*k*k} cm².") }),
      N(2, { kesir: true, answer: "p / (p + q)", text: T("ABD üçgeninin alanı tüm uçurtmanın alanının kaçta kaçıdır? (Kesir olarak yazabilirsiniz.)", "What fraction of the kite's area is triangle ABD? (You may give a fraction.)", "Welchen Bruchteil der Drachenfläche bildet das Dreieck ABD? (Ein Bruch ist erlaubt.)"),
        solution: T("Tabanları ortak ([BD]) olduğundan oran yüksekliklerin oranıdır: |AO| ÷ |AC| = {=p/(p+q):k}.", "The base [BD] is shared, so the ratio equals that of the altitudes: |AO| ÷ |AC| = {=p/(p+q):k}.", "Die Grundseite [BD] ist gemeinsam, also gilt das Höhenverhältnis: |AO| ÷ |AC| = {=p/(p+q):k}.") }),
      TX(T("Uçurtma yapılırken [BD] çubuğu, [AC] çubuğu üzerinde yukarı ya da aşağı kaydırılırsa kâğıt alanı ve çevre uzunluğu değişir mi? Açıklayınız.", "If stick [BD] is slid up or down along [AC], do the paper area and the perimeter change? Explain.", "Ändern sich Papierfläche und Umfang, wenn man den Stab [BD] auf [AC] nach oben oder unten verschiebt? Erkläre."),
        T("Alan değişmez: alan ½ · |AC| · |BD| olduğundan yalnız çubuk boylarına bağlıdır. Çevre ise değişir: kenarlar Pisagor bağıntısıyla |AO| ve |OC| uzunluklarına bağlıdır, örneğin O noktası [AC] çubuğunun ortasında olursa dört kenar eşitlenir (eşkenar dörtgen) ve çevre en küçük olur.", "The area does not change: ½ · |AC| · |BD| depends only on the stick lengths. The perimeter does: the sides depend on |AO| and |OC| by Pythagoras; with O at the midpoint of [AC] all four sides are equal (a rhombus) and the perimeter is smallest.", "Die Fläche bleibt gleich: ½ · |AC| · |BD| hängt nur von den Stablängen ab. Der Umfang ändert sich: die Seiten hängen nach Pythagoras von |AO| und |OC| ab; liegt O in der Mitte von [AC], sind alle vier Seiten gleich (Raute) und der Umfang am kleinsten."),
        T("Alanın değişmediğini köşegen çarpımıyla açıklar.", "Explains the unchanged area with the product of the diagonals.", "Erklärt die gleiche Fläche mit dem Produkt der Diagonalen."),
        T("Çevrenin değiştiğini söyler.", "States that the perimeter changes.", "Gibt an, dass sich der Umfang ändert."),
        T("Kenarların Pisagor bağıntısıyla O noktasının konumuna bağlı olduğunu belirtir.", "Notes that the sides depend on the position of O by Pythagoras.", "Merkt an, dass die Seiten nach Pythagoras von der Lage von O abhängen.")),
    ],
  };
  const BAYRAK = {
    vars: { j: { min: 1, max: 6 }, k: { min: 2, max: 8 }, t: "pick(j, 12, 8, 15, 12, 24, 16)", hh: "pick(j, 5, 6, 8, 9, 10, 12)", sd: "pick(j, 13, 10, 17, 15, 26, 20)", w: "pick(j, 20, 15, 24, 20, 36, 25)" },
    where: ["w * k <= 160", "2 * hh * k <= 120"],
    text: metin("Dikdörtgen biçimli bir okul bayrağının boyu {=w*k} cm, eni {=2*hh*k} cm'dir. Direk kenarını [AB] taban alan ikizkenar bir ABE üçgeni boyanacaktır; E noktası [AB] kenarının orta dikmesi üzerinde, bu kenara {=t*k} cm uzaklıktadır (şekil).",
      "A rectangular school flag is {=w*k} cm long and {=2*hh*k} cm wide. An isosceles triangle ABE with the pole side [AB] as base is to be painted; E lies on the perpendicular bisector of [AB], {=t*k} cm from it (figure).",
      "Eine rechteckige Schulfahne ist {=w*k} cm lang und {=2*hh*k} cm breit. Ein gleichschenkliges Dreieck ABE mit der Mastseite [AB] als Basis wird bemalt; E liegt auf der Mittelsenkrechten von [AB], {=t*k} cm von ihr entfernt (Abbildung)."),
    parts: [
      N(2, { unit: "cm", answer: "sd * k", text: T("[AE] kenarı kaç cm'dir?", "How long is side [AE], in cm?", "Wie lang ist die Seite [AE] in cm?"),
        solution: T("|AE|² = {=hh*k}² + {=t*k}² = {=sd*sd*k*k}, |AE| = {=sd*k} cm.", "|AE|² = {=hh*k}² + {=t*k}² = {=sd*sd*k*k}, |AE| = {=sd*k} cm.", "|AE|² = {=hh*k}² + {=t*k}² = {=sd*sd*k*k}, |AE| = {=sd*k} cm.") }),
      N(2, { unit: "cm²", answer: "hh * t * k * k", text: T("ABE üçgeninin alanı kaç cm²'dir?", "What is the area of triangle ABE, in cm²?", "Wie groß ist die Fläche des Dreiecks ABE in cm²?"),
        solution: T("½ · {=2*hh*k} · {=t*k} = {=hh*t*k*k} cm².", "½ · {=2*hh*k} · {=t*k} = {=hh*t*k*k} cm².", "½ · {=2*hh*k} · {=t*k} = {=hh*t*k*k} cm².") }),
      N(2, { unit: "cm²", answer: "(2 * w - t) * hh * k * k", text: T("Bayrağın boyanmayan bölümünün alanı kaç cm²'dir?", "What is the area of the unpainted part of the flag, in cm²?", "Wie groß ist die nicht bemalte Fläche der Fahne in cm²?"),
        solution: T("{=w*k} · {=2*hh*k} − {=hh*t*k*k} = {=(2*w-t)*hh*k*k} cm².", "{=w*k} · {=2*hh*k} − {=hh*t*k*k} = {=(2*w-t)*hh*k*k} cm².", "{=w*k} · {=2*hh*k} − {=hh*t*k*k} = {=(2*w-t)*hh*k*k} cm².") }),
      N(3, { kesir: true, answer: "t / (2 * w)", text: T("Boyanan alan, bayrağın alanının kaçta kaçıdır? (Kesir olarak yazabilirsiniz.)", "What fraction of the flag is painted? (You may give a fraction.)", "Welcher Bruchteil der Fahne ist bemalt? (Ein Bruch ist erlaubt.)"),
        solution: T("{=hh*t*k*k} ÷ {=2*w*hh*k*k} = {=t/(2*w):k}.", "{=hh*t*k*k} ÷ {=2*w*hh*k*k} = {=t/(2*w):k}.", "{=hh*t*k*k} ÷ {=2*w*hh*k*k} = {=t/(2*w):k}.") }),
      TX(T("E noktası [AB] kenarına paralel bir doğru boyunca (direkten uzaklığı {=t*k} cm kalacak biçimde) yukarı kaydırılırsa boyanan alan ve [AE] + [EB] uzunluğu nasıl değişir? Açıklayınız.", "If E slides up along a line parallel to [AB] (staying {=t*k} cm from the pole), how do the painted area and |AE| + |EB| change? Explain.", "Wie ändern sich die bemalte Fläche und |AE| + |EB|, wenn E auf einer Parallelen zu [AB] (Abstand {=t*k} cm zum Mast) nach oben verschoben wird? Erkläre."),
        T("Alan değişmez: taban [AB] ({=2*hh*k} cm) ve bu tabana ait yükseklik ({=t*k} cm) aynı kalır. Kenarların toplamı artar; E orta dikme üzerindeyken (ikizkenar durum) |AE| + |EB| = {=2*sd*k} cm ile en küçüktür, yukarı kaydırıldıkça büyür.", "The area stays the same: base [AB] ({=2*hh*k} cm) and its altitude ({=t*k} cm) do not change. The sum of the sides grows; on the perpendicular bisector |AE| + |EB| = {=2*sd*k} cm is smallest.", "Die Fläche bleibt gleich: Grundseite [AB] ({=2*hh*k} cm) und zugehörige Höhe ({=t*k} cm) ändern sich nicht. Die Seitensumme wächst; auf der Mittelsenkrechten ist |AE| + |EB| = {=2*sd*k} cm am kleinsten."),
        T("Alanın değişmediğini ortak taban ve yükseklikle gerekçelendirir.", "Justifies the constant area by base and altitude.", "Begründet die gleiche Fläche mit Grundseite und Höhe."),
        T("Kenar toplamının arttığını söyler.", "States that the sum of the sides grows.", "Gibt an, dass die Seitensumme wächst."),
        T("En küçük değerin ikizkenar durumda olduğunu belirtir.", "Notes that the minimum is at the isosceles position.", "Merkt an, dass das Minimum in der gleichschenkligen Lage liegt.")),
    ],
  };
  const KOPRU = {
    vars: { n: { min: 3, max: 8 }, s: { values: [2, 4, 6, 8, 10] } },
    where: ["n * s <= 60"],
    text: metin("Bir köprü kirişi, tabanları aynı doğru üzerinde yan yana duran {n} eşkenar üçgenden ve bu üçgenlerin tepe noktalarını birleştiren üst çubuklardan oluşur (şekil). Bütün çubuklar {s} m'dir.",
      "A bridge girder consists of {n} equilateral triangles standing side by side on a common base line, plus the top bars joining their apexes (figure). Every bar is {s} m long.",
      "Ein Brückenträger besteht aus {n} gleichseitigen Dreiecken nebeneinander auf einer gemeinsamen Grundlinie und den oberen Stäben zwischen ihren Spitzen (Abbildung). Jeder Stab ist {s} m lang."),
    parts: [
      N(2, { unit: "", answer: "4 * n - 1", text: T("Kirişte toplam kaç çubuk vardır?", "How many bars does the girder have?", "Wie viele Stäbe hat der Träger?"),
        solution: T("Alt {n}, eğik {=2*n}, üst {=n-1} çubuk: toplam {=4*n-1}.", "{n} bottom, {=2*n} slanted, {=n-1} top bars: {=4*n-1} in total.", "{n} untere, {=2*n} schräge, {=n-1} obere Stäbe: zusammen {=4*n-1}.") }),
      N(2, { unit: "m", answer: "(4 * n - 1) * s", text: T("Toplam kaç metre çelik çubuk gerekir?", "How many metres of steel bar are needed in total?", "Wie viele Meter Stahlstäbe braucht man insgesamt?"),
        solution: T("{=4*n-1} · {s} = {=(4*n-1)*s} m.", "{=4*n-1} · {s} = {=(4*n-1)*s} m.", "{=4*n-1} · {s} = {=(4*n-1)*s} m.") }),
      N(2, { unit: "", answer: "s / 2", text: T("Kirişin yüksekliği k√3 metre ise k kaçtır?", "If the height of the girder is k√3 metres, what is k?", "Wenn die Höhe des Trägers k√3 Meter beträgt, wie groß ist k?"),
        solution: T("Eşkenar üçgende yükseklik = ({s} ÷ 2)√3, k = {=s/2}.", "In an equilateral triangle the height is ({s} ÷ 2)√3, k = {=s/2}.", "Im gleichseitigen Dreieck ist die Höhe ({s} ÷ 2)√3, k = {=s/2}.") }),
      N(3, { unit: "", answer: "(2 * n - 1) * s * s / 4", text: T("Kirişin dış sınırının çevrelediği yamuk bölgenin alanı m√3 m² ise m kaçtır?", "If the trapezoid enclosed by the outline of the girder has area m√3 m², what is m?", "Wenn das vom Umriss des Trägers eingeschlossene Trapez die Fläche m√3 m² hat, wie groß ist m?"),
        solution: T("Alt taban {=n*s} m, üst taban {=(n-1)*s} m: alan = ½ · ({=n*s} + {=(n-1)*s}) · {=s/2}√3 = {=(2*n-1)*s*s/4}√3.", "Lower base {=n*s} m, upper base {=(n-1)*s} m: area = ½ · ({=n*s} + {=(n-1)*s}) · {=s/2}√3 = {=(2*n-1)*s*s/4}√3.", "Untere Grundseite {=n*s} m, obere {=(n-1)*s} m: Fläche = ½ · ({=n*s} + {=(n-1)*s}) · {=s/2}√3 = {=(2*n-1)*s*s/4}√3.") }),
      TX(T("Mühendis neden kare değil üçgen gözler kullanmıştır? Eşlik ölçütünden yararlanarak açıklayınız.", "Why did the engineer use triangular rather than square panels? Explain using a congruence criterion.", "Warum hat der Ingenieur dreieckige statt quadratischer Felder verwendet? Erkläre mit einem Kongruenzsatz."),
        T("Üç kenar uzunluğu belli olan üçgen tektir (kenar-kenar-kenar eşliği): çubukların boyu değişmedikçe üçgenin açıları ve biçimi değişemez. Kenar uzunlukları belli olan bir dörtgen ise tek değildir; kare gözler aynı kenarlarla eşkenar dörtgene yatabilir, yapı biçimini korumaz.", "A triangle with three given sides is unique (SSS congruence): as long as the bars keep their lengths, its angles and shape cannot change. A quadrilateral with given sides is not unique; square panels can fold into rhombi with the same sides.", "Ein Dreieck mit drei gegebenen Seiten ist eindeutig (SSS): solange die Stäbe ihre Länge behalten, ändern sich Winkel und Form nicht. Ein Viereck mit gegebenen Seiten ist nicht eindeutig; quadratische Felder können zu Rauten einknicken."),
        T("Üçgenin kenar uzunluklarıyla tek belirlendiğini söyler.", "States that a triangle is fixed by its side lengths.", "Gibt an, dass ein Dreieck durch seine Seiten festliegt."),
        T("Kenar-kenar-kenar eşliğini kullanır.", "Uses the SSS criterion.", "Verwendet den Satz SSS."),
        T("Dörtgenin biçim değiştirebildiğini açıklar.", "Explains that a quadrilateral can change shape.", "Erklärt, dass ein Viereck seine Form ändern kann.")),
    ],
  };
  add({ id: "yazili-mat-10-geometri-tasarim", type: "yazili", level: 3, ...PARK, scenarios: [{}, CATI, UCURTMA, BAYRAK, KOPRU] });

  // ---------- 6) Alan parçalama ----------
  SEKIL["mat-10-alan-parcalama"] = [
    (v, f) => {
      const P = ucgen(15, 13, 14), D = ara(P.B, P.C, v.m / (v.m + v.n));
      return geo(f, { ...P, D }, { dolgu: [["A", "B", "D"]], cizgi: [...kenar("A", "B", "C"), ["A", "D", "ln"]], yon: { D: [0, 1] } });
    },
    (v, f) => {
      const A = [3, 9], B2 = [0, 0], C = [11, 0], E = orta(A, C), Fm = orta(A, B2), G = [(A[0] + B2[0] + C[0]) / 3, (A[1] + B2[1] + C[1]) / 3];
      return geo(f, { A, B: B2, C, E, F: Fm, G }, { dolgu: [["A", "F", "G", "E"]], cizgi: [...kenar("A", "B", "C"), ["B", "E", "ln"], ["C", "F", "ln"]], yon: { E: [0.9, -0.4], F: [-0.9, -0.4], G: [0, 1] } });
    },
    (v, f) => {
      const A = [5, 9], B2 = [0, 0], C = [14, 0], t = v.m + v.n + v.k, D = ara(B2, C, v.m / t), E = ara(B2, C, (v.m + v.n) / t);
      return geo(f, { A, B: B2, C, D, E }, { dolgu: [["A", "B", "E"]], cizgi: [...kenar("A", "B", "C"), ["A", "D", "ln"], ["A", "E", "ln"]], yon: { D: [0, 1], E: [0, 1] } });
    },
    (v, f) => {
      const q = v.q, p = v.p, A = [q / 2, (q * Math.sqrt(3)) / 2], B2 = [0, 0], C = [q, 0], G = [q / 2, (q * Math.sqrt(3)) / 6];
      const [D, E, Fm] = [A, B2, C].map((X) => ara(G, X, p / q));
      const s = geo(f, { A, B: B2, C, D, E, F: Fm }, { ad: ["A", "B", "C"], dolgu: [["A", "B", "C"]], cizgi: [...kenar("A", "B", "C")] });
      s.add(f.poly([D, E, Fm].map((x) => s.Q(x)), "obj"));
      for (const [n, x, y] of [["D", 0, 18], ["E", 19, -9], ["F", -19, -9]]) { const Qn = s.Q({ D, E, F: Fm }[n]); s.add(et(f, Qn[0] + x, Qn[1] + y, n)); }
      return s;
    },
    (v, f) => {
      const w = v.w, T0 = (v.V + (w * w) / 2) / w, X = Math.round(0.6 * T0 + w / 2), Y = T0 - X + w;
      const P = { a: [0, 0], b: [X - w, 0], c: [X, w], d: [X, Y], e: [X - w, Y], g: [X - w, w], h: [0, w] };
      const s = geo(f, P, { ad: [], dolgu: [["b", "c", "g"]], cizgi: [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"], ["e", "g"], ["g", "h"], ["h", "a"], ["b", "g", "dash"], ["g", "c", "dash"]], olcu: [["h", "a", w + " cm", [-1, 0]], ["e", "d", w + " cm", [0, -1]]] });
      const M = s.Q([X - w / 2, w / 2]);
      s.add(et(f, M[0] + 30, M[1] + 16, L(f, "katlama izi", "fold line", "Faltlinie"), { a: "start", size: 11 }), f.line(M[0] + 28, M[1] + 12, M[0] + 4, M[1] + 2, "thin"));
      return s;
    },
  ];
  const AP = [
    K({ m: { min: 3, max: 7 }, n: { min: 1, max: 5 }, j: { values: [30, 45, 60, 75, 90, 120, 150] }, F: "(m - n) * j", x: "(m + n) * j", d1: "m * j", d2: "n * j", d3: "(m - n) * j * (m + n) / m", d4: "(m - n) * j * (m + n)" },
      ["m > n + 1", "gcd(m, n) == 1", "x <= 1500"],
      T("Üçgen biçimli ABC arsası, A köşesinden [BC] kenarındaki D noktasına çekilen düz bir çitle iki kardeşe paylaştırılıyor. |BD| : |DC| = {m} : {n} olup ABD parçası ADC parçasından {F} m² büyüktür (şekil). Arsanın tamamı kaç m²'dir?",
        "A triangular plot ABC is shared between two siblings by a straight fence from corner A to point D on [BC]. |BD| : |DC| = {m} : {n} and part ABD is {F} m² larger than part ADC (figure). What is the area of the whole plot in m²?",
        "Ein dreieckiges Grundstück ABC wird durch einen geraden Zaun von der Ecke A zum Punkt D auf [BC] unter zwei Geschwistern geteilt. |BD| : |DC| = {m} : {n}, und Teil ABD ist um {F} m² größer als Teil ADC (Abbildung). Wie groß ist das ganze Grundstück in m²?"),
      L3(["Alanlar taban uzunluklarıyla orantılıdır: A(ABD) = {m}t, A(ADC) = {n}t.", "{=m-n}t = {F}, t = {j}.", "Toplam = {=m+n}t = {x} m²."],
        ["The areas are proportional to the bases: A(ABD) = {m}t, A(ADC) = {n}t.", "{=m-n}t = {F}, t = {j}.", "Total = {=m+n}t = {x} m²."],
        ["Die Flächen sind proportional zu den Grundseiten: A(ABD) = {m}t, A(ADC) = {n}t.", "{=m-n}t = {F}, t = {j}.", "Gesamt = {=m+n}t = {x} m²."]), M2),
    K({ Q: { min: 8, max: 60 }, x: "3 * Q", d1: "6 * Q", d2: "4 * Q", d3: "2 * Q", d4: "3 * Q / 2" }, [],
      T("ABC üçgeninde E, [AC] kenarının; F ise [AB] kenarının orta noktasıdır. [BE] ve [CF] kenarortayları G noktasında kesişiyor (şekil). AFGE dörtgeninin alanı {Q} cm² olduğuna göre ABC üçgeninin alanı kaç cm²'dir?",
        "In triangle ABC, E is the midpoint of [AC] and F that of [AB]. The medians [BE] and [CF] meet at G (figure). If the quadrilateral AFGE has area {Q} cm², what is the area of triangle ABC in cm²?",
        "Im Dreieck ABC ist E der Mittelpunkt von [AC] und F der von [AB]. Die Seitenhalbierenden [BE] und [CF] schneiden sich in G (Abbildung). Das Viereck AFGE hat die Fläche {Q} cm². Wie groß ist die Fläche des Dreiecks ABC in cm²?"),
      L3(["Üç kenarortay üçgeni alanları eşit 6 küçük üçgene ayırır.", "AFGE, bu küçük üçgenlerden ikisidir: küçük üçgen = {=Q/2:k} cm².", "A(ABC) = 6 · {=Q/2:k} = {x} cm²."],
        ["The three medians cut a triangle into 6 small triangles of equal area.", "AFGE consists of two of them: one small triangle = {=Q/2:k} cm².", "A(ABC) = 6 · {=Q/2:k} = {x} cm²."],
        ["Die drei Seitenhalbierenden zerlegen ein Dreieck in 6 flächengleiche Teile.", "AFGE besteht aus zwei davon: ein Teil = {=Q/2:k} cm².", "A(ABC) = 6 · {=Q/2:k} = {x} cm²."]), { unit: "cm²" }),
    K({ m: { min: 2, max: 5 }, n: { min: 1, max: 5 }, k: { min: 2, max: 6 }, j: { values: [3, 4, 5, 6, 8, 9, 12] }, P: "(m + n) * j", x: "(n + k) * j", d1: "k * j", d2: "(n + k) * (m + n) * j / n", d3: "(m + n) * (m + n) * j / (n + k)", d4: "(m + n) * k * j / m" },
      ["m != k"],
      T("Şekildeki ABC üçgeninde D ve E noktaları [BC] üzerindedir; |BD| : |DE| : |EC| = {m} : {n} : {k} olarak veriliyor. ABE üçgeninin alanı {P} cm² olduğuna göre ADC üçgeninin alanı kaç cm²'dir?",
        "In the triangle ABC shown, D and E lie on [BC] with |BD| : |DE| : |EC| = {m} : {n} : {k}. If triangle ABE has area {P} cm², what is the area of triangle ADC in cm²?",
        "Im abgebildeten Dreieck ABC liegen D und E auf [BC] mit |BD| : |DE| : |EC| = {m} : {n} : {k}. Das Dreieck ABE hat die Fläche {P} cm². Wie groß ist die Fläche des Dreiecks ADC in cm²?"),
      L3(["A köşesinden inen yükseklik ortaktır; alanlar tabanlarla orantılıdır.", "ABE tabanı {=m+n} parça = {P} cm², 1 parça {j} cm².", "ADC tabanı {=n+k} parça: {x} cm²."],
        ["The altitude from A is common, so areas are proportional to bases.", "The base of ABE has {=m+n} parts = {P} cm², 1 part = {j} cm².", "The base of ADC has {=n+k} parts: {x} cm²."],
        ["Die Höhe von A ist gemeinsam, die Flächen sind proportional zu den Grundseiten.", "Die Grundseite von ABE hat {=m+n} Teile = {P} cm², 1 Teil = {j} cm².", "Die Grundseite von ADC hat {=n+k} Teile: {x} cm²."]), { unit: "cm²" }),
    K({ p: { min: 2, max: 5 }, q: { min: 3, max: 7 }, j: { values: [3, 4, 5, 6, 8, 10, 12] }, H: "(q * q - p * p) * j", x: "q * q * j", d1: "(q * q - p * p) * j * q / (q - p)", d2: "p * p * j", d3: "(q * q - p * p) * j * q * q / (p * p)", d4: "(q * q - p * p) * j * (q * q - p * p) / (q * q)" },
      ["q >= p + 1", "gcd(p, q) == 1", "q <= 2 * p + 2", "q > p"],
      T("Eşkenar ABC üçgeni biçimindeki bir levhanın ortasına, merkezleri çakışan ve kenarları ABC'nin kenarlarına paralel eşkenar DEF üçgeni çizilmiştir. |DE| : |AB| = {p} : {q} ve DEF dışında kalan halka biçimli bölgenin alanı {H} cm²'dir (şekil). ABC üçgeninin alanı kaç cm²'dir?",
        "An equilateral triangle DEF with the same centre and parallel sides is drawn in the middle of an equilateral triangular plate ABC. |DE| : |AB| = {p} : {q} and the frame outside DEF has area {H} cm² (figure). What is the area of triangle ABC in cm²?",
        "In die Mitte einer Platte in Form eines gleichseitigen Dreiecks ABC ist ein gleichseitiges Dreieck DEF mit gleichem Mittelpunkt und parallelen Seiten gezeichnet. |DE| : |AB| = {p} : {q}, und der Rahmen außerhalb von DEF hat die Fläche {H} cm² (Abbildung). Wie groß ist die Fläche von ABC in cm²?"),
      L3(["Benzer üçgenlerin alanları benzerlik oranının karesiyle orantılıdır: A(DEF) : A(ABC) = {=p*p} : {=q*q}.", "Halka = {=q*q-p*p} birim = {H} cm², 1 birim {j} cm².", "A(ABC) = {=q*q} · {j} = {x} cm²."],
        ["Areas of similar triangles go with the square of the ratio: A(DEF) : A(ABC) = {=p*p} : {=q*q}.", "Frame = {=q*q-p*p} units = {H} cm², 1 unit = {j} cm².", "A(ABC) = {=q*q} · {j} = {x} cm²."],
        ["Flächen ähnlicher Dreiecke verhalten sich wie das Quadrat des Verhältnisses: A(DEF) : A(ABC) = {=p*p} : {=q*q}.", "Rahmen = {=q*q-p*p} Einheiten = {H} cm², 1 Einheit = {j} cm².", "A(ABC) = {=q*q} · {j} = {x} cm²."]), { unit: "cm²" }),
    K({ w: { values: [4, 6, 8, 10] }, L0: { min: 14, max: 40 }, V: "L0 * w - w * w / 2", x: "L0", d1: "L0 - w / 2", d2: "L0 + w / 2", d3: "L0 - w", d4: "L0 + 3 * w / 2" },
      ["L0 >= 3 * w"],
      T("Eni {w} cm olan bir kâğıt şerit, 45°'lik bir katlama iziyle katlanarak şekildeki L biçimi elde ediliyor. Katlanan biçimin kapladığı alan {V} cm²'dir. Şeridin katlanmadan önceki uzunluğu kaç cm'dir?",
        "A paper strip {w} cm wide is folded along a 45° crease into the L shape shown. The folded shape covers an area of {V} cm². How long was the strip before folding, in cm?",
        "Ein {w} cm breiter Papierstreifen wird entlang einer 45°-Faltlinie zur abgebildeten L-Form gefaltet. Die gefaltete Form bedeckt {V} cm². Wie lang war der Streifen vor dem Falten, in cm?"),
      L3(["Katlanınca üst üste gelen parça, dik kenarları {w} cm olan ikizkenar dik üçgendir: alanı {=w*w/2} cm².", "Kâğıdın alanı = {V} + {=w*w/2} = {=L0*w} cm².", "Uzunluk = {=L0*w} ÷ {w} = {x} cm."],
        ["The overlapping part is an isosceles right triangle with legs {w} cm: area {=w*w/2} cm².", "Paper area = {V} + {=w*w/2} = {=L0*w} cm².", "Length = {=L0*w} ÷ {w} = {x} cm."],
        ["Die Überlappung ist ein gleichschenkliges rechtwinkliges Dreieck mit Katheten {w} cm: Fläche {=w*w/2} cm².", "Papierfläche = {V} + {=w*w/2} = {=L0*w} cm².", "Länge = {=L0*w} ÷ {w} = {x} cm."]), { unit: "cm" }),
  ];
  add({ id: "mat-10-alan-parcalama", level: 2, ...AP[0], scenarios: [{}, ...AP.slice(1)] });
})();
