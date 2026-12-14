// FİZİK · vektörler — ht3 açık uçlu kalıpları (issue #167, 2026-12-14).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır,
// tools/dogruluk.js bağımsız çözümlerle (tools/solvers-ht3.js) yeniden hesaplar.
//   9. sınıf: ruzgar (hava/akıntı hızı vektörü + rüzgâr: yere göre hız ve rota düzeltmesi, bileşenlerle),
//             denge (üç kuvvet dengede: kareli zeminde iki kuvvet verilir, üçüncüsü bulunur)
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const U = (b) => L3(b, b, b);
  const isInt = (x) => `abs((${x}) - round(${x})) < 0.000001`;

  // ======================= 9 · vektor · ruzgar =======================
  // rota yönü φ (° , 0 = doğu, 90 = kuzey = yukarı); rüzgâr = sa·cosθ·rota + sp·sinθ·sol (sol = rotanın solu)
  function ruzgarFig(f, o) {
    const s = f.svg(340, 170), O = [150, 92], ph = (o.rot * Math.PI) / 180, dir = [Math.cos(ph), -Math.sin(ph)], sol = [-Math.sin(ph), -Math.cos(ph)];
    const L = o.rot % 180 === 0 ? 92 : 56, Lw = L * o.w / o.v;
    const wv = [o.sa * o.cs * dir[0] + o.sp * o.sn * sol[0], o.sa * o.cs * dir[1] + o.sp * o.sn * sol[1]];
    const T = [O[0] + L * dir[0], O[1] + L * dir[1]], W = [O[0] + Lw * wv[0], O[1] + Lw * wv[1]];
    const yan = -o.sp; // "rota" yazısı rüzgârın karşı yanında
    const dik = dir[0] === 0, mid = [(O[0] + T[0]) / 2 + yan * sol[0] * (dik ? 13 : 12), (O[1] + T[1]) / 2 + yan * sol[1] * 12];
    s.add(f.arrow(O[0], O[1], T[0], T[1], "acc"), f.arrow(O[0], O[1], W[0], W[1], "ln"), f.dot(O[0], O[1], 3.5),
      f.text(T[0] + 10 * dir[0] + (dir[0] ? 0 : 8), T[1] + 10 * dir[1], "v", { halo: true }), f.text(W[0] + 10 * wv[0], W[1] + 10 * wv[1], "w", { halo: true }),
      f.text(mid[0], mid[1], FC(f, "rota", "course", "Kurs"), { cls: "mut", halo: true, a: dik ? (yan > 0 ? "start" : "end") : "middle" }),
      f.text(8, 12, FC(f, ...o.ad), { a: "start", halo: true }),
      f.text(8, 30, "v = " + f.$("v") + " km/h", { a: "start" }), f.text(8, 48, "w = " + f.$("w") + " km/h", { a: "start" }),
      // pusula
      f.arrow(300, 48, 300, 18, "ln", 7), f.text(300, 10, FC(f, "K", "N", "N"), { cls: "mut" }),
      f.arrow(300, 48, 328, 48, "ln", 7), f.text(331, 48, FC(f, "D", "E", "O"), { cls: "mut", a: "start" }));
    return s;
  }
  const rzVars = (cs, sn, sa, sp, v, w) => ({
    v: { values: v }, w: { values: w }, cs, sn, sa, sp, al: "sa * w * cs", pe: "w * sn",
    g1: "sqrt((v + al)^2 + pe^2)", g2: "sqrt(v^2 - pe^2) + al",
  });
  const rzWhere = ["pe < 0.7 * v", "g2 > 0.3 * v", "w <= 0.7 * v"];
  const TRG = L3("(sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)", "(sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8)", "(sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)");
  {
    QB.add({
      id: "yazili-vektor-ruzgar-yere-gore-hiz-rota", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "ht3-ruzgar", type: "yazili", outcome: "FİZ.9.2.4",
      parts: [
        { kind: "number", points: 2, unit: U("km/h"), answer: "al", decimals: 1,
          partial: [{ points: 1, text: L3("Rüzgâr hızını rota doğrultusuna ve rotaya dik doğrultuya ayırır.", "Resolves the wind velocity along the course and perpendicular to it.", "Zerlegt die Windgeschwindigkeit längs und quer zum Kurs.") }],
          text: L3("Rüzgâr (akıntı) hızının rota doğrultusundaki bileşeni kaç km/h'dir? (Rota yönünü pozitif alınız; rüzgâr rotayı arkadan itiyorsa pozitif, karşıdan engelliyorsa negatif çıkar.)", "What is the component of the wind (current) velocity along the course, in km/h? (Take the course direction as positive: positive for a tailwind, negative for a headwind.)", "Wie groß ist die Komponente der Wind- (Strömungs-)geschwindigkeit längs des Kurses, in km/h? (Kursrichtung positiv: positiv bei Rückenwind, negativ bei Gegenwind.)"),
          solution: L3("Bileşen, rüzgâr hızı çarpı rota ile arasındaki açının kosinüsüdür: w<sub>∥</sub> = {w} · {cs} = {=w*cs:1} km/h; rüzgâr rotayı arkadan itiyorsa +, karşıdan engelliyorsa − işaret alınır: w<sub>∥</sub> = {al:1} km/h. Dik bileşen w<sub>⊥</sub> = {w} · {sn} = {pe:1} km/h.", "The component is the wind speed times the cosine of its angle to the course: w<sub>∥</sub> = {w} · {cs} = {=w*cs:1} km/h; take + for a tailwind and − for a headwind: w<sub>∥</sub> = {al:1} km/h. The perpendicular component is w<sub>⊥</sub> = {w} · {sn} = {pe:1} km/h.", "Die Komponente ist die Windgeschwindigkeit mal Kosinus des Winkels zum Kurs: w<sub>∥</sub> = {w} · {cs} = {=w*cs:1} km/h; + bei Rückenwind, − bei Gegenwind: w<sub>∥</sub> = {al:1} km/h. Die Querkomponente ist w<sub>⊥</sub> = {w} · {sn} = {pe:1} km/h.") },
        { kind: "number", points: 3, unit: U("km/h"), answer: "g1", decimals: 1,
          partial: [{ points: 1, text: L3("Rota doğrultusundaki toplam hızı v + w<sub>∥</sub> olarak bulur.", "Finds the total velocity along the course as v + w<sub>∥</sub>.", "Bestimmt die Gesamtgeschwindigkeit längs des Kurses als v + w<sub>∥</sub>.") }, { points: 1, text: L3("Bileşkeyi Pisagor ile hesaplar.", "Calculates the resultant with Pythagoras.", "Berechnet die Resultierende mit Pythagoras.") }],
          text: L3("Burnu tam rota doğrultusuna çevrilmiş (hızı rota doğrultusunda v olan) araç düzeltme yapmazsa, yere göre hızının büyüklüğü kaç km/h olur?", "If the vehicle's heading points exactly along the course (its velocity relative to the air or water is v along the course) and it makes no correction, what is the magnitude of its velocity relative to the ground, in km/h?", "Zeigt der Bug des Fahrzeugs genau in Kursrichtung (seine Geschwindigkeit gegenüber Luft oder Wasser ist v längs des Kurses) und wird nicht korrigiert, wie groß ist der Betrag seiner Geschwindigkeit über Grund, in km/h?"),
          solution: L3("Rota doğrultusunda: v + w<sub>∥</sub> = {v} + ({al:1}) = {=v+al:1} km/h; dik doğrultuda: w<sub>⊥</sub> = {pe:1} km/h. Bileşke: √(({=v+al:1})² + ({pe:1})²) = {g1:1} km/h. Hızın bir kısmı da rotaya dik olduğundan araç rotadan sürüklenir.", "Along the course: v + w<sub>∥</sub> = {v} + ({al:1}) = {=v+al:1} km/h; perpendicular: w<sub>⊥</sub> = {pe:1} km/h. Resultant: √(({=v+al:1})² + ({pe:1})²) = {g1:1} km/h. Part of the velocity is perpendicular to the course, so the vehicle drifts off course.", "Längs des Kurses: v + w<sub>∥</sub> = {v} + ({al:1}) = {=v+al:1} km/h; quer dazu: w<sub>⊥</sub> = {pe:1} km/h. Resultierende: √(({=v+al:1})² + ({pe:1})²) = {g1:1} km/h. Ein Teil der Geschwindigkeit liegt quer zum Kurs, das Fahrzeug wird abgetrieben.") },
        { kind: "number", points: 3, unit: U("km/h"), answer: "g2", decimals: 1,
          partial: [{ points: 1, text: L3("Rotada kalmak için aracın hızının rotaya dik bileşeninin w<sub>⊥</sub>'ye eşit ve zıt olması gerektiğini belirtir.", "States that the vehicle's velocity component perpendicular to the course must equal w<sub>⊥</sub> and be opposite.", "Stellt fest, dass die Querkomponente der Fahrzeuggeschwindigkeit gleich w<sub>⊥</sub> und entgegengesetzt sein muss.") }, { points: 1, text: L3("Rota doğrultusundaki bileşeni √(v² − w<sub>⊥</sub>²) olarak bulur.", "Finds the component along the course as √(v² − w<sub>⊥</sub>²).", "Findet die Komponente längs des Kurses als √(v² − w<sub>⊥</sub>²).") }],
          text: L3("Araç, burnunu rüzgâra (akıntıya) doğru çevirerek tam rota üzerinde kalacak biçimde gidiyor; havaya (suya) göre hızının büyüklüğü hâlâ v'dir. Yere göre hızı rota doğrultusunda kaç km/h olur?", "The vehicle turns its heading into the wind (current) so that it stays exactly on the course; its speed relative to the air (water) is still v. What is its velocity relative to the ground along the course, in km/h?", "Das Fahrzeug dreht seinen Bug in den Wind (die Strömung), sodass es genau auf dem Kurs bleibt; sein Betrag gegenüber Luft (Wasser) ist weiterhin v. Wie groß ist seine Geschwindigkeit über Grund längs des Kurses, in km/h?"),
          solution: L3("Rotada kalmak için dik bileşen w<sub>⊥</sub> = {pe:1} km/h'i yok etmelidir; hızın büyüklüğü v = {v} km/h olduğundan rota doğrultusundaki payı √(v² − w<sub>⊥</sub>²) = √({v}² − {pe:1}²) = {=sqrt(v^2-pe^2):1} km/h. Rüzgârın rota bileşeni eklenir: {=sqrt(v^2-pe^2):1} + ({al:1}) = {g2:1} km/h.", "To stay on course the perpendicular component must cancel w<sub>⊥</sub> = {pe:1} km/h; as the speed is v = {v} km/h, its share along the course is √(v² − w<sub>⊥</sub>²) = √({v}² − {pe:1}²) = {=sqrt(v^2-pe^2):1} km/h. Add the wind's component along the course: {=sqrt(v^2-pe^2):1} + ({al:1}) = {g2:1} km/h.", "Um auf Kurs zu bleiben, muss die Querkomponente w<sub>⊥</sub> = {pe:1} km/h aufheben; bei v = {v} km/h bleibt längs des Kurses √(v² − w<sub>⊥</sub>²) = √({v}² − {pe:1}²) = {=sqrt(v^2-pe^2):1} km/h. Dazu kommt die Windkomponente längs des Kurses: {=sqrt(v^2-pe^2):1} + ({al:1}) = {g2:1} km/h.") },
        { kind: "text", points: 2,
          text: L3("Pilot ya da kaptan, yan rüzgârda (akıntıda) burnunu neden doğrudan hedefe doğru tutmaz? İki durumdaki (düzeltmeli ve düzeltmesiz) yere göre hızları karşılaştırarak açıklayınız.", "Why does a pilot or skipper not simply point the bow straight at the destination in a crosswind (cross current)? Explain by comparing the ground velocities with and without correction.", "Warum hält ein Pilot oder Kapitän bei Seitenwind (Querströmung) den Bug nicht einfach direkt aufs Ziel? Erklären Sie durch Vergleich der Geschwindigkeiten über Grund mit und ohne Korrektur."),
          model: L3("Hava (su) hareketliyse aracın yere göre hızı, havaya göre hızı ile rüzgâr hızının vektörel toplamıdır. Burun doğrudan hedefe tutulursa rüzgârın dik bileşeni aracı rotadan yan tarafa sürükler. Rotada kalmak için hızın dik bileşeninin rüzgârın dik bileşenini yok etmesi gerekir; bu da burnun rüzgâra doğru çevrilmesiyle sağlanır. Bu durumda hızın bir kısmı yana harcandığı için rota doğrultusundaki hız, düzeltmesiz durumdaki bileşkeden farklı (genellikle küçük) çıkar.", "When the air (water) moves, the ground velocity is the vector sum of the velocity relative to the air and the wind velocity. If the bow points straight at the target, the wind's perpendicular component drifts the vehicle sideways off course. To stay on course, the vehicle's perpendicular velocity component must cancel the wind's; this is done by turning the heading into the wind. Part of the speed is then spent sideways, so the velocity along the course differs (usually smaller) from the uncorrected resultant.", "Bewegt sich die Luft (das Wasser), ist die Geschwindigkeit über Grund die Vektorsumme aus Geschwindigkeit gegenüber der Luft und Windgeschwindigkeit. Zeigt der Bug direkt aufs Ziel, treibt die Querkomponente des Winds das Fahrzeug seitlich vom Kurs ab. Um auf Kurs zu bleiben, muss die Querkomponente der Fahrzeuggeschwindigkeit die des Winds aufheben; das gelingt durch Eindrehen des Bugs in den Wind. Ein Teil der Geschwindigkeit geht dann seitlich verloren, die Geschwindigkeit längs des Kurses weicht also (meist nach unten) von der unkorrigierten Resultierenden ab."),
          rubric: [
            { points: 1, text: L3("Yere göre hızın iki hızın vektörel toplamı olduğunu belirtir.", "States that the ground velocity is the vector sum of the two velocities.", "Gibt an, dass die Geschwindigkeit über Grund die Vektorsumme beider Geschwindigkeiten ist.") },
            { points: 1, text: L3("Düzeltme yapılmazsa dik bileşenin aracı rotadan sürüklediğini, burnun rüzgâra çevrilerek bunun dengelendiğini yazar.", "Writes that without correction the perpendicular component drifts the vehicle and that turning into the wind compensates it.", "Schreibt, dass ohne Korrektur die Querkomponente abtreibt und Eindrehen in den Wind sie ausgleicht.") },
          ] },
      ],
      scenarios: [
        { // k1 yolcu uçağı, rota doğu, arkadan + sağdan (güneydoğuya)
          vars: rzVars(0.6, 0.8, 1, -1, [200, 240, 300, 360], [50, 75, 100, 125]), where: rzWhere,
          figure: (v, f) => ruzgarFig(f, { rot: 0, sa: 1, sp: -1, cs: 0.6, sn: 0.8, v: v.v, w: v.w, ad: ["uçak", "aircraft", "Flugzeug"] }),
          text: X((w) => w("Doğuya giden bir yolcu uçağının havaya göre hızı v'dir. O sırada güneydoğuya doğru bir rüzgâr esmektedir; rüzgârın doğrultusu ile uçuş rotası arasındaki dar açı 53°'dir. {trg}",
            "A passenger aircraft flying east has an airspeed of v. At that moment a wind blows towards the south-east; the acute angle between the wind direction and the flight course is 53°. {trg}",
            "Ein nach Osten fliegendes Passagierflugzeug hat eine Fluggeschwindigkeit von v. Gerade weht ein Wind nach Südosten; der spitze Winkel zwischen Windrichtung und Flugkurs beträgt 53°. {trg}").replace("{trg}", w(TRG.tr, TRG.en, TRG.de))),
        },
        { // k2 göçmen leylek, rota kuzey, karşıdan + soldan (güneybatıya)
          vars: rzVars(0.8, 0.6, -1, 1, [40, 50, 60, 80], [15, 20, 25, 30]), where: rzWhere,
          figure: (v, f) => ruzgarFig(f, { rot: 90, sa: -1, sp: 1, cs: 0.8, sn: 0.6, v: v.v, w: v.w, ad: ["leylek", "stork", "Storch"] }),
          text: X((w) => w("Bir leylek sürüsü göç sırasında tam kuzey yönünde uçmak istiyor (rota); kuşların havaya göre uçuş hızı v'dir. Güneybatıya doğru esen rüzgârla rota arasında 37°'lik dar açı vardır. {trg}",
            "A flock of storks wants to fly due north on migration (the course); the birds' airspeed is v. A wind blowing towards the south-west makes an acute angle of 37° with the course. {trg}",
            "Ein Storchenschwarm will auf dem Zug genau nach Norden fliegen (Kurs); die Fluggeschwindigkeit der Vögel gegenüber der Luft ist v. Ein nach Südwesten wehender Wind bildet mit dem Kurs einen spitzen Winkel von 37°. {trg}").replace("{trg}", w(TRG.tr, TRG.en, TRG.de))),
        },
        { // k3 helikopter, rota batı, arkadan + soldan (güneybatıya)
          vars: rzVars(0.8, 0.6, 1, 1, [120, 150, 180, 200], [40, 50, 60, 80]), where: rzWhere,
          figure: (v, f) => ruzgarFig(f, { rot: 180, sa: 1, sp: 1, cs: 0.8, sn: 0.6, v: v.v, w: v.w, ad: ["helikopter", "helicopter", "Hubschrauber"] }),
          text: X((w) => w("Rüzgârlı bir günde bir kurtarma helikopteri batıdaki bir kazazedeye ulaşmak için batıya doğru rota tutturuyor. Havaya göre hızı v'dir; güneybatıya esen rüzgâr rota ile 37°'lik dar açı yapar. {trg}",
            "On a windy day a rescue helicopter sets a westward course to reach a casualty in the west. Its airspeed is v; the wind blowing towards the south-west makes an acute angle of 37° with the course. {trg}",
            "An einem windigen Tag setzt ein Rettungshubschrauber Kurs nach Westen, um einen Verunglückten im Westen zu erreichen. Seine Fluggeschwindigkeit ist v; der nach Südwesten wehende Wind bildet mit dem Kurs einen spitzen Winkel von 37°. {trg}").replace("{trg}", w(TRG.tr, TRG.en, TRG.de))),
        },
        { // k4 motorbot, rota güney, akıntı kuzeybatıya (karşıdan + sağdan)
          vars: rzVars(0.6, 0.8, -1, -1, [25, 30, 40], [10, 15, 20]), where: rzWhere,
          figure: (v, f) => ruzgarFig(f, { rot: 270, sa: -1, sp: -1, cs: 0.6, sn: 0.8, v: v.v, w: v.w, ad: ["motorbot", "motorboat", "Motorboot"] }),
          text: X((w) => w("Bir motorbot kıyıdan güneye doğru sabit bir rotada gitmek istiyor; suya göre hızı v'dir. Bölgedeki akıntı kuzeybatıya doğru akar, akıntının doğrultusu ile rota arasındaki dar açı 53°'dir (akıntının hızı w). {trg}",
            "A motorboat wants to travel on a steady southward course from the shore; its speed relative to the water is v. The local current flows towards the north-west, and the acute angle between the current and the course is 53° (current speed w). {trg}",
            "Ein Motorboot will vom Ufer aus auf festem Kurs nach Süden fahren; seine Geschwindigkeit gegenüber dem Wasser ist v. Die Strömung fließt nach Nordwesten, der spitze Winkel zwischen Strömung und Kurs beträgt 53° (Strömungsgeschwindigkeit w). {trg}").replace("{trg}", w(TRG.tr, TRG.en, TRG.de))),
        },
        { // k5 İHA, rota doğu, karşıdan + soldan (kuzeybatıya)
          vars: rzVars(0.8, 0.6, -1, 1, [54, 72, 90, 108], [15, 20, 25, 30]), where: rzWhere,
          figure: (v, f) => ruzgarFig(f, { rot: 0, sa: -1, sp: 1, cs: 0.8, sn: 0.6, v: v.v, w: v.w, ad: ["İHA", "UAV", "UAV"] }),
          text: X((w) => w("Doğudaki bir köye kargo taşıyan İHA, rotasını doğu yönünde belirlemiştir ve havaya göre hızı v'dir. Kuzeybatıya doğru esen rüzgâr, rotayla 37°'lik dar açı yapar. {trg}",
            "A cargo UAV delivering to a village in the east has set an eastward course and an airspeed of v. A wind blowing towards the north-west makes an acute angle of 37° with the course. {trg}",
            "Eine Fracht-Drohne, die ein Dorf im Osten beliefert, hat Kurs Ost und eine Fluggeschwindigkeit von v. Ein nach Nordwesten wehender Wind bildet mit dem Kurs einen spitzen Winkel von 37°. {trg}").replace("{trg}", w(TRG.tr, TRG.en, TRG.de))),
        },
      ],
    });
  }
  // ======================= 9 · vektor · denge =======================
  // kareli zeminde ortak başlangıç düğümünden iki kuvvet çizilir; üçüncü kuvvet (cevap) çizilmez
  function dengeFig(f, o) {
    const s = f.svg(340, 192), c = 20, i0 = o.i0, j0 = o.j0, nx = 30 + i0 * c, ny = 22 + j0 * c;
    const sim = { kazik: () => f.poly([[nx - 7, ny + 9], [nx + 7, ny + 9], [nx, ny - 8]], "obj"), balon: () => f.circle(nx, ny, 9, "obj") + f.line(nx, ny + 9, nx, ny + 15, "thin"),
      blok: () => f.rect(nx - 8, ny - 8, 16, 16, "obj"), samandira: () => f.circle(nx, ny, 9, "obj") + f.circle(nx, ny, 4, "ghost"), dugum: () => "" };
    s.add(f.vektorIzgara({ x: 30, y: 22, cols: 14, rows: 8, c, eksen: true, olcek: FC(f, "1 kare = ", "1 square = ", "1 Kästchen = ") + o.u + " N",
      vektorler: [["F₁", i0, j0, o.ax, o.ay], ["F₂", i0, j0, o.bx, o.by]] }));
    s.add(f.text(30, 9, FC(f, ...o.ad) + " — " + FC(f, ...o.dn), { a: "start" }), sim[o.sim](), f.dot(nx, ny, 3.5));
    return s;
  }
  const dgVars = (u) => ({
    q: { min: 1, max: 8 }, sx: "pick(q, 3, 4, -3, -4, 3, 4, -3, -4)", sy: "pick(q, 4, 3, 4, 3, -4, -3, -4, -3)",
    ax: { values: [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5] }, ay: { values: [-3, -2, -1, 1, 2, 3] }, u: { values: u },
    bx: "sx - ax", by: "sy - ay", f3x: "-u * sx", f3y: "-u * sy", f3: "u * sqrt(sx^2 + sy^2)",
  });
  const dgWhere = ["abs(bx) <= 5", "abs(by) <= 3", "bx != 0", "by != 0", "ax != bx or ay != by"];
  {
    QB.add({
      id: "yazili-vektor-uc-kuvvet-denge-eksik-kuvvet", subject: "fizik", topic: "vektor", grade: 9, level: 2,
      aile: "ht3-denge", type: "yazili", outcome: "FİZ.9.2.4",
      parts: [
        { kind: "number", points: 2, unit: U("N"), answer: "f3x", decimals: 0,
          partial: [{ points: 1, text: L3("F₁ ve F₂'nin x bileşenlerini kare sayısı olarak okur ve toplar.", "Reads the x components of F₁ and F₂ in squares and adds them.", "Liest die x-Komponenten von F₁ und F₂ in Kästchen ab und addiert sie.") }],
          text: L3("Cisim dengede olduğuna göre F₃ kuvvetinin x bileşeni kaç N'dur? (Sağ yönü pozitif alınız.)", "Since the body is in equilibrium, what is the x component of the force F₃, in N? (Take rightwards as positive.)", "Da der Körper im Gleichgewicht ist, wie groß ist die x-Komponente der Kraft F₃ in N? (Rechts positiv.)"),
          solution: L3("Dengede toplam kuvvetin x bileşeni sıfırdır. F₁ₓ + F₂ₓ = {ax} + ({bx}) = {=ax+bx} kare = {=u*(ax+bx)} N. Bu yüzden F₃ₓ = −({=u*(ax+bx)}) = {f3x} N.", "In equilibrium the x component of the total force is zero. F₁ₓ + F₂ₓ = {ax} + ({bx}) = {=ax+bx} squares = {=u*(ax+bx)} N. Hence F₃ₓ = −({=u*(ax+bx)}) = {f3x} N.", "Im Gleichgewicht ist die x-Komponente der Gesamtkraft null. F₁ₓ + F₂ₓ = {ax} + ({bx}) = {=ax+bx} Kästchen = {=u*(ax+bx)} N. Also F₃ₓ = −({=u*(ax+bx)}) = {f3x} N.") },
        { kind: "number", points: 2, unit: U("N"), answer: "f3y", decimals: 0,
          partial: [{ points: 1, text: L3("F₁ ve F₂'nin y bileşenlerini toplar.", "Adds the y components of F₁ and F₂.", "Addiert die y-Komponenten von F₁ und F₂.") }],
          text: L3("F₃ kuvvetinin y bileşeni kaç N'dur? (Yukarı yönü pozitif alınız.)", "What is the y component of the force F₃, in N? (Take upwards as positive.)", "Wie groß ist die y-Komponente der Kraft F₃ in N? (Oben positiv.)"),
          solution: L3("F₁ᵧ + F₂ᵧ = {ay} + ({by}) = {=ay+by} kare = {=u*(ay+by)} N; dengede F₃ᵧ = −({=u*(ay+by)}) = {f3y} N.", "F₁ᵧ + F₂ᵧ = {ay} + ({by}) = {=ay+by} squares = {=u*(ay+by)} N; in equilibrium F₃ᵧ = −({=u*(ay+by)}) = {f3y} N.", "F₁ᵧ + F₂ᵧ = {ay} + ({by}) = {=ay+by} Kästchen = {=u*(ay+by)} N; im Gleichgewicht F₃ᵧ = −({=u*(ay+by)}) = {f3y} N.") },
        { kind: "number", points: 2, unit: U("N"), answer: "f3", decimals: 0,
          partial: [{ points: 1, text: L3("Büyüklüğü bileşenlerden √(F₃ₓ² + F₃ᵧ²) ile hesaplar.", "Calculates the magnitude from the components as √(F₃ₓ² + F₃ᵧ²).", "Berechnet den Betrag aus den Komponenten als √(F₃ₓ² + F₃ᵧ²).") }],
          text: L3("F₃ kuvvetinin büyüklüğü kaç N'dur?", "What is the magnitude of the force F₃, in N?", "Wie groß ist der Betrag der Kraft F₃ in N?"),
          solution: L3("F₃ = √(({f3x})² + ({f3y})²) = {f3} N.", "F₃ = √(({f3x})² + ({f3y})²) = {f3} N.", "F₃ = √(({f3x})² + ({f3y})²) = {f3} N.") },
        { kind: "text", points: 3,
          text: L3("Dengedeki üç kuvvet uç uca eklenirse nasıl bir şekil elde edilir? F₃'ün, F₁ ile F₂'nin bileşkesine göre büyüklüğünü ve yönünü bu şekle dayanarak açıklayınız.", "What shape is obtained when three forces in equilibrium are added tip to tail? Using this shape, explain the magnitude and direction of F₃ relative to the resultant of F₁ and F₂.", "Welche Figur entsteht, wenn drei Kräfte im Gleichgewicht aneinandergehängt werden? Erklären Sie mit dieser Figur Betrag und Richtung von F₃ im Verhältnis zur Resultierenden von F₁ und F₂."),
          model: L3("Dengedeki üç kuvvet uç uca eklenince kapalı bir üçgen oluşur; son kuvvetin ucu ilk kuvvetin başlangıcına döner, yani toplam kuvvet sıfırdır. Bu yüzden F₃, F₁ ile F₂'nin bileşkesine büyüklükçe eşit, yönce zıttır; bileşenleri bileşkenin bileşenlerinin işaretçe tersidir.", "Three forces in equilibrium added tip to tail form a closed triangle; the tip of the last force returns to the start of the first, so the total force is zero. Therefore F₃ has the same magnitude as the resultant of F₁ and F₂ but the opposite direction; its components are those of the resultant with reversed signs.", "Drei Kräfte im Gleichgewicht bilden aneinandergehängt ein geschlossenes Dreieck; die Spitze der letzten Kraft kehrt zum Anfang der ersten zurück, die Gesamtkraft ist also null. Daher hat F₃ denselben Betrag wie die Resultierende von F₁ und F₂, aber die entgegengesetzte Richtung; seine Komponenten sind die der Resultierenden mit umgekehrten Vorzeichen."),
          rubric: [
            { points: 1, text: L3("Kuvvet çokgeninin (üçgenin) kapandığını belirtir.", "States that the force polygon (triangle) closes.", "Gibt an, dass sich das Kräftepolygon (Dreieck) schließt.") },
            { points: 1, text: L3("Toplam kuvvetin sıfır olduğunu söyler.", "Says the total force is zero.", "Sagt, dass die Gesamtkraft null ist.") },
            { points: 1, text: L3("F₃'ün bileşkeye eşit büyüklükte ve zıt yönlü olduğunu yazar.", "Writes that F₃ has equal magnitude and opposite direction to the resultant.", "Schreibt, dass F₃ gleichen Betrag und entgegengesetzte Richtung zur Resultierenden hat.") },
          ] },
      ],
      scenarios: [
        { // k1 çadır kazığı (üstten)
          vars: dgVars([5, 10]), where: dgWhere,
          figure: (v, f) => dengeFig(f, { i0: 7, j0: 4, sim: "kazik", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, ad: ["çadır kazığı (üstten görünüş)", "tent peg (view from above)", "Zelthering (Draufsicht)"], dn: ["kazık", "peg", "Hering"] }),
          text: X((w) => w("Bir çadır kazığına iki ip bağlanmıştır; kazığa uygulanan F₁ ve F₂ kuvvetleri kareli zeminde gösterilmiştir. Kazığı yerinde tutan üçüncü bir ip daha vardır ve kazık dengededir. Bileşenleri okurken sağ ve yukarı yönleri pozitif alınız.",
            "Two ropes are tied to a tent peg; the forces F₁ and F₂ on the peg are drawn on the square grid. A third rope also holds the peg in place and the peg is in equilibrium. When reading components take right and up as positive.",
            "An einem Zeltheringen sind zwei Seile befestigt; die Kräfte F₁ und F₂ am Hering sind im Karogitter gezeichnet. Ein drittes Seil hält den Hering zusätzlich, und er ist im Gleichgewicht. Beim Ablesen der Komponenten gelten rechts und oben als positiv.")),
        },
        { // k2 balon (yandan)
          vars: dgVars([2, 5]), where: dgWhere,
          figure: (v, f) => dengeFig(f, { i0: 6, j0: 4, sim: "balon", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, ad: ["sıcak hava balonu (yandan görünüş)", "hot-air balloon (side view)", "Heißluftballon (Seitenansicht)"], dn: ["balon", "balloon", "Ballon"] }),
          text: X((w) => w("Yerde duran, hafif rüzgârda bekleyen bir sıcak hava balonunun gövdesine iki kuvvet uygulanıyor: F₁ ve F₂ (kareli zeminde yandan görünüş). Balon sabit kalmaktadır; geri kalan tek etki bir üçüncü kuvvet olan F₃'tür. Sağ ve yukarıyı pozitif alınız.",
            "Two forces act on the envelope of a hot-air balloon waiting in a light breeze: F₁ and F₂ (side view on the square grid). The balloon stays still; the only remaining effect is a third force F₃. Take right and up as positive.",
            "Auf die Hülle eines in leichtem Wind wartenden Heißluftballons wirken zwei Kräfte: F₁ und F₂ (Seitenansicht im Karogitter). Der Ballon bleibt in Ruhe; die einzige weitere Einwirkung ist eine dritte Kraft F₃. Rechts und oben gelten als positiv.")),
        },
        { // k3 buz üzerinde disk (üstten): iki oyuncu iter, kenar tutar
          vars: dgVars([10, 20]), where: dgWhere,
          figure: (v, f) => dengeFig(f, { i0: 8, j0: 3, sim: "blok", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, ad: ["buz pisti (üstten görünüş)", "ice rink (view from above)", "Eisbahn (Draufsicht)"], dn: ["blok", "block", "Block"] }),
          text: X((w) => w("Bir buz pistinde kayarak durmakta olan ağır bir blok, kenara yaslanmış üçüncü bir oyuncunun itmesiyle tam olarak dengede tutuluyor. Diğer iki oyuncunun uyguladığı F₁ ve F₂ kuvvetleri kareli zeminde (üstten görünüş) gösterilmiştir. Sağ ve yukarıyı pozitif alınız.",
            "A heavy block on an ice rink is held exactly in equilibrium by the push of a third player leaning on the boards. The forces F₁ and F₂ exerted by the other two players are drawn on the square grid (view from above). Take right and up as positive.",
            "Ein schwerer Block auf einer Eisbahn wird durch das Schieben eines dritten, an die Bande gelehnten Spielers genau im Gleichgewicht gehalten. Die Kräfte F₁ und F₂ der beiden anderen Spieler sind im Karogitter (Draufsicht) gezeichnet. Rechts und oben gelten als positiv.")),
        },
        { // k4 şamandıra, üç halat
          vars: dgVars([20, 50]), where: dgWhere,
          figure: (v, f) => dengeFig(f, { i0: 7, j0: 5, sim: "samandira", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, ad: ["liman (üstten görünüş)", "harbour (view from above)", "Hafen (Draufsicht)"], dn: ["şamandıra", "buoy", "Boje"] }),
          text: X((w) => w("Limanda bir şamandıra üç halatla sabit tutulmaktadır. Halatlardan ikisinin uyguladığı F₁ ve F₂ kuvvetleri kareli zeminde (üstten görünüş) gösterilmiştir; üçüncü halatın kuvveti F₃ bilinmemektedir. Şamandıra hareketsizdir. Sağ ve yukarıyı pozitif alınız.",
            "A buoy in a harbour is held fixed by three ropes. The forces F₁ and F₂ exerted by two of the ropes are drawn on the square grid (view from above); the force F₃ of the third rope is unknown. The buoy is at rest. Take right and up as positive.",
            "Eine Boje im Hafen wird von drei Tauen festgehalten. Die Kräfte F₁ und F₂ zweier Taue sind im Karogitter (Draufsicht) gezeichnet; die Kraft F₃ des dritten Taus ist unbekannt. Die Boje ruht. Rechts und oben gelten als positiv.")),
        },
        { // k5 yük düğümü (yandan)
          vars: dgVars([50, 100]), where: dgWhere,
          figure: (v, f) => dengeFig(f, { i0: 5, j0: 4, sim: "dugum", ax: v.ax, ay: v.ay, bx: v.bx, by: v.by, u: v.u, ad: ["inşaat vinci (yandan görünüş)", "construction crane (side view)", "Baukran (Seitenansicht)"], dn: ["düğüm", "knot", "Knoten"] }),
          text: X((w) => w("Bir inşaat vincinde düğüm noktasına bağlanan iki halatın uyguladığı F₁ ve F₂ kuvvetleri kareli zeminde (yandan görünüş) çizilmiştir. Düğüm noktası hareketsiz kaldığına göre üçüncü halatın düğüme uyguladığı kuvvet F₃ olmalıdır. Sağ ve yukarıyı pozitif alınız.",
            "On a construction crane, the forces F₁ and F₂ exerted by two cables tied to a knot are drawn on the square grid (side view). Since the knot stays at rest, the force the third cable exerts on it must be F₃. Take right and up as positive.",
            "An einem Baukran sind die Kräfte F₁ und F₂ zweier an einem Knoten befestigter Seile im Karogitter (Seitenansicht) gezeichnet. Da der Knoten in Ruhe bleibt, muss die Kraft des dritten Seils auf ihn F₃ sein. Rechts und oben gelten als positiv.")),
        },
      ],
    });
  }
})();
