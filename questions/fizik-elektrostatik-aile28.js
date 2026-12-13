// FİZİK · elektrostatik (11. sınıf, açık uçlu) — aile-28 (#40): yüklü paralel levhalar arasındaki
// düzgün alanda yüklü küçük cisim (E = V/d, F = qE, W = qV) ve yüklü sığacın yükü ile enerjisi.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile28.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });

  // ---------- ortak şekil: düşey iki levha (+ solda, − sağda), aralarında alan çizgileri ve cisim ----------
  // o: {cisim (xa, xb, ym) → svg parçaları, H, ust (isteğe bağlı üst parçalar)}
  const levha = (f, v, o) => {
    const H = o.H || 200, xa = 90, xb = 250, y1 = 34, y2 = H - 56, ym = (y1 + y2) / 2, s = f.svg(340, H);
    s.add(f.rect(xa - 8, y1, 8, y2 - y1, "obj"), f.rect(xb, y1, 8, y2 - y1, "obj"));
    for (let y = y1 + 12; y < y2; y += 22) s.add(f.text(xa - 16, y, "+", { cls: "b" }), f.text(xb + 16, y, "−", { cls: "b" }));
    for (const y of [y1 + 16, y2 - 16]) s.add(f.arrow(xa + 6, y, xb - 6, y, "thin", 6));
    s.add(f.text(xb - 14, y1 + 6, "E", { cls: "mut", halo: true }), ...(o.ust ? o.ust(xa, xb, y1, y2) : []), ...o.cisim(xa, xb, ym),
      f.polyline([[xa - 4, y1], [xa - 4, 14], [150, 14]]), f.line(150, 6, 150, 22, "ln thick"), f.line(158, 9, 158, 19), f.polyline([[158, 14], [xb + 4, 14], [xb + 4, y1]]),
      f.text(154, 32, "V", { cls: "b", halo: true }), f.dimH(xa, xb, y2 + 22, "d = " + f.n(v.d) + " cm", true, true));
    return s;
  };

  QB.add({
    id: "fiz11-elektrostatik-levha-alan-acik", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "elektrostatik-levha-alan-acik", outcome: "FİZ.11.2.2",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "kV/m", answer: "100 * V / d", decimals: 1,
        text: L3("Levhalar arasındaki elektrik alanın büyüklüğü kaç kV/m'dir?", "What is the magnitude of the electric field between the plates, in kV/m?", "Wie groß ist die elektrische Feldstärke zwischen den Platten, in kV/m?"),
        solution: L3("E = V / d = {V} kV / {=d/100:2} m = {=100*V/d:1} kV/m.", "E = V / d = {V} kV / {=d/100:2} m = {=100*V/d:1} kV/m.", "E = V / d = {V} kV / {=d/100:2} m = {=100*V/d:1} kV/m.") },
      { kind: "number", points: 2, unit: "μN", answer: "100 * q * V / d", decimals: 1,
        text: L3("Cisme etki eden elektriksel kuvvet kaç μN'dur?", "What is the electric force on the object, in μN?", "Wie groß ist die elektrische Kraft auf den Körper, in μN?"),
        partial: [{ points: 1, text: L3("Birimleri SI'ya çevirir: q = {q}·10⁻⁹ C, E = {=100*V/d:1}·10³ V/m.", "Converts the units to SI: q = {q}·10⁻⁹ C, E = {=100*V/d:1}·10³ V/m.", "Rechnet die Einheiten in SI um: q = {q}·10⁻⁹ C, E = {=100*V/d:1}·10³ V/m.") }],
        solution: L3("F = q·E = {q}·10⁻⁹ · {=100*V/d:1}·10³ = {=1e-4*q*V/d:7} N = {=100*q*V/d:1} μN.", "F = q·E = {q}·10⁻⁹ · {=100*V/d:1}·10³ = {=1e-4*q*V/d:7} N = {=100*q*V/d:1} μN.", "F = q·E = {q}·10⁻⁹ · {=100*V/d:1}·10³ = {=1e-4*q*V/d:7} N = {=100*q*V/d:1} μN.") },
      { kind: "number", points: 2, unit: "μJ", answer: "q * V", decimals: 2,
        text: L3("Cisim bir levhadan öbürüne giderken elektriksel kuvvetin yaptığı iş kaç μJ'dür?", "How much work, in μJ, does the electric force do while the object moves from one plate to the other?", "Wie viel Arbeit in μJ verrichtet die elektrische Kraft, während der Körper von einer Platte zur anderen gelangt?"),
        solution: L3("W = q·V = {q}·10⁻⁹ C · {V}·10³ V = {=q*V:2}·10⁻⁶ J = {=q*V:2} μJ (aynı sonuç F·d ile de bulunur).", "W = q·V = {q}·10⁻⁹ C · {V}·10³ V = {=q*V:2}·10⁻⁶ J = {=q*V:2} μJ (F·d gives the same result).", "W = q·V = {q}·10⁻⁹ C · {V}·10³ V = {=q*V:2}·10⁻⁶ J = {=q*V:2} μJ (F·d liefert dasselbe).") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Değişmez", "It stays the same", "Sie bleibt gleich"), L3("Yarıya iner", "It halves", "Sie halbiert sich"), L3("İki katına çıkar", "It doubles", "Sie verdoppelt sich")),
        text: L3("Gerilim aynı tutulup levhalar arası uzaklık iki katına çıkarılırsa, cisim bir levhadan öbürüne giderken kuvvetin yaptığı iş nasıl değişir?", "If the voltage is kept the same and the plate separation is doubled, how does the work done by the force while the object crosses from one plate to the other change?", "Wie ändert sich die Arbeit der Kraft auf dem Weg von einer Platte zur anderen, wenn die Spannung gleich bleibt und der Plattenabstand verdoppelt wird?"),
        solution: L3("E = V/d yarıya iner ama yol iki katına çıkar; W = F·d = q·V değişmez.", "E = V/d halves but the path doubles; W = F·d = q·V stays the same.", "E = V/d halbiert sich, der Weg verdoppelt sich; W = F·d = q·V bleibt gleich.") },
    ],
    scenarios: [
      { // k1 grafit kaplı pinpon topu iki levha arasında gidip gelir
        vars: { rot: "0", ans: "1", V: { values: [3, 4, 5, 6] }, d: { values: [10, 12, 15] }, q: { values: [4, 6, 8] } },
        figure: (v, f) => levha(f, v, { cisim: (xa, xb, ym) => [f.line(170, 30, 170, ym - 13, "thin"), f.circle(170, ym, 13, "obj"), f.text(170, ym, "+", { cls: "b" })] }),
        text: X((w) => w("Bir fen şenliği gösterisinde, aralarında d = {d} cm uzaklık bulunan iki düşey metal levha {V} kV'luk bir güç kaynağına bağlanıyor. Yüzeyi grafitle kaplı, ince iple asılı bir pinpon topu + levhaya değince {q} nC yük alıyor ve levhalar arasında gidip gelmeye başlıyor. Aşağıdaki soruları cevaplayınız.",
          "In a science fair demonstration, two vertical metal plates d = {d} cm apart are connected to a {V} kV power supply. A ping-pong ball coated with graphite and hung on a thin thread picks up a charge of {q} nC when it touches the + plate and starts bouncing between the plates. Answer the questions below.",
          "Bei einer Vorführung auf einem Wissenschaftsfest werden zwei senkrechte Metallplatten im Abstand d = {d} cm an ein Netzgerät mit {V} kV angeschlossen. Ein mit Graphit überzogener Tischtennisball an einem dünnen Faden erhält beim Berühren der +-Platte die Ladung {q} nC und beginnt, zwischen den Platten hin und her zu pendeln. Beantworte die folgenden Fragen.")),
      },
      { // k2 yalıtkan ray üzerinde kayan yüklü küçük metal küre
        vars: { rot: "1", ans: "3", V: { values: [2, 2.5, 3] }, d: { values: [5, 6, 8] }, q: { values: [1.5, 2, 3] } },
        figure: (v, f) => levha(f, v, { cisim: (xa, xb, ym) => [f.rect(xa + 4, ym + 10, xb - xa - 8, 6, "obj", 2), f.circle(130, ym + 1, 9, "obj"), f.text(130, ym + 1, "+", { cls: "b", size: 11 })] }),
        text: X((w) => w("Laboratuvarda, aralarında d = {d} cm uzaklık bulunan iki düşey levha {V} kV gerilime bağlıdır. Levhaların arasına yatay ve sürtünmesiz kabul edilen yalıtkan bir ray konmuş, ray üzerine de {q} nC yüklü küçük bir metal küre bırakılmıştır. Aşağıdaki soruları cevaplayınız.",
          "In a laboratory, two vertical plates d = {d} cm apart are connected to a voltage of {V} kV. An insulating rail, horizontal and taken as frictionless, is placed between them, and a small metal sphere carrying {q} nC is released on the rail. Answer the questions below.",
          "Im Labor sind zwei senkrechte Platten im Abstand d = {d} cm an eine Spannung von {V} kV angeschlossen. Zwischen ihnen liegt eine waagerechte, als reibungsfrei angenommene isolierende Schiene, auf die eine kleine Metallkugel mit der Ladung {q} nC gesetzt wird. Beantworte die folgenden Fragen.")),
      },
      { // k3 yüklü sabun köpüğü levhalar arasında sürükleniyor
        vars: { rot: "2", ans: "2", V: { values: [1, 1.5, 2] }, d: { values: [4, 5, 6] }, q: { values: [0.5, 1, 2] } },
        figure: (v, f) => levha(f, v, { cisim: (xa, xb, ym) => [f.circle(150, ym - 6, 16, "thin"), f.path(`M141,${ym - 14} A10,10 0 0 1 150,${ym - 19}`, "thin"), f.circle(196, ym + 26, 9, "thin")] }),
        text: X((w) => w("Bir derste, aralarında d = {d} cm uzaklık bulunan iki düşey levha {V} kV gerilime bağlanıyor ve levhaların arasına sabun köpükleri üfleniyor. Köpüklerden biri {q} nC yük taşıyor. Aşağıdaki soruları bu köpük için cevaplayınız.",
          "In a lesson, two vertical plates d = {d} cm apart are connected to a voltage of {V} kV and soap bubbles are blown between them. One of the bubbles carries a charge of {q} nC. Answer the questions below for this bubble.",
          "In einer Unterrichtsstunde werden zwei senkrechte Platten im Abstand d = {d} cm an eine Spannung von {V} kV angeschlossen, und zwischen sie werden Seifenblasen geblasen. Eine der Blasen trägt die Ladung {q} nC. Beantworte die folgenden Fragen für diese Blase.")),
      },
      { // k4 ipe asılı alüminyum folyo top (sarkaç) alanda sapıyor
        vars: { rot: "0", ans: "1", V: { values: [4, 5, 6] }, d: { values: [8, 10] }, q: { values: [2, 2.5, 4] } },
        figure: (v, f) => levha(f, v, { H: 210, cisim: (xa, xb, ym) => [f.rect(166, 38, 28, 6, "obj", 1), f.line(180, 44, 180, ym + 20, "dash"), f.line(180, 44, 194, ym + 18), f.circle(195, ym + 26, 8, "obj")] }),
        text: X((w) => w("Aralarında d = {d} cm uzaklık bulunan iki düşey levha {V} kV gerilime bağlıdır. Levhaların arasında, yalıtkan bir iple asılı ve {q} nC yüklü küçük bir alüminyum folyo top bulunuyor; top alanın etkisiyle düşeyden sapıyor. Aşağıdaki soruları cevaplayınız; üçüncü soruda topun ipten ayrılıp bir levhadan öbürüne gittiğini düşününüz.",
          "Two vertical plates d = {d} cm apart are connected to a voltage of {V} kV. Between them a small aluminium-foil ball carrying {q} nC hangs on an insulating thread, and the field pushes it away from the vertical. Answer the questions below; for the third one, imagine the ball coming off the thread and travelling from one plate to the other.",
          "Zwei senkrechte Platten im Abstand d = {d} cm sind an eine Spannung von {V} kV angeschlossen. Zwischen ihnen hängt an einem isolierenden Faden eine kleine Kugel aus Alufolie mit der Ladung {q} nC; das Feld lenkt sie aus der Senkrechten aus. Beantworte die folgenden Fragen; stelle dir bei der dritten vor, dass sich die Kugel vom Faden löst und von einer Platte zur anderen gelangt.")),
      },
      { // k5 elektrostatik ayırıcıda yüklü plastik granül
        vars: { rot: "1", ans: "3", V: { values: [20, 25, 30] }, d: { values: [20, 25] }, q: { values: [0.5, 0.8, 1] } },
        figure: (v, f) => levha(f, v, { ust: () => [f.poly([[172, 22], [212, 22], [197, 44], [187, 44]], "obj")], cisim: (xa, xb, ym) => [f.circle(194, ym - 18, 4, "obj"), f.circle(202, ym, 4, "obj"), f.circle(212, ym + 22, 4, "obj"), f.path(`M192,${ym - 46} Q198,${ym} 222,${ym + 50}`, "dash")] }),
        text: X((w) => w("Plastik atıkları türüne göre ayıran bir geri dönüşüm tesisinde, granüller sürtünmeyle yüklendikten sonra aralarında d = {d} cm uzaklık bulunan iki düşey levhanın arasından düşürülüyor. Levhalar arasındaki gerilim {V} kV'tur. Granüllerden biri {q} nC yük taşıyor. Aşağıdaki soruları bu granül için cevaplayınız; üçüncü soruda granülün yatayda bir levhadan öbürüne kadar sürüklendiğini düşününüz.",
          "In a recycling plant that sorts plastic waste by type, granules are charged by friction and then dropped between two vertical plates d = {d} cm apart. The voltage across the plates is {V} kV. One granule carries a charge of {q} nC. Answer the questions below for this granule; for the third one, imagine the granule being pushed sideways all the way from one plate to the other.",
          "In einer Recyclinganlage, die Kunststoffabfälle nach Sorte trennt, werden Granulatkörner durch Reibung aufgeladen und dann zwischen zwei senkrechten Platten im Abstand d = {d} cm hindurchfallen gelassen. Die Spannung zwischen den Platten beträgt {V} kV. Ein Korn trägt die Ladung {q} nC. Beantworte die folgenden Fragen für dieses Korn; stelle dir bei der dritten vor, dass das Korn waagerecht von einer Platte bis zur anderen getrieben wird.")),
      },
    ],
  });

  // ---------- ortak şekil: üreteç, anahtar, sığaç ve sağda kullanım yeri ----------
  const sigacFig = (f, v, o) => {
    const s = f.svg(340, 180), y1 = 50, y2 = 140, xs = 150;
    s.add(f.polyline([[60, 82], [60, y1], [xs, y1], [xs, 86]]), f.polyline([[60, 104], [60, y2], [xs, y2], [xs, 102]]),
      f.line(48, 86, 72, 86, "ln thick"), f.line(53, 93, 67, 93), f.line(48, 100, 72, 100, "ln thick"), f.line(53, 107, 67, 107), f.text(42, 96, "V", { a: "end", cls: "b", halo: true }),
      f.line(130, 86, 170, 86, "ln thick"), f.line(130, 102, 170, 102, "ln thick"), f.text(178, 94, "C", { a: "start", cls: "b", halo: true }),
      f.line(96, y1, 112, y1 - 12), f.circle(96, y1, 2.5, "obj"), f.circle(116, y1, 2.5, "obj"), f.text(104, y1 - 22, "K", { cls: "b", halo: true }),
      f.polyline([[xs, y1], [250, y1]]), f.polyline([[xs, y2], [250, y2]]), ...o.yuk(250, y1, y2));
    return s;
  };

  QB.add({
    id: "fiz11-elektrostatik-sigac-enerji-acik", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "elektrostatik-sigac-enerji-acik",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "mC", answer: "cQ * C * V", decimals: 1,
        text: L3("Tam dolduğunda sığaçta biriken yük nedir?", "When fully charged, how much charge is stored on the capacitor?", "Welche Ladung speichert der Kondensator, wenn er voll geladen ist?"),
        solution: L3("Q = C·V = {C} · {V} = {=cQ*C*V:3} (birimlere dikkat).", "Q = C·V = {C} · {V} = {=cQ*C*V:3} (mind the units).", "Q = C·V = {C} · {V} = {=cQ*C*V:3} (auf die Einheiten achten).") },
      { kind: "number", points: 2, unit: "J", answer: "cE * C * V * V / 2", decimals: 1,
        text: L3("Sığaçta depolanan enerji nedir?", "How much energy is stored in the capacitor?", "Wie viel Energie ist im Kondensator gespeichert?"),
        partial: [{ points: 1, text: L3("Enerji bağıntısını E = ½·C·V² (ya da ½·Q·V) olarak yazar.", "Writes the energy relation as E = ½·C·V² (or ½·Q·V).", "Schreibt die Energiebeziehung als E = ½·C·V² (oder ½·Q·V).") }],
        solution: L3("E = ½·C·V² = ½ · {C} · {V}² = {=cE*C*V*V/2:3}.", "E = ½·C·V² = ½ · {C} · {V}² = {=cE*C*V*V/2:3}.", "E = ½·C·V² = ½ · {C} · {V}² = {=cE*C*V*V/2:3}.") },
      { kind: "number", points: 2, unit: "J", answer: "3 * cE * C * V * V / 8", decimals: 1,
        text: L3("Sığaç bir süre boşaldıktan sonra yükü yarıya iniyor. Bu sırada sığaçtan çıkan enerji ne kadardır?", "After discharging for a while, the capacitor's charge has fallen to half. How much energy has left the capacitor in that time?", "Nach einer gewissen Entladezeit ist die Ladung des Kondensators auf die Hälfte gesunken. Wie viel Energie hat den Kondensator in dieser Zeit verlassen?"),
        partial: [{ points: 1, text: L3("Yük yarıya inince gerilimin de yarıya, enerjinin dörtte bire indiğini belirtir.", "States that when the charge halves, the voltage halves too and the energy falls to a quarter.", "Gibt an, dass sich bei halber Ladung auch die Spannung halbiert und die Energie auf ein Viertel sinkt.") }],
        solution: L3("Q/2 ⇒ V/2 ⇒ kalan enerji E/4; çıkan enerji 3E/4 = {=3*cE*C*V*V/8:3}.", "Q/2 ⇒ V/2 ⇒ remaining energy E/4; energy released 3E/4 = {=3*cE*C*V*V/8:3}.", "Q/2 ⇒ V/2 ⇒ verbleibende Energie E/4; abgegebene Energie 3E/4 = {=3*cE*C*V*V/8:3}.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("4 katına çıkar", "It becomes 4 times as large", "Sie wird 4-mal so groß"), L3("2 katına çıkar", "It doubles", "Sie verdoppelt sich"), L3("Değişmez", "It stays the same", "Sie bleibt gleich")),
        text: L3("Aynı sığaç iki kat gerilimle doldurulsaydı depoladığı enerji nasıl değişirdi?", "If the same capacitor were charged to twice the voltage, how would its stored energy change?", "Wie würde sich die gespeicherte Energie ändern, wenn derselbe Kondensator auf die doppelte Spannung geladen würde?"),
        solution: L3("E = ½·C·V²; C aynı, V iki katı ⇒ enerji 2² = 4 katına çıkar.", "E = ½·C·V²; C is unchanged and V doubles ⇒ the energy becomes 2² = 4 times as large.", "E = ½·C·V²; C bleibt, V verdoppelt sich ⇒ die Energie wird 2² = 4-mal so groß.") },
    ],
    scenarios: [
      { // k1 fotoğraf makinesi flaşı (μF, V → mC, J)
        vars: { rot: "0", ans: "1", cQ: "0.001", cE: "0.000001", C: { values: [100, 150, 220] }, V: { values: [300, 330] } },
        parts: [{ decimals: 1 }, { decimals: 2 }, { decimals: 2 }, {}],
        figure: (v, f) => sigacFig(f, v, { yuk: (x, ya, yb) => [f.rect(x, ya - 14, 60, 32, "obj", 4), f.rect(x + 8, ya - 8, 44, 18, "thin", 3), f.line(x, yb, x + 30, yb), f.line(x + 30, yb, x + 30, ya + 18)] }),
        text: X((w) => w("Bir fotoğraf makinesinin flaş devresindeki {C} μF'lık sığaç, K anahtarı kapatılarak {V} V gerilimle dolduruluyor; flaş patladığında sığaç flaş lambası üzerinden boşalıyor. Aşağıdaki soruları cevaplayınız; yükü mC, enerjiyi J cinsinden veriniz.",
          "The {C} μF capacitor in a camera's flash circuit is charged to {V} V by closing switch K; when the flash fires, the capacitor discharges through the flash tube. Answer the questions below; give the charge in mC and the energy in J.",
          "Der {C}-μF-Kondensator in der Blitzschaltung einer Kamera wird durch Schließen des Schalters K auf {V} V geladen; beim Auslösen des Blitzes entlädt er sich über die Blitzröhre. Beantworte die folgenden Fragen; gib die Ladung in mC und die Energie in J an.")),
      },
      { // k2 defibrilatör (μF, kV → mC, J)
        vars: { rot: "1", ans: "3", cQ: "1", cE: "1", C: { values: [30, 32] }, V: { values: [4, 4.5, 5] } },
        parts: [{ decimals: 1 }, { decimals: 0 }, { decimals: 0 }, {}],
        figure: (v, f) => sigacFig(f, v, { yuk: (x, ya, yb) => [f.line(x, ya, x + 30, ya + 22), f.line(x, yb, x + 30, yb - 22), f.rect(x + 26, ya + 18, 30, 14, "obj", 4), f.rect(x + 26, yb - 32, 30, 14, "obj", 4)] }),
        text: X((w) => w("Bir hastanedeki defibrilatörün {C} μF'lık sığacı, K anahtarı kapatılarak {V} kV gerilimle dolduruluyor; şok verilirken sığaç elektrotlar üzerinden boşalıyor. Aşağıdaki soruları cevaplayınız; yükü mC, enerjiyi J cinsinden veriniz.",
          "The {C} μF capacitor of a hospital defibrillator is charged to {V} kV by closing switch K; during the shock it discharges through the paddles. Answer the questions below; give the charge in mC and the energy in J.",
          "Der {C}-μF-Kondensator eines Defibrillators im Krankenhaus wird durch Schließen des Schalters K auf {V} kV geladen; beim Schock entlädt er sich über die Elektroden. Beantworte die folgenden Fragen; gib die Ladung in mC und die Energie in J an.")),
      },
      { // k3 laboratuvarda havalı paralel levhalı sığaç (pF, V → nC, μJ)
        vars: { rot: "2", ans: "2", cQ: "0.001", cE: "0.000001", C: { values: [200, 400, 500] }, V: { values: [100, 200, 250] } },
        parts: [{ unit: "nC", decimals: 1 }, { unit: "μJ", decimals: 2 }, { unit: "μJ", decimals: 2 }, {}],
        figure: (v, f) => sigacFig(f, v, { yuk: (x, ya, yb) => [f.line(x, ya, x + 24, ya), f.line(x, yb, x + 24, yb), f.circle(x + 30, (ya + yb) / 2, 22, "obj"), f.text(x + 30, (ya + yb) / 2, "V", { cls: "b" }), f.line(x + 24, ya, x + 30, (ya + yb) / 2 - 22), f.line(x + 24, yb, x + 30, (ya + yb) / 2 + 22)] }),
        text: X((w) => w("Bir fizik laboratuvarında, sığası {C} pF olan havalı paralel levhalı bir sığaç K anahtarı kapatılarak {V} V gerilimle dolduruluyor; uçlarına yüksek dirençli bir voltmetre bağlıdır. Aşağıdaki soruları cevaplayınız; yükü nC, enerjiyi μJ cinsinden veriniz.",
          "In a physics laboratory an air-filled parallel-plate capacitor of {C} pF is charged to {V} V by closing switch K; a high-resistance voltmeter is connected across it. Answer the questions below; give the charge in nC and the energy in μJ.",
          "In einem Physiklabor wird ein luftgefüllter Plattenkondensator mit {C} pF durch Schließen des Schalters K auf {V} V geladen; an seinen Anschlüssen hängt ein hochohmiges Voltmeter. Beantworte die folgenden Fragen; gib die Ladung in nC und die Energie in μJ an.")),
      },
      { // k4 mikrodalga fırının yüksek gerilim sığacı (μF, kV → mC, J)
        vars: { rot: "0", ans: "1", cQ: "1", cE: "1", C: { values: [0.9, 1, 1.1] }, V: { values: [2, 2.1, 2.2] } },
        parts: [{ decimals: 2 }, { decimals: 2 }, { decimals: 2 }, {}],
        figure: (v, f) => sigacFig(f, v, { yuk: (x, ya, yb) => [f.rect(x, ya - 6, 72, 102, "obj", 4), f.rect(x + 8, ya + 4, 40, 54, "thin", 2), f.circle(x + 60, ya + 14, 5, "thin"), f.circle(x + 60, ya + 34, 5, "thin")] }),
        text: X((w) => w("Bir mikrodalga fırının yüksek gerilim devresindeki {C} μF'lık sığaç, çalışma sırasında {V} kV gerilime kadar doluyor. Fırının fişi çekildiğinde sığaç bir süre dolu kalabildiği için tamir edilmeden önce boşaltılması gerekir. Aşağıdaki soruları cevaplayınız; yükü mC, enerjiyi J cinsinden veriniz.",
          "The {C} μF capacitor in the high-voltage circuit of a microwave oven charges up to {V} kV during operation. It can stay charged for a while after the oven is unplugged, so it has to be discharged before any repair. Answer the questions below; give the charge in mC and the energy in J.",
          "Der {C}-μF-Kondensator im Hochspannungskreis eines Mikrowellenherds lädt sich im Betrieb bis auf {V} kV auf. Nach dem Ziehen des Steckers kann er eine Zeit lang geladen bleiben und muss daher vor jeder Reparatur entladen werden. Beantworte die folgenden Fragen; gib die Ladung in mC und die Energie in J an.")),
      },
      { // k5 elektrikli scooterdaki süper sığaç (F, V → C, J)
        vars: { rot: "1", ans: "3", cQ: "1", cE: "1", C: { values: [5, 10, 20] }, V: { values: [2.7, 5.4] } },
        parts: [{ unit: "C", decimals: 1 }, { decimals: 1 }, { decimals: 1 }, {}],
        figure: (v, f) => sigacFig(f, v, { yuk: (x, ya, yb) => [f.circle(x + 26, (ya + yb) / 2, 26, "obj"), f.circle(x + 26, (ya + yb) / 2, 9, "thin"), f.line(x, ya, x + 26, ya), f.line(x + 26, ya, x + 26, (ya + yb) / 2 - 26), f.line(x, yb, x + 26, yb), f.line(x + 26, yb, x + 26, (ya + yb) / 2 + 26)] }),
        text: X((w) => w("Bir elektrikli scooterın fren enerjisini geri kazanan devresinde sığası {C} F olan bir süper sığaç kullanılıyor. Sığaç K anahtarı kapatılarak {V} V gerilimle dolduruluyor ve gerektiğinde motora enerji veriyor. Aşağıdaki soruları cevaplayınız; yükü C (coulomb), enerjiyi J cinsinden veriniz.",
          "An electric scooter's braking-energy recovery circuit uses a supercapacitor with a capacitance of {C} F. It is charged to {V} V by closing switch K and supplies energy to the motor when needed. Answer the questions below; give the charge in C (coulombs) and the energy in J.",
          "Die Bremsenergie-Rückgewinnung eines E-Scooters nutzt einen Superkondensator mit der Kapazität {C} F. Er wird durch Schließen des Schalters K auf {V} V geladen und gibt bei Bedarf Energie an den Motor ab. Beantworte die folgenden Fragen; gib die Ladung in C (Coulomb) und die Energie in J an.")),
      },
    ],
  });
})();
