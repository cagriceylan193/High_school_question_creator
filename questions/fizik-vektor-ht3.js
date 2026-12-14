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
})();
