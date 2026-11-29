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

// ===================== BASİT HARMONİK HAREKET · ELEKTROSTATİK · FİZİK BİLİMİ · VEKTÖRLER =====================
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });
  const V = (q, right, wrong, why) => ({ q, right, wrong, why });
  const TRIG = T("(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)", "(sin 37° = cos 53° = 0.6; sin 53° = cos 37° = 0.8)", "(sin 37° = cos 53° = 0,6; sin 53° = cos 37° = 0,8)");
  const withTrig = (t) => ({ tr: t.tr + " " + TRIG.tr, en: t.en + " " + TRIG.en, de: t.de + " " + TRIG.de });
  const UNIT = T("birim", "units", "Einheiten");

  // ---------- basit harmonik hareket ----------
  add({
    id: "fiz12-bhh-max-ivme", topic: "bhh", grade: 12, level: 2,
    vars: { A: { values: [0.1, 0.2, 0.3, 0.5] }, T: { values: [0.5, 1, 2, 3] }, w: "6 / T", a: "w * w * A" },
    answer: "a", unit: "m/s²",
    distractors: ["w * A", "w * w * A / 2", "w * A * A", "2 * w * w * A"],
    text: T(
      "Bir yayın ucuna bağlı cisim, genliği {A} m ve periyodu {T} s olan basit harmonik hareket yapıyor. Cismin ivmesinin büyüklüğü en fazla kaç m/s² olur? (π = 3)",
      "An object on a spring performs simple harmonic motion with amplitude {A} m and period {T} s. What is the maximum magnitude of its acceleration in m/s²? (π = 3)",
      "Ein Körper an einer Feder führt eine harmonische Schwingung mit der Amplitude {A} m und der Periodendauer {T} s aus. Wie groß ist der Betrag seiner Beschleunigung höchstens in m/s²? (π = 3)",
    ),
  });

  add({
    id: "fiz12-sarkac-gezegen", topic: "bhh", grade: 12, level: 2,
    vars: { T: { values: [1, 1.5, 2, 3] }, k: { values: [0.25, 0.16, 0.36, 2.25, 4] }, T2: "T / sqrt(k)" },
    answer: "T2", unit: "s",
    distractors: ["T * sqrt(k)", "T / k", "T * k", "T"],
    text: T(
      "Dünya'da periyodu {T} s olan bir basit sarkaç, yüzeyindeki çekim ivmesi Dünya'dakinin {k} katı olan bir gezegene götürülüyor. Sarkacın boyu değişmediğine göre bu gezegendeki periyodu kaç s olur?",
      "A simple pendulum has a period of {T} s on Earth. It is taken to a planet whose surface gravity is {k} times that of the Earth. If its length does not change, what is its period on this planet in s?",
      "Ein Fadenpendel hat auf der Erde die Periodendauer {T} s. Es wird auf einen Planeten gebracht, dessen Fallbeschleunigung das {k}-Fache der irdischen beträgt. Wie groß ist seine Periodendauer dort in s, wenn die Länge gleich bleibt?",
    ),
  });

  add({
    id: "fiz12-bhh-yay-baglama", topic: "bhh", grade: 12, level: 3,
    vars: {
      m: { values: [0.5, 1, 2, 4] }, k: { values: [50, 100, 200, 400] }, n: { values: [2, 3, 4] }, par: { values: [0, 1] },
      Te: "6 * sqrt(if(par, m / (n * k), n * m / k))",
    },
    answer: "Te", unit: "s",
    distractors: ["6 * sqrt(if(par, n * m / k, m / (n * k)))", "6 * sqrt(m / k)", "3 * sqrt(if(par, m / (n * k), n * m / k))", "6 * n * sqrt(if(par, m / (n * k), n * m / k))"],
    text: T(
      "Yay sabiti {k} N/m olan {n} özdeş yay {if:par|paralel|seri} bağlanıyor ve oluşan sistemin ucuna {m} kg kütleli bir cisim asılıyor. Cisim düşey doğrultuda küçük genlikle titreştirildiğinde periyodu kaç s olur? (π = 3)",
      "{n} identical springs with spring constant {k} N/m are connected {if:par|in parallel|in series}, and an object of mass {m} kg is hung from the combination. What is the period in s when the object oscillates vertically with a small amplitude? (π = 3)",
      "{n} gleiche Federn mit der Federkonstante {k} N/m werden {if:par|parallel|in Reihe} geschaltet; daran hängt ein Körper der Masse {m} kg. Wie groß ist die Periodendauer in s, wenn er senkrecht mit kleiner Amplitude schwingt? (π = 3)",
    ),
  });

  add({
    id: "fiz12-bhh-yargi", topic: "bhh", grade: 12, level: 2,
    vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
    where: "s1 + s2 + s3 >= 1",
    statements: [
      { text: T("Cismin sürati {if:s1|denge konumunda|uç noktalarda} en büyüktür.", "The speed of the object is greatest {if:s1|at the equilibrium position|at the turning points}.", "Die Geschwindigkeit des Körpers ist {if:s1|in der Gleichgewichtslage|in den Umkehrpunkten} am größten."), truth: "s1" },
      { text: T("Cismin ivmesinin büyüklüğü {if:s2|uç noktalarda|denge konumunda} en büyüktür.", "The magnitude of its acceleration is greatest {if:s2|at the turning points|at the equilibrium position}.", "Der Betrag der Beschleunigung ist {if:s2|in den Umkehrpunkten|in der Gleichgewichtslage} am größten."), truth: "s2" },
      { text: T("Genlik iki katına çıkarılırsa periyot {if:s3|değişmez|iki katına çıkar}.", "If the amplitude is doubled, the period {if:s3|stays the same|doubles}.", "Wird die Amplitude verdoppelt, {if:s3|bleibt die Periodendauer gleich|verdoppelt sich die Periodendauer}."), truth: "s3" },
    ],
    text: T(
      "Sürtünmesiz yatay düzlemde bir yaya bağlı cisim, denge konumu etrafında basit harmonik hareket yapıyor. Buna göre,",
      "An object attached to a spring on a frictionless horizontal surface performs simple harmonic motion about its equilibrium position.",
      "Ein Körper an einer Feder führt auf einer reibungsfreien waagerechten Ebene eine harmonische Schwingung um seine Gleichgewichtslage aus.",
    ),
  });

  add({
    id: "fiz12-bhh-konum-hiz", topic: "bhh", grade: 12, level: 3,
    vars: {
      s: { min: 1, max: 5 },
      A: "pick(s, 5, 5, 10, 10, 13)", x: "pick(s, 3, 4, 6, 8, 5)", r: "pick(s, 4, 3, 8, 6, 12)",
      w: { values: [5, 10, 20] }, m: { values: [0.5, 1, 2] }, k: "w * w * m", v: "w * r / 100",
    },
    answer: "v", unit: "m/s",
    distractors: ["w * x / 100", "w * A / 100", "w * (A - x) / 100", "w * w * r / 100"],
    text: T(
      "Yay sabiti {k} N/m olan bir yaya bağlı {m} kg kütleli cisim, sürtünmesiz yatay düzlemde genliği {A} cm olan basit harmonik hareket yapıyor. Cisim denge konumundan {x} cm uzaktayken sürati kaç m/s olur?",
      "An object of mass {m} kg on a spring with spring constant {k} N/m performs simple harmonic motion with amplitude {A} cm on a frictionless horizontal surface. What is its speed in m/s when it is {x} cm from the equilibrium position?",
      "Ein Körper der Masse {m} kg an einer Feder mit {k} N/m schwingt auf einer reibungsfreien waagerechten Ebene harmonisch mit der Amplitude {A} cm. Wie schnell ist er in m/s, wenn er {x} cm von der Gleichgewichtslage entfernt ist?",
    ),
  });

  // ---------- elektrostatik ----------
  add({
    id: "fiz10-elektrostatik-kure-yaricap", topic: "elektrostatik", grade: 10, level: 2,
    vars: {
      qK: { values: [12, 18, 24, 30, -6, -12] }, qL: { values: [-6, 0, 6, 12, -18] },
      rK: { min: 1, max: 3 }, rL: { min: 1, max: 3 }, q2: "(qK + qL) * rL / (rK + rL)",
    },
    where: ["rK != rL", "qK + qL != 0"],
    answer: "q2", decimals: 1, unit: "μC",
    distractors: ["(qK + qL) / 2", "(qK + qL) * rK / (rK + rL)", "qK + qL", "qL"],
    text: T(
      "Yarıçapı {rK} cm olan iletken K küresinin yükü {qK} μC, yarıçapı {rL} cm olan iletken L küresinin yükü ise {qL} μC olarak ölçülüyor. Küreler birbirine dokundurulup ayrıldıktan sonra L küresinin yükü kaç μC olur? (Küreler çevredeki cisimlerden uzaktadır.)",
      "Conducting sphere K with radius {rK} cm carries a charge of {qK} μC, and conducting sphere L with radius {rL} cm carries {qL} μC. The spheres are brought into contact and then separated. What is the charge on L afterwards, in μC? (The spheres are far from other objects.)",
      "Die leitende Kugel K mit dem Radius {rK} cm trägt die Ladung {qK} μC, die leitende Kugel L mit dem Radius {rL} cm die Ladung {qL} μC. Die Kugeln werden berührt und wieder getrennt. Welche Ladung in μC trägt L danach? (Die Kugeln sind weit von anderen Körpern entfernt.)",
    ),
  });

  add({
    id: "fiz10-elektrostatik-ardisik-dokunma", topic: "elektrostatik", grade: 10, level: 2,
    vars: { q: { values: [64, 96, 128, -64, -96, -128] }, n: { values: [2, 3, 4] }, qs: "q / (2 ^ n)" },
    answer: "qs", unit: "μC",
    distractors: ["q / (n + 1)", "q / n", "q / (2 * n)", "q - q / (2 ^ n)"],
    text: T(
      "Yükü {q} μC olan iletken bir K küresi, kendisiyle özdeş ve yüksüz {n} iletken küreye sırayla tek tek dokundurulup ayrılıyor. Son durumda K küresinin yükü kaç μC olur?",
      "A conducting sphere K with charge {q} μC is touched, one after another, to {n} identical uncharged conducting spheres and separated each time. What is the final charge on K in μC?",
      "Eine leitende Kugel K mit der Ladung {q} μC wird nacheinander einzeln mit {n} gleichen, ungeladenen leitenden Kugeln berührt und jeweils wieder getrennt. Welche Ladung in μC trägt K am Ende?",
    ),
  });

  add({
    id: "fiz11-coulomb-denge-noktasi", topic: "elektrostatik", grade: 11, level: 3,
    vars: {
      s: { min: 1, max: 6 }, q1: "pick(s, 1, 4, 1, 4, 9, 9)", q2: "pick(s, 4, 1, 9, 9, 4, 1)",
      d: { values: [20, 30, 40, 60] }, x: "d * sqrt(q1) / (sqrt(q1) + sqrt(q2))",
    },
    answer: "x", decimals: 1, unit: "cm",
    distractors: ["d * q1 / (q1 + q2)", "d / 2", "d * sqrt(q2) / (sqrt(q1) + sqrt(q2))", "d * q2 / (q1 + q2)"],
    text: T(
      "Yükleri +{q1} μC ve +{q2} μC olan noktasal K ve L cisimleri aralarında {d} cm uzaklık olacak biçimde sabitleniyor. K ile L arasındaki doğru parçası üzerine yüklü üçüncü bir cisim konuyor. Bu cisme etki eden net elektriksel kuvvetin sıfır olması için cisim K cisminden kaç cm uzağa konmalıdır?",
      "Point charges K (+{q1} μC) and L (+{q2} μC) are fixed {d} cm apart. A third charged object is placed on the segment between K and L. How far from K, in cm, must it be placed so that the net electric force on it is zero?",
      "Die Punktladungen K (+{q1} μC) und L (+{q2} μC) sind im Abstand {d} cm fest angebracht. Ein dritter geladener Körper wird auf die Strecke zwischen K und L gebracht. In welchem Abstand von K in cm muss er liegen, damit die resultierende elektrische Kraft auf ihn null ist?",
    ),
  });

  add({
    id: "fiz10-elektrostatik-yargi", topic: "elektrostatik", grade: 10, level: 2,
    vars: { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } },
    where: "s1 + s2 + s3 >= 1",
    statements: [
      { text: T("Sürtünme sırasında tarak ile kumaş arasında {if:s1|elektron|proton} alışverişi olur.", "During rubbing, {if:s1|electrons|protons} are transferred between the comb and the cloth.", "Beim Reiben werden zwischen Kamm und Tuch {if:s1|Elektronen|Protonen} übertragen."), truth: "s1" },
      { text: T("Ayrıldıktan sonra tarak ile kumaşın yükleri {if:s2|eşit büyüklükte ve zıt işaretlidir|eşit büyüklükte ve aynı işaretlidir}.", "After separation the charges of the comb and the cloth are {if:s2|equal in size and opposite in sign|equal in size and of the same sign}.", "Nach dem Trennen sind die Ladungen von Kamm und Tuch {if:s2|gleich groß und entgegengesetzt|gleich groß und gleichnamig}."), truth: "s2" },
      { text: T("Tarak yalıtkan olduğundan kazandığı yük {if:s3|sürtülen bölgede kalır|tarağın tüm yüzeyine düzgün olarak dağılır}.", "Since the comb is an insulator, the charge it gains {if:s3|stays in the rubbed region|spreads evenly over its whole surface}.", "Da der Kamm ein Isolator ist, {if:s3|bleibt seine Ladung an der geriebenen Stelle|verteilt sich seine Ladung gleichmäßig über die ganze Oberfläche}."), truth: "s3" },
    ],
    text: T(
      "Yüksüz plastik bir tarak, yüksüz yünlü bir kumaşa sürtülüp kumaştan ayrılıyor. Buna göre,",
      "An uncharged plastic comb is rubbed with an uncharged woollen cloth and then separated from it.",
      "Ein ungeladener Plastikkamm wird an einem ungeladenen Wolltuch gerieben und dann davon getrennt.",
    ),
  });

  add({
    id: "fiz10-kavram-elektroskop", topic: "elektrostatik", grade: 10, level: 2,
    bank: [
      V(T("Yüksüz bir elektroskobun topuzuna, dokundurmadan pozitif yüklü bir çubuk yaklaştırılıyor. Bu sırada elektroskobun yaprakları için ne söylenebilir?", "A positively charged rod is brought near the knob of an uncharged electroscope without touching it. What happens to the leaves?", "Einem ungeladenen Elektroskop wird ein positiv geladener Stab genähert, ohne den Knopf zu berühren. Was geschieht mit den Blättchen?"),
        T("Yapraklar pozitif yüklenir ve açılır; topuz negatif yüklenir", "The leaves become positive and spread apart; the knob becomes negative", "Die Blättchen werden positiv und spreizen sich; der Knopf wird negativ"),
        [T("Yapraklar negatif yüklenir ve açılır", "The leaves become negative and spread apart", "Die Blättchen werden negativ und spreizen sich"), T("Yapraklar yüksüz kalır, hiç hareket etmez", "The leaves stay uncharged and do not move", "Die Blättchen bleiben ungeladen und bewegen sich nicht"), T("Çubuktan elektroskoba proton geçer", "Protons move from the rod to the electroscope", "Protonen fließen vom Stab zum Elektroskop"), T("Elektroskobun toplam yükü pozitif olur", "The total charge of the electroscope becomes positive", "Die Gesamtladung des Elektroskops wird positiv")],
        T("Etki ile elektriklenme: Pozitif çubuk elektroskoptaki serbest elektronları topuza çeker. Topuz negatif, yapraklar pozitif yüklenir ve aynı işaretli yapraklar birbirini iter. Dokunma olmadığı için elektroskobun toplam yükü sıfır kalır; çubuk uzaklaştırılınca yapraklar kapanır.",
          "Charging by induction: the positive rod attracts free electrons to the knob. The knob becomes negative, the leaves positive, and the like-charged leaves repel. Nothing touches, so the total charge stays zero; when the rod is removed the leaves close.",
          "Influenz: Der positive Stab zieht freie Elektronen zum Knopf. Der Knopf wird negativ, die Blättchen positiv, und die gleichnamig geladenen Blättchen stoßen sich ab. Ohne Berührung bleibt die Gesamtladung null; entfernt man den Stab, fallen die Blättchen zusammen.")),
      V(T("Negatif yüklü bir elektroskobun yaprakları açıktır. Topuza pozitif yüklü bir çubuk dokundurmadan yaklaştırıldığında yapraklar biraz kapanıyor. Buna göre aşağıdakilerden hangisi doğrudur?", "The leaves of a negatively charged electroscope are spread apart. When a positively charged rod is brought near the knob without touching it, the leaves close a little. Which statement is true?", "Die Blättchen eines negativ geladenen Elektroskops sind gespreizt. Nähert man dem Knopf einen positiv geladenen Stab, ohne ihn zu berühren, gehen die Blättchen etwas zusammen. Was gilt?"),
        T("Yaprakların negatif yükünün bir kısmı topuza çekilmiştir", "Part of the negative charge of the leaves has been drawn up to the knob", "Ein Teil der negativen Ladung der Blättchen wurde zum Knopf gezogen"),
        [T("Çubuktan elektroskoba pozitif yük geçmiştir", "Positive charge has moved from the rod to the electroscope", "Positive Ladung ist vom Stab auf das Elektroskop übergegangen"), T("Elektroskobun toplam yükü azalmıştır", "The total charge of the electroscope has decreased", "Die Gesamtladung des Elektroskops hat abgenommen"), T("Yapraklar pozitif yüklenmiştir", "The leaves have become positive", "Die Blättchen sind positiv geworden"), T("Elektroskop topraklanmıştır", "The electroscope has been earthed", "Das Elektroskop wurde geerdet")],
        T("Pozitif çubuk elektroskoptaki elektronların bir kısmını topuza çeker; yapraklardaki negatif yük azalır ve yapraklar birbirini daha az iterek biraz kapanır. Dokunma olmadığından toplam yük değişmez.",
          "The positive rod pulls some of the electrons up to the knob; the negative charge on the leaves decreases, they repel less and close a little. Nothing touches, so the total charge does not change.",
          "Der positive Stab zieht einen Teil der Elektronen zum Knopf; die negative Ladung der Blättchen nimmt ab, sie stoßen sich weniger ab und gehen etwas zusammen. Ohne Berührung bleibt die Gesamtladung gleich.")),
      V(T("Pozitif yüklü bir elektroskobun topuzuna parmakla dokunuluyor (topraklama). Bu sırada ne olur?", "The knob of a positively charged electroscope is touched with a finger (earthing). What happens?", "Der Knopf eines positiv geladenen Elektroskops wird mit dem Finger berührt (Erdung). Was geschieht?"),
        T("Topraktan elektroskoba elektron geçer, elektroskop yüksüzleşir ve yapraklar kapanır", "Electrons flow from the earth to the electroscope, it becomes neutral and the leaves close", "Elektronen fließen von der Erde zum Elektroskop, es wird neutral und die Blättchen fallen zusammen"),
        [T("Elektroskoptan toprağa proton geçer ve yapraklar kapanır", "Protons flow from the electroscope to the earth and the leaves close", "Protonen fließen vom Elektroskop zur Erde und die Blättchen fallen zusammen"), T("Elektroskobun yükü iki katına çıkar ve yapraklar daha çok açılır", "The electroscope's charge doubles and the leaves spread further", "Die Ladung verdoppelt sich und die Blättchen spreizen sich weiter"), T("Elektroskop negatif yüklenir, yapraklar açık kalır", "The electroscope becomes negative and the leaves stay apart", "Das Elektroskop wird negativ und die Blättchen bleiben gespreizt"), T("Hiçbir şey olmaz; insan vücudu yalıtkandır", "Nothing happens; the human body is an insulator", "Nichts geschieht; der menschliche Körper ist ein Isolator")],
        T("İnsan vücudu üzerinden elektroskop toprağa bağlanır. Pozitif yüklü (elektron eksiği olan) elektroskoba topraktan elektron akar ve elektroskop yüksüz kalır; yapraklar kapanır. Katılarda hareket eden yükler elektronlardır, protonlar yer değiştirmez.",
          "Through the body the electroscope is connected to the earth. Electrons flow from the earth to the positively charged (electron-deficient) electroscope until it is neutral; the leaves close. In solids the moving charges are electrons; protons do not move.",
          "Über den Körper wird das Elektroskop geerdet. Zum positiv geladenen Elektroskop (Elektronenmangel) fließen Elektronen aus der Erde, bis es neutral ist; die Blättchen fallen zusammen. In Festkörpern bewegen sich Elektronen, keine Protonen.")),
    ],
  });

  // ---------- fizik bilimi ----------
  add({
    id: "fiz9-bilim-birim-donusum", topic: "bilim", grade: 9, level: 1,
    vars: { v: { values: [18, 36, 54, 72, 90, 108, 144] }, ms: "v / 3.6" },
    answer: "ms", unit: "m/s",
    distractors: ["v * 3.6", "v / 36", "v * 1000 / 60", "v / 60"],
    text: T(
      "Bir otomobilin hız göstergesi {v} km/sa değerini gösteriyor. Otomobilin bu sürati kaç m/s'dir?",
      "A car's speedometer shows {v} km/h. What is this speed in m/s?",
      "Der Tacho eines Autos zeigt {v} km/h. Wie groß ist diese Geschwindigkeit in m/s?",
    ),
  });

  add({
    id: "fiz9-kavram-bilim-yontem", topic: "bilim", grade: 9, level: 1,
    bank: [
      V(T("Bir öğrenci, bir topun bırakıldığı yüksekliğin, topun yerden sıçrama yüksekliğine etkisini araştırıyor. Hep aynı topu ve aynı zemini kullanıyor; bırakma yüksekliğini değiştirip sıçrama yüksekliğini ölçüyor. Bu deneyde bağımlı değişken hangisidir?", "A student investigates how the drop height of a ball affects how high it bounces. The same ball and floor are always used; the drop height is varied and the bounce height measured. What is the dependent variable?", "Eine Schülerin untersucht, wie die Fallhöhe eines Balls seine Rücksprunghöhe beeinflusst. Sie verwendet immer denselben Ball und Boden, ändert die Fallhöhe und misst die Rücksprunghöhe. Was ist die abhängige Variable?"),
        T("Topun sıçrama yüksekliği", "The bounce height of the ball", "Die Rücksprunghöhe des Balls"),
        [T("Topun bırakıldığı yükseklik", "The drop height of the ball", "Die Fallhöhe des Balls"), T("Topun kütlesi", "The mass of the ball", "Die Masse des Balls"), T("Zeminin cinsi", "The type of floor", "Die Art des Bodens"), T("Deneyin yapıldığı gün", "The day of the experiment", "Der Tag des Versuchs")],
        T("Araştırmacının bilerek değiştirdiği büyüklük bağımsız değişkendir (bırakma yüksekliği). Buna bağlı olarak değişen ve ölçülen büyüklük bağımlı değişkendir (sıçrama yüksekliği). Top ve zemin gibi sabit tutulanlar kontrol değişkenleridir.",
          "The quantity the researcher deliberately changes is the independent variable (drop height). The quantity that changes in response and is measured is the dependent variable (bounce height). Things kept the same, like the ball and the floor, are control variables.",
          "Die bewusst veränderte Größe ist die unabhängige Variable (Fallhöhe). Die Größe, die sich dadurch ändert und gemessen wird, ist die abhängige Variable (Rücksprunghöhe). Konstant gehaltene Größen wie Ball und Boden sind Kontrollvariablen.")),
      V(T("Bilimsel bilgiyle ilgili aşağıdakilerden hangisi doğrudur?", "Which statement about scientific knowledge is true?", "Welche Aussage über naturwissenschaftliches Wissen ist richtig?"),
        T("Yeni kanıtlar ortaya çıktığında değişebilir", "It can change when new evidence appears", "Es kann sich ändern, wenn neue Belege auftauchen"),
        [T("Yeterince kanıtlanan bir teori zamanla yasaya dönüşür", "A theory that is proven well enough eventually becomes a law", "Eine gut genug bewiesene Theorie wird mit der Zeit zum Gesetz"), T("Kesindir ve hiçbir zaman değişmez", "It is certain and never changes", "Es ist sicher und ändert sich nie"), T("Çok sayıda deneyle desteklenen bir hipotez kesin doğru olur", "A hypothesis supported by many experiments becomes certainly true", "Eine durch viele Versuche gestützte Hypothese ist sicher wahr"), T("Yalnızca deneyle elde edilir; gözlem ve model kullanılmaz", "It comes only from experiments; observation and models are not used", "Es entsteht nur durch Experimente; Beobachtungen und Modelle werden nicht genutzt")],
        T("Bilimsel bilgi kanıta dayanır ama kesin değildir; yeni gözlemler eski açıklamaları değiştirebilir. Yasa bir olgunun nasıl gerçekleştiğini (çoğu zaman matematiksel bir ilişkiyle) betimler, teori ise nedenini açıklar. Bunlar farklı türde bilgilerdir; teori yasaya dönüşmez.",
          "Scientific knowledge is based on evidence but is not certain; new observations can change older explanations. A law describes how something happens (often as a mathematical relation), a theory explains why. They are different kinds of knowledge; a theory does not turn into a law.",
          "Naturwissenschaftliches Wissen beruht auf Belegen, ist aber nicht endgültig; neue Beobachtungen können ältere Erklärungen ändern. Ein Gesetz beschreibt, wie etwas geschieht (oft als mathematische Beziehung), eine Theorie erklärt, warum. Es sind verschiedene Arten von Wissen; eine Theorie wird nicht zum Gesetz.")),
      V(T("Bir araştırmacı, çok düşük sıcaklıklarda bazı metallerin elektriksel direncinin sıfıra inmesini (süper iletkenliği) inceliyor. Bu araştırmacı fiziğin en çok hangi alt alanında çalışmaktadır?", "A researcher studies how the electrical resistance of some metals drops to zero at very low temperatures (superconductivity). Which branch of physics does this research mainly belong to?", "Eine Forscherin untersucht, wie der elektrische Widerstand mancher Metalle bei sehr tiefen Temperaturen auf null fällt (Supraleitung). Zu welchem Teilgebiet der Physik gehört das vor allem?"),
        T("Katıhal (yoğun madde) fiziği", "Solid-state (condensed matter) physics", "Festkörperphysik"),
        [T("Optik", "Optics", "Optik"), T("Mekanik", "Mechanics", "Mechanik"), T("Nükleer fizik", "Nuclear physics", "Kernphysik"), T("Akışkanlar mekaniği", "Fluid mechanics", "Strömungsmechanik")],
        T("Katıhal fiziği katı maddelerin elektriksel, manyetik ve ısıl özelliklerini atom ve elektron düzeyinde inceler; yarı iletkenler ve süper iletkenler bu alanın konusudur. Optik ışığı, nükleer fizik çekirdeği, mekanik ise kuvvet ve hareketi inceler.",
          "Solid-state physics studies the electrical, magnetic and thermal properties of solids at the level of atoms and electrons; semiconductors and superconductors belong here. Optics studies light, nuclear physics the nucleus, mechanics force and motion.",
          "Die Festkörperphysik untersucht elektrische, magnetische und thermische Eigenschaften fester Stoffe auf der Ebene von Atomen und Elektronen; Halbleiter und Supraleiter gehören dazu. Die Optik untersucht Licht, die Kernphysik den Atomkern, die Mechanik Kraft und Bewegung.")),
    ],
  });

  add({
    id: "fiz9-kavram-olcum-hata", topic: "bilim", grade: 9, level: 2,
    bank: [
      V(T("Bir öğrenci masanın boyunu aynı cetvelle beş kez ölçüyor. Sonuçlar birbirine çok yakın, ancak hepsi gerçek değerden yaklaşık 2 cm fazla. Bu ölçümler için ne söylenebilir?", "A student measures the length of a table five times with the same ruler. The results are very close to each other but all about 2 cm larger than the true value. What can be said about these measurements?", "Ein Schüler misst die Länge eines Tisches fünfmal mit demselben Lineal. Die Ergebnisse liegen sehr nah beieinander, sind aber alle etwa 2 cm größer als der wahre Wert. Was gilt für diese Messungen?"),
        T("Kesinliği yüksek, doğruluğu düşüktür; sistematik bir hata vardır", "They are precise but not accurate; there is a systematic error", "Sie sind präzise, aber nicht richtig; es gibt einen systematischen Fehler"),
        [T("Doğruluğu yüksek, kesinliği düşüktür", "They are accurate but not precise", "Sie sind richtig, aber nicht präzise"), T("Hem doğruluğu hem kesinliği yüksektir", "They are both accurate and precise", "Sie sind richtig und präzise"), T("Yalnızca rastgele hata vardır; ölçüm sayısı artırılırsa hata kaybolur", "There is only random error; it disappears if more measurements are made", "Es gibt nur zufällige Fehler; sie verschwinden bei mehr Messungen"), T("Hiç hata yoktur", "There is no error at all", "Es gibt überhaupt keinen Fehler")],
        T("Sonuçların birbirine yakın olması kesinliğin (tekrarlanabilirliğin), gerçek değere yakın olması doğruluğun ölçüsüdür. Hepsinin aynı yönde ve aynı miktarda kayması sistematik hatadır (örneğin cetvelin ucu aşınmıştır); ölçümü tekrarlamak bu hatayı gidermez.",
          "Results close to each other mean high precision; results close to the true value mean high accuracy. A shift of all results in the same direction by the same amount is a systematic error (e.g. a worn ruler end); repeating the measurement does not remove it.",
          "Nah beieinanderliegende Ergebnisse bedeuten hohe Präzision, Nähe zum wahren Wert hohe Richtigkeit. Eine Verschiebung aller Werte in dieselbe Richtung um denselben Betrag ist ein systematischer Fehler (z. B. abgenutzter Linealanfang); Wiederholen beseitigt ihn nicht.")),
      V(T("Ölçümlerdeki rastgele hataların etkisini azaltmak için en uygun yöntem hangisidir?", "What is the best way to reduce the effect of random errors in measurements?", "Wie verringert man den Einfluss zufälliger Messfehler am besten?"),
        T("Ölçümü birçok kez tekrarlayıp ortalamasını almak", "Repeat the measurement many times and take the average", "Die Messung oft wiederholen und den Mittelwert bilden"),
        [T("Tek bir ölçüm yapıp sonucu çok basamakla yazmak", "Make one measurement and write it with many digits", "Einmal messen und das Ergebnis mit vielen Stellen angeben"), T("Yalnızca en büyük sonucu kaydetmek", "Record only the largest result", "Nur das größte Ergebnis notieren"), T("Ölçüm birimini değiştirmek", "Change the unit of measurement", "Die Maßeinheit wechseln"), T("Sonuçlardan beklentiye uymayanları silmek", "Delete the results that do not match expectations", "Ergebnisse streichen, die nicht zur Erwartung passen")],
        T("Rastgele hatalar ölçümü bazen büyük bazen küçük yönde etkiler; çok sayıda ölçümün ortalamasında bu sapmalar birbirini büyük ölçüde götürür. Sonucu çok basamakla yazmak doğruluğu artırmaz; beklentiye uymayan verileri gerekçesiz silmek bilimsel değildir.",
          "Random errors push a measurement sometimes up and sometimes down; in the average of many measurements these deviations largely cancel. Writing more digits does not improve accuracy, and deleting unexpected data without reason is not scientific.",
          "Zufällige Fehler verschieben Messwerte mal nach oben, mal nach unten; im Mittelwert vieler Messungen heben sie sich weitgehend auf. Mehr Stellen machen das Ergebnis nicht genauer, und unerwartete Daten grundlos zu streichen ist unwissenschaftlich.")),
      V(T("Sıfır ayarı bozuk bir terazi, her ölçümde gerçek değerden 20 g fazla gösteriyor. Bu hata hangi türdendir?", "A balance with a faulty zero setting always reads 20 g more than the true value. What kind of error is this?", "Eine Waage mit verstelltem Nullpunkt zeigt bei jeder Messung 20 g zu viel an. Welche Art von Fehler ist das?"),
        T("Sistematik hata", "Systematic error", "Systematischer Fehler"),
        [T("Rastgele hata", "Random error", "Zufälliger Fehler"), T("Okuma (paralaks) hatası", "Reading (parallax) error", "Ablesefehler (Parallaxe)"), T("Yuvarlama hatası", "Rounding error", "Rundungsfehler"), T("Hata yoktur; terazi kesin sonuç verir", "There is no error; the balance gives exact results", "Kein Fehler; die Waage misst exakt")],
        T("Her ölçümü aynı yönde ve aynı miktarda etkileyen hata sistematik hatadır. Alet ayarlanarak (sıfır ayarı yapılarak) ya da sonuçlardan 20 g çıkarılarak düzeltilebilir; ölçümü tekrarlamak bu hatayı azaltmaz.",
          "An error that shifts every measurement in the same direction by the same amount is a systematic error. It is fixed by adjusting the instrument (zeroing it) or by subtracting 20 g; repeating the measurement does not reduce it.",
          "Ein Fehler, der jede Messung in gleicher Richtung um denselben Betrag verschiebt, ist systematisch. Man behebt ihn durch Justieren (Nullpunkt einstellen) oder Abziehen von 20 g; Wiederholen verringert ihn nicht.")),
    ],
  });

  // ---------- vektörler ----------
  add({
    id: "fiz9-vektor-bileske-aci", topic: "vektor", grade: 9, level: 2,
    vars: {
      s: { min: 1, max: 6 }, kk: { values: [1, 2] },
      a: "kk * pick(s, 6, 5, 3, 7, 3, 8)", b: "kk * pick(s, 8, 8, 5, 8, 8, 15)",
      th: "pick(s, 90, 120, 60, 60, 120, 90)", R: "kk * pick(s, 10, 7, 7, 13, 7, 17)",
    },
    answer: "R", unit: "N",
    distractors: ["a + b", "abs(a - b)", "sqrt(a * a + b * b)", "sqrt(a * a + b * b - 2 * a * b * cos(th))"],
    text: T(
      "Aynı noktaya etki eden {a} N ve {b} N büyüklüğündeki iki kuvvet arasındaki açı {th}° olduğuna göre bileşke kuvvetin büyüklüğü kaç N olur? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
      "Two forces of {a} N and {b} N act on the same point, with an angle of {th}° between them. What is the magnitude of the resultant force in N? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
      "Zwei Kräfte von {a} N und {b} N greifen im selben Punkt an und schließen den Winkel {th}° ein. Wie groß ist die resultierende Kraft in N? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
    ),
  });

  add({
    id: "fiz9-vektor-bilesenler", topic: "vektor", grade: 9, level: 1,
    vars: { F: { values: [10, 20, 25, 50, 100] }, ang: { values: [37, 53] }, ax: { values: [0, 1] } },
    answer: "F * if(ax, if(ang == 37, 0.8, 0.6), if(ang == 37, 0.6, 0.8))", unit: "N",
    distractors: ["F * if(ax, if(ang == 37, 0.6, 0.8), if(ang == 37, 0.8, 0.6))", "F", "F / 2", "F * 1.4"],
    text: withTrig(T(
      "Büyüklüğü {F} N olan bir kuvvet, +x ekseniyle {ang}° açı yapacak biçimde birinci bölgeye doğru uygulanıyor. Kuvvetin {if:ax|x|y} bileşeninin büyüklüğü kaç N olur?",
      "A force of {F} N points into the first quadrant at an angle of {ang}° to the +x axis. What is the magnitude of its {if:ax|x|y} component in N?",
      "Eine Kraft von {F} N zeigt in den ersten Quadranten und schließt mit der +x-Achse den Winkel {ang}° ein. Wie groß ist ihre {if:ax|x|y}-Komponente in N?",
    )),
  });

  add({
    id: "fiz11-vektor-iki-ip-denge", topic: "vektor", grade: 11, level: 3,
    vars: { W: { values: [50, 100, 150, 200, 250, 300] }, ang: { values: [37, 53] }, T: "W * if(ang == 37, 0.6, 0.8)" },
    answer: "T", unit: "N",
    distractors: ["W * if(ang == 37, 0.8, 0.6)", "W / 2", "W", "W * if(ang == 37, 0.75, 4 / 3)"],
    text: withTrig(T(
      "Ağırlığı {W} N olan bir lamba, tavana bağlı iki iple asılı olarak dengede duruyor. İplerden biri yatayla 37°, diğeri 53° açı yapıyor; ipler birbirine diktir. Yatayla {ang}° açı yapan ipteki gerilme kuvveti kaç N olur?",
      "A lamp of weight {W} N hangs in equilibrium from two ropes attached to the ceiling. One rope makes 37° with the horizontal, the other 53°; the ropes are perpendicular to each other. What is the tension in N in the rope at {ang}° to the horizontal?",
      "Eine Lampe mit der Gewichtskraft {W} N hängt im Gleichgewicht an zwei an der Decke befestigten Seilen. Ein Seil bildet mit der Waagerechten 37°, das andere 53°; die Seile stehen senkrecht aufeinander. Wie groß ist die Seilkraft in N im Seil, das {ang}° mit der Waagerechten bildet?",
    )),
  });

  add({
    id: "fiz9-vektor-fark", topic: "vektor", grade: 9, level: 2,
    vars: {
      s: { min: 1, max: 6 }, kk: { values: [1, 2] },
      a: "kk * pick(s, 5, 3, 7, 3, 6, 8)", b: "kk * pick(s, 8, 5, 8, 8, 8, 15)",
      th: "pick(s, 60, 120, 120, 60, 90, 90)", D: "kk * pick(s, 7, 7, 13, 7, 10, 17)",
    },
    answer: "D", unit: UNIT,
    distractors: ["sqrt(a * a + b * b + 2 * a * b * cos(th))", "abs(a - b)", "a + b", "b - a / 2"],
    text: T(
      "Aralarındaki açı {th}° olan A ve B vektörlerinin büyüklükleri |A| = {a} birim ve |B| = {b} birimdir. A − B vektörünün büyüklüğü kaç birimdir? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
      "Vectors A and B have magnitudes |A| = {a} units and |B| = {b} units, and the angle between them is {th}°. What is the magnitude of A − B in units? (cos 60° = 0.5; cos 90° = 0; cos 120° = −0.5)",
      "Die Vektoren A und B haben die Beträge |A| = {a} Einheiten und |B| = {b} Einheiten und schließen den Winkel {th}° ein. Wie groß ist der Betrag von A − B in Einheiten? (cos 60° = 0,5; cos 90° = 0; cos 120° = −0,5)",
    ),
  });

  add({
    id: "fiz9-vektor-bileske-siralama", topic: "vektor", grade: 9, level: 2,
    vars: { a: { values: [3, 4, 5, 6] }, tK: { values: [0, 60, 90, 120] }, tL: { values: [0, 60, 90, 120] }, tM: { values: [0, 60, 90, 120] } },
    where: "tK != tL && tL != tM && tK != tM",
    items: { K: "sqrt(2 + 2 * cos(tK))", L: "sqrt(2 + 2 * cos(tL))", M: "sqrt(2 + 2 * cos(tM))" },
    symbol: "R",
    text: T(
      "K, L ve M durumlarının her birinde büyüklüğü {a} N olan iki kuvvet aynı noktaya uygulanıyor. Kuvvetler arasındaki açı K durumunda {tK}°, L durumunda {tL}° ve M durumunda {tM}° olduğuna göre bileşke kuvvetlerin büyüklükleri R<sub>K</sub>, R<sub>L</sub> ve R<sub>M</sub> arasındaki ilişki nedir?",
      "In each of the cases K, L and M, two forces of {a} N act on the same point. The angle between the forces is {tK}° in K, {tL}° in L and {tM}° in M. How are the magnitudes of the resultants R<sub>K</sub>, R<sub>L</sub> and R<sub>M</sub> related?",
      "In den Fällen K, L und M greifen jeweils zwei Kräfte von {a} N im selben Punkt an. Der Winkel zwischen ihnen beträgt in K {tK}°, in L {tL}° und in M {tM}°. Wie verhalten sich die Beträge der Resultierenden R<sub>K</sub>, R<sub>L</sub> und R<sub>M</sub>?",
    ),
  });

  QB.solve({
    "fiz12-bhh-max-ivme": {
      tr: ["Açısal frekans: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "Geri çağırıcı ivme uzanımla orantılıdır (a = −ω²·x); en büyük değerini uç noktada (x = A) alır: a<sub>maks</sub> = ω²·A.", "a<sub>maks</sub> = {w:2}² · {A} = {a:2} m/s². (ω·A = {=w*A:2} m/s ise en büyük sürattir; ikisi karıştırılmamalı.)"],
      en: ["Angular frequency: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "The restoring acceleration is proportional to the displacement (a = −ω²·x); it is largest at the turning point (x = A): a<sub>max</sub> = ω²·A.", "a<sub>max</sub> = {w:2}² · {A} = {a:2} m/s². (ω·A = {=w*A:2} m/s is the maximum speed; do not mix them up.)"],
      de: ["Kreisfrequenz: ω = 2π / T = 2 · 3 / {T} = {w:2} rad/s.", "Die rücktreibende Beschleunigung ist proportional zur Auslenkung (a = −ω²·x); sie ist im Umkehrpunkt (x = A) am größten: a<sub>max</sub> = ω²·A.", "a<sub>max</sub> = {w:2}² · {A} = {a:2} m/s². (ω·A = {=w*A:2} m/s ist die größte Geschwindigkeit; nicht verwechseln.)"],
    },
    "fiz12-sarkac-gezegen": {
      tr: ["Basit sarkacın periyodu T = 2π·√(L / g); periyot √g ile ters orantılıdır, kütleye ve küçük açılarda genliğe bağlı değildir.", "T' / T = √(g / g') = √(1 / {k}).", "T' = {T} / √{k} = {T2:2} s. (Çekim ivmesi büyürse sarkaç hızlanır, periyot küçülür.)"],
      en: ["The period of a simple pendulum is T = 2π·√(L / g); it is inversely proportional to √g and does not depend on the mass or (for small angles) the amplitude.", "T' / T = √(g / g') = √(1 / {k}).", "T' = {T} / √{k} = {T2:2} s. (Stronger gravity makes the pendulum swing faster, so the period gets shorter.)"],
      de: ["Die Periodendauer eines Fadenpendels ist T = 2π·√(L / g); sie ist umgekehrt proportional zu √g und hängt nicht von der Masse und (bei kleinen Winkeln) nicht von der Amplitude ab.", "T' / T = √(g / g') = √(1 / {k}).", "T' = {T} / √{k} = {T2:2} s. (Größere Fallbeschleunigung → schnellere Schwingung, kürzere Periodendauer.)"],
    },
    "fiz12-bhh-yay-baglama": {
      tr: ["{if:par|Paralel bağlı yaylarda yay sabitleri toplanır: k<sub>eş</sub> = {n} · {k} = {=n*k} N/m.|Seri bağlı yaylarda 1/k<sub>eş</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> + … olur; özdeş yaylar için k<sub>eş</sub> = {k} / {n} = {=k/n:2} N/m.}", "Yay–kütle sisteminin periyodu: T = 2π·√(m / k<sub>eş</sub>); çekim ivmesine bağlı değildir.", "T = 2 · 3 · √({m} / {=if(par, n*k, k/n):2}) = {Te:2} s."],
      en: ["{if:par|For springs in parallel the spring constants add: k<sub>eq</sub> = {n} · {k} = {=n*k} N/m.|For springs in series 1/k<sub>eq</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> + …; for identical springs k<sub>eq</sub> = {k} / {n} = {=k/n:2} N/m.}", "Period of a mass–spring system: T = 2π·√(m / k<sub>eq</sub>); it does not depend on gravity.", "T = 2 · 3 · √({m} / {=if(par, n*k, k/n):2}) = {Te:2} s."],
      de: ["{if:par|Bei Parallelschaltung addieren sich die Federkonstanten: k<sub>ges</sub> = {n} · {k} = {=n*k} N/m.|Bei Reihenschaltung gilt 1/k<sub>ges</sub> = 1/k<sub>1</sub> + 1/k<sub>2</sub> + …; für gleiche Federn k<sub>ges</sub> = {k} / {n} = {=k/n:2} N/m.}", "Periodendauer des Federpendels: T = 2π·√(m / k<sub>ges</sub>); sie hängt nicht von g ab.", "T = 2 · 3 · √({m} / {=if(par, n*k, k/n):2}) = {Te:2} s."],
    },
    "fiz12-bhh-yargi": {
      tr: ["Basit harmonik harekette ivme uzanımla orantılıdır (a = −ω²·x), sürat ise denge konumunda en büyük, uç noktalarda sıfırdır.", "I. yargı: Sürat denge konumunda en büyüktür → {if:s1|doğru|yanlış}. II. yargı: İvmenin büyüklüğü uzanımın en büyük olduğu uç noktalarda en büyüktür → {if:s2|doğru|yanlış}.", "III. yargı: Periyot T = 2π·√(m / k) genliğe bağlı değildir → {if:s3|doğru|yanlış}."],
      en: ["In simple harmonic motion the acceleration is proportional to the displacement (a = −ω²·x); the speed is greatest at equilibrium and zero at the turning points.", "Statement I: the speed is greatest at equilibrium → {if:s1|true|false}. Statement II: the acceleration is greatest at the turning points, where the displacement is largest → {if:s2|true|false}.", "Statement III: the period T = 2π·√(m / k) does not depend on the amplitude → {if:s3|true|false}."],
      de: ["Bei der harmonischen Schwingung ist die Beschleunigung proportional zur Auslenkung (a = −ω²·x); die Geschwindigkeit ist in der Gleichgewichtslage am größten und in den Umkehrpunkten null.", "Aussage I: Die Geschwindigkeit ist in der Gleichgewichtslage am größten → {if:s1|richtig|falsch}. Aussage II: Die Beschleunigung ist in den Umkehrpunkten (größte Auslenkung) am größten → {if:s2|richtig|falsch}.", "Aussage III: Die Periodendauer T = 2π·√(m / k) hängt nicht von der Amplitude ab → {if:s3|richtig|falsch}."],
    },
    "fiz12-bhh-konum-hiz": {
      tr: ["Mekanik enerji korunur: ½·k·A² = ½·k·x² + ½·m·v² → v = √(k / m)·√(A² − x²).", "√(k / m) = √({k} / {m}) = {w} rad/s; A = {=A/100} m, x = {=x/100} m.", "v = {w} · √({=A/100}² − {=x/100}²) = {w} · {=r/100} = {v:2} m/s."],
      en: ["Mechanical energy is conserved: ½·k·A² = ½·k·x² + ½·m·v² → v = √(k / m)·√(A² − x²).", "√(k / m) = √({k} / {m}) = {w} rad/s; A = {=A/100} m, x = {=x/100} m.", "v = {w} · √({=A/100}² − {=x/100}²) = {w} · {=r/100} = {v:2} m/s."],
      de: ["Die mechanische Energie bleibt erhalten: ½·k·A² = ½·k·x² + ½·m·v² → v = √(k / m)·√(A² − x²).", "√(k / m) = √({k} / {m}) = {w} rad/s; A = {=A/100} m, x = {=x/100} m.", "v = {w} · √({=A/100}² − {=x/100}²) = {w} · {=r/100} = {v:2} m/s."],
    },
    "fiz10-elektrostatik-kure-yaricap": {
      tr: ["Dokunan iletkenler aynı potansiyele gelinceye kadar yük alışverişi yapar. Küre için V = k·q / r olduğundan q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>: yük yarıçapla orantılı paylaşılır.", "Toplam yük korunur: q<sub>K</sub>' + q<sub>L</sub>' = {qK} + ({qL}) = {=qK+qL} μC.", "q<sub>L</sub>' = {=qK+qL} · {rL} / ({rK} + {rL}) = {q2:1} μC. (Sık hata: yükü eşit paylaştırmak; bu yalnız özdeş kürelerde doğrudur.)"],
      en: ["Touching conductors exchange charge until they are at the same potential. For a sphere V = k·q / r, so q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>: the charge is shared in proportion to the radii.", "Total charge is conserved: q<sub>K</sub>' + q<sub>L</sub>' = {qK} + ({qL}) = {=qK+qL} μC.", "q<sub>L</sub>' = {=qK+qL} · {rL} / ({rK} + {rL}) = {q2:1} μC. (Common mistake: sharing equally; that holds only for identical spheres.)"],
      de: ["Sich berührende Leiter tauschen Ladung aus, bis sie dasselbe Potential haben. Für eine Kugel gilt φ = k·q / r, also q<sub>K</sub>' / r<sub>K</sub> = q<sub>L</sub>' / r<sub>L</sub>: Die Ladung verteilt sich im Verhältnis der Radien.", "Die Gesamtladung bleibt erhalten: q<sub>K</sub>' + q<sub>L</sub>' = {qK} + ({qL}) = {=qK+qL} μC.", "q<sub>L</sub>' = {=qK+qL} · {rL} / ({rK} + {rL}) = {q2:1} μC. (Häufiger Fehler: gleich aufteilen; das gilt nur für gleiche Kugeln.)"],
    },
    "fiz10-elektrostatik-ardisik-dokunma": {
      tr: ["Özdeş iki iletken küre dokununca toplam yüklerini eşit paylaşır; yüksüz bir küreye dokunan K her seferinde yükünün yarısını kaybeder.", "{n} dokunuştan sonra: q' = q / 2<sup>{n}</sup> = {q} / {=2^n}.", "q' = {qs} μC. (Kürelerin hepsine aynı anda dokundurulsaydı yük {=n+1} küreye eşit paylaşılır, {=q/(n+1):2} μC olurdu.)"],
      en: ["Two identical conducting spheres share their total charge equally; each time K touches an uncharged sphere it keeps half of its charge.", "After {n} contacts: q' = q / 2<sup>{n}</sup> = {q} / {=2^n}.", "q' = {qs} μC. (If K touched all spheres at once, the charge would be shared among {=n+1} spheres: {=q/(n+1):2} μC.)"],
      de: ["Zwei gleiche leitende Kugeln teilen ihre Gesamtladung gleichmäßig; bei jeder Berührung mit einer ungeladenen Kugel behält K die Hälfte.", "Nach {n} Berührungen: q' = q / 2<sup>{n}</sup> = {q} / {=2^n}.", "q' = {qs} μC. (Bei gleichzeitiger Berührung aller Kugeln würde sich die Ladung auf {=n+1} Kugeln verteilen: {=q/(n+1):2} μC.)"],
    },
    "fiz11-coulomb-denge-noktasi": {
      tr: ["Aynı işaretli iki yükün arasındaki bir noktada iki kuvvet zıt yönlüdür; net kuvvet büyüklükler eşit olduğunda sıfırdır. Üçüncü yükün işareti ve büyüklüğü sonucu etkilemez.", "k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / ({d} − x)² → x / ({d} − x) = √(q<sub>K</sub> / q<sub>L</sub>) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. Denge noktası küçük yüke daha yakındır."],
      en: ["Between two charges of the same sign the two forces point in opposite directions; the net force is zero where their magnitudes are equal. The sign and size of the third charge do not matter.", "k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / ({d} − x)² → x / ({d} − x) = √(q<sub>K</sub> / q<sub>L</sub>) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. The balance point is closer to the smaller charge."],
      de: ["Zwischen zwei gleichnamigen Ladungen zeigen die beiden Kräfte in entgegengesetzte Richtungen; die Resultierende ist null, wo beide gleich groß sind. Vorzeichen und Größe der dritten Ladung spielen keine Rolle.", "k·q<sub>K</sub>·q / x² = k·q<sub>L</sub>·q / ({d} − x)² → x / ({d} − x) = √(q<sub>K</sub> / q<sub>L</sub>) = √({q1} / {q2}) = {=sqrt(q1/q2):2}.", "x = {d} · √{q1} / (√{q1} + √{q2}) = {x:1} cm. Der Gleichgewichtspunkt liegt näher an der kleineren Ladung."],
    },
    "fiz10-elektrostatik-yargi": {
      tr: ["Katılarda hareket edebilen yükler elektronlardır; sürtünmede elektronlar bir cisimden diğerine geçer → I. yargı {if:s1|doğru|yanlış}.", "Yük korunur: biri ne kadar elektron kazanırsa diğeri o kadar kaybeder; yükler eşit büyüklükte ve zıt işaretlidir → II. yargı {if:s2|doğru|yanlış}.", "Yalıtkanlarda yükler serbestçe hareket edemez, sürtülen bölgede kalır → III. yargı {if:s3|doğru|yanlış}."],
      en: ["In solids the charges that can move are electrons; rubbing transfers electrons from one body to the other → statement I is {if:s1|true|false}.", "Charge is conserved: one body gains as many electrons as the other loses, so the charges are equal and opposite → statement II is {if:s2|true|false}.", "In insulators charges cannot move freely and stay where they were produced → statement III is {if:s3|true|false}."],
      de: ["In Festkörpern sind die beweglichen Ladungen Elektronen; beim Reiben gehen Elektronen von einem Körper auf den anderen über → Aussage I ist {if:s1|richtig|falsch}.", "Die Ladung bleibt erhalten: Ein Körper gewinnt so viele Elektronen, wie der andere verliert; die Ladungen sind gleich groß und entgegengesetzt → Aussage II ist {if:s2|richtig|falsch}.", "In Isolatoren können sich Ladungen nicht frei bewegen und bleiben an der geriebenen Stelle → Aussage III ist {if:s3|richtig|falsch}."],
    },
    "fiz9-bilim-birim-donusum": {
      tr: ["1 km = 1000 m ve 1 sa = 3600 s olduğundan 1 km/sa = 1000 / 3600 m/s = 1 / 3,6 m/s.", "{v} km/sa = {v} · 1000 m / 3600 s = {v} / 3,6 m/s.", "= {ms} m/s. (Kontrol: m/s değeri km/sa değerinden her zaman küçüktür.)"],
      en: ["1 km = 1000 m and 1 h = 3600 s, so 1 km/h = 1000 / 3600 m/s = 1 / 3.6 m/s.", "{v} km/h = {v} · 1000 m / 3600 s = {v} / 3.6 m/s.", "= {ms} m/s. (Check: the value in m/s is always smaller than in km/h.)"],
      de: ["1 km = 1000 m und 1 h = 3600 s, also 1 km/h = 1000 / 3600 m/s = 1 / 3,6 m/s.", "{v} km/h = {v} · 1000 m / 3600 s = {v} / 3,6 m/s.", "= {ms} m/s. (Kontrolle: Der Wert in m/s ist immer kleiner als in km/h.)"],
    },
    "fiz9-vektor-bileske-aci": {
      tr: ["İki vektörün bileşkesinin büyüklüğü kosinüs teoremiyle bulunur: R² = a² + b² + 2·a·b·cos θ.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} N. (Bileşke her zaman {=abs(a-b)} N ile {=a+b} N arasındadır.)"],
      en: ["The magnitude of the resultant of two vectors follows from the law of cosines: R² = a² + b² + 2·a·b·cos θ.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} N. (The resultant always lies between {=abs(a-b)} N and {=a+b} N.)"],
      de: ["Der Betrag der Resultierenden zweier Vektoren folgt aus dem Kosinussatz: R² = a² + b² + 2·a·b·cos θ.", "R² = {a}² + {b}² + 2 · {a} · {b} · cos {th}° = {=a*a} + {=b*b} + ({=round(2*a*b*cos(th))}) = {=round(R*R)}.", "R = {R} N. (Die Resultierende liegt immer zwischen {=abs(a-b)} N und {=a+b} N.)"],
    },
    "fiz9-vektor-bilesenler": {
      tr: ["Kuvvetin +x ekseniyle yaptığı açı θ = {ang}° ise bileşenler: F<sub>x</sub> = F·cos θ, F<sub>y</sub> = F·sin θ.", "F<sub>x</sub> = {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; F<sub>y</sub> = {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "İstenen bileşen: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Kontrol: F<sub>x</sub>² + F<sub>y</sub>² = F² = {=F*F}."],
      en: ["If the force makes θ = {ang}° with the +x axis, its components are F<sub>x</sub> = F·cos θ and F<sub>y</sub> = F·sin θ.", "F<sub>x</sub> = {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; F<sub>y</sub> = {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "Requested component: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Check: F<sub>x</sub>² + F<sub>y</sub>² = F² = {=F*F}."],
      de: ["Schließt die Kraft mit der +x-Achse den Winkel θ = {ang}° ein, gilt F<sub>x</sub> = F·cos θ und F<sub>y</sub> = F·sin θ.", "F<sub>x</sub> = {F} · cos {ang}° = {=F*if(ang==37,0.8,0.6)} N; F<sub>y</sub> = {F} · sin {ang}° = {=F*if(ang==37,0.6,0.8)} N.", "Gesuchte Komponente: {=F*if(ax, if(ang==37,0.8,0.6), if(ang==37,0.6,0.8))} N. Kontrolle: F<sub>x</sub>² + F<sub>y</sub>² = F² = {=F*F}."],
    },
    "fiz11-vektor-iki-ip-denge": {
      tr: ["Lamba dengededir: iki ip gerilmesi ile ağırlığın bileşkesi sıfırdır. T<sub>1</sub>: yatayla 37° yapan ip, T<sub>2</sub>: 53° yapan ip.", "Yatay: T<sub>1</sub>·cos 37° = T<sub>2</sub>·cos 53° → 0,8·T<sub>1</sub> = 0,6·T<sub>2</sub>. Düşey: T<sub>1</sub>·sin 37° + T<sub>2</sub>·sin 53° = {W} → 0,6·T<sub>1</sub> + 0,8·T<sub>2</sub> = {W}.", "Çözüm: T<sub>1</sub> = 0,6 · {W} = {=0.6*W} N, T<sub>2</sub> = 0,8 · {W} = {=0.8*W} N. İstenen gerilme {T} N. (Daha dik olan ip yükün daha büyük kısmını taşır.)"],
      en: ["The lamp is in equilibrium: the two tensions and the weight add up to zero. T<sub>1</sub>: rope at 37° to the horizontal, T<sub>2</sub>: rope at 53°.", "Horizontal: T<sub>1</sub>·cos 37° = T<sub>2</sub>·cos 53° → 0.8·T<sub>1</sub> = 0.6·T<sub>2</sub>. Vertical: T<sub>1</sub>·sin 37° + T<sub>2</sub>·sin 53° = {W} → 0.6·T<sub>1</sub> + 0.8·T<sub>2</sub> = {W}.", "Solution: T<sub>1</sub> = 0.6 · {W} = {=0.6*W} N, T<sub>2</sub> = 0.8 · {W} = {=0.8*W} N. Requested tension: {T} N. (The steeper rope carries the larger part of the load.)"],
      de: ["Die Lampe ist im Gleichgewicht: Die beiden Seilkräfte und die Gewichtskraft ergeben zusammen null. T<sub>1</sub>: Seil unter 37° zur Waagerechten, T<sub>2</sub>: Seil unter 53°.", "Waagerecht: T<sub>1</sub>·cos 37° = T<sub>2</sub>·cos 53° → 0,8·T<sub>1</sub> = 0,6·T<sub>2</sub>. Senkrecht: T<sub>1</sub>·sin 37° + T<sub>2</sub>·sin 53° = {W} → 0,6·T<sub>1</sub> + 0,8·T<sub>2</sub> = {W}.", "Lösung: T<sub>1</sub> = 0,6 · {W} = {=0.6*W} N, T<sub>2</sub> = 0,8 · {W} = {=0.8*W} N. Gesuchte Seilkraft: {T} N. (Das steilere Seil trägt den größeren Teil der Last.)"],
    },
    "fiz9-vektor-fark": {
      tr: ["A − B = A + (−B): B vektörünün yönü ters çevrilir; −B ile A arasındaki açı 180° − {th}° = {=180-th}° olur.", "|A − B|² = a² + b² − 2·a·b·cos {th}° = {=a*a} + {=b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|A − B| = {D} birim. (Sık hata: toplamadaki gibi + işaretini kullanmak.)"],
      en: ["A − B = A + (−B): reverse B; the angle between A and −B is 180° − {th}° = {=180-th}°.", "|A − B|² = a² + b² − 2·a·b·cos {th}° = {=a*a} + {=b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|A − B| = {D} units. (Common mistake: using the + sign as for the sum.)"],
      de: ["A − B = A + (−B): B wird umgekehrt; der Winkel zwischen A und −B ist 180° − {th}° = {=180-th}°.", "|A − B|² = a² + b² − 2·a·b·cos {th}° = {=a*a} + {=b*b} − ({=round(2*a*b*cos(th))}) = {=round(D*D)}.", "|A − B| = {D} Einheiten. (Häufiger Fehler: das Pluszeichen wie bei der Summe verwenden.)"],
    },
    "fiz9-vektor-bileske-siralama": {
      tr: ["Eşit büyüklükteki iki kuvvetin bileşkesi: R = √(F² + F² + 2F²·cos θ) = F·√(2 + 2·cos θ).", "Açı büyüdükçe cos θ küçülür, bileşke de küçülür: θ = 0° → 2F, θ = 60° → F√3, θ = 90° → F√2, θ = 120° → F.", "Açısı en küçük olan durumun bileşkesi en büyüktür; sıralama açıların sıralamasının tersidir (F = {a} N sonucu değiştirmez)."],
      en: ["Resultant of two equal forces: R = √(F² + F² + 2F²·cos θ) = F·√(2 + 2·cos θ).", "As the angle grows, cos θ and therefore R decrease: θ = 0° → 2F, θ = 60° → F√3, θ = 90° → F√2, θ = 120° → F.", "The smallest angle gives the largest resultant; the order is the reverse of the order of the angles (F = {a} N does not matter)."],
      de: ["Resultierende zweier gleich großer Kräfte: R = √(F² + F² + 2F²·cos θ) = F·√(2 + 2·cos θ).", "Mit wachsendem Winkel werden cos θ und damit R kleiner: θ = 0° → 2F, θ = 60° → F√3, θ = 90° → F√2, θ = 120° → F.", "Der kleinste Winkel liefert die größte Resultierende; die Reihenfolge ist die Umkehrung der Winkelreihenfolge (F = {a} N spielt keine Rolle)."],
    },
  });
})();
