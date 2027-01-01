// FİZİK · 9. ve 10. sınıf (TYT) eksik konular: kavram soruları ve yeni hesap kalıpları
// Tüm sorular ve çözümler bu proje için özgün olarak yazılmıştır.  g = 10 m/s².
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", ...t });
  // Kavram varyantı: q (soru), right (doğru), wrong (yanlışlar), why (gerekçe)
  const V = (q, right, wrong, why) => ({ q, right, wrong, why });

  // ===================== KAVRAM SORULARI =====================

  add({
    id: "fiz9-kavram-buyuklukler", topic: "bilim", grade: 9, level: 1,
    bank: [
      V(T("Aşağıdakilerden hangisi SI birim sisteminde <b>temel</b> büyüklüklerden biridir?", "Which of the following is a <b>base</b> quantity in the SI system?", "Welche der folgenden Größen ist eine <b>Basisgröße</b> im SI?"),
        T("Kütle", "Mass", "Masse"),
        [T("Hız", "Velocity", "Geschwindigkeit"), T("Kuvvet", "Force", "Kraft"), T("Enerji", "Energy", "Energie"), T("Basınç", "Pressure", "Druck"), T("Özkütle", "Density", "Dichte")],
        T("SI'da yedi temel büyüklük vardır: uzunluk, kütle, zaman, elektrik akımı, sıcaklık, madde miktarı ve ışık şiddeti. Hız, kuvvet, enerji, basınç ve özkütle bunlardan türetilir (ör. hız = uzunluk / zaman).",
          "The SI has seven base quantities: length, mass, time, electric current, temperature, amount of substance and luminous intensity. Velocity, force, energy, pressure and density are derived from them (e.g. velocity = length / time).",
          "Das SI hat sieben Basisgrößen: Länge, Masse, Zeit, elektrische Stromstärke, Temperatur, Stoffmenge und Lichtstärke. Geschwindigkeit, Kraft, Energie, Druck und Dichte sind daraus abgeleitet (z. B. Geschwindigkeit = Länge / Zeit).")),
      V(T("Aşağıdakilerden hangisi <b>vektörel</b> bir büyüklüktür?", "Which of the following is a <b>vector</b> quantity?", "Welche der folgenden Größen ist eine <b>vektorielle</b> Größe?"),
        T("Kuvvet", "Force", "Kraft"),
        [T("Kütle", "Mass", "Masse"), T("Sıcaklık", "Temperature", "Temperatur"), T("Enerji", "Energy", "Energie"), T("Zaman", "Time", "Zeit"), T("Hacim", "Volume", "Volumen")],
        T("Vektörel büyüklüklerin büyüklüğü yanında yönü de vardır. Kuvvet, hız, ivme, yer değiştirme vektöreldir; kütle, sıcaklık, enerji, zaman ve hacim yalnızca sayı ve birimle ifade edilen skaler büyüklüklerdir.",
          "Vector quantities have a direction as well as a magnitude. Force, velocity, acceleration and displacement are vectors; mass, temperature, energy, time and volume are scalars, described by a number and a unit only.",
          "Vektorielle Größen haben neben dem Betrag eine Richtung. Kraft, Geschwindigkeit, Beschleunigung und Verschiebung sind Vektoren; Masse, Temperatur, Energie, Zeit und Volumen sind Skalare.")),
      V(T("Aşağıdakilerden hangisi <b>skaler</b> bir büyüklüktür?", "Which of the following is a <b>scalar</b> quantity?", "Welche der folgenden Größen ist eine <b>skalare</b> Größe?"),
        T("Enerji", "Energy", "Energie"),
        [T("Hız", "Velocity", "Geschwindigkeit"), T("İvme", "Acceleration", "Beschleunigung"), T("Kuvvet", "Force", "Kraft"), T("Yer değiştirme", "Displacement", "Verschiebung"), T("Momentum", "Momentum", "Impuls")],
        T("Enerjinin yönü yoktur; yalnızca büyüklüğü (ör. 50 J) vardır, bu yüzden skalerdir. Hız, ivme, kuvvet, yer değiştirme ve momentumun hem büyüklüğü hem yönü vardır.",
          "Energy has no direction, only a size (e.g. 50 J), so it is a scalar. Velocity, acceleration, force, displacement and momentum have both magnitude and direction.",
          "Energie hat keine Richtung, nur einen Betrag (z. B. 50 J), ist also skalar. Geschwindigkeit, Beschleunigung, Kraft, Verschiebung und Impuls haben Betrag und Richtung.")),
      V(T("Kuvvetin birimi olan newton (N), SI temel birimleri cinsinden aşağıdakilerden hangisine eşittir?", "The newton (N), the unit of force, is equal to which of the following in SI base units?", "Das Newton (N), die Einheit der Kraft, entspricht in SI-Basiseinheiten welchem Ausdruck?"),
        T("kg·m/s²", "kg·m/s²", "kg·m/s²"),
        [T("kg·m/s", "kg·m/s", "kg·m/s"), T("kg·m²/s²", "kg·m²/s²", "kg·m²/s²"), T("kg/(m·s²)", "kg/(m·s²)", "kg/(m·s²)"), T("kg·s/m", "kg·s/m", "kg·s/m"), T("g·cm/s²", "g·cm/s²", "g·cm/s²")],
        T("F = m · a olduğundan birim kg · (m/s²) = kg·m/s²'dir. kg·m/s momentumun, kg·m²/s² enerjinin (joule), kg/(m·s²) basıncın (pascal) birimidir; g·cm/s² ise CGS birimi olan dyn'dir.",
          "Since F = m · a, the unit is kg · (m/s²) = kg·m/s². kg·m/s is the unit of momentum, kg·m²/s² of energy (joule), kg/(m·s²) of pressure (pascal); g·cm/s² is the CGS unit dyne.",
          "Wegen F = m · a ist die Einheit kg · (m/s²) = kg·m/s². kg·m/s ist die Einheit des Impulses, kg·m²/s² der Energie (Joule), kg/(m·s²) des Drucks (Pascal); g·cm/s² ist die CGS-Einheit dyn.")),
      V(T("Aşağıdaki olaylardan hangisi fiziğin <b>mekanik</b> alt alanının inceleme konusudur?", "Which of the following is studied in the <b>mechanics</b> branch of physics?", "Welcher der folgenden Vorgänge gehört zum Teilgebiet <b>Mechanik</b>?"),
        T("Bir topun eğik olarak atılması", "A ball being thrown at an angle", "Ein schräg geworfener Ball"),
        [T("Gökkuşağının oluşması", "A rainbow forming", "Die Entstehung eines Regenbogens"), T("Bir mıknatısın demir tozlarını çekmesi", "A magnet attracting iron filings", "Ein Magnet zieht Eisenspäne an"), T("Buzun erimesi", "Ice melting", "Eis schmilzt"), T("Radyoaktif bir çekirdeğin bozunması", "A radioactive nucleus decaying", "Ein radioaktiver Kern zerfällt"), T("Bir lazerin ışık üretmesi", "A laser producing light", "Ein Laser erzeugt Licht")],
        T("Mekanik, cisimlerin hareketini ve kuvvetleri inceler; atış hareketi bu alandadır. Gökkuşağı optiğin, mıknatıs elektromanyetizmanın, erime termodinamiğin, bozunma nükleer fiziğin, lazer ise atom fiziği ve optiğin konusudur.",
          "Mechanics studies motion and forces, so projectile motion belongs here. A rainbow is optics, a magnet electromagnetism, melting thermodynamics, decay nuclear physics and a laser atomic physics and optics.",
          "Die Mechanik untersucht Bewegungen und Kräfte; der Wurf gehört dazu. Regenbogen = Optik, Magnet = Elektromagnetismus, Schmelzen = Thermodynamik, Zerfall = Kernphysik, Laser = Atomphysik und Optik.")),
    ],
  });

  add({
    id: "fiz9-kavram-madde", topic: "madde", grade: 9, level: 2,
    bank: [
      V(T("Suyun ince bir cam boruda kap içindeki seviyesinden yukarı yükselmesinin (kılcallık) nedeni aşağıdakilerden hangisidir?", "Why does water rise above its level in a narrow glass tube (capillarity)?", "Warum steigt Wasser in einem dünnen Glasrohr über den Wasserspiegel (Kapillarität)?"),
        Object.assign(T("Su ile cam arasındaki adezyonun, su tanecikleri arasındaki kohezyondan büyük olması", "The adhesion between water and glass is greater than the cohesion between water particles", "Die Adhäsion zwischen Wasser und Glas ist größer als die Kohäsion zwischen den Wasserteilchen"), { v2: T("Su–cam adezyonunun, su içindeki kohezyondan büyük olması", "Water–glass adhesion exceeds cohesion within the water", "Die Adhäsion Wasser–Glas ist größer als die Kohäsion im Wasser") }),
        [Object.assign(T("Kohezyonun adezyondan büyük olması", "Cohesion is greater than adhesion", "Die Kohäsion ist größer als die Adhäsion"), { v2: T("Su içindeki kohezyonun, su–cam adezyonundan büyük olması", "Cohesion within the water exceeds water–glass adhesion", "Die Kohäsion im Wasser ist größer als die Adhäsion Wasser–Glas") }), Object.assign(T("Suyun özkütlesinin camınkinden küçük olması", "Water is less dense than glass", "Wasser hat eine kleinere Dichte als Glas"), { v2: T("Suyun özkütlesinin camın özkütlesinden küçük olması", "Water is less dense than the glass tube itself", "Wasser hat eine kleinere Dichte als das Glas des Rohrs") }), Object.assign(T("Boru içindeki açık hava basıncının artması", "The air pressure inside the tube increases", "Der Luftdruck im Rohr steigt"), { v2: T("Boru içindeki hava basıncının yukarıya doğru artması", "The air pressure inside the tube pushes upward", "Der Luftdruck im Rohr steigt und drückt nach oben") }), Object.assign(T("Suyun yüzey geriliminin sıfır olması", "Water has zero surface tension", "Wasser hat keine Oberflächenspannung"), { v2: T("Suyun yüzey geriliminin tamamen sıfır olması ve yayılması", "Water has zero surface tension and spreads out", "Wasser hat keine Oberflächenspannung und breitet sich aus") }), Object.assign(T("Borunun suyu ısıtması", "The tube heats the water", "Das Rohr erwärmt das Wasser"), { v2: T("Borunun suyu ısıtıp buharlaştırarak yükseltmesi", "The tube heats the water so it expands upward", "Das Rohr erwärmt das Wasser, das sich nach oben ausdehnt") })],
        T("Adezyon farklı maddelerin tanecikleri arasındaki, kohezyon aynı maddenin tanecikleri arasındaki çekimdir. Su–cam adezyonu daha büyük olduğu için su camı ıslatır, yüzeyi çukur olur ve boruda yükselir. Cıvada ise kohezyon büyüktür; cıva boruda alçalır.",
          "Adhesion is attraction between particles of different substances, cohesion between particles of the same substance. Water–glass adhesion is larger, so water wets the glass, forms a concave surface and rises. In mercury cohesion dominates and it drops in the tube.",
          "Adhäsion ist die Anziehung zwischen Teilchen verschiedener Stoffe, Kohäsion zwischen Teilchen desselben Stoffes. Die Adhäsion Wasser–Glas ist größer, also benetzt Wasser das Glas und steigt. Bei Quecksilber überwiegt die Kohäsion; es sinkt im Rohr.")),
      V(T("Aşağıdakilerden hangisi suyun yüzey gerilimini <b>azaltır</b>?", "Which of the following <b>reduces</b> the surface tension of water?", "Was <b>verringert</b> die Oberflächenspannung von Wasser?"),
        T("Suya deterjan eklemek", "Adding detergent to the water", "Spülmittel ins Wasser geben"),
        [T("Suyu soğutmak", "Cooling the water", "Das Wasser abkühlen"), T("Kabın genişliğini artırmak", "Using a wider container", "Ein breiteres Gefäß verwenden"), T("Su miktarını artırmak", "Adding more water", "Mehr Wasser nehmen"), T("Kabın ağzını kapatmak", "Closing the container", "Das Gefäß verschließen"), T("Suyu daha derin bir kaba koymak", "Putting the water in a deeper container", "Das Wasser in ein tieferes Gefäß füllen")],
        T("Deterjan (sabun) molekülleri su yüzeyine yerleşip yüzeydeki su tanecikleri arasındaki kohezyonu zayıflatır; yüzey gerilimi azalır. Sıcaklığı artırmak da azaltır, soğutmak ise artırır. Kabın boyutu ve su miktarı yüzey gerilimini değiştirmez.",
          "Detergent molecules settle at the surface and weaken the cohesion between surface water particles, lowering surface tension. Heating also lowers it, cooling raises it. Container size and amount of water do not change it.",
          "Spülmittelmoleküle lagern sich an der Oberfläche an und schwächen die Kohäsion; die Oberflächenspannung sinkt. Erwärmen senkt sie ebenfalls, Abkühlen erhöht sie. Gefäßgröße und Wassermenge ändern sie nicht.")),
      V(T("Aşağıdakilerden hangisi maddenin <b>plazma</b> hâline örnektir?", "Which of the following is an example of the <b>plasma</b> state?", "Welches Beispiel zeigt den Aggregatzustand <b>Plasma</b>?"),
        T("Şimşek", "Lightning", "Ein Blitz"),
        [T("Buz", "Ice", "Eis"), T("Su buharı", "Water vapour", "Wasserdampf"), T("Cam", "Glass", "Glas"), T("Sis", "Fog", "Nebel"), T("Kum", "Sand", "Sand")],
        T("Plazma, atomların bir kısmının elektronlarını kaybettiği (iyonlaştığı) çok yüksek enerjili hâldir; şimşek, yıldızlar ve floresan lambanın içi örnektir. Buz ve cam katı, su buharı gaz, sis gaz içinde sıvı damlacıkları, kum ise katıdır.",
          "Plasma is a very high-energy state in which some atoms have lost electrons (are ionised); lightning, stars and the inside of a fluorescent tube are examples. Ice and glass are solid, water vapour is a gas, fog is liquid droplets in air, sand is solid.",
          "Plasma ist ein sehr energiereicher Zustand, in dem Atome Elektronen verloren haben (ionisiert sind); Blitze, Sterne und Leuchtstoffröhren sind Beispiele. Eis und Glas sind fest, Wasserdampf gasförmig, Nebel sind Tröpfchen, Sand ist fest.")),
      V(T("Aynı maddeden yapılmış, kenar uzunlukları farklı iki küpten hangisinin <b>dayanıklılığı</b> daha büyüktür?", "Two cubes made of the same material have different edge lengths. Which one has the greater <b>strength (durability)</b>?", "Zwei Würfel aus demselben Material haben verschiedene Kantenlängen. Welcher hat die größere <b>Belastbarkeit</b>?"),
        T("Kenarı küçük olan küpün", "The smaller cube", "Der kleinere Würfel"),
        [T("Kenarı büyük olan küpün", "The larger cube", "Der größere Würfel"), T("İkisi eşittir", "They are equal", "Beide sind gleich"), T("Kütlesi büyük olanın", "The one with the greater mass", "Der mit der größeren Masse"), T("Hacmi büyük olanın", "The one with the greater volume", "Der mit dem größeren Volumen"), T("Bilgi yetersizdir; özkütleleri farklıdır", "Cannot be decided; their densities differ", "Nicht entscheidbar; ihre Dichten sind verschieden")],
        T("Dayanıklılık, kesit alanının hacme oranıyla orantılıdır: a² / a³ = 1/a. Kenar büyüdükçe dayanıklılık azalır; bu yüzden küçük canlılar kendi ağırlıklarına göre daha dayanıklıdır (karınca örneği). Aynı madde olduğu için özkütleler eşittir.",
          "Strength is proportional to cross-sectional area divided by volume: a² / a³ = 1/a. The larger the edge, the smaller the strength; that is why small animals are strong relative to their weight (e.g. ants). Same material, so the densities are equal.",
          "Die Belastbarkeit ist proportional zu Querschnitt / Volumen: a² / a³ = 1/a. Je größer die Kante, desto kleiner die Belastbarkeit; deshalb sind kleine Tiere im Verhältnis zu ihrem Gewicht stark (z. B. Ameisen). Gleiches Material, also gleiche Dichte.")),
      V(T("Cıva, ince bir cam boruda kaptaki seviyesinin altında kalır. Bunun nedeni aşağıdakilerden hangisidir?", "In a narrow glass tube, mercury stays below its level in the container. Why?", "In einem dünnen Glasrohr steht Quecksilber tiefer als im Gefäß. Warum?"),
        Object.assign(T("Cıva tanecikleri arasındaki kohezyonun, cıva ile cam arasındaki adezyondan büyük olması", "The cohesion between mercury particles is greater than the adhesion between mercury and glass", "Die Kohäsion zwischen Quecksilberteilchen ist größer als die Adhäsion zwischen Quecksilber und Glas"), { v2: T("Cıva içindeki kohezyonun, cıva–cam adezyonundan büyük olması", "Cohesion in mercury is greater than mercury–glass adhesion", "Die Kohäsion im Quecksilber ist größer als die Adhäsion zu Glas") }),
        [Object.assign(T("Adezyonun kohezyondan büyük olması", "Adhesion is greater than cohesion", "Die Adhäsion ist größer als die Kohäsion"), { v2: T("Cıva ile cam arasındaki adezyonun, kohezyondan büyük olması", "Adhesion between mercury and glass exceeds the cohesion", "Die Adhäsion zwischen Quecksilber und Glas ist größer als die Kohäsion") }), Object.assign(T("Cıvanın özkütlesinin çok küçük olması", "Mercury has a very small density", "Quecksilber hat eine sehr kleine Dichte"), { v2: T("Cıvanın özkütlesinin camın özkütlesinden çok küçük olması", "Mercury has a much smaller density than the glass tube", "Quecksilber hat eine viel kleinere Dichte als das Glas") }), Object.assign(T("Camın cıvayı ıslatması", "The glass is wetted by mercury", "Quecksilber benetzt das Glas"), { v2: T("Camın cıvayı ıslatması ve cıvanın cama yapışması", "The glass is wetted by mercury, which sticks to it", "Quecksilber benetzt das Glas und haftet stark daran") }), Object.assign(T("Cıvanın yüzey geriliminin olmaması", "Mercury has no surface tension", "Quecksilber hat keine Oberflächenspannung"), { v2: T("Cıvanın yüzey geriliminin hiç bulunmaması ve serbestçe yayılması", "Mercury has no surface tension at all and spreads out", "Quecksilber hat keine Oberflächenspannung und zerfließt") }), Object.assign(T("Borudaki havanın cıvayı itmesi", "Air in the tube pushes the mercury", "Die Luft im Rohr drückt das Quecksilber"), { v2: T("Borudaki hava basıncının cıvayı aşağı doğru itmesi", "Air pressure in the tube pushes the mercury downward", "Die Luft im Rohr drückt das Quecksilber nach unten") })],
        T("Cıvada kohezyon adezyondan büyüktür; cıva camı ıslatmaz, yüzeyi tümsek olur ve boruda kaptaki seviyesinin altında kalır. Suda durum terstir.",
          "In mercury cohesion is greater than adhesion; it does not wet the glass, forms a convex surface and stays below the outside level. For water it is the other way round.",
          "Bei Quecksilber ist die Kohäsion größer als die Adhäsion; es benetzt das Glas nicht, bildet eine gewölbte Oberfläche und steht tiefer. Bei Wasser ist es umgekehrt.")),
    ],
  });

  add({
    id: "fiz9-kavram-isi", topic: "isi", grade: 9, level: 1,
    bank: [
      V(T("Aşağıdakilerden hangisi <b>ışıma</b> (radyasyon) yoluyla ısı aktarımına örnektir?", "Which of the following is heat transfer by <b>radiation</b>?", "Welches Beispiel ist Wärmeübertragung durch <b>Strahlung</b>?"),
        T("Güneş'in Dünya'yı ısıtması", "The Sun warming the Earth", "Die Sonne erwärmt die Erde"),
        [T("Sıcak çaydaki kaşığın ısınması", "A spoon warming up in hot tea", "Ein Löffel wird im heißen Tee warm"), T("Kalorifer peteğinin odadaki havayı dolaştırması", "A radiator circulating the air in a room", "Ein Heizkörper lässt die Raumluft zirkulieren"), T("Tencere sapının ısınması", "A pan handle getting hot", "Der Griff eines Topfes wird heiß"), T("Gündüz denizden karaya esen meltem", "A daytime breeze from sea to land", "Tagsüber weht eine Brise vom Meer zum Land"), T("Elimizdeki buzun erimesi", "Ice melting in our hand", "Eis schmilzt in der Hand")],
        T("Işıma, maddeye ihtiyaç duymadan elektromanyetik dalgalarla yapılan aktarımdır; Güneş'ten gelen enerji boşluktan bu yolla geçer. Kaşık, tencere sapı ve eldeki buz iletimle; kalorifer ve meltem ise akışkanın hareketiyle (konveksiyonla) ısı aktarır.",
          "Radiation is transfer by electromagnetic waves without needing matter; the Sun's energy crosses empty space this way. Spoon, pan handle and ice in the hand involve conduction; radiator air flow and sea breeze involve convection.",
          "Strahlung überträgt Energie durch elektromagnetische Wellen ohne Materie; so gelangt die Sonnenenergie durch den leeren Raum. Löffel, Topfgriff und Eis in der Hand = Wärmeleitung; Heizkörperluft und Seebrise = Konvektion.")),
      V(T("Saf bir maddenin hâl değiştirmesi (ör. erimesi) sırasında aşağıdakilerden hangisi doğrudur?", "Which statement is true while a pure substance changes state (e.g. melts)?", "Was gilt, während ein reiner Stoff seinen Aggregatzustand ändert (z. B. schmilzt)?"),
        T("Isı alır ama sıcaklığı değişmez", "It absorbs heat but its temperature stays constant", "Er nimmt Wärme auf, aber seine Temperatur bleibt konstant"),
        [T("Isı alır ve sıcaklığı artar", "It absorbs heat and its temperature rises", "Er nimmt Wärme auf und wird wärmer"), T("Isı vermeden erir", "It melts without any heat exchange", "Er schmilzt ohne Wärmeaustausch"), T("Sıcaklığı düzgün olarak azalır", "Its temperature decreases steadily", "Seine Temperatur sinkt gleichmäßig"), T("Kütlesi artar", "Its mass increases", "Seine Masse nimmt zu"), T("Özkütlesi her madde için artar", "Its density increases for every substance", "Seine Dichte nimmt bei jedem Stoff zu")],
        T("Hâl değişimi sırasında alınan ısı tanecikler arasındaki bağları zayıflatmakta (potansiyel enerji) kullanılır; ortalama kinetik enerji, yani sıcaklık sabit kalır. Grafikte bu bölüm yatay doğrudur. Kütle değişmez; özkütle ise maddeye göre artabilir ya da azalabilir (buz eriyince özkütle artar).",
          "During a change of state the heat goes into loosening the bonds between particles (potential energy); the average kinetic energy, i.e. the temperature, stays the same — a horizontal segment on the graph. Mass does not change; density may rise or fall depending on the substance (melting ice gets denser).",
          "Während der Zustandsänderung wird die Wärme zum Lösen der Bindungen genutzt (potenzielle Energie); die mittlere kinetische Energie, also die Temperatur, bleibt gleich – im Diagramm ein waagerechtes Stück. Die Masse ändert sich nicht; die Dichte kann je nach Stoff steigen oder sinken.")),
      V(T("Demiryolu raylarının ek yerlerinde boşluk bırakılmasının nedeni aşağıdakilerden hangisidir?", "Why are gaps left between railway rails?", "Warum lässt man zwischen Eisenbahnschienen Lücken?"),
        Object.assign(T("Sıcak havada rayların genleşerek eğilmesini önlemek", "To stop the rails from buckling when they expand in hot weather", "Damit sich die Schienen bei Hitze ausdehnen können, ohne sich zu verbiegen"), { v2: T("Sıcakta rayların genleşip eğilmesini önlemek", "To stop rails from buckling as they expand in heat", "Damit sich Schienen bei Hitze ausdehnen, ohne sich zu verbiegen") }),
        [Object.assign(T("Rayların daha hafif olması", "To make the rails lighter", "Damit die Schienen leichter sind"), { v2: T("Rayların daha hafif ve ucuz olması için", "To make the rails lighter and cheaper to build", "Damit die Schienen leichter und billiger herzustellen sind") }), Object.assign(T("Trenlerin daha az ses çıkarması", "To make trains quieter", "Damit Züge leiser fahren"), { v2: T("Trenlerin geçerken daha az ses çıkarması için", "To make trains run more quietly as they pass over", "Damit Züge beim Überfahren der Lücken leiser fahren") }), Object.assign(T("Yağmur suyunun akması", "To let rainwater drain away", "Damit Regenwasser abfließt"), { v2: T("Yağmur suyunun raylar arasından akması için", "To let rainwater drain away between the rails", "Damit Regenwasser zwischen den Schienen abfließen kann") }), Object.assign(T("Soğukta rayların uzaması için", "So that rails can lengthen in the cold", "Damit Schienen bei Kälte länger werden"), { v2: T("Soğuk havada rayların uzayabilmesi için", "So that the rails can lengthen when it is cold", "Damit die Schienen bei Kälte länger werden können") }), Object.assign(T("Rayların daha kolay paslanması için", "So that rails rust more easily", "Damit Schienen leichter rosten"), { v2: T("Rayların hava ile daha kolay paslanması için", "So that rails rust more easily in the open air", "Damit die Schienen an der freien Luft leichter rosten") })],
        T("Katılar ısınınca genleşir: ΔL = L₀ · α · ΔT. Uzun raylar yazın birkaç milimetre ya da santimetre uzar; boşluk olmasa birbirini iterek eğilirler. Soğukta ise kısalırlar.",
          "Solids expand when heated: ΔL = L₀ · α · ΔT. Long rails grow by millimetres or centimetres in summer; without gaps they would push on each other and buckle. In the cold they contract.",
          "Feststoffe dehnen sich beim Erwärmen aus: ΔL = L₀ · α · ΔT. Lange Schienen werden im Sommer um Millimeter bis Zentimeter länger; ohne Lücken würden sie sich verbiegen. Bei Kälte ziehen sie sich zusammen.")),
      V(T("Isı ve sıcaklık için aşağıdakilerden hangisi doğrudur?", "Which statement about heat and temperature is correct?", "Welche Aussage über Wärme und Temperatur ist richtig?"),
        Object.assign(T("Isı, sıcaklık farkı nedeniyle aktarılan enerjidir; sıcaklık ise taneciklerin ortalama kinetik enerjisinin göstergesidir", "Heat is energy transferred because of a temperature difference; temperature indicates the average kinetic energy of the particles", "Wärme ist Energie, die wegen eines Temperaturunterschieds übertragen wird; die Temperatur zeigt die mittlere kinetische Energie der Teilchen an"), { v2: T("Isı, sıcaklık farkıyla aktarılan enerjidir; sıcaklık ortalama kinetik enerjinin ölçüsüdür", "Heat is energy transferred by a temperature difference; temperature measures average particle kinetic energy", "Wärme ist durch Temperaturunterschied übertragene Energie; Temperatur zeigt mittlere kinetische Teilchenenergie") }),
        [Object.assign(T("Isı ve sıcaklık aynı şeydir", "Heat and temperature are the same thing", "Wärme und Temperatur sind dasselbe"), { v2: T("Isı ve sıcaklık aynı şeydir; ikisi de joule birimiyle ölçülür ve eşittir", "Heat and temperature are the same thing; both are measured in joules and are always equal in value", "Wärme und Temperatur sind dasselbe; beide werden in Joule gemessen und sind immer gleich groß") }), Object.assign(T("Sıcaklık joule ile ölçülür", "Temperature is measured in joules", "Temperatur wird in Joule gemessen"), { v2: T("Sıcaklık joule ile ölçülür, çünkü sıcaklık cismin toplam enerjisinin kendisidir", "Temperature is measured in joules because temperature is the total energy of the body", "Temperatur wird in Joule gemessen, weil sie die gesamte Energie des Körpers darstellt") }), Object.assign(T("Isı termometreyle ölçülür", "Heat is measured with a thermometer", "Wärme misst man mit dem Thermometer"), { v2: T("Isı doğrudan termometreyle ölçülür; sıcaklık ise kalorimetreyle ölçülür", "Heat is measured directly with a thermometer, while temperature is measured with a calorimeter", "Wärme misst man direkt mit dem Thermometer, die Temperatur dagegen mit einem Kalorimeter") }), Object.assign(T("Kütlesi büyük olan cismin sıcaklığı her zaman büyüktür", "The heavier object always has the higher temperature", "Der schwerere Körper hat immer die höhere Temperatur"), { v2: T("Kütlesi büyük olan cismin sıcaklığı her zaman daha büyüktür, çünkü enerjisi fazladır", "The heavier object always has the higher temperature, because it has more energy", "Der schwerere Körper hat immer die höhere Temperatur, weil in ihm mehr Energie steckt") }), Object.assign(T("Isı her zaman soğuk cisimden sıcak cisme akar", "Heat always flows from the cold object to the hot one", "Wärme fließt immer vom kalten zum warmen Körper"), { v2: T("Isı her zaman soğuk cisimden sıcak cisme akar ve sıcaklık farkını artırır", "Heat always flows from the cold object to the hot one and increases the temperature difference", "Wärme fließt immer vom kalten zum warmen Körper und vergrößert dabei den Temperaturunterschied") })],
        T("Isı bir enerji aktarımıdır (birimi joule, kalori) ve kalorimetreyle ölçülür; kendiliğinden sıcaktan soğuğa akar. Sıcaklık ise termometreyle ölçülür (°C, K) ve kütleye bağlı değildir.",
          "Heat is a transfer of energy (unit joule, calorie), measured with a calorimeter, and flows by itself from hot to cold. Temperature is measured with a thermometer (°C, K) and does not depend on mass.",
          "Wärme ist Energieübertragung (Einheit Joule, Kalorie), wird mit dem Kalorimeter gemessen und fließt von selbst vom Warmen zum Kalten. Temperatur misst man mit dem Thermometer (°C, K); sie hängt nicht von der Masse ab.")),
      V(T("Kütleleri ve başlangıç sıcaklıkları eşit olan su ve demir parçalarına aynı miktarda ısı veriliyor. Su demirden daha büyük bir özısıya sahiptir. Hangisinin sıcaklığı daha çok artar?", "Equal masses of water and iron at the same initial temperature receive the same amount of heat. Water has a larger specific heat than iron. Which one's temperature rises more?", "Gleiche Massen Wasser und Eisen mit gleicher Anfangstemperatur nehmen die gleiche Wärmemenge auf. Wasser hat eine größere spezifische Wärmekapazität als Eisen. Welche Temperatur steigt stärker?"),
        T("Demirin; çünkü özısısı suyunkinden daha küçüktür", "The iron's, because its specific heat is smaller", "Die des Eisens, weil seine spezifische Wärmekapazität kleiner ist"),
        [T("Suyun; çünkü özısısı daha büyüktür", "The water's, because its specific heat is larger", "Die des Wassers, weil seine spezifische Wärmekapazität größer ist"), T("İkisinin de eşit artar; çünkü ısı ve kütle aynıdır", "Both rise equally because heat and mass are the same", "Beide steigen gleich, weil Wärme und Masse gleich sind"), T("Suyun; çünkü su daha çok ısı soğurur", "The water's, because water absorbs more heat", "Die des Wassers, weil Wasser mehr Wärme aufnimmt"), T("Hiçbirinin sıcaklığı artmaz; ısı yalnızca hâl değişimine harcanır", "Neither rises; the heat is used only for a change of state", "Keine steigt; die Wärme wird nur für einen Aggregatzustandswechsel verbraucht")],
        T("Q = m·c·ΔT bağıntısından ΔT = Q/(m·c) bulunur. Q ve m eşitken sıcaklık değişimi özısıyla ters orantılıdır; özısısı küçük olan demirin sıcaklığı daha çok artar.",
          "From Q = m·c·ΔT we get ΔT = Q/(m·c). With equal Q and m, the temperature change is inversely proportional to the specific heat, so the iron, with the smaller specific heat, warms up more.",
          "Aus Q = m·c·ΔT folgt ΔT = Q/(m·c). Bei gleichem Q und m ist die Temperaturänderung umgekehrt proportional zur spezifischen Wärmekapazität; das Eisen mit der kleineren Kapazität erwärmt sich daher stärker.")),
    ],
  });

  add({
    id: "fiz10-kavram-elektrostatik", topic: "elektrostatik", grade: 10, level: 2,
    bank: [
      V(T("Nötr bir elektroskobun topuzuna, dokundurmadan (+) yüklü bir çubuk yaklaştırılıyor. Elektroskobun yaprakları için ne söylenebilir?", "A positively charged rod is brought near (without touching) the cap of a neutral electroscope. What happens to the leaves?", "Ein positiv geladener Stab wird dem Kopf eines neutralen Elektroskops genähert (ohne Berührung). Was passiert mit den Blättchen?"),
        T("Açılır; yapraklar (+) yüklenir", "They open; the leaves become positive", "Sie spreizen sich; die Blättchen werden positiv"),
        [T("Açılır; yapraklar (−) yüklenir", "They open; the leaves become negative", "Sie spreizen sich; die Blättchen werden negativ"), T("Kapalı kalır", "They stay closed", "Sie bleiben geschlossen"), T("Önce açılır, çubuk dururken kapanır", "They open and then close while the rod is held still", "Sie öffnen sich und schließen sich bei ruhendem Stab wieder"), T("Elektroskobun toplam yükü (+) olur", "The electroscope's total charge becomes positive", "Die Gesamtladung des Elektroskops wird positiv"), T("Topuz (+), yapraklar (−) yüklenir", "The cap becomes positive and the leaves negative", "Der Kopf wird positiv, die Blättchen negativ")],
        T("Etki ile elektriklenme: (+) çubuk elektronları topuza çeker; topuz (−), yapraklar elektron kaybettiği için (+) olur. Aynı cins yüklü yapraklar birbirini iterek açılır. Dokunma olmadığından toplam yük sıfır kalır.",
          "Charging by induction: the positive rod pulls electrons to the cap; the cap becomes negative and the leaves, having lost electrons, become positive. Like charges repel, so the leaves open. With no contact, the total charge stays zero.",
          "Influenz: Der positive Stab zieht Elektronen zum Kopf; der Kopf wird negativ, die Blättchen (Elektronenmangel) positiv. Gleichnamige Ladungen stoßen sich ab, die Blättchen spreizen sich. Ohne Berührung bleibt die Gesamtladung null.")),
      V(T("(+) yüklü iletken bir küre topraklanırsa ne olur?", "What happens when a positively charged conducting sphere is earthed (grounded)?", "Was passiert, wenn eine positiv geladene leitende Kugel geerdet wird?"),
        T("Topraktan elektron alarak nötr olur", "It gains electrons from the earth and becomes neutral", "Sie nimmt Elektronen aus der Erde auf und wird neutral"),
        [T("Toprağa proton vererek nötr olur", "It gives protons to the earth and becomes neutral", "Sie gibt Protonen an die Erde ab und wird neutral"), T("Yükü iki katına çıkar", "Its charge doubles", "Ihre Ladung verdoppelt sich"), T("(−) yüklenir", "It becomes negative", "Sie wird negativ"), T("Hiçbir değişiklik olmaz", "Nothing changes", "Nichts ändert sich"), T("Toprağa elektron verir", "It gives electrons to the earth", "Sie gibt Elektronen an die Erde ab")],
        T("Katılarda hareket eden yükler elektronlardır; protonlar çekirdekte sabittir. (+) yüklü kürede elektron eksiği vardır; topraklanınca topraktan elektron akar ve küre nötr olur.",
          "In solids the moving charges are electrons; protons stay in the nuclei. A positive sphere lacks electrons; when earthed, electrons flow in from the earth and the sphere becomes neutral.",
          "In Festkörpern bewegen sich Elektronen; Protonen sitzen fest im Kern. Der positiven Kugel fehlen Elektronen; geerdet fließen Elektronen aus der Erde zu, und sie wird neutral.")),
      V(T("İki farklı cisim birbirine sürtülerek elektriklendiğinde aşağıdakilerden hangisi doğrudur?", "When two different objects are charged by rubbing, which statement is true?", "Was gilt, wenn zwei verschiedene Körper durch Reibung aufgeladen werden?"),
        T("Cisimler eşit miktarda zıt cins yükle yüklenir", "They gain equal amounts of opposite charge", "Sie erhalten gleich große, entgegengesetzte Ladungen"),
        [T("Cisimler aynı cins yükle yüklenir", "They gain the same kind of charge", "Sie erhalten gleichnamige Ladungen"), T("Yalnızca biri yüklenir, diğeri nötr kalır", "Only one becomes charged, the other stays neutral", "Nur einer wird geladen, der andere bleibt neutral"), T("Cisimler arasında proton geçişi olur", "Protons move between them", "Zwischen ihnen wandern Protonen"), T("Toplam yük artar", "The total charge increases", "Die Gesamtladung nimmt zu"), T("Yük miktarları her zaman farklı olur", "The amounts of charge are always different", "Die Ladungsmengen sind immer verschieden")],
        T("Sürtünmede elektron, elektron tutma isteği az olan cisimden fazla olana geçer. Biri ne kadar elektron kaybederse diğeri o kadar kazanır: yükler eşit büyüklükte ve zıt cinstir, toplam yük korunur.",
          "When rubbed, electrons move from the object that holds them less strongly to the other. One loses exactly as many as the other gains: equal and opposite charges, total charge conserved.",
          "Beim Reiben wandern Elektronen vom Körper, der sie schwächer bindet, zum anderen. Einer verliert genau so viele, wie der andere gewinnt: gleich große, entgegengesetzte Ladungen; die Gesamtladung bleibt erhalten.")),
      V(T("Yüklü, içi boş iletken bir kürede yükler nasıl dağılır?", "How is the charge distributed on a charged, hollow conducting sphere?", "Wie verteilt sich die Ladung auf einer geladenen, hohlen leitenden Kugel?"),
        T("Dış yüzeye düzgün olarak dağılır", "Evenly over the outer surface", "Gleichmäßig auf der äußeren Oberfläche"),
        [T("Kürenin merkezinde toplanır", "It collects at the centre", "Sie sammelt sich im Mittelpunkt"), T("İç yüzeyde toplanır", "It collects on the inner surface", "Sie sammelt sich auf der Innenfläche"), T("Kürenin içinde düzgün dağılır", "Evenly through the inside", "Gleichmäßig im Inneren"), T("Yalnızca alt yüzeyde toplanır", "Only on the bottom surface", "Nur auf der Unterseite"), T("Rastgele bir noktada toplanır", "At a random point", "An einem zufälligen Punkt")],
        T("Aynı cins yükler birbirini iter ve iletkende serbestçe hareket ederek birbirinden en uzak noktalara, yani dış yüzeye yerleşir. İletkenin içinde elektrik alan sıfırdır (Faraday kafesi bu yüzden korur).",
          "Like charges repel and, moving freely in a conductor, spread as far apart as possible — onto the outer surface. Inside the conductor the electric field is zero (which is why a Faraday cage protects).",
          "Gleichnamige Ladungen stoßen sich ab und verteilen sich im Leiter möglichst weit voneinander – auf der Außenfläche. Im Inneren ist das elektrische Feld null (deshalb schützt ein Faradayscher Käfig).")),
      V(T("Yüklü bir plastik tarak, yüksüz küçük kâğıt parçalarını kendine çekiyor. Bunun nedeni aşağıdakilerden hangisidir?", "A charged plastic comb attracts small uncharged pieces of paper. What is the reason?", "Ein geladener Plastikkamm zieht kleine ungeladene Papierstückchen an. Was ist der Grund?"),
        T("Kâğıtta yük ayrışması olur; tarağa yakın uç zıt yüklenir, çekim itmeye baskın gelir", "Charges separate in the paper; its near end gets the opposite charge, so attraction beats repulsion", "Im Papier trennen sich die Ladungen; das nahe Ende wird entgegengesetzt geladen, die Anziehung überwiegt"),
        [T("Kâğıt parçaları tarakla aynı cins yükle yüklenir; aynı yükler birbirini çeker", "The paper pieces become charged with the same sign as the comb, and like charges attract", "Die Papierstückchen werden mit dem gleichen Vorzeichen wie der Kamm geladen, und gleiche Ladungen ziehen sich an"), T("Yüksüz cisimler yüklü cisimlerden hiç etkilenmez; çekim kütle çekimidir", "Uncharged objects are not affected by charged ones at all; the attraction is gravitational", "Ungeladene Körper werden von geladenen gar nicht beeinflusst; die Anziehung ist Gravitation"), T("Tarak kâğıda proton aktarır ve kâğıt bu protonlar yüzünden çekilir", "The comb transfers protons to the paper, and the paper is attracted because of them", "Der Kamm überträgt Protonen auf das Papier, und das Papier wird von diesen angezogen"), T("Kâğıt parçaları, tarağa dokunmadan önce de tarağın yüküne zıt yükle yüklüdür", "The paper pieces already carry the opposite charge of the comb before touching it", "Die Papierstückchen tragen schon vor der Berührung mit dem Kamm die entgegengesetzte Ladung")],
        T("Yüklü tarak, kâğıttaki yükleri yer değiştirir (kutuplanma): yakın uçta zıt, uzak uçta aynı cins yük toplanır. Kuvvet uzaklıkla azaldığından yakındaki zıt yüke etki eden çekim, uzaktaki yüke etki eden itmeden büyük olur. Kâğıdın net yükü yine sıfırdır.",
          "The charged comb shifts the charges in the paper (polarisation): opposite charge gathers at the near end and like charge at the far end. Since the force falls off with distance, the attraction on the nearer opposite charge exceeds the repulsion on the farther one. The paper's net charge is still zero.",
          "Der geladene Kamm verschiebt die Ladungen im Papier (Polarisation): Am nahen Ende sammelt sich die entgegengesetzte, am fernen Ende die gleichnamige Ladung. Da die Kraft mit dem Abstand abnimmt, überwiegt die Anziehung auf die nähere Ladung die Abstoßung auf die fernere. Die Nettoladung des Papiers bleibt null.")),
    ],
  });

  add({
    id: "fiz10-kavram-manyetizma", topic: "manyetizma", grade: 10, level: 1,
    bank: [
      V(T("Bir çubuk mıknatıs tam ortasından ikiye bölünürse ne olur?", "What happens if a bar magnet is cut in half?", "Was passiert, wenn man einen Stabmagneten in der Mitte durchbricht?"),
        T("Her parça N ve S kutbu olan ayrı bir mıknatıs olur", "Each piece becomes a magnet with its own N and S pole", "Jedes Stück wird ein eigener Magnet mit N- und S-Pol"),
        [T("Bir parça yalnız N, diğeri yalnız S kutbu olur", "One piece is only N, the other only S", "Ein Stück ist nur N, das andere nur S"), T("Parçalar mıknatıslığını kaybeder", "The pieces lose their magnetism", "Die Stücke verlieren ihren Magnetismus"), T("Yalnızca büyük parça mıknatıs kalır", "Only the bigger piece stays a magnet", "Nur das größere Stück bleibt magnetisch"), T("Parçalar birbirini her durumda iter", "The pieces always repel each other", "Die Stücke stoßen sich immer ab"), T("Kutuplar parçaların ortasına geçer", "The poles move to the middle of the pieces", "Die Pole wandern in die Mitte der Stücke")],
        T("Tek kutuplu mıknatıs yoktur. Mıknatıslık, maddenin içindeki küçük manyetik bölgelerin aynı yöne dizilmesinden kaynaklanır; bölünen her parçada bu düzen sürdüğü için yeni N ve S kutupları oluşur.",
          "There are no single-pole magnets. Magnetism comes from tiny magnetic domains lined up inside the material; each piece keeps that alignment, so new N and S poles appear.",
          "Es gibt keine Magnete mit nur einem Pol. Magnetismus entsteht durch gleich ausgerichtete Weiss-Bezirke; jedes Stück behält diese Ordnung, also entstehen neue N- und S-Pole.")),
      V(T("Üzerinden akım geçen uzun düz bir telin çevresindeki manyetik alan çizgileri nasıldır?", "What do the magnetic field lines around a long straight current-carrying wire look like?", "Wie sehen die Magnetfeldlinien um einen langen, geraden, stromdurchflossenen Draht aus?"),
        T("Teli çevreleyen eş merkezli çemberlerdir", "Concentric circles around the wire", "Konzentrische Kreise um den Draht"),
        [T("Tele paralel düz çizgilerdir", "Straight lines parallel to the wire", "Gerade Linien parallel zum Draht"), T("Telden dışarı doğru çıkan ışınlardır", "Rays pointing out from the wire", "Strahlen, die vom Draht weg zeigen"), T("Akım geçerken manyetik alan oluşmaz", "No magnetic field is produced by a current", "Strom erzeugt kein Magnetfeld"), T("Yalnızca telin uçlarında oluşur", "They only appear at the ends of the wire", "Sie entstehen nur an den Drahtenden"), T("Tele dik düz çizgilerdir", "Straight lines perpendicular to the wire", "Gerade Linien senkrecht zum Draht")],
        T("Akım manyetik alan oluşturur (Ørsted deneyi). Düz telde alan çizgileri teli merkez alan çemberlerdir; yönü sağ el kuralıyla bulunur: başparmak akım yönünü gösterirken kıvrılan parmaklar alan yönünü gösterir. Alan telden uzaklaştıkça zayıflar.",
          "A current produces a magnetic field (Ørsted's experiment). Around a straight wire the field lines are circles centred on the wire; the right-hand rule gives the direction: thumb along the current, curled fingers along the field. The field weakens with distance.",
          "Strom erzeugt ein Magnetfeld (Ørsted-Versuch). Um einen geraden Draht sind die Feldlinien Kreise um den Draht; die Richtung liefert die Rechte-Hand-Regel: Daumen in Stromrichtung, gekrümmte Finger in Feldrichtung. Das Feld wird mit dem Abstand schwächer.")),
      V(T("Bir elektromıknatısın (bobin) manyetik alanını güçlendirmek için aşağıdakilerden hangisi yapılmalıdır?", "What should be done to make an electromagnet (coil) stronger?", "Was macht einen Elektromagneten (Spule) stärker?"),
        T("Sarım sayısını artırmak", "Increase the number of turns", "Die Windungszahl erhöhen"),
        [T("Akımı azaltmak", "Decrease the current", "Den Strom verringern"), T("İçindeki demir çekirdeği çıkarmak", "Remove the iron core", "Den Eisenkern entfernen"), T("Telin yalıtkan kaplamasının rengini değiştirmek", "Change the colour of the wire's insulation", "Die Farbe der Isolierung ändern"), T("Sarım sayısını azaltmak", "Decrease the number of turns", "Die Windungszahl verringern"), T("Bobini doğru akım yerine kapalı devreden ayırmak", "Disconnect the coil from the circuit", "Die Spule vom Stromkreis trennen")],
        T("Bobinin manyetik alanı, birim uzunluktaki sarım sayısıyla ve akımla orantılıdır; demir çekirdek alanı ayrıca çok güçlendirir. Akımı veya sarımı azaltmak ve çekirdeği çıkarmak alanı zayıflatır.",
          "A coil's field is proportional to the turns per unit length and the current; an iron core strengthens it further. Reducing current or turns, or removing the core, weakens it.",
          "Das Feld einer Spule ist proportional zur Windungsdichte und zum Strom; ein Eisenkern verstärkt es zusätzlich. Weniger Strom, weniger Windungen oder kein Kern schwächen es.")),
      V(T("Pusula iğnesinin kuzey–güney doğrultusunda durmasının nedeni aşağıdakilerden hangisidir?", "Why does a compass needle line up north–south?", "Warum richtet sich eine Kompassnadel nach Nord–Süd aus?"),
        T("Dünya'nın manyetik alanının iğneye kuvvet uygulaması", "Earth's magnetic field exerts a force on the needle", "Das Magnetfeld der Erde übt eine Kraft auf die Nadel aus"),
        [T("Dünya'nın çekim kuvvetinin iğneyi çekmesi", "Earth's gravity pulls the needle", "Die Schwerkraft der Erde zieht die Nadel"), T("Güneş ışığının iğneyi itmesi", "Sunlight pushes the needle", "Sonnenlicht drückt die Nadel"), T("Rüzgârın iğneyi döndürmesi", "The wind turns the needle", "Der Wind dreht die Nadel"), T("İğnenin elektrikle yüklü olması", "The needle is electrically charged", "Die Nadel ist elektrisch geladen"), T("Kutuplardaki buzulların iğneyi çekmesi", "Polar ice attracts the needle", "Das Polareis zieht die Nadel an")],
        T("Dünya büyük bir mıknatıs gibi davranır. Pusula iğnesi küçük bir mıknatıstır ve manyetik alan çizgileri doğrultusuna döner. Coğrafi kuzeye yakın bölgede Dünya'nın manyetik güney kutbu bulunur; iğnenin N kutbu bu yüzden kuzeyi gösterir.",
          "Earth behaves like a large magnet. A compass needle is a small magnet that turns along the field lines. Near the geographic North Pole lies Earth's magnetic south pole, so the needle's N pole points north.",
          "Die Erde verhält sich wie ein großer Magnet. Die Kompassnadel ist ein kleiner Magnet und dreht sich entlang der Feldlinien. In der Nähe des geografischen Nordpols liegt der magnetische Südpol der Erde; deshalb zeigt der N-Pol der Nadel nach Norden.")),
      V(T("Manyetik alan çizgileri için aşağıdakilerden hangisi doğrudur?", "Which of the following is true for magnetic field lines?", "Welche Aussage über magnetische Feldlinien ist richtig?"),
        T("Kapalı eğrilerdir ve kesişmez; mıknatısın dışında N kutbundan S kutbuna yönelir", "They are closed curves that never cross; outside the magnet they run from N to S", "Sie sind geschlossen, schneiden sich nie und verlaufen außen vom Nord- zum Südpol"),
        [T("Birbirini kesebilir; kesiştikleri nokta alanın en güçlü olduğu yerdir", "They can cross each other; the crossing point is where the field is strongest", "Sie können sich schneiden; am Schnittpunkt ist das Feld am stärksten"), T("Mıknatısın dışında, S kutbundan çıkıp N kutbuna doğru yönelir", "Outside the magnet they run from the S pole around to the N pole", "Außerhalb des Magneten verlaufen sie vom Südpol aus zum Nordpol hin"), T("N kutbunda başlar ve sonsuzda biter; S kutbunda başlayan çizgiler yoktur", "They start at the N pole and end at infinity; none start at the S pole", "Sie beginnen am Nordpol und enden im Unendlichen; am Südpol beginnen keine"), T("Alanın güçlü olduğu yerlerde çizgiler birbirinden daha seyrektir", "Lines are spaced further apart where the field is stronger", "Wo das Feld stark ist, liegen die Linien deutlich weiter auseinander")],
        T("Manyetik tek kutup bulunmadığından alan çizgileri kapalıdır: dışarıda N'den S'ye, mıknatısın içinde S'den N'ye gider. Bir noktada alanın tek yönü olduğundan çizgiler kesişmez; çizgilerin sık olduğu yerde alan güçlüdür.",
          "Since there are no magnetic monopoles, field lines are closed: outside they run from N to S, inside the magnet from S to N. The field has one direction at each point, so lines never cross; where lines are denser the field is stronger.",
          "Da es keine magnetischen Monopole gibt, sind die Feldlinien geschlossen: Außen verlaufen sie von N nach S, im Inneren des Magneten von S nach N. Das Feld hat an jedem Punkt nur eine Richtung, daher schneiden sich die Linien nie; wo sie dichter liegen, ist das Feld stärker.")),
    ],
  });

  add({
    id: "fiz9-kavram-akiskan", topic: "basinc", grade: 9, level: 2,
    bank: [
      V(T("Uçak kanatlarının kaldırma kuvveti oluşturmasının temel nedeni aşağıdakilerden hangisidir?", "What is the main reason an aircraft wing produces lift?", "Was ist der Hauptgrund für den Auftrieb an einer Flugzeugtragfläche?"),
        Object.assign(T("Kanadın üstünde hızlı akan havanın basıncının, alttakinden küçük olması", "Faster air above the wing has lower pressure than the air below", "Die schneller strömende Luft über dem Flügel hat einen kleineren Druck als die Luft darunter"), { v2: T("Kanat üstünde hızlı akan havanın basıncı alttakinden küçüktür", "Faster air above the wing has lower pressure than below", "Schneller strömende Luft über dem Flügel hat weniger Druck als die darunter") }),
        [Object.assign(T("Kanadın altındaki havanın daha hızlı akması", "The air below the wing flows faster", "Die Luft unter dem Flügel strömt schneller"), { v2: T("Kanadın altındaki havanın üsttekinden daha hızlı akması", "The air below the wing flows faster than the air above", "Die Luft unter dem Flügel strömt schneller als die Luft darüber") }), Object.assign(T("Kanatların çok hafif olması", "The wings are very light", "Die Flügel sind sehr leicht"), { v2: T("Kanatların çok hafif malzemeden yapılmış olması", "The wings are made of very light, thin material", "Die Flügel bestehen aus besonders leichtem, dünnem Material") }), Object.assign(T("Motorların uçağı yukarı itmesi", "The engines push the plane upwards", "Die Triebwerke drücken das Flugzeug nach oben"), { v2: T("Motorların itkisinin uçağı doğrudan yukarı itmesi", "The thrust of the engines pushes the plane directly upwards", "Der Schub der Triebwerke drückt das Flugzeug direkt nach oben") }), Object.assign(T("Havanın kaldırma kuvvetinin uçağın ağırlığından her zaman büyük olması", "The buoyancy of air always exceeds the plane's weight", "Der Auftrieb der Luft ist immer größer als das Gewicht"), { v2: T("Havanın kaldırma kuvvetinin uçağın ağırlığından her zaman büyük olması", "The buoyancy of air always exceeds the plane's weight", "Der Auftrieb der Luft ist immer größer als das Gewicht des Flugzeugs") }), Object.assign(T("Kanadın üstündeki basıncın daha büyük olması", "The pressure above the wing is greater", "Der Druck über dem Flügel ist größer"), { v2: T("Kanadın üstündeki havanın basıncının daha büyük olması", "The pressure above the wing is greater than below", "Der Luftdruck über dem Flügel ist größer als der darunter") })],
        T("Bernoulli ilkesi: akışkanın hızı arttıkça basıncı azalır. Kanadın biçimi ve açısı nedeniyle üstteki hava daha hızlı akar, üstteki basınç düşer; alttaki büyük basınç kanadı yukarı iter.",
          "Bernoulli's principle: the faster a fluid flows, the lower its pressure. Because of the wing's shape and angle the air above moves faster, so the pressure above falls; the higher pressure below pushes the wing up.",
          "Bernoulli-Prinzip: Je schneller ein Fluid strömt, desto kleiner sein Druck. Wegen Form und Anstellwinkel strömt die Luft oben schneller; der Druck oben sinkt, der größere Druck unten drückt den Flügel nach oben.")),
      V(T("Yüksek bir dağın tepesinde suyun kaynama sıcaklığı deniz seviyesine göre nasıldır?", "How does the boiling point of water on a high mountain compare with that at sea level?", "Wie ist die Siedetemperatur von Wasser auf einem hohen Berg im Vergleich zum Meeresniveau?"),
        T("Daha düşüktür, çünkü açık hava basıncı daha küçüktür", "Lower, because the air pressure is lower", "Niedriger, weil der Luftdruck kleiner ist"),
        [T("Daha yüksektir, çünkü hava daha soğuktur", "Higher, because the air is colder", "Höher, weil die Luft kälter ist"), T("Değişmez; her yerde 100 °C'dir", "The same; always 100 °C", "Gleich; überall 100 °C"), T("Daha yüksektir, çünkü açık hava basıncı daha büyüktür", "Higher, because the air pressure is greater", "Höher, weil der Luftdruck größer ist"), T("Daha düşüktür, çünkü yer çekimi yoktur", "Lower, because there is no gravity", "Niedriger, weil es keine Schwerkraft gibt"), T("Suyun miktarına göre değişir", "It depends on the amount of water", "Hängt von der Wassermenge ab")],
        T("Bir sıvı, buhar basıncı dış basınca eşit olduğunda kaynar. Yükseklere çıkıldıkça üstteki hava sütunu kısaldığı için açık hava basıncı azalır; su daha düşük sıcaklıkta kaynar. Düdüklü tencere ise basıncı artırarak kaynama sıcaklığını yükseltir.",
          "A liquid boils when its vapour pressure equals the outside pressure. Higher up the air column above is shorter, so air pressure is lower and water boils at a lower temperature. A pressure cooker does the opposite by raising the pressure.",
          "Eine Flüssigkeit siedet, wenn ihr Dampfdruck gleich dem äußeren Druck ist. In der Höhe ist die Luftsäule kürzer, der Luftdruck kleiner, und Wasser siedet bei niedrigerer Temperatur. Ein Schnellkochtopf erhöht den Druck und damit die Siedetemperatur.")),
      V(T("Pipetle meyve suyu içebilmemizin nedeni aşağıdakilerden hangisidir?", "Why can we drink juice through a straw?", "Warum kann man Saft mit einem Strohhalm trinken?"),
        Object.assign(T("Pipet içindeki basınç azalınca açık hava basıncının sıvıyı yukarı itmesi", "When the pressure in the straw drops, air pressure pushes the liquid up", "Wenn der Druck im Halm sinkt, drückt der äußere Luftdruck die Flüssigkeit nach oben"), { v2: T("Pipet içinde basınç azalınca açık hava basıncı sıvıyı yukarı iter", "As the straw's pressure drops, air pressure pushes the liquid up", "Sinkt der Druck im Halm, drückt der Außenluftdruck die Flüssigkeit hoch") }),
        [Object.assign(T("Ağzımızın sıvıyı doğrudan çekmesi", "Our mouth pulls the liquid directly", "Der Mund zieht die Flüssigkeit direkt an"), { v2: T("Ağzımızın sıvıyı pipetin içinden doğrudan yukarı çekmesi", "Our mouth pulls the liquid directly up through the straw", "Der Mund zieht die Flüssigkeit direkt durch den Halm nach oben") }), Object.assign(T("Sıvının kaldırma kuvvetinin artması", "The liquid's buoyancy increases", "Der Auftrieb der Flüssigkeit steigt"), { v2: T("Sıvının kaldırma kuvvetinin pipette artarak onu yükseltmesi", "The liquid's buoyancy increases and lifts it up the straw", "Der Auftrieb der Flüssigkeit steigt und hebt sie im Halm an") }), Object.assign(T("Pipetin sıvıyı kılcallıkla yükseltmesi", "The straw lifts the liquid by capillarity", "Der Halm hebt die Flüssigkeit durch Kapillarität"), { v2: T("Pipetin sıvıyı kılcallıkla kendiliğinden yükseltmesi", "The straw lifts the liquid by capillarity on its own", "Der Halm hebt die Flüssigkeit allein durch Kapillarität") }), Object.assign(T("Pipet içindeki basıncın artması", "The pressure inside the straw increases", "Der Druck im Halm steigt"), { v2: T("Pipet içindeki basıncın artıp sıvıyı yukarı itmesi", "The pressure inside the straw increases and pushes the liquid up", "Der Druck im Halm steigt und drückt die Flüssigkeit nach oben") }), Object.assign(T("Sıvının özkütlesinin azalması", "The liquid's density decreases", "Die Dichte der Flüssigkeit sinkt"), { v2: T("Sıvının özkütlesinin azalıp kendiliğinden yükselmesi", "The liquid's density decreases so that it rises by itself", "Die Dichte der Flüssigkeit sinkt, sodass sie von selbst aufsteigt") })],
        T("Emerek pipet içindeki havanın basıncını azaltırız. Bardaktaki sıvı yüzeyine etki eden açık hava basıncı artık daha büyüktür ve sıvıyı pipetten yukarı iter. Kılcallık bu kadar kalın bir boruda önemsizdir.",
          "By sucking we lower the air pressure in the straw. The air pressure on the liquid in the glass is now larger and pushes the liquid up the straw. Capillarity is negligible in such a wide tube.",
          "Durch Saugen senken wir den Druck im Halm. Der Luftdruck auf die Flüssigkeit im Glas ist nun größer und drückt sie im Halm nach oben. Kapillarität spielt in so einem dicken Rohr keine Rolle.")),
      V(T("Yatay bir boruda akan su, borunun daraldığı bölgeden geçerken hızı ve basıncı nasıl değişir?", "Water flows through a horizontal pipe. In the narrow section, how do its speed and pressure change?", "Wasser fließt durch ein waagerechtes Rohr. Wie ändern sich Geschwindigkeit und Druck an einer Engstelle?"),
        T("Hızı artar, basıncı azalır", "Speed increases, pressure decreases", "Geschwindigkeit steigt, Druck sinkt"),
        [T("Hızı azalır, basıncı artar", "Speed decreases, pressure increases", "Geschwindigkeit sinkt, Druck steigt"), T("Hızı ve basıncı artar", "Both increase", "Beide steigen"), T("Hızı ve basıncı azalır", "Both decrease", "Beide sinken"), T("İkisi de değişmez", "Neither changes", "Keines ändert sich"), T("Hızı değişmez, basıncı artar", "Speed unchanged, pressure increases", "Geschwindigkeit gleich, Druck steigt")],
        T("Süreklilik: birim zamanda geçen su miktarı her yerde aynıdır (A · v = sabit); kesit küçülünce hız artar. Bernoulli ilkesine göre hızın arttığı yerde basınç azalır.",
          "Continuity: the same volume passes each point per second (A · v = constant); a smaller cross-section means a higher speed. By Bernoulli, where the speed is higher the pressure is lower.",
          "Kontinuität: Pro Sekunde fließt überall dieselbe Menge (A · v = konstant); an der Engstelle ist die Geschwindigkeit größer. Nach Bernoulli ist dort der Druck kleiner.")),
      V(T("Bir sıvıya tamamen batırılmış bir cisme etki eden kaldırma kuvvetinin büyüklüğü aşağıdakilerden hangisine bağlıdır?", "On which of the following does the buoyant force on a body fully submerged in a liquid depend?", "Wovon hängt der Betrag der Auftriebskraft auf einen vollständig in eine Flüssigkeit getauchten Körper ab?"),
        T("Cismin hacmine ve sıvının özkütlesine", "The body's volume and the liquid's density", "Vom Volumen des Körpers und von der Dichte der Flüssigkeit"),
        [T("Cismin özkütlesine ve ağırlığına", "The density and the weight of the body", "Von der Dichte und der Gewichtskraft des Körpers"), T("Cismin batırıldığı derinliğe", "The depth to which the body is submerged", "Von der Tiefe, in die der Körper getaucht wird"), T("Yalnızca kabın şekline ve genişliğine", "Only the shape and width of the vessel", "Nur von der Form und Breite des Gefäßes"), T("Cismin yapıldığı maddenin cinsine", "The kind of material the body is made of", "Von der Art des Materials, aus dem der Körper besteht")],
        T("Arşimet ilkesine göre kaldırma kuvveti, cismin yer değiştirdiği sıvının ağırlığına eşittir: F = ρ<sub>sıvı</sub>·V<sub>batan</sub>·g. Tamamen batık cismin batan hacmi cismin hacmidir; cismin kendi maddesi, ağırlığı ya da derinlik kuvveti değiştirmez.",
          "By Archimedes' principle the buoyant force equals the weight of the displaced liquid: F = ρ<sub>liquid</sub>·V<sub>submerged</sub>·g. For a fully submerged body that volume is the body's volume; its material, weight or depth does not change the force.",
          "Nach dem Archimedischen Prinzip ist die Auftriebskraft gleich der Gewichtskraft der verdrängten Flüssigkeit: F = ρ<sub>Flüssigkeit</sub>·V<sub>eingetaucht</sub>·g. Bei vollständigem Eintauchen ist dies das Volumen des Körpers; Material, Gewichtskraft oder Tiefe ändern die Kraft nicht.")),
    ],
  });

  add({
    id: "fiz10-kavram-optik", topic: "optik", grade: 10, level: 2,
    bank: [
      V(T("Beyaz ışık bir prizmadan geçerken renklerine ayrılıyor. En çok kırılan (sapan) renk hangisidir?", "White light is split into colours by a prism. Which colour is refracted (bent) the most?", "Weißes Licht wird durch ein Prisma zerlegt. Welche Farbe wird am stärksten gebrochen?"),
        T("Mor", "Violet", "Violett"),
        [T("Kırmızı", "Red", "Rot"), T("Turuncu", "Orange", "Orange"), T("Sarı", "Yellow", "Gelb"), T("Yeşil", "Green", "Grün"), T("Hepsi eşit kırılır", "All are refracted equally", "Alle gleich stark")],
        T("Camın kırıcılık indisi dalga boyu küçüldükçe artar. Görünür ışıkta dalga boyu en küçük olan mor ışık en çok, en büyük olan kırmızı en az kırılır. Bu olaya renk ayrışması (dispersiyon) denir.",
          "Glass has a larger refractive index for shorter wavelengths. Violet, with the shortest visible wavelength, is bent the most and red the least. This is called dispersion.",
          "Der Brechungsindex von Glas ist für kürzere Wellenlängen größer. Violett (kürzeste Wellenlänge) wird am stärksten, Rot am schwächsten gebrochen. Das nennt man Dispersion.")),
      V(T("Yeşil bir yaprak, karanlık bir odada yalnızca kırmızı ışıkla aydınlatılırsa nasıl görünür?", "A green leaf is lit only by red light in a dark room. What colour does it appear?", "Ein grünes Blatt wird in einem dunklen Raum nur mit rotem Licht beleuchtet. Wie erscheint es?"),
        T("Siyah", "Black", "Schwarz"),
        [T("Yeşil", "Green", "Grün"), T("Kırmızı", "Red", "Rot"), T("Sarı", "Yellow", "Gelb"), T("Beyaz", "White", "Weiß"), T("Mavi", "Blue", "Blau")],
        T("Bir cisim, yalnızca yansıttığı rengin ışığıyla o renkte görünür. Yeşil yaprak yeşili yansıtır, kırmızıyı soğurur. Üzerine yeşil ışık düşmediği için gözümüze ışık gelmez ve yaprak siyah görünür.",
          "An object looks a colour only if light of that colour reaches it and is reflected. A green leaf reflects green and absorbs red. No green light falls on it, so no light reaches our eyes and it looks black.",
          "Ein Körper erscheint farbig, wenn er Licht dieser Farbe zurückwirft. Das grüne Blatt reflektiert Grün und absorbiert Rot. Ohne grünes Licht gelangt kein Licht ins Auge – es erscheint schwarz.")),
      V(T("Fiber optik kablolarda ışığın kayıpsız iletilmesi hangi olaya dayanır?", "Which phenomenon allows light to travel along optical fibres without loss?", "Auf welchem Effekt beruht die Lichtleitung in Glasfasern?"),
        T("Tam yansıma", "Total internal reflection", "Totalreflexion"),
        [T("Işığın soğurulması", "Absorption of light", "Absorption von Licht"), T("Renk ayrışması", "Dispersion", "Dispersion"), T("Gölge oluşumu", "Shadow formation", "Schattenbildung"), T("Işığın kırınımı", "Diffraction", "Beugung"), T("Düzgün olmayan (dağınık) yansıma", "Diffuse reflection", "Diffuse Reflexion")],
        T("Işık, kırıcılık indisi büyük ortamdan küçük ortama sınır açısından büyük bir açıyla geldiğinde hiç kırılmadan tamamen geri yansır. Fiberin çekirdeği bu yüzden ışığı yansıta yansıta uzak mesafelere taşır.",
          "When light goes from a higher to a lower refractive index at an angle greater than the critical angle, it is completely reflected. The fibre core keeps reflecting the light and carries it over long distances.",
          "Trifft Licht vom optisch dichteren ins dünnere Medium unter einem Winkel größer als der Grenzwinkel, wird es vollständig reflektiert. So leitet der Faserkern das Licht über weite Strecken.")),
      V(T("Düz aynada oluşan görüntü için aşağıdakilerden hangisi doğrudur?", "Which statement about the image in a plane mirror is correct?", "Welche Aussage über das Bild im ebenen Spiegel ist richtig?"),
        T("Sanaldır, düzdür ve cisimle aynı boydadır", "Virtual, upright and the same size as the object", "Virtuell, aufrecht und gleich groß wie der Gegenstand"),
        [T("Gerçektir ve terstir", "Real and inverted", "Reell und umgekehrt"), T("Cisimden her zaman büyüktür", "Always larger than the object", "Immer größer als der Gegenstand"), T("Perdede elde edilebilir", "It can be caught on a screen", "Es lässt sich auf einem Schirm auffangen"), T("Aynaya cisimden daha yakındır", "Closer to the mirror than the object", "Näher am Spiegel als der Gegenstand"), T("Cisimden her zaman küçüktür", "Always smaller than the object", "Immer kleiner als der Gegenstand")],
        T("Düz aynada yansıyan ışınların uzantıları aynanın arkasında kesişir; görüntü sanaldır ve perdede oluşmaz. Görüntü düz, cisimle aynı boyda ve aynaya cisimle aynı uzaklıktadır; yalnızca sağ–sol yer değiştirir.",
          "In a plane mirror the reflected rays only appear to meet behind the mirror: the image is virtual and cannot be caught on a screen. It is upright, the same size and as far behind the mirror as the object is in front; only left and right are swapped.",
          "Beim ebenen Spiegel scheinen sich die reflektierten Strahlen hinter dem Spiegel zu schneiden: Das Bild ist virtuell. Es ist aufrecht, gleich groß und genauso weit hinter dem Spiegel; nur links und rechts sind vertauscht.")),
      V(T("Uzağı net göremeyen (miyop) bir göz hangi tür mercekle düzeltilir?", "Which type of lens corrects short-sightedness (myopia)?", "Mit welcher Linse korrigiert man Kurzsichtigkeit?"),
        T("Kalın kenarlı (ıraksak) mercek", "A diverging (concave) lens", "Eine Zerstreuungslinse (konkav)"),
        [T("İnce kenarlı (yakınsak) mercek", "A converging (convex) lens", "Eine Sammellinse (konvex)"), T("Düz ayna", "A plane mirror", "Ein ebener Spiegel"), T("Çukur ayna", "A concave mirror", "Ein Hohlspiegel"), T("Prizma", "A prism", "Ein Prisma"), T("Renkli filtre", "A coloured filter", "Ein Farbfilter")],
        T("Miyop gözde uzaktan gelen ışınlar retinanın önünde odaklanır. Kalın kenarlı mercek ışınları biraz ıraksatarak odağı retinaya taşır. Hipermetropta ise ince kenarlı mercek kullanılır.",
          "In a short-sighted eye, light from distant objects focuses in front of the retina. A diverging lens spreads the rays slightly so they focus on the retina. Long-sightedness is corrected with a converging lens.",
          "Beim kurzsichtigen Auge liegt der Brennpunkt vor der Netzhaut. Eine Zerstreuungslinse weitet die Strahlen etwas auf, sodass sie auf der Netzhaut gebündelt werden. Weitsichtigkeit korrigiert man mit einer Sammellinse.")),
    ],
  });

  add({
    id: "fiz10-kavram-dalga", topic: "dalga", grade: 10, level: 1,
    bank: [
      V(T("Sesin ince ya da kalın (tiz ya da pes) olması, ses dalgasının hangi özelliğine bağlıdır?", "Whether a sound is high or low (its pitch) depends on which property of the sound wave?", "Ob ein Ton hoch oder tief ist, hängt von welcher Eigenschaft der Schallwelle ab?"),
        T("Frekansına", "Its frequency", "Von ihrer Frequenz"),
        [T("Genliğine", "Its amplitude", "Von ihrer Amplitude"), T("Yayılma hızına", "Its speed", "Von ihrer Ausbreitungsgeschwindigkeit"), T("Kaynağın kütlesine", "The source's mass", "Von der Masse der Quelle"), T("Dinleyicinin uzaklığına", "The listener's distance", "Vom Abstand des Hörers"), T("Ortamın sıcaklığına", "The temperature of the medium", "Von der Temperatur des Mediums")],
        T("Sesin yüksekliği (inceliği) frekansla belirlenir: frekans büyüdükçe ses incelir. Sesin şiddeti (yüksek ya da alçak sesle konuşma) ise genliğe bağlıdır.",
          "Pitch is set by frequency: the higher the frequency, the higher the note. Loudness depends on the amplitude.",
          "Die Tonhöhe hängt von der Frequenz ab: höhere Frequenz, höherer Ton. Die Lautstärke hängt von der Amplitude ab.")),
      V(T("Ses dalgaları aşağıdaki ortamlardan hangisinde yayılamaz?", "In which of the following can sound waves NOT travel?", "In welchem Medium kann sich Schall NICHT ausbreiten?"),
        T("Boşlukta", "In a vacuum", "Im Vakuum"),
        [T("Havada", "In air", "In Luft"), T("Suda", "In water", "In Wasser"), T("Demirde", "In iron", "In Eisen"), T("Tahtada", "In wood", "In Holz"), T("Toprakta", "In soil", "Im Erdboden")],
        T("Ses mekanik bir dalgadır; taneciklerin titreşimiyle yayılır ve bu yüzden maddesel bir ortama ihtiyaç duyar. Boşlukta tanecik olmadığı için ses yayılmaz. Işık ise elektromanyetik dalgadır ve boşlukta yayılır.",
          "Sound is a mechanical wave carried by vibrating particles, so it needs a material medium. A vacuum has no particles, so sound cannot travel. Light is an electromagnetic wave and travels through a vacuum.",
          "Schall ist eine mechanische Welle und braucht schwingende Teilchen, also ein Medium. Im Vakuum gibt es keine Teilchen. Licht ist eine elektromagnetische Welle und breitet sich im Vakuum aus.")),
      V(T("Su dalgaları derin bölgeden sığ bölgeye geçerken aşağıdakilerden hangisi doğrudur?", "As water waves pass from deep to shallow water, which statement is correct?", "Was gilt, wenn Wasserwellen von tiefem in flaches Wasser laufen?"),
        T("Hızı ve dalga boyu azalır, frekansı değişmez", "Speed and wavelength decrease, frequency stays the same", "Geschwindigkeit und Wellenlänge nehmen ab, die Frequenz bleibt gleich"),
        [T("Hızı, dalga boyu ve frekansı azalır", "Speed, wavelength and frequency all decrease", "Geschwindigkeit, Wellenlänge und Frequenz nehmen ab"), T("Hızı artar, frekansı azalır", "Speed increases, frequency decreases", "Geschwindigkeit steigt, Frequenz sinkt"), T("Frekansı artar, dalga boyu değişmez", "Frequency increases, wavelength unchanged", "Frequenz steigt, Wellenlänge gleich"), T("Hızı ve dalga boyu artar", "Speed and wavelength increase", "Geschwindigkeit und Wellenlänge nehmen zu"), T("Hiçbir özelliği değişmez", "Nothing changes", "Nichts ändert sich")],
        T("Su dalgalarının hızı derinlikle artar; sığ bölgede hız azalır. Frekans yalnızca kaynağa bağlıdır, değişmez. v = λ · f olduğundan hız azalınca dalga boyu da azalır.",
          "Water waves are faster in deeper water, so they slow down in shallow water. The frequency depends only on the source and stays the same. Since v = λ · f, the wavelength also decreases.",
          "Wasserwellen sind in tiefem Wasser schneller und werden im flachen langsamer. Die Frequenz hängt nur von der Quelle ab. Wegen v = λ · f wird auch die Wellenlänge kleiner.")),
      V(T("Aşağıdakilerden hangisi <b>enine</b> bir dalgadır?", "Which of the following is a <b>transverse</b> wave?", "Welche der folgenden Wellen ist eine <b>Transversalwelle</b>?"),
        T("Işık dalgası", "A light wave", "Eine Lichtwelle"),
        [T("Havadaki ses dalgası", "A sound wave in air", "Eine Schallwelle in Luft"), T("Yayda sıkışma–genleşme dalgası", "A compression wave in a spring", "Eine Verdichtungswelle in einer Feder"), T("Deprem P dalgası", "An earthquake P-wave", "Eine Erdbeben-P-Welle"), T("Suyun içindeki ses dalgası", "A sound wave in water", "Eine Schallwelle in Wasser"), T("Ultrason dalgası", "An ultrasound wave", "Eine Ultraschallwelle")],
        T("Enine dalgada titreşim doğrultusu yayılma doğrultusuna diktir; ışık (ve tüm elektromanyetik dalgalar) enine dalgadır. Ses, ultrason, yaydaki sıkışma dalgası ve P dalgaları ise titreşimin yayılma doğrultusunda olduğu boyuna dalgalardır.",
          "In a transverse wave the vibration is perpendicular to the direction of travel; light (and all electromagnetic waves) are transverse. Sound, ultrasound, compression waves in a spring and P-waves are longitudinal.",
          "Bei Transversalwellen schwingt es senkrecht zur Ausbreitungsrichtung; Licht (und alle elektromagnetischen Wellen) sind transversal. Schall, Ultraschall, Verdichtungswellen und P-Wellen sind longitudinal.")),
      V(T("Bir yayda oluşturulan dalganın <b>frekansı</b> neye bağlıdır?", "What does the <b>frequency</b> of a wave on a spring depend on?", "Wovon hängt die <b>Frequenz</b> einer Welle auf einer Feder ab?"),
        T("Yalnızca dalgayı oluşturan kaynağa", "Only on the source producing it", "Nur von der erzeugenden Quelle"),
        [T("Yalnızca yayın gerginliğine", "Only on the tension of the spring", "Nur von der Spannung der Feder"), T("Dalganın genliğine", "On the wave's amplitude", "Von der Amplitude"), T("Yayın uzunluğuna", "On the length of the spring", "Von der Länge der Feder"), T("Dalganın yayılma hızına", "On the wave speed", "Von der Ausbreitungsgeschwindigkeit"), T("Dalga boyuna", "On the wavelength", "Von der Wellenlänge")],
        T("Frekans, kaynağın birim zamanda yaptığı titreşim sayısıdır ve yalnızca kaynağa bağlıdır. Yayılma hızı ise ortama (yayın gerginliği ve birim uzunluğunun kütlesi) bağlıdır; dalga boyu λ = v / f ile her ikisinden etkilenir.",
          "Frequency is the number of vibrations of the source per second and depends only on the source. The speed depends on the medium (tension and mass per unit length); the wavelength λ = v / f depends on both.",
          "Die Frequenz ist die Zahl der Schwingungen der Quelle pro Sekunde und hängt nur von der Quelle ab. Die Geschwindigkeit hängt vom Medium ab (Spannung, Masse pro Länge); die Wellenlänge λ = v / f von beidem.")),
    ],
  });

  // ===================== YENİ HESAP KALIPLARI =====================

  add({
    id: "fiz9-isi-buz-erime", topic: "isi", grade: 9, level: 2,
    vars: { m: { values: [20, 50, 100, 200] }, T2: { values: [10, 20, 30, 40, 50] } },
    answer: "m * 80 + m * T2", unit: "cal",
    distractors: ["m * T2", "m * 80", "m * 80 - m * T2", "m * (80 + T2) * 2"],
    text: T(
      "0 °C'deki {m} g buzu tamamen eritip {T2} °C'de su elde etmek için kaç kalori ısı gerekir? (Buzun erime ısısı 80 cal/g, c<sub>su</sub> = 1 cal/g·°C)",
      "How many calories are needed to melt {m} g of ice at 0 °C completely and warm the water to {T2} °C? (Latent heat of fusion of ice 80 cal/g, c<sub>water</sub> = 1 cal/g·°C)",
      "Wie viele Kalorien braucht man, um {m} g Eis von 0 °C vollständig zu schmelzen und das Wasser auf {T2} °C zu erwärmen? (Schmelzwärme 80 cal/g, c<sub>Wasser</sub> = 1 cal/g·°C)"),
    scenarios: [
      {}, // 1: buzu eritip ısıtma
      { // 2: limonataya atılan buz küpleri
        text: {
          tr: "Bir mutfakta, 0 °C'deki {m} g buz küpü tamamen eritilip sıcaklığı {T2} °C olan su elde edilecek. Buz küplerine toplam kaç kalori ısı verilmelidir? (Buzun erime ısısı 80 cal/g, c<sub>su</sub> = 1 cal/g·°C)",
          en: "In a kitchen, {m} g of ice cubes at 0 °C are to be melted completely and the water brought to {T2} °C. How many calories of heat must be supplied to the ice cubes in total? (Latent heat of fusion of ice 80 cal/g, c<sub>water</sub> = 1 cal/g·°C)",
          de: "In einer Küche sollen {m} g Eiswürfel von 0 °C vollständig geschmolzen und das Wasser auf {T2} °C gebracht werden. Wie viele Kalorien Wärme müssen den Eiswürfeln insgesamt zugeführt werden? (Schmelzwärme von Eis 80 cal/g, c<sub>Wasser</sub> = 1 cal/g·°C)",
        },
      },
      { // 3: verilen ısıdan buz kütlesi sorulur (model değişir)
        vars: { m: { values: [20, 50, 100, 200] }, T2: { values: [10, 20, 30, 40, 50] }, Q: "m * (80 + T2)" },
        where: ["round(m * (80 + T2) / 80) != m", "round(m * (80 + T2) / T2) != m", "round(m * (80 + T2) / (80 + T2) / 2) != m"],
        answer: "m", unit: "g",
        distractors: ["Q / 80", "Q / T2", "Q / (80 + T2) / 2", "Q / 100"],
        text: {
          tr: "Bir buz kütlesi 0 °C'de tamamen eritilip sıcaklığı {T2} °C olan su elde ediliyor. Bu işlem için toplam {Q} cal ısı harcandığına göre buzun kütlesi kaç g'dır? (Buzun erime ısısı 80 cal/g, c<sub>su</sub> = 1 cal/g·°C)",
          en: "A piece of ice at 0 °C is melted completely and the water is brought to {T2} °C. If a total of {Q} cal of heat was used, what is the mass of the ice in g? (Latent heat of fusion of ice 80 cal/g, c<sub>water</sub> = 1 cal/g·°C)",
          de: "Ein Stück Eis von 0 °C wird vollständig geschmolzen und das Wasser auf {T2} °C gebracht. Wurden dafür insgesamt {Q} cal Wärme verbraucht, wie groß ist dann die Masse des Eises in g? (Schmelzwärme von Eis 80 cal/g, c<sub>Wasser</sub> = 1 cal/g·°C)",
        },
        steps: {
          tr: ["Toplam ısı iki parçadan oluşur: erime m·80 ve oluşan suyu ısıtma m·1·{T2}.", "Q = m·(80 + {T2}) = m · {=80+T2} = {Q} cal.", "m = {Q} / {=80+T2} = {m} g. (Sık hata: yalnız erime ısısıyla ya da yalnız sıcaklık farkıyla bölmek.)"],
          en: ["The total heat has two parts: melting m·80 and warming the water formed m·1·{T2}.", "Q = m·(80 + {T2}) = m · {=80+T2} = {Q} cal.", "m = {Q} / {=80+T2} = {m} g. (Common mistake: dividing by the latent heat alone or by the temperature rise alone.)"],
          de: ["Die Gesamtwärme besteht aus zwei Teilen: Schmelzen m·80 und Erwärmen des entstandenen Wassers m·1·{T2}.", "Q = m·(80 + {T2}) = m · {=80+T2} = {Q} cal.", "m = {Q} / {=80+T2} = {m} g. (Häufiger Fehler: nur durch die Schmelzwärme oder nur durch die Temperaturerhöhung teilen.)"],
        },
      },
      { // 4: buz heykeli atölyesi
        text: {
          tr: "Bir buz heykeli atölyesinde, 0 °C'deki {m} g buz parçası ılık suyla temas ettirilerek tamamen eritiliyor ve oluşan su {T2} °C'ye getiriliyor. Buz parçasının bu işlemde aldığı ısı kaç kaloridir? (Buzun erime ısısı 80 cal/g, c<sub>su</sub> = 1 cal/g·°C)",
          en: "In an ice-sculpture workshop, a {m} g piece of ice at 0 °C is melted completely by contact with warm water and the water formed is brought to {T2} °C. How many calories of heat does the piece of ice absorb in this process? (Latent heat of fusion of ice 80 cal/g, c<sub>water</sub> = 1 cal/g·°C)",
          de: "In einer Eisskulpturen-Werkstatt wird ein {m} g schweres Eisstück von 0 °C durch Kontakt mit warmem Wasser vollständig geschmolzen und das entstandene Wasser auf {T2} °C gebracht. Wie viele Kalorien Wärme nimmt das Eisstück dabei auf? (Schmelzwärme von Eis 80 cal/g, c<sub>Wasser</sub> = 1 cal/g·°C)",
        },
      },
      { // 5: ısıtıcı gücü verilir, süre sorulur (model değişir)
        vars: { m: { values: [20, 50, 100, 200] }, T2: { values: [10, 20, 30, 40, 50] }, P: { values: [20, 40, 50, 100] }, t: "m * (80 + T2) / P" },
        where: ["t == round(t)", "t >= 20", "t <= 900", "round(t) != round(m * 80 / P)", "round(t) != round(m * T2 / P)", "round(t) != round(m * 80 * T2 / P)"],
        answer: "t", unit: "s", decimals: 0,
        distractors: ["m * 80 / P", "m * T2 / P", "m * 80 * T2 / P", "m * (80 + T2)"],
        text: {
          tr: "Gücü {P} cal/s olan bir ısıtıcı, 0 °C'deki {m} g buzu tamamen eritiyor ve oluşan suyu {T2} °C'ye çıkarıyor. Isıtıcının verdiği ısının tamamı buza ve suya aktarıldığına göre işlem kaç saniye sürer? (Buzun erime ısısı 80 cal/g, c<sub>su</sub> = 1 cal/g·°C)",
          en: "A heater of power {P} cal/s melts {m} g of ice at 0 °C completely and raises the water formed to {T2} °C. If all of the heat from the heater goes into the ice and water, how many seconds does the process take? (Latent heat of fusion of ice 80 cal/g, c<sub>water</sub> = 1 cal/g·°C)",
          de: "Eine Heizung mit der Leistung {P} cal/s schmilzt {m} g Eis von 0 °C vollständig und erwärmt das entstandene Wasser auf {T2} °C. Geht die gesamte Wärme der Heizung in Eis und Wasser, wie viele Sekunden dauert der Vorgang? (Schmelzwärme von Eis 80 cal/g, c<sub>Wasser</sub> = 1 cal/g·°C)",
        },
        steps: {
          tr: ["Gereken ısı: Q = m·80 + m·1·{T2} = {=m*80} + {=m*T2} = {=m*(80+T2)} cal.", "Güç P = Q / t olduğundan t = Q / P.", "t = {=m*(80+T2)} / {P} = {t} s. (Sık hata: yalnız erime ya da yalnız ısınma ısısını almak.)"],
          en: ["Heat needed: Q = m·80 + m·1·{T2} = {=m*80} + {=m*T2} = {=m*(80+T2)} cal.", "Since P = Q / t, t = Q / P.", "t = {=m*(80+T2)} / {P} = {t} s. (Common mistake: taking only the melting heat or only the warming heat.)"],
          de: ["Benötigte Wärme: Q = m·80 + m·1·{T2} = {=m*80} + {=m*T2} = {=m*(80+T2)} cal.", "Wegen P = Q / t gilt t = Q / P.", "t = {=m*(80+T2)} / {P} = {t} s. (Häufiger Fehler: nur die Schmelzwärme oder nur die Erwärmungswärme nehmen.)"],
        },
      },
    ],
  });

  add({
    id: "fiz9-genlesme", topic: "isi", grade: 9, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    yakinCeldirici: true,    // #354: ilk boy (2 m) ile son boy (2,002 m) bilerek yakın
    vars: { L0: { values: [10, 20, 50, 100] }, k: { values: [1, 1.2, 2, 2.4] }, dT: { values: [20, 25, 40, 50] }, dL: "L0 * k * dT / 100" },
    answer: "dL", unit: "mm",
    distractors: ["L0 * k * dT / 1000", "L0 * k * dT / 10", "L0 * k / 100", "2 * dL"],
    text: T(
      "Boyu {L0} m olan bir metal çubuğun sıcaklığı {dT} °C artırılıyor. Metalin boyca uzama katsayısı {k}·10<sup>−5</sup> 1/°C olduğuna göre çubuk kaç mm uzar?",
      "The temperature of a {L0} m metal rod is raised by {dT} °C. The linear expansion coefficient is {k}·10<sup>−5</sup> 1/°C. By how many millimetres does the rod lengthen?",
      "Die Temperatur eines {L0} m langen Metallstabs steigt um {dT} °C. Der Längenausdehnungskoeffizient beträgt {k}·10<sup>−5</sup> 1/°C. Um wie viele Millimeter wird der Stab länger?"),
    scenarios: (() => {
      const th = (f, v, x) => f.termometre(x, 40, 70, 0.8, "ΔT = " + f.n(v.dT) + " °C");
      return [
        {}, // 1: metal çubuk (şekilsiz)
        { // 2: tren rayı
          vars: { L0: { values: [10, 20, 25] }, k: { values: [1.1, 1.2] }, dT: { values: [20, 25, 40, 50] }, dL: "L0 * k * dT / 100" },
          figure: (v, f) => {
            const s = f.svg(340, 170);
            for (let i = 0; i < 6; i++) s.add(f.rect(46 + i * 36, 100, 12, 9, "obj"));
            s.add(f.cubuk(40, 88, 200, 11, { ek: 20 }), f.dimH(240, 260, 74, "ΔL = ?"), f.dimH(40, 240, 132, "L₀ = " + f.n(v.L0) + " m", true), th(f, v, 305));
            return s;
          },
          text: {
            tr: "Bir demir yolu hattında, boyu {L0} m olan bir çelik ray yaz öncesi ölçülüyor. Boyca uzama katsayısı {k}·10<sup>−5</sup> 1/°C olan rayın sıcaklığı güneşte {dT} °C artıyor. Ray kaç mm uzar?",
            en: "On a railway line, a steel rail of length {L0} m is measured before summer. In the sun the temperature of the rail, whose linear expansion coefficient is {k}·10<sup>−5</sup> 1/°C, rises by {dT} °C. By how many millimetres does the rail lengthen?",
            de: "Auf einer Bahnstrecke wird eine {L0} m lange Stahlschiene vor dem Sommer vermessen. In der Sonne steigt die Temperatur der Schiene, deren Längenausdehnungskoeffizient {k}·10<sup>−5</sup> 1/°C beträgt, um {dT} °C. Um wie viele Millimeter wird die Schiene länger?",
          },
        },
        { // 3: alüminyum çubuk, katsayı sorulur (model değişir)
          vars: { L0: { values: [1, 2, 5, 10] }, k: { values: [1, 1.2, 1.7, 2.4] }, dT: { values: [20, 25, 40, 50] }, dL: "L0 * k * dT / 100" },
          where: ["abs(dL * 100 - round(dL * 100)) < 0.000001", "dL >= 0.4", "dL <= 12"],
          answer: "k", unit: "·10⁻⁵ 1/°C", decimals: 1,
          distractors: ["dL * 100 / L0", "dL / (L0 * dT)", "dL * 1000 / (L0 * dT)", "k * 10"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.cubuk(40, 70, 190, 16, { ek: 24 }), f.dimH(230, 254, 58, "ΔL = " + f.n(v.dL) + " mm"), f.dimH(40, 230, 112, "L₀ = " + f.n(v.L0) + " m", true), f.line(40, 62, 40, 94, "dash"), th(f, v, 300));
            return s;
          },
          text: {
            tr: "Boyu {L0} m olan bir metal çubuğun sıcaklığı {dT} °C artırılınca çubuk {dL} mm uzuyor. Metalin boyca uzama katsayısı kaç ·10<sup>−5</sup> 1/°C'dir?",
            en: "When the temperature of a metal rod of length {L0} m is raised by {dT} °C, the rod lengthens by {dL} mm. What is the linear expansion coefficient of the metal, in ·10<sup>−5</sup> 1/°C?",
            de: "Wird die Temperatur eines {L0} m langen Metallstabs um {dT} °C erhöht, so wird der Stab {dL} mm länger. Wie groß ist der Längenausdehnungskoeffizient des Metalls in ·10<sup>−5</sup> 1/°C?",
          },
          steps: {
            tr: ["Uzama bağıntısı: ΔL = L<sub>0</sub>·α·ΔT. Uzunlukları aynı birimde yazalım: ΔL = {dL} mm = {=dL/1000:5} m.", "α = ΔL / (L<sub>0</sub>·ΔT) = {=dL/1000:5} / ({L0} · {dT}) = {=dL/1000/(L0*dT)*1e5:2}·10⁻⁵ 1/°C.", "α = {k}·10⁻⁵ 1/°C. (Sık hata: mm'yi m'ye çevirmemek.)"],
            en: ["Expansion relation: ΔL = L<sub>0</sub>·α·ΔT. Use the same unit for lengths: ΔL = {dL} mm = {=dL/1000:5} m.", "α = ΔL / (L<sub>0</sub>·ΔT) = {=dL/1000:5} / ({L0} · {dT}) = {=dL/1000/(L0*dT)*1e5:2}·10⁻⁵ 1/°C.", "α = {k}·10⁻⁵ 1/°C. (Common mistake: not converting mm to m.)"],
            de: ["Ausdehnungsgesetz: ΔL = L<sub>0</sub>·α·ΔT. Längen in derselben Einheit: ΔL = {dL} mm = {=dL/1000:5} m.", "α = ΔL / (L<sub>0</sub>·ΔT) = {=dL/1000:5} / ({L0} · {dT}) = {=dL/1000/(L0*dT)*1e5:2}·10⁻⁵ 1/°C.", "α = {k}·10⁻⁵ 1/°C. (Häufiger Fehler: mm nicht in m umrechnen.)"],
          },
        },
        { // 4: köprü tabliyesi, genleşme derzi
          vars: { L0: { values: [40, 50, 60, 100] }, k: { values: [1.1, 1.2] }, dT: { values: [30, 40, 50] }, dL: "L0 * k * dT / 100" },
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.rect(10, 100, 34, 50, "obj"), f.rect(246, 100, 34, 50, "obj"), f.rect(44, 84, 202, 14, "obj"), f.polyline([[44, 98], [44, 112], [54, 112]], "thin"), f.polyline([[246, 98], [246, 112], [236, 112]], "thin"), f.text(145, 91, f.t({ tr: "köprü tablası", en: "bridge deck", de: "Brückenplatte" }), { size: 11, halo: true }), f.dimH(44, 246, 136, "L₀ = " + f.n(v.L0) + " m", true), f.dimH(246, 262, 70, "ΔL = ?"), th(f, v, 308));
            return s;
          },
          text: {
            tr: "Boyu {L0} m olan çelik bir köprü tablası, iki yanındaki betonarme ayaklar arasına, uzama payı bırakılarak yerleştirilmiştir. Çeliğin boyca uzama katsayısı {k}·10<sup>−5</sup> 1/°C olduğuna göre, tabla sıcaklığı kıştan yaza {dT} °C arttığında boyu kaç mm artar?",
            en: "A steel bridge deck of length {L0} m rests between concrete piers on both sides with an allowance left for expansion. If the linear expansion coefficient of steel is {k}·10<sup>−5</sup> 1/°C, by how many millimetres does the deck lengthen when its temperature rises by {dT} °C from winter to summer?",
            de: "Eine {L0} m lange Stahlbrückenplatte liegt mit einem Ausdehnungsspielraum zwischen den Betonpfeilern auf beiden Seiten. Beträgt der Längenausdehnungskoeffizient von Stahl {k}·10<sup>−5</sup> 1/°C, um wie viele Millimeter wird die Platte länger, wenn ihre Temperatur vom Winter bis zum Sommer um {dT} °C steigt?",
          },
        },
        { // 5: bakır boru, yeni boy sorulur (model değişir)
          vars: { L0: { values: [2, 5, 10] }, k: { values: [1.7] }, dT: { values: [40, 60, 80] }, dL: "L0 * k * dT / 100" },
          answer: "L0 + dL / 1000", unit: "m", decimals: 4,
          distractors: ["L0 + dL", "L0 + dL / 100", "L0 - dL / 1000", "L0"],
          figure: (v, f) => {
            const s = f.svg(340, 170);
            s.add(f.rect(40, 70, 200, 22, "liq2", 8), f.path("M40 70 h200 M40 92 h200", "ln"), f.circle(40, 81, 4, "obj"), f.circle(240, 81, 4, "obj"), f.line(60, 81, 220, 81, "ghost"), f.arrow(80, 120, 200, 120, "acc", 6), f.text(140, 106, f.t({ tr: "sıcak su", en: "hot water", de: "Heißwasser" }), { size: 11, halo: true }), f.dimH(40, 240, 144, "L₀ = " + f.n(v.L0) + " m", true), th(f, v, 300));
            return s;
          },
          text: {
            tr: "Boyu {L0} m olan bakır bir ısıtma borusundan sıcak su geçirilince borunun sıcaklığı {dT} °C artıyor. Bakırın boyca uzama katsayısı {k}·10<sup>−5</sup> 1/°C olduğuna göre borunun son boyu kaç m olur?",
            en: "When hot water is passed through a copper heating pipe of length {L0} m, its temperature rises by {dT} °C. If the linear expansion coefficient of copper is {k}·10<sup>−5</sup> 1/°C, what is the final length of the pipe in m?",
            de: "Wird heißes Wasser durch ein {L0} m langes Kupfer-Heizungsrohr geleitet, steigt seine Temperatur um {dT} °C. Beträgt der Längenausdehnungskoeffizient von Kupfer {k}·10<sup>−5</sup> 1/°C, wie lang ist das Rohr dann in m?",
          },
          steps: {
            tr: ["Uzama: ΔL = L<sub>0</sub>·α·ΔT = {L0} · {k}·10⁻⁵ · {dT} = {dL:2} mm... (metre cinsinden {=dL/1000:5} m).", "Son boy: L = L<sub>0</sub> + ΔL = {L0} + {=dL/1000:5} = {=L0+dL/1000:4} m.", "(Sık hata: ΔL'yi mm olarak metreye eklemek ya da yalnız ΔL'yi cevap sanmak.)"],
            en: ["Expansion: ΔL = L<sub>0</sub>·α·ΔT = {L0} · {k}·10⁻⁵ · {dT} gives {dL:2} mm ({=dL/1000:5} m).", "Final length: L = L<sub>0</sub> + ΔL = {L0} + {=dL/1000:5} = {=L0+dL/1000:4} m.", "(Common mistake: adding ΔL in mm directly to metres, or giving only ΔL.)"],
            de: ["Ausdehnung: ΔL = L<sub>0</sub>·α·ΔT = {L0} · {k}·10⁻⁵ · {dT} ergibt {dL:2} mm ({=dL/1000:5} m).", "Endlänge: L = L<sub>0</sub> + ΔL = {L0} + {=dL/1000:5} = {=L0+dL/1000:4} m.", "(Häufiger Fehler: ΔL in mm direkt zu Metern addieren oder nur ΔL angeben.)"],
          },
        },
      ];
    })(),
  });

  add({
    id: "fiz10-elektrik-guc", topic: "elektrik", grade: 10, level: 1,
    vars: { V: { values: [12, 24, 110, 220] }, R: { values: [2, 4, 6, 10, 20, 22, 44, 55] }, P: "V * V / R" },
    where: "P == round(P)",
    answer: "P", unit: "W",
    distractors: ["V / R", "V * R", "V * V * R", "V * V / (2 * R)"],
    text: T(
      "Direnci {R} Ω olan bir ısıtıcı {V} V'luk gerilimle çalıştırılıyor. Isıtıcının harcadığı elektriksel güç kaç W'tır?",
      "A heater with a resistance of {R} Ω is run at {V} V. What electrical power does it use, in watts?",
      "Ein Heizgerät mit dem Widerstand {R} Ω wird an {V} V betrieben. Welche elektrische Leistung in Watt nimmt es auf?"),
    // Kurgular: elektriksel güç P = V · I = V² / R = I² · R; etiket, düşük gerilim, akım, ısı.
    scenarios: [
      {}, // 1: ısıtıcının gücü (ana şablon)
      { // 2: lamba etiketinden direnç
        vars: { V: { values: [12, 110, 220] }, P: { values: [5, 10, 20, 40, 55, 60, 100] }, R: "V * V / P" },
        where: ["R * 10 == round(R * 10)", "R <= 2000"],
        answer: "R",
        decimals: 1,
        unit: "Ω",
        distractors: ["V / P", "P / V", "V * P", "V * V / (2 * P)", "2 * V * V / P", "P * P / V"],
        text: T(
          "Bir lambanın üzerinde \"{V} V – {P} W\" yazmaktadır. Lamba bu değerlerle çalışırken direnci kaç Ω'dur?",
          "A lamp is labelled \"{V} V – {P} W\". What is its resistance in ohms when it runs at these ratings?",
          "Auf einer Lampe steht \"{V} V – {P} W\". Welchen Widerstand in Ohm hat sie im Betrieb mit diesen Nennwerten?"),
        figure: (v, f) => {
          const s = f.svg(200, 150);
          s.add(f.circle(100, 58, 50, "lamp"), f.rect(82, 106, 36, 22, "obj", 3), f.line(84, 113, 116, 113, "thin"), f.line(84, 120, 116, 120, "thin"));
          s.add(f.text(100, 58, f.$("V") + " V – " + f.$("P") + " W", { size: 11 }));
          return s;
        },
        steps: {
          tr: ["Etiket, lambanın {V} V gerilimde {P} W güç harcadığını söyler.", "P = V² / R ⇒ R = V² / P.", "R = {V}² / {P} = {=V*V} / {P} = {R:1} Ω."],
          en: ["The label says the lamp uses {P} W at {V} V.", "P = V² / R ⇒ R = V² / P.", "R = {V}² / {P} = {=V*V} / {P} = {R:1} Ω."],
          de: ["Der Aufdruck besagt: bei {V} V nimmt die Lampe {P} W auf.", "P = U² / R ⇒ R = U² / P.", "R = {V}² / {P} = {=V*V} / {P} = {R:1} Ω."],
        },
      },
      { // 3: aynı cihaz farklı gerilimde (direnç sabit)
        vars: { V1: { values: [220, 240] }, k: { values: [2, 4] }, P1: { values: [400, 800, 1000, 1200, 2000] }, V2: "V1 / k", P2: "P1 / (k * k)" },
        where: [],
        answer: "P2",
        decimals: 1,
        unit: "W",
        distractors: ["P1 / k", "P1", "P1 * k", "P1 / (2 * k * k)", "P1 / (k * k * k)", "2 * P1 / (k * k)"],
        text: T(
          "Üzerinde \"{V1} V – {P1} W\" yazan bir su ısıtıcısı yanlışlıkla {V2} V'luk bir hatta çalıştırılıyor. Isıtıcının direnci değişmediğine göre bu durumda harcadığı güç kaç W olur?",
          "A kettle labelled \"{V1} V – {P1} W\" is mistakenly run on a {V2} V line. Its resistance does not change. What power in watts does it use in this case?",
          "Ein Wasserkocher mit dem Aufdruck \"{V1} V – {P1} W\" wird versehentlich an {V2} V betrieben. Sein Widerstand ändert sich nicht. Welche Leistung in Watt nimmt er dann auf?"),
        steps: {
          tr: ["Önce direnci bulalım: R = V₁² / P₁ = {V1}² / {P1} = {=V1*V1/P1:2} Ω.", "Yeni güç: P₂ = V₂² / R = {V2}² / {=V1*V1/P1:2} = {P2:1} W.", "Kısa yol: Direnç sabitken P ∝ V². Gerilim 1/{k} katına indiği için güç 1/{=k*k} katına iner: {P1} / {=k*k} = {P2:1} W."],
          en: ["First the resistance: R = V₁² / P₁ = {V1}² / {P1} = {=V1*V1/P1:2} Ω.", "New power: P₂ = V₂² / R = {V2}² / {=V1*V1/P1:2} = {P2:1} W.", "Shortcut: with constant resistance P ∝ V². The voltage falls to 1/{k}, so the power falls to 1/{=k*k}: {P1} / {=k*k} = {P2:1} W."],
          de: ["Zuerst der Widerstand: R = U₁² / P₁ = {V1}² / {P1} = {=V1*V1/P1:2} Ω.", "Neue Leistung: P₂ = U₂² / R = {V2}² / {=V1*V1/P1:2} = {P2:1} W.", "Kurzweg: Bei konstantem Widerstand gilt P ∝ U². Die Spannung sinkt auf 1/{k}, die Leistung also auf 1/{=k*k}: {P1} / {=k*k} = {P2:1} W."],
        },
      },
      { // 4: elektrikli süpürge, gerilim ve akımdan güç
        vars: { V: { values: [220, 230] }, I: { values: [2.5, 3, 4, 4.5, 5, 6.5] } },
        where: [],
        answer: "V * I",
        decimals: 0,
        unit: "W",
        distractors: ["V / I", "V * I * I", "V * I / 2", "V + I", "V * V / I", "2 * V * I"],
        text: T(
          "{V} V'luk prize takılı bir elektrikli süpürge çalışırken hattan {I} A akım çekiyor. Süpürgenin elektriksel gücü kaç W'tır?",
          "A vacuum cleaner plugged into a {V} V socket draws {I} A while running. What is its electrical power in watts?",
          "Ein Staubsauger an einer {V}-V-Steckdose zieht im Betrieb {I} A. Wie groß ist seine elektrische Leistung in Watt?"),
        steps: {
          tr: ["Elektriksel güç: P = V · I (bu bağıntı motorlu cihazlar için de geçerlidir).", "P = {V} V · {I} A = {=V*I} W."],
          en: ["Electrical power: P = V · I (this also holds for devices with a motor).", "P = {V} V · {I} A = {=V*I} W."],
          de: ["Elektrische Leistung: P = U · I (gilt auch für Geräte mit Motor).", "P = {V} V · {I} A = {=V*I} W."],
        },
      },
      { // 5: direnç telinde açığa çıkan ısı (Joule)
        vars: { R: { values: [5, 10, 20, 40] }, I: { values: [0.5, 1, 1.5, 2] }, t: { values: [30, 60, 120, 300] } },
        where: [],
        answer: "I * I * R * t",
        decimals: 0,
        unit: "J",
        distractors: ["I * R * t", "I * I * R", "I * R * R * t", "I * I * R * t / 2", "I * I * R * t / 60", "2 * I * I * R * t"],
        text: T(
          "Bir lehim havyasının ısıtıcı telinin direnci {R} Ω'dur. Telden {I} A akım geçtiğinde {t} s içinde telde açığa çıkan ısı enerjisi kaç J'dir?",
          "The heating element of a soldering iron has a resistance of {R} Ω. When {I} A flows through it, how much heat energy in joules is released in {t} s?",
          "Das Heizelement eines Lötkolbens hat einen Widerstand von {R} Ω. Wie viel Wärmeenergie in Joule wird in {t} s frei, wenn {I} A fließen?"),
        steps: {
          tr: ["Telde harcanan güç: P = I² · R = {I}² · {R} = {=I*I*R} W.", "Açığa çıkan ısı: Q = P · t = {=I*I*R} · {t} = {=I*I*R*t} J."],
          en: ["Power in the element: P = I² · R = {I}² · {R} = {=I*I*R} W.", "Heat released: Q = P · t = {=I*I*R} · {t} = {=I*I*R*t} J."],
          de: ["Leistung im Heizelement: P = I² · R = {I}² · {R} = {=I*I*R} W.", "Freiwerdende Wärme: Q = P · t = {=I*I*R} · {t} = {=I*I*R*t} J."],
        },
      },
    ],
  });

  add({
    id: "fiz10-lamba-parlaklik", topic: "elektrik", grade: 10, level: 3,
    vars: { RK: { values: [2, 4, 6] }, RL: { values: [3, 6, 12] }, RM: { values: [3, 6, 12] }, V: { values: [12, 24] },
      Rp: "RL * RM / (RL + RM)", I: "V / (RK + Rp)", Vp: "I * Rp" },
    where: "!(RL == RM and RK * I * I == Vp * Vp / RL)",
    items: { K: "I * I * RK", L: "Vp * Vp / RL", M: "Vp * Vp / RM" },
    symbol: "P",
    text: T(
      "Dirençleri R<sub>K</sub> = {RK} Ω, R<sub>L</sub> = {RL} Ω ve R<sub>M</sub> = {RM} Ω olan K, L, M lambalarından L ve M birbirine paralel bağlanmış, bu grup K lambasıyla seri olarak {V} V'luk üretece bağlanmıştır. Lambaların güçleri (parlaklıkları) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir? (Lamba dirençleri sabit, üretecin iç direnci önemsiz)",
      "Lamps K, L and M have resistances R<sub>K</sub> = {RK} Ω, R<sub>L</sub> = {RL} Ω and R<sub>M</sub> = {RM} Ω. L and M are in parallel, and this pair is in series with K across a {V} V source. What is the relationship between their powers (brightness) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>? (Constant lamp resistances, ideal source)",
      "Die Lampen K, L, M haben die Widerstände R<sub>K</sub> = {RK} Ω, R<sub>L</sub> = {RL} Ω und R<sub>M</sub> = {RM} Ω. L und M sind parallel geschaltet, diese Gruppe liegt mit K in Reihe an {V} V. Welche Beziehung besteht zwischen den Leistungen (Helligkeiten) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>? (Konstante Widerstände, ideale Quelle)"),
    // Kurgular: lamba parlaklıklarının (güçlerinin) sıralanması; farklı bağlantı ve veri türü.
    scenarios: [
      {}, // 1: K seri (L ∥ M) (ana şablon)
      { // 2: K–L seri kolu, M'ye paralel
        vars: { RK: { values: [2, 3, 4, 6] }, RL: { values: [2, 3, 4, 6] }, RM: { values: [4, 6, 8, 12] }, V: { values: [12, 24] }, I: "V / (RK + RL)" },
        where: ["RK != RL"],
        items: { K: "I * I * RK", L: "I * I * RL", M: "V * V / RM" },
        symbol: "P",
        text: T(
          "Dirençleri R<sub>K</sub> = {RK} Ω, R<sub>L</sub> = {RL} Ω ve R<sub>M</sub> = {RM} Ω olan lambalardan K ve L seri bağlanmış, M lambası bu ikiliye paralel olarak {V} V'luk üretece bağlanmıştır. Lambaların güçleri (parlaklıkları) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir? (Lamba dirençleri sabit, üretecin iç direnci önemsiz)",
          "Lamps K and L (R<sub>K</sub> = {RK} Ω, R<sub>L</sub> = {RL} Ω) are in series, and lamp M (R<sub>M</sub> = {RM} Ω) is connected in parallel with this pair across a {V} V source. What is the relationship between their powers (brightness) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>? (Constant lamp resistances, ideal source)",
          "Die Lampen K und L (R<sub>K</sub> = {RK} Ω, R<sub>L</sub> = {RL} Ω) liegen in Reihe; die Lampe M (R<sub>M</sub> = {RM} Ω) ist parallel zu diesem Paar an {V} V angeschlossen. Welche Beziehung besteht zwischen den Leistungen (Helligkeiten) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>? (Konstante Widerstände, ideale Quelle)"),
        figure: (v, f) => {
          const s = f.svg(320, 208);
          const lamp = (x, y, n) => f.ampul(x, y, 13) + f.text(x, y - 24, n);
          s.add(f.line(40, 50, 107, 50), lamp(120, 50, "K"), f.line(133, 50, 187, 50), lamp(200, 50, "L"), f.line(213, 50, 280, 50));
          s.add(f.line(40, 110, 147, 110), lamp(160, 110, "M"), f.line(173, 110, 280, 110), f.dot(40, 110), f.dot(280, 110));
          s.add(f.line(40, 50, 40, 170), f.line(280, 50, 280, 170), f.battery(40, 170, 280, 170, f.$("V") + " V"));
          return s;
        },
        steps: {
          tr: ["Paralel kolların her birinin uçlarında {V} V vardır.", "M kolu: P<sub>M</sub> = V² / R<sub>M</sub> = {V}² / {RM} = {=V*V/RM:2} W.", "K–L kolu: I = {V} / ({RK} + {RL}) = {I:2} A; P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W, P<sub>L</sub> = I² · R<sub>L</sub> = {=I*I*RL:2} W.", "Seri kolda aynı akımda direnci büyük olan lamba daha parlaktır; M ise tüm gerilimi tek başına aldığı için ayrıca hesaplanmalıdır."],
          en: ["Each parallel branch has {V} V across it.", "Branch M: P<sub>M</sub> = V² / R<sub>M</sub> = {V}² / {RM} = {=V*V/RM:2} W.", "Branch K–L: I = {V} / ({RK} + {RL}) = {I:2} A; P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W, P<sub>L</sub> = I² · R<sub>L</sub> = {=I*I*RL:2} W.", "In the series branch, with equal current the larger resistance is brighter; M gets the full voltage alone and must be calculated separately."],
          de: ["An jedem Parallelzweig liegen {V} V.", "Zweig M: P<sub>M</sub> = U² / R<sub>M</sub> = {V}² / {RM} = {=V*V/RM:2} W.", "Zweig K–L: I = {V} / ({RK} + {RL}) = {I:2} A; P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W, P<sub>L</sub> = I² · R<sub>L</sub> = {=I*I*RL:2} W.", "Im Reihenzweig leuchtet bei gleichem Strom der größere Widerstand heller; M erhält allein die volle Spannung und wird getrennt berechnet."],
        },
      },
      { // 3: etiketli lambalar seri bağlanıyor (P ∝ R)
        vars: { VK: { values: [6, 12] }, PK: { values: [3, 6, 12] }, VL: { values: [6, 12] }, PL: { values: [3, 6, 12] }, VM: { values: [6, 12] }, PM: { values: [3, 6, 12] },
          RK: "VK * VK / PK", RL: "VL * VL / PL", RM: "VM * VM / PM" },
        where: ["!(RK == RL and RL == RM)", "!(VK == VL and VL == VM)"],
        items: { K: "RK", L: "RL", M: "RM" },
        symbol: "P",
        text: T(
          "Üzerlerinde yazan değerler tabloda verilen K, L, M lambaları bir üretece seri bağlanıyor. Lambaların bu devredeki güçleri (parlaklıkları) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir? (Lamba dirençleri sabit; hiçbir lamba bozulmuyor.)",
          "Lamps K, L and M, with the ratings shown in the table, are connected in series to a source. What is the relationship between their powers (brightness) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> in this circuit? (Constant lamp resistances; no lamp burns out.)",
          "Die Lampen K, L und M mit den Nennwerten aus der Tabelle werden in Reihe an eine Quelle angeschlossen. Welche Beziehung besteht zwischen ihren Leistungen (Helligkeiten) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> in dieser Schaltung? (Konstante Widerstände; keine Lampe brennt durch.)"),
        figure: (v, f) => {
          const s = f.svg(300, 150);
          s.add(f.table(10, 8, [70, 200], 32, [
            [f.t({ tr: "Lamba", en: "Lamp", de: "Lampe" }), f.t({ tr: "Etiket", en: "Rating", de: "Nennwerte" })],
            ["K", f.n(v.VK) + " V – " + f.n(v.PK) + " W"], ["L", f.n(v.VL) + " V – " + f.n(v.PL) + " W"], ["M", f.n(v.VM) + " V – " + f.n(v.PM) + " W"],
          ]));
          return s;
        },
        steps: {
          tr: ["Etiketten direnç: R = V² / P. R<sub>K</sub> = {VK}² / {PK} = {RK:1} Ω, R<sub>L</sub> = {VL}² / {PL} = {RL:1} Ω, R<sub>M</sub> = {VM}² / {PM} = {RM:1} Ω.", "Seri devrede hepsinden aynı akım geçer: P = I² · R, yani güç dirençle orantılıdır.", "Etiketteki gücün büyük olması bu devrede daha parlak yanacağı anlamına gelmez; sıralamayı dirençler belirler."],
          en: ["Resistance from the rating: R = V² / P. R<sub>K</sub> = {VK}² / {PK} = {RK:1} Ω, R<sub>L</sub> = {VL}² / {PL} = {RL:1} Ω, R<sub>M</sub> = {VM}² / {PM} = {RM:1} Ω.", "In series all carry the same current: P = I² · R, so power is proportional to resistance.", "A higher rated power does not mean brighter here; the resistances decide the order."],
          de: ["Widerstand aus den Nennwerten: R = U² / P. R<sub>K</sub> = {VK}² / {PK} = {RK:1} Ω, R<sub>L</sub> = {VL}² / {PL} = {RL:1} Ω, R<sub>M</sub> = {VM}² / {PM} = {RM:1} Ω.", "In Reihe fließt durch alle derselbe Strom: P = I² · R, die Leistung ist also proportional zum Widerstand.", "Eine höhere Nennleistung bedeutet hier nicht hellere Lampe; die Widerstände bestimmen die Reihenfolge."],
        },
      },
      { // 4: etiketli lambalar paralel bağlanıyor (P ∝ 1/R)
        vars: { V: { values: [110, 220] }, PK: { values: [25, 40, 60, 100] }, PL: { values: [25, 40, 60, 100] }, PM: { values: [25, 40, 60, 100] } },
        where: ["!(PK == PL and PL == PM)"],
        items: { K: "V * V / (220 * 220 / PK)", L: "V * V / (220 * 220 / PL)", M: "V * V / (220 * 220 / PM)" },
        symbol: "P",
        text: T(
          "Üzerlerinde sırasıyla \"220 V – {PK} W\", \"220 V – {PL} W\" ve \"220 V – {PM} W\" yazan K, L, M lambaları {V} V'luk bir hatta paralel bağlanıyor. Lambaların güçleri (parlaklıkları) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub> arasındaki ilişki nedir? (Lamba dirençleri sabit)",
          "Lamps K, L and M, labelled \"220 V – {PK} W\", \"220 V – {PL} W\" and \"220 V – {PM} W\", are connected in parallel to a {V} V line. What is the relationship between their powers (brightness) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>? (Constant lamp resistances)",
          "Die Lampen K, L und M mit den Aufdrucken \"220 V – {PK} W\", \"220 V – {PL} W\" und \"220 V – {PM} W\" werden parallel an eine {V}-V-Leitung angeschlossen. Welche Beziehung besteht zwischen ihren Leistungen (Helligkeiten) P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>? (Konstante Widerstände)"),
        figure: (v, f) => {
          const s = f.svg(320, 170);
          const lamp = (x, y, n) => f.ampul(x, y, 13) + f.text(x + 20, y, n, { a: "start" });
          s.add(f.line(60, 30, 280, 30), f.line(60, 130, 280, 130), f.text(30, 80, f.$("V") + " V", { cls: "mut" }), f.line(60, 30, 60, 130, "thin"));
          [[110, "K"], [180, "L"], [250, "M"]].forEach(([x, n]) => s.add(f.dot(x, 30), f.dot(x, 130), f.line(x, 30, x, 67), lamp(x, 80, n), f.line(x, 93, x, 130)));
          return s;
        },
        steps: {
          tr: ["Etiketten direnç: R = 220² / P. Etiket gücü büyük olan lambanın direnci küçüktür.", "Paralel bağlı lambaların hepsinin uçlarında {V} V vardır; P = V² / R olduğundan güç 1/R ile, yani etiket gücüyle orantılıdır.", "P<sub>K</sub> = {V}² · {PK} / 220² = {=V*V*PK/48400:2} W, P<sub>L</sub> = {=V*V*PL/48400:2} W, P<sub>M</sub> = {=V*V*PM/48400:2} W."],
          en: ["Resistance from the label: R = 220² / P. A higher rated power means a smaller resistance.", "All lamps in parallel have {V} V across them; P = V² / R, so the power is proportional to 1/R, i.e. to the rated power.", "P<sub>K</sub> = {V}² · {PK} / 220² = {=V*V*PK/48400:2} W, P<sub>L</sub> = {=V*V*PL/48400:2} W, P<sub>M</sub> = {=V*V*PM/48400:2} W."],
          de: ["Widerstand aus dem Aufdruck: R = 220² / P. Größere Nennleistung bedeutet kleineren Widerstand.", "Alle parallelen Lampen liegen an {V} V; P = U² / R, die Leistung ist also proportional zu 1/R, d. h. zur Nennleistung.", "P<sub>K</sub> = {V}² · {PK} / 220² = {=V*V*PK/48400:2} W, P<sub>L</sub> = {=V*V*PL/48400:2} W, P<sub>M</sub> = {=V*V*PM/48400:2} W."],
        },
      },
      { // 5: K seri, L ∥ M ∥ N (dört lamba)
        vars: { RK: { values: [1, 2, 3] }, RL: { values: [2, 3, 6] }, RM: { values: [3, 6] }, RN: { values: [2, 6, 12] }, V: { values: [12, 24] },
          Rp: "1 / (1 / RL + 1 / RM + 1 / RN)", I: "V / (RK + Rp)", Vp: "I * Rp" },
        where: ["!(RL == RM and RM == RN)"],
        items: { K: "I * I * RK", L: "Vp * Vp / RL", M: "Vp * Vp / RM", N: "Vp * Vp / RN" },
        symbol: "P",
        text: T(
          "Dirençleri R<sub>L</sub> = {RL} Ω, R<sub>M</sub> = {RM} Ω ve R<sub>N</sub> = {RN} Ω olan L, M, N lambaları birbirine paralel bağlanmış; bu grup R<sub>K</sub> = {RK} Ω'luk K lambasıyla seri olarak {V} V'luk üretece bağlanmıştır. Lambaların güçleri P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>, P<sub>N</sub> arasındaki ilişki nedir? (Lamba dirençleri sabit, üretecin iç direnci önemsiz)",
          "Lamps L, M and N (R<sub>L</sub> = {RL} Ω, R<sub>M</sub> = {RM} Ω, R<sub>N</sub> = {RN} Ω) are in parallel, and this group is in series with lamp K (R<sub>K</sub> = {RK} Ω) across a {V} V source. What is the relationship between the powers P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>, P<sub>N</sub>? (Constant lamp resistances, ideal source)",
          "Die Lampen L, M und N (R<sub>L</sub> = {RL} Ω, R<sub>M</sub> = {RM} Ω, R<sub>N</sub> = {RN} Ω) sind parallel geschaltet; diese Gruppe liegt mit der Lampe K (R<sub>K</sub> = {RK} Ω) in Reihe an {V} V. Welche Beziehung besteht zwischen den Leistungen P<sub>K</sub>, P<sub>L</sub>, P<sub>M</sub>, P<sub>N</sub>? (Konstante Widerstände, ideale Quelle)"),
        figure: (v, f) => {
          const s = f.svg(330, 238);
          const lamp = (x, y, n) => f.ampul(x, y, 12) + f.text(x, y - 22, n);
          s.add(f.line(30, 100, 68, 100), lamp(80, 100, "K"), f.line(92, 100, 150, 100), f.line(150, 40, 150, 160), f.line(280, 40, 280, 160));
          [[40, "L"], [100, "M"], [160, "N"]].forEach(([y, n]) => s.add(f.line(150, y, 203, y), lamp(215, y, n), f.line(227, y, 280, y), f.dot(150, y), f.dot(280, y)));
          s.add(f.line(30, 100, 30, 200), f.line(280, 160, 280, 200), f.battery(30, 200, 280, 200, f.$("V") + " V"));
          return s;
        },
        steps: {
          tr: ["Paralel grup: 1/R<sub>p</sub> = 1/{RL} + 1/{RM} + 1/{RN} ⇒ R<sub>p</sub> = {Rp:3} Ω.", "Ana akım: I = {V} / ({RK} + {Rp:3}) = {I:3} A; P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W.", "Grubun gerilimi: V<sub>p</sub> = I · R<sub>p</sub> = {Vp:3} V. Paralel lambalarda P = V<sub>p</sub>² / R: P<sub>L</sub> = {=Vp*Vp/RL:2} W, P<sub>M</sub> = {=Vp*Vp/RM:2} W, P<sub>N</sub> = {=Vp*Vp/RN:2} W.", "Paralel lambalar arasında direnci küçük olan daha parlaktır; K ise ana akımın tamamını taşır."],
          en: ["Parallel group: 1/R<sub>p</sub> = 1/{RL} + 1/{RM} + 1/{RN} ⇒ R<sub>p</sub> = {Rp:3} Ω.", "Main current: I = {V} / ({RK} + {Rp:3}) = {I:3} A; P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W.", "Group voltage: V<sub>p</sub> = I · R<sub>p</sub> = {Vp:3} V. For the parallel lamps P = V<sub>p</sub>² / R: P<sub>L</sub> = {=Vp*Vp/RL:2} W, P<sub>M</sub> = {=Vp*Vp/RM:2} W, P<sub>N</sub> = {=Vp*Vp/RN:2} W.", "Among parallel lamps the smaller resistance is brighter; K carries the whole main current."],
          de: ["Parallelgruppe: 1/R<sub>p</sub> = 1/{RL} + 1/{RM} + 1/{RN} ⇒ R<sub>p</sub> = {Rp:3} Ω.", "Gesamtstrom: I = {V} / ({RK} + {Rp:3}) = {I:3} A; P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W.", "Gruppenspannung: U<sub>p</sub> = I · R<sub>p</sub> = {Vp:3} V. Für die parallelen Lampen P = U<sub>p</sub>² / R: P<sub>L</sub> = {=Vp*Vp/RL:2} W, P<sub>M</sub> = {=Vp*Vp/RM:2} W, P<sub>N</sub> = {=Vp*Vp/RN:2} W.", "Unter parallelen Lampen leuchtet die mit kleinerem Widerstand heller; K führt den gesamten Strom."],
        },
      },
    ],
  });

  add({
    id: "fiz10-uretec-seri", topic: "elektrik", grade: 10, level: 2,
    vars: { n: { values: [2, 3, 4] }, e: { values: [1.5, 3, 6, 9] }, r: { values: [0.5, 1] }, R: { values: [2, 4, 5, 10] }, I: "n * e / (R + n * r)" },
    where: "abs(I * 100 - round(I * 100)) < 0.000001",
    answer: "I", unit: "A", decimals: 2,
    distractors: ["n * e / R", "e / (R + r)", "n * e / (R + r)", "e / R", "e / (R + n * r)", "n * e / (R + n * r) / 2"],
    text: T(
      "Her birinin emk'sı {e} V ve iç direnci {r} Ω olan {n} özdeş üreteç seri bağlanarak {R} Ω'luk bir dirence bağlanıyor. Devreden geçen akım kaç A'dir?",
      "{n} identical cells, each with emf {e} V and internal resistance {r} Ω, are connected in series to a {R} Ω resistor. What current flows, in amperes?",
      "{n} gleiche Zellen mit je {e} V Quellenspannung und {r} Ω Innenwiderstand sind in Reihe an einen Widerstand von {R} Ω angeschlossen. Welcher Strom in Ampere fließt?"),
    // Kurgular: emk ve iç direnç (I = ΣE / (R + Σr)); paralel pil, ölçümden iç direnç, ters bağlı pil, iki ölçüm.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["n * e / R", "e / (R + r)", "n * e / (R + r)", "e / R"],
      decimals: undefined,
    },
    scenarios: [
      {}, // 1: seri özdeş piller (ana şablon)
      { // 2: paralel özdeş piller
        vars: { n: { values: [2, 3, 4] }, e: { values: [1.5, 3, 6, 9] }, r: { values: [0.6, 1.2, 2.4] }, R: { values: [1, 2, 2.6, 3.2, 5.6] }, I: "e / (R + r / n)" },
        where: ["abs(I * 100 - round(I * 100)) < 0.000001"],
        answer: "I",
        decimals: 2,
        unit: "A",
        distractors: ["n * e / (R + r / n)", "e / (R + r)", "e / (R + n * r)", "e / R", "n * e / (R + n * r)"],
        text: T(
          "Her birinin emk'sı {e} V ve iç direnci {r} Ω olan {n} özdeş pil paralel bağlanarak {R} Ω'luk bir dirence bağlanıyor. Dirençten geçen akım kaç A'dir?",
          "{n} identical cells, each with emf {e} V and internal resistance {r} Ω, are connected in parallel to a {R} Ω resistor. What current flows through the resistor, in amperes?",
          "{n} gleiche Zellen mit je {e} V Quellenspannung und {r} Ω Innenwiderstand werden parallel geschaltet und an einen Widerstand von {R} Ω angeschlossen. Welcher Strom in Ampere fließt durch den Widerstand?"),
        figure: (v, f) => {
          const s = f.svg(320, 200);
          for (let i = 0; i < v.n; i++) { const y = 30 + i * 34; s.add(f.battery(60, y, 200, y, ""), f.dot(60, y), f.dot(200, y)); }
          const yb = 30 + (v.n - 1) * 34;
          s.add(f.line(60, 30, 60, yb), f.line(200, 30, 200, yb), f.line(60, yb, 60, 180), f.line(200, 30, 280, 30), f.line(280, 30, 280, 180), f.resistor(60, 180, 280, 180, f.$("R") + " Ω"));
          s.add(f.text(130, yb + 22, f.$("n") + " × (" + f.$("e") + " V, " + f.$("r") + " Ω)", { cls: "mut" }));
          return s;
        },
        steps: {
          tr: ["Özdeş piller paralel bağlanınca emk değişmez: E = {e} V.", "İç dirençler paralel olur: r<sub>eş</sub> = {r} / {n} = {=r/n:2} Ω.", "I = E / (R + r<sub>eş</sub>) = {e} / ({R} + {=r/n:2}) = {I:2} A."],
          en: ["Identical cells in parallel keep the same emf: E = {e} V.", "The internal resistances are in parallel: r<sub>eq</sub> = {r} / {n} = {=r/n:2} Ω.", "I = E / (R + r<sub>eq</sub>) = {e} / ({R} + {=r/n:2}) = {I:2} A."],
          de: ["Gleiche Zellen parallel behalten die Quellenspannung: E = {e} V.", "Die Innenwiderstände liegen parallel: r<sub>ges</sub> = {r} / {n} = {=r/n:2} Ω.", "I = E / (R + r<sub>ges</sub>) = {e} / ({R} + {=r/n:2}) = {I:2} A."],
        },
      },
      { // 3: voltmetre ölçümlerinden iç direnç
        vars: { E: { values: [4.5, 6, 9, 12] }, R: { values: [2, 4, 5, 8, 10] }, r: { values: [0.5, 1, 1.5, 2] }, V: "E * R / (R + r)" },
        where: ["V * 100 == round(V * 100)"],
        answer: "r",
        decimals: 2,
        unit: "Ω",
        distractors: ["(E - V) / R", "R * V / (E - V)", "E / R", "R * (E - V) / E", "E / V", "2 * r"],
        text: T(
          "Bir pilin uçlarına bağlanan ideal voltmetre, devrede başka eleman yokken {E} V gösteriyor. Pile {R} Ω'luk bir direnç bağlanınca voltmetre {V} V göstermeye başlıyor. Pilin iç direnci kaç Ω'dur?",
          "An ideal voltmeter across a battery reads {E} V when nothing else is connected. When a {R} Ω resistor is connected to the battery, the voltmeter reads {V} V. What is the internal resistance of the battery in ohms?",
          "Ein ideales Voltmeter an einer Batterie zeigt ohne weitere Last {E} V. Wird ein Widerstand von {R} Ω angeschlossen, zeigt es {V} V. Wie groß ist der Innenwiderstand der Batterie in Ohm?"),
        figure: (v, f) => {
          const s = f.svg(320, 215);
          s.add(f.battery(60, 140, 260, 140, "E, r"), f.line(60, 140, 60, 50), f.line(260, 140, 260, 50), f.resistor(60, 50, 260, 50, f.$("R") + " Ω"));
          s.add(f.dot(90, 140), f.dot(230, 140), f.line(90, 140, 90, 195), f.line(230, 140, 230, 195), f.line(90, 195, 148, 195), f.line(172, 195, 230, 195), f.voltmetre(160, 195));
          return s;
        },
        steps: {
          tr: ["Devre açıkken akım yoktur; voltmetre emk'yı gösterir: E = {E} V.", "Direnç bağlanınca akım: I = V / R = {V} / {R} = {=V/R:3} A.", "İç dirençte kaybolan gerilim: E − V = {E} − {V} = {=E-V:2} V.", "r = (E − V) / I = {=E-V:2} / {=V/R:3} = {r:2} Ω."],
          en: ["With an open circuit no current flows; the voltmeter shows the emf: E = {E} V.", "With the resistor connected the current is I = V / R = {V} / {R} = {=V/R:3} A.", "Voltage lost in the internal resistance: E − V = {E} − {V} = {=E-V:2} V.", "r = (E − V) / I = {=E-V:2} / {=V/R:3} = {r:2} Ω."],
          de: ["Im offenen Kreis fließt kein Strom; das Voltmeter zeigt die Quellenspannung: E = {E} V.", "Mit Widerstand fließt I = U / R = {V} / {R} = {=V/R:3} A.", "Am Innenwiderstand fallen E − U = {E} − {V} = {=E-V:2} V ab.", "r = (E − U) / I = {=E-V:2} / {=V/R:3} = {r:2} Ω."],
        },
      },
      { // 4: ters bağlı iki pil
        vars: { E1: { values: [9, 12, 15] }, E2: { values: [3, 4.5, 6] }, r1: { values: [0.5, 1] }, r2: { values: [0.5, 1] }, R: { values: [2, 3, 4, 5] }, I: "(E1 - E2) / (R + r1 + r2)" },
        where: ["I * 100 == round(I * 100)"],
        answer: "I",
        decimals: 2,
        unit: "A",
        distractors: ["(E1 + E2) / (R + r1 + r2)", "(E1 - E2) / R", "E1 / (R + r1)", "(E1 + E2) / R", "(E1 - E2) / (R + r1)", "E1 / (R + r1 + r2)", "E2 / (R + r1 + r2)", "I / 2"],
        text: T(
          "Emk'ları {E1} V ve {E2} V, iç dirençleri {r1} Ω ve {r2} Ω olan iki pil, şekildeki gibi birbirine ters yönde (aynı kutuplar karşılıklı) seri bağlanıp {R} Ω'luk dirence bağlanıyor. Devreden geçen akım kaç A'dir?",
          "Two cells with emfs {E1} V and {E2} V and internal resistances {r1} Ω and {r2} Ω are connected in series but opposing each other (like poles facing), as shown, to a {R} Ω resistor. What current flows in the circuit, in amperes?",
          "Zwei Zellen mit {E1} V und {E2} V Quellenspannung und {r1} Ω bzw. {r2} Ω Innenwiderstand werden wie abgebildet gegeneinander (gleiche Pole zueinander) in Reihe an einen Widerstand von {R} Ω geschaltet. Welcher Strom in Ampere fließt?"),
        figure: (v, f) => {
          const s = f.svg(330, 180);
          s.add(f.resistor(40, 40, 290, 40, f.$("R") + " Ω"), f.line(40, 40, 40, 130), f.line(290, 40, 290, 130));
          s.add(f.battery(40, 130, 160, 130, f.$("E1") + " V, " + f.$("r1") + " Ω"), f.battery(290, 130, 170, 130, f.$("E2") + " V, " + f.$("r2") + " Ω"), f.line(160, 130, 170, 130));
          return s;
        },
        steps: {
          tr: ["Ters bağlı pillerin emk'ları birbirine karşı koyar: E<sub>net</sub> = {E1} − {E2} = {=E1-E2} V (akım büyük emk'lı pilin yönünde akar).", "Tüm dirençler seridir: R<sub>top</sub> = {R} + {r1} + {r2} = {=R+r1+r2} Ω.", "I = {=E1-E2} / {=R+r1+r2} = {I:2} A."],
          en: ["Opposing cells work against each other: E<sub>net</sub> = {E1} − {E2} = {=E1-E2} V (current flows in the direction set by the larger emf).", "All resistances are in series: R<sub>tot</sub> = {R} + {r1} + {r2} = {=R+r1+r2} Ω.", "I = {=E1-E2} / {=R+r1+r2} = {I:2} A."],
          de: ["Gegeneinander geschaltete Zellen wirken entgegen: E<sub>netto</sub> = {E1} − {E2} = {=E1-E2} V (der Strom fließt in Richtung der größeren Quellenspannung).", "Alle Widerstände liegen in Reihe: R<sub>ges</sub> = {R} + {r1} + {r2} = {=R+r1+r2} Ω.", "I = {=E1-E2} / {=R+r1+r2} = {I:2} A."],
        },
      },
      { // 5: iki farklı yükle yapılan ölçümden emk
        vars: { E: { values: [3, 4.5, 6, 9, 12] }, r: { values: [0.5, 1, 2] }, R1: { values: [1, 2, 4] }, R2: { values: [5, 8, 10] }, I1: "E / (R1 + r)", I2: "E / (R2 + r)" },
        where: ["I1 * 1000 == round(I1 * 1000)", "I2 * 1000 == round(I2 * 1000)"],
        answer: "E",
        decimals: 1,
        unit: "V",
        distractors: ["I1 * R1", "I2 * R2", "I1 * R1 + I2 * R2", "(I1 + I2) * (R1 + R2) / 2", "I1 * R2", "I2 * R1", "2 * E"],
        text: T(
          "Bir pile önce {R1} Ω'luk direnç bağlandığında devreden {I1} A, sonra yalnız {R2} Ω'luk direnç bağlandığında {I2} A akım geçiyor. Pilin emk'sı kaç V'tur?",
          "When a {R1} Ω resistor is connected to a battery, {I1} A flows; when only a {R2} Ω resistor is connected instead, {I2} A flows. What is the emf of the battery in volts?",
          "Wird an eine Batterie ein Widerstand von {R1} Ω angeschlossen, fließen {I1} A; wird stattdessen nur ein Widerstand von {R2} Ω angeschlossen, fließen {I2} A. Wie groß ist die Quellenspannung der Batterie in Volt?"),
        figure: (v, f) => {
          const s = f.svg(340, 120);
          s.add(f.table(10, 10, [120, 100, 100], 32, [[f.t({ tr: "Dış direnç (Ω)", en: "External R (Ω)", de: "Außenwid. (Ω)" }), f.n(v.R1), f.n(v.R2)], [f.t({ tr: "Akım (A)", en: "Current (A)", de: "Strom (A)" }), f.n(v.I1), f.n(v.I2)]]));
          return s;
        },
        steps: {
          tr: ["Her iki durumda E = I · (R + r) yazılır: E = {I1} · ({R1} + r) ve E = {I2} · ({R2} + r).", "Eşitleyelim: {I1} · {R1} + {I1} · r = {I2} · {R2} + {I2} · r ⇒ r = ({I2} · {R2} − {I1} · {R1}) / ({I1} − {I2}) = {r} Ω.", "E = {I1} · ({R1} + {r}) = {=E:1} V. (Kontrol: {I2} · ({R2} + {r}) = {=E:1} V ✓)"],
          en: ["In both cases E = I · (R + r): E = {I1} · ({R1} + r) and E = {I2} · ({R2} + r).", "Set them equal: {I1} · {R1} + {I1} · r = {I2} · {R2} + {I2} · r ⇒ r = ({I2} · {R2} − {I1} · {R1}) / ({I1} − {I2}) = {r} Ω.", "E = {I1} · ({R1} + {r}) = {=E:1} V. (Check: {I2} · ({R2} + {r}) = {=E:1} V ✓)"],
          de: ["In beiden Fällen E = I · (R + r): E = {I1} · ({R1} + r) und E = {I2} · ({R2} + r).", "Gleichsetzen: {I1} · {R1} + {I1} · r = {I2} · {R2} + {I2} · r ⇒ r = ({I2} · {R2} − {I1} · {R1}) / ({I1} − {I2}) = {r} Ω.", "E = {I1} · ({R1} + {r}) = {=E:1} V. (Probe: {I2} · ({R2} + {r}) = {=E:1} V ✓)"],
        },
      },
    ],
  });

  // Manometre şekli: sol kol gaz haznesine bağlı; mod: "acik" (açık uçlu), "kapali" (kapalı uç vakum), "egik" (sağ kol eğik)
  function manoSekli(f, o) {
    const s = f.svg(o.mod === "egik" ? 400 : 340, 252), x1 = 170, x2 = 250, yb = 180, px = o.px, h = o.h, cls = o.cls || "liq3-stroke", up = o.up;
    s.add(f.rect(30, 44, 84, 76, "obj"), f.text(72, 70, o.gaz, { size: 11, halo: true }), f.text(72, 94, "P = ?", { cls: "b", halo: true }), f.line(114, 56, x1, 56, "ln"));
    if (o.mod === "egik") {
      const r = Math.PI / 6, hr = 70, hl = up ? hr - h * 0.5 * px : hr + h * 0.5 * px, xs = x2 - 40, Lr = hr / Math.sin(r), xe = xs + Lr * Math.cos(r);
      s.add(f.path("M" + x1 + "," + (yb - hl) + " L" + x1 + "," + yb + " L" + xs + "," + yb + " L" + xe + "," + (yb - hr), cls), f.line(x1 - 13, 56, x1 + 13, 56, "ln"), f.polyline([[x1 - 13, 56], [x1 - 13, yb + 11.3], [xs + 6.5, yb + 11.3], [xe + 6.5, yb - hr + 11.3]], "ln"), f.polyline([[x1 + 13, 56], [x1 + 13, yb - 11.3], [xs - 6.5, yb - 11.3], [xe - 6.5, yb - hr - 11.3]], "ln"),
        f.dashed(x1 + 14, yb - hl, xe + 30, yb - hl), f.dashed(x1 + 14, yb - hr, xe + 30, yb - hr), f.dimV(xe + 24, yb - Math.max(hl, hr), yb - Math.min(hl, hr), "h = ?", false),
        f.text(xs + 40, yb + 24, f.t({ tr: "eğik kol:", en: "inclined arm:", de: "geneigter Schenkel:" }), { size: 11, cls: "mut", halo: true }),
        f.text(xs + 40, yb + 40, f.t({ tr: "tüp boyunca ", en: "along the tube ", de: "entlang des Rohrs " }) + o.L + " cm, 30°", { size: 11, cls: "mut", halo: true }));
      return s;
    }
    const yLA = up ? 130 + h * px / 2 : 130 - h * px / 2, yRA = up ? yLA - h * px : yLA + h * px;
    s.add(f.uTube({ x1, x2, yb, yLA, yRA, A: cls }), f.line(x1 - 13, 40, x1 + 13, 40, "ln"), f.dashed(x1 + 14, yLA, x2 + 40, yLA), f.dashed(x2 - 14, yRA, x2 + 40, yRA), f.dimV(x2 + 36, Math.min(yLA, yRA), Math.max(yLA, yRA), o.hEt, false));
    if (o.mod === "kapali") s.add(f.line(x2 - 13, 40, x2 + 13, 40, "ln"), f.text(x2, 26, f.t({ tr: "vakum", en: "vacuum", de: "Vakuum" }), { size: 11, cls: "mut", halo: true }));
    else s.add(f.arrow(x2, 8, x2, 36, "acc", 7), f.text(x2 + 8, 12, "P₀ = " + o.P0Et, { a: "start", size: 11, halo: true }));
    if (o.alt) s.add(f.text(70, 150, o.alt, { size: 11, cls: "mut", halo: true }));
    s.add(f.text(x1 + 40, yb + 26, o.sivi, { size: 11, cls: "mut", halo: true }));
    return s;
  }

  add({
    id: "fiz10-manometre", topic: "basinc", grade: 10, level: 2,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { P0: { values: [70, 72, 74, 76] }, h: { values: [5, 10, 12, 15, 20, 24] }, up: { values: [0, 1] } },
    answer: "P0 + if(up, h, -h)", unit: "cmHg",
    distractors: ["P0 + if(up, -h, h)", "P0", "h", "P0 + 2 * h"],
    text: T(
      "Bir gaz deposuna bağlı, içinde cıva bulunan açık uçlu U borusunda, açık koldaki cıva seviyesi depoya bağlı koldakinden {h} cm {if:up|yukarıdadır|aşağıdadır}. Açık hava basıncı {P0} cmHg olduğuna göre depodaki gazın basıncı kaç cmHg'dir?",
      "A mercury U-tube is connected to a gas tank and is open at the other end. The mercury in the open arm is {h} cm {if:up|higher|lower} than in the arm connected to the tank. Atmospheric pressure is {P0} cmHg. What is the gas pressure in cmHg?",
      "Ein offenes U-Rohr mit Quecksilber ist an einen Gasbehälter angeschlossen. Im offenen Schenkel steht das Quecksilber {h} cm {if:up|höher|tiefer} als im Schenkel am Behälter. Der Luftdruck beträgt {P0} cmHg. Wie groß ist der Gasdruck in cmHg?"),
    figure: (v, f) => manoSekli(f, { mod: "acik", px: 3.2, h: v.h, up: v.up, gaz: f.t({ tr: "gaz deposu", en: "gas tank", de: "Gastank" }), hEt: f.n(v.h) + " cm", P0Et: v.P0 + " cmHg", sivi: f.t({ tr: "cıva", en: "mercury", de: "Quecksilber" }) }),
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      figure: undefined,
    },
    scenarios: [
      {}, // 1: gaz deposu
      { // 2: su manometresi; basınç kPa
        vars: { P0: { values: [96, 98, 100, 101] }, h: { values: [20, 30, 40, 50, 60] }, up: { values: [0, 1] } },
        answer: "P0 + if(up, h, -h) / 10", unit: "kPa", decimals: 1,
        distractors: ["P0 + if(up, -h, h) / 10", "P0", "P0 + if(up, h, -h)", "P0 + if(up, h, -h) / 100"],
        figure: (v, f) => manoSekli(f, { mod: "acik", px: 1.6, h: v.h, up: v.up, cls: "liq-stroke", gaz: f.t({ tr: "kamp tüpü", en: "gas cylinder", de: "Gasflasche" }), hEt: f.n(v.h) + " cm", P0Et: v.P0 + " kPa", sivi: f.t({ tr: "su", en: "water", de: "Wasser" }) }),
        text: T(
          "Bir kamp tüpüne bağlı, içinde su bulunan açık uçlu U borusunda, açık koldaki su seviyesi tüpe bağlı koldakinden {h} cm {if:up|yukarıdadır|aşağıdadır}. Açık hava basıncı {P0} kPa olduğuna göre tüpteki gazın basıncı kaç kPa'dır? (d<sub>su</sub> = 1 g/cm³, g = 10 m/s²)",
          "A water U-tube open at one end is connected to a camping gas cylinder. The water in the open arm is {h} cm {if:up|higher|lower} than in the arm connected to the cylinder. Atmospheric pressure is {P0} kPa. What is the gas pressure in kPa? (ρ<sub>water</sub> = 1 g/cm³, g = 10 m/s²)",
          "Ein offenes U-Rohr mit Wasser ist an eine Campinggasflasche angeschlossen. Im offenen Schenkel steht das Wasser {h} cm {if:up|höher|tiefer} als im Schenkel an der Flasche. Der Luftdruck beträgt {P0} kPa. Wie groß ist der Gasdruck in kPa? (ρ<sub>Wasser</sub> = 1 g/cm³, g = 10 m/s²)"),
        steps: T(
          ["Aynı yatay düzlemdeki sıvı basınçları eşittir. Sıvı sütununun basıncı ΔP = d g h = 1000 · 10 · {=h/100} = {=h*100} Pa = {=h/10:1} kPa.", "Açık kolda sıvı {if:up|daha yukarıda|daha aşağıda} olduğundan gaz basıncı açık hava basıncından {=h/10:1} kPa {if:up|fazladır|azdır}.", "P<sub>gaz</sub> = {P0} {if:up|+|−} {=h/10:1} = {=P0+if(up,h,-h)/10:1} kPa. (Sıvı su olduğundan 1 cm su ≈ 0,1 kPa; cmHg ile karıştırılmamalı.)"],
          ["Liquid pressures at the same level are equal. The pressure of the liquid column is Δp = ρ g h = 1000 · 10 · {=h/100} = {=h*100} Pa = {=h/10:1} kPa.", "The liquid in the open arm is {if:up|higher|lower}, so the gas pressure is {=h/10:1} kPa {if:up|above|below} atmospheric pressure.", "p<sub>gas</sub> = {P0} {if:up|+|−} {=h/10:1} = {=P0+if(up,h,-h)/10:1} kPa. (With water, 1 cm ≈ 0.1 kPa; do not mix this up with cmHg.)"],
          ["Flüssigkeitsdrücke auf gleicher Höhe sind gleich. Der Druck der Flüssigkeitssäule ist Δp = ρ g h = 1000 · 10 · {=h/100} = {=h*100} Pa = {=h/10:1} kPa.", "Die Flüssigkeit im offenen Schenkel steht {if:up|höher|tiefer}, also ist der Gasdruck um {=h/10:1} kPa {if:up|größer|kleiner} als der Luftdruck.", "p<sub>Gas</sub> = {P0} {if:up|+|−} {=h/10:1} = {=P0+if(up,h,-h)/10:1} kPa. (Bei Wasser entspricht 1 cm etwa 0,1 kPa; nicht mit cmHg verwechseln.)"]),
      },
      { // 3: kapalı uçlu (vakumlu) manometre
        vars: { P0: { values: [70, 72, 74, 76] }, h: { values: [30, 40, 50, 60, 70] }, up: { values: [0, 1] } },
        where: [],
        answer: "h", unit: "cmHg", decimals: 0,
        distractors: ["P0 + h", "P0 - h", "P0", "h / 2"],
        figure: (v, f) => manoSekli(f, { mod: "kapali", px: 1.2, h: v.h, up: 1, gaz: f.t({ tr: "kap", en: "vessel", de: "Gefäß" }), hEt: f.n(v.h) + " cm", sivi: f.t({ tr: "cıva", en: "mercury", de: "Quecksilber" }) }),
        text: T(
          "Bir laboratuvardaki kapalı bir cam kaba bağlı, içinde cıva bulunan U borusunun diğer kolu kapalı ve üstünde vakum vardır. Kapalı koldaki cıva seviyesi kaba bağlı koldakinden {h} cm yukarıdadır. (Açık hava basıncı {P0} cmHg'dir.) Kaptaki gazın basıncı kaç cmHg'dir?",
          "In a lab, a mercury U-tube is connected to a closed glass vessel; its other arm is closed at the top with a vacuum above the mercury. The mercury in the closed arm is {h} cm higher than in the arm connected to the vessel. (Atmospheric pressure is {P0} cmHg.) What is the gas pressure in the vessel in cmHg?",
          "In einem Labor ist ein U-Rohr mit Quecksilber an ein geschlossenes Glasgefäß angeschlossen; sein anderer Schenkel ist oben geschlossen, über dem Quecksilber ist Vakuum. Im geschlossenen Schenkel steht das Quecksilber {h} cm höher als im Schenkel am Gefäß. (Der Luftdruck beträgt {P0} cmHg.) Wie groß ist der Gasdruck im Gefäß in cmHg?"),
        steps: T(
          ["Kapalı kolun üstü vakum olduğundan o yüzeye basınç etki etmez; açık hava basıncı hesaba girmez.", "Aynı yatay düzlemde (sol kol seviyesinde) basınçlar eşittir: P<sub>gaz</sub> = vakumun üstündeki cıva sütununun basıncı.", "P<sub>gaz</sub> = {h} cmHg. ({P0} cmHg değeri bu düzenekte kullanılmaz.)"],
          ["The top of the closed arm is a vacuum, so no pressure acts on that surface; atmospheric pressure plays no part.", "At the same level (that of the left arm) the pressures are equal: p<sub>gas</sub> = the pressure of the mercury column below the vacuum.", "p<sub>gas</sub> = {h} cmHg. (The {P0} cmHg value is not used in this set-up.)"],
          ["Oben im geschlossenen Schenkel ist Vakuum, auf diese Oberfläche wirkt kein Druck; der Luftdruck spielt keine Rolle.", "Auf gleicher Höhe (Höhe des linken Schenkels) sind die Drücke gleich: p<sub>Gas</sub> = Druck der Quecksilbersäule unter dem Vakuum.", "p<sub>Gas</sub> = {h} cmHg. (Der Wert {P0} cmHg wird in diesem Aufbau nicht benutzt.)"]),
      },
      { // 4: eğik kollu manometre
        vars: { P0: { values: [70, 72, 74, 76] }, L: { values: [10, 20, 30, 40, 50] }, up: { values: [0, 1] } },
        where: [],
        answer: "P0 + if(up, L / 2, -L / 2)", unit: "cmHg", decimals: 1,
        distractors: ["P0 + if(up, L, -L)", "P0 + if(up, -L / 2, L / 2)", "P0", "P0 + if(up, L * 0.866, -L * 0.866)"],
        figure: (v, f) => manoSekli(f, { mod: "egik", px: 1.6, h: v.L / 2, L: v.L, up: v.up, gaz: f.t({ tr: "hazne", en: "tank", de: "Kessel" }) }),
        text: T(
          "Bir atölyedeki küçük bir kompresörün haznesine bağlı manometrenin açık kolu yatayla 30° açı yapacak biçimde eğiktir ve içinde cıva vardır. Eğik koldaki cıva yüzeyi, hazneye bağlı (düşey) koldaki yüzeyden tüp boyunca ölçüldüğünde {L} cm {if:up|yukarıdadır|aşağıdadır}. Açık hava basıncı {P0} cmHg olduğuna göre hazne içindeki havanın basıncı kaç cmHg'dir? (sin 30° = 0,5)",
          "In a workshop, the open arm of a manometer connected to the tank of a small compressor is inclined at 30° to the horizontal and contains mercury. Measured along the tube, the mercury surface in the inclined arm is {L} cm {if:up|higher|lower} than the surface in the vertical arm connected to the tank. Atmospheric pressure is {P0} cmHg. What is the air pressure in the tank in cmHg? (sin 30° = 0.5)",
          "In einer Werkstatt ist der offene Schenkel eines an den Kessel eines kleinen Kompressors angeschlossenen Manometers um 30° gegen die Waagerechte geneigt und enthält Quecksilber. Entlang des Rohrs gemessen liegt die Quecksilberoberfläche im geneigten Schenkel {L} cm {if:up|höher|tiefer} als die im senkrechten Schenkel am Kessel. Der Luftdruck beträgt {P0} cmHg. Wie groß ist der Luftdruck im Kessel in cmHg? (sin 30° = 0,5)"),
        steps: T(
          ["Basınç farkını yalnız <b>düşey</b> yükseklik farkı belirler. Eğik kolda tüp boyunca {L} cm, düşeyde h = {L} · sin 30° = {=L/2:1} cm eder.", "Açık koldaki cıva {if:up|yukarıda|aşağıda} olduğundan P<sub>gaz</sub> = P<sub>0</sub> {if:up|+|−} h.", "P<sub>gaz</sub> = {P0} {if:up|+|−} {=L/2:1} = {=P0+if(up,L/2,-L/2):1} cmHg."],
          ["Only the <b>vertical</b> height difference determines the pressure difference. Along the inclined tube it is {L} cm, vertically h = {L} · sin 30° = {=L/2:1} cm.", "The mercury in the open arm is {if:up|higher|lower}, so p<sub>gas</sub> = p<sub>0</sub> {if:up|+|−} h.", "p<sub>gas</sub> = {P0} {if:up|+|−} {=L/2:1} = {=P0+if(up,L/2,-L/2):1} cmHg."],
          ["Nur der <b>senkrechte</b> Höhenunterschied bestimmt den Druckunterschied. Entlang des geneigten Rohrs sind es {L} cm, senkrecht h = {L} · sin 30° = {=L/2:1} cm.", "Das Quecksilber im offenen Schenkel steht {if:up|höher|tiefer}, also p<sub>Gas</sub> = p<sub>0</sub> {if:up|+|−} h.", "p<sub>Gas</sub> = {P0} {if:up|+|−} {=L/2:1} = {=P0+if(up,L/2,-L/2):1} cmHg."]),
      },
      { // 5: dağ evinde manometre; yerel açık hava basıncı yükseklikle azalır
        vars: { z: { values: [500, 800, 1000, 1500] }, h: { values: [5, 10, 12, 15, 20, 24] }, up: { values: [0, 1] }, P0: "76 - z / 100" },
        where: [],
        answer: "P0 + if(up, h, -h)", unit: "cmHg", decimals: 0,
        distractors: ["76 + if(up, h, -h)", "P0 + if(up, -h, h)", "P0", "76 - z / 1000 + if(up, h, -h)"],
        figure: (v, f) => manoSekli(f, { mod: "acik", px: 3.2, h: v.h, up: v.up, gaz: f.t({ tr: "gaz kabı", en: "gas vessel", de: "Gasbehälter" }), hEt: f.n(v.h) + " cm", P0Et: "?", alt: f.t({ tr: "yükseklik ", en: "altitude ", de: "Höhe " }) + v.z + " m", sivi: f.t({ tr: "cıva", en: "mercury", de: "Quecksilber" }) }),
        text: T(
          "Deniz seviyesinde açık hava basıncı 76 cmHg'dir ve yükseldikçe her 100 m'de 1 cmHg azalır. Deniz seviyesinden {z} m yüksekteki bir dağ evinde, bir gaz kabına bağlı açık uçlu cıvalı U borusunda, açık koldaki cıva seviyesi kaba bağlı koldakinden {h} cm {if:up|yukarıdadır|aşağıdadır}. Kaptaki gazın basıncı kaç cmHg'dir?",
          "Atmospheric pressure at sea level is 76 cmHg and falls by 1 cmHg for every 100 m of height. In a mountain hut {z} m above sea level, in an open mercury U-tube connected to a gas vessel, the mercury in the open arm is {h} cm {if:up|higher|lower} than in the arm connected to the vessel. What is the gas pressure in the vessel in cmHg?",
          "Auf Meereshöhe beträgt der Luftdruck 76 cmHg und sinkt pro 100 m Höhe um 1 cmHg. In einer Berghütte {z} m über dem Meer steht in einem offenen Quecksilber-U-Rohr, das an einen Gasbehälter angeschlossen ist, das Quecksilber im offenen Schenkel {h} cm {if:up|höher|tiefer} als im Schenkel am Behälter. Wie groß ist der Gasdruck im Behälter in cmHg?"),
        steps: T(
          ["Dağ evinde açık hava basıncı: P<sub>0</sub> = 76 − {z} / 100 = {P0} cmHg.", "Açık koldaki cıva {if:up|yukarıda|aşağıda} olduğundan P<sub>gaz</sub> = P<sub>0</sub> {if:up|+|−} h.", "P<sub>gaz</sub> = {P0} {if:up|+|−} {h} = {=P0+if(up,h,-h):0} cmHg. (76 cmHg'yi doğrudan kullanmak yanlıştır.)"],
          ["Atmospheric pressure in the hut: p<sub>0</sub> = 76 − {z} / 100 = {P0} cmHg.", "The mercury in the open arm is {if:up|higher|lower}, so p<sub>gas</sub> = p<sub>0</sub> {if:up|+|−} h.", "p<sub>gas</sub> = {P0} {if:up|+|−} {h} = {=P0+if(up,h,-h):0} cmHg. (Using 76 cmHg directly would be wrong.)"],
          ["Luftdruck in der Hütte: p<sub>0</sub> = 76 − {z} / 100 = {P0} cmHg.", "Das Quecksilber im offenen Schenkel steht {if:up|höher|tiefer}, also p<sub>Gas</sub> = p<sub>0</sub> {if:up|+|−} h.", "p<sub>Gas</sub> = {P0} {if:up|+|−} {h} = {=P0+if(up,h,-h):0} cmHg. (76 cmHg direkt zu verwenden wäre falsch.)"]),
      },
    ],
  });

  // İki düz aynanın üstten görünüşü: ayna açısı a (derece, ya da null = bilinmiyor), nesneler (yarıçap listesi), glif: tri|bead|kisi, çerçeve: tup|vitrin
  function aynaAciSekli(f, v, o) {
    const s = f.svg(340, 255), Ox = 170, Oy = 136, R = 100, d2r = Math.PI / 180, a = o.a || 40;
    const th1 = 90 - a / 2, pt = (r, th) => [Ox + r * Math.cos(th * d2r), Oy - r * Math.sin(th * d2r)];
    const m = Math.round(360 / a), odd = m % 2 === 1;
    const glif = (r, th, ghost) => {
      const [x, y] = pt(r, th), c = Math.cos(th * d2r), sn = -Math.sin(th * d2r);
      const P = [[x + 10 * c, y + 10 * sn], [x - 7 * c - 7 * sn, y - 7 * sn + 7 * c], [x - 7 * c + 7 * sn, y - 7 * sn - 7 * c]];
      if (o.glif === "tri") return f.poly(P, ghost ? "ghost" : "obj");
      if (o.glif === "bead") return f.circle(x, y, 7, ghost ? "ghost" : "liq") + (ghost ? "" : f.circle(x, y, 7, "obj"));
      return f.circle(x, y, 5.5, ghost ? "ghost" : "obj") + f.line(x - 11 * sn, y + 11 * c, x + 11 * sn, y - 11 * c, ghost ? "dash" : "ln");
    };
    const objs = o.r.map((r, j) => ({ r, ph: odd ? a / 2 : a * [0.3, 0.64, 0.38, 0.72, 0.33][j] }));
    const orbit = (ph) => {
      const seen = [th1 + ph], q = [th1 + ph];
      const norm = (t) => ((t % 360) + 360) % 360;
      while (q.length) {
        const t = q.pop();
        for (const n of [norm(2 * th1 - t), norm(2 * (th1 + a) - t)]) if (!seen.some((u) => Math.abs(norm(u - n)) < 0.01 || Math.abs(norm(u - n) - 360) < 0.01)) { seen.push(n); q.push(n); }
      }
      return seen;
    };
    if (o.cerceve === "tup") s.add(f.circle(Ox, Oy, R + 4, "thin"));
    if (o.cerceve === "vitrin") s.add(f.rect(Ox - R - 16, Oy - R + 10, 2 * R + 32, R, "thin"), f.text(Ox + R + 12, Oy + 2, f.t({ tr: "vitrin camı", en: "shop window", de: "Schaufenster" }), { a: "end", size: 11, cls: "mut", halo: true }));
    for (const t of [th1, th1 + a]) s.add(f.line(Ox, Oy, ...pt(R, t), "mirror"));
    if (o.a2) s.add(f.dashed(Ox, Oy, ...pt(R, th1 + o.a2)));
    for (const ob of objs) { const list = orbit(ob.ph); list.forEach((t, i) => { if (i > 0) s.add(glif(ob.r, t, true)); }); }
    for (const ob of objs) s.add(glif(ob.r, th1 + ob.ph, false));
    const [ax, ay] = pt(112, th1 + a / 2);
    s.add(f.text(ax, Math.max(ay, 12), o.etiket, { cls: "b", halo: true }));
    s.add(f.text(170, 249, f.t({ tr: "dolu: gerçek, kesikli: görüntü", en: "solid: real, dashed: image", de: "voll: echt, gestrichelt: Bild" }), { size: 11, cls: "mut", halo: true }));
    return s;
  }

  add({
    id: "fiz10-ayna-sayisi", topic: "optik", grade: 10, level: 1,
    vars: { a: { values: [30, 36, 40, 45, 60, 72, 90, 120] } },
    answer: "360 / a - 1", unit: "",
    distractors: ["360 / a", "360 / a + 1", "180 / a", "360 / a - 2", "720 / a - 1", "360 / a + 2"],
    text: T(
      "Aralarındaki açı {a}° olan iki düz aynanın arasına bir cisim konuyor. Aynalarda cismin kaç görüntüsü oluşur?",
      "An object is placed between two plane mirrors at {a}° to each other. How many images of the object are formed?",
      "Zwischen zwei ebene Spiegel, die einen Winkel von {a}° bilden, wird ein Gegenstand gestellt. Wie viele Bilder entstehen?"),
    figure: (v, f) => aynaAciSekli(f, v, { a: v.a, r: [62], glif: "tri", etiket: v.a + "°" }),
    // Kurgular: açılı aynalar; kaleydoskop tasarımı, kuaför aynası, vitrin mankenleri, dans stüdyosu.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["360 / a", "360 / a + 1", "180 / a", "360 / a - 2"],
      figure: undefined,
    },
    scenarios: [
      {}, // 1: iki ayna arasında cisim (ana şablon)
      { // 2: kaleydoskop; istenen görüntü sayısından aynalar arası açı
        figure: (v, f) => aynaAciSekli(f, v, { a: v.a, r: [60], glif: "bead", cerceve: "tup", etiket: "α = ?" }),
        vars: { n: { values: [2, 3, 4, 5, 7, 8, 9, 11] }, a: "360 / (n + 1)" },
        where: [],
        answer: "a", decimals: 0, unit: "°",
        distractors: ["360 / n", "360 / (n - 1)", "180 / (n + 1)", "180 / n", "360 / (n + 2)"],
        text: T(
          "Bir öğrenci oyuncak kaleydoskop yapıyor. Borunun içine iki düz ayna şerit yerleştirecek ve aynaların arasına konan renkli bir boncuğun tam {n} görüntüsünün oluşmasını istiyor. Aynalar arasındaki açı kaç derece olmalıdır?",
          "A student is building a toy kaleidoscope. Two plane mirror strips will be placed inside the tube, and the student wants a coloured bead placed between them to form exactly {n} images. What must the angle between the mirrors be, in degrees?",
          "Eine Schülerin baut ein Spielzeug-Kaleidoskop. In das Rohr kommen zwei ebene Spiegelstreifen, und eine bunte Perle zwischen ihnen soll genau {n} Bilder erzeugen. Welchen Winkel in Grad müssen die Spiegel einschließen?"),
        steps: T(
          ["Aralarında α açısı bulunan iki düz aynada görüntü sayısı n = 360° / α − 1 bağıntısıyla bulunur.", "{n} = 360 / α − 1 ⇒ 360 / α = {=n+1}.", "α = 360 / {=n+1} = {a}°."],
          ["For two plane mirrors at angle α the number of images is n = 360° / α − 1.", "{n} = 360 / α − 1 ⇒ 360 / α = {=n+1}.", "α = 360 / {=n+1} = {a}°."],
          ["Für zwei ebene Spiegel mit dem Winkel α gilt für die Bildanzahl n = 360° / α − 1.", "{n} = 360 / α − 1 ⇒ 360 / α = {=n+1}.", "α = 360 / {=n+1} = {a}°."]),
      },
      { // 3: kuaför; açı küçültülünce görüntü artışı
        figure: (v, f) => aynaAciSekli(f, v, { a: v.a1, a2: v.a2, r: [60], glif: "kisi", etiket: v.a1 + "° → " + v.a2 + "°" }),
        vars: { i: { values: [1, 2, 3, 4, 5, 6] }, a1: "pick(i, 120, 90, 90, 72, 60, 120)", a2: "pick(i, 60, 45, 30, 40, 36, 40)", N: "(360 / a2 - 1) - (360 / a1 - 1)" },
        where: [],
        answer: "N", decimals: 0, unit: "",
        distractors: ["360 / a2 - 1", "360 / a2", "a1 / a2", "(360 / a2) - (360 / a1) + 1", "a1 / a2 - 1 + 360 / a1"],
        text: T(
          "Bir kuaför salonunda müşterinin arkasına, aralarındaki açı ayarlanabilen iki düz ayna konmuştur. Aynalar arasındaki açı {a1}° iken {a2}°'ye indiriliyor. Müşterinin aynalardaki görüntü sayısı kaç artar?",
          "In a hair salon two plane mirrors with an adjustable angle stand behind the customer. The angle between them is reduced from {a1}° to {a2}°. By how many does the number of the customer's images increase?",
          "In einem Friseursalon stehen hinter der Kundin zwei ebene Spiegel mit verstellbarem Winkel. Der Winkel wird von {a1}° auf {a2}° verkleinert. Um wie viele nimmt die Zahl der Bilder der Kundin zu?"),
        steps: T(
          ["Görüntü sayısı n = 360 / α − 1.", "Başta: 360 / {a1} − 1 = {=360/a1-1}. Sonra: 360 / {a2} − 1 = {=360/a2-1}.", "Artış: {=360/a2-1} − {=360/a1-1} = {N}."],
          ["Number of images n = 360 / α − 1.", "Before: 360 / {a1} − 1 = {=360/a1-1}. After: 360 / {a2} − 1 = {=360/a2-1}.", "Increase: {=360/a2-1} − {=360/a1-1} = {N}."],
          ["Bildanzahl n = 360 / α − 1.", "Vorher: 360 / {a1} − 1 = {=360/a1-1}. Nachher: 360 / {a2} − 1 = {=360/a2-1}.", "Zunahme: {=360/a2-1} − {=360/a1-1} = {N}."]),
      },
      { // 4: vitrin; birden çok manken, görünen toplam manken sayısı
        figure: (v, f) => aynaAciSekli(f, v, { a: v.a, r: [38, 56, 74, 90].slice(0, v.k), glif: "kisi", cerceve: "vitrin", etiket: v.a + "°" }),
        vars: { k: { values: [2, 3, 4] }, a: { values: [45, 60, 72, 90, 120] }, N: "k * 360 / a" },
        where: [],
        answer: "N", decimals: 0, unit: "",
        distractors: ["k * (360 / a - 1)", "360 / a", "360 / a - 1 + k", "k * (360 / a + 1)", "360 / a + k"],
        text: T(
          "Bir mağaza vitrininde aralarındaki açı {a}° olan iki düz ayna duruyor. Aynaların arasına {k} manken yerleştiriliyor. Vitrine bakan biri, mankenlerin kendileri de dahil, toplam kaç manken görür? (Her mankenin bütün görüntüleri görülebilmektedir.)",
          "A shop window has two plane mirrors at {a}° to each other. {k} mannequins are placed between them. How many mannequins in total, the real ones included, does someone looking into the window see? (All images of every mannequin are visible.)",
          "In einem Schaufenster stehen zwei ebene Spiegel unter {a}° zueinander. Zwischen sie werden {k} Schaufensterpuppen gestellt. Wie viele Puppen sieht ein Betrachter insgesamt, die echten mitgezählt? (Alle Bilder jeder Puppe sind sichtbar.)"),
        steps: T(
          ["Bir mankenin görüntü sayısı: 360 / {a} − 1 = {=360/a-1}.", "Her manken kendisiyle birlikte 360 / {a} = {=360/a} kez görünür.", "{k} manken için toplam: {k} · {=360/a} = {N}."],
          ["Images of one mannequin: 360 / {a} − 1 = {=360/a-1}.", "Together with itself each mannequin appears 360 / {a} = {=360/a} times.", "For {k} mannequins: {k} · {=360/a} = {N}."],
          ["Bilder einer Puppe: 360 / {a} − 1 = {=360/a-1}.", "Mit sich selbst erscheint jede Puppe 360 / {a} = {=360/a}-mal.", "Für {k} Puppen: {k} · {=360/a} = {N}."]),
      },
      { // 5: dans stüdyosu; görünen kişi sayısından açı
        figure: (v, f) => aynaAciSekli(f, v, { a: v.a, r: [36, 52, 68, 82, 92].slice(0, v.k), glif: "kisi", etiket: "α = ?" }),
        vars: { k: { values: [2, 3, 4, 5] }, m: { values: [3, 4, 5, 6, 8] }, N: "k * m", a: "360 / m" },
        where: [],
        answer: "a", decimals: 0, unit: "°",
        distractors: ["360 / (m - 1)", "360 / (m + 1)", "360 / N", "a / 2", "360 / (N - 1)", "180 / m"],
        text: T(
          "Bir dans stüdyosunun köşesinde birbirine açılı duran iki düz aynanın önünde {k} dansçı prova yapıyor. Dansçılar, kendileri de dahil, aynalarda toplam {N} dansçı görüyor. Aynalar arasındaki açı kaç derecedir? (Her dansçının bütün görüntüleri görülebilmektedir.)",
          "In the corner of a dance studio {k} dancers rehearse in front of two plane mirrors at an angle to each other. Counting themselves, they see {N} dancers in total. What is the angle between the mirrors, in degrees? (All images of every dancer are visible.)",
          "In der Ecke eines Tanzstudios proben {k} Tänzer vor zwei ebenen Spiegeln, die einen Winkel bilden. Sich selbst mitgezählt sehen sie insgesamt {N} Tänzer. Wie groß ist der Winkel zwischen den Spiegeln, in Grad? (Alle Bilder jedes Tänzers sind sichtbar.)"),
        steps: T(
          ["Her dansçı kendisiyle birlikte 360 / α kez görünür (görüntü sayısı 360 / α − 1, artı kendisi).", "Bir dansçıya düşen: {N} / {k} = {m}. O hâlde 360 / α = {m}.", "α = 360 / {m} = {a}°."],
          ["Each dancer appears 360 / α times including itself (360 / α − 1 images plus the dancer).", "Per dancer: {N} / {k} = {m}, so 360 / α = {m}.", "α = 360 / {m} = {a}°."],
          ["Jeder Tänzer erscheint mit sich selbst 360 / α-mal (360 / α − 1 Bilder plus er selbst).", "Pro Tänzer: {N} / {k} = {m}, also 360 / α = {m}.", "α = 360 / {m} = {a}°."]),
      },
    ],
  });

  add({
    id: "fiz10-cukur-ayna", topic: "optik", grade: 10, level: 2,
    vars: { s: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, f: "pick(s, 20, 20, 20, 10, 10, 10, 12, 12)", u: "pick(s, 30, 60, 40, 15, 30, 12, 36, 24)", v: "pick(s, 60, 30, 40, 30, 15, 60, 18, 24)" },
    answer: "v", unit: "cm", decimals: 0,
    distractors: ["u", "f", "u - f", "u + f", "2 * v", "v / 2", "v + f", "u * f / (u + f)", "v + f / 2"],
    text: T(
      "Odak uzaklığı {f} cm olan bir çukur aynanın önüne, asal eksen üzerinde aynadan {u} cm uzağa bir cisim konuyor. Cismin görüntüsü aynadan kaç cm uzakta oluşur?",
      "An object is placed on the principal axis {u} cm in front of a concave mirror with a focal length of {f} cm. How far from the mirror is the image formed, in cm?",
      "Ein Gegenstand steht auf der optischen Achse {u} cm vor einem Hohlspiegel mit der Brennweite {f} cm. In welchem Abstand vom Spiegel entsteht das Bild, in cm?"),
    figure: (v, f) => f.kureselAynaSekli({ f: v.f, u: v.u, uV: v.u, ho: 16 }),
    // Kurgular: küresel aynalar; dişçi aynası (sanal görüntü), tümsek dikiz aynası, fener yansıtıcısı, teleskop.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["u", "f", "u - f", "u + f"],
      decimals: undefined,
      figure: undefined,
    },
    scenarios: [
      {}, // 1: çukur aynada gerçek görüntü (ana şablon)
      { // 2: dişçi aynası; odak içindeki diş, büyütme
        figure: (v, f) => f.kureselAynaSekli({ f: v.f, u: v.u, uV: v.u, ho: 14, vEt: "m = h'/h = ?" }),
        vars: { i: { values: [1, 2, 3, 4, 5, 6, 7, 8, 9] }, f: "pick(i, 4, 4, 6, 6, 8, 8, 10, 10, 5)", u: "pick(i, 2, 3, 3, 4, 4, 6, 5, 8, 4)", m: "f / (f - u)" },
        where: [],
        answer: "m", decimals: 1, unit: "",
        distractors: ["f / u", "u / (f - u)", "f / (f + u)", "(f + u) / u", "2 * f / (f - u)", "(f - u) / u + 2"],
        text: T(
          "Bir diş hekimi, odak uzaklığı {f} cm olan küçük bir çukur aynayı hastanın dişinden {u} cm uzakta tutuyor. Aynada dişin düz ve büyümüş görüntüsü oluşuyor. Görüntünün boyu dişin boyunun kaç katıdır?",
          "A dentist holds a small concave mirror with a focal length of {f} cm at {u} cm from a patient's tooth. An upright, enlarged image of the tooth forms. How many times the height of the tooth is the height of the image?",
          "Eine Zahnärztin hält einen kleinen Hohlspiegel mit {f} cm Brennweite {u} cm vor einen Zahn. Es entsteht ein aufrechtes, vergrößertes Bild. Das Wievielfache der Zahnhöhe ist die Bildhöhe?"),
        steps: T(
          ["Diş odak noktasının içinde ({u} cm < {f} cm) olduğundan görüntü sanal, düz ve büyüktür; sanal görüntü uzaklığı negatif alınır.", "1/f = 1/d₀ + 1/dᵢ ⇒ 1/dᵢ = 1/{f} − 1/{u} ⇒ dᵢ = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):2} cm (eksi: aynanın arkasında).", "Büyütme: |dᵢ| / d₀ = {=u*f/(f-u):2} / {u} = {m:1}. (Kısaca m = f / (f − d₀).)"],
          ["The tooth is inside the focal point ({u} cm < {f} cm), so the image is virtual, upright and enlarged; the virtual image distance is negative.", "1/f = 1/d₀ + 1/dᵢ ⇒ 1/dᵢ = 1/{f} − 1/{u} ⇒ dᵢ = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):2} cm (minus: behind the mirror).", "Magnification: |dᵢ| / d₀ = {=u*f/(f-u):2} / {u} = {m:1}. (In short m = f / (f − d₀).)"],
          ["Der Zahn liegt innerhalb der Brennweite ({u} cm < {f} cm); das Bild ist virtuell, aufrecht und vergrößert, die Bildweite negativ.", "1/f = 1/g + 1/b ⇒ 1/b = 1/{f} − 1/{u} ⇒ b = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):2} cm (minus: hinter dem Spiegel).", "Vergrößerung: |b| / g = {=u*f/(f-u):2} / {u} = {m:1}. (Kurz: m = f / (f − g).)"]),
      },
      { // 3: tümsek dikiz aynası
        figure: (v, f) => f.kureselAynaSekli({ f: v.f, u: v.u, uV: v.u, convex: true, ho: 24, unit: " m" }),
        vars: { i: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, f: "pick(i, 2, 2, 3, 3, 4, 4, 6, 6)", u: "pick(i, 6, 8, 6, 12, 12, 16, 12, 18)", v: "u * f / (u + f)" },
        where: [],
        answer: "v", decimals: 1, unit: "m",
        distractors: ["u * f / (u - f)", "f", "u - f", "u / 2", "f / 2", "u * f / (u + 2 * f)", "2 * v", "v + f"],
        text: T(
          "Bir otomobilin yan dikiz aynası, odak uzaklığı {f} m olan tümsek bir aynadır. Arkadan gelen bir bisikletli aynadan {u} m uzaktadır. Bisikletlinin görüntüsü aynanın kaç m arkasında oluşur?",
          "The side mirror of a car is a convex mirror with a focal length of {f} m. A cyclist behind the car is {u} m from the mirror. How far behind the mirror is the cyclist's image, in m?",
          "Der Außenspiegel eines Autos ist ein Wölbspiegel mit {f} m Brennweite. Ein Radfahrer ist {u} m vom Spiegel entfernt. Wie weit hinter dem Spiegel entsteht sein Bild, in m?"),
        steps: T(
          ["Tümsek aynada odak sanaldır: ayna denkleminde f = −{f} m alınır.", "1/dᵢ = 1/f − 1/d₀ = −1/{f} − 1/{u} = −({u} + {f}) / ({f} · {u}).", "dᵢ = −{f} · {u} / {=u+f} = −{v:1} m; eksi işaret görüntünün aynanın arkasında (sanal) olduğunu gösterir. Cevap: {v:1} m."],
          ["For a convex mirror the focus is virtual: f = −{f} m in the mirror equation.", "1/dᵢ = 1/f − 1/d₀ = −1/{f} − 1/{u} = −({u} + {f}) / ({f} · {u}).", "dᵢ = −{f} · {u} / {=u+f} = −{v:1} m; the minus sign means the image is behind the mirror (virtual). Answer: {v:1} m."],
          ["Beim Wölbspiegel ist der Brennpunkt virtuell: f = −{f} m.", "1/b = 1/f − 1/g = −1/{f} − 1/{u} = −({u} + {f}) / ({f} · {u}).", "b = −{f} · {u} / {=u+f} = −{v:1} m; das Minuszeichen heißt: Bild hinter dem Spiegel (virtuell). Antwort: {v:1} m."]),
      },
      { // 4: fener yansıtıcısı; ampul odaktan geri çekiliyor
        figure: (v, f) => f.kureselAynaSekli({ mod: "torch", f: v.f, x: v.x, xV: v.x, v: v.v }),
        vars: { i: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, f: "pick(i, 10, 12, 15, 20, 10, 12, 8, 20)", x: "pick(i, 2, 3, 5, 5, 5, 4, 2, 4)", R: "2 * f", v: "(f + x) * f / x" },
        where: [],
        answer: "v", decimals: 0, unit: "cm",
        distractors: ["f + x", "R", "(f + x) * f / (f + 2 * x)", "f * f / x", "R + x", "2 * v"],
        text: T(
          "Bir el fenerinin yansıtıcısı, eğrilik yarıçapı {R} cm olan çukur bir aynadır. Ampul odak noktasındayken fener paralel ışık demeti veriyor. Ampul, aynadan uzaklaşacak şekilde asal eksen üzerinde {x} cm kaydırılırsa yansıyan ışınlar aynadan kaç cm uzaktaki bir noktada toplanır?",
          "The reflector of a torch is a concave mirror with a radius of curvature of {R} cm. With the bulb at the focal point the torch gives a parallel beam. If the bulb is moved {x} cm along the axis away from the mirror, at what distance from the mirror, in cm, do the reflected rays meet?",
          "Der Reflektor einer Taschenlampe ist ein Hohlspiegel mit dem Krümmungsradius {R} cm. Mit der Lampe im Brennpunkt entsteht ein paralleles Bündel. Wird die Lampe auf der Achse um {x} cm vom Spiegel weg verschoben, in welchem Abstand vom Spiegel (in cm) treffen sich die reflektierten Strahlen?"),
        steps: T(
          ["Odak uzaklığı eğrilik yarıçapının yarısıdır: f = {R} / 2 = {f} cm.", "Ampulün yeni uzaklığı: d₀ = {f} + {x} = {=f+x} cm (odak dışında, gerçek görüntü).", "1/dᵢ = 1/{f} − 1/{=f+x} ⇒ dᵢ = {=f+x} · {f} / {x} = {v} cm."],
          ["The focal length is half the radius of curvature: f = {R} / 2 = {f} cm.", "New bulb distance: d₀ = {f} + {x} = {=f+x} cm (outside the focus, real image).", "1/dᵢ = 1/{f} − 1/{=f+x} ⇒ dᵢ = {=f+x} · {f} / {x} = {v} cm."],
          ["Die Brennweite ist der halbe Krümmungsradius: f = {R} / 2 = {f} cm.", "Neuer Lampenabstand: g = {f} + {x} = {=f+x} cm (außerhalb des Brennpunkts, reelles Bild).", "1/b = 1/{f} − 1/{=f+x} ⇒ b = {=f+x} · {f} / {x} = {v} cm."]),
      },
      { // 5: aynalı teleskopta Ay'ın görüntüsü
        figure: (v, f) => f.kureselAynaSekli({ mod: "scope", f: v.f, fV: v.f }),
        vars: { f: { values: [55, 110, 165, 220, 275, 330, 440] }, d: "f / 110" },
        where: [],
        answer: "d", decimals: 1, unit: "cm",
        distractors: ["2 * d", "d / 2", "3 * d", "d + 1", "1.5 * d", "d + 2"],
        text: T(
          "Bir gözlemevindeki teleskobun ana aynası, odak uzaklığı {f} cm olan çukur bir aynadır. Çapı yaklaşık 3500 km olan Ay, Dünya'dan yaklaşık 385 000 km uzaktadır. Ay'ın aynanın odak düzleminde oluşan görüntüsünün çapı kaç cm'dir?",
          "The main mirror of an observatory telescope is a concave mirror with a focal length of {f} cm. The Moon, about 3500 km in diameter, is about 385 000 km from the Earth. What is the diameter, in cm, of the Moon's image in the focal plane of the mirror?",
          "Der Hauptspiegel eines Sternwarten-Teleskops ist ein Hohlspiegel mit {f} cm Brennweite. Der Mond hat etwa 3500 km Durchmesser und ist etwa 385 000 km entfernt. Welchen Durchmesser in cm hat das Mondbild in der Brennebene?"),
        steps: T(
          ["Ay çok uzakta olduğundan ışınlar paralel gelir; görüntü odak düzleminde (dᵢ = f) oluşur.", "Görüntü boyu / cisim boyu = dᵢ / d₀: d / 3500 km = {f} cm / 385 000 km.", "d = {f} · 3500 / 385 000 = {f} / 110 = {d:1} cm."],
          ["The Moon is so far away that its rays arrive parallel; the image forms in the focal plane (dᵢ = f).", "Image size / object size = dᵢ / d₀: d / 3500 km = {f} cm / 385 000 km.", "d = {f} · 3500 / 385 000 = {f} / 110 = {d:1} cm."],
          ["Der Mond ist so weit entfernt, dass seine Strahlen parallel ankommen; das Bild liegt in der Brennebene (b = f).", "Bildgröße / Gegenstandsgröße = b / g: d / 3500 km = {f} cm / 385 000 km.", "d = {f} · 3500 / 385 000 = {f} / 110 = {d:1} cm."]),
      },
    ],
  });

  add({
    id: "fiz10-mercek-boy", topic: "optik", grade: 10, level: 3,
    vars: { s: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, f: "pick(s, 20, 20, 20, 10, 10, 10, 12, 12)", u: "pick(s, 30, 60, 40, 15, 30, 12, 36, 24)", v: "pick(s, 60, 30, 40, 30, 15, 60, 18, 24)", h: { values: [2, 4, 6, 10] } },
    answer: "h * v / u", unit: "cm", decimals: 1,
    distractors: ["h", "h * u / v", "h * f / u", "h * v / f", "2 * h * v / u", "h * v / u / 2", "h * (v + f) / u", "h * f / v", "h * (u + v) / f", "h * f / (u + v)"],
    text: T(
      "Odak uzaklığı {f} cm olan ince kenarlı bir merceğin önüne, asal eksene dik olarak duran {h} cm boyundaki bir cisim mercekten {u} cm uzağa konuyor. Perdede oluşan görüntünün boyu kaç cm'dir?",
      "An object {h} cm tall stands upright on the axis {u} cm in front of a converging lens with a focal length of {f} cm. How tall is the image on the screen, in cm?",
      "Ein {h} cm hoher Gegenstand steht senkrecht zur Achse {u} cm vor einer Sammellinse mit der Brennweite {f} cm. Wie groß ist das Bild auf dem Schirm, in cm?"),
    figure: (v, f) => f.mercekSekli({ f: v.f, u: v.u, nesne: f.$("h") + " cm", perde: true, dv: "v = " + v.v + " cm", goruntu: "" }),
    // Kurgular: ince mercekler; büyüteçle pul, slayt makinesi, miyop gözlüğü (ıraksak), mumun kaydırılması.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["h", "h * u / v", "h * f / u", "h * v / f"],
      decimals: undefined,
      figure: undefined,
    },
    scenarios: [
      {}, // 1: yakınsak mercek, perdedeki görüntü boyu (ana şablon)
      { // 2: büyüteç; odak içindeki pul
        figure: (v, f) => f.mercekSekli({ f: v.f, u: v.u, nesne: f.t({ tr: "pul (" + v.h + " mm)", en: "stamp (" + v.h + " mm)", de: "Marke (" + v.h + " mm)" }), goruntu: f.t({ tr: "sanal görüntü", en: "virtual image", de: "virtuelles Bild" }), du: "d₀ = " + v.u + " cm" }),
        vars: { i: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, f: "pick(i, 10, 10, 10, 12, 12, 15, 20, 20)", u: "pick(i, 5, 6, 8, 8, 9, 10, 15, 10)", h: { values: [4, 6, 8, 10] }, H: "h * f / (f - u)" },
        where: [],
        answer: "H", decimals: 1, unit: "mm",
        distractors: ["h * f / u", "h * u / (f - u)", "h * f / (f + u)", "h * (f + u) / u", "h", "2 * H"],
        text: T(
          "Pul koleksiyonu yapan Can, odak uzaklığı {f} cm olan bir büyüteci (ince kenarlı mercek) puldan {u} cm uzakta tutuyor. Puldaki {h} mm boyundaki harfin büyüteçte görünen düz görüntüsünün boyu kaç mm'dir?",
          "Can, a stamp collector, holds a magnifying glass (converging lens) with a focal length of {f} cm at {u} cm from a stamp. A letter on the stamp is {h} mm tall. How tall, in mm, is its upright image seen through the lens?",
          "Can sammelt Briefmarken und hält eine Lupe (Sammellinse) mit {f} cm Brennweite {u} cm über eine Marke. Ein Buchstabe ist {h} mm hoch. Wie hoch in mm ist sein aufrechtes Bild in der Lupe?"),
        steps: T(
          ["Pul odak uzaklığının içinde ({u} cm < {f} cm); görüntü sanal, düz ve büyüktür.", "1/dᵢ = 1/{f} − 1/{u} ⇒ dᵢ = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):2} cm (eksi: sanal, cisimle aynı tarafta).", "Büyütme: |dᵢ| / d₀ = {=f/(f-u):2}.", "Görüntü boyu: {h} · {=f/(f-u):2} = {H:1} mm."],
          ["The stamp is inside the focal length ({u} cm < {f} cm); the image is virtual, upright and enlarged.", "1/dᵢ = 1/{f} − 1/{u} ⇒ dᵢ = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):2} cm (minus: virtual, on the object side).", "Magnification: |dᵢ| / d₀ = {=f/(f-u):2}.", "Image height: {h} · {=f/(f-u):2} = {H:1} mm."],
          ["Die Marke liegt innerhalb der Brennweite ({u} cm < {f} cm); das Bild ist virtuell, aufrecht und vergrößert.", "1/b = 1/{f} − 1/{u} ⇒ b = {u} · {f} / ({u} − {f}) = {=u*f/(u-f):2} cm (minus: virtuell, auf der Gegenstandsseite).", "Vergrößerung: |b| / g = {=f/(f-u):2}.", "Bildhöhe: {h} · {=f/(f-u):2} = {H:1} mm."]),
      },
      { // 3: slayt makinesi; görüntü boyu ve perde uzaklığından odak uzaklığı
        figure: (v, f) => f.mercekSekli({ f: v.f, u: v.v / v.m, ho: 12, nesne: f.t({ tr: "slayt " + v.h + " cm", en: "slide " + v.h + " cm", de: "Dia " + v.h + " cm" }), perde: true, du: "d₀ = ?", dv: "v = " + v.v + " cm" }),
        vars: { f: { values: [10, 12, 15, 20, 25] }, m: { values: [10, 20, 24, 30] }, h: { values: [2, 3, 4] }, v: "(m + 1) * f", H: "m * h" },
        where: [],
        answer: "f", decimals: 1, unit: "cm",
        distractors: ["v / m", "v / 2", "v / (m - 1)", "v * m / (m + 1)", "v / (2 * m)", "v / (m + 2)"],
        text: T(
          "Bir slayt makinesinde {h} cm boyundaki resim, ince kenarlı bir mercekle mercekten {v} cm uzaktaki perdeye düşürülüyor. Perdede oluşan net görüntünün boyu {H} cm'dir. Merceğin odak uzaklığı kaç cm'dir?",
          "In a slide projector a picture {h} cm tall is projected by a converging lens onto a screen {v} cm from the lens. The sharp image on the screen is {H} cm tall. What is the focal length of the lens, in cm?",
          "Ein Diaprojektor bildet ein {h} cm hohes Bild mit einer Sammellinse auf einen {v} cm entfernten Schirm ab. Das scharfe Bild ist {H} cm hoch. Wie groß ist die Brennweite der Linse in cm?"),
        steps: T(
          ["Büyütme: m = {H} / {h} = {m}. Büyütme aynı zamanda dᵢ / d₀ oranıdır.", "Slaytın merceğe uzaklığı: d₀ = {v} / {m} = {=v/m:2} cm.", "1/f = 1/d₀ + 1/dᵢ = {m}/{v} + 1/{v} = {=m+1}/{v}.", "f = {v} / {=m+1} = {f:1} cm."],
          ["Magnification: m = {H} / {h} = {m}; it also equals dᵢ / d₀.", "Slide-to-lens distance: d₀ = {v} / {m} = {=v/m:2} cm.", "1/f = 1/d₀ + 1/dᵢ = {m}/{v} + 1/{v} = {=m+1}/{v}.", "f = {v} / {=m+1} = {f:1} cm."],
          ["Vergrößerung: m = {H} / {h} = {m}; sie ist auch b / g.", "Abstand Dia–Linse: g = {v} / {m} = {=v/m:2} cm.", "1/f = 1/g + 1/b = {m}/{v} + 1/{v} = {=m+1}/{v}.", "f = {v} / {=m+1} = {f:1} cm."]),
      },
      { // 4: miyop gözlüğü; ıraksak mercekte küçük düz görüntü
        figure: (v, f) => f.mercekSekli({ f: -v.f, u: v.u, nesne: f.t({ tr: "kalemlik " + v.h + " cm", en: "pencil holder " + v.h + " cm", de: "Stifthalter " + v.h + " cm" }), goruntu: f.t({ tr: "sanal görüntü", en: "virtual image", de: "virtuelles Bild" }), du: "d₀ = " + v.u + " cm" }),
        vars: { i: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, f: "pick(i, 10, 10, 20, 15, 12, 20, 10, 15)", u: "pick(i, 30, 15, 30, 35, 18, 80, 40, 60)", h: { values: [5, 10, 15, 20] }, H: "h * f / (u + f)" },
        where: ["abs(H * 10 - round(H * 10)) < 0.000001"],
        answer: "H", decimals: 1, unit: "cm",
        distractors: ["h * f / (u - f)", "h * f / u", "h * u / (u + f)", "h / 2", "h", "h * f / (u + 2 * f)"],
        text: T(
          "Miyop bir öğrencinin gözlük camı, odak uzaklığı {f} cm olan kalın kenarlı (ıraksak) bir mercektir. Gözlük camından {u} cm uzakta duran {h} cm boyundaki kalemliğin camda görünen düz görüntüsünün boyu kaç cm'dir?",
          "A short-sighted student's spectacle lens is a diverging lens with a focal length of {f} cm. A pencil holder {h} cm tall stands {u} cm from the lens. How tall, in cm, is its upright image seen through the lens?",
          "Das Brillenglas eines kurzsichtigen Schülers ist eine Zerstreuungslinse mit {f} cm Brennweite. Ein {h} cm hoher Stifthalter steht {u} cm vor dem Glas. Wie hoch in cm ist sein aufrechtes Bild im Glas?"),
        steps: T(
          ["Iraksak mercekte odak sanaldır: f = −{f} cm alınır.", "1/dᵢ = 1/f − 1/d₀ = −1/{f} − 1/{u} ⇒ |dᵢ| = {f} · {u} / {=u+f} = {=f*u/(u+f):2} cm.", "Büyütme: |dᵢ| / d₀ = {f} / {=u+f} = {=f/(u+f):2}.", "Görüntü boyu: {h} · {=f/(u+f):2} = {H:1} cm."],
          ["For a diverging lens the focus is virtual: f = −{f} cm.", "1/dᵢ = 1/f − 1/d₀ = −1/{f} − 1/{u} ⇒ |dᵢ| = {f} · {u} / {=u+f} = {=f*u/(u+f):2} cm.", "Magnification: |dᵢ| / d₀ = {f} / {=u+f} = {=f/(u+f):2}.", "Image height: {h} · {=f/(u+f):2} = {H:1} cm."],
          ["Bei der Zerstreuungslinse ist der Brennpunkt virtuell: f = −{f} cm.", "1/b = 1/f − 1/g = −1/{f} − 1/{u} ⇒ |b| = {f} · {u} / {=u+f} = {=f*u/(u+f):2} cm.", "Vergrößerung: |b| / g = {f} / {=u+f} = {=f/(u+f):2}.", "Bildhöhe: {h} · {=f/(u+f):2} = {H:1} cm."]),
      },
      { // 5: mum uzaklaştırılıyor, perde yeniden ayarlanıyor; görüntü boyundaki azalma
        figure: (v, f) => f.mercekSekli({ f: v.f, u: v.u1, u2: v.u2, nesne: f.t({ tr: "mum (önce)", en: "candle (before)", de: "Kerze (vorher)" }), nesne2: f.t({ tr: "sonra", en: "after", de: "nachher" }), perde: true, du: "d₁ = " + v.u1 + " cm  →  d₂ = " + v.u2 + " cm", dv: "" }),
        vars: { i: { values: [1, 2, 3, 4, 5, 6, 7, 8] }, f: "pick(i, 10, 10, 20, 20, 12, 12, 10, 20)", u1: "pick(i, 12, 15, 25, 30, 16, 15, 12, 40)", u2: "pick(i, 20, 30, 40, 60, 24, 36, 15, 100)", h: { values: [2, 3, 4, 5] },
          m1: "f / (u1 - f)", m2: "f / (u2 - f)", D: "h * (m1 - m2)" },
        where: [],
        answer: "D", decimals: 2, unit: "cm",
        distractors: ["h * m1", "h * m2", "h * (u2 - u1) / f", "h * (m1 + m2)", "h * (m1 - m2) / 2", "h * m1 * m2"],
        text: T(
          "Optik sıra üzerinde {h} cm boyundaki bir mum, odak uzaklığı {f} cm olan ince kenarlı bir mercekten {u1} cm uzaktadır ve perdede net görüntüsü oluşmuştur. Mum mercekten {u2} cm uzağa çekiliyor ve perde yeniden net görüntü verecek konuma kaydırılıyor. Görüntünün boyu kaç cm azalır?",
          "On an optical bench a candle {h} cm tall is {u1} cm from a converging lens of focal length {f} cm and gives a sharp image on a screen. The candle is moved to {u2} cm from the lens and the screen is moved until the image is sharp again. By how many cm does the image height decrease?",
          "Auf einer optischen Bank steht eine {h} cm hohe Kerze {u1} cm vor einer Sammellinse mit {f} cm Brennweite; auf dem Schirm ist ein scharfes Bild. Die Kerze wird auf {u2} cm Abstand gebracht und der Schirm nachgestellt. Um wie viele cm wird das Bild kleiner?"),
        steps: T(
          ["Yakınsak mercekte gerçek görüntü için büyütme m = dᵢ / d₀ = f / (d₀ − f).", "İlk konum: m₁ = {f} / ({u1} − {f}) = {m1:2}; görüntü {h} · {m1:2} = {=h*m1:2} cm.", "Son konum: m₂ = {f} / ({u2} − {f}) = {m2:2}; görüntü {h} · {m2:2} = {=h*m2:2} cm.", "Azalma: {=h*m1:2} − {=h*m2:2} = {D:2} cm."],
          ["For a real image of a converging lens the magnification is m = dᵢ / d₀ = f / (d₀ − f).", "First position: m₁ = {f} / ({u1} − {f}) = {m1:2}; image {h} · {m1:2} = {=h*m1:2} cm.", "Second position: m₂ = {f} / ({u2} − {f}) = {m2:2}; image {h} · {m2:2} = {=h*m2:2} cm.", "Decrease: {=h*m1:2} − {=h*m2:2} = {D:2} cm."],
          ["Für ein reelles Bild einer Sammellinse gilt m = b / g = f / (g − f).", "Erste Stellung: m₁ = {f} / ({u1} − {f}) = {m1:2}; Bild {h} · {m1:2} = {=h*m1:2} cm.", "Zweite Stellung: m₂ = {f} / ({u2} − {f}) = {m2:2}; Bild {h} · {m2:2} = {=h*m2:2} cm.", "Abnahme: {=h*m1:2} − {=h*m2:2} = {D:2} cm."]),
      },
    ],
  });

  // Kırılma şekli: mod "iki" (iki ortam arasında sınır, gelme/kırılma açıları) veya "fiber" (çekirdek-kılıf, sınır açısı)
  function kirilmaSekli(f, o) {
    const s = f.svg(340, 210), d2r = Math.PI / 180;
    if (o.mod === "fiber") {
      const y1 = 80, y2 = 130, c = o.c * d2r, xa = 60, xb = xa + (y2 - y1) / Math.tan(Math.PI / 2 - c) * 0 + 60 * Math.tan(c) * 0 + (50) * Math.tan(c), xr = xb + 50 * Math.tan(c);
      s.add(f.rect(20, y1 - 34, 300, 34, "liq2"), f.rect(20, y2, 300, 34, "liq2"), f.rect(20, y1, 300, y2 - y1, "obj"), f.line(20, y1, 320, y1, "thin"), f.line(20, y2, 320, y2, "thin"),
        f.dashed(xb, y1 - 28, xb, y1 + 46), f.arrow(xa, y2, xb, y1, "acc", 8), f.dashed(xb, y1, xb + 70, y1), f.line(xb, y1, xr, y2, "acc"),
        f.text(xb - 18, y1 + 13, o.cV + "°", { a: "end", cls: "mut", halo: true }), f.text(200, (y1 + y2) / 2, f.t({ tr: "çekirdek: n = ", en: "core: n = ", de: "Kern: n = " }) + o.n1, { a: "start", halo: true }),
        f.text(30, y1 - 17, f.t({ tr: "kılıf: n = ?", en: "cladding: n = ?", de: "Mantel: n = ?" }), { a: "start", cls: "b", halo: true }), f.text(xb + 74, y1 - 8, "90°", { a: "start", cls: "mut", halo: true }),
        f.text(170, 186, f.t({ tr: "ışık sınır açısıyla gelir;", en: "the light arrives at the critical angle", de: "Das Licht trifft im Grenzwinkel auf" }), { size: 11, cls: "mut", halo: true }),
        f.text(170, 201, f.t({ tr: "kılıfa teğet kırılır", en: "and is refracted along the boundary", de: "und wird entlang der Grenzfläche gebrochen" }), { size: 11, cls: "mut", halo: true }));
      return s;
    }
    const yb = 100, xe = 170, t1 = o.a1 * d2r, t2 = o.a2 * d2r, L = 80;
    s.add(f.rect(30, yb, 280, 90, "liq"), f.line(30, yb, 310, yb, "thick"), f.dashed(xe, 14, xe, 196));
    s.add(f.arrow(xe - L * Math.sin(t1), yb - L * Math.cos(t1), xe, yb, "acc", 8), f.arrow(xe, yb, xe + L * Math.sin(t2), yb + L * Math.cos(t2), "acc", 8));
    s.add(f.text(xe - 14, yb - 34, o.a1 + "°", { a: "end", cls: "mut", halo: true }), f.text(xe + 8, yb + 44, o.a2 + "°", { a: "start", cls: "mut", halo: true }),
      f.text(36, 24, o.up, { a: "start", halo: true }), f.text(36, 178, o.down, { a: "start", cls: "b", halo: true }));
    return s;
  }

  add({
    id: "fiz10-kirilma-snell", topic: "optik", grade: 10, level: 2,
    vars: { s: { values: [1, 2, 3] }, a1: "pick(s, 53, 37, 53)", a2: "pick(s, 37, 30, 30)", s1: "pick(s, 0.8, 0.6, 0.8)", s2: "pick(s, 0.6, 0.5, 0.5)", n1: { values: [1, 1.2, 1.25, 1.5] }, n: "n1 * s1 / s2" },
    answer: "n", decimals: 2, unit: "",
    distractors: ["n1 * s2 / s1", "s1 / s2", "n1", "n1 + s1 - s2", "n1 * a1 / a2", "s2 / s1", "n1 / s2"],
    text: T(
      "Kırıcılık indisi {n1} olan bir ortamdan ikinci bir saydam ortama geçen ışığın gelme açısı {a1}°, kırılma açısı {a2}°'dir. İkinci ortamın kırıcılık indisi kaçtır? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
      "Light passes from a medium with refractive index {n1} into a second transparent medium. The angle of incidence is {a1}° and the angle of refraction {a2}°. What is the refractive index of the second medium? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
      "Licht geht aus einem Medium mit dem Brechungsindex {n1} in ein zweites durchsichtiges Medium; Einfallswinkel {a1}°, Brechungswinkel {a2}°. Wie groß ist der Brechungsindex des zweiten Mediums? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)"),
    figure: (v, f) => kirilmaSekli(f, { a1: v.a1, a2: v.a2, up: "n₁ = " + f.n(v.n1), down: "n₂ = ?" }),
    // Kurgular: kırılma; ortamdaki ışık hızı, üç katmanlı ortam, fiber optik kablo, akvaryumdaki lazer.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      distractors: ["n1 * s2 / s1", "s1 / s2", "n1", "n1 + s1 - s2"],
      figure: undefined,
    },
    scenarios: [
      {}, // 1: ikinci ortamın kırıcılık indisi (ana şablon)
      { // 2: ikinci ortamda ışığın hızı
        figure: (v, f) => kirilmaSekli(f, { a1: v.a1, a2: v.a2, up: "v₁ = " + f.n(v.v1) + " × 10⁸ m/s", down: "v₂ = ?" }),
        vars: { s: { values: [1, 2, 3] }, a1: "pick(s, 53, 37, 53)", a2: "pick(s, 37, 30, 30)", s1: "pick(s, 0.8, 0.6, 0.8)", s2: "pick(s, 0.6, 0.5, 0.5)", v1: { values: [3, 2.4, 2, 1.6] }, v2: "v1 * s2 / s1" },
        where: ["abs(v2 * 100 - round(v2 * 100)) < 0.000001"],
        answer: "v2", decimals: 2, unit: "× 10⁸ m/s",
        distractors: ["v1 * s1 / s2", "v1", "v1 * s2", "v1 * a2 / a1", "v1 * s2 / s1 / 2", "v1 - s1 + s2"],
        text: T(
          "Işığın hızının {v1} × 10⁸ m/s olduğu bir ortamdan ikinci bir saydam ortama geçen ışık ışınının gelme açısı {a1}°, kırılma açısı {a2}°'dir. Işığın ikinci ortamdaki hızı kaç × 10⁸ m/s'dir? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
          "A light ray passes from a medium in which light travels at {v1} × 10⁸ m/s into a second transparent medium. The angle of incidence is {a1}° and the angle of refraction {a2}°. What is the speed of light in the second medium, in units of 10⁸ m/s? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
          "Ein Lichtstrahl geht aus einem Medium, in dem Licht {v1} · 10⁸ m/s schnell ist, in ein zweites durchsichtiges Medium; Einfallswinkel {a1}°, Brechungswinkel {a2}°. Wie groß ist die Lichtgeschwindigkeit im zweiten Medium in 10⁸ m/s? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)"),
        steps: T(
          ["Snell yasası hızlarla yazılabilir: sin θ₁ / sin θ₂ = v₁ / v₂ (çünkü n = c / v).", "v₂ = v₁ · sin θ₂ / sin θ₁ = {v1} · sin {a2}° / sin {a1}° = {v1} · {s2} / {s1}.", "v₂ = {v2:2} × 10⁸ m/s. (Işık normale yaklaşarak kırıldığından yavaşlamıştır.)"],
          ["Snell's law in terms of speeds: sin θ₁ / sin θ₂ = v₁ / v₂ (since n = c / v).", "v₂ = v₁ · sin θ₂ / sin θ₁ = {v1} · sin {a2}° / sin {a1}° = {v1} · {s2} / {s1}.", "v₂ = {v2:2} × 10⁸ m/s. (The ray bends towards the normal, so the light slows down.)"],
          ["Snellius mit Geschwindigkeiten: sin θ₁ / sin θ₂ = v₁ / v₂ (wegen n = c / v).", "v₂ = v₁ · sin θ₂ / sin θ₁ = {v1} · sin {a2}° / sin {a1}° = {v1} · {s2} / {s1}.", "v₂ = {v2:2} · 10⁸ m/s. (Der Strahl wird zum Lot hin gebrochen, das Licht wird langsamer.)"]),
      },
      { // 3: üç katmanlı ortam; aradaki tabaka sonucu değiştirmez
        vars: { s: { values: [1, 2, 3] }, a1: "pick(s, 53, 37, 53)", a2: "pick(s, 37, 30, 30)", s1: "pick(s, 0.8, 0.6, 0.8)", s2: "pick(s, 0.6, 0.5, 0.5)", n1: { values: [1, 1.2, 1.25, 1.5] }, nX: { values: [1.4, 1.5, 1.6, 1.8, 2] }, n: "n1 * s1 / s2" },
        where: ["n1 * s1 < nX - 0.05", "nX != n", "nX != n1"],
        answer: "n", decimals: 2, unit: "",
        distractors: ["nX * s1 / s2", "n1 * s2 / s1", "nX * s2 / s1", "s1 / s2", "n1 * nX * s1 / s2", "nX"],
        text: T(
          "Kırıcılık indisi {n1} olan bir ortamın altında, kırıcılık indisi {nX} olan ince ve paralel yüzlü saydam bir X tabakası, onun da altında saydam bir Y ortamı vardır. Üst ortamdan X tabakasına {a1}° gelme açısıyla giren ışık, X'ten geçtikten sonra Y ortamında normalle {a2}° açı yapacak şekilde ilerliyor. Y ortamının kırıcılık indisi kaçtır? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)",
          "Beneath a medium of refractive index {n1} lies a thin, parallel-sided transparent layer X with refractive index {nX}, and beneath it a transparent medium Y. Light enters X from the upper medium at an angle of incidence of {a1}°, passes through X and travels in Y at {a2}° to the normal. What is the refractive index of Y? (sin 30° = 0.5; sin 37° = 0.6; sin 53° = 0.8)",
          "Unter einem Medium mit dem Brechungsindex {n1} liegt eine dünne, planparallele durchsichtige Schicht X mit dem Brechungsindex {nX}, darunter ein durchsichtiges Medium Y. Licht tritt aus dem oberen Medium unter {a1}° in X ein, durchläuft X und verläuft in Y unter {a2}° zum Lot. Wie groß ist der Brechungsindex von Y? (sin 30° = 0,5; sin 37° = 0,6; sin 53° = 0,8)"),
        figure: (v, f) => {
          const s = f.svg(300, 200);
          s.add(f.rect(20, 70, 260, 40, "liq"), f.line(20, 70, 280, 70, "thin"), f.line(20, 110, 280, 110, "thin"), f.dashed(150, 20, 150, 190));
          const t1 = Math.tan(v.a1 * Math.PI / 180), sx = v.n1 * v.s1 / v.nX, tx = sx / Math.sqrt(1 - sx * sx), t2 = Math.tan(v.a2 * Math.PI / 180);
          const x0 = 150 - 50 * t1, x1 = 150, x2 = x1 + 40 * tx, x3 = x2 + 70 * t2;
          s.add(f.arrow(x0, 20, x1, 70, "acc"), f.line(x1, 70, x2, 110, "acc"), f.arrow(x2, 110, Math.min(x3, 285), 110 + 70 * Math.min(1, (285 - x2) / Math.max(1, x3 - x2)), "acc"));
          s.add(f.text(30, 50, "n = " + f.n(v.n1), { a: "start", cls: "mut" }), f.text(30, 92, "X: n = " + f.n(v.nX), { a: "start", cls: "mut" }), f.text(30, 160, "Y", { a: "start", cls: "b" }));
          s.add(f.dashed(x2, 110, x2, 165), f.text(158, 42, f.$("a1") + "°", { a: "start", cls: "mut", halo: true }), f.text(x2 - 6, 150, f.$("a2") + "°", { a: "end", cls: "mut", halo: true }));
          return s;
        },
        steps: T(
          ["Paralel yüzeylerde Snell yasası art arda uygulanır: n₁ · sin θ₁ = n_X · sin θ_X = n_Y · sin θ_Y.", "Bu çarpım her yüzeyde korunduğu için X tabakasının indisi sonucu etkilemez.", "n_Y = n₁ · sin {a1}° / sin {a2}° = {n1} · {s1} / {s2} = {n:2}."],
          ["Apply Snell's law at each parallel surface: n₁ · sin θ₁ = n_X · sin θ_X = n_Y · sin θ_Y.", "The product is conserved at every surface, so the index of layer X does not affect the result.", "n_Y = n₁ · sin {a1}° / sin {a2}° = {n1} · {s1} / {s2} = {n:2}."],
          ["An parallelen Grenzflächen gilt nacheinander: n₁ · sin θ₁ = n_X · sin θ_X = n_Y · sin θ_Y.", "Das Produkt bleibt an jeder Fläche erhalten; der Index der Schicht X spielt keine Rolle.", "n_Y = n₁ · sin {a1}° / sin {a2}° = {n1} · {s1} / {s2} = {n:2}."]),
      },
      { // 4: fiber optik kablo; çekirdek ve kılıf
        figure: (v, f) => kirilmaSekli(f, { mod: "fiber", c: v.c, cV: v.c, n1: f.n(v.n1) }),
        vars: { i: { values: [1, 2, 3, 4, 5, 6] }, n1: "pick(i, 1.5, 1.6, 2, 1.75, 2, 1.75)", c: "pick(i, 53, 53, 53, 53, 37, 37)", sc: "pick(i, 0.8, 0.8, 0.8, 0.8, 0.6, 0.6)", cc: "pick(i, 0.6, 0.6, 0.6, 0.6, 0.8, 0.8)", n2: "n1 * sc" },
        where: [],
        answer: "n2", decimals: 2, unit: "",
        distractors: ["n1 / sc", "1 / sc", "n1 * cc", "n1 - sc", "n1 * sc * sc", "n1 * sc + 0.2"],
        text: T(
          "Bir fiber optik kablonun camdan çekirdeğinin kırıcılık indisi {n1} değerindedir; çekirdek, kırıcılık indisi daha küçük bir kılıfla sarılıdır. Çekirdekten kılıfa geçişte sınır açısı {c}° olarak ölçülüyor. Kılıfın kırıcılık indisi kaçtır? (sin 37° = 0,6; sin 53° = 0,8)",
          "The glass core of an optical fibre has a refractive index of {n1}; it is surrounded by a cladding of lower refractive index. The critical angle from core to cladding is measured as {c}°. What is the refractive index of the cladding? (sin 37° = 0.6; sin 53° = 0.8)",
          "Der Glaskern einer Glasfaser hat den Brechungsindex {n1}; er ist von einem Mantel mit kleinerem Brechungsindex umgeben. Der Grenzwinkel vom Kern zum Mantel beträgt {c}°. Wie groß ist der Brechungsindex des Mantels? (sin 37° = 0,6; sin 53° = 0,8)"),
        steps: T(
          ["Sınır açısında kırılma açısı 90° olur: n_çekirdek · sin θ_s = n_kılıf · sin 90°.", "n_kılıf = {n1} · sin {c}° = {n1} · {sc}.", "n_kılıf = {n2:2}. (Çekirdeğin indisi daha büyük olduğu için ışık tam yansımayla kablo içinde ilerler.)"],
          ["At the critical angle the refraction angle is 90°: n_core · sin θ_c = n_cladding · sin 90°.", "n_cladding = {n1} · sin {c}° = {n1} · {sc}.", "n_cladding = {n2:2}. (The core has the larger index, so light is guided by total internal reflection.)"],
          ["Beim Grenzwinkel ist der Brechungswinkel 90°: n_Kern · sin θ_g = n_Mantel · sin 90°.", "n_Mantel = {n1} · sin {c}° = {n1} · {sc}.", "n_Mantel = {n2:2}. (Der Kern hat den größeren Index; das Licht wird durch Totalreflexion geführt.)"]),
      },
      { // 5: akvaryumdaki lazer; ışının dipte düştüğü nokta
        vars: { h: { values: [12, 16, 20, 24, 28, 32, 36, 40] }, x: "h * 3 / 4" },
        where: [],
        answer: "x", decimals: 0, unit: "cm",
        distractors: ["h * 4 / 3", "h", "h * 3 / 5", "h * 4 / 5", "h / 2", "h * 3 / 8"],
        text: T(
          "Su derinliği {h} cm olan bir akvaryumda, havadan gelen bir lazer ışını su yüzeyine 53° gelme açısıyla düşüyor. Işın, akvaryumun dibinde, su yüzeyine girdiği noktanın tam altındaki noktadan kaç cm uzağa düşer? (n_su = 4/3; sin 37° = 0,6; sin 53° = 0,8; tan 37° = 0,75)",
          "In an aquarium with water {h} cm deep, a laser beam from the air strikes the water surface at an angle of incidence of 53°. How far, in cm, from the point directly below its entry point does the beam hit the bottom? (n_water = 4/3; sin 37° = 0.6; sin 53° = 0.8; tan 37° = 0.75)",
          "In einem Aquarium mit {h} cm Wassertiefe trifft ein Laserstrahl aus der Luft unter einem Einfallswinkel von 53° auf die Wasseroberfläche. Wie weit in cm vom Punkt direkt unter der Eintrittsstelle trifft er auf den Boden? (n_Wasser = 4/3; sin 37° = 0,6; sin 53° = 0,8; tan 37° = 0,75)"),
        figure: (v, f) => {
          const s = f.svg(340, 200);
          const y0 = 60, k = 120 / v.h, yb = y0 + v.h * k, xe = 110, xb = xe + 0.75 * v.h * k;
          s.add(f.rect(30, y0, 240, yb - y0, "liq"), f.line(30, y0, 30, yb + 4, "thick"), f.line(270, y0, 270, yb + 4, "thick"), f.line(30, yb, 270, yb, "thick"));
          s.add(f.arrow(xe - 45 * 1.333, y0 - 45, xe, y0, "acc"), f.arrow(xe, y0, xb, yb, "acc"), f.dashed(xe, y0 - 50, xe, yb));
          s.add(f.text(xe - 6, y0 - 34, "53°", { a: "end", cls: "mut" }), f.dimV(280, y0, yb, f.$("h") + " cm"), f.text((xe + xb) / 2, yb + 14, "?", { cls: "b" }));
          return s;
        },
        steps: T(
          ["Snell yasası: 1 · sin 53° = (4/3) · sin θ ⇒ sin θ = 0,8 · 3/4 = 0,6 ⇒ θ = 37°.", "Su içindeki ışın normalle 37° açı yapar; derinlik {h} cm iken yatay kayma x = {h} · tan 37°.", "x = {h} · 0,75 = {x} cm."],
          ["Snell's law: 1 · sin 53° = (4/3) · sin θ ⇒ sin θ = 0.8 · 3/4 = 0.6 ⇒ θ = 37°.", "In the water the ray makes 37° with the normal; over a depth of {h} cm the horizontal shift is x = {h} · tan 37°.", "x = {h} · 0.75 = {x} cm."],
          ["Snellius: 1 · sin 53° = (4/3) · sin θ ⇒ sin θ = 0,8 · 3/4 = 0,6 ⇒ θ = 37°.", "Im Wasser bildet der Strahl 37° mit dem Lot; bei {h} cm Tiefe beträgt die waagerechte Verschiebung x = {h} · tan 37°.", "x = {h} · 0,75 = {x} cm."]),
      },
    ],
  });

  add({
    id: "fiz10-aydinlanma", topic: "optik", grade: 10, level: 1,
    vars: { I: { values: [40, 80, 100, 160, 200, 360] }, d: { values: [1, 2, 3, 4] }, E: "I / (d * d)" },
    where: ["abs(E * 10 - round(E * 10)) < 0.000001", "d > 1"],
    answer: "E", unit: "lx", decimals: 1,
    distractors: ["I / d", "I * d", "I / (2 * d)", "I * d * d", "I / (d * d * d)"],
    text: T(
      "Işık şiddeti {I} cd olan noktasal bir kaynak, kendisinden {d} m uzaktaki ve ışınlara dik duran bir yüzeyi aydınlatıyor. Yüzeyin aydınlanma şiddeti kaç lx'tür?",
      "A point source with a luminous intensity of {I} cd lights a surface {d} m away, perpendicular to the rays. What is the illuminance of the surface, in lux?",
      "Eine punktförmige Lichtquelle mit der Lichtstärke {I} cd beleuchtet eine {d} m entfernte Fläche senkrecht. Wie groß ist die Beleuchtungsstärke in Lux?"),
    figure: (v, f) => {
      const s = f.svg(340, 160), xl = 50, xp = 280;
      s.add(f.line(xp, 20, xp, 120, "screen"), f.circle(xl, 70, 7, "lamp"), f.text(xl, 46, f.$("I") + " cd", { halo: true }));
      for (const y of [30, 50, 70, 90, 110]) s.add(f.dashed(xl + 7, 70, xp, y));
      s.add(f.dimH(xl, xp, 138, f.$("d") + " m", true), f.text(xp - 6, 12, "E = ?", { a: "end", cls: "b", halo: true }));
      return s;
    },
    // Kurgular: aydınlanma; fotometre (eşit aydınlanma), eğik gelen ışık, bitki lambasının yükseltilmesi, çizim masası.
    // İçerik sürümü v1 (eski bağlantılar): ana kalıbın 4 Aralık 2026'daki hâli (tools/uyum.js)
    v1: {
      where: "abs(E * 10 - round(E * 10)) < 0.000001",
      distractors: ["I / d", "I * d", "I / (2 * d)", "I * d * d"],
      decimals: undefined,
      figure: undefined,
    },
    scenarios: [
      {}, // 1: dik yüzeyin aydınlanması (ana şablon)
      { // 2: fotometre; iki lamba arasında eşit aydınlanma noktası
        figure: (v, f) => {
          const s = f.svg(340, 175), x1 = 36, x2 = 304, xs = x1 + (x2 - x1) * v.x / v.L, yb = 108;
          s.add(f.line(20, yb, 320, yb, "thick"), f.line(x1, 70, x1, yb), f.line(x2, 70, x2, yb), f.circle(x1, 62, 8, "lamp"), f.circle(x2, 62, 6, "lamp"),
            f.rect(xs - 2, 56, 4, 52, "opaque"), f.dashed(x1 + 8, 62, xs - 2, 62), f.dashed(x2 - 6, 62, xs + 2, 62),
            f.text(x1, 38, f.$("I1") + " cd", { halo: true }), f.text(x2, 38, f.$("I2") + " cd", { halo: true }), f.text(xs, 42, f.t({ tr: "ekran", en: "screen", de: "Schirm" }), { size: 11, cls: "mut", halo: true }),
            f.dimH(x1, xs, 128, "x = ?", true), f.dimH(x1, x2, 156, f.$("L") + " cm", true));
          return s;
        },
        vars: { i: { values: [1, 2, 3, 4, 5, 6] }, I1: "pick(i, 40, 90, 90, 250, 160, 360)", I2: "pick(i, 10, 10, 40, 10, 90, 40)", p: "sqrt(I1)", q: "sqrt(I2)", L: { values: [60, 84, 120, 140, 168, 210] }, x: "L * p / (p + q)" },
        where: ["abs(x * 10 - round(x * 10)) < 0.000001"],
        answer: "x", decimals: 1, unit: "cm",
        distractors: ["L * I1 / (I1 + I2)", "L / 2", "L - x", "x / 2", "L * p / (2 * p + q)", "L * q / (p + q) / 2"],
        text: T(
          "Bir fotometre deneyinde ışık şiddetleri {I1} cd ve {I2} cd olan iki noktasal lamba, aralarında {L} cm olacak şekilde karşılıklı konuyor. Lambaların arasındaki ince bir ekran, iki yüzü eşit aydınlanana kadar kaydırılıyor. Bu durumda ekran {I1} cd'lik lambadan kaç cm uzaktadır?",
          "In a photometer experiment two point lamps of {I1} cd and {I2} cd face each other {L} cm apart. A thin screen between them is moved until both of its faces are equally illuminated. How far, in cm, is the screen from the {I1} cd lamp?",
          "Bei einem Photometerversuch stehen sich zwei punktförmige Lampen mit {I1} cd und {I2} cd im Abstand {L} cm gegenüber. Ein dünner Schirm dazwischen wird verschoben, bis beide Seiten gleich hell sind. Wie weit ist der Schirm dann von der {I1}-cd-Lampe entfernt, in cm?"),
        steps: T(
          ["Ekranın birinci lambaya uzaklığı x ise ikinciye uzaklığı {L} − x olur.", "Eşit aydınlanma: {I1} / x² = {I2} / ({L} − x)² ⇒ x / ({L} − x) = √({I1} / {I2}) = {=p/q:2}.", "x = {L} · {=p/q:2} / ({=p/q:2} + 1) = {x:1} cm."],
          ["If the screen is x from the first lamp, it is {L} − x from the second.", "Equal illuminance: {I1} / x² = {I2} / ({L} − x)² ⇒ x / ({L} − x) = √({I1} / {I2}) = {=p/q:2}.", "x = {L} · {=p/q:2} / ({=p/q:2} + 1) = {x:1} cm."],
          ["Ist der Schirm x von der ersten Lampe entfernt, so ist er {L} − x von der zweiten entfernt.", "Gleiche Beleuchtungsstärke: {I1} / x² = {I2} / ({L} − x)² ⇒ x / ({L} − x) = √({I1} / {I2}) = {=p/q:2}.", "x = {L} · {=p/q:2} / ({=p/q:2} + 1) = {x:1} cm."]),
      },
      { // 3: tavandaki lamba; masadaki kitaba eğik gelen ışık
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 100 / Math.max(v.h, v.x), xl = 70, yt = 150, yl = yt - v.h * k, xb = xl + v.x * k;
          s.add(f.rect(20, yt, 300, 6, "obj"), f.line(xl, 8, xl, yl - 8, "thin"), f.circle(xl, yl, 7, "lamp"), f.dashed(xl, yl + 7, xl, yt), f.dashed(xl + 5, yl + 5, xb, yt - 6),
            f.rect(xb - 14, yt - 6, 28, 6, "opaque"), f.text(xb, yt - 18, f.t({ tr: "kitap", en: "book", de: "Buch" }), { size: 11, cls: "mut", halo: true }),
            f.text(xl + 12, yl - 12, f.$("I") + " cd", { a: "start", halo: true }), f.dimV(xl - 22, yl, yt, f.$("h") + " m", true), f.dimH(xl, xb, 176, f.$("x") + " m", true),
            f.text((xl + xb) / 2 + 10, (yl + yt) / 2 - 10, f.$("d") + " m", { a: "start", cls: "mut", halo: true }));
          return s;
        },
        vars: { g: { values: [1, 2, 3, 4, 5, 6] }, h: "pick(g, 3, 4, 0.6, 0.8, 1.2, 1.6)", x: "pick(g, 4, 3, 0.8, 0.6, 1.6, 1.2)", d: "pick(g, 5, 5, 1, 1, 2, 2)", I: { values: [125, 250, 500, 1000] }, E: "I * h / (d * d * d)" },
        where: [],
        answer: "E", decimals: 2, unit: "lx",
        distractors: ["I / (d * d)", "I / (h * h)", "I * h / (d * d)", "I * x / (d * d * d)", "I / (x * x)", "I * h / (d * d * d) / 2"],
        text: T(
          "Işık şiddeti {I} cd olan noktasal bir lamba, yatay bir masanın {h} m yukarısında asılıdır. Masanın üzerinde, lambanın tam altındaki noktadan {x} m uzakta açık bir kitap duruyor. Kitabın bulunduğu yerde masanın aydınlanma şiddeti kaç lx'tür?",
          "A point lamp of {I} cd hangs {h} m above a horizontal table. An open book lies on the table {x} m from the point directly below the lamp. What is the illuminance of the table at the book, in lux?",
          "Eine punktförmige Lampe mit {I} cd hängt {h} m über einem waagerechten Tisch. Ein offenes Buch liegt {x} m vom Punkt direkt unter der Lampe entfernt. Wie groß ist die Beleuchtungsstärke des Tisches beim Buch, in Lux?"),
        steps: T(
          ["Lambanın kitaba uzaklığı: d = √({h}² + {x}²) = {d} m.", "Işınlar masaya eğik gelir; masanın normaliyle yaptıkları açı θ için cos θ = {h} / {d}.", "E = I · cos θ / d² = {I} · ({h} / {d}) / {d}² = {E:2} lx."],
          ["Lamp-to-book distance: d = √({h}² + {x}²) = {d} m.", "The rays reach the table obliquely; for the angle θ with the table's normal, cos θ = {h} / {d}.", "E = I · cos θ / d² = {I} · ({h} / {d}) / {d}² = {E:2} lx."],
          ["Abstand Lampe–Buch: d = √({h}² + {x}²) = {d} m.", "Die Strahlen treffen schräg auf; für den Winkel θ zum Lot gilt cos θ = {h} / {d}.", "E = I · cos θ / d² = {I} · ({h} / {d}) / {d}² = {E:2} lx."]),
      },
      { // 4: bitki yetiştirme lambası yükseltiliyor
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 130 / v.d2, yz = 176, y1 = yz - 20 - v.d1 * k, y2 = yz - 20 - v.d2 * k, cx = 150;
          const lamba = (y, c) => f.poly([[cx - 24, y], [cx + 24, y], [cx + 12, y - 12], [cx - 12, y - 12]], c) + f.circle(cx, y + 4, 4, "lamp");
          s.add(f.ground(30, 310, yz), f.poly([[cx - 16, yz - 20], [cx + 16, yz - 20], [cx + 11, yz], [cx - 11, yz]]), f.line(cx, yz - 20, cx, yz - 38), f.circle(cx - 8, yz - 38, 5, "obj"), f.circle(cx + 8, yz - 40, 5, "obj"),
            lamba(y2, "ghost"), lamba(y1, "obj"), f.dashed(cx, y1 + 4, cx, yz - 20),
            f.dimV(cx - 56, y1 + 4, yz - 20, f.$("d1") + " m", true), f.dimV(cx + 56, y2 + 4, yz - 20, f.$("d2") + " m", false),
            f.text(cx + 100, (y1 + yz) / 2, f.$("E1") + " lx", { a: "start", halo: true }));
          return s;
        },
        vars: { i: { values: [1, 2, 3, 4, 5] }, d1: "pick(i, 0.5, 0.4, 0.3, 0.6, 0.5)", d2: "pick(i, 1.5, 0.6, 0.9, 0.8, 0.75)", E1: { values: [360, 720, 900, 1440] }, E2: "E1 * d1 * d1 / (d2 * d2)" },
        where: [],
        answer: "E2", decimals: 2, unit: "lx",
        distractors: ["E1 * d1 / d2", "E1 * d2 * d2 / (d1 * d1)", "E1 / 2", "E1 * d1 * d1 * d1 / (d2 * d2 * d2)", "E1 - E1 * d1 / d2", "E1 * (d2 - d1) / d2"],
        text: T(
          "Bir bitki yetiştirme lambasının ampulü, saksıdaki fidenin {d1} m yukarısındayken fidenin yaprakları {E1} lx ile aydınlanıyor. Lamba, ampul fidenin tam üstünde kalacak biçimde {d2} m yüksekliğe çıkarılırsa yaprakların aydınlanma şiddeti kaç lx olur? (Ampul noktasal kaynak kabul edilecek.)",
          "With its bulb {d1} m above a potted seedling, a grow lamp gives the leaves an illuminance of {E1} lx. The lamp is raised so that the bulb, still directly above the seedling, is {d2} m above it. What is the new illuminance of the leaves, in lux? (Treat the bulb as a point source.)",
          "Eine Pflanzenlampe beleuchtet die Blätter eines Setzlings im Topf mit {E1} lx, wenn die Glühbirne {d1} m darüber ist. Die Lampe wird so angehoben, dass die Birne weiterhin senkrecht über dem Setzling {d2} m hoch ist. Wie groß ist die neue Beleuchtungsstärke der Blätter in Lux? (Birne als punktförmig annehmen.)"),
        steps: T(
          ["Dik gelen ışıkta E = I / d²; I sabit olduğundan E · d² sabittir.", "Lambanın ışık şiddeti: I = {E1} · {d1}² = {=E1*d1*d1:2} cd.", "Yeni aydınlanma: E₂ = {=E1*d1*d1:2} / {d2}² = {E2:1} lx."],
          ["For perpendicular light E = I / d²; I is constant, so E · d² is constant.", "Luminous intensity of the lamp: I = {E1} · {d1}² = {=E1*d1*d1:2} cd.", "New illuminance: E₂ = {=E1*d1*d1:2} / {d2}² = {E2:1} lx."],
          ["Bei senkrechtem Lichteinfall gilt E = I / d²; I ist konstant, also auch E · d².", "Lichtstärke der Lampe: I = {E1} · {d1}² = {=E1*d1*d1:2} cd.", "Neue Beleuchtungsstärke: E₂ = {=E1*d1*d1:2} / {d2}² = {E2:1} lx."]),
      },
      { // 5: çizim masası; gereken aydınlanma için en büyük yükseklik
        figure: (v, f) => {
          const s = f.svg(340, 200), k = 110 / 2, yt = 170, yl = yt - 18 - v.d * k, cx = 150;
          s.add(f.poly([[60, yt - 18], [250, yt - 18], [270, yt - 6], [40, yt - 6]], "obj"), f.line(60, yt - 6, 60, yt + 14), f.line(250, yt - 6, 250, yt + 14),
            f.rect(cx - 30, yt - 22, 60, 4, "opaque"), f.circle(cx, yl, 7, "lamp"), f.line(cx, 6, cx, yl - 7, "thin"), f.dashed(cx, yl + 7, cx, yt - 22),
            f.text(cx + 12, yl - 2, f.$("I") + " cd", { a: "start", halo: true }), f.dimV(cx - 50, yl, yt - 22, "d = ?", true), f.text(cx + 110, yt - 40, "E ≥ " + f.$("E") + " lx", { a: "middle", cls: "b", halo: true }),
            f.text(cx, yt + 12, f.t({ tr: "çizim masası", en: "drawing table", de: "Zeichentisch" }), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        vars: { d: { values: [0.5, 0.8, 1, 1.2, 1.5, 2] }, E: { values: [100, 200, 250, 400] }, I: "E * d * d" },
        where: [],
        answer: "d", decimals: 2, unit: "m",
        distractors: ["I / E", "d * d", "sqrt(2 * I / E)", "d / 2", "2 * d", "sqrt(I / (2 * E))"],
        text: T(
          "Bir mimar, çizim yaptığı masanın aydınlanma şiddetinin en az {E} lx olmasını istiyor. Kullanacağı noktasal lambanın ışık şiddeti {I} cd'dir ve lamba masanın tam üstüne asılacaktır. Lamba masadan en fazla kaç m yükseğe asılabilir?",
          "An architect wants the illuminance of the drawing table to be at least {E} lx. The point lamp to be used has a luminous intensity of {I} cd and will hang directly above the table. At most how high above the table, in m, can the lamp hang?",
          "Ein Architekt möchte auf seinem Zeichentisch mindestens {E} lx. Die punktförmige Lampe hat {I} cd und wird senkrecht über dem Tisch aufgehängt. Wie hoch über dem Tisch darf sie höchstens hängen, in m?"),
        steps: T(
          ["Lambanın tam altındaki noktada E = I / d²; d büyüdükçe E azalır.", "Sınır durumda {E} = {I} / d² ⇒ d² = {I} / {E} = {=I/E:2}.", "d = √{=I/E:2} = {d:2} m; daha yükseğe asılırsa aydınlanma {E} lx'in altına düşer."],
          ["Directly below the lamp E = I / d²; E decreases as d grows.", "At the limit {E} = {I} / d² ⇒ d² = {I} / {E} = {=I/E:2}.", "d = √{=I/E:2} = {d:2} m; any higher and the illuminance drops below {E} lx."],
          ["Direkt unter der Lampe gilt E = I / d²; mit wachsendem d sinkt E.", "Im Grenzfall {E} = {I} / d² ⇒ d² = {I} / {E} = {=I/E:2}.", "d = √{=I/E:2} = {d:2} m; höher, und die Beleuchtungsstärke fällt unter {E} lx."]),
      },
    ],
  });

  add({
    id: "fiz10-dalga-hiz", topic: "dalga", grade: 10, level: 1,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: { n: { values: [5, 10, 20, 40] }, t: { values: [1, 2, 4, 5] }, lam: { values: [2, 4, 5, 10] }, f: "n / t" },
    where: "f == round(f)",
    answer: "lam * n / t", unit: "cm/s",
    distractors: ["lam * t / n", "n / t", "lam / t", "lam * n"],
    text: T(
      "Bir dalga kaynağı {t} saniyede {n} tam dalga üretiyor. Oluşan dalgaların dalga boyu {lam} cm olduğuna göre dalgaların yayılma hızı kaç cm/s'dir?",
      "A wave source produces {n} complete waves in {t} s. The wavelength is {lam} cm. What is the wave speed, in cm/s?",
      "Eine Wellenquelle erzeugt in {t} s {n} vollständige Wellen. Die Wellenlänge beträgt {lam} cm. Wie groß ist die Ausbreitungsgeschwindigkeit in cm/s?"),
    scenarios: [
      {}, // 1: dalga kaynağı (ana şablon)
      { // 2: dalga tankında titreşen çubuk
        text: T(
          "Bir dalga tankında titreşen çubuk, suda {t} saniyede {n} tam dalga oluşturuyor. Ardışık iki dalga tepesi arası {lam} cm olduğuna göre dalgaların su yüzeyindeki yayılma hızı kaç cm/s'dir?",
          "A vibrating rod in a ripple tank makes {n} complete waves in {t} s. The distance between two successive crests is {lam} cm. What is the wave speed on the water surface, in cm/s?",
          "Ein schwingender Stab in einer Wellenwanne erzeugt in {t} s {n} vollständige Wellen. Der Abstand zweier aufeinanderfolgender Wellenberge beträgt {lam} cm. Wie groß ist die Wellengeschwindigkeit in cm/s?"),
      },
      { // 3: ip dalgası
        text: T(
          "Bir ipin ucu elle {t} saniyede {n} kez tam olarak aşağı yukarı sallandığında ip boyunca ilerleyen dalgaların dalga boyu {lam} cm oluyor. Dalgaların ip üzerindeki hızı kaç cm/s'dir?",
          "When the end of a rope is shaken up and down {n} full times in {t} s by hand, the waves travelling along the rope have a wavelength of {lam} cm. What is the wave speed on the rope, in cm/s?",
          "Wird das Ende eines Seils in {t} s genau {n}-mal vollständig auf und ab bewegt, haben die Wellen auf dem Seil eine Wellenlänge von {lam} cm. Wie groß ist die Wellengeschwindigkeit in cm/s?"),
      },
      { // 4: yay (slinky) üzerinde boyuna dalga
        text: T(
          "Uzun bir yayın bir ucu {t} saniyede {n} kez ileri geri itilip çekiliyor. Yayda oluşan sıkışma bölgeleri arasındaki uzaklık {lam} cm olduğuna göre dalganın yay boyunca yayılma hızı kaç cm/s'dir?",
          "One end of a long spring is pushed and pulled {n} times in {t} s. The distance between neighbouring compressions is {lam} cm. What is the speed of the wave along the spring, in cm/s?",
          "Ein Ende einer langen Feder wird in {t} s {n}-mal vor und zurück bewegt. Der Abstand benachbarter Verdichtungen beträgt {lam} cm. Wie groß ist die Ausbreitungsgeschwindigkeit der Welle in cm/s?"),
      },
      { // 5: kıyıya ulaşan dalgalar (model)
        text: T(
          "Bir deniz modeli deneyinde kıyıya {t} saniyede {n} dalga tepesi ulaşıyor. Birbirini izleyen iki tepe arasındaki uzaklık {lam} cm'dir. Dalgaların yayılma hızı kaç cm/s'dir?",
          "In a sea model experiment, {n} wave crests reach the shore in {t} s. The distance between two successive crests is {lam} cm. What is the speed of the waves, in cm/s?",
          "In einem Meeresmodell erreichen in {t} s {n} Wellenberge das Ufer. Der Abstand zweier aufeinanderfolgender Wellenberge beträgt {lam} cm. Wie groß ist die Wellengeschwindigkeit in cm/s?"),
      },
    ],
  });

  add({
    id: "fiz10-ses-dalgaboyu", topic: "dalga", grade: 10, level: 1,
    vars: { f: { values: [85, 170, 340, 680, 850, 1700] } },
    answer: "340 / f", decimals: 2, unit: "m",
    distractors: ["f / 340", "340 * f / 1000", "170 / f", "680 / f"],
    text: T(
      "Frekansı {f} Hz olan bir ses dalgasının havadaki dalga boyu kaç m'dir? (Sesin havadaki hızı 340 m/s)",
      "What is the wavelength in air of a sound wave with a frequency of {f} Hz, in metres? (Speed of sound in air 340 m/s)",
      "Wie groß ist die Wellenlänge einer Schallwelle mit {f} Hz in Luft, in Metern? (Schallgeschwindigkeit 340 m/s)"),
    scenarios: [
      {}, // 1: ses dalgası
      { // 2: diyapazon
        text: T("Bir diyapazon havada saniyede {f} kez titreşerek ses üretiyor. Bu sesin havadaki dalga boyu kaç m'dir? (Sesin havadaki hızı 340 m/s)", "A tuning fork vibrates {f} times per second in air and produces a sound. What is the wavelength of this sound in air, in metres? (Speed of sound in air 340 m/s)", "Eine Stimmgabel schwingt in Luft {f}-mal pro Sekunde und erzeugt einen Ton. Wie groß ist die Wellenlänge dieses Tons in Luft, in Metern? (Schallgeschwindigkeit 340 m/s)"),
      },
      { // 3: hoparlör
        text: T("Bir hoparlör, konser alanına frekansı {f} Hz olan sabit bir ses yayıyor. Hoparlörden çıkan sesin havadaki dalga boyu kaç m'dir? (Sesin havadaki hızı 340 m/s)", "A loudspeaker at a concert site emits a steady sound of frequency {f} Hz. What is the wavelength of this sound in air, in metres? (Speed of sound in air 340 m/s)", "Ein Lautsprecher auf einem Konzertgelände sendet einen gleichmäßigen Ton mit {f} Hz aus. Wie groß ist die Wellenlänge in Luft, in Metern? (Schallgeschwindigkeit 340 m/s)"),
      },
      { // 4: ambulans sireni
        text: T("Duran bir ambulansın sirenindeki ses kaynağı {f} Hz frekansla titreşiyor. Sirenin sesinin havadaki dalga boyu kaç m'dir? (Sesin havadaki hızı 340 m/s)", "The sound source in the siren of a stationary ambulance vibrates at {f} Hz. What is the wavelength of the siren's sound in air, in metres? (Speed of sound in air 340 m/s)", "Die Schallquelle der Sirene eines stehenden Krankenwagens schwingt mit {f} Hz. Wie groß ist die Wellenlänge des Sirenentons in Luft, in Metern? (Schallgeschwindigkeit 340 m/s)"),
      },
      { // 5: flüt / org borusu
        text: T("Bir müzisyen flütle frekansı {f} Hz olan bir nota çalıyor. Bu notanın havadaki dalga boyu kaç m'dir? (Sesin havadaki hızı 340 m/s)", "A musician plays a note of frequency {f} Hz on a flute. What is the wavelength of this note in air, in metres? (Speed of sound in air 340 m/s)", "Eine Musikerin spielt auf der Flöte einen Ton mit {f} Hz. Wie groß ist die Wellenlänge dieses Tons in Luft, in Metern? (Schallgeschwindigkeit 340 m/s)"),
      },
    ],
  });

  QB.solve({
    "fiz9-isi-buz-erime": {
      tr: ["İki aşama vardır: önce buz 0 °C'de erir (sıcaklık değişmez), sonra oluşan su ısınır.", "Erime: Q₁ = m · L = {m} · 80 = {=m*80} cal.", "Isınma: Q₂ = m · c · ΔT = {m} · 1 · ({T2} − 0) = {=m*T2} cal.", "Toplam: Q = {=m*80} + {=m*T2} = {=m*80+m*T2} cal."],
      en: ["Two stages: first the ice melts at 0 °C (temperature constant), then the water warms up.", "Melting: Q₁ = m · L = {m} · 80 = {=m*80} cal.", "Warming: Q₂ = m · c · ΔT = {m} · 1 · ({T2} − 0) = {=m*T2} cal.", "Total: Q = {=m*80} + {=m*T2} = {=m*80+m*T2} cal."],
      de: ["Zwei Schritte: Zuerst schmilzt das Eis bei 0 °C (Temperatur konstant), dann wird das Wasser erwärmt.", "Schmelzen: Q₁ = m · L = {m} · 80 = {=m*80} cal.", "Erwärmen: Q₂ = m · c · ΔT = {m} · 1 · ({T2} − 0) = {=m*T2} cal.", "Gesamt: Q = {=m*80} + {=m*T2} = {=m*80+m*T2} cal."],
    },
    "fiz9-genlesme": {
      tr: ["Boyca uzama: ΔL = L₀ · α · ΔT.", "ΔL = {L0} m · {k}·10<sup>−5</sup> · {dT} = {=L0*k*dT/100000:5} m.", "1 m = 1000 mm olduğundan ΔL = {=L0*k*dT/100000:5} · 1000 = {dL} mm."],
      en: ["Linear expansion: ΔL = L₀ · α · ΔT.", "ΔL = {L0} m · {k}·10<sup>−5</sup> · {dT} = {=L0*k*dT/100000:5} m.", "Since 1 m = 1000 mm, ΔL = {=L0*k*dT/100000:5} · 1000 = {dL} mm."],
      de: ["Längenausdehnung: ΔL = L₀ · α · ΔT.", "ΔL = {L0} m · {k}·10<sup>−5</sup> · {dT} = {=L0*k*dT/100000:5} m.", "Wegen 1 m = 1000 mm ist ΔL = {=L0*k*dT/100000:5} · 1000 = {dL} mm."],
    },
    "fiz10-elektrik-guc": {
      tr: ["Elektriksel güç: P = V · I; Ohm yasasıyla I = V / R yazılırsa P = V² / R.", "Akım: I = {V} / {R} = {=V/R:2} A.", "P = {V}² / {R} = {=V*V} / {R} = {P} W."],
      en: ["Electrical power: P = V · I; with Ohm's law I = V / R this gives P = V² / R.", "Current: I = {V} / {R} = {=V/R:2} A.", "P = {V}² / {R} = {=V*V} / {R} = {P} W."],
      de: ["Elektrische Leistung: P = U · I; mit I = U / R folgt P = U² / R.", "Strom: I = {V} / {R} = {=V/R:2} A.", "P = {V}² / {R} = {=V*V} / {R} = {P} W."],
    },
    "fiz10-lamba-parlaklik": {
      tr: ["Lambanın parlaklığı harcadığı güçle orantılıdır.", "L ∥ M: R<sub>p</sub> = {RL} · {RM} / ({RL} + {RM}) = {=Rp:2} Ω; R<sub>eş</sub> = {RK} + {=Rp:2} = {=RK+Rp:2} Ω.", "Ana akım (K'den geçen): I = {V} / {=RK+Rp:2} = {=I:2} A; paralel kolun gerilimi V<sub>p</sub> = {=I:2} · {=Rp:2} = {=Vp:2} V.", "P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W; P<sub>L</sub> = V<sub>p</sub>² / R<sub>L</sub> = {=Vp*Vp/RL:2} W; P<sub>M</sub> = V<sub>p</sub>² / R<sub>M</sub> = {=Vp*Vp/RM:2} W.", "Paralel kollarda gerilim aynı olduğundan direnci küçük olan lamba daha parlak yanar."],
      en: ["A lamp's brightness is proportional to its power.", "L ∥ M: R<sub>p</sub> = {RL} · {RM} / ({RL} + {RM}) = {=Rp:2} Ω; R<sub>eq</sub> = {RK} + {=Rp:2} = {=RK+Rp:2} Ω.", "Main current (through K): I = {V} / {=RK+Rp:2} = {=I:2} A; voltage across the parallel pair V<sub>p</sub> = {=I:2} · {=Rp:2} = {=Vp:2} V.", "P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W; P<sub>L</sub> = V<sub>p</sub>² / R<sub>L</sub> = {=Vp*Vp/RL:2} W; P<sub>M</sub> = V<sub>p</sub>² / R<sub>M</sub> = {=Vp*Vp/RM:2} W.", "In parallel the voltage is the same, so the lamp with the smaller resistance is brighter."],
      de: ["Die Helligkeit einer Lampe ist proportional zu ihrer Leistung.", "L ∥ M: R<sub>p</sub> = {RL} · {RM} / ({RL} + {RM}) = {=Rp:2} Ω; R<sub>ges</sub> = {RK} + {=Rp:2} = {=RK+Rp:2} Ω.", "Hauptstrom (durch K): I = {V} / {=RK+Rp:2} = {=I:2} A; Spannung an der Parallelgruppe U<sub>p</sub> = {=I:2} · {=Rp:2} = {=Vp:2} V.", "P<sub>K</sub> = I² · R<sub>K</sub> = {=I*I*RK:2} W; P<sub>L</sub> = U<sub>p</sub>² / R<sub>L</sub> = {=Vp*Vp/RL:2} W; P<sub>M</sub> = U<sub>p</sub>² / R<sub>M</sub> = {=Vp*Vp/RM:2} W.", "Parallel liegt dieselbe Spannung an; die Lampe mit dem kleineren Widerstand leuchtet heller."],
    },
    "fiz10-uretec-seri": {
      tr: ["Seri bağlı üreteçlerde emk'lar ve iç dirençler toplanır.", "Toplam emk: {n} · {e} = {=n*e} V; toplam iç direnç: {n} · {r} = {=n*r} Ω.", "Devrenin toplam direnci: {R} + {=n*r} = {=R+n*r} Ω.", "I = {=n*e} / {=R+n*r} = {I} A."],
      en: ["For cells in series, the emfs and internal resistances add.", "Total emf: {n} · {e} = {=n*e} V; total internal resistance: {n} · {r} = {=n*r} Ω.", "Total circuit resistance: {R} + {=n*r} = {=R+n*r} Ω.", "I = {=n*e} / {=R+n*r} = {I} A."],
      de: ["In Reihe addieren sich Quellenspannungen und Innenwiderstände.", "Gesamtspannung: {n} · {e} = {=n*e} V; gesamter Innenwiderstand: {n} · {r} = {=n*r} Ω.", "Gesamtwiderstand: {R} + {=n*r} = {=R+n*r} Ω.", "I = {=n*e} / {=R+n*r} = {I} A."],
    },
    "fiz10-manometre": {
      tr: ["Cıvanın içinde aynı yatay düzlemdeki noktalarda basınç eşittir. Alçakta kalan cıva yüzeyinin hizasını referans alalım.", "{if:up|Açık koldaki cıva {h} cm daha yüksekte: gazın basıncı hem açık hava basıncını hem de {h} cm'lik cıva sütununu dengeler.|Açık koldaki cıva {h} cm daha aşağıda: gaz tarafındaki cıva sütunu yukarıda kalır, gazın basıncı açık hava basıncından {h} cmHg küçüktür.}", "P<sub>gaz</sub> = {P0} {if:up|+|−} {h} = {=P0+if(up, h, -h)} cmHg."],
      en: ["Points at the same level in the mercury have equal pressure. Use the level of the lower mercury surface as reference.", "{if:up|The mercury in the open arm is {h} cm higher: the gas balances the air pressure plus a {h} cm mercury column.|The mercury in the open arm is {h} cm lower: the column is on the gas side, so the gas pressure is {h} cmHg less than atmospheric.}", "P<sub>gas</sub> = {P0} {if:up|+|−} {h} = {=P0+if(up, h, -h)} cmHg."],
      de: ["Im Quecksilber herrscht auf gleicher Höhe gleicher Druck. Bezugsebene ist die tiefer liegende Quecksilberoberfläche.", "{if:up|Im offenen Schenkel steht das Quecksilber {h} cm höher: Das Gas trägt den Luftdruck plus eine {h} cm hohe Quecksilbersäule.|Im offenen Schenkel steht es {h} cm tiefer: Die Säule liegt auf der Gasseite, der Gasdruck ist um {h} cmHg kleiner als der Luftdruck.}", "p<sub>Gas</sub> = {P0} {if:up|+|−} {h} = {=P0+if(up, h, -h)} cmHg."],
    },
    "fiz10-ayna-sayisi": {
      tr: ["Aralarında α açısı bulunan iki düz aynada (360/α tam sayı iken) görüntü sayısı: n = 360° / α − 1.", "n = 360 / {a} − 1 = {=360/a} − 1 = {=360/a-1}.", "Örnek kontrol: 90°'lik aynalarda 3 görüntü oluşur."],
      en: ["For two plane mirrors at angle α (when 360/α is a whole number) the number of images is n = 360° / α − 1.", "n = 360 / {a} − 1 = {=360/a} − 1 = {=360/a-1}.", "Quick check: mirrors at 90° give 3 images."],
      de: ["Zwei ebene Spiegel unter dem Winkel α (wenn 360/α ganzzahlig ist) erzeugen n = 360° / α − 1 Bilder.", "n = 360 / {a} − 1 = {=360/a} − 1 = {=360/a-1}.", "Probe: Spiegel unter 90° erzeugen 3 Bilder."],
    },
    "fiz10-cukur-ayna": {
      tr: ["Ayna denklemi: 1/f = 1/d<sub>c</sub> + 1/d<sub>g</sub> (d<sub>c</sub>: cismin, d<sub>g</sub>: görüntünün aynaya uzaklığı).", "1/d<sub>g</sub> = 1/{f} − 1/{u}.", "1/d<sub>g</sub> = 1/{v} → d<sub>g</sub> = {v} cm.", "{if:u > f|Cisim odak noktasının dışında olduğu için görüntü gerçek ve ters olur.|Cisim odakta ya da içinde olsaydı görüntü sanal olurdu.}"],
      en: ["Mirror equation: 1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub> (object and image distances from the mirror).", "1/d<sub>i</sub> = 1/{f} − 1/{u}.", "1/d<sub>i</sub> = 1/{v} → d<sub>i</sub> = {v} cm.", "{if:u > f|The object is beyond the focal point, so the image is real and inverted.|An object at or inside the focal point would give a virtual image.}"],
      de: ["Spiegelgleichung: 1/f = 1/g + 1/b (Gegenstands- und Bildweite).", "1/b = 1/{f} − 1/{u}.", "1/b = 1/{v} → b = {v} cm.", "{if:u > f|Der Gegenstand liegt außerhalb der Brennweite, das Bild ist reell und umgekehrt.|Innerhalb der Brennweite entstünde ein virtuelles Bild.}"],
    },
    "fiz10-mercek-boy": {
      tr: ["Mercek denklemi: 1/f = 1/d<sub>c</sub> + 1/d<sub>g</sub> → 1/d<sub>g</sub> = 1/{f} − 1/{u} = 1/{v}; d<sub>g</sub> = {v} cm.", "Büyütme: h<sub>g</sub> / h<sub>c</sub> = d<sub>g</sub> / d<sub>c</sub> = {v} / {u}.", "h<sub>g</sub> = {h} · {v} / {u} = {=h*v/u:2} cm.", "Perdede oluştuğu için görüntü gerçek ve terstir."],
      en: ["Lens equation: 1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub> → 1/d<sub>i</sub> = 1/{f} − 1/{u} = 1/{v}; d<sub>i</sub> = {v} cm.", "Magnification: h<sub>i</sub> / h<sub>o</sub> = d<sub>i</sub> / d<sub>o</sub> = {v} / {u}.", "h<sub>i</sub> = {h} · {v} / {u} = {=h*v/u:2} cm.", "It forms on a screen, so the image is real and inverted."],
      de: ["Linsengleichung: 1/f = 1/g + 1/b → 1/b = 1/{f} − 1/{u} = 1/{v}; b = {v} cm.", "Abbildungsmaßstab: B / G = b / g = {v} / {u}.", "B = {h} · {v} / {u} = {=h*v/u:2} cm.", "Das Bild entsteht auf dem Schirm, ist also reell und umgekehrt."],
    },
    "fiz10-kirilma-snell": {
      tr: ["Snell yasası: n₁ · sin θ₁ = n₂ · sin θ₂.", "{n1} · sin {a1}° = n · sin {a2}° → {n1} · {s1} = n · {s2}.", "n = {n1} · {s1} / {s2} = {=n1*s1} / {s2} = {n:2}.", "Işık normale yaklaştı ({a2}° < {a1}°); demek ki ikinci ortam daha yoğundur ve n > {n1} bulunması beklenir."],
      en: ["Snell's law: n₁ · sin θ₁ = n₂ · sin θ₂.", "{n1} · sin {a1}° = n · sin {a2}° → {n1} · {s1} = n · {s2}.", "n = {n1} · {s1} / {s2} = {=n1*s1} / {s2} = {n:2}.", "The light bends towards the normal ({a2}° < {a1}°), so the second medium is optically denser and n > {n1} as expected."],
      de: ["Brechungsgesetz: n₁ · sin α = n₂ · sin β.", "{n1} · sin {a1}° = n · sin {a2}° → {n1} · {s1} = n · {s2}.", "n = {n1} · {s1} / {s2} = {=n1*s1} / {s2} = {n:2}.", "Das Licht wird zum Lot hin gebrochen ({a2}° < {a1}°); das zweite Medium ist optisch dichter, also n > {n1}."],
    },
    "fiz10-aydinlanma": {
      tr: ["Noktasal kaynağın dik yüzeyde oluşturduğu aydınlanma: E = I / d² (uzaklığın karesiyle ters orantılı).", "E = {I} / {d}² = {I} / {=d*d} = {E} lx."],
      en: ["Illuminance from a point source on a perpendicular surface: E = I / d² (inverse square law).", "E = {I} / {d}² = {I} / {=d*d} = {E} lx."],
      de: ["Beleuchtungsstärke einer Punktquelle auf einer senkrechten Fläche: E = I / d² (quadratisches Abstandsgesetz).", "E = {I} / {d}² = {I} / {=d*d} = {E} lx."],
    },
    "fiz10-dalga-hiz": {
      tr: ["Frekans: f = dalga sayısı / süre = {n} / {t} = {f} Hz.", "Yayılma hızı: v = λ · f = {lam} · {f} = {=lam*n/t} cm/s."],
      en: ["Frequency: f = number of waves / time = {n} / {t} = {f} Hz.", "Wave speed: v = λ · f = {lam} · {f} = {=lam*n/t} cm/s."],
      de: ["Frequenz: f = Anzahl der Wellen / Zeit = {n} / {t} = {f} Hz.", "Ausbreitungsgeschwindigkeit: v = λ · f = {lam} · {f} = {=lam*n/t} cm/s."],
    },
    "fiz10-ses-dalgaboyu": {
      tr: ["Dalga denklemi: v = λ · f → λ = v / f.", "λ = 340 / {f} = {=340/f:2} m.", "Frekans arttıkça (ses inceldikçe) dalga boyu kısalır."],
      en: ["Wave equation: v = λ · f → λ = v / f.", "λ = 340 / {f} = {=340/f:2} m.", "The higher the frequency (pitch), the shorter the wavelength."],
      de: ["Wellengleichung: v = λ · f → λ = v / f.", "λ = 340 / {f} = {=340/f:2} m.", "Je höher die Frequenz (der Ton), desto kürzer die Wellenlänge."],
    },
  });
})();
