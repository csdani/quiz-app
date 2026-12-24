export default [
{rows:`
telefon|Alexander Graham Bell
dinamit|Alfred Nobel
gőzgép (hatékony, külön kondenzátoros)|James Watt
golyóstoll|Bíró László
Rubik-kocka|Rubik Ernő
fonográf|Thomas Alva Edison
karburátor|Bánki Donát és Csonka János
dinamóelv|Jedlik Ányos
transzformátor|Déri, Bláthy és Zipernowsky
telefonhírmondó|Puskás Tivadar
holográfia|Gábor Dénes
rádió (drót nélküli távíró)|Guglielmo Marconi
mozdony (Rocket)|George Stephenson
motoros repülőgép|Wright fivérek
benzinmotoros automobil|Karl Benz
dízelmotor|Rudolf Diesel
könyvnyomtatás mozgatható fémbetűkkel Európában|Johannes Gutenberg
hőlégballon|Montgolfier fivérek
mozgókép-vetítés (cinématographe)|Lumière fivérek
villámhárító|Benjamin Franklin
elektromos elem|Alessandro Volta
távíró és jelrendszere|Samuel Morse
vakírás|Louis Braille
gyorsfagyasztott élelmiszer|Clarence Birdseye
World Wide Web|Tim Berners-Lee
penicillin|Alexander Fleming
mikrohullámú sütő|Percy Spencer
léghajó (merev vázú)|Ferdinand von Zeppelin
revolver|Samuel Colt
gumiabroncs (felfújható)|John Boyd Dunlop
a háztartásokban elterjedt varrógép|Isaac Singer
wankelmotor|Felix Wankel
`,ask:[['Kinek a nevéhez fűződik ez a találmány: {0}?',1,'{0} – {1}.'],['Mi fűződik ehhez a névhez: {1}?',0,'{0} – {1}.']]},
{rows:`
Könyvnyomtatás Európában|1450
Hőlégballon|1783
Fénykép|1826
Telefon|1876
Benz automobilja|1886
Rádiós átvitel|1895
Motoros repülőgép|1903
Penicillin|1928
Tranzisztor|1947
Az első mikroprocesszor|1971
Az első mobiltelefon-hívás|1973
Rubik-kocka|1974
World Wide Web|1989
Az első SMS|1992
DVD|1996
Wikipédia|2001
YouTube|2005
Az első iPhone|2007
Az első iPad|2010
ChatGPT|2022
`,ask:[['Melyik évhez kötjük ennek a megjelenését: {0}?',1,'{0}: {1}.',{near:1}]],order:{label:0,value:1,gap:3,min:'Melyik jelent meg a legkorábban?',max:'Melyik jelent meg a legkésőbb?'}},
{rows:`
Microsoft|Bill Gates és Paul Allen|Egyesült Államok
Apple|Steve Jobs, Steve Wozniak és Ronald Wayne|Egyesült Államok
Facebook|Mark Zuckerberg és társai|Egyesült Államok
Amazon|Jeff Bezos|Egyesült Államok
Google|Larry Page és Sergey Brin|Egyesült Államok
Wikipédia|Jimmy Wales és Larry Sanger|
Alibaba|Jack Ma és társai|Kína
Spotify|Daniel Ek és Martin Lorentzon|Svédország
Dell|Michael Dell|Egyesült Államok
IKEA|Ingvar Kamprad|Svédország
Samsung|I Bjongcshol|Dél-Korea
LG||Dél-Korea
Sony|Morita Akio és Ibuka Maszaru|Japán
Panasonic||Japán
Nintendo||Japán
Canon||Japán
Nokia||Finnország
Ericsson||Svédország
Philips||Hollandia
Siemens||Németország
Bosch|Robert Bosch|Németország
Huawei|Zsen Csengfej|Kína
Xiaomi||Kína
Lenovo||Kína
Acer||Tajvan
Asus||Tajvan
Dyson|James Dyson|
LEGO||Dánia
Prezi|Somlai-Fischer Ádám, Halácsy Péter és Árvai Péter|
`,ask:[['Kik vagy ki alapította ezt a céget vagy szolgáltatást: {0}?',1,'{0} – {1}.'],['Melyik országban alapították ezt a céget: {0}?',2,'{0} – {2}.'],['Melyik céget alapították ebben az országban: {2}?',0,'{0} – {2}.']]},
{rows:`
CPU|központi processzor
RAM|gyors munkamemória
GPU|grafikus processzor
SSD|mozgó alkatrész nélküli háttértár
USB|univerzális soros csatlakozó
GPS|műholdas helymeghatározás
VPN|virtuális magánhálózat
LED|fénykibocsátó dióda
PDF|hordozható dokumentumformátum
HTML|weboldalak leírónyelve
URL|webcím
NFC|rövid távú, érintéses adatátvitel
CSS|weboldalak megjelenését leíró nyelv
OCR|nyomtatott szöveg felismerése képről
BIOS|a számítógép indulását vezérlő alapprogram
AI|mesterséges intelligencia
IoT|a tárgyak (eszközök) internete
SIM|előfizetőt azonosító kártya a telefonban
`,ask:[['Mit takar ez a rövidítés: {0}?',1,'{0}: {1}.'],['Melyik rövidítés jelenti ezt: {1}?',0,'{0}: {1}.']]},
{rows:`
Python|Guido van Rossum
C++|Bjarne Stroustrup
Linux-kernel|Linus Torvalds
Java|James Gosling
JavaScript|Brendan Eich
Tetris|Alekszej Pazsitnov
Minecraft|Markus Persson
Super Mario|Mijamoto Sigeru
BASIC|Kemény János és Thomas Kurtz
C nyelv|Dennis Ritchie
PHP|Rasmus Lerdorf
Excel első változatai (fejlesztésvezetőként)|Charles Simonyi
`,ask:[['Kinek a nevéhez fűződik ez a szoftver, nyelv vagy játék: {0}?',1,'{0} – {1}.'],['Mi fűződik ehhez a szakemberhez: {1}?',0,'{0} – {1}.']]},
{rows:`
barométer|légnyomás
anemométer|szélsebesség
higrométer|páratartalom
tachométer|fordulatszám
szeizmográf|földrengés
ampermérő|áramerősség
manométer|folyadékok és gázok nyomása
hőmérő|hőmérséklet
decibelmérő|hangszint
Geiger–Müller-számláló|radioaktív sugárzás
kronométer|idő
magasságmérő (altiméter)|magasság
fotométer|fényerősség
`,ask:[['Mit mérünk ezzel az eszközzel: {0}?',1,'{0}: {1}.'],['Melyik eszközzel mérjük ezt: {1}?',0,'{0}: {1}.']]},
{quiz:`
Hány bitből áll egy bájt?|8|4|16|10|Egy bájt 256 különböző értéket vehet fel.
Melyik számrendszert használják a digitális számítógépek?|Kettest|Tízest|Nyolcast|Tizenkettest|Csak 0-kból és 1-esekből áll.
Mennyi 1010 kettes számrendszerben, tízesben kifejezve?|10|8|12|1010|8 + 2 = 10.
Milyen állat a Linux kabalája?|Pingvin|Róka|Elefánt|Teve|Tuxnak hívják.
Mi volt az internet amerikai elődje?|ARPANET|Ethernet|Telnet|Minitel|1969-ben indult.
Hány oldala van egy Rubik-kockának?|6|4|8|9|Kirakott állapotban mindegyik egyszínű.
Hány kis kockából áll látszólag a 3×3×3-as Rubik-kocka kívülről?|26|27|24|18|A közepén nincs huszonhetedik kocka, hanem a szerkezet.
Milyen kódolás a pontokból és vonásokból álló jelrendszer?|Morzekód|Braille-írás|ASCII|QR-kód|Az SOS jele: ··· ––– ···
Mi a QR-kód?|Kétdimenziós, gyorsan leolvasható kód|Vezeték nélküli hálózat|Fájlformátum|Jelszóvédelem|Japánban fejlesztették ki 1994-ben.
Melyik nyelvből ered a robot szó?|Csehből|Oroszból|Németből|Angolból|Karel Čapek R.U.R. című drámájából terjedt el.
Mi köti össze Budát és Pestet legrégebben állandó hídként?|Lánchíd|Margit híd|Szabadság híd|Erzsébet híd|1849-ben adták át.
Milyen anyagból készül a legtöbb mikrochip?|Szilíciumból|Rézből|Aranyból|Szénből|Innen a Szilícium-völgy neve is.
Melyik hálózati frekvencia szabványos Európában?|50 Hz|60 Hz|100 Hz|40 Hz|Észak-Amerikában 60 Hz.
Mennyi a névleges hálózati feszültség Magyarországon?|230 V|110 V|380 V|12 V|Az Egyesült Államokban 120 V.
Melyik energiaforrás nem megújuló?|Földgáz|Szélenergia|Napenergia|Vízenergia|Fosszilis energiahordozó.
Melyik magyar városban működik atomerőmű?|Paks|Tatabánya|Százhalombatta|Visonta|Az első blokk 1982-ben indult.
Mit alakít árammá a napelem?|Fényt|Hőt|Szelet|Hangot|A napkollektor ezzel szemben vizet melegít.
Hogy hívták a repülőt, amellyel Lindbergh átrepülte az Atlanti-óceánt?|Spirit of St. Louis|Enola Gay|Flyer|Concorde|1927-ben, egyedül, leszállás nélkül.
Mi volt a Concorde?|Szuperszonikus utasszállító|Űrrepülőgép|Tengeralattjáró|Gyorsvonat|2003-ban repült utoljára.
Melyik ország gyorsvonata a sinkanszen?|Japán|Kína|Dél-Korea|Franciaország|1964-ben indult el az első vonal.
Melyik ország gyorsvonata a TGV?|Franciaország|Spanyolország|Olaszország|Németország|Train à Grande Vitesse.
Melyik billentyűkombináció másol a legtöbb Windows-programban?|Ctrl+C|Ctrl+V|Ctrl+X|Ctrl+Z|A Ctrl+V beilleszt.
Mit csinál a legtöbb programban a Ctrl+Z?|Visszavonja az utolsó műveletet|Ment|Nyomtat|Bezárja a programot|Az újra végrehajtás gyakran Ctrl+Y.
Melyik fájlformátum hangfájl?|MP3|JPG|DOCX|PNG|A veszteséges tömörítés egyik fajtája.
Melyik fájlformátum kép?|PNG|MP3|WAV|TXT|Átlátszó hátteret is tud tárolni.
Mi a neve az Apple hangasszisztensének?|Siri|Alexa|Cortana|Bixby|Alexa az Amazoné.
Mi a neve az Amazon hangasszisztensének?|Alexa|Siri|Cortana|Bixby|Az Echo hangszórókban vált ismertté.
Melyik cég fejleszti az Android rendszert?|Google|Apple|Microsoft|Nokia|A Google 2005-ben vette meg az Android céget.
Melyik cég készíti a PlayStationt?|Sony|Microsoft|Nintendo|Sega|Az első modell 1994-ben jelent meg Japánban.
Melyik cég készíti az Xboxot?|Microsoft|Sony|Nintendo|Sega|2001 óta van a piacon.
Melyik sakkszámítógép győzte le Kaszparovot 1997-ben?|Deep Blue|AlphaGo|Watson|Stockfish|Az IBM fejlesztette.
Kit tartanak az első programozónak?|Ada Lovelace|Grace Hopper|Marie Curie|Hedy Lamarr|Charles Babbage analitikus gépéhez írt algoritmust.
Ki törte fel munkatársaival az Enigma kódját Angliában?|Alan Turing|Claude Shannon|Charles Babbage|John von Neumann|Bletchley Parkban dolgozott.
Mi a phishing?|Adathalászat|Vírusirtás|Titkosítás|Tömörítés|A csalók megbízható félnek adják ki magukat.
`},
{rows:`
Tim Berners-Lee|World Wide Web
Elon Musk|Tesla és SpaceX
Jack Dorsey|Twitter
Reed Hastings|Netflix
Travis Kalanick|Uber
Brian Chesky|Airbnb
Kevin Systrom|Instagram
Pavel Durov|Telegram
Sam Altman|OpenAI
`,ask:[['Mihez kötődik leginkább a neve: {0}?',1,'{0} – {1}.'],['Ki kötődik leginkább ehhez: {1}?',0,'{0} – {1}.']]},
{rows:`
kilobájt|ezer bájt
megabájt|egymillió bájt
gigabájt|egymilliárd bájt
terabájt|ezermilliárd bájt
`,ask:[['Kb. mennyi 1 {0}?',1,'1 {0}: kb. {1}.']]},
{quiz:`
Mit jelent a Wi-Fi hétköznapi értelemben?|Vezeték nélküli hálózat|Vezetékes telefon|Műholdas helymeghatározás|Rövidtávú fizetés|Az eszközök rádióhullámokkal kapcsolódnak.
Kiről vagy miről kapta a nevét a Bluetooth?|Egy viking királyról|Egy kék színű chipről|Egy fogorvosról|Egy városról|Kékfogú Harald egyesítette a dán törzseket.
Mi volt látható az Apple legelső, 1976-os logóján?|Newton egy almafa alatt|Szivárványos alma|Fehér alma|Egy körte|A harapott alma 1977-ben jelent meg.
Melyik cég fejlesztette a Windowst?|Microsoft|Apple|IBM|Google|Az első változat 1985-ben jelent meg.
Mi a laptop másik neve?|Notebook|Desktop|Tablet|Szerver|Az asztali gép a desktop.
Mi az e-mail-címekben lévő @ jel közkeletű magyar neve?|Kukac|Csiga|Majom|Kampó|Hivatalosabb olvasata: „at”.
Melyik billentyű törli a kurzor előtti karaktert?|Backspace|Delete|Enter|Tab|A Delete a kurzor utánit törli.
Hány betű van egymás mellett a „QWERTZ” elnevezésben?|6|5|7|8|A billentyűzet bal felső betűsoráról kapta a nevét.
Mi a különbség a magyar QWERTZ és az angol QWERTY kiosztás között?|A Z és az Y helye|Az A és az S helye|A számok hiánya|Nincs szóköz|A németben is QWERTZ a szokásos.
Mi a processzor sebességének szokásos mértékegysége?|Gigahertz|Gigabájt|Watt|Pixel|Az órajelet méri.
Mi a pixel?|A digitális kép legkisebb pontja|Egy fájlformátum|Memóriaegység|Vírusfajta|A 4K-s kép több mint 8 millió pixelből áll.
Hány pixel széles a Full HD kép?|1920|1280|3840|1024|Magassága 1080 képpont.
Mi a „tűzfal” a számítástechnikában?|A hálózati forgalmat szűrő védelem|Tűzálló géptok|Hűtőrendszer|Biztonsági mentés|Az illetéktelen hozzáférést akadályozza.
Mi a „cookie” az interneten?|A böngészőben tárolt kis adatfájl|Vírus|Reklámblokkoló|Levélmelléklet|A weboldal így ismeri fel a visszatérő látogatót.
Mi a zsarolóvírus célja?|Fájlok titkosítása váltságdíjért|Gyorsítás|Képernyővédés|Zenelejátszás|Rendszeres mentéssel csökkenthető a kár.
Mi a spam?|Kéretlen üzenet|Titkosított levél|Rövid videó|Hangüzenet|A név egy konzervhústól ered, a Monty Python egyik jelenete nyomán.
Melyik eszköz nyomtat tárgyakat rétegenként?|3D nyomtató|Lézernyomtató|Szkenner|Plotter|Gyakran műanyag szálból dolgozik.
Milyen akkumulátor van a legtöbb okostelefonban?|Lítiumion|Ólom-savas|Nikkel-kadmium|Cink-szén|Az autók indítóakkumulátora többnyire ólom-savas.
Melyik magyar cég volt híres izzólámpáiról?|Tungsram|Videoton|Orion|Ikarus|A volfrámszálas izzót itt fejlesztették.
Melyik magyar gyár készített autóbuszokat?|Ikarus|Videoton|Csepel Művek|Tungsram|A 200-as sorozat több tízezer példányban készült.
Melyik magyar cég készített tévéket Székesfehérváron?|Videoton|Orion|Tungsram|Ganz|Rádiókat és számítógépeket is gyártott.
Mit fejlesztett Bródy Imre?|Kriptontöltésű izzót|Helikoptert|Golyóstollat|Televíziót|A Tungsram kutatója volt.
Mit talált fel Bíró László?|A golyóstollat|A gyufát|A telefont|A fényképezőgépet|Angolul ma is „biro” a neve sok helyen.
Mit talált fel Irinyi János?|A zajtalan gyufát|A dinamót|A golyóstollat|A szódavizet|Diákként egy sikertelen kísérlet adta az ötletet.
Mit fejlesztett Asbóth Oszkár?|Helikoptert|Tengeralattjárót|Rakétát|Villamost|1928-ban emelkedett fel kísérleti gépe.
Mit talált fel Puskás Tivadar?|A telefonhírmondót|A telefont|A rádiót|A távírót|Budapesten 1893-ban indult el.
Kik voltak a transzformátor magyar feltalálói?|Déri, Bláthy és Zipernowsky|Jedlik, Irinyi és Bíró|Kandó, Bánki és Csonka|Neumann, Wigner és Teller|1885-ben szabadalmaztatták.
Mi fűződik Kandó Kálmán nevéhez?|A vasút villamosítása|A repülés|A fényképezés|A rádiózás|Fázisváltós villanymozdonyt tervezett.
Melyik műholdas helymeghatározó rendszert üzemelteti az Egyesült Államok?|GPS|Galileo|GLONASS|BeiDou|A Galileo az Európai Unióé.
Mi a Galileo az európai űrtechnikában?|Műholdas helymeghatározó rendszer|Űrállomás|Rakéta|Távcső|A GPS európai megfelelője.
Miből lesz az áram egy szélturbinában?|A szél mozgási energiájából|A levegő hőjéből|Napfényből|Villámokból|A lapátok generátort hajtanak.
Mi hajtja a gőzgépet?|Vízgőz nyomása|Szél|Elektromosság|Benzin robbanása|Az ipari forradalom kulcsgépe volt.
Melyik jármű halad mágneses lebegtetéssel?|Maglev vonat|Trolibusz|Sikló|Légpárnás hajó|Sanghajban is jár ilyen.
Mi a drón?|Pilóta nélküli légi jármű|Vitorlázó repülő|Hőlégballon|Műhold|Távirányítással vagy önállóan repül.
Mit mér a radar?|Tárgyak távolságát rádióhullámokkal|Hőmérsékletet|Hangerőt|Súlyt|A szonár hanghullámokkal működik.
Mire használják a szonárt?|Víz alatti tárgyak felderítésére|Időjárás-előrejelzésre|Telefonálásra|Vérnyomásmérésre|A tengeralattjárók is ezzel tájékozódnak.
Mi volt a neve a szovjet szuperszonikus utasszállítónak?|Tu–144|Il–62|An–2|MiG–21|Hamarabb szállt fel, mint a Concorde.
Mi az An–225 Mrija?|Óriási teherszállító repülőgép|Helikopter|Űrhajó|Tengeralattjáró|2022-ben, Ukrajnában semmisült meg.
Mi a legnagyobb utasszállító repülőgép?|Airbus A380|Boeing 747|Boeing 777|Airbus A350|Két teljes utasszintje van.
`}
];
