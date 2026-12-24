export default [
{rows:`
Walter White|Totál szívás (Breaking Bad)
Jesse Pinkman|Totál szívás (Breaking Bad)
Tyrion Lannister|Trónok harca
Havas Jon|Trónok harca
Arya Stark|Trónok harca
Rachel Green|Jóbarátok
Chandler Bing|Jóbarátok
Phoebe Buffay|Jóbarátok
Sheldon Cooper|Agymenők
Leonard Hofstadter|Agymenők
Howard Wolowitz|Agymenők
Barney Stinson|Így jártam anyátokkal
Ted Mosby|Így jártam anyátokkal
Tizenegy (Eleven)|Stranger Things
Dustin Henderson|Stranger Things
Homer|A Simpson család
Bart|A Simpson család
Eric Cartman|South Park
Kenny McCormick|South Park
Peter Griffin|Family Guy
Fox Mulder|X-akták
Dana Scully|X-akták
Gregory House|Doktor House
Michael Scofield|A szökés
Meredith Grey|A Grace klinika
Carrie Bradshaw|Szex és New York
Tony Soprano|Maffiózók
Tommy Shelby|Birmingham bandája
Dexter Morgan|Dexter
Don Draper|Mad Men – Reklámőrültek
Al Bundy|Egy rém rendes család
Michael Knight|Knight Rider
Spock|Star Trek
Kirk kapitány|Star Trek
Din Djarin|A mandalóri
Joey Tribbiani|Jóbarátok
Wednesday Addams|Wednesday
Rick Grimes|The Walking Dead
Jack Shephard|Lost – Eltűntek
Hugh „Hurley” Reyes|Lost – Eltűntek
Yennefer|Vaják (The Witcher)
Daryl Dixon|The Walking Dead
Blanche Devereaux|Öreglányok
Bree Van de Kamp|Született feleségek
Gabrielle Solis|Született feleségek
Mitch Buchannon|Baywatch
Dylan McKay|Beverly Hills 90210
Jockey Ewing|Dallas
Bobby Ewing|Dallas
Alexis Carrington|Dinasztia
Kevin Arnold|Csodálatos évek
Bender|Futurama
Philip J. Fry|Futurama
Rick Sanchez|Rick és Morty
Spongyabob|Spongyabob Kockanadrág
Patrik|Spongyabob Kockanadrág
Kockás|Kockás és a barátai
Frédi|A Flintstone család
Béni|A Flintstone család
Dagobert bácsi|Kacsamesék
Dr. Bubó|Kérem a következőt!
Ursula|Kérem a következőt!
Aladár|Mézga család
Köbüki|Mézga család
Frakk|Frakk, a macskák réme
Lukrécia|Frakk, a macskák réme
`,ask:[['Melyik sorozatban szerepel ez a karakter: {0}?',1,'{0} – {1}.'],['Ki szerepel ebben a sorozatban: {1}?',0,'{0} – {1}.']]},
{rows:`
Walter White a Totál szívásban|Bryan Cranston|f
Jesse Pinkman a Totál szívásban|Aaron Paul|f
Rachel a Jóbarátokban|Jennifer Aniston|n
Monica a Jóbarátokban|Courteney Cox|n
Phoebe a Jóbarátokban|Lisa Kudrow|n
Chandler a Jóbarátokban|Matthew Perry|f
Ross a Jóbarátokban|David Schwimmer|f
Joey a Jóbarátokban|Matt LeBlanc|f
Doktor House|Hugh Laurie|f
Sheldon az Agymenőkben|Jim Parsons|f
Leonard az Agymenőkben|Johnny Galecki|f
Penny az Agymenőkben|Kaley Cuoco|n
Tyrion a Trónok harcában|Peter Dinklage|f
Daenerys a Trónok harcában|Emilia Clarke|n
Havas Jon a Trónok harcában|Kit Harington|f
Cersei a Trónok harcában|Lena Headey|n
Tizenegy a Stranger Thingsben|Millie Bobby Brown|n
Mulder az X-aktákban|David Duchovny|f
Scully az X-aktákban|Gillian Anderson|n
Carrie Bradshaw a Szex és New Yorkban|Sarah Jessica Parker|n
Tommy Shelby a Birmingham bandájában|Cillian Murphy|f
Michael Scofield A szökésben|Wentworth Miller|f
Barney az Így jártam anyátokkalban|Neil Patrick Harris|f
Dexter|Michael C. Hall|f
Columbo|Peter Falk|f
Kojak|Telly Savalas|f
Michael Knight a Knight Riderben|David Hasselhoff|f
MacGyver az 1985-ös sorozatban|Richard Dean Anderson|f
Al Bundy|Ed O'Neill|f
Wednesday a 2022-es sorozatban|Jenna Ortega|n
Geralt a Vaják első évadában|Henry Cavill|f
Tony Soprano a Maffiózókban|James Gandolfini|f
Sherlock a 2010-es BBC-sorozatban|Benedict Cumberbatch|f
Dr. Watson a 2010-es BBC-sorozatban|Martin Freeman|f
Saul Goodman|Bob Odenkirk|f
II. Erzsébet A korona első két évadában|Claire Foy|n
Mr. Bean|Rowan Atkinson|f
Meredith Grey A Grace klinikában|Ellen Pompeo|n
Jockey Ewing a Dallasban|Larry Hagman|f
Don Draper a Mad Menben|Jon Hamm|f
`,ask:[['Ki játszotta ezt a sorozatszerepet: {0}?',1,'{0}: {1}.',{group:2}],['Melyik sorozatszerep fűződik hozzá: {1}?',0,'{0}: {1}.',{group:2}]]},
{rows:`
Trónok harca|Westeros
A Simpson család|Springfield
Spongyabob Kockanadrág|Bikinifenék
Stranger Things|Hawkins
Totál szívás (Breaking Bad)|Albuquerque
Szex és New York|New York
Family Guy|Quahog
Agymenők|Pasadena
Downton Abbey|Yorkshire
Birmingham bandája|Birmingham
Dark|Winden
`,ask:[['Hol játszódik főként ez a sorozat: {0}?',1,'{0}: {1}.']]},
{rows:`
Star Trek (az eredeti sorozat)|1966
Columbo (az első évad)|1971
Dallas|1978
Knight Rider|1982
A Simpson család|1989
Jóbarátok|1994
South Park|1997
Szex és New York|1998
Spongyabob Kockanadrág|1999
Doktor House|2004
Agymenők|2007
Totál szívás (Breaking Bad)|2008
Trónok harca|2011
Birmingham bandája|2013
Stranger Things|2016
A nagy pénzrablás|2017
Squid Game – Nyerd meg az életed|2021
Wednesday|2022
`,ask:[['Melyik évben indult ez a sorozat: {0}?',1,'{0}: {1}.',{near:1}]],
order:{label:0,value:1,gap:4,min:'Melyik sorozat indult a legkorábban?',max:'Melyik sorozat indult a legkésőbb?'}},
{rows:`
Squid Game – Nyerd meg az életed|Dél-Korea
A nagy pénzrablás|Spanyolország
Dark|Németország
Sherlock|Egyesült Királyság
Totál szívás (Breaking Bad)|Egyesült Államok
Lupin|Franciaország
Barátok közt|Magyarország
A híd (Broen/Bron)|Dánia és Svédország
Szulejmán|Törökország
Pokémon|Japán
Rabszolgasors|Brazília
Derrick|Németország
Kórház a város szélén|Csehszlovákia
A tavasz tizenhét pillanata|Szovjetunió
Kisvakond|Csehszlovákia
Hupikék törpikék (az eredeti képregény)|Belgium
Muumin-család (az eredeti mesék)|Finnország
Négy páncélos és a kutya|Lengyelország
Lolka és Bolka|Lengyelország
`,ask:[['Melyik országból származik: {0}?',1,'{0}: {1}.']]},
{quiz:`
Hány barát áll a Jóbarátok középpontjában?|6|5|4|7|Rachel, Monica, Phoebe, Ross, Chandler és Joey.
Mi a neve a kávézónak a Jóbarátokban?|Central Perk|Monk's|MacLaren's|Luke's|A név a Central Park szójátéka.
Mi a neve a bárnak az Így jártam anyátokkalban?|MacLaren's|Central Perk|Moe's|Cheers|A társaság törzshelye.
Hogy hívják Homer Simpson törzskocsmárosát?|Moe|Ned|Barney|Lenny|Moe Szyslak a kocsma tulajdonosa.
Milyen színű Marge Simpson haja?|Kék|Zöld|Lila|Sárga|A magas, kék haj a védjegye.
Hol dolgozik Homer Simpson?|Atomerőműben|Fánkozóban|Sörgyárban|Bowlingteremben|A springfieldi atomerőmű biztonsági felügyelője.
Milyen hangszeren játszik Lisa Simpson?|Szaxofonon|Trombitán|Hegedűn|Zongorán|A szaxofon a legféltettebb kincse.
Mit tanított Walter White, mielőtt drogot kezdett főzni?|Kémiát|Fizikát|Biológiát|Matematikát|Középiskolai kémiatanár volt.
Mi Walter White álneve a Totál szívásban?|Heisenberg|Einstein|Oppenheimer|Schrödinger|A fizikus Werner Heisenberg után.
Kinek a regényeiből készült a Trónok harca?|George R. R. Martin|J. R. R. Tolkien|Andrzej Sapkowski|Stephen King|A regénysorozat címe A tűz és jég dala.
Melyik ház jelmondata: „Közeleg a tél”?|Stark|Lannister|Targaryen|Baratheon|Címerállatuk a rémfarkas.
Mi a Lannister-ház címerállata?|Oroszlán|Farkas|Sárkány|Szarvas|A ház színei a vörös és az arany.
Miből készült a Vastrón a Trónok harcában?|Kardokból|Páncélokból|Pajzsokból|Láncokból|A legyőzött ellenségek kardjaiból, sárkánytűzben kovácsolták.
Hány sárkánya kel ki Daenerysnek?|3|2|1|4|Drogon, Rhaegal és Viserion.
Kinek a regényei alapján készült a Vaják?|Andrzej Sapkowski|George R. R. Martin|Stanisław Lem|Terry Pratchett|Lengyel író, a sorozat világhírű videójáték is lett.
Mi a neve a beszélő autónak a Knight Riderben?|KITT|HAL|R2D2|TARS|Fekete Pontiac Firebird Trans Am.
Melyik bolygóról érkezett Alf?|Melmac|Vulcan|Krypton|Tatuin|A Tanner család garázsába zuhant.
Mi Alf kedvenc csemegéje?|A macska|A kutya|A hal|Az egér|A Tanner család macskájára is fenekedik.
Melyik fajhoz tartozik Spock apai ágon?|Vulcani|Klingon|Romulán|Borg|Az édesanyja ember.
Mi az űrhajó neve a Star Trekben?|Enterprise|Millennium Falcon|Nostromo|Discovery One|A parancsnoka James T. Kirk kapitány.
Mi Columbo jellegzetes ruhadarabja?|Ballonkabát|Bőrdzseki|Cilinder|Kardigán|Gyűrött ballonkabátban, szivarral nyomoz.
Mit nyalogat gyakran Kojak?|Nyalókát|Jégkrémet|Fagylaltot|Mézet|A dohányzást váltotta ki vele.
Milyen állat Rex, az osztrák sorozat felügyelője?|Németjuhász kutya|Labrador|Rottweiler|Dobermann|A Rex felügyelő Bécsben játszódik.
Melyik nap volt adásban hagyományosan a Szomszédok?|Csütörtök|Péntek|Hétfő|Vasárnap|Kéthetente csütörtökönként vetítették.
Melyik lakótelepen játszódott a Szomszédok?|Gazdagréten|Békásmegyeren|Újpalotán|Kelenföldön|A sorozat 1987 és 1999 között futott.
Mi volt a Szomszédok műfaji megjelölése?|Teleregény|Tévéjáték|Szappanopera|Tévéfilm|331 epizód készült belőle.
Melyik televízió adta a Barátok köztöt?|RTL Klub|TV2|M1|Duna TV|1998-tól 2021-ig futott.
Kik nyomoznak természetfeletti ügyekben az X-aktákban?|Mulder és Scully|Cagney és Lacey|Starsky és Hutch|Sherlock és Watson|Mindketten FBI-ügynökök.
Mi az X-akták híres mottója?|Az igazság odaát van|Ne bízz senkiben soha|Nem vagyunk egyedül|Az ég figyel|Angolul: The Truth Is Out There.
Milyen színű a kezeslábas a Squid Game játékosain?|Zöld|Piros|Kék|Sárga|Az őrök viselnek rózsaszínes-piros ruhát.
Hány játékos kezdi a versenyt a Squid Game első évadában?|456|100|365|256|A főhős a 456-os számot viseli.
Milyen maszkot viselnek a rablók A nagy pénzrablásban?|Salvador Dalí-maszkot|Guy Fawkes-maszkot|Klaunmaszkot|Elnökmaszkot|A vörös kezeslábassal együtt a sorozat jelképe lett.
Miről kapták álnevüket A nagy pénzrablás rablói?|Városokról|Színekről|Állatokról|Bolygókról|Például Tokió, Berlin és Nairobi.
Hogy hívják a fordított világot a Stranger Thingsben?|Tótágas|Árnyékföld|Mélység|Tükörvilág|Eredetiben: Upside Down.
Mi Tizenegy kedvenc étele a Stranger Thingsben?|Gofri|Pizza|Fánk|Hamburger|Az Eggo márkájú gofrit szereti.
Mi a Doktor House főhősének szakmai erőssége?|A diagnosztika|A szívsebészet|A szemészet|A fogászat|Rejtélyes betegségeket fejt meg.
Mit használ járáshoz Gregory House?|Botot|Mankópárt|Járókeretet|Kerekesszéket|Combizma-elhalása után sántít.
Mi Sheldon Cooper szakterülete?|Elméleti fizika|Mérnöki tudomány|Biológia|Csillagászat|Kétszeres doktor.
Hányszor kopog Sheldon Penny ajtaján egy sorozatban?|3|2|4|5|Minden alkalommal kimondja Penny nevét is.
Mi Kenny sorsa a South Park korai részeiben?|Szinte mindig meghal|Mindig elköltözik|Mindig megbukik|Mindig eltűnik|„Te jó ég, megölték Kennyt!”
Miben él Spongyabob?|Ananászban|Kagylóban|Kőben|Horgonyban|Házi kedvence egy csiga.
Hol dolgozik Spongyabob?|Rozsdás Rákolló|Vödrös Kuckó|Central Perk|Tengeri Csárda|Herkentyűburgert süt.
Milyen állat Garfield?|Macska|Kutya|Tigris|Róka|Kedvence a lasagne, utálja a hétfőt.
Milyen színűek a hupikék törpikék sapkái, Törpapáét leszámítva?|Fehér|Piros|Kék|Sárga|Törpapa pirosat visel.
Ki üldözi a hupikék törpikéket?|Hókuszpók|Hook kapitány|Szörnyella|Vaskalap|Macskája Sziamiaú.
Milyen állatfaj Scooby-Doo?|Német dog|Bernáthegyi|Dalmata|Vizsla|Gazdája Bozont.
Mi a kedvenc gyümölcse a Minyonoknak?|Banán|Alma|Eper|Szőlő|A Gru-filmek segítői.
Hány évados a Trónok harca?|8|7|6|10|2011 és 2019 között futott.
Hány évados a Jóbarátok?|10|8|9|12|1994-től 2004-ig sugározták.
Melyik sorozat előzménye a Sárkányok háza?|Trónok harca|Vaják|Vikingek|A korona|A Targaryen-ház polgárháborújáról szól.
Melyik sorozat mellékszála a Better Call Saul?|Totál szívás|Maffiózók|Drót|Narcos|Saul Goodman ügyvéd előéletét meséli el.
Melyik királyi család életét követi A korona?|A britét|A spanyolét|A svédét|A dánét|II. Erzsébet uralkodását dolgozza fel.
`}
];
