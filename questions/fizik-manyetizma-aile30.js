// FİZİK · manyetizma (10. sınıf) — aile 30: açık uçlu iki kalıp (düzgün alanda akım taşıyan telin kuvveti ve ivmesi; iki paralel telin bileşke alanı).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile30.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC, L3 } = QB.ORTAK;

  // ---------- Aile "manyetizma-tel-kuvvet" (10 | manyetizma, açık uçlu): F = B·I·L·sinθ ve telin ivmesi ----------
  {
    // sayfaya dik düzgün alan simgeleri, içeri (×) ya da dışarı (•)
    const alan = (f, x1, x2, y1, y2, ic) => f.rect(x1, y1, x2 - x1, y2 - y1, "ghost") + f.alanDik(x1 + 14, x2, y1 + 14, y2, 28, ic ? "×" : "•");
    const ek = { sn: "if(th == 90, 1, if(th == 53, 0.8, if(th == 37, 0.6, 0.5)))", F: "B * I * L * sn / 100" };
    QB.add({
      id: "yazili-manyetizma-tel-kuvvet-ivme", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      aile: "manyetizma-tel-kuvvet",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "mN", answer: "F", decimals: 1,
          text: L3("Manyetik alanın iletken tele uyguladığı kuvvetin büyüklüğü kaç mN'dur? (1 mN = 10<sup>−3</sup> N; sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)", "What is the magnitude of the force the magnetic field exerts on the conducting wire, in mN? (1 mN = 10<sup>−3</sup> N; sin30° = 0.5; sin37° = 0.6; sin53° = 0.8)", "Wie groß ist der Betrag der Kraft, die das Magnetfeld auf den Leiter ausübt, in mN? (1 mN = 10<sup>−3</sup> N; sin30° = 0,5; sin37° = 0,6; sin53° = 0,8)"),
          partial: [{ points: 1, text: L3("F = B·I·L·sinθ bağıntısını yazar; B'yi T, L'yi m'ye çevirir.", "Writes F = B·I·L·sinθ and converts B to T and L to m.", "Schreibt F = B·I·L·sinθ und rechnet B in T und L in m um.") }],
          solution: L3("B = {B} mT = {=B/1000:3} T, L = {L} cm = {=L/100:2} m. F = B·I·L·sinθ = {=B/1000:3} · {I} · {=L/100:2} · {sn} = {=F/1000:4} N = {F} mN.", "B = {B} mT = {=B/1000:3} T, L = {L} cm = {=L/100:2} m. F = B·I·L·sinθ = {=B/1000:3} · {I} · {=L/100:2} · {sn} = {=F/1000:4} N = {F} mN.", "B = {B} mT = {=B/1000:3} T, L = {L} cm = {=L/100:2} m. F = B·I·L·sinθ = {=B/1000:3} · {I} · {=L/100:2} · {sn} = {=F/1000:4} N = {F} mN.") },
        { kind: "number", points: 3, unit: "m/s²", answer: "a", decimals: 1,
          text: L3("Telin (çubuğun) kütlesi {m} g'dır. {if:kurgu == 1|Tel yatay durumda asılı kalacak yerde yukarı doğru ivmelenmektedir; telin ivmesi kaç m/s²'dir? (g = 10 m/s²)|{if:kurgu == 4|Kayan çubuğa {f} mN'luk sabit bir sürtünme kuvveti etki ediyor; çubuğun ivmesi kaç m/s²'dir?|{if:kurgu == 5|Raylar yatayla {al}° açı yapıyor ve sürtünme yok; çubuğun eğim boyunca yukarı doğru ivmesi kaç m/s²'dir? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8; sin53° = 0,8; cos53° = 0,6)|Sürtünme yoktur; telin ivmesi kaç m/s²'dir?}}}", "The mass of the wire (rod) is {m} g. {if:kurgu == 1|Instead of staying suspended, the horizontal wire accelerates upwards; what is its acceleration, in m/s²? (g = 10 m/s²)|{if:kurgu == 4|A constant friction force of {f} mN acts on the sliding rod; what is its acceleration, in m/s²?|{if:kurgu == 5|The rails make an angle of {al}° with the horizontal and there is no friction; what is the rod's acceleration up the slope, in m/s²? (g = 10 m/s²; sin37° = 0.6; cos37° = 0.8; sin53° = 0.8; cos53° = 0.6)|There is no friction; what is the wire's acceleration, in m/s²?}}}", "Die Masse des Drahtes (Stabes) beträgt {m} g. {if:kurgu == 1|Statt zu schweben, beschleunigt der waagerechte Draht nach oben; wie groß ist seine Beschleunigung in m/s²? (g = 10 m/s²)|{if:kurgu == 4|Auf den gleitenden Stab wirkt eine konstante Reibungskraft von {f} mN; wie groß ist seine Beschleunigung in m/s²?|{if:kurgu == 5|Die Schienen bilden mit der Waagerechten {al}° und es gibt keine Reibung; wie groß ist die Beschleunigung des Stabes die Schräge hinauf in m/s²? (g = 10 m/s²; sin37° = 0,6; cos37° = 0,8; sin53° = 0,8; cos53° = 0,6)|Es gibt keine Reibung; wie groß ist die Beschleunigung des Drahtes in m/s²?}}}"),
          solution: L3("{if:kurgu == 1|Net kuvvet = F − m·g = {F} − {=m*10} = {=F-m*10:1} mN; a = ΣF / m = {=F-m*10:1} / {m} = {a} m/s² (mN / g = m/s²).|{if:kurgu == 4|Net kuvvet = F − f = {F} − {f} = {=F-f:1} mN; a = {=F-f:1} / {m} = {a} m/s² (mN / g = m/s²).|{if:kurgu == 5|Eğim boyunca net kuvvet = F·cosα − m·g·sinα = {=F*cs:1} − {=m*10*sn2:1} = {=F*cs-m*10*sn2:1} mN; a = {=F*cs-m*10*sn2:1} / {m} = {a} m/s² (mN / g = m/s²).|a = F / m = {F} / {m} = {a} m/s² (mN / g = m/s²).}}}", "{if:kurgu == 1|Net force = F − m·g = {F} − {=m*10} = {=F-m*10:1} mN; a = ΣF / m = {=F-m*10:1} / {m} = {a} m/s² (mN / g = m/s²).|{if:kurgu == 4|Net force = F − f = {F} − {f} = {=F-f:1} mN; a = {=F-f:1} / {m} = {a} m/s² (mN / g = m/s²).|{if:kurgu == 5|Net force along the slope = F·cosα − m·g·sinα = {=F*cs:1} − {=m*10*sn2:1} = {=F*cs-m*10*sn2:1} mN; a = {=F*cs-m*10*sn2:1} / {m} = {a} m/s² (mN / g = m/s²).|a = F / m = {F} / {m} = {a} m/s² (mN / g = m/s²).}}}", "{if:kurgu == 1|Nettokraft = F − m·g = {F} − {=m*10} = {=F-m*10:1} mN; a = ΣF / m = {=F-m*10:1} / {m} = {a} m/s² (mN / g = m/s²).|{if:kurgu == 4|Nettokraft = F − f = {F} − {f} = {=F-f:1} mN; a = {=F-f:1} / {m} = {a} m/s² (mN / g = m/s²).|{if:kurgu == 5|Nettokraft längs der Schräge = F·cosα − m·g·sinα = {=F*cs:1} − {=m*10*sn2:1} = {=F*cs-m*10*sn2:1} mN; a = {=F*cs-m*10*sn2:1} / {m} = {a} m/s² (mN / g = m/s²).|a = F / m = {F} / {m} = {a} m/s² (mN / g = m/s²).}}}") },
        { kind: "number", points: 2, unit: "m/s", answer: "v", decimals: 1,
          text: L3("Tel (çubuk) durgun hâlden bırakılırsa t = {t} s sonraki hızı kaç m/s olur?", "If the wire (rod) is released from rest, what is its speed after t = {t} s, in m/s?", "Wird der Draht (Stab) aus der Ruhe losgelassen, wie groß ist seine Geschwindigkeit nach t = {t} s in m/s?"),
          solution: L3("v = a·t = {a} · {t} = {v} m/s.", "v = a·t = {a} · {t} = {v} m/s.", "v = a·t = {a} · {t} = {v} m/s.") },
      ],
      scenarios: [
        { // k1 alan içinde yatay tel, kuvvet ağırlıktan büyük (yükselir)
          vars: { th: 90, B: { values: [100, 200, 250] }, I: { values: [4, 5, 8, 10] }, L: { values: [20, 25, 40] }, m: { values: [5, 8, 10, 20] }, t: { values: [2, 3, 4] }, f: 0, al: 0, cs: 1, sn2: 0, ...ek, a: "F / m - 10", v: "a * t" },
          where: ["F > m * 10"],
          figure: (v, f) => {
            const s = f.svg(340, 160);
            s.add(alan(f, 30, 310, 34, 152, true), f.akimTeli(60, 92, 280, 92, { et: "" }), f.dimH(60, 280, 126, "", true, true), f.text(30, 10, "B = " + f.$("B") + " mT · I = " + f.$("I") + " A · L = " + f.$("L") + " cm", { cls: "mut", a: "start" }));
            return s;
          },
          text: X((w) => w("Sayfa düzlemine dik, içeri yönlü B = {B} mT'lık düzgün bir manyetik alanda, alana dik duran {L} cm uzunluğunda yatay bir iletken telden I = {I} A akım geçiyor (şekil). Tel serbest bırakılıyor. Aşağıdaki soruları cevaplayınız.",
            "A horizontal conducting wire {L} cm long, perpendicular to a uniform magnetic field B = {B} mT directed into the page, carries a current of I = {I} A (figure). The wire is released. Answer the questions.",
            "Ein waagerechter, {L} cm langer Leiter steht senkrecht zu einem homogenen Magnetfeld B = {B} mT, das in die Zeichenebene hineinzeigt, und führt einen Strom von I = {I} A (Abbildung). Der Draht wird losgelassen. Beantworte die Fragen.")),
        },
        { // k2 yatay raylar üstünde kayan çubuk (üstten görünüş), sürtünmesiz
          vars: { th: 90, B: { values: [50, 100, 200] }, I: { values: [2, 4, 5, 10] }, L: { values: [20, 25, 40, 50] }, m: { values: [20, 25, 40, 50] }, t: { values: [2, 3, 4, 5] }, f: 0, al: 0, cs: 1, sn2: 0, ...ek, a: "F / m", v: "a * t" },
          figure: (v, f) => {
            const s = f.svg(340, 160);
            s.add(alan(f, 24, 316, 34, 152, false), f.line(40, 62, 300, 62, "ln thick"), f.line(40, 118, 300, 118, "ln thick"), f.rect(76, 58, 12, 64, "obj", 2), f.arrow(82, 70, 82, 108, "acc"), f.dimV(52, 62, 118, "", true, true), f.text(24, 10, "B = " + f.$("B") + " mT · I = " + f.$("I") + " A · L = " + f.$("L") + " cm", { cls: "mut", a: "start" }));
            return s;
          },
          text: X((w) => w("Yatay düzlemdeki, aralarında {L} cm bulunan iki paralel iletken ray üzerinde sürtünmesiz kayabilen iletken bir çubuktan I = {I} A akım geçiyor. Yataya dik, yukarı yönlü (okuyucuya doğru) B = {B} mT'lık düzgün alan vardır (şekil, üstten görünüş). Çubuk durgun hâlden bırakılıyor. Aşağıdaki soruları cevaplayınız.",
            "A conducting rod that can slide without friction on two parallel conducting rails {L} cm apart in a horizontal plane carries a current of I = {I} A. A uniform magnetic field of B = {B} mT perpendicular to the plane (pointing towards the reader) is present (figure, top view). The rod is released from rest. Answer the questions.",
            "Ein Leiterstab, der auf zwei parallelen, {L} cm voneinander entfernten Leiterschienen in einer waagerechten Ebene reibungsfrei gleiten kann, führt einen Strom von I = {I} A. Es gibt ein homogenes Magnetfeld von B = {B} mT senkrecht zur Ebene (zum Betrachter hin) (Abbildung, Draufsicht). Der Stab wird aus der Ruhe losgelassen. Beantworte die Fragen.")),
        },
        { // k3 telin alanla açısı θ
          vars: { th: { values: [30, 37, 53] }, B: { values: [100, 200, 250] }, I: { values: [4, 5, 10] }, L: { values: [20, 25, 40, 50] }, m: { values: [20, 25, 40, 50] }, t: { values: [2, 3, 4] }, f: 0, al: 0, cs: 1, sn2: 0, ...ek, a: "F / m", v: "a * t" },
          figure: (v, f) => {
            const s = f.svg(340, 160), r = (v.th * Math.PI) / 180, cx = 170, cy = 86, len = 80;
            s.add(f.rect(24, 24, 292, 124, "ghost"));
            [44, 72, 100, 128].forEach((y) => s.add(f.arrow(40, y, 100, y, "ln")));
            s.add(f.text(32, 14, "B = " + f.$("B") + " mT", { cls: "mut", halo: true, a: "start" }));
            s.add(f.akimTeli(cx - len * Math.cos(r), cy + len * Math.sin(r), cx + len * Math.cos(r), cy - len * Math.sin(r), { et: "" }), f.dashed(cx - 6, cy, cx + 110, cy));
            s.add(f.text(cx + 78, cy - 12, "θ = " + v.th + "°", { cls: "mut", halo: true, a: "start" }), f.text(240, 138, "I = " + f.$("I") + " A · L = " + f.$("L") + " cm", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("{L} cm uzunluğundaki bir iletken telden I = {I} A akım geçiyor. Tel, yatay bir düzlemde B = {B} mT'lık düzgün alana göre θ = {th}° açı yapacak biçimde duruyor (şekil, üstten görünüş); yüzey sürtünmesizdir. Tel durgun hâlden bırakılıyor. Aşağıdaki soruları cevaplayınız.",
            "A conducting wire {L} cm long carries a current of I = {I} A. The wire lies in a horizontal plane at an angle of θ = {th}° to a uniform field of B = {B} mT (figure, top view); the surface is frictionless. The wire is released from rest. Answer the questions.",
            "Ein {L} cm langer Leiter führt einen Strom von I = {I} A. Der Draht liegt in einer waagerechten Ebene unter einem Winkel von θ = {th}° zu einem homogenen Feld von B = {B} mT (Abbildung, Draufsicht); die Fläche ist reibungsfrei. Der Draht wird aus der Ruhe losgelassen. Beantworte die Fragen.")),
        },
        { // k4 pürüzlü raylarda: sabit sürtünme
          vars: { th: 90, B: { values: [100, 200, 250] }, I: { values: [4, 5, 8, 10] }, L: { values: [20, 25, 40, 50] }, m: { values: [20, 25, 40, 50] }, t: { values: [2, 3, 4] }, f: { values: [10, 20, 30, 40] }, al: 0, cs: 1, sn2: 0, ...ek, a: "(F - f) / m", v: "a * t" },
          where: ["F > f"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(alan(f, 24, 316, 44, 162, true), f.line(40, 72, 300, 72, "ln thick"), f.line(40, 128, 300, 128, "ln thick"), f.rect(76, 68, 12, 64, "obj", 2), f.arrow(82, 80, 82, 118, "acc"), f.dimV(52, 72, 128, "", true, true), f.text(24, 10, "B = " + f.$("B") + " mT · I = " + f.$("I") + " A · L = " + f.$("L") + " cm", { cls: "mut", a: "start" }));
            s.add(f.arrow(176, 28, 146, 28, "acc"), f.text(186, 28, FC(f, "sürtünme: ", "friction: ", "Reibung: ") + f.$("f") + " mN", { cls: "mut", a: "start" }));
            return s;
          },
          text: X((w) => w("Yatay düzlemde, aralarında {L} cm bulunan iki pürüzlü iletken ray üzerindeki iletken çubuktan I = {I} A akım geçiyor; yataya dik, içeri yönlü B = {B} mT'lık düzgün alan vardır (şekil, üstten görünüş). Çubuk kayarken sabit {f} mN'luk bir sürtünme kuvveti etki ediyor. Çubuk durgun hâlden bırakılıyor. Aşağıdaki soruları cevaplayınız.",
            "A conducting rod on two rough conducting rails {L} cm apart in a horizontal plane carries a current of I = {I} A; a uniform field of B = {B} mT perpendicular to the plane (into the page) is present (figure, top view). While the rod slides, a constant friction force of {f} mN acts on it. The rod is released from rest. Answer the questions.",
            "Ein Leiterstab auf zwei rauen Leiterschienen mit {L} cm Abstand in einer waagerechten Ebene führt einen Strom von I = {I} A; es gibt ein homogenes Feld von B = {B} mT senkrecht zur Ebene (in die Zeichenebene) (Abbildung, Draufsicht). Während der Stab gleitet, wirkt eine konstante Reibungskraft von {f} mN. Der Stab wird aus der Ruhe losgelassen. Beantworte die Fragen.")),
        },
        { // k5 eğik raylar, düşey alan
          vars: { th: 90, al: { values: [37, 53] }, B: { values: [200, 250, 300] }, I: { values: [8, 10, 12] }, L: { values: [25, 40, 50] }, m: { values: [10, 20, 25] }, t: { values: [2, 3, 4] }, f: 0, cs: "if(al == 37, 0.8, 0.6)", sn2: "if(al == 37, 0.6, 0.8)", ...ek, a: "(F * cs - m * 10 * sn2) / m", v: "a * t" },
          where: ["F * cs > m * 10 * sn2"],
          figure: (v, f) => {
            const s = f.svg(340, 160), a = (v.al * Math.PI) / 180, L = Math.round(125 / Math.tan(a));
            const x0 = 30, yb = 140, xt = x0 + Math.min(L, 220), ht = (xt - x0) * Math.tan(a);
            s.add(f.egikDuzlem({ x: x0, yb, L: xt - x0, aci: v.al, aciEt: "α", blok: { s: 0.5, w: 8, h: 28, et: "" } }), f.text(250, 24, "B = " + f.$("B") + " mT", { cls: "mut", halo: true, a: "start" }), f.text(250, 44, "I = " + f.$("I") + " A", { cls: "mut", halo: true, a: "start" }), f.text(250, 64, "L = " + f.$("L") + " cm", { cls: "mut", halo: true, a: "start" }));
            [60, 100, 140].forEach((x) => s.add(f.arrow(x, 52, x, 18, "ln")));
            s.add(f.text(250, 84, "α = " + v.al + "°", { cls: "mut", halo: true, a: "start" }));
            return s;
          },
          text: X((w) => w("Sürtünmesiz, yatayla α = {al}° açı yapan iletken eğik raylar üzerinde, raylara dik ve yatay duran {L} cm uzunluğundaki çubuktan I = {I} A akım geçiyor. Yukarı yönlü, düşey B = {B} mT'lık düzgün alan vardır (şekil, yandan görünüş). Çubuk durgun hâlden bırakılıyor. Aşağıdaki soruları cevaplayınız (alan, çubuğa dik; F yatay doğrultudadır).",
            "On frictionless conducting inclined rails at α = {al}° to the horizontal lies a horizontal rod {L} cm long, perpendicular to the rails, carrying a current of I = {I} A. A vertical, upward uniform field of B = {B} mT is present (figure, side view). The rod is released from rest. Answer the questions (the field is perpendicular to the rod; F acts horizontally).",
            "Auf reibungsfreien, leitenden schiefen Schienen mit α = {al}° zur Waagerechten liegt ein waagerechter, {L} cm langer Stab senkrecht zu den Schienen und führt einen Strom von I = {I} A. Es gibt ein senkrechtes, nach oben gerichtetes homogenes Feld von B = {B} mT (Abbildung, Seitenansicht). Der Stab wird aus der Ruhe losgelassen. Beantworte die Fragen (das Feld steht senkrecht zum Stab; F wirkt waagerecht).")),
        },
      ],
    });
  }

  // ---------- Aile "manyetizma-iki-tel-alan" (10 | manyetizma, açık uçlu): iki paralel telin bir noktadaki bileşke alanı ----------
  {
    // üstten görünüş: teller ve P noktası, uzaklıklar ölçekli. tel: [x(cm), y(cm), dışarı mı]; P: [x, y]
    const telFig = (o) => (v, f) => {
      const s = f.svg(340, 172), px = o.sc, ox = 30, oy = 100;
      const X = (c) => ox + c * px, Y = (c) => oy - c * px;
      o.teller.forEach(([cx, cy, dis, ad], i) => s.add(f.dikTel(X(cx(v)), Y(cy(v)), dis(v)), f.text(X(cx(v)), Y(cy(v)) - 22, ad, { cls: "b", halo: true })));
      const P = o.P(v);
      s.add(f.dot(X(P[0]), Y(P[1]), 3.5), f.text(X(P[0]) + 8, Y(P[1]) - 10, "P", { cls: "b", halo: true, a: "start" }));
      (o.olcu || []).forEach((q) => s.add(q(f, v, X, Y)));
      return s;
    };
    const ek = { B1: "20 * I1 / r1", B2: "20 * I2 / r2" };
    QB.add({
      id: "yazili-manyetizma-iki-tel-bileske-alan", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
      aile: "manyetizma-iki-tel-alan",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "μT", answer: "B1", decimals: 1,
          text: L3("Yalnız K telinin P noktasında oluşturduğu manyetik alanın büyüklüğü kaç μT'dır? (μ<sub>0</sub>/2π = 2·10<sup>−7</sup> T·m/A)", "What is the magnitude of the magnetic field that wire K alone produces at point P, in μT? (μ<sub>0</sub>/2π = 2·10<sup>−7</sup> T·m/A)", "Wie groß ist der Betrag des Magnetfelds, das allein Draht K im Punkt P erzeugt, in μT? (μ<sub>0</sub>/2π = 2·10<sup>−7</sup> T·m/A)"),
          solution: L3("B<sub>K</sub> = 2·10<sup>−7</sup> · I<sub>K</sub> / r<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100:3} = {=B1/1000000:7} T = {B1} μT.", "B<sub>K</sub> = 2·10<sup>−7</sup> · I<sub>K</sub> / r<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100:3} = {=B1/1000000:7} T = {B1} μT.", "B<sub>K</sub> = 2·10<sup>−7</sup> · I<sub>K</sub> / r<sub>K</sub> = 2·10<sup>−7</sup> · {I1} / {=r1/100:3} = {=B1/1000000:7} T = {B1} μT.") },
        { kind: "number", points: 2, unit: "μT", answer: "B2", decimals: 1,
          text: L3("Yalnız L telinin P noktasında oluşturduğu manyetik alanın büyüklüğü kaç μT'dır?", "What is the magnitude of the magnetic field that wire L alone produces at point P, in μT?", "Wie groß ist der Betrag des Magnetfelds, das allein Draht L im Punkt P erzeugt, in μT?"),
          solution: L3("B<sub>L</sub> = 2·10<sup>−7</sup> · I<sub>L</sub> / r<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100:3} = {=B2/1000000:7} T = {B2} μT.", "B<sub>L</sub> = 2·10<sup>−7</sup> · I<sub>L</sub> / r<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100:3} = {=B2/1000000:7} T = {B2} μT.", "B<sub>L</sub> = 2·10<sup>−7</sup> · I<sub>L</sub> / r<sub>L</sub> = 2·10<sup>−7</sup> · {I2} / {=r2/100:3} = {=B2/1000000:7} T = {B2} μT.") },
        { kind: "number", points: 4, unit: "μT", answer: "Bn", decimals: 1,
          text: L3("P noktasındaki bileşke manyetik alanın büyüklüğü kaç μT'dır? (Sağ el kuralıyla iki alanın yönlerini karşılaştırınız.)", "What is the magnitude of the resultant magnetic field at P, in μT? (Compare the directions of the two fields with the right-hand rule.)", "Wie groß ist der Betrag des resultierenden Magnetfelds in P in μT? (Vergleiche die Richtungen der beiden Felder mit der Rechte-Hand-Regel.)"),
          partial: [{ points: 2, text: L3("Sağ el kuralıyla iki alanın yönünü doğru belirler ({if:kurgu == 5|birbirine dik|{if:kurgu == 1|zıt yönlü|{if:kurgu == 2|aynı yönlü|{if:kurgu == 3|aynı yönlü|zıt yönlü}}}}).", "Finds the directions of the two fields correctly ({if:kurgu == 5|perpendicular|{if:kurgu == 1|opposite|{if:kurgu == 2|the same|{if:kurgu == 3|the same|opposite}}}}).", "Bestimmt die Richtungen der beiden Felder richtig ({if:kurgu == 5|senkrecht zueinander|{if:kurgu == 1|entgegengesetzt|{if:kurgu == 2|gleichgerichtet|{if:kurgu == 3|gleichgerichtet|entgegengesetzt}}}}).") }],
          solution: L3("{if:kurgu == 5|Sağ el kuralına göre B<sub>K</sub> ve B<sub>L</sub> birbirine diktir: B = √(B<sub>K</sub>² + B<sub>L</sub>²) = √({=B1:1}² + {=B2:1}²) = {Bn} μT.|{if:kurgu == 1|Sağ el kuralına göre P'de iki alan zıt yönlüdür: B = B<sub>büyük</sub> − B<sub>küçük</sub> = {=max(B1,B2):1} − {=min(B1,B2):1} = {Bn} μT.|{if:kurgu == 2|Sağ el kuralına göre P'de iki alan aynı yönlüdür: B = B<sub>K</sub> + B<sub>L</sub> = {=B1:1} + {=B2:1} = {Bn} μT.|{if:kurgu == 3|Sağ el kuralına göre P'de iki alan aynı yönlüdür: B = B<sub>K</sub> + B<sub>L</sub> = {=B1:1} + {=B2:1} = {Bn} μT.|Sağ el kuralına göre P'de iki alan zıt yönlüdür: B = B<sub>büyük</sub> − B<sub>küçük</sub> = {=max(B1,B2):1} − {=min(B1,B2):1} = {Bn} μT.}}}}", "{if:kurgu == 5|By the right-hand rule B<sub>K</sub> and B<sub>L</sub> are perpendicular: B = √(B<sub>K</sub>² + B<sub>L</sub>²) = √({=B1:1}² + {=B2:1}²) = {Bn} μT.|{if:kurgu == 1|By the right-hand rule the two fields point in opposite directions at P: B = B<sub>larger</sub> − B<sub>smaller</sub> = {=max(B1,B2):1} − {=min(B1,B2):1} = {Bn} μT.|{if:kurgu == 2|By the right-hand rule the two fields point the same way at P: B = B<sub>K</sub> + B<sub>L</sub> = {=B1:1} + {=B2:1} = {Bn} μT.|{if:kurgu == 3|By the right-hand rule the two fields point the same way at P: B = B<sub>K</sub> + B<sub>L</sub> = {=B1:1} + {=B2:1} = {Bn} μT.|By the right-hand rule the two fields point in opposite directions at P: B = B<sub>larger</sub> − B<sub>smaller</sub> = {=max(B1,B2):1} − {=min(B1,B2):1} = {Bn} μT.}}}}", "{if:kurgu == 5|Nach der Rechte-Hand-Regel stehen B<sub>K</sub> und B<sub>L</sub> senkrecht zueinander: B = √(B<sub>K</sub>² + B<sub>L</sub>²) = √({=B1:1}² + {=B2:1}²) = {Bn} μT.|{if:kurgu == 1|Nach der Rechte-Hand-Regel sind die beiden Felder in P entgegengesetzt gerichtet: B = B<sub>größer</sub> − B<sub>kleiner</sub> = {=max(B1,B2):1} − {=min(B1,B2):1} = {Bn} μT.|{if:kurgu == 2|Nach der Rechte-Hand-Regel sind die beiden Felder in P gleichgerichtet: B = B<sub>K</sub> + B<sub>L</sub> = {=B1:1} + {=B2:1} = {Bn} μT.|{if:kurgu == 3|Nach der Rechte-Hand-Regel sind die beiden Felder in P gleichgerichtet: B = B<sub>K</sub> + B<sub>L</sub> = {=B1:1} + {=B2:1} = {Bn} μT.|Nach der Rechte-Hand-Regel sind die beiden Felder in P entgegengesetzt gerichtet: B = B<sub>größer</sub> − B<sub>kleiner</sub> = {=max(B1,B2):1} − {=min(B1,B2):1} = {Bn} μT.}}}}") },
      ],
      scenarios: [
        { // k1 P iki telin arasında, akımlar aynı yönde (alanlar zıt)
          vars: { I1: { values: [10, 15, 20] }, I2: { values: [5, 10, 20, 30] }, r1: { values: [4, 5, 6] }, r2: { values: [6, 10, 12] }, ...ek, Bn: "abs(B1 - B2)" },
          where: ["B1 != B2"],
          figure: telFig({ sc: 14, teller: [[() => 0, () => 0, () => true, "K"], [(v) => v.r1 + v.r2, () => 0, () => true, "L"]], P: (v) => [v.r1, 0],
            olcu: [(f, v, X, Y) => f.dimH(X(0), X(v.r1), 120, "r_K = " + f.$("r1") + " cm", true, true), (f, v, X, Y) => f.dimH(X(v.r1), X(v.r1 + v.r2), 142, "r_L = " + f.$("r2") + " cm", true, true), (f, v) => f.text(30, 22, "I_K = " + f.$("I1") + " A, I_L = " + f.$("I2") + " A", { cls: "mut", halo: true, a: "start" })] }),
          text: X((w) => w("Birbirine paralel, çok uzun K ve L düz telleri sayfa düzlemine diktir ve ikisinden de okuyucuya doğru (dışarı) akım geçer: I<sub>K</sub> = {I1} A, I<sub>L</sub> = {I2} A. Tellerin arasındaki P noktası K'dan {r1} cm, L'den {r2} cm uzaktadır (şekil, üstten görünüş). Aşağıdaki soruları cevaplayınız.",
            "Very long, parallel straight wires K and L are perpendicular to the page and both carry current towards the reader (out of the page): I<sub>K</sub> = {I1} A, I<sub>L</sub> = {I2} A. Point P between the wires is {r1} cm from K and {r2} cm from L (figure, view from above). Answer the questions.",
            "Die sehr langen, parallelen geraden Drähte K und L stehen senkrecht zur Zeichenebene und führen beide Strom zum Betrachter hin (aus der Ebene heraus): I<sub>K</sub> = {I1} A, I<sub>L</sub> = {I2} A. Der Punkt P zwischen den Drähten ist {r1} cm von K und {r2} cm von L entfernt (Abbildung, Draufsicht). Beantworte die Fragen.")),
        },
        { // k2 P telleri arasında, akımlar zıt yönde (alanlar aynı)
          vars: { I1: { values: [10, 15, 20] }, I2: { values: [10, 15, 30] }, r1: { values: [3, 4, 5] }, r2: { values: [5, 6, 10] }, ...ek, Bn: "B1 + B2" },
          figure: telFig({ sc: 14, teller: [[() => 0, () => 0, () => true, "K"], [(v) => v.r1 + v.r2, () => 0, () => false, "L"]], P: (v) => [v.r1, 0],
            olcu: [(f, v, X, Y) => f.dimH(X(0), X(v.r1), 120, "r_K = " + f.$("r1") + " cm", true, true), (f, v, X, Y) => f.dimH(X(v.r1), X(v.r1 + v.r2), 142, "r_L = " + f.$("r2") + " cm", true, true), (f, v) => f.text(30, 22, "I_K = " + f.$("I1") + " A, I_L = " + f.$("I2") + " A", { cls: "mut", halo: true, a: "start" })] }),
          text: X((w) => w("Bir elektrik motorunun gidiş ve dönüş iletkenlerini temsil eden paralel, çok uzun K ve L telleri sayfaya diktir; K telinde akım okuyucuya doğru (I<sub>K</sub> = {I1} A), L telinde okuyucudan uzağa doğru (I<sub>L</sub> = {I2} A) akar. Aralarındaki P noktası K'dan {r1} cm, L'den {r2} cm uzaktadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "Long parallel wires K and L, representing the outgoing and return conductors of an electric motor, are perpendicular to the page; the current in K flows towards the reader (I<sub>K</sub> = {I1} A) and in L away from the reader (I<sub>L</sub> = {I2} A). Point P between them is {r1} cm from K and {r2} cm from L (figure). Answer the questions.",
            "Lange parallele Drähte K und L, die Hin- und Rückleiter eines Elektromotors darstellen, stehen senkrecht zur Zeichenebene; in K fließt der Strom zum Betrachter hin (I<sub>K</sub> = {I1} A), in L vom Betrachter weg (I<sub>L</sub> = {I2} A). Der Punkt P zwischen ihnen ist {r1} cm von K und {r2} cm von L entfernt (Abbildung). Beantworte die Fragen.")),
        },
        { // k3 P telin dışında, akımlar aynı yönde
          vars: { I1: { values: [10, 20, 30] }, I2: { values: [10, 15, 20] }, r1: { values: [4, 5, 6] }, d: { values: [4, 5, 10] }, r2: "r1 + d", ...ek, Bn: "B1 + B2" },
          figure: telFig({ sc: 16, teller: [[() => 0, () => 0, () => true, "L"], [(v) => v.d, () => 0, () => true, "K"]], P: (v) => [v.d + v.r1, 0],
            olcu: [(f, v, X, Y) => f.dimH(X(v.d), X(v.d + v.r1), 128, "r_K = " + f.$("r1") + " cm", true, true), (f, v, X, Y) => f.dimH(X(0), X(v.d), 128, "", true, true), (f, v, X, Y) => f.text(X(v.d / 2), 148, "d", { cls: "mut", halo: true }), (f, v) => f.text(30, 22, "d = " + f.$("d") + " cm, I_K = " + f.$("I1") + " A, I_L = " + f.$("I2") + " A", { cls: "mut", halo: true, a: "start" })] }),
          text: X((w) => w("Çok uzun K ve L düz telleri birbirine paraleldir ve sayfaya diktir; ikisinden de aynı yönde (okuyucuya doğru) I<sub>K</sub> = {I1} A ve I<sub>L</sub> = {I2} A akım geçer. Teller {d} cm arayla bulunur; P noktası tellerin dışındadır, K telinden {r1} cm, L telinden {r2} cm uzaktadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "Very long straight wires K and L are parallel and perpendicular to the page; both carry current in the same direction (towards the reader), I<sub>K</sub> = {I1} A and I<sub>L</sub> = {I2} A. The wires are {d} cm apart; point P lies outside them, {r1} cm from wire K and {r2} cm from wire L (figure). Answer the questions.",
            "Sehr lange gerade Drähte K und L sind parallel und stehen senkrecht zur Zeichenebene; beide führen Strom in dieselbe Richtung (zum Betrachter hin), I<sub>K</sub> = {I1} A und I<sub>L</sub> = {I2} A. Die Drähte haben {d} cm Abstand; der Punkt P liegt außerhalb, {r1} cm von Draht K und {r2} cm von Draht L entfernt (Abbildung). Beantworte die Fragen.")),
        },
        { // k4 P telin dışında, akımlar zıt yönde
          vars: { I1: { values: [10, 20, 30] }, I2: { values: [10, 15, 20, 40] }, r1: { values: [4, 5, 6] }, d: { values: [4, 5, 10] }, r2: "r1 + d", ...ek, Bn: "abs(B1 - B2)" },
          where: ["B1 != B2"],
          figure: telFig({ sc: 16, teller: [[() => 0, () => 0, () => false, "L"], [(v) => v.d, () => 0, () => true, "K"]], P: (v) => [v.d + v.r1, 0],
            olcu: [(f, v, X, Y) => f.dimH(X(v.d), X(v.d + v.r1), 128, "r_K = " + f.$("r1") + " cm", true, true), (f, v, X, Y) => f.dimH(X(0), X(v.d), 128, "", true, true), (f, v, X, Y) => f.text(X(v.d / 2), 148, "d", { cls: "mut", halo: true }), (f, v) => f.text(30, 22, "d = " + f.$("d") + " cm, I_K = " + f.$("I1") + " A, I_L = " + f.$("I2") + " A", { cls: "mut", halo: true, a: "start" })] }),
          text: X((w) => w("Çok uzun K ve L düz telleri paraleldir ve sayfaya diktir; K telinde akım okuyucuya doğru (I<sub>K</sub> = {I1} A), L telinde okuyucudan uzağa doğru (I<sub>L</sub> = {I2} A) akar. Teller {d} cm arayla bulunur; P noktası tellerin dışındadır, K telinden {r1} cm, L telinden {r2} cm uzaktadır (şekil). Aşağıdaki soruları cevaplayınız.",
            "Very long straight wires K and L are parallel and perpendicular to the page; the current in K flows towards the reader (I<sub>K</sub> = {I1} A) and in L away from the reader (I<sub>L</sub> = {I2} A). The wires are {d} cm apart; point P lies outside them, {r1} cm from wire K and {r2} cm from wire L (figure). Answer the questions.",
            "Sehr lange gerade Drähte K und L sind parallel und stehen senkrecht zur Zeichenebene; in K fließt der Strom zum Betrachter hin (I<sub>K</sub> = {I1} A), in L vom Betrachter weg (I<sub>L</sub> = {I2} A). Die Drähte haben {d} cm Abstand; der Punkt P liegt außerhalb, {r1} cm von Draht K und {r2} cm von Draht L entfernt (Abbildung). Beantworte die Fragen.")),
        },
        { // k5 P iki tel ile dik üçgen oluşturur: alanlar birbirine dik
          vars: { p: { values: [1, 2, 3] }, r1: "pick(p, 3, 6, 9)", r2: "pick(p, 4, 8, 12)", I1: { values: [10, 15, 20] }, I2: { values: [10, 20, 30] }, ...ek, Bn: "sqrt(B1 * B1 + B2 * B2)" },
          figure: (v, f) => {
            const s = f.svg(340, 150), k = 110 / Math.max(v.r1, v.r2);
            const P = [60, 30], kx = P[0], ky = P[1] + v.r1 * k, lx = P[0] + v.r2 * k, ly = P[1];
            s.add(f.dikTel(kx, ky, true), f.text(kx - 20, ky + 4, "K", { cls: "b", halo: true }), f.dikTel(lx, ly, false), f.text(lx + 22, ly + 4, "L", { cls: "b", halo: true }), f.dot(P[0], P[1], 3.5), f.text(P[0] + 8, P[1] - 10, "P", { cls: "b", halo: true, a: "start" }));
            s.add(f.dashed(P[0], P[1] + 3, kx, ky - 12), f.dashed(P[0] + 3, P[1], lx - 12, ly), f.text(kx + 12, (P[1] + ky) / 2, "r_K = " + f.$("r1") + " cm", { cls: "mut", halo: true, a: "start" }), f.text((P[0] + lx) / 2, P[1] - 12, "r_L = " + f.$("r2") + " cm", { cls: "mut", halo: true }), f.text(200, 130, "I_K = " + f.$("I1") + " A, I_L = " + f.$("I2") + " A", { cls: "mut", halo: true, a: "start" }));
            return s;
          },
          text: X((w) => w("Çok uzun K ve L düz telleri sayfaya diktir; K'dan okuyucuya doğru I<sub>K</sub> = {I1} A, L'den okuyucudan uzağa doğru I<sub>L</sub> = {I2} A akım geçer. P noktası, K'ya {r1} cm, L'ye {r2} cm uzaklıktadır ve PK ile PL doğruları birbirine diktir (şekil). Aşağıdaki soruları cevaplayınız.",
            "Very long straight wires K and L are perpendicular to the page; I<sub>K</sub> = {I1} A flows from K towards the reader and I<sub>L</sub> = {I2} A flows in L away from the reader. Point P is {r1} cm from K and {r2} cm from L, and the lines PK and PL are perpendicular (figure). Answer the questions.",
            "Sehr lange gerade Drähte K und L stehen senkrecht zur Zeichenebene; in K fließt I<sub>K</sub> = {I1} A zum Betrachter hin, in L I<sub>L</sub> = {I2} A vom Betrachter weg. Der Punkt P ist {r1} cm von K und {r2} cm von L entfernt, und die Geraden PK und PL stehen senkrecht zueinander (Abbildung). Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
