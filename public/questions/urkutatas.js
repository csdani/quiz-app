export default [
{rows:`
Merkúr|58
Vénusz|108
Föld|150
Mars|228
Jupiter|778
Szaturnusz|1434
Uránusz|2871
Neptunusz|4495
`,
order:{label:0,value:1,ratio:1.1,min:'Melyik bolygó van a legközelebb a Naphoz ezek közül?',max:'Melyik bolygó van a legtávolabb a Naptól ezek közül?',unit:' millió km',approx:1}},
{rows:`
Hold|3475
Merkúr|4879
Vénusz|12104
Föld|12756
Mars|6792
Jupiter|142984
Szaturnusz|120536
Uránusz|51118
Nap|1392000
Plútó|2377
`,order:{label:0,value:1,ratio:1.04,min:'Melyik égitest a legkisebb átmérőjű ezek közül?',max:'Melyik égitest a legnagyobb átmérőjű ezek közül?',unit:' km',approx:1}},
{rows:`
Merkúr|a Naphoz legközelebbi bolygó
Vénusz|a legforróbb felszínű bolygó
Mars|a „vörös bolygó”
Jupiter|a legnagyobb bolygó, rajta a Nagy Vörös Folttal
Szaturnusz|a leglátványosabb gyűrűrendszerű bolygó
Uránusz|az „oldalára dőlve” keringő bolygó
Neptunusz|a Naptól legtávolabbi bolygó
Plútó|2006 óta törpebolygó, korábban a kilencedik bolygó
Ceres|a kisbolygóöv legnagyobb égiteste
`,ask:[['Melyik égitestre igaz: {1}?',0,'{0}: {1}.'],['Mi igaz erre az égitestre: {0}?',1,'{0}: {1}.']]},
{rows:`
Phobosz|Mars
Deimosz|Mars
Io|Jupiter
Europa|Jupiter
Ganymedes|Jupiter
Callisto|Jupiter
Titán|Szaturnusz
Enceladus|Szaturnusz
Mimas|Szaturnusz
Rhea|Szaturnusz
Titania|Uránusz
Oberon|Uránusz
Miranda|Uránusz
Triton|Neptunusz
Charon|Plútó
`,ask:[['Melyik égitest holdja {0}?',1,'{0} – {1}.'],['Melyik hold kering ekörül: {1}?',0,'{0} – {1}.']]},
{rows:`
Jurij Gagarin|az első ember a világűrben
Valentyina Tyereskova|az első nő a világűrben
Alekszej Leonov|az első űrséta végrehajtója
Neil Armstrong|az első ember, aki a Holdra lépett
Buzz Aldrin|a második ember, aki a Holdra lépett
Michael Collins|az Apollo–11 parancsnoki egységének pilótája, aki a Hold körül maradt
Farkas Bertalan|az első magyar űrhajós
Charles Simonyi|magyar származású űrturista, aki kétszer járt a Nemzetközi Űrállomáson
Kapu Tibor|2025-ben járt a Nemzetközi Űrállomáson a HUNOR program űrhajósaként
John Glenn|az első amerikai, aki megkerülte a Földet
Alan Shepard|az első amerikai a világűrben
Sally Ride|az első amerikai nő a világűrben
Jim Lovell|az Apollo–13 parancsnoka
Dennis Tito|az első fizető űrturista
Lajka|az első állat, amely Föld körüli pályára állt
Eugene Cernan|az utolsó ember, aki eddig a Hold felszínén járt az Apollo-programban
`,ask:[['Kire igaz ez: {1}?',0,'{0}: {1}.'],['Miről ismert {0}?',1,'{0}: {1}.']]},
{rows:`
Az első műhold, a Szputnyik–1 felbocsátása|1957
Az első ember a világűrben|1961
Az első űrséta|1965
Az első ember a Holdon|1969
Az Apollo–13 balesete|1970
Az Apollo–Szojuz közös repülés|1975
A két Voyager-szonda indítása|1977
Farkas Bertalan űrrepülése|1980
Az első űrrepülőgép, a Columbia első űrrepülése|1981
A Challenger katasztrófája|1986
A Hubble űrtávcső pályára állítása|1990
A Nemzetközi Űrállomás építésének kezdete|1998
A Columbia katasztrófája|2003
Az űrrepülőgép-program lezárása|2011
A Curiosity leszállása a Marson|2012
A New Horizons elrepül a Plútó mellett|2015
A James Webb űrtávcső felbocsátása|2021
Kapu Tibor űrrepülése|2025
`,ask:[['Melyik évben történt? {0}',1,'{0}: {1}.',{near:1}],['Mi történt ebben az évben: {1}?',0,'{0}: {1}.']],
order:{label:0,value:1,gap:4,min:'Melyik esemény történt a legkorábban?',max:'Melyik esemény történt a legkésőbb?'}},
{rows:`
Curiosity|Mars
Perseverance|Mars
Opportunity|Mars
Viking–1|Mars
Cassini|Szaturnusz
Juno|Jupiter
Galileo|Jupiter
New Horizons|Plútó
MESSENGER|Merkúr
BepiColombo|Merkúr
Magellan|Vénusz
Venyera–7|Vénusz
Rosetta|67P/Csurjumov–Geraszimenko-üstökös
Parker|Nap
Apollo–17|Hold
Lunohod–1|Hold
Csandraján–3|Hold
Hajabusza–2|Ryugu kisbolygó
OSIRIS-REx|Bennu kisbolygó
`,ask:[['Melyik égitest vizsgálata volt ennek az űreszköznek a fő célja: {0}?',1,'{0} – {1}.'],['Melyik űreszköz fő célpontja volt ez: {1}?',0,'{0} – {1}.']]},
{rows:`
NASA|Egyesült Államok
Roszkozmosz|Oroszország
JAXA|Japán
ISRO|India
CNES|Franciaország
DLR|Németország
CNSA|Kína
ASI|Olaszország
`,ask:[['Melyik ország űrügynöksége: {0}?',1,'{0} – {1}.'],['Mi a neve az űrügynökségnek ebben az országban: {1}?',0,'{0} – {1}.']]},
{rows:`
Ursa Major|Nagy Medve
Ursa Minor|Kis Medve
Cygnus|Hattyú
Aquila|Sas
Lyra|Lant
Leo|Oroszlán
Scorpius|Skorpió
Taurus|Bika
Gemini|Ikrek
Aquarius|Vízöntő
Pisces|Halak
Sagittarius|Nyilas
Virgo|Szűz
Aries|Kos
Libra|Mérleg
Cancer|Rák
Capricornus|Bak
Canis Major|Nagy Kutya
Delphinus|Delfin
Draco|Sárkány
Corvus|Holló
Lepus|Nyúl
Lupus|Farkas
`,ask:[['Mi a magyar neve ennek a csillagképnek: {0}?',1,'{0} = {1}.'],['Mi a latin neve ennek a csillagképnek: {1}?',0,'{0} = {1}.']]},
{rows:`
Szíriusz|Nagy Kutya
Vega|Lant
Deneb|Hattyú
Altair|Sas
Betelgeuse|Orion
Rigel|Orion
Aldebaran|Bika
Antares|Skorpió
Regulus|Oroszlán
Spica|Szűz
Sarkcsillag|Kis Medve
Capella|Szekeres
Arcturus|Ökörhajcsár
Pollux|Ikrek
`,ask:[['Melyik csillagképben található ez a csillag: {0}?',1,'{0} – {1} csillagkép.'],['Melyik csillag tartozik ehhez a csillagképhez: {1}?',0,'{0} – {1} csillagkép.']]},
{quiz:`
Hány bolygója van a Naprendszernek?|8|9|7|10|A Plútó 2006 óta törpebolygó.
Melyik bolygónak van pontosan két holdja?|Mars|Vénusz|Jupiter|Szaturnusz|Nevük Phobosz és Deimosz.
Melyik bolygónak nincs holdja?|Vénusz|Mars|Neptunusz|Uránusz|A másik hold nélküli bolygó a Merkúr.
Hogy hívják a galaxisunkat?|Tejútrendszer|Androméda|Triangulum|Örvény-köd|Több mint százmilliárd csillag alkotja.
Melyik nagy galaxis van hozzánk a legközelebb?|Androméda|Sombrero|Örvény-galaxis|Szivar-galaxis|Kb. 2,5 millió fényévre van.
Melyik csillag van a legközelebb a Földhöz?|Nap|Proxima Centauri|Szíriusz|Sarkcsillag|A második legközelebbi a Proxima Centauri.
Mennyi idő alatt ér a Nap fénye a Földre?|Kb. 8 perc|Kb. 8 másodperc|Kb. 1 óra|Kb. 1 nap|Átlagosan 150 millió kilométert tesz meg.
Kb. milyen messze van a Hold a Földtől?|384 000 km|38 000 km|1,5 millió km|150 000 km|A távolság a pálya alakja miatt változik.
Mennyi idő alatt kerüli meg a Hold a Földet?|Kb. 27 nap|Kb. 14 nap|Kb. 7 nap|Kb. 40 nap|Holdtöltétől holdtöltéig 29,5 nap telik el.
Hány ember járt eddig a Hold felszínén az Apollo-program során?|12|6|2|24|Hat sikeres leszállás volt, 1969 és 1972 között.
Melyik küldetés vitte az első embereket a Hold felszínére?|Apollo–11|Apollo–8|Apollo–13|Gemini–8|1969 júliusában.
Melyik rakéta vitte az embereket a Holdhoz?|Saturn V|Ariane 5|Szojuz|Falcon 9|Tervezését Wernher von Braun vezette.
Melyik űrhajóval repült Gagarin?|Vosztok–1|Szojuz–1|Szputnyik–2|Voszhod–2|108 percig tartott a repülés.
Hol található az oroszok által bérelt Bajkonur űrközpont?|Kazahsztán|Oroszország|Ukrajna|Üzbegisztán|Innen indult Gagarin is.
Melyik államban van a Kennedy Űrközpont?|Florida|Texas|Kalifornia|Nevada|A houstoni irányítóközpont viszont Texasban van.
Hol van az űrközpont, ahonnan az Ariane rakéták indulnak?|Francia Guyana|Korzika|Réunion|Új-Kaledónia|Kourou közelében, az Egyenlítőhöz közel.
Ki alapította a SpaceX-et?|Elon Musk|Jeff Bezos|Richard Branson|Bill Gates|2002-ben.
Ki alapította a Blue Origint?|Jeff Bezos|Elon Musk|Richard Branson|Larry Page|Az Amazon alapítója is ő.
Mi volt a neve a szovjet, majd orosz űrállomásnak, amely 2001-ig keringett?|Mir|Skylab|Szaljut–1|Tiangong|Neve békét és világot is jelent.
Mi a kínai űrállomás neve?|Tiangong|Mir|Shenzhou|Chang'e|Jelentése: égi palota.
Naponta kb. hányszor kerüli meg a Földet a Nemzetközi Űrállomás?|16|1|4|32|Egy kör kb. másfél óráig tart.
Kb. milyen magasan kering a Nemzetközi Űrállomás?|400 km|40 km|4 000 km|36 000 km|A műholdas tévé műholdjai 36 ezer kilométeren vannak.
Melyik a Naprendszer legmagasabb ismert vulkánja?|Olympus Mons|Mauna Kea|Maat Mons|Etna|A Marson van, több mint 21 kilométer magas.
Miből áll főként a Nap?|Hidrogénből és héliumból|Oxigénből|Vasból|Szénből|Magjában a hidrogén héliummá alakul.
Mi a szupernóva?|Hatalmas csillagrobbanás|Új bolygó|Fekete lyuk|Üstökös|Rövid időre akár egész galaxisnál fényesebb lehet.
Mi nem tud kiszabadulni egy fekete lyuk eseményhorizontjáról?|Semmi, a fény sem|Csak az anyag|Csak a hang|Csak a fény|Az első képet 2019-ben tették közzé.
Milyen fogyatkozáskor kerül a Hold a Nap és a Föld közé?|Napfogyatkozáskor|Holdfogyatkozáskor|Napéjegyenlőségkor|Napfordulókor|Ez csak újholdkor fordulhat elő.
Milyen holdfázisban lehet holdfogyatkozás?|Teliholdkor|Újholdkor|Első negyedkor|Utolsó negyedkor|Ilyenkor a Föld árnyéka a Holdra vetül.
Hány évente tér vissza a Halley-üstökös?|Kb. 76|Kb. 12|Kb. 33|Kb. 150|Legutóbb 1986-ban láttuk, legközelebb 2061-ben jön.
Mit mér a fényév?|Távolságot|Időt|Fényerőt|Sebességet|Kb. 9,46 billió kilométer.
Ki látta meg először távcsővel a Jupiter négy nagy holdját?|Galileo Galilei|Isaac Newton|Johannes Kepler|Kopernikusz|1610-ben.
Mi volt a neve az első magyar műholdnak?|Masat–1|SMOG–1|HUNOR|Szputnyik|2012-ben állították pályára.
Mi volt Farkas Bertalan űrhajójának a neve?|Szojuz–36|Szojuz–11|Vosztok–6|Apollo–18|1980 májusában indult.
Hogy hívják azt a marsi helikoptert, amely 2021-ben először repült?|Ingenuity|Sojourner|Spirit|Pathfinder|A Perseverance vitte magával.
Melyik bolygón tart tovább egy nap, mint egy év?|Vénusz|Szaturnusz|Mars|Jupiter|243 földi nap alatt fordul meg, és 225 alatt kerüli meg a Napot.
Milyen színű a naplemente a Marson?|Kékes|Zöld|Vörös|Lila|A finom por szórja így a fényt.
Mi volt Neil Armstrong híres mondatának folytatása: „Kis lépés egy embernek…”?|„…hatalmas ugrás az emberiségnek”|„…nagy lépés Amerikának”|„…új kor hajnala”|„…a csillagokig vezet”|1969. július 20-án (amerikai idő szerint) hangzott el.
`},
{quiz:`
Melyik bolygó a Naprendszer legnagyobbja?|Jupiter|Szaturnusz|Neptunusz|Föld|Tömege több mint 300-szorosa a Földének.
Melyik bolygó a legkisebb a Naprendszerben?|Merkúr|Mars|Vénusz|Uránusz|A Plútó 2006 óta törpebolygó.
Melyik bolygó a legforróbb a Naprendszerben?|Vénusz|Merkúr|Mars|Jupiter|Sűrű légköre üvegházhatást okoz.
Melyik bolygót nevezik vörös bolygónak?|Mars|Vénusz|Jupiter|Merkúr|A vas-oxid, vagyis rozsda színezi.
Melyik bolygó „fekszik az oldalán” forgás közben?|Uránusz|Neptunusz|Szaturnusz|Mars|Tengelye csaknem a pályasíkjában van.
Mi a Jupiter Nagy Vörös Foltja?|Hatalmas vihar|Vulkán|Kráter|Tenger|A Földnél is nagyobb.
Miből állnak főként a Szaturnusz gyűrűi?|Jégből és kőből|Gázból|Lávából|Fémből|Rengeteg apró darabból tevődnek össze.
Hol található a fő kisbolygóöv?|A Mars és a Jupiter között|A Föld és a Mars között|A Szaturnusz és az Uránusz között|A Neptunuszon túl|Legnagyobb égitestje a Ceres.
Melyik évben sorolták át a Plútót törpebolygóvá?|2006|1999|2010|2015|A Nemzetközi Csillagászati Unió döntött így.
Mi az a hullócsillag?|Légkörbe érő, felizzó porszem vagy kődarab|Lehulló csillag|Műhold|Üstökös csóvája|Tudományos neve meteor.
Minek nevezzük a földet érő meteor darabját?|Meteorit|Aszteroida|Kométa|Kráter|A legnagyobb ismert a namíbiai Hoba meteorit.
Mikor látható a Perseidák meteorraj?|Augusztusban|Januárban|Áprilisban|Novemberben|Szent Lőrinc könnyeinek is hívják.
Merre mutat az üstökös csóvája?|A Naptól elfelé|A Nap felé|A Föld felé|Mindig felfelé|A napszél fújja el.
Mi okozza a sarki fényt?|A napszél részecskéi|A Hold fénye|Villámlás|Jégkristályok tükröződése|A Föld mágneses tere a sarkok felé tereli őket.
Mi a Nap besorolása?|Csillag|Bolygó|Üstökös|Galaxis|Kb. 4,6 milliárd éves.
Kb. hány éves a Naprendszer?|4,6 milliárd|13,8 milliárd|1 milliárd|65 millió|A világegyetem kora kb. 13,8 milliárd év.
Kb. hány éves a világegyetem?|13,8 milliárd|4,6 milliárd|1 milliárd|100 milliárd|Az ősrobbanás óta eltelt idő.
Mivé válik a Nap élete vége felé?|Vörös óriássá, majd fehér törpévé|Fekete lyukká|Neutroncsillaggá|Bolygóvá|Ehhez még kb. 5 milliárd év kell.
Milyen alakú a Tejútrendszer?|Küllős spirál|Gömb|Szabálytalan|Gyűrű|A Nap az egyik karjához közel kering.
Mi van a Tejútrendszer középpontjában?|Szupernehéz fekete lyuk|A Nap|Neutroncsillag|Üres tér|Neve Sagittarius A*.
Mi a pulzár?|Gyorsan forgó neutroncsillag|Lüktető bolygó|Üstökös|Űrszonda|1967-ben Jocelyn Bell fedezte fel az elsőt.
Mit nevezünk exobolygónak?|Más csillag körül keringő bolygót|A Jupiter holdját|Kihűlt csillagot|Törpebolygót|Több ezret ismerünk.
Miért mindig ugyanazt az oldalát látjuk a Holdnak?|Keringése és forgása egyforma ideig tart|Nem forog|A Föld árnyéka takarja|Túl messze van|Kötött tengelyforgásnak hívják.
Mi okozza az évszakokat a Földön?|A forgástengely ferdesége|A Naptól való távolság|A Hold vonzása|A napfoltok|Kb. 23,5 fokos a dőlés.
Melyik égitest légkörében mozgott az Ingenuity helikopter?|Mars|Vénusz|Titán|Jupiter|Légköre százszor ritkább a földinél.
Mi volt a neve az Apollo–11 holdkompjának?|Sas (Eagle)|Columbia|Challenger|Discovery|„A Sas leszállt” – jelentette Armstrong.
Ki maradt Hold körüli pályán az Apollo–11 útján?|Michael Collins|Buzz Aldrin|Neil Armstrong|Jim Lovell|A parancsnoki modult vezette.
Mit játszott Alan Shepard a Holdon?|Golfot|Teniszt|Focit|Kosárlabdát|Két labdát ütött el 1971-ben.
Melyik az első űrturista, aki fizetett az útjáért?|Dennis Tito|Charles Simonyi|Richard Branson|Jeff Bezos|2001-ben járt az űrállomáson.
Melyik magyar űrhajós járt 2025-ben a Nemzetközi Űrállomáson?|Kapu Tibor|Charles Simonyi|Cserényi Gyula|Farkas Bertalan|Az Axiom–4 küldetéssel jutott az űrállomásra.
Melyik állat volt az első élőlény Föld körüli pályán?|Lajka kutya|Ham csimpánz|Félicette macska|Albert majom|1957-ben, a Szputnyik–2 fedélzetén.
Mi a neve a NASA Holdra visszatérő programjának?|Artemis|Apollo|Gemini|Orion|Artemisz Apollón ikertestvére.
Melyik rakéta juttatja fel a SpaceX Dragon űrhajóját?|Falcon 9|Atlas V|Ariane 5|Szojuz|Első fokozata újra leszáll.
Melyik távcsövet indították 2021 karácsonyán?|James Webb|Hubble|Kepler|Spitzer|Főleg infravörös fényben vizsgálódik.
Milyen formájúak a James Webb űrtávcső tükörszegmensei?|Hatszögletűek|Kerekek|Négyzetesek|Háromszögűek|18 aranybevonatú darabból áll a főtükör.
Melyik az első ember alkotta tárgy, amely elhagyta a Naprendszer helioszféráját?|Voyager–1|Pioneer–10|New Horizons|Cassini|Aranylemezt visz a földi hangokkal.
Mi a szökési sebesség a Földről kb.?|11,2 km/s|1 km/s|100 km/s|300 000 km/s|Ez kb. 40 ezer km/h.
Mi az a Kármán-vonal?|A világűr hagyományos határa 100 km-en|A Hold pályája|A Mars egyenlítője|Rakétapálya|Kármán Tódor magyar származású tudósról nevezték el.
Miért lebegnek az űrhajósok az űrállomáson?|Folyamatos szabadesésben vannak|Nincs ott gravitáció|Mágnes emeli őket|Héliummal töltött a ruhájuk|A gravitáció ott is a földinek kb. 90 százaléka.
Hogyan hívják az orosz űrhajósokat?|Kozmonauta|Asztronauta|Tajkonauta|Argonauta|A kínaiakat tajkonautáknak nevezik.
`}
];
