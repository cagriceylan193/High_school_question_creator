// FİZİK · Ek şablonlar 2 (Maarif 2026): kütle çekimi, atom, momentum, basit harmonik hareket,
//   elektrostatik, fizik bilimi, vektörler, manyetizma, kaldırma kuvveti, modern fizik, tork.
// Tüm sorular ve metinler bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi sorularından
// alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Her bölümün adım adım çözümleri bölümün sonundaki QB.solve bloğundadır.  g = 10 m/s², π = 3.

// ===================== KÜTLE ÇEKİMİ · ATOM · MOMENTUM =====================
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });
  const V = (q, right, wrong, why) => ({ q, right, wrong, why });

  // ---------- kütle çekimi ----------
  add({
    id: "fiz12-kutle-cekim-yukseklik", topic: "kutlecekim", grade: 12, level: 2,
    vars: { Gw: { values: [720, 1440, 2160, 2880] }, k: { values: [0.5, 1, 2, 3] }, F: "Gw / ((1 + k) ^ 2)" },
    answer: "F", unit: "N",
    distractors: ["Gw / (k * k)", "Gw / (1 + k)", "Gw", "Gw / (1 + k * k)"],
    text: T(
      "Yer yüzeyinde ağırlığı {Gw} N olan bir uydu, yüzeyden Dünya yarıçapının {k} katı kadar yükseklikteki dairesel bir yörüngeye yerleştiriliyor. Uyduya bu yörüngede etki eden kütle çekim kuvveti kaç N olur?",
      "A satellite weighs {Gw} N on the Earth's surface. It is placed in a circular orbit at a height of {k} times the Earth's radius above the surface. What is the gravitational force on the satellite in this orbit, in N?",
      "Ein Satellit hat an der Erdoberfläche die Gewichtskraft {Gw} N. Er wird auf eine Kreisbahn in einer Höhe von {k} Erdradien über der Oberfläche gebracht. Wie groß ist die Gravitationskraft auf den Satelliten auf dieser Bahn in N?",
    ),
  });

  add({
    id: "fiz12-kutle-cekim-gezegen-ozkutle", topic: "kutlecekim", grade: 12, level: 3,
    vars: { n: { values: [0.5, 2, 3, 4] }, dd: { values: [0.5, 2, 3] }, g: "10 * n * dd" },
    where: "n * dd != 1",
    answer: "g", unit: "m/s²",
    distractors: ["10 * dd / n", "10 * n * n * dd", "10 * n / dd", "10 * dd"],
    text: T(
      "Küre biçimli bir gezegenin yarıçapı Dünya'nın yarıçapının {n} katı, ortalama özkütlesi ise Dünya'nın ortalama özkütlesinin {dd} katıdır. Dünya yüzeyinde çekim ivmesi 10 m/s² olduğuna göre bu gezegenin yüzeyindeki çekim ivmesi kaç m/s² olur?",
      "A spherical planet has a radius {n} times the Earth's radius and an average density {dd} times the Earth's average density. The gravitational acceleration on the Earth's surface is 10 m/s². What is the gravitational acceleration on the surface of this planet in m/s²?",
      "Ein kugelförmiger Planet hat den {n}-fachen Erdradius und die {dd}-fache mittlere Dichte der Erde. An der Erdoberfläche beträgt die Fallbeschleunigung 10 m/s². Wie groß ist die Fallbeschleunigung an der Oberfläche dieses Planeten in m/s²?",
    ),
  });

  add({
    id: "fiz12-uydu-hiz-oran", topic: "kutlecekim", grade: 12, level: 2,
    vars: { vK: { values: [3, 6, 8, 12, 24] }, n: { values: [0.25, 4, 9, 16] }, v: "vK / sqrt(n)" },
    answer: "v", unit: "km/s",
    distractors: ["vK / n", "vK * sqrt(n)", "vK * n", "vK"],
    text: T(
      "K ve L uyduları aynı gezegen çevresinde dairesel yörüngelerde dolanıyor. L uydusunun yörünge yarıçapı, K uydusununkinin {n} katıdır. K uydusunun yörünge sürati {vK} km/s olduğuna göre L uydusunun yörünge sürati kaç km/s'dir?",
      "Satellites K and L move in circular orbits around the same planet. The orbital radius of L is {n} times that of K. The orbital speed of K is {vK} km/s. What is the orbital speed of L in km/s?",
      "Die Satelliten K und L umkreisen denselben Planeten auf Kreisbahnen. Der Bahnradius von L ist {n}-mal so groß wie der von K. K hat die Bahngeschwindigkeit {vK} km/s. Wie groß ist die Bahngeschwindigkeit von L in km/s?",
    ),
  });

  add({
    id: "fiz12-kepler-yargi", topic: "kutlecekim", grade: 12, level: 2,
    vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
    where: "s1 + s2 + s3 >= 1",
    statements: [
      { text: T("Gezegenin sürati {if:s1|K|L} noktasında daha büyüktür.", "The planet's speed is greater at point {if:s1|K|L}.", "Die Geschwindigkeit des Planeten ist im Punkt {if:s1|K|L} größer."), truth: "s1" },
      { text: T("Gezegeni Güneş'e birleştiren doğru, eşit sürelerde {if:s2|eşit alanlar|eşit uzunlukta yaylar} tarar.", "The line joining the planet to the Sun sweeps out {if:s2|equal areas|arcs of equal length} in equal times.", "Die Verbindungslinie Planet–Sonne überstreicht in gleichen Zeiten {if:s2|gleiche Flächen|gleich lange Bögen}."), truth: "s2" },
      { text: T("Gezegene etki eden çekim kuvveti K noktasında L noktasındakinden {if:s3|büyüktür|küçüktür}.", "The gravitational force on the planet is {if:s3|greater|smaller} at K than at L.", "Die Gravitationskraft auf den Planeten ist in K {if:s3|größer|kleiner} als in L."), truth: "s3" },
    ],
    text: T(
      "Bir gezegen Güneş çevresinde eliptik bir yörüngede dolanıyor. K noktası yörüngenin Güneş'e en yakın, L noktası ise en uzak noktasıdır. Buna göre,",
      "A planet moves around the Sun in an elliptical orbit. Point K is the point of the orbit closest to the Sun and point L the farthest.",
      "Ein Planet umläuft die Sonne auf einer Ellipsenbahn. K ist der sonnennächste, L der sonnenfernste Punkt der Bahn.",
    ),
  });

  add({
    id: "fiz12-kavram-kutle-cekim", topic: "kutlecekim", grade: 12, level: 1,
    bank: [
      V(T("Uluslararası Uzay İstasyonundaki astronotların ağırlıksız gibi havada süzülmesinin nedeni aşağıdakilerden hangisidir?", "Why do astronauts on the International Space Station float as if weightless?", "Warum schweben Astronauten auf der Internationalen Raumstation scheinbar schwerelos?"),
        T("İstasyonla birlikte sürekli serbest düşme hâlindedirler", "They are in continuous free fall together with the station", "Sie befinden sich zusammen mit der Station im ständigen freien Fall"),
        [T("O yükseklikte Dünya'nın çekim kuvveti sıfırdır", "At that height the Earth's gravity is zero", "In dieser Höhe ist die Erdanziehung null"), T("Uzayda hava olmadığı için kütle çekimi etki etmez", "There is no air in space, so gravity does not act", "Im Weltraum gibt es keine Luft, daher wirkt keine Gravitation"), T("Astronotların kütlesi uzayda sıfır olur", "The astronauts' mass becomes zero in space", "Die Masse der Astronauten wird im Weltraum null"), T("Ay'ın çekimi Dünya'nın çekimini tam olarak dengeler", "The Moon's pull exactly balances the Earth's pull", "Die Anziehung des Mondes gleicht die der Erde genau aus")],
        T("İstasyon yaklaşık 400 km yüksekliktedir; orada çekim ivmesi yaklaşık 8,7 m/s², yani sıfırdan çok uzaktır. Çekim kuvveti merkezcil kuvveti sağlar ve istasyon ile astronotlar aynı ivmeyle birlikte düşer. Bu yüzden birbirlerine kuvvet uygulamazlar; tartı sıfır gösterir.",
          "The station is at about 400 km; there the gravitational acceleration is about 8.7 m/s², far from zero. Gravity provides the centripetal force, and the station and the astronauts fall together with the same acceleration. So they exert no force on each other, and a scale reads zero.",
          "Die Station fliegt in etwa 400 km Höhe; dort beträgt die Fallbeschleunigung etwa 8,7 m/s², also längst nicht null. Die Gravitation liefert die Zentripetalkraft, Station und Astronauten fallen gemeinsam mit derselben Beschleunigung. Deshalb üben sie keine Kraft aufeinander aus, eine Waage zeigt null.")),
      V(T("Dünya Ay'ı F büyüklüğünde bir kütle çekim kuvvetiyle çekiyor. Ay'ın Dünya'ya uyguladığı kütle çekim kuvveti için ne söylenebilir?", "The Earth pulls the Moon with a gravitational force of magnitude F. What can be said about the gravitational force of the Moon on the Earth?", "Die Erde zieht den Mond mit einer Gravitationskraft vom Betrag F an. Was gilt für die Gravitationskraft des Mondes auf die Erde?"),
        T("Büyüklüğü F'ye eşittir ve Dünya'yı Ay'a doğru çeker", "Its magnitude is F and it pulls the Earth towards the Moon", "Sie hat den Betrag F und zieht die Erde zum Mond hin"),
        [T("Ay'ın kütlesi küçük olduğundan F'den küçüktür", "It is smaller than F because the Moon's mass is smaller", "Sie ist kleiner als F, weil der Mond die kleinere Masse hat"), T("Dünya'nın kütlesi büyük olduğundan F'den büyüktür", "It is larger than F because the Earth's mass is larger", "Sie ist größer als F, weil die Erde die größere Masse hat"), T("Sıfırdır; yalnızca büyük kütle küçük kütleyi çeker", "It is zero; only the larger mass attracts the smaller one", "Sie ist null; nur die größere Masse zieht die kleinere an"), T("Büyüklüğü F'dir ama Dünya'yı Ay'dan uzaklaştırır", "Its magnitude is F but it pushes the Earth away from the Moon", "Sie hat den Betrag F, drückt die Erde aber vom Mond weg")],
        T("Kütle çekim kuvvetleri etki–tepki çiftidir (Newton'ın 3. yasası): büyüklükleri eşit, yönleri zıttır ve her biri karşı cismi kendine doğru çeker. Kuvvetler eşit olsa da ivmeler farklıdır (a = F / m); bu yüzden Ay'ın hareketi çok daha belirgindir.",
          "Gravitational forces form an action–reaction pair (Newton's 3rd law): equal in magnitude, opposite in direction, each pulling the other body towards itself. The forces are equal but the accelerations differ (a = F / m), which is why the Moon's motion is much more noticeable.",
          "Gravitationskräfte bilden ein Wechselwirkungspaar (3. newtonsches Gesetz): gleich groß, entgegengesetzt gerichtet, jede zieht den anderen Körper zu sich. Die Kräfte sind gleich, die Beschleunigungen aber verschieden (a = F / m); deshalb fällt die Bewegung des Mondes viel stärker auf.")),
      V(T("Bir cisim Dünya yüzeyinden Ay yüzeyine götürülüyor. Cismin kütlesi ve ağırlığı için ne söylenebilir?", "An object is taken from the Earth's surface to the Moon's surface. What happens to its mass and weight?", "Ein Körper wird von der Erdoberfläche zur Mondoberfläche gebracht. Was gilt für seine Masse und seine Gewichtskraft?"),
        T("Kütlesi değişmez, ağırlığı azalır", "Its mass stays the same, its weight decreases", "Die Masse bleibt gleich, die Gewichtskraft nimmt ab"),
        [T("Kütlesi de ağırlığı da azalır", "Both its mass and its weight decrease", "Masse und Gewichtskraft nehmen beide ab"), T("Kütlesi azalır, ağırlığı değişmez", "Its mass decreases, its weight stays the same", "Die Masse nimmt ab, die Gewichtskraft bleibt gleich"), T("Kütlesi de ağırlığı da değişmez", "Neither its mass nor its weight changes", "Weder Masse noch Gewichtskraft ändern sich"), T("Kütlesi artar, ağırlığı azalır", "Its mass increases, its weight decreases", "Die Masse nimmt zu, die Gewichtskraft nimmt ab")],
        T("Kütle madde miktarıdır ve bulunulan yere bağlı değildir. Ağırlık G = m·g'dir; Ay yüzeyinde g yaklaşık 1,6 m/s² olduğundan ağırlık Dünya'dakinin yaklaşık altıda biri olur.",
          "Mass is the amount of matter and does not depend on location. Weight is W = m·g; on the Moon g is about 1.6 m/s², so the weight is about one sixth of that on Earth.",
          "Die Masse ist die Stoffmenge und hängt nicht vom Ort ab. Die Gewichtskraft ist F<sub>G</sub> = m·g; auf dem Mond ist g etwa 1,6 m/s², die Gewichtskraft also etwa ein Sechstel der auf der Erde.")),
    ],
  });

  // ---------- atom ----------
  add({
    id: "fiz12-bohr-yaricap-oran", topic: "atom", grade: 12, level: 1,
    vars: { n1: { values: [1, 2, 3] }, n2: { min: 2, max: 6 }, r: "(n2 / n1) ^ 2" },
    where: "n2 > n1",
    answer: "r", unit: "",
    distractors: ["n2 / n1", "n2 - n1", "(n2 - n1) ^ 2", "n2 * n2 - n1 * n1"],
    text: T(
      "Bohr atom modeline göre hidrojen atomundaki elektron n = {n1} enerji düzeyinden n = {n2} enerji düzeyine uyarılıyor. Elektronun yörünge yarıçapı kaç katına çıkar?",
      "According to the Bohr model, the electron of a hydrogen atom is excited from energy level n = {n1} to n = {n2}. By what factor does the radius of the electron's orbit increase?",
      "Nach dem bohrschen Atommodell wird das Elektron eines Wasserstoffatoms vom Energieniveau n = {n1} auf n = {n2} angeregt. Um welchen Faktor wächst der Bahnradius des Elektrons?",
    ),
  });

  add({
    id: "fiz12-spektrum-cizgi-sayisi", topic: "atom", grade: 12, level: 2,
    vars: { n: { min: 2, max: 7 }, N: "n * (n - 1) / 2" },
    answer: "N", unit: "",
    distractors: ["n - 1", "n", "n * (n - 1)", "n * (n + 1) / 2"],
    text: T(
      "Hidrojen atomları n = {n} enerji düzeyine uyarılıyor. Atomlar temel hâle dönerken yayımlanabilecek farklı dalga boylu ışınların (spektrum çizgilerinin) sayısı en fazla kaçtır?",
      "Hydrogen atoms are excited to energy level n = {n}. As they return to the ground state, what is the maximum number of different wavelengths (spectral lines) that can be emitted?",
      "Wasserstoffatome werden auf das Energieniveau n = {n} angeregt. Wie viele verschiedene Wellenlängen (Spektrallinien) können höchstens ausgesandt werden, wenn sie in den Grundzustand zurückkehren?",
    ),
  });

  add({
    id: "fiz12-elektron-carpma-uyarma", topic: "atom", grade: 12, level: 3,
    vars: {
      s: { min: 1, max: 6 },
      E: "pick(s, 10.5, 11.4, 12.3, 12.9, 13.1, 13.3)",
      nmax: "pick(s, 2, 2, 3, 4, 5, 6)",
    },
    answer: "nmax", unit: "",
    distractors: ["nmax + 1", "nmax - 1", "nmax + 2", "floor(E / 3.4)"],
    text: T(
      "Temel hâldeki hidrojen atomlarından oluşan bir gaz, kinetik enerjisi {E:1} eV olan elektronlarla bombardıman ediliyor. Hidrojen atomları en fazla hangi enerji düzeyine (n) kadar uyarılabilir? (Hidrojen için E<sub>n</sub> = −13,6 / n² eV)",
      "A gas of hydrogen atoms in the ground state is bombarded with electrons of kinetic energy {E:1} eV. Up to which energy level (n) can the hydrogen atoms be excited at most? (For hydrogen E<sub>n</sub> = −13.6 / n² eV)",
      "Ein Gas aus Wasserstoffatomen im Grundzustand wird mit Elektronen der kinetischen Energie {E:1} eV beschossen. Bis zu welchem Energieniveau (n) können die Atome höchstens angeregt werden? (Für Wasserstoff gilt E<sub>n</sub> = −13,6 / n² eV)",
    ),
  });

  add({
    id: "fiz12-bozunma-notron", topic: "atom", grade: 12, level: 2,
    vars: {
      s: { min: 1, max: 4 },
      Z: "pick(s, 92, 90, 88, 94)",
      A: "pick(s, 238, 232, 226, 239)",
      x: { min: 1, max: 4 },
      y: { min: 1, max: 3 },
      N: "A - Z - 2 * x - y",
    },
    answer: "N", unit: "",
    distractors: ["A - Z - 2 * x + y", "A - Z - 4 * x", "A - 4 * x", "Z - 2 * x + y"],
    text: T(
      "Atom numarası {Z}, kütle numarası {A} olan radyoaktif bir çekirdek art arda {x} alfa ve {y} beta-eksi (β⁻) bozunması yapıyor. Oluşan çekirdeğin nötron sayısı kaçtır?",
      "A radioactive nucleus with atomic number {Z} and mass number {A} undergoes {x} alpha decays and {y} beta-minus (β⁻) decays in succession. How many neutrons does the resulting nucleus have?",
      "Ein radioaktiver Kern mit der Ordnungszahl {Z} und der Massenzahl {A} durchläuft nacheinander {x} Alpha- und {y} Beta-minus-Zerfälle (β⁻). Wie viele Neutronen hat der entstehende Kern?",
    ),
  });

  add({
    id: "fiz12-kavram-atom", topic: "atom", grade: 12, level: 1,
    bank: [
      V(T("Rutherford'un deneyinde ince altın yaprağa gönderilen alfa parçacıklarının çoğu yapraktan sapmadan geçmiş, çok azı büyük açılarla geri saçılmıştır. Bu sonuçtan hangi yargıya varılmıştır?", "In Rutherford's experiment most alpha particles passed through a thin gold foil undeflected, and very few bounced back at large angles. What was concluded?", "In Rutherfords Versuch flogen die meisten Alphateilchen ungestört durch eine dünne Goldfolie, nur sehr wenige wurden stark zurückgestreut. Was wurde daraus geschlossen?"),
        T("Atomun kütlesi ve pozitif yükü çok küçük bir çekirdekte toplanmıştır; atomun büyük kısmı boşluktur", "The atom's mass and positive charge are concentrated in a tiny nucleus; most of the atom is empty space", "Masse und positive Ladung sind in einem winzigen Kern konzentriert; das Atom ist größtenteils leer"),
        [T("Pozitif yük atomun her yerine düzgün dağılmıştır", "The positive charge is spread evenly throughout the atom", "Die positive Ladung ist gleichmäßig über das Atom verteilt"), T("Elektronlar belirli enerji düzeylerinde bulunur", "Electrons occupy definite energy levels", "Elektronen besetzen bestimmte Energieniveaus"), T("Atom bölünemez, dolu bir küredir", "The atom is an indivisible solid sphere", "Das Atom ist eine unteilbare volle Kugel"), T("Çekirdekte nötronlar bulunur", "The nucleus contains neutrons", "Der Kern enthält Neutronen")],
        T("Parçacıkların çoğunun sapmadan geçmesi atomun büyük ölçüde boş olduğunu, çok azının geri dönmesi ise pozitif yükün ve kütlenin çok küçük bir bölgede (çekirdekte) toplandığını gösterir. Enerji düzeyleri Bohr'un, nötron ise Chadwick'in katkısıdır.",
          "Most particles passing straight through shows the atom is mostly empty; the few bouncing back show that the positive charge and the mass are concentrated in a tiny region (the nucleus). Energy levels came from Bohr, the neutron from Chadwick.",
          "Dass die meisten Teilchen ungestört durchfliegen, zeigt, dass das Atom größtenteils leer ist; die wenigen zurückgestreuten zeigen, dass positive Ladung und Masse in einem winzigen Bereich (dem Kern) sitzen. Energieniveaus stammen von Bohr, das Neutron von Chadwick.")),
      V(T("Bohr atom modeline göre elektron ne zaman ışık (foton) yayımlar?", "According to the Bohr model, when does an electron emit light (a photon)?", "Wann sendet ein Elektron nach dem bohrschen Modell Licht (ein Photon) aus?"),
        T("Yüksek bir enerji düzeyinden daha düşük bir enerji düzeyine geçtiğinde", "When it moves from a higher energy level to a lower one", "Wenn es von einem höheren auf ein niedrigeres Energieniveau wechselt"),
        [T("İzinli bir yörüngede dolanırken sürekli olarak", "Continuously while orbiting in an allowed orbit", "Ständig, während es auf einer erlaubten Bahn kreist"), T("Düşük bir düzeyden yüksek bir düzeye geçtiğinde", "When it moves from a lower level to a higher one", "Wenn es von einem niedrigeren auf ein höheres Niveau wechselt"), T("Yalnızca atomdan tamamen koptuğunda", "Only when it leaves the atom completely", "Nur wenn es das Atom ganz verlässt"), T("Çekirdeğe çarptığında", "When it hits the nucleus", "Wenn es auf den Kern trifft")],
        T("Bohr'a göre elektron izinli yörüngelerde ışıma yapmadan dolanır. Üst düzeyden alt düzeye geçerken aradaki enerji farkı kadar enerjili bir foton yayımlar: E<sub>foton</sub> = E<sub>üst</sub> − E<sub>alt</sub>. Alttan üste geçiş için ise enerji soğurması gerekir.",
          "In Bohr's model the electron moves in allowed orbits without radiating. When it drops from a higher to a lower level it emits a photon carrying the energy difference: E<sub>photon</sub> = E<sub>upper</sub> − E<sub>lower</sub>. Moving up requires absorbing energy.",
          "Nach Bohr kreist das Elektron auf erlaubten Bahnen, ohne zu strahlen. Beim Übergang von einem höheren auf ein niedrigeres Niveau sendet es ein Photon mit der Energiedifferenz aus: E<sub>Photon</sub> = E<sub>oben</sub> − E<sub>unten</sub>. Für den Übergang nach oben muss Energie aufgenommen werden.")),
      V(T("Hidrojen gazının yayınma spektrumu sürekli değildir; belirli renklerde çizgilerden oluşur. Bunun nedeni nedir?", "The emission spectrum of hydrogen gas is not continuous but consists of lines of certain colours. Why?", "Das Emissionsspektrum von Wasserstoff ist nicht kontinuierlich, sondern besteht aus Linien bestimmter Farben. Warum?"),
        T("Atomdaki elektronun enerjisi yalnızca belirli (kesikli) değerler alabilir", "The electron's energy in the atom can take only certain (discrete) values", "Die Energie des Elektrons im Atom kann nur bestimmte (diskrete) Werte annehmen"),
        [T("Hidrojen atomlarının kütleleri birbirinden farklıdır", "Hydrogen atoms have different masses", "Wasserstoffatome haben unterschiedliche Massen"), T("Işık yalnızca dalga gibi davranır", "Light behaves only as a wave", "Licht verhält sich nur wie eine Welle"), T("Gazın sıcaklığı sürekli değişir", "The temperature of the gas keeps changing", "Die Temperatur des Gases ändert sich ständig"), T("Çekirdek ışığın bir kısmını soğurur", "The nucleus absorbs part of the light", "Der Kern absorbiert einen Teil des Lichts")],
        T("Enerji düzeyleri kesikli olduğundan iki düzey arasındaki farklar da belirli değerlerdir. Her geçiş E = h·f bağıntısına göre belirli frekansta (renkte) bir foton verir; bu yüzden spektrum çizgilidir.",
          "Because the energy levels are discrete, the differences between them are fixed values too. Each transition gives a photon of definite frequency (colour) according to E = h·f, so the spectrum consists of lines.",
          "Da die Energieniveaus diskret sind, sind auch ihre Differenzen feste Werte. Jeder Übergang liefert nach E = h·f ein Photon bestimmter Frequenz (Farbe); deshalb besteht das Spektrum aus Linien.")),
    ],
  });

  // ---------- momentum ----------
  add({
    id: "fiz12-momentum-geri-tepme", topic: "momentum", grade: 12, level: 1,
    vars: { M: { values: [2, 3, 4, 5] }, m: { values: [10, 20, 25, 40] }, v: { values: [300, 400, 500, 600, 800] }, V: "m / 1000 * v / M" },
    answer: "V", unit: "m/s",
    distractors: ["m * v / M / 100", "m / 1000 * v * M", "2 * m / 1000 * v / M", "m / 1000 * v / (2 * M)"],
    text: T(
      "Durgun hâldeki {M} kg kütleli bir tüfekten {m} g kütleli bir mermi {v} m/s süratle yatay olarak ateşleniyor. Tüfeğin geri tepme sürati kaç m/s'dir? (Dış kuvvetler önemsenmiyor.)",
      "A bullet of mass {m} g is fired horizontally at {v} m/s from a rifle of mass {M} kg that is initially at rest. What is the recoil speed of the rifle in m/s? (Ignore external forces.)",
      "Aus einem ruhenden Gewehr der Masse {M} kg wird ein Geschoss der Masse {m} g waagerecht mit {v} m/s abgefeuert. Mit welcher Geschwindigkeit in m/s stößt das Gewehr zurück? (Äußere Kräfte werden vernachlässigt.)",
    ),
  });

  add({
    id: "fiz12-momentum-esnek", topic: "momentum", grade: 12, level: 3,
    vars: { m1: { values: [1, 2, 3, 4] }, m2: { values: [1, 2, 3, 4, 6] }, v: { values: [3, 4, 6, 8, 10, 12] }, v2: "2 * m1 * v / (m1 + m2)" },
    where: "m1 != m2",
    answer: "v2", unit: "m/s",
    distractors: ["m1 * v / (m1 + m2)", "v", "abs(m1 - m2) * v / (m1 + m2)", "m1 * v / m2"],
    text: T(
      "Sürtünmesiz yatay düzlemde {v} m/s süratle giden {m1} kg kütleli K cismi, durmakta olan {m2} kg kütleli L cismine merkezî ve esnek olarak çarpıyor. Çarpışmadan sonra L cisminin sürati kaç m/s olur?",
      "On a frictionless horizontal surface, object K of mass {m1} kg moving at {v} m/s makes a head-on elastic collision with object L of mass {m2} kg at rest. What is the speed of L after the collision in m/s?",
      "Auf einer reibungsfreien waagerechten Ebene stößt der Körper K (Masse {m1} kg, {v} m/s) zentral und elastisch auf den ruhenden Körper L (Masse {m2} kg). Wie schnell ist L nach dem Stoß in m/s?",
    ),
  });

  add({
    id: "fiz12-momentum-patlama", topic: "momentum", grade: 12, level: 2,
    vars: {
      m1: { values: [1, 2, 3] }, m2: { values: [2, 4, 6] }, v1: { values: [6, 12, 18, 24] },
      v2: "m1 * v1 / m2", E: "0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2",
    },
    where: "m1 != m2",
    answer: "E", unit: "J",
    distractors: ["0.5 * m1 * v1 * v1", "0.5 * (m1 + m2) * v1 * v1", "0.5 * m2 * v2 * v2", "m1 * v1 * v1 + m2 * v2 * v2"],
    text: T(
      "Sürtünmesiz yatay düzlemde durmakta olan bir cisim, iç patlamayla {m1} kg ve {m2} kg kütleli iki parçaya ayrılıyor. {m1} kg kütleli parça {v1} m/s süratle hareket ettiğine göre patlamada parçalara aktarılan toplam kinetik enerji kaç J olur?",
      "An object at rest on a frictionless horizontal surface explodes into two pieces of mass {m1} kg and {m2} kg. The {m1} kg piece moves at {v1} m/s. How much kinetic energy in total, in J, did the explosion give to the pieces?",
      "Ein ruhender Körper auf einer reibungsfreien waagerechten Ebene zerplatzt in zwei Teile mit {m1} kg und {m2} kg. Das {m1}-kg-Teil bewegt sich mit {v1} m/s. Wie viel kinetische Energie in J erhalten die Teile insgesamt?",
    ),
  });

  add({
    id: "fiz12-itme-ft-ucgen", topic: "momentum", grade: 12, level: 2,
    vars: { Fm: { values: [20, 40, 60, 80, 100] }, t: { values: [0.1, 0.2, 0.4, 0.5] }, m: { values: [0.2, 0.4, 0.5] }, v: "0.5 * Fm * t / m" },
    answer: "v", unit: "m/s",
    distractors: ["Fm * t / m", "0.5 * Fm * t", "0.25 * Fm * t / m", "Fm / m"],
    text: T(
      "Sürtünmesiz yatay buzda durmakta olan {m} kg kütleli bir diske, sopayla {t} s süren yatay bir vuruş yapılıyor. Vuruş kuvveti sıfırdan başlayıp düzgün biçimde artarak vuruşun tam ortasında {Fm} N değerine ulaşıyor, sonra yine düzgün biçimde azalarak sıfır oluyor. Vuruştan hemen sonra diskin sürati kaç m/s'dir?",
      "A puck of mass {m} kg rests on frictionless horizontal ice and is hit horizontally with a stick; the hit lasts {t} s. The force rises uniformly from zero to {Fm} N exactly at the middle of the hit and then falls uniformly back to zero. What is the speed of the puck right after the hit in m/s?",
      "Eine ruhende Scheibe der Masse {m} kg auf reibungsfreiem Eis erhält einen waagerechten Schlag mit dem Schläger, der {t} s dauert. Die Kraft steigt gleichmäßig von null bis {Fm} N genau in der Mitte des Schlags und fällt dann gleichmäßig wieder auf null. Wie schnell ist die Scheibe direkt nach dem Schlag in m/s?",
    ),
  });

  add({
    id: "fiz12-momentum-kinetik-siralama", topic: "momentum", grade: 12, level: 2,
    vars: { mK: { values: [1, 2, 3, 4, 6] }, mL: { values: [1, 2, 3, 4, 6] }, mM: { values: [1, 2, 3, 4, 6] } },
    where: "mK != mL || mL != mM",
    items: { K: "1 / mK", L: "1 / mL", M: "1 / mM" },
    symbol: "E",
    text: T(
      "K, L ve M cisimlerinin momentumlarının büyüklükleri birbirine eşittir. Cisimlerin kütleleri sırasıyla {mK} kg, {mL} kg ve {mM} kg olduğuna göre kinetik enerjileri E<sub>K</sub>, E<sub>L</sub> ve E<sub>M</sub> arasındaki ilişki nedir?",
      "Objects K, L and M have momenta of equal magnitude. Their masses are {mK} kg, {mL} kg and {mM} kg. How are their kinetic energies E<sub>K</sub>, E<sub>L</sub> and E<sub>M</sub> related?",
      "Die Körper K, L und M haben Impulse vom gleichen Betrag. Ihre Massen sind {mK} kg, {mL} kg und {mM} kg. Wie verhalten sich ihre kinetischen Energien E<sub>K</sub>, E<sub>L</sub> und E<sub>M</sub>?",
    ),
  });

  QB.solve({
    "fiz12-kutle-cekim-yukseklik": {
      tr: ["Kütle çekim kuvveti merkezden uzaklığın karesiyle ters orantılıdır: F = G·M·m / d².", "Yüzeyde d = R, yörüngede d = R + {k}·R = {=1+k}·R (yükseklik yüzeyden ölçülür; merkezden uzaklık için R eklenir).", "F = {Gw} / {=1+k}² = {Gw} / {=(1+k)^2} = {F} N."],
      en: ["Gravity is inversely proportional to the square of the distance from the centre: F = G·M·m / d².", "On the surface d = R, in orbit d = R + {k}·R = {=1+k}·R (the height is measured from the surface; add R for the distance from the centre).", "F = {Gw} / {=1+k}² = {Gw} / {=(1+k)^2} = {F} N."],
      de: ["Die Gravitationskraft ist umgekehrt proportional zum Quadrat des Abstands vom Mittelpunkt: F = G·M·m / d².", "An der Oberfläche d = R, auf der Bahn d = R + {k}·R = {=1+k}·R (die Höhe zählt ab der Oberfläche; für den Abstand vom Mittelpunkt R addieren).", "F = {Gw} / {=1+k}² = {Gw} / {=(1+k)^2} = {F} N."],
    },
    "fiz12-kutle-cekim-gezegen-ozkutle": {
      tr: ["Yüzeydeki çekim ivmesi g = G·M / R². Küre için M = d·(4/3)·π·R³ olduğundan g = (4/3)·π·G·d·R, yani g ∝ d·R.", "g<sub>gezegen</sub> / g<sub>Dünya</sub> = (özkütle oranı)·(yarıçap oranı) = {dd} · {n} = {=dd*n}.", "g = 10 · {=dd*n} = {g} m/s². (Sık hata: g ∝ 1/R² deyip kütlenin de R³ ile arttığını unutmak.)"],
      en: ["Surface gravity g = G·M / R². For a sphere M = ρ·(4/3)·π·R³, so g = (4/3)·π·G·ρ·R, i.e. g ∝ ρ·R.", "g<sub>planet</sub> / g<sub>Earth</sub> = (density ratio)·(radius ratio) = {dd} · {n} = {=dd*n}.", "g = 10 · {=dd*n} = {g} m/s². (Common mistake: using g ∝ 1/R² and forgetting that the mass also grows with R³.)"],
      de: ["Fallbeschleunigung an der Oberfläche g = G·M / R². Für eine Kugel ist M = ρ·(4/3)·π·R³, also g = (4/3)·π·G·ρ·R, d. h. g ∝ ρ·R.", "g<sub>Planet</sub> / g<sub>Erde</sub> = (Dichteverhältnis)·(Radienverhältnis) = {dd} · {n} = {=dd*n}.", "g = 10 · {=dd*n} = {g} m/s². (Häufiger Fehler: g ∝ 1/R² ansetzen und vergessen, dass die Masse mit R³ wächst.)"],
    },
    "fiz12-uydu-hiz-oran": {
      tr: ["Yörüngede çekim kuvveti merkezcil kuvveti sağlar: G·M·m / r² = m·v² / r → v = √(G·M / r). Uydunun kütlesi sadeleşir.", "Sürat yörünge yarıçapının kareköküyle ters orantılıdır: v<sub>L</sub> / v<sub>K</sub> = √(r<sub>K</sub> / r<sub>L</sub>) = √(1 / {n}).", "v<sub>L</sub> = {vK} / √{n} = {v:2} km/s."],
      en: ["In orbit gravity provides the centripetal force: G·M·m / r² = m·v² / r → v = √(G·M / r). The satellite's mass cancels.", "The speed is inversely proportional to the square root of the radius: v<sub>L</sub> / v<sub>K</sub> = √(r<sub>K</sub> / r<sub>L</sub>) = √(1 / {n}).", "v<sub>L</sub> = {vK} / √{n} = {v:2} km/s."],
      de: ["Auf der Bahn liefert die Gravitation die Zentripetalkraft: G·M·m / r² = m·v² / r → v = √(G·M / r). Die Satellitenmasse kürzt sich.", "Die Geschwindigkeit ist umgekehrt proportional zur Wurzel des Bahnradius: v<sub>L</sub> / v<sub>K</sub> = √(r<sub>K</sub> / r<sub>L</sub>) = √(1 / {n}).", "v<sub>L</sub> = {vK} / √{n} = {v:2} km/s."],
    },
    "fiz12-kepler-yargi": {
      tr: ["Kepler'in 2. yasası: Gezegeni Güneş'e birleştiren doğru eşit sürelerde eşit alanlar tarar. Bu yüzden gezegen Güneş'e yakınken (K) hızlı, uzakken (L) yavaş hareket eder.", "I. yargı: Sürat K noktasında büyüktür → yargı {if:s1|doğru|yanlış}. II. yargı: Eşit sürelerde taranan alanlar eşittir, yaylar ise eşit değildir → yargı {if:s2|doğru|yanlış}.", "III. yargı: F = G·M·m / d²; K noktasında d küçük olduğundan çekim kuvveti büyüktür → yargı {if:s3|doğru|yanlış}."],
      en: ["Kepler's 2nd law: the line joining the planet to the Sun sweeps out equal areas in equal times. So the planet is fast near the Sun (K) and slow far from it (L).", "Statement I: the speed is greater at K → {if:s1|true|false}. Statement II: equal areas are swept in equal times, but the arcs are not equal → {if:s2|true|false}.", "Statement III: F = G·M·m / d²; d is smaller at K, so the force is greater there → {if:s3|true|false}."],
      de: ["2. keplersches Gesetz: Die Verbindungslinie Planet–Sonne überstreicht in gleichen Zeiten gleiche Flächen. Daher ist der Planet sonnennah (K) schnell und sonnenfern (L) langsam.", "Aussage I: Die Geschwindigkeit ist in K größer → {if:s1|richtig|falsch}. Aussage II: In gleichen Zeiten werden gleiche Flächen überstrichen, die Bögen sind nicht gleich lang → {if:s2|richtig|falsch}.", "Aussage III: F = G·M·m / d²; in K ist d kleiner, die Kraft also größer → {if:s3|richtig|falsch}."],
    },
    "fiz12-bohr-yaricap-oran": {
      tr: ["Bohr modelinde yörünge yarıçapı r<sub>n</sub> = n²·r<sub>1</sub> (r<sub>1</sub> ≈ 0,053 nm); yarıçap n ile değil n² ile orantılıdır.", "r<sub>{n2}</sub> / r<sub>{n1}</sub> = {n2}² / {n1}² = {=n2*n2} / {=n1*n1}.", "Yarıçap {r:2} katına çıkar."],
      en: ["In the Bohr model the orbit radius is r<sub>n</sub> = n²·r<sub>1</sub> (r<sub>1</sub> ≈ 0.053 nm); it is proportional to n², not to n.", "r<sub>{n2}</sub> / r<sub>{n1}</sub> = {n2}² / {n1}² = {=n2*n2} / {=n1*n1}.", "The radius grows by a factor of {r:2}."],
      de: ["Im bohrschen Modell ist der Bahnradius r<sub>n</sub> = n²·r<sub>1</sub> (r<sub>1</sub> ≈ 0,053 nm); er ist proportional zu n², nicht zu n.", "r<sub>{n2}</sub> / r<sub>{n1}</sub> = {n2}² / {n1}² = {=n2*n2} / {=n1*n1}.", "Der Radius wächst um den Faktor {r:2}."],
    },
    "fiz12-spektrum-cizgi-sayisi": {
      tr: ["Elektron n = {n} düzeyinden temel hâle doğrudan ya da ara düzeylere uğrayarak inebilir; her farklı düzey çifti arasındaki geçiş farklı enerjili bir foton verir.", "Farklı geçiş sayısı, {n} düzeyden ikisinin seçilme sayısıdır: C({n}, 2) = {n} · {=n-1} / 2.", "En fazla {N} farklı çizgi gözlenir."],
      en: ["From n = {n} the electron can return to the ground state directly or via intermediate levels; each different pair of levels gives a photon of a different energy.", "The number of different transitions is the number of ways to choose two of the {n} levels: C({n}, 2) = {n} · {=n-1} / 2.", "At most {N} different lines are observed."],
      de: ["Von n = {n} kann das Elektron direkt oder über Zwischenniveaus in den Grundzustand zurückkehren; jedes verschiedene Niveaupaar liefert ein Photon anderer Energie.", "Die Anzahl verschiedener Übergänge ist die Zahl der Möglichkeiten, zwei der {n} Niveaus auszuwählen: C({n}, 2) = {n} · {=n-1} / 2.", "Es sind höchstens {N} verschiedene Linien zu sehen."],
    },
    "fiz12-elektron-carpma-uyarma": {
      tr: ["Gelen elektron enerjisinin yalnızca bir kısmını atoma verebilir (fotondan farklı olarak tamamını vermesi gerekmez). Atom, E<sub>n</sub> − E<sub>1</sub> ≤ {E:1} eV olan düzeylere uyarılabilir.", "Uyarma enerjileri 13,6·(1 − 1/n²): n = 2 → 10,2 eV; n = 3 → 12,09 eV; n = 4 → 12,75 eV; n = 5 → 13,06 eV; n = 6 → 13,22 eV; n = 7 → 13,32 eV.", "{E:1} eV ile ulaşılabilecek en yüksek düzey n = {nmax}; elektron kalan enerjiyle yoluna devam eder."],
      en: ["An incoming electron can give only part of its energy to the atom (unlike a photon, it need not give all of it). The atom can be excited to levels with E<sub>n</sub> − E<sub>1</sub> ≤ {E:1} eV.", "Excitation energies 13.6·(1 − 1/n²): n = 2 → 10.2 eV; n = 3 → 12.09 eV; n = 4 → 12.75 eV; n = 5 → 13.06 eV; n = 6 → 13.22 eV; n = 7 → 13.32 eV.", "The highest level reachable with {E:1} eV is n = {nmax}; the electron moves on with the remaining energy."],
      de: ["Ein Elektron kann dem Atom auch nur einen Teil seiner Energie abgeben (anders als ein Photon). Das Atom kann auf Niveaus mit E<sub>n</sub> − E<sub>1</sub> ≤ {E:1} eV angeregt werden.", "Anregungsenergien 13,6·(1 − 1/n²): n = 2 → 10,2 eV; n = 3 → 12,09 eV; n = 4 → 12,75 eV; n = 5 → 13,06 eV; n = 6 → 13,22 eV; n = 7 → 13,32 eV.", "Mit {E:1} eV ist höchstens n = {nmax} erreichbar; das Elektron fliegt mit der Restenergie weiter."],
    },
    "fiz12-bozunma-notron": {
      tr: ["Alfa bozunmasında çekirdek bir He-4 çekirdeği yayımlar: A 4, Z 2 azalır. Beta-eksi bozunmasında bir nötron protona dönüşür: A değişmez, Z 1 artar.", "Yeni kütle numarası A' = {A} − 4·{x} = {=A-4*x}; yeni atom numarası Z' = {Z} − 2·{x} + {y} = {=Z-2*x+y}.", "Nötron sayısı N' = A' − Z' = {=A-4*x} − {=Z-2*x+y} = {N}."],
      en: ["In alpha decay the nucleus emits a He-4 nucleus: A decreases by 4, Z by 2. In beta-minus decay a neutron turns into a proton: A stays the same, Z increases by 1.", "New mass number A' = {A} − 4·{x} = {=A-4*x}; new atomic number Z' = {Z} − 2·{x} + {y} = {=Z-2*x+y}.", "Neutron number N' = A' − Z' = {=A-4*x} − {=Z-2*x+y} = {N}."],
      de: ["Beim Alphazerfall sendet der Kern einen He-4-Kern aus: A sinkt um 4, Z um 2. Beim Beta-minus-Zerfall wird ein Neutron zum Proton: A bleibt, Z steigt um 1.", "Neue Massenzahl A' = {A} − 4·{x} = {=A-4*x}; neue Ordnungszahl Z' = {Z} − 2·{x} + {y} = {=Z-2*x+y}.", "Neutronenzahl N' = A' − Z' = {=A-4*x} − {=Z-2*x+y} = {N}."],
    },
    "fiz12-momentum-geri-tepme": {
      tr: ["Ateşlemeden önce sistemin (tüfek + mermi) toplam momentumu sıfırdır; iç kuvvetler toplam momentumu değiştirmez.", "m = {m} g = {=m/1000} kg. Momentumun korunumu: 0 = m·v − M·V → V = m·v / M.", "V = {=m/1000} · {v} / {M} = {V:2} m/s (merminin tersi yönde). Sık hata: gramı kilograma çevirmemek."],
      en: ["Before firing, the total momentum of the system (rifle + bullet) is zero; internal forces do not change it.", "m = {m} g = {=m/1000} kg. Conservation of momentum: 0 = m·v − M·V → V = m·v / M.", "V = {=m/1000} · {v} / {M} = {V:2} m/s (opposite to the bullet). Common mistake: not converting grams to kilograms."],
      de: ["Vor dem Schuss ist der Gesamtimpuls (Gewehr + Geschoss) null; innere Kräfte ändern ihn nicht.", "m = {m} g = {=m/1000} kg. Impulserhaltung: 0 = m·v − M·V → V = m·v / M.", "V = {=m/1000} · {v} / {M} = {V:2} m/s (entgegen dem Geschoss). Häufiger Fehler: Gramm nicht in Kilogramm umrechnen."],
    },
    "fiz12-momentum-esnek": {
      tr: ["Esnek çarpışmada hem momentum hem kinetik enerji korunur.", "Kütle merkezinin hızı: v<sub>km</sub> = m<sub>K</sub>·v / (m<sub>K</sub> + m<sub>L</sub>) = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):2} m/s. Esnek çarpışmada her cismin kütle merkezine göre hızı ters döner.", "L başlangıçta durgundu (kütle merkezine göre hızı −v<sub>km</sub>); çarpışmadan sonra +v<sub>km</sub> olur: v<sub>L</sub>' = 2·v<sub>km</sub> = {v2:2} m/s."],
      en: ["In an elastic collision both momentum and kinetic energy are conserved.", "Velocity of the centre of mass: v<sub>cm</sub> = m<sub>K</sub>·v / (m<sub>K</sub> + m<sub>L</sub>) = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):2} m/s. In an elastic collision each velocity relative to the centre of mass is reversed.", "L was at rest (−v<sub>cm</sub> relative to the centre of mass); afterwards it has +v<sub>cm</sub>: v<sub>L</sub>' = 2·v<sub>cm</sub> = {v2:2} m/s."],
      de: ["Beim elastischen Stoß bleiben Impuls und kinetische Energie erhalten.", "Schwerpunktgeschwindigkeit: v<sub>S</sub> = m<sub>K</sub>·v / (m<sub>K</sub> + m<sub>L</sub>) = {m1} · {v} / {=m1+m2} = {=m1*v/(m1+m2):2} m/s. Beim elastischen Stoß kehrt sich jede Geschwindigkeit relativ zum Schwerpunkt um.", "L ruhte (relativ zum Schwerpunkt −v<sub>S</sub>); danach hat es +v<sub>S</sub>: v<sub>L</sub>' = 2·v<sub>S</sub> = {v2:2} m/s."],
    },
    "fiz12-momentum-patlama": {
      tr: ["Başlangıçta momentum sıfırdır; parçalar zıt yönlerde eşit büyüklükte momentum kazanır: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub>.", "v<sub>2</sub> = {m1} · {v1} / {m2} = {v2:2} m/s.", "Toplam kinetik enerji: ½ · {m1} · {v1}² + ½ · {m2} · {v2:2}² = {=0.5*m1*v1*v1:2} + {=0.5*m2*v2*v2:2} = {E:2} J. (Enerji patlayıcının kimyasal enerjisinden gelir.)"],
      en: ["The initial momentum is zero; the pieces get equal and opposite momenta: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub>.", "v<sub>2</sub> = {m1} · {v1} / {m2} = {v2:2} m/s.", "Total kinetic energy: ½ · {m1} · {v1}² + ½ · {m2} · {v2:2}² = {=0.5*m1*v1*v1:2} + {=0.5*m2*v2*v2:2} = {E:2} J. (The energy comes from the chemical energy of the explosive.)"],
      de: ["Der Anfangsimpuls ist null; die Teile erhalten entgegengesetzt gleich große Impulse: m<sub>1</sub>·v<sub>1</sub> = m<sub>2</sub>·v<sub>2</sub>.", "v<sub>2</sub> = {m1} · {v1} / {m2} = {v2:2} m/s.", "Gesamte kinetische Energie: ½ · {m1} · {v1}² + ½ · {m2} · {v2:2}² = {=0.5*m1*v1*v1:2} + {=0.5*m2*v2*v2:2} = {E:2} J. (Die Energie stammt aus der chemischen Energie des Sprengstoffs.)"],
    },
    "fiz12-itme-ft-ucgen": {
      tr: ["Kuvvet–zaman grafiği tabanı {t} s, yüksekliği {Fm} N olan bir üçgendir; grafiğin altındaki alan itmeyi verir.", "İtme: I = ½ · {t} · {Fm} = {=0.5*t*Fm:2} N·s.", "İtme momentum değişimine eşittir: I = m·v − 0 → v = {=0.5*t*Fm:2} / {m} = {v:2} m/s. (Sık hata: ½'yi unutup dikdörtgen alanı almak.)"],
      en: ["The force–time graph is a triangle with base {t} s and height {Fm} N; the area under it is the impulse.", "Impulse: I = ½ · {t} · {Fm} = {=0.5*t*Fm:2} N·s.", "Impulse equals the change in momentum: I = m·v − 0 → v = {=0.5*t*Fm:2} / {m} = {v:2} m/s. (Common mistake: forgetting the ½ and using a rectangle.)"],
      de: ["Das Kraft-Zeit-Diagramm ist ein Dreieck mit der Grundseite {t} s und der Höhe {Fm} N; die Fläche darunter ist der Kraftstoß.", "Kraftstoß: I = ½ · {t} · {Fm} = {=0.5*t*Fm:2} N·s.", "Der Kraftstoß ist gleich der Impulsänderung: I = m·v − 0 → v = {=0.5*t*Fm:2} / {m} = {v:2} m/s. (Häufiger Fehler: das ½ vergessen und mit einem Rechteck rechnen.)"],
    },
    "fiz12-momentum-kinetik-siralama": {
      tr: ["Kinetik enerji ile momentum arasındaki bağıntı: E = ½·m·v² = p² / (2m).", "Momentumlar eşit olduğundan kinetik enerji kütleyle ters orantılıdır: kütlesi küçük olanın kinetik enerjisi büyüktür.", "Kütleler {mK} kg, {mL} kg, {mM} kg; kinetik enerji sıralaması kütle sıralamasının tersidir (eşit kütlelerin enerjileri de eşittir)."],
      en: ["Kinetic energy and momentum are related by E = ½·m·v² = p² / (2m).", "With equal momenta the kinetic energy is inversely proportional to the mass: the lighter object has the larger kinetic energy.", "Masses {mK} kg, {mL} kg, {mM} kg; the energy order is the reverse of the mass order (equal masses have equal energies)."],
      de: ["Kinetische Energie und Impuls hängen über E = ½·m·v² = p² / (2m) zusammen.", "Bei gleichem Impuls ist die kinetische Energie umgekehrt proportional zur Masse: der leichtere Körper hat die größere Energie.", "Massen {mK} kg, {mL} kg, {mM} kg; die Energiereihenfolge ist die Umkehrung der Massenreihenfolge (gleiche Massen, gleiche Energien)."],
    },
  });
})();
