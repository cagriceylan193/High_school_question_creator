// FİZİK · vektor (11. sınıf) — K14 aile-47 (#99): açık uçlu kalıplar.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile47.js) yeniden hesaplar.
(function () {
  "use strict";

  // >> yazili-vektor-hiz-degisimi-ivme
  // ---------- yazili-vektor-hiz-degisimi-ivme (11, orta) ----------
  // Hız vektörünün değişimi Δv = v₂ − v₁ (bileşenlerle) → ortalama ivme a = |Δv| / Δt. Son madde: sürat değişimi ile hız değişimi farkı.
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const daire = (f, cx, cy, r, cls = "ln") => f.path(`M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy} A${r},${r} 0 0 1 ${cx - r},${cy}`, cls);
    const kuzey = (f, x, y) => f.arrow(x, y + 26, x, y, "thin", 7) + et(f, x, y - 10, FC(f, "K", "N", "N"), { cls: "b" });

    // k1: köşeyi dönen otomobil (üstten); yol şeritleri ve iki hız vektörü
    function koseFig(f, v) {
      const k = 5, s = f.svg(340, 250), xk = 210, yk = 170, w = 44;
      s.add(f.polyline([[20, yk - w / 2], [xk - w / 2, yk - w / 2], [xk - w / 2, 16]]), f.polyline([[20, yk + w / 2], [xk + w / 2, yk + w / 2], [xk + w / 2, 16]]));
      s.add(f.rect(46, yk - 9, 26, 18, "obj"), f.arrow(76, yk, 76 + k * v.v1, yk, "ln", 9), et(f, 76 + (k * v.v1) / 2, yk + 40, "v_1 = " + f.n(v.v1) + " m/s"));
      s.add(f.rect(xk - 9, 120, 18, 26, "obj"), f.arrow(xk, 116, xk, 116 - k * v.v2, "ln", 9), et(f, xk + w / 2 + 8, 116 - (k * v.v2) / 2, "v_2 = " + f.n(v.v2) + " m/s", { a: "start" }));
      s.add(kuzey(f, 316, 30), et(f, 30, 30, "Δt = " + f.n(v.dt) + " s", { a: "start" }));
      return s;
    }
    // k2: duvara eğik çarpıp aynı süratle seken top (üstten)
    function duvarFig(f, v) {
      const s = f.svg(340, 250), xw = 250, yc = 125, k = 4, c = v.T === 1 ? 0.8 : 0.6, sn = v.T === 1 ? 0.6 : 0.8, L = k * v.v;
      s.add(f.duvar(xw, 20, 230, 1), f.dashed(xw - 150, yc, xw, yc), f.circle(xw - 9, yc, 8, "obj"));
      s.add(f.arrow(xw - 18 - L * c, yc - L * sn, xw - 18, yc, "ln", 9), f.arrow(xw - 18, yc + 4, xw - 18 - L * c, yc + 4 + L * sn, "ln", 9));
      s.add(et(f, xw - 24 - L * c, yc - L * sn - 4, "v = " + f.n(v.v) + " m/s", { a: "end" }), et(f, xw - 24 - L * c, yc + 10 + L * sn, "v", { a: "end" }));
      s.add(f.path(`M${xw - 18 - 34},${yc} A34,34 0 0 1 ${xw - 18 - 34 * c},${yc - 34 * sn}`, "thin"), et(f, xw - 64 - 18 * c, yc - 14 * sn - 2, "θ", { a: "end" }));
      return s;
    }
    // k3: sabit süratle dönen atlıkarınca (üstten); en alt ve en üst konumda hız vektörleri
    function karuselFig(f, v) {
      const s = f.svg(340, 300), cx = 150, cy = 150, R = 22 * v.r, k = 20, L = k * v.vv;
      s.add(daire(f, cx, cy, R), f.dot(cx, cy, 3), f.line(cx, cy, cx, cy + R, "thin"), et(f, cx + 8, cy + R / 2, "r = " + f.n(v.r) + " m", { a: "start" }));
      s.add(f.circle(cx, cy + R, 6, "obj"), f.arrow(cx + 8, cy + R, cx + 8 + L, cy + R, "ln", 8), et(f, cx + 8 + L / 2, cy + R + 16, "A"));
      s.add(f.circle(cx, cy - R, 6, "ghost"), f.arrow(cx - 8, cy - R, cx - 8 - L, cy - R, "ln", 8), et(f, cx - 8 - L / 2, cy - R - 14, "B"));
      s.add(et(f, 316, 24, "T = " + f.n(v.P) + " s", { a: "end" }));
      return s;
    }
    // k4: rotasını değiştiren uçak; iki hız vektörü ortak bir başlangıçtan, ölçekli
    function ucakFig(f, v) {
      const s = f.svg(340, 250), k = 0.5, x0 = 120, y0 = 220;
      s.add(f.dashed(x0, y0, x0, y0 - 190), f.arrow(x0, y0, x0, y0 - k * v.v1, "ln", 9), et(f, x0 - 10, y0 - (k * v.v1) / 2, "v_1 = " + f.n(v.v1) + " m/s", { a: "end" }));
      s.add(f.arrow(x0, y0, x0 + k * v.v2 * 0.6, y0 - k * v.v2 * 0.8, "ln", 9), et(f, x0 + k * v.v2 * 0.3 + 14, y0 - k * v.v2 * 0.4 + 6, "v_2 = " + f.n(v.v2) + " m/s", { a: "start" }));
      s.add(f.path(`M${x0},${y0 - 56} A56,56 0 0 1 ${x0 + 56 * 0.6},${y0 - 56 * 0.8}`, "thin"), et(f, x0 + 18, y0 - 72, "37°", { a: "start" }));
      s.add(kuzey(f, 300, 30), et(f, 300, 236, "Δt = " + f.n(v.dt) + " s", { a: "end" }));
      return s;
    }
    // k5: gelen topa vurulan şut (üstten); son hızın yalnız yönü belli
    function sutFig(f, v) {
      const s = f.svg(340, 250), k = 6, xb = 200, yb = 180;
      s.add(f.circle(xb, yb, 8, "obj"), f.arrow(xb - 10 - k * v.v1, yb, xb - 10, yb, "ln", 9), et(f, xb - 10 - (k * v.v1) / 2, yb + 22, "v_1 = " + f.n(v.v1) + " m/s"));
      s.add(f.arrow(xb, yb - 10, xb, yb - 120, "ln", 9), et(f, xb + 12, yb - 70, "v_2 = ?", { a: "start" }), f.line(xb + 8, yb - 20, xb + 18, yb - 20, "thin"), f.line(xb + 18, yb - 20, xb + 18, yb - 10, "thin"));
      s.add(kuzey(f, 316, 30), et(f, 20, 236, "Δt = " + f.n(v.dt) + " s", { a: "start" }));
      return s;
    }

    QB.add({
      id: "yazili-vektor-hiz-degisimi-ivme", subject: "fizik", topic: "vektor", grade: 11, level: 2,
      aile: "vektor-hiz-degisimi-ivme", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.9.2.4",
      parts: [
        { kind: "number", points: 3, unit: "m/s", answer: "A1", decimals: 1,
          text: L3("Hız değişimi vektörünün (Δv⃗ = v⃗₂ − v⃗₁) büyüklüğü kaç m/s'dir?", "What is the magnitude of the velocity change vector (Δv⃗ = v⃗₂ − v⃗₁), in m/s?", "Wie groß ist der Betrag des Geschwindigkeitsänderungsvektors (Δv⃗ = v⃗₂ − v⃗₁), in m/s?"),
          partial: [{ points: 1, text: L3("Δv⃗'yi v⃗₂ ile −v⃗₁'in toplamı olarak (bileşenlerle ya da uç uca ekleyerek) kurar.", "Sets up Δv⃗ as the sum of v⃗₂ and −v⃗₁ (with components or tip to tail).", "Bildet Δv⃗ als Summe von v⃗₂ und −v⃗₁ (mit Komponenten oder durch Aneinanderhängen).") },
            { points: 1, text: L3("Bileşenleri doğru işaretle yazar.", "Writes the components with correct signs.", "Schreibt die Komponenten mit richtigen Vorzeichen.") }],
          solution: L3("|Δv⃗| = {A1:1} m/s", "|Δv⃗| = {A1:1} m/s", "|Δv⃗| = {A1:1} m/s") },
        { kind: "number", points: 3, unit: "m/s²", answer: "A2", decimals: 2,
          text: L3("Bu süredeki ortalama ivmenin büyüklüğü kaç m/s²'dir?", "What is the magnitude of the average acceleration during this time, in m/s²?", "Wie groß ist der Betrag der mittleren Beschleunigung in dieser Zeit, in m/s²?"),
          partial: [{ points: 1, text: L3("a⃗ = Δv⃗ / Δt bağıntısını yazar.", "Writes a⃗ = Δv⃗ / Δt.", "Schreibt a⃗ = Δv⃗ / Δt.") }],
          solution: L3("a = |Δv⃗| / Δt = {A1:1} / {dt} = {A2:2} m/s²", "a = |Δv⃗| / Δt = {A1:1} / {dt} = {A2:2} m/s²", "a = |Δv⃗| / Δt = {A1:1} / {dt} = {A2:2} m/s²") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Ortalama ivmeyi bulmak için son süratten ilk sürati çıkarıp süreye bölmek yeterlidir.” diyor. Bu yöntemin bu harekette verdiği sonucu hesaplayıp kendi sonucunuzla karşılaştırarak değerlendiriniz.",
            "A classmate says: “To find the average acceleration it is enough to subtract the initial speed from the final speed and divide by the time.” Calculate what this method gives for this motion, compare it with your own result and evaluate it.",
            "Ein Mitschüler sagt: „Für die mittlere Beschleunigung genügt es, die Anfangsgeschwindigkeit (Betrag) vom Endbetrag abzuziehen und durch die Zeit zu teilen.“ Berechne, was diese Methode hier ergibt, vergleiche mit deinem Ergebnis und beurteile die Aussage."),
          model: L3("Katılmam. Arkadaşımın yöntemi (|v₂| − |v₁|) / Δt = {=hat:1} m/s² verir; oysa ortalama ivme {A2:2} m/s²'dir. İvme hızın, yani bir vektörün değişimidir: hareketin YÖNÜ de değiştiği için Δv⃗ = v⃗₂ − v⃗₁ vektörel olarak bulunmalıdır. Sürat farkı yalnız hız büyüklüğünün değişimini gösterir; yön değişimini hiç hesaba katmaz. İki yöntem ancak cisim aynı doğru üzerinde, aynı yönde hareket ederse aynı sonucu verir.",
            "I disagree. My classmate's method gives (|v₂| − |v₁|) / Δt = {=hat:1} m/s², whereas the average acceleration is {A2:2} m/s². Acceleration is the change of velocity, a vector: since the DIRECTION of motion also changes, Δv⃗ = v⃗₂ − v⃗₁ must be found as a vector. The difference of speeds shows only the change in the size of the velocity and ignores the change in direction. The two methods agree only if the body moves along one line in the same direction.",
            "Ich stimme nicht zu. Die Methode ergibt (|v₂| − |v₁|) / Δt = {=hat:1} m/s², die mittlere Beschleunigung beträgt aber {A2:2} m/s². Beschleunigung ist die Änderung der Geschwindigkeit, eines Vektors: Da sich auch die RICHTUNG ändert, muss Δv⃗ = v⃗₂ − v⃗₁ vektoriell bestimmt werden. Die Differenz der Beträge zeigt nur die Änderung der Größe, nicht die der Richtung. Beide Methoden stimmen nur überein, wenn sich der Körper auf einer Geraden in gleicher Richtung bewegt."),
          rubric: [
            { points: 1, text: L3("Sürat farkı yöntemiyle çıkan değeri hesaplar.", "Calculates the value given by the speed-difference method.", "Berechnet den Wert der Betragsdifferenz-Methode.") },
            { points: 2, text: L3("İvmenin hız vektörünün değişimi olduğunu ve yön değişiminin hesaba katılması gerektiğini açıklar.", "Explains that acceleration is the change of the velocity vector and that the change in direction must be included.", "Erklärt, dass Beschleunigung die Änderung des Geschwindigkeitsvektors ist und die Richtungsänderung zählt.") },
            { points: 1, text: L3("İki yöntemin hangi durumda aynı sonucu verdiğini belirtir.", "States when the two methods give the same result.", "Gibt an, wann beide Methoden übereinstimmen.") },
          ] },
      ],
      scenarios: [
        { // k1 köşeyi dönen otomobil
          vars: { v1: { values: [8, 12, 15] }, v2: { values: [6, 9, 16, 20] }, dt: { values: [2, 4, 5] },
            A1: "sqrt(v1^2 + v2^2)", A2: "sqrt(v1^2 + v2^2) / dt", hat: "(v2 - v1) / dt" },
          where: ["abs(A1 - round(A1)) < 0.001"],
          figure: (v, f) => koseFig(f, v),
          text: L3("Doğuya doğru v<sub>1</sub> = {v1} m/s süratle giden bir otomobil, bir kavşakta sola dönerek Δt = {dt} s sonra kuzeye doğru v<sub>2</sub> = {v2} m/s süratle gitmeye başlıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A car travelling east at v<sub>1</sub> = {v1} m/s turns left at a junction and, Δt = {dt} s later, travels north at v<sub>2</sub> = {v2} m/s. Answer the following questions.",
            "Ein Auto fährt mit v<sub>1</sub> = {v1} m/s nach Osten, biegt an einer Kreuzung links ab und fährt Δt = {dt} s später mit v<sub>2</sub> = {v2} m/s nach Norden. Beantworte die folgenden Fragen."),
          parts: [{ solution: L3("Doğu +x, kuzey +y: v⃗₁ = ({v1}; 0), v⃗₂ = (0; {v2}). Δv⃗ = v⃗₂ − v⃗₁ = (−{v1}; {v2}). |Δv⃗| = √({v1}² + {v2}²) = {A1:1} m/s", "East +x, north +y: v⃗₁ = ({v1}; 0), v⃗₂ = (0; {v2}). Δv⃗ = v⃗₂ − v⃗₁ = (−{v1}; {v2}). |Δv⃗| = √({v1}² + {v2}²) = {A1:1} m/s", "Osten +x, Norden +y: v⃗₁ = ({v1}; 0), v⃗₂ = (0; {v2}). Δv⃗ = v⃗₂ − v⃗₁ = (−{v1}; {v2}). |Δv⃗| = √({v1}² + {v2}²) = {A1:1} m/s") }, {}, {}],
        },
        { // k2 duvara eğik çarpıp seken top
          vars: { v: { values: [10, 15, 20, 25] }, T: { values: [1, 2] }, dt: { values: [0.02, 0.04, 0.05] },
            th: "pick(T, 37, 53)", cs: "pick(T, 0.8, 0.6)", A1: "2 * v * pick(T, 0.8, 0.6)", A2: "2 * v * pick(T, 0.8, 0.6) / dt", hat: "0" },
          figure: (v, f) => duvarFig(f, v),
          text: L3("Yatay düzlemde v = {v} m/s süratle giden bir top, düşey bir duvara, hızı duvarın normaliyle θ = {th}° açı yapacak biçimde çarpıyor ve aynı süratle, normalle yine {th}° açı yapacak biçimde geri sekiyor. Top duvara Δt = {dt} s süre değiyor. Buna göre aşağıdaki soruları cevaplayınız (cos {th}° = {cs}).",
            "A ball moving on a horizontal plane at v = {v} m/s hits a vertical wall with its velocity at θ = {th}° to the normal of the wall and bounces back with the same speed, again at {th}° to the normal. The ball is in contact with the wall for Δt = {dt} s. Answer the following questions (cos {th}° = {cs}).",
            "Ein Ball bewegt sich auf einer waagerechten Ebene mit v = {v} m/s und trifft eine senkrechte Wand; seine Geschwindigkeit bildet mit der Wandnormalen den Winkel θ = {th}°. Er prallt mit gleichem Betrag zurück, wieder unter {th}° zur Normalen. Die Berührung dauert Δt = {dt} s. Beantworte die folgenden Fragen (cos {th}° = {cs})."),
          parts: [{ solution: L3("Duvara paralel bileşen değişmez; normal bileşen v·cos θ = {=v*cs:1} m/s büyüklüğünde kalır ama yön değiştirir. |Δv⃗| = 2·v·cos θ = 2·{v}·{cs} = {A1:1} m/s (duvardan dışarı doğru)", "The component parallel to the wall does not change; the normal component keeps its size v·cos θ = {=v*cs:1} m/s but reverses. |Δv⃗| = 2·v·cos θ = 2·{v}·{cs} = {A1:1} m/s (away from the wall)", "Die Komponente parallel zur Wand bleibt; die Normalkomponente behält ihren Betrag v·cos θ = {=v*cs:1} m/s, kehrt sich aber um. |Δv⃗| = 2·v·cos θ = 2·{v}·{cs} = {A1:1} m/s (von der Wand weg)") }, {}, {}],
        },
        { // k3 atlıkarıncanın yarım turu
          vars: { r: { values: [3, 4, 5] }, P: { values: [10, 12, 15] },
            vv: "6 * r / P", dt: "P / 2", A1: "2 * 6 * r / P", A2: "2 * 6 * r / P / (P / 2)", hat: "0" },
          where: ["abs(A2 * 100 - round(A2 * 100)) < 0.001"],
          figure: (v, f) => karuselFig(f, v),
          text: L3("Bir atlıkarınca sabit süratle dönmekte ve bir turunu T = {P} s'de tamamlamaktadır. Merkezden r = {r} m uzaklıktaki bir at A noktasından B noktasına yarım tur atıyor. Buna göre aşağıdaki soruları cevaplayınız (π = 3).",
            "A merry-go-round turns at constant speed and completes one revolution in T = {P} s. A horse at a distance r = {r} m from the centre makes half a turn from point A to point B. Answer the following questions (π = 3).",
            "Ein Karussell dreht sich mit konstanter Geschwindigkeit und braucht für eine Umdrehung T = {P} s. Ein Pferd im Abstand r = {r} m vom Mittelpunkt macht eine halbe Umdrehung von Punkt A nach Punkt B. Beantworte die folgenden Fragen (π = 3)."),
          parts: [{ partial: [{ points: 1, text: L3("Sürati v = 2πr / T ile bulur.", "Finds the speed with v = 2πr / T.", "Bestimmt den Betrag mit v = 2πr / T.") },
              { points: 1, text: L3("A ve B'deki hızların zıt yönlü olduğunu kullanır.", "Uses that the velocities at A and B are opposite.", "Nutzt, dass die Geschwindigkeiten in A und B entgegengesetzt sind.") }],
              solution: L3("v = 2πr / T = 2·3·{r} / {P} = {=vv:1} m/s. A'da ve B'de hızlar eşit büyüklükte ve zıt yönlüdür: |Δv⃗| = 2v = {A1:1} m/s", "v = 2πr / T = 2·3·{r} / {P} = {=vv:1} m/s. At A and B the velocities are equal in size and opposite: |Δv⃗| = 2v = {A1:1} m/s", "v = 2πr / T = 2·3·{r} / {P} = {=vv:1} m/s. In A und B sind die Geschwindigkeiten gleich groß und entgegengesetzt: |Δv⃗| = 2v = {A1:1} m/s") },
            { solution: L3("Yarım tur süresi Δt = T / 2 = {=dt:1} s. a = |Δv⃗| / Δt = {A1:1} / {=dt:1} = {A2:2} m/s²", "Half a turn takes Δt = T / 2 = {=dt:1} s. a = |Δv⃗| / Δt = {A1:1} / {=dt:1} = {A2:2} m/s²", "Eine halbe Umdrehung dauert Δt = T / 2 = {=dt:1} s. a = |Δv⃗| / Δt = {A1:1} / {=dt:1} = {A2:2} m/s²") }, {}],
        },
        { // k4 rotasını değiştiren uçak
          vars: { v1: { values: [160, 200, 240] }, v2: { values: [200, 250, 300] }, dt: { values: [10, 20, 25] },
            A1: "sqrt((0.6 * v2)^2 + (0.8 * v2 - v1)^2)", A2: "sqrt((0.6 * v2)^2 + (0.8 * v2 - v1)^2) / dt", hat: "(v2 - v1) / dt" },
          where: ["abs(A1 - round(A1)) < 0.001"],
          figure: (v, f) => ucakFig(f, v),
          text: L3("Kuzeye doğru v<sub>1</sub> = {v1} m/s süratle uçan bir uçak, Δt = {dt} s içinde rotasını ve süratini değiştirerek kuzeyin 37° doğusuna doğru v<sub>2</sub> = {v2} m/s süratle uçmaya başlıyor. Buna göre aşağıdaki soruları cevaplayınız (sin 37° = 0,6; cos 37° = 0,8).",
            "An aircraft flying north at v<sub>1</sub> = {v1} m/s changes its course and speed within Δt = {dt} s and then flies 37° east of north at v<sub>2</sub> = {v2} m/s. Answer the following questions (sin 37° = 0.6; cos 37° = 0.8).",
            "Ein Flugzeug fliegt mit v<sub>1</sub> = {v1} m/s nach Norden, ändert in Δt = {dt} s Kurs und Geschwindigkeit und fliegt dann mit v<sub>2</sub> = {v2} m/s unter 37° östlich von Norden. Beantworte die folgenden Fragen (sin 37° = 0,6; cos 37° = 0,8)."),
          parts: [{ solution: L3("Doğu +x, kuzey +y: v⃗₁ = (0; {v1}), v⃗₂ = ({v2}·0,6; {v2}·0,8) = ({=0.6*v2}; {=0.8*v2}). Δv⃗ = ({=0.6*v2}; {=0.8*v2-v1}). |Δv⃗| = {A1:1} m/s", "East +x, north +y: v⃗₁ = (0; {v1}), v⃗₂ = ({v2}·0.6; {v2}·0.8) = ({=0.6*v2}; {=0.8*v2}). Δv⃗ = ({=0.6*v2}; {=0.8*v2-v1}). |Δv⃗| = {A1:1} m/s", "Osten +x, Norden +y: v⃗₁ = (0; {v1}), v⃗₂ = ({v2}·0,6; {v2}·0,8) = ({=0.6*v2}; {=0.8*v2}). Δv⃗ = ({=0.6*v2}; {=0.8*v2-v1}). |Δv⃗| = {A1:1} m/s") }, {}, {}],
        },
        { // k5 ters: şutun ardından topun sürati
          vars: { v1: { values: [9, 12, 15] }, d: { values: [15, 20, 25] }, dt: { values: [0.01, 0.02, 0.025] },
            a: "d / dt", A1: "d", A2: "sqrt(d^2 - v1^2)", hat: "(sqrt(d^2 - v1^2) - v1) / dt" },
          where: ["d > v1 + 2", "abs(A2 - round(A2)) < 0.001"],
          figure: (v, f) => sutFig(f, v),
          text: L3("Doğuya doğru v<sub>1</sub> = {v1} m/s süratle yuvarlanan bir topa bir oyuncu kuzeye doğru vuruyor; top kuzeye doğru gitmeye başlıyor. Ayakla temas Δt = {dt} s sürüyor ve bu sürede topun ortalama ivmesinin büyüklüğü {=a:0} m/s² oluyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A ball rolling east at v<sub>1</sub> = {v1} m/s is kicked by a player so that it starts moving north. The contact with the foot lasts Δt = {dt} s, and during this time the magnitude of the ball's average acceleration is {=a:0} m/s². Answer the following questions.",
            "Ein Ball rollt mit v<sub>1</sub> = {v1} m/s nach Osten; ein Spieler schießt ihn so, dass er sich danach nach Norden bewegt. Der Fußkontakt dauert Δt = {dt} s, der Betrag der mittleren Beschleunigung ist dabei {=a:0} m/s². Beantworte die folgenden Fragen."),
          parts: [
            { partial: [{ points: 1, text: L3("|Δv⃗| = a·Δt yazar.", "Writes |Δv⃗| = a·Δt.", "Schreibt |Δv⃗| = a·Δt.") }, { points: 1, text: L3("Birimleri doğru kullanır.", "Uses the units correctly.", "Verwendet die Einheiten richtig.") }],
              solution: L3("|Δv⃗| = a·Δt = {=a:0}·{dt} = {A1:1} m/s", "|Δv⃗| = a·Δt = {=a:0}·{dt} = {A1:1} m/s", "|Δv⃗| = a·Δt = {=a:0}·{dt} = {A1:1} m/s") },
            { unit: "m/s", text: L3("Vuruştan sonra topun sürati kaç m/s'dir?", "What is the speed of the ball after the kick, in m/s?", "Wie groß ist die Geschwindigkeit des Balls nach dem Schuss, in m/s?"),
              partial: [{ points: 1, text: L3("v⃗₁ ile v⃗₂ dik olduğundan |Δv⃗|² = v₁² + v₂² yazar.", "Writes |Δv⃗|² = v₁² + v₂² since v⃗₁ and v⃗₂ are perpendicular.", "Schreibt |Δv⃗|² = v₁² + v₂², da v⃗₁ und v⃗₂ senkrecht sind.") }],
              solution: L3("Δv⃗ = v⃗₂ − v⃗₁ = (−{v1}; v₂) → {A1:1}² = {v1}² + v₂² → v₂ = {A2:1} m/s", "Δv⃗ = v⃗₂ − v⃗₁ = (−{v1}; v₂) → {A1:1}² = {v1}² + v₂² → v₂ = {A2:1} m/s", "Δv⃗ = v⃗₂ − v⃗₁ = (−{v1}; v₂) → {A1:1}² = {v1}² + v₂² → v₂ = {A2:1} m/s") },
            { model: L3("Katılmam. Arkadaşımın yöntemi (|v₂| − |v₁|) / Δt = {=hat:1} m/s² verir; oysa ortalama ivmenin büyüklüğü {=a:0} m/s²'dir. İvme hızın, yani bir vektörün değişimidir: topun YÖNÜ de değiştiği için Δv⃗ = v⃗₂ − v⃗₁ vektörel olarak bulunmalıdır. Sürat farkı yalnız hız büyüklüğünün değişimini gösterir; yön değişimini hiç hesaba katmaz. İki yöntem ancak cisim aynı doğru üzerinde, aynı yönde hareket ederse aynı sonucu verir.",
                "I disagree. My classmate's method gives (|v₂| − |v₁|) / Δt = {=hat:1} m/s², whereas the magnitude of the average acceleration is {=a:0} m/s². Acceleration is the change of velocity, a vector: since the ball's DIRECTION also changes, Δv⃗ = v⃗₂ − v⃗₁ must be found as a vector. The difference of speeds shows only the change in the size of the velocity and ignores the change in direction. The two methods agree only if the body moves along one line in the same direction.",
                "Ich stimme nicht zu. Die Methode ergibt (|v₂| − |v₁|) / Δt = {=hat:1} m/s², der Betrag der mittleren Beschleunigung ist aber {=a:0} m/s². Beschleunigung ist die Änderung der Geschwindigkeit, eines Vektors: Da sich auch die RICHTUNG des Balls ändert, muss Δv⃗ = v⃗₂ − v⃗₁ vektoriell bestimmt werden. Die Differenz der Beträge zeigt nur die Änderung der Größe, nicht die der Richtung. Beide Methoden stimmen nur überein, wenn sich der Körper auf einer Geraden in gleicher Richtung bewegt.") }],
        },
      ],
    });
  }
  // << yazili-vektor-hiz-degisimi-ivme
})();
