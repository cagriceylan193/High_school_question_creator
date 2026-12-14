// FİZİK · tork (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile45-12.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-tork-asili-tabela-orta: duvara menteşeli türdeş çubuk + eğik tel/payanda + asılı yük; O'ya göre tork dengesi (açı uzunluklardan) ----------
  { // aile tork-asili-tabela (g = 10 m/s²; sinθ tel/payanda üçgeninin kenarlarından)
    const { X, FC } = QB.ORTAK;
    const T45_ayri = (ex, k) => { const f = Math.pow(10, k), o = []; for (let i = 0; i < ex.length; i++) for (let j = i + 1; j < ex.length; j++) o.push(`round(${f} * (${ex[i]})) != round(${f} * (${ex[j]}))`); return o; };
    const T45_yd = (x, k) => `abs(abs(${Math.pow(10, k)} * (${x}) - round(${Math.pow(10, k)} * (${x}))) - 0.5) > 0.002`;
    const PX0 = 110, XW = 84;
    // T45_sahne: duvar + O menteşesi + yatay çubuk (L m) + tel (çubukta b m'den duvarda h m yukarıya) ya da payanda (duvarda h m aşağıdan)
    //   o: {L, b, h, payanda, y, ipEt, hEt, Met, yukler: [{x, tur: "tabela"|"lamba"|"saksi"|"kafes", et, x2}], dims: [[a, et]]}
    const T45_sahne = (f, o) => {
      const PX = o.px || PX0, y = o.y, xb = XW + o.b * PX, hp = o.h * PX, yd = o.payanda ? y + hp : y - hp;
      let g = f.duvar(XW, Math.min(y, yd) - 10, Math.max(y, yd) + 34, -1) + f.rect(XW, y - 4, o.L * PX, 8, "obj", 1) + f.dot(XW, y, 2.5) + f.text(XW + 9, y + 15, "O", { a: "start", cls: "b", halo: true });
      g += o.payanda ? f.line(XW, yd, xb, y + 4, "ln thick") + f.dot(XW, yd, 2.5) : f.line(xb, y - 4, XW, yd) + f.dot(xb, y - 4, 2.5) + f.dot(XW, yd, 2.5);
      g += f.dimV(XW - 20, Math.min(y, yd), Math.max(y, yd), o.hEt, true, true);
      if (o.ipEt) g += f.text((xb + XW) / 2 + 10, (y + yd) / 2 + (o.payanda ? 10 : -12), o.ipEt, { a: "start", cls: "b", halo: true });
      if (o.Met) g += f.text(XW + o.L * PX * 0.5, y - (o.payanda ? 14 : 16), o.Met, { cls: "mut", halo: true, size: 12 });
      for (const u of o.yukler || []) {
        const x = XW + u.x * PX;
        if (u.tur === "tabela") { const x2 = XW + u.x2 * PX; g += f.line(x, y + 4, x - 4, y + 30) + f.line(x2, y + 4, x2 + 4, y + 30) + f.rect(x - 14, y + 30, x2 - x + 28, 34, "obj", 3) + f.text((x + x2) / 2, y + 47, u.et, { halo: true, size: 12 }); }
        else if (u.tur === "lamba") g += f.line(x, y + 4, x, y + 22) + f.poly([[x - 6, y + 22], [x + 6, y + 22], [x + 16, y + 38], [x - 16, y + 38]]) + f.circle(x, y + 43, 5, "lamp") + f.text(x - 22, y + 34, u.et, { a: "end", halo: true, size: 12 });
        else if (u.tur === "kafes") g += f.line(x, y + 4, x, y + 16) + f.nesne("basket", x - 16, y + 16, 32, 34, "") + f.text(x + 22, y + 36, u.et, { a: "start", halo: true, size: 12 });
        else if (u.tur === "tabela1") g += f.line(x, y + 4, x, y + 20) + f.rect(x - 34, y + 20, 68, 32, "obj", 3) + f.text(x, y + 36, u.et, { halo: true, size: 12 });
        else g += f.poly([[x - 13, y - 30], [x + 13, y - 30], [x + 9, y - 4], [x - 9, y - 4]]) + f.path(`M ${x} ${y - 30} Q ${x - 10} ${y - 46} ${x - 16} ${y - 50} M ${x} ${y - 30} Q ${x + 6} ${y - 48} ${x + 14} ${y - 52}`, "thin") + f.text(x + 18, y - 22, u.et, { a: "start", halo: true, size: 12 });
      }
      (o.dims || []).forEach(([a, et], i) => { g += f.dimH(XW, XW + a * PX, o.yDim + 26 * i, et, false, true); });
      return g;
    };
    const m_ = (f, ad, x) => ad + " = " + f.n(x) + " m";
    const figs = {
      1: (v, f) => { const y = 24 + v.h * PX0, s = f.svg(340, y + 160); s.add(T45_sahne(f, { L: v.L, b: v.L, h: v.h, y, ipEt: "T = ?", hEt: m_(f, "h", v.h), Met: "M = " + f.n(v.M) + " kg",
        yukler: [{ x: v.a1, x2: v.a2, tur: "tabela", et: "m = " + f.n(v.m) + " kg" }], yDim: y + 96, dims: [[v.a1, m_(f, "a_1", v.a1)], [v.a2, m_(f, "a_2", v.a2)], [v.L, m_(f, "L", v.L)]] })); return s; },
      2: (v, f) => { const y = 24 + v.h * PX0, s = f.svg(340, y + 104); s.add(T45_sahne(f, { L: v.L, b: v.b, h: v.h, y, ipEt: "T_{maks} = " + f.n(v.Tm) + " N", hEt: m_(f, "h", v.h), Met: "M = " + f.n(v.M) + " kg",
        yukler: [{ x: v.L - 0.02, tur: "lamba", et: "m = ?" }], yDim: y + 66, dims: [[v.b, m_(f, "b", v.b)], [v.L, m_(f, "L", v.L)]] })); return s; },
      3: (v, f) => { const y = 24 + v.h * PX0, s = f.svg(340, y + 104); s.add(T45_sahne(f, { L: v.L, b: v.L, h: v.h, y, ipEt: "T = " + f.n(v.T) + " N", hEt: m_(f, "h", v.h), Met: "M = " + f.n(v.M) + " kg",
        yukler: [{ x: v.x, tur: "kafes", et: "m = " + f.n(v.m) + " kg" }], yDim: y + 66, dims: [[v.x, "x = ?"], [v.L, m_(f, "L", v.L)]] })); return s; },
      4: (v, f) => { const y = 70, s = f.svg(340, y + v.hs * 220 + 76); s.add(T45_sahne(f, { px: 220, L: v.L, b: v.b, h: v.hs, y, payanda: true, ipEt: "F = ?", hEt: m_(f, "h", v.hs), Met: "M = " + f.n(v.M) + " kg",
        yukler: [{ x: v.xp, tur: "saksi", et: "m = " + f.n(v.m) + " kg" }], yDim: y + v.hs * 220 + 30, dims: [[v.b, m_(f, "b", v.b)], [v.L, m_(f, "L", v.L)]] })); return s; },
      5: (v, f) => { const y = 24 + v.h * PX0, s = f.svg(340, y + 110); s.add(T45_sahne(f, { L: v.L, b: v.L, h: v.h, y, ipEt: "T = " + f.n(v.T) + " N", hEt: m_(f, "h", v.h), Met: "M = ?",
        yukler: [{ x: v.d, tur: "tabela1", et: "m = " + f.n(v.m) + " kg" }], yDim: y + 72, dims: [[v.d, m_(f, "d", v.d)], [v.L, m_(f, "L", v.L)]] })); return s; },
    };
    // (L, h) üçgenleri: 1,2–0,9–1,5; 1,6–1,2–2; 0,9–1,2–1,5
    const LH = { L: "if(p == 1, 1.2, if(p == 2, 1.6, 0.9))", h: "if(p == 1, 0.9, if(p == 2, 1.2, 1.2))" };
    const GEO = X((w) => w("Tel ile çubuk ve duvar bir dik üçgen oluşturur: tel boyu ℓ = √(L² + h²) = √({L}² + {h}²) = {=sqrt(L*L+h*h):1} m, sinθ = h / ℓ = {sn:1} (θ: tel ile çubuk arasındaki açı).",
      "Wire, bar and wall form a right triangle: wire length ℓ = √(L² + h²) = √({L}² + {h}²) = {=sqrt(L*L+h*h):1} m, sinθ = h / ℓ = {sn:1} (θ: angle between wire and bar).",
      "Draht, Stange und Wand bilden ein rechtwinkliges Dreieck: Drahtlänge ℓ = √(L² + h²) = √({L}² + {h}²) = {=sqrt(L*L+h*h):1} m, sinθ = h / ℓ = {sn:1} (θ: Winkel zwischen Draht und Stange)."));
    QB.add({
      id: "fiz12-tork-asili-tabela-orta", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-asili-tabela", outcome: "FİZ.12.1.2",
      celdiriciIsaret: true,
      unit: "N", decimals: 1,
      scenarios: [
        { // k1: dükkân tabelası iki zincirle; çubuğun kendi ağırlığı da var → tel gerilmesi
          vars: { p: { values: [1, 2, 3] }, ...LH, M: { values: [2, 3, 4] }, m: { values: [10, 15, 20] }, a1: "0.3", a2: "L - 0.2", sn: "h / sqrt(L * L + h * h)", cs: "L / sqrt(L * L + h * h)",
            ans: "(M * 10 * L / 2 + m * 5 * (a1 + a2)) / (sn * L)", d1: "m * 5 * (a1 + a2) / (sn * L)", d2: "(M * 10 * L / 2 + m * 5 * (a1 + a2)) / (cs * L)", d3: "(M * 10 * L / 2 + m * 10 * L) / (sn * L)", d4: "(M * 10 * L / 2 + m * 5 * (a1 + a2)) / L" },
          where: [...T45_ayri(["ans", "d1", "d2", "d3", "d4"], 1), T45_yd("ans", 1)],
          answer: "ans", unit: "N", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[1],
          text: X((w) => w("Bir dükkânın duvarına O noktasından menteşeyle tutturulmuş, boyu L = {L} m ve kütlesi M = {M} kg olan türdeş yatay bir çubuğun ucundan duvara bir çelik tel gerilmiştir; tel duvara, menteşenin h = {h} m yukarısından bağlıdır. Kütlesi m = {m} kg olan tabela, çubuğa duvardan a<sub>1</sub> = {a1} m ve a<sub>2</sub> = {a2} m uzaklıktaki iki özdeş düşey zincirle asılıdır; zincirler tabelanın ağırlığını eşit paylaşır. Sistem dengede olduğuna göre teldeki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
            "A uniform horizontal bar of length L = {L} m and mass M = {M} kg is hinged at O to the wall of a shop; a steel wire runs from the end of the bar to the wall and is fixed h = {h} m above the hinge. A sign of mass m = {m} kg hangs from the bar on two identical vertical chains at a<sub>1</sub> = {a1} m and a<sub>2</sub> = {a2} m from the wall; the chains share the sign's weight equally. The system is in equilibrium. What is the tension in the wire, in N? (g = 10 m/s²)",
            "Eine homogene waagerechte Stange der Länge L = {L} m und der Masse M = {M} kg ist im Punkt O drehbar an einer Ladenwand befestigt; vom Stangenende führt ein Stahldraht zur Wand, h = {h} m über dem Gelenk. Ein Schild der Masse m = {m} kg hängt an zwei gleichen senkrechten Ketten im Abstand a<sub>1</sub> = {a1} m und a<sub>2</sub> = {a2} m von der Wand; die Ketten tragen je die Hälfte des Gewichts. Das System ist im Gleichgewicht. Wie groß ist die Zugkraft im Draht in N? (g = 10 m/s²)")),
          steps: X((w, l) => [
            GEO[l],
            w("O'ya göre tork dengesi (menteşe kuvvetinin torku sıfır): T·sinθ·L = M·g·(L/2) + (m·g/2)·a<sub>1</sub> + (m·g/2)·a<sub>2</sub> ⇒ T · {sn:1} · {L} = {M} · 10 · {=L/2:2} + {=m*5} · ({a1} + {a2}) = {=M*5*L+m*5*(a1+a2):1} N·m ⇒ T ≈ {ans:1} N.",
              "Torque balance about O (the hinge force has no torque): T·sinθ·L = M·g·(L/2) + (m·g/2)·a<sub>1</sub> + (m·g/2)·a<sub>2</sub> ⇒ T · {sn:1} · {L} = {M} · 10 · {=L/2:2} + {=m*5} · ({a1} + {a2}) = {=M*5*L+m*5*(a1+a2):1} N·m ⇒ T ≈ {ans:1} N.",
              "Drehmomentgleichgewicht um O (die Gelenkkraft hat kein Drehmoment): T·sinθ·L = M·g·(L/2) + (m·g/2)·a<sub>1</sub> + (m·g/2)·a<sub>2</sub> ⇒ T · {sn:1} · {L} = {M} · 10 · {=L/2:2} + {=m*5} · ({a1} + {a2}) = {=M*5*L+m*5*(a1+a2):1} N·m ⇒ T ≈ {ans:1} N."),
          ]),
        },
        { // k2: ters — sokak lambası; kablo çubuğun ortasından; kablonun dayanabileceği en büyük gerilmeden lambanın en büyük kütlesi
          vars: { p: { values: [1, 2, 3] }, L: "if(p == 1, 1.2, if(p == 2, 1.6, 1.8))", h: "if(p == 1, 0.8, if(p == 2, 0.6, 1.2))", b: "L / 2", Tm: { values: [400, 500, 600, 800] }, M: { values: [2, 4, 5] },
            sn: "h / sqrt(b * b + h * h)", ans: "(Tm * sn * b - M * 5 * L) / (10 * L)", d1: "(Tm * sn * L - M * 5 * L) / (10 * L)", d2: "Tm * sn * b / (10 * L)", d3: "(Tm * b - M * 5 * L) / (10 * L)", d4: "(Tm * sn * b - M * 5 * L) / (10 * b)" },
          where: ["ans >= 3", "ans <= 40", ...T45_ayri(["ans", "d1", "d2", "d3", "d4"], 1), T45_yd("ans", 1)],
          answer: "ans", unit: "kg", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[2],
          text: X((w) => w("Bir binanın duvarına O noktasından menteşeyle tutturulan, boyu L = {L} m ve kütlesi M = {M} kg olan türdeş yatay bir çubuğun ucuna bir sokak lambası asılacaktır. Çubuğu tutan çelik kablo, çubuğun tam ortasına (duvardan b = {b} m) bağlıdır ve duvara menteşenin h = {h} m yukarısından tutturulmuştur. Kablo en çok T<sub>maks</sub> = {Tm} N'luk gerilmeye dayanabiliyor. Asılabilecek lambanın kütlesi en çok kaç kg'dır? (g = 10 m/s²)",
            "A street lamp is to hang from the end of a uniform horizontal bar of length L = {L} m and mass M = {M} kg, hinged at O to the wall of a building. The steel cable holding the bar is attached at the exact middle of the bar (b = {b} m from the wall) and fixed to the wall h = {h} m above the hinge. The cable can withstand a tension of at most T<sub>max</sub> = {Tm} N. What is the largest mass of lamp that can be hung, in kg? (g = 10 m/s²)",
            "Am Ende einer homogenen waagerechten Stange der Länge L = {L} m und der Masse M = {M} kg, die im Punkt O drehbar an einer Hauswand befestigt ist, soll eine Straßenlaterne hängen. Das Stahlseil, das die Stange hält, ist genau in der Stangenmitte (b = {b} m von der Wand) befestigt und h = {h} m über dem Gelenk an der Wand verankert. Das Seil hält höchstens T<sub>max</sub> = {Tm} N aus. Welche Masse in kg darf die Laterne höchstens haben? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kablo, çubuğun ortası ve duvarla bir dik üçgen oluşturur: kablo boyu √(b² + h²) = √({b}² + {h}²) = {=sqrt(b*b+h*h):2} m, sinθ = h / {=sqrt(b*b+h*h):2} = {sn:1}. Kablonun O'ya göre kolu b'dir (L değil).",
              "Cable, half bar and wall form a right triangle: cable length √(b² + h²) = √({b}² + {h}²) = {=sqrt(b*b+h*h):2} m, sinθ = h / {=sqrt(b*b+h*h):2} = {sn:1}. The cable's lever arm about O is b (not L).",
              "Seil, halbe Stange und Wand bilden ein rechtwinkliges Dreieck: Seillänge √(b² + h²) = √({b}² + {h}²) = {=sqrt(b*b+h*h):2} m, sinθ = h / {=sqrt(b*b+h*h):2} = {sn:1}. Der Hebelarm des Seils um O ist b (nicht L)."),
            w("O'ya göre tork dengesi, T = T<sub>maks</sub> iken: T<sub>maks</sub>·sinθ·b = M·g·(L/2) + m·g·L ⇒ {Tm} · {sn:1} · {b} = {=M*5*L:1} + m · 10 · {L} ⇒ m = ({=Tm*sn*b:1} − {=M*5*L:1}) / {=10*L:1} ≈ {ans:1} kg.",
              "Torque balance about O with T = T<sub>max</sub>: T<sub>max</sub>·sinθ·b = M·g·(L/2) + m·g·L ⇒ {Tm} · {sn:1} · {b} = {=M*5*L:1} + m · 10 · {L} ⇒ m = ({=Tm*sn*b:1} − {=M*5*L:1}) / {=10*L:1} ≈ {ans:1} kg.",
              "Drehmomentgleichgewicht um O mit T = T<sub>max</sub>: T<sub>max</sub>·sinθ·b = M·g·(L/2) + m·g·L ⇒ {Tm} · {sn:1} · {b} = {=M*5*L:1} + m · 10 · {L} ⇒ m = ({=Tm*sn*b:1} − {=M*5*L:1}) / {=10*L:1} ≈ {ans:1} kg."),
          ]),
        },
        { // k3: ters — kaydırılabilir kancadaki kuş kafesi; teldeki dinamometre okumasından kafesin duvara uzaklığı
          vars: { p: { values: [1, 2, 3] }, ...LH, M: { values: [2, 3] }, m: { values: [8, 10, 12] }, T: { values: [100, 150, 200, 250, 300] },
            sn: "h / sqrt(L * L + h * h)", cs: "L / sqrt(L * L + h * h)", x: "(T * sn * L - M * 5 * L) / (m * 10)",
            d1: "T * sn * L / (m * 10)", d2: "(T * cs * L - M * 5 * L) / (m * 10)", d3: "(T * L - M * 5 * L) / (m * 10)", d4: "(T * sn * L - M * 10 * L) / (m * 10)" },
          where: ["x >= 0.15", "x <= L - 0.05", "d2 >= 0.05", "d4 >= 0.05", ...T45_ayri(["x", "d1", "d2", "d3", "d4"], 2), T45_yd("x", 2)],
          answer: "x", unit: "m", decimals: 2,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[3],
          text: X((w) => w("Bir kafenin duvarına O noktasından menteşeyle tutturulmuş, boyu L = {L} m ve kütlesi M = {M} kg olan türdeş yatay bir çubuğun ucundan duvara, menteşenin h = {h} m yukarısına bir tel gerilmiştir. Çubuk üzerinde kayabilen bir kancaya m = {m} kg kütleli bir kuş kafesi asılıdır. Tele bağlı bir dinamometre T = {T} N gösterdiğine göre kafes duvardan kaç m uzaktadır? (g = 10 m/s²)",
            "A uniform horizontal bar of length L = {L} m and mass M = {M} kg is hinged at O to the wall of a café; a wire runs from the end of the bar to the wall, h = {h} m above the hinge. A bird cage of mass m = {m} kg hangs from a hook that can slide along the bar. A spring scale in the wire reads T = {T} N. How far from the wall is the cage, in m? (g = 10 m/s²)",
            "Eine homogene waagerechte Stange der Länge L = {L} m und der Masse M = {M} kg ist im Punkt O drehbar an der Wand eines Cafés befestigt; vom Stangenende führt ein Draht zur Wand, h = {h} m über dem Gelenk. An einem verschiebbaren Haken hängt ein Vogelkäfig der Masse m = {m} kg. Ein Kraftmesser im Draht zeigt T = {T} N. Wie weit in m ist der Käfig von der Wand entfernt? (g = 10 m/s²)")),
          steps: X((w, l) => [
            GEO[l],
            w("O'ya göre tork dengesi: T·sinθ·L = M·g·(L/2) + m·g·x ⇒ {T} · {sn:1} · {L} = {=M*5*L:1} + {=m*10} · x ⇒ x = ({=T*sn*L:2} − {=M*5*L:1}) / {=m*10} ≈ {x:2} m.",
              "Torque balance about O: T·sinθ·L = M·g·(L/2) + m·g·x ⇒ {T} · {sn:1} · {L} = {=M*5*L:1} + {=m*10} · x ⇒ x = ({=T*sn*L:2} − {=M*5*L:1}) / {=m*10} ≈ {x:2} m.",
              "Drehmomentgleichgewicht um O: T·sinθ·L = M·g·(L/2) + m·g·x ⇒ {T} · {sn:1} · {L} = {=M*5*L:1} + {=m*10} · x ⇒ x = ({=T*sn*L:2} − {=M*5*L:1}) / {=m*10} ≈ {x:2} m."),
          ]),
        },
        { // k4: duvar rafı — alttan eğik payanda (iter); ucundaki saksı → payandadaki kuvvet
          vars: { q: { values: [1, 2, 3] }, b: "if(q == 1, 0.3, if(q == 2, 0.4, 0.45))", hs: "if(q == 1, 0.4, if(q == 2, 0.3, 0.6))", L: { values: [0.6, 0.8] }, M: { values: [1, 2] }, m: { values: [5, 8, 10] },
            xp: "L - 0.1", sn: "hs / sqrt(b * b + hs * hs)", cs: "b / sqrt(b * b + hs * hs)", ans: "(M * 5 * L + m * 10 * xp) / (sn * b)",
            d1: "m * 10 * xp / (sn * b)", d2: "(M * 5 * L + m * 10 * xp) / (cs * b)", d3: "(M * 5 * L + m * 10 * xp) / (sn * L)", d4: "(M * 5 * L + m * 10 * xp) / b" },
          where: ["L >= b + 0.15", ...T45_ayri(["ans", "d1", "d2", "d3", "d4"], 1), T45_yd("ans", 1)],
          answer: "ans", unit: "N", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[4],
          text: X((w) => w("Boyu L = {L} m ve kütlesi M = {M} kg olan türdeş yatay bir raf tahtası, duvara O noktasından menteşeyle tutturulmuştur. Raf, alttan eğik hafif bir payandayla desteklenir: payanda duvara menteşenin h = {hs} m aşağısından, rafa ise duvardan b = {b} m uzaklıktan bağlıdır ve rafı yukarı doğru iter. Rafın duvardan {xp} m uzaklığına m = {m} kg kütleli bir saksı konmuştur. Payandanın rafa uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "A uniform horizontal shelf board of length L = {L} m and mass M = {M} kg is hinged at O to a wall. The shelf is supported from below by a light inclined strut: the strut is fixed to the wall h = {hs} m below the hinge and to the shelf b = {b} m from the wall, and it pushes the shelf upwards. A flower pot of mass m = {m} kg stands on the shelf {xp} m from the wall. What force does the strut exert on the shelf, in N? (g = 10 m/s²)",
            "Ein homogenes waagerechtes Regalbrett der Länge L = {L} m und der Masse M = {M} kg ist im Punkt O drehbar an einer Wand befestigt. Von unten stützt es eine leichte schräge Strebe: Sie sitzt h = {hs} m unter dem Gelenk an der Wand und b = {b} m von der Wand am Brett und drückt das Brett nach oben. Im Abstand {xp} m von der Wand steht ein Blumentopf der Masse m = {m} kg. Welche Kraft in N übt die Strebe auf das Brett aus? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Payanda, raf ve duvar bir dik üçgen oluşturur: payanda boyu √(b² + h²) = √({b}² + {hs}²) = {=sqrt(b*b+hs*hs):2} m; payanda ile raf arasındaki açı için sinθ = h / {=sqrt(b*b+hs*hs):2} = {sn:1}. Payanda kuvvetinin rafa dik bileşeni F·sinθ, kolu b'dir.",
              "Strut, shelf and wall form a right triangle: strut length √(b² + h²) = √({b}² + {hs}²) = {=sqrt(b*b+hs*hs):2} m; for the angle between strut and shelf sinθ = h / {=sqrt(b*b+hs*hs):2} = {sn:1}. The component of the strut force perpendicular to the shelf is F·sinθ, with lever arm b.",
              "Strebe, Brett und Wand bilden ein rechtwinkliges Dreieck: Strebenlänge √(b² + h²) = √({b}² + {hs}²) = {=sqrt(b*b+hs*hs):2} m; für den Winkel zwischen Strebe und Brett gilt sinθ = h / {=sqrt(b*b+hs*hs):2} = {sn:1}. Die zum Brett senkrechte Komponente der Strebenkraft ist F·sinθ, ihr Hebelarm b."),
            w("O'ya göre tork dengesi: F·sinθ·b = M·g·(L/2) + m·g·{xp} ⇒ F · {sn:1} · {b} = {=M*5*L:1} + {=m*10*xp:1} ⇒ F ≈ {ans:1} N.",
              "Torque balance about O: F·sinθ·b = M·g·(L/2) + m·g·{xp} ⇒ F · {sn:1} · {b} = {=M*5*L:1} + {=m*10*xp:1} ⇒ F ≈ {ans:1} N.",
              "Drehmomentgleichgewicht um O: F·sinθ·b = M·g·(L/2) + m·g·{xp} ⇒ F · {sn:1} · {b} = {=M*5*L:1} + {=m*10*xp:1} ⇒ F ≈ {ans:1} N."),
          ]),
        },
        { // k5: ters — otel tabelası; teldeki gerilme ölçülünce çubuğun kendi kütlesi
          vars: { p: { values: [1, 2, 3] }, ...LH, m: { values: [6, 8, 10] }, T: { values: [120, 150, 180, 200, 250, 300] }, d: "L - 0.2",
            sn: "h / sqrt(L * L + h * h)", cs: "L / sqrt(L * L + h * h)", ans: "2 * (T * sn * L - m * 10 * d) / (10 * L)",
            d1: "ans / 2", d2: "2 * (T * L - m * 10 * d) / (10 * L)", d3: "2 * (T * cs * L - m * 10 * d) / (10 * L)", d4: "2 * (T * sn * L - m * 10 * L) / (10 * L)" },
          where: ["ans >= 1", "ans <= 10", "d3 >= 0.2", "d4 >= 0.2", ...T45_ayri(["ans", "d1", "d2", "d3", "d4"], 1), T45_yd("ans", 1)],
          answer: "ans", unit: "kg", decimals: 1,
          distractors: ["d1", "d2", "d3", "d4"],
          figure: figs[5],
          text: X((w) => w("Bir otelin girişinde, duvara O noktasından menteşeyle tutturulmuş, boyu L = {L} m olan türdeş yatay bir çubuğun ucundan duvara, menteşenin h = {h} m yukarısına bir tel gerilmiştir. Kütlesi m = {m} kg olan tabela, çubuğa duvardan d = {d} m uzaklıktaki tek bir kancayla asılıdır. Teldeki gerilme kuvveti T = {T} N ölçüldüğüne göre çubuğun kütlesi kaç kg'dır? (g = 10 m/s²)",
            "At a hotel entrance a uniform horizontal bar of length L = {L} m is hinged at O to the wall; a wire runs from the end of the bar to the wall, h = {h} m above the hinge. A sign of mass m = {m} kg hangs from a single hook d = {d} m from the wall. The tension in the wire is measured as T = {T} N. What is the mass of the bar, in kg? (g = 10 m/s²)",
            "Am Eingang eines Hotels ist eine homogene waagerechte Stange der Länge L = {L} m im Punkt O drehbar an der Wand befestigt; vom Stangenende führt ein Draht zur Wand, h = {h} m über dem Gelenk. Ein Schild der Masse m = {m} kg hängt an einem einzigen Haken d = {d} m von der Wand. Die Zugkraft im Draht wird zu T = {T} N gemessen. Welche Masse in kg hat die Stange? (g = 10 m/s²)")),
          steps: X((w, l) => [
            GEO[l],
            w("O'ya göre tork dengesi; çubuğun ağırlığı ortasından (L/2) etki eder: T·sinθ·L = M·g·(L/2) + m·g·d ⇒ {T} · {sn:1} · {L} = M · 10 · {=L/2:2} + {=m*10} · {d} ⇒ M = ({=T*sn*L:2} − {=m*10*d:1}) / {=5*L:1} ≈ {ans:1} kg.",
              "Torque balance about O; the bar's weight acts at its middle (L/2): T·sinθ·L = M·g·(L/2) + m·g·d ⇒ {T} · {sn:1} · {L} = M · 10 · {=L/2:2} + {=m*10} · {d} ⇒ M = ({=T*sn*L:2} − {=m*10*d:1}) / {=5*L:1} ≈ {ans:1} kg.",
              "Drehmomentgleichgewicht um O; das Gewicht der Stange greift in ihrer Mitte (L/2) an: T·sinθ·L = M·g·(L/2) + m·g·d ⇒ {T} · {sn:1} · {L} = M · 10 · {=L/2:2} + {=m*10} · {d} ⇒ M = ({=T*sn*L:2} − {=m*10*d:1}) / {=5*L:1} ≈ {ans:1} kg."),
          ]),
        },
      ],
    });
  }

})();
