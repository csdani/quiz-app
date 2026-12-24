export default [
{rows:`
szív|a vért pumpálja a testben
tüdő|az oxigén felvétele és a szén-dioxid leadása
vese|a vér szűrése és a vizelet termelése
máj|az epe termelése és a méreganyagok lebontása
gyomor|a táplálék savas emésztése
vékonybél|a tápanyagok nagy részének felszívása
vastagbél|a víz visszaszívása és a széklet kialakítása
epehólyag|az epe tárolása
húgyhólyag|a vizelet tárolása
hasnyálmirigy|az inzulin és emésztőenzimek termelése
lép|az elöregedett vörösvérsejtek kiszűrése
csontvelő|a vérsejtek képzése
kisagy|a mozgás összehangolása és az egyensúly
pajzsmirigy|az anyagcsere sebességét szabályozó hormonok termelése
rekeszizom|a belégzés fő izma
gége|a hangképzés
nyelőcső|a falat továbbítása a gyomorba
dobhártya|a hanghullámok rezgéssé alakítása
retina|a fény érzékelése a szemben
szivárványhártya|a szembe jutó fény mennyiségének szabályozása
verejtékmirigy|a test hűtése
könnymirigy|a szem nedvesítése
`,ask:[['Mi a fő feladata: {0}?',1,'{0}: {1}.'],['Melyik testrész feladata: {1}?',0,'{0}: {1}.']]},
{rows:`
combcsont|láb
sípcsont|láb
szárkapocscsont|láb
térdkalács|láb
sarokcsont|láb
felkarcsont|kar
singcsont|kar
orsócsont|kar
kulcscsont|vállöv
lapocka|vállöv
szegycsont|mellkas
borda|mellkas
keresztcsont|gerinc
farokcsont|gerinc
atlasz (első nyakcsigolya)|gerinc
állkapocs|fej
járomcsont|fej
halántékcsont|fej
kengyel|fül
üllő|fül
kalapács|fül
`,ask:[['Hol található ez a csont az emberi testben: {0}?',1,'{0}: {1}.'],['Melyik csont található itt: {1}?',0,'{0}: {1}.']]},
{rows:`
inzulin|hasnyálmirigy
adrenalin|mellékvese
kortizol|mellékvese
tiroxin|pajzsmirigy
melatonin|tobozmirigy
növekedési hormon|agyalapi mirigy
tesztoszteron|here
progeszteron|petefészek
gasztrin|gyomor
`,ask:[['Hol termelődik elsősorban ez a hormon: {0}?',1,'{0}: {1}.'],['Melyik hormont termeli elsősorban: {1}?',0,'{0}: {1}.']]},
{rows:`
bicepsz|felkar
tricepsz|felkar
vádli|alszár
négyfejű combizom|comb
deltaizom|váll
rekeszizom|a mellkas és a hasüreg határa
nagy farizom|fenék
trapézizom|a hát felső része és a nyak
rágóizom|arc
`,ask:[['Hol található ez az izom: {0}?',1,'{0}: {1}.']]},
{rows:`
kardiológus|szív
dermatológus|bőr
nefrológus|vese
pulmonológus|tüdő
hepatológus|máj
oftalmológus|szem
neurológus|idegrendszer
hematológus|vér
gasztroenterológus|emésztőrendszer
ortopédus|mozgásszervek
urológus|húgyutak
fül-orr-gégész|fül, orr és torok
gyermekorvos|gyerekek betegségei
geriáter|idősek betegségei
pszichiáter|lelki betegségek
onkológus|daganatos betegségek
allergológus|allergiák
endokrinológus|hormonrendszer
`,ask:[['Mivel foglalkozik ez a szakorvos: {0}?',1,'{0}: {1}.'],['Melyik szakorvos területe: {1}?',0,'{0}: {1}.']]},
{rows:`
bárányhimlő|vírus
influenza|vírus
kanyaró|vírus
mumpsz|vírus
rubeola|vírus
Covid–19|vírus
veszettség|vírus
AIDS|vírus
tuberkulózis|baktérium
kolera|baktérium
pestis|baktérium
tetanusz|baktérium
Lyme-kór|baktérium
skarlát|baktérium
szamárköhögés|baktérium
malária|egysejtű élősködő
toxoplazmózis|egysejtű élősködő
álomkór|egysejtű élősködő
lábgomba|gomba
szájpenész|gomba
`,ask:[['Mi okozza ezt a betegséget: {0}?',1,'{0} – kórokozója: {1}.'],['Melyik betegség kórokozója: {1}?',0,'{0} – kórokozója: {1}.']]},
{rows:`
anémia|vérszegénység
hipertónia|magas vérnyomás
hipotónia|alacsony vérnyomás
diabétesz|cukorbetegség
fraktúra|csonttörés
migrén|lüktető, gyakran féloldali fejfájás
inszomnia|álmatlanság
miópia|rövidlátás
rinitisz|orrnyálkahártya-gyulladás
hepatitisz|májgyulladás
artritisz|ízületi gyulladás
apnoé|légzéskimaradás
tachikardia|szapora szívverés
hipotermia|kihűlés
dehidratáció|kiszáradás
hematóma|vérömleny
amnézia|emlékezetkiesés
bronchitisz|hörghurut
obezitás|kóros elhízás
ödéma|vizenyő
`,ask:[['Mit jelent ez az orvosi kifejezés: {0}?',1,'{0}: {1}.'],['Mi az orvosi neve ennek: {1}?',0,'{0}: {1}.']]},
{rows:`
klausztrofóbia|bezártság
arachnofóbia|pókok
akrofóbia|magasság
agorafóbia|nyílt vagy zsúfolt terek
hidrofóbia|víz
xenofóbia|idegenek
pirofóbia|tűz
ofidiofóbia|kígyók
nyktofóbia|sötétség
coulrofóbia|klaunok
aviofóbia|repülés
kinofóbia|kutyák
ailurofóbia|macskák
triszkaidekafóbia|a 13-as szám
`,ask:[['Mitől fél, akinek ilyen fóbiája van: {0}?',1,'{0}: a félelem tárgya {1}.'],['Melyik fóbia tárgya ez: {1}?',0,'{0}: a félelem tárgya {1}.']]},
{quiz:`
Hány foga van egy felnőttnek a bölcsességfogakkal együtt?|32|28|30|36|Bölcsességfogak nélkül 28.
Hány tejfoga van egy kisgyereknek?|20|16|24|28|Hatéves kor körül kezdenek kihullani.
Hány pár bordája van általában az embernek?|12|10|11|14|Az utolsó két pár a lengőborda.
Hány nyakcsigolyája van az embernek?|7|5|8|12|Akárcsak a zsiráfnak.
Hány ujjperce van a hüvelykujjnak?|2|3|1|4|A többi ujjnak három van.
Melyik az emberi test legkisebb csontja?|Kengyel|Kalapács|Üllő|Orrcsont|A középfülben található.
Melyik szövet a legkeményebb az emberi testben?|Fogzománc|Csont|Porc|Köröm|Szinte teljes egészében ásványi anyagból áll.
Kb. hány liter vér van egy felnőtt testében?|5|2|8|10|A testtömeg nagyjából 7-8 százaléka.
Mi a vérnyomás mértékegysége a rendelőkben?|Higanymilliméter|Bar|Newton|Joule|A 120/80 számít szokásos értéknek.
Mennyi az egészséges ember átlagos testhőmérséklete?|Kb. 36,6 °C|Kb. 34,6 °C|Kb. 38,6 °C|Kb. 40 °C|38 °C felett már láz.
Kb. mennyi a nyugalmi pulzus egy egészséges felnőttnél?|60–100 percenként|20–40 percenként|120–160 percenként|180–200 percenként|Edzett sportolóknál ennél alacsonyabb is lehet.
Melyik érzékszervben van a csiga?|Fülben|Szemben|Orrban|Nyelvben|A csiga alakítja idegi jellé a hangot.
Hol található az egyensúlyérzékelés szerve?|A belső fülben|A szemben|Az orrban|A nyelven|A félkörös ívjáratok érzékelik a fej mozgását.
Melyik NEM az öt alapíz egyike?|Csípős|Umami|Keserű|Savanyú|A csípősség valójában fájdalom- és hőérzet.
Melyik íz az umami?|Húsleveshez hasonló, „ízletes”|Édes|Fanyar|Mentolos|Japán kutató írta le 1908-ban.
Melyik vércsoportú vérét adhatják szinte bárkinek vészhelyzetben?|0 Rh-negatív|AB Rh-pozitív|A Rh-pozitív|B Rh-negatív|Ezért univerzális donornak nevezik.
Ki fedezte fel az AB0-vércsoportrendszert?|Karl Landsteiner|Louis Pasteur|Robert Koch|Alexander Fleming|1930-ban Nobel-díjat kapott érte.
Melyik vérsejtek védenek a fertőzésektől?|Fehérvérsejtek|Vörösvérsejtek|Vérlemezkék|Hámsejtek|Az immunrendszer részei.
Mi segíti a vér alvadását?|Vérlemezkék|Vörösvérsejtek|Epe|Nyál|Sérüléskor dugót képeznek a seb helyén.
Melyik fém adja a hemoglobin oxigénkötő részét?|Vas|Réz|Cink|Magnézium|Ezért okozhat a vashiány vérszegénységet.
Mi szállítja a vért a szívtől a test felé?|Artériák|Vénák|Nyirokerek|Hörgők|A vénák a szív felé viszik.
Melyik a test legnagyobb artériája?|Aorta|Nyaki verőér|Combartéria|Tüdőverőér|A bal kamrából indul.
Melyik szívkamra fala a legvastagabb?|A bal kamráé|A jobb kamráé|A jobb pitvaré|A bal pitvaré|Ennek kell az egész testbe pumpálnia a vért.
Melyik tüdő a nagyobb?|A jobb|A bal|Egyformák|Életkor szerint változik|A bal oldalon a szívnek kell hely.
Hol cserélődnek a gázok a tüdőben?|A léghólyagocskákban|A légcsőben|A mellhártyában|A gégében|Több százmillió van belőlük.
Milyen sav van a gyomorban?|Sósav|Kénsav|Ecetsav|Citromsav|A nyálkahártya védi tőle a gyomorfalat.
Kb. milyen hosszú egy felnőtt vékonybele?|Több méter|50 centiméter|1 méter|20 méter|A vékonybél jóval hosszabb a vastagbélnél.
Hol kezdődik a keményítő emésztése?|A szájban|A gyomorban|A vastagbélben|A májban|A nyál enzimje, az amiláz bontja.
Melyik szerv képes jelentős mértékben újranőni?|Máj|Szív|Agy|Vese|Egy része eltávolítása után is visszanyerheti a tömegét.
Melyik agyfélteke irányítja általában a jobb kezet?|A bal|A jobb|Mindkettő egyformán|Egyik sem|Az idegpályák többsége kereszteződik.
Mi köti össze az izmot a csonttal?|Ín|Szalag|Porc|Ideg|A szalag csontot köt csonthoz.
Mi köt össze csontot csonttal?|Szalag|Ín|Izom|Ér|Ilyen például a térd keresztszalagja.
Melyik a test legerősebb ina?|Achilles-ín|Térdkalácsín|Bicepszín|Csuklóín|A vádlit a sarokcsonthoz rögzíti.
Mi adja a bőr színét?|Melanin|Keratin|Kollagén|Hemoglobin|Napfény hatására több termelődik belőle.
Miből áll a haj és a köröm?|Keratinból|Kollagénből|Kalciumból|Melaninból|A bőr felső rétegében is ez van.
Mi a bőr legfelső rétege?|Hám|Irha|Bőralja|Zsírszövet|Folyamatosan megújul.
Mit mér az EKG?|A szív elektromos működését|Az agy elektromos működését|A vércukorszintet|A tüdő térfogatát|Az agyi működést az EEG vizsgálja.
Mit vizsgálnak EEG-vel?|Az agyat|A szívet|A májat|A csontokat|Elektroencefalográfia.
Mit használ képalkotásra az MRI?|Mágneses teret|Röntgensugárzást|Ultrahangot|Gamma-sugárzást|A CT viszont röntgensugárral működik.
Mivel vizsgálják leggyakrabban a magzatot az anyaméhben?|Ultrahanggal|Röntgennel|CT-vel|EKG-val|A hanghullámok visszaverődéséből áll össze a kép.
Kb. hány hétig tart az emberi terhesség az utolsó menstruációtól számítva?|40|36|44|30|Nagyjából kilenc hónap.
Melyik nemi kromoszómái vannak általában a férfiaknak?|XY|XX|YY|X0|A nőknek általában XX.
Melyik vitamin segíti elsősorban a véralvadást?|K-vitamin|C-vitamin|A-vitamin|B12-vitamin|Zöld leveles zöldségekben sok van belőle.
Melyik vitamin hiánya okozhat angolkórt?|D-vitamin|C-vitamin|K-vitamin|E-vitamin|A csontok meglágyulnak tőle.
Melyik ásványi anyag a csontok fő alkotója?|Kalcium|Vas|Jód|Nátrium|A foszforral együtt adja a csont szilárdságát.
Melyik elem hiánya okozhat golyvát?|Jód|Vas|Kalcium|Kálium|A pajzsmirigynek kell a hormonok előállításához.
Mi a csuklás oka?|A rekeszizom görcsös összehúzódása|A gyomor remegése|A hangszál gyulladása|A tüdő görcse|A hangrés hirtelen záródása adja a hangját.
Hol van az emberi testben az Ádámcsutka?|A nyakon|A térden|A könyökön|A vállon|A pajzsporc előrenyúló része.
Melyik testrész a „tenar”?|A hüvelykujj alatti tenyérpárna|A sarok|A könyökhajlat|A tarkó|Izmai a hüvelykujjat mozgatják.
Mitől lesz libabőrös az ember?|A szőrmerevítő izmok összehúzódásától|A verejtékmirigyektől|A vér lehűlésétől|A bőr kiszáradásától|Az állatoknál a felborzolt szőr melegít.
Melyik életkorban a legtöbb csontja az embernek?|Újszülöttként|20 évesen|50 évesen|80 évesen|Később több csont összenő.
Melyik szerv használja fel a test energiájának kb. ötödét nyugalomban?|Agy|Szív|Tüdő|Gyomor|Pedig a testtömegnek csak kb. 2 százaléka.
Mit jelent az, ha valaki színtévesztő?|Bizonyos színeket nehezen különböztet meg|Semmilyen fényt nem lát|Csak éjszaka lát jól|Kettőslátása van|Leggyakoribb a vörös és a zöld tévesztése.
Mi a szemfenéki sárgafolt szerepe?|Az éleslátás|A sötétben látás|A könnytermelés|A szem mozgatása|Itt a legsűrűbbek a csapok.
Melyik sejtek teszik lehetővé a színlátást?|Csapok|Pálcikák|Vérlemezkék|Szőrsejtek|A pálcikák gyenge fényben működnek.
Hogy hívják az idegsejtet tudományos néven?|Neuron|Nefron|Oszteocita|Leukocita|A nefron a vese működési egysége.
Hogy hívják két idegsejt kapcsolódási helyét?|Szinapszis|Ganglion|Axon|Membrán|Az ingerületet többnyire vegyi anyagok viszik át.
`}
];
