export default [
{rows:`
Marathóni csata|-490
Nagy Sándor halála|-323
Julius Caesar meggyilkolása|-44
A Nyugatrómai Birodalom bukása|476
Nagy Károly császárrá koronázása|800
Hastingsi csata|1066
Az első keresztes hadjárat meghirdetése|1095
A Magna Carta kiadása|1215
Konstantinápoly eleste|1453
Kolumbusz eléri Amerikát|1492
Vasco da Gama eléri Indiát|1498
Luther közzéteszi 95 tételét|1517
A Nagy Armada veresége|1588
A harmincéves háború kezdete|1618
A vesztfáliai béke|1648
A nagy londoni tűzvész|1666
Bécs második török ostroma|1683
Az Egyesült Államok Függetlenségi nyilatkozata|1776
A Bastille ostroma|1789
XVI. Lajos kivégzése|1793
Napóleon császárrá koronázása|1804
Austerlitzi csata|1805
Waterlooi csata|1815
Az amerikai polgárháború kezdete|1861
A Szuezi-csatorna megnyitása|1869
A Német Császárság kikiáltása|1871
Az Eiffel-torony megnyitása|1889
A Titanic elsüllyedése|1912
Az első világháború kitörése|1914
Az oroszországi októberi forradalom|1917
A Szovjetunió megalakulása|1922
A New York-i tőzsdekrach|1929
Hitler kancellár lesz|1933
A spanyol polgárháború kitörése|1936
A második világháború kitörése|1939
Pearl Harbor megtámadása|1941
A normandiai partraszállás|1944
Atombomba Hirosimára|1945
India függetlenné válása|1947
Izrael Állam kikiáltása|1948
A NATO megalapítása|1949
Sztálin halála|1953
Az Európai Gazdasági Közösség alapító szerződése|1957
A berlini fal építésének kezdete|1961
Kubai rakétaválság|1962
John F. Kennedy meggyilkolása|1963
Martin Luther King meggyilkolása|1968
Az első ember a Holdon|1969
Richard Nixon lemondása|1974
Az iráni iszlám forradalom|1979
A falklandi háború|1982
A csernobili atomkatasztrófa|1986
A berlini fal leomlása|1989
A Szovjetunió felbomlása|1991
Nelson Mandela elnök lesz|1994
Terrortámadás a World Trade Center ellen|2001
Az eurókészpénz bevezetése|2002
Az Egyesült Királyság kilépése az EU-ból|2020
`,ask:[['Melyik évben történt? {0}',1,'{0}: {1}.',{near:1}],['Mi történt ebben az évben: {1}?',0,'{0}: {1}.']],
order:{label:0,value:1,gap:12,min:'Melyik esemény történt a legkorábban?',max:'Melyik esemény történt a legkésőbb?'}},
{rows:`
Napóleon|Franciaország
Charles de Gaulle|Franciaország
Winston Churchill|Egyesült Királyság
Margaret Thatcher|Egyesült Királyság
Viktória királynő|Egyesült Királyság
Nelson Mandela|Dél-Afrika
Mahatma Gandhi|India
Kemal Atatürk|Törökország
Fidel Castro|Kuba
Mao Ce-tung|Kína
Ho Si Minh|Vietnám
Otto von Bismarck|Németország
Nagy Katalin|Oroszország
Rettegett Iván|Oroszország
Josip Broz Tito|Jugoszlávia
Nicolae Ceaușescu|Románia
Francisco Franco|Spanyolország
Benito Mussolini|Olaszország
Giuseppe Garibaldi|Olaszország
Augusto Pinochet|Chile
Juan Perón|Argentína
Lech Wałęsa|Lengyelország
Václav Havel|Csehszlovákia
António Salazar|Portugália
Gamal Abden-Nasszer|Egyiptom
Golda Meir|Izrael
Abraham Lincoln|Egyesült Államok
George Washington|Egyesült Államok
Hirohito|Japán
Enver Hoxha|Albánia
Khomeini ajatollah|Irán
Szaddám Huszein|Irak
Moammer Kadhafi|Líbia
Idi Amin|Uganda
Pol Pot|Kambodzsa
Hailé Szelasszié|Etiópia
Kim Ir Szen|Észak-Korea
`,ask:[['Melyik ország történelméhez kötődik elsősorban {0}?',1,'{0} – {1}.'],['Ki volt {1} meghatározó történelmi személyisége?',0,'{0} – {1}.']]},
{rows:`
George Washington|1789
Thomas Jefferson|1801
Abraham Lincoln|1861
Theodore Roosevelt|1901
Woodrow Wilson|1913
Franklin D. Roosevelt|1933
Dwight D. Eisenhower|1953
John F. Kennedy|1961
Richard Nixon|1969
Jimmy Carter|1977
Ronald Reagan|1981
Bill Clinton|1993
George W. Bush|2001
Barack Obama|2009
`,order:{label:0,value:1,gap:7,min:'Ki lett a legkorábban az Egyesült Államok elnöke?',max:'Ki lett a legkésőbb az Egyesült Államok elnöke?'}},
{rows:`
Machu Picchu|inka
Chichén Itzá|maja
Tenochtitlan|azték
a gízai piramisok|egyiptomi
az ékírás feltalálása|sumer
a Colosseum|római
a Parthenón|görög
Karthágó alapítása|föníciai
Hammurapi törvényoszlopa|babiloni
Perszepolisz|perzsa
az agyaghadsereg|kínai
Ninive|asszír
Petra|nabateus
Angkorvat|khmer
a knósszoszi palota|minószi
`,ask:[['Melyik civilizációhoz kötődik {0}?',1,'{0}: {1} civilizáció.'],['Mi kötődik ehhez a civilizációhoz: {1}?',0,'{0}: {1} civilizáció.']]},
{rows:`
Kolumbusz Kristóf|1492-ben elérte Amerikát
Vasco da Gama|Afrikát megkerülve tengeri úton Indiába jutott
Ferdinand Magellán|az első Föld körüli hajóút elindítója
James Cook|feltérképezte Új-Zéland partjait és Ausztrália keleti partját
Marco Polo|velencei kereskedő, aki Kínáról írt
Roald Amundsen|elsőként érte el a Déli-sarkot
Hernán Cortés|meghódította az Azték Birodalmat
Francisco Pizarro|meghódította az Inka Birodalmat
David Livingstone|Afrika-kutató, a Viktória-vízesés névadója
Edmund Hillary|Tendzing Norgajjal elsőként jutott fel a Mount Everestre
Bartolomeu Dias|elsőként hajózta körül a Jóreménység fokát
Abel Tasman|holland hajós, akiről Tasmania a nevét kapta
Vitus Bering|az Ázsia és Amerika közti szoros névadója
Leif Eriksson|viking hajós, aki Kolumbusz előtt járt Amerikában
Kőrösi Csoma Sándor|a tibeti–angol szótár megalkotója
`,ask:[['Kire igaz ez: {1}?',0,'{0}: {1}.'],['Miről ismert {0}?',1,'{0}: {1}.']]},
{quiz:`
Ki volt az első római császár?|Augustus|Julius Caesar|Nero|Traianus|Eredeti neve Octavianus volt.
Melyik nyelven mondta Caesar a hagyomány szerint: „Veni, vidi, vici”?|Latinul|Görögül|Etruszkul|Föníciaiul|Jelentése: jöttem, láttam, győztem.
Ki keltett át elefántokkal az Alpokon?|Hannibál|Julius Caesar|Nagy Sándor|Spartacus|A karthágói hadvezér Róma ellen vonult.
Ki vezette a legnagyobb római rabszolgafelkelést?|Spartacus|Hannibál|Crassus|Vercingetorix|I. e. 73-ban gladiátorként szökött meg.
Melyik vulkán temette be Pompejit?|Vezúv|Etna|Stromboli|Szantorini|I. sz. 79-ben tört ki.
Ki volt Nagy Sándor nevelője?|Arisztotelész|Platón|Szókratész|Diogenész|A makedón udvarba II. Philipposz hívta meg.
Melyik városállam volt híres katonai neveléséről?|Spárta|Athén|Korinthosz|Théba|A fiúkat hétéves koruktól közösségben nevelték.
Melyik országban született a demokrácia mint államforma?|Az ókori Görögországban|Az ókori Rómában|Egyiptomban|Perzsiában|Athénban, az i. e. 6–5. században.
Melyik járvány pusztított Európában 1347 és 1351 között?|Pestis|Kolera|Himlő|Spanyolnátha|A kontinens lakosságának nagyjából harmada meghalt.
Hogyan nevezték a japán harcosréteg tagjait?|Szamurájok|Nindzsák|Gésák|Sógunok|Erkölcsi kódexük a busidó volt.
Ki alapította a Mongol Birodalmat?|Dzsingisz kán|Kubiláj kán|Batu kán|Timur Lenk|Eredeti neve Temüdzsin.
Ki volt Franciaország szentje, aki felmentette Orléans-t?|Jeanne d'Arc|Mária Antónia|Szent Genovéva|Medici Katalin|1431-ben Rouenban máglyán végezték ki.
Meddig tartott valójában a százéves háború?|116 évig|100 évig|99 évig|87 évig|1337 és 1453 között.
Melyik két család küzdött a rózsák háborújában?|York és Lancaster|Tudor és Stuart|Capulet és Montague|Bourbon és Orléans|Végül a Tudorok kerültek trónra.
Hány felesége volt VIII. Henriknek?|6|4|8|3|Közülük kettőt kivégeztetett.
Ki volt VIII. Henrik lánya, a „szűz királynő”?|I. Erzsébet|Stuart Mária|Anna királynő|I. Mária|1558-tól 1603-ig uralkodott.
Kit neveztek Napkirálynak?|XIV. Lajos|XVI. Lajos|I. Ferenc|IV. Henrik|Ő építtette ki a versailles-i palotát.
Melyik királyné vesztette életét guillotine alatt 1793-ban?|Marie Antoinette|Medici Katalin|Boleyn Anna|Stuart Mária|Mária Terézia lánya volt.
Melyik szigeten halt meg Napóleon?|Szent Ilona|Elba|Korzika|Szardínia|1821-ben, brit fogságban.
Melyik szigeten született Napóleon?|Korzika|Elba|Szicília|Szardínia|Ajaccióban, 1769-ben.
Melyik ország ajándékozta a Szabadság-szobrot az Egyesült Államoknak?|Franciaország|Nagy-Britannia|Olaszország|Spanyolország|1886-ban avatták fel.
Kinek a meggyilkolása robbantotta ki az első világháborút?|Ferenc Ferdinándé|Ferenc Józsefé|II. Miklósé|Rudolf trónörökösé|Szarajevóban, 1914. június 28-án.
Ki követte el a szarajevói merényletet?|Gavrilo Princip|Lee Harvey Oswald|Luigi Lucheni|John Wilkes Booth|Boszniai szerb diák volt.
Ki volt az utolsó orosz cár?|II. Miklós|III. Sándor|I. Péter|II. Sándor|Családjával együtt 1918-ban végezték ki.
Melyik ország támadta meg Pearl Harbort?|Japán|Németország|Kína|Szovjetunió|1941. december 7-én.
Melyik városra dobták a második atombombát?|Nagaszaki|Hirosima|Tokió|Kiotó|1945. augusztus 9-én.
Hol tartották a náci háborús főbűnösök perét?|Nürnberg|München|Berlin|Hága|1945 novemberében kezdődött.
Melyik amerikai elnököt lőtték le Dallasban?|John F. Kennedyt|Abraham Lincolnt|Ronald Reagant|James Garfieldet|1963. november 22-én.
Mi volt a hidegháború keleti katonai szövetségének neve?|Varsói Szerződés|KGST|NATO|Kominform|1955-ben alapították.
Ki volt a Szovjetunió utolsó vezetője?|Mihail Gorbacsov|Borisz Jelcin|Leonyid Brezsnyev|Jurij Andropov|A peresztrojka és a glasznoszty kezdeményezője.
Mi volt az apartheid?|Faji elkülönítés Dél-Afrikában|Indiai kasztrendszer|Kínai kulturális mozgalom|Orosz földreform|Az 1990-es évek elején számolták fel.
Ki volt India szellemi vezetője az erőszakmentes ellenállásban?|Mahatma Gandhi|Dzsaváharlál Nehru|Indira Gandhi|Rabindranáth Tagore|Az 1930-as sómenet tette világhírűvé.
Melyik ókori világcsoda áll ma is?|A gízai nagy piramis|A rodoszi kolosszus|Szemiramisz függőkertje|Az alexandriai világítótorony|Khufu (Kheopsz) fáraó számára épült.
Melyik kő segített megfejteni a hieroglifákat?|Rosette-i kő|Blarney-kő|Stonehenge|Kába-kő|Jean-François Champollion fejtette meg az írást 1822-ben.
Ki volt a fiatalon meghalt fáraó, akinek sírját 1922-ben találták meg?|Tutanhamon|II. Ramszesz|Kheopsz|Ehnaton|Howard Carter tárta fel.
Melyik ország volt Kleopátra királysága?|Egyiptom|Görögország|Perzsia|Karthágó|A Ptolemaiosz-dinasztia utolsó uralkodója volt.
`}
];
