// FİZİK · tork (11. sınıf, açık uçlu) — aile-28 (#40): iki noktadan desteklenen ağır kiriş (denge)
// ve kola açılı uygulanan kuvvetin torku (τ = F·d·sin θ).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile28.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });

  // ---------- ortak şekil: A ve B uçlarından desteklenen kiriş ----------
  // o: {tur: "ip" | "tas" | "el" | "raf" | "zincir", yuk (x0, yb, s) → svg parçaları (kirişin üst yüzü yb), H}
  const kiris = (f, v, o) => {
    const x1 = 50, Lp = 240, ppm = Lp / v.L, x2 = x1 + Lp, xy = x1 + v.x * ppm, H = o.H || 200, yb = o.yb || 100, s = f.svg(340, H);
    if (o.tur === "ip" || o.tur === "zincir") s.add(f.tavan(x1 - 20, x2 + 20, 18), f.line(x1 + 4, 18, x1 + 4, yb), f.line(x2 - 4, 18, x2 - 4, yb));
    if (o.tur === "zincir") for (let y = 26; y < yb - 4; y += 10) s.add(f.rect(x1, y, 8, 6, "thin", 3), f.rect(x2 - 8, y, 8, 6, "thin", 3));
    if (o.tur === "tas") s.add(f.su(x1 + 30, x2 - 30, yb + 34), f.poly([[x1 - 18, yb + 44], [x1 - 12, yb + 14], [x1 + 2, yb + 8], [x1 + 22, yb + 14], [x1 + 28, yb + 44]], "obj"),
      f.poly([[x2 - 28, yb + 44], [x2 - 22, yb + 14], [x2 - 2, yb + 8], [x2 + 12, yb + 14], [x2 + 18, yb + 44]], "obj"), f.ground(x1 - 40, x1 + 34, yb + 44), f.ground(x2 - 34, x2 + 40, yb + 44));
    if (o.tur === "el") s.add(f.kisi(x1 - 18, yb + 52, 76, 1), f.kisi(x2 + 18, yb + 52, 76, -1), f.ground(10, 330, yb + 52));
    if (o.tur === "raf") s.add(f.poly([[x1 + 6, yb + 8], [x1 + 6, yb + 40], [x1 + 30, yb + 8]], "obj"), f.poly([[x2 - 6, yb + 8], [x2 - 6, yb + 40], [x2 - 30, yb + 8]], "obj"));
    s.add(f.rect(x1, yb, Lp, 8, "obj", 1), ...(o.tur === "tas" || o.tur === "raf" ? [f.text(x1 + 8, yb - 10, "A", { cls: "b", halo: true }), f.text(x2 - 8, yb - 10, "B", { cls: "b", halo: true })]
      : [f.text(x1, yb + 24, "A", { cls: "b", halo: true }), f.text(x2, yb + 24, "B", { cls: "b", halo: true })]));
    s.add(...o.yuk(xy, yb));
    const yd = H - 52;
    s.add(f.dimH(x1, xy, yd, "x = " + f.n(v.x) + " m", false, true), f.dimH(x1, x2, yd + 20, "L = " + f.n(v.L) + " m", true, true),
      f.line(xy, yb + (o.tur === "zincir" ? 58 : 8), xy, yd, "dash"));
    return s;
  };
  const kg = (f, m) => f.n(m) + " kg";

  // ---------- Aile "tork-iki-destek-acik" (11 | tork | açık uçlu) ----------
  // Düzgün, türdeş kiriş (kütle mk, boy L) A ve B uçlarından düşey desteklenir; m kütleli yük A'dan x uzaklıkta.
  const NB = "5 * mk + 10 * m * x / L", NA = "5 * mk + 10 * m * (L - x) / L";
  QB.add({
    id: "fiz11-tork-iki-destek-kiris-acik", subject: "fizik", topic: "tork", grade: 11, level: 3,
    aile: "tork-iki-destek-acik",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "N", answer: NB, decimals: 1,
        text: L3("B ucundaki destek kuvveti kaç N'dur?", "What is the supporting force at end B, in N?", "Wie groß ist die Stützkraft am Ende B in N?"),
        partial: [{ points: 1, text: L3("A noktasına göre tork dengesini yazar ve kirişin ağırlığını orta noktasına koyar.", "Writes the torque balance about A, placing the beam's weight at its midpoint.", "Schreibt das Drehmomentgleichgewicht um A auf und setzt das Gewicht des Balkens in seiner Mitte an.") }],
        solution: L3("A'ya göre tork dengesi: N<sub>B</sub> · L = m<sub>k</sub>·g · L/2 + m·g · x ⇒ N<sub>B</sub> = {=10*mk:0} · {=L/2:2} / {L} + {=10*m:0} · {x} / {L} = {=5*mk+10*m*x/L:1} N.",
          "Torque balance about A: N<sub>B</sub> · L = m<sub>b</sub>·g · L/2 + m·g · x ⇒ N<sub>B</sub> = {=10*mk:0} · {=L/2:2} / {L} + {=10*m:0} · {x} / {L} = {=5*mk+10*m*x/L:1} N.",
          "Drehmomentgleichgewicht um A: N<sub>B</sub> · L = m<sub>B</sub>·g · L/2 + m·g · x ⇒ N<sub>B</sub> = {=10*mk:0} · {=L/2:2} / {L} + {=10*m:0} · {x} / {L} = {=5*mk+10*m*x/L:1} N.") },
      { kind: "number", points: 2, unit: "N", answer: NA, decimals: 1,
        text: L3("A ucundaki destek kuvveti kaç N'dur?", "What is the supporting force at end A, in N?", "Wie groß ist die Stützkraft am Ende A in N?"),
        solution: L3("Kuvvet dengesi: N<sub>A</sub> + N<sub>B</sub> = (m<sub>k</sub> + m)·g ⇒ N<sub>A</sub> = {=10*(mk+m):0} − {=5*mk+10*m*x/L:1} = {=5*mk+10*m*(L-x)/L:1} N.",
          "Force balance: N<sub>A</sub> + N<sub>B</sub> = (m<sub>b</sub> + m)·g ⇒ N<sub>A</sub> = {=10*(mk+m):0} − {=5*mk+10*m*x/L:1} = {=5*mk+10*m*(L-x)/L:1} N.",
          "Kräftegleichgewicht: N<sub>A</sub> + N<sub>B</sub> = (m<sub>B</sub> + m)·g ⇒ N<sub>A</sub> = {=10*(mk+m):0} − {=5*mk+10*m*x/L:1} = {=5*mk+10*m*(L-x)/L:1} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Artar", "It increases", "Sie nimmt zu"), L3("Azalır", "It decreases", "Sie nimmt ab"), L3("Değişmez", "It stays the same", "Sie bleibt gleich")),
        text: L3("Yük B ucuna doğru kaydırılırsa A'daki destek kuvveti nasıl değişir?", "If the load is moved towards end B, how does the supporting force at A change?", "Wie ändert sich die Stützkraft bei A, wenn die Last zum Ende B hin verschoben wird?"),
        solution: L3("N<sub>A</sub> = m<sub>k</sub>·g/2 + m·g·(L − x)/L; x büyüdükçe (L − x) küçülür, N<sub>A</sub> azalır (N<sub>B</sub> artar).", "N<sub>A</sub> = m<sub>b</sub>·g/2 + m·g·(L − x)/L; as x grows, (L − x) shrinks, so N<sub>A</sub> decreases (N<sub>B</sub> increases).", "N<sub>A</sub> = m<sub>B</sub>·g/2 + m·g·(L − x)/L; wächst x, wird (L − x) kleiner und N<sub>A</sub> nimmt ab (N<sub>B</sub> nimmt zu).") },
      { kind: "number", points: 2, unit: "m", answer: "L * (2 * m - mk) / (6 * m)", decimals: 2,
        text: L3("Yük, A'daki destek kuvveti B'dekinin iki katı olacak biçimde yerleştirilseydi A ucuna kaç m uzakta olurdu?", "If the load were placed so that the supporting force at A is twice that at B, how far from end A would it be, in m?", "Wo müsste die Last liegen, damit die Stützkraft bei A doppelt so groß ist wie bei B? Gib den Abstand vom Ende A in m an."),
        partial: [{ points: 1, text: L3("N<sub>A</sub> + N<sub>B</sub> toplamından N<sub>B</sub> = (m<sub>k</sub> + m)·g / 3 bulur.", "Finds N<sub>B</sub> = (m<sub>b</sub> + m)·g / 3 from the sum N<sub>A</sub> + N<sub>B</sub>.", "Bestimmt N<sub>B</sub> = (m<sub>B</sub> + m)·g / 3 aus der Summe N<sub>A</sub> + N<sub>B</sub>.") }],
        solution: L3("N<sub>A</sub> = 2·N<sub>B</sub> ve N<sub>A</sub> + N<sub>B</sub> = {=10*(mk+m):0} N ⇒ N<sub>B</sub> = {=10*(mk+m)/3:1} N. A'ya göre tork: N<sub>B</sub> · L = m<sub>k</sub>·g · L/2 + m·g · x′ ⇒ x′ = ({=10*(mk+m)/3:1} · {L} − {=10*mk:0} · {=L/2:2}) / {=10*m:0} = {=L*(2*m-mk)/(6*m):2} m.",
          "N<sub>A</sub> = 2·N<sub>B</sub> and N<sub>A</sub> + N<sub>B</sub> = {=10*(mk+m):0} N ⇒ N<sub>B</sub> = {=10*(mk+m)/3:1} N. Torque about A: N<sub>B</sub> · L = m<sub>b</sub>·g · L/2 + m·g · x′ ⇒ x′ = ({=10*(mk+m)/3:1} · {L} − {=10*mk:0} · {=L/2:2}) / {=10*m:0} = {=L*(2*m-mk)/(6*m):2} m.",
          "N<sub>A</sub> = 2·N<sub>B</sub> und N<sub>A</sub> + N<sub>B</sub> = {=10*(mk+m):0} N ⇒ N<sub>B</sub> = {=10*(mk+m)/3:1} N. Drehmoment um A: N<sub>B</sub> · L = m<sub>B</sub>·g · L/2 + m·g · x′ ⇒ x′ = ({=10*(mk+m)/3:1} · {L} − {=10*mk:0} · {=L/2:2}) / {=10*m:0} = {=L*(2*m-mk)/(6*m):2} m.") },
    ],
    scenarios: [
      { // k1 iki halatla asılı boyacı iskelesi, üstünde boyacı
        vars: { rot: "0", ans: "2", L: { values: [3, 4, 5] }, mk: { values: [20, 30, 40] }, m: { values: [60, 70, 80] }, x: { values: [0.5, 1, 1.5, 2] } },
        where: "x < L / 2",
        figure: (v, f) => kiris(f, v, { tur: "ip", yb: 120, H: 220, yuk: (xy, yb) => [f.kisi(xy, yb, 58, 1), f.text(xy + 22, yb - 46, kg(f, v.m), { a: "start", halo: true })] }),
        text: X((w) => w("Bir binanın dış cephesini boyamak için kullanılan {L} m uzunluğundaki türdeş iskele tahtası, A ve B uçlarından düşey iki halatla asılmıştır ve yatay durmaktadır. Tahtanın kütlesi {mk} kg'dır. {m} kg kütleli boyacı, tahtanın üzerinde A ucuna {x} m uzaklıkta duruyor. Aşağıdaki soruları cevaplayınız; halatların tahtaya uyguladığı kuvvetleri destek kuvveti olarak alınız. (g = 10 m/s²)",
          "A uniform scaffold plank {L} m long, used for painting the outside of a building, hangs level from two vertical ropes at its ends A and B. The plank has a mass of {mk} kg. A painter of mass {m} kg stands on the plank {x} m from end A. Answer the questions below, taking the forces of the ropes on the plank as the supporting forces. (g = 10 m/s²)",
          "Ein {L} m langes, homogenes Gerüstbrett zum Streichen einer Hausfassade hängt waagerecht an zwei senkrechten Seilen an seinen Enden A und B. Das Brett hat die Masse {mk} kg. Ein Maler der Masse {m} kg steht {x} m vom Ende A entfernt auf dem Brett. Beantworte die folgenden Fragen; die Seilkräfte auf das Brett sind die Stützkräfte. (g = 10 m/s²)")),
      },
      { // k2 dere üzerinde iki taşa dayanan kalas köprü, üstünde yürüyüşçü
        vars: { rot: "1", ans: "1", L: { values: [3, 3.5, 4] }, mk: { values: [40, 50, 60] }, m: { values: [55, 65, 75] }, x: { values: [1, 1.5, 2.5] } },
        where: "x != L / 2 and x < L",
        figure: (v, f) => kiris(f, v, { tur: "tas", yb: 96, H: 220, yuk: (xy, yb) => [f.kisi(xy, yb, 58, 1), f.text(xy + 22, yb - 46, kg(f, v.m), { a: "start", halo: true })] }),
        text: X((w) => w("Bir derenin üzerine {L} m uzunluğunda ve {mk} kg kütleli türdeş bir kalas yatay olarak konmuştur; kalasın A ve B uçları iki düz taşın üzerine oturmaktadır. Sırt çantasıyla birlikte {m} kg kütleli bir yürüyüşçü, kalasın üzerinde A ucundan {x} m uzakta durmaktadır. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
          "A uniform plank {L} m long with a mass of {mk} kg lies level across a stream, its ends A and B resting on two flat stones. A hiker of mass {m} kg including their backpack stands on the plank {x} m from end A. Answer the questions below. (g = 10 m/s²)",
          "Über einen Bach ist ein homogenes Brett von {L} m Länge und {mk} kg Masse waagerecht gelegt; seine Enden A und B liegen auf zwei flachen Steinen. Eine Wanderin mit Rucksack, zusammen {m} kg, steht {x} m vom Ende A entfernt auf dem Brett. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
      },
      { // k3 iki sağlık görevlisinin taşıdığı sedye
        vars: { rot: "2", ans: "3", L: { values: [2, 2.2, 2.4] }, mk: { values: [8, 10, 12] }, m: { values: [60, 70, 80, 90] }, x: { values: [0.8, 0.9, 1] } },
        figure: (v, f) => kiris(f, v, { tur: "el", yb: 104, H: 256, yuk: (xy, yb) => [f.rect(xy - 46, yb - 14, 92, 14, "obj", 6), f.circle(xy - 54, yb - 9, 8, "obj"), f.text(xy, yb - 26, kg(f, v.m), { halo: true })] }),
        text: X((w) => w("İki sağlık görevlisi, {L} m uzunluğunda ve {mk} kg kütleli türdeş bir sedyeyi A ve B uçlarındaki tutamaklarından düşey yukarı doğru kuvvet uygulayarak yatay taşıyor. Sedyede yatan {m} kg kütleli hastanın ağırlık merkezi A ucundan {x} m uzaktadır. Aşağıdaki soruları cevaplayınız; görevlilerin uyguladığı kuvvetleri destek kuvveti olarak alınız. (g = 10 m/s²)",
          "Two paramedics carry a uniform stretcher {L} m long with a mass of {mk} kg level, each pushing vertically upward on the handles at ends A and B. The centre of gravity of the {m} kg patient lying on it is {x} m from end A. Answer the questions below, taking the paramedics' forces as the supporting forces. (g = 10 m/s²)",
          "Zwei Sanitäter tragen eine homogene Trage von {L} m Länge und {mk} kg Masse waagerecht, indem sie an den Griffen an den Enden A und B senkrecht nach oben drücken. Der Schwerpunkt der darauf liegenden Patientin mit {m} kg liegt {x} m vom Ende A entfernt. Beantworte die folgenden Fragen; die Kräfte der Sanitäter sind die Stützkräfte. (g = 10 m/s²)")),
      },
      { // k4 iki rafa ayağı üzerindeki raf tahtası, üstünde kitap kolisi
        vars: { rot: "0", ans: "2", L: { values: [1.2, 1.5, 1.8] }, mk: { values: [4, 5, 6] }, m: { values: [12, 15, 18] }, x: { values: [0.3, 0.4, 0.5] } },
        figure: (v, f) => kiris(f, v, { tur: "raf", yb: 104, H: 232, yuk: (xy, yb) => [f.nesne("parcel", xy - 24, yb - 34, 48, 34), f.text(xy, yb - 46, kg(f, v.m), { halo: true })] }),
        text: X((w) => w("Bir duvara, aralarında {L} m bulunan iki raf ayağı vidalanmış; {L} m uzunluğundaki {mk} kg kütleli türdeş raf tahtası, A ve B uçlarından bu ayaklara oturtulmuştur. Rafın üzerine, ağırlık merkezi A ucundan {x} m uzakta olacak biçimde {m} kg kütleli bir kitap kolisi konmuştur. Ayakların rafa yalnız düşey kuvvet uyguladığını kabul ediniz. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
          "Two shelf brackets {L} m apart are screwed to a wall, and a uniform shelf board {L} m long with a mass of {mk} kg rests on them at its ends A and B. A box of books of mass {m} kg is placed on the shelf with its centre of gravity {x} m from end A. Assume the brackets exert only vertical forces on the shelf. Answer the questions below. (g = 10 m/s²)",
          "An einer Wand sind zwei Regalträger im Abstand {L} m angeschraubt; ein homogenes Regalbrett von {L} m Länge und {mk} kg Masse liegt mit seinen Enden A und B darauf. Ein Bücherkarton der Masse {m} kg wird so auf das Brett gestellt, dass sein Schwerpunkt {x} m vom Ende A entfernt ist. Nimm an, dass die Träger nur senkrechte Kräfte ausüben. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
      },
      { // k5 sahnede iki zincirle asılı ışık barı, altına projektör asılı
        vars: { rot: "1", ans: "1", L: { values: [4, 5, 6] }, mk: { values: [20, 25, 30] }, m: { values: [15, 20, 25] }, x: { values: [1, 1.5, 2] } },
        where: "2 * m >= mk",
        figure: (v, f) => kiris(f, v, { tur: "zincir", yb: 70, H: 200, yuk: (xy, yb) => [f.line(xy, yb + 8, xy, yb + 24), f.rect(xy - 14, yb + 24, 28, 20, "obj", 3), f.poly([[xy - 8, yb + 44], [xy + 8, yb + 44], [xy + 14, yb + 56], [xy - 14, yb + 56]], "obj"),
          f.text(xy + 20, yb + 38, kg(f, v.m), { a: "start", halo: true })] }),
        text: X((w) => w("Bir tiyatro sahnesinde {L} m uzunluğunda ve {mk} kg kütleli türdeş bir ışık barı, A ve B uçlarından düşey iki zincirle asılı olarak yatay durmaktadır. Barın A ucundan {x} m uzaktaki noktasına {m} kg kütleli bir projektör asılmıştır. Aşağıdaki soruları cevaplayınız; zincirlerin bara uyguladığı kuvvetleri destek kuvveti olarak alınız. (g = 10 m/s²)",
          "On a theatre stage a uniform lighting bar {L} m long with a mass of {mk} kg hangs level from two vertical chains at its ends A and B. A spotlight of mass {m} kg hangs from the bar at a point {x} m from end A. Answer the questions below, taking the chain forces on the bar as the supporting forces. (g = 10 m/s²)",
          "Auf einer Theaterbühne hängt eine homogene Lichtstange von {L} m Länge und {mk} kg Masse waagerecht an zwei senkrechten Ketten an ihren Enden A und B. In {x} m Abstand vom Ende A hängt ein Scheinwerfer der Masse {m} kg an der Stange. Beantworte die folgenden Fragen; die Kettenkräfte auf die Stange sind die Stützkräfte. (g = 10 m/s²)")),
      },
    ],
  });

  // ---------- Aile "tork-acili-kuvvet-acik" (11 | tork | açık uçlu) ----------
  // Gerekli tork tau (N·m), kol d (m), kuvvetin kolla açısı θ (sn = sin θ), dik kuvvetin uygulandığı ikinci uzaklık d2.
  // ortak şekil: dönme ekseni O (px, py), +x yönünde d uzunluğunda kol; uçta kolla θ açı yapan F oku.
  const kolFig = (f, v, o) => {
    const s = f.svg(340, o.H || 180), px = o.px || 70, py = o.py || 120, Lp = o.Lp || 200, tx = px + Lp, th = (o.aci * Math.PI) / 180;
    s.add(...o.govde(s, px, py, tx));
    const ex = tx + 60 * Math.cos(th), ey = py - 60 * Math.sin(th);
    s.add(f.line(tx, py, tx + 46, py, "dash"), f.arrow(tx, py, ex, ey, "ln", 9), f.text(ex + 6, ey - 4, "F", { a: "start", cls: "b", halo: true }),
      f.path(`M${tx + 26},${py} A26,26 0 0 0 ${(tx + 26 * Math.cos(th)).toFixed(1)},${(py - 26 * Math.sin(th)).toFixed(1)}`, "thin"),
      f.text(tx + 34 * Math.cos(th / 2) + 4, py - 34 * Math.sin(th / 2) + 4, "θ", { a: "start", cls: "mut", halo: true }),
      f.dot(px, py, 3), f.text(px - 8, py - 12, "O", { a: "end", cls: "b", halo: true }),
      f.dimH(px, tx, py + (o.dimY || 34), "d = " + f.n(v.d) + " m", true, true));
    return s;
  };
  QB.add({
    id: "fiz11-tork-acili-kuvvet-acik", subject: "fizik", topic: "tork", grade: 11, level: 2,
    aile: "tork-acili-kuvvet-acik",
    type: "yazili",
    parts: [
      { kind: "number", points: 2, unit: "N", answer: "tau / d", decimals: 1,
        text: L3("Kuvvet kola dik uygulanırsa en az kaç N'luk kuvvet gerekir?", "If the force is applied perpendicular to the arm, what is the smallest force needed, in N?", "Welche Kraft ist mindestens nötig, wenn sie senkrecht zum Hebelarm wirkt, in N?"),
        solution: L3("Dik kuvvette τ = F·d ⇒ F = {tau} / {d} = {=tau/d:1} N.", "For a perpendicular force τ = F·d ⇒ F = {tau} / {d} = {=tau/d:1} N.", "Bei senkrechter Kraft gilt τ = F·d ⇒ F = {tau} / {d} = {=tau/d:1} N.") },
      { kind: "number", points: 3, unit: "N", answer: "tau / (d * sn)", decimals: 1,
        text: L3("Kuvvet, şekildeki gibi kolla θ açısı yapacak biçimde uygulanırsa en az kaç N olmalıdır?", "If the force is applied at the angle θ to the arm, as in the figure, what is the smallest force needed, in N?", "Welche Kraft ist mindestens nötig, wenn sie wie in der Abbildung unter dem Winkel θ zum Hebelarm wirkt, in N?"),
        partial: [{ points: 1, text: L3("Torkta kuvvetin yalnız kola dik bileşeninin (F·sin θ) etkili olduğunu yazar.", "States that only the force component perpendicular to the arm (F·sin θ) produces torque.", "Gibt an, dass nur die Kraftkomponente senkrecht zum Arm (F·sin θ) ein Drehmoment erzeugt.") }],
        solution: L3("τ = F·d·sin θ ⇒ F = {tau} / ({d} · {sn}) = {=tau/(d*sn):1} N.", "τ = F·d·sin θ ⇒ F = {tau} / ({d} · {sn}) = {=tau/(d*sn):1} N.", "τ = F·d·sin θ ⇒ F = {tau} / ({d} · {sn}) = {=tau/(d*sn):1} N.") },
      { kind: "number", points: 2, unit: "N", answer: "tau / d2", decimals: 1,
        text: L3("Kuvvet O'ya {d2} m uzaklıktaki noktaya kola dik uygulansaydı en az kaç N gerekirdi?", "If the force were applied perpendicular to the arm at a point {d2} m from O, what is the smallest force that would be needed, in N?", "Welche Kraft wäre mindestens nötig, wenn sie in {d2} m Abstand von O senkrecht zum Arm wirken würde, in N?"),
        solution: L3("F′ = τ / d₂ = {tau} / {d2} = {=tau/d2:1} N.", "F′ = τ / d₂ = {tau} / {d2} = {=tau/d2:1} N.", "F′ = τ / d₂ = {tau} / {d2} = {=tau/d2:1} N.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("En büyük değerini alır", "It is at its largest", "Es ist am größten"), L3("Sıfır olur", "It is zero", "Es ist null"), L3("F·d'nin yarısı olur", "It is half of F·d", "Es ist halb so groß wie F·d")),
        text: L3("Kuvvet kolun doğrultusunda (O'ya doğru ya da O'dan dışarı) uygulanırsa O'ya göre torku ne olur?", "If the force is applied along the arm (towards O or away from it), what is its torque about O?", "Welches Drehmoment um O hat die Kraft, wenn sie entlang des Arms (zu O hin oder von O weg) wirkt?"),
        solution: L3("Kuvvet kol doğrultusundaysa θ = 0° (ya da 180°), sin θ = 0; tork sıfırdır ve cisim dönmez.", "If the force lies along the arm, θ = 0° (or 180°) and sin θ = 0, so the torque is zero and nothing turns.", "Liegt die Kraft entlang des Arms, ist θ = 0° (oder 180°) und sin θ = 0; das Drehmoment ist null, nichts dreht sich.") },
    ],
    scenarios: [
      { // k1 bijon anahtarı ve uzatma borusu
        vars: { rot: "0", ans: "2", sn: "0.8", tau: { values: [96, 120, 144] }, d: { values: [0.3, 0.4] }, d2: "d + 0.3" },
        figure: (v, f) => kolFig(f, v, { aci: 53, Lp: 160 + 50 * (v.d - 0.3) / 0.1, govde: (s, px, py, tx) => [f.circle(px, py, 34, "ghost"), f.poly([[px - 11, py - 6], [px, py - 13], [px + 11, py - 6], [px + 11, py + 6], [px, py + 13], [px - 11, py + 6]], "obj"),
          f.rect(px, py - 5, tx - px, 10, "obj", 4), f.rect(tx - 40, py - 7, 40, 14, "obj", 6)] }),
        text: X((w) => w("Bir otomobilin tekerlek somununu gevşetmek için somuna en az {tau} N·m tork uygulanması gerekiyor. Kullanılan bijon anahtarının kolu {d} m uzunluğundadır (somunun merkezi O'dan elin tuttuğu noktaya). Aşağıdaki soruları cevaplayınız; son soruda kola uzatma borusu takıldığını düşününüz. (sin 53° = 0,8)",
          "To loosen a car's wheel nut, a torque of at least {tau} N·m must be applied to it. The arm of the wheel wrench is {d} m long (from the centre O of the nut to the point where the hand grips). Answer the questions below; for the last one, imagine an extension pipe fitted onto the arm. (sin 53° = 0.8)",
          "Um eine Radmutter eines Autos zu lösen, muss ein Drehmoment von mindestens {tau} N·m aufgebracht werden. Der Arm des Radkreuzes ist {d} m lang (vom Mittelpunkt O der Mutter bis zum Griffpunkt). Beantworte die folgenden Fragen; stelle dir bei der letzten Frage vor, dass ein Verlängerungsrohr auf den Arm gesteckt wird. (sin 53° = 0,8)")),
      },
      { // k2 kapı kapatıcılı kapı (üstten görünüş), kola yakın itme
        vars: { rot: "1", ans: "1", sn: "0.5", tau: { values: [12, 16, 20] }, d: "0.8", d2: { values: [0.2, 0.4] } },
        figure: (v, f) => kolFig(f, v, { aci: 30, Lp: 190, govde: (s, px, py, tx) => [f.line(10, py, px - 6, py, "ln thick"), f.circle(px, py, 6, "obj"),
          f.rect(px, py - 4, tx - px, 8, "obj", 1), f.text(px + (tx - px) / 2, py - 14, f.t({ tr: "kapı (üstten)", en: "door (top view)", de: "Tür (von oben)" }), { cls: "mut", halo: true })] }),
        text: X((w) => w("Otomatik kapatıcısı olan bir kapıyı açmak için menteşe eksenine (O) göre en az {tau} N·m tork gerekiyor. Kapının kolu menteşeden 0,8 m uzaktadır. Şekilde kapı üstten görülmektedir. Aşağıdaki soruları cevaplayınız; son soruda kapının, menteşeye daha yakın bir noktadan itildiğini düşününüz. (sin 30° = 0,5)",
          "Opening a door fitted with an automatic closer needs a torque of at least {tau} N·m about the hinge axis (O). The door handle is 0.8 m from the hinge. The figure shows the door from above. Answer the questions below; for the last one, imagine the door being pushed at a point closer to the hinge. (sin 30° = 0.5)",
          "Um eine Tür mit automatischem Türschließer zu öffnen, ist um die Scharnierachse (O) ein Drehmoment von mindestens {tau} N·m nötig. Die Klinke ist 0,8 m vom Scharnier entfernt. Die Abbildung zeigt die Tür von oben. Beantworte die folgenden Fragen; stelle dir bei der letzten Frage vor, dass die Tür näher am Scharnier gedrückt wird. (sin 30° = 0,5)")),
      },
      { // k3 bisiklet pedalı ve aynakol
        vars: { rot: "2", ans: "3", sn: "0.6", tau: { values: [17, 25.5, 34] }, d: "0.17", d2: { values: [0.165, 0.175] } },
        figure: (v, f) => kolFig(f, v, { aci: 37, Lp: 200, govde: (s, px, py, tx) => [f.circle(px, py, 44, "obj"), f.circle(px, py, 36, "thin"), f.circle(px, py, 10, "obj"),
          f.rect(px, py - 5, tx - px, 10, "obj", 4), f.rect(tx - 14, py - 8, 28, 16, "obj", 2)] }),
        text: X((w) => w("Bir bisikletçi yokuş çıkarken aynakol eksenine (O) göre en az {tau} N·m tork uygulaması gerekiyor. Pedal kolunun boyu (O'dan pedal milinin merkezine) 0,17 m'dir. Aşağıdaki soruları cevaplayınız; son soruda pedal kolu {d2} m olan başka bir aynakol takıldığını düşününüz. (sin 37° = 0,6)",
          "A cyclist climbing a hill must apply a torque of at least {tau} N·m about the crank axle (O). The crank arm is 0.17 m long (from O to the centre of the pedal spindle). Answer the questions below; for the last one, imagine a different crankset with a crank arm of {d2} m. (sin 37° = 0.6)",
          "Eine Radfahrerin muss am Berg um die Tretlagerachse (O) ein Drehmoment von mindestens {tau} N·m aufbringen. Die Tretkurbel ist 0,17 m lang (von O bis zur Mitte der Pedalachse). Beantworte die folgenden Fragen; stelle dir bei der letzten Frage eine andere Kurbelgarnitur mit {d2} m langen Kurbeln vor. (sin 37° = 0,6)")),
      },
      { // k4 vana çarkı; kuvvet çarkın kenarından uygulanır
        vars: { rot: "0", ans: "2", sn: "0.8", tau: { values: [30, 40, 50] }, d: { values: [0.2, 0.25] }, d2: "0.4" },
        figure: (v, f) => kolFig(f, v, { aci: 53, Lp: 300 * v.d, px: 120, govde: (s, px, py, tx) => { const R = tx - px; return [f.circle(px, py, R, "ln thick"), f.line(px - R, py, px + R, py, "thin"), f.line(px, py - R, px, py + R, "thin"),
          f.circle(px, py, 9, "obj"), f.line(px, py, tx, py, "ln thick")]; }, dimY: 300 * v.d + 14, H: 120 + 300 * v.d + 40 }),
        text: X((w) => w("Bir fabrikadaki su borusunun vanasını açmak için vana miline (O) göre en az {tau} N·m tork gerekiyor. Vana çarkının yarıçapı {d} m'dir ve kuvvet çarkın kenarındaki bir noktaya uygulanıyor. Aşağıdaki soruları cevaplayınız; son soruda yarıçapı 0,4 m olan daha büyük bir çark takıldığını düşününüz. (sin 53° = 0,8)",
          "Opening a valve on a factory water pipe needs a torque of at least {tau} N·m about the valve stem (O). The handwheel has a radius of {d} m and the force is applied at a point on its rim. Answer the questions below; for the last one, imagine a larger handwheel of radius 0.4 m fitted instead. (sin 53° = 0.8)",
          "Um ein Ventil an einer Wasserleitung in einer Fabrik zu öffnen, ist um die Ventilspindel (O) ein Drehmoment von mindestens {tau} N·m nötig. Das Handrad hat den Radius {d} m, die Kraft greift an einem Punkt am Rand an. Beantworte die folgenden Fragen; stelle dir bei der letzten Frage ein größeres Handrad mit 0,4 m Radius vor. (sin 53° = 0,8)")),
      },
      { // k5 el pompası kolu; kol menteşeye yakın tutulur
        vars: { rot: "2", ans: "3", sn: "0.5", tau: { values: [60, 75, 90] }, d: { values: [0.5, 0.6] }, d2: "d - 0.2" },
        figure: (v, f) => kolFig(f, v, { aci: 30, Lp: 340 * v.d, px: 60, py: 70, H: 200, dimY: 26, govde: (s, px, py, tx) => [f.rect(px - 30, py - 6, 22, 120, "obj", 2), f.line(px - 8, py - 6, px, py), f.rect(px - 52, py + 40, 22, 8, "obj"),
          f.rect(px, py - 4, tx - px, 8, "obj", 3), f.ground(px - 70, px + 20, py + 114)] }),
        text: X((w) => w("Bir köy çeşmesindeki el pompasında suyu yukarı çekmek için pompa kolunun dönme eksenine (O) göre en az {tau} N·m tork gerekiyor. Kolun tutulan ucu O'ya {d} m uzaktadır. Aşağıdaki soruları cevaplayınız; son soruda kolun O'ya {d2} m uzaklıktan tutulduğunu düşününüz. (sin 30° = 0,5)",
          "To raise water with the hand pump of a village fountain, a torque of at least {tau} N·m about the pivot of the pump handle (O) is needed. The end of the handle that is gripped is {d} m from O. Answer the questions below; for the last one, imagine the handle being gripped {d2} m from O. (sin 30° = 0.5)",
          "Um mit der Handpumpe eines Dorfbrunnens Wasser zu fördern, ist um den Drehpunkt des Pumpenschwengels (O) ein Drehmoment von mindestens {tau} N·m nötig. Das gegriffene Ende des Schwengels ist {d} m von O entfernt. Beantworte die folgenden Fragen; stelle dir bei der letzten Frage vor, dass der Schwengel {d2} m von O entfernt gegriffen wird. (sin 30° = 0,5)")),
      },
    ],
  });
})();
