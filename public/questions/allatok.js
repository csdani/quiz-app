export default [
{rows:`
delfin|emlős
denevér|emlős
kék bálna|emlős
rozmár|emlős
vidra|emlős
hód|emlős
koala|emlős
narvál|emlős
manátusz|emlős
tobzoska|emlős
sün|emlős
kardszárnyú delfin|emlős
pingvin|madár
strucc|madár
emu|madár
kivi|madár
kolibri|madár
flamingó|madár
tukán|madár
pelikán|madár
krokodil|hüllő
teknős|hüllő
kaméleon|hüllő
gekkó|hüllő
leguán|hüllő
kobra|hüllő
anakonda|hüllő
komodói varánusz|hüllő
lábatlangyík|hüllő
szalamandra|kétéltű
tarajos gőte|kétéltű
axolotl|kétéltű
barlangi vakgőte|kétéltű
varangy|kétéltű
cápa|hal
csikóhal|hal
angolna|hal
rája|hal
harcsa|hal
murena|hal
polip|puhatestű
tintahal|puhatestű
éti csiga|puhatestű
osztriga|puhatestű
nautilusz|puhatestű
skorpió|pókszabású
kullancs|pókszabású
kaszáspók|pókszabású
tarantula|pókszabású
szitakötő|rovar
katicabogár|rovar
hangya|rovar
szúnyog|rovar
imádkozó sáska|rovar
tücsök|rovar
homár|rákféle
garnéla|rákféle
pincebogárka (ászka)|rákféle
languszta|rákféle
`,ask:[['Melyik csoportba tartozik ez az állat: {0}?',1,'Besorolása: {0} – {1}.'],['Melyik állat {1} ezek közül?',0,'Besorolása: {0} – {1}.']]},
{rows:`
kék bálna|140000
afrikai elefánt|6000
fehér orrszarvú|2200
zsiráf|1000
ló|500
szürke farkas|40
vörös róka|6
sün|0.8
mókus|0.35
házi egér|0.02
strucc|110
császárpingvin|30
tigris|190
borz|12
hermelin|0.2
kolibri|0.004
nílusi krokodil|400
kardszárnyú delfin|5000
`,order:{label:0,value:1,ratio:1.8,min:'Melyik állat a legkönnyebb kifejlett korában?',max:'Melyik állat a legnehezebb kifejlett korában?',noval:1}},
{rows:`
elefánt|660
zsiráf|450
szarvasmarha|283
juh|150
macska|65
nyúl|31
házi egér|20
sertés|114
ló|340
`,order:{label:0,value:1,ratio:1.3,min:'Melyik állatnak a legrövidebb a vemhessége?',max:'Melyik állatnak a leghosszabb a vemhessége?',unit:' nap'}},
{rows:`
ló|csikó
juh|bárány
kecske|gida
sertés|malac
szarvasmarha|borjú
tyúk|csibe
béka|ebihal
lepke|hernyó
légy|nyű
`,ask:[['Hogy hívjuk ennek az állatnak a kicsinyét vagy lárváját: {0}?',1,'{0} – {1}.'],['Melyik állat kicsinye vagy lárvája {a1}?',0,'{0} – {1}.']]},
{rows:`
juh|kos
ló|csődör
sertés|kan
kacsa|gácsér
lúd|gúnár
tyúk|kakas
kecske|bak
macska|kandúr
szarvasmarha|bika
`,ask:[['Hogy hívják ennek az állatnak a hímjét: {0}?',1,'A hím neve: {1}.'],['Melyik állat hímje {a1}?',0,'{0}: a hím neve {1}.']]},
{rows:`
vörös óriáskenguru|Ausztrália
koala|Ausztrália
vombat|Ausztrália
emu|Ausztrália
kacsacsőrű emlős|Ausztrália
erszényes ördög|Ausztrália
zsiráf|Afrika
nílusi víziló|Afrika
gorilla|Afrika
csimpánz|Afrika
okapi|Afrika
gnú|Afrika
szurikáta|Afrika
zebra|Afrika
fennec (sivatagi róka)|Afrika
óriáspanda|Ázsia
tigris|Ázsia
orangután|Ázsia
gibbon|Ázsia
jak|Ázsia
komodói varánusz|Ázsia
hópárduc|Ázsia
láma|Dél-Amerika
alpaka|Dél-Amerika
kapibara|Dél-Amerika
andoki kondor|Dél-Amerika
nagy hangyász|Dél-Amerika
prérikutya|Észak-Amerika
grizzly medve|Észak-Amerika
fehérfejű rétisas|Észak-Amerika
kanadai hód|Észak-Amerika
császárpingvin|Antarktisz
Weddell-fóka|Antarktisz
`,ask:[['Melyik földrészen él természetes élőhelyén: {0}?',1,'Őshazája: {0} – {1}.'],['Melyik állat őshonos itt: {1}?',0,'Őshazája: {0} – {1}.']]},
{rows:`
puli|Magyarország
komondor|Magyarország
vizsla (rövidszőrű, zsemlesárga)|Magyarország
csivava|Mexikó
dalmata|Horvátország
akita|Japán
siba inu|Japán
rottweiler|Németország
dobermann|Németország
német juhászkutya|Németország
csau csau|Kína
mopsz|Kína
border collie|Nagy-Britannia
yorkshire terrier|Nagy-Britannia
beagle|Nagy-Britannia
szamojéd|Oroszország
barzoj|Oroszország
basenji|Kongó
`,ask:[['Melyik országból származik ez a kutyafajta: {0}?',1,'{0}: {1}.']]},
{quiz:`
Hány lába van egy póknak?|8|6|10|12|A rovaroknak 6, a pókoknak 8 lábuk van.
Hány szíve van a polipnak?|3|1|2|5|Két szív a kopoltyúkat, egy a testet látja el vérrel.
Milyen színű a polip vére?|Kék|Piros|Zöld|Színtelen|A réztartalmú hemocianin miatt kék.
Melyik a leggyorsabb szárazföldi állat?|Gepárd|Antilop|Oroszlán|Strucc|Rövid távon óránként 100 kilométer körül is fut.
Melyik a leggyorsabb madár zuhanórepülésben?|Vándorsólyom|Szirti sas|Sarlósfecske|Albatrosz|300 km/h fölötti sebességet is elér.
Melyik a világ legnagyobb hala?|Cetcápa|Fehér cápa|Óriásrája|Tokhal|A kék bálna nagyobb, de az emlős.
Melyik a legnagyobb élő madár?|Strucc|Emu|Andoki kondor|Vándoralbatrosz|Repülni nem tud, futni annál jobban.
Melyik emlős tud aktívan repülni?|Denevér|Repülőmókus|Erszényes mókus|Maki|A repülőmókus csak siklik.
Melyik két emlőscsoport rak tojást?|Kacsacsőrű emlős és hangyászsün|Tatu és lajhár|Tobzoska és sün|Koala és vombat|Ők a kloákások.
Mivel táplálkozik elsősorban a koala?|Eukaliptuszlevéllel|Bambusszal|Rovarokkal|Gyümölcsökkel|Naponta akár 18–20 órát alszik.
Mivel táplálkozik elsősorban az óriáspanda?|Bambusszal|Eukaliptusszal|Hallal|Mézzel|Naponta több kilogrammot eszik belőle.
Hány csigolya van a zsiráf nyakában?|7|12|14|21|Ugyanannyi, mint az emberében.
Melyik állat ujjlenyomata hasonlít leginkább az emberéhez?|Koala|Mosómedve|Sün|Vidra|Még mikroszkóp alatt is nehéz megkülönböztetni.
Melyik állatnál hordja ki a hím a kicsinyeket?|Csikóhal|Pingvin|Delfin|Teknős|A hím csikóhal költőtáskájában fejlődnek az ikrák.
Hogyan tájékozódnak a denevérek a sötétben?|Ultrahanggal|Hőérzékeléssel|Szaglással|Mágneses térrel|Ezt echolokációnak nevezik.
Milyen színű a jegesmedve bőre a bundája alatt?|Fekete|Fehér|Rózsaszín|Szürke|A szőrszálai pedig áttetszők.
Melyik állat a méhkasban az egyetlen termékeny nőstény?|Méhkirálynő|Dolgozó|Here|Dajkaméh|A dolgozók is nőstények, de általában nem szaporodnak.
Mivé alakul a hernyó a bábállapot után?|Lepkévé|Bogárrá|Szitakötővé|Méhvé|Ez a teljes átalakulás.
Melyik állat a teve legközelebbi rokona ezek közül?|Láma|Ló|Zsiráf|Bivaly|A láma is a tevefélék családjába tartozik.
Hány púpja van a dromedárnak?|1|2|3|Nincs púpja|A kétpúpú teve neve baktrián.
Mit tárol a teve a púpjában?|Zsírt|Vizet|Levegőt|Izmot|A zsír energiatartalék.
Melyik madár rakja más madarak fészkébe a tojását?|Kakukk|Szarka|Rigó|Gólya|Ezt költésparazitizmusnak nevezik.
Melyik magyar madár tanyázik szívesen kéményen és villanyoszlopon?|Fehér gólya|Szürke gém|Nagy kócsag|Daru|A telet Afrikában tölti.
Mi a túzok?|Nagy testű madár|Hal|Rágcsáló|Kígyó|Az egyik legnehezebb röpképes madár, Magyarországon is él.
Melyik kígyó mérges Magyarországon?|Keresztes vipera|Vízisikló|Erdei sikló|Rézsikló|A másik honos mérges kígyó a rákosi vipera.
Melyik a világ legnagyobb rágcsálója?|Kapibara|Hód|Tarajos sül|Mormota|Tömege a 60 kilogrammot is elérheti.
Melyik állat alszik állva is?|Ló|Kutya|Macska|Nyúl|A mély alváshoz viszont a ló is lefekszik.
Melyik állat szarva valójában összetapadt keratinszálakból áll?|Orrszarvú|Szarvas|Elefánt|Rozmár|Ugyanaz az anyag, mint a körmünké.
Miből van az elefánt agyara?|Módosult metszőfogból|Csontból|Szaruból|Porcból|Anyaga az elefántcsont.
Melyik állat változtatja a színét hangulata szerint is?|Kaméleon|Leguán|Teknős|Krokodil|A színváltás hőszabályozásra és jelzésre szolgál.
`}
];
