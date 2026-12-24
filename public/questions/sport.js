export default [
{rows:`
Lionel Messi|labdarúgás
Cristiano Ronaldo|labdarúgás
Pelé|labdarúgás
Diego Maradona|labdarúgás
Puskás Ferenc|labdarúgás
Albert Flórián|labdarúgás
Szoboszlai Dominik|labdarúgás
Zinédine Zidane|labdarúgás
Michael Jordan|kosárlabda
LeBron James|kosárlabda
Kobe Bryant|kosárlabda
Shaquille O'Neal|kosárlabda
Stephen Curry|kosárlabda
Roger Federer|tenisz
Rafael Nadal|tenisz
Novak Djokovic|tenisz
Serena Williams|tenisz
Szeles Mónika|tenisz
Fucsovics Márton|tenisz
Temesvári Andrea|tenisz
Usain Bolt|atlétika
Carl Lewis|atlétika
Németh Miklós|atlétika
Eliud Kipchoge|atlétika
Armand Duplantis|atlétika
Michael Phelps|úszás
Hosszú Katinka|úszás
Egerszegi Krisztina|úszás
Darnyi Tamás|úszás
Milák Kristóf|úszás
Katie Ledecky|úszás
Kásás Tamás|vízilabda
Benedek Tibor|vízilabda
Gyarmati Dezső|vízilabda
Biros Péter|vízilabda
Kozák Danuta|kajak-kenu
Kovács Katalin|kajak-kenu
Kolonics György|kajak-kenu
Storcz Botond|kajak-kenu
Szilágyi Áron|vívás
Kárpáti Rudolf|vívás
Gerevich Aladár|vívás
Nagy Tímea|vívás
Papp László|ökölvívás
Muhammad Ali|ökölvívás
Mike Tyson|ökölvívás
Kovács „Kokó” István|ökölvívás
Polgár Judit|sakk
Magnus Carlsen|sakk
Garri Kaszparov|sakk
Bobby Fischer|sakk
Portisch Lajos|sakk
Lewis Hamilton|Formula–1
Michael Schumacher|Formula–1
Max Verstappen|Formula–1
Ayrton Senna|Formula–1
Valentino Rossi|gyorsasági motorversenyzés
Talmácsi Gábor|gyorsasági motorversenyzés
Marc Márquez|gyorsasági motorversenyzés
Tiger Woods|golf
Rory McIlroy|golf
Görbicz Anita|kézilabda
Nagy László|kézilabda
Nikola Karabatić|kézilabda
Berki Krisztián|torna
Simone Biles|torna
Nadia Comăneci|torna
Magyar Zoltán|torna
Csollány Szilveszter|torna
Wayne Gretzky|jégkorong
Alekszandr Ovecskin|jégkorong
Jaromír Jágr|jégkorong
Tom Brady|amerikai futball
Patrick Mahomes|amerikai futball
Balczó András|öttusa
Martinek János|öttusa
Mikaela Shiffrin|alpesi sí
Marcel Hirscher|alpesi sí
Lindsey Vonn|alpesi sí
Ronnie O'Sullivan|sznúker
John Higgins|sznúker
Babe Ruth|baseball
Ótani Sóhei|baseball
Eddy Merckx|országúti kerékpározás
Tadej Pogačar|országúti kerékpározás
Miguel Indurain|országúti kerékpározás
Lőrincz Tamás|birkózás
Polyák Imre|birkózás
Kovács Antal|cselgáncs
Klampár Tibor|asztalitenisz
Jónyer István|asztalitenisz
Liu Shaoang|rövidpályás gyorskorcsolya
`,ask:[['Melyik sportágban lett híres {0}?',1,'{0} – {1}.'],['Melyik sportoló sportága ez: {1}?',0,'{0} – {1}.']]},
{rows:`
Athén|1896
Párizs|1900
St. Louis|1904
London|1908
Stockholm|1912
Antwerpen|1920
Párizs|1924
Amszterdam|1928
Los Angeles|1932
Berlin|1936
London|1948
Helsinki|1952
Melbourne|1956
Róma|1960
Tokió|1964
Mexikóváros|1968
München|1972
Montréal|1976
Moszkva|1980
Los Angeles|1984
Szöul|1988
Barcelona|1992
Atlanta|1996
Sydney|2000
Athén|2004
Peking|2008
London|2012
Rio de Janeiro|2016
Párizs|2024
`,ask:[['Melyik város rendezte a nyári olimpiát ebben az évben: {1}?',0,'{1}: {0}.'],['Az alábbiak közül melyik évben volt nyári olimpia itt: {0}?',1,'{0}, {1}.',{near:1}]]},
{rows:`
Chamonix|1924
Oslo|1952
Cortina d'Ampezzo|1956
Squaw Valley|1960
Innsbruck|1964
Grenoble|1968
Szapporo|1972
Innsbruck|1976
Lake Placid|1980
Szarajevó|1984
Calgary|1988
Albertville|1992
Lillehammer|1994
Nagano|1998
Salt Lake City|2002
Torino|2006
Vancouver|2010
Szocsi|2014
Pjongcshang|2018
Peking|2022
`,ask:[['Melyik város rendezte a téli olimpiát ebben az évben: {1}?',0,'{1}: {0}.'],['Az alábbiak közül melyik évben volt téli olimpia itt: {0}?',1,'{0}, {1}.',{near:1}]]},
{rows:`
1930|Uruguay|Uruguay
1934|Olaszország|Olaszország
1938|Olaszország|Franciaország
1950|Uruguay|Brazília
1954|Németország (NSZK)|Svájc
1958|Brazília|Svédország
1962|Brazília|Chile
1966|Anglia|Anglia
1970|Brazília|Mexikó
1974|Németország (NSZK)|
1978|Argentína|Argentína
1982|Olaszország|Spanyolország
1986|Argentína|Mexikó
1990|Németország (NSZK)|Olaszország
1994|Brazília|Egyesült Államok
1998|Franciaország|Franciaország
2002|Brazília|Dél-Korea és Japán
2006|Olaszország|Németország
2010|Spanyolország|Dél-Afrika
2014||Brazília
2018|Franciaország|Oroszország
2022|Argentína|Katar
`,ask:[['Melyik válogatott nyerte a férfi labdarúgó-világbajnokságot ebben az évben: {0}?',1,'{0}: a győztes {1}.'],['Hol rendezték a férfi labdarúgó-világbajnokságot ebben az évben: {0}?',2,'{0}: a házigazda {2}.']]},
{rows:`
1960|Szovjetunió
1964|Spanyolország
1968|Olaszország
1976|Csehszlovákia
1984|Franciaország
1988|Hollandia
1992|Dánia
1996|Németország
2000|Franciaország
2004|Görögország
2008|Spanyolország
2012|Spanyolország
2016|Portugália
2024|Spanyolország
`,ask:[['Melyik válogatott nyerte a férfi labdarúgó Európa-bajnokságot ebben az évben: {0}?',1,'{0}: {1}.']]},
{rows:`
Juventus|Torinó
Ajax|Amszterdam
Benfica|Lisszabon
Sporting CP|Lisszabon
Arsenal|London
Chelsea|London
Tottenham Hotspur|London
Everton|Liverpool
Celtic|Glasgow
Rangers|Glasgow
Lazio|Róma
Boca Juniors|Buenos Aires
River Plate|Buenos Aires
Galatasaray|Isztambul
Fenerbahçe|Isztambul
Beşiktaş|Isztambul
Feyenoord|Rotterdam
Sampdoria|Genova
Internazionale|Milánó
Ferencváros|Budapest
Aston Villa|Birmingham
Anderlecht|Brüsszel
Panathinaikosz|Athén
Schalke 04|Gelsenkirchen
Flamengo|Rio de Janeiro
`,ask:[['Melyik város labdarúgócsapata: {0}?',1,'{0} – {1}.'],['Melyik labdarúgócsapat székhelye ez a város: {1}?',0,'{0} – {1}.']]},
{rows:`
Lakers|Los Angeles
Bulls|Chicago
Celtics|Boston
Heat|Miami
Knicks|New York
Spurs|San Antonio
Mavericks|Dallas
Rockets|Houston
76ers|Philadelphia
Raptors|Toronto
Suns|Phoenix
Nuggets|Denver
Bucks|Milwaukee
Thunder|Oklahoma City
`,ask:[['Melyik város NBA-csapata: {0}?',1,'{1} {0}.'],['Mi a neve {1} egyik NBA-csapatának?',0,'{1} {0}.']]},
{rows:`
labdarúgás|11
kosárlabda|5
kézilabda|7
röplabda|6
jégkorong|6
rögbi (union)|15
baseball|9
strandröplabda|2
curling|4
hetes rögbi|7
`,ask:[['Hány játékosa van egyszerre pályán egy csapatnak ebben a sportágban (kapussal együtt, ha van): {0}?',1,'{0}: {1} játékos csapatonként.',{near:1}]]},
{rows:`
touchdown|amerikai futball
home run|baseball
puck|jégkorong
birdie|golf
telemark leérkezés|síugrás
ippon|cselgáncs
hétméteres büntető|kézilabda
bullseye|darts
seprés a kő előtt|curling
dupla axel|műkorcsolya
zsákolás|kosárlabda
partdobás|labdarúgás
matt|sakk
tolongás (scrum)|rögbi
wicket|krikett
keirin|pályakerékpár
break 147|sznúker
hármasugrás|atlétika
libero|röplabda
`,ask:[['Melyik sporthoz tartozik ez a kifejezés: {0}?',1,'{0} – {1}.'],['Melyik kifejezés tartozik ehhez a sporthoz: {1}?',0,'{0} – {1}.']]},
{quiz:`
Hány karika van az olimpiai zászlón?|5|4|6|7|Az öt földrészt jelképezik.
Hány évente rendeznek nyári olimpiát?|4|2|3|5|A téli olimpia két évvel eltolva követi.
Milyen hosszú a hivatalos maratoni táv?|42,195 km|40 km|45 km|42 km|Az 1908-as londoni olimpia óta ez a táv.
Hány próbából áll a tízpróba első napja?|5|4|6|3|A verseny két napig tart, naponta öt számmal.
Hány próbából áll a női hétpróba?|7|5|10|8|Szintén kétnapos verseny.
Ki volt az első magyar olimpiai bajnok?|Hajós Alfréd|Halmay Zoltán|Bauer Rudolf|Weisz Richárd|1896-ban két úszószámot is megnyert.
Mi volt az „évszázad mérkőzése” eredménye 1953-ban a Wembleyben?|6:3|7:1|4:2|3:2|Az Aranycsapat Angliát verte meg.
Mennyi lett az 1954-es Magyarország–Anglia visszavágó Budapesten?|7:1|6:3|4:2|5:0|Máig az angol válogatott legsúlyosabb veresége.
Ki győzte le az Aranycsapatot az 1954-es vb-döntőben?|NSZK|Brazília|Uruguay|Anglia|3:2-re kaptunk ki Bernben.
Ki volt az Aranycsapat kapusa?|Grosics Gyula|Király Gábor|Gulácsi Péter|Szentmihályi Antal|Beceneve a „Fekete Párduc” volt.
Ki volt az Aranycsapat szövetségi kapitánya?|Sebes Gusztáv|Baróti Lajos|Mezey György|Illovszky Rudolf|A támadó szellemű taktika egyik atyja.
Melyik magyar labdarúgó kapott Aranylabdát?|Albert Flórián|Puskás Ferenc|Kocsis Sándor|Nyilasi Tibor|1967-ben lett az év európai játékosa.
Melyik kapus játszott szürke mackónadrágban?|Király Gábor|Dibusz Dénes|Gulácsi Péter|Babos Gábor|A nadrág a védjegyévé vált.
Hány olimpiai aranyérmet nyert Papp László?|3|1|2|4|1948-ban, 1952-ben és 1956-ban győzött.
Hány egymást követő olimpián lett bajnok a magyar férfi vízilabda-válogatott a 2000-es években?|3|2|4|1|Sydney, Athén és Peking aranya.
Melyik világversenyt rendezték Budapesten 2023-ban?|Atlétikai vb|Vizes vb|Kézilabda-vb|Jégkorong-vb|A Nemzeti Atlétikai Központban zajlott.
Hány olimpiai aranyérmet nyert összesen Michael Phelps?|23|18|14|28|Összesen 28 olimpiai érme van.
Mennyi Usain Bolt világcsúcsa 100 méteren?|9,58 mp|9,69 mp|9,79 mp|9,48 mp|2009-ben, Berlinben futotta.
Milyen színű mezt visel a Tour de France összetett éllovasa?|Sárgát|Zöldet|Pöttyöset|Fehéret|A pöttyös a legjobb hegyi menőé.
Milyen színű mezt visel a Giro d'Italia összetett éllovasa?|Rózsaszínt|Sárgát|Pirosat|Kéket|A szervező újság is rózsaszín papírra nyomtatott.
Melyik Grand Slam-tornát játsszák füvön?|Wimbledon|Roland Garros|US Open|Australian Open|Itt hagyományosan fehér a kötelező öltözet.
Melyik Grand Slam-tornát játsszák salakon?|Roland Garros|Wimbledon|US Open|Australian Open|Párizsban rendezik.
Hány szettet kell nyerni egy férfi Grand Slam-mérkőzés megnyeréséhez?|3|2|4|5|Legfeljebb öt szettet játszanak.
Mi a nulla pont neve a teniszben angolul?|Love|Zero|Nil|Duck|A game pontjai: 0, 15, 30, 40.
Hány perces egy labdarúgó-mérkőzés rendes játékideje?|90|80|60|100|Két, egyenként 45 perces félidő.
Milyen messze van a büntetőpont a kaputól a labdarúgásban?|11 méter|9 méter|12 méter|16 méter|Innen a tizenegyes név.
Hány pontot ér a kosárlabdában egy büntetődobás?|1|2|3|4|A távoli dobás hármat ér.
Milyen magasan van a kosárlabdagyűrű?|305 cm|280 cm|320 cm|350 cm|Tíz láb.
Hány mező van egy sakktáblán?|64|49|81|100|8 × 8 mező.
Hány bábuval kezd egy játékos sakkozni?|16|12|14|18|Ebből nyolc gyalog.
Melyik sakkfigura ugorhat át más bábukat?|Huszár|Futó|Bástya|Vezér|L alakban lép.
Hány fordulós egy profi ökölvívó világbajnoki mérkőzés legfeljebb?|12|10|15|8|Régebben 15 menetes volt.
Hány szakaszból áll egy jégkorongmérkőzés rendes játékideje?|3|2|4|5|Egy harmad 20 percig tart.
Mi az ötkarikás játékok jelmondatának első szava latinul?|Citius|Altius|Fortius|Communiter|Citius, altius, fortius: gyorsabban, magasabbra, erősebben.
Milyen öt számból állt hagyományosan az öttusa?|Vívás, úszás, lovaglás, lövészet, futás|Birkózás, úszás, evezés, lövészet, futás|Vívás, kerékpár, lovaglás, íjászat, futás|Úszás, lovaglás, evezés, torna, futás|Párizs 2024 után a lovaglást akadálypálya váltotta.
Milyen sorrendben követik egymást a triatlon számai?|Úszás, kerékpár, futás|Futás, úszás, kerékpár|Kerékpár, futás, úszás|Úszás, futás, kerékpár|Az ironman távja 3,8 km, 180 km és 42,2 km.
Hol rendezik a Forma–1 Magyar Nagydíjat?|Hungaroring|Kiskunlacháza|Balaton Park|Pannónia-Ring|Mogyoródon, 1986 óta.
Melyik országból származik a sumó?|Japán|Kína|Mongólia|Korea|A küzdőtér neve dohjó.
Melyik országból származik a taekwondo?|Korea|Japán|Kína|Thaiföld|2000 óta olimpiai sportág.
`}
];
