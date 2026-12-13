// FİZİK · 11. ve 12. sınıf (AYT) eksik konular: kavram soruları ve yeni hesap kalıpları
// Tüm sorular ve çözümler bu proje için özgün olarak yazılmıştır.  g = 10 m/s².
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });
  const V = (q, right, wrong, why) => ({ q, right, wrong, why });

  // ===================== KAVRAM SORULARI =====================

  add({
    id: "fiz11-kavram-mekanik", topic: "kuvvet", grade: 11, level: 2,
    bank: [
      V(T("Sürtünmesiz ortamda eğik atılan bir cisim yörüngesinin tepe noktasındayken aşağıdakilerden hangisi doğrudur?", "For an object launched at an angle without air resistance, which statement is true at the top of its path?", "Was gilt im höchsten Punkt eines schiefen Wurfs ohne Luftwiderstand?"),
        T("Hızının yalnızca yatay bileşeni vardır ve ivmesi g'dir", "Its velocity has only a horizontal component and its acceleration is g", "Die Geschwindigkeit hat nur eine waagerechte Komponente, die Beschleunigung ist g"),
        [T("Hızı ve ivmesi sıfırdır", "Its velocity and acceleration are zero", "Geschwindigkeit und Beschleunigung sind null"), T("Hızı sıfır, ivmesi g'dir", "Its velocity is zero and its acceleration is g", "Geschwindigkeit null, Beschleunigung g"), T("İvmesi sıfırdır", "Its acceleration is zero", "Die Beschleunigung ist null"), T("Hızı en büyük değerindedir", "Its speed is at its maximum", "Die Geschwindigkeit ist am größten"), T("Hızının yalnızca düşey bileşeni vardır", "Its velocity has only a vertical component", "Die Geschwindigkeit hat nur eine senkrechte Komponente")],
        T("Yatayda kuvvet olmadığından hızın yatay bileşeni sabit kalır; düşey bileşen tepe noktasında sıfırdır. Yer çekimi her an etki ettiği için ivme her noktada g'dir (aşağı yönde). Bu yüzden tepede sürat en küçüktür, sıfır değildir.",
          "There is no horizontal force, so the horizontal velocity stays constant; the vertical component is zero at the top. Gravity acts all the time, so the acceleration is g (downwards) everywhere. The speed is smallest at the top but not zero.",
          "Waagerecht wirkt keine Kraft, die waagerechte Komponente bleibt konstant; die senkrechte ist im Scheitel null. Die Schwerkraft wirkt immer, die Beschleunigung ist überall g (nach unten). Im Scheitel ist der Betrag am kleinsten, aber nicht null.")),
      V(T("Kendi ekseni etrafında dönen bir buz patencisi açık kollarını gövdesine çekiyor. Patencinin dönme hızı nasıl değişir?", "A spinning ice skater pulls in her outstretched arms. How does her rate of spin change?", "Eine sich drehende Eiskunstläuferin zieht die ausgestreckten Arme an. Wie ändert sich die Drehgeschwindigkeit?"),
        T("Artar, çünkü açısal momentum korunurken eylemsizlik momenti azalır", "It increases, because angular momentum is conserved while the moment of inertia decreases", "Sie nimmt zu, weil der Drehimpuls erhalten bleibt und das Trägheitsmoment sinkt"),
        [T("Azalır, çünkü kütlesi azalır", "It decreases, because her mass decreases", "Sie nimmt ab, weil die Masse sinkt"), T("Değişmez, çünkü dış kuvvet yoktur", "It stays the same, because there is no external force", "Sie bleibt gleich, weil keine äußere Kraft wirkt"), T("Azalır, çünkü açısal momentum azalır", "It decreases, because angular momentum decreases", "Sie nimmt ab, weil der Drehimpuls abnimmt"), T("Artar, çünkü kinetik enerji korunur", "It increases, because kinetic energy is conserved", "Sie nimmt zu, weil die kinetische Energie erhalten bleibt"), T("Önce artar sonra sıfıra iner", "It first increases and then drops to zero", "Sie steigt erst und fällt dann auf null")],
        T("Dış tork olmadığında açısal momentum L = I · ω korunur. Kollar gövdeye yaklaşınca kütle dönme eksenine yaklaşır, eylemsizlik momenti I azalır; L sabit kalması için ω artar. (Kinetik enerji ise artar; patenci kollarını çekerken iş yapar.)",
          "With no external torque, angular momentum L = I · ω is conserved. Pulling the arms in brings mass closer to the axis, reducing I, so ω must increase. (Kinetic energy actually increases; the skater does work pulling her arms in.)",
          "Ohne äußeres Drehmoment bleibt der Drehimpuls L = I · ω erhalten. Werden die Arme angezogen, sinkt das Trägheitsmoment I, also steigt ω. (Die kinetische Energie steigt sogar; die Läuferin verrichtet Arbeit.)")),
      V(T("Basit harmonik hareket yapan bir cisim denge noktasından geçerken aşağıdakilerden hangisi doğrudur?", "For an object in simple harmonic motion passing through the equilibrium position, which is true?", "Was gilt für einen harmonisch schwingenden Körper beim Durchgang durch die Ruhelage?"),
        T("Hızı en büyük, ivmesi sıfırdır", "Its speed is maximum and its acceleration is zero", "Die Geschwindigkeit ist maximal, die Beschleunigung null"),
        [T("Hızı sıfır, ivmesi en büyüktür", "Its speed is zero and its acceleration is maximum", "Geschwindigkeit null, Beschleunigung maximal"), T("Hızı ve ivmesi en büyüktür", "Both speed and acceleration are maximum", "Beide sind maximal"), T("Hızı ve ivmesi sıfırdır", "Both are zero", "Beide sind null"), T("Geri çağırıcı kuvvet en büyüktür", "The restoring force is maximum", "Die Rückstellkraft ist maximal"), T("Potansiyel enerjisi en büyüktür", "Its potential energy is maximum", "Die potenzielle Energie ist maximal")],
        T("BHH'de geri çağırıcı kuvvet ve ivme uzanımla orantılıdır (F = −k·x). Denge noktasında x = 0 olduğundan kuvvet ve ivme sıfırdır; potansiyel enerjinin tamamı kinetik enerjiye dönüşmüştür, hız en büyüktür. Uç noktalarda ise tersi olur.",
          "In SHM the restoring force and acceleration are proportional to displacement (F = −k·x). At equilibrium x = 0, so force and acceleration are zero; all the potential energy has turned into kinetic energy and the speed is maximum. At the end points it is the reverse.",
          "Bei der harmonischen Schwingung sind Rückstellkraft und Beschleunigung proportional zur Auslenkung (F = −k·x). In der Ruhelage ist x = 0: Kraft und Beschleunigung sind null, die Energie ist ganz kinetisch, die Geschwindigkeit maximal. In den Umkehrpunkten umgekehrt.")),
      V(T("Kepler'in ikinci yasasına göre bir gezegen için aşağıdakilerden hangisi doğrudur?", "According to Kepler's second law, which statement about a planet is true?", "Was gilt nach dem zweiten keplerschen Gesetz für einen Planeten?"),
        T("Güneş'e yakınken daha hızlı, uzakken daha yavaş hareket eder", "It moves faster when close to the Sun and slower when far away", "In Sonnennähe bewegt er sich schneller, in Sonnenferne langsamer"),
        [T("Yörüngesinin her yerinde aynı süratle hareket eder", "It moves at the same speed everywhere", "Er bewegt sich überall gleich schnell"), T("Güneş'e yakınken daha yavaş hareket eder", "It moves slower when close to the Sun", "In Sonnennähe ist er langsamer"), T("Yörüngesi tam bir çemberdir", "Its orbit is a perfect circle", "Seine Bahn ist ein genauer Kreis"), T("Periyodu yörünge yarıçapıyla doğru orantılıdır", "Its period is proportional to the orbit radius", "Die Umlaufzeit ist proportional zum Bahnradius"), T("Güneş yörüngenin merkezindedir", "The Sun is at the centre of the orbit", "Die Sonne steht im Mittelpunkt der Bahn")],
        T("İkinci yasa: Güneş'i gezegene birleştiren doğru eşit zamanlarda eşit alanlar tarar. Güneş'e yakınken yarıçap kısa olduğundan eşit alan taramak için gezegen daha hızlı gitmelidir. (Birinci yasa: yörünge elips, Güneş odaklardan birinde; üçüncü yasa: T² ∝ r³.)",
          "Second law: the line from the Sun to the planet sweeps out equal areas in equal times. Near the Sun the line is short, so the planet must move faster to sweep the same area. (First law: elliptical orbit with the Sun at one focus; third law: T² ∝ r³.)",
          "Zweites Gesetz: Der Fahrstrahl überstreicht in gleichen Zeiten gleiche Flächen. In Sonnennähe ist er kurz, also muss der Planet schneller sein. (Erstes Gesetz: Ellipse, Sonne in einem Brennpunkt; drittes Gesetz: T² ∝ r³.)")),
      V(T("Bir iletken çerçeveden geçen manyetik akı değiştiğinde oluşan indüksiyon akımının yönü için aşağıdakilerden hangisi doğrudur (Lenz yasası)?", "When the magnetic flux through a conducting loop changes, which statement about the direction of the induced current is true (Lenz's law)?", "Was gilt für die Richtung des Induktionsstroms, wenn sich der magnetische Fluss durch eine Leiterschleife ändert (lenzsche Regel)?"),
        T("Akım, kendisini oluşturan akı değişimine karşı koyacak yöndedir", "The current flows so as to oppose the change in flux that causes it", "Der Strom ist so gerichtet, dass er der Flussänderung entgegenwirkt"),
        [T("Akım, akı değişimini her zaman artıracak yöndedir", "The current always flows so as to increase the change in flux", "Der Strom verstärkt immer die Flussänderung"), T("Akı sabitken de akım oluşur", "A current flows even when the flux is constant", "Auch bei konstantem Fluss fließt Strom"), T("Akımın yönü yalnız telin cinsine bağlıdır", "The direction depends only on the wire material", "Die Richtung hängt nur vom Drahtmaterial ab"), T("İndüksiyon akımı her zaman saat yönündedir", "The induced current is always clockwise", "Der Induktionsstrom fließt immer im Uhrzeigersinn"), T("İndüksiyon akımı enerjiyi kendiliğinden artırır", "The induced current creates energy by itself", "Der Induktionsstrom erzeugt von selbst Energie")],
        T("Lenz yasası enerjinin korunumunun bir sonucudur: indüklenen akımın manyetik alanı, akıdaki artışa ya da azalışa karşı koyar. Akım değişime yardım etseydi kendi kendini besleyerek enerji yoktan var olurdu. Akı sabitse indüksiyon olmaz.",
          "Lenz's law follows from energy conservation: the induced current's field opposes the increase or decrease in flux. If it helped the change, it would feed itself and create energy from nothing. Constant flux induces nothing.",
          "Die lenzsche Regel folgt aus der Energieerhaltung: Das Feld des Induktionsstroms wirkt der Zu- oder Abnahme des Flusses entgegen. Würde es die Änderung unterstützen, entstünde Energie aus dem Nichts. Konstanter Fluss induziert nichts.")),
      V(T("Bir transformatör (trafo) doğru akım kaynağına bağlanırsa ne olur?", "What happens if a transformer is connected to a direct-current (DC) source?", "Was passiert, wenn ein Transformator an eine Gleichstromquelle angeschlossen wird?"),
        T("İkincil bobinde (açma–kapama anları dışında) gerilim oluşmaz", "No voltage appears in the secondary coil (except at the moments of switching on and off)", "In der Sekundärspule entsteht (außer beim Ein- und Ausschalten) keine Spannung"),
        [T("İkincil bobinde daha büyük bir doğru gerilim oluşur", "A larger DC voltage appears in the secondary", "In der Sekundärspule entsteht eine größere Gleichspannung"), T("Gerilim sarım sayılarıyla orantılı olarak dönüştürülür", "The voltage is transformed in proportion to the turns", "Die Spannung wird im Verhältnis der Windungszahlen übersetzt"), T("İkincil bobinde alternatif akım oluşur", "An alternating current appears in the secondary", "In der Sekundärspule entsteht Wechselstrom"), T("Transformatör daha verimli çalışır", "The transformer works more efficiently", "Der Transformator arbeitet effizienter"), T("Birincil bobinden akım geçmez", "No current flows in the primary", "In der Primärspule fließt kein Strom")],
        T("Transformatör indüksiyonla çalışır; ikincil bobinde gerilim oluşması için çekirdekteki manyetik akının değişmesi gerekir. Doğru akımda akı sabit kalır (yalnız devre açılıp kapanırken değişir), bu yüzden gerilim dönüştürülmez. Birincil bobinden ise doğru akım geçer ve bobin ısınır.",
          "A transformer works by induction: the flux in the core must change to induce a voltage in the secondary. With DC the flux is constant (it changes only when switching), so no voltage is transformed. A direct current does flow in the primary and heats it.",
          "Ein Transformator arbeitet mit Induktion; dafür muss sich der Fluss im Kern ändern. Bei Gleichstrom ist er konstant (nur beim Schalten ändert er sich), also wird keine Spannung übertragen. In der Primärspule fließt Gleichstrom und erwärmt sie.")),
    ],
  });

  add({
    id: "fiz12-kavram-modern", topic: "modern", grade: 12, level: 2,
    bank: [
      V(T("Fotoelektrik olayda metalden sökülen elektronların <b>en büyük kinetik enerjisi</b> neye bağlıdır?", "In the photoelectric effect, what does the <b>maximum kinetic energy</b> of the emitted electrons depend on?", "Wovon hängt beim Photoeffekt die <b>maximale kinetische Energie</b> der Elektronen ab?"),
        Object.assign(T("Gelen ışığın frekansına ve metalin eşik enerjisine", "The frequency of the light and the metal's work function", "Von der Frequenz des Lichts und der Austrittsarbeit des Metalls"), { v2: T("Işığın frekansına ve metalin eşik enerjisine", "The light's frequency and the metal's work function", "Von der Lichtfrequenz und der Austrittsarbeit des Metalls") }),
        [Object.assign(T("Yalnızca ışığın şiddetine", "Only the intensity of the light", "Nur von der Lichtintensität"), { v2: T("Yalnızca ışığın şiddetine, yani parlaklığına", "Only the intensity, i.e. the brightness, of the light", "Nur von der Intensität, also der Helligkeit, des Lichts") }), Object.assign(T("Işığın aydınlatma süresine", "How long the light shines", "Von der Beleuchtungsdauer"), { v2: T("Işığın metali ne kadar süre aydınlattığına", "How long the light keeps shining on the metal", "Von der Dauer, für die das Licht auf das Metall fällt") }), Object.assign(T("Metal levhanın büyüklüğüne", "The size of the metal plate", "Von der Größe der Metallplatte"), { v2: T("Metal levhanın büyüklüğüne ve kalınlığına", "The size and thickness of the metal plate", "Von der Größe und der Dicke der Metallplatte selbst") }), Object.assign(T("Işık kaynağının uzaklığına", "The distance of the light source", "Vom Abstand der Lichtquelle"), { v2: T("Işık kaynağının metalden uzaklığına ve konumuna", "The distance between the light source and the metal", "Vom Abstand zwischen der Lichtquelle und dem Metall") }), Object.assign(T("Devredeki direncin değerine", "The resistance in the circuit", "Vom Widerstand im Stromkreis"), { v2: T("Devrede bağlı olan direncin ohm cinsinden değerine", "The resistance value of the circuit's resistor", "Vom Widerstandswert des Widerstands im Stromkreis") })],
        T("Einstein: E<sub>k,max</sub> = h·f − W<sub>0</sub>. Bir foton enerjisini tek bir elektrona verir; foton enerjisi frekansa bağlıdır. Işık şiddeti foton sayısını, dolayısıyla sökülen elektron sayısını (akımı) artırır ama tek bir elektronun enerjisini değiştirmez.",
          "Einstein: E<sub>k,max</sub> = h·f − W<sub>0</sub>. One photon gives its energy to one electron, and photon energy depends on frequency. Intensity raises the number of photons and hence of electrons (the current), but not the energy of each electron.",
          "Einstein: E<sub>kin,max</sub> = h·f − W<sub>A</sub>. Ein Photon gibt seine Energie an ein Elektron ab; die Photonenenergie hängt von der Frequenz ab. Die Intensität erhöht die Anzahl der Photonen und Elektronen (den Strom), nicht aber die Energie eines Elektrons.")),
      V(T("Compton olayı ışığın hangi özelliğinin kanıtıdır?", "The Compton effect is evidence for which property of light?", "Wofür ist der Compton-Effekt ein Beleg?"),
        T("Tanecik (foton) özelliğinin; fotonun momentumu vardır", "Its particle (photon) nature; photons carry momentum", "Für die Teilchennatur des Lichts; Photonen haben Impuls"),
        [Object.assign(T("Yalnızca dalga özelliğinin", "Only its wave nature", "Nur für die Wellennatur"), { v2: T("Yalnızca dalga özelliğinin; ışığın momentumu yoktur", "Only its wave nature; light has no momentum", "Nur für die Wellennatur; Licht hat keinen Impuls") }), Object.assign(T("Işığın kırılmasının", "Refraction of light", "Für die Lichtbrechung"), { v2: T("Işığın kırılmasının; kırılma dalga özelliğidir", "Refraction of light; refraction is a wave property", "Für die Lichtbrechung; Brechung ist eine Welleneigenschaft") }), Object.assign(T("Işığın kutuplanmasının", "Polarisation of light", "Für die Polarisation"), { v2: T("Işığın kutuplanmasının; kutuplanma dalga özelliğidir", "Polarisation of light; polarisation is a wave property", "Für die Polarisation; Polarisation ist eine Welleneigenschaft") }), Object.assign(T("Işığın girişim yapmasının", "Interference of light", "Für die Interferenz"), { v2: T("Işığın girişim yapmasının; girişim dalga özelliğidir", "Interference of light; interference is a wave property", "Für die Interferenz; Interferenz ist eine Welleneigenschaft") }), Object.assign(T("Işığın boşlukta yavaşlamasının", "Light slowing down in a vacuum", "Dafür, dass Licht im Vakuum langsamer wird"), { v2: T("Işığın boşlukta yavaşlamasının; ışık boşlukta durur", "Light slowing down in a vacuum; light stops in a vacuum", "Dafür, dass Licht im Vakuum langsamer wird und stehen bleibt") })],
        T("Compton olayında X ışını fotonu bir elektrona çarpar; elektron enerji ve momentum kazanır, saçılan fotonun dalga boyu artar. Çarpışma, momentumu ve enerjisi olan tanecikler gibi çözümlenir. Girişim, kırınım ve kutuplanma ise dalga özelliğini gösterir.",
          "In the Compton effect an X-ray photon collides with an electron; the electron gains energy and momentum and the scattered photon's wavelength increases. The collision is analysed like one between particles with energy and momentum. Interference, diffraction and polarisation show the wave nature.",
          "Beim Compton-Effekt stößt ein Röntgenphoton mit einem Elektron zusammen; das Elektron erhält Energie und Impuls, die Wellenlänge des gestreuten Photons wächst. Der Stoß wird wie zwischen Teilchen berechnet. Interferenz, Beugung und Polarisation zeigen die Wellennatur.")),
      V(T("Bir çekirdek <b>alfa</b> bozunması yaptığında kütle numarası (A) ve atom numarası (Z) nasıl değişir?", "When a nucleus undergoes <b>alpha</b> decay, how do its mass number (A) and atomic number (Z) change?", "Wie ändern sich Massenzahl (A) und Ordnungszahl (Z) beim <b>Alpha</b>-Zerfall?"),
        T("A 4 azalır, Z 2 azalır", "A decreases by 4, Z by 2", "A sinkt um 4, Z um 2"),
        [T("A değişmez, Z 1 artar", "A unchanged, Z increases by 1", "A gleich, Z steigt um 1"), T("A ve Z değişmez", "A and Z unchanged", "A und Z bleiben gleich"), T("A 2 azalır, Z 4 azalır", "A decreases by 2, Z by 4", "A sinkt um 2, Z um 4"), T("A 4 artar, Z 2 artar", "A increases by 4, Z by 2", "A steigt um 4, Z um 2"), T("A değişmez, Z 1 azalır", "A unchanged, Z decreases by 1", "A gleich, Z sinkt um 1")],
        T("Alfa parçacığı bir helyum çekirdeğidir (2 proton + 2 nötron). Çekirdek bu parçacığı atınca 4 nükleon ve 2 proton kaybeder: A − 4, Z − 2. Beta eksi bozunmasında A değişmez, Z 1 artar; gama ışımasında ikisi de değişmez.",
          "An alpha particle is a helium nucleus (2 protons + 2 neutrons). Emitting it removes 4 nucleons and 2 protons: A − 4, Z − 2. In beta-minus decay A is unchanged and Z rises by 1; gamma emission changes neither.",
          "Ein Alphateilchen ist ein Heliumkern (2 Protonen + 2 Neutronen). Der Kern verliert 4 Nukleonen und 2 Protonen: A − 4, Z − 2. Beim Beta-minus-Zerfall bleibt A gleich und Z steigt um 1; Gammastrahlung ändert beides nicht.")),
      V(T("Aşağıdaki elektromanyetik dalgalardan hangisinin frekansı en büyüktür?", "Which of these electromagnetic waves has the highest frequency?", "Welche dieser elektromagnetischen Wellen hat die größte Frequenz?"),
        T("Gama ışınları", "Gamma rays", "Gammastrahlung"),
        [T("Radyo dalgaları", "Radio waves", "Radiowellen"), T("Mikrodalgalar", "Microwaves", "Mikrowellen"), T("Kızılötesi ışınlar", "Infrared", "Infrarot"), T("Görünür ışık", "Visible light", "Sichtbares Licht"), T("Morötesi ışınlar", "Ultraviolet", "Ultraviolett")],
        T("Elektromanyetik spektrum, frekansın artışına göre: radyo → mikrodalga → kızılötesi → görünür → morötesi → X ışınları → gama. Hepsi boşlukta ışık hızıyla yayılır; frekans arttıkça dalga boyu kısalır ve foton enerjisi (E = h·f) artar.",
          "The electromagnetic spectrum in order of increasing frequency: radio → microwave → infrared → visible → ultraviolet → X-rays → gamma. All travel at the speed of light in a vacuum; higher frequency means shorter wavelength and higher photon energy (E = h·f).",
          "Das elektromagnetische Spektrum nach steigender Frequenz: Radio → Mikrowelle → Infrarot → sichtbar → Ultraviolett → Röntgen → Gamma. Alle breiten sich im Vakuum mit Lichtgeschwindigkeit aus; höhere Frequenz bedeutet kürzere Wellenlänge und größere Photonenenergie (E = h·f).")),
      V(T("Güneş pillerinin elektrik üretmesi hangi olaya dayanır?", "What phenomenon do solar cells rely on to produce electricity?", "Auf welchem Effekt beruht die Stromerzeugung in Solarzellen?"),
        Object.assign(T("Fotovoltaik etkiye (ışığın yarı iletkende elektron–boşluk çifti oluşturmasına)", "The photovoltaic effect (light creating electron–hole pairs in a semiconductor)", "Auf dem photovoltaischen Effekt (Licht erzeugt Elektron-Loch-Paare im Halbleiter)"), { v2: T("Fotovoltaik etkiye (yarı iletkende elektron–boşluk çifti oluşumuna)", "The photovoltaic effect (electron–hole pairs forming in a semiconductor)", "Auf dem photovoltaischen Effekt (Elektron-Loch-Paare im Halbleiter)") }),
        [Object.assign(T("Elektromanyetik indüksiyona", "Electromagnetic induction", "Auf elektromagnetischer Induktion"), { v2: T("Elektromanyetik indüksiyona (değişen manyetik akının emk oluşturmasına)", "Electromagnetic induction (a changing magnetic flux producing an emf)", "Auf elektromagnetischer Induktion (ein sich änderndes Magnetfeld erzeugt Spannung)") }), Object.assign(T("Sürtünmeyle elektriklenmeye", "Charging by friction", "Auf Reibungselektrizität"), { v2: T("Sürtünmeyle elektriklenmeye (yüklerin sürtünmeyle ayrılmasına)", "Charging by friction (charges being separated by rubbing surfaces)", "Auf Reibungselektrizität (Ladungen werden durch Reiben getrennt)") }), Object.assign(T("Isının iletimine", "Heat conduction", "Auf Wärmeleitung"), { v2: T("Isının iletimine (sıcak ucun soğuk uca enerji aktarmasına)", "Heat conduction (energy passing from the hot end to the cold end)", "Auf Wärmeleitung (Energie fließt vom warmen zum kalten Ende)") }), Object.assign(T("Radyoaktif bozunmaya", "Radioactive decay", "Auf radioaktivem Zerfall"), { v2: T("Radyoaktif bozunmaya (kararsız çekirdeklerin ışıma yapmasına)", "Radioactive decay (unstable nuclei emitting radiation continuously)", "Auf radioaktivem Zerfall (instabile Kerne senden Strahlung aus)") }), Object.assign(T("Süper iletkenliğe", "Superconductivity", "Auf Supraleitung"), { v2: T("Süper iletkenliğe (düşük sıcaklıkta direncin sıfıra inmesine)", "Superconductivity (resistance dropping to zero at low temperature)", "Auf Supraleitung (der Widerstand fällt bei tiefer Temperatur auf null)") })],
        T("Yarı iletken eklemde (p–n) yeterli enerjili fotonlar elektronları serbest bırakır; eklemdeki elektrik alan bu yükleri ayırarak bir gerilim ve akım oluşturur. Bu, fotoelektrik olayla akraba bir kuantum etkidir; hareketli parça veya mıknatıs gerekmez.",
          "In a semiconductor p–n junction, photons with enough energy free electrons; the junction's electric field separates the charges and produces a voltage and current. It is a quantum effect related to the photoelectric effect, with no moving parts or magnets.",
          "Im p-n-Übergang eines Halbleiters setzen Photonen mit genügend Energie Elektronen frei; das elektrische Feld trennt die Ladungen und erzeugt Spannung und Strom. Ein dem Photoeffekt verwandter Quanteneffekt – ohne bewegte Teile oder Magnete.")),
      V(T("Aşağıdakilerden hangisi Büyük Patlama (Big Bang) modelini destekleyen gözlemsel kanıtlardan biridir?", "Which of the following is observational evidence supporting the Big Bang model?", "Welche Beobachtung stützt das Urknallmodell?"),
        T("Kozmik mikrodalga arka plan ışıması", "The cosmic microwave background radiation", "Die kosmische Mikrowellen-Hintergrundstrahlung"),
        [Object.assign(T("Ay'ın evreleri", "The phases of the Moon", "Die Mondphasen"), { v2: T("Ay'ın evrelerinin düzenli olarak değişmesi", "The regular phases of the Moon each month", "Der regelmäßige Wechsel der Mondphasen im Monat") }), Object.assign(T("Mevsimlerin oluşması", "The seasons", "Die Jahreszeiten"), { v2: T("Yıl boyunca mevsimlerin oluşması", "The changing of the seasons through the year", "Der Wechsel der Jahreszeiten im Jahresverlauf") }), Object.assign(T("Gelgit olayları", "Tides", "Die Gezeiten"), { v2: T("Okyanuslarda gelgit olaylarının görülmesi", "Tides rising and falling in the oceans", "Ebbe und Flut an den Küsten der großen Ozeane") }), Object.assign(T("Gökkuşağının oluşması", "Rainbows", "Regenbögen"), { v2: T("Yağmurdan sonra gökkuşağının oluşması", "Rainbows forming after rain showers", "Regenbögen, die nach einem Schauer entstehen") }), Object.assign(T("Kuzey ışıklarının oluşması", "The northern lights", "Polarlichter"), { v2: T("Kutup bölgesinde kuzey ışıklarının oluşması", "The northern lights seen in polar regions", "Polarlichter, die in Polarregionen zu sehen sind") })],
        T("Evrenin her yönünden gelen, yaklaşık 2,7 K sıcaklığa karşılık gelen düzgün mikrodalga ışıması, erken evrenin sıcak ve yoğun döneminden kalan izdir. Galaksilerin birbirinden uzaklaşması (kırmızıya kayma) ve hafif elementlerin oranları da modeli destekler. Diğer seçenekler Güneş sistemi ve atmosfer olaylarıdır.",
          "Uniform microwave radiation from every direction, corresponding to about 2.7 K, is left over from the hot, dense early universe. Galaxies receding from each other (redshift) and the abundance of light elements also support the model. The other options are Solar-System or atmospheric phenomena.",
          "Die gleichmäßige Mikrowellenstrahlung aus allen Richtungen (etwa 2,7 K) ist ein Überbleibsel des heißen, dichten frühen Universums. Auch die Fluchtbewegung der Galaxien (Rotverschiebung) und die Häufigkeit leichter Elemente stützen das Modell. Die anderen Optionen sind Erscheinungen im Sonnensystem oder in der Atmosphäre.")),
      V(T("Lazer ışığını sıradan ampul ışığından ayıran özellik aşağıdakilerden hangisidir?", "What distinguishes laser light from the light of an ordinary bulb?", "Was unterscheidet Laserlicht vom Licht einer gewöhnlichen Glühlampe?"),
        Object.assign(T("Uyarılmış ışımayla üretilen, tek renkli ve eş fazlı (koherent) ışık olması", "It is produced by stimulated emission and is monochromatic and coherent", "Es entsteht durch stimulierte Emission und ist einfarbig und kohärent"), { v2: T("Uyarılmış ışımayla üretilen, tek renkli ve eş fazlı olması", "It comes from stimulated emission and is single-colour and coherent", "Es entsteht durch stimulierte Emission, einfarbig und kohärent") }),
        [Object.assign(T("Her renkten ışık içermesi", "It contains every colour", "Es enthält alle Farben"), { v2: T("Her renkten ışığı birlikte içermesi ve dağınık olması", "It contains light of every colour mixed together and scattered", "Es enthält alle Farben gleichzeitig und ist ungeordnet") }), Object.assign(T("Boşlukta ışık hızından hızlı gitmesi", "It travels faster than light in a vacuum", "Es ist im Vakuum schneller als das Licht"), { v2: T("Boşlukta ışık hızından çok daha hızlı yayılması, kütlesiz olması", "It travels through a vacuum faster than ordinary light does", "Es breitet sich im Vakuum schneller aus als normales Licht") }), Object.assign(T("Yalnızca ısıtılan telden yayılması", "It is emitted only by a heated filament", "Es wird nur von einem Glühdraht ausgesandt"), { v2: T("Yalnızca akkor hâline gelmiş ısıtılan telden yayılması", "It is emitted only by a glowing heated metal filament", "Es wird nur von einem glühenden Metalldraht ausgesandt") }), Object.assign(T("Ses dalgası olması", "It is a sound wave", "Es ist eine Schallwelle"), { v2: T("Boyuna bir ses dalgası olması ve boşlukta ilerlemesi", "It is a longitudinal sound wave that needs a medium", "Es ist eine Längswelle des Schalls, die ein Medium braucht") }), Object.assign(T("Kırılmaya uğramaması", "It cannot be refracted", "Es wird nicht gebrochen"), { v2: T("Hiçbir ortamda kırılmaya uğramaması ve soğurulmaması", "It can never be refracted or absorbed by any medium", "Es wird in keinem Medium gebrochen oder absorbiert") })],
        T("Lazerde uyarılmış atomlar, gelen bir fotonla aynı frekans, faz ve yönde yeni fotonlar salar (uyarılmış ışıma). Sonuç tek renkli, eş fazlı ve çok az dağılan bir ışın demetidir. Ampul ise ısıyla, birçok dalga boyunda ve rastgele fazlarda ışık yayar.",
          "In a laser, excited atoms release new photons with the same frequency, phase and direction as an incoming photon (stimulated emission). The result is a single-colour, coherent, narrow beam. A bulb emits by heating, at many wavelengths and random phases.",
          "Im Laser geben angeregte Atome Photonen gleicher Frequenz, Phase und Richtung wie ein einfallendes Photon ab (stimulierte Emission). Das ergibt einen einfarbigen, kohärenten, engen Strahl. Eine Glühlampe strahlt thermisch, mit vielen Wellenlängen und zufälligen Phasen.")),
    ],
  });

  // ===================== YENİ HESAP KALIPLARI =====================

