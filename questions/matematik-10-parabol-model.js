// MATEMATİK · 10. sınıf (Maarif MAT.10 İkinci dereceden fonksiyonlar): parabolle gerçek hayat modelleri — atış, kemer,
// alan en büyükleme (şekilli) (#251). Kalıplar TYT'de ve Maarif 10. sınıfta (_mufredat-matematik.js: 10) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Şekiller şematiktir. Tüm metinler bu proje için
// özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-parabol-model.js fonksiyonu
// ince adımla tarayarak en büyük değeri, sıfır yerini ve istenen değeri bularak yeniden hesaplar.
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

  // ---------- şekil: şematik parabol y = 2.4 − 0.6(x − 2)², 0 ≤ x ≤ 4 ----------
  const kemer = (f, o) => {
    const n = 40, N = {}, ken = [];
    for (let i = 0; i <= n; i++) { const x = (4 * i) / n; N["_p" + i] = [x, 2.4 - 0.6 * (x - 2) * (x - 2)]; if (i) ken.push(["_p" + (i - 1), "_p" + i]); }
    Object.assign(N, o.noktalar || {});
    return f.geoSahne({ noktalar: N, kenarlar: [...ken, ...(o.kenarlar || [])], isaret: o.isaret || [], yazi: o.yazi || [], dolgu: o.dolgu || [],
      eksen: o.eksen === false ? undefined : { xmin: -0.3, xmax: 4.6, ymin: -0.3, ymax: 3.1 }, w: 300, h: 210 });
  };
  const ust = { _T: [2, 2.4], _Tx: [2, 0] };

  const SEKIL = {
    "mat-10-parabol-model": [
      (v, f) => kemer(f, { noktalar: ust, kenarlar: [{ s: ["_T", "_Tx"], kesik: true }], isaret: ["_T"], yazi: [{ p: [2.35, 1.2], et: "?" }, { p: [3.5, 2.6], et: "h(t)" }] }),
      (v, f) => kemer(f, { noktalar: ust, kenarlar: [{ s: ["_T", "_Tx"], kesik: true }], isaret: ["_T", "_Tx"], yazi: [{ p: [2, -0.28], et: "?" }, { p: [3.5, 2.6], et: "h(t)" }] }),
      (v, f) => kemer(f, { noktalar: { _Z: [4, 0] }, isaret: ["_Z"], yazi: [{ p: [4, -0.28], et: "?" }, { p: [3.5, 2.6], et: "h(t)" }] }),
      (v, f) => kemer(f, { eksen: false, noktalar: { A: [0, 0], B: [4, 0], _T: [2, 2.4], _Tx: [2, 0], _Q: [2 + 2 * v.q / v.p, 2.4 * (1 - (v.q * v.q) / (v.p * v.p))], _Qx: [2 + 2 * v.q / v.p, 0] },
        kenarlar: [["A", "B"], { s: ["_T", "_Tx"], kesik: true }, { s: ["_Q", "_Qx"], kesik: true }], yazi: [{ p: [1, -0.25], et: f.n(2 * v.p) + " m" }, { p: [1.72, 1.2], et: f.n(v.H) + " m" }, { p: [2 + 2 * v.q / v.p + 0.25, 0.35], et: "?" }] }),
      (v, f) => f.geoSahne({ noktalar: { _D1: [0, 1.6], _D2: [4, 1.6], A: [0.8, 1.6], B: [3.2, 1.6], C: [3.2, 0.3], D: [0.8, 0.3] }, kenarlar: [{ s: ["_D1", "_D2"] }, ["A", "D"], ["D", "C"], ["C", "B"]], dolgu: [{ p: ["A", "B", "C", "D"], cls: "liq" }],
        yazi: [{ p: [2, 1.85], et: t3(f, "duvar", "wall", "Mauer") }, { p: [0.55, 0.95], et: "x" }, { p: [3.45, 0.95], et: "x" }], w: 300, h: 170 }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-fonksiyon", grade: 10, ...t }));

  add({
    id: "mat-10-parabol-model", level: 2,
    ...K({ u: { min: 2, max: 6 }, v: "10 * u", x: "5 * u * u", d1: "10 * u * u", d2: "u", d3: "5 * u * u / 2", d4: "10 * u" },
      ["d4 != x"],
      T("Yerden dikey olarak yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + {v}t metredir. Topun çıkabileceği en büyük yükseklik kaç metredir?",
        "A ball is thrown straight up from the ground. Its height after t seconds is h(t) = −5t² + {v}t metres. What is the greatest height the ball reaches, in metres?",
        "Ein Ball wird vom Boden senkrecht nach oben geworfen. Seine Höhe nach t Sekunden ist h(t) = −5t² + {v}t Meter. Welche größte Höhe erreicht der Ball in Metern?"),
      S(["Parabolün tepe noktası t = −b / (2a) = {v} / 10 = {u} saniyededir.", "h({u}) = −5 · {=u*u} + {v} · {u} = {x} m."],
        ["The vertex of the parabola is at t = −b / (2a) = {v} / 10 = {u} seconds.", "h({u}) = −5 · {=u*u} + {v} · {u} = {x} m."],
        ["Der Scheitel der Parabel liegt bei t = −b / (2a) = {v} / 10 = {u} Sekunden.", "h({u}) = −5 · {=u*u} + {v} · {u} = {x} m."])),
    // Kurgular: en büyük yükseklik, tepeye çıkış süresi, yere düşüş süresi, köprü kemerinde yükseklik, duvar kenarında en büyük alan
    scenarios: [
      {},
      K({ u: { min: 2, max: 8 }, h0: { min: 1, max: 20 }, v: "10 * u", x: "u", d1: "2 * u", d2: "u * u", d3: "u + 1", d4: "10 * u" },
        ["u != 2"],
        T("{h0} m yükseklikteki bir balkondan dikey olarak yukarı atılan bir topun t saniye sonraki yerden yüksekliği h(t) = −5t² + {v}t + {h0} metredir. Top atıldıktan kaç saniye sonra en yüksek noktaya ulaşır?",
          "A ball is thrown straight up from a balcony {h0} m high. Its height above the ground after t seconds is h(t) = −5t² + {v}t + {h0} metres. How many seconds after the throw does it reach its highest point?",
          "Ein Ball wird von einem {h0} m hohen Balkon senkrecht nach oben geworfen. Seine Höhe über dem Boden nach t Sekunden ist h(t) = −5t² + {v}t + {h0} Meter. Nach wie vielen Sekunden erreicht er den höchsten Punkt?"),
        S(["En yüksek nokta parabolün tepe noktasıdır: t = −b / (2a).", "t = −{v} / (2 · (−5)) = {x} s; başlangıç yüksekliği bu süreyi değiştirmez."],
          ["The highest point is the vertex of the parabola: t = −b / (2a).", "t = −{v} / (2 · (−5)) = {x} s; the starting height does not change this time."],
          ["Der höchste Punkt ist der Scheitel der Parabel: t = −b / (2a).", "t = −{v} / (2 · (−5)) = {x} s; die Anfangshöhe ändert diese Zeit nicht."])),
      K({ u: { min: 2, max: 8 }, v: "5 * u", x: "u", d1: "u / 2", d2: "2 * u", d3: "5 * u", d4: "u + 1" },
        ["u % 2 == 0"],
        T("Yerden yukarı atılan bir topun t saniye sonraki yüksekliği h(t) = −5t² + {v}t metredir. Top atıldıktan kaç saniye sonra yere düşer?",
          "A ball thrown up from the ground has height h(t) = −5t² + {v}t metres after t seconds. How many seconds after the throw does it land?",
          "Ein vom Boden hochgeworfener Ball hat nach t Sekunden die Höhe h(t) = −5t² + {v}t Meter. Nach wie vielen Sekunden landet er?"),
        S(["Yere düştüğünde h(t) = 0: −5t² + {v}t = 0.", "t(−5t + {v}) = 0 ⇒ t = 0 (atış anı) ya da t = {v} / 5 = {x} s."],
          ["When it lands, h(t) = 0: −5t² + {v}t = 0.", "t(−5t + {v}) = 0 ⇒ t = 0 (the throw) or t = {v} / 5 = {x} s."],
          ["Bei der Landung ist h(t) = 0: −5t² + {v}t = 0.", "t(−5t + {v}) = 0 ⇒ t = 0 (Abwurf) oder t = {v} / 5 = {x} s."])),
      K({ i: { min: 1, max: 4 }, p: "pick(i, 10, 10, 20, 20)", q: "pick(i, 5, 6, 10, 12)", k: { min: 1, max: 3 }, H: "k * pick(i, 8, 25, 4, 25)", x: "H * (p * p - q * q) / (p * p)", d1: "H / 2", d2: "H * q / p", d3: "H - q", d4: "H * (p - q) / p" },
        ["d1 != x", "d4 != x"],
        T("Bir köprünün altındaki kemer parabol biçimindedir. Kemerin yerdeki açıklığı {=2*p} m, en yüksek noktasının yerden yüksekliği {H} m'dir. Kemerin orta noktasından {q} m uzaklıktaki yerden kemere olan yükseklik kaç metredir?",
          "The arch under a bridge is a parabola. Its span at ground level is {=2*p} m and its highest point is {H} m above the ground. How high is the arch at a point {q} m from the middle?",
          "Der Bogen unter einer Brücke hat die Form einer Parabel. Seine Spannweite am Boden ist {=2*p} m, sein höchster Punkt liegt {H} m über dem Boden. Wie hoch ist der Bogen {q} m von der Mitte entfernt?"),
        S(["Orta noktayı orijin alalım: y = {H} − a x², x = {p} için y = 0 ⇒ a = {H} / {=p*p}.", "x = {q}: y = {H} − {H} · {=q*q} / {=p*p} = {H} · ({=p*p} − {=q*q}) / {=p*p}.", "y = {x} m."],
          ["Put the origin at the middle: y = {H} − a x²; at x = {p}, y = 0 ⇒ a = {H} / {=p*p}.", "x = {q}: y = {H} − {H} · {=q*q} / {=p*p} = {H} · ({=p*p} − {=q*q}) / {=p*p}.", "y = {x} m."],
          ["Ursprung in der Mitte: y = {H} − a x²; bei x = {p} ist y = 0 ⇒ a = {H} / {=p*p}.", "x = {q}: y = {H} − {H} · {=q*q} / {=p*p} = {H} · ({=p*p} − {=q*q}) / {=p*p}.", "y = {x} m."])),
      K({ w: { min: 3, max: 15 }, P: "8 * w", x: "8 * w * w", d1: "16 * w * w", d2: "4 * w * w", d3: "2 * w", d4: "8 * w * w + 8 * w" },
        [],
        T("Bir bahçıvanın {P} m tel çiti var. Uzun bir duvarın önünde, duvar tarafına çit gerekmeyen dikdörtgen biçimli bir alan çevirecektir (şekilde duvara dik kenarlar x). Çevrilebilecek en büyük alan kaç m²'dir?",
          "A gardener has {P} m of fencing to enclose a rectangle in front of a long wall, with no fence needed along the wall (the sides perpendicular to the wall are x in the figure). What is the largest area that can be enclosed, in m²?",
          "Ein Gärtner hat {P} m Zaun. Vor einer langen Mauer zäunt er ein Rechteck ein; an der Mauer ist kein Zaun nötig (die Seiten senkrecht zur Mauer heißen in der Abbildung x). Wie groß ist die größte Fläche, die er einzäunen kann, in m²?"),
        S(["Duvara paralel kenar: {P} − 2x; alan A(x) = x({P} − 2x) = −2x² + {P}x.", "Tepe noktası: x = {P} / 4 = {=P/4}.", "A = {=P/4} · {=P/2} = {x} m²."],
          ["Side parallel to the wall: {P} − 2x; area A(x) = x({P} − 2x) = −2x² + {P}x.", "Vertex: x = {P} / 4 = {=P/4}.", "A = {=P/4} · {=P/2} = {x} m²."],
          ["Seite parallel zur Mauer: {P} − 2x; Fläche A(x) = x({P} − 2x) = −2x² + {P}x.", "Scheitel: x = {P} / 4 = {=P/4}.", "A = {=P/4} · {=P/2} = {x} m²."])),
    ],
  });
})();
