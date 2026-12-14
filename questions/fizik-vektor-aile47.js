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

  // >> yazili-vektor-cok-adimli-yer-degistirme
  // ---------- yazili-vektor-cok-adimli-yer-degistirme (11, zor) ----------
  // Birkaç adımlık hareket: (1) adımların bileşenleri toplanarak yer değiştirme vektörü, (2) toplam yol / süre = ortalama sürat,
  // (3) |Δr⃗| / süre = ortalama hızın büyüklüğü. Son madde: ortalama sürat ile ortalama hız farkı.
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const kuzey = (f, x, y) => f.arrow(x, y + 26, x, y, "thin", 7) + et(f, x, y - 10, FC(f, "K", "N", "N"), { cls: "b" });

    // k1: teknenin iki adımlık yolu (harita)
    function tekneFig(f, v) {
      const k = Math.min(10, 250 / (v.d1 + 0.6 * v.d2), 165 / (0.8 * v.d2)), x0 = 40, y0 = 205, x1 = x0 + k * v.d1, x2 = x1 + 0.6 * k * v.d2, y2 = y0 - 0.8 * k * v.d2;
      const s = f.svg(340, 240);
      s.add(f.dot(x0, y0, 3), et(f, x0 - 4, y0 + 16, "O"), f.arrow(x0, y0, x1, y0, "ln", 9), f.arrow(x1, y0, x2, y2, "ln", 9));
      s.add(et(f, (x0 + x1) / 2, y0 + 18, f.n(v.d1) + " km, " + f.n(v.t1) + " h"), et(f, (x1 + x2) / 2 - 12, (y0 + y2) / 2 - 4, f.n(v.d2) + " km, " + f.n(v.t2) + " h", { a: "end" }));
      s.add(f.dashed(x1, y0, x1 + 50, y0), f.path(`M${x1 + 30},${y0} A30,30 0 0 0 ${x1 + 18},${y0 - 24}`, "thin"), et(f, x1 + 34, y0 - 20, "53°", { a: "start" }), kuzey(f, 316, 30));
      return s;
    }
    // k2: odadaki robot süpürgenin üç adımı (üstten)
    function robotFig(f, v) {
      const k = 30, x0 = 60, y0 = 200, p1 = [x0 + k * v.a, y0], p2 = [p1[0], y0 - k * v.b], p3 = [p2[0] - k * v.c, p2[1]];
      const s = f.svg(340, 250);
      s.add(f.rect(30, 20, 260, 210, "ghost"), f.rect(x0 - 10, y0 - 7, 14, 14, "obj"));
      s.add(f.arrow(x0 + 6, y0, p1[0], p1[1], "ln", 9), f.arrow(p1[0], p1[1], p2[0], p2[1], "ln", 9), f.arrow(p2[0], p2[1], p3[0], p3[1], "ln", 9));
      s.add(et(f, (x0 + p1[0]) / 2, y0 + 16, f.n(v.a) + " m"), et(f, p1[0] + 10, (p1[1] + p2[1]) / 2, f.n(v.b) + " m", { a: "start" }), et(f, (p2[0] + p3[0]) / 2, p2[1] - 14, f.n(v.c) + " m"));
      s.add(kuzey(f, 266, 50));
      return s;
    }
    // k3: dairesel pistte 3/4 tur koşan atlet
    function pistFig(f, v) {
      const s = f.svg(340, 250), cx = 150, cy = 125, R = 90, b = [cx, cy + R], son = [cx - R, cy];
      s.add(f.path(`M${cx},${cy + R} A${R},${R} 0 1 0 ${cx - R},${cy}`, "ln thick"), f.path(`M${cx - R},${cy} A${R},${R} 0 0 0 ${cx},${cy + R}`, "ghost"));
      s.add(f.poly([[son[0], son[1] + 1], [son[0] - 5, son[1] - 9], [son[0] + 5, son[1] - 9]], "head"), f.dot(cx, cy, 3), f.line(cx, cy, cx + R, cy, "thin"), et(f, cx + R / 2, cy - 12, "r = " + f.n(v.r) + " m"));
      s.add(f.dot(b[0], b[1], 4), et(f, b[0], b[1] + 18, FC(f, "başlangıç", "start", "Start")), et(f, son[0] - 8, son[1], FC(f, "bitiş", "finish", "Ziel"), { a: "end" }));
      s.add(et(f, 330, 236, "t = " + f.n(v.t) + " s", { a: "end" }));
      return s;
    }
    // k4: dronun dikey düzlemdeki yolu (yandan)
    function dronFig(f, v) {
      const k = Math.min(1.6, 250 / v.d, 150 / v.h1), x0 = 50, yg = 215, xa = x0 + k * v.d, yt = yg - k * v.h1, yb = yt + k * v.h2;
      const s = f.svg(340, 250);
      s.add(f.ground(20, 320, yg), f.rect(xa - 24, yb + 6, 48, yg - yb - 6, "ghost"));
      s.add(f.arrow(x0, yg - 2, x0, yt, "ln", 9), f.arrow(x0, yt, xa, yt, "ln", 9), f.arrow(xa, yt, xa, yb, "ln", 9), f.rect(x0 - 8, yg - 8, 16, 6, "obj"));
      s.add(et(f, x0 - 8, (yg + yt) / 2, f.n(v.h1) + " m", { a: "end" }), et(f, (x0 + xa) / 2, yt - 14, f.n(v.d) + " m"), et(f, xa + 10, (yt + yb) / 2, f.n(v.h2) + " m", { a: "start" }));
      s.add(et(f, 330, 24, "t = " + f.n(v.T) + " s", { a: "end" }));
      return s;
    }
    // k5: yürüyüşçü; ikinci adımın boyu bilinmiyor, başlangıç–bitiş uzaklığı verilmiş
    function yuruyusFig(f, v) {
      const k = Math.min(40, 170 / v.d1, 230 / v.A1), x0 = 60, y0 = 220, y1 = y0 - k * v.d1, x2 = x0 + k * v.A1;
      const s = f.svg(340, 250);
      s.add(f.dot(x0, y0, 3), et(f, x0 - 10, y0 + 6, "O", { a: "end" }), f.arrow(x0, y0, x0, y1, "ln", 9), f.arrow(x0, y1, x2, y1, "ln", 9), f.dashed(x0, y0, x2, y1), f.dot(x2, y1, 3), et(f, x2 + 8, y1 - 6, "P", { a: "start" }));
      s.add(et(f, x0 - 10, (y0 + y1) / 2, f.n(v.d1) + " km", { a: "end" }), et(f, (x0 + x2) / 2, y1 - 14, "?"), et(f, (x0 + x2) / 2 + 8, (y0 + y1) / 2 + 14, "|OP| = " + f.n(v.D) + " km", { a: "start" }));
      s.add(kuzey(f, 316, 30));
      return s;
    }

    QB.add({
      id: "yazili-vektor-cok-adimli-yer-degistirme", subject: "fizik", topic: "vektor", grade: 11, level: 3,
      aile: "vektor-cok-adimli-yer-degistirme", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.9.2.4",
      parts: [
        { kind: "number", points: 2, unit: "m", answer: "A1", decimals: 1,
          text: L3("Yer değiştirme vektörünün büyüklüğü kaç m'dir?", "What is the magnitude of the displacement vector, in m?", "Wie groß ist der Betrag des Verschiebungsvektors, in m?"),
          partial: [{ points: 1, text: L3("Her adımı bileşenlerine ayırıp bileşenleri ayrı ayrı toplar.", "Resolves each step into components and adds the components separately.", "Zerlegt jeden Schritt in Komponenten und addiert sie getrennt.") }],
          solution: L3("|Δr⃗| = {A1:1} m", "|Δr⃗| = {A1:1} m", "|Δr⃗| = {A1:1} m") },
        { kind: "number", points: 2, unit: "m/s", answer: "A2", decimals: 2,
          text: L3("Hareketin ortalama sürati kaç m/s'dir?", "What is the average speed of the motion, in m/s?", "Wie groß ist die mittlere Bahngeschwindigkeit, in m/s?"),
          partial: [{ points: 1, text: L3("Toplam yolu adımların uzunluklarının toplamı olarak bulur.", "Finds the total path as the sum of the lengths of the steps.", "Bestimmt den Gesamtweg als Summe der Schrittlängen.") }],
          solution: L3("ortalama sürat = toplam yol / süre = {A2:2} m/s", "average speed = total path / time = {A2:2} m/s", "mittlere Bahngeschwindigkeit = Gesamtweg / Zeit = {A2:2} m/s") },
        { kind: "number", points: 2, unit: "m/s", answer: "A3", decimals: 2,
          text: L3("Ortalama hızın büyüklüğü kaç m/s'dir?", "What is the magnitude of the average velocity, in m/s?", "Wie groß ist der Betrag der mittleren Geschwindigkeit, in m/s?"),
          partial: [{ points: 1, text: L3("Ortalama hızı yer değiştirmenin süreye oranı olarak yazar.", "Writes the average velocity as displacement divided by time.", "Schreibt die mittlere Geschwindigkeit als Verschiebung durch Zeit.") }],
          solution: L3("|v⃗ₒᵣₜ| = |Δr⃗| / t = {A3:2} m/s", "|v⃗ₐᵥ| = |Δr⃗| / t = {A3:2} m/s", "|v⃗ₘ| = |Δr⃗| / t = {A3:2} m/s") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Ortalama sürat ile ortalama hızın büyüklüğü aynı şeydir; ikisi de alınan yolun süreye bölünmesiyle bulunur.” diyor. Bu görüşü bulduğunuz iki değeri karşılaştırarak değerlendiriniz.",
            "A classmate says: “Average speed and the magnitude of average velocity are the same thing; both are the distance travelled divided by the time.” Evaluate this view by comparing the two values you found.",
            "Ein Mitschüler sagt: „Mittlere Bahngeschwindigkeit und Betrag der mittleren Geschwindigkeit sind dasselbe; beide sind der zurückgelegte Weg durch die Zeit.“ Beurteile diese Aussage, indem du deine beiden Werte vergleichst."),
          model: L3("Katılmam. Bu harekette ortalama sürat {A2:2}, ortalama hızın büyüklüğü {A3:2} birimdir; ikisi farklıdır. Ortalama sürat toplam YOLU (skaler), ortalama hız ise YER DEĞİŞTİRMEYİ (vektör, ilk ve son konumu birleştiren doğru parça) kullanır. Hareket yön değiştirdiği için yer değiştirmenin büyüklüğü yoldan küçüktür, bu yüzden ortalama hızın büyüklüğü ortalama süratten küçük çıkar. İkisi ancak cisim tek bir doğru üzerinde, yön değiştirmeden hareket ederse eşit olur.",
            "I disagree. In this motion the average speed is {A2:2} and the magnitude of the average velocity is {A3:2} units; they differ. Average speed uses the total PATH (a scalar), average velocity uses the DISPLACEMENT (a vector, the straight segment from the initial to the final position). Because the motion changes direction, the displacement is shorter than the path, so the average velocity is smaller than the average speed. They are equal only if the body moves along one straight line without changing direction.",
            "Ich stimme nicht zu. Hier ist die mittlere Bahngeschwindigkeit {A2:2}, der Betrag der mittleren Geschwindigkeit {A3:2} Einheiten; sie sind verschieden. Die Bahngeschwindigkeit nutzt den gesamten WEG (Skalar), die mittlere Geschwindigkeit die VERSCHIEBUNG (Vektor, die Strecke vom Anfangs- zum Endpunkt). Da die Bewegung die Richtung ändert, ist die Verschiebung kürzer als der Weg, also ist die mittlere Geschwindigkeit kleiner. Gleich sind beide nur bei Bewegung auf einer Geraden ohne Richtungswechsel."),
          rubric: [
            { points: 1, text: L3("İki değerin farklı olduğunu kendi sayılarıyla gösterir.", "Shows with own numbers that the two values differ.", "Zeigt mit eigenen Zahlen, dass beide Werte verschieden sind.") },
            { points: 2, text: L3("Yol (skaler) ile yer değiştirme (vektör) farkını açıklar.", "Explains the difference between path (scalar) and displacement (vector).", "Erklärt den Unterschied zwischen Weg (Skalar) und Verschiebung (Vektor).") },
            { points: 1, text: L3("Eşit oldukları durumu belirtir.", "States when they are equal.", "Gibt an, wann beide gleich sind.") },
          ] },
      ],
      scenarios: [
        { // k1 tekne: doğuya, sonra doğunun 53° kuzeyine
          vars: { d1: { values: [12, 16, 20] }, t1: { values: [1, 2] }, d2: { values: [10, 15, 20] }, t2: { values: [1, 1.5] },
            A1: "sqrt((d1 + 0.6 * d2)^2 + (0.8 * d2)^2)", A2: "(d1 + d2) / (t1 + t2)", A3: "sqrt((d1 + 0.6 * d2)^2 + (0.8 * d2)^2) / (t1 + t2)" },
          where: ["d1 / t1 <= 16", "d2 / t2 <= 16"],
          figure: (v, f) => tekneFig(f, v),
          text: L3("Bir motorlu tekne O iskelesinden çıkıp {t1} saatte doğuya doğru {d1} km gidiyor, ardından {t2} saatte doğunun 53° kuzeyine doğru {d2} km daha gidiyor. Buna göre aşağıdaki soruları cevaplayınız (sin 53° = 0,8; cos 53° = 0,6).",
            "A motorboat leaves pier O and travels {d1} km east in {t1} h, then another {d2} km at 53° north of east in {t2} h. Answer the following questions (sin 53° = 0.8; cos 53° = 0.6).",
            "Ein Motorboot verlässt den Steg O und fährt in {t1} h {d1} km nach Osten, danach in {t2} h weitere {d2} km unter 53° nördlich von Osten. Beantworte die folgenden Fragen (sin 53° = 0,8; cos 53° = 0,6)."),
          parts: [
            { unit: "km", text: L3("Teknenin yer değiştirmesinin büyüklüğü kaç km'dir?", "What is the magnitude of the boat's displacement, in km?", "Wie groß ist der Betrag der Verschiebung des Boots, in km?"),
              solution: L3("1. adım: doğu +x, kuzey +y. 1. yol: ({d1}; 0); 2. yol: ({d2}·0,6; {d2}·0,8) = ({=0.6*d2:1}; {=0.8*d2:1}). Toplam: ({=d1+0.6*d2:1}; {=0.8*d2:1}) km. |Δr⃗| = {A1:1} km", "Step 1: east +x, north +y. Leg 1: ({d1}; 0); leg 2: ({d2}·0.6; {d2}·0.8) = ({=0.6*d2:1}; {=0.8*d2:1}). Sum: ({=d1+0.6*d2:1}; {=0.8*d2:1}) km. |Δr⃗| = {A1:1} km", "1. Schritt: Osten +x, Norden +y. Teil 1: ({d1}; 0); Teil 2: ({d2}·0,6; {d2}·0,8) = ({=0.6*d2:1}; {=0.8*d2:1}). Summe: ({=d1+0.6*d2:1}; {=0.8*d2:1}) km. |Δr⃗| = {A1:1} km") },
            { unit: "km/h", text: L3("Teknenin ortalama sürati kaç km/h'tir?", "What is the boat's average speed, in km/h?", "Wie groß ist die mittlere Bahngeschwindigkeit des Boots, in km/h?"),
              solution: L3("2. adım: yol = {d1} + {d2} = {=d1+d2} km, süre = {=t1+t2:1} h. Ortalama sürat = {A2:2} km/h", "Step 2: path = {d1} + {d2} = {=d1+d2} km, time = {=t1+t2:1} h. Average speed = {A2:2} km/h", "2. Schritt: Weg = {d1} + {d2} = {=d1+d2} km, Zeit = {=t1+t2:1} h. Mittlere Bahngeschwindigkeit = {A2:2} km/h") },
            { unit: "km/h", text: L3("Teknenin ortalama hızının büyüklüğü kaç km/h'tir?", "What is the magnitude of the boat's average velocity, in km/h?", "Wie groß ist der Betrag der mittleren Geschwindigkeit des Boots, in km/h?"),
              solution: L3("3. adım: |v⃗ₒᵣₜ| = {A1:1} / {=t1+t2:1} = {A3:2} km/h", "Step 3: |v⃗ₐᵥ| = {A1:1} / {=t1+t2:1} = {A3:2} km/h", "3. Schritt: |v⃗ₘ| = {A1:1} / {=t1+t2:1} = {A3:2} km/h") },
            {}],
        },
        { // k2 robot süpürge: doğu, kuzey, batı
          vars: { a: { values: [3, 4, 5] }, b: { values: [2, 3, 4] }, c: { values: [1, 2] }, T: { values: [20, 25, 30] },
            A1: "sqrt((a - c)^2 + b^2)", A2: "100 * (a + b + c) / T", A3: "100 * sqrt((a - c)^2 + b^2) / T" },
          where: ["c < a"],
          figure: (v, f) => robotFig(f, v),
          text: L3("Bir robot süpürge, bir odada önce doğuya doğru {a} m, sonra kuzeye doğru {b} m, en son batıya doğru {c} m gidiyor. Dönüşlerdeki beklemeler dahil bu hareket toplam {T} s sürüyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A robot vacuum cleaner in a room first moves {a} m east, then {b} m north and finally {c} m west. Including the pauses at the turns, this motion takes {T} s in total. Answer the following questions.",
            "Ein Saugroboter fährt in einem Zimmer zuerst {a} m nach Osten, dann {b} m nach Norden und zuletzt {c} m nach Westen. Mit den Pausen an den Wendepunkten dauert die Bewegung insgesamt {T} s. Beantworte die folgenden Fragen."),
          parts: [
            { solution: L3("1. adım: doğu +x, kuzey +y. Δr⃗ = ({a} − {c}; {b}) = ({=a-c}; {b}) m. |Δr⃗| = √({=a-c}² + {b}²) = {A1:1} m", "Step 1: east +x, north +y. Δr⃗ = ({a} − {c}; {b}) = ({=a-c}; {b}) m. |Δr⃗| = √({=a-c}² + {b}²) = {A1:1} m", "1. Schritt: Osten +x, Norden +y. Δr⃗ = ({a} − {c}; {b}) = ({=a-c}; {b}) m. |Δr⃗| = √({=a-c}² + {b}²) = {A1:1} m") },
            { unit: "cm/s", decimals: 1, text: L3("Robotun ortalama sürati kaç cm/s'dir?", "What is the robot's average speed, in cm/s?", "Wie groß ist die mittlere Bahngeschwindigkeit des Roboters, in cm/s?"),
              solution: L3("2. adım: yol = {a} + {b} + {c} = {=a+b+c} m = {=100*(a+b+c)} cm. Ortalama sürat = {=100*(a+b+c)} / {T} = {A2:1} cm/s", "Step 2: path = {a} + {b} + {c} = {=a+b+c} m = {=100*(a+b+c)} cm. Average speed = {=100*(a+b+c)} / {T} = {A2:1} cm/s", "2. Schritt: Weg = {a} + {b} + {c} = {=a+b+c} m = {=100*(a+b+c)} cm. Mittlere Bahngeschwindigkeit = {=100*(a+b+c)} / {T} = {A2:1} cm/s") },
            { unit: "cm/s", decimals: 1, text: L3("Robotun ortalama hızının büyüklüğü kaç cm/s'dir?", "What is the magnitude of the robot's average velocity, in cm/s?", "Wie groß ist der Betrag der mittleren Geschwindigkeit des Roboters, in cm/s?"),
              solution: L3("3. adım: |v⃗ₒᵣₜ| = {=100*A1:0} cm / {T} s = {A3:1} cm/s", "Step 3: |v⃗ₐᵥ| = {=100*A1:0} cm / {T} s = {A3:1} cm/s", "3. Schritt: |v⃗ₘ| = {=100*A1:0} cm / {T} s = {A3:1} cm/s") },
            {}],
        },
        { // k3 dairesel pistte 3/4 tur
          vars: { r: { values: [30, 40, 50] }, t: { values: [45, 60, 72] },
            A1: "r * sqrt(2)", A2: "4.5 * r / t", A3: "r * sqrt(2) / t" },
          where: ["A2 <= 6", "A2 >= 2"],
          figure: (v, f) => pistFig(f, v),
          text: L3("Bir atlet, yarıçapı r = {r} m olan dairesel bir pistte başlangıç noktasından koşmaya başlıyor ve aynı yönde {t} s'de 3/4 tur atarak bitiş noktasına varıyor. Buna göre aşağıdaki soruları cevaplayınız (π = 3).",
            "An athlete starts running from the starting point on a circular track of radius r = {r} m and, moving in one direction, reaches the finish after 3/4 of a lap in {t} s. Answer the following questions (π = 3).",
            "Ein Läufer startet auf einer kreisförmigen Bahn mit dem Radius r = {r} m am Startpunkt und erreicht in einer Richtung nach einer Dreiviertelrunde in {t} s das Ziel. Beantworte die folgenden Fragen (π = 3)."),
          parts: [
            { partial: [{ points: 1, text: L3("Başlangıç ve bitişi birleştiren yarıçapların dik olduğunu görür.", "Sees that the radii to the start and the finish are perpendicular.", "Erkennt, dass die Radien zu Start und Ziel senkrecht stehen.") }],
              solution: L3("1. adım: 3/4 turda merkezden başlangıca ve bitişe çizilen yarıçaplar dik açı yapar. |Δr⃗| = √(r² + r²) = r·√2 = {A1:1} m", "Step 1: after 3/4 of a lap the radii to the start and the finish are perpendicular. |Δr⃗| = √(r² + r²) = r·√2 = {A1:1} m", "1. Schritt: Nach einer Dreiviertelrunde stehen die Radien zu Start und Ziel senkrecht. |Δr⃗| = √(r² + r²) = r·√2 = {A1:1} m") },
            { partial: [{ points: 1, text: L3("Yolu 3/4·2πr ile bulur.", "Finds the path with 3/4·2πr.", "Bestimmt den Weg mit 3/4·2πr.") }],
              solution: L3("2. adım: yol = (3/4)·2πr = (3/4)·2·3·{r} = {=4.5*r} m. Ortalama sürat = {=4.5*r} / {t} = {A2:2} m/s", "Step 2: path = (3/4)·2πr = (3/4)·2·3·{r} = {=4.5*r} m. Average speed = {=4.5*r} / {t} = {A2:2} m/s", "2. Schritt: Weg = (3/4)·2πr = (3/4)·2·3·{r} = {=4.5*r} m. Mittlere Bahngeschwindigkeit = {=4.5*r} / {t} = {A2:2} m/s") },
            { solution: L3("3. adım: |v⃗ₒᵣₜ| = {A1:1} / {t} = {A3:2} m/s", "Step 3: |v⃗ₐᵥ| = {A1:1} / {t} = {A3:2} m/s", "3. Schritt: |v⃗ₘ| = {A1:1} / {t} = {A3:2} m/s") },
            {}],
        },
        { // k4 dron: yükselir, yatay uçar, bir binanın çatısına iner
          vars: { h1: { values: [30, 40, 50] }, d: { values: [80, 90, 120] }, h2: { values: [10, 20] }, T: { values: [30, 40, 50] },
            A1: "sqrt(d^2 + (h1 - h2)^2)", A2: "(h1 + d + h2) / T", A3: "sqrt(d^2 + (h1 - h2)^2) / T" },
          figure: (v, f) => dronFig(f, v),
          text: L3("Yerden kalkan bir dron önce düşey olarak {h1} m yükseliyor, sonra yatay olarak {d} m uçuyor ve en son düşey olarak {h2} m alçalarak bir binanın çatısına iniyor. Bu yolculuk toplam {T} s sürüyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A drone takes off from the ground, rises vertically by {h1} m, flies {d} m horizontally and finally descends vertically by {h2} m to land on the roof of a building. The trip takes {T} s in total. Answer the following questions.",
            "Eine Drohne startet vom Boden, steigt senkrecht {h1} m, fliegt {d} m waagerecht und sinkt zuletzt senkrecht {h2} m, um auf dem Dach eines Gebäudes zu landen. Der Flug dauert insgesamt {T} s. Beantworte die folgenden Fragen."),
          parts: [
            { solution: L3("1. adım: yatay +x, yukarı +y. Δr⃗ = ({d}; {h1} − {h2}) = ({d}; {=h1-h2}) m. |Δr⃗| = {A1:1} m", "Step 1: horizontal +x, up +y. Δr⃗ = ({d}; {h1} − {h2}) = ({d}; {=h1-h2}) m. |Δr⃗| = {A1:1} m", "1. Schritt: waagerecht +x, nach oben +y. Δr⃗ = ({d}; {h1} − {h2}) = ({d}; {=h1-h2}) m. |Δr⃗| = {A1:1} m") },
            { solution: L3("2. adım: yol = {h1} + {d} + {h2} = {=h1+d+h2} m. Ortalama sürat = {=h1+d+h2} / {T} = {A2:2} m/s", "Step 2: path = {h1} + {d} + {h2} = {=h1+d+h2} m. Average speed = {=h1+d+h2} / {T} = {A2:2} m/s", "2. Schritt: Weg = {h1} + {d} + {h2} = {=h1+d+h2} m. Mittlere Bahngeschwindigkeit = {=h1+d+h2} / {T} = {A2:2} m/s") },
            { solution: L3("3. adım: |v⃗ₒᵣₜ| = {A1:1} / {T} = {A3:2} m/s", "Step 3: |v⃗ₐᵥ| = {A1:1} / {T} = {A3:2} m/s", "3. Schritt: |v⃗ₘ| = {A1:1} / {T} = {A3:2} m/s") },
            {}],
        },
        { // k5 ters: yürüyüşçünün ikinci adımı
          vars: { d1: { values: [3, 4, 6, 8] }, D: { values: [5, 10] }, T: { values: [2, 3, 4] },
            A1: "sqrt(D^2 - d1^2)", A2: "(d1 + sqrt(D^2 - d1^2)) / T", A3: "D / T" },
          where: ["D > d1", "abs(A1 - round(A1)) < 0.001"],
          figure: (v, f) => yuruyusFig(f, v),
          text: L3("Bir yürüyüşçü O noktasından kuzeye doğru {d1} km yürüyor, sonra doğuya dönüp bir süre daha yürüyerek P noktasına varıyor. Telefonundaki konum uygulaması O ile P arasındaki düz uzaklığı {D} km gösteriyor. Yürüyüş toplam {T} saat sürüyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A hiker walks {d1} km north from point O, then turns east and walks a while longer to reach point P. The location app on the phone shows that the straight-line distance from O to P is {D} km. The hike takes {T} h in total. Answer the following questions.",
            "Eine Wanderin geht vom Punkt O {d1} km nach Norden, biegt dann nach Osten ab und geht weiter bis zum Punkt P. Die Standort-App zeigt für O und P einen geradlinigen Abstand von {D} km. Die Wanderung dauert insgesamt {T} h. Beantworte die folgenden Fragen."),
          parts: [
            { unit: "km", decimals: 0, text: L3("Doğuya doğru kaç km yürümüştür?", "How many km were walked east?", "Wie viele km wurden nach Osten gegangen?"),
              partial: [{ points: 1, text: L3("İki adımın dik olduğunu ve |OP|'nin hipotenüs olduğunu kullanır.", "Uses that the two legs are perpendicular and |OP| is the hypotenuse.", "Nutzt, dass beide Teile senkrecht sind und |OP| die Hypotenuse ist.") }],
              solution: L3("1. adım: |OP|² = {d1}² + x² → x = √({D}² − {d1}²) = {A1:0} km", "Step 1: |OP|² = {d1}² + x² → x = √({D}² − {d1}²) = {A1:0} km", "1. Schritt: |OP|² = {d1}² + x² → x = √({D}² − {d1}²) = {A1:0} km") },
            { unit: "km/h", text: L3("Yürüyüşün ortalama sürati kaç km/h'tir?", "What is the average speed of the hike, in km/h?", "Wie groß ist die mittlere Bahngeschwindigkeit der Wanderung, in km/h?"),
              solution: L3("2. adım: yol = {d1} + {A1:0} = {=d1+A1} km. Ortalama sürat = {=d1+A1} / {T} = {A2:2} km/h", "Step 2: path = {d1} + {A1:0} = {=d1+A1} km. Average speed = {=d1+A1} / {T} = {A2:2} km/h", "2. Schritt: Weg = {d1} + {A1:0} = {=d1+A1} km. Mittlere Bahngeschwindigkeit = {=d1+A1} / {T} = {A2:2} km/h") },
            { unit: "km/h", text: L3("Ortalama hızın büyüklüğü kaç km/h'tir?", "What is the magnitude of the average velocity, in km/h?", "Wie groß ist der Betrag der mittleren Geschwindigkeit, in km/h?"),
              solution: L3("3. adım: yer değiştirme |OP| = {D} km. |v⃗ₒᵣₜ| = {D} / {T} = {A3:2} km/h", "Step 3: the displacement is |OP| = {D} km. |v⃗ₐᵥ| = {D} / {T} = {A3:2} km/h", "3. Schritt: Die Verschiebung ist |OP| = {D} km. |v⃗ₘ| = {D} / {T} = {A3:2} km/h") },
            {}],
        },
      ],
    });
  }
  // << yazili-vektor-cok-adimli-yer-degistirme
})();
