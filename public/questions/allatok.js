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
`},
{rows:`
oroszlán|falka
méh|raj
hal|raj
ló|ménes
birka|nyáj
tehén|gulya
disznó|konda
farkas|falka
hangya|boly
`,ask:[['Hogy nevezzük a csoportját ennek az állatnak: {0}?',1,'{0}: {1}.']]},
{rows:`
kutya|ugat
macska|nyávog
ló|nyerít
szarvasmarha|bőg
sertés|röfög
kecske|mekeg
liba|gágog
kacsa|hápog
kakas|kukorékol
béka|brekeg
kígyó|sziszeg
veréb|csiripel
galamb|turbékol
varjú|károg
bagoly|huhog
méh|zümmög
farkas|üvölt
gólya|kelepel
elefánt|trombitál
`,ask:[['Milyen hangot ad ki: {0}?',1,'{0}: {1}.'],['Melyik állatra mondjuk, hogy {1}?',0,'{0}: {1}.']]},
{rows:`
pók|8
hangya|6
rák (tízlábú)|10
ló|4
kígyó|0
szúnyog|6
skorpió|8
strucc|2
méh|6
kullancs (kifejlett)|8
`,ask:[['Hány lába van általában: {0}?',1,'{0}: {1} láb.',{near:1}]]},
{rows:`
odú|harkály
vár (föld alatti járat)|nyúl
kaptár|méh
pókháló|pók
hangyaboly|hangya
kotorék|róka
vakondtúrás|vakond
`,ask:[['Melyik állat készíti vagy lakja: {0}?',1,'{0}: {1}.']]},
{quiz:`
Melyik a legnagyobb macskaféle?|Tigris|Oroszlán|Jaguár|Leopárd|A hím szibériai tigris a 200 kg-ot is jóval meghaladhatja.
Milyen nyelve van a zsiráfnak?|Hosszú, sötét színű|Rövid, fehér|Villás|Nincs nyelve|Akár 45-50 centiméteres is lehet.
Melyik állat csíkjai egyediek, mint az ujjlenyomat?|Zebra|Mosómedve|Borz|Szúnyog|Nincs két egyforma mintázatú zebra.
Mit eszik a hangyász?|Hangyát és termeszt|Fűszálat|Halat|Gyümölcsöt|Ragacsos nyelvével napi több ezret fog.
Hol él a jegesmedve?|Az Északi-sarkvidéken|A Déli-sarkvidéken|Mindkét sarkvidéken|A Himalájában|Pingvinnel ezért a természetben nem találkozik.
Hol élnek szinte kizárólag vadon a makik?|Madagaszkáron|Ausztráliában|Borneón|Új-Zélandon|A gyűrűsfarkú maki a legismertebb.
Mit csinál a strucc valójában veszély esetén?|Elfut vagy a földhöz lapul|Homokba dugja a fejét|Elrepül|Üregbe bújik|A homokba dugott fej csak legenda.
Melyik madár tud hátrafelé is repülni?|Kolibri|Fecske|Sas|Galamb|Szárnya másodpercenként több tucatszor csap.
Melyik állat ismert arról, hogy halottnak tetteti magát?|Oposszum|Vidra|Mókus|Nyest|Angolul „playing possum” a színlelés.
Milyen állat a dingó?|Kutyaféle|Macskaféle|Erszényes|Rágcsáló|Ausztráliában él vadon.
Milyen állat a mungó?|Kisragadozó emlős|Madár|Kígyó|Hal|Kígyóvadászként ismert.
Milyen állat a dugong?|Tengeri emlős|Hal|Teknős|Madár|A manátuszok rokona.
Milyen állat a kondor?|Dögevő ragadozó madár|Hal|Antilop|Gyík|Az Andokban él, óriási a szárnyfesztávolsága.
Mi a kaméleon nyelvének különlegessége?|A testénél is hosszabbra kilőhető|Kétágú és mérges|Csípős|Mozdulatlan|A rovarokat villámgyorsan kapja el vele.
Hány karja van a polipnak?|8|6|10|12|A tintahalnak ezen felül két fogókarja is van.
Hány karja van általában a tengeri csillagnak?|5|4|6|8|Az elvesztett karját visszanövesztheti.
Milyen az éti csiga ivara?|Hímnős|Mindig hím|Mindig nőstény|Ivartalan|Mindkét ivarszerve megvan.
Mivel lélegeznek a halak?|Kopoltyúval|Tüdővel|Bőrrel|Orrlyukkal|A bálna viszont tüdővel lélegzik.
Mi a legnagyobb élő hüllő?|Bordás krokodil|Komodói varánusz|Anakonda|Óriásteknős|Délkelet-Ázsiában és Ausztráliában él.
Mennyi ideig vemhes nagyjából a macska?|2 hónapig|1 hónapig|5 hónapig|9 hónapig|Átlagosan 63–65 napig.
Melyik érzékszerve a legfejlettebb a kutyának?|A szaglása|A látása|Az ízlelése|A tapintása|Sokszorosan jobb, mint az emberé.
Melyik szúnyogok szívnak vért?|Csak a nőstények|Csak a hímek|Mindkettő egyformán|Csak a lárvák|A tojások fejlesztéséhez kell a fehérje.
Mi a lepkék pikkelyes szárnyán lévő „hímpor”?|Apró pikkelyek|Virágpor|Zsír|Só|Ezek adják a szárny színeit.
Melyik kutyafajta mentett embereket a hóból a legendák szerint?|Bernáthegyi|Dalmata|Uszkár|Tacskó|A Nagy Szent Bernát-hágóról kapta a nevét.
Melyik kutyafajta a legkisebb?|Csivava|Mopsz|Tacskó|Puli|Mexikó egyik államáról nevezték el.
Melyik emlősnek vannak méregsarkantyúi?|A hím kacsacsőrű emlősnek|A sünnek|A vakondnak|A borznak|A hátsó lábán találhatók.
Kik az öszvér szülei?|Szamárcsődör és lókanca|Lócsődör és szamárkanca|Két szamár|Ló és zebra|A fordított párosításból a szamáröszvér születik.
Melyik állat a WWF jelképe?|Óriáspanda|Tigris|Elefánt|Jegesmedve|1961 óta szerepel az emblémán.
Melyik kihalt madár élt Mauritius szigetén?|Dodó|Moa|Óriásalka|Vándorgalamb|A 17. században pusztult ki.
Melyik kihalt állat volt az elefántok szőrös rokona?|Gyapjas mamut|Kardfogú tigris|Óriáslajhár|Barlangi medve|Utolsó példányai a Vrangel-szigeten éltek.
Melyik dinoszaurusznak volt három szarva?|Triceratopsz|Tyrannosaurus|Stegosaurus|Velociraptor|Neve is ezt jelenti.
Melyik dinoszaurusz hátán álltak csontlemezek?|Stegosaurus|Triceratopsz|Brachiosaurus|Tyrannosaurus|Farkán tüskék is voltak.
`}
];