const dstTr = (e, k) => e.flatMap((a, i) => e.slice(i + 1).map((b) => `round(${10 ** k} * (${a})) != round(${10 ** k} * (${b}))`));

  add({
    id: "fiz11-transformator", topic: "manyetizma", grade: 11, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { Np: { values: [100, 200, 400, 500, 1000] }, Ns: { values: [50, 100, 200, 1000, 2000] }, Vp: { values: [12, 24, 110, 220] }, Vs: "Vp * Ns / Np" },
    where: ["Np != Ns", "abs(Vs * 10 - round(Vs * 10)) < 0.000001"],
    answer: "Vs", unit: "V",
    distractors: ["Vp * Np / Ns", "Vp", "Vp * Ns", "Vp * Ns * Ns / (Np * Np)"],
    text: T(
      "İdeal bir transformatörün birincil bobininde {Np}, ikincil bobininde {Ns} sarım vardır. Birincil bobine {Vp} V'luk alternatif gerilim uygulanırsa ikincil bobinin uçları arasındaki gerilim kaç V olur?",
      "An ideal transformer has {Np} turns on the primary and {Ns} turns on the secondary. If {Vp} V AC is applied to the primary, what is the secondary voltage in volts?",
      "Ein idealer Transformator hat {Np} Windungen auf der Primär- und {Ns} auf der Sekundärseite. Welche Sekundärspannung in Volt ergibt sich bei {Vp} V Wechselspannung primär?"),
    scenarios: [
      {}, // 1: ana kalıp
      { text: T(
        "Bir laboratuvardaki ideal deney transformatörünün birincil bobininde {Np}, ikincil bobininde {Ns} sarım vardır. Birincil bobine {Vp} V'luk alternatif gerilim uygulandığında ikincil bobinin uçlarına bağlanan voltmetre kaç V gösterir?",
        "The primary coil of an ideal laboratory transformer has {Np} turns and the secondary has {Ns} turns. When {Vp} V AC is applied to the primary, what does a voltmeter connected across the secondary read, in volts?",
        "Die Primärspule eines idealen Labortransformators hat {Np} Windungen, die Sekundärspule {Ns} Windungen. Welche Spannung in Volt zeigt ein an die Sekundärspule angeschlossenes Voltmeter, wenn primär {Vp} V Wechselspannung anliegt?") },
      { where: ["Np != Ns", "abs(Vs * 10 - round(Vs * 10)) < 0.000001", ...dstTr(["Ns", "Np * Vp / Vs", "Vs * Vp / Np", "Np + Vs - Vp", "2 * Ns"], 0)],
        answer: "Ns", decimals: 0, unit: "",
        distractors: ["Np * Vp / Vs", "Vs * Vp / Np", "Np + Vs - Vp", "2 * Ns"],
        text: T(
          "Primer bobininde {Np} sarım bulunan ideal bir transformatörün primer bobinine {Vp} V'luk alternatif gerilim uygulandığında sekonder bobininin uçları arasında {Vs} V ölçülüyor. Buna göre sekonder bobininin sarım sayısı kaçtır?",
          "An ideal transformer has {Np} turns on its primary coil. When {Vp} V AC is applied to the primary, {Vs} V is measured across the secondary coil. How many turns does the secondary coil have?",
          "Ein idealer Transformator hat auf der Primärspule {Np} Windungen. Liegen primär {Vp} V Wechselspannung an, misst man an der Sekundärspule {Vs} V. Wie viele Windungen hat die Sekundärspule?"),
        steps: {
          tr: ["İdeal transformatörde V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> olduğundan N<sub>s</sub> = N<sub>p</sub>·V<sub>s</sub> / V<sub>p</sub>.", "N<sub>p</sub> = {Np}, V<sub>p</sub> = {Vp} V, V<sub>s</sub> = {Vs} V.", "N<sub>s</sub> = {Np} · {Vs} / {Vp} = {Ns}. (Sık hata: oranı ters yazmak.)"],
          en: ["In an ideal transformer V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>, so N<sub>s</sub> = N<sub>p</sub>·V<sub>s</sub> / V<sub>p</sub>.", "N<sub>p</sub> = {Np}, V<sub>p</sub> = {Vp} V, V<sub>s</sub> = {Vs} V.", "N<sub>s</sub> = {Np} · {Vs} / {Vp} = {Ns}. (Common mistake: inverting the ratio.)"],
          de: ["Im idealen Transformator gilt U<sub>s</sub> / U<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>, also N<sub>s</sub> = N<sub>p</sub>·U<sub>s</sub> / U<sub>p</sub>.", "N<sub>p</sub> = {Np}, U<sub>p</sub> = {Vp} V, U<sub>s</sub> = {Vs} V.", "N<sub>s</sub> = {Np} · {Vs} / {Vp} = {Ns}. (Häufiger Fehler: das Verhältnis umkehren.)"],
        } },
      { where: ["Np != Ns", "abs(Vs * 10 - round(Vs * 10)) < 0.000001", ...dstTr(["Np", "Ns * Vs / Vp", "Vp * Vs / Ns", "Ns + Vp - Vs", "2 * Np"], 0)],
        answer: "Np", decimals: 0, unit: "",
        distractors: ["Ns * Vs / Vp", "Vp * Vs / Ns", "Ns + Vp - Vs", "2 * Np"],
        text: T(
          "Bir zil adaptöründeki ideal transformatörün sekonder bobininde {Ns} sarım vardır. Primer bobine {Vp} V'luk şebeke gerilimi uygulandığında sekonder uçları arasında {Vs} V ölçüldüğüne göre primer bobinin sarım sayısı kaçtır?",
          "The ideal transformer in a doorbell adaptor has {Ns} turns on its secondary coil. When the {Vp} V mains voltage is applied to the primary, {Vs} V is measured across the secondary. How many turns does the primary coil have?",
          "Der ideale Transformator in einem Klingelnetzteil hat auf der Sekundärspule {Ns} Windungen. Liegt primär die Netzspannung {Vp} V an, misst man sekundär {Vs} V. Wie viele Windungen hat die Primärspule?"),
        steps: {
          tr: ["V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> bağıntısından N<sub>p</sub> = N<sub>s</sub>·V<sub>p</sub> / V<sub>s</sub> bulunur.", "N<sub>s</sub> = {Ns}, V<sub>p</sub> = {Vp} V, V<sub>s</sub> = {Vs} V.", "N<sub>p</sub> = {Ns} · {Vp} / {Vs} = {Np}. (Sık hata: gerilim oranını ters almak.)"],
          en: ["From V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> we get N<sub>p</sub> = N<sub>s</sub>·V<sub>p</sub> / V<sub>s</sub>.", "N<sub>s</sub> = {Ns}, V<sub>p</sub> = {Vp} V, V<sub>s</sub> = {Vs} V.", "N<sub>p</sub> = {Ns} · {Vp} / {Vs} = {Np}. (Common mistake: inverting the voltage ratio.)"],
          de: ["Aus U<sub>s</sub> / U<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> folgt N<sub>p</sub> = N<sub>s</sub>·U<sub>p</sub> / U<sub>s</sub>.", "N<sub>s</sub> = {Ns}, U<sub>p</sub> = {Vp} V, U<sub>s</sub> = {Vs} V.", "N<sub>p</sub> = {Ns} · {Vp} / {Vs} = {Np}. (Häufiger Fehler: das Spannungsverhältnis umkehren.)"],
        } },
      { vars: { Np: { values: [500, 1000, 2000] }, N1: { values: [50, 100, 200] }, N2: { values: [400, 500, 1000] }, Vp: { values: [12, 24, 110, 220] }, Vt: "Vp * (N2 - N1) / Np" },
        where: ["abs(Vt * 10 - round(Vt * 10)) < 0.000001", ...dstTr(["Vt", "Vp * N2 / Np", "Vp * N1 / Np", "Vp * (N2 + N1) / Np", "Vp * Np / (N2 - N1)"], 1)],
        answer: "Vt", decimals: 1, unit: "V",
        distractors: ["Vp * N2 / Np", "Vp * N1 / Np", "Vp * (N2 + N1) / Np", "Vp * Np / (N2 - N1)"],
        text: T(
          "Primer bobininde {Np} sarım bulunan ideal bir transformatörün sekonder bobininden iki ara uç çıkarılmıştır: birinci uç sekonderin başlangıcından {N1}, ikinci uç ise {N2} sarım sonra alınmıştır. Primere {Vp} V'luk alternatif gerilim uygulandığında bu iki ara uç arasındaki gerilim kaç V olur?",
          "Two taps are brought out of the secondary coil of an ideal transformer whose primary has {Np} turns: the first tap after {N1} turns from the start of the secondary and the second after {N2} turns. When {Vp} V AC is applied to the primary, what is the voltage between these two taps, in V?",
          "Aus der Sekundärspule eines idealen Transformators, dessen Primärspule {Np} Windungen hat, sind zwei Anzapfungen herausgeführt: die erste nach {N1} Windungen vom Beginn der Sekundärspule, die zweite nach {N2} Windungen. Liegen primär {Vp} V Wechselspannung an, wie groß ist die Spannung zwischen diesen beiden Anzapfungen in V?"),
        steps: {
          tr: ["Her sarım başına düşen gerilim primerdeki ile aynıdır: V<sub>p</sub> / N<sub>p</sub> = {Vp} / {Np} V.", "İki uç arasında N<sub>2</sub> − N<sub>1</sub> = {N2} − {N1} = {=N2-N1} sarım vardır.", "V = {Vp} · {=N2-N1} / {Np} = {Vt:1} V. (Sık hata: uçlardan yalnız birinin sarım sayısını almak.)"],
          en: ["The voltage per turn is the same as in the primary: V<sub>p</sub> / N<sub>p</sub> = {Vp} / {Np} V.", "Between the two taps there are N<sub>2</sub> − N<sub>1</sub> = {N2} − {N1} = {=N2-N1} turns.", "V = {Vp} · {=N2-N1} / {Np} = {Vt:1} V. (Common mistake: using the turns of only one tap.)"],
          de: ["Die Spannung pro Windung ist wie in der Primärspule: U<sub>p</sub> / N<sub>p</sub> = {Vp} / {Np} V.", "Zwischen den beiden Anzapfungen liegen N<sub>2</sub> − N<sub>1</sub> = {N2} − {N1} = {=N2-N1} Windungen.", "U = {Vp} · {=N2-N1} / {Np} = {Vt:1} V. (Häufiger Fehler: nur die Windungszahl einer Anzapfung verwenden.)"],
        } },
    ],
  });

  add({
    id: "fiz12-gezegen-g", topic: "kutlecekim", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { k: { values: [2, 3, 4, 8, 9] }, n: { values: [2, 3] }, g: "10 * k / (n * n)" },
    where: "abs(g * 100 - round(g * 100)) < 0.000001",
    answer: "g", unit: "m/s²",
    distractors: ["10 * k / n", "10 * k * n * n", "10 * n * n / k", "10 * k"],
    text: T(
      "Bir gezegenin kütlesi Dünya'nınkinin {k} katı, yarıçapı ise Dünya'nınkinin {n} katıdır. Bu gezegenin yüzeyinde yer çekimi ivmesi kaç m/s²'dir? (Dünya'da g = 10 m/s²)",
      "A planet has {k} times Earth's mass and {n} times Earth's radius. What is the gravitational acceleration at its surface, in m/s²? (On Earth g = 10 m/s²)",
      "Ein Planet hat die {k}-fache Masse und den {n}-fachen Radius der Erde. Wie groß ist die Fallbeschleunigung an seiner Oberfläche in m/s²? (Auf der Erde g = 10 m/s²)"),
    scenarios: [
      {},
      { // 2: Mars benzeri küçük kaya gezegen
        vars: { k: { values: [0.1, 0.15, 0.2] }, n: { values: [0.5] }, g: "10 * k / (n * n)" },
        text: T("Bir keşif ekibi, Dünya'dan {k} kat kütleli ve {n} kat yarıçaplı, Mars benzeri küçük bir kaya gezegene inecek. İniş motorunu ayarlamak için yüzeyde serbest bırakılan bir cismin kazanacağı ivmeyi hesaplıyorlar; bu ivme kaç m/s²'dir? (Dünya'da g = 10 m/s²)",
          "A spacecraft lands on the surface of a small, Mars-like rocky planet. The planet's mass is {k} times Earth's and its radius is {n} times Earth's. What is the gravitational acceleration at its surface, in m/s²? (On Earth g = 10 m/s²)",
          "Eine Raumsonde landet auf der Oberfläche eines kleinen, marsähnlichen Gesteinsplaneten. Seine Masse beträgt das {k}-Fache und sein Radius das {n}-Fache der Erde. Wie groß ist die Fallbeschleunigung an seiner Oberfläche in m/s²? (Auf der Erde g = 10 m/s²)"),
      },
      { // 3: Jüpiter benzeri gaz devi (bulut tepesi)
        vars: { k: { values: [100, 200, 250, 300] }, n: { values: [10] }, g: "10 * k / (n * n)" },
        text: T("Jüpiter benzeri bir gaz devinin kütlesi Dünya'nınkinin {k} katı, bulut tepelerine kadar ölçülen yarıçapı ise Dünya'nınkinin {n} katıdır. Bu gezegenin bulut tepelerinde çekim ivmesi kaç m/s²'dir? (Dünya'da g = 10 m/s²)",
          "A Jupiter-like gas giant has {k} times Earth's mass, and its radius, measured to the cloud tops, is {n} times Earth's. What is the gravitational acceleration at the cloud tops, in m/s²? (On Earth g = 10 m/s²)",
          "Ein jupiterähnlicher Gasriese hat das {k}-Fache der Erdmasse; sein bis zu den Wolkenobergrenzen gemessener Radius beträgt das {n}-Fache des Erdradius. Wie groß ist die Fallbeschleunigung an den Wolkenobergrenzen in m/s²? (Auf der Erde g = 10 m/s²)"),
      },
      { // 4: süper-Dünya ötegezegen
        vars: { k: { values: [4, 6, 8, 12] }, n: { values: [2] }, g: "10 * k / (n * n)" },
        text: T("Başka bir yıldızın çevresinde keşfedilen bir süper-Dünya'nın kütlesi Dünya'nınkinin {k} katı, yarıçapı ise Dünya'nınkinin {n} katıdır. Gelecekteki bir görev gezegenin yüzeyine astronot indirirse yüzeydeki yer çekimi ivmesi kaç m/s² olur? (Dünya'da g = 10 m/s²)",
          "A super-Earth discovered around another star has {k} times Earth's mass and {n} times Earth's radius. If a future mission lands an astronaut on it, what would the gravitational acceleration at the surface be, in m/s²? (On Earth g = 10 m/s²)",
          "Eine um einen anderen Stern entdeckte Supererde hat das {k}-Fache der Erdmasse und das {n}-Fache des Erdradius. Wie groß wäre die Fallbeschleunigung an der Oberfläche, wenn eine künftige Mission Astronauten dort absetzte, in m/s²? (Auf der Erde g = 10 m/s²)"),
      },
      { // 5: dinamometre: aynı kütle başka gezegende tartılıyor (model genişler: W = m·g)
        vars: { k: { values: [2, 3, 4, 8, 9] }, n: { values: [2, 3] }, m: { values: [2, 3, 5, 6] }, g: "10 * k / (n * n)", W: "m * g" },
        where: ["abs(g * 100 - round(g * 100)) < 0.000001", "g != 10"],
        answer: "W", unit: "N", decimals: 2,
        distractors: ["m * 10", "m * g / 10", "m * 10 / g", "m * k"],
        text: T("Bir astronot, kütlesi {m} kg olan bir kaya örneğini Dünya'da dinamometreyle tartıyor. Sonra aynı örneği, kütlesi Dünya'nınkinin {k} katı, yarıçapı Dünya'nınkinin {n} katı olan bir gezegenin yüzeyinde aynı dinamometreyle tartıyor. Dinamometre orada kaç N gösterir? (Dünya'da g = 10 m/s²)",
          "An astronaut weighs a rock sample of mass {m} kg on Earth with a spring balance. Then the same sample is weighed with the same balance on the surface of a planet whose mass is {k} times Earth's and whose radius is {n} times Earth's. What does the balance read there, in N? (On Earth g = 10 m/s²)",
          "Ein Astronaut wiegt auf der Erde eine Gesteinsprobe der Masse {m} kg mit einer Federwaage. Danach wiegt er dieselbe Probe mit derselben Waage auf der Oberfläche eines Planeten, dessen Masse das {k}-Fache und dessen Radius das {n}-Fache der Erde beträgt. Was zeigt die Waage dort an, in N? (Auf der Erde g = 10 m/s²)"),
        steps: { tr: ["Kütle değişmez; ağırlık W = m·g'dir ve g gezegene bağlıdır: g = 10 · {k} / {n}² = {g:2} m/s².", "W = {m} · {g:2} = {W:2} N.", "(Dünya'daki ağırlık {=m*10} N idi; kütle ile ağırlığı karıştırmamak gerekir.)"],
          en: ["The mass does not change; the weight is W = m·g and g depends on the planet: g = 10 · {k} / {n}² = {g:2} m/s².", "W = {m} · {g:2} = {W:2} N.", "(On Earth the weight was {=m*10} N; do not confuse mass with weight.)"],
          de: ["Die Masse ändert sich nicht; die Gewichtskraft ist W = m·g, und g hängt vom Planeten ab: g = 10 · {k} / {n}² = {g:2} m/s².", "W = {m} · {g:2} = {W:2} N.", "(Auf der Erde betrug die Gewichtskraft {=m*10} N; Masse und Gewichtskraft nicht verwechseln.)"] },
      },
    ],
  });

  add({
    id: "fiz12-kepler", topic: "kutlecekim", grade: 12, level: 2,
    vars: { k: { values: [4, 9, 16, 25, 36, 49, 64, 100] } },
    answer: "k * sqrt(k)", unit: { tr: "yıl", en: "years", de: "Jahre" },
    distractors: ["k", "k * k", "sqrt(k)", "2 * k"],
    text: T(
      "Bir gezegenin Güneş çevresindeki yörüngesinin ortalama yarıçapı, Dünya'nınkinin {k} katıdır. Kepler'in üçüncü yasasına göre bu gezegenin dolanım periyodu kaç yıldır? (Dünya'nın periyodu 1 yıl)",
      "A planet's mean orbital radius around the Sun is {k} times Earth's. According to Kepler's third law, what is its orbital period in years? (Earth's period is 1 year)",
      "Der mittlere Bahnradius eines Planeten um die Sonne ist {k}-mal so groß wie der der Erde. Wie groß ist nach dem dritten keplerschen Gesetz seine Umlaufzeit in Jahren? (Erde: 1 Jahr)"),
    scenarios: [
      {},
      { // 2: iç gezegen (Merkür/Venüs benzeri), yörünge yarıçapı Dünya'dan küçük
        vars: { k: { values: [0.16, 0.25, 0.36, 0.49, 0.64] } },
        decimals: 3,
        text: T("Güneş'e Dünya'dan daha yakın dolanan Merkür benzeri bir gezegenin yörüngesinin ortalama yarıçapı, Dünya'nınkinin {k} katıdır. Kepler'in üçüncü yasasına göre bu gezegenin dolanım periyodu kaç yıldır? (Dünya'nın periyodu 1 yıl)",
          "A Mercury-like planet orbits closer to the Sun than the Earth does, with a mean orbital radius {k} times Earth's. According to Kepler's third law, what is its orbital period in years? (Earth's period is 1 year)",
          "Ein merkurähnlicher Planet umläuft die Sonne näher als die Erde; sein mittlerer Bahnradius beträgt das {k}-Fache des Erdbahnradius. Wie groß ist seine Umlaufzeit nach dem dritten keplerschen Gesetz in Jahren? (Erde: 1 Jahr)"),
      },
      { // 3: kuyruklu yıldız, yarı büyük eksen
        vars: { k: { values: [9, 16, 25, 36, 49] } },
        text: T("Güneş çevresinde çok uzun, eliptik bir yörüngede dolanan bir kuyruklu yıldızın yörüngesinin yarı büyük ekseni, Dünya yörüngesinin yarıçapının {k} katıdır. Kepler'in üçüncü yasasına göre kuyruklu yıldızın dolanım periyodu kaç yıldır? (Dünya'nın periyodu 1 yıl)",
          "A comet moves around the Sun on a very long, elliptical orbit whose semi-major axis is {k} times the radius of Earth's orbit. According to Kepler's third law, what is the comet's orbital period in years? (Earth's period is 1 year)",
          "Ein Komet umläuft die Sonne auf einer sehr langgestreckten Ellipsenbahn, deren große Halbachse das {k}-Fache des Erdbahnradius beträgt. Wie groß ist die Umlaufzeit des Kometen nach dem dritten keplerschen Gesetz in Jahren? (Erde: 1 Jahr)"),
      },
      { // 4: bir gezegenin iki uydusu; periyot oranı doğrudan verilen periyoda bağlanır (model değişir)
        vars: { TK: { values: [2, 3, 4, 5] }, n: { values: [4, 9, 16] } },
        answer: "TK * n * sqrt(n)", unit: { tr: "gün", en: "days", de: "Tage" }, decimals: 0,
        distractors: ["TK * n", "TK * n * n", "TK * sqrt(n)", "TK * (n + 1)"],
        text: T("Bir dev gezegenin çevresinde K ve L uyduları aynı düzlemde dairesel yörüngelerde dolanıyor. L uydusunun yörünge yarıçapı K uydusununkinin {n} katıdır. K uydusu gezegenin çevresini {TK} günde bir kez dolandığına göre L uydusunun dolanım periyodu kaç gündür?",
          "Moons K and L orbit a giant planet in the same plane on circular orbits. The orbital radius of L is {n} times that of K. Moon K takes {TK} days to go round the planet once. What is the orbital period of L, in days?",
          "Die Monde K und L umkreisen einen Riesenplaneten in derselben Ebene auf Kreisbahnen. Der Bahnradius von L ist {n}-mal so groß wie der von K. K umläuft den Planeten einmal in {TK} Tagen. Wie groß ist die Umlaufdauer von L in Tagen?"),
        steps: { tr: ["Aynı gezegenin uyduları için Kepler'in 3. yasası: T² / r³ iki uyduda da aynıdır.", "(T<sub>L</sub> / T<sub>K</sub>)² = (r<sub>L</sub> / r<sub>K</sub>)³ = {n}³ = {=n*n*n} → T<sub>L</sub> / T<sub>K</sub> = {=n*sqrt(n)}.", "T<sub>L</sub> = {TK} · {=n*sqrt(n)} = {=TK*n*sqrt(n)} gün."],
          en: ["For moons of the same planet, Kepler's third law: T² / r³ is the same for both moons.", "(T<sub>L</sub> / T<sub>K</sub>)² = (r<sub>L</sub> / r<sub>K</sub>)³ = {n}³ = {=n*n*n} → T<sub>L</sub> / T<sub>K</sub> = {=n*sqrt(n)}.", "T<sub>L</sub> = {TK} · {=n*sqrt(n)} = {=TK*n*sqrt(n)} days."],
          de: ["Für Monde desselben Planeten gilt das dritte keplersche Gesetz: T² / r³ ist für beide gleich.", "(T<sub>L</sub> / T<sub>K</sub>)² = (r<sub>L</sub> / r<sub>K</sub>)³ = {n}³ = {=n*n*n} → T<sub>L</sub> / T<sub>K</sub> = {=n*sqrt(n)}.", "T<sub>L</sub> = {TK} · {=n*sqrt(n)} = {=TK*n*sqrt(n)} Tage."] },
      },
      { // 5: ters soru: periyottan yörünge yarıçapı (model değişir)
        vars: { k: { values: [4, 9, 16, 25] }, T: "k * sqrt(k)" },
        answer: "k", unit: { tr: "kat", en: "times", de: "mal" }, decimals: 0,
        distractors: ["T", "T * T", "sqrt(T)", "T + k"],
        text: T("Güneş çevresinde {T} yılda bir tur atan bir ötegezegen-benzeri küçük gezegenin (cüce gezegen) yörüngesinin ortalama yarıçapı, Dünya yörüngesinin yarıçapının kaç katıdır? (Kepler'in üçüncü yasasını kullanınız; Dünya'nın periyodu 1 yıl)",
          "A dwarf planet takes {T} years to go once round the Sun. How many times larger is the mean radius of its orbit than that of the Earth's orbit? (Use Kepler's third law; Earth's period is 1 year)",
          "Ein Zwergplanet braucht {T} Jahre für einen Umlauf um die Sonne. Wievielmal so groß wie der Erdbahnradius ist der mittlere Radius seiner Bahn? (Benutze das dritte keplersche Gesetz; Erde: 1 Jahr)"),
        steps: { tr: ["Kepler'in 3. yasası: T² / r³ sabit; Dünya için T = 1 yıl, r = 1 birim.", "r³ = T² = {T}² = {=T*T} → r = ∛{=T*T}.", "r = {k} kat (Dünya yörüngesinin yarıçapının)."],
          en: ["Kepler's third law: T² / r³ is constant; for Earth T = 1 year, r = 1 unit.", "r³ = T² = {T}² = {=T*T} → r = ∛{=T*T}.", "r = {k} times the radius of Earth's orbit."],
          de: ["Drittes keplersches Gesetz: T² / r³ ist konstant; für die Erde T = 1 Jahr, r = 1 Einheit.", "r³ = T² = {T}² = {=T*T} → r = ∛{=T*T}.", "r = das {k}-Fache des Erdbahnradius."] },
      },
    ],
  });

  add({
    id: "fiz12-young", topic: "dalga", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { lam: { values: [400, 500, 600] }, L: { values: [1, 1.5, 2] }, d: { values: [0.2, 0.25, 0.5, 1] }, dx: "lam * L / d / 1000" },
    where: "abs(dx * 100 - round(dx * 100)) < 0.000001",
    answer: "dx", unit: "mm",
    distractors: ["lam * d / L / 1000", "lam * L * d / 1000", "2 * dx", "dx / 2"],
    text: T(
      "Young'ın çift yarık deneyinde dalga boyu {lam} nm olan tek renkli ışık kullanılıyor. Yarıklar arası uzaklık {d} mm, yarıklarla perde arası uzaklık {L} m'dir. Perdede ardışık iki aydınlık saçak arasındaki uzaklık kaç mm'dir?",
      "In Young's double-slit experiment, monochromatic light of wavelength {lam} nm is used. The slit separation is {d} mm and the screen is {L} m away. What is the spacing between neighbouring bright fringes, in mm?",
      "Im Doppelspaltversuch nach Young wird einfarbiges Licht der Wellenlänge {lam} nm verwendet. Spaltabstand {d} mm, Abstand zum Schirm {L} m. Wie groß ist der Abstand benachbarter heller Streifen in mm?"),
    scenarios: [
      {}, // 1: Young deneyi
      { // 2: lazer işaretçi
        text: T("Bir lazer işaretçisinden çıkan, dalga boyu {lam} nm olan ışık, aralarındaki uzaklık {d} mm olan iki dar yarıktan geçirilip {L} m uzaktaki beyaz bir perdeye düşürülüyor. Perdede ardışık iki aydınlık saçak arasındaki uzaklık kaç mm'dir?", "Light of wavelength {lam} nm from a laser pointer is passed through two narrow slits {d} mm apart and falls on a white screen {L} m away. What is the spacing between neighbouring bright fringes on the screen, in mm?", "Licht der Wellenlänge {lam} nm aus einem Laserpointer fällt durch zwei schmale Spalte im Abstand {d} mm auf einen {L} m entfernten weißen Schirm. Wie groß ist der Abstand benachbarter heller Streifen auf dem Schirm in mm?"),
      },
      { // 3: filtreli lamba
        text: T("Bir öğrenci, renk filtresiyle dalga boyu {lam} nm olan tek renkli ışık elde ediyor ve bunu aralarındaki uzaklık {d} mm olan çift yarıktan geçiriyor. Yarıklardan {L} m ötedeki ekranda ardışık iki aydınlık çizgi arası kaç mm olur?", "A student obtains monochromatic light of wavelength {lam} nm with a colour filter and passes it through a double slit with a separation of {d} mm. What is the spacing between two successive bright lines on a screen {L} m beyond the slits, in mm?", "Ein Schüler erzeugt mit einem Farbfilter einfarbiges Licht der Wellenlänge {lam} nm und lässt es durch einen Doppelspalt mit {d} mm Abstand fallen. Wie groß ist der Abstand zweier aufeinanderfolgender heller Linien auf einem {L} m hinter den Spalten stehenden Schirm in mm?"),
      },
      { // 4: optik tezgâhı
        text: T("Bir optik tezgâhında dalga boyu {lam} nm olan paralel ışık demeti, aralarında {d} mm bulunan iki yarığa gönderiliyor. Tezgâhın ucundaki perde yarıklardan {L} m uzaktadır. Girişim desenindeki iki komşu aydınlık saçağın merkezleri arası kaç mm'dir?", "On an optical bench, a parallel beam of wavelength {lam} nm is sent at two slits {d} mm apart. The screen at the end of the bench is {L} m from the slits. What is the distance between the centres of two neighbouring bright fringes in the interference pattern, in mm?", "Auf einer optischen Bank wird ein paralleles Lichtbündel der Wellenlänge {lam} nm auf zwei Spalte im Abstand {d} mm gerichtet. Der Schirm am Ende der Bank ist {L} m von den Spalten entfernt. Wie groß ist der Abstand der Mitten zweier benachbarter heller Streifen im Interferenzmuster in mm?"),
      },
      { // 5: demonstrasyon / ışığın dalga doğası
        text: T("Işığın dalga doğasını göstermek için kurulan bir düzenekte, dalga boyu {lam} nm olan tek renkli ışık {d} mm aralıklı iki yarıktan geçiyor ve yarıklardan {L} m uzaktaki duvara yansıtılıyor. Duvardaki ardışık iki parlak çizgi arasındaki uzaklık kaç mm'dir?", "In a set-up demonstrating the wave nature of light, monochromatic light of wavelength {lam} nm passes through two slits {d} mm apart and is projected onto a wall {L} m from the slits. What is the distance between two successive bright lines on the wall, in mm?", "In einem Aufbau zur Demonstration der Wellennatur des Lichts fällt einfarbiges Licht der Wellenlänge {lam} nm durch zwei Spalte im Abstand {d} mm und wird auf eine {L} m entfernte Wand projiziert. Wie groß ist der Abstand zweier aufeinanderfolgender heller Linien an der Wand in mm?"),
      },
    ],
  });

  add({
    id: "fiz12-yari-omur", topic: "atom", grade: 12, level: 1,
    vars: { N0: { values: [64, 80, 160, 320, 480, 640] }, T: { values: [2, 5, 8, 10] }, n: { values: [1, 2, 3, 4] }, t: "n * T" },
    answer: "N0 / 2 ^ n", unit: "g",
    distractors: ["N0 / (2 * n)", "N0 - N0 / 2 ^ n", "N0 / n", "N0 / 2 ^ (n + 1)"],
    text: T(
      "Yarı ömrü {T} gün olan radyoaktif bir maddenin başlangıçta {N0} g'ı vardır. {t} gün sonra bozunmadan kalan madde miktarı kaç g'dır?",
      "A radioactive substance has a half-life of {T} days and there are initially {N0} g. How many grams remain undecayed after {t} days?",
      "Eine radioaktive Substanz hat eine Halbwertszeit von {T} Tagen; anfangs sind {N0} g vorhanden. Wie viel Gramm sind nach {t} Tagen noch nicht zerfallen?"),
  });

  add({
    id: "fiz12-bohr", topic: "atom", grade: 12, level: 2,
    vars: { s: { values: [1, 2, 3, 4, 5] }, n1: "pick(s, 1, 1, 2, 2, 3)", n2: "pick(s, 2, 3, 3, 4, 4)", E: "13.6 * (1 / (n1 * n1) - 1 / (n2 * n2))" },
    answer: "E", decimals: 2, unit: "eV",
    distractors: ["13.6 / (n2 * n2)", "13.6 / (n1 * n1)", "13.6 * (1 / n1 - 1 / n2)", "13.6 * (1 / (n1 * n1) + 1 / (n2 * n2))"],
    text: T(
      "Bohr atom modeline göre hidrojen atomunda n. enerji düzeyinin enerjisi E<sub>n</sub> = −13,6 / n² eV'tur. Elektron n = {n2} düzeyinden n = {n1} düzeyine geçerken yayımlanan fotonun enerjisi kaç eV'tur?",
      "In the Bohr model of hydrogen the energy of level n is E<sub>n</sub> = −13.6 / n² eV. What is the energy, in eV, of the photon emitted when the electron drops from n = {n2} to n = {n1}?",
      "Im bohrschen Atommodell des Wasserstoffs ist die Energie des n-ten Niveaus E<sub>n</sub> = −13,6 / n² eV. Welche Energie in eV hat das Photon, das beim Übergang von n = {n2} nach n = {n1} ausgesandt wird?"),
  });

  add({
    id: "fiz12-de-broglie", topic: "modern", grade: 12, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { lam: { values: [12, 24, 36, 48, 60] }, k: { values: [2, 3, 4] }, n: { values: [2, 3] }, L2: "lam / (k * n)" },
    where: "abs(L2 * 10 - round(L2 * 10)) < 0.000001",
    answer: "L2", unit: "pm",
    distractors: ["lam * k * n", "lam * k / n", "lam * n / k", "lam / (k + n)"],
    text: T(
      "Bir parçacığın de Broglie dalga boyu {lam} pm'dir. Parçacığın kütlesi {k} katına ve hızı {n} katına çıkarılırsa (göreli olmayan durumda) de Broglie dalga boyu kaç pm olur?",
      "A particle's de Broglie wavelength is {lam} pm. If its mass is multiplied by {k} and its speed by {n} (non-relativistic), what is its new de Broglie wavelength in pm?",
      "Die De-Broglie-Wellenlänge eines Teilchens beträgt {lam} pm. Wie groß ist sie in pm, wenn die Masse mit {k} und die Geschwindigkeit mit {n} multipliziert wird (nichtrelativistisch)?"),
    // Kurgular: 1 ana (kütle ve hız katları); 2 elektron mikroskobu (kinetik enerji katı); 3 gerilimle hızlandırılan elektron (SI sabitleri);
    // 4 foton momentumu p = h/λ; 5 aynı hız ya da aynı kinetik enerjiyle proton ve alfa dalga boyu oranı.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: kinetik enerji katı
        vars: { lam: { values: [12, 24, 36, 48, 60, 72] }, k: { values: [4, 9, 16, 25] }, L2: "lam / sqrt(k)" },
        where: "abs(L2 * 10 - round(L2 * 10)) < 0.000001",
        answer: "L2", unit: "pm",
        distractors: ["lam / k", "lam * sqrt(k)", "lam * k", "lam / (k * k)", "lam / (2 * k)"],
        text: T(
          "Bir elektron mikroskobunda hızlandırılan elektronların de Broglie dalga boyu {lam} pm'dir. Elektronların kinetik enerjisi {k} katına çıkarılırsa (göreli olmayan durumda) de Broglie dalga boyu kaç pm olur?",
          "The de Broglie wavelength of the electrons accelerated in an electron microscope is {lam} pm. If the kinetic energy of the electrons is multiplied by {k} (non-relativistic), what is their de Broglie wavelength in pm?",
          "Die De-Broglie-Wellenlänge der in einem Elektronenmikroskop beschleunigten Elektronen beträgt {lam} pm. Wie groß ist sie in pm, wenn die kinetische Energie der Elektronen mit {k} multipliziert wird (nichtrelativistisch)?"),
        steps: {
          tr: ["λ = h / p ve p = √(2·m·E<sub>k</sub>) olduğundan λ ∝ 1 / √E<sub>k</sub> (kütle sabit).", "E<sub>k</sub> {k} katına çıkarsa p, √{k} = {=sqrt(k):0} katına çıkar; dalga boyu o kadar küçülür.", "λ' = {lam} / {=sqrt(k):0} = {L2:1} pm. (Sık hata: λ'yı enerjiyle doğru ya da ters orantılı sanmak.)"],
          en: ["λ = h / p and p = √(2·m·E<sub>k</sub>), so λ ∝ 1 / √E<sub>k</sub> (mass constant).", "If E<sub>k</sub> is multiplied by {k}, p is multiplied by √{k} = {=sqrt(k):0}; the wavelength shrinks by that factor.", "λ' = {lam} / {=sqrt(k):0} = {L2:1} pm. (Common mistake: taking λ directly or inversely proportional to the energy.)"],
          de: ["λ = h / p und p = √(2·m·E<sub>k</sub>), also λ ∝ 1 / √E<sub>k</sub> (Masse konstant).", "Wird E<sub>k</sub> mit {k} multipliziert, so wird p mit √{k} = {=sqrt(k):0} multipliziert; die Wellenlänge sinkt um diesen Faktor.", "λ' = {lam} / {=sqrt(k):0} = {L2:1} pm. (Häufiger Fehler: λ direkt oder umgekehrt proportional zur Energie ansetzen.)"],
        } },
      { // 3: gerilimle hızlandırılan elektron
        vars: { V: { values: [25, 100, 150, 400, 900, 1600] }, L2: "1226.5 / sqrt(V)" },
        where: [],
        answer: "L2", decimals: 1, unit: "pm",
        distractors: ["1226.5 / V", "1226.5 / sqrt(2 * V)", "2 * 1226.5 / sqrt(V)", "1226.5 / (2 * sqrt(V))", "12265 / sqrt(V)"],
        text: T(
          "Bir elektron tabancasında durgun hâlden {V} V'luk gerilimle hızlandırılan elektronun de Broglie dalga boyu kaç pm'dir? (Göreli olmayan durum; h = 6,626·10⁻³⁴ J·s, m<sub>e</sub> = 9,109·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C)",
          "What is the de Broglie wavelength, in pm, of an electron accelerated from rest through {V} V in an electron gun? (Non-relativistic; h = 6.626·10⁻³⁴ J·s, m<sub>e</sub> = 9.109·10⁻³¹ kg, e = 1.602·10⁻¹⁹ C)",
          "Welche De-Broglie-Wellenlänge in pm hat ein Elektron, das in einer Elektronenkanone aus der Ruhe mit {V} V beschleunigt wurde? (Nichtrelativistisch; h = 6,626·10⁻³⁴ J·s, m<sub>e</sub> = 9,109·10⁻³¹ kg, e = 1,602·10⁻¹⁹ C)"),
        steps: {
          tr: ["Gerilimle kazanılan kinetik enerji e·V = p² / (2·m<sub>e</sub>) olduğundan p = √(2·m<sub>e</sub>·e·V).", "λ = h / p = h / √(2·m<sub>e</sub>·e·V) = 1226,5 / √V pm (sabitler yerine konunca).", "λ = 1226,5 / √{V} = {L2:1} pm."],
          en: ["The kinetic energy gained is e·V = p² / (2·m<sub>e</sub>), so p = √(2·m<sub>e</sub>·e·V).", "λ = h / p = h / √(2·m<sub>e</sub>·e·V) = 1226.5 / √V pm (after inserting the constants).", "λ = 1226.5 / √{V} = {L2:1} pm."],
          de: ["Die gewonnene kinetische Energie ist e·V = p² / (2·m<sub>e</sub>), also p = √(2·m<sub>e</sub>·e·V).", "λ = h / p = h / √(2·m<sub>e</sub>·e·V) = 1226,5 / √V pm (nach Einsetzen der Konstanten).", "λ = 1226,5 / √{V} = {L2:1} pm."],
        } },
      { // 4: foton momentumu
        vars: { lam: { values: [200, 300, 400, 500, 600, 750] }, p: "6630 / lam" },
        where: [],
        answer: "p", decimals: 3, unit: "× 10⁻²⁸ kg·m/s",
        distractors: ["6630 / lam / 2", "6630 / lam * 3", "6630 / lam / 10", "6630 / lam * 10", "6630 * lam / 1000"],
        text: T(
          "Bir lazer işaretleyicinin ışığının dalga boyu {lam} nm'dir. Bu ışığın bir fotonunun momentumunun büyüklüğü kaç × 10⁻²⁸ kg·m/s'dir? (h = 6,63·10⁻³⁴ J·s)",
          "The light of a laser pointer has a wavelength of {lam} nm. What is the magnitude of the momentum of one photon of this light, in × 10⁻²⁸ kg·m/s? (h = 6.63·10⁻³⁴ J·s)",
          "Das Licht eines Laserpointers hat die Wellenlänge {lam} nm. Wie groß ist der Impulsbetrag eines Photons dieses Lichts in × 10⁻²⁸ kg·m/s? (h = 6,63·10⁻³⁴ J·s)"),
        steps: {
          tr: ["Fotonun momentumu p = h / λ'dır.", "λ = {lam} nm = {lam}·10⁻⁹ m olduğundan p = 6,63·10⁻³⁴ / ({lam}·10⁻⁹).", "p = {p:3}·10⁻²⁸ kg·m/s. (Sık hata: nm'yi metreye çevirirken 10'un kuvvetini yanlış yazmak.)"],
          en: ["The momentum of a photon is p = h / λ.", "With λ = {lam} nm = {lam}·10⁻⁹ m: p = 6.63·10⁻³⁴ / ({lam}·10⁻⁹).", "p = {p:3}·10⁻²⁸ kg·m/s. (Common mistake: a wrong power of ten when converting nm to m.)"],
          de: ["Der Impuls eines Photons ist p = h / λ.", "Mit λ = {lam} nm = {lam}·10⁻⁹ m: p = 6,63·10⁻³⁴ / ({lam}·10⁻⁹).", "p = {p:3}·10⁻²⁸ kg·m/s. (Häufiger Fehler: falsche Zehnerpotenz bei der Umrechnung von nm in m.)"],
        } },
      { // 5: proton ve alfa, aynı hız / aynı kinetik enerji
        vars: { c: { values: [1, 2] }, lam: { values: [8, 12, 16, 20, 24, 32, 40] }, L2: "lam / pick(c, 4, 2)" },
        where: [],
        answer: "L2", unit: "fm",
        distractors: ["lam * pick(c, 4, 2)", "lam / pick(c, 2, 4)", "lam / pick(c, 16, 4)", "lam", "lam / 8"],
        text: T(
          "Bir hızlandırıcıda protonun de Broglie dalga boyu {lam} fm'dir. Alfa parçacığı (m<sub>α</sub> = 4·m<sub>p</sub>) protonla {if:c == 1|aynı süratle|aynı kinetik enerjiyle} hareket ediyorsa alfa parçacığının de Broglie dalga boyu kaç fm'dir? (Göreli olmayan durum)",
          "In an accelerator the de Broglie wavelength of a proton is {lam} fm. If an alpha particle (m<sub>α</sub> = 4·m<sub>p</sub>) moves {if:c == 1|with the same speed|with the same kinetic energy} as the proton, what is the alpha particle's de Broglie wavelength in fm? (Non-relativistic)",
          "In einem Beschleuniger beträgt die De-Broglie-Wellenlänge eines Protons {lam} fm. Bewegt sich ein Alphateilchen (m<sub>α</sub> = 4·m<sub>p</sub>) {if:c == 1|mit gleicher Geschwindigkeit|mit gleicher kinetischer Energie} wie das Proton, welche De-Broglie-Wellenlänge in fm hat es? (Nichtrelativistisch)"),
        steps: {
          tr: ["λ = h / p. {if:c == 1|Aynı süratte p = m·υ olduğundan λ ∝ 1 / m.|Aynı kinetik enerjide p = √(2·m·E<sub>k</sub>) olduğundan λ ∝ 1 / √m.}", "m<sub>α</sub> = 4·m<sub>p</sub> olduğundan dalga boyu {if:c == 1|4|√4 = 2} kat küçülür.", "λ<sub>α</sub> = {lam} / {=pick(c, 4, 2)} = {L2:1} fm."],
          en: ["λ = h / p. {if:c == 1|At the same speed p = m·υ, so λ ∝ 1 / m.|At the same kinetic energy p = √(2·m·E<sub>k</sub>), so λ ∝ 1 / √m.}", "Since m<sub>α</sub> = 4·m<sub>p</sub>, the wavelength becomes {if:c == 1|4|√4 = 2} times smaller.", "λ<sub>α</sub> = {lam} / {=pick(c, 4, 2)} = {L2:1} fm."],
          de: ["λ = h / p. {if:c == 1|Bei gleicher Geschwindigkeit ist p = m·υ, also λ ∝ 1 / m.|Bei gleicher kinetischer Energie ist p = √(2·m·E<sub>k</sub>), also λ ∝ 1 / √m.}", "Wegen m<sub>α</sub> = 4·m<sub>p</sub> wird die Wellenlänge {if:c == 1|4|√4 = 2}-mal kleiner.", "λ<sub>α</sub> = {lam} / {=pick(c, 4, 2)} = {L2:1} fm."],
        } },
    ],
  });

  add({
    id: "fiz12-zaman-genislemesi", topic: "modern", grade: 12, level: 2,
    vars: { s: { values: [1, 2] }, b: "pick(s, 0.6, 0.8)", g: "pick(s, 1.25, 5 / 3)", t0: { values: [3, 6, 9, 12, 24] }, t: "t0 * g" },
    where: "abs(t * 100 - round(t * 100)) < 0.000001",
    answer: "t", decimals: 2, unit: { tr: "yıl", en: "years", de: "Jahre" },
    distractors: ["t0", "t0 / g", "t0 * b", "t0 * (1 + b)"],
    text: T(
      "Işık hızının {b} katı (v = {b}c) sabit hızla giden bir uzay aracındaki saate göre yolculuk {t0} yıl sürüyor. Dünya'daki bir gözlemciye göre bu yolculuk kaç yıl sürer? (Özel görelilik)",
      "A spacecraft travels at a constant {b}c. By the clock on board the journey takes {t0} years. How long does it take for an observer on Earth, in years? (Special relativity)",
      "Ein Raumschiff fliegt mit konstant {b}c. Nach der Bordzeit dauert die Reise {t0} Jahre. Wie lange dauert sie für einen Beobachter auf der Erde, in Jahren? (Spezielle Relativitätstheorie)"),
    // Kurgular (aynı model: Δt = γ·Δt₀): 1 ana (yolculuk süresi), 2 müonun ömrü, 3 ters soru (hız), 4 yıldıza yolculukta yolcunun süresi,
    // 5 ikizlerin yaş farkı.
    scenarios: [
      {}, // 1: ana kalıp
      { // 2: müon ömrü
        vars: { s: { values: [1, 2] }, b: "pick(s, 0.6, 0.8)", g: "pick(s, 1.25, 5 / 3)", t: "2.2 * g", d1: "2.2", d2: "2.2 / g", d3: "2.2 * b", d4: "2.2 * (1 + b)", d5: "2.2 * g * g" },
        where: [],
        answer: "t", decimals: 2, unit: "μs",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Durgun hâlde ortalama ömrü 2,2 μs olan müonlar, bir hızlandırıcıda ışık hızının {b} katı ({b}c) süratle hareket ediyor. Laboratuvardaki gözlemciye göre müonların ortalama ömrü kaç μs'dir? (Özel görelilik)",
          "Muons with a mean lifetime of 2.2 μs at rest move at {b}c in an accelerator. What is the mean lifetime of the muons for an observer in the laboratory, in μs? (Special relativity)",
          "Myonen mit einer mittleren Lebensdauer von 2,2 μs in Ruhe bewegen sich in einem Beschleuniger mit {b}c. Wie groß ist die mittlere Lebensdauer der Myonen für einen Beobachter im Labor, in μs? (Spezielle Relativitätstheorie)"),
        steps: {
          tr: ["Durgun hâldeki (özzaman) ömür Δt<sub>0</sub> = 2,2 μs'dir; laboratuvardaki gözlemci için hareket eden saat yavaşlar: Δt = γ·Δt<sub>0</sub>.", "γ = 1 / √(1 − {b}²) = {g:3}.", "Δt = {g:3} · 2,2 = {t:2} μs. (Sık hata: ömrü kısaltmak, Δt<sub>0</sub> / γ.)"],
          en: ["The lifetime at rest (proper time) is Δt<sub>0</sub> = 2.2 μs; for the laboratory observer the moving clock runs slow: Δt = γ·Δt<sub>0</sub>.", "γ = 1 / √(1 − {b}²) = {g:3}.", "Δt = {g:3} · 2.2 = {t:2} μs. (Common mistake: shortening the lifetime, Δt<sub>0</sub> / γ.)"],
          de: ["Die Lebensdauer in Ruhe (Eigenzeit) ist Δt<sub>0</sub> = 2,2 μs; für den Laborbeobachter geht die bewegte Uhr langsamer: Δt = γ·Δt<sub>0</sub>.", "γ = 1 / √(1 − {b}²) = {g:3}.", "Δt = {g:3} · 2,2 = {t:2} μs. (Häufiger Fehler: die Lebensdauer verkürzen, Δt<sub>0</sub> / γ.)"],
        } },
      { // 3: ters soru, hız
        vars: {
          j: { values: [1, 2, 3] }, n: { values: [1, 2, 3] }, a: "pick(j, 3, 4, 7)", c: "pick(j, 5, 5, 25)", t0: "n * a", t: "n * c",
          b: "pick(j, 0.8, 0.6, 0.96)", d1: "t0 / t", d2: "1 - t0 / t", d3: "sqrt(1 - t0 / t)", d4: "1 - (t0 / t) * (t0 / t)", d5: "t / t0 - 1",
        },
        where: [],
        answer: "b", decimals: 2, unit: "c",
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Sabit süratle giden bir uzay aracındaki saate göre yolculuk {t0} yıl sürüyor; Dünya'daki bir gözlemci aynı yolculuğun {t} yıl sürdüğünü ölçüyor. Aracın Dünya'ya göre sürati ışık hızının kaç katıdır? (Özel görelilik)",
          "By the clock on a spacecraft travelling at constant speed the journey takes {t0} years; an observer on Earth measures the same journey as lasting {t} years. How many times the speed of light is the speed of the craft relative to the Earth? (Special relativity)",
          "Nach der Uhr eines mit konstanter Geschwindigkeit fliegenden Raumschiffs dauert die Reise {t0} Jahre; ein Beobachter auf der Erde misst für dieselbe Reise {t} Jahre. Das Wievielfache der Lichtgeschwindigkeit ist die Geschwindigkeit des Raumschiffs relativ zur Erde? (Spezielle Relativitätstheorie)"),
        steps: {
          tr: ["Zaman genişlemesi: Δt = γ·Δt<sub>0</sub>, buradan γ = {t} / {t0} = {=t/t0:3}.", "1 − β² = 1 / γ² = {=(t0/t)*(t0/t):4} ve β² = {=1-(t0/t)*(t0/t):4}.", "β = υ / c = {b:2}. (Sık hata: Δt<sub>0</sub> / Δt = {=t0/t:2} değerini hız sanmak.)"],
          en: ["Time dilation: Δt = γ·Δt<sub>0</sub>, so γ = {t} / {t0} = {=t/t0:3}.", "1 − β² = 1 / γ² = {=(t0/t)*(t0/t):4} and β² = {=1-(t0/t)*(t0/t):4}.", "β = υ / c = {b:2}. (Common mistake: taking Δt<sub>0</sub> / Δt = {=t0/t:2} as the speed.)"],
          de: ["Zeitdilatation: Δt = γ·Δt<sub>0</sub>, also γ = {t} / {t0} = {=t/t0:3}.", "1 − β² = 1 / γ² = {=(t0/t)*(t0/t):4} und β² = {=1-(t0/t)*(t0/t):4}.", "β = υ / c = {b:2}. (Häufiger Fehler: Δt<sub>0</sub> / Δt = {=t0/t:2} als Geschwindigkeit nehmen.)"],
        } },
      { // 4: yıldıza yolculukta yolcunun geçirdiği süre
        vars: { s: { values: [1, 2] }, b: "pick(s, 0.6, 0.8)", g: "pick(s, 1.25, 5 / 3)", D: { values: [12, 24, 36, 48, 60] }, t: "D / b", t0: "t / g", d1: "D / b", d2: "D / b * g", d3: "D * b", d4: "D / b * b", d5: "D / (b * g * g)" },
        where: [],
        answer: "t0", decimals: 1, unit: { tr: "yıl", en: "years", de: "Jahre" },
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "Dünya'dan ölçülen uzaklığı {D} ışık yılı olan bir yıldıza, Dünya'ya göre sabit {b}c süratle giden bir uzay aracıyla yolculuk yapılıyor. Araçtaki yolcunun saatine göre yolculuk kaç yıl sürer? (Özel görelilik)",
          "A spacecraft travels at a constant {b}c relative to the Earth to a star whose distance, measured from the Earth, is {D} light-years. How long does the journey take by the clock of a passenger on board, in years? (Special relativity)",
          "Ein Raumschiff fliegt mit konstant {b}c relativ zur Erde zu einem Stern, dessen von der Erde aus gemessene Entfernung {D} Lichtjahre beträgt. Wie lange dauert die Reise nach der Uhr eines Passagiers an Bord, in Jahren? (Spezielle Relativitätstheorie)"),
        steps: {
          tr: ["Dünya'daki gözlemciye göre yolculuk süresi: Δt = D / υ = {D} / {b} = {t:1} yıl.", "Bu süre Dünya'nın saatinde geçen süredir; araçtaki saat yavaş gider: Δt<sub>0</sub> = Δt / γ, γ = {g:3}.", "Δt<sub>0</sub> = {t:1} / {g:3} = {t0:1} yıl. (Sık hata: Dünya'nın süresini cevap olarak vermek.)"],
          en: ["Journey time for the observer on Earth: Δt = D / υ = {D} / {b} = {t:1} years.", "This is the time on the Earth's clock; the clock on board runs slow: Δt<sub>0</sub> = Δt / γ, γ = {g:3}.", "Δt<sub>0</sub> = {t:1} / {g:3} = {t0:1} years. (Common mistake: giving the Earth's time as the answer.)"],
          de: ["Reisedauer für den Beobachter auf der Erde: Δt = D / υ = {D} / {b} = {t:1} Jahre.", "Das ist die Zeit der Erduhr; die Bordluhr geht langsamer: Δt<sub>0</sub> = Δt / γ, γ = {g:3}.", "Δt<sub>0</sub> = {t:1} / {g:3} = {t0:1} Jahre. (Häufiger Fehler: die Zeit der Erde als Antwort angeben.)"],
        } },
      { // 5: ikizlerin yaş farkı
        vars: { s: { values: [1, 2] }, b: "pick(s, 0.6, 0.8)", g: "pick(s, 1.25, 5 / 3)", t0: { values: [12, 24, 36, 48, 60] }, dt: "t0 * (g - 1)", d1: "t0 * g", d2: "t0 / g", d3: "t0 * b", d4: "t0 * (1 - 1 / g)", d5: "t0 * (g - 1) * 2" },
        where: [],
        answer: "dt", decimals: 1, unit: { tr: "yıl", en: "years", de: "Jahre" },
        distractors: ["d1", "d2", "d3", "d4", "d5"],
        text: T(
          "İkizlerden biri Dünya'da kalıyor, diğeri ışık hızının {b} katı ({b}c) sabit süratle giden bir uzay aracıyla yolculuğa çıkıp kendi saatine göre {t0} yıl sonra Dünya'ya dönüyor (hızlanma ve dönüş evreleri önemsenmiyor). Dönüşte Dünya'daki ikiz, yolcu ikizden kaç yıl daha yaşlıdır? (Özel görelilik)",
          "One of a pair of twins stays on Earth; the other travels in a spacecraft at a constant {b}c and returns to Earth after {t0} years by their own clock (acceleration and turn-around phases are neglected). On the return, how many years older is the twin on Earth than the travelling twin? (Special relativity)",
          "Von Zwillingen bleibt einer auf der Erde, der andere fliegt mit einem Raumschiff mit konstant {b}c und kehrt nach seiner eigenen Uhr nach {t0} Jahren zur Erde zurück (Beschleunigungs- und Wendephasen werden vernachlässigt). Um wie viele Jahre ist der Zwilling auf der Erde bei der Rückkehr älter als der reisende Zwilling? (Spezielle Relativitätstheorie)"),
        steps: {
          tr: ["Yolcu ikizin saatinde geçen süre özzamandır: Δt<sub>0</sub> = {t0} yıl. Dünya'daki ikiz için Δt = γ·Δt<sub>0</sub> ve γ = {g:3}.", "Δt = {g:3} · {t0} = {=t0*g:1} yıl.", "Yaş farkı = Δt − Δt<sub>0</sub> = {=t0*g:1} − {t0} = {dt:1} yıl."],
          en: ["The time on the travelling twin's clock is the proper time: Δt<sub>0</sub> = {t0} years. For the twin on Earth Δt = γ·Δt<sub>0</sub> with γ = {g:3}.", "Δt = {g:3} · {t0} = {=t0*g:1} years.", "Age difference = Δt − Δt<sub>0</sub> = {=t0*g:1} − {t0} = {dt:1} years."],
          de: ["Die Zeit auf der Uhr des reisenden Zwillings ist die Eigenzeit: Δt<sub>0</sub> = {t0} Jahre. Für den Zwilling auf der Erde gilt Δt = γ·Δt<sub>0</sub> mit γ = {g:3}.", "Δt = {g:3} · {t0} = {=t0*g:1} Jahre.", "Altersunterschied = Δt − Δt<sub>0</sub> = {=t0*g:1} − {t0} = {dt:1} Jahre."],
        } },
    ],
  });

  add({
    id: "fiz11-kaldirac", topic: "tork", grade: 11, level: 1,
    vars: { G: { values: [200, 300, 400, 600, 900] }, d1: { values: [1, 1.5, 2, 3] }, d2: { values: [0.25, 0.5, 0.75] }, F: "G * d2 / d1" },
    where: "F == round(F)",
    answer: "F", unit: "N",
    distractors: ["G * d1 / d2", "G", "G / 2", "G * d2"],
    text: T(
      "Ağırlığı önemsiz bir kaldıraçla {G} N ağırlığındaki bir taş kaldırılmak isteniyor. Taş destek noktasından {d2} m, kuvvet ise destekten {d1} m uzakta, kaldıraca dik olarak uygulanıyor. Taşı dengede tutmak için gereken kuvvet kaç N'dir?",
      "A lever of negligible weight is used to lift a {G} N stone. The stone is {d2} m from the pivot and the force is applied perpendicular to the lever {d1} m from the pivot. What force is needed to hold the stone in balance, in newtons?",
      "Mit einem Hebel vernachlässigbaren Gewichts soll ein Stein von {G} N gehoben werden. Der Stein ist {d2} m vom Drehpunkt entfernt, die Kraft greift senkrecht {d1} m vom Drehpunkt an. Welche Kraft in Newton hält den Stein im Gleichgewicht?"),
    // Kurgular: aynı model (kaldıraçta tork dengesi F·d_F = G·d_G); farklı iş ve yük.
    scenarios: [
      {}, // 1: taş kaldıran kaldıraç (ana şablon)
      { // 2: kapak açma
        text: T(
          "Ağırlığı önemsiz bir kaldıraçla {G} N ağırlığındaki bir menhol kapağı kaldırılmak isteniyor. Kapak destek noktasından {d2} m, kuvvet ise destekten {d1} m uzakta, kaldıraca dik olarak uygulanıyor. Kapağı dengede tutmak için gereken kuvvet kaç N'dir?",
          "A {G} N manhole cover is to be lifted with a lever of negligible weight. The cover is {d2} m from the fulcrum and the force is applied {d1} m from the fulcrum, perpendicular to the lever. What force is needed to hold the cover in equilibrium, in N?",
          "Mit einem Hebel vernachlässigbarer Gewichtskraft soll ein Kanaldeckel mit {G} N Gewichtskraft angehoben werden. Der Deckel liegt {d2} m vom Drehpunkt entfernt, die Kraft greift {d1} m vom Drehpunkt entfernt senkrecht zum Hebel an. Welche Kraft ist nötig, um den Deckel im Gleichgewicht zu halten, in N?",
        ),
      },
      { // 3: kaya
        text: T(
          "Bir inşaat işçisi, ağırlığı önemsiz bir demir kaldıraçla {G} N ağırlığındaki bir kayayı kaldırmak istiyor. Kaya destek noktasından {d2} m, işçinin kuvveti ise destekten {d1} m uzakta, kaldıraca dik olarak uygulanıyor. Kayayı dengede tutmak için gereken kuvvet kaç N'dir?",
          "A construction worker wants to lift a {G} N boulder with an iron lever of negligible weight. The boulder is {d2} m from the fulcrum and the worker's force is applied {d1} m from the fulcrum, perpendicular to the lever. What force is needed to hold the boulder in equilibrium, in N?",
          "Ein Bauarbeiter will mit einer Eisenstange (Hebel) vernachlässigbarer Gewichtskraft einen Felsbrocken mit {G} N Gewichtskraft anheben. Der Brocken liegt {d2} m vom Drehpunkt entfernt, die Kraft des Arbeiters greift {d1} m vom Drehpunkt entfernt senkrecht zum Hebel an. Welche Kraft ist nötig, um den Brocken im Gleichgewicht zu halten, in N?",
        ),
      },
      { // 4: araç lastiği krikosu
        text: T(
          "Bir oto servisinde, ağırlığı önemsiz bir kaldıraç kolu ile {G} N ağırlığındaki bir motor bloğu kaldırılmak isteniyor. Blok destek noktasından {d2} m, kuvvet ise destekten {d1} m uzakta, kola dik olarak uygulanıyor. Bloğu dengede tutmak için gereken kuvvet kaç N'dir?",
          "In a car workshop an engine block weighing {G} N is to be lifted with a lever arm of negligible weight. The block is {d2} m from the fulcrum and the force is applied {d1} m from the fulcrum, perpendicular to the arm. What force is needed to hold the block in equilibrium, in N?",
          "In einer Autowerkstatt soll ein Motorblock mit {G} N Gewichtskraft mit einem Hebelarm vernachlässigbarer Gewichtskraft angehoben werden. Der Block liegt {d2} m vom Drehpunkt entfernt, die Kraft greift {d1} m vom Drehpunkt entfernt senkrecht zum Arm an. Welche Kraft ist nötig, um den Block im Gleichgewicht zu halten, in N?",
        ),
      },
      { // 5: çiftçi, su deposu / çuval
        text: T(
          "Bir çiftçi, ağırlığı önemsiz bir sopayı kaldıraç olarak kullanıp {G} N ağırlığındaki bir un çuvalını kaldırmak istiyor. Çuval destek noktasından {d2} m, çiftçinin kuvveti ise destekten {d1} m uzakta, kaldıraca dik olarak uygulanıyor. Çuvalı dengede tutmak için gereken kuvvet kaç N'dir?",
          "A farmer wants to lift a {G} N sack of flour using a stick of negligible weight as a lever. The sack is {d2} m from the fulcrum and the farmer's force is applied {d1} m from the fulcrum, perpendicular to the lever. What force is needed to hold the sack in equilibrium, in N?",
          "Ein Landwirt will mit einem Stock vernachlässigbarer Gewichtskraft als Hebel einen Mehlsack mit {G} N Gewichtskraft anheben. Der Sack liegt {d2} m vom Drehpunkt entfernt, die Kraft des Landwirts greift {d1} m vom Drehpunkt entfernt senkrecht zum Hebel an. Welche Kraft ist nötig, um den Sack im Gleichgewicht zu halten, in N?",
        ),
      },
    ],
  });

  add({
    id: "fiz11-makara-verim", topic: "tork", grade: 11, level: 2,
    vars: { G: { values: [200, 300, 400, 600, 800] }, eta: { values: [50, 80, 100] }, F: "G / 2 * 100 / eta" },
    where: "F == round(F)",
    answer: "F", unit: "N",
    distractors: ["G / 2", "G * 100 / eta", "G / 2 * eta / 100", "G"],
    text: T(
      "Tek bir hareketli makarayla {G} N'luk yük sabit hızla yukarı çekiliyor. Makara sisteminin verimi %{eta} olduğuna göre ipe uygulanan kuvvet kaç N'dir?",
      "A {G} N load is raised at constant speed with a single movable pulley. The efficiency of the system is {eta}%. What force is applied to the rope, in newtons?",
      "Eine Last von {G} N wird mit einer einzelnen losen Rolle gleichförmig gehoben. Der Wirkungsgrad beträgt {eta} %. Welche Kraft in Newton wirkt am Seil?"),
    // Kurgular: aynı model (tek hareketli makara, F = G/(2·verim)); farklı iş ve yük.
    scenarios: [
      {}, // 1: yük çeken makara (ana şablon)
      { // 2: inşaat
        text: T(
          "İnşaat işçisi, {G} N'luk bir kova harcı tek hareketli makara kullanarak üst kata sabit hızla çıkarıyor. Düzeneğin %{eta} verimle çalıştığı bilindiğine göre işçinin ipi çekerken uyguladığı kuvvet kaç N'dir?",
          "A construction worker raises a {G} N bucket of mortar to the upper floor at constant speed using one movable pulley. Knowing the set-up works at {eta}% efficiency, what force does the worker apply while pulling the rope, in N?",
          "Ein Bauarbeiter hebt einen Eimer Mörtel mit {G} N Gewichtskraft mit einer einzigen losen Rolle gleichmäßig ins Obergeschoss. Die Anordnung arbeitet mit einem Wirkungsgrad von {eta} %. Mit welcher Kraft zieht der Arbeiter am Seil, in N?",
        ),
      },
      { // 3: kuyu
        text: T(
          "Bir köy kuyusunda tek bir hareketli makarayla {G} N ağırlığındaki dolu bir su kabı sabit hızla yukarı çekiliyor. Makara sisteminin verimi %{eta} olduğuna göre ipe uygulanan kuvvet kaç N'dir?",
          "In a village well a full water container weighing {G} N is pulled up at constant speed with a single movable pulley. The efficiency of the pulley system is {eta}%. What force is applied to the rope, in N?",
          "In einem Dorfbrunnen wird ein volles Wassergefäß mit {G} N Gewichtskraft mit einer einzigen losen Rolle mit konstanter Geschwindigkeit nach oben gezogen. Der Wirkungsgrad des Rollensystems beträgt {eta} %. Welche Kraft wirkt auf das Seil, in N?",
        ),
      },
      { // 4: depo, koli
        text: T(
          "Bir depoda tek bir hareketli makarayla {G} N ağırlığındaki bir koli sabit hızla raftan yukarı çekiliyor. Makara sisteminin verimi %{eta} olduğuna göre ipe uygulanan kuvvet kaç N'dir?",
          "In a warehouse a parcel weighing {G} N is pulled up to a shelf at constant speed with a single movable pulley. The efficiency of the pulley system is {eta}%. What force is applied to the rope, in N?",
          "In einem Lager wird ein Paket mit {G} N Gewichtskraft mit einer einzigen losen Rolle mit konstanter Geschwindigkeit zu einem Regal hochgezogen. Der Wirkungsgrad des Rollensystems beträgt {eta} %. Welche Kraft wirkt auf das Seil, in N?",
        ),
      },
      { // 5: gemi/tiyatro sahnesi dekor
        text: T(
          "Bir tiyatro sahnesinde tek bir hareketli makarayla {G} N ağırlığındaki bir dekor panosu sabit hızla yukarı çekiliyor. Makara sisteminin verimi %{eta} olduğuna göre ipe uygulanan kuvvet kaç N'dir?",
          "On a theatre stage a set panel weighing {G} N is pulled up at constant speed with a single movable pulley. The efficiency of the pulley system is {eta}%. What force is applied to the rope, in N?",
          "Auf einer Theaterbühne wird eine Kulissenwand mit {G} N Gewichtskraft mit einer einzigen losen Rolle mit konstanter Geschwindigkeit nach oben gezogen. Der Wirkungsgrad des Rollensystems beträgt {eta} %. Welche Kraft wirkt auf das Seil, in N?",
        ),
      },
    ],
  });

  add({
    id: "fiz11-kutle-merkezi", topic: "tork", grade: 11, level: 2,
    vars: { m1: { values: [1, 2, 3, 4] }, m2: { values: [1, 2, 3, 4, 6] }, L: { values: [60, 90, 120] }, x: "m2 * L / (m1 + m2)" },
    where: ["m1 != m2", "x == round(x)"],
    answer: "x", unit: "cm",
    distractors: ["m1 * L / (m1 + m2)", "L / 2", "m2 * L / m1", "L - m1 * L / (m1 + m2) + 10"],
    text: T(
      "Kütlesi önemsiz, {L} cm uzunluğundaki bir çubuğun sol ucunda {m1} kg, sağ ucunda {m2} kg kütleli küçük cisimler bulunuyor. Sistemin kütle merkezi çubuğun sol ucundan kaç cm uzaktadır?",
      "A massless rod {L} cm long has a small {m1} kg mass at its left end and a {m2} kg mass at its right end. How far from the left end is the centre of mass, in cm?",
      "Ein masseloser Stab der Länge {L} cm trägt am linken Ende eine kleine Masse von {m1} kg und am rechten Ende {m2} kg. Wie weit vom linken Ende liegt der Schwerpunkt, in cm?"),
    // Kurgular: aynı model (x_km = (m₁·0 + m₂·L)/(m₁+m₂)); farklı düzenek.
    scenarios: [
      {}, // 1: çubuğun uçlarında iki cisim (ana şablon)
      { // 2: omuz sopası, kovalar
        text: T(
          "Kütlesi önemsiz, {L} cm uzunluğundaki bir omuz sopasının sol ucuna {m1} kg, sağ ucuna {m2} kg kütleli birer su kovası asılmıştır. Sistemin kütle merkezi sopanın sol ucundan kaç cm uzaktadır?",
          "A water bucket of {m1} kg hangs from the left end and one of {m2} kg from the right end of a carrying pole of negligible mass and length {L} cm. How far is the centre of mass of the system from the left end of the pole, in cm?",
          "An einem Tragholz vernachlässigbarer Masse und der Länge {L} cm hängt am linken Ende ein Wassereimer von {m1} kg und am rechten Ende einer von {m2} kg. Wie weit ist der Schwerpunkt des Systems vom linken Ende des Holzes entfernt, in cm?",
        ),
      },
      { // 3: halter
        text: T(
          "Kütlesi önemsiz, {L} cm uzunluğundaki bir halter çubuğunun sol ucunda {m1} kg, sağ ucunda {m2} kg kütleli disk takımları bulunuyor. Sistemin kütle merkezi çubuğun sol ucundan kaç cm uzaktadır?",
          "A barbell bar of negligible mass and length {L} cm carries weight plates of {m1} kg at its left end and {m2} kg at its right end. How far is the centre of mass of the system from the left end of the bar, in cm?",
          "Eine Hantelstange vernachlässigbarer Masse und der Länge {L} cm trägt am linken Ende Scheiben von {m1} kg und am rechten Ende Scheiben von {m2} kg. Wie weit ist der Schwerpunkt des Systems vom linken Ende der Stange entfernt, in cm?",
        ),
      },
      { // 4: mobil / dekor
        text: T(
          "Kütlesi önemsiz, {L} cm uzunluğundaki ince bir çubuğun sol ucuna {m1} kg, sağ ucuna {m2} kg kütleli süs topları takılmış. Sistemin kütle merkezi çubuğun sol ucundan kaç cm uzaktadır?",
          "Decorative balls of {m1} kg and {m2} kg are attached to the left and right ends of a thin rod of negligible mass and length {L} cm. How far is the centre of mass of the system from the left end of the rod, in cm?",
          "An den Enden eines dünnen Stabes vernachlässigbarer Masse und der Länge {L} cm sind links eine Zierkugel von {m1} kg und rechts eine von {m2} kg befestigt. Wie weit ist der Schwerpunkt des Systems vom linken Ende des Stabes entfernt, in cm?",
        ),
      },
      { // 5: çift atomlu molekül modeli
        text: T(
          "Bir çift atomlu molekül, kütlesi önemsiz {L} cm uzunluğundaki bir çubuğun uçlarına yerleştirilen iki kürenin modeliyle gösteriliyor: sol uçtaki kürenin kütlesi {m1} kg, sağ uçtakinin kütlesi {m2} kg'dır. Sistemin kütle merkezi çubuğun sol ucundan kaç cm uzaktadır?",
          "A diatomic molecule is modelled by two spheres at the ends of a rod of negligible mass and length {L} cm: the left sphere has a mass of {m1} kg and the right sphere {m2} kg. How far is the centre of mass of the system from the left end of the rod, in cm?",
          "Ein zweiatomiges Molekül wird durch zwei Kugeln an den Enden eines Stabes vernachlässigbarer Masse und der Länge {L} cm modelliert: Die linke Kugel hat die Masse {m1} kg, die rechte {m2} kg. Wie weit ist der Schwerpunkt des Systems vom linken Ende des Stabes entfernt, in cm?",
        ),
      },
    ],
  });

  add({
    id: "fiz11-paralel-levha", topic: "elektrikalan", grade: 11, level: 1,
    vars: { V: { values: [100, 200, 300, 600, 1200] }, d: { values: [0.02, 0.05, 0.1, 0.2] }, E: "V / d" },
    answer: "E", unit: "V/m",
    distractors: ["V * d", "V", "V / (2 * d)", "V / (d * 100)"],
    text: T(
      "Aralarında {d} m uzaklık bulunan, birbirine paralel iki iletken levha arasına {V} V'luk potansiyel farkı uygulanıyor. Levhalar arasındaki düzgün elektrik alanın büyüklüğü kaç V/m'dir?",
      "Two parallel conducting plates {d} m apart have a potential difference of {V} V. What is the magnitude of the uniform electric field between them, in V/m?",
      "Zwischen zwei parallelen leitenden Platten im Abstand {d} m liegt eine Spannung von {V} V. Wie groß ist das homogene elektrische Feld in V/m?"),
    // Kurgular: levhalar, yağ damlası deneyi, toz tutucu (filtre), katot ışınları tüpü sapma plakaları, havada kıvılcım (kuru hava)
    scenarios: [
      {},
      { text: T(
        "Bir yağ damlası deneyinde, aralarında {d} m uzaklık bulunan yatay iki metal levhaya {V} V'luk gerilim uygulanıyor. Levhalar arasında asılı kalan damlanın bulunduğu yerdeki düzgün elektrik alanın büyüklüğü kaç V/m'dir?",
        "In an oil-drop experiment, a voltage of {V} V is applied to two horizontal metal plates {d} m apart. What is the magnitude of the uniform electric field at the place where the drop hangs between the plates, in V/m?",
        "Bei einem Öltröpfchenversuch liegt an zwei waagerechten Metallplatten im Abstand {d} m eine Spannung von {V} V. Wie groß ist das homogene elektrische Feld dort, wo das Tröpfchen zwischen den Platten schwebt, in V/m?") },
      { text: T(
        "Bir fabrika bacasındaki toz tutucuda aralarında {d} m uzaklık bulunan düşey iki metal levhaya {V} V'luk gerilim uygulanıyor. Levhaların arasından geçen toz zerreleri hangi büyüklükte düzgün bir alan içindedir? (V/m cinsinden)",
        "In a dust precipitator in a factory chimney, a voltage of {V} V is applied across two vertical metal plates {d} m apart. What is the magnitude of the uniform field the dust particles pass through, in V/m?",
        "In einem Staubfilter im Fabrikschornstein liegt an zwei senkrechten Metallplatten im Abstand {d} m eine Spannung von {V} V. Wie groß ist das homogene Feld, durch das die Staubteilchen laufen, in V/m?") },
      { text: T(
        "Eski bir osiloskop tüpünde elektron demetini düşey olarak saptıran, aralarında {d} m uzaklık bulunan iki sapma plakasına {V} V'luk gerilim uygulanıyor. Plakalar arasındaki düzgün alanın büyüklüğü kaç V/m'dir?",
        "In an old oscilloscope tube, a voltage of {V} V is applied to the two deflection plates, {d} m apart, that deflect the electron beam vertically. What is the magnitude of the uniform field between the plates, in V/m?",
        "In einer alten Oszilloskopröhre liegt an den beiden Ablenkplatten im Abstand {d} m, die den Elektronenstrahl senkrecht ablenken, eine Spannung von {V} V. Wie groß ist das homogene Feld zwischen den Platten, in V/m?") },
      { text: T(
        "Bir öğrenci, aralarında {d} m uzaklık bulunan iki yalıtkan saplı metal levhayı {V} V'luk bir yüksek gerilim kaynağına bağlıyor ve levhaların arasına küçük bir kâğıt parçası bırakıyor. Kâğıdın bulunduğu yerde levhalar arasındaki düzgün alanın büyüklüğü kaç V/m'dir?",
        "A student connects two metal plates on insulating handles, {d} m apart, to a {V} V high-voltage supply and places a small scrap of paper between them. What is the magnitude of the uniform field between the plates where the paper lies, in V/m?",
        "Eine Schülerin schließt zwei Metallplatten auf Isoliergriffen im Abstand {d} m an eine {V}-V-Hochspannungsquelle an und legt ein kleines Papierstück dazwischen. Wie groß ist das homogene Feld zwischen den Platten an der Stelle des Papiers, in V/m?") },
    ],
  });

  QB.solve({
    "fiz11-transformator": {
      tr: ["İdeal transformatörde gerilimler sarım sayılarıyla orantılıdır: V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>.", "V<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "{if:Ns > Np|Sarım sayısı arttığı için gerilim yükselir (yükseltici trafo).|Sarım sayısı azaldığı için gerilim düşer (düşürücü trafo).}"],
      en: ["In an ideal transformer the voltages are proportional to the turns: V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>.", "V<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "{if:Ns > Np|More turns on the secondary, so the voltage rises (step-up).|Fewer turns on the secondary, so the voltage falls (step-down).}"],
      de: ["Beim idealen Transformator verhalten sich die Spannungen wie die Windungszahlen: U<sub>s</sub> / U<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub>.", "U<sub>s</sub> = {Vp} · {Ns} / {Np} = {Vs} V.", "{if:Ns > Np|Mehr Windungen sekundär: Die Spannung steigt (Aufwärtstransformator).|Weniger Windungen sekundär: Die Spannung sinkt (Abwärtstransformator).}"],
    },
    "fiz12-gezegen-g": {
      tr: ["Yüzeydeki yer çekimi ivmesi: g = G · M / R².", "Kütle {k} katına çıkınca g {k} katına çıkar; yarıçap {n} katına çıkınca g, {n}² = {=n*n} katına iner.", "g<sub>gezegen</sub> = 10 · {k} / {=n*n} = {g} m/s²."],
      en: ["Surface gravity: g = G · M / R².", "{k} times the mass multiplies g by {k}; {n} times the radius divides g by {n}² = {=n*n}.", "g<sub>planet</sub> = 10 · {k} / {=n*n} = {g} m/s²."],
      de: ["Fallbeschleunigung an der Oberfläche: g = G · M / R².", "Die {k}-fache Masse vervielfacht g mit {k}; der {n}-fache Radius teilt g durch {n}² = {=n*n}.", "g<sub>Planet</sub> = 10 · {k} / {=n*n} = {g} m/s²."],
    },
    "fiz12-kepler": {
      tr: ["Kepler'in 3. yasası: T² / r³ aynı yıldızın çevresindeki tüm gezegenler için sabittir.", "T² = 1² · ({k})³ = {=k*k*k} → T = √{=k*k*k}.", "T = {=k*sqrt(k)} yıl."],
      en: ["Kepler's third law: T² / r³ is the same for all planets orbiting the same star.", "T² = 1² · ({k})³ = {=k*k*k} → T = √{=k*k*k}.", "T = {=k*sqrt(k)} years."],
      de: ["Drittes keplersches Gesetz: T² / r³ ist für alle Planeten desselben Sterns gleich.", "T² = 1² · ({k})³ = {=k*k*k} → T = √{=k*k*k}.", "T = {=k*sqrt(k)} Jahre."],
    },
    "fiz12-young": {
      tr: ["Ardışık iki aydınlık saçak arası: Δx = λ · L / d.", "Birimleri çevirelim: λ = {lam}·10<sup>−9</sup> m, d = {d}·10<sup>−3</sup> m.", "Δx = {lam}·10<sup>−9</sup> · {L} / ({d}·10<sup>−3</sup>) = {=lam*L/d/1000000:6} m = {dx} mm.", "Yorum: dalga boyu ya da perde uzaklığı arttıkça saçaklar açılır; yarıklar yaklaştıkça da açılır."],
      en: ["Spacing of neighbouring bright fringes: Δx = λ · L / d.", "Convert units: λ = {lam}·10<sup>−9</sup> m, d = {d}·10<sup>−3</sup> m.", "Δx = {lam}·10<sup>−9</sup> · {L} / ({d}·10<sup>−3</sup>) = {=lam*L/d/1000000:6} m = {dx} mm.", "Interpretation: a longer wavelength or a more distant screen spreads the fringes; so do slits that are closer together."],
      de: ["Abstand benachbarter heller Streifen: Δx = λ · L / d.", "Einheiten umrechnen: λ = {lam}·10<sup>−9</sup> m, d = {d}·10<sup>−3</sup> m.", "Δx = {lam}·10<sup>−9</sup> · {L} / ({d}·10<sup>−3</sup>) = {=lam*L/d/1000000:6} m = {dx} mm.", "Deutung: Größere Wellenlänge oder größerer Schirmabstand weiten die Streifen; ein kleinerer Spaltabstand ebenso."],
    },
    "fiz12-yari-omur": {
      tr: ["Her yarı ömürde bozunmamış madde miktarı yarıya iner.", "Geçen yarı ömür sayısı: n = {t} / {T} = {n}.", "N = N<sub>0</sub> / 2<sup>n</sup> = {N0} / {=2^n} = {=N0/2^n} g.", "Dikkat: Bozunan miktar ise {N0} − {=N0/2^n} = {=N0-N0/2^n} g'dır."],
      en: ["Every half-life, the amount of undecayed substance halves.", "Number of half-lives: n = {t} / {T} = {n}.", "N = N<sub>0</sub> / 2<sup>n</sup> = {N0} / {=2^n} = {=N0/2^n} g.", "Note: the decayed amount is {N0} − {=N0/2^n} = {=N0-N0/2^n} g."],
      de: ["Nach jeder Halbwertszeit halbiert sich die unzerfallene Menge.", "Anzahl der Halbwertszeiten: n = {t} / {T} = {n}.", "N = N<sub>0</sub> / 2<sup>n</sup> = {N0} / {=2^n} = {=N0/2^n} g.", "Achtung: Zerfallen sind {N0} − {=N0/2^n} = {=N0-N0/2^n} g."],
    },
    "fiz12-bohr": {
      tr: ["Yayımlanan fotonun enerjisi iki düzeyin enerji farkıdır: E = E<sub>{n2}</sub> − E<sub>{n1}</sub>.", "E<sub>{n2}</sub> = −13,6 / {=n2*n2} = {=-13.6/(n2*n2):2} eV; E<sub>{n1}</sub> = −13,6 / {=n1*n1} = {=-13.6/(n1*n1):2} eV.", "E = {=-13.6/(n2*n2):2} − ({=-13.6/(n1*n1):2}) = {E:2} eV.", "{if:n1 == 1|n = 1'e inen geçişler Lyman serisidir (morötesi).|n = {n1} düzeyine inen geçişler {if:n1 == 2|Balmer serisidir (çoğu görünür bölgede).|Paschen serisidir (kızılötesi).}}"],
      en: ["The photon energy is the difference of the two levels: E = E<sub>{n2}</sub> − E<sub>{n1}</sub>.", "E<sub>{n2}</sub> = −13.6 / {=n2*n2} = {=-13.6/(n2*n2):2} eV; E<sub>{n1}</sub> = −13.6 / {=n1*n1} = {=-13.6/(n1*n1):2} eV.", "E = {=-13.6/(n2*n2):2} − ({=-13.6/(n1*n1):2}) = {E:2} eV.", "{if:n1 == 1|Transitions down to n = 1 form the Lyman series (ultraviolet).|Transitions down to n = {n1} form the {if:n1 == 2|Balmer series (mostly visible).|Paschen series (infrared).}}"],
      de: ["Die Photonenenergie ist die Differenz der Niveaus: E = E<sub>{n2}</sub> − E<sub>{n1}</sub>.", "E<sub>{n2}</sub> = −13,6 / {=n2*n2} = {=-13.6/(n2*n2):2} eV; E<sub>{n1}</sub> = −13,6 / {=n1*n1} = {=-13.6/(n1*n1):2} eV.", "E = {=-13.6/(n2*n2):2} − ({=-13.6/(n1*n1):2}) = {E:2} eV.", "{if:n1 == 1|Übergänge nach n = 1 bilden die Lyman-Serie (Ultraviolett).|Übergänge nach n = {n1} bilden die {if:n1 == 2|Balmer-Serie (meist sichtbar).|Paschen-Serie (Infrarot).}}"],
    },
    "fiz12-de-broglie": {
      tr: ["de Broglie dalga boyu: λ = h / (m · v) = h / p.", "Kütle {k}, hız {n} katına çıkınca momentum {k} · {n} = {=k*n} katına çıkar; dalga boyu {=k*n} katına iner.", "λ' = {lam} / {=k*n} = {L2} pm."],
      en: ["de Broglie wavelength: λ = h / (m · v) = h / p.", "With mass × {k} and speed × {n}, the momentum is multiplied by {k} · {n} = {=k*n}, so the wavelength is divided by {=k*n}.", "λ' = {lam} / {=k*n} = {L2} pm."],
      de: ["De-Broglie-Wellenlänge: λ = h / (m · v) = h / p.", "Masse × {k} und Geschwindigkeit × {n}: Der Impuls wird mit {k} · {n} = {=k*n} multipliziert, die Wellenlänge durch {=k*n} geteilt.", "λ' = {lam} / {=k*n} = {L2} pm."],
    },
    "fiz12-zaman-genislemesi": {
      tr: ["Hareketli saatin ölçtüğü süre öz zamandır (t<sub>0</sub>); dışarıdaki gözlemci daha uzun süre ölçer: t = γ · t<sub>0</sub>.", "γ = 1 / √(1 − v²/c²) = 1 / √(1 − {b}²) = 1 / √{=1-b*b:2} = 1 / {=sqrt(1-b*b):2} = {=g:4}.", "t = {=g:4} · {t0} = {t:2} yıl."],
      en: ["The time measured by the moving clock is the proper time (t<sub>0</sub>); an outside observer measures a longer time: t = γ · t<sub>0</sub>.", "γ = 1 / √(1 − v²/c²) = 1 / √(1 − {b}²) = 1 / √{=1-b*b:2} = 1 / {=sqrt(1-b*b):2} = {=g:4}.", "t = {=g:4} · {t0} = {t:2} years."],
      de: ["Die Zeit der bewegten Uhr ist die Eigenzeit (t<sub>0</sub>); ein äußerer Beobachter misst länger: t = γ · t<sub>0</sub>.", "γ = 1 / √(1 − v²/c²) = 1 / √(1 − {b}²) = 1 / √{=1-b*b:2} = 1 / {=sqrt(1-b*b):2} = {=g:4}.", "t = {=g:4} · {t0} = {t:2} Jahre."],
    },
    "fiz11-kaldirac": {
      tr: ["Destek noktasına göre tork dengesi: F · d<sub>F</sub> = G · d<sub>G</sub>.", "F · {d1} = {G} · {d2} → F = {=G*d2} / {d1} = {F} N.", "Kuvvet kolu yük kolundan uzun olduğu için kuvvetten kazanç sağlanır (ama kuvvet daha uzun yol alır)."],
      en: ["Torque balance about the pivot: F · d<sub>F</sub> = W · d<sub>W</sub>.", "F · {d1} = {G} · {d2} → F = {=G*d2} / {d1} = {F} N.", "The effort arm is longer than the load arm, so force is gained (but the effort moves further)."],
      de: ["Drehmomentgleichgewicht um den Drehpunkt: F · d<sub>F</sub> = G · d<sub>G</sub>.", "F · {d1} = {G} · {d2} → F = {=G*d2} / {d1} = {F} N.", "Der Kraftarm ist länger als der Lastarm: Man spart Kraft, muss aber einen längeren Weg gehen."],
    },
    "fiz11-makara-verim": {
      tr: ["İdeal tek hareketli makarada yük iki ip kolu tarafından taşınır: F<sub>ideal</sub> = G / 2 = {=G/2} N.", "Verim = ideal kuvvet / gerçek kuvvet (sürtünme ve makara ağırlığı nedeniyle gerçek kuvvet daha büyüktür).", "F = F<sub>ideal</sub> / verim = {=G/2} / {=eta/100} = {F} N."],
      en: ["With an ideal single movable pulley two rope segments carry the load: F<sub>ideal</sub> = W / 2 = {=G/2} N.", "Efficiency = ideal force / actual force (friction and pulley weight make the actual force larger).", "F = F<sub>ideal</sub> / efficiency = {=G/2} / {=eta/100} = {F} N."],
      de: ["Bei einer idealen losen Rolle tragen zwei Seilstücke die Last: F<sub>ideal</sub> = G / 2 = {=G/2} N.", "Wirkungsgrad = ideale Kraft / tatsächliche Kraft (Reibung und Rollengewicht vergrößern die Kraft).", "F = F<sub>ideal</sub> / Wirkungsgrad = {=G/2} / {=eta/100} = {F} N."],
    },
    "fiz11-kutle-merkezi": {
      tr: ["Sol ucu başlangıç alalım: x₁ = 0, x₂ = {L} cm.", "x<sub>km</sub> = (m₁ · x₁ + m₂ · x₂) / (m₁ + m₂) = ({m1} · 0 + {m2} · {L}) / ({m1} + {m2}).", "x<sub>km</sub> = {=m2*L} / {=m1+m2} = {x} cm.", "Kütle merkezi her zaman ağır olan cisme daha yakındır."],
      en: ["Take the left end as the origin: x₁ = 0, x₂ = {L} cm.", "x<sub>cm</sub> = (m₁ · x₁ + m₂ · x₂) / (m₁ + m₂) = ({m1} · 0 + {m2} · {L}) / ({m1} + {m2}).", "x<sub>cm</sub> = {=m2*L} / {=m1+m2} = {x} cm.", "The centre of mass is always closer to the heavier mass."],
      de: ["Linkes Ende als Ursprung: x₁ = 0, x₂ = {L} cm.", "x<sub>S</sub> = (m₁ · x₁ + m₂ · x₂) / (m₁ + m₂) = ({m1} · 0 + {m2} · {L}) / ({m1} + {m2}).", "x<sub>S</sub> = {=m2*L} / {=m1+m2} = {x} cm.", "Der Schwerpunkt liegt immer näher an der größeren Masse."],
    },
    "fiz11-paralel-levha": {
      tr: ["Paralel levhalar arasında elektrik alan düzgündür: E = V / d.", "E = {V} / {d} = {E} V/m (= {E} N/C).", "Alan, (+) levhadan (−) levhaya doğrudur."],
      en: ["Between parallel plates the field is uniform: E = V / d.", "E = {V} / {d} = {E} V/m (= {E} N/C).", "It points from the positive plate to the negative plate."],
      de: ["Zwischen parallelen Platten ist das Feld homogen: E = U / d.", "E = {V} / {d} = {E} V/m (= {E} N/C).", "Es zeigt von der positiven zur negativen Platte."],
    },
  });
})();
